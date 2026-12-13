document.addEventListener('DOMContentLoaded',()=>{
const dock=document.createElement('div');dock.className='hp-dock';dock.innerHTML='<a class="hp-logo" href="/">alejandro.</a>';document.body.append(dock);
const nav=document.createElement('div');nav.className='hp-expand-nav';nav.dataset.open='false';nav.innerHTML='<button type="button" class="hp-expand-toggle" aria-label="Abrir menú" aria-expanded="false" aria-controls="hp-expand-links"><span>MENÚ</span><i aria-hidden="true">+</i></button><nav class="hp-expand-links" id="hp-expand-links" aria-label="Navegación principal" inert><a href="/proyectos" aria-current="page">PROYECTOS</a><a href="mailto:contact@alejandro-torres.com">CONTACTO</a></nav>';dock.append(nav);
const toggle=nav.querySelector('button'),links=nav.querySelector('nav');let timer,inside=false;
const keyboardInside=()=>dock.contains(document.activeElement)&&document.activeElement.matches(':focus-visible');
function cancel(){clearTimeout(timer)}
function set(open){cancel();if(nav.dataset.open===String(open))return;nav.dataset.open=String(open);toggle.setAttribute('aria-expanded',String(open));const mobile=matchMedia('(max-width:800px)').matches;toggle.tabIndex=open&&!mobile?-1:0;toggle.setAttribute('aria-hidden',String(open&&!mobile));toggle.querySelector('span').textContent=mobile&&open?'CERRAR':'MENÚ';toggle.querySelector('i').textContent=mobile&&open?'×':'+';links.inert=!open;}
function schedule(){cancel();if(!inside&&!keyboardInside())timer=setTimeout(()=>{if(!inside&&!keyboardInside())set(false)},400)}
toggle.addEventListener('click',()=>{const keyboard=toggle.matches(':focus-visible');set(matchMedia('(max-width:800px)').matches?nav.dataset.open!=='true':true);if(keyboard&&nav.dataset.open==='true')requestAnimationFrame(()=>links.querySelector('a').focus())});
nav.addEventListener('pointerenter',e=>{cancel();if(e.pointerType==='mouse'&&innerWidth>1366&&matchMedia('(hover:hover) and (pointer:fine)').matches)set(true)});
dock.addEventListener('pointerenter',()=>{inside=true;cancel()});
dock.addEventListener('pointerleave',()=>{inside=false;schedule()});
dock.addEventListener('keydown',e=>{if(e.key==='Escape'){e.preventDefault();set(false);toggle.focus()}if(e.key==='ArrowDown'&&e.target===toggle){e.preventDefault();set(true);requestAnimationFrame(()=>links.querySelector('a').focus())}});
dock.addEventListener('focusin',cancel);
dock.addEventListener('focusout',()=>setTimeout(schedule,0));
links.querySelectorAll('a').forEach(a=>a.addEventListener('click',()=>set(false)));
document.addEventListener('pointerdown',e=>{if(!dock.contains(e.target))set(false)});
});