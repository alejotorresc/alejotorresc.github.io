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

 // A shared curtain connects native page loads without exposing DOM setup.
 const style=document.createElement('style');
 style.textContent="\nhtml{background:#080808}\nhtml.page-transition:before{content:\"\";position:fixed;inset:0;z-index:2147483646;background:#080808;pointer-events:none;transform:translateY(-100%);transition:transform 600ms cubic-bezier(.76,0,.24,1)}\nhtml.page-transition:after{content:\"alejandro.\";position:fixed;inset:0;z-index:2147483647;display:grid;place-items:center;font:400 32px/1.1 \"IBM Plex Sans\",sans-serif;letter-spacing:-.03em;color:#f2f2f2;pointer-events:none;opacity:0;transition:opacity 180ms ease}\nhtml.page-entering:before,html.page-leaving:before{transform:translateY(0)}\nhtml.page-entering:after,html.page-leaving:after{opacity:1}\nhtml.page-entering body{opacity:0}\nhtml.page-revealing body{transition:opacity 450ms ease 120ms;opacity:1}\nhtml.page-leaving:before{transition-duration:280ms}\n@media(max-width:600px){html.page-transition:after{font-size:28px}}\n@media(prefers-reduced-motion:reduce){html.page-transition:before,html.page-transition:after{display:none}html.page-entering body,html.page-revealing body{opacity:1;transition:none}}\n";
 document.head.append(style);
 const html=document.documentElement,started=performance.now();
 let leaving=false,entered=false,departureTimer=0,revealTimer=0;
 if(!reduced.matches)html.classList.add('page-transition','page-entering');
 function reveal(){
  if(entered)return;
  entered=true;
  html.classList.add('page-revealing');
  html.classList.remove('page-entering');
  revealTimer=setTimeout(()=>html.classList.remove('page-revealing','page-transition'),650);
 }
 // Fail open even if an optional resource never resolves.
 const fallback=setTimeout(reveal,1800);
 const ready=async()=>{
  await Promise.race([document.fonts?.ready||Promise.resolve(),new Promise(resolve=>setTimeout(resolve,450))]);
  const wait=reduced.matches?0:Math.max(0,220-(performance.now()-started));
  setTimeout(()=>requestAnimationFrame(()=>requestAnimationFrame(()=>{clearTimeout(fallback);reveal();})),wait);
 };
 if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',ready,{once:true});else ready();

 document.addEventListener('click',event=>{
  const link=event.target.closest('a[href]');
  if(!link||event.defaultPrevented||event.button!==0||event.metaKey||event.ctrlKey||event.shiftKey||event.altKey||link.target||link.hasAttribute('download')||reduced.matches)return;
  const url=new URL(link.href,location.href);
  if(url.origin!==location.origin||url.pathname===location.pathname||!/^\/(?:es(?:\/|$))?(?:about\/?|proyectos\/?|style-guide\/?)?$/.test(url.pathname))return;
  event.preventDefault();if(leaving)return;leaving=true;
  clearTimeout(revealTimer);
  html.classList.remove('page-revealing');
  html.classList.add('page-transition');
  // Commit the offscreen state before bringing the curtain down.
  void html.offsetHeight;
  html.classList.add('page-leaving');
  departureTimer=setTimeout(()=>location.assign(url.href),300);
 });
 addEventListener('pageshow',event=>{
  leaving=false;
  if(event.persisted){
   clearTimeout(departureTimer);clearTimeout(fallback);
   html.classList.remove('page-leaving','page-entering');
   entered=false;reveal();
  }
 });
 reduced.addEventListener('change',()=>{
  if(reduced.matches){clearTimeout(fallback);reveal();html.classList.remove('page-entering','page-revealing');}
 });
})();
