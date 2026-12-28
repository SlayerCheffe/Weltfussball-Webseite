// Erfundene Spielernamen: je 50 fuer die Transferliste (Tor, Abwehr, Mittelfeld, Sturm) und 704 fuer die Computervereine
const R_NAMEN = ['V.Halmstock|I.Grauke|H.Horstmann|N.Nordlund|A.Tannfeld|J.Thalmann|G.Grimmried|J.Steinke|I.Montena|O.Fuchsberg|G.Holmdorf|K.Grauberg|V.Weidmann|M.Rainkamp|R.Rainwig|G.Frostby|V.Ekestrom|N.Rainwald|R.Heidwig|D.Zorovic|S.Grimmrath|N.Brinkthal|W.Holmby|R.Nordried|C.Zanone|L.Ekevik|S.Favaelli|P.Robena|W.Althorn|V.Mertwald|H.Zelldorf|R.Ekesen|S.Lohrath|H.Halmried|E.Rainrath|R.Kornrath|S.Ekesen|V.Teichmann|F.Moorwig|S.Riedrath|D.Grauwig|D.Nervani|A.Hainhoff|B.Rabehorn|P.Gerber|A.Stahlfeld|N.Wieseberg|J.Eichke|V.Marero|T.Halmstock', 'H.Bachmann|D.Wolkmann|L.Haselkamp|P.Kranzdorf|P.Sundlund|R.Teichner|K.Gerbke|I.Pellelli|B.Holmwald|S.Jananek|O.Casado|T.Kampwig|F.Kieler|S.Kornhoff|V.Amselrath|G.Steinwald|H.Dorietti|T.Osterke|L.Rainwig|J.Feldke|D.Quinado|D.Heidried|F.Kleekamp|D.Lohkamp|I.Osterthal|D.Horstrath|J.Nordsen|S.Pellucci|P.Heidmann|F.Nordstrom|R.Waldner|P.Lindfeld|P.Deleiro|D.Falkthal|A.Lindstrom|A.Radik|V.Kovenko|S.Kranzkamp|N.Kranzdorf|A.Brennthal|M.Heidberg|S.Quellthal|N.Kesshoff|S.Zanani|S.Kovovic|E.Storkhorn|G.Doriero|O.Zandrath|I.Brenone|S.Novik', 'V.Steiner|B.Krempbach|C.Osterthal|L.Zoranek|O.Hainbach|J.Radik|O.Grauhoff|N.Rossrath|D.Reuthorn|V.Holmlund|A.Nerena|H.Raindorf|G.Sundsen|C.Kleehorn|B.Korndorf|E.Holmhorn|E.Delena|N.Moorwald|M.Grimmhorn|P.Kielberg|N.Ekesen|N.Brennthal|L.Kielfeld|L.Osterfeld|B.Erlhoff|I.Halmhoff|P.Erlhorn|W.Osterner|K.Weidhorn|I.Dornbrink|C.Lindrath|B.Brinkwig|S.Feldke|N.Kornkamp|H.Golic|I.Wieserath|G.Osterdorf|G.Feldthal|J.Pellosso|D.Haselfeld|L.Seilhoff|B.Falkstock|D.Kornbach|J.Gerbmann|O.Milanek|E.Nageldorf|V.Sandrath|R.Hagelkamp|S.Heidfeld|L.Wehrfeld', 'O.Kesskamp|F.Alcado|R.Gerbhorn|I.Nordrath|A.Rossbrink|P.Ekeqvist|T.Horstbach|M.Escillo|S.Amselberg|W.Dahlgren|M.Dahlgren|G.Salillo|F.Quineiro|V.Lindberg|S.Lombucci|E.Hageldorf|G.Pellani|R.Wolkner|K.Rabebach|A.Favaucci|G.Uhldorf|K.Holmdorf|G.Escena|S.Storkberg|M.Erlke|I.Tannrath|H.Pfaffhoff|C.Fuchsthal|J.Krempke|O.Nordried|G.Nordkamp|F.Monteiro|R.Wiesewald|R.Dahlhorn|A.Gerbmann|I.Dahlsen|C.Riedbach|F.Steinwig|D.Rabewald|C.Dornbach|D.Zandke|O.Brennbach|E.Horstkamp|N.Thaldorf|N.Horster|I.Delego|I.Kessner|C.Krempwig|K.Salillo|J.Favaero', 'T.Grauer|H.Caldelli|L.Feldner|S.Haseler|I.Milinski|F.Waldhorn|L.Ekeby|B.Montego|T.Tasselli|L.Hagelhoff|R.Sundlund|A.Vukik|M.Dornkamp|S.Gellucci|K.Delena|N.Sundstrom|M.Kampthal|R.Marone|H.Nerego|W.Kessrath|C.Zoric|D.Golovic|O.Dahlgren|R.Bergby|D.Rainhorn|K.Tannwald|I.Vukinski|C.Novenko|G.Nervero|N.Grimmried|D.Pfaffner|H.Kleeried|E.Favaone|P.Mertstock|F.Thalbach|H.Steinrath|S.Osterfeld|C.Nagelmann|B.Erlwig|L.Kovanek|G.Erlbach|L.Eichberg|R.Palona|M.Sartosso|W.Lombucci|S.Lindberg|B.Brenani|G.Lindstrom|B.Valmetti|B.Marani|M.Nagelkamp|B.Rehke|M.Tanner|T.Marelli|M.Merter|P.Seilmann|O.Zoranek|V.Storkthal|I.Kampbrink|O.Vukenko|F.Ekeby|E.Hainke|S.Thalbrink|D.Dahlstrom|T.Kessbach|B.Novik|A.Holmby|W.Heidberg|A.Bachrath|E.Haselthal|C.Escillo|V.Kamper|O.Nagelner|P.Nagelrath|R.Eichrath|G.Waldrath|D.Wehrberg|I.Brinkthal|D.Tannried|K.Waldwig|V.Novovic|O.Forstke|J.Kranzkamp|C.Bergqvist|T.Rovucci|H.Brennthal|V.Zellke|P.Teichkamp|V.Bergqvist|P.Nervani|H.Draic|B.Nagelmann|M.Hainmann|M.Altke|A.Pfaffke|G.Rossmann|E.Kampbach|A.Nordgren|T.Brennkamp|N.Heidbach|N.Novik|K.Sundsen|R.Vukanek|L.Moordorf|H.Vukovic|D.Frostgren|V.Lohke|N.Dahlkamp|D.Lammner|B.Grauberg|E.Lammkamp|S.Waldner|C.Sartucci|T.Quellmann|M.Zanelli|L.Petic|B.Wiesewald|V.Kielkamp|G.Eberbrink|S.Altwald|K.Bachried|J.Kesswald|F.Petinski|D.Lohbach|A.Riedwig|G.Kornmann|F.Palona|I.Kielthal|R.Petenko|I.Rabefeld|K.Valallo|J.Tassucci|B.Wehrberg|D.Hagelhorn|T.Zeller|E.Moorfeld|F.Riedwig|J.Lindgren|L.Bergsen|N.Borinski|G.Nagelbach|I.Reutner|H.Alter|R.Zellrath|A.Lohrath|M.Halmthal|M.Valmetti|K.Kornstock|B.Rosswald|H.Amselried|B.Feldried|L.Tannried|A.Sundvik|V.Dornstock|V.Milik|R.Altstock|G.Thalbach|K.Thaldorf|E.Rossrath|L.Sundlund|I.Forstkamp|K.Lombosso|K.Sartucci|D.Zellthal|E.Merthoff|C.Frostby|A.Amselkamp|R.Kleebrink|S.Brinkfeld|I.Horstke|F.Lammried|F.Birkbach|G.Pfaffkamp|V.Seilstock|N.Haselhorn|L.Draenko|A.Alcado|W.Halmstock|T.Kremprath|I.Janovic|R.Rossner|P.Golovic|G.Haselwald|A.Zorenko|N.Altmann|J.Zellthal|M.Lombero|C.Mertwig|G.Althoff|T.Altwig|C.Brennke|F.Altwig|C.Weidhorn|R.Birkried|L.Hainried|J.Palona|E.Brennkamp|R.Osterdorf|L.Loher|J.Tannhoff|L.Uhlthal|I.Nerado|R.Halmstock|P.Bergfeld|W.Altkamp|B.Lohkamp|P.Calducci|N.Forstbach|H.Dahlwig|G.Reutried|G.Novanek|L.Doriani|L.Fuchswig|J.Vukenko|M.Rabebrink|W.Uhlhorn|N.Holmvik|A.Zellbrink|M.Seilwald|B.Amselthal|N.Valona|W.Hainstock|M.Bachfeld|M.Lohwald|B.Quellke|S.Falkmann|H.Feldbach|L.Lindby|V.Osterwald|N.Quinero|N.Eichwald|V.Favaone|R.Weidstock|G.Tannke|W.Hagelhorn|W.Lindstrom|B.Milenko|P.Erlbach|V.Rabeke|I.Uhlfeld|G.Kielrath|E.Lohthal|D.Alcillo|C.Thalke|T.Hainer|O.Tannwald|S.Hainwald|S.Altkamp|F.Draenko|L.Heidberg|H.Escero|I.Steinbach|J.Salego|H.Reher|D.Lindfeld|S.Erlner|B.Kranzmann|T.Nordsen|S.Halmwald|A.Quellberg|B.Bachstock|N.Wolkberg|I.Sartelli|H.Ekevik|R.Alcona|W.Janic|A.Birkner|L.Kessmann|J.Bachstock|B.Sandrath|W.Rosske|H.Waldberg|V.Heidwald|S.Frostby|O.Weidhorn|L.Steindorf|H.Barillo|W.Feldbrink|B.Lindlund|V.Krempkamp|V.Lammwald|B.Kampfeld|L.Zandrath|D.Sundvik|W.Barado|A.Waldrath|C.Zelldorf|N.Draik|D.Holmried|W.Fuchsfeld|L.Rossmann|L.Palona|J.Kampke|K.Escona|R.Delillo|V.Lombosso|F.Rabehorn|S.Dahlner|S.Teichner|B.Salena|B.Heidmann|C.Tannwig|J.Hageldorf|J.Fuchsrath|A.Wehrner|F.Nerena|E.Riedberg|G.Grauke|I.Hainhorn|B.Halmberg|C.Seilthal|R.Pfaffkamp|T.Feldried|B.Dahlgren|M.Casero|H.Boranek|H.Falkdorf|F.Kessried|L.Brennhorn|N.Zeller|F.Jananek|N.Waldwig|M.Kesske|C.Quellwald|O.Osterdorf|J.Erlwig|M.Zandwald|S.Holmhorn|B.Lammkamp|W.Tannwig|H.Erler|F.Erlwald|T.Escado|F.Falkwald|V.Riedstock|R.Robena|H.Quellfeld|T.Rosswig|I.Amseler|M.Brennhoff|J.Teicher|H.Rabefeld|K.Kleehorn|O.Feldner|I.Favaucci|F.Kranzkamp|T.Weidbrink|V.Hainwald|R.Uhlrath|G.Bachwald|O.Gerbdorf|J.Holmqvist|I.Krempmann|T.Linder|W.Ekelund|E.Alcado|W.Lammke|H.Merthorn|L.Bachried|W.Delego|W.Frostsen|F.Milovic|V.Rovetti|T.Steinke|F.Petanek|K.Rehke|N.Fuchser|L.Zellried|O.Kovovic|T.Lohried|G.Dahlgren|S.Rabeberg|J.Hainberg|K.Erler|O.Favaosso|O.Quinado|T.Wiesekamp|E.Palallo|L.Salena|B.Kovinski|E.Nordstock|A.Thalhoff|B.Hagelwig|M.Nordbrink|G.Lammer|B.Altwig|D.Krempke|P.Weidrath|M.Haselkamp|W.Waldbach|T.Altstock|H.Moorhoff|W.Brenero|O.Salallo|O.Wolker|L.Wiesehorn|J.Torego|I.Marucci|M.Lindqvist|J.Nerado|N.Osterwig|V.Gerbrath|J.Nagelkamp|L.Montero|D.Esceiro|E.Kranzer|C.Waldner|H.Frostsen|P.Dahlqvist|W.Zandberg|D.Kovanek|J.Kleebach|A.Bergvik|P.Zoric|S.Moorthal|O.Brinkner|T.Casego|H.Zanelli|K.Storkmann|S.Fuchswald|W.Kielbach|P.Torego|T.Escona|S.Bacher|T.Bachwald|M.Altberg|F.Wiesebach|E.Altwig|A.Brinkhoff|M.Reutwald|I.Bergke|S.Horstfeld|R.Tannstock|L.Graufeld|S.Uhlner|O.Doriero|A.Uhlke|O.Rabekamp|L.Gerbwig|O.Bergstock|O.Storkhoff|C.Gerbke|G.Bergried|O.Holmby|A.Rainwig|A.Heidrath|D.Forstried|G.Weidhoff|V.Casena|R.Brennke|E.Lohbrink|C.Brinkbach|R.Kranzrath|F.Radinski|I.Rossner|E.Eichberg|O.Delillo|O.Birkbach|E.Tannbach|A.Uhlstock|W.Wiesehorn|K.Caldosso|L.Robado|C.Bachke|P.Tannberg|O.Rossried|K.Kamphorn|K.Lindwald|L.Rabethal|C.Dahlby|F.Stahlried|T.Nagelmann|C.Rehbach|C.Milinski|R.Kremprath|T.Valallo|F.Amselberg|N.Bergrath|S.Valallo|J.Rossmann|K.Dahlrath|I.Lombetti|F.Radanek|G.Quinona|J.Grimmthal|N.Bachwald|L.Grimmwig|I.Wolkberg|P.Thalberg|V.Gellone|P.Janenko|M.Weidbach|B.Nordstrom|L.Barillo|M.Kielhorn|O.Thalstock|O.Steinrath|R.Feldberg|O.Moordorf|R.Petic|V.Monteiro|T.Dahlthal|J.Vukanek|R.Seilbrink|M.Altwald|L.Storkner|G.Gerbdorf|P.Grimmbach|I.Erlbrink|T.Hagelrath|E.Ekestrom|H.Janik|M.Steinried|T.Haselwig|S.Montallo|C.Grimmdorf|H.Rossrath|E.Dahlthal|S.Nordsen|I.Mertbrink|B.Horstwig|O.Uhlbach|M.Osterke|N.Stahlhoff|N.Rabewig|B.Kielfeld|W.Kampthal|H.Pellelli|K.Nagelberg|N.Tassone|W.Valena|I.Alcillo|C.Barado|J.Rainwig|E.Graustock|C.Teichner|S.Nerero|P.Kamprath|O.Lammner|W.Bachthal|V.Janenko|H.Lindthal|K.Delallo|O.Zanone|M.Gellone|W.Robado|T.Golanek|W.Salena|R.Kamper|F.Holmer|O.Rainthal|O.Marelli|F.Novanek|J.Brinkhorn|J.Riedwig|W.Falkbach|S.Torillo|E.Seilmann|N.Roballo|H.Sundqvist|B.Gerber|D.Vukovic|M.Delona|G.Sartucci|D.Osterer|G.Halmbrink|I.Marelli|C.Zanucci|I.Nervero|T.Sandhorn|N.Tannbrink|G.Seiler|J.Lammke|V.Nerillo|T.Zandner|W.Wolkrath|G.Teichbach|A.Grauke|O.Mertwald|J.Quinena|L.Horsthorn|W.Kremphoff|K.Golinski|F.Frostgren|B.Riedbach|V.Birkbrink|D.Ekeqvist|W.Rehdorf|V.Wolkbrink|T.Ekeby|N.Riedbrink|M.Escego|D.Seiler|P.Torallo|N.Kovovic|F.Weidke|E.Golanek|H.Brinkberg|M.Amselkamp|M.Zorinski|V.Horstberg|K.Kielner|C.Rainkamp|W.Weidmann|R.Quellke|H.Kornkamp|A.Altmann|P.Riedke|A.Rabehorn|I.Wehrer|T.Lombucci|M.Hageler|K.Zellried|S.Altbrink|E.Vukic|V.Kleedorf|F.Bergried|O.Eberstock|D.Torona|K.Grimmfeld|D.Uhler|L.Escillo|F.Dahlwald|O.Rehke|T.Lammried|S.Eberke|H.Dornthal|E.Falkbrink|F.Fuchsner|D.Caldosso|N.Sandberg|H.Birkner|A.Kielkamp|I.Gellelli|D.Nerona|D.Gerbhoff|E.Quellried|F.Kampberg|C.Wolkberg|M.Drainski|J.Petenko|V.Zanelli|J.Robillo|L.Erlbrink|D.Golik|G.Tassosso|W.Uhlwald|R.Graufeld|B.Reutberg|D.Weidwig|W.Kovik|C.Horstdorf|F.Pfaffner|C.Hageler|O.Zorinski|H.Ekelund|M.Bergby|T.Grimmthal|V.Salego|A.Falkmann|A.Caldani|H.Wiesehoff|I.Tassero|F.Saleiro|G.Moorthal|P.Storkfeld|E.Janinski|I.Moorke|J.Lombone|C.Radic|V.Bareiro|C.Altmann|C.Eicher|G.Lohbach|F.Rossbach|D.Gelletti|K.Seilwald|R.Montero|E.Palena|D.Queller|G.Birkbrink|H.Haselfeld|L.Uhlberg|J.Graurath|D.Bergwald|L.Pfaffhoff|V.Eichner|R.Steinmann|I.Erlfeld|N.Kleeried|W.Storkwald|B.Frostby|P.Forstwig|L.Boric|D.Tassani|I.Toreiro|R.Valeiro|B.Birkberg|W.Gellero|K.Wehrkamp|D.Zanosso|T.Sundsen|I.Casero|D.Mertner'].map(s => s.split('|'));

// ====================================================================================================================
// Variante "Realistisch" (g.Variante === 3): Alter, grosse Transferliste, Computervereine mit Geld und Kader.
// Alles hier ist neu (nicht aus dem Original). Die beiden alten Varianten bleiben davon unberuehrt.
// ====================================================================================================================
let REAL = null;                                   // gesamter Zustand, steht im Spielstand in der Zeile "REAL {...}"
const istReal = () => g.Variante === 3 && !!REAL;
const R_PAR = { umbruch: [0, .25, .28, .28], angriff: [0, .5, .35, .35], wachstum: [0, 1.8, 1, 1], reich: [0, 15e6, 30e6, 30e6], spitze: [0, 9, 7, 5, 5], bonus: [20e6, 15e6] };
const R_POSQ = [0, 1, 1, 1, 1, 2, 2, 2, 2, 3, 3];                  // 11 Stammspieler je Verein
const R_POSNAME = ['Torhüter', 'Verteidiger', 'Mittelfeld', 'Stürmer'];
const R_EXTRA = [[8, 2], [7, 5], [6, 9], [5, 11], [4, 11], [3, 7], [2, 3], [1, 2]];   // 50 zusaetzliche je Position: [Staerke, Anzahl]
const R_START = [null, { 1: [3, 6, 3, 7], 2: [1, 4, 3, 5], 3: [1, 3, 3, 4], 4: [1, 3, 2, 4] }, { 1: [3, 5, 3, 5], 2: [1, 4, 3, 5], 3: [1, 3, 3, 4], 4: [1, 3, 2, 4] }, { 1: [2, 4, 3, 5], 2: [1, 4, 3, 5], 3: [1, 3, 3, 4], 4: [1, 3, 2, 4] }];
const rR = () => { REAL.rz = (Math.imul(REAL.rz, 1664525) + 1013904223) >>> 0; return REAL.rz / 4294967296; }, rN = n => Math.floor(rR() * n);
const rSumme = a => a.reduce((x, y) => x + y, 0), rWert = s => s * s * s * 1e5, rNetto = x => x - Math.floor(Math.trunc(x / 100) * 6.54);
const rEuro = n => Math.round(n).toString().replace(/\B(?=(\d{3})+(?!\d))/g, '.') + ' Euro';

// ---------- Alter und Preis ----------
const rNeuesAlter = () => 18 + Math.floor((rR() + rR()) / 2 * 16);
const rFaktor = a => a <= 23 ? 1.2 : a <= 28 ? 1 : a <= 30 ? .8 : a <= 32 ? .6 : .35;
const rPreis = (s, a) => Math.round(rWert(s) * rFaktor(a));
const rRente = a => a >= 37 ? 1 : ({ 33: .25, 34: .25, 35: .5, 36: .75 }[a] || 0);
function rAlter(name) { const n = name.trim(); if (!REAL.alter[n]) REAL.alter[n] = rNeuesAlter(); return REAL.alter[n]; }
// aus spiel.js aufgerufen: Verkaufs- bzw. Angebotspreis eines eigenen Spielers nach Alter
function alterPreis(betrag, name) { return istReal() ? Math.trunc(betrag * rFaktor(rAlter(name))) : betrag; }

// ---------- Namen ----------
function rName() {
  if (REAL.frei.length) return REAL.frei.pop();
  const a = 'Alt Bach Berg Birk Brink Dahl Dorn Eich Falk Feld Forst Fuchs Grau Hain Heid Holm Kamp Kiel Klee Korn Lamm Lind Loh Moor Nord Oster Rabe Rain Ried Sand Stein Teich Wald Weid Wiese Zell'.split(' '), e = 'bach berg brink dorf er feld hoff horn kamp ke mann ner rath ried stock thal wald wig'.split(' '), v = 'ABCDEFGHIJKLMNOPRSTVW';
  const belegt = new Set(); for (const L of REAL.liste) for (const p of L) belegt.add(p.n.slice(0, 6)); for (const c of Object.values(REAL.v)) for (const n of c.nm) belegt.add(n.slice(0, 6)); for (const n of Object.keys(REAL.alter)) belegt.add(n.slice(0, 6));
  for (let i = 0; i < 500; i++) { const n = v[rN(v.length)] + '.' + a[rN(a.length)] + e[rN(e.length)]; if (n.length <= 11 && !belegt.has(n.slice(0, 6))) return n; }
  return 'N.N.' + rN(9999);
}

// ---------- eigene Kader (die Felder des Originals) ----------
const R_FELD = [['A1830', 'A1db0$', 'Torhueter', 'TorhueterT$', 11, 2], ['A1840', 'A1dc0$', 'Verteidiger', 'VerteidigerT$', 14, 6], ['A1870', 'A1dd0$', 'Mittelfeld', 'MittelfeldT$', 14, 6], ['A1880', 'A1de0$', 'Stuermer', 'StuermerT$', 14, 6]];
function rKader(m, q) { const [c, nm, f] = R_FELD[q], L = []; for (let i = 1; i <= g[c][m]; i++) L.push({ i, n: g[nm][m][i].trim(), s: g[f][m][i][1] }); return L; }
function rAufnehmen(m, q, p, vertrag) {        // Spieler in den Kader des Managers m setzen
  const [c, nm, f, t, tk] = R_FELD[q]; const i = ++g[c][m]; g[nm][m][i] = p.n.padEnd(11); g[t][m][i][tk] = p.nat || CHR$(75);
  const x = g[f][m][i]; for (let j = 1; j < x.length; j++) x[j] = 0; x[1] = p.s; x[3] = vertrag; x[10] = idiv(vertrag, 30); x[8] = 1; if (q) { x[12] = 100; x[13] = 100; }
  REAL.alter[p.n.trim()] = p.a;
}
function rEntfernen(m, q, i) {                 // ohne Geld: Karriereende
  const [c, nm, f, t, tk] = R_FELD[q], n = g[c][m], name = g[nm][m][i].trim();
  for (let k = i; k < n; k++) { g[nm][m][k] = g[nm][m][k + 1]; const a = g[f][m][k], b = g[f][m][k + 1]; for (let j = 1; j < a.length; j++) a[j] = b[j]; g[t][m][k][tk] = g[t][m][k + 1][tk]; }
  const x = g[f][m][n]; for (let j = 1; j < x.length; j++) x[j] = 0; if (q) { x[12] = 100; x[13] = 100; } g[nm][m][n] = ' '.repeat(15); g[c][m]--; delete REAL.alter[name]; delete REAL.rente[name];
}

// ---------- Computervereine ----------
const rNutzer = n => n === g.SpielerVerein$[1] || (g.Spielerzahl === 2 && n === g.SpielerVerein$[2]);
const rTop = n => /^(Bayern M|Borussia Dortmund  |VF[Bb] ?Stuttgart)/.test(n) && !/II/.test(n);
const rAbw = v => rSumme(v.k.slice(0, 6)) + (v.tr >> 1), rStu = v => rSumme(v.k.slice(6)) + (v.tr >> 1);
const rGehalt = v => 33000 * (rSumme(v.k.map(s => s * s)) + rSumme([1, 3, 6, 7, 9].map(i => Math.max(1, v.k[i] - 1) ** 2)) + v.tr * v.tr);
const rKredit = v => [0, 18, 9, 4, 2][v.liga] * 1e6;
const rTitel = v => v.liga === 1 && (v.platz ? v.platz <= 3 : v.top);
function rBaueKader(A, S, T) {
  const m = (ziel, n) => { const k = []; let rest = ziel; for (let i = 0; i < n; i++) { const o = n - i; let x = Math.round(rest / o) + (o > 1 ? rN(3) - 1 : 0); x = Math.max(1, Math.min(9, x)); k.push(x); rest -= x; } return k; };
  return [...m(6 * A + rN(6) - (T >> 1), 6), ...m(5 * S + rN(5) - (T >> 1), 5)];
}
function rGruenden() {
  const st = R_START[g.Spielstufe] || R_START[3]; let nr = 0;
  // Transferliste: die 30 des Originals je Position und 50 erfundene
  REAL.liste = [0, 1, 2, 3].map(q => {
    const L = []; for (let i = q * 30 + 1; i <= q * 30 + 30; i++) L.push({ n: g.A1cb0$[i].slice(0, 11).trim(), s: g.A17b0[i], a: rNeuesAlter(), nat: g.A1cf0$[i] });
    let k = 0; for (const [s, z] of R_EXTRA) for (let i = 0; i < z; i++) L.push({ n: R_NAMEN[q][k++], s, a: rNeuesAlter(), nat: CHR$(75) });
    return L;
  });
  REAL.ziel = REAL.liste.map(L => { const z = {}; for (const p of L) z[p.s] = (z[p.s] || 0) + 1; return z; });
  const ford = new Set(); { const c = []; for (let i = 1; i <= 16; i++) { const n = g.VereinName$[1][i]; if (!rTop(n) && !rNutzer(n)) c.push(n); } while (ford.size < 2 && c.length) ford.add(c.splice(rN(c.length), 1)[0]); }
  REAL.v = {};
  for (let l = 1; l <= 4; l++) for (let i = 1; i <= 16; i++) {
    const n = g.VereinName$[l][i], r = st[l], top = rTop(n), stark = l === 1 && ford.has(n); const T = Math.max(1, [0, 5, 4, 3, 2][l] + rN(4) - 1);
    let A = r[0] + rN(r[1] - r[0] + 1), S = r[2] + rN(r[3] - r[2] + 1); if (l === 1 && top) { A = 6; S = 7; } if (stark) { A = 5; S = 6; }
    const nm = Array.from({ length: 11 }, () => R_NAMEN[4][nr++ % 704]);
    REAL.v[n] = { n, liga: l, nr: i, top, tr: T, k: rBaueKader(A, S, T), nm, a: Array.from({ length: 11 }, rNeuesAlter), r: Array(11).fill(false), geld: ([0, 12, 6, 3, 2][l] + (top ? 25 : 0) + (stark ? 20 : 0)) * 1e6 * (.6 + rR() * .8), ein: 0, aus: 0, plan: '', verk: 0, nein: [], ja: [] };
  }
}
function rEintragen() {
  for (let l = 1; l <= 4; l++) for (let i = 1; i <= 16; i++) {
    const v = REAL.v[g.VereinName$[l][i]]; if (!v) continue; v.liga = l; v.nr = i; if (rNutzer(v.n)) continue;
    const max = l === 1 ? 9 : 6; g.Abwehr[l][i] = Math.max(1, Math.min(max, Math.floor(rAbw(v) / 6))); g.Sturm[l][i] = Math.max(1, Math.min(max, Math.floor(rStu(v) / 5)));
  }
}
const rComputer = () => Object.values(REAL.v).filter(v => !rNutzer(v.n));
function rHeimgeld() {
  const S = g.Saison[1];
  for (let l = 1; l <= 4; l++) for (let i = 1; i <= 16; i++) {
    const z = g.ZuschauerTag[l][i], v = REAL.v[g.VereinName$[l][i]]; if (!z || !v || rNutzer(v.n)) continue; const voll = z / Math.max(1, Math.trunc(g.Stadion[l][i] / 31)) > 19.5;
    const e = rNetto(z * [0, voll ? 40 : 30, voll ? 30 : 20, 20, 15][l] + S * 1e5), a = rGehalt(v) / 15 + Math.min(S * g.Stadion[l][i], 3e5) + 5000 + (v.geld < 0 ? -v.geld * .01 : 0); v.geld += e - a; v.ein += e; v.aus += a;
  }
}
function rWerbung() {
  for (let l = 1; l <= 4; l++) for (let i = 1; i <= 16; i++) {
    const v = REAL.v[g.TabName$[l][i]]; if (!v || rNutzer(v.n)) continue;
    const b = l === 1 ? (i <= 4 ? 14e6 : 11.5e6) : l === 2 ? (i <= 4 ? 11e6 : 7e6) : l === 3 ? 4e6 : 2.5e6; let t = Math.max(2e6, (17 - i) * 1e6 / l); if (l <= 2 && g.DFBDabei[l][v.nr] === 1 && g.EuropaDabei[l][v.nr] === 1) t = g.Saison[1] >= 4 ? 12e6 : 6e6;
    const e = rNetto(b * .85 + t * .85); v.geld += e; v.ein += e;
  }
}
function rPokalgeld(feld, r, topf) {
  if (!r || r > 64) return;
  for (let l = 1; l <= 4; l++) for (let i = 1; i <= 16; i++) { if (feld[l][i] !== 1) continue; const v = REAL.v[g.VereinName$[l][i]]; if (!v || rNutzer(v.n)) continue; const e = rNetto(Math.trunc(g.Stadion[l][i] * .7) * 22 + topf / r) - (5000 + 1.5 * g.Stadion[l][i]); v.geld += e; v.ein += e; }
}
function rAbgang(v, j, erloes, tief, min) {        // Spieler verlaesst den Verein, ein schwaecherer Neuer kommt
  const s = v.k[j]; v.a[j] = 20 + rN(9); v.r[j] = false; v.nm[j] = rName(); v.k[j] = Math.max(1, s - 1 - (min || 0) - rN((tief || 2) - (min || 0))); if (erloes) { v.geld += rNetto(erloes); v.ein += rNetto(erloes); } return s;
}
function rHandel(sommer) {
  const L = rComputer(), angebot = [], st = g.Spielstufe;
  if (sommer) {
    for (const v of L) {
      const w = rR(), u = R_PAR.umbruch[st] * (v.geld < 0 ? 2 : 1) * (v.liga === 1 && v.platz <= 3 ? (v.platz === 1 ? 1.4 * 1.3 : 1.4) : 1) * (v.letzt === 'umbruch' ? .2 : 1);
      v.plan = w < u ? 'umbruch' : w < u + R_PAR.angriff[st] * (v.letzt === 'umbruch' ? 2.5 : 1) ? 'angriff' : 'normal'; v.letzt = v.plan;
      if (v.plan === 'umbruch') { const n = 3 + rN(3), seite = rR() < .6 ? rN(2) : -1; const o = v.k.map((s, i) => [s + rR() * .9 + (seite === (i < 6 ? 0 : 1) ? 1.5 : 0), i]).sort((a, b) => b[0] - a[0]).slice(0, n); for (const [, i] of o) angebot.push({ v, j: i, s: v.k[i], weg: false }); }
    }
    const liga1 = L.filter(v => v.liga === 1 && !v.top);
    if (liga1.length && rR() < .5) { const v = liga1[rN(liga1.length)]; v.geld += 4e7 + rN(31) * 1e6; v.plan = v.letzt = 'angriff'; }
    for (const v of L) if (v.liga === 1 && (v.top || v.platz === 1) && v.plan !== 'umbruch' && rR() < .3) { v.plan = v.letzt = 'umbruch'; const o = v.k.map((s, i) => [s + rR() * .9, i]).sort((a, b) => b[0] - a[0]).slice(0, 5); for (const [, i] of o) angebot.push({ v, j: i, s: v.k[i], weg: false }); }
  }
  const reihe = L.filter(v => sommer ? v.plan !== 'umbruch' : rN(4) === 0).map(v => [rR() * (1 + Math.max(0, v.geld) / 1.5e7) * (v.plan === 'angriff' ? 1.5 : 1), v]).sort((a, b) => b[0] - a[0]).map(x => x[1]);
  for (const v of reihe) {
    const max = sommer ? (v.plan === 'angriff' ? 6 : 3) + Math.min(4, Math.floor(Math.max(0, v.geld) / R_PAR.reich[st])) : 1;
    for (let r = 0; r < max; r++) {
      const budget = v.geld - rGehalt(v) * .12 + (v.plan === 'angriff' && sommer ? rKredit(v) : 0); if (budget < 8e5) break; let best = null;
      for (const [von, bis, n] of [[0, 6, 6], [6, 11, 5]]) {
        let i0 = von; for (let i = von; i < bis; i++) if (v.k[i] < v.k[i0]) i0 = i; const alt = v.k[i0];
        const pruef = (s, p, q) => { if (p > budget || s <= alt || s > R_PAR.spitze[v.liga]) return; const gew = (s - alt) / n, u = (v.plan === 'angriff' ? gew / Math.sqrt(p / 1e6) : gew / (p / 1e6)) * (.75 + .5 * rR()); if (!best || u > best.u) best = { u, p, s, i0, alt, q, von }; };
        for (const a of angebot) if (!a.weg && a.v !== v && a.j >= von && a.j < bis) pruef(a.s, rWert(a.s) * (.95 + rR() * .2), a);
        for (let q = 0; q < 5; q++) { const w = L[rN(L.length)]; if (w === v || w.plan === 'umbruch') continue; const j = von + rN(bis - von), s = w.k[j], hoeher = v.liga < w.liga || (v.liga === w.liga && rAbw(v) + rStu(v) >= rAbw(w) + rStu(w)); if (w.liga === 1 && w.platz <= 3 && rR() < .9) continue; if (rR() > (hoeher ? .55 : w.geld < 0 ? .8 : .08)) continue; pruef(s, rWert(s) * (1.05 + rR() * .2), { v: w, j, s, ab: true }); }
        const po = R_POSQ[i0]; for (let s = alt + 1; s <= Math.min(9, alt + 3); s++) { const p = REAL.liste[po].find(x => !x.sp && x.s === s); if (p) pruef(s, rWert(s) * 1.2, { markt: p, pos: po }); }
      }
      if (!best) break; v.geld -= best.p; v.aus += best.p; const i = best.i0, altA = v.a[i], altN = v.nm[i]; v.k[i] = best.s; v.r[i] = false;
      if (best.q.markt) { const p = best.q.markt, L2 = REAL.liste[best.q.pos]; v.a[i] = p.a; v.nm[i] = p.n; L2.splice(L2.indexOf(p), 1); L2.push({ n: altN, s: best.alt, a: altA, nat: CHR$(75) }); }
      else { const a = best.q, w = a.v; a.weg = true; v.a[i] = w.a[a.j]; v.nm[i] = w.nm[a.j]; rAbgang(w, a.j, best.p, a.ab ? 2 : 3, a.ab ? 0 : 1); REAL.frei.push(altN); }
    }
  }
  for (const a of angebot) if (!a.weg) { REAL.liste[R_POSQ[a.j]].push({ n: a.v.nm[a.j], s: a.s, a: a.v.a[a.j], nat: CHR$(75) }); rAbgang(a.v, a.j, rWert(a.s) * .85, 3, 1); }
}
function rAuffrischen() {                           // Transferliste zur neuen Saison
  for (let q = 0; q < 4; q++) {
    const L = REAL.liste[q]; for (const p of L) { p.a++; p.sp = 0; }
    REAL.liste[q] = L.filter(p => p.a < 35 && !(R_NAMEN[q].includes(p.n) && rR() < .15));
    for (let s = 1; s <= 9; s++) {
      const F = REAL.liste[q].filter(p => p.s === s), ziel = REAL.ziel[q][s] || 0; let fehlt = ziel - F.length; if (s >= 8 && rR() < .5) fehlt = 0;
      while (fehlt-- > 0) REAL.liste[q].push({ n: rName(), s, a: 18 + rN(12), nat: CHR$(75) });
      let zu = F.length - Math.ceil(ziel * 1.5); for (const p of F) { if (zu <= 0) break; REAL.liste[q].splice(REAL.liste[q].indexOf(p), 1); zu--; }
    }
  }
}
function rSaisonComputer() {                        // Ende der Saison: Wachstum, Aufstiegsschub, Alter (vor dem Zuruecksetzen der Tabelle)
  for (let l = 1; l <= 4; l++) for (let i = 1; i <= 16; i++) {
    const v = REAL.v[g.TabName$[l][i]]; if (!v) continue; v.verk = 0; v.nein = []; v.ja = []; if (rNutzer(v.n)) continue; v.platz = i; const nr = g.VereinName$[l].indexOf(v.n), st = g.Spielstufe;
    const gew = v.ein - v.aus; if (gew > 0) v.geld -= gew * (gew > 1.5e8 ? .5 : gew > 1e8 ? .4 : gew > 5e7 ? .35 : .3); v.ein = v.aus = 0;
    if (g.GegentoreSaison[l][nr] < 45 && v.k[0] < R_PAR.spitze[l] && rR() < R_PAR.wachstum[st]) v.k[0]++;
    let e = Math.floor(R_PAR.wachstum[st] * g.ToreSaison[l][nr] / 50 + rR()); while (e-- > 0) { const j = 1 + rN(10); if (v.k[j] < R_PAR.spitze[l]) v.k[j]++; }
    if ((l === 1 && i === 1) || (l === 2 && i <= 2)) { for (let j = 1; j < 11; j++) if (rR() < .18 && v.k[j] < 9) v.k[j]++; if (v.tr < 9) v.tr++; if (l === 2) v.geld += R_PAR.bonus[i - 1]; }
    for (let j = 0; j < 11; j++) {
      v.a[j]++;
      if (v.r[j]) { v.k[j] = 3 + rN(3); v.a[j] = 17 + rN(3); v.r[j] = false; v.nm[j] = rName(); }
      else if (v.a[j] >= 31 && rR() < (v.a[j] >= 33 ? .5 : .2)) v.k[j] = Math.max(1, v.k[j] - 1);
      else if (v.a[j] <= 22 && rR() < .3 && v.k[j] < R_PAR.spitze[l]) v.k[j]++;
      v.r[j] = rR() < rRente(v.a[j]);
    }
    const s = g.Stadion[l][nr], grenze = l === 1 ? 5e7 : 3e7; if (v.geld > grenze && s < 100000) { const pr = s < 30000 ? 1e6 : s < 40000 ? 2e6 : s < 50000 ? 3e6 : 5e6, z = Math.min(5, Math.floor((v.geld - grenze) / pr)); if (z > 0) { v.geld -= z * pr; g.Stadion[l][nr] += 1000 * z; } }
  }
  for (const v of rComputer()) for (let j = 0; j < 11; j++) if (v.k[j] >= 8 && rR() < .2) rAbgang(v, j, rWert(v.k[j]) * 1.1, 2);
}
// Formkurve nach dem Sommerhandel: Vereine haben auch schwache Jahre, und keine Liga wird auf Dauer immer staerker
const rMittel = l => { const L = rComputer().filter(v => v.liga === l); return L.length ? rSumme(L.map(v => rSumme(v.k))) / L.length : 0; };
const rBasis = () => { if (!REAL.basis) REAL.basis = [0, 1, 2, 3, 4].map(l => l ? rMittel(l) : 0); };
function rSchwaecher(v, n) { for (let t = 0; n > 0 && t < 60; t++) { const j = rN(11); if (v.k[j] > 1) { v.k[j]--; n--; } } }
function rFormkurve() {
  rBasis();
  for (const v of rComputer()) if (rR() < (v.liga === 1 && v.platz && v.platz <= 3 ? .3 : .16)) rSchwaecher(v, 4 + rN(5));
  for (let l = 1; l <= 4; l++) {
    const L = rComputer().filter(v => v.liga === l); if (!L.length) continue; const ziel = REAL.basis[l] + rN(3) - 1;
    for (let t = 0; t < 600 && rMittel(l) > ziel; t++) { const a = L[rN(L.length)], b = L[rN(L.length)]; rSchwaecher(rSumme(a.k) >= rSumme(b.k) ? a : b, 1); }
  }
}
// eigene Spieler: Platz und Titel dieser Saison (vor dem Zuruecksetzen)
function rEigeneLage(m) {
  const li = g.LigaVon[m], nr = g.NrVon[m], pl = g.TabName$[li].indexOf(g.SpielerVerein$[m]);
  return { auf: li === 2 && pl >= 1 && pl <= 2, pl, meister: li === 1 && pl === 1, pokal: [g.DFBDabei, g.EuropaDabei, g.WeltDabei].some(f => f[li][nr] === 1) };
}
function rEigeneSaison(m, lage) {                  // nach dem Saisonende des Originals: Alter, Karriereende, Nachwuchs, Schub
  const meld = []; let bonus = 0; if (lage.auf) { bonus = R_PAR.bonus[lage.pl - 1]; g.Kapital[m] += bonus; meld.push(`Aufstiegsprämie: ${rEuro(bonus)}`); }
  for (let q = 0; q < 4; q++) {
    for (const p of rKader(m, q)) rAlter(p.n);
    for (const name of rKader(m, q).map(p => p.n)) {
      const p = rKader(m, q).find(x => x.n === name); if (!p) continue;
      if (REAL.rente[name]) {
        rEntfernen(m, q, p.i); const j = { n: rName(), s: 3 + rN(3), a: 17 + rN(3), nat: CHR$(75) }; rAufnehmen(m, q, j, 60);
        meld.push(`${name} beendet die Karriere. Aus der Jugend kommt ${j.n} (${j.a} Jahre, Stärke ${j.s}).`); continue;
      }
      const a = rAlter(name) + 1; REAL.alter[name] = a; const x = g[R_FELD[q][2]][m][p.i];
      if (a >= 31 && rR() < (a >= 33 ? .5 : .2)) { if (x[1] > 1) { x[1]--; meld.push(`${name} (${a}) ist schwächer geworden: Stärke ${x[1]}.`); } }
      else if (a <= 22 && rR() < .3 && x[1] < 9) { x[1]++; meld.push(`${name} (${a}) hat sich verbessert: Stärke ${x[1]}.`); }
      if (rR() < rRente(a)) { REAL.rente[name] = 1; meld.push(`${name} (${a}): „Das ist meine letzte Saison.“`); }
    }
  }
  if (lage.auf || lage.meister || lage.pokal) {    // Schub: Feldspieler starten mit Technik 110, ab Technik 150 Chance auf +1 (hoechstens 4)
    let n = 0;
    for (let q = 1; q < 4; q++) for (const p of rKader(m, q)) { const x = g[R_FELD[q][2]][m][p.i]; const c = Math.max(0, Math.min(1, ((lage.technik[p.n] || 100) - 150) / 50)); if (x[1] < 9 && n < 4 && rR() < c) { x[1]++; n++; meld.push(`Schub durch den Erfolg: ${p.n} jetzt Stärke ${x[1]}.`); } x[12] = 110; }
  }
  return meld;
}
// Angebot eines Computervereins fuer einen eigenen Spieler (das Fenster des Originals bleibt, der Verein ist echt)
function rKaeufer(q, s, preis) {
  const L = rComputer().filter(v => v.liga <= 2 && v.verk < 2 && v.geld + rKredit(v) >= preis && v.k.some((k, j) => R_POSQ[j] === q && k < s));
  const M = L.length ? L : rComputer().filter(v => v.liga === 1);
  return M.length ? M[rN(M.length)] : null;
}
function rUebernehmen(v, q, p, preis) {
  let j = -1; for (let i = 0; i < 11; i++) if (R_POSQ[i] === q && (j < 0 || v.k[i] < v.k[j])) j = i;
  v.geld -= preis; v.aus += preis; v.verk++; REAL.frei.push(v.nm[j]); v.nm[j] = p.n; v.k[j] = p.s; v.a[j] = p.a; v.r[j] = !!p.r; rEintragen();
}

// ---------- Bildschirme der Variante "Realistisch": Transferliste und Kader der Gegner ----------
const rEl = (tag, cls, text) => { const e = document.createElement(tag); if (cls) e.className = cls; if (text !== undefined) e.textContent = text; return e; };
// Vollbild-Fenster ueber der ganzen Seite: bleibt auch hochkant auf dem Handy lesbar
function rUeber(bauen) {
  return new Promise(ok => {
    const h = rEl('div', 'vollfenster'); let taste = () => {};
    const zu = w => { document.removeEventListener('keydown', taste, true); h.remove(); ok(w); };
    h.appendChild(bauen(zu, t => { taste = t; })); document.body.appendChild(h); document.addEventListener('keydown', taste, true);
  });
}
let rBlattZu = null, rReiter = 0, rLiga = 1, rVerein = '', rRolle = 0;
// ein Fenster mit Reitern und Zeilen; liefert die angetippte Aktion (null = schliessen)
function rBlatt() {
  return rUeber((zu0, taste) => {
    const zu = w => { rBlattZu = null; zu0(w); }; rBlattZu = rReiter < 4 ? () => zu({ art: 'quer' }) : null;
    const m = g.AktSpieler, b = rEl('div', 'meldung markt'); const kopf = rEl('div', 'kopf'); kopf.append(rEl('span', '', rReiter < 4 ? 'Transferliste' : 'Kader der Gegner'), rEl('b', '', 'Kapital ' + rEuro(g.Kapital[m])));
    const reiter = rEl('div', 'reiter'); ['Tor', 'Abwehr', 'Mittelfeld', 'Sturm', 'Gegner'].forEach((t, i) => { const k = rEl('button', i === rReiter ? 'an' : '', t); k.onclick = () => { rReiter = i; rRolle = 0; zu({ art: 'neu' }); }; reiter.appendChild(k); });
    const liste = rEl('div', 'liste'), zeile = (werte, frei, tun) => { const z = rEl('div', 'zeile' + (tun ? '' : ' aus')); for (const w of werte) z.appendChild(rEl('span', '', w)); if (tun) z.onclick = () => { rRolle = liste.scrollTop; zu(tun); }; liste.appendChild(z); };
    let info = '';
    if (rReiter < 4) {
      const q = rReiter, [c, , , , , max] = R_FELD[q]; info = `${R_POSNAME[q]}: du hast ${g[c][m]} von ${max}`;
      zeile(['Name', 'Alter', 'Stärke', 'Preis'], 0, null); liste.lastChild.className = 'zeile titel';
      for (const p of REAL.liste[q].slice().sort((a, b) => b.s - a.s || a.a - b.a)) zeile([p.n, p.a, p.s, rEuro(rPreis(p.s, p.a))], 0, p.sp ? null : { art: 'kauf', q, p });
    } else {
      const wahl = rEl('div', 'auswahl'); const l = rEl('select'), v = rEl('select'); for (let i = 1; i <= 4; i++) l.add(new Option(i + '. Liga', i)); l.value = rLiga;
      const vereine = rComputer().filter(x => x.liga === rLiga).sort((a, b) => a.nr - b.nr); if (!vereine.some(x => x.n === rVerein)) rVerein = vereine[0] ? vereine[0].n : '';
      for (const x of vereine) v.add(new Option(x.n.trim(), x.n)); v.value = rVerein; l.onchange = () => { rLiga = +l.value; rRolle = 0; zu({ art: 'neu' }); }; v.onchange = () => { rVerein = v.value; rRolle = 0; zu({ art: 'neu' }); }; wahl.append(l, v);
      const c = REAL.v[rVerein]; if (c) {
        info = `Abwehr ${g.Abwehr[c.liga][c.nr]} · Sturm ${g.Sturm[c.liga][c.nr]} · Trainer ${c.tr}`;
        zeile(['Name', 'Alter', 'Stärke', 'Teil'], 0, null); liste.lastChild.className = 'zeile titel';
        c.k.forEach((s, j) => zeile([c.nm[j], c.a[j], s, ['TW', 'ABW', 'MF', 'ST'][R_POSQ[j]] + (c.r[j] ? ' · hört auf' : '')], 0, c.r[j] || c.nein.includes(j) ? null : { art: 'angebot', c, j }));
      }
      liste.prepend(wahl);
    }
    const hin = rEl('div', 'hinweis', info), kn = rEl('div', 'knoepfe'), zk = rEl('button', 'vor', 'Schließen'); zk.onclick = () => zu(null); kn.appendChild(zk);
    b.append(kopf, reiter, hin, liste, kn); requestAnimationFrame(() => { liste.scrollTop = rRolle; }); taste(e => { if (e.key === 'Escape') zu(null); }); return b;
  });
}
const rMeldung = (t, knoepfe, typ) => ALERT(typ || 1, t, 1, knoepfe || 'OK');
async function rVertrag(p, preis) {                // liefert 30, 60 oder 0
  const w = await ALERT(2, ` ${p.n}, ${p.a} Jahre, Stärke ${p.s}| Preis ${rEuro(preis)}| |Gehalt im Jahr:|1 Jahr: ${rEuro(p.s * p.s * 35000)}|2 Jahre: ${rEuro(p.s * p.s * 33000)}`, 3, '1 Jahr|2 Jahre|Zurück');
  return w === 1 ? 30 : w === 2 ? 60 : 0;
}
async function rKaufen(q, p, preis) {              // Pruefungen wie im Original, dann Vertrag
  const m = g.AktSpieler, [c, , , , , max] = R_FELD[q];
  if (g[c][m] >= max) { await rMeldung(` Es sind nur ${max} ${R_POSNAME[q]} möglich.`); return 0; }
  if (preis > g.Kapital[m]) { await rMeldung(' Du hast zu wenig Kapital.'); return 0; }
  return rVertrag(p, preis);
}
function rBezahlen(preis) { g.Kapital[g.AktSpieler] -= preis; g.AusgabenSumme[g.AktSpieler] += preis; }
async function rAngebot(c, j) {
  const q = R_POSQ[j], s = c.k[j], v = c.n.trim();
  if (c.verk >= 2) { await rMeldung(` ${v} gibt in dieser Saison| keinen Spieler mehr ab.`); return; }
  let f = c.ja[j];
  if (!f) {
    if (await ALERT(2, ` Ein Angebot an ${v}| für ${c.nm[j]} (${c.a[j]} Jahre, Stärke ${s}) ?`, 1, 'Anfragen|Zurück') !== 1) return;
    const zwei = [...c.k].sort((a, b) => b - a)[1], nein = c.geld < 0 ? .1 : rTitel(c) ? .9 : s >= zwei ? .6 : .25;
    if (rR() < nein) { c.nein.push(j); olMelde({ e: 'nein', n: c.n, j }); await rMeldung(` ${v}:| |„Nein, ich behalte den Spieler.“`, 'Schade', 3); return; }
    f = c.ja[j] = s >= zwei ? 1.5 : 1.2;
  }
  const preis = Math.round(rPreis(s, c.a[j]) * f), p = { n: c.nm[j], s, a: c.a[j], nat: CHR$(75) };
  const jahre = await rKaufen(q, p, preis); if (!jahre) return;
  if (!await olNimm(`c|${c.n}|${p.n}`)) { await rMeldung(` ${p.n} wurde gerade| vom Mitspieler gekauft.`); return; }
  rBezahlen(preis); rAufnehmen(g.AktSpieler, q, p, jahre); c.geld += rNetto(preis); c.ein += rNetto(preis); c.verk++; c.ja = []; rAbgang(c, j, 0, 3, 1); rEintragen(); olMelde({ e: 'klub', n: c.n, j, k: c.k[j], a: c.a[j], nm: c.nm[j], r: c.r[j], geld: rNetto(preis) });
  await rMeldung(` ${p.n} spielt jetzt für dich.`);
}
async function rMarktFenster(reiter) {
  rReiter = reiter; rRolle = 0;
  for (;;) {
    const a = await rBlatt(); if (!a) return; if (a.art === 'quer') return 'quer';
    if (a.art === 'kauf') {
      const { q, p } = a, preis = rPreis(p.s, p.a), jahre = await rKaufen(q, p, preis);
      if (jahre) await rHolen(q, p, preis, jahre);
    } else if (a.art === 'angebot') await rAngebot(a.c, a.j);
  }
}

// Transferliste im Aussehen des Originals: 30 Spieler je Seite, dazu Alter und Knoepfe zum Blaettern
let rSeite = 0;
async function rMarkt(q) {
  rSeite = 0;
  for (;;) {
    if (einhand()) { if (await rMarktFenster(q) === 'quer') { q = rReiter; continue; } return; }
    const w = await rMarktBild(q); if (w === 'gegner' && OL.laeuft) await rMeldung(' Die Gegner kannst du dir| nach dem Spieltag ansehen.'); else if (w === 'gegner') { if (await rMarktFenster(4) === 'quer') q = rReiter; if (menueWunsch !== null) return; } else if (w !== 'neu') return;
  }
}
async function rMarktBild(q) {
  const m = g.AktSpieler, max = R_FELD[q][5];
  for (;;) {
    const L = REAL.liste[q].slice().sort((a, b) => b.s - a.s || a.a - b.a), seiten = Math.max(1, Math.ceil(L.length / 30)); rSeite = Math.max(0, Math.min(seiten - 1, rSeite));
    const S = L.slice(rSeite * 30, rSeite * 30 + 30);
    await P10_7604(); DEFFILL(8); COLOR(0);
    PBOX(340, 8, 1050, 80); PBOX(1085, 8, 1340, 80); PBOX(450, 660, 1030, 780); PBOX(105, 100, 715, 635); PBOX(740, 100, 1340, 635);
    if (rSeite > 0) PBOX(105, 660, 430, 780); if (rSeite < seiten - 1) PBOX(1050, 660, 1340, 780);
    await SCHRIFT(0, 700, 0, 56, 0, 1); COLOR(g.FarbeDunkelrot); const [x, titel] = [[465, 'T O R H Ü T E R'], [380, 'V E R T E I D I G E R'], [415, 'M I T T E L F E L D'], [490, 'S T Ü R M E R']][q]; TEXT(x, 15, titel);
    await SCHRIFT(0, 700, 0, 32, 0, 1); COLOR(0); TEXT(1160, 28, 'Gegner');
    TEXT(570, 670, 'K A P I T A L'); TEXT(585, 706, rEuro(g.Kapital[m]).padStart(16)); await SCHRIFT(0, 700, 0, 22, 0, 1); TEXT(565, 748, `Seite ${rSeite + 1} von ${seiten}   Kader ${g[R_FELD[q][0]][m]} von ${max}`);
    await SCHRIFT(0, 700, 0, 32, 0, 1);
    if (rSeite > 0) { TEXT(160, 705, '<< Zurück'); } if (rSeite < seiten - 1) TEXT(1095, 705, 'Weiter >>');
    for (const x0 of [120, 755]) { TEXT(x0, 110, 'Name'); await SCHRIFT(0, 700, 0, 22, 0, 1); TEXT(x0 + 175, 116, 'Alter'); TEXT(x0 + 240, 116, 'Stärke'); await SCHRIFT(0, 700, 0, 32, 0, 1); TEXT(x0 + 430, 110, 'Preis'); }
    S.forEach((p, i) => {
      const x0 = i < 15 ? 120 : 755, y = 162 + 31 * (i % 15); COLOR(p.sp ? g.FarbeRot : p.nat === CHR$(78) ? 0 : g.FarbeBlau);
      TEXT(x0, y, p.n.slice(0, 11)); TEXT(x0 + 193, y, String(p.a)); TEXT(x0 + 260, y, String(p.s)); TEXT(x0 + 300, y, rEuro(rPreis(p.s, p.a)).padStart(16));
    });
    COLOR(0); await PAUSE(3); DEFMOUSE(0); HANDY.realMarkt = true; HANDY.felder = [[1085, 8, 1340, 80], [105, 660, 430, 780], [1050, 660, 1340, 780], [105, 160, 1340, 630]]; g.v1354 = 0; await P10_766E(); maus.k = 0; HANDY.realMarkt = false; HANDY.felder = null;
    const k = g.v1354, X = g.v1398, Y = g.v139c; if (k === 3) return 'neu'; if (k === 2) return ''; if (k !== 1) continue;
    if (Y >= 8 && Y <= 80 && X >= 1085 && X <= 1340) return 'gegner';
    if (Y >= 660 && Y <= 780) { if (X >= 105 && X <= 430) rSeite--; else if (X >= 1050 && X <= 1340) rSeite++; continue; }
    if (Y < 161 || Y >= 627) continue; const i = Math.floor((Y - 161) / 31) + (X >= 105 && X <= 715 ? 0 : X >= 740 && X <= 1340 ? 15 : 99), p = S[i]; if (!p) continue;
    if (p.sp) { await rMeldung(` ${p.n} hat gerade erst gewechselt| und ist noch nicht zu haben.`); continue; }
    const preis = rPreis(p.s, p.a); if (!rDarf(q, preis)) { await rKaufen(q, p, preis); continue; }
    const jahre = einhand() ? await rVertrag(p, preis) : await rVertragBild(q, p, preis); if (jahre) await rHolen(q, p, preis, jahre);
  }
}
const rDarf = (q, preis) => g[R_FELD[q][0]][g.AktSpieler] < R_FELD[q][5] && preis <= g.Kapital[g.AktSpieler];
async function rHolen(q, p, preis, jahre) {
  if (!await olNimm(`r|${q}|${p.n}`)) { await rMeldung(` ${p.n} wurde gerade| vom Mitspieler gekauft.`); return; }
  rBezahlen(preis); rAufnehmen(g.AktSpieler, q, p, jahre); REAL.liste[q].splice(REAL.liste[q].indexOf(p), 1); }
async function rVertragBild(q, p, preis) {      // Vertragsfenster des Originals, dazu das Alter
  await P10_763E(); COLOR(g.FarbeDunkelrot);
  const z = (y, a, b) => { PRINT_AT(19, y); PRINT(a.padEnd(18) + ': ' + b, 1); };
  z(3, ['Torhüter', 'Verteidiger', 'Mittelfeld', 'Stürmer'][q], p.n); z(5, 'Alter', p.a + ' Jahre'); z(7, 'Stärke', String(p.s)); z(9, 'Preis', rEuro(preis));
  g.v153c = p.s * p.s * 35000; g.v1540 = p.s * p.s * 33000; g.v1538 = 0; await vertragOriginal(); const w = g.v1538; g.v1538 = 0; g.v1354 = 0; return w;
}

// ---------- Anbindung an das Spiel ----------
const rOrig = { M_Transfermarkt, STARTSTAERKEN, ZUSCHAUER_EINNAHMEN, SAISONENDE, P8_0000, P8_0AEC, P8_1170, M_ZielDesSpiels, aufDenMarkt };
M_Transfermarkt = async function () { if (istReal() && g.Wahl >= 1 && g.Wahl <= 4) { await rMarkt(g.Wahl - 1); SETMOUSE(500, 60); return; } return rOrig.M_Transfermarkt(); };
STARTSTAERKEN = async function () {
  await rOrig.STARTSTAERKEN(); if (g.Variante !== 3) { REAL = null; return; }
  if (g.Saison[1] === 1) { REAL = { rz: RANDOM(2147483647), alter: {}, rente: {}, frei: [], liste: [], ziel: [], v: {} }; rGruenden(); rBasis(); }
  else { for (let l = 1; l <= 4; l++) for (let i = 1; i <= 16; i++) { const v = REAL.v[g.VereinName$[l][i]]; if (v) { v.liga = l; v.nr = i; } } rAuffrischen(); rHandel(true); rFormkurve(); }
  rEintragen();
};
ZUSCHAUER_EINNAHMEN = async function () {
  await rOrig.ZUSCHAUER_EINNAHMEN(); if (!istReal()) return; for (const L of REAL.liste) for (const p of L) if (p.sp) p.sp--;
  rHeimgeld(); if (g.Spieltag === 8) rWerbung(); if (g.Spieltag === 15) { rHandel(false); rEintragen(); }
};
P8_0000 = async function () { if (istReal()) rPokalgeld(g.DFBDabei, g.v150c, 6.4e6); return rOrig.P8_0000(); };
P8_0AEC = async function () { if (istReal()) rPokalgeld(g.EuropaDabei, g.v1518, 1.28e7); return rOrig.P8_0AEC(); };
P8_1170 = async function () { if (istReal()) rPokalgeld(g.WeltDabei, g.v1520, 1.28e7); return rOrig.P8_1170(); };
SAISONENDE = async function () {
  if (!istReal()) return rOrig.SAISONENDE();
  const lagen = [];
  for (let m = 1; m <= g.Spielerzahl; m++) { const l = rEigeneLage(m); l.technik = {}; for (let q = 1; q < 4; q++) for (const p of rKader(m, q)) l.technik[p.n] = g[R_FELD[q][2]][m][p.i][12]; lagen[m] = l; }
  rSaisonComputer(); await rOrig.SAISONENDE();
  const alt = g.AktSpieler;
  for (let m = 1; m <= g.Spielerzahl; m++) { g.AktSpieler = m; const t = rEigeneSaison(m, lagen[m]); if (t.length) await rListe(`Neue Saison – ${g.ManagerName$[m].trim()}`, t); }
  g.AktSpieler = alt; await MANNSCHAFTSSTAERKE();
};
const rListe = (titel, zeilen) => OL.laeuft ? olListe(titel, zeilen) : rListeHier(titel, zeilen);
const rListeHier = (titel, zeilen) => rUeber(zu => { const b = rEl('div', 'meldung markt'); const li = rEl('div', 'liste'); for (const t of zeilen) li.appendChild(rEl('p', '', t)); const kn = rEl('div', 'knoepfe'), k = rEl('button', 'vor', 'OK'); k.onclick = () => zu(0); kn.appendChild(k); b.append(rEl('div', 'kopf', titel), li, kn); return b; });
M_ZielDesSpiels = async function () {
  if (!istReal()) return rOrig.M_ZielDesSpiels();
  await rListe('Ziel des Spiels – Realistisch', ['Es gibt kein Ende: führe deinen Verein, solange du willst.', 'Spieler werden älter und hören irgendwann auf. Dafür kommt jemand aus der Jugend.', 'Alle Vereine haben Geld und Kader, kaufen und verkaufen wie du.', 'Bis 23 Jahre kostet ein Spieler mehr, ab 29 wird er günstiger.']);
};
aufDenMarkt = function (von, bis, name, staerke, sperre) {
  if (!istReal() || von > 120) return rOrig.aufDenMarkt(von, bis, name, staerke, sperre);
  const q = (von - 1) / 30, n = name.trim(), a = rAlter(n);
  if (REAL.anKlub) rUebernehmen(REAL.anKlub.c, q, { n, s: staerke, a, r: REAL.rente[n] }, REAL.anKlub.preis);
  else if (!REAL.rente[n] && a < 35) { const p = { n, s: staerke, a, nat: CHR$(75), sp: 2 }; REAL.liste[q].push(p); olMelde({ e: 'liste', q, p }); }
  delete REAL.alter[n]; delete REAL.rente[n];
};
// Angebot eines Vereins fuer einen eigenen Spieler (aufgerufen aus spiel.js)
async function realAngebot(q, name, s, betrag) {
  if (REAL) REAL.angebot = null; if (!istReal()) return betrag;
  const preis = alterPreis(betrag, name), c = rKaeufer(q, s, preis);
  if (c) { REAL.angebot = { c, preis }; await SCHRIFT(0, 700, 0, 64, 0, 1); COLOR(g.FarbeDunkelrot); TEXT(420, 250, c.n.trim().padEnd(20)); COLOR(g.FarbeBlau); await SCHRIFT(0, 700, 0, 48, 0, 1); }
  return preis;
}
function realAnnehmen() { if (istReal()) REAL.anKlub = REAL.angebot; }
function realAngenommen() { if (REAL) REAL.anKlub = REAL.angebot = null; }
// Zusatz im Fenster "Spieler - Info": Alter, und beim Angebot Marktwert und eigener Erloes
function realInfo(q, name, s, verkauf) {
  const a = istReal() ? rAlter(name) : 0;
  if (a) { TEXT(880, 40, 'Alter: ' + a + ' Jahre'); if (REAL.rente[name.trim()]) TEXT(880, 70, 'letzte Saison'); }
  if (g.v1408 !== 0) {
    const markt = istReal() ? rPreis(s, a) : rWert(s);
    PRINT_AT(23, 10); PRINT('Marktwert (neu kaufen)     : ', 0); PRINT_USING('###,###,###', markt); PRINT('', 1);
    PRINT_AT(23, 11); PRINT('Dein Erlös beim Verkauf    : ', 0); PRINT_USING('###,###,###', rNetto(verkauf)); PRINT('', 1);
  }
}

// Wer sein Karriereende angekuendigt hat, wird nicht mehr verkauft und bekommt auch kein Angebot
const rName141 = () => { const v = g.v141c, m = g.AktSpieler; return String(v < 3 ? g.A1db0$[m][v] : v < 11 ? g.A1dc0$[m][v - 3] : v < 17 ? g.A1dd0$[m][v - 10] : g.A1de0$[m][v - 17]).trim(); };
const rBleibt = () => istReal() && REAL.rente[rName141()];
const rNein = async () => { await ALERT(1, ` ${rName141()} beendet nach dieser Saison| seine Karriere.| Er kann nicht mehr verkauft werden.`, 1, 'OK'); g.v1354 = 2; };
const rVerkauf = P9_3DFE, rTausch = P9_2B7A, rAngebotAlt = P5_1630;
P9_3DFE = async function () { if (rBleibt()) return rNein(); return rVerkauf(); };
P9_2B7A = async function () { if (rBleibt()) return rNein(); return rTausch(); };
P5_1630 = async function () {   // die Vereine bieten nur fuer Spieler ab Technik 131: angekuendigte kurz darunter setzen
  if (!istReal()) return rAngebotAlt();
  const m = g.AktSpieler, gemerkt = [];
  for (let q = 1; q < 4; q++) for (const p of rKader(m, q)) { const x = g[R_FELD[q][2]][m][p.i]; if (REAL.rente[p.n] && x[12] > 100) { gemerkt.push([q, p.n, x[12]]); x[12] = 100; } }
  try { return await rAngebotAlt(); } finally { for (const [q, n, t] of gemerkt) { const p = rKader(m, q).find(y => y.n === n); if (p) g[R_FELD[q][2]][m][p.i][12] = t; } }
};

EXTRAS.splice(1, 0, ['Kader der Gegner (Realistisch)', nurBereit(async () => { if (istReal()) { if (await rMarktFenster(4) === 'quer') await rMarkt(rReiter); } else await ALERT(1, ' Das gibt es nur in der Variante Realistisch.', 1, 'OK'); })]);

// ---------- Spielstand ----------
const rBeimSchreiben = T.beimSchreiben;
T.beimSchreiben = (name, s) => {
  s = rBeimSchreiben ? rBeimSchreiben(name, s) : s; if (!name.endsWith('.SST')) return s;
  s += 'EINSTELLUNG ' + JSON.stringify({ aus: g.Taktik$, spiel: g.SpielweiseT$, tempo: g.Tempo, chance: g.ChanceAnzeige, spielN: g.Spielweise, ton: g.v1609, pokal: g.v160a, ansicht: ANSICHT, winter: g.WFWinter | 0, zuzweit: OL.an ? (OL.tv ? 2 : 1) : 0 }) + '\r\n';
  return istReal() ? s + 'REAL ' + JSON.stringify(REAL, (k, w) => k === 'angebot' || k === 'anKlub' ? undefined : w) + '\r\n' : s;
};
const rLaden = M_Laden;
M_Laden = async function () {
  const vorher = g.A1ca0$[13]; await rLaden();
  const s = g.A1ca0$[13] ? dateiLesen(g.A1ca0$[13]) : null; if (!s) return;
  const e = /^EINSTELLUNG (\{.*\})/m.exec(s), r = /^REAL (\{.*\})/m.exec(s);
  if (g.Variante === 3 && r) REAL = JSON.parse(r[1]); else REAL = null;
  g.WFWinter = 0;
  if (e) { const w = JSON.parse(e[1]); g.WFWinter = w.winter | 0; for (const i of [1, 2]) { if (w.aus[i] !== undefined) g.Taktik$[i] = w.aus[i]; if (w.spiel[i] !== undefined) g.SpielweiseT$[i] = w.spiel[i]; } for (const i of [1, 2]) if (w.spielN && w.spielN[i] !== undefined) g.Spielweise[i] = w.spielN[i]; g.Tempo = w.tempo; g.ChanceAnzeige = w.chance; g.v1609 = w.ton; g.v160a = w.pokal; if (w.ansicht) { Object.assign(ANSICHT, w.ansicht); ansichtSetzen(); } OL.gespeichert = g.Spielerzahl === 2 ? w.zuzweit | 0 : 0; }
};


