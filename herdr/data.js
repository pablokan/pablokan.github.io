// Foto editorial del 28 de diciembre de 2026. Las rutas usan el enlace ~/proyectos.
const agents = {
 claude: ['Claude Code','#ff936c','~/.claude.json','El prototipo elegido','En Commander, su versión actualizaba la ruta y la lista de archivos al mismo tiempo. Esa consistencia pesó más que unos milisegundos de ventaja al abrir. Después recibió de Codex el trabajo en KommX.','Engram es la memoria principal. La memoria propia de Claude queda para cuestiones específicas de este arnés.'],
 codex: ['Codex','#91adff','~/.codex/config.toml','Una mirada desde afuera','En la pestaña X vs R, Codex trabaja desde la raíz de commander. Puede comparar las dos variantes y dejar los informes en astra-eval/ sin hacer de esa evaluación una decisión de migración.','En la app se inicia con --no-daemon. Los hooks aportan contexto al arrancar y el servidor MCP habilita las consultas explícitas.'],
 antigravity: ['Antigravity','#7bd5ff','~/.gemini/config/mcp_config.json','Programar y revisar','Agy escribió uno de los tres prototipos de Commander y revisó el de Claude. En el lector de EPUB comparte la carpeta qt-omarchy con Claude en dos paneles de la misma pestaña.','En la prueba del 22 de diciembre, Agy, Pi y Codex recuperaron el mismo recuerdo de Engram, el #212.'],
 pi: ['Pi','#d7afff','~/.pi/agent/mcp.json','Listo para retomar','Pi forma parte del acuerdo de trabajo de los cinco arneses. En la captura de hoy no tiene una terminal abierta. Su integración se verificó con una búsqueda real en la misma base que consultaron Agy y Codex.','Usa el soporte MCP nativo de Pi. La configuración prescinde de un adaptador intermedio.'],
 opencode: ['OpenCode','#f3df99','~/.config/opencode/opencode.json','Dos contextos de trabajo','En General comparte Tareas Generales con Agy. En kommander tiene dos terminales dentro de kommr, incluida la pestaña kommR · DeepSeek. En el piloto, DeepSeek V4.1 Flash fue el único editor y Neon revisó los cambios desde Agy.','La conexión está definida en mcp.servers. La base de Engram se mantiene fuera de la instalación de OpenCode.']
}
const spaces = [
 ['General','~/proyectos','Coordinación','Acá administro Herdr y separo las consultas generales de las instalaciones. La pestaña Herdr reúne los cuatro paneles del experimento. Guardo las decisiones en el proyecto work de Engram.',[
 ['Tareas Generales',['antigravity','opencode']],['2',['claude']],['Herdr',['codex','opencode','claude','antigravity']],['installs',['claude']]]],
 ['web-ada-byron','~/proyectos/web/web-ada-byron','Sitio del colegio','La web del Secundario Tecnológico Ada Byron de Río Cuarto se edita en una pestaña y se sirve desde otra. El HTML, los estilos y el contenido viven en la misma carpeta.',[
 ['web-ada-byron',['claude']],['server',['shell']]]],
 ['kan-book-reader','~/proyectos/lab/kan-book-reader','Lector de EPUB','Una especificación común para leer por capítulos con desplazamiento continuo. Qt Quick y GPUI tienen pestañas propias. La tercera variante, GTK4 con Rust, figura en la carpeta del proyecto.',[
 ['1',['shell']],['qt-omarchy',['claude','antigravity'],'qt-omarchy'],['gpui-rust',['codex'],'gpui-rust']]],
 ['kommander','~/proyectos/lab/commander','Gestor de archivos','KommX usa C++ y Qt Quick. KommR explora Rust y Slint en otra carpeta. La comparación X vs R se hace desde la raíz para que los resultados queden separados del desarrollo.',[
 ['kommX',['claude'],'kommx'],['kommR',['opencode'],'kommr'],['X vs R',['codex']],['kommR · Agy',['antigravity'],'kommr'],['kommR · DeepSeek',['opencode'],'kommr'],['kommR · Neon',['antigravity'],'kommr']]],
 ['kan-editor','~/proyectos/lab/kan-editor','Editor para Omarchy','Un editor de notas y archivos de configuración que nació de Plain y tomó la estética de KommX. Sigue el tema y la tipografía de Omarchy. Una sola terminal concentra el trabajo.',[
 ['1',['claude']]]]
]
const historyItems=[
 ['17 dic','El teclado como punto de partida','En Herdr TUI, Ctrl + Espacio funciona como prefijo, al estilo tmux. Alt + Enter divide la vista y una pestaña temporal deja la lista de atajos a mano. Claude Code se suma a la memoria de Engram que ya usaba OpenCode.','TUI · config.toml · Engram #157, #161, #168'],
 ['19 dic','Dos entornos en paralelo','Al probar la app, los espacios del TUI parecían haberse perdido. Cada interfaz se conecta a su propio servidor. Desde entonces, antes de mirar un panel identifico el entorno para elegir entre herdr y hc.','Herdr App + TUI · Engram #183, #188'],
 ['21 dic','Tres versiones, una prueba decisiva','En los prototipos de Commander, entrar en una carpeta y pulsar F5 enseguida reveló que una vista podía mezclar la ruta nueva con las filas anteriores. La copia era simulada. Elegí la base de Claude por mantener juntos la ruta y el listado.','commander/EVALUACION.md · Engram #201'],
 ['22 dic','Atajos comunes y memoria para los cinco','Los gestos de división y movimiento pasan a keys.json. F1, F3, F6 y F7 acortan acciones frecuentes. Codex, Agy y Pi se conectan a Engram. Una revisión detecta que se guardaba mucho y se buscaba poco, así que consultar al empezar pasa a ser una regla global.','keys.json · AGENTS.md · Engram #157, #219, #220'],
 ['23 dic','La app se vuelve el entorno habitual','Dejé por escrito que cualquiera de los cinco arneses puede retomar una tarea. En KommX preparé un relevo de Codex a Claude con las decisiones, las verificaciones y el punto de continuación. Acordé un solo editor activo por vez para esa carpeta.','kommx/HANDOFF.md · Engram #185, #234'],
 ['27 dic','Elegir dónde empieza cada espacio','Corregí las carpetas base de los cinco espacios. El selector del sistema no permitía fijar el inicio y la versión en PyQt6 desentonaba con la app. Cloné main y sheet-side para conectar el botón + y Ctrl + Shift + N al nuevo diálogo GPUI. Las pestañas conservan la herencia de carpeta.','kan-main · kan-spaces · kan-new-space · Engram #249']
]
const stories=[
 ['KommX','Un relevo en la misma carpeta','23 dic 2026 · HANDOFF.md y Engram #234',[
 ['codex','Codex deja de editar','El trabajo queda en kommx, con cambios locales que hay que conservar. El relevo registra qué se probó y dónde continuar. No hay una implementación a medio hacer.','kommx/HANDOFF.md'],
 ['memory','Qué viaja entre sesiones','Engram conserva el acuerdo de un solo editor activo. La memoria del proyecto kommx remite a commander para las decisiones anteriores a la separación.','kommx  #234   →   commander  #225'],
 ['claude','Claude comprueba el estado','Antes de editar, lee las reglas, la arquitectura y el relevo. Contrasta el resumen con la rama, los cambios y los archivos nuevos.','AGENTS.md  ·  ARCHITECTURE.md  ·  git status -sb'],
 ['claude','Decido cómo seguir','Primero le pido a Claude que confirme la carpeta y espere. La continuidad consiste también en saber dónde detenerse.','kommander  /  kommX  /  Claude Code']]],
 ['Commander','Tres revisiones cruzadas','21 dic 2026 · EVALUACION.md y Engram #201',[
 ['codex','Codex revisa a Antigravity','En la vista previa de F5, la ruta nueva podía aparecer junto a un archivo del directorio anterior. La prueba era simulada y no se escribieron datos.','Codex  →  Antigravity'],
 ['antigravity','Agy revisa a Claude','La versión de Claude espera el resultado vigente antes de publicar la ruta y las filas. Si la apertura falla, la vista previa se conserva.','Antigravity  →  Claude Code'],
 ['claude','Claude revisa a Codex','La versión de Codex lee el directorio en el hilo principal. En carpetas grandes, eso puede interrumpir la respuesta de la interfaz.','Claude Code  →  Codex'],
 ['memory','La decisión queda registrada','Con cien mil archivos, la primera imagen de Claude tardó 12 ms más que la de Agy. Elegí la consistencia entre pantalla y operación. Esa fue la base inicial de Commander.','commander/EVALUACION.md']]]
]
