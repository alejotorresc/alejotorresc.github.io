(() => {
 const init=()=>{
  const reduced=matchMedia('(prefers-reduced-motion:reduce)'), ease='cubic-bezier(.22,.68,0,1)';
  const animate=(el,frames,duration=300)=>{if(el&&!reduced.matches)el.animate(frames,{duration,easing:ease});};
  document.addEventListener('click',event=>{
   const control=event.target.closest('.px-views button,.px-filter-card,.px-reset');
   if(control)requestAnimationFrame(()=>animate(document.querySelector('.px-grid'),[{opacity:.45,transform:'translateY(5px)'},{opacity:1,transform:'translateY(0)'}],350));
  });
  const search=document.querySelector('.px-search');let searchTimer;
  search?.addEventListener('input',()=>{clearTimeout(searchTimer);searchTimer=setTimeout(()=>animate(document.querySelector('.px-grid'),[{opacity:.65},{opacity:1}],220),100);});
  const enhance=()=>{
   document.querySelectorAll('.case-viewer,.case-page,.px-filter-modal').forEach(dialog=>{
    if(dialog.dataset.motionBound)return;dialog.dataset.motionBound='true';
    new MutationObserver(records=>{if(records.some(r=>r.attributeName==='hidden')&&!dialog.hidden)animate(dialog,[{opacity:0,transform:'translateY(6px)'},{opacity:1,transform:'translateY(0)'}],320);}).observe(dialog,{attributes:true,attributeFilter:['hidden']});
   });
  };enhance();new MutationObserver(enhance).observe(document.body,{childList:true});
  document.querySelectorAll('details:not(.ae-detail)').forEach(detail=>detail.addEventListener('toggle',()=>{if(detail.open)animate(detail.querySelector(':scope > :not(summary)'),[{opacity:0,transform:'translateY(-4px)'},{opacity:1,transform:'translateY(0)'}],280);}));
  const clock=document.querySelector('.mobile-menu-clock time');if(clock)clock.setAttribute('aria-label','Hora en Ciudad de Guatemala');
  reduced.addEventListener('change',()=>{if(reduced.matches)document.getAnimations().filter(a=>a.effect?.getTiming().iterations!==Infinity).forEach(a=>a.finish());});
 };
 if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',init);else init();
})();
