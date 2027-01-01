import fs from 'fs';import path from 'path';import {fileURLToPath} from 'url';import {createHash} from 'crypto';
const W=path.dirname(fileURLToPath(import.meta.url)),l=f=>fs.readFileSync(path.join(W,'src',f),'utf8'),b=f=>fs.readFileSync(path.join(W,'src',f)).toString('base64');
const mp3=o=>fs.existsSync(path.join(W,'src',o))?Object.fromEntries(fs.readdirSync(path.join(W,'src',o)).filter(f=>f.endsWith('.mp3')).map(f=>[f.slice(0,-4),b(o+'/'+f)])):{};
/* stimme/saetze.json ordnet jedem Satz im Spiel seine Aufnahme zu */
const sj=path.join(W,'src/stimme/saetze.json'),stimmen=fs.existsSync(sj)?Object.fromEntries(Object.entries(JSON.parse(fs.readFileSync(sj,'utf8'))).map(([s,f])=>[s,b('stimme/'+f+'.mp3')])):{};
const stil=`@font-face{font-family:Fredoka;font-weight:600;font-display:block;src:url(data:font/woff2;base64,${b('fredoka.woff2')}) format("woff2")}\n`+l('stil.css');
const spiel=[`const TOENE=${JSON.stringify(mp3('toene'))},MUSIK=${JSON.stringify(mp3('musik'))},STIMMEN=${JSON.stringify(stimmen)};`,...['fahrzeuge.js','extras.js','fahrt.js','ton.js','app.js'].map(l)].join('\n');
fs.mkdirSync(path.join(W,'dist'),{recursive:true});
const h=l('index.html').replace('/*STIL*/',()=>stil).replace('/*SPIEL*/',()=>spiel);
fs.writeFileSync(path.join(W,'dist/index.html'),h);console.log('dist/index.html',(h.length/1024|0)+' KB');
/* Fassung für die iOS-App: zusätzlich sperrt eine Inhaltsregel jede Netzverbindung */
const csp=`<meta http-equiv="Content-Security-Policy" content="default-src 'none'; script-src 'unsafe-inline'; style-src 'unsafe-inline'; img-src data: blob:; font-src data:; connect-src 'none'; form-action 'none'; base-uri 'none'">`;
const app=path.join(W,'ios/App/Spiel');fs.mkdirSync(app,{recursive:true});fs.writeFileSync(path.join(app,'index.html'),h.replace('<meta charset="utf-8">','<meta charset="utf-8">'+csp));
/* Web-App fürs Handy (GitHub Pages, Ordner docs): eigenes Symbol, Vollbild, spielt auch ohne Internet */
const web=path.join(W,'docs');fs.mkdirSync(web,{recursive:true});
const webCsp=csp.replace("img-src data: blob:","img-src 'self' data: blob:").replace("connect-src 'none'","connect-src 'none'; worker-src 'self'; manifest-src 'self'");
const kopf=webCsp+`<meta name="robots" content="noindex,nofollow"><meta name="referrer" content="no-referrer"><meta name="theme-color" content="#bde7d6"><meta name="mobile-web-app-capable" content="yes"><meta name="apple-mobile-web-app-capable" content="yes"><meta name="apple-mobile-web-app-title" content="Autowerkstatt"><meta name="apple-mobile-web-app-status-bar-style" content="black"><link rel="manifest" href="manifest.webmanifest"><link rel="icon" href="symbol-192.png"><link rel="apple-touch-icon" href="symbol-180.png">`;
const seite=h.replace('<meta charset="utf-8">','<meta charset="utf-8">'+kopf).replace('</body>',()=>`<script>if('serviceWorker' in navigator)navigator.serviceWorker.register('sw.js').catch(()=>{});</script></body>`);
const manifest=JSON.stringify({name:'Liams Autowerkstatt',short_name:'Autowerkstatt',lang:'de',id:'./',start_url:'./',scope:'./',display:'fullscreen',orientation:'any',display_override:['fullscreen','standalone'],background_color:'#bde7d6',theme_color:'#bde7d6',icons:[192,512].map(n=>({src:`symbol-${n}.png`,sizes:`${n}x${n}`,type:'image/png',purpose:'any'}))},null,1);
const version=createHash('sha256').update(seite+manifest).digest('hex').slice(0,12);
fs.writeFileSync(path.join(web,'index.html'),seite);fs.writeFileSync(path.join(web,'manifest.webmanifest'),manifest);fs.writeFileSync(path.join(web,'.nojekyll'),'');
fs.copyFileSync(path.join(W,'src/OFL-Fredoka.txt'),path.join(web,'OFL-Fredoka.txt'));
fs.writeFileSync(path.join(web,'sw.js'),`/* Legt das Spiel auf dem Gerät ab, damit es ohne Internet startet. Eine neue Fassung gilt ab dem nächsten Öffnen. */
const LAGER='autowerkstatt-${version}',DATEIEN=['./','manifest.webmanifest','symbol-180.png','symbol-192.png','symbol-512.png'];
self.addEventListener('install',e=>e.waitUntil(caches.open(LAGER).then(c=>c.addAll(DATEIEN.map(d=>new Request(d,{cache:'reload'})))).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(n=>n.startsWith('autowerkstatt-')&&n!==LAGER).map(n=>caches.delete(n)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{if(e.request.method!=='GET')return;if(new URL(e.request.url).pathname.startsWith(new URL('flitzer/',self.registration.scope).pathname))return;e.respondWith(caches.open(LAGER).then(async c=>(e.request.mode==='navigate'?await c.match('./'):await c.match(e.request,{ignoreSearch:true}))||fetch(e.request)));});
`);console.log('docs/index.html',version);
