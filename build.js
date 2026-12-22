const fs=require('fs');
const d=JSON.parse(fs.readFileSync('apps.json','utf8'));
const site=(d.site||'').replace(/\/$/,'');
const out='_site';
const skip=['_site','.git','.github','node_modules','build.js','README.md'];
const e=s=>String(s??'').replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const abs=p=>/^https?:/.test(p)?p:site+'/'+p.replace(/^\//,'');
fs.rmSync(out,{recursive:true,force:true});
fs.mkdirSync(out);
for(const f of fs.readdirSync('.'))if(!skip.includes(f))fs.cpSync(f,out+'/'+f,{recursive:true});
const ix=out+'/index.html';
fs.writeFileSync(ix,fs.readFileSync(ix,'utf8').split('__SITE__').join(site));
for(const a of d.apps){
  const img=abs(a.share||a.screenshots[0]||a.icon);
  const go='../../#/app/'+a.id;
  fs.mkdirSync(`${out}/game/${a.id}`,{recursive:true});
  fs.writeFileSync(`${out}/game/${a.id}/index.html`,
`<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>${e(a.name)} – PRO9X</title><meta name="description" content="${e(a.tagline)}"><meta property="og:type" content="website"><meta property="og:site_name" content="PRO9X"><meta property="og:title" content="${e(a.name)}"><meta property="og:description" content="${e(a.tagline)}"><meta property="og:image" content="${e(img)}"><meta property="og:url" content="${site}/game/${a.id}/"><meta name="twitter:card" content="summary_large_image"><meta http-equiv="refresh" content="0;url=${go}"></head><body><script>location.replace("${go}")</script><a href="${go}">${e(a.name)}</a></body></html>`);
}
fs.writeFileSync(out+'/sitemap.xml','<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"><url><loc>'+site+'/</loc></url>'+d.apps.map(a=>`<url><loc>${site}/game/${a.id}/</loc></url>`).join('')+'</urlset>');
fs.writeFileSync(out+'/robots.txt','User-agent: *\nAllow: /\nSitemap: '+site+'/sitemap.xml\n');
console.log('Built',d.apps.length,'games');
