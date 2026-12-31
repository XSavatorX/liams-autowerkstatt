import fs from 'fs';import path from 'path';import {fileURLToPath} from 'url';
const W=path.dirname(fileURLToPath(import.meta.url)),l=f=>fs.readFileSync(path.join(W,'src',f),'utf8'),b=f=>fs.readFileSync(path.join(W,'src',f)).toString('base64');
const toene=Object.fromEntries(fs.readdirSync(path.join(W,'src/toene')).filter(f=>f.endsWith('.mp3')).map(f=>[f.slice(0,-4),b('toene/'+f)]));
const stil=`@font-face{font-family:Fredoka;font-weight:600;font-display:block;src:url(data:font/woff2;base64,${b('fredoka.woff2')}) format("woff2")}\n`+l('stil.css');
const spiel=[`const TOENE=${JSON.stringify(toene)};`,...['fahrzeuge.js','extras.js','fahrt.js','ton.js','app.js'].map(l)].join('\n');
fs.mkdirSync(path.join(W,'dist'),{recursive:true});
const h=l('index.html').replace('/*STIL*/',()=>stil).replace('/*SPIEL*/',()=>spiel);
fs.writeFileSync(path.join(W,'dist/index.html'),h);console.log('dist/index.html',(h.length/1024|0)+' KB');
/* Fassung für die iOS-App: zusätzlich sperrt eine Inhaltsregel jede Netzverbindung */
const csp=`<meta http-equiv="Content-Security-Policy" content="default-src 'none'; script-src 'unsafe-inline'; style-src 'unsafe-inline'; img-src data: blob:; font-src data:; connect-src 'none'; form-action 'none'; base-uri 'none'">`;
const app=path.join(W,'ios/App/Spiel');fs.mkdirSync(app,{recursive:true});fs.writeFileSync(path.join(app,'index.html'),h.replace('<meta charset="utf-8">','<meta charset="utf-8">'+csp));
