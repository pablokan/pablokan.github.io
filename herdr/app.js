const $=q=>document.querySelector(q)
const paths={
 keyboard:'M2 5h20v14H2z M5 9h.5 M9 9h.5 M13 9h.5 M17 9h.5 M5 12h.5 M9 12h.5 M13 12h.5 M17 12h.5 M8 15h8',
 menu:'M3 6h18M3 12h18M3 18h18',down:'M12 3v17m-7-7 7 7 7-7',arrow:'M3 12h18m-7-7 7 7-7 7',
 play:'M22 12a10 10 0 1 1-20 0 10 10 0 1 1 20 0 M10 8l6 4-6 4z',pause:'M9 5v14 M15 5v14',
 db:'M3 6a9 4 0 1 1 18 0 9 4 0 1 1-18 0M3 6v12a9 4 0 0 0 18 0V6M3 12a9 4 0 0 0 18 0',
 folder:'M2 5q0-1 1-1h6l2 3h10q1 0 1 1v11q0 1-1 1H3q-1 0-1-1z',
 panels:'M2 4h20v16H2z M2 9h20M9 9v11',shell:'M2 4h20v16H2z M6 9l3 3-3 3 M12 15h5',
 layers:'M1 7l11-5 11 5-11 5zM2 12l10 5 10-5M2 17l10 5 10-5',
 nodes:'M15 5a3 3 0 1 1-6 0 3 3 0 1 1 6 0 M8 18a3 3 0 1 1-6 0 3 3 0 1 1 6 0 M22 18a3 3 0 1 1-6 0 3 3 0 1 1 6 0 M10 8l-4 7m8-7 4 7m-10 3h8'}
const icon=k=>'<i><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.65" stroke-linejoin="round" stroke-linecap="round" aria-hidden="true"><path d="'+paths[k]+'"/></svg></i>'
document.querySelectorAll('[data-i]').forEach(e=>e.outerHTML=icon(e.dataset.i))
const keys=Object.keys(agents),tabs=spaces.flatMap(s=>s[4]),terminals=tabs.flatMap(t=>t[1])
const logo=k=>agents[k]?'<img class="appIcon" src="assets/'+k+'.svg" alt="">':icon(k==='memory'?'db':'shell')
const list=(arr,fn)=>arr.map(fn).join('')
const pick=(q,index)=>document.querySelectorAll(q+' button').forEach((e,i)=>{
 e.classList.toggle('selected',i===index);e.setAttribute('aria-pressed',i===index)
})
const bind=(q,fn)=>document.querySelectorAll(q+' button').forEach((e,i)=>e.onclick=()=>fn(i))
$('#stats').innerHTML=list([['nodes',keys,'Arneses'],['layers',spaces,'Espacios'],['panels',tabs,'Pestañas'],['shell',terminals,'Terminales']],([k,items,title])=>'<div>'+icon(k)+'<strong>'+String(items.length).padStart(2,'0')+'</strong><span>'+title+'</span></div>')
function nav(open){
 $('#nav').classList.toggle('open',open)
 $('#menu').setAttribute('aria-expanded',open)
}
$('#menu').onclick=()=>nav(!$('#nav').classList.contains('open'))
$('#nav').onclick=()=>nav(false)
function scrollState(){
 const current=[...document.querySelectorAll('section')].filter(s=>s.offsetHeight&&s.getBoundingClientRect().top<innerHeight*.34).pop()
 document.querySelectorAll('nav a').forEach(a=>a.classList.toggle('on',a.hash==='#'+current?.id))
 $('#progress').style.width=100*scrollY/(document.documentElement.scrollHeight-innerHeight)+'%'
}
addEventListener('scroll',scrollState,{passive:true});scrollState()
const count=k=>terminals.filter(x=>x===k).length
$('#agents').innerHTML=list(keys,k=>'<button style="--accent:'+agents[k][1]+'">'+logo(k)+agents[k][0]+'<span class="count">0'+count(k)+'</span></button>')
function profile(i){
 const k=keys[i], [name,color,file,title,desc,note]=agents[k]
 pick('#agents',i)
 $('#profile').style.setProperty('--accent',color)
 $('#profile').innerHTML='<small>'+name+' · '+count(k)+' terminales visibles</small><h3>'+title+'</h3><p>'+desc+'</p><p>'+note+'</p><code>'+file+'</code>'
 const matches=spaces.flatMap(([name,,,,ts],a)=>ts.map(([tabName,apps],b)=>({name,tabName,apps,a,b}))).filter(item=>item.apps.includes(k))
 if(matches.length){
  $('#profile').insertAdjacentHTML('beforeend','<div id="links">'+list(matches,m=>'<button>'+m.name+' / '+m.tabName+' ↘</button>')+'</div>')
  bind('#links',j=>{endTour();space(matches[j].a,matches[j].b);$('.window').scrollIntoView({block:'center'})})
 }
}
bind('#agents',profile);profile(0)
$('#folders').innerHTML=list(spaces,([name,,,,ts])=>'<button>'+icon('folder')+name+'<span class="count">'+ts.length+'</span></button>')
function space(i,initial=0){
 const [,path,title,desc,ts]=spaces[i]
 pick('#folders',i)
 $('#purpose').innerHTML='<div><h3>'+title+'</h3><code>'+path+'</code></div><p>'+desc+'</p>'
 $('#tabs').innerHTML=list(ts,([name])=>'<button>'+name+'</button>')
 function tab(j){
  pick('#tabs',j)
  const [,apps,dir]=ts[j]
  $('#panels').classList.toggle('quad',apps.length>2)
  $('#panels').innerHTML=list(apps,(a,n)=>'<div class="panel"><small>Panel 0'+(n+1)+'</small><div>'+logo(a)+(agents[a]?.[0]||'Bash')+'</div><code>'+path+(dir?'/'+dir:'')+'</code><span>❯ ▍</span></div>')
 }
 bind('#tabs',j=>{endTour();tab(j)});tab(initial)
}
bind('#folders',i=>{endTour();space(i)});space(0)
$('#timeline').innerHTML=list(historyItems,([date,title,story,src],i)=>'<details '+(i===5?'open':'')+'><summary><small>'+date+'</small>'+title+'</summary><article><p>'+story+'</p><code>'+src+'</code></article></details>')
const reference=[
 ['Permisos y reglas de trabajo','Los permisos del arnés determinan qué puede ejecutar y cuándo debe pedir autorización. Las instrucciones orientan cómo decide trabajar dentro de esos límites. Los cinco leen el mismo archivo de reglas mediante enlaces a <code>~/.agents/AGENTS.md</code>.','En OpenCode, el acceso a skills distingue tres perfiles. nak puede cargarlas, asky consulta antes y klean parte con el acceso denegado. Fuentes · ~/.config/opencode/agents/ y opencode.json.'],
 ['DARC como criterio de revisión','Con DARC me hago cuatro preguntas. ¿El código usa el lenguaje del dominio? ¿La abstracción separa las incumbencias? ¿Cada pieza tiene una responsabilidad clara? ¿Se entiende la conexión entre piezas?','En KommR, el núcleo gestiona las operaciones de archivos y la interfaz Slint presenta el estado. Una revisión puede comprobar que las decisiones de archivos permanezcan en el núcleo. Fuentes · Engram #68 y kommr/AGENTS.md.'],
 ['Ventana, terminales y coordinación','En Herdr App, <code>herdr-app ls</code> muestra espacios, pestañas y paneles. <code>hc ls</code> enumera terminales. Para colaborar se puede leer una terminal con <code>hc read</code> o enviarle una consigna con <code>hc send</code>. Cada terminal tiene su propia dirección.','Si existe <code>HC_TERMINAL_ID</code> se usa hc. Si <code>HERDR_ENV=1</code>, incluso dentro de la app, manda el TUI y se usa herdr. Sin ninguna de esas señales se está fuera de Herdr.'],
 ['Diseño y módulos propios','<code>~/.config/herdr-app/layouts/kan-main.json</code> deriva de main. La barra kan-spaces deriva de sheet-side. Ambos conservan los originales. El tema terminal-migrated usa el acento <code>#96b7d0</code>, zoom del 120 % y separación de 4 entre paneles.','En <code>mods/kan-new-space</code>, main.js presenta el diálogo GPUI y folders.py consulta y crea directorios. El módulo worktree-key reúne los datos del espacio y el panel para F7. toggle-layout llama al script que cambia la orientación de dos paneles.'],
 ['Carpetas y estado persistente','Para corregir una base con la ventana abierta se leyó el documento de herdr-app mediante <code>hc connect</code> y <code>doc.get</code>. Tras hacer un respaldo, se cambió solo folder por ID y se envió <code>doc.set</code> con la versión leída.','Se verificó el resultado en la app y en docs.json. Editar ese archivo directamente mientras la app está abierta puede dejar el estado desincronizado.'],
 ['Sesiones y recuperación','Cerrar la ventana puede dejar las terminales en ejecución en herdr-core. Para restaurar un agente tras una interrupción, además de recuperar su terminal con <code>keep</code>, hace falta un comando de reanudación registrado.','Un <code>/exit</code> explícito puede dejar una shell. La memoria de Engram y los archivos del proyecto permiten reconstruir el contexto aunque la conversación anterior no vuelva.'],
 ['Sobre esta edición','El explorador reproduce una captura con rutas de ejemplo. Los cuatro informes originales se presentan como imágenes. Los botones y las simulaciones funcionan en el navegador, sin acceso a terminales ni a la base de Engram.'],
 ['Fuentes y alcance','Corte local del 28 de diciembre de 2026. Se contaron los paneles que muestra <code>herdr-app ls</code> y se cotejaron las carpetas con <code>hc ls</code>. De las 21 terminales visibles, 19 corresponden a arneses y 2 a Bash. Se excluyeron las finalizadas ocultas.','Las fichas combinan configuración local, las reglas de ~/.agents/AGENTS.md, Engram y documentos de los proyectos (README, SPEC, EVALUACION, AGENTS y HANDOFF). Los recorridos son reconstrucciones editoriales. La página no lee sesiones en vivo.','Tipografías Adwaita y marcas de los arneses distribuidas con Herdr. <a href="assets/LICENSE-Adwaita.txt">Licencia tipográfica</a> · <a href="assets/LICENSE-LobeHub.txt">Licencia de iconos</a>.']
]
$('#reference').innerHTML=list(reference,([title,...notes],i)=>'<details '+(!i?'open':'')+'><summary>'+title+'</summary>'+list(notes,t=>'<p>'+t+'</p>')+'</details>')
const dialog=$('dialog'),content=$('#content')
function modal(title,html){
 $('#dialogTitle').textContent=title;content.innerHTML=html
 if(!dialog.open)dialog.showModal()
 dialog.scrollTop=0
}
$('#close').onclick=()=>dialog.close()
dialog.onclick=e=>{if(e.target===dialog && !content.contains(e.target)){const r=dialog.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)dialog.close()}}
function story(s,n=0){
 const [,title,src,steps]=stories[s], [,heading,desc,code]=steps[n]
 modal(title,'<div id="choices">'+list(stories,([name])=>'<button>'+name+'</button>')+'</div><div class="steps">'+list(steps,([k,label],j)=>(j?'<b></b>':'')+'<button aria-label="'+label+'">'+logo(k)+'</button>')+'</div><div aria-live="polite"><small>Paso '+(n+1)+' / '+steps.length+' · '+src+'</small><h3>'+heading+'</h3><p>'+desc+'</p><code>'+code+'</code></div><div class="controls"><button '+(!n?'disabled':'')+'>← Anterior</button><button class="primary">'+(n===steps.length-1?'Terminar':'Siguiente →')+'</button></div>')
 pick('#choices',s);pick('.steps',n)
 bind('#choices',i=>story(i));bind('.steps',j=>story(s,j))
 bind('.controls',i=>i&&n===steps.length-1?dialog.close():story(s,n+(i?1:-1)))
}
document.querySelectorAll('[data-story]').forEach(e=>e.onclick=()=>story(+e.dataset.story))
const shortcuts=[
 ['F1','Mostrar los atajos'],['F2','Renombrar pestaña'],['Shift + F2','Renombrar espacio'],['F3','Elegir proyecto'],['F6','Alternar columnas y filas'],['F7','Nuevo worktree'],
 ['Ctrl + Shift + N','Nuevo espacio'],['Ctrl + Shift + T','Nueva pestaña'],['Ctrl + 1…9','Ir al espacio'],['Alt + 1…9','Ir a la pestaña'],['Alt + ↑ / ↓','Cambiar de espacio'],['Alt + ← / →','Cambiar de pestaña'],['Alt + Shift + ← / →','Mover pestaña'],['Alt + Enter','Dividir a la derecha'],['Alt + Shift + Enter','Dividir abajo'],['Alt + H J K L','Enfocar panel'],['Ctrl + Alt + Shift + flecha','Redimensionar panel'],['Ctrl + Shift + Z','Ampliar panel'],['Ctrl + Shift + P','Paleta de comandos'],['Ctrl + Shift + B','Mostrar u ocultar barra lateral'],['Ctrl + Shift + J','Alternar columnas y filas'],['Alt + Shift + W','Elegir proyecto'],['Alt + Shift + G','Nuevo worktree'],['Ctrl + Shift + A','Mostrar los atajos']]
$('#keys').onclick=()=>{
 modal('Atajos de Herdr App','<input type="search" placeholder="Filtrar por acción o tecla…" aria-label="Buscar atajo"><div id="results"></div>')
 const input=$('#content input')
 input.oninput=()=>{$('#results').innerHTML=list(shortcuts.filter(row=>row.join(' ').toLowerCase().includes(input.value.toLowerCase().trim())),([key,name])=>'<div class="keyrow">'+name+'<kbd>'+key+'</kbd></div>')||'Sin resultados'}
 input.oninput();input.focus()
}
addEventListener('keydown',e=>{if(!dialog.open&&e.key==='?')$('#keys').click();if(e.key==='Escape')nav(false)})
function simulator(){
 const base='~/proyectos/lab/',dirs=['commander','kan-book-reader','kan-editor']
 modal('Nuevo espacio · Simulación','<input aria-label="Carpeta"><div id="results"></div><p>Escribí para filtrar. Usá ↑ ↓ para elegir, Tab para completar y Enter para abrir o confirmar. Esc cancela.</p><button class="primary" id="submit">Abrir</button>')
 const input=$('#content input'),out=$('#results'),submit=$('#submit')
 let index=-1,rows=[],confirm=false
 input.value=base;input.focus()
 function paint(){
  out.innerHTML=list(rows,d=>'<button class="row">'+icon('folder')+d+'/</button>')
  bind('#results',j=>{index=j;complete()})
  pick('#results',index)
 }
 function update(){
  index=-1;confirm=false
  const query=input.value.replace(base,'').replace(/\/$/,'').toLowerCase()
  rows=dirs.filter(d=>d.includes(query));paint()
  submit.disabled=!input.value.trim()
  submit.textContent=rows.length?'Abrir':'Crear espacio'
 }
 function complete(){
  if(!rows.length)return
  input.value=base+rows[Math.max(index,0)]+'/';update();input.focus()
 }
 function open(){
  if(submit.disabled)return
  if(index>=0)complete()
  const path=input.value.startsWith('~')||input.value.startsWith('/')?input.value:base+input.value
  const known=path===base||dirs.some(d=>base+d===path.replace(/\/$/,''))
  if(!known&&!confirm){
   confirm=true;out.textContent='Esta ruta no figura en la muestra. ¿Querés simular su creación?';submit.textContent='Confirmar creación';return
  }
  modal('Simulación terminada','<h3>'+(known?'Espacio abierto':'Carpeta creada')+'</h3><code></code><p>Herdr y tus archivos siguen intactos.</p><button class="primary">Probar otra vez</button>')
  $('#content code').textContent=path;$('#content button').onclick=simulator
 }
 input.oninput=update;submit.onclick=open;update()
 input.onkeydown=e=>{
  if(['ArrowUp','ArrowDown'].includes(e.key)&&rows.length){
   e.preventDefault();index=e.key==='ArrowDown'?(index+1)%rows.length:index<1?rows.length-1:index-1;paint()
  }else if(e.key==='Tab'&&!e.shiftKey&&rows.length&&input.value!==base+rows[Math.max(index,0)]+'/'){e.preventDefault();complete()}
  else if(e.key==='Enter'){e.preventDefault();open()}
 }
}
$('#try').onclick=$('#plus').onclick=simulator

const route=[
 [0,2,'Empezar en General','En Herdr reviso las reglas comunes y busco en Engram. Para crear un espacio usaría el botón +. Hoy voy a entrar en uno que ya existe.'],
 [2,1,'Trabajar en paralelo','En el lector, Claude y Agy ven la misma carpeta de Qt. Puedo pedir una revisión en el segundo panel mientras el primero conserva la implementación.'],
 [2,2,'Cambiar de variante','En otra pestaña, Codex abre la versión en Rust. Comparte la especificación del lector, pero trabaja sobre archivos distintos.'],
 [3,0,'Retomar una tarea','Paso al gestor de archivos. Antes de continuar en KommX, Claude puede consultar el relevo de Codex y comprobar los cambios en disco.'],
 [3,2,'Comparar desde la raíz','La terminal de X vs R abarca ambas variantes. Los informes quedan en astra-eval y yo decido qué variante usar.'],
 [3,4,'Dejar el siguiente paso','En KommR, OpenCode puede recuperar la evaluación y contrastarla con la versión actual. Al cerrar, quedan registrados el motivo de los cambios y lo que falta verificar.']
]
function endTour(){
 $('#guide').innerHTML=''
 $('#tourStart').hidden=false
}
function tour(n){
 if(n===route.length){endTour();return}
 const [a,b,title,note]=route[n]
 space(a,b)
 $('#tourStart').hidden=true
 $('#guide').innerHTML='<small>Ejemplo de uso · '+(n+1)+' / '+route.length+'</small><h3>'+title+'</h3><p>'+note+'</p><div class="controls"><button '+(!n?'disabled':'')+'>← Anterior</button><button>Salir</button><button>'+(n===route.length-1?'Terminar':'Siguiente →')+'</button></div>'
 bind('#guide',i=>i===1?endTour():tour(i===0?n-1:n+1))
 $('.window').scrollIntoView({block:'start'})
}
$('#tourStart').onclick=()=>tour(0)
