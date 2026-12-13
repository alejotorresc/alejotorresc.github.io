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

 // Prepare before first paint; reveal after DOM enhancements and font readiness.
 // The timeout keeps content available if an asset or event fails.
 const style=document.createElement('style');
 style.textContent='html{background:#080808}html.page-entering body{opacity:0}html.page-ready body{transition:opacity 240ms cubic-bezier(.22,.68,0,1)}@media(prefers-reduced-motion:reduce){html.page-entering body{opacity:1}html.page-ready body{transition:none}}';
 document.head.append(style);
 const html=document.documentElement;
 let leaving=false,exitAnimation=null,entered=false;
 if(!reduced.matches)html.classList.add('page-entering');
 function reveal(){
  if(entered)return;
  entered=true;
  html.classList.add('page-ready');
  html.classList.remove('page-entering');
  setTimeout(()=>html.classList.remove('page-ready'),280);
 }
 const fallback=setTimeout(reveal,1500);
 const ready=async()=>{
  await Promise.race([document.fonts?.ready||Promise.resolve(),new Promise(resolve=>setTimeout(resolve,350))]);
  requestAnimationFrame(()=>requestAnimationFrame(()=>{clearTimeout(fallback);reveal();}));
 };
 if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',ready,{once:true});else ready();

 // Keep native navigation and modified clicks; only fade local page changes.
 document.addEventListener('click',event=>{
  const link=event.target.closest('a[href]');
  if(!link||event.defaultPrevented||event.button!==0||event.metaKey||event.ctrlKey||event.shiftKey||event.altKey||link.target||link.hasAttribute('download')||reduced.matches)return;
  const url=new URL(link.href,location.href);
  if(url.origin!==location.origin||url.pathname===location.pathname||!/^\/(?:es(?:\/|$))?(?:about\/?|proyectos\/?|style-guide\/?)?$/.test(url.pathname))return;
  event.preventDefault();if(leaving)return;leaving=true;
  let navigated=false;
  const navigate=()=>{if(navigated)return;navigated=true;location.assign(url.href);};
  setTimeout(navigate,240);
  exitAnimation=document.body.animate([{opacity:1},{opacity:0}],{duration:160,easing:'ease-in',fill:'forwards'});
  exitAnimation.finished.then(navigate,navigate);
 });
 addEventListener('pageshow',event=>{
  leaving=false;
  if(event.persisted){exitAnimation?.cancel();exitAnimation=null;clearTimeout(fallback);reveal();}
 });
 reduced.addEventListener('change',()=>{if(reduced.matches){clearTimeout(fallback);reveal();}});
})();
