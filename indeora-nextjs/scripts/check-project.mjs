import {readFile,readdir,access,stat} from 'node:fs/promises';
import assert from 'node:assert/strict';
const manifest=JSON.parse(await readFile('content/manifest.json','utf8'));
assert.equal(manifest.length,49);
const byRoute=new Map(manifest.map(p=>[p.route,p]));
const components=await Promise.all(['Header','Footer','FloatingContact'].map(n=>readFile(`components/${n}.jsx`,'utf8')));
const pages=new Map(await Promise.all(manifest.map(async p=>[p.route,await readFile(`content/pages/${p.key}.jsx`,'utf8')])));
const getIds=text=>new Set([...text.matchAll(/id=\{\s*"([^"]+)"\s*\}/g)].map(m=>m[1]).concat('page-top'));
let references=0;
for(const p of manifest){
 assert(p.title&&p.description,p.key);await access(p.key==='index'?'app/page.jsx':`app/${p.key}/page.jsx`);
 const text=pages.get(p.route),all=[text,...components].join('\n');assert.equal((text.match(/<h1(?:\s|>)/g)||[]).length,1,p.key);
 for(const m of all.matchAll(/(?:href|src)=\{\s*"([^"]+)"\s*\}/g)){
  const value=m[1];if(/^(https?:|mailto:|tel:|data:)/.test(value))continue;
  const url=new URL(value,'https://indeora.test'+p.route);const route=byRoute.get(url.pathname);
  if(route){if(url.hash)assert(getIds(pages.get(route.route)).has(decodeURIComponent(url.hash.slice(1))),`${p.key} ${value}`)}
  else {assert(!url.hash,`${p.key} ${value}`);await access('public'+url.pathname);assert((await stat('public'+url.pathname)).size>0,`${p.key} empty asset ${value}`)}
  references++;
 }
 for(const match of all.matchAll(/srcSet=\{\s*"([^"]+)"\s*\}/g)){for(const candidate of match[1].split(",")){const [file,width]=candidate.trim().split(/\s+/);assert(/^\d+w$/.test(width),candidate);assert((await stat("public"+file)).size>0,`empty responsive image ${file}`)}}
 const built=`.next/server/app/${p.key==='index'?'index':p.key}.html`;
 const rendered=await readFile(built,'utf8');assert(rendered.includes('<h1'),p.key);assert(rendered.includes('application/ld+json'),p.key);assert(rendered.includes('<title>'),p.key);
}
for(const name of await readdir('styles')){
 const css=await readFile('styles/'+name,'utf8');for(const m of css.matchAll(/url\(["']?([^"')]+)["']?\)/g)){if(!/^(https?:|data:)/.test(m[1]))await access('public/'+m[1].replace(/^\//,''));}
}
console.log(`PASS: ${manifest.length} Next routes, ${references} local links/assets, anchors, headings, SEO metadata, JSON-LD and prerendered HTML.`);
