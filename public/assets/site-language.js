import { english } from './translation-core.js';
window.portfolioText = text => document.documentElement.lang==='en'?english(text):text;
const init=()=>{
 const lang=document.documentElement.lang==='es'?'es':'en';
 try{localStorage.setItem('portfolio-language',lang);}catch{}
 const base=location.pathname.replace(/^\/es(?=\/|$)/,'')||'/';
 const route=base.endsWith('/')?base:base+'/';
 const languageMenu=()=>{
  const group=document.createElement('div');group.className='site-language';group.setAttribute('role','group');group.setAttribute('aria-label',lang==='en'?'Language':'Idioma');
  for(const code of ['en','es']){
   const a=document.createElement('a');a.href=(code==='es'?'/es':'')+route+location.hash;a.hreflang=code;a.lang=code;a.textContent=code.toUpperCase();a.setAttribute('aria-label',code==='en'?'English':'Español');
   if(code===lang)a.setAttribute('aria-current','true');
   a.addEventListener('click',event=>{a.href=(code==='es'?'/es':'')+route+location.hash;if(code===lang){event.preventDefault();event.stopPropagation();return;}try{localStorage.setItem('portfolio-language',code);}catch{}});
   group.append(a);
  }
  return group;
 };
 document.querySelectorAll('.hp-expand-links,.mobile-menu-header,.pt-nav-panel').forEach(menu=>menu.append(languageMenu()));
 const localLink=el=>{
  if(el.tagName!=='A'||el.closest('.site-language'))return;
  const href=el.getAttribute('href');if(!href||href.startsWith('#'))return;
  const url=new URL(href,location.href);
  if(url.origin!==location.origin)return;
  const path=url.pathname.replace(/^\/es(?=\/|$)/,'')||'/';
  if(!['/','/about','/about/','/proyectos','/proyectos/','/style-guide','/style-guide/'].includes(path))return;
  const next=(lang==='es'?'/es':'')+(path.endsWith('/')?path:path+'/')+url.search+url.hash;
  if(href!==next)el.setAttribute('href',next);
 };
 const attrs=['aria-label','title','placeholder','alt'];
 const visit=node=>{
  if(node.nodeType===3){if(lang==='en'&&node.parentElement&&!node.parentElement.closest('script,style,.site-language')){const value=english(node.data);if(value!==node.data)node.data=value;}return;}
  if(node.nodeType!==1)return;
  if(node.matches('script,style,.site-language'))return;
  localLink(node);
  if(lang==='en')for(const attr of attrs){if(node.hasAttribute(attr)){const before=node.getAttribute(attr),after=english(before);if(before!==after)node.setAttribute(attr,after);}}
  [...node.childNodes].forEach(visit);
 };
 visit(document.body);
 const observer=new MutationObserver(records=>{
  observer.disconnect();
  for(const record of records){if(record.type==='childList')record.addedNodes.forEach(visit);else visit(record.target);}
  observe();
 });
 const observe=()=>observer.observe(document.body,{subtree:true,childList:true,characterData:true,attributes:true,attributeFilter:[...attrs,'href']});observe();
};
if(document.readyState!=='complete')document.addEventListener('DOMContentLoaded',init);else init();
