(() => {
 const reduced=matchMedia('(prefers-reduced-motion:reduce)');let cancelCurrent=()=>{};
 const selector='.hp-logo,.ae-index a,.ae-footer a,.pt-index a,.pt-nav-link,.pt-text-link,.gx-link,.pt-dropdown a,.case-index a,.kx-filter[href="#contenido"]';
 document.addEventListener('click',event=>{
  const link=event.target.closest(selector);
  if(!link||event.button!==0||event.metaKey||event.ctrlKey||event.shiftKey||event.altKey||link.hasAttribute('download'))return;
  const url=new URL(link.href,location.href);
  if(url.origin!==location.origin||url.pathname!==location.pathname||!url.hash)return;
  const target=document.getElementById(decodeURIComponent(url.hash.slice(1)));
  if(!target||target.matches('.ed-modal,.ed-component'))return;
  event.preventDefault();event.stopImmediatePropagation();cancelCurrent();
  document.querySelectorAll('details.pt-nav[open],details.pt-dropdown[open]').forEach(el=>el.open=false);
  const container=target.closest('.case-page'),scroller=container||document.scrollingElement;
  const originalBehavior=scroller.style.scrollBehavior;scroller.style.scrollBehavior='auto';
  let frame=0,finished=false;
  const stop=()=>{if(finished)return;finished=true;cancelAnimationFrame(frame);scroller.style.scrollBehavior=originalBehavior;for(const name of ['wheel','touchstart','pointerdown','keydown'])window.removeEventListener(name,interrupt,true);};
  const interrupt=event=>{if(event.type!=='keydown'||['ArrowUp','ArrowDown','PageUp','PageDown','Home','End','Escape','Tab',' '].includes(event.key))stop();};
  cancelCurrent=stop;
  for(const name of ['wheel','touchstart','pointerdown','keydown'])window.addEventListener(name,interrupt,{capture:true,passive:true});
  if(!container){history.pushState(null,'',url.hash);dispatchEvent(new Event('hashchange'));}
  requestAnimationFrame(()=>{
   if(finished)return;
   const start=scroller.scrollTop, offset=container?(innerWidth<=800?container.querySelector('.case-side').getBoundingClientRect().height+20:24):(document.querySelector('.pt-nav')?88:32);
   const top=target.getBoundingClientRect().top-(container?container.getBoundingClientRect().top:0)+start-offset;
   const end=Math.max(0,Math.min(top,scroller.scrollHeight-scroller.clientHeight)),distance=end-start;
   const duration=reduced.matches?0:Math.min(1050,Math.max(600,Math.abs(distance)*.18+500));let started;
   const complete=()=>{stop();const temporary=!target.hasAttribute('tabindex');if(temporary)target.tabIndex=-1;target.focus({preventScroll:true});if(temporary)target.addEventListener('blur',()=>target.removeAttribute('tabindex'),{once:true});};
   const step=time=>{if(finished)return;if(started===undefined)started=time;const progress=duration?Math.min((time-started)/duration,1):1;const eased=progress<.5?4*progress**3:1-(-2*progress+2)**3/2;scroller.scrollTop=start+distance*eased;if(progress<1)frame=requestAnimationFrame(step);else complete();};
   frame=requestAnimationFrame(step);
  });
 },true);

 // Cross-document fades use native navigation and never intercept modified clicks.
 let leaving=false;
 document.addEventListener('click',event=>{
  const link=event.target.closest('a[href]');
  if(!link||event.defaultPrevented||event.button!==0||event.metaKey||event.ctrlKey||event.shiftKey||event.altKey||link.target||link.hasAttribute('download')||reduced.matches)return;
  const url=new URL(link.href,location.href);
  if(url.origin!==location.origin||url.pathname===location.pathname||!/^\/(?:es\/)?(?:about\/|proyectos\/|style-guide\/)?$/.test(url.pathname))return;
  event.preventDefault();if(leaving)return;leaving=true;
  const fade=document.body.animate([{opacity:1},{opacity:0}],{duration:180,easing:'ease-out',fill:'forwards'});
  fade.finished.then(()=>location.assign(url.href),()=>location.assign(url.href));
 });
 addEventListener('pageshow',()=>{leaving=false;document.body.getAnimations().forEach(a=>a.cancel());if(!reduced.matches)document.body.animate([{opacity:0},{opacity:1}],{duration:400,easing:'cubic-bezier(.22,.68,0,1)'});});
})();
