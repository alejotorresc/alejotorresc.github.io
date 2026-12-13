(()=>{const reduced=matchMedia('(prefers-reduced-motion: reduce)'),items=[];
document.querySelectorAll('details.pt-dropdown,details.pt-nav,details.pt-accordion').forEach(d=>{
const s=d.querySelector('summary'),popup=!d.classList.contains('pt-accordion'),p=d.children[1];if(!s||!p)return;
let target=d.open,run=0,animation; const item={d,popup,close:()=>set(false)};items.push(item);
function set(open){if(target===open)return;const before=d.getBoundingClientRect().height,clip=getComputedStyle(p).clipPath,opacity=getComputedStyle(p).opacity;target=open;const token=++run;animation?.cancel();if(open&&popup)items.forEach(i=>{if(i!==item&&i.popup)i.close()});if(open)d.open=true;
s.setAttribute('aria-expanded',String(open));
if(reduced.matches){d.open=open;return}
const ease='cubic-bezier(.22,1,.36,1)',duration=open?160:100;
if(popup){animation=p.animate([{clipPath:clip==='none'?(open?'inset(0 0 100% 0)':'inset(0 0 0% 0)'):clip,opacity:open&&clip==='none'?0:opacity},{clipPath:open?'inset(0 0 0% 0)':'inset(0 0 100% 0)',opacity:open?1:0}],{duration,easing:ease,fill:'both'})}
else{const natural=d.getBoundingClientRect().height,st=getComputedStyle(d),closed=s.getBoundingClientRect().height+parseFloat(st.borderTopWidth)+parseFloat(st.borderBottomWidth);d.style.overflow='clip';d.style.overflowClipMargin='8px';animation=d.animate([{height:before+'px'},{height:(open?natural:closed)+'px'}],{duration,easing:ease,fill:'both'})}
animation.finished.then(()=>{if(token!==run)return;d.open=open;animation.cancel();d.style.overflow=''}).catch(()=>{});
}
s.setAttribute('aria-expanded',String(d.open));s.addEventListener('click',e=>{e.preventDefault();set(!target)});
d.addEventListener('keydown',e=>{if(e.key==='Escape'&&target){e.preventDefault();set(false);s.focus()}});
if(popup){document.addEventListener('pointerdown',e=>{if(target&&!d.contains(e.target))set(false)});d.addEventListener('focusout',e=>{if(target&&e.relatedTarget&&!d.contains(e.relatedTarget))set(false)});p.addEventListener('click',e=>{if(e.target.closest('a'))set(false)})}
reduced.addEventListener('change',()=>{if(reduced.matches){++run;animation?.cancel();d.open=target;d.style.overflow=''}});
});
const links=[...document.querySelectorAll('.pt-segment,.pt-segment-current')];function current(){const hash=location.hash||'#componentes';links.forEach(a=>{const active=a.getAttribute('href')===hash;if(active)a.setAttribute('aria-current','location');else a.removeAttribute('aria-current')})}current();addEventListener('hashchange',current);
})();