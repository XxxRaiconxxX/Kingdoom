# QA y triaje de Kingdoom — 2026-12-20

## Alcance y evidencia

- Web: el despliegue de Multi y el gate TypeScript están en `main` (`01fb777`); Vercel lo marca `READY` y asigna `kingdoom.vercel.app` a ese SHA. El test `node scripts/check-multi-resize.mjs` pasó con fixture local, sin RPC ni apuesta.
- Mobile: `adb devices` no mostró dispositivos; no se encontró emulador. Las dependencias Expo faltaban en el checkout. Se instalaron aisladas fuera del repo (npm exit 0, 731 paquetes), se enlazaron temporalmente y `npm run mobile:typecheck` pasó (exit 0, stderr vacío). El enlace se retiró. No se hicieron compras, reclamos ni partidas.
- QA manual pendiente: sesión, mercado, inventario, bolsa y minijuegos en dispositivo real o staging seguro. No se presenta el typecheck como sustituto de ese flujo.
- GitHub: 83 PR abiertas (79 normales, 4 borradores), creadas entre 2026-04-06 y 2026-06-16; última actualización visible hasta 2026-06-16. Se inventariaron título, fecha y archivos de las 83: 50 diffs HTTP y 33 referencias Git tras HTTP 429. Las rutas de esas 33 se calcularon contra el ancestro común actual; son señal de alcance, no sustituto de una revisión línea por línea.
- No se cerró, fusionó ni comentó ninguna PR. Las categorías siguientes son propuestas de triaje, no veredictos automáticos.

## Decisiones de triaje

- **Candidatas a archivar tras confirmación del dueño:** #1–#4 proponen Analytics/Speed Insights, ya importados en `src/main.tsx`; #76/#79 cambian RNG cliente de Rasca/minijuegos, mientras las rutas vigentes delegan liquidación y azar a RPC server-side. No fusionar sus parches antiguos sin reevaluar el contrato actual.
- **Revisión de seguridad/economía antes de cualquier merge:** #16/#58 alteran vinculación `auth_user_id` de compras frente al flujo seguro posterior `activate_player_access`; #51/#57/#71/#74/#75 proponen variantes de actualización masiva de oro. Comparar contra ACL/RLS y RPC atómica actual; no elegir por rendimiento solamente.
- **Reencuadrar:** #62 agrega Vitest junto a otras bibliotecas; Vitest ya está instalado y el test focalizado corre. Separar cualquier dependencia realmente necesaria del parche antiguo.
- **Consolidar familias para una sola revisión actualizada:** rendimiento #28/#61/#81/#83; logging #31/#41/#50/#54/#64/#65/#68/#69/#70/#72/#77/#78; SQL comentado #10/#67; tests de imágenes #6/#7.
- **Resto:** revisar vigencia sobre `main` actual antes de invertir en rebase. Antigüedad o título no prueban obsolescencia.

## Inventario completo de PR

| PR | Título | Creada | Tipo | Triaje | Archivos |
| --- | --- | --- | --- | --- | ---: |
| [#83](https://github.com/XxxRaiconxxX/Kingdoom/pull/83) | perf: react memoization and supabase select optimizations | 2026-06-16 | Open | Consolidar familia | 7 |
| [#82](https://github.com/XxxRaiconxxX/Kingdoom/pull/82) | docs: Daily report of Kingdoom-sync changes | 2026-06-16 | Open | Revisar vigencia | 0 |
| [#81](https://github.com/XxxRaiconxxX/Kingdoom/pull/81) | Performance Optimizations | 2026-06-15 | Open | Consolidar familia | 9 |
| [#80](https://github.com/XxxRaiconxxX/Kingdoom/pull/80) | chore: remove unused TavernExpedition component | 2026-06-15 | Open | Revisar vigencia | 3 |
| [#79](https://github.com/XxxRaiconxxX/Kingdoom/pull/79) | 🔒 Security Fix: Predictable PRNG in Minigames | 2026-06-15 | Open | Candidata a archivar | 4 |
| [#78](https://github.com/XxxRaiconxxX/Kingdoom/pull/78) | 🧹 code health: Secure error logging across utilities | 2026-06-15 | Open | Consolidar familia | 5 |
| [#77](https://github.com/XxxRaiconxxX/Kingdoom/pull/77) | 🧹 [Code Health] Refactor console.error to use secureLogError helper in characterSheets | 2026-06-15 | Open | Consolidar familia | 3 |
| [#76](https://github.com/XxxRaiconxxX/Kingdoom/pull/76) | 🔒 Security: Fix predictable PRNG in Scratchcard rewards | 2026-06-15 | Open | Candidata a archivar | 2 |
| [#75](https://github.com/XxxRaiconxxX/Kingdoom/pull/75) | ⚡ Fix N+1 query when updating multiple players gold | 2026-06-15 | Open | Revisar seguridad/economia | 4 |
| [#74](https://github.com/XxxRaiconxxX/Kingdoom/pull/74) | ⚡ Optimize updatePlayerGold N+1 query with bulk RPC call | 2026-06-15 | Open | Revisar seguridad/economia | 4 |
| [#73](https://github.com/XxxRaiconxxX/Kingdoom/pull/73) | 🧹 [code health improvement description] | 2026-06-15 | Open | Revisar vigencia | 3 |
| [#72](https://github.com/XxxRaiconxxX/Kingdoom/pull/72) | 🧹 Fix secure logging in character sheets | 2026-06-15 | Open | Consolidar familia | 3 |
| [#71](https://github.com/XxxRaiconxxX/Kingdoom/pull/71) | ⚡ Optimize multiple player gold updates using RPC | 2026-06-15 | Open | Revisar seguridad/economia | 3 |
| [#70](https://github.com/XxxRaiconxxX/Kingdoom/pull/70) | 🧹 [Code Health] Secure console.error logging in characterSheets.ts | 2026-06-15 | Open | Consolidar familia | 2 |
| [#69](https://github.com/XxxRaiconxxX/Kingdoom/pull/69) | 🧹 Secure console.error logging in AnimeHub Provider | 2026-06-15 | Open | Consolidar familia | 2 |
| [#68](https://github.com/XxxRaiconxxX/Kingdoom/pull/68) | 🧹 Refactor: handle console.error securely in animeHub | 2026-06-15 | Open | Consolidar familia | 2 |
| [#67](https://github.com/XxxRaiconxxX/Kingdoom/pull/67) | 🧹 [Code Health] Remove commented out SQL block in weeklyRanking.ts | 2026-06-15 | Open | Consolidar familia | 3 |
| [#66](https://github.com/XxxRaiconxxX/Kingdoom/pull/66) | 🧹 refactor: securely serialize errors in gifUtils | 2026-06-15 | Open | Revisar vigencia | 3 |
| [#65](https://github.com/XxxRaiconxxX/Kingdoom/pull/65) | 🧹 Code Health Improvement: Secure Logging in AnimeHub Provider | 2026-06-15 | Open | Consolidar familia | 3 |
| [#64](https://github.com/XxxRaiconxxX/Kingdoom/pull/64) | 🧹 refactor: Handle console.error securely in character sheets | 2026-06-15 | Open | Consolidar familia | 2 |
| [#63](https://github.com/XxxRaiconxxX/Kingdoom/pull/63) | 🧹 Secure error handling in RealmRegistry | 2026-06-15 | Open | Revisar vigencia | 2 |
| [#62](https://github.com/XxxRaiconxxX/Kingdoom/pull/62) | [Jules] fix(build): add vitest and testing libraries to devDependencies | 2026-06-15 | Open | Reencuadrar | 2 |
| [#61](https://github.com/XxxRaiconxxX/Kingdoom/pull/61) | chore: optimize rendering of UI cards and Supabase queries | 2026-06-14 | Open | Consolidar familia | 9 |
| [#60](https://github.com/XxxRaiconxxX/Kingdoom/pull/60) | Scan and verify codebase for TODOs and dead code | 2026-06-14 | Open | Revisar vigencia | 0 |
| [#59](https://github.com/XxxRaiconxxX/Kingdoom/pull/59) | 🧪 Add unit tests for MarketSection | 2026-06-14 | Open | Revisar vigencia | 5 |
| [#58](https://github.com/XxxRaiconxxX/Kingdoom/pull/58) | Fix auth_user_id handling for bot players in mobile market RPC | 2026-06-14 | Open | Revisar seguridad/economia | 3 |
| [#57](https://github.com/XxxRaiconxxX/Kingdoom/pull/57) | ⚡ perf: bulk increment gold instead of N+1 update loop | 2026-06-14 | Open | Revisar seguridad/economia | 5 |
| [#56](https://github.com/XxxRaiconxxX/Kingdoom/pull/56) | 🧪 Add unit tests for market.adapter.ts | 2026-06-14 | Open | Revisar vigencia | 6 |
| [#55](https://github.com/XxxRaiconxxX/Kingdoom/pull/55) | 🧪 [testing] Add unit tests for WORLD_STATUS and world data | 2026-06-14 | Open | Revisar vigencia | 5 |
| [#54](https://github.com/XxxRaiconxxX/Kingdoom/pull/54) | 🧹 Code Health: Remove debug console.log in animeHub provider | 2026-06-14 | Open | Consolidar familia | 3 |
| [#53](https://github.com/XxxRaiconxxX/Kingdoom/pull/53) | 🧪 Add unit tests for mapBusinessProposalRow | 2026-06-14 | Open | Revisar vigencia | 3 |
| [#52](https://github.com/XxxRaiconxxX/Kingdoom/pull/52) | 🧪 Add unit tests for createEmptyExchangeState | 2026-06-14 | Open | Revisar vigencia | 5 |
| [#51](https://github.com/XxxRaiconxxX/Kingdoom/pull/51) | ⚡ Perf: Fix N+1 query in Archivist multiple gold actions | 2026-06-14 | Open | Revisar seguridad/economia | 5 |
| [#50](https://github.com/XxxRaiconxxX/Kingdoom/pull/50) | 🧹 [code health improvement] Handle console.error securely in animeHub.remoteProvider.ts | 2026-06-14 | Open | Consolidar familia | 3 |
| [#49](https://github.com/XxxRaiconxxX/Kingdoom/pull/49) | 🧪 Add unit tests for MARKET_CATEGORIES | 2026-06-14 | Open | Revisar vigencia | 5 |
| [#48](https://github.com/XxxRaiconxxX/Kingdoom/pull/48) | 🧪 test(archivist): add tests for buildArchivistRuntimeSummary | 2026-06-14 | Open | Revisar vigencia | 6 |
| [#47](https://github.com/XxxRaiconxxX/Kingdoom/pull/47) | 🧪 [Testing Improvement] Add unit tests for getAssetTick | 2026-06-14 | Open | Revisar vigencia | 5 |
| [#46](https://github.com/XxxRaiconxxX/Kingdoom/pull/46) | 🧹 Fix React Hook dependency array in CharImportModal | 2026-06-14 | Open | Revisar vigencia | 2 |
| [#45](https://github.com/XxxRaiconxxX/Kingdoom/pull/45) | 🧪 Add unit tests for LORE_RULES | 2026-06-14 | Open | Revisar vigencia | 5 |
| [#44](https://github.com/XxxRaiconxxX/Kingdoom/pull/44) | 🧪 Add unit tests for ADMIN_WEEKLY_TEMPLATES | 2026-06-14 | Open | Revisar vigencia | 4 |
| [#43](https://github.com/XxxRaiconxxX/Kingdoom/pull/43) | 🧪 Add unit tests for market rotation | 2026-06-14 | Open | Revisar vigencia | 5 |
| [#42](https://github.com/XxxRaiconxxX/Kingdoom/pull/42) | 🧪 Add unit tests for ACTIVE_EVENTS | 2026-06-14 | Open | Revisar vigencia | 4 |
| [#41](https://github.com/XxxRaiconxxX/Kingdoom/pull/41) | 🧹 [Code Health] Securely handle console.error in characterSheets | 2026-06-14 | Open | Consolidar familia | 4 |
| [#40](https://github.com/XxxRaiconxxX/Kingdoom/pull/40) | 🧪 Add unit tests for PlayerSessionProvider | 2026-06-14 | Open | Revisar vigencia | 5 |
| [#39](https://github.com/XxxRaiconxxX/Kingdoom/pull/39) | 🧪 [testing improvement] Add unit tests for HomeSection | 2026-06-14 | Open | Revisar vigencia | 6 |
| [#37](https://github.com/XxxRaiconxxX/Kingdoom/pull/37) | 🧪 Add unit tests for FALLBACK_MISSIONS | 2026-06-14 | Open | Revisar vigencia | 4 |
| [#38](https://github.com/XxxRaiconxxX/Kingdoom/pull/38) | 🧹 [code health improvement] Remove commented out SQL block in adminRanking.ts | 2026-06-14 | Open | Revisar vigencia | 2 |
| [#36](https://github.com/XxxRaiconxxX/Kingdoom/pull/36) | 🧪 [Add tests for narrative encounters] | 2026-06-14 | Open | Revisar vigencia | 5 |
| [#35](https://github.com/XxxRaiconxxX/Kingdoom/pull/35) | 🧪 Add testing environment and unit tests for REALM_EXCHANGE_TRADE_LOT | 2026-06-14 | Open | Revisar vigencia | 6 |
| [#34](https://github.com/XxxRaiconxxX/Kingdoom/pull/34) | 🧪 Add unit tests for home data constants | 2026-06-14 | Open | Revisar vigencia | 5 |
| [#33](https://github.com/XxxRaiconxxX/Kingdoom/pull/33) | 🧪 test: Add unit tests for RANKING_PLAYERS | 2026-06-14 | Open | Revisar vigencia | 4 |
| [#32](https://github.com/XxxRaiconxxX/Kingdoom/pull/32) | 🧹 [code health improvement] Remove commented-out SQL in src/utils/inventory.ts | 2026-06-14 | Open | Revisar vigencia | 3 |
| [#31](https://github.com/XxxRaiconxxX/Kingdoom/pull/31) | 🧹 [code health improvement] Handle console.error securely in animeHub.remoteProvider.ts | 2026-06-14 | Open | Consolidar familia | 3 |
| [#30](https://github.com/XxxRaiconxxX/Kingdoom/pull/30) | 🧹 fix: conditionally call console.error in AppErrorBoundary | 2026-06-14 | Open | Revisar vigencia | 2 |
| [#29](https://github.com/XxxRaiconxxX/Kingdoom/pull/29) | 🧪 [testing] Add unit tests for GRIMOIRE_DATA | 2026-06-14 | Open | Revisar vigencia | 5 |
| [#28](https://github.com/XxxRaiconxxX/Kingdoom/pull/28) | Optimize react rendering and supabase queries | 2026-06-14 | Open | Consolidar familia | 5 |
| [#27](https://github.com/XxxRaiconxxX/Kingdoom/pull/27) | chore: higiene del repo Kingdoom-sync | 2026-06-14 | Open | Revisar vigencia | 90 |
| [#26](https://github.com/XxxRaiconxxX/Kingdoom/pull/26) | Clean: remove abandoned Capacitor android project | 2026-06-13 | Open | Revisar vigencia | 3 |
| [#25](https://github.com/XxxRaiconxxX/Kingdoom/pull/25) | ⚡ perf: Optimize sheet lookup and UX responsiveness in PlayerProfilePanel | 2026-06-13 | Open | Revisar vigencia | 3 |
| [#24](https://github.com/XxxRaiconxxX/Kingdoom/pull/24) | ⚡ Optimize async operation in resolveAnimeWebsiteSeed | 2026-06-13 | Open | Revisar vigencia | 2 |
| [#23](https://github.com/XxxRaiconxxX/Kingdoom/pull/23) | ⚡ Optimize AI provider loops using parallel execution | 2026-06-13 | Open | Revisar vigencia | 1 |
| [#22](https://github.com/XxxRaiconxxX/Kingdoom/pull/22) | ⚡ Optimize resolveActivePveSheetId and remove unnecessary array maps | 2026-06-13 | Open | Revisar vigencia | 5 |
| [#21](https://github.com/XxxRaiconxxX/Kingdoom/pull/21) | 🧹 Remove commented-out SQL scripts | 2026-06-13 | Open | Revisar vigencia | 3 |
| [#20](https://github.com/XxxRaiconxxX/Kingdoom/pull/20) | ⚡ Optimize O(n^2) loop in WhatsApp sheet parsing logic | 2026-06-13 | Open | Revisar vigencia | 2 |
| [#19](https://github.com/XxxRaiconxxX/Kingdoom/pull/19) | ⚡ perf: extract loop invariants in find closures to improve array search speed | 2026-06-13 | Open | Revisar vigencia | 1 |
| [#18](https://github.com/XxxRaiconxxX/Kingdoom/pull/18) | ⚡ Optimize Groq text generation with concurrent requests | 2026-06-13 | Open | Revisar vigencia | 1 |
| [#17](https://github.com/XxxRaiconxxX/Kingdoom/pull/17) | 🧪 [testing improvement] Add tests for platform utils | 2026-06-13 | Open | Revisar vigencia | 2 |
| [#16](https://github.com/XxxRaiconxxX/Kingdoom/pull/16) | fix: Allow bot/mobile users to link auth_user_id on first purchase | 2026-06-13 | Open | Revisar seguridad/economia | 2 |
| [#15](https://github.com/XxxRaiconxxX/Kingdoom/pull/15) | ⚡ [Performance] Optimize generateMissionGmPrompt player lookup | 2026-06-13 | Open | Revisar vigencia | 2 |
| [#14](https://github.com/XxxRaiconxxX/Kingdoom/pull/14) | ⚡ Optimize getSeriesDetail lookup performance using Map | 2026-06-13 | Open | Revisar vigencia | 2 |
| [#13](https://github.com/XxxRaiconxxX/Kingdoom/pull/13) | 🧪 Add tests for gifUtils.ts | 2026-06-13 | Open | Revisar vigencia | 3 |
| [#12](https://github.com/XxxRaiconxxX/Kingdoom/pull/12) | 🧪 Add tests for pveProgress.ts utilities | 2026-06-13 | Open | Revisar vigencia | 3 |
| [#11](https://github.com/XxxRaiconxxX/Kingdoom/pull/11) | 🧪 Add test coverage for getCrashGrowthMultiplier | 2026-06-13 | Open | Revisar vigencia | 2 |
| [#10](https://github.com/XxxRaiconxxX/Kingdoom/pull/10) | 🧹 Remove commented-out SQL in weeklyRanking.ts | 2026-06-13 | Open | Consolidar familia | 1 |
| [#9](https://github.com/XxxRaiconxxX/Kingdoom/pull/9) | 🧪 Add tests for getScratchSeed utility function | 2026-06-13 | Open | Revisar vigencia | 4 |
| [#8](https://github.com/XxxRaiconxxX/Kingdoom/pull/8) | 🧹 Remove commented-out database setup script | 2026-06-13 | Open | Revisar vigencia | 1 |
| [#7](https://github.com/XxxRaiconxxX/Kingdoom/pull/7) | 🧪 [testing improvement] Add test for getOptimizedImageUrl in imageUtils.ts | 2026-06-13 | Open | Consolidar familia | 2 |
| [#6](https://github.com/XxxRaiconxxX/Kingdoom/pull/6) | 🧪 [testing improvement] Add vitest and tests for imageUtils.ts | 2026-06-13 | Open | Consolidar familia | 2 |
| [#5](https://github.com/XxxRaiconxxX/Kingdoom/pull/5) | 🧪 Add unit tests for formatAdminPermissionMessage | 2026-06-13 | Open | Revisar vigencia | 3 |
| [#4](https://github.com/XxxRaiconxxX/Kingdoom/pull/4) | Install Vercel Speed Insights | 2026-04-06 | Draft | Candidata a archivar | 1 |
| [#3](https://github.com/XxxRaiconxxX/Kingdoom/pull/3) | Install Vercel Speed Insights with latest docs | 2026-04-06 | Draft | Candidata a archivar | 2 |
| [#2](https://github.com/XxxRaiconxxX/Kingdoom/pull/2) | Install Vercel Speed Insights | 2026-04-06 | Draft | Candidata a archivar | 2 |
| [#1](https://github.com/XxxRaiconxxX/Kingdoom/pull/1) | Install and configure Vercel Web Analytics | 2026-04-06 | Draft | Candidata a archivar | 1 |

## Próximo paso de QA móvil

Conectar un iPhone/Android de ensayo o proporcionar staging y un perfil de prueba sin fondos reales. Ejecutar por separado: persistencia de sesión, lectura y estados de error de mercado, inventario y bolsa, y visualización de minijuegos/rotación. Registrar consola/red y capturas; no comprar ni apostar en producción para validar.
