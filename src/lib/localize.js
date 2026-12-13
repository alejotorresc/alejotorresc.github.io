import { english } from '../../public/assets/translation-core.js';
const decode=s=>s.replace(/&amp;/g,'&').replace(/&quot;/g,'"').replace(/&#39;|&apos;/g,"'").replace(/&nbsp;/g,' ').replace(/&#(\d+);/g,(_,n)=>String.fromCodePoint(Number(n)));
const encode=s=>s.replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/"/g,'&quot;');
export function localize(markup,lang='en') {
 return markup.replace(/(<script\b[^>]*>[\s\S]*?<\/script>|<style\b[^>]*>[\s\S]*?<\/style>|<!--[\s\S]*?-->)|(<[^>]+>)|([^<]+)/gi,(_whole,skip,tag,text)=>{
  if(skip)return skip;
  if(tag)return tag.replace(/\b(aria-label|title|placeholder|alt|content)="([^"]*)"/g,(m,key,value)=>lang==='en'?`${key}="${encode(english(decode(value)))}"`:m).replace(/href="(\/(?:about\/?|proyectos\/?|style-guide\/?|)(?:#[^"]*)?)"/g,(m,path)=>lang==='es'?`href="/es${path==='/'?'/':path}"`:m);
  return lang==='en'?encode(english(decode(text))):text;
 });
}
