// Relieve ilustrativo. La posición de cada marca no expresa una métrica.
const canvas=$('canvas'),ctx=canvas.getContext('2d'),area=$('.terrain')
const locations=[[.305,.61,13],[.438,.425,15],[.554,.546,16],[.669,.345,13],[.78,.55,16]]
const order=[0,1,2,3,4]
$('#points').innerHTML=list(order,i=>{
 const k=keys[i],[x,y,h]=locations[i]
 return '<button class="pin" aria-label="Explorar '+agents[k][0]+'" style="left:'+x*100+'%;top:'+y*100+'%;--stem:'+h*area.clientHeight/100+'px">'+agents[k][0]+'<span>'+logo(k)+'</span></button>'
})
bind('#points',i=>{selectLine(order[i]);$('#arneses').scrollIntoView()})
let w,h,live=!matchMedia('(prefers-reduced-motion:reduce)').matches
const gauss=x=>Math.exp(-x*x)
const peaks=[[.305,.45,.113,.26],[.436,.29,.107,.38],[.56,.56,.116,.37],[.67,.24,.116,.42],[.81,.47,.111,.32],[.91,.12,.14,.32],[.35,.87,.148,.19],[.71,.92,.17,.25]]
function height(x,z){
 let m=0
 for(const [a,b,s,v] of peaks){
  const dx=x-a+.035*Math.sin((z-b)*9+2*a)-.035*Math.sin(2*a)
  m+=v*gauss(dx/s)*gauss((z-b)/.205)
 }
 const t=x*34+z*8
 return m*(.92+.085*Math.cos(t)+.042*Math.sin(x*73-z*19)+.018*Math.cos(133*x+z*39)+.01*Math.sin(x*250-z*55))+.028*Math.cos(t*.58)+.018*Math.sin(t*1.6)+.007*Math.sin(t*3.5)
}
function draw(){
 w=area.clientWidth;h=area.clientHeight
 const d=Math.min(devicePixelRatio*1.5,2.5)
 canvas.width=w*d;canvas.height=h*d;ctx.scale(d,d)
 document.querySelectorAll('.pin').forEach((p,i)=>p.style.setProperty('--stem',locations[i][2]*h/100+'px'))
 let seed=274
 const random=()=>((seed=seed*16807%2147483647)/2147483647)

 for(let i=0;i<1400;i++){
  const x=random()*w,y=random()*h,r=random()
  ctx.fillStyle='rgba(146,239,210,'+r*r*.48+')'
  ctx.fillRect(x,y,r*1.6,r*1.6)
  if(r>.965)random()
 }
 for(let i=0;i<10;i++)for(let j=0;j<6;j++){
  const x=(i+.45)*w/10,y=(j+.47)*h/6
  ctx.fillStyle='#98ddcd33';ctx.fillRect(x-3,y,7,.8);ctx.fillRect(x,y-3,.8,7)
 }
 const n=440,rows=163
 let prev=[]
 for(let j=0;j<rows;j++){
  const z=j/rows,line=[]
  for(let i=0;i<=n;i++){
   const u=i/n,x=u+(u-.56)*(z-.5)*.32
   const m=height(x,z)
   const y=.575+z*.64-m*.93
   line.push([x*w,y*h,m])
  }
  ctx.beginPath()
  for(const [x,y] of line)ctx.lineTo(x,y)
  ctx.lineTo(line[n][0],h*1.4);ctx.lineTo(line[0][0],h*1.4);ctx.closePath()
  ctx.fillStyle='#071313';ctx.fill()
  for(let i=1;i<=n;i++){
   const [x,y,m]=line[i],[px,py]=line[i-1]
   const light=Math.min(1,Math.max(0,.16+m*1.65+(py-y)*.08+Math.sin(x/w*32+z*6)*.1))
   const a=(.11+light*.77)*Math.min(1,(z+.03)*4)
   ctx.strokeStyle='rgba('+Math.round(14+light*85)+',255,'+Math.round(166+60*light)+','+a+')'
   ctx.lineWidth=.48+light*.52
   ctx.beginPath();ctx.moveTo(px-.22,py);ctx.lineTo(x+.22,y);ctx.stroke()
   if(j&&i%3===0){
    ctx.strokeStyle='rgba(63,236,192,'+a*.38+')';ctx.lineWidth=.62
    ctx.beginPath();ctx.moveTo(x,y);ctx.lineTo(prev[i][0],prev[i][1]);ctx.stroke()
   }
   if(random()<.115){
    ctx.fillStyle='rgba(160,255,221,'+a+')'
    const r=random()*1.8;ctx.fillRect(x,y,r,r)
   }
  }
  prev=line
 }
}
function motion(){
 area.classList.toggle('moving',live)
 $('#motion').innerHTML=icon(live?'pause':'play')
 $('#motion').setAttribute('aria-label',live?'Pausar animación':'Reproducir animación')
}
$('#motion').onclick=()=>{live=!live;motion()}
motion()
new ResizeObserver(draw).observe(area)
