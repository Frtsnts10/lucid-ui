const fs=require('fs');
const css=fs.readFileSync(__dirname+'/../styles.css','utf8');
const page=(`<!doctype html><html lang="id"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Lucid UI</title><style>${css}
*{box-sizing:border-box}html,body{overflow-x:clip}.bento>*{min-width:0}.cmd>span{min-width:0;overflow-wrap:anywhere;text-align:left}html{scroll-behavior:smooth}body{margin:0;background:var(--lucid-bg);color:var(--lucid-text);font:15px/1.5 system-ui,sans-serif;overflow-x:hidden}
.bg{position:absolute;inset:0;overflow:hidden;z-index:-1}.blob{position:absolute;border-radius:50%;filter:blur(50px);opacity:.55;width:380px;height:380px}
main{max-width:1040px;margin:auto;padding:16px;position:relative;isolation:isolate}
nav{position:sticky;top:12px;z-index:30;display:flex;align-items:center;justify-content:space-between;gap:8px;padding:8px 8px 8px 20px;border-radius:99px}
nav b{font-size:17px}nav a{color:inherit;text-decoration:none;margin:0 10px;font-size:14px}
.hero{text-align:center;padding:72px 0 48px}.hero h1{font-size:clamp(38px,8vw,76px);line-height:1.02;letter-spacing:-.04em;margin:16px 0}
.hero p{color:var(--lucid-muted);max-width:480px;margin:0 auto 24px}
.row{display:flex;gap:10px;flex-wrap:wrap;justify-content:center;align-items:center}
.cmd{border-radius:99px;padding:4px 4px 4px 20px;display:inline-flex;gap:12px;align-items:center;margin-top:20px;font:13px ui-monospace,monospace;max-width:100%}
.cmd .lu-button{flex:none;white-space:nowrap;min-height:36px;padding:0 14px}
h2{font-size:28px;letter-spacing:-.02em;margin:48px 0 16px}
.bento{display:grid;grid-template-columns:repeat(auto-fit,minmax(280px,1fr));gap:16px}.bento .lu-card{display:flex;flex-direction:column;gap:14px;justify-content:center}
small{color:var(--lucid-muted)}.sw{width:44px;height:44px;border-radius:50%;border:0;cursor:pointer}
pre{overflow:auto;margin:0;font-size:12.5px}footer{text-align:center;color:var(--lucid-muted);padding:48px 0 16px;font-size:13px}
html[lang=id] [lang=en],html[lang=en] [lang=id]{display:none}
.langs{display:flex;margin-left:auto;padding:3px;border-radius:99px;background:rgb(128 128 128/.14)}
.langs button{min-width:40px;min-height:38px;border:0;border-radius:99px;background:none;color:inherit;font:600 12px system-ui;cursor:pointer}
.langs button[aria-pressed=true]{background:var(--lucid-accent);color:var(--lucid-on-accent)}
.cmd>span{white-space:nowrap;overflow-x:auto}
html[data-theme=dark] .blob{opacity:.2}@media(prefers-color-scheme:dark){html:not([data-theme=light]) .blob{opacity:.2}}
@media(max-width:340px){.cmd{font-size:11px!important}}
@media(max-width:600px){.cmd{font-size:12px;gap:8px;padding-left:14px}.cmd .lu-button{padding:0 12px}nav .links{display:none}}
footer a{color:inherit}</style><body><main>
<div class="bg" aria-hidden="true">
<div class="blob" style="background:#c3c8d4;top:40px;left:-120px"></div><div class="blob" style="background:#ffd2c2;top:220px;right:-140px"></div><div class="blob" style="background:#cfd6ff;top:820px;left:-100px"></div></div>
<nav class="lu-glass"><b>Lucid UI</b><span class="links"><a href="#komponen"><span lang="id">Komponen</span><span lang="en">Components</span></a><a href="#tema"><span lang="id">Tema</span><span lang="en">Theme</span></a><a href="#pasang"><span lang="id">Pasang</span><span lang="en">Install</span></a><a href="changelog.html">Changelog</a><a class="" style="text-decoration:none" href="https://github.com/Frtsnts10/lucid-ui" target="_blank" rel="noopener">GitHub</a></span>
<span class="langs" role="group" aria-label="Language"><button data-l="id" onclick="setLang('id')">ID</button><button data-l="en" onclick="setLang('en')">EN</button></span>
<button class="lu-glass lu-button" onclick="const d=document.documentElement.dataset;d.theme=(d.theme||(matchMedia('(prefers-color-scheme: dark)').matches?'dark':'light'))=='dark'?'light':'dark'">◐ Mode</button></nav>
<section class="hero"><span class="lu-glass lu-chip">v0.1 · Next.js</span><h1><span lang="id">Jernih di mata,<br>ringan di kode.</span><span lang="en">Clear to the eye,<br>light in code.</span></h1><p><span lang="id">Komponen glass untuk app kamu sendiri. Satu package, light dan dark, tanpa library tambahan.</span><span lang="en">Glass components for your own apps. One package, light and dark, no extra libraries.</span></p>
<div class="row"><a href="#pasang" class="lu-glass lu-button lu-primary" style="text-decoration:none"><span lang="id">Mulai pakai</span><span lang="en">Get started</span></a><a href="#komponen" class="lu-glass lu-button" style="text-decoration:none"><span lang="id">Lihat komponen</span><span lang="en">See components</span></a><a class="lu-glass lu-button" style="text-decoration:none" href="https://github.com/Frtsnts10/lucid-ui" target="_blank" rel="noopener">GitHub ↗</a></div>
<div class="lu-glass cmd"><span>npm i github:Frtsnts10/lucid-ui</span><button class="lu-glass lu-button" onclick="navigator.clipboard.writeText('npm install github:Frtsnts10/lucid-ui');this.textContent='✓'"><span lang="id">Salin</span><span lang="en">Copy</span></button></div></section>
<h2 id="komponen"><span lang="id">Coba langsung</span><span lang="en">Try it live</span></h2><div class="bento">
<div class="lu-glass lu-card"><small>Button</small><div class="row"><button class="lu-glass lu-button">Cancel</button><button class="lu-glass lu-button lu-primary">Publish</button><button class="lu-glass lu-button" disabled><span class="lu-spinner"></span>Saving</button></div></div>
<div class="lu-glass lu-card"><small>Toggle</small><label class="lu-toggle"><span>Wi-Fi</span><input type="checkbox" role="switch" checked><i></i></label><label class="lu-toggle"><span><span lang="id">Notifikasi</span><span lang="en">Notifications</span></span><input type="checkbox" role="switch"><i></i></label></div>
<div class="lu-glass lu-card"><small>Input</small><label class="lu-glass lu-field"><span>Email</span><input value="hi@lucid.app"></label></div>
<div class="lu-glass lu-card"><small>Progress</small><b><span lang="id">Cloud space · 168 dari 200 GB</span><span lang="en">Cloud space · 168 of 200 GB</span></b><div class="lu-progress"><i style="transform:scaleX(.84)"></i></div></div>
<div class="lu-glass lu-card"><small>Chip</small><div class="row"><span class="lu-glass lu-chip">Swift <button aria-label="Hapus Swift" onclick="this.parentNode.remove()">×</button></span><span class="lu-glass lu-chip">Glass <button aria-label="Hapus Glass" onclick="this.parentNode.remove()">×</button></span></div></div>
<div class="lu-glass lu-card"><small>Modal</small><button class="lu-glass lu-button" onclick="m.showModal()"><span lang="id">Buka modal</span><span lang="en">Open modal</span></button></div></div>
<h2 id="tema"><span lang="id">Satu warna, ganti semua</span><span lang="en">One color changes everything</span></h2><div class="lu-glass lu-card"><small><span lang="id">Klik untuk mencoba aksen</span><span lang="en">Click to try an accent</span></small><div class="row" style="justify-content:flex-start;margin-top:12px">
${[['Basic','',''],['Peach','#ffae93','#ffcf8a'],['Sky','#7cc8ff','#8fe3f5'],['Lilac','#bba7ff','#e0b0ff']].map(([n,a,b])=>`<button class="sw" aria-label="${n}" style="background:${a?`linear-gradient(135deg,${a},${b})`:'#777b88'}" onclick="for(const[k,v]of[['accent','${a}'],['accent-2','${b}'],['on-accent','${a&&'#14162a'}']])document.documentElement.style.setProperty('--lucid-'+k,v)"></button>`).join('')}</div></div>
<h2 id="pasang"><span lang="id">Pasang dalam 3 langkah</span><span lang="en">Install in 3 steps</span></h2><div class="bento">
${[['1 · Install','npm install github:Frtsnts10/lucid-ui'],['2 · Import style','import "lucid-ui/styles.css";'],['<span lang="id">3 · Pakai</span><span lang="en">3 · Use it</span>','import { Button } from "lucid-ui";\n\n<Button variant="primary">\n  Publish\n</Button>']].map(([t,c])=>`<div class="lu-glass lu-card"><small>${t}</small><pre>${c.replace(/</g,'&lt;')}</pre></div>`).join('')}</div>
<p class="row"><a class="lu-glass lu-button lu-primary" style="text-decoration:none" href="https://github.com/Frtsnts10/lucid-ui" target="_blank" rel="noopener"><span lang="id">Buka repo GitHub ↗</span><span lang="en">Open GitHub repo ↗</span></a><a class="lu-glass lu-button" style="text-decoration:none" href="https://github.com/Frtsnts10/lucid-ui/archive/refs/heads/master.zip" target="_blank" rel="noopener">Download ZIP</a><a class="lu-glass lu-button" style="text-decoration:none" href="https://github.com/Frtsnts10/lucid-ui#readme" target="_blank" rel="noopener">README</a></p>
<footer><span lang="id">Lucid UI · <a href="changelog.html">Changelog</a></span><span lang="en">Lucid UI · <a href="changelog.html">Changelog</a></span></footer>
<dialog id="m" class="lu-glass lu-modal" aria-labelledby="mt"><div><h2 id="mt" style="margin-top:0">Publish?</h2><p><span lang="id">Perubahan langsung terlihat.</span><span lang="en">Changes go live right away.</span></p><form method="dialog" class="row"><button class="lu-glass lu-button"><span lang="id">Batal</span><span lang="en">Cancel</span></button><button class="lu-glass lu-button lu-primary">Publish</button></form></div></dialog>
</main><script>
function setLang(l){document.documentElement.lang=l;
for(const b of document.querySelectorAll('[data-l]'))b.setAttribute('aria-pressed',b.dataset.l==l);
for(const x of ['Swift','Glass'])document.querySelector('.lu-chip button[aria-label$='+x+']')?.setAttribute('aria-label',(l=='id'?'Hapus ':'Remove ')+x);
try{localStorage.lang=l}catch{}}
let saved;try{saved=localStorage.lang}catch{}
setLang(saved=='en'?'en':'id')
</script></body></html>`);

const t=(id,en)=>'<span lang="id">'+id+'</span><span lang="en">'+en+'</span>';
const items=[
 ['Button, Card, Input, Toggle, Tabs, Modal, Menu, Chip, Progress','Button, Card, Input, Toggle, Tabs, Modal, Menu, Chip, Progress'],
 ['Glass blur di komponen, bisa dimatikan per project','Glass blur on components, can be turned off per project'],
 ['Light dan dark mengikuti setting perangkat','Light and dark follow the device setting'],
 ['Warna aksen bisa diganti lewat variabel CSS','Accent color is set with CSS variables'],
 ['Animasi dikurangi kalau perangkat memintanya','Motion is reduced when the device asks for it'],
 ['Pasang lewat command atau ZIP','Install by command or ZIP']];
const log='<section style="max-width:640px;margin:48px auto 0"><h1>Changelog</h1><div class="lu-glass lu-card"><h2 style="margin-top:0">0.1.0</h2><small>2026-12-26 · '+t('Rilis pertama','First release')+'</small><ul>'+items.map(([a,b])=>'<li>'+t(a,b)+'</li>').join('')+'</ul></div></section>';
fs.writeFileSync(__dirname+'/index.html',page);
fs.writeFileSync(__dirname+'/changelog.html',page
 .replace(/<section class="hero">[\s\S]*(?=<footer>)/,()=>log)
 .replace(/<dialog[\s\S]*?<\/dialog>/,'')
 .replace(/href="#(komponen|tema|pasang)"/g,'href="index.html#$1"')
 .replace('<b>Lucid UI</b>','<b><a href="index.html" style="margin:0">Lucid UI</a></b>')
 .replace('<title>Lucid UI</title>','<title>Changelog · Lucid UI</title>'));
