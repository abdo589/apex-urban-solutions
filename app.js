const $=id=>document.getElementById(id), header=document.querySelector('header'), motion=matchMedia('(prefers-reduced-motion:reduce)')
function menu(open){$('links').classList.toggle('open',open);$('menu').setAttribute('aria-expanded',open);$('menu').textContent=open?'×':'☰';header.classList.toggle('dark',open||scrollY>35)}
$('menu').onclick=()=>menu(!$('links').classList.contains('open'))
header.addEventListener('click',e=>{if(e.target.closest('a'))menu(false)})
onkeydown=e=>{if(e.key==='Escape')menu(false)}
const services=[['Construction','البناء','Site preparation and structural work to approved plans.','تجهيز الموقع وتنفيذ الهيكل وفق المخططات المعتمدة.','lines'],['Finishing','التشطيبات','Flooring, joinery and lighting coordinated room by room.','تنسيق الأرضيات والنجارة والإضاءة في كل مساحة.','inside'],['Project execution','تنفيذ المشاريع','Trade scheduling, site coordination and quality checks.','جدولة الأعمال والتنسيق الميداني ومتابعة الجودة.','tower']]
for(let [en,ar,desc,arabic,img] of services){
if($('services')) document.querySelector('.cards').innerHTML+='<article><img alt="" loading="lazy" src="assets/'+img+'.webp"><h3>'+en+'<small lang="ar">'+ar+'</small></h3><p>'+desc+'</p><p lang="ar">'+arabic+'</p></article>'
if($('contact')) document.querySelector('select').innerHTML+='<option data-a="'+ar+'">'+en+'</option>'}
for(let [en,ar] of [['Concept & planning','الفكرة والتخطيط'],['Structural work','تنفيذ الهيكل'],['Finishing','التشطيبات'],['Handover','التسليم']])if($('process')) document.querySelector('ol').innerHTML+='<li>'+en+'<span>'+ar+'</span></li>'
let arabic=false
const studies=[
 ['00','Exterior','الواجهة'],
 ['24','Facade detail','تفاصيل الواجهة'],
 ['50','Interior','الداخل']
]
let currentStudy=0
function view(){
 if(!$('projects'))return
 const [frame,en,ar]=studies[currentStudy]
 $('projects').style.setProperty('--bg','url(assets/hd/'+frame+'.webp)')
 if($('study-caption')) $('study-caption').textContent='0'+(currentStudy+1)+' / 03  ·  '+(arabic?ar:en)
 const next=studies[(currentStudy+1)%studies.length]
 $('view').textContent=arabic?next[2]:'View '+next[1].toLowerCase()
}
if($('projects')){
 $('view').onclick=()=>{currentStudy=(currentStudy+1)%studies.length;view()}
 view()
}
$('lang').onclick=()=>{arabic=!arabic;try{localStorage.setItem("apex-lang",arabic?"ar":"en")}catch{};document.documentElement.lang=arabic?'ar':'en';document.body.dir=arabic?'rtl':'ltr';$('lang').textContent=arabic?'English':'العربية';document.querySelectorAll('[data-a]').forEach(n=>{n.dataset.en??=n.textContent;n.textContent=arabic?n.dataset.a:n.dataset.en});view()}
if($('contact')){
 const form=document.querySelector('form')
 const check=()=>{
   const phone=form.elements.contact
   phone.setCustomValidity(phone.value.includes('@')||phone.value.replace(/[^0-9٠-٩]/g,'').length>=7?'':arabic?'أدخل رقم هاتف أو بريد إلكتروني صالح':'Enter a phone number or email')
   const body=form.elements.message
   body.setCustomValidity(body.value.trim()?'':arabic?'اكتب تفاصيل المشروع':'Enter project details')
 }
 form.addEventListener('input',check)
 form.onsubmit=async e=>{e.preventDefault();check();if(!form.reportValidity())return;const msg=[...new FormData(e.target).values()].join('\n'),out=document.querySelector('output');try{await navigator.clipboard.writeText(msg);out.textContent=arabic?'تم النسخ':'Inquiry copied'}catch{out.textContent=(arabic?'انسخ النص يدوياً':'Copy manually')+'\n'+msg}}

}
if ($('story')) initStory()
try { if (localStorage.getItem('apex-lang')==='ar') $('lang').click() } catch {}

function initStory(){
 const hero=$('hero')
 const markers=[0,.18,.42,.68,.88,1]
 const stops=[.15,.38,.64,.79,1]
 const stages=['Blueprint','Structure','Exterior','Detail','Interior']
 const names=['المخطط','الهيكل','الواجهة','التفاصيل','الداخل']
 let active=0
 let pin
 const buttons=stages.map((label,i)=>{
   const button=document.createElement('button')
   button.setAttribute('aria-label',label)
   button.innerHTML='0'+(i+1)+' <span data-a="'+names[i]+'">'+label+'</span>'
   button.onclick=()=>seek(i)
   $('timeline').append(button)
   return button
 })
 function seek(i){
   if(pin) scrollTo({top:pin.start+stops[i]*(pin.end-pin.start),behavior:'smooth'})
 }
 $('scroll').onclick=e=>{
   if(pin && active<4){e.preventDefault();seek(active+1)}
 }
 function render(progress){
   const p=Math.min(1,Math.max(0,progress))
   const finish=smooth((p-.42)/.26)
   drawTower(p)
   $('photo').style.opacity=finish
   $('draft').style.opacity=.55*(1-finish)
   hero.style.setProperty('--grid',1-finish)
   $('room').style.opacity=lastDraw<0?smooth((p-.88)/.12):0
   $('value').style.opacity=smooth((p-.68)/.04)*(1-smooth((p-.84)/.04))
   flight(p)
   active=markers.slice(1,5).filter(mark=>p>=mark).length
   buttons.forEach((button,i)=>{
     button.classList.toggle('active',active===i)
     button.setAttribute('aria-pressed',String(active===i))
   })
   $('timeline').style.setProperty('--progress',100*p+'%')
 }
 const syncHeader=()=>header.classList.toggle('dark',scrollY>hero.offsetHeight*.5||$('links').classList.contains('open'))
 addEventListener('scroll',syncHeader,{passive:true})
 syncHeader()
 if(!window.gsap||!window.ScrollTrigger){render(.68);return}
 gsap.registerPlugin(ScrollTrigger)
 const media=gsap.matchMedia()
 media.add('(prefers-reduced-motion: reduce)',()=>{
   render(.68)
   fly.style.opacity=0
 })
 media.add('(prefers-reduced-motion: no-preference)',()=>{
   const state={p:0}
   render(0)
   const tween=gsap.to(state,{
     p:1,ease:'none',onUpdate:()=>render(state.p),
     scrollTrigger:{trigger:hero,start:'top top',pin:true,
       end:()=>'+='+Math.round(hero.offsetHeight*(innerWidth<=768?2.2:3.25)),
       scrub:.22,invalidateOnRefresh:true,anticipatePin:1}
   })
   pin=tween.scrollTrigger
   const layers=document.querySelector('.layers')
   gsap.fromTo(layers.firstElementChild,{clipPath:'inset(0 98% 0 0)'},{
     clipPath:'inset(0 0% 0 0)',ease:'none',
     scrollTrigger:{trigger:layers,start:'top 95%',end:'top 35%',scrub:true}
   })
   gsap.fromTo(layers.lastElementChild,{yPercent:12},{yPercent:-12,ease:'none',
     scrollTrigger:{trigger:layers,start:'top bottom',end:'bottom top',scrub:true}})
   for(const node of document.querySelectorAll('.cards article,#process li')){
     gsap.from(node,{y:24,opacity:.35,scrollTrigger:{trigger:node,start:'top 99%',end:'top 82%',scrub:true}})
   }
   return ()=>{pin=null;clearInterval(preloadTimer);preloadTimer=null}
 })
}
