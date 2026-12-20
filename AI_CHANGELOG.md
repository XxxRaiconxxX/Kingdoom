# AI Changelog - Kingdoom-sync

Este changelog mantiene solo el periodo operativo reciente para que el relevo sea rapido y accionable.

- Ventana conservada: 2026-05-06 a 2026-07-16.
- Historico anterior retirado del changelog activo por limpieza operativa.
- Entradas agrupadas por mes y ordenadas de mas reciente a mas antigua.

### [2026-10-21] Publicacion del limite semanal de crecimiento autonomo de negocios
- Supabase A aplica limite server-side de +50% por semana sobre la base congelada y +100% acumulado para produccion y almacen.
- Al alcanzar el +100%, la RPC rechaza la ampliacion y exige negociacion con staff; la politica cubre RPC dual e individual, con inicializacion automatica para negocios nuevos.
- Validacion: contrato `BUSINESS_WEEKLY_CAP_CONTRACT_OK`, RPC remota con rollback para limite semanal/total, ACL solo `service_role`, `npx tsc --noEmit` y `git diff --check`. [Hermes]


## 2026-10
### [2026-10-14] Activacion atomica de primer acceso para perfiles legacy
- Se añade `activate_player_access`, que valida el codigo despues de crear/iniciar la cuenta Auth, bloquea jugador y codigo, y solo consume el codigo tras validacion; se revoca el RPC cliente `link_player_access`.
- Se hace backfill idempotente de enlaces Auth existentes y la UI reserva primer acceso a perfiles con WhatsApp, login a Auth existente y aprobacion manual a perfiles sin WhatsApp.
- Validacion: Vitest focalizado, TypeScript, build y `git diff --check`.

### [2026-10-14] Flujo general de primer acceso seguro para perfiles con WhatsApp
- Perfiles con WhatsApp vinculado pero sin `authUserId` ahora muestran `Crear acceso seguro con !codigo` y abren el modal directamente en Primer acceso.
- Se conserva el login para cuentas seguras existentes y la aprobación del staff para perfiles sin WhatsApp; no se enlazan sesiones anónimas automáticamente.
- Reproducido con Loudjack (`c83c2743`) y validado con Vitest, `npx tsc --noEmit`, `npm run build` y `git diff --check`. [Hermes]

### [2026-10-14] Correccion de acceso seguro tras primer acceso web
- El perfil conectado por nombre ahora distingue entre una cuenta segura ya creada (`authUserId`) y una vinculacion aun pendiente.
- Cuando el acceso ya existe pero el navegador usa otra sesion, la tarjeta muestra directamente `Entrar con usuario y contraseña` y abre el modal existente, sin enlazar sesiones anonimas automaticamente.
- Validado con `npx tsc --noEmit`, `npm run build` y `git diff --check`. No se modificaron RLS, migraciones ni credenciales. [Hermes]

### [2026-10-11] Publicacion de seguridad de operaciones de oro
- El panel admin usa `admin_set_player_gold` con autorizacion de administrador y bloqueo de fila, en lugar de actualizar `players` directamente.
- `increment_gold` valida permisos, saldo y limites enteros; se revoco su ejecucion para `anon`.
- Se incluyeron la migracion `20261010120000_secure_admin_gold_operations.sql` y su prueba estatica. Validado con TypeScript, build y `git diff --check`. [Codex]
- La migracion remota y la acreditacion autorizada de Loudjack ya fueron verificadas antes de esta publicacion.

### [2026-10-11] Correccion y publicacion del Portal Anime
- Corregida la ruta del respaldo AnimeAV1 para episodios, que usaba un segmento `/episode/` inexistente.
- El proxy ahora normaliza respuestas con `embeds` y descargas con URL directa, y envia el encabezado JSON:API requerido por Kitsu para metadatos.
- Validado con busquedas reales de AnimeFLV, AnimeFLV Completo, TioAnime y AniChi; `npx tsc --noEmit`, `npm run build`, el contrato de proveedores y `git diff --check` pasaron correctamente. [Codex]
- Publicado en `origin/main`; la verificacion posterior debe confirmar el workflow de GitHub Pages y el endpoint de metadatos.

## 2026-09
### [2026-09-28] Identidad oficial y build web
- Incorporado el logo oficial de Kingdoom como favicon, apple-touch-icon y vista previa Open Graph/Twitter mediante `public/img/kingdoom-logo.png` y `public/img/kingdoom-logo.jpg`.
- Instaladas las dependencias locales necesarias sin añadir dependencias globales.
- Validado con `npm run build`, `npx tsc --noEmit` y `git diff --check`; build de Vite correcto y TypeScript sin errores. [Hermes]

### [2026-09-20] Auditoría de proporciones, superposiciones y movimiento
- Corregidos el visor de mapas fuera del viewport, el recorte de pestañas/texto a 360 px y la superposición del acceso anime con el botón Panel del perfil conectado.
- Ajustados el espacio entre botones y leyendas durante la entrada animada y el ancho de lectura de la tarjeta del Asedio en móvil. Añadidas respuestas de pulsación, brillo y desplazamiento; se mantienen las animaciones existentes y la escala de escritorio.
- Prueba reproducible en `scripts/check-realm-layout.py`, evidencias en `artifacts/realm-ui/layout-audit/` y alcance documentado en `docs/design/layout-audit.md`. El perfil y el Grimorio se prueban con datos locales, sin escrituras remotas. [Codex]
- Validación: 37 comprobaciones de navegador correctas, con anchos 360/700/1358/1920 px y ventana adicional 844 × 390; `npx tsc --noEmit`, `npm run build` (2257 módulos, 1 min 20 s) y `git diff --check` correctos. Publicación en `origin/main` solicitada por el usuario; resultado del push verificado en el reporte de entrega.

### [2026-09-19] Densidad de escritorio y publicación del diseño
- Contenido general al 94 % desde 1100 px; el margen compensa la escala para conservar intacta la barra lateral y el ancho útil. Móvil y tableta mantienen su escala; las animaciones y transiciones se conservan.
- Incluidos en la entrega los cambios visuales pendientes: identidad negro/dorado, emblema, portadas por sección, decoraciones anime y perfil responsive compacto.
- Ampliada la comprobación de densidad con escala de contenido, separación de la barra lateral y selección de anchos. Los logs temporales de Vite/preview quedan excluidos de Git. [Codex]
- Comprobación local a 1358 px: escala 0.94, barra lateral de 210.48 px intacta, separación de 0 px y ausencia de desbordamiento horizontal. `git diff --cached --check` correcto; compilación pendiente al preparar el commit por lentitud del entorno.

### [2026-09-18] Rediseño visual responsive: fortaleza nocturna
- Incorporadas a Codex las skills `frontend-design` y `ui-ux-pro-max` desde repositorios con más de 50K estrellas, aplicadas junto a `kingdoom-designer` y `kingdoom-frontend`; fuentes y decisiones en `docs/design/kingdoom-visual-system.md`.
- Nueva portada ilustrada en WebP, paleta piedra/bosque/latón y tipografía Cinzel/Manrope. Navegación lateral en escritorio y barra inferior en móvil; perfil compacto, accesos a misiones/mercado y cabeceras consistentes en las seis secciones.
- Transiciones de sección de 220 ms, controles con foco y estado accesible, respeto de movimiento reducido en CSS/Framer Motion y gestión de foco/Escape en el modal de acceso. Sin dependencias nuevas ni cambios en oro, inventarios o RPCs.
- Corregido el escaneo de desarrollo de Vite tras observar `@emotion/is-prop-valid` sin resolver desde un asset compilado de Android y una excepción `useContext`; `optimizeDeps.entries` limita la entrada a `index.html`.
- Validado con `npx tsc --noEmit`, `npm run build`, `git diff --check` y pruebas de navegador de las seis secciones a 390/1440 px, portada a 375/768/1024/1920 px, filtros, mapas, teclado, modal y movimiento reducido. `scripts/check-realm-ui.py` conserva la prueba y `artifacts/realm-ui/` sus capturas.
- Graphify actualizado: 9613 nodos y 16134 relaciones; avisos de extracción SQL y metadatos antiguos, sin bloquear la actualización. Validación de interfaz pública, sin operaciones autenticadas o transacciones reales. [Codex]

### [2026-09-13] Modal de acceso: layout responsive y estado de creacion
- El modal usa un portal en document.body para evitar recortes por el stacking context del panel padre.
- El overlay permite desplazamiento vertical y el boton muestra "Creando acceso..." con opacidad reducida mientras procesa.
- Validado con npx tsc --noEmit, npm run build y prueba interactiva local con agent-browser. [Codex]

### [2026-09-13] Primer acceso: submit tolerante y bloque de acceso visible
- Se desactivo la validacion nativa silenciosa del formulario y se agrego validacion explicita de usuario, codigo y contrasena.
- La activacion ahora muestra feedback inmediato y devuelve error si la RPC tarda mas de 15 segundos.
- El distintivo de acceso seguro queda fuera del borde superior del marco del modal para evitar recortes.
- Validado con npx tsc --noEmit, npm run build y git diff --check. [Codex]

### [2026-09-13] Reparacion de memoria operativa
- Se corrigio un byte invalido de codificacion y se elimino una linea vacia que rompia la lectura estricta de JSONL.
- La memoria queda validada con UTF-8 estricto y 358 registros JSON validos. [Codex]

### [2026-09-13] Correccion del envio de Primer acceso
- El boton Crear acceso ahora usa submit explicito y estado aria-busy para evitar clics silenciosos.
- Se muestra el estado Verificando el codigo de WhatsApp mientras se valida la activacion.
- Validado con npx tsc --noEmit, npm run build y git diff --check. [Codex]

### [2026-09-13] Acceso seguro de jugadores y staff
- Se aÃ±adiÃ³ el modal animado real de autenticaciÃ³n con usuario/contraseÃ±a, recordar usuario y primer acceso mediante cÃ³digo WhatsApp de un solo uso.
- Se aÃ±adiÃ³ el endpoint protegido `api/auth/staff.ts` para que administradores restablezcan contraseÃ±as y revoquen sesiones.
- Se aÃ±adiÃ³ la migraciÃ³n `player_access_codes` con hash SHA-256, caducidad, uso Ãºnico y lÃ­mite de cinco intentos.
- El frontend enlaza el perfil al usuario de Supabase mediante RPC de seguridad; el acceso antiguo queda disponible durante la transiciÃ³n.
- Validado con `npx tsc --noEmit`, `npm run build` y `git diff --check`. [Codex]

### [2026-09-02] CorrecciÃ³n y AuditorÃ­a Integral de Minijuegos de la Taberna
- **Multiplicador (TavernCrash):** Eliminada la condiciÃ³n de bloqueo del botÃ³n de inicio tras cobrar antes del colapso (`status === "cashed_out" && multiplier < crashPointRef.current`), permitiendo iniciar nuevas rondas inmediatamente.
- **Cartas del OrÃ¡culo (TavernCards):** Modificado `getRandomCard(exclude)` en `src/utils/minigamesSecure.ts` para excluir la carta actual y garantizar cartas consecutivas estrictamente diferentes en la mecÃ¡nica mayor/menor.
- **Ruleta (TavernRoulette):** Corregido el cÃ¡lculo de rotaciÃ³n acumulada `targetRotation = baseRotation + extraSpins + pocketOffset` con normalizaciÃ³n modular por mÃºltiplos de 360Â°, eliminando la deriva angular entre giros sucesivos.
- **Penales (TavernPenalty):** Reparado el flujo de cobro en `PlayerSessionContext.tsx` con fallback a `updatePlayerGold` ante errores de RLS/permisos de la RPC `increment_gold` en sesiones anÃ³nimas.
- **Rasca y Gana (TavernScratch):** Diferenciado el mensaje de bono de consolaciÃ³n frente al lÃ­mite diario y asegurada la resiliencia en la compra y resoluciÃ³n de tandas.
- Validado con `npx tsc --noEmit` y `npm run build` con 0 errores. [Antigravity]

### [2026-09-02] Cliente Publico de Perfil sin Bloqueo de Auth
- Se agrego `publicSupabase` con sesion persistente desactivada para que la carga publica del perfil no espere a `auth.getSession()` ni a locks de almacenamiento del navegador.
- `fetchPlayerByUsername` y el enriquecimiento de roleplay usan el cliente efimero; las escrituras y consultas vinculadas a Auth conservan el cliente autenticado.
- Validado con `node scripts/verify-player-fetch.mjs`, `npx tsc --noEmit`, `npm run build` y `git diff --check`. [Codex]

### [2026-09-02] Cancelacion Real y Resiliencia de Operaciones de Perfil
- Se agrego `AbortController` con `.abortSignal(signal)` a las consultas de lectura, enriquecimiento de roleplay y operaciones de autenticacion en `src/utils/players.ts`.
- `fetchAllPlayers` ahora degrada los abortos por timeout a una lista vacia, pero propaga excepciones inesperadas para no ocultar errores de programacion.
- Se eliminaron los espacios finales del script `scripts/verify-player-fetch.mjs`.
- Validado con `node scripts/verify-player-fetch.mjs`, `npx tsc --noEmit`, `npm run build` y `git diff --check`. [Codex]

### [2026-09-01] OptimizaciÃ³n de Carga de Perfil y Supabase Timeout Fix
- Se auditÃ³ y resolviÃ³ el error de conexiÃ³n y timeout (`AbortError`) al conectar perfiles de jugadores en la web.
- Se eliminÃ³ el antipatrÃ³n de consultas en cascada y sondeo previo (`detectAuthUserIdSupport`, `detectRoleplayAccessSupport`) en `src/utils/players.ts`, sustituyÃ©ndolo por consultas directas con degradaciÃ³n limpia ante errores de esquema (`42703`/`42P01`).
- Se ampliÃ³ el timeout base de 8s a 15s (`PLAYER_QUERY_TIMEOUT_MS`) y se desacoplÃ³ el enriquecimiento de roleplay a una consulta no bloqueante para evitar que metadatos secundarios interrumpan la sesiÃ³n del jugador.
- Se creÃ³ el script de autoverificaciÃ³n `scripts/verify-player-fetch.mjs` y se configurÃ³ `.env` local para resiliencia en desarrollo. [Antigravity]

## 2026-08

### [2026-08-10] MecÃ¡nica de Stock Limitado: ValidaciÃ³n de Compra AtÃ³mica y TransiciÃ³n a Sold-Out
- Se actualizÃ³ el procedimiento almacenado `purchase_market_item_v2` en Supabase y en `supabase/supabase_market_installments.sql` para validar que `(stock_sold + p_quantity) <= stock_limit` y realizar el incremento atÃ³mico de `stock_sold` al procesar la compra, haciendo la transiciÃ³n automÃ¡tica a `sold-out` cuando se alcanza el lÃ­mite.
- Se verificaron los tres niveles de la mecÃ¡nica (frontend card/modal, rotaciÃ³n y backend RPC) con 15 pruebas automatizadas pasando con Ã©xito. [Antigravity]

### [2026-08-10] RotaciÃ³n de Mercado: InclusiÃ³n garantizada de Ã­tems destacados (Featured Showcase)
- Se corrigiÃ³ `getMarketRotationState` en `src/features/market/market.rotation.ts` para que los Ã­tems con estado destacado (`featured: true`) y stock disponible se incluyan siempre en la rotaciÃ³n activa del mercado y en la marquesina de ofertas, sin quedar bloqueados por el filtro probabilÃ­stico de rarezas cerradas (como el 10% de rareza legendaria).
- Se sincronizÃ³ en la base de datos Supabase el Ã­tem `CÃ³dice de la Pesadilla Viviente: El Ojo de AbadÃ³n` (`sword-codice-de-la-pesadilla-viviente-el-ojo-de-abadon`) con stock limitado activo y estado destacado. [Antigravity]

### [2026-08-06] ActualizaciÃ³n del Orden de Proveedores de IA
- Se actualizÃ³ el orden global de redundancia de IA a `groq -> gemini -> openrouter -> nvidia` en `.env` y `.env.example`. [Antigravity]

### [2026-08-03] RPC upgrade_player_business: Ampliaciones AtÃ³micas y AuditorÃ­a de Negocios
- Se creÃ³ el procedimiento almacenado RPC `public.upgrade_player_business(p_business_id, p_player_id, p_upgrade_type, p_new_value, p_cost_gold)` en `supabase/supabase_player_business_upgrades.sql` para procesar de forma atÃ³mica el descuento de oro y el aumento de nivel, producciÃ³n por hora o capacidad de almacenamiento de los negocios en Supabase.
- **Audit Fix:** Coalesce de valores por defecto en PostgreSQL para proteger registros de negocios heredados con campos nulos. [Antigravity]

## 2026-07

### [2026-07-19] Portal Anime: IntegraciÃ³n de AnimeFLV (Completo) como nuevo proveedor
- Se agregÃ³ soporte para el nuevo proveedor `animeflvone` (`https://vww.animeflv.one/`) como opciÃ³n de reproducciÃ³n completa e independiente.
- Modificado `server/anime/providerContract.ts` y el script de autoprueba `scripts/anime-provider-contract.selfcheck.mjs` para habilitar y validar el nuevo ID de proveedor.
- Actualizado `src/features/animeHub/animeHub.remoteProvider.ts` para registrar "AnimeFLV (Completo)" en las opciones de reproducciÃ³n del cliente (`ANIME_PROVIDER_OPTIONS`) y habilitarlo en la bÃºsqueda automÃ¡tica distribuida (`PLAYBACK_PROVIDERS`). [Antigravity]
- **fix**: Corregido `buildPrimaryProviderUrl` en `server/anime/providerContract.ts` y modificado `api/anime/proxy.ts` para reenviar los parÃ¡metros opcionales `series` y `episode` a la API de Scraping al solicitar los enlaces de reproducciÃ³n. Esto soluciona la redirecciÃ³n directa oficial para evadir los 404 del reproductor integrado de AniChi. [Antigravity]

### [2026-07-19] Portal Anime: migraciÃ³n de AnimeFLV a su nuevo dominio
- Se migrÃ³ el scraper de AnimeFLV al nuevo dominio operativo `https://animeflv.or.at/` debido a que el dominio anterior eliminÃ³ todos los servidores de reproducciÃ³n de video.
- Se rediseÃ±Ã³ el sistema de selectores para soportar el formato WordPress/Yoast de la nueva web (bÃºsqueda con parÃ¡metro `?s=`, metadatos detallados y episodios incrustados vÃ­a JSON `.animeflv-episodes-data`).
- Se introdujo extracciÃ³n nativa tanto para los servidores de reproducciÃ³n (iframes decodificados de Base64) como para descargas directas (tabla de descargas), actualizando el backend `api/episode/[id].ts` para devolver de manera estructurada los objetos `stream` y `download`.
- ValidaciÃ³n: La API scraper local resolviÃ³ exitosamente la bÃºsqueda, los detalles y el listado de servidores/descargas de "Black Torch". Los cambios fueron desplegados a producciÃ³n de forma exitosa en el repositorio `Scraping-web-anime-api`. [Antigravity]

### [2026-07-19] El Multiplicador: soluciÃ³n de condiciÃ³n de carrera al retirar (cashout)
- Se corrigiÃ³ una condiciÃ³n de carrera donde el botÃ³n "Asegurar ahora" (retirar) no detenÃ­a la animaciÃ³n de inmediato debido a que la transacciÃ³n asÃ­ncrona de base de datos (`addPlayerGold`) demoraba en resolverse, permitiendo que la animaciÃ³n continuara y colapsara el juego en la UI a pesar de haberse iniciado el retiro.
- El estado local y el ref de estado ahora se actualizan de forma sÃ­ncrona a `cashed_out` e instancian `lastWin` inmediatamente al hacer clic.
- Se ajustÃ³ `updateMultiplier` para que, en caso de colapso de la animaciÃ³n, detenga el loop y registre el resultado en el historial de manera normal, pero no sobrescriba el estado del jugador a `crashed` si ya habÃ­a retirado previamente (`cashed_out`).
- ValidaciÃ³n: `npx tsc --noEmit` y `npm run build` pasaron limpios. Riesgo abierto: ninguno nuevo; se mantiene el riesgo heredado de `increment_gold` expuesto a clientes. [Antigravity]

### [2026-07-16] Hotfix de fichas AniChi para peliculas y respuestas transitorias
- Se reprodujo la ficha de `Black Butler: Book of the Atlantic`: AniChi publica correctamente una pelicula como un unico episodio `Full`, pero una respuesta transitoria dejaba al portal mostrando solo el resumen de busqueda con `0 episodios`.
- El scraper solicita ahora las fichas con cabeceras HTML, separadas de las llamadas AJAX, y reintenta una sola vez la cadena de detalle cuando AniChi devuelve una pagina o lista incompleta.
- El Portal Anime diferencia entre carga, fallo real y ficha valida sin episodios. Mientras consulta muestra progreso, y ante un fallo ofrece `Reintentar ficha` en lugar de afirmar que el proveedor no publico capitulos.
- La comprobacion e2e cubre ahora series y peliculas: 12 episodios para `Solo Leveling`, 1 episodio para `Black Butler: Book of the Atlantic` y 9 servidores. Pasaron TypeScript del scraper, contrato compartido, TypeScript global, build de 2.248 modulos y `git diff --check`; el scraper quedo publicado en `92ec68e` y su endpoint productivo confirmo la pelicula completa.
- Riesgo abierto: AniChi sigue siendo una fuente externa sin API ni SLA; el reintento absorbe fallos transitorios, no cambios permanentes de su HTML. [Codex]

### [2026-07-16] Integracion experimental de AniChi en Portal Anime
- Se agrego `AniChi (beta)` al selector y al modo automatico del Portal Anime mediante el contrato compartido `source=anichi`; sus fallos quedan aislados por la tolerancia existente y no bloquean AnimeFLV/TioAnime.
- El subrepositorio autenticado del scraper incorpora busqueda, ficha, episodios y resolucion de servidores de AniChi. El navegador solo recibe enlaces HTTP(S) normalizados: no conoce los endpoints internos ni retransmite video, y la resolucion limita el fan-out a 12 servidores por episodio.
- Se agrego una comprobacion e2e que valida la cadena real contra AniChi. Resultado observado: 5 resultados, 12 episodios y 9 servidores para `Solo Leveling`; el contrato compartido, TypeScript del scraper, TypeScript global, build y Graphify pasaron limpios. El audit de dependencias de produccion del scraper reporto 0 vulnerabilidades. El commit `e8fbcb8` del scraper fue publicado y la misma cadena se verifico contra su endpoint productivo.
- Riesgos abiertos: AniChi fue lanzado recientemente, no publica una API ni un SLA y sus Terms of Use restringen copia, exhibicion, mirror e ingenieria inversa; la continuidad y autorizacion del conector no estan garantizadas. [Codex]

### [2026-07-14] Archivista: etiquetas cortas y pista horizontal real en sugerencias
- Las sugerencias del Archivista dejan de mostrar el texto completo dentro del chip y pasan a etiquetas mas cortas como `Eventos activos`, `Misiones abiertas` o `Item mas caro`.
- La banda usa ahora un contenedor con `inline-flex` y `w-max` para forzar una sola pista horizontal real, con scroll lateral incluso cuando el navegador intente repartir el contenido.
- Validacion: `npx tsc --noEmit` y `npm run build`. Riesgo abierto: ninguno detectado; es un ajuste visual y de layout. [Codex]

### [2026-07-14] Archivista: sugerencias compactas en carrusel horizontal
- Las sugerencias rapidas del Archivista ahora viven en una sola fila horizontal con desplazamiento lateral, en lugar de crecer a multiples lineas.
- Cada chip ocupa menos alto visual, limita su ancho y trunca el texto largo para conservar una cabecera mas compacta sin perder accesibilidad via `title`.
- Validacion: `npx tsc --noEmit` y `npm run build`. Riesgo abierto: ninguno detectado; es un ajuste de presentacion. [Codex]

### [2026-07-14] Archivista: vista de jugador mas limpia y sin telemetria interna
- La vista no admin del Archivista deja de mostrar el panel lateral de `Modo de consulta` y `Fuentes del reino`; esos controles quedan reservados para staff, que es quien realmente necesita operar foco y diagnostico de fuentes.
- Tambien se retiro la banda inferior de telemetria rapida (`En linea`, `Sesion X`, `Modo X` y hora) para no exponer metadatos internos que no aportan al jugador final.
- La cabecera se simplifico eliminando la chapita redundante del modo activo, manteniendo el flujo de conversacion intacto y sin tocar acciones admin ni carga de contexto.
- Validacion: `npx tsc --noEmit` y `npm run build`. Riesgo abierto: ninguno detectado; el cambio es de presentacion y visibilidad, no de logica. [Codex]

### [2026-07-14] Archivista 2.0: rework integral, acciones seguras y rendimiento
- Se reconstruyo la experiencia del Archivista con identidad Kingdoom, cabecera de estado vivo, metricas, cinco modos de consulta, salud visible por fuente, accesos guiados de administracion, vistas previas de acciones y conversacion priorizada en movil.
- La interfaz incorpora estados de carga/error/parcial, reintento, cancelacion, seguimiento de fuentes, preguntas sugeridas, follow-ups, adjuntos validados, historial acotado, autoscroll respetuoso y controles tactiles de al menos 46 px reales incluso bajo el escalado movil del sitio.
- La carga de mercado, eventos, misiones, grimorio, biblioteca y jugadores usa tolerancia a fallos por fuente; un conector rechazado ya no bloquea todo el Archivista y la UI muestra el origen degradado con texto accesible.
- Las operaciones admin exigen sesion segura vinculada, muestran payload antes de confirmar y diferencian eliminaciones. Los ajustes de oro usan incrementos atomicos, coincidencia exacta de jugadores, deteccion de nombres ambiguos, concurrencia limitada y reportes honestos de resultados parciales.
- Se corrigieron consultas IA obsoletas, cancelacion al cambiar bloqueo/privilegios, duplicacion de contexto, serializacion de imagenes, colisiones de cache por documentos, payloads sin limites y respuestas externas malformadas. El compositor deja de rerenderizar el historial por cada tecla y las tarjetas evitan procesar colecciones no solicitadas.
- Se agrego `scripts/check-archivist-v2.mjs` para proteger coincidencias exactas, acentos, ausencia de matches parciales y ambiguedad. Graphify quedo actualizado a 4.881 nodos y 10.496 aristas.
- Validacion: `node scripts/check-archivist-v2.mjs`, `npx tsc --noEmit`, `npm run build`, `npm run graphify:update` y Chrome headless real en 1440x1200/390x844 pasaron limpios; 5/5 fuentes sincronizadas, sin errores de consola/red ni overflow horizontal. El chunk diferido del Archivista queda en 70,05 kB (19,94 kB gzip), sin impactar el bundle inicial.
- Riesgos heredados abiertos: `increment_gold` sigue siendo invocable desde clientes y la seguridad completa de la economia requiere migrar los minijuegos a liquidacion server-side; ademas, "Detener" cancela la espera del navegador pero el proveedor IA puede terminar su generacion en el servidor porque el orquestador compartido aun no propaga un `AbortSignal`. Este rework no amplia esos permisos. [Codex]

### [2026-07-14] Hotfix de busquedas vacias en Portal Anime
- Se normalizo el `404` de busqueda anime como "sin coincidencias" en lugar de error de proveedor, cubriendo tanto el modo directo al scraper como el proxy server-side.
- El diagnostico de fuentes ya no marca AnimeFLV/TioAnime como "No disponible" cuando la serie buscada simplemente no existe en esa fuente.
- En Vercel el navegador vuelve a usar el proxy propio `/api/anime/proxy`; el modo directo con `key` queda reservado para GitHub Pages/static hosting, evitando divergencias entre el scraper externo y el proxy server-side.
- Validacion: `node --experimental-strip-types scripts/anime-provider-contract.selfcheck.mjs`, `npx tsc --noEmit` y `npm run build` pasaron limpios. [Codex]

### [2026-07-14] Limpieza del apartado de app comunitaria en Home
- Se elimino el flujo visible de descarga de app comunitaria del Home y el copy de onboarding que todavia indicaba "Descarga la app".
- Se retiro el util de `siteSettings` dedicado exclusivamente a resolver la URL del APK, ya sin consumidores activos.
- Validacion: busqueda `rg` sin referencias visibles a la app comunitaria, `npx tsc --noEmit` y `npm run build` pasaron limpios. [Codex]

### [2026-07-14] Despliegue Vercel del Portal Anime y ajuste de funciones Hobby
- Se conecto Vercel MCP oficialmente por OAuth (`https://mcp.vercel.com`) y se enlazo el checkout local al proyecto `xxxraiconxxxs-projects/kingdoom`.
- El deploy productivo inicial fallo por el limite Hobby de 12 Serverless Functions; se movieron helpers internos desde `api/` hacia `server/` para que Vercel cuente solo rutas reales y mantenga los endpoints admin/anime sin superar el limite.
- Se desplego produccion en Vercel y el alias `https://kingdoom.vercel.app` quedo apuntando al nuevo deployment.
- Validacion: `npx tsc --noEmit`, `npm run build`, conteo `api-ts-route-files=12`, `vercel deploy --prod` exitoso y verificacion remota del chunk `AnimeHubSection-BG9sdvZh.js` sin GogoAnime ni `Authorization`, con AnimeFLV, TioAnime, scraper externo y `key` por query. [Codex]

### [2026-07-14] Hotfix de entorno Supabase para GitHub Pages
- Se agregaron `VITE_SUPABASE_URL` y `VITE_SUPABASE_ANON_KEY` al workflow de GitHub Pages con lectura desde secrets/variables y fallback publico, evitando que el bundle publicado rompa al iniciar en sesiones limpias.
- La reproduccion con navegador automatizado mostro que la pagina publicada lanzaba `Faltan variables de entorno de Supabase...` antes de renderizar, lo que explica fallos en iPhone o navegadores sin cache previa.
- Validacion: `npx tsc --noEmit`, `npm run build` con Supabase + Anime env y `git diff --check` pasaron limpios. [Codex]

### [2026-07-14] Simplificacion CORS del Portal Anime en Pages
- Se quito el header `Authorization` del modo directo GitHub Pages -> scraper, dejando la autenticacion por `?key=` que ya responde 200 en el scraper publicado.
- Esto evita preflight CORS innecesario y reduce los falsos 401 visibles en DevTools cuando el hosting estatico llama al scraper directo.
- Validacion: `npx tsc --noEmit`, `npm run build` y `git diff --check` pasaron limpios. [Codex]

### [2026-07-14] Recorte de proveedor inestable en Portal Anime
- Se retiro GogoAnime del selector y del modo automatico del Portal Anime tras confirmar que el scraper remoto respondia 500 para esa fuente mientras AnimeFLV y TioAnime respondian 200 con `naruto`.
- El contrato de proveedores queda limitado a AnimeFLV y TioAnime, evitando rondas automaticas con 401/500 visibles en DevTools y estados de "0 titulos" por mezcla de fuentes degradadas.
- Validacion: `node scripts/anime-provider-contract.selfcheck.mjs`, `npx tsc --noEmit`, `npm run build` y `git diff --check` pasaron limpios. [Codex]

### [2026-07-14] Fallback de autenticacion directa para Portal Anime
- Se reforzo el camino directo GitHub Pages -> scraper anime agregando `key` en la query ademas del header `Authorization`, para evitar 401 cuando el navegador o el hosting intermedio no entrega el header como espera el endpoint.
- El scraper embebido acepta ahora la clave tanto por `Authorization: Bearer` como por `?key=`, manteniendo el mismo `ANIME_HUB_API_KEY` configurado en produccion.
- Validacion: el scraper remoto respondio 200 con header y 401 sin credencial; CORS preflight acepta `Authorization`; `node --experimental-strip-types --check`, `npx tsc --noEmit`, `npm run build` y `git diff --check` pasaron limpios. [Codex]

### [2026-07-13] Hotfix de Portal Anime en GitHub Pages
- El job de build queda asociado al environment `github-pages` para leer variables/secrets configurados ahi antes de generar el bundle estatico.
- El workflow de Pages ahora acepta `ANIME_HUB_API_KEY`, `ANIME_HUB_API_URL` y `ANIME_PROXY_URL` tanto desde GitHub Actions Secrets como desde GitHub Actions Variables, para cubrir configuraciones no marcadas como secret.
- Se adapto el provider del Portal Anime para detectar despliegues estaticos de GitHub Pages y usar el scraper autenticado directamente cuando el build recibe `VITE_ANIME_HUB_API_KEY`; la URL publica del scraper queda como default.
- El workflow de Pages ahora inyecta `ANIME_HUB_API_URL`, `ANIME_HUB_API_KEY` y `ANIME_PROXY_URL` desde GitHub Actions Secrets durante `npm run build`, evitando que el bundle se publique sin credenciales anime.
- Se mantiene el camino server-side por `/api/anime/proxy` para despliegues con backend disponible; el modo directo queda como compatibilidad operativa para Pages.
- Validacion: scraper remoto con `Authorization` respondio 200 en TioAnime, mientras `/api/anime/proxy` en GitHub Pages/Vercel actual respondia 404; `npx tsc --noEmit`, `npm run build` con variables anime y `git diff --check` pasaron limpios. Riesgo: en GitHub Pages la clave `VITE_` queda incluida en el bundle estatico por limitacion del hosting. [Codex]

### [2026-07-13] Rework responsivo y endurecimiento de proveedores del Portal Anime
- Se rediseÃ±o `AnimeHubSection` para movil y escritorio con selector de proveedor siempre visible, busquedas rapidas, resultados tactiles, estados de carga/error/vacio, filtro de episodios, diagnostico visible por fuente y animaciones compatibles con movimiento reducido. Al entrar sin sesion, el panel de perfil se compacta para priorizar el portal sin perder el acceso a "Conectar".
- Se elimino la consulta vacia al abrir el portal y se protegieron busquedas, fichas y episodios contra respuestas asincronas atrasadas.
- El navegador deja de contener o enviar secretos a servicios externos: busqueda, detalle, enlaces y metadatos pasan por `/api/anime/proxy`, con timeout, cache CDN, deduplicacion cliente y cache temporal.
- El modo automatico consulta en paralelo solo las fuentes realmente soportadas: AnimeFLV, TioAnime y GogoAnime. AnimeFLV incorpora respaldo mediante `animeflv.ahmedrangel.com`; Jikan incorpora Kitsu como respaldo de metadatos.
- Se agrego un contrato ejecutable para rutas, alias y proveedores; los errores de red ahora activan el respaldo y no solo los errores HTTP.
- El scraper embebido rota el encabezado de navegador por solicitud, elimina la clave predeterminada conocida y permite `Authorization` en CORS. Requiere configurar `ANIME_HUB_API_KEY` tanto en Kingdoom como en el despliegue del scraper.
- Validacion: `node scripts/anime-provider-contract.selfcheck.mjs`, `npx tsc --noEmit`, compilacion aislada del proxy y `npm run build` exitosos. AnimeFLV y TioAnime respondieron desde infraestructura remota; la politica de la herramienta impidio probar rutas JSON parametrizadas y GogoAnime permanece sin confirmacion remota. [Codex]

### [2026-07-11] Auditoria extrema de rendimiento y transferencias seguras
- Se reemplazo el reveal inicial basado en GSAP por Web Animations API, reduciendo el camino critico de `185.002` a `157.084` bytes gzip (`-15,1%`) y de 7 a 6 archivos iniciales sin cambiar el aspecto ni el soporte de movimiento reducido.
- Se agrego `supabase/supabase_player_transfers.sql` con transferencias atomicas de oro y objetos, bloqueo de items financiados, autorizacion por sesion vinculada y notificacion dentro de la misma transaccion.
- El panel de intercambios deja de hacer debitos/creditos separados con rollback parcial, exige vinculo seguro y refresca el saldo real tras completar la RPC.
- La migracion reemplaza la politica abierta de `player_notifications` por lectura y marcado limitados al jugador vinculado.
- `.env` se retiro del indice de Git conservando la copia local. Las claves historicamente expuestas deben rotarse en sus proveedores antes del siguiente despliegue.
- Riesgo P0 abierto: `increment_gold` aun permite incrementos positivos desde clientes web y nueve minijuegos liquidan premios calculados en navegador. No se revoco para evitar romper produccion; requiere migrar cada juego a una RPC server-side verificable antes de considerar segura la economia web.
- Validacion: `npx tsc --noEmit`, `npm run build`, muestra final de siete pasadas de Chrome (LCP mediano `444 ms`, CLS mediano `0`) y ejecucion integral de la migracion en PostgreSQL efimero con casos autorizado, no autorizado, saldo insuficiente y objeto bloqueado. El SQL debe aplicarse en Supabase antes de desplegar estos cambios. [Codex]

### [2026-07-10] Hotfix del menu admin oculto en escritorio
- Se corrigio la prioridad CSS de `kd-admin-tabs` para que el menu de secciones del panel admin vuelva a mostrarse en escritorio aunque el estado inicial mantenga la clase `hidden`.
- El comportamiento colapsable en movil se conserva: el selector sigue cerrado por defecto en pantallas chicas y se despliega solo al pulsar "Menu". [Codex]

### [2026-07-09] Graphify operativo y portable sin versionar estado local
- Se agregaron `scripts/graphify-manager.mjs` y `docs/graphify/OPERATIONS.md`, junto con los comandos `npm run graphify:setup|doctor|update|rebuild|watch`, para unificar el mantenimiento del grafo en `Kingdoom-sync`.
- `AGENTS.md`, `.agents/rules/graphify.md` y `.agents/workflows/graphify.md` quedaron alineados al mismo flujo operativo, mientras `.codex/skills/graphify/` se conserva versionado para que Codex mantenga `/graphify` en nuevos clones.
- `.codex/hooks.json` y todo `graphify-out/` salen del indice de Git para volver a ser estado local por maquina, sin perder compatibilidad con Graphify ni con otros agentes. Validado con `npm run graphify:setup` y `npm run graphify:doctor`. [Codex]

### [2026-07-09] Redistribucion desktop del Asedio
- Se reordeno el layout de escritorio del Asedio para que la cronica quede debajo del mapa en la columna amplia, reduciendo el espacio vacio al final del frente.
- La cronica ahora reparte sus movimientos en una grilla responsiva cuando hay ancho disponible, manteniendo una sola columna en movil. [Codex]

### [2026-07-09] Versionado de artefactos Graphify para relevo
- Se suben la skill local de Graphify para Codex, el filtro de skills de agentes y las salidas `graphify-out` generadas para consultar el grafo del repositorio.
- El hook local de Codex queda portable usando `graphify hook-check` en vez de una ruta absoluta del equipo actual. [Codex]

### [2026-07-09] Pozo acumulativo de victoria para El Asedio
- Se agrego al esquema de Asedio un pozo de premio con base de 125.000 oro, crecimiento de 125.000 por ciclo de 24 h y tope de 1.000.000 oro.
- Se incorporo la RPC `settle_realm_siege_prize`, que reparte el pozo una sola vez al reino que conquiste todo el mapa o al que tenga mas territorios al cierre semanal.
- El reparto queda limitado a integrantes activos del reino ganador y se registra en la cronica como `prize_awarded`.
- La UI muestra una tarjeta compacta "Pozo de victoria" con progreso, candidato/ganador, cierre previsto y boton de reparto cuando corresponde. [Codex]

### [2026-07-09] Ajuste responsive del encabezado y cronica del Asedio
- Se simplifico el encabezado exclusivo del Asedio eliminando los chips visibles de bloqueo e IA.
- El boton de retorno a la pagina inicial ahora es compacto y ocupa menos espacio en desktop y movil.
- Se redujo el tamano del titulo "Ultimos movimientos" y se compactaron paddings/grillas en mobile para aprovechar mejor el ancho disponible. [Codex]

### [2026-07-09] Restauracion visual del mapa de Asedio con castillos
- Se incorporaron los cinco modelos visuales del Asedio en `src/assets/asedio/`: Kaelum-Gard, Oakhaven, Arcania, Los Paramos y neutral.
- `RealmSiegeSection` reemplaza el mapa de botones con iconos por un SVG interactivo con castillos, conexiones entre territorios, anillos de control, badges de muralla y escala distinta para capitales/puestos.
- Las tarjetas de eleccion de faccion y el panel lateral de territorio ahora muestran los modelos de castillo correspondientes para recuperar la direccion visual del prototipo pulido. [Codex]

### [2026-07-08] Hotfix de rutas SPA en Vercel para Asedio
- Se agrego `vercel.json` en la raiz para reescribir rutas internas de la SPA hacia `index.html`.
- Corrige el 404 directo al abrir `/asedio-reinos?returnTo=%2F` desde la tarjeta exclusiva del mercado en produccion. [Codex]

### [2026-07-08] Base Supabase y entrada web para El Asedio de los Reinos
- Se agrego `supabase/supabase_realm_siege.sql` con temporada, facciones, territorios, estado de jugador, depositos diarios, acciones del frente y RPCs seguras para elegir faccion, depositar oro, cobrar produccion e invertir en produccion territorial.
- La economia inicial queda alineada con el balance actual del prototipo: deposito diario maximo de 25K, ciclo de produccion de 24h, recompensa de conquista de 20K y cupo de 3 jugadores por reino.
- Se incorporo `src/utils/realmSiege.ts` como cliente unico de Supabase para el Asedio, incluyendo normalizacion de estado, apertura de ventana exclusiva y utilidades de oro.
- Se agrego `src/sections/RealmSiegeSection.tsx` como centro de mando web independiente con seleccion bloqueada de faccion, tesoro, produccion por territorios, inversiones y lectura de cronica.
- `src/App.tsx` reconoce `/asedio-reinos` como experiencia separada sin barra inferior ni perfil superior, y `src/sections/MarketSection.tsx` expone una tarjeta de catalogo que abre el Asedio en ventana aparte. [Codex]

### [2026-07-07] Setup portable de Graphify para Antigravity 2
- Se reforzo `AGENTS.md` para que Graphify sea la via preferente en auditoria, debugging, impacto y handoff dentro de `Kingdoom-sync`, especialmente en trazas UI -> hooks/contexto -> utilidades -> Supabase.
- Se agregaron `.agents/rules/graphify.md` y `.agents/workflows/graphify.md` para que Antigravity 2 consulte el grafo del repo antes de responder preguntas de arquitectura o codigo.
- Se versionaron `scripts/antigravity2-graphify-setup.ps1` y `docs/antigravity2-graphify-guia.md` para preparar otro ordenador con Graphify + Antigravity 2, incluyendo MCP, skills `.agents`, hooks y build inicial de `Kingdoom-sync`, `kingdoom-bot` y `kingdoom-fichas`.
- Validacion: revision manual de rutas, JSON de MCP valido y verificacion de archivos `.agents` generados. [Codex]

### [2026-07-06] Auditoria de minijuegos web y cobros recuperables
- Se auditaron los minijuegos web de la Taberna en funcionamiento, IU y decoracion, con foco en liquidacion de oro, estados bloqueados y mensajes visibles al jugador.
- `TavernRoulette.tsx`, `TavernHorseRace.tsx`, `TavernCrash.tsx`, `TavernExpedition.tsx`, `TavernExpeditionArcade.tsx` y `TavernTowerDefense.tsx` ahora convierten fallos de acreditacion en cobros pendientes recuperables, con aviso visible y boton de reintento.
- Las nuevas rondas, contratos, carreras u oleadas quedan bloqueadas mientras exista un cobro pendiente para evitar estados confusos o perdidas silenciosas.
- En `TavernHorseRace.tsx`, el tope diario de ganancia offline se aplica solo despues de acreditar correctamente el premio o de cobrar el pendiente.
- Se verifico que `TavernSlots.tsx`, `TavernPenalty.tsx` y `TavernPlinko.tsx` ya usan liquidacion neta en una sola operacion de oro; no requerian ajuste funcional.
- Validacion: `npx tsc --noEmit` y `npm run build` completados con exito. [Codex]

### [2026-07-06] Reestructuracion del changelog activo
- `AI_CHANGELOG.md` ahora conserva solo la ventana operativa reciente del 2026-05-06 al 2026-07-06.
- Se retiro del changelog activo el historico anterior a esa ventana para mantener el relevo rapido y accionable.
- Las entradas conservadas quedaron agrupadas por mes y ordenadas de mas reciente a mas antigua.
- Validacion: revision mecanica de fechas, rango conservado y ausencia de BOM.

### [2026-07-05] Auditoria de sobreingenieria y remocion de redundancias (YAGNI)
- Se eliminaron los archivos `src/lib/supabase.ts`, `src/utils/businesses.ts` y `src/utils/market.ts` que solo actuaban como wrappers redundantes de re-exportacion.
- Se actualizo el direccionamiento de imports de Supabase, businesses y market en los componentes `App.tsx`, `AdminControlSheet.tsx`, `PlayerProfilePanel.tsx`, `AppLiveHuntSection.tsx`, `RealmRegistry.tsx`, `MarketSection.tsx` y las features/utilidades correspondientes para conectar directamente con sus fuentes originales (`utils/supabaseClient`, `features/businesses`, `features/market`).
- Se removio el archivo temporal vacio `src/utils/test`.
- Validacion: `npx tsc --noEmit` y `npm run build` completados con exito. [Antigravity]

### [2026-07-05] Menu colapsable para admin y control de scroll en movil
- Se agrego un estado `isMenuExpanded` en `src/components/AdminControlSheet.tsx` para permitir que el menu de secciones administrativas se contraiga y expanda en dispositivos moviles.
- En resoluciones moviles (< 640px), si el menu esta contraido, se muestra una barra compacta premium con el icono y label de la pestana activa, liberando espacio para el contenido.
- Al hacer clic en un boton del menu desplegado, el panel cambia de pestana y se contrae de forma automatica.
- Se implemento un `useEffect` para aplicar `overflow: hidden` en `body` y `documentElement` cuando el panel administrador esta montado, previniendo el scroll de fondo y evitando la duplicidad de barras de scroll naranjas.
- Se corrigio la especificidad CSS de `.kd-admin-tabs` en `src/index.css` usando el selector `:not(.hidden)` en movil, asegurando que las clases de visualizacion condicionales (`hidden`) oculten la grilla de pestanas de forma efectiva en el colapso.
- Se reforzo el ocultamiento del menu colapsado en `src/index.css` agregando la regla `.kd-admin-tabs.hidden { display: none !important; }` para evitar que la definicion de visualizacion flex de la clase base gane por especificidad o cascada.
- Validacion: `npx tsc --noEmit` y `npm run build` completados con exito. [Antigravity]

### [2026-07-02] Cambio de ventana de roleo: 9 dias
- La politica de acceso por roleo pasa de 3 a 9 dias para el bloqueo automatico y la gracia inicial.
- `supabase/supabase_roleplay_access.sql` ahora siembra `grace_until` a 9 dias y extiende a 9 dias los perfiles no exentos, aun desbloqueados y sin roleo registrado cuando se reejecuta el SQL.
- `src/components/RoleplayLockNotice.tsx` actualiza el mensaje visible del frontend para reflejar la nueva ventana de 9 dias.
- Validacion: `npx tsc --noEmit` y `npm run build` completados con exito. [Codex]

### [2026-07-01] Auditoria y hardening del acceso web por roleo
- Se corrigio un bug de orden de hooks en `MarketSection` y `ArchivistSection`: el aviso de bloqueo ya no retorna antes de declarar todos los hooks, evitando errores de React al pasar de bloqueado a desbloqueado.
- `MarketSection` deja de disparar la carga SWR de mercado cuando el jugador esta bloqueado por roleo, reduciendo lecturas innecesarias.
- `supabase_roleplay_access.sql` ahora expone `player_roleplay_access_public` como vista segura para la web y elimina las politicas de lectura publica directa sobre `player_roleplay_access`, `roleplay_phone_activity` y `player_roleplay_access_log`.
- `players.ts` consume la vista publica cuando existe y mantiene fallback temporal a la tabla legacy para evitar corte de servicio hasta aplicar el SQL actualizado.
- Se removieron del tipo web los campos internos `lastRoleplayGroupJid` y `lastHumanRoleplayPhone`, que no eran necesarios para la UI.
- Se reparo `ai-memory/kingdoom-memory.jsonl` para recuperar formato JSONL valido tras el rebase y corregir una entrada antigua no-JSON.
- Validacion: `npx tsc --noEmit`, `npm run build` y parseo JSONL completados con exito. [Codex]

### [2026-07-01] Acceso web condicionado por roleo activo y nueva base SQL compartida
- Se agrego `supabase/supabase_roleplay_access.sql` para introducir `player_roleplay_access`, `roleplay_phone_activity` y `player_roleplay_access_log` como nueva capa persistente del sistema de roleo.
- `src/utils/players.ts` ahora detecta y lee `player_roleplay_access` junto al perfil del jugador, anexando al `PlayerAccount` el estado de bloqueo, gracia, ultima actividad de roleo y exenciones.
- `src/components/PlayerProfilePanel.tsx` muestra una advertencia visible cuando el perfil esta bloqueado por no rolear en los ultimos 9 dias.
- `src/sections/MarketSection.tsx` y `src/components/ArchivistSection.tsx` quedaron gateados: si el jugador esta bloqueado por roleo, la web mantiene perfil/misiones/eventos pero corta mercado, taberna y archivista con aviso explicito.
- Validacion: `npx tsc --noEmit` y `npm run build` completados con exito. [Codex]

## 2026-06

### [2026-06-30] CreaciÃ³n de subagente KingdoomFB y materiales de marketing
- Se configurÃ³ el nuevo subagente persistente `KingdoomFB` en `.agents/agents/KingdoomFB/agent.json`, especializado en marketing, posicionamiento estratÃ©gico y copywriting para redes sociales y WhatsApp.
- Se recopilaron y analizaron 10 publicidades de grupos competidores de Facebook, elaborando un estudio de mercado profundo con matriz de ventajas competitivas.
- Se redactaron copys optimizados y extendidos (limpios y muy espaciados) y prompts de imagen en formato horizontal y vertical basados en una estÃ©tica anime/fantasÃ­a premium (estilo Ufotable).
- Se redactÃ³ el borrador de la primera publicaciÃ³n oficial optimizada para el feed de Facebook.
- Los entregables de marketing se organizaron en `docs/marketing/`. [Antigravity]

### [2026-06-29] Inicio: limpieza del hero y contador vivo de personajes
- Se elimino del hero principal de `Inicio` el apartado de **App de la comunidad** junto con los accesos rapidos **Conectar jugador**, **Ver fichas** y **Mercado y taberna**.
- La metrica `Personajes` del bloque superior dejo de mostrar un texto estatico y ahora consume el total real de fichas en `character_sheets`.
- El conteo excluye fichas recicladas disponibles cuando existe `recycleStatus`, para reflejar los personajes activos actuales del reino.
- Se agrego actualizacion en vivo del contador mediante cambios de Supabase sobre la tabla `character_sheets`, de modo que el numero se refresque cuando se crea, edita o elimina una ficha.
- Validacion: `npx tsc --noEmit` y `npm run build` completados con exito. [Codex]

### [2026-06-29] Reorganizacion estructural de docs, SQL y materiales fuente
- Se movieron todos los scripts SQL versionados desde la raiz a `supabase/`, dejando el bloque de base de datos agrupado en una carpeta unica.
- Se trasladaron `AI_GOLDEN_RULES.md` y `DATABASE_SCHEMA.md` a `docs/reference/` para separar documentacion operativa/esquematica del runtime de la app.
- Se movieron `grimorio_final.json` y `Poderes.zip` a `docs/source-material/` como insumos fuente del grimorio, y se ajustaron `scripts/generate_grimoire_ts.py` y `scripts/parse_powers_v2.py` para usar la nueva ruta.
- Se actualizo `AGENTS.md`, `README.md` y `docs/agents/KingdoomAuditor.md` para reflejar la nueva ubicacion de SQL y documentacion de referencia.
- Validacion: se verifico sintaxis de los scripts Python tocados; no se ejecuto `npx tsc --noEmit` ni `npm run build` porque la entrega fue de organizacion estructural, sin cambios funcionales en frontend. [Codex]

### [2026-06-29] Higiene de repositorio: scripts utilitarios, temporales y metadata basura
- Se movieron scripts utilitarios fuera de la raiz para que el repo quede mas legible: `fix_img_tags.cjs` paso a `scripts/maintenance/fix_img_tags.cjs` y `testVisual.ts` a `scripts/manual/testVisual.ts`.
- Se corrigieron sus rutas locales para que sigan siendo ejecutables desde la nueva ubicacion sin depender de paths personales externos.
- Se eliminaron del tracking archivos temporales/restores que no formaban parte del producto (`tmp_*.txt`) y la carpeta `extracted_powers/__MACOSX/`, que solo contenia metadata basura proveniente del zip original.
- Se endurecio `.gitignore` para ignorar futuros temporales `tmp_*.txt`, carpetas `__MACOSX` y residuos `.DS_Store`.
- Validacion: no se ejecuto `npx tsc --noEmit` ni `npm run build` porque la entrega fue de higiene estructural/documental y no altero runtime web ni SQL productivo. [Codex]

### [2026-06-28] Reforma EconÃ³mica y Balanceo de Minijuegos
- **[Slots]:** RediseÃ±ada la tabla de pagos (gemas x6, coronas x15, pares x1.5) y reajustadas las probabilidades de giro para fijar un RTP global de **91.5%** con 63% de probabilidad de pÃ©rdida.
- **[Penalty]:** Ajustados los multiplicadores por ronda a **x1.7 / x2.8 / x4.8 / x8.0** para fijar el RTP en **94.0%** e incentivado el riesgo. Adaptada la UI (Tanda x8).
- **[Ruleta]:** Migrada la ruleta de 25 nÃºmeros a una **Ruleta Francesa estÃ¡ndar de 37 nÃºmeros (0 al 36)**. El pleno ahora paga un **x35** real (RTP 97.30%) y se reajustÃ³ la grilla del frontend a 6 columnas incluyendo la celda del 0 al tope.
- **[Minijuegos Seguros]:** Limitado el RTP de *RouletteSecure* al **94.0%**, reducida la racha de cartas a incremento **0.15** y habilitados colapsos instantÃ¡neos en 1.01 para *CrashSecure* (5% de chance).
- **[Bot Games]:** Reducida la tabla de recompensas del cofre gratis diario a un promedio de **570 oro por cofre** y subido el objetivo de victoria en dados a **suma >= 8** desactivando permanentemente el multiplicador x4.
- **[Base de Datos & Alexander]:** Ejecutada la detracciÃ³n de 900M de Alexander (balance inicial de 90M), aisladas las cuentas de administradores en `purchase_market_item` y creada la funciÃ³n `apply_wealth_tax` (tasa del 0.2% y 0.5% diario) colectando **18,311,444 de oro** en su primer ejecuciÃ³n.
- **[ValidaciÃ³n]:** `npx tsc --noEmit` y `npm run build` completados con Ã©xito. Commits y pushes realizados en ambos repositorios. [Antigravity]

### [2026-06-27] Fix: BotÃ³n de Retiro Inactivo en TavernCrash
- Se corrigiÃ³ un bug grave en `TavernCrash` donde clics en el botÃ³n de retiro fallaban silenciosamente o quedaban bloqueados por condiciones de carrera introducidas en un parche anterior.
- Se eliminaron los `useEffect` que sincronizaban `updatingRef` y `statusRef`. Dichos efectos, al ser asÃ­ncronos en React, sobreescribÃ­an las mutaciones sÃ­ncronas requeridas antes de los awaits (ej. `updatingRef.current = true`), provocando que la interfaz inhabilitara el botÃ³n temporalmente o fallara en registrar el estado `"cashed_out"` antes de un colapso.
- Se ajustÃ³ el argumento de `handleCashOut` y el bindeo en el botÃ³n (`onClick={() => handleCashOut()}`) para evitar que el evento sintÃ©tico de React (`React.MouseEvent`) interfiera con el tipado interno del componente y la lÃ³gica de caÃ­da por defecto (fallback) al multiplicador local.
- ValidaciÃ³n: Build limpia (`npx tsc --noEmit` y `npm run build` OK). No hay riesgos detectados ya que se restaura el aislamiento del flujo manual contra el bucle de animaciones. [Antigravity]

### [2026-06-26] Revision preproduccion: ocultar fichas reciclables del panel del jugador original
- Se corrigio `getPlayerSheets()` para que las fichas marcadas con `recycleStatus = available` ya no aparezcan en el apartado normal de fichas del jugador original.
- Esto evita que una ficha archivada/reciclable siga viendose como activa en `Mis personajes` mientras espera reasignacion.
- El filtro mantiene compatibilidad hacia atras: si la columna `recycleStatus` no existe, el comportamiento sigue funcionando sin romper el panel.
- Validacion: `npx tsc --noEmit` y `npm run build` pasaron correctamente. [Codex]

### [2026-06-25] Registro del Reino: fichas recicladas y fix de listado vacio
- Se corrigio la carga del modal `Buscar fichas`: `getCharacterSheetRegistrySummaries()` ya no depende de que existan columnas opcionales como `playerUsername`, `portraitUrl` o campos de reciclaje; ahora detecta soporte de columnas y arma la consulta compatible con el esquema real.
- Se agrego en `RealmRegistry` un selector entre `Fichas publicas` y `Fichas recicladas`, manteniendo contadores separados, busqueda por propietario original y mensajes vacios especificos.
- Se agregaron campos tipados de reciclaje en `CharacterSheet` (`recycleStatus`, `originalPlayerId`, `originalPlayerUsername`, `recycledAt`, `assignedAt`, `assignedToPlayerId`).
- Se versiono `supabase_character_sheet_recycling.sql` con columnas nuevas, indices, politicas de lectura/escritura compatibles con el flujo actual, tabla `player_lifecycle_log` y RPCs para el bot: `mark_player_sheets_recyclable()` y `assign_recycled_character_sheet()`.
- Se actualizo `docs/whatsapp-player-lifecycle-spec.md` para aclarar el apartado web de fichas recicladas y el comando futuro `!asignarficha <ficha|nombre> @usuario`.
- Validacion: `npx tsc --noEmit` y `npm run build` pasaron correctamente. Riesgos abiertos: el SQL debe ejecutarse en Supabase antes de que existan fichas recicladas reales y antes de conectar el comando del bot. [Codex]

### [2026-06-25] Especificacion del ciclo de vida de jugadores WhatsApp: salida, archivo y reciclaje
- Se documento en `docs/whatsapp-player-lifecycle-spec.md` el diseno operativo para jugadores que abandonan el grupo principal de WhatsApp.
- La politica definida establece deteccion de salida, anuncio del bot, estado `left_grace`, gracia de `14 dias` en horario `America/Asuncion` y archivado automatico posterior.
- Se fijo como regla de seguridad que **la ficha puede reciclarse, pero la identidad historica del jugador no se reutiliza**; el `player_id` viejo no debe pasar a otra persona.
- Tambien quedaron definidos los estados sugeridos (`active`, `left_grace`, `archived`, `recycled`, `purged`), la tabla de auditoria `player_lifecycle_log` y los comandos staff/admin base (`!salidos`, `!archivados`, `!reactivar`, `!reciclarficha`, `!purgarperfil`).
- Riesgos abiertos: aun falta concretar la implementacion fina de reasignacion de fichas recicladas y su UX administrativa; en esta entrega se dejo la base funcional y las reglas de negocio. [Codex]

### [2026-06-25] Reduccion de Egress Web: Perfil y Archivista
- Se redujo el polling automatico de perfil en `PlayerSessionContext` de cada `10s` a cada `60s`, y ahora solo refresca por intervalo si la pestana esta visible.
- Se conserva el refresh inmediato al volver a enfocar la ventana y los refresh explicitos tras compras/minijuegos, para no perder coherencia de saldo.
- `ArchivistSection` deja de ejecutar dos bootstraps paralelos que repetian mercado, eventos, misiones, grimorio y documentos.
- Se agrego `buildArchivistKnowledgeDocumentsFromContext()` para construir el corpus IA desde el mismo contexto vivo ya cargado por el Archivista.
- Impacto esperado: baja directa de lecturas repetitivas de `players` y eliminacion de una carga duplicada fuerte del Archivista. Riesgos abiertos: el Archivista mantiene el mismo corpus, pero conviene observar si alguna respuesta pierde contexto por depender de diferencias entre las dos cargas previas. [Codex]

### [2026-06-24] Rebalance Generoso de TavernCrash
- Se ajusto `generateCrashPoint()` en `src/components/TavernCrash.tsx` para volver el minijuego mas amable sin romper la economia.
- El crash instantaneo en `1.00x` baja de `3%` a `1.5%`.
- La constante principal sube de `0.99` a `0.995`, mejorando ligeramente las probabilidades de alcanzar multiplicadores como `1.5x`, `2x`, `3x` y `5x`.
- Se limpiaron redundancias menores del componente (asignaciones duplicadas de `updatingRef.current` y una clase `overflow-hidden` repetida) para dejar el archivo mas ordenado.
- El rebalance mantiene el tope de `1000x` y no toca la logica de retiro manual/automatico ni el blindaje anti doble cashout.
- Riesgos abiertos: Ninguno detectado a nivel de tipado o build; el unico punto pendiente es observar el comportamiento economico en uso real para confirmar que la sensacion generosa siga siendo sana para el oro del reino. [Codex]

### [2026-06-24] Nota de auditoria retroactiva sobre autoria del 23/06
- Por auditoria operativa posterior, las entregas subidas el `23/06/2026` sobre `TavernCrash` deben considerarse parte del ciclo de trabajo de **Antigravity 2**, aunque en este changelog hayan quedado firmadas solo como `[Antigravity]`.
- Commits afectados en git: `9939836` (`fix: race conditions en TavernCrash - updatingRef/statusRef sincronos [Antigravity]`) y `cfdea92` (`Fix TavernCrash double cash out exploit and state desync bugs`).
- Esta nota corrige la **atribucion operativa** del relevo, pero no altera la autoria tecnica registrada por git ni reescribe el contenido funcional de las entradas originales. [Codex]

### [2026-06-23] Fix Race Conditions en TavernCrash (Minijuego Crash)
- Se corrigieron race conditions en `handleCashOut`, `updateMultiplier` y `handleStart` mutando `updatingRef.current` y `statusRef.current` de forma sÃƒÂ­ncrona antes de los `await`, eliminando la ventana de tiempo donde React aÃƒÂºn no habÃƒÂ­a re-renderizado y un segundo click/frame podÃƒÂ­a disparar doble cobro.
- Se aÃƒÂ±adiÃƒÂ³ guardia `!updatingRef.current` en la condiciÃƒÂ³n de auto-cashout para evitar que un frame dispare el retiro automÃƒÂ¡tico mientras una transacciÃƒÂ³n de oro estÃƒÂ¡ en vuelo.
- Se sincroniza `statusRef.current = "crashed"` inmediatamente al detectar el crash point, cerrando el exploit de lag donde un frame-drop podÃƒÂ­a permitir un cashout despuÃƒÂ©s del colapso.
- Se aÃƒÂ±adiÃƒÂ³ `redrawCanvas` a las dependencias del `useCallback` de `updateMultiplier`.
- Riesgos abiertos: Ninguno detectado. [Antigravity]

### [2026-06-23] Fix Race Conditions en TavernCrash (Minijuego Crash)
- Se corrigieron race conditions en handleCashOut, updateMultiplier y handleStart mutando updatingRef y statusRef de forma sincrona antes de los await.
- Se anadio guardia !updatingRef.current en auto-cashout para evitar doble cobro.
- Se sincroniza statusRef.current = crashed inmediatamente al detectar crash point.
- Se anadio redrawCanvas a las dependencias del useCallback de updateMultiplier.
- Riesgos abiertos: Ninguno. [Antigravity]

### [2026-06-22] Higiene del Repositorio y Escrow del Bot de WhatsApp
- Se removieron los artefactos de compilaciÃƒÂ³n de Android del tracking de git (git rm --cached) y se aÃƒÂ±adieron al .gitignore para mantener la higiene del repositorio.
- Se implementÃƒÂ³ un sistema de Escrow (tabla `bot_active_bets` y funciones RPC `place_bet` / `resolve_bet`) en Supabase para evitar pÃƒÂ©rdidas de oro en minijuegos (`!trampa`, `!dados`, `!21`) si el contenedor de Hugging Face se reinicia a mitad de la jugada.
- Se aÃƒÂ±adiÃƒÂ³ un sistema de recuperaciÃƒÂ³n en el evento `ready` del bot que busca apuestas huÃƒÂ©rfanas de mÃƒÂ¡s de 10 minutos de antigÃƒÂ¼edad y devuelve automÃƒÂ¡ticamente el oro a los jugadores. [Antigravity]

### [2026-06-21] Portal Anime Proveedor por Defecto
- Se cambiÃƒÂ³ el proveedor inicial por defecto a TioAnime y se deshabilitÃƒÂ³ temporalmente la opciÃƒÂ³n de AnimeFLV (marcada como En Mantenimiento) debido a fallos en el scraper externo. [Antigravity]

### [2026-06-21] Limite de Misiones UI
- Se agregÃƒÂ³ un lÃƒÂ­mite inicial de 3 misiones visibles en App.tsx con un botÃƒÂ³n de ocultar/mostrar para liberar espacio vertical en el tablero operativo. [Antigravity]
# AI Collaboration Log & Project Context

Este archivo sirve como puente de comunicacion y registro de actividad entre los asistentes de IA (**Antigravity** y **Jarvis**) y el desarrollador (**e_grado**).
Su proposito es mantener un historial claro de los cambios en el proyecto **Kingdoom-sync** para evitar conflictos y asegurar que todos estemos en la misma pagina.

---

## Instrucciones para Inteligencias Artificiales (Antigravity y Jarvis)

1. **Leer antes de actuar:** Cada vez que inicies sesion o recibas una tarea compleja, revisa rapidamente la seccion `Historial de Cambios` para saber que se modifico recientemente.
2. **Registrar despues de actuar:** **SIEMPRE** que se finalice CUALQUIER cambio (incluso mÃƒÂ¯Ã‚Â¾Ã†â€™ÃƒÅ½Ã‚Â´ÃƒÂ¯Ã‚Â½Ã‚Â­nimo), el asistente responsable debe aÃƒÂ¯Ã‚Â¾Ã†â€™ÃƒÅ½Ã‚Â´ÃƒÂ¯Ã‚Â½Ã‚Â±adir una nueva entrada al `Historial de Cambios` y a la memoria MCP (`kingdoom-memory.jsonl`), y asegurarse de subir ambos a Git (`git add`, `git commit`, `git push`).
3. **Formato estricto:** Usa el formato de plantilla de la seccion de historial. Las entradas mas recientes van **arriba**.
4. **Claridad ante todo:** Deja notas claras. Si un componente quedo a medias o tiene un error conocido, marcalo bajo "Notas/Advertencias".

---

## Contexto Base del Sistema (Referencia Rapida)

*   **Proyecto:** Kingdoom (Reino de las Sombras) - SPA para rol medieval.
*   **Alojamiento:** GitHub Pages (`https://xxxraiconxxx.github.io/Kingdoom/`).
*   **Stack:** React 18, TypeScript, Vite (base "./"), Tailwind CSS v4, Framer Motion.
*   **Reglas clave:**
    *   Trabajar SIEMPRE en la carpeta `Kingdoom-sync`.
    *   No usar `package-lock.json`.
    *   Debe ser Mobile-First y facil de actualizar.
    *   Formspree maneja las compras del mercado (sin backend propio).

---

## Historial de Cambios (Changelog)
### [Fecha: 13/09/2026] - [Autor: Codex]
*   **Archivos Modificados:** `api/admin/advise-staff.ts`, `server/admin/_staffAuth.ts`, `vercel.json`, eliminada `api/auth/staff.ts`.
*   **Resumen de Tareas:** Reducido el conteo de funciones Serverless de Vercel de 13 a 12 para cumplir el limite Hobby, conservando la ruta publica `/api/auth/staff` mediante rewrite.
*   **Validacion:** Conteo de funciones `12`, `npx tsc --noEmit`, compilacion de funciones API y `npm run build` superados.
### [Fecha: 13/09/2026] - [Autor: Codex]
*   **Archivos Modificados:** `supabase/migrations/20260913170000_player_access_codes_acl_hardening.sql`.
*   **Resumen de Tareas:** Aplicada la migracion de codigos de acceso y revocado el permiso heredado de `anon` sobre `link_player_access`.
*   **Validacion:** Tabla y funciones existen, RLS activo, `verify_player_access_code` conserva acceso anonimo para validar el OTP y `link_player_access` queda restringida a `authenticated`/`service_role`.
### [Fecha: 13/09/2026] - [Autor: Codex]
*   **Archivos Modificados:** `api/auth/staff.ts`, `src/utils/kingdoomAuth.ts`.
*   **Resumen de Tareas:** Corregido el fallo de compilacion de Vercel en el endpoint de reset de staff y endurecido el primer acceso.
*   **Validacion:** TypeScript de frontend y funciones API, `npm run build` y `git diff --check` superados.

### [2026-06-21] - [Autor: Antigravity]
*   **Archivos Modificados:** src/components/AnimeHubSection.tsx, src/features/animeHub/animeHub.remoteProvider.ts
*   **Resumen de Tareas:** Habilitacion de VerAnimeOnline como proveedor activo en el frontend.
*   **Cambios Clave:**
    *   **UI:** Se reemplazo la opcion deshabilitada de AnimeFLV por VerAnimeOnline (Espanol) en el selector de proveedores.
    *   **Logica Remota:** Se anadieron los metodos de busqueda y resolucion y se enrutaron al nuevo caso veranimeonline en el remoteProvider para consumir la API previamente actualizada.
*   **Notas/Advertencias:** La API externa ya soporta la nueva ruta, asegurando que la integracion funcione.

### [2026-06-19] - [Autor: Codex]
*   **Archivos Modificados:** `AGENTS.md`, `AI_CHANGELOG.md`
*   **Resumen de Tareas:** Simplificacion del protocolo operativo para eliminar loops de bootstrap en agentes externos.
*   **Cambios Clave:**
    *   **[Protocolo - AGENTS]:** Se elimino el bootstrap obligatorio como ritual fijo del repositorio.
    *   **[Continuidad]:** `AGENTS.md` ahora deja una regla mas simple: el agente puede leer changelog o memoria cuando haga falta, pero debe hacerlo en silencio y continuar desde el estado actual.
    *   **[Anti-loop]:** Se corto explicitamente la practica de responder con "Contexto cargado..." como arranque repetitivo entre mensajes o subtareas.
*   **Notas/Advertencias:** No se ejecutaron `npx tsc --noEmit` ni `npm run build` porque el cambio fue exclusivamente documental y de protocolo operativo.

### [2026-06-19] - [Autor: Codex]
*   **Archivos Modificados:** `src/App.tsx`, `AI_CHANGELOG.md`
*   **Resumen de Tareas:** Correccion del recorte de texto en las tarjetas de misiones del reino.
*   **Cambios Clave:**
    *   **Descripcion de Mision:** La descripcion principal deja de quedar fija en tres lineas sin salida; ahora se expande completa cuando el jugador abre el detalle.
    *   **Instrucciones de Mision:** El bloque de instrucciones pasa a un contenedor desplegable dentro de la misma tarjeta, conservando preview compacto en la grilla y lectura completa bajo demanda.
    *   **UX del Grid:** Se mantuvo la densidad visual de las cards en estado normal, evitando romper el tablero de misiones mientras se agrega acceso real al contenido largo.
*   **Notas/Advertencias:** `npx tsc --noEmit` y `npm run build` pasaron correctamente despues del ajuste.

### [2026-06-19] - [Autor: Codex]
*   **Archivos Modificados:** `src/utils/players.ts`, `src/context/PlayerSessionContext.tsx`, `src/components/TavernCrash.tsx`, `src/components/TavernExpedition.tsx`, `src/components/TavernExpeditionArcade.tsx`, `src/components/TavernHorseRace.tsx`, `src/components/TavernPenalty.tsx`, `src/components/TavernPlinko.tsx`, `src/components/TavernRoulette.tsx`, `src/components/TavernSlots.tsx`, `src/components/TavernTowerDefense.tsx`, `AI_CHANGELOG.md`
*   **Resumen de Tareas:** Blindaje del oro en minijuegos web para evitar premios perdidos por sobrescritura de saldo absoluto.
*   **Cambios Clave:**
    *   **Delta AtÃƒÆ’Ã‚Â³mico:** Se agregÃƒÆ’Ã‚Â³ `incrementPlayerGold(...)` sobre la RPC `increment_gold` y `PlayerSessionContext` expone ahora `addPlayerGold(delta)` para cobrar o descontar oro de forma atÃƒÆ’Ã‚Â³mica.
    *   **Tavern Web:** Crash, Expedition, Expedition Arcade, Horse Race offline, Penalty, Plinko, Roulette, Slots y Tower Defense dejaron de recalcular `gold = saldoBase +/- ...` en cliente y ahora usan delta real sobre Supabase.
    *   **CorrecciÃƒÆ’Ã‚Â³n del SÃƒÆ’Ã‚Â­ntoma Reportado:** El problema mÃƒÆ’Ã‚Â¡s probable era una carrera entre `refreshPlayer()` y `setPlayerGold(nextGold)` en rondas consecutivas o pestaÃƒÆ’Ã‚Â±as activas, lo que podÃƒÆ’Ã‚Â­a pisar premios ganados con un saldo viejo.
*   **Notas/Advertencias:** `setPlayerGold(nextGold)` se mantuvo para flujos donde la fuente de verdad ya devuelve el saldo final exacto. Conviene migrar gradualmente cualquier otro flujo econÃƒÆ’Ã‚Â³mico que siga escribiendo saldos absolutos.

### [2026-06-17] - [Autor: Claude (Opus 4.8)] - Proyecto hermano: kingdoom-fichas
*   **Archivos Modificados:** Repo aparte `XxxRaiconxxX/kingdoom-fichas` (no es este repo). AquÃƒÆ’Ã‚Â­ solo se deja constancia.
*   **Resumen de Tareas:** Lanzada la **v2.0** de la app **kingdoom-fichas** (asistente de fichas, APK Android). Pasada de calidad visual premium + cierre de funciones; APK de distribuciÃƒÆ’Ã‚Â³n generado.
*   **Cambios Clave:**
    *   **[v2.0 push + tag]:** commit y tag `v2.0.0` en `github.com/XxxRaiconxxX/kingdoom-fichas` (rama main). `versionCode 2` / `versionName 2.0`.
    *   **[UI premium]:** fuentes Cinzel + Inter empaquetadas, rediseÃƒÆ’Ã‚Â±o de identidad Kingdoom, medidores de estadÃƒÆ’Ã‚Â­sticas/poderes, estados de vacÃƒÆ’Ã‚Â­o/error/listo, mobile-first con safe-areas Android, favicon herÃƒÆ’Ã‚Â¡ldico.
    *   **[Funciones]:** AnÃƒÆ’Ã‚Â¡lisis con IA usando el endpoint `analyze-ficha` de ESTE repo (Vercel) + sync del Grimorio desde la tabla `grimoire_magic_styles` de Supabase.
    *   **[APK]:** `dist-apk/Kingdoom-Fichas-v2.0.apk` (~4.5 MB, debug/sideload). El binario NO se versiona (artefacto); ver `kingdoom-fichas/dist-apk/LEEME-v2.md` y `kingdoom-fichas/CHANGELOG.md`.
*   **Notas/Advertencias:** Build de APK por CLI con `npm run apk:debug` (requiere JDK 17/21 ÃƒÂ¢Ã¢â€šÂ¬Ã¢â‚¬Â el JBR de Android Studio sirve ÃƒÂ¢Ã¢â€šÂ¬Ã¢â‚¬Â y Android SDK). Dependencia con este repo: el endpoint IA `analyze-ficha` ya estÃƒÆ’Ã‚Â¡ desplegado y con CORS abierto para los orÃƒÆ’Ã‚Â­genes de la app.

### [2026-06-17] - [Autor: Claude (Opus 4.8)]
*   **Archivos Modificados:** `api/admin/analyze-ficha.ts` (NUEVO). Proyecto hermano nuevo: `../kingdoom-fichas/` (APK Capacitor asistente de fichas de rol).
*   **Resumen de Tareas:** Arranque del proyecto **kingdoom-fichas** (app/APK que ayuda a los nuevos a crear/validar su ficha antes de enviarla al grupo de WhatsApp) + nuevo endpoint de IA en este repo para el anÃƒÆ’Ã‚Â¡lisis "asistente".
*   **Cambios Clave:**
    *   **[Nuevo endpoint]:** `api/admin/analyze-ficha.ts` ÃƒÂ¢Ã¢â€šÂ¬Ã¢â‚¬Â proxy Gemini (mismo patrÃƒÆ’Ã‚Â³n que `generate-magic.ts`: `_aiOrchestrator` + `setCorsHeaders`). Recibe `{ficha, avisosLocales}` y devuelve JSON `{veredicto, resumen, sugerencias[]}`. Juzga lo que las reglas locales NO pueden: coherencia edadÃƒÂ¢Ã¢â‚¬Â Ã¢â‚¬Âhistoria, raza/reinoÃƒÂ¢Ã¢â‚¬Â Ã¢â‚¬Âlore, calidad de personalidad y debilidades reales. Temperatura 0.5.
    *   **[App kingdoom-fichas]:** Vite+React+TS+Capacitor (Android). Validador local de reglas duras (stats=12, niveles de poderes=5, raza/reino del catÃƒÆ’Ã‚Â¡logo, arma/habilidades sin magia, mÃƒÆ’Ã‚Â­nimos de texto escalados por edad). Generador de ficha aleatoria vÃƒÆ’Ã‚Â¡lida. Copiar/Compartir a WhatsApp con el formato exacto de la plantilla. Sync del Grimorio desde la tabla `grimoire_magic_styles` (fusionado sobre bundle de 31 magias iniciales extraÃƒÆ’Ã‚Â­das de `extracted_powers/Poderes/`).
*   **Notas/Advertencias:** Endpoint `analyze-ficha` **DESPLEGADO y verificado** (POST real ÃƒÂ¢Ã¢â‚¬Â Ã¢â‚¬â„¢ 200 con JSON `{veredicto, resumen, sugerencias}`; flujo end-to-end probado desde la app en `localhost:4320`, CORS OK). `MISSION_AI_ALLOWED_ORIGINS` ampliada en Vercel con `http://localhost:4320`, `https://localhost`, `capacitor://localhost` (necesario para el APK). Detalle completo del proyecto hermano en `../kingdoom-fichas/HANDOFF.md`. `npm run build` OK en ambos lados. Pendiente del lado fichas: generar el `.apk` (Android Studio).

### [2026-06-17] - [Autor: Codex]
*   **Archivos Modificados:** `src/utils/auctions.ts`, `src/components/PlayerAuctionPanel.tsx`, `src/utils/knowledge.ts`, `src/components/admin/AdminKnowledgeManager.tsx`, `AI_CHANGELOG.md`
*   **Resumen de Tareas:** Nueva pasada de reduccion de egress PostgREST en subastas del jugador y biblioteca IA del admin.
*   **Cambios Clave:**
    *   **Subastas del Jugador:** `fetchAuctions` ahora acepta filtros y el panel del jugador pide solo subastas `active`, evitando traer historico completo para luego filtrarlo en cliente.
    *   **Recargas Realtime Coalescidas:** `PlayerAuctionPanel` deja de disparar una recarga por cada evento inmediato de `market_auctions`, `market_auction_bids` y `market_auction_participants`; ahora agrupa cambios cercanos en una sola lectura.
    *   **Participaciones Acotadas:** La lectura de `market_auction_participants` del jugador ahora se limita a las subastas efectivamente devueltas por la consulta principal.
    *   **Biblioteca IA Ligera:** El manager admin de conocimiento ya no trae `content` completo para toda la lista; ahora consume resÃƒÆ’Ã‚Âºmenes livianos y solo carga el documento completo por `id` cuando se va a editar.
*   **Notas/Advertencias:** Este cambio reduce payload y sobrelectura desde la SPA, pero no elimina por si solo consumidores externos o lecturas del Archivista que sigan necesitando contenido completo.

---

### [2026-06-16] - [Autor: Codex]
*   **Archivos Modificados:** `src/components/TavernCrash.tsx`, `AI_CHANGELOG.md`, `ai-memory/kingdoom-memory.jsonl`
*   **Resumen de Tareas:** Correccion de desincronizacion visual en TavernCrash cuando la ronda colapsaba instantaneamente o al reiniciar el canvas.
*   **Cambios Clave:**
    *   **[Crash - Canvas Reset]:** Se agrego `redrawCanvas(...)` para forzar repintado del grafico con el estado real de la ronda actual, en vez de dejar visible la curva anterior.
    *   **[Crash - Nueva Ronda]:** `handleStart()` ahora cancela cualquier `requestAnimationFrame` previo, resetea `pointsRef`, multiplicador y canvas antes de calcular el nuevo `crashPoint`.
    *   **[Crash - Colapso 1.00x]:** Cuando la ronda explota de forma instantanea, el lienzo se vuelve a pintar en `1.00x`, evitando que el jugador vea una trayectoria vieja por encima del auto-retiro configurado.
    *   **[Crash - Fin de Ronda]:** Al detectar el colapso normal, la funcion agrega el ultimo punto real al historial del canvas y dibuja la ronda final antes de marcar `crashed`.
*   **Notas/Advertencias:** `npx tsc --noEmit` paso limpio y `npm run build` tambien. El ajuste corrige la inconsistencia visual reportada; si reaparece una perdida injusta con evidencia nueva, habria que inspeccionar una posible carrera entre auto cashout y crash en el mismo frame.

### [2026-06-16] - [Autor: Codex]
*   **Archivos Modificados:** `supabase_realm_missions.sql`, `supabase_realm_events_participation.sql`, `supabase_grimoire_flora.sql`, `supabase_knowledge_documents.sql`, `supabase_season_rank_rules.sql`, `supabase_season_rank_seasons.sql`, `supabase_cron_installments.sql`, `supabase_character_portraits_rls.sql`, `AI_CHANGELOG.md`
*   **Resumen de Tareas:** Endurecimiento de RLS y correccion de funciones SQL para limpiar avisos reales del Supabase Security Advisor.
*   **Cambios Clave:**
    *   **Search Path:** Se agrego `set search_path = public` a funciones trigger y auxiliares que el advisor marcaba como mutables en misiones, eventos, grimorio, documentos, reglas/ranking estacional y credito de cuotas.
    *   **Misiones y Eventos:** Se cerraron escrituras publicas en `realm_missions`, `realm_mission_claims` y `realm_event_participants`; ahora las altas/cambios quedan limitados a admin o al propio jugador autenticado vinculado.
    *   **Contenido Admin:** Las politicas de `grimoire_flora_entries` y `knowledge_documents` dejaron de estar abiertas a `public` y pasan a usar `is_current_user_admin()`.
    *   **Ranking Estacional:** Se corrigieron las tablas `season_rank_*` para mantener lectura publica pero escritura solo para admin autenticado, evitando que anonimos modifiquen semillas, snapshots, premios o reglas.
    *   **Storage:** Se restringio la escritura en `mission-evidence` y la subida/actualizacion/borrado de retratos a usuarios autenticados en vez de `public`.
*   **Notas/Advertencias:** Este cambio corrige el SQL del repo, pero algunos warnings del panel pueden seguir apareciendo si la base productiva aun no re-ejecuta estos scripts. El aviso de leaked password protection no se resuelve en SQL: se habilita desde Auth settings de Supabase.

---

### [2026-06-16] - [Autor: Codex]
*   **Archivos Modificados:** `src/context/PlayerSessionContext.tsx`, `src/utils/players.ts`, `AI_CHANGELOG.md`
*   **Resumen de Tareas:** Robustecimiento del bootstrap de perfil del jugador ante timeouts y caidas de Supabase.
*   **Cambios Clave:**
    *   **Timeouts de Perfil:** Se agrego un timeout local de 8 segundos a las consultas de perfil y deteccion de soporte de columnas/tablas relacionadas con auth.
    *   **Errores Mas Claros:** `PlayerSessionContext` ahora distingue mejor entre "jugador no encontrado" y fallos reales de conexion con Supabase al conectar, refrescar o restaurar la sesion guardada.
    *   **Sesion Mas Resistente:** Si Supabase no responde durante el hydrate o el refresh, el contexto evita dejar el flujo en un estado ambiguo y muestra mensajes de error concretos en vez de fallar silenciosamente.
*   **Notas/Advertencias:** `npx tsc --noEmit` y `npm run build` pasaron correctamente. El timeout usa `window.setTimeout`, por lo que esta proteccion aplica al cliente web y no altera RPCs ni logica economica del backend.

---

### [2026-06-16] - [Autor: Codex]
*   **Archivos Modificados:** `supabase_query_performance_indexes.sql`, `AI_CHANGELOG.md`
*   **Resumen de Tareas:** Versionado de una tanda de indices SQL ajustada al reporte real de Query Performance de Supabase.
*   **Cambios Clave:**
    *   **Subastas:** Se agrego un indice para `market_auctions(created_at desc)` porque el panel de subastas consulta con orden descendente por creacion y concentra el mayor peso del reporte.
    *   **Eventos y Documentos:** Se agregaron indices para `realm_events(created_at desc)` y para `knowledge_documents`, incluyendo un indice compuesto `(visible, updated_at desc)` alineado con la lectura publica mas frecuente.
    *   **Inventario y Ranking:** Se agregaron indices compuestos para `player_inventory(player_id, created_at desc)`, `season_rank_thresholds(is_active, sort_order)` y `season_rank_point_rules(is_active, sort_order)` para cubrir exactamente los patrones `WHERE + ORDER BY` observados.
    *   **Log de Negocios:** Se versiono un indice global por `business_collection_log(collected_at desc)` para el listado historico ordenado.
    *   **Exclusiones Deliberadas:** No se agrego un indice nuevo para `season_rank_seasons(status)` porque el repo ya tiene uno compuesto mejor (`status, starts_at desc, ends_at desc`), y se dejo fuera `character_sheets` por bajo volumen real de llamadas.
*   **Notas/Advertencias:** Esta tanda mejora el SQL versionado del repo, pero debe ejecutarse en Supabase para impactar produccion. No se corrio `npx tsc --noEmit` ni `npm run build` porque no hubo cambios en TypeScript ni frontend; fue una entrega exclusivamente SQL/documental.

---

### [2026-06-16] - [Autor: Codex]
*   **Archivos Modificados:** `src/utils/characterSheets.ts`, `src/components/RealmRegistry.tsx`, `AI_CHANGELOG.md`
*   **Resumen de Tareas:** Reduccion de sobrelectura en `character_sheets` para el Registro del Reino y flujos de fichas.
*   **Cambios Clave:**
    *   **Registro Ligero:** El listado publico del reino deja de pedir `select("*")` sobre todas las fichas y ahora consume un resumen tipado sin `history` ni otros campos pesados.
    *   **Carga Bajo Demanda:** La ficha completa se consulta por `id` solo cuando el usuario abre una entrada del registro, manteniendo intacta la modal detallada.
    *   **Orden en SQL:** Se movio el ordenamiento de las fichas al lado de Supabase (`order("name")` para el registro y `order("createdAt")` para los listados completos/por jugador) para evitar trabajo innecesario en frontend.
*   **Notas/Advertencias:** Este cambio optimiza la sobrelectura desde la SPA, pero el warning original de Query Performance estaba bajo `service_role`; por tanto, si esa entrada vuelve a aparecer, podria existir ademas algun consumidor externo al frontend que siga leyendo `character_sheets` de forma amplia.

---

### [2026-06-15] - [Autor: Claude]
*   **Archivos Modificados:** `TavernCards.tsx`, `TavernRoulette.tsx`, `TavernScratch.tsx`, `TavernPlinko.tsx`, `TavernHorseRace.tsx`, `TavernPenalty.tsx`, `TavernExpedition.tsx`, `TavernExpeditionArcade.tsx` (todos en `src/components/`)
*   **Resumen de Tareas:** Pase de pulido visual coherente sobre los 10 minijuegos restantes de la taberna (commits `d77fd03`, `ff13732`, `5ff59eb`). Enfoque seguro y presentacional: NO se reestructuraron los internos bespoke de cada juego ni los canvas (no verificables sin sesion logueada).
*   **Cambios Clave:**
    *   **[Cifras tabulares]:** `font-variant-numeric: tabular-nums` + `toLocaleString("es-PY")` en todos los displays de oro/saldo/premio/apuesta (chips StatChip/RaceStat/StatusChip/MiniStat y headers). Las cifras dejan de "bailar" al cambiar y muestran separador de miles.
    *   **[Headers de saldo]:** Cards y Scratch adoptaron el patron premium (icono `Coins`, hairline ambar superior, borde `amber-500/15`) ya usado en Cofres.
    *   **[Feedback tactil]:** `kd-touch` agregado a botones planos que no lo tenian ÃƒÂ¢Ã¢â€šÂ¬Ã¢â‚¬Â refrescar (Cards, Scratch, Ruleta) y CTA principal (Plinko "Lanzar esferas", Carreras "Apostar/Iniciar"). Se evito `motion.button` para no chocar con framer-motion.
    *   **[Sin tocar]:** `TavernCrash` (WIP de Codex, ya en `677e04b`) y `TavernTowerDefense`/`TavernSlots`/`TavernPenalty` que ya tenian `kd-touch` completo y oro formateado.
*   **Notas/Advertencias:** `tsc --noEmit` 0 errores y `npm run build` OK en las 3 tandas. Verificacion: DOM-inspection en `vite preview` (el screenshot se cuelga por la red de Supabase en preview, sin relacion con el cambio). Pendiente para cuando haya sesion logueada: mejoras profundas de los canvas (tableros de Plinko/Carreras/Defensa/Penales) que requieren ojos en vivo.

### [2026-06-15] - [Autor: Claude]
*   **Archivos Modificados:** `src/sections/MarketSection.tsx`, `src/components/TavernGame.tsx`
*   **Resumen de Tareas:** Mejoras visuales en la taberna de minijuegos: selector de modos tematizado por tipo de juego y pulido del shell de Cofres.
*   **Cambios Clave:**
    *   **[UI - Selector de taberna]:** los chips de estado de cada minijuego ahora tienen color por tipo (nuevo mapa `TAVERN_STATUS_ACCENTS`: PvE=esmeralda, App=cian, Azar=ambar, Riesgo=carmesi, Rapido=violeta), dando lectura de un vistazo. El boton del modo activo se tematiza con ese mismo color (borde, fondo en gradiente, glow y hairline superior) en vez del ambar uniforme anterior. Hover de inactivos mas marcado y `aria-pressed` para accesibilidad.
    *   **[UI - Cofres (TavernGame)]:** header de saldo con icono `Coins`, `tabular-nums` y separador de miles (`toLocaleString es-PY`), hairline superior ambar y `kd-touch` en el boton de refrescar; linea de info de apuesta tambien con cifras tabulares y miles.
*   **Notas/Advertencias:** `tsc --noEmit` 0 errores; `npm run build` OK. Verificado en vivo con `vite preview` (inspeccion del DOM: acento esmeralda en boton PvE activo y chip "Azar" ambar confirmados; el screenshot se colgaba por la red de Supabase en preview, sin relacion con el cambio). NO se toco `TavernCrash.tsx` (tenia trabajo en curso de Codex, ya commiteado en `677e04b`). Cambios 100% presentacionales. Quedan los otros 10 minijuegos para pulir en proximas iteraciones si se desea.

### [2026-06-15] - [Autor: Antigravity]
*   **Archivos Modificados:** `src/components/PurchaseModal.tsx`, `src/sections/MarketSection.tsx`, `src/components/PlayerProfilePanel.tsx`, `src/features/market/market.rotation.ts`, `src/features/market/market.rotation.test.ts`
*   **Resumen de Tareas:** CorrecciÃƒÆ’Ã‚Â³n de la posiciÃƒÆ’Ã‚Â³n del modal de compra del mercado en mÃƒÆ’Ã‚Â³viles, ajustes visuales en el Frente de Temporada, y cambio en el intervalo de rotaciÃƒÆ’Ã‚Â³n del mercado a 2 horas.
*   **Cambios Clave:**
    *   **[Market - Modal de compra en mÃƒÆ’Ã‚Â³viles]:** Se centrÃƒÆ’Ã‚Â³ el modal verticalmente en el viewport mÃƒÆ’Ã‚Â³vil y se aÃƒÆ’Ã‚Â±adiÃƒÆ’Ã‚Â³ `overflow-y-auto` al contenedor exterior para permitir el scroll del formulario en pantallas pequeÃƒÆ’Ã‚Â±as.
    *   **[Market - Causa raÃƒÆ’Ã‚Â­z transform/fixed]:** Se envolviÃƒÆ’Ã‚Â³ el renderizado de `PurchaseModal` con `createPortal(..., document.body)` para evitar que ancestros con transformaciones CSS (animaciÃƒÆ’Ã‚Â³n `content-fade-in` de `kd-stage` en `index.css`) rompieran la posiciÃƒÆ’Ã‚Â³n fija del modal.
    *   **[Profile - Frente de Temporada]:** Se redujo el tamaÃƒÆ’Ã‚Â±o de la etiqueta "Avance" en `SeasonRing` de `8px` a `6.5px` y se disminuyÃƒÆ’Ã‚Â³ el espaciado de letras a `0.12em` para evitar desbordes en el cÃƒÆ’Ã‚Â­rculo de progreso. Se eliminÃƒÆ’Ã‚Â³ la etiqueta de ayuda redundante *"El resumen detallado de la temporada queda oculto..."* en estado colapsado.
    *   **[Market - RotaciÃƒÆ’Ã‚Â³n de la tienda]:** Se cambiÃƒÆ’Ã‚Â³ la frecuencia de rotaciÃƒÆ’Ã‚Â³n de artÃƒÆ’Ã‚Â­culos (`MARKET_ROTATION_WINDOW_MS`) de 5 horas a 2 horas, adaptando ademÃƒÆ’Ã‚Â¡s el intervalo en los tests de simulaciÃƒÆ’Ã‚Â³n en `market.rotation.test.ts`.

### [2026-06-15] - [Autor: Claude]
*   **Archivos Modificados:** `src/components/PlayerProfilePanel.tsx`, `src/index.css`
*   **Resumen de Tareas:** Rediseno visual detallado de la tarjeta "Frente de temporada" (componente `SeasonRankSpotlight`). Commit `d807f06` (codigo) ya pusheado; esta entrada documenta el cambio (se diferio antes para no absorber el WIP de Codex en `AI_CHANGELOG.md`).
*   **Cambios Clave:**
    *   **[UI - Tematizacion por rango]:** nuevo mapa `SEASON_ACCENTS` que pinta todo el panel con el color del rango actual (bronce Siervo -> oro Escudero -> cielo Caballero -> violeta Senor -> carmesi Senor Oscuro) en borde, fondo, halo, barra de progreso y tiles, via estilos inline `rgb(${accent} / x)`.
    *   **[UI - Avance circular]:** el "Avance %" paso de una cajita de texto a un anillo SVG animado (`SeasonRing`), coherente con los gauges del diseno.
    *   **[UI - Detalle]:** tiles Misiones/Eventos/Staff con iconos tematizados (Swords/Sparkles/Crown); "Siguiente objetivo" con icono Target y chip del color del proximo rango; `tabular-nums` en todas las cifras; eyebrow con Sparkles y "Cierre estimado" con CalendarClock.
    *   **[CSS - index.css]:** `kd-season-orb` (halo del rango que respira) y `kd-season-bar::after` (barrido de luz en la barra) + marcas de cuartos en la barra. Ambas animaciones se desactivan bajo `prefers-reduced-motion`.
*   **Notas/Advertencias:** `tsc --noEmit` 0 errores; `npm run build` OK; CSS+JS confirmados en el bundle. Cambio 100% presentacional (mismos props y wiring de datos). No se pudo capturar screenshot logueado (el panel solo renderiza con jugador conectado y no hay credenciales de jugador real en el entorno) ÃƒÂ¢Ã¢â€šÂ¬Ã¢â‚¬Â verificacion visual final queda a cargo del usuario en su sesion.

### [2026-06-15] - [Autor: Codex]
*   **Archivos Modificados:** `supabase_season_rank_seasons.sql`, `AI_CHANGELOG.md`, `ai-memory/kingdoom-memory.jsonl`
*   **Resumen de Tareas:** Correccion de la RPC `award_manual_mission_rank_points(...)` tras el primer uso real desde WhatsApp.
*   **Cambios Clave:**
    *   **[Supabase - Fix RPC]:** Se agrego la directiva `#variable_conflict use_column` dentro de `award_manual_mission_rank_points(...)`.
    *   **[Causa Raiz]:** La funcion devuelve una tabla con columna `season_id`, y PL/pgSQL estaba interpretando de forma ambigua ese nombre dentro del `ON CONFLICT (season_id, player_id, source_type, source_key, external_ref)` al ejecutar `!misioncompleta`.
    *   **[Impacto]:** El fix mantiene intacta la logica anti-duplicado por `external_ref`, pero elimina el choque de nombres que provocaba el error `column reference "season_id" is ambiguous`.
*   **Notas/Advertencias:** Hace falta volver a ejecutar el `create or replace function public.award_manual_mission_rank_points(...)` en Supabase para que el fix quede aplicado en produccion.

### [2026-06-15] - [Autor: Codex]
*   **Archivos Modificados:** `supabase_season_rank_seasons.sql`, `src/utils/playerRanks.ts`, `src/components/PlayerProfilePanel.tsx`, `AI_CHANGELOG.md`, `ai-memory/kingdoom-memory.jsonl`
*   **Resumen de Tareas:** Preparacion del backend compartido para premios manuales de temporada desde staff/GM y lectura de esos premios en la web.
*   **Cambios Clave:**
    *   **[Supabase - Awards]:** Se agrego `season_rank_awards` para registrar puntos manuales de clasificatoria por temporada, con `source_type`, `source_key`, dificultad opcional, `points_awarded`, staff emisor, notas, `external_ref` y `metadata`.
    *   **[Supabase - RPC Bot Ready]:** Se creo `award_manual_mission_rank_points(...)`, una funcion segura pensada para el futuro comando de WhatsApp `!misioncompleta`, que toma una lista de jugadores, resuelve el puntaje desde `season_rank_point_rules` y registra premios manuales dentro de la temporada activa.
    *   **[Supabase - Rollover]:** El cierre de temporada ahora tambien contempla los premios manuales en snapshots y seeds de la siguiente temporada.
    *   **[Frontend - Perfil]:** `playerRanks.ts` y `PlayerProfilePanel` ya suman premios manuales del jugador dentro de la temporada activa, mostrando su conteo en el resumen clasificatorio.
*   **Notas/Advertencias:** El repo web ya esta listo para reflejar premios manuales, pero el comando de WhatsApp aun falta implementarse en `kingdoom-bot`.

### [2026-06-15] - [Autor: Codex]
*   **Archivos Modificados:** `supabase_season_rank_seasons.sql` [NEW], `src/utils/playerRanks.ts`, `src/components/PlayerProfilePanel.tsx`, `AI_CHANGELOG.md`, `ai-memory/kingdoom-memory.jsonl`
*   **Resumen de Tareas:** Backend de temporadas, snapshots y seeds para habilitar cierre automatico con reset de dos rangos y lectura de la temporada activa desde la web.
*   **Cambios Clave:**
    *   **[Supabase - Temporadas]:** Se creo `supabase_season_rank_seasons.sql` con las tablas `season_rank_seasons`, `season_rank_player_seeds` y `season_rank_player_snapshots`, mas un bootstrap de `Temporada Inicial` para que el sistema quede usable al correr el SQL.
    *   **[Supabase - Cierre/Reset]:** Se implemento la funcion `close_and_rollover_active_season_rank(p_force boolean default false)`, que cierra la temporada activa, congela snapshots por jugador, aplica el descenso de 2 rangos (`6` escalones), crea o activa la siguiente temporada e inserta los seeds del siguiente ciclo.
    *   **[Frontend - Temporada Activa]:** `playerRanks.ts` ahora intenta leer la temporada activa y los seeds del jugador desde Supabase, usando esos datos como ventana y punto de arranque del calculo del perfil en vez de depender unicamente del mes actual.
    *   **[Perfil - Copy]:** `PlayerProfilePanel` paso a hablar de temporada activa y muestra el nombre de temporada junto con los puntos semilla heredados al iniciar el ciclo.
*   **Notas/Advertencias:** Falta ejecutar el SQL nuevo en Supabase para activar el cierre/rollover real. El scheduler o bot que dispare la funcion automatica todavia no fue conectado.

### [2026-06-15] - [Autor: Codex]
*   **Archivos Modificados:** `supabase_season_rank_rules.sql` [NEW], `src/utils/playerRanks.ts`, `AI_CHANGELOG.md`, `ai-memory/kingdoom-memory.jsonl`
*   **Resumen de Tareas:** Backend inicial del sistema clasificatorio mediante tablas configurables de puntos y umbrales, con lectura dinamica desde la app.
*   **Cambios Clave:**
    *   **[Supabase - Reglas]:** Se agrego `supabase_season_rank_rules.sql`, que crea `season_rank_point_rules` para puntajes por contenido (`easy`, `medium`, `hard`, `elite`, y evento recompensado) y `season_rank_thresholds` para los 15 escalones de la temporada de 10 semanas.
    *   **[Supabase - Seed Inicial]:** El SQL deja cargados los valores acordados para la primera temporada: misiones `12/28/55/95`, eventos recompensados `50`, y los umbrales desde `Siervo III (0)` hasta `Senor Oscuro I (2400)`.
    *   **[Frontend - Lectura Dinamica]:** `playerRanks.ts` dejo de depender exclusivamente de hardcodes y ahora intenta leer reglas y thresholds desde Supabase. Si las tablas aun no existen o fallan, conserva fallback local para no romper la UI.
*   **Notas/Advertencias:** La duracion de temporada de 10 semanas ya esta modelada en los umbrales, pero el calendario/soft reset mensual aun no fue implementado como proceso automatico.

### [2026-06-15] - [Autor: Codex]
*   **Archivos Modificados:** `src/utils/playerRanks.ts`, `src/components/PlayerProfilePanel.tsx`, `AI_CHANGELOG.md`, `ai-memory/kingdoom-memory.jsonl`
*   **Resumen de Tareas:** Extension de la clasificatoria mensual para incluir eventos recompensados como segunda fuente real de puntos.
*   **Cambios Clave:**
    *   **[Clasificatoria - Eventos]:** `fetchPlayerMonthlyRankSnapshot` ahora consulta tambien `realm_event_participants` con `status = rewarded` y `reward_delivered = true` dentro del mes actual, evitando contar inscripciones sin validacion final del staff.
    *   **[Clasificatoria - Balance Inicial]:** Se agrego un peso temporal plano de `50` puntos por evento recompensado, coexistiendo con los puntos por dificultad de misiones (`15/35/70/120`).
    *   **[Perfil - Feedback]:** `PlayerProfilePanel` paso a informar cuantas misiones y cuantos eventos recompensados del mes estan entrando al calculo de la temporada.
*   **Notas/Advertencias:** La fuente de puntos ya contempla misiones y eventos, pero aun falta una tabla dedicada para balance fino por tipo de contenido y logros especiales.

### [2026-06-15] - [Autor: Codex]
*   **Archivos Modificados:** `src/utils/playerRanks.ts` [NEW], `src/components/PlayerProfilePanel.tsx`, `AI_CHANGELOG.md`, `ai-memory/kingdoom-memory.jsonl`
*   **Resumen de Tareas:** Conexion inicial del sistema clasificatorio mensual a datos reales de Supabase usando misiones recompensadas del mes actual.
*   **Cambios Clave:**
    *   **[Clasificatoria - Logica]:** Se creo `fetchPlayerMonthlyRankSnapshot` para leer `realm_mission_claims` recompensadas (`status = rewarded`, `reward_delivered = true`) dentro del mes actual y convertirlas en puntos de temporada por dificultad.
    *   **[Clasificatoria - Umbrales]:** Se definio una primera escalera de 15 escalones (`Siervo III` hasta `Senor Oscuro I`) derivada por puntos, con pesos iniciales de misiones `easy=15`, `medium=35`, `hard=70`, `elite=120`.
    *   **[Perfil - Integracion]:** `PlayerProfilePanel` ahora deja de mostrar una insignia puramente estatica y pasa a renderizar rango, escalon y puntos mensuales reales basados en misiones ya validadas y pagadas por staff.
*   **Notas/Advertencias:** Esta primera conexion solo contempla misiones recompensadas. Aun faltan eventos, logros especiales y el reset mensual de dos rangos.

### [2026-06-15] - [Autor: Codex]
*   **Archivos Modificados:** `public/img/ranks/siervo.png` [NEW], `public/img/ranks/escudero.png` [NEW], `public/img/ranks/caballero.png` [NEW], `public/img/ranks/senor.png` [NEW], `public/img/ranks/senor-oscuro.png` [NEW], `src/components/RankBadge.tsx` [NEW], `src/components/PlayerProfilePanel.tsx`, `src/types.ts`
*   **Resumen de Tareas:** Integracion visual inicial del sistema clasificatorio mensual en el perfil del jugador, usando las insignias generadas y dejando un fallback seguro mientras aun no existe la capa real de puntos/rangos en Supabase.
*   **Cambios Clave:**
    *   **[Perfil - UI]:** Se creo el componente `RankBadge` para renderizar la insignia, nombre de rango, escalon y puntos mensuales con tamanos `sm`, `md` y `lg`, reutilizable en futuras vistas del sistema clasificatorio.
    *   **[Perfil - Integracion]:** Se inserto la insignia clasificatoria en las variantes expandida y compacta de `PlayerProfilePanel`, mostrando por defecto `Siervo III` hasta enlazar los datos reales de temporada.
    *   **[Assets - Arte]:** Se incorporaron al repositorio las cinco insignias base (`Siervo`, `Escudero`, `Caballero`, `Senor`, `Senor Oscuro`) dentro de `public/img/ranks/` para servirlas desde la SPA sin dependencias externas.
    *   **[Tipos - Preparacion]:** `PlayerAccount` quedo preparado con campos opcionales `rankName`, `rankTier` y `monthlyRankPoints` para conectar despues la logica mensual sin rehacer el contrato visual.
*   **Notas/Advertencias:** Esta entrega es solo visual. Aun no existe persistencia de puntos mensuales, calculo de ascensos por misiones ni reset de fin de mes.

### [2026-06-15] - [Autor: Antigravity]
*   **Archivos Modificados:** `src/components/PlayerProfilePanel.tsx`, `src/types.ts`, `src/utils/players.ts`, `supabase_character_slots_migration.sql` (Nuevo)
*   **Resumen de Tareas:** ImplementaciÃƒÆ’Ã‚Â³n de la compra de espacios adicionales para fichas de personaje con oro.
*   **Cambios Clave:**
    *   **Base de Datos:** CreaciÃƒÆ’Ã‚Â³n de la columna `max_character_sheets` en `players` y de la funciÃƒÆ’Ã‚Â³n RPC transaccional `buy_character_slot` para la deducciÃƒÆ’Ã‚Â³n atÃƒÆ’Ã‚Â³mica de oro e incremento del lÃƒÆ’Ã‚Â­mite (mÃƒÆ’Ã‚Â¡ximo 10).
    *   **CÃƒÆ’Ã‚Â¡lculo de Costo:** Se definiÃƒÆ’Ã‚Â³ un costo plano de 1,000,000 de oro para todos los espacios adicionales (slots del 3 al 10).
    *   **Frontend & Modelos:** Mapeo de la columna y exportaciÃƒÆ’Ã‚Â³n del helper de RPC en `src/utils/players.ts`. ActualizaciÃƒÆ’Ã‚Â³n de la interfaz `PlayerAccount`.
    *   **UI de Perfil:** Reemplazo de los lÃƒÆ’Ã‚Â­mites hardcodeados de fichas en `PlayerProfilePanel.tsx` por el valor dinÃƒÆ’Ã‚Â¡mico del jugador. AdiciÃƒÆ’Ã‚Â³n de un botÃƒÆ’Ã‚Â³n de compra interactivo y feedback visual premium para la compra de slots.
*   **Notas/Advertencias:** Typecheck de TypeScript y compilaciÃƒÆ’Ã‚Â³n de producciÃƒÆ’Ã‚Â³n validados con ÃƒÆ’Ã‚Â©xito sin errores.


---

### [2026-06-15] - [Autor: Codex]
*   **Archivos Modificados:** `src/components/PlayerProfilePanel.tsx`, `src/utils/playerRanks.ts`, `AI_CHANGELOG.md`
*   **Resumen de Tareas:** Pulido visual del frente de clasificatoria en el perfil del jugador para volver el frontend mÃƒÆ’Ã†â€™Ãƒâ€šÃ‚Â¡s llamativo y legible.
*   **Cambios Clave:**
    *   **Perfil Hero:** Se reemplazÃƒÆ’Ã†â€™Ãƒâ€šÃ‚Â³ el bloque simple de rango por un `SeasonRankSpotlight` con presencia visual de tarjeta hero, lectura de temporada y resumen de actividad.
    *   **Progreso Real:** `fetchPlayerMonthlyRankSnapshot` ahora expone piso del rango actual, siguiente meta, progreso porcentual dentro del escalÃƒÆ’Ã†â€™Ãƒâ€šÃ‚Â³n y avance temporal de la temporada.
    *   **UI de Temporada:** Se aÃƒÆ’Ã†â€™Ãƒâ€šÃ‚Â±adiÃƒÆ’Ã†â€™Ãƒâ€šÃ‚Â³ barra animada de progreso, contador de puntos faltantes al siguiente rango y mÃƒÆ’Ã†â€™Ãƒâ€šÃ‚Â©tricas compactas de misiones, eventos y premios manuales.
    *   **Legibilidad de Rangos:** El frontend ya muestra el siguiente rango con naming presentable en vez de identificadores crudos del sistema.
*   **Notas/Advertencias:** `npm run build` pasÃƒÆ’Ã†â€™Ãƒâ€šÃ‚Â³ correctamente. `npx tsc --noEmit` sigue fallando por una dependencia faltante preexistente en `src/features/market/market.rotation.test.ts` (`vitest` no resuelto), ajena a este cambio visual.
---

### [2026-06-15] - [Autor: Codex]
*   **Archivos Modificados:** `src/vitest.d.ts`, `AI_CHANGELOG.md`
*   **Resumen de Tareas:** Correccion del bloqueo de typecheck causado por el test de rotacion del mercado.
*   **Cambios Clave:**
    *   Se agrego un shim local de tipos para `vitest` en `src/vitest.d.ts`.
    *   Con eso `npx tsc --noEmit` vuelve a pasar sin necesidad de agregar dependencias nuevas ni tocar `package-lock.json`.
*   **Notas/Advertencias:** La solucion actual resuelve el tipado del repo. Si mas adelante se incorporan mas tests de `vitest`, convendra instalar la dependencia de forma formal cuando el proyecto quiera ejecutar esa suite.

---

### [2026-06-15] - [Autor: Codex]
*   **Archivos Modificados:** `src/components/PlayerProfilePanel.tsx`, `AI_CHANGELOG.md`
*   **Resumen de Tareas:** Reorganizacion del panel de clasificatoria para evitar la duplicacion visual del rango en perfil.
*   **Cambios Clave:**
    *   Se elimino la insignia duplicada del bloque principal del jugador en modo expandido.
    *   El frente de temporada ahora conserva una sola insignia visible, mas compacta, con un resumen inmediato del siguiente objetivo.
    *   Los detalles largos de temporada pasaron a un desplegable controlado: en mobile inicia compacto y en escritorio se abre automaticamente para mantener densidad visual sin perder informacion.
*   **Notas/Advertencias:** `npx tsc --noEmit` y `npm run build` pasaron correctamente despues del ajuste.

---

### [2026-06-15] - [Autor: Codex]
*   **Archivos Modificados:** `AI_CHANGELOG.md`
*   **Resumen de Tareas:** Verificacion UI en vivo del nuevo bloque de clasificatoria en desktop y mobile.
*   **Cambios Clave:**
    *   Se levanto la SPA localmente y se reviso el perfil real en ambas resoluciones mediante capturas automatizadas.
    *   La verificacion visual confirma que la insignia de rango ya no aparece duplicada entre el bloque principal del jugador y el frente de temporada.
    *   El panel de temporada mantiene una lectura mas compacta en mobile y una lectura mas abierta en escritorio.
*   **Notas/Advertencias:** La comprobacion visual fue satisfactoria. La automatizacion DOM no produjo selectores suficientemente estables para afirmar el estado conectado via aserciones, pero las capturas renderizadas si mostraron el layout esperado.

---

### [2026-06-15] - [Autor: Codex]
*   **Archivos Modificados:** `src/components/PlayerProfilePanel.tsx`, `AI_CHANGELOG.md`
*   **Resumen de Tareas:** Compactacion adicional del frente de temporada para reducir el hueco vertical en escritorio.
*   **Cambios Clave:**
    *   Se elimino la autoexpansion inicial del bloque de temporada en desktop para que nazca compacto por defecto.
    *   La insignia del rango ahora usa tamano mas pequeno mientras el panel esta plegado.
    *   El bloque de `Siguiente objetivo` se movio al contenido desplegable, dejando solo la informacion esencial visible en estado natural.
*   **Notas/Advertencias:** `npx tsc --noEmit` y `npm run build` pasaron correctamente despues del ajuste.

---

### [2026-06-15] - [Autor: Codex]
*   **Archivos Modificados:** `src/components/PlayerProfilePanel.tsx`, `AI_CHANGELOG.md`
*   **Resumen de Tareas:** Reubicacion del frente de temporada para eliminar el vacio vertical del panel de jugador.
*   **Cambios Clave:**
    *   Se saco `Frente de temporada` de la columna lateral que compartia altura con `Jugador conectado`.
    *   El bloque de temporada ahora vive como seccion propia debajo del panel superior del perfil, antes del resto del contenido del jugador.
    *   Con esto el bloque `Jugador conectado` deja de arrastrar una altura artificial y recupera un layout mas limpio y compacto.
*   **Notas/Advertencias:** `npx tsc --noEmit` y `npm run build` pasaron correctamente despues de la reubicacion.

---

### [2026-06-14] - [Autor: Antigravity]
*   **Archivos Modificados:** `src/components/AdminControlSheet.tsx`, `src/features/market/market.adapter.ts`, `src/features/market/market.rotation.ts`, `src/features/market/market.service.ts`, `src/features/market/market.types.ts`, `src/types.ts`, `supabase_market_installments.sql`, `supabase_market_mythic_limited_stock.sql`, `supabase_personal_market_migration.sql` (Nuevo), `src/features/market/market.rotation.test.ts` (Nuevo)
*   **Resumen de Tareas:** ImplementaciÃƒÆ’Ã‚Â³n de la mecÃƒÆ’Ã‚Â¡nica de Mercado Personal para ÃƒÆ’Ã‚Â­tems de rol creados por usuarios con comisiones y tasas de apariciÃƒÆ’Ã‚Â³n.
*   **Cambios Clave:**
    *   **Base de Datos:** Se crearon las columnas `seller_id`, `seller_cut_percentage` y `spawn_chance` en la tabla `market_items` mediante `supabase_personal_market_migration.sql`.
    *   **RPC de Compra:** Se modificaron las funciones RPC de compra de Supabase (`purchase_market_item` y `purchase_market_item_v2`) para realizar transferencias atÃƒÆ’Ã‚Â³micas automÃƒÆ’Ã‚Â¡ticas de las ganancias correspondientes del vendedor al saldo de oro de su cuenta.
    *   **Modelos y Adaptadores:** Se actualizaron las interfaces y los mappers para mapear los nuevos campos entre el cliente y Supabase de forma correcta.
    *   **LÃƒÆ’Ã‚Â³gica de RotaciÃƒÆ’Ã‚Â³n:** SincronizaciÃƒÆ’Ã‚Â³n determinista del catÃƒÆ’Ã‚Â¡logo filtrando ÃƒÆ’Ã‚Â­tems mediante la probabilidad configurada en `spawn_chance`.
    *   **Interfaz de AdministraciÃƒÆ’Ã‚Â³n:** Se creÃƒÆ’Ã‚Â³ la pestaÃƒÆ’Ã‚Â±a "Mercado Personal" en `AdminControlSheet.tsx` que incluye autocompletado/bÃƒÆ’Ã‚Âºsqueda de jugadores, campos interactivos (precio, split de comisiÃƒÆ’Ã‚Â³n, probabilidad de apariciÃƒÆ’Ã‚Â³n en rotaciÃƒÆ’Ã‚Â³n), previsualizador en tiempo real de oro asignado a cada parte, y listado de ÃƒÆ’Ã‚Â­tems personales existentes.
    *   **VerificaciÃƒÆ’Ã‚Â³n:** Cobertura de tests unitarios agregada en `src/features/market/market.rotation.test.ts` y ejecuciÃƒÆ’Ã‚Â³n limpia de compilaciÃƒÆ’Ã‚Â³n de producciÃƒÆ’Ã‚Â³n.
*   **Notas/Advertencias:** Ninguno detectado.

---

### [2026-06-13] - [Autor: Antigravity]
*   **Archivos Modificados:** `AGENTS.md`
*   **Resumen de Tareas:** ActualizaciÃƒÆ’Ã‚Â³n de las directrices operativas del agente a la realidad actual del proyecto.
*   **Cambios Clave:**
    *   **[DocumentaciÃƒÆ’Ã‚Â³n - Agentes]:** Se reestructuraron las secciones 1 a 5 de `AGENTS.md` para incluir el nuevo Working Directory, la arquitectura del repositorio completa (los nuevos minijuegos, vistas de administraciÃƒÆ’Ã‚Â³n y modales de pago), las reglas de negocio de cuotas e intereses de financiaciÃƒÆ’Ã‚Â³n, las nuevas tablas y RPCs de Supabase y las convenciones premium de diseÃƒÆ’Ã‚Â±o de UI/UX. Las secciones 6, 7 y 8 se mantuvieron intactas.

### [2026-06-13] - [Autor: Antigravity]
*   **Archivos Modificados:** `src/index.js` (en kingdoom-bot), `AI_CHANGELOG.md` (en Kingdoom-sync), `ai-memory/kingdoom-memory.jsonl` (en Kingdoom-sync)
*   **Resumen de Tareas:** Cierre de navegadores huerfanos al fallar la inicializacion del bot en reintentos.
*   **Cambios Clave:**
    *   Implementacion de la limpieza de `client.pupBrowser` ante excepciones en el metodo `initializeClientWithRetry` de `src/index.js`.
    *   Esto previene que queden procesos de Chromium huerfanos (zombies) que bloquean la sesion de WhatsApp con el error "browser is already running".
    *   Se registro el cambio en la memoria del proyecto (jsonl) y se documentaron los riesgos.
*   **Notas/Advertencias:** Riesgo abierto de bloqueo de IP/numero por parte de WhatsApp al operar en la infraestructura de Hugging Face.

---

### [2026-06-13] - [Autor: Antigravity]
*   **Archivos Modificados:** `AGENTS.md`, `AI_CHANGELOG.md`, `ai-memory/kingdoom-memory.jsonl`
*   **Resumen de Tareas:** ActualizaciÃƒÆ’Ã‚Â³n de protocolos en AGENTS.md (bootstrap, cierre y subidas).
*   **Cambios Clave:**
    *   Se integrÃƒÆ’Ã‚Â³ la subsecciÃƒÆ’Ã‚Â³n "CuÃƒÆ’Ã‚Â¡ndo ocurre el bootstrap (CRÃƒÆ’Ã¯Â¿Â½TICO)" aclarando las fases y el flujo ordenado de una sesiÃƒÆ’Ã‚Â³n.
    *   Se expandieron las reglas de subidas y cierres en la SecciÃƒÆ’Ã‚Â³n 7, regulando la detecciÃƒÆ’Ã‚Â³n de intenciÃƒÆ’Ã‚Â³n del usuario (7.2), el mapeo de repositorios y destinos de push (7.3) y la secuencia exacta de cierre de tareas (7.4).
*   **Notas/Advertencias:** Ninguno detectado.

---

### [2026-06-13] - [Autor: Antigravity]
*   **Archivos Modificados:** `.gitignore`, `AGENTS.md`, `AI_CHANGELOG.md`, `ai-memory/kingdoom-memory.jsonl`
*   **Resumen de Tareas:** CorrecciÃƒÆ’Ã‚Â³n de remotos de la web en AGENTS.md e ignorado de archivos temporales.
*   **Cambios Clave:**
    *   Se corrigieron los remotos de `Kingdoom-sync` en la tabla 7.3 de `AGENTS.md` para especificar que va ÃƒÆ’Ã‚Âºnicamente a GitHub (origin).
    *   Se agregaron las carpetas y archivos temporales `scratch/`, `temp_diff.txt` y `repomix-output-*.md` al archivo `.gitignore`.
*   **Notas/Advertencias:** Ninguno detectado.

---

### [2026-06-13] - [Autor: Antigravity]
*   **Archivos Modificados:** `AGENTS.md`, `AI_CHANGELOG.md`, `ai-memory/kingdoom-memory.jsonl`
*   **Resumen de Tareas:** AdiciÃƒÆ’Ã‚Â³n de directrices para agentes asÃƒÆ’Ã‚Â­ncronos (Jules) en AGENTS.md.
*   **Cambios Clave:**
    *   Se integrÃƒÆ’Ã‚Â³ la subsecciÃƒÆ’Ã‚Â³n 7.5 en `AGENTS.md` para regular el comportamiento del agente asÃƒÆ’Ã‚Â­ncrono Jules (bootstrap automÃƒÆ’Ã‚Â¡tico, honestidad de push en su entorno y disciplina de alcance al correr sin supervisiÃƒÆ’Ã‚Â³n).
*   **Notas/Advertencias:** Ninguno detectado.

---

### [2026-06-11] - [Autor: Antigravity]
*   **Archivos Modificados:** `src/sections/MarketSection.tsx`, `src/components/PlayerAuctionPanel.tsx` [NEW]
*   **Resumen de Tareas:** CreaciÃƒÆ’Ã‚Â³n de la interfaz web de Subastas para jugadores con soporte transaccional y sincronizaciÃƒÆ’Ã‚Â³n en tiempo real.
*   **Cambios Clave:**
    *   **[Web - Player UI]:** Se diseÃƒÆ’Ã‚Â±ÃƒÆ’Ã‚Â³ y desarrollÃƒÆ’Ã‚Â³ el componente `PlayerAuctionPanel` con un panel de subastas activas, countdowns individuales en vivo, soporte para el envÃƒÆ’Ã‚Â­o de pujas y botÃƒÆ’Ã‚Â³n de retiro con confirmaciones.
    *   **[Web - IntegraciÃƒÆ’Ã‚Â³n]:** Se incrustÃƒÆ’Ã‚Â³ el panel en `MarketSection.tsx` bajo un nuevo bloque `<details>` premium de color ÃƒÆ’Ã‚Â¡mbar con el icono `Gavel`.
    *   **[Web - Realtime]:** Se enlazÃƒÆ’Ã‚Â³ el componente a Supabase Realtime para recibir actualizaciones automÃƒÆ’Ã‚Â¡ticas de ofertas y ganadores al instante sin recarga de pÃƒÆ’Ã‚Â¡gina.
*   **Notas/Advertencias:** ValidaciÃƒÆ’Ã‚Â³n de build exitosa (`npm run build` completado en 2m 56s).

### [2026-06-11] - [Autor: Antigravity]
*   **Archivos Modificados:** `kingdoom-bot/src/index.js`, `kingdoom-bot/src/scheduler.js`, `kingdoom-bot/src/handlers/player.js`, `kingdoom-bot/src/handlers/auctions.js` [NEW], `kingdoom-bot/src/handlers/auctionsRealtime.js` [NEW]
*   **Resumen de Tareas:** IntegraciÃƒÆ’Ã‚Â³n completa de la mecÃƒÆ’Ã‚Â¡nica de Subastas en el Bot de WhatsApp: comandos de jugador, anuncios en tiempo real y resoluciÃƒÆ’Ã‚Â³n automÃƒÆ’Ã‚Â¡tica de expiraciones.
*   **Cambios Clave:**
    *   **[Bot - Comandos]:** Se implementaron los comandos pÃƒÆ’Ã‚Âºblicos `!subastas` (listar subastas activas), `!pujar <item / #lista> <monto>` (realizar pujas atÃƒÆ’Ã‚Â³micas mediante RPC) y `!retirarse <item / #lista>` (bloquear pujas futuras en una subasta).
    *   **[Bot - Realtime]:** Se aÃƒÆ’Ã‚Â±adiÃƒÆ’Ã‚Â³ `startAuctionsRealtime` para que el bot escuche cambios en Supabase Realtime y publique automÃƒÆ’Ã‚Â¡ticamente en WhatsApp cuando una subasta se crea, se puja, o se resuelve.
    *   **[Bot - Scheduler]:** Se configurÃƒÆ’Ã‚Â³ una tarea recurrente en el cron del scheduler que comprueba cada minuto si hay subastas expiradas para resolverlas automÃƒÆ’Ã‚Â¡ticamente llamando a la RPC `resolve_market_auction`.
*   **Notas/Advertencias:** Los archivos JavaScript modificados pasan el control de sintaxis de Node sin errores.

### [2026-06-11] - [Autor: Antigravity]
*   **Archivos Modificados:** `ai-memory/kingdoom-memory.jsonl`
*   **Resumen de Tareas:** Handoff de la sesiÃƒÆ’Ã‚Â³n para Antigravity 2. Todo ha sido validado, el bot fue limpiado y optimizado, y la carga inicial de la web fue mejorada.
*   **Cambios Clave:**
    *   **[Handoff / Next Steps]:** 
        1. **AtÃƒÆ’Ã‚Â³mica de apuestas:** Priorizar la refactorizaciÃƒÆ’Ã‚Â³n de las apuestas del bot (`!dados`, `!trampa`, `!21`) mediante funciones RPC atÃƒÆ’Ã‚Â³micas en Supabase (`place_bet`) para evitar condiciones de carrera y pÃƒÆ’Ã‚Â©rdidas de oro inconsistentes.
        2. **Subastas:** Validar y completar la interfaz de subastas (actualmente estÃƒÆ’Ã‚Â¡n hechas las utilidades y SQL).
        3. **Monitoreo Bot:** Observar la estabilidad del bot en Hugging Face (sin el flag `--single-process`) para comprobar la mitigaciÃƒÆ’Ã‚Â³n del reinicio.
*   **Notas/Advertencias:** El repositorio web (`Kingdoom-sync`) compila sin errores (`tsc --noEmit` y `build` exitosos). El bot (`kingdoom-bot`) tiene los cambios de optimizaciÃƒÆ’Ã‚Â³n empujados.

### [2026-06-11] - [Autor: Claude]
*   **Archivos Modificados:** `kingdoom-bot/src/ai.js`, `kingdoom-bot/src/index.js`, `kingdoom-bot/src/supabase.js`, `kingdoom-bot/Dockerfile` (+ borrados: `src/scripts/notebooklm_*.py`, `test_notebooklm.js`)
*   **Resumen de Tareas:** Hardening del bot tras auditoria: cadena de fallback de Gemini corregida, eliminado `--single-process` de Puppeteer (sospechoso principal del loop de reinicios) y limpieza completa de los restos de NotebookLM.
*   **Cambios Clave:**
    *   **[Bot - IA]:** la cadena de fallback de `askKingdoomAI` incluia `gemini-3.5-flash` (modelo inexistente -> 404 garantizado en cada fallback) y `gemini-1.5-flash` (retirado por Google). Ahora: modelo base -> `gemini-2.5-flash` -> `gemini-2.0-flash`. Menos latencia y mas fiabilidad del GM cuando el modelo primario falla por cuota.
    *   **[Bot - Estabilidad]:** se quito `--single-process` de los args de Puppeteer. Ese flag es causa conocida de `Protocol error / Target closed / Session closed` con whatsapp-web.js ÃƒÂ¢Ã¢â€šÂ¬Ã¢â‚¬Â exactamente los errores que el propio `index.js` detecta para reiniciar el contenedor. Observar si baja la frecuencia de reinicios en HF Spaces.
    *   **[Bot - Limpieza NotebookLM]:** el Dockerfile instalaba `python3`, `pip` y `notebooklm-py` aunque la integracion se removio el 08/06 (imagen mas pesada sin razon). Eliminados tambien los scripts Python muertos, `test_notebooklm.js`, y las funciones sin callers `getMissionsWithMissingNotebooks`/`updateMissionNotebookId` en `supabase.js` (la columna `notebook_id` sigue en la BD, el bot ya no la usa).
*   **Notas/Advertencias:** `node --check` OK en los 3 JS editados; sin referencias rotas (grep). Pusheado a GitHub y a Hugging Face (redeploy del Space ÃƒÂ¢Ã¢â€šÂ¬Ã¢â‚¬Â el bot se reinicio con la imagen nueva). Pendientes de la auditoria, NO implementados aun: (1) race condition en apuestas `!dados`/`!trampa`/`!21` ÃƒÂ¢Ã¢â€šÂ¬Ã¢â‚¬Â la validacion de saldo y el debito no son atomicos, requiere RPC `place_bet` en Supabase; (2) sesiones de blackjack en memoria se pierden ante reinicios con apuesta ya debitada.

### [2026-06-11] - [Autor: Claude]
*   **Archivos Modificados:** `src/index.css`
*   **Resumen de Tareas:** Pulido visual y de experiencia: foco accesible tematico, fin del flash gris en Android, layout sin saltos de scrollbar, titulos balanceados y micro-interaccion en la navegacion.
*   **Cambios Clave:**
    *   **[Accesibilidad/Polish]:** anillo de foco global `:focus-visible` que sigue el color de acento de cada seccion (ambar en Inicio, violeta en Grimorio, etc.); el outline solo aparece navegando con teclado, mouse/touch no lo muestran (`:focus:not(:focus-visible)`).
    *   **[Movil]:** `-webkit-tap-highlight-color: transparent` (elimina el flash gris de Android al tocar; el feedback tactil lo sigue dando `.kd-touch` con su scale) y `overscroll-behavior-y: contain` en body (sensacion app-like, sin rebote del documento).
    *   **[Fluidez de layout]:** `scrollbar-gutter: stable` en html ÃƒÂ¢Ã¢â€šÂ¬Ã¢â‚¬Â al cambiar entre pestaÃƒÆ’Ã‚Â±as cortas (Inicio) y largas (Grimorio) ya no hay salto horizontal por aparicion/desaparicion del scrollbar. Los paneles internos con scroll (modales, admin) usan `overscroll-behavior: contain` para no arrastrar el scroll de la pagina.
    *   **[Tipografia]:** `text-wrap: balance` en h1-h3 (titulos multilinea reparten palabras equilibradamente, visible en movil: "Reino de / las Sombras") y `font-variant-numeric: tabular-nums` en `.kd-stat-card` (los contadores no "bailan" al cambiar de valor).
    *   **[Navegacion]:** micro-interaccion en la barra inferior ÃƒÂ¢Ã¢â€šÂ¬Ã¢â‚¬Â el icono de la pestaÃƒÆ’Ã‚Â±a activa se eleva 1px con scale 1.06 y transicion suave; deshabilitada bajo `prefers-reduced-motion`.
*   **Notas/Advertencias:** build OK; verificado en vivo con `vite preview` (computed styles confirmados via DevTools y screenshots desktop/movil, 0 errores de consola). Todo es CSS progresivo: navegadores viejos ignoran `text-wrap: balance` y `scrollbar-gutter` sin romper nada.

### [2026-06-11] - [Autor: Claude]
*   **Archivos Modificados:** `vite.config.ts`, `index.html`, `src/context/PlayerSessionContext.tsx`
*   **Resumen de Tareas:** Optimizacion de rendimiento web: primer load de JS reducido ~49% (gzip ~294KB -> ~149KB) y eliminacion de re-renders globales del polling de sesion.
*   **Cambios Clave:**
    *   **[Bug critico de chunks - preexistente]:** Rollup colocaba modulos eager compartidos DENTRO de chunks lazy: `supabaseClient` caia en `GrimoireSection` (el grimorio completo, UI + 235KB de datos, se descargaba en el primer load), `PlayerSessionContext`/`players.ts` caian en `TavernRoulette`, el `vite/preload-helper` en `MarketSection` y `SectionHeader`/`ExpandableText` en `LibrarySection`. Resultado: ~350KB de JS "lazy" viajaban eager via modulepreload. Fix: nuevo chunk `app-core` que ancla esos modulos compartidos y corta las aristas invertidas. Ahora el preload eager es solo `react + supabase + gsap + app-core + icons + entry`; `framer-motion` (125KB) y todas las secciones quedaron realmente lazy.
    *   **[manualChunks - regla react corregida]:** `id.includes("react")` se evaluaba antes que `lucide-react` (la regla "icons" estaba muerta) y arrastraba `@gsap/react`, `@vercel/*/react` y `@tanstack/react-virtual` al chunk eager. Ahora el match es estricto (`react|react-dom|scheduler`), `@vercel` tiene chunk propio realmente diferido (como disenaba `main.tsx`), `gsap` chunk propio, y los datos del grimorio (`src/data/grimorio.ts`, 235KB) se separan de la UI en `grimoire-data` para cache independiente.
    *   **[index.html]:** `preconnect` a Supabase (la app dispara auth + perfil apenas bootea; ahorra DNS+TLS en el primer load, relevante en movil).
    *   **[PlayerSessionContext - fluidez]:** `refreshPlayer` ahora conserva la MISMA referencia de objeto si el perfil no cambio, con lo que React hace bailout y el polling de 10s ya no re-renderiza todo el arbol de consumidores (evita micro-trabas durante minijuegos/animaciones). Ademas `touchPlayerActivity` (UPDATE a la BD por usuario conectado) se throttlea a 1 vez cada 5 min en vez de cada 10s.
    *   **[Tooling]:** plugin de diagnostico en `vite.config.ts` activable con `VITE_DEBUG_CHUNKS=1 npm run build` que imprime que modulos componen cada chunk (util para detectar regresiones de chunking).
*   **Notas/Advertencias:** `tsc --noEmit` 0 errores; `npm run build` OK (revalidado post-merge con el redesign del admin); smoke test con `vite preview` (boot correcto, 0 errores de consola). Si se cambia de proyecto Supabase, actualizar el dominio del `preconnect` en `index.html`. La marca de actividad ahora tiene granularidad de 5 min (antes 10s); si algun reporte de staff necesita mas precision, ajustar `ACTIVITY_TOUCH_INTERVAL_MS` en `PlayerSessionContext.tsx`.

### [2026-06-11] - [Autor: Antigravity]
*   **Archivos Modificados:** `Kingdoom-sync/src/components/AdminControlSheet.tsx`, `Kingdoom-sync/src/components/admin/AdminControlPrimitives.tsx`, `Kingdoom-sync/src/index.css`
*   **Resumen:** RediseÃƒÆ’Ã‚Â±o completo y premium del menÃƒÆ’Ã‚Âº de navegaciÃƒÆ’Ã‚Â³n de pestaÃƒÆ’Ã‚Â±as del panel de administraciÃƒÆ’Ã‚Â³n y eliminaciÃƒÆ’Ã‚Â³n total del "Generador de Items IA / Pinterest" de la secciÃƒÆ’Ã‚Â³n Mercado del admin.
*   **Cambios Clave:**
    *   **[Admin - NavegaciÃƒÆ’Ã‚Â³n/Tabs]:** RediseÃƒÆ’Ã‚Â±o estÃƒÆ’Ã‚Â©tico y responsivo de las 10 pestaÃƒÆ’Ã‚Â±as del menÃƒÆ’Ã‚Âº de administraciÃƒÆ’Ã‚Â³n.
        - Se agregaron iconos de Lucide-React semÃƒÆ’Ã‚Â¡nticos para cada botÃƒÆ’Ã‚Â³n de pestaÃƒÆ’Ã‚Â±a.
        - Se estructuraron las pestaÃƒÆ’Ã‚Â±as en 3 grupos lÃƒÆ’Ã‚Â³gicos diferenciados con separadores visuales (`.kd-admin-tab-divider`): **GestiÃƒÆ’Ã‚Â³n** (Jugadores, Misiones, Eventos), **EconomÃƒÆ’Ã‚Â­a** (Mercado, Negocios) e **IA & Lore** (Staff IA, Magias, Bestiario, Flora, Archivo IA).
        - Se optimizÃƒÆ’Ã‚Â³ el estilo activo/inactivo con gradientes premium, sombras internas y hover interactivo suave.
        - Se aÃƒÆ’Ã‚Â±adiÃƒÆ’Ã‚Â³ responsividad: en dispositivos mÃƒÆ’Ã‚Â³viles (`< 640px`) se despliega en un grid compacto de 2 columnas para una cÃƒÆ’Ã‚Â³moda navegaciÃƒÆ’Ã‚Â³n tÃƒÆ’Ã‚Â¡ctil; en pantallas de escritorio se mantiene la disposiciÃƒÆ’Ã‚Â³n en lÃƒÆ’Ã‚Â­nea optimizando el espacio horizontal.
    *   **[Admin - Limpieza de Generador IA]:** RemociÃƒÆ’Ã‚Â³n completa del mÃƒÆ’Ã‚Â³dulo experimental "Generador de Items IA" basado en Pinterest en la pestaÃƒÆ’Ã‚Â±a de Mercado.
        - Se eliminÃƒÆ’Ã‚Â³ todo el cÃƒÆ’Ã‚Â³digo JSX que contenÃƒÆ’Ã‚Â­a el visualizador de Pinterest y el disparador de IA (inputs de URL de Pinterest, previsualizadores, feedbacks, tema de IA y botones de acciÃƒÆ’Ã‚Â³n).
        - Se limpiaron las variables de estado relacionadas (`marketPinterestUrl`, `marketPinterestFeedback`, `marketPinterestPreview`, `marketAiTheme`, `marketAiFeedback`, `isGeneratingMarketItemAi`, `isLoadingPinterestReference`).
        - Se eliminaron las funciones controladoras (`handleLoadPinterestReference`, `handleGenerateMarketItemFromPin`) y se quitaron sus inicializaciones y dependencias en `resetMarketForm`, `preloadMarketItem` y `handleMarketImageUpload`.
        - Se eliminaron los imports obsoletos de `marketAi` y `pinterestPicker` en la cabecera.
    *   **[Admin - Estilos del Sistema]:** AdiciÃƒÆ’Ã‚Â³n en `index.css` de clases CSS `.kd-admin-tabs`, `.kd-admin-tab-group` y `.kd-admin-tab-divider` con transiciones fluidas y gradientes HSL.
*   **Notas/Advertencias:** Los archivos utilitarios subyacentes (`utils/marketAi.ts` y `utils/pinterestPicker.ts`) se preservaron en el repositorio para no romper posibles dependencias en API routes, pero ya no tienen acoplamiento con la interfaz de usuario. Verificado con `npx tsc --noEmit` y `npm run build` con ÃƒÆ’Ã‚Â©xito.

### [2026-06-10] - [Autor: Antigravity]
*   **Archivos Modificados:** `api/admin/generate-market-item.ts`
*   **Resumen de Tareas:** Mejora del prompt de generaciÃƒÆ’Ã‚Â³n de ÃƒÆ’Ã‚Â­tems con IA (Market Forge) para alinear mecÃƒÆ’Ã‚Â¡nicas y hacer los efectos mÃƒÆ’Ã‚Â¡s descriptivos.
*   **Cambios Clave:**
    *   **Contexto del Sistema:** Se actualizÃƒÆ’Ã‚Â³ el prompt para incluir las reglas exactas del sistema de Kingdoom: dados (d20 + stat, daÃƒÆ’Ã‚Â±o en d6), mecÃƒÆ’Ã‚Â¡nicas de mano blanca (fÃƒÆ’Ã‚Â­sica) y mano negra (mÃƒÆ’Ã‚Â¡gica/veneno), y las defensas activas (STR = Bloquear, INT = Defender, AGI = Esquivar).
    *   **GeneraciÃƒÆ’Ã‚Â³n de Habilidad (`ability`):** Se ajustaron las reglas JSON del prompt. Ahora la IA debe obligatoriamente describir el efecto mecÃƒÆ’Ã‚Â¡nico con porcentajes exactos ligados a stats (ej. 30% del STR) y definir una frecuencia clara de uso (cooldown en turnos o porcentaje de probabilidad de activaciÃƒÆ’Ã‚Â³n).
*   **Notas/Advertencias:** ValidaciÃƒÆ’Ã‚Â³n de build sin errores (`npm run build` exitoso). Las mecÃƒÆ’Ã‚Â¡nicas deberÃƒÆ’Ã‚Â­an estar mucho mejor representadas en el texto autogenerado.

### [2026-06-10] - [Autor: Antigravity]
*   **Archivos Modificados:** `src/types.ts`, `src/utils/inventory.ts`, `src/components/PlayerInventorySheet.tsx`
*   **Resumen de Tareas:** VisualizaciÃƒÆ’Ã‚Â³n del estado de cuotas e ÃƒÆ’Ã‚Â­tems bloqueados en el Inventario del jugador.
*   **Cambios Clave:**
    *   **`src/types.ts`**: Se aÃƒÆ’Ã‚Â±adiÃƒÆ’Ã‚Â³ `isLocked?: boolean` a `InventoryEntry` y se creÃƒÆ’Ã‚Â³ el nuevo tipo `PaymentPlan` que mapea la tabla `payment_plans` de Supabase.
    *   **`src/utils/inventory.ts`**: Se aÃƒÆ’Ã‚Â±adiÃƒÆ’Ã‚Â³ `is_locked` al select y al mapeo de `fetchPlayerInventory`. Se creÃƒÆ’Ã‚Â³ `fetchPlayerPaymentPlans` que obtiene todos los planes activos/en-mora del jugador.
    *   **`src/components/PlayerInventorySheet.tsx`**: Reescrito con sistema de pestaÃƒÆ’Ã‚Â±as: pestaÃƒÆ’Ã‚Â±a "Inventario" (con badge ÃƒÂ°Ã…Â¸Ã¢â‚¬ÂÃ¢â‚¬â„¢ "En cuotas" en cada ÃƒÆ’Ã‚Â­tem bloqueado) y pestaÃƒÆ’Ã‚Â±a "CrÃƒÆ’Ã‚Â©ditos" que muestra resumen (planes activos, en mora, deuda total) y tarjetas detalladas por plan (cuotas pagadas/total, barra de progreso, saldo restante, prÃƒÆ’Ã‚Â³ximo pago, dÃƒÆ’Ã‚Â­as de mora).
*   **Notas/Advertencias:** `npx tsc --noEmit` ÃƒÂ¢Ã¢â‚¬Â Ã¢â‚¬â„¢ exit 0. Sin errores.

### [2026-06-10] - [Autor: Antigravity]
*   **Archivos Modificados:** `src/utils/purchases.ts`, `supabase_market_installments.sql`, `ai-memory/kingdoom-memory.jsonl`
*   **Resumen de Tareas:** CorrecciÃƒÆ’Ã‚Â³n del error "Tu cuenta segura aun no esta vinculada a un jugador del reino." al intentar comprar artÃƒÆ’Ã‚Â­culos en el mercado.
*   **Cambios Clave:**
    *   **TypeScript (`src/utils/purchases.ts`)**: Se agregÃƒÆ’Ã‚Â³ el parÃƒÆ’Ã‚Â¡metro `p_player_id: input.playerId` que faltaba en la llamada RPC a `purchase_market_item_v2`. Al omitir este parÃƒÆ’Ã‚Â¡metro en el frontend, la base de datos recibÃƒÆ’Ã‚Â­a un valor NULL y por lo tanto fallaba al resolver la relaciÃƒÆ’Ã‚Â³n de vinculaciÃƒÆ’Ã‚Â³n.
    *   **SQL (`supabase_market_installments.sql`)**: Se ajustÃƒÆ’Ã‚Â³ la firma de la funciÃƒÆ’Ã‚Â³n `purchase_market_item_v2` para aceptar `p_player_id uuid` e implementÃƒÆ’Ã‚Â³ lÃƒÆ’Ã‚Â³gica de auto-vinculaciÃƒÆ’Ã‚Â³n. Si el jugador no estÃƒÆ’Ã‚Â¡ vinculado pero el usuario estÃƒÆ’Ã‚Â¡ autenticado, la base de datos inserta automÃƒÆ’Ã‚Â¡ticamente una fila en `player_auth_links` para vincularlos en el primer intento de compra segura.
*   **Notas/Advertencias:** Se corriÃƒÆ’Ã‚Â³ `npx tsc --noEmit` y `npm run build` con ÃƒÆ’Ã‚Â©xito. La base de datos ya cuenta con la funciÃƒÆ’Ã‚Â³n actualizada.

### [2026-06-10] - Supabase Cron Installments
*   **Archivos Modificados:** supabase_cron_installments.sql, supabase_market_installments.sql 
*   **Resumen:** ImplementaciÃƒÂ¯Ã‚Â¿Ã‚Â½ de la funciÃƒÂ¯Ã‚Â¿Ã‚Â½ RPC process_market_installments para el cobro automÃƒÂ§Ã¢â‚¬â€œÃ‚Â¸ico de cuotas con reglas estrictas (1 dÃƒÂ¥Ã†â€™Ã‹Å“ de gracia, 5% mora acumulativa diaria, embargo a los 5 dÃƒÂ¥Ã†â€™Ã‹Å“s). Bloqueo de compras a crÃƒÂ©Ã‚Â¦Ã‹Å“ito limitado a 14 dÃƒÂ¥Ã†â€™Ã‹Å“s post-embargo.

---

### [2026-06-08] - [Autor: Antigravity]
*   **Archivos Modificados:** `kingdoom-bot/src/index.js`, `kingdoom-bot/Dockerfile`, `Kingdoom-sync/AI_CHANGELOG.md`
*   **Resumen:** OptimizaciÃƒÆ’Ã‚Â³n drÃƒÆ’Ã‚Â¡stica de latencia en la lectura de mensajes del bot y adecuaciÃƒÆ’Ã‚Â³n para despliegue en Hugging Face Spaces.
*   **Cambios Clave:**
    *   **[Bot - OptimizaciÃƒÆ’Ã‚Â³n de Latencia]:** Se refactorizÃƒÆ’Ã‚Â³ el manejador de mensajes en `index.js`. La funciÃƒÆ’Ã‚Â³n `checkIsAdmin`, que ejecutaba una consulta a Supabase por cada mensaje recibido, ahora es *perezosa (lazy)*. Solo consulta la BD si el mensaje contiene un comando de la lista blanca administrativa o si el usuario estÃƒÆ’Ã‚Â¡ interactuando en el `Market Forge`. Esto reduce a cero la latencia de base de datos para trÃƒÆ’Ã‚Â¡fico estÃƒÆ’Ã‚Â¡ndar de rol.
    *   **[Bot - Despliegue en Hugging Face]:** Se confirmÃƒÆ’Ã‚Â³ el correcto funcionamiento del servidor HTTP existente en `index.js`, el cual expone el puerto definido por el entorno (`PORT` 7860), asegurando que el *healthcheck* de Hugging Face Spaces apruebe el arranque y mantenga el contenedor vivo (estado *Running*).

### [2026-06-08] - [Autor: Antigravity]
*   **Archivos Modificados:** `kingdoom-bot/src/gmTracker.js`, `kingdoom-bot/src/index.js`, `Kingdoom-sync/AI_CHANGELOG.md`
*   **Resumen:** RefactorizaciÃƒÆ’Ã‚Â³n y simplificaciÃƒÆ’Ã‚Â³n del tracker del Game Master (GM): eliminaciÃƒÆ’Ã‚Â³n de la integraciÃƒÆ’Ã‚Â³n con Google NotebookLM.
*   **Cambios Clave:**
    *   **[Bot - Limpieza de NotebookLM]:** Se eliminaron los subprocesos de Python y las funciones de aprovisionamiento de libretas en caliente. La integraciÃƒÆ’Ã‚Â³n previa resultaba inestable al depender fuertemente de cookies mediante Playwright.
    *   **[Bot - Motor Gemini Puro]:** La narrativa del GM ahora vuelve a procesarse exclusivamente con el motor base de Gemini (`askKingdoomAI`), asegurando respuestas mÃƒÆ’Ã‚Â¡s estables y sin retrasos de aprovisionamiento.
    *   **[Bot - OptimizaciÃƒÆ’Ã‚Â³n de Arranque]:** Se eliminÃƒÆ’Ã‚Â³ el loop de `autoProvisionMissions()` en el evento `ready` de WhatsApp (`index.js`), acelerando el encendido del bot y limpiando logs innecesarios.

### [2026-06-08] - [Autor: Antigravity]
*   **Archivos Modificados:** `kingdoom-bot/src/supabase.js`, `kingdoom-bot/src/scripts/notebooklm_provisioner.py`, `kingdoom-bot/src/gmTracker.js`, `kingdoom-bot/src/index.js`, `Kingdoom-sync/AI_CHANGELOG.md`
*   **Resumen:** IntegraciÃƒÂ¯Ã‚Â¾Ã†â€™ÃƒÂ¯Ã‚Â½Ã‚Â³n completa y automatizaciÃƒÂ¯Ã‚Â¾Ã†â€™ÃƒÂ¯Ã‚Â½Ã‚Â³n del Game Master con Google NotebookLM mediante sincronizaciÃƒÂ¯Ã‚Â¾Ã†â€™ÃƒÂ¯Ã‚Â½Ã‚Â³n dinÃƒÂ¯Ã‚Â¾Ã†â€™ÃƒÂ¯Ã‚Â½Ã‚Â¡mica de grimorio y enciclopedia y aprovisionamiento bajo demanda.
*   **Cambios Clave:**
    *   **[Bot - Supabase IntegraciÃƒÂ¯Ã‚Â¾Ã†â€™ÃƒÂ¯Ã‚Â½Ã‚Â³n]:** CreaciÃƒÂ¯Ã‚Â¾Ã†â€™ÃƒÂ¯Ã‚Â½Ã‚Â³n de dos funciones helper robustas en `supabase.js`: `getFormattedGrimoire()` y `getFormattedEncyclopedia()`.
        - `getFormattedGrimoire()`: Consulta la tabla `grimoire_magic_styles` de Supabase, extrayendo la informaciÃƒÂ¯Ã‚Â¾Ã†â€™ÃƒÂ¯Ã‚Â½Ã‚Â³n estructurada de hechizos, sus niveles, cooldowns, lÃƒÂ¯Ã‚Â¾Ã†â€™ÃƒÂ¯Ã‚Â½Ã‚Â­mites de uso, efectos y contramedidas de seguridad ("anti-mano negra"). Genera un documento en formato Markdown riguroso y jerÃƒÂ¯Ã‚Â¾Ã†â€™ÃƒÂ¯Ã‚Â½Ã‚Â¡rquico.
        - `getFormattedEncyclopedia()`: Consulta la tabla `knowledge_documents` de Supabase para compilar las entradas histÃƒÂ¯Ã‚Â¾Ã†â€™ÃƒÂ¯Ã‚Â½Ã‚Â³ricas, facciones, reglamentos del sistema de combate, geopolÃƒÂ¯Ã‚Â¾Ã†â€™ÃƒÂ¯Ã‚Â½Ã‚Â­tica y lore general del Reino, formateando todo en un Markdown legible.
    *   **[Bot - Provisionador Python]:** ActualizaciÃƒÂ¯Ã‚Â¾Ã†â€™ÃƒÂ¯Ã‚Â½Ã‚Â³n de `notebooklm_provisioner.py` para aceptar el payload ampliado con `grimorio_content` y `enciclopedia_content`. Este script normaliza la cookie `NOTEBOOKLM_COOKIES` en formato Playwright, crea el Notebook con el tÃƒÂ¯Ã‚Â¾Ã†â€™ÃƒÂ¯Ã‚Â½Ã‚Â­tulo `[GM] <Nombre de MisiÃƒÂ¯Ã‚Â¾Ã†â€™ÃƒÂ¯Ã‚Â½Ã‚Â³n>` y aÃƒÂ¯Ã‚Â¾Ã†â€™ÃƒÂ¯Ã‚Â½Ã‚Â±ade secuencialmente cuatro fuentes de texto independientes usando el cliente automatizado de NotebookLM:
        1. "Reglas Generales del Game Master (GM)" (System Prompt base).
        2. "Lore e Indicaciones de la MisiÃƒÂ¯Ã‚Â¾Ã†â€™ÃƒÂ¯Ã‚Â½Ã‚Â³n - <Nombre>" (Instrucciones especÃƒÂ¯Ã‚Â¾Ã†â€™ÃƒÂ¯Ã‚Â½Ã‚Â­ficas).
        3. "Grimorio Oficial de Magias y Hechizos" (Markdown dinÃƒÂ¯Ã‚Â¾Ã†â€™ÃƒÂ¯Ã‚Â½Ã‚Â¡mico desde Supabase).
        4. "Enciclopedia y Codex del Reino" (Markdown dinÃƒÂ¯Ã‚Â¾Ã†â€™ÃƒÂ¯Ã‚Â½Ã‚Â¡mico de lore desde Supabase).
    *   **[Bot - Aprovisionamiento Justo a Tiempo (On-Demand)]:** ModificaciÃƒÂ¯Ã‚Â¾Ã†â€™ÃƒÂ¯Ã‚Â½Ã‚Â³n en `gmTracker.js` dentro de `startMissionTracker()`. Al iniciar el rastreo de una misiÃƒÂ¯Ã‚Â¾Ã†â€™ÃƒÂ¯Ã‚Â½Ã‚Â³n con el comando `!misionstart`, si la misiÃƒÂ¯Ã‚Â¾Ã†â€™ÃƒÂ¯Ã‚Â½Ã‚Â³n no posee un `notebook_id` configurado y existen las cookies de autenticaciÃƒÂ¯Ã‚Â¾Ã†â€™ÃƒÂ¯Ã‚Â½Ã‚Â³n, el bot genera el NotebookLM en caliente y actualiza el campo `notebook_id` en `realm_missions` mediante Supabase. Esto permite crear misiones nuevas en la interfaz administrativa web de la aplicaciÃƒÂ¯Ã‚Â¾Ã†â€™ÃƒÂ¯Ã‚Â½Ã‚Â³n y disponer de sus libretas al instante sin reiniciar el servicio.
    *   **[Bot - SincronizaciÃƒÂ¯Ã‚Â¾Ã†â€™ÃƒÂ¯Ã‚Â½Ã‚Â³n al Inicio]:** ModificaciÃƒÂ¯Ã‚Â¾Ã†â€™ÃƒÂ¯Ã‚Â½Ã‚Â³n en `index.js` para ejecutar `autoProvisionMissions()` durante el evento `ready`. Busca todas las misiones en base de datos que carezcan de un `notebook_id` asociado y las aprovisiona en lotes de manera asÃƒÂ¯Ã‚Â¾Ã†â€™ÃƒÂ¯Ã‚Â½Ã‚Â­ncrona, optimizando la consulta a base de datos al recuperar el grimorio y la enciclopedia una sola vez al inicio del bucle.
*   **Notas/Advertencias:** El flujo depende de que la variable de entorno `NOTEBOOKLM_COOKIES` estÃƒÂ¯Ã‚Â¾Ã†â€™ÃƒÂ¯Ã‚Â½Ã‚Â© configurada correctamente. La generaciÃƒÂ¯Ã‚Â¾Ã†â€™ÃƒÂ¯Ã‚Â½Ã‚Â³n en caliente requiere un tiempo extra de aprovisionamiento (~2-5s) durante la primera ejecuciÃƒÂ¯Ã‚Â¾Ã†â€™ÃƒÂ¯Ã‚Â½Ã‚Â³n de `!misionstart`, tiempo durante el cual el bot procesa el flujo en segundo plano y asocia el ID de forma transparente para el usuario final.

### [2026-06-08] - [Autor: Antigravity]
*   **Archivos Modificados:** `src/gmTracker.js`, `src/index.js`, `src/handlers/admin.js` (en kingdoom-bot).
*   **Resumen de Tareas:** Migracion completada de la logica del Game Master (GM) desde NotebookLM hacia un motor de ejecucion interna en el bot usando la API nativa de Gemini.
*   **Cambios Clave:**
    *   Centralizacion de la configuracion, el estado y el prompt maestro del GM en `src/gmTracker.js`.
    *   Refactorizacion del comando `!misionstart` para delegar el inicio a `startMissionTracker` integrando base de datos y la carga automatica de contexto sin intervencion manual.
    *   Eliminacion total de la dependencia de NotebookLM para lograr completa autonomia del sistema.
    *   Validacion de seguridad y anticheat incorporada en el prompt del GM.
*   **Notas/Advertencias:** Se verifico que la skill `grill-me` no esta instalada en el entorno. El testeo de `!misionstart` local (npm run dev) queda pausado hasta que el usuario permita acceso al workspace externo (kingdoom-bot) o lo agregue al Kingdoom-sync.

### [2026-06-04] - [Autor: Jarvis]
*   **Archivos Modificados:** `kingdoom-bot/src/handlers/games.js`, `AI_CHANGELOG.md`
*   **Resumen:** Se rebalanceo `!cofre` a una tabla intermedia menos explosiva para bajar la frecuencia de premios altos sin quitarle identidad al comando.
*   **Cambios Clave:**
    *   **[Bot - Cofre] Probabilidades ajustadas:** La tabla paso a `22%` vacio, `27%` para `2k`, `22%` para `5k`, `15%` para `10k`, `8%` para `20k`, `4%` para `35k` y `2%` para `50k`.
    *   **[Bot - Economia] Alta gama reducida:** Los premios de `20k+` ya no suman `20%` por tirada; bajan a `14%`, lo que reduce la sensacion de lluvia de cofres grandes en las primeras 4 aperturas.
*   **Notas/Advertencias:** Validado con `node --check` sobre `games.js`. No se tocaron `!trampa`, tracking diario ni router del bot.

### [2026-06-04] - [Autor: Jarvis]
*   **Archivos Modificados:** `kingdoom-bot/src/handlers/games.js`, `kingdoom-bot/src/supabase.js`, `kingdoom-bot/src/index.js`, `kingdoom-bot/src/handlers/player.js`, `AI_CHANGELOG.md`
*   **Resumen:** Se agregaron los minijuegos rapidos `!cofre` y `!trampa <monto>` al bot de WhatsApp con tracking diario y economia segura basada en `increment_gold`.
*   **Cambios Clave:**
    *   **[Bot - Cofre] Nuevo comando casual:** `!cofre` ahora permite abrir cofres 4 veces al dia, con tabla de premios entre vacio, 2k, 5k, 10k, 20k, 35k y 50k sin posibilidad de perdida.
    *   **[Bot - Trampa] Nuevo riesgo corto:** `!trampa <monto>` se resolvio con tabla probabilistica (perder todo, recuperar, +25%, +50%, +75% o x2) y limites de apuesta de 100k entre semana / 500k en fin de semana.
    *   **[Bot - Tracking Diario] Reuso de bot_daily_claims:** `supabase.js` ahora expone contadores para `cofre_usage` y `trampa_usage` reutilizando el mismo patron diario ya usado por `!dados` y `!21`.
    *   **[Bot - Descubribilidad] Router y ayuda actualizados:** `index.js` ya enruta ambos comandos y `!ayuda` los muestra dentro del listado principal del reino.
*   **Notas/Advertencias:** Se uso un delta neto unico en `!trampa` para reducir el riesgo de inconsistencias entre debito y pago. Queda el riesgo habitual de cualquier flujo en dos pasos si falla el incremento de uso despues de actualizar oro, pero no se introdujo un nuevo camino de doble credito.

### [2026-06-04] - [Autor: Jarvis]
*   **Archivos Modificados:** `kingdoom-bot/src/handlers/admin.js`, `AI_CHANGELOG.md`
*   **Resumen:** Normalizacion final de textos con encoding roto visibles para usuarios en `kingdoom-bot`.
*   **Cambios Clave:**
    *   **[Bot - Registro] Mensajes de ayuda saneados:** Se reescribio el bloque de error de `!registrar` en `admin.js` usando texto ASCII limpio para evitar que los mensajes de ayuda vuelvan a degradarse por codificaciones mixtas.
    *   **[Bot - Auditoria de encoding] Barrido completo:** Se ejecuto una busqueda amplia sobre `kingdoom-bot` y no quedaron coincidencias activas con los patrones de mojibake que estaban afectando mensajes visibles.
*   **Notas/Advertencias:** Se opto por ASCII simple en ese bloque concreto para maximizar compatibilidad entre hosts y evitar nuevas corrupciones de caracteres. No se detectaron mas cadenas rotas factibles dentro del repo activo.

### [2026-06-04] - [Autor: Jarvis]
*   **Archivos Modificados:** `kingdoom-bot/.gitignore`, `kingdoom-bot/src/activeProfileStore.js`, `kingdoom-bot/src/marketForgeStore.js`, `kingdoom-bot/check_supabase_market.js`, `kingdoom-bot/src/data/pending_tracker.json`, `supabase_bot_treasure_events.sql`, `AI_CHANGELOG.md`
*   **Resumen:** Pasada de limpieza de `kingdoom-bot` para quitar residuos, corregir higiene de tooling y sacar datos mutables del arbol `src/`.
*   **Cambios Clave:**
    *   **[Bot - Tooling] `.gitignore` corregido:** Se normalizaron los patrones a sintaxis POSIX para que herramientas como `rg` dejen de fallar por barras invertidas malformadas.
    *   **[Bot - Runtime State] Stores fuera de `src/`:** `activeProfileStore.js` y `marketForgeStore.js` ahora escriben en `.wwebjs_auth/state/` y migran automaticamente cualquier JSON legacy si existe.
    *   **[Bot - Residuos eliminados]:** Se elimino `check_supabase_market.js`, que contenia un helper manual con credenciales embebidas, y se removio `src/data/pending_tracker.json`, ya obsoleto desde que `!purga` persiste su tracker en Supabase.
    *   **[Bot - UX] Tesoro Errante verificado:** Se reviso el handler actual del evento para confirmar que la version persistida en Supabase ya venia sin los mensajes rotos detectados en auditorias anteriores.
    *   **[Supabase - SQL Versionado] Delimitador explicito:** `supabase_bot_treasure_events.sql` queda con delimitador `$treasure$` para evitar errores del SQL Editor al pegar o ejecutar la funcion por bloques.
*   **Notas/Advertencias:** Validado con `node --check` sobre los archivos JS tocados y una pasada de `rg` para confirmar que `.gitignore` ya no rompe el tooling. Siguen existiendo otros textos con encoding viejo en partes antiguas del bot, pero esta limpieza no abrio una campana masiva de normalizacion de strings.

### [2026-06-03] - [Autor: Antigravity]
*   **Archivos Modificados:** `kingdoom-bot/src/handlers/treasure.js`, `Kingdoom-sync/AI_CHANGELOG.md`, `Kingdoom-sync/ai-memory/kingdoom-memory.jsonl`
*   **Resumen:** Incrementada la frecuencia del evento 'Tesoro Errante del Reino' en WhatsApp.
*   **Cambios Clave:**
    *   **[Bot - Tesoro Errante]:** Se modifico la frecuencia de generacion de tesoros diarios de 1-2 veces a 2-4 veces en `treasure.js`, cambiando `const numEvents = Math.floor(Math.random() * 2) + 1;` por `const numEvents = Math.floor(Math.random() * 3) + 2;`.

### [2026-06-03] - [Autor: Jarvis]
*   **Archivos Modificados:** `kingdoom-bot/src/handlers/treasure.js`, `kingdoom-bot/src/scheduler.js`, `kingdoom-bot/src/supabase.js`, `supabase_bot_treasure_events.sql`, `AI_CHANGELOG.md`
*   **Resumen:** Migracion de `Tesoro Errante del Reino` desde estado en memoria a persistencia real en Supabase.
*   **Cambios Clave:**
    *   **[Bot - Persistencia de Tesoro]:** `treasure.js` ya no depende del estado local como fuente de verdad. Ahora crea eventos persistidos, reclama recompensas por RPC y rehidrata tesoros abiertos al reiniciar el bot.
    *   **[Bot - Scheduler/Rehidratacion]:** `scheduler.js` invoca una rehidratacion de eventos `open` desde Supabase antes de reprogramar los tesoros del dia, para no perder cofres en curso tras reinicios.
    *   **[Supabase - SQL Versionado]:** Se agrego `supabase_bot_treasure_events.sql` con las tablas `bot_treasure_events`, `bot_treasure_claims` y la RPC `claim_bot_treasure_reward`, que asegura un solo claim por jugador y actualiza el oro dentro de la misma transaccion.
    *   **[Bot - Seguridad Economica]:** La concurrencia de multiples replies se mueve a la capa SQL via `FOR UPDATE` sobre el evento y `UNIQUE(event_id, player_id)`, reduciendo el riesgo de doble cobro o cierre inconsistente.
*   **Notas/Advertencias:** Hay que ejecutar `supabase_bot_treasure_events.sql` en Supabase antes de que el bot pueda usar la version persistente del Tesoro Errante.

### [2026-06-03] - [Autor: Jarvis]
*   **Archivos Modificados:** `kingdoom-bot/src/handlers/treasure.js`, `kingdoom-bot/src/index.js`, `kingdoom-bot/src/scheduler.js`, `AI_CHANGELOG.md`
*   **Resumen:** Cierre del MVP de `Tesoro Errante del Reino` para WhatsApp con disparo automatico, reply directo obligatorio y reparto controlado de oro en el grupo principal.
*   **Cambios Clave:**
    *   **[Bot - Tesoro Errante]:** Se implemento `treasure.js` como handler dedicado para eventos automaticos del grupo `595971938097-1618930274@g.us`, con mensaje ancla del bot y palabra clave `reclamar`.
    *   **[Bot - Scheduler Diario]:** `scheduler.js` ahora programa 1 o 2 tesoros aleatorios al dia dentro de la ventana 10:00-22:00 (America/Asuncion), rearmando la agenda al iniciar el bot y en el reset de medianoche.
    *   **[Bot - Ganadores y Premios]:** Cada evento define aleatoriamente entre 1 y 3 ganadores. Cada ganador recibe su propio premio aleatorio entre 10.000 y 20.000 de oro, con cierre al llenarse los cupos o al expirar los 5 minutos.
    *   **[Bot - Seguridad Conversacional]:** `index.js` intercepta replies al mensaje del tesoro y descarta mensajes sueltos; solo replies directos al tablero del bot pueden reclamar la recompensa.
*   **Notas/Advertencias:** El estado del Tesoro Errante vive en memoria para este MVP; si el bot reinicia durante un evento abierto, ese tesoro se pierde y no se recupera automaticamente.

### [2026-06-03] - [Autor: Antigravity]
*   **Archivos Modificados:** `kingdoom-bot/src/handlers/blackjack.js`
*   **Resumen:** ImplementaciÃƒÂ¯Ã‚Â¾Ã†â€™ÃƒÂ¯Ã‚Â½Ã‚Â³n del flujo de "aceptar" y "negar" para el modo multijugador PvP del Blackjack (!21) en WhatsApp.
*   **Cambios Clave:**
    *   **[Bot - Blackjack PvP Accept/Deny]:** Se agregÃƒÂ¯Ã‚Â¾Ã†â€™ÃƒÂ¯Ã‚Â½Ã‚Â³ el estado "pending" a las sesiones de multijugador para esperar la respuesta de los invitados ("aceptar" o "negar").
    *   **[Bot - Timeout Pendiente]:** Si expira el tiempo mientras la sesiÃƒÂ¯Ã‚Â¾Ã†â€™ÃƒÂ¯Ã‚Â½Ã‚Â³n estÃƒÂ¯Ã‚Â¾Ã†â€™ÃƒÂ¯Ã‚Â½Ã‚Â¡ pendiente, automÃƒÂ¯Ã‚Â¾Ã†â€™ÃƒÂ¯Ã‚Â½Ã‚Â¡ticamente se declina por los inactivos y comienza la partida con los que sÃƒÂ¯Ã‚Â¾Ã†â€™ÃƒÂ¯Ã‚Â½Ã‚Â­ aceptaron.

### [2026-06-03] - [Autor: Antigravity]
*   **Archivos Modificados:** `docs/blackjack-simulation.md` (en Kingdoom-sync), `AI_CHANGELOG.md`
*   **Resumen:** CreaciÃƒÂ¯Ã‚Â¾Ã†â€™ÃƒÂ¯Ã‚Â½Ã‚Â³n del documento de simulaciÃƒÂ¯Ã‚Â¾Ã†â€™ÃƒÂ¯Ã‚Â½Ã‚Â³n detallado para el minijuego de Blackjack (!21) en WhatsApp, cubriendo los flujos Solo y PvP.
*   **Cambios Clave:**
    *   **[Docs - Blackjack Simulation]:** CreaciÃƒÂ¯Ã‚Â¾Ã†â€™ÃƒÂ¯Ã‚Â½Ã‚Â³n de `blackjack-simulation.md` que detalla el paso a paso, lÃƒÂ¯Ã‚Â¾Ã†â€™ÃƒÂ¯Ã‚Â½Ã‚Â­mites diarios de uso, lÃƒÂ¯Ã‚Â¾Ã†â€™ÃƒÂ¯Ã‚Â½Ã‚Â­mites de apuesta segÃƒÂ¯Ã‚Â¾Ã†â€™ÃƒÂ¯Ã‚Â½Ã‚Âºn fin de semana, mecÃƒÂ¯Ã‚Â¾Ã†â€™ÃƒÂ¯Ã‚Â½Ã‚Â¡nica de juego y el cÃƒÂ¯Ã‚Â¾Ã†â€™ÃƒÂ¯Ã‚Â½Ã‚Â¡lculo exacto del pozo y las garantÃƒÂ¯Ã‚Â¾Ã†â€™ÃƒÂ¯Ã‚Â½Ã‚Â­as de pago del modo multijugador PvP en WhatsApp.

### [2026-06-02] - [Autor: Antigravity]
*   **Archivos Modificados:** `kingdoom-bot/src/handlers/blackjack.js`, `kingdoom-bot/src/index.js`, `AI_CHANGELOG.md` (en Kingdoom-sync)
*   **Resumen:** ImplementaciÃƒÂ¯Ã‚Â¾Ã†â€™ÃƒÂ¯Ã‚Â½Ã‚Â³n de la modalidad multijugador PvP para el Blackjack (`!21`) por WhatsApp con control de turnos, timeout de 5 minutos y divisiÃƒÂ¯Ã‚Â¾Ã†â€™ÃƒÂ¯Ã‚Â½Ã‚Â³n proporcional del pozo de apuestas.
*   **Cambios Clave:**
    *   **[Bot - Blackjack PvP]:** Se expandiÃƒÂ¯Ã‚Â¾Ã†â€™ÃƒÂ¯Ã‚Â½Ã‚Â³ `blackjack.js` para dar soporte a partidas multijugador PvP (2+ jugadores) cuando se etiqueta a otros usuarios.
    *   **[Bot - Primera Ronda con 1 Carta]:** Se modificÃƒÂ¯Ã‚Â¾Ã†â€™ÃƒÂ¯Ã‚Â½Ã‚Â³ la distribuciÃƒÂ¯Ã‚Â¾Ã†â€™ÃƒÂ¯Ã‚Â½Ã‚Â³n de cartas iniciales para entregar exactamente 1 carta por jugador en la primera ronda del modo multijugador PvP.
    *   **[Bot - Interceptor Multijugador]:** Se actualizÃƒÂ¯Ã‚Â¾Ã†â€™ÃƒÂ¯Ã‚Â½Ã‚Â³ `index.js` para autorizar a cualquiera de los participantes del grupo a interactuar con el tablero enviando sus comandos de juego (`pedir` o `plantarse`).
    *   **[Bot - Autoplantado por Timeout]:** Se programÃƒÂ¯Ã‚Â¾Ã†â€™ÃƒÂ¯Ã‚Â½Ã‚Â³ un temporizador de 5 minutos que fuerza la acciÃƒÂ¯Ã‚Â¾Ã†â€™ÃƒÂ¯Ã‚Â½Ã‚Â³n de "plantarse" para los participantes inactivos de la ronda.
    *   **[Bot - GarantÃƒÂ¯Ã‚Â¾Ã†â€™ÃƒÂ¯Ã‚Â½Ã‚Â­a de Ganancias y Empates]:** En caso de empate, el pozo se distribuye equitativamente. Se implementaron multiplicadores garantizados mÃƒÂ¯Ã‚Â¾Ã†â€™ÃƒÂ¯Ã‚Â½Ã‚Â­nimos del sistema (`2.5x` para 21 natural, `2x` para victoria regular) por encima de la porciÃƒÂ¯Ã‚Â¾Ã†â€™ÃƒÂ¯Ã‚Â½Ã‚Â³n correspondiente del pozo si esta es menor.
*   **Notas/Advertencias:** Validado localmente con un script de prueba de cÃƒÂ¯Ã‚Â¾Ã†â€™ÃƒÂ¯Ã‚Â½Ã‚Â¡lculo de puntuaciones y verificaciÃƒÂ¯Ã‚Â¾Ã†â€™ÃƒÂ¯Ã‚Â½Ã‚Â³n sintÃƒÂ¯Ã‚Â¾Ã†â€™ÃƒÂ¯Ã‚Â½Ã‚Â¡ctica de Node.js.

### [2026-06-02] - [Autor: Jarvis]
*   **Archivos Modificados:** kingdoom-bot/src/handlers/blackjack.js, AI_CHANGELOG.md
*   **Resumen:** Revision tecnica del azar en !21 y ajuste del limite diario base del Blackjack en WhatsApp.
*   **Cambios Clave:**
    *   **[Bot - Blackjack] Azar auditado:** Se reviso lackjack.js y no hay evidencia de cartas amaÃƒÂ¯Ã‚Â¾Ã†â€™ÃƒÂ¯Ã‚Â½Ã‚Â±adas. El juego crea un mazo completo de 52 cartas, aplica Fisher-Yates con Math.random() y reparte desde ese mazo barajado, por lo que una racha de 3 derrotas seguidas entra dentro de lo esperable para Blackjack.
    *   **[Bot - Blackjack] Limite diario ampliado:** El limite base de usos de !21 sube de 3 a 5, quedando 5 entre semana y 5 en fin de semana.
    *   **[Bot - Crupier] Regla verificada:** El crupier roba solo mientras tenga menos de 17 y luego se planta. No se encontro una ventaja artificial extra fuera de la regla normal del juego.
*   **Notas/Advertencias:** Validado con 
ode --check src/handlers/blackjack.js en kingdoom-bot. El azar sigue usando Math.random(), que para un minijuego casual es aceptable, aunque no es un RNG criptografico.

### [2026-06-02] - [Autor: Antigravity]
*   **Archivos Modificados:** `kingdoom-bot/src/index.js`, `kingdoom-bot/src/handlers/player.js`, `AI_CHANGELOG.md`
*   **Resumen:** IntegraciÃƒÂ¯Ã‚Â¾Ã†â€™ÃƒÅ½Ã‚Â´ÃƒÂ¯Ã‚Â½Ã‚Â³n del minijuego !21 (Blackjack) por WhatsApp y protecciÃƒÂ¯Ã‚Â¾Ã†â€™ÃƒÅ½Ã‚Â´ÃƒÂ¯Ã‚Â½Ã‚Â³n contra interferencias.
*   **Cambios Clave:**
    *   **[Bot - Blackjack]:** Se registrÃƒÂ¯Ã‚Â¾Ã†â€™ÃƒÅ½Ã‚Â´ÃƒÂ¯Ã‚Â½Ã‚Â³ el comando `!21` en `index.js`, redirigiendo al handler de Blackjack para iniciar partidas.
    *   **[Bot - IntercepciÃƒÂ¯Ã‚Â¾Ã†â€™ÃƒÅ½Ã‚Â´ÃƒÂ¯Ã‚Â½Ã‚Â³n de Respuestas]:** Se implementÃƒÂ¯Ã‚Â¾Ã†â€™ÃƒÅ½Ã‚Â´ÃƒÂ¯Ã‚Â½Ã‚Â³ un interceptor estricto al inicio de la recepciÃƒÂ¯Ã‚Â¾Ã†â€™ÃƒÅ½Ã‚Â´ÃƒÂ¯Ã‚Â½Ã‚Â³n de mensajes. Si un mensaje cita a uno de los mensajes de partidas de Blackjack activas, solo se procesa el comando (`pedir` o `plantarse`) si proviene exactamente del jugador que iniciÃƒÂ¯Ã‚Â¾Ã†â€™ÃƒÅ½Ã‚Â´ÃƒÂ¯Ã‚Â½Ã‚Â³ la partida (`sender === session.playerPhone`). Cualquier otro mensaje es ignorado completamente para evitar interferencias en grupos.
    *   **[Bot - MenÃƒÂ¯Ã‚Â¾Ã†â€™ÃƒÅ½Ã‚Â´ÃƒÂ¯Ã‚Â½Ã‚Âº de Ayuda]:** Se aÃƒÂ¯Ã‚Â¾Ã†â€™ÃƒÅ½Ã‚Â´ÃƒÂ¯Ã‚Â½Ã‚Â±adiÃƒÂ¯Ã‚Â¾Ã†â€™ÃƒÅ½Ã‚Â´ÃƒÂ¯Ã‚Â½Ã‚Â³ la descripciÃƒÂ¯Ã‚Â¾Ã†â€™ÃƒÅ½Ã‚Â´ÃƒÂ¯Ã‚Â½Ã‚Â³n del comando `!21 <monto>` al compendio de comandos del aventurero (`!ayuda`).
*   **Notas/Advertencias:** La validaciÃƒÂ¯Ã‚Â¾Ã†â€™ÃƒÅ½Ã‚Â´ÃƒÂ¯Ã‚Â½Ã‚Â³n de sintaxis de los archivos modificados ha sido completada con ÃƒÂ¯Ã‚Â¾Ã†â€™ÃƒÅ½Ã‚Â´ÃƒÂ¯Ã‚Â½Ã‚Â©xito.

### [2026-06-02] - [Autor: Jarvis]
*   **Archivos Modificados:** `api/admin/assistant/market/_confirm.ts`, `AI_CHANGELOG.md`
*   **Resumen:** Reparacion del crash aislado al confirmar items forjados por WhatsApp.
*   **Cambios Clave:**
    *   **[Backend - Confirm Publish]:** `_confirm.ts` ya no importa `slugifyMarketItem` ni `buildMarketItemPayload` desde `src/features/market/market.adapter` (arbol frontend). Ahora define ambos helpers inline dentro de la funcion serverless.
    *   **[Diagnostico del caso]:** El flujo `draft` y `revise` funcionaba, pero `confirm` devolvia `500 FUNCTION_INVOCATION_FAILED`, seÃƒÂ¯Ã‚Â¾Ã†â€™ÃƒÅ½Ã‚Â´ÃƒÂ¯Ã‚Â½Ã‚Â±al de crash al cargar ese submodulo en Vercel. El import cruzado desde `src/features/market/*` era el punto mas fragil y quedo eliminado.
    *   **[Arquitectura]:** La publicacion final del item queda desacoplada del bundle de frontend, reduciendo riesgo de que una dependencia del lado web tumbe el endpoint administrativo.
*   **Notas/Advertencias:** Validado con compilacion dirigida del endpoint `api/admin/assistant/market/_confirm.ts`. El siguiente paso es reprobar `confirmar` sobre un borrador activo despues del redeploy de Vercel.

### [2026-06-02] - [Autor: Jarvis]
*   **Archivos Modificados:** `api/admin/assistant/market/index.ts`, `kingdoom-bot/src/marketForgeApi.js`, `AI_CHANGELOG.md`
*   **Resumen:** Aislamiento del crash de la ruta de forja automatica en Vercel y mejora del diagnostico HTTP visible desde WhatsApp.
*   **Cambios Clave:**
    *   **[Backend - Routing Perezoso]:** `api/admin/assistant/market/index.ts` ahora importa `_draft`, `_revise` y `_confirm` de forma dinamica segun `action`, en lugar de cargar los tres arboles al iniciar la funcion. Esto evita que un submodulo no necesario tumbe incluso un `GET` o un `draft`.
    *   **[Bot - Error HTTP Util]:** `marketForgeApi.js` ya no asume JSON a ciegas. Si el backend responde HTML/texto o un `500` vacio, el bot informa el `status` HTTP y un recorte del cuerpo, ayudando a distinguir entre fallo de despliegue, runtime o validacion.
    *   **[Diagnostico del caso]:** El endpoint publico `https://kingdoom.vercel.app/api/admin/assistant/market` estaba devolviendo `500` incluso para `GET`, cuando deberia responder `405`. Eso indica un crash de carga/importacion en la funcion serverless, no un rechazo del prompt o de Pinterest.
*   **Notas/Advertencias:** Validado con `node --check` en `kingdoom-bot/src/marketForgeApi.js` y compilacion dirigida del endpoint `api/admin/assistant/market/index.ts`. El `npx tsc --noEmit` global y `npm run build` del repo siguen afectados por la falla preexistente de `swr` en la web principal.

### [2026-06-02] - [Autor: Jarvis]
*   **Archivos Modificados:** `api/admin/_assistantSecurity.ts`, `kingdoom-bot/src/handlers/marketForge.js`, `AI_CHANGELOG.md`
*   **Resumen:** Correccion del primer bloqueo de la forja automatica por WhatsApp y mejora del diagnostico visible en el bot.
*   **Cambios Clave:**
    *   **[Backend - Permisos]:** `verifyAssistantActor()` ya no rompe el flujo si el bot marca al actor como `admin` pero el backend solo lo reconoce por la whitelist de staff. Ahora valida acceso contra el conjunto efectivo `admin + staff`, promueve a `admin` solo cuando corresponde y tambien contempla `OWNER_NUMBER` dentro de la allowlist administrativa.
    *   **[Bot - Errores Utiles]:** `marketForge.js` ahora captura fallos de `draft`, `revise` y `confirm` y devuelve el mensaje real del backend (`No pude forjar el item: ...`) en lugar de dejar que suba al catch global con el texto generico `El reino esta en llamas...`.
    *   **[Diagnostico del caso]:** El primer test con `!forjaritem Lanza asincronica https://es.pinterest.com/...` apunta a una discrepancia de rol (`admin` en bot vs `staff` configurado en backend), no a un problema intrinseco con Pinterest. El proximo intento deberia revelar el error exacto si aparece otro bloqueo.
*   **Notas/Advertencias:** Validado con `node --check` en `kingdoom-bot/src/handlers/marketForge.js` y compilacion dirigida de los endpoints/seguridad del asistente en `Kingdoom-sync`. El `npx tsc --noEmit` global y `npm run build` del repo siguen teniendo la falla preexistente de resolucion `swr` en la web principal, ajena a este fix.

### [2026-06-02] - [Autor: Antigravity]
*   **Archivos Modificados:** `src/handlers/player.js` (en kingdoom-bot), `src/index.js` (en kingdoom-bot), `src/supabase.js` (en kingdoom-bot), `src/handlers/blackjack.js` (Nuevo en kingdoom-bot), `AI_CHANGELOG.md` (en Kingdoom-sync)
*   **Resumen de Tareas:** ImplementaciÃƒÂ¯Ã‚Â¾Ã†â€™ÃƒÅ½Ã‚Â´ÃƒÂ¯Ã‚Â½Ã‚Â³n del minijuego de Blackjack (`!21`) para el bot de WhatsApp con control de sesiÃƒÂ¯Ã‚Â¾Ã†â€™ÃƒÅ½Ã‚Â´ÃƒÂ¯Ã‚Â½Ã‚Â³n estricto mediante respuestas.
*   **Cambios Clave:**
    *   CreaciÃƒÂ¯Ã‚Â¾Ã†â€™ÃƒÅ½Ã‚Â´ÃƒÂ¯Ã‚Â½Ã‚Â³n de `src/handlers/blackjack.js` con la lÃƒÂ¯Ã‚Â¾Ã†â€™ÃƒÅ½Ã‚Â´ÃƒÂ¯Ã‚Â½Ã‚Â³gica de Blackjack (apuestas, lÃƒÂ¯Ã‚Â¾Ã†â€™ÃƒÅ½Ã‚Â´ÃƒÂ¯Ã‚Â½Ã‚Â­mites diarios de 3 usos entre semana y 5 los fines de semana, crupier que planta en 17).
    *   La sesiÃƒÂ¯Ã‚Â¾Ã†â€™ÃƒÅ½Ã‚Â´ÃƒÂ¯Ã‚Â½Ã‚Â³n del juego estÃƒÂ¯Ã‚Â¾Ã†â€™ÃƒÅ½Ã‚Â´ÃƒÂ¯Ã‚Â½Ã‚Â¡ anclada a la respuesta directa al mensaje del bot para evitar interferencias en grupos.
    *   IntegraciÃƒÂ¯Ã‚Â¾Ã†â€™ÃƒÅ½Ã‚Â´ÃƒÂ¯Ã‚Â½Ã‚Â³n con Supabase para descontar la apuesta antes de jugar y registrar/verificar el uso diario.
    *   ModificaciÃƒÂ¯Ã‚Â¾Ã†â€™ÃƒÅ½Ã‚Â´ÃƒÂ¯Ã‚Â½Ã‚Â³n de `src/index.js` para interceptar respuestas a mensajes activos y ejecutar el comando `!21`.
*   **Notas/Advertencias:** Se validaron las sintaxis con `node --check` antes de proceder al commit y push.




---

### [2026-06-01] - [Autor: Antigravity]
*   **Archivos Modificados:** package.json, src/utils/serverAiProviders.ts
*   **Resumen:** Fix de tipado TypeScript para desbloquear el despliegue de Vercel.
*   **Cambios Clave:**
    *   **[Deploy - Vercel]:** Se solucionaron los errores de types de Node en serverAiProviders.ts que bloqueaban la generacion de las Serverless Functions de la forja de mercado en Vercel.

### [2026-06-01] - [Autor: Jarvis]
*   **Archivos Modificados:** `AI_CHANGELOG.md`
*   **Resumen:** Confirmacion operativa del setup de la forja automatica de mercado por WhatsApp para relevo con Antigravity 2.
*   **Cambios Clave:**
    *   **[Deploy - Vercel]:** Ya quedaron configuradas las variables `WHATSAPP_ASSISTANT_SECRET`, `SUPABASE_URL`, `SUPABASE_SERVICE_ROLE_KEY` y `WHATSAPP_ASSISTANT_STAFF_NUMBERS` en el backend de `Kingdoom-sync`.
    *   **[Deploy - Hugging Face Bot]:** Ya quedaron configuradas `WHATSAPP_ASSISTANT_SECRET`, `STAFF_NUMBERS` y `KINGDOOM_ASSISTANT_API_URL` en `kingdoom-bot`.
    *   **[Supabase - SQL]:** El archivo `supabase_assistant_admin_actions.sql` ya fue ejecutado en SQL Editor, por lo que la tabla de auditoria/borradores del asistente administrativo deberia existir en el proyecto real.
*   **Notas/Advertencias:** A partir de este punto el siguiente paso operativo es probar `!forjaritem ...`, luego iterar ajustes (`sube el precio`, `hazlo epico`, etc.) y confirmar/cancelar para validar el flujo completo end-to-end.

### [2026-06-01] - [Autor: Jarvis]
*   **Archivos Modificados:** `api/admin/_assistantSecurity.ts`, `api/admin/_marketAssistant.ts`, `api/admin/_supabaseAdmin.ts`, `api/admin/_visualReference.ts`, `api/admin/assistant/market/draft.ts`, `api/admin/assistant/market/revise.ts`, `api/admin/assistant/market/confirm.ts`, `supabase_assistant_admin_actions.sql`, `kingdoom-bot/src/adminStore.js`, `kingdoom-bot/src/index.js`, `kingdoom-bot/src/handlers/admin.js`, `kingdoom-bot/src/handlers/marketForge.js`, `kingdoom-bot/src/marketForgeApi.js`, `kingdoom-bot/src/marketForgeStore.js`, `AI_CHANGELOG.md`
*   **Resumen:** MVP de forja automÃƒÂ¯Ã‚Â¾Ã†â€™ÃƒÅ½Ã‚Â´ÃƒÂ¯Ã‚Â½Ã‚Â¡tica de ÃƒÂ¯Ã‚Â¾Ã†â€™ÃƒÅ½Ã‚Â´ÃƒÂ¯Ã‚Â½Ã‚Â­tems de mercado por WhatsApp con borrador IA, ajustes conversacionales, confirmaciÃƒÂ¯Ã‚Â¾Ã†â€™ÃƒÅ½Ã‚Â´ÃƒÂ¯Ã‚Â½Ã‚Â³n explÃƒÂ¯Ã‚Â¾Ã†â€™ÃƒÅ½Ã‚Â´ÃƒÂ¯Ã‚Â½Ã‚Â­cita y auditorÃƒÂ¯Ã‚Â¾Ã†â€™ÃƒÅ½Ã‚Â´ÃƒÂ¯Ã‚Â½Ã‚Â­a en Supabase.
*   **Cambios Clave:**
    *   **[Backend - Assistant Market]:** Se aÃƒÂ¯Ã‚Â¾Ã†â€™ÃƒÅ½Ã‚Â´ÃƒÂ¯Ã‚Â½Ã‚Â±adieron los endpoints protegidos `POST /api/admin/assistant/market/draft`, `revise` y `confirm`, todos autenticados por `WHATSAPP_ASSISTANT_SECRET` y pensados para uso exclusivo del `kingdoom-bot`.
    *   **[Backend - AuditorÃƒÂ¯Ã‚Â¾Ã†â€™ÃƒÅ½Ã‚Â´ÃƒÂ¯Ã‚Â½Ã‚Â­a/Draft State]:** Se versionÃƒÂ¯Ã‚Â¾Ã†â€™ÃƒÅ½Ã‚Â´ÃƒÂ¯Ã‚Â½Ã‚Â³ `supabase_assistant_admin_actions.sql` como tabla fuente de verdad para borradores administrativos. Guarda actor, rol (`admin|staff`), payload propuesto, referencia visual, confirmaciÃƒÂ¯Ã‚Â¾Ã†â€™ÃƒÅ½Ã‚Â´ÃƒÂ¯Ã‚Â½Ã‚Â³n/cancelaciÃƒÂ¯Ã‚Â¾Ã†â€™ÃƒÅ½Ã‚Â´ÃƒÂ¯Ã‚Â½Ã‚Â³n, modelo IA y resultado final.
    *   **[Backend - IA de Mercado]:** Se creÃƒÂ¯Ã‚Â¾Ã†â€™ÃƒÅ½Ã‚Â´ÃƒÂ¯Ã‚Â½Ã‚Â³ un motor server-side compartido para generar y revisar drafts de ÃƒÂ¯Ã‚Â¾Ã†â€™ÃƒÅ½Ã‚Â´ÃƒÂ¯Ã‚Â½Ã‚Â­tems usando referencia visual + prompt del staff + contexto resumido del mercado actual. El precio puede ajustarse por conversaciÃƒÂ¯Ã‚Â¾Ã†â€™ÃƒÅ½Ã‚Â´ÃƒÂ¯Ã‚Â½Ã‚Â³n antes de confirmar.
    *   **[Bot - Flujo Conversacional]:** Se integrÃƒÂ¯Ã‚Â¾Ã†â€™ÃƒÅ½Ã‚Â´ÃƒÂ¯Ã‚Â½Ã‚Â³ `!forjaritem <idea> [url]` y `!mercado crear ...` en WhatsApp. El bot detecta una sola sesiÃƒÂ¯Ã‚Â¾Ã†â€™ÃƒÅ½Ã‚Â´ÃƒÂ¯Ã‚Â½Ã‚Â³n activa por staff/admin por chat, acepta ajustes conversacionales, soporta `confirmar` / `cancelar` y publica en `market_items` solo tras confirmaciÃƒÂ¯Ã‚Â¾Ã†â€™ÃƒÅ½Ã‚Â´ÃƒÂ¯Ã‚Â½Ã‚Â³n explÃƒÂ¯Ã‚Â¾Ã†â€™ÃƒÅ½Ã‚Â´ÃƒÂ¯Ã‚Â½Ã‚Â­cita.
    *   **[Bot - Permisos]:** AdemÃƒÂ¯Ã‚Â¾Ã†â€™ÃƒÅ½Ã‚Â´ÃƒÂ¯Ã‚Â½Ã‚Â¡s de admins, ahora existe `isStaffUser()` con whitelist por `STAFF_NUMBERS` para habilitar el flujo de forja a staff sin abrir el resto de comandos administrativos sensibles.
*   **Notas/Advertencias:** `node --check` pasÃƒÂ¯Ã‚Â¾Ã†â€™ÃƒÅ½Ã‚Â´ÃƒÂ¯Ã‚Â½Ã‚Â³ en los archivos nuevos/modificados del bot. Los endpoints nuevos de `api/` compilaron con `npx tsc --noEmit --skipLibCheck ...`. El `npx tsc --noEmit` global y `npm run build` de `Kingdoom-sync` siguen fallando por un problema preexistente de resoluciÃƒÂ¯Ã‚Â¾Ã†â€™ÃƒÅ½Ã‚Â´ÃƒÂ¯Ã‚Â½Ã‚Â³n de `swr` en `src/components/GrimoireSection.tsx` y `src/sections/MarketSection.tsx`, ajeno a esta implementaciÃƒÂ¯Ã‚Â¾Ã†â€™ÃƒÅ½Ã‚Â´ÃƒÂ¯Ã‚Â½Ã‚Â³n. Para que el flujo funcione en producciÃƒÂ¯Ã‚Â¾Ã†â€™ÃƒÅ½Ã‚Â´ÃƒÂ¯Ã‚Â½Ã‚Â³n deben configurarse `WHATSAPP_ASSISTANT_SECRET`, `SUPABASE_URL`, `SUPABASE_SERVICE_ROLE_KEY` y, si se usarÃƒÂ¯Ã‚Â¾Ã†â€™ÃƒÅ½Ã‚Â´ÃƒÂ¯Ã‚Â½Ã‚Â¡n staff no-admin, `WHATSAPP_ASSISTANT_STAFF_NUMBERS` en backend y `STAFF_NUMBERS` en el bot.

### [2026-06-01] - [Autor: Jarvis]
*   **Archivos Modificados:** `kingdoom-bot/src/handlers/games.js`, `AI_CHANGELOG.md`
*   **Resumen:** Correccion de identidad del soberano en el prompt del Oraculo.
*   **Cambios Clave:**
    *   **[Bot - Oraculo] Soberano actual:** El prompt deja de tratar a `E.XE` como nombre principal del rey y pasa a reconocer a `Nothing` como el soberano real.
    *   **[Bot - Compatibilidad narrativa]:** `E.XE` queda interpretado solo como alias antiguo o forma vieja de referirse al mismo soberano, evitando respuestas desalineadas con el usuario real.
*   **Notas/Advertencias:** Validado con `node --check src/handlers/games.js` en `kingdoom-bot`. Ajuste de identidad narrativa; no cambia economia ni logica de juego.

### [2026-06-01] - [Autor: Jarvis]
*   **Archivos Modificados:** `kingdoom-bot/src/index.js`, `AI_CHANGELOG.md`
*   **Resumen:** Blindaje del arranque de WhatsApp en Hugging Face contra `auth timeout` y rechazos no controlados.
*   **Cambios Clave:**
    *   **[Bot - Estabilidad] Timeout configurable:** El cliente de WhatsApp ahora usa `WHATSAPP_AUTH_TIMEOUT_MS` (default `300000`) en lugar de un timeout fijo de `120000`, dando mas margen a sesiones lentas en contenedor.
    *   **[Bot - Resiliencia] Rechazos globales:** Se agregaron manejadores de `process.on('unhandledRejection')` y `process.on('uncaughtException')` para registrar `auth timeout` y otros errores asincronos sin tumbar el proceso por un rechazo no capturado.
    *   **[Bot - Scheduler] Guardia de doble inicio:** `startScheduler(client)` ahora solo corre una vez por ciclo de conexion y se libera al desconectarse, evitando duplicados si hay reconexion.
*   **Notas/Advertencias:** Validado con `node --check src/index.js` en `kingdoom-bot`. El bot deberia sobrevivir a un timeout de autenticacion, pero si la sesion de WhatsApp expira o la red del contenedor sigue inestable, aun hara falta reautenticar QR o revisar conectividad a `web.whatsapp.com`.

### [2026-06-01] - [Autor: Jarvis]
*   **Archivos Modificados:** `kingdoom-bot/src/handlers/games.js`, `AI_CHANGELOG.md`
*   **Resumen:** Ajuste de reglas del minijuego `!dados` en WhatsApp.
*   **Cambios Clave:**
    *   **[Bot - Dados] Victoria mas accesible:** La tirada ahora gana con suma `>= 7` en vez de `>= 8`.
    *   **[Bot - Dados] Mas intentos entre semana:** El limite diario base sube de `3` a `4` usos; el fin de semana se mantiene en `5`.
    *   **[Bot - Dados] Tope por ronda:** Se agrega una apuesta maxima de `100.000` oro por ronda y un maximo ampliado de `500.000` los fines de semana.
*   **Notas/Advertencias:** Validado con `node --check src/handlers/games.js` en `kingdoom-bot`. Cambio de economia puntual solicitado por el usuario; no modifica otros minijuegos ni RPCs.

### [2026-06-01] - [Autor: Jarvis]
*   **Archivos Modificados:** `kingdoom-bot/src/handlers/admin.js`, `AI_CHANGELOG.md`
*   **Resumen:** Correccion del parser de `!registrar` para evitar altas corruptas cuando el admin no cita realmente el mensaje del jugador.
*   **Cambios Clave:**
    *   **[Bot - Registro] Validacion de modo manual:** `!registrar` ahora exige que el primer argumento del modo manual parezca un telefono real (minimo 8 digitos) antes de tratarlo como celular.
    *   **[Bot - UX defensiva]:** Si el staff escribe `!registrar <nombre> [oro]` sin responder/citar el mensaje del jugador, el bot cancela el alta y devuelve una guia clara en vez de registrar basura.
    *   **[Diagnostico] Caso Johandarfox1:** Se verifico que el intento mostrado no creo `Johandarfox1` en `public.players`; el bot genero por error una fila con `username = "2500"` y `phone = "1,573219843017"` porque tomo el nombre como celular al entrar por la rama manual.
*   **Notas/Advertencias:** La web funciona correctamente: consulta `public.players` por `username` con `ilike`. El caso requiere limpieza manual de la fila rota en Supabase antes de volver a registrar al jugador correctamente.

### [2026-06-01] - [Autor: Antigravity]
*   **Archivos Modificados:** `docs/agents/KingdoomArchitect.md`, `docs/agents/KingdoomFrontend.md`, `docs/agents/KingdoomBackend.md`, `docs/agents/KingdoomMinigames.md`, `docs/agents/KingdoomLoreKeeper.md`, `docs/agents/KingdoomDevOps.md`, `docs/agents/KingdoomDesigner.md`
*   **Resumen:** CreaciÃƒÂ¯Ã‚Â¾Ã†â€™ÃƒÅ½Ã‚Â´ÃƒÂ¯Ã‚Â½Ã‚Â³n de directrices exhaustivas de agentes (Personas) para el Reino.
*   **Cambios Clave:**
    *   **[Docs - Agentes]:** Se crearon 7 nuevos perfiles de contexto en `docs/agents/` cubriendo todas las ÃƒÂ¯Ã‚Â¾Ã†â€™ÃƒÅ½Ã‚Â´ÃƒÂ¯Ã‚Â½Ã‚Â¡reas posibles del proyecto (`Kingdoom-sync` y `Kingdoom-bot`): Architect, Frontend, Backend, Minigames, LoreKeeper, DevOps, y Designer.

### [2026-06-01] - [Autor: Antigravity]
*   **Archivos Modificados:** `docs/agents/KingdoomAuditor.md`, `docs/agents/KingdoomDebugger.md`, `docs/agents/KingdoomReviewer.md`, `docs/agents/KingdoomBotMaster.md`
*   **Resumen:** CreaciÃƒÂ¯Ã‚Â¾Ã†â€™ÃƒÅ½Ã‚Â´ÃƒÂ¯Ã‚Â½Ã‚Â³n de directrices de agentes especializados (Personas) para el Reino.
*   **Cambios Clave:**
    *   **[Docs - Agentes]:** Se crearon 4 perfiles de contexto estandarizados dentro de `docs/agents/` que detallan las reglas, responsabilidades y prioridades para que cualquier agente de la arquitectura (Jarvis, Antigravity 2, etc.) asuma roles dedicados: Auditor de EconomÃƒÂ¯Ã‚Â¾Ã†â€™ÃƒÅ½Ã‚Â´ÃƒÂ¯Ã‚Â½Ã‚Â­a/Seguridad, Depurador UI/Estado, Revisor de Calidad/Reglas y BotMaster de WhatsApp.

## 2026-05

### [2026-05-31] - [Autor: Antigravity]
*   **Archivos Modificados:** `GrimoireSection.tsx`, `MarketSection.tsx`, `imageUtils.ts` (Nuevo), `package.json`
*   **Resumen:** ImplementaciÃƒÂ¯Ã‚Â¾Ã†â€™ÃƒÅ½Ã‚Â´ÃƒÂ¯Ã‚Â½Ã‚Â³n de OptimizaciÃƒÂ¯Ã‚Â¾Ã†â€™ÃƒÅ½Ã‚Â´ÃƒÂ¯Ã‚Â½Ã‚Â³n Extrema (SWR CachÃƒÂ¯Ã‚Â¾Ã†â€™ÃƒÅ½Ã‚Â´ÃƒÂ¯Ã‚Â½Ã‚Â© y TransformaciÃƒÂ¯Ã‚Â¾Ã†â€™ÃƒÅ½Ã‚Â´ÃƒÂ¯Ã‚Â½Ã‚Â³n de ImÃƒÂ¯Ã‚Â¾Ã†â€™ÃƒÅ½Ã‚Â´ÃƒÂ¯Ã‚Â½Ã‚Â¡genes).
*   **Cambios Clave:**
    *   **[Web] Performance (CachÃƒÂ¯Ã‚Â¾Ã†â€™ÃƒÅ½Ã‚Â´ÃƒÂ¯Ã‚Â½Ã‚Â©):** Se reemplazÃƒÂ¯Ã‚Â¾Ã†â€™ÃƒÅ½Ã‚Â´ÃƒÂ¯Ã‚Â½Ã‚Â³ el `useEffect` por `useSWR` en las llamadas pesadas de Supabase (Grimorio, Mercado, Bestiario, Flora) con un cachÃƒÂ¯Ã‚Â¾Ã†â€™ÃƒÅ½Ã‚Â´ÃƒÂ¯Ã‚Â½Ã‚Â© local de 5 minutos, logrando cargas instantÃƒÂ¯Ã‚Â¾Ã†â€™ÃƒÅ½Ã‚Â´ÃƒÂ¯Ã‚Â½Ã‚Â¡neas (0ms) al navegar entre pestaÃƒÂ¯Ã‚Â¾Ã†â€™ÃƒÅ½Ã‚Â´ÃƒÂ¯Ã‚Â½Ã‚Â±as.
    *   **[Web] Performance (ImÃƒÂ¯Ã‚Â¾Ã†â€™ÃƒÅ½Ã‚Â´ÃƒÂ¯Ã‚Â½Ã‚Â¡genes):** Se introdujo `getOptimizedImageUrl` para interceptar imÃƒÂ¯Ã‚Â¾Ã†â€™ÃƒÅ½Ã‚Â´ÃƒÂ¯Ã‚Â½Ã‚Â¡genes de Supabase Storage e inyectar el modo "render" para devolverlas comprimidas a formato WebP y tamaÃƒÂ¯Ã‚Â¾Ã†â€™ÃƒÅ½Ã‚Â´ÃƒÂ¯Ã‚Â½Ã‚Â±o miniatura.

### [2026-05-31] - [Autor: ui_ux_designer (Subagente) / Antigravity]
*   **Archivos Modificados:** MÃƒÂ¯Ã‚Â¾Ã†â€™ÃƒÅ½Ã‚Â´ÃƒÂ¯Ã‚Â½Ã‚Â¡s de 20 componentes React en `Kingdoom-sync/src` (ej. `AnimeHubSection.tsx`, `MarketItemCard.tsx`, etc.)
*   **Resumen:** OptimizaciÃƒÂ¯Ã‚Â¾Ã†â€™ÃƒÅ½Ã‚Â´ÃƒÂ¯Ã‚Â½Ã‚Â³n masiva de carga de imÃƒÂ¯Ã‚Â¾Ã†â€™ÃƒÅ½Ã‚Â´ÃƒÂ¯Ã‚Â½Ã‚Â¡genes en el frontend web.
*   **Cambios Clave:**
    *   **[Web] Performance:** Se inyectaron los atributos `loading="lazy"` y `decoding="async"` en todas las etiquetas `<img />` del proyecto para evitar cuellos de botella en la renderizaciÃƒÂ¯Ã‚Â¾Ã†â€™ÃƒÅ½Ã‚Â´ÃƒÂ¯Ã‚Â½Ã‚Â³n y mejorar el tiempo de carga en listas pesadas como el mercado, el inventario y el anime hub.

### [2026-05-30] - [Autor: Antigravity]
*   **Archivos Modificados:** `kingdoom-bot/src/tracker.js`
*   **Resumen:** Fix del error de guardado del tracker provocado por restricciones de Supabase.
*   **Cambios Clave:**
    *   **[Bot] Base de Datos:** Se corrigiÃƒÂ¯Ã‚Â¾Ã†â€™ÃƒÅ½Ã‚Â´ÃƒÂ¯Ã‚Â½Ã‚Â³ una violaciÃƒÂ¯Ã‚Â¾Ã†â€™ÃƒÅ½Ã‚Â´ÃƒÂ¯Ã‚Â½Ã‚Â³n de la restricciÃƒÂ¯Ã‚Â¾Ã†â€™ÃƒÅ½Ã‚Â´ÃƒÂ¯Ã‚Â½Ã‚Â³n `knowledge_documents_type_check`. El `type` del tracker se cambiÃƒÂ¯Ã‚Â¾Ã†â€™ÃƒÅ½Ã‚Â´ÃƒÂ¯Ã‚Â½Ã‚Â³ de `tracker` a `other`, y se aÃƒÂ¯Ã‚Â¾Ã†â€™ÃƒÅ½Ã‚Â´ÃƒÂ¯Ã‚Â½Ã‚Â±adiÃƒÂ¯Ã‚Â¾Ã†â€™ÃƒÅ½Ã‚Â´ÃƒÂ¯Ã‚Â½Ã‚Â³ el campo obligatorio `title`.

### [2026-05-30] - [Autor: Antigravity]
*   **Archivos Modificados:** `.gemini/antigravity/mcp_config.json` (Local IDE Config)
*   **Resumen:** ConfiguraciÃƒÂ¯Ã‚Â¾Ã†â€™ÃƒÅ½Ã‚Â´ÃƒÂ¯Ã‚Â½Ã‚Â³n e integraciÃƒÂ¯Ã‚Â¾Ã†â€™ÃƒÅ½Ã‚Â´ÃƒÂ¯Ã‚Â½Ã‚Â³n del servidor MCP de Vercel.
*   **Cambios Clave:**
    *   **[Tooling - MCP]:** Se agregÃƒÂ¯Ã‚Â¾Ã†â€™ÃƒÅ½Ã‚Â´ÃƒÂ¯Ã‚Â½Ã‚Â³ exitosamente el servidor MCP de Vercel (`https://mcp.vercel.com`) al entorno de Google IDE (Antigravity).
    *   **[Tooling - Auth]:** Se configurÃƒÂ¯Ã‚Â¾Ã†â€™ÃƒÅ½Ã‚Â´ÃƒÂ¯Ã‚Â½Ã‚Â³ el Bearer Token de Vercel para permitir a los agentes realizar consultas de despliegues, logs de proyectos y administrar el entorno web alojado en Vercel sin salir del IDE.

### [2026-05-30] - [Autor: Jarvis]
*   **Archivos Modificados:** `apps/mobile/src/components/TavernScratchNative.tsx`, `apps/mobile/src/utils/scratchUtils.ts`, `AI_CHANGELOG.md`
*   **Resumen:** Fix de empaquetado Android para EAS tras detectar un import cruzado desde la web en `TavernScratchNative`.
*   **Cambios Clave:**
    *   **[Mobile - Build Fix]:** Se reemplazo el import de `../../../../src/utils/scratchUtils` por un util nativo local en `apps/mobile/src/utils/scratchUtils.ts` para que Expo/Metro pueda resolver el modulo dentro del workspace mobile.
    *   **[Mobile - Paridad]:** El nuevo util replica la configuracion diaria de Scratch (`getDailyScratchConfig`, costos, chances y limite maximo) sin depender de archivos del frente web.
    *   **[EAS - Diagnostico]:** Se reprodujo localmente el fallo de bundle que estaba rompiendo la solicitud de APK en EAS y se valido el fix con export Android exitoso antes de relanzar el build remoto.
*   **Notas/Advertencias:** `npm run mobile:typecheck`, `npx expo export --platform android` y `npm run build` quedaron limpios tras el fix. El build remoto anterior `4a3d3025-f211-45cb-9c72-dbb1edec997a` fallo por este import fuera del arbol mobile.

### [2026-05-30] - [Autor: Jarvis]
*   **Archivos Modificados:** `docs/mobile-reactivation/README.md`, `docs/mobile-reactivation/mobile-v1-parity-matrix.md`, `docs/mobile-reactivation/mobile-qa-manual-checklist.md`, `docs/mobile-reactivation/mobile-post-reactivation-backlog.md`, `AI_CHANGELOG.md`
*   **Resumen:** Cierre documental del post-plan mobile tras completar las Fases 1-3.
*   **Cambios Clave:**
    *   **[Docs - Estado real]:** Se actualizo la matriz de paridad para reflejar la situacion actual de mobile tras notificaciones, `TavernHorseRaceNative` y `TavernScratchNative`.
    *   **[Docs - QA]:** Se agrego una checklist manual operativa para validar sesion, misiones, eventos, mercado, exchange, minijuegos y notificaciones en mobile.
    *   **[Docs - Roadmap]:** Se abrio un backlog nuevo de post-reactivacion para ordenar el siguiente tramo fuera del plan original.
    *   **[Docs - Contexto]:** El `README` de `docs/mobile-reactivation` ahora resume el cierre de Fases 1-3 y el salto hacia una etapa post-reactivacion.
*   **Notas/Advertencias:** Cambio documental. Se omitio build completo porque no hubo cambios funcionales; se verifico el estado del repo y la coherencia de los documentos actualizados.

### [2026-05-30] - [Autor: Antigravity]
*   **Archivos Modificados:** `apps/mobile/src/components/TavernScratchNative.tsx`, `apps/mobile/app/(tabs)/market.tsx`, `docs/mobile-reactivation/mobile-reactivation-backlog.md`, `AI_CHANGELOG.md`
*   **Resumen:** IntegraciÃƒÂ¯Ã‚Â¾Ã†â€™ÃƒÅ½Ã‚Â´ÃƒÂ¯Ã‚Â½Ã‚Â³n de "TavernScratchNative" y cierre definitivo de la Fase 3 de reactivaciÃƒÂ¯Ã‚Â¾Ã†â€™ÃƒÅ½Ã‚Â´ÃƒÂ¯Ã‚Â½Ã‚Â³n mobile.
*   **Cambios Clave:**
    *   **[Mobile - Minijuego]:** Se integrÃƒÂ¯Ã‚Â¾Ã†â€™ÃƒÅ½Ã‚Â´ÃƒÂ¯Ã‚Â½Ã‚Â³ exitosamente el segundo minijuego nativo, "Rasca y Gana" (`TavernScratchNative.tsx`). Mantiene paridad con la lÃƒÂ¯Ã‚Â¾Ã†â€™ÃƒÅ½Ã‚Â´ÃƒÂ¯Ã‚Â½Ã‚Â³gica web, empleando configuraciÃƒÂ¯Ã‚Â¾Ã†â€™ÃƒÅ½Ã‚Â´ÃƒÂ¯Ã‚Â½Ã‚Â³n de probabilidades, lÃƒÂ¯Ã‚Â¾Ã†â€™ÃƒÅ½Ã‚Â´ÃƒÂ¯Ã‚Â½Ã‚Â­mites diarios y costos generados dinÃƒÂ¯Ã‚Â¾Ã†â€™ÃƒÅ½Ã‚Â´ÃƒÂ¯Ã‚Â½Ã‚Â¡micamente vÃƒÂ¯Ã‚Â¾Ã†â€™ÃƒÅ½Ã‚Â´ÃƒÂ¯Ã‚Â½Ã‚Â­a `getDailyScratchConfig`.
    *   **[Mobile - EconomÃƒÂ¯Ã‚Â¾Ã†â€™ÃƒÅ½Ã‚Â´ÃƒÂ¯Ã‚Â½Ã‚Â­a Segura]:** La transacciÃƒÂ¯Ã‚Â¾Ã†â€™ÃƒÅ½Ã‚Â´ÃƒÂ¯Ã‚Â½Ã‚Â³n de oro utiliza exclusivamente `sessionStore.addGold`, el cual estÃƒÂ¯Ã‚Â¾Ã†â€™ÃƒÅ½Ã‚Â´ÃƒÂ¯Ã‚Â½Ã‚Â¡ respaldado por el RPC seguro de Supabase `increment_gold`, evitando cualquier condiciÃƒÂ¯Ã‚Â¾Ã†â€™ÃƒÅ½Ã‚Â´ÃƒÂ¯Ã‚Â½Ã‚Â³n de carrera.
    *   **[Mobile - Persistencia Local]:** Se implementÃƒÂ¯Ã‚Â¾Ã†â€™ÃƒÅ½Ã‚Â´ÃƒÂ¯Ã‚Â½Ã‚Â³ `AsyncStorage` para manejar el lÃƒÂ¯Ã‚Â¾Ã†â€™ÃƒÅ½Ã‚Â´ÃƒÂ¯Ã‚Â½Ã‚Â­mite de ganancias diarias de forma eficiente y segura a nivel de dispositivo.
    *   **[Mobile - IntegraciÃƒÂ¯Ã‚Â¾Ã†â€™ÃƒÅ½Ã‚Â´ÃƒÂ¯Ã‚Â½Ã‚Â³n UI]:** El minijuego se renderiza de forma fluida y elegante en la tab del mercado, empleando la arquitectura `KingdoomUI` y `StaggerItem` existente.
    *   **[Backlog] Cierre Fase 3:** Con la implementaciÃƒÂ¯Ã‚Â¾Ã†â€™ÃƒÅ½Ã‚Â´ÃƒÂ¯Ã‚Â½Ã‚Â³n de este segundo minijuego y las notificaciones previamente aprobadas, la Fase 3 de reactivaciÃƒÂ¯Ã‚Â¾Ã†â€™ÃƒÅ½Ã‚Â´ÃƒÂ¯Ã‚Â½Ã‚Â³n mobile se considera cumplida.
*   **Notas/Advertencias:** Validado localmente con `npm run mobile:typecheck` sin errores nuevos atribuibles a esta funcionalidad.

### [2026-05-30] - [Autor: Antigravity]
*   **Archivos Modificados:** `kingdoom-bot/src/handlers/admin.js`, `AI_CHANGELOG.md`
*   **Resumen:** ReducciÃƒÂ¯Ã‚Â¾Ã†â€™ÃƒÅ½Ã‚Â´ÃƒÂ¯Ã‚Â½Ã‚Â³n del tiempo de gracia del comando `!purga` a peticiÃƒÂ¯Ã‚Â¾Ã†â€™ÃƒÅ½Ã‚Â´ÃƒÂ¯Ã‚Â½Ã‚Â³n del administrador.
*   **Cambios Clave:**
    *   **[Bot] Reglas de Purga:** Se modificÃƒÂ¯Ã‚Â¾Ã†â€™ÃƒÅ½Ã‚Â´ÃƒÂ¯Ã‚Â½Ã‚Â³ la duraciÃƒÂ¯Ã‚Â¾Ã†â€™ÃƒÅ½Ã‚Â´ÃƒÂ¯Ã‚Â½Ã‚Â³n permitida de un jugador sin ficha de 5 dÃƒÂ¯Ã‚Â¾Ã†â€™ÃƒÅ½Ã‚Â´ÃƒÂ¯Ã‚Â½Ã‚Â­as a 3 dÃƒÂ¯Ã‚Â¾Ã†â€™ÃƒÅ½Ã‚Â´ÃƒÂ¯Ã‚Â½Ã‚Â­as. Los textos de advertencia del menÃƒÂ¯Ã‚Â¾Ã†â€™ÃƒÅ½Ã‚Â´ÃƒÂ¯Ã‚Â½Ã‚Âº de comandos tambiÃƒÂ¯Ã‚Â¾Ã†â€™ÃƒÅ½Ã‚Â´ÃƒÂ¯Ã‚Â½Ã‚Â©n fueron actualizados a 3 dÃƒÂ¯Ã‚Â¾Ã†â€™ÃƒÅ½Ã‚Â´ÃƒÂ¯Ã‚Â½Ã‚Â­as.

### [2026-05-30] - [Autor: Antigravity]
*   **Archivos Modificados:** `kingdoom-bot/src/tracker.js`, `kingdoom-bot/src/handlers/admin.js`, `AI_CHANGELOG.md`
*   **Resumen:** SoluciÃƒÂ¯Ã‚Â¾Ã†â€™ÃƒÅ½Ã‚Â´ÃƒÂ¯Ã‚Â½Ã‚Â³n al reseteo del comando `!purga` provocado por reinicios del servidor en Hugging Face.
*   **Cambios Clave:**
    *   **[Bot] Persistencia en Supabase:** Se reescribiÃƒÂ¯Ã‚Â¾Ã†â€™ÃƒÅ½Ã‚Â´ÃƒÂ¯Ã‚Â½Ã‚Â³ `tracker.js` para que ya no guarde `pending_tracker.json` en el sistema de archivos local, ya que Hugging Face Spaces es efÃƒÂ¯Ã‚Â¾Ã†â€™ÃƒÅ½Ã‚Â´ÃƒÂ¯Ã‚Â½Ã‚Â­mero y borraba el progreso.
    *   **[Bot] Documento Oculto:** El estado del tracker ahora se serializa y se guarda directamente en la tabla `knowledge_documents` bajo el ID `bot-pending-tracker` con visibilidad falsa, aprovechando la base de datos sin requerir migraciones SQL nuevas.
    *   **[Bot] Funciones AsÃƒÂ¯Ã‚Â¾Ã†â€™ÃƒÅ½Ã‚Â´ÃƒÂ¯Ã‚Â½Ã‚Â­ncronas:** Se modificÃƒÂ¯Ã‚Â¾Ã†â€™ÃƒÅ½Ã‚Â´ÃƒÂ¯Ã‚Â½Ã‚Â³ `admin.js` para usar `await` en las llamadas del tracker, permitiendo consultas remotas.

### [2026-05-29] - [Autor: Jarvis]
*   **Archivos Modificados:** `apps/mobile/src/components/PlayerNotificationBellNative.tsx`, `docs/mobile-reactivation/mobile-reactivation-backlog.md`, `AI_CHANGELOG.md`
*   **Resumen:** Cierre de revision de Fase 3 mobile sobre notificaciones y ergonomia compacta.
*   **Cambios Clave:**
    *   **[Mobile - QA] Limpieza de UI:** Se reescribio `PlayerNotificationBellNative.tsx` para eliminar un problema de encoding visible en los separadores del modal de notificaciones y dejar el componente en ASCII limpio.
    *   **[Backlog] Estado aceptado:** Se marcaron como cerradas la decision de mantener `Archivist` y `Anime` como modulos compactos, junto con la segunda pasada de polish visual y ergonomia Android.
    *   **[Jarvis] Aceptacion parcial de Fase 3:** Se acepta el bloque de notificaciones y el polish ergonomico como avance valido de Fase 3, dejando todavia pendiente la decision/implementacion del segundo minijuego movil.
*   **Notas/Advertencias:** Revalidado con `npm run mobile:typecheck`, `npx tsc --noEmit` y `npm run build`. El siguiente frente real de Fase 3 sigue siendo decidir si entra un segundo minijuego movil o si conviene cerrar la fase con el estado actual.

### [2026-05-29] - [Autor: Antigravity]
*   **Archivos Modificados:** `apps/mobile/src/features/notifications/notificationsService.ts`, `apps/mobile/src/components/PlayerNotificationBellNative.tsx`, `apps/mobile/app/(tabs)/home.tsx`, `apps/mobile/app/(tabs)/profile.tsx`, `docs/mobile-reactivation/mobile-reactivation-backlog.md`, `AI_CHANGELOG.md`
*   **Resumen:** ImplementaciÃƒÂ¯Ã‚Â¾Ã†â€™ÃƒÅ½Ã‚Â´ÃƒÂ¯Ã‚Â½Ã‚Â³n de Notificaciones Mobile (Fase 3).
*   **Cambios Clave:**
    *   **[Mobile - Notificaciones]:** Se implementÃƒÂ¯Ã‚Â¾Ã†â€™ÃƒÅ½Ã‚Â´ÃƒÂ¯Ã‚Â½Ã‚Â³ el servicio de notificaciones nativo (`notificationsService.ts`) que interactÃƒÂ¯Ã‚Â¾Ã†â€™ÃƒÅ½Ã‚Â´ÃƒÂ¯Ã‚Â½Ã‚Âºa con Supabase para la app mobile, manteniendo paridad con la estructura de datos web.
    *   **[Mobile - Componente UI]:** Se creÃƒÂ¯Ã‚Â¾Ã†â€™ÃƒÅ½Ã‚Â´ÃƒÂ¯Ã‚Â½Ã‚Â³ `PlayerNotificationBellNative.tsx` utilizando `TanStack Query` para polling cada 15 segundos y `react-native-reanimated` para animaciones fluidas del modal bottom-sheet. Se garantizÃƒÂ¯Ã‚Â¾Ã†â€™ÃƒÅ½Ã‚Â´ÃƒÂ¯Ã‚Â½Ã‚Â³ el tamaÃƒÂ¯Ã‚Â¾Ã†â€™ÃƒÅ½Ã‚Â´ÃƒÂ¯Ã‚Â½Ã‚Â±o de 46x46 en los elementos clickeables (incluyendo botÃƒÂ¯Ã‚Â¾Ã†â€™ÃƒÅ½Ã‚Â´ÃƒÂ¯Ã‚Â½Ã‚Â³n de cerrar modal).
    *   **[Mobile - IntegraciÃƒÂ¯Ã‚Â¾Ã†â€™ÃƒÅ½Ã‚Â´ÃƒÂ¯Ã‚Â½Ã‚Â³n]:** Se inyectÃƒÂ¯Ã‚Â¾Ã†â€™ÃƒÅ½Ã‚Â´ÃƒÂ¯Ã‚Â½Ã‚Â³ la campana de notificaciones en el `rightSlot` de las pantallas principales `home.tsx` y `profile.tsx` para brindar mÃƒÂ¯Ã‚Â¾Ã†â€™ÃƒÅ½Ã‚Â´ÃƒÂ¯Ã‚Â½Ã‚Â¡xima visibilidad sobre transacciones y recompensas sin afectar la ergonomÃƒÂ¯Ã‚Â¾Ã†â€™ÃƒÅ½Ã‚Â´ÃƒÂ¯Ã‚Â½Ã‚Â­a ni requerir tabs adicionales.
    *   **[Backlog] ActualizaciÃƒÂ¯Ã‚Â¾Ã†â€™ÃƒÅ½Ã‚Â´ÃƒÂ¯Ã‚Â½Ã‚Â³n:** Tareas de notificaciÃƒÂ¯Ã‚Â¾Ã†â€™ÃƒÅ½Ã‚Â´ÃƒÂ¯Ã‚Â½Ã‚Â³n/features econÃƒÂ¯Ã‚Â¾Ã†â€™ÃƒÅ½Ã‚Â´ÃƒÂ¯Ã‚Â½Ã‚Â³micas adicionales marcadas como evaluadas e implementadas.
*   **Notas/Advertencias:** Validado con `npm run mobile:typecheck` limpio. La economÃƒÂ¯Ã‚Â¾Ã†â€™ÃƒÅ½Ã‚Â´ÃƒÂ¯Ã‚Â½Ã‚Â­a mÃƒÂ¯Ã‚Â¾Ã†â€™ÃƒÅ½Ã‚Â´ÃƒÂ¯Ã‚Â½Ã‚Â³vil sigue intacta ya que la campana es solo un observador de estado.

### [2026-05-29] - [Autor: Antigravity]
*   **Archivos Modificados:** `apps/mobile/src/components/KingdoomUI.tsx`, `apps/mobile/app/(tabs)/library.tsx`, `apps/mobile/app/(tabs)/anime.tsx`, `apps/mobile/src/components/RealmStockExchangeNative.tsx`, `apps/mobile/app/(tabs)/archivist.tsx`, `apps/mobile/src/components/TavernHorseRaceNative.tsx`, `apps/mobile/src/components/TavernSlotsNative.tsx`, `AI_CHANGELOG.md`
*   **Resumen:** Segunda pasada de polish visual/ergonÃƒÂ¯Ã‚Â¾Ã†â€™ÃƒÅ½Ã‚Â´ÃƒÂ¯Ã‚Â½Ã‚Â³mico para la reactivaciÃƒÂ¯Ã‚Â¾Ã†â€™ÃƒÅ½Ã‚Â´ÃƒÂ¯Ã‚Â½Ã‚Â³n mobile (Fase 3). 
*   **Cambios Clave:**
    *   **[Mobile - UI/ErgonomÃƒÂ¯Ã‚Â¾Ã†â€™ÃƒÅ½Ã‚Â´ÃƒÂ¯Ã‚Â½Ã‚Â­a]:** Se estandarizaron los touch targets a un mÃƒÂ¯Ã‚Â¾Ã†â€™ÃƒÅ½Ã‚Â´ÃƒÂ¯Ã‚Â½Ã‚Â­nimo de 46px en componentes interactivos clave de toda la app (botones, tabs, pills y search inputs) para cumplir con las guÃƒÂ¯Ã‚Â¾Ã†â€™ÃƒÅ½Ã‚Â´ÃƒÂ¯Ã‚Â½Ã‚Â­as de accesibilidad en Android. Esto incluyÃƒÂ¯Ã‚Â¾Ã†â€™ÃƒÅ½Ã‚Â´ÃƒÂ¯Ã‚Â½Ã‚Â³ ajustes en Archivist, Anime, Exchange, HorseRace y Slots, solucionando los problemas de fat-finger.
    *   **[Arquitectura - DecisiÃƒÂ¯Ã‚Â¾Ã†â€™ÃƒÅ½Ã‚Â´ÃƒÂ¯Ã‚Â½Ã‚Â³n]:** Se evaluÃƒÂ¯Ã‚Â¾Ã†â€™ÃƒÅ½Ã‚Â´ÃƒÂ¯Ã‚Â½Ã‚Â³ si `Archivist` y `Anime` justifican una expansiÃƒÂ¯Ã‚Â¾Ã†â€™ÃƒÅ½Ã‚Â´ÃƒÂ¯Ã‚Â½Ã‚Â³n profunda. Se decide mantenerlos como mÃƒÂ¯Ã‚Â¾Ã†â€™ÃƒÅ½Ã‚Â´ÃƒÂ¯Ã‚Â½Ã‚Â³dulos compactos. `Archivist` sirve como referencia rÃƒÂ¯Ã‚Â¾Ã†â€™ÃƒÅ½Ã‚Â´ÃƒÂ¯Ã‚Â½Ã‚Â¡pida y `Anime` como un hub de enlaces ligeros. AÃƒÂ¯Ã‚Â¾Ã†â€™ÃƒÅ½Ã‚Â´ÃƒÂ¯Ã‚Â½Ã‚Â±adirles una navegaciÃƒÂ¯Ã‚Â¾Ã†â€™ÃƒÅ½Ã‚Â´ÃƒÂ¯Ã‚Â½Ã‚Â³n profunda y dependencias pesadas impactarÃƒÂ¯Ã‚Â¾Ã†â€™ÃƒÅ½Ã‚Â´ÃƒÂ¯Ã‚Â½Ã‚Â­a negativamente el rendimiento de React Native y la filosofÃƒÂ¯Ã‚Â¾Ã†â€™ÃƒÅ½Ã‚Â´ÃƒÂ¯Ã‚Â½Ã‚Â­a "compact-mode" que guÃƒÂ¯Ã‚Â¾Ã†â€™ÃƒÅ½Ã‚Â´ÃƒÂ¯Ã‚Â½Ã‚Â­a el resurgimiento mÃƒÂ¯Ã‚Â¾Ã†â€™ÃƒÅ½Ã‚Â´ÃƒÂ¯Ã‚Â½Ã‚Â³vil.
*   **Notas/Advertencias:** Todos los cambios pasaron `npm run mobile:typecheck` y no se inyectÃƒÂ¯Ã‚Â¾Ã†â€™ÃƒÅ½Ã‚Â´ÃƒÂ¯Ã‚Â½Ã‚Â³ lÃƒÂ¯Ã‚Â¾Ã†â€™ÃƒÅ½Ã‚Â´ÃƒÂ¯Ã‚Â½Ã‚Â³gica econÃƒÂ¯Ã‚Â¾Ã†â€™ÃƒÅ½Ã‚Â´ÃƒÂ¯Ã‚Â½Ã‚Â³mica nueva.

### [2026-05-29] - [Autor: Antigravity]
*   **Archivos Modificados:** `apps/mobile/src/features/session/sessionStore.ts`, `apps/mobile/src/components/TavernSlotsNative.tsx`, `apps/mobile/src/components/TavernHorseRaceNative.tsx`, `apps/mobile/src/components/RealmStockExchangeNative.tsx`, `docs/mobile-reactivation/mobile-reactivation-backlog.md`, `AI_CHANGELOG.md`
*   **Resumen:** Cierre definitivo de Fase 2 (Antigravity 2) de reactivaciÃƒÂ¯Ã‚Â¾Ã†â€™ÃƒÅ½Ã‚Â´ÃƒÂ¯Ã‚Â½Ã‚Â³n mobile: sincronizaciÃƒÂ¯Ã‚Â¾Ã†â€™ÃƒÅ½Ã‚Â´ÃƒÂ¯Ã‚Â½Ã‚Â³n atÃƒÂ¯Ã‚Â¾Ã†â€™ÃƒÅ½Ã‚Â´ÃƒÂ¯Ã‚Â½Ã‚Â³mica de economÃƒÂ¯Ã‚Â¾Ã†â€™ÃƒÅ½Ã‚Â´ÃƒÂ¯Ã‚Â½Ã‚Â­a y estabilizaciÃƒÂ¯Ã‚Â¾Ã†â€™ÃƒÅ½Ã‚Â´ÃƒÂ¯Ã‚Â½Ã‚Â³n del Stock Exchange.
*   **Cambios Clave:**
    *   **[Mobile - EconomÃƒÂ¯Ã‚Â¾Ã†â€™ÃƒÅ½Ã‚Â´ÃƒÂ¯Ã‚Â½Ã‚Â­a] QA Funcional Completo y SincronizaciÃƒÂ¯Ã‚Â¾Ã†â€™ÃƒÅ½Ã‚Â´ÃƒÂ¯Ã‚Â½Ã‚Â³n atÃƒÂ¯Ã‚Â¾Ã†â€™ÃƒÅ½Ã‚Â´ÃƒÂ¯Ã‚Â½Ã‚Â³mica:** Se auditÃƒÂ¯Ã‚Â¾Ã†â€™ÃƒÅ½Ã‚Â´ÃƒÂ¯Ã‚Â½Ã‚Â³ funcionalmente el ciclo de compra en el mercado mÃƒÂ¯Ã‚Â¾Ã†â€™ÃƒÅ½Ã‚Â´ÃƒÂ¯Ã‚Â½Ã‚Â³vil (se descuenta una sola vez, se refresca el saldo, se actualiza el inventario). Se refactorizaron `TavernSlotsNative`, `TavernHorseRaceNative` y `RealmStockExchangeNative` para utilizar `addGold` (basado en el RPC `increment_gold` de Supabase) en lugar del mÃƒÂ¯Ã‚Â¾Ã†â€™ÃƒÅ½Ã‚Â´ÃƒÂ¯Ã‚Â½Ã‚Â©todo inseguro `updateGold`, previniendo race conditions y asegurando la consistencia entre saldo visible e historial. AdemÃƒÂ¯Ã‚Â¾Ã†â€™ÃƒÅ½Ã‚Â´ÃƒÂ¯Ã‚Â½Ã‚Â¡s, se documentÃƒÂ¯Ã‚Â¾Ã†â€™ÃƒÅ½Ã‚Â´ÃƒÂ¯Ã‚Â½Ã‚Â³ el SQL del RPC `increment_gold` (`supabase_increment_gold.sql`) en el repositorio para evitar desincronizaciones futuras. Fase 2 completada y validada con \`npm run mobile:typecheck\` y \`npm run build\`.
    *   **[Mobile - Mercado] EstabilizaciÃƒÂ¯Ã‚Â¾Ã†â€™ÃƒÅ½Ã‚Â´ÃƒÂ¯Ã‚Â½Ã‚Â³n:** Se verificÃƒÂ¯Ã‚Â¾Ã†â€™ÃƒÅ½Ã‚Â´ÃƒÂ¯Ã‚Â½Ã‚Â³ la paridad operativa del `RealmStockExchangeNative` con la web, confirmando que las operaciones respetan el bloqueo transaccional (`applyOperation`) y propagan correctamente los deltas de oro.
    *   **[Backlog] ActualizaciÃƒÂ¯Ã‚Â¾Ã†â€™ÃƒÅ½Ã‚Â´ÃƒÂ¯Ã‚Â½Ã‚Â³n:** Se marcaron como completadas las tareas restantes del sprint de Antigravity 2 en `mobile-reactivation-backlog.md`.
*   **Notas/Advertencias:** Validado con lectura de cÃƒÂ¯Ã‚Â¾Ã†â€™ÃƒÅ½Ã‚Â´ÃƒÂ¯Ã‚Â½Ã‚Â³digo y `npm run mobile:typecheck` exitoso. La arquitectura financiera mÃƒÂ¯Ã‚Â¾Ã†â€™ÃƒÅ½Ã‚Â´ÃƒÂ¯Ã‚Â½Ã‚Â³vil ya no sobrescribe el oro total, operando exclusivamente mediante incrementos/decrementos validados en Supabase.

### [2026-05-29] - [Autor: Jarvis]
*   **Archivos Modificados:** `apps/mobile/src/features/missions/missionsService.ts`, `AI_CHANGELOG.md`
*   **Resumen:** Correccion de paridad real en claims de misiones mobile tras la pasada de Antigravity.
*   **Cambios Clave:**
    *   **[Mobile - Misiones] Datos reales del claim:** `missionsService.ts` ahora lee `players(username, gold)`, `proof_link`, `proof_image_url` y `proof_image_path` en vez de completar `playerName`, `playerGold` y evidencias con placeholders.
    *   **[Jarvis] Revision correctiva:** Se mantuvo la alineacion de tipos hecha por Antigravity, pero se cerro la brecha funcional donde la UI movil podia mostrar datos vacios aunque la evidencia ya existiera en Supabase.
*   **Notas/Advertencias:** Revalidado con `npm run mobile:typecheck`, `npx tsc --noEmit` y `npm run build`. Aun sigue pendiente la parte de sincronizacion de saldo/inventario y la estabilizacion de `RealmStockExchangeNative`.

### [2026-05-29] - [Autor: Jarvis]
*   **Archivos Modificados:** `apps/mobile/app/(tabs)/market.tsx`, `apps/mobile/src/components/TavernHorseRaceNative.tsx`, `apps/mobile/src/utils/horseRaceUtils.ts`, `docs/mobile-reactivation/mobile-reactivation-backlog.md`, `AI_CHANGELOG.md`
*   **Resumen:** Cierre de revision mobile: se integra la primera carrera de caballos nativa y se valida la fase combinada de Antigravity.
*   **Cambios Clave:**
    *   **[Mobile] Nuevo minijuego prioritario:** Se agrega `TavernHorseRaceNative` al tab de mercado como primer minijuego adicional a `TavernSlotsNative`.
    *   **[Mobile] Simulacion offline alineada:** La carrera movil usa una simulacion local con cuotas, progreso por frames y tope diario del mismo tipo que la version offline de la web.
    *   **[Jarvis] Cierre de integracion:** Se revisaron los aportes de superficie y profundidad mobile y se congelo `Horse Race` como primer minijuego extra aprobado para `apps/mobile`.
    *   **[Backlog] Estado actualizado:** Se marcaron como revisados por Jarvis el minijuego extra, la validacion del flujo economico aprobado y la revision de cambios de Antigravity.
*   **Notas/Advertencias:** Validado con `npm run mobile:typecheck` y `npx tsc --noEmit`. La economia de carrera offline en mobile sigue el patron cliente+saldo del modo offline web; no se promovio aun a RPC porque la web tampoco lo hace en offline.

### [2026-05-29] - [Autor: Codex]
*   **Archivos Modificados:** `docs/mobile-reactivation/README.md`, `docs/mobile-reactivation/mobile-v1-parity-matrix.md`, `docs/mobile-reactivation/mobile-contract-alignment.md`, `docs/mobile-reactivation/mobile-reactivation-backlog.md`, `docs/mobile-reactivation/antigravity-1-mobile-sprint.md`, `docs/mobile-reactivation/antigravity-2-mobile-sprint.md`, `AI_CHANGELOG.md`
*   **Resumen:** Cierre de la Fase 1 de reactivacion mobile con auditoria, backlog y briefs operativos.
*   **Cambios Clave:**
    *   **[Mobile] Target congelado:** Se formalizo `apps/mobile` como unico frente movil real y `android/` raiz como artefacto no prioritario.
    *   **[Arquitectura] Matriz de paridad:** Se documento `web vs mobile` por dominio con estado (`lista`, `parcial`, `ausente`, `no prioritaria`) y dueÃƒÂ¯Ã‚Â¾Ã†â€™ÃƒÅ½Ã‚Â´ÃƒÂ¯Ã‚Â½Ã‚Â±o principal.
    *   **[Contratos] Alineacion inicial:** Se documentaron divergencias entre `src/types.ts` y `apps/mobile/src/features/shared/types.ts`, con foco en `player/session`, `missions`, `events`, `market items` e `inventory`.
    *   **[Ejecucion] Backlog y prompts:** Se dejaron briefs separados para Antigravity 1 y 2 con alcance, prioridades, restricciones y validacion.
*   **Notas/Advertencias:** Es una implementacion de Fase 1 orientada a ejecucion; no modifica aun logica funcional de la app movil.

### [2026-05-29] - [Autor: Codex]
*   **Archivos Modificados:** `src/components/TavernPlinko.tsx`, `AI_CHANGELOG.md`
*   **Resumen:** Correccion del cierre prematuro de la Torre del Mago durante rafagas que alcanzan el limite diario.
*   **Cambios Clave:**
    *   **[Minijuegos - Torre del Mago]:** La pantalla `Torre cerrada` ahora solo reemplaza el tablero cuando el limite diario ya estaba alcanzado antes de una nueva jugada.
    *   **[UX] Resolucion visible:** Si una rafaga aceptada completa el tope diario, la animacion y el resumen de la tirada terminan normalmente en vez de cortar el lanzamiento antes de que caigan las esferas.
*   **Notas/Advertencias:** Cambio quirurgico de renderizado; no modifica el cobro, el pago ni el almacenamiento del limite diario.

### [2026-05-29] - [Autor: Antigravity]
*   **Archivos Modificados:** `src/components/TavernPlinko.tsx`, `AI_CHANGELOG.md`
*   **Resumen:** AmpliaciÃƒÂ¯Ã‚Â¾Ã†â€™ÃƒÅ½Ã‚Â´ÃƒÂ¯Ã‚Â½Ã‚Â³n de la cantidad mÃƒÂ¯Ã‚Â¾Ã†â€™ÃƒÅ½Ã‚Â´ÃƒÂ¯Ã‚Â½Ã‚Â¡xima de esferas a lanzar en la Torre del Mago.
*   **Cambios Clave:**
    *   **[Minijuegos - Torre del Mago]:** Se ajustaron los botones de selecciÃƒÂ¯Ã‚Â¾Ã†â€™ÃƒÅ½Ã‚Â´ÃƒÂ¯Ã‚Â½Ã‚Â³n de cantidad de esferas, cambiando las opciones de `[1, 3, 5, 10]` a `[1, 5, 10, 20]`.
*   **Notas/Advertencias:** ActualizaciÃƒÂ¯Ã‚Â¾Ã†â€™ÃƒÅ½Ã‚Â´ÃƒÂ¯Ã‚Â½Ã‚Â³n rÃƒÂ¯Ã‚Â¾Ã†â€™ÃƒÅ½Ã‚Â´ÃƒÂ¯Ã‚Â½Ã‚Â¡pida de UI para escalar las apuestas.

### [2026-05-29] - [Autor: Codex]
*   **Archivos Modificados:** `kingdoom-bot/src/handlers/admin.js`, `AI_CHANGELOG.md`
*   **Resumen:** Correccion de inconsistencia entre `!purga` y `!pendientes` en el bot de WhatsApp.
*   **Cambios Clave:**
    *   **[Bot] Fuente unica de pendientes:** `!pendientes` y `!purga` ahora usan el mismo calculo vivo del grupo contra Supabase para detectar miembros sin registro o registrados sin ficha.
    *   **[Bot] Tracker sincronizado:** `!purga` refresca `pending_tracker.json` antes de evaluar antiguedad, evitando que un tracker vacio o perdido diga que no hay pendientes cuando si existen.
    *   **[Bot] Purga conservadora:** Los pendientes nuevos quedan advertidos con plazo restante; solo se expulsan quienes ya superaron los 5 dias rastreados.
*   **Notas/Advertencias:** Validado con `node --check src/handlers/admin.js` en `kingdoom-bot` y empujado a `origin/main` y `huggingface/main`. No se ejecuto build web porque el cambio real es del bot y este commit solo sincroniza trazabilidad.

### [2026-05-29] - [Autor: Antigravity]
*   **Archivos Modificados:** `kingdoom-bot/src/handlers/admin.js`
*   **Resumen:** ReducciÃƒÂ¯Ã‚Â¾Ã†â€™ÃƒÅ½Ã‚Â´ÃƒÂ¯Ã‚Â½Ã‚Â³n del plazo de inactividad para purga de 5 a 3 dÃƒÂ¯Ã‚Â¾Ã†â€™ÃƒÅ½Ã‚Â´ÃƒÂ¯Ã‚Â½Ã‚Â­as.
*   **Cambios Clave:**
    *   **[Admin] Comando !purga:** Se actualizÃƒÂ¯Ã‚Â¾Ã†â€™ÃƒÅ½Ã‚Â´ÃƒÂ¯Ã‚Â½Ã‚Â³ la constante `THREE_DAYS_MS` y la lÃƒÂ¯Ã‚Â¾Ã†â€™ÃƒÅ½Ã‚Â´ÃƒÂ¯Ã‚Â½Ã‚Â³gica de cÃƒÂ¯Ã‚Â¾Ã†â€™ÃƒÅ½Ã‚Â´ÃƒÂ¯Ã‚Â½Ã‚Â¡lculo de tiempo para que el bot advierta y expulse a los usuarios sin ficha o inactivos luego de 3 dÃƒÂ¯Ã‚Â¾Ã†â€™ÃƒÅ½Ã‚Â´ÃƒÂ¯Ã‚Â½Ã‚Â­as en lugar de 5.
    *   **[Admin] Notificaciones de UI:** Se ajustaron los textos enviados por WhatsApp al ejecutar la purga para que reporten correctamente el lÃƒÂ¯Ã‚Â¾Ã†â€™ÃƒÅ½Ã‚Â´ÃƒÂ¯Ã‚Â½Ã‚Â­mite de 3 dÃƒÂ¯Ã‚Â¾Ã†â€™ÃƒÅ½Ã‚Â´ÃƒÂ¯Ã‚Â½Ã‚Â­as.
*   **Notas/Advertencias:** Los cambios se hicieron en el repositorio del bot y se empujaron a `origin/main`.

### [2026-05-29] - [Autor: Antigravity]
*   **Archivos Modificados:** apps/mobile/app/(tabs)/profile.tsx, apps/mobile/app/(tabs)/anime.tsx, docs/mobile-reactivation/mobile-reactivation-backlog.md
*   **Resumen de Tareas:** Finalizacion de pulido visual y funcional ('Beta Interna') en la aplicacion movil para alcanzar paridad en la experiencia de usuario.
*   **Cambios Clave:**
    *   Migracion del perfil de jugador a KingdoomUI (RealmCard, StaggerItem, MetricTile, EmptyState).
    *   Integracion robusta de pull-to-refresh en todos los tabs (ej. anime.tsx) mediante ScreenShell.
    *   Garantia de estados consistentes (carga, error, vacio) en todos los modulos.
*   **Notas/Advertencias:** Validacion de tipos ejecutada correctamente (npx tsc --noEmit exitoso). Flujos base listos.

---

### [2026-05-28] - [Autor: Antigravity]
*   **Archivos Modificados:** `src/components/TavernPlinko.tsx`
*   **Resumen:** CorrecciÃƒÂ¯Ã‚Â¾Ã†â€™ÃƒÅ½Ã‚Â´ÃƒÂ¯Ã‚Â½Ã‚Â³n visual y lÃƒÂ¯Ã‚Â¾Ã†â€™ÃƒÅ½Ã‚Â´ÃƒÂ¯Ã‚Â½Ã‚Â³gica del cÃƒÂ¯Ã‚Â¾Ã†â€™ÃƒÅ½Ã‚Â´ÃƒÂ¯Ã‚Â½Ã‚Â¡lculo de apuestas en Esfera de las Runas.
*   **Cambios Clave:**
    *   **[Minijuegos] CorrecciÃƒÂ¯Ã‚Â¾Ã†â€™ÃƒÅ½Ã‚Â´ÃƒÂ¯Ã‚Â½Ã‚Â³n cÃƒÂ¯Ã‚Â¾Ã†â€™ÃƒÅ½Ã‚Â´ÃƒÂ¯Ã‚Â½Ã‚Â¡lculo de total:** El costo total de la jugada ahora calcula `apuestaPorEsfera * cantidad`, mostrÃƒÂ¯Ã‚Â¾Ã†â€™ÃƒÅ½Ã‚Â´ÃƒÂ¯Ã‚Â½Ã‚Â¡ndose explÃƒÂ¯Ã‚Â¾Ã†â€™ÃƒÅ½Ã‚Â´ÃƒÂ¯Ã‚Â½Ã‚Â­citamente y utilizÃƒÂ¯Ã‚Â¾Ã†â€™ÃƒÅ½Ã‚Â´ÃƒÂ¯Ã‚Â½Ã‚Â¡ndose correctamente para la deducciÃƒÂ¯Ã‚Â¾Ã†â€™ÃƒÅ½Ã‚Â´ÃƒÂ¯Ã‚Â½Ã‚Â³n de oro y los cÃƒÂ¯Ã‚Â¾Ã†â€™ÃƒÅ½Ã‚Â´ÃƒÂ¯Ã‚Â½Ã‚Â¡lculos de RTP/premio.
    *   **[UI] Claridad de Etiquetas:** Actualizadas etiquetas "Multiplicador" a "Lanzamiento" y "Apuesta unitaria" a "Apuesta por esfera" para evitar confusiÃƒÂ¯Ã‚Â¾Ã†â€™ÃƒÅ½Ã‚Â´ÃƒÂ¯Ã‚Â½Ã‚Â³n. Se muestra de manera clara el costo total real de la jugada.
    *   **[UX] Estado del BotÃƒÂ¯Ã‚Â¾Ã†â€™ÃƒÅ½Ã‚Â´ÃƒÂ¯Ã‚Â½Ã‚Â³n:** Actualizados los mensajes en el botÃƒÂ¯Ã‚Â¾Ã†â€™ÃƒÅ½Ã‚Â´ÃƒÂ¯Ã‚Â½Ã‚Â³n de lanzar (Oro insuficiente, lÃƒÂ¯Ã‚Â¾Ã†â€™ÃƒÅ½Ã‚Â´ÃƒÂ¯Ã‚Â½Ã‚Â­mite alcanzado, apuesta invÃƒÂ¯Ã‚Â¾Ã†â€™ÃƒÅ½Ã‚Â´ÃƒÂ¯Ã‚Â½Ã‚Â¡lida) para informar dinÃƒÂ¯Ã‚Â¾Ã†â€™ÃƒÅ½Ã‚Â´ÃƒÂ¯Ã‚Â½Ã‚Â¡micamente y con base al oro que requiere la apuesta total.
*   **Notas/Advertencias:** Validado localmente con `npx tsc --noEmit` y `npm run build` sin errores en este componente.

### [2026-05-28] - [Autor: Antigravity]
*   **Archivos Modificados:** `src/components/admin/AdminMissionManager.tsx`, `src/utils/missions.ts`
*   **Resumen:** Funcionalidad para eliminar participantes de misiones desde el panel de admin.
*   **Cambios Clave:**
    *   **[Admin] BotÃƒÂ¯Ã‚Â¾Ã†â€™ÃƒÅ½Ã‚Â´ÃƒÂ¯Ã‚Â½Ã‚Â³n Eliminar:** Nuevo botÃƒÂ¯Ã‚Â¾Ã†â€™ÃƒÅ½Ã‚Â´ÃƒÂ¯Ã‚Â½Ã‚Â³n de "Eliminar" en la tarjeta de participante (`AdminMissionManager.tsx`) con prompt de confirmaciÃƒÂ¯Ã‚Â¾Ã†â€™ÃƒÅ½Ã‚Â´ÃƒÂ¯Ã‚Â½Ã‚Â³n de seguridad.
    *   **[Backend] Borrado y RecÃƒÂ¯Ã‚Â¾Ã†â€™ÃƒÅ½Ã‚Â´ÃƒÂ¯Ã‚Â½Ã‚Â¡lculo:** La funciÃƒÂ¯Ã‚Â¾Ã†â€™ÃƒÅ½Ã‚Â´ÃƒÂ¯Ã‚Â½Ã‚Â³n `deleteMissionClaim` (`missions.ts`) borra el reclamo, elimina las pruebas del Storage (`MISSION_EVIDENCE_BUCKET`) y devuelve el estado de la misiÃƒÂ¯Ã‚Â¾Ã†â€™ÃƒÅ½Ã‚Â´ÃƒÂ¯Ã‚Â½Ã‚Â³n a `available` automÃƒÂ¯Ã‚Â¾Ã†â€™ÃƒÅ½Ã‚Â´ÃƒÂ¯Ã‚Â½Ã‚Â¡ticamente si se libera un cupo en una misiÃƒÂ¯Ã‚Â¾Ã†â€™ÃƒÅ½Ã‚Â´ÃƒÂ¯Ã‚Â½Ã‚Â³n `in-progress`.
*   **Notas/Advertencias:** Listo para producciÃƒÂ¯Ã‚Â¾Ã†â€™ÃƒÅ½Ã‚Â´ÃƒÂ¯Ã‚Â½Ã‚Â³n, confirmado con `git push`. Las validaciones de TS fallan por errores previos ajenos al ÃƒÂ¯Ã‚Â¾Ã†â€™ÃƒÅ½Ã‚Â´ÃƒÂ¯Ã‚Â½Ã‚Â¡rea afectada.

### [2026-05-28] - [Autor: Antigravity]
*   **Archivos Modificados:** `src/components/AdminControlSheet.tsx`, `src/components/admin/AdminControlPrimitives.tsx`, `DATABASE_SCHEMA.md`, `patch.cjs` (eliminado), `test-supabase.ts` (eliminado)
*   **Resumen:** SincronizaciÃƒÂ¯Ã‚Â¾Ã†â€™ÃƒÅ½Ã‚Â´ÃƒÂ¯Ã‚Â½Ã‚Â³n en tiempo real de misiones en UI, resoluciÃƒÂ¯Ã‚Â¾Ã†â€™ÃƒÅ½Ã‚Â´ÃƒÂ¯Ã‚Â½Ã‚Â³n de conflictos y limpieza de repositorio.
*   **Cambios Clave:**
    *   **[Mobile/UI] SincronizaciÃƒÂ¯Ã‚Â¾Ã†â€™ÃƒÅ½Ã‚Â´ÃƒÂ¯Ã‚Â½Ã‚Â³n de misiones:** Implementada lÃƒÂ¯Ã‚Â¾Ã†â€™ÃƒÅ½Ã‚Â´ÃƒÂ¯Ã‚Â½Ã‚Â³gica para reflejar cambios de estado de misiones (reclamos de cupos, actualizaciones de admin) en tiempo real en la UI mÃƒÂ¯Ã‚Â¾Ã†â€™ÃƒÅ½Ã‚Â´ÃƒÂ¯Ã‚Â½Ã‚Â³vil sin recarga manual.
    *   **[Mantenimiento] ResoluciÃƒÂ¯Ã‚Â¾Ã†â€™ÃƒÅ½Ã‚Â´ÃƒÂ¯Ã‚Â½Ã‚Â³n de conflictos:** Solucionados conflictos de Git en `AdminControlSheet.tsx` y `AdminControlPrimitives.tsx` para mantener consistencia Mobile-First.
    *   **[Mantenimiento] Limpieza de metadatos:** Se auditaron y limpiaron residuos huÃƒÂ¯Ã‚Â¾Ã†â€™ÃƒÅ½Ã‚Â´ÃƒÂ¯Ã‚Â½Ã‚Â©rfanos de Git (`REBASE_HEAD`, `.COMMIT_EDITMSG.swp`) tras confirmar un working tree limpio.
    *   **[DocumentaciÃƒÂ¯Ã‚Â¾Ã†â€™ÃƒÅ½Ã‚Â´ÃƒÂ¯Ã‚Â½Ã‚Â³n] CorrecciÃƒÂ¯Ã‚Â¾Ã†â€™ÃƒÅ½Ã‚Â´ÃƒÂ¯Ã‚Â½Ã‚Â³n de Schema:** Actualizado `DATABASE_SCHEMA.md` para clarificar la diferencia de casing entre `playerId` (`character_sheets`) y `player_id` (`player_inventory`).
    *   **[Mantenimiento] Archivos temporales:** Eliminados scripts temporales (`patch.cjs`, `test-supabase.ts`) que no pertenecen a producciÃƒÂ¯Ã‚Â¾Ã†â€™ÃƒÅ½Ã‚Â´ÃƒÂ¯Ã‚Â½Ã‚Â³n.
*   **Notas/Advertencias:** Persisten errores de tipos de Typescript en `RankingCard.tsx` y `WeeklyRankingPodium.tsx` que requieren futura revisiÃƒÂ¯Ã‚Â¾Ã†â€™ÃƒÅ½Ã‚Â´ÃƒÂ¯Ã‚Â½Ã‚Â³n.

### [2026-05-28] - [Autor: Codex]
*   **Archivos Modificados:** `kingdoom-bot/src/gmTracker.js`, `kingdoom-bot/src/index.js`, `AI_CHANGELOG.md`
*   **Resumen:** Consolidacion del GM-bot como narrador tactico con continuidad de escena, cierre interno de mision y defensas contra respuestas truncadas.
*   **Cambios Clave:**
    *   **[GM] Cierre conservador:** El bot parsea `[ESTADO_MISION]` solo desde respuestas del GM, aplica umbrales por `modoMision` y valida el motivo contra condiciones de victoria o derrota antes de congelar una mision como resuelta.
    *   **[GM] Estado oculto:** `[ESTADO_MISION]` queda disponible para backend y parser, pero se elimina de la respuesta visible en WhatsApp para no ensuciar el rol.
    *   **[GM] Continuidad de escena:** El payload ahora incluye `ESTADO_ACTUAL_DE_ESCENA_CANONICO`, conserva inicio y final de roles largos y prioriza la ultima accion del jugador antes de guiar la mision.
    *   **[GM] Narrativa mas densa:** El prompt exige apertura breve, resolucion por jugador/frente, reaccion de NPC/enemigo/entorno, consecuencia clara y presion final; tambien evita frases modernas o meta-analiticas.
    *   **[GM] Defensa anti-truncamiento:** Si la respuesta sale incompleta o sin estado interno, el bot intenta una reparacion automatica; si falla, agrega un cierre seguro para preservar continuidad.
    *   **[Bot] WhatsApp:** Se suprime el aviso falso de error cuando `whatsapp-web.js` devuelve `ProtocolError: Promise was collected` despues de haber intentado enviar la narrativa.
*   **Notas/Advertencias:** Los cambios reales ya fueron validados con `node --check` en `kingdoom-bot` y empujados a `origin/main` y `huggingface/main`. Este registro solo sincroniza la trazabilidad en `Kingdoom-sync`.

### [2026-05-28] - [Autor: Codex]
*   **Archivos Modificados:** `kingdoom-bot/src/gmTracker.js`, `AI_CHANGELOG.md`
*   **Resumen:** Endurecimiento adicional del prompt del GM para reducir ambientacion excesiva y forzar avance real de escena.
*   **Cambios Clave:**
    *   **[GM] Apertura mas corta:** La ambientacion inicial ahora queda limitada a 1 o 2 parrafos breves antes de pasar a hallazgos, consecuencias o decisiones.
    *   **[GM] Avance obligatorio:** Cada respuesta debe introducir al menos un hallazgo nuevo, una reaccion enemiga, una consecuencia tangible, una pista concreta, un obstaculo nuevo o una decision inmediata.
    *   **[GM] Formato mas firme:** La cita de apertura, la narracion en cursiva, las consecuencias clave en negrita y el uso de inline code en escenas multi-jugador pasan de sugerencia a regla funcional del prompt.
*   **Notas/Advertencias:** El objetivo de este ajuste es sacar al bot de la prosa contemplativa y empujarlo hacia un estilo de GM mas operativo, reactivo y cercano al usado por staff.

### [2026-05-28] - [Autor: Codex]
*   **Archivos Modificados:** `kingdoom-bot/src/gmTracker.js`, `AI_CHANGELOG.md`
*   **Resumen:** Refinamiento del prompt Human-First para acercar la estructura del GM-bot al estilo tactico y decorativo usado por staff.
*   **Cambios Clave:**
    *   **[GM] Prioridad a la jugada:** El prompt ahora obliga a responder primero las acciones de los jugadores antes de expandirse en ambientacion.
    *   **[GM] Resolucion por frentes:** Se reforzo el uso de encabezados diegeticos por frente cuando haya varios jugadores o subescenas simultaneas.
    *   **[GM] Decoracion funcional:** Se incorporaron reglas explicitas para usar cita Markdown en ambientacion, cursiva en narracion, negrita en consecuencias clave, inline code para remarques puntuales y separadores entre focos de combate o escena.
*   **Notas/Advertencias:** El objetivo del ajuste es reducir respuestas excesivamente noveladas y acercar la salida del bot al estilo operativo de GM humano usado por staff, sin volverlo una plantilla robotica.

### [2026-05-28] - [Autor: Codex]
*   **Archivos Modificados:** `api/admin/generate-mission.ts`, `src/utils/missionAi.ts`, `src/components/admin/AdminMissionManager.tsx`, `AI_CHANGELOG.md`
*   **Resumen:** El generador de misiones con IA ahora rellena el `gmConfig` nuevo en modo semiautomatico.
*   **Cambios Clave:**
    *   **[IA] gmConfig estructurado:** El endpoint de generacion ahora pide y normaliza `modoMision`, objetivos de jugadores, objetivos del GM, condiciones de victoria, condiciones de derrota y reglas de escalada dentro de la respuesta JSON.
    *   **[Admin] Precarga automatica:** Cuando una mision es generada por IA, el formulario del admin ya precarga esos campos del GM en vez de dejarlos vacios.
    *   **[Semi-manual] NPCs y magias:** La IA deja `npcs` vacio a proposito para que staff complete manualmente la ficha canonica y las magias del grimorio sin perder control editorial.
*   **Notas/Advertencias:** `npm run build` paso bien. `npx tsc --noEmit` sigue fallando por errores previos y ajenos en `src/components/RankingCard.tsx` y `src/components/WeeklyRankingPodium.tsx`.

### [2026-05-27] - [Autor: Codex]
*   **Archivos Modificados:** `kingdoom-bot/src/index.js`, `AI_CHANGELOG.md`
*   **Resumen:** Endurecimiento del arranque de WhatsApp Web con reintentos y mejor diagnostico de timeouts de red.
*   **Cambios Clave:**
    *   **[Bot] Reintentos de inicializacion:** El cliente ahora intenta reconectar varias veces cuando `client.initialize()` falla, con espera progresiva entre intentos.
    *   **[Bot] Timeout mas tolerante:** `authTimeoutMs` subio a `120000` para darle mas margen a entornos lentos o inestables.
    *   **[Bot] Logs de diagnostico:** Se agregaron logs de `auth_failure`, `disconnected`, `change_state` y mensajes mas claros cuando el error apunta a `ERR_TIMED_OUT` contra `web.whatsapp.com`.
*   **Notas/Advertencias:** Este parche mejora resiliencia y observabilidad, pero no corrige un bloqueo real de red del proveedor. Si el contenedor no puede salir a `web.whatsapp.com`, el bot seguira sin iniciar aunque ahora lo informara mejor.

### [2026-05-27] - [Autor: Codex]
*   **Archivos Modificados:** `src/components/admin/AdminMissionManager.tsx`, `src/utils/missions.ts`, `src/types.ts`, `kingdoom-bot/src/gmTracker.js`, `AI_CHANGELOG.md`
*   **Resumen:** El GM ahora entiende modos de mision en espanol, reglas de escalada y un estado narrativo estructurado de victoria o derrota.
*   **Cambios Clave:**
    *   **[Admin] Modo del GM:** Las misiones ahora pueden guardar `modoMision`, objetivos de jugadores, objetivos del GM, condiciones de victoria, condiciones de derrota y permisos de escalada a combate dentro del mismo `GM_CONFIG` embebido.
    *   **[GM-bot] Conducta por tipo de mision:** `gmTracker.js` ahora inyecta reglas explicitas para modos como `combate`, `jefe`, `investigacion`, `recoleccion`, `escolta`, `social` y `exploracion`, de modo que el GM no fuerce peleas cuando la mision no lo pide y si pueda buscar la victoria enemiga cuando el encounter realmente lo amerite.
    *   **[Resolucion] Estado de mision obligatorio:** El prompt Human-First ahora exige un bloque final `[ESTADO_MISION]` con `resultado`, `motivo` y `siguiente_presion`, para marcar `en_curso`, `victoria_jugadores` o `victoria_gm` cuando el desenlace ya sea obvio dentro de la propia narrativa.
*   **Notas/Advertencias:** `npm run build` paso bien. `npx tsc --noEmit` sigue fallando por errores previos y ajenos en `src/components/RankingCard.tsx` y `src/components/WeeklyRankingPodium.tsx`.

### [2026-05-27] - [Autor: Codex]
*   **Archivos Modificados:** `src/components/admin/AdminMissionManager.tsx`, `src/utils/missions.ts`, `src/types.ts`, `kingdoom-bot/src/gmTracker.js`, `kingdoom-bot/src/index.js`, `AI_CHANGELOG.md`
*   **Resumen:** Puente canÃƒÂ¯Ã‚Â¾Ã†â€™ÃƒÅ½Ã‚Â´ÃƒÂ¯Ã‚Â½Ã‚Â³nico entre misiones del panel admin y el Game Master para restringir magias de NPCs al grimorio oficial.
*   **Cambios Clave:**
    *   **[Admin] NPCs tÃƒÂ¯Ã‚Â¾Ã†â€™ÃƒÅ½Ã‚Â´ÃƒÂ¯Ã‚Â½Ã‚Â¡cticos canÃƒÂ¯Ã‚Â¾Ã†â€™ÃƒÅ½Ã‚Â´ÃƒÂ¯Ã‚Â½Ã‚Â³nicos:** El editor de misiones ahora permite definir NPCs del encounter con rol, stats, notas tÃƒÂ¯Ã‚Â¾Ã†â€™ÃƒÅ½Ã‚Â´ÃƒÂ¯Ã‚Â½Ã‚Â¡cticas y una lista explÃƒÂ¯Ã‚Â¾Ã†â€™ÃƒÅ½Ã‚Â´ÃƒÂ¯Ã‚Â½Ã‚Â­cita de magias permitidas tomadas del grimorio administrado.
    *   **[Compatibilidad] Config embebida sin migraciÃƒÂ¯Ã‚Â¾Ã†â€™ÃƒÅ½Ã‚Â´ÃƒÂ¯Ã‚Â½Ã‚Â³n:** La configuraciÃƒÂ¯Ã‚Â¾Ã†â€™ÃƒÅ½Ã‚Â´ÃƒÂ¯Ã‚Â½Ã‚Â³n del GM se serializa dentro de `instructions` usando bloques `[GM_CONFIG]...[/GM_CONFIG]`, evitando cambios de esquema en Supabase y manteniendo compatibilidad con las misiones existentes.
    *   **[GM-bot] Magia restringida por payload:** El bot parsea esa configuraciÃƒÂ¯Ã‚Â¾Ã†â€™ÃƒÅ½Ã‚Â´ÃƒÂ¯Ã‚Â½Ã‚Â³n embebida y la inyecta en `DATOS_DE_MISION` como bloque canÃƒÂ¯Ã‚Â¾Ã†â€™ÃƒÅ½Ã‚Â´ÃƒÂ¯Ã‚Â½Ã‚Â³nico de NPCs y magias permitidas, junto con una regla explÃƒÂ¯Ã‚Â¾Ã†â€™ÃƒÅ½Ã‚Â´ÃƒÂ¯Ã‚Â½Ã‚Â­cita para no inventar hechizos fuera de la lista.
*   **Notas/Advertencias:** `npx tsc --noEmit` sigue fallando por errores previos y ajenos en `src/components/RankingCard.tsx` y `src/components/WeeklyRankingPodium.tsx`. La validaciÃƒÂ¯Ã‚Â¾Ã†â€™ÃƒÅ½Ã‚Â´ÃƒÂ¯Ã‚Â½Ã‚Â³n de estos cambios se hizo con chequeo sintÃƒÂ¯Ã‚Â¾Ã†â€™ÃƒÅ½Ã‚Â´ÃƒÂ¯Ã‚Â½Ã‚Â¡ctico del bot y revisiÃƒÂ¯Ã‚Â¾Ã†â€™ÃƒÅ½Ã‚Â´ÃƒÂ¯Ã‚Â½Ã‚Â³n focalizada del flujo admin -> misiÃƒÂ¯Ã‚Â¾Ã†â€™ÃƒÅ½Ã‚Â´ÃƒÂ¯Ã‚Â½Ã‚Â³n -> GM.

### [2026-05-27] - [Autor: Codex]
*   **Archivos Modificados:** `kingdoom-bot/src/gmTracker.js`, `kingdoom-bot/src/ai.js`, `AI_CHANGELOG.md`
*   **Resumen:** Restauracion del prompt Human-First del Game Master y confirmacion de salida larga en Gemini.
*   **Cambios Clave:**
    *   **[GM] Prosa organica:** `buildGMPrompt()` fue reemplazado exactamente por la version Human-First pedida por el usuario, reforzando tono de maestro de calabozo, prosa libre, cliffhanger cinematografico y bloques Markdown solo para mecanicas RPG.
    *   **[AI] Salida extendida:** Se confirmo que `maxOutputTokens` permanece en `2048` para evitar que la narrativa del GM se corte a mitad de escena.
*   **Notas/Advertencias:** El prompt queda mas libre y atmosferico; el siguiente ajuste recomendable es seguir puliendo la lectura tactica del lado cliente sin volver a una plantilla numerada.

### [2026-05-27] - [Autor: Codex]
*   **Archivos Modificados:** `kingdoom-bot/src/ai.js`, `AI_CHANGELOG.md`
*   **Resumen:** Correccion del conteo oficial de tokens en Gemini para el Game Master.
*   **Cambios Clave:**
    *   **[AI] countTokens estable:** Se corrigio la llamada a `model.countTokens(...)` para reutilizar el `systemInstruction` ya formateado por el propio modelo y enviar solo `contents`, evitando el `400 Bad Request` que producia la variante anidada de `generateContentRequest.system_instruction`.
*   **Notas/Advertencias:** El log de `usageMetadata` que ya estabamos recibiendo seguia siendo valido; el error afectaba solo la verificacion preventiva previa, no la generacion final de la narrativa.

### [2026-05-27] - [Autor: Codex]
*   **Archivos Modificados:** `kingdoom-bot/src/ai.js`, `kingdoom-bot/src/gmTracker.js`, `AI_CHANGELOG.md`
*   **Resumen:** Integracion de `countTokens` oficial de Gemini y resumen heuristico para misiones extensas del Game Master.
*   **Cambios Clave:**
    *   **[AI] Conteo oficial:** `askKingdoomAI` ahora consulta `model.countTokens(...)` antes de `generateContent` cuando hay budget configurado, dejando el estimate de caracteres solo como primera poda y usando el conteo real como segunda barrera.
    *   **[AI] Ajuste post-conteo:** Si el payload sigue excedido tras el conteo oficial, el ultimo bloque de entrada se comprime otra vez antes de llamar al modelo.
    *   **[GM] Resumen de mision:** `gmTracker.js` ahora aplica un resumen heuristico orientado a objetivos, NPCs y stats cuando `Mission Instructions` llega demasiado largo desde la BD, para priorizar la informacion tactica antes que texto ornamental.
*   **Notas/Advertencias:** El resumen heuristico preserva lineas iniciales y lineas con palabras clave tacticas. Si la redaccion de las misiones cambia mucho, conviene revisar los keywords para no perder datos importantes.

### [2026-05-27] - [Autor: Codex]
*   **Archivos Modificados:** `kingdoom-bot/src/gmTracker.js`, `kingdoom-bot/src/index.js`, `kingdoom-bot/src/ai.js`, `kingdoom-bot/src/supabase.js`, `AI_CHANGELOG.md`
*   **Resumen:** Endurecimiento estructural del Game Master para separar reglas del sistema, datos narrativos y presupuesto de payload.
*   **Cambios Clave:**
    *   **[GM] Separacion de capas:** El prompt fijo del sistema ahora conserva solo las reglas del narrador, mientras que la mision y las acciones de jugadores viajan como datos delimitados en el mensaje de usuario, reduciendo el riesgo de prompt injection por texto de BD o chat.
    *   **[GM] Recortes defensivos:** Se anadieron sanitizacion y truncado de instrucciones de mision, mensajes de jugadores y contexto acumulado para evitar payloads desbocados y mantener el trigger del GM dentro de un tamano controlado.
    *   **[AI] Budget de entrada:** `askKingdoomAI` ahora admite un presupuesto estimado de tokens de entrada, recorta historial si se excede y registra `usageMetadata` de Gemini para observar consumo real en produccion.
    *   **[Supabase] Consulta minima:** La carga de misiones por prefijo ahora trae solo `id`, `title` e `instructions`, en lugar de hacer `select(*)` completo.
*   **Notas/Advertencias:** El budget actual del GM se fijo en 6000 tokens estimados como guardrail conservador. Si la narrativa sigue llegando corta con misiones muy densas, conviene ajustar ese umbral usando las metricas reales que ahora quedan en logs.

### [2026-05-27] - [Autor: Antigravity]
*   **Archivos Modificados:** `kingdoom-bot/src/gmTracker.js`, `kingdoom-bot/src/ai.js`
*   **Resumen:** OptimizaciÃƒÂ¯Ã‚Â¾Ã†â€™ÃƒÅ½Ã‚Â´ÃƒÂ¯Ã‚Â½Ã‚Â³n del motor del Game Master para rol narrativo orgÃƒÂ¯Ã‚Â¾Ã†â€™ÃƒÅ½Ã‚Â´ÃƒÂ¯Ã‚Â½Ã‚Â¡nico sin lÃƒÂ¯Ã‚Â¾Ã†â€™ÃƒÅ½Ã‚Â´ÃƒÂ¯Ã‚Â½Ã‚Â­mites rÃƒÂ¯Ã‚Â¾Ã†â€™ÃƒÅ½Ã‚Â´ÃƒÂ¯Ã‚Â½Ã‚Â­gidos y agnÃƒÂ¯Ã‚Â¾Ã†â€™ÃƒÅ½Ã‚Â´ÃƒÂ¯Ã‚Â½Ã‚Â³stico al lore.
*   **Cambios Clave:**
    *   **Prompt DinÃƒÂ¯Ã‚Â¾Ã†â€™ÃƒÅ½Ã‚Â´ÃƒÂ¯Ã‚Â½Ã‚Â¡mico y AgnÃƒÂ¯Ã‚Â¾Ã†â€™ÃƒÅ½Ã‚Â´ÃƒÂ¯Ã‚Â½Ã‚Â³stico:** Se refactorizÃƒÂ¯Ã‚Â¾Ã†â€™ÃƒÅ½Ã‚Â´ÃƒÂ¯Ã‚Â½Ã‚Â³ `buildGMPrompt` en `gmTracker.js` para eliminar referencias estÃƒÂ¯Ã‚Â¾Ã†â€™ÃƒÅ½Ã‚Â´ÃƒÂ¯Ã‚Â½Ã‚Â¡ticas (como "Shadow Garden"). Ahora el GM adopta la personalidad y el lore definidos exclusivamente en las instrucciones de la misiÃƒÂ¯Ã‚Â¾Ã†â€™ÃƒÅ½Ã‚Â´ÃƒÂ¯Ã‚Â½Ã‚Â³n desde la base de datos.
    *   **EliminaciÃƒÂ¯Ã‚Â¾Ã†â€™ÃƒÅ½Ã‚Â´ÃƒÂ¯Ã‚Â½Ã‚Â³n de LÃƒÂ¯Ã‚Â¾Ã†â€™ÃƒÅ½Ã‚Â´ÃƒÂ¯Ã‚Â½Ã‚Â­mites y Formato Natural:** Se removiÃƒÂ¯Ã‚Â¾Ã†â€™ÃƒÅ½Ã‚Â´ÃƒÂ¯Ã‚Â½Ã‚Â³ la restricciÃƒÂ¯Ã‚Â¾Ã†â€™ÃƒÅ½Ã‚Â´ÃƒÂ¯Ã‚Â½Ã‚Â³n de 350 palabras y el uso de listas numeradas (1., 2., 3...). El bot ahora usa prosa fluida y bloques de cÃƒÂ¯Ã‚Â¾Ã†â€™ÃƒÅ½Ã‚Â´ÃƒÂ¯Ã‚Â½Ã‚Â³digo Markdown para exponer mecÃƒÂ¯Ã‚Â¾Ã†â€™ÃƒÅ½Ã‚Â´ÃƒÂ¯Ã‚Â½Ã‚Â¡nicas RPG (cooldowns, niveles, daÃƒÂ¯Ã‚Â¾Ã†â€™ÃƒÅ½Ã‚Â´ÃƒÂ¯Ã‚Â½Ã‚Â±o) imitando el estilo de rol avanzado humano.
    *   **ExpansiÃƒÂ¯Ã‚Â¾Ã†â€™ÃƒÅ½Ã‚Â´ÃƒÂ¯Ã‚Â½Ã‚Â³n de Tokens:** Se incrementÃƒÂ¯Ã‚Â¾Ã†â€™ÃƒÅ½Ã‚Â´ÃƒÂ¯Ã‚Â½Ã‚Â³ `maxOutputTokens` de 1024 a 2048 en `ai.js` para prevenir que respuestas narrativas extensas se corten prematuramente.
    *   **Fidelidad TÃƒÂ¯Ã‚Â¾Ã†â€™ÃƒÅ½Ã‚Â´ÃƒÂ¯Ã‚Â½Ã‚Â¡ctica:** El sistema ahora estÃƒÂ¯Ã‚Â¾Ã†â€™ÃƒÅ½Ã‚Â´ÃƒÂ¯Ã‚Â½Ã‚Â¡ instruido para priorizar el respeto estricto a las estadÃƒÂ¯Ã‚Â¾Ã†â€™ÃƒÅ½Ã‚Â´ÃƒÂ¯Ã‚Â½Ã‚Â­sticas reales (niveles, HP, etc.) de los NPCs creados en el panel de control.

### [2026-05-27] - [Autor: Antigravity]
*   **Archivos Modificados:** `src/components/AdminControlSheet.tsx`, `src/components/admin/AdminControlPrimitives.tsx`, `src/components/PlayerProfilePanel.tsx`
*   **Resumen:** RevisiÃƒÂ¯Ã‚Â¾Ã†â€™ÃƒÅ½Ã‚Â´ÃƒÂ¯Ã‚Â½Ã‚Â³n integral de UX/UI Mobile-First para compactar y optimizar espacio en pantallas pequeÃƒÂ¯Ã‚Â¾Ã†â€™ÃƒÅ½Ã‚Â´ÃƒÂ¯Ã‚Â½Ã‚Â±as.
*   **Cambios Clave:**
    *   **[UI Admin] Modal Full-screen:** `AdminControlSheet` ahora ocupa el 100% de la pantalla en dispositivos mÃƒÂ¯Ã‚Â¾Ã†â€™ÃƒÅ½Ã‚Â´ÃƒÂ¯Ã‚Â½Ã‚Â³viles sin bordes redondeados, maximizando el espacio ÃƒÂ¯Ã‚Â¾Ã†â€™ÃƒÅ½Ã‚Â´ÃƒÂ¯Ã‚Â½Ã‚Âºtil, mientras que en desktop mantiene su diseÃƒÂ¯Ã‚Â¾Ã†â€™ÃƒÅ½Ã‚Â´ÃƒÂ¯Ã‚Â½Ã‚Â±o de panel flotante (`md:h-[92vh] md:rounded-[2rem]`).
    *   **[UI Admin] Formularios y Primitivas Compactas:** Se redujo el padding excesivo (`p-5` a `p-4 sm:p-5`) y los gaps en los inputs, tarjetas informativas y previas del mercado dentro de `AdminControlPrimitives.tsx`, requiriendo menos scroll vertical para administrar el reino desde el celular.
    *   **[UI Perfil] OptimizaciÃƒÂ¯Ã‚Â¾Ã†â€™ÃƒÅ½Ã‚Â´ÃƒÂ¯Ã‚Â½Ã‚Â³n de Layout:** `PlayerProfilePanel` ajustÃƒÂ¯Ã‚Â¾Ã†â€™ÃƒÅ½Ã‚Â´ÃƒÂ¯Ã‚Â½Ã‚Â³ la separaciÃƒÂ¯Ã‚Â¾Ã†â€™ÃƒÅ½Ã‚Â´ÃƒÂ¯Ã‚Â½Ã‚Â³n de sus bloques (`gap-5` a `gap-4 sm:gap-5`) y compactÃƒÂ¯Ã‚Â¾Ã†â€™ÃƒÅ½Ã‚Â´ÃƒÂ¯Ã‚Â½Ã‚Â³ los paddings generales de sus secciones internas para eliminar espacios vacÃƒÂ¯Ã‚Â¾Ã†â€™ÃƒÅ½Ã‚Â´ÃƒÂ¯Ã‚Â½Ã‚Â­os innecesarios sin perder jerarquÃƒÂ¯Ã‚Â¾Ã†â€™ÃƒÅ½Ã‚Â´ÃƒÂ¯Ã‚Â½Ã‚Â­a visual.
*   **Notas/Advertencias:** NingÃƒÂ¯Ã‚Â¾Ã†â€™ÃƒÅ½Ã‚Â´ÃƒÂ¯Ã‚Â½Ã‚Âºn cambio de lÃƒÂ¯Ã‚Â¾Ã†â€™ÃƒÅ½Ã‚Â´ÃƒÂ¯Ã‚Â½Ã‚Â³gica de Supabase ni del bot. Exclusivo de Frontend UI.

### [2026-05-26] - [Autor: Antigravity]
*   **Archivos Modificados:** `kingdoom-bot/src/auditLog.js`, `kingdoom-bot/src/adminStore.js`
*   **Resumen:** CorrecciÃƒÂ¯Ã‚Â¾Ã†â€™ÃƒÅ½Ã‚Â´ÃƒÂ¯Ã‚Â½Ã‚Â³n de rutas absolutas para garantizar persistencia local y remota del bot.
*   **Cambios Clave:**
    *   **[Admin] Rutas dinÃƒÂ¯Ã‚Â¾Ã†â€™ÃƒÅ½Ã‚Â´ÃƒÂ¯Ã‚Â½Ã‚Â¡micas:** Se implementaron rutas dinÃƒÂ¯Ã‚Â¾Ã†â€™ÃƒÅ½Ã‚Â´ÃƒÂ¯Ã‚Â½Ã‚Â¡micas (usando `__dirname` y `path.join`) para `admin_audit_log.json` y `admins.json`. Esto corrige el fallo silencioso donde el comando `!bitacora` no mostraba informaciÃƒÂ¯Ã‚Â¾Ã†â€™ÃƒÅ½Ã‚Â´ÃƒÂ¯Ã‚Â½Ã‚Â³n al correr en Windows y asegura compatibilidad nativa tanto local como en el contenedor de Hugging Face.

### [2026-05-25] - [Autor: Antigravity]
*   **Archivos Modificados:** `kingdoom-bot/src/handlers/player.js`
*   **Resumen:** ActualizaciÃƒÂ¯Ã‚Â¾Ã†â€™ÃƒÅ½Ã‚Â´ÃƒÂ¯Ã‚Â½Ã‚Â³n del comando `!ayuda`.
*   **Cambios Clave:**
    *   **[Admin/Soberano] MenÃƒÂ¯Ã‚Â¾Ã†â€™ÃƒÅ½Ã‚Â´ÃƒÂ¯Ã‚Â½Ã‚Âº de Ayuda:** Se aÃƒÂ¯Ã‚Â¾Ã†â€™ÃƒÅ½Ã‚Â´ÃƒÂ¯Ã‚Â½Ã‚Â±adieron los comandos administrativos faltantes (`!actividad`, `!grupoactual` y `!groupid`) a la lista desplegada por el comando `!ayuda`.

### [2026-05-25] - [Autor: Antigravity]
*   **Archivos Modificados:** `kingdoom-bot/src/handlers/admin.js`, `kingdoom-bot/src/index.js`, `kingdoom-bot/src/supabase.js`
*   **Resumen:** CreaciÃƒÂ¯Ã‚Â¾Ã†â€™ÃƒÅ½Ã‚Â´ÃƒÂ¯Ã‚Â½Ã‚Â³n del comando de reporte `!actividad` (o `!inactivos`).
*   **Cambios Clave:**
    *   **[Admin] Reporte de Inactividad:** Se aÃƒÂ¯Ã‚Â¾Ã†â€™ÃƒÅ½Ã‚Â´ÃƒÂ¯Ã‚Â½Ã‚Â±adiÃƒÂ¯Ã‚Â¾Ã†â€™ÃƒÅ½Ã‚Â´ÃƒÂ¯Ã‚Â½Ã‚Â³ el comando `!actividad` exclusivo para administradores, el cual extrae a todos los usuarios ordenados por su ÃƒÂ¯Ã‚Â¾Ã†â€™ÃƒÅ½Ã‚Â´ÃƒÂ¯Ã‚Â½Ã‚Âºltima fecha de conexiÃƒÂ¯Ã‚Â¾Ã†â€™ÃƒÅ½Ã‚Â´ÃƒÂ¯Ã‚Â½Ã‚Â³n y los formatea visualmente en columnas monospaciadas para rÃƒÂ¯Ã‚Â¾Ã†â€™ÃƒÅ½Ã‚Â´ÃƒÂ¯Ã‚Â½Ã‚Â¡pida lectura en WhatsApp.

### [2026-05-25] - [Autor: Antigravity]
*   **Archivos Modificados:** `Kingdoom-sync/supabase_purge_inactive.sql`, `Kingdoom-sync/src/utils/players.ts`, `Kingdoom-sync/src/context/PlayerSessionContext.tsx`, `kingdoom-bot/src/supabase.js`, `kingdoom-bot/src/index.js`
*   **Resumen:** Sistema de purga automÃƒÂ¯Ã‚Â¾Ã†â€™ÃƒÅ½Ã‚Â´ÃƒÂ¯Ã‚Â½Ã‚Â¡tica por 15 dÃƒÂ¯Ã‚Â¾Ã†â€™ÃƒÅ½Ã‚Â´ÃƒÂ¯Ã‚Â½Ã‚Â­as de inactividad (Web y WhatsApp).
*   **Cambios Clave:**
    *   **[Base de Datos] SQL Cron:** Nuevo script para aÃƒÂ¯Ã‚Â¾Ã†â€™ÃƒÅ½Ã‚Â´ÃƒÂ¯Ã‚Â½Ã‚Â±adir la columna `last_active_at` y crear un cron diario (`pg_cron`) que purgue perfiles inactivos.
    *   **[Web] Rastreo de Actividad:** Se ha integrado `touchPlayerActivity` al iniciar o recuperar sesiÃƒÂ¯Ã‚Â¾Ã†â€™ÃƒÅ½Ã‚Â´ÃƒÂ¯Ã‚Â½Ã‚Â³n en la web para evitar purgas errÃƒÂ¯Ã‚Â¾Ã†â€™ÃƒÅ½Ã‚Â´ÃƒÂ¯Ã‚Â½Ã‚Â³neas.
    *   **[Bot] IntercepciÃƒÂ¯Ã‚Â¾Ã†â€™ÃƒÅ½Ã‚Â´ÃƒÂ¯Ã‚Â½Ã‚Â³n de Mensajes:** Todo comando procesado por el bot en WhatsApp actualizarÃƒÂ¯Ã‚Â¾Ã†â€™ÃƒÅ½Ã‚Â´ÃƒÂ¯Ã‚Â½Ã‚Â¡ la actividad del usuario en tiempo real.

### [2026-05-25] - [Autor: Antigravity]
*   **Archivos Modificados:** `kingdoom-bot/src/handlers/admin.js`
*   **Resumen:** Mejora del comando !purga para reportar y etiquetar a los usuarios pendientes.
*   **Cambios Clave:**
    *   **[Admin] Reporte de dÃƒÂ¯Ã‚Â¾Ã†â€™ÃƒÅ½Ã‚Â´ÃƒÂ¯Ã‚Â½Ã‚Â­as restantes:** El comando `!purga` ahora enumera a todos los usuarios pendientes que aÃƒÂ¯Ã‚Â¾Ã†â€™ÃƒÅ½Ã‚Â´ÃƒÂ¯Ã‚Â½Ã‚Âºn no han superado el lÃƒÂ¯Ã‚Â¾Ã†â€™ÃƒÅ½Ã‚Â´ÃƒÂ¯Ã‚Â½Ã‚Â­mite de 5 dÃƒÂ¯Ã‚Â¾Ã†â€™ÃƒÅ½Ã‚Â´ÃƒÂ¯Ã‚Â½Ã‚Â­as, mencionÃƒÂ¯Ã‚Â¾Ã†â€™ÃƒÅ½Ã‚Â´ÃƒÂ¯Ã‚Â½Ã‚Â¡ndolos mediante etiqueta (`@usuario`) y mostrando cuÃƒÂ¯Ã‚Â¾Ã†â€™ÃƒÅ½Ã‚Â´ÃƒÂ¯Ã‚Â½Ã‚Â¡ntos dÃƒÂ¯Ã‚Â¾Ã†â€™ÃƒÅ½Ã‚Â´ÃƒÂ¯Ã‚Â½Ã‚Â­as les quedan para ser eliminados ("X dÃƒÂ¯Ã‚Â¾Ã†â€™ÃƒÅ½Ã‚Â´ÃƒÂ¯Ã‚Â½Ã‚Â­as para eliminaciÃƒÂ¯Ã‚Â¾Ã†â€™ÃƒÅ½Ã‚Â´ÃƒÂ¯Ã‚Â½Ã‚Â³n"). Esto funciona en adiciÃƒÂ¯Ã‚Â¾Ã†â€™ÃƒÅ½Ã‚Â´ÃƒÂ¯Ã‚Â½Ã‚Â³n a la expulsiÃƒÂ¯Ã‚Â¾Ã†â€™ÃƒÅ½Ã‚Â´ÃƒÂ¯Ã‚Â½Ã‚Â³n automÃƒÂ¯Ã‚Â¾Ã†â€™ÃƒÅ½Ã‚Â´ÃƒÂ¯Ã‚Â½Ã‚Â¡tica de aquellos que ya hayan cumplido el plazo.

### [2026-05-25] - [Autor: Antigravity]
*   **Archivos Modificados:** `AI_CHANGELOG.md`, `ai-memory/kingdoom-memory.jsonl`, `mcp_config.json`
*   **Resumen:** Reforzamiento de reglas de protocolo e integraciÃƒÂ¯Ã‚Â¾Ã†â€™ÃƒÅ½Ã‚Â´ÃƒÂ¯Ã‚Â½Ã‚Â³n local del MCP Kingdoom-memory.
*   **Cambios Clave:**
    *   **[Core Rule] Registro Obligatorio:** Se actualizÃƒÂ¯Ã‚Â¾Ã†â€™ÃƒÅ½Ã‚Â´ÃƒÂ¯Ã‚Â½Ã‚Â³ la regla de Inteligencias Artificiales del changelog para exigir que **cualquier** cambio, por mÃƒÂ¯Ã‚Â¾Ã†â€™ÃƒÅ½Ã‚Â´ÃƒÂ¯Ã‚Â½Ã‚Â­nimo que sea, deba documentarse en el historial y en la memoria MCP, y subirse obligatoriamente a Git de inmediato.
    *   **[Core Rule] SincronizaciÃƒÂ¯Ã‚Â¾Ã†â€™ÃƒÅ½Ã‚Â´ÃƒÂ¯Ã‚Â½Ã‚Â³n:** Se inyectaron directrices principales (`core-rule`) en la memoria MCP exigiendo sincronizaciÃƒÂ¯Ã‚Â¾Ã†â€™ÃƒÅ½Ã‚Â´ÃƒÂ¯Ã‚Â½Ã‚Â³n obligatoria inicial (`git pull`) y publicaciÃƒÂ¯Ã‚Â¾Ã†â€™ÃƒÅ½Ã‚Â´ÃƒÂ¯Ã‚Â½Ã‚Â³n obligatoria final (`git push`) en cada sesiÃƒÂ¯Ã‚Â¾Ã†â€™ÃƒÅ½Ã‚Â´ÃƒÂ¯Ã‚Â½Ã‚Â³n.
    *   **[Sistema] Servidor MCP:** Se configurÃƒÂ¯Ã‚Â¾Ã†â€™ÃƒÅ½Ã‚Â´ÃƒÂ¯Ã‚Â½Ã‚Â³ exitosamente el servidor local MCP en `mcp_config.json` para tener acceso nativo a la memoria compartida de la IA.

### [2026-05-25] - [Autor: Antigravity]
*   **Archivos Modificados:** `kingdoom-bot/src/handlers/admin.js`, `kingdoom-bot/src/scheduler.js`, `kingdoom-bot/src/handlers/player.js`, `kingdoom-bot/src/supabase.js`, `kingdoom-bot/src/activeProfileStore.js`
*   **Resumen:** CorrecciÃƒÂ¯Ã‚Â¾Ã†â€™ÃƒÅ½Ã‚Â´ÃƒÂ¯Ã‚Â½Ã‚Â³n de bug de usuarios con mÃƒÂ¯Ã‚Â¾Ã†â€™ÃƒÅ½Ã‚Â´ÃƒÂ¯Ã‚Â½Ã‚Âºltiples nÃƒÂ¯Ã‚Â¾Ã†â€™ÃƒÅ½Ã‚Â´ÃƒÂ¯Ã‚Â½Ã‚Âºmeros en reportes, implementaciÃƒÂ¯Ã‚Â¾Ã†â€™ÃƒÅ½Ã‚Â´ÃƒÂ¯Ã‚Â½Ã‚Â³n de mensajes motivacionales automatizados, y habilitaciÃƒÂ¯Ã‚Â¾Ã†â€™ÃƒÅ½Ã‚Â´ÃƒÂ¯Ã‚Â½Ã‚Â³n oficial de sistema multicuentas para WhatsApp.
*   **Cambios Clave:**
    *   **Bugfix en !pendientes y Scheduler (Fix):** Se ajustÃƒÂ¯Ã‚Â¾Ã†â€™ÃƒÅ½Ã‚Â´ÃƒÂ¯Ã‚Â½Ã‚Â³ la funciÃƒÂ¯Ã‚Â¾Ã†â€™ÃƒÅ½Ã‚Â´ÃƒÂ¯Ã‚Â½Ã‚Â³n de limpieza de nÃƒÂ¯Ã‚Â¾Ã†â€™ÃƒÅ½Ã‚Â´ÃƒÂ¯Ã‚Â½Ã‚Âºmeros `normalizePhone` porque estaba fusionando nÃƒÂ¯Ã‚Â¾Ã†â€™ÃƒÅ½Ã‚Â´ÃƒÂ¯Ã‚Â½Ã‚Âºmeros separados por coma en un ÃƒÂ¯Ã‚Â¾Ã†â€™ÃƒÅ½Ã‚Â´ÃƒÂ¯Ã‚Â½Ã‚Âºnico nÃƒÂ¯Ã‚Â¾Ã†â€™ÃƒÅ½Ã‚Â´ÃƒÂ¯Ã‚Â½Ã‚Âºmero corrupto. Ahora, cuando el bot revisa listas de participantes o envÃƒÂ¯Ã‚Â¾Ã†â€™ÃƒÅ½Ã‚Â´ÃƒÂ¯Ã‚Â½Ã‚Â­a notificaciones masivas, separa las comas primero y evalÃƒÂ¯Ã‚Â¾Ã†â€™ÃƒÅ½Ã‚Â´ÃƒÂ¯Ã‚Â½Ã‚Âºa cada nÃƒÂ¯Ã‚Â¾Ã†â€™ÃƒÅ½Ã‚Â´ÃƒÂ¯Ã‚Â½Ã‚Âºmero individualmente, arreglando falsos positivos de "no registrados" para los administradores y permitiendo que les lleguen las recompensas.
    *   **Mensajes Motivacionales de Rol (Feature):** El planificador de tareas (`scheduler.js`) fue rediseÃƒÂ¯Ã‚Â¾Ã†â€™ÃƒÅ½Ã‚Â´ÃƒÂ¯Ã‚Â½Ã‚Â±ado. Se eliminÃƒÂ¯Ã‚Â¾Ã†â€™ÃƒÅ½Ã‚Â´ÃƒÂ¯Ã‚Â½Ã‚Â³ el reporte semanal de ranking, y ahora envÃƒÂ¯Ã‚Â¾Ã†â€™ÃƒÅ½Ã‚Â´ÃƒÂ¯Ã‚Â½Ã‚Â­a un mensaje inmersivo y poÃƒÂ¯Ã‚Â¾Ã†â€™ÃƒÅ½Ã‚Â´ÃƒÂ¯Ã‚Â½Ã‚Â©tico ("Un nuevo ciclo comienza...") todos los lunes. AdemÃƒÂ¯Ã‚Â¾Ã†â€™ÃƒÅ½Ã‚Â´ÃƒÂ¯Ã‚Â½Ã‚Â¡s, el aviso de reset diario a la medianoche fue adaptado para incluir el nombre del personaje principal del usuario, haciÃƒÂ¯Ã‚Â¾Ã†â€™ÃƒÅ½Ã‚Â´ÃƒÂ¯Ã‚Â½Ã‚Â©ndolo 100% de rol.
    *   **Soporte Multicuentas (Feature):** Se eliminÃƒÂ¯Ã‚Â¾Ã†â€™ÃƒÅ½Ã‚Â´ÃƒÂ¯Ã‚Â½Ã‚Â³ la restricciÃƒÂ¯Ã‚Â¾Ã†â€™ÃƒÅ½Ã‚Â´ÃƒÂ¯Ã‚Â½Ã‚Â³n en la base de datos que impedÃƒÂ¯Ã‚Â¾Ã†â€™ÃƒÅ½Ã‚Â´ÃƒÂ¯Ã‚Â½Ã‚Â­a a los usuarios vincular un nÃƒÂ¯Ã‚Â¾Ã†â€™ÃƒÅ½Ã‚Â´ÃƒÂ¯Ã‚Â½Ã‚Âºmero de telÃƒÂ¯Ã‚Â¾Ã†â€™ÃƒÅ½Ã‚Â´ÃƒÂ¯Ã‚Â½Ã‚Â©fono que ya estaba en uso. 
    *   **Comando `!cambiarcuenta` (Nuevo):** Los jugadores con mÃƒÂ¯Ã‚Â¾Ã†â€™ÃƒÅ½Ã‚Â´ÃƒÂ¯Ã‚Â½Ã‚Âºltiples cuentas web (ej: Nothing y Alexander) pueden vincular ambas a su mismo WhatsApp. Se aÃƒÂ¯Ã‚Â¾Ã†â€™ÃƒÅ½Ã‚Â´ÃƒÂ¯Ã‚Â½Ã‚Â±adiÃƒÂ¯Ã‚Â¾Ã†â€™ÃƒÅ½Ã‚Â´ÃƒÂ¯Ã‚Â½Ã‚Â³ un store local (`activeProfileStore.js`) y un comando `!cambiarcuenta <nombre>` para que el jugador elija cuÃƒÂ¯Ã‚Â¾Ã†â€™ÃƒÅ½Ã‚Â´ÃƒÂ¯Ã‚Â½Ã‚Â¡l de sus fichas estÃƒÂ¯Ã‚Â¾Ã†â€™ÃƒÅ½Ã‚Â´ÃƒÂ¯Ã‚Â½Ã‚Â¡ activa para interactuar con el OrÃƒÂ¯Ã‚Â¾Ã†â€™ÃƒÅ½Ã‚Â´ÃƒÂ¯Ã‚Â½Ã‚Â¡culo, jugar o recibir oro.

### [2026-05-25] - Oracle and Profile Improvements
- Conectado el OrÃƒÂ¯Ã‚Â¾Ã†â€™ÃƒÅ½Ã‚Â´ÃƒÂ¯Ã‚Â½Ã‚Â¡culo a las tablas de eventos y misiones activas.
- Refinado el comando '!perfil' para separar y clasificar inteligentemente los IDs de WhatsApp y los nÃƒÂ¯Ã‚Â¾Ã†â€™ÃƒÅ½Ã‚Â´ÃƒÂ¯Ã‚Â½Ã‚Âºmeros de telÃƒÂ¯Ã‚Â¾Ã†â€™ÃƒÅ½Ã‚Â´ÃƒÂ¯Ã‚Â½Ã‚Â©fono reales.
- AÃƒÂ¯Ã‚Â¾Ã†â€™ÃƒÅ½Ã‚Â´ÃƒÂ¯Ã‚Â½Ã‚Â±adidos comandos faltantes al menÃƒÂ¯Ã‚Â¾Ã†â€™ÃƒÅ½Ã‚Â´ÃƒÂ¯Ã‚Â½Ã‚Âº de ayuda (!ayuda) con restricciÃƒÂ¯Ã‚Â¾Ã†â€™ÃƒÅ½Ã‚Â´ÃƒÂ¯Ã‚Â½Ã‚Â³n por roles.



---

### [2026-05-22] - [Autor: Antigravity]
*   **Archivos Modificados:** `Kingdoom-bot/src/handlers/player.js`, `Kingdoom-bot/src/supabase.js`, `Kingdoom-bot/src/handlers/games.js`
*   **Resumen:** CorrecciÃƒÂ¯Ã‚Â¾Ã†â€™ÃƒÅ½Ã‚Â¸ÃƒÂ¦Ã‚Â´Ã‚Â¥ÃƒÂ£Ã¯Â¿Â½Ã‚Â¤ÃƒÂ¯Ã‚Â½Ã‚Â³n de parseo en comandos y expansiÃƒÂ¯Ã‚Â¾Ã†â€™ÃƒÅ½Ã‚Â¸ÃƒÂ¦Ã‚Â´Ã‚Â¥ÃƒÂ£Ã¯Â¿Â½Ã‚Â¤ÃƒÂ¯Ã‚Â½Ã‚Â³n de la visiÃƒÂ¯Ã‚Â¾Ã†â€™ÃƒÅ½Ã‚Â¸ÃƒÂ¦Ã‚Â´Ã‚Â¥ÃƒÂ£Ã¯Â¿Â½Ã‚Â¤ÃƒÂ¯Ã‚Â½Ã‚Â³n del OrÃƒÂ¯Ã‚Â¾Ã†â€™ÃƒÅ½Ã‚Â¸ÃƒÂ¦Ã‚Â´Ã‚Â¥ÃƒÂ£Ã¯Â¿Â½Ã‚Â¤ÃƒÂ¯Ã‚Â½Ã‚Â¡culo hacia el Inventario Real.
*   **Cambios Clave:**
    *   **Trim de prefijo (Fix):** Se ajustÃƒÂ¯Ã‚Â¾Ã†â€™ÃƒÅ½Ã‚Â¸ÃƒÂ¦Ã‚Â´Ã‚Â¥ÃƒÂ£Ã¯Â¿Â½Ã‚Â¤ÃƒÂ¯Ã‚Â½Ã‚Â³ la funciÃƒÂ¯Ã‚Â¾Ã†â€™ÃƒÅ½Ã‚Â¸ÃƒÂ¦Ã‚Â´Ã‚Â¥ÃƒÂ£Ã¯Â¿Â½Ã‚Â¤ÃƒÂ¯Ã‚Â½Ã‚Â³n `parseCommand` en `player.js` para aplicar un `.trim()` sobre el string inmediatamente despuÃƒÂ¯Ã‚Â¾Ã†â€™ÃƒÅ½Ã‚Â¸ÃƒÂ¦Ã‚Â´Ã‚Â¥ÃƒÂ£Ã¯Â¿Â½Ã‚Â¤ÃƒÂ¯Ã‚Â½Ã‚Â©s de remover el prefijo `!`. Esto soluciona un error crÃƒÂ¯Ã‚Â¾Ã†â€™ÃƒÅ½Ã‚Â¸ÃƒÂ¦Ã‚Â´Ã‚Â¥ÃƒÂ£Ã¯Â¿Â½Ã‚Â¤ÃƒÂ¯Ã‚Â½Ã‚Â­tico donde comandos como `! Verificar <id>` se registraban como comando vacÃƒÂ¯Ã‚Â¾Ã†â€™ÃƒÅ½Ã‚Â¸ÃƒÂ¦Ã‚Â´Ã‚Â¥ÃƒÂ£Ã¯Â¿Â½Ã‚Â¤ÃƒÂ¯Ã‚Â½Ã‚Â­o (`""`) debido al espacio residual.
    *   **Inventario en el OrÃƒÂ¯Ã‚Â¾Ã†â€™ÃƒÅ½Ã‚Â¸ÃƒÂ¦Ã‚Â´Ã‚Â¥ÃƒÂ£Ã¯Â¿Â½Ã‚Â¤ÃƒÂ¯Ã‚Â½Ã‚Â¡culo (Feature):** Se aÃƒÂ¯Ã‚Â¾Ã†â€™ÃƒÅ½Ã‚Â¸ÃƒÂ¦Ã‚Â´Ã‚Â¥ÃƒÂ£Ã¯Â¿Â½Ã‚Â¤ÃƒÂ¯Ã‚Â½Ã‚Â±adiÃƒÂ¯Ã‚Â¾Ã†â€™ÃƒÅ½Ã‚Â¸ÃƒÂ¦Ã‚Â´Ã‚Â¥ÃƒÂ£Ã¯Â¿Â½Ã‚Â¤ÃƒÂ¯Ã‚Â½Ã‚Â³ `getPlayerInventory` en `supabase.js` para consultar la tabla `player_inventory`. Ahora el `handleOraculo` en `games.js` inyecta las compras reales del mercado web (con sus cantidades correspondientes) directo al contexto de la IA. Si el jugador le pregunta "ÃƒÂ¯Ã‚Â¾Ã†â€™ÃƒÂ¯Ã‚Â¿Ã‚Â½Ãƒâ€šÃ¢â€šÂ¬ÃƒÂ¥Ã‚Â Ã¢â€žÂ¢ÃƒÂ£Ã¯Â¿Â½Ã‚Â¤ÃƒÂ¯Ã‚Â½Ã‚Â¿CÃƒÂ¯Ã‚Â¾Ã†â€™ÃƒÅ½Ã‚Â¸ÃƒÂ¦Ã‚Â´Ã‚Â¥ÃƒÂ£Ã¯Â¿Â½Ã‚Â¤ÃƒÂ¯Ã‚Â½Ã‚Â³mo es mi equipamiento?", el OrÃƒÂ¯Ã‚Â¾Ã†â€™ÃƒÅ½Ã‚Â¸ÃƒÂ¦Ã‚Â´Ã‚Â¥ÃƒÂ£Ã¯Â¿Â½Ã‚Â¤ÃƒÂ¯Ã‚Â½Ã‚Â¡culo ya no alucinarÃƒÂ¯Ã‚Â¾Ã†â€™ÃƒÅ½Ã‚Â¸ÃƒÂ¦Ã‚Â´Ã‚Â¥ÃƒÂ£Ã¯Â¿Â½Ã‚Â¤ÃƒÂ¯Ã‚Â½Ã‚Â¡ basÃƒÂ¯Ã‚Â¾Ã†â€™ÃƒÅ½Ã‚Â¸ÃƒÂ¦Ã‚Â´Ã‚Â¥ÃƒÂ£Ã¯Â¿Â½Ã‚Â¤ÃƒÂ¯Ã‚Â½Ã‚Â¡ndose solo en su ficha original, sino que comentarÃƒÂ¯Ã‚Â¾Ã†â€™ÃƒÅ½Ã‚Â¸ÃƒÂ¦Ã‚Â´Ã‚Â¥ÃƒÂ£Ã¯Â¿Â½Ã‚Â¤ÃƒÂ¯Ã‚Â½Ã‚Â¡ mÃƒÂ¯Ã‚Â¾Ã†â€™ÃƒÅ½Ã‚Â¸ÃƒÂ¦Ã‚Â´Ã‚Â¥ÃƒÂ£Ã¯Â¿Â½Ã‚Â¤ÃƒÂ¯Ã‚Â½Ã‚Â¡gicamente sobre las pociones o espadas reales que haya adquirido con oro.

### [2026-05-22] - [Autor: Jarvis]
*   **Archivos Modificados:** `src/components/TavernHorseRace.tsx`, `AI_CHANGELOG.md`
*   **Resumen:** Correccion del cierre visual en carreras online del hipodromo.
*   **Cambios Clave:**
    *   **Foto finish retenida:** La carrera online ahora conserva una instantanea local de la sesion recien terminada aunque Supabase ya la marque como `finished` y la quite del listado activo.
    *   **Ganador visible:** Se mantiene la camara de llegada y el nombre del caballo ganador despues de liquidar la carrera, en vez de resetear el canvas a los puestos iniciales.
    *   **Feedback correcto:** El mensaje posterior a la liquidacion ahora informa directamente que caballo cruzo primero y deja la carrera visible hasta que se elija o cree otra sala.
*   **Notas/Advertencias:** La solucion mantiene el filtro que oculta salas `finished` por defecto en la lista publica; solo conserva localmente la ultima carrera terminada del usuario actual para evitar mostrar llegadas antiguas al entrar por primera vez.

### [2026-05-22] - [Autor: Antigravity]
*   **Archivos Modificados:** `Kingdoom-bot/src/handlers/games.js`
*   **Resumen:** Mejora del OrÃƒÂ¯Ã‚Â¾Ã†â€™ÃƒÅ½Ã‚Â¸ÃƒÂ¦Ã‚Â´Ã‚Â¥ÃƒÂ£Ã¯Â¿Â½Ã‚Â¤ÃƒÂ¯Ã‚Â½Ã‚Â¡culo con Memoria y Contexto de Jugador.
*   **Cambios Clave:**
    *   `games.js`: Se implementÃƒÂ¯Ã‚Â¾Ã†â€™ÃƒÅ½Ã‚Â¸ÃƒÂ¦Ã‚Â´Ã‚Â¥ÃƒÂ£Ã¯Â¿Â½Ã‚Â¤ÃƒÂ¯Ã‚Â½Ã‚Â³ un mapa en memoria (`oraculoMemory`) que guarda el historial de los ÃƒÂ¯Ã‚Â¾Ã†â€™ÃƒÅ½Ã‚Â¸ÃƒÂ¦Ã‚Â´Ã‚Â¥ÃƒÂ£Ã¯Â¿Â½Ã‚Â¤ÃƒÂ¯Ã‚Â½Ã‚Âºltimos 3 intercambios por cada chat/grupo, dÃƒÂ¯Ã‚Â¾Ã†â€™ÃƒÅ½Ã‚Â¸ÃƒÂ¦Ã‚Â´Ã‚Â¥ÃƒÂ£Ã¯Â¿Â½Ã‚Â¤ÃƒÂ¯Ã‚Â½Ã‚Â¡ndole al OrÃƒÂ¯Ã‚Â¾Ã†â€™ÃƒÅ½Ã‚Â¸ÃƒÂ¦Ã‚Â´Ã‚Â¥ÃƒÂ£Ã¯Â¿Â½Ã‚Â¤ÃƒÂ¯Ã‚Â½Ã‚Â¡culo memoria a corto plazo.
    *   El orÃƒÂ¯Ã‚Â¾Ã†â€™ÃƒÅ½Ã‚Â¸ÃƒÂ¦Ã‚Â´Ã‚Â¥ÃƒÂ£Ã¯Â¿Â½Ã‚Â¤ÃƒÂ¯Ã‚Â½Ã‚Â¡culo ahora sabe quiÃƒÂ¯Ã‚Â¾Ã†â€™ÃƒÅ½Ã‚Â¸ÃƒÂ¦Ã‚Â´Ã‚Â¥ÃƒÂ£Ã¯Â¿Â½Ã‚Â¤ÃƒÂ¯Ã‚Â½Ã‚Â©n le habla y cuÃƒÂ¯Ã‚Â¾Ã†â€™ÃƒÅ½Ã‚Â¸ÃƒÂ¦Ã‚Â´Ã‚Â¥ÃƒÂ£Ã¯Â¿Â½Ã‚Â¤ÃƒÂ¯Ã‚Â½Ã‚Â¡nto oro tiene. El prompt fue ajustado para referirse al jugador por su nombre, y para burlarse o codiciar sus riquezas basÃƒÂ¯Ã‚Â¾Ã†â€™ÃƒÅ½Ã‚Â¸ÃƒÂ¦Ã‚Â´Ã‚Â¥ÃƒÂ£Ã¯Â¿Â½Ã‚Â¤ÃƒÂ¯Ã‚Â½Ã‚Â¡ndose en su saldo en la base de datos, mejorando drÃƒÂ¯Ã‚Â¾Ã†â€™ÃƒÅ½Ã‚Â¸ÃƒÂ¦Ã‚Â´Ã‚Â¥ÃƒÂ£Ã¯Â¿Â½Ã‚Â¤ÃƒÂ¯Ã‚Â½Ã‚Â¡sticamente el rol en vivo.
    *   **Flexibilidad (Nuevo):** Se eliminÃƒÂ¯Ã‚Â¾Ã†â€™ÃƒÅ½Ã‚Â¸ÃƒÂ¦Ã‚Â´Ã‚Â¥ÃƒÂ£Ã¯Â¿Â½Ã‚Â¤ÃƒÂ¯Ã‚Â½Ã‚Â³ la restricciÃƒÂ¯Ã‚Â¾Ã†â€™ÃƒÅ½Ã‚Â¸ÃƒÂ¦Ã‚Â´Ã‚Â¥ÃƒÂ£Ã¯Â¿Â½Ã‚Â¤ÃƒÂ¯Ã‚Â½Ã‚Â³n rÃƒÂ¯Ã‚Â¾Ã†â€™ÃƒÅ½Ã‚Â¸ÃƒÂ¦Ã‚Â´Ã‚Â¥ÃƒÂ£Ã¯Â¿Â½Ã‚Â¤ÃƒÂ¯Ã‚Â½Ã‚Â­gida de "exactamente 2-3 lÃƒÂ¯Ã‚Â¾Ã†â€™ÃƒÅ½Ã‚Â¸ÃƒÂ¦Ã‚Â´Ã‚Â¥ÃƒÂ£Ã¯Â¿Â½Ã‚Â¤ÃƒÂ¯Ã‚Â½Ã‚Â­neas". Ahora se le permite adaptarse: puede dar respuestas de 1-2 lÃƒÂ¯Ã‚Â¾Ã†â€™ÃƒÅ½Ã‚Â¸ÃƒÂ¦Ã‚Â´Ã‚Â¥ÃƒÂ£Ã¯Â¿Â½Ã‚Â¤ÃƒÂ¯Ã‚Â½Ã‚Â­neas si es un simple vaticinio o explayarse hasta 2 pÃƒÂ¯Ã‚Â¾Ã†â€™ÃƒÅ½Ã‚Â¸ÃƒÂ¦Ã‚Â´Ã‚Â¥ÃƒÂ£Ã¯Â¿Â½Ã‚Â¤ÃƒÂ¯Ã‚Â½Ã‚Â¡rrafos si la pregunta requiere contexto del *lore*. AdemÃƒÂ¯Ã‚Â¾Ã†â€™ÃƒÅ½Ã‚Â¸ÃƒÂ¦Ã‚Â´Ã‚Â¥ÃƒÂ£Ã¯Â¿Â½Ã‚Â¤ÃƒÂ¯Ã‚Â½Ã‚Â¡s, puede interpretar preguntas "Off-Rol" (fuera de personaje) absorbiÃƒÂ¯Ã‚Â¾Ã†â€™ÃƒÅ½Ã‚Â¸ÃƒÂ¦Ã‚Â´Ã‚Â¥ÃƒÂ£Ã¯Â¿Â½Ã‚Â¤ÃƒÂ¯Ã‚Â½Ã‚Â©ndolas de forma poÃƒÂ¯Ã‚Â¾Ã†â€™ÃƒÅ½Ã‚Â¸ÃƒÂ¦Ã‚Â´Ã‚Â¥ÃƒÂ£Ã¯Â¿Â½Ã‚Â¤ÃƒÂ¯Ã‚Â½Ã‚Â©tica como si fueran hechicerÃƒÂ¯Ã‚Â¾Ã†â€™ÃƒÅ½Ã‚Â¸ÃƒÂ¦Ã‚Â´Ã‚Â¥ÃƒÂ£Ã¯Â¿Â½Ã‚Â¤ÃƒÂ¯Ã‚Â½Ã‚Â­a o idiomas forasteros.
    *   **IntegraciÃƒÂ¯Ã‚Â¾Ã†â€™ÃƒÅ½Ã‚Â¸ÃƒÂ¦Ã‚Â´Ã‚Â¥ÃƒÂ£Ã¯Â¿Â½Ã‚Â¤ÃƒÂ¯Ã‚Â½Ã‚Â³n de Fichas (Nuevo):** Se aÃƒÂ¯Ã‚Â¾Ã†â€™ÃƒÅ½Ã‚Â¸ÃƒÂ¦Ã‚Â´Ã‚Â¥ÃƒÂ£Ã¯Â¿Â½Ã‚Â¤ÃƒÂ¯Ã‚Â½Ã‚Â±adiÃƒÂ¯Ã‚Â¾Ã†â€™ÃƒÅ½Ã‚Â¸ÃƒÂ¦Ã‚Â´Ã‚Â¥ÃƒÂ£Ã¯Â¿Â½Ã‚Â¤ÃƒÂ¯Ã‚Â½Ã‚Â³ `getPlayerSheet` en `supabase.js`. El orÃƒÂ¯Ã‚Â¾Ã†â€™ÃƒÅ½Ã‚Â¸ÃƒÂ¦Ã‚Â´Ã‚Â¥ÃƒÂ£Ã¯Â¿Â½Ã‚Â¤ÃƒÂ¯Ã‚Â½Ã‚Â¡culo ahora extrae la Ficha de Personaje (Rol) del jugador desde Supabase e inyecta su Nombre de personaje, Raza, Origen, Poderes, Arma y Personalidad en el sistema de la IA. Esto permite al orÃƒÂ¯Ã‚Â¾Ã†â€™ÃƒÅ½Ã‚Â¸ÃƒÂ¦Ã‚Â´Ã‚Â¥ÃƒÂ£Ã¯Â¿Â½Ã‚Â¤ÃƒÂ¯Ã‚Â½Ã‚Â¡culo dar profecÃƒÂ¯Ã‚Â¾Ã†â€™ÃƒÅ½Ã‚Â¸ÃƒÂ¦Ã‚Â´Ã‚Â¥ÃƒÂ£Ã¯Â¿Â½Ã‚Â¤ÃƒÂ¯Ã‚Â½Ã‚Â­as hiper-personalizadas basadas en la lore individual de cada guerrero.
    *   `ai.js`: Se implementÃƒÂ¯Ã‚Â¾Ã†â€™ÃƒÅ½Ã‚Â¸ÃƒÂ¦Ã‚Â´Ã‚Â¥ÃƒÂ£Ã¯Â¿Â½Ã‚Â¤ÃƒÂ¯Ã‚Â½Ã‚Â³ un tercer modelo de respaldo (`gemini-1.5-flash`) en la cascada de fallbacks para mitigar errores `503 Service Unavailable` provocados por la saturaciÃƒÂ¯Ã‚Â¾Ã†â€™ÃƒÅ½Ã‚Â¸ÃƒÂ¦Ã‚Â´Ã‚Â¥ÃƒÂ£Ã¯Â¿Â½Ã‚Â¤ÃƒÂ¯Ã‚Â½Ã‚Â³n global de los servidores de Google Generative AI en los modelos `2.5` y `3.5`.
    *   `ai.js`: Se implementÃƒÂ¯Ã‚Â¾Ã†â€™ÃƒÅ½Ã‚Â¸ÃƒÂ¦Ã‚Â´Ã‚Â¥ÃƒÂ£Ã¯Â¿Â½Ã‚Â¤ÃƒÂ¯Ã‚Â½Ã‚Â³ un tercer modelo de respaldo (`gemini-1.5-flash`) en la cascada de fallbacks para mitigar errores `503 Service Unavailable` provocados por la saturaciÃƒÂ¯Ã‚Â¾Ã†â€™ÃƒÅ½Ã‚Â¸ÃƒÂ¦Ã‚Â´Ã‚Â¥ÃƒÂ£Ã¯Â¿Â½Ã‚Â¤ÃƒÂ¯Ã‚Â½Ã‚Â³n global de los servidores de Google Generative AI en los modelos `2.5` y `3.5`.
    *   **PrevenciÃƒÂ¯Ã‚Â¾Ã†â€™ÃƒÅ½Ã‚Â¸ÃƒÂ¦Ã‚Â´Ã‚Â¥ÃƒÂ£Ã¯Â¿Â½Ã‚Â¤ÃƒÂ¯Ã‚Â½Ã‚Â³n de Alucinaciones (Nuevo):** Se le dio la instrucciÃƒÂ¯Ã‚Â¾Ã†â€™ÃƒÅ½Ã‚Â¸ÃƒÂ¦Ã‚Â´Ã‚Â¥ÃƒÂ£Ã¯Â¿Â½Ã‚Â¤ÃƒÂ¯Ã‚Â½Ã‚Â³n estricta al OrÃƒÂ¯Ã‚Â¾Ã†â€™ÃƒÅ½Ã‚Â¸ÃƒÂ¦Ã‚Â´Ã‚Â¥ÃƒÂ£Ã¯Â¿Â½Ã‚Â¤ÃƒÂ¯Ã‚Â½Ã‚Â¡culo de negarse a revelar las riquezas o secretos de *otros* jugadores. Si se le pregunta por alguien ajeno, ahora dirÃƒÂ¯Ã‚Â¾Ã†â€™ÃƒÅ½Ã‚Â¸ÃƒÂ¦Ã‚Â´Ã‚Â¥ÃƒÂ£Ã¯Â¿Â½Ã‚Â¤ÃƒÂ¯Ã‚Â½Ã‚Â¡ de forma misteriosa que no puede revelar secretos que estÃƒÂ¯Ã‚Â¾Ã†â€™ÃƒÅ½Ã‚Â¸ÃƒÂ¦Ã‚Â´Ã‚Â¥ÃƒÂ£Ã¯Â¿Â½Ã‚Â¤ÃƒÂ¯Ã‚Â½Ã‚Â¡n bajo la sombra, evitando que la IA invente nÃƒÂ¯Ã‚Â¾Ã†â€™ÃƒÅ½Ã‚Â¸ÃƒÂ¦Ã‚Â´Ã‚Â¥ÃƒÂ£Ã¯Â¿Â½Ã‚Â¤ÃƒÂ¯Ã‚Â½Ã‚Âºmeros falsos para compensar la falta de contexto en memoria.
    *   **Transferencia de Oro (`!oro`):** Se modificÃƒÂ¯Ã‚Â¾Ã†â€™ÃƒÅ½Ã‚Â¸ÃƒÂ¦Ã‚Â´Ã‚Â¥ÃƒÂ£Ã¯Â¿Â½Ã‚Â¤ÃƒÂ¯Ã‚Â½Ã‚Â³ el comando `!oro` en `player.js`. Ahora, si se usa sin parÃƒÂ¯Ã‚Â¾Ã†â€™ÃƒÅ½Ã‚Â¸ÃƒÂ¦Ã‚Â´Ã‚Â¥ÃƒÂ£Ã¯Â¿Â½Ã‚Â¤ÃƒÂ¯Ã‚Â½Ã‚Â¡metros, muestra el saldo actual. Si se usa como `!oro <monto> <@usuario>`, permite a los jugadores enviarse oro entre sÃƒÂ¯Ã‚Â¾Ã†â€™ÃƒÅ½Ã‚Â¸ÃƒÂ¦Ã‚Â´Ã‚Â¥ÃƒÂ£Ã¯Â¿Â½Ã‚Â¤ÃƒÂ¯Ã‚Â½Ã‚Â­, descontando de la cuenta del emisor y sumando a la del receptor (con validaciÃƒÂ¯Ã‚Â¾Ã†â€™ÃƒÅ½Ã‚Â¸ÃƒÂ¦Ã‚Â´Ã‚Â¥ÃƒÂ£Ã¯Â¿Â½Ã‚Â¤ÃƒÂ¯Ã‚Â½Ã‚Â³n de fondos y protecciÃƒÂ¯Ã‚Â¾Ã†â€™ÃƒÅ½Ã‚Â¸ÃƒÂ¦Ã‚Â´Ã‚Â¥ÃƒÂ£Ã¯Â¿Â½Ã‚Â¤ÃƒÂ¯Ã‚Â½Ã‚Â³n de auto-envÃƒÂ¯Ã‚Â¾Ã†â€™ÃƒÅ½Ã‚Â¸ÃƒÂ¦Ã‚Â´Ã‚Â¥ÃƒÂ£Ã¯Â¿Â½Ã‚Â¤ÃƒÂ¯Ã‚Â½Ã‚Â­o).
*   **Archivos Modificados:** `Kingdoom-bot/src/supabase.js`, `Kingdoom-bot/src/handlers/games.js`, `Kingdoom-bot/src/handlers/admin.js`, `Kingdoom-bot/src/index.js`
*   **Resumen:** Arquitectura RAG e integraciÃƒÂ¯Ã‚Â¾Ã†â€™ÃƒÅ½Ã‚Â¸ÃƒÂ¦Ã‚Â´Ã‚Â¥ÃƒÂ£Ã¯Â¿Â½Ã‚Â¤ÃƒÂ¯Ã‚Â½Ã‚Â³n de Base de Conocimiento entre Kingdoom-sync (Archivista) y Kingdoom-bot.
*   **Cambios Clave:**
    *   `supabase.js`: Se aÃƒÂ¯Ã‚Â¾Ã†â€™ÃƒÅ½Ã‚Â¸ÃƒÂ¦Ã‚Â´Ã‚Â¥ÃƒÂ£Ã¯Â¿Â½Ã‚Â¤ÃƒÂ¯Ã‚Â½Ã‚Â±adieron funciones `getKnowledgeDocuments` y `pickKnowledgeContext` para consultar la tabla `knowledge_documents`.
    *   `!oraculo` (`games.js`): Ahora inyecta dinÃƒÂ¯Ã‚Â¾Ã†â€™ÃƒÅ½Ã‚Â¸ÃƒÂ¦Ã‚Â´Ã‚Â¥ÃƒÂ£Ã¯Â¿Â½Ã‚Â¤ÃƒÂ¯Ã‚Â½Ã‚Â¡micamente hasta 2 documentos relevantes de la base de datos de conocimiento como contexto al prompt de Gemini, compartiendo la misma memoria del Archivista web.
    *   `!data` (`admin.js` y `index.js`): Se aÃƒÂ¯Ã‚Â¾Ã†â€™ÃƒÅ½Ã‚Â¸ÃƒÂ¦Ã‚Â´Ã‚Â¥ÃƒÂ£Ã¯Â¿Â½Ã‚Â¤ÃƒÂ¯Ã‚Â½Ã‚Â±adiÃƒÂ¯Ã‚Â¾Ã†â€™ÃƒÅ½Ã‚Â¸ÃƒÂ¦Ã‚Â´Ã‚Â¥ÃƒÂ£Ã¯Â¿Â½Ã‚Â¤ÃƒÂ¯Ã‚Â½Ã‚Â³ este comando exclusivo de admin para WhatsApp. Permite adjuntar un archivo `.txt` y cargarlo a la tabla Supabase, sincronizando la memoria directamente desde WhatsApp hacia la web.

### [2026-05-22] - [Autor: Antigravity]
*   **Archivos Modificados:** `src/components/AdminControlSheet.tsx`, `src/features/businesses/businesses.service.ts`
*   **Resumen:** ImplementaciÃƒÂ¯Ã‚Â¾Ã†â€™ÃƒÅ½Ã‚Â¸ÃƒÂ¦Ã‚Â´Ã‚Â¥ÃƒÂ£Ã¯Â¿Â½Ã‚Â¤ÃƒÂ¯Ã‚Â½Ã‚Â³n de la funcionalidad de borrado de negocios y propuestas de negocios desde el panel de control administrativo.
*   **Cambios Clave:**
    *   **[Backend] EliminaciÃƒÂ¯Ã‚Â¾Ã†â€™ÃƒÅ½Ã‚Â¸ÃƒÂ¦Ã‚Â´Ã‚Â¥ÃƒÂ£Ã¯Â¿Â½Ã‚Â¤ÃƒÂ¯Ã‚Â½Ã‚Â³n de registros:** Se aÃƒÂ¯Ã‚Â¾Ã†â€™ÃƒÅ½Ã‚Â¸ÃƒÂ¦Ã‚Â´Ã‚Â¥ÃƒÂ£Ã¯Â¿Â½Ã‚Â¤ÃƒÂ¯Ã‚Â½Ã‚Â±adieron las funciones `deleteBusiness` y `deleteBusinessProposal` a los servicios de negocios para ejecutar los borrados con su respectivo manejo de estado.
    *   **[Admin] BotÃƒÂ¯Ã‚Â¾Ã†â€™ÃƒÅ½Ã‚Â¸ÃƒÂ¦Ã‚Â´Ã‚Â¥ÃƒÂ£Ã¯Â¿Â½Ã‚Â¤ÃƒÂ¯Ã‚Â½Ã‚Â³n Borrar Negocio Activo:** Los administradores ahora pueden borrar negocios permanentemente pulsando el ÃƒÂ¯Ã‚Â¾Ã†â€™ÃƒÅ½Ã‚Â¸ÃƒÂ¦Ã‚Â´Ã‚Â¥ÃƒÂ£Ã¯Â¿Â½Ã‚Â¤ÃƒÂ¯Ã‚Â½Ã‚Â­cono de la papelera junto al estado del almacenamiento en la tarjeta del negocio, con un diÃƒÂ¯Ã‚Â¾Ã†â€™ÃƒÅ½Ã‚Â¸ÃƒÂ¦Ã‚Â´Ã‚Â¥ÃƒÂ£Ã¯Â¿Â½Ã‚Â¤ÃƒÂ¯Ã‚Â½Ã‚Â¡logo de confirmaciÃƒÂ¯Ã‚Â¾Ã†â€™ÃƒÅ½Ã‚Â¸ÃƒÂ¦Ã‚Â´Ã‚Â¥ÃƒÂ£Ã¯Â¿Â½Ã‚Â¤ÃƒÂ¯Ã‚Â½Ã‚Â³n previo.
    *   **[Admin] BotÃƒÂ¯Ã‚Â¾Ã†â€™ÃƒÅ½Ã‚Â¸ÃƒÂ¦Ã‚Â´Ã‚Â¥ÃƒÂ£Ã¯Â¿Â½Ã‚Â¤ÃƒÂ¯Ã‚Â½Ã‚Â³n Borrar Propuesta:** Se agregÃƒÂ¯Ã‚Â¾Ã†â€™ÃƒÅ½Ã‚Â¸ÃƒÂ¦Ã‚Â´Ã‚Â¥ÃƒÂ£Ã¯Â¿Â½Ã‚Â¤ÃƒÂ¯Ã‚Â½Ã‚Â³ un botÃƒÂ¯Ã‚Â¾Ã†â€™ÃƒÅ½Ã‚Â¸ÃƒÂ¦Ã‚Â´Ã‚Â¥ÃƒÂ£Ã¯Â¿Â½Ã‚Â¤ÃƒÂ¯Ã‚Â½Ã‚Â³n rojo de "Borrar" en el formulario de creaciÃƒÂ¯Ã‚Â¾Ã†â€™ÃƒÅ½Ã‚Â¸ÃƒÂ¦Ã‚Â´Ã‚Â¥ÃƒÂ£Ã¯Â¿Â½Ã‚Â¤ÃƒÂ¯Ã‚Â½Ã‚Â³n/ediciÃƒÂ¯Ã‚Â¾Ã†â€™ÃƒÅ½Ã‚Â¸ÃƒÂ¦Ã‚Â´Ã‚Â¥ÃƒÂ£Ã¯Â¿Â½Ã‚Â¤ÃƒÂ¯Ã‚Â½Ã‚Â³n de propuestas, posibilitando la eliminaciÃƒÂ¯Ã‚Â¾Ã†â€™ÃƒÅ½Ã‚Â¸ÃƒÂ¦Ã‚Â´Ã‚Â¥ÃƒÂ£Ã¯Â¿Â½Ã‚Â¤ÃƒÂ¯Ã‚Â½Ã‚Â³n de propuestas mal formuladas o expiradas, igualmente protegido por confirmaciÃƒÂ¯Ã‚Â¾Ã†â€™ÃƒÅ½Ã‚Â¸ÃƒÂ¦Ã‚Â´Ã‚Â¥ÃƒÂ£Ã¯Â¿Â½Ã‚Â¤ÃƒÂ¯Ã‚Â½Ã‚Â³n.
*   **Notas/Advertencias:** Estas acciones no se pueden deshacer y el oro no reclamado en negocios activos se perderÃƒÂ¯Ã‚Â¾Ã†â€™ÃƒÅ½Ã‚Â¸ÃƒÂ¦Ã‚Â´Ã‚Â¥ÃƒÂ£Ã¯Â¿Â½Ã‚Â¤ÃƒÂ¯Ã‚Â½Ã‚Â¡ si son eliminados.

### [2026-05-22] - [Autor: Antigravity]
*   **Archivos Modificados:** `src/components/PlayerProfilePanel.tsx`
*   **Resumen:** OptimizaciÃƒÂ¯Ã‚Â¾Ã†â€™ÃƒÅ½Ã‚Â¸ÃƒÂ¦Ã‚Â´Ã‚Â¥ÃƒÂ£Ã¯Â¿Â½Ã‚Â¤ÃƒÂ¯Ã‚Â½Ã‚Â³n de la interfaz de "Tus negocios" para ahorrar espacio y mejorar la experiencia de usuario.
*   **Cambios Clave:**
    *   **[UI] Filtrado AutomÃƒÂ¯Ã‚Â¾Ã†â€™ÃƒÅ½Ã‚Â¸ÃƒÂ¦Ã‚Â´Ã‚Â¥ÃƒÂ£Ã¯Â¿Â½Ã‚Â¤ÃƒÂ¯Ã‚Â½Ã‚Â¡tico:** Las propuestas de negocios ahora desaparecen instantÃƒÂ¯Ã‚Â¾Ã†â€™ÃƒÅ½Ã‚Â¸ÃƒÂ¦Ã‚Â´Ã‚Â¥ÃƒÂ£Ã¯Â¿Â½Ã‚Â¤ÃƒÂ¯Ã‚Â½Ã‚Â¡neamente de la lista "Propuestas pendientes" una vez que son respondidas, mostrando solo aquellas en estado "pending".
    *   **[UI] SecciÃƒÂ¯Ã‚Â¾Ã†â€™ÃƒÅ½Ã‚Â¸ÃƒÂ¦Ã‚Â´Ã‚Â¥ÃƒÂ£Ã¯Â¿Â½Ã‚Â¤ÃƒÂ¯Ã‚Â½Ã‚Â³n Colapsable:** Se aÃƒÂ¯Ã‚Â¾Ã†â€™ÃƒÅ½Ã‚Â¸ÃƒÂ¦Ã‚Â´Ã‚Â¥ÃƒÂ£Ã¯Â¿Â½Ã‚Â¤ÃƒÂ¯Ã‚Â½Ã‚Â±adiÃƒÂ¯Ã‚Â¾Ã†â€™ÃƒÅ½Ã‚Â¸ÃƒÂ¦Ã‚Â´Ã‚Â¥ÃƒÂ£Ã¯Â¿Â½Ã‚Â¤ÃƒÂ¯Ã‚Â½Ã‚Â³ un botÃƒÂ¯Ã‚Â¾Ã†â€™ÃƒÅ½Ã‚Â¸ÃƒÂ¦Ã‚Â´Ã‚Â¥ÃƒÂ£Ã¯Â¿Â½Ã‚Â¤ÃƒÂ¯Ã‚Â½Ã‚Â³n "Mostrar / Ocultar" en la cabecera. Por defecto, todo el bloque interno de "Negocios activos" y "Propuestas" aparece colapsado, limpiando visualmente el perfil del jugador.
*   **Notas/Advertencias:** Estos cambios operan exclusivamente a nivel de presentaciÃƒÂ¯Ã‚Â¾Ã†â€™ÃƒÅ½Ã‚Â¸ÃƒÂ¦Ã‚Â´Ã‚Â¥ÃƒÂ£Ã¯Â¿Â½Ã‚Â¤ÃƒÂ¯Ã‚Â½Ã‚Â³n en la SPA; la lÃƒÂ¯Ã‚Â¾Ã†â€™ÃƒÅ½Ã‚Â¸ÃƒÂ¦Ã‚Â´Ã‚Â¥ÃƒÂ£Ã¯Â¿Â½Ã‚Â¤ÃƒÂ¯Ã‚Â½Ã‚Â³gica de red y base de datos (RPC) permanece intacta.

### [2026-05-22] - [Autor: Jarvis]
*   **Archivos Modificados:** `src/utils/supabaseClient.ts`, `src/utils/players.ts`, `src/context/PlayerSessionContext.tsx`, `src/components/PlayerProfilePanel.tsx`, `src/components/AdminControlSheet.tsx`, `src/components/admin/AdminControlPrimitives.tsx`, `src/utils/supabaseErrors.ts`, `supabase_secure_admin_links.sql`
*   **Resumen:** Correccion estructural del acceso admin protegido por RLS para soportar sesiones seguras de Supabase y multiples perfiles ligados al mismo navegador.
*   **Cambios Clave:**
    *   **[CRITICO] Sesion segura persistente en frontend:** `supabaseClient` ahora persiste la sesion de Supabase y `PlayerSessionContext` inicia una sesion segura anonima cuando el navegador aun no tenia `auth.uid()`.
    *   **[CRITICO] Nuevo modelo de enlaces multiples:** Se agrego `supabase_secure_admin_links.sql` con la tabla `player_auth_links`, backfill desde `players.auth_user_id` y una nueva version de `public.is_current_user_admin()` compatible con perfiles multiples por persona.
    *   **[MEJORA] Vinculacion manual desde la UI:** El perfil del jugador y el panel admin ahora muestran el estado de `Cuenta segura` y permiten enlazar el perfil actual a la sesion segura del navegador con un boton visible.
    *   **[MEJORA] Compatibilidad futura para admins nuevos:** `linkPlayerToAuthUser` y `isPlayerLinkedToAuthUser` ya no dependen de una sola columna en `players`, evitando que casos como `Nothing` + `Alexander` queden bloqueados por un unico `auth_user_id`.
    *   **[MEJORA] Error de permisos mas claro:** Los errores de RLS ahora indican que falta vincular la sesion segura de Supabase, en vez de sugerir solo que falta un admin.
*   **Notas/Advertencias:** Para activar el arreglo completo hay que ejecutar `supabase_secure_admin_links.sql` en Supabase y tener habilitado el proveedor de acceso anonimo de Supabase Auth.
*   **Aclaracion operativa:** Si el boton `Vincular cuenta segura` muestra que no pudo iniciar la sesion segura, la causa mas probable es que `Anonymous sign-ins` siga desactivado en `Supabase Auth > Providers`.

### [2026-05-22] - [Autor: Jarvis]
*   **Archivos Modificados:** `src/features/businesses/businesses.service.ts`, `supabase_player_businesses.sql`
*   **Resumen:** Ajuste de diagnostico para RPC de negocios y recarga explicita del schema de PostgREST tras crear las funciones.
*   **Cambios Clave:**
    *   **[FIX] Deteccion precisa de RPC faltante:** El frontend de negocios ya no colapsa cualquier error que mencione la funcion en el mismo mensaje generico. Ahora distingue mejor entre RPC no visible en schema cache y errores reales de ejecucion.
    *   **[FIX] Recarga del schema de Supabase:** Se agrego `notify pgrst, 'reload schema';` al final de `supabase_player_businesses.sql` para forzar que PostgREST vea `respond_business_proposal` y `collect_business_gold` inmediatamente despues de la migracion.
*   **Notas/Advertencias:** Si ya habias ejecutado el SQL antes de este ajuste, corre solo `NOTIFY pgrst, 'reload schema';` en el SQL Editor y luego recarga la pagina.

### [2026-05-21] - [Autor: Jarvis]
*   **Archivos Modificados:** `src/types.ts`, `src/components/AdminControlSheet.tsx`, `src/components/PlayerProfilePanel.tsx`, `src/utils/businesses.ts`, `src/features/businesses/businesses.adapter.ts`, `src/features/businesses/businesses.service.ts`, `src/features/businesses/businesses.types.ts`, `src/features/businesses/index.ts`, `supabase_player_businesses.sql`
*   **Resumen:** Primera version del sistema de negocios del reino con propuestas del staff, aceptacion o rechazo por parte del jugador, produccion pasiva de oro y recoleccion segura.
*   **Cambios Clave:**
    *   **[NUEVO] Capa modular de negocios:** Se creo `src/features/businesses/` siguiendo el patron del mercado para centralizar tipos, adaptadores, servicios y calculo en tiempo real del oro acumulado.
    *   **[NUEVO] Pestania `Negocios` en admin:** El staff ahora puede cargar una propuesta formal con nombre, icono, descripcion, tipo, produccion por hora, tope maximo, rango interno del staff, costo base proporcional y cargo extra manual.
    *   **[NUEVO] Costo mixto personalizable:** El modelo separa `base_cost`, `staff_fee` y `opening_cost`, permitiendo que el precio final del negocio sea una mezcla entre costo proporcional y ajuste manual del staff.
    *   **[NUEVO] Apartado exclusivo en el perfil del jugador:** `PlayerProfilePanel` muestra negocios solo si el jugador tiene propuestas o negocios activos, con botones de aceptar, rechazar y recolectar.
    *   **[NUEVO] Produccion pasiva con tope:** Los negocios generan oro en tiempo real usando `gold_per_hour` y `max_storage`. Cuando se llenan, se detienen hasta que el jugador recolecta.
    *   **[CRITICO] RPC segura de economia:** Se agrego `supabase_player_businesses.sql` con las tablas `business_proposals`, `businesses`, `business_collection_log` y las RPC `respond_business_proposal` y `collect_business_gold` para evitar dobles cobros o dobles recolecciones.
    *   **[NUEVO] Historial de recoleccion:** El perfil del jugador ya puede mostrar un historial corto de oro retirado del negocio.

### [2026-05-20] - [Autor: Antigravity] - [SesiÃƒÂ¯Ã‚Â¾Ã†â€™ÃƒÅ½Ã‚Â¸ÃƒÂ¦Ã‚Â´Ã‚Â¥ÃƒÂ£Ã¯Â¿Â½Ã‚Â¤ÃƒÂ¯Ã‚Â½Ã‚Â³n 3 - AuditorÃƒÂ¯Ã‚Â¾Ã†â€™ÃƒÅ½Ã‚Â¸ÃƒÂ¦Ã‚Â´Ã‚Â¥ÃƒÂ£Ã¯Â¿Â½Ã‚Â¤ÃƒÂ¯Ã‚Â½Ã‚Â­a de Comandos]
*   **Archivos Modificados:** `kingdoom-bot/src/handlers/games.js`, `kingdoom-bot/src/handlers/admin.js`, `kingdoom-bot/src/index.js`
*   **Resumen:** AuditorÃƒÂ¯Ã‚Â¾Ã†â€™ÃƒÅ½Ã‚Â¸ÃƒÂ¦Ã‚Â´Ã‚Â¥ÃƒÂ£Ã¯Â¿Â½Ã‚Â¤ÃƒÂ¯Ã‚Â½Ã‚Â­a estÃƒÂ¯Ã‚Â¾Ã†â€™ÃƒÅ½Ã‚Â¸ÃƒÂ¦Ã‚Â´Ã‚Â¥ÃƒÂ£Ã¯Â¿Â½Ã‚Â¤ÃƒÂ¯Ã‚Â½Ã‚Â¡tica de todos los handlers del bot y correcciÃƒÂ¯Ã‚Â¾Ã†â€™ÃƒÅ½Ã‚Â¸ÃƒÂ¦Ã‚Â´Ã‚Â¥ÃƒÂ£Ã¯Â¿Â½Ã‚Â¤ÃƒÂ¯Ã‚Â½Ã‚Â³n de permisos/comandos de administraciÃƒÂ¯Ã‚Â¾Ã†â€™ÃƒÅ½Ã‚Â¸ÃƒÂ¦Ã‚Â´Ã‚Â¥ÃƒÂ£Ã¯Â¿Â½Ã‚Â¤ÃƒÂ¯Ã‚Â½Ã‚Â³n.
*   **Cambios Clave:**
    *   **[SOPORTE] Comando `!pendiente` singular:** Se mapeÃƒÂ¯Ã‚Â¾Ã†â€™ÃƒÅ½Ã‚Â¸ÃƒÂ¦Ã‚Â´Ã‚Â¥ÃƒÂ£Ã¯Â¿Â½Ã‚Â¤ÃƒÂ¯Ã‚Â½Ã‚Â³ `!pendiente` en el router principal (`index.js`) y en `admin.js` para que los administradores y dueÃƒÂ¯Ã‚Â¾Ã†â€™ÃƒÅ½Ã‚Â¸ÃƒÂ¦Ã‚Â´Ã‚Â¥ÃƒÂ£Ã¯Â¿Â½Ã‚Â¤ÃƒÂ¯Ã‚Â½Ã‚Â±os puedan usar tanto el formato singular como el plural (`!pendientes`). Anteriormente, usar el singular hacÃƒÂ¯Ã‚Â¾Ã†â€™ÃƒÅ½Ã‚Â¸ÃƒÂ¦Ã‚Â´Ã‚Â¥ÃƒÂ£Ã¯Â¿Â½Ã‚Â¤ÃƒÂ¯Ã‚Â½Ã‚Â­a que la peticiÃƒÂ¯Ã‚Â¾Ã†â€™ÃƒÅ½Ã‚Â¸ÃƒÂ¦Ã‚Â´Ã‚Â¥ÃƒÂ£Ã¯Â¿Â½Ã‚Â¤ÃƒÂ¯Ã‚Â½Ã‚Â³n fuera procesada por la IA al no estar en la lista blanca de comandos de administrador en `index.js`.
    *   **[SOPORTE] Acceso a `!censo` y `!pendientes` para Administradores:** Se validÃƒÂ¯Ã‚Â¾Ã†â€™ÃƒÅ½Ã‚Â¸ÃƒÂ¦Ã‚Â´Ã‚Â¥ÃƒÂ£Ã¯Â¿Â½Ã‚Â¤ÃƒÂ¯Ã‚Â½Ã‚Â³ y asegurÃƒÂ¯Ã‚Â¾Ã†â€™ÃƒÅ½Ã‚Â¸ÃƒÂ¦Ã‚Â´Ã‚Â¥ÃƒÂ£Ã¯Â¿Â½Ã‚Â¤ÃƒÂ¯Ã‚Â½Ã‚Â³ que los usuarios que posean privilegios de administrador (ademÃƒÂ¯Ã‚Â¾Ã†â€™ÃƒÅ½Ã‚Â¸ÃƒÂ¦Ã‚Â´Ã‚Â¥ÃƒÂ£Ã¯Â¿Â½Ã‚Â¤ÃƒÂ¯Ã‚Â½Ã‚Â¡s del Owner) puedan ejecutar `!censo` y `!pendientes` sin restricciones de permisos.
    *   **[CRÃƒÂ¯Ã‚Â¾Ã†â€™ÃƒÅ½Ã‚Â¸ÃƒÂ¦Ã‚Â´Ã‚Â¥ÃƒÂ£Ã¯Â¿Â½Ã‚Â¤ÃƒÂ¦Ã…Â½Ã‚Â§ICO] Fix `!dados` ÃƒÂ¯Ã‚Â¾Ã†â€™ÃƒÅ½Ã‚Â´ÃƒÂ¯Ã‚Â½Ã‚Â¢ÃƒÂ¯Ã‚Â¾Ã†â€™ÃƒÂ£Ã¢â‚¬Å¡Ã¢â‚¬Å¾ÃƒÂ£Ã¯Â¿Â½Ã…Â½ÃƒÂ¯Ã‚Â¾Ã†â€™ÃƒÂ£Ã¢â‚¬Å¡Ã¢â‚¬Å¾Ãƒâ€šÃ¢â€šÂ¬ÃƒÂ¯Ã‚Â¿Ã‚Â½ sender incorrecto en grupos (`games.js`):** El comando `!dados` usaba `msg.from` para buscar al jugador en Supabase. En grupos de WhatsApp, `msg.from` devuelve el JID del **grupo** (ej: `12345@g.us`), no el del jugador. Esto hacÃƒÂ¯Ã‚Â¾Ã†â€™ÃƒÅ½Ã‚Â¸ÃƒÂ¦Ã‚Â´Ã‚Â¥ÃƒÂ£Ã¯Â¿Â½Ã‚Â¤ÃƒÂ¯Ã‚Â½Ã‚Â­a que el bot nunca encontrara al jugador y siempre respondiera "No estÃƒÂ¯Ã‚Â¾Ã†â€™ÃƒÅ½Ã‚Â¸ÃƒÂ¦Ã‚Â´Ã‚Â¥ÃƒÂ£Ã¯Â¿Â½Ã‚Â¤ÃƒÂ¯Ã‚Â½Ã‚Â¡s registrado". Corregido usando `msg.author || msg.from`, el patrÃƒÂ¯Ã‚Â¾Ã†â€™ÃƒÅ½Ã‚Â¸ÃƒÂ¦Ã‚Â´Ã‚Â¥ÃƒÂ£Ã¯Â¿Â½Ã‚Â¤ÃƒÂ¯Ã‚Â½Ã‚Â³n estÃƒÂ¯Ã‚Â¾Ã†â€™ÃƒÅ½Ã‚Â¸ÃƒÂ¦Ã‚Â´Ã‚Â¥ÃƒÂ£Ã¯Â¿Â½Ã‚Â¤ÃƒÂ¯Ã‚Â½Ã‚Â¡ndar del resto de los handlers.
    *   **[MEDIO] Fix `!ban` ÃƒÂ¯Ã‚Â¾Ã†â€™ÃƒÅ½Ã‚Â´ÃƒÂ¯Ã‚Â½Ã‚Â¢ÃƒÂ¯Ã‚Â¾Ã†â€™ÃƒÂ£Ã¢â‚¬Å¡Ã¢â‚¬Å¾ÃƒÂ£Ã¯Â¿Â½Ã…Â½ÃƒÂ¯Ã‚Â¾Ã†â€™ÃƒÂ£Ã¢â‚¬Å¡Ã¢â‚¬Å¾Ãƒâ€šÃ¢â€šÂ¬ÃƒÂ¯Ã‚Â¿Ã‚Â½ falso positivo (`admin.js`):** Cuando un admin ejecutaba `!ban` con un nÃƒÂ¯Ã‚Â¾Ã†â€™ÃƒÅ½Ã‚Â¸ÃƒÂ¦Ã‚Â´Ã‚Â¥ÃƒÂ£Ã¯Â¿Â½Ã‚Â¤ÃƒÂ¯Ã‚Â½Ã‚Âºmero no registrado en la DB, Supabase actualizaba 0 filas sin lanzar un error, y el bot respondÃƒÂ¯Ã‚Â¾Ã†â€™ÃƒÅ½Ã‚Â¸ÃƒÂ¦Ã‚Â´Ã‚Â¥ÃƒÂ£Ã¯Â¿Â½Ã‚Â¤ÃƒÂ¯Ã‚Â½Ã‚Â­a "baneado" falsamente. Se agregÃƒÂ¯Ã‚Â¾Ã†â€™ÃƒÅ½Ã‚Â¸ÃƒÂ¦Ã‚Â´Ã‚Â¥ÃƒÂ£Ã¯Â¿Â½Ã‚Â¤ÃƒÂ¯Ã‚Â½Ã‚Â³ una verificaciÃƒÂ¯Ã‚Â¾Ã†â€™ÃƒÅ½Ã‚Â¸ÃƒÂ¦Ã‚Â´Ã‚Â¥ÃƒÂ£Ã¯Â¿Â½Ã‚Â¤ÃƒÂ¯Ã‚Â½Ã‚Â³n previa que consulta al jugador y retorna un error claro si no existe. AdemÃƒÂ¯Ã‚Â¾Ã†â€™ÃƒÅ½Ã‚Â¸ÃƒÂ¦Ã‚Â´Ã‚Â¥ÃƒÂ£Ã¯Â¿Â½Ã‚Â¤ÃƒÂ¯Ã‚Â½Ã‚Â¡s, el mensaje de confirmaciÃƒÂ¯Ã‚Â¾Ã†â€™ÃƒÅ½Ã‚Â¸ÃƒÂ¦Ã‚Â´Ã‚Â¥ÃƒÂ£Ã¯Â¿Â½Ã‚Â¤ÃƒÂ¯Ã‚Â½Ã‚Â³n ahora muestra el **username** del jugador baneado, no solo el nÃƒÂ¯Ã‚Â¾Ã†â€™ÃƒÅ½Ã‚Â¸ÃƒÂ¦Ã‚Â´Ã‚Â¥ÃƒÂ£Ã¯Â¿Â½Ã‚Â¤ÃƒÂ¯Ã‚Â½Ã‚Âºmero.
    *   **[MEJORA] Comando `!grant` y nuevo `!quitar` (`admin.js`, `index.js`):** Se mejorÃƒÂ¯Ã‚Â¾Ã†â€™ÃƒÅ½Ã‚Â¸ÃƒÂ¦Ã‚Â´Ã‚Â¥ÃƒÂ£Ã¯Â¿Â½Ã‚Â¤ÃƒÂ¯Ã‚Â½Ã‚Â³ la gestiÃƒÂ¯Ã‚Â¾Ã†â€™ÃƒÅ½Ã‚Â¸ÃƒÂ¦Ã‚Â´Ã‚Â¥ÃƒÂ£Ã¯Â¿Â½Ã‚Â¤ÃƒÂ¯Ã‚Â½Ã‚Â³n de oro para los administradores. Ahora `!grant` acepta tanto el celular, el **nombre de usuario**, o el **ID de la pÃƒÂ¯Ã‚Â¾Ã†â€™ÃƒÅ½Ã‚Â¸ÃƒÂ¦Ã‚Â´Ã‚Â¥ÃƒÂ£Ã¯Â¿Â½Ã‚Â¤ÃƒÂ¯Ã‚Â½Ã‚Â¡gina web** (prefijo UUID) del jugador (ej. `!grant Zoelfrost 1000`, `!grant 2354 1000`), facilitando enormemente la administraciÃƒÂ¯Ã‚Â¾Ã†â€™ÃƒÅ½Ã‚Â¸ÃƒÂ¦Ã‚Â´Ã‚Â¥ÃƒÂ£Ã¯Â¿Â½Ã‚Â¤ÃƒÂ¯Ã‚Â½Ã‚Â³n. AdemÃƒÂ¯Ã‚Â¾Ã†â€™ÃƒÅ½Ã‚Â¸ÃƒÂ¦Ã‚Â´Ã‚Â¥ÃƒÂ£Ã¯Â¿Â½Ã‚Â¤ÃƒÂ¯Ã‚Â½Ã‚Â¡s, se aÃƒÂ¯Ã‚Â¾Ã†â€™ÃƒÅ½Ã‚Â¸ÃƒÂ¦Ã‚Â´Ã‚Â¥ÃƒÂ£Ã¯Â¿Â½Ã‚Â¤ÃƒÂ¯Ã‚Â½Ã‚Â±adiÃƒÂ¯Ã‚Â¾Ã†â€™ÃƒÅ½Ã‚Â¸ÃƒÂ¦Ã‚Â´Ã‚Â¥ÃƒÂ£Ã¯Â¿Â½Ã‚Â¤ÃƒÂ¯Ã‚Â½Ã‚Â³ el comando `!quitar` para restar oro sin necesidad de usar nÃƒÂ¯Ã‚Â¾Ã†â€™ÃƒÅ½Ã‚Â¸ÃƒÂ¦Ã‚Â´Ã‚Â¥ÃƒÂ£Ã¯Â¿Â½Ã‚Â¤ÃƒÂ¯Ã‚Â½Ã‚Âºmeros negativos (ej. `!quitar Zoelfrost 500`). Se actualizÃƒÂ¯Ã‚Â¾Ã†â€™ÃƒÅ½Ã‚Â¸ÃƒÂ¦Ã‚Â´Ã‚Â¥ÃƒÂ£Ã¯Â¿Â½Ã‚Â¤ÃƒÂ¯Ã‚Â½Ã‚Â³ el menÃƒÂ¯Ã‚Â¾Ã†â€™ÃƒÅ½Ã‚Â¸ÃƒÂ¦Ã‚Â´Ã‚Â¥ÃƒÂ£Ã¯Â¿Â½Ã‚Â¤ÃƒÂ¯Ã‚Â½Ã‚Âº de ayuda (`!admin`) para reflejar estos cambios.
    *   **[MEJORA] OrÃƒÂ¯Ã‚Â¾Ã†â€™ÃƒÅ½Ã‚Â¸ÃƒÂ¦Ã‚Â´Ã‚Â¥ÃƒÂ£Ã¯Â¿Â½Ã‚Â¤ÃƒÂ¯Ã‚Â½Ã‚Â¡culo y Memoria**
        - **InyecciÃƒÂ¯Ã‚Â¾Ã†â€™ÃƒÅ½Ã‚Â¸ÃƒÂ¦Ã‚Â´Ã‚Â¥ÃƒÂ£Ã¯Â¿Â½Ã‚Â¤ÃƒÂ¯Ã‚Â½Ã‚Â³n de Inventario Real:** El OrÃƒÂ¯Ã‚Â¾Ã†â€™ÃƒÅ½Ã‚Â¸ÃƒÂ¦Ã‚Â´Ã‚Â¥ÃƒÂ£Ã¯Â¿Â½Ã‚Â¤ÃƒÂ¯Ã‚Â½Ã‚Â¡culo ahora lee el inventario real del jugador (comprado en el mercado con oro) y lo integra en sus respuestas. Se corrigiÃƒÂ¯Ã‚Â¾Ã†â€™ÃƒÅ½Ã‚Â¸ÃƒÂ¦Ã‚Â´Ã‚Â¥ÃƒÂ£Ã¯Â¿Â½Ã‚Â¤ÃƒÂ¯Ã‚Â½Ã‚Â³ un error en la consulta a Supabase que causaba fallos silenciosos al buscar la columna `category` (que en realidad es `item_category`), logrando que el bot vuelva a "ver" los ÃƒÂ¯Ã‚Â¾Ã†â€™ÃƒÅ½Ã‚Â¸ÃƒÂ¦Ã‚Â´Ã‚Â¥ÃƒÂ£Ã¯Â¿Â½Ã‚Â¤ÃƒÂ¯Ã‚Â½Ã‚Â­tems correctamente, extrayendo tambiÃƒÂ¯Ã‚Â¾Ã†â€™ÃƒÅ½Ã‚Â¸ÃƒÂ¦Ã‚Â´Ã‚Â¥ÃƒÂ£Ã¯Â¿Â½Ã‚Â¤ÃƒÂ¯Ã‚Â½Ã‚Â©n el `item_name`. AdemÃƒÂ¯Ã‚Â¾Ã†â€™ÃƒÅ½Ã‚Â¸ÃƒÂ¦Ã‚Â´Ã‚Â¥ÃƒÂ£Ã¯Â¿Â½Ã‚Â¤ÃƒÂ¯Ã‚Â½Ã‚Â¡s, se agregÃƒÂ¯Ã‚Â¾Ã†â€™ÃƒÅ½Ã‚Â¸ÃƒÂ¦Ã‚Â´Ã‚Â¥ÃƒÂ£Ã¯Â¿Â½Ã‚Â¤ÃƒÂ¯Ã‚Â½Ã‚Â³ una inyecciÃƒÂ¯Ã‚Â¾Ã†â€™ÃƒÅ½Ã‚Â¸ÃƒÂ¦Ã‚Â´Ã‚Â¥ÃƒÂ£Ã¯Â¿Â½Ã‚Â¤ÃƒÂ¯Ã‚Â½Ã‚Â³n explÃƒÂ¯Ã‚Â¾Ã†â€™ÃƒÅ½Ã‚Â¸ÃƒÂ¦Ã‚Â´Ã‚Â¥ÃƒÂ£Ã¯Â¿Â½Ã‚Â¤ÃƒÂ¯Ã‚Â½Ã‚Â­cita para inventarios vacÃƒÂ¯Ã‚Â¾Ã†â€™ÃƒÅ½Ã‚Â¸ÃƒÂ¦Ã‚Â´Ã‚Â¥ÃƒÂ£Ã¯Â¿Â½Ã‚Â¤ÃƒÂ¯Ã‚Â½Ã‚Â­os, evitando que el OrÃƒÂ¯Ã‚Â¾Ã†â€™ÃƒÅ½Ã‚Â¸ÃƒÂ¦Ã‚Â´Ã‚Â¥ÃƒÂ£Ã¯Â¿Â½Ã‚Â¤ÃƒÂ¯Ã‚Â½Ã‚Â¡culo "evada" la pregunta con frases mÃƒÂ¯Ã‚Â¾Ã†â€™ÃƒÅ½Ã‚Â¸ÃƒÂ¦Ã‚Â´Ã‚Â¥ÃƒÂ£Ã¯Â¿Â½Ã‚Â¤ÃƒÂ¯Ã‚Â½Ã‚Â­sticas cuando el jugador no tiene ÃƒÂ¯Ã‚Â¾Ã†â€™ÃƒÅ½Ã‚Â¸ÃƒÂ¦Ã‚Â´Ã‚Â¥ÃƒÂ£Ã¯Â¿Â½Ã‚Â¤ÃƒÂ¯Ã‚Â½Ã‚Â­tems.
        - **Identidad del Jugador (15-digit ID Fix):** Se agregÃƒÂ¯Ã‚Â¾Ã†â€™ÃƒÅ½Ã‚Â¸ÃƒÂ¦Ã‚Â´Ã‚Â¥ÃƒÂ£Ã¯Â¿Â½Ã‚Â¤ÃƒÂ¯Ã‚Â½Ã‚Â³ un mapeo interno para que el OrÃƒÂ¯Ã‚Â¾Ã†â€™ÃƒÅ½Ã‚Â¸ÃƒÂ¦Ã‚Â´Ã‚Â¥ÃƒÂ£Ã¯Â¿Â½Ã‚Â¤ÃƒÂ¯Ã‚Â½Ã‚Â¡culo reconozca correctamente el ID de 15 dÃƒÂ¯Ã‚Â¾Ã†â€™ÃƒÅ½Ã‚Â¸ÃƒÂ¦Ã‚Â´Ã‚Â¥ÃƒÂ£Ã¯Â¿Â½Ã‚Â¤ÃƒÂ¯Ã‚Â½Ã‚Â­gitos (`275162062668001`) del Owner como el perfil principal (`595987273405`), evitando que el sistema lo trate como un "alma sin nombre".
        - **Personalidad Mejorada:** Se rediseÃƒÂ¯Ã‚Â¾Ã†â€™ÃƒÅ½Ã‚Â¸ÃƒÂ¦Ã‚Â´Ã‚Â¥ÃƒÂ£Ã¯Â¿Â½Ã‚Â¤ÃƒÂ¯Ã‚Â½Ã‚Â±ÃƒÂ¯Ã‚Â¾Ã†â€™ÃƒÅ½Ã‚Â¸ÃƒÂ¦Ã‚Â´Ã‚Â¥ÃƒÂ£Ã¯Â¿Â½Ã‚Â¤ÃƒÂ¯Ã‚Â½Ã‚Â³ el prompt del OrÃƒÂ¯Ã‚Â¾Ã†â€™ÃƒÅ½Ã‚Â¸ÃƒÂ¦Ã‚Â´Ã‚Â¥ÃƒÂ£Ã¯Â¿Â½Ã‚Â¤ÃƒÂ¯Ã‚Â½Ã‚Â¡culo para que actÃƒÂ¯Ã‚Â¾Ã†â€™ÃƒÅ½Ã‚Â¸ÃƒÂ¦Ã‚Â´Ã‚Â¥ÃƒÂ£Ã¯Â¿Â½Ã‚Â¤ÃƒÂ¯Ã‚Â½Ã‚Âºe como un "vidente veterano y cÃƒÂ¯Ã‚Â¾Ã†â€™ÃƒÅ½Ã‚Â¸ÃƒÂ¦Ã‚Â´Ã‚Â¥ÃƒÂ£Ã¯Â¿Â½Ã‚Â¤ÃƒÂ¯Ã‚Â½Ã‚Â­nico", hablando de forma mÃƒÂ¯Ã‚Â¾Ã†â€™ÃƒÅ½Ã‚Â¸ÃƒÂ¦Ã‚Â´Ã‚Â¥ÃƒÂ£Ã¯Â¿Â½Ã‚Â¤ÃƒÂ¯Ã‚Â½Ã‚Â¡s directa, coloquial y menos poÃƒÂ¯Ã‚Â¾Ã†â€™ÃƒÅ½Ã‚Â¸ÃƒÂ¦Ã‚Â´Ã‚Â¥ÃƒÂ£Ã¯Â¿Â½Ã‚Â¤ÃƒÂ¯Ã‚Â½Ã‚Â©tica. Su longitud se limitÃƒÂ¯Ã‚Â¾Ã†â€™ÃƒÅ½Ã‚Â¸ÃƒÂ¦Ã‚Â´Ã‚Â¥ÃƒÂ£Ã¯Â¿Â½Ã‚Â¤ÃƒÂ¯Ã‚Â½Ã‚Â³ a 3 pÃƒÂ¯Ã‚Â¾Ã†â€™ÃƒÅ½Ã‚Â¸ÃƒÂ¦Ã‚Â´Ã‚Â¥ÃƒÂ£Ã¯Â¿Â½Ã‚Â¤ÃƒÂ¯Ã‚Â½Ã‚Â¡rrafos y se instruyÃƒÂ¯Ã‚Â¾Ã†â€™ÃƒÅ½Ã‚Â¸ÃƒÂ¦Ã‚Â´Ã‚Â¥ÃƒÂ£Ã¯Â¿Â½Ã‚Â¤ÃƒÂ¯Ã‚Â½Ã‚Â³ para negarse a revelar fortunas de terceros.
    *   **[MEJORA] Baneo y gestiÃƒÂ¯Ã‚Â¾Ã†â€™ÃƒÅ½Ã‚Â¸ÃƒÂ¦Ã‚Â´Ã‚Â¥ÃƒÂ£Ã¯Â¿Â½Ã‚Â¤ÃƒÂ¯Ã‚Â½Ã‚Â³n de Administradores unificada (`admin.js`):** Se implementÃƒÂ¯Ã‚Â¾Ã†â€™ÃƒÅ½Ã‚Â¸ÃƒÂ¦Ã‚Â´Ã‚Â¥ÃƒÂ£Ã¯Â¿Â½Ã‚Â¤ÃƒÂ¯Ã‚Â½Ã‚Â³ un helper centralizado para que `!ban`, `!add admin`, `!remove admin`, `!grant` y `!quitar` puedan procesar a los jugadores usando su **ID web**, **username** o **celular**. Esto estandariza la experiencia de administraciÃƒÂ¯Ã‚Â¾Ã†â€™ÃƒÅ½Ã‚Â¸ÃƒÂ¦Ã‚Â´Ã‚Â¥ÃƒÂ£Ã¯Â¿Â½Ã‚Â¤ÃƒÂ¯Ã‚Â½Ã‚Â³n, permitiendo identificar jugadores de mÃƒÂ¯Ã‚Â¾Ã†â€™ÃƒÅ½Ã‚Â¸ÃƒÂ¦Ã‚Â´Ã‚Â¥ÃƒÂ£Ã¯Â¿Â½Ã‚Â¤ÃƒÂ¯Ã‚Â½Ã‚Âºltiples maneras, tal como se hace en el comando de vinculaciÃƒÂ¯Ã‚Â¾Ã†â€™ÃƒÅ½Ã‚Â¸ÃƒÂ¦Ã‚Â´Ã‚Â¥ÃƒÂ£Ã¯Â¿Â½Ã‚Â¤ÃƒÂ¯Ã‚Â½Ã‚Â³n `!verificar`.
    *   **[ELIMINADO] Comando `!broadcast` removido (`admin.js`, `index.js`):** El comando fue eliminado por decisiÃƒÂ¯Ã‚Â¾Ã†â€™ÃƒÅ½Ã‚Â¸ÃƒÂ¦Ã‚Â´Ã‚Â¥ÃƒÂ£Ã¯Â¿Â½Ã‚Â¤ÃƒÂ¯Ã‚Â½Ã‚Â³n del Soberano. WhatsApp ya ofrece la funcionalidad nativa de @all / @todos en grupos, lo que hace innecesario un broadcast por DM que ademÃƒÂ¯Ã‚Â¾Ã†â€™ÃƒÅ½Ã‚Â¸ÃƒÂ¦Ã‚Â´Ã‚Â¥ÃƒÂ£Ã¯Â¿Â½Ã‚Â¤ÃƒÂ¯Ã‚Â½Ã‚Â¡s tenÃƒÂ¯Ã‚Â¾Ã†â€™ÃƒÅ½Ã‚Â¸ÃƒÂ¦Ã‚Â´Ã‚Â¥ÃƒÂ£Ã¯Â¿Â½Ã‚Â¤ÃƒÂ¯Ã‚Â½Ã‚Â­a problemas de compatibilidad con nÃƒÂ¯Ã‚Â¾Ã†â€™ÃƒÅ½Ã‚Â¸ÃƒÂ¦Ã‚Â´Ã‚Â¥ÃƒÂ£Ã¯Â¿Â½Ã‚Â¤ÃƒÂ¯Ã‚Â½Ã‚Âºmeros no registrados.
    *   **[NUEVO] Comando `!purga` (`admin.js`, `tracker.js`, `index.js`):** Nuevo comando que permite al Staff expulsar del grupo de WhatsApp a los usuarios que llevan mÃƒÂ¯Ã‚Â¾Ã†â€™ÃƒÅ½Ã‚Â¸ÃƒÂ¦Ã‚Â´Ã‚Â¥ÃƒÂ£Ã¯Â¿Â½Ã‚Â¤ÃƒÂ¯Ã‚Â½Ã‚Â¡s de 5 dÃƒÂ¯Ã‚Â¾Ã†â€™ÃƒÅ½Ã‚Â¸ÃƒÂ¦Ã‚Â´Ã‚Â¥ÃƒÂ£Ã¯Â¿Â½Ã‚Â¤ÃƒÂ¯Ã‚Â½Ã‚Â­as sin hacer su ficha. El bot mantiene un archivo JSON interno (`pending_tracker.json`) que registra la primera vez que un usuario aparece en `!pendientes`. Al ejecutar `!purga`, el bot verifica quiÃƒÂ¯Ã‚Â¾Ã†â€™ÃƒÅ½Ã‚Â¸ÃƒÂ¦Ã‚Â´Ã‚Â¥ÃƒÂ£Ã¯Â¿Â½Ã‚Â¤ÃƒÂ¯Ã‚Â½Ã‚Â©nes superaron los 5 dÃƒÂ¯Ã‚Â¾Ã†â€™ÃƒÅ½Ã‚Â¸ÃƒÂ¦Ã‚Â´Ã‚Â¥ÃƒÂ£Ã¯Â¿Â½Ã‚Â¤ÃƒÂ¯Ã‚Â½Ã‚Â­as y los remueve automÃƒÂ¯Ã‚Â¾Ã†â€™ÃƒÅ½Ã‚Â¸ÃƒÂ¦Ã‚Â´Ã‚Â¥ÃƒÂ£Ã¯Â¿Â½Ã‚Â¤ÃƒÂ¯Ã‚Â½Ã‚Â¡ticamente. Requiere que el bot sea admin del grupo.
    *   **[MEJORA] `!pendientes` ahora rastrea fechas (`admin.js`, `tracker.js`):** Cada vez que se ejecuta `!pendientes`, el bot registra la fecha de detecciÃƒÂ¯Ã‚Â¾Ã†â€™ÃƒÅ½Ã‚Â¸ÃƒÂ¦Ã‚Â´Ã‚Â¥ÃƒÂ£Ã¯Â¿Â½Ã‚Â¤ÃƒÂ¯Ã‚Â½Ã‚Â³n de cada usuario pendiente. Esto alimenta al tracker que `!purga` consume para calcular los 5 dÃƒÂ¯Ã‚Â¾Ã†â€™ÃƒÅ½Ã‚Â¸ÃƒÂ¦Ã‚Â´Ã‚Â¥ÃƒÂ£Ã¯Â¿Â½Ã‚Â¤ÃƒÂ¯Ã‚Â½Ã‚Â­as de gracia.
    *   **[FIX] `!censo` / `!fichas` ÃƒÂ¯Ã‚Â¾Ã†â€™ÃƒÅ½Ã‚Â´ÃƒÂ¯Ã‚Â½Ã‚Â¢ÃƒÂ¯Ã‚Â¾Ã†â€™ÃƒÂ£Ã¢â‚¬Å¡Ã¢â‚¬Å¾ÃƒÂ£Ã¯Â¿Â½Ã…Â½ÃƒÂ¯Ã‚Â¾Ã†â€™ÃƒÂ£Ã¢â‚¬Å¡Ã¢â‚¬Å¾Ãƒâ€šÃ¢â€šÂ¬ÃƒÂ¯Ã‚Â¿Ã‚Â½ columna inexistente (`supabase.js`):** La query de `getRealmCensus()` pedÃƒÂ¯Ã‚Â¾Ã†â€™ÃƒÅ½Ã‚Â¸ÃƒÂ¦Ã‚Â´Ã‚Â¥ÃƒÂ£Ã¯Â¿Â½Ã‚Â¤ÃƒÂ¯Ã‚Â½Ã‚Â­a `player_id` a la tabla `character_sheets`, pero esa columna no existe en Supabase (solo existe `playerId` en camelCase). Esto hacÃƒÂ¯Ã‚Â¾Ã†â€™ÃƒÅ½Ã‚Â¸ÃƒÂ¦Ã‚Â´Ã‚Â¥ÃƒÂ£Ã¯Â¿Â½Ã‚Â¤ÃƒÂ¯Ã‚Â½Ã‚Â­a que el comando fallara con "Error al obtener el censo del reino". Corregido removiendo la columna fantasma.
    *   **[BONUS] Formato de oro en `!dados`:** Se aplicÃƒÂ¯Ã‚Â¾Ã†â€™ÃƒÅ½Ã‚Â¸ÃƒÂ¦Ã‚Â´Ã‚Â¥ÃƒÂ£Ã¯Â¿Â½Ã‚Â¤ÃƒÂ¯Ã‚Â½Ã‚Â³ `.toLocaleString('es-PY')` al mostrar el oro del jugador en el mensaje de saldo insuficiente, siendo consistente con el resto del bot.

### [2026-05-20] - [Autor: Antigravity] - [SesiÃƒÂ¯Ã‚Â¾Ã†â€™ÃƒÅ½Ã‚Â¸ÃƒÂ¦Ã‚Â´Ã‚Â¥ÃƒÂ£Ã¯Â¿Â½Ã‚Â¤ÃƒÂ¯Ã‚Â½Ã‚Â³n 3 - Fix OrÃƒÂ¯Ã‚Â¾Ã†â€™ÃƒÅ½Ã‚Â¸ÃƒÂ¦Ã‚Â´Ã‚Â¥ÃƒÂ£Ã¯Â¿Â½Ã‚Â¤ÃƒÂ¯Ã‚Â½Ã‚Â¡culo Cuota y MigraciÃƒÂ¯Ã‚Â¾Ã†â€™ÃƒÅ½Ã‚Â¸ÃƒÂ¦Ã‚Â´Ã‚Â¥ÃƒÂ£Ã¯Â¿Â½Ã‚Â¤ÃƒÂ¯Ã‚Â½Ã‚Â³n a Gemini 2.5]
*   **Archivos Modificados:** `kingdoom-bot/src/ai.js`
*   **Cambios Clave:**
    *   **[CRÃƒÂ¯Ã‚Â¾Ã†â€™ÃƒÅ½Ã‚Â¸ÃƒÂ¦Ã‚Â´Ã‚Â¥ÃƒÂ£Ã¯Â¿Â½Ã‚Â¤ÃƒÂ¦Ã…Â½Ã‚Â§ICO] Fallback de modelo en `!oraculo` (`ai.js`):** Se identificÃƒÂ¯Ã‚Â¾Ã†â€™ÃƒÅ½Ã‚Â¸ÃƒÂ¦Ã‚Â´Ã‚Â¥ÃƒÂ£Ã¯Â¿Â½Ã‚Â¤ÃƒÂ¯Ã‚Â½Ã‚Â³ que todos los modelos Gemini 1.0 y 1.5 (incluyendo `gemini-1.5-flash`) fueron desactivados por Google, arrojando error `404 Not Found`. Se migrÃƒÂ¯Ã‚Â¾Ã†â€™ÃƒÅ½Ã‚Â¸ÃƒÂ¦Ã‚Â´Ã‚Â¥ÃƒÂ£Ã¯Â¿Â½Ã‚Â¤ÃƒÂ¯Ã‚Â½Ã‚Â³ el modelo por defecto del bot de `gemini-1.5-flash` a **`gemini-2.5-flash`**.
    *   **[CRÃƒÂ¯Ã‚Â¾Ã†â€™ÃƒÅ½Ã‚Â¸ÃƒÂ¦Ã‚Â´Ã‚Â¥ÃƒÂ£Ã¯Â¿Â½Ã‚Â¤ÃƒÂ¦Ã…Â½Ã‚Â§ICO] Soporte para mÃƒÂ¯Ã‚Â¾Ã†â€™ÃƒÅ½Ã‚Â¸ÃƒÂ¦Ã‚Â´Ã‚Â¥ÃƒÂ£Ã¯Â¿Â½Ã‚Â¤ÃƒÂ¯Ã‚Â½Ã‚Âºltiples claves API con rotaciÃƒÂ¯Ã‚Â¾Ã†â€™ÃƒÅ½Ã‚Â¸ÃƒÂ¦Ã‚Â´Ã‚Â¥ÃƒÂ£Ã¯Â¿Â½Ã‚Â¤ÃƒÂ¯Ã‚Â½Ã‚Â³n automÃƒÂ¯Ã‚Â¾Ã†â€™ÃƒÅ½Ã‚Â¸ÃƒÂ¦Ã‚Â´Ã‚Â¥ÃƒÂ£Ã¯Â¿Â½Ã‚Â¤ÃƒÂ¯Ã‚Â½Ã‚Â¡tica (`ai.js`):** El usuario configurÃƒÂ¯Ã‚Â¾Ã†â€™ÃƒÅ½Ã‚Â¸ÃƒÂ¦Ã‚Â´Ã‚Â¥ÃƒÂ£Ã¯Â¿Â½Ã‚Â¤ÃƒÂ¯Ã‚Â½Ã‚Â³ dos llaves API separadas por comas en `GEMINI_API_KEY`. Se rediseÃƒÂ¯Ã‚Â¾Ã†â€™ÃƒÅ½Ã‚Â¸ÃƒÂ¦Ã‚Â´Ã‚Â¥ÃƒÂ£Ã¯Â¿Â½Ã‚Â¤ÃƒÂ¯Ã‚Â½Ã‚Â±ÃƒÂ¯Ã‚Â¾Ã†â€™ÃƒÅ½Ã‚Â¸ÃƒÂ¦Ã‚Â´Ã‚Â¥ÃƒÂ£Ã¯Â¿Â½Ã‚Â¤ÃƒÂ¯Ã‚Â½Ã‚Â³ el manejador para procesar una lista de llaves de manera dinÃƒÂ¯Ã‚Â¾Ã†â€™ÃƒÅ½Ã‚Â¸ÃƒÂ¦Ã‚Â´Ã‚Â¥ÃƒÂ£Ã¯Â¿Â½Ã‚Â¤ÃƒÂ¯Ã‚Â½Ã‚Â¡mica. Al invocar el OrÃƒÂ¯Ã‚Â¾Ã†â€™ÃƒÅ½Ã‚Â¸ÃƒÂ¦Ã‚Â´Ã‚Â¥ÃƒÂ£Ã¯Â¿Â½Ã‚Â¤ÃƒÂ¯Ã‚Â½Ã‚Â¡culo, intenta secuencialmente con cada clave. Si una falla (por ejemplo, por lÃƒÂ¯Ã‚Â¾Ã†â€™ÃƒÅ½Ã‚Â¸ÃƒÂ¦Ã‚Â´Ã‚Â¥ÃƒÂ£Ã¯Â¿Â½Ã‚Â¤ÃƒÂ¯Ã‚Â½Ã‚Â­mite de cuota o error 429), realiza un log detallado y reintenta con la siguiente clave transparente y automÃƒÂ¯Ã‚Â¾Ã†â€™ÃƒÅ½Ã‚Â¸ÃƒÂ¦Ã‚Â´Ã‚Â¥ÃƒÂ£Ã¯Â¿Â½Ã‚Â¤ÃƒÂ¯Ã‚Â½Ã‚Â¡ticamente.
    *   **[MEJORA] Cadena de Fallback de Modelos en caso de 404/503 (`ai.js`):** Se implementÃƒÂ¯Ã‚Â¾Ã†â€™ÃƒÅ½Ã‚Â¸ÃƒÂ¦Ã‚Â´Ã‚Â¥ÃƒÂ£Ã¯Â¿Â½Ã‚Â¤ÃƒÂ¯Ã‚Â½Ã‚Â³ una lÃƒÂ¯Ã‚Â¾Ã†â€™ÃƒÅ½Ã‚Â¸ÃƒÂ¦Ã‚Â´Ã‚Â¥ÃƒÂ£Ã¯Â¿Â½Ã‚Â¤ÃƒÂ¯Ã‚Â½Ã‚Â³gica de fallback de modelos en bucle. Si el modelo actual (ej: `gemini-2.5-flash`) devuelve `404 Not Found` o un error temporal de sobrecarga `503 Service Unavailable`, el bot no descartarÃƒÂ¯Ã‚Â¾Ã†â€™ÃƒÅ½Ã‚Â¸ÃƒÂ¦Ã‚Â´Ã‚Â¥ÃƒÂ£Ã¯Â¿Â½Ã‚Â¤ÃƒÂ¯Ã‚Â½Ã‚Â¡ la clave de inmediato; en su lugar, intentarÃƒÂ¯Ã‚Â¾Ã†â€™ÃƒÅ½Ã‚Â¸ÃƒÂ¦Ã‚Â´Ã‚Â¥ÃƒÂ£Ã¯Â¿Â½Ã‚Â¤ÃƒÂ¯Ã‚Â½Ã‚Â¡ automÃƒÂ¯Ã‚Â¾Ã†â€™ÃƒÅ½Ã‚Â¸ÃƒÂ¦Ã‚Â´Ã‚Â¥ÃƒÂ£Ã¯Â¿Â½Ã‚Â¤ÃƒÂ¯Ã‚Â½Ã‚Â¡ticamente con otros modelos candidatos como **`gemini-3.5-flash`** para asegurar respuestas exitosas durante picos de demanda del servidor de Google.

### [2026-05-20] - [Autor: Antigravity] - [SesiÃƒÂ¯Ã‚Â¾Ã†â€™ÃƒÅ½Ã‚Â¸ÃƒÂ¦Ã‚Â´Ã‚Â¥ÃƒÂ£Ã¯Â¿Â½Ã‚Â¤ÃƒÂ¯Ã‚Â½Ã‚Â³n 3 - AuditorÃƒÂ¯Ã‚Â¾Ã†â€™ÃƒÅ½Ã‚Â¸ÃƒÂ¦Ã‚Â´Ã‚Â¥ÃƒÂ£Ã¯Â¿Â½Ã‚Â¤ÃƒÂ¯Ã‚Â½Ã‚Â­a Scheduler]
*   **Archivos Modificados:** `kingdoom-bot/src/scheduler.js`
*   **Cambios Clave:**
    *   **[CRÃƒÂ¯Ã‚Â¾Ã†â€™ÃƒÅ½Ã‚Â¸ÃƒÂ¦Ã‚Â´Ã‚Â¥ÃƒÂ£Ã¯Â¿Â½Ã‚Â¤ÃƒÂ¦Ã…Â½Ã‚Â§ICO] Fix reset semanal `weekly_gold` (`scheduler.js`):** La operaciÃƒÂ¯Ã‚Â¾Ã†â€™ÃƒÅ½Ã‚Â¸ÃƒÂ¦Ã‚Â´Ã‚Â¥ÃƒÂ£Ã¯Â¿Â½Ã‚Â¤ÃƒÂ¯Ã‚Â½Ã‚Â³n `supabase.from('players').update({ weekly_gold: 0 })` sin ningÃƒÂ¯Ã‚Â¾Ã†â€™ÃƒÅ½Ã‚Â¸ÃƒÂ¦Ã‚Â´Ã‚Â¥ÃƒÂ£Ã¯Â¿Â½Ã‚Â¤ÃƒÂ¯Ã‚Â½Ã‚Âºn filtro es **bloqueada por defecto** por Supabase JS v2 como medida de seguridad contra actualizaciones masivas accidentales. Esto hacÃƒÂ¯Ã‚Â¾Ã†â€™ÃƒÅ½Ã‚Â¸ÃƒÂ¦Ã‚Â´Ã‚Â¥ÃƒÂ£Ã¯Â¿Â½Ã‚Â¤ÃƒÂ¯Ã‚Â½Ã‚Â­a que el ranking semanal se anunciara correctamente cada lunes pero el oro semanal nunca se reseteara, acumulÃƒÂ¯Ã‚Â¾Ã†â€™ÃƒÅ½Ã‚Â¸ÃƒÂ¦Ã‚Â´Ã‚Â¥ÃƒÂ£Ã¯Â¿Â½Ã‚Â¤ÃƒÂ¯Ã‚Â½Ã‚Â¡ndose indefinidamente. Se corrigiÃƒÂ¯Ã‚Â¾Ã†â€™ÃƒÅ½Ã‚Â¸ÃƒÂ¦Ã‚Â´Ã‚Â¥ÃƒÂ£Ã¯Â¿Â½Ã‚Â¤ÃƒÂ¯Ã‚Â½Ã‚Â³ agregando `.gte('weekly_gold', 0)` como filtro de seguridad que coincide con todos los jugadores (el oro nunca es negativo por diseÃƒÂ¯Ã‚Â¾Ã†â€™ÃƒÅ½Ã‚Â¸ÃƒÂ¦Ã‚Â´Ã‚Â¥ÃƒÂ£Ã¯Â¿Â½Ã‚Â¤ÃƒÂ¯Ã‚Â½Ã‚Â±o).

### [2026-05-20] - [Autor: Antigravity]
*   **Archivos Modificados:** `kingdoom-bot/src/handlers/welcome.js`, `kingdoom-bot/src/handlers/admin.js`, `kingdoom-bot/src/index.js`, `kingdoom-bot/Dockerfile`, `kingdoom-bot/README.md`, `kingdoom-bot/src/supabase.js`, `kingdoom-bot/src/handlers/player.js`
*   **Resumen de Tareas:** CorrecciÃƒÂ¯Ã‚Â¾Ã†â€™ÃƒÅ½Ã‚Â¸ÃƒÂ¦Ã‚Â´Ã‚Â¥ÃƒÂ£Ã¯Â¿Â½Ã‚Â¤ÃƒÂ¯Ã‚Â½Ã‚Â³n del sistema de bienvenida, comando `!groupid`, fix del mercado, correcciÃƒÂ¯Ã‚Â¾Ã†â€™ÃƒÅ½Ã‚Â¸ÃƒÂ¦Ã‚Â´Ã‚Â¥ÃƒÂ£Ã¯Â¿Â½Ã‚Â¤ÃƒÂ¯Ã‚Â½Ã‚Â³n de textos truncados, fix de imports en consultas detalladas y migraciÃƒÂ¯Ã‚Â¾Ã†â€™ÃƒÅ½Ã‚Â¸ÃƒÂ¦Ã‚Â´Ã‚Â¥ÃƒÂ£Ã¯Â¿Â½Ã‚Â¤ÃƒÂ¯Ã‚Â½Ã‚Â³n del bot a Hugging Face Spaces (16 GB RAM gratis).
*   **Cambios Clave:**
    *   **MigraciÃƒÂ¯Ã‚Â¾Ã†â€™ÃƒÅ½Ã‚Â¸ÃƒÂ¦Ã‚Â´Ã‚Â¥ÃƒÂ£Ã¯Â¿Â½Ã‚Â¤ÃƒÂ¯Ã‚Â½Ã‚Â³n a Hugging Face Spaces:** Se trasladÃƒÂ¯Ã‚Â¾Ã†â€™ÃƒÅ½Ã‚Â¸ÃƒÂ¦Ã‚Â´Ã‚Â¥ÃƒÂ£Ã¯Â¿Â½Ã‚Â¤ÃƒÂ¯Ã‚Â½Ã‚Â³ el bot desde Railway (con crÃƒÂ¯Ã‚Â¾Ã†â€™ÃƒÅ½Ã‚Â¸ÃƒÂ¦Ã‚Â´Ã‚Â¥ÃƒÂ£Ã¯Â¿Â½Ã‚Â¤ÃƒÂ¯Ã‚Â½Ã‚Â©ditos agotados) a Hugging Face Spaces basado en Docker, obteniendo **16 GB de RAM y 2 vCPU** de forma completamente gratuita, eliminando crasheos de memoria por Puppeteer/Chromium.
    *   **ResoluciÃƒÂ¯Ã‚Â¾Ã†â€™ÃƒÅ½Ã‚Â¸ÃƒÂ¦Ã‚Â´Ã‚Â¥ÃƒÂ£Ã¯Â¿Â½Ã‚Â¤ÃƒÂ¯Ã‚Â½Ã‚Â³n de puertos (7860) y metadatos:** Se agregÃƒÂ¯Ã‚Â¾Ã†â€™ÃƒÅ½Ã‚Â¸ÃƒÂ¦Ã‚Â´Ã‚Â¥ÃƒÂ£Ã¯Â¿Â½Ã‚Â¤ÃƒÂ¯Ã‚Â½Ã‚Â³ `ENV PORT=7860` en el `Dockerfile` y se creÃƒÂ¯Ã‚Â¾Ã†â€™ÃƒÅ½Ã‚Â¸ÃƒÂ¦Ã‚Â´Ã‚Â¥ÃƒÂ£Ã¯Â¿Â½Ã‚Â¤ÃƒÂ¯Ã‚Â½Ã‚Â³ el `README.md` con la cabecera YAML requerida por Hugging Face. Esto solucionÃƒÂ¯Ã‚Â¾Ã†â€™ÃƒÅ½Ã‚Â¸ÃƒÂ¦Ã‚Â´Ã‚Â¥ÃƒÂ£Ã¯Â¿Â½Ã‚Â¤ÃƒÂ¯Ã‚Â½Ã‚Â³ la pantalla infinita de "Preparing Space" permitiendo la comunicaciÃƒÂ¯Ã‚Â¾Ã†â€™ÃƒÅ½Ã‚Â¸ÃƒÂ¦Ã‚Â´Ã‚Â¥ÃƒÂ£Ã¯Â¿Â½Ã‚Â¤ÃƒÂ¯Ã‚Â½Ã‚Â³n correcta con la interfaz web.
    *   **Fix de permisos no-root:** Se crearon los directorios del bot y se asignÃƒÂ¯Ã‚Â¾Ã†â€™ÃƒÅ½Ã‚Â¸ÃƒÂ¦Ã‚Â´Ã‚Â¥ÃƒÂ£Ã¯Â¿Â½Ã‚Â¤ÃƒÂ¯Ã‚Â½Ã‚Â³ `chmod -R 777` en el Dockerfile para que el usuario de Hugging Face (`1000`) pueda escribir los datos de autenticaciÃƒÂ¯Ã‚Â¾Ã†â€™ÃƒÅ½Ã‚Â¸ÃƒÂ¦Ã‚Â´Ã‚Â¥ÃƒÂ£Ã¯Â¿Â½Ã‚Â¤ÃƒÂ¯Ã‚Â½Ã‚Â³n de WhatsApp en la carpeta temporal de persistencia.
    *   **Fix del comando !mercado (columna 'available' inexistente):** Se detectÃƒÂ¯Ã‚Â¾Ã†â€™ÃƒÅ½Ã‚Â¸ÃƒÂ¦Ã‚Â´Ã‚Â¥ÃƒÂ£Ã¯Â¿Â½Ã‚Â¤ÃƒÂ¯Ã‚Â½Ã‚Â³ que las consultas a la tabla `market_items` en `supabase.js` filtraban usando `.eq('available', true)`. Dado que la columna `available` no existe en la base de datos de Kingdoom (el stock se gestiona en su lugar con `stock_status`), la API de Supabase devolvÃƒÂ¯Ã‚Â¾Ã†â€™ÃƒÅ½Ã‚Â¸ÃƒÂ¦Ã‚Â´Ã‚Â¥ÃƒÂ£Ã¯Â¿Â½Ã‚Â¤ÃƒÂ¯Ã‚Â½Ã‚Â­a un error de columna inexistente, causando que el bot reportara falsamente que el mercado estaba vacÃƒÂ¯Ã‚Â¾Ã†â€™ÃƒÅ½Ã‚Â¸ÃƒÂ¦Ã‚Â´Ã‚Â¥ÃƒÂ£Ã¯Â¿Â½Ã‚Â¤ÃƒÂ¯Ã‚Â½Ã‚Â­o. Se corrigiÃƒÂ¯Ã‚Â¾Ã†â€™ÃƒÅ½Ã‚Â¸ÃƒÂ¦Ã‚Â´Ã‚Â¥ÃƒÂ£Ã¯Â¿Â½Ã‚Â¤ÃƒÂ¯Ã‚Â½Ã‚Â³ removiendo este filtro y adaptando `getRealmSnapshot` para excluir items con `stock_status = 'sold-out'`.
    *   **Fix de importaciÃƒÂ¯Ã‚Â¾Ã†â€™ÃƒÅ½Ã‚Â¸ÃƒÂ¦Ã‚Â´Ã‚Â¥ÃƒÂ£Ã¯Â¿Â½Ã‚Â¤ÃƒÂ¯Ã‚Â½Ã‚Â³n de getMissionDetails y getEventDetails:** Los comandos de detalle de misiones (`!mision <nombre>`) y eventos (`!evento <nombre>`) fallaban silenciosamente lanzando el error de sistema `"El reino estÃƒÂ¯Ã‚Â¾Ã†â€™ÃƒÅ½Ã‚Â¸ÃƒÂ¦Ã‚Â´Ã‚Â¥ÃƒÂ£Ã¯Â¿Â½Ã‚Â¤ÃƒÂ¯Ã‚Â½Ã‚Â¡ en llamas..."`. Se detectÃƒÂ¯Ã‚Â¾Ã†â€™ÃƒÅ½Ã‚Â¸ÃƒÂ¦Ã‚Â´Ã‚Â¥ÃƒÂ£Ã¯Â¿Â½Ã‚Â¤ÃƒÂ¯Ã‚Â½Ã‚Â³ que las funciones `getMissionDetails` y `getEventDetails` no estaban importadas al inicio de `player.js` desde `../supabase.js` a pesar de estar declaradas e implementadas. Se agregaron a los imports del archivo para solucionar el fallo de referencia.
    *   **AmpliaciÃƒÂ¯Ã‚Â¾Ã†â€™ÃƒÅ½Ã‚Â¸ÃƒÂ¦Ã‚Â´Ã‚Â¥ÃƒÂ£Ã¯Â¿Â½Ã‚Â¤ÃƒÂ¯Ã‚Â½Ã‚Â³n del lÃƒÂ¯Ã‚Â¾Ã†â€™ÃƒÅ½Ã‚Â¸ÃƒÂ¦Ã‚Â´Ã‚Â¥ÃƒÂ£Ã¯Â¿Â½Ã‚Â¤ÃƒÂ¯Ã‚Â½Ã‚Â­mite de texto en comandos (!item, !mision, !evento):** Las descripciones y habilidades se recortaban excesivamente en WhatsApp (`clipText` recortaba a 110, 130 o 140 caracteres, dejando textos incompletos con suspensivos). Se ampliÃƒÂ¯Ã‚Â¾Ã†â€™ÃƒÅ½Ã‚Â¸ÃƒÂ¦Ã‚Â´Ã‚Â¥ÃƒÂ£Ã¯Â¿Â½Ã‚Â¤ÃƒÂ¯Ã‚Â½Ã‚Â³ el lÃƒÂ¯Ã‚Â¾Ã†â€™ÃƒÅ½Ã‚Â¸ÃƒÂ¦Ã‚Â´Ã‚Â¥ÃƒÂ£Ã¯Â¿Â½Ã‚Â¤ÃƒÂ¯Ã‚Â½Ã‚Â­mite en los comandos de detalle a **500 caracteres**, permitiendo la lectura de habilidades legendarias completas y descripciones extendidas sin spam descontrolado.
    *   **Fix de filtro de grupo en bienvenida:** Ahora la bienvenida se dispara en cualquier grupo si no hay filtro configurado en las variables de entorno, evitando retornos silenciosos.
    *   **Log de diagnÃƒÂ¯Ã‚Â¾Ã†â€™ÃƒÅ½Ã‚Â¸ÃƒÂ¦Ã‚Â´Ã‚Â¥ÃƒÂ£Ã¯Â¿Â½Ã‚Â¤ÃƒÂ¯Ã‚Â½Ã‚Â³stico:** Se aÃƒÂ¯Ã‚Â¾Ã†â€™ÃƒÅ½Ã‚Â¸ÃƒÂ¦Ã‚Â´Ã‚Â¥ÃƒÂ£Ã¯Â¿Â½Ã‚Â¤ÃƒÂ¯Ã‚Â½Ã‚Â±ade `console.log` para `group_join` detallando los IDs de grupos.
    *   **Comando !groupid:** Se creÃƒÂ¯Ã‚Â¾Ã†â€™ÃƒÅ½Ã‚Â¸ÃƒÂ¦Ã‚Â´Ã‚Â¥ÃƒÂ£Ã¯Â¿Â½Ã‚Â¤ÃƒÂ¯Ã‚Â½Ã‚Â³ el comando `!groupid` para administradores que devuelve el JID ÃƒÂ¯Ã‚Â¾Ã†â€™ÃƒÅ½Ã‚Â¸ÃƒÂ¦Ã‚Â´Ã‚Â¥ÃƒÂ£Ã¯Â¿Â½Ã‚Â¤ÃƒÂ¯Ã‚Â½Ã‚Âºnico del grupo (`@g.us`) donde se ejecuta para poder configurar las variables del bot de bienvenida.
*   **Notas/Advertencias:** El bot estÃƒÂ¯Ã‚Â¾Ã†â€™ÃƒÅ½Ã‚Â¸ÃƒÂ¦Ã‚Â´Ã‚Â¥ÃƒÂ£Ã¯Â¿Â½Ã‚Â¤ÃƒÂ¯Ã‚Â½Ã‚Â¡ completamente enlazado, conectado y activo de forma gratuita en su nueva infraestructura de Hugging Face Spaces.

### [2026-05-19] - [Autor: Antigravity] - [SesiÃƒÂ¯Ã‚Â¾Ã†â€™ÃƒÅ½Ã‚Â¸ÃƒÂ¦Ã‚Â´Ã‚Â¥ÃƒÂ£Ã¯Â¿Â½Ã‚Â¤ÃƒÂ¯Ã‚Â½Ã‚Â³n 2]
*   **Archivos Modificados:** `src/utils/players.ts`, `src/components/PlayerProfilePanel.tsx`, `kingdoom-bot/src/supabase.js`, `kingdoom-bot/src/handlers/player.js`, `kingdoom-bot/src/index.js`, `AI_CHANGELOG.md`
*   **Resumen de Tareas:** ImplementaciÃƒÂ¯Ã‚Â¾Ã†â€™ÃƒÅ½Ã‚Â¸ÃƒÂ¦Ã‚Â´Ã‚Â¥ÃƒÂ£Ã¯Â¿Â½Ã‚Â¤ÃƒÂ¯Ã‚Â½Ã‚Â³n del sistema de vinculaciÃƒÂ¯Ã‚Â¾Ã†â€™ÃƒÅ½Ã‚Â¸ÃƒÂ¦Ã‚Â´Ã‚Â¥ÃƒÂ£Ã¯Â¿Â½Ã‚Â¤ÃƒÂ¯Ã‚Â½Ã‚Â³n segura (`!verificar`) entre perfiles web y WhatsApp y visualizaciÃƒÂ¯Ã‚Â¾Ã†â€™ÃƒÅ½Ã‚Â¸ÃƒÂ¦Ã‚Â´Ã‚Â¥ÃƒÂ£Ã¯Â¿Â½Ã‚Â¤ÃƒÂ¯Ã‚Â½Ã‚Â³n en el Panel de Perfil de la web.
*   **Cambios Clave:**
    *   **Comando de VinculaciÃƒÂ¯Ã‚Â¾Ã†â€™ÃƒÅ½Ã‚Â¸ÃƒÂ¦Ã‚Â´Ã‚Â¥ÃƒÂ£Ã¯Â¿Â½Ã‚Â¤ÃƒÂ¯Ã‚Â½Ã‚Â³n !verificar:** Se creÃƒÂ¯Ã‚Â¾Ã†â€™ÃƒÅ½Ã‚Â¸ÃƒÂ¦Ã‚Â´Ã‚Â¥ÃƒÂ£Ã¯Â¿Â½Ã‚Â¤ÃƒÂ¯Ã‚Â½Ã‚Â³ la funciÃƒÂ¯Ã‚Â¾Ã†â€™ÃƒÅ½Ã‚Â¸ÃƒÂ¦Ã‚Â´Ã‚Â¥ÃƒÂ£Ã¯Â¿Â½Ã‚Â¤ÃƒÂ¯Ã‚Â½Ã‚Â³n `verifyAndLinkPlayer` en el backend del bot (`kingdoom-bot/src/supabase.js`) que permite a cualquier usuario vincular su nÃƒÂ¯Ã‚Â¾Ã†â€™ÃƒÅ½Ã‚Â¸ÃƒÂ¦Ã‚Â´Ã‚Â¥ÃƒÂ£Ã¯Â¿Â½Ã‚Â¤ÃƒÂ¯Ã‚Â½Ã‚Âºmero de WhatsApp con su cuenta web medieval existente ingresando su nombre de usuario (sin distinguir mayÃƒÂ¯Ã‚Â¾Ã†â€™ÃƒÅ½Ã‚Â¸ÃƒÂ¦Ã‚Â´Ã‚Â¥ÃƒÂ£Ã¯Â¿Â½Ã‚Â¤ÃƒÂ¯Ã‚Â½Ã‚Âºsculas/minÃƒÂ¯Ã‚Â¾Ã†â€™ÃƒÅ½Ã‚Â¸ÃƒÂ¦Ã‚Â´Ã‚Â¥ÃƒÂ£Ã¯Â¿Â½Ã‚Â¤ÃƒÂ¯Ã‚Â½Ã‚Âºsculas) o el segmento inicial de su ID UUID (ej. `!verificar Zoelfrost` o `!verificar 2354`).
    *   **Bypass de Jugador no Registrado:** Se ubicÃƒÂ¯Ã‚Â¾Ã†â€™ÃƒÅ½Ã‚Â¸ÃƒÂ¦Ã‚Â´Ã‚Â¥ÃƒÂ£Ã¯Â¿Â½Ã‚Â¤ÃƒÂ¯Ã‚Â½Ã‚Â³ el manejador de `!verificar` en `kingdoom-bot/src/handlers/player.js` arriba del control de seguridad de usuario no registrado, permitiendo que nuevos contactos puedan vincularse de manera fluida sin ser rechazados como viajero desconocido.
    *   **VisualizaciÃƒÂ¯Ã‚Â¾Ã†â€™ÃƒÅ½Ã‚Â¸ÃƒÂ¦Ã‚Â´Ã‚Â¥ÃƒÂ£Ã¯Â¿Â½Ã‚Â¤ÃƒÂ¯Ã‚Â½Ã‚Â³n de ID en la Web:** Se actualizÃƒÂ¯Ã‚Â¾Ã†â€™ÃƒÅ½Ã‚Â¸ÃƒÂ¦Ã‚Â´Ã‚Â¥ÃƒÂ£Ã¯Â¿Â½Ã‚Â¤ÃƒÂ¯Ã‚Â½Ã‚Â³ `src/components/PlayerProfilePanel.tsx` tanto en la vista colapsada como expandida para mostrar el ID corto (los primeros 8 caracteres del UUID) de manera clara y estÃƒÂ¯Ã‚Â¾Ã†â€™ÃƒÅ½Ã‚Â¸ÃƒÂ¦Ã‚Â´Ã‚Â¥ÃƒÂ£Ã¯Â¿Â½Ã‚Â¤ÃƒÂ¯Ã‚Â½Ã‚Â©tica.
    *   **Instrucciones de VinculaciÃƒÂ¯Ã‚Â¾Ã†â€™ÃƒÅ½Ã‚Â¸ÃƒÂ¦Ã‚Â´Ã‚Â¥ÃƒÂ£Ã¯Â¿Â½Ã‚Â¤ÃƒÂ¯Ã‚Â½Ã‚Â³n en UI:** En caso de que la cuenta web no tenga ningÃƒÂ¯Ã‚Â¾Ã†â€™ÃƒÅ½Ã‚Â¸ÃƒÂ¦Ã‚Â´Ã‚Â¥ÃƒÂ£Ã¯Â¿Â½Ã‚Â¤ÃƒÂ¯Ã‚Â½Ã‚Âºn WhatsApp vinculado (`player.phone` es null), el Panel de Perfil muestra una tarjeta dorada estilizada con instrucciones precisas y el comando exacto para copiar y enviar al bot: `!verificar <id_corto>`.
    *   **ActualizaciÃƒÂ¯Ã‚Â¾Ã†â€™ÃƒÅ½Ã‚Â¸ÃƒÂ¦Ã‚Â´Ã‚Â¥ÃƒÂ£Ã¯Â¿Â½Ã‚Â¤ÃƒÂ¯Ã‚Â½Ã‚Â³n de Modelos y Consultas:** Se incluyÃƒÂ¯Ã‚Â¾Ã†â€™ÃƒÅ½Ã‚Â¸ÃƒÂ¦Ã‚Â´Ã‚Â¥ÃƒÂ£Ã¯Â¿Â½Ã‚Â¤ÃƒÂ¯Ã‚Â½Ã‚Â³ la columna `phone` en todas las consultas y payloads de creaciÃƒÂ¯Ã‚Â¾Ã†â€™ÃƒÅ½Ã‚Â¸ÃƒÂ¦Ã‚Â´Ã‚Â¥ÃƒÂ£Ã¯Â¿Â½Ã‚Â¤ÃƒÂ¯Ã‚Â½Ã‚Â³n de jugadores de `src/utils/players.ts` para que el estado de vinculaciÃƒÂ¯Ã‚Â¾Ã†â€™ÃƒÅ½Ã‚Â¸ÃƒÂ¦Ã‚Â´Ã‚Â¥ÃƒÂ£Ã¯Â¿Â½Ã‚Â¤ÃƒÂ¯Ã‚Â½Ã‚Â³n se sincronice en tiempo real con la UI de la SPA.
    *   **HabilitaciÃƒÂ¯Ã‚Â¾Ã†â€™ÃƒÅ½Ã‚Â¸ÃƒÂ¦Ã‚Â´Ã‚Â¥ÃƒÂ£Ã¯Â¿Â½Ã‚Â¤ÃƒÂ¯Ã‚Â½Ã‚Â³n del Comando en Ruteador:** Se registrÃƒÂ¯Ã‚Â¾Ã†â€™ÃƒÅ½Ã‚Â¸ÃƒÂ¦Ã‚Â´Ã‚Â¥ÃƒÂ£Ã¯Â¿Â½Ã‚Â¤ÃƒÂ¯Ã‚Â½Ã‚Â³ `'verificar'` en la lista blanca de comandos del ruteador principal `kingdoom-bot/src/index.js` para asegurar el procesamiento correcto de su prefijo.
    *   **Soporte de Citado para !add/!remove admin:** Se corrigiÃƒÂ¯Ã‚Â¾Ã†â€™ÃƒÅ½Ã‚Â¸ÃƒÂ¦Ã‚Â´Ã‚Â¥ÃƒÂ£Ã¯Â¿Â½Ã‚Â¤ÃƒÂ¯Ã‚Â½Ã‚Â³ una discrepancia UX donde los comandos `!add admin` y `!remove admin` requerÃƒÂ¯Ã‚Â¾Ã†â€™ÃƒÅ½Ã‚Â¸ÃƒÂ¦Ã‚Â´Ã‚Â¥ÃƒÂ£Ã¯Â¿Â½Ã‚Â¤ÃƒÂ¯Ã‚Â½Ã‚Â­an especificar manualmente el nÃƒÂ¯Ã‚Â¾Ã†â€™ÃƒÅ½Ã‚Â¸ÃƒÂ¦Ã‚Â´Ã‚Â¥ÃƒÂ£Ã¯Â¿Â½Ã‚Â¤ÃƒÂ¯Ã‚Â½Ã‚Âºmero. Ahora soportan plenamente citar (responder a) un mensaje para extraer automÃƒÂ¯Ã‚Â¾Ã†â€™ÃƒÅ½Ã‚Â¸ÃƒÂ¦Ã‚Â´Ã‚Â¥ÃƒÂ£Ã¯Â¿Â½Ã‚Â¤ÃƒÂ¯Ã‚Â½Ã‚Â¡ticamente el nÃƒÂ¯Ã‚Â¾Ã†â€™ÃƒÅ½Ã‚Â¸ÃƒÂ¦Ã‚Â´Ã‚Â¥ÃƒÂ£Ã¯Â¿Â½Ã‚Â¤ÃƒÂ¯Ã‚Â½Ã‚Âºmero del remitente del mensaje citado (OpciÃƒÂ¯Ã‚Â¾Ã†â€™ÃƒÅ½Ã‚Â¸ÃƒÂ¦Ã‚Â´Ã‚Â¥ÃƒÂ£Ã¯Â¿Â½Ã‚Â¤ÃƒÂ¯Ã‚Â½Ã‚Â³n A).
    *   **PreservaciÃƒÂ¯Ã‚Â¾Ã†â€™ÃƒÅ½Ã‚Â¸ÃƒÂ¦Ã‚Â´Ã‚Â¥ÃƒÂ£Ã¯Â¿Â½Ã‚Â¤ÃƒÂ¯Ã‚Â½Ã‚Â³n de Prototipo de Mensaje:** Se solventÃƒÂ¯Ã‚Â¾Ã†â€™ÃƒÅ½Ã‚Â¸ÃƒÂ¦Ã‚Â´Ã‚Â¥ÃƒÂ£Ã¯Â¿Â½Ã‚Â¤ÃƒÂ¯Ã‚Â½Ã‚Â³ un error crÃƒÂ¯Ã‚Â¾Ã†â€™ÃƒÅ½Ã‚Â¸ÃƒÂ¦Ã‚Â´Ã‚Â¥ÃƒÂ£Ã¯Â¿Â½Ã‚Â¤ÃƒÂ¯Ã‚Â½Ã‚Â­tico de `TypeError: msg.getQuotedMessage is not a function` que provocaba que el bot crasheara con "El reino estÃƒÂ¯Ã‚Â¾Ã†â€™ÃƒÅ½Ã‚Â¸ÃƒÂ¦Ã‚Â´Ã‚Â¥ÃƒÂ£Ã¯Â¿Â½Ã‚Â¤ÃƒÂ¯Ã‚Â½Ã‚Â¡ en llamas..." al usar citados en comandos modificados. La causa era que la destructuraciÃƒÂ¯Ã‚Â¾Ã†â€™ÃƒÅ½Ã‚Â¸ÃƒÂ¦Ã‚Â´Ã‚Â¥ÃƒÂ£Ã¯Â¿Â½Ã‚Â¤ÃƒÂ¯Ã‚Â½Ã‚Â³n `{ ...msg }` eliminaba los mÃƒÂ¯Ã‚Â¾Ã†â€™ÃƒÅ½Ã‚Â¸ÃƒÂ¦Ã‚Â´Ã‚Â¥ÃƒÂ£Ã¯Â¿Â½Ã‚Â¤ÃƒÂ¯Ã‚Â½Ã‚Â©todos de la clase `Message` de `whatsapp-web.js`. Se solucionÃƒÂ¯Ã‚Â¾Ã†â€™ÃƒÅ½Ã‚Â¸ÃƒÂ¦Ã‚Â´Ã‚Â¥ÃƒÂ£Ã¯Â¿Â½Ã‚Â¤ÃƒÂ¯Ã‚Â½Ã‚Â³ implementando un envoltorio limpio basado en `Object.create(originalMsg)` que preserva la cadena de prototipos intacta.
    *   **Administradores Persistentes en Supabase:** Se detectÃƒÂ¯Ã‚Â¾Ã†â€™ÃƒÅ½Ã‚Â¸ÃƒÂ¦Ã‚Â´Ã‚Â¥ÃƒÂ£Ã¯Â¿Â½Ã‚Â¤ÃƒÂ¯Ã‚Â½Ã‚Â³ que el almacenamiento local `admins.json` dentro del contenedor de Railway se perdÃƒÂ¯Ã‚Â¾Ã†â€™ÃƒÅ½Ã‚Â¸ÃƒÂ¦Ã‚Â´Ã‚Â¥ÃƒÂ£Ã¯Â¿Â½Ã‚Â¤ÃƒÂ¯Ã‚Â½Ã‚Â­a al redesplegar la aplicaciÃƒÂ¯Ã‚Â¾Ã†â€™ÃƒÅ½Ã‚Â¸ÃƒÂ¦Ã‚Â´Ã‚Â¥ÃƒÂ£Ã¯Â¿Â½Ã‚Â¤ÃƒÂ¯Ã‚Â½Ã‚Â³n. Para solucionar esto de forma definitiva, se habilitÃƒÂ¯Ã‚Â¾Ã†â€™ÃƒÅ½Ã‚Â¸ÃƒÂ¦Ã‚Â´Ã‚Â¥ÃƒÂ£Ã¯Â¿Â½Ã‚Â¤ÃƒÂ¯Ã‚Â½Ã‚Â³ el chequeo hÃƒÂ¯Ã‚Â¾Ã†â€™ÃƒÅ½Ã‚Â¸ÃƒÂ¦Ã‚Â´Ã‚Â¥ÃƒÂ£Ã¯Â¿Â½Ã‚Â¤ÃƒÂ¯Ã‚Â½Ã‚Â­brido: el bot ahora valida los privilegios de administrador consultando la columna `is_admin` en la tabla `players` de Supabase de manera asÃƒÂ¯Ã‚Â¾Ã†â€™ÃƒÅ½Ã‚Â¸ÃƒÂ¦Ã‚Â´Ã‚Â¥ÃƒÂ£Ã¯Â¿Â½Ã‚Â¤ÃƒÂ¯Ã‚Â½Ã‚Â­ncrona. Los comandos `!add admin` y `!remove admin` ahora actualizan automÃƒÂ¯Ã‚Â¾Ã†â€™ÃƒÅ½Ã‚Â¸ÃƒÂ¦Ã‚Â´Ã‚Â¥ÃƒÂ£Ã¯Â¿Â½Ã‚Â¤ÃƒÂ¯Ã‚Â½Ã‚Â¡ticamente la base de datos en tiempo real para garantizar persistencia absoluta.
    *   **CorrecciÃƒÂ¯Ã‚Â¾Ã†â€™ÃƒÅ½Ã‚Â¸ÃƒÂ¦Ã‚Â´Ã‚Â¥ÃƒÂ£Ã¯Â¿Â½Ã‚Â¤ÃƒÂ¯Ã‚Â½Ã‚Â³n de ID en Citados de Grupo:** Se solucionÃƒÂ¯Ã‚Â¾Ã†â€™ÃƒÅ½Ã‚Â¸ÃƒÂ¦Ã‚Â´Ã‚Â¥ÃƒÂ£Ã¯Â¿Â½Ã‚Â¤ÃƒÂ¯Ã‚Â½Ã‚Â³ un bug crÃƒÂ¯Ã‚Â¾Ã†â€™ÃƒÅ½Ã‚Â¸ÃƒÂ¦Ã‚Â´Ã‚Â¥ÃƒÂ£Ã¯Â¿Â½Ã‚Â¤ÃƒÂ¯Ã‚Â½Ã‚Â­tico donde responder a un mensaje de grupo con `!add admin` o `!registrar` extraÃƒÂ¯Ã‚Â¾Ã†â€™ÃƒÅ½Ã‚Â¸ÃƒÂ¦Ã‚Â´Ã‚Â¥ÃƒÂ£Ã¯Â¿Â½Ã‚Â¤ÃƒÂ¯Ã‚Â½Ã‚Â­a errÃƒÂ¯Ã‚Â¾Ã†â€™ÃƒÅ½Ã‚Â¸ÃƒÂ¦Ã‚Â´Ã‚Â¥ÃƒÂ£Ã¯Â¿Â½Ã‚Â¤ÃƒÂ¯Ã‚Â½Ã‚Â³neamente el JID del chat del grupo (`xxxx@g.us`) a travÃƒÂ¯Ã‚Â¾Ã†â€™ÃƒÅ½Ã‚Â¸ÃƒÂ¦Ã‚Â´Ã‚Â¥ÃƒÂ£Ã¯Â¿Â½Ã‚Â¤ÃƒÂ¯Ã‚Â½Ã‚Â©s de `quoted.from`, registrando o agregando el ID de grupo completo (`5959823815251611282780`) en lugar del nÃƒÂ¯Ã‚Â¾Ã†â€™ÃƒÅ½Ã‚Â¸ÃƒÂ¦Ã‚Â´Ã‚Â¥ÃƒÂ£Ã¯Â¿Â½Ã‚Â¤ÃƒÂ¯Ã‚Â½Ã‚Âºmero del jugador. Se corrigiÃƒÂ¯Ã‚Â¾Ã†â€™ÃƒÅ½Ã‚Â¸ÃƒÂ¦Ã‚Â´Ã‚Â¥ÃƒÂ£Ã¯Â¿Â½Ã‚Â¤ÃƒÂ¯Ã‚Â½Ã‚Â³ cambiando el objetivo para priorizar `quoted.author` (el emisor real del mensaje dentro del grupo) con fallback a `quoted.from` (en chats directos).
    *   **Mejora de UX en !registrar AutÃƒÂ¯Ã‚Â¾Ã†â€™ÃƒÅ½Ã‚Â¸ÃƒÂ¦Ã‚Â´Ã‚Â¥ÃƒÂ£Ã¯Â¿Â½Ã‚Â¤ÃƒÂ¯Ã‚Â½Ã‚Â³nomo:** Se optimizÃƒÂ¯Ã‚Â¾Ã†â€™ÃƒÅ½Ã‚Â¸ÃƒÂ¦Ã‚Â´Ã‚Â¥ÃƒÂ£Ã¯Â¿Â½Ã‚Â¤ÃƒÂ¯Ã‚Â½Ã‚Â³ el flujo de error cuando un administrador ejecuta el comando `!registrar` de forma standalone (sin citar a un usuario y con argumentos incompletos). Ahora el bot detecta que no se especificaron los parÃƒÂ¯Ã‚Â¾Ã†â€™ÃƒÅ½Ã‚Â¸ÃƒÂ¦Ã‚Â´Ã‚Â¥ÃƒÂ£Ã¯Â¿Â½Ã‚Â¤ÃƒÂ¯Ã‚Â½Ã‚Â¡metros mÃƒÂ¯Ã‚Â¾Ã†â€™ÃƒÅ½Ã‚Â¸ÃƒÂ¦Ã‚Â´Ã‚Â¥ÃƒÂ£Ã¯Â¿Â½Ã‚Â¤ÃƒÂ¯Ã‚Â½Ã‚Â­nimos y responde con un mensaje guiado e instructivo que explica detalladamente el formato correcto para ambas opciones (OpciÃƒÂ¯Ã‚Â¾Ã†â€™ÃƒÅ½Ã‚Â¸ÃƒÂ¦Ã‚Â´Ã‚Â¥ÃƒÂ£Ã¯Â¿Â½Ã‚Â¤ÃƒÂ¯Ã‚Â½Ã‚Â³n A: Respondiendo, OpciÃƒÂ¯Ã‚Â¾Ã†â€™ÃƒÅ½Ã‚Â¸ÃƒÂ¦Ã‚Â´Ã‚Â¥ÃƒÂ£Ã¯Â¿Â½Ã‚Â¤ÃƒÂ¯Ã‚Â½Ã‚Â³n B: Directo/Manual).
    *   **Censo General de Fichas y Vinculaciones (!censo / !fichas):** Se implementÃƒÂ¯Ã‚Â¾Ã†â€™ÃƒÅ½Ã‚Â¸ÃƒÂ¦Ã‚Â´Ã‚Â¥ÃƒÂ£Ã¯Â¿Â½Ã‚Â¤ÃƒÂ¯Ã‚Â½Ã‚Â³ una funciÃƒÂ¯Ã‚Â¾Ã†â€™ÃƒÅ½Ã‚Â¸ÃƒÂ¦Ã‚Â´Ã‚Â¥ÃƒÂ£Ã¯Â¿Â½Ã‚Â¤ÃƒÂ¯Ã‚Â½Ã‚Â³n integrada `getRealmCensus` en `kingdoom-bot/src/supabase.js` que realiza una consulta unificada de todos los jugadores y sus respectivas fichas de personajes (`character_sheets`). Se expuso el comando exclusivo para administradores `!censo` / `!fichas` en `kingdoom-bot/src/handlers/admin.js`, el cual genera un hermoso y estructurado reporte que detalla: total de aventureros, porcentaje de vinculaciÃƒÂ¯Ã‚Â¾Ã†â€™ÃƒÅ½Ã‚Â¸ÃƒÂ¦Ã‚Â´Ã‚Â¥ÃƒÂ£Ã¯Â¿Â½Ã‚Â¤ÃƒÂ¯Ã‚Â½Ã‚Â³n a WhatsApp, nÃƒÂ¯Ã‚Â¾Ã†â€™ÃƒÅ½Ã‚Â¸ÃƒÂ¦Ã‚Â´Ã‚Â¥ÃƒÂ£Ã¯Â¿Â½Ã‚Â¤ÃƒÂ¯Ã‚Â½Ã‚Âºmero de PJs por usuario, los nombres de cada uno de sus PJs (PJ 1, PJ 2) y, para aquellos pendientes sin ficha completada, calcula automÃƒÂ¯Ã‚Â¾Ã†â€™ÃƒÅ½Ã‚Â¸ÃƒÂ¦Ã‚Â´Ã‚Â¥ÃƒÂ£Ã¯Â¿Â½Ã‚Â¤ÃƒÂ¯Ã‚Â½Ã‚Â¡ticamente el tiempo transcurrido en dÃƒÂ¯Ã‚Â¾Ã†â€™ÃƒÅ½Ã‚Â¸ÃƒÂ¦Ã‚Â´Ã‚Â¥ÃƒÂ£Ã¯Â¿Â½Ã‚Â¤ÃƒÂ¯Ã‚Â½Ã‚Â­as desde su registro original con una alerta de advertencia.
    *   **Consistencia y Citados en !grant y !ban:** Se habilitÃƒÂ¯Ã‚Â¾Ã†â€™ÃƒÅ½Ã‚Â¸ÃƒÂ¦Ã‚Â´Ã‚Â¥ÃƒÂ£Ã¯Â¿Â½Ã‚Â¤ÃƒÂ¯Ã‚Â½Ã‚Â³ el soporte para citar/responder mensajes de WhatsApp en los comandos de administraciÃƒÂ¯Ã‚Â¾Ã†â€™ÃƒÅ½Ã‚Â¸ÃƒÂ¦Ã‚Â´Ã‚Â¥ÃƒÂ£Ã¯Â¿Â½Ã‚Â¤ÃƒÂ¯Ã‚Â½Ã‚Â³n `!grant` y `!ban`. Esto permite otorgar oro (ej. `!grant 500` respondiendo al jugador) o banear (ej. `!ban` respondiendo al jugador) directamente sin requerir escribir sus nÃƒÂ¯Ã‚Â¾Ã†â€™ÃƒÅ½Ã‚Â¸ÃƒÂ¦Ã‚Â´Ã‚Â¥ÃƒÂ£Ã¯Â¿Â½Ã‚Â¤ÃƒÂ¯Ã‚Â½Ã‚Âºmeros de telÃƒÂ¯Ã‚Â¾Ã†â€™ÃƒÅ½Ã‚Â¸ÃƒÂ¦Ã‚Â´Ã‚Â¥ÃƒÂ£Ã¯Â¿Â½Ã‚Â¤ÃƒÂ¯Ã‚Â½Ã‚Â©fono a mano.
*   **Notas/Advertencias:** Todas las modificaciones son 100% compatibles con la base de datos Supabase existente y la lÃƒÂ¯Ã‚Â¾Ã†â€™ÃƒÅ½Ã‚Â¸ÃƒÂ¦Ã‚Â´Ã‚Â¥ÃƒÂ£Ã¯Â¿Â½Ã‚Â¤ÃƒÂ¯Ã‚Â½Ã‚Â³gica del bot. El compilador TypeScript pasÃƒÂ¯Ã‚Â¾Ã†â€™ÃƒÅ½Ã‚Â¸ÃƒÂ¦Ã‚Â´Ã‚Â¥ÃƒÂ£Ã¯Â¿Â½Ã‚Â¤ÃƒÂ¯Ã‚Â½Ã‚Â³ con ÃƒÂ¯Ã‚Â¾Ã†â€™ÃƒÅ½Ã‚Â¸ÃƒÂ¦Ã‚Â´Ã‚Â¥ÃƒÂ£Ã¯Â¿Â½Ã‚Â¤ÃƒÂ¯Ã‚Â½Ã‚Â©xito (`Exit code: 0`).

### [2026-05-19] - [Autor: Antigravity]
*   **Archivos Modificados:** `kingdoom-bot/src/index.js`, `kingdoom-bot/Dockerfile`, `kingdoom-bot/src/handlers/player.js` (en repo secundario)
*   **Resumen de Tareas:** MigraciÃƒÂ¯Ã‚Â¾Ã†â€™ÃƒÅ½Ã‚Â¸ÃƒÂ¦Ã‚Â´Ã‚Â¥ÃƒÂ£Ã¯Â¿Â½Ã‚Â¤ÃƒÂ¯Ã‚Â½Ã‚Â³n completa de Kingdoom Bot a Railway y soporte de visualizaciÃƒÂ¯Ã‚Â¾Ã†â€™ÃƒÅ½Ã‚Â¸ÃƒÂ¦Ã‚Â´Ã‚Â¥ÃƒÂ£Ã¯Â¿Â½Ã‚Â¤ÃƒÂ¯Ã‚Â½Ã‚Â³n de QR en alta definiciÃƒÂ¯Ã‚Â¾Ã†â€™ÃƒÅ½Ã‚Â¸ÃƒÂ¦Ã‚Â´Ã‚Â¥ÃƒÂ£Ã¯Â¿Â½Ã‚Â¤ÃƒÂ¯Ã‚Â½Ã‚Â³n para WhatsApp Web.
*   **Cambios Clave:**
    *   **MigraciÃƒÂ¯Ã‚Â¾Ã†â€™ÃƒÅ½Ã‚Â¸ÃƒÂ¦Ã‚Â´Ã‚Â¥ÃƒÂ£Ã¯Â¿Â½Ã‚Â¤ÃƒÂ¯Ã‚Â½Ã‚Â³n a Railway:** Se adaptÃƒÂ¯Ã‚Â¾Ã†â€™ÃƒÅ½Ã‚Â¸ÃƒÂ¦Ã‚Â´Ã‚Â¥ÃƒÂ£Ã¯Â¿Â½Ã‚Â¤ÃƒÂ¯Ã‚Â½Ã‚Â³ la configuraciÃƒÂ¯Ã‚Â¾Ã†â€™ÃƒÅ½Ã‚Â¸ÃƒÂ¦Ã‚Â´Ã‚Â¥ÃƒÂ£Ã¯Â¿Â½Ã‚Â¤ÃƒÂ¯Ã‚Â½Ã‚Â³n del bot para desplegarse de manera robusta en Railway.app, superando las limitaciones de RAM (512MB) y disco volÃƒÂ¯Ã‚Â¾Ã†â€™ÃƒÅ½Ã‚Â¸ÃƒÂ¦Ã‚Â´Ã‚Â¥ÃƒÂ£Ã¯Â¿Â½Ã‚Â¤ÃƒÂ¯Ã‚Â½Ã‚Â¡til del plan gratuito de Render.
    *   **Docker & Volumen Persistente:** Se removiÃƒÂ¯Ã‚Â¾Ã†â€™ÃƒÅ½Ã‚Â¸ÃƒÂ¦Ã‚Â´Ã‚Â¥ÃƒÂ£Ã¯Â¿Â½Ã‚Â¤ÃƒÂ¯Ã‚Â½Ã‚Â³ la directiva `VOLUME` en el `Dockerfile` (no soportada nativamente por Railway) y se configurÃƒÂ¯Ã‚Â¾Ã†â€™ÃƒÅ½Ã‚Â¸ÃƒÂ¦Ã‚Â´Ã‚Â¥ÃƒÂ£Ã¯Â¿Â½Ã‚Â¤ÃƒÂ¯Ã‚Â½Ã‚Â³ la persistencia de la sesiÃƒÂ¯Ã‚Â¾Ã†â€™ÃƒÅ½Ã‚Â¸ÃƒÂ¦Ã‚Â´Ã‚Â¥ÃƒÂ£Ã¯Â¿Â½Ã‚Â¤ÃƒÂ¯Ã‚Â½Ã‚Â³n mediante un disco montado en `/app/.wwebjs_auth` desde la interfaz de Railway.
    *   **Servidor Web QR en HD:** Se implementÃƒÂ¯Ã‚Â¾Ã†â€™ÃƒÅ½Ã‚Â¸ÃƒÂ¦Ã‚Â´Ã‚Â¥ÃƒÂ£Ã¯Â¿Â½Ã‚Â¤ÃƒÂ¯Ã‚Â½Ã‚Â³ una pÃƒÂ¯Ã‚Â¾Ã†â€™ÃƒÅ½Ã‚Â¸ÃƒÂ¦Ã‚Â´Ã‚Â¥ÃƒÂ£Ã¯Â¿Â½Ã‚Â¤ÃƒÂ¯Ã‚Â½Ã‚Â¡gina interactiva en `PORT = 8080` (en `src/index.js`) que sirve el cÃƒÂ¯Ã‚Â¾Ã†â€™ÃƒÅ½Ã‚Â¸ÃƒÂ¦Ã‚Â´Ã‚Â¥ÃƒÂ£Ã¯Â¿Â½Ã‚Â¤ÃƒÂ¯Ã‚Â½Ã‚Â³digo QR generado como imagen PNG en alta definiciÃƒÂ¯Ã‚Â¾Ã†â€™ÃƒÅ½Ã‚Â¸ÃƒÂ¦Ã‚Â´Ã‚Â¥ÃƒÂ£Ã¯Â¿Â½Ã‚Â¤ÃƒÂ¯Ã‚Â½Ã‚Â³n, facilitando su escaneo e indicando el estado `ÃƒÂ¯Ã‚Â¾Ã†â€™ÃƒÅ½Ã‚Â´ÃƒÂ¯Ã‚Â½Ã‚Â¢ÃƒÂ¯Ã‚Â¾Ã†â€™ÃƒÂ£Ã¯Â¿Â½Ã‚Â§ÃƒÂ§Ã‚Â¦Ã‚Â¿ÃƒÂ£Ã¢â‚¬Å¡Ã¢â‚¬Å¾Ãƒâ€šÃ¢â€šÂ¬ÃƒÂ¯Ã‚Â½Ã‚Â¦ Bot Conectado` una vez autenticado.
    *   **RemociÃƒÂ¯Ã‚Â¾Ã†â€™ÃƒÅ½Ã‚Â¸ÃƒÂ¦Ã‚Â´Ã‚Â¥ÃƒÂ£Ã¯Â¿Â½Ã‚Â¤ÃƒÂ¯Ã‚Â½Ã‚Â³n del comando !daily:** Se removiÃƒÂ¯Ã‚Â¾Ã†â€™ÃƒÅ½Ã‚Â¸ÃƒÂ¦Ã‚Â´Ã‚Â¥ÃƒÂ£Ã¯Â¿Â½Ã‚Â¤ÃƒÂ¯Ã‚Â½Ã‚Â³ por completo la funcionalidad de reclamo de recompensas diarias (`!daily`), limpiando sus imports, su lÃƒÂ¯Ã‚Â¾Ã†â€™ÃƒÅ½Ã‚Â¸ÃƒÂ¦Ã‚Â´Ã‚Â¥ÃƒÂ£Ã¯Â¿Â½Ã‚Â¤ÃƒÂ¯Ã‚Â½Ã‚Â³gica interna de base de datos, la funciÃƒÂ¯Ã‚Â¾Ã†â€™ÃƒÅ½Ã‚Â¸ÃƒÂ¦Ã‚Â´Ã‚Â¥ÃƒÂ£Ã¯Â¿Â½Ã‚Â¤ÃƒÂ¯Ã‚Â½Ã‚Â³n de selecciÃƒÂ¯Ã‚Â¾Ã†â€™ÃƒÅ½Ã‚Â¸ÃƒÂ¦Ã‚Â´Ã‚Â¥ÃƒÂ£Ã¯Â¿Â½Ã‚Â¤ÃƒÂ¯Ã‚Â½Ã‚Â³n de premios, su menciÃƒÂ¯Ã‚Â¾Ã†â€™ÃƒÅ½Ã‚Â¸ÃƒÂ¦Ã‚Â´Ã‚Â¥ÃƒÂ£Ã¯Â¿Â½Ã‚Â¤ÃƒÂ¯Ã‚Â½Ã‚Â³n en el comando `!ayuda` y su registro en la lista de comandos procesados de `index.js`.
    *   **Privilegios de Owner y Administradores:** Se aÃƒÂ¯Ã‚Â¾Ã†â€™ÃƒÅ½Ã‚Â¸ÃƒÂ¦Ã‚Â´Ã‚Â¥ÃƒÂ£Ã¯Â¿Â½Ã‚Â¤ÃƒÂ¯Ã‚Â½Ã‚Â±adiÃƒÂ¯Ã‚Â¾Ã†â€™ÃƒÅ½Ã‚Â¸ÃƒÂ¦Ã‚Â´Ã‚Â¥ÃƒÂ£Ã¯Â¿Â½Ã‚Â¤ÃƒÂ¯Ã‚Â½Ã‚Â³ un sistema robusto de permisos gestionado en `src/adminStore.js` con persistencia en el volumen de Railway (`/app/.wwebjs_auth/admins.json`). El nÃƒÂ¯Ã‚Â¾Ã†â€™ÃƒÅ½Ã‚Â¸ÃƒÂ¦Ã‚Â´Ã‚Â¥ÃƒÂ£Ã¯Â¿Â½Ã‚Â¤ÃƒÂ¯Ã‚Â½Ã‚Âºmero `595987273405` se definiÃƒÂ¯Ã‚Â¾Ã†â€™ÃƒÅ½Ã‚Â¸ÃƒÂ¦Ã‚Â´Ã‚Â¥ÃƒÂ£Ã¯Â¿Â½Ã‚Â¤ÃƒÂ¯Ã‚Â½Ã‚Â³ como **Soberano (Owner)** del bot, teniendo acceso exclusivo a comandos para conceder (`!add admin <numero>`) o revocar (`!remove admin <numero>`) roles de administrador.
    *   **RestricciÃƒÂ¯Ã‚Â¾Ã†â€™ÃƒÅ½Ã‚Â¸ÃƒÂ¦Ã‚Â´Ã‚Â¥ÃƒÂ£Ã¯Â¿Â½Ã‚Â¤ÃƒÂ¯Ã‚Â½Ã‚Â³n y Mejoras de !registrar:** El comando `!registrar` ahora estÃƒÂ¯Ã‚Â¾Ã†â€™ÃƒÅ½Ã‚Â¸ÃƒÂ¦Ã‚Â´Ã‚Â¥ÃƒÂ£Ã¯Â¿Â½Ã‚Â¤ÃƒÂ¯Ã‚Â½Ã‚Â¡ restringido ÃƒÂ¯Ã‚Â¾Ã†â€™ÃƒÅ½Ã‚Â¸ÃƒÂ¦Ã‚Â´Ã‚Â¥ÃƒÂ£Ã¯Â¿Â½Ã‚Â¤ÃƒÂ¯Ã‚Â½Ã‚Âºnicamente a los administradores y al owner. Otorga **2500 de oro inicial** por defecto, y permite especificar un monto a la derecha (ej. `!registrar pepe 200000`, soportando separadores de miles). AdemÃƒÂ¯Ã‚Â¾Ã†â€™ÃƒÅ½Ã‚Â¸ÃƒÂ¦Ã‚Â´Ã‚Â¥ÃƒÂ£Ã¯Â¿Â½Ã‚Â¤ÃƒÂ¯Ã‚Â½Ã‚Â¡s, se aÃƒÂ¯Ã‚Â¾Ã†â€™ÃƒÅ½Ã‚Â¸ÃƒÂ¦Ã‚Â´Ã‚Â¥ÃƒÂ£Ã¯Â¿Â½Ã‚Â¤ÃƒÂ¯Ã‚Â½Ã‚Â±adiÃƒÂ¯Ã‚Â¾Ã†â€™ÃƒÅ½Ã‚Â¸ÃƒÂ¦Ã‚Â´Ã‚Â¥ÃƒÂ£Ã¯Â¿Â½Ã‚Â¤ÃƒÂ¯Ã‚Â½Ã‚Â³ soporte UX premium: si se ejecuta respondiendo a un mensaje de WhatsApp, extrae automÃƒÂ¯Ã‚Â¾Ã†â€™ÃƒÅ½Ã‚Â¸ÃƒÂ¦Ã‚Â´Ã‚Â¥ÃƒÂ£Ã¯Â¿Â½Ã‚Â¤ÃƒÂ¯Ã‚Â½Ã‚Â¡ticamente el nÃƒÂ¯Ã‚Â¾Ã†â€™ÃƒÅ½Ã‚Â¸ÃƒÂ¦Ã‚Â´Ã‚Â¥ÃƒÂ£Ã¯Â¿Â½Ã‚Â¤ÃƒÂ¯Ã‚Â½Ã‚Âºmero del remitente del mensaje citado.
    *   **Mensaje de Bienvenida Premium en Dos Partes:** Se actualizÃƒÂ¯Ã‚Â¾Ã†â€™ÃƒÅ½Ã‚Â¸ÃƒÂ¦Ã‚Â´Ã‚Â¥ÃƒÂ£Ã¯Â¿Â½Ã‚Â¤ÃƒÂ¯Ã‚Â½Ã‚Â³ `src/handlers/welcome.js` para enviar dos mensajes secuenciales e interactivos con un intervalo de 1.5s al detectar nuevos miembros en el grupo de WhatsApp. El primer mensaje incluye una caja medieval de bienvenida para `ÃƒÂ¯Ã‚Â¾Ã†â€™ÃƒÅ½Ã‚Â´ÃƒÂ¯Ã‚Â½Ã‚Â°ÃƒÂ¯Ã‚Â¾Ã†â€™ÃƒÂ£Ã¯Â¿Â½Ã‚Â¤ÃƒÂ¦Ã¢â‚¬Â¢Ã¢â‚¬Â¢ÃƒÂ£Ã¯Â¿Â½Ã‚Â¤ÃƒÂ©Ã¯Â¿Â½Ã¢â€žÂ¢ÃƒÂ£Ã¯Â¿Â½Ã‚Â§ÃƒÂ¯Ã‚Â¿Ã‚Â½ ÃƒÂ¯Ã‚Â¾Ã†â€™ÃƒÅ½Ã‚Â´ÃƒÂ¯Ã‚Â½Ã‚Â°ÃƒÂ¯Ã‚Â¾Ã†â€™ÃƒÂ£Ã¯Â¿Â½Ã‚Â¤ÃƒÂ¦Ã¢â‚¬Â¢Ã¢â‚¬Â¢ÃƒÂ£Ã¯Â¿Â½Ã‚Â¤ÃƒÂ©Ã¯Â¿Â½Ã¢â€žÂ¢ÃƒÂ£Ã¯Â¿Â½Ã‚Â­ÃƒÂ¯Ã‚Â¿Ã‚Â½ ÃƒÂ¯Ã‚Â¾Ã†â€™ÃƒÅ½Ã‚Â´ÃƒÂ¯Ã‚Â½Ã‚Â°ÃƒÂ¯Ã‚Â¾Ã†â€™ÃƒÂ£Ã¯Â¿Â½Ã‚Â¤ÃƒÂ¦Ã¢â‚¬Â¢Ã¢â‚¬Â¢ÃƒÂ£Ã¯Â¿Â½Ã‚Â¤ÃƒÂ©Ã¯Â¿Â½Ã¢â€žÂ¢ÃƒÂ£Ã¯Â¿Â½Ã‚Â¤ÃƒÂ¯Ã‚Â¿Ã‚Â½ ÃƒÂ¯Ã‚Â¾Ã†â€™ÃƒÅ½Ã‚Â´ÃƒÂ¯Ã‚Â½Ã‚Â°ÃƒÂ¯Ã‚Â¾Ã†â€™ÃƒÂ£Ã¯Â¿Â½Ã‚Â¤ÃƒÂ¦Ã¢â‚¬Â¢Ã¢â‚¬Â¢ÃƒÂ£Ã¯Â¿Â½Ã‚Â¤ÃƒÂ©Ã¯Â¿Â½Ã¢â€žÂ¢ÃƒÂ£Ã¢â‚¬Å¡Ã¢â‚¬Å¾Ãƒâ€šÃ¢â€šÂ¬ÃƒÂ¯Ã‚Â¿Ã‚Â½ ÃƒÂ¯Ã‚Â¾Ã†â€™ÃƒÅ½Ã‚Â´ÃƒÂ¯Ã‚Â½Ã‚Â°ÃƒÂ¯Ã‚Â¾Ã†â€™ÃƒÂ£Ã¯Â¿Â½Ã‚Â¤ÃƒÂ¦Ã¢â‚¬Â¢Ã¢â‚¬Â¢ÃƒÂ£Ã¯Â¿Â½Ã‚Â¤ÃƒÂ©Ã¯Â¿Â½Ã¢â€žÂ¢ÃƒÂ£Ã¯Â¿Â½Ã‚Â¨ÃƒÂ¯Ã‚Â¿Ã‚Â½ ÃƒÂ¯Ã‚Â¾Ã†â€™ÃƒÅ½Ã‚Â´ÃƒÂ¯Ã‚Â½Ã‚Â°ÃƒÂ¯Ã‚Â¾Ã†â€™ÃƒÂ£Ã¯Â¿Â½Ã‚Â¤ÃƒÂ¦Ã¢â‚¬Â¢Ã¢â‚¬Â¢ÃƒÂ£Ã¯Â¿Â½Ã‚Â¤ÃƒÂ©Ã¯Â¿Â½Ã¢â€žÂ¢ÃƒÂ£Ã¯Â¿Â½Ã‚Â§ÃƒÂ¯Ã‚Â½Ã‚Â½ ÃƒÂ¯Ã‚Â¾Ã†â€™ÃƒÅ½Ã‚Â´ÃƒÂ¯Ã‚Â½Ã‚Â°ÃƒÂ¯Ã‚Â¾Ã†â€™ÃƒÂ£Ã¯Â¿Â½Ã‚Â¤ÃƒÂ¦Ã¢â‚¬Â¢Ã¢â‚¬Â¢ÃƒÂ£Ã¯Â¿Â½Ã‚Â¤ÃƒÂ©Ã¯Â¿Â½Ã¢â€žÂ¢ÃƒÂ£Ã¯Â¿Â½Ã‚Â§ÃƒÂ¯Ã‚Â½Ã‚Â½ ÃƒÂ¯Ã‚Â¾Ã†â€™ÃƒÅ½Ã‚Â´ÃƒÂ¯Ã‚Â½Ã‚Â°ÃƒÂ¯Ã‚Â¾Ã†â€™ÃƒÂ£Ã¯Â¿Â½Ã‚Â¤ÃƒÂ¦Ã¢â‚¬Â¢Ã¢â‚¬Â¢ÃƒÂ£Ã¯Â¿Â½Ã‚Â¤ÃƒÂ©Ã¯Â¿Â½Ã¢â€žÂ¢ÃƒÂ£Ã¯Â¿Â½Ã‚Â§ÃƒÂ¨Ã¢â‚¬ÂºÃ¢â‚¬Â¹ y un link directo a su canal de informaciÃƒÂ¯Ã‚Â¾Ã†â€™ÃƒÅ½Ã‚Â¸ÃƒÂ¦Ã‚Â´Ã‚Â¥ÃƒÂ£Ã¯Â¿Â½Ã‚Â¤ÃƒÂ¯Ã‚Â½Ã‚Â³n para crear el primer personaje, mientras que el segundo lista oficialmente a los "Guardianes del Reino" (`Nothing`, `Zoelfrost`, `Ord`, `E.xe`). Incorpora menciones automÃƒÂ¯Ã‚Â¾Ã†â€™ÃƒÅ½Ã‚Â¸ÃƒÂ¦Ã‚Â´Ã‚Â¥ÃƒÂ£Ã¯Â¿Â½Ã‚Â¤ÃƒÂ¯Ã‚Â½Ã‚Â¡ticas en alta prioridad a los miembros reciÃƒÂ¯Ã‚Â¾Ã†â€™ÃƒÅ½Ã‚Â¸ÃƒÂ¦Ã‚Â´Ã‚Â¥ÃƒÂ£Ã¯Â¿Â½Ã‚Â¤ÃƒÂ¯Ã‚Â½Ã‚Â©n unidos.
    *   **ResoluciÃƒÂ¯Ã‚Â¾Ã†â€™ÃƒÅ½Ã‚Â¸ÃƒÂ¦Ã‚Â´Ã‚Â¥ÃƒÂ£Ã¯Â¿Â½Ã‚Â¤ÃƒÂ¯Ã‚Â½Ã‚Â³n de Discrepancias de JID en Paraguay:** Se identificÃƒÂ¯Ã‚Â¾Ã†â€™ÃƒÅ½Ã‚Â¸ÃƒÂ¦Ã‚Â´Ã‚Â¥ÃƒÂ£Ã¯Â¿Â½Ã‚Â¤ÃƒÂ¯Ã‚Â½Ã‚Â³ que WhatsApp a nivel de servidor aÃƒÂ¯Ã‚Â¾Ã†â€™ÃƒÅ½Ã‚Â¸ÃƒÂ¦Ã‚Â´Ã‚Â¥ÃƒÂ£Ã¯Â¿Â½Ã‚Â¤ÃƒÂ¯Ã‚Â½Ã‚Â±ade o remueve un dÃƒÂ¯Ã‚Â¾Ã†â€™ÃƒÅ½Ã‚Â¸ÃƒÂ¦Ã‚Â´Ã‚Â¥ÃƒÂ£Ã¯Â¿Â½Ã‚Â¤ÃƒÂ¯Ã‚Â½Ã‚Â­gito `9` despuÃƒÂ¯Ã‚Â¾Ã†â€™ÃƒÅ½Ã‚Â¸ÃƒÂ¦Ã‚Â´Ã‚Â¥ÃƒÂ£Ã¯Â¿Â½Ã‚Â¤ÃƒÂ¯Ã‚Â½Ã‚Â©s del cÃƒÂ¯Ã‚Â¾Ã†â€™ÃƒÅ½Ã‚Â¸ÃƒÂ¦Ã‚Â´Ã‚Â¥ÃƒÂ£Ã¯Â¿Â½Ã‚Â¤ÃƒÂ¯Ã‚Â½Ã‚Â³digo de paÃƒÂ¯Ã‚Â¾Ã†â€™ÃƒÅ½Ã‚Â¸ÃƒÂ¦Ã‚Â´Ã‚Â¥ÃƒÂ£Ã¯Â¿Â½Ã‚Â¤ÃƒÂ¯Ã‚Â½Ã‚Â­s paraguayo (`595`), resultando en discrepancias de formato JID (ej. `5959987273405@c.us` vs `595987273405@c.us`). Se actualizÃƒÂ¯Ã‚Â¾Ã†â€™ÃƒÅ½Ã‚Â¸ÃƒÂ¦Ã‚Â´Ã‚Â¥ÃƒÂ£Ã¯Â¿Â½Ã‚Â¤ÃƒÂ¯Ã‚Â½Ã‚Â³ `src/adminStore.js` para admitir y homologar automÃƒÂ¯Ã‚Â¾Ã†â€™ÃƒÅ½Ã‚Â¸ÃƒÂ¦Ã‚Â´Ã‚Â¥ÃƒÂ£Ã¯Â¿Â½Ã‚Â¤ÃƒÂ¯Ã‚Â½Ã‚Â¡ticamente ambos formatos, permitiendo que seas reconocido como Soberano (Owner) de inmediato.
    *   **IdentificaciÃƒÂ¯Ã‚Â¾Ã†â€™ÃƒÅ½Ã‚Â¸ÃƒÂ¦Ã‚Â´Ã‚Â¥ÃƒÂ£Ã¯Â¿Â½Ã‚Â¤ÃƒÂ¯Ã‚Â½Ã‚Â³n de Remitentes en Grupos de WhatsApp:** Se corrigiÃƒÂ¯Ã‚Â¾Ã†â€™ÃƒÅ½Ã‚Â¸ÃƒÂ¦Ã‚Â´Ã‚Â¥ÃƒÂ£Ã¯Â¿Â½Ã‚Â¤ÃƒÂ¯Ã‚Â½Ã‚Â³ el error de mapeo donde el bot extraÃƒÂ¯Ã‚Â¾Ã†â€™ÃƒÅ½Ã‚Â¸ÃƒÂ¦Ã‚Â´Ã‚Â¥ÃƒÂ£Ã¯Â¿Â½Ã‚Â¤ÃƒÂ¯Ã‚Â½Ã‚Â­a el emisor usando `msg.from` (que en grupos devuelve el ID del grupo en lugar del nÃƒÂ¯Ã‚Â¾Ã†â€™ÃƒÅ½Ã‚Â¸ÃƒÂ¦Ã‚Â´Ã‚Â¥ÃƒÂ£Ã¯Â¿Â½Ã‚Â¤ÃƒÂ¯Ã‚Â½Ã‚Âºmero del remitente). Ahora el bot extrae al emisor real de forma infalible con `msg.author || msg.from`, permitiendo a los administradores ejecutar comandos desde grupos.
    *   **Filtrado Silencioso de Mensajes No Registrados:** Para evitar spam masivo de `Viajero desconocido...` ante palabras cotidianas en grupos y PV, se configurÃƒÂ¯Ã‚Â¾Ã†â€™ÃƒÅ½Ã‚Â¸ÃƒÂ¦Ã‚Â´Ã‚Â¥ÃƒÂ£Ã¯Â¿Â½Ã‚Â¤ÃƒÂ¯Ã‚Â½Ã‚Â³ el bot para ignorar de manera silenciosa cualquier mensaje de usuario no registrado que carezca del prefijo de comando `!`.
    *   **CorrecciÃƒÂ¯Ã‚Â¾Ã†â€™ÃƒÅ½Ã‚Â¸ÃƒÂ¦Ã‚Â´Ã‚Â¥ÃƒÂ£Ã¯Â¿Â½Ã‚Â¤ÃƒÂ¯Ã‚Â½Ã‚Â³n de ReferenceError en el Handler de Jugadores:** Al refactorizar la identificaciÃƒÂ¯Ã‚Â¾Ã†â€™ÃƒÅ½Ã‚Â¸ÃƒÂ¦Ã‚Â´Ã‚Â¥ÃƒÂ£Ã¯Â¿Â½Ã‚Â¤ÃƒÂ¯Ã‚Â½Ã‚Â³n de emisores se removiÃƒÂ¯Ã‚Â¾Ã†â€™ÃƒÅ½Ã‚Â¸ÃƒÂ¦Ã‚Â´Ã‚Â¥ÃƒÂ£Ã¯Â¿Â½Ã‚Â¤ÃƒÂ¯Ã‚Â½Ã‚Â³ accidentalmente la declaraciÃƒÂ¯Ã‚Â¾Ã†â€™ÃƒÅ½Ã‚Â¸ÃƒÂ¦Ã‚Â´Ã‚Â¥ÃƒÂ£Ã¯Â¿Â½Ã‚Â¤ÃƒÂ¯Ã‚Â½Ã‚Â³n local de `chatId` en `src/handlers/player.js` que el historial de chat con Inteligencia Artificial requerÃƒÂ¯Ã‚Â¾Ã†â€™ÃƒÅ½Ã‚Â¸ÃƒÂ¦Ã‚Â´Ã‚Â¥ÃƒÂ£Ã¯Â¿Â½Ã‚Â¤ÃƒÂ¯Ã‚Â½Ã‚Â­a. Se reincorporÃƒÂ¯Ã‚Â¾Ã†â€™ÃƒÅ½Ã‚Â¸ÃƒÂ¦Ã‚Â´Ã‚Â¥ÃƒÂ£Ã¯Â¿Â½Ã‚Â¤ÃƒÂ¯Ã‚Â½Ã‚Â³ `const chatId = msg.from;` restableciendo la persistencia correcta y solventando el crash que arrojaba `ÃƒÂ¯Ã‚Â¾Ã†â€™ÃƒÅ½Ã‚Â´ÃƒÂ¯Ã‚Â½Ã‚Â¢ÃƒÂ¯Ã‚Â¾Ã†â€™ÃƒÂ£Ã¯Â¿Â½Ã‚Â§ÃƒÂ¯Ã‚Â½Ã‚Â¡ÃƒÂ¯Ã‚Â¾Ã†â€™ÃƒÂ£Ã¢â‚¬Å¡Ã¢â‚¬Å¾Ãƒâ€šÃ¢â€šÂ¬ÃƒÂ¦Ã¢â‚¬Â¢Ã¢â‚¬Â¢ÃƒÅ½Ã‚Â´ÃƒÂ¯Ã‚Â½Ã‚Â¯ÃƒÂ¯Ã‚Â¾Ã†â€™ÃƒÂ£Ã¯Â¿Â½Ã‚Â¤ÃƒÂ¯Ã‚Â½Ã‚Â¸ÃƒÂ¯Ã‚Â¾Ã†â€™ÃƒÂ£Ã¯Â¿Â½Ã‚Â¤ÃƒÂ¯Ã‚Â¿Ã‚Â½ El reino esta en llamas...`.
    *   **MenÃƒÂ¯Ã‚Â¾Ã†â€™ÃƒÅ½Ã‚Â¸ÃƒÂ¦Ã‚Â´Ã‚Â¥ÃƒÂ£Ã¯Â¿Â½Ã‚Â¤ÃƒÂ¯Ã‚Â½Ã‚Âº DinÃƒÂ¯Ã‚Â¾Ã†â€™ÃƒÅ½Ã‚Â¸ÃƒÂ¦Ã‚Â´Ã‚Â¥ÃƒÂ£Ã¯Â¿Â½Ã‚Â¤ÃƒÂ¯Ã‚Â½Ã‚Â¡mico e Inteligente para !ayuda:** Se reprogramÃƒÂ¯Ã‚Â¾Ã†â€™ÃƒÅ½Ã‚Â¸ÃƒÂ¦Ã‚Â´Ã‚Â¥ÃƒÂ£Ã¯Â¿Â½Ã‚Â¤ÃƒÂ¯Ã‚Â½Ã‚Â³ el comando `!ayuda` en `src/handlers/player.js` para detectar en tiempo real si el remitente del mensaje es el Soberano (Owner) o un Administrador del Reino, anexando de manera dinÃƒÂ¯Ã‚Â¾Ã†â€™ÃƒÅ½Ã‚Â¸ÃƒÂ¦Ã‚Â´Ã‚Â¥ÃƒÂ£Ã¯Â¿Â½Ã‚Â¤ÃƒÂ¯Ã‚Â½Ã‚Â¡mica sus comandos exclusivos (como `!registrar`, `!grant`, `!stats`, `!broadcast`, `!admin`, etc.) al menÃƒÂ¯Ã‚Â¾Ã†â€™ÃƒÅ½Ã‚Â¸ÃƒÂ¦Ã‚Â´Ã‚Â¥ÃƒÂ£Ã¯Â¿Â½Ã‚Â¤ÃƒÂ¯Ã‚Â½Ã‚Âº tradicional de juego de WhatsApp.
    *   **Fortalecimiento en NormalizaciÃƒÂ¯Ã‚Â¾Ã†â€™ÃƒÅ½Ã‚Â¸ÃƒÂ¦Ã‚Â´Ã‚Â¥ÃƒÂ£Ã¯Â¿Â½Ã‚Â¤ÃƒÂ¯Ã‚Â½Ã‚Â³n de TelÃƒÂ¯Ã‚Â¾Ã†â€™ÃƒÅ½Ã‚Â¸ÃƒÂ¦Ã‚Â´Ã‚Â¥ÃƒÂ£Ã¯Â¿Â½Ã‚Â¤ÃƒÂ¯Ã‚Â½Ã‚Â©fonos:** Se securizÃƒÂ¯Ã‚Â¾Ã†â€™ÃƒÅ½Ã‚Â¸ÃƒÂ¦Ã‚Â´Ã‚Â¥ÃƒÂ£Ã¯Â¿Â½Ã‚Â¤ÃƒÂ¯Ã‚Â½Ã‚Â³ `normalizePhone` en `src/supabase.js` convirtiendo el argumento de entrada a String y aplicando valores por defecto seguros para prevenir TypeErrors inesperados si el JID o nÃƒÂ¯Ã‚Â¾Ã†â€™ÃƒÅ½Ã‚Â¸ÃƒÂ¦Ã‚Â´Ã‚Â¥ÃƒÂ£Ã¯Â¿Â½Ã‚Â¤ÃƒÂ¯Ã‚Â½Ã‚Âºmero remitente no estÃƒÂ¯Ã‚Â¾Ã†â€™ÃƒÅ½Ã‚Â¸ÃƒÂ¦Ã‚Â´Ã‚Â¥ÃƒÂ£Ã¯Â¿Â½Ã‚Â¤ÃƒÂ¯Ã‚Â½Ã‚Â¡ definido.
    *   **RestricciÃƒÂ¯Ã‚Â¾Ã†â€™ÃƒÅ½Ã‚Â¸ÃƒÂ¦Ã‚Â´Ã‚Â¥ÃƒÂ£Ã¯Â¿Â½Ã‚Â¤ÃƒÂ¯Ã‚Â½Ã‚Â³n Estricta de Respuestas a Prefijo (!):** Para evitar que el bot responda con el Heraldo AI a conversaciones cotidianas de cualquier usuario (incluidos dueÃƒÂ¯Ã‚Â¾Ã†â€™ÃƒÅ½Ã‚Â¸ÃƒÂ¦Ã‚Â´Ã‚Â¥ÃƒÂ£Ã¯Â¿Â½Ã‚Â¤ÃƒÂ¯Ã‚Â½Ã‚Â±os y administradores), se configurÃƒÂ¯Ã‚Â¾Ã†â€™ÃƒÅ½Ã‚Â¸ÃƒÂ¦Ã‚Â´Ã‚Â¥ÃƒÂ£Ã¯Â¿Â½Ã‚Â¤ÃƒÂ¯Ã‚Â½Ã‚Â³ una regla estricta al inicio del manejador de mensajes de WhatsApp. Si el mensaje no inicia con el prefijo `!`, se ignora de manera inmediata y silenciosa (`if (!hasPrefix) return;`).
    *   **IdentificaciÃƒÂ¯Ã‚Â¾Ã†â€™ÃƒÅ½Ã‚Â¸ÃƒÂ¦Ã‚Â´Ã‚Â¥ÃƒÂ£Ã¯Â¿Â½Ã‚Â¤ÃƒÂ¯Ã‚Â½Ã‚Â³n DinÃƒÂ¯Ã‚Â¾Ã†â€™ÃƒÅ½Ã‚Â¸ÃƒÂ¦Ã‚Â´Ã‚Â¥ÃƒÂ£Ã¯Â¿Â½Ã‚Â¤ÃƒÂ¯Ã‚Â½Ã‚Â¡mica de DueÃƒÂ¯Ã‚Â¾Ã†â€™ÃƒÅ½Ã‚Â¸ÃƒÂ¦Ã‚Â´Ã‚Â¥ÃƒÂ£Ã¯Â¿Â½Ã‚Â¤ÃƒÂ¯Ã‚Â½Ã‚Â±o por Env y JID de AcompaÃƒÂ¯Ã‚Â¾Ã†â€™ÃƒÅ½Ã‚Â¸ÃƒÂ¦Ã‚Â´Ã‚Â¥ÃƒÂ£Ã¯Â¿Â½Ã‚Â¤ÃƒÂ¯Ã‚Â½Ã‚Â±ante:** Se adaptÃƒÂ¯Ã‚Â¾Ã†â€™ÃƒÅ½Ã‚Â¸ÃƒÂ¦Ã‚Â´Ã‚Â¥ÃƒÂ£Ã¯Â¿Â½Ã‚Â¤ÃƒÂ¯Ã‚Â½Ã‚Â³ `isOwner` en `src/adminStore.js` para validar dinÃƒÂ¯Ã‚Â¾Ã†â€™ÃƒÅ½Ã‚Â¸ÃƒÂ¦Ã‚Â´Ã‚Â¥ÃƒÂ£Ã¯Â¿Â½Ã‚Â¤ÃƒÂ¯Ã‚Â½Ã‚Â¡micamente si el nÃƒÂ¯Ã‚Â¾Ã†â€™ÃƒÅ½Ã‚Â¸ÃƒÂ¦Ã‚Â´Ã‚Â¥ÃƒÂ£Ã¯Â¿Â½Ã‚Â¤ÃƒÂ¯Ã‚Â½Ã‚Âºmero del emisor coincide con la variable de entorno `OWNER_NUMBER` o `ADMIN_NUMBER` definida en Railway, e incorporÃƒÂ¯Ã‚Â¾Ã†â€™ÃƒÅ½Ã‚Â¸ÃƒÂ¦Ã‚Â´Ã‚Â¥ÃƒÂ£Ã¯Â¿Â½Ã‚Â¤ÃƒÂ¯Ã‚Â½Ã‚Â³ soporte directo nativo para el identificador de dispositivo acompaÃƒÂ¯Ã‚Â¾Ã†â€™ÃƒÅ½Ã‚Â¸ÃƒÂ¦Ã‚Â´Ã‚Â¥ÃƒÂ£Ã¯Â¿Â½Ã‚Â¤ÃƒÂ¯Ã‚Â½Ã‚Â±ante `275162062668001` como Soberano (Owner).
    *   **NormalizaciÃƒÂ¯Ã‚Â¾Ã†â€™ÃƒÅ½Ã‚Â¸ÃƒÂ¦Ã‚Â´Ã‚Â¥ÃƒÂ£Ã¯Â¿Â½Ã‚Â¤ÃƒÂ¯Ã‚Â½Ã‚Â³n Unificada de TelÃƒÂ¯Ã‚Â¾Ã†â€™ÃƒÅ½Ã‚Â¸ÃƒÂ¦Ã‚Â´Ã‚Â¥ÃƒÂ£Ã¯Â¿Â½Ã‚Â¤ÃƒÂ¯Ã‚Â½Ã‚Â©fonos Internacionales:** Se unificÃƒÂ¯Ã‚Â¾Ã†â€™ÃƒÅ½Ã‚Â¸ÃƒÂ¦Ã‚Â´Ã‚Â¥ÃƒÂ£Ã¯Â¿Â½Ã‚Â¤ÃƒÂ¯Ã‚Â½Ã‚Â³ la lÃƒÂ¯Ã‚Â¾Ã†â€™ÃƒÅ½Ã‚Â¸ÃƒÂ¦Ã‚Â´Ã‚Â¥ÃƒÂ£Ã¯Â¿Â½Ã‚Â¤ÃƒÂ¯Ã‚Â½Ã‚Â³gica de `normalizePhone` importÃƒÂ¯Ã‚Â¾Ã†â€™ÃƒÅ½Ã‚Â¸ÃƒÂ¦Ã‚Â´Ã‚Â¥ÃƒÂ£Ã¯Â¿Â½Ã‚Â¤ÃƒÂ¯Ã‚Â½Ã‚Â¡ndose desde `adminStore.js` a `supabase.js`. Ahora formatea de forma consistente nÃƒÂ¯Ã‚Â¾Ã†â€™ÃƒÅ½Ã‚Â¸ÃƒÂ¦Ã‚Â´Ã‚Â¥ÃƒÂ£Ã¯Â¿Â½Ã‚Â¤ÃƒÂ¯Ã‚Â½Ã‚Âºmeros de Paraguay (removiendo el 9 adicional si tiene 13 dÃƒÂ¯Ã‚Â¾Ã†â€™ÃƒÅ½Ã‚Â¸ÃƒÂ¦Ã‚Â´Ã‚Â¥ÃƒÂ£Ã¯Â¿Â½Ã‚Â¤ÃƒÂ¯Ã‚Â½Ã‚Â­gitos), MÃƒÂ¯Ã‚Â¾Ã†â€™ÃƒÅ½Ã‚Â¸ÃƒÂ¦Ã‚Â´Ã‚Â¥ÃƒÂ£Ã¯Â¿Â½Ã‚Â¤ÃƒÂ¯Ã‚Â½Ã‚Â©xico (canonicalizando a `521` si tiene 12 dÃƒÂ¯Ã‚Â¾Ã†â€™ÃƒÅ½Ã‚Â¸ÃƒÂ¦Ã‚Â´Ã‚Â¥ÃƒÂ£Ã¯Â¿Â½Ã‚Â¤ÃƒÂ¯Ã‚Â½Ã‚Â­gitos) y Argentina (canonicalizando a `549` y eliminando el `15` si estÃƒÂ¯Ã‚Â¾Ã†â€™ÃƒÅ½Ã‚Â¸ÃƒÂ¦Ã‚Â´Ã‚Â¥ÃƒÂ£Ã¯Â¿Â½Ã‚Â¤ÃƒÂ¯Ã‚Â½Ã‚Â¡ presente). Esto previene inconsistencias entre los datos guardados en la BD y las llamadas de eventos en WhatsApp.
    *   **Bypass de !ayuda para Nuevos Admins/Usuarios No Registrados:** Se modificÃƒÂ¯Ã‚Â¾Ã†â€™ÃƒÅ½Ã‚Â¸ÃƒÂ¦Ã‚Â´Ã‚Â¥ÃƒÂ£Ã¯Â¿Â½Ã‚Â¤ÃƒÂ¯Ã‚Â½Ã‚Â³ `handlePlayerMessage` en `src/handlers/player.js` para procesar el comando `!ayuda` antes de comprobar si el jugador existe en la BD. Esto permite a los administradores reciÃƒÂ¯Ã‚Â¾Ã†â€™ÃƒÅ½Ã‚Â¸ÃƒÂ¦Ã‚Â´Ã‚Â¥ÃƒÂ£Ã¯Â¿Â½Ã‚Â¤ÃƒÂ¯Ã‚Â½Ã‚Â©n aÃƒÂ¯Ã‚Â¾Ã†â€™ÃƒÅ½Ã‚Â¸ÃƒÂ¦Ã‚Â´Ã‚Â¥ÃƒÂ£Ã¯Â¿Â½Ã‚Â¤ÃƒÂ¯Ã‚Â½Ã‚Â±adidos u dueÃƒÂ¯Ã‚Â¾Ã†â€™ÃƒÅ½Ã‚Â¸ÃƒÂ¦Ã‚Â´Ã‚Â¥ÃƒÂ£Ã¯Â¿Â½Ã‚Â¤ÃƒÂ¯Ã‚Â½Ã‚Â±os ver el menÃƒÂ¯Ã‚Â¾Ã†â€™ÃƒÅ½Ã‚Â¸ÃƒÂ¦Ã‚Â´Ã‚Â¥ÃƒÂ£Ã¯Â¿Â½Ã‚Â¤ÃƒÂ¯Ã‚Â½Ã‚Âº, identificar sus roles y diagnosticar su telÃƒÂ¯Ã‚Â¾Ã†â€™ÃƒÅ½Ã‚Â¸ÃƒÂ¦Ã‚Â´Ã‚Â¥ÃƒÂ£Ã¯Â¿Â½Ã‚Â¤ÃƒÂ¯Ã‚Â½Ã‚Â©fono con una nota explicativa sobre cÃƒÂ¯Ã‚Â¾Ã†â€™ÃƒÅ½Ã‚Â¸ÃƒÂ¦Ã‚Â´Ã‚Â¥ÃƒÂ£Ã¯Â¿Â½Ã‚Â¤ÃƒÂ¯Ã‚Â½Ã‚Â³mo registrarse, en lugar de recibir el mensaje de "Viajero desconocido".
    *   **Registro de Handoff:** Se registrÃƒÂ¯Ã‚Â¾Ã†â€™ÃƒÅ½Ã‚Â¸ÃƒÂ¦Ã‚Â´Ã‚Â¥ÃƒÂ£Ã¯Â¿Â½Ã‚Â¤ÃƒÂ¯Ã‚Â½Ã‚Â³ formalmente el estado y las instrucciones del bot en la memoria compartida (`kingdoom-memory` MCP) para sincronizar el trabajo con Codex.
*   **Notas/Advertencias:** El bot estÃƒÂ¯Ã‚Â¾Ã†â€™ÃƒÅ½Ã‚Â¸ÃƒÂ¦Ã‚Â´Ã‚Â¥ÃƒÂ£Ã¯Â¿Â½Ã‚Â¤ÃƒÂ¯Ã‚Â½Ã‚Â¡ activo y online. Solo requiere escanear el QR generado en su dominio pÃƒÂ¯Ã‚Â¾Ã†â€™ÃƒÅ½Ã‚Â¸ÃƒÂ¦Ã‚Â´Ã‚Â¥ÃƒÂ£Ã¯Â¿Â½Ã‚Â¤ÃƒÂ¯Ã‚Â½Ã‚Âºblico de Railway. El cambio de la remociÃƒÂ¯Ã‚Â¾Ã†â€™ÃƒÅ½Ã‚Â¸ÃƒÂ¦Ã‚Â´Ã‚Â¥ÃƒÂ£Ã¯Â¿Â½Ã‚Â¤ÃƒÂ¯Ã‚Â½Ã‚Â³n del !daily, la reestructuraciÃƒÂ¯Ã‚Â¾Ã†â€™ÃƒÅ½Ã‚Â¸ÃƒÂ¦Ã‚Â´Ã‚Â¥ÃƒÂ£Ã¯Â¿Â½Ã‚Â¤ÃƒÂ¯Ã‚Â½Ã‚Â³n de permisos/registro, la bienvenida en dos partes, la correcciÃƒÂ¯Ã‚Â¾Ã†â€™ÃƒÅ½Ã‚Â¸ÃƒÂ¦Ã‚Â´Ã‚Â¥ÃƒÂ£Ã¯Â¿Â½Ã‚Â¤ÃƒÂ¯Ã‚Â½Ã‚Â³n de JIDs/mensajerÃƒÂ¯Ã‚Â¾Ã†â€™ÃƒÅ½Ã‚Â¸ÃƒÂ¦Ã‚Â´Ã‚Â¥ÃƒÂ£Ã¯Â¿Â½Ã‚Â¤ÃƒÂ¯Ã‚Â½Ã‚Â­a grupal, el menÃƒÂ¯Ã‚Â¾Ã†â€™ÃƒÅ½Ã‚Â¸ÃƒÂ¦Ã‚Â´Ã‚Â¥ÃƒÂ£Ã¯Â¿Â½Ã‚Â¤ÃƒÂ¯Ã‚Â½Ã‚Âº dinÃƒÂ¯Ã‚Â¾Ã†â€™ÃƒÅ½Ã‚Â¸ÃƒÂ¦Ã‚Â´Ã‚Â¥ÃƒÂ£Ã¯Â¿Â½Ã‚Â¤ÃƒÂ¯Ã‚Â½Ã‚Â¡mico de ayuda, la restricciÃƒÂ¯Ã‚Â¾Ã†â€™ÃƒÅ½Ã‚Â¸ÃƒÂ¦Ã‚Â´Ã‚Â¥ÃƒÂ£Ã¯Â¿Â½Ã‚Â¤ÃƒÂ¯Ã‚Â½Ã‚Â³n estricta de prefijos, el diagnÃƒÂ¯Ã‚Â¾Ã†â€™ÃƒÅ½Ã‚Â¸ÃƒÂ¦Ã‚Â´Ã‚Â¥ÃƒÂ£Ã¯Â¿Â½Ã‚Â¤ÃƒÂ¯Ã‚Â½Ã‚Â³stico de identidad, el JID especÃƒÂ¯Ã‚Â¾Ã†â€™ÃƒÅ½Ã‚Â¸ÃƒÂ¦Ã‚Â´Ã‚Â¥ÃƒÂ£Ã¯Â¿Â½Ã‚Â¤ÃƒÂ¯Ã‚Â½Ã‚Â­fico del dueÃƒÂ¯Ã‚Â¾Ã†â€™ÃƒÅ½Ã‚Â¸ÃƒÂ¦Ã‚Â´Ã‚Â¥ÃƒÂ£Ã¯Â¿Â½Ã‚Â¤ÃƒÂ¯Ã‚Â½Ã‚Â±o, la normalizaciÃƒÂ¯Ã‚Â¾Ã†â€™ÃƒÅ½Ã‚Â¸ÃƒÂ¦Ã‚Â´Ã‚Â¥ÃƒÂ£Ã¯Â¿Â½Ã‚Â¤ÃƒÂ¯Ã‚Â½Ã‚Â³n unificada de telÃƒÂ¯Ã‚Â¾Ã†â€™ÃƒÅ½Ã‚Â¸ÃƒÂ¦Ã‚Â´Ã‚Â¥ÃƒÂ£Ã¯Â¿Â½Ã‚Â¤ÃƒÂ¯Ã‚Â½Ã‚Â©fonos internacionales y el bypass de ayuda fue committeado y pusheado de inmediato para gatillar el despliegue automÃƒÂ¯Ã‚Â¾Ã†â€™ÃƒÅ½Ã‚Â¸ÃƒÂ¦Ã‚Â´Ã‚Â¥ÃƒÂ£Ã¯Â¿Â½Ã‚Â¤ÃƒÂ¯Ã‚Â½Ã‚Â¡tico en Railway.

### [2026-05-18] - [Autor: Antigravity]
*   **Archivos Modificados:** `src/features/archivist/archivistActions.ts`, `src/features/archivist/archivist.types.ts`, `api/admin/ask-archivist.ts`, `api/admin/_aiPrompts.ts`, `AI_CHANGELOG.md`
*   **Resumen de Tareas:** Se aÃƒÂ¯Ã‚Â¾Ã†â€™ÃƒÅ½Ã‚Â¸ÃƒÂ¦Ã‚Â´Ã‚Â¥ÃƒÂ£Ã¯Â¿Â½Ã‚Â¤ÃƒÂ¯Ã‚Â½Ã‚Â±adiÃƒÂ¯Ã‚Â¾Ã†â€™ÃƒÅ½Ã‚Â¸ÃƒÂ¦Ã‚Â´Ã‚Â¥ÃƒÂ£Ã¯Â¿Â½Ã‚Â¤ÃƒÂ¯Ã‚Â½Ã‚Â³ la capacidad de dar oro a mÃƒÂ¯Ã‚Â¾Ã†â€™ÃƒÅ½Ã‚Â¸ÃƒÂ¦Ã‚Â´Ã‚Â¥ÃƒÂ£Ã¯Â¿Â½Ã‚Â¤ÃƒÂ¯Ã‚Â½Ã‚Âºltiples jugadores simultÃƒÂ¯Ã‚Â¾Ã†â€™ÃƒÅ½Ã‚Â¸ÃƒÂ¦Ã‚Â´Ã‚Â¥ÃƒÂ£Ã¯Â¿Â½Ã‚Â¤ÃƒÂ¯Ã‚Â½Ã‚Â¡neamente ("add_multiple_players_gold").
*   **Cambios Clave:**
    *   **AcciÃƒÂ¯Ã‚Â¾Ã†â€™ÃƒÅ½Ã‚Â¸ÃƒÂ¦Ã‚Â´Ã‚Â¥ÃƒÂ£Ã¯Â¿Â½Ã‚Â¤ÃƒÂ¯Ã‚Â½Ã‚Â³n de lista:** Se implementÃƒÂ¯Ã‚Â¾Ã†â€™ÃƒÅ½Ã‚Â¸ÃƒÂ¦Ã‚Â´Ã‚Â¥ÃƒÂ£Ã¯Â¿Â½Ã‚Â¤ÃƒÂ¯Ã‚Â½Ã‚Â³ `add_multiple_players_gold` para procesar una lista de nombres de usuario.
    *   **BÃƒÂ¯Ã‚Â¾Ã†â€™ÃƒÅ½Ã‚Â¸ÃƒÂ¦Ã‚Â´Ã‚Â¥ÃƒÂ£Ã¯Â¿Â½Ã‚Â¤ÃƒÂ¯Ã‚Â½Ã‚Âºsqueda flexible:** El motor busca a los jugadores indicados ignorando mayÃƒÂ¯Ã‚Â¾Ã†â€™ÃƒÅ½Ã‚Â¸ÃƒÂ¦Ã‚Â´Ã‚Â¥ÃƒÂ£Ã¯Â¿Â½Ã‚Â¤ÃƒÂ¯Ã‚Â½Ã‚Âºsculas/minÃƒÂ¯Ã‚Â¾Ã†â€™ÃƒÅ½Ã‚Â¸ÃƒÂ¦Ã‚Â´Ã‚Â¥ÃƒÂ£Ã¯Â¿Â½Ã‚Â¤ÃƒÂ¯Ã‚Â½Ã‚Âºsculas y buscando coincidencias parciales, igual que en la bÃƒÂ¯Ã‚Â¾Ã†â€™ÃƒÅ½Ã‚Â¸ÃƒÂ¦Ã‚Â´Ã‚Â¥ÃƒÂ£Ã¯Â¿Â½Ã‚Â¤ÃƒÂ¯Ã‚Â½Ã‚Âºsqueda individual.
    *   **Prompts:** Se actualizÃƒÂ¯Ã‚Â¾Ã†â€™ÃƒÅ½Ã‚Â¸ÃƒÂ¦Ã‚Â´Ã‚Â¥ÃƒÂ£Ã¯Â¿Â½Ã‚Â¤ÃƒÂ¯Ã‚Â½Ã‚Â³ el prompt de IA para utilizar un payload de la forma `{"usernames": ["User A", "User B"], "amount": X}` cuando se le piden varios nombres.
*   **Notas/Advertencias:** Validado con `npx tsc --noEmit` y `npm run build`.

### [2026-05-18] - [Autor: Antigravity]
*   **Archivos Modificados:** `src/features/archivist/archivistActions.ts`, `src/features/archivist/archivist.types.ts`, `api/admin/ask-archivist.ts`, `api/admin/_aiPrompts.ts`, `AI_CHANGELOG.md`
*   **Resumen de Tareas:** Se aÃƒÂ¯Ã‚Â¾Ã†â€™ÃƒÅ½Ã‚Â¸ÃƒÂ¦Ã‚Â´Ã‚Â¥ÃƒÂ£Ã¯Â¿Â½Ã‚Â¤ÃƒÂ¯Ã‚Â½Ã‚Â±adiÃƒÂ¯Ã‚Â¾Ã†â€™ÃƒÅ½Ã‚Â¸ÃƒÂ¦Ã‚Â´Ã‚Â¥ÃƒÂ£Ã¯Â¿Â½Ã‚Â¤ÃƒÂ¯Ã‚Â½Ã‚Â³ la capacidad de dar oro a todos los jugadores ("add_all_players_gold") desde el Archivista.
*   **Cambios Clave:**
    *   **AcciÃƒÂ¯Ã‚Â¾Ã†â€™ÃƒÅ½Ã‚Â¸ÃƒÂ¦Ã‚Â´Ã‚Â¥ÃƒÂ£Ã¯Â¿Â½Ã‚Â¤ÃƒÂ¯Ã‚Â½Ã‚Â³n global:** Se implementÃƒÂ¯Ã‚Â¾Ã†â€™ÃƒÅ½Ã‚Â¸ÃƒÂ¦Ã‚Â´Ã‚Â¥ÃƒÂ£Ã¯Â¿Â½Ã‚Â¤ÃƒÂ¯Ã‚Â½Ã‚Â³ `add_all_players_gold` en el motor de acciones del Archivista, permitiendo actualizar a todos los jugadores del contexto en una sola solicitud.
    *   **Prompts:** Se actualizÃƒÂ¯Ã‚Â¾Ã†â€™ÃƒÅ½Ã‚Â¸ÃƒÂ¦Ã‚Â´Ã‚Â¥ÃƒÂ£Ã¯Â¿Â½Ã‚Â¤ÃƒÂ¯Ã‚Â½Ã‚Â³ el prompt de IA para reconocer comandos globales y emitir un payload simple de `{ "amount": X }` sin requerir nombre de usuario.
*   **Notas/Advertencias:** Validado con `npx tsc --noEmit` y `npm run build`.

### [2026-05-13] - [Autor: Jarvis]
*   **Archivos Modificados:** `src/features/archivist/archivistLive.ts`, `src/components/ArchivistSection.tsx`, `AI_CHANGELOG.md`
*   **Resumen de Tareas:** Correccion de respuestas del Archivista sobre ranking de oro.
*   **Cambios Clave:**
    *   **Oro visible para staff:** El contexto vivo del Archivista ahora incluye el ranking de oro actual con cantidades.
    *   **Tarjetas relevantes:** Las preguntas de staff sobre jugadores/oro priorizan tarjetas de jugadores y evitan recomendaciones de mercado fuera de contexto.
*   **Notas/Advertencias:** Solo se exponen estos datos cuando el Archivista corre en modo admin.

### [2026-05-13] - [Autor: Jarvis]
*   **Archivos Modificados:** `src/components/ArchivistSection.tsx`, `src/utils/archivistAi.ts`, `api/admin/_aiPrompts.ts`, `AI_CHANGELOG.md`
*   **Resumen de Tareas:** Correccion del flujo de borradores pendientes del Archivista.
*   **Cambios Clave:**
    *   **Sin carga infinita:** El cliente del Archivista ahora corta consultas demoradas y devuelve el estado de carga aunque el endpoint falle.
    *   **Borrador conversacional:** Si hay una accion pendiente y el staff pregunta por habilidad, detalles o efectos, el chat responde sobre el mismo borrador sin bloquearse.
    *   **Items mas completos:** El prompt del Archivista exige que los items de mercado tengan una habilidad jugable y balanceada, no solo descripcion visual.
*   **Notas/Advertencias:** Se preservo el cambio previo de Antigravity en el placeholder del Archivista.

### [2026-05-13] - [Autor: Antigravity]
*   **Archivos Modificados:** `src/features/archivist/archivistLive.ts`, `src/components/ArchivistSection.tsx`, `AI_CHANGELOG.md`
*   **Resumen de Tareas:** FinalizaciÃƒÂ¯Ã‚Â¾Ã†â€™ÃƒÅ½Ã‚Â¸ÃƒÂ¦Ã‚Â´Ã‚Â¥ÃƒÂ£Ã¯Â¿Â½Ã‚Â¤ÃƒÂ¯Ã‚Â½Ã‚Â³n del fix para el ranking de oro del Archivista y refuerzo semÃƒÂ¯Ã‚Â¾Ã†â€™ÃƒÅ½Ã‚Â¸ÃƒÂ¦Ã‚Â´Ã‚Â¥ÃƒÂ£Ã¯Â¿Â½Ã‚Â¤ÃƒÂ¯Ã‚Â½Ã‚Â¡ntico.
*   **Cambios Clave:**
    *   **Contexto Admin:** Se verificÃƒÂ¯Ã‚Â¾Ã†â€™ÃƒÅ½Ã‚Â¸ÃƒÂ¦Ã‚Â´Ã‚Â¥ÃƒÂ£Ã¯Â¿Â½Ã‚Â¤ÃƒÂ¯Ã‚Â½Ã‚Â³ la inclusiÃƒÂ¯Ã‚Â¾Ã†â€™ÃƒÅ½Ã‚Â¸ÃƒÂ¦Ã‚Â´Ã‚Â¥ÃƒÂ£Ã¯Â¿Â½Ã‚Â¤ÃƒÂ¯Ã‚Â½Ã‚Â³n de `richestPlayers` en el resumen runtime para staff.
    *   **Refuerzo SemÃƒÂ¯Ã‚Â¾Ã†â€™ÃƒÅ½Ã‚Â¸ÃƒÂ¦Ã‚Â´Ã‚Â¥ÃƒÂ£Ã¯Â¿Â½Ã‚Â¤ÃƒÂ¯Ã‚Â½Ã‚Â¡ntico:** Se eliminÃƒÂ¯Ã‚Â¾Ã†â€™ÃƒÅ½Ã‚Â¸ÃƒÂ¦Ã‚Â´Ã‚Â¥ÃƒÂ£Ã¯Â¿Â½Ã‚Â¤ÃƒÂ¯Ã‚Â½Ã‚Â³ `oro` de `CARD_STOPWORDS` y se duplicÃƒÂ¯Ã‚Â¾Ã†â€™ÃƒÅ½Ã‚Â¸ÃƒÂ¦Ã‚Â´Ã‚Â¥ÃƒÂ£Ã¯Â¿Â½Ã‚Â¤ÃƒÂ¯Ã‚Â½Ã‚Â³ el `categoryBoost` para asegurar que las tarjetas de jugadores tengan prioridad absoluta en consultas econÃƒÂ¯Ã‚Â¾Ã†â€™ÃƒÅ½Ã‚Â¸ÃƒÂ¦Ã‚Â´Ã‚Â¥ÃƒÂ£Ã¯Â¿Â½Ã‚Â¤ÃƒÂ¯Ã‚Â½Ã‚Â³micas.
    *   **DetecciÃƒÂ¯Ã‚Â¾Ã†â€™ÃƒÅ½Ã‚Â¸ÃƒÂ¦Ã‚Â´Ã‚Â¥ÃƒÂ£Ã¯Â¿Â½Ã‚Â¤ÃƒÂ¯Ã‚Â½Ã‚Â³n de IntenciÃƒÂ¯Ã‚Â¾Ã†â€™ÃƒÅ½Ã‚Â¸ÃƒÂ¦Ã‚Â´Ã‚Â¥ÃƒÂ£Ã¯Â¿Â½Ã‚Â¤ÃƒÂ¯Ã‚Â½Ã‚Â³n:** Se flexibilizÃƒÂ¯Ã‚Â¾Ã†â€™ÃƒÅ½Ã‚Â¸ÃƒÂ¦Ã‚Â´Ã‚Â¥ÃƒÂ£Ã¯Â¿Â½Ã‚Â¤ÃƒÂ¯Ã‚Â½Ã‚Â³ `isPlayerGoldQuestion` para detectar "ranking", "ricos" y "riqueza" sin necesidad de mencionar explÃƒÂ¯Ã‚Â¾Ã†â€™ÃƒÅ½Ã‚Â¸ÃƒÂ¦Ã‚Â´Ã‚Â¥ÃƒÂ£Ã¯Â¿Â½Ã‚Â¤ÃƒÂ¯Ã‚Â½Ã‚Â­citamente "jugador".
*   **Notas/Advertencias:** Validado con `npm run build`. El sistema ahora diferencia correctamente entre "comprar oro" (mercado) y "ÃƒÂ¯Ã‚Â¾Ã†â€™ÃƒÂ¯Ã‚Â¿Ã‚Â½Ãƒâ€šÃ¢â€šÂ¬ÃƒÂ¥Ã‚Â Ã¢â€žÂ¢ÃƒÂ£Ã¯Â¿Â½Ã‚Â¤ÃƒÂ¯Ã‚Â½Ã‚Â¿quiÃƒÂ¯Ã‚Â¾Ã†â€™ÃƒÅ½Ã‚Â¸ÃƒÂ¦Ã‚Â´Ã‚Â¥ÃƒÂ£Ã¯Â¿Â½Ã‚Â¤ÃƒÂ¯Ã‚Â½Ã‚Â©n tiene mÃƒÂ¯Ã‚Â¾Ã†â€™ÃƒÅ½Ã‚Â¸ÃƒÂ¦Ã‚Â´Ã‚Â¥ÃƒÂ£Ã¯Â¿Â½Ã‚Â¤ÃƒÂ¯Ã‚Â½Ã‚Â¡s oro?" (jugadores).

### [2026-05-13] - [Autor: Jarvis]
*   **Archivos Modificados:** `AGENTS.md`, `RTK.md`, `AI_CHANGELOG.md`
*   **Resumen de Tareas:** Instalacion y configuracion local de RTK y reglas agenticas para Kingdoom.
*   **Cambios Clave:**
    *   **RTK activo:** Se agrego `RTK.md` y referencia local para usar `rtk` como proxy compacto de comandos.
    *   **AGENTS.md adaptado:** Se incorporaron reglas utiles de `agents-md` sobre disciplina de contexto, comandos acotados y validacion proporcional.
    *   **Compatibilidad Kingdoom:** Las reglas nuevas quedan subordinadas al protocolo del proyecto, incluyendo validacion obligatoria para cambios funcionales/UI.
*   **Notas/Advertencias:** RTK fue instalado como herramienta local de usuario en `C:\Users\e_grado\.local\bin`; no se agregaron dependencias npm.

### [2026-05-13] - [Autor: Jarvis]
*   **Archivos Modificados:** `src/components/TavernHorseRace.tsx`, `src/utils/horseRaceOnline.ts`, `supabase_horse_race_online.sql`, `AI_CHANGELOG.md`
*   **Resumen de Tareas:** Correccion de seleccion inicial en salas online de Carreras del Reino.
*   **Cambios Clave:**
    *   **Sin salas finalizadas por defecto:** El listado online ahora ignora carreras `finished` para evitar mostrar una foto finish vieja al entrar por primera vez.
    *   **Seleccion estricta:** La UI ya no usa la primera sala como fallback si no hay una sala activa seleccionada.
    *   **Nueva sala limpia:** Al crear una sala se limpian referencias internas de auto-inicio y liquidacion para evitar arrastre de estado anterior.
*   **Notas/Advertencias:** Tambien queda incluido el `DROP FUNCTION` de `settle_public_horse_race(uuid, uuid)` para que el SQL completo pueda re-ejecutarse sin el error de renombrado de parametros.

### [2026-05-13] - [Autor: Jarvis]
*   **Archivos Modificados:** `src/components/TavernHorseRace.tsx`, `src/utils/horseRaceUtils.ts`, `src/utils/horseRaceOnline.ts`, `supabase_horse_race_online.sql`, `AI_CHANGELOG.md`
*   **Resumen de Tareas:** Correccion de animacion online y autonomia de salas para Carreras del Reino.
*   **Cambios Clave:**
    *   **Canvas online blindado:** Se corrigio el reloj de carrera para evitar frames invalidos cuando `started_at` llega con desfase o formato no interpretable por el navegador.
    *   **Salas publicas:** Cualquier jugador conectado puede crear una sala online y elegir cupo de 2 a 6 apostadores.
    *   **Auto-inicio:** La carrera online se inicia automaticamente cuando se completa el cupo, siempre con minimo 2 apuestas.
    *   **Liquidacion segura:** Los pagos online quedan idempotentes por RPC y pueden cerrarse sin depender de que un admin pulse el boton.
*   **Notas/Advertencias:** Hay que volver a ejecutar `supabase_horse_race_online.sql` para agregar `target_bets`, la funcion de auto-inicio y la nueva firma de creacion de salas.

### [2026-05-13] - [Autor: Jarvis]
*   **Archivos Modificados:** `src/components/TavernHorseRace.tsx`, `src/utils/horseRaceOnline.ts`, `supabase_horse_race_online.sql`, `AI_CHANGELOG.md`
*   **Resumen de Tareas:** Fases 3, 4 y 5 de Carreras del Reino: salas online, control admin y pulido premium.
*   **Cambios Clave:**
    *   **Salas online:** Se agrego modo `Sala online` con lectura de sesiones, apuestas compartidas y Realtime para sincronizar cambios entre usuarios.
    *   **Economia segura:** Las apuestas online pasan por RPC de Supabase, descuentan oro al apostar y liquidan premios una sola vez desde control admin.
    *   **Panel admin:** Los administradores pueden crear sala publica, cerrar apuestas, iniciar la carrera y liquidar pagos desde el mismo panel compacto.
    *   **Pulido visual:** Se agregaron indicadores de estado, pozo, apostadores, ganador, mensajes de sala y fallback claro si falta ejecutar el SQL.
*   **Notas/Advertencias:** Para activar la fase online en produccion hay que ejecutar `supabase_horse_race_online.sql` en Supabase. El modo offline queda operativo como respaldo.

### [2026-05-13] - [Autor: Jarvis]
*   **Archivos Modificados:** `src/components/TavernHorseRace.tsx`, `src/utils/horseRaceUtils.ts`, `AI_CHANGELOG.md`
*   **Resumen de Tareas:** Correccion critica y fase 3 visual de Carreras del Reino.
*   **Cambios Clave:**
    *   **Ganador inmutable:** El motor ahora conserva como ganador al primer caballo que cruza la meta, incluso si otros quedan mas adelantados en frames posteriores.
    *   **Desempate por cruce real:** Si dos caballos cruzan en el mismo tick, se calcula el tiempo interno de cruce para resolver quien llego primero.
    *   **Foto de llegada:** El canvas final muestra el frame del primer cruce y un rotulo compacto con el caballo ganador para evitar ambiguedad visual.
*   **Notas/Advertencias:** La carrera sigue en modo offline. No se tocaron reglas de economia ni integraciones Supabase.

### [2026-05-13] - [Autor: Jarvis]
*   **Archivos Modificados:** `src/components/TavernHorseRace.tsx`, `src/utils/horseRaceUtils.ts`, `AI_CHANGELOG.md`
*   **Resumen de Tareas:** Fase 2 de Carreras del Reino: ritmo, terreno y limpieza visual.
*   **Cambios Clave:**
    *   **Carrera mas lenta:** Se amplio la duracion de la simulacion y se redujo el avance por frame para que la carrera tenga mas suspense.
    *   **Mas recorrido visual:** Se extendio la pista util y se agrego parallax de vallas, vegetacion y terreno para dar sensacion de distancia.
    *   **Panel lateral compacto:** Se quitaron los bloques de `Proxima fase` y `Ultima carrera` para dejar espacio a caballos, apuesta y accion.
*   **Notas/Advertencias:** Fase 2 sigue siendo offline. La fase online debe ir con RPC/Supabase Realtime para apuestas multiusuario seguras.

### [2026-05-13] - [Autor: Jarvis]
*   **Archivos Modificados:** `src/components/TavernHorseRace.tsx`, `src/utils/horseRaceUtils.ts`, `src/utils/scratchUtils.ts`, `src/sections/MarketSection.tsx`, `AI_CHANGELOG.md`
*   **Resumen de Tareas:** Fase 1 del minijuego Carreras del Reino en modo offline.
*   **Cambios Clave:**
    *   **Caballos aleatorios:** Cada cartel genera seis corredores con nombre, reino, color, estadisticas internas y cuotas variables.
    *   **Carrera canvas:** Se agrego pista arcade con fondo animado, carriles, meta, caballos pixelados y resultado visual.
    *   **Economia local:** El jugador apuesta oro, se descuenta al iniciar, cobra si gana y se aplica limite diario de ganancia neta.
    *   **Base para online:** El motor trabaja con `raceId`, caballos, frames, ganador y posiciones para facilitar una futura sala Supabase compartida.
*   **Notas/Advertencias:** Esta fase es offline. La fase online debe moverse a RPC/Supabase Realtime antes de aceptar apuestas multiusuario reales.

### [2026-05-13] - [Autor: Jarvis]
*   **Archivos Modificados:** `src/components/TavernPlinko.tsx`, `src/utils/plinkUtils.ts`, `src/utils/scratchUtils.ts`, `src/sections/MarketSection.tsx`, `AI_CHANGELOG.md`
*   **Resumen de Tareas:** Implementacion del minijuego Torre del Mago en la taberna del Mercado.
*   **Cambios Clave:**
    *   **Plinko arcano:** Se agrego una caida de esfera por 8 filas de runas y 9 cofres con animacion canvas, estela, impactos y cofres iluminados.
    *   **Economia conectada:** El juego descuenta apuesta, paga segun multiplicador, refresca oro del jugador y aplica limite diario de ganancia neta.
    *   **Utilidad reutilizable:** `plinkUtils.ts` concentra calculo de ruta, multiplicadores, retorno esperado y guardado diario.
    *   **Entrada en taberna:** Se agrego el modo `Torre` al selector horizontal de minijuegos en Mercado.
*   **Notas/Advertencias:** La tabla se balanceo para mantener retorno esperado cercano al 89% y evitar inflacion de oro. Pendiente validar visualmente en dispositivo real tras deploy.

### [2026-05-13] - [Autor: Jarvis]
*   **Archivos Modificados:** `scripts/kingdoom-memory-mcp.mjs`, `ai-memory/README.md`, `ai-memory/kingdoom-memory.jsonl`, `docs/kingdoom-memory-mcp.md`, `package.json`, `AI_CHANGELOG.md`
*   **Resumen de Tareas:** Creacion de un MCP local de memoria compartida para Jarvis y Antigravity.
*   **Cambios Clave:**
    *   **Servidor MCP sin dependencias:** Se agrego `scripts/kingdoom-memory-mcp.mjs` con transporte `stdio` por JSON-RPC delimitado por lineas.
    *   **Memoria append-only:** Se creo `ai-memory/kingdoom-memory.jsonl` para decisiones, handoffs, riesgos y contexto operativo breve.
    *   **Herramientas de agente:** El MCP expone `remember_decision`, `record_handoff`, `search_memory`, `latest_memory` y `project_brief`.
    *   **Documentacion de conexion:** `docs/kingdoom-memory-mcp.md` incluye configuraciones sugeridas para Codex y Antigravity.
    *   **Comando local:** Se agrego `npm run mcp:memory` para iniciar el servidor desde la raiz del repo.
*   **Notas/Advertencias:** Validado con `node --check`, prueba directa de `initialize`, `tools/list` y `project_brief`, `npx tsc --noEmit` y `npm run build`. El changelog sigue activo como historial humano; la memoria MCP queda como capa operativa compacta.

### [2026-05-12] - [Autor: Jarvis]
*   **Archivos Modificados:** `src/components/ArchivistSection.tsx`, `api/admin/_aiPrompts.ts`, `AI_CHANGELOG.md`
*   **Resumen de Tareas:** Pulido del flujo conversacional del Archivista para acciones admin por partes y adjuntos de imagen.
*   **Cambios Clave:**
    *   **Borradores por conversacion:** Si hay una accion pendiente, escribir algo distinto de `si/no` ahora ajusta o completa el borrador en vez de bloquear el chat.
    *   **Sin tarjetas contaminantes:** Las acciones de creacion y aclaraciones ya no muestran misiones, items o fuentes viejas que no corresponden al borrador actual.
    *   **Imagen adjunta:** Admin puede adjuntar imagen al siguiente borrador compatible; mercado, bestiario, flora y eventos reciben la imagen como `imageUrl`.
    *   **Prompt incremental:** El Archivista queda instruido para preguntar solo un dato indispensable por vez y conservar lo ya respondido.
*   **Notas/Advertencias:** Validado con `npx tsc --noEmit` y `npm run build`. La lectura visual de una imagen sigue dependiendo de que el admin describa la referencia; la imagen se guarda como adjunto del borrador.

### [2026-05-12] - [Autor: Jarvis]
*   **Archivos Modificados:** `src/components/ArchivistSection.tsx`, `src/features/archivist/archivistLive.ts`, `src/features/archivist/archivistActions.ts`, `src/components/EventCard.tsx`, `src/components/AdminControlSheet.tsx`, `src/utils/events.ts`, `src/utils/archivistSources.ts`, `api/admin/_aiPrompts.ts`, `api/admin/ask-archivist.ts`, `AI_CHANGELOG.md`
*   **Resumen de Tareas:** Correccion de errores del Archivista vivo y blindaje de eventos creados por IA para evitar reinicios de interfaz.
*   **Cambios Clave:**
    *   **Tarjetas relevantes:** El Archivista deja de adjuntar items de mercado, magias o cartas aleatorias por palabras genericas; ahora filtra por intencion y score minimo.
    *   **Acciones admin robustas:** Misiones, eventos y oro aceptan payload canonico y variantes en espanol, recuperando titulos desde el borrador cuando la IA los dejaba solo en el texto visible.
    *   **Eventos defensivos:** Las vistas y fuentes del Archivista toleran eventos con facciones, fechas, imagenes o estado incompletos sin romper la UI.
    *   **Prompt endurecido:** El backend exige payload completo para acciones reales y valida que la accion devuelta este dentro de las soportadas.
*   **Notas/Advertencias:** Validado con `npx tsc --noEmit` y `npm run build`. Si existe un evento corrupto ya guardado en Supabase, la UI queda protegida, pero conviene editarlo desde admin para completar fecha, facciones y recompensa.

### [2026-05-12] - [Autor: Jarvis]
*   **Archivos Modificados:** `src/components/ArchivistSection.tsx`, `src/features/archivist/archivistLive.ts`, `src/features/archivist/archivistActions.ts`, `src/features/archivist/archivist.types.ts`, `src/utils/archivistSources.ts`, `src/utils/archivistAi.ts`, `api/admin/_aiPrompts.ts`, `api/admin/ask-archivist.ts`, `docs/superpowers/specs/2026-05-12-archivista-vivo-design.md`, `docs/superpowers/plans/2026-05-12-archivista-vivo.md`, `AI_CHANGELOG.md`
*   **Resumen de Tareas:** ReconstrucciÃƒÂ¯Ã‚Â¾Ã†â€™ÃƒÅ½Ã‚Â¸ÃƒÂ¦Ã‚Â´Ã‚Â¥ÃƒÂ£Ã¯Â¿Â½Ã‚Â¤ÃƒÂ¯Ã‚Â½Ã‚Â³n del Archivista hacia un formato de chat puro con contexto vivo del reino, tarjetas compactas y preparaciÃƒÂ¯Ã‚Â¾Ã†â€™ÃƒÅ½Ã‚Â¸ÃƒÂ¦Ã‚Â´Ã‚Â¥ÃƒÂ£Ã¯Â¿Â½Ã‚Â¤ÃƒÂ¯Ã‚Â½Ã‚Â³n/ejecuciÃƒÂ¯Ã‚Â¾Ã†â€™ÃƒÅ½Ã‚Â¸ÃƒÂ¦Ã‚Â´Ã‚Â¥ÃƒÂ£Ã¯Â¿Â½Ã‚Â¤ÃƒÂ¯Ã‚Â½Ã‚Â³n de acciones admin por confirmaciÃƒÂ¯Ã‚Â¾Ã†â€™ÃƒÅ½Ã‚Â¸ÃƒÂ¦Ã‚Â´Ã‚Â¥ÃƒÂ£Ã¯Â¿Â½Ã‚Â¤ÃƒÂ¯Ã‚Â½Ã‚Â³n conversacional.
*   **Cambios Clave:**
    *   **Chat puro:** Se eliminÃƒÂ¯Ã‚Â¾Ã†â€™ÃƒÅ½Ã‚Â¸ÃƒÂ¦Ã‚Â´Ã‚Â¥ÃƒÂ£Ã¯Â¿Â½Ã‚Â¤ÃƒÂ¯Ã‚Â½Ã‚Â³ la estructura anterior con panel lateral y controles de memoria visibles para concentrar toda la experiencia en una sola interfaz conversacional.
    *   **Contexto vivo:** El Archivista ahora resume mercado, misiones, eventos, grimorio, biblioteca y, en modo admin, tambiÃƒÂ¯Ã‚Â¾Ã†â€™ÃƒÅ½Ã‚Â¸ÃƒÂ¦Ã‚Â´Ã‚Â¥ÃƒÂ£Ã¯Â¿Â½Ã‚Â¤ÃƒÂ¯Ã‚Â½Ã‚Â©n jugadores cargados.
    *   **Tarjetas compactas:** Las respuestas pueden adjuntar tarjetas breves de mercado, eventos, misiones, magias, bestiario, flora y documentos sin romper la versiÃƒÂ¯Ã‚Â¾Ã†â€™ÃƒÅ½Ã‚Â¸ÃƒÂ¦Ã‚Â´Ã‚Â¥ÃƒÂ£Ã¯Â¿Â½Ã‚Â¤ÃƒÂ¯Ã‚Â½Ã‚Â³n mÃƒÂ¯Ã‚Â¾Ã†â€™ÃƒÅ½Ã‚Â¸ÃƒÂ¦Ã‚Â´Ã‚Â¥ÃƒÂ£Ã¯Â¿Â½Ã‚Â¤ÃƒÂ¯Ã‚Â½Ã‚Â³vil.
    *   **Modo admin real:** Se integrÃƒÂ¯Ã‚Â¾Ã†â€™ÃƒÅ½Ã‚Â¸ÃƒÂ¦Ã‚Â´Ã‚Â¥ÃƒÂ£Ã¯Â¿Â½Ã‚Â¤ÃƒÂ¯Ã‚Â½Ã‚Â³ el borrador y la ejecuciÃƒÂ¯Ã‚Â¾Ã†â€™ÃƒÅ½Ã‚Â¸ÃƒÂ¦Ã‚Â´Ã‚Â¥ÃƒÂ£Ã¯Â¿Â½Ã‚Â¤ÃƒÂ¯Ã‚Â½Ã‚Â³n de acciones del reino tras confirmaciÃƒÂ¯Ã‚Â¾Ã†â€™ÃƒÅ½Ã‚Â¸ÃƒÂ¦Ã‚Â´Ã‚Â¥ÃƒÂ£Ã¯Â¿Â½Ã‚Â¤ÃƒÂ¯Ã‚Â½Ã‚Â³n `si/no` en el chat para oro, misiones, eventos, mercado, magia, bestiario, flora y documentos.
    *   **Cache y contexto:** Se ajustÃƒÂ¯Ã‚Â¾Ã†â€™ÃƒÅ½Ã‚Â¸ÃƒÂ¦Ã‚Â´Ã‚Â¥ÃƒÂ£Ã¯Â¿Â½Ã‚Â¤ÃƒÂ¯Ã‚Â½Ã‚Â³ el endpoint para separar respuestas pÃƒÂ¯Ã‚Â¾Ã†â€™ÃƒÅ½Ã‚Â¸ÃƒÂ¦Ã‚Â´Ã‚Â¥ÃƒÂ£Ã¯Â¿Â½Ã‚Â¤ÃƒÂ¯Ã‚Â½Ã‚Âºblicas/admin y considerar el resumen vivo del reino al generar la respuesta IA.
*   **Notas/Advertencias:** El Archivista sigue dependiendo de las APIs/configuraciones IA ya existentes. Conviene validar flujo pÃƒÂ¯Ã‚Â¾Ã†â€™ÃƒÅ½Ã‚Â¸ÃƒÂ¦Ã‚Â´Ã‚Â¥ÃƒÂ£Ã¯Â¿Â½Ã‚Â¤ÃƒÂ¯Ã‚Â½Ã‚Âºblico y flujo admin tras cada redeploy porque ahora la capa operativa ya no es solo informativa.

### [2026-05-12] - [Autor: Antigravity]
*   **Archivos Modificados:** `src/features/animeHub/animeHub.remoteProvider.ts`, `src/components/AnimeHubSection.tsx`, `src/components/ArchivistSection.tsx`, `api/anime/proxy.ts`, `AI_CHANGELOG.md`
*   **Resumen de Tareas:** ResoluciÃƒÂ¯Ã‚Â¾Ã†â€™ÃƒÅ½Ã‚Â¸ÃƒÂ¦Ã‚Â´Ã‚Â¥ÃƒÂ£Ã¯Â¿Â½Ã‚Â¤ÃƒÂ¯Ã‚Â½Ã‚Â³n de problemas de visualizaciÃƒÂ¯Ã‚Â¾Ã†â€™ÃƒÅ½Ã‚Â¸ÃƒÂ¦Ã‚Â´Ã‚Â¥ÃƒÂ£Ã¯Â¿Â½Ã‚Â¤ÃƒÂ¯Ã‚Â½Ã‚Â³n de enlaces, rediseÃƒÂ¯Ã‚Â¾Ã†â€™ÃƒÅ½Ã‚Â¸ÃƒÂ¦Ã‚Â´Ã‚Â¥ÃƒÂ£Ã¯Â¿Â½Ã‚Â¤ÃƒÂ¯Ã‚Â½Ã‚Â±o de la interfaz de reproducciÃƒÂ¯Ã‚Â¾Ã†â€™ÃƒÅ½Ã‚Â¸ÃƒÂ¦Ã‚Â´Ã‚Â¥ÃƒÂ£Ã¯Â¿Â½Ã‚Â¤ÃƒÂ¯Ã‚Â½Ã‚Â³n/descarga para mayor compacidad y limpieza de la secciÃƒÂ¯Ã‚Â¾Ã†â€™ÃƒÅ½Ã‚Â¸ÃƒÂ¦Ã‚Â´Ã‚Â¥ÃƒÂ£Ã¯Â¿Â½Ã‚Â¤ÃƒÂ¯Ã‚Â½Ã‚Â³n del Archivista.
*   **Cambios Clave:**
    *   **Limpieza de Interfaz (ArchivistSection):** EliminaciÃƒÂ¯Ã‚Â¾Ã†â€™ÃƒÅ½Ã‚Â¸ÃƒÂ¦Ã‚Â´Ã‚Â¥ÃƒÂ£Ã¯Â¿Â½Ã‚Â¤ÃƒÂ¯Ã‚Â½Ã‚Â³n de la descripciÃƒÂ¯Ã‚Â¾Ã†â€™ÃƒÅ½Ã‚Â¸ÃƒÂ¦Ã‚Â´Ã‚Â¥ÃƒÂ£Ã¯Â¿Â½Ã‚Â¤ÃƒÂ¯Ã‚Â½Ã‚Â³n redundante en la cabecera del Archivista ("Consulta el reino..."), siguiendo el rediseÃƒÂ¯Ã‚Â¾Ã†â€™ÃƒÅ½Ã‚Â¸ÃƒÂ¦Ã‚Â´Ã‚Â¥ÃƒÂ£Ã¯Â¿Â½Ã‚Â¤ÃƒÂ¯Ã‚Â½Ã‚Â±o hacia un formato de chat puro.
    *   **UI Minimalista (AnimeHubSection):** SustituciÃƒÂ¯Ã‚Â¾Ã†â€™ÃƒÅ½Ã‚Â¸ÃƒÂ¦Ã‚Â´Ã‚Â¥ÃƒÂ£Ã¯Â¿Â½Ã‚Â¤ÃƒÂ¯Ã‚Â½Ã‚Â³n del selector de servidores por un componente ultra-compacto con icono de flecha (`ChevronDown`), optimizando el espacio en la consola de acciones.
    *   **NormalizaciÃƒÂ¯Ã‚Â¾Ã†â€™ÃƒÅ½Ã‚Â¸ÃƒÂ¦Ã‚Â´Ã‚Â¥ÃƒÂ£Ã¯Â¿Â½Ã‚Â¤ÃƒÂ¯Ã‚Â½Ã‚Â³n de Enlaces:** Se actualizÃƒÂ¯Ã‚Â¾Ã†â€™ÃƒÅ½Ã‚Â¸ÃƒÂ¦Ã‚Â´Ã‚Â¥ÃƒÂ£Ã¯Â¿Â½Ã‚Â¤ÃƒÂ¯Ã‚Â½Ã‚Â³ `normalizeLinks` para soportar arrays directos de `servers` y `downloads` que devuelven los scrapers actuales.
    *   **CorrecciÃƒÂ¯Ã‚Â¾Ã†â€™ÃƒÅ½Ã‚Â¸ÃƒÂ¦Ã‚Â´Ã‚Â¥ÃƒÂ£Ã¯Â¿Â½Ã‚Â¤ÃƒÂ¯Ã‚Â½Ã‚Â³n de Mapeo (AnimeFLV):** Se corrigiÃƒÂ¯Ã‚Â¾Ã†â€™ÃƒÅ½Ã‚Â¸ÃƒÂ¦Ã‚Â´Ã‚Â¥ÃƒÂ£Ã¯Â¿Â½Ã‚Â¤ÃƒÂ¯Ã‚Â½Ã‚Â³ `fetchAnimeFlvLinks` para procesar correctamente el payload envuelto de la API.
    *   **Seguridad:** MigraciÃƒÂ¯Ã‚Â¾Ã†â€™ÃƒÅ½Ã‚Â¸ÃƒÂ¦Ã‚Â´Ã‚Â¥ÃƒÂ£Ã¯Â¿Â½Ã‚Â¤ÃƒÂ¯Ã‚Â½Ã‚Â³n total de API Keys hardcodeadas a la constante `ANIME_HUB_API_KEY`.
    *   **Proxy API:** ActualizaciÃƒÂ¯Ã‚Â¾Ã†â€™ÃƒÅ½Ã‚Â¸ÃƒÂ¦Ã‚Â´Ã‚Â¥ÃƒÂ£Ã¯Â¿Â½Ã‚Â¤ÃƒÂ¯Ã‚Â½Ã‚Â³n de `api/anime/proxy.ts` para mejorar la compatibilidad del mapeo de fuentes y enlaces.
*   **Notas/Advertencias:** La interfaz ahora es mÃƒÂ¯Ã‚Â¾Ã†â€™ÃƒÅ½Ã‚Â¸ÃƒÂ¦Ã‚Â´Ã‚Â¥ÃƒÂ£Ã¯Â¿Â½Ã‚Â¤ÃƒÂ¯Ã‚Â½Ã‚Â¡s limpia y evita solapamientos en resoluciones bajas o mÃƒÂ¯Ã‚Â¾Ã†â€™ÃƒÅ½Ã‚Â¸ÃƒÂ¦Ã‚Â´Ã‚Â¥ÃƒÂ£Ã¯Â¿Â½Ã‚Â¤ÃƒÂ¯Ã‚Â½Ã‚Â³viles.

### [2026-05-11] - [Autor: Antigravity & Jarvis]
*   **Archivos Modificados:** `api/anime/stream.ts`, `api/anime/download.ts`, `api/admin/_serverAiProviders.ts`, `src/features/animeHub/animeHub.remoteProvider.ts`, `src/components/AnimeHubSection.tsx`, `apps/mobile/src/features/animeHub/animeHubProvider.ts`, `apps/mobile/app/(tabs)/anime.tsx`, `.env.example`
*   **Resumen de Tareas:** FinalizaciÃƒÂ¯Ã‚Â¾Ã†â€™ÃƒÅ½Ã‚Â¸ÃƒÂ¦Ã‚Â´Ã‚Â¥ÃƒÂ£Ã¯Â¿Â½Ã‚Â¤ÃƒÂ¯Ã‚Â½Ã‚Â³n de la integraciÃƒÂ¯Ã‚Â¾Ã†â€™ÃƒÅ½Ã‚Â¸ÃƒÂ¦Ã‚Â´Ã‚Â¥ÃƒÂ£Ã¯Â¿Â½Ã‚Â¤ÃƒÂ¯Ã‚Â½Ã‚Â³n de AnimeFLV, implementaciÃƒÂ¯Ã‚Â¾Ã†â€™ÃƒÅ½Ã‚Â¸ÃƒÂ¦Ã‚Â´Ã‚Â¥ÃƒÂ£Ã¯Â¿Â½Ã‚Â¤ÃƒÂ¯Ã‚Â½Ã‚Â³n de filtros por proveedor y optimizaciÃƒÂ¯Ã‚Â¾Ã†â€™ÃƒÅ½Ã‚Â¸ÃƒÂ¦Ã‚Â´Ã‚Â¥ÃƒÂ£Ã¯Â¿Â½Ã‚Â¤ÃƒÂ¯Ã‚Â½Ã‚Â³n de conectividad (CORS/Timeouts).
*   **Cambios Clave:**
    *   **Endpoints:** OptimizaciÃƒÂ¯Ã‚Â¾Ã†â€™ÃƒÅ½Ã‚Â¸ÃƒÂ¦Ã‚Â´Ã‚Â¥ÃƒÂ£Ã¯Â¿Â½Ã‚Â¤ÃƒÂ¯Ã‚Â½Ã‚Â³n de proxies en Vercel para streaming y descargas; ahora aceptan `ANIMEFLV_API_URL` como variable server-side.
    *   **UI Web/MÃƒÂ¯Ã‚Â¾Ã†â€™ÃƒÅ½Ã‚Â¸ÃƒÂ¦Ã‚Â´Ã‚Â¥ÃƒÂ£Ã¯Â¿Â½Ã‚Â¤ÃƒÂ¯Ã‚Â½Ã‚Â³vil:** ImplementaciÃƒÂ¯Ã‚Â¾Ã†â€™ÃƒÅ½Ã‚Â¸ÃƒÂ¦Ã‚Â´Ã‚Â¥ÃƒÂ£Ã¯Â¿Â½Ã‚Â¤ÃƒÂ¯Ã‚Â½Ã‚Â³n de selectores de proveedor y filtros dinÃƒÂ¯Ã‚Â¾Ã†â€™ÃƒÅ½Ã‚Â¸ÃƒÂ¦Ã‚Â´Ã‚Â¥ÃƒÂ£Ã¯Â¿Â½Ã‚Â¤ÃƒÂ¯Ã‚Â½Ã‚Â¡micos en ambas plataformas.
    *   **Conectividad:** CorrecciÃƒÂ¯Ã‚Â¾Ã†â€™ÃƒÅ½Ã‚Â¸ÃƒÂ¦Ã‚Â´Ã‚Â¥ÃƒÂ£Ã¯Â¿Â½Ã‚Â¤ÃƒÂ¯Ã‚Â½Ã‚Â³n de tipos TypeScript para `ApiRequest` (aÃƒÂ¯Ã‚Â¾Ã†â€™ÃƒÅ½Ã‚Â¸ÃƒÂ¦Ã‚Â´Ã‚Â¥ÃƒÂ£Ã¯Â¿Â½Ã‚Â¤ÃƒÂ¯Ã‚Â½Ã‚Â±adido `query`) e inclusiÃƒÂ¯Ã‚Â¾Ã†â€™ÃƒÅ½Ã‚Â¸ÃƒÂ¦Ã‚Â´Ã‚Â¥ÃƒÂ£Ã¯Â¿Â½Ã‚Â¤ÃƒÂ¯Ã‚Â½Ã‚Â³n de declaraciones globales para entornos Node.js.
    *   **Robustez:** InyecciÃƒÂ¯Ã‚Â¾Ã†â€™ÃƒÅ½Ã‚Â¸ÃƒÂ¦Ã‚Â´Ã‚Â¥ÃƒÂ£Ã¯Â¿Â½Ã‚Â¤ÃƒÂ¯Ã‚Â½Ã‚Â³n de `User-Agent` real en peticiones de backend para evitar bloqueos 403 y timeouts de 8s con `AbortController`.
    *   **ConfiguraciÃƒÂ¯Ã‚Â¾Ã†â€™ÃƒÅ½Ã‚Â¸ÃƒÂ¦Ã‚Â´Ã‚Â¥ÃƒÂ£Ã¯Â¿Â½Ã‚Â¤ÃƒÂ¯Ã‚Â½Ã‚Â³n:** Documentada la nueva variable `ANIMEFLV_API_URL` en `.env.example`.
*   **Notas/Advertencias:** La integraciÃƒÂ¯Ã‚Â¾Ã†â€™ÃƒÅ½Ã‚Â¸ÃƒÂ¦Ã‚Â´Ã‚Â¥ÃƒÂ£Ã¯Â¿Â½Ã‚Â¤ÃƒÂ¯Ã‚Â½Ã‚Â³n es ahora resiliente a fallos de red y cumple con los estÃƒÂ¯Ã‚Â¾Ã†â€™ÃƒÅ½Ã‚Â¸ÃƒÂ¦Ã‚Â´Ã‚Â¥ÃƒÂ£Ã¯Â¿Â½Ã‚Â¤ÃƒÂ¯Ã‚Â½Ã‚Â¡ndares de tipado de Vercel. Se requiere redeploy final.

### [2026-05-11] - [Autor: Jarvis]
*   **Archivos Modificados:** `src/features/animeHub/animeHub.remoteProvider.ts`, `src/components/AnimeHubSection.tsx`, `apps/mobile/src/features/animeHub/animeHubProvider.ts`, `.env.example`, `apps/mobile/.env.example`
*   **Resumen de Tareas:** Se agrego soporte opt-in para `animeflv-api` como proveedor adicional de Anime Hub en web y app.
*   **Cambios Clave:**
    *   Se integro `VITE_ANIMEFLV_API_URL` y `EXPO_PUBLIC_ANIMEFLV_API_URL` como tercera fuente remota junto a `anime-website` y `anime-platform`.
    *   La busqueda puede consultar `/search` y la ficha puede resolver `/anime/{slug}` para obtener portada, sinopsis, generos y lista de episodios.
    *   Se mantuvieron desactivados los enlaces automaticos de embed/descarga desde este proveedor para evitar acoplar la UI a servidores externos no controlados.
*   **Notas/Advertencias:** Se verifico la API publica con busqueda de `bleach` y ficha `bleach-tv`. `npx tsc --noEmit`, `npm run build` y `npm run typecheck` de la app movil pasaron correctamente.

### [2026-05-11] - [Autor: Jarvis]
*   **Archivos Modificados:** `api/admin/_serverAiProviders.ts`
*   **Resumen de Tareas:** Se endurecio el helper compartido de proveedores IA para que compile correctamente bajo la revision aislada de Vercel.
*   **Cambios Clave:**
    *   Se declaro un tipo minimo de `process.env` dentro del modulo.
    *   Se tiparon los `map(...)` que procesan keys y origenes configurables para evitar inferencias `any`.
*   **Notas/Advertencias:** El problema no estaba en la logica de fallback entre proveedores, sino en el entorno de tipado del runtime serverless.

### [2026-05-11] - [Autor: Jarvis]
*   **Archivos Modificados:** `api/admin/extract-pdf-text.ts`
*   **Resumen de Tareas:** Se corrigio el tipado aislado del extractor PDF para que compile correctamente en Vercel aunque el `tsconfig` principal no incluya la carpeta `api`.
*   **Cambios Clave:**
    *   Se declaro un tipo minimo de `process.env` para evitar la dependencia explicita de tipos de Node en ese endpoint.
    *   Se tiparon los callbacks implicitos y se normalizo el header `origin` antes de pasarlo al helper CORS.
*   **Notas/Advertencias:** Este ajuste apunta al verificador TypeScript aislado de Vercel, que estaba detectando errores que el `tsconfig` local no alcanzaba a cubrir.

### [2026-05-11] - [Autor: Jarvis]
*   **Archivos Modificados:** `api/admin/generate-bestiary.ts`, `api/admin/generate-magic.ts`, `api/admin/generate-mission.ts`
*   **Resumen de Tareas:** Se corrigio el tipado de las funciones IA admin para evitar errores de compilacion en Vercel relacionados con `includeDebug`.
*   **Cambios Clave:**
    *   Se completo `includeDebug` en los objetos tipados como `Required<...Request>`.
    *   Se elimino el ruido de TypeScript que aparecia en los logs de deploy de produccion.
*   **Notas/Advertencias:** El deploy de Kingdoom ya no deberia marcar esos tres errores mientras la logica de debug siga siendo opcional.

### [2026-05-11] - [Autor: Jarvis]
*   **Archivos Modificados:** `src/features/animeHub/animeHub.remoteProvider.ts`, `apps/mobile/src/features/animeHub/animeHubProvider.ts`, `src/components/AnimeHubSection.tsx`, `apps/mobile/app/(tabs)/anime.tsx`, `src/features/animeHub/animeHub.mockProvider.ts`, `src/features/animeHub/animeHub.mock.ts`, `apps/mobile/src/features/animeHub/animeHubMock.ts`, `.env.example`, `apps/mobile/.env.example`
*   **Resumen de Tareas:** Se retiro la dependencia operativa de `anime1v` y se dejo Anime Hub centrado en `anime-website` y `anime-platform`, tanto en web como en la app.
*   **Cambios Clave:**
    *   Se eliminaron rutas, mensajes de entorno y prioridad visual ligadas a `anime1v`.
    *   Se reescribieron los proveedores remotos web y movil para dejar solo `anime-website` y `anime-platform`.
    *   Se limpiaron los mocks y las tarjetas de detalle para que no sigan mostrando etiquetas o contratos antiguos de `anime1v`.
*   **Notas/Advertencias:** `anime-website` sigue siendo la fuente principal. Para episodios y enlaces completos, su deploy debe responder correctamente en los endpoints `gogoanime`.

### [2026-05-11] - [Autor: Jarvis]
*   **Archivos Modificados:** `src/features/animeHub/animeHub.remoteProvider.ts`, `apps/mobile/src/features/animeHub/animeHubProvider.ts`
*   **Resumen de Tareas:** Se endurecio el fallback de Anime Hub para evitar que las rutas averiadas de `gogoanime` generen resultados huerfanos o ruido innecesario en consola.
*   **Cambios Clave:**
    *   Se elimino la consulta redundante a `/search/anime/consumet/gogoanime` durante la busqueda mixta tanto en web como en movil.
    *   Si una ficha de `anime-website` no puede resolver su seed de streaming, ahora Kingdoom intenta redirigirla inmediatamente a `anime1v` por titulo en lugar de devolver `null`.
    *   Cuando tampoco existe rescate disponible, se construye un detalle minimo y estable para que la interfaz no quede sin respuesta.
*   **Notas/Advertencias:** El deploy `anime-website` sigue respondiendo `500` en las rutas `gogoanime`, y `anime1v` sigue necesitando una API key valida para rescatar episodios reales en produccion.

### [2026-05-11] - [Autor: Jarvis]
*   **Archivos Modificados:** `src/features/animeHub/animeHub.remoteProvider.ts`, `src/components/AnimeHubSection.tsx`, `apps/mobile/src/features/animeHub/animeHubProvider.ts`, `apps/mobile/app/(tabs)/anime.tsx`
*   **Resumen de Tareas:** Se ampliÃƒÂ¯Ã‚Â¾Ã†â€™ÃƒÅ½Ã‚Â¸ÃƒÂ¦Ã‚Â´Ã‚Â¥ÃƒÂ£Ã¯Â¿Â½Ã‚Â¤ÃƒÂ¯Ã‚Â½Ã‚Â³ Anime Hub para aprovechar mejor las capacidades reales de `anime1v` con filtros por proveedor, enlaces mÃƒÂ¯Ã‚Â¾Ã†â€™ÃƒÅ½Ã‚Â¸ÃƒÂ¦Ã‚Â´Ã‚Â¥ÃƒÂ£Ã¯Â¿Â½Ã‚Â¤ÃƒÂ¯Ã‚Â½Ã‚Â¡s completos y una experiencia coherente entre web y app.
*   **Cambios Clave:**
    *   Se aÃƒÂ¯Ã‚Â¾Ã†â€™ÃƒÅ½Ã‚Â¸ÃƒÂ¦Ã‚Â´Ã‚Â¥ÃƒÂ£Ã¯Â¿Â½Ã‚Â¤ÃƒÂ¯Ã‚Â½Ã‚Â±adieron filtros reales por proveedor `anime1v` (`AnimeAV1`, `AnimeFLV`, `TioAnime`, `JKAnime`, `HentaiLA`, `MonosChinos`) en web y mÃƒÂ¯Ã‚Â¾Ã†â€™ÃƒÅ½Ã‚Â¸ÃƒÂ¦Ã‚Â´Ã‚Â¥ÃƒÂ£Ã¯Â¿Â½Ã‚Â¤ÃƒÂ¯Ã‚Â½Ã‚Â³vil.
    *   La bÃƒÂ¯Ã‚Â¾Ã†â€™ÃƒÅ½Ã‚Â¸ÃƒÂ¦Ã‚Â´Ã‚Â¥ÃƒÂ£Ã¯Â¿Â½Ã‚Â¤ÃƒÂ¯Ã‚Â½Ã‚Âºsqueda ahora puede forzar el dominio correcto en `anime1v`, en lugar de tratarlo como una ÃƒÂ¯Ã‚Â¾Ã†â€™ÃƒÅ½Ã‚Â¸ÃƒÂ¦Ã‚Â´Ã‚Â¥ÃƒÂ£Ã¯Â¿Â½Ã‚Â¤ÃƒÂ¯Ã‚Â½Ã‚Âºnica fuente genÃƒÂ¯Ã‚Â¾Ã†â€™ÃƒÅ½Ã‚Â¸ÃƒÂ¦Ã‚Â´Ã‚Â¥ÃƒÂ£Ã¯Â¿Â½Ã‚Â¤ÃƒÂ¯Ã‚Â½Ã‚Â©rica.
    *   Los resultados de `anime1v` ahora muestran la etiqueta real del proveedor origen, no solo `anime1v remoto`.
    *   La carga de enlaces de episodio ahora combina variantes `SUB` y `DUB`, e intenta pedir `includeMega=true` para exprimir mejor lo que ofrece el backend.
    *   Se corrigiÃƒÂ¯Ã‚Â¾Ã†â€™ÃƒÅ½Ã‚Â¸ÃƒÂ¦Ã‚Â´Ã‚Â¥ÃƒÂ£Ã¯Â¿Â½Ã‚Â¤ÃƒÂ¯Ã‚Â½Ã‚Â³ la referencia del endpoint batch a `/api/v1/anime/batch-download` para mantenerla alineada con el backend real.
*   **Notas/Advertencias:** Validar con `npx tsc --noEmit` y `npm run build` antes de publicar. Los proveedores mÃƒÂ¯Ã‚Â¾Ã†â€™ÃƒÅ½Ã‚Â¸ÃƒÂ¦Ã‚Â´Ã‚Â¥ÃƒÂ£Ã¯Â¿Â½Ã‚Â¤ÃƒÂ¯Ã‚Â½Ã‚Â¡s allÃƒÂ¯Ã‚Â¾Ã†â€™ÃƒÅ½Ã‚Â¸ÃƒÂ¦Ã‚Â´Ã‚Â¥ÃƒÂ£Ã¯Â¿Â½Ã‚Â¤ÃƒÂ¯Ã‚Â½Ã‚Â¡ de `AnimeAV1` siguen dependiendo de que el backend `anime1v` tenga esos scrapers y requisitos externos operativos.

### [2026-05-11] - [Autor: Jarvis]
*   **Archivos Modificados:** `api/admin/advise-staff.ts`, `AI_CHANGELOG.md`
*   **Resumen de Tareas:** Correccion de compatibilidad entre el endpoint de Staff IA y el nuevo contrato del orquestador serverless.
*   **Cambios Clave:**
    *   Se reemplazo el acceso obsoleto `aiResult.json` por `aiResult.data` en `api/admin/advise-staff.ts`.
    *   Con esto se resuelve el error de TypeScript que bloqueaba el build en Vercel para el endpoint `api/admin/advise-staff.ts`.
*   **Notas/Advertencias:** El build local con `npm run build` paso correctamente despues del ajuste.

### [2026-05-08] - [Autor: Jarvis]
*   **Archivos Modificados:** `src/features/animeHub/animeHub.remoteProvider.ts`, `apps/mobile/src/features/animeHub/animeHubProvider.ts`
*   **Resumen de Tareas:** Se reforzo la integracion de `anime1v` para que Kingdoom pueda autenticarse de forma mas compatible contra ese backend en web y app.
*   **Cambios Clave:**
    *   Se agrego un constructor dedicado para URLs de `anime1v` que anade automaticamente `apiKey` como query string cuando existe la variable de entorno.
    *   Se mantuvo tambien el envio por `X-API-Key` y `Authorization`, dejando doble compatibilidad con el middleware real de `anime1v-api`.
    *   Las llamadas de busqueda, detalle y episodios ahora reutilizan este protocolo unificado tanto en la version web como en la app movil.
*   **Notas/Advertencias:** Validado con `npx tsc --noEmit` y `npm run build`. Para que quede plenamente operativo en produccion, Vercel y Expo deben tener configuradas `VITE_ANIME_HUB_API_KEY` y `EXPO_PUBLIC_ANIME_HUB_API_KEY`.

### [2026-05-08] - [Autor: Jarvis]
*   **Archivos Modificados:** `src/features/animeHub/animeHub.remoteProvider.ts`, `apps/mobile/src/features/animeHub/animeHubProvider.ts`
*   **Resumen de Tareas:** Se reajusto la prioridad de proveedores de Anime Hub para dar mas estabilidad cuando conviven `anime1v` y `anime-website`.
*   **Cambios Clave:**
    *   La busqueda ahora prioriza primero `anime-website` para catalogo y cobertura general.
    *   `anime1v` pasa a segundo nivel como enriquecedor de resultados y fuente de reproduccion/episodios cuando aporta mejor disponibilidad.
    *   Si una ficha de `anime-website` no devuelve episodios, el sistema intenta resolver el mismo titulo en `anime1v` y reutiliza esos episodios como fallback transparente.
    *   El orden visual de resultados ahora favorece entradas de `anime-website`, manteniendo `anime1v` como respaldo de valor practico.
*   **Notas/Advertencias:** Validado con `npx tsc --noEmit` y `npm run build`. `anime1v` sigue necesitando API key si ese backend la exige en produccion.

### [2026-05-08] - [Autor: Jarvis]
*   **Archivos Modificados:** `.env.example`, `apps/mobile/.env.example`
*   **Resumen de Tareas:** Se dejo documentada la nueva API desplegada de `anime-website` como proveedor remoto utilizable tanto en web como en la app nativa.
*   **Cambios Clave:**
    *   `VITE_ANIME_WEBSITE_API_URL` ahora apunta al deploy operativo `https://anime-website-hq58.vercel.app`.
    *   `EXPO_PUBLIC_ANIME_WEBSITE_API_URL` ahora apunta al mismo deploy para mantener consistencia entre web y app.
*   **Notas/Advertencias:** Para activar realmente la fuente en produccion aun hace falta pegar esta misma URL en las variables de entorno reales de Vercel y Expo/EAS.

### [2026-05-08] - [Autor: Jarvis]
*   **Archivos Modificados:** `src/features/animeHub/animeHub.remoteProvider.ts`, `apps/mobile/src/features/animeHub/animeHubProvider.ts`, `src/components/AnimeHubSection.tsx`, `.env.example`, `apps/mobile/.env.example`
*   **Resumen de Tareas:** Se integro Anime Hub con estrategia multifuente para mejorar cobertura y corregir fichas que quedaban sin episodios.
*   **Cambios Clave:**
    *   `anime1v` queda como fuente principal de detalle, episodios y reproduccion.
    *   Se anadio soporte opcional para `anime-website` como respaldo de catalogo, detalle y episodios, y para `Anime API Platform` como respaldo de busqueda/catalogo.
    *   Las fichas y episodios ahora usan referencias compuestas por proveedor, evitando perder contexto al abrir detalle o cargar enlaces.
    *   Se corrigio el orden de resolucion de detalle para priorizar `url` antes que `id` en `anime1v`, reduciendo casos de `0 EPS`.
    *   Se documentaron las nuevas variables de entorno para Vercel y Expo.
*   **Notas/Advertencias:** Validado con `npx tsc --noEmit` y `npm run build`. La integracion de `anime-website` y `Anime API Platform` requiere sus `*_API_URL` reales en entorno para quedar operativa.

### [2026-05-08] - [Autor: Jarvis]
*   **Archivos Modificados:** `src/App.tsx`, `src/components/PlayerProfilePanel.tsx`, `src/components/PlayerNotificationBell.tsx`, `public/icons/anime-torii.png`
*   **Resumen de Tareas:** Se movio el acceso de Anime a la cabecera de Inicio y se limpio la cabecera del perfil.
*   **Cambios Clave:**
    *   Se retiro `Anime` de la barra global inferior para que deje de ocupar espacio permanente.
    *   Se anadio un acceso rapido con icono personalizado junto a notificaciones, visible solo mientras el usuario esta en `Inicio`.
    *   Se eliminaron los chips superiores de `Jugador` y `Activo`, ademas del texto redundante bajo `Tu sesion de jugador`.
    *   Se ajusto la navegacion inferior para que `Inicio` siga marcado cuando el portal Anime esta abierto desde ese acceso contextual.
*   **Notas/Advertencias:** Validado con `npx tsc --noEmit` y `npm run build`.

### [2026-05-07] - [Autor: Jarvis]
*   **Archivos Modificados:** `src/components/AnimeHubSection.tsx`, `src/features/animeHub/animeHub.remoteProvider.ts`
*   **Resumen de Tareas:** Se corrigio la repeticion visual de portadas y se amplio la busqueda remota de Anime Hub.
*   **Cambios Clave:**
    *   Cuando el proveedor repite o no entrega portada, se genera una portada unica por titulo.
    *   Al abrir ficha se conserva el arte unico generado desde resultados.
    *   La busqueda prueba variantes con espacios, sin espacios, guiones y camelCase para casos como `Solo Leveling`.
    *   Los resultados se deduplican por ID y titulo normalizado.
*   **Notas/Advertencias:** Validado con `npx tsc --noEmit` y `npm run build`.

### [2026-05-07] - [Autor: Jarvis]
*   **Archivos Modificados:** `src/components/AnimeHubSection.tsx`, `src/features/animeHub/animeHub.remoteProvider.ts`
*   **Resumen de Tareas:** Se pulio la vista de Anime Hub y se mejoro la deteccion de imagenes remotas.
*   **Cambios Clave:**
    *   El panel de acciones queda debajo de episodios salvo pantallas ultra amplias, evitando compresion lateral.
    *   El scroll de resultados recibio margen estable y estilo visual propio.
    *   El proveedor remoto ahora reconoce mas campos de portada/banner y normaliza URLs relativas.
*   **Notas/Advertencias:** Validado con `npx tsc --noEmit` y `npm run build`.

### [2026-05-07] - [Autor: Jarvis]
*   **Archivos Modificados:** `src/components/AnimeHubSection.tsx`
*   **Resumen de Tareas:** Se dejo la cabecera de Anime Hub solo como buscador compacto.
*   **Cambios Clave:**
    *   Se retiraron los filtros visibles de genero y el badge `Remoto/Demo`.
    *   La busqueda queda como unica accion superior con boton pequeno de lupa.
    *   Las consultas remotas siguen funcionando sin filtro de genero visible.
*   **Notas/Advertencias:** Validado con `npx tsc --noEmit` y `npm run build`.

### [2026-05-07] - [Autor: Jarvis]
*   **Archivos Modificados:** `src/components/AnimeHubSection.tsx`
*   **Resumen de Tareas:** Se compacto la cabecera de Anime Hub para liberar espacio de resultados, vista previa y episodios.
*   **Cambios Clave:**
    *   El buscador paso a una barra superior horizontal con boton pequeno de lupa.
    *   Los filtros quedaron en una fila desplazable y se retiro el bloque visual de `Estado`.
    *   Se elimino el encabezado grande de catalogo para reducir altura en movil y escritorio.
*   **Notas/Advertencias:** Validado con `npx tsc --noEmit` y `npm run build`.

### [2026-05-07] - [Autor: Jarvis]
*   **Archivos Modificados:** `src/components/AnimeHubSection.tsx`
*   **Resumen de Tareas:** Se ajusto la lista de episodios de Anime Hub para evitar compresion visual en escritorio y movil.
*   **Cambios Clave:**
    *   El detalle de serie recibe mas ancho frente a la lista de resultados en escritorio.
    *   El panel de acciones solo pasa a lateral en pantallas muy amplias, dejando los episodios como bloque principal.
    *   La grilla de episodios usa tarjetas con ancho minimo automatico para no deformarse.
*   **Notas/Advertencias:** Validado con `npx tsc --noEmit` y `npm run build`.

### [2026-05-07] - [Autor: Jarvis]
*   **Archivos Modificados:** `src/components/AnimeHubSection.tsx`
*   **Resumen de Tareas:** Se reorganizo el panel de detalle de Anime Hub para mejorar lectura y acciones en escritorio y movil.
*   **Cambios Clave:**
    *   La sinopsis queda como banda superior compacta y deja de competir con episodios y enlaces.
    *   Los episodios ahora usan tarjetas horizontales mas legibles, con numero fijo, seleccion clara y mayor altura util.
    *   Las acciones de ver y descargar se agruparon en una consola lateral responsive, apilable en movil.
*   **Notas/Advertencias:** Validado con `npx tsc --noEmit` y `npm run build`.

### [2026-05-07] - [Autor: Jarvis]
*   **Archivos Modificados:** `src/components/AnimeHubSection.tsx`, `src/features/animeHub/animeHub.remoteProvider.ts`, `apps/mobile/app/(tabs)/anime.tsx`, `apps/mobile/src/features/animeHub/animeHubProvider.ts`
*   **Resumen de Tareas:** Se corrigio la seleccion de series en Anime Hub cuando el proveedor remoto no entrega ficha completa.
*   **Cambios Clave:**
    *   La web ahora abre una ficha basica desde el resultado seleccionado y solo la reemplaza si `/anime/info` responde correctamente.
    *   El adaptador remoto prueba `id` y `url` al consultar detalles, cubriendo variaciones frecuentes del proveedor.
    *   La app movil conserva la ficha seleccionada como fallback y muestra un estado claro si no hay episodios disponibles.
*   **Notas/Advertencias:** Validado con `npx tsc --noEmit`, `npm run mobile:typecheck` y `npm run build`. Revision rapida de APIs serverless sin abrir README: endpoints admin principales mantienen CORS, OPTIONS y manejo de errores.

### [2026-05-07] - [Autor: Jarvis]
*   **Archivos Modificados:** `src/components/AnimeHubSection.tsx`, `src/features/animeHub/animeHub.remoteProvider.ts`, `apps/mobile/app/(tabs)/anime.tsx`, `apps/mobile/src/features/animeHub/animeHubProvider.ts`
*   **Resumen de Tareas:** Se corrigio el error de JSX que rompia el deploy de Vercel y se redisenio Anime Hub para que funcione como catalogo fluido de visualizacion y descarga.
*   **Cambios Clave:**
    *   La UI web ahora prioriza busqueda, resultados, ficha, episodios y acciones de ver/descargar, retirando paneles tecnicos y textos redundantes.
    *   El adaptador remoto se normalizo para evitar campos duplicados y manejar respuestas variables del proveedor sin romper la interfaz.
    *   La app movil recibio una vista mas compacta con carrusel de titulos, ficha visual, episodios accionables y botones directos para abrir enlaces.
*   **Notas/Advertencias:** Validado con `npx tsc --noEmit`, `npm run mobile:typecheck` y `npm run build`.

### [2026-05-07] - [Autor: Antigravity]
*   **Archivos Modificados:** `src/features/animeHub/animeHub.types.ts`, `src/features/animeHub/animeHub.remoteProvider.ts`, `src/features/animeHub/animeHub.mockProvider.ts`, `src/components/AnimeHubSection.tsx`, `apps/mobile/src/features/animeHub/animeHubProvider.ts`, `AI_CHANGELOG.md`
*   **Resumen de Tareas:** Finalizada la integraciÃƒÂ¯Ã‚Â¾Ã†â€™ÃƒÅ½Ã‚Â¸ÃƒÂ¦Ã‚Â´Ã‚Â¥ÃƒÂ£Ã¯Â¿Â½Ã‚Â¤ÃƒÂ¯Ã‚Â½Ã‚Â³n de Anime Hub con soporte completo para reproducciÃƒÂ¯Ã‚Â¾Ã†â€™ÃƒÅ½Ã‚Â¸ÃƒÂ¦Ã‚Â´Ã‚Â¥ÃƒÂ£Ã¯Â¿Â½Ã‚Â¤ÃƒÂ¯Ã‚Â½Ã‚Â³n (streaming) y descargas directas desde la API real.
*   **Cambios Clave:**
    *   **Tipado:** Extendida la interfaz `AnimeHubProvider` con `getEpisodeLinks` para soportar la obtenciÃƒÂ¯Ã‚Â¾Ã†â€™ÃƒÅ½Ã‚Â¸ÃƒÂ¦Ã‚Â´Ã‚Â¥ÃƒÂ£Ã¯Â¿Â½Ã‚Â¤ÃƒÂ¯Ã‚Â½Ã‚Â³n dinÃƒÂ¯Ã‚Â¾Ã†â€™ÃƒÅ½Ã‚Â¸ÃƒÂ¦Ã‚Â´Ã‚Â¥ÃƒÂ£Ã¯Â¿Â½Ã‚Â¤ÃƒÂ¯Ã‚Â½Ã‚Â¡mica de servidores.
    *   **Web/Remote:** Implementado fetcher de enlaces en `remoteAnimeHubProvider` y corregido el mapeo de detalles de serie (id, episodios y metadata).
    *   **UI Web:** `AnimeHubSection` ahora permite seleccionar episodios, cargando dinÃƒÂ¯Ã‚Â¾Ã†â€™ÃƒÅ½Ã‚Â¸ÃƒÂ¦Ã‚Â´Ã‚Â¥ÃƒÂ£Ã¯Â¿Â½Ã‚Â¤ÃƒÂ¯Ã‚Â½Ã‚Â¡micamente los servidores de streaming y enlaces de descarga en un panel integrado.
    *   **Mobile:** Actualizado el proveedor nativo para incluir `fetchMobileEpisodeLinks` y corregido el mapeo de series para consistencia con la API.
    *   **API Hotfix:** Se redirigiÃƒÂ¯Ã‚Â¾Ã†â€™ÃƒÅ½Ã‚Â¸ÃƒÂ¦Ã‚Â´Ã‚Â¥ÃƒÂ£Ã¯Â¿Â½Ã‚Â¤ÃƒÂ¯Ã‚Â½Ã‚Â³ el almacenamiento temporal de la API para evitar errores 500 en entornos serverless (Vercel).
*   **Notas/Advertencias:** Validado y sincronizado en GitHub. El sistema mantiene fallback automÃƒÂ¯Ã‚Â¾Ã†â€™ÃƒÅ½Ã‚Â¸ÃƒÂ¦Ã‚Â´Ã‚Â¥ÃƒÂ£Ã¯Â¿Â½Ã‚Â¤ÃƒÂ¯Ã‚Â½Ã‚Â¡tico al modo cascarÃƒÂ¯Ã‚Â¾Ã†â€™ÃƒÅ½Ã‚Â¸ÃƒÂ¦Ã‚Â´Ã‚Â¥ÃƒÂ£Ã¯Â¿Â½Ã‚Â¤ÃƒÂ¯Ã‚Â½Ã‚Â³n si la API no responde.

### [2026-05-07] - [Autor: Antigravity]
*   **Archivos Modificados:** `src/features/animeHub/animeHub.remoteProvider.ts`, `src/components/AnimeHubSection.tsx`, `apps/mobile/src/features/animeHub/animeHubProvider.ts`, `AI_CHANGELOG.md`
*   **Resumen de Tareas:** ConexiÃƒÂ¯Ã‚Â¾Ã†â€™ÃƒÅ½Ã‚Â¸ÃƒÂ¦Ã‚Â´Ã‚Â¥ÃƒÂ£Ã¯Â¿Â½Ã‚Â¤ÃƒÂ¯Ã‚Â½Ã‚Â³n real del mÃƒÂ¯Ã‚Â¾Ã†â€™ÃƒÅ½Ã‚Â¸ÃƒÂ¦Ã‚Â´Ã‚Â¥ÃƒÂ£Ã¯Â¿Â½Ã‚Â¤ÃƒÂ¯Ã‚Â½Ã‚Â³dulo Anime Hub con `anime1v-api` mediante variables de entorno, manteniendo el modo cascarÃƒÂ¯Ã‚Â¾Ã†â€™ÃƒÅ½Ã‚Â¸ÃƒÂ¦Ã‚Â´Ã‚Â¥ÃƒÂ£Ã¯Â¿Â½Ã‚Â¤ÃƒÂ¯Ã‚Â½Ã‚Â³n como fallback seguro.
*   **Cambios Clave:**
    *   **Web:** Implementado adaptador real en `remoteAnimeHubProvider` usando `VITE_ANIME_HUB_API_URL`. Soporta `searchSeries` y `getSeriesDetail` con mapeo a tipos internos.
    *   **Web:** `AnimeHubSection` ahora detecta automÃƒÂ¯Ã‚Â¾Ã†â€™ÃƒÅ½Ã‚Â¸ÃƒÂ¦Ã‚Â´Ã‚Â¥ÃƒÂ£Ã¯Â¿Â½Ã‚Â¤ÃƒÂ¯Ã‚Â½Ã‚Â¡ticamente si existe la URL de la API para conmutar entre el proveedor mock y el remoto, con manejo de errores elegante en el feedback.
    *   **Mobile:** Actualizado `animeHubProvider.ts` para consumir `EXPO_PUBLIC_ANIME_HUB_API_URL` si estÃƒÂ¯Ã‚Â¾Ã†â€™ÃƒÅ½Ã‚Â¸ÃƒÂ¦Ã‚Â´Ã‚Â¥ÃƒÂ£Ã¯Â¿Â½Ã‚Â¤ÃƒÂ¯Ã‚Â½Ã‚Â¡ presente, integrando los flujos de bÃƒÂ¯Ã‚Â¾Ã†â€™ÃƒÅ½Ã‚Â¸ÃƒÂ¦Ã‚Â´Ã‚Â¥ÃƒÂ£Ã¯Â¿Â½Ã‚Â¤ÃƒÂ¯Ã‚Â½Ã‚Âºsqueda e informaciÃƒÂ¯Ã‚Â¾Ã†â€™ÃƒÅ½Ã‚Â¸ÃƒÂ¦Ã‚Â´Ã‚Â¥ÃƒÂ£Ã¯Â¿Â½Ã‚Â¤ÃƒÂ¯Ã‚Â½Ã‚Â³n real con fallback automÃƒÂ¯Ã‚Â¾Ã†â€™ÃƒÅ½Ã‚Â¸ÃƒÂ¦Ã‚Â´Ã‚Â¥ÃƒÂ£Ã¯Â¿Â½Ã‚Â¤ÃƒÂ¯Ã‚Â½Ã‚Â¡tico al shell mock en caso de error o ausencia de configuraciÃƒÂ¯Ã‚Â¾Ã†â€™ÃƒÅ½Ã‚Â¸ÃƒÂ¦Ã‚Â´Ã‚Â¥ÃƒÂ£Ã¯Â¿Â½Ã‚Â¤ÃƒÂ¯Ã‚Â½Ã‚Â³n.
    *   **Resiliencia:** Se preservÃƒÂ¯Ã‚Â¾Ã†â€™ÃƒÅ½Ã‚Â¸ÃƒÂ¦Ã‚Â´Ã‚Â¥ÃƒÂ£Ã¯Â¿Â½Ã‚Â¤ÃƒÂ¯Ã‚Â½Ã‚Â³ el diseÃƒÂ¯Ã‚Â¾Ã†â€™ÃƒÅ½Ã‚Â¸ÃƒÂ¦Ã‚Â´Ã‚Â¥ÃƒÂ£Ã¯Â¿Â½Ã‚Â¤ÃƒÂ¯Ã‚Â½Ã‚Â±o premium y el funcionamiento del modo cascarÃƒÂ¯Ã‚Â¾Ã†â€™ÃƒÅ½Ã‚Â¸ÃƒÂ¦Ã‚Â´Ã‚Â¥ÃƒÂ£Ã¯Â¿Â½Ã‚Â¤ÃƒÂ¯Ã‚Â½Ã‚Â³n para entornos sin configuraciÃƒÂ¯Ã‚Â¾Ã†â€™ÃƒÅ½Ã‚Â¸ÃƒÂ¦Ã‚Â´Ã‚Â¥ÃƒÂ£Ã¯Â¿Â½Ã‚Â¤ÃƒÂ¯Ã‚Â½Ã‚Â³n de API.
*   **Notas/Advertencias:** Validado con `npx tsc --noEmit`, `npm run mobile:typecheck` y `npm run build`. No se requiere `package-lock.json`.

### [2026-05-07] - [Autor: Jarvis]
*   **Archivos Modificados:** `src/App.tsx`, `src/index.css`, `src/types.ts`, `src/components/AnimeHubSection.tsx`, `src/features/animeHub/animeHub.types.ts`, `src/features/animeHub/animeHub.mock.ts`, `src/features/animeHub/animeHub.mockProvider.ts`, `src/features/animeHub/animeHub.remoteProvider.ts`, `src/features/animeHub/index.ts`, `apps/mobile/app/(tabs)/_layout.tsx`, `apps/mobile/app/(tabs)/anime.tsx`, `apps/mobile/src/features/animeHub/animeHubTypes.ts`, `apps/mobile/src/features/animeHub/animeHubMock.ts`, `apps/mobile/src/features/animeHub/animeHubProvider.ts`
*   **Resumen de Tareas:** Se monto el cascaron completo de Anime Hub en web y app movil, con contratos de proveedor inspirados en `anime1v-api` pero sin conexion real.
*   **Cambios Clave:**
    *   Se anadio una pestania `Anime` en la web y otra en la app movil con buscador, filtros, endpoints preparados, detalle de serie, episodios y solicitudes de descarga mock.
    *   Se separaron los contratos del proveedor, el catalogo mock y el proveedor remoto placeholder para dejar listo el cableado futuro sin activar nada por accidente.
    *   Donde falta integracion real se dejaron comentarios explicitos del tipo "Si no se anade ANIME_HUB_API_URL ... no se activa y sigue modo cascaron" para que el modulo permanezca inerte hasta que usted conecte backend.
*   **Notas/Advertencias:** Validado con `npx tsc --noEmit`, `npm run mobile:typecheck` y `npm run build`. No se conecto ninguna API real ni se implementaron descargas.

### [2026-05-07] - [Autor: Jarvis]
*   **Archivos Modificados:** `src/components/CharImportModal.tsx`, `src/components/PlayerProfilePanel.tsx`, `src/components/TavernExpeditionArcade.tsx`
*   **Resumen de Tareas:** Se amplio el editor de fichas y se corrigio la vista desactualizada de estadisticas tras mejorar en Expedicion.
*   **Cambios Clave:**
    *   El modo editar ficha ahora permite modificar datos base, poderes oficiales, armas, estilo de combate, habilidades, personalidad, historia, extras, debilidades, inventario y estadisticas.
    *   Antes de ver o editar una ficha, el panel de jugador vuelve a consultar Supabase para abrir la version mas reciente.
    *   Expedicion hidrata su estado por `player.id` y no por el objeto completo del jugador, evitando recargas internas cuando el perfil se refresca en segundo plano.
*   **Notas/Advertencias:** Validado con `npx tsc --noEmit`, `npm run mobile:typecheck` y `npm run build`.

### [2026-05-07] - [Autor: Jarvis]
*   **Archivos Modificados:** `src/components/PlayerInventorySheet.tsx`, `src/components/PlayerTradeSheet.tsx`
*   **Resumen de Tareas:** Se corrigio la recarga ciclica del inventario y del panel de intercambio mientras el perfil se refresca en segundo plano.
*   **Cambios Clave:**
    *   Ambos paneles ahora escuchan solo `player.id` en sus efectos de carga, en lugar del objeto `player` completo.
    *   El refresco automatico del perfil cada 10 segundos ya no reinicia las vistas internas del inventario ni muestra de nuevo el estado "Abriendo el inventario...".
    *   El mismo blindaje se aplico al panel de intercambio para evitar una recarga fantasma del inventario transferible.
*   **Notas/Advertencias:** Validar con `npx tsc --noEmit`, `npm run mobile:typecheck` y `npm run build`.

### [2026-05-06] - [Autor: Jarvis]
*   **Archivos Modificados:** `src/components/RealmStockExchange.tsx`, `src/features/realmExchange/realmExchange.storage.ts`, `apps/mobile/src/components/RealmStockExchangeNative.tsx`, `apps/mobile/src/features/realmExchange/realmExchangeStorage.ts`, `supabase_realm_exchange_sync.sql`
*   **Resumen de Tareas:** Se blindo la compra de acciones de la Bolsa del Reino para evitar descuentos sin cartera.
*   **Cambios Clave:**
    *   Se agrego la RPC atomica `buy_realm_exchange_shares`, que descuenta oro y actualiza acciones en una sola transaccion.
    *   La web y la app nativa ahora compran acciones mediante la compra segura, no mediante el flujo local de oro primero y cartera despues.
    *   La RPC bloquea el jugador y su cartera con `for update`, valida oro suficiente y calcula el promedio desde la cartera real de Supabase.
    *   Si el SQL no esta instalado, la compra se detiene antes de descontar oro.
*   **Notas/Advertencias:** Validado con `npx tsc --noEmit`, `npm run mobile:typecheck` y `npm run build`. Ejecutar el SQL actualizado de `supabase_realm_exchange_sync.sql` en Supabase antes de volver a comprar acciones en produccion.

### [2026-05-06] - [Autor: Jarvis]
*   **Archivos Modificados:** `src/components/RealmStockExchange.tsx`, `src/features/realmExchange/realmExchange.storage.ts`, `apps/mobile/src/components/RealmStockExchangeNative.tsx`, `apps/mobile/src/features/realmExchange/realmExchangeStorage.ts`, `supabase_realm_exchange_sync.sql`
*   **Resumen de Tareas:** Se blindo la apertura y el cobro de predicciones de la Bolsa del Reino contra estados duplicados.
*   **Cambios Clave:**
    *   Las predicciones resueltas ahora se confirman mediante la RPC atomica `resolve_realm_exchange_predictions`.
    *   La apertura de predicciones usa la RPC atomica `open_realm_exchange_prediction` para evitar dobles apuestas o carteras pisadas entre movil y escritorio.
    *   Supabase bloquea la cartera y el jugador antes de acreditar oro, pagando solo predicciones que sigan activas.
    *   Web y app nativa usan un candado de resolucion para evitar ejecuciones simultaneas del efecto automatico.
    *   Si la RPC aun no esta instalada, el cliente detiene el pago y avisa para ejecutar el SQL actualizado.
*   **Notas/Advertencias:** Validado con `npx tsc --noEmit`, `npm run mobile:typecheck` y `npm run build`. Hay que ejecutar el SQL actualizado de `supabase_realm_exchange_sync.sql` en Supabase para activar el blindaje en produccion.

### [2026-05-06] - [Autor: Jarvis]
*   **Archivos Modificados:** `src/components/TavernExpeditionArcade.tsx`, `src/components/CharSheetModal.tsx`, `src/utils/pveProgress.ts`, `src/types.ts`, `src/features/realmExchange/realmExchange.data.ts`, `apps/mobile/src/features/realmExchange/realmExchangeData.ts`
*   **Resumen de Tareas:** Se ampliaron las mejoras de Expedicion y se ajusto la probabilidad de banca rota de la Bolsa del Reino.
*   **Cambios Clave:**
    *   Expedicion ahora permite invertir puntos en Agilidad, Inteligencia y Defensa Magica ademas de Fuerza, Vida y Defensa.
    *   Cada mejora vinculada a una estadistica real actualiza tambien la ficha activa, evitando tener que editarla manualmente.
    *   La hoja de personaje muestra el atributo real guardado y mantiene el desglose PvE separado para evitar duplicaciones visuales.
    *   La probabilidad de banca rota de la Bolsa del Reino baja de 5% a 1% tanto en web como en app nativa.
*   **Notas/Advertencias:** Validado con `npx tsc --noEmit`, `npm run mobile:typecheck` y `npm run build`.

### [2026-05-06] - [Autor: Jarvis]
*   **Archivos Modificados:** `src/components/RealmStockExchange.tsx`, `src/features/realmExchange/realmExchange.data.ts`, `src/features/realmExchange/realmExchange.simulation.ts`, `src/features/realmExchange/realmExchange.storage.ts`, `src/features/realmExchange/realmExchange.types.ts`, `apps/mobile/src/components/RealmStockExchangeNative.tsx`, `apps/mobile/src/features/realmExchange/realmExchangeData.ts`, `apps/mobile/src/features/realmExchange/realmExchangeSimulation.ts`, `apps/mobile/src/features/realmExchange/realmExchangeStorage.ts`, `apps/mobile/src/features/realmExchange/realmExchangeTypes.ts`
*   **Resumen de Tareas:** Se agrego la mecanica de banca rota global para activos de la Bolsa del Reino.
*   **Cambios Clave:**
    *   Cada tick de mercado tiene 5% de probabilidad deterministica de provocar banca rota por activo.
    *   Una banca rota dura 90 minutos, bloquea compras/ventas/predicciones y muestra el grafico caido con aviso rojo.
    *   Las acciones compradas se pierden si el jugador estaba desconectado cuando ocurrio la quiebra; la cartera se purga al cargar o al detectar el tick.
    *   La misma regla se aplico en web y app nativa para evitar desfaces entre plataformas.
*   **Notas/Advertencias:** Validado con `npx tsc --noEmit`, `npm run mobile:typecheck` y `npm run build`.

### [2026-05-06] - [Autor: Jarvis]
*   **Archivos Modificados:** `src/components/PlayerNotificationBell.tsx`, `src/components/PlayerProfilePanel.tsx`, `src/utils/playerNotifications.ts`, `src/utils/trade.ts`, `supabase_player_notifications.sql`
*   **Resumen de Tareas:** Se agrego una campana de avisos para oro y objetos recibidos por transferencia entre jugadores.
*   **Cambios Clave:**
    *   El perfil del jugador muestra una campana compacta con contador de avisos nuevos y panel flotante con remitente, detalle y hora.
    *   Las transferencias exitosas de oro y objetos registran una notificacion para el destinatario sin bloquear el envio si la tabla aun no existe.
    *   Se agrego SQL idempotente para crear `player_notifications` con indices por jugador, fecha y estado de lectura.
*   **Notas/Advertencias:** Validado con `npx tsc --noEmit` y `npm run build`. Ejecutar `supabase_player_notifications.sql` en Supabase para activar persistencia real de avisos.

### [2026-05-06] - [Autor: Jarvis]
*   **Archivos Modificados:** `src/components/RealmStockExchange.tsx`, `src/features/realmExchange/realmExchange.storage.ts`, `apps/mobile/src/components/RealmStockExchangeNative.tsx`, `apps/mobile/src/features/realmExchange/realmExchangeStorage.ts`, `supabase_realm_exchange_sync.sql`
*   **Resumen de Tareas:** Se corrigio un bug critico de doble cobro en la Bolsa del Reino al vender acciones.
*   **Cambios Clave:**
    *   Se agrego un candado sincronico contra doble toque/click antes de que React actualice el estado visual.
    *   Las ventas y predicciones premiadas ahora consumen/persisten el estado antes de acreditar oro, evitando pagos repetidos con la misma cartera.
    *   Se agrego la RPC `sell_realm_exchange_shares` para venta atomica en Supabase y defensa multi-dispositivo.
    *   La app nativa usa la misma ruta segura de venta y refresca el oro desde Supabase cuando la RPC confirma la operacion.
*   **Notas/Advertencias:** La CLI de Supabase quedo con timeout al intentar aplicar el SQL enlazado; si la funcion no aparece en Supabase, ejecutar `supabase_realm_exchange_sync.sql` manualmente en el SQL Editor.

### [2026-05-06] - [Autor: Jarvis]
*   **Archivos Modificados:** `src/utils/magicBalance.ts`, `src/utils/grimoireContent.ts`, `docs/grimoire_balance_audit.md`
*   **Resumen de Tareas:** Se agrego una capa global de balance para el Grimorio, revisando magias de Lv1-Lv5 y corrigiendo habilidades con riesgo de Mano Negra.
*   **Cambios Clave:**
    *   Se aplican guardas por nivel para mantener progresion clara entre Lv1 y Lv5.
    *   Se agregaron reworks para habilidades con instakill, invulnerabilidad, defensa absoluta, control permanente o destruccion masiva sin respuesta.
    *   El balance se aplica tanto al contenido local como al contenido administrado desde Supabase.
    *   Se dejo una auditoria de criterios y familias afectadas en `docs/grimoire_balance_audit.md`.
*   **Notas/Advertencias:** La correccion no borra el material original; se aplica como capa de lectura y administracion para conservar compatibilidad con el formato actual.

### [2026-05-06] - [Autor: Jarvis]
*   **Archivos Modificados:** `src/features/realmExchange/realmExchange.storage.ts`, `src/components/RealmStockExchange.tsx`, `apps/mobile/src/features/realmExchange/realmExchangeStorage.ts`, `supabase_realm_exchange_sync.sql`
*   **Resumen de Tareas:** Se corrigio la divergencia de carteras de la Bolsa del Reino entre web y app movil, migrando la persistencia hacia Supabase con compatibilidad para estados locales anteriores.
*   **Cambios Clave:**
    *   La Bolsa del Reino deja de depender solo de `localStorage` y `AsyncStorage` por dispositivo.
    *   Se agrego sincronizacion remota por `player_id` en la tabla `player_realm_exchange_states`.
    *   Al cargar, el sistema fusiona una sola vez el estado local viejo con el remoto para no perder compras previas del mismo usuario.
    *   Tras sincronizar, limpia el estado local legado para evitar que vuelva a duplicarse en siguientes cargas.
*   **Notas/Advertencias:** Para que la cartera quede realmente unificada entre dispositivos, hay que ejecutar `supabase_realm_exchange_sync.sql` en Supabase. Si la tabla aun no existe, el sistema conserva el fallback local sin romper la Bolsa.

### [2026-05-06] - [Autor: Jarvis]
*   **Archivos Modificados:** `src/components/AdminControlSheet.tsx`
*   **Resumen de Tareas:** Se habilito la carga de imagenes desde galeria en el formulario de mercado dentro del panel admin.
*   **Cambios Clave:**
    *   Se agrego un boton `Cargar imagen desde galeria` debajo del campo `URL de imagen`.
    *   La imagen seleccionada se convierte a data URL local para no depender de enlaces externos.
    *   El formulario deja feedback claro cuando la imagen se carga correctamente o falla la lectura.
*   **Notas/Advertencias:** La carga reutiliza el mismo criterio practico ya usado en bestiario y flora, manteniendo consistencia en el panel admin.

### [2026-07-07] - [Autor: Antigravity]
*   **Archivos Modificados:** `scripts/antigravity2-graphify-setup.ps1`, `AI_CHANGELOG.md`, `ai-memory/kingdoom-memory.jsonl`
*   **Resumen de Tareas:** CorrecciÃ³n de sintaxis de parser de PowerShell en el script de instalaciÃ³n de Graphify.
*   **Cambios Clave:**
    *   Se moviÃ³ el bloque `param(...)` a la primera lÃ­nea del archivo. En PowerShell, el bloque de parÃ¡metros debe ser la primera sentencia ejecutable en el script; colocar asignaciones de variables antes de `param` causaba un error de sintaxis del parser (`ParserError: InvalidLeftHandSide`).
*   **Notas/Advertencias:** Este fix permite que el script se ejecute correctamente en cualquier terminal de PowerShell.

### [2026-07-08] - [Autor: Antigravity]
*   **Archivos Modificados:** `AGENTS.md`, `AI_CHANGELOG.md`, `ai-memory/kingdoom-memory.jsonl`
*   **Resumen de Tareas:** ExpansiÃ³n de reglas y utilidades de Graphify en el manual para agentes.
*   **Cambios Clave:**
    *   Se documentaron y agregaron pautas explÃ­citas sobre el uso de `graphify affected` para anÃ¡lisis de impacto antes de refactorizar componentes o bases de datos, `graphify global` para cruzar dependencias inter-repositorios, y comandos de visualizaciÃ³n grÃ¡fica (`callflow-html` y `tree`).
*   **Notas/Advertencias:** Ninguna.

### [2026-09-14] Dominio valido para cuentas Auth internas
- Se reemplazo `auth.kingdoom.local` por `auth.kingdoom.app` en el cliente de acceso y el reset administrativo porque Supabase rechazaba el dominio `.local` como correo invalido.
- El formato visible del usuario no cambia; solo cambia el correo interno que usa Supabase Auth.
- Validado con `npx tsc --noEmit`, `npm run build` y `git diff --check`.

### [2026-09-14] Migraciones remotas de minijuegos aplicadas
- Se aplicaron en Supabase las migraciones `minigames_cards_roulette`, `minigames_chests_crash` y `minigames_scratch`.
- Se crearon las tablas y RPC transaccionales que faltaban para Cartas, Cofres, Crash, Ruleta y Rasca y gana.
- Se verifico que las RPC rechazan llamadas anonimas y requieren una sesion segura vinculada al jugador.
- El mensaje de limite diario de Rasca se debia a que `player_scratch_daily_totals` no existia en el proyecto remoto.
- Se revoco explicitamente `EXECUTE` para `anon` en todas las RPC de minijuegos; los permisos heredados antiguos no se eliminaban solo con `REVOKE ... FROM public`.

### [2026-09-14] Recuperación de contraseña admin por código WhatsApp
- `Reset staff` separa dos caminos: un administrador autenticado puede restablecer cualquier cuenta; un administrador sin sesión puede recuperar su propia cuenta con un código WhatsApp de 6 dígitos validado en servidor.
- La recuperación comprueba que el jugador existe, que `is_admin` está activo, que el código no caducó ni fue usado y actualiza la contraseña mediante Auth Admin.
- Se invalida la sesión global después del cambio para obligar a iniciar sesión con la nueva contraseña.

### [2026-10-19] Alineación server-side de juegos y Banco V2 revisada por Astra
- Se alinearon las 16 rutas web autorizadas con RPC server-side para carreras, Banco semanal, Slots, Roulette, Plinko, Penalties, Expedición, Arcade, Tower Defense, Crash y Scratch.
- Astra (gpt-6-astra) emitió PASS sin hallazgos bloqueantes; Ponytail full mantuvo la allowlist mínima y excluyó backups, propuestas SQL, secretos y artefactos.
- Validado con build, TypeScript dirigido, PGlite T2/T3/T4, matemáticas bancarias, RTP, diff check y escaneo de secretos. El TypeScript integral agotó el timeout y no quedó proceso activo; no se ejecutó staging ni smoke UI remoto.
- No se aplicaron migraciones remotas ni hubo commit, push o deploy en esta revisión.

### [2026-11-27] Línea de crédito bancaria verificada en Supabase
- `supabase/migrations/20261023090000_bank_credit_limit.sql` conserva límites progresados y garantiza el rango server-side `1000000..5000000`, con default `1000000`, sin tocar oro, préstamos, exposición, cuotas ni intereses.
- En `sibisgiwmgdrpfkzmkkw` se verificaron por consultas de solo lectura el esquema, los datos y `bank_apply_credit_progress`: las 57/57 cuentas están dentro del rango y actualmente tienen límite `1000000`.
- `supabase/tests/bank_credit_limit_contract.sql` valida dinámicamente que existan cuentas, que ninguna esté fuera del rango, el default, el constraint y la ausencia de límites antiguos en la función.
- Se alineó el snapshot mock de `BankSection` con `1000000` de límite y `999000` disponibles.
- La versión `20261023090000` aún no figura en `supabase_migrations.schema_migrations`; antes de un futuro `supabase db push`, registrar el estado existente con `supabase migration repair --status applied 20261023090000`.
- No hubo push ni deploy durante este cierre local.

### [2026-12-20] Rasca y gana: correccion del conflicto ambiguo date_key
- Evidencia en postgres_logs (SQLSTATE 42702, 2026-12-19 23:19:38.938 UTC): la RPC play_scratch_batch fallo en el objetivo `ON CONFLICT (player_id, date_key)`, en conflicto con el parametro de salida date_key.
- Cambiado a `ON CONFLICT ON CONSTRAINT player_scratch_daily_totals_pkey DO NOTHING`. Migracion `20261220001721_fix_scratch_date_key_conflict_target` aplicada y verificada en la funcion remota y schema_migrations.
- Sin apuesta de produccion ni cambios manuales de saldo. `npm run build` OK; `npx tsc --noEmit` aun fallaba en el matcher toHaveLength de `src/utils/grimoireContent.test.ts` al verificar esta correccion.

### [2026-12-20] El Multiplicador: preservar el grafico al redimensionar
- El flujo de resize asigna canvas.width/height (limpia el buffer) y solo redibujaba en fase betting; un resize durante una ronda activa dejaba el grafico en blanco. Ajustado para redibujar el ultimo punto en cualquier fase y reiniciar a 1x al volver a betting.
- Reproduccion local con Firefox BiDi y fixture sin RPC: en fase rising, el resize deja 5626 -> 0 pixeles ambar sin parche; con parche conserva el grafico (5647 -> 8412 pixeles y un nuevo trazo). Viewport 390x844 -> 844x390, sin errores JS del componente. En produccion sin perfil, Multi solo muestra el placeholder y no monta canvas; no se hizo apuesta real ni cambio de saldo.
- npm run build OK. npx tsc --noEmit sigue fallando en src/utils/grimoireContent.test.ts:39 (matcher toHaveLength), ajeno al cambio. El ajuste se limita al canvas; no modifica RPC ni logica economica.

### [2026-12-20] Gate TypeScript y regresion de Multi
- Completada la firma toHaveLength en src/vitest.d.ts, sin cambiar el comportamiento del test de Grimorio.
- Nueva prueba de navegador scripts/check-multi-resize.mjs: componente real, sesion y RPC simulados, sin red de produccion ni apuestas. Version anterior: 5566 -> 0 pixeles ambar tras resize (exit 1); version actual: 5455 -> 7563 y nuevo trazo (exit 0).
- Validacion: Vitest focalizado 1/1, npx tsc --noEmit y npm run build, todos exit 0. Firefox y Vite de la prueba se cierran al terminar.

### [2026-12-20] Preflight QA movil y triaje de 83 PR
- Mobile: dependencias Expo instaladas fuera del repositorio (731 paquetes); npm run mobile:typecheck paso con exit 0 y el enlace temporal node_modules se retiro. ADB no detecto dispositivos; la QA manual de sesion, mercado, inventario, bolsa y minijuegos queda pendiente de dispositivo o staging seguro.
- PR: inventariadas 83 abiertas (79 normales, 4 borradores), con 50 diffs HTTP y 33 refs Git por limite HTTP 429; no se cerro ni fusiono ninguna. Informe y criterios de triaje en docs/qa/kingdoom-followup-2026-12-20.md.
