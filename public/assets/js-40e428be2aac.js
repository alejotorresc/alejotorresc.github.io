document.addEventListener('DOMContentLoaded', () => {
  const menu = document.createElement('div');
  menu.className='mobile-site-menu'; menu.tabIndex=-1; menu.hidden=true;
  menu.setAttribute('role','dialog'); menu.setAttribute('aria-modal','true'); menu.setAttribute('aria-label','Menú principal');
  menu.innerHTML='<header class="mobile-menu-header"><span class="mobile-menu-brand">alejandro.</span></header><nav class="mobile-menu-links" aria-label="Navegación móvil"><a href="/">Inicio</a><a href="/proyectos/">Proyectos</a><a href="/about/">About</a></nav><div class="mobile-menu-note">ALEJANDRO TORRES / DIRECCIÓN CREATIVA</div><button class="mobile-menu-close" type="button" aria-label="Cerrar menú">CERRAR <span aria-hidden="true">×</span></button>';
  document.body.append(menu);
  const closeButton=menu.querySelector('.mobile-menu-close'), reduced=matchMedia('(prefers-reduced-motion:reduce)');
  let states=[], priorOverflow='', trigger=null, closing=false, animations=[], dock=null, dockHome=null, toggleVisibility='';
  const position=()=>{if(!trigger)return;const rect=trigger.getBoundingClientRect();closeButton.style.left=rect.left+'px';closeButton.style.top=rect.top+'px';closeButton.style.width=rect.width+'px';closeButton.style.height=rect.height+'px';};
  function close(){
    if(menu.hidden||closing)return; closing=true;
    animations.forEach(a=>a.cancel()); animations=[];
    const finish=()=>{menu.hidden=true;if(dock&&dockHome){dockHome.replaceWith(dock);dockHome=null;trigger.style.visibility=toggleVisibility;dock=null;}states.forEach(([el,inert])=>el.inert=inert);document.body.style.overflow=priorOverflow;trigger?.setAttribute('aria-expanded','false');trigger?.focus({preventScroll:true});closing=false;};
    if(reduced.matches)finish();else menu.animate([{opacity:1},{opacity:0}],{duration:220,easing:'ease-out'}).finished.then(finish,finish);
  }
  function open(button){
    if(!menu.hidden)return;
    trigger=button;dock=button.closest('.hp-dock');
    if(dock){dockHome=document.createComment('menu-dock-home');dock.before(dockHome);menu.append(dock);toggleVisibility=button.style.visibility;button.style.visibility='hidden';}
    priorOverflow=document.body.style.overflow;
    states=[...document.body.children].filter(el=>el!==menu&&!['STYLE','SCRIPT','LINK'].includes(el.tagName)).map(el=>[el,el.inert]);states.forEach(([el])=>el.inert=true);
    menu.hidden=false;menu.inert=false;position();document.body.style.overflow='hidden';button.setAttribute('aria-expanded','true');
    if(!reduced.matches){animations.push(menu.animate([{opacity:0},{opacity:1}],{duration:280,easing:'ease-out'}));menu.querySelectorAll('.mobile-menu-links>a,.mobile-menu-clock').forEach((el,i)=>animations.push(el.animate([{opacity:0,transform:'translateY(10px)'},{opacity:1,transform:'translateY(0)'}],{duration:380,delay:30*i,easing:'cubic-bezier(.22,.68,0,1)',fill:'backwards'})));}
    closeButton.focus({preventScroll:true});
  }
  document.addEventListener('click',e=>{const button=e.target.closest('.hp-expand-toggle');if(button&&matchMedia('(max-width:1366px), (pointer:coarse)').matches){e.preventDefault();e.stopImmediatePropagation();open(button);}},true);
  closeButton.addEventListener('click',close);
  menu.addEventListener('click',e=>{if(e.target.closest('a'))close();});
  document.addEventListener('keydown',e=>{if(menu.hidden)return;if(e.key==='Escape'){e.preventDefault();e.stopImmediatePropagation();close();}else if(e.key==='Tab'){e.preventDefault();e.stopImmediatePropagation();const items=[closeButton,...menu.querySelectorAll('a')].filter(el=>el.getClientRects().length&&!el.closest('[inert]')&&getComputedStyle(el).visibility!=='hidden'),index=items.indexOf(document.activeElement);items[(index+(e.shiftKey?-1:1)+items.length)%items.length].focus();}},true);
  window.addEventListener('resize',()=>{if(!menu.hidden)position();});
  matchMedia('(max-width:1366px), (pointer:coarse)').addEventListener('change',e=>{if(!e.matches)close();});
});
