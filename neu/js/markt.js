// Neue Regeln: Transfermarkt, Leihe, Vertraege, Angebote, Verhalten der Computer-Vereine
(function(W){
'use strict';
const {rnd,z,ch,aus,gew,glocke,kl}=W;
W.NIV=[0,8,16,28,44,56,65,73,80,88];                 // Ruf, den ein Spieler dieser Staerke von seinem Verein erwartet
const SOLL={T:2,A:7,M:7,S:4};
// Gehaltsfaktor, zu dem ein Spieler zum Verein c kommt (0 = kein Interesse)
W.interesse=function(S,p,c){const cl=S.cl[c];let n=W.NIV[p.s]-(p.a>=32?9:p.a>=30?4:0)-(p.c<0?5:0);const d=n-cl.ru;let f=d<=0?1:d<=8?1.25:d<=16?1.6:d<=25?2.1:0;
  if(f&&p.c>=0&&!p.tl&&S.cl[p.c].ru>cl.ru+14)f+=0.2;return f;};
// Abloese, die der jetzige Verein verlangt
W.abloese=function(S,p,c){const mw=W.marktwert(p);if(p.c<0)return 0;if(p.j===1&&W.nachHinrunde(S)&&!p.lv)return 0;if(p.tl)return p.tl.p;const o=S.cl[p.c];let f=1.25;let r=0;for(const i of o.k){const q=S.sp[i];if(q&&W.roh(q)>W.roh(p))r++;}
  f+=r<5?0.35:r<11?0.2:0;if(o.ty===0)f+=0.08;if(p.j===1)f*=0.85;if(c!==undefined&&o.ru>S.cl[c].ru+15)f*=1.2;f*=1+((p.i*13)%9-4)*0.012;return W.rund(mw*f);};
W.handgeld=function(p){return W.rund(W.marktwert(p)*0.1);};
W.vertrag=function(S,p,c,j){const f=W.interesse(S,p,c);if(!f)return 0;return W.rund(W.gehaltWunsch(p)*f*W.JAHRF[j]);};
W.vertragNeu=function(S,p,j){const f=Math.max(1,W.interesse(S,Object.assign({},p,{c:-1,tl:1}),p.c)||2.4);return W.rund(Math.max(W.gehaltWunsch(p)*Math.min(f,1.7),p.g*(p.a>=31?0.85:0.95))*W.JAHRF[j]);};
// ---------- Transfer durchfuehren ----------
W.transfer=function(S,p,ziel,preis,o){o=o||{};const von=p.c;const mz=W.mgrVon(S,ziel),mv=von>=0?W.mgrVon(S,von):-1;
  if(preis){if(mz>=0)W.buch(S,mz,'Spielerkäufe',-preis);else S.cl[ziel].g-=preis;if(von>=0){if(mv>=0)W.buch(S,mv,'Spielerverkäufe',preis);else S.cl[von].g+=Math.round(preis*0.92);}}
  if(o.hand&&mz>=0)W.buch(S,mz,'Spielerkäufe',-o.hand);
  const g=o.g||W.vertrag(S,p,ziel,o.j||2)||W.gehaltWunsch(p);
  if(preis>=1e6||mz>=0||mv>=0){const spaet=W.nachHinrunde(S)&&!o.sofort;W.melde(S,'T',W.name(p)+' ('+W.POS[p.p]+', Stärke '+p.s+') wechselt '+(spaet?'zur neuen Saison ':'')+(von>=0?'von '+S.cl[von].kn+' ':'ablösefrei ')+'zu '+S.cl[ziel].kn+(preis?' für '+W.mio(preis):von>=0?' ohne Ablöse':'')+'.',{c:ziel,v:von,p:p.i,b:preis,l:Math.min(S.cl[ziel].l||9,von>=0?(S.cl[von].l||9):9)});
    if(preis>0){const R=S.rek.tr=S.rek.tr||[];R.push([preis,W.name(p),von>=0?S.cl[von].kn:'',S.cl[ziel].kn,S.s,p.s,p.a]);R.sort((a,b)=>b[0]-a[0]);if(R.length>25)R.length=25;
      if(mz>=0){const q=S.mgr[mz];q.rk=q.rk||{};if(!q.rk.ka||preis>q.rk.ka[0])q.rk.ka=[preis,W.name(p),S.s];}if(mv>=0){const q=S.mgr[mv];q.rk=q.rk||{};if(!q.rk.ve||preis>q.rk.ve[0])q.rk.ve=[preis,W.name(p),S.s];}}}
  if(mv>=0&&p.ei===8)S.cl[von].ft=kl(S.cl[von].ft-8,0,100);if(mz>=0&&(p.ei===8||p.s>=9))S.cl[ziel].ft=kl(S.cl[ziel].ft+4,0,100);
  if(W.nachHinrunde(S)&&!o.sofort&&von>=0){p.nc={c:ziel,j:o.j||2,g:g};delete p.tl;delete p.lp;}
  else{historie(S,p);W.versetz(S,p,ziel);p.j=o.j||2;p.g=g;p.k=Math.min(p.k,100);p.sn=S.s;delete p.nc;delete p.kx;if(mz>=0&&S.mgr[mz].zu)S.mgr[mz].zu.push(p.i);}
  for(const m of S.mgr)m.ang=m.ang.filter(a=>a.i!==p.i||a.typ==='x');};
// Zeile in der Laufbahn: [Saison, Verein, Liga, Spiele, Tore, Vorlagen, Notensumme*2, benotete Spiele, Staerke]
function historie(S,p){if((p.sp|0)>0&&p.c>=0){p.h=p.h||[];p.h.push([S.s,p.c,S.cl[p.c].l,p.sp|0,p.to|0,p.vo|0,p.no|0,p.nn|0,p.s]);if(p.h.length>22)p.h.shift();}p.sp=0;p.to=0;p.vo=0;p.no=0;p.nn=0;}
W.historie=historie;
// ---------- Leihe ----------
W.leihGebuehr=function(p){return W.rund(W.marktwert(p)*0.1);};
W.verleihe=function(S,p,ziel,geb){const von=p.c;const mz=W.mgrVon(S,ziel),mv=W.mgrVon(S,von);if(mz>=0)W.buch(S,mz,'Leihgebühren',-geb);else S.cl[ziel].g-=geb;if(mv>=0)W.buch(S,mv,'Leihgebühren',geb);else S.cl[von].g+=geb;
  historie(S,p);W.versetz(S,p,ziel);p.lv=von;p.ls=p.s;if(mz<0&&mv>=0)p.lx=1;W.melde(S,'T',S.cl[ziel].kn+' leiht '+W.name(p)+' ('+W.POS[p.p]+', Stärke '+p.s+') bis Saisonende von '+S.cl[von].kn+'.',{c:ziel,v:von,p:p.i,l:Math.min(S.cl[ziel].l||9,S.cl[von].l||9)});
  if(mz>=0)S.mgr[mz].zu.push(p.i);for(const m of S.mgr)m.ang=m.ang.filter(a=>a.i!==p.i);};
W.leihMarkt=function(S){for(const c of S.cl){if(W.mgrVon(S,c.i)>=0||c.l===5)continue;const L=W.kader(S,c.i).filter(p=>p.lv===undefined&&!p.tl).sort((a,b)=>W.roh(b)-W.roh(a)||a.i-b.i);for(const p of L)delete p.lp;const n=c.l===1?2:c.l===0?1:c.l===2?1:ch(S,0.5)?1:0;const R=L.slice(13).filter(p=>p.p!=='T'||ch(S,0.4));for(let i=0;i<n&&R.length;i++){const p=gew(S,R,q=>(q.a<=22?6:q.a<=26?2:1));p.lp=1;R.splice(R.indexOf(p),1);}}};
// ---------- Computer-Vereine: Transferliste ----------
W.kiListen=function(S){for(const c of S.cl){if(c.l===5||W.mgrVon(S,c.i)>=0)continue;const L=W.kader(S,c.i).filter(p=>p.lv===undefined).sort((a,b)=>W.roh(b)-W.roh(a)||a.i-b.i);const n={T:0,A:0,M:0,S:0};
    L.forEach((p,i)=>{n[p.p]++;if(p.tl||p.nc)return;const zuviel=n[p.p]>SOLL[p.p]+(p.p==='T'?0:1);const zustark=W.NIV[p.s]>c.ru+7&&p.a>=20;const alt=p.a>=31&&i>=13;
      if(zuviel&&ch(S,0.6))p.tl={p:W.rund(W.marktwert(p)*(0.8+rnd(S)*0.25))};else if(zustark&&ch(S,0.35))p.tl={p:W.rund(W.marktwert(p)*(1.08+rnd(S)*0.3))};else if(alt&&ch(S,0.4))p.tl={p:W.rund(W.marktwert(p)*(0.75+rnd(S)*0.25))};else if(ch(S,0.012))p.tl={p:W.rund(W.marktwert(p)*(0.95+rnd(S)*0.25))};});
    if(c.g<0&&L.length>17){const p=L[z(S,0,5)];if(p&&!p.tl&&!p.nc)p.tl={p:W.rund(W.marktwert(p)*(0.85+rnd(S)*0.2))};}}
  W.merkAlarm(S);};
// Meldung, wenn ein Spieler der Merkliste zu haben ist
W.merkAlarm=function(S){S.mgr.forEach((m,i)=>{const d=m.mgl=m.mgl||{};for(const x of m.merk){const p=S.sp[x];if(!p||p.c===m.c||p.nc)continue;const frei=p.c<0||!!p.tl;if(frei&&!d[x]){d[x]=1;W.melde(S,'M','Von deiner Merkliste: '+W.name(p)+(p.c<0?' ist ohne Verein.':' steht auf der Transferliste ('+W.mio(p.tl.p)+').'),{m:i,p:p.i,gut:1});}else if(!frei)delete d[x];}});};
W.kiAuffuellen=function(S,c,ziel){const w=c.w||W.staerkeK(S,c.i);const n={T:0,A:0,M:0,S:0};for(const p of W.kader(S,c.i))if(W.fit(p)||ziel)n[p.p]++;const so=ziel||{T:1,A:5,M:5,S:2};
  for(const q in so)while(n[q]<so[q]){const nat=W.zufNat(S,c.ld),nn=W.zufName(S,nat);const s=kl(Math.round(w-1.7+glocke(S)*0.8),1,c.l===5?2:6);const p=W.neuSpieler(S,{v:nn[0],n:nn[1],nat:nat,p:q,s:s,a:z(S,17,23),t:100,k:100});p.l=W.talentFuer(S,s);p.po=Math.max(W.potWurf(S,p.l),s+0.1);if(p.a>=20)p.po=Math.min(p.po,s+1.5);p.ei=0;p.c=c.i;p.j=z(S,1,3);p.g=W.gehaltWunsch(p);p.ab=0;p.kt=0;c.k.push(p.i);n[q]++;}};
// ---------- Computer-Vereine kaufen ein ----------
function bedarf(S,c){const L=W.kader(S,c.i);const g={T:[],A:[],M:[],S:[]};for(const p of L)if(!p.nc)g[p.p].push(W.roh(p));for(const q in g)g[q].sort((a,b)=>b-a);const s=W.SYS[c.sys]||W.SYS['442'];const st={T:1,A:s[0],M:s[1],S:s[2]};let su=0,n=0;for(const q in g)for(let i=0;i<st[q];i++){su+=g[q][i]||0;n++;}const w=su/n;let b=null;
  for(const q in g){const fehl=SOLL[q]-g[q].length;const u=g[q][st[q]-1]||0;let d=(w-u)+(fehl>0?fehl*0.9:0);if(q==='T')d*=0.8;if(!b||d>b.d)b={q:q,d:d,u:u,fehl:fehl};}b.w=w;b.n=L.length;return b;}
W.marktWoche=function(S,anteil){const M={T:[],A:[],M:[],S:[]};for(const p of S.sp)if(p&&!p.nc&&p.lv===undefined&&(p.tl||p.c<0)&&(p.c<0||W.mgrVon(S,p.c)<0))M[p.p].push(p);for(const q in M)M[q].sort((a,b)=>W.roh(b)-W.roh(a)||a.i-b.i);
  const O=W.misch(S,S.cl.filter(c=>c.l!==5&&W.mgrVon(S,c.i)<0).map(c=>c.i));
  for(const ci of O){if(!ch(S,anteil))continue;const c=S.cl[ci];const b=bedarf(S,c);const voll=b.n>=25;if(voll&&b.d<0.6)continue;if(b.d<0.15&&!ch(S,0.25+0.15*c.ty))continue;
    const bud=c.g*(0.45+0.2*c.ty);const mind=b.fehl>0?b.w-1.6:Math.max(b.u+0.35,b.w-0.9);let best=null;
    const pruef=(p,preis)=>{if(p.c===ci)return;const r=W.roh(p);if(r<mind||r>b.w+2.4)return;const f=W.interesse(S,p,ci);if(!f||f>1.3)return;if(preis>bud)return;if(p.p==='T'&&b.fehl<=0&&r<b.u+0.5)return;const v=r*1.0+(p.a<=23?0.5+0.15*p.l:p.a>=31?-0.9:p.a>=29?-0.3:0)-(bud>0?preis/bud*0.5:0)+rnd(S)*0.5;if(!best||v>best.v)best={p:p,v:v,pr:preis};};
    for(const p of M[b.q])pruef(p,p.c<0?W.handgeld(p):p.tl.p);
    if(!best&&bud>2e5&&ch(S,0.5))for(let k=0;k<45;k++){const p=S.sp[Math.floor(rnd(S)*S.sp.length)];if(!p||p.p!==b.q||p.c<0||p.nc||p.lv!==undefined||p.c===ci||p.sn===S.s)continue;if(W.mgrVon(S,p.c)>=0)continue;const o=S.cl[p.c];if(o.l===5||o.ru>c.ru+4||o.k.length<=17)continue;pruef(p,Math.round(W.abloese(S,p,ci)*(o.g<0?0.85:1)));}
    if(best){const p=best.p,frei=p.c<0;const x=M[p.p].indexOf(p);if(x>=0)M[p.p].splice(x,1);if(!frei&&S.cl[p.c].k.length<=16&&!p.tl)continue;const jj=p.a>=32?z(S,1,2):z(S,2,4);if(frei)c.g-=best.pr;W.transfer(S,p,ci,frei?0:best.pr,{j:jj,sofort:!W.nachHinrunde(S)});p.sn=S.s;}}};
// ---------- Angebote an Manager ----------
function kaeufer(S,p,preis,nurGross){const r=W.roh(p),mc=p.c;const L=[];for(const c of S.cl){if(c.i===mc||c.l===5||W.mgrVon(S,c.i)>=0)continue;if(c.g*0.85<preis)continue;if(nurGross&&c.ru<S.cl[mc].ru+2)continue;const w=c.w||5;if(r<w-1.1||r>w+2.2)continue;const f=W.interesse(S,p,c.i);if(!f||f>1.3)continue;L.push(c.i);}return L;}
W.neuId=function(S){return ++S.nr;};
W.angebote=function(S,mi){const m=S.mgr[mi],c=m.c;const spaet=W.nachHinrunde(S);m.ang=m.ang.filter(a=>a.bis>=S.t&&(!a.i||S.sp[a.i]));
  for(const p of W.kader(S,c)){if(p.nc||p.lv!==undefined||m.ang.some(a=>a.i===p.i))continue;const mw=W.marktwert(p);
    if(p.tl){const lv=p.tl.st===undefined?1:p.tl.st;let q=[0.5,0.34,0.17][lv]*(p.a<=25?1.2:p.a>=31?0.65:1);if(!ch(S,q))continue;const x=rnd(S);let b=mw*(x<0.25?0.6+rnd(S)*0.25:x<0.75?0.9+rnd(S)*0.18:1.1+rnd(S)*0.3)*[0.88,1,1.15][lv];b=W.rund(b);let K=kaeufer(S,p,b);if(!K.length){b=W.rund(b*0.75);K=kaeufer(S,p,b);}if(!K.length)continue;m.ang.push({id:W.neuId(S),typ:'kauf',i:p.i,von:aus(S,K),b:b,bis:S.t+2});}
    else if(p.lp&&!spaet){if(!ch(S,p.a<=23?0.45:0.3))continue;const K=S.cl.filter(x=>x.i!==c&&x.l!==5&&W.mgrVon(S,x.i)<0&&x.g>W.leihGebuehr(p)&&W.roh(p)>(x.w||5)-0.9&&W.roh(p)<(x.w||5)+2.5&&x.k.length<26).map(x=>x.i);if(!K.length)continue;m.ang.push({id:W.neuId(S),typ:'leihe',i:p.i,von:aus(S,K),b:W.rund(W.leihGebuehr(p)*(0.8+rnd(S)*0.5)),bis:S.t+2});}
    else if(W.ligaTag(S)>=5&&(p.t>=130||W.NIV[p.s]>S.cl[c].ru)&&ch(S,0.035)){const b=W.rund(mw*(1.08+rnd(S)*0.45));const K=kaeufer(S,p,b,true);if(K.length)m.ang.push({id:W.neuId(S),typ:'kauf',i:p.i,von:aus(S,K),b:b,bis:S.t+1,un:1});}
    if(spaet&&p.j===1&&!p.ke&&!p.nc&&ch(S,0.03)){const K=kaeufer(S,p,0);if(K.length){const zc=aus(S,K);p.nc={c:zc,j:z(S,2,4),g:W.gehaltWunsch(p)};W.melde(S,'M',W.name(p)+' wechselt im Sommer ablösefrei zu '+S.cl[zc].kn+'. Sein Vertrag lief aus.',{m:mi,w:1});}}}};
// ---------- Trainer ----------
W.trainerMarkt=function(S){for(const t of S.tr)t.a++;S.tr=S.tr.filter(t=>t.a<67&&!ch(S,0.18));while(S.tr.length<14)S.tr.push(W.neuTrainer(S,kl(Math.round(4+glocke(S)*2.6),1,9),ch(S,0.75)?'DE':aus(S,['NL','AT','CH','ES','IT','FR','DK','HR'])));S.tr.sort((a,b)=>b.s-a.s||a.a-b.a);};
W.kiTrainer=function(S,c){const alt=c.tr;const p=S.pl[c.i];if(alt){alt.g=W.trGehalt(alt.s);if(alt.s>1&&ch(S,0.4))alt.s--;S.tr.push(alt);}const L=S.tr.filter(t=>t!==alt).map((t,i)=>t);const w=c.ru/12;L.sort((a,b)=>Math.abs(a.s-w)-Math.abs(b.s-w)||b.s-a.s);const t=L[z(S,0,Math.min(2,L.length-1))]||W.neuTrainer(S,4,'DE');S.tr.splice(S.tr.indexOf(t),1);t.j=z(S,1,3);c.tr=t;if(c.l>=1&&c.l<=4)W.melde(S,'C',S.cl[c.i].kn+' trennt sich von '+(alt?W.name(alt):'seinem Trainer')+'. Neuer Trainer ist '+W.name(t)+' (Stärke '+t.s+').',{c:c.i,l:c.l});if(S.tr.length>24)S.tr.splice(0,S.tr.length-24);};
})(typeof window!=='undefined'?(window.WF=window.WF||{}):(globalThis.WF=globalThis.WF||{}));
