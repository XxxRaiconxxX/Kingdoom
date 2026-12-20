// Browser regression for the active Multi graph. No account, RPC, or wager is used.
import assert from "node:assert/strict";
import { spawn } from "node:child_process";
import { mkdtemp, mkdir, rm, symlink, writeFile } from "node:fs/promises";
import os from "node:os";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { setTimeout as sleep } from "node:timers/promises";
import { createServer } from "vite";
import react from "@vitejs/plugin-react";

const repo = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const source = path.resolve(process.env.MULTI_COMPONENT_SOURCE || path.join(repo, "src/components/TavernCrash.tsx"));
const fixture = await mkdtemp(path.join(process.env.TMPDIR || os.tmpdir(), "kingdoom-multi-"));
let server;
let firefox;
let socket;
let send;

try {
  await mkdir(path.join(fixture, "src"));
  await mkdir(path.join(fixture, "profile"));
  await symlink(path.join(repo, "node_modules"), path.join(fixture, "node_modules"), "dir");
  await writeFile(path.join(fixture, "index.html"), '<div id="root"></div><script type="module" src="/src/main.tsx"></script>');
  await writeFile(path.join(fixture, "src/main.tsx"),
    `import React from "react"; import { createRoot } from "react-dom/client";
import { TavernCrash } from ${JSON.stringify("/@fs" + source)};
createRoot(document.getElementById("root")!).render(<TavernCrash />);`);
  await writeFile(path.join(fixture, "src/session.ts"),
    'export const usePlayerSession = () => ({ player: { username: "Fixture", gold: 1000 }, isHydrating: false });');
  await writeFile(path.join(fixture, "src/game.ts"), `
let tick = 0;
const state = () => ({ phase: "rising" as const, betAmount: 1, currentMultiplier: 1 + ++tick * 0.1,
  lastWin: 0, autoCashOut: null, remainingGold: 1000, historyValues: [] as number[] });
export type CrashSessionState = ReturnType<typeof state>;
export const fetchCrashSessionSecure = async () => state();
export const startCrashGameSecure = async () => state();
export const cashOutCrashGameSecure = async () => state();`);

  server = await createServer({
    configFile: false, root: fixture, envDir: false, logLevel: "silent", plugins: [react()],
    resolve: { alias: [
      { find: /^\.\.\/context\/PlayerSessionContext$/, replacement: path.join(fixture, "src/session.ts") },
      { find: /^\.\.\/utils\/minigamesSecure$/, replacement: path.join(fixture, "src/game.ts") },
    ] },
    server: { host: "127.0.0.1", port: 0, fs: { allow: [repo, fixture, path.dirname(source)] } },
  });
  await server.listen();
  const port = server.httpServer.address().port;
  firefox = spawn("firefox", ["--headless", "--new-instance", "--profile",
    path.join(fixture, "profile"), "--remote-debugging-port", "0", "about:blank"],
  { stdio: ["ignore", "ignore", "pipe"] });
  let stderr = "";
  const debugPort = await new Promise((resolve, reject) => {
    const timer = setTimeout(() => reject(new Error("Firefox BiDi did not start: " + stderr.slice(-500))), 20000);
    firefox.stderr.on("data", chunk => {
      stderr = (stderr + chunk.toString()).slice(-4000);
      const match = stderr.match(/WebDriver BiDi listening on ws:\/\/127\.0\.0\.1:(\d+)/);
      if (match) { clearTimeout(timer); resolve(Number(match[1])); }
    });
    firefox.once("exit", code => { clearTimeout(timer); reject(new Error("Firefox exited: " + code)); });
  });

  socket = new WebSocket(`ws://127.0.0.1:${debugPort}/session`);
  await new Promise((resolve, reject) => { socket.onopen = resolve; socket.onerror = reject; });
  const pending = new Map();
  let sequence = 0;
  socket.onmessage = event => {
    const reply = JSON.parse(event.data);
    const target = pending.get(reply.id);
    if (target) { pending.delete(reply.id); target(reply); }
  };
  send = async (method, params = {}) => {
    const id = ++sequence;
    const reply = new Promise((resolve, reject) => {
      const timer = setTimeout(() => { pending.delete(id); reject(new Error(method + " timed out")); }, 30000);
      pending.set(id, value => { clearTimeout(timer); resolve(value); });
    });
    socket.send(JSON.stringify({ id, method, params }));
    const result = await reply;
    assert.equal(result.type, "success", JSON.stringify(result));
    return result.result;
  };
  await send("session.new", { capabilities: {} });
  const context = (await send("browsingContext.getTree")).contexts[0].context;
  await send("script.addPreloadScript", { contexts: [context],
    functionDeclaration: `() => {
      window.__qa_errors = []; window.__amberStrokes = 0;
      addEventListener("error", e => window.__qa_errors.push(e.message));
      addEventListener("unhandledrejection", e => window.__qa_errors.push(String(e.reason)));
      const stroke = CanvasRenderingContext2D.prototype.stroke;
      CanvasRenderingContext2D.prototype.stroke = function (...args) {
        if (this.strokeStyle === "#f59e0b") window.__amberStrokes++;
        return stroke.apply(this, args);
      };
    }` });
  await send("browsingContext.setViewport", { context, viewport: { width: 390, height: 844 }, devicePixelRatio: 2 });
  await send("browsingContext.navigate", { context, url: `http://127.0.0.1:${port}/`, wait: "complete" });
  await sleep(1800);
  const evaluation = await send("script.evaluate", { target: { context }, awaitPromise: false,
    expression: `(() => {
      const canvas = document.querySelector("canvas");
      if (!canvas) return JSON.stringify({ error: "canvas missing", errors: window.__qa_errors });
      const pixels = () => {
        const rgba = canvas.getContext("2d").getImageData(0, 0, canvas.width, canvas.height).data;
        let count = 0;
        for (let i = 0; i < rgba.length; i += 4)
          if (rgba[i] > 180 && rgba[i + 1] > 90 && rgba[i + 1] < 210 &&
              rgba[i + 2] < 100 && rgba[i + 3] > 80) count++;
        return count;
      };
      const before = { pixels: pixels(), strokes: window.__amberStrokes };
      dispatchEvent(new Event("resize"));
      return JSON.stringify({ before, after: { pixels: pixels(), strokes: window.__amberStrokes },
        errors: window.__qa_errors });
    })()` });
  assert.equal(evaluation.type, "success", JSON.stringify(evaluation));
  const result = JSON.parse(evaluation.result.value);
  assert.ok(result.before.pixels > 0, JSON.stringify(result));
  assert.ok(result.after.pixels > 0, JSON.stringify(result));
  assert.ok(result.after.strokes > result.before.strokes, JSON.stringify(result));
  assert.deepEqual(result.errors, []);
  await send("browsingContext.setViewport", { context, viewport: { width: 844, height: 390 }, devicePixelRatio: 2 });
  console.log("MULTI_RESIZE_OK", JSON.stringify(result));
} finally {
  if (send) { try { await send("session.end"); } catch {} }
  socket?.close();
  if (firefox && firefox.exitCode === null) {
    firefox.kill("SIGTERM");
    await Promise.race([new Promise(resolve => firefox.once("exit", resolve)), sleep(5000)]);
    if (firefox.exitCode === null) firefox.kill("SIGKILL");
  }
  await server?.close();
  await rm(fixture, { recursive: true, force: true });
}
