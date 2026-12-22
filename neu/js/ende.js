// Neue Regeln: Saisonende, Alter, Karriereende, Jugend, Auf- und Abstieg, Chronik, Laenderturniere
(function(W){
'use strict';
const {rnd,z,ch,aus,gew,misch,glocke,kl,lin}=W;
const TITEL={1:'Deutscher Meister',2:'Meister der 2. Liga',3:'Meister der 3. Liga',4:'Meister der 4. Liga'};
W.PUNKTE={'Deutscher Meister':120,'Meister der 2. Liga':45,'Meister der 3. Liga':30,'Meister der 4. Liga':20,'DFB-Pokal':60,'Champions League':170,'Europa League':80,'Supercup':10,'Weltpokal':40};
W.schnitt=function(p){return p.nn?p.no/p.nn/2:0;};
// ---------- Abschluss einer Saison (Anzeige) ----------
W.saisonEnde=function(S){S.ph='ende';const T=[null];for(let l=1;l<=4;l++)T.push(W.tabelle(S,l));const s1=T[1];const E={s:S.s,tab:[],tj:[],m:s1[0].c,v:s1[1].c,pok:S.pok.sieger,cl:S.eu.CL.sieger,el:S.eu.EL.sieger,sc:S.sc&&S.sc.w!==undefined?S.sc.w:-1,wp:S.wp&&S.wp.w!==undefined?S.wp.w:-1};
  const nachL=[[],[],[],[],[],[]];for(const p of S.sp)if(p&&p.c>=0)nachL[S.cl[p.c].l].push(p);
  for(let l=1;l<=4;l++){E.tab.push(T[l].map(x=>[x.c,x.p,x.t,x.g]));const c=S.cl[T[l][0].c];const i=[0,0,6,7,8][l];if(l===1)c.ti[0]++;else c.ti[i]=(c.ti[i]|0)+1;W.titelM(S,c.i,TITEL[l]);
    W.LIGAPR[l].forEach((b,j)=>W.zahle(S,T[l][j].c,'Prämien',b));
    const tj=nachL[l].filter(p=>p.lt).sort((a,b)=>b.lt-a.lt||(a.ls2|0)-(b.ls2|0)||a.i-b.i).slice(0,10);E.tj.push(tj.slice(0,3).map(p=>[W.name(p),p.c,p.lt]));if(tj[0]){tj[0].tk=(tj[0].tk|0)+1;}
    for(const p of tj.slice(0,5))W.rekord(S,'tj'+l,[p.lt,W.name(p),S.cl[p.c].kn,S.s],p.lt>=15,(a,b)=>b[0]-a[0]);
    W.rekord(S,'pk'+l,[T[l][0].p,S.cl[T[l][0].c].kn,S.s],true,(a,b)=>b[0]-a[0]);W.rekord(S,'pw'+l,[T[l][17].p,S.cl[T[l][17].c].kn,S.s],true,(a,b)=>a[0]-b[0]);}
  const g=nachL[1].filter(p=>(p.ls2|0)>=20&&p.nn>=20).sort((a,b)=>W.schnitt(a)-W.schnitt(b)||b.lt-a.lt||a.i-b.i);if(g[0]){E.fdj=[W.name(g[0]),g[0].c,Math.round(W.schnitt(g[0])*100)/100,g[0].lt|0];g[0].fj=(g[0].fj|0)+1;W.rekord(S,'no',[E.fdj[2],E.fdj[0],S.cl[g[0].c].kn,S.s],true,(a,b)=>a[0]-b[0]);}
  const n={T:1,A:4,M:4,S:2};E.elf=[];for(const p of g)if(n[p.p]>0){n[p.p]--;E.elf.push([W.kurz(p),p.p,p.c,Math.round(W.schnitt(p)*100)/100]);}E.elf.sort((a,b)=>'TAMS'.indexOf(a[1])-'TAMS'.indexOf(b[1]));
  const cj=S.sp.filter(p=>p&&p.ct).sort((a,b)=>b.ct-a.ct||a.i-b.i)[0];if(cj)E.cj=[W.name(cj),cj.c,cj.ct];
  const jt=S.sp.filter(p=>p&&p.c>=0&&S.cl[p.c].l===1&&p.a<=21&&(p.ls2|0)>=15).sort((a,b)=>W.schnitt(a)-W.schnitt(b)||a.i-b.i)[0];if(jt)E.tal=[W.name(jt),jt.c,jt.a,Math.round(W.schnitt(jt)*100)/100];
  if(S.rek.tr){const r=S.rek.tr.filter(x=>x[4]===S.s)[0];if(r)E.tr=r.slice(0,4);}
  for(const x of s1){const e=S.ewig[x.c]=S.ewig[x.c]||[0,0,0,0,0,0,0,0];e[0]++;e[1]+=x.sp;e[2]+=x.s;e[3]+=x.u;e[4]+=x.n;e[5]+=x.t;e[6]+=x.g;e[7]+=x.p+(x.ab||0);}
  // Auf- und Abstieg
  const A={auf:[],ab:[]};for(let l=1;l<=3;l++){const o=T[l],u=T[l+1];const q=S.rel?S.rel[l-1]:null;const ab=[o[16].c,o[17].c],au=[u[0].c,u[1].c];if(q&&q.w===q.b){ab.unshift(q.a);au.push(q.b);}A.auf.push(au);A.ab.push(ab);}
  const vier=T[4].map(x=>x.c).filter(c=>W.mgrVon(S,c)<0);const pool=W.ligaIds(S,5).map(c=>[c,W.staerkeK(S,c)+rnd(S)*1.4+S.cl[c].ru*0.02]).sort((a,b)=>b[1]-a[1]||a[0]-b[0]);A.ab.push(vier.slice(-2));A.auf.push(pool.slice(0,2).map(x=>x[0]));S.wechsel=A;
  // Europapokal
  const Q={CL:[],EL:[]};const cw=S.eu.CL.sieger,ew=S.eu.EL.sieger,pw=S.pok.sieger;for(let i=0;i<4;i++)Q.CL.push(s1[i].c);for(const x of [cw,ew])if(x>=0&&!Q.CL.includes(x))Q.CL.push(x);
  if(pw>=0&&!Q.CL.includes(pw))Q.EL.push(pw);for(const x of s1){if(Q.EL.length>=3)break;if(!Q.CL.includes(x.c)&&!Q.EL.includes(x.c))Q.EL.push(x.c);}S.quN=Q;S.vize=s1[1].c;
  S.titelN={M:s1[0].c,P:pw,CL:cw,EL:ew};
  E.mg=[];
  for(let i=0;i<S.mgr.length;i++)abrechnung(S,i,T,E);
  E.auf=A.auf.slice(0,3);E.ab=A.ab.slice(0,3);S.chron.push(E);const J=S.jahr+S.s;if(J%2===0)laenderturnier(S,J%4===2?'WM':'EM',J,E);W.erfolge(S);S.ende=E;for(const m of S.mgr)m.f=false;};
function abrechnung(S,i,T,E){const m=S.mgr[i],c=S.cl[m.c],pl=S.pl[m.c],l=c.l;const zi=W.ZIEL[m.ziel][1];const r={s:S.s,c:m.c,l:l,pl:pl,zi:m.ziel,ti:[]};const x=T[l].find(q=>q.c===m.c);r.p=x.p;r.t=x.t;r.g=x.g;
  for(const t of m.bil.ti)if(t[0]===S.s)r.ti.push(t[1]);
  let auf=0;for(let q=0;q<3;q++){if(S.wechsel.auf[q].includes(m.c))auf=1;if(S.wechsel.ab[q].includes(m.c))auf=-1;}r.auf=auf;
  if(m.trikot&&m.trikot.art===3&&(pl<=(l===1?3:2)))W.buch(S,i,'Trikotwerbung',m.trikot.e);
  r.ok=pl<=zi;if(r.ok){W.buch(S,i,'Prämien',m.zpr);r.zpr=m.zpr;m.ver=kl(m.ver+14,0,100);}else m.ver=kl(m.ver-(pl-zi)*2.6-(auf<0?12:0),0,100);if(auf>0)m.ver=kl(m.ver+15,0,100);
  let pu=Math.max(0,(19-pl))*[0,5,2.5,1.5,1][l]+(auf>0?35:0);for(const t of r.ti)pu+=W.PUNKTE[t]||0;if(r.ok)pu+=15;pu=Math.round(pu*[0.8,1,1.25][S.stufe]);r.pu=pu;m.bil.pkt+=pu;m.bil.sais++;
  const gw=W.gewinn(m);const st=W.steuer(gw);r.gw=gw;r.st=st;if(st>0)W.buch(S,i,'Steuer',-st);
  const mx=W.kreditMax(S,i);const minus=m.sch+Math.max(0,-c.g);r.liz=minus<=mx*1.1+1e5;if(!r.liz){S.abzugN=S.abzugN||{};S.abzugN[m.c]=6;W.melde(S,'M','Lizenz nur unter Auflagen: Deine Schulden sind zu hoch. Du startest mit 6 Punkten Abzug.',{m:i,w:1,g:1});}
  if(S.entl&&(m.ver<=4||(pl-zi>=9&&m.ver<20))){m.raus=1;m.bil.ent++;m.neu=W.stellen(S,c.ru-5,3,m.c);r.ent=1;}
  else{const gut=(zi-pl)+(auf>0?5:0)+r.ti.length*4;if(gut>=4&&ch(S,0.75)){const L=S.cl.filter(q=>q.l>=1&&q.l<=4&&q.ru>c.ru+3&&q.ru<c.ru+17&&W.mgrVon(S,q.i)<0);if(L.length)m.neuA=misch(S,L.map(q=>q.i)).slice(0,2);}}
  m.bil.h=m.bil.h||[];m.bil.h.push(r);E.mg.push(r);r.fin={e:Object.assign({},m.fin.e),a:Object.assign({},m.fin.a)};if(m.bil.h.length>3)delete m.bil.h[m.bil.h.length-4].fin;}
// ---------- Neue Saison ----------
W.neueSaison=function(S){const ko=(p)=>W.mgrVon(S,p.c);
  // Leihspieler zurueck
  for(const p of S.sp)if(p&&p.lv!==undefined){const o=p.lv,mi=W.mgrVon(S,o);const lx=p.lx;W.historie(S,p);W.versetz(S,p,o);delete p.lv;delete p.lx;
      if(lx){const f=p.a<=21?[0,0.36,0.52,0.68][p.l]:p.a<=25?[0,0.2,0.3,0.42][p.l]:p.a<=29?0.1:0.03;const v=p.a>=30?0.3:0.09;const x=rnd(S);let t='ist unverändert (Stärke '+p.s+')';if(x<f&&p.s<9&&p.s+0.6<=(p.po||p.s)){p.s++;p.t=100+z(S,0,40);t='ist stärker geworden (jetzt Stärke '+p.s+')';}else if(x>1-v&&p.s>1){p.s--;p.t=100;t='ist schwächer geworden (jetzt Stärke '+p.s+')';}if(mi>=0)W.melde(S,'M',W.name(p)+' kommt von der Leihe zurück und '+t+'.',{m:mi,p:p.i,g:1});}delete p.ls;}
  // vereinbarte Wechsel
  for(const p of S.sp)if(p&&p.nc){const q=p.nc;delete p.nc;W.historie(S,p);W.versetz(S,p,q.c);p.j=q.j+1;p.g=q.g;const mi=W.mgrVon(S,q.c);if(mi>=0)W.melde(S,'M',W.name(p)+' ist neu im Kader.',{m:mi,p:p.i,gut:1});}
  const platz=Object.assign({},S.pl);
  // Vertraege, Alter
  const ende=[];for(const p of S.sp){if(!p)continue;W.historie(S,p);const c=p.c>=0?S.cl[p.c]:null,mi=c?ko(p):-1;p.a++;
    if(p.a>=30&&ch(S,W.verlustRisiko(p.a))&&p.s>1){p.s--;p.t=Math.max(90,Math.min(p.t,130));if(mi>=0)W.melde(S,'M',W.name(p)+' ('+p.a+') hat einen Stärkepunkt verloren: Stärke '+p.s+'.',{m:mi,p:p.i});}
    if(c){p.j--;if(p.j<=0){if(p.ke||p.a>=37&&ch(S,0.6)){ende.push(p);continue;}
        if(mi>=0){W.melde(S,'M','Der Vertrag von '+W.name(p)+' ist ausgelaufen. Er verlässt den Verein ablösefrei.',{m:mi,w:1});frei(S,p);}
        else{const L=W.kader(S,p.c).filter(q=>q.p===p.p&&q!==p&&W.roh(q)>W.roh(p)).length;const gut=L<{T:2,A:6,M:6,S:4}[p.p];if(gut&&ch(S,p.a>=34?0.55:0.86)&&W.interesse(S,p,p.c)&&W.interesse(S,p,p.c)<=1.3){p.j=p.a>=32?z(S,1,2):z(S,2,4);p.g=W.gehaltWunsch(p);}else frei(S,p);}}}
    else{p.fr=(p.fr|0)+1;if(p.a>=34||p.fr>=2||p.s<=1&&p.a>=24||ch(S,0.25)){ende.push(p);continue;}}
    if(p.a>=33&&!p.ke&&ch(S,W.endeRisiko(p.a))){p.ke=S.s+1;if(mi>=0&&p.c>=0)W.melde(S,'M',W.name(p)+' ('+p.a+'): „Nach dem Ende meines Vertrages beende ich meine Karriere.“',{m:mi,p:p.i,w:1});}}
  for(const p of ende)karriereEnde(S,p);
  // Saisonwerte zuruecksetzen
  for(const p of S.sp)if(p){for(const k of ['lt','ls2','ct','pt','elt','ge','gr','ro','ss','gs','et','kv2','kr'])delete p[k];p.k=100;if(p.vl>0){p.vl-=9;if(p.vl<=0){delete p.vl;delete p.vt;}}if(p.tl&&W.mgrVon(S,p.c)<0)delete p.tl;delete p.lp;}
  for(const c of S.cl)c.zs=null;
  // Auf- und Abstieg (wer eben erst Manager eines Absteigers der 4. Liga wurde, bleibt drin)
  for(const c of S.wechsel.ab[3].slice())if(W.mgrVon(S,c)>=0){S.wechsel.ab[3]=S.wechsel.ab[3].filter(x=>x!==c);S.wechsel.auf[3].pop();}
  S.wechsel.auf.forEach((a,i)=>{for(const c of a)S.cl[c].l=i+1;for(const c of S.wechsel.ab[i])S.cl[c].l=i+2;});
  // Ruf, Fans, Geld der Vereine
  for(const c of S.cl){const pl=platz[c.i]||9;c.vp=pl;const lz=c.l;const alt=S.wechsel.auf.some(a=>a.includes(c.i))?1:S.wechsel.ab.some(a=>a.includes(c.i))?-1:0;
    if(c.l===0){const t=kl(W.staerkeK(S,c.i)*8.6+22,40,99);c.ru=Math.round((c.ru+(t-c.ru)*0.12)*10)/10;}
    else{const l0=lz+(alt>0?1:alt<0?-1:0);const t=l0===1?98-(pl-1)*1.9:l0===2?70-(pl-1)*1.05:l0===3?54-(pl-1)*0.9:l0===4?40-(pl-1)*0.65:25;c.ru=Math.round(kl(c.ru+(t-c.ru)*0.17+(alt>0?2:alt<0?-1:0),18,99)*10)/10;
      let f=1+(l0===1?(pl<=1?0.035:pl<=6?0.015:pl<=12?0:-0.008):pl<=3?0.012:pl>=16?-0.012:0)+(alt>0?0.03:alt<0?-0.025:0);c.fans=Math.round(kl(c.fans*f,2,115)*100)/100;}
    if(W.mgrVon(S,c.i)<0&&c.l!==5){const l=c.l;if(l>0)c.l=lz+(alt>0?1:alt<0?-1:0);W.kiGeldJahr(S,c,c.l===0?z(S,2,14):pl);c.l=lz;if(ch(S,0.12))c.ty=z(S,0,2);c.jb=kl(Math.round((c.ru>75?2.6:c.ru>55?1.9:1.1)+(c.ty===0?0.6:0)+glocke(S)*0.9),0,4);}}
  // besondere Ereignisse bei Computer-Vereinen: Investor, Finanzkrise
  const kiL=S.cl.filter(c=>c.l>=1&&c.l<=4&&W.mgrVon(S,c.i)<0);for(let i=0;i<2;i++){const c=aus(S,kiL);const b=[0,6e7,2e7,6e6,2e6][c.l];c.g+=b;c.ty=2;W.melde(S,'C','Ein Investor steigt bei '+c.kn+' ein und bringt '+W.mio(b)+' mit.',{c:c.i,l:c.l});}
  for(let i=0;i<2;i++){const c=aus(S,kiL);c.g=-Math.abs(c.g)*0.3-[0,1e7,3e6,8e5,2e5][c.l];c.ty=0;W.melde(S,'C',c.kn+' steckt in Geldnot und muss Spieler verkaufen.',{c:c.i,l:c.l});}
  // Trainer
  for(const c of S.cl){const t=c.tr;if(!t)continue;t.a++;t.j--;const mi=W.mgrVon(S,c.i);if(c.i===S.titelN.M&&t.s<9&&ch(S,0.4))t.s++;else if(ch(S,0.06)&&t.s<8)t.s++;if(mi>=0){if(t.a>=68||t.j<=0){W.melde(S,'M',t.a>=68?'Trainer '+W.name(t)+' geht in Rente.':'Der Vertrag von Trainer '+W.name(t)+' ist ausgelaufen.',{m:mi,w:1});if(t.a<68){S.tr.push(t);}c.tr=null;}}else{t.g=W.trGehalt(t.s);if(t.j<=0)t.j=z(S,1,3);if(t.a>=66)W.kiTrainer(S,c);}}
  W.trainerMarkt(S);
  S.s++;S.qu=S.quN;S.titel=S.titelN;S.abzug=S.abzugN||null;S.abzugN=null;S.wechsel=null;S.quN=null;S.ende=null;S.feier=null;S.zw=[];S.tag=null;
  // Jugend und Kadergroesse der Computer-Vereine
  for(const c of S.cl){if(W.mgrVon(S,c.i)>=0)continue;jugendKI(S,c);W.kiAuffuellen(S,c,c.l===5?{T:2,A:5,M:5,S:3}:{T:2,A:6,M:6,S:4});if(c.l===5){const L=W.kader(S,c.i);if(L.length>20){L.sort((a,b)=>W.roh(b)-W.roh(a)||a.i-b.i);for(const p of L.slice(20))W.entfern(S,p);}}
    else{const L=W.kader(S,c.i).sort((a,b)=>(W.roh(b)+(b.a<=21?0.8+0.3*b.l:0))-(W.roh(a)+(a.a<=21?0.8+0.3*a.l:0))||a.i-b.i);const max=c.ru>75?27:25;for(const p of L.slice(max))frei(S,p);}}
  // Vereinslose, die niemand braucht
  const F=S.sp.filter(p=>p&&p.c<0).sort((a,b)=>W.roh(b)-W.roh(a)||a.i-b.i);for(const p of F.slice(170))karriereEnde(S,p,true);
  W.auslandsPlaetze(S);
  for(let i=0;i<S.mgr.length;i++)W.jugendJahrgang(S,i);
  W.saisonStart(S,false);S.ph='plan';W.terminBeginn(S);};
function frei(S,p){W.versetz(S,p,-1);p.j=0;p.fr=0;p.g=0;delete p.tl;}
W.freigeben=frei;
function karriereEnde(S,p,still){const mi=W.mgrVon(S,p.c);const ti=(p.ti||[]).length;const wert=(p.ab|0)*0.5+(p.kt|0)*1.2+(p.kv|0)*0.5+ti*25;
  if(wert>150||mi>=0&&(p.ab|0)>=60){const v={};for(const h of p.h||[])v[h[1]]=(v[h[1]]||0)+h[3];let c=-1,b=-1;for(const k in v)if(v[k]>b){b=v[k];c=+k;}let mx=p.s;for(const h of p.h||[])if(h[8]>mx)mx=h[8];
    S.leg.push({n:W.name(p),nat:p.nat,p:p.p,ab:p.ab|0,kt:p.kt|0,kv:p.kv|0,ti:p.ti||[],c:c,e:S.s,m:mx,w:Math.round(wert),tk:p.tk|0,fj:p.fj|0,mg:mi>=0?mi:undefined});S.leg.sort((a,b)=>b.w-a.w);if(S.leg.length>220)S.leg.length=220;}
  if(mi>=0&&!still){const lang=(p.h||[]).filter(h=>h[1]===p.c).reduce((s,h)=>s+h[3],0);W.melde(S,'M',W.name(p)+' beendet mit '+p.a+' Jahren seine Karriere'+(lang?' ('+lang+' Spiele für deinen Verein)':'')+'.',{m:mi,g:1});
    if(lang>=120){const b=W.rund(S.cl[p.c].st.sitz*W.PREIS[S.cl[p.c].l]*0.35);W.buch(S,mi,'Sonstiges',b);S.cl[p.c].ft=kl(S.cl[p.c].ft+6,0,100);W.melde(S,'M','Abschiedsspiel für '+W.name(p)+': '+W.eur(b)+' Einnahmen, die Fans feiern ihn.',{m:mi,gut:1});}}
  else if(!still&&p.s>=6&&p.c>=0&&S.cl[p.c].l===1)W.melde(S,'C',W.name(p)+' ('+S.cl[p.c].kn+') beendet seine Karriere.',{c:p.c,l:1});
  if(!still&&(p.ab|0)>=150&&ch(S,0.22)&&S.tr.length<22){const mx=p.s;S.tr.push({v:p.v,n:p.n,s:kl(Math.round(1+mx*0.4+rnd(S)*3),2,7),a:p.a+1,j:z(S,1,3),g:0,ex:1});const t=S.tr[S.tr.length-1];t.g=W.trGehalt(t.s);}
  W.entfern(S,p);}
W.karriereEnde=karriereEnde;
// ---------- Jugend ----------
W.TG=[82,-32,14.5,17,3.5,15];
function talentWurf(S,q){const g=W.TG;return gew(S,[1,2,3],t=>g[t*2-2]+g[t*2-1]*q);}      // q 0..1 Guete
function jugendKI(S,c){if(c.l===5)return;const q=kl((c.ru-30)/70*0.6+c.jb*0.1,0,1);const n=ch(S,0.35+0.25*c.jb/2)?(ch(S,0.3+0.1*c.jb)?3:2):1;for(let i=0;i<n;i++){const nat=W.zufNat(S,c.ld),nn=W.zufName(S,nat);const p=gew(S,['T','A','M','S'],x=>({T:10,A:33,M:34,S:23})[x]);const a=z(S,17,19);const l=talentWurf(S,q);const s=kl(Math.round(0.9+q*2.0+(a-17)*0.45+(l-1)*0.25+glocke(S)*0.75),1,5);const y=W.neuSpieler(S,{v:nn[0],n:nn[1],nat:nat,p:p,s:s,a:a,l:l,t:100+z(S,0,12)*5});y.po=Math.max(W.potWurf(S,l),s+0.3);y.ei=W.eigenschaft(S,p);y.c=c.i;y.j=z(S,2,4);y.g=W.gehaltWunsch(y);y.jc=c.i;c.k.push(y.i);}}
W.jugendGuete=function(m){const b=(m.jbh[0]+m.jbh[1]+m.jbh[2])/3;return {n:lin(b,[[0,0.35],[1,1],[2,1.7],[3,2.4],[4,3.1]])+0.15*m.gel.ju,q:kl(b/4*0.75+m.gel.ju*0.06,0,1)};};
W.jugendJahrgang=function(S,mi,start){const m=S.mgr[mi],c=S.cl[m.c];if(!start)for(const y of m.jug){y.a++;if(y.s<4&&ch(S,[0,0.4,0.6,0.8][y.l]))y.s++;}
  const weg=m.jug.filter(y=>y.a>19);m.jug=m.jug.filter(y=>y.a<=19);for(const y of weg)W.melde(S,'M','Jugendspieler '+W.name(y)+' ist zu alt für die Jugend und verlässt den Verein.',{m:mi});
  const g=W.jugendGuete(m);let n=Math.floor(g.n)+(ch(S,g.n-Math.floor(g.n))?1:0);for(let i=0;i<n;i++){const y=W.jugendSpieler(S,c,g.q);m.jug.push(y);if(!start)W.melde(S,'M','Neu in deiner Jugend: '+W.name(y)+' ('+W.POS[y.p]+', '+y.a+' Jahre, Stärke '+y.s+', Talent '+W.TALENT[y.l]+').',{m:mi,gut:1});}};
W.jugendSpieler=function(S,c,q){const nat=W.zufNat(S,'DE'),nn=W.zufName(S,nat);const p=gew(S,['T','A','M','S'],x=>({T:10,A:32,M:33,S:25})[x]);const l=talentWurf(S,q);return {id:W.neuId(S),v:nn[0],n:nn[1],nat:nat,p:p,a:z(S,16,18),l:l,s:kl(Math.round(1+q*1.5+(l-1)*0.3+glocke(S)*0.7),1,4),t:100+z(S,0,10)*5,ei:W.eigenschaft(S,p),po:W.potWurf(S,l)};};
// ---------- Manager zum Saisonstart ----------
W.mgrSaisonStart=function(S,m,erste){const mi=S.mgr.indexOf(m),c=S.cl[m.c];if(!erste){m.finv=m.fin;m.fin={e:{},a:{}};m.jbh=[m.jbh[1],m.jbh[2],m.jb];}
  m.lager=[];m.bande=[];m.baA=[];m.kurve=[];m.zu=[];m.pra=0;m.raus=0;m.neu=null;m.neuA=null;m.halle=null;m.pr.L=Math.min(m.pr.L,W.PREIS[c.l]*2);m.sta=c.g;
  if(m.trikot){m.trikot.j--;if(m.trikot.j<=0)m.trikot=null;else W.buch(S,mi,'Trikotwerbung',m.trikot.b);}if(!m.trikot)W.trikotAngebote(S,mi);
  if(m.sname){m.sname.j--;if(m.sname.j<=0){W.melde(S,'M','Der Vertrag über den Stadionnamen „'+m.sname.f+'“ ist ausgelaufen.',{m:mi});c.st.n=m.sname.alt;m.sname=null;}else W.buch(S,mi,'Stadionname',m.sname.b);}if(!m.sname)W.namensAngebot(S,mi);
  for(const w of ['CL','EL'])if(S.qu[w].includes(m.c)){W.buch(S,mi,'Prämien',(w==='CL'?W.CLG:W.ELG).start);W.melde(S,'M','Du spielst in der '+W.WB[w]+'. Startgeld: '+W.mio((w==='CL'?W.CLG:W.ELG).start)+'.',{m:mi,gut:1});}
  if(erste)W.jugendJahrgang(S,mi,true);W.zielM(S,mi);m.auf=[];W.aufPruefen(S,mi);W.melde(S,'M','Ziel des Vorstands: '+W.ZIEL[m.ziel][0]+'. Prämie: '+W.mio(m.zpr)+'.',{m:mi});};
// Rang im Kader der Auslandsvereine (wer spielt dort regelmaessig)
// ---------- Laenderturniere (EM und WM) ----------
const EUROPA='DE EN ES IT FR NL PT BE TR SC AT CH GR DK CZ UA HR PL RS NO SE RO HU SK SI WA IE AL BA XK GE'.split(' ');
W.nationStaerke=function(S,nat){const L=S.sp.filter(p=>p&&p.nat===nat&&p.a>=19&&!(p.vl>6)).sort((a,b)=>W.roh(b)-W.roh(a)||a.i-b.i);const g={T:1,A:4,M:4,S:2};const k=[];let s=0;for(const p of L){if(g[p.p]>0){g[p.p]--;s+=W.roh(p);k.push(p);}if(k.length>=11)break;}return {n:nat,w:s/11,k:k,v:k.length};};
function laenderturnier(S,art,jahr,E){const zahl={};for(const p of S.sp)if(p)zahl[p.nat]=(zahl[p.nat]||0)+1;let L=Object.keys(zahl).filter(n=>zahl[n]>=11&&(art==='WM'||EUROPA.includes(n))).map(n=>W.nationStaerke(S,n)).filter(x=>x.v===11);L.sort((a,b)=>b.w-a.w||(a.n<b.n?-1:1));L=L.slice(0,16);if(L.length<8)return;while(L.length!==16&&L.length!==8)L.pop();
  let R=misch(S,L);const T={};const lauf=[];const nm=['Endspiel','Halbfinale','Viertelfinale','Achtelfinale'];let zweiter=null;const tore={};
  while(R.length>1){const n=[];const r=[];for(let i=0;i<R.length;i+=2){const a=R[i],b=R[i+1];const la=lin(a.w-b.w+glocke(S)*0.5,W.TORE)*0.92,lb=lin(b.w-a.w+glocke(S)*0.5,W.TORE)*0.92;let x=0,y=0;for(let q=0;q<15;q++){if(rnd(S)<la/15){x++;torN(S,a,tore);}if(rnd(S)<lb/15){y++;torN(S,b,tore);}}let e='';let w=x>y?a:y>x?b:null;if(!w){w=ch(S,0.5+(a.w-b.w)*0.05)?a:b;e=' n. E.';}r.push([a.n,b.n,x,y,e,w.n]);n.push(w);if(R.length===2)zweiter=w===a?b:a;}lauf.push({r:nm[Math.round(Math.log2(R.length))-1]||'Runde',e:r});R=n;}
  const sg=R[0];let tk=null;for(const i in tore)if(!tk||tore[i]>tk[1])tk=[+i,tore[i]];const p=tk?S.sp[tk[0]]:null;
  E.lt={art:art,j:jahr,s:sg.n,v:zweiter.n,lauf:lauf,tk:p?[W.name(p),p.nat,tk[1]]:null};
  for(const x of L)for(const q of x.k){q.ls=undefined;delete q.ls;q.la=(q.la|0)+1;q.t=Math.min(199,q.t+4);const mi=W.mgrVon(S,q.c);if(mi>=0&&x===sg){q.ti=q.ti||[];q.ti.push([S.s,art==='WM'?'Weltmeister':'Europameister']);W.melde(S,'M',W.name(q)+' ist '+(art==='WM'?'Weltmeister':'Europameister')+' mit '+W.landname(q.nat)+'!',{m:mi,gut:1,g:1});}else if(x===sg){q.ti=q.ti||[];q.ti.push([S.s,art==='WM'?'Weltmeister':'Europameister']);}}
  W.melde(S,'S',W.landname(sg.n)+' ist '+(art==='WM'?'Weltmeister':'Europameister')+' '+jahr+'. Im Endspiel wurde '+W.landname(zweiter.n)+' besiegt.',{l:1,g:1});}
function torN(S,x,tore){const p=gew(S,x.k.filter(q=>q.p!=='T'),q=>(q.p==='S'?10:q.p==='M'?5:1.5)*(1+q.s*0.1));tore[p.i]=(tore[p.i]||0)+1;}
})(typeof window!=='undefined'?(window.WF=window.WF||{}):(globalThis.WF=globalThis.WF||{}));
