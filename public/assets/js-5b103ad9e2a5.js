
document.addEventListener('DOMContentLoaded',()=>{
const root=document.querySelector('.hp-root'),hero=root.querySelector('.hp-hero'),tabs=[...root.querySelectorAll('[data-slide]')],cta=root.querySelector('.hp-hero-cta'),dialog=document.querySelector('.hp-dialog');
document.querySelectorAll('.hp-about,.hp-footer>.hp-mono,.hp-contact-title,.hp-contact-row,.hp-note-card .hp-bracket,.hp-dialog-sheet>.hp-bracket,.hp-menu-link[href="#enfoque"]').forEach(e=>e.remove());
const contact=root.querySelector('.hp-menu-link[href="#contacto"]');if(contact){contact.href='mailto:contact@alejandro-torres.com';contact.innerHTML='Contacto <span>02</span>';}

let current=0,elapsed=0,last=performance.now(),visible=true,paused=matchMedia('(prefers-reduced-motion:reduce)').matches,held=false;
function progress(){tabs.forEach((b,i)=>b.style.setProperty('--story-progress',i<current?'1':i===current?String(elapsed/6000):'0'));}
tabs.forEach((b,i)=>{b.addEventListener('click',()=>{current=i;elapsed=0;last=performance.now();progress()});b.addEventListener('keydown',e=>{if(e.key==='ArrowRight'||e.key==='ArrowLeft'){e.preventDefault();const n=(i+(e.key==='ArrowRight'?1:3))%4;tabs[n].click();tabs[n].focus()}})});
new IntersectionObserver(entries=>{visible=entries[0].isIntersecting},{threshold:.2}).observe(hero);
setInterval(()=>{const now=performance.now(),delta=now-last;last=now;if(paused||held||!visible||document.hidden||dialog.dataset.open==='true'||(hero.contains(document.activeElement)&&document.activeElement.matches(':focus-visible')))return;elapsed+=Math.min(delta,200);if(elapsed>=6000)tabs[(current+1)%tabs.length].click();progress()},50);
let start=null,swiped=false;
hero.addEventListener('pointerdown',e=>{if(e.pointerType==='touch'&&!e.target.closest('a,button,summary,[role="button"]')){start={x:e.clientX,y:e.clientY};held=true;swiped=false}});
window.addEventListener('pointerup',e=>{held=false;if(!start)return;const dx=e.clientX-start.x,dy=e.clientY-start.y;start=null;if(Math.abs(dx)>50&&Math.abs(dx)>Math.abs(dy)){swiped=true;tabs[(current+(dx<0?1:tabs.length-1))%tabs.length].click()}});
window.addEventListener('pointercancel',()=>{held=false;start=null});
const cursor=document.createElement('span');cursor.className='hp-case-cursor';cursor.textContent='↗ VER CASO';cursor.setAttribute('aria-hidden','true');document.body.append(cursor);
function clear(){cursor.style.opacity='0';hero.classList.remove('hp-cursor-active')}
hero.addEventListener('pointermove',e=>{if(e.pointerType!=='mouse'||!matchMedia('(hover:hover) and (pointer:fine)').matches||e.target.closest('a,button,summary,[role="button"]')){clear();return}hero.classList.add('hp-cursor-active');cursor.style.transform='translate3d('+Math.min(e.clientX+12,innerWidth-130)+'px,'+Math.min(e.clientY+12,innerHeight-44)+'px,0)';cursor.style.opacity='1'});
hero.addEventListener('pointerleave',clear);window.addEventListener('scroll',clear,{passive:true});
hero.addEventListener('click',e=>{if(swiped){swiped=false;return}if(e.target.closest('a,button,summary,[role="button"]'))return;clear();cta.click()});
progress();
});