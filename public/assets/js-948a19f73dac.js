
document.addEventListener('DOMContentLoaded',()=>{
const root=document.querySelector('.px-root'),grid=root.querySelector('.px-grid'),head=document.createElement('div');head.className='px-list-head';head.setAttribute('aria-hidden','true');head.innerHTML='<span>PROYECTO</span><span>DISCIPLINA</span><span>DESCRIPCIÓN</span>';grid.before(head);
const views=document.createElement('div');views.className='px-views';views.setAttribute('role','group');views.setAttribute('aria-label','Vista del archivo');views.innerHTML='<button type="button" data-view="list" aria-pressed="false">LISTA</button><button type="button" data-view="grid" aria-pressed="true">GRID</button>';document.body.append(views);
function setView(view){root.dataset.view=matchMedia('(max-width:800px)').matches?'grid':view;views.querySelectorAll('button').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.view===root.dataset.view)));try{sessionStorage.setItem('archive-view',view)}catch{}}
views.addEventListener('click',e=>{const b=e.target.closest('button');if(b)setView(b.dataset.view)});
let saved='grid';try{saved=sessionStorage.getItem('archive-view')==='list'?'list':'grid'}catch{}setView(saved);matchMedia('(max-width:800px)').addEventListener('change',()=>{let view='grid';try{view=sessionStorage.getItem('archive-view')||'grid'}catch{}setView(view)});
});
