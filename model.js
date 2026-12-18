// Perspective projection in the same 768 x 432 frame as the exterior artwork.
const surface=document.getElementById('model'),ctx=surface.getContext('2d')
const smooth=t=>{t=Math.min(1,Math.max(0,t));return t*t*(3-2*t)}
function drawTower(p){
 const alpha=smooth(p/.14)*(1-smooth((p-.41)/.115))
 surface.style.opacity=alpha
 if(!alpha)return
 const w=surface.clientWidth,h=surface.clientHeight,dpr=Math.min(2,devicePixelRatio)
 if(surface.width!==Math.round(w*dpr)||surface.height!==Math.round(h*dpr)){
 surface.width=Math.round(w*dpr);surface.height=Math.round(h*dpr)}
 ctx.resetTransform();ctx.clearRect(0,0,surface.width,surface.height)
 const scale=Math.max(w/768,h/432)
 ctx.setTransform(scale*dpr,0,0,scale*dpr,(w-768*scale)*(w<=h?.73:.84)*dpr,(h-432*scale)*.5*dpr)
 const orbit=smooth((p-.09)/.34),az=.12+.67*orbit
 const c=Math.cos(az),s=Math.sin(az),pitch=.68-.8931*orbit
 const sn=Math.sin(pitch),cs=Math.cos(pitch)
 const rise=7*smooth((p-.16)/.265)
 function project(x,y,z){
 const a=c*x-s*z,b=s*x+c*z
 y+=245.56*(1-orbit)
 const k=490.667/(650-177.31*orbit-b*cs-y*sn)
 return [549.12+a*k,216-(y*cs-b*sn)*k]
 }
 function stroke(points,color,width,fill){
 ctx.beginPath()
 points.forEach(([x,y,z],i)=>{const pt=project(x,y,z);if(i)ctx.lineTo(...pt);else ctx.moveTo(...pt)})
 if(fill){ctx.fillStyle=fill;ctx.fill()}
 ctx.strokeStyle=color;ctx.lineWidth=width;ctx.stroke()
 }
 const white='#d7f6ff',blue='#80c4ebaa',dim='#86c7ea57'
 function floor(y,size,fill,width){
 const pts=[]
 for(let i=0;i<4;i++){
 const corner=i*Math.PI/2
 for(let j=0;j<=10;j++){
 const t=corner+j*Math.PI/20
 pts.push([Math.sign(Math.cos(corner+.7))*(size-18)+18*Math.cos(t),y,Math.sign(Math.sin(corner+.7))*(size-18)+18*Math.sin(t)])}}
 stroke([...pts,pts[0]],white,width,fill)
 }
 const base=-245.56
 for(let x=-180;x<=180;x+=30){
 stroke([[x,base,-180],[x,base,180]],dim,.45)
 stroke([[-180,base,x],[180,base,x]],dim,.45)}
 floor(base,119,'#173551b3',1)
 floor(base,99,null,.5)
 // Plan partitions, stair treads and perimeter columns remain at the base.
 const plan=(x,z,u,v,width=.7)=>stroke([[x,base,z],[u,base,v]],blue,width)
 for(const side of [-1,1]){
   plan(side*28,-99,side*28,-21,1.1)
   plan(side*28,2,side*28,66,1.1)
   plan(side*28,66,side*99,66)
   plan(side*28,-30,side*99,-30)
   plan(side*56,-30,side*56,-99)
   plan(side*28,22,side*76,22)
   for(let x=-90;x<=90;x+=30)plan(x,side*96,x+5,side*96,2.5)
 }
 for(let z=-90;z<-28;z+=6)plan(-17,z,17,z)
 plan(0,-90,0,-30,1.2)
 plan(-28,-21,28,-21)
 plan(-28,46,28,46)
 for(let level=0;level<rise;level++){
 const y=base+level*56,top=y+56*Math.min(1,rise-level),thick=Math.min(6,top-y)
 for(const side of [-1,1]){
 for(let x=-96;x<=96;x+=16){
 const structural=x%48===0
 for(const axis of [0,1]){
 const v=height=>axis?[x,height,side*96]:[side*96,height,x]
 stroke([v(y),v(top)],structural?white:blue,structural?.88:.34)
 if(structural)stroke([v(y),v(top)],blue,2.1)
 }}
 }
 floor(top-thick,119,null,.55)
 floor(top,119,'rgba(26,59,86,.55)',.9)
 if(level<7){
 const rail=Math.min(13,top-y)
 floor(y+rail,116,null,.32)
 }
 }
}

// Render only the two adjacent Cycles frames. Keep the poster until the first
// requested frame is decoded, including when a visitor jumps down the page.
const fly=document.createElement('canvas')
fly.width=768;fly.height=432;fly.id='flight';fly.setAttribute('aria-hidden','true')
surface.before(fly)
const screen2d=fly.getContext('2d',{alpha:false})
const cache=new Map()
let target=0,op=0,scheduled=false,lastDraw=-1,started=false
function fetchFrame(n){
 if(cache.has(n)||n>50||n<0)return
 const img=new Image()
 cache.set(n,img)
 img.onload=()=>{if(Math.abs(n-target)<=1)queueFrame()}
 img.src='assets/fly/'+String(n).padStart(2,'0')+'.webp'
}
function queueFrame(){
 if(scheduled)return
 scheduled=true
 requestAnimationFrame(()=>{
  scheduled=false
  const i=Math.floor(target),a=cache.get(i),b=cache.get(i+1)
  if(!a?.naturalWidth)return
  const key=b?.naturalWidth?target:i
  if(lastDraw!==key){
   screen2d.drawImage(a,0,0)
   if(key>i){screen2d.globalAlpha=key-i;screen2d.drawImage(b,0,0);screen2d.globalAlpha=1}
   lastDraw=key
  }
  fly.style.opacity=op
  if(op===1)document.getElementById("room").style.opacity=0
 })
}
function flight(p){
 op=smooth((p-.405)/.12)
 if(!p||motion.matches){fly.style.opacity=0;op=0;return}
 target=Math.min(50,Math.max(0,(p-.525)/.475*50))
 const i=Math.floor(target)
 fetchFrame(i);fetchFrame(i+1)
 if(!started){
  started=true
  let n=0
  const id=setInterval(()=>{fetchFrame(n++);if(n>50)clearInterval(id)},65)
 }
 queueFrame()
}
