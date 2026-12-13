import translations from './translations.js';
const escape = text => text.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
const pattern = new RegExp('(?<![\\p{L}])(?:'+Object.keys(translations).sort((a,b)=>b.length-a.length).map(escape).join('|')+')(?![\\p{L}])','gu');
export function english(text) {
  const normalized=text.replace(/\s+/g,' ').trim();
  if (translations[normalized]) return text.replace(normalized,translations[normalized]) === text ? translations[normalized] : text.replace(normalized,translations[normalized]);
  return text.replace(pattern,match=>translations[match]).replace(/(\d+) de (\d+)/g,'$1 of $2').replace(/\b01 PROJECTS\b/g,'01 PROJECT');
}
