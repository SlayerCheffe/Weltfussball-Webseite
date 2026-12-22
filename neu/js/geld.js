// Neue Regeln: Zuschauer, Einnahmen, Ausgaben, Werbung, Stadion, Gelaende, Kredit, Steuer
(function(W){
'use strict';
const {rnd,z,ch,aus,gew,glocke,kl}=W;
W.LF=[1,1,0.74,0.52,0.36,0.2];                        // Zugkraft der Liga
W.TV=l=>pl=>l===1?9e6+75e4*(18-pl):l===2?4e6+25e4*(18-pl):l===3?11e5+4e4*(18-pl):25e4+1e4*(18-pl);
W.FEST=[6e6,6e6,3e6,12e5,4e5,1e5];                    // Verwaltung je Saison
W.CLG={start:6e6,s:1e6,u:35e4,r:[0,4e6,5e6,65e5,8e6],sieg:6e6};
W.ELG={start:22e5,s:4e5,u:15e4,r:[0,13e5,19e5,28e5,4e6],sieg:25e5};
W.POKG=[0,15e4,35e4,8e5,17e5,34e5,3e6];W.POKSIEG=15e5; // Praemie fuer das Erreichen der Runde, Sieger zusaetzlich
W.LIGAPR=[0,[5e6,25e5,15e5],[15e5,1e6,5e5],[5e5,3e5,2e5],[15e4,1e5,5e4]];
W.preisArt=function(wb){return wb==='L'||wb==='R'?'L':wb==='CL'||wb==='EL'?'E':'P';};
W.fair=function(S,c,wb){const l=S.cl[c].l||1;return wb==='CL'?45:wb==='EL'?38:wb==='L'||wb==='R'?W.PREIS[l]:W.PREIS[l]+5;};
W.preisFaktor=function(r){return kl(r>1?1-0.95*(r-1):1+0.35*(1-r),0.12,1.25);};
W.publikum=function(S,c){let n=0;for(const i of S.cl[c].k){const p=S.sp[i];if(p&&p.ei===8)n++;}return Math.min(3,n);};
// ---------- Zuschauer ----------
W.zuschauer=function(S,p,fest){const c=S.cl[p.h],g=S.cl[p.a],m=W.mgrVon(S,p.h);if(p.neu){const n=p.wb==='SC'?55000:p.wb==='WP'?60000:74000;return {steh:0,sitz:n,ges:n,ein:0,pr:0,neu:1};}
  const l=c.l||1;let n=c.fans*1000*W.LF[l]*(0.85+0.3*c.ft/100)*(1+0.02*W.publikum(S,p.h));
  if(p.wb==='L'){const st=p.r;if(st>=4)n*=1.17-0.021*((S.pl[p.h]||9)-1);n*=1+kl((g.fans-40)*0.0022,-0.08,0.13);if(st>=31&&((S.pl[p.h]||9)<=4||(S.pl[p.h]||9)>=14))n*=1.08;}
  else if(p.wb==='P')n*=(0.68+0.08*p.r)*(1+kl(((c.l||1)-(g.l||1))*0.14,-0.2,0.42));
  else if(p.wb==='CL')n*=1.02+0.05*Math.max(0,p.r-6)*0.5;else if(p.wb==='EL')n*=0.86+0.06*Math.max(0,p.r-6)*0.5;else if(p.wb==='R')n*=1.25;
  if(W.derby(S,p.h,p.a))n*=1.15;
  const art=W.preisArt(p.wb);const fair=W.fair(S,p.h,p.wb);const pr=m>=0?S.mgr[m].pr[art]:fair;n*=W.preisFaktor(pr/fair);if(!fest)n*=0.96+rnd(S)*0.08;
  let a=n*0.34,b=n*0.66;const st=c.st;let steh=Math.min(st.steh,a),sitz=Math.min(st.sitz,b);const ra=a-steh,rb=b-sitz;sitz=Math.min(st.sitz,sitz+ra*0.5);steh=Math.min(st.steh,steh+rb*0.6);steh=Math.round(steh);sitz=Math.round(sitz);
  return {steh:steh,sitz:sitz,ges:steh+sitz,pr:pr,ein:Math.round(sitz*pr+steh*pr*0.45)};};
// ---------- Buchungen ----------
W.buch=function(S,mi,kat,b){const m=S.mgr[mi];b=Math.round(b);if(!b)return;S.cl[m.c].g+=b;const f=b>0?m.fin.e:m.fin.a;f[kat]=(f[kat]||0)+Math.abs(b);};
W.zahle=function(S,c,kat,b){const m=W.mgrVon(S,c);if(m>=0)W.buch(S,m,kat,b);else S.cl[c].g+=Math.round(b*(b>0?0.7:1));};
W.spielEinnahmen=function(S,p,zu){const mh=W.mgrVon(S,p.h),ma=W.mgrVon(S,p.a);if(mh<0&&ma<0)return null;const r={};
  if(p.neu){for(const m of [mh,ma])if(m>=0){const b=p.wb==='CL'?3e6:p.wb==='EL'?15e5:p.wb==='SC'?1e6:p.wb==='WP'?25e5:15e5;W.buch(S,m,'Eintritt',b);r[m]=b;}return r;}
  const teilt=p.wb==='P'||p.wb==='R'?0:1;const cat=m=>zu.ges*2.2*(1+0.15*S.mgr[m].gel.sh);
  if(teilt){if(mh>=0){W.buch(S,mh,'Eintritt',zu.ein);W.buch(S,mh,'Imbiss und Getränke',cat(mh));r[mh]=zu.ein;}}
  else{if(mh>=0){W.buch(S,mh,'Eintritt',zu.ein/2);W.buch(S,mh,'Imbiss und Getränke',cat(mh));r[mh]=Math.round(zu.ein/2);}if(ma>=0){W.buch(S,ma,'Eintritt',zu.ein/2);r[ma]=Math.round(zu.ein/2);}}
  return r;};
W.gehaltSumme=function(S,c){let s=0;for(const i of S.cl[c].k){const p=S.sp[i];if(p)s+=p.g;}return s;};
W.unterhaltStadion=function(S,c){const x=S.cl[c];return Math.round((x.st.sitz*45+x.st.steh*18)*[1,1,0.85,0.6,0.45,0.3][x.l]);};
W.GEL={tr:{n:'Trainingsgelände',t:'Technik steigt schneller (je Stufe 6 %)',k:1},ju:{n:'Jugendinternat',t:'mehr und bessere Talente',k:1},me:{n:'Medizinzentrum',t:'Verletzungen heilen schneller, mehr Erholung',k:0.8},sh:{n:'Fanshop',t:'mehr Geld aus Fanartikeln und Imbiss (je Stufe 15 %)',k:0.6},vi:{n:'VIP-Logen',t:'feste Einnahme je Saison, abhängig von der Liga',k:1.2}};
W.gelKosten=function(a,stufe){return Math.round([1e6,25e5,5e6,9e6,15e6][stufe]*W.GEL[a].k);};
W.gelUnterhalt=function(m){let s=0;for(const a in W.GEL)for(let i=0;i<m.gel[a];i++)s+=W.gelKosten(a,i)*0.06;return Math.round(s);};
W.LOGE=[0,9e5,4e5,15e4,5e4,2e4];
W.fanartikel=function(S,c){const x=S.cl[c],l=x.l||1;return x.fans*1000*[60,60,34,20,12,6][l]*(0.6+0.8*x.ft/100)*(1+0.03*W.publikum(S,c));};
W.JUGEND=[0,1e6,3e6,6e6,1e7];
W.trikotBasis=function(S,c){const x=S.cl[c],r=x.ru;return Math.max(6e4,x.l<=1?25e5+(r-60)*35e4:x.l===2?12e5+(r-50)*1e5:x.l===3?35e4+(r-35)*3e4:12e4+(r-28)*12e3);};
// Woechentliche Kosten und Einnahmen eines Managers (an jedem Ligaspieltag 1/34 der Saison)
W.woche=function(S,mi){const m=S.mgr[mi],c=S.cl[m.c],w=1/34;const b=(k,x)=>W.buch(S,mi,k,x*w);
  b('Gehälter',-W.gehaltSumme(S,m.c));if(c.tr)b('Trainer',-c.tr.g);b('Stadion',-W.unterhaltStadion(S,m.c));b('Verwaltung',-W.FEST[c.l]);b('Gelände',-W.gelUnterhalt(m));b('Jugend',-W.JUGEND[m.jb]);
  b('Fernsehen',W.TV(c.l)(S.pl[m.c]||9));b('Fanartikel',W.fanartikel(S,m.c)*(1+0.15*m.gel.sh));if(m.gel.vi)b('VIP-Logen',W.LOGE[c.l]*m.gel.vi);
  if(m.sch>0)b('Zinsen',-m.sch*0.1);if(c.g<0)b('Zinsen',c.g*0.15);
  if(m.trikot&&m.trikot.art===2){const e=S.letzt&&S.letzt[mi];if(e&&e.pkt)W.buch(S,mi,'Trikotwerbung',e.pkt*m.trikot.p);}};
// ---------- Werbung ----------
const FIRMA=['Blitz-Reifen','Kicker-Kola','Nordlicht Strom','Fuchs Versicherung','Brezel-König','Adler Bau','Sonnenbad Reisen','Pixelwerk','Kronen-Malz','Turbo-Tarif','Hansa Fenster','Bergquell','Rasenfein','Goldhahn Nudeln','Doppelpass Sport','Wolke 7 Matratzen','Ruhrstahl','Zapp-TV','Möbel Montag','Elfer-Eis','Sauber & Co.','Autohaus Libero','Kabel Klar','Grillmeister','Funkhaus Süd','Fahrrad Flitz'];
W.trikotAngebote=function(S,mi){const m=S.mgr[mi],b=W.trikotBasis(S,m.c);const f=W.misch(S,FIRMA.slice()).slice(0,3);const r=x=>W.rund(b*x*(0.92+rnd(S)*0.16));
  m.trA=[{f:f[0],art:1,b:r(1),j:z(S,1,3)},{f:f[1],art:2,b:r(0.55),p:W.rund(b*0.0125*(0.95+rnd(S)*0.1)),j:z(S,1,2)},{f:f[2],art:3,b:r(0.7),e:r(0.55),j:1}];};
W.bandenAngebote=function(S,mi){const m=S.mgr[mi];m.baA=[];if(m.bande.length>=3)return;const b=W.trikotBasis(S,m.c)*0.22*(1.16-0.018*((S.pl[m.c]||9)-1));const f=W.misch(S,FIRMA.filter(x=>!m.bande.some(y=>y.f===x)));const n=z(S,0,3);for(let i=0;i<n;i++)m.baA.push({f:f[i],b:W.rund(b*(0.7+rnd(S)*0.65))});};
W.namensAngebot=function(S,mi){const m=S.mgr[mi];m.naA={f:aus(S,FIRMA)+(ch(S,0.5)?' Arena':' Park'),b:W.rund(W.trikotBasis(S,m.c)*(0.3+rnd(S)*0.12)),j:3};};
// ---------- Stadionbau ----------
W.MAXPLATZ=100000;
W.bauPreis=function(S,c,steh,sitz){const st=S.cl[c].st;let k=0;let g=st.steh+st.sitz;for(const b of st.bau)g+=b.steh+b.sitz;const f=x=>x<20000?1:x<40000?1.25:x<60000?1.6:x<80000?2.1:2.8;for(let i=0;i<steh;i+=1000){k+=350*1000*f(g);g+=1000;}for(let i=0;i<sitz;i+=1000){k+=1100*1000*f(g);g+=1000;}return Math.round(k);};
W.bauZeit=function(n){return Math.min(34,2+Math.ceil(n/1000*0.8));};
// ---------- Kredit ----------
W.kreditMax=function(S,mi){const m=S.mgr[mi];let v=0;for(const i of S.cl[m.c].k){const p=S.sp[i];if(p&&p.lv===undefined)v+=W.marktwert(p);}return Math.floor((v*0.22+[0,2e7,8e6,3e6,1e6,5e5][S.cl[m.c].l])/1e5)*1e5;};
W.steuer=function(g){let s=0;const T=[[1e6,0],[1e7,0.2],[5e7,0.3],[1e15,0.4]];let u=0;for(const [o,r] of T){if(g>u)s+=(Math.min(g,o)-u)*r;u=o;}return Math.round(s);};
W.gewinn=function(m){let s=0;for(const k in m.fin.e)s+=m.fin.e[k];for(const k in m.fin.a)s-=m.fin.a[k];return s;};
// ---------- Geld der Computer-Vereine ----------
W.kiEinnahme=function(S,c,pl){const l=c.l||1;const cap=c.st.steh+c.st.sitz;const n=Math.min(cap*0.97,c.fans*1000*W.LF[l]*(1.17-0.021*(pl-1)));
  const tv=c.l===0?6e6+Math.max(0,c.ru-58)*11e5:W.TV(l)(pl);const pr=c.l===0?20+Math.max(0,c.ru-60)*0.5:W.PREIS[l];
  return 17*n*pr*0.82+tv+W.trikotBasis(S,{0:c.i}[0])*1.7+W.fanartikel(S,c.i)*1.1;};
W.kiGeldStart=function(S,c){c.g=W.rund(W.kiEinnahme(S,c,9)*(0.14+0.05*c.ty+rnd(S)*0.06));};
W.kiGeldJahr=function(S,c,pl){const e=W.kiEinnahme(S,c,pl);const jug=[0.01,0.03,0.05,0.08,0.1][c.jb]*e;const k=W.gehaltSumme(S,c.i)+(c.tr?c.tr.g:0)+W.FEST[c.l]*(c.l===0?0.8:1)+W.unterhaltStadion(S,c.i)+jug;
  c.g=Math.round(kl(c.g+e*(c.l===0?1.1:c.l===1?0.93:0.98)-k,-0.12*e,(c.ty===0?0.9:c.ty===1?0.7:0.55)*e));
  if(rnd(S)<0.35&&c.g>0.4*e&&c.l>0){const n=1000*z(S,1,4);const pr=Math.min(c.g*0.4,n*1500);if(c.st.sitz+c.st.steh+n<=W.MAXPLATZ&&(c.fans*1000*W.LF[c.l||1]>(c.st.sitz+c.st.steh)*0.95)){c.st.sitz+=n;c.g-=Math.round(pr);}}};
})(typeof window!=='undefined'?(window.WF=window.WF||{}):(globalThis.WF=globalThis.WF||{}));
