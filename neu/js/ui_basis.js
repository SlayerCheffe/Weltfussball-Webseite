// Oberflaeche: Grundlagen (Zeichnen, Fenster, Speichern, Befehle)
(function(W){
'use strict';
const U=window.U={S:null,ich:0,meine:[0],modus:'lokal',seite:'start',tab:'team',pfad:null,A:{},I:{},blaetter:[],tempo:2,pause:false,netz:null,mk:{pos:'',art:'liste',stv:1,stb:9,alb:45,pr:0,tal:0,such:'',liga:'',sort:'st',n:60},rollen:{},uebergabe:false,opt:{ton:true,tempo:2,chance:true}};
try{Object.assign(U.opt,JSON.parse(localStorage.getItem('wfn-opt')||'{}'));}catch(e){}
U.tempo=U.opt.tempo;
U.anpassen=function(){const d=document.documentElement,a=document.getElementById('app');if(!a)return;const tv=U.tv&&U.tv();const z=tv?1:(+U.opt.zoom||1);d.style.setProperty('--fs',tv?1:(+U.opt.schrift||1));d.classList.toggle('gezoomt',z>1);
  if(z>1){a.style.width=Math.max(innerWidth/z,340)+'px';a.style.height=Math.max(innerHeight/z,480)+'px';a.style.transform=`scale(${z})`;}else a.style.width=a.style.height=a.style.transform='';};
window.addEventListener('resize',()=>U.anpassen());
U.optSpeichern=function(){try{localStorage.setItem('wfn-opt',JSON.stringify(U.opt));}catch(e){}};
const esc=U.esc=t=>String(t).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;');
const $=U.$=id=>document.getElementById(id);
U.m=()=>U.S.mgr[U.ich];U.c=()=>U.S.cl[U.m().c];
// ---------- kleine Zeichnungen ----------
const hell=c=>{const n=parseInt(c.slice(1),16);return ((n>>16)*299+((n>>8)&255)*587+(n&255)*114)/1000;};
U.wappen=function(c,g){if(typeof c==='number')c=U.S.cl[c];g=g||26;const a=c.f1,b=c.f2,v=c.i%5,id='w'+c.i+'_'+g;const t=hell(a)>150?'#000':'#fff';const sch='M6 5 L50 5 L94 5 L94 56 Q92 88 50 112 Q8 88 6 56 Z';
  let m='';if(v===0)m=`<rect x="0" y="66" width="100" height="16" fill="${b}"/>`;else if(v===1)m=`<rect x="50" y="0" width="50" height="120" fill="${b}"/>`;else if(v===2)m=`<path d="M0 95 L100 40 L100 62 L0 117Z" fill="${b}"/>`;else if(v===3)m=`<rect x="0" y="0" width="100" height="20" fill="${b}"/>`;else m=`<circle cx="50" cy="48" r="33" fill="none" stroke="${b}" stroke-width="7"/>`;
  return `<svg width="${g}" height="${Math.round(g*1.18)}" viewBox="0 0 100 118" aria-hidden="true"><defs><clipPath id="${id}"><path d="${sch}"/></clipPath></defs><g clip-path="url(#${id})"><rect width="100" height="120" fill="${a}"/>${m}</g><path d="${sch}" fill="none" stroke="#000" stroke-width="6"/><text x="50" y="59" text-anchor="middle" font-family="Arial" font-weight="700" font-size="${c.kz.length>2?33:42}" fill="${t}" stroke="${t==='#000'?'#fff':'#000'}" stroke-width="5" paint-order="stroke">${esc(c.kz)}</text></svg>`;};
U.trikot=function(c,nr,tw){if(typeof c==='number')c=U.S.cl[c];const a=tw?'#2b2b2b':c.f1,b=tw?'#9adf3a':c.f2;return `<svg viewBox="0 0 60 54" aria-hidden="true"><path d="M18 4 L4 12 L10 26 L16 23 L16 51 L44 51 L44 23 L50 26 L56 12 L42 4 Q30 12 18 4Z" fill="${a}" stroke="#000" stroke-width="2.5" stroke-linejoin="round"/><path d="M4 12 L10 26 L16 23 L14 7Z M56 12 L50 26 L44 23 L46 7Z" fill="${b}" stroke="#000" stroke-width="2"/><text x="30" y="40" text-anchor="middle" font-family="Arial" font-weight="700" font-size="19" fill="${hell(a)>150?'#000':'#fff'}">${nr}</text></svg>`;};
const IK={team:'<path d="M8 3 L2 7 L4 12 L7 11 L7 21 L17 21 L17 11 L20 12 L22 7 L16 3 Q12 7 8 3Z"/>',markt:'<path d="M4 8h13l-4-4M20 16H7l4 4"/>',geld:'<circle cx="12" cy="12" r="9"/><path d="M16 8.5a5 5 0 1 0 0 7M6 11h7M6 13.5h6"/>',train:'<path d="M12 3 L20 20 L4 20Z M8.5 12h7 M6.5 16h11"/>',info:'<circle cx="12" cy="12" r="9"/><path d="M12 11v6M12 7.2v.1"/>'};
U.ikon=k=>`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linejoin="round" stroke-linecap="round" aria-hidden="true">${IK[k]}</svg>`;
// ---------- Anzeigehilfen ----------
U.st=s=>`<span class="st s${s}">${s}</span>`;
U.kraft=k=>{const x=Math.round(k);return x<70?`<span class="k3">${x}</span>`:x<82?`<span class="k2">${x}</span>`:x;};
U.tal=function(p,kurz){const x=U.talent(p);const s='★'.repeat(x[0]);return `<span class="stern" title="Talent ${W.TALENT[x[0]]}">${s}${x[1]?'':'?'}</span>`;};
// eigene und beobachtete Spieler genau, andere geschaetzt
U.talent=function(p){const m=U.m();if(p.c===m.c||m.tf[p.i]||p.id)return [p.l,true];const r=(p.i*31+p.v.length*7+p.n.length)%10;return [r<6?p.l:r<8?Math.max(1,p.l-1):Math.min(3,p.l+1),false];};
U.wert=(a,b)=>`<div class="wert"><span>${a}</span><span>${b}</span></div>`;
U.satz=t=>{const r=/[^\d][.!]\s/g;let m=r.exec(t);if(m&&m.index<17)m=r.exec(t);return m?[t.slice(0,m.index+2),t.slice(m.index+3)]:[t,''];};
U.kn=c=>esc(U.S.cl[c].kn);
U.seg=(a,l,w,x)=>`<div class="seg">${l.map(([v,t])=>`<button data-a="${a}" data-v="${v}" ${x||''} class="${String(v)===String(w)?'an':''}">${t}</button>`).join('')}</div>`;
// ---------- Meldung unten ----------
let tz=0;U.toast=function(t,schlecht){if(!t)return;const e=$('toast');e.textContent=t;e.className='da'+(schlecht?' schlecht':'');clearTimeout(tz);tz=setTimeout(()=>{e.className='';},Math.min(6500,1900+t.length*42));};
// ---------- Fenster ----------
U.blatt=function(titel,f,o){U.blaetter.push(Object.assign({t:titel,f:f,r:0},o||{}));if(U.S&&U.S.ph==='spiel'&&U.haltAn)U.haltAn(true);U.zeichne();};
U.zu=function(alle){if(alle)U.blaetter=[];else U.blaetter.pop();if(!U.blaetter.length&&U.S&&U.S.ph==='spiel'&&U.haltAn)U.haltAn(false);U.zeichne();};
U.A.zu=()=>U.zu();U.A.zualle=()=>U.zu(true);
U.frage=function(t,ja,f,rot){U.blatt('Bitte bestätigen',()=>`<div class="karte"><p>${t}</p></div><div class="reihe"><button class="${rot?'ro':'gr'}" data-a="frageja">${ja}</button><button class="we" data-a="zu">Abbrechen</button></div>`,{ja:f});};
U.A.frageja=()=>{const b=U.blaetter[U.blaetter.length-1];U.blaetter.pop();if(!U.blaetter.length&&U.S&&U.S.ph==='spiel'&&U.haltAn)U.haltAn(false);b.ja();U.zeichne();};
// ---------- Zeichnen ----------
U.TABS=[['team','Mannschaft'],['markt','Spieler'],['geld','Geld'],['train','Training'],['info','Info']];
U.badge={};
function losKnopf(){const S=U.S,m=U.m();const w=S.mgr.filter(x=>!x.f&&x!==m);
  if(m.f&&w.length)return `<div class="nt zent" style="margin-bottom:5px">Du bist fertig. ${esc(w.map(x=>x.n).join(', '))} ${S.ph==='plan'?'stellt noch ein':'schaut noch'} …</div>`+(S.ph==='plan'?`<button class="vi breit" data-a="doch">Doch noch ändern</button>`:'');
  let t;if(S.ph==='plan'){const e=W.eigenesSpiel(S,U.ich);const k=W.KAL[S.t];t=e?(S.mgr.length>1?'Fertig':'Anpfiff'):k.a==='So'?'Woche beenden':k.a==='W'?'Winterpause beenden':'Fertig';}else t=S.ph==='ende'?'Neue Saison starten':'Weiter';
  return `<button class="gr breit" data-a="los">${t}</button>`;}
U.rahmen=function(){const S=U.S,m=U.m(),c=U.c();let titel='',inh='';const P=U.pfad&&U.SEITEN[U.pfad.n];const zur=U.pfad?`<button class="zur" data-a="zurueck" aria-label="Zurück">‹</button>`:'';
  if(P){titel=P.t(U.pfad);inh=P.f(U.pfad);}else{const s=U.HAUPT[U.tab];titel=s.t();inh=s.f();}
  const bd={team:0,markt:m.ang.length,geld:(m.trA&&!m.trikot?1:0)+((m.baA||[]).length&&m.bande.length<3?1:0),train:m.halle&&!m.halle.fertig&&W.KAL[S.t].a==='W'?1:0,info:0};if(!c.tr)bd.train++;
  const extra=S.ph==='nach'||S.ph==='ende';
  return `<div class="kopf">${zur}<h1>${titel}</h1><button class="geld ${c.g<0?'minus':''}" data-a="geh" data-n="finanzen" data-t="geld">${W.eur(c.g)}</button></div>
<div class="haupt"><div class="inhalt" id="inhalt" data-r="${U.tab}/${U.pfad?U.pfad.n:''}">${inh}</div><div class="los">${losKnopf()}</div></div>
<nav class="leiste ${extra?'sechs':''}">${extra?`<button data-a="tab" data-t="${S.ph}" class="${U.tab===S.ph?'an':''}">${U.ikon('info')}<span>${S.ph==='ende'?'Saison':'Spieltag'}</span></button>`:''}${U.TABS.map(([k,t])=>`<button data-a="tab" data-t="${k}" class="${U.tab===k?'an':''}">${U.ikon(k)}<span>${t}</span>${bd[k]?`<i class="punkt" style="font-style:normal">${bd[k]}</i>`:''}</button>`).join('')}</nav>
<aside class="seite"><div class="srolle">${U.seitenleiste()}</div><div class="los">${losKnopf()}</div></aside>`;};
U.zeichne=function(){const a=$('app');if(!a)return;const alt=$('inhalt');if(alt)U.rollen[alt.dataset.r]=alt.scrollTop;const bl=document.querySelectorAll('.blatt .bi');bl.forEach((e,i)=>{if(U.blaetter[i])U.blaetter[i].r=e.scrollTop;});
  const fe=document.activeElement;const fi=fe&&fe.tagName==='INPUT'&&fe.dataset.i?[fe.dataset.i,fe.selectionStart]:null;
  let h,breit=false;const S=U.S;
  if(U.seite!=='spiel'||!S)h=U.startSeite();else if(U.tv&&U.tv())h=U.tvSeite();else if(U.uebergabe)h=U.uebergabeSeite();else if(S.ph==='spiel')h=U.spielSeite();else{h=U.rahmen();}
  a.className=breit?'breit':'';
  a.innerHTML=h+U.blaetter.map(b=>`<div class="deck" data-a="${b.fest?'':'deck'}"><div class="blatt" role="dialog"><div class="bk"><span>${b.t}</span>${b.fest?'':'<button data-a="zu" aria-label="Schließen">✕</button>'}</div><div class="bi">${b.f(b)}</div></div></div>`).join('');
  const neu=$('inhalt');if(neu)neu.scrollTop=U.rollen[neu.dataset.r]||0;document.querySelectorAll('.blatt .bi').forEach((e,i)=>{if(U.blaetter[i])e.scrollTop=U.blaetter[i].r||0;});
  if(fi){const e=a.querySelector(`input[data-i="${fi[0]}"]`);if(e){e.focus();try{e.setSelectionRange(fi[1],fi[1]);}catch(x){}}}
  U.anpassen();
  if(U.nachZeichnen)U.nachZeichnen();};
U.A.deck=(d,e,ev)=>{if(ev.target===e)U.zu();};
U.A.tab=d=>{if(U.tab===d.t&&!U.pfad)U.rollen[d.t+'/']=0;U.tab=d.t;U.pfad=null;U.zeichne();};
U.geh=function(n,o,tab){if(tab)U.tab=tab;U.pfad=Object.assign({n:n,vor:U.pfad},o||{});U.rollen[U.tab+'/'+n]=0;U.zeichne();};
U.A.geh=d=>U.geh(d.n,Object.assign({},d),d.t);
U.A.zurueck=()=>{U.pfad=U.pfad&&U.pfad.vor&&U.pfad.vor.n?U.pfad.vor:null;U.zeichne();};
U.HAUPT={};U.SEITEN={};
document.addEventListener('click',ev=>{const e=ev.target.closest('[data-a]');if(!e||!e.dataset.a)return;const f=U.A[e.dataset.a];if(f){if(e.tagName!=='A')ev.preventDefault();if(U.tonStart)U.tonStart();f(e.dataset,e,ev);}});
document.addEventListener('input',ev=>{const e=ev.target.closest('[data-i]');if(e&&U.I[e.dataset.i])U.I[e.dataset.i](e.value,e.dataset,e);});
document.addEventListener('change',ev=>{const e=ev.target.closest('[data-c]');if(e&&U.I[e.dataset.c])U.I[e.dataset.c](e.value,e.dataset,e);});
document.addEventListener('keydown',ev=>{if(ev.key==='Escape'&&U.blaetter.length&&!U.blaetter[U.blaetter.length-1].fest)U.zu();if(ev.key===' '&&U.S&&U.S.ph==='spiel'&&U.seite==='spiel'&&!U.blaetter.length&&ev.target.tagName!=='BUTTON'){ev.preventDefault();U.A.pause();}});
// ---------- Befehle ausfuehren ----------
U.tu=function(b,o){const q=Object.assign({b:b,m:U.ich},o||{});if(U.modus==='gast'){U.netz.sende(q);return null;}return U.ausfuehren(q);};
U.ausfuehren=function(q){const S=U.S,vor=S.ph,vt=S.t,vs=S.s;let r;try{r=W.befehl(S,q);}catch(e){console.error(e);r={ok:false,t:'Unerwarteter Fehler: '+e.message};}
  if(U.modus==='host'&&U.netz)U.netz.verteile(q,r);U.nachBefehl(q,r,vor,vt,vs);if(r&&r.ok&&q.b!=='min'){clearTimeout(U.spaet);U.spaet=setTimeout(()=>U.auto(),3500);}return r;};
U.nachBefehl=function(q,r,vor,vt,vs){const S=U.S;const mein=U.meine.includes(q.m);if(mein&&r&&r.t)U.toast(r.t,!r.ok||!!r.s);
  if(mein&&r&&r.ok&&U.klang){if(['kauf','sofort','leihe','trikot','bande','kredit','cheat','sname'].includes(q.b))U.klang('kasse');}
  if(vor!=='spiel'&&S.ph==='spiel'){U.blaetter=[];U.uebergabe=false;U.spielBeginn();}
  else if(vor==='spiel'&&S.ph!=='spiel'){U.blaetter=[];U.spielEnde();U.tab='nach';U.pfad=null;U.rollen={};U.auto();}
  else if(S.ph==='nach'&&vor!=='nach'&&vor!=='spiel'){U.tab='nach';U.pfad=null;U.auto();}
  else if(S.ph==='ende'&&vor!=='ende'){U.blaetter=[];U.tab='ende';U.pfad=null;U.rollen={};U.auto();if(U.klang)U.klang('fanfare');if(U.meine.length>1){U.ich=U.meine[0];U.uebergabe=true;}}
  else if(S.ph==='plan'&&(S.t!==vt||S.s!==vs||vor!=='plan')){U.blaetter=[];U.tab='team';U.pfad=null;U.rollen={};U.auto();if(U.meine.length>1){U.ich=U.meine[0];U.uebergabe=true;}}
  else if(q.b==='fertig'&&U.meine.length>1&&r&&r.ok&&(S.ph==='plan'||S.ph==='ende')&&S.mgr[U.ich].f){const n=U.meine.find(i=>!S.mgr[i].f);if(n!==undefined){U.ich=n;U.uebergabe=true;U.tab=S.ph==='ende'?'ende':'team';U.pfad=null;}}
  if(q.b==='min')return U.tv&&U.tv()?U.tvSpiel():U.spielZeichnen(vor);
  if(!mein&&vor===S.ph&&vt===S.t&&vs===S.s&&STILL.includes(q.b))return;U.zeichne();if(U.feiern&&S.feier)U.feiern();};
const STILL=['auf','beste','frisch','takt','preis','training','einzel','merk','scout','bande','trikot','gel','jugend'];
U.A.los=function(){const S=U.S;if(S.ph==='nach'||S.ph==='ende'){const i=U.meine.find(i=>S.mgr[i].raus&&S.mgr[i].neu);if(i!==undefined&&(S.ph==='nach'||i===U.ich)){U.ich=i;U.tab=S.ph;U.pfad=null;U.blaetter=[];U.rollen={};U.toast('Such dir zuerst einen neuen Verein aus.',true);U.zeichne();return;}}if(S.ph==='nach'){for(const i of U.meine)U.tu('fertig',{m:i});U.bisSpiel();return;}
  if(S.ph==='plan'){const e=W.eigenesSpiel(S,U.ich);if(e){const a=U.m().auf.filter(i=>S.sp[i]&&W.fit(S.sp[i])).length;if(a<11){U.frage('Nur '+a+' Spieler sind aufgestellt. Soll der Co-Trainer die Mannschaft auffüllen?','Ja, auffüllen',()=>{U.tu('beste');});return;}}}
  U.tu('fertig');U.bisSpiel();};
// Wochen ohne eigenes Spiel (Sommer, Winter) laufen von selbst, bis angepfiffen wird oder etwas zu entscheiden ist
U.bisSpiel=function(){if(U.modus!=='lokal'||U.meine.length!==1)return;for(let n=0;n<8;n++){const S=U.S,m=U.m();if(S.ph!=='plan'||W.eigenesSpiel(S,U.ich)||m.raus||m.ang.length||U.blaetter.length)return;if(m.auf.filter(i=>S.sp[i]).length<11)return;U.tu('fertig');}};
U.A.doch=()=>U.tu('fertig',{an:false});
U.A.b=(d)=>{const o={};for(const k in d)if(k!=='a'&&k!=='b')o[k]=isNaN(d[k])||d[k]===''?d[k]:+d[k];U.tu(d.b,o);};       // einfacher Befehl aus data-Werten
U.uebergabeSeite=function(){const S=U.S,m=U.m(),c=U.c();return `<div class="start"><div class="mitte zent" style="padding-top:12vh">${U.wappen(c,90)}<h1 style="margin:14px 0 4px">${esc(m.n)} ist dran</h1><p style="font-size:18px">${esc(c.n)}<br>${esc(W.terminName(S))}</p><button class="gr breit" data-a="uebernommen">Los geht’s</button></div></div>`;};
U.A.uebernommen=()=>{U.uebergabe=false;U.zeichne();};
// ---------- Speichern (IndexedDB, sonst localStorage) ----------
const DB='weltfussball-neu';let dbp=null;
function db(){if(!dbp)dbp=new Promise((ok,nein)=>{try{const r=indexedDB.open(DB,1);r.onupgradeneeded=()=>{r.result.createObjectStore('d');r.result.createObjectStore('i');};r.onsuccess=()=>ok(r.result);r.onerror=()=>nein(r.error);}catch(e){nein(e);}});return dbp;}
const anf=r=>new Promise((ok,nein)=>{r.onsuccess=()=>ok(r.result);r.onerror=()=>nein(r.error);});
async function zip(t,r){const S0=r?window.DecompressionStream:window.CompressionStream;if(!S0)return null;const s=new Blob([t]).stream().pipeThrough(new S0('gzip'));return new Response(s);}
U.packe=async function(t){try{const r=await zip(t,false);if(r)return await r.arrayBuffer();}catch(e){}return t;};
U.entpacke=async function(d){if(typeof d==='string')return d;const r=await zip(d,true);return await r.text();};
const b64=u=>{let s='';const b=new Uint8Array(u);for(let i=0;i<b.length;i+=8192)s+=String.fromCharCode.apply(null,b.subarray(i,i+8192));return btoa(s);};
const un64=t=>{const s=atob(t),b=new Uint8Array(s.length);for(let i=0;i<s.length;i++)b[i]=s.charCodeAt(i);return b.buffer;};
U.b64=b64;U.un64=un64;
U.stand=()=>JSON.stringify({v:1,S:U.S,ich:U.ich,meine:U.meine.filter(i=>!(U.netz&&U.netz.vertr&&U.netz.vertr[i])),tv:U.tv&&U.tv()?1:0});
U.infoText=function(){const S=U.S;return {gid:S.gid,saison:S.s,termin:W.terminName(S),mgr:S.mgr.map(m=>m.n+' ('+S.cl[m.c].kn+', '+W.LIGAK[S.cl[m.c].l]+')').join(', '),zeit:Date.now()};};
const OD=window.WF_ORDNER&&window.WF_ORDNER.neuListe?window.WF_ORDNER:null;   // in der exe: Dateien im Ordner Spielstaende
let pers=false;
U.sichere=async function(slot,name){const t=U.stand();const i=Object.assign({slot:slot,name:name},U.infoText());const d=await U.packe(t);
  if(OD){try{OD.neuSchreib(slot,JSON.stringify(i),b64(typeof d==='string'?new TextEncoder().encode(d).buffer:d));return true;}catch(e){return false;}}
  if(!pers){pers=true;try{if(navigator.storage&&navigator.storage.persist)navigator.storage.persist().catch(()=>{});}catch(e){}}
  try{const D=await db();const x=D.transaction(['d','i'],'readwrite');x.objectStore('d').put(d,slot);x.objectStore('i').put(i,slot);await new Promise((ok,nein)=>{x.oncomplete=ok;x.onerror=()=>nein(x.error);x.onabort=()=>nein(x.error);});return true;}
  catch(e){try{localStorage.setItem('wfn-d-'+slot,typeof d==='string'?'t'+d:'z'+b64(d));localStorage.setItem('wfn-i-'+slot,JSON.stringify(i));return true;}catch(f){return false;}}};
U.staende=async function(){if(OD){try{return OD.neuListe().map(x=>JSON.parse(x)).sort((a,b)=>b.zeit-a.zeit);}catch(e){return [];}}let l=[];try{const D=await db();l=await anf(D.transaction('i').objectStore('i').getAll());}catch(e){}
  try{for(let k=0;k<localStorage.length;k++){const n=localStorage.key(k);if(n.startsWith('wfn-i-'))l.push(JSON.parse(localStorage.getItem(n)));}}catch(e){}return l.sort((a,b)=>b.zeit-a.zeit);};
U.hole=async function(slot){if(OD){try{const b=new Uint8Array(un64(OD.neuLies(slot)));return JSON.parse(b[0]===0x1f?await U.entpacke(b.buffer):new TextDecoder().decode(b));}catch(e){return null;}}let d;try{const D=await db();d=await anf(D.transaction('d').objectStore('d').get(slot));}catch(e){}if(d===undefined){const t=localStorage.getItem('wfn-d-'+slot);if(t)d=t[0]==='t'?t.slice(1):un64(t.slice(1));}return d===undefined?null:JSON.parse(await U.entpacke(d));};
U.loesche=async function(slot){if(OD){try{OD.neuLoesche(slot);}catch(e){}return;}try{const D=await db();const x=D.transaction(['d','i'],'readwrite');x.objectStore('d').delete(slot);x.objectStore('i').delete(slot);await new Promise(ok=>{x.oncomplete=ok;x.onerror=ok;});}catch(e){}try{localStorage.removeItem('wfn-d-'+slot);localStorage.removeItem('wfn-i-'+slot);}catch(e){}};
let al=null,aw=false;U.auto=function(){if(!U.S||U.modus==='tv')return;if(al){aw=true;return;}al=U.sichere('auto-'+(U.S.gid||'0'),'Automatisch gesichert').then(ok=>{if(!ok)U.toast('Automatisches Sichern klappt auf diesem Gerät nicht. Sichere den Spielstand als Datei.',true);}).finally(()=>{al=null;if(aw){aw=false;U.auto();}});};
U.oeffne=function(x){U.wartv=!!x.tv;U.S=x.S;U.ich=x.ich||0;U.meine=x.meine||x.S.mgr.map((m,i)=>i);U.modus='lokal';U.netz=null;U.seite='spiel';U.blaetter=[];U.pfad=null;U.rollen={};U.uebergabe=false;U.tab=U.S.ph==='nach'||U.S.ph==='ende'?U.S.ph:'team';if(U.S.ph==='spiel')U.spielBeginn(true);if(U.feierMerke)U.feierMerke();U.zeichne();};
document.addEventListener('visibilitychange',()=>{if(document.hidden&&U.S&&U.seite==='spiel'&&U.modus!=='gast')U.auto();});
})(window.WF=window.WF||{});
