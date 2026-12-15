const reduced=matchMedia('(prefers-reduced-motion: reduce)').matches;
const toggle=document.querySelector('.menu-toggle'),nav=document.querySelector('nav');
function closeMenu(){toggle.setAttribute('aria-expanded','false');nav.classList.remove('open')}
toggle.addEventListener('click',()=>{const open=toggle.getAttribute('aria-expanded')!=='true';toggle.setAttribute('aria-expanded',String(open));nav.classList.toggle('open',open)});
nav.querySelectorAll('a').forEach(a=>a.addEventListener('click',closeMenu));
document.addEventListener('keydown',e=>{if(e.key==='Escape')closeMenu()});
if(!reduced){document.documentElement.classList.add('motion');const observer=new IntersectionObserver(entries=>entries.forEach(e=>{if(e.isIntersecting){e.target.classList.add('visible');observer.unobserve(e.target)}}),{threshold:.08});document.querySelectorAll('.reveal').forEach((el,i)=>{el.style.transitionDelay=`${i%3*70}ms`;observer.observe(el)});for(let i=0;i<18;i++){const ember=document.createElement('i');ember.style.cssText=`--x:${Math.random()*100}%;--d:${6+Math.random()*6}s;--delay:-${Math.random()*12}s`;document.querySelector('.embers').append(ember)}}
const progress=document.querySelector('.progress'),art=document.querySelector('.hero-art');let queued=false;function onScroll(){if(queued)return;queued=true;requestAnimationFrame(()=>{const range=document.documentElement.scrollHeight-innerHeight;progress.style.transform=`scaleX(${range>0?scrollY/range:0})`;if(!reduced&&innerWidth>800&&scrollY<1100)art.style.transform=`translateY(${scrollY*.14}px)`;else art.style.transform="";let current='inicio';document.querySelectorAll('main section[id],footer[id]').forEach(s=>{if(s.getBoundingClientRect().top<170)current=s.id});nav.querySelectorAll('a').forEach(a=>{const active=a.hash==='#'+current;a.classList.toggle('active',active);if(active)a.setAttribute('aria-current','location');else a.removeAttribute('aria-current')});queued=false})}addEventListener('scroll',onScroll,{passive:true});addEventListener('resize',()=>{if(innerWidth>800)closeMenu();onScroll()});onScroll();
const dialog=document.querySelector('#media-dialog'),content=document.querySelector('#media-content');document.querySelectorAll('.video-trigger').forEach(b=>b.addEventListener('click',()=>{const iframe=document.createElement('iframe');iframe.className='video-frame';iframe.src=`https://www.youtube-nocookie.com/embed/${b.dataset.video}?autoplay=1`;iframe.title='Darshan en directo';iframe.allow='autoplay; encrypted-media; picture-in-picture';iframe.allowFullscreen=true;content.replaceChildren(iframe);dialog.showModal()}));document.querySelectorAll('[data-photo]').forEach(b=>b.addEventListener('click',()=>{const img=document.createElement('img');img.src=b.dataset.photo;img.alt=b.querySelector('img').alt;content.replaceChildren(img);dialog.showModal()}));dialog.addEventListener('close',()=>content.replaceChildren());document.querySelectorAll('dialog').forEach(d=>{d.querySelector('.close-dialog').addEventListener('click',()=>d.close());d.addEventListener('click',e=>{if(e.target===d){const r=d.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)d.close()}})});document.querySelector('#privacy').addEventListener('click',()=>document.querySelector('#privacy-dialog').showModal());document.querySelector('#year').textContent=new Date().getFullYear();
;(()=>{
const R=matchMedia('(prefers-reduced-motion: reduce)').matches,fine=matchMedia('(pointer:fine)').matches;
const hdr=document.querySelector('header'),setH=()=>hdr.classList.toggle('scrolled',scrollY>30);addEventListener('scroll',setH,{passive:true});setH();
/* Título DARSHAN letra a letra */
const h1=document.querySelector('.hero h1');
if(h1&&!R&&h1.firstChild&&h1.firstChild.nodeType===3){const t=h1.firstChild,f=document.createDocumentFragment();h1.setAttribute('aria-label','Darshan, rock andaluz');[...t.textContent.trim()].forEach((c,i)=>{const s=document.createElement('i');s.className='ch';s.setAttribute('aria-hidden','true');s.style.setProperty('--i',i);s.textContent=c;f.append(s)});h1.replaceChild(f,t)}
else if(h1){h1.querySelectorAll('i.ch').forEach(x=>x.remove())}
/* Marquesina infinita */
document.querySelectorAll('.marquee .track').forEach(t=>{if(t.firstElementChild)t.append(t.firstElementChild.cloneNode(true))});
/* Más brasas con tamaños variados */
const em=document.querySelector('.embers');if(em&&!R)for(let i=0;i<16;i++){const e=document.createElement('i');e.style.cssText=`--x:${Math.random()*100}%;--d:${7+Math.random()*7}s;--delay:-${Math.random()*14}s;--s:${1.5+Math.random()*3}px;--dx:${(Math.random()-.5)*120}px`;em.append(e)}
if(fine&&!R){
/* Foco de luz que sigue al cursor */
const g=document.querySelector('.glow');if(g){let tx=innerWidth/2,ty=innerHeight/3,x=tx,y=ty;addEventListener('pointermove',e=>{tx=e.clientX;ty=e.clientY},{passive:true});(function loop(){x+=(tx-x)*.09;y+=(ty-y)*.09;g.style.setProperty('--gx',x+'px');g.style.setProperty('--gy',y+'px');requestAnimationFrame(loop)})()}
/* Inclinación 3D en marcos y tarjetas */
document.querySelectorAll('.artist,.photo,.story-image').forEach(el=>{let raf;const max=el.matches('.artist')?6:8;
el.addEventListener('pointerenter',()=>{if(el.classList.contains('artist')&&el.classList.contains('reveal')){el.classList.remove('reveal','visible');el.style.transitionDelay=''}});
el.addEventListener('pointermove',e=>{const r=el.getBoundingClientRect(),x=(e.clientX-r.left)/r.width,y=(e.clientY-r.top)/r.height;cancelAnimationFrame(raf);raf=requestAnimationFrame(()=>{el.style.setProperty('--mx',x*100+'%');el.style.setProperty('--my',y*100+'%');el.style.setProperty('--ry',((x-.5)*max).toFixed(2)+'deg');el.style.setProperty('--rx',((.5-y)*max).toFixed(2)+'deg')})});
el.addEventListener('pointerleave',()=>{cancelAnimationFrame(raf);el.style.setProperty('--rx','0deg');el.style.setProperty('--ry','0deg')})});
/* Botones magnéticos */
document.querySelectorAll('.button.primary').forEach(b=>{b.addEventListener('pointermove',e=>{const r=b.getBoundingClientRect();b.style.setProperty('--tx',((e.clientX-r.left-r.width/2)*.16).toFixed(1)+'px');b.style.setProperty('--ty',((e.clientY-r.top-r.height/2)*.28).toFixed(1)+'px')});b.addEventListener('pointerleave',()=>{b.style.setProperty('--tx','0px');b.style.setProperty('--ty','0px')})})}
/* Galería con flechas y teclado */
const ph=[...document.querySelectorAll('[data-photo]')];let cur=0;
const show=i=>{cur=(i+ph.length)%ph.length;const b=ph[cur],img=document.createElement('img');img.src=b.dataset.photo;img.alt=b.querySelector('img').alt;content.replaceChildren(img)};
ph.forEach((b,i)=>b.addEventListener('click',()=>{cur=i;dialog.dataset.mode='photo'}));
document.querySelectorAll('.video-trigger').forEach(b=>b.addEventListener('click',()=>{dialog.dataset.mode='video'}));
dialog.querySelector('.prev').addEventListener('click',()=>show(cur-1));dialog.querySelector('.next').addEventListener('click',()=>show(cur+1));
addEventListener('keydown',e=>{if(!dialog.open||dialog.dataset.mode!=='photo')return;if(e.key==='ArrowLeft')show(cur-1);if(e.key==='ArrowRight')show(cur+1)});
})();
;(()=>{
const sc=document.querySelector('.mobile-scene');if(!sc)return;
['e1','e2'].forEach(c=>{const e=document.createElement('i');e.className='eye '+c;e.setAttribute('aria-hidden','true');if(c==='e2')e.style.animationDelay='.04s';sc.append(e)});
if(matchMedia('(prefers-reduced-motion: reduce)').matches)return;
let q=false;addEventListener('scroll',()=>{if(q)return;q=true;requestAnimationFrame(()=>{sc.style.setProperty('--p',Math.min(scrollY,700));q=false})},{passive:true});
})();
