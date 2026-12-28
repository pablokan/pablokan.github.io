// El plano y el explorador se alimentan de la misma captura.
const destinations=keys.map(k=>spaces.map(s=>s[4].reduce((n,t)=>n+t[1].filter(a=>a===k).length,0)))
let activeLine=-1
const jump=q=>$(q).scrollIntoView({block:'start'})
const technicalLinks=['#historia','#config','#matrixPanel','#detail']
const modeKey='herdr.sintesis.modo'
function initialMode(){
 if(technicalLinks.includes(location.hash))return 1
 try{return Number(localStorage.getItem(modeKey)==='tecnico')}catch{return 0}
}
function setMode(i,remember=true){
 if(remember){
  try{localStorage.setItem(modeKey,i?'tecnico':'resumen')}catch{/* Almacenamiento desactivado */}
 }
 const anchor=[...document.querySelectorAll('section')].filter(s=>s.offsetHeight&&s.getBoundingClientRect().top<innerHeight*.4).pop()
 const top=anchor?.getBoundingClientRect().top
 document.body.classList.toggle('technical',!!i)
 pick('#modes',i)
 $('.eyebrow').childNodes[1].textContent=i?' Informe técnico ':' Síntesis interactiva '
 $('.actions .primary').href=i?'#matrixPanel':'#arneses'
 $('.actions .primary').firstChild.textContent=i?'Comparar capas ':'Explorar la red '
 $('.copy p').textContent=i?'Cómo se conectan las terminales, las reglas y la memoria. Explorá la matriz de integración y la configuración de cada arnés.':'Cómo coordino cinco agentes de IA en Herdr App, reparto el trabajo y conservo las decisiones en Engram.'
 if(!i&&technicalLinks.includes(location.hash))history.replaceState(null,'',location.pathname+location.search)
 nav(false)
 if(anchor&&!anchor.offsetHeight)jump('#balance')
 else if(anchor)scrollBy({top:anchor.getBoundingClientRect().top-top,behavior:'instant'})
 scrollState()
}
bind('#modes',i=>setMode(i))
setMode(initialMode(),false)
$('#fullHistory').onclick=()=>{setMode(1);jump('#historia')}
function compare(){setMode(1);jump('#matrixPanel')}
$('#inspect').onclick=$('#more').onclick=compare
$('#allKeys').onclick=()=>$('#keys').click()
$('#lines').innerHTML='<button>Todas</button>'+list(keys,k=>'<button aria-label="'+agents[k][0]+'">'+logo(k)+agents[k][0]+'</button>')
bind('#lines',i=>selectLine(i-1))
function drawRail(){
 const narrow=$('#rail').clientWidth<680
 const w=narrow?350:1020, x0=narrow?16:142, x1=w-(narrow?118:224)
 const stops=['Reglas','Engram','hc']
 const coord=i=>narrow?[31,92,139][i]:x0+(x1-x0)*(.13+i*.207)
 const tint=i=>agents[keys[i]][1]
 const y=i=>104+i*26
 const last=i=>32+i*66
 let svg=''
 for(let i=0;i<5;i++){
  const k=keys[i],on=activeLine<0||activeLine===i
  const paint='stroke="'+tint(i)+'" fill="none" stroke-linecap="round"'
  svg+='<g opacity="'+(on?1:.12)+'">'
  if(!narrow)svg+='<text x="120" y="'+(y(i)+5)+'" text-anchor="end" fill="'+tint(i)+'">'+agents[k][0]+'</text>'
  svg+='<path '+paint+' stroke-width="5" d="M'+x0+' '+y(i)+'H'+coord(2)+'"/>'
  destinations[i].forEach((n,j)=>{
   if(!n)return
   const end=last(j)+(i-2)*3
   const m=coord(2)
   svg+='<path class="track" '+paint+' stroke-width="3.6" d="M'+m+' '+y(i)+' C'+(m+(x1-m)*.55)+' '+y(i)+' '+(x1-(x1-m)*.44)+' '+end+' '+x1+' '+end+'"/>'
  })
  if(i===3)svg+='<path '+paint+' stroke-dasharray="4 6" stroke-width="3" d="M'+coord(2)+' '+y(i)+'v115h-34"/><text x="'+(coord(2)-40)+'" y="'+(y(i)+120)+'" text-anchor="end" fill="'+tint(i)+'">Sin panel</text>'
  svg+='</g>'
 }
 svg+=list(stops,(name,j)=>'<rect x="'+(coord(j)-5)+'" y="97" width="10" height="118" rx="5" stroke="#ccf4e7" stroke-width="2" fill="#0e1b20"/><text x="'+coord(j)+'" y="79" text-anchor="middle">'+name+'</text>')
 svg+=list(spaces,([name],i)=>{
  const n=activeLine<0?destinations.reduce((s,d)=>s+d[i],0):destinations[activeLine][i]
  return '<g opacity="'+(n?1:.26)+'"><circle cx="'+x1+'" cy="'+last(i)+'" r="8" fill="#0c1619" stroke="#cef4e8" stroke-width="3"/><text x="'+(x1+15)+'" y="'+(last(i)+4)+'">'+name+(narrow?'':'  ·  '+n)+'</text></g>'
 })
 $('#rail').innerHTML='<svg role="img" aria-label="Las cinco líneas comparten reglas, Engram y hc. Cada ramal llega a los espacios donde el arnés tiene paneles." viewBox="0 0 '+w+' 330" fill="#eefaf6">'+svg+'</svg>'
}
function selectLine(i){
 activeLine=i;pick('#lines',i+1);drawRail()
 profile(i<0?0:i)
 const [title,a,b]=flow[i]||['La red de Herdr App','Las reglas de AGENTS.md, las decisiones guardadas en Engram y los encargos que se envían por hc.','Cada historial pertenece a su arnés. El TUI usa otro servidor y sus paneles quedan fuera de esta red.']
 $('#rail').setAttribute('title','Paneles con arnés por espacio. Se excluyen las dos shells.')
 $('#exchange').innerHTML='<h3>'+title+'</h3><div><small>Qué viaja</small><p>'+a+'</p></div><div><small>Qué queda</small><p>'+b+'</p></div>'
}
selectLine(-1)
new ResizeObserver(drawRail).observe($('#rail'))
bind('#agents',selectLine)
const columns=keys.map((k,i)=>[
 [String(count(k)),count(k)?agents[k][0]+' tiene '+count(k)+' paneles en '+spaces.filter((s,j)=>destinations[i][j]).map(s=>s[0]).join(', ')+'.':'Pi forma parte del entorno aunque no haya una terminal abierta en la captura.','herdr-app ls · hc ls'],
 [i===1?'Hooks + MCP':'MCP','La conexión a Engram usa el mismo servidor de memoria. '+['Claude reserva la memoria propia para temas de Claude.','Los hooks también aportan contexto al iniciar.','La prueba de Agy recuperó el mismo recuerdo que Pi y Codex.','Pi usa su cliente MCP nativo.','La definición se encuentra en mcp.servers.'][i],agents[k][2]],
 ['Enlace','El archivo apunta a ~/.agents/AGENTS.md. Ahí se pide evaluar costos, buscar decisiones previas y evitar repetir pruebas aprobadas.','~/'+rules[i]],
 resume[i],quotas[i],[...clashes[i],'~/.config/herdr-app/keys.json · atajos.md']
])
$('#matrix').innerHTML='<div></div>'+list(keys,k=>'<div title="'+agents[k][0]+'">'+logo(k)+'<span>'+agents[k][0]+'</span></div>')+list(layers,(l,j)=>'<div>'+l+'</div>'+list(keys,(k,i)=>'<button aria-label="'+agents[k][0]+', '+l+', '+columns[i][j][0]+'">'+columns[i][j][0]+'</button>'))
function matrixCell(n){
 pick('#matrix',n)
 const i=n%5,j=Math.floor(n/5),[name,desc,src]=columns[i][j]
 $('#cell').innerHTML='<small>'+agents[keys[i]][0]+' · '+layers[j]+' / '+name+'</small><p>'+desc+'</p><code>'+src+'</code>'
}
bind('#matrix',matrixCell);matrixCell(12)
function sequence(q,panel,items,paint){
 $(q).innerHTML=list(items,([title],i)=>'<button><small>0'+(i+1)+'</small>'+title+'</button>')
 function step(i){
  pick(q,i);$(panel).innerHTML=paint(items[i],i)
  const btn=document.createElement('button')
  btn.innerHTML=i===items.length-1?'Volver al inicio ↺':'Siguiente '+icon('arrow')
  btn.onclick=()=>{step((i+1)%items.length);$(panel+' button').focus({preventScroll:true})}
  $(panel).append(btn)
 }
 bind(q,step);step(0)
}
sequence('#stages','#stage',pilot,([,title,body,trace],i)=>{
 $('.pilot').dataset.step=i
 return '<h3>'+title+'</h3><p>'+body+'</p><code>'+trace+'</code>'
})
$('#evidence').innerHTML='<div><strong>70 s</strong>Cierre seguro · etapa 2</div><div><strong>40,1 s</strong>Desplazamiento</div><p>Tiempos informados por DeepSeek para dos encargos distintos. Excluyen planificación, permisos y revisión.</p>'
sequence('#recovery','#resume',recovery,([title,text])=>'<h3>'+title+'</h3><p>'+text+'</p>')
$('#covers').innerHTML=list(originals,([k,model],i)=>'<button><img loading="lazy" width="1440" height="900" src="assets/d'+(i+1)+'.png" alt=""><span>'+logo(k)+agents[k][0]+'</span><small>'+model+'</small></button>')
function original(i){
 const [,,title,desc,change]=originals[i]
 pick('#covers',i)
 $('#contribution').innerHTML='<div><small>Original 0'+(i+1)+'</small><h3>'+title+'</h3><a target="_blank" rel="noopener" href="assets/d'+(i+1)+'.png">Ampliar captura ↗</a></div><div><p>'+desc+'</p><p>'+change+'</p></div>'
}
bind('#covers',original);original(0)
$('#findings').innerHTML=list(findings,([n,title,note,src],i)=>'<details '+(!i?'open':'')+'><summary><small>'+n+'</small>'+title+'</summary><p>'+note+'</p><code>'+src+'</code></details>')
$('#fkeys').innerHTML=Array.from({length:12},(_,i)=>'<button>F'+(i+1)+'</button>').join('')
function fn(i){pick('#fkeys',i);$('#keyinfo').textContent=fnInfo[i]||'Sin asignación en keys.json. Comprobá el arnés activo antes de asignar la tecla.'}
bind('#fkeys',fn);fn(1)
