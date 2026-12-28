// Datos de la síntesis. La ocupación del plano se deriva de spaces en data.js.
const flow=[
 ['Claude recibe KommX','El punto de continuación, las reglas del proyecto y los cambios locales.','La conversación anterior de Codex. Claude revisa el árbol antes de editar.'],
 ['Codex compara X y R','El criterio de evaluación y los informes independientes en astra-eval.','Las decisiones de edición de cada variante. Yo decido qué adoptar.'],
 ['Neon encarga una tarea','El objetivo, los archivos permitidos y una forma de comprobar el resultado.','La discusión de diseño en Antigravity. DeepSeek recibe un encargo acotado.'],
 ['Pi puede retomar','Las reglas y las decisiones recuperables en Engram, incluso sin un panel abierto.','El estado privado de los otros arneses. Un cambio de herramienta requiere reconstruir el contexto.'],
 ['DeepSeek devuelve el resultado','Un resumen breve con cambios, verificaciones y pendientes para que Neon revise.','El historial de OpenCode. El código queda en la carpeta compartida de KommR.']
]
const pilot=[
 ['Encargo','Neon delimita el cambio','En la pestaña kommR · Neon, pido un cierre seguro durante operaciones. Neon separa dos gestos. F10 debe cancelar y salir. Escape debe cancelar y mantener abierta la ventana.','Antigravity → objetivo, límites y verificaciones'],
 ['Envío','Herdr conecta las dos terminales','El script delegar comprueba la pestaña, la carpeta, el estado y el modelo antes de enviar. Si el destino está ocupado o cambió, detiene el envío.','hc get → hc read → hc send --wait'],
 ['Edición','DeepSeek modifica dos archivos','En kommR · DeepSeek, el perfil nak ajusta el controlador y la interfaz. Mientras se cancela el trabajo, la ventana sigue abierta y muestra el estado. Solo esta terminal edita.','kommr-core / commander.rs + kommr-ui / main.rs'],
 ['Revisión','Neon contrasta la respuesta con el código','DeepSeek informa las pruebas y devuelve los pendientes. Neon revisa los dos archivos. En X vs R, Codex observa que el recuento de pruebas comunicado no alcanza para certificar el total.','OpenCode → Antigravity · evaluación independiente en X vs R'],
 ['Prueba','Pruebo el ejecutable','En un segundo encargo, DeepSeek corrige el desplazamiento de las listas. Tras recompilar, compruebo que la selección queda a la vista. Al cierre del piloto seguía pendiente probar la salida gráfica durante una operación activa.','27 dic · prueba manual favorable del desplazamiento']
]
const originals=[
 ['codex','GPT-6.3 Astra','La experiencia de exploración','El relieve y las marcas dan una entrada visual al sistema. La réplica de Herdr deja recorrerlo desde adentro. Conservé también la revisión cruzada de Commander.','La portada presenta los cinco arneses. El plano ahora explica cómo se conectan.'],
 ['claude','Opus 5.6','El plano y los recorridos','Una línea por arnés, estaciones compartidas y destinos por proyecto. De acá viene la pregunta que guía el informe. ¿Qué viaja con la tarea y qué queda en cada terminal?','Agregué las fuentes a los recorridos y conservé el diagnóstico al final.'],
 ['opencode','DeepSeek V4.1 Flash','La trazabilidad','El informe de arquitectura distingue los permisos de las reglas de comportamiento. Aporta DARC, los perfiles nak, asky y klean y la disciplina de citar al pie.','El inventario se recalculó a partir de los paneles visibles para separar terminales y servicios.'],
 ['antigravity','Neon + Helium','La comparación técnica','La matriz permite descubrir cómo se integra cada herramienta. Incorporé la recuperación tras un reinicio, las teclas de función y sus conflictos.','Este equipo produjo el cuarto informe. El piloto de KommR, en cambio, conectó Neon con DeepSeek a través de hc.']
]
const findings=[
 ['01','Proteger el trabajo local','Cuando comparo prototipos, cada variante evoluciona por separado. Antes de seguir, reviso que todas tengan un punto de recuperación y que los cambios posteriores al último respaldo estén cubiertos.','Git local · Engram #253'],
 ['02','Comprobar la recuperación de Engram','Los cinco arneses dependen de una misma base. Para poder recuperar las decisiones si falla el disco, necesito una copia independiente y una prueba de restauración.','Engram #219 · 22 dic'],
 ['03','Medir si se recupera lo guardado','En la muestra de diciembre, unas 12 de 94 sesiones de OpenCode y 3 de 21 de Claude habían consultado la memoria. El 22 se agregó la regla de buscar al empezar. Con la próxima medición podré evaluar el cambio.','Engram #219 · muestra anterior a la nueva regla'],
 ['04','Revisar el destino de los encargos','El script de KommR comprueba el destinatario, pero depende de una dirección fija. Si la pestaña se recrea, conviene resolver el destino por pestaña y carpeta, exigir una coincidencia única y conservar los controles actuales.','astra-eval/hibrido/delegar'],
 ['05','Vigilar el atajo F6','El cambio de orientación consulta la estructura interna de docs.json. Si una actualización altera ese formato, el primer lugar para revisar es el script de disposición de paneles.','~/.config/herdr/toggle-layout-app.sh']
]
const layers=['Paneles visibles','Memoria','Reglas','Reinicio','Consumo','Teclado']
const rules=['.claude/CLAUDE.md','.codex/AGENTS.md','.gemini/config/AGENTS.md','.pi/agent/AGENTS.md','.config/opencode/AGENTS.md']
const resume=[
 ['Hook','SessionStart llama a herdr-retomar para registrar la sesión de Claude y su carpeta original.','~/.claude/settings.json'],
 ['Ajuste','Se inicia Codex con --no-daemon y el acceso directo al binario evita las opciones que interferían con el registro de reanudación.','~/.config/kan-shell/codex.sh'],
 ['Hook','PreInvocation llama a herdr-retomar al enviar el primer mensaje. Una sesión recién abierta puede no estar registrada todavía.','~/.gemini/config/hooks.json'],
 ['Nativo','Pi envía su comando de reanudación directamente a Herdr Core.','Pi · OSC 7577'],
 ['Plugin','El plugin retomar de la interfaz de terminal registra la sesión en Herdr Core.','~/.config/opencode/tui/retomar/tui.ts']
]
const quotas=[
 ['Nativo','Los porcentajes usados de Claude sirven de referencia para los demás indicadores.','Claude Code'],
 ['Script','La línea de estado muestra el porcentaje utilizado y el reinicio de la cuota.','~/.config/consumo.py'],
 ['Script','El cálculo agrupa modelos y presenta el consumo con la hora local de reinicio.','~/.config/consumo.py'],
 ['Extensión','La extensión reúne tokens y datos de límites de uso de Pi.','~/.pi/agent/extensions/consumo.ts'],
 ['Plugin','La barra de OpenCode muestra la fracción consumida y cuándo vuelve a estar disponible.','~/.config/opencode/tui/consumo/bar.tsx']
]
const clashes=[
 ['Alt + ↑ ↓','Herdr usa las flechas verticales con Alt para cambiar de espacio. En la vista de diferencias queda Ctrl + ↑ ↓.'],
 ['Alt + ← →','El cambio de pestaña de Herdr tiene prioridad sobre el cambio de subagente.'],
 ['F2','Herdr renombra la pestaña. En Agy afecta el cambio de nombre de la conversación. F4 y F5 permanecen en Agy.'],
 ['Alt + Enter','Herdr divide la vista a la derecha. En Pi se reasignó a Ctrl + Q la acción de encolar seguimiento.'],
 ['F2','F2 y Shift + F2 renombran pestaña y espacio en Herdr. OpenCode pierde esos atajos para recorrer modelos recientes.']
]
const recovery=[
 ['Registrar','El arnés o su integración comunica a herdr-core cómo reanudar la sesión mediante OSC 7577. La matriz muestra el mecanismo de cada uno.'],
 ['Conservar','Herdr Core mantiene las terminales al cerrar la ventana. Si se reinicia la máquina, la recuperación depende del estado persistido y del comando registrado.'],
 ['Retomar','En la prueba del 23 de diciembre volvieron los agentes que estaban abiertos. Sin comando registrado o tras un /exit explícito, puede quedar Bash.'],
 ['Reconstruir','Si falta la conversación, el arnés consulta Engram, el relevo y los cambios locales. Así puede continuar aunque el historial del chat no esté disponible.']
]
const fnInfo=[
 'Herdr · Mostrar atajos en una pestaña temporal. También Ctrl + Shift + A.',
 'Conflicto · Renombrar pestaña. Con Shift renombra el espacio. Interfiere con OpenCode y Agy.',
 'Herdr · Selector de proyectos. También Alt + Shift + W.',
 'Antigravity · Borrar una conversación desde la lista.',
 'Antigravity · Iniciar o detener el dictado.',
 'Herdr · Alternar dos paneles entre filas y columnas. También Ctrl + Shift + J.',
 'Herdr · Crear un worktree. También Alt + Shift + G.'
]
historyItems.splice(5,0,['23 dic','Recuperar las sesiones al reiniciar','Cada arnés comunica su comando de reanudación. Pi lo hace de forma nativa. Hooks, un plugin y un ajuste de lanzamiento cubren los demás casos. Confirmé el resultado al reiniciar la PC.','OSC 7577 · Engram #233'])
historyItems.push(['27 dic','Dos suscripciones para un mismo proyecto','Tras probar la orquestación dentro de Agy, conecté dos terminales para mantener a Neon en Google AI Pro y delegar la edición a DeepSeek en OpenCode Go.','KommR · Engram #253, #254'],['28 dic','Cuatro lecturas de la misma configuración','Cuatro informes independientes muestran distintas formas de explicar el trabajo. Conservé los cuatro originales y reuní sus aportes en dos modos de lectura.','General / Herdr · Engram #256'])
