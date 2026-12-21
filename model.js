// World coordinates and the first camera match the compound's Blender scene.
const surface=document.getElementById('model'),ctx=surface.getContext('2d')
const smooth=t=>{t=Math.min(1,Math.max(0,t));return t*t*(3-2*t)}
const blocks=[[0,0,4],[-20,0,3],[20,0,3],[-20,-20,4],[20,-20,3],[-20,-40,2],[20,-40,2]]
function drawCommunity(p){
 const opacity=1-smooth((p-.42)/.26)
 surface.style.opacity=opacity
 if(!opacity)return
 const w=surface.clientWidth,h=surface.clientHeight,dpr=Math.min(2,devicePixelRatio)
 if(surface.width!==Math.round(w*dpr)||surface.height!==Math.round(h*dpr)){
   surface.width=Math.round(w*dpr);surface.height=Math.round(h*dpr)
 }
 ctx.resetTransform()
 ctx.clearRect(0,0,surface.width,surface.height)
 const orbit=smooth((p-.15)/.27),angle=.27+.42*orbit
 const eye=[93*Math.sin(angle),-93*Math.cos(angle),88-44.42*orbit]
 const yaw=Math.atan2(eye[0],-17-eye[1])
 const distance=Math.hypot(eye[0],eye[1]+17)
 const pitch=Math.atan2(eye[2]-4.2,distance)
 const scale=Math.max(w/768,h/432),mobile=w<=h
 const k=mobile?Math.max(w/768,.44*h/432)/scale:1
 const offset=(w-768*scale)*.84
 const originX=mobile?(w-768*scale*k)*.70:offset
 const originY=mobile?h*.30-216*scale*k:(h-432*scale)/2
 ctx.setTransform(dpr*scale*k,0,0,dpr*scale*k,
   dpr*originX,dpr*originY)
 function project([x,y,z]){
   x-=eye[0];y-=eye[1];z-=eye[2]
   const forward=-x*Math.sin(yaw)+y*Math.cos(yaw)
   const focal=(490.667+185*(1-orbit))/(forward*Math.cos(pitch)-z*Math.sin(pitch))
   return [503.04+focal*(x*Math.cos(yaw)+y*Math.sin(yaw)),216-focal*(forward*Math.sin(pitch)+z*Math.cos(pitch))]
 }
 function path(points,color='#82bedc',width=.6,fill){
   ctx.beginPath()
   points.forEach((pt,i)=>i?ctx.lineTo(...project(pt)):ctx.moveTo(...project(pt)))
   if(fill){ctx.fillStyle=fill;ctx.fill()}
   ctx.strokeStyle=color;ctx.lineWidth=width;ctx.stroke()
 }
 function rect(x,y,z,a,b,color,width,fill){
   path([[x-a,y-b,z],[x+a,y-b,z],[x+a,y+b,z],[x-a,y+b,z],[x-a,y-b,z]],color,width,fill)
 }
 const sky='#c7edff',amber='#f7bc73'
 rect(0,-17,0,36,36,'#799fba',.5)
 rect(0,-17,0,35,35,'#799fba',.5)
 rect(0,-20,0,1.15,9,sky,1,'#508fa577')
 for(const side of [-1,1]){
   rect(7*side,-20,0,2.5,9.5,'#9fce8a',.9)
   for(let i=0;i<9;i++){
     const x=10*side,y=-10-4*i
     path(Array.from({length:21},(_,n)=>[x+1.35*Math.cos(n*Math.PI/10),y+1.35*Math.sin(n*Math.PI/10),0]),'#b5d796',.85)
   }
 }
 for(const [x,y,count] of blocks){
   ctx.setLineDash(p<.18?[24+80*smooth(p/.18),12*(1-smooth(p/.18))]:[])
   rect(x,y,0,8.4,8.4,sky,1.3,'#153450c9')
   rect(x,y,0,7,7,sky,.9)
   for(const side of [-1,1]){
     rect(x+side*4,y,0,2.95,6.94,'#8ecae3',.7)
     for(let i=-5;i<=5;i+=2.5)path([[x+side,y+i,0],[x+side*6.9,y+i,0]])
   }
   ctx.setLineDash([])
   const floors=count*smooth((p-.18)/.24)
   for(let j=0;j<floors;j++){
     const z=4*j,top=4*Math.min(floors,j+1)
     for(let i=-5;i<=5;i++){
       const a=i*1.38
       path([[x+a,y-7,z],[x+a,y-7,top]],sky,.44)
       path([[x+7,y+a,z],[x+7,y+a,top]],sky,.44)
     }
     rect(x,y,Math.max(z,top-.45),8.4,8.4,amber,.65)
     rect(x,y,top,8.4,8.4,sky,1,'#183b55aa')
     if(j===count-1)rect(x,y,top+.8,4,3,sky,.7)
   }
 }
}
const fly=document.createElement('canvas')

fly.width=768;fly.height=432;fly.id='flight';fly.setAttribute('aria-hidden','true')
surface.before(fly)
const screen2d=fly.getContext('2d',{alpha:false})
const cache=new Map()
let target=0,op=0,scheduled=false,lastDraw=-1
function fetchFrame(n){
 if(cache.has(n)||n>50||n<0)return
 const img=new Image()
 cache.set(n,img)
 img.onload=()=>{if(Math.abs(n-target)<=1)queueFrame()}
 const folder='community'
 img.src='assets/'+folder+'/'+String(n).padStart(2,'0')+'.webp'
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
   screen2d.drawImage(a,0,0,fly.width,fly.height)
   if(key>i){screen2d.globalAlpha=key-i;screen2d.drawImage(b,0,0,fly.width,fly.height);screen2d.globalAlpha=1}
   lastDraw=key
  }
  fly.style.opacity=op
  if(op===1)document.getElementById("room").style.opacity=0
 })
}
// Warm a few frames ahead of the camera, retaining a decoded frame on slow networks.
let preloadTimer
function preload(){
 let n=1
 preloadTimer=setInterval(()=>{
   fetchFrame(n++)
   if(n>50 || motion.matches)clearInterval(preloadTimer)
 },60)
}
addEventListener('pagehide',()=>{clearInterval(preloadTimer);preloadTimer=null})
function flight(p){
 op=smooth((p-.42)/.26)
 target=p<.68?0:p<.88?25*(p-.68)/.20:25+25*(p-.88)/.12
 target=Math.max(0,Math.min(50,target))
 if(!op)fly.style.opacity=0
 if(p<.18||motion.matches)return
 const index=Math.floor(target)
 fetchFrame(index)
 fetchFrame(index+1)
 if(p>.32 && !preloadTimer && !navigator.connection?.saveData)preload()
 if(op)queueFrame()
}
