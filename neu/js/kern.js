// Weltfussball "Neue Regeln": Grundlagen (Zufall, Tabellen, Spielerwerte). Laeuft im Browser und in Node.
// Wichtig: Der ganze Zustand steckt in S (reines JSON). Nur Grundrechenarten benutzen, damit jedes Geraet gleich rechnet.
(function(W){
'use strict';
W.VERSION='1.0';
// ---------- Zufall (xoshiro128**), Zustand in S.r ----------
function dreh(x,k){return (x<<k)|(x>>>(32-k));}
W.rnd=function(S){const s=S.r;const r=Math.imul(dreh(Math.imul(s[1],5),7),9)>>>0;const t=s[1]<<9;s[2]^=s[0];s[3]^=s[1];s[1]^=s[2];s[0]^=s[3];s[2]^=t;s[3]=dreh(s[3],11);return r/4294967296;};
W.saat=function(n){let a=(n>>>0)||1;const r=[];for(let i=0;i<4;i++){a=(a+0x9E3779B9)|0;let z=a;z=Math.imul(z^(z>>>16),0x21f0aaad);z=Math.imul(z^(z>>>15),0x735a2d97);r.push((z^(z>>>15))|0);}return r;};
const rnd=W.rnd;
W.z=function(S,a,b){return a+Math.floor(rnd(S)*(b-a+1));};              // ganze Zahl a..b
W.ch=function(S,p){return rnd(S)<p;};                                    // Wahrscheinlichkeit p
W.aus=function(S,l){return l[Math.floor(rnd(S)*l.length)];};             // zufaelliges Element
W.gew=function(S,l,g){let s=0;for(const x of l)s+=g(x);if(s<=0)return l.length?W.aus(S,l):null;let r=rnd(S)*s;for(const x of l){r-=g(x);if(r<0)return x;}return l[l.length-1];};
W.misch=function(S,l){for(let i=l.length-1;i>0;i--){const j=Math.floor(rnd(S)*(i+1));const t=l[i];l[i]=l[j];l[j]=t;}return l;};
W.glocke=function(S){return rnd(S)+rnd(S)+rnd(S)-1.5;};                   // -1,5 .. 1,5, meist nahe 0
W.kl=function(x,a,b){return x<a?a:x>b?b:x;};
W.lin=function(x,T){if(x<=T[0][0])return T[0][1];for(let i=1;i<T.length;i++)if(x<=T[i][0]){const a=T[i-1],b=T[i];return a[1]+(b[1]-a[1])*(x-a[0])/(b[0]-a[0]);}return T[T.length-1][1];};
// ---------- Tabellen ----------
W.GP=[0,3e4,8e4,2e5,6e5,2e6,65e5,17e6,4e7,8e7,11e7];                // Grundpreis je Staerke
W.GH=[0,15e3,25e3,45e3,11e4,32e4,9e5,2e6,39e5,65e5,8e6];                  // Jahresgehalt je Staerke
W.TALENT=['','klein','mittel','riesig'];W.TDECKEL=[0,6,8,9];
W.POS={T:'Torwart',A:'Abwehr',M:'Mittelfeld',S:'Sturm'};
W.EIG=['','Torjäger','Spielmacher','Elfmeterschütze','Führungsspieler','Dauerläufer','Kopfballstark','Freistoßspezialist','Publikumsliebling','Joker','Eisern','Elfmetertöter','Abwehrchef'];
W.EIGTXT=['','trifft häufiger','gibt mehr Vorlagen, Sturm etwas stärker','trifft fast jeden Elfmeter','als Kapitän macht er alle stärker','verliert weniger Kraft','trifft öfter nach Ecken','gefährlich bei Freistößen','lockt Zuschauer an, Fans sind sauer beim Verkauf','stark, wenn er eingewechselt wird','verletzt sich selten','hält viele Elfmeter','stärkt die ganze Abwehr'];
const EPOS={T:[11,4,10,8],A:[12,6,4,10,5],M:[2,7,5,4,3,8],S:[1,6,9,3,8,1]};
W.LIGA=['Ausland','Bundesliga','2. Bundesliga','3. Liga','Regionalliga','Oberliga'];
W.LIGAK=['Ausland','1. Liga','2. Liga','3. Liga','4. Liga','Oberliga'];
W.LAND={DE:'Deutschland',EN:'England',ES:'Spanien',IT:'Italien',FR:'Frankreich',NL:'Niederlande',PT:'Portugal',BE:'Belgien',TR:'Türkei',SC:'Schottland',AT:'Österreich',CH:'Schweiz',GR:'Griechenland',DK:'Dänemark',CZ:'Tschechien',UA:'Ukraine',HR:'Kroatien',PL:'Polen',RS:'Serbien',NO:'Norwegen',SE:'Schweden',RO:'Rumänien',BR:'Brasilien',AR:'Argentinien',JP:'Japan',SN:'Senegal',CI:'Elfenbeinküste',NG:'Nigeria',GH:'Ghana',US:'USA',BA:'Bosnien',UY:'Uruguay',CO:'Kolumbien',MA:'Marokko',KR:'Südkorea',CA:'Kanada',HU:'Ungarn',SK:'Slowakei',SI:'Slowenien',WA:'Wales',IE:'Irland',ND:'Nordirland',XK:'Kosovo',AL:'Albanien',DZ:'Algerien',EG:'Ägypten',TN:'Tunesien',CM:'Kamerun',ML:'Mali',GN:'Guinea',CD:'DR Kongo',MX:'Mexiko',EC:'Ecuador',AU:'Australien',GE:'Georgien',FI:'Finnland',IS:'Island',LU:'Luxemburg',BG:'Bulgarien',ME:'Montenegro',MK:'Nordmazedonien',PY:'Paraguay',CL:'Chile',VE:'Venezuela',GA:'Gabun',BF:'Burkina Faso',GM:'Gambia',TG:'Togo',BJ:'Benin',CV:'Kap Verde',SR:'Suriname',CW:'Curaçao',JM:'Jamaika',IL:'Israel',AM:'Armenien',NZ:'Neuseeland',ZA:'Südafrika',AO:'Angola',IR:'Iran',IQ:'Irak',SY:'Syrien',LB:'Libanon',PE:'Peru',CR:'Costa Rica',HN:'Honduras',HT:'Haiti',RU:'Russland',SA:'Saudi-Arabien',LT:'Litauen',LV:'Lettland',EE:'Estland',GW:'Guinea-Bissau',MD:'Moldau',UZ:'Usbekistan'};
W.landname=function(k){return W.LAND[k]||k;};
// ---------- Alter: Entwicklung und Preis ----------
W.altFaktor=function(a){return a<=21?1.5:a<=25?0.9:a<=29?0.35:a<=32?-0.12:-0.3;};
W.altPreis=function(a){return a<=21?1.4:a<=25?1.2:a<=29?1:a<=31?0.7:a<=33?0.4:0.15;};
W.verlustRisiko=function(a){return a<30?0:a<32?0.15:a<33?0.35:W.kl(0.45+(a-33)*0.1,0,0.95);}; // Staerke -1 am Saisonende
W.endeRisiko=function(a){return a<33?0:W.kl([0.12,0.22,0.35,0.5,0.7,0.85,1][a-33]||1,0,1);};   // Ankuendigung Karriereende
W.rund=function(x){const s=x>=1e7?1e5:x>=1e6?5e4:x>=1e5?5e3:1e3;return Math.round(x/s)*s;};
W.marktwert=function(p){const f=W.kl((p.t-100)/100,-0.3,1);let v=W.GP[p.s];v+=(f>0?(W.GP[p.s+1]-W.GP[p.s])*f*0.5:(W.GP[p.s]-W.GP[p.s-1])*f*0.5);
  v*=W.altPreis(p.a);if(p.a<=25)v*=[0,1,1.2,1.6][p.l];if(p.p==='T')v*=0.85;if((p.j|0)<=1&&p.c>=0)v*=0.8;return Math.max(5000,W.rund(v));};
W.gehaltWunsch=function(p){const f=W.kl((p.t-100)/100,0,1);let v=W.GH[p.s]+(W.GH[p.s+1]-W.GH[p.s])*f*0.5;if(p.a>=32)v*=0.85;v*=0.92+((p.i*37)%17)*0.01;return Math.max(15000,W.rund(v));};
W.JAHRF=[0,1,0.97,0.95,0.94];
// ---------- Entwicklungsgrenze (po): so weit kann es ein Spieler bringen. Nur der Scout schaetzt sie. ----------
const POT=W.POT={1:[[2,3,4,5,6],[28,37,23,9,3]],2:[[5,6,7,8],[12,40,35,13]],3:[[7,8,9],[16,39,45]]};
W.potWurf=function(S,l){const x=POT[l];const i=W.gew(S,x[0].map((v,k)=>k),k=>x[1][k]);return Math.round((x[0][i]+W.rnd(S)*0.9)*10)/10;};
W.genau=function(p){return p.s+(p.t-100)/100;};
// ---------- Namen und Zugriff ----------
W.name=function(p){return p?(p.v?p.v+' '+p.n:p.n):'?';};
W.kurz=function(p){return p?(p.v?p.v[0]+'. '+p.n:p.n):'?';};
W.sp=function(S,i){return S.sp[i];};
W.kader=function(S,c){const r=[];for(const i of S.cl[c].k){const p=S.sp[i];if(p)r.push(p);}return r;};
W.fit=function(p){return !(p.vl>0)&&!(p.ss>0);};
W.eff=function(p){return (p.s+W.kl((p.t-100)/200,-0.3,0.5))*(1-(100-p.k)*0.003);};
W.roh=function(p){return p.s+W.kl((p.t-100)/200,-0.3,0.5);};
W.eigenschaft=function(S,pos){return W.ch(S,0.24)?W.aus(S,EPOS[pos]):0;};
W.jahr=function(S,s){const j=S.jahr+((s||S.s)-1);return j+'/'+String((j+1)%100).padStart(2,'0');};
// ---------- Spieler anlegen/entfernen ----------
W.neuSpieler=function(S,o){let i;if(S.frei.length)i=S.frei.pop();else{i=S.sp.length;S.sp.push(null);}
  const p=Object.assign({i:i,v:'',n:'',p:'M',s:1,t:100,k:100,a:18,l:1,c:-1,j:0,g:0,nat:'DE'},o);p.i=i;S.sp[i]=p;return p;};
W.zufName=function(S,nat){let N=W.NAMEN[nat];if(!N||!N[0].length)N=W.NAMEN.DE;return [W.aus(S,N[0]),W.aus(S,N[1])];};
W.zufNat=function(S,land){if(land!=='DE')return W.NAMEN[land]&&W.ch(S,0.72)?land:W.aus(S,['BR','FR','AR','NG','SN','PT','ES','HR','DK','SE','NO','CI','GH','US','BE','NL','PL','RS']);
  return W.ch(S,0.74)?'DE':W.aus(S,['TR','TR','PL','HR','FR','AT','CH','NL','BA','RS','IT','GR','ES','DK','CZ','BE','JP','NG','GH','SN','US','RO','SE','PT']);};
W.entfern=function(S,p){const c=S.cl[p.c];if(c){const x=c.k.indexOf(p.i);if(x>=0)c.k.splice(x,1);}S.sp[p.i]=null;S.frei.push(p.i);
  for(const m of S.mgr){for(const f of ['auf','merk','ez','stamm']){if(!m[f])continue;const x=m[f].indexOf(p.i);if(x>=0)m[f].splice(x,1);}if(m.kap===p.i)m.kap=-1;if(m.elf===p.i)m.elf=-1;}};
W.versetz=function(S,p,c){if(p.c>=0&&S.cl[p.c]){const k=S.cl[p.c].k,x=k.indexOf(p.i);if(x>=0)k.splice(x,1);
    for(const m of S.mgr)if(m.c===p.c){for(const f of ['auf','ez']){const y=m[f].indexOf(p.i);if(y>=0)m[f].splice(y,1);}if(m.kap===p.i)m.kap=-1;if(m.elf===p.i)m.elf=-1;}}
  p.c=c;if(c>=0)S.cl[c].k.push(p.i);delete p.tl;delete p.lp;};
W.mgrVon=function(S,c){for(let i=0;i<S.mgr.length;i++)if(S.mgr[i].c===c)return i;return -1;};
// ---------- Anzeigehilfen (auch fuer Meldungen) ----------
W.pkt=function(x){const n=x<0;let s=String(Math.round(Math.abs(x))),r='';while(s.length>3){r='.'+s.slice(-3)+r;s=s.slice(0,-3);}return (n?'-':'')+s+r;};
W.eur=function(x){return W.pkt(x)+' €';};
W.mio=function(x){const a=Math.abs(x);if(a<1e6)return W.pkt(Math.round(x/1000)*1000)+' €';const m=Math.round(x/1e5)/10;return String(m).replace('.',',')+' Mio €';};
W.melde=function(S,typ,txt,o){S.news.push(Object.assign({s:S.s,t:S.t,a:typ,x:txt},o||{}));if(S.news.length>260)S.news.splice(0,S.news.length-260);};
})(typeof window!=='undefined'?(window.WF=window.WF||{}):(globalThis.WF=globalThis.WF||{}));
