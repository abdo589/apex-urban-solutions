const $=id=>document.getElementById(id), header=document.querySelector('header'), motion=matchMedia('(prefers-reduced-motion:reduce)')
function menu(open){$('links').classList.toggle('open',open);$('menu').setAttribute('aria-expanded',open);$('menu').textContent=open?'×':'☰';header.classList.toggle('dark',open||scrollY>35)}
$('menu').onclick=()=>menu(!$('links').classList.contains('open'))
header.addEventListener('click',e=>{if(e.target.closest('a'))menu(false)})
onkeydown=e=>{if(e.key==='Escape')menu(false)}
const services=[['Construction','البناء','Site preparation and structural work to approved plans.','تجهيز الموقع وتنفيذ الهيكل وفق المخططات المعتمدة.','lines'],['Finishing','التشطيبات','Flooring, joinery and lighting coordinated room by room.','تنسيق الأرضيات والنجارة والإضاءة في كل مساحة.','inside'],['Project execution','تنفيذ المشاريع','Trade scheduling, site coordination and quality checks.','جدولة الأعمال والتنسيق الميداني ومتابعة الجودة.','tower']]
for(let [en,ar,desc,arabic,img] of services){
if($('services')) document.querySelector('.cards').innerHTML+='<article><img alt="" loading="lazy" src="assets/'+img+'.webp"><h3>'+en+' · '+ar+'</h3><p>'+desc+'</p><p lang="ar">'+arabic+'</p></article>'
if($('contact')) document.querySelector('select').innerHTML+='<option data-a="'+ar+'">'+en+'</option>'}
for(let [en,ar] of [['Concept & planning','الفكرة والتخطيط'],['Structural work','تنفيذ الهيكل'],['Finishing','التشطيبات'],['Handover','التسليم']])if($('process')) document.querySelector('ol').innerHTML+='<li>'+en+'<span>'+ar+'</span></li>'
let arabic=false,interior=false
function view(){if(!$("projects"))return;$('projects').style.setProperty('--bg','url(assets/'+(interior?'inside':'tower')+'.webp)');$('view').textContent=arabic?(interior?'الواجهة الخارجية':'التصميم الداخلي'):(interior?'View Exterior':'View Interior')}
if($('view')) $('view').onclick=()=>{interior=!interior;view()}
$('lang').onclick=()=>{arabic=!arabic;try{localStorage.setItem("apex-lang",arabic?"ar":"en")}catch{};document.documentElement.lang=arabic?'ar':'en';document.body.dir=arabic?'rtl':'ltr';$('lang').textContent=arabic?'English':'العربية';document.querySelectorAll('[data-a]').forEach(n=>{n.dataset.en??=n.textContent;n.textContent=arabic?n.dataset.a:n.dataset.en});view()}
if($('contact')) document.querySelector('form').onsubmit=async e=>{e.preventDefault();const msg=[...new FormData(e.target).values()].join('\n'),out=document.querySelector('output');try{await navigator.clipboard.writeText(msg);out.textContent=arabic?'تم النسخ':'Inquiry copied'}catch{out.textContent=(arabic?'انسخ النص يدوياً':'Copy manually')+'\n'+msg}}

if ($('story')) initStory()
try { if (localStorage.getItem('apex-lang')==='ar') $('lang').click() } catch {}

function initStory(){
 const labels=['Blueprint','Structure','Exterior','Interior']
 const translations=['المخطط','الهيكل','الواجهة','الداخل']
 const points=[0,.52,1,1]
 const buttons=labels.map((name,i)=>{
   const button=document.createElement('button')
   button.setAttribute('aria-label',name)
   button.innerHTML='0'+(i+1)+' <span data-a="'+translations[i]+'">'+name+'</span>'
   button.onclick=()=>go(i)
   $('timeline').append(button)
   return button
 })
 const limit=()=>Math.max(1,$('story').offsetHeight-$('hero').offsetHeight)
 const clamp=n=>Math.min(1,Math.max(0,n))
 const read=()=>motion.matches?1:clamp(scrollY/limit())
 let progress=read(),tour=0,enter=false,goal=progress,raf=0,last=0
 function go(i){
   enter=i===3
   scrollTo({top:points[i]*limit(),behavior:motion.matches?'instant':'smooth'})
   request()
 }
 $('scroll').onclick=e=>{
   if(motion.matches||goal>=.995)return
   e.preventDefault()
   go(goal<.45?1:2)
 }
 $('enter').onclick=()=>go(enter?2:3)
 function render(){
   const p=tour>0?1:progress
   const finish=smooth((p-.76)/.24)
   const camera=.525+.475*smooth(tour)
   drawTower(.158+.267*clamp(p/.79))
   surface.style.opacity=motion.matches?0:1-finish
   flight(p<.76?p*.405/.76:p<1?.405+.12*(p-.76)/.24:camera)
   $('photo').style.opacity=motion.matches?1:.07+.93*finish
   $('lines').style.opacity=.16*(1-finish)
   $('draft').style.opacity=.57*(1-finish)
   $('hero').style.setProperty('--grid',1-finish)
   $('room').style.opacity=smooth((tour-.85)/.15)*(1-Number(fly.style.opacity||0))
   $('value').style.opacity=finish*(1-smooth(tour*3))
   $('hero').classList.toggle('complete',p>.99||motion.matches)
   $('enter').hidden=motion.matches||p<.99
   $('enter').dataset.en=enter?'Back to exterior →':'Explore interior →'
   $('enter').dataset.a=enter?'العودة للواجهة →':'استكشف الداخل →'
   $('enter').textContent=arabic?$('enter').dataset.a:$('enter').dataset.en
   const active=tour>.45?3:p<.12?0:p<.79?1:2
   buttons.forEach((button,i)=>{
     button.classList.toggle('active',i===active)
     button.setAttribute('aria-pressed',String(i===active))
   })
 }
 function tick(time){
   const dt=last?Math.min(50,time-last):16
   last=time
   goal=read()
   if(!tour)progress+=(goal-progress)*(1-Math.exp(-dt/135))
   if(Math.abs(goal-progress)<.0003||motion.matches)progress=goal
   const destination=enter&&progress===1&&!motion.matches?1:0
   tour+=Math.sign(destination-tour)*Math.min(Math.abs(destination-tour),dt/(destination?3900:goal<1?800:2600))

   render()
   raf=progress!==goal||tour!==destination?requestAnimationFrame(tick):0
   if(!raf)last=0
 }
 function request(){if(!raf)raf=requestAnimationFrame(tick)}
 addEventListener('scroll',()=>{
   if(read()<goal-.0001)enter=false
   request()
 },{passive:true})
 addEventListener('resize',request)
 motion.onchange=request
 render()
}
