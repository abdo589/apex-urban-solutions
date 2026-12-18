const $=id=>document.getElementById(id), header=document.querySelector('header'), motion=matchMedia('(prefers-reduced-motion:reduce)')
const stages=['Blueprint','Structure','Exterior','Interior'], offsets=[.15,.41,.63,1]
$('timeline').innerHTML=stages.map((s,i)=>'<button aria-label="'+s+'">0'+(i+1)+' <span data-a="'+['المخطط','الهيكل','الواجهة','الداخل'][i]+'">'+s+'</span></button>').join('')
const controls=[...$('timeline').children]
function seek(i){scrollTo(0,offsets[i]*($('story').offsetHeight-$('hero').offsetHeight))}
controls.forEach((btn,i)=>btn.onclick=()=>seek(i))
$('scroll').onclick=e=>{e.preventDefault();let i=controls.findIndex(b=>b.classList.contains('active'));if(motion.matches||i===3)$('about').scrollIntoView();else seek(i+1)}
const clamp=x=>Math.min(1,Math.max(0,x))
function paint(){
const h=$('hero').offsetHeight,p=motion.matches?.75:clamp(scrollY/($('story').offsetHeight-h))
const build=clamp((p-.16)/.27),finish=clamp((p-.39)/.29),inside=clamp((p-.88)/.12)
drawTower(p);flight(p)
const ghost=smooth(p/.135)*(1-smooth((p-.39)/.17))
document.getElementById("value").style.opacity=clamp((p-.54)/.08)*(1-clamp((p-.69)/.08))
header.classList.toggle('dark',scrollY>35)
$('photo').style.opacity=(.86-.68*clamp(p/.16)+.34*build+.48*finish)*(1-ghost)
$('photo').style.filter='saturate('+(1-.93*build+.93*finish)+')'
$('photo').style.maskImage='linear-gradient(155deg, black '+(44-70*clamp(p/.16)+130*finish)+'%, #0001 '+(79-70*clamp(p/.16)+130*finish)+'%)'
$('lines').style.opacity=(1-ghost)*(.72+.28*clamp(p/.15))*(1-finish)
$('lines').style.clipPath='inset('+(clamp(p/.15)*(1-build)*60)+'% 0 0)'
$('draft').style.opacity=(1-.7*ghost)*(.65+.35*build)*(1-finish)
$('hero').style.setProperty('--grid',1-finish)
$('room').style.opacity=inside*(1-Number(fly.style.opacity||0))
controls.forEach((b,i)=>b.classList.toggle('active',i===(p<.18?0:p<.42?1:p<.9?2:3)))
const layers=document.querySelector('.layers'),r=layers.getBoundingClientRect(),progress=motion.matches?1:clamp((innerHeight-r.top)/(.62*innerHeight))
layers.firstChild.style.clipPath='inset(0 '+(100-progress*100)+'% 0 0)'
layers.lastChild.style.transform='translateY('+(motion.matches?0:50-85*progress)+'px)'
}
addEventListener('scroll',paint,{passive:true});addEventListener('resize',paint);motion.onchange=paint;paint()
function menu(open){$('links').classList.toggle('open',open);$('menu').setAttribute('aria-expanded',open);$('menu').textContent=open?'×':'☰';header.classList.toggle('dark',open||scrollY>35)}
$('menu').onclick=()=>menu(!$('links').classList.contains('open'))
header.addEventListener('click',e=>{if(e.target.closest('a'))menu(false)})
onkeydown=e=>{if(e.key==='Escape')menu(false)}
const services=[['Construction','البناء','Site preparation and structural work to approved plans.','تجهيز الموقع وتنفيذ الهيكل وفق المخططات المعتمدة.','lines'],['Finishing','التشطيبات','Flooring, joinery and lighting coordinated room by room.','تنسيق الأرضيات والنجارة والإضاءة في كل مساحة.','inside'],['Project execution','تنفيذ المشاريع','Trade scheduling, site coordination and quality checks.','جدولة الأعمال والتنسيق الميداني ومتابعة الجودة.','tower']]
for(let [en,ar,desc,arabic,img] of services){
document.querySelector('.cards').innerHTML+='<article><img alt="" loading="lazy" src="assets/'+img+'.webp"><h3>'+en+' · '+ar+'</h3><p>'+desc+'</p><p lang="ar">'+arabic+'</p></article>'
document.querySelector('select').innerHTML+='<option data-a="'+ar+'">'+en+'</option>'}
for(let [en,ar] of [['Concept & planning','الفكرة والتخطيط'],['Structural work','تنفيذ الهيكل'],['Finishing','التشطيبات'],['Handover','التسليم']])document.querySelector('ol').innerHTML+='<li>'+en+'<span>'+ar+'</span></li>'
let arabic=false,interior=false
function view(){$('projects').style.setProperty('--bg','url(assets/'+(interior?'inside':'tower')+'.webp)');$('view').textContent=arabic?(interior?'الواجهة الخارجية':'التصميم الداخلي'):(interior?'View Exterior':'View Interior')}
$('view').onclick=()=>{interior=!interior;view()}
$('lang').onclick=()=>{arabic=!arabic;document.documentElement.lang=arabic?'ar':'en';document.body.dir=arabic?'rtl':'ltr';$('lang').textContent=arabic?'English':'العربية';document.querySelectorAll('[data-a]').forEach(n=>{n.dataset.en??=n.textContent;n.textContent=arabic?n.dataset.a:n.dataset.en});view()}
document.querySelector('form').onsubmit=async e=>{e.preventDefault();const msg=[...new FormData(e.target).values()].join('\n'),out=document.querySelector('output');try{await navigator.clipboard.writeText(msg);out.textContent=arabic?'تم النسخ':'Inquiry copied'}catch{out.textContent=(arabic?'انسخ النص يدوياً':'Copy manually')+'\n'+msg}}
