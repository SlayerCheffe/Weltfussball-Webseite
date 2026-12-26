// Neue Regeln: Welt anlegen (Vereine, Kader, Trainer), Spielplaene, Auslosungen, Terminkalender
(function(W){
'use strict';
const {rnd,z,ch,aus,gew,misch,glocke,kl}=W;
// ---------- Terminkalender einer Saison ----------
// So=Sommerwoche, SC=Supercup, L=Liga, P=DFB-Pokal, E=Europapokal (CL und EL), W=Winterpause, R=Relegation, SE=Saisonende
W.KAL=(function(){const k=[];const t='So1 So2 So3 SC1 L1 P1 L2 L3 E1 L4 L5 E2 L6 L7 E3 P2 L8 L9 E4 L10 L11 E5 L12 L13 E6 L14 L15 P3 L16 L17 W1 L18 L19 L20 P4 L21 L22 E7 L23 E8 L24 L25 E9 L26 E10 L27 L28 P5 L29 E11 L30 E12 L31 L32 L33 L34 P6 R1 R2 E13 SE1';
  for(const x of t.split(' ')){const m=x.match(/^([A-Za-z]+?)(\d+)$/);k.push({a:m[1],n:+m[2]});}return k;})();
W.RUNDEP=['','1. Runde','2. Runde','Achtelfinale','Viertelfinale','Halbfinale','Endspiel'];
W.RUNDEE=['','1. Gruppenspiel','2. Gruppenspiel','3. Gruppenspiel','4. Gruppenspiel','5. Gruppenspiel','6. Gruppenspiel','Achtelfinale, Hinspiel','Achtelfinale, Rückspiel','Viertelfinale, Hinspiel','Viertelfinale, Rückspiel','Halbfinale, Hinspiel','Halbfinale, Rückspiel','Endspiel'];
W.WB={L:'Liga',P:'DFB-Pokal',CL:'Champions League',EL:'Europa League',SC:'Supercup',R:'Relegation',WP:'Weltpokal',HM:'Hallenmasters'};
W.terminName=function(S,t){const k=W.KAL[t===undefined?S.t:t];if(!k)return '';switch(k.a){case 'So':return 'Sommerpause, Woche '+k.n;case 'SC':return 'Supercup';case 'L':return k.n+'. Spieltag';case 'P':return 'DFB-Pokal, '+W.RUNDEP[k.n];case 'E':return 'Europapokal, '+W.RUNDEE[k.n];case 'W':return 'Winterpause';case 'R':return 'Relegation, '+(k.n===1?'Hinspiel':'Rückspiel');default:return 'Saisonende';}};
W.ligaTag=function(S,t){t=t===undefined?S.t:t;let n=0;for(let i=0;i<=t&&i<W.KAL.length;i++)if(W.KAL[i].a==='L')n=W.KAL[i].n;return n;}; // letzter/aktueller Ligaspieltag bis Termin t
W.nachHinrunde=function(S){const i=W.KAL.findIndex(k=>k.a==='L'&&k.n===17);return S.t>i&&W.KAL[S.t].a!=='SE';};
// ---------- Derbys ----------
const DERBY=[['BVB','S04','BOC','MSV','RWE','RWO','SGW'],['KOE','BMG','F95','B04','AAC','FKO','VIK'],['HSV','STP','SVW','KSV','VFL'],['FCB','M60','FCN','FCA','HAC','SGF'],['BSC','FCU','BFC','TBB','FCE'],['SGE','OFC','M05','D98','FSF','WIE'],['VFB','KSC','SVK','SCF','TSG'],['H96','EBS','WOB','OSN','VBO'],['SGD','AUE','CFC','FSV','HFC','FCM','LOK','RBL','BSG'],['FCK','FCS','ELV','SVW','HOM']];
W.derby=function(S,h,a){const x=S.cl[h],y=S.cl[a];if(x.ld!=='DE'||y.ld!=='DE')return false;return DERBY.some(d=>d.includes(x.kz)&&d.includes(y.kz));};
// ---------- Neues Spiel ----------
// o={saat, mgr:[{n,c,start:'echt'|'leer',liga:0..4}], stufe:0 leicht|1 normal|2 schwer, entl:true|false}
W.neuesSpiel=function(o){
  const S={v:1,gid:((o.saat||1)>>>0).toString(36),r:W.saat(o.saat||1),s:1,jahr:2026,t:0,ph:'plan',stufe:o.stufe===undefined?1:o.stufe,entl:!!o.entl,cl:[],sp:[],frei:[],mgr:[],news:[],chron:[],leg:[],rek:{},ewig:{},tr:[],nr:0,cheat:0};
  W.VEREINE.forEach((v,i)=>{const c={i:i,n:v[0],kn:v[1],kz:v[2],l:v[3],ld:v[4],f1:v[5],f2:v[6],st:{n:v[7]||v[1]+'-Stadion',sitz:v[8]-v[9],steh:v[9],bau:[]},fans:v[10],ru:v[11],ft:60,k:[],g:0,ty:z(S,0,2),jb:0,sys:'442',spw:z(S,1,3),tr:null,ti:[0,0,0,0]};if(v[3]===0&&['AR','US','SA'].includes(v[4]))c.sa=1;
    if(!v[9]&&v[3]===0){c.st.steh=Math.round(v[8]*0.12/100)*100;c.st.sitz=v[8]-c.st.steh;}
    const ts=kl(Math.round(c.ru/12+glocke(S)*1.3),1,9);c.tr=W.neuTrainer(S,ts,c.ld,v[12]);S.cl.push(c);});
  // Kader mit ausgewuerfeltem Alter, jede Mannschaft im Schnitt 25 Jahre
  S.cl.forEach((c,i)=>{const t=W.KADER[i]?W.KADER[i].split('|'):[];const L=[];
    for(const x of t){const f=x.split(';'),w=+f[3];const s=kl(Math.floor(w/10),1,9);L.push({v:f[0],n:f[1],p:f[2],s:s,t:100+Math.round((w/10-s)*90/5)*5,nat:f[4]});}
    const soll={T:c.l===5||c.l===0?2:3,A:7,M:7,S:c.l<=2?5:4};let m=0;for(const p of L)m+=p.s;m=L.length?m/L.length:(c.l===5?1.4:c.l===4?2:3);
    for(const q in soll){let n=L.filter(p=>p.p===q).length;while(n<soll[q]){const nat=W.zufNat(S,c.ld),nn=W.zufName(S,nat);L.push({v:nn[0],n:nn[1],p:q,s:kl(Math.round(m-0.8+glocke(S)*0.7),1,8),t:100+z(S,0,10)*5,nat:nat});n++;}}
    W.alterWuerfeln(S,L,25);
    for(const p of L){p.l=talentFuer(S,p.s);p.po=W.startPot(S,p);p.ei=W.eigenschaft(S,p.p);p.j=gew(S,[1,2,3,4],x=>[0,25,33,27,15][x]);p.k=z(S,92,100);const q=W.neuSpieler(S,p);q.c=i;q.g=W.rund(W.gehaltWunsch(q)*(0.92+rnd(S)*0.14));c.k.push(q.i);}});
  for(let i=0;i<14;i++)S.tr.push(W.neuTrainer(S,kl(Math.round(4+glocke(S)*2.4),1,8),'DE'));
  for(const c of S.cl)W.kiGeldStart(S,c);
  // Manager
  o.mgr.forEach((m,i)=>{const c=S.cl[m.c];
    if(m.liga&&m.liga!==c.l){const alt=S.cl.filter(x=>x.l===m.liga&&!o.mgr.some(y=>y.c===x.i));const t=gew(S,alt,x=>120-x.ru);const l=t.l;t.l=c.l;c.l=l;}
    S.mgr.push(W.neuManager(S,m.n,m.c,m.start));});
  o.mgr.forEach((m,i)=>{if(m.start==='leer'){kaderAufloesen(S,S.mgr[i]);S.mgr[i].wahl=1;}});
  // Teilnehmer der ersten Saison
  const id=k=>S.cl.findIndex(c=>c.kn===k&&c.ld==='DE');
  S.qu={CL:['Bayern','Dortmund','Leipzig','Stuttgart'].map(id),EL:['Leverkusen','Hoffenheim','Freiburg'].map(id)};
  W.auslandsPlaetze(S);
  S.titel={M:id('Bayern'),P:-1,CL:S.cl.findIndex(c=>c.kn==='Paris SG'),EL:-1};
  W.saisonStart(S,true);
  return S;};
function talentFuer(S,s){const g=[0,45,41,14];return gew(S,[1,2,3].filter(t=>W.TDECKEL[t]>=s),t=>g[t]*(s>=7&&t===3?2:1));}
W.talentFuer=talentFuer;
W.startPot=function(S,p){const g=W.genau(p),d=W.potWurf(S,p.l);const h=p.a<=21?d:p.a<=24?Math.min(d,g+1.6):p.a<=27?Math.min(d,g+0.6):g;return Math.round(Math.max(g+rnd(S)*0.3,h)*10)/10;};
W.alterWuerfeln=function(S,L,schnitt){const un=p=>p.s>=9?22:p.s>=8?21:p.s>=7?20:p.s>=6?19:18;
  for(const p of L)p.a=kl(Math.round(25+glocke(S)*6.2),un(p),34);
  let su=0;for(const p of L)su+=p.a;const ziel=Math.round(schnitt*L.length);let n=0;
  while(su!==ziel&&n++<5000){const p=aus(S,L);if(su>ziel&&p.a>un(p)){p.a--;su--;}else if(su<ziel&&p.a<34){p.a++;su++;}}};
W.neuTrainer=function(S,s,ld,name){let v,n;if(name){const t=name.split(' ');v=t[0];n=t.slice(1).join(' ');}else{const x=W.zufName(S,W.NAMEN[ld]?ld:'DE');v=x[0];n=x[1];}
  return {v:v,n:n,s:s,a:z(S,38,58),j:z(S,1,3),g:W.trGehalt(s)};};
W.trGehalt=function(s){return [0,4e4,8e4,15e4,3e5,55e4,9e5,15e5,25e5,4e6][s];};
W.neuManager=function(S,n,c,start){const cl=S.cl[c];
  const m={n:n,c:c,f:false,auf:[],kap:-1,elf:-1,ein:1,aus:0,spw:1,pra:0,pr:{L:W.PREIS[cl.l],P:W.PREIS[cl.l]+5,E:45},tr:2,ez:[],lager:[],merk:[],sch:0,fin:{e:{},a:{}},finv:null,jb:2,jbh:[2,2,2],jug:[],gel:{tr:0,ju:0,me:0,sh:0,vi:0},bande:[],trikot:null,sname:null,ang:[],ver:60,ziel:0,erf:{},bil:{sp:0,s:0,u:0,n:0,t:0,g:0,ti:[],pkt:0,sais:0,ver:[],ent:0},auto:true,sperr:{},tf:{},zu:[],sta:0,cheat:0};
  const f=[2.4,1.4,0.8][S.stufe];cl.g=Math.max(cl.g,[0,12e6,5e6,16e5,5e5,2e5][cl.l]);cl.g=W.rund(cl.g*f);
  if(start==='leer')cl.g=[0,15e7,6e7,18e6,6e6][cl.l]*[1.4,1,0.85][S.stufe];
  m.sta=cl.g;return m;};
W.PREIS=[45,35,25,16,10,8];
function kaderAufloesen(S,m){const c=S.cl[m.c];for(const i of c.k.slice()){const p=S.sp[i];const zi=S.cl.filter(x=>x.i!==c.i&&W.mgrVon(S,x.i)<0&&x.l>=1&&x.l<=4&&Math.abs(x.l-c.l)<=1);zi.sort((a,b)=>a.k.length-b.k.length||a.i-b.i);W.versetz(S,p,aus(S,zi.slice(0,8)).i);p.tl={p:W.rund(W.marktwert(p)*(0.9+rnd(S)*0.2))};}}
// ---------- Europapokal-Plaetze der Auslandsvereine ----------
const CLP={EN:4,ES:4,IT:4,FR:3,NL:2,PT:2,BE:1,TR:1,SC:1,AT:1,CH:1,GR:1,CZ:1,UA:1,HR:1};const ELP={EN:2,ES:2,IT:2,FR:2,NL:2,PT:2,BE:1,TR:1};
W.staerkeK=function(S,c){const L=W.kader(S,c).map(W.roh).sort((a,b)=>b-a);let s=0;const n=Math.min(14,L.length);for(let i=0;i<n;i++)s+=L[i];return n?s/14:1;};
W.auslandsPlaetze=function(S){const Q=S.qu;const L=S.cl.filter(c=>c.l===0&&!c.sa).map(c=>({c:c.i,ld:c.ld,w:W.staerkeK(S,c.i)*10+c.ru*0.35+glocke(S)*5}));L.sort((a,b)=>b.w-a.w||a.c-b.c);
  for(const x of L)S.cl[x.c].inl=x.w;const n={};
  for(const x of L){n[x.ld]=(n[x.ld]||0)+1;if(n[x.ld]<=(CLP[x.ld]||0)&&!Q.EL.includes(x.c)&&!Q.CL.includes(x.c))Q.CL.push(x.c);}
  for(const x of L)if(Q.CL.length<32&&!Q.CL.includes(x.c)&&!Q.EL.includes(x.c))Q.CL.push(x.c);
  while(Q.CL.length>32){let y=-1;for(let i=Q.CL.length-1;i>=0;i--){const c=S.cl[Q.CL[i]];if(c.l===0&&!(S.titel&&(S.titel.CL===c.i||S.titel.EL===c.i))){y=i;break;}}Q.CL.splice(y<0?Q.CL.length-1:y,1);}
  const e={};for(const x of L){if(Q.CL.includes(x.c)||Q.EL.includes(x.c))continue;e[x.ld]=(e[x.ld]||0)+1;if(e[x.ld]<=(ELP[x.ld]||0)&&Q.EL.length<32)Q.EL.push(x.c);}
  const f={};for(const x of L){if(Q.EL.length>=32)break;if(Q.CL.includes(x.c)||Q.EL.includes(x.c)||ELP[x.ld])continue;f[x.ld]=(f[x.ld]||0)+1;if(f[x.ld]<=2)Q.EL.push(x.c);}
  for(const x of L)if(Q.EL.length<32&&!Q.CL.includes(x.c)&&!Q.EL.includes(x.c))Q.EL.push(x.c);
  Q.EL.length=Math.min(32,Q.EL.length);};
// ---------- Spielplan (18 Vereine, 34 Spieltage) ----------
W.spielplan=function(S,ids){const n=ids.length,l=misch(S,ids.slice()),R=[];
  for(let r=0;r<n-1;r++){const q=[];for(let i=0;i<n/2;i++){let a=(r+i)%(n-1),b=(n-1-i+r)%(n-1);if(i===0)b=n-1;let h;if(i===0)h=r%2===0;else h=i%2===1;q.push(h?[l[a],l[b]]:[l[b],l[a]]);}R.push(q);}
  const o=[];for(let i=0;i<n-1;i++)o.push(i);const hin=o.map(i=>R[i]);return hin.concat(hin.map(q=>q.map(x=>[x[1],x[0]])));};
// ---------- Saisonstart ----------
W.ligaIds=function(S,l){const r=[];for(const c of S.cl)if(c.l===l)r.push(c.i);return r;};
W.saisonStart=function(S,erste){S.t=0;S.plan=[null];S.erg=[null];S.pl={};
  for(let l=1;l<=4;l++){const ids=W.ligaIds(S,l);S.plan.push(W.spielplan(S,ids));S.erg.push([]);ids.slice().sort((a,b)=>S.cl[b].ru-S.cl[a].ru||a-b).forEach((c,i)=>{S.pl[c]=i+1;});}
  for(const c of S.cl){c.sais=null;W.kiSystem(S,c);}
  // DFB-Pokal: 1.-3. Liga und die besten 10 der 4. Liga
  const vier=W.ligaIds(S,4).sort((a,b)=>(S.cl[a].vp||99)-(S.cl[b].vp||99)||S.cl[b].ru-S.cl[a].ru||a-b);const mm=S.mgr.map(m=>m.c).filter(c=>S.cl[c].l===4);
  const teil=mm.concat(vier.filter(c=>!mm.includes(c))).slice(0,10);
  const prof=W.ligaIds(S,1).concat(W.ligaIds(S,2));const rest=W.ligaIds(S,3).concat(teil);prof.sort((a,b)=>S.cl[b].ru-S.cl[a].ru||a-b);while(prof.length>32)rest.push(prof.pop());
  misch(S,prof);misch(S,rest);S.pok={r:1,p:rest.map((h,i)=>[h,prof[i]]),alt:[],sieger:-1};
  // Gruppen
  S.eu={};for(const w of ['CL','EL']){const ids=S.qu[w].slice().sort((a,b)=>S.cl[b].ru-S.cl[a].ru||a-b);let gr=null;
    for(let v=0;v<60&&!gr;v++){const g=[[],[],[],[],[],[],[],[]];let ok=true;for(let t=0;t<4&&ok;t++){const topf=misch(S,ids.slice(t*8,t*8+8));const frei=[0,1,2,3,4,5,6,7];for(const c of topf){const m=frei.filter(i=>!g[i].some(x=>S.cl[x].ld===S.cl[c].ld));if(!m.length&&v<50){ok=false;break;}const i=aus(S,m.length?m:frei);g[i].push(c);frei.splice(frei.indexOf(i),1);}}if(ok)gr=g;}
    S.eu[w]={gr:gr,erg:[],ko:{},sieger:-1};}
  S.rel=null;S.sc=(!erste&&S.titel.M>=0&&S.titel.P>=0)?{h:S.titel.M,a:S.titel.P===S.titel.M?(S.vize>=0?S.vize:S.titel.P):S.titel.P}:null;if(S.sc&&S.sc.h===S.sc.a)S.sc=null;
  S.hm=null;S.eldt=null;
  for(const m of S.mgr)W.mgrSaisonStart(S,m,erste);
  W.leihMarkt(S);W.kiListen(S);};
const GPL=[[[0,1],[2,3]],[[3,0],[1,2]],[[0,2],[3,1]],[[2,0],[1,3]],[[1,0],[3,2]],[[0,3],[2,1]]];
// Alle Begegnungen eines Termins: {wb,l,r,h,a,x} (x = Verweis fuer das Eintragen)
W.paarungen=function(S,t){t=t===undefined?S.t:t;const k=W.KAL[t],r=[];if(!k)return r;
  if(k.a==='L'){for(let l=1;l<=4;l++)S.plan[l][k.n-1].forEach((p,i)=>r.push({wb:'L',l:l,r:k.n,h:p[0],a:p[1],x:i}));}
  else if(k.a==='P'){if(S.pok.r===k.n)S.pok.p.forEach((p,i)=>r.push({wb:'P',l:0,r:k.n,h:p[0],a:p[1],x:i,ko:1,neu:k.n===6?1:0}));}
  else if(k.a==='E'){for(const w of ['CL','EL']){const e=S.eu[w];if(k.n<=6)e.gr.forEach((g,i)=>GPL[k.n-1].forEach((p,j)=>r.push({wb:w,l:0,r:k.n,h:g[p[0]],a:g[p[1]],x:[i,j]})));
      else{const ru=k.n===13?4:Math.floor((k.n-5)/2),bein=k.n===13?0:(k.n%2===1?1:2);const q=e.ko[ru]||[];q.forEach((p,i)=>{if(k.n===13)r.push({wb:w,l:0,r:13,h:p.a,a:p.b,x:i,ko:1,neu:1});else if(bein===1)r.push({wb:w,l:0,r:k.n,h:p.a,a:p.b,x:i});else r.push({wb:w,l:0,r:k.n,h:p.b,a:p.a,x:i,rs:p.h});});}}}
  else if(k.a==='SC'){if(S.sc)r.push({wb:'SC',l:0,r:1,h:S.sc.h,a:S.sc.a,x:0,ko:1,neu:1});}
  else if(k.a==='R'){if(S.rel)S.rel.forEach((p,i)=>r.push(k.n===1?{wb:'R',l:0,r:1,h:p.a,a:p.b,x:i}:{wb:'R',l:0,r:2,h:p.b,a:p.a,x:i,rs:p.h}));}
  else if(k.a==='W'){if(S.wp)r.push({wb:'WP',l:0,r:1,h:S.wp.h,a:S.wp.a,x:0,ko:1,neu:1});}
  return r;};
W.eigenesSpiel=function(S,m,t){const c=S.mgr[m].c;for(const p of W.paarungen(S,t))if(p.h===c||p.a===c)return p;return null;};
W.naechstesSpiel=function(S,m){for(let t=S.t;t<W.KAL.length;t++){const p=W.eigenesSpiel(S,m,t);if(p)return {t:t,p:p};}return null;};
})(typeof window!=='undefined'?(window.WF=window.WF||{}):(globalThis.WF=globalThis.WF||{}));
