// Neue Regeln: Ablauf der Saison, Ergebnisse eintragen, Entwicklung, Statistik, Saisonende
(function(W){
'use strict';
const {rnd,z,ch,aus,gew,misch,glocke,kl}=W;
// ---------- Tabellen ----------
// o: {art:'heim'|'aus'|'hin'|'rueck'|'form'}
W.tabelle=function(S,l,o){o=o||{};const T={};for(const c of W.ligaIds(S,l))T[c]={c:c,sp:0,s:0,u:0,n:0,t:0,g:0,p:0,f:[]};const E=S.erg[l];const von=o.art==='rueck'?17:o.art==='form'?Math.max(0,E.length-6):0,bis=o.art==='hin'?Math.min(17,E.length):E.length;
  for(let i=von;i<bis;i++){if(!E[i])continue;S.plan[l][i].forEach((p,j)=>{const e=E[i][j];if(!e)return;const x=T[p[0]],y=T[p[1]];if(!x||!y)return;if(o.art!=='aus')zaehl(x,e[0],e[1]);if(o.art!=='heim')zaehl(y,e[1],e[0]);});}
  const L=Object.values(T);if(!o.art||o.art==='hin')for(const x of L){const ab=S.abzug&&S.abzug[x.c];if(ab){x.p-=ab;x.ab=ab;}}
  L.sort((a,b)=>b.p-a.p||(b.t-b.g)-(a.t-a.g)||b.t-a.t||S.cl[b.c].ru-S.cl[a.c].ru||a.c-b.c);return L;};
function zaehl(x,t,g){x.sp++;x.t+=t;x.g+=g;if(t>g){x.s++;x.p+=3;x.f.push('S');}else if(t===g){x.u++;x.p++;x.f.push('U');}else{x.n++;x.f.push('N');}}
W.gruppe=function(S,w,g){const ids=S.eu[w].gr[g];const T={};for(const c of ids)T[c]={c:c,sp:0,s:0,u:0,n:0,t:0,g:0,p:0,f:[]};for(const e of S.eu[w].erg)if(e.g===g){zaehl(T[e.h],e.t[0],e.t[1]);zaehl(T[e.a],e.t[1],e.t[0]);}return Object.values(T).sort((a,b)=>b.p-a.p||(b.t-b.g)-(a.t-a.g)||b.t-a.t||S.cl[b.c].ru-S.cl[a.c].ru||a.c-b.c);};
W.plaetze=function(S){for(let l=1;l<=4;l++)if(S.erg[l].length)W.tabelle(S,l).forEach((x,i)=>{S.pl[x.c]=i+1;});};
// ---------- Verletzungen und Karten ----------
W.VERL=[[1,'Prellung'],[1,'Zerrung'],[2,'Muskelfaserriss'],[2,'Bluterguss'],[3,'Bänderdehnung'],[5,'Muskelbündelriss'],[6,'Bänderriss'],[9,'Meniskusschaden'],[13,'Knochenbruch'],[24,'Kreuzbandriss']];
W.verletze=function(S,p){const x=rnd(S);let w=x<0.55?z(S,1,2):x<0.85?z(S,3,6):x<0.97?z(S,7,14):z(S,16,28);let t=0;W.VERL.forEach((v,i)=>{if(w>=v[0])t=i;});if(w<=1)t=z(S,0,1);const m=W.mgrVon(S,p.c);if(m>=0)w=Math.max(1,Math.round(w*(1-0.08*S.mgr[m].gel.me)));p.vl=w;p.vt=t;p.t=Math.max(60,p.t-6);p.kv2=(p.kv2|0)+1;return w;};
// ---------- Ein Ergebnis eintragen ----------
W.eintragen=function(S,r){const H=S.cl[r.h],A=S.cl[r.a];const liga=r.wb==='L';
  if(liga){(S.erg[r.l][r.r-1]=S.erg[r.l][r.r-1]||[])[r.x]=r.t;}
  else if(r.wb==='P'){S.pok.alt.push({r:r.r,h:r.h,a:r.a,t:r.t,v:r.v,e:r.e,w:r.w});}
  else if(r.wb==='CL'||r.wb==='EL'){const e=S.eu[r.wb];if(r.r<=6)e.erg.push({g:r.x[0],h:r.h,a:r.a,t:r.t,r:r.r});else if(r.r===13){const q=e.ko[4][0];q.h=r.t;q.v=r.v;q.e=r.e;q.w=r.w;}else{const q=e.ko[Math.floor((r.r-5)/2)][r.x];if(r.r%2===1)q.h=r.t;else{q.r=r.t;q.v=r.v;q.e=r.e;q.w=r.w;}}}
  else if(r.wb==='R'){const q=S.rel[r.x];if(r.r===1)q.h=r.t;else{q.r=r.t;q.v=r.v;q.e=r.e;q.w=r.w;}}
  else if(r.wb==='SC')Object.assign(S.sc,{t:r.t,v:r.v,e:r.e,w:r.w});else if(r.wb==='WP')Object.assign(S.wp,{t:r.t,v:r.v,e:r.e,w:r.w});
  const tf={},vf={};for(const e of r.ev){if(e[2]>=0)tf[e[2]]=(tf[e[2]]||0)+1;if(e[3]>=0)vf[e[3]]=(vf[e[3]]||0)+1;}
  r.no={};
  for(const s of [0,1]){const c=s?A:H,mi=W.mgrVon(S,c.i);const eig=r.t[s],geg=r.t[1-s],d=kl(eig-geg,-3,3);
    for(const i of c.k){const p=S.sp[i];if(p&&p.ss>0){p.ss--;if(!p.ss)delete p.ss;}}
    const teil=(i,voll)=>{const p=S.sp[i];if(!p)return;p.sp=(p.sp|0)+1;p.ab=(p.ab|0)+1;p.gs=1;if(liga)p.ls2=(p.ls2|0)+1;const t=tf[i]||0,v=vf[i]||0;
      if(t){p.to=(p.to|0)+t;p.kt=(p.kt|0)+t;if(liga)p.lt=(p.lt|0)+t;else if(r.wb==='CL')p.ct=(p.ct|0)+t;else if(r.wb==='P')p.pt=(p.pt|0)+t;else if(r.wb==='EL')p.elt=(p.elt|0)+t;if(t>=3)dreier(S,p,t,r);}
      if(v){p.vo=(p.vo|0)+v;p.kv=(p.kv|0)+v;}
      if(voll||t||v){let n=3.45-0.33*d+glocke(S)*0.6;if(p.p==='T'||p.p==='A')n+=(geg-1.2)*(p.p==='T'?0.2:0.13);else if(p.p==='S'&&!t&&!v)n+=0.15;if(r.nt)n+=(r.nt[i]||0);else n-=t*0.9+v*0.5;const n2=kl(Math.round(n*2),2,12);p.no=(p.no|0)+n2;p.nn=(p.nn|0)+1;r.no[i]=n2/2;if(n2<=3)p.t=Math.min(199,p.t+1.5);}
      if(t)p.t=Math.min(199,p.t+Math.min(6,t*2));
      let k=p.p==='T'?z(S,1,2):z(S,5,9);k+=p.p==='T'?0:r.ein[s]-1;if(p.a>=32)k+=2;else if(p.a>=30)k+=1;if(p.ei===5)k-=3;if(!voll)k=Math.round(k*0.45);p.k=Math.max(40,p.k-Math.max(1,k));};
    for(const i of r.ids[s])teil(i,true);for(const i of r.sub[s])teil(i,false);
    // Karten und Verletzungen
    if(r.live){for(const i in r.gb){const p=S.sp[i];if(!p||p.c!==c.i)continue;karte(S,p,r.gb[i],mi,r);}for(const i in r.vl){const p=S.sp[i];if(!p||p.c!==c.i)continue;const w=W.verletze(S,p);if(mi>=0)W.melde(S,'M',W.name(p)+' ist verletzt ('+W.VERL[p.vt][1]+') und fällt '+w+(w===1?' Woche':' Wochen')+' aus.',{m:mi,p:p.i,w:1});}}
    else{const E=[0,1,1.35,1.9][r.ein[s]];const n=ch(S,0.88)?z(S,0,Math.round(3.4*E)):0;for(let i=0;i<n;i++){const p=S.sp[aus(S,r.ids[s])];if(p&&(p.p!=='T'||ch(S,0.2)))karte(S,p,ch(S,0.04)?2:ch(S,0.02)?3:1,mi,r);}
      if(ch(S,0.14)){const p=S.sp[aus(S,r.ids[s])];if(p&&!p.vl&&!(p.ei===10&&ch(S,0.7)))W.verletze(S,p);}}
    // Stimmung
    let f=d>0?1.6+(s===0?0.4:0.2)+(d>=3?0.8:0):d===0?(s===0?-0.3:0.4):-1.7-(d<=-3?1:0);if(!liga)f*=1.2;if(W.derby(S,r.h,r.a))f*=1.7;c.ft=Math.round(kl(c.ft+f+(55-c.ft)*0.025,0,100)*10)/10;
    if(mi>=0){const m=S.mgr[mi],b=m.bil;b.sp++;b.t+=eig;b.g+=geg;const sieg=r.w!==undefined&&!r.rs?r.w===c.i:d>0;const nied=r.w!==undefined&&!r.rs?r.w!==c.i:d<0;if(sieg)b.s++;else if(nied)b.n++;else b.u++;
      if(m.pra&&sieg)W.buch(S,mi,'Siegprämien',-W.praemie(S,m.c,m.pra));m.pra=0;
      m.letzt={wb:r.wb,r:r.r,h:r.h,a:r.a,t:r.t,v:r.v,e:r.e,t2:S.t};if(liga&&d>0){m.lauf=(m.lauf|0)+1;m.maxL=Math.max(m.maxL|0,m.lauf);}else if(liga)m.lauf=0;if(liga){if(d>=0){m.unb=(m.unb|0)+1;m.maxU=Math.max(m.maxU|0,m.unb);}else m.unb=0;}
      const rk=m.rk=m.rk||{};if(d>0&&(!rk.hs||eig-geg>rk.hs[0]))rk.hs=[eig-geg,eig+':'+geg+' gegen '+(s?H:A).kn,S.s];if(d<0&&(!rk.hn||geg-eig>rk.hn[0]))rk.hn=[geg-eig,eig+':'+geg+' gegen '+(s?H:A).kn,S.s];if(s===0&&r.zu&&(!rk.zu||r.zu.ges>rk.zu[0]))rk.zu=[r.zu.ges,'gegen '+A.kn,S.s];}}
  // Duell der Manager
  const x=W.mgrVon(S,r.h),y=W.mgrVon(S,r.a);if(x>=0&&y>=0){const k=Math.min(x,y)+'-'+Math.max(x,y);const D=S.duell=S.duell||{};const q=D[k]=D[k]||[0,0,0,[]];const dd=r.t[0]-r.t[1]+(r.w!==undefined&&r.t[0]===r.t[1]?(r.w===r.h?1:-1):0);const v=x<y?dd:-dd;q[v>0?0:v===0?1:2]++;q[3].push([S.s,r.wb,r.h,r.a,r.t[0],r.t[1]]);if(q[3].length>40)q[3].shift();}
  // Rekorde
  const df=Math.abs(r.t[0]-r.t[1]),su=r.t[0]+r.t[1];if(liga&&r.l===1||r.wb==='CL'||r.wb==='P'){rekord(S,'hs',[df,H.kn+' - '+A.kn+' '+r.t[0]+':'+r.t[1],S.s,r.wb],df>=6,(a,b)=>b[0]-a[0]);rekord(S,'tr2',[su,H.kn+' - '+A.kn+' '+r.t[0]+':'+r.t[1],S.s,r.wb],su>=8,(a,b)=>b[0]-a[0]);}
  if(r.zu&&r.zu.ges&&!r.zu.neu){const c=H;c.zs=c.zs||[0,0];if(liga){c.zs[0]+=r.zu.ges;c.zs[1]++;}rekord(S,'zu',[r.zu.ges,H.kn+' - '+A.kn,S.s],r.zu.ges>70000,(a,b)=>b[0]-a[0]);}
  // Prämien
  if(r.wb==='CL'||r.wb==='EL'){const G=r.wb==='CL'?W.CLG:W.ELG;if(r.r<=6){if(r.t[0]===r.t[1]){W.zahle(S,r.h,'Prämien',G.u);W.zahle(S,r.a,'Prämien',G.u);}else W.zahle(S,r.t[0]>r.t[1]?r.h:r.a,'Prämien',G.s);}}
  return r;};
W.praemie=function(S,c,st){return [0,1,2.4][st]*[0,5e4,2e4,6e3,2e3,1e3][S.cl[c].l]*4;};
function dreier(S,p,t,r){if(r.wb==='L'&&r.l!==1&&t<5)return;rekord(S,'ts',[t,W.name(p),S.cl[p.c].kn,S.s,W.WB[r.wb]+(r.wb==='L'?' '+r.l:'')],t>=4,(a,b)=>b[0]-a[0]);}
function rekord(S,k,e,ok,f){if(!ok)return;const R=S.rek[k]=S.rek[k]||[];R.push(e);R.sort(f);if(R.length>15)R.length=15;}
W.rekord=rekord;
function karte(S,p,a,mi,r){if(a===1){p.ge=(p.ge|0)+1;if(p.ge%5===0){p.ss=1;if(mi>=0)W.melde(S,'M',W.name(p)+' ist nach der '+p.ge+'. Gelben Karte ein Spiel gesperrt.',{m:mi,p:p.i,w:1});}}
  else if(a===2){p.gr=(p.gr|0)+1;p.ss=1;p.t=Math.max(60,p.t-2);if(mi>=0)W.melde(S,'M',W.name(p)+' ist nach Gelb-Rot ein Spiel gesperrt.',{m:mi,p:p.i,w:1});}
  else{p.ro=(p.ro|0)+1;p.ss=z(S,2,4);p.t=Math.max(60,p.t-4);if(mi>=0)W.melde(S,'M',W.name(p)+' ist nach einer Roten Karte '+p.ss+' Spiele gesperrt.',{m:mi,p:p.i,w:1});}}
// ---------- Spieltag ----------
W.tagStart=function(S){S.live=[];S.rest=[];S.zuS=null;for(const c of S.cl)c.w=Math.round(W.staerkeK(S,c.i)*100)/100;
  for(const p of W.paarungen(S)){const m=W.mgrVon(S,p.h)>=0||W.mgrVon(S,p.a)>=0;const zu=W.zuschauer(S,p);if(m){for(const c of [p.h,p.a]){const mi=W.mgrVon(S,c);if(mi>=0)W.aufPruefen(S,mi);}S.live.push(W.liveStart(S,p,zu));}else{const r=W.schnell(S,p);r.zu=zu;S.rest.push(r);}}
  S.ph=S.live.length?'spiel':'rechnen';if(!S.live.length)W.tagEnde(S);};
W.laeuft=function(S){return S.live.some(L=>L.ph!=='F');};
W.tick=function(S,n){for(let i=0;i<n;i++){let l=false;for(const L of S.live)if(L.ph!=='F'){W.liveMinute(S,L);l=true;}if(!l)break;}if(!W.laeuft(S))W.tagEnde(S);};
W.tagEnde=function(S){const k=W.KAL[S.t];const R=[];
  for(const p of S.sp)if(p)delete p.gs;
  for(const r of S.rest)R.push(W.eintragen(S,r));
  for(const L of S.live){const r=W.liveErgebnis(S,L);W.eintragen(S,r);const g=W.spielEinnahmen(S,r,L.zu||{ges:0,ein:0});L.geld=g;L.no=r.no;R.push(r);for(const c of [r.h,r.a]){const mi=W.mgrVon(S,c);if(mi>=0){S.mgr[mi].letzt.ein=g?g[mi]:0;S.mgr[mi].letzt.zu=L.zu?L.zu.ges:0;}}}
  S.letzt=S.mgr.map(m=>{if(k.a!=='L')return null;const r=R.find(q=>q.wb==='L'&&(q.h===m.c||q.a===m.c));if(!r)return null;const e=r.h===m.c?r.t[0]-r.t[1]:r.t[1]-r.t[0];return {pkt:e>0?3:e===0?1:0};});
  // Ergebnisliste fuer die Anzeige
  S.tag={t:S.t,e:R.map(r=>({wb:r.wb,l:r.l,h:r.h,a:r.a,t:r.t,v:r.v,e:r.e,w:r.w,rs:r.rs,to:r.ev.map(e=>[e[0],e[1],e[2]>=0&&S.sp[e[2]]?W.kurz(S.sp[e[2]]):'Eigentor'])}))};
  if(k.a==='L'){W.plaetze(S);elfDesTages(S,R);for(let i=0;i<S.mgr.length;i++){W.woche(S,i);W.zwang(S,i);vorstand(S,i);}
    for(const m of S.mgr){m.kurve=m.kurve||[];m.kurve.push(S.pl[m.c]);}
    if(k.n>=8&&k.n<=31)kiKrise(S,k.n);schlagzeilen(S,k.n);}
  else if(k.a==='P')pokalWeiter(S);else if(k.a==='E')europaWeiter(S,k.n);else if(k.a==='SC'){if(S.sc&&S.sc.w!==undefined){W.zahle(S,S.sc.w,'Prämien',1e6);S.cl[S.sc.w].ti[4]=(S.cl[S.sc.w].ti[4]|0)+1;W.titelM(S,S.sc.w,'Supercup');W.melde(S,'S',S.cl[S.sc.w].kn+' gewinnt den Supercup.',{c:S.sc.w,l:1});}}
  else if(k.a==='R'&&k.n===2){S.rel.forEach(q=>{W.melde(S,'S',S.cl[q.w].kn+' gewinnt die Relegation gegen '+S.cl[q.w===q.a?q.b:q.a].kn+'.',{c:q.w,l:1});});}
  else if(k.a==='W'&&S.wp&&S.wp.w!==undefined){W.zahle(S,S.wp.w,'Prämien',3e6);S.cl[S.wp.w].ti[5]=(S.cl[S.wp.w].ti[5]|0)+1;W.titelM(S,S.wp.w,'Weltpokal');W.melde(S,'S',S.cl[S.wp.w].kn+' gewinnt den Weltpokal gegen '+S.cl[S.wp.w===S.wp.h?S.wp.a:S.wp.h].kn+'.',{c:S.wp.w,l:1});}
  if(k.a==='L'&&k.n===34)relegation(S);
  S.rest=[];S.ph='nach';for(const m of S.mgr)m.f=false;W.erfolge(S);};
function kiKrise(S,n){for(let l=1;l<=4;l++){const T=W.tabelle(S,l,{art:'form'});const x=T[T.length-1];const c=S.cl[x.c];if(W.mgrVon(S,x.c)<0&&x.p<=2&&S.pl[x.c]>=12&&c.trw!==S.s&&ch(S,0.3)){c.trw=S.s;W.kiTrainer(S,c);}}}
function elfDesTages(S,R){S.edt=S.edt||{};for(let l=1;l<=4;l++){const L=[];for(const r of R)if(r.wb==='L'&&r.l===l)for(const i in r.no){const p=S.sp[i];if(p){const t=r.ev.filter(e=>e[2]===+i).length;L.push([r.no[i]-t*0.05,p,t]);}}L.sort((a,b)=>a[0]-b[0]||b[1].s-a[1].s||a[1].i-b[1].i);const n={T:1,A:4,M:4,S:2};const E=[];for(const x of L){if(n[x[1].p]>0){n[x[1].p]--;E.push(x);}}E.sort((a,b)=>'TAMS'.indexOf(a[1].p)-'TAMS'.indexOf(b[1].p));S.edt[l]=E.map(x=>{x[1].et=(x[1].et|0)+1;x[1].t=Math.min(199,x[1].t+2);return [W.kurz(x[1]),x[1].p,x[1].c,Math.round((x[0]+x[2]*0.05)*2)/2,x[2],x[1].i];});}}
// ---------- Pokale ----------
function pokalWeiter(S){const p=S.pok,E=p.alt.filter(x=>x.r===p.r);const s=E.map(x=>x.w);const r=p.r;if(r===6){p.sieger=s[0];const v=E[0].h===s[0]?E[0].a:E[0].h;W.zahle(S,s[0],'Prämien',W.POKSIEG);S.cl[s[0]].ti[1]++;W.titelM(S,s[0],'DFB-Pokal');W.melde(S,'S',S.cl[s[0]].n+' gewinnt den DFB-Pokal gegen '+S.cl[v].n+'.',{c:s[0],l:1,g:1});p.r=7;return;}
  for(const c of s)W.zahle(S,c,'Prämien',W.POKG[r+1]);misch(S,s);p.p=[];for(let i=0;i<s.length;i+=2){let a=s[i],b=s[i+1];if(r+1<6){const la=S.cl[a].l,lb=S.cl[b].l;if(la<=2&&lb>=3){const t=a;a=b;b=t;}}p.p.push([a,b]);}p.r++;
  for(let i=0;i<S.mgr.length;i++){const c=S.mgr[i].c;const w=E.find(x=>x.h===c||x.a===c);if(w)W.melde(S,'M',w.w===c?'Weiter im DFB-Pokal: '+W.RUNDEP[r+1]+' erreicht. '+gegner(S,p.p.find(x=>x.includes(c)),c,r+1===6):'Aus im DFB-Pokal ('+W.RUNDEP[r]+').',w.w===c?{m:i,gut:1}:{m:i});}}
// Auslosung in Worten
function gegner(S,x,c,neutral){if(!x)return '';const g=x[0]===c?x[1]:x[0],G=S.cl[g];return 'Die Auslosung: '+(neutral?'gegen ':x[0]===c?'zu Hause gegen ':'auswärts bei ')+G.kn+' ('+(G.l>=1&&G.l<=4?W.LIGAK[G.l]:G.l===5?'Oberliga':W.landname(G.ld))+').';}
function europaWeiter(S,n){for(const w of ['CL','EL']){const e=S.eu[w],G=w==='CL'?W.CLG:W.ELG;
    if(n===6){const A=[],B=[];for(let g=0;g<8;g++){const T=W.gruppe(S,w,g);A.push(T[0].c);B.push(T[1].c);for(const x of [T[0].c,T[1].c])W.zahle(S,x,'Prämien',G.r[1]);}
      let P=null;for(let v=0;v<80&&!P;v++){const b=misch(S,B.slice());const q=A.map((a,i)=>({a:b[i],b:a}));if(v>=60||q.every((x,i)=>B.indexOf(x.a)!==i&&S.cl[x.a].ld!==S.cl[x.b].ld))P=q;}e.ko[1]=P;euroMeldung(S,w,A.concat(B),'Achtelfinale');}
    else if(n===8||n===10){const r=n===8?1:2;const s=misch(S,e.ko[r].map(q=>q.w));for(const x of s)W.zahle(S,x,'Prämien',G.r[r+1]);const q=[];for(let i=0;i<s.length;i+=2)q.push({a:s[i],b:s[i+1]});e.ko[r+1]=q;euroMeldung(S,w,s,r===1?'Viertelfinale':'Halbfinale');}
    else if(n===12){const s=e.ko[3].map(q=>q.w);for(const x of s)W.zahle(S,x,'Prämien',G.r[4]);e.ko[4]=[{a:s[0],b:s[1]}];euroMeldung(S,w,s,'Endspiel');}
    else if(n===13){const q=e.ko[4][0];e.sieger=q.w;W.zahle(S,q.w,'Prämien',G.sieg);S.cl[q.w].ti[w==='CL'?2:3]++;W.titelM(S,q.w,W.WB[w]);W.melde(S,'S',S.cl[q.w].n+' gewinnt die '+W.WB[w]+' gegen '+S.cl[q.w===q.a?q.b:q.a].n+'.',{c:q.w,l:1,g:1});}}}
function euroMeldung(S,w,s,t){for(let i=0;i<S.mgr.length;i++)if(s.includes(S.mgr[i].c)){const c=S.mgr[i].c;const q=(S.eu[w].ko[{Achtelfinale:1,Viertelfinale:2,Halbfinale:3,Endspiel:4}[t]]||[]).find(q=>q.a===c||q.b===c);const g=q?S.cl[q.a===c?q.b:q.a]:null;W.melde(S,'M',W.WB[w]+': '+t+' erreicht!'+(g?' Gegner: '+g.kn+' ('+(g.l?W.LIGAK[g.l]:W.landname(g.ld))+').':''),{m:i,gut:1});}}
W.titelM=function(S,c,t){for(const p of W.kader(S,c)){p.ti=p.ti||[];p.ti.push([S.s,t]);if(p.ti.length>30)p.ti.shift();}const m=W.mgrVon(S,c);if(m>=0){S.mgr[m].bil.ti.push([S.s,t,c]);S.cl[c].ft=kl(S.cl[c].ft+12,0,100);S.mgr[m].ver=kl(S.mgr[m].ver+15,0,100);S.feier=S.feier||[];S.feier.push({m:m,t:t});}};
function relegation(S){S.rel=[];for(let l=1;l<=3;l++){const o=W.tabelle(S,l),u=W.tabelle(S,l+1);S.rel.push({a:o[15].c,b:u[2].c,l:l});}}
// ---------- Vorstand ----------
W.ZIEL=[['Klassenerhalt',15],['Platz im Mittelfeld (12 oder besser)',12],['Einstelliger Platz (9 oder besser)',9],['Oberes Drittel (6 oder besser)',6],['Spitzengruppe (3 oder besser)',3],['Meisterschaft',1]];
function zielSetzen(S,mi){const m=S.mgr[mi],c=S.cl[m.c];const L=W.ligaIds(S,c.l).map(i=>[W.staerkeK(S,i)*10+S.cl[i].ru*0.15,i]).sort((a,b)=>b[0]-a[0]);const r=L.findIndex(x=>x[1]===m.c)+1+(S.stufe===0?2:S.stufe===2?-1:0);m.ziel=r<=1?5:r<=3?4:r<=6?3:r<=10?2:r<=14?1:0;m.zpr=W.rund([0,16e5,5e5,17e4,6e4][c.l]*(1+m.ziel*0.45));}
function vorstand(S,mi){const m=S.mgr[mi],n=W.ligaTag(S);const e=S.letzt[mi];let d=e?(e.pkt===3?0.9:e.pkt===1?0:-0.9):0;if(n>=5)d+=kl((W.ZIEL[m.ziel][1]-S.pl[m.c])*0.28,-1.9,1.3);if(S.cl[m.c].g<-1e6)d-=0.5;m.ver=Math.round(kl(m.ver+d+(50-m.ver)*0.012,0,100)*10)/10;
  if(m.ver<18&&!m.warn){m.warn=1;W.melde(S,'M','Der Vorstand ist unzufrieden. Ziel: '+W.ZIEL[m.ziel][0]+'.',{m:mi,w:1});}if(m.ver>35)m.warn=0;
  if(S.entl&&m.ver<=2&&n>=10&&n<=33&&!m.raus){entlassen(S,mi);}}
function entlassen(S,mi){const m=S.mgr[mi],c=S.cl[m.c];m.raus=1;m.bil.ent++;W.melde(S,'M','Der Vorstand von '+c.kn+' hat dich entlassen. Such dir einen neuen Verein aus.',{m:mi,w:1,g:1});m.neu=stellen(S,c.ru-4,3,c.i);m.ver=0;}
function stellen(S,ru,n,nicht){const L=S.cl.filter(c=>c.l>=1&&c.l<=4&&c.i!==nicht&&W.mgrVon(S,c.i)<0);L.sort((a,b)=>Math.abs(a.ru-ru)-Math.abs(b.ru-ru)||a.i-b.i);return misch(S,L.slice(0,10)).slice(0,n).map(c=>c.i);}
W.stellen=stellen;W.zielM=zielSetzen;
W.vereinWechseln=function(S,mi,neu){const m=S.mgr[mi],a=S.cl[m.c],b=S.cl[neu];m.bil.ver.push([S.s,a.i]);a.jb=2;if(a.g<-1e6)a.g=-1e6;for(const p of W.kader(S,a.i))if(p.tl)delete p.tl;m.c=neu;
  Object.assign(m,{auf:[],stamm:[],kap:-1,elf:-1,sch:0,jug:[],gel:{tr:0,ju:0,me:0,sh:0,vi:0},bande:[],trikot:null,sname:null,ang:[],ver:55,raus:0,neu:null,warn:0,fin:{e:{},a:{}},finv:null,ez:[],lager:[],trA:null,baA:[],pr:{L:W.PREIS[b.l],P:W.PREIS[b.l]+5,E:45},kurve:[]});b.g=Math.max(b.g,[0,6e6,25e5,8e5,25e4][b.l]);zielSetzen(S,mi);W.trikotAngebote(S,mi);W.aufPruefen(S,mi);W.melde(S,'C',m.n+' ist neuer Manager bei '+b.n+'.',{c:neu,l:b.l,g:1});};
// ---------- Aufstellung pruefen, Luecken durch den Co-Trainer fuellen ----------
W.aufPruefen=function(S,mi,melden){const m=S.mgr[mi];const alt=m.auf.slice();let a=m.auf.filter(i=>{const p=S.sp[i];return p&&p.c===m.c&&W.fit(p);});let L=W.kader(S,m.c);if((L.filter(W.fit).length<11||!L.some(p=>p.p==='T'&&W.fit(p)))&&W.eigenesSpiel(S,mi)){W.notSpieler(S,mi);L=W.kader(S,m.c);}
  if(a.length<11||!a.some(i=>S.sp[i].p==='T')){if(a.length<6){a=W.besteElf(S,W.kader(S,m.c),S.cl[m.c].sys);}
    else{const weg=alt.filter(i=>!a.includes(i)).map(i=>S.sp[i]&&S.sp[i].p);if(!a.some(i=>S.sp[i].p==='T')){const t=L.filter(p=>p.p==='T'&&W.fit(p)).sort((x,y)=>W.eff(y)-W.eff(x)||x.i-y.i)[0];if(t){if(a.length>=11)a.pop();a.push(t.i);}}
      while(a.length<11){const F=W.kader(S,m.c).filter(p=>W.fit(p)&&!a.includes(p.i)&&p.p!=='T').sort((x,y)=>W.eff(y)-W.eff(x)||x.i-y.i);if(!F.length)break;let q=null;while(weg.length&&!q){const w=weg.shift();q=F.find(p=>p.p===w);}a.push((q||F[0]).i);}}}
  if(a.length>11)a.length=11;m.auf=a;};
// Notfall: zu wenige gesunde Spieler oder kein Torwart -> Amateure aus der zweiten Mannschaft
W.notSpieler=function(S,mi){const m=S.mgr[mi],c=S.cl[m.c];const fit=()=>W.kader(S,m.c).filter(W.fit);const neu=q=>{const nn=W.zufName(S,'DE');const p=W.neuSpieler(S,{v:nn[0],n:nn[1],nat:'DE',p:q,s:c.l<=2?2:1,a:z(S,18,22),l:1});p.po=p.s+0.5;p.ei=0;p.c=c.i;p.j=1;p.g=W.gehaltWunsch(p);c.k.push(p.i);W.melde(S,'M','Aus der zweiten Mannschaft rückt '+W.name(p)+' ('+W.POS[q]+') auf.',{m:mi,p:p.i});};
  if(!fit().some(p=>p.p==='T'))neu('T');let n=0;while(fit().length<11&&n++<11)neu(['A','M','S'][n%3]);};
// Zwangsverkauf, wenn das Konto viel zu weit im Minus ist
W.zwang=function(S,mi){const m=S.mgr[mi],c=S.cl[m.c];const g=-Math.max(5e5,W.kreditMax(S,mi)-m.sch);if(c.g>=g)return;const L=W.kader(S,m.c).filter(p=>p.lv===undefined&&!p.nc).sort((a,b)=>W.marktwert(b)-W.marktwert(a)||a.i-b.i);if(L.length<=15){if(c.g<3*g){c.g=0;m.sch=0;S.abzug=S.abzug||{};S.abzug[m.c]=(S.abzug[m.c]||0)+9;m.ver=kl(m.ver-30,0,100);W.melde(S,'M','Insolvenz! Die Schulden werden erlassen, dafür zieht der DFB dir 9 Punkte ab.',{m:mi,w:1,g:1});}return;}const p=L[Math.min(L.length-1,z(S,0,3))];const b=W.rund(W.marktwert(p)*0.75);const K=S.cl.filter(x=>x.l!==5&&W.mgrVon(S,x.i)<0&&x.k.length<27);K.sort((x,y)=>Math.abs((x.w||5)-W.roh(p))-Math.abs((y.w||5)-W.roh(p))||x.i-y.i);const k=aus(S,K.slice(0,10));k.g+=Math.round(b*0.6);W.transfer(S,p,k.i,b,{j:2,sofort:!W.nachHinrunde(S)});W.melde(S,'M','Dein Konto ist zu weit im Minus. Der Vorstand verkauft '+W.name(p)+' für '+W.eur(b)+' an '+k.kn+'.',{m:mi,w:1,g:1});m.ver=kl(m.ver-6,0,100);};
// ---------- Woche: Erholung, Entwicklung, Markt ----------
W.WUCHS=1.7;
W.entwicklung=function(S){for(const c of S.cl){if(c.l===5)continue;const mi=W.mgrVon(S,c.i),m=mi>=0?S.mgr[mi]:null;const tf=(0.85+0.04*(c.tr?c.tr.s:3))*(m?(1+0.06*m.gel.tr)*[0,0.8,1,1.25][m.tr]:1+0.02*c.jb);
    for(const i of c.k){const p=S.sp[i];if(!p||p.lx)continue;const af=W.altFaktor(p.a);let d;const spielt=c.l===0?0:p.gs;
      if(af>0){d=W.WUCHS*af*[0,0.8,1,1.4][p.l]*kl(((p.po||p.s)-W.genau(p))/1.3,0,1)*(spielt?1:0.42)*tf;if(m&&m.ez.includes(p.i))d*=1.5;if(p.vl>0)d=0;}else d=1.9*af*(spielt?0.7:1.2);
      p.t=Math.round((p.t+d)*10)/10;stufe(S,p,mi);}}};
function stufe(S,p,mi){if(p.t>=200&&p.s>=9)p.t=199;else if(p.t>=200){p.s++;p.t=Math.round((p.t-100)*10)/10;if(p.t>150)p.t=100;if(p.po<p.s+0.1)p.po=p.s+0.1;if(mi>=0)W.melde(S,'M',W.name(p)+' ist besser geworden: Stärke '+p.s+'.',{m:mi,p:p.i,gut:1});}
  if(p.t<70){if(p.s>1){p.s--;p.t=112;if(mi>=0)W.melde(S,'M',W.name(p)+' hat nachgelassen: Stärke '+p.s+'.',{m:mi,p:p.i});}else p.t=70;}}
W.stufe=stufe;
W.erholung=function(S,a){for(const c of S.cl){const mi=W.mgrVon(S,c.i),m=mi>=0?S.mgr[mi]:null;const b=(a==='L'?4:1)+(m?m.gel.me*0.3+(m.tr===1?1:m.tr===3?-1:0):0);for(const i of c.k){const p=S.sp[i];if(!p)continue;let d=b+(p.gs?0:a==='L'?3:2);if(m&&a==='L'&&m.ez.includes(i))d-=1;if(p.tl&&mi>=0)p.k=Math.min(85,p.k+d);else p.k=Math.min(100,p.k+d);p.k=Math.round(p.k*10)/10;if(a==='L'&&p.vl>0){p.vl--;if(!p.vl){delete p.vl;delete p.vt;if(mi>=0)W.melde(S,'M',W.name(p)+' ist wieder gesund.',{m:mi,p:p.i,gut:1});}}}}};
// Vorbereitung eines Termins
W.terminBeginn=function(S){const k=W.KAL[S.t];
  if(k.a==='So'){W.marktWoche(S,k.n===1?0.75:0.65);if(k.n===2)W.kiListen(S);}
  else if(k.a==='L'){W.marktWoche(S,k.n<=17?(k.n<=3?0.16:0.045):0);if(k.n===8)W.kiListen(S);}
  if(k.a==='W'){for(const p of S.sp)if(p){p.k=Math.min(100,p.k+22);if(p.vl>0){p.vl=Math.max(0,p.vl-3);if(!p.vl){delete p.vl;delete p.vt;}}}W.marktWoche(S,0.45);
    for(const p of S.sp)if(p&&p.a>=33&&!p.ke&&ch(S,W.endeRisiko(p.a)*0.35)){p.ke=S.s;const mi=W.mgrVon(S,p.c);if(mi>=0)W.melde(S,'M',W.name(p)+': „Nach dem Ende meines Vertrages beende ich meine Karriere.“',{m:mi,p:p.i,w:1});}
    for(let i=0;i<S.mgr.length;i++){const m=S.mgr[i];m.halle={p:W.rund([0,8e5,35e4,12e4,5e4][S.cl[m.c].l])};const L=W.kader(S,m.c).filter(p=>p.j===1&&!p.ke&&!p.nc&&p.lv===undefined);if(L.length)W.melde(S,'M','Verträge laufen im Sommer aus: '+L.map(W.kurz).join(', ')+'.',{m:i,w:1});}
    S.wp=null;const h=S.titel.CL;const G=S.cl.filter(c=>c.sa);if(h>=0&&G.length){const g=gew(S,G,c=>W.staerkeK(S,c.i));S.wp={h:h,a:g.i};}}
  for(let i=0;i<S.mgr.length;i++){const m=S.mgr[i];m.f=false;if(['L','So','W'].includes(k.a))W.angebote(S,i);if(k.a==='L'&&k.n>=3&&k.n<=30)W.bandenAngebote(S,i);if(k.a==='L'&&k.n>=2)W.zufall(S,i);if(k.a==='L'&&k.n===30){const L=W.kader(S,m.c).filter(p=>p.j===1&&!p.ke&&!p.nc&&p.lv===undefined);if(L.length)W.melde(S,'M','Letzte Erinnerung, Vertrag endet: '+L.map(W.kurz).join(', ')+'.',{m:i,w:1});}const vor=m.auf.slice();W.aufPruefen(S,i);if(vor.length>=11&&!(k.a==='So'&&k.n===1)){const raus=vor.filter(x=>!m.auf.includes(x)&&S.sp[x]&&S.sp[x].c===m.c),rein=m.auf.filter(x=>!vor.includes(x));if(raus.length&&rein.length)W.melde(S,'M','Dein Co-Trainer hat umgestellt: '+rein.map(x=>W.kurz(S.sp[x])).join(', ')+' für '+raus.map(x=>W.kurz(S.sp[x])).join(', ')+'.',{m:i,g:1});}}};
// Weiter zum naechsten Termin, Termine ohne eigene Beteiligung werden durchgerechnet
W.vorran=function(S){S.zw=[];for(let n=0;n<70;n++){const k=W.KAL[S.t];
    if(k.a==='SE')return;
    if(k.a==='L')W.entwicklung(S);if(k.a!=='So'&&k.a!=='W')W.erholung(S,k.a);
    S.t++;const q=W.KAL[S.t];if(q.a==='SE'){W.saisonEnde(S);return;}
    S.ph='plan';W.terminBeginn(S);
    if(q.a==='So'||q.a==='W')return;if(S.mgr.some((m,i)=>W.eigenesSpiel(S,i)))return;
    S.live=[];W.tagStart(S);if(S.tag&&S.tag.e.length)S.zw.push({t:S.t,e:S.tag.e.filter(x=>x.wb!=='L').slice(0,40)});}};
// ---------- Schlagzeilen ----------
function schlagzeilen(S,n){for(let l=1;l<=4;l++){const E=S.tag.e.filter(e=>e.wb==='L'&&e.l===l);if(!E.length)continue;const T=W.tabelle(S,l);const f=S.cl[T[0].c].kn;const o=[];const h=E.slice().sort((a,b)=>Math.abs(b.t[0]-b.t[1])-Math.abs(a.t[0]-a.t[1]))[0];const d=Math.abs(h.t[0]-h.t[1]);const sg=h.t[0]>h.t[1]?h.h:h.a,vl=sg===h.h?h.a:h.h;if(d>=4)o.push(aus(S,['Torfestival! ','Kantersieg! ','Eine Klasse für sich: '])+S.cl[sg].kn+' schlägt '+S.cl[vl].kn+' mit '+Math.max(...h.t)+':'+Math.min(...h.t)+'.');
    const u=E.find(e=>{const w=e.t[0]>e.t[1]?e.h:e.t[1]>e.t[0]?e.a:-1;if(w<0)return false;const v=w===e.h?e.a:e.h;return S.cl[v].ru-S.cl[w].ru>=16;});if(u){const w=u.t[0]>u.t[1]?u.h:u.a;const v=w===u.h?u.a:u.h;o.push(aus(S,['Sensation: ','Überraschung: ','Was für ein Coup! '])+S.cl[w].kn+' besiegt '+S.cl[v].kn+' mit '+Math.max(...u.t)+':'+Math.min(...u.t)+'.');}
    const dy=E.find(e=>W.derby(S,e.h,e.a));if(dy)o.push('Derby: '+S.cl[dy.h].kn+' gegen '+S.cl[dy.a].kn+' endet '+dy.t[0]+':'+dy.t[1]+'.');
    if(n===17)o.push('Herbstmeister ist '+f+'.');else if(n===34)o.push(l===1?S.cl[T[0].c].n+' ist Deutscher Meister!':S.cl[T[0].c].n+' ist Meister der '+W.LIGA[l]+'.');else if(!o.length)o.push(f+' führt die Tabelle der '+W.LIGA[l]+' mit '+T[0].p+' Punkten an.');
    W.melde(S,'Z',o.join(' '),{l:l,n:n});}}
})(typeof window!=='undefined'?(window.WF=window.WF||{}):(globalThis.WF=globalThis.WF||{}));
