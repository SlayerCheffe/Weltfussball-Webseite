// Oberflaeche 1.2: Reiter oben, Elf und Bank nebeneinander, grosser Knopf "Fertig", Spiel mit eigenem Text
(function(W){
'use strict';
const U=window.U,esc=U.esc;
const NAME={team:'Aufstellung',markt:'Transfers',geld:'Geld & Stadion',tabelle:'Tabelle',mehr:'Mehr'};
const POS={T:'TW',A:'AB',M:'MF',S:'ST'},ORD='TAMS';
// ---------- Rahmen ----------
function los(){const S=U.S,m=U.m();const w=S.mgr.filter(x=>!x.f&&x!==m);
  if(m.f&&w.length)return `<div class="nt zent">Du bist fertig. ${esc(w.map(x=>x.n).join(', '))} ${S.ph==='plan'?'stellt noch ein':'schaut noch'} …</div>`+(S.ph==='plan'?'<button class="vi breit klein" data-a="doch">Doch noch ändern</button>':'');
  return `<button class="gr breit" data-a="los">${S.ph==='ende'?'Neue Saison starten':S.ph==='nach'?'Weiter':'Fertig'}</button>`;}
U.rahmen=function(){const S=U.S,m=U.m(),c=U.c();const P=U.pfad&&U.SEITEN[U.pfad.n];const extra=S.ph==='nach'||S.ph==='ende';let inh,titel='';
  if(P){titel=P.t(U.pfad);inh=P.f(U.pfad);}else{const s=U.HAUPT[U.tab]||U.HAUPT.team;inh=s.f();}
  const bd={team:0,markt:m.ang.length,geld:(m.trA&&!m.trikot?1:0)+((m.baA||[]).length&&m.bande.length<3?1:0),tabelle:0,mehr:c.tr?0:1};
  const tabs=(extra?[[S.ph,S.ph==='ende'?'Saison':'Spieltag']]:[]).concat(Object.entries(NAME));
  return `<nav class="oben">${U.pfad?'<button class="zur" data-a="zurueck" aria-label="Zurück">‹</button>':''}${tabs.map(([k,t])=>`<button data-a="tab" data-t="${k}" class="${U.tab===k?'an':''}">${t}${bd[k]?`<i class="punkt">${bd[k]}</i>`:''}</button>`).join('')}</nav>
<div class="unterkopf"><span>${titel||esc(W.terminName(S))}</span><button class="geld ${c.g<0?'minus':''}" data-a="geh" data-n="finanzen" data-t="geld">${W.eur(c.g)}</button></div>
<div class="haupt"><div class="inhalt" id="inhalt" data-r="${U.tab}/${U.pfad?U.pfad.n:''}">${inh}</div>${U.tab==='team'&&!U.pfad&&!extra?'':`<div class="los">${los()}</div>`}</div>`;};
U.HAUPT.tabelle={t:()=>'Tabelle',f:function(){const S=U.S,c=U.c();const T=W.tabelle(S,c.l);
  return `<div class="balken"><span>${W.LIGA[c.l]}</span></div><table class="li eng"><tr><th>Verein</th><th>Sp</th><th>Tore</th><th>Pkt</th></tr>${T.map((x,i)=>`<tr data-a="verein" data-c="${x.c}" class="${W.mgrVon(S,x.c)>=0?'ich':''}"><td class="nm">${i+1}. ${U.kn(x.c)}</td><td>${x.sp}</td><td>${x.t}:${x.g}</td><td><b>${x.p}</b></td></tr>`).join('')}</table>`;}};
U.HAUPT.mehr={t:()=>'Mehr',f:function(){const m=U.m();return `<div class="pad" style="padding-bottom:0"><div class="karte"><h2>Einfach-Modus</h2>${U.seg('einfach',[[0,'Aus'],[1,'An']],m.einfach?1:0)}<p class="nt">An: Der Co-Trainer stellt auf, nimmt Werbung an, holt einen Trainer, regelt Training und Verträge. Du kümmerst dich nur um Spielerkäufe und Entscheidungen.</p></div></div><div class="balken"><span>Training und Jugend</span></div>${U.HAUPT.train.f()}<div class="balken"><span>Info</span></div>${U.HAUPT.info.f()}`;}};
U.A.einfach=d=>U.tu('einfach',{an:+d.v===1});
// ---------- Aufstellung ----------
function zeile(p,auf){const m=U.m();return `<div class="sp ${auf?'an':''} ${W.fit(p)?'':'weg'}" data-a="aufstellen" data-i="${p.i}"><i>${POS[p.p]}</i><span>${esc(W.kurz(p))}${m.kap===p.i?' (C)':''}${p.vl>0?' ✚':''}${p.ss>0?' ■':''}</span><b>${p.s}</b><em>${U.kraft(p.k)}</em><button class="info" data-a="spieler" data-i="${p.i}" aria-label="Info">ⓘ</button></div>`;}
function gegner(){const S=U.S,m=U.m();const e=W.eigenesSpiel(S,U.ich);if(!e)return `<div class="karte"><h2>Diese Woche</h2><p class="nt">Kein eigenes Spiel. „Fertig“ geht direkt bis zum nächsten Anpfiff.</p></div>`;
  const g=e.h===m.c?e.a:e.h;const L=W.kader(S,g);const w=W.werte(S,W.besteElf(S,L.filter(W.fit),'442'),{});const platz=S.pl[g];
  return `<div class="karte zent"><h2>${e.h===m.c&&!e.neu?'Heimspiel':e.neu?'Neutraler Platz':'Auswärtsspiel'}</h2>${U.wappen(g,44)}<p><b>${U.kn(g)}</b></p>${U.wert('Abwehr',U.komma(w.D))}${U.wert('Sturm',U.komma(w.O))}${e.wb==='L'&&platz?U.wert('Platz',platz):''}<button class="we klein breit" data-a="verein" data-c="${g}">Kader ansehen</button></div>`;}
U.HAUPT.team={t:()=>'Aufstellung',f:function(){const S=U.S,m=U.m(),c=U.c();const L=W.kader(S,m.c);
  const s=(a,b)=>ORD.indexOf(a.p)-ORD.indexOf(b.p)||W.eff(b)-W.eff(a)||a.i-b.i;
  const elf=L.filter(p=>m.auf.includes(p.i)).sort(s),bank=L.filter(p=>!m.auf.includes(p.i)).sort(s);
  const w=elf.length?W.werte(S,m.auf,{}):{D:0,O:0};const wenig=L.length<18&&m.wahl&&S.s===1&&W.KAL[S.t].a==='So';
  let h=U.hinweise();
  if(wenig)h+=`<div class="pad" style="padding-bottom:0"><div class="karte gruen"><h2>Stell deinen Kader zusammen</h2><p>Alle Spieler sind frei. Du hast <b>${L.length}</b> (gut sind 18 bis 22).</p><div class="reihe"><button class="bl klein" data-a="tab" data-t="markt">Spieler aussuchen</button><button class="we klein" data-a="b" data-b="fuellen">Co-Trainer füllt auf</button></div></div></div>`;
  h+=`<div class="auf3"><div><div class="balken"><span>Elf ${elf.length}/11</span><span>Abw ${U.komma(w.D)} · St ${U.komma(w.O)}</span></div>${elf.map(p=>zeile(p,1)).join('')||'<p class="nt zent">Tippe rechts bei der Bank auf Spieler.</p>'}</div>
<div><div class="balken"><span>Bank</span><span>Stärke · Kraft</span></div>${bank.map(p=>zeile(p,0)).join('')||'<p class="nt zent">Leer.</p>'}</div>
<div class="rechts">${gegner()}<div class="aktion"><button class="we" data-a="b" data-b="beste">Beste Elf</button><button class="we" data-a="taktik12">Taktik</button></div>${los()}</div></div>`;
  return h;}};
U.A.taktik12=()=>U.blatt('Taktik',()=>{const m=U.m(),S=U.S;const e=W.eigenesSpiel(S,U.ich);const heim=e&&e.h===m.c&&!e.neu;
  return `<div class="karte"><h2>Ausrichtung</h2>${U.seg('t12',[[-1,'Defensiv'],[0,'Normal'],[1,'Offensiv']],m.aus,'data-k="aus"')}<h2 style="margin-top:12px">Einsatz</h2>${U.seg('t12',[[1,'Normal'],[2,'Kämpferisch'],[3,'Hart']],m.ein,'data-k="ein"')}<h2 style="margin-top:12px">Spielweise</h2>${U.seg('t12',[[1,'Kurzpass'],[2,'Konter'],[3,'Pressing']],m.spw,'data-k="spw"')}<h2 style="margin-top:12px">Siegprämie</h2>${U.seg('t12',[[0,'Keine'],[1,'Klein'],[2,'Groß']],m.pra,'data-k="pra"')}</div>
<div class="reihe" style="margin-bottom:9px"><button class="we klein" data-a="b" data-b="frisch">Frische Elf</button><button class="we klein" data-a="mehrteam">Kapitän …</button>${heim?'<button class="we klein" data-a="geh" data-n="preise" data-t="geld">Eintritt</button>':''}</div><button class="gr breit" data-a="zu">Fertig</button>`;});
U.A.t12=d=>U.tu('takt',{[d.k]:+d.v});
// ---------- Spiel: nur der eigene Text, grosse Knoepfe ----------
const spiel0=U.spielSeite;
U.spielSeite=function(){let h=spiel0();const S=U.S;const L=S.live[Math.min(U.sp.i||0,S.live.length-1)];const mein=L.tk.findIndex(t=>U.meine.includes(t.m));
  const stufe={1:'Langsam',2:'Normal',3:'Schnell'}[U.tempo]||'Sofort';
  const kn=`<div class="sknopf s12"><button data-a="pause" class="${U.pause?'an':''}">${U.pause?'Weiter':'Pause'}</button><button data-a="spwechsel" ${mein<0?'disabled':''}>Wechseln${mein>=0?' ('+(5-L.sub[mein])+')':''}</button><button data-a="sptaktik" ${mein<0?'disabled':''}>Taktik</button><button data-a="spkonf" class="${U.sp.k?'an':''}">${U.sp.k?'Mein Spiel':'Andere Spiele'}</button><button data-a="schneller">${U.tempo<3?'⏩ Schneller':'▶ Normal'}<small>${stufe}</small></button><button data-a="zumende">⏭ Zum Ende</button></div>`;
  return h.replace(/<div class="sknopf">[\s\S]*<\/div><\/div>$/,kn+'</div>');};
U.A.schneller=()=>{U.A.tempo({v:U.tempo<3?3:2});};U.A.zumende=()=>{U.pause=false;U.A.tempo({v:4});};
})(window.WF);
