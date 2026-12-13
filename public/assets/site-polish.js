(() => {
 const init=()=>{
  const reduced=matchMedia('(prefers-reduced-motion:reduce)');
  // Each view owns its transition; avoid animating the same dialog twice.
  const clock=document.querySelector('.mobile-menu-clock time');
  if(clock)clock.setAttribute('aria-label','Hora en Ciudad de Guatemala');
  reduced.addEventListener('change',()=>{if(reduced.matches)document.getAnimations().filter(a=>a.effect?.getTiming().iterations!==Infinity).forEach(a=>a.finish());});
 };
 if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',init,{once:true});else init();
})();
