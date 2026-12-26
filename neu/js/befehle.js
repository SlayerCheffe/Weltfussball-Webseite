// Neue Regeln: alle Befehle der Manager, Ereignisse, Trainingslager, Hallenturnier, Erfolge
// Jede Aenderung laeuft ueber W.befehl(S,{b:Name,m:Manager,...}). Gleiche Befehle in gleicher Reihenfolge = gleicher Spielstand auf jedem Geraet.
(function(W){
'use strict';
const {rnd,z,ch,aus,gew,misch,glocke,kl}=W;
const B={};const nein=t=>({ok:false,t:t}),ja=t=>({ok:true,t:t||''});
// noetige Zahlen je Befehl; fehlt eine, wird der Befehl abgelehnt (sonst koennten zwei Geraete auseinanderlaufen)
const ZAHL={auf:'i',preis:'p',verein:'c',wechsel:'r,e',kauf:'i',leihe:'i',liste:'i',leihliste:'i',sofort:'i',entl:'i',verl:'i,j',merk:'i',scout:'i',mangebot:'i,p',antwort:'id',kredit:'p',tilgen:'p',umbau:'n',jprofi:'id',jweg:'id',jugend:'st',training:'st',einzel:'i',lager:'a',trainer:'n',trikot:'n',bande:'n'};
const IMSPIEL=['min','wechsel','mtakt','merk','fertig'];
W.befehl=function(S,q){const f=B[q.b];if(!f)return nein('Unbekannter Befehl '+q.b);const m=S.mgr[q.m];if(!m)return nein('');for(const k in q)if(typeof q[k]==='number'&&!Number.isFinite(q[k]))return nein('');for(const k of (ZAHL[q.b]||'').split(','))if(k&&typeof q[k]!=='number')return nein('');if(S.ph==='spiel'&&!IMSPIEL.includes(q.b))return nein('Gerade läuft ein Spiel.');return f(S,m,q,m?S.cl[m.c]:null)||ja();};
function eigen(S,m,i){const p=S.sp[i];return p&&p.c===m.c?p:null;}
const plan=S=>S.ph==='plan'||S.ph==='nach'||S.ph==='ende';
// ---------- Aufstellung und Taktik ----------
B.auf=(S,m,q)=>{const p=eigen(S,m,q.i);if(!p)return nein('Spieler nicht im Kader.');const x=m.auf.indexOf(q.i);if(x>=0){m.auf.splice(x,1);return ja();}if(!W.fit(p))return nein(W.name(p)+(p.vl>0?' ist verletzt.':' ist gesperrt.'));if(p.p==='T'){const t=m.auf.find(i=>S.sp[i].p==='T');if(t!==undefined)m.auf.splice(m.auf.indexOf(t),1);}if(m.auf.length>=11)return nein('Es stehen schon 11 Spieler auf dem Platz. Nimm zuerst einen heraus.');m.auf.push(q.i);return ja();};
const torw=(S,m,q)=>{const L=W.kader(S,m.c).filter(W.fit);if((L.length<11||!L.some(p=>p.p==='T'))&&W.eigenesSpiel(S,q.m))W.notSpieler(S,q.m);};
B.beste=(S,m,q)=>{torw(S,m,q);const L=W.kader(S,m.c);let b=null;for(const s of (q.sys?[q.sys]:Object.keys(W.SYS))){const a=W.besteElf(S,L,s);const w=W.werte(S,a,{});if(!b||w.O+w.D>b[0]+0.001)b=[w.O+w.D,a];}if(b)m.auf=b[1];if(m.auf.length<11)return nein('Dafür hast du zu wenige gesunde Spieler: '+m.auf.length+' von 11 aufgestellt.');return ja('Beste Elf aufgestellt.');};
B.frisch=(S,m,q)=>{torw(S,m,q);const L=W.kader(S,m.c);const f=p=>W.eff(p)-(p.k<82?(82-p.k)*0.09:0);let b=null;for(const s of Object.keys(W.SYS)){const a=W.besteElf(S,L,s,f);const w=W.werte(S,a,{});if(!b||w.O+w.D>b[0]+0.001)b=[w.O+w.D,a];}if(b)m.auf=b[1];if(m.auf.length<11)return nein('Dafür hast du zu wenige gesunde Spieler: '+m.auf.length+' von 11 aufgestellt.');return ja('Frische Elf aufgestellt, müde Spieler bekommen eine Pause.');};
// Stammelf merken und wieder aufstellen
B.stamm=(S,m,q)=>{if(q.v==='merk'){if(m.auf.length<11)return nein('Stell zuerst elf Spieler auf.');m.stamm=m.auf.slice();return ja('Stammelf gemerkt.');}const a=(m.stamm||[]).filter(i=>S.sp[i]&&S.sp[i].c===m.c&&W.fit(S.sp[i]));if(a.length<7)return nein('Es ist keine Stammelf gemerkt.');m.auf=a;W.aufPruefen(S,q.m);const n=m.auf.filter(i=>!a.includes(i)).length;return ja(n?'Stammelf aufgestellt, '+n+(n===1?' Spieler':' Spieler')+' ersetzt.':'Stammelf aufgestellt.');};
B.takt=(S,m,q)=>{if(q.ein)m.ein=q.ein;if(q.aus!==undefined)m.aus=q.aus;if(q.spw)m.spw=q.spw;if(q.pra!==undefined)m.pra=q.pra;if(q.kap!==undefined)m.kap=q.kap;if(q.elf!==undefined)m.elf=q.elf;if(q.auto!==undefined)m.auto=!!q.auto;return ja();};
B.preis=(S,m,q)=>{const a=q.a||'L';m.pr[a]=kl(Math.round(q.p),1,150);return ja();};
// ---------- Kaderwahl: am Anfang der ersten Saison sind alle Spieler frei ----------
W.inWahl=(S,c)=>{const i=W.mgrVon(S,c);return i>=0&&!!S.mgr[i].wahl&&S.s===1&&W.KAL[S.t].a==='So';};
const interesse0=W.interesse,abloese0=W.abloese;
W.interesse=(S,p,c)=>interesse0(S,p,c)||(W.inWahl(S,c)?1:0);
W.abloese=(S,p,c)=>c!==undefined&&W.inWahl(S,c)&&p.c>=0?Math.min(abloese0(S,p,c),W.marktwert(p)):abloese0(S,p,c);
// ---------- Co-Trainer: Kader auffuellen und im Einfach-Modus den Rest erledigen ----------
const SOLL={T:2,A:6,M:6,S:4};
B.fuellen=(S,m,q,c)=>{if(!plan(S))return nein('Gerade nicht möglich.');let n=0;
  for(let lauf=0;lauf<18;lauf++){const L=W.kader(S,m.c);const offen=Object.keys(SOLL).map(k=>[k,SOLL[k]-L.filter(p=>p.p===k).length]).filter(x=>x[1]>0);if(!offen.length)break;offen.sort((a,b)=>b[1]/SOLL[b[0]]-a[1]/SOLL[a[0]]);
    const rest=offen.reduce((a,x)=>a+x[1],0);const je=Math.max(0,c.g-m.sta*0.12)/rest;const pos=offen[0][0];let best=null,bw=-1,bp=0;
    for(const p of S.sp){if(!p||p.p!==pos||p.c===m.c||p.nc||p.lv!==undefined||p.ke||(p.c>=0&&W.mgrVon(S,p.c)>=0)||!W.interesse(S,p,m.c))continue;const F=W.abloese(S,p,m.c);const pr=F===0?W.handgeld(p):F;if(pr>je)continue;const w=W.genau(p)*1000-p.a*8-pr/je*5;if(w>bw){bw=w;best=p;bp=F;}}
    if(!best)break;const g=W.vertrag(S,best,m.c,2);const hand=bp===0?W.handgeld(best):0;W.transfer(S,best,m.c,bp,{j:2,g:g,hand:hand});n++;}
  return n?ja(n+' Spieler verpflichtet.'):nein('Der Kader ist schon groß genug oder das Geld reicht nicht.');};
B.einfach=(S,m,q)=>{m.einfach=!!q.an;return ja();};
function cotrainer(S,mi){const m=S.mgr[mi],c=S.cl[m.c];const tu=(b,o)=>B[b](S,m,Object.assign({m:mi},o||{}),S.cl[m.c]);
  const best=L=>L.reduce((a,x,i)=>a<0||x.b>L[a].b?i:a,-1);
  if(!m.trikot&&m.trA&&m.trA.length)tu('trikot',{n:best(m.trA)});
  while(m.bande.length<3&&m.baA&&m.baA.length)tu('bande',{n:best(m.baA)});
  if(!c.tr){const n=S.tr.map((t,i)=>i).filter(i=>S.tr[i]&&W.NIV[S.tr[i].s]*0.85<=c.ru+22&&S.tr[i].g<Math.max(1e5,c.g*0.2)).sort((a,b)=>S.tr[b].s-S.tr[a].s)[0];if(n!==undefined)tu('trainer',{n:n});}
  else if(c.tr.j<=1&&(S.ph==='ende'||W.KAL[S.t].a==='L'&&W.KAL[S.t].n>=30))tu('trverl',{j:2});
  m.tr=2;
  if(S.ph==='ende'||W.KAL[S.t].a==='L'&&W.KAL[S.t].n>=28){const L=W.kader(S,m.c).slice().sort((a,b)=>W.roh(b)-W.roh(a)).slice(0,18);for(const p of L)if(p.j===1&&!p.ke&&!p.nc&&p.lv===undefined)tu('verl',{i:p.i,j:2});}
  if(S.ph==='plan'){tu('frisch');W.aufPruefen(S,mi);}}
// ---------- Weiter / Fertig ----------
B.fertig=(S,m,q)=>{if(m.einfach&&q.an!==false&&(S.ph==='plan'||S.ph==='ende'))cotrainer(S,q.m);if(S.ph==='plan'){if(q.an===false){m.f=false;return ja();}const sp=W.eigenesSpiel(S,q.m);if(sp){const g=m.auf.filter(i=>S.sp[i]&&S.sp[i].c===m.c&&W.fit(S.sp[i]));if(g.length<7||!g.some(i=>S.sp[i].p==='T'))W.aufPruefen(S,q.m);const a=m.auf.filter(i=>{const p=S.sp[i];return p&&p.c===m.c&&W.fit(p);});if(a.length<7)return nein('Du brauchst mindestens 7 Spieler.');if(a.filter(i=>S.sp[i].p==='T').length!==1)return nein('Du brauchst genau einen Torwart.');}
    m.f=true;if(S.mgr.every(x=>x.f)){const k=W.KAL[S.t].a;if(S.mgr.some((x,i)=>W.eigenesSpiel(S,i))||W.paarungen(S).length){W.tagStart(S);}else W.vorran(S);}return ja();}
  if(S.ph==='nach'){m.f=true;if(S.mgr.every(x=>x.f)){for(const x of S.mgr)if(x.raus&&x.neu)return nein('Such dir zuerst einen neuen Verein aus.');W.vorran(S);}return ja();}
  if(S.ph==='ende'){if(m.raus&&m.neu)return nein('Such dir zuerst einen neuen Verein aus.');m.f=true;if(S.mgr.every(x=>x.f))W.neueSaison(S);return ja();}
  return nein('Gerade läuft ein Spiel.');};
B.min=(S,m,q)=>{if(S.ph!=='spiel')return nein('');W.tick(S,kl(q.n||1,1,400));return ja();};
B.verein=(S,m,q)=>{const L=(m.neu||[]).concat(m.neuA||[]);if(!L.includes(q.c))return nein('Dieser Verein hat kein Angebot gemacht.');if(S.ph==='spiel')return nein('Nicht während eines Spiels.');W.vereinWechseln(S,q.m,q.c);m.neuA=null;return ja('Willkommen bei '+S.cl[q.c].n+'!');};
B.bleiben=(S,m)=>{m.neuA=null;return ja();};
// ---------- im Spiel ----------
function meinSpiel(S,mi){for(const L of S.live||[])for(const s of [0,1])if(L.tk[s].m===mi)return [L,s];return null;}
W.meinSpiel=meinSpiel;
B.wechsel=(S,m,q)=>{const x=meinSpiel(S,q.m);if(!x||S.ph!=='spiel')return nein('Es läuft kein Spiel.');const [L,s]=x;if(L.sub[s]>=5)return nein('Du hast schon 5-mal gewechselt.');if(!W.wechsel(S,L,s,q.r,q.e))return nein('Dieser Wechsel geht nicht.');L.tk[s].auto=0;return ja();};
B.mtakt=(S,m,q)=>{const x=meinSpiel(S,q.m);if(!x)return nein('');const t=x[0].tk[x[1]];if(q.ein)t.ein=q.ein;if(q.aus!==undefined)t.aus=q.aus;if(q.spw)t.spw=q.spw;if(q.auto!==undefined)t.auto=q.auto?1:0;W.liveWerte(S,x[0]);return ja();};
// ---------- Transfers ----------
B.kauf=(S,m,q,c)=>{if(!plan(S))return nein('Gerade nicht möglich.');const p=S.sp[q.i];if(!p||p.c===m.c)return nein('Dieser Spieler ist nicht zu haben.');if(p.nc)return nein(W.name(p)+' hat schon einen neuen Verein.');if(p.lv!==undefined)return nein(W.name(p)+' ist ausgeliehen.');if(p.ke)return nein(W.name(p)+' beendet bald seine Karriere.');if(W.mgrVon(S,p.c)>=0)return nein('Er spielt beim anderen Manager. Mach dort ein Angebot.');if((m.sperr[q.i]||0)>S.t+100*S.s)return nein('Der Verein will gerade nicht mehr verhandeln.');
  const j=kl(q.j||2,1,4);const g=W.vertrag(S,p,m.c,j);if(!g)return nein(W.name(p)+' hat kein Interesse an deinem Verein. Dein Ruf ist zu klein.');const F=W.abloese(S,p,m.c);const hand=F===0?W.handgeld(p):0;const b=F===0?0:Math.round(q.p===undefined?F:q.p);
  if(c.g<b+hand)return nein('Du hast zu wenig Geld. Nötig: '+W.eur(b+hand)+'.');
  if(b<F){const r=b/F;const w=r>=0.95?0.62:r>=0.9?0.4:r>=0.85?0.22:r>=0.8?0.1:0;if(!ch(S,w)){m.sperr[q.i]=S.t+100*S.s+3;return nein((p.c>=0?S.cl[p.c].kn:'Er')+' lehnt ab. Verlangt werden '+W.eur(F)+'. Neue Verhandlung erst in ein paar Tagen.');}}
  const spaet=W.nachHinrunde(S)&&p.c>=0;W.transfer(S,p,m.c,b,{j:j,g:g,hand:hand});return ja(W.name(p)+(spaet?' kommt zur neuen Saison.':' ist jetzt dein Spieler!'));};
B.leihe=(S,m,q,c)=>{if(!plan(S))return nein('Gerade nicht möglich.');const p=S.sp[q.i];if(!p||!p.lp||p.nc||p.c<0)return nein('Dieser Spieler wird nicht verliehen.');if(W.nachHinrunde(S))return nein('Leihen geht nur bis zum 17. Spieltag.');if(W.mgrVon(S,p.c)>=0)return nein('Frag den anderen Manager.');if(W.NIV[p.s]-c.ru>25)return nein(W.name(p)+' will nicht zu deinem Verein.');const g=W.leihGebuehr(p);if(c.g<g)return nein('Du hast zu wenig Geld. Nötig: '+W.eur(g)+'.');W.verleihe(S,p,m.c,g);return ja(W.name(p)+' ist bis Saisonende ausgeliehen.');};
B.liste=(S,m,q)=>{const p=eigen(S,m,q.i);if(!p)return nein('');if(p.lv!==undefined)return nein('Ein ausgeliehener Spieler gehört dir nicht.');if(p.nc)return nein('Sein Wechsel steht schon fest.');if(p.tl&&(q.st===undefined||q.st===null)){delete p.tl;return ja(W.name(p)+' steht nicht mehr auf der Transferliste.');}const neu=!p.tl;const st=kl(q.st===undefined||q.st===null?1:q.st,0,2);p.tl={st:st,p:W.rund(W.marktwert(p)*[0.88,1,1.15][st])};delete p.lp;if(neu)p.k=Math.max(40,p.k-15);return ja(neu?W.name(p)+' steht auf der Transferliste und verliert 15 Kraft.':'Preis geändert.');};
B.leihliste=(S,m,q)=>{const p=eigen(S,m,q.i);if(!p||p.lv!==undefined||p.nc)return nein('');if(W.nachHinrunde(S))return nein('Verleihen geht nur bis zum 17. Spieltag.');if(p.lp)delete p.lp;else{p.lp=1;delete p.tl;}return ja(p.lp?W.name(p)+' steht auf der Leihliste.':W.name(p)+' steht nicht mehr auf der Leihliste.');};
B.sofort=(S,m,q)=>{if(!plan(S))return nein('Gerade nicht möglich.');const p=eigen(S,m,q.i);if(!p||p.lv!==undefined||p.nc)return nein('Dieser Spieler kann nicht verkauft werden.');if(W.kader(S,m.c).length<=14)return nein('Du brauchst mindestens 14 Spieler.');const b=W.rund(W.marktwert(p)*0.5);const L=S.cl.filter(c=>c.l!==5&&c.i!==m.c&&W.mgrVon(S,c.i)<0&&c.k.length<27);L.sort((a,b2)=>Math.abs((a.w||5)-W.roh(p))-Math.abs((b2.w||5)-W.roh(p))||a.i-b2.i);const c=aus(S,L.slice(0,12));c.g+=b;W.transfer(S,p,c.i,b,{j:2,sofort:!W.nachHinrunde(S)});return ja('Verkauft an '+c.kn+' für '+W.eur(b)+'.');};
B.entl=(S,m,q)=>{const p=eigen(S,m,q.i);if(!p||p.lv!==undefined)return nein('');if(W.kader(S,m.c).length<=14)return nein('Du brauchst mindestens 14 Spieler.');const k=W.rund(p.g*Math.max(1,p.j)*0.3);W.buch(S,q.m,'Sonstiges',-k);W.freigeben(S,p);return ja(W.name(p)+' ist entlassen. Abfindung: '+W.eur(k)+'.');};
B.verl=(S,m,q)=>{const p=eigen(S,m,q.i);if(!p)return nein('');if(p.lv!==undefined)return nein('Er gehört einem anderen Verein.');if(p.ke)return nein(W.name(p)+' beendet nach diesem Vertrag seine Karriere.');if(p.nc)return nein(W.name(p)+' hat schon bei einem anderen Verein unterschrieben.');const j=kl(q.j,1,4);if(!W.interesse(S,Object.assign({},p,{c:-1}),m.c))return nein(W.name(p)+' will nicht verlängern. Er möchte zu einem größeren Verein.');p.g=W.vertragNeu(S,p,j);p.j=j+(S.ph==='ende'?1:0);if(S.ph!=='ende')p.j=j;return ja(W.name(p)+' hat verlängert: '+j+(j===1?' Jahr':' Jahre')+', '+W.eur(p.g)+' je Saison.');};
B.merk=(S,m,q)=>{const x=m.merk.indexOf(q.i);if(x>=0)m.merk.splice(x,1);else m.merk.push(q.i);return ja(x>=0?'Von der Merkliste genommen.':'Auf der Merkliste.');};
B.scout=(S,m,q,c)=>{const p=S.sp[q.i];if(!p||m.tf[q.i])return nein('');const k=[2e5,1e5,5e4,2e4,1e4,1e4][c.l];if(c.g<k)return nein('Du hast zu wenig Geld.');W.buch(S,q.m,'Sonstiges',-k);m.tf[q.i]=S.s;return ja('Dein Scout meldet: '+W.name(p)+' hat '+['','kleines','mittleres','riesiges'][p.l]+' Talent. Er kann ungefähr Stärke '+W.kl(Math.floor((p.po||p.s)+0.1),p.s,9)+' erreichen.');};
B.mangebot=(S,m,q,c)=>{const p=S.sp[q.i];const v=p?W.mgrVon(S,p.c):-1;if(v<0||v===q.m)return nein('');if(p.nc||p.lv!==undefined)return nein('Dieser Spieler ist nicht zu haben.');if(q.art==='leihe'&&W.nachHinrunde(S))return nein('Leihen geht nur bis zum 17. Spieltag.');if(c.g<q.p)return nein('Du hast zu wenig Geld.');const g=S.mgr[v];g.ang=g.ang.filter(a=>!(a.i===q.i&&a.mv===q.m));g.ang.push({id:W.neuId(S),typ:q.art==='leihe'?'ml':'mk',i:q.i,mv:q.m,von:m.c,b:Math.max(0,Math.round(q.p)),j:kl(q.j||2,1,4),bis:S.t+3});return ja('Dein Angebot liegt jetzt bei '+g.n+'.');};
B.antwort=(S,m,q,c)=>{const a=m.ang.find(x=>x.id===q.id);if(!a)return nein('Das Angebot gilt nicht mehr.');m.ang=m.ang.filter(x=>x!==a);const p=a.i!==undefined?S.sp[a.i]:null;
  if(a.typ==='x')return ja(W.EREIG[a.k][q.ja?'ja':'nein'](S,q.m,a)||'');
  if(!p||p.c!==m.c)return nein('Der Spieler ist nicht mehr da.');
  if(a.typ==='kauf'){if(!q.ja)return ja('Angebot abgelehnt.');if(W.kader(S,m.c).length<=14)return nein('Du brauchst mindestens 14 Spieler.');W.transfer(S,p,a.von,a.b,{j:z(S,2,4)});return ja(W.name(p)+' ist für '+W.eur(a.b)+' verkauft.'+(p.nc?' Er bleibt bis Saisonende.':''));}
  if(a.typ==='leihe'){if(!q.ja)return ja('Angebot abgelehnt.');if(W.kader(S,m.c).length<=14)return nein('Du brauchst mindestens 14 Spieler.');W.verleihe(S,p,a.von,a.b);return ja(W.name(p)+' ist bis Saisonende verliehen.');}
  const k=S.mgr[a.mv];if(!q.ja){W.melde(S,'M',m.n+' lehnt dein Angebot für '+W.name(p)+' ab.',{m:a.mv,w:1});return ja('Abgelehnt.');}
  if(S.cl[k.c].g<a.b)return nein(k.n+' hat nicht mehr genug Geld.');if(W.kader(S,m.c).length<=14)return nein('Du brauchst mindestens 14 Spieler.');
  if(a.typ==='mk')W.transfer(S,p,k.c,a.b,{j:a.j,g:W.gehaltWunsch(p)});else W.verleihe(S,p,k.c,a.b);W.melde(S,'M',m.n+' nimmt dein Angebot für '+W.name(p)+' an.',{m:a.mv,gut:1});return ja('Angenommen.');};
// ---------- Geld ----------
B.kredit=(S,m,q)=>{const x=W.kreditMax(S,q.m)-m.sch;const b=Math.min(Math.round(q.p),x);if(b<=0)return nein('Mehr Kredit bekommst du nicht.');m.sch+=b;S.cl[m.c].g+=b;return ja('Kredit über '+W.eur(b)+' erhalten.');};
B.tilgen=(S,m,q,c)=>{const b=Math.min(Math.round(q.p),m.sch,Math.max(0,c.g));if(b<=0)return nein('Dafür fehlt das Geld.');m.sch-=b;c.g-=b;return ja(W.eur(b)+' getilgt.');};
// Einmal je Saison beim Vorstand um Geld bitten
W.BITTE=[0,6e6,2e6,6e5,2e5];W.bitteChance=function(m){return kl(0.05+m.ver/100*0.85,0.05,0.9);};
B.bitte=(S,m,q,c)=>{if(!plan(S))return nein('Gerade nicht möglich.');if(m.bitte===S.s)return nein('Der Vorstand redet erst in der nächsten Saison wieder über Geld.');m.bitte=S.s;const b=W.BITTE[c.l]||0;if(ch(S,W.bitteChance(m))){W.buch(S,q.m,'Sonstiges',b);m.ver=kl(m.ver-6,0,100);return ja('Der Vorstand gibt dir '+W.eur(b)+'. Dafür erwartet er jetzt mehr von dir.');}m.ver=kl(m.ver-10,0,100);return {ok:true,t:'Der Vorstand lehnt ab und ist verärgert.',s:1};};
B.cheat=(S,m,q,c)=>{c.g=Math.min(c.g+1e8,2e9);m.cheat=(m.cheat|0)+1;S.cheat=1;return ja('100.000.000 € geschummelt.');};
B.bau=(S,m,q,c)=>{const a=Math.max(0,Math.round((q.steh||0)/1000)*1000),b=Math.max(0,Math.round((q.sitz||0)/1000)*1000);if(!a&&!b)return nein('Wähle aus, was gebaut werden soll.');let g=c.st.sitz+c.st.steh;for(const x of c.st.bau)g+=x.steh+x.sitz;if(g+a+b>W.MAXPLATZ)return nein('Mehr als 100.000 Plätze sind nicht erlaubt.');if(c.st.bau.length)return nein('Es wird schon gebaut.');const k=W.bauPreis(S,m.c,a,b);if(c.g<k)return nein('Du hast zu wenig Geld. Nötig: '+W.eur(k)+'.');W.buch(S,q.m,'Stadionbau',-k);c.st.bau.push({steh:a,sitz:b,t:W.bauZeit(a+b)});return ja('Der Bau beginnt und dauert '+W.bauZeit(a+b)+' Spieltage.');};
B.umbau=(S,m,q,c)=>{const n=Math.min(c.st.steh,Math.round(q.n/1000)*1000);if(n<=0)return nein('Keine Stehplätze zum Umbauen.');if(c.st.bau.length)return nein('Es wird schon gebaut.');const k=Math.round(n*800*(c.st.sitz+c.st.steh>60000?1.6:1));if(c.g<k)return nein('Du hast zu wenig Geld. Nötig: '+W.eur(k)+'.');W.buch(S,q.m,'Stadionbau',-k);c.st.steh-=n;c.st.bau.push({steh:0,sitz:n,t:W.bauZeit(n)});return ja(W.pkt(n)+' Stehplätze werden zu Sitzplätzen. Dauer: '+W.bauZeit(n)+' Spieltage.');};
B.abriss=(S,m,q,c)=>{const a=Math.min(c.st.steh,q.steh||0),b=Math.min(c.st.sitz,q.sitz||0);if(!a&&!b)return nein('');const k=(a+b)*60;if(c.g<k)return nein('Du hast zu wenig Geld.');W.buch(S,q.m,'Stadionbau',-k);c.st.steh-=a;c.st.sitz-=b;return ja('Abgerissen.');};
B.gel=(S,m,q,c)=>{const l=m.gel[q.a];if(l===undefined||l>=5)return nein('Mehr geht nicht.');const k=W.gelKosten(q.a,l);if(c.g<k)return nein('Du hast zu wenig Geld. Nötig: '+W.eur(k)+'.');W.buch(S,q.m,'Gelände',-k);m.gel[q.a]++;return ja(W.GEL[q.a].n+' ist jetzt auf Stufe '+m.gel[q.a]+'.');};
B.jugend=(S,m,q)=>{m.jb=kl(q.st,0,4);return ja();};
B.trikot=(S,m,q)=>{const a=m.trA&&m.trA[q.n];if(!a||m.trikot)return nein('');m.trikot=a;m.trA=null;W.buch(S,q.m,'Trikotwerbung',a.b);return ja(a.f+' wirbt auf deinem Trikot.');};
B.bande=(S,m,q)=>{const a=m.baA&&m.baA[q.n];if(!a||m.bande.length>=3)return nein('');m.baA.splice(q.n,1);m.bande.push(a);W.buch(S,q.m,'Bandenwerbung',a.b);return ja(a.f+' wirbt an deiner Bande.');};
B.sname=(S,m,q,c)=>{const a=m.naA;if(!a||m.sname)return nein('');a.alt=c.st.n;m.sname=a;c.st.n=a.f;m.naA=null;W.buch(S,q.m,'Stadionname',a.b);c.ft=kl(c.ft-8,0,100);return ja('Dein Stadion heißt jetzt '+a.f+'.');};
// ---------- Jugend, Training, Trainer ----------
B.jprofi=(S,m,q,c)=>{const y=m.jug.find(x=>x.id===q.id);if(!y)return nein('');m.jug=m.jug.filter(x=>x!==y);const p=W.neuSpieler(S,{v:y.v,n:y.n,nat:y.nat,p:y.p,s:y.s,t:y.t,a:y.a,l:y.l,ei:y.ei,po:Math.max(y.po||y.s,y.s+0.2)});p.c=m.c;p.j=3;p.g=W.gehaltWunsch(p);p.jc=m.c;c.k.push(p.i);m.zu.push(p.i);return ja(W.name(p)+' ist jetzt Profi.');};
B.jweg=(S,m,q)=>{m.jug=m.jug.filter(x=>x.id!==q.id);return ja();};
B.training=(S,m,q)=>{m.tr=kl(q.st,1,3);return ja();};
B.einzel=(S,m,q)=>{const x=m.ez.indexOf(q.i);if(x>=0){m.ez.splice(x,1);return ja();}if(!eigen(S,m,q.i))return nein('');if(m.ez.length>=3)return nein('Einzeltraining geht für höchstens 3 Spieler.');m.ez.push(q.i);return ja();};
W.LAGER=[null,{n:'Sporthotel',k:1,g:0},{n:'Südtirol',k:2.2,g:0.1},{n:'Spanien',k:4,g:0.2}];
W.lagerKosten=function(S,mi,a){return W.rund([0,4e5,16e4,55e3,2e4][S.cl[S.mgr[mi].c].l]*W.LAGER[a].k);};
B.lager=(S,m,q,c)=>{const L=W.LAGER[q.a];if(!L||!plan(S))return nein('Gerade nicht möglich.');if(W.KAL[S.t].a==='L'&&W.KAL[S.t].n<4)return nein('Ein Trainingslager geht in der Sommerpause, in der Winterpause und ab dem 4. Spieltag.');if(m.lager.length>=2)return nein('Höchstens 2 Trainingslager je Saison.');if(m.lager.includes(S.t))return nein('In dieser Woche warst du schon im Trainingslager.');const k=W.lagerKosten(S,q.m,q.a);if(c.g<k)return nein('Du hast zu wenig Geld. Nötig: '+W.eur(k)+'.');W.buch(S,q.m,'Trainingslager',-k);m.lager.push(S.t);const E=[];
  for(const p of W.kader(S,m.c)){if(p.p==='T'||p.vl>0)continue;const r=[];for(let i=0;i<3;i++){if(p.vl>0){r.push(0);continue;}const x=rnd(S)*(1-L.g*0.25)+L.g*0.25;const e=x<0.012?1:x<0.05?2:x<0.19?3:x<0.62?4:5;r.push(e);const [dt,dk]=[[0,0],[-3,-10],[-2,-5],[0,5],[2.5,10],[5,15]][e];p.t=Math.min(199,Math.max(60,p.t+dt));p.k=kl(p.k+dk,40,100);if(e===1){p.vl=z(S,1,2);p.vt=1;}}E.push([W.kurz(p),p.p,r]);}
  m.lagerE={n:L.n,e:E,t:S.t,s:S.s};W.aufPruefen(S,q.m);return ja('Trainingslager in '+L.n+' beendet.');};
W.LAGERTXT=['','Verletzt','Leichte Verletzung','Keine Verbesserung','Gute Einstellung','Starke Einstellung'];
B.trainer=(S,m,q,c)=>{const t=S.tr[q.n];if(!t)return nein('');if(W.NIV[t.s]*0.85>c.ru+22)return nein(W.name(t)+' hat kein Interesse an deinem Verein.');const ab=c.tr?W.rund(c.tr.g*0.5):0;if(c.g<ab)return nein('Du hast zu wenig Geld für die Abfindung.');if(ab)W.buch(S,q.m,'Trainer',-ab);S.tr.splice(q.n,1);if(c.tr){c.tr.j=z(S,1,3);S.tr.push(c.tr);}t.j=kl(q.j||2,1,3);t.g=W.trGehalt(t.s);c.tr=t;return ja(W.name(t)+' ist dein neuer Trainer.');};
B.trverl=(S,m,q,c)=>{if(!c.tr)return nein('');c.tr.j=kl(q.j||2,1,3)+(S.ph==='ende'?1:0);c.tr.g=W.trGehalt(c.tr.s);return ja('Vertrag mit '+W.name(c.tr)+' verlängert.');};
// ---------- Hallenmasters in der Winterpause ----------
B.halle=(S,m,q,c)=>{const h=m.halle;if(!h||h.fertig)return nein('');if(!q.ja){h.fertig=1;return ja('Du hast abgesagt. Deine Spieler ruhen sich aus.');}
  const T=[m.c].concat(misch(S,S.cl.filter(x=>x.l>=1&&x.l<=3&&W.mgrVon(S,x.i)<0&&Math.abs((x.w||5)-(c.w||5))<2.6).map(x=>x.i)).slice(0,7));if(T.length<8)return nein('Das Turnier fällt aus.');let R=misch(S,T);const lauf=[];const nm=['Viertelfinale','Halbfinale','Endspiel'];let r=0;let raus=-1;
  while(R.length>1){const n=[];for(let i=0;i<R.length;i+=2){const a=R[i],b=R[i+1];const d=kl((S.cl[a].w||5)-(S.cl[b].w||5),-3,3);let x=z(S,1,6)+Math.max(0,Math.round(d*0.8+glocke(S))),y=z(S,1,6)+Math.max(0,Math.round(-d*0.8+glocke(S)));let e='';if(x===y){e=' n. S.';if(ch(S,0.5))x++;else y++;}const w=x>y?a:b;if(a===m.c||b===m.c){lauf.push(nm[r]+': '+S.cl[a].kn+' - '+S.cl[b].kn+' '+x+':'+y+e);if(w!==m.c)raus=r;}n.push(w);}R=n;r++;}
  const g=raus<0?h.p*2:raus===2?h.p:raus===1?Math.round(h.p*0.5):Math.round(h.p*0.25);W.buch(S,q.m,'Prämien',g);const F=W.kader(S,m.c).filter(p=>W.fit(p));for(const p of F){p.k=Math.max(40,p.k-z(S,2,6));p.t=Math.min(199,p.t+1.5);}let v='';if(ch(S,0.3)){const p=aus(S,F);p.vl=z(S,1,4);p.vt=1;v=' '+W.name(p)+' hat sich verletzt ('+p.vl+(p.vl===1?' Woche).':' Wochen).');}c.ft=kl(c.ft+(raus<0?6:raus===2?3:1),0,100);if(raus<0)m.bil.ti.push([S.s,'Hallenmasters',m.c]);h.fertig=1;h.lauf=lauf;h.g=g;W.aufPruefen(S,q.m);return ja((raus<0?'Du gewinnst das Hallenmasters!':'Aus im '+nm[raus]+'.')+' Prämie: '+W.eur(g)+'.'+v);};
// ---------- Ereignisse mit Entscheidung ----------
const alle=(S,mi,f)=>{for(const p of W.kader(S,S.mgr[mi].c))f(p);};
const kraft=(S,mi,d)=>alle(S,mi,p=>{p.k=kl(p.k+d,40,100);});
const fan=(S,mi,d)=>{const c=S.cl[S.mgr[mi].c];c.ft=kl(c.ft+d,0,100);};
const geld=(S,mi,b)=>W.buch(S,mi,'Sonstiges',b);
W.EREIG={
 bus:{t:e=>'Dein größter Fanclub möchte mit Bussen zum nächsten Auswärtsspiel fahren und bittet um '+W.eur(e.b)+'.',ja:(S,i,e)=>{geld(S,i,-e.b);fan(S,i,4);return 'Die Fans danken es dir.';},nein:(S,i)=>{fan(S,i,-1);}},
 konzert:{t:e=>'Eine Band will in deinem Stadion auftreten und zahlt '+W.eur(e.b)+' Miete. Der Rasen leidet: Alle Spieler verlieren 3 Kraft.',ja:(S,i,e)=>{geld(S,i,e.b);kraft(S,i,-3);return 'Das Konzert war ausverkauft.';},nein:()=>''},
 rasen:{t:e=>'Dein Trainingsrasen ist kaputt. Ein neuer kostet '+W.eur(e.b)+'. Ohne neuen Rasen droht eine Verletzung.',ja:(S,i,e)=>{geld(S,i,-e.b);return 'Der neue Rasen liegt.';},nein:(S,i)=>{if(ch(S,0.45)){const L=W.kader(S,S.mgr[i].c).filter(p=>W.fit(p));const p=aus(S,L);if(p){p.vl=2;p.vt=1;return W.name(p)+' hat sich im Training verletzt (2 Wochen).';}}return 'Diesmal ist nichts passiert.';}},
 schule:{t:()=>'Eine Schule lädt deine Mannschaft zu einer Autogrammstunde ein. Das kostet 1 Kraft.',ja:(S,i)=>{kraft(S,i,-1);fan(S,i,3);if(ch(S,0.18)){const y=W.jugendSpieler(S,S.cl[S.mgr[i].c],0.5);S.mgr[i].jug.push(y);return 'Dabei fällt '+W.name(y)+' auf: Er spielt jetzt in deiner Jugend.';}return 'Die Kinder waren begeistert.';},nein:(S,i)=>{fan(S,i,-1);}},
 lehrgang:{w:(S,i)=>S.cl[S.mgr[i].c].tr&&S.cl[S.mgr[i].c].tr.s<9,t:e=>'Dein Trainer möchte einen Lehrgang besuchen. Kosten: '+W.eur(e.b)+'.',ja:(S,i,e)=>{geld(S,i,-e.b);const t=S.cl[S.mgr[i].c].tr;if(t&&ch(S,0.35)){t.s++;t.g=W.trGehalt(t.s);return 'Es hat sich gelohnt: Trainerstärke '+t.s+'.';}return 'Er kommt mit ein paar neuen Ideen zurück, wird aber nicht stärker.';},nein:()=>''},
 dorf:{t:e=>'Dein Jugendtrainer hat auf einem Dorfplatz einen Jungen gesehen, der alle austrickst. Probetraining und Handgeld kosten '+W.eur(e.b)+'.',ja:(S,i,e)=>{geld(S,i,-e.b);if(ch(S,0.6)){const y=W.jugendSpieler(S,S.cl[S.mgr[i].c],0.7);y.l=ch(S,0.4)?3:2;y.po=W.potWurf(S,y.l);S.mgr[i].jug.push(y);return W.name(y)+' ('+W.POS[y.p]+', Talent '+W.TALENT[y.l]+') spielt jetzt in deiner Jugend.';}return 'Leider war es nur ein guter Tag. Er kommt nicht infrage.';},nein:()=>''},
 doku:{t:e=>'Ein Fernsehsender möchte eine Woche lang bei dir drehen und zahlt '+W.eur(e.b)+'. Das lenkt ab: Alle verlieren 2 Kraft.',ja:(S,i,e)=>{geld(S,i,e.b);kraft(S,i,-2);fan(S,i,1);return 'Die Sendung war ein Erfolg.';},nein:()=>''},
 spende:{t:e=>'Das Kinderkrankenhaus in deiner Stadt bittet um eine Spende von '+W.eur(e.b)+'.',ja:(S,i,e)=>{geld(S,i,-e.b);fan(S,i,5);const m=S.mgr[i];m.ver=kl(m.ver+2,0,100);return 'Eine gute Tat. Fans und Vorstand sind stolz.';},nein:()=>''},
 mental:{t:e=>'Ein Mentaltrainer bietet für '+W.eur(e.b)+' eine Woche mit deiner Mannschaft an.',ja:(S,i,e)=>{geld(S,i,-e.b);alle(S,i,p=>{p.t=Math.min(199,p.t+2);});return 'Alle Spieler bekommen 2 Technik.';},nein:()=>''},
 essen:{t:e=>'Eine Ernährungsberaterin will den Speiseplan umstellen. Kosten: '+W.eur(e.b)+'.',ja:(S,i,e)=>{geld(S,i,-e.b);kraft(S,i,6);return 'Alle Spieler bekommen 6 Kraft.';},nein:()=>''},
 maskott:{t:e=>'Die Fans wünschen sich ein neues Maskottchen. Kosten: '+W.eur(e.b)+'.',ja:(S,i,e)=>{geld(S,i,-e.b);fan(S,i,4);return 'Das Maskottchen ist der Liebling der Kinder.';},nein:(S,i)=>{fan(S,i,-1);}},
 test:{t:e=>'Ein Dorfverein feiert Jubiläum und lädt zum Testspiel ein. Einnahme für dich: '+W.eur(e.b)+', alle verlieren 2 Kraft.',ja:(S,i,e)=>{geld(S,i,e.b);kraft(S,i,-2);fan(S,i,1);return 'Ihr gewinnt '+z(S,7,17)+':'+z(S,0,2)+'. Das ganze Dorf war da.';},nein:()=>''},
 video:{t:e=>'Eine Firma bietet eine Videoanalyse für die Abwehr an. Kosten: '+W.eur(e.b)+'.',ja:(S,i,e)=>{geld(S,i,-e.b);alle(S,i,p=>{if(p.p==='A'||p.p==='T')p.t=Math.min(199,p.t+4);});return 'Abwehr und Torhüter bekommen 4 Technik.';},nein:()=>''},
 heizung:{ok:1,t:e=>'Die Heizung im Vereinsheim ist ausgefallen. Die Reparatur kostet '+W.eur(e.b)+'.',ja:(S,i,e)=>{geld(S,i,-e.b);},nein:(S,i,e)=>{geld(S,i,-e.b);}},
 sturm:{ok:1,t:e=>'Ein Sturm hat das Stadiondach beschädigt. Schaden: '+W.eur(e.b)+'.',ja:(S,i,e)=>{geld(S,i,-e.b);},nein:(S,i,e)=>{geld(S,i,-e.b);}},
 fest:{ok:1,t:e=>'Dein Fanfest war ein voller Erfolg. Gewinn: '+W.eur(e.b)+'.',ja:(S,i,e)=>{geld(S,i,e.b);fan(S,i,2);},nein:(S,i,e)=>{geld(S,i,e.b);}},
 erbe:{ok:1,t:e=>'Ein alter Fan hat dem Verein '+W.eur(e.b)+' vererbt.',ja:(S,i,e)=>{geld(S,i,e.b);},nein:(S,i,e)=>{geld(S,i,e.b);}},
 trikot:{ok:1,t:e=>'Das neue Sondertrikot ist ausverkauft. Gewinn: '+W.eur(e.b)+'.',ja:(S,i,e)=>{geld(S,i,e.b);},nein:(S,i,e)=>{geld(S,i,e.b);}}};
W.zufall=function(S,mi){if(!ch(S,0.17))return;const m=S.mgr[mi],l=S.cl[m.c].l;if(m.ang.some(a=>a.typ==='x'))return;const K=Object.keys(W.EREIG).filter(k=>k!==m.lx&&(!W.EREIG[k].w||W.EREIG[k].w(S,mi)));const k=aus(S,K);m.lx=k;m.ang.push({id:W.neuId(S),typ:'x',k:k,b:W.rund([0,4e5,15e4,5e4,18e3][l]*(0.5+rnd(S))),bis:S.t});};
W.offeneFragen=function(S,mi){return S.mgr[mi].ang;};
// ---------- Erfolge ----------
const hat=(m,t)=>m.bil.ti.some(x=>x[1]===t);const inS=(m,s,t)=>m.bil.ti.some(x=>x[0]===s&&x[1]===t);
W.ERF=[
 ['auf','Aufsteiger','Steige in eine höhere Liga auf',(S,m)=>(m.bil.h||[]).some(h=>h.auf>0)],
 ['meister','Deutscher Meister','Gewinne die Bundesliga',(S,m)=>hat(m,'Deutscher Meister')],
 ['pokal','Pokalheld','Gewinne den DFB-Pokal',(S,m)=>hat(m,'DFB-Pokal')],
 ['el','Europa ruft','Gewinne die Europa League',(S,m)=>hat(m,'Europa League')],
 ['cl','König von Europa','Gewinne die Champions League',(S,m)=>hat(m,'Champions League')],
 ['wp','Weltpokalsieger','Gewinne den Weltpokal',(S,m)=>hat(m,'Weltpokal')],
 ['double','Double','Meister und Pokalsieger in einer Saison',(S,m)=>m.bil.ti.some(x=>x[1]==='Deutscher Meister'&&inS(m,x[0],'DFB-Pokal'))],
 ['triple','Triple','Meister, Pokal und Champions League in einer Saison',(S,m)=>m.bil.ti.some(x=>x[1]==='Deutscher Meister'&&inS(m,x[0],'DFB-Pokal')&&inS(m,x[0],'Champions League'))],
 ['rekord','Rekordmeister','Meister, Pokal, Champions League und Weltpokal in einer Saison',(S,m)=>m.bil.ti.some(x=>x[1]==='Deutscher Meister'&&['DFB-Pokal','Champions League','Weltpokal'].every(t=>inS(m,x[0],t)))],
 ['drei','Seriensieger','Dreimal in Folge Deutscher Meister',(S,m)=>{const s=m.bil.ti.filter(x=>x[1]==='Deutscher Meister').map(x=>x[0]);return s.some(x=>s.includes(x+1)&&s.includes(x+2));}],
 ['vier','Von ganz unten','Werde Meister der 4., 3., 2. und 1. Liga',(S,m)=>['Meister der 4. Liga','Meister der 3. Liga','Meister der 2. Liga','Deutscher Meister'].every(t=>hat(m,t))],
 ['halle','Hallenkönig','Gewinne das Hallenmasters',(S,m)=>hat(m,'Hallenmasters')],
 ['lauf','Siegesserie','Gewinne 8 Ligaspiele in Folge',(S,m)=>(m.maxL|0)>=8],
 ['unb','Unbesiegbar','Bleibe 20 Ligaspiele ohne Niederlage',(S,m)=>(m.maxU|0)>=20],
 ['hoch','Schützenfest','Gewinne ein Spiel mit 7 Toren Vorsprung',(S,m)=>m.rk&&m.rk.hs&&m.rk.hs[0]>=7],
 ['st50','Großbaustelle','Dein Stadion hat 50.000 Plätze',(S,m)=>{const s=S.cl[m.c].st;return s.sitz+s.steh>=50000;}],
 ['st100','Fußballtempel','Dein Stadion hat 100.000 Plätze',(S,m)=>{const s=S.cl[m.c].st;return s.sitz+s.steh>=100000;}],
 ['reich','Goldesel','Habe 100 Millionen Euro auf dem Konto',(S,m)=>S.cl[m.c].g>=1e8&&!m.cheat],
 ['verk','Guter Verkäufer','Verkaufe einen Spieler für 50 Millionen Euro',(S,m)=>m.rk&&m.rk.ve&&m.rk.ve[0]>=5e7],
 ['jug','Eigengewächs','Ein Spieler aus deiner Jugend erreicht Stärke 7',(S,m)=>W.kader(S,m.c).some(p=>p.jc===m.c&&p.s>=7&&(p.ab|0)>10)],
 ['welt','Weltstar aus der Jugend','Ein Spieler aus deiner Jugend erreicht Stärke 9',(S,m)=>W.kader(S,m.c).some(p=>p.jc===m.c&&p.s>=9)],
 ['tk','Torschützenkönig','Dein Stürmer wird Torschützenkönig deiner Liga',(S,m)=>S.chron.some(e=>e.mg&&e.mg.some(r=>r.c===m.c&&e.tj[r.l-1]&&e.tj[r.l-1][0]&&e.tj[r.l-1][0][1]===m.c))],
 ['gel','Traumgelände','Baue ein Gebäude auf Stufe 5 aus',(S,m)=>Object.values(m.gel).some(x=>x>=5)],
 ['s100','100 Siege','Gewinne 100 Pflichtspiele',(S,m)=>m.bil.s>=100],
 ['s500','500 Siege','Gewinne 500 Pflichtspiele',(S,m)=>m.bil.s>=500],
 ['j10','Zehn Jahre dabei','Spiele 10 Saisons',(S,m)=>m.bil.sais>=10],
 ['j25','Silbernes Jubiläum','Spiele 25 Saisons',(S,m)=>m.bil.sais>=25],
 ['j50','Lebenswerk','Spiele 50 Saisons',(S,m)=>m.bil.sais>=50]];
W.erfolge=function(S){for(let i=0;i<S.mgr.length;i++){const m=S.mgr[i];for(const e of W.ERF)if(!m.erf[e[0]]&&e[3](S,m,i)){m.erf[e[0]]=S.s;W.melde(S,'M','Erfolg freigeschaltet: '+e[1],{m:i,gut:1,erf:e[0]});}}};
// Bauzeiten laufen an Ligaspieltagen
const alt=W.woche;W.woche=function(S,mi){alt(S,mi);const c=S.cl[S.mgr[mi].c];for(const b of c.st.bau.slice()){b.t--;if(b.t<=0){c.st.steh+=b.steh;c.st.sitz+=b.sitz;c.st.bau.splice(c.st.bau.indexOf(b),1);W.melde(S,'M','Der Stadionausbau ist fertig. Dein Stadion hat jetzt '+W.pkt(c.st.steh+c.st.sitz)+' Plätze.',{m:mi,gut:1});}}};
// Pruefsumme fuer den Gleichlauf zweier Geraete
W.pruef=function(S){let h=2166136261;const f=x=>{h=Math.imul(h^(x|0),16777619);};for(const r of S.r)f(r);f(S.t);f(S.s);for(const c of S.cl){f(c.g);f(c.k.length);f(Math.round(c.ft*10));}for(const p of S.sp)if(p){f(p.s*100+p.a);f(Math.round(p.t*10));f(p.c);}return (h>>>0).toString(36);};
})(typeof window!=='undefined'?(window.WF=window.WF||{}):(globalThis.WF=globalThis.WF||{}));
