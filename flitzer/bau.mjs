import fs from 'fs';import path from 'path';import {createHash} from 'crypto';import {fileURLToPath} from 'url';
const W=path.dirname(fileURLToPath(import.meta.url)),l=f=>fs.readFileSync(path.join(W,'src',f),'utf8'),b=f=>fs.readFileSync(path.join(W,'src',f)).toString('base64');
const mp3=o=>Object.fromEntries(fs.readdirSync(path.join(W,'src',o)).filter(f=>f.endsWith('.mp3')).map(f=>[f.slice(0,-4),b(o+'/'+f)]));
/* stimme/saetze.json ordnet jedem Satz im Spiel seine Aufnahme zu */
const stimmen=Object.fromEntries(Object.entries(JSON.parse(l('stimme/saetze.json'))).map(([s,f])=>[s,b('stimme/'+f+'.mp3')]));
const stil=`@font-face{font-family:Fredoka;font-weight:600;font-display:block;src:url(data:font/woff2;base64,${b('fredoka.woff2')}) format("woff2")}\n`+l('stil.css');
const spiel=[`const TOENE=${JSON.stringify(mp3('toene'))},MUSIK=${JSON.stringify(mp3('musik'))},STIMMEN=${JSON.stringify(stimmen)};`,...['fahrzeuge.js','neue.js','fahrt.js','ton.js','app.js'].map(l)].join('\n');
fs.mkdirSync(path.join(W,'dist'),{recursive:true});
const h=l('index.html').replace('/*STIL*/',()=>stil).replace('/*SPIEL*/',()=>spiel);
fs.writeFileSync(path.join(W,'dist/liams-flitzer.html'),h);console.log('dist/liams-flitzer.html',(h.length/1024|0)+' KB');

/* Web-App fürs Handy: eigener Unterordner auf GitHub Pages (docs/flitzer), wenn das Spiel im Repository liegt */
const web=path.join(W,'..','docs','flitzer');
if(fs.existsSync(path.join(W,'..','docs'))){
fs.mkdirSync(web,{recursive:true});
const kopf=`<meta http-equiv="Content-Security-Policy" content="default-src 'none'; script-src 'unsafe-inline'; style-src 'unsafe-inline'; img-src 'self' data: blob:; font-src data:; media-src data:; connect-src 'none'; worker-src 'self'; manifest-src 'self'; form-action 'none'; base-uri 'none'"><meta name="robots" content="noindex,nofollow"><meta name="referrer" content="no-referrer"><meta name="theme-color" content="#bde7d6"><meta name="mobile-web-app-capable" content="yes"><meta name="apple-mobile-web-app-capable" content="yes"><meta name="apple-mobile-web-app-title" content="Flitzer"><meta name="apple-mobile-web-app-status-bar-style" content="black"><link rel="manifest" href="manifest.webmanifest"><link rel="icon" href="symbol-192.png"><link rel="apple-touch-icon" href="symbol-180.png">`;
const seite=h.replace('<meta charset="utf-8">','<meta charset="utf-8">'+kopf).replace('</body>',()=>`<script>if('serviceWorker' in navigator)navigator.serviceWorker.register('sw.js').catch(()=>{});</script></body>`);
const manifest=JSON.stringify({name:'Liams Flitzer',short_name:'Flitzer',lang:'de',id:'./',start_url:'./',scope:'./',display:'fullscreen',orientation:'any',display_override:['fullscreen','standalone'],background_color:'#bde7d6',theme_color:'#bde7d6',icons:[192,512].map(n=>({src:`symbol-${n}.png`,sizes:`${n}x${n}`,type:'image/png',purpose:'any'}))},null,1);
const version=createHash('sha256').update(seite+manifest).digest('hex').slice(0,12);
fs.writeFileSync(path.join(web,'index.html'),seite);fs.writeFileSync(path.join(web,'manifest.webmanifest'),manifest);
fs.copyFileSync(path.join(W,'src/OFL-Fredoka.txt'),path.join(web,'OFL-Fredoka.txt'));
fs.writeFileSync(path.join(web,'sw.js'),`/* Legt das Spiel auf dem Gerät ab, damit es ohne Internet startet. Eine neue Fassung gilt ab dem nächsten Öffnen. */
const LAGER='flitzer-${version}',DATEIEN=['./','manifest.webmanifest','symbol-180.png','symbol-192.png','symbol-512.png'];
self.addEventListener('install',e=>e.waitUntil(caches.open(LAGER).then(c=>c.addAll(DATEIEN.map(d=>new Request(d,{cache:'reload'})))).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(n=>n.startsWith('flitzer-')&&n!==LAGER).map(n=>caches.delete(n)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{if(e.request.method!=='GET')return;e.respondWith(caches.open(LAGER).then(async c=>(e.request.mode==='navigate'?await c.match('./'):await c.match(e.request,{ignoreSearch:true}))||fetch(e.request)));});
`);console.log('docs/flitzer',version);}
