
document.addEventListener('DOMContentLoaded',()=>{
const root=document.querySelector('.px-root');if(!root)return;
const ambient=document.createElement('div');ambient.className='px-list-ambient';ambient.setAttribute('aria-hidden','true');ambient.innerHTML='<div class="px-list-ambient-layer"></div><div class="px-list-ambient-layer"></div>';root.prepend(ambient);
const layers=[...ambient.children];let active=null,slot=0,timer;
function hide(){clearTimeout(timer);ambient.dataset.visible='false';active=null}
function show(link){clearTimeout(timer);if(root.dataset.view!=='list')return;if(active===link){ambient.dataset.visible='true';return}const art=link.querySelector('.px-art');if(!art)return;active=link;slot=1-slot;const styles=getComputedStyle(art);layers[slot].style.backgroundImage=styles.backgroundImage;layers[slot].style.backgroundColor=styles.backgroundColor;layers[slot].style.opacity='1';layers[1-slot].style.opacity='0';ambient.dataset.visible='true'}
root.querySelectorAll('.px-case').forEach(link=>{link.addEventListener('pointerenter',e=>{if(e.pointerType==='mouse')show(link)});link.addEventListener('pointerleave',()=>{timer=setTimeout(hide,200)});link.addEventListener('focus',()=>{if(link.matches(':focus-visible'))show(link)});link.addEventListener('blur',()=>{timer=setTimeout(hide,200)});link.addEventListener('click',hide)});
document.querySelector('.px-views').addEventListener('click',hide);root.querySelector('.px-header').addEventListener('input',hide);document.querySelector('.px-filter-trigger').addEventListener('click',hide);window.addEventListener('blur',hide);
});
