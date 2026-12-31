// Baut aus einer Spielfassung eine Testseite, die Zustand und Pegel des Tons als Text anzeigt: node seite.mjs rein.html raus.html
import fs from 'fs';const [,,ein,aus]=process.argv;
const vor=`<script>(()=>{const C=window.AudioContext||window.webkitAudioContext,alt=AudioNode.prototype.connect;window.TT={max:0,n:0,err:[]};
addEventListener('error',e=>TT.err.push(e.message));addEventListener('unhandledrejection',e=>TT.err.push('P:'+e.reason));
AudioNode.prototype.connect=function(z,...r){if(z instanceof AudioDestinationNode){const a=z.context.createAnalyser();a.fftSize=2048;alt.call(this,a);TT.a=a;TT.c=z.context;TT.n++}return alt.call(this,z,...r)};
setInterval(()=>{let q=0;if(TT.a){const d=new Float32Array(2048);TT.a.getFloatTimeDomainData(d);for(const v of d)q=Math.max(q,Math.abs(v));TT.max=Math.max(TT.max,q)}
let e=document.getElementById('tontest');if(!e){e=document.createElement('p');e.id='tontest';e.style.cssText='position:fixed;left:0;bottom:0;z-index:99;font:10px sans-serif;background:#fff;pointer-events:none';(document.getElementById('menue')||document.body).parentNode.append(e)}
e.textContent='TONTEST zustand='+(TT.c?TT.c.state:'-')+' zeit='+(TT.c?TT.c.currentTime.toFixed(1):'-')+' jetzt='+q.toFixed(3)+' max='+TT.max.toFixed(3)+' session='+(navigator.audioSession?navigator.audioSession.type+'/'+navigator.audioSession.state:'-')+' kontexte='+TT.n+' rate='+(TT.c?TT.c.sampleRate:'-')+' fehler='+TT.err.join(';')},300)})()</script>`;
fs.writeFileSync(aus,fs.readFileSync(ein,'utf8').replace('<meta charset="utf-8">','<meta charset="utf-8">'+vor));
