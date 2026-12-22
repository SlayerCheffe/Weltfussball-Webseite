// Neue Regeln: Aufstellung, Mannschaftswerte, Spiele (schnell gerechnet und live Minute fuer Minute)
(function(W){
'use strict';
const {rnd,z,ch,aus,gew,glocke,kl,lin}=W;
W.SYS={'442':[4,4,2],'433':[4,3,3],'352':[3,5,2],'532':[5,3,2],'451':[4,5,1],'343':[3,4,3],'541':[5,4,1]};
W.SPW=['','Kurzpass','Konter','Pressing'];                 // Kurzpass schlaegt Konter, Konter schlaegt Pressing, Pressing schlaegt Kurzpass
W.schlaegt=function(a,b){return (a===1&&b===2)||(a===2&&b===3)||(a===3&&b===1);};
W.EINS=['','Normal','Kämpferisch','Hart'];W.AUSR={'-1':'Defensiv','0':'Normal','1':'Offensiv'};
// Tore je Spiel im Mittel, abhaengig von (Sturm - gegnerische Abwehr)
W.TORE=[[-7,.08],[-5,.2],[-4,.32],[-3,.5],[-2,.76],[-1,1.05],[0,1.42],[1,1.92],[2,2.52],[3,3.25],[4,4.0],[5,4.7],[7,6]];
// ---------- Beste Elf ----------
W.besteElf=function(S,L,sys,eff){eff=eff||W.eff;const n=W.SYS[sys]||W.SYS['442'];const g={T:[],A:[],M:[],S:[]};for(const p of L)if(W.fit(p))g[p.p].push([eff(p),p]);
  for(const q in g)g[q].sort((a,b)=>b[0]-a[0]||a[1].i-b[1].i);const r=[];const rest=[];
  if(g.T.length)r.push(g.T[0][1].i);['A','M','S'].forEach((q,i)=>{g[q].forEach((x,j)=>{if(j<n[i])r.push(x[1].i);else rest.push(x);});});
  rest.sort((a,b)=>b[0]-a[0]||a[1].i-b[1].i);while(r.length<(g.T.length?11:10)&&rest.length)r.push(rest.shift()[1].i);return r;};
W.kiSystem=function(S,c){const L=W.kader(S,c.i);let b=null;for(const s of ['442','433','352','532','451','343']){const w=W.werte(S,W.besteElf(S,L,s,W.roh),{});const x=w.O+w.D+rnd(S)*0.12;if(!b||x>b[0])b=[x,s];}c.sys=b[1];};
// ---------- Mannschaftswerte ----------
// o={tr:Trainerstaerke, ein, aus, kap, pra, f:Funktion Wert eines Spielers}
W.werte=function(S,ids,o){const f=o.f||W.eff;let T=0,A=0,M=0,St=0,d=0,s=0,n=0,k=0;const zl=[0,0,0,0];
  for(const i of ids){const p=S.sp[i];if(!p)continue;const e=f(p);n++;k+=p.k;if(p.p==='T'){T=Math.max(T,e);zl[0]++;}else if(p.p==='A'){A+=e;zl[1]++;}else if(p.p==='M'){M+=e;zl[2]++;}else{St+=e;zl[3]++;}
    switch(p.ei){case 1:s+=0.05;break;case 2:s+=0.08;break;case 4:d+=0.05;s+=0.05;break;case 6:if(p.p==='A')d+=0.04;break;case 7:s+=0.06;break;case 12:d+=0.1;break;}
    if(o.kap===i){const x=p.ei===4?0.14:0.05;d+=x;s+=x;}}
  let D=(1.5*T+A+0.35*M)/6.9+kl(d,0,0.35),O=(0.96*St+0.69*M+0.18*A)/5.4+kl(s,0,0.4);
  const tr=(o.tr||0)*0.07,pr=(o.pra||0)*0.08;D+=tr+pr;O+=tr+pr;
  if(o.aus){O+=0.45*o.aus;D-=0.45*o.aus;}if(o.ein===2)D+=0.22;if(o.ein===3)D+=0.42;
  return {D:Math.max(0.3,D),O:Math.max(0.3,O),n:n,zl:zl,k:n?k/n:0};};
W.sysName=function(S,ids){const z=[0,0,0];for(const i of ids){const p=S.sp[i];if(!p)continue;if(p.p==='A')z[0]++;else if(p.p==='M')z[1]++;else if(p.p==='S')z[2]++;}return z.join('-');};
// ---------- Aufstellung und Taktik eines Vereins fuer ein Spiel ----------
W.taktik=function(S,c,geg,wb){const cl=S.cl[c],m=W.mgrVon(S,c);
  if(m>=0){const g=S.mgr[m];const ids=g.auf.filter(i=>S.sp[i]&&S.sp[i].c===c&&W.fit(S.sp[i]));return {m:m,ids:ids,tr:cl.tr?cl.tr.s:0,ein:g.ein,aus:g.aus,spw:g.spw,pra:g.pra,kap:g.kap,elf:g.elf};}
  const L=W.kader(S,c);let ids=W.besteElf(S,L,cl.sys);if(ids.length<11){W.kiAuffuellen(S,cl);ids=W.besteElf(S,W.kader(S,c),cl.sys);}
  const v=(cl.w||W.staerkeK(S,c))-(S.cl[geg].w||W.staerkeK(S,geg));const a=v<-1.1?-1:v>1.4?1:0;
  return {m:-1,ids:ids,tr:cl.tr?cl.tr.s:0,ein:ch(S,v<-0.6?0.4:0.12)?2:1,aus:a,spw:ch(S,0.75)?cl.spw:z(S,1,3),pra:0,kap:-1,elf:-1};};
W.heimvorteil=function(S,h,zu){const c=S.cl[h];const st=c.st;const voll=zu?kl(zu.steh/14000,0,1):kl(st.steh/14000,0,1);const aus=zu?kl(zu.ges/Math.max(1,st.sitz+st.steh),0,1):0.8;return 0.13+0.2*voll*(0.5+c.ft/200)+0.07*aus;};
function paarWerte(S,x,y,hv,fx,fy){const a=W.werte(S,x.ids,{tr:x.tr,ein:x.ein,aus:x.aus,kap:x.kap,pra:x.pra,f:fx}),b=W.werte(S,y.ids,{tr:y.tr,ein:y.ein,aus:y.aus,kap:y.kap,pra:y.pra,f:fy});
  a.O+=hv;a.D+=hv;if(W.schlaegt(x.spw,y.spw)){a.O+=0.25;a.D+=0.1;}else if(W.schlaegt(y.spw,x.spw)){b.O+=0.25;b.D+=0.1;}return [a,b];}
W.paarWerte=paarWerte;
// ---------- Torschuetze / Vorlage ----------
function schuetze(S,ids,art,nicht){const L=ids.map(i=>S.sp[i]).filter(p=>p&&p.p!=='T'&&p.i!==nicht);if(!L.length)return -1;
  const p=gew(S,L,q=>{let g=(q.p==='S'?10:q.p==='M'?5:1.7)*(1+q.s*0.12);if(q.ei===1)g*=1.5;if(art==='K'){g=(q.p==='S'?7:q.p==='M'?3:4)*(1+q.s*0.1);if(q.ei===6)g*=2;}if(art==='F')g=(q.p==='S'?3:q.p==='M'?6:2)*(1+q.s*0.12)*(q.ei===7?4:1);return g;});return p?p.i:-1;}
function vorlage(S,ids,nicht){if(!ch(S,0.76))return -1;const L=ids.map(i=>S.sp[i]).filter(p=>p&&p.i!==nicht);const p=gew(S,L,q=>(q.p==='S'?6:q.p==='M'?8:q.p==='A'?3:0.15)*(1+q.s*0.08)*(q.ei===2?1.7:1));return p?p.i:-1;}
W.schuetze=schuetze;W.vorlage=vorlage;
// ---------- Schnell gerechnetes Spiel (Computer gegen Computer) ----------
W.schnell=function(S,p){const x=W.taktik(S,p.h,p.a,p.wb),y=W.taktik(S,p.a,p.h,p.wb);const hv=p.neu?0:W.heimvorteil(S,p.h);const w=paarWerte(S,x,y,hv);
  const fx=glocke(S)*0.42,fy=glocke(S)*0.42;const lx=lin(w[0].O+fx-w[1].D-fy*0.6,W.TORE),ly=lin(w[1].O+fy-w[0].D-fx*0.6,W.TORE);const t=[0,0],ev=[];
  const seite=(s,l,ids,von,bis,n)=>{for(let i=0;i<n;i++)if(rnd(S)<l/15){const m=von+Math.floor((bis-von+1)*(i+rnd(S))/n);t[s]++;const k=ch(S,0.2)?'K':ch(S,0.06)?'F':ch(S,0.07)?'E':'';const q=schuetze(S,ids,k);ev.push([m,s,q,k==='E'?-1:vorlage(S,ids,q)]);}};
  seite(0,lx,x.ids,1,90,15);seite(1,ly,y.ids,1,90,15);
  const r={wb:p.wb,l:p.l,r:p.r,h:p.h,a:p.a,x:p.x,t:t,ev:ev,ids:[x.ids,y.ids],ein:[x.ein,y.ein]};
  if(p.ko||p.rs){const g=()=>p.rs?(p.rs[1]+t[0])-(p.rs[0]+t[1]):t[0]-t[1];if(g()===0){seite(0,lx,x.ids,91,120,5);seite(1,ly,y.ids,91,120,5);r.v=1;if(g()===0){r.e=W.elfmeterschnell(S,x.ids,y.ids);}}
    const d=g();r.w=d>0||(d===0&&r.e[0]>r.e[1])?p.h:p.a;if(p.rs)r.rs=p.rs;}
  ev.sort((a,b)=>a[0]-b[0]);
  // Einwechslungen (junge Spieler bevorzugt)
  r.sub=[x.ids,y.ids].map((ids,i)=>{const c=i?p.a:p.h;const B=W.kader(S,c).filter(q=>W.fit(q)&&q.p!=='T'&&!ids.includes(q.i)).sort((a,b)=>(b.s+(b.a<=21?1.6:0))-(a.s+(a.a<=21?1.6:0))||a.i-b.i);return B.slice(0,3).map(q=>q.i);});
  return r;};
W.trefferquote=function(S,sch,tw){const p=S.sp[sch],t=S.sp[tw];return kl(0.735+(p?p.s*0.009+(p.ei===3?0.12:0):0)-(t?t.s*0.006+(t.ei===11?0.16:0):0),0.4,0.97);};
W.elfmeterschnell=function(S,a,b){const f=ids=>ids.map(i=>S.sp[i]).filter(p=>p&&p.p!=='T').sort((x,y)=>(y.s+(y.ei===3?5:0))-(x.s+(x.ei===3?5:0))||x.i-y.i).map(p=>p.i);const tw=ids=>{const p=ids.map(i=>S.sp[i]).find(q=>q&&q.p==='T');return p?p.i:-1;};
  const A=f(a),B=f(b),ta=tw(a),tb=tw(b);const e=[0,0];for(let i=0;i<30;i++){if(ch(S,W.trefferquote(S,A[i%A.length],tb)))e[0]++;if(i<5&&(e[0]-e[1]>5-i||e[1]-e[0]>4-i))break;if(ch(S,W.trefferquote(S,B[i%B.length],ta)))e[1]++;if(i<4&&(e[0]-e[1]>4-i||e[1]-e[0]>4-i))break;if(i>=4&&e[0]!==e[1])break;}
  if(e[0]===e[1])e[ch(S,0.5)?0:1]++;return e;};
// ---------- Live-Spiel eines Managers ----------
W.liveStart=function(S,p,zu){const x=W.taktik(S,p.h,p.a,p.wb),y=W.taktik(S,p.a,p.h,p.wb);
  const L={wb:p.wb,l:p.l,r:p.r,h:p.h,a:p.a,x:p.x,ko:p.ko?1:0,neu:p.neu?1:0,rs:p.rs||null,i:0,hz:1,n:[z(S,0,3),z(S,1,6)],ph:'L',t:[0,0],ids:[x.ids,y.ids],von:{},bis:{},sub:[0,0],raus:[[],[]],rot:[0,0],gb:{},nt:{},ev:[],tk:[x,y].map(q=>({m:q.m,tr:q.tr,ein:q.ein,aus:q.aus,spw:q.spw,pra:q.pra,kap:q.kap,elf:q.elf,auto:q.m<0||S.mgr[q.m].auto?1:0})),fo:[glocke(S)*0.42,glocke(S)*0.42],hv:p.neu?0:W.heimvorteil(S,p.h,zu),zu:zu||null,st:{c:[0,0],b:[0,0]}};
  for(const s of [0,1])for(const i of L.ids[s])L.von[i]=0;liveWerte(S,L);return L;};
function muede(L){return p=>{const v=L.von[p.i]===undefined?0:L.von[p.i];const g=Math.max(0,L.i-v-50);let e=W.eff(p)*(1-g*0.0007*(p.ei===5?0.3:1));if(v>0){e+=0.12;if(p.ei===9)e+=0.8;}return e;};}
function liveWerte(S,L){const o=s=>({ids:L.ids[s],tr:L.tk[s].tr,ein:L.tk[s].ein,aus:L.tk[s].aus,spw:L.tk[s].spw,pra:L.tk[s].pra,kap:L.tk[s].kap});const f=muede(L);const w=paarWerte(S,o(0),o(1),L.hv,f,f);
  for(const s of [0,1]){w[s].O+=L.fo[s];w[s].D+=L.fo[s]*0.6;}
  L.w=w.map(q=>({D:Math.round(q.D*100)/100,O:Math.round(q.O*100)/100}));L.la=[lin(w[0].O-w[1].D,W.TORE),lin(w[1].O-w[0].D,W.TORE)];}
W.liveWerte=liveWerte;
W.minute=function(L){if(L.hz===1)return L.i<=45?[L.i,0]:[45,L.i-45];if(L.hz===2){const m=L.i-L.n[0];return m<=90?[m,0]:[90,m-90];}const m=L.i-L.n[0]-L.n[1];return m<=120?[m,0]:[120,m-120];};
function ev(S,L,y,s,p,q,k){const m=W.minute(L);const e={m:m[0],y:y,s:s};if(m[1])e.n=m[1];if(p!==undefined&&p>=0){e.p=p;e.pn=W.kurz(S.sp[p]);}if(q!==undefined&&q>=0){e.q=q;e.qn=W.kurz(S.sp[q]);}if(k)e.k=k;e.z=z(S,0,99);if(y==='T'||y==='EG')e.st=L.t.slice();L.ev.push(e);return e;}
function torwart(S,ids){for(const i of ids){const p=S.sp[i];if(p&&p.p==='T')return i;}return -1;}
W.torwartVon=torwart;
W.bank=function(S,L,s){const c=s?L.a:L.h;return W.kader(S,c).filter(p=>W.fit(p)&&!L.ids[s].includes(p.i)&&!L.raus[s].includes(p.i)&&L.von[p.i]===undefined);};
W.wechsel=function(S,L,s,r,e,zwang){const x=L.ids[s].indexOf(r);if(L.sub[s]>=5||L.ph==='F'||L.ph==='E')return false;const b=W.bank(S,L,s);if(!b.some(p=>p.i===e))return false;if(x<0&&!zwang)return false;
  if(x>=0)L.ids[s].splice(x,1);L.raus[s].push(r);L.bis[r]=L.i;L.ids[s].push(e);L.von[e]=Math.max(1,L.i);L.sub[s]++;ev(S,L,'W',s,e,r);liveWerte(S,L);return true;};
function ersatz(S,L,s,p){const B=W.bank(S,L,s);const f=B.filter(q=>q.p===p.p).sort((a,b)=>W.eff(b)-W.eff(a)||a.i-b.i);if(f.length)return f[0];if(p.p==='T')return null;const g=B.filter(q=>q.p!=='T').sort((a,b)=>W.eff(b)-W.eff(a)||a.i-b.i);return g[0]||null;}
W.autoWechsel=function(S,L,s){if(L.sub[s]>=5)return;const f=muede(L);const L2=L.ids[s].map(i=>S.sp[i]).filter(p=>p&&p.p!=='T'&&(L.von[p.i]|0)===0);let best=null;
  for(const p of L2){const e=ersatz(S,L,s,p);if(!e||e.p!==p.p)continue;const d=W.eff(e)+0.12+(e.ei===9?0.8:0)-f(p)+(L.gb[p.i]?0.35:0)+(p.k<78?0.3:0)+(e.a<=21?0.35:0);if(!best||d>best[0])best=[d,p,e];}
  if(best&&best[0]>-0.55)W.wechsel(S,L,s,best[1].i,best[2].i);};
function elfer(S,L,s){const ids=L.ids[s].map(i=>S.sp[i]).filter(p=>p&&p.p!=='T');let sch=ids.find(p=>p.i===L.tk[s].elf);if(!sch){ids.sort((a,b)=>(b.s+(b.ei===3?5:0))-(a.s+(a.ei===3?5:0))||a.i-b.i);sch=ids[0];}return sch?sch.i:-1;}
function note(L,i,d){L.nt[i]=(L.nt[i]||0)+d;}
// Eine Spielminute. Gibt true zurueck, solange das Spiel laeuft.
W.liveMinute=function(S,L){if(L.ph==='F')return false;
  if(L.ph==='HZ'){L.ph='L';L.hz++;if(L.hz===3)L.i=L.n[0]+L.n[1]+90;}
  if(L.ph==='E'){elfmeterSchritt(S,L);return L.ph!=='F';}
  L.i++;if(L.i%12===0)liveWerte(S,L);
  const m=W.minute(L);
  for(const s of [0,1]){const o=1-s;const la=L.la[s];
    // Elfmeter im Spiel
    if(ch(S,la*0.0011)){const p=elfer(S,L,s),t=torwart(S,L.ids[o]);if(p>=0){L.st.c[s]++;if(ch(S,W.trefferquote(S,p,t))){L.t[s]++;ev(S,L,'T',s,p,-1,'E');note(L,p,-0.7);}else{ev(S,L,'EV',s,p,t);note(L,p,0.8);if(t>=0)note(L,t,-1);}}continue;}
    if(ch(S,la*0.0335)){L.st.c[s]++;const k=gew(S,['','K','F','D','X'],q=>({'':44,K:22,F:8,D:16,X:10})[q]);const p=schuetze(S,L.ids[s],k);if(p<0)continue;
      if(ch(S,0.318)){L.t[s]++;const q=k==='F'?-1:vorlage(S,L.ids[s],p);
        if(ch(S,0.025)){const g=L.ids[o].map(i=>S.sp[i]).filter(x=>x&&x.p==='A');if(g.length){const e=aus(S,g);ev(S,L,'EG',s,e.i);note(L,e.i,1.2);continue;}}
        ev(S,L,'T',s,p,q,k);note(L,p,-0.9);if(q>=0)note(L,q,-0.5);}
      else{ev(S,L,'C',s,p,torwart(S,L.ids[o]),k);const t=torwart(S,L.ids[o]);if(t>=0)note(L,t,-0.12);}}
    // Karten und Verletzungen
    const h=L.tk[s].ein;
    if(ch(S,0.0205*[0,1,1.35,1.9][h])){const p=gew(S,L.ids[s].map(i=>S.sp[i]).filter(q=>q),q=>q.p==='T'?0.2:q.p==='A'?1.3:q.p==='M'?1.2:0.8);if(p){if(L.gb[p.i]){if(ch(S,0.5)){ev(S,L,'GR',s,p.i);vomPlatz(S,L,s,p);L.gb[p.i]=2;note(L,p.i,1.5);}}else{L.gb[p.i]=1;ev(S,L,'G',s,p.i);note(L,p.i,0.25);}}}
    if(ch(S,0.0006*[0,1,1.6,2.6][h])){const p=gew(S,L.ids[s].map(i=>S.sp[i]).filter(q=>q),q=>q.p==='T'?0.3:q.p==='A'?1.4:1);if(p){ev(S,L,'R',s,p.i);vomPlatz(S,L,s,p);L.gb[p.i]=3;note(L,p.i,2);}}
    if(ch(S,0.0015*[0,1,1.15,1.4][h]*[0,1,1.1,1.35][L.tk[o].ein])){const p=gew(S,L.ids[s].map(i=>S.sp[i]).filter(q=>q),q=>(q.p==='T'?0.4:1)*(1+(100-q.k)*0.04)*(q.a>=31?1.3:1)*(q.ei===10?0.3:1));if(p){ev(S,L,'V',s,p.i);L.vl=L.vl||{};L.vl[p.i]=1;const e=ersatz(S,L,s,p);if(e&&L.sub[s]<5)W.wechsel(S,L,s,p.i,e.i);else vomPlatz(S,L,s,p);}}}
  // Wechsel der Computer und des Co-Trainers
  if(m[1]===0&&(m[0]===60||m[0]===68||m[0]===76||m[0]===82||m[0]===100))for(const s of [0,1])if(L.tk[s].auto)W.autoWechsel(S,L,s);
  // Halbzeiten und Ende
  if(L.hz===1&&L.i>=45+L.n[0]){L.ph='HZ';ev(S,L,'HZ',0);}
  else if(L.hz===2&&L.i>=90+L.n[0]+L.n[1]){if((L.ko||L.rs)&&W.liveStand(L)===0){L.ph='HZ';ev(S,L,'VL',0);}else fertig(S,L);}
  else if(L.hz===3&&L.i>=120+L.n[0]+L.n[1]){if(W.liveStand(L)===0){L.ph='E';L.e=[0,0];L.es=[[],[]];ev(S,L,'ES',0);}else fertig(S,L);}
  return L.ph!=='F';};
W.liveStand=function(L){return L.rs?(L.rs[1]+L.t[0])-(L.rs[0]+L.t[1]):L.t[0]-L.t[1];};
function vomPlatz(S,L,s,p){const x=L.ids[s].indexOf(p.i);if(x>=0)L.ids[s].splice(x,1);L.raus[s].push(p.i);L.bis[p.i]=L.i;
  if(p.p==='T'&&L.sub[s]<5){const e=W.bank(S,L,s).filter(q=>q.p==='T').sort((a,b)=>b.s-a.s||a.i-b.i)[0];const w=L.ids[s].map(i=>S.sp[i]).filter(q=>q&&q.p!=='T').sort((a,b)=>a.s-b.s||a.i-b.i)[0];if(e&&w)W.wechsel(S,L,s,w.i,e.i);}liveWerte(S,L);}
function elfmeterSchritt(S,L){const n=[L.es[0].length,L.es[1].length];const s=n[0]<=n[1]?0:1;const o=1-s;const R=L.ids[s].map(i=>S.sp[i]).filter(p=>p&&p.p!=='T').sort((a,b)=>(b.s+(b.ei===3?5:0)+(b.i===L.tk[s].elf?9:0))-(a.s+(a.ei===3?5:0)+(a.i===L.tk[s].elf?9:0))||a.i-b.i);
  const p=R.length?R[n[s]%R.length].i:-1;const t=torwart(S,L.ids[o]);const g=ch(S,W.trefferquote(S,p,t));L.es[s].push(g?1:0);if(g)L.e[s]++;const e=ev(S,L,g?'ET':'EX',s,p);e.st=L.e.slice();
  const a=L.es[0].length,b=L.es[1].length;const ra=Math.max(0,5-a),rb=Math.max(0,5-b);
  if((a>=5&&b>=5&&a===b&&L.e[0]!==L.e[1])||(a<=5&&b<=5&&(L.e[0]>L.e[1]+rb||L.e[1]>L.e[0]+ra)))fertig(S,L);}
function fertig(S,L){L.ph='F';const d=W.liveStand(L);if(L.ko||L.rs)L.sw=d>0||(d===0&&L.e&&L.e[0]>L.e[1])?L.h:L.a;ev(S,L,'E',0);}
// Ergebnis eines Live-Spiels in dieselbe Form bringen wie W.schnell
W.liveErgebnis=function(S,L){const r={wb:L.wb,l:L.l,r:L.r,h:L.h,a:L.a,x:L.x,t:L.t.slice(),ev:[],ids:[[],[]],ein:[L.tk[0].ein,L.tk[1].ein],sub:[[],[]],live:1,gb:L.gb,vl:L.vl||{},nt:L.nt,zu:L.zu,pra:[L.tk[0].pra,L.tk[1].pra]};
  for(const s of [0,1]){for(const i of L.ids[s].concat(L.raus[s])){if((L.von[i]|0)===0)r.ids[s].push(i);else r.sub[s].push(i);}}
  for(const e of L.ev)if(e.y==='T')r.ev.push([e.m,e.s,e.p,e.q===undefined?-1:e.q]);else if(e.y==='EG')r.ev.push([e.m,e.s,-1,-1]);
  if(L.hz===3)r.v=1;if(L.e)r.e=L.e.slice();if(L.ko||L.rs)r.w=L.sw;if(L.rs)r.rs=L.rs;return r;};
})(typeof window!=='undefined'?(window.WF=window.WF||{}):(globalThis.WF=globalThis.WF||{}));
