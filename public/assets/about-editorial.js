(() => {
 const init=()=>{
  const root=document.querySelector('.ae');if(!root)return;
  const reduced=matchMedia('(prefers-reduced-motion:reduce)');
  const observer=new IntersectionObserver(entries=>entries.forEach(entry=>{
   if(!entry.isIntersecting)return;
   if(!reduced.matches)entry.target.animate([{opacity:.25,transform:'translateY(12px)'},{opacity:1,transform:'none'}],{duration:450,easing:'cubic-bezier(.22,.68,0,1)'});
   observer.unobserve(entry.target);
  }),{threshold:.12});
  root.querySelectorAll('[data-reveal]').forEach(el=>observer.observe(el));
  root.querySelectorAll('.ae-detail').forEach(detail=>{
   const state=detail.querySelector(':scope > summary .ae-detail-state');
   detail.addEventListener('toggle',()=>{if(state)state.textContent=detail.open?'Cerrar':'Leer';});
  });
  const links=[...root.querySelectorAll('.ae-index a')];
  const sections=new IntersectionObserver(entries=>entries.forEach(entry=>{
   if(entry.isIntersecting)links.forEach(a=>{if(a.hash==='#'+entry.target.id)a.setAttribute('aria-current','location');else a.removeAttribute('aria-current');});
  }),{rootMargin:'-10% 0px -55% 0px',threshold:0});
  links.forEach(a=>{const target=root.querySelector(a.hash);if(target)sections.observe(target);});
  reduced.addEventListener('change',()=>{if(reduced.matches)root.getAnimations({subtree:true}).forEach(a=>a.finish());});
 };
 if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',init,{once:true});else init();
})();
