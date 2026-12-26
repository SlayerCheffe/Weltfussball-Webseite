// Oberflaeche: Startseite, neues Spiel, Speichern und Laden
(function(W){
'use strict';
const U=window.U,esc=U.esc;
const ball='<svg width="74" height="74" viewBox="0 0 100 100" aria-hidden="true"><circle cx="50" cy="50" r="46" fill="#fff" stroke="#000" stroke-width="5"/><path d="M50 30 L69 44 L62 66 L38 66 L31 44Z" fill="#000"/><path d="M50 30V6M69 44L92 37M62 66L76 87M38 66L24 87M31 44L8 37" stroke="#000" stroke-width="5"/></svg>';
U.neu=null;U.sinfo=null;
const PV=[];  // Vorschau der Vereine: Staerke aus den Daten
function vstark(i){if(PV[i]===undefined){const k=W.KADER[i];if(!k)PV[i]=0;else{const a=k.split('|').map(x=>+x.split(';')[3]/10).sort((x,y)=>y-x).slice(0,14);PV[i]=a.reduce((s,x)=>s+x,0)/14;}}return PV[i];}
const pw=i=>{const v=W.VEREINE[i];return {i:i,kz:v[2],f1:v[5],f2:v[6]};};
U.startSeite=function(){const N=U.neu;if(N&&N.netz&&U.netzSeite)return U.netzSeite();if(N)return neuSeite();const i=U.sinfo;const rg0=U.raum?U.raum():null,rg=rg0&&rg0.rolle==='gast'?rg0:null;
  return `<div class="start"><div class="mitte"><div class="logo">${ball}<h1>Weltfussball 2027</h1><h2>Neue Regeln</h2></div>
${rg?`<button class="gr breit" style="margin-bottom:12px" data-a="raumzur">Zurück ins gemeinsame Spiel<br><span style="font-weight:400;font-size:14px">Raum ${esc(rg.code)}</span></button>`:''}${i&&!(rg&&rg.gid===i.gid)?`<button class="gr breit" style="margin-bottom:12px" data-a="weiterspielen">Weiterspielen<br><span style="font-weight:400;font-size:14px">${esc(i.mgr)}<br>Saison ${i.saison}, ${esc(i.termin)}</span></button>`:''}
<button class="${i?'bl':'gr'} breit" style="margin-bottom:12px" data-a="neuspiel">Neues Spiel</button><button class="we breit" style="margin-bottom:12px" data-a="ladenseite">Spielstand laden</button>
<button class="vi breit" style="margin-bottom:12px" data-a="netzstart">Zu zweit mit zwei Geräten</button><button class="vi breit" style="margin-bottom:12px" data-a="tvstart">Auf dem Fernseher, Handys als Steuerung</button>
<div class="reihe" style="margin-bottom:12px"><button class="we klein" data-a="anleitung">Anleitung</button><button class="we klein" data-a="versionen">Versionen</button><button class="we klein" data-a="zurwahl">Alte Regeln</button></div>
${U.installHinweis()}<p class="nt zent">Version ${W.VERSION} · von Slayer Cheffe<br>Privates Fanprojekt. Die Stärken sind Schätzungen, das Alter wird bei jedem Spiel ausgelost.</p></div></div>`;};
U.installHinweis=function(){const ios=/iPad|iPhone|iPod/.test(navigator.userAgent)||(navigator.platform==='MacIntel'&&navigator.maxTouchPoints>1);const app=window.navigator.standalone||(window.matchMedia&&matchMedia('(display-mode: standalone)').matches);if(!ios||app||U.opt.keinTipp)return '';return `<div class="karte"><b class="dr">Tipp: Vollbild ohne Safari-Leisten</b><p class="nt">Tippe in Safari auf „Teilen“ und dann auf „Zum Home-Bildschirm“. Danach startest du das Spiel wie eine App, auch ohne Internet. Spielstände aus Safari nimmst du mit „Als Datei sichern“ mit.</p><button class="we klein" data-a="tippweg">Nicht mehr zeigen</button></div>`;};
U.A.raumzur=()=>U.beitreten(U.raum().code);
U.A.tippweg=()=>{U.opt.keinTipp=1;U.optSpeichern();U.zeichne();};
U.A.zurwahl=()=>{location.href='../index.html?wahl=1';};
U.A.weiterspielen=async()=>{const x=U.sinfo&&await U.hole(U.sinfo.slot);if(x){U.oeffne(x);if(U.raumFrage)U.raumFrage(x);}else U.toast('Der Spielstand ist nicht mehr da.',true);};
// ---------- Neues Spiel ----------
U.neuMgr=()=>({n:'',c:-1,liga:0,start:'leer'});
U.A.neuspiel=()=>{U.neu={anz:1,mgr:[U.neuMgr()],s:0,i:0,stufe:1,entl:1,l:2};try{const n=localStorage.getItem('wfn-name');if(n)U.neu.mgr[0].n=n;}catch(e){}U.zeichne();};
U.vereinWahl=function(k){const N=U.neu,m=N.mgr[k];const belegt=N.mgr.filter((x,j)=>j!==k).map(x=>x.c);
  const L=W.VEREINE.map((v,i)=>i).filter(i=>W.VEREINE[i][3]===N.l&&!belegt.includes(i));
  return `<label class="feldz"><span>Dein Name</span><input type="text" maxlength="14" value="${esc(m.n)}" data-i="nname" data-k="${k}" autocomplete="off" autocapitalize="words" placeholder="Name eingeben"></label>
<div class="feldz"><span>Dein Verein</span><div class="seg" style="margin-bottom:9px">${[1,2,3,4].map(l=>`<button data-a="nliga" data-v="${l}" class="${N.l===l?'an':''}">${l}. Liga</button>`).join('')}</div><div class="vereine">${L.map(i=>`<button data-a="nverein" data-k="${k}" data-v="${i}" class="${m.c===i?'an':''}">${U.wappen(pw(i),30)}<span>${esc(W.VEREINE[i][1])}<br><span class="nt" style="font-weight:400">Stärke ${vstark(i)?U.komma(vstark(i)):'-'}</span></span></button>`).join('')}</div></div>
${m.c>=0?`<div class="feldz"><span>In welcher Liga willst du mit ${esc(W.VEREINE[m.c][1])} starten?</span>${U.seg('nstart',[[0,'Wie echt'],[1,'1.'],[2,'2.'],[3,'3.'],[4,'4.']],m.liga,`data-k="${k}"`)}</div><div class="feldz"><span>Mannschaft</span>${U.seg('nkader',[['leer','Selbst zusammenstellen'],['echt','Echter Kader']],m.start,`data-k="${k}"`)}<p class="nt">${m.start==='echt'?'Du übernimmst die heutige Mannschaft.':'Du startest ohne Spieler. Vor der ersten Saison sind alle Spieler frei. Geld nach Liga: 150 / 60 / 18 / 6 Millionen Euro (Normal).'}</p></div>`:''}`;};
function neuSeite(){const N=U.neu;let h='';
  if(N.s===0)h=`<div class="feldz"><span>Wie viele Manager spielen an diesem Gerät?</span>${U.seg('nanz',[[1,'1'],[2,'2'],[3,'3'],[4,'4']],N.anz)}<p class="nt">Ab zwei Managern seid ihr nacheinander dran und gebt das Gerät weiter.</p></div><div class="feldz"><span>Schwierigkeit</span>${U.seg('nstufe',[[0,'Leicht'],[1,'Normal'],[2,'Schwer']],N.stufe)}<p class="nt">${['Viel Startgeld, bescheidene Ziele.','Normales Startgeld, faire Ziele.','Wenig Startgeld, hohe Ziele. Dafür 25 % mehr Managerpunkte.'][N.stufe]}</p></div><div class="feldz"><span>Kann der Vorstand dich entlassen?</span>${U.seg('nentl',[[1,'Ja'],[0,'Nein']],N.entl)}<p class="nt">${N.entl?'Verlierst du das Vertrauen des Vorstands, suchst du dir einen neuen Verein.':'Du bleibst, so lange du willst.'}</p></div>`;
  else h=(N.anz>1?`<h2 class="dr" style="margin:0 0 8px">Manager ${N.i+1} von ${N.anz}</h2>`:'')+U.vereinWahl(N.i);
  const m=N.mgr[N.i];const ok=N.s===0||(m&&m.c>=0&&m.n.trim());
  return `<div class="kopf"><button class="zur" data-a="nzur" aria-label="Zurück">‹</button><h1>Neues Spiel</h1></div><div class="start" style="padding-top:14px"><div class="mitte">${h}</div></div><div class="los" style="padding-bottom:calc(10px + var(--sab))"><button class="gr breit" id="nweiter" ${ok?'':'disabled'} data-a="nweiter">${N.s===0?'Weiter':N.i<N.anz-1?'Nächster Manager':'Spiel starten'}</button></div>`;}
U.A.nzur=()=>{const N=U.neu;if(N.s===0)U.neu=null;else if(N.i>0)N.i--;else N.s=0;U.zeichne();};
U.A.nanz=d=>{const N=U.neu;N.anz=+d.v;while(N.mgr.length<N.anz)N.mgr.push(U.neuMgr());N.mgr.length=N.anz;U.zeichne();};
U.A.nstufe=d=>{U.neu.stufe=+d.v;U.zeichne();};U.A.nentl=d=>{U.neu.entl=+d.v;U.zeichne();};U.A.nliga=d=>{U.neu.l=+d.v;U.zeichne();};
U.I.nname=(v,d)=>{const m=U.neu.mgr[+d.k];m.n=v;const b=document.getElementById('nweiter');if(b)b.disabled=!(m.c>=0&&v.trim());if(U.netz&&U.netz.wahl)U.netz.wahl();};
U.A.nverein=d=>{const m=U.neu.mgr[+d.k];m.c=+d.v;U.zeichne();if(U.netz&&U.netz.wahl)U.netz.wahl();};U.A.nstart=d=>{U.neu.mgr[+d.k].liga=+d.v;U.zeichne();if(U.netz&&U.netz.wahl)U.netz.wahl();};U.A.nkader=d=>{U.neu.mgr[+d.k].start=d.v;U.zeichne();if(U.netz&&U.netz.wahl)U.netz.wahl();};
U.A.nweiter=()=>{const N=U.neu;if(N.s===0){N.s=1;N.i=0;U.zeichne();return;}if(N.i<N.anz-1){N.i++;U.zeichne();return;}U.starteNeu();};
U.starteNeu=function(){const N=U.neu;try{localStorage.setItem('wfn-name',N.mgr[0].n.trim());}catch(e){}const s=(crypto.getRandomValues?crypto.getRandomValues(new Uint32Array(1))[0]:Math.floor(Math.random()*4e9))||1;
  const S=W.neuesSpiel({saat:s,mgr:N.mgr.map(m=>({n:m.n.trim(),c:m.c,liga:m.liga===W.VEREINE[m.c][3]?0:m.liga,start:m.start})),stufe:N.stufe,entl:!!N.entl});W.terminBeginn(S);U.neu=null;return U.starteMit(S);};
U.starteMit=function(S){U.oeffne({S:S,ich:0,meine:S.mgr.map((m,i)=>i)});if(U.meine.length>1){U.uebergabe=true;U.zeichne();}U.auto();return S;};
// ---------- Speichern und Laden ----------
let sl=[];
async function ladenListe(){sl=await U.staende();U.zeichne();}
const dat=z=>{const d=new Date(z);return d.toLocaleDateString('de-DE')+', '+d.toLocaleTimeString('de-DE',{hour:'2-digit',minute:'2-digit'});};
U.A.ladenseite=()=>{sl=[];U.blatt('Spielstand laden',()=>liste(false));ladenListe();};
function liste(mitSp){return `${sl.length?sl.map(s=>`<div class="karte" style="padding:9px 12px"><b class="dr">${esc(s.name)}</b><br><span class="nt">${esc(s.mgr)}<br>Saison ${s.saison}, ${esc(s.termin)} · ${dat(s.zeit)}</span><div class="reihe" style="margin-top:7px"><button class="gr klein" data-a="spladen" data-s="${esc(s.slot)}">Laden</button><button class="we klein" data-a="spweg" data-s="${esc(s.slot)}">Löschen</button></div></div>`).join(''):'<p class="nt">Keine Spielstände auf diesem Gerät.</p>'}<label class="we breit klein" style="display:block;cursor:pointer;border-radius:8px">Spielstand-Datei einlesen<input type="file" data-c="spdatei" style="display:none" accept=".wfneu,.json,application/octet-stream,application/gzip"></label>`;}
U.A.spmenu=()=>{sl=[];const m=U.modus==='gast';U.blatt('Speichern und Laden',()=>`<div class="karte"><h2>Speichern</h2><p class="nt">Das Spiel sichert sich nach jedem Spieltag selbst.</p><label class="feldz"><span>Name</span><input type="text" maxlength="30" id="spname" value="${esc(U.S.mgr.map(x=>x.n).join(' und ')+', Saison '+U.S.s)}"></label><div class="reihe"><button class="gr klein" data-a="spneu">Speichern</button><button class="we klein" data-a="spdat">Als Datei sichern</button></div></div>${m?'':`<div class="karte"><h2>Laden</h2>${liste()}</div>`}<button class="ro breit" data-a="hauptmenue">Zum Hauptmenü</button>`);ladenListe();};
U.A.spneu=async()=>{const n=(document.getElementById('spname')||{}).value||'Spielstand';const ok=await U.sichere('s'+Date.now(),n.trim()||'Spielstand');U.toast(ok?'Gespeichert.':'Speichern hat nicht geklappt. Sichere den Spielstand als Datei.',!ok);ladenListe();};
U.A.spdat=async()=>{const d=await U.packe(U.stand());const n='Weltfussball_'+U.S.mgr[0].n.replace(/[^A-Za-z0-9ÄÖÜäöüß]/g,'')+'_Saison'+U.S.s+'.wfneu';const f=new File([d],n,{type:'application/octet-stream'});
  try{if(/iPad|iPhone|iPod/.test(navigator.userAgent)||navigator.maxTouchPoints>1){if(navigator.canShare&&navigator.canShare({files:[f]})){await navigator.share({files:[f]});return;}}}catch(e){if(e&&e.name==='AbortError')return;}
  const a=document.createElement('a');a.href=URL.createObjectURL(f);a.download=n;document.body.appendChild(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(a.href),20000);};
U.I.spdatei=async(v,d,e)=>{const f=e.files&&e.files[0];if(!f)return;try{const b=await f.arrayBuffer();const u=new Uint8Array(b);let t;if(u[0]===0x1f&&u[1]===0x8b)t=await U.entpacke(b);else t=new TextDecoder().decode(b);const x=JSON.parse(t);if(!x.S||!x.S.cl||!x.S.mgr)throw 0;U.oeffne(x);U.auto();U.toast('Spielstand geladen.');}catch(err){U.toast('Diese Datei ist kein Spielstand der neuen Regeln.',true);}};
U.A.spladen=async d=>{const x=await U.hole(d.s);if(!x){U.toast('Dieser Spielstand ist nicht lesbar.',true);return;}if(U.netz&&U.netz.lade){U.netz.lade(x);return;}U.neu=null;U.oeffne(x);if(U.raumFrage)U.raumFrage(x);};
U.A.spweg=d=>U.frage('Diesen Spielstand löschen?','Ja, löschen',async()=>{await U.loesche(d.s);if(U.sinfo&&d.s===U.sinfo.slot)U.sinfo=null;ladenListe();},true);
U.A.hauptmenue=()=>U.frage('Zum Hauptmenü? Das Spiel ist gesichert.','Ja',async()=>{if(U.modus!=='gast')U.auto();if(U.netz)U.netz.ende();U.netz=null;U.modus='lokal';U.seite='start';U.S=null;U.blaetter=[];await start();});
U.A.versionen=()=>U.blatt('Versionen',()=>window.WF_VERSIONEN_FUER('neu').map(v=>`<div class="karte"><h2>Version ${v.v} <span class="nt" style="font-weight:400">${v.d}, ${esc(v.t)}</span></h2><ul style="margin:0;padding-left:20px">${v.p.map(p=>`<li style="margin:4px 0">${esc(p)}</li>`).join('')}</ul></div>`).join(''));
U.A.anleitung=()=>U.blatt('Anleitung',()=>`<p><b>Neue Regeln</b></p><button class="gr breit" style="margin-bottom:9px" data-a="doku" data-v="Anleitung_Neu_Spieler.html">Anleitung für Spieler</button><button class="bl breit" data-a="doku" data-v="Anleitung_Neu_Technik.html">Alle Zahlen und Formeln</button>`);
U.A.doku=d=>{U.blatt('Anleitung',()=>`<iframe src="../anleitung/${d.v}" title="Anleitung" style="width:100%;height:72vh;border:2px solid #000;border-radius:8px;background:#fff"></iframe>`);};
async function start(){U.zeichne();const l=await U.staende();const A=l.filter(s=>s.slot.startsWith('auto-'));U.sinfo=A[0]||null;if(U.seite==='start')U.zeichne();for(const x of A.slice(8))U.loesche(x.slot);}
U.start=start;
window.addEventListener('DOMContentLoaded',()=>{document.body.insertAdjacentHTML('beforeend','<div id="toast" role="status"></div>');start();
  if('serviceWorker' in navigator&&location.protocol==='https:')navigator.serviceWorker.register('../sw.js').catch(()=>{});});
})(window.WF);
