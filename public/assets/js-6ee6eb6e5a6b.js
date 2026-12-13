
document.addEventListener('DOMContentLoaded',()=>{
const root=document.querySelector('.px-root'),preview=document.createElement('div');preview.className='px-list-preview';preview.setAttribute('aria-hidden','true');document.body.append(preview);let active=null;
function hide(){preview.dataset.visible='false';active=null}
function show(link){if(root.dataset.view!=='list'||innerWidth<=800||!matchMedia('(hover:hover)').matches)return;const art=link.querySelector('.px-art');if(!art)return;const styles=getComputedStyle(art);preview.style.backgroundImage=styles.backgroundImage;preview.style.backgroundColor=styles.backgroundColor;const height=preview.getBoundingClientRect().height;preview.style.setProperty('--preview-top',Math.max(76,Math.min(link.getBoundingClientRect().top,innerHeight-height-104))+'px');preview.dataset.visible='true';active=link}
root.querySelectorAll('.px-case').forEach(link=>{link.addEventListener('pointerenter',e=>{if(e.pointerType==='mouse')show(link)});link.addEventListener('pointerleave',hide);link.addEventListener('focus',()=>{if(link.matches(':focus-visible'))show(link)});link.addEventListener('blur',hide);link.addEventListener('click',hide)});
document.querySelector('.px-views').addEventListener('click',hide);root.querySelector('.px-header').addEventListener('input',hide);root.querySelector('.px-header').addEventListener('click',hide);window.addEventListener('scroll',hide,{passive:true});window.addEventListener('resize',hide);document.addEventListener('keydown',e=>{if(e.key==='Escape')hide()});
});
