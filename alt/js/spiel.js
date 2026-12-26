'use strict';
/* Weltfussball 2017 – automatisch aus dem Maschinencode des Originals uebersetzt (289 Prozeduren).
   Jede Marke 'case 0x....' ist die Adresse im Original. Nicht von Hand aendern: Eingriffe stehen in quellen/bauen.py. */
// Verlaengerung/Elfmeterschiessen: Abwehr und Mittelfeld teilen sich einen Zaehler, der Sturm hat einen eigenen.
// Sind alle Reihen durch, lief das Original endlos weiter; hier beginnt die Zaehlung wieder beim ersten Spieler.
function naechsterSchuetze(sturm, m) {
  const n = f => { let k = 0; for (let i = 1; i <= 6; i++) if (f[m][i][2] === 1) k++; return k; }, a = m === 1 ? 'v14c0' : 'v14c8', s = m === 1 ? 'v14c4' : 'v14cc';
  if (g[a] >= Math.max(n(g.Verteidiger), n(g.Mittelfeld)) && g[s] >= n(g.Stuermer)) g[a] = g[s] = 0;
  return g[sturm ? s : a] + 1;
}
// Nr. 2: Rekordliste. Weniger Saisons zuerst, bei Gleichstand der hoehere Score (im Original ab 2.000 Punkten verdreht)
const rekordFrei = i => VAL(g.A1e60$[i]) === 99 && VAL(g.A1e70$[i]) === 0;
async function rekordGenug(m) { const wer = g.AktSpieler; g.AktSpieler = m; await SCORE_BERECHNEN(); g.AktSpieler = wer; const s = VAL(g.A1e60$[10]); return s > g.Saison[m] || (s === g.Saison[m] && VAL(g.A1e70$[10]) < g.Score); }
function rekordeOrdnen(datei) {
  const L = []; for (let i = 1; i <= 10; i++) L.push([g.A1e50$[i], VAL(g.A1e60$[i]), VAL(g.A1e70$[i])]);
  L.sort((a, b) => a[1] - b[1] || b[2] - a[2]); OPEN('O', 1, g.Pfad$ + CHR$(92) + g.A1ca0$[datei]);
  L.forEach(([n, s, p], i) => { g.A1e50$[i + 1] = n.padEnd(11).slice(0, 11); g.A1e60$[i + 1] = String(Math.min(s, 99)).padStart(2); g.A1e70$[i + 1] = String(Math.min(p, 9999)).padStart(4); FPRINT(1, g.A1e50$[i + 1] + g.A1e60$[i + 1] + g.A1e70$[i + 1]); }); CLOSE();
}
// Nr. 10 und 11: Jahresgehaelter des Managers v141c. Bezahlt wird nur, wer einen laufenden Vertrag hat; der Trainer ist der eigene
const jahresgehalt = x => x[3] >= 1 ? x[1] * x[1] * (x[10] === 1 ? 35000 : x[10] === 2 ? 33000 : 0) : 0;
function gehaelterRechnen() { const m = g.v141c; for (const f of [g.Torhueter, g.Verteidiger, g.Mittelfeld, g.Stuermer]) for (let i = 1; i < f[m].length; i++) g.v1414 += jahresgehalt(f[m][i]); g.v1414 += jahresgehalt(g.Trainer[m][1]); }
// Nr. 12: verkaufter Spieler geht mit seiner jetzigen Staerke zurueck auf den Markt (Sperrzaehler 5, nach angenommenem Angebot 7)
function aufDenMarkt(von, bis, name, staerke, sperre) {
  const n = name.trim(); let k = 0;
  for (let i = von; i <= bis && !k; i++) if (g.A1a00[i] === 1 && g.A1cb0$[i].slice(0, 11).trim() === n) k = i;
  for (let i = von; i <= bis && !k; i++) if (LEFT$(g.A1cb0$[i], 6) === LEFT$(name, 6)) k = i;
  if (k) { g.A17b0[k] = staerke; g.A1a00[k] = sperre || (g.v14dc === 1 ? 7 : 5); }
}
// Nr. 19: Tausenderpunkte, auch bei Minusbetraegen und ab 1 Milliarde
const punkte = s => String(s).replace(/\d+/, z => z.replace(/\B(?=(\d{3})+$)/g, '.'));
async function HAUPTPROGRAMM() {
  let pc = 0;
  for (;;) switch (pc) {
  case 0:
    /* RT_1C80(; stack=POP?) */
    /* RT_1D40(ax=RES_1C80 bx=RES_1C80 dx=HI(RES_1C80) es=SEG(RES_1 */
    /* RT_1DD8(ax=RES_1D40 bx="WELTFUSSBALL 2017   Schluss - Versio */
    DEFMOUSE(2);
    SETMOUSE(713, 465);
    /* RT_1F73(ax=0 bx=RES_1DD8 dx=HI(RES_1DD8) es=SEG(RES_1DD8)) */
    /* RT_1F6C(ax=3 bx=RES_1F73 dx=HI(RES_1F73) es=SEG(RES_1F73)) */
    /* RT_1FA0(ax=RES_1F6C bx=51 dx=HI(RES_1F6C) es=SEG(RES_1F6C)) */
    /* RT_200A(ax=RES_1FA0 bx=RES_1FA0 dx=HI(RES_1FA0) es=SEG(RES_1 */
    g.v15d8 = CreateFontIndirect(0);
    SELECT_FONT(g.v15d8);
    g.Pfad$ = DIR$(0);
    g.v1348 = g.FensterBreite;
    if (!((g.v1348 >= 1451) || (g.v1348 < 1400))) { pc = 0x00D1; continue; }
    g.v1634$ = "Stellen Sie bitte Ihre Bildschirm - Auflösung";
    g.v1638$ = "ab XP auf 1440 mal 900 Bildpunkte um.";
    g.v163c$ = "Die Beschreibung steht im Menü EXTRAS,";
    g.v1640$ = "Punkt Anleitung für Spieler.";
    await P10_7142();
  case 0x00D1:
    g.v1608 = 0;
    g.Tempo = 13;
    g.v1609 = 1;
    g.v160a = 1;
    g.v160b = 0;
    g.ChanceAnzeige = 1;
    g.FarbeDunkelrot = RGB(180, 0, 0);
    g.FarbeRot = RGB(255, 0, 0);
    g.FarbeMagenta = RGB(255, 0, 255);
    g.FarbeGrau = RGB(195, 195, 195);
    g.FarbeGraublau = RGB(165, 165, 205);
    g.FarbeBlau = RGB(0, 0, 198);
    g.FarbeGruen = RGB(0, 190, 0);
    await P1_0362();
    /* OPTION BASE 1 */
    await SCHRIFT(0, 700, 0, 28, 0, 1);
    await P10_63C8();
    await P1_299A();
    await P1_3926();
    await P1_36FE();
    DEFMOUSE(0);
    /* RT_2208(ax=P1_36FE() dx=HI(P1_36FE()) es=SEG(DIR$(0)); stack */
    if (!EXIST(g.Pfad$ + "\\Spieler1.dat")) { pc = 0x01E2; continue; }
    if (!EXIST(g.Pfad$ + "\\Gegner2.dat")) { pc = 0x01E2; continue; }
    g.v1350 = 1;
    g.v1352 = 0;
  case 0x01E2:
    /* RT_26A2(ax=1) */
    g.Meldung$ = "";
    g.Spielerzahl = 1;
    /* API ShowCursor(1) */
    g.v1354 = 0;
    g.Wahl = (await ALERT(1, "     Ein neues Spiel beginnen ?|    Oder einen Spielstand laden ?", 2, "Neustart|Laden|Zu zweit online"));
    if (g.Wahl === 3) { await olStart(); pc = 0x0299; continue; }
    if (g.Wahl !== 1) { pc = 0x0237; continue; }
    await NEUES_SPIEL();
    pc = 0x0299; continue;
  case 0x0237:
    if (g.Wahl !== 2) { pc = 0x0299; continue; }
    await P10_5C70();
    await M_Laden();
  case 0x0299:
    if (g.Variante !== 1) { pc = 0x02A8; continue; }
    await P10_5ADC();
    pc = 0x02B5; continue;
  case 0x02A8:
    if (g.Variante !== 2) { pc = 0x02B5; continue; }
    await P10_5BA6();
  case 0x02B5:
    await P10_70DC();
    /* RT_3270(ax=0x1c00 dx=HI(P10_70DC())) */
    g.v0210 = 2684421326;
  case 0x02CF:
    await hauptschleife();
    pc = 0x02CF; continue;
    return;
  default: throw new Error("Sprungziel " + pc);
  }
}
async function P1_02D8() {
  let pc = 0;
  for (;;) switch (pc) {
  case 0:
    if (g.v1358 !== 0) { pc = 0x031C; continue; }
    g.v15e0 = (await LOADBMP(g.Pfad$ + "\\rahmen.bmp"));
    PUT(90, 60, g.v15e0);
    FREEBMP(g.v15e0);
    pc = 0x0361; continue;
  case 0x031C:
    if (g.v1358 !== 1) { pc = 0x0361; continue; }
    g.v15e0 = (await LOADBMP(g.Pfad$ + "\\rahmtrai.bmp"));
    PUT(0, 0, g.v15e0);
    FREEBMP(g.v15e0);
  case 0x0361:
    return;
  default: throw new Error("Sprungziel " + pc);
  }
}
async function P1_0362() {
  let pc = 0;
  for (;;) switch (pc) {
  case 0:
    if (EXIST(g.Pfad$ + "\\titel.bmp")) { pc = 0x037E; continue; }
    pc = 0x0470; continue;
  case 0x037E:
    g.v15e2 = (await LOADBMP(g.Pfad$ + "\\titel.bmp"));
    PUT(0, 0, g.v15e2);
    FREEBMP(g.v15e2);
    g.v15e4 = (await LOADBMP(g.Pfad$ + "\\stadion.bmp"));
    g.v15e6 = (await LOADBMP(g.Pfad$ + "\\steuer.bmp"));
    g.v15e8 = (await LOADBMP(g.Pfad$ + "\\finanz.bmp"));
    g.v15ea = (await LOADBMP(g.Pfad$ + "\\lspiel.bmp"));
    g.v15ec = (await LOADBMP(g.Pfad$ + "\\teaminfo.bmp"));
    g.v15ee = (await LOADBMP(g.Pfad$ + "\\lspielta.bmp"));
    await P10_7452();
    pc = 0x0480; continue;
  case 0x0470:
    g.v1634$ = "Achtung!! Es fehlt die Datei ' Titel.bmp '  ";
    await P10_7142();
  case 0x0480:
    return;
  default: throw new Error("Sprungziel " + pc);
  }
}
async function SCHRIFT(ARG10, ARGe, ARGc, ARGa, ARG8, ARG6) {
  FREEBMP(g.v15f0);
  g.v0236 = ARG10;
  g.v0234 = ARGe;
  g.v022e = ARGc;
  g.v022c = ARGa;
  g.v0237 = ARG8;
  g.v023d = g.v023d & 240;
  g.v023d = g.v023d | (ARG6 & 15);
  g.v15f0 = CreateFontIndirect(0);
  SELECT_FONT(g.v15f0);
  return;
}
async function MENUE_AUSWAHL() {
  let pc = 0;
  for (;;) switch (pc) {
  case 0:
    if (g.MenueEreignis === 4) { pc = 0x04ED; continue; }
    if ((g.MenueEreignis - 4) === 16) { pc = 0x04F5; continue; }
    if (((g.MenueEreignis - 4) - 16) === 1) { pc = 0x04E8; continue; }
    pc = 0x0B2F; continue;
  case 0x04E8:
    pc = 0x0AB5; continue;
  case 0x04ED:
    await M_Beenden();
    pc = 0x0B2F; continue;
  case 0x04F5:
    if (g.MenuePunkt === 57) { pc = 0x0510; continue; }
    g.BildschirmKopie = GET(0, 0, g.FensterBreite, g.FensterHoehe);
  case 0x0510:
    if (g.MenuePunkt !== 1) { pc = 0x051E; continue; }
    await M_About();
    pc = 0x052A; continue;
  case 0x051E:
    if (g.MenuePunkt !== 2) { pc = 0x052D; continue; }
    await M_ZielDesSpiels();
  case 0x052A:
    pc = 0x0A81; continue;
  case 0x052D:
    if (g.MenuePunkt !== 3) { pc = 0x05B1; continue; }
    pc = 0x0595; continue;
    SETMOUSE(720, 480);
    g.v0444 = (await ALERT(2, "  |    Absichern geht nur,| |     wenn der 1.Spieler am Zug ist....", 1, MKI$(19279)));
    g.v1308 = g.v0444;
    pc = 0x05AE; continue;
  case 0x0595:
    g.Wahl = 1;
    await M_Speichern();
  case 0x05AE:
    pc = 0x0A81; continue;
  case 0x05B1:
    if (g.MenuePunkt !== 4) { pc = 0x0634; continue; }
    pc = 0x0619; continue;
    SETMOUSE(720, 480);
    g.v0444 = (await ALERT(2, "  |    Absichern geht nur,| |     wenn der 1.Spieler am Zug ist....", 1, MKI$(19279)));
    g.v1308 = g.v0444;
    pc = 0x0632; continue;
  case 0x0619:
    g.Wahl = 2;
    await M_Speichern();
  case 0x0632:
    pc = 0x06A8; continue;
  case 0x0634:
    if (g.MenuePunkt !== 5) { pc = 0x069C; continue; }
    await M_Laden();
    g.v1360 = g.LigaVon[1];
    if (g.Spieltag < 2) { pc = 0x0687; continue; }
    g.v1360 = g.LigaVon[g.AktSpieler];
    await M_Tabelle();
    await P1_1660();
  case 0x0687:
    if (g.Spieltag !== 1) { pc = 0x06D2; continue; }
    await P1_1660();
  case 0x069A:
    pc = 0x06D2; continue;
  case 0x069C:
    if (g.MenuePunkt !== 6) { pc = 0x06AA; continue; }
    await M_DateienAendern();
  case 0x06A8:
    pc = 0x06D2; continue;
  case 0x06AA:
    if (g.MenuePunkt !== 7) { pc = 0x06B8; continue; }
    await M_Beenden();
    pc = 0x06D2; continue;
  case 0x06B8:
    if (g.MenuePunkt !== 10) { pc = 0x06C6; continue; }
    await M_PokalEinAus();
    pc = 0x06D2; continue;
  case 0x06C6:
    if (g.MenuePunkt !== 11) { pc = 0x06D5; continue; }
    await M_TonEinAus();
  case 0x06D2:
    pc = 0x0A81; continue;
  case 0x06D5:
    if (g.MenuePunkt === 12) { pc = 0x06DF; continue; }
    pc = 0x07BA; continue;
  case 0x06DF:
    SETMOUSE(830, 470);
    g.Tempo = (await ALERT(2, "   Bitte suchen Sie sich| |   die Spielgeschwindigkeit oder Chance aus. ", 5, " Spannung| Normal| Schnell| Schwupp| Chance"));
    if (g.Tempo !== 1) { pc = 0x0730; continue; }
    g.Tempo = 18;
    g.ChanceAnzeige = 0;
    pc = 0x07AE; continue;
  case 0x0730:
    if (g.Tempo !== 2) { pc = 0x0750; continue; }
    g.Tempo = 13;
    g.ChanceAnzeige = 0;
    pc = 0x07AE; continue;
  case 0x0750:
    if (g.Tempo !== 3) { pc = 0x0770; continue; }
    g.Tempo = 8;
    g.ChanceAnzeige = 0;
    pc = 0x07AE; continue;
  case 0x0770:
    if (g.Tempo !== 4) { pc = 0x0790; continue; }
    g.Tempo = 1;
    g.ChanceAnzeige = 0;
    pc = 0x07AE; continue;
  case 0x0790:
    if (g.Tempo !== 5) { pc = 0x07AE; continue; }
    g.Tempo = 13;
    g.ChanceAnzeige = 1;
  case 0x07AE:
    SETMOUSE(650, 50);
    pc = 0x07EA; continue;
  case 0x07BA:
    if (g.MenuePunkt !== 15) { pc = 0x07D3; continue; }
    g.v1368 = 1;
    await M_Aufstellung_Verkauf_Vertrag();
    pc = 0x0848; continue;
  case 0x07D3:
    if (g.MenuePunkt !== 16) { pc = 0x07EC; continue; }
    g.v136c = 1;
    await M_Aufstellung_Verkauf_Vertrag();
  case 0x07EA:
    pc = 0x0864; continue;
  case 0x07EC:
    if (g.MenuePunkt !== 17) { pc = 0x084A; continue; }
    if (g.Spielerzahl <= 1) { pc = 0x0816; continue; }
    g.v1368 = 1;
    g.v1370 = 1;
    await M_Abwerben();
    pc = 0x0886; continue;
  case 0x0816:
    g.v0444 = (await ALERT(3, "  |    Spieler abwerben| |     geht nur bei 2 Managern !", 2, MKI$(19279)));
    g.v1308 = g.v0444;
  case 0x0848:
    pc = 0x08C2; continue;
  case 0x084A:
    if (g.MenuePunkt !== 18) { pc = 0x0858; continue; }
    await M_Stadion();
    pc = 0x08D6; continue;
  case 0x0858:
    if (g.MenuePunkt !== 19) { pc = 0x0866; continue; }
    await M_Kredit();
  case 0x0864:
    pc = 0x08E4; continue;
  case 0x0866:
    if (g.MenuePunkt !== 20) { pc = 0x0874; continue; }
    await M_BandenWerbung();
    pc = 0x08F2; continue;
  case 0x0874:
    if (g.MenuePunkt !== 23) { pc = 0x0888; continue; }
    g.Wahl = 1;
    await M_Transfermarkt();
  case 0x0886:
    pc = 0x0900; continue;
  case 0x0888:
    if (g.MenuePunkt !== 24) { pc = 0x089C; continue; }
    g.Wahl = 2;
    await M_Transfermarkt();
    pc = 0x090E; continue;
  case 0x089C:
    if (g.MenuePunkt !== 25) { pc = 0x08B0; continue; }
    g.Wahl = 3;
    await M_Transfermarkt();
    pc = 0x092A; continue;
  case 0x08B0:
    if (g.MenuePunkt !== 26) { pc = 0x08C4; continue; }
    g.Wahl = 4;
    await M_Transfermarkt();
  case 0x08C2:
    pc = 0x0938; continue;
  case 0x08C4:
    if (g.MenuePunkt !== 27) { pc = 0x08D8; continue; }
    g.Wahl = 5;
    await M_Transfermarkt();
  case 0x08D6:
    pc = 0x0946; continue;
  case 0x08D8:
    if (g.MenuePunkt !== 30) { pc = 0x08E6; continue; }
    await M_Aufstellung_Verkauf_Vertrag();
  case 0x08E4:
    pc = 0x095F; continue;
  case 0x08E6:
    if (g.MenuePunkt !== 31) { pc = 0x08F4; continue; }
    await M_NaechsterSpieltag();
  case 0x08F2:
    pc = 0x095F; continue;
  case 0x08F4:
    if (g.MenuePunkt !== 32) { pc = 0x0902; continue; }
    await M_DFBPokal();
  case 0x0900:
    pc = 0x0978; continue;
  case 0x0902:
    if (g.MenuePunkt !== 33) { pc = 0x0910; continue; }
    await M_EuropaPokal();
  case 0x090E:
    pc = 0x0978; continue;
  case 0x0910:
    if (g.MenuePunkt !== 34) { pc = 0x091E; continue; }
    await M_WeltPokal();
    pc = 0x0996; continue;
  case 0x091E:
    if (g.MenuePunkt !== 35) { pc = 0x092C; continue; }
    await M_Vorschau();
  case 0x092A:
    pc = 0x0996; continue;
  case 0x092C:
    if (g.MenuePunkt !== 36) { pc = 0x093A; continue; }
    await M_LetzterSpieltag();
  case 0x0938:
    pc = 0x09B4; continue;
  case 0x093A:
    if (g.MenuePunkt !== 37) { pc = 0x0948; continue; }
    await M_LetztesSpiel();
  case 0x0946:
    pc = 0x09B4; continue;
  case 0x0948:
    if (g.MenuePunkt !== 38) { pc = 0x0961; continue; }
    g.v1374 = 1;
    await M_TeamInfo();
  case 0x095F:
    pc = 0x09D2; continue;
  case 0x0961:
    if (g.MenuePunkt !== 39) { pc = 0x097A; continue; }
    g.v1358 = 1;
    await M_Trainingslager();
  case 0x0978:
    pc = 0x09F0; continue;
  case 0x097A:
    if (g.MenuePunkt !== 42) { pc = 0x0998; continue; }
    g.v1360 = 1;
    await M_Tabelle();
    await P10_766E();
  case 0x0996:
    pc = 0x0A0C; continue;
  case 0x0998:
    if (g.MenuePunkt !== 43) { pc = 0x09B6; continue; }
    g.v1360 = 2;
    await M_Tabelle();
    await P10_766E();
  case 0x09B4:
    pc = 0x0A32; continue;
  case 0x09B6:
    if (g.MenuePunkt !== 44) { pc = 0x09D4; continue; }
    g.v1360 = 3;
    await M_Tabelle();
    await P10_766E();
  case 0x09D2:
    pc = 0x0A40; continue;
  case 0x09D4:
    if (g.MenuePunkt !== 45) { pc = 0x09F2; continue; }
    g.v1360 = 4;
    await M_Tabelle();
    await P10_766E();
  case 0x09F0:
    pc = 0x0A65; continue;
  case 0x09F2:
    if (g.MenuePunkt !== 48) { pc = 0x0A00; continue; }
    await M_Managerscore();
    pc = 0x0A73; continue;
  case 0x0A00:
    if (g.MenuePunkt !== 49) { pc = 0x0A0E; continue; }
    await M_ManagerBilanz();
  case 0x0A0C:
    pc = 0x0A81; continue;
  case 0x0A0E:
    if (g.MenuePunkt !== 50) { pc = 0x0A1C; continue; }
    await M_ManagerRangliste();
    pc = 0x0A81; continue;
  case 0x0A1C:
    if (g.MenuePunkt !== 51) { pc = 0x0A34; continue; }
    await M_Finanzen();
    SETMOUSE(500, 70);
  case 0x0A32:
    pc = 0x0A81; continue;
  case 0x0A34:
    if (g.MenuePunkt !== 52) { pc = 0x0A42; continue; }
    await M_SteuerInfo();
  case 0x0A40:
    pc = 0x0A81; continue;
  case 0x0A42:
    if (g.MenuePunkt !== 53) { pc = 0x0A67; continue; }
    if (g.Variante !== 1) { pc = 0x0A58; continue; }
    await M_RekordMeister1();
    pc = 0x0A81; continue;
  case 0x0A58:
    if (g.Variante !== 2) { pc = 0x0A81; continue; }
    await M_RekordMeister2();
  case 0x0A65:
    pc = 0x0A81; continue;
  case 0x0A67:
    if (g.MenuePunkt !== 54) { pc = 0x0A75; continue; }
    await M_Anleitung();
  case 0x0A73:
    pc = 0x0A81; continue;
  case 0x0A75:
    if (g.MenuePunkt !== 57) { pc = 0x0A81; continue; }
    await M_Weiter();
  case 0x0A81:
    if (g.MenuePunkt !== 4) { pc = 0x0A92; continue; }
    FREEBMP(g.BildschirmKopie);
    pc = 0x0AB3; continue;
  case 0x0A92:
    if (!((g.MenuePunkt !== 5) && (g.MenuePunkt !== 57))) { pc = 0x0AB3; continue; }
    await P1_0D52();
  case 0x0AB3:
    pc = 0x0B2F; continue;
  case 0x0AB5:
    if (g.Spieltag < 2) { pc = 0x0AE5; continue; }
    g.v1360 = g.LigaVon[g.AktSpieler];
    await M_Tabelle();
    pc = 0x0B2F; continue;
  case 0x0AE5:
    if (g.Spieltag !== 1) { pc = 0x0B2F; continue; }
    g.v15e2 = (await LOADBMP(g.Pfad$ + "\\gehtlos.bmp"));
    PUT(0, 0, g.v15e2);
    FREEBMP(g.v15e2);
    await P1_1660();
  case 0x0B2F:
    await P1_0DA0();
    /* API ShowCursor(1) */
    return;
  default: throw new Error("Sprungziel " + pc);
  }
}
async function M_Anleitung() { await zeigeSeite("Bedienungs-Anleitung", "Anleitung_Spieler.html"); g.v1354 = 0; return;
  g.v15f4 = GET(0, 0, g.FensterBreite, g.FensterHoehe);
  COLOR(0);
  await SCHRIFT(0, 700, 0, 64, 0, 1);
  DEFFILL(8);
  PBOX(60, 5, 1350, 815);
  COLOR(g.FarbeDunkelrot);
  TEXT(260, 12, "Bedienungs - Anleitung !");
  TEXT(350, 630, "Bitte Maus drücken");
  await SCHRIFT(0, 700, 0, 32, 0, 1);
  COLOR(g.FarbeBlau);
  PRINT_AT(6, 3);
  PRINT("Wenn Sie Ihre Spieler im Transfermarkt gekauft haben, brauchen Sie nur", 1);
  PRINT_AT(6, 4);
  PRINT("mit der Maus auf den Spieler zu gehen und die linke Maustaste zu drücken.", 1);
  PRINT_AT(6, 5);
  PRINT("Der Spieler färbt sich schwarz und ist aufgestellt. Genauso geht es", 1);
  PRINT_AT(6, 6);
  PRINT("umgekehrt. Oben in dem kleinen Kästchen sehen Sie, wie viele Spieler", 1);
  PRINT_AT(6, 7);
  PRINT("aufgestellt sind. Klicken Sie oben rechts auf das Feld Eintrittspreis,", 1);
  PRINT_AT(6, 8);
  PRINT("hier können Sie den Eintrittspreis einstellen. Der Preis richtet sich ", 1);
  PRINT_AT(6, 9);
  PRINT("nach dem Tabellenplatz der Mannschaften. Darunter können Sie die Taktik", 1);
  PRINT_AT(6, 10);
  PRINT("einstellen, bei Kämpferisch wird die Abwehr stärker. Sie können es", 1);
  PRINT_AT(6, 11);
  PRINT("unten in der Spalte Abwehrstärke beobachten. Auf der linken Seite können", 1);
  PRINT_AT(6, 12);
  PRINT("Sie unterhalb von Info neben den Spieler klicken und erhalten dann eine", 1);
  PRINT_AT(6, 13);
  PRINT("Info des jeweiligen Spielers. Im Feld Maximaler Kredit können Sie Geld", 1);
  PRINT_AT(6, 14);
  PRINT("aufnehmen, im Feld Maximal Tilgen können Sie Ihre Schulden tilgen. Im", 1);
  PRINT_AT(6, 15);
  PRINT("Feld Spielstärke erhalten Sie Informationen über die Rotation. Wenn Sie", 1);
  PRINT_AT(6, 16);
  PRINT("rechts auf das Feld Trainer klicken, erhalten Sie Informationen über", 1);
  PRINT_AT(6, 17);
  PRINT("den Trainer. Mehr steht im Menü EXTRAS.", 1);
  await P10_766E();
  g.v1354 = 0;
  await PAUSE(3);
  await P1_0D86();
  return;
}
async function P1_0D52() {
  PUT(0, 0, g.BildschirmKopie);
  FREEBMP(g.BildschirmKopie);
  return;
}
async function P1_0D6C() {
  PUT(0, 0, g.v15f6);
  FREEBMP(g.v15f6);
  return;
}
async function P1_0D86() {
  PUT(0, 0, g.v15f4);
  FREEBMP(g.v15f4);
  return;
}
async function P1_0DA0() {
  g.v1310 = 0;
  g.v1318 = 0;
  g.v1320 = 0;
  g.v1322 = 0;
  g.v1324 = 0;
  g.v1326 = 0;
  g.v15e2 = 0;
  g.Bonus = 0;
  g.Wahl = 0;
  g.v1614 = 0;
  g.v1615 = 0;
  g.v1616 = 0;
  g.v1617 = 0;
  g.v1618 = 0;
  g.v1619 = 0;
  g.v1360 = 0;
  g.v161a = 0;
  g.v161b = 0;
  g.v161c = 0;
  g.v1378 = 0;
  g.v137c = 0;
  g.v1380 = 0;
  g.v1384 = 0;
  g.v1386 = 0;
  g.v1388 = 0;
  g.v138a = 0;
  g.v138c = 0;
  g.v1390 = 0;
  g.v1394 = 0;
  g.v1396 = 0;
  g.v1398 = 0;
  g.v139c = 0;
  g.v1354 = 0;
  g.v13a0 = 0;
  g.v13a4 = 0;
  g.v13a8 = 0;
  g.v13aa = 0;
  g.v13ac = 0;
  g.v13ae = 0;
  g.v13b0 = 0;
  g.v13b2 = 0;
  g.v13b4 = 0;
  g.v13b6 = 0;
  g.v13b8 = 0;
  g.v13bc = 0;
  g.v13c0 = 0;
  g.v13c2 = 0;
  g.v13c4 = 0;
  g.v13c8 = 0;
  g.v13cc = 0;
  g.v13d0 = 0;
  g.v13d2 = 0;
  g.v13d4 = 0;
  g.v13d6 = 0;
  g.v13d8 = 0;
  g.v13da = 0;
  g.v13dc = 0;
  g.v13e0 = 0;
  g.v13e4 = 0;
  g.v13e8 = 0;
  g.v13ea = 0;
  g.v13ec = 0;
  g.v1368 = 0;
  g.v13f0 = 0;
  g.v1360 = 0;
  g.v13f4 = 0;
  g.v13f8 = 0;
  g.v13fa = 0;
  g.v13fc = 0;
  g.v1400 = 0;
  g.HeimNr = 0;
  g.HeimNr = 0;
  g.v1404 = 0;
  g.v1408 = 0;
  g.v140c = 0;
  g.v1410 = 0;
  g.v1414 = 0;
  g.v1418 = 0;
  g.v141a = 0;
  g.v141c = 0;
  g.v1420 = 0;
  g.v1424 = 0;
  g.v1428 = 0;
  g.v142c = 0;
  g.v161e = 0;
  g.v161f = 0;
  g.v1620 = 0;
  g.v1621 = 0;
  g.v1622 = 0;
  g.v1623 = 0;
  g.v1624 = 0;
  g.v1625 = 0;
  g.v1430 = 0;
  g.v1434 = 0;
  g.v1438 = 0;
  g.v143c = 0;
  g.v1440 = 0;
  g.v1442 = 0;
  g.v1444 = 0;
  g.v1446 = 0;
  g.v1448 = 0;
  g.v144a = 0;
  g.v144c = 0;
  g.v1450 = 0;
  g.v1454 = 0;
  g.v1458 = 0;
  g.v145c = 0;
  g.v1460 = 0;
  g.Score = 0;
  g.v1468 = 0;
  g.v146c = 0;
  g.v1470 = 0;
  g.v1474 = 0;
  g.v1476 = 0;
  g.v1478 = 0;
  g.v147c = 0;
  g.v147e = 0;
  g.v1480 = 0;
  g.v1484 = 0;
  g.v1488 = 0;
  g.v148c = 0;
  g.v148e = 0;
  g.v1490 = 0;
  g.v1494 = 0;
  g.v1498 = 0;
  g.HeimLiga = 0;
  g.GastLiga = 0;
  g.v1374 = 0;
  g.v149c = 0;
  g.v14a0 = 0;
  g.v14a4 = 0;
  g.v14a8 = 0;
  g.v14ac = 0;
  g.v14b0 = 0;
  g.v1628 = 0;
  g.v14b4 = 0;
  g.v14b8 = 0;
  g.v14bc = 0;
  g.v14c0 = 0;
  g.v14c4 = 0;
  g.v14c8 = 0;
  g.v14cc = 0;
  g.v14d0 = 0;
  g.v14d4 = 0;
  g.v136c = 0;
  g.v1358 = 0;
  g.v14d8 = 0;
  g.v14dc = 0;
  g.v1370 = 0;
  g.v14e0 = 0;
  g.v14e4 = 0;
  g.v1424 = 0;
  g.v1648$ = "";
  g.v164c$ = "";
  g.Meldung$ = "";
  g.v1650$ = "";
  g.v1654$ = "";
  g.v1658$ = "";
  g.v165c$ = "";
  g.v1660$ = "";
  g.v1664$ = "";
  g.v1668$ = "";
  g.v166c$ = "";
  g.v1670$ = "";
  g.v1674$ = "";
  g.v1678$ = "";
  g.v167c$ = "";
  g.v1680$ = "";
  g.v1684$ = "";
  g.v1688$ = "";
  ERASE("SpielerImDFB");
  ERASE("SpielerImEuropa");
  ERASE("SpielerImWelt");
  g.SpielerImDFB = DIM([2], 0, "SpielerImDFB");
  g.SpielerImEuropa = DIM([2], 0, "SpielerImEuropa");
  g.SpielerImWelt = DIM([2], 0, "SpielerImWelt");
  await SCHRIFT(0, 400, 0, 16, 0, 1);
  COLOR(0);
  return;
}
async function NEUES_SPIEL() {
  let L4 = 0;
  let pc = 0;
  for (;;) switch (pc) {
  case 0:
    await P10_7604();
    g.Spielerzahl = (await ALERT(2, "   Ein neues Spiel mit| |    1 oder 2 Spielern ?", 0, "Ein|Zwei"));
    await P10_7604();
    await PAUSE(2);
    g.Spielstufe = (await ALERT(2, "  Profi   Amateur |  oder die Trainingsstufe ", 0, "Profi|Amateur|Training"));
    if (g.Spielerzahl !== 1) { pc = 0x122A; continue; }
    g.Variante = (await ALERT(2, "   Suchen Sie sich eine Variante heraus!  |  |   Rekordmeister werden | |    oder die Nationalspieler zu 9ern ausbilden?| |", 0, " Rekordmeister|  Nationalspieler|  Realistisch"));
    pc = 0x1238; continue;
  case 0x122A:
    if (g.Spielerzahl !== 2) { pc = 0x1238; continue; }
    g.Variante = (await ALERT(2, "   Welche Variante spielt ihr beide ?", 0, " Klassisch|  Realistisch")) === 2 ? 3 : 1;
  case 0x1238:
    SETMOUSE(320, 270);
    COLOR(g.FarbeBlau);
    L4 = g.Spielerzahl;
    g.AktSpieler = 1;
    pc = 0x143F; continue;
  case 0x1260:
    await P10_7604();
    await P1_02D8();
  case 0x126A:
    await SCHRIFT(0, 700, 0, 48, 0, 1);
    PRINT_AT(9, 6);
    PRINT("", 1);
    PRINT_AT(10, 6);
    g.ManagerName$[g.AktSpieler] = await FORM_INPUT(11, g.ManagerName$[g.AktSpieler]);
    if ((LEN(g.ManagerName$[g.AktSpieler]) < 12) && (LEN(g.ManagerName$[g.AktSpieler]) >= 1)) { pc = 0x1302; continue; }
    pc = 0x126A; continue;
  case 0x1302:
    g.ManagerName$[g.AktSpieler] = g.ManagerName$[g.AktSpieler] + SPACE$(TRUNC(11 - LEN(g.ManagerName$[g.AktSpieler])));
    await P1_25D2();
    if (g.Spielstufe !== 1) { pc = 0x138A; continue; }
    g.Kapital[g.AktSpieler] = 60000000;
    pc = 0x13B2; continue;
  case 0x138A:
    if (g.Spielstufe >= 4) { pc = 0x13B2; continue; }
    g.Kapital[g.AktSpieler] = 100000000;
  case 0x13B2:
    g.LigaVon[g.AktSpieler] = 2;
    g.Saison[g.AktSpieler] = 1;
    g.DFBTag = 0;
    g.EuropaTag = 0;
    g.WeltTag = 0;
    g.v13a0 = 1;
    pc = 0x1420; continue;
  case 0x13F8:
    g.A1c20$[g.AktSpieler][g.v13a0] = MKL$(538976288);
    g.v13a0 = g.v13a0 + 1;
  case 0x1420:
    if (g.v13a0 <= 6) { pc = 0x13F8; continue; }
    g.AktSpieler = g.AktSpieler + 1;
  case 0x143F:
    if (g.AktSpieler <= g.Spielerzahl) { pc = 0x1260; continue; }
    g.TorhueterT$[g.v138c][1][11] = CHR$(75);
    g.TorhueterT$[g.v138c][2][11] = CHR$(75);
    g.VerteidigerT$[g.v138c][1][14] = CHR$(75);
    g.VerteidigerT$[g.v138c][2][14] = CHR$(75);
    g.VerteidigerT$[g.v138c][3][14] = CHR$(75);
    g.VerteidigerT$[g.v138c][4][14] = CHR$(75);
    g.VerteidigerT$[g.v138c][5][14] = CHR$(75);
    g.VerteidigerT$[g.v138c][6][14] = CHR$(75);
    g.MittelfeldT$[g.v138c][1][14] = CHR$(75);
    g.MittelfeldT$[g.v138c][2][14] = CHR$(75);
    g.MittelfeldT$[g.v138c][3][14] = CHR$(75);
    g.MittelfeldT$[g.v138c][4][14] = CHR$(75);
    g.MittelfeldT$[g.v138c][5][14] = CHR$(75);
    g.MittelfeldT$[g.v138c][6][14] = CHR$(75);
    g.StuermerT$[g.v138c][1][14] = CHR$(75);
    g.StuermerT$[g.v138c][2][14] = CHR$(75);
    g.StuermerT$[g.v138c][3][14] = CHR$(75);
    g.StuermerT$[g.v138c][4][14] = CHR$(75);
    g.StuermerT$[g.v138c][5][14] = CHR$(75);
    g.StuermerT$[g.v138c][6][14] = CHR$(75);
    await P10_5C70();
    await STARTSTAERKEN();
    await SPIELPLAN_LESEN();
    await P3_261A();
    await P3_3A0E();
    g.AktSpieler = 1;
    await P1_0DA0();
    await P8_4D1A();
    g.Spieltag = g.Spieltag + 1;
    return;
  default: throw new Error("Sprungziel " + pc);
  }
}
async function P1_1660() {
  DEFFILL(8);
  PBOX(460, 740, 940, 787);
  await SCHRIFT(0, 700, 0, 36, 0, 1);
  TEXT(500, 748, "Auf geht's " + TRIM$(g.ManagerName$[g.AktSpieler]));
  await P10_743E();
  await PAUSE(8);
  return;
}
async function P1_16CA() {
  let L2 = 0, L4 = 0;
  let pc = 0;
  for (;;) switch (pc) {
  case 0:
    await SCHRIFT(0, 700, 0, 36, 0, 1);
    COLOR(g.FarbeDunkelrot);
    if ((g.v1616 < 7) && (g.v1374 === 1)) { pc = 0x1715; continue; }
    pc = 0x17A0; continue;
  case 0x1715:
    PBOX(663, 162, 729, 643);
    TEXT(685, 230, CHR$(87));
    TEXT(685, 290, CHR$(101));
    TEXT(685, 350, CHR$(105));
    TEXT(685, 410, CHR$(116));
    TEXT(685, 470, CHR$(101));
    TEXT(685, 530, CHR$(114));
    pc = 0x180F; continue;
  case 0x17A0:
    if (g.v1374 !== 1) { pc = 0x180F; continue; }
    PBOX(663, 162, 729, 643);
    TEXT(685, 290, CHR$(69));
    TEXT(685, 350, CHR$(110));
    TEXT(685, 410, CHR$(100));
    TEXT(685, 470, CHR$(101));
  case 0x180F:
    COLOR(0);
    await SCHRIFT(0, 700, 0, 32, 0, 1);
  case 0x1828:
    g.v1616 = g.v1616 + 1;
  case 0x182C:
    L4 = L4 + 1;
    if ((g.VereinName$[g.v1616][L4] === g.SpielerVerein$[2]) || (g.VereinName$[g.v1616][L4] === g.SpielerVerein$[1])) { pc = 0x1892; continue; }
    pc = 0x1A07; continue;
  case 0x1892:
    COLOR(g.FarbeDunkelrot);
    if (!((g.v1616 === 9) || ((((g.v1616 === 3) || (g.v1616 === 1)) || (g.v1616 === 5)) || (g.v1616 === 7)))) { pc = 0x1951; continue; }
    PRINT_AT(12, L4 + 4);
    PRINT("(", 0);
    PRINT(g.A1c90$[g.v1616][L4], 0);
    PRINT(") ", 0);
    PRINT(g.VereinName$[g.v1616][L4], 1);
    pc = 0x1B79; continue;
  case 0x1951:
    if (!((g.v1616 === 10) || ((((g.v1616 === 4) || ((g.v1616 - 1) === 1)) || (g.v1616 === 6)) || (g.v1616 === 8)))) { pc = 0x1A04; continue; }
    PRINT_AT(45, L4 + 4);
    PRINT("(", 0);
    PRINT(g.A1c90$[g.v1616][L4], 0);
    PRINT(") ", 0);
    PRINT(g.VereinName$[g.v1616][L4], 1);
  case 0x1A04:
    pc = 0x1B79; continue;
  case 0x1A07:
    COLOR(g.FarbeBlau);
    if (!((g.v1616 === 9) || ((((g.v1616 === 3) || (g.v1616 === 1)) || (g.v1616 === 5)) || (g.v1616 === 7)))) { pc = 0x1AC6; continue; }
    PRINT_AT(12, L4 + 4);
    PRINT("(", 0);
    PRINT(g.A1c90$[g.v1616][L4], 0);
    PRINT(") ", 0);
    PRINT(g.VereinName$[g.v1616][L4], 1);
    pc = 0x1B79; continue;
  case 0x1AC6:
    if (!((g.v1616 === 10) || ((((g.v1616 === 4) || ((g.v1616 - 1) === 1)) || (g.v1616 === 6)) || (g.v1616 === 8)))) { pc = 0x1B79; continue; }
    PRINT_AT(45, L4 + 4);
    PRINT("(", 0);
    PRINT(g.A1c90$[g.v1616][L4], 0);
    PRINT(") ", 0);
    PRINT(g.VereinName$[g.v1616][L4], 1);
  case 0x1B79:
    if (L4 === 16) { pc = 0x1B82; continue; }
    pc = 0x182C; continue;
  case 0x1B82:
    if (L2 === 0) { pc = 0x1B8B; continue; }
    pc = 0x182C; continue;
  case 0x1B8B:
    L4 = 0;
    L2 = 0;
    if ((g.v1616 === 10) || ((((g.v1616 === 4) || ((g.v1616 - 1) === 1)) || (g.v1616 === 6)) || (g.v1616 === 8))) { pc = 0x1BFB; continue; }
    pc = 0x1828; continue;
  case 0x1BFB:
    COLOR(0);
    return;
  default: throw new Error("Sprungziel " + pc);
  }
}
async function P1_1C04() {
  await P10_7604();
  DEFFILL(0);
  PBOX(185, 5, 1234, 100);
  PBOX(183, 136, 653, 666);
  PBOX(743, 136, 1230, 666);
  DEFFILL(8);
  PBOX(180, 10, 1230, 105);
  PBOX(179, 140, 649, 671);
  PBOX(739, 140, 1226, 671);
  return;
}
async function P1_1C7A() {
  let pc = 0;
  for (;;) switch (pc) {
  case 0:
  case 0x1C7D:
    g.v14f8 = 0;
    g.v1354 = 0;
    g.v1360 = 0;
    await P10_766E();
    if (!((g.v1498 === 1) && (g.v1354 === 2))) { pc = 0x1CC1; continue; }
    pc = 0x25C0; continue;
  case 0x1CC1:
    if (!((g.v1354 === 1) && (((((g.v1398 < 653) && (g.v1398 >= 184)) && (g.v139c >= 141)) && (g.v139c < 666)) && (g.v1616 < 3)))) { pc = 0x1D61; continue; }
    g.v1360 = 1;
    pc = 0x253C; continue;
  case 0x1D61:
    if (!((g.v1354 === 1) && (((((g.v1398 < 1210) && (g.v1398 >= 772)) && (g.v139c >= 141)) && (g.v139c < 666)) && (g.v1616 < 3)))) { pc = 0x1E01; continue; }
    g.v1360 = 2;
    pc = 0x253C; continue;
  case 0x1E01:
    if (!((g.v1354 === 1) && ((((((g.v1398 < 653) && (g.v1398 >= 184)) && (g.v139c >= 141)) && (g.v139c < 666)) && (g.v1616 < 5)) && (g.v1374 === 1)))) { pc = 0x1EB9; continue; }
    g.v1360 = 3;
    pc = 0x253C; continue;
  case 0x1EB9:
    if (!((g.v1354 === 1) && ((((((g.v1398 < 1210) && (g.v1398 >= 772)) && (g.v139c >= 141)) && (g.v139c < 666)) && (g.v1616 < 5)) && (g.v1374 === 1)))) { pc = 0x1F71; continue; }
    g.v1360 = 4;
    pc = 0x253C; continue;
  case 0x1F71:
    if (!((g.v1354 === 1) && ((((((g.v1398 < 653) && (g.v1398 >= 184)) && (g.v139c >= 141)) && (g.v139c < 666)) && (g.v1616 < 7)) && (g.v1374 === 1)))) { pc = 0x2029; continue; }
    g.v1360 = 5;
    pc = 0x253C; continue;
  case 0x2029:
    if (!((g.v1354 === 1) && ((((((g.v1398 < 1210) && (g.v1398 >= 772)) && (g.v139c >= 141)) && (g.v139c < 666)) && (g.v1616 < 7)) && (g.v1374 === 1)))) { pc = 0x20E1; continue; }
    g.v1360 = 6;
    pc = 0x253C; continue;
  case 0x20E1:
    if (!((g.v1354 === 1) && ((((((g.v1398 < 653) && (g.v1398 >= 184)) && (g.v139c >= 141)) && (g.v139c < 666)) && (g.v1616 < 9)) && (g.v1374 === 1)))) { pc = 0x2199; continue; }
    g.v1360 = 7;
    pc = 0x253C; continue;
  case 0x2199:
    if (!((g.v1354 === 1) && ((((((g.v1398 < 1210) && (g.v1398 >= 772)) && (g.v139c >= 141)) && (g.v139c < 666)) && (g.v1616 < 9)) && (g.v1374 === 1)))) { pc = 0x2251; continue; }
    g.v1360 = 8;
    pc = 0x253C; continue;
  case 0x2251:
    if (!((g.v1354 === 1) && ((((((g.v1398 < 653) && (g.v1398 >= 184)) && (g.v139c >= 141)) && (g.v139c < 666)) && (g.v1616 < 11)) && (g.v1374 === 1)))) { pc = 0x2309; continue; }
    g.v1360 = 9;
    pc = 0x253C; continue;
  case 0x2309:
    if (!((g.v1354 === 1) && ((((((g.v1398 < 1210) && (g.v1398 >= 772)) && (g.v139c >= 141)) && (g.v139c < 666)) && (g.v1616 < 11)) && (g.v1374 === 1)))) { pc = 0x23C1; continue; }
    g.v1360 = 10;
    pc = 0x253C; continue;
  case 0x23C1:
    if (!((g.v1354 === 1) && ((((((g.v1398 < 729) && (g.v1398 >= 664)) && (g.v139c >= 163)) && (g.v139c < 643)) && (g.v1374 === 1)) && (g.v1616 < 9)))) { pc = 0x2487; continue; }
    await P1_16CA();
    g.v139c = 0;
    g.v1398 = 0;
    g.v14f8 = 0;
    pc = 0x253C; continue;
  case 0x2487:
    if (!((g.v1354 === 1) && ((((((g.v1398 < 324) && (g.v1398 >= 301)) && (g.v139c >= 131)) && (g.v139c < 320)) && (g.v1374 === 1)) && (g.v1616 >= 9)))) { pc = 0x253C; continue; }
    g.v1354 = 2;
  case 0x253C:
    g.v14f8 = idiv(g.v139c - 162, 30) + 1; if (g.v14f8 > 16) g.v14f8 = 0;
    if (((g.v1360 >= 1) && (g.v14f8 >= 1)) || ((g.v1374 === 1) && (g.v1354 === 2))) { pc = 0x25C0; continue; }
    pc = 0x1C7D; continue;
  case 0x25C0:
    if (g.v1374 !== 0) { pc = 0x25D0; continue; }
    g.v1616 = 0;
  case 0x25D0:
    return;
  default: throw new Error("Sprungziel " + pc);
  }
}
async function P1_25D2() {
  let pc = 0;
  for (;;) switch (pc) {
  case 0:
    await P1_1C04();
    await P1_16CA();
    COLOR(g.FarbeDunkelrot);
    await SCHRIFT(0, 700, 0, 36, 0, 1);
    if (g.Spielstufe >= 3) { pc = 0x2620; continue; }
    TEXT(260, 20, "Deine Stadiongröße beträgt 20.000 Zuschauer");
    pc = 0x2634; continue;
  case 0x2620:
    TEXT(260, 20, "Deine Stadiongröße beträgt 40.000 Zuschauer");
  case 0x2634:
    TEXT(300, 60, TRIM$(g.ManagerName$[g.AktSpieler]) + ", wähle bitte eine Mannschaft!");
    await SCHRIFT(0, 400, 0, 16, 0, 1);
    COLOR(0);
  case 0x267B:
    g.v138c = 0;
    g.v14f8 = 0;
    g.v14fc = 0;
    g.v14fe = 0;
    await P1_1C7A();
    if (!((g.VereinName$[g.v1360][g.v14f8] === g.SpielerVerein$[2]) || (g.VereinName$[g.v1360][g.v14f8] === g.SpielerVerein$[1]))) { pc = 0x2719; continue; }
    g.v0444 = (await ALERT(3, " |    Achtung !!!| |    Die Mannschaft ist schon vergeben !", 1, MKI$(19279)));
    g.v1308 = g.v0444;
    pc = 0x2984; continue;
  case 0x2719:
    if (g.v1360 === 1) { pc = 0x2723; continue; }
    pc = 0x28AF; continue;
  case 0x2723:
    if (HI(g.v1360) === 0) { pc = 0x272D; continue; }
    pc = 0x28AF; continue;
  case 0x272D:
    g.Meldung$ = "   Du möchtest Manager werden,| |    von " + g.VereinName$[1][g.v14f8];
    g.v138c = (await ALERT(2, g.Meldung$, 1, "Ja|Nein"));
    if (g.v138c === 1) { pc = 0x277C; continue; }
    pc = 0x28A4; continue;
  case 0x277C:
    if (HI(g.v138c) === 0) { pc = 0x2786; continue; }
    pc = 0x28A4; continue;
  case 0x2786:
    if (!(g.VereinName$[2][g.AktSpieler + g.v14fc] === g.SpielerVerein$[1])) { pc = 0x27B9; continue; }
    g.v14fc = g.v14fc + 1;
    if ((g.v14fc + 1) !== 0) { pc = 0x27B9; continue; }
    g.v14fe = g.v14fe + 1;
  case 0x27B9:
    { const h = g.VereinName$[2][g.AktSpieler + g.v14fc]; g.VereinName$[2][g.AktSpieler + g.v14fc] = g.VereinName$[1][g.v14f8]; g.VereinName$[1][g.v14f8] = h; }
    { const h = g.Stadion[2][g.AktSpieler + g.v14fc]; g.Stadion[2][g.AktSpieler + g.v14fc] = g.Stadion[1][g.v14f8]; g.Stadion[1][g.v14f8] = h; }
    g.SpielerVerein$[g.AktSpieler] = g.VereinName$[2][g.AktSpieler + g.v14fc];
    if (g.Spielstufe >= 3) { pc = 0x286B; continue; }
    g.Stadion[2][g.AktSpieler + g.v14fc] = 20000;
    pc = 0x2882; continue;
  case 0x286B:
    g.Stadion[2][g.AktSpieler + g.v14fc] = 40000;
  case 0x2882:
    g.NrVon[g.AktSpieler] = g.AktSpieler + g.v14fc;
  case 0x28A4:
    g.v14fc = 0;
    g.v14fe = 0;
    pc = 0x2984; continue;
  case 0x28AF:
    if (g.v1360 === 2) { pc = 0x28B9; continue; }
    pc = 0x2984; continue;
  case 0x28B9:
    if (HI(g.v1360) === 0) { pc = 0x28C3; continue; }
    pc = 0x2984; continue;
  case 0x28C3:
    g.Meldung$ = " Du möchtest Manager werden,| |  von " + g.VereinName$[2][g.v14f8];
    g.v138c = (await ALERT(2, g.Meldung$, 1, "Ja|Nein"));
    if (g.v138c !== 1) { pc = 0x2984; continue; }
    g.SpielerVerein$[g.AktSpieler] = g.VereinName$[2][g.v14f8];
    g.NrVon[g.AktSpieler] = g.v14f8;
    if (g.Spielstufe >= 3) { pc = 0x2971; continue; }
    g.Stadion[2][g.v14f8] = 20000;
    pc = 0x2984; continue;
  case 0x2971:
    g.Stadion[2][g.v14f8] = 40000;
  case 0x2984:
    if (g.v138c === 1) { pc = 0x298E; continue; }
    pc = 0x267B; continue;
  case 0x298E:
    if (HI(g.v138c) === 0) { pc = 0x2998; continue; }
    pc = 0x267B; continue;
  case 0x2998:
    return;
  default: throw new Error("Sprungziel " + pc);
  }
}
async function P1_299A() {
  let L2 = 0;
  let pc = 0;
  for (;;) switch (pc) {
  case 0:
  case 0x299D:
    g.v1360 = g.v1360 + 1;
    if (EXIST(g.Pfad$ + CHR$(92) + g.A1ca0$[g.v1360])) { pc = 0x29D7; continue; }
    pc = 0x2BF1; continue;
  case 0x29D7:
    g.A1cb0$ = DIM([20], "", "A1cb0$");
    OPEN("I", 1, g.Pfad$ + CHR$(92) + g.A1ca0$[g.v1360]);
    KANAL(1);
    g.v1328 = RECALL(g.A1cb0$, -1);
    L2 = 16;
    g.v1618 = 1;
    pc = 0x2BD6; continue;
  case 0x2A4C:
    g.VereinName$[g.v1360][g.v1618] = g.A1cb0$[g.v1618];
    g.A1c90$[g.v1360][g.v1618] = LEFT$(g.VereinName$[g.v1360][g.v1618], 3);
    g.A1cc0$[g.v1360][g.v1618] = MID$(g.VereinName$[g.v1360][g.v1618], 4, 6);
    g.Stadion[g.v1360][g.v1618] = TRUNC(VAL(g.A1cc0$[g.v1360][g.v1618]));
    if (g.v1360 >= 3) { pc = 0x2B39; continue; }
    g.TabStadion[g.v1360][g.v1618] = g.Stadion[g.v1360][g.v1618];
  case 0x2B39:
    g.VereinName$[g.v1360][g.v1618] = MID$(g.VereinName$[g.v1360][g.v1618], 10, 20);
    g.VereinName$[g.v1360][g.v1618] = g.VereinName$[g.v1360][g.v1618] + SPACE$(TRUNC(20 - LEN(g.VereinName$[g.v1360][g.v1618])));
    if (false) { pc = 0x2BE1; continue; }
    g.v1618 = g.v1618 + 1;
  case 0x2BD6:
    if (g.v1618 > L2) { pc = 0x2BE1; continue; }
    pc = 0x2A4C; continue;
  case 0x2BE1:
    CLOSE();
    ERASE("A1cb0$");
    pc = 0x2C67; continue;
  case 0x2BF1:
    g.Meldung$ = "Achtung !!  " + g.A1ca0$[g.v1360] + "| |ist nicht vorhanden !";
    g.v0444 = (await ALERT(1, g.Meldung$, 1, " |      Überprüfen !|  "));
    g.v1308 = g.v0444;
    FREEBMP(g.v15f0);
    CLOSEW(1);
    QUIT(0);
  case 0x2C67:
    if (g.v1360 === 10) { pc = 0x2C71; continue; }
    pc = 0x299D; continue;
  case 0x2C71:
    if (HI(g.v1360) === 0) { pc = 0x2C7B; continue; }
    pc = 0x299D; continue;
  case 0x2C7B:
    return;
  default: throw new Error("Sprungziel " + pc);
  }
}
async function STARTSTAERKEN() {
  let L10 = 0, L14 = 0, L2 = 0, L4 = 0, L6 = 0, L8 = 0, La = 0, Lc = 0, Ld = 0;
  let pc = 0;
  for (;;) switch (pc) {
  case 0:
    L10 = 10;
    Ld = 1;
    pc = 0x36D7; continue;
  case 0x2C92:
    Lc = 1;
    pc = 0x36B9; continue;
  case 0x2C99:
    if ((g.VereinName$[Ld][Lc] !== g.SpielerVerein$[2]) && (g.VereinName$[Ld][Lc] !== g.SpielerVerein$[1])) { pc = 0x2CEB; continue; }
    pc = 0x361A; continue;
  case 0x2CEB:
    if (Ld === 1) { pc = 0x2CF6; continue; }
    pc = 0x2F86; continue;
  case 0x2CF6:
    if (g.Saison[1] < 10) { pc = 0x2D47; continue; }
    L8 = TRUNC(RANDOM(5, 77087) + 6);
    L4 = TRUNC(RANDOM(4, 77116) + 7);
    pc = 0x2D96; continue;
  case 0x2D47:
    if (g.Saison[1] < 7) { pc = 0x2D98; continue; }
    L8 = TRUNC(RANDOM(5, 77168) + 4);
    L4 = TRUNC(RANDOM(5, 77197) + 5);
  case 0x2D96:
    pc = 0x2DE7; continue;
  case 0x2D98:
    if (g.Saison[1] < 6) { pc = 0x2DE9; continue; }
    L8 = TRUNC(RANDOM(4, 77249) + 4);
    L4 = TRUNC(RANDOM(4, 77278) + 6);
  case 0x2DE7:
    pc = 0x2E38; continue;
  case 0x2DE9:
    if (g.Saison[1] < 5) { pc = 0x2E3A; continue; }
    L8 = TRUNC(RANDOM(4, 77330) + 4);
    L4 = TRUNC(RANDOM(4, 77359) + 5);
  case 0x2E38:
    pc = 0x2E89; continue;
  case 0x2E3A:
    if (g.Saison[1] < 3) { pc = 0x2E8B; continue; }
    L8 = TRUNC(RANDOM(4, 77411) + 4);
    L4 = TRUNC(RANDOM(4, 77440) + 4);
  case 0x2E89:
    pc = 0x2EC5; continue;
  case 0x2E8B:
    L8 = TRUNC(RANDOM(4, 77471) + 3);
    L4 = TRUNC(RANDOM(5, 77500) + 3);
  case 0x2EC5:
    if (g.Saison[1] < 8) { pc = 0x2F0C; continue; }
    if (L8 < 9) { pc = 0x2EF2; continue; }
    L8 = 9;
    L6 = 0;
  case 0x2EF2:
    if (L4 < 9) { pc = 0x2F51; continue; }
    L4 = 9;
    L2 = 0;
    pc = 0x2F83; continue;
  case 0x2F0C:
    if (g.Saison[1] < 6) { pc = 0x2F53; continue; }
    if (L8 < 8) { pc = 0x2F39; continue; }
    L8 = 8;
    L6 = 0;
  case 0x2F39:
    if (L4 < 8) { pc = 0x2F83; continue; }
    L4 = 8;
    L2 = 0;
  case 0x2F51:
    pc = 0x2F83; continue;
  case 0x2F53:
    if (L8 < 7) { pc = 0x2F6B; continue; }
    L8 = 7;
    L6 = 0;
  case 0x2F6B:
    if (L4 < 7) { pc = 0x2F83; continue; }
    L4 = 7;
    L2 = 0;
  case 0x2F83:
    pc = 0x343B; continue;
  case 0x2F86:
    if ((Ld - 1) === 1) { pc = 0x2F92; continue; }
    pc = 0x3206; continue;
  case 0x2F92:
    if (g.Saison[1] < 9) { pc = 0x2FE3; continue; }
    L8 = TRUNC(RANDOM(4, 77755) + 4);
    L4 = TRUNC(RANDOM(4, 77784) + 4);
    pc = 0x3032; continue;
  case 0x2FE3:
    if (g.Saison[1] < 6) { pc = 0x3034; continue; }
    L8 = TRUNC(RANDOM(4, 77836) + 4);
    L4 = TRUNC(RANDOM(4, 77865) + 4);
  case 0x3032:
    pc = 0x3083; continue;
  case 0x3034:
    if (g.Saison[1] < 5) { pc = 0x3085; continue; }
    L8 = TRUNC(RANDOM(3, 77917) + 4);
    L4 = TRUNC(RANDOM(3, 77946) + 4);
  case 0x3083:
    pc = 0x30D4; continue;
  case 0x3085:
    if (g.Saison[1] < 3) { pc = 0x30D6; continue; }
    L8 = TRUNC(RANDOM(4, 77998) + 2);
    L4 = TRUNC(RANDOM(4, 78027) + 3);
  case 0x30D4:
    pc = 0x3130; continue;
  case 0x30D6:
    if (g.Saison[1] < 2) { pc = 0x3132; continue; }
    L8 = TRUNC(RANDOM(5, 78093)) + 1;
    L4 = TRUNC(RANDOM(3, 78119) + 3);
  case 0x3130:
    pc = 0x3177; continue;
  case 0x3132:
    L8 = TRUNC(RANDOM(4, 78164)) + 1;
    L4 = TRUNC(RANDOM(3, 78190) + 3);
  case 0x3177:
    if (g.Saison[1] < 6) { pc = 0x31BE; continue; }
    if (L8 < 7) { pc = 0x31A4; continue; }
    L8 = 7;
    L6 = 0;
  case 0x31A4:
    if (L4 < 7) { pc = 0x3203; continue; }
    L4 = 7;
    L2 = 0;
    pc = 0x3203; continue;
  case 0x31BE:
    if (g.Saison[1] >= 6) { pc = 0x3203; continue; }
    if (L8 < 6) { pc = 0x31EB; continue; }
    L8 = 5;
    L6 = 0;
  case 0x31EB:
    if (L4 < 6) { pc = 0x3203; continue; }
    L4 = 5;
    L2 = 0;
  case 0x3203:
    pc = 0x343B; continue;
  case 0x3206:
    if (Ld === 3) { pc = 0x3213; continue; }
    pc = 0x32FD; continue;
  case 0x3213:
    if (g.Saison[1] < 6) { pc = 0x3264; continue; }
    L8 = TRUNC(RANDOM(3, 78396) + 3);
    L4 = TRUNC(RANDOM(3, 78425) + 3);
    pc = 0x32B3; continue;
  case 0x3264:
    if (g.Saison[1] < 2) { pc = 0x32B5; continue; }
    L8 = TRUNC(RANDOM(2, 78477) + 2);
    L4 = TRUNC(RANDOM(2, 78506) + 3);
  case 0x32B3:
    pc = 0x32FA; continue;
  case 0x32B5:
    L8 = TRUNC(RANDOM(3, 78551)) + 1;
    L4 = TRUNC(RANDOM(2, 78577) + 3);
  case 0x32FA:
    pc = 0x343B; continue;
  case 0x32FD:
    if (Ld === 4) { pc = 0x330A; continue; }
    pc = 0x33A3; continue;
  case 0x330A:
    if (g.Saison[1] < 6) { pc = 0x335B; continue; }
    L8 = TRUNC(RANDOM(3, 78643) + 3);
    L4 = TRUNC(RANDOM(3, 78672) + 3);
    pc = 0x33A0; continue;
  case 0x335B:
    L8 = TRUNC(RANDOM(3, 78717)) + 1;
    L4 = TRUNC(RANDOM(3, 78743) + 2);
  case 0x33A0:
    pc = 0x343B; continue;
  case 0x33A3:
    if (Ld > 4) { pc = 0x33B0; continue; }
    pc = 0x343B; continue;
  case 0x33B0:
    if (g.Saison[1] < 8) { pc = 0x3401; continue; }
    L8 = TRUNC(RANDOM(4, 78809) + 5);
    L4 = TRUNC(RANDOM(3, 78838) + 6);
    pc = 0x343B; continue;
  case 0x3401:
    L8 = TRUNC(RANDOM(3, 78869) + 5);
    L4 = TRUNC(RANDOM(3, 78898) + 5);
  case 0x343B:
    g.Abwehr[Ld][Lc] = L8;
    g.Sturm[Ld][Lc] = L4;
    RESTORE(0x3AB4);
    g.v1354 = TRUNC(RANDOM(8, 78993)) + 1;
    L14 = g.v1354;
    g.v13a0 = 1;
    pc = 0x34BF; continue;
  case 0x34A8:
    g.v164c$ = READ$();
    g.v13a0 = g.v13a0 + 1;
  case 0x34BF:
    if (g.v13a0 <= L14) { pc = 0x34A8; continue; }
    g.System$[Ld][Lc] = g.v164c$;
    if (Ld === 1) { pc = 0x34F5; continue; }
    pc = 0x36AD; continue;
  case 0x34F5:
    if (((/^VFB Stuttgart *$/i.test(g.VereinName$[Ld][Lc])) || ((g.VereinName$[Ld][Lc] === "Bayern München      ") || (g.VereinName$[Ld][Lc] === "Borussia Dortmund   ")))) { pc = 0x3567; continue; }
    pc = 0x36AD; continue;
  case 0x3567:
    if (g.Saison[1] < 9) { pc = 0x35C0; continue; }
    if (g.Abwehr[Ld][Lc] >= 7) { pc = 0x35A9; continue; }
    g.Abwehr[Ld][Lc] = 6;
  case 0x35A9:
    g.Sturm[Ld][Lc] = 8;
    pc = 0x3617; continue;
  case 0x35C0:
    if (g.Saison[1] >= 9) { pc = 0x3617; continue; }
    if (g.Abwehr[Ld][Lc] >= 7) { pc = 0x3602; continue; }
    g.Abwehr[Ld][Lc] = 6;
  case 0x3602:
    g.Sturm[Ld][Lc] = 7;
  case 0x3617:
    pc = 0x36AD; continue;
  case 0x361A:
    if (!((g.VereinName$[Ld][Lc] === g.SpielerVerein$[2]) || (g.VereinName$[Ld][Lc] === g.SpielerVerein$[1]))) { pc = 0x36AD; continue; }
    g.Abwehr[Ld][Lc] = 0;
    g.Sturm[Ld][Lc] = 0;
    g.System$[Ld][Lc] = "442";
  case 0x36AD:
    Lc = Lc + 1;
  case 0x36B9:
    if (Lc <= 16) { pc = 0x2C99; continue; }
    if (false) { pc = 0x36E2; continue; }
    Ld = Ld + 1;
  case 0x36D7:
    if (Ld > L10) { pc = 0x36E2; continue; }
    pc = 0x2C92; continue;
  case 0x36E2:
    Ld = 0;
    Lc = 0;
    La = 0;
    g.v13a0 = 0;
    g.v1354 = 0;
    return;
  default: throw new Error("Sprungziel " + pc);
  }
}
async function P1_36FE() {
  let pc = 0;
  for (;;) switch (pc) {
  case 0:
    if (EXIST(g.Pfad$ + CHR$(92) + g.A1ca0$[12])) { pc = 0x372A; continue; }
    pc = 0x38C6; continue;
  case 0x372A:
    g.A1cb0$ = DIM([150], "", "A1cb0$");
    OPEN("I", 1, g.Pfad$ + CHR$(92) + g.A1ca0$[12]);
    KANAL(1);
    g.v138c = RECALL(g.A1cb0$, -1);
    CLOSE();
    g.v138c = 0;
  case 0x3790:
    g.v138c = g.v138c + 1;
    g.A1cb0$[g.v138c] = g.A1cb0$[g.v138c] + SPACE$(TRUNC(13 - LEN(g.A1cb0$[g.v138c])));
    g.A1ce0$[g.v138c] = LEFT$(g.A1cb0$[g.v138c], 1);
    g.A17b0[g.v138c] = TRUNC(VAL(g.A1ce0$[g.v138c]));
    g.A1cf0$[g.v138c] = MID$(g.A1cb0$[g.v138c], 2, 1);
    g.A1cb0$[g.v138c] = RIGHT$(g.A1cb0$[g.v138c], 11);
    if (g.v138c === 150) { pc = 0x38BA; continue; }
    pc = 0x3790; continue;
  case 0x38BA:
    if (HI(g.v138c) === 0) { pc = 0x38C4; continue; }
    pc = 0x3790; continue;
  case 0x38C4:
    pc = 0x3924; continue;
  case 0x38C6:
    g.Meldung$ = "    Achtung !!  " + g.A1ca0$[12] + "|    ist nicht vorhanden, bitte überprüfen!";
    g.v0444 = await ALERT(1, g.Meldung$, 1, MKI$(19279));
    g.v1308 = g.v0444;
    await P10_61EC();
  case 0x3924:
    return;
  default: throw new Error("Sprungziel " + pc);
  }
}
async function P1_3926() {
  let pc = 0;
  for (;;) switch (pc) {
  case 0:
    if (EXIST(g.Pfad$ + CHR$(92) + g.A1ca0$[14])) { pc = 0x3952; continue; }
    pc = 0x39F8; continue;
  case 0x3952:
    g.A1cb0$ = DIM([120], "", "A1cb0$");
    OPEN("I", 1, g.Pfad$ + CHR$(92) + g.A1ca0$[14]);
    KANAL(1);
    g.v138c = RECALL(g.A1cb0$, -1);
    g.v138c = 1;
    pc = 0x39DC; continue;
  case 0x39B1:
    g.A1d00$[g.v138c] = g.A1cb0$[g.v138c];
    g.v138c = g.v138c + 1;
  case 0x39DC:
    if (g.v138c <= 120) { pc = 0x39B1; continue; }
    ERASE("A1cb0$");
    pc = 0x3A67; continue;
  case 0x39F8:
    g.Meldung$ = "    Achtung !!  " + g.A1ca0$[14] + "|    ist nicht vorhanden, bitte überprüfen!";
    g.v0444 = await ALERT(1, g.Meldung$, 1, MKI$(19279));
    g.v1308 = g.v0444;
    FREEBMP(g.v15f0);
    CLOSEW(1);
    QUIT(0);
  case 0x3A67:
    CLOSE();
    return;
  default: throw new Error("Sprungziel " + pc);
  }
}
async function SPIELPLAN_LESEN() {
  let pc = 0;
  for (;;) switch (pc) {
  case 0:
    RESTORE(0x4358);
    g.v138c = 1;
    pc = 0x3A9D; continue;
  case 0x3A7D:
    g.Spielplan$[g.v138c] = READ$();
    g.v138c = g.v138c + 1;
  case 0x3A9D:
    if (g.v138c <= 480) { pc = 0x3A7D; continue; }
    return;
  default: throw new Error("Sprungziel " + pc);
  }
}
async function M_Trainingslager() {
  let L4 = 0;
  let pc = 0;
  for (;;) switch (pc) {
  case 0:
    SETMOUSE(690, 465);
    if (g.Spieltag >= 4) { pc = 0x002F; continue; }
    g.v1634$ = "Ins Trainingslager geht's erst ab dem 4. Spieltag.";
    await P10_7142();
    pc = 0x0086; continue;
  case 0x002F:
    if (g.A17c0[g.AktSpieler] < 2) { pc = 0x005C; continue; }
    g.v1634$ = "In jeder Saison sind nur 2 Trainingslager möglich.";
    await P10_7142();
    pc = 0x0086; continue;
  case 0x005C:
    if (g.A17d0[g.AktSpieler] !== 1) { pc = 0x0089; continue; }
    g.v1634$ = "Je Woche ist nur 1 Trainingslager möglich.";
    await P10_7142();
  case 0x0086:
    pc = 0x11A3; continue;
  case 0x0089:
    g.v138c = 1;
    pc = 0x00B6; continue;
  case 0x008F:
    g.v13a4 = g.v13a4 + g.Torhueter[g.AktSpieler][g.v138c][1];
    g.v138c = g.v138c + 1;
  case 0x00B6:
    if (g.v138c <= 2) { pc = 0x008F; continue; }
    g.v138c = 1;
    pc = 0x0129; continue;
  case 0x00CE:
    g.v13a4 = g.v13a4 + g.Verteidiger[g.AktSpieler][g.v138c][1];
    g.v13a4 = g.v13a4 + g.Mittelfeld[g.AktSpieler][g.v138c][1];
    g.v13a4 = g.v13a4 + g.Stuermer[g.AktSpieler][g.v138c][1];
    g.v138c = g.v138c + 1;
  case 0x0129:
    if (g.v138c <= 6) { pc = 0x00CE; continue; }
    g.v14d8 = g.v13a4 * 20000;
    g.Meldung$ = STR$(g.v14d8);
    if (g.Kapital[g.AktSpieler] >= g.v14d8) { pc = 0x01D4; continue; }
    g.v0444 = (await ALERT(3, "    Das Kapital reicht nicht aus.| |" + g.Meldung$ + " Euro Kosten für das Trainingslager !", 1, MKL$(1953720653)));
    g.v1308 = g.v0444;
    pc = 0x11A3; continue;
  case 0x01D4:
    g.v164c$ = g.Meldung$;
    await P8_4AE4(g.v14d8);
    g.Meldung$ = "   " + g.v164c$;
    g.Wahl = (await ALERT(2, g.Meldung$ + "  Euro Kosten für das Trainingslager.| |        Möchten Sie ins Trainingslager gehen?", 1, "Ja|Zurück"));
    if (g.Wahl === 1) { pc = 0x023B; continue; }
    pc = 0x11A3; continue;
  case 0x023B:
    DEFFILL(8);
    g.A17d0[g.AktSpieler] = 1;
    g.A17c0[g.AktSpieler] = g.A17c0[g.AktSpieler] + 1;
    g.Kapital[g.AktSpieler] = g.Kapital[g.AktSpieler] - g.v14d8;
    g.AusgabenSumme[g.AktSpieler] = g.AusgabenSumme[g.AktSpieler] + g.v14d8;
    await M_Aufstellung_Verkauf_Vertrag();
    await P10_766E();
    g.v1500 = 1;
    await SCHRIFT(0, 700, 0, 32, 0, 1);
    COLOR(g.FarbeDunkelrot);
    TEXT(230, 7, "    Los geht's      ");
    await P10_7452();
    await SCHRIFT(0, 700, 0, 20, 0, 1);
    COLOR(0);
  case 0x030E:
    g.v1478 = g.v1478 + 1;
    L4 = g.A1830[g.AktSpieler];
    g.v138c = 1;
    pc = 0x0424; continue;
  case 0x0337:
    g.Meldung$ = "keine Verbesserung ";
    if (g.v1478 !== 1) { pc = 0x037A; continue; }
    TEXT(480, (g.v138c * 18) + 46, "Ball         " + g.Meldung$);
    pc = 0x03E8; continue;
  case 0x037A:
    if (g.v1478 !== 2) { pc = 0x03B2; continue; }
    TEXT(480, (g.v138c * 18) + 46, "Kondition    " + g.Meldung$);
    pc = 0x03E8; continue;
  case 0x03B2:
    if (g.v1478 !== 3) { pc = 0x03E8; continue; }
    TEXT(480, (g.v138c * 18) + 46, "Schießen     " + g.Meldung$);
  case 0x03E8:
    TEXT(400, (g.v138c * 18) + 46, MKI$(8239) + STR$(g.v13c4));
    g.v138c = g.v138c + 1;
  case 0x0424:
    if (g.v138c <= L4) { pc = 0x0337; continue; }
    L4 = g.A1840[g.AktSpieler];
    g.v138c = 1;
    pc = 0x0870; continue;
  case 0x045E:
    g.Zufall = TRUNC(RANDOM(35, 197760)) + 1;
    if (g.Zufall === 1) { pc = 0x0491; continue; }
    pc = 0x059F; continue;
  case 0x0491:
    if (HI(g.Zufall) === 0) { pc = 0x049B; continue; }
    pc = 0x059F; continue;
  case 0x049B:
    g.Verteidiger[g.AktSpieler][g.v138c][12] = g.Verteidiger[g.AktSpieler][g.v138c][12] - 10;
    if (g.Spielstufe >= 3) { pc = 0x04EE; continue; }
    g.Verteidiger[g.AktSpieler][g.v138c][13] = g.Verteidiger[g.AktSpieler][g.v138c][13] - 10;
  case 0x04EE:
    g.Meldung$ = "schwere Verletzung  ";
    g.Verteidiger[g.AktSpieler][g.v138c][6] = g.Verteidiger[g.AktSpieler][g.v138c][6] + 1;
    g.Verteidiger[g.AktSpieler][g.v138c][7] = 1;
    if (g.Verteidiger[g.AktSpieler][g.v138c][2] !== 1) { pc = 0x059D; continue; }
    g.Verteidiger[g.AktSpieler][g.v138c][2] = 0;
    g.AnzahlAufgestellt[g.AktSpieler] = g.AnzahlAufgestellt[g.AktSpieler] - 1;
    g.AbwehrSumme[g.AktSpieler] = g.AbwehrSumme[g.AktSpieler] - g.Verteidiger[g.AktSpieler][g.v138c][1];
  case 0x059D:
    pc = 0x060C; continue;
  case 0x059F:
    if (g.Zufall >= 5) { pc = 0x060E; continue; }
    g.Verteidiger[g.AktSpieler][g.v138c][12] = g.Verteidiger[g.AktSpieler][g.v138c][12] - 5;
    if (g.Spielstufe >= 3) { pc = 0x0601; continue; }
    g.Verteidiger[g.AktSpieler][g.v138c][13] = g.Verteidiger[g.AktSpieler][g.v138c][13] - 5;
  case 0x0601:
    g.Meldung$ = "leichte Verletzung   ";
  case 0x060C:
    pc = 0x0659; continue;
  case 0x060E:
    if (g.Zufall >= 10) { pc = 0x065B; continue; }
    g.Meldung$ = "keine Verbesserung  ";
    if (g.Spielstufe >= 3) { pc = 0x0659; continue; }
    g.Verteidiger[g.AktSpieler][g.v138c][13] = g.Verteidiger[g.AktSpieler][g.v138c][13] + 5;
  case 0x0659:
    pc = 0x06C8; continue;
  case 0x065B:
    if (g.Zufall >= 24) { pc = 0x06CA; continue; }
    g.Verteidiger[g.AktSpieler][g.v138c][12] = g.Verteidiger[g.AktSpieler][g.v138c][12] + 5;
    if (g.Spielstufe >= 3) { pc = 0x06BD; continue; }
    g.Verteidiger[g.AktSpieler][g.v138c][13] = g.Verteidiger[g.AktSpieler][g.v138c][13] + 10;
  case 0x06BD:
    g.Meldung$ = "gute Einstellung   ";
  case 0x06C8:
    pc = 0x0737; continue;
  case 0x06CA:
    if (g.Zufall >= 36) { pc = 0x0737; continue; }
    g.Verteidiger[g.AktSpieler][g.v138c][12] = g.Verteidiger[g.AktSpieler][g.v138c][12] + 10;
    if (g.Spielstufe >= 3) { pc = 0x072C; continue; }
    g.Verteidiger[g.AktSpieler][g.v138c][13] = g.Verteidiger[g.AktSpieler][g.v138c][13] + 15;
  case 0x072C:
    g.Meldung$ = "starke Einstellung";
  case 0x0737:
    if (g.Verteidiger[g.AktSpieler][g.v138c][13] < 101) { pc = 0x0767; continue; }
    g.Verteidiger[g.AktSpieler][g.v138c][13] = 100;
  case 0x0767:
    if (g.v1478 !== 1) { pc = 0x079F; continue; }
    TEXT(480, (g.v138c * 18) + 90, "Ball         " + g.Meldung$);
    pc = 0x080D; continue;
  case 0x079F:
    if (g.v1478 !== 2) { pc = 0x07D7; continue; }
    TEXT(480, (g.v138c * 18) + 90, "Kondition    " + g.Meldung$);
    pc = 0x080D; continue;
  case 0x07D7:
    if (g.v1478 !== 3) { pc = 0x080D; continue; }
    TEXT(480, (g.v138c * 18) + 90, "Schießen     " + g.Meldung$);
  case 0x080D:
    TEXT(400, (g.v138c * 18) + 90, SPACE$(6));
    TEXT(400, (g.v138c * 18) + 90, MKI$(8239) + STR$(g.Verteidiger[g.AktSpieler][g.v138c][12]));
    g.v138c = g.v138c + 1;
  case 0x0870:
    if (g.v138c <= L4) { pc = 0x045E; continue; }
    L4 = g.A1870[g.AktSpieler];
    g.v138c = 1;
    pc = 0x0CBC; continue;
  case 0x08AA:
    g.Zufall = TRUNC(RANDOM(35, 198860)) + 1;
    if (g.Zufall === 1) { pc = 0x08DD; continue; }
    pc = 0x09EB; continue;
  case 0x08DD:
    if (HI(g.Zufall) === 0) { pc = 0x08E7; continue; }
    pc = 0x09EB; continue;
  case 0x08E7:
    g.Mittelfeld[g.AktSpieler][g.v138c][12] = g.Mittelfeld[g.AktSpieler][g.v138c][12] - 10;
    if (g.Spielstufe >= 3) { pc = 0x093A; continue; }
    g.Mittelfeld[g.AktSpieler][g.v138c][13] = g.Mittelfeld[g.AktSpieler][g.v138c][13] - 10;
  case 0x093A:
    g.Meldung$ = "schwere Verletzung  ";
    g.Mittelfeld[g.AktSpieler][g.v138c][6] = g.Mittelfeld[g.AktSpieler][g.v138c][6] + 1;
    g.Mittelfeld[g.AktSpieler][g.v138c][7] = 1;
    if (g.Mittelfeld[g.AktSpieler][g.v138c][2] !== 1) { pc = 0x09E9; continue; }
    g.Mittelfeld[g.AktSpieler][g.v138c][2] = 0;
    g.AnzahlAufgestellt[g.AktSpieler] = g.AnzahlAufgestellt[g.AktSpieler] - 1;
    g.AbwehrSumme[g.AktSpieler] = g.AbwehrSumme[g.AktSpieler] - g.Mittelfeld[g.AktSpieler][g.v138c][1];
  case 0x09E9:
    pc = 0x0A58; continue;
  case 0x09EB:
    if (g.Zufall >= 4) { pc = 0x0A5A; continue; }
    g.Mittelfeld[g.AktSpieler][g.v138c][12] = g.Mittelfeld[g.AktSpieler][g.v138c][12] - 5;
    if (g.Spielstufe >= 3) { pc = 0x0A4D; continue; }
    g.Mittelfeld[g.AktSpieler][g.v138c][13] = g.Mittelfeld[g.AktSpieler][g.v138c][13] - 5;
  case 0x0A4D:
    g.Meldung$ = "leichte Verletzung   ";
  case 0x0A58:
    pc = 0x0AA5; continue;
  case 0x0A5A:
    if (g.Zufall >= 7) { pc = 0x0AA7; continue; }
    g.Meldung$ = "keine Verbesserung  ";
    if (g.Spielstufe >= 3) { pc = 0x0AA5; continue; }
    g.Mittelfeld[g.AktSpieler][g.v138c][13] = g.Mittelfeld[g.AktSpieler][g.v138c][13] + 5;
  case 0x0AA5:
    pc = 0x0B14; continue;
  case 0x0AA7:
    if (g.Zufall >= 24) { pc = 0x0B16; continue; }
    g.Mittelfeld[g.AktSpieler][g.v138c][12] = g.Mittelfeld[g.AktSpieler][g.v138c][12] + 5;
    if (g.Spielstufe >= 3) { pc = 0x0B09; continue; }
    g.Mittelfeld[g.AktSpieler][g.v138c][13] = g.Mittelfeld[g.AktSpieler][g.v138c][13] + 10;
  case 0x0B09:
    g.Meldung$ = "gute Einstellung   ";
  case 0x0B14:
    pc = 0x0B83; continue;
  case 0x0B16:
    if (g.Zufall >= 36) { pc = 0x0B83; continue; }
    g.Mittelfeld[g.AktSpieler][g.v138c][12] = g.Mittelfeld[g.AktSpieler][g.v138c][12] + 10;
    if (g.Spielstufe >= 3) { pc = 0x0B78; continue; }
    g.Mittelfeld[g.AktSpieler][g.v138c][13] = g.Mittelfeld[g.AktSpieler][g.v138c][13] + 15;
  case 0x0B78:
    g.Meldung$ = "starke Einstellung";
  case 0x0B83:
    if (g.Mittelfeld[g.AktSpieler][g.v138c][13] < 101) { pc = 0x0BB3; continue; }
    g.Mittelfeld[g.AktSpieler][g.v138c][13] = 100;
  case 0x0BB3:
    if (g.v1478 !== 1) { pc = 0x0BEB; continue; }
    TEXT(480, (g.v138c * 18) + 209, "Ball         " + g.Meldung$);
    pc = 0x0C59; continue;
  case 0x0BEB:
    if (g.v1478 !== 2) { pc = 0x0C23; continue; }
    TEXT(480, (g.v138c * 18) + 209, "Kondition    " + g.Meldung$);
    pc = 0x0C59; continue;
  case 0x0C23:
    if (g.v1478 !== 3) { pc = 0x0C59; continue; }
    TEXT(480, (g.v138c * 18) + 209, "Schießen     " + g.Meldung$);
  case 0x0C59:
    TEXT(400, (g.v138c * 18) + 209, SPACE$(6));
    TEXT(400, (g.v138c * 18) + 209, MKI$(8239) + STR$(g.Mittelfeld[g.AktSpieler][g.v138c][12]));
    g.v138c = g.v138c + 1;
  case 0x0CBC:
    if (g.v138c <= L4) { pc = 0x08AA; continue; }
    L4 = g.A1880[g.AktSpieler];
    g.v138c = 1;
    pc = 0x1108; continue;
  case 0x0CF6:
    g.Zufall = TRUNC(RANDOM(35, 199960)) + 1;
    if (g.Zufall === 1) { pc = 0x0D29; continue; }
    pc = 0x0E37; continue;
  case 0x0D29:
    if (HI(g.Zufall) === 0) { pc = 0x0D33; continue; }
    pc = 0x0E37; continue;
  case 0x0D33:
    g.Meldung$ = "schwere Verletzung ";
    g.Stuermer[g.AktSpieler][g.v138c][12] = g.Stuermer[g.AktSpieler][g.v138c][12] - 10;
    if (g.Spielstufe >= 3) { pc = 0x0D91; continue; }
    g.Stuermer[g.AktSpieler][g.v138c][13] = g.Stuermer[g.AktSpieler][g.v138c][13] - 10;
  case 0x0D91:
    g.Stuermer[g.AktSpieler][g.v138c][6] = g.Stuermer[g.AktSpieler][g.v138c][6] + 1;
    g.Stuermer[g.AktSpieler][g.v138c][7] = 1;
    if (g.Stuermer[g.AktSpieler][g.v138c][2] !== 1) { pc = 0x0E35; continue; }
    g.Stuermer[g.AktSpieler][g.v138c][2] = 0;
    g.AnzahlAufgestellt[g.AktSpieler] = g.AnzahlAufgestellt[g.AktSpieler] - 1;
    g.SturmSumme[g.AktSpieler] = g.SturmSumme[g.AktSpieler] - g.Stuermer[g.AktSpieler][g.v138c][1];
  case 0x0E35:
    pc = 0x0EA4; continue;
  case 0x0E37:
    if (g.Zufall >= 4) { pc = 0x0EA6; continue; }
    g.Stuermer[g.AktSpieler][g.v138c][12] = g.Stuermer[g.AktSpieler][g.v138c][12] - 5;
    if (g.Spielstufe >= 3) { pc = 0x0E99; continue; }
    g.Stuermer[g.AktSpieler][g.v138c][13] = g.Stuermer[g.AktSpieler][g.v138c][13] - 5;
  case 0x0E99:
    g.Meldung$ = "leichte Verletzung   ";
  case 0x0EA4:
    pc = 0x0EF1; continue;
  case 0x0EA6:
    if (g.Zufall >= 10) { pc = 0x0EF3; continue; }
    g.Meldung$ = "keine Verbesserung";
    if (g.Spielstufe >= 3) { pc = 0x0EF1; continue; }
    g.Stuermer[g.AktSpieler][g.v138c][13] = g.Stuermer[g.AktSpieler][g.v138c][13] + 5;
  case 0x0EF1:
    pc = 0x0F60; continue;
  case 0x0EF3:
    if (g.Zufall >= 24) { pc = 0x0F62; continue; }
    g.Stuermer[g.AktSpieler][g.v138c][12] = g.Stuermer[g.AktSpieler][g.v138c][12] + 5;
    if (g.Spielstufe >= 3) { pc = 0x0F55; continue; }
    g.Stuermer[g.AktSpieler][g.v138c][13] = g.Stuermer[g.AktSpieler][g.v138c][13] + 10;
  case 0x0F55:
    g.Meldung$ = "gute Einstellung    ";
  case 0x0F60:
    pc = 0x0FCF; continue;
  case 0x0F62:
    if (g.Zufall >= 36) { pc = 0x0FCF; continue; }
    g.Stuermer[g.AktSpieler][g.v138c][12] = g.Stuermer[g.AktSpieler][g.v138c][12] + 10;
    if (g.Spielstufe >= 3) { pc = 0x0FC4; continue; }
    g.Stuermer[g.AktSpieler][g.v138c][13] = g.Stuermer[g.AktSpieler][g.v138c][13] + 15;
  case 0x0FC4:
    g.Meldung$ = "starke Einstellung ";
  case 0x0FCF:
    if (g.Stuermer[g.AktSpieler][g.v138c][13] < 101) { pc = 0x0FFF; continue; }
    g.Stuermer[g.AktSpieler][g.v138c][13] = 100;
  case 0x0FFF:
    if (g.v1478 !== 1) { pc = 0x1037; continue; }
    TEXT(480, (g.v138c * 18) + 328, "Ball         " + g.Meldung$);
    pc = 0x10A5; continue;
  case 0x1037:
    if (g.v1478 !== 2) { pc = 0x106F; continue; }
    TEXT(480, (g.v138c * 18) + 328, "Kondition    " + g.Meldung$);
    pc = 0x10A5; continue;
  case 0x106F:
    if (g.v1478 !== 3) { pc = 0x10A5; continue; }
    TEXT(480, (g.v138c * 18) + 328, "Schießen     " + g.Meldung$);
  case 0x10A5:
    TEXT(400, (g.v138c * 18) + 328, SPACE$(6));
    TEXT(400, (g.v138c * 18) + 328, MKI$(8239) + STR$(g.Stuermer[g.AktSpieler][g.v138c][12]));
    g.v138c = g.v138c + 1;
  case 0x1108:
    if (g.v138c <= L4) { pc = 0x0CF6; continue; }
    await P4_35D4();
    if (g.v1478 >= 3) { pc = 0x113C; continue; }
    await P10_766E();
  case 0x113C:
    if (g.v1478 <= 2) { pc = 0x030E; continue; }
    await P10_7452();
    COLOR(g.FarbeDunkelrot);
    await SCHRIFT(0, 700, 0, 32, 0, 1);
    TEXT(230, 7, "  Training beendet   ");
    await P10_766E();
    g.v1508 = 125;
    g.v150a = 0;
    await P7_2E0E();
    await MANNSCHAFTSSTAERKE();
  case 0x11A3:
    SETMOUSE(500, 10);
    g.v1508 = 0;
    g.v150a = 0;
    g.v1500 = 0;
    return;
  default: throw new Error("Sprungziel " + pc);
  }
}
async function M_Tabelle() {
  let pc = 0;
  for (;;) switch (pc) {
  case 0:
    g.v138c = 0;
    g.v13f4 = 0;
    if (g.Spieltag >= 2) { pc = 0x11DE; continue; }
    pc = 0x1584; continue;
  case 0x11DE:
    g.v13f4 = g.Spieltag - 1;
    await P10_7604();
    DEFFILL(0);
    PBOX(125, 7, 1305, 90);
    DEFFILL(8);
    PBOX(120, 12, 1300, 95);
    PBOX(112, 110, 1310, 800);
    COLOR(g.FarbeBlau);
    await SCHRIFT(0, 700, 0, 70, 0, 1);
    TEXT(250, 17, STR$(g.v1360) + ".Bundesliga  " + STR$(g.v13f4) + ".Spieltag!");
    await SCHRIFT(0, 700, 0, 32, 0, 1);
    COLOR(0);
    TEXT(150, 150, "Platz   Verein             Punkte   Tore  Diff.  Gesamt  Zuschauer");
    TEXT(150, 180, "------------------------------------------------------------------");
  case 0x12D8:
    g.v138c = g.v138c + 1;
    if (!((g.SpielerVerein$[2] === g.TabName$[g.v1360][g.v138c]) || (g.SpielerVerein$[1] === g.TabName$[g.v1360][g.v138c]))) { pc = 0x133E; continue; }
    COLOR(g.FarbeDunkelrot);
    pc = 0x1345; continue;
  case 0x133E:
    COLOR(0);
  case 0x1345:
    PRINT_AT(9, g.v138c + 6);
    PRINT_USING(MKI$(8995), g.v138c);
    PRINT("", 1);
    PRINT_AT(12, g.v138c + 6);
    PRINT(".", 0);
    PRINT(g.TabName$[g.v1360][g.v138c], 1);
    PRINT_AT(38, g.v138c + 6);
    PRINT_USING(MKI$(8995), g.TabPunkte[g.v1360][g.v138c]);
    PRINT("", 1);
    PRINT_AT(43, g.v138c + 6);
    PRINT_USING("###", g.TabTore[g.v1360][g.v138c]);
    PRINT("", 1);
    PRINT_AT(47, g.v138c + 6);
    PRINT(":", 0);
    PRINT_USING("###", g.TabGegentore[g.v1360][g.v138c]);
    PRINT("", 1);
    PRINT_AT(52, g.v138c + 6);
    PRINT_USING("###", g.TabDiff[g.v1360][g.v138c]);
    PRINT("", 1);
    PRINT_AT(56, g.v138c + 6);
    PRINT_USING("#,###,###", g.TabZuschauerSaison[g.v1360][g.v138c]);
    PRINT("", 1);
    PRINT_AT(68, g.v138c + 6);
    PRINT_USING("###,###", g.TabZuschauerTag[g.v1360][g.v138c]);
    PRINT("", 1);
    if (g.v138c < 16) { pc = 0x12D8; continue; }
    pc = 0x15CB; continue;
  case 0x1584:
    SETMOUSE(710, 480);
    g.v0444 = (await ALERT(1, "     A C H T U N G !!!!!!! | |     Die Tabelle können Sie erst | |     nach dem 1.Spieltag sehen.", 1, MKI$(19279)));
    g.v1308 = g.v0444;
    SETMOUSE(500, 70);
  case 0x15CB:
    g.v138c = 0;
    g.v13f4 = 0;
    return;
  default: throw new Error("Sprungziel " + pc);
  }
}
async function TABELLE_SORTIEREN() {
  let pc = 0;
  for (;;) switch (pc) {
  case 0:
    g.v1360 = 1;
    pc = 0x1B7C; continue;
  case 0x15E4:
    g.v138c = 1;
    pc = 0x1930; continue;
  case 0x15EB:
    g.v168c$ = g.VereinName$[g.v1360][g.v138c];
    g.v1664$ = STR$(g.Punkte[g.v1360][g.v138c]);
    if (VAL(g.v1664$) >= 10) { pc = 0x164B; continue; }
    g.v1664$ = CHR$(48) + g.v1664$;
  case 0x164B:
    g.v1668$ = STR$(g.ToreSaison[g.v1360][g.v138c]);
    if (VAL(g.v1668$) >= 10) { pc = 0x169A; continue; }
    g.v1668$ = MKI$(12336) + g.v1668$;
    pc = 0x16E9; continue;
  case 0x169A:
    if (!((VAL(g.v1668$) > 9) && (VAL(g.v1668$) < 100))) { pc = 0x16E9; continue; }
    g.v1668$ = CHR$(48) + g.v1668$;
  case 0x16E9:
    g.v166c$ = STR$(g.GegentoreSaison[g.v1360][g.v138c]);
    if (VAL(g.v166c$) >= 10) { pc = 0x1738; continue; }
    g.v166c$ = MKI$(12336) + g.v166c$;
    pc = 0x1787; continue;
  case 0x1738:
    if (!((VAL(g.v166c$) > 9) && (VAL(g.v166c$) < 100))) { pc = 0x1787; continue; }
    g.v166c$ = CHR$(48) + g.v166c$;
  case 0x1787:
    g.v1428 = g.ToreSaison[g.v1360][g.v138c] - g.GegentoreSaison[g.v1360][g.v138c];
    g.v1428 = g.v1428 + 500;
    g.v1688$ = STR$(g.v1428);
    g.v1670$ = STR$(g.ZuschauerTag[g.v1360][g.v138c]);
    g.v1670$ = g.v1670$ + SPACE$(TRUNC(6 - LEN(g.v1670$)));
    g.v1674$ = STR$(g.ZuschauerSaison[g.v1360][g.v138c]);
    g.v1674$ = g.v1674$ + SPACE$(TRUNC(7 - LEN(g.v1674$)));
    g.v1690$ = STR$(g.Stadion[g.v1360][g.v138c]);
    g.v1690$ = g.v1690$ + SPACE$(TRUNC(6 - LEN(g.v1690$)));
    g.TabSortText$[g.v138c] = g.v168c$ + g.v1664$ + g.v1688$ + g.v1668$ + g.v166c$ + g.v1674$ + g.v1690$ + g.v1670$;
    g.v138c = g.v138c + 1;
  case 0x1930:
    if (g.v138c <= 16) { pc = 0x15EB; continue; }
    await P14_0000(7472, 1, 0, 20, g.v138c, 0);
    g.v138c = 1;
    pc = 0x1B57; continue;
  case 0x196A:
    g.v1684$ = g.TabSortText$[g.v138c];
    g.v167c$ = STR$(g.v138c);
    g.TabName$[g.v1360][g.v138c] = LEFT$(g.v1684$, 20);
    g.TabPunkte[g.v1360][g.v138c] = TRUNC(VAL(MID$(g.v1684$, 21, 2)));
    g.TabDiff[g.v1360][g.v138c] = TRUNC(VAL(MID$(g.v1684$, 23, 3)));
    g.TabDiff[g.v1360][g.v138c] = g.TabDiff[g.v1360][g.v138c] - 500;
    g.TabTore[g.v1360][g.v138c] = TRUNC(VAL(MID$(g.v1684$, 26, 3)));
    g.TabGegentore[g.v1360][g.v138c] = TRUNC(VAL(MID$(g.v1684$, 29, 3)));
    g.TabZuschauerSaison[g.v1360][g.v138c] = TRUNC(VAL(MID$(g.v1684$, 32, 7)));
    g.TabStadion[g.v1360][g.v138c] = TRUNC(VAL(MID$(g.v1684$, 39, 6)));
    g.TabZuschauerTag[g.v1360][g.v138c] = TRUNC(VAL(RIGHT$(g.v1684$, 6)));
    g.v138c = g.v138c + 1;
  case 0x1B57:
    if (g.v138c <= 16) { pc = 0x196A; continue; }
    g.v1360 = g.v1360 + 1;
  case 0x1B7C:
    if (g.v1360 <= 4) { pc = 0x15E4; continue; }
    return;
  default: throw new Error("Sprungziel " + pc);
  }
}
async function P3_1B96() {
  let L2 = 0;
  let pc = 0;
  for (;;) switch (pc) {
  case 0:
    g.v15f6 = GET(0, 0, g.FensterBreite, g.FensterHoehe);
    if (g.v160a !== 1) { pc = 0x1BC8; continue; }
    await P10_766E();
    PBOX(120, 12, 1300, 95);
  case 0x1BC8:
    g.v150c = 0;
    g.v1510 = g.v1510 + 1;
    COLOR(g.FarbeDunkelrot);
    await SCHRIFT(0, 700, 0, 64, 0, 1);
    g.v1360 = 1;
    pc = 0x1D11; continue;
  case 0x1BFD:
    L2 = 16;
    g.v1618 = 1;
    pc = 0x1CB4; continue;
  case 0x1C06:
    if (g.DFBDabei[g.v1360][g.v1618] === 1) { pc = 0x1C1D; continue; }
    pc = 0x1CAD; continue;
  case 0x1C1D:
    if (HI(g.DFBDabei[g.v1360][g.v1618]) === 0) { pc = 0x1C24; continue; }
    pc = 0x1CAD; continue;
  case 0x1C24:
    g.v150c = g.v150c + 1;
    g.v165c$ = STR$(g.v1360);
    g.v1658$ = STR$(g.v1618);
    g.v1658$ = SPACE$(TRUNC(2 - LEN(g.v1658$))) + g.v1658$;
    g.DFBPaarung$[g.v150c] = g.v165c$ + g.v1658$;
  case 0x1CAD:
    if (false) { pc = 0x1CBF; continue; }
    g.v1618 = g.v1618 + 1;
  case 0x1CB4:
    if (g.v1618 > L2) { pc = 0x1CBF; continue; }
    pc = 0x1C06; continue;
  case 0x1CBF:
    if (g.v160a !== 1) { pc = 0x1D04; continue; }
    g.v13c8 = TRUNC(RANDOM(14, 203991));
    COLOR(g.v13c8);
    TEXT(320, 25, "DFB - Pokal Auslosung");
    await PAUSE(2);
  case 0x1D04:
    g.v1360 = g.v1360 + 1;
  case 0x1D11:
    if (g.v1360 <= 4) { pc = 0x1BFD; continue; }
  case 0x1D29:
    g.v13a0 = g.v13a0 + 1;
    g.v13c8 = TRUNC(RANDOM(g.v150c, 204117)) + 1;
    g.v13cc = TRUNC(RANDOM(g.v150c, 204158)) + 1;
    { const h = g.DFBPaarung$[g.v13cc]; g.DFBPaarung$[g.v13cc] = g.DFBPaarung$[g.v13c8]; g.DFBPaarung$[g.v13c8] = h; }
    if (g.v13a0 === 200) { pc = 0x1DAF; continue; }
    pc = 0x1D29; continue;
  case 0x1DAF:
    if (HI(g.v13a0) === 0) { pc = 0x1DB9; continue; }
    pc = 0x1D29; continue;
  case 0x1DB9:
    if (!((g.v160a === 1) && (g.Spielerzahl === 1))) { pc = 0x1DDB; continue; }
    await M_DFBPokal();
  case 0x1DDB:
    await P1_0D6C();
    return;
  default: throw new Error("Sprungziel " + pc);
  }
}
async function M_DFBPokal() {
  let pc = 0;
  for (;;) switch (pc) {
  case 0:
    SETMOUSE(720, 470);
    if (g.DFBTag !== 0) { pc = 0x1E30; continue; }
    g.v0444 = (await ALERT(1, "    Noch kein DFB - Pokal     DFB-Spieltage sind nach dem | |        4. / 9. / 14. / 19. / 24. und 27. Bundesliga - Spieltag.", 1, MKI$(19279)));
    g.v1308 = g.v0444;
    pc = 0x20F6; continue;
  case 0x1E30:
    await P3_24CA();
    g.v144c = g.v150c;
    g.v13e4 = 0;
    g.v1378 = 0;
  case 0x1E4F:
    g.v13e4 = g.v13e4 + 1;
    g.v1360 = TRUNC(VAL(LEFT$(g.DFBPaarung$[g.v13e4], 1)));
    g.HeimNr = TRUNC(VAL(RIGHT$(g.DFBPaarung$[g.v13e4], 2)));
    g.v1378 = g.v1378 + 1;
    if (!((g.SpielerVerein$[2] === g.VereinName$[g.v1360][g.HeimNr]) || (g.SpielerVerein$[1] === g.VereinName$[g.v1360][g.HeimNr]))) { pc = 0x1F2A; continue; }
    COLOR(g.FarbeDunkelrot);
    pc = 0x1F34; continue;
  case 0x1F2A:
    COLOR(g.FarbeBlau);
  case 0x1F34:
    PRINT_AT(10, g.v1378 + 3);
    PRINT("(", 0);
    PRINT(STR$(g.v1360), 0);
    PRINT(") ", 0);
    PRINT(g.VereinName$[g.v1360][g.HeimNr], 1);
    g.v13e4 = g.v13e4 + 1;
    g.v1360 = TRUNC(VAL(LEFT$(g.DFBPaarung$[g.v13e4], 1)));
    g.GastNr = TRUNC(VAL(RIGHT$(g.DFBPaarung$[g.v13e4], 2)));
    if (!((g.SpielerVerein$[2] === g.VereinName$[g.v1360][g.GastNr]) || (g.SpielerVerein$[1] === g.VereinName$[g.v1360][g.GastNr]))) { pc = 0x2041; continue; }
    COLOR(g.FarbeDunkelrot);
    pc = 0x204B; continue;
  case 0x2041:
    COLOR(g.FarbeBlau);
  case 0x204B:
    PRINT_AT(36, g.v1378 + 3);
    PRINT(":   (", 0);
    PRINT(STR$(g.v1360), 0);
    PRINT(") ", 0);
    PRINT(g.VereinName$[g.v1360][g.GastNr], 1);
    if (!((g.v150c >= 33) && (g.v13e4 === 32))) { pc = 0x20DB; continue; }
    await P10_766E();
    COLOR(0);
    PBOX(110, 109, 1315, 755);
    g.v1378 = 0;
  case 0x20DB:
    if ((g.v144c ^ g.v13e4) === 0) { pc = 0x20F1; continue; }
    pc = 0x1E4F; continue;
  case 0x20F1:
    await P10_766E();
  case 0x20F6:
    SETMOUSE(500, 70);
    return;
  default: throw new Error("Sprungziel " + pc);
  }
}
async function P3_2102() {
  let pc = 0;
  for (;;) switch (pc) {
  case 0:
    await P3_24CA();
    g.v144c = g.v150c;
    g.v13e4 = 0;
    g.v1378 = 0;
  case 0x2124:
    g.v13e4 = g.v13e4 + 1;
    g.v1360 = TRUNC(VAL(LEFT$(g.DFBPaarung$[g.v13e4], 1)));
    g.HeimNr = TRUNC(VAL(RIGHT$(g.DFBPaarung$[g.v13e4], 2)));
    g.v1378 = g.v1378 + 1;
    if (!((g.SpielerVerein$[2] === g.VereinName$[g.v1360][g.HeimNr]) || (g.SpielerVerein$[1] === g.VereinName$[g.v1360][g.HeimNr]))) { pc = 0x21FF; continue; }
    COLOR(g.FarbeDunkelrot);
    pc = 0x2242; continue;
  case 0x21FF:
    if (g.DFBDabei[g.v1360][g.HeimNr] !== 1) { pc = 0x2223; continue; }
    COLOR(g.FarbeBlau);
    pc = 0x2242; continue;
  case 0x2223:
    if (g.DFBDabei[g.v1360][g.HeimNr] !== 0) { pc = 0x2242; continue; }
    COLOR(g.FarbeMagenta);
  case 0x2242:
    PRINT_AT(8, g.v1378 + 3);
    PRINT("(", 0);
    PRINT(STR$(g.v1360), 0);
    PRINT(") ", 0);
    PRINT(g.VereinName$[g.v1360][g.HeimNr], 1);
    PRINT_AT(62, g.v1378 + 3);
    PRINT_USING(MKL$(975184675), g.ToreTag[g.v1360][g.HeimNr]);
    PRINT("", 1);
    g.v13e4 = g.v13e4 + 1;
    g.v1360 = TRUNC(VAL(LEFT$(g.DFBPaarung$[g.v13e4], 1)));
    g.GastNr = TRUNC(VAL(RIGHT$(g.DFBPaarung$[g.v13e4], 2)));
    if (!((g.SpielerVerein$[2] === g.VereinName$[g.v1360][g.GastNr]) || (g.SpielerVerein$[1] === g.VereinName$[g.v1360][g.GastNr]))) { pc = 0x239E; continue; }
    COLOR(g.FarbeDunkelrot);
    pc = 0x23CA; continue;
  case 0x239E:
    if (g.DFBDabei[g.v1360][g.GastNr] !== 1) { pc = 0x23C0; continue; }
    COLOR(g.FarbeBlau);
    pc = 0x23CA; continue;
  case 0x23C0:
    COLOR(g.FarbeMagenta);
  case 0x23CA:
    PRINT_AT(35, g.v1378 + 3);
    PRINT(": ", 0);
    PRINT("(", 0);
    PRINT(STR$(g.v1360), 0);
    PRINT(") ", 0);
    PRINT(g.VereinName$[g.v1360][g.GastNr], 1);
    PRINT_AT(66, g.v1378 + 3);
    PRINT_USING(MKI$(8995), g.ToreTag[g.v1360][g.GastNr]);
    PRINT("", 1);
    if (!((g.v150c >= 33) && (g.v13e4 === 32))) { pc = 0x24AB; continue; }
    await P10_766E();
    COLOR(0);
    PBOX(110, 109, 1315, 755);
    g.v1378 = 0;
  case 0x24AB:
    if ((g.v144c ^ g.v13e4) === 0) { pc = 0x24C1; continue; }
    pc = 0x2124; continue;
  case 0x24C1:
    COLOR(0);
    return;
  default: throw new Error("Sprungziel " + pc);
  }
}
async function P3_24CA() {
  let pc = 0;
  for (;;) switch (pc) {
  case 0:
    await P10_7604();
    DEFFILL(0);
    PBOX(115, 10, 1320, 85);
    PBOX(115, 105, 1320, 750);
    DEFFILL(8);
    PBOX(110, 14, 1315, 89);
    PBOX(110, 109, 1315, 755);
    await SCHRIFT(0, 700, 0, 64, 0, 1);
    COLOR(g.FarbeDunkelrot);
    if (g.v150c < 17) { pc = 0x256B; continue; }
    TEXT(375, 21, STR$(g.v1510) + ".Runde DFB - Pokal");
    pc = 0x25D5; continue;
  case 0x256B:
    if (g.v150c !== 16) { pc = 0x258F; continue; }
    TEXT(320, 21, "DFB-Pokal Achtel-Finale");
    pc = 0x25F9; continue;
  case 0x258F:
    if (g.v150c !== 8) { pc = 0x25B3; continue; }
    TEXT(250, 21, "DFB-Pokal    Viertel-Finale");
    pc = 0x25F9; continue;
  case 0x25B3:
    if (g.v150c !== 4) { pc = 0x25D7; continue; }
    TEXT(250, 21, "DFB - Pokal   Halb - Finale");
  case 0x25D5:
    pc = 0x25F9; continue;
  case 0x25D7:
    if (g.v150c !== 2) { pc = 0x25F9; continue; }
    TEXT(345, 21, "DFB - Pokal   Endspiel");
  case 0x25F9:
    await SCHRIFT(0, 700, 0, 36, 0, 1);
    COLOR(0);
    await PAUSE(3);
    return;
  default: throw new Error("Sprungziel " + pc);
  }
}
async function P3_261A() {
  let L8 = 0;
  let pc = 0;
  for (;;) switch (pc) {
  case 0:
    g.v138c = 1;
    pc = 0x2642; continue;
  case 0x2623:
    g.EuropaDabei[1][g.v138c] = 1;
    g.v138c = g.v138c + 1;
  case 0x2642:
    if (g.v138c <= 5) { pc = 0x2623; continue; }
    L8 = 8;
    g.v1318 = 5;
  case 0x2666:
    g.v138c = 1;
    pc = 0x269D; continue;
  case 0x266C:
    g.EuropaDabei[TRUNC(g.v1318)][g.v138c] = 1;
    g.v138c = g.v138c + 1;
  case 0x269D:
    if (g.v138c <= 16) { pc = 0x266C; continue; }
    g.v1318 = 1 + g.v1318;
    if (g.v1318 <= L8) { pc = 0x2666; continue; }
    g.v138c = 12;
    pc = 0x26EC; continue;
  case 0x26CE:
    g.EuropaDabei[8][g.v138c] = 0;
    g.v138c = g.v138c + 1;
  case 0x26EC:
    if (g.v138c <= 16) { pc = 0x26CE; continue; }
    return;
  default: throw new Error("Sprungziel " + pc);
  }
}
async function P3_2700() {
  let pc = 0;
  for (;;) switch (pc) {
  case 0:
    g.v15f6 = GET(0, 0, g.FensterBreite, g.FensterHoehe);
    g.v1518 = 0;
    if (g.v160a !== 1) { pc = 0x273A; continue; }
    await P10_766E();
    PBOX(120, 12, 1300, 95);
  case 0x273A:
    g.v151c = g.v151c + 1;
    await SCHRIFT(0, 700, 0, 64, 0, 1);
    g.v1360 = 1;
    pc = 0x287E; continue;
  case 0x275D:
    g.v138c = 1;
    pc = 0x2815; continue;
  case 0x2764:
    if (g.EuropaDabei[g.v1360][g.v138c] === 1) { pc = 0x2776; continue; }
    pc = 0x2808; continue;
  case 0x2776:
    if (HI(g.EuropaDabei[g.v1360][g.v138c]) === 0) { pc = 0x277D; continue; }
    pc = 0x2808; continue;
  case 0x277D:
    g.v1518 = g.v1518 + 1;
    g.v165c$ = STR$(g.v1360);
    g.v1658$ = STR$(g.v138c);
    g.v1658$ = SPACE$(TRUNC(2 - LEN(g.v1658$))) + g.v1658$;
    g.EuropaPaarung$[g.v1518] = g.v165c$ + g.v1658$;
  case 0x2808:
    g.v138c = g.v138c + 1;
  case 0x2815:
    if (g.v138c <= 16) { pc = 0x2764; continue; }
    if (g.v160a !== 1) { pc = 0x2871; continue; }
    g.v13c8 = TRUNC(RANDOM(14, 206916));
    COLOR(g.v13c8);
    TEXT(320, 25, "Europa - Pokal Auslosung");
    await PAUSE(2);
  case 0x2871:
    g.v1360 = g.v1360 + 1;
  case 0x287E:
    if (g.v1360 <= 8) { pc = 0x275D; continue; }
    g.v13a0 = 0;
  case 0x289E:
    g.v13a0 = g.v13a0 + 1;
    g.v13c8 = TRUNC(RANDOM(g.v1518, 207050)) + 1;
    g.v13cc = TRUNC(RANDOM(g.v1518, 207091)) + 1;
    { const h = g.EuropaPaarung$[g.v13cc]; g.EuropaPaarung$[g.v13cc] = g.EuropaPaarung$[g.v13c8]; g.EuropaPaarung$[g.v13c8] = h; }
    if (g.v13a0 === 100) { pc = 0x2923; continue; }
    pc = 0x289E; continue;
  case 0x2923:
    if (HI(g.v13a0) === 0) { pc = 0x292D; continue; }
    pc = 0x289E; continue;
  case 0x292D:
    g.v13a0 = 0;
    if (!((g.v160a === 1) && (g.Spielerzahl === 1))) { pc = 0x2957; continue; }
    await M_EuropaPokal();
  case 0x2957:
    await P1_0D6C();
    return;
  default: throw new Error("Sprungziel " + pc);
  }
}
async function M_EuropaPokal() {
  let pc = 0;
  for (;;) switch (pc) {
  case 0:
    SETMOUSE(720, 470);
    if (g.EuropaTag !== 0) { pc = 0x29AC; continue; }
    g.v0444 = (await ALERT(3, "    Noch kein Europa - Pokal     Pokal-Spieltage sind nach dem|  |        5. / 10. / 15. / 20. / 25. und 28. Bundesliga - Spieltag.", 1, MKI$(19279)));
    g.v1308 = g.v0444;
    pc = 0x2C84; continue;
  case 0x29AC:
    await P3_3072();
    g.v144c = g.v1518;
    g.v13e4 = 0;
    g.v1378 = 0;
  case 0x29CB:
    g.v13e4 = g.v13e4 + 1;
    g.v1360 = TRUNC(VAL(LEFT$(g.EuropaPaarung$[g.v13e4], 1)));
    g.HeimNr = TRUNC(VAL(RIGHT$(g.EuropaPaarung$[g.v13e4], 2)));
    g.v1378 = g.v1378 + 1;
    if (!((g.SpielerVerein$[2] === g.VereinName$[g.v1360][g.HeimNr]) || (g.SpielerVerein$[1] === g.VereinName$[g.v1360][g.HeimNr]))) { pc = 0x2AA6; continue; }
    COLOR(g.FarbeDunkelrot);
    pc = 0x2AB0; continue;
  case 0x2AA6:
    COLOR(g.FarbeBlau);
  case 0x2AB0:
    PRINT_AT(10, g.v1378 + 3);
    PRINT("(", 0);
    PRINT(g.A1c90$[g.v1360][g.HeimNr], 0);
    PRINT(") ", 0);
    PRINT(g.VereinName$[g.v1360][g.HeimNr], 1);
    g.v13e4 = g.v13e4 + 1;
    g.v1360 = TRUNC(VAL(LEFT$(g.EuropaPaarung$[g.v13e4], 1)));
    g.GastNr = TRUNC(VAL(RIGHT$(g.EuropaPaarung$[g.v13e4], 2)));
    if (!((g.SpielerVerein$[2] === g.VereinName$[g.v1360][g.GastNr]) || (g.SpielerVerein$[1] === g.VereinName$[g.v1360][g.GastNr]))) { pc = 0x2BC7; continue; }
    COLOR(g.FarbeDunkelrot);
    pc = 0x2BD1; continue;
  case 0x2BC7:
    COLOR(g.FarbeBlau);
  case 0x2BD1:
    PRINT_AT(36, g.v1378 + 3);
    PRINT(":   (", 0);
    PRINT(g.A1c90$[g.v1360][g.GastNr], 0);
    PRINT(") ", 0);
    PRINT(g.VereinName$[g.v1360][g.GastNr], 1);
    if (!((g.v1518 >= 33) && (g.v13e4 === 32))) { pc = 0x2C69; continue; }
    await P10_766E();
    COLOR(0);
    PBOX(110, 109, 1315, 755);
    g.v1378 = 0;
  case 0x2C69:
    if ((g.v144c ^ g.v13e4) === 0) { pc = 0x2C7F; continue; }
    pc = 0x29CB; continue;
  case 0x2C7F:
    await P10_766E();
  case 0x2C84:
    SETMOUSE(500, 70);
    COLOR(0);
    return;
  default: throw new Error("Sprungziel " + pc);
  }
}
async function P3_2C98() {
  let pc = 0;
  for (;;) switch (pc) {
  case 0:
    await P3_3072();
    g.v144c = g.v1518;
    g.v13e4 = 0;
    g.v1378 = 0;
  case 0x2CBA:
    g.v13e4 = g.v13e4 + 1;
    g.v1360 = TRUNC(VAL(LEFT$(g.EuropaPaarung$[g.v13e4], 1)));
    g.HeimNr = TRUNC(VAL(RIGHT$(g.EuropaPaarung$[g.v13e4], 2)));
    g.v1378 = g.v1378 + 1;
    if (!((g.SpielerVerein$[2] === g.VereinName$[g.v1360][g.HeimNr]) || (g.SpielerVerein$[1] === g.VereinName$[g.v1360][g.HeimNr]))) { pc = 0x2D95; continue; }
    COLOR(g.FarbeDunkelrot);
    pc = 0x2DD8; continue;
  case 0x2D95:
    if (g.EuropaDabei[g.v1360][g.HeimNr] !== 1) { pc = 0x2DB9; continue; }
    COLOR(g.FarbeBlau);
    pc = 0x2DD8; continue;
  case 0x2DB9:
    if (g.EuropaDabei[g.v1360][g.HeimNr] !== 0) { pc = 0x2DD8; continue; }
    COLOR(g.FarbeMagenta);
  case 0x2DD8:
    PRINT_AT(8, g.v1378 + 3);
    PRINT("(", 0);
    PRINT(g.A1c90$[g.v1360][g.HeimNr], 0);
    PRINT(") ", 0);
    PRINT(g.VereinName$[g.v1360][g.HeimNr], 1);
    PRINT_AT(62, g.v1378 + 3);
    PRINT_USING(MKL$(975184675), g.ToreTag[g.v1360][g.HeimNr]);
    PRINT("", 1);
    g.v13e4 = g.v13e4 + 1;
    g.v1360 = TRUNC(VAL(LEFT$(g.EuropaPaarung$[g.v13e4], 1)));
    g.GastNr = TRUNC(VAL(RIGHT$(g.EuropaPaarung$[g.v13e4], 2)));
    if (!((g.SpielerVerein$[2] === g.VereinName$[g.v1360][g.GastNr]) || (g.SpielerVerein$[1] === g.VereinName$[g.v1360][g.GastNr]))) { pc = 0x2F3E; continue; }
    COLOR(g.FarbeDunkelrot);
    pc = 0x2F6A; continue;
  case 0x2F3E:
    if (g.EuropaDabei[g.v1360][g.GastNr] !== 1) { pc = 0x2F60; continue; }
    COLOR(g.FarbeBlau);
    pc = 0x2F6A; continue;
  case 0x2F60:
    COLOR(g.FarbeMagenta);
  case 0x2F6A:
    PRINT_AT(35, g.v1378 + 3);
    PRINT(": ", 0);
    PRINT("(", 0);
    PRINT(g.A1c90$[g.v1360][g.GastNr], 0);
    PRINT(") ", 0);
    PRINT(g.VereinName$[g.v1360][g.GastNr], 1);
    PRINT_AT(66, g.v1378 + 3);
    PRINT_USING(MKI$(8995), g.ToreTag[g.v1360][g.GastNr]);
    PRINT("", 1);
    if (!((g.v1518 >= 33) && (g.v13e4 === 32))) { pc = 0x3053; continue; }
    await P10_766E();
    COLOR(0);
    PBOX(110, 109, 1315, 755);
    g.v1378 = 0;
  case 0x3053:
    if ((g.v144c ^ g.v13e4) === 0) { pc = 0x3069; continue; }
    pc = 0x2CBA; continue;
  case 0x3069:
    COLOR(0);
    return;
  default: throw new Error("Sprungziel " + pc);
  }
}
async function P3_3072() {
  let pc = 0;
  for (;;) switch (pc) {
  case 0:
    await P10_7604();
    DEFFILL(0);
    PBOX(115, 10, 1320, 85);
    PBOX(115, 105, 1320, 750);
    DEFFILL(8);
    PBOX(110, 14, 1315, 89);
    PBOX(110, 109, 1315, 755);
    await SCHRIFT(0, 700, 0, 64, 0, 1);
    COLOR(g.FarbeDunkelrot);
    if (g.v1518 < 17) { pc = 0x3113; continue; }
    TEXT(300, 21, STR$(g.v151c) + ". Runde Europa - Pokal");
    pc = 0x317D; continue;
  case 0x3113:
    if (g.v1518 !== 16) { pc = 0x3137; continue; }
    TEXT(260, 21, "Europa-Pokal Achtel-Finale");
    pc = 0x31A1; continue;
  case 0x3137:
    if (g.v1518 !== 8) { pc = 0x315B; continue; }
    TEXT(260, 21, "Europapokal   Viertelfinale");
    pc = 0x31A1; continue;
  case 0x315B:
    if (g.v1518 !== 4) { pc = 0x317F; continue; }
    TEXT(265, 21, "Europa-Pokal   Halb-Finale");
  case 0x317D:
    pc = 0x31A1; continue;
  case 0x317F:
    if (g.v1518 !== 2) { pc = 0x31A1; continue; }
    TEXT(260, 21, "Europa - Pokal - Endspiel");
  case 0x31A1:
    await SCHRIFT(0, 700, 0, 36, 0, 1);
    COLOR(0);
    return;
  default: throw new Error("Sprungziel " + pc);
  }
}
async function M_WeltPokal() {
  let pc = 0;
  for (;;) switch (pc) {
  case 0:
    SETMOUSE(720, 470);
    if (g.WeltTag !== 0) { pc = 0x320A; continue; }
    g.v0444 = (await ALERT(3, "    Noch kein Welt - Pokal    Pokal-Spieltage sind nach dem| |        6. / 11. / 16. / 21. / 26. und 29. Bundesliga - Spieltag.", 1, MKI$(19279)));
    g.v1308 = g.v0444;
    pc = 0x34E5; continue;
  case 0x320A:
    await P3_38CC();
    g.v144c = g.v1520;
    g.v13e4 = 0;
    g.v1378 = 0;
  case 0x3229:
    g.v13e4 = g.v13e4 + 1;
    g.v1360 = TRUNC(VAL(LEFT$(g.WeltPaarung$[g.v13e4], 2)));
    g.HeimNr = TRUNC(VAL(RIGHT$(g.WeltPaarung$[g.v13e4], 2)));
    g.v1378 = g.v1378 + 1;
    if (!((g.SpielerVerein$[2] === g.VereinName$[g.v1360][g.HeimNr]) || (g.SpielerVerein$[1] === g.VereinName$[g.v1360][g.HeimNr]))) { pc = 0x3304; continue; }
    COLOR(g.FarbeDunkelrot);
    pc = 0x330E; continue;
  case 0x3304:
    COLOR(g.FarbeBlau);
  case 0x330E:
    PRINT_AT(10, g.v1378 + 3);
    PRINT("(", 0);
    PRINT(g.A1c90$[g.v1360][g.HeimNr], 0);
    PRINT(") ", 0);
    PRINT(g.VereinName$[g.v1360][g.HeimNr], 1);
    g.v13e4 = g.v13e4 + 1;
    g.v1360 = TRUNC(VAL(LEFT$(g.WeltPaarung$[g.v13e4], 2)));
    g.GastNr = TRUNC(VAL(RIGHT$(g.WeltPaarung$[g.v13e4], 2)));
    if (!((g.SpielerVerein$[2] === g.VereinName$[g.v1360][g.GastNr]) || (g.SpielerVerein$[1] === g.VereinName$[g.v1360][g.GastNr]))) { pc = 0x3425; continue; }
    COLOR(g.FarbeDunkelrot);
    pc = 0x342F; continue;
  case 0x3425:
    COLOR(g.FarbeBlau);
  case 0x342F:
    PRINT_AT(36, g.v1378 + 3);
    PRINT(":  (", 0);
    PRINT(g.A1c90$[g.v1360][g.GastNr], 0);
    PRINT(") ", 0);
    PRINT(g.VereinName$[g.v1360][g.GastNr], 1);
    if (!((g.v1520 >= 33) && (g.v13e4 === 32))) { pc = 0x34CA; continue; }
    await P10_766E();
    COLOR(0);
    PBOX(110, 109, 1315, 755);
    g.v1378 = 0;
  case 0x34CA:
    if ((g.v144c ^ g.v13e4) === 0) { pc = 0x34E0; continue; }
    pc = 0x3229; continue;
  case 0x34E0:
    await P10_766E();
  case 0x34E5:
    SETMOUSE(500, 70);
    COLOR(0);
    return;
  default: throw new Error("Sprungziel " + pc);
  }
}
async function P3_34F8() {
  let pc = 0;
  for (;;) switch (pc) {
  case 0:
    await P3_38CC();
    g.v144c = g.v1520;
    g.v13e4 = 0;
    g.v1378 = 0;
  case 0x351A:
    g.v13e4 = g.v13e4 + 1;
    g.v1360 = TRUNC(VAL(LEFT$(g.WeltPaarung$[g.v13e4], 2)));
    g.HeimNr = TRUNC(VAL(RIGHT$(g.WeltPaarung$[g.v13e4], 2)));
    g.v1378 = g.v1378 + 1;
    if (!((g.SpielerVerein$[2] === g.VereinName$[g.v1360][g.HeimNr]) || (g.SpielerVerein$[1] === g.VereinName$[g.v1360][g.HeimNr]))) { pc = 0x35F5; continue; }
    COLOR(g.FarbeDunkelrot);
    pc = 0x3638; continue;
  case 0x35F5:
    if (g.WeltDabei[g.v1360][g.HeimNr] !== 1) { pc = 0x3619; continue; }
    COLOR(g.FarbeBlau);
    pc = 0x3638; continue;
  case 0x3619:
    if (g.WeltDabei[g.v1360][g.HeimNr] !== 0) { pc = 0x3638; continue; }
    COLOR(g.FarbeMagenta);
  case 0x3638:
    PRINT_AT(8, g.v1378 + 3);
    PRINT("(", 0);
    PRINT(g.A1c90$[g.v1360][g.HeimNr], 0);
    PRINT(") ", 0);
    PRINT(g.VereinName$[g.v1360][g.HeimNr], 1);
    PRINT_AT(62, g.v1378 + 3);
    PRINT_USING(MKL$(975184675), g.ToreTag[g.v1360][g.HeimNr]);
    PRINT("", 1);
    g.v13e4 = g.v13e4 + 1;
    g.v1360 = TRUNC(VAL(LEFT$(g.WeltPaarung$[g.v13e4], 2)));
    g.GastNr = TRUNC(VAL(RIGHT$(g.WeltPaarung$[g.v13e4], 2)));
    if (!((g.SpielerVerein$[2] === g.VereinName$[g.v1360][g.GastNr]) || (g.SpielerVerein$[1] === g.VereinName$[g.v1360][g.GastNr]))) { pc = 0x379E; continue; }
    COLOR(g.FarbeDunkelrot);
    pc = 0x37CA; continue;
  case 0x379E:
    if (g.WeltDabei[g.v1360][g.GastNr] !== 1) { pc = 0x37C0; continue; }
    COLOR(g.FarbeBlau);
    pc = 0x37CA; continue;
  case 0x37C0:
    COLOR(g.FarbeMagenta);
  case 0x37CA:
    PRINT_AT(35, g.v1378 + 3);
    PRINT(": (", 0);
    PRINT(g.A1c90$[g.v1360][g.GastNr], 0);
    PRINT(") ", 0);
    PRINT(g.VereinName$[g.v1360][g.GastNr], 1);
    PRINT_AT(66, g.v1378 + 3);
    PRINT_USING(MKI$(8995), g.ToreTag[g.v1360][g.GastNr]);
    PRINT("", 1);
    if (!((g.v1520 >= 33) && (g.v13e4 === 32))) { pc = 0x38AC; continue; }
    await P10_766E();
    COLOR(0);
    PBOX(110, 109, 1315, 755);
    g.v1378 = 0;
  case 0x38AC:
    if ((g.v144c ^ g.v13e4) === 0) { pc = 0x38C2; continue; }
    pc = 0x351A; continue;
  case 0x38C2:
    COLOR(0);
    return;
  default: throw new Error("Sprungziel " + pc);
  }
}
async function P3_38CC() {
  let pc = 0;
  for (;;) switch (pc) {
  case 0:
    await P10_7604();
    PBOX(115, 10, 1320, 85);
    PBOX(115, 105, 1320, 750);
    DEFFILL(8);
    PBOX(110, 15, 1315, 90);
    PBOX(110, 109, 1315, 755);
    await SCHRIFT(0, 700, 0, 64, 0, 1);
    COLOR(g.FarbeDunkelrot);
    if (g.v1520 < 17) { pc = 0x3966; continue; }
    TEXT(370, 21, STR$(g.v1524) + ". Runde Welt - Pokal");
    pc = 0x39D0; continue;
  case 0x3966:
    if (g.v1520 !== 16) { pc = 0x398A; continue; }
    TEXT(300, 21, "Welt-Pokal Achtel-Finale");
    pc = 0x39F4; continue;
  case 0x398A:
    if (g.v1520 !== 8) { pc = 0x39AE; continue; }
    TEXT(250, 21, "Welt-Pokal   Viertel-Finale");
    pc = 0x39F4; continue;
  case 0x39AE:
    if (g.v1520 !== 4) { pc = 0x39D2; continue; }
    TEXT(300, 21, "Welt-Pokal - Halb-Finale");
  case 0x39D0:
    pc = 0x39F4; continue;
  case 0x39D2:
    if (g.v1520 !== 2) { pc = 0x39F4; continue; }
    TEXT(310, 21, "Welt - Pokal - Endspiel");
  case 0x39F4:
    await SCHRIFT(0, 700, 0, 36, 0, 1);
    COLOR(0);
    return;
  default: throw new Error("Sprungziel " + pc);
  }
}
async function P3_3A0E() {
  let L1 = 0, L4 = 0, L6 = 0, L8 = 0, La = 0;
  let pc = 0;
  for (;;) switch (pc) {
  case 0:
    L8 = 2;
    L1 = 1;
    pc = 0x3A38; continue;
  case 0x3A1D:
    g.WeltDabei[1][L1] = 1;
    if (false) { pc = 0x3A40; continue; }
    L1 = L1 + 1;
  case 0x3A38:
    if (L1 <= L8) { pc = 0x3A1D; continue; }
  case 0x3A40:
    L6 = 5;
    pc = 0x3AC1; continue;
  case 0x3A47:
    g.v13a0 = TRUNC(RANDOM(2, 211561)) + 1;
    La = 2;
    L1 = g.v13a0;
    pc = 0x3A9F; continue;
  case 0x3A7C:
    g.WeltDabei[L6][L1] = 1;
    if ((HIBYTE(L1 + La) ^ La) < 0) { pc = 0x3AB2; continue; }
    L1 = L1 + La;
  case 0x3A9F:
    if ((La & 128) < 0) { pc = 0x3AAE; continue; }
    if (L1 <= 16) { pc = 0x3A7C; continue; }
    pc = 0x3AB2; continue;
  case 0x3AAE:
    if (L1 >= 16) { pc = 0x3A7C; continue; }
  case 0x3AB2:
    L6 = L6 + 1;
  case 0x3AC1:
    if (L6 <= 8) { pc = 0x3A47; continue; }
    L8 = 16;
    L1 = 1;
    pc = 0x3AFB; continue;
  case 0x3AE0:
    g.WeltDabei[9][L1] = 1;
    if (false) { pc = 0x3B03; continue; }
    L1 = L1 + 1;
  case 0x3AFB:
    if (L1 <= L8) { pc = 0x3AE0; continue; }
  case 0x3B03:
    L8 = 14;
    L1 = 1;
    pc = 0x3B27; continue;
  case 0x3B0C:
    g.WeltDabei[10][L1] = 1;
    if (false) { pc = 0x3B2F; continue; }
    L1 = L1 + 1;
  case 0x3B27:
    if (L1 <= L8) { pc = 0x3B0C; continue; }
  case 0x3B2F:
    L1 = 0;
    L6 = 0;
    L4 = 0;
    return;
  default: throw new Error("Sprungziel " + pc);
  }
}
async function P3_3B40() {
  let pc = 0;
  for (;;) switch (pc) {
  case 0:
    g.v15f6 = GET(0, 0, g.FensterBreite, g.FensterHoehe);
    if (g.v160a !== 1) { pc = 0x3B72; continue; }
    await P10_766E();
    PBOX(120, 12, 1300, 95);
  case 0x3B72:
    g.v1520 = 0;
    g.v1360 = 0;
    g.v1524 = g.v1524 + 1;
    await SCHRIFT(0, 700, 0, 64, 0, 1);
  case 0x3B9C:
    g.v1360 = g.v1360 + 1;
    g.v138c = 0;
  case 0x3BAE:
    g.v138c = g.v138c + 1;
    if (g.WeltDabei[g.v1360][g.v138c] === 1) { pc = 0x3BD4; continue; }
    pc = 0x3CA4; continue;
  case 0x3BD4:
    if (HI(g.WeltDabei[g.v1360][g.v138c]) === 0) { pc = 0x3BDB; continue; }
    pc = 0x3CA4; continue;
  case 0x3BDB:
    g.v1520 = g.v1520 + 1;
    g.v165c$ = STR$(g.v1360);
    g.v165c$ = SPACE$(TRUNC(2 - LEN(g.v165c$))) + g.v165c$;
    g.v1658$ = STR$(g.v138c);
    g.v1658$ = SPACE$(TRUNC(2 - LEN(g.v1658$))) + g.v1658$;
    g.WeltPaarung$[g.v1520] = g.v165c$ + g.v1658$;
  case 0x3CA4:
    if (g.v138c === 16) { pc = 0x3CAE; continue; }
    pc = 0x3BAE; continue;
  case 0x3CAE:
    if (HI(g.v138c) === 0) { pc = 0x3CB8; continue; }
    pc = 0x3BAE; continue;
  case 0x3CB8:
    if (g.v160a !== 1) { pc = 0x3CFC; continue; }
    g.v13c8 = TRUNC(RANDOM(14, 212175));
    COLOR(g.v13c8);
    TEXT(320, 25, "Welt - Pokal Auslosung");
    await PAUSE(2);
  case 0x3CFC:
    if (g.v1360 === 10) { pc = 0x3D06; continue; }
    pc = 0x3B9C; continue;
  case 0x3D06:
    if (HI(g.v1360) === 0) { pc = 0x3D10; continue; }
    pc = 0x3B9C; continue;
  case 0x3D10:
    g.v13a0 = 0;
  case 0x3D18:
    g.v13a0 = g.v13a0 + 1;
    g.v13c8 = TRUNC(RANDOM(g.v1520, 212292)) + 1;
    g.v13cc = TRUNC(RANDOM(g.v1520, 212333)) + 1;
    { const h = g.WeltPaarung$[g.v13cc]; g.WeltPaarung$[g.v13cc] = g.WeltPaarung$[g.v13c8]; g.WeltPaarung$[g.v13c8] = h; }
    if (g.v13a0 === 200) { pc = 0x3D9E; continue; }
    pc = 0x3D18; continue;
  case 0x3D9E:
    if (HI(g.v13a0) === 0) { pc = 0x3DA8; continue; }
    pc = 0x3D18; continue;
  case 0x3DA8:
    g.v13a0 = 0;
    if (!((g.v160a === 1) && (g.Spielerzahl === 1))) { pc = 0x3DD2; continue; }
    await M_WeltPokal();
  case 0x3DD2:
    await P1_0D6C();
    return;
  default: throw new Error("Sprungziel " + pc);
  }
}
async function M_Vorschau() {
  let L4 = 0, L6 = 0, L8 = 0;
  let pc = 0;
  for (;;) switch (pc) {
  case 0:
    SETMOUSE(700, 480);
    if (g.Spieltag < 31) { pc = 0x3E21; continue; }
    g.v1634$ = "Das Spieljahr ist zu Ende, man kann Tabellen";
    g.v1638$ = "und sonstige Informationen abfragen.";
    await P10_7142();
    pc = 0x4414; continue;
  case 0x3E21:
    g.v1498 = 1;
    await P1_1C04();
    await P1_16CA();
    COLOR(g.FarbeDunkelrot);
    await SCHRIFT(0, 700, 0, LEN(TRIM$(g.ManagerName$[g.AktSpieler])) > 9 ? 64 : 70, 0, 1);
    TEXT(200, 25, TRIM$(g.ManagerName$[g.AktSpieler]) + ", bitte auswählen!");
    await SCHRIFT(0, 700, 0, 36, 0, 1);
    await P1_1C7A();
    if (g.v1354 < 2) { pc = 0x3EA9; continue; }
    pc = 0x4414; continue;
  case 0x3EA9:
    g.v1660$ = g.VereinName$[g.v1360][g.v14f8];
    await P10_7604();
    DEFFILL(0);
    PBOX(165, 15, 1260, 100);
    DEFFILL(8);
    PBOX(160, 20, 1255, 105);
    PBOX(160, 120, 1255, 750);
    LINIE_VON(165, 160);
    LINIE_BIS(165, 1255);
    COLOR(g.FarbeDunkelrot);
    await SCHRIFT(0, 700, 0, 70, 0, 1);
    TEXT(215, 25, "Vorschau ab dem " + STR$(g.Spieltag) + ".Spieltag.");
    await SCHRIFT(0, 700, 0, 36, 0, 1);
    g.v1478 = g.Spieltag - 1;
    COLOR(g.FarbeDunkelrot);
    if (g.v1478 >= 17) { pc = 0x3FBE; continue; }
    TEXT(238, 127, "Mannschaft              Platz  Abwehr/Sturm  Vorrunde");
    pc = 0x3FD2; continue;
  case 0x3FBE:
    TEXT(238, 127, "Mannschaft              Platz  Abwehr/Sturm Rückrunde");
  case 0x3FD2:
    COLOR(g.FarbeBlau);
  case 0x3FDC:
    g.v1478 = g.v1478 + 1;
    L4 = (g.v1478 * 16) - 16;
    g.v13ec = L4 + 16;
  case 0x4010:
    L4 = L4 + 1;
    g.v14b8 = TRUNC(VAL(g.Spielplan$[L4]));
    if (g.v1660$ === g.VereinName$[g.v1360][g.v14b8]) { pc = 0x4060; continue; }
    pc = 0x41B1; continue;
  case 0x4060:
    L4 = L4 + 1;
    g.v14b8 = TRUNC(VAL(g.Spielplan$[L4]));
    if (g.Spieltag < 2) { pc = 0x40AD; continue; }
    g.GastLiga = g.v1360;
    await P8_1FE0();
    pc = 0x40B5; continue;
  case 0x40AD:
    g.v14b0 = 0;
  case 0x40B5:
    PRINT_AT(12, L8 + 5);
    PRINT("(H)", 0);
    PRINT(g.VereinName$[g.v1360][g.v14b8], 1);
    PRINT_AT(38, L8 + 5);
    PRINT_USING(MKI$(8995), g.v14b0);
    PRINT("", 1);
    PRINT_AT(45, L8 + 5);
    PRINT_USING(MKI$(8995), g.Abwehr[g.v1360][g.v14b8]);
    PRINT("", 1);
    PRINT_AT(52, L8 + 5);
    PRINT_USING(MKI$(8995), g.Sturm[g.v1360][g.v14b8]);
    PRINT("", 1);
    g.v1619 = 1;
  case 0x41B1:
    if (g.v1619 !== 1) { pc = 0x41BC; continue; }
    pc = 0x4351; continue;
  case 0x41BC:
    g.v14b4 = g.v14b8;
    if (g.Spieltag < 2) { pc = 0x41E4; continue; }
    g.HeimLiga = g.v1360;
    await P8_1F6C();
    pc = 0x41E9; continue;
  case 0x41E4:
    g.v1628 = 0;
  case 0x41E9:
    L4 = L4 + 1;
    g.v14b8 = TRUNC(VAL(g.Spielplan$[L4]));
    if (g.v1660$ === g.VereinName$[g.v1360][g.v14b8]) { pc = 0x4239; continue; }
    pc = 0x4338; continue;
  case 0x4239:
    PRINT_AT(12, L8 + 5);
    PRINT("(A)", 0);
    PRINT(g.VereinName$[g.v1360][g.v14b4], 1);
    PRINT_AT(38, L8 + 5);
    PRINT_USING(MKI$(8995), g.v1628);
    PRINT("", 1);
    PRINT_AT(45, L8 + 5);
    PRINT_USING(MKI$(8995), g.Abwehr[g.v1360][g.v14b4]);
    PRINT("", 1);
    PRINT_AT(52, L8 + 5);
    PRINT_USING(MKI$(8995), g.Sturm[g.v1360][g.v14b4]);
    PRINT("", 1);
  case 0x4338:
    if (g.v13ec > L4) { pc = 0x4010; continue; }
  case 0x4351:
    L8 = L8 + 1;
    if ((L8 + 1) !== 0) { pc = 0x4359; continue; }
    L6 = L6 + 1;
  case 0x4359:
    g.v1619 = 0;
    g.v1354 = 0;
    if (g.v1478 !== 15) { pc = 0x43CF; continue; }
    await P10_766E();
    if (g.v1354 !== 2) { pc = 0x4387; continue; }
    pc = 0x43CF; continue;
  case 0x4387:
    COLOR(0);
    PBOX(160, 165, 1255, 750);
    COLOR(g.FarbeDunkelrot);
    L8 = 0;
    L6 = 0;
    TEXT(238, 127, "Mannschaft              Platz  Abwehr/Sturm Rückrunde");
    COLOR(g.FarbeBlau);
  case 0x43CF:
    if ((g.v1354 === 2) || (g.v1478 === 30)) { pc = 0x43FA; continue; }
    pc = 0x3FDC; continue;
  case 0x43FA:
    if (g.v1354 !== 2) { pc = 0x4408; continue; }
    pc = 0x4414; continue;
  case 0x4408:
    COLOR(0);
    await P10_766E();
  case 0x4414:
    SETMOUSE(580, 10);
    return;
  default: throw new Error("Sprungziel " + pc);
  }
}
async function M_LetzterSpieltag() {
  let pc = 0;
  for (;;) switch (pc) {
  case 0:
    if (g.Spieltag !== 1) { pc = 0x4478; continue; }
    SETMOUSE(710, 470);
    g.v0444 = (await ALERT(1, "    A C H T U N G !!!!!!! | |     Erst nach dem 1.Spieltag...", 1, MKI$(19279)));
    g.v1308 = g.v0444;
    SETMOUSE(500, 70);
    pc = 0x4525; continue;
  case 0x4478:
    if (!((g.v1530 === 1) || ((g.v152c === 1) || (g.v1528 === 1)))) { pc = 0x4506; continue; }
    SETMOUSE(710, 470);
    g.v0444 = (await ALERT(1, "   Tut mir leid, geht gerade nicht, | |        es war Pokal.", 1, MKI$(19279)));
    g.v1308 = g.v0444;
    SETMOUSE(500, 70);
    pc = 0x4525; continue;
  case 0x4506:
    if (g.Spieltag < 2) { pc = 0x4525; continue; }
    g.v1450 = 1;
    await M_NaechsterSpieltag();
    return;
  case 0x4525:
    return;
  default: throw new Error("Sprungziel " + pc);
  }
}
async function M_NaechsterSpieltag() {
  let pc = 0;
  for (;;) switch (pc) {
  case 0:
    if (g.Spieltag < 31) { pc = 0x4556; continue; }
    g.v1634$ = "Das Spieljahr ist zu Ende, man kann Tabellen";
    g.v1638$ = "und sonstige Informationen abfragen.";
    await P10_7142();
    pc = 0x48C4; continue;
  case 0x4556:
    SETMOUSE(720, 500);
    g.v1360 = (await ALERT(1, "   |       Welche Liga möchten Sie sehen ?     |  ", 5, "1.|2.|3.|4.|Zurück"));
    if (g.v1360 < 5) { pc = 0x4592; continue; }
    pc = 0x48C4; continue;
  case 0x4592:
    await P10_7604();
    DEFFILL(0);
    PBOX(165, 15, 1255, 100);
    if (g.v1450 !== 0) { pc = 0x45D0; continue; }
    PBOX(235, 220, 1135, 560);
    g.v1617 = 3;
    pc = 0x45EF; continue;
  case 0x45D0:
    if (g.v1450 !== 1) { pc = 0x45EF; continue; }
    PBOX(185, 220, 1235, 560);
  case 0x45EF:
    DEFFILL(8);
    PBOX(160, 20, 1250, 105);
    if (g.v1450 !== 0) { pc = 0x462F; continue; }
    PBOX(230, 225, 1130, 565);
    g.v13f4 = g.Spieltag;
    pc = 0x4662; continue;
  case 0x462F:
    if (g.v1450 !== 1) { pc = 0x4662; continue; }
    g.v13f4 = g.Spieltag - 1;
    PBOX(180, 225, 1230, 565);
  case 0x4662:
    COLOR(g.FarbeDunkelrot);
    await SCHRIFT(0, 700, 0, 64, 0, 1);
    TEXT(190, 31, STR$(g.v13f4) + ".Spieltag der " + STR$(g.v1360) + ".Bundesliga!");
    await SCHRIFT(0, 700, 0, 36, 0, 1);
    g.v13e4 = (g.v13f4 * 16) - 16;
    g.v13ec = g.v13e4 + 16;
    g.v138c = 0;
  case 0x4709:
    g.v13e4 = g.v13e4 + 1;
    g.v138c = g.v138c + 1;
    g.HeimNr = TRUNC(VAL(g.Spielplan$[g.v13e4]));
    if (!(g.SpielerVerein$[g.AktSpieler] === g.VereinName$[g.v1360][g.HeimNr])) { pc = 0x477A; continue; }
    COLOR(g.FarbeDunkelrot);
    pc = 0x4784; continue;
  case 0x477A:
    COLOR(g.FarbeBlau);
  case 0x4784:
    PRINT_AT(g.v1617 + 11, g.v138c + 6);
    PRINT(g.VereinName$[g.v1360][g.HeimNr], 1);
    g.v13e4 = g.v13e4 + 1;
    g.GastNr = TRUNC(VAL(g.Spielplan$[g.v13e4]));
    if (!(g.SpielerVerein$[g.AktSpieler] === g.VereinName$[g.v1360][g.GastNr])) { pc = 0x481A; continue; }
    COLOR(g.FarbeDunkelrot);
    pc = 0x4824; continue;
  case 0x481A:
    COLOR(g.FarbeBlau);
  case 0x4824:
    PRINT_AT(g.v1617 + 33, g.v138c + 6);
    PRINT(":  ", 0);
    PRINT(g.VereinName$[g.v1360][g.GastNr], 1);
    if (g.v1450 !== 1) { pc = 0x48A9; continue; }
    PRINT_AT(58, g.v138c + 6);
    PRINT(STR$(g.GegentoreTag[g.v1360][g.GastNr]), 0);
    PRINT(" : ", 0);
    PRINT(STR$(g.ToreTag[g.v1360][g.GastNr]), 1);
  case 0x48A9:
    if ((g.v13ec ^ g.v13e4) === 0) { pc = 0x48BF; continue; }
    pc = 0x4709; continue;
  case 0x48BF:
    await P10_766E();
  case 0x48C4:
    SETMOUSE(500, 70);
    return;
  default: throw new Error("Sprungziel " + pc);
  }
}
async function M_LetztesSpiel() {
  let pc = 0;
  for (;;) switch (pc) {
  case 0:
    if (g.Spieltag !== 1) { pc = 0x492B; continue; }
    SETMOUSE(710, 470);
    g.v0444 = (await ALERT(1, "    A C H T U N G !!!!!!! | |    Erst nach dem 1.Spieltag...", 1, MKI$(19279)));
    g.v1308 = g.v0444;
    SETMOUSE(500, 70);
    pc = 0x5F21; continue;
  case 0x492B:
    if (g.Spieltag >= 2) { pc = 0x493D; continue; }
    pc = 0x5F21; continue;
  case 0x493D:
    await P10_7604();
    DEFFILL(0);
    PBOX(145, 8, 1300, 155);
    PBOX(145, 250, 785, 395);
    PBOX(145, 420, 785, 745);
    PBOX(925, 190, 1300, 745);
    DEFFILL(8);
    PBOX(140, 11, 1295, 160);
    PBOX(140, 255, 780, 400);
    PBOX(140, 425, 780, 750);
    PBOX(920, 195, 1295, 750);
    LINIE_VON(85, 140);
    LINIE_BIS(85, 1300);
    COLOR(g.FarbeBlau);
    await SCHRIFT(0, 700, 0, 64, 0, 1);
    if (g.v1528 !== 1) { pc = 0x4A2C; continue; }
    TEXT(400, 15, "D F B - P o k a l !");
    pc = 0x4A88; continue;
  case 0x4A2C:
    if (g.v152c !== 1) { pc = 0x4A50; continue; }
    TEXT(290, 15, "E u r o p a - P o k a l !");
    pc = 0x4A88; continue;
  case 0x4A50:
    if (g.v1530 !== 1) { pc = 0x4A74; continue; }
    TEXT(350, 15, "W e l t - P o k a l !");
    pc = 0x4A88; continue;
  case 0x4A74:
    TEXT(470, 15, "Letztes Spiel!");
  case 0x4A88:
    await SCHRIFT(0, 700, 0, 36, 0, 1);
    if (g.v1528 === 1) { pc = 0x4AA4; continue; }
    pc = 0x4F05; continue;
  case 0x4AA4:
    if (HI(g.v1528) === 0) { pc = 0x4AAE; continue; }
    pc = 0x4F05; continue;
  case 0x4AAE:
    if (g.A19a0[g.AktSpieler] === 1) { pc = 0x4AC7; continue; }
    pc = 0x4ED3; continue;
  case 0x4AC7:
    if (HI(g.A19a0[g.AktSpieler]) === 0) { pc = 0x4ACE; continue; }
    pc = 0x4ED3; continue;
  case 0x4ACE:
    if (!(g.SpielerVerein$[g.AktSpieler] === g.A1d70$[g.AktSpieler][1])) { pc = 0x4B52; continue; }
    COLOR(g.FarbeDunkelrot);
    TEXT(200, 110, g.A1d70$[g.AktSpieler][1]);
    COLOR(g.FarbeBlau);
    TEXT(670, 110, MKI$(8250) + g.A1d70$[g.AktSpieler][2]);
    pc = 0x4BAB; continue;
  case 0x4B52:
    COLOR(g.FarbeBlau);
    TEXT(200, 110, g.A1d70$[g.AktSpieler][1]);
    COLOR(g.FarbeDunkelrot);
    TEXT(670, 110, MKI$(8250) + g.A1d70$[g.AktSpieler][2]);
  case 0x4BAB:
    COLOR(g.FarbeBlau);
    g.v1360 = 1;
    pc = 0x4EB9; continue;
  case 0x4BBC:
    g.v138c = 1;
    pc = 0x4E94; continue;
  case 0x4BC3:
    if (g.A1d70$[g.AktSpieler][1] === g.VereinName$[g.v1360][g.v138c]) { pc = 0x4BEF; continue; }
    pc = 0x4E87; continue;
  case 0x4BEF:
    TEXT(1160, 110, STR$(g.ToreTag[g.v1360][g.v138c]));
    TEXT(1200, 110, CHR$(58) + STR$(g.GegentoreTag[g.v1360][g.v138c]));
    PRINT_AT(10, 8);
    PRINT_USING("##,###,### Gesamtzuschauer", g.ZuschauerSaison[g.v1360][g.v138c]);
    PRINT("", 1);
    PRINT_AT(10, 9);
    PRINT_USING("##,###,### Zuschauer", g.ZuschauerTag[g.v1360][g.v138c]);
    PRINT("", 1);
    PRINT_AT(10, 13);
    PRINT_USING("Einnahmen : ##,###,### Euro", g.A19b0[g.AktSpieler]);
    PRINT("", 1);
    PRINT_AT(10, 14);
    PRINT_USING("Ausgaben  : ##,###,### Euro", g.A19c0[g.AktSpieler]);
    PRINT("", 1);
    g.v1534 = g.A19b0[g.AktSpieler] - g.A19c0[g.AktSpieler];
    PRINT_AT(10, 15);
    PRINT("---------------------------", 1);
    PRINT_AT(10, 16);
    PRINT_USING("S a l d o : ##,###,### Euro", g.v1534);
    PRINT("", 1);
    PRINT_AT(10, 17);
    PRINT("===========================", 1);
    PRINT_AT(10, 19);
    PRINT_USING("Kapital   :###,###,### Euro", g.Kapital[g.AktSpieler]);
    PRINT("", 1);
    COLOR(g.FarbeDunkelrot);
    TEXT(970, 210, "Torschützen");
    COLOR(g.FarbeBlau);
    g.v1378 = 1;
    pc = 0x4E75; continue;
  case 0x4E45:
    TEXT(950, (g.v1378 * 30) + 220, g.A1d80$[g.AktSpieler][g.v1378]);
    g.v1378 = g.v1378 + 1;
  case 0x4E75:
    if (g.v1378 <= 15) { pc = 0x4E45; continue; }
  case 0x4E87:
    g.v138c = g.v138c + 1;
  case 0x4E94:
    if (g.v138c <= 16) { pc = 0x4BC3; continue; }
    g.v1360 = g.v1360 + 1;
  case 0x4EB9:
    if (g.v1360 <= 4) { pc = 0x4BBC; continue; }
    pc = 0x4F02; continue;
  case 0x4ED3:
    TEXT(200, 110, TRIM$(g.SpielerVerein$[g.AktSpieler]) + "  nicht dabei...");
  case 0x4F02:
    pc = 0x5F12; continue;
  case 0x4F05:
    if (g.v152c === 1) { pc = 0x4F0F; continue; }
    pc = 0x5370; continue;
  case 0x4F0F:
    if (HI(g.v152c) === 0) { pc = 0x4F19; continue; }
    pc = 0x5370; continue;
  case 0x4F19:
    if (g.A19d0[g.AktSpieler] === 1) { pc = 0x4F32; continue; }
    pc = 0x533E; continue;
  case 0x4F32:
    if (HI(g.A19d0[g.AktSpieler]) === 0) { pc = 0x4F39; continue; }
    pc = 0x533E; continue;
  case 0x4F39:
    if (!(g.SpielerVerein$[g.AktSpieler] === g.A1d90$[g.AktSpieler][1])) { pc = 0x4FBD; continue; }
    COLOR(g.FarbeDunkelrot);
    TEXT(200, 110, g.A1d90$[g.AktSpieler][1]);
    COLOR(g.FarbeBlau);
    TEXT(670, 110, MKI$(8250) + g.A1d90$[g.AktSpieler][2]);
    pc = 0x5016; continue;
  case 0x4FBD:
    COLOR(g.FarbeBlau);
    TEXT(200, 110, g.A1d90$[g.AktSpieler][1]);
    COLOR(g.FarbeDunkelrot);
    TEXT(670, 110, MKI$(8250) + g.A1d90$[g.AktSpieler][2]);
  case 0x5016:
    COLOR(g.FarbeBlau);
    g.v1360 = 1;
    pc = 0x5324; continue;
  case 0x5027:
    g.v138c = 1;
    pc = 0x52FF; continue;
  case 0x502E:
    if (g.A1d90$[g.AktSpieler][1] === g.VereinName$[g.v1360][g.v138c]) { pc = 0x505A; continue; }
    pc = 0x52F2; continue;
  case 0x505A:
    TEXT(1160, 110, STR$(g.ToreTag[g.v1360][g.v138c]));
    TEXT(1200, 110, CHR$(58) + STR$(g.GegentoreTag[g.v1360][g.v138c]));
    PRINT_AT(10, 8);
    PRINT_USING("##,###,### Gesamtzuschauer", g.ZuschauerSaison[g.v1360][g.v138c]);
    PRINT("", 1);
    PRINT_AT(10, 9);
    PRINT_USING("##,###,### Zuschauer", g.ZuschauerTag[g.v1360][g.v138c]);
    PRINT("", 1);
    PRINT_AT(10, 13);
    PRINT_USING("Einnahmen     ##,###,### Euro", g.A19b0[g.AktSpieler]);
    PRINT("", 1);
    PRINT_AT(10, 14);
    PRINT_USING("Ausgaben      ##,###,### Euro", g.A19c0[g.AktSpieler]);
    PRINT("", 1);
    g.v1534 = g.A19b0[g.AktSpieler] - g.A19c0[g.AktSpieler];
    PRINT_AT(10, 15);
    PRINT("-----------------------------", 1);
    PRINT_AT(10, 16);
    PRINT_USING("S a l d o        ##,###,###", g.v1534);
    PRINT("", 1);
    PRINT_AT(10, 17);
    PRINT("=============================", 1);
    PRINT_AT(10, 19);
    PRINT_USING("Kapital  :###,###,### Euro", g.Kapital[g.AktSpieler]);
    PRINT("", 1);
    COLOR(g.FarbeDunkelrot);
    TEXT(970, 210, "Torschützen");
    COLOR(g.FarbeBlau);
    g.v1378 = 1;
    pc = 0x52E0; continue;
  case 0x52B0:
    TEXT(950, (g.v1378 * 30) + 220, g.A1d80$[g.AktSpieler][g.v1378]);
    g.v1378 = g.v1378 + 1;
  case 0x52E0:
    if (g.v1378 <= 15) { pc = 0x52B0; continue; }
  case 0x52F2:
    g.v138c = g.v138c + 1;
  case 0x52FF:
    if (g.v138c <= 16) { pc = 0x502E; continue; }
    g.v1360 = g.v1360 + 1;
  case 0x5324:
    if (g.v1360 <= 8) { pc = 0x5027; continue; }
    pc = 0x536D; continue;
  case 0x533E:
    TEXT(200, 110, TRIM$(g.SpielerVerein$[g.AktSpieler]) + " nicht dabei...");
  case 0x536D:
    pc = 0x5F12; continue;
  case 0x5370:
    if (g.v1530 === 1) { pc = 0x537A; continue; }
    pc = 0x57DB; continue;
  case 0x537A:
    if (HI(g.v1530) === 0) { pc = 0x5384; continue; }
    pc = 0x57DB; continue;
  case 0x5384:
    if (g.A19e0[g.AktSpieler] === 1) { pc = 0x539D; continue; }
    pc = 0x57A9; continue;
  case 0x539D:
    if (HI(g.A19e0[g.AktSpieler]) === 0) { pc = 0x53A4; continue; }
    pc = 0x57A9; continue;
  case 0x53A4:
    if (!(g.SpielerVerein$[g.AktSpieler] === g.A1da0$[g.AktSpieler][1])) { pc = 0x5428; continue; }
    COLOR(g.FarbeDunkelrot);
    TEXT(200, 110, g.A1da0$[g.AktSpieler][1]);
    COLOR(g.FarbeBlau);
    TEXT(670, 110, MKI$(8250) + g.A1da0$[g.AktSpieler][2]);
    pc = 0x5481; continue;
  case 0x5428:
    COLOR(g.FarbeBlau);
    TEXT(200, 110, g.A1da0$[g.AktSpieler][1]);
    COLOR(g.FarbeDunkelrot);
    TEXT(670, 110, MKI$(8250) + g.A1da0$[g.AktSpieler][2]);
  case 0x5481:
    COLOR(g.FarbeBlau);
    g.v1360 = 1;
    pc = 0x578F; continue;
  case 0x5492:
    g.v138c = 1;
    pc = 0x576A; continue;
  case 0x5499:
    if (g.A1da0$[g.AktSpieler][1] === g.VereinName$[g.v1360][g.v138c]) { pc = 0x54C5; continue; }
    pc = 0x575D; continue;
  case 0x54C5:
    TEXT(1160, 110, STR$(g.ToreTag[g.v1360][g.v138c]));
    TEXT(1200, 110, CHR$(58) + STR$(g.GegentoreTag[g.v1360][g.v138c]));
    PRINT_AT(10, 8);
    PRINT_USING("##,###,### Gesamtzuschauer", g.ZuschauerSaison[g.v1360][g.v138c]);
    PRINT("", 1);
    PRINT_AT(10, 9);
    PRINT_USING("##,###,### Zuschauer", g.ZuschauerTag[g.v1360][g.v138c]);
    PRINT("", 1);
    PRINT_AT(10, 13);
    PRINT_USING("Einnahmen     ##,###,### Euro", g.A19b0[g.AktSpieler]);
    PRINT("", 1);
    PRINT_AT(10, 14);
    PRINT_USING("Ausgaben      ##,###,### Euro", g.A19c0[g.AktSpieler]);
    PRINT("", 1);
    g.v1534 = g.A19b0[g.AktSpieler] - g.A19c0[g.AktSpieler];
    PRINT_AT(10, 15);
    PRINT("-----------------------------", 1);
    PRINT_AT(10, 16);
    PRINT_USING("S a l d o     ##,###,### Euro", g.v1534);
    PRINT("", 1);
    PRINT_AT(10, 17);
    PRINT("=============================", 1);
    PRINT_AT(10, 19);
    PRINT_USING("Kapital  :###,###,### Euro", g.Kapital[g.AktSpieler]);
    PRINT("", 1);
    COLOR(g.FarbeDunkelrot);
    TEXT(970, 210, "Torschützen");
    COLOR(g.FarbeBlau);
    g.v1378 = 1;
    pc = 0x574B; continue;
  case 0x571B:
    TEXT(950, (g.v1378 * 30) + 220, g.A1d80$[g.AktSpieler][g.v1378]);
    g.v1378 = g.v1378 + 1;
  case 0x574B:
    if (g.v1378 <= 15) { pc = 0x571B; continue; }
  case 0x575D:
    g.v138c = g.v138c + 1;
  case 0x576A:
    if (g.v138c <= 16) { pc = 0x5499; continue; }
    g.v1360 = g.v1360 + 1;
  case 0x578F:
    if (g.v1360 <= 10) { pc = 0x5492; continue; }
    pc = 0x57D8; continue;
  case 0x57A9:
    TEXT(200, 110, TRIM$(g.SpielerVerein$[g.AktSpieler]) + " nicht dabei...");
  case 0x57D8:
    pc = 0x5F12; continue;
  case 0x57DB:
    g.v13e4 = ((g.Spieltag - 1) * 16) - 16;
    g.v13ec = g.v13e4 + 16;
  case 0x5809:
    g.v13e4 = g.v13e4 + 1;
    g.v14b8 = TRUNC(VAL(g.Spielplan$[g.v13e4]));
    if (g.SpielerVerein$[g.AktSpieler] === g.VereinName$[g.LigaVon[g.AktSpieler]][g.v14b8]) { pc = 0x5874; continue; }
    pc = 0x5BE6; continue;
  case 0x5874:
    PRINT_AT(10, 8);
    PRINT_USING("##,###,### Gesamtzuschauer", g.ZuschauerSaison[g.LigaVon[g.AktSpieler]][g.v14b8]);
    PRINT("", 1);
    PRINT_AT(10, 9);
    PRINT_USING("##,###,### Zuschauer", g.ZuschauerTag[g.LigaVon[g.AktSpieler]][g.v14b8]);
    PRINT("", 1);
    PRINT_AT(10, 13);
    PRINT_USING("Einnahmen : ##,###,### Euro", g.A19b0[g.AktSpieler]);
    PRINT("", 1);
    PRINT_AT(10, 14);
    PRINT_USING("Ausgaben  : ##,###,### Euro", g.A19c0[g.AktSpieler]);
    PRINT("", 1);
    g.v1534 = g.A19b0[g.AktSpieler] - g.A19c0[g.AktSpieler];
    PRINT_AT(10, 15);
    PRINT("---------------------------", 1);
    PRINT_AT(10, 16);
    PRINT_USING("S a l d o : ##,###,### Euro", g.v1534);
    PRINT("", 1);
    PRINT_AT(10, 17);
    PRINT("===========================", 1);
    PRINT_AT(10, 19);
    PRINT_USING("Kapital   :###,###,### Euro", g.Kapital[g.AktSpieler]);
    PRINT("", 1);
    COLOR(g.FarbeDunkelrot);
    TEXT(200, 110, g.VereinName$[g.LigaVon[g.AktSpieler]][g.v14b8]);
    COLOR(g.FarbeBlau);
    g.v13e4 = g.v13e4 + 1;
    g.v14b8 = TRUNC(VAL(g.Spielplan$[g.v13e4]));
    TEXT(670, 110, MKI$(8250) + g.VereinName$[g.LigaVon[g.AktSpieler]][g.v14b8]);
    TEXT(1150, 110, STR$(g.GegentoreTag[g.LigaVon[g.AktSpieler]][g.v14b8]));
    TEXT(1200, 110, MKI$(8250) + STR$(g.ToreTag[g.LigaVon[g.AktSpieler]][g.v14b8]));
    COLOR(g.FarbeDunkelrot);
    TEXT(970, 210, "Torschützen");
    COLOR(g.FarbeBlau);
    g.v1378 = 1;
    pc = 0x5BCF; continue;
  case 0x5B9F:
    TEXT(950, (g.v1378 * 30) + 220, g.A1d80$[g.AktSpieler][g.v1378]);
    g.v1378 = g.v1378 + 1;
  case 0x5BCF:
    if (g.v1378 <= 9) { pc = 0x5B9F; continue; }
    g.v1619 = 1;
  case 0x5BE6:
    if (g.v1619 !== 1) { pc = 0x5BF1; continue; }
    pc = 0x5F12; continue;
  case 0x5BF1:
    g.v14b4 = g.v14b8;
    g.v13e4 = g.v13e4 + 1;
    g.v14b8 = TRUNC(VAL(g.Spielplan$[g.v13e4]));
    if (g.SpielerVerein$[g.AktSpieler] === g.VereinName$[g.LigaVon[g.AktSpieler]][g.v14b8]) { pc = 0x5C68; continue; }
    pc = 0x5EE0; continue;
  case 0x5C68:
    COLOR(g.FarbeBlau);
    TEXT(200, 110, g.VereinName$[g.LigaVon[g.AktSpieler]][g.v14b4]);
    COLOR(g.FarbeDunkelrot);
    TEXT(670, 110, MKI$(8250) + g.VereinName$[g.LigaVon[g.AktSpieler]][g.v14b8]);
    TEXT(1150, 110, STR$(g.ToreTag[g.LigaVon[g.AktSpieler]][g.v14b4]));
    TEXT(1200, 110, MKI$(8250) + STR$(g.GegentoreTag[g.LigaVon[g.AktSpieler]][g.v14b4]));
    PRINT_AT(10, 8);
    PRINT_USING("##,###,### Gesamtzuschauer", g.ZuschauerSaison[g.LigaVon[g.AktSpieler]][g.v14b4]);
    PRINT("", 1);
    PRINT_AT(10, 9);
    PRINT_USING("##,###,### Zuschauer", g.ZuschauerTag[g.LigaVon[g.AktSpieler]][g.v14b4]);
    PRINT("", 1);
    PRINT_AT(15, 14);
    PRINT("Keine Einnahmen:", 1);
    PRINT_AT(15, 16);
    PRINT("Keine Ausgaben :", 1);
    PRINT_AT(15, 17);
    PRINT("================", 1);
    PRINT_AT(10, 19);
    PRINT_USING("Kapital  :###,###,### Euro", g.Kapital[g.AktSpieler]);
    PRINT("", 1);
    COLOR(g.FarbeDunkelrot);
    TEXT(970, 210, "Torschützen");
    COLOR(g.FarbeBlau);
    g.v1378 = 1;
    pc = 0x5EC9; continue;
  case 0x5E99:
    TEXT(950, (g.v1378 * 30) + 220, g.A1d80$[g.AktSpieler][g.v1378]);
    g.v1378 = g.v1378 + 1;
  case 0x5EC9:
    if (g.v1378 <= 15) { pc = 0x5E99; continue; }
    g.v1619 = 1;
  case 0x5EE0:
    if ((g.v1619 === 1) || (g.v13ec <= g.v13e4)) { pc = 0x5F12; continue; }
    pc = 0x5809; continue;
  case 0x5F12:
    await P10_766E();
    SETMOUSE(500, 70);
  case 0x5F21:
    return;
  default: throw new Error("Sprungziel " + pc);
  }
}
async function M_Transfermarkt() {
  let pc = 0;
  for (;;) switch (pc) {
  case 0:
    g.A19f0 = DIM([150], 0, "A19f0");
    await P10_7604();
    await P3_7E0C();
    SETMOUSE(720, 458);
  case 0x5F50:
    await SCHRIFT(0, 700, 0, 56, 0, 1);
    COLOR(g.FarbeDunkelrot);
    if (g.Wahl !== 1) { pc = 0x5F92; continue; }
    TEXT(465, 15, "T O R H Ü T E R");
    g.v13a0 = 0;
    pc = 0x600B; continue;
  case 0x5F92:
    if (g.Wahl !== 2) { pc = 0x5FBB; continue; }
    TEXT(380, 15, "V E R T E I D I G E R");
    g.v13a0 = 30;
    pc = 0x6034; continue;
  case 0x5FBB:
    if (g.Wahl !== 3) { pc = 0x5FE4; continue; }
    TEXT(415, 15, "M I T T E L F E L D");
    g.v13a0 = 60;
    pc = 0x6034; continue;
  case 0x5FE4:
    if (g.Wahl !== 4) { pc = 0x600D; continue; }
    TEXT(490, 15, "S T Ü R M E R");
    g.v13a0 = 90;
  case 0x600B:
    pc = 0x6034; continue;
  case 0x600D:
    if (g.Wahl !== 5) { pc = 0x6034; continue; }
    TEXT(490, 15, "T R A I N E R");
    g.v13a0 = 120;
  case 0x6034:
    await PAUSE(4);
  case 0x603B:
    await SCHRIFT(0, 700, 0, 32, 0, 1);
    COLOR(0);
    PRINT_AT(35, 23);
    PRINT(" ", 0);
    PRINT_AT(35, 23);
    PRINT_USING("###,###,### Euro", g.Kapital[g.AktSpieler]);
    PRINT("", 1);
    g.v138c = 0;
    g.v1378 = 0;
  case 0x60B5:
    g.v138c = g.v138c + 1;
    if (g.A1a00[g.v13a0 + g.v138c] !== 0) { pc = 0x6141; continue; }
    if (!(g.A1cf0$[g.v13a0 + g.v138c] === CHR$(78))) { pc = 0x6111; continue; }
    COLOR(0);
    pc = 0x616A; continue;
  case 0x6111:
    if (!(g.A1cf0$[g.v13a0 + g.v138c] === CHR$(75))) { pc = 0x616A; continue; }
    COLOR(g.FarbeBlau);
    pc = 0x616A; continue;
  case 0x6141:
    if (g.A1a00[g.v13a0 + g.v138c] < 1) { pc = 0x616A; continue; }
    COLOR(g.FarbeRot);
  case 0x616A:
    g.A19f0[g.v13a0 + g.v138c] = TRUNC(((g.A17b0[g.v13a0 + g.v138c] * g.A17b0[g.v13a0 + g.v138c]) * g.A17b0[g.v13a0 + g.v138c]) * 100000);
    if (g.v138c < 16) { pc = 0x61EF; continue; }
    pc = 0x628E; continue;
  case 0x61EF:
    PRINT_AT(7, g.v138c + 4);
    PRINT(g.A1cb0$[g.v13a0 + g.v138c], 1);
    PRINT_AT(21, g.v138c + 4);
    PRINT(STR$(g.A17b0[g.v13a0 + g.v138c]), 1);
    PRINT_AT(26, g.v138c + 4);
    PRINT_USING("##,###,### Euro", g.A19f0[g.v13a0 + g.v138c]);
    PRINT("", 1);
    pc = 0x6346; continue;
  case 0x628E:
    if (g.v138c >= 16) { pc = 0x62A0; continue; }
    pc = 0x6346; continue;
  case 0x62A0:
    g.v1378 = g.v1378 + 1;
    PRINT_AT(45, g.v1378 + 4);
    PRINT(g.A1cb0$[g.v13a0 + g.v138c], 1);
    PRINT_AT(59, g.v1378 + 4);
    PRINT(STR$(g.A17b0[g.v13a0 + g.v138c]), 1);
    PRINT_AT(63, g.v1378 + 4);
    PRINT_USING("##,###,### Euro", g.A19f0[g.v13a0 + g.v138c]);
    PRINT("", 1);
  case 0x6346:
    if (g.v138c === 30) { pc = 0x6350; continue; }
    pc = 0x60B5; continue;
  case 0x6350:
    if (HI(g.v138c) === 0) { pc = 0x635A; continue; }
    pc = 0x60B5; continue;
  case 0x635A:
    g.v1378 = 0;
    COLOR(HI(g.v1378));
    await PAUSE(5);
    DEFMOUSE(0);
  case 0x6377:
    g.v13fc = 0;
    g.v1354 = 0;
    g.v1538 = 0;
    await P10_766E();
    if (!((g.v1354 === 1) && ((((g.v1398 < 715) && (g.v1398 >= 106)) && (g.v139c >= 161)) && (g.v139c < 620)))) { pc = 0x6433; continue; }
    g.v13fc = (idiv(g.v139c - 157, 31)) + 1;
    pc = 0x64DD; continue;
  case 0x6433:
    if (!((g.v1354 === 1) && ((((g.v1398 < 1340) && (g.v1398 >= 741)) && (g.v139c >= 161)) && (g.v139c < 620)))) { pc = 0x64DD; continue; }
    g.v13fc = (idiv(g.v139c - 157, 31)) + 1;
    g.v13fc = g.v13fc + 15;
  case 0x64DD:
    if ((g.v1354 === 2) || (((g.v13fc >= 1) && (g.v1354 === 1)) && (g.v13fc < 31))) { pc = 0x6541; continue; }
    pc = 0x6377; continue;
  case 0x6541:
    if (g.v1354 !== 2) { pc = 0x6552; continue; }
    pc = 0x6D7E; continue;
  case 0x6552:
    SETMOUSE(710, 458);
    if (g.Wahl === 1) { pc = 0x6568; continue; }
    pc = 0x6717; continue;
  case 0x6568:
    if (!((g.A1a00[g.v13a0 + g.v13fc] === 0) && ((g.A1830[g.AktSpieler] >= 2) && (g.v1354 === 1)))) { pc = 0x6608; continue; }
    g.v0444 = (await ALERT(1, "  |      Es sind nur 2 Torhüter möglich.|  ", 1, MKI$(19279)));
    g.v1308 = g.v0444;
    g.v1354 = 2;
    pc = 0x667F; continue;
  case 0x6608:
    if (!((g.A1a00[g.v13a0 + g.v13fc] >= 1) && (g.v1354 === 1))) { pc = 0x6682; continue; }
    g.v0444 = (await ALERT(1, "  |    Achtung ! Der Torhüter ist schon verkauft.|  ", 1, MKI$(19279)));
    g.v1308 = g.v0444;
    g.v1354 = 3;
  case 0x667F:
    pc = 0x6D45; continue;
  case 0x6682:
    if (!((g.A19f0[g.v13a0 + g.v13fc] > g.Kapital[g.AktSpieler]) && (g.v1354 === 1))) { pc = 0x6714; continue; }
    g.v0444 = (await ALERT(1, "  |    Achtung ! Du hast zu wenig Kapital.|  ", 1, MKI$(19279)));
    g.v1308 = g.v0444;
    g.v1354 = 2;
  case 0x6714:
    pc = 0x6D45; continue;
  case 0x6717:
    if (g.Wahl === 2) { pc = 0x6722; continue; }
    pc = 0x68D1; continue;
  case 0x6722:
    if (!((g.A1a00[g.v13a0 + g.v13fc] === 0) && ((g.A1840[g.AktSpieler] >= 6) && (g.v1354 === 1)))) { pc = 0x67C2; continue; }
    g.v0444 = (await ALERT(1, " |     Es sind nur 6 Verteidiger möglich.|  ", 1, MKI$(19279)));
    g.v1308 = g.v0444;
    g.v1354 = 2;
    pc = 0x6839; continue;
  case 0x67C2:
    if (!((g.A1a00[g.v13a0 + g.v13fc] >= 1) && (g.v1354 === 1))) { pc = 0x683C; continue; }
    g.v0444 = (await ALERT(1, "    Achtung ! Der Verteidiger ist schon verkauft.|  ", 1, MKI$(19279)));
    g.v1308 = g.v0444;
    g.v1354 = 3;
  case 0x6839:
    pc = 0x6D45; continue;
  case 0x683C:
    if (!((g.A19f0[g.v13a0 + g.v13fc] > g.Kapital[g.AktSpieler]) && (g.v1354 === 1))) { pc = 0x68CE; continue; }
    g.v0444 = (await ALERT(1, "  |    Achtung ! Du hast zu wenig Kapital.|  ", 1, MKI$(19279)));
    g.v1308 = g.v0444;
    g.v1354 = 2;
  case 0x68CE:
    pc = 0x6D45; continue;
  case 0x68D1:
    if (g.Wahl === 3) { pc = 0x68DC; continue; }
    pc = 0x6A4E; continue;
  case 0x68DC:
    if (!((g.A1a00[g.v13a0 + g.v13fc] === 0) && (g.A1870[g.AktSpieler] >= 6))) { pc = 0x695F; continue; }
    g.v0444 = (await ALERT(1, "  |    Achtung ! Es sind nur 6 Mittelfeldspieler möglich.|  ", 1, MKI$(19279)));
    g.v1308 = g.v0444;
    g.v1354 = 2;
    pc = 0x69D6; continue;
  case 0x695F:
    if (!((g.A1a00[g.v13a0 + g.v13fc] >= 1) && (g.v1354 === 1))) { pc = 0x69D8; continue; }
    g.v0444 = (await ALERT(1, "  |    Achtung! Der Mittelfeldspieler ist schon verkauft.|  ", 1, MKI$(19279)));
    g.v1308 = g.v0444;
    g.v1354 = 3;
  case 0x69D6:
    pc = 0x6A4B; continue;
  case 0x69D8:
    if (g.A19f0[g.v13a0 + g.v13fc] <= g.Kapital[g.AktSpieler]) { pc = 0x6A4B; continue; }
    g.v0444 = (await ALERT(1, "  |     Achtung ! Du hast zu wenig Kapital.|  ", 1, MKI$(19279)));
    g.v1308 = g.v0444;
    g.v1354 = 2;
  case 0x6A4B:
    pc = 0x6D45; continue;
  case 0x6A4E:
    if (g.Wahl === 4) { pc = 0x6A59; continue; }
    pc = 0x6BCB; continue;
  case 0x6A59:
    if (!((g.A1a00[g.v13a0 + g.v13fc] === 0) && (g.A1880[g.AktSpieler] >= 6))) { pc = 0x6ADC; continue; }
    g.v0444 = (await ALERT(1, "  |     Achtung ! Es sind nur 6 Stürmer möglich.|  ", 1, MKI$(19279)));
    g.v1308 = g.v0444;
    g.v1354 = 2;
    pc = 0x6B53; continue;
  case 0x6ADC:
    if (!((g.A1a00[g.v13a0 + g.v13fc] >= 1) && (g.v1354 === 1))) { pc = 0x6B55; continue; }
    g.v0444 = (await ALERT(1, "  |     Achtung!! Der Stürmer ist schon verkauft.|  ", 1, MKI$(19279)));
    g.v1308 = g.v0444;
    g.v1354 = 3;
  case 0x6B53:
    pc = 0x6BC8; continue;
  case 0x6B55:
    if (g.A19f0[g.v13a0 + g.v13fc] <= g.Kapital[g.AktSpieler]) { pc = 0x6BC8; continue; }
    g.v0444 = (await ALERT(1, "  |    Achtung ! Du hast zu wenig Kapital.|  ", 1, MKI$(19279)));
    g.v1308 = g.v0444;
    g.v1354 = 2;
  case 0x6BC8:
    pc = 0x6D45; continue;
  case 0x6BCB:
    if (g.Wahl === 5) { pc = 0x6BD6; continue; }
    pc = 0x6D45; continue;
  case 0x6BD6:
    if (!((g.A1a00[g.v13a0 + g.v13fc] === 0) && (g.A1a10[g.AktSpieler] >= 1))) { pc = 0x6C59; continue; }
    g.v0444 = (await ALERT(1, "  |     Sie brauchen nur einen Trainer.|  ", 1, MKI$(19279)));
    g.v1308 = g.v0444;
    g.v1354 = 2;
    pc = 0x6CD0; continue;
  case 0x6C59:
    if (!((g.A1a00[g.v13a0 + g.v13fc] >= 1) && (g.v1354 === 1))) { pc = 0x6CD2; continue; }
    g.v0444 = (await ALERT(1, "  |     Achtung!! Der Trainer ist schon verkauft.|  ", 1, MKI$(19279)));
    g.v1308 = g.v0444;
    g.v1354 = 3;
  case 0x6CD0:
    pc = 0x6D45; continue;
  case 0x6CD2:
    if (g.A19f0[g.v13a0 + g.v13fc] <= g.Kapital[g.AktSpieler]) { pc = 0x6D45; continue; }
    g.v0444 = (await ALERT(1, "  |    Achtung ! Du hast zu wenig Kapital.|  ", 1, MKI$(19279)));
    g.v1308 = g.v0444;
    g.v1354 = 2;
  case 0x6D45:
    if ((g.v1354 === 2) || (g.A1a00[g.v13a0 + g.v13fc] === 0)) { pc = 0x6D7E; continue; }
    pc = 0x6377; continue;
  case 0x6D7E:
    if (g.v1354 !== 2) { pc = 0x6D8F; continue; }
    pc = 0x6E37; continue;
  case 0x6D8F:
    if (!((g.A1a00[g.v13a0 + g.v13fc] === 0) && (((g.v13fc >= 1) && (g.v1354 === 1)) && (g.v13fc < 31)))) { pc = 0x6E0A; continue; }
    await P3_7570();
    await PAUSE(5);
  case 0x6E0A:
    if ((g.v1354 === 2) || (g.v1538 >= 1)) { pc = 0x6E37; continue; }
    pc = 0x603B; continue;
  case 0x6E37:
    if (g.v1354 !== 2) { pc = 0x6E48; continue; }
    pc = 0x753C; continue;
  case 0x6E48:
    if (g.v1538 >= 1) { pc = 0x6E5A; continue; }
    pc = 0x7528; continue;
  case 0x6E5A:
    if (!(await olNimm("k|" + (g.v13a0 + g.v13fc)))) { await ALERT(1, " Der Mitspieler war schneller.", 1, "OK"); g.A1a00[g.v13a0 + g.v13fc] = 1; g.v1538 = 0; g.v13fc = 0; g.v1354 = 0; pc = 0x5F50; continue; }
    g.A1a00[g.v13a0 + g.v13fc] = 1;
    if (g.Wahl === 1) { pc = 0x6E88; continue; }
    pc = 0x6FA1; continue;
  case 0x6E88:
    g.A1830[g.AktSpieler] = g.A1830[g.AktSpieler] + 1;
    g.A1db0$[g.AktSpieler][g.A1830[g.AktSpieler]] = g.A1cb0$[g.v13a0 + g.v13fc];
    g.TorhueterT$[g.AktSpieler][g.A1830[g.AktSpieler]][11] = g.A1cf0$[g.v13a0 + g.v13fc];
    g.Torhueter[g.AktSpieler][g.A1830[g.AktSpieler]][1] = g.A17b0[g.v13a0 + g.v13fc];
    g.Torhueter[g.AktSpieler][g.A1830[g.AktSpieler]][3] = g.v1538;
    g.Torhueter[g.AktSpieler][g.A1830[g.AktSpieler]][10] = idiv(g.v1538, 30);
    g.Torhueter[g.AktSpieler][g.A1830[g.AktSpieler]][8] = 1;
    pc = 0x74BE; continue;
  case 0x6FA1:
    if (g.Wahl === 2) { pc = 0x6FAC; continue; }
    pc = 0x7107; continue;
  case 0x6FAC:
    g.A1840[g.AktSpieler] = g.A1840[g.AktSpieler] + 1;
    g.A1dc0$[g.AktSpieler][g.A1840[g.AktSpieler]] = g.A1cb0$[g.v13a0 + g.v13fc];
    g.VerteidigerT$[g.AktSpieler][g.A1840[g.AktSpieler]][14] = g.A1cf0$[g.v13a0 + g.v13fc];
    g.Verteidiger[g.AktSpieler][g.A1840[g.AktSpieler]][1] = g.A17b0[g.v13a0 + g.v13fc];
    g.Verteidiger[g.AktSpieler][g.A1840[g.AktSpieler]][3] = g.v1538;
    g.Verteidiger[g.AktSpieler][g.A1840[g.AktSpieler]][10] = idiv(g.v1538, 30);
    g.Verteidiger[g.AktSpieler][g.A1840[g.AktSpieler]][8] = 1;
    g.Verteidiger[g.AktSpieler][g.A1840[g.AktSpieler]][12] = 100;
    g.Verteidiger[g.AktSpieler][g.A1840[g.AktSpieler]][13] = 100;
    pc = 0x74BE; continue;
  case 0x7107:
    if (g.Wahl === 3) { pc = 0x7112; continue; }
    pc = 0x726D; continue;
  case 0x7112:
    g.A1870[g.AktSpieler] = g.A1870[g.AktSpieler] + 1;
    g.A1dd0$[g.AktSpieler][g.A1870[g.AktSpieler]] = g.A1cb0$[g.v13a0 + g.v13fc];
    g.MittelfeldT$[g.AktSpieler][g.A1870[g.AktSpieler]][14] = g.A1cf0$[g.v13a0 + g.v13fc];
    g.Mittelfeld[g.AktSpieler][g.A1870[g.AktSpieler]][1] = g.A17b0[g.v13a0 + g.v13fc];
    g.Mittelfeld[g.AktSpieler][g.A1870[g.AktSpieler]][3] = g.v1538;
    g.Mittelfeld[g.AktSpieler][g.A1870[g.AktSpieler]][10] = idiv(g.v1538, 30);
    g.Mittelfeld[g.AktSpieler][g.A1870[g.AktSpieler]][8] = 1;
    g.Mittelfeld[g.AktSpieler][g.A1870[g.AktSpieler]][12] = 100;
    g.Mittelfeld[g.AktSpieler][g.A1870[g.AktSpieler]][13] = 100;
    pc = 0x74BE; continue;
  case 0x726D:
    if (g.Wahl === 4) { pc = 0x7278; continue; }
    pc = 0x73D3; continue;
  case 0x7278:
    g.A1880[g.AktSpieler] = g.A1880[g.AktSpieler] + 1;
    g.A1de0$[g.AktSpieler][g.A1880[g.AktSpieler]] = g.A1cb0$[g.v13a0 + g.v13fc];
    g.StuermerT$[g.AktSpieler][g.A1880[g.AktSpieler]][14] = g.A1cf0$[g.v13a0 + g.v13fc];
    g.Stuermer[g.AktSpieler][g.A1880[g.AktSpieler]][1] = g.A17b0[g.v13a0 + g.v13fc];
    g.Stuermer[g.AktSpieler][g.A1880[g.AktSpieler]][3] = g.v1538;
    g.Stuermer[g.AktSpieler][g.A1880[g.AktSpieler]][10] = idiv(g.v1538, 30);
    g.Stuermer[g.AktSpieler][g.A1880[g.AktSpieler]][8] = 1;
    g.Stuermer[g.AktSpieler][g.A1880[g.AktSpieler]][12] = 100;
    g.Stuermer[g.AktSpieler][g.A1880[g.AktSpieler]][13] = 100;
    pc = 0x74BE; continue;
  case 0x73D3:
    if (g.Wahl === 5) { pc = 0x73DE; continue; }
    pc = 0x74BE; continue;
  case 0x73DE:
    g.A1a10[g.AktSpieler] = g.A1a10[g.AktSpieler] + 1;
    g.TrainerName$[g.AktSpieler] = g.A1cb0$[g.v13a0 + g.v13fc];
    g.Trainer[g.AktSpieler][g.A1a10[g.AktSpieler]][1] = g.A17b0[g.v13a0 + g.v13fc];
    g.Trainer[g.AktSpieler][g.A1a10[g.AktSpieler]][3] = g.v1538;
    g.Trainer[g.AktSpieler][g.A1a10[g.AktSpieler]][10] = idiv(g.v1538, 30);
    g.Trainer[g.AktSpieler][g.A1a10[g.AktSpieler]][8] = 1;
  case 0x74BE:
    g.Kapital[g.AktSpieler] = g.Kapital[g.AktSpieler] - g.A19f0[g.v13a0 + g.v13fc];
    g.AusgabenSumme[g.AktSpieler] = g.AusgabenSumme[g.AktSpieler] + g.A19f0[g.v13a0 + g.v13fc];
    g.v13fc = 0;
    g.v1538 = 0;
  case 0x7528:
    if (g.v1354 === 2) { pc = 0x7532; continue; }
    pc = 0x5F50; continue;
  case 0x7532:
    if (HI(g.v1354) === 0) { pc = 0x753C; continue; }
    pc = 0x5F50; continue;
  case 0x753C:
    if (g.v1354 === 2) { pc = 0x7546; continue; }
    pc = 0x5F50; continue;
  case 0x7546:
    if (HI(g.v1354) === 0) { pc = 0x7550; continue; }
    pc = 0x5F50; continue;
  case 0x7550:
    ERASE("A19f0");
    SETMOUSE(500, 60);
    return;
  default: throw new Error("Sprungziel " + pc);
  }
}
async function P3_7570() {
  let pc = 0;
  for (;;) switch (pc) {
  case 0:
    g.v15f6 = GET(0, 0, g.FensterBreite, g.FensterHoehe);
    await P10_763E();
    COLOR(g.FarbeDunkelrot);
    if (g.Wahl === 1) { pc = 0x75A1; continue; }
    pc = 0x776A; continue;
  case 0x75A1:
    PRINT_AT(19, 4);
    PRINT("Torhüter        : ", 0);
    PRINT(g.A1cb0$[g.v13a0 + g.v13fc], 1);
    g.A19f0[g.v13a0 + g.v138c] = TRUNC(((g.A17b0[g.v13a0 + g.v138c] * g.A17b0[g.v13a0 + g.v138c]) * g.A17b0[g.v13a0 + g.v138c]) * 100000);
    PRINT_AT(19, 6);
    PRINT("Torhüterstärke  :   ", 0);
    PRINT(STR$(g.A17b0[g.v13a0 + g.v13fc]), 1);
    PRINT_AT(19, 8);
    PRINT("Torhüterpreis   : ", 0);
    PRINT_USING("###,###,### Euro", g.A19f0[g.v13a0 + g.v13fc]);
    PRINT("", 1);
    g.v153c = TRUNC((g.A17b0[g.v13a0 + g.v13fc] * g.A17b0[g.v13a0 + g.v13fc]) * 35000);
    g.v1540 = TRUNC((g.A17b0[g.v13a0 + g.v13fc] * g.A17b0[g.v13a0 + g.v13fc]) * 33000);
    await P3_7EA2();
    g.v1330 = g.v1414;
    g.v1414 = idiv(TRUNC(g.v1330), 15);
    pc = 0x7E05; continue;
  case 0x776A:
    if (g.Wahl === 2) { pc = 0x7775; continue; }
    pc = 0x790D; continue;
  case 0x7775:
    PRINT_AT(19, 4);
    PRINT("Verteidiger       : ", 0);
    PRINT(g.A1cb0$[g.v13a0 + g.v13fc], 1);
    g.A19f0[g.v13a0 + g.v138c] = TRUNC(((g.A17b0[g.v13a0 + g.v138c] * g.A17b0[g.v13a0 + g.v138c]) * g.A17b0[g.v13a0 + g.v138c]) * 100000);
    PRINT_AT(19, 6);
    PRINT("Verteidigerstärke :   ", 0);
    PRINT(STR$(g.A17b0[g.v13a0 + g.v13fc]), 1);
    PRINT_AT(19, 8);
    PRINT("Verteidigerpreis  : ", 0);
    PRINT_USING("###,###,### Euro", g.A19f0[g.v13a0 + g.v13fc]);
    PRINT("", 1);
    g.v153c = TRUNC((g.A17b0[g.v13a0 + g.v13fc] * g.A17b0[g.v13a0 + g.v13fc]) * 35000);
    g.v1540 = TRUNC((g.A17b0[g.v13a0 + g.v13fc] * g.A17b0[g.v13a0 + g.v13fc]) * 33000);
    await P3_7EA2();
    pc = 0x7E05; continue;
  case 0x790D:
    if (g.Wahl === 3) { pc = 0x7918; continue; }
    pc = 0x7AB0; continue;
  case 0x7918:
    PRINT_AT(19, 4);
    PRINT("Mittelfeld       : ", 0);
    PRINT(g.A1cb0$[g.v13a0 + g.v13fc], 1);
    g.A19f0[g.v13a0 + g.v138c] = TRUNC(((g.A17b0[g.v13a0 + g.v138c] * g.A17b0[g.v13a0 + g.v138c]) * g.A17b0[g.v13a0 + g.v138c]) * 100000);
    PRINT_AT(19, 6);
    PRINT("Mittelfeldstärke :   ", 0);
    PRINT(STR$(g.A17b0[g.v13a0 + g.v13fc]), 1);
    PRINT_AT(19, 8);
    PRINT("Mittelfeldpreis  : ", 0);
    PRINT_USING("###,###,### Euro", g.A19f0[g.v13a0 + g.v13fc]);
    PRINT("", 1);
    g.v153c = TRUNC((g.A17b0[g.v13a0 + g.v13fc] * g.A17b0[g.v13a0 + g.v13fc]) * 35000);
    g.v1540 = TRUNC((g.A17b0[g.v13a0 + g.v13fc] * g.A17b0[g.v13a0 + g.v13fc]) * 33000);
    await P3_7EA2();
    pc = 0x7E05; continue;
  case 0x7AB0:
    if (g.Wahl === 4) { pc = 0x7ABB; continue; }
    pc = 0x7C5C; continue;
  case 0x7ABB:
    PRINT_AT(19, 4);
    PRINT("Stürmer        : ", 0);
    PRINT(g.A1cb0$[g.v13a0 + g.v13fc], 1);
    g.A19f0[g.v13a0 + g.v138c] = TRUNC(((g.A17b0[g.v13a0 + g.v138c] * g.A17b0[g.v13a0 + g.v138c]) * g.A17b0[g.v13a0 + g.v138c]) * 100000);
    PRINT_AT(19, 6);
    PRINT("Stürmerstärke  :   ", 0);
    PRINT(STR$(g.A17b0[g.v13a0 + g.v13fc]), 1);
    PRINT_AT(19, 8);
    PRINT("Stürmerpreis   : ", 0);
    PRINT_USING("###,###,### Euro", g.A19f0[g.v13a0 + g.v13fc]);
    PRINT("", 1);
    g.v153c = TRUNC((g.A17b0[g.v13a0 + g.v13fc] * g.A17b0[g.v13a0 + g.v13fc]) * 35000);
    g.v1540 = TRUNC((g.A17b0[g.v13a0 + g.v13fc] * g.A17b0[g.v13a0 + g.v13fc]) * 33000);
    await P3_7EA2();
    DEFMOUSE(0);
    pc = 0x7E05; continue;
  case 0x7C5C:
    if (g.Wahl === 5) { pc = 0x7C67; continue; }
    pc = 0x7E05; continue;
  case 0x7C67:
    PRINT_AT(19, 4);
    PRINT("Trainer        : ", 0);
    PRINT(g.A1cb0$[g.v13a0 + g.v13fc], 1);
    g.A19f0[g.v13a0 + g.v138c] = TRUNC(((g.A17b0[g.v13a0 + g.v138c] * g.A17b0[g.v13a0 + g.v138c]) * g.A17b0[g.v13a0 + g.v138c]) * 100000);
    PRINT_AT(19, 6);
    PRINT("Trainerstärke  :   ", 0);
    PRINT(STR$(g.A17b0[g.v13a0 + g.v13fc]), 1);
    PRINT_AT(19, 8);
    PRINT("Trainerpreis   : ", 0);
    PRINT_USING("###,###,### Euro", g.A19f0[g.v13a0 + g.v13fc]);
    PRINT("", 1);
    g.v153c = TRUNC((g.A17b0[g.v13a0 + g.v13fc] * g.A17b0[g.v13a0 + g.v13fc]) * 35000);
    g.v1540 = TRUNC((g.A17b0[g.v13a0 + g.v13fc] * g.A17b0[g.v13a0 + g.v13fc]) * 33000);
    await P3_7EA2();
    DEFMOUSE(0);
  case 0x7E05:
    await P1_0D6C();
    return;
  default: throw new Error("Sprungziel " + pc);
  }
}
async function P3_7E0C() {
  DEFFILL(8);
  PBOX(340, 8, 1050, 80);
  PBOX(450, 660, 1030, 780);
  PBOX(105, 100, 715, 635);
  PBOX(740, 100, 1340, 635);
  await SCHRIFT(0, 700, 0, 32, 0, 1);
  TEXT(630, 670, "K A P I T A L");
  TEXT(120, 110, "N a m e    Stärke     Preis ");
  TEXT(765, 110, "N a m e    Stärke      Preis ");
  return;
}
async function P3_7EA2() {
  let L1 = 0;
  let pc = 0;
  for (;;) switch (pc) {
  case 0:
    SETMOUSE(590, 455);
    PRINT_AT(18, 11);
    PRINT("1-Jahresvertrag :   ", 0);
    PRINT_USING("##,###,### Euro Jahresgehalt", g.v153c);
    PRINT("", 1);
    PRINT_AT(18, 13);
    PRINT("2-Jahresvertrag :   ", 0);
    PRINT_USING("##,###,### Euro Jahresgehalt", g.v1540);
    PRINT("", 1);
    COLOR(0);
    BOX(285, 330, 615, 380);
    BOX(285, 395, 615, 440);
    await PAUSE(6);
  case 0x7F55:
    await P10_766E();
    SETMOUSE(690, 470);
    if (!((g.v139c < 380) && ((((g.v1398 >= 286) && (g.v1354 === 1)) && (g.v1398 < 615)) && (g.v139c >= 331)))) { pc = 0x8018; continue; }
    L1 = (await ALERT(2, "    Du möchtest einen| |    1-Jahres-Vertrag.", 1, "Ja|Nein"));
    if (L1 !== 1) { pc = 0x8015; continue; }
    g.v1538 = 30;
  case 0x8015:
    pc = 0x80E0; continue;
  case 0x8018:
    if (!((g.v139c < 440) && ((((g.v1398 >= 286) && (g.v1354 === 1)) && (g.v1398 < 615)) && (g.v139c >= 396)))) { pc = 0x80CA; continue; }
    L1 = (await ALERT(2, "     Du möchtest einen| |     2-Jahres-Vertrag.", 1, "Ja|Nein"));
    if (L1 !== 1) { pc = 0x80E0; continue; }
    g.v1538 = 60;
    pc = 0x80E0; continue;
  case 0x80CA:
    if (g.v1354 !== 2) { pc = 0x80E0; continue; }
    g.v1538 = 0;
  case 0x80E0:
    if ((g.v1354 === 2) || (g.v1538 >= 1)) { pc = 0x810D; continue; }
    pc = 0x7F55; continue;
  case 0x810D:
    g.v1354 = 0;
    DEFMOUSE(2);
    await PAUSE(5);
    return;
  default: throw new Error("Sprungziel " + pc);
  }
}
async function P3_8128() {
  DEFFILL(8);
  COLOR(0);
  PBOX(1, 1, 1422, 835);
  LINIE_VON(30, 1);
  LINIE_BIS(30, 1421);
  LINIE_VON(60, 1);
  LINIE_BIS(60, 1421);
  LINIE_VON(105, 1);
  LINIE_BIS(105, 1421);
  LINIE_VON(162, 501);
  LINIE_BIS(162, 1421);
  LINIE_VON(220, 1);
  LINIE_BIS(220, 1421);
  LINIE_VON(280, 501);
  LINIE_BIS(280, 1421);
  LINIE_VON(340, 1);
  LINIE_BIS(340, 1421);
  LINIE_VON(400, 501);
  LINIE_BIS(400, 1421);
  LINIE_VON(460, 1);
  LINIE_BIS(460, 1421);
  LINIE_VON(508, 500);
  LINIE_BIS(508, 1421);
  LINIE_VON(2, 1120);
  LINIE_BIS(60, 1120);
  LINIE_VON(555, 1);
  LINIE_BIS(555, 1421);
  LINIE_VON(460, 650);
  LINIE_BIS(555, 650);
  LINIE_VON(665, 1);
  LINIE_BIS(665, 1421);
  LINIE_VON(750, 1);
  LINIE_BIS(750, 1421);
  LINIE_VON(2, 500);
  LINIE_BIS(835, 500);
  LINIE_VON(2, 800);
  LINIE_BIS(60, 800);
  LINIE_VON(2, 1310);
  LINIE_BIS(30, 1310);
  LINIE_VON(555, 978);
  LINIE_BIS(665, 978);
  LINIE_VON(30, 1225);
  LINIE_BIS(60, 1225);
  LINIE_VON(30, 960);
  LINIE_BIS(60, 960);
  return;
}
async function P3_8314() {
  let pc = 0;
  for (;;) switch (pc) {
  case 0:
    await P10_7604();
    if (g.v1358 === 0) { pc = 0x832A; continue; }
    pc = 0x8610; continue;
  case 0x832A:
    await P3_8128();
    COLOR(g.FarbeDunkelrot);
    await SCHRIFT(0, 700, 0, 22, 0, 1);
    if (!((g.v136c === 0) && (g.v1368 === 0))) { pc = 0x8398; continue; }
    TEXT(10, 5, "Aufstellung");
    TEXT(300, 5, "Kraft:");
    pc = 0x83F6; continue;
  case 0x8398:
    if (!((g.v1370 === 1) && (g.v1368 === 1))) { pc = 0x83D5; continue; }
    TEXT(60, 5, "Spieler abwerben");
    pc = 0x8424; continue;
  case 0x83D5:
    if (g.v1368 !== 1) { pc = 0x83F8; continue; }
    TEXT(60, 5, "Spieler verkaufen");
  case 0x83F6:
    pc = 0x8424; continue;
  case 0x83F8:
    if (g.v136c !== 1) { pc = 0x8424; continue; }
    TEXT(60, 5, "Vertrag verlängern");
    SETMOUSE(400, 500);
  case 0x8424:
    COLOR(g.FarbeBlau);
    TEXT(840, 6, "Speichern o.Nachfrage");
    TEXT(1140, 6, "Eintrittspreis");
    TEXT(1360, 6, MKI$(11566));
    TEXT(816, 36, "Ausrichtung:");
    TEXT(1140, 36, "Taktik:");
    TEXT(1340, 5, STR$(g.Eintritt[g.AktSpieler]));
    TEXT(995, 36, g.Taktik$[g.AktSpieler]);
    if (!((g.AnzahlAufgestellt[g.AktSpieler] >= 12) || (g.AnzahlAufgestellt[g.AktSpieler] < 11))) { pc = 0x851C; continue; }
    COLOR(g.FarbeDunkelrot);
    pc = 0x8526; continue;
  case 0x851C:
    COLOR(g.FarbeBlau);
  case 0x8526:
    TEXT(530, 5, STR$(g.AnzahlAufgestellt[g.AktSpieler]) + " Spieler aufgestellt ");
    COLOR(g.FarbeBlau);
    TEXT(530, 36, STR$(g.A17c0[g.AktSpieler]) + " Trainingslager");
    TEXT(1250, 36, "           ");
    TEXT(1250, 36, g.SpielweiseT$[g.AktSpieler]);
    TEXT(4, 36, MKL$(1868983881));
    TEXT(60, 36, "Spieler     Stärke Kraft Technik  Tore");
    if (g.AbwehrSumme[g.AktSpieler] < 1) { pc = 0x860D; continue; }
    await P4_312C();
  case 0x860D:
    pc = 0x86CE; continue;
  case 0x8610:
    COLOR(0);
    DEFFILL(8);
    PBOX(5, 2, 850, 470);
    LINIE_VON(105, 7);
    LINIE_BIS(105, 849);
    LINIE_VON(221, 7);
    LINIE_BIS(221, 849);
    LINIE_VON(342, 7);
    LINIE_BIS(342, 849);
    COLOR(g.FarbeDunkelrot);
    await SCHRIFT(0, 700, 0, 32, 0, 1);
    TEXT(230, 7, " Trainings - Lager  ");
    COLOR(g.FarbeBlau);
    await SCHRIFT(0, 700, 0, 22, 0, 1);
    TEXT(60, 37, "Spieler    Stärke Kraft  Technik  Trainingsart        Resultat");
  case 0x86CE:
    COLOR(g.FarbeDunkelrot);
    TEXT(20, 63, CHR$(84));
    TEXT(20, 107, CHR$(65));
    TEXT(20, 226, CHR$(77));
    TEXT(20, 350, CHR$(83));
    COLOR(0);
    if (g.v1358 === 0) { pc = 0x8737; continue; }
    pc = 0x8E97; continue;
  case 0x8737:
    DEFFILL(8);
    await SCHRIFT(0, 700, 0, 36, 0, 1);
    if (!((g.WeltTag === 0) && ((g.EuropaTag === 0) && (g.DFBTag === 0)))) { pc = 0x87E7; continue; }
    TEXT(680, 68, STR$(g.Spieltag) + ".Spieltag der " + STR$(g.LigaVon[g.AktSpieler]) + ".Bundesliga");
    pc = 0x8A9F; continue;
  case 0x87E7:
    if (g.DFBTag === 1) { pc = 0x87F1; continue; }
    pc = 0x88D0; continue;
  case 0x87F1:
    if (HI(g.DFBTag) === 0) { pc = 0x87FB; continue; }
    pc = 0x88D0; continue;
  case 0x87FB:
    g.v13ec = g.v150c;
    if (g.v150c < 17) { pc = 0x883F; continue; }
    TEXT(680, 68, STR$(g.v1510) + ".Runde  D F B - P O K A L");
    pc = 0x88A9; continue;
  case 0x883F:
    if (g.v150c !== 16) { pc = 0x8863; continue; }
    TEXT(680, 68, "DFB - Pokal Achtel-Finale");
    pc = 0x88CD; continue;
  case 0x8863:
    if (g.v150c !== 8) { pc = 0x8887; continue; }
    TEXT(680, 68, "DFB - Pokal Viertel-Finale");
    pc = 0x88CD; continue;
  case 0x8887:
    if (g.v150c !== 4) { pc = 0x88AB; continue; }
    TEXT(680, 68, "DFB - Pokal       Halb - Finale");
  case 0x88A9:
    pc = 0x88CD; continue;
  case 0x88AB:
    if (g.v150c !== 2) { pc = 0x88CD; continue; }
    TEXT(760, 68, "DFB - Pokal - Endspiel");
  case 0x88CD:
    pc = 0x8A9F; continue;
  case 0x88D0:
    if (g.EuropaTag === 1) { pc = 0x88DA; continue; }
    pc = 0x89B9; continue;
  case 0x88DA:
    if (HI(g.EuropaTag) === 0) { pc = 0x88E4; continue; }
    pc = 0x89B9; continue;
  case 0x88E4:
    g.v13ec = g.v1518;
    if (g.v1518 < 17) { pc = 0x8928; continue; }
    TEXT(750, 68, STR$(g.v151c) + ".Runde Europa - Pokal");
    pc = 0x8992; continue;
  case 0x8928:
    if (g.v1518 !== 16) { pc = 0x894C; continue; }
    TEXT(640, 68, "Europa - Pokal    Achtel - Finale");
    pc = 0x89B6; continue;
  case 0x894C:
    if (g.v1518 !== 8) { pc = 0x8970; continue; }
    TEXT(640, 68, "Europa - Pokal   Viertel - Finale");
    pc = 0x89B6; continue;
  case 0x8970:
    if (g.v1518 !== 4) { pc = 0x8994; continue; }
    TEXT(640, 68, "Europa - Pokal      Halb - Finale");
  case 0x8992:
    pc = 0x89B6; continue;
  case 0x8994:
    if (g.v1518 !== 2) { pc = 0x89B6; continue; }
    TEXT(730, 68, "Europa - Pokal - Endspiel");
  case 0x89B6:
    pc = 0x8A9F; continue;
  case 0x89B9:
    if (g.WeltTag === 1) { pc = 0x89C3; continue; }
    pc = 0x8A9F; continue;
  case 0x89C3:
    if (HI(g.WeltTag) === 0) { pc = 0x89CD; continue; }
    pc = 0x8A9F; continue;
  case 0x89CD:
    g.v13ec = g.v1520;
    if (g.v1518 < 17) { pc = 0x8A11; continue; }
    TEXT(750, 68, STR$(g.v151c) + ".Runde  Welt - Pokal");
    pc = 0x8A7B; continue;
  case 0x8A11:
    if (g.v1518 !== 16) { pc = 0x8A35; continue; }
    TEXT(640, 68, "Welt - Pokal      Achtel - Finale");
    pc = 0x8A9F; continue;
  case 0x8A35:
    if (g.v1518 !== 8) { pc = 0x8A59; continue; }
    TEXT(640, 68, "Welt - Pokal     Viertel - Finale");
    pc = 0x8A9F; continue;
  case 0x8A59:
    if (g.v1518 !== 4) { pc = 0x8A7D; continue; }
    TEXT(640, 68, "Welt - Pokal        Halb - Finale");
  case 0x8A7B:
    pc = 0x8A9F; continue;
  case 0x8A7D:
    if (g.v1518 !== 2) { pc = 0x8A9F; continue; }
    TEXT(730, 68, "Welt - Pokal      Endspiel");
  case 0x8A9F:
    await SCHRIFT(0, 700, 0, 48, 0, 1);
    COLOR(g.FarbeBlau);
    if (!((g.WeltTag === 0) && ((g.EuropaTag === 0) && (g.DFBTag === 0)))) { pc = 0x8B11; continue; }
    TEXT(855, 167, "P l a t z");
    pc = 0x8B73; continue;
  case 0x8B11:
    if (g.DFBTag !== 1) { pc = 0x8B36; continue; }
    TEXT(855, 167, "Platz/Liga");
    pc = 0x8B73; continue;
  case 0x8B36:
    if (!((g.WeltTag === 1) || (g.EuropaTag === 1))) { pc = 0x8B73; continue; }
    TEXT(855, 167, "N a t i o n");
  case 0x8B73:
    TEXT(825, 226, "S y s t e m");
    TEXT(800, 288, "S t a d i o n");
    TEXT(815, 345, "Abwehrstärke");
    TEXT(820, 405, "Sturmstärke");
    await SCHRIFT(0, 700, 0, 32, 0, 1);
    TEXT(680, 470, "Kapital  in Euro :");
    TEXT(680, 517, "Schulden in Euro :");
    TEXT(100, 493, "Über die Rotation!");
    TEXT(65, 593, "Bedienungs-Anleitung!");
    TEXT(55, 693, "Technische Beschreibung");
    await SCHRIFT(0, 700, 0, 36, 0, 1);
    TEXT(15, 775, "Stadion  Steuer  Finanzen");
    TEXT(525, 775, "Letztes Spiel    Letzter Spieltag    Team-Info");
    TEXT(525, 690, "Manager Score   Manager-Bilanz  Man.-Rangliste");
    COLOR(0);
    LINIE_VON(665, 806);
    LINIE_BIS(750, 806);
    LINIE_VON(665, 1110);
    LINIE_BIS(750, 1110);
    LINIE_VON(750, 166);
    LINIE_BIS(835, 166);
    LINIE_VON(750, 320);
    LINIE_BIS(835, 320);
    LINIE_VON(750, 806);
    LINIE_BIS(835, 806);
    LINIE_VON(750, 1193);
    LINIE_BIS(835, 1193);
    COLOR(g.FarbeBlau);
    await SCHRIFT(0, 700, 0, 22, 0, 1);
    TEXT(530, 463, "Maximal");
    TEXT(530, 484, "Tilgen:");
    TEXT(530, 510, "Maximaler");
    TEXT(530, 530, "Kredit:");
    g.v164c$ = STR$(g.Kapital[g.AktSpieler]);
    await P8_4AE4(g.Kapital[g.AktSpieler]);
    await SCHRIFT(0, 700, 0, 32, 0, 1);
    TEXT(1050, 470, g.v164c$);
    g.v164c$ = STR$(g.Schulden[g.AktSpieler]);
    await P8_4AE4(g.Schulden[g.AktSpieler]);
    TEXT(1050, 515, g.v164c$);
    RESTORE(0x3AB4);
    if (!((g.WeltTag === 0) && ((g.EuropaTag === 0) && (g.DFBTag === 0)))) { pc = 0x8E97; continue; }
    g.v13e4 = (g.Spieltag * 16) - 16;
    g.v13ec = g.v13e4 + 16;
  case 0x8E97:
    SETMOUSE(250, 290);
    COLOR(0);
    return;
  default: throw new Error("Sprungziel " + pc);
  }
}
async function M_Aufstellung_Verkauf_Vertrag() {
  let pc = 0;
  for (;;) switch (pc) {
  case 0:
    if (g.Spieltag < 31) { pc = 0x0030; continue; }
    g.v1634$ = "Das Spieljahr ist zu Ende, man kann Tabellen";
    g.v1638$ = "und sonstige Informationen abfragen.";
    await P10_7142();
    pc = 0x303E; continue;
  case 0x0030:
    SETMOUSE(710, 465);
    if (!((g.v1358 === 0) && ((g.DFBTag === 1) && (g.DFBDabei[g.LigaVon[g.AktSpieler]][g.NrVon[g.AktSpieler]] === 0)))) { pc = 0x00D1; continue; }
    g.v0444 = (await ALERT(1, " |     Leider sind Sie im  '  P O K A L   '  ausgeschieden !|  ", 1, " ohhh..."));
    g.v1308 = g.v0444;
    pc = 0x303E; continue;
  case 0x00D1:
    if (!((g.v1358 === 0) && ((g.EuropaTag === 1) && (g.EuropaDabei[g.LigaVon[g.AktSpieler]][g.NrVon[g.AktSpieler]] === 0)))) { pc = 0x0167; continue; }
    g.v0444 = (await ALERT(1, " |      Achtung !  Keine Pokal-Teilnahme|  ", 1, " ohhh..."));
    g.v1308 = g.v0444;
    pc = 0x303E; continue;
  case 0x0167:
    if (!((g.v1358 === 0) && ((g.WeltTag === 1) && (g.WeltDabei[g.LigaVon[g.AktSpieler]][g.NrVon[g.AktSpieler]] === 0)))) { pc = 0x01FD; continue; }
    g.v0444 = (await ALERT(1, " |     Achtung !  Keine Pokal-Teilnahme|  ", 1, " ohhh..."));
    g.v1308 = g.v0444;
    pc = 0x303E; continue;
  case 0x01FD:
    await MANNSCHAFTSSTAERKE();
    await P3_8314();
    await P4_312C();
    await P4_3F70();
  case 0x0211:
    await P4_35D4();
    if (g.v1358 !== 1) { pc = 0x0227; continue; }
    pc = 0x302E; continue;
  case 0x0227:
    if (g.v14bc !== 1) { pc = 0x028B; continue; }
    PBOX(1, 60, 500, 460);
    LINIE_VON(105, 2);
    LINIE_BIS(105, 500);
    LINIE_VON(220, 2);
    LINIE_BIS(220, 500);
    LINIE_VON(340, 2);
    LINIE_BIS(340, 500);
    await P4_35D4();
  case 0x028B:
    g.v1354 = 0;
    g.v1544 = 0;
    g.v14bc = 0;
    g.v1408 = 0;
  case 0x02A5:
    await SCORE_BERECHNEN();
    await SCHRIFT(0, 700, 0, 22, 0, 1);
    g.v1438 = (idiv(g.Score, 20)) * 1000000;
    g.Score = 0;
    await P10_766E();
    COLOR(g.FarbeBlau);
    g.v141c = (idiv(g.v139c - 61, 17)) + 1;
    if ((g.v136c === 0) && (((((((g.v1398 < 1422) && (g.v1398 >= 1311)) && (g.v139c >= 1)) && (g.v139c < 31)) && (g.v1354 === 1)) && (g.v1368 === 0)) && (g.v1408 === 0))) { pc = 0x03DA; continue; }
    pc = 0x0555; continue;
  case 0x03DA:
    g.Eintritt[g.AktSpieler] = g.Eintritt[g.AktSpieler] + 10;
    if (!((g.WeltTag === 1) || (g.EuropaTag === 1))) { pc = 0x0450; continue; }
    if (g.Eintritt[g.AktSpieler] < 70) { pc = 0x0490; continue; }
    g.Eintritt[g.AktSpieler] = 40;
    pc = 0x0490; continue;
  case 0x0450:
    if (g.DFBTag !== 1) { pc = 0x0492; continue; }
    if (g.Eintritt[g.AktSpieler] < 60) { pc = 0x04DE; continue; }
    g.Eintritt[g.AktSpieler] = 30;
  case 0x0490:
    pc = 0x04DE; continue;
  case 0x0492:
    if (g.LigaVon[g.AktSpieler] !== 1) { pc = 0x04E0; continue; }
    if (g.Eintritt[g.AktSpieler] < 50) { pc = 0x052E; continue; }
    g.Eintritt[g.AktSpieler] = 30;
  case 0x04DE:
    pc = 0x052E; continue;
  case 0x04E0:
    if (g.LigaVon[g.AktSpieler] !== 2) { pc = 0x052E; continue; }
    if (g.Eintritt[g.AktSpieler] < 40) { pc = 0x052E; continue; }
    g.Eintritt[g.AktSpieler] = 20;
  case 0x052E:
    TEXT(1340, 5, STR$(g.Eintritt[g.AktSpieler]));
    pc = 0x1FA7; continue;
  case 0x0555:
    if ((g.v136c === 0) && (((((((g.v1398 < 1420) && (g.v1398 >= 1226)) && (g.v139c >= 31)) && (g.v139c < 61)) && (g.v1354 === 1)) && (g.v1368 === 0)) && (g.v1408 === 0))) { pc = 0x0617; continue; }
    pc = 0x0754; continue;
  case 0x0617:
    if (g.Spielweise[g.AktSpieler] !== 0) { pc = 0x0669; continue; }
    COLOR(g.FarbeDunkelrot);
    g.SpielweiseT$[g.AktSpieler] = "Kämpferisch";
    g.Spielweise[g.AktSpieler] = 1;
    pc = 0x06BC; continue;
  case 0x0669:
    if (g.Spielweise[g.AktSpieler] !== 1) { pc = 0x06BE; continue; }
    COLOR(g.FarbeRot);
    g.SpielweiseT$[g.AktSpieler] = "Hart       ";
    g.Spielweise[g.AktSpieler] = 2;
  case 0x06BC:
    pc = 0x0712; continue;
  case 0x06BE:
    if (g.Spielweise[g.AktSpieler] !== 2) { pc = 0x0712; continue; }
    COLOR(g.FarbeBlau);
    g.SpielweiseT$[g.AktSpieler] = "Technisch  ";
    g.Spielweise[g.AktSpieler] = 0;
  case 0x0712:
    TEXT(1250, 35, "           ");
    TEXT(1250, 35, g.SpielweiseT$[g.AktSpieler]);
    COLOR(0);
    await MANNSCHAFTSSTAERKE();
    await P4_312C();
    pc = 0x1FA7; continue;
  case 0x0754:
    if ((g.v1408 === 0) && (((((g.v1398 < 1120) && (g.v1398 >= 941)) && (g.v139c >= 31)) && (g.v139c < 61)) && (g.v1354 === 1))) { pc = 0x07EA; continue; }
    pc = 0x08E5; continue;
  case 0x07EA:
    COLOR(g.FarbeDunkelrot);
    TEXT(995, 36, "         ");
    if (!(g.Taktik$[g.AktSpieler] === "Normal")) { pc = 0x0843; continue; }
    g.Taktik$[g.AktSpieler] = "Offensiv";
    pc = 0x08B7; continue;
  case 0x0843:
    if (!(g.Taktik$[g.AktSpieler] === "Offensiv")) { pc = 0x087E; continue; }
    g.Taktik$[g.AktSpieler] = "Defensiv";
    pc = 0x08B7; continue;
  case 0x087E:
    if (!(g.Taktik$[g.AktSpieler] === "Defensiv")) { pc = 0x08B7; continue; }
    g.Taktik$[g.AktSpieler] = "Normal";
  case 0x08B7:
    TEXT(995, 36, g.Taktik$[g.AktSpieler]);
    COLOR(0);
    await MANNSCHAFTSSTAERKE();
    await P4_312C();
    pc = 0x1FA7; continue;
  case 0x08E5:
    if ((g.Kapital[g.AktSpieler] >= 1) && ((((((g.v1398 >= 501) && (g.v1354 === 1)) && (g.v1398 < 650)) && (g.v139c >= 461)) && (g.v139c < 508)) && (g.Schulden[g.AktSpieler] >= 1))) { pc = 0x09B1; continue; }
    pc = 0x0AE3; continue;
  case 0x09B1:
    if (g.Kapital[g.AktSpieler] >= g.Schulden[g.AktSpieler]) { pc = 0x0A1E; continue; }
    g.Schulden[g.AktSpieler] = g.Schulden[g.AktSpieler] - g.Kapital[g.AktSpieler];
    g.Kapital[g.AktSpieler] = 0;
    pc = 0x0A89; continue;
  case 0x0A1E:
    if (g.Kapital[g.AktSpieler] <= g.Schulden[g.AktSpieler]) { pc = 0x0A8B; continue; }
    g.Kapital[g.AktSpieler] = g.Kapital[g.AktSpieler] - g.Schulden[g.AktSpieler];
    g.Schulden[g.AktSpieler] = 0;
  case 0x0A89:
    pc = 0x0AD1; continue;
  case 0x0A8B:
    if ((g.Kapital[g.AktSpieler] ^ g.Schulden[g.AktSpieler]) !== 0) { pc = 0x0AD1; continue; }
    g.Kapital[g.AktSpieler] = 0;
  case 0x0AD1:
    COLOR(g.FarbeBlau);
    await P4_304A();
    pc = 0x1FA7; continue;
  case 0x0AE3:
    if (!((g.Schulden[g.AktSpieler] < g.v1438) && (((((g.v1398 >= 501) && (g.v1354 === 1)) && (g.v1398 < 650)) && (g.v139c >= 509)) && (g.v139c < 555)))) { pc = 0x0C04; continue; }
    g.v143c = g.v1438 - g.Schulden[g.AktSpieler];
    g.Schulden[g.AktSpieler] = g.Schulden[g.AktSpieler] + g.v143c;
    g.Kapital[g.AktSpieler] = g.Kapital[g.AktSpieler] + g.v143c;
    g.v143c = 0;
    g.v1438 = 0;
    await P4_304A();
    pc = 0x1FA7; continue;
  case 0x0C04:
    if (!((g.v1368 === 1) && (((((g.v1398 < 1420) && (g.v1398 >= 979)) && (g.v139c >= 546)) && (g.v139c < 665)) && (g.v1354 === 1)))) { pc = 0x0CD8; continue; }
    g.v1354 = 2;
    g.v1408 = 0;
    g.v141c = 24;
    await P9_0000();
    if (g.v14bc !== 1) { pc = 0x0CD5; continue; }
    await MANNSCHAFTSSTAERKE();
    await P4_312C();
    await P4_35D4();
  case 0x0CD5:
    pc = 0x1FA7; continue;
  case 0x0CD8:
    if (!((g.v1368 === 0) && (((((g.v1398 < 1420) && (g.v1398 >= 979)) && (g.v139c >= 546)) && (g.v139c < 665)) && (g.v1354 === 1)))) { pc = 0x0DE2; continue; }
    g.v1354 = 2;
    if (g.v136c !== 1) { pc = 0x0D8E; continue; }
    g.v1408 = 0;
    pc = 0x0D99; continue;
  case 0x0D8E:
    g.v1408 = 1;
  case 0x0D99:
    g.v141c = 24;
    await P9_0000();
    if (g.v1548 !== 1) { pc = 0x0DD7; continue; }
    if (g.v154a !== 0) { pc = 0x0DD7; continue; }
    PBOX(978, 555, 1422, 665);
    await MANNSCHAFTSSTAERKE();
    await P4_312C();
    await P4_35D4();
  case 0x0DD7:
    g.v1548 = 0;
    g.v154a = 0;
    pc = 0x1FA7; continue;
  case 0x0DE2:
    if (!((g.v1354 === 1) && ((((g.v1398 < 1120) && (g.v1398 >= 801)) && (g.v139c >= 3)) && (g.v139c < 31)))) { pc = 0x0EDC; continue; }
    pc = 0x0EC0; continue;
    SETMOUSE(720, 480);
    g.v0444 = (await ALERT(2, "  |    Absichern geht nur,| |     wenn der 1.Spieler am Zug ist....", 1, MKI$(19279)));
    g.v1308 = g.v0444;
    pc = 0x0ED9; continue;
  case 0x0EC0:
    g.Wahl = 1;
    await M_Speichern();
  case 0x0ED9:
    pc = 0x1FA7; continue;
  case 0x0EDC:
    if ((g.v1354 === 1) && ((((g.v1398 < 1310) && (g.v1398 >= 1121)) && (g.v139c >= 3)) && (g.v139c < 31))) { pc = 0x0F5C; continue; }
    pc = 0x108A; continue;
  case 0x0F5C:
    g.v15f4 = GET(0, 0, g.FensterBreite, g.FensterHoehe);
    COLOR(0);
    PBOX(175, 162, 1220, 520);
    await SCHRIFT(0, 700, 0, 32, 0, 1);
    COLOR(g.FarbeDunkelrot);
    TEXT(200, 190, "Eintrittspreise richten sich nach den Spielpaarungen. Wenn");
    TEXT(200, 220, "z.B. die Mannschaft mit Platz 3 gegen Platz 11 (bis 14)");
    TEXT(200, 250, "spielt, kann man den Höchstbetrag verlangen. Oder wenn");
    TEXT(200, 280, "Platz 12 gegen Platz 14 (26) spielt, also Abstiegskampf.");
    TEXT(200, 310, "Bei Begegnungen im Mittelfeld z.B. Platz 8 gegen Platz 9");
    TEXT(200, 340, "kann man nur 20.-Euro oder 1.Liga nur 30.-Euro verlangen.");
    TEXT(200, 370, "Sonst bleiben die Zuschauer weg. Man braucht also nur die");
    TEXT(200, 400, "Plätze zusammenzählen. Im Bereich 15 - 25 kann man also");
    TEXT(200, 430, "nie den Höchstbetrag verlangen! Also immer schön aufpassen,");
    TEXT(200, 460, "sonst ist die gute Kohle weg!! Na denn, viel Spaß!!!!");
    COLOR(0);
    await P10_766E();
    await P1_0D86();
    pc = 0x1FA7; continue;
  case 0x108A:
    if ((g.v1354 === 1) && ((((g.v1398 < 1225) && (g.v1398 >= 1121)) && (g.v139c >= 31)) && (g.v139c < 61))) { pc = 0x110A; continue; }
    pc = 0x1238; continue;
  case 0x110A:
    g.v15f4 = GET(0, 0, g.FensterBreite, g.FensterHoehe);
    COLOR(0);
    PBOX(175, 162, 1230, 520);
    await SCHRIFT(0, 700, 0, 32, 0, 1);
    COLOR(g.FarbeDunkelrot);
    TEXT(200, 190, "Bei der Einstellung Technisch werden die Spieler für einen");
    TEXT(200, 220, "Tag verletzt oder gesperrt. Bei der Einstellung Kämpferisch");
    TEXT(200, 250, "können die Spieler bis zu 2 Tage gesperrt oder verletzt");
    TEXT(200, 280, "werden. Bei Hart kann die Sperre oder die Verletzung bis");
    TEXT(200, 310, "zu 3 Tage dauern. Da die Spieler bei Verletzungen auch an");
    TEXT(200, 340, "Kraft verlieren, sollte man genau überlegen, ob es sich");
    TEXT(200, 370, "lohnt, dieses Spiel unbedingt gewinnen zu wollen. Da es ja");
    TEXT(200, 400, "keine Garantie gibt, dass man es auch gewinnt. Es ist halt");
    TEXT(200, 430, "die Chance größer.");
    TEXT(200, 460, "                          Also viel Spaß!!!!");
    COLOR(0);
    await P10_766E();
    await P1_0D86();
    pc = 0x1FA7; continue;
  case 0x1238:
    if ((g.v1354 === 1) && ((((g.v1398 < 960) && (g.v1398 >= 801)) && (g.v139c >= 31)) && (g.v139c < 61))) { pc = 0x12B8; continue; }
    pc = 0x13E6; continue;
  case 0x12B8:
    g.v15f4 = GET(0, 0, g.FensterBreite, g.FensterHoehe);
    COLOR(0);
    PBOX(175, 162, 1230, 520);
    await SCHRIFT(0, 700, 0, 32, 0, 1);
    COLOR(g.FarbeDunkelrot);
    TEXT(200, 190, "Bei der Einstellung Offensiv bekommt die Mannschaft");
    TEXT(200, 220, "im Sturm einen Punkt dazu. In der Verteidigung einen");
    TEXT(200, 250, "Punkt abgezogen.");
    TEXT(200, 280, "Bei der Einstellung Defensiv bekommt die Mannschaft");
    TEXT(200, 310, "im Sturm einen Punkt abgezogen. In der Verteidigung");
    TEXT(200, 340, "einen Punkt dazu.");
    TEXT(200, 370, "Dadurch kann man variabler spielen. Es gibt natürlich");
    TEXT(200, 400, "keine Garantie, dass man deshalb auch gewinnt.");
    TEXT(200, 430, "Es wird dadurch einfach die Chance größer.");
    TEXT(200, 460, "                          Also viel Spaß!!!!");
    COLOR(0);
    await P10_766E();
    await P1_0D86();
    pc = 0x1FA7; continue;
  case 0x13E6:
    if ((g.v1354 === 1) && ((((g.v1398 < 501) && (g.v1398 >= 1)) && (g.v139c >= 461)) && (g.v139c < 555))) { pc = 0x1466; continue; }
    pc = 0x158D; continue;
  case 0x1466:
    g.v15f4 = GET(0, 0, g.FensterBreite, g.FensterHoehe);
    PBOX(330, 160, 950, 520);
    COLOR(g.FarbeDunkelrot);
    await SCHRIFT(0, 700, 0, 32, 0, 1);
    TEXT(350, 190, "Fußball wird immer härter. Man be-");
    TEXT(350, 220, "nötigt einen großen Spielerkader,");
    TEXT(350, 250, "um mit konstanter Leistung durch");
    TEXT(350, 280, "die Saison zu kommen. Rotieren");
    TEXT(350, 310, "ist nicht mehr wegzudenken. Also");
    TEXT(350, 340, "wechseln Sie Ihre Spieler richtig");
    TEXT(350, 370, "aus und ein. Aber gut achtgeben,");
    TEXT(350, 400, "damit auch so viele Spieler wie");
    TEXT(350, 430, "möglich innerhalb einer Saison");
    TEXT(350, 460, "an Spielstärke zugewinnen.");
    COLOR(0);
    await P10_766E();
    await P1_0D86();
    pc = 0x1FA7; continue;
  case 0x158D:
    if (!((g.v1354 === 1) && ((((g.v1398 < 501) && (g.v1398 >= 1)) && (g.v139c >= 556)) && (g.v139c < 665)))) { pc = 0x1612; continue; }
    await M_Anleitung();
    pc = 0x1FA7; continue;
  case 0x1612:
    if ((g.v1354 === 1) && ((((g.v1398 < 501) && (g.v1398 >= 1)) && (g.v139c >= 666)) && (g.v139c < 750))) { pc = 0x1692; continue; }
    pc = 0x1849; continue;
  case 0x1692:
    await zeigeSeite("Technische Beschreibung", "Anleitung_Technik.html"); g.v1354 = 0;
    pc = 0x1FA7; continue;
  case 0x1849:
    if (!(((g.v136c === 0) && (g.v1368 === 0)) && (((((g.v139c < 460) && (g.v139c >= 61)) && (g.v1398 >= 3)) && (g.v1398 < 59)) && (g.v1354 === 1)))) { pc = 0x18FD; continue; }
    g.v1408 = 1;
    pc = 0x1FA7; continue;
  case 0x18FD:
    if ((g.v1354 === 1) && ((((g.v1398 < 167) && (g.v1398 >= 2)) && (g.v139c >= 751)) && (g.v139c < 825))) { pc = 0x197D; continue; }
    pc = 0x1A49; continue;
  case 0x197D:
    g.v15f4 = GET(0, 0, g.FensterBreite, g.FensterHoehe);
    await M_Stadion();
    await P1_0D86();
    await P4_304A();
    COLOR(g.FarbeDunkelrot);
    await SCHRIFT(0, 700, 0, 48, 0, 1);
    if (g.v13b4 !== 1) { pc = 0x1A05; continue; }
    if (g.v13b6 !== 0) { pc = 0x1A05; continue; }
    TEXT(600, 286, punkte(g.Stadion[g.LigaVon[g.AktSpieler]][g.NrVon[g.AktSpieler]]).padStart(7));
    pc = 0x1A3E; continue;
  case 0x1A05:
    TEXT(1165, 286, punkte(g.Stadion[g.LigaVon[g.AktSpieler]][g.NrVon[g.AktSpieler]]).padStart(7));
  case 0x1A3E:
    g.v1354 = 0;
    pc = 0x1FA7; continue;
  case 0x1A49:
    if (!((g.v1354 === 1) && ((((g.v1398 < 806) && (g.v1398 >= 501)) && (g.v139c >= 666)) && (g.v139c < 750)))) { pc = 0x1AEF; continue; }
    g.v15f4 = GET(0, 0, g.FensterBreite, g.FensterHoehe);
    await M_Managerscore();
    await P1_0D86();
    g.v1354 = 0;
    pc = 0x1FA7; continue;
  case 0x1AEF:
    if (!((g.v1354 === 1) && ((((g.v1398 < 1110) && (g.v1398 >= 807)) && (g.v139c >= 666)) && (g.v139c < 750)))) { pc = 0x1B95; continue; }
    g.v15f4 = GET(0, 0, g.FensterBreite, g.FensterHoehe);
    await M_ManagerBilanz();
    await P1_0D86();
    g.v1354 = 0;
    pc = 0x1FA7; continue;
  case 0x1B95:
    if (!((g.v1354 === 1) && ((((g.v1398 < 1422) && (g.v1398 >= 1111)) && (g.v139c >= 666)) && (g.v139c < 750)))) { pc = 0x1C3B; continue; }
    g.v15f4 = GET(0, 0, g.FensterBreite, g.FensterHoehe);
    await M_ManagerRangliste();
    await P1_0D86();
    g.v1354 = 0;
    pc = 0x1FA7; continue;
  case 0x1C3B:
    if (!((g.v1354 === 1) && ((((g.v1398 < 320) && (g.v1398 >= 167)) && (g.v139c >= 751)) && (g.v139c < 825)))) { pc = 0x1CE1; continue; }
    g.v15f4 = GET(0, 0, g.FensterBreite, g.FensterHoehe);
    await M_SteuerInfo();
    await P1_0D86();
    g.v1354 = 0;
    pc = 0x1FA7; continue;
  case 0x1CE1:
    if (!((g.v1354 === 1) && ((((g.v1398 < 500) && (g.v1398 >= 321)) && (g.v139c >= 751)) && (g.v139c < 825)))) { pc = 0x1D87; continue; }
    g.v15f4 = GET(0, 0, g.FensterBreite, g.FensterHoehe);
    await M_Finanzen();
    await P1_0D86();
    g.v1354 = 0;
    pc = 0x1FA7; continue;
  case 0x1D87:
    if (!((g.v1354 === 1) && ((((g.v1398 < 806) && (g.v1398 >= 501)) && (g.v139c >= 751)) && (g.v139c < 825)))) { pc = 0x1E38; continue; }
    g.v15f4 = GET(0, 0, g.FensterBreite, g.FensterHoehe);
    await M_LetztesSpiel();
    await P1_0D86();
    SETMOUSE(250, 290);
    g.v1354 = 0;
    pc = 0x1FA7; continue;
  case 0x1E38:
    if (!((g.v1354 === 1) && ((((g.v1398 < 1193) && (g.v1398 >= 807)) && (g.v139c >= 751)) && (g.v139c < 825)))) { pc = 0x1EE9; continue; }
    g.v15f4 = GET(0, 0, g.FensterBreite, g.FensterHoehe);
    await M_LetzterSpieltag();
    await P1_0D86();
    SETMOUSE(250, 290);
    g.v1354 = 0;
    pc = 0x1FA7; continue;
  case 0x1EE9:
    if (!((g.v1354 === 1) && ((((g.v1398 < 1420) && (g.v1398 >= 1194)) && (g.v139c >= 751)) && (g.v139c < 825)))) { pc = 0x1FA7; continue; }
    g.v15f4 = GET(0, 0, g.FensterBreite, g.FensterHoehe);
    g.v1374 = 1;
    g.v1616 = 0;
    await M_TeamInfo();
    await P1_0D86();
    g.v1354 = 0;
    g.v1374 = 0;
    g.v1616 = 0;
  case 0x1FA7:
    if (g.v1354 !== 2) { pc = 0x1FB8; continue; }
    pc = 0x2038; continue;
  case 0x1FB8:
    if ((g.v1354 === 1) && ((((g.v139c < 460) && (g.v139c >= 61)) && (g.v1398 >= 4)) && (g.v1398 < 500))) { pc = 0x2038; continue; }
    pc = 0x02A5; continue;
  case 0x2038:
    if (g.v1354 !== 2) { pc = 0x2049; continue; }
    pc = 0x2575; continue;
  case 0x2049:
    if (!((((g.v1354 === 1) && (g.v1368 === 1)) || ((g.v1408 === 1) || ((g.v1354 === 1) && (g.v136c === 1)))) && (g.v141c < 3))) { pc = 0x2155; continue; }
    if (g.A1830[g.AktSpieler] < g.v141c) { pc = 0x20FF; continue; }
    await P9_0000();
    pc = 0x2152; continue;
  case 0x20FF:
    SETMOUSE(710, 470);
    g.v0444 = (await ALERT(1, " |       Siehst du hier einen Spieler....oh je|  ", 1, MKI$(25153)));
    g.v1308 = g.v0444;
    SETMOUSE(450, 400);
    g.v1354 = 5;
  case 0x2152:
    pc = 0x24A6; continue;
  case 0x2155:
    if ((((g.v1354 === 1) && (g.v1368 === 1)) || ((g.v1408 === 1) || ((g.v1354 === 1) && (g.v136c === 1)))) && (g.v141c < 10)) { pc = 0x21E6; continue; }
    pc = 0x2271; continue;
  case 0x21E6:
    if (g.A1840[g.AktSpieler] < (g.v141c - 3)) { pc = 0x221B; continue; }
    await P9_0000();
    pc = 0x226E; continue;
  case 0x221B:
    SETMOUSE(710, 470);
    g.v0444 = (await ALERT(1, "  |     Siehst du hier einen Spieler....oh je|  ", 1, MKI$(25153)));
    g.v1308 = g.v0444;
    SETMOUSE(450, 400);
    g.v1354 = 5;
  case 0x226E:
    pc = 0x24A6; continue;
  case 0x2271:
    if ((((g.v1354 === 1) && (g.v1368 === 1)) || ((g.v1408 === 1) || ((g.v1354 === 1) && (g.v136c === 1)))) && (g.v141c < 17)) { pc = 0x2302; continue; }
    pc = 0x238D; continue;
  case 0x2302:
    if (g.A1870[g.AktSpieler] < (g.v141c - 10)) { pc = 0x2337; continue; }
    await P9_0000();
    pc = 0x238A; continue;
  case 0x2337:
    SETMOUSE(710, 470);
    g.v0444 = (await ALERT(1, "  |     Siehst du hier einen Spieler....oh je|  ", 1, MKI$(25153)));
    g.v1308 = g.v0444;
    SETMOUSE(450, 400);
    g.v1354 = 5;
  case 0x238A:
    pc = 0x24A6; continue;
  case 0x238D:
    if ((((g.v1354 === 1) && (g.v1368 === 1)) || ((g.v1408 === 1) || ((g.v1354 === 1) && (g.v136c === 1)))) && (g.v141c < 24)) { pc = 0x241E; continue; }
    pc = 0x24A6; continue;
  case 0x241E:
    if (g.A1880[g.AktSpieler] < (g.v141c - 17)) { pc = 0x2453; continue; }
    await P9_0000();
    pc = 0x24A6; continue;
  case 0x2453:
    SETMOUSE(710, 470);
    g.v0444 = (await ALERT(1, "  |    Siehst du hier einen Spieler....oh je|  ", 1, MKI$(25153)));
    g.v1308 = g.v0444;
    SETMOUSE(450, 400);
    g.v1354 = 5;
  case 0x24A6:
    if (!((g.v1368 === 1) || ((g.v136c === 1) || (g.v1408 === 1)))) { pc = 0x24F9; continue; }
    g.v1408 = 0;
    g.v1354 = 0;
  case 0x24F9:
    if ((g.v1544 === 2) || ((((g.v139c < 460) && (g.v139c >= 61)) && (g.v1354 === 1)) || (g.v1544 === 1))) { pc = 0x2575; continue; }
    pc = 0x0227; continue;
  case 0x2575:
    if (!((g.v1354 === 5) || ((g.v1354 === 2) || (g.v1368 === 1)))) { pc = 0x25BD; continue; }
    pc = 0x3003; continue;
  case 0x25BD:
    await SCHRIFT(0, 700, 0, 20, 0, 1);
    if (HI(g.v141c) === HI(g.v141c)) { pc = 0x25E0; continue; }
    pc = 0x2EC5; continue;
  case 0x25E0:
    if (g.v141c === 1) { pc = 0x2617; continue; }
    if (g.v141c === 2) { pc = 0x2617; continue; }
    if (g.v141c < 4) { pc = 0x25F7; continue; }
    if (g.v141c > 9) { pc = 0x25F7; continue; }
    pc = 0x2815; continue;
  case 0x25F7:
    if (g.v141c < 11) { pc = 0x2604; continue; }
    if (g.v141c > 16) { pc = 0x2604; continue; }
    pc = 0x2A58; continue;
  case 0x2604:
    if (g.v141c < 18) { pc = 0x2611; continue; }
    if (g.v141c > 23) { pc = 0x2611; continue; }
    pc = 0x2C9B; continue;
  case 0x2611:
    pc = 0x2EC5; continue;
  case 0x2617:
    if ((g.v1408 === 0) && (g.Torhueter[g.AktSpieler][g.v141c][2] === 0)) { pc = 0x2649; continue; }
    pc = 0x279B; continue;
  case 0x2649:
    if (g.A1830[g.AktSpieler] >= g.v141c) { pc = 0x269E; continue; }
    g.v0444 = (await ALERT(1, "   |      Noch kein Spieler gekauft.|   ", 1, MKI$(27471)));
    g.v1308 = g.v0444;
    pc = 0x26FC; continue;
  case 0x269E:
    if (g.Torhueter[g.AktSpieler][g.v141c][3] !== 0) { pc = 0x26FE; continue; }
    SETMOUSE(710, 470);
    g.v0444 = (await ALERT(1, "  |    Den Spieler verkaufen| |    oder den Vertrag verlängern", 1, MKI$(27471)));
    g.v1308 = g.v0444;
    SETMOUSE(450, 400);
  case 0x26FC:
    pc = 0x2735; continue;
  case 0x26FE:
    if (g.Torhueter[g.AktSpieler][g.v141c][7] !== 0) { pc = 0x2737; continue; }
    if (g.v136c !== 0) { pc = 0x2799; continue; }
    g.Torhueter[g.AktSpieler][g.v141c][2] = 1;
  case 0x2735:
    pc = 0x2799; continue;
  case 0x2737:
    if (g.Torhueter[g.AktSpieler][g.v141c][7] < 1) { pc = 0x2799; continue; }
    SETMOUSE(710, 470);
    g.v0444 = (await ALERT(1, "  |     Der Spieler ist noch g e s p e r r t ......|  ", 1, MKI$(25153)));
    g.v1308 = g.v0444;
    SETMOUSE(450, 400);
  case 0x2799:
    pc = 0x27EC; continue;
  case 0x279B:
    if (!((g.v1408 === 0) && (g.Torhueter[g.AktSpieler][g.v141c][2] === 1))) { pc = 0x27EC; continue; }
    if (g.v136c !== 0) { pc = 0x27EC; continue; }
    g.Torhueter[g.AktSpieler][g.v141c][2] = 0;
  case 0x27EC:
    if (g.A1830[g.AktSpieler] < g.v141c) { pc = 0x2812; continue; }
    await P4_35D4();
  case 0x2812:
    pc = 0x2EC5; continue;
  case 0x2815:
    if ((g.v1408 === 0) && (g.Verteidiger[g.AktSpieler][g.v141c - 3][2] === 0)) { pc = 0x284A; continue; }
    pc = 0x29CB; continue;
  case 0x284A:
    if (g.A1840[g.AktSpieler] >= (g.v141c - 3)) { pc = 0x28C2; continue; }
    SETMOUSE(710, 470);
    g.v0444 = (await ALERT(1, "  |    Siehst du hier einen Spieler .....oh je|  ", 1, MKI$(25153)));
    g.v1308 = g.v0444;
    SETMOUSE(450, 400);
    pc = 0x2927; continue;
  case 0x28C2:
    if (g.Verteidiger[g.AktSpieler][g.v141c - 3][7] < 1) { pc = 0x2929; continue; }
    SETMOUSE(710, 470);
    g.v0444 = (await ALERT(1, "  |     Der Spieler ist noch g e s p e r r t .|  ", 1, MKI$(27471)));
    g.v1308 = g.v0444;
    SETMOUSE(450, 400);
  case 0x2927:
    pc = 0x298A; continue;
  case 0x2929:
    if (g.Verteidiger[g.AktSpieler][g.v141c - 3][3] !== 0) { pc = 0x298C; continue; }
    SETMOUSE(710, 470);
    g.v0444 = (await ALERT(1, " |      Den Spieler verkaufen| oder den Vertrag verlängern|  ", 1, MKI$(27471)));
    g.v1308 = g.v0444;
    SETMOUSE(450, 400);
  case 0x298A:
    pc = 0x29C9; continue;
  case 0x298C:
    if (g.Verteidiger[g.AktSpieler][g.v141c - 3][7] !== 0) { pc = 0x2A22; continue; }
    if (g.v136c !== 0) { pc = 0x2A22; continue; }
    g.Verteidiger[g.AktSpieler][g.v141c - 3][2] = 1;
  case 0x29C9:
    pc = 0x2A22; continue;
  case 0x29CB:
    if (!((g.v1408 === 0) && (g.Verteidiger[g.AktSpieler][g.v141c - 3][2] === 1))) { pc = 0x2A22; continue; }
    if (g.v136c !== 0) { pc = 0x2A22; continue; }
    g.Verteidiger[g.AktSpieler][g.v141c - 3][2] = 0;
  case 0x2A22:
    if (g.A1840[g.AktSpieler] < (g.v141c - 3)) { pc = 0x2A55; continue; }
    await P4_35D4();
  case 0x2A55:
    pc = 0x2EC5; continue;
  case 0x2A58:
    if ((g.v1408 === 0) && (g.Mittelfeld[g.AktSpieler][g.v141c - 10][2] === 0)) { pc = 0x2A8D; continue; }
    pc = 0x2C0E; continue;
  case 0x2A8D:
    if (g.A1870[g.AktSpieler] >= (g.v141c - 10)) { pc = 0x2B05; continue; }
    SETMOUSE(710, 470);
    g.v0444 = (await ALERT(1, "  |     Siehst du hier einen Spieler .....oh je|  ", 1, MKI$(25153)));
    g.v1308 = g.v0444;
    SETMOUSE(450, 400);
    pc = 0x2B6A; continue;
  case 0x2B05:
    if (g.Mittelfeld[g.AktSpieler][g.v141c - 10][7] < 1) { pc = 0x2B6C; continue; }
    SETMOUSE(710, 470);
    g.v0444 = (await ALERT(1, "  |    Der Spieler ist noch g e s p e r r t .|  ", 1, MKI$(27471)));
    g.v1308 = g.v0444;
    SETMOUSE(450, 400);
  case 0x2B6A:
    pc = 0x2BCD; continue;
  case 0x2B6C:
    if (g.Mittelfeld[g.AktSpieler][g.v141c - 10][3] !== 0) { pc = 0x2BCF; continue; }
    SETMOUSE(710, 470);
    g.v0444 = (await ALERT(1, "  |    Den Spieler verkaufen| |     oder den Vertrag verlängern.", 1, MKI$(27471)));
    g.v1308 = g.v0444;
    SETMOUSE(450, 400);
  case 0x2BCD:
    pc = 0x2C0C; continue;
  case 0x2BCF:
    if (g.Mittelfeld[g.AktSpieler][g.v141c - 10][7] !== 0) { pc = 0x2C65; continue; }
    if (g.v136c !== 0) { pc = 0x2C65; continue; }
    g.Mittelfeld[g.AktSpieler][g.v141c - 10][2] = 1;
  case 0x2C0C:
    pc = 0x2C65; continue;
  case 0x2C0E:
    if (!((g.v1408 === 0) && (g.Mittelfeld[g.AktSpieler][g.v141c - 10][2] === 1))) { pc = 0x2C65; continue; }
    if (g.v136c !== 0) { pc = 0x2C65; continue; }
    g.Mittelfeld[g.AktSpieler][g.v141c - 10][2] = 0;
  case 0x2C65:
    if (g.A1870[g.AktSpieler] < (g.v141c - 10)) { pc = 0x2C98; continue; }
    await P4_35D4();
  case 0x2C98:
    pc = 0x2EC5; continue;
  case 0x2C9B:
    if ((g.v1408 === 0) && (g.Stuermer[g.AktSpieler][g.v141c - 17][2] === 0)) { pc = 0x2CD0; continue; }
    pc = 0x2E3B; continue;
  case 0x2CD0:
    if (g.A1880[g.AktSpieler] >= (g.v141c - 17)) { pc = 0x2D32; continue; }
    g.v0444 = (await ALERT(1, "  |     Noch kein Spieler gekauft.|  ", 1, MKI$(27471)));
    g.v1308 = g.v0444;
    pc = 0x2D97; continue;
  case 0x2D32:
    if (g.Stuermer[g.AktSpieler][g.v141c - 17][7] < 1) { pc = 0x2D99; continue; }
    SETMOUSE(710, 470);
    g.v0444 = (await ALERT(1, "  |     Der Spieler ist noch g e s p e r r t .|  ", 1, MKI$(27471)));
    g.v1308 = g.v0444;
    SETMOUSE(450, 400);
  case 0x2D97:
    pc = 0x2DFA; continue;
  case 0x2D99:
    if (g.Stuermer[g.AktSpieler][g.v141c - 17][3] !== 0) { pc = 0x2DFC; continue; }
    SETMOUSE(710, 470);
    g.v0444 = (await ALERT(1, "  |     Den Spieler verkaufen| oder den Vertrag verlängern.| ", 1, MKI$(27471)));
    g.v1308 = g.v0444;
    SETMOUSE(450, 400);
  case 0x2DFA:
    pc = 0x2E39; continue;
  case 0x2DFC:
    if (g.Stuermer[g.AktSpieler][g.v141c - 17][7] !== 0) { pc = 0x2E92; continue; }
    if (g.v136c !== 0) { pc = 0x2E92; continue; }
    g.Stuermer[g.AktSpieler][g.v141c - 17][2] = 1;
  case 0x2E39:
    pc = 0x2E92; continue;
  case 0x2E3B:
    if (!((g.v1408 === 0) && (g.Stuermer[g.AktSpieler][g.v141c - 17][2] === 1))) { pc = 0x2E92; continue; }
    if (g.v136c !== 0) { pc = 0x2E92; continue; }
    g.Stuermer[g.AktSpieler][g.v141c - 17][2] = 0;
  case 0x2E92:
    if (g.A1880[g.AktSpieler] < (g.v141c - 17)) { pc = 0x2EC5; continue; }
    await P4_35D4();
  case 0x2EC5:
    if ((g.v1408 === 0) && (g.v1368 === 0)) { pc = 0x2EEC; continue; }
    pc = 0x2FB3; continue;
  case 0x2EEC:
    await MANNSCHAFTSSTAERKE();
    if (g.v136c === 0) { pc = 0x2EFF; continue; }
    pc = 0x2FB3; continue;
  case 0x2EFF:
    if (!((g.AnzahlAufgestellt[g.AktSpieler] >= 12) || (g.AnzahlAufgestellt[g.AktSpieler] < 11))) { pc = 0x2F4B; continue; }
    COLOR(g.FarbeDunkelrot);
    pc = 0x2F55; continue;
  case 0x2F4B:
    COLOR(g.FarbeBlau);
  case 0x2F55:
    await SCHRIFT(0, 700, 0, 22, 0, 1);
    TEXT(530, 5, "                    ");
    TEXT(530, 5, STR$(g.AnzahlAufgestellt[g.AktSpieler]) + " Spieler aufgestellt ");
    await P4_312C();
  case 0x2FB3:
    g.v1544 = 0;
    if ((g.v1354 === 5) || ((g.v14bc === 1) || (g.v1354 === 2))) { pc = 0x3003; continue; }
    pc = 0x0227; continue;
  case 0x3003:
    if ((g.v14bc === 1) || (g.v1354 === 2)) { pc = 0x302E; continue; }
    pc = 0x0211; continue;
  case 0x302E:
    if (g.v1358 !== 0) { pc = 0x303E; continue; }
    await MANNSCHAFTSSTAERKE();
  case 0x303E:
    SETMOUSE(640, 50);
    return;
  default: throw new Error("Sprungziel " + pc);
  }
}
async function P4_304A() {
  await SCHRIFT(0, 700, 0, 32, 0, 1);
  g.v164c$ = STR$(g.Kapital[g.AktSpieler]);
  await P8_4AE4(g.Kapital[g.AktSpieler]);
  TEXT(1050, 470, "                 ");
  TEXT(1050, 470, g.v164c$);
  g.v164c$ = STR$(g.Schulden[g.AktSpieler]);
  await P8_4AE4(g.Schulden[g.AktSpieler]);
  TEXT(1050, 515, "                 ");
  TEXT(1050, 515, g.v164c$);
  await SCHRIFT(0, 700, 0, 22, 0, 1);
  return;
}
async function P4_312C() {
  let pc = 0;
  for (;;) switch (pc) {
  case 0:
    await SCHRIFT(0, 700, 0, 32, 0, 1);
    if ((g.v136c === 0) && ((g.v1368 === 0) && (g.v1358 === 0))) { pc = 0x3183; continue; }
    pc = 0x3432; continue;
  case 0x3183:
    COLOR(g.FarbeDunkelrot);
    TEXT(520, 560, "Spielstärke:");
    TEXT(740, 560, "             ");
    TEXT(520, 592, "                          ");
    TEXT(520, 627, "                          ");
    if (g.KraftSumme[g.AktSpieler] >= 80) { pc = 0x31FF; continue; }
    pc = 0x3295; continue;
  case 0x31FF:
    COLOR(g.FarbeBlau);
    await SCHRIFT(0, 700, 0, 22, 0, 1);
    TEXT(400, 6, MKL$(538976288));
    TEXT(400, 6, STR$(g.KraftSumme[g.AktSpieler]));
    await SCHRIFT(0, 700, 0, 32, 0, 1);
    TEXT(740, 560, "konstant");
    TEXT(520, 592, "Kraft ist ausreichend !");
    pc = 0x3432; continue;
  case 0x3295:
    if (g.KraftSumme[g.AktSpieler] < 70) { pc = 0x32B3; continue; }
    pc = 0x3365; continue;
  case 0x32B3:
    COLOR(g.FarbeDunkelrot);
    await SCHRIFT(0, 700, 0, 22, 0, 1);
    TEXT(400, 6, "   ");
    TEXT(400, 6, STR$(g.KraftSumme[g.AktSpieler]));
    await SCHRIFT(0, 700, 0, 32, 0, 1);
    TEXT(740, 560, "fällt stark!");
    COLOR(g.FarbeBlau);
    TEXT(520, 592, "Spieler rotieren lassen!");
    TEXT(520, 627, "oder mehr Spieler kaufen!");
    pc = 0x3432; continue;
  case 0x3365:
    if (g.KraftSumme[g.AktSpieler] < 80) { pc = 0x3383; continue; }
    pc = 0x3432; continue;
  case 0x3383:
    COLOR(g.FarbeDunkelrot);
    await SCHRIFT(0, 700, 0, 22, 0, 1);
    TEXT(400, 6, "   ");
    TEXT(400, 6, STR$(g.KraftSumme[g.AktSpieler]));
    await SCHRIFT(0, 700, 0, 32, 0, 1);
    TEXT(740, 560, "fällt leicht!");
    COLOR(g.FarbeBlau);
    TEXT(520, 592, "Spieler rotieren lassen");
    TEXT(520, 627, "oder mehr Spieler kaufen!");
  case 0x3432:
    await SCHRIFT(0, 700, 0, 48, 0, 1);
    COLOR(g.FarbeDunkelrot);
    if (g.v13b4 === 1) { pc = 0x3458; continue; }
    pc = 0x350B; continue;
  case 0x3458:
    if (g.v13b6 === 0) { pc = 0x3462; continue; }
    pc = 0x350B; continue;
  case 0x3462:
    TEXT(650, 226, g.System$[g.LigaVon[g.AktSpieler]][g.NrVon[g.AktSpieler]]);
    TEXT(680, 347, STR$(g.Abwehr[g.LigaVon[g.AktSpieler]][g.NrVon[g.AktSpieler]]));
    TEXT(680, 407, STR$(g.Sturm[g.LigaVon[g.AktSpieler]][g.NrVon[g.AktSpieler]]));
    pc = 0x35BF; continue;
  case 0x350B:
    if (g.v1358 === 0) { pc = 0x3519; continue; }
    pc = 0x35BF; continue;
  case 0x3519:
    TEXT(1215, 226, g.System$[g.LigaVon[g.AktSpieler]][g.NrVon[g.AktSpieler]]);
    TEXT(1235, 347, STR$(g.Abwehr[g.LigaVon[g.AktSpieler]][g.NrVon[g.AktSpieler]]));
    TEXT(1235, 407, STR$(g.Sturm[g.LigaVon[g.AktSpieler]][g.NrVon[g.AktSpieler]]));
  case 0x35BF:
    await SCHRIFT(0, 700, 0, 36, 0, 1);
    return;
  default: throw new Error("Sprungziel " + pc);
  }
}
async function P4_35D4() {
  let pc = 0;
  for (;;) switch (pc) {
  case 0:
    await SCHRIFT(0, 700, 0, 20, 0, 1);
    g.v138c = 1;
    pc = 0x386C; continue;
  case 0x35F0:
    if (!((g.Torhueter[g.AktSpieler][g.v138c][2] === 1) && (g.v1358 === 0))) { pc = 0x362A; continue; }
    COLOR(0);
    pc = 0x36A2; continue;
  case 0x362A:
    if (!((g.Torhueter[g.AktSpieler][g.v138c][3] === 0) && (g.v1358 === 0))) { pc = 0x3665; continue; }
    COLOR(g.FarbeDunkelrot);
    pc = 0x36AE; continue;
  case 0x3665:
    if (!((g.Torhueter[g.AktSpieler][g.v138c][7] >= 1) && (g.v1358 === 0))) { pc = 0x36A4; continue; }
    COLOR(g.FarbeRot);
  case 0x36A2:
    pc = 0x36AE; continue;
  case 0x36A4:
    COLOR(g.FarbeMagenta);
  case 0x36AE:
    if (g.Torhueter[g.AktSpieler][g.v138c][1] >= 1) { pc = 0x36CB; continue; }
    pc = 0x385F; continue;
  case 0x36CB:
    TEXT(60, (g.v138c * 18) + 46, g.A1db0$[g.AktSpieler][g.v138c]);
    TEXT(215, (g.v138c * 18) + 46, STR$(g.Torhueter[g.AktSpieler][g.v138c][1]));
    g.v1410 = g.GegentoreSaison[g.LigaVon[g.AktSpieler]][g.NrVon[g.AktSpieler]];
    if (!((g.v1410 >= 1) && (g.Torhueter[g.AktSpieler][g.v138c][9] >= 10))) { pc = 0x37E3; continue; }
    g.v1330 = (g.v1410 / (g.Spieltag - 1)) / 100;
    g.v13c4 = TRUNC(INT(2 / g.v1330));
    if (g.v13c4 < 151) { pc = 0x37EE; continue; }
    g.v13c4 = 150;
    pc = 0x37EE; continue;
  case 0x37E3:
    g.v13c4 = 100;
  case 0x37EE:
    g.v154c = 100;
    TEXT(275, (g.v138c * 18) + 46, STR$(g.v154c));
    TEXT(350, (g.v138c * 18) + 46, STR$(g.v13c4));
    if (g.v1358 !== 0) { pc = 0x385F; continue; }
    TEXT(455, (g.v138c * 18) + 46, CHR$(48));
  case 0x385F:
    g.v138c = g.v138c + 1;
  case 0x386C:
    if (g.v138c <= 2) { pc = 0x35F0; continue; }
    g.v138c = 1;
    pc = 0x3A2C; continue;
  case 0x388B:
    if (g.Verteidiger[g.AktSpieler][g.v138c][2] !== 1) { pc = 0x38AD; continue; }
    COLOR(0);
    pc = 0x38FF; continue;
  case 0x38AD:
    if (g.Verteidiger[g.AktSpieler][g.v138c][3] !== 0) { pc = 0x38CF; continue; }
    COLOR(g.FarbeDunkelrot);
    pc = 0x38FF; continue;
  case 0x38CF:
    if (g.Verteidiger[g.AktSpieler][g.v138c][7] < 1) { pc = 0x38F5; continue; }
    COLOR(g.FarbeRot);
    pc = 0x38FF; continue;
  case 0x38F5:
    COLOR(g.FarbeMagenta);
  case 0x38FF:
    if (g.Verteidiger[g.AktSpieler][g.v138c][1] >= 1) { pc = 0x391C; continue; }
    pc = 0x3A1F; continue;
  case 0x391C:
    TEXT(60, (g.v138c * 18) + 90, g.A1dc0$[g.AktSpieler][g.v138c]);
    TEXT(215, (g.v138c * 18) + 90, STR$(g.Verteidiger[g.AktSpieler][g.v138c][1]));
    TEXT(275, (g.v138c * 18) + 90, MKL$(538976288));
    TEXT(275, (g.v138c * 18) + 90, STR$(g.Verteidiger[g.AktSpieler][g.v138c][13]));
    if (g.v1500 !== 0) { pc = 0x39E9; continue; }
    TEXT(350, (g.v138c * 18) + 90, STR$(g.Verteidiger[g.AktSpieler][g.v138c][12]));
  case 0x39E9:
    if (g.v1358 !== 0) { pc = 0x3A1F; continue; }
    TEXT(455, (g.v138c * 18) + 90, STR$(g.Verteidiger[g.AktSpieler][g.v138c][11]));
  case 0x3A1F:
    g.v138c = g.v138c + 1;
  case 0x3A2C:
    if (g.v138c <= 6) { pc = 0x388B; continue; }
    g.v138c = 1;
    pc = 0x3BE9; continue;
  case 0x3A4B:
    if (g.Mittelfeld[g.AktSpieler][g.v138c][2] !== 1) { pc = 0x3A6D; continue; }
    COLOR(0);
    pc = 0x3ABF; continue;
  case 0x3A6D:
    if (g.Mittelfeld[g.AktSpieler][g.v138c][3] !== 0) { pc = 0x3A8F; continue; }
    COLOR(g.FarbeDunkelrot);
    pc = 0x3ABF; continue;
  case 0x3A8F:
    if (g.Mittelfeld[g.AktSpieler][g.v138c][7] < 1) { pc = 0x3AB5; continue; }
    COLOR(g.FarbeRot);
    pc = 0x3ABF; continue;
  case 0x3AB5:
    COLOR(g.FarbeMagenta);
  case 0x3ABF:
    if (g.Mittelfeld[g.AktSpieler][g.v138c][1] >= 1) { pc = 0x3ADC; continue; }
    pc = 0x3BDC; continue;
  case 0x3ADC:
    TEXT(60, (g.v138c * 18) + 209, g.A1dd0$[g.AktSpieler][g.v138c]);
    TEXT(215, (g.v138c * 18) + 209, STR$(g.Mittelfeld[g.AktSpieler][g.v138c][1]));
    TEXT(275, (g.v138c * 18) + 209, "   ");
    TEXT(275, (g.v138c * 18) + 209, STR$(g.Mittelfeld[g.AktSpieler][g.v138c][13]));
    if (g.v1500 !== 0) { pc = 0x3BA6; continue; }
    TEXT(350, (g.v138c * 18) + 209, STR$(g.Mittelfeld[g.AktSpieler][g.v138c][12]));
  case 0x3BA6:
    if (g.v1358 !== 0) { pc = 0x3BDC; continue; }
    TEXT(455, (g.v138c * 18) + 209, STR$(g.Mittelfeld[g.AktSpieler][g.v138c][11]));
  case 0x3BDC:
    g.v138c = g.v138c + 1;
  case 0x3BE9:
    if (g.v138c <= 6) { pc = 0x3A4B; continue; }
    g.v138c = 1;
    pc = 0x3DA9; continue;
  case 0x3C08:
    if (g.Stuermer[g.AktSpieler][g.v138c][2] !== 1) { pc = 0x3C2A; continue; }
    COLOR(0);
    pc = 0x3C7C; continue;
  case 0x3C2A:
    if (g.Stuermer[g.AktSpieler][g.v138c][3] !== 0) { pc = 0x3C4C; continue; }
    COLOR(g.FarbeDunkelrot);
    pc = 0x3C7C; continue;
  case 0x3C4C:
    if (g.Stuermer[g.AktSpieler][g.v138c][7] < 1) { pc = 0x3C72; continue; }
    COLOR(g.FarbeRot);
    pc = 0x3C7C; continue;
  case 0x3C72:
    COLOR(g.FarbeMagenta);
  case 0x3C7C:
    if (g.Stuermer[g.AktSpieler][g.v138c][1] >= 1) { pc = 0x3C99; continue; }
    pc = 0x3D9C; continue;
  case 0x3C99:
    TEXT(60, (g.v138c * 18) + 328, g.A1de0$[g.AktSpieler][g.v138c]);
    TEXT(215, (g.v138c * 18) + 328, STR$(g.Stuermer[g.AktSpieler][g.v138c][1]));
    TEXT(275, (g.v138c * 18) + 328, MKL$(538976288));
    TEXT(275, (g.v138c * 18) + 328, STR$(g.Stuermer[g.AktSpieler][g.v138c][13]));
    if (g.v1500 !== 0) { pc = 0x3D66; continue; }
    TEXT(350, (g.v138c * 18) + 328, STR$(g.Stuermer[g.AktSpieler][g.v138c][12]));
  case 0x3D66:
    if (g.v1358 !== 0) { pc = 0x3D9C; continue; }
    TEXT(455, (g.v138c * 18) + 328, STR$(g.Stuermer[g.AktSpieler][g.v138c][11]));
  case 0x3D9C:
    g.v138c = g.v138c + 1;
  case 0x3DA9:
    if (g.v138c <= 6) { pc = 0x3C08; continue; }
    COLOR(0);
    if (g.Trainer[g.AktSpieler][1][3] >= 1) { pc = 0x3DEA; continue; }
    COLOR(g.FarbeDunkelrot);
  case 0x3DEA:
    await SCHRIFT(0, 700, 0, 32, 0, 1);
    if (g.A1a10[g.AktSpieler] !== 0) { pc = 0x3E54; continue; }
    TEXT(1000, 560, "Ohne Trainer spielt  ");
    TEXT(1000, 592, "Ihre Mannschaft      ");
    TEXT(1000, 627, "schwächer !     ");
    pc = 0x3EAB; continue;
  case 0x3E54:
    if (g.Trainer[g.AktSpieler][1][3] >= 1) { pc = 0x3EAE; continue; }
    TEXT(1030, 560, "Vertrag ausgelaufen!");
    TEXT(1060, 592, "Sie spielen ohne");
    TEXT(1130, 627, "Trainer!");
  case 0x3EAB:
    pc = 0x3F50; continue;
  case 0x3EAE:
    if (!((g.v1358 === 0) && (g.A1a10[g.AktSpieler] === 1))) { pc = 0x3F50; continue; }
    TEXT(1000, 560, "Trainer: " + g.TrainerName$[g.AktSpieler]);
    TEXT(1000, 592, "Stärke : " + STR$(g.Trainer[g.AktSpieler][1][1]));
    TEXT(1000, 627, "                 ");
  case 0x3F50:
    await SCHRIFT(0, 700, 0, 20, 0, 1);
    COLOR(0);
    return;
  default: throw new Error("Sprungziel " + pc);
  }
}
async function P4_3F70() {
  let pc = 0;
  for (;;) switch (pc) {
  case 0:
  case 0x3F73:
    if (g.v1358 === 0) { pc = 0x3F81; continue; }
    pc = 0x4E66; continue;
  case 0x3F81:
    await SCHRIFT(0, 700, 0, 42, 0, 1);
  case 0x3F93:
    g.v13e4 = g.v13e4 + 1;
    if (!((g.WeltTag === 0) && ((g.EuropaTag === 0) && (g.DFBTag === 0)))) { pc = 0x4012; continue; }
    g.v14b8 = TRUNC(VAL(g.Spielplan$[g.v13e4]));
    g.HeimLiga = g.LigaVon[g.AktSpieler];
    pc = 0x4080; continue;
  case 0x4012:
    if (g.DFBTag !== 1) { pc = 0x4082; continue; }
    g.HeimLiga = TRUNC(VAL(LEFT$(g.DFBPaarung$[g.v13e4], 1)));
    g.v14b8 = TRUNC(VAL(RIGHT$(g.DFBPaarung$[g.v13e4], 2)));
  case 0x4080:
    pc = 0x40F0; continue;
  case 0x4082:
    if (g.EuropaTag !== 1) { pc = 0x40F2; continue; }
    g.HeimLiga = TRUNC(VAL(LEFT$(g.EuropaPaarung$[g.v13e4], 1)));
    g.v14b8 = TRUNC(VAL(RIGHT$(g.EuropaPaarung$[g.v13e4], 2)));
  case 0x40F0:
    pc = 0x4160; continue;
  case 0x40F2:
    if (g.WeltTag !== 1) { pc = 0x4160; continue; }
    g.HeimLiga = TRUNC(VAL(LEFT$(g.WeltPaarung$[g.v13e4], 2)));
    g.v14b8 = TRUNC(VAL(RIGHT$(g.WeltPaarung$[g.v13e4], 2)));
  case 0x4160:
    if (g.SpielerVerein$[g.AktSpieler] === g.VereinName$[g.HeimLiga][g.v14b8]) { pc = 0x418E; continue; }
    pc = 0x47D2; continue;
  case 0x418E:
    g.v13b4 = 1;
    g.v13b6 = 0;
    COLOR(g.FarbeDunkelrot);
    if (!((g.WeltTag === 0) && ((g.EuropaTag === 0) && (g.Spieltag >= 2)))) { pc = 0x41ED; continue; }
    await P8_1F6C();
    pc = 0x4200; continue;
  case 0x41ED:
    if (g.Spieltag !== 1) { pc = 0x4200; continue; }
    g.v1628 = 0;
  case 0x4200:
    TEXT(510, 115, g.VereinName$[g.HeimLiga][g.v14b8]);
    TEXT(950, 115, CHR$(58));
    await SCHRIFT(0, 700, 0, 48, 0, 1);
    if (!((g.WeltTag === 0) && ((g.EuropaTag === 0) && (g.DFBTag === 0)))) { pc = 0x429A; continue; }
    TEXT(675, 169, STR$(g.v1628));
    pc = 0x42EA; continue;
  case 0x429A:
    if (g.DFBTag !== 1) { pc = 0x42EC; continue; }
    TEXT(615, 169, STR$(g.v1628));
    TEXT(675, 169, CHR$(47));
    TEXT(705, 169, STR$(g.HeimLiga));
  case 0x42EA:
    pc = 0x4332; continue;
  case 0x42EC:
    if (!((g.WeltTag === 1) || (g.EuropaTag === 1))) { pc = 0x4332; continue; }
    TEXT(650, 169, g.A1c90$[g.HeimLiga][g.v14b8]);
  case 0x4332:
    TEXT(650, 226, g.System$[g.HeimLiga][g.v14b8]);
    TEXT(600, 286, punkte(g.Stadion[g.HeimLiga][g.v14b8]).padStart(7));
    TEXT(680, 347, STR$(g.Abwehr[g.HeimLiga][g.v14b8]));
    TEXT(680, 407, STR$(g.Sturm[g.HeimLiga][g.v14b8]));
    await SCHRIFT(0, 700, 0, 42, 0, 1);
    COLOR(g.FarbeDunkelrot);
    g.v13e4 = g.v13e4 + 1;
    if (!((g.WeltTag === 0) && ((g.EuropaTag === 0) && (g.DFBTag === 0)))) { pc = 0x4454; continue; }
    g.v14b8 = TRUNC(VAL(g.Spielplan$[g.v13e4]));
    g.GastLiga = g.LigaVon[g.AktSpieler];
    pc = 0x44C2; continue;
  case 0x4454:
    if (g.DFBTag !== 1) { pc = 0x44C4; continue; }
    g.GastLiga = TRUNC(VAL(LEFT$(g.DFBPaarung$[g.v13e4], 1)));
    g.v14b8 = TRUNC(VAL(RIGHT$(g.DFBPaarung$[g.v13e4], 2)));
  case 0x44C2:
    pc = 0x4532; continue;
  case 0x44C4:
    if (g.EuropaTag !== 1) { pc = 0x4534; continue; }
    g.GastLiga = TRUNC(VAL(LEFT$(g.EuropaPaarung$[g.v13e4], 1)));
    g.v14b8 = TRUNC(VAL(RIGHT$(g.EuropaPaarung$[g.v13e4], 2)));
  case 0x4532:
    pc = 0x45A2; continue;
  case 0x4534:
    if (g.WeltTag !== 1) { pc = 0x45A2; continue; }
    g.GastLiga = TRUNC(VAL(LEFT$(g.WeltPaarung$[g.v13e4], 2)));
    g.v14b8 = TRUNC(VAL(RIGHT$(g.WeltPaarung$[g.v13e4], 2)));
  case 0x45A2:
    if (!((g.WeltTag === 0) && ((g.EuropaTag === 0) && (g.Spieltag >= 2)))) { pc = 0x45EC; continue; }
    await P8_1FE0();
    pc = 0x4602; continue;
  case 0x45EC:
    if (g.Spieltag !== 1) { pc = 0x4602; continue; }
    g.v14b0 = 0;
  case 0x4602:
    COLOR(g.FarbeBlau);
    TEXT(975, 115, TRIM$(g.VereinName$[g.GastLiga][g.v14b8]));
    await SCHRIFT(0, 700, 0, 48, 0, 1);
    if (!((g.WeltTag === 0) && ((g.EuropaTag === 0) && (g.DFBTag === 0)))) { pc = 0x469A; continue; }
    TEXT(1235, 169, STR$(g.v14b0));
    pc = 0x46EC; continue;
  case 0x469A:
    if (g.DFBTag !== 1) { pc = 0x46EE; continue; }
    TEXT(1173, 169, STR$(g.v14b0));
    TEXT(1220, 169, CHR$(47));
    TEXT(1280, 169, STR$(g.GastLiga));
  case 0x46EC:
    pc = 0x4734; continue;
  case 0x46EE:
    if (!((g.WeltTag === 1) || (g.EuropaTag === 1))) { pc = 0x4734; continue; }
    TEXT(1217, 169, g.A1c90$[g.GastLiga][g.v14b8]);
  case 0x4734:
    TEXT(1215, 226, g.System$[g.GastLiga][g.v14b8]);
    TEXT(1165, 286, punkte(g.Stadion[g.GastLiga][g.v14b8]).padStart(7));
    TEXT(1235, 347, STR$(g.Abwehr[g.GastLiga][g.v14b8]));
    TEXT(1235, 407, STR$(g.Sturm[g.GastLiga][g.v14b8]));
    await SCHRIFT(0, 700, 0, 42, 0, 1);
    g.v1619 = 1;
  case 0x47D2:
    if (g.v1619 !== 1) { pc = 0x47DD; continue; }
    pc = 0x4E4B; continue;
  case 0x47DD:
    g.v14b4 = g.v14b8;
    if (!((g.WeltTag === 0) && ((g.EuropaTag === 0) && (g.Spieltag >= 2)))) { pc = 0x4833; continue; }
    await P8_1F6C();
    pc = 0x4846; continue;
  case 0x4833:
    if (g.Spieltag !== 1) { pc = 0x4846; continue; }
    g.v1628 = 0;
  case 0x4846:
    g.v13e4 = g.v13e4 + 1;
    if (!((g.WeltTag === 0) && ((g.EuropaTag === 0) && (g.DFBTag === 0)))) { pc = 0x48C5; continue; }
    g.v14b8 = TRUNC(VAL(g.Spielplan$[g.v13e4]));
    g.GastLiga = g.LigaVon[g.AktSpieler];
    pc = 0x4933; continue;
  case 0x48C5:
    if (g.DFBTag !== 1) { pc = 0x4935; continue; }
    g.GastLiga = TRUNC(VAL(LEFT$(g.DFBPaarung$[g.v13e4], 1)));
    g.v14b8 = TRUNC(VAL(RIGHT$(g.DFBPaarung$[g.v13e4], 2)));
  case 0x4933:
    pc = 0x49A3; continue;
  case 0x4935:
    if (g.EuropaTag !== 1) { pc = 0x49A5; continue; }
    g.GastLiga = TRUNC(VAL(LEFT$(g.EuropaPaarung$[g.v13e4], 1)));
    g.v14b8 = TRUNC(VAL(RIGHT$(g.EuropaPaarung$[g.v13e4], 2)));
  case 0x49A3:
    pc = 0x4A13; continue;
  case 0x49A5:
    if (g.WeltTag !== 1) { pc = 0x4A13; continue; }
    g.GastLiga = TRUNC(VAL(LEFT$(g.WeltPaarung$[g.v13e4], 2)));
    g.v14b8 = TRUNC(VAL(RIGHT$(g.WeltPaarung$[g.v13e4], 2)));
  case 0x4A13:
    if (g.SpielerVerein$[g.AktSpieler] === g.VereinName$[g.GastLiga][g.v14b8]) { pc = 0x4A41; continue; }
    pc = 0x4E30; continue;
  case 0x4A41:
    COLOR(g.FarbeBlau);
    TEXT(510, 115, g.VereinName$[g.HeimLiga][g.v14b4]);
    TEXT(950, 115, CHR$(58));
    await SCHRIFT(0, 700, 0, 48, 0, 1);
    if (!((g.WeltTag === 0) && ((g.EuropaTag === 0) && (g.DFBTag === 0)))) { pc = 0x4AE5; continue; }
    TEXT(675, 169, STR$(g.v1628));
    pc = 0x4B36; continue;
  case 0x4AE5:
    if (g.DFBTag !== 1) { pc = 0x4B38; continue; }
    TEXT(615, 169, STR$(g.v1628));
    TEXT(675, 169, MKI$(8239));
    TEXT(710, 169, STR$(g.HeimLiga));
  case 0x4B36:
    pc = 0x4B7E; continue;
  case 0x4B38:
    if (!((g.WeltTag === 1) || (g.EuropaTag === 1))) { pc = 0x4B7E; continue; }
    TEXT(650, 169, g.A1c90$[g.HeimLiga][g.v14b4]);
  case 0x4B7E:
    TEXT(650, 226, g.System$[g.HeimLiga][g.v14b4]);
    TEXT(600, 286, punkte(g.Stadion[g.HeimLiga][g.v14b4]).padStart(7));
    TEXT(680, 347, STR$(g.Abwehr[g.HeimLiga][g.v14b4]));
    TEXT(680, 407, STR$(g.Sturm[g.HeimLiga][g.v14b4]));
    await SCHRIFT(0, 700, 0, 42, 0, 1);
    COLOR(g.FarbeDunkelrot);
    TEXT(975, 115, TRIM$(g.VereinName$[g.GastLiga][g.v14b8]));
    if (!((g.WeltTag === 0) && ((g.EuropaTag === 0) && (g.Spieltag >= 2)))) { pc = 0x4C8D; continue; }
    await P8_1FE0();
    pc = 0x4CA3; continue;
  case 0x4C8D:
    if (g.Spieltag !== 1) { pc = 0x4CA3; continue; }
    g.v14b0 = 0;
  case 0x4CA3:
    await SCHRIFT(0, 700, 0, 48, 0, 1);
    if (!((g.WeltTag === 0) && ((g.EuropaTag === 0) && (g.DFBTag === 0)))) { pc = 0x4D0F; continue; }
    TEXT(1235, 169, STR$(g.v14b0));
    pc = 0x4D61; continue;
  case 0x4D0F:
    if (g.DFBTag !== 1) { pc = 0x4D63; continue; }
    TEXT(1180, 169, STR$(g.v14b0));
    TEXT(1230, 169, CHR$(47));
    TEXT(1270, 169, STR$(g.GastLiga));
  case 0x4D61:
    pc = 0x4DA9; continue;
  case 0x4D63:
    if (!((g.WeltTag === 1) || (g.EuropaTag === 1))) { pc = 0x4DA9; continue; }
    TEXT(1217, 169, g.A1c90$[g.GastLiga][g.v14b8]);
  case 0x4DA9:
    TEXT(1215, 226, g.System$[g.GastLiga][g.v14b8]);
    TEXT(1165, 286, punkte(g.Stadion[g.GastLiga][g.v14b8]).padStart(7));
    TEXT(1235, 347, STR$(g.Abwehr[g.GastLiga][g.v14b8]));
    TEXT(1235, 407, STR$(g.Sturm[g.GastLiga][g.v14b8]));
  case 0x4E30:
    if (g.v13ec > g.v13e4) { pc = 0x3F93; continue; }
  case 0x4E4B:
    if (g.v13ec > g.v13e4) { pc = 0x3F73; continue; }
  case 0x4E66:
    return;
  default: throw new Error("Sprungziel " + pc);
  }
}
async function MANNSCHAFTSSTAERKE() {
  let pc = 0;
  for (;;) switch (pc) {
  case 0:
    g.v1629 = 0;
    g.KraftSumme[g.AktSpieler] = 0;
    g.AnzahlAufgestellt[g.AktSpieler] = 0;
    g.AbwehrSumme[g.AktSpieler] = 0;
    g.SturmSumme[g.AktSpieler] = 0;
    g.v162a = 0;
    g.v162b = 0;
    g.v162c = 0;
    g.v13a0 = 1;
    pc = 0x4F4A; continue;
  case 0x4EDD:
    if (g.Torhueter[g.AktSpieler][g.v13a0][2] !== 1) { pc = 0x4F3D; continue; }
    g.v1629 = 1;
    g.AnzahlAufgestellt[g.AktSpieler] = g.AnzahlAufgestellt[g.AktSpieler] + 1;
    g.AbwehrSumme[g.AktSpieler] = g.AbwehrSumme[g.AktSpieler] + g.Torhueter[g.AktSpieler][g.v13a0][1];
  case 0x4F3D:
    g.v13a0 = g.v13a0 + 1;
  case 0x4F4A:
    if (g.v13a0 <= 2) { pc = 0x4EDD; continue; }
    g.v13a0 = 1;
    pc = 0x4FF9; continue;
  case 0x4F63:
    if (g.Verteidiger[g.AktSpieler][g.v13a0][2] !== 1) { pc = 0x4FEC; continue; }
    g.KraftSumme[g.AktSpieler] = g.KraftSumme[g.AktSpieler] + g.Verteidiger[g.AktSpieler][g.v13a0][13];
    g.v162a = g.v162a + 1;
    g.AnzahlAufgestellt[g.AktSpieler] = g.AnzahlAufgestellt[g.AktSpieler] + 1;
    g.AbwehrSumme[g.AktSpieler] = g.AbwehrSumme[g.AktSpieler] + g.Verteidiger[g.AktSpieler][g.v13a0][1];
  case 0x4FEC:
    g.v13a0 = g.v13a0 + 1;
  case 0x4FF9:
    if (g.v13a0 <= 6) { pc = 0x4F63; continue; }
    g.v13a0 = 1;
    pc = 0x510F; continue;
  case 0x5018:
    if (g.Mittelfeld[g.AktSpieler][g.v13a0][2] === 1) { pc = 0x5030; continue; }
    pc = 0x5102; continue;
  case 0x5030:
    if (HI(g.Mittelfeld[g.AktSpieler][g.v13a0][2]) === 0) { pc = 0x5037; continue; }
    pc = 0x5102; continue;
  case 0x5037:
    g.KraftSumme[g.AktSpieler] = g.KraftSumme[g.AktSpieler] + g.Mittelfeld[g.AktSpieler][g.v13a0][13];
    g.v162b = g.v162b + 1;
    g.AnzahlAufgestellt[g.AktSpieler] = g.AnzahlAufgestellt[g.AktSpieler] + 1;
    if (!((g.AnzahlAufgestellt[g.AktSpieler] < 7) && (g.v162a >= 4))) { pc = 0x50D8; continue; }
    g.AbwehrSumme[g.AktSpieler] = g.AbwehrSumme[g.AktSpieler] + g.Mittelfeld[g.AktSpieler][g.v13a0][1];
    pc = 0x5102; continue;
  case 0x50D8:
    g.SturmSumme[g.AktSpieler] = g.SturmSumme[g.AktSpieler] + g.Mittelfeld[g.AktSpieler][g.v13a0][1];
  case 0x5102:
    g.v13a0 = g.v13a0 + 1;
  case 0x510F:
    if (g.v13a0 <= 6) { pc = 0x5018; continue; }
    g.v13a0 = 1;
    pc = 0x51C4; continue;
  case 0x512E:
    if (g.Stuermer[g.AktSpieler][g.v13a0][2] !== 1) { pc = 0x51B7; continue; }
    g.KraftSumme[g.AktSpieler] = g.KraftSumme[g.AktSpieler] + g.Stuermer[g.AktSpieler][g.v13a0][13];
    g.v162c = g.v162c + 1;
    g.AnzahlAufgestellt[g.AktSpieler] = g.AnzahlAufgestellt[g.AktSpieler] + 1;
    g.SturmSumme[g.AktSpieler] = g.SturmSumme[g.AktSpieler] + g.Stuermer[g.AktSpieler][g.v13a0][1];
  case 0x51B7:
    g.v13a0 = g.v13a0 + 1;
  case 0x51C4:
    if (g.v13a0 <= 6) { pc = 0x512E; continue; }
    if (g.Trainer[g.AktSpieler][1][3] < 1) { pc = 0x5263; continue; }
    g.v13a0 = TRUNC(INT(g.Trainer[g.AktSpieler][1][1] * 0.5));
    g.AbwehrSumme[g.AktSpieler] = g.AbwehrSumme[g.AktSpieler] + g.v13a0;
    g.SturmSumme[g.AktSpieler] = g.SturmSumme[g.AktSpieler] + g.v13a0;
  case 0x5263:
    g.Abwehr[g.LigaVon[g.AktSpieler]][g.NrVon[g.AktSpieler]] = g.Spielweise[g.AktSpieler] + (idiv(g.AbwehrSumme[g.AktSpieler], 6));
    g.Sturm[g.LigaVon[g.AktSpieler]][g.NrVon[g.AktSpieler]] = idiv(g.SturmSumme[g.AktSpieler], 5);
    if (g.AnzahlAufgestellt[g.AktSpieler] >= 5) { pc = 0x5320; continue; }
    pc = 0x55A5; continue;
  case 0x5320:
    if (g.v1629 !== 1) { pc = 0x5372; continue; }
    g.KraftSumme[g.AktSpieler] = idiv(g.KraftSumme[g.AktSpieler], g.AnzahlAufgestellt[g.AktSpieler] - 1);
    pc = 0x53B4; continue;
  case 0x5372:
    g.KraftSumme[g.AktSpieler] = idiv(g.KraftSumme[g.AktSpieler], g.AnzahlAufgestellt[g.AktSpieler]);
  case 0x53B4:
    if (g.KraftSumme[g.AktSpieler] < 70) { pc = 0x53D2; continue; }
    pc = 0x54F5; continue;
  case 0x53D2:
    g.Abwehr[g.LigaVon[g.AktSpieler]][g.NrVon[g.AktSpieler]] = g.Abwehr[g.LigaVon[g.AktSpieler]][g.NrVon[g.AktSpieler]] - 2;
    if (g.Abwehr[g.LigaVon[g.AktSpieler]][g.NrVon[g.AktSpieler]] >= 1) { pc = 0x5462; continue; }
    g.Abwehr[g.LigaVon[g.AktSpieler]][g.NrVon[g.AktSpieler]] = 1;
  case 0x5462:
    g.Sturm[g.LigaVon[g.AktSpieler]][g.NrVon[g.AktSpieler]] = g.Sturm[g.LigaVon[g.AktSpieler]][g.NrVon[g.AktSpieler]] - 2;
    if (g.Sturm[g.LigaVon[g.AktSpieler]][g.NrVon[g.AktSpieler]] >= 1) { pc = 0x54F2; continue; }
    g.Sturm[g.LigaVon[g.AktSpieler]][g.NrVon[g.AktSpieler]] = 1;
  case 0x54F2:
    pc = 0x55BC; continue;
  case 0x54F5:
    if (g.KraftSumme[g.AktSpieler] < 80) { pc = 0x5513; continue; }
    pc = 0x55BC; continue;
  case 0x5513:
    g.Sturm[g.LigaVon[g.AktSpieler]][g.NrVon[g.AktSpieler]] = g.Sturm[g.LigaVon[g.AktSpieler]][g.NrVon[g.AktSpieler]] - 1;
    if (g.Sturm[g.LigaVon[g.AktSpieler]][g.NrVon[g.AktSpieler]] >= 1) { pc = 0x55BC; continue; }
    g.Sturm[g.LigaVon[g.AktSpieler]][g.NrVon[g.AktSpieler]] = 1;
    pc = 0x55BC; continue;
  case 0x55A5:
    g.KraftSumme[g.AktSpieler] = 100;
  case 0x55BC:
    if (g.Taktik$[g.AktSpieler] === "Offensiv") { pc = 0x55E0; continue; }
    pc = 0x56A1; continue;
  case 0x55E0:
    g.Sturm[g.LigaVon[g.AktSpieler]][g.NrVon[g.AktSpieler]] = g.Sturm[g.LigaVon[g.AktSpieler]][g.NrVon[g.AktSpieler]] + 1;
    g.Abwehr[g.LigaVon[g.AktSpieler]][g.NrVon[g.AktSpieler]] = g.Abwehr[g.LigaVon[g.AktSpieler]][g.NrVon[g.AktSpieler]] - 1;
    if (g.Abwehr[g.LigaVon[g.AktSpieler]][g.NrVon[g.AktSpieler]] >= 0) { pc = 0x569E; continue; }
    g.Abwehr[g.LigaVon[g.AktSpieler]][g.NrVon[g.AktSpieler]] = 0;
  case 0x569E:
    pc = 0x5783; continue;
  case 0x56A1:
    if (g.Taktik$[g.AktSpieler] === "Defensiv") { pc = 0x56C5; continue; }
    pc = 0x5783; continue;
  case 0x56C5:
    g.Abwehr[g.LigaVon[g.AktSpieler]][g.NrVon[g.AktSpieler]] = g.Abwehr[g.LigaVon[g.AktSpieler]][g.NrVon[g.AktSpieler]] + 1;
    g.Sturm[g.LigaVon[g.AktSpieler]][g.NrVon[g.AktSpieler]] = g.Sturm[g.LigaVon[g.AktSpieler]][g.NrVon[g.AktSpieler]] - 1;
    if (g.Sturm[g.LigaVon[g.AktSpieler]][g.NrVon[g.AktSpieler]] >= 0) { pc = 0x5783; continue; }
    g.Sturm[g.LigaVon[g.AktSpieler]][g.NrVon[g.AktSpieler]] = 0;
  case 0x5783:
    if (g.LigaVon[g.AktSpieler] === 1) { pc = 0x579C; continue; }
    pc = 0x5858; continue;
  case 0x579C:
    if (HI(g.LigaVon[g.AktSpieler]) === 0) { pc = 0x57A3; continue; }
    pc = 0x5858; continue;
  case 0x57A3:
    if (g.Abwehr[g.LigaVon[g.AktSpieler]][g.NrVon[g.AktSpieler]] < 9) { pc = 0x57FC; continue; }
    g.Abwehr[g.LigaVon[g.AktSpieler]][g.NrVon[g.AktSpieler]] = 9;
  case 0x57FC:
    if (g.Sturm[g.LigaVon[g.AktSpieler]][g.NrVon[g.AktSpieler]] < 9) { pc = 0x5855; continue; }
    g.Sturm[g.LigaVon[g.AktSpieler]][g.NrVon[g.AktSpieler]] = 9;
  case 0x5855:
    pc = 0x5A3A; continue;
  case 0x5858:
    if (g.LigaVon[g.AktSpieler] === 2) { pc = 0x5873; continue; }
    pc = 0x5A3A; continue;
  case 0x5873:
    if (HI(g.LigaVon[g.AktSpieler]) === 0) { pc = 0x587A; continue; }
    pc = 0x5A3A; continue;
  case 0x587A:
    if (!((g.WeltTag === 1) || ((g.EuropaTag === 1) || (g.DFBTag === 1)))) { pc = 0x58C2; continue; }
    pc = 0x595A; continue;
  case 0x58C2:
    if (!((g.WeltTag === 0) || ((g.EuropaTag === 0) || (g.DFBTag === 0)))) { pc = 0x595A; continue; }
    if (g.Abwehr[g.LigaVon[g.AktSpieler]][g.NrVon[g.AktSpieler]] < 6) { pc = 0x595A; continue; }
    g.Abwehr[g.LigaVon[g.AktSpieler]][g.NrVon[g.AktSpieler]] = 6;
  case 0x595A:
    if (!((g.WeltTag === 1) || ((g.EuropaTag === 1) || (g.DFBTag === 1)))) { pc = 0x59A2; continue; }
    pc = 0x5A3A; continue;
  case 0x59A2:
    if (!((g.WeltTag === 0) || ((g.EuropaTag === 0) || (g.DFBTag === 0)))) { pc = 0x5A3A; continue; }
    if (g.Sturm[g.LigaVon[g.AktSpieler]][g.NrVon[g.AktSpieler]] < 6) { pc = 0x5A3A; continue; }
    g.Sturm[g.LigaVon[g.AktSpieler]][g.NrVon[g.AktSpieler]] = 6;
  case 0x5A3A:
    g.v164c$ = STR$(g.v162a) + STR$(g.v162b) + STR$(g.v162c);
    g.System$[g.LigaVon[g.AktSpieler]][g.NrVon[g.AktSpieler]] = g.v164c$;
    g.v13a0 = 0;
    g.v164c$ = "";
    g.v162a = 0;
    g.v162b = 0;
    g.v162c = 0;
    g.v1629 = 0;
    return;
  default: throw new Error("Sprungziel " + pc);
  }
}
async function M_Weiter() {
  let pc = 0;
  for (;;) switch (pc) {
  case 0:
    if (g.Spieltag < 31) { pc = 0x5AE4; continue; }
    await SAISONENDE();
    g.Spieltag = g.Spieltag + 1;
    pc = 0x5D55; continue;
  case 0x5AE4:
    await AUFSTELLUNG_PRUEFEN();
    if (g.Wahl === 2) { pc = 0x5AF4; continue; }
    pc = 0x5D55; continue;
  case 0x5AF4:
    if (!((g.DFBDabei[g.LigaVon[g.AktSpieler]][g.NrVon[g.AktSpieler]] === 1) && (g.DFBTag === 1))) { pc = 0x5B43; continue; }
    await ZUFALLSEREIGNIS();
    pc = 0x5B90; continue;
  case 0x5B43:
    if (!((g.EuropaDabei[g.LigaVon[g.AktSpieler]][g.NrVon[g.AktSpieler]] === 1) && (g.EuropaTag === 1))) { pc = 0x5B92; continue; }
    await ZUFALLSEREIGNIS();
  case 0x5B90:
    pc = 0x5BDF; continue;
  case 0x5B92:
    if (!((g.WeltDabei[g.LigaVon[g.AktSpieler]][g.NrVon[g.AktSpieler]] === 1) && (g.WeltTag === 1))) { pc = 0x5BE1; continue; }
    await ZUFALLSEREIGNIS();
  case 0x5BDF:
    pc = 0x5C25; continue;
  case 0x5BE1:
    if (!((g.EuropaTag === 0) && ((g.WeltTag === 0) && (g.DFBTag === 0)))) { pc = 0x5C25; continue; }
    await ZUFALLSEREIGNIS();
  case 0x5C25:
    if (!((g.Stadion[g.LigaVon[g.AktSpieler]][g.NrVon[g.AktSpieler]] >= 80000) && (g.Saison[g.AktSpieler] >= 6))) { pc = 0x5C82; continue; }
    await GROSSEREIGNIS();
  case 0x5C82:
    if (g.A1a70[g.AktSpieler] !== 0) { pc = 0x5C9E; continue; }
    await P8_26F6();
  case 0x5C9E:
    if (!((g.AktSpieler === 1) && (g.Spielerzahl === 2))) { pc = 0x5D14; continue; }
    g.AktSpieler = g.AktSpieler + 1;
    g.v1360 = g.LigaVon[g.AktSpieler];
    SETMOUSE(460, 50);
    if (g.Spieltag !== 1) { pc = 0x5D03; continue; }
    pc = 0x5D08; continue;
  case 0x5D03:
    await M_Tabelle();
  case 0x5D08:
    await P8_4D1A();
    await P1_1660();
    pc = 0x5D55; continue;
  case 0x5D14:
    if (!((g.AktSpieler === 2) && (g.Spielerzahl === 2))) { pc = 0x5D48; continue; }
    g.AktSpieler = 1;
    await SPIELTAG();
    pc = 0x5D55; continue;
  case 0x5D48:
    if (g.Spielerzahl !== 1) { pc = 0x5D55; continue; }
    await SPIELTAG();
  case 0x5D55:
    return;
  default: throw new Error("Sprungziel " + pc);
  }
}
async function AUFSTELLUNG_PRUEFEN() {
  let pc = 0;
  for (;;) switch (pc) {
  case 0:
    SETMOUSE(680, 490);
    if (!((g.DFBDabei[g.LigaVon[g.AktSpieler]][g.NrVon[g.AktSpieler]] === 0) && (g.DFBTag === 1))) { pc = 0x5DB4; continue; }
    g.Wahl = 2;
    pc = 0x5E00; continue;
  case 0x5DB4:
    if (!((g.EuropaDabei[g.LigaVon[g.AktSpieler]][g.NrVon[g.AktSpieler]] === 0) && (g.EuropaTag === 1))) { pc = 0x5E02; continue; }
    g.Wahl = 2;
  case 0x5E00:
    pc = 0x5E7B; continue;
  case 0x5E02:
    if (!((g.WeltDabei[g.LigaVon[g.AktSpieler]][g.NrVon[g.AktSpieler]] === 0) && (g.WeltTag === 1))) { pc = 0x5E50; continue; }
    g.Wahl = 2;
    pc = 0x5E7B; continue;
  case 0x5E50:
    if (!((g.WeltTag === 0) && (g.Spieltag === 30))) { pc = 0x5E7E; continue; }
    await LIZENZ_PRUEFUNG();
  case 0x5E7B:
    pc = 0x61B2; continue;
  case 0x5E7E:
    if (g.AnzahlAufgestellt[g.AktSpieler] !== 0) { pc = 0x5EBC; continue; }
    await P10_742C();
    g.Wahl = (await ALERT(3, " |    A C H T U N G !| |      Erst Spieler kaufen oder aufstellen?", 1, MKI$(25153)));
    pc = 0x5F17; continue;
  case 0x5EBC:
    if (!((g.Torhueter[g.AktSpieler][2][2] === 0) && (g.Torhueter[g.AktSpieler][1][2] === 0))) { pc = 0x5F19; continue; }
    await P10_742C();
    g.Wahl = (await ALERT(3, "  |     A C H T U N G !   | |    Seit wann spielt man ohne Torhüter?|  ", 1, MKI$(25153)));
  case 0x5F17:
    pc = 0x5F78; continue;
  case 0x5F19:
    if (!((g.Torhueter[g.AktSpieler][2][2] === 1) && (g.Torhueter[g.AktSpieler][1][2] === 1))) { pc = 0x5F7B; continue; }
    await P10_742C();
    g.Wahl = (await ALERT(3, "  |     A C H T U N G !  | |    2 Torhüter in so ein kleines Tor.|  ", 1, MKI$(25153)));
  case 0x5F78:
    pc = 0x61B2; continue;
  case 0x5F7B:
    if (g.AnzahlAufgestellt[g.AktSpieler] < 7) { pc = 0x5F99; continue; }
    pc = 0x6026; continue;
  case 0x5F99:
    await P10_742C();
    g.Wahl = (await ALERT(3, "  |     A C H T U N G !  | |    Na, na, mindestens 7 Spieler aufstellen ! ! !| |    Oder geht's nicht anders ?", 1, MKI$(19279)));
    g.v1550 = g.A1880[g.AktSpieler] + (g.A1840[g.AktSpieler] + g.A1870[g.AktSpieler]);
    g.Wahl = (await ALERT(1, "   Wenn möglich Kredit aufnehmen|  |    oder teure Spieler verkaufen,|     um billige Spieler zu kaufen.", 1, MKI$(19279)));
    pc = 0x61B2; continue;
  case 0x6026:
    if (g.AnzahlAufgestellt[g.AktSpieler] < 11) { pc = 0x6044; continue; }
    pc = 0x6153; continue;
  case 0x6044:
    await P10_742C();
    SETMOUSE(715, 515);
    g.Wahl = (await ALERT(3, "| |    A C H T U N G !!!!!!!!| |    Zu wenig Spieler aufgestellt,| |    es gibt Spielstärkeabzug, oder geht's nicht anders ? | |", 1, "Zurück|Weiter"));
    if (g.Wahl === 2) { pc = 0x607F; continue; }
    pc = 0x61B2; continue;
  case 0x607F:
    g.v1554 = TRUNC(11 - g.AnzahlAufgestellt[g.AktSpieler]);
    g.Sturm[g.LigaVon[g.AktSpieler]][g.NrVon[g.AktSpieler]] = g.Sturm[g.LigaVon[g.AktSpieler]][g.NrVon[g.AktSpieler]] - g.v1554;
    if (g.Sturm[g.LigaVon[g.AktSpieler]][g.NrVon[g.AktSpieler]] >= 2) { pc = 0x61A5; continue; }
    g.Sturm[g.LigaVon[g.AktSpieler]][g.NrVon[g.AktSpieler]] = 1;
    pc = 0x61B2; continue;
  case 0x6153:
    if (g.AnzahlAufgestellt[g.AktSpieler] < 12) { pc = 0x61A7; continue; }
    await P10_742C();
    g.v0444 = (await ALERT(3, " |      Warum spielst Du nicht gleich mit 20 Spielern ?|  ", 1, "Oh je"));
    g.v1308 = g.v0444;
  case 0x61A5:
    pc = 0x61B2; continue;
  case 0x61A7:
    g.Wahl = 2;
    await MANNSCHAFTSSTAERKE();
  case 0x61B2:
    return;
  default: throw new Error("Sprungziel " + pc);
  }
}
async function PAARUNG_SPIELER_ZEIGEN() {
  let L4 = 0;
  let pc = 0;
  for (;;) switch (pc) {
  case 0:
    await SCHRIFT(0, 700, 0, 42, 0, 1);
    L4 = g.Spielerzahl;
    g.v138c = 1;
    pc = 0x66C6; continue;
  case 0x61DC:
    g.v13e4 = (g.Spieltag * 16) - 16;
    g.v13ec = g.v13e4 + 16;
    g.HeimLiga = g.LigaVon[g.v138c];
    g.GastLiga = g.LigaVon[g.v138c];
  case 0x621D:
    g.v13e4 = g.v13e4 + 1;
    g.HeimNr = TRUNC(VAL(g.Spielplan$[g.v13e4]));
    if (g.SpielerVerein$[g.v138c] === g.VereinName$[g.HeimLiga][g.HeimNr]) { pc = 0x6284; continue; }
    pc = 0x646B; continue;
  case 0x6284:
    COLOR(g.FarbeDunkelrot);
    if (g.Spielerzahl !== 1) { pc = 0x62C2; continue; }
    g.v1400 = 1;
    TEXT(360, 92, g.VereinName$[g.HeimLiga][g.HeimNr]);
    pc = 0x6335; continue;
  case 0x62C2:
    if (g.v138c !== 1) { pc = 0x62FC; continue; }
    g.v1400 = 1;
    TEXT(470, 58, g.VereinName$[g.HeimLiga][g.HeimNr]);
    pc = 0x6335; continue;
  case 0x62FC:
    if (g.v138c !== 2) { pc = 0x6335; continue; }
    g.v1404 = 1;
    TEXT(470, 480, g.VereinName$[g.HeimLiga][g.HeimNr]);
  case 0x6335:
    g.v13e4 = g.v13e4 + 1;
    g.GastNr = TRUNC(VAL(g.Spielplan$[g.v13e4]));
    COLOR(g.FarbeBlau);
    if (g.Spielerzahl !== 1) { pc = 0x63A8; continue; }
    TEXT(850, 92, MKI$(8250) + g.VereinName$[g.GastLiga][g.GastNr]);
    pc = 0x6419; continue;
  case 0x63A8:
    if (g.v138c !== 1) { pc = 0x641B; continue; }
    if (!(g.SpielerVerein$[2] === g.VereinName$[g.GastLiga][g.GastNr])) { pc = 0x63E9; continue; }
    g.v1494 = 1;
  case 0x63E9:
    TEXT(940, 58, CHR$(58) + TRIM$(g.VereinName$[g.GastLiga][g.GastNr]));
  case 0x6419:
    pc = 0x645A; continue;
  case 0x641B:
    if (g.v138c !== 2) { pc = 0x645A; continue; }
    TEXT(940, 480, CHR$(58) + TRIM$(g.VereinName$[g.GastLiga][g.GastNr]));
  case 0x645A:
    await SYSTEMBONUS();
    COLOR(0);
    g.v1619 = 1;
  case 0x646B:
    if (g.v1619 !== 1) { pc = 0x6476; continue; }
    pc = 0x66AA; continue;
  case 0x6476:
    g.v13e4 = g.v13e4 + 1;
    g.GastNr = TRUNC(VAL(g.Spielplan$[g.v13e4]));
    if (g.SpielerVerein$[g.v138c] === g.VereinName$[g.GastLiga][g.GastNr]) { pc = 0x64D7; continue; }
    pc = 0x668F; continue;
  case 0x64D7:
    await SYSTEMBONUS();
    COLOR(g.FarbeBlau);
    if (g.Spielerzahl !== 1) { pc = 0x6546; continue; }
    TEXT(360, 92, g.VereinName$[g.HeimLiga][g.HeimNr]);
    COLOR(g.FarbeDunkelrot);
    TEXT(850, 92, MKI$(8250) + g.VereinName$[g.GastLiga][g.GastNr]);
    pc = 0x668F; continue;
  case 0x6546:
    if (g.v138c === 1) { pc = 0x6550; continue; }
    pc = 0x65EB; continue;
  case 0x6550:
    if (HI(g.v138c) === 0) { pc = 0x655A; continue; }
    pc = 0x65EB; continue;
  case 0x655A:
    if (!(g.SpielerVerein$[2] === g.VereinName$[g.HeimLiga][g.HeimNr])) { pc = 0x658F; continue; }
    g.v1494 = 1;
  case 0x658F:
    TEXT(470, 58, g.VereinName$[g.HeimLiga][g.HeimNr]);
    COLOR(g.FarbeDunkelrot);
    TEXT(940, 58, CHR$(58) + TRIM$(g.VereinName$[g.GastLiga][g.GastNr]));
    pc = 0x668F; continue;
  case 0x65EB:
    if (g.v138c === 2) { pc = 0x65F5; continue; }
    pc = 0x668F; continue;
  case 0x65F5:
    if (HI(g.v138c) === 0) { pc = 0x65FF; continue; }
    pc = 0x668F; continue;
  case 0x65FF:
    if (!(g.SpielerVerein$[1] === g.VereinName$[g.HeimLiga][g.HeimNr])) { pc = 0x6634; continue; }
    g.v1494 = 1;
  case 0x6634:
    TEXT(470, 480, g.VereinName$[g.HeimLiga][g.HeimNr]);
    COLOR(g.FarbeDunkelrot);
    TEXT(940, 480, CHR$(58) + TRIM$(g.VereinName$[g.GastLiga][g.GastNr]));
  case 0x668F:
    if (g.v13ec > g.v13e4) { pc = 0x621D; continue; }
  case 0x66AA:
    g.v1619 = 0;
    g.HeimLiga = 0;
    g.GastLiga = 0;
    g.v138c = g.v138c + 1;
  case 0x66C6:
    if (g.v138c <= L4) { pc = 0x61DC; continue; }
    return;
  default: throw new Error("Sprungziel " + pc);
  }
}
async function P4_66E4() {
  let L2 = 0, L4 = 0, L5 = 0, La = 0;
  let pc = 0;
  for (;;) switch (pc) {
  case 0:
    await SCHRIFT(0, 700, 0, 42, 0, 1);
    La = g.Spielerzahl;
    g.v138c = 1;
    pc = 0x6F30; continue;
  case 0x6711:
    if (g.DFBDabei[g.LigaVon[g.v138c]][g.NrVon[g.v138c]] === 1) { pc = 0x673E; continue; }
    pc = 0x6DCD; continue;
  case 0x673E:
    if (HI(g.DFBDabei[g.LigaVon[g.v138c]][g.NrVon[g.v138c]]) === 0) { pc = 0x6745; continue; }
    pc = 0x6DCD; continue;
  case 0x6745:
    g.v1528 = 1;
    g.SpielerImDFB[g.v138c] = 1;
    L4 = 0;
    L2 = 0;
  case 0x676D:
    L4 = L4 + 1;
    g.HeimLiga = TRUNC(VAL(LEFT$(g.DFBPaarung$[L4], 1)));
    g.HeimNr = TRUNC(VAL(RIGHT$(g.DFBPaarung$[L4], 2)));
    if (g.SpielerVerein$[g.v138c] === g.VereinName$[g.HeimLiga][g.HeimNr]) { pc = 0x6810; continue; }
    pc = 0x6A9F; continue;
  case 0x6810:
    COLOR(g.FarbeDunkelrot);
    g.A1d70$[g.v138c][1] = g.VereinName$[g.HeimLiga][g.HeimNr];
    if (g.Spielerzahl !== 1) { pc = 0x686F; continue; }
    g.v1400 = 1;
    TEXT(360, 90, g.VereinName$[g.HeimLiga][g.HeimNr]);
    pc = 0x68E2; continue;
  case 0x686F:
    if (g.v138c !== 1) { pc = 0x68A9; continue; }
    g.v1400 = 1;
    TEXT(470, 58, g.VereinName$[g.HeimLiga][g.HeimNr]);
    pc = 0x68E2; continue;
  case 0x68A9:
    if (g.v138c !== 2) { pc = 0x68E2; continue; }
    g.v1404 = 1;
    TEXT(470, 480, g.VereinName$[g.HeimLiga][g.HeimNr]);
  case 0x68E2:
    L4 = L4 + 1;
    g.GastLiga = TRUNC(VAL(LEFT$(g.DFBPaarung$[L4], 1)));
    g.GastNr = TRUNC(VAL(RIGHT$(g.DFBPaarung$[L4], 2)));
    g.A1d70$[g.v138c][2] = g.VereinName$[g.GastLiga][g.GastNr];
    COLOR(g.FarbeBlau);
    if (g.Spielerzahl !== 1) { pc = 0x69B0; continue; }
    TEXT(852, 90, MKI$(8250) + g.VereinName$[g.GastLiga][g.GastNr]);
    pc = 0x6A21; continue;
  case 0x69B0:
    if (g.v138c !== 1) { pc = 0x6A23; continue; }
    if (!(g.SpielerVerein$[2] === g.VereinName$[g.GastLiga][g.GastNr])) { pc = 0x69F1; continue; }
    g.v1494 = 1;
  case 0x69F1:
    TEXT(940, 58, CHR$(58) + TRIM$(g.VereinName$[g.GastLiga][g.GastNr]));
  case 0x6A21:
    pc = 0x6A95; continue;
  case 0x6A23:
    if (g.v138c !== 2) { pc = 0x6A95; continue; }
    if (!(g.SpielerVerein$[1] === g.VereinName$[g.GastLiga][g.GastNr])) { pc = 0x6A64; continue; }
    g.v1494 = 1;
  case 0x6A64:
    TEXT(940, 480, CHR$(58) + TRIM$(g.VereinName$[g.GastLiga][g.GastNr]));
  case 0x6A95:
    await SYSTEMBONUS();
    L5 = 1;
  case 0x6A9F:
    if (L5 !== 1) { pc = 0x6AAA; continue; }
    pc = 0x6DC5; continue;
  case 0x6AAA:
    g.v14b4 = L4;
    L4 = L4 + 1;
    g.GastLiga = TRUNC(VAL(LEFT$(g.DFBPaarung$[L4], 1)));
    g.GastNr = TRUNC(VAL(RIGHT$(g.DFBPaarung$[L4], 2)));
    if (g.SpielerVerein$[g.v138c] === g.VereinName$[g.GastLiga][g.GastNr]) { pc = 0x6B54; continue; }
    pc = 0x6DAC; continue;
  case 0x6B54:
    g.HeimLiga = TRUNC(VAL(LEFT$(g.DFBPaarung$[g.v14b4], 1)));
    g.HeimNr = TRUNC(VAL(RIGHT$(g.DFBPaarung$[g.v14b4], 2)));
    g.A1d70$[g.v138c][1] = g.VereinName$[g.HeimLiga][g.HeimNr];
    g.A1d70$[g.v138c][2] = g.VereinName$[g.GastLiga][g.GastNr];
    COLOR(g.FarbeBlau);
    if (g.Spielerzahl !== 1) { pc = 0x6C62; continue; }
    TEXT(360, 90, g.VereinName$[g.HeimLiga][g.HeimNr]);
    COLOR(g.FarbeDunkelrot);
    TEXT(850, 90, MKI$(8250) + g.VereinName$[g.GastLiga][g.GastNr]);
    pc = 0x6DA7; continue;
  case 0x6C62:
    if (g.v138c === 1) { pc = 0x6C6C; continue; }
    pc = 0x6D05; continue;
  case 0x6C6C:
    if (HI(g.v138c) === 0) { pc = 0x6C76; continue; }
    pc = 0x6D05; continue;
  case 0x6C76:
    if (!(g.SpielerVerein$[2] === g.VereinName$[g.GastLiga][g.GastNr])) { pc = 0x6CA9; continue; }
    g.v1494 = 1;
  case 0x6CA9:
    TEXT(470, 58, g.VereinName$[g.HeimLiga][g.HeimNr]);
    COLOR(g.FarbeDunkelrot);
    TEXT(930, 58, CHR$(58) + TRIM$(g.VereinName$[g.GastLiga][g.GastNr]));
    pc = 0x6DA7; continue;
  case 0x6D05:
    if (g.v138c === 2) { pc = 0x6D0F; continue; }
    pc = 0x6DA7; continue;
  case 0x6D0F:
    if (HI(g.v138c) === 0) { pc = 0x6D19; continue; }
    pc = 0x6DA7; continue;
  case 0x6D19:
    if (!(g.SpielerVerein$[1] === g.VereinName$[g.GastLiga][g.GastNr])) { pc = 0x6D4C; continue; }
    g.v1494 = 1;
  case 0x6D4C:
    TEXT(470, 480, g.VereinName$[g.HeimLiga][g.HeimNr]);
    COLOR(g.FarbeDunkelrot);
    TEXT(940, 480, CHR$(58) + TRIM$(g.VereinName$[g.GastLiga][g.GastNr]));
  case 0x6DA7:
    await SYSTEMBONUS();
  case 0x6DAC:
    if (g.v150c > L4) { pc = 0x676D; continue; }
  case 0x6DC5:
    L5 = 0;
    pc = 0x6F23; continue;
  case 0x6DCD:
    if (g.DFBDabei[g.LigaVon[g.v138c]][g.NrVon[g.v138c]] === 0) { pc = 0x6DFB; continue; }
    pc = 0x6F23; continue;
  case 0x6DFB:
    COLOR(g.FarbeDunkelrot);
    if (g.Spielerzahl !== 1) { pc = 0x6E60; continue; }
    TEXT(400, 90, TRIM$(g.VereinName$[g.LigaVon[1]][g.NrVon[1]]) + " ausgeschieden");
    g.A19a0[g.v138c] = 0;
    pc = 0x6EBF; continue;
  case 0x6E60:
    if (g.v138c !== 1) { pc = 0x6EC1; continue; }
    TEXT(470, 58, TRIM$(g.VereinName$[g.LigaVon[1]][g.NrVon[1]]) + " ausgeschieden");
    g.A19a0[g.v138c] = 0;
  case 0x6EBF:
    pc = 0x6F23; continue;
  case 0x6EC1:
    if (g.v138c !== 2) { pc = 0x6F23; continue; }
    TEXT(470, 480, TRIM$(g.VereinName$[g.LigaVon[2]][g.NrVon[2]]) + " ausgeschieden");
    g.A19a0[g.v138c] = 0;
  case 0x6F23:
    g.v138c = g.v138c + 1;
  case 0x6F30:
    if (g.v138c <= La) { pc = 0x6711; continue; }
    await SCHRIFT(0, 700, 0, 32, 0, 1);
    g.v138c = 0;
    L4 = 0;
    L2 = 0;
    L5 = 0;
    g.HeimLiga = 0;
    g.GastLiga = 0;
    return;
  default: throw new Error("Sprungziel " + pc);
  }
}
async function P4_6F7C() {
  let L2 = 0, L4 = 0, L5 = 0, La = 0;
  let pc = 0;
  for (;;) switch (pc) {
  case 0:
    await SCHRIFT(0, 700, 0, 42, 0, 1);
    La = g.Spielerzahl;
    g.v138c = 1;
    pc = 0x77DC; continue;
  case 0x6FA9:
    if (g.EuropaDabei[g.LigaVon[g.v138c]][g.NrVon[g.v138c]] === 1) { pc = 0x6FD6; continue; }
    pc = 0x7679; continue;
  case 0x6FD6:
    if (HI(g.EuropaDabei[g.LigaVon[g.v138c]][g.NrVon[g.v138c]]) === 0) { pc = 0x6FDD; continue; }
    pc = 0x7679; continue;
  case 0x6FDD:
    g.v152c = 1;
    g.SpielerImEuropa[g.v138c] = 1;
    L4 = 0;
    L2 = 0;
  case 0x7005:
    L4 = L4 + 1;
    g.HeimLiga = TRUNC(VAL(LEFT$(g.EuropaPaarung$[L4], 1)));
    g.HeimNr = TRUNC(VAL(RIGHT$(g.EuropaPaarung$[L4], 2)));
    if (g.SpielerVerein$[g.v138c] === g.VereinName$[g.HeimLiga][g.HeimNr]) { pc = 0x70A8; continue; }
    pc = 0x734B; continue;
  case 0x70A8:
    COLOR(g.FarbeDunkelrot);
    g.A1d90$[g.v138c][1] = g.VereinName$[g.HeimLiga][g.HeimNr];
    if (g.Spielerzahl !== 1) { pc = 0x7107; continue; }
    g.v1400 = 1;
    TEXT(360, 90, g.VereinName$[g.HeimLiga][g.HeimNr]);
    pc = 0x7153; continue;
  case 0x7107:
    if (!((g.Spielerzahl === 2) && (g.v138c === 1))) { pc = 0x7155; continue; }
    g.v1400 = 1;
    TEXT(470, 58, g.VereinName$[g.HeimLiga][g.HeimNr]);
  case 0x7153:
    pc = 0x718E; continue;
  case 0x7155:
    if (g.v138c !== 2) { pc = 0x718E; continue; }
    g.v1404 = 1;
    TEXT(470, 480, g.VereinName$[g.HeimLiga][g.HeimNr]);
  case 0x718E:
    L4 = L4 + 1;
    g.GastLiga = TRUNC(VAL(LEFT$(g.EuropaPaarung$[L4], 1)));
    g.GastNr = TRUNC(VAL(RIGHT$(g.EuropaPaarung$[L4], 2)));
    COLOR(g.FarbeBlau);
    g.A1d90$[g.v138c][2] = g.VereinName$[g.GastLiga][g.GastNr];
    if (g.Spielerzahl !== 1) { pc = 0x725C; continue; }
    TEXT(850, 90, MKI$(8250) + g.VereinName$[g.GastLiga][g.GastNr]);
    pc = 0x72CD; continue;
  case 0x725C:
    if (g.v138c !== 1) { pc = 0x72CF; continue; }
    if (!(g.SpielerVerein$[2] === g.VereinName$[g.GastLiga][g.GastNr])) { pc = 0x729D; continue; }
    g.v1494 = 1;
  case 0x729D:
    TEXT(940, 58, CHR$(58) + TRIM$(g.VereinName$[g.GastLiga][g.GastNr]));
  case 0x72CD:
    pc = 0x7341; continue;
  case 0x72CF:
    if (g.v138c !== 2) { pc = 0x7341; continue; }
    if (!(g.SpielerVerein$[1] === g.VereinName$[g.GastLiga][g.GastNr])) { pc = 0x7310; continue; }
    g.v1494 = 1;
  case 0x7310:
    TEXT(940, 480, CHR$(58) + TRIM$(g.VereinName$[g.GastLiga][g.GastNr]));
  case 0x7341:
    await SYSTEMBONUS();
    L5 = 1;
  case 0x734B:
    if (L5 !== 1) { pc = 0x7356; continue; }
    pc = 0x7671; continue;
  case 0x7356:
    g.v14b4 = L4;
    L4 = L4 + 1;
    g.GastLiga = TRUNC(VAL(LEFT$(g.EuropaPaarung$[L4], 1)));
    g.GastNr = TRUNC(VAL(RIGHT$(g.EuropaPaarung$[L4], 2)));
    if (g.SpielerVerein$[g.v138c] === g.VereinName$[g.GastLiga][g.GastNr]) { pc = 0x7400; continue; }
    pc = 0x7658; continue;
  case 0x7400:
    COLOR(g.FarbeBlau);
    g.HeimLiga = TRUNC(VAL(LEFT$(g.EuropaPaarung$[g.v14b4], 1)));
    g.HeimNr = TRUNC(VAL(RIGHT$(g.EuropaPaarung$[g.v14b4], 2)));
    g.A1d90$[g.v138c][1] = g.VereinName$[g.HeimLiga][g.HeimNr];
    g.A1d90$[g.v138c][2] = g.VereinName$[g.GastLiga][g.GastNr];
    if (g.Spielerzahl !== 1) { pc = 0x750E; continue; }
    TEXT(360, 90, g.VereinName$[g.HeimLiga][g.HeimNr]);
    COLOR(g.FarbeDunkelrot);
    TEXT(850, 90, MKI$(8250) + g.VereinName$[g.GastLiga][g.GastNr]);
    pc = 0x7653; continue;
  case 0x750E:
    if (g.v138c === 1) { pc = 0x7518; continue; }
    pc = 0x75B1; continue;
  case 0x7518:
    if (HI(g.v138c) === 0) { pc = 0x7522; continue; }
    pc = 0x75B1; continue;
  case 0x7522:
    if (!(g.SpielerVerein$[2] === g.VereinName$[g.GastLiga][g.GastNr])) { pc = 0x7555; continue; }
    g.v1494 = 1;
  case 0x7555:
    TEXT(470, 58, g.VereinName$[g.HeimLiga][g.HeimNr]);
    COLOR(g.FarbeDunkelrot);
    TEXT(940, 58, CHR$(58) + TRIM$(g.VereinName$[g.GastLiga][g.GastNr]));
    pc = 0x7653; continue;
  case 0x75B1:
    if (g.v138c === 2) { pc = 0x75BB; continue; }
    pc = 0x7653; continue;
  case 0x75BB:
    if (HI(g.v138c) === 0) { pc = 0x75C5; continue; }
    pc = 0x7653; continue;
  case 0x75C5:
    if (!(g.SpielerVerein$[1] === g.VereinName$[g.GastLiga][g.GastNr])) { pc = 0x75F8; continue; }
    g.v1494 = 1;
  case 0x75F8:
    TEXT(470, 480, g.VereinName$[g.HeimLiga][g.HeimNr]);
    COLOR(g.FarbeDunkelrot);
    TEXT(940, 480, CHR$(58) + TRIM$(g.VereinName$[g.GastLiga][g.GastNr]));
  case 0x7653:
    await SYSTEMBONUS();
  case 0x7658:
    if (g.v1518 > L4) { pc = 0x7005; continue; }
  case 0x7671:
    L5 = 0;
    pc = 0x77CF; continue;
  case 0x7679:
    if (g.EuropaDabei[g.LigaVon[g.v138c]][g.NrVon[g.v138c]] === 0) { pc = 0x76A7; continue; }
    pc = 0x77CF; continue;
  case 0x76A7:
    COLOR(g.FarbeDunkelrot);
    if (g.Spielerzahl !== 1) { pc = 0x770C; continue; }
    TEXT(400, 90, TRIM$(g.VereinName$[g.LigaVon[1]][g.NrVon[1]]) + " nicht dabei");
    g.A19d0[g.v138c] = 0;
    pc = 0x776B; continue;
  case 0x770C:
    if (g.v138c !== 1) { pc = 0x776D; continue; }
    TEXT(470, 58, TRIM$(g.VereinName$[g.LigaVon[1]][g.NrVon[1]]) + " nicht dabei");
    g.A19d0[g.v138c] = 0;
  case 0x776B:
    pc = 0x77CF; continue;
  case 0x776D:
    if (g.v138c !== 2) { pc = 0x77CF; continue; }
    TEXT(470, 480, TRIM$(g.VereinName$[g.LigaVon[2]][g.NrVon[2]]) + " nicht dabei");
    g.A19d0[g.v138c] = 0;
  case 0x77CF:
    g.v138c = g.v138c + 1;
  case 0x77DC:
    if (g.v138c <= La) { pc = 0x6FA9; continue; }
    await SCHRIFT(0, 700, 0, 32, 0, 1);
    g.v138c = 0;
    L4 = 0;
    L2 = 0;
    L5 = 0;
    g.HeimLiga = 0;
    g.GastLiga = 0;
    g.HeimNr = 0;
    g.GastNr = 0;
    return;
  default: throw new Error("Sprungziel " + pc);
  }
}
async function P5_0000() {
  let L2 = 0, L4 = 0, L5 = 0, La = 0;
  let pc = 0;
  for (;;) switch (pc) {
  case 0:
    await SCHRIFT(0, 700, 0, 42, 0, 1);
    La = g.Spielerzahl;
    g.v138c = 1;
    pc = 0x08B0; continue;
  case 0x002D:
    if (g.WeltDabei[g.LigaVon[g.v138c]][g.NrVon[g.v138c]] === 1) { pc = 0x005A; continue; }
    pc = 0x06FD; continue;
  case 0x005A:
    if (HI(g.WeltDabei[g.LigaVon[g.v138c]][g.NrVon[g.v138c]]) === 0) { pc = 0x0061; continue; }
    pc = 0x06FD; continue;
  case 0x0061:
    g.v1530 = 1;
    g.SpielerImWelt[g.v138c] = 1;
    L4 = 0;
    L2 = 0;
  case 0x0089:
    L4 = L4 + 1;
    g.HeimLiga = TRUNC(VAL(LEFT$(g.WeltPaarung$[L4], 2)));
    g.HeimNr = TRUNC(VAL(RIGHT$(g.WeltPaarung$[L4], 2)));
    if (g.SpielerVerein$[g.v138c] === g.VereinName$[g.HeimLiga][g.HeimNr]) { pc = 0x012C; continue; }
    pc = 0x03CF; continue;
  case 0x012C:
    COLOR(g.FarbeDunkelrot);
    g.A1da0$[g.v138c][1] = g.VereinName$[g.HeimLiga][g.HeimNr];
    if (g.Spielerzahl !== 1) { pc = 0x018B; continue; }
    g.v1400 = 1;
    TEXT(360, 90, g.VereinName$[g.HeimLiga][g.HeimNr]);
    pc = 0x01D7; continue;
  case 0x018B:
    if (!((g.Spielerzahl === 2) && (g.v138c === 1))) { pc = 0x01D9; continue; }
    g.v1400 = 1;
    TEXT(470, 58, g.VereinName$[g.HeimLiga][g.HeimNr]);
  case 0x01D7:
    pc = 0x0212; continue;
  case 0x01D9:
    if (g.v138c !== 2) { pc = 0x0212; continue; }
    g.v1404 = 1;
    TEXT(470, 480, g.VereinName$[g.HeimLiga][g.HeimNr]);
  case 0x0212:
    L4 = L4 + 1;
    g.GastLiga = TRUNC(VAL(LEFT$(g.WeltPaarung$[L4], 2)));
    g.GastNr = TRUNC(VAL(RIGHT$(g.WeltPaarung$[L4], 2)));
    g.A1da0$[g.v138c][2] = g.VereinName$[g.GastLiga][g.GastNr];
    COLOR(g.FarbeBlau);
    if (g.Spielerzahl !== 1) { pc = 0x02E0; continue; }
    TEXT(850, 90, MKI$(8250) + g.VereinName$[g.GastLiga][g.GastNr]);
    pc = 0x0351; continue;
  case 0x02E0:
    if (g.v138c !== 1) { pc = 0x0353; continue; }
    if (!(g.SpielerVerein$[2] === g.VereinName$[g.GastLiga][g.GastNr])) { pc = 0x0321; continue; }
    g.v1494 = 1;
  case 0x0321:
    TEXT(940, 58, CHR$(58) + TRIM$(g.VereinName$[g.GastLiga][g.GastNr]));
  case 0x0351:
    pc = 0x03C5; continue;
  case 0x0353:
    if (g.v138c !== 2) { pc = 0x03C5; continue; }
    if (!(g.SpielerVerein$[1] === g.VereinName$[g.GastLiga][g.GastNr])) { pc = 0x0394; continue; }
    g.v1494 = 1;
  case 0x0394:
    TEXT(940, 480, CHR$(58) + TRIM$(g.VereinName$[g.GastLiga][g.GastNr]));
  case 0x03C5:
    await SYSTEMBONUS();
    L5 = 1;
  case 0x03CF:
    if (L5 !== 1) { pc = 0x03DA; continue; }
    pc = 0x06F5; continue;
  case 0x03DA:
    g.v14b4 = L4;
    L4 = L4 + 1;
    g.GastLiga = TRUNC(VAL(LEFT$(g.WeltPaarung$[L4], 2)));
    g.GastNr = TRUNC(VAL(RIGHT$(g.WeltPaarung$[L4], 2)));
    if (g.SpielerVerein$[g.v138c] === g.VereinName$[g.GastLiga][g.GastNr]) { pc = 0x0484; continue; }
    pc = 0x06DC; continue;
  case 0x0484:
    COLOR(g.FarbeBlau);
    g.HeimLiga = TRUNC(VAL(LEFT$(g.WeltPaarung$[g.v14b4], 2)));
    g.HeimNr = TRUNC(VAL(RIGHT$(g.WeltPaarung$[g.v14b4], 2)));
    g.A1da0$[g.v138c][1] = g.VereinName$[g.HeimLiga][g.HeimNr];
    g.A1da0$[g.v138c][2] = g.VereinName$[g.GastLiga][g.GastNr];
    if (g.Spielerzahl !== 1) { pc = 0x0592; continue; }
    TEXT(360, 90, g.VereinName$[g.HeimLiga][g.HeimNr]);
    COLOR(g.FarbeDunkelrot);
    TEXT(850, 90, MKI$(8250) + g.VereinName$[g.GastLiga][g.GastNr]);
    pc = 0x06D7; continue;
  case 0x0592:
    if (g.v138c === 1) { pc = 0x059C; continue; }
    pc = 0x0635; continue;
  case 0x059C:
    if (HI(g.v138c) === 0) { pc = 0x05A6; continue; }
    pc = 0x0635; continue;
  case 0x05A6:
    if (!(g.SpielerVerein$[2] === g.VereinName$[g.GastLiga][g.GastNr])) { pc = 0x05D9; continue; }
    g.v1494 = 1;
  case 0x05D9:
    TEXT(470, 58, g.VereinName$[g.HeimLiga][g.HeimNr]);
    COLOR(g.FarbeDunkelrot);
    TEXT(940, 58, CHR$(58) + TRIM$(g.VereinName$[g.GastLiga][g.GastNr]));
    pc = 0x06D7; continue;
  case 0x0635:
    if (g.v138c === 2) { pc = 0x063F; continue; }
    pc = 0x06D7; continue;
  case 0x063F:
    if (HI(g.v138c) === 0) { pc = 0x0649; continue; }
    pc = 0x06D7; continue;
  case 0x0649:
    if (!(g.SpielerVerein$[1] === g.VereinName$[g.GastLiga][g.GastNr])) { pc = 0x067C; continue; }
    g.v1494 = 1;
  case 0x067C:
    TEXT(470, 480, g.VereinName$[g.HeimLiga][g.HeimNr]);
    COLOR(g.FarbeDunkelrot);
    TEXT(940, 480, CHR$(58) + TRIM$(g.VereinName$[g.GastLiga][g.GastNr]));
  case 0x06D7:
    await SYSTEMBONUS();
  case 0x06DC:
    if (g.v1520 > L4) { pc = 0x0089; continue; }
  case 0x06F5:
    L5 = 0;
    pc = 0x08A3; continue;
  case 0x06FD:
    if (g.WeltDabei[g.LigaVon[g.v138c]][g.NrVon[g.v138c]] === 0) { pc = 0x072B; continue; }
    pc = 0x08A3; continue;
  case 0x072B:
    g.A1da0$[g.v138c][1] = MKL$(1919247724) + SPACE$(16);
    g.A1da0$[g.v138c][2] = MKL$(1919247724) + SPACE$(16);
    COLOR(g.FarbeDunkelrot);
    if (g.Spielerzahl !== 1) { pc = 0x07E0; continue; }
    TEXT(400, 90, TRIM$(g.VereinName$[g.LigaVon[1]][g.NrVon[1]]) + " nicht dabei");
    g.A19e0[g.v138c] = 0;
    pc = 0x083F; continue;
  case 0x07E0:
    if (g.v138c !== 1) { pc = 0x0841; continue; }
    TEXT(470, 58, TRIM$(g.VereinName$[g.LigaVon[1]][g.NrVon[1]]) + " nicht dabei");
    g.A19e0[g.v138c] = 0;
  case 0x083F:
    pc = 0x08A3; continue;
  case 0x0841:
    if (g.v138c !== 2) { pc = 0x08A3; continue; }
    TEXT(470, 480, TRIM$(g.VereinName$[g.LigaVon[2]][g.NrVon[2]]) + " nicht dabei");
    g.A19e0[g.v138c] = 0;
  case 0x08A3:
    g.v138c = g.v138c + 1;
  case 0x08B0:
    if (g.v138c <= La) { pc = 0x002D; continue; }
    await SCHRIFT(0, 700, 0, 32, 0, 1);
    g.v138c = 0;
    L4 = 0;
    L2 = 0;
    L5 = 0;
    g.HeimLiga = 0;
    g.GastLiga = 0;
    g.HeimNr = 0;
    g.GastNr = 0;
    return;
  default: throw new Error("Sprungziel " + pc);
  }
}
async function SYSTEMBONUS() {
  let pc = 0;
  for (;;) switch (pc) {
  case 0:
    if (g.SpielerVerein$[g.v138c] === g.VereinName$[g.HeimLiga][g.HeimNr]) { pc = 0x093D; continue; }
    pc = 0x0CF5; continue;
  case 0x093D:
    if (g.System$[g.HeimLiga][g.HeimNr] === "433") { pc = 0x0966; continue; }
    pc = 0x0A46; continue;
  case 0x0966:
    if (!((g.System$[g.GastLiga][g.GastNr] === "424") || ((((g.System$[g.GastLiga][g.GastNr] === "154") || (g.System$[g.GastLiga][g.GastNr] === "244")) || (g.System$[g.GastLiga][g.GastNr] === "253")) || (g.System$[g.GastLiga][g.GastNr] === "343")))) { pc = 0x0A43; continue; }
    g.Sturm[g.HeimLiga][g.HeimNr] = g.Sturm[g.HeimLiga][g.HeimNr] + 1;
  case 0x0A43:
    pc = 0x0FB2; continue;
  case 0x0A46:
    if (((g.System$[g.HeimLiga][g.HeimNr] === "451") || (((g.System$[g.HeimLiga][g.HeimNr] === "532") || (g.System$[g.HeimLiga][g.HeimNr] === "352")) || (g.System$[g.HeimLiga][g.HeimNr] === "442")))) { pc = 0x0AE9; continue; }
    pc = 0x0BE8; continue;
  case 0x0AE9:
    if (!((g.System$[g.GastLiga][g.GastNr] === "424") || ((((g.System$[g.GastLiga][g.GastNr] === "154") || (g.System$[g.GastLiga][g.GastNr] === "244")) || (g.System$[g.GastLiga][g.GastNr] === "253")) || (g.System$[g.GastLiga][g.GastNr] === "343")))) { pc = 0x0BE5; continue; }
    g.Abwehr[g.HeimLiga][g.HeimNr] = g.Abwehr[g.HeimLiga][g.HeimNr] + 1;
    g.Sturm[g.HeimLiga][g.HeimNr] = g.Sturm[g.HeimLiga][g.HeimNr] + 1;
  case 0x0BE5:
    pc = 0x0FB2; continue;
  case 0x0BE8:
    if (g.System$[g.HeimLiga][g.HeimNr] === "541") { pc = 0x0C11; continue; }
    pc = 0x0FB2; continue;
  case 0x0C11:
    if (!((g.System$[g.GastLiga][g.GastNr] === "424") || ((((g.System$[g.GastLiga][g.GastNr] === "154") || (g.System$[g.GastLiga][g.GastNr] === "244")) || (g.System$[g.GastLiga][g.GastNr] === "253")) || (g.System$[g.GastLiga][g.GastNr] === "343")))) { pc = 0x0CF2; continue; }
    g.Abwehr[g.HeimLiga][g.HeimNr] = g.Abwehr[g.HeimLiga][g.HeimNr] + 2;
  case 0x0CF2:
    pc = 0x0FB2; continue;
  case 0x0CF5:
    if (g.SpielerVerein$[g.v138c] === g.VereinName$[g.GastLiga][g.GastNr]) { pc = 0x0D23; continue; }
    pc = 0x0FB2; continue;
  case 0x0D23:
    if (g.System$[g.GastLiga][g.GastNr] === "541") { pc = 0x0D4A; continue; }
    pc = 0x0E32; continue;
  case 0x0D4A:
    if (!((g.System$[g.HeimLiga][g.HeimNr] === "424") || ((((g.System$[g.HeimLiga][g.HeimNr] === "154") || (g.System$[g.HeimLiga][g.HeimNr] === "244")) || (g.System$[g.HeimLiga][g.HeimNr] === "253")) || (g.System$[g.HeimLiga][g.HeimNr] === "343")))) { pc = 0x0E2F; continue; }
    g.Abwehr[g.GastLiga][g.GastNr] = g.Abwehr[g.GastLiga][g.GastNr] + 1;
  case 0x0E2F:
    pc = 0x0FB2; continue;
  case 0x0E32:
    if (((g.System$[g.GastLiga][g.GastNr] === "451") || (((g.System$[g.GastLiga][g.GastNr] === "532") || (g.System$[g.GastLiga][g.GastNr] === "352")) || (g.System$[g.GastLiga][g.GastNr] === "442")))) { pc = 0x0ECD; continue; }
    pc = 0x0FB2; continue;
  case 0x0ECD:
    if (!((g.System$[g.HeimLiga][g.HeimNr] === "424") || ((((g.System$[g.HeimLiga][g.HeimNr] === "154") || (g.System$[g.HeimLiga][g.HeimNr] === "244")) || (g.System$[g.HeimLiga][g.HeimNr] === "253")) || (g.System$[g.HeimLiga][g.HeimNr] === "343")))) { pc = 0x0FB2; continue; }
    g.Sturm[g.GastLiga][g.GastNr] = g.Sturm[g.GastLiga][g.GastNr] + 1;
  case 0x0FB2:
    return;
  default: throw new Error("Sprungziel " + pc);
  }
}
async function ZUFALLSEREIGNIS() {
  let L2 = 0;
  let pc = 0;
  for (;;) switch (pc) {
  case 0:
    if (g.Spieltag >= 3) { pc = 0x0FC9; continue; }
    pc = 0x137B; continue;
  case 0x0FC9:
    g.v1618 = TRUNC(RANDOM(5, 331748)) + 1;
    if (g.v1618 === 1) { pc = 0x0FEF; continue; }
    pc = 0x137B; continue;
  case 0x0FEF:
    await P10_763E();
    g.v1618 = 0;
    g.v1618 = TRUNC(RANDOM(2, 331796)) + 1;
    await PAUSE(5);
    if (g.v1618 === 1) { pc = 0x1029; continue; }
    pc = 0x1141; continue;
  case 0x1029:
    COLOR(g.FarbeBlau);
    RESTORE(0x3AD8);
    g.v161c = TRUNC(RANDOM(20, 331860)) + 1;
    L2 = g.v161c;
    g.v1614 = 1;
    pc = 0x1096; continue;
  case 0x1062:
    g.A1e00$[g.v1614] = READ$();
    g.Meldung$ = g.A1e00$[g.v1614];
    if (false) { pc = 0x109E; continue; }
    g.v1614 = g.v1614 + 1;
  case 0x1096:
    if (g.v1614 <= L2) { pc = 0x1062; continue; }
  case 0x109E:
    g.v1614 = TRUNC(RANDOM(4, 331962)) + 1;
    g.v1488 = g.v1614 * 50000;
    g.v138c = g.Saison[g.AktSpieler];
    g.v1484 = g.v138c * g.v1488;
    await P10_73FA();
    g.Kapital[g.AktSpieler] = g.Kapital[g.AktSpieler] - g.v1484;
    g.AusgabenSumme[g.AktSpieler] = g.AusgabenSumme[g.AktSpieler] + g.v1484;
    pc = 0x1262; continue;
  case 0x1141:
    if ((g.v1618 - 1) === 1) { pc = 0x114D; continue; }
    pc = 0x1262; continue;
  case 0x114D:
    COLOR(g.FarbeDunkelrot);
    RESTORE(0x3CC7);
    g.v161c = TRUNC(RANDOM(20, 332152)) + 1;
    L2 = g.v161c;
    g.v1614 = 1;
    pc = 0x11BA; continue;
  case 0x1186:
    g.A1e00$[g.v1614] = READ$();
    g.Meldung$ = g.A1e00$[g.v1614];
    if (false) { pc = 0x11C2; continue; }
    g.v1614 = g.v1614 + 1;
  case 0x11BA:
    if (g.v1614 <= L2) { pc = 0x1186; continue; }
  case 0x11C2:
    g.v1614 = TRUNC(RANDOM(4, 332254)) + 1;
    g.v1488 = g.v1614 * 50000;
    g.v138c = g.Saison[g.AktSpieler];
    g.v1484 = g.v138c * g.v1488;
    await P10_73C8();
    g.Kapital[g.AktSpieler] = g.Kapital[g.AktSpieler] + g.v1484;
    g.EinnahmenSumme[g.AktSpieler] = g.EinnahmenSumme[g.AktSpieler] + g.v1484;
  case 0x1262:
    COLOR(g.FarbeBlau);
    await SCHRIFT(0, 700, 0, 64, 0, 1);
    g.v1694$ = "Manager " + g.ManagerName$[g.AktSpieler];
    TEXT(300, 120, g.v1694$);
    TEXT(300, 190, "-------------------------");
    COLOR(g.FarbeDunkelrot);
    await SCHRIFT(0, 700, 0, 48, 0, 1);
    TEXT(300, 250, g.Meldung$);
    if (g.v1618 !== 1) { pc = 0x1334; continue; }
    PRINT_AT(15, 8);
    PRINT("Kosten:  ", 0);
    PRINT_USING("###,###,### Euro", g.v1484);
    PRINT("", 1);
    pc = 0x1376; continue;
  case 0x1334:
    if ((g.v1618 - 1) !== 1) { pc = 0x1376; continue; }
    PRINT_AT(15, 8);
    PRINT("Gewinn:  ", 0);
    PRINT_USING("###,###,### Euro", g.v1484);
    PRINT("", 1);
  case 0x1376:
    await P10_766E();
  case 0x137B:
    g.v138c = 0;
    g.v1614 = 0;
    g.v161c = 0;
    g.Meldung$ = "";
    return;
  default: throw new Error("Sprungziel " + pc);
  }
}
async function GROSSEREIGNIS() {
  let L2 = 0;
  let pc = 0;
  for (;;) switch (pc) {
  case 0:
    if ((g.Kapital[g.AktSpieler] >= 200000001) || ((g.Kapital[g.AktSpieler] >= 150000001) && (g.Stadion[g.LigaVon[g.AktSpieler]][g.NrVon[g.AktSpieler]] >= 219001))) { pc = 0x141F; continue; }
    pc = 0x1613; continue;
  case 0x141F:
    await P10_763E();
    g.v1618 = 0;
    await PAUSE(5);
    COLOR(g.FarbeBlau);
    RESTORE(0x3E28);
    g.v161c = TRUNC(RANDOM(20, 332891)) + 1;
    L2 = g.v161c;
    g.v1614 = 1;
    pc = 0x149D; continue;
  case 0x1469:
    g.A1e00$[g.v1614] = READ$();
    g.Meldung$ = g.A1e00$[g.v1614];
    if (false) { pc = 0x14A5; continue; }
    g.v1614 = g.v1614 + 1;
  case 0x149D:
    if (g.v1614 <= L2) { pc = 0x1469; continue; }
  case 0x14A5:
    g.v1348 = TRUNC(RANDOM(4, 333000)) + 1;
    g.v138c = g.Saison[g.AktSpieler];
    g.v1484 = TRUNC((g.v138c * 800000) * g.v1348);
    await P10_73FA();
    g.Kapital[g.AktSpieler] = g.Kapital[g.AktSpieler] - g.v1484;
    g.AusgabenSumme[g.AktSpieler] = g.AusgabenSumme[g.AktSpieler] + g.v1484;
    COLOR(g.FarbeBlau);
    await SCHRIFT(0, 700, 0, 64, 0, 1);
    g.v1694$ = "Manager " + g.ManagerName$[g.AktSpieler];
    TEXT(300, 120, g.v1694$);
    TEXT(300, 190, "-------------------------");
    COLOR(g.FarbeDunkelrot);
    await SCHRIFT(0, 700, 0, 48, 0, 1);
    TEXT(300, 250, g.Meldung$);
    PRINT_AT(15, 8);
    PRINT("Kosten:  ", 0);
    PRINT_USING("###,###,### Euro", g.v1484);
    PRINT("", 1);
    await P10_766E();
  case 0x1613:
    g.v138c = 0;
    g.v1614 = 0;
    g.v161c = 0;
    g.Meldung$ = "";
    return;
  default: throw new Error("Sprungziel " + pc);
  }
}
async function P5_1630() {
  let L10 = 0, L12 = 0, L14 = 0, L16 = 0, L18 = 0, L1a = 0, L1c = 0, L20 = 0, L4 = 0, L6 = 0, L8 = 0, LT6$ = "", La = 0, Lc = 0, Le = 0;
  let pc = 0;
  for (;;) switch (pc) {
  case 0:
    /* LOCAL_TEXTE 1   ; LT6$, LT10$ ... lokale Textvariablen */
    if (g.Spieltag >= 7) { pc = 0x1655; continue; }
    pc = 0x29E8; continue;
  case 0x1655:
    await PAUSE(2);
    L4 = TRUNC(RANDOM(20, 333438)) + 1;
    if (L4 >= 11) { pc = 0x168F; continue; }
    pc = 0x29E8; continue;
  case 0x168F:
    L20 = g.A1840[g.AktSpieler];
    L4 = 1;
    pc = 0x16ED; continue;
  case 0x16AD:
    g.v141c = L4 + 3;
    if (g.Verteidiger[g.AktSpieler][g.v141c - 3][12] < 131) { pc = 0x16E1; continue; }
    Lc = 1;
    La = 0;
  case 0x16E1:
    L4 = L4 + 1;
  case 0x16ED:
    if (L4 <= L20) { pc = 0x16AD; continue; }
    L20 = g.A1870[g.AktSpieler];
    L4 = 1;
    pc = 0x175F; continue;
  case 0x171F:
    g.v141c = L4 + 10;
    if (g.Mittelfeld[g.AktSpieler][g.v141c - 10][12] < 131) { pc = 0x1753; continue; }
    L10 = 1;
    Le = 0;
  case 0x1753:
    L4 = L4 + 1;
  case 0x175F:
    if (L4 <= L20) { pc = 0x171F; continue; }
    L20 = g.A1880[g.AktSpieler];
    L4 = 1;
    pc = 0x17D1; continue;
  case 0x1791:
    g.v141c = L4 + 17;
    if (g.Stuermer[g.AktSpieler][g.v141c - 17][12] < 131) { pc = 0x17C5; continue; }
    L14 = 1;
    L12 = 0;
  case 0x17C5:
    L4 = L4 + 1;
  case 0x17D1:
    if (L4 <= L20) { pc = 0x1791; continue; }
    g.v141c = 0;
    if ((L14 === 1) && ((L10 === 1) && (Lc === 1))) { pc = 0x1832; continue; }
    pc = 0x1903; continue;
  case 0x1832:
    g.v1544 = TRUNC(RANDOM(24, 333908)) + 1;
    if (g.v1544 >= 10) { pc = 0x188E; continue; }
    g.v141c = TRUNC(RANDOM(g.A1840[g.AktSpieler], 333954) + 4);
    pc = 0x1900; continue;
  case 0x188E:
    if (g.v1544 >= 17) { pc = 0x18C8; continue; }
    g.v141c = TRUNC(RANDOM(g.A1870[g.AktSpieler], 334012) + 11);
    pc = 0x1900; continue;
  case 0x18C8:
    if (g.v1544 >= 24) { pc = 0x1900; continue; }
    g.v141c = TRUNC(RANDOM(g.A1880[g.AktSpieler], 334070) + 18);
  case 0x1900:
    pc = 0x1BE5; continue;
  case 0x1903:
    if ((L10 === 1) && (Lc === 1)) { pc = 0x192C; continue; }
    pc = 0x19C3; continue;
  case 0x192C:
    g.v1544 = TRUNC(RANDOM(24, 334158)) + 1;
    if (g.v1544 >= 11) { pc = 0x1988; continue; }
    g.v141c = TRUNC(RANDOM(g.A1840[g.AktSpieler], 334204) + 4);
    pc = 0x19C0; continue;
  case 0x1988:
    if (g.v1544 >= 24) { pc = 0x19C0; continue; }
    g.v141c = TRUNC(RANDOM(g.A1870[g.AktSpieler], 334262) + 11);
  case 0x19C0:
    pc = 0x1BE5; continue;
  case 0x19C3:
    if ((L14 === 1) && (L10 === 1)) { pc = 0x19EC; continue; }
    pc = 0x1A83; continue;
  case 0x19EC:
    g.v1544 = TRUNC(RANDOM(24, 334350)) + 1;
    if (g.v1544 >= 13) { pc = 0x1A48; continue; }
    g.v141c = TRUNC(RANDOM(g.A1870[g.AktSpieler], 334396) + 11);
    pc = 0x1A80; continue;
  case 0x1A48:
    if (g.v1544 >= 24) { pc = 0x1A80; continue; }
    g.v141c = TRUNC(RANDOM(g.A1880[g.AktSpieler], 334454) + 18);
  case 0x1A80:
    pc = 0x1BE5; continue;
  case 0x1A83:
    if ((L14 === 1) && (Lc === 1)) { pc = 0x1AAC; continue; }
    pc = 0x1B42; continue;
  case 0x1AAC:
    g.v1544 = TRUNC(RANDOM(24, 334542)) + 1;
    if (g.v1544 >= 11) { pc = 0x1B08; continue; }
    g.v141c = TRUNC(RANDOM(g.A1840[g.AktSpieler], 334588) + 4);
    pc = 0x1B77; continue;
  case 0x1B08:
    if (g.v1544 >= 24) { pc = 0x1B77; continue; }
    g.v141c = TRUNC(RANDOM(g.A1880[g.AktSpieler], 334646) + 18);
    pc = 0x1BAE; continue;
  case 0x1B42:
    if (Lc !== 1) { pc = 0x1B79; continue; }
    if (La !== 0) { pc = 0x1B79; continue; }
    g.v141c = TRUNC(RANDOM(g.A1840[g.AktSpieler], 334701) + 4);
  case 0x1B77:
    pc = 0x1BE5; continue;
  case 0x1B79:
    if (L10 !== 1) { pc = 0x1BB0; continue; }
    if (Le !== 0) { pc = 0x1BB0; continue; }
    g.v141c = TRUNC(RANDOM(g.A1870[g.AktSpieler], 334756) + 11);
  case 0x1BAE:
    pc = 0x1BE5; continue;
  case 0x1BB0:
    if (L14 !== 1) { pc = 0x1BE5; continue; }
    if (L12 !== 0) { pc = 0x1BE5; continue; }
    g.v141c = TRUNC(RANDOM(g.A1880[g.AktSpieler], 334811) + 18);
  case 0x1BE5:
    if (g.v141c >= 1) { pc = 0x1BF7; continue; }
    pc = 0x29E8; continue;
  case 0x1BF7:
    g.v15f6 = GET(0, 0, g.FensterBreite, g.FensterHoehe);
    await P10_7604();
    SETMOUSE(700, 480);
    DEFFILL(0);
    PBOX(115, 150, 1310, 700);
    DEFFILL(8);
    PBOX(120, 155, 1305, 695);
    PBOX(170, 435, 500, 500);
    PBOX(925, 435, 1250, 500);
    PBOX(170, 595, 600, 655);
    PBOX(660, 595, 1250, 655);
    await SCHRIFT(0, 700, 0, 48, 0, 1);
    COLOR(g.FarbeBlau);
    TEXT(210, 444, "Angenommen");
    TEXT(975, 444, "Abgelehnt");
    TEXT(210, 600, "Spieler - Info");
    TEXT(710, 600, "Transfermarkt - Info");
  case 0x1CFD:
    g.v1354 = TRUNC(RANDOM(15, 335135)) + 1;
    if (!((g.VereinName$[1][g.v1354] !== g.SpielerVerein$[2]) && (g.VereinName$[1][g.v1354] !== g.SpielerVerein$[1]))) { pc = 0x1CFD; continue; }
    await SCHRIFT(0, 700, 0, 64, 0, 1);
    TEXT(420, 180, "Manager, " + TRIM$(g.ManagerName$[g.AktSpieler]));
    COLOR(g.FarbeDunkelrot);
    TEXT(420, 250, TRIM$(g.VereinName$[1][g.v1354]));
    COLOR(g.FarbeBlau);
    await SCHRIFT(0, 700, 0, 36, 0, 1);
    if (g.v141c < 10) { pc = 0x1E0A; continue; }
    pc = 0x2106; continue;
  case 0x1E0A:
    g.Wahl = 2;
    TEXT(260, 320, "macht Dir ein Transfer - Angebot für Verteidiger");
  case 0x1E25:
    L8 = 0;
    L6 = 0;
    g.v141c = TRUNC(RANDOM(g.A1840[g.AktSpieler], 335436) + 4);
    if (g.Verteidiger[g.AktSpieler][g.v141c - 3][12] < 131) { pc = 0x1EA0; continue; }
    L8 = idiv(g.Verteidiger[g.AktSpieler][g.v141c - 3][12] - 100, 2);
  case 0x1EA0:
    if (L6 >= 0) { pc = 0x1EAA; continue; }
    pc = 0x1E25; continue;
  case 0x1EAA:
    if (L6 > 0) { pc = 0x1EB6; continue; }
    if (L8 > 0) { pc = 0x1EB6; continue; }
    pc = 0x1E25; continue;
  case 0x1EB6:
    await SCHRIFT(0, 700, 0, 64, 0, 1);
    COLOR(g.FarbeDunkelrot);
    TEXT(530, 365, g.A1dc0$[g.AktSpieler][g.v141c - 3]);
    COLOR(g.FarbeBlau);
    await SCHRIFT(0, 700, 0, 48, 0, 1);
    L18 = TRUNC((((g.Verteidiger[g.AktSpieler][g.v141c - 3][1] * g.Verteidiger[g.AktSpieler][g.v141c - 3][1]) * g.Verteidiger[g.AktSpieler][g.v141c - 3][1]) * 100000) * (L8 / 100));
    L1c = TRUNC(((g.Verteidiger[g.AktSpieler][g.v141c - 3][1] * g.Verteidiger[g.AktSpieler][g.v141c - 3][1]) * g.Verteidiger[g.AktSpieler][g.v141c - 3][1]) * 100000);
    L1c = L1c + L18;
    if (g.Verteidiger[g.AktSpieler][g.v141c - 3][1] !== 7) { pc = 0x204C; continue; }
    if (L1c < 54000001) { pc = 0x20BC; continue; }
    L1c = 54000000;
    pc = 0x20BC; continue;
  case 0x204C:
    if (g.Verteidiger[g.AktSpieler][g.v141c - 3][1] !== 8) { pc = 0x2085; continue; }
    if (L1c < 75000001) { pc = 0x20BC; continue; }
    L1c = 75000000;
    pc = 0x20BC; continue;
  case 0x2085:
    if (g.Verteidiger[g.AktSpieler][g.v141c - 3][1] !== 9) { pc = 0x20BC; continue; }
    if (L1c < 80000001) { pc = 0x20BC; continue; }
    L1c = 80000000;
  case 0x20BC:
    L1c = await realAngebot(1, g.A1dc0$[g.AktSpieler][g.v141c - 3], g.Verteidiger[g.AktSpieler][g.v141c - 3][1], L1c);
    PRINT_AT(14, 11);
    PRINT(CHR$(32), 1);
    PRINT_AT(14, 11);
    PRINT_USING("Preisangebot:###,###,###", L1c);
    PRINT("", 1);
    pc = 0x271F; continue;
  case 0x2106:
    if (g.v141c < 17) { pc = 0x2118; continue; }
    pc = 0x2414; continue;
  case 0x2118:
    g.Wahl = 3;
    TEXT(205, 320, "macht Dir ein Transfer - Angebot für Mittelfeldspieler");
  case 0x2133:
    L8 = 0;
    L6 = 0;
    g.v141c = TRUNC(RANDOM(g.A1870[g.AktSpieler], 336218) + 11);
    if (g.Mittelfeld[g.AktSpieler][g.v141c - 10][12] < 131) { pc = 0x21AE; continue; }
    L8 = idiv(g.Mittelfeld[g.AktSpieler][g.v141c - 10][12] - 100, 2);
  case 0x21AE:
    if (L6 >= 0) { pc = 0x21B8; continue; }
    pc = 0x2133; continue;
  case 0x21B8:
    if (L6 > 0) { pc = 0x21C4; continue; }
    if (L8 > 0) { pc = 0x21C4; continue; }
    pc = 0x2133; continue;
  case 0x21C4:
    await SCHRIFT(0, 700, 0, 64, 0, 1);
    COLOR(g.FarbeDunkelrot);
    TEXT(530, 365, g.A1dd0$[g.AktSpieler][g.v141c - 10]);
    COLOR(g.FarbeBlau);
    await SCHRIFT(0, 700, 0, 48, 0, 1);
    L18 = TRUNC((((g.Mittelfeld[g.AktSpieler][g.v141c - 10][1] * g.Mittelfeld[g.AktSpieler][g.v141c - 10][1]) * g.Mittelfeld[g.AktSpieler][g.v141c - 10][1]) * 100000) * (L8 / 100));
    L1c = TRUNC(((g.Mittelfeld[g.AktSpieler][g.v141c - 10][1] * g.Mittelfeld[g.AktSpieler][g.v141c - 10][1]) * g.Mittelfeld[g.AktSpieler][g.v141c - 10][1]) * 100000);
    L1c = L1c + L18;
    if (g.Mittelfeld[g.AktSpieler][g.v141c - 10][1] !== 7) { pc = 0x235A; continue; }
    if (L1c < 54000001) { pc = 0x23CA; continue; }
    L1c = 54000000;
    pc = 0x23CA; continue;
  case 0x235A:
    if (g.Mittelfeld[g.AktSpieler][g.v141c - 10][1] !== 8) { pc = 0x2393; continue; }
    if (L1c < 75000001) { pc = 0x23CA; continue; }
    L1c = 75000000;
    pc = 0x23CA; continue;
  case 0x2393:
    if (g.Mittelfeld[g.AktSpieler][g.v141c - 10][1] !== 9) { pc = 0x23CA; continue; }
    if (L1c < 80000001) { pc = 0x23CA; continue; }
    L1c = 80000000;
  case 0x23CA:
    L1c = await realAngebot(2, g.A1dd0$[g.AktSpieler][g.v141c - 10], g.Mittelfeld[g.AktSpieler][g.v141c - 10][1], L1c);
    PRINT_AT(14, 11);
    PRINT(CHR$(32), 1);
    PRINT_AT(14, 11);
    PRINT_USING("Preisangebot:###,###,###", L1c);
    PRINT("", 1);
    pc = 0x271F; continue;
  case 0x2414:
    if (g.v141c < 24) { pc = 0x2426; continue; }
    pc = 0x271F; continue;
  case 0x2426:
    g.Wahl = 4;
    TEXT(280, 320, "macht Dir ein Transfer - Angebot für Stürmer");
  case 0x2441:
    L8 = 0;
    L6 = 0;
    g.v141c = TRUNC(RANDOM(g.A1880[g.AktSpieler], 337000) + 18);
    if (g.Stuermer[g.AktSpieler][g.v141c - 17][12] < 131) { pc = 0x24BC; continue; }
    L8 = idiv(g.Stuermer[g.AktSpieler][g.v141c - 17][12] - 100, 2);
  case 0x24BC:
    if (L6 >= 0) { pc = 0x24C6; continue; }
    pc = 0x2441; continue;
  case 0x24C6:
    if (L6 > 0) { pc = 0x24D2; continue; }
    if (L8 > 0) { pc = 0x24D2; continue; }
    pc = 0x2441; continue;
  case 0x24D2:
    await SCHRIFT(0, 700, 0, 64, 0, 1);
    COLOR(g.FarbeDunkelrot);
    TEXT(530, 365, g.A1de0$[g.AktSpieler][g.v141c - 17]);
    COLOR(g.FarbeBlau);
    await SCHRIFT(0, 700, 0, 48, 0, 1);
    L18 = TRUNC((((g.Stuermer[g.AktSpieler][g.v141c - 17][1] * g.Stuermer[g.AktSpieler][g.v141c - 17][1]) * g.Stuermer[g.AktSpieler][g.v141c - 17][1]) * 100000) * (L8 / 100));
    L1c = TRUNC(((g.Stuermer[g.AktSpieler][g.v141c - 17][1] * g.Stuermer[g.AktSpieler][g.v141c - 17][1]) * g.Stuermer[g.AktSpieler][g.v141c - 17][1]) * 100000);
    L1c = L1c + L18;
    if (g.Stuermer[g.AktSpieler][g.v141c - 17][1] !== 7) { pc = 0x2668; continue; }
    if (L1c < 54000001) { pc = 0x26D8; continue; }
    L1c = 54000000;
    pc = 0x26D8; continue;
  case 0x2668:
    if (g.Stuermer[g.AktSpieler][g.v141c - 17][1] !== 8) { pc = 0x26A1; continue; }
    if (L1c < 75000001) { pc = 0x26D8; continue; }
    L1c = 75000000;
    pc = 0x26D8; continue;
  case 0x26A1:
    if (g.Stuermer[g.AktSpieler][g.v141c - 17][1] !== 9) { pc = 0x26D8; continue; }
    if (L1c < 80000001) { pc = 0x26D8; continue; }
    L1c = 80000000;
  case 0x26D8:
    L1c = await realAngebot(3, g.A1de0$[g.AktSpieler][g.v141c - 17], g.Stuermer[g.AktSpieler][g.v141c - 17][1], L1c);
    PRINT_AT(14, 11);
    PRINT(CHR$(32), 1);
    PRINT_AT(14, 11);
    PRINT_USING("Preisangebot:###,###,###", L1c);
    PRINT("", 1);
  case 0x271F:
    await P10_73C8();
  case 0x2724:
    g.v1354 = 0;
    g.v1408 = 0;
    await P10_766E();
    if (!((g.v1354 === 1) && ((((g.v1398 < 1250) && (g.v1398 >= 661)) && (g.v139c >= 596)) && (g.v139c < 655)))) { pc = 0x27DA; continue; }
    g.v15f4 = GET(0, 0, g.FensterBreite, g.FensterHoehe);
    await P10_7604();
    await M_Transfermarkt();
    await P1_0D86();
    pc = 0x298E; continue;
  case 0x27DA:
    if (!((g.v1354 === 1) && ((((g.v1398 < 500) && (g.v1398 >= 171)) && (g.v139c >= 436)) && (g.v139c < 500)))) { pc = 0x287C; continue; }
    g.v14dc = 1;
    g.v1424 = L1c;
    realAnnehmen(); await P10_41B4(); realAngenommen();
    g.v161b = 2;
    pc = 0x298E; continue;
  case 0x287C:
    if (!((g.v1354 === 1) && ((((g.v1398 < 600) && (g.v1398 >= 171)) && (g.v139c >= 596)) && (g.v139c < 655)))) { pc = 0x290C; continue; }
    g.v1408 = 1;
    await P9_0000();
    pc = 0x298E; continue;
  case 0x290C:
    if (!((g.v1354 === 1) && ((((g.v1398 < 1250) && (g.v1398 >= 926)) && (g.v139c >= 436)) && (g.v139c < 500)))) { pc = 0x298E; continue; }
    g.v161b = 2;
  case 0x298E:
    if ((g.v161b - 1) === 1) { pc = 0x299A; continue; }
    pc = 0x2724; continue;
  case 0x299A:
    await P1_0D6C();
    await PAUSE(3);
    L18 = 0;
    L16 = 0;
    g.v1354 = 0;
    L1c = 0;
    L1a = 0;
    g.v14dc = 0;
    LT6$ = "";
    L8 = 0;
    L6 = 0;
    g.Wahl = 0;
    Lc = 0;
    La = 0;
    L14 = 0;
    L12 = 0;
    g.v161b = 0;
  case 0x29E8:
    await PAUSE(3);
    return;
  default: throw new Error("Sprungziel " + pc);
  }
}
async function M_Abwerben() {
  await P5_2A02();
  await M_Aufstellung_Verkauf_Vertrag();
  await P5_2A02();
  return;
}
async function P5_2A02() {
  let pc = 0;
  for (;;) switch (pc) {
  case 0:
    if (g.AktSpieler !== 1) { pc = 0x2A1D; continue; }
    g.AktSpieler = 2;
    pc = 0x2A36; continue;
  case 0x2A1D:
    if (g.AktSpieler !== 2) { pc = 0x2A36; continue; }
    g.AktSpieler = 1;
  case 0x2A36:
    return;
  default: throw new Error("Sprungziel " + pc);
  }
}
async function P5_2A38() {
  let pc = 0;
  for (;;) switch (pc) {
  case 0:
    await P10_7604();
    await SCHRIFT(0, 700, 0, 48, 0, 1);
    if (g.Spielerzahl === 1) { pc = 0x2A5D; continue; }
    pc = 0x2E73; continue;
  case 0x2A5D:
    DEFFILL(8);
    PBOX(350, 7, 1415, 70);
    PBOX(350, 80, 1415, 190);
    PBOX(350, 200, 1415, 500);
    LINIE_VON(200, 863);
    LINIE_BIS(500, 863);
    PBOX(600, 510, 1415, 830);
    PBOX(5, 7, 340, 190);
    PBOX(5, 200, 340, 500);
    PBOX(5, 510, 590, 830);
    g.v1558 = 1;
    g.v155a = 0;
    await P6_4EF4();
    PUT(7, 202, g.v15fa);
    FREEBMP(g.v15fa);
    COLOR(g.FarbeBlau);
    TEXT(385, 16, STR$(g.Saison[1]) + ".Saison");
    if (!((g.WeltTag === 0) && ((g.EuropaTag === 0) && (g.DFBTag === 0)))) { pc = 0x2BDC; continue; }
    TEXT(650, 16, STR$(g.Spieltag) + ".Spieltag / " + STR$(g.LigaVon[1]) + ".Bundesliga");
    pc = 0x3599; continue;
  case 0x2BDC:
    if (g.DFBTag === 1) { pc = 0x2BE6; continue; }
    pc = 0x2CB9; continue;
  case 0x2BE6:
    if (HI(g.DFBTag) === 0) { pc = 0x2BF0; continue; }
    pc = 0x2CB9; continue;
  case 0x2BF0:
    if (g.v150c < 17) { pc = 0x2C28; continue; }
    TEXT(700, 16, STR$(g.v1510) + ".Runde  D F B - P O K A L");
    pc = 0x2C92; continue;
  case 0x2C28:
    if (g.v150c !== 16) { pc = 0x2C4C; continue; }
    TEXT(700, 16, "DFB-Pokal-Achtel-Finale");
    pc = 0x2CB6; continue;
  case 0x2C4C:
    if (g.v150c !== 8) { pc = 0x2C70; continue; }
    TEXT(700, 16, "DFB-Pokal-Viertel-Finale");
    pc = 0x2CB6; continue;
  case 0x2C70:
    if (g.v150c !== 4) { pc = 0x2C94; continue; }
    TEXT(700, 16, "DFB-Pokal   Halb-Finale");
  case 0x2C92:
    pc = 0x2CB6; continue;
  case 0x2C94:
    if (g.v150c !== 2) { pc = 0x2CB6; continue; }
    TEXT(700, 16, "DFB - Pokal - Endspiel");
  case 0x2CB6:
    pc = 0x3599; continue;
  case 0x2CB9:
    if (g.EuropaTag === 1) { pc = 0x2CC3; continue; }
    pc = 0x2D96; continue;
  case 0x2CC3:
    if (HI(g.EuropaTag) === 0) { pc = 0x2CCD; continue; }
    pc = 0x2D96; continue;
  case 0x2CCD:
    if (g.v1518 < 17) { pc = 0x2D05; continue; }
    TEXT(750, 16, STR$(g.v151c) + ".Runde  Europa - Pokal");
    pc = 0x2D6F; continue;
  case 0x2D05:
    if (g.v1518 !== 16) { pc = 0x2D29; continue; }
    TEXT(750, 16, "Europa-Pokal-Achtel-Finale");
    pc = 0x2D93; continue;
  case 0x2D29:
    if (g.v1518 !== 8) { pc = 0x2D4D; continue; }
    TEXT(680, 16, "Europa-Pokal-Viertel-Finale");
    pc = 0x2D93; continue;
  case 0x2D4D:
    if (g.v1518 !== 4) { pc = 0x2D71; continue; }
    TEXT(700, 16, "Europa-Pokal  Halb-Finale");
  case 0x2D6F:
    pc = 0x2D93; continue;
  case 0x2D71:
    if (g.v1518 !== 2) { pc = 0x2D93; continue; }
    TEXT(750, 16, "Europa - Pokal - Endspiel");
  case 0x2D93:
    pc = 0x3599; continue;
  case 0x2D96:
    if (g.WeltTag === 1) { pc = 0x2DA0; continue; }
    pc = 0x3599; continue;
  case 0x2DA0:
    if (HI(g.WeltTag) === 0) { pc = 0x2DAA; continue; }
    pc = 0x3599; continue;
  case 0x2DAA:
    if (g.v1520 < 17) { pc = 0x2DE2; continue; }
    TEXT(750, 16, STR$(g.v1524) + ".Runde  Welt - Pokal");
    pc = 0x2E4C; continue;
  case 0x2DE2:
    if (g.v1520 !== 16) { pc = 0x2E06; continue; }
    TEXT(750, 16, "Welt-Pokal-Achtel-Finale");
    pc = 0x2E70; continue;
  case 0x2E06:
    if (g.v1520 !== 8) { pc = 0x2E2A; continue; }
    TEXT(750, 16, "Welt-Pokal-Viertel-Finale");
    pc = 0x2E70; continue;
  case 0x2E2A:
    if (g.v1520 !== 4) { pc = 0x2E4E; continue; }
    TEXT(700, 16, "Welt-Pokal   Halb-Finale");
  case 0x2E4C:
    pc = 0x2E70; continue;
  case 0x2E4E:
    if (g.v1520 !== 2) { pc = 0x2E70; continue; }
    TEXT(750, 16, "Welt-Pokal-Endspiel");
  case 0x2E70:
    pc = 0x3599; continue;
  case 0x2E73:
    if (g.Spielerzahl === 2) { pc = 0x2E7E; continue; }
    pc = 0x3599; continue;
  case 0x2E7E:
    DEFFILL(8);
    PBOX(1, 1, 450, 405);
    PBOX(460, 1, 1422, 405);
    PBOX(1, 415, 450, 826);
    PBOX(460, 415, 1422, 826);
    LINIE_VON(55, 460);
    LINIE_BIS(55, 1422);
    LINIE_VON(473, 460);
    LINIE_BIS(473, 1422);
    LINIE_VON(132, 460);
    LINIE_BIS(132, 1422);
    LINIE_VON(553, 460);
    LINIE_BIS(553, 1422);
    LINIE_VON(132, 760);
    LINIE_BIS(405, 760);
    LINIE_VON(132, 1125);
    LINIE_BIS(405, 1125);
    LINIE_VON(553, 760);
    LINIE_BIS(826, 760);
    LINIE_VON(553, 1125);
    LINIE_BIS(826, 1125);
    g.v15fc = (await LOADBMP(g.Pfad$ + "\\Bild2\\normal1.bmp"));
    PUT(762, 134, g.v15fc);
    PUT(762, 555, g.v15fc);
    FREEBMP(g.v15fc);
    TEXT(480, 3, STR$(g.Saison[1]) + ".Saison");
    TEXT(480, 422, STR$(g.Saison[1]) + ".Saison");
    await SCHRIFT(0, 700, 0, 36, 0, 1);
    TEXT(700, 95, CHR$(48));
    TEXT(942, 95, ":           0");
    TEXT(700, 516, CHR$(48));
    TEXT(942, 516, ":           0");
    await SCHRIFT(0, 700, 0, 48, 0, 1);
    COLOR(g.FarbeBlau);
    if ((g.WeltTag === 0) && ((g.EuropaTag === 0) && (g.DFBTag === 0))) { pc = 0x30DC; continue; }
    pc = 0x317F; continue;
  case 0x30DC:
    TEXT(750, 3, STR$(g.Spieltag) + ".Spieltag - " + STR$(g.LigaVon[1]) + ".Bundesliga");
    TEXT(750, 422, STR$(g.Spieltag) + ".Spieltag - " + STR$(g.LigaVon[2]) + ".Bundesliga");
    pc = 0x3587; continue;
  case 0x317F:
    if (g.DFBTag === 1) { pc = 0x3189; continue; }
    pc = 0x32D8; continue;
  case 0x3189:
    if (HI(g.DFBTag) === 0) { pc = 0x3193; continue; }
    pc = 0x32D8; continue;
  case 0x3193:
    if (g.v150c < 17) { pc = 0x31F3; continue; }
    TEXT(750, 3, STR$(g.v1510) + ".Runde  D F B - P O K A L");
    TEXT(750, 422, STR$(g.v1510) + ".Runde  D F B - P O K A L");
    pc = 0x3263; continue;
  case 0x31F3:
    if (g.v150c !== 16) { pc = 0x322C; continue; }
    TEXT(750, 3, "DFB-Pokal-Achtel-Finale");
    TEXT(750, 422, "DFB-Pokal-Achtel-Finale");
    pc = 0x329C; continue;
  case 0x322C:
    if (g.v150c !== 8) { pc = 0x3265; continue; }
    TEXT(750, 3, "DFB-Pokal-Viertel-Finale");
    TEXT(750, 422, "DFB-Pokal-Viertel-Finale");
  case 0x3263:
    pc = 0x32D5; continue;
  case 0x3265:
    if (g.v150c !== 4) { pc = 0x329E; continue; }
    TEXT(750, 3, "DFB-Pokal - Halb-Finale");
    TEXT(750, 422, "DFB-Pokal-Halb-Finale");
  case 0x329C:
    pc = 0x32D5; continue;
  case 0x329E:
    if (g.v150c !== 2) { pc = 0x32D5; continue; }
    TEXT(750, 3, "DFB-Pokal-Endspiel");
    TEXT(750, 422, "DFB-Pokal-Endspiel");
  case 0x32D5:
    pc = 0x3587; continue;
  case 0x32D8:
    if (g.EuropaTag === 1) { pc = 0x32E2; continue; }
    pc = 0x3431; continue;
  case 0x32E2:
    if (HI(g.EuropaTag) === 0) { pc = 0x32EC; continue; }
    pc = 0x3431; continue;
  case 0x32EC:
    if (g.v1518 < 17) { pc = 0x334C; continue; }
    TEXT(750, 3, STR$(g.v151c) + ".Runde  Europa-Pokal");
    TEXT(750, 422, STR$(g.v151c) + ".Runde  Europa-Pokal");
    pc = 0x33BC; continue;
  case 0x334C:
    if (g.v1518 !== 16) { pc = 0x3385; continue; }
    TEXT(750, 3, "Europa-Pokal-Achtel-Finale");
    TEXT(750, 422, "Europa-Pokal-Achtel-Finale");
    pc = 0x33F5; continue;
  case 0x3385:
    if (g.v1518 !== 8) { pc = 0x33BE; continue; }
    TEXT(730, 3, "Europa-Pokal-Viertel-Finale");
    TEXT(730, 422, "Europa-Pokal-Viertel-Finale");
  case 0x33BC:
    pc = 0x342E; continue;
  case 0x33BE:
    if (g.v1518 !== 4) { pc = 0x33F7; continue; }
    TEXT(750, 3, "Europa-Pokal-Halb-Finale");
    TEXT(750, 422, "Europa-Pokal-Halb-Finale");
  case 0x33F5:
    pc = 0x342E; continue;
  case 0x33F7:
    if (g.v1518 !== 2) { pc = 0x342E; continue; }
    TEXT(750, 3, "Europa-Pokal-Endspiel");
    TEXT(750, 422, "Europa-Pokal-Endspiel");
  case 0x342E:
    pc = 0x3587; continue;
  case 0x3431:
    if (g.WeltTag === 1) { pc = 0x343B; continue; }
    pc = 0x3587; continue;
  case 0x343B:
    if (HI(g.WeltTag) === 0) { pc = 0x3445; continue; }
    pc = 0x3587; continue;
  case 0x3445:
    if (g.v1520 < 17) { pc = 0x34A5; continue; }
    TEXT(750, 3, STR$(g.v1524) + ".Runde  Welt-Pokal");
    TEXT(750, 422, STR$(g.v1524) + ".Runde  Welt-Pokal");
    pc = 0x3515; continue;
  case 0x34A5:
    if (g.v1520 !== 16) { pc = 0x34DE; continue; }
    TEXT(750, 3, "Welt-Pokal-Achtel-Finale");
    TEXT(750, 422, "Welt-Pokal-Achtel-Finale");
    pc = 0x354E; continue;
  case 0x34DE:
    if (g.v1520 !== 8) { pc = 0x3517; continue; }
    TEXT(750, 3, "Welt-Pokal-Viertel-Finale");
    TEXT(750, 422, "Welt-Pokal-Viertel-Finale");
  case 0x3515:
    pc = 0x3587; continue;
  case 0x3517:
    if (g.v1520 !== 4) { pc = 0x3550; continue; }
    TEXT(750, 3, "Welt-Pokal-Halb-Finale");
    TEXT(750, 422, "Welt-Pokal-Halb-Finale");
  case 0x354E:
    pc = 0x3587; continue;
  case 0x3550:
    if (g.v1520 !== 2) { pc = 0x3587; continue; }
    TEXT(750, 3, "Welt-Pokal-Endspiel");
    TEXT(750, 422, "Welt-Pokal-Endspiel");
  case 0x3587:
    await SCHRIFT(0, 700, 0, 32, 0, 1);
  case 0x3599:
    await SCHRIFT(0, 700, 0, 36, 0, 1);
    COLOR(0);
    return;
  default: throw new Error("Sprungziel " + pc);
  }
}
async function SPIELTAG() {
  let pc = 0;
  for (;;) switch (pc) {
  case 0:
    await P5_2A38();
    DEFMOUSE(2);
    await SCHRIFT(0, 700, 0, 48, 0, 1);
    await SPIELTAG_VORBEREITUNG();
    RESTORE(0x4350);
    g.v1608 = 0;
  case 0x35E7:
    g.v161a = 0;
  case 0x35EC:
    if (!((g.WeltTag === 0) && ((g.EuropaTag === 0) && (g.DFBTag === 0)))) { pc = 0x3637; continue; }
    g.v1360 = READ_ZAHL();
  case 0x3637:
    if (!((g.WeltTag === 0) && (((g.DFBTag === 0) && (g.Spielerzahl === 1)) && (g.EuropaTag === 0)))) { pc = 0x36BF; continue; }
    TEXT(20, 30, CHR$(32) + STR$(g.v1360) + ".Liga         ");
    pc = 0x375D; continue;
  case 0x36BF:
    if (!((g.WeltTag === 0) && (((g.DFBTag === 0) && (g.Spielerzahl === 2)) && (g.EuropaTag === 0)))) { pc = 0x375D; continue; }
    TEXT(20, 30, STR$(g.v1360) + ".Liga    ");
    TEXT(20, 450, STR$(g.v1360) + ".Liga    ");
  case 0x375D:
    await PAUSE(5);
    SETMOUSE(50, 120);
    g.v13a0 = 0;
  case 0x3775:
    await P5_4F6E();
    if (!((g.WeltTag === 0) && ((g.EuropaTag === 0) && (g.DFBTag === 0)))) { pc = 0x37E3; continue; }
    g.v13e4 = (g.Spieltag * 16) - 16;
    g.v13ec = g.v13e4 + 16;
    pc = 0x3830; continue;
  case 0x37E3:
    if (!((g.WeltTag === 1) || ((g.EuropaTag === 1) || (g.DFBTag === 1)))) { pc = 0x3830; continue; }
    g.v13e4 = 0;
  case 0x3830:
    g.v138c = 0;
  case 0x3838:
    await NAECHSTE_PAARUNG();
    await ANGRIFF();
    if ((g.v13ec ^ g.v13e4) !== 0) { pc = 0x3858; continue; }
    pc = 0x38EA; continue;
  case 0x3858:
    await P5_5E1C();
    if (((g.v1520 ^ g.v13e4) === 0) && (g.WeltTag === 1)) { pc = 0x38EA; continue; }
    if (((g.v1518 ^ g.v13e4) === 0) && (g.EuropaTag === 1)) { pc = 0x38EA; continue; }
    if (((g.v150c ^ g.v13e4) === 0) && (g.DFBTag === 1)) { pc = 0x38EA; continue; }
    pc = 0x3838; continue;
  case 0x38EA:
    if (g.v13a0 < 10) { pc = 0x3775; continue; }
    g.v13a0 = 0;
    if (!(((g.LigaVon[2] ^ g.v1360) === 0) || ((((g.EuropaTag === 1) || (g.DFBTag === 1)) || (g.WeltTag === 1)) || ((g.LigaVon[1] ^ g.v1360) === 0)))) { pc = 0x39C9; continue; }
    await P10_7452();
    if (g.Spielerzahl !== 2) { pc = 0x39C9; continue; }
    if ((g.LigaVon[2] ^ g.LigaVon[1]) === 0) { pc = 0x39C9; continue; }
    await PAUSE(15);
  case 0x39C9:
    if (((g.v1520 ^ g.v13e4) === 0) && (g.WeltTag === 1)) { pc = 0x3A67; continue; }
    if (((g.v1518 ^ g.v13e4) === 0) && (g.EuropaTag === 1)) { pc = 0x3A67; continue; }
    if (((g.v150c ^ g.v13e4) === 0) && (g.DFBTag === 1)) { pc = 0x3A67; continue; }
    if (g.v1360 === 1) { pc = 0x3A5D; continue; }
    pc = 0x35EC; continue;
  case 0x3A5D:
    if (HI(g.v1360) === 0) { pc = 0x3A67; continue; }
    pc = 0x35EC; continue;
  case 0x3A67:
    DEFMOUSE(0);
    await P5_4000();
    await NACH_DEM_SPIEL();
    await P5_45F4();
    await P7_61A0();
    g.AktSpieler = 1;
    pc = 0x3AE2; continue;
  case 0x3A8A:
    g.Spielweise[g.AktSpieler] = 0;
    g.SpielweiseT$[g.AktSpieler] = "Technisch    ";
    g.Taktik$[g.AktSpieler] = "Normal";
    await P5_1630();
    g.AktSpieler = g.AktSpieler + 1;
  case 0x3AE2:
    if (g.AktSpieler <= 2) { pc = 0x3A8A; continue; }
    g.AktSpieler = 1;
    if (g.v161a !== 1) { pc = 0x3B49; continue; }
    await SCHRIFT(0, 700, 0, 70, 0, 1);
    COLOR(0);
    DEFFILL(8);
    PBOX(120, 12, 1300, 95);
    TEXT(140, 20, "Pokal läuft....................");
  case 0x3B49:
    await PAUSE(6);
    if (g.v161a === 0) { pc = 0x3B5C; continue; }
    pc = 0x35E7; continue;
  case 0x3B5C:
    await MANNSCHAFTSSTAERKE();
    await P8_4D1A();
    SETMOUSE(460, 60);
    await P1_1660();
    return;
  default: throw new Error("Sprungziel " + pc);
  }
}
async function SPIELTAG_VORBEREITUNG() {
  let pc = 0;
  for (;;) switch (pc) {
  case 0:
    if (!((g.WeltTag === 0) && ((g.EuropaTag === 0) && (g.DFBTag === 0)))) { pc = 0x3BC3; continue; }
    await PAARUNG_SPIELER_ZEIGEN();
    await ZUSCHAUER_EINNAHMEN();
    pc = 0x3C0F; continue;
  case 0x3BC3:
    if (g.DFBTag !== 1) { pc = 0x3BDD; continue; }
    await P4_66E4();
    await P8_0000();
    pc = 0x3C0F; continue;
  case 0x3BDD:
    if (g.EuropaTag !== 1) { pc = 0x3BF7; continue; }
    await P4_6F7C();
    await P8_0AEC();
    pc = 0x3C0F; continue;
  case 0x3BF7:
    if (g.WeltTag !== 1) { pc = 0x3C0F; continue; }
    await P5_0000();
    await P8_1170();
  case 0x3C0F:
    COLOR(0);
    if (!(((g.WeltTag === 0) && ((g.EuropaTag === 0) && (g.DFBTag === 0))) && (g.Spielerzahl === 1))) { pc = 0x3C7E; continue; }
    TEXT(20, 30, "4.Liga    ");
    pc = 0x3CEA; continue;
  case 0x3C7E:
    if (!(((g.WeltTag === 1) || ((g.EuropaTag === 1) || (g.DFBTag === 1))) && (g.Spielerzahl === 1))) { pc = 0x3CEC; continue; }
    TEXT(20, 30, "Moment");
  case 0x3CEA:
    pc = 0x3D66; continue;
  case 0x3CEC:
    if (!(((g.WeltTag === 0) && ((g.EuropaTag === 0) && (g.DFBTag === 0))) && (g.Spielerzahl === 2))) { pc = 0x3D69; continue; }
    TEXT(20, 30, "4.Liga   ");
    TEXT(20, 450, "4.Liga ");
  case 0x3D66:
    pc = 0x3DE9; continue;
  case 0x3D69:
    if (!(((g.WeltTag === 1) || ((g.EuropaTag === 1) || (g.DFBTag === 1))) && (g.Spielerzahl === 2))) { pc = 0x3DE9; continue; }
    TEXT(32, 30, "Moment  ");
    TEXT(32, 450, "Moment  ");
  case 0x3DE9:
    await SPERREN_ABBAUEN();
    ERASE("ToreTag");
    ERASE("GegentoreTag");
    ERASE("A1d80$");
    g.ToreTag = DIM([10, 16], 0, "ToreTag");
    g.GegentoreTag = DIM([10, 16], 0, "GegentoreTag");
    g.A1d80$ = DIM([2, 20], "", "A1d80$");
    g.v13ec = 0;
    g.v13a0 = 0;
    g.HeimNr = 0;
    g.GastNr = 0;
    g.v13e4 = 0;
    g.v138c = 0;
    return;
  default: throw new Error("Sprungziel " + pc);
  }
}
async function SPERREN_ABBAUEN() {
  let L4 = 0, L8 = 0, Lc = 0;
  let pc = 0;
  for (;;) switch (pc) {
  case 0:
    Lc = g.Spielerzahl;
    L4 = 1;
    pc = 0x3FDA; continue;
  case 0x3E72:
    L8 = 1;
    pc = 0x3EB8; continue;
  case 0x3E78:
    if (g.Torhueter[L4][L8][7] < 1) { pc = 0x3EAC; continue; }
    g.Torhueter[L4][L8][7] = g.Torhueter[L4][L8][7] - 1;
  case 0x3EAC:
    L8 = L8 + 1;
  case 0x3EB8:
    if (L8 <= 2) { pc = 0x3E78; continue; }
    L8 = 1;
    pc = 0x3F0F; continue;
  case 0x3ECF:
    if (g.Verteidiger[L4][L8][7] < 1) { pc = 0x3F03; continue; }
    g.Verteidiger[L4][L8][7] = g.Verteidiger[L4][L8][7] - 1;
  case 0x3F03:
    L8 = L8 + 1;
  case 0x3F0F:
    if (L8 <= 6) { pc = 0x3ECF; continue; }
    L8 = 1;
    pc = 0x3F66; continue;
  case 0x3F26:
    if (g.Mittelfeld[L4][L8][7] < 1) { pc = 0x3F5A; continue; }
    g.Mittelfeld[L4][L8][7] = g.Mittelfeld[L4][L8][7] - 1;
  case 0x3F5A:
    L8 = L8 + 1;
  case 0x3F66:
    if (L8 <= 6) { pc = 0x3F26; continue; }
    L8 = 1;
    pc = 0x3FBD; continue;
  case 0x3F7D:
    if (g.Stuermer[L4][L8][7] < 1) { pc = 0x3FB1; continue; }
    g.Stuermer[L4][L8][7] = g.Stuermer[L4][L8][7] - 1;
  case 0x3FB1:
    L8 = L8 + 1;
  case 0x3FBD:
    if (L8 <= 6) { pc = 0x3F7D; continue; }
    L4 = L4 + 1;
  case 0x3FDA:
    if (L4 <= Lc) { pc = 0x3E72; continue; }
    return;
  default: throw new Error("Sprungziel " + pc);
  }
}
async function P5_4000() {
  let pc = 0;
  for (;;) switch (pc) {
  case 0:
    if (!(((g.v14a0 === 1) || (g.v149c === 1)) && (g.DFBTag === 1))) { pc = 0x4057; continue; }
    g.v13a0 = 10;
    await P7_13CA();
    pc = 0x40AC; continue;
  case 0x4057:
    if (!(((g.v14a0 === 1) || (g.v149c === 1)) && (g.EuropaTag === 1))) { pc = 0x40AE; continue; }
    g.v13a0 = 10;
    await P7_1C24();
  case 0x40AC:
    pc = 0x4103; continue;
  case 0x40AE:
    if (!(((g.v14a0 === 1) || (g.v149c === 1)) && (g.WeltTag === 1))) { pc = 0x4103; continue; }
    g.v13a0 = 10;
    await P7_247E();
  case 0x4103:
    if ((g.v150c === 2) && (g.DFBTag === 1)) { pc = 0x412E; continue; }
    pc = 0x41D4; continue;
  case 0x412E:
    if (g.DFBDabei[g.HeimLiga][g.HeimNr] !== 0) { pc = 0x417D; continue; }
    g.A1a90[g.GastLiga][g.GastNr] = g.A1a90[g.GastLiga][g.GastNr] + 1;
    g.v1698$ = g.VereinName$[g.GastLiga][g.GastNr];
    pc = 0x41D1; continue;
  case 0x417D:
    if (g.DFBDabei[g.HeimLiga][g.HeimNr] !== 1) { pc = 0x41D1; continue; }
    g.A1a90[g.HeimLiga][g.HeimNr] = g.A1a90[g.HeimLiga][g.HeimNr] + 1;
    g.v1698$ = g.VereinName$[g.HeimLiga][g.HeimNr];
  case 0x41D1:
    pc = 0x4373; continue;
  case 0x41D4:
    if ((g.v1518 === 2) && (g.EuropaTag === 1)) { pc = 0x41FF; continue; }
    pc = 0x42A5; continue;
  case 0x41FF:
    if (g.EuropaDabei[g.HeimLiga][g.HeimNr] !== 0) { pc = 0x424E; continue; }
    g.A1aa0[g.GastLiga][g.GastNr] = g.A1aa0[g.GastLiga][g.GastNr] + 1;
    g.v169c$ = g.VereinName$[g.GastLiga][g.GastNr];
    pc = 0x42A2; continue;
  case 0x424E:
    if (g.EuropaDabei[g.HeimLiga][g.HeimNr] !== 1) { pc = 0x42A2; continue; }
    g.A1aa0[g.HeimLiga][g.HeimNr] = g.A1aa0[g.HeimLiga][g.HeimNr] + 1;
    g.v169c$ = g.VereinName$[g.HeimLiga][g.HeimNr];
  case 0x42A2:
    pc = 0x4373; continue;
  case 0x42A5:
    if ((g.v1520 === 2) && (g.WeltTag === 1)) { pc = 0x42D0; continue; }
    pc = 0x4373; continue;
  case 0x42D0:
    if (g.WeltDabei[g.HeimLiga][g.HeimNr] !== 0) { pc = 0x431F; continue; }
    g.A1ab0[g.GastLiga][g.GastNr] = g.A1ab0[g.GastLiga][g.GastNr] + 1;
    g.v16a0$ = g.VereinName$[g.GastLiga][g.GastNr];
    pc = 0x4373; continue;
  case 0x431F:
    if (g.WeltDabei[g.HeimLiga][g.HeimNr] !== 1) { pc = 0x4373; continue; }
    g.A1ab0[g.HeimLiga][g.HeimNr] = g.A1ab0[g.HeimLiga][g.HeimNr] + 1;
    g.v16a0$ = g.VereinName$[g.HeimLiga][g.HeimNr];
  case 0x4373:
    return;
  default: throw new Error("Sprungziel " + pc);
  }
}
async function NACH_DEM_SPIEL() {
  let L4 = 0;
  let pc = 0;
  for (;;) switch (pc) {
  case 0:
    if (!((g.WeltTag === 0) && ((g.EuropaTag === 0) && (g.DFBTag === 0)))) { pc = 0x43C5; continue; }
    await EINSAETZE_VERTRAEGE();
    await PUNKTE_VERGEBEN();
    await TABELLE_SORTIEREN();
  case 0x43C5:
    if (g.Spielerzahl !== 2) { pc = 0x43F6; continue; }
    COLOR(0);
    PBOX(760, 132, 1125, 405);
    PBOX(760, 553, 1125, 826);
  case 0x43F6:
    L4 = g.Spielerzahl;
    g.v138c = 1;
    pc = 0x4568; continue;
  case 0x4409:
    if (!((((g.WeltTag === 1) && (g.SpielerImWelt[g.v138c] === 1)) || (((g.DFBTag === 1) && (g.SpielerImDFB[g.v138c] === 1)) || ((g.EuropaTag === 1) && (g.SpielerImEuropa[g.v138c] === 1)))) || (((g.EuropaTag === 0) && (g.DFBTag === 0)) && (g.WeltTag === 0)))) { pc = 0x455B; continue; }
    if (g.Spielweise[g.v138c] !== 2) { pc = 0x4518; continue; }
    g.v1619 = 6;
    pc = 0x453E; continue;
  case 0x4518:
    if (g.Spielweise[g.v138c] !== 1) { pc = 0x4539; continue; }
    g.v1619 = 4;
    pc = 0x453E; continue;
  case 0x4539:
    g.v1619 = 2;
  case 0x453E:
    g.v1378 = 0;
    g.v137c = 0;
    await KRAFTVERLUST();
    await ERHOLUNG();
    await KARTEN_VERLETZUNGEN();
  case 0x455B:
    g.v138c = g.v138c + 1;
  case 0x4568:
    if (g.v138c <= L4) { pc = 0x4409; continue; }
    await P7_2E0E();
    /* API ShowCursor(1) */
    if (!((g.WeltTag === 0) && ((g.EuropaTag === 0) && (g.DFBTag === 0)))) { pc = 0x45DB; continue; }
    await P10_743E();
    await P10_766E();
    pc = 0x45F2; continue;
  case 0x45DB:
    if (g.v162d !== 1) { pc = 0x45F2; continue; }
    await P10_743E();
    await P10_766E();
    g.v162d = 0;
  case 0x45F2:
    return;
  default: throw new Error("Sprungziel " + pc);
  }
}
async function P5_45F4() {
  let L4 = 0;
  let pc = 0;
  for (;;) switch (pc) {
  case 0:
    ERASE("A17d0");
    g.A17d0 = DIM([2], 0, "A17d0");
    g.Spieltag = g.Spieltag + 1;
    if (g.DFBTag === 1) { pc = 0x4627; continue; }
    pc = 0x470F; continue;
  case 0x4627:
    if (HI(g.DFBTag) === 0) { pc = 0x4631; continue; }
    pc = 0x470F; continue;
  case 0x4631:
    L4 = g.Spielerzahl;
    g.v138c = 1;
    pc = 0x46AC; continue;
  case 0x4643:
    await P5_4EB4();
    if (g.DFBDabei[g.LigaVon[g.v138c]][g.NrVon[g.v138c]] !== 1) { pc = 0x469F; continue; }
    g.A1ac0[g.v138c] = g.v1510 * 10;
    g.v162e = 1;
  case 0x469F:
    g.v138c = g.v138c + 1;
  case 0x46AC:
    if (g.v138c <= L4) { pc = 0x4643; continue; }
    if (!(((g.v162e === 0) && (g.v160a === 1)) || (g.v162e === 1))) { pc = 0x4702; continue; }
    await P3_2102();
    await P10_766E();
  case 0x4702:
    g.Spieltag = g.Spieltag - 1;
    pc = 0x49FB; continue;
  case 0x470F:
    if (g.EuropaTag === 1) { pc = 0x4719; continue; }
    pc = 0x4800; continue;
  case 0x4719:
    if (HI(g.EuropaTag) === 0) { pc = 0x4723; continue; }
    pc = 0x4800; continue;
  case 0x4723:
    L4 = g.Spielerzahl;
    g.v138c = 1;
    pc = 0x479E; continue;
  case 0x4735:
    await P5_4EB4();
    if (g.EuropaDabei[g.LigaVon[g.v138c]][g.NrVon[g.v138c]] !== 1) { pc = 0x4791; continue; }
    g.A1ad0[g.v138c] = g.v151c * 15;
    g.v162e = 1;
  case 0x4791:
    g.v138c = g.v138c + 1;
  case 0x479E:
    if (g.v138c <= L4) { pc = 0x4735; continue; }
    if (!(((g.v162e === 0) && (g.v160a === 1)) || (g.v162e === 1))) { pc = 0x47F4; continue; }
    await P3_2C98();
    await P10_766E();
  case 0x47F4:
    g.Spieltag = g.Spieltag - 1;
    pc = 0x482D; continue;
  case 0x4800:
    if (!((g.WeltTag === 1) && (g.Spieltag === 30))) { pc = 0x4830; continue; }
    await LIZENZ_PRUEFUNG();
  case 0x482D:
    pc = 0x49FB; continue;
  case 0x4830:
    if (g.WeltTag === 1) { pc = 0x483A; continue; }
    pc = 0x4921; continue;
  case 0x483A:
    if (HI(g.WeltTag) === 0) { pc = 0x4844; continue; }
    pc = 0x4921; continue;
  case 0x4844:
    L4 = g.Spielerzahl;
    g.v138c = 1;
    pc = 0x48BF; continue;
  case 0x4856:
    await P5_4EB4();
    if (g.WeltDabei[g.LigaVon[g.v138c]][g.NrVon[g.v138c]] !== 1) { pc = 0x48B2; continue; }
    g.A1ae0[g.v138c] = g.v1524 * 20;
    g.v162e = 1;
  case 0x48B2:
    g.v138c = g.v138c + 1;
  case 0x48BF:
    if (g.v138c <= L4) { pc = 0x4856; continue; }
    if (!(((g.v162e === 0) && (g.v160a === 1)) || (g.v162e === 1))) { pc = 0x4915; continue; }
    await P3_34F8();
    await P10_766E();
  case 0x4915:
    g.Spieltag = g.Spieltag - 1;
    pc = 0x495D; continue;
  case 0x4921:
    if (g.Spieltag >= 31) { pc = 0x4960; continue; }
    g.v1360 = g.LigaVon[1];
    await M_Tabelle();
    g.v1528 = 0;
    g.v152c = 0;
    g.v1530 = 0;
  case 0x495D:
    pc = 0x49FB; continue;
  case 0x4960:
    if (g.Spieltag === 31) { pc = 0x496A; continue; }
    pc = 0x49FB; continue;
  case 0x496A:
    if (HI(g.Spieltag) === 0) { pc = 0x4974; continue; }
    pc = 0x49FB; continue;
  case 0x4974:
    g.v1394 = 10;
    g.v1396 = 0;
    g.v1360 = g.LigaVon[1];
    await M_Tabelle();
    await P10_766E();
    await P9_60CE();
    if (!(((g.LigaVon[2] ^ g.LigaVon[1]) !== 0) && (g.Spielerzahl > 1))) { pc = 0x49FB; continue; }
    g.v1360 = g.LigaVon[2];
    await M_Tabelle();
    await P10_766E();
  case 0x49FB:
    if (g.DFBTag !== 1) { pc = 0x4A30; continue; }
    g.DFBTag = 0;
    g.v1360 = g.LigaVon[1];
    await M_Tabelle();
    pc = 0x4A98; continue;
  case 0x4A30:
    if (g.EuropaTag !== 1) { pc = 0x4A65; continue; }
    g.EuropaTag = 0;
    g.v1360 = g.LigaVon[1];
    await M_Tabelle();
    pc = 0x4A98; continue;
  case 0x4A65:
    if (g.WeltTag !== 1) { pc = 0x4A9B; continue; }
    g.WeltTag = 0;
    g.v1360 = g.LigaVon[1];
    await M_Tabelle();
  case 0x4A98:
    pc = 0x4EAC; continue;
  case 0x4A9B:
    if ((g.Spieltag === 28) || (((((g.Spieltag === 10) || (g.Spieltag === 5)) || (g.Spieltag === 15)) || (g.Spieltag === 20)) || (g.Spieltag === 25))) { pc = 0x4B2B; continue; }
    pc = 0x4BF7; continue;
  case 0x4B2B:
    g.DFBTag = 1;
    await P3_1B96();
    if (g.Spielerzahl !== 1) { pc = 0x4B80; continue; }
    if (!((g.DFBDabei[g.LigaVon[1]][g.NrVon[1]] === 0) && (g.v160a === 0))) { pc = 0x4BF4; continue; }
    g.v161a = 1;
    pc = 0x4BF4; continue;
  case 0x4B80:
    if (g.Spielerzahl !== 2) { pc = 0x4BF4; continue; }
    if (!((g.DFBDabei[g.LigaVon[2]][g.NrVon[2]] === 0) && ((g.DFBDabei[g.LigaVon[1]][g.NrVon[1]] === 0) && (g.v160a === 0)))) { pc = 0x4BF4; continue; }
    g.v161a = 1;
  case 0x4BF4:
    pc = 0x4EAC; continue;
  case 0x4BF7:
    if ((g.Spieltag === 29) || (((((g.Spieltag === 11) || (g.Spieltag === 6)) || (g.Spieltag === 16)) || (g.Spieltag === 21)) || (g.Spieltag === 26))) { pc = 0x4C87; continue; }
    pc = 0x4D53; continue;
  case 0x4C87:
    g.EuropaTag = 1;
    await P3_2700();
    if (g.Spielerzahl !== 1) { pc = 0x4CDC; continue; }
    if (!((g.EuropaDabei[g.LigaVon[1]][g.NrVon[1]] === 0) && (g.v160a === 0))) { pc = 0x4D50; continue; }
    g.v161a = 1;
    pc = 0x4D50; continue;
  case 0x4CDC:
    if (g.Spielerzahl !== 2) { pc = 0x4D50; continue; }
    if (!((g.EuropaDabei[g.LigaVon[2]][g.NrVon[2]] === 0) && ((g.EuropaDabei[g.LigaVon[1]][g.NrVon[1]] === 0) && (g.v160a === 0)))) { pc = 0x4D50; continue; }
    g.v161a = 1;
  case 0x4D50:
    pc = 0x4EAC; continue;
  case 0x4D53:
    if ((g.Spieltag === 30) || (((((g.Spieltag === 12) || (g.Spieltag === 7)) || (g.Spieltag === 17)) || (g.Spieltag === 22)) || (g.Spieltag === 27))) { pc = 0x4DE3; continue; }
    pc = 0x4EAC; continue;
  case 0x4DE3:
    g.WeltTag = 1;
    await P3_3B40();
    if (g.Spielerzahl !== 1) { pc = 0x4E38; continue; }
    if (!((g.WeltDabei[g.LigaVon[1]][g.NrVon[1]] === 0) && (g.v160a === 0))) { pc = 0x4EAC; continue; }
    g.v161a = 1;
    pc = 0x4EAC; continue;
  case 0x4E38:
    if (g.Spielerzahl !== 2) { pc = 0x4EAC; continue; }
    if (!((g.WeltDabei[g.LigaVon[2]][g.NrVon[2]] === 0) && ((g.WeltDabei[g.LigaVon[1]][g.NrVon[1]] === 0) && (g.v160a === 0)))) { pc = 0x4EAC; continue; }
    g.v161a = 1;
  case 0x4EAC:
    g.v162e = 0;
    return;
  default: throw new Error("Sprungziel " + pc);
  }
}
async function P5_4EB4() {
  let pc = 0;
  for (;;) switch (pc) {
  case 0:
    if (!((g.Eintritt[g.v138c] >= 41) && (g.LigaVon[g.v138c] === 1))) { pc = 0x4F12; continue; }
    g.Eintritt[g.v138c] = 40;
    pc = 0x4F6B; continue;
  case 0x4F12:
    if (!((g.Eintritt[g.v138c] >= 31) && (g.LigaVon[g.v138c] === 2))) { pc = 0x4F6B; continue; }
    g.Eintritt[g.v138c] = 30;
  case 0x4F6B:
    return;
  default: throw new Error("Sprungziel " + pc);
  }
}
async function P5_4F6E() {
  let pc = 0;
  for (;;) switch (pc) {
  case 0:
    g.v13a0 = g.v13a0 + 1;
    if (g.DFBTag === 1) { pc = 0x4F85; continue; }
    pc = 0x5044; continue;
  case 0x4F85:
    if (HI(g.DFBTag) === 0) { pc = 0x4F8F; continue; }
    pc = 0x5044; continue;
  case 0x4F8F:
    if (!((g.DFBDabei[g.LigaVon[1]][g.NrVon[1]] === 1) && (g.Spielerzahl === 1))) { pc = 0x4FD5; continue; }
    g.v162d = 1;
    await PAUSE(g.Tempo);
    pc = 0x5041; continue;
  case 0x4FD5:
    if (g.Spielerzahl !== 2) { pc = 0x5041; continue; }
    if (g.DFBDabei[g.LigaVon[1]][g.NrVon[1]] !== 1) { pc = 0x500F; continue; }
    g.v162d = 1;
    await PAUSE(g.Tempo);
    pc = 0x5041; continue;
  case 0x500F:
    if (g.DFBDabei[g.LigaVon[2]][g.NrVon[2]] !== 1) { pc = 0x5041; continue; }
    g.v162d = 1;
    await PAUSE(g.Tempo);
  case 0x5041:
    pc = 0x5285; continue;
  case 0x5044:
    if (g.EuropaTag === 1) { pc = 0x504E; continue; }
    pc = 0x510D; continue;
  case 0x504E:
    if (HI(g.EuropaTag) === 0) { pc = 0x5058; continue; }
    pc = 0x510D; continue;
  case 0x5058:
    if (!((g.EuropaDabei[g.LigaVon[1]][g.NrVon[1]] === 1) && (g.Spielerzahl === 1))) { pc = 0x509E; continue; }
    g.v162d = 1;
    await PAUSE(g.Tempo);
    pc = 0x510A; continue;
  case 0x509E:
    if (g.Spielerzahl !== 2) { pc = 0x510A; continue; }
    if (g.EuropaDabei[g.LigaVon[1]][g.NrVon[1]] !== 1) { pc = 0x50D8; continue; }
    g.v162d = 1;
    await PAUSE(g.Tempo);
    pc = 0x510A; continue;
  case 0x50D8:
    if (g.EuropaDabei[g.LigaVon[2]][g.NrVon[2]] !== 1) { pc = 0x510A; continue; }
    g.v162d = 1;
    await PAUSE(g.Tempo);
  case 0x510A:
    pc = 0x5285; continue;
  case 0x510D:
    if (g.WeltTag === 1) { pc = 0x5117; continue; }
    pc = 0x51D5; continue;
  case 0x5117:
    if (HI(g.WeltTag) === 0) { pc = 0x5121; continue; }
    pc = 0x51D5; continue;
  case 0x5121:
    if (!((g.WeltDabei[g.LigaVon[1]][g.NrVon[1]] === 1) && (g.Spielerzahl === 1))) { pc = 0x5167; continue; }
    g.v162d = 1;
    await PAUSE(g.Tempo);
    pc = 0x51D3; continue;
  case 0x5167:
    if (g.Spielerzahl !== 2) { pc = 0x51D3; continue; }
    if (g.WeltDabei[g.LigaVon[1]][g.NrVon[1]] !== 1) { pc = 0x51A1; continue; }
    g.v162d = 1;
    await PAUSE(g.Tempo);
    pc = 0x51D3; continue;
  case 0x51A1:
    if (g.WeltDabei[g.LigaVon[2]][g.NrVon[2]] !== 1) { pc = 0x522C; continue; }
    g.v162d = 1;
    await PAUSE(g.Tempo);
  case 0x51D3:
    pc = 0x522C; continue;
  case 0x51D5:
    if (!(((g.LigaVon[2] === 1) || (g.LigaVon[1] === 1)) && (g.v1360 === 1))) { pc = 0x522E; continue; }
    await PAUSE(g.Tempo);
  case 0x522C:
    pc = 0x5285; continue;
  case 0x522E:
    if (!(((g.LigaVon[2] === 2) || (g.LigaVon[1] === 2)) && (g.v1360 === 2))) { pc = 0x5285; continue; }
    await PAUSE(g.Tempo);
  case 0x5285:
    if ((g.v1614 === 0) && (g.Spielerzahl === 1)) { pc = 0x52A6; continue; }
    pc = 0x5383; continue;
  case 0x52A6:
    if (!(((g.EuropaDabei[g.LigaVon[1]][g.NrVon[1]] === 1) && (g.EuropaTag === 1)) || (((g.LigaVon[1] ^ g.v1360) === 0) || ((g.DFBDabei[g.LigaVon[1]][g.NrVon[1]] === 1) && (g.DFBTag === 1))))) { pc = 0x5380; continue; }
    TEXT(20, 30, "Anpfiff:");
    TEXT(180, 30, "1.Min.");
    await PAUSE(6);
    await P10_7452();
    g.v1614 = 1;
  case 0x5380:
    pc = 0x5893; continue;
  case 0x5383:
    if ((g.v1615 === 0) && ((((g.DFBTag === 0) && (g.Spielerzahl === 2)) && (g.WeltTag === 0)) && (g.EuropaTag === 0))) { pc = 0x53EB; continue; }
    pc = 0x5620; continue;
  case 0x53EB:
    await SCHRIFT(0, 700, 0, 36, 0, 1);
    if (((g.LigaVon[2] === 1) || (g.LigaVon[1] === 1)) && (g.v1360 === 1)) { pc = 0x544E; continue; }
    pc = 0x5506; continue;
  case 0x544E:
    if (g.LigaVon[1] !== 1) { pc = 0x54A0; continue; }
    TEXT(20, 30, "1.Min. ");
    if (g.LigaVon[2] !== 2) { pc = 0x54A0; continue; }
    TEXT(20, 450, "1.Liga ");
  case 0x54A0:
    if (g.LigaVon[2] !== 1) { pc = 0x54F2; continue; }
    TEXT(20, 450, "1.Min.");
    if (g.LigaVon[1] !== 2) { pc = 0x54F2; continue; }
    TEXT(20, 30, "1.Liga  ");
  case 0x54F2:
    await PAUSE(6);
    await P10_7452();
    g.v1615 = 1;
    pc = 0x5893; continue;
  case 0x5506:
    if (((g.LigaVon[2] === 2) || (g.LigaVon[1] === 2)) && ((g.v1614 === 0) && (g.v1360 === 2))) { pc = 0x5568; continue; }
    pc = 0x5893; continue;
  case 0x5568:
    if (g.LigaVon[1] !== 2) { pc = 0x55BA; continue; }
    TEXT(20, 30, "1.Min.");
    if (g.LigaVon[2] !== 1) { pc = 0x55BA; continue; }
    TEXT(20, 450, "2.Liga  ");
  case 0x55BA:
    if (g.LigaVon[2] !== 2) { pc = 0x560C; continue; }
    TEXT(20, 450, "1.Min.");
    if (g.LigaVon[1] !== 1) { pc = 0x560C; continue; }
    TEXT(20, 30, "2.Liga  ");
  case 0x560C:
    await PAUSE(6);
    await P10_7452();
    g.v1614 = 1;
    pc = 0x5893; continue;
  case 0x5620:
    if (((g.WeltTag === 1) || ((g.EuropaTag === 1) || (g.DFBTag === 1))) && ((g.v1614 === 0) && (g.Spielerzahl === 2))) { pc = 0x568D; continue; }
    pc = 0x5893; continue;
  case 0x568D:
    await SCHRIFT(0, 700, 0, 36, 0, 1);
    if (!((g.DFBTag === 1) && (g.DFBDabei[g.LigaVon[1]][g.NrVon[1]] === 1))) { pc = 0x56EE; continue; }
    TEXT(20, 30, "1.Min.");
  case 0x56EE:
    if (!((g.DFBTag === 1) && (g.DFBDabei[g.LigaVon[2]][g.NrVon[2]] === 1))) { pc = 0x5740; continue; }
    TEXT(20, 450, "1.Min.");
  case 0x5740:
    if (!((g.EuropaTag === 1) && (g.EuropaDabei[g.LigaVon[1]][g.NrVon[1]] === 1))) { pc = 0x578F; continue; }
    TEXT(20, 30, "1.Min.");
  case 0x578F:
    if (!((g.EuropaTag === 1) && (g.EuropaDabei[g.LigaVon[2]][g.NrVon[2]] === 1))) { pc = 0x57E1; continue; }
    TEXT(20, 450, "1.Min.");
  case 0x57E1:
    if (!((g.WeltTag === 1) && (g.WeltDabei[g.LigaVon[1]][g.NrVon[1]] === 1))) { pc = 0x5830; continue; }
    TEXT(20, 30, "1.Min.");
  case 0x5830:
    if (!((g.WeltTag === 1) && (g.WeltDabei[g.LigaVon[2]][g.NrVon[2]] === 1))) { pc = 0x5882; continue; }
    TEXT(20, 450, "1.Min.");
  case 0x5882:
    await PAUSE(6);
    await P10_7452();
    g.v1614 = 1;
  case 0x5893:
    return;
  default: throw new Error("Sprungziel " + pc);
  }
}
async function NAECHSTE_PAARUNG() {
  let pc = 0;
  for (;;) switch (pc) {
  case 0:
    g.v138c = g.v138c + 1;
    if (!((g.WeltTag === 0) && ((g.EuropaTag === 0) && (g.DFBTag === 0)))) { pc = 0x595B; continue; }
    g.v13e4 = g.v13e4 + 1;
    g.HeimNr = TRUNC(VAL(g.Spielplan$[g.v13e4]));
    g.v13e4 = g.v13e4 + 1;
    g.GastNr = TRUNC(VAL(g.Spielplan$[g.v13e4]));
    g.HeimLiga = g.v1360;
    g.GastLiga = g.v1360;
    pc = 0x5C4F; continue;
  case 0x595B:
    if (g.DFBTag === 1) { pc = 0x5965; continue; }
    pc = 0x5A58; continue;
  case 0x5965:
    if (HI(g.DFBTag) === 0) { pc = 0x596F; continue; }
    pc = 0x5A58; continue;
  case 0x596F:
    g.v13e4 = g.v13e4 + 1;
    g.HeimLiga = TRUNC(VAL(LEFT$(g.DFBPaarung$[g.v13e4], 1)));
    g.HeimNr = TRUNC(VAL(RIGHT$(g.DFBPaarung$[g.v13e4], 2)));
    g.v13e4 = g.v13e4 + 1;
    g.GastLiga = TRUNC(VAL(LEFT$(g.DFBPaarung$[g.v13e4], 1)));
    g.GastNr = TRUNC(VAL(RIGHT$(g.DFBPaarung$[g.v13e4], 2)));
    pc = 0x5C4F; continue;
  case 0x5A58:
    if (g.EuropaTag === 1) { pc = 0x5A62; continue; }
    pc = 0x5B55; continue;
  case 0x5A62:
    if (HI(g.EuropaTag) === 0) { pc = 0x5A6C; continue; }
    pc = 0x5B55; continue;
  case 0x5A6C:
    g.v13e4 = g.v13e4 + 1;
    g.HeimLiga = TRUNC(VAL(LEFT$(g.EuropaPaarung$[g.v13e4], 1)));
    g.HeimNr = TRUNC(VAL(RIGHT$(g.EuropaPaarung$[g.v13e4], 2)));
    g.v13e4 = g.v13e4 + 1;
    g.GastLiga = TRUNC(VAL(LEFT$(g.EuropaPaarung$[g.v13e4], 1)));
    g.GastNr = TRUNC(VAL(RIGHT$(g.EuropaPaarung$[g.v13e4], 2)));
    pc = 0x5C4F; continue;
  case 0x5B55:
    if (g.WeltTag === 1) { pc = 0x5B5F; continue; }
    pc = 0x5C4F; continue;
  case 0x5B5F:
    if (HI(g.WeltTag) === 0) { pc = 0x5B69; continue; }
    pc = 0x5C4F; continue;
  case 0x5B69:
    g.v13e4 = g.v13e4 + 1;
    g.HeimLiga = TRUNC(VAL(LEFT$(g.WeltPaarung$[g.v13e4], 2)));
    g.HeimNr = TRUNC(VAL(RIGHT$(g.WeltPaarung$[g.v13e4], 2)));
    g.v13e4 = g.v13e4 + 1;
    g.GastLiga = TRUNC(VAL(LEFT$(g.WeltPaarung$[g.v13e4], 2)));
    g.GastNr = TRUNC(VAL(RIGHT$(g.WeltPaarung$[g.v13e4], 2)));
  case 0x5C4F:
    if (((g.SpielerVerein$[1] === g.VereinName$[g.GastLiga][g.GastNr]) || (g.SpielerVerein$[1] === g.VereinName$[g.HeimLiga][g.HeimNr])) && (g.Spielerzahl === 1)) { pc = 0x5CBC; continue; }
    pc = 0x5D7C; continue;
  case 0x5CBC:
    TEXT(18, 30, "Zeit:   ");
    TEXT(180, 30, STR$((g.v1430 * 5) + (g.v13a0 * 9)) + ".Min.");
    TEXT(840, 550, "Zeit:   ");
    TEXT(1000, 550, STR$((g.v1430 * 5) + (g.v13a0 * 9)) + ".Min.");
    pc = 0x5E1A; continue;
  case 0x5D7C:
    if (g.Spielerzahl === 2) { pc = 0x5D87; continue; }
    pc = 0x5E1A; continue;
  case 0x5D87:
    TEXT(20, 30, STR$((g.v1430 * 5) + (g.v13a0 * 9)) + ".Min.  ");
    TEXT(20, 450, STR$((g.v1430 * 5) + (g.v13a0 * 9)) + ".Min.  ");
  case 0x5E1A:
    return;
  default: throw new Error("Sprungziel " + pc);
  }
}
async function P5_5E1C() {
  let pc = 0;
  for (;;) switch (pc) {
  case 0:
    if (g.v13a0 === 10) { pc = 0x5E29; continue; }
    pc = 0x6757; continue;
  case 0x5E29:
    if (HI(g.v13a0) === 0) { pc = 0x5E33; continue; }
    pc = 0x6757; continue;
  case 0x5E33:
    if (g.DFBTag === 1) { pc = 0x5E3D; continue; }
    pc = 0x6140; continue;
  case 0x5E3D:
    if (HI(g.DFBTag) === 0) { pc = 0x5E47; continue; }
    pc = 0x6140; continue;
  case 0x5E47:
    if (g.ToreTag[g.GastLiga][g.GastNr] >= g.ToreTag[g.HeimLiga][g.HeimNr]) { pc = 0x5EA8; continue; }
    g.DFBDabei[g.HeimLiga][g.HeimNr] = 1;
    g.DFBDabei[g.GastLiga][g.GastNr] = 0;
    pc = 0x5F07; continue;
  case 0x5EA8:
    if (g.ToreTag[g.GastLiga][g.GastNr] <= g.ToreTag[g.HeimLiga][g.HeimNr]) { pc = 0x5F0A; continue; }
    g.DFBDabei[g.HeimLiga][g.HeimNr] = 0;
    g.DFBDabei[g.GastLiga][g.GastNr] = 1;
  case 0x5F07:
    pc = 0x6757; continue;
  case 0x5F0A:
    if ((g.ToreTag[g.GastLiga][g.GastNr] ^ g.ToreTag[g.HeimLiga][g.HeimNr]) === 0) { pc = 0x5F3D; continue; }
    pc = 0x6757; continue;
  case 0x5F3D:
    if (!((g.SpielerVerein$[1] === g.VereinName$[g.GastLiga][g.GastNr]) || (g.SpielerVerein$[1] === g.VereinName$[g.HeimLiga][g.HeimNr]))) { pc = 0x5FE9; continue; }
    g.v149c = 1;
    g.v161e = g.HeimLiga;
    g.v1620 = g.HeimNr;
    g.v161f = g.GastLiga;
    g.v1621 = g.GastNr;
    if (g.v1494 !== 1) { pc = 0x5FE7; continue; }
    g.v14a0 = 1;
    g.v1622 = g.HeimLiga;
    g.v1624 = g.HeimNr;
    g.v1623 = g.GastLiga;
    g.v1625 = g.GastNr;
  case 0x5FE7:
    pc = 0x6062; continue;
  case 0x5FE9:
    if (!((g.SpielerVerein$[2] === g.VereinName$[g.GastLiga][g.GastNr]) || (g.SpielerVerein$[2] === g.VereinName$[g.HeimLiga][g.HeimNr]))) { pc = 0x6065; continue; }
    g.v14a0 = 1;
    g.v1622 = g.HeimLiga;
    g.v1624 = g.HeimNr;
    g.v1623 = g.GastLiga;
    g.v1625 = g.GastNr;
  case 0x6062:
    pc = 0x6757; continue;
  case 0x6065:
    g.v1390 = TRUNC(RANDOM(5, 352391)) + 1;
    if (g.v1390 >= 4) { pc = 0x60E4; continue; }
    g.ToreTag[g.HeimLiga][g.HeimNr] = g.ToreTag[g.HeimLiga][g.HeimNr] + 1;
    g.DFBDabei[g.HeimLiga][g.HeimNr] = 1;
    g.DFBDabei[g.GastLiga][g.GastNr] = 0;
    pc = 0x613D; continue;
  case 0x60E4:
    if (g.v1390 < 4) { pc = 0x613D; continue; }
    g.ToreTag[g.GastLiga][g.GastNr] = g.ToreTag[g.GastLiga][g.GastNr] + 1;
    g.DFBDabei[g.HeimLiga][g.HeimNr] = 0;
    g.DFBDabei[g.GastLiga][g.GastNr] = 1;
  case 0x613D:
    pc = 0x6757; continue;
  case 0x6140:
    if (g.EuropaTag === 1) { pc = 0x614A; continue; }
    pc = 0x644D; continue;
  case 0x614A:
    if (HI(g.EuropaTag) === 0) { pc = 0x6154; continue; }
    pc = 0x644D; continue;
  case 0x6154:
    if (g.ToreTag[g.GastLiga][g.GastNr] >= g.ToreTag[g.HeimLiga][g.HeimNr]) { pc = 0x61B5; continue; }
    g.EuropaDabei[g.HeimLiga][g.HeimNr] = 1;
    g.EuropaDabei[g.GastLiga][g.GastNr] = 0;
    pc = 0x6214; continue;
  case 0x61B5:
    if (g.ToreTag[g.GastLiga][g.GastNr] <= g.ToreTag[g.HeimLiga][g.HeimNr]) { pc = 0x6217; continue; }
    g.EuropaDabei[g.HeimLiga][g.HeimNr] = 0;
    g.EuropaDabei[g.GastLiga][g.GastNr] = 1;
  case 0x6214:
    pc = 0x6757; continue;
  case 0x6217:
    if ((g.ToreTag[g.GastLiga][g.GastNr] ^ g.ToreTag[g.HeimLiga][g.HeimNr]) === 0) { pc = 0x624A; continue; }
    pc = 0x6757; continue;
  case 0x624A:
    if (!((g.SpielerVerein$[1] === g.VereinName$[g.GastLiga][g.GastNr]) || (g.SpielerVerein$[1] === g.VereinName$[g.HeimLiga][g.HeimNr]))) { pc = 0x62F6; continue; }
    g.v149c = 1;
    g.v161e = g.HeimLiga;
    g.v1620 = g.HeimNr;
    g.v161f = g.GastLiga;
    g.v1621 = g.GastNr;
    if (g.v1494 !== 1) { pc = 0x62F4; continue; }
    g.v14a0 = 1;
    g.v1622 = g.HeimLiga;
    g.v1624 = g.HeimNr;
    g.v1623 = g.GastLiga;
    g.v1625 = g.GastNr;
  case 0x62F4:
    pc = 0x636F; continue;
  case 0x62F6:
    if (!((g.SpielerVerein$[2] === g.VereinName$[g.GastLiga][g.GastNr]) || (g.SpielerVerein$[2] === g.VereinName$[g.HeimLiga][g.HeimNr]))) { pc = 0x6372; continue; }
    g.v14a0 = 1;
    g.v1622 = g.HeimLiga;
    g.v1624 = g.HeimNr;
    g.v1623 = g.GastLiga;
    g.v1625 = g.GastNr;
  case 0x636F:
    pc = 0x6757; continue;
  case 0x6372:
    g.v1390 = TRUNC(RANDOM(5, 353172)) + 1;
    if (g.v1390 >= 4) { pc = 0x63F1; continue; }
    g.ToreTag[g.HeimLiga][g.HeimNr] = g.ToreTag[g.HeimLiga][g.HeimNr] + 1;
    g.EuropaDabei[g.HeimLiga][g.HeimNr] = 1;
    g.EuropaDabei[g.GastLiga][g.GastNr] = 0;
    pc = 0x644A; continue;
  case 0x63F1:
    if (g.v1390 < 4) { pc = 0x644A; continue; }
    g.ToreTag[g.GastLiga][g.GastNr] = g.ToreTag[g.GastLiga][g.GastNr] + 1;
    g.EuropaDabei[g.HeimLiga][g.HeimNr] = 0;
    g.EuropaDabei[g.GastLiga][g.GastNr] = 1;
  case 0x644A:
    pc = 0x6757; continue;
  case 0x644D:
    if (g.WeltTag === 1) { pc = 0x6457; continue; }
    pc = 0x6757; continue;
  case 0x6457:
    if (HI(g.WeltTag) === 0) { pc = 0x6461; continue; }
    pc = 0x6757; continue;
  case 0x6461:
    if (g.ToreTag[g.GastLiga][g.GastNr] >= g.ToreTag[g.HeimLiga][g.HeimNr]) { pc = 0x64C2; continue; }
    g.WeltDabei[g.HeimLiga][g.HeimNr] = 1;
    g.WeltDabei[g.GastLiga][g.GastNr] = 0;
    pc = 0x6521; continue;
  case 0x64C2:
    if (g.ToreTag[g.GastLiga][g.GastNr] <= g.ToreTag[g.HeimLiga][g.HeimNr]) { pc = 0x6524; continue; }
    g.WeltDabei[g.HeimLiga][g.HeimNr] = 0;
    g.WeltDabei[g.GastLiga][g.GastNr] = 1;
  case 0x6521:
    pc = 0x6757; continue;
  case 0x6524:
    if ((g.ToreTag[g.GastLiga][g.GastNr] ^ g.ToreTag[g.HeimLiga][g.HeimNr]) === 0) { pc = 0x6557; continue; }
    pc = 0x6757; continue;
  case 0x6557:
    if (!((g.SpielerVerein$[1] === g.VereinName$[g.GastLiga][g.GastNr]) || (g.SpielerVerein$[1] === g.VereinName$[g.HeimLiga][g.HeimNr]))) { pc = 0x6603; continue; }
    g.v149c = 1;
    g.v161e = g.HeimLiga;
    g.v1620 = g.HeimNr;
    g.v161f = g.GastLiga;
    g.v1621 = g.GastNr;
    if (g.v1494 !== 1) { pc = 0x6601; continue; }
    g.v14a0 = 1;
    g.v1622 = g.HeimLiga;
    g.v1624 = g.HeimNr;
    g.v1623 = g.GastLiga;
    g.v1625 = g.GastNr;
  case 0x6601:
    pc = 0x667C; continue;
  case 0x6603:
    if (!((g.SpielerVerein$[2] === g.VereinName$[g.GastLiga][g.GastNr]) || (g.SpielerVerein$[2] === g.VereinName$[g.HeimLiga][g.HeimNr]))) { pc = 0x667F; continue; }
    g.v14a0 = 1;
    g.v1622 = g.HeimLiga;
    g.v1624 = g.HeimNr;
    g.v1623 = g.GastLiga;
    g.v1625 = g.GastNr;
  case 0x667C:
    pc = 0x6757; continue;
  case 0x667F:
    g.v1390 = TRUNC(RANDOM(5, 353953)) + 1;
    if (g.v1390 >= 4) { pc = 0x66FE; continue; }
    g.ToreTag[g.HeimLiga][g.HeimNr] = g.ToreTag[g.HeimLiga][g.HeimNr] + 1;
    g.WeltDabei[g.HeimLiga][g.HeimNr] = 1;
    g.WeltDabei[g.GastLiga][g.GastNr] = 0;
    pc = 0x6757; continue;
  case 0x66FE:
    if (g.v1390 < 4) { pc = 0x6757; continue; }
    g.ToreTag[g.GastLiga][g.GastNr] = g.ToreTag[g.GastLiga][g.GastNr] + 1;
    g.WeltDabei[g.HeimLiga][g.HeimNr] = 0;
    g.WeltDabei[g.GastLiga][g.GastNr] = 1;
  case 0x6757:
    return;
  default: throw new Error("Sprungziel " + pc);
  }
}
async function CHANCE_COMPUTER() {
  let pc = 0;
  for (;;) switch (pc) {
  case 0:
    if (g.Bonus < 0) { pc = 0x67AF; continue; }
    g.Zufall = TRUNC(RANDOM(15, 354185) + (g.Bonus + 1));
    if (g.Zufall < 15) { pc = 0x6801; continue; }
    g.Tor = 1;
    pc = 0x6801; continue;
  case 0x67AF:
    g.Bonus = g.Bonus + 7;
    g.Zufall = TRUNC(RANDOM(g.Bonus + 130, 354279)) + 1;
    if (g.Zufall < 130) { pc = 0x6801; continue; }
    g.Tor = 1;
  case 0x6801:
    return;
  default: throw new Error("Sprungziel " + pc);
  }
}
async function CHANCE_SPIELER1() {
  let pc = 0;
  for (;;) switch (pc) {
  case 0:
    await CHANCENTEXT();
    if (g.Bonus >= 0) { pc = 0x6816; continue; }
    pc = 0x68BA; continue;
  case 0x6816:
    if (g.Bonus !== 0) { pc = 0x6823; continue; }
    g.Bonus = 1;
  case 0x6823:
    g.Zufall = TRUNC(RANDOM(15, 354359) + g.Bonus);
    if (g.Zufall < 10) { pc = 0x68B7; continue; }
    if (g.ChanceAnzeige !== 1) { pc = 0x68B2; continue; }
    if (g.Spielerzahl !== 1) { pc = 0x6895; continue; }
    await SCHRIFT(0, 700, 0, 72, 0, 1);
    TEXT(700, 620, g.Meldung$);
    await SCHRIFT(0, 700, 0, 36, 0, 1);
    pc = 0x68AB; continue;
  case 0x6895:
    if (g.Spielerzahl !== 2) { pc = 0x68AB; continue; }
    TEXT(60, 345, g.Meldung$);
  case 0x68AB:
    await PAUSE(15);
  case 0x68B2:
    await TOR_ENTSCHEIDUNG();
  case 0x68B7:
    pc = 0x698E; continue;
  case 0x68BA:
    g.Bonus = g.Bonus + 7;
    g.Zufall = TRUNC(RANDOM(g.Bonus + 40, 354546)) + 1;
    if (g.Zufall >= 41) { pc = 0x6904; continue; }
    pc = 0x698E; continue;
  case 0x6904:
    if (!((g.ChanceAnzeige === 1) && (g.Tempo >= 13))) { pc = 0x6983; continue; }
    if (g.Spielerzahl !== 1) { pc = 0x6966; continue; }
    await SCHRIFT(0, 700, 0, 72, 0, 1);
    TEXT(700, 620, g.Meldung$);
    await SCHRIFT(0, 700, 0, 36, 0, 1);
    pc = 0x697C; continue;
  case 0x6966:
    if (g.Spielerzahl !== 2) { pc = 0x697C; continue; }
    TEXT(60, 345, g.Meldung$);
  case 0x697C:
    await PAUSE(15);
  case 0x6983:
    g.Bonus = 1;
    await TOR_ENTSCHEIDUNG();
  case 0x698E:
    COLOR(0);
    g.Meldung$ = "";
    return;
  default: throw new Error("Sprungziel " + pc);
  }
}
async function CHANCENTEXT() {
  COLOR(g.FarbeDunkelrot);
  g.A1e00$[1] = "  Chance !!!!";
  g.A1e00$[2] = "  Freistoß !!!";
  g.A1e00$[3] = "   Flanke !!!";
  g.A1e00$[4] = "  Kopfball !!!";
  g.A1e00$[5] = " Linksschuss !!!";
  g.A1e00$[6] = " Rechtsschuss !!!";
  g.A1e00$[7] = "  Doppelpass !!!";
  g.A1e00$[8] = " Langer Pass !!!";
  g.A1e00$[9] = " Flugkopfball !!";
  g.A1e00$[10] = " Kurzer Pass !!!";
  g.A1e00$[11] = " Torchance !!!!";
  g.A1e00$[12] = " Rückzieher !!!";
  g.A1e00$[13] = "  Seitschuss !!!";
  g.A1e00$[14] = " Flanke links !!";
  g.A1e00$[15] = "Flanke rechts !!";
  g.A1e00$[16] = "  Strafstoß !!!";
  g.A1e00$[17] = "Freistoß links !!";
  g.A1e00$[18] = "Freistoß rechts!";
  g.A1e00$[19] = "  S c h u s s !!!";
  g.A1e00$[20] = "  Elfmeter !!!";
  g.A1e00$[21] = "  Über links!!!";
  g.A1e00$[22] = " Über rechts !!!";
  g.A1e00$[23] = "Fallrückzieher !";
  g.v1348 = TRUNC(RANDOM(23, 355227)) + 1;
  g.Meldung$ = g.A1e00$[g.v1348];
  ERASE("A1e00$");
  g.A1e00$ = DIM([43], "", "A1e00$");
  g.v1348 = 0;
  return;
}
async function CHANCE_SPIELER2() {
  let pc = 0;
  for (;;) switch (pc) {
  case 0:
    await CHANCENTEXT();
    if (g.Bonus >= 0) { pc = 0x6BEE; continue; }
    pc = 0x6C92; continue;
  case 0x6BEE:
    if (g.Bonus !== 0) { pc = 0x6BFB; continue; }
    g.Bonus = 1;
  case 0x6BFB:
    g.Zufall = TRUNC(RANDOM(15, 355343) + g.Bonus);
    if (g.Zufall < 10) { pc = 0x6C8F; continue; }
    if (g.ChanceAnzeige !== 1) { pc = 0x6C8A; continue; }
    if (g.Spielerzahl !== 1) { pc = 0x6C6D; continue; }
    await SCHRIFT(0, 700, 0, 72, 0, 1);
    TEXT(700, 620, g.Meldung$);
    await SCHRIFT(0, 700, 0, 36, 0, 1);
    pc = 0x6C83; continue;
  case 0x6C6D:
    if (g.Spielerzahl !== 2) { pc = 0x6C83; continue; }
    TEXT(60, 760, g.Meldung$);
  case 0x6C83:
    await PAUSE(15);
  case 0x6C8A:
    await TOR_ENTSCHEIDUNG2();
  case 0x6C8F:
    pc = 0x6D66; continue;
  case 0x6C92:
    g.Bonus = g.Bonus + 7;
    g.Zufall = TRUNC(RANDOM(g.Bonus + 40, 355530)) + 1;
    if (g.Zufall >= 41) { pc = 0x6CDC; continue; }
    pc = 0x6D66; continue;
  case 0x6CDC:
    if (!((g.ChanceAnzeige === 1) && (g.Tempo >= 13))) { pc = 0x6D5B; continue; }
    if (g.Spielerzahl !== 1) { pc = 0x6D3E; continue; }
    await SCHRIFT(0, 700, 0, 72, 0, 1);
    TEXT(700, 620, g.Meldung$);
    await SCHRIFT(0, 700, 0, 36, 0, 1);
    pc = 0x6D54; continue;
  case 0x6D3E:
    if (g.Spielerzahl !== 2) { pc = 0x6D54; continue; }
    TEXT(60, 760, g.Meldung$);
  case 0x6D54:
    await PAUSE(15);
  case 0x6D5B:
    g.Bonus = 1;
    await TOR_ENTSCHEIDUNG2();
  case 0x6D66:
    COLOR(0);
    g.Meldung$ = "";
    return;
  default: throw new Error("Sprungziel " + pc);
  }
}
async function P6_0000() {
  let L2 = 0, L4 = 0, L6 = 0, L8 = 0, La = 0, Lc = 0;
  let pc = 0;
  for (;;) switch (pc) {
  case 0:
    await SCHRIFT(0, 700, 0, 32, 0, 1);
    g.v1558 = 1;
    g.v155a = 0;
    Lc = TRUNC(RANDOM(20, 393290)) + 1;
    if (Lc < 8) { pc = 0x005B; continue; }
    pc = 0x0C17; continue;
  case 0x005B:
    Lc = 0;
    La = 0;
    L8 = 0;
    L6 = 0;
    L4 = 0;
    L2 = 0;
    L4 = 1;
    pc = 0x009F; continue;
  case 0x0073:
    if (g.Verteidiger[g.v1560][L4][2] !== 1) { pc = 0x0093; continue; }
    L8 = L8 + 1;
    if ((L8 + 1) !== 0) { pc = 0x0093; continue; }
    L6 = L6 + 1;
  case 0x0093:
    L4 = L4 + 1;
  case 0x009F:
    if (L4 <= 6) { pc = 0x0073; continue; }
    if (L8 >= 1) { pc = 0x00C1; continue; }
    pc = 0x0BC7; continue;
  case 0x00C1:
    if (g.v14a4 !== 0) { pc = 0x00F6; continue; }
    Lc = TRUNC(RANDOM(L8, 393453)) + 1;
    pc = 0x0183; continue;
  case 0x00F6:
    if (g.v14a4 < 1) { pc = 0x0183; continue; }
    if (g.v1560 !== 1) { pc = 0x0145; continue; }
    g.v14c0 = naechsterSchuetze(false, 1);
    if (L8 >= g.v14c0) { pc = 0x0136; continue; }
    pc = 0x17E4; continue;
  case 0x0136:
    Lc = g.v14c0;
    pc = 0x0183; continue;
  case 0x0145:
    if (g.v1560 !== 2) { pc = 0x0183; continue; }
    g.v14c8 = naechsterSchuetze(false, 2);
    if (L8 >= g.v14c8) { pc = 0x0176; continue; }
    pc = 0x17E4; continue;
  case 0x0176:
    Lc = g.v14c8;
  case 0x0183:
    L8 = 0;
    L6 = 0;
    L4 = 0;
    L2 = 0;
    L4 = 1;
    pc = 0x0BAE; continue;
  case 0x0196:
    if (g.Verteidiger[g.v1560][L4][2] === 1) { pc = 0x01AD; continue; }
    pc = 0x0BA2; continue;
  case 0x01AD:
    if (HI(g.Verteidiger[g.v1560][L4][2]) === 0) { pc = 0x01B4; continue; }
    pc = 0x0BA2; continue;
  case 0x01B4:
    L8 = L8 + 1;
    if (L8 === Lc) { pc = 0x01D3; continue; }
    pc = 0x0BA2; continue;
  case 0x01D3:
    g.Verteidiger[g.v1560][L4][11] = g.Verteidiger[g.v1560][L4][11] + 1;
    g.Verteidiger[g.v1560][L4][12] = g.Verteidiger[g.v1560][L4][12] + 10;
    if (!((g.Verteidiger[g.v1560][L4][12] >= 130) && (g.Verteidiger[g.v1560][L4][1] === 9))) { pc = 0x0264; continue; }
    g.Verteidiger[g.v1560][L4][12] = 130;
  case 0x0264:
    if (g.v1560 === 1) { pc = 0x026E; continue; }
    pc = 0x0358; continue;
  case 0x026E:
    if (HI(g.v1560) === 0) { pc = 0x0278; continue; }
    pc = 0x0358; continue;
  case 0x0278:
    g.v1474 = g.v1474 + 1;
    if ((g.v1474 + 1) !== 0) { pc = 0x0282; continue; }
    g.v1476 = g.v1476 + 1;
  case 0x0282:
    if (g.v14a4 === 0) { pc = 0x0290; continue; }
    pc = 0x0317; continue;
  case 0x0290:
    g.v16a4$ = SPACE$(TRUNC(3 - LEN(STR$(g.Minute)))) + STR$(g.Minute);
    g.A1d80$[1][g.v1474] = g.v16a4$ + CHR$(46) + g.A1dc0$[g.v1560][L4];
    pc = 0x0355; continue;
  case 0x0317:
    if (g.v14a4 < 1) { pc = 0x0355; continue; }
    g.A1d80$[1][g.v1474] = MKL$(778464325) + g.A1dc0$[g.v1560][L4];
  case 0x0355:
    pc = 0x0449; continue;
  case 0x0358:
    if (g.v1560 === 2) { pc = 0x0362; continue; }
    pc = 0x0449; continue;
  case 0x0362:
    if (HI(g.v1560) === 0) { pc = 0x036C; continue; }
    pc = 0x0449; continue;
  case 0x036C:
    g.v13d4 = g.v13d4 + 1;
    if ((g.v13d4 + 1) !== 0) { pc = 0x0376; continue; }
    g.v13d6 = g.v13d6 + 1;
  case 0x0376:
    if (g.v14a4 === 0) { pc = 0x0384; continue; }
    pc = 0x040B; continue;
  case 0x0384:
    g.v16a4$ = SPACE$(TRUNC(3 - LEN(STR$(g.Minute)))) + STR$(g.Minute);
    g.A1d80$[2][g.v13d4] = g.v16a4$ + CHR$(46) + g.A1dc0$[g.v1560][L4];
    pc = 0x0449; continue;
  case 0x040B:
    if (g.v14a4 < 1) { pc = 0x0449; continue; }
    g.A1d80$[2][g.v13d4] = MKL$(778464325) + g.A1dc0$[g.v1560][L4];
  case 0x0449:
    if ((g.v1400 === 1) && (g.Spielerzahl === 1)) { pc = 0x046E; continue; }
    pc = 0x050B; continue;
  case 0x046E:
    g.v1440 = g.v1440 + 1;
    if ((g.v1440 + 1) !== 0) { pc = 0x0478; continue; }
    g.v1442 = g.v1442 + 1;
  case 0x0478:
    if (g.v14a4 !== 0) { pc = 0x04C4; continue; }
    TEXT(390, (g.v1440 * 28) + 180, STR$(g.Minute) + "." + g.A1dc0$[g.v1560][L4]);
    pc = 0x0508; continue;
  case 0x04C4:
    if (g.v14a4 < 1) { pc = 0x0508; continue; }
    TEXT(390, (g.v1440 * 28) + 180, MKL$(778464325) + g.A1dc0$[g.v1560][L4]);
  case 0x0508:
    pc = 0x0BA2; continue;
  case 0x050B:
    if ((g.v1400 === 0) && (g.Spielerzahl === 1)) { pc = 0x052E; continue; }
    pc = 0x05CB; continue;
  case 0x052E:
    g.v1440 = g.v1440 + 1;
    if ((g.v1440 + 1) !== 0) { pc = 0x0538; continue; }
    g.v1442 = g.v1442 + 1;
  case 0x0538:
    if (g.v14a4 !== 0) { pc = 0x0584; continue; }
    TEXT(900, (g.v1440 * 28) + 180, STR$(g.Minute) + "." + g.A1dc0$[g.v1560][L4]);
    pc = 0x05C8; continue;
  case 0x0584:
    if (g.v14a4 < 1) { pc = 0x05C8; continue; }
    TEXT(900, (g.v1440 * 28) + 180, MKL$(778464325) + g.A1dc0$[g.v1560][L4]);
  case 0x05C8:
    pc = 0x0BA2; continue;
  case 0x05CB:
    if ((g.v1400 === 1) && ((g.v1560 === 1) && (g.Spielerzahl === 2))) { pc = 0x060D; continue; }
    pc = 0x074E; continue;
  case 0x060D:
    g.v1440 = g.v1440 + 1;
    if ((g.v1440 + 1) !== 0) { pc = 0x0617; continue; }
    g.v1442 = g.v1442 + 1;
  case 0x0617:
    if (g.v14a4 !== 0) { pc = 0x0663; continue; }
    TEXT(480, (g.v1440 * 28) + 115, STR$(g.Minute) + "." + g.A1dc0$[g.v1560][L4]);
    pc = 0x06A7; continue;
  case 0x0663:
    if (g.v14a4 < 1) { pc = 0x06A7; continue; }
    TEXT(480, (g.v1440 * 28) + 115, MKL$(778464325) + g.A1dc0$[g.v1560][L4]);
  case 0x06A7:
    if (g.v1494 === 1) { pc = 0x06B1; continue; }
    pc = 0x0BA2; continue;
  case 0x06B1:
    if (HI(g.v1494) === 0) { pc = 0x06BB; continue; }
    pc = 0x0BA2; continue;
  case 0x06BB:
    if (g.v14a4 !== 0) { pc = 0x0707; continue; }
    TEXT(480, (g.v1440 * 28) + 540, STR$(g.Minute) + "." + g.A1dc0$[g.v1560][L4]);
    pc = 0x074B; continue;
  case 0x0707:
    if (g.v14a4 < 1) { pc = 0x074B; continue; }
    TEXT(480, (g.v1440 * 28) + 540, MKL$(778464325) + g.A1dc0$[g.v1560][L4]);
  case 0x074B:
    pc = 0x0BA2; continue;
  case 0x074E:
    if ((g.v1400 === 0) && ((g.v1560 === 1) && (g.Spielerzahl === 2))) { pc = 0x078E; continue; }
    pc = 0x08CF; continue;
  case 0x078E:
    g.v1440 = g.v1440 + 1;
    if ((g.v1440 + 1) !== 0) { pc = 0x0798; continue; }
    g.v1442 = g.v1442 + 1;
  case 0x0798:
    if (g.v14a4 !== 0) { pc = 0x07E4; continue; }
    TEXT(1140, (g.v1440 * 28) + 115, STR$(g.Minute) + "." + g.A1dc0$[g.v1560][L4]);
    pc = 0x0828; continue;
  case 0x07E4:
    if (g.v14a4 < 1) { pc = 0x0828; continue; }
    TEXT(1140, (g.v1440 * 28) + 115, MKL$(778464325) + g.A1dc0$[g.v1560][L4]);
  case 0x0828:
    if (g.v1494 === 1) { pc = 0x0832; continue; }
    pc = 0x0BA2; continue;
  case 0x0832:
    if (HI(g.v1494) === 0) { pc = 0x083C; continue; }
    pc = 0x0BA2; continue;
  case 0x083C:
    if (g.v14a4 !== 0) { pc = 0x0888; continue; }
    TEXT(1140, (g.v1440 * 28) + 540, STR$(g.Minute) + "." + g.A1dc0$[g.v1560][L4]);
    pc = 0x08CC; continue;
  case 0x0888:
    if (g.v14a4 < 1) { pc = 0x08CC; continue; }
    TEXT(1140, (g.v1440 * 28) + 540, MKL$(778464325) + g.A1dc0$[g.v1560][L4]);
  case 0x08CC:
    pc = 0x0BA2; continue;
  case 0x08CF:
    if ((g.v1404 === 1) && (g.v1560 === 2)) { pc = 0x08FA; continue; }
    pc = 0x0A3B; continue;
  case 0x08FA:
    g.v1448 = g.v1448 + 1;
    if ((g.v1448 + 1) !== 0) { pc = 0x0904; continue; }
    g.v144a = g.v144a + 1;
  case 0x0904:
    if (g.v14a4 !== 0) { pc = 0x0950; continue; }
    TEXT(480, (g.v1448 * 28) + 540, STR$(g.Minute) + "." + g.A1dc0$[g.v1560][L4]);
    pc = 0x0994; continue;
  case 0x0950:
    if (g.v14a4 < 1) { pc = 0x0994; continue; }
    TEXT(480, (g.v1448 * 28) + 540, MKL$(778464325) + g.A1dc0$[g.v1560][L4]);
  case 0x0994:
    if (g.v1494 === 1) { pc = 0x099E; continue; }
    pc = 0x0BA2; continue;
  case 0x099E:
    if (HI(g.v1494) === 0) { pc = 0x09A8; continue; }
    pc = 0x0BA2; continue;
  case 0x09A8:
    if (g.v14a4 !== 0) { pc = 0x09F4; continue; }
    TEXT(480, (g.v1448 * 28) + 115, STR$(g.Minute) + "." + g.A1dc0$[g.v1560][L4]);
    pc = 0x0A38; continue;
  case 0x09F4:
    if (g.v14a4 < 1) { pc = 0x0A38; continue; }
    TEXT(480, (g.v1448 * 28) + 115, MKL$(778464325) + g.A1dc0$[g.v1560][L4]);
  case 0x0A38:
    pc = 0x0BA2; continue;
  case 0x0A3B:
    if ((g.v1404 === 0) && (g.v1560 === 2)) { pc = 0x0A64; continue; }
    pc = 0x0BA2; continue;
  case 0x0A64:
    g.v1448 = g.v1448 + 1;
    if ((g.v1448 + 1) !== 0) { pc = 0x0A6E; continue; }
    g.v144a = g.v144a + 1;
  case 0x0A6E:
    if (g.v14a4 !== 0) { pc = 0x0ABA; continue; }
    TEXT(1140, (g.v1448 * 28) + 540, STR$(g.Minute) + "." + g.A1dc0$[g.v1560][L4]);
    pc = 0x0AFE; continue;
  case 0x0ABA:
    if (g.v14a4 < 1) { pc = 0x0AFE; continue; }
    TEXT(1140, (g.v1448 * 28) + 540, MKL$(778464325) + g.A1dc0$[g.v1560][L4]);
  case 0x0AFE:
    if (g.v1494 === 1) { pc = 0x0B08; continue; }
    pc = 0x0BA2; continue;
  case 0x0B08:
    if (HI(g.v1494) === 0) { pc = 0x0B12; continue; }
    pc = 0x0BA2; continue;
  case 0x0B12:
    if (g.v14a4 !== 0) { pc = 0x0B5E; continue; }
    TEXT(1140, (g.v1448 * 28) + 115, STR$(g.Minute) + "." + g.A1dc0$[g.v1560][L4]);
    pc = 0x0BA2; continue;
  case 0x0B5E:
    if (g.v14a4 < 1) { pc = 0x0BA2; continue; }
    TEXT(1140, (g.v1448 * 28) + 115, MKL$(778464325) + g.A1dc0$[g.v1560][L4]);
  case 0x0BA2:
    L4 = L4 + 1;
  case 0x0BAE:
    if (L4 <= 6) { pc = 0x0196; continue; }
    pc = 0x0C14; continue;
  case 0x0BC7:
    if (L8 !== 0) { pc = 0x0C14; continue; }
    Lc = TRUNC(RANDOM(2, 396275)) + 1;
    if (Lc !== 1) { pc = 0x0C28; continue; }
    if (La !== 0) { pc = 0x0C28; continue; }
    pc = 0x17E4; continue;
    Lc = 0;
    La = 0;
  case 0x0C14:
    pc = 0x23D2; continue;
  case 0x0C17:
    if (Lc < 14) { pc = 0x0C28; continue; }
    pc = 0x17E4; continue;
  case 0x0C28:
    Lc = 0;
    La = 0;
    L8 = 0;
    L6 = 0;
    L4 = 0;
    L2 = 0;
    L4 = 1;
    pc = 0x0C6C; continue;
  case 0x0C40:
    if (g.Mittelfeld[g.v1560][L4][2] !== 1) { pc = 0x0C60; continue; }
    L8 = L8 + 1;
    if ((L8 + 1) !== 0) { pc = 0x0C60; continue; }
    L6 = L6 + 1;
  case 0x0C60:
    L4 = L4 + 1;
  case 0x0C6C:
    if (L4 <= 6) { pc = 0x0C40; continue; }
    if (L8 >= 1) { pc = 0x0C8E; continue; }
    pc = 0x1794; continue;
  case 0x0C8E:
    if (g.v14a4 !== 0) { pc = 0x0CC3; continue; }
    Lc = TRUNC(RANDOM(L8, 396474)) + 1;
    pc = 0x0D50; continue;
  case 0x0CC3:
    if (g.v14a4 < 1) { pc = 0x0D50; continue; }
    if (g.v1560 !== 1) { pc = 0x0D12; continue; }
    g.v14c0 = naechsterSchuetze(false, 1);
    if (L8 >= g.v14c0) { pc = 0x0D03; continue; }
    pc = 0x005B; continue;
  case 0x0D03:
    Lc = g.v14c0;
    pc = 0x0D50; continue;
  case 0x0D12:
    if (g.v1560 !== 2) { pc = 0x0D50; continue; }
    g.v14c8 = naechsterSchuetze(false, 2);
    if (L8 >= g.v14c8) { pc = 0x0D43; continue; }
    pc = 0x005B; continue;
  case 0x0D43:
    Lc = g.v14c8;
  case 0x0D50:
    L8 = 0;
    L6 = 0;
    L4 = 0;
    L2 = 0;
    L4 = 1;
    pc = 0x177B; continue;
  case 0x0D63:
    if (g.Mittelfeld[g.v1560][L4][2] === 1) { pc = 0x0D7A; continue; }
    pc = 0x176F; continue;
  case 0x0D7A:
    if (HI(g.Mittelfeld[g.v1560][L4][2]) === 0) { pc = 0x0D81; continue; }
    pc = 0x176F; continue;
  case 0x0D81:
    L8 = L8 + 1;
    if (L8 === Lc) { pc = 0x0DA0; continue; }
    pc = 0x176F; continue;
  case 0x0DA0:
    g.Mittelfeld[g.v1560][L4][11] = g.Mittelfeld[g.v1560][L4][11] + 1;
    g.Mittelfeld[g.v1560][L4][12] = g.Mittelfeld[g.v1560][L4][12] + 10;
    if (!((g.Mittelfeld[g.v1560][L4][12] >= 130) && (g.Mittelfeld[g.v1560][L4][1] === 9))) { pc = 0x0E31; continue; }
    g.Mittelfeld[g.v1560][L4][12] = 130;
  case 0x0E31:
    if (g.v1560 === 1) { pc = 0x0E3B; continue; }
    pc = 0x0F25; continue;
  case 0x0E3B:
    if (HI(g.v1560) === 0) { pc = 0x0E45; continue; }
    pc = 0x0F25; continue;
  case 0x0E45:
    g.v1474 = g.v1474 + 1;
    if ((g.v1474 + 1) !== 0) { pc = 0x0E4F; continue; }
    g.v1476 = g.v1476 + 1;
  case 0x0E4F:
    if (g.v14a4 === 0) { pc = 0x0E5D; continue; }
    pc = 0x0EE4; continue;
  case 0x0E5D:
    g.v16a4$ = SPACE$(TRUNC(3 - LEN(STR$(g.Minute)))) + STR$(g.Minute);
    g.A1d80$[1][g.v1474] = g.v16a4$ + CHR$(46) + g.A1dd0$[g.v1560][L4];
    pc = 0x0F22; continue;
  case 0x0EE4:
    if (g.v14a4 < 1) { pc = 0x0F22; continue; }
    g.A1d80$[1][g.v1474] = MKL$(778464325) + g.A1dd0$[g.v1560][L4];
  case 0x0F22:
    pc = 0x1016; continue;
  case 0x0F25:
    if (g.v1560 === 2) { pc = 0x0F2F; continue; }
    pc = 0x1016; continue;
  case 0x0F2F:
    if (HI(g.v1560) === 0) { pc = 0x0F39; continue; }
    pc = 0x1016; continue;
  case 0x0F39:
    g.v13d4 = g.v13d4 + 1;
    if ((g.v13d4 + 1) !== 0) { pc = 0x0F43; continue; }
    g.v13d6 = g.v13d6 + 1;
  case 0x0F43:
    if (g.v14a4 === 0) { pc = 0x0F51; continue; }
    pc = 0x0FD8; continue;
  case 0x0F51:
    g.v16a4$ = SPACE$(TRUNC(3 - LEN(STR$(g.Minute)))) + STR$(g.Minute);
    g.A1d80$[2][g.v13d4] = g.v16a4$ + CHR$(46) + g.A1dd0$[g.v1560][L4];
    pc = 0x1016; continue;
  case 0x0FD8:
    if (g.v14a4 < 1) { pc = 0x1016; continue; }
    g.A1d80$[2][g.v13d4] = MKL$(778464325) + g.A1dd0$[g.v1560][L4];
  case 0x1016:
    if ((g.v1400 === 1) && (g.Spielerzahl === 1)) { pc = 0x103B; continue; }
    pc = 0x10D8; continue;
  case 0x103B:
    g.v1440 = g.v1440 + 1;
    if ((g.v1440 + 1) !== 0) { pc = 0x1045; continue; }
    g.v1442 = g.v1442 + 1;
  case 0x1045:
    if (g.v14a4 !== 0) { pc = 0x1091; continue; }
    TEXT(390, (g.v1440 * 28) + 180, STR$(g.Minute) + "." + g.A1dd0$[g.v1560][L4]);
    pc = 0x10D5; continue;
  case 0x1091:
    if (g.v14a4 < 1) { pc = 0x10D5; continue; }
    TEXT(390, (g.v1440 * 28) + 180, MKL$(778464325) + g.A1dd0$[g.v1560][L4]);
  case 0x10D5:
    pc = 0x176F; continue;
  case 0x10D8:
    if ((g.v1400 === 0) && (g.Spielerzahl === 1)) { pc = 0x10FB; continue; }
    pc = 0x1198; continue;
  case 0x10FB:
    g.v1440 = g.v1440 + 1;
    if ((g.v1440 + 1) !== 0) { pc = 0x1105; continue; }
    g.v1442 = g.v1442 + 1;
  case 0x1105:
    if (g.v14a4 !== 0) { pc = 0x1151; continue; }
    TEXT(900, (g.v1440 * 28) + 180, STR$(g.Minute) + "." + g.A1dd0$[g.v1560][L4]);
    pc = 0x1195; continue;
  case 0x1151:
    if (g.v14a4 < 1) { pc = 0x1195; continue; }
    TEXT(900, (g.v1440 * 28) + 180, MKL$(778464325) + g.A1dd0$[g.v1560][L4]);
  case 0x1195:
    pc = 0x176F; continue;
  case 0x1198:
    if ((g.v1400 === 1) && ((g.v1560 === 1) && (g.Spielerzahl === 2))) { pc = 0x11DA; continue; }
    pc = 0x131B; continue;
  case 0x11DA:
    g.v1440 = g.v1440 + 1;
    if ((g.v1440 + 1) !== 0) { pc = 0x11E4; continue; }
    g.v1442 = g.v1442 + 1;
  case 0x11E4:
    if (g.v14a4 !== 0) { pc = 0x1230; continue; }
    TEXT(480, (g.v1440 * 28) + 115, STR$(g.Minute) + "." + g.A1dd0$[g.v1560][L4]);
    pc = 0x1274; continue;
  case 0x1230:
    if (g.v14a4 < 1) { pc = 0x1274; continue; }
    TEXT(480, (g.v1440 * 28) + 115, MKL$(778464325) + g.A1dd0$[g.v1560][L4]);
  case 0x1274:
    if (g.v1494 === 1) { pc = 0x127E; continue; }
    pc = 0x176F; continue;
  case 0x127E:
    if (HI(g.v1494) === 0) { pc = 0x1288; continue; }
    pc = 0x176F; continue;
  case 0x1288:
    if (g.v14a4 !== 0) { pc = 0x12D4; continue; }
    TEXT(480, (g.v1440 * 28) + 540, STR$(g.Minute) + "." + g.A1dd0$[g.v1560][L4]);
    pc = 0x1318; continue;
  case 0x12D4:
    if (g.v14a4 < 1) { pc = 0x1318; continue; }
    TEXT(480, (g.v1440 * 28) + 540, MKL$(778464325) + g.A1dd0$[g.v1560][L4]);
  case 0x1318:
    pc = 0x176F; continue;
  case 0x131B:
    if ((g.v1400 === 0) && ((g.v1560 === 1) && (g.Spielerzahl === 2))) { pc = 0x135B; continue; }
    pc = 0x149C; continue;
  case 0x135B:
    g.v1440 = g.v1440 + 1;
    if ((g.v1440 + 1) !== 0) { pc = 0x1365; continue; }
    g.v1442 = g.v1442 + 1;
  case 0x1365:
    if (g.v14a4 !== 0) { pc = 0x13B1; continue; }
    TEXT(1140, (g.v1440 * 28) + 115, STR$(g.Minute) + "." + g.A1dd0$[g.v1560][L4]);
    pc = 0x13F5; continue;
  case 0x13B1:
    if (g.v14a4 < 1) { pc = 0x13F5; continue; }
    TEXT(1140, (g.v1440 * 28) + 115, MKL$(778464325) + g.A1dd0$[g.v1560][L4]);
  case 0x13F5:
    if (g.v1494 === 1) { pc = 0x13FF; continue; }
    pc = 0x176F; continue;
  case 0x13FF:
    if (HI(g.v1494) === 0) { pc = 0x1409; continue; }
    pc = 0x176F; continue;
  case 0x1409:
    if (g.v14a4 !== 0) { pc = 0x1455; continue; }
    TEXT(1140, (g.v1440 * 28) + 540, STR$(g.Minute) + "." + g.A1dd0$[g.v1560][L4]);
    pc = 0x1499; continue;
  case 0x1455:
    if (g.v14a4 < 1) { pc = 0x1499; continue; }
    TEXT(1140, (g.v1440 * 28) + 540, MKL$(778464325) + g.A1dd0$[g.v1560][L4]);
  case 0x1499:
    pc = 0x176F; continue;
  case 0x149C:
    if ((g.v1404 === 1) && (g.v1560 === 2)) { pc = 0x14C7; continue; }
    pc = 0x1608; continue;
  case 0x14C7:
    g.v1448 = g.v1448 + 1;
    if ((g.v1448 + 1) !== 0) { pc = 0x14D1; continue; }
    g.v144a = g.v144a + 1;
  case 0x14D1:
    if (g.v14a4 !== 0) { pc = 0x151D; continue; }
    TEXT(480, (g.v1448 * 28) + 540, STR$(g.Minute) + "." + g.A1dd0$[g.v1560][L4]);
    pc = 0x1561; continue;
  case 0x151D:
    if (g.v14a4 < 1) { pc = 0x1561; continue; }
    TEXT(480, (g.v1448 * 28) + 540, MKL$(778464325) + g.A1dd0$[g.v1560][L4]);
  case 0x1561:
    if (g.v1494 === 1) { pc = 0x156B; continue; }
    pc = 0x176F; continue;
  case 0x156B:
    if (HI(g.v1494) === 0) { pc = 0x1575; continue; }
    pc = 0x176F; continue;
  case 0x1575:
    if (g.v14a4 !== 0) { pc = 0x15C1; continue; }
    TEXT(480, (g.v1448 * 28) + 115, STR$(g.Minute) + "." + g.A1dd0$[g.v1560][L4]);
    pc = 0x1605; continue;
  case 0x15C1:
    if (g.v14a4 < 1) { pc = 0x1605; continue; }
    TEXT(480, (g.v1448 * 28) + 115, MKL$(778464325) + g.A1dd0$[g.v1560][L4]);
  case 0x1605:
    pc = 0x176F; continue;
  case 0x1608:
    if ((g.v1404 === 0) && (g.v1560 === 2)) { pc = 0x1631; continue; }
    pc = 0x176F; continue;
  case 0x1631:
    g.v1448 = g.v1448 + 1;
    if ((g.v1448 + 1) !== 0) { pc = 0x163B; continue; }
    g.v144a = g.v144a + 1;
  case 0x163B:
    if (g.v14a4 !== 0) { pc = 0x1687; continue; }
    TEXT(1140, (g.v1448 * 28) + 540, STR$(g.Minute) + "." + g.A1dd0$[g.v1560][L4]);
    pc = 0x16CB; continue;
  case 0x1687:
    if (g.v14a4 < 1) { pc = 0x16CB; continue; }
    TEXT(1140, (g.v1448 * 28) + 540, MKL$(778464325) + g.A1dd0$[g.v1560][L4]);
  case 0x16CB:
    if (g.v1494 === 1) { pc = 0x16D5; continue; }
    pc = 0x176F; continue;
  case 0x16D5:
    if (HI(g.v1494) === 0) { pc = 0x16DF; continue; }
    pc = 0x176F; continue;
  case 0x16DF:
    if (g.v14a4 !== 0) { pc = 0x172B; continue; }
    TEXT(1140, (g.v1448 * 28) + 115, STR$(g.Minute) + "." + g.A1dd0$[g.v1560][L4]);
    pc = 0x176F; continue;
  case 0x172B:
    if (g.v14a4 < 1) { pc = 0x176F; continue; }
    TEXT(1140, (g.v1448 * 28) + 115, MKL$(778464325) + g.A1dd0$[g.v1560][L4]);
  case 0x176F:
    L4 = L4 + 1;
  case 0x177B:
    if (L4 <= 6) { pc = 0x0D63; continue; }
    pc = 0x17E1; continue;
  case 0x1794:
    if (L8 !== 0) { pc = 0x17E1; continue; }
    Lc = TRUNC(RANDOM(2, 399296)) + 1;
    if (Lc !== 1) { pc = 0x17D6; continue; }
    if (La !== 0) { pc = 0x17D6; continue; }
    pc = 0x17E4; continue;
  case 0x17D6:
    pc = 0x005B; continue;
    Lc = 0;
    La = 0;
  case 0x17E1:
    pc = 0x23D2; continue;
  case 0x17E4:
    Lc = 0;
    La = 0;
    L8 = 0;
    L6 = 0;
    L4 = 0;
    L2 = 0;
    L4 = 1;
    pc = 0x1828; continue;
  case 0x17FC:
    if (g.Stuermer[g.v1560][L4][2] !== 1) { pc = 0x181C; continue; }
    L8 = L8 + 1;
    if ((L8 + 1) !== 0) { pc = 0x181C; continue; }
    L6 = L6 + 1;
  case 0x181C:
    L4 = L4 + 1;
  case 0x1828:
    if (L4 <= 6) { pc = 0x17FC; continue; }
    if (L8 >= 1) { pc = 0x184A; continue; }
    pc = 0x2384; continue;
  case 0x184A:
    if (g.v14a4 !== 0) { pc = 0x187F; continue; }
    Lc = TRUNC(RANDOM(L8, 399478)) + 1;
    pc = 0x190C; continue;
  case 0x187F:
    if (g.v14a4 < 1) { pc = 0x190C; continue; }
    if (g.v1560 !== 1) { pc = 0x18CE; continue; }
    g.v14c4 = naechsterSchuetze(true, 1);
    if (L8 >= g.v14c4) { pc = 0x18BF; continue; }
    pc = 0x0C28; continue;
  case 0x18BF:
    Lc = g.v14c4;
    pc = 0x190C; continue;
  case 0x18CE:
    if (g.v1560 !== 2) { pc = 0x190C; continue; }
    g.v14cc = naechsterSchuetze(true, 2);
    if (L8 >= g.v14cc) { pc = 0x18FF; continue; }
    pc = 0x0C28; continue;
  case 0x18FF:
    Lc = g.v14cc;
  case 0x190C:
    L8 = 0;
    L6 = 0;
    L4 = 1;
    pc = 0x236B; continue;
  case 0x1919:
    if (g.Stuermer[g.v1560][L4][2] === 1) { pc = 0x1930; continue; }
    pc = 0x235F; continue;
  case 0x1930:
    if (HI(g.Stuermer[g.v1560][L4][2]) === 0) { pc = 0x1937; continue; }
    pc = 0x235F; continue;
  case 0x1937:
    L8 = L8 + 1;
    if (L8 === Lc) { pc = 0x1956; continue; }
    pc = 0x235F; continue;
  case 0x1956:
    g.Stuermer[g.v1560][L4][11] = g.Stuermer[g.v1560][L4][11] + 1;
    g.Stuermer[g.v1560][L4][12] = g.Stuermer[g.v1560][L4][12] + 10;
    if (!((g.Stuermer[g.v1560][L4][12] >= 130) && (g.Stuermer[g.v1560][L4][1] === 9))) { pc = 0x19E7; continue; }
    g.Stuermer[g.v1560][L4][12] = 130;
  case 0x19E7:
    if (g.v1560 === 1) { pc = 0x19F1; continue; }
    pc = 0x1ADB; continue;
  case 0x19F1:
    if (HI(g.v1560) === 0) { pc = 0x19FB; continue; }
    pc = 0x1ADB; continue;
  case 0x19FB:
    g.v1474 = g.v1474 + 1;
    if ((g.v1474 + 1) !== 0) { pc = 0x1A05; continue; }
    g.v1476 = g.v1476 + 1;
  case 0x1A05:
    if (g.v14a4 === 0) { pc = 0x1A13; continue; }
    pc = 0x1A9A; continue;
  case 0x1A13:
    g.v16a4$ = SPACE$(TRUNC(3 - LEN(STR$(g.Minute)))) + STR$(g.Minute);
    g.A1d80$[1][g.v1474] = g.v16a4$ + CHR$(46) + g.A1de0$[g.v1560][L4];
    pc = 0x1AD8; continue;
  case 0x1A9A:
    if (g.v14a4 < 1) { pc = 0x1AD8; continue; }
    g.A1d80$[1][g.v1474] = MKL$(778464325) + g.A1de0$[g.v1560][L4];
  case 0x1AD8:
    pc = 0x1BCC; continue;
  case 0x1ADB:
    if (g.v1560 === 2) { pc = 0x1AE5; continue; }
    pc = 0x1BCC; continue;
  case 0x1AE5:
    if (HI(g.v1560) === 0) { pc = 0x1AEF; continue; }
    pc = 0x1BCC; continue;
  case 0x1AEF:
    g.v13d4 = g.v13d4 + 1;
    if ((g.v13d4 + 1) !== 0) { pc = 0x1AF9; continue; }
    g.v13d6 = g.v13d6 + 1;
  case 0x1AF9:
    if (g.v14a4 === 0) { pc = 0x1B07; continue; }
    pc = 0x1B8E; continue;
  case 0x1B07:
    g.v16a4$ = SPACE$(TRUNC(3 - LEN(STR$(g.Minute)))) + STR$(g.Minute);
    g.A1d80$[2][g.v13d4] = g.v16a4$ + CHR$(46) + g.A1de0$[g.v1560][L4];
    pc = 0x1BCC; continue;
  case 0x1B8E:
    if (g.v14a4 < 1) { pc = 0x1BCC; continue; }
    g.A1d80$[2][g.v13d4] = MKL$(778464325) + g.A1de0$[g.v1560][L4];
  case 0x1BCC:
    if ((g.v1400 === 1) && ((g.v1560 === 1) && (g.Spielerzahl === 1))) { pc = 0x1C0E; continue; }
    pc = 0x1CAB; continue;
  case 0x1C0E:
    g.v1440 = g.v1440 + 1;
    if ((g.v1440 + 1) !== 0) { pc = 0x1C18; continue; }
    g.v1442 = g.v1442 + 1;
  case 0x1C18:
    if (g.v14a4 !== 0) { pc = 0x1C64; continue; }
    TEXT(390, (g.v1440 * 28) + 180, STR$(g.Minute) + "." + g.A1de0$[g.v1560][L4]);
    pc = 0x1CA8; continue;
  case 0x1C64:
    if (g.v14a4 < 1) { pc = 0x1CA8; continue; }
    TEXT(390, (g.v1440 * 28) + 180, MKL$(778464325) + g.A1de0$[g.v1560][L4]);
  case 0x1CA8:
    pc = 0x235F; continue;
  case 0x1CAB:
    if ((g.v1400 === 0) && ((g.v1560 === 1) && (g.Spielerzahl === 1))) { pc = 0x1CEB; continue; }
    pc = 0x1D88; continue;
  case 0x1CEB:
    g.v1440 = g.v1440 + 1;
    if ((g.v1440 + 1) !== 0) { pc = 0x1CF5; continue; }
    g.v1442 = g.v1442 + 1;
  case 0x1CF5:
    if (g.v14a4 !== 0) { pc = 0x1D41; continue; }
    TEXT(900, (g.v1440 * 28) + 180, STR$(g.Minute) + "." + g.A1de0$[g.v1560][L4]);
    pc = 0x1D85; continue;
  case 0x1D41:
    if (g.v14a4 < 1) { pc = 0x1D85; continue; }
    TEXT(900, (g.v1440 * 28) + 180, MKL$(778464325) + g.A1de0$[g.v1560][L4]);
  case 0x1D85:
    pc = 0x235F; continue;
  case 0x1D88:
    if ((g.v1400 === 1) && ((g.v1560 === 1) && (g.Spielerzahl === 2))) { pc = 0x1DCA; continue; }
    pc = 0x1F0B; continue;
  case 0x1DCA:
    g.v1440 = g.v1440 + 1;
    if ((g.v1440 + 1) !== 0) { pc = 0x1DD4; continue; }
    g.v1442 = g.v1442 + 1;
  case 0x1DD4:
    if (g.v14a4 !== 0) { pc = 0x1E20; continue; }
    TEXT(480, (g.v1440 * 28) + 115, STR$(g.Minute) + "." + g.A1de0$[g.v1560][L4]);
    pc = 0x1E64; continue;
  case 0x1E20:
    if (g.v14a4 < 1) { pc = 0x1E64; continue; }
    TEXT(480, (g.v1440 * 28) + 115, MKL$(778464325) + g.A1de0$[g.v1560][L4]);
  case 0x1E64:
    if (g.v1494 === 1) { pc = 0x1E6E; continue; }
    pc = 0x235F; continue;
  case 0x1E6E:
    if (HI(g.v1494) === 0) { pc = 0x1E78; continue; }
    pc = 0x235F; continue;
  case 0x1E78:
    if (g.v14a4 !== 0) { pc = 0x1EC4; continue; }
    TEXT(480, (g.v1440 * 28) + 540, STR$(g.Minute) + "." + g.A1de0$[g.v1560][L4]);
    pc = 0x1F08; continue;
  case 0x1EC4:
    if (g.v14a4 < 1) { pc = 0x1F08; continue; }
    TEXT(480, (g.v1440 * 28) + 540, MKL$(778464325) + g.A1de0$[g.v1560][L4]);
  case 0x1F08:
    pc = 0x235F; continue;
  case 0x1F0B:
    if ((g.v1400 === 0) && ((g.v1560 === 1) && (g.Spielerzahl === 2))) { pc = 0x1F4B; continue; }
    pc = 0x208C; continue;
  case 0x1F4B:
    g.v1440 = g.v1440 + 1;
    if ((g.v1440 + 1) !== 0) { pc = 0x1F55; continue; }
    g.v1442 = g.v1442 + 1;
  case 0x1F55:
    if (g.v14a4 !== 0) { pc = 0x1FA1; continue; }
    TEXT(1140, (g.v1440 * 28) + 115, STR$(g.Minute) + "." + g.A1de0$[g.v1560][L4]);
    pc = 0x1FE5; continue;
  case 0x1FA1:
    if (g.v14a4 < 1) { pc = 0x1FE5; continue; }
    TEXT(1140, (g.v1440 * 28) + 115, MKL$(778464325) + g.A1de0$[g.v1560][L4]);
  case 0x1FE5:
    if (g.v1494 === 1) { pc = 0x1FEF; continue; }
    pc = 0x235F; continue;
  case 0x1FEF:
    if (HI(g.v1494) === 0) { pc = 0x1FF9; continue; }
    pc = 0x235F; continue;
  case 0x1FF9:
    if (g.v14a4 !== 0) { pc = 0x2045; continue; }
    TEXT(1140, (g.v1440 * 28) + 540, STR$(g.Minute) + "." + g.A1de0$[g.v1560][L4]);
    pc = 0x2089; continue;
  case 0x2045:
    if (g.v14a4 < 1) { pc = 0x2089; continue; }
    TEXT(1140, (g.v1440 * 28) + 540, MKL$(778464325) + g.A1de0$[g.v1560][L4]);
  case 0x2089:
    pc = 0x235F; continue;
  case 0x208C:
    if ((g.v1404 === 1) && (g.v1560 === 2)) { pc = 0x20B7; continue; }
    pc = 0x21F8; continue;
  case 0x20B7:
    g.v1448 = g.v1448 + 1;
    if ((g.v1448 + 1) !== 0) { pc = 0x20C1; continue; }
    g.v144a = g.v144a + 1;
  case 0x20C1:
    if (g.v14a4 !== 0) { pc = 0x210D; continue; }
    TEXT(480, (g.v1448 * 28) + 540, STR$(g.Minute) + "." + g.A1de0$[g.v1560][L4]);
    pc = 0x2151; continue;
  case 0x210D:
    if (g.v14a4 < 1) { pc = 0x2151; continue; }
    TEXT(480, (g.v1448 * 28) + 540, MKL$(778464325) + g.A1de0$[g.v1560][L4]);
  case 0x2151:
    if (g.v1494 === 1) { pc = 0x215B; continue; }
    pc = 0x235F; continue;
  case 0x215B:
    if (HI(g.v1494) === 0) { pc = 0x2165; continue; }
    pc = 0x235F; continue;
  case 0x2165:
    if (g.v14a4 !== 0) { pc = 0x21B1; continue; }
    TEXT(480, (g.v1448 * 28) + 115, STR$(g.Minute) + "." + g.A1de0$[g.v1560][L4]);
    pc = 0x21F5; continue;
  case 0x21B1:
    if (g.v14a4 < 1) { pc = 0x21F5; continue; }
    TEXT(480, (g.v1448 * 28) + 115, MKL$(778464325) + g.A1de0$[g.v1560][L4]);
  case 0x21F5:
    pc = 0x235F; continue;
  case 0x21F8:
    if ((g.v1404 === 0) && (g.v1560 === 2)) { pc = 0x2221; continue; }
    pc = 0x235F; continue;
  case 0x2221:
    g.v1448 = g.v1448 + 1;
    if ((g.v1448 + 1) !== 0) { pc = 0x222B; continue; }
    g.v144a = g.v144a + 1;
  case 0x222B:
    if (g.v14a4 !== 0) { pc = 0x2277; continue; }
    TEXT(1140, (g.v1448 * 28) + 540, STR$(g.Minute) + "." + g.A1de0$[g.v1560][L4]);
    pc = 0x22BB; continue;
  case 0x2277:
    if (g.v14a4 < 1) { pc = 0x22BB; continue; }
    TEXT(1140, (g.v1448 * 28) + 540, MKL$(778464325) + g.A1de0$[g.v1560][L4]);
  case 0x22BB:
    if (g.v1494 === 1) { pc = 0x22C5; continue; }
    pc = 0x235F; continue;
  case 0x22C5:
    if (HI(g.v1494) === 0) { pc = 0x22CF; continue; }
    pc = 0x235F; continue;
  case 0x22CF:
    if (g.v14a4 !== 0) { pc = 0x231B; continue; }
    TEXT(1140, (g.v1448 * 28) + 115, STR$(g.Minute) + "." + g.A1de0$[g.v1560][L4]);
    pc = 0x235F; continue;
  case 0x231B:
    if (g.v14a4 < 1) { pc = 0x235F; continue; }
    TEXT(1140, (g.v1448 * 28) + 115, MKL$(778464325) + g.A1de0$[g.v1560][L4]);
  case 0x235F:
    L4 = L4 + 1;
  case 0x236B:
    if (L4 <= 6) { pc = 0x1919; continue; }
    pc = 0x23D2; continue;
  case 0x2384:
    if (L8 !== 0) { pc = 0x23D2; continue; }
    Lc = TRUNC(RANDOM(2, 402352)) + 1;
    if (Lc !== 1) { pc = 0x23C7; continue; }
    if (La !== 0) { pc = 0x23C7; continue; }
    pc = 0x005B; continue;
  case 0x23C7:
    pc = 0x0C28; continue;
    Lc = 0;
    La = 0;
  case 0x23D2:
    await SCHRIFT(0, 700, 0, 36, 0, 1);
    L4 = 0;
    L2 = 0;
    Lc = 0;
    La = 0;
    g.Minute = 0;
    L8 = 0;
    L6 = 0;
    return;
  default: throw new Error("Sprungziel " + pc);
  }
}
async function TOR_ENTSCHEIDUNG() {
  let pc = 0;
  for (;;) switch (pc) {
  case 0:
    g.Tor = 0;
    g.Zufall = TRUNC(RANDOM(15, 402460) + g.Bonus);
    if (g.Zufall >= 10) { pc = 0x2438; continue; }
    pc = 0x2514; continue;
  case 0x2438:
    g.Tor = 1;
    if (g.ChanceAnzeige === 1) { pc = 0x244E; continue; }
    pc = 0x2521; continue;
  case 0x244E:
    if (g.Spielerzahl !== 1) { pc = 0x24C4; continue; }
    await SCHRIFT(0, 700, 0, 72, 0, 1);
    TEXT(630, 620, "               ");
    TEXT(770, 620, "T O R  !!!!!   ");
    await PAUSE(g.Tempo);
    TEXT(770, 620, "               ");
    await SCHRIFT(0, 700, 0, 36, 0, 1);
    pc = 0x2521; continue;
  case 0x24C4:
    if (g.Spielerzahl !== 2) { pc = 0x2521; continue; }
    TEXT(20, 345, "                      ");
    TEXT(150, 345, "Tor !!!");
    await PAUSE(g.Tempo);
    TEXT(20, 345, "                      ");
    pc = 0x2521; continue;
  case 0x2514:
    if (g.ChanceAnzeige !== 1) { pc = 0x2521; continue; }
    await P6_2644();
    return;
  case 0x2521:
    return;
  default: throw new Error("Sprungziel " + pc);
  }
}
async function TOR_ENTSCHEIDUNG2() {
  let pc = 0;
  for (;;) switch (pc) {
  case 0:
    g.Tor = 0;
    g.Zufall = TRUNC(RANDOM(15, 402750) + g.Bonus);
    if (g.Zufall >= 10) { pc = 0x255A; continue; }
    pc = 0x2636; continue;
  case 0x255A:
    g.Tor = 1;
    if (g.ChanceAnzeige === 1) { pc = 0x2570; continue; }
    pc = 0x2643; continue;
  case 0x2570:
    if (g.Spielerzahl !== 1) { pc = 0x25E6; continue; }
    await SCHRIFT(0, 700, 0, 72, 0, 1);
    TEXT(630, 620, "                  ");
    TEXT(830, 620, "Tor !!!! ");
    await PAUSE(g.Tempo);
    TEXT(830, 620, "             ");
    await SCHRIFT(0, 700, 0, 36, 0, 1);
    pc = 0x2643; continue;
  case 0x25E6:
    if (g.Spielerzahl !== 2) { pc = 0x2643; continue; }
    TEXT(20, 760, "                      ");
    TEXT(150, 760, "Tor !!!");
    await PAUSE(g.Tempo);
    TEXT(20, 760, "                      ");
    pc = 0x2643; continue;
  case 0x2636:
    if (g.ChanceAnzeige !== 1) { pc = 0x2643; continue; }
    await P6_2AB4();
    return;
  case 0x2643:
    return;
  default: throw new Error("Sprungziel " + pc);
  }
}
async function P6_2644() {
  let pc = 0;
  for (;;) switch (pc) {
  case 0:
    await FEHLSCHUSSTEXT();
    if (g.Spielerzahl !== 1) { pc = 0x26B7; continue; }
    await SCHRIFT(0, 700, 0, 72, 0, 1);
    TEXT(610, 620, "                     ");
    TEXT(650, 620, g.Meldung$);
    await PAUSE(15);
    TEXT(610, 620, "                     ");
    await SCHRIFT(0, 700, 0, 36, 0, 1);
    pc = 0x26FC; continue;
  case 0x26B7:
    if (g.Spielerzahl !== 2) { pc = 0x26FC; continue; }
    TEXT(20, 345, "                      ");
    TEXT(60, 345, g.Meldung$);
    await PAUSE(15);
    TEXT(20, 345, "                      ");
  case 0x26FC:
    g.Meldung$ = "";
    return;
  default: throw new Error("Sprungziel " + pc);
  }
}
async function FEHLSCHUSSTEXT() {
  g.A1e00$[1] = "  Vergeben !!!";
  g.A1e00$[2] = " Knapp vorbei !!!!";
  g.A1e00$[3] = " Nichts war's !!!";
  g.A1e00$[4] = " Knapp darüber !!";
  g.A1e00$[5] = " Links vorbei !!!";
  g.A1e00$[6] = " Rechts vorbei !!";
  g.A1e00$[7] = " Das war nichts !";
  g.A1e00$[8] = "  Eine Schande !!!";
  g.A1e00$[9] = "   Versagt !!!!";
  g.A1e00$[10] = "  An die Latte !!";
  g.A1e00$[11] = "  Total versagt !";
  g.A1e00$[12] = " Pfosten links !";
  g.A1e00$[13] = " Pfosten rechts !";
  g.A1e00$[14] = "  Verschenkt !!!";
  g.A1e00$[15] = "  Katastrophe !!!";
  g.A1e00$[16] = "  Super gehalten!";
  g.A1e00$[17] = "  Sehr schwach !";
  g.A1e00$[18] = "  Weit vorbei !!!";
  g.A1e00$[19] = "   Pfosten !!!";
  g.A1e00$[20] = "  Sauschwach !!!";
  g.A1e00$[21] = "  Mein  GOTT !!!!";
  g.A1e00$[22] = " Oh je, oh je !!!";
  g.A1e00$[23] = "   Versiebt !!!";
  g.A1e00$[24] = "    SCHITT !!!";
  g.A1e00$[25] = "  Abgewehrt !!!!";
  g.A1e00$[26] = "  Nix  war's !!!!";
  g.A1e00$[27] = "   Zu hoch !!!";
  g.A1e00$[28] = "Ans Lattenkreuz !!!";
  g.A1e00$[29] = "   Eine Niete !!!";
  g.A1e00$[30] = "     Schade !!!";
  g.A1e00$[31] = " Ein Osterhase !!";
  g.A1e00$[32] = " Ein Versager !!!";
  g.A1e00$[33] = " Ein Verlierer !!";
  g.A1e00$[34] = "  Ohne Verstand !!";
  g.A1e00$[35] = "    O O h h !!!";
  g.A1e00$[36] = "  Ein Verräter !!";
  g.A1e00$[37] = "  Ein Kasper !!";
  g.A1e00$[38] = " Ein Vollpfosten!!!";
  g.A1e00$[39] = " Eine Pfeife !!!";
  g.A1e00$[40] = "  Ein Blinder !!!";
  g.A1e00$[41] = " Ein Seuchenvogel!";
  g.A1e00$[42] = " Ein Versager !!!";
  g.v1348 = TRUNC(RANDOM(42, 404083)) + 1;
  g.Meldung$ = g.A1e00$[g.v1348];
  ERASE("A1e00$");
  g.A1e00$ = DIM([43], "", "A1e00$");
  g.v1348 = 0;
  return;
}
async function P6_2AB4() {
  let pc = 0;
  for (;;) switch (pc) {
  case 0:
    await FEHLSCHUSSTEXT();
    if (g.Spielerzahl !== 1) { pc = 0x2B27; continue; }
    await SCHRIFT(0, 700, 0, 72, 0, 1);
    TEXT(610, 620, "                     ");
    TEXT(750, 620, g.Meldung$);
    await PAUSE(15);
    TEXT(610, 620, "                     ");
    await SCHRIFT(0, 700, 0, 36, 0, 1);
    pc = 0x2B6C; continue;
  case 0x2B27:
    if (g.Spielerzahl !== 2) { pc = 0x2B6C; continue; }
    TEXT(20, 760, "                      ");
    TEXT(60, 760, g.Meldung$);
    await PAUSE(15);
    TEXT(20, 760, "                      ");
  case 0x2B6C:
    g.Meldung$ = "";
    return;
  default: throw new Error("Sprungziel " + pc);
  }
}
async function ANGRIFF() {
  let pc = 0;
  for (;;) switch (pc) {
  case 0:
    await SCHRIFT(0, 700, 0, 36, 0, 1);
    if ((g.WeltTag === 0) && ((g.EuropaTag === 0) && (g.DFBTag === 0))) { pc = 0x2BCD; continue; }
    pc = 0x2D3A; continue;
  case 0x2BCD:
    g.Bonus = (-g.Abwehr[g.GastLiga][g.GastNr]) + g.Sturm[g.HeimLiga][g.HeimNr];
    if (!(g.VereinName$[g.HeimLiga][g.HeimNr] === g.SpielerVerein$[1])) { pc = 0x2C2B; continue; }
    await CHANCE_SPIELER1();
    pc = 0x2C61; continue;
  case 0x2C2B:
    if (!(g.VereinName$[g.HeimLiga][g.HeimNr] === g.SpielerVerein$[2])) { pc = 0x2C5C; continue; }
    await CHANCE_SPIELER2();
    pc = 0x2C61; continue;
  case 0x2C5C:
    await CHANCE_COMPUTER();
  case 0x2C61:
    g.ToreTag[g.HeimLiga][g.HeimNr] = g.ToreTag[g.HeimLiga][g.HeimNr] + g.Tor;
    g.GegentoreTag[g.GastLiga][g.GastNr] = g.GegentoreTag[g.GastLiga][g.GastNr] + g.Tor;
    g.ToreSaison[g.HeimLiga][g.HeimNr] = g.ToreSaison[g.HeimLiga][g.HeimNr] + g.Tor;
    g.GegentoreSaison[g.GastLiga][g.GastNr] = g.GegentoreSaison[g.GastLiga][g.GastNr] + g.Tor;
    g.Minute = (TRUNC(RANDOM(7, 404784)) + (g.v13a0 * 9)) + 1;
    pc = 0x2EDB; continue;
  case 0x2D3A:
    if ((g.WeltTag === 1) || ((g.EuropaTag === 1) || (g.DFBTag === 1))) { pc = 0x2D82; continue; }
    pc = 0x2EDB; continue;
  case 0x2D82:
    g.Bonus = (-g.Abwehr[g.GastLiga][g.GastNr]) + g.Sturm[g.HeimLiga][g.HeimNr];
    if (g.v14a4 < 1) { pc = 0x2DD1; continue; }
    g.Bonus = g.Bonus + 6;
    if (g.Bonus <= 9) { pc = 0x2DD1; continue; }
    g.Bonus = 9;
  case 0x2DD1:
    if (!(g.VereinName$[g.HeimLiga][g.HeimNr] === g.SpielerVerein$[1])) { pc = 0x2E02; continue; }
    await CHANCE_SPIELER1();
    pc = 0x2E38; continue;
  case 0x2E02:
    if (!(g.VereinName$[g.HeimLiga][g.HeimNr] === g.SpielerVerein$[2])) { pc = 0x2E33; continue; }
    await CHANCE_SPIELER2();
    pc = 0x2E38; continue;
  case 0x2E33:
    await CHANCE_COMPUTER();
  case 0x2E38:
    g.ToreTag[g.HeimLiga][g.HeimNr] = g.ToreTag[g.HeimLiga][g.HeimNr] + g.Tor;
    g.GegentoreTag[g.GastLiga][g.GastNr] = g.GegentoreTag[g.GastLiga][g.GastNr] + g.Tor;
    g.Minute = (TRUNC(RANDOM(4, 405204)) + ((g.v13a0 * 9) + (g.v1430 * 5))) + 1;
  case 0x2EDB:
    if (!((g.Minute >= 91) && (g.v1430 === 0))) { pc = 0x2F10; continue; }
    g.Minute = 90;
    pc = 0x2F47; continue;
  case 0x2F10:
    if (!((g.Minute >= 121) && (g.v1430 >= 1))) { pc = 0x2F47; continue; }
    g.Minute = 120;
  case 0x2F47:
    if (g.Tor !== 1) { pc = 0x2F5A; continue; }
    await P6_3812();
  case 0x2F5A:
    g.Tor = 0;
    if ((g.WeltTag === 0) && ((g.EuropaTag === 0) && (g.DFBTag === 0))) { pc = 0x2FA4; continue; }
    pc = 0x310D; continue;
  case 0x2FA4:
    g.Bonus = (-g.Abwehr[g.HeimLiga][g.HeimNr]) + g.Sturm[g.GastLiga][g.GastNr];
    if (!(g.VereinName$[g.GastLiga][g.GastNr] === g.SpielerVerein$[1])) { pc = 0x3000; continue; }
    await CHANCE_SPIELER1();
    pc = 0x3034; continue;
  case 0x3000:
    if (!(g.VereinName$[g.GastLiga][g.GastNr] === g.SpielerVerein$[2])) { pc = 0x302F; continue; }
    await CHANCE_SPIELER2();
    pc = 0x3034; continue;
  case 0x302F:
    await CHANCE_COMPUTER();
  case 0x3034:
    g.ToreTag[g.GastLiga][g.GastNr] = g.ToreTag[g.GastLiga][g.GastNr] + g.Tor;
    g.GegentoreTag[g.HeimLiga][g.HeimNr] = g.GegentoreTag[g.HeimLiga][g.HeimNr] + g.Tor;
    g.ToreSaison[g.GastLiga][g.GastNr] = g.ToreSaison[g.GastLiga][g.GastNr] + g.Tor;
    g.GegentoreSaison[g.HeimLiga][g.HeimNr] = g.GegentoreSaison[g.HeimLiga][g.HeimNr] + g.Tor;
    g.Minute = (TRUNC(RANDOM(7, 405763)) + (g.v13a0 * 9)) + 1;
    pc = 0x32AA; continue;
  case 0x310D:
    if ((g.WeltTag === 1) || ((g.EuropaTag === 1) || (g.DFBTag === 1))) { pc = 0x3155; continue; }
    pc = 0x32AA; continue;
  case 0x3155:
    g.Bonus = (-g.Abwehr[g.HeimLiga][g.HeimNr]) + g.Sturm[g.GastLiga][g.GastNr];
    if (g.v14a4 < 1) { pc = 0x31A4; continue; }
    g.Bonus = g.Bonus + 6;
    if (g.Bonus <= 9) { pc = 0x31A4; continue; }
    g.Bonus = 9;
  case 0x31A4:
    if (!(g.VereinName$[g.GastLiga][g.GastNr] === g.SpielerVerein$[1])) { pc = 0x31D3; continue; }
    await CHANCE_SPIELER1();
    pc = 0x3207; continue;
  case 0x31D3:
    if (!(g.VereinName$[g.GastLiga][g.GastNr] === g.SpielerVerein$[2])) { pc = 0x3202; continue; }
    await CHANCE_SPIELER2();
    pc = 0x3207; continue;
  case 0x3202:
    await CHANCE_COMPUTER();
  case 0x3207:
    g.ToreTag[g.GastLiga][g.GastNr] = g.ToreTag[g.GastLiga][g.GastNr] + g.Tor;
    g.GegentoreTag[g.HeimLiga][g.HeimNr] = g.GegentoreTag[g.HeimLiga][g.HeimNr] + g.Tor;
    g.Minute = (TRUNC(RANDOM(4, 406179)) + ((g.v13a0 * 9) + (g.v1430 * 5))) + 1;
  case 0x32AA:
    if (!((g.Minute >= 91) && (g.v1430 === 0))) { pc = 0x32DF; continue; }
    g.Minute = 90;
    pc = 0x3316; continue;
  case 0x32DF:
    if (!((g.Minute >= 121) && (g.v1430 >= 1))) { pc = 0x3316; continue; }
    g.Minute = 120;
  case 0x3316:
    if (((g.v14a8 === 0) || (g.v14ac === 0)) && (g.Spielerzahl === 2)) { pc = 0x3354; continue; }
    pc = 0x33E7; continue;
  case 0x3354:
    TEXT(20, 30, STR$((g.v1430 * 5) + (g.v13a0 * 9)) + ".Min.  ");
    TEXT(20, 450, STR$((g.v1430 * 5) + (g.v13a0 * 9)) + ".Min.  ");
  case 0x33E7:
    if (g.Tor !== 1) { pc = 0x33FA; continue; }
    await P6_3AB6();
  case 0x33FA:
    g.Tor = 0;
    if (!((((g.LigaVon[1] ^ g.HeimLiga) === 0) && ((g.HeimNr ^ g.NrVon[1]) === 0)) || (((g.LigaVon[1] ^ g.GastLiga) === 0) && ((g.NrVon[1] ^ g.GastNr) === 0)))) { pc = 0x34F2; continue; }
    if (g.Spielerzahl !== 1) { pc = 0x34B9; continue; }
    await P6_350E();
    BOX(5, 200, 340, 500);
  case 0x34B9:
  case 0x34F2:
    await SCHRIFT(0, 700, 0, 36, 0, 1);
    g.v1560 = 0;
    return;
  default: throw new Error("Sprungziel " + pc);
  }
}
async function P6_350E() {
  let pc = 0;
  for (;;) switch (pc) {
  case 0:
    if (g.SpielerVerein$[1] === g.VereinName$[g.GastLiga][g.GastNr]) { pc = 0x3539; continue; }
    pc = 0x36A6; continue;
  case 0x3539:
    TEXT(570, 140, STR$(g.ToreTag[g.HeimLiga][g.HeimNr]));
    TEXT(852, 140, ":           " + STR$(g.ToreTag[g.GastLiga][g.GastNr]));
    if (!(g.ToreTag[g.HeimLiga][g.HeimNr] > g.ToreTag[g.GastLiga][g.GastNr])) { pc = 0x35EA; continue; }
    await P6_5A0A();
    PUT(7, 202, g.v15fe);
    FREEBMP(g.v15fe);
    pc = 0x3642; continue;
  case 0x35EA:
    if (!(g.ToreTag[g.HeimLiga][g.HeimNr] < g.ToreTag[g.GastLiga][g.GastNr])) { pc = 0x3644; continue; }
    await P6_43DE();
    PUT(7, 202, g.v1600);
    FREEBMP(g.v1600);
  case 0x3642:
    pc = 0x369C; continue;
  case 0x3644:
    if (!(g.ToreTag[g.HeimLiga][g.HeimNr] === g.ToreTag[g.GastLiga][g.GastNr])) { pc = 0x369C; continue; }
    await P6_4EF4();
    PUT(7, 202, g.v15fa);
    FREEBMP(g.v15fa);
  case 0x369C:
    await PAUSE(10);
    pc = 0x3810; continue;
  case 0x36A6:
    TEXT(570, 140, STR$(g.ToreTag[g.HeimLiga][g.HeimNr]));
    TEXT(852, 140, ":           " + STR$(g.ToreTag[g.GastLiga][g.GastNr]));
    if (!(g.ToreTag[g.HeimLiga][g.HeimNr] > g.ToreTag[g.GastLiga][g.GastNr])) { pc = 0x3757; continue; }
    await P6_43DE();
    PUT(7, 202, g.v1600);
    FREEBMP(g.v1600);
    pc = 0x37AF; continue;
  case 0x3757:
    if (!(g.ToreTag[g.HeimLiga][g.HeimNr] < g.ToreTag[g.GastLiga][g.GastNr])) { pc = 0x37B1; continue; }
    await P6_5A0A();
    PUT(7, 202, g.v15fe);
    FREEBMP(g.v15fe);
  case 0x37AF:
    pc = 0x3809; continue;
  case 0x37B1:
    if (!(g.ToreTag[g.HeimLiga][g.HeimNr] === g.ToreTag[g.GastLiga][g.GastNr])) { pc = 0x3809; continue; }
    await P6_4EF4();
    PUT(7, 202, g.v15fa);
    FREEBMP(g.v15fa);
  case 0x3809:
    await PAUSE(10);
  case 0x3810:
    return;
  default: throw new Error("Sprungziel " + pc);
  }
}
async function P6_3812() {
  let pc = 0;
  for (;;) switch (pc) {
  case 0:
    if (!((((g.LigaVon[1] ^ g.HeimLiga) === 0) && ((g.HeimNr ^ g.NrVon[1]) === 0)) && (g.Tor === 1))) { pc = 0x38BD; continue; }
    g.v1560 = 1;
    await P6_0000();
    await P10_73E6();
    if (g.Spielerzahl !== 2) { pc = 0x38BA; continue; }
    await P6_3D60();
    if (g.v1494 !== 1) { pc = 0x38BA; continue; }
    g.v1558 = 1;
    g.v155a = 0;
    await P6_405E();
  case 0x38BA:
    pc = 0x396B; continue;
  case 0x38BD:
    if (!((((g.LigaVon[1] ^ g.GastLiga) === 0) && ((g.NrVon[1] ^ g.GastNr) === 0)) && (g.Tor === 1))) { pc = 0x396B; continue; }
    g.v1560 = 1;
    await P7_0B16();
    await P10_742C();
    if (g.Spielerzahl !== 1) { pc = 0x3940; continue; }
    await P6_350E();
  case 0x3940:
    if (g.Spielerzahl !== 2) { pc = 0x396B; continue; }
    await P6_3D60();
    if (g.v1494 !== 1) { pc = 0x396B; continue; }
    g.v1558 = 1;
    g.v155a = 0;
    await P6_405E();
  case 0x396B:
    if (g.Spielerzahl === 2) { pc = 0x3976; continue; }
    pc = 0x3AB3; continue;
  case 0x3976:
    if (!((((g.LigaVon[2] ^ g.HeimLiga) === 0) && ((g.HeimNr ^ g.NrVon[2]) === 0)) && (g.Tor === 1))) { pc = 0x3A18; continue; }
    g.v1560 = 2;
    await P6_0000();
    await P10_73E6();
    await P6_405E();
    if (g.v1494 !== 1) { pc = 0x3A15; continue; }
    g.v1558 = 1;
    g.v155a = 0;
    await P6_3D60();
  case 0x3A15:
    pc = 0x3AB3; continue;
  case 0x3A18:
    if (!((((g.LigaVon[2] ^ g.GastLiga) === 0) && ((g.NrVon[2] ^ g.GastNr) === 0)) && (g.Tor === 1))) { pc = 0x3AB3; continue; }
    g.v1560 = 2;
    await P7_0B16();
    await P10_742C();
    await P6_405E();
    if (g.v1494 !== 1) { pc = 0x3AB3; continue; }
    g.v1558 = 1;
    g.v155a = 0;
    await P6_3D60();
  case 0x3AB3:
    return;
  default: throw new Error("Sprungziel " + pc);
  }
}
async function P6_3AB6() {
  let pc = 0;
  for (;;) switch (pc) {
  case 0:
    if (!((((g.LigaVon[1] ^ g.GastLiga) === 0) && ((g.NrVon[1] ^ g.GastNr) === 0)) && (g.Tor === 1))) { pc = 0x3B5D; continue; }
    g.v1560 = 1;
    await P6_0000();
    await P10_73E6();
    if (g.Spielerzahl !== 2) { pc = 0x3B5A; continue; }
    await P6_3D60();
    if (g.v1494 !== 1) { pc = 0x3B5A; continue; }
    g.v1558 = 1;
    g.v155a = 0;
    await P6_405E();
  case 0x3B5A:
    pc = 0x3C0F; continue;
  case 0x3B5D:
    if (!((((g.LigaVon[1] ^ g.HeimLiga) === 0) && ((g.HeimNr ^ g.NrVon[1]) === 0)) && (g.Tor === 1))) { pc = 0x3C0F; continue; }
    g.v1560 = 1;
    await P7_0B16();
    await P10_742C();
    if (g.Spielerzahl !== 1) { pc = 0x3BE4; continue; }
    await P6_350E();
  case 0x3BE4:
    if (g.Spielerzahl !== 2) { pc = 0x3C0F; continue; }
    await P6_3D60();
    if (g.v1494 !== 1) { pc = 0x3C0F; continue; }
    g.v1558 = 1;
    g.v155a = 0;
    await P6_405E();
  case 0x3C0F:
    if (g.Spielerzahl === 2) { pc = 0x3C1A; continue; }
    pc = 0x3D57; continue;
  case 0x3C1A:
    if (!((((g.LigaVon[2] ^ g.GastLiga) === 0) && ((g.NrVon[2] ^ g.GastNr) === 0)) && (g.Tor === 1))) { pc = 0x3CB8; continue; }
    g.v1560 = 2;
    await P6_0000();
    await P10_73E6();
    await P6_405E();
    if (g.v1494 !== 1) { pc = 0x3CB5; continue; }
    g.v1558 = 1;
    g.v155a = 0;
    await P6_3D60();
  case 0x3CB5:
    pc = 0x3D57; continue;
  case 0x3CB8:
    if (!((((g.LigaVon[2] ^ g.HeimLiga) === 0) && ((g.HeimNr ^ g.NrVon[2]) === 0)) && (g.Tor === 1))) { pc = 0x3D57; continue; }
    g.v1560 = 2;
    await P7_0B16();
    await P10_742C();
    await P6_405E();
    if (g.v1494 !== 1) { pc = 0x3D57; continue; }
    g.v1558 = 1;
    g.v155a = 0;
    await P6_3D60();
  case 0x3D57:
    return;
  default: throw new Error("Sprungziel " + pc);
  }
}
async function P6_3D60() {
  let pc = 0;
  for (;;) switch (pc) {
  case 0:
    TEXT(700, 95, STR$(g.ToreTag[g.HeimLiga][g.HeimNr]));
    TEXT(942, 95, ":           " + STR$(g.ToreTag[g.GastLiga][g.GastNr]));
    if ((g.NrVon[1] ^ g.GastNr) === 0) { pc = 0x3E0D; continue; }
    pc = 0x3F26; continue;
  case 0x3E0D:
    if (!(g.ToreTag[g.HeimLiga][g.HeimNr] > g.ToreTag[g.GastLiga][g.GastNr])) { pc = 0x3E68; continue; }
    await P7_0000();
    PUT(762, 134, g.v1602);
    FREEBMP(g.v1602);
    pc = 0x3EC1; continue;
  case 0x3E68:
    if (!(g.ToreTag[g.HeimLiga][g.HeimNr] < g.ToreTag[g.GastLiga][g.GastNr])) { pc = 0x3EC3; continue; }
    await P6_7036();
    PUT(762, 134, g.v1604);
    FREEBMP(g.v1604);
  case 0x3EC1:
    pc = 0x3F1C; continue;
  case 0x3EC3:
    if (!(g.ToreTag[g.HeimLiga][g.HeimNr] === g.ToreTag[g.GastLiga][g.GastNr])) { pc = 0x3F1C; continue; }
    await P6_6520();
    PUT(762, 134, g.v15fc);
    FREEBMP(g.v15fc);
  case 0x3F1C:
    await PAUSE(10);
    pc = 0x405C; continue;
  case 0x3F26:
    if ((g.HeimNr ^ g.NrVon[1]) === 0) { pc = 0x3F46; continue; }
    pc = 0x405C; continue;
  case 0x3F46:
    if (!(g.ToreTag[g.HeimLiga][g.HeimNr] > g.ToreTag[g.GastLiga][g.GastNr])) { pc = 0x3FA1; continue; }
    await P6_7036();
    PUT(762, 134, g.v1604);
    FREEBMP(g.v1604);
    pc = 0x3FFA; continue;
  case 0x3FA1:
    if (!(g.ToreTag[g.HeimLiga][g.HeimNr] < g.ToreTag[g.GastLiga][g.GastNr])) { pc = 0x3FFC; continue; }
    await P7_0000();
    PUT(762, 134, g.v1602);
    FREEBMP(g.v1602);
  case 0x3FFA:
    pc = 0x4055; continue;
  case 0x3FFC:
    if (!(g.ToreTag[g.HeimLiga][g.HeimNr] === g.ToreTag[g.GastLiga][g.GastNr])) { pc = 0x4055; continue; }
    await P6_6520();
    PUT(762, 134, g.v15fc);
    FREEBMP(g.v15fc);
  case 0x4055:
    await PAUSE(10);
  case 0x405C:
    return;
  default: throw new Error("Sprungziel " + pc);
  }
}
async function P6_405E() {
  let pc = 0;
  for (;;) switch (pc) {
  case 0:
    if ((g.v14ac === 0) && (g.Spielerzahl === 2)) { pc = 0x4084; continue; }
    pc = 0x4117; continue;
  case 0x4084:
    TEXT(20, 30, STR$((g.v1430 * 5) + (g.v13a0 * 9)) + ".Min.  ");
    TEXT(20, 450, STR$((g.v1430 * 5) + (g.v13a0 * 9)) + ".Min.  ");
  case 0x4117:
    TEXT(700, 516, STR$(g.ToreTag[g.HeimLiga][g.HeimNr]));
    TEXT(942, 516, ":           " + STR$(g.ToreTag[g.GastLiga][g.GastNr]));
    if ((g.NrVon[2] ^ g.GastNr) === 0) { pc = 0x418B; continue; }
    pc = 0x42A4; continue;
  case 0x418B:
    if (!(g.ToreTag[g.HeimLiga][g.HeimNr] > g.ToreTag[g.GastLiga][g.GastNr])) { pc = 0x41E6; continue; }
    await P7_0000();
    PUT(762, 555, g.v1602);
    FREEBMP(g.v1602);
    pc = 0x423F; continue;
  case 0x41E6:
    if (!(g.ToreTag[g.HeimLiga][g.HeimNr] < g.ToreTag[g.GastLiga][g.GastNr])) { pc = 0x4241; continue; }
    await P6_7036();
    PUT(762, 555, g.v1604);
    FREEBMP(g.v1604);
  case 0x423F:
    pc = 0x429A; continue;
  case 0x4241:
    if (!(g.ToreTag[g.HeimLiga][g.HeimNr] === g.ToreTag[g.GastLiga][g.GastNr])) { pc = 0x429A; continue; }
    await P6_6520();
    PUT(762, 555, g.v15fc);
    FREEBMP(g.v15fc);
  case 0x429A:
    await PAUSE(10);
    pc = 0x43DB; continue;
  case 0x42A4:
    if ((g.HeimNr ^ g.NrVon[2]) === 0) { pc = 0x42C5; continue; }
    pc = 0x43DB; continue;
  case 0x42C5:
    if (!(g.ToreTag[g.HeimLiga][g.HeimNr] > g.ToreTag[g.GastLiga][g.GastNr])) { pc = 0x4320; continue; }
    await P6_7036();
    PUT(762, 555, g.v1604);
    FREEBMP(g.v1604);
    pc = 0x4379; continue;
  case 0x4320:
    if (!(g.ToreTag[g.HeimLiga][g.HeimNr] < g.ToreTag[g.GastLiga][g.GastNr])) { pc = 0x437B; continue; }
    await P7_0000();
    PUT(762, 555, g.v1602);
    FREEBMP(g.v1602);
  case 0x4379:
    pc = 0x43D4; continue;
  case 0x437B:
    if (!(g.ToreTag[g.HeimLiga][g.HeimNr] === g.ToreTag[g.GastLiga][g.GastNr])) { pc = 0x43D4; continue; }
    await P6_6520();
    PUT(762, 555, g.v15fc);
    FREEBMP(g.v15fc);
  case 0x43D4:
    await PAUSE(10);
  case 0x43DB:
    return;
  default: throw new Error("Sprungziel " + pc);
  }
}
async function P6_43DE() {
  let pc = 0;
  for (;;) switch (pc) {
  case 0:
    if (g.v1558 === 1) { pc = 0x43EB; continue; }
    pc = 0x4EE4; continue;
  case 0x43EB:
    if (g.v155a === 0) { pc = 0x43F5; continue; }
    pc = 0x4EE4; continue;
  case 0x43F5:
    g.v1568 = TRUNC(RANDOM(60, 410647)) + 1;
    if (g.v1568 !== 1) { pc = 0x444C; continue; }
    g.v1600 = (await LOADBMP(g.Pfad$ + "\\Bild\\lachen1.bmp"));
    pc = 0x44A6; continue;
  case 0x444C:
    if (g.v1568 !== 2) { pc = 0x447A; continue; }
    g.v1600 = (await LOADBMP(g.Pfad$ + "\\Bild\\lachen2.bmp"));
    pc = 0x44D4; continue;
  case 0x447A:
    if (g.v1568 !== 3) { pc = 0x44A8; continue; }
    g.v1600 = (await LOADBMP(g.Pfad$ + "\\Bild\\lachen3.bmp"));
  case 0x44A6:
    pc = 0x4502; continue;
  case 0x44A8:
    if (g.v1568 !== 4) { pc = 0x44D6; continue; }
    g.v1600 = (await LOADBMP(g.Pfad$ + "\\Bild\\lachen4.bmp"));
  case 0x44D4:
    pc = 0x4530; continue;
  case 0x44D6:
    if (g.v1568 !== 5) { pc = 0x4504; continue; }
    g.v1600 = (await LOADBMP(g.Pfad$ + "\\Bild\\lachen5.bmp"));
  case 0x4502:
    pc = 0x455E; continue;
  case 0x4504:
    if (g.v1568 !== 6) { pc = 0x4532; continue; }
    g.v1600 = (await LOADBMP(g.Pfad$ + "\\Bild\\lachen6.bmp"));
  case 0x4530:
    pc = 0x458C; continue;
  case 0x4532:
    if (g.v1568 !== 7) { pc = 0x4560; continue; }
    g.v1600 = (await LOADBMP(g.Pfad$ + "\\Bild\\lachen7.bmp"));
  case 0x455E:
    pc = 0x45BA; continue;
  case 0x4560:
    if (g.v1568 !== 8) { pc = 0x458E; continue; }
    g.v1600 = (await LOADBMP(g.Pfad$ + "\\Bild\\lachen8.bmp"));
  case 0x458C:
    pc = 0x45E8; continue;
  case 0x458E:
    if (g.v1568 !== 9) { pc = 0x45BC; continue; }
    g.v1600 = (await LOADBMP(g.Pfad$ + "\\Bild\\lachen9.bmp"));
  case 0x45BA:
    pc = 0x4616; continue;
  case 0x45BC:
    if (g.v1568 !== 10) { pc = 0x45EA; continue; }
    g.v1600 = (await LOADBMP(g.Pfad$ + "\\Bild\\lachen10.bmp"));
  case 0x45E8:
    pc = 0x4644; continue;
  case 0x45EA:
    if (g.v1568 !== 11) { pc = 0x4618; continue; }
    g.v1600 = (await LOADBMP(g.Pfad$ + "\\Bild\\lachen11.bmp"));
  case 0x4616:
    pc = 0x4672; continue;
  case 0x4618:
    if (g.v1568 !== 12) { pc = 0x4646; continue; }
    g.v1600 = (await LOADBMP(g.Pfad$ + "\\Bild\\lachen12.bmp"));
  case 0x4644:
    pc = 0x46A0; continue;
  case 0x4646:
    if (g.v1568 !== 13) { pc = 0x4674; continue; }
    g.v1600 = (await LOADBMP(g.Pfad$ + "\\Bild\\lachen13.bmp"));
  case 0x4672:
    pc = 0x46CE; continue;
  case 0x4674:
    if (g.v1568 !== 14) { pc = 0x46A2; continue; }
    g.v1600 = (await LOADBMP(g.Pfad$ + "\\Bild\\lachen14.bmp"));
  case 0x46A0:
    pc = 0x46FC; continue;
  case 0x46A2:
    if (g.v1568 !== 15) { pc = 0x46D0; continue; }
    g.v1600 = (await LOADBMP(g.Pfad$ + "\\Bild\\lachen15.bmp"));
  case 0x46CE:
    pc = 0x472A; continue;
  case 0x46D0:
    if (g.v1568 !== 16) { pc = 0x46FE; continue; }
    g.v1600 = (await LOADBMP(g.Pfad$ + "\\Bild\\lachen16.bmp"));
  case 0x46FC:
    pc = 0x4758; continue;
  case 0x46FE:
    if (g.v1568 !== 17) { pc = 0x472C; continue; }
    g.v1600 = (await LOADBMP(g.Pfad$ + "\\Bild\\lachen17.bmp"));
  case 0x472A:
    pc = 0x4786; continue;
  case 0x472C:
    if (g.v1568 !== 18) { pc = 0x475A; continue; }
    g.v1600 = (await LOADBMP(g.Pfad$ + "\\Bild\\lachen18.bmp"));
  case 0x4758:
    pc = 0x47B4; continue;
  case 0x475A:
    if (g.v1568 !== 19) { pc = 0x4788; continue; }
    g.v1600 = (await LOADBMP(g.Pfad$ + "\\Bild\\lachen19.bmp"));
  case 0x4786:
    pc = 0x47E2; continue;
  case 0x4788:
    if (g.v1568 !== 20) { pc = 0x47B6; continue; }
    g.v1600 = (await LOADBMP(g.Pfad$ + "\\Bild\\lachen20.bmp"));
  case 0x47B4:
    pc = 0x4810; continue;
  case 0x47B6:
    if (g.v1568 !== 21) { pc = 0x47E4; continue; }
    g.v1600 = (await LOADBMP(g.Pfad$ + "\\Bild\\lachen21.bmp"));
  case 0x47E2:
    pc = 0x483E; continue;
  case 0x47E4:
    if (g.v1568 !== 22) { pc = 0x4812; continue; }
    g.v1600 = (await LOADBMP(g.Pfad$ + "\\Bild\\lachen22.bmp"));
  case 0x4810:
    pc = 0x486C; continue;
  case 0x4812:
    if (g.v1568 !== 23) { pc = 0x4840; continue; }
    g.v1600 = (await LOADBMP(g.Pfad$ + "\\Bild\\lachen23.bmp"));
  case 0x483E:
    pc = 0x489A; continue;
  case 0x4840:
    if (g.v1568 !== 24) { pc = 0x486E; continue; }
    g.v1600 = (await LOADBMP(g.Pfad$ + "\\Bild\\lachen24.bmp"));
  case 0x486C:
    pc = 0x48C8; continue;
  case 0x486E:
    if (g.v1568 !== 25) { pc = 0x489C; continue; }
    g.v1600 = (await LOADBMP(g.Pfad$ + "\\Bild\\lachen25.bmp"));
  case 0x489A:
    pc = 0x48F6; continue;
  case 0x489C:
    if (g.v1568 !== 26) { pc = 0x48CA; continue; }
    g.v1600 = (await LOADBMP(g.Pfad$ + "\\Bild\\lachen26.bmp"));
  case 0x48C8:
    pc = 0x4924; continue;
  case 0x48CA:
    if (g.v1568 !== 27) { pc = 0x48F8; continue; }
    g.v1600 = (await LOADBMP(g.Pfad$ + "\\Bild\\lachen27.bmp"));
  case 0x48F6:
    pc = 0x4952; continue;
  case 0x48F8:
    if (g.v1568 !== 28) { pc = 0x4926; continue; }
    g.v1600 = (await LOADBMP(g.Pfad$ + "\\Bild\\lachen28.bmp"));
  case 0x4924:
    pc = 0x4980; continue;
  case 0x4926:
    if (g.v1568 !== 29) { pc = 0x4954; continue; }
    g.v1600 = (await LOADBMP(g.Pfad$ + "\\Bild\\lachen29.bmp"));
  case 0x4952:
    pc = 0x49AE; continue;
  case 0x4954:
    if (g.v1568 !== 30) { pc = 0x4982; continue; }
    g.v1600 = (await LOADBMP(g.Pfad$ + "\\Bild\\lachen30.bmp"));
  case 0x4980:
    pc = 0x49DC; continue;
  case 0x4982:
    if (g.v1568 !== 31) { pc = 0x49B0; continue; }
    g.v1600 = (await LOADBMP(g.Pfad$ + "\\Bild\\lachen31.bmp"));
  case 0x49AE:
    pc = 0x4A0A; continue;
  case 0x49B0:
    if (g.v1568 !== 32) { pc = 0x49DE; continue; }
    g.v1600 = (await LOADBMP(g.Pfad$ + "\\Bild\\lachen32.bmp"));
  case 0x49DC:
    pc = 0x4A38; continue;
  case 0x49DE:
    if (g.v1568 !== 33) { pc = 0x4A0C; continue; }
    g.v1600 = (await LOADBMP(g.Pfad$ + "\\Bild\\lachen33.bmp"));
  case 0x4A0A:
    pc = 0x4A66; continue;
  case 0x4A0C:
    if (g.v1568 !== 34) { pc = 0x4A3A; continue; }
    g.v1600 = (await LOADBMP(g.Pfad$ + "\\Bild\\lachen34.bmp"));
  case 0x4A38:
    pc = 0x4A94; continue;
  case 0x4A3A:
    if (g.v1568 !== 35) { pc = 0x4A68; continue; }
    g.v1600 = (await LOADBMP(g.Pfad$ + "\\Bild\\lachen35.bmp"));
  case 0x4A66:
    pc = 0x4AC2; continue;
  case 0x4A68:
    if (g.v1568 !== 36) { pc = 0x4A96; continue; }
    g.v1600 = (await LOADBMP(g.Pfad$ + "\\Bild\\lachen36.bmp"));
  case 0x4A94:
    pc = 0x4AF0; continue;
  case 0x4A96:
    if (g.v1568 !== 37) { pc = 0x4AC4; continue; }
    g.v1600 = (await LOADBMP(g.Pfad$ + "\\Bild\\lachen37.bmp"));
  case 0x4AC2:
    pc = 0x4B1E; continue;
  case 0x4AC4:
    if (g.v1568 !== 38) { pc = 0x4AF2; continue; }
    g.v1600 = (await LOADBMP(g.Pfad$ + "\\Bild\\lachen38.bmp"));
  case 0x4AF0:
    pc = 0x4B4C; continue;
  case 0x4AF2:
    if (g.v1568 !== 39) { pc = 0x4B20; continue; }
    g.v1600 = (await LOADBMP(g.Pfad$ + "\\Bild\\lachen39.bmp"));
  case 0x4B1E:
    pc = 0x4B7A; continue;
  case 0x4B20:
    if (g.v1568 !== 40) { pc = 0x4B4E; continue; }
    g.v1600 = (await LOADBMP(g.Pfad$ + "\\Bild\\lachen40.bmp"));
  case 0x4B4C:
    pc = 0x4BA8; continue;
  case 0x4B4E:
    if (g.v1568 !== 41) { pc = 0x4B7C; continue; }
    g.v1600 = (await LOADBMP(g.Pfad$ + "\\Bild\\lachen41.bmp"));
  case 0x4B7A:
    pc = 0x4BD6; continue;
  case 0x4B7C:
    if (g.v1568 !== 42) { pc = 0x4BAA; continue; }
    g.v1600 = (await LOADBMP(g.Pfad$ + "\\Bild\\lachen42.bmp"));
  case 0x4BA8:
    pc = 0x4C04; continue;
  case 0x4BAA:
    if (g.v1568 !== 43) { pc = 0x4BD8; continue; }
    g.v1600 = (await LOADBMP(g.Pfad$ + "\\Bild\\lachen43.bmp"));
  case 0x4BD6:
    pc = 0x4C32; continue;
  case 0x4BD8:
    if (g.v1568 !== 42) { pc = 0x4C06; continue; }
    g.v1600 = (await LOADBMP(g.Pfad$ + "\\Bild\\lachen44.bmp"));
  case 0x4C04:
    pc = 0x4C60; continue;
  case 0x4C06:
    if (g.v1568 !== 45) { pc = 0x4C34; continue; }
    g.v1600 = (await LOADBMP(g.Pfad$ + "\\Bild\\lachen45.bmp"));
  case 0x4C32:
    pc = 0x4C8E; continue;
  case 0x4C34:
    if (g.v1568 !== 46) { pc = 0x4C62; continue; }
    g.v1600 = (await LOADBMP(g.Pfad$ + "\\Bild\\lachen46.bmp"));
  case 0x4C60:
    pc = 0x4CBC; continue;
  case 0x4C62:
    if (g.v1568 !== 47) { pc = 0x4C90; continue; }
    g.v1600 = (await LOADBMP(g.Pfad$ + "\\Bild\\lachen47.bmp"));
  case 0x4C8E:
    pc = 0x4CEA; continue;
  case 0x4C90:
    if (g.v1568 !== 48) { pc = 0x4CBE; continue; }
    g.v1600 = (await LOADBMP(g.Pfad$ + "\\Bild\\lachen48.bmp"));
  case 0x4CBC:
    pc = 0x4D18; continue;
  case 0x4CBE:
    if (g.v1568 !== 49) { pc = 0x4CEC; continue; }
    g.v1600 = (await LOADBMP(g.Pfad$ + "\\Bild\\lachen49.bmp"));
  case 0x4CEA:
    pc = 0x4D46; continue;
  case 0x4CEC:
    if (g.v1568 !== 50) { pc = 0x4D1A; continue; }
    g.v1600 = (await LOADBMP(g.Pfad$ + "\\Bild\\lachen50.bmp"));
  case 0x4D18:
    pc = 0x4D74; continue;
  case 0x4D1A:
    if (g.v1568 !== 51) { pc = 0x4D48; continue; }
    g.v1600 = (await LOADBMP(g.Pfad$ + "\\Bild\\lachen51.bmp"));
  case 0x4D46:
    pc = 0x4DA2; continue;
  case 0x4D48:
    if (g.v1568 !== 52) { pc = 0x4D76; continue; }
    g.v1600 = (await LOADBMP(g.Pfad$ + "\\Bild\\lachen52.bmp"));
  case 0x4D74:
    pc = 0x4DD0; continue;
  case 0x4D76:
    if (g.v1568 !== 53) { pc = 0x4DA4; continue; }
    g.v1600 = (await LOADBMP(g.Pfad$ + "\\Bild\\lachen53.bmp"));
  case 0x4DA2:
    pc = 0x4DFE; continue;
  case 0x4DA4:
    if (g.v1568 !== 54) { pc = 0x4DD2; continue; }
    g.v1600 = (await LOADBMP(g.Pfad$ + "\\Bild\\lachen54.bmp"));
  case 0x4DD0:
    pc = 0x4E2C; continue;
  case 0x4DD2:
    if (g.v1568 !== 55) { pc = 0x4E00; continue; }
    g.v1600 = (await LOADBMP(g.Pfad$ + "\\Bild\\lachen55.bmp"));
  case 0x4DFE:
    pc = 0x4E5A; continue;
  case 0x4E00:
    if (g.v1568 !== 56) { pc = 0x4E2E; continue; }
    g.v1600 = (await LOADBMP(g.Pfad$ + "\\Bild\\lachen56.bmp"));
  case 0x4E2C:
    pc = 0x4E88; continue;
  case 0x4E2E:
    if (g.v1568 !== 57) { pc = 0x4E5C; continue; }
    g.v1600 = (await LOADBMP(g.Pfad$ + "\\Bild\\lachen57.bmp"));
  case 0x4E5A:
    pc = 0x4EB6; continue;
  case 0x4E5C:
    if (g.v1568 !== 58) { pc = 0x4E8A; continue; }
    g.v1600 = (await LOADBMP(g.Pfad$ + "\\Bild\\lachen58.bmp"));
  case 0x4E88:
    pc = 0x4EE4; continue;
  case 0x4E8A:
    if (g.v1568 !== 59) { pc = 0x4EB8; continue; }
    g.v1600 = (await LOADBMP(g.Pfad$ + "\\Bild\\lachen59.bmp"));
  case 0x4EB6:
    pc = 0x4EE4; continue;
  case 0x4EB8:
    if (g.v1568 !== 60) { pc = 0x4EE4; continue; }
    g.v1600 = (await LOADBMP(g.Pfad$ + "\\Bild\\lachen60.bmp"));
  case 0x4EE4:
    g.v1568 = 0;
    g.v1558 = 0;
    g.v155a = 0;
    return;
  default: throw new Error("Sprungziel " + pc);
  }
}
async function P6_4EF4() {
  let pc = 0;
  for (;;) switch (pc) {
  case 0:
    if (g.v1558 === 1) { pc = 0x4F01; continue; }
    pc = 0x59FA; continue;
  case 0x4F01:
    if (g.v155a === 0) { pc = 0x4F0B; continue; }
    pc = 0x59FA; continue;
  case 0x4F0B:
    g.v1568 = TRUNC(RANDOM(60, 413485)) + 1;
    if (g.v1568 !== 1) { pc = 0x4F62; continue; }
    g.v15fa = (await LOADBMP(g.Pfad$ + "\\Bild\\normal1.bmp"));
    pc = 0x4FBC; continue;
  case 0x4F62:
    if (g.v1568 !== 2) { pc = 0x4F90; continue; }
    g.v15fa = (await LOADBMP(g.Pfad$ + "\\Bild\\normal2.bmp"));
    pc = 0x4FEA; continue;
  case 0x4F90:
    if (g.v1568 !== 3) { pc = 0x4FBE; continue; }
    g.v15fa = (await LOADBMP(g.Pfad$ + "\\Bild\\normal3.bmp"));
  case 0x4FBC:
    pc = 0x5018; continue;
  case 0x4FBE:
    if (g.v1568 !== 4) { pc = 0x4FEC; continue; }
    g.v15fa = (await LOADBMP(g.Pfad$ + "\\Bild\\normal4.bmp"));
  case 0x4FEA:
    pc = 0x5046; continue;
  case 0x4FEC:
    if (g.v1568 !== 5) { pc = 0x501A; continue; }
    g.v15fa = (await LOADBMP(g.Pfad$ + "\\Bild\\normal5.bmp"));
  case 0x5018:
    pc = 0x5074; continue;
  case 0x501A:
    if (g.v1568 !== 6) { pc = 0x5048; continue; }
    g.v15fa = (await LOADBMP(g.Pfad$ + "\\Bild\\normal6.bmp"));
  case 0x5046:
    pc = 0x50A2; continue;
  case 0x5048:
    if (g.v1568 !== 7) { pc = 0x5076; continue; }
    g.v15fa = (await LOADBMP(g.Pfad$ + "\\Bild\\normal7.bmp"));
  case 0x5074:
    pc = 0x50D0; continue;
  case 0x5076:
    if (g.v1568 !== 8) { pc = 0x50A4; continue; }
    g.v15fa = (await LOADBMP(g.Pfad$ + "\\Bild\\normal8.bmp"));
  case 0x50A2:
    pc = 0x50FE; continue;
  case 0x50A4:
    if (g.v1568 !== 9) { pc = 0x50D2; continue; }
    g.v15fa = (await LOADBMP(g.Pfad$ + "\\Bild\\normal9.bmp"));
  case 0x50D0:
    pc = 0x512C; continue;
  case 0x50D2:
    if (g.v1568 !== 10) { pc = 0x5100; continue; }
    g.v15fa = (await LOADBMP(g.Pfad$ + "\\Bild\\normal10.bmp"));
  case 0x50FE:
    pc = 0x515A; continue;
  case 0x5100:
    if (g.v1568 !== 11) { pc = 0x512E; continue; }
    g.v15fa = (await LOADBMP(g.Pfad$ + "\\Bild\\normal11.bmp"));
  case 0x512C:
    pc = 0x5188; continue;
  case 0x512E:
    if (g.v1568 !== 12) { pc = 0x515C; continue; }
    g.v15fa = (await LOADBMP(g.Pfad$ + "\\Bild\\normal12.bmp"));
  case 0x515A:
    pc = 0x51B6; continue;
  case 0x515C:
    if (g.v1568 !== 13) { pc = 0x518A; continue; }
    g.v15fa = (await LOADBMP(g.Pfad$ + "\\Bild\\normal13.bmp"));
  case 0x5188:
    pc = 0x51E4; continue;
  case 0x518A:
    if (g.v1568 !== 14) { pc = 0x51B8; continue; }
    g.v15fa = (await LOADBMP(g.Pfad$ + "\\Bild\\normal14.bmp"));
  case 0x51B6:
    pc = 0x5212; continue;
  case 0x51B8:
    if (g.v1568 !== 15) { pc = 0x51E6; continue; }
    g.v15fa = (await LOADBMP(g.Pfad$ + "\\Bild\\normal15.bmp"));
  case 0x51E4:
    pc = 0x5240; continue;
  case 0x51E6:
    if (g.v1568 !== 16) { pc = 0x5214; continue; }
    g.v15fa = (await LOADBMP(g.Pfad$ + "\\Bild\\normal16.bmp"));
  case 0x5212:
    pc = 0x526E; continue;
  case 0x5214:
    if (g.v1568 !== 17) { pc = 0x5242; continue; }
    g.v15fa = (await LOADBMP(g.Pfad$ + "\\Bild\\normal17.bmp"));
  case 0x5240:
    pc = 0x529C; continue;
  case 0x5242:
    if (g.v1568 !== 18) { pc = 0x5270; continue; }
    g.v15fa = (await LOADBMP(g.Pfad$ + "\\Bild\\normal18.bmp"));
  case 0x526E:
    pc = 0x52CA; continue;
  case 0x5270:
    if (g.v1568 !== 19) { pc = 0x529E; continue; }
    g.v15fa = (await LOADBMP(g.Pfad$ + "\\Bild\\normal19.bmp"));
  case 0x529C:
    pc = 0x52F8; continue;
  case 0x529E:
    if (g.v1568 !== 20) { pc = 0x52CC; continue; }
    g.v15fa = (await LOADBMP(g.Pfad$ + "\\Bild\\normal20.bmp"));
  case 0x52CA:
    pc = 0x5326; continue;
  case 0x52CC:
    if (g.v1568 !== 21) { pc = 0x52FA; continue; }
    g.v15fa = (await LOADBMP(g.Pfad$ + "\\Bild\\normal21.bmp"));
  case 0x52F8:
    pc = 0x5354; continue;
  case 0x52FA:
    if (g.v1568 !== 22) { pc = 0x5328; continue; }
    g.v15fa = (await LOADBMP(g.Pfad$ + "\\Bild\\normal22.bmp"));
  case 0x5326:
    pc = 0x5382; continue;
  case 0x5328:
    if (g.v1568 !== 23) { pc = 0x5356; continue; }
    g.v15fa = (await LOADBMP(g.Pfad$ + "\\Bild\\normal23.bmp"));
  case 0x5354:
    pc = 0x53B0; continue;
  case 0x5356:
    if (g.v1568 !== 24) { pc = 0x5384; continue; }
    g.v15fa = (await LOADBMP(g.Pfad$ + "\\Bild\\normal24.bmp"));
  case 0x5382:
    pc = 0x53DE; continue;
  case 0x5384:
    if (g.v1568 !== 25) { pc = 0x53B2; continue; }
    g.v15fa = (await LOADBMP(g.Pfad$ + "\\Bild\\normal25.bmp"));
  case 0x53B0:
    pc = 0x540C; continue;
  case 0x53B2:
    if (g.v1568 !== 26) { pc = 0x53E0; continue; }
    g.v15fa = (await LOADBMP(g.Pfad$ + "\\Bild\\normal26.bmp"));
  case 0x53DE:
    pc = 0x543A; continue;
  case 0x53E0:
    if (g.v1568 !== 27) { pc = 0x540E; continue; }
    g.v15fa = (await LOADBMP(g.Pfad$ + "\\Bild\\normal27.bmp"));
  case 0x540C:
    pc = 0x5468; continue;
  case 0x540E:
    if (g.v1568 !== 28) { pc = 0x543C; continue; }
    g.v15fa = (await LOADBMP(g.Pfad$ + "\\Bild\\normal28.bmp"));
  case 0x543A:
    pc = 0x5496; continue;
  case 0x543C:
    if (g.v1568 !== 29) { pc = 0x546A; continue; }
    g.v15fa = (await LOADBMP(g.Pfad$ + "\\Bild\\normal29.bmp"));
  case 0x5468:
    pc = 0x54C4; continue;
  case 0x546A:
    if (g.v1568 !== 30) { pc = 0x5498; continue; }
    g.v15fa = (await LOADBMP(g.Pfad$ + "\\Bild\\normal30.bmp"));
  case 0x5496:
    pc = 0x54F2; continue;
  case 0x5498:
    if (g.v1568 !== 31) { pc = 0x54C6; continue; }
    g.v15fa = (await LOADBMP(g.Pfad$ + "\\Bild\\normal31.bmp"));
  case 0x54C4:
    pc = 0x5520; continue;
  case 0x54C6:
    if (g.v1568 !== 32) { pc = 0x54F4; continue; }
    g.v15fa = (await LOADBMP(g.Pfad$ + "\\Bild\\normal32.bmp"));
  case 0x54F2:
    pc = 0x554E; continue;
  case 0x54F4:
    if (g.v1568 !== 33) { pc = 0x5522; continue; }
    g.v15fa = (await LOADBMP(g.Pfad$ + "\\Bild\\normal33.bmp"));
  case 0x5520:
    pc = 0x557C; continue;
  case 0x5522:
    if (g.v1568 !== 34) { pc = 0x5550; continue; }
    g.v15fa = (await LOADBMP(g.Pfad$ + "\\Bild\\normal34.bmp"));
  case 0x554E:
    pc = 0x55AA; continue;
  case 0x5550:
    if (g.v1568 !== 35) { pc = 0x557E; continue; }
    g.v15fa = (await LOADBMP(g.Pfad$ + "\\Bild\\normal35.bmp"));
  case 0x557C:
    pc = 0x55D8; continue;
  case 0x557E:
    if (g.v1568 !== 36) { pc = 0x55AC; continue; }
    g.v15fa = (await LOADBMP(g.Pfad$ + "\\Bild\\normal36.bmp"));
  case 0x55AA:
    pc = 0x5606; continue;
  case 0x55AC:
    if (g.v1568 !== 37) { pc = 0x55DA; continue; }
    g.v15fa = (await LOADBMP(g.Pfad$ + "\\Bild\\normal37.bmp"));
  case 0x55D8:
    pc = 0x5634; continue;
  case 0x55DA:
    if (g.v1568 !== 38) { pc = 0x5608; continue; }
    g.v15fa = (await LOADBMP(g.Pfad$ + "\\Bild\\normal38.bmp"));
  case 0x5606:
    pc = 0x5662; continue;
  case 0x5608:
    if (g.v1568 !== 39) { pc = 0x5636; continue; }
    g.v15fa = (await LOADBMP(g.Pfad$ + "\\Bild\\normal39.bmp"));
  case 0x5634:
    pc = 0x5690; continue;
  case 0x5636:
    if (g.v1568 !== 40) { pc = 0x5664; continue; }
    g.v15fa = (await LOADBMP(g.Pfad$ + "\\Bild\\normal40.bmp"));
  case 0x5662:
    pc = 0x56BE; continue;
  case 0x5664:
    if (g.v1568 !== 41) { pc = 0x5692; continue; }
    g.v15fa = (await LOADBMP(g.Pfad$ + "\\Bild\\normal41.bmp"));
  case 0x5690:
    pc = 0x56EC; continue;
  case 0x5692:
    if (g.v1568 !== 42) { pc = 0x56C0; continue; }
    g.v15fa = (await LOADBMP(g.Pfad$ + "\\Bild\\normal42.bmp"));
  case 0x56BE:
    pc = 0x571A; continue;
  case 0x56C0:
    if (g.v1568 !== 43) { pc = 0x56EE; continue; }
    g.v15fa = (await LOADBMP(g.Pfad$ + "\\Bild\\normal43.bmp"));
  case 0x56EC:
    pc = 0x5748; continue;
  case 0x56EE:
    if (g.v1568 !== 44) { pc = 0x571C; continue; }
    g.v15fa = (await LOADBMP(g.Pfad$ + "\\Bild\\normal44.bmp"));
  case 0x571A:
    pc = 0x5776; continue;
  case 0x571C:
    if (g.v1568 !== 45) { pc = 0x574A; continue; }
    g.v15fa = (await LOADBMP(g.Pfad$ + "\\Bild\\normal45.bmp"));
  case 0x5748:
    pc = 0x57A4; continue;
  case 0x574A:
    if (g.v1568 !== 46) { pc = 0x5778; continue; }
    g.v15fa = (await LOADBMP(g.Pfad$ + "\\Bild\\normal46.bmp"));
  case 0x5776:
    pc = 0x57D2; continue;
  case 0x5778:
    if (g.v1568 !== 47) { pc = 0x57A6; continue; }
    g.v15fa = (await LOADBMP(g.Pfad$ + "\\Bild\\normal47.bmp"));
  case 0x57A4:
    pc = 0x5800; continue;
  case 0x57A6:
    if (g.v1568 !== 48) { pc = 0x57D4; continue; }
    g.v15fa = (await LOADBMP(g.Pfad$ + "\\Bild\\normal48.bmp"));
  case 0x57D2:
    pc = 0x582E; continue;
  case 0x57D4:
    if (g.v1568 !== 49) { pc = 0x5802; continue; }
    g.v15fa = (await LOADBMP(g.Pfad$ + "\\Bild\\normal49.bmp"));
  case 0x5800:
    pc = 0x585C; continue;
  case 0x5802:
    if (g.v1568 !== 50) { pc = 0x5830; continue; }
    g.v15fa = (await LOADBMP(g.Pfad$ + "\\Bild\\normal50.bmp"));
  case 0x582E:
    pc = 0x588A; continue;
  case 0x5830:
    if (g.v1568 !== 51) { pc = 0x585E; continue; }
    g.v15fa = (await LOADBMP(g.Pfad$ + "\\Bild\\normal51.bmp"));
  case 0x585C:
    pc = 0x58B8; continue;
  case 0x585E:
    if (g.v1568 !== 52) { pc = 0x588C; continue; }
    g.v15fa = (await LOADBMP(g.Pfad$ + "\\Bild\\normal52.bmp"));
  case 0x588A:
    pc = 0x58E6; continue;
  case 0x588C:
    if (g.v1568 !== 53) { pc = 0x58BA; continue; }
    g.v15fa = (await LOADBMP(g.Pfad$ + "\\Bild\\normal53.bmp"));
  case 0x58B8:
    pc = 0x5914; continue;
  case 0x58BA:
    if (g.v1568 !== 54) { pc = 0x58E8; continue; }
    g.v15fa = (await LOADBMP(g.Pfad$ + "\\Bild\\normal54.bmp"));
  case 0x58E6:
    pc = 0x5942; continue;
  case 0x58E8:
    if (g.v1568 !== 55) { pc = 0x5916; continue; }
    g.v15fa = (await LOADBMP(g.Pfad$ + "\\Bild\\normal55.bmp"));
  case 0x5914:
    pc = 0x5970; continue;
  case 0x5916:
    if (g.v1568 !== 56) { pc = 0x5944; continue; }
    g.v15fa = (await LOADBMP(g.Pfad$ + "\\Bild\\normal56.bmp"));
  case 0x5942:
    pc = 0x599E; continue;
  case 0x5944:
    if (g.v1568 !== 57) { pc = 0x5972; continue; }
    g.v15fa = (await LOADBMP(g.Pfad$ + "\\Bild\\normal57.bmp"));
  case 0x5970:
    pc = 0x59CC; continue;
  case 0x5972:
    if (g.v1568 !== 58) { pc = 0x59A0; continue; }
    g.v15fa = (await LOADBMP(g.Pfad$ + "\\Bild\\normal58.bmp"));
  case 0x599E:
    pc = 0x59FA; continue;
  case 0x59A0:
    if (g.v1568 !== 59) { pc = 0x59CE; continue; }
    g.v15fa = (await LOADBMP(g.Pfad$ + "\\Bild\\normal59.bmp"));
  case 0x59CC:
    pc = 0x59FA; continue;
  case 0x59CE:
    if (g.v1568 !== 60) { pc = 0x59FA; continue; }
    g.v15fa = (await LOADBMP(g.Pfad$ + "\\Bild\\normal60.bmp"));
  case 0x59FA:
    g.v1568 = 0;
    g.v1558 = 0;
    g.v155a = 0;
    return;
  default: throw new Error("Sprungziel " + pc);
  }
}
async function P6_5A0A() {
  let pc = 0;
  for (;;) switch (pc) {
  case 0:
    if (g.v1558 === 1) { pc = 0x5A17; continue; }
    pc = 0x6510; continue;
  case 0x5A17:
    if (g.v155a === 0) { pc = 0x5A21; continue; }
    pc = 0x6510; continue;
  case 0x5A21:
    g.v1568 = TRUNC(RANDOM(60, 416323)) + 1;
    if (g.v1568 !== 1) { pc = 0x5A78; continue; }
    g.v15fe = (await LOADBMP(g.Pfad$ + "\\Bild\\ernst1.bmp"));
    pc = 0x5AD2; continue;
  case 0x5A78:
    if (g.v1568 !== 2) { pc = 0x5AA6; continue; }
    g.v15fe = (await LOADBMP(g.Pfad$ + "\\Bild\\ernst2.bmp"));
    pc = 0x5B00; continue;
  case 0x5AA6:
    if (g.v1568 !== 3) { pc = 0x5AD4; continue; }
    g.v15fe = (await LOADBMP(g.Pfad$ + "\\Bild\\ernst3.bmp"));
  case 0x5AD2:
    pc = 0x5B2E; continue;
  case 0x5AD4:
    if (g.v1568 !== 4) { pc = 0x5B02; continue; }
    g.v15fe = (await LOADBMP(g.Pfad$ + "\\Bild\\ernst4.bmp"));
  case 0x5B00:
    pc = 0x5B5C; continue;
  case 0x5B02:
    if (g.v1568 !== 5) { pc = 0x5B30; continue; }
    g.v15fe = (await LOADBMP(g.Pfad$ + "\\Bild\\ernst5.bmp"));
  case 0x5B2E:
    pc = 0x5B8A; continue;
  case 0x5B30:
    if (g.v1568 !== 6) { pc = 0x5B5E; continue; }
    g.v15fe = (await LOADBMP(g.Pfad$ + "\\Bild\\ernst6.bmp"));
  case 0x5B5C:
    pc = 0x5BB8; continue;
  case 0x5B5E:
    if (g.v1568 !== 7) { pc = 0x5B8C; continue; }
    g.v15fe = (await LOADBMP(g.Pfad$ + "\\Bild\\ernst7.bmp"));
  case 0x5B8A:
    pc = 0x5BE6; continue;
  case 0x5B8C:
    if (g.v1568 !== 8) { pc = 0x5BBA; continue; }
    g.v15fe = (await LOADBMP(g.Pfad$ + "\\Bild\\ernst8.bmp"));
  case 0x5BB8:
    pc = 0x5C14; continue;
  case 0x5BBA:
    if (g.v1568 !== 9) { pc = 0x5BE8; continue; }
    g.v15fe = (await LOADBMP(g.Pfad$ + "\\Bild\\ernst9.bmp"));
  case 0x5BE6:
    pc = 0x5C42; continue;
  case 0x5BE8:
    if (g.v1568 !== 10) { pc = 0x5C16; continue; }
    g.v15fe = (await LOADBMP(g.Pfad$ + "\\Bild\\ernst10.bmp"));
  case 0x5C14:
    pc = 0x5C70; continue;
  case 0x5C16:
    if (g.v1568 !== 11) { pc = 0x5C44; continue; }
    g.v15fe = (await LOADBMP(g.Pfad$ + "\\Bild\\ernst11.bmp"));
  case 0x5C42:
    pc = 0x5C9E; continue;
  case 0x5C44:
    if (g.v1568 !== 12) { pc = 0x5C72; continue; }
    g.v15fe = (await LOADBMP(g.Pfad$ + "\\Bild\\ernst12.bmp"));
  case 0x5C70:
    pc = 0x5CCC; continue;
  case 0x5C72:
    if (g.v1568 !== 13) { pc = 0x5CA0; continue; }
    g.v15fe = (await LOADBMP(g.Pfad$ + "\\Bild\\ernst13.bmp"));
  case 0x5C9E:
    pc = 0x5CFA; continue;
  case 0x5CA0:
    if (g.v1568 !== 14) { pc = 0x5CCE; continue; }
    g.v15fe = (await LOADBMP(g.Pfad$ + "\\Bild\\ernst14.bmp"));
  case 0x5CCC:
    pc = 0x5D28; continue;
  case 0x5CCE:
    if (g.v1568 !== 15) { pc = 0x5CFC; continue; }
    g.v15fe = (await LOADBMP(g.Pfad$ + "\\Bild\\ernst15.bmp"));
  case 0x5CFA:
    pc = 0x5D56; continue;
  case 0x5CFC:
    if (g.v1568 !== 16) { pc = 0x5D2A; continue; }
    g.v15fe = (await LOADBMP(g.Pfad$ + "\\Bild\\ernst16.bmp"));
  case 0x5D28:
    pc = 0x5D84; continue;
  case 0x5D2A:
    if (g.v1568 !== 17) { pc = 0x5D58; continue; }
    g.v15fe = (await LOADBMP(g.Pfad$ + "\\Bild\\ernst17.bmp"));
  case 0x5D56:
    pc = 0x5DB2; continue;
  case 0x5D58:
    if (g.v1568 !== 18) { pc = 0x5D86; continue; }
    g.v15fe = (await LOADBMP(g.Pfad$ + "\\Bild\\ernst18.bmp"));
  case 0x5D84:
    pc = 0x5DE0; continue;
  case 0x5D86:
    if (g.v1568 !== 19) { pc = 0x5DB4; continue; }
    g.v15fe = (await LOADBMP(g.Pfad$ + "\\Bild\\ernst19.bmp"));
  case 0x5DB2:
    pc = 0x5E0E; continue;
  case 0x5DB4:
    if (g.v1568 !== 20) { pc = 0x5DE2; continue; }
    g.v15fe = (await LOADBMP(g.Pfad$ + "\\Bild\\ernst20.bmp"));
  case 0x5DE0:
    pc = 0x5E3C; continue;
  case 0x5DE2:
    if (g.v1568 !== 21) { pc = 0x5E10; continue; }
    g.v15fe = (await LOADBMP(g.Pfad$ + "\\Bild\\ernst21.bmp"));
  case 0x5E0E:
    pc = 0x5E6A; continue;
  case 0x5E10:
    if (g.v1568 !== 22) { pc = 0x5E3E; continue; }
    g.v15fe = (await LOADBMP(g.Pfad$ + "\\Bild\\ernst22.bmp"));
  case 0x5E3C:
    pc = 0x5E98; continue;
  case 0x5E3E:
    if (g.v1568 !== 23) { pc = 0x5E6C; continue; }
    g.v15fe = (await LOADBMP(g.Pfad$ + "\\Bild\\ernst23.bmp"));
  case 0x5E6A:
    pc = 0x5EC6; continue;
  case 0x5E6C:
    if (g.v1568 !== 24) { pc = 0x5E9A; continue; }
    g.v15fe = (await LOADBMP(g.Pfad$ + "\\Bild\\ernst24.bmp"));
  case 0x5E98:
    pc = 0x5EF4; continue;
  case 0x5E9A:
    if (g.v1568 !== 25) { pc = 0x5EC8; continue; }
    g.v15fe = (await LOADBMP(g.Pfad$ + "\\Bild\\ernst25.bmp"));
  case 0x5EC6:
    pc = 0x5F22; continue;
  case 0x5EC8:
    if (g.v1568 !== 26) { pc = 0x5EF6; continue; }
    g.v15fe = (await LOADBMP(g.Pfad$ + "\\Bild\\ernst26.bmp"));
  case 0x5EF4:
    pc = 0x5F50; continue;
  case 0x5EF6:
    if (g.v1568 !== 27) { pc = 0x5F24; continue; }
    g.v15fe = (await LOADBMP(g.Pfad$ + "\\Bild\\ernst27.bmp"));
  case 0x5F22:
    pc = 0x5F7E; continue;
  case 0x5F24:
    if (g.v1568 !== 28) { pc = 0x5F52; continue; }
    g.v15fe = (await LOADBMP(g.Pfad$ + "\\Bild\\ernst28.bmp"));
  case 0x5F50:
    pc = 0x5FAC; continue;
  case 0x5F52:
    if (g.v1568 !== 29) { pc = 0x5F80; continue; }
    g.v15fe = (await LOADBMP(g.Pfad$ + "\\Bild\\ernst29.bmp"));
  case 0x5F7E:
    pc = 0x5FDA; continue;
  case 0x5F80:
    if (g.v1568 !== 30) { pc = 0x5FAE; continue; }
    g.v15fe = (await LOADBMP(g.Pfad$ + "\\Bild\\ernst30.bmp"));
  case 0x5FAC:
    pc = 0x6008; continue;
  case 0x5FAE:
    if (g.v1568 !== 31) { pc = 0x5FDC; continue; }
    g.v15fe = (await LOADBMP(g.Pfad$ + "\\Bild\\ernst31.bmp"));
  case 0x5FDA:
    pc = 0x6036; continue;
  case 0x5FDC:
    if (g.v1568 !== 32) { pc = 0x600A; continue; }
    g.v15fe = (await LOADBMP(g.Pfad$ + "\\Bild\\ernst32.bmp"));
  case 0x6008:
    pc = 0x6064; continue;
  case 0x600A:
    if (g.v1568 !== 33) { pc = 0x6038; continue; }
    g.v15fe = (await LOADBMP(g.Pfad$ + "\\Bild\\ernst33.bmp"));
  case 0x6036:
    pc = 0x6092; continue;
  case 0x6038:
    if (g.v1568 !== 34) { pc = 0x6066; continue; }
    g.v15fe = (await LOADBMP(g.Pfad$ + "\\Bild\\ernst34.bmp"));
  case 0x6064:
    pc = 0x60C0; continue;
  case 0x6066:
    if (g.v1568 !== 35) { pc = 0x6094; continue; }
    g.v15fe = (await LOADBMP(g.Pfad$ + "\\Bild\\ernst35.bmp"));
  case 0x6092:
    pc = 0x60EE; continue;
  case 0x6094:
    if (g.v1568 !== 36) { pc = 0x60C2; continue; }
    g.v15fe = (await LOADBMP(g.Pfad$ + "\\Bild\\ernst36.bmp"));
  case 0x60C0:
    pc = 0x611C; continue;
  case 0x60C2:
    if (g.v1568 !== 37) { pc = 0x60F0; continue; }
    g.v15fe = (await LOADBMP(g.Pfad$ + "\\Bild\\ernst37.bmp"));
  case 0x60EE:
    pc = 0x614A; continue;
  case 0x60F0:
    if (g.v1568 !== 38) { pc = 0x611E; continue; }
    g.v15fe = (await LOADBMP(g.Pfad$ + "\\Bild\\ernst38.bmp"));
  case 0x611C:
    pc = 0x6178; continue;
  case 0x611E:
    if (g.v1568 !== 39) { pc = 0x614C; continue; }
    g.v15fe = (await LOADBMP(g.Pfad$ + "\\Bild\\ernst39.bmp"));
  case 0x614A:
    pc = 0x61A6; continue;
  case 0x614C:
    if (g.v1568 !== 40) { pc = 0x617A; continue; }
    g.v15fe = (await LOADBMP(g.Pfad$ + "\\Bild\\ernst40.bmp"));
  case 0x6178:
    pc = 0x61D4; continue;
  case 0x617A:
    if (g.v1568 !== 41) { pc = 0x61A8; continue; }
    g.v15fe = (await LOADBMP(g.Pfad$ + "\\Bild\\ernst41.bmp"));
  case 0x61A6:
    pc = 0x6202; continue;
  case 0x61A8:
    if (g.v1568 !== 42) { pc = 0x61D6; continue; }
    g.v15fe = (await LOADBMP(g.Pfad$ + "\\Bild\\ernst42.bmp"));
  case 0x61D4:
    pc = 0x6230; continue;
  case 0x61D6:
    if (g.v1568 !== 43) { pc = 0x6204; continue; }
    g.v15fe = (await LOADBMP(g.Pfad$ + "\\Bild\\ernst43.bmp"));
  case 0x6202:
    pc = 0x625E; continue;
  case 0x6204:
    if (g.v1568 !== 44) { pc = 0x6232; continue; }
    g.v15fe = (await LOADBMP(g.Pfad$ + "\\Bild\\ernst44.bmp"));
  case 0x6230:
    pc = 0x628C; continue;
  case 0x6232:
    if (g.v1568 !== 45) { pc = 0x6260; continue; }
    g.v15fe = (await LOADBMP(g.Pfad$ + "\\Bild\\ernst45.bmp"));
  case 0x625E:
    pc = 0x62BA; continue;
  case 0x6260:
    if (g.v1568 !== 46) { pc = 0x628E; continue; }
    g.v15fe = (await LOADBMP(g.Pfad$ + "\\Bild\\ernst46.bmp"));
  case 0x628C:
    pc = 0x62E8; continue;
  case 0x628E:
    if (g.v1568 !== 47) { pc = 0x62BC; continue; }
    g.v15fe = (await LOADBMP(g.Pfad$ + "\\Bild\\ernst47.bmp"));
  case 0x62BA:
    pc = 0x6316; continue;
  case 0x62BC:
    if (g.v1568 !== 48) { pc = 0x62EA; continue; }
    g.v15fe = (await LOADBMP(g.Pfad$ + "\\Bild\\ernst48.bmp"));
  case 0x62E8:
    pc = 0x6344; continue;
  case 0x62EA:
    if (g.v1568 !== 49) { pc = 0x6318; continue; }
    g.v15fe = (await LOADBMP(g.Pfad$ + "\\Bild\\ernst49.bmp"));
  case 0x6316:
    pc = 0x6372; continue;
  case 0x6318:
    if (g.v1568 !== 50) { pc = 0x6346; continue; }
    g.v15fe = (await LOADBMP(g.Pfad$ + "\\Bild\\ernst50.bmp"));
  case 0x6344:
    pc = 0x63A0; continue;
  case 0x6346:
    if (g.v1568 !== 51) { pc = 0x6374; continue; }
    g.v15fe = (await LOADBMP(g.Pfad$ + "\\Bild\\ernst51.bmp"));
  case 0x6372:
    pc = 0x63CE; continue;
  case 0x6374:
    if (g.v1568 !== 52) { pc = 0x63A2; continue; }
    g.v15fe = (await LOADBMP(g.Pfad$ + "\\Bild\\ernst52.bmp"));
  case 0x63A0:
    pc = 0x63FC; continue;
  case 0x63A2:
    if (g.v1568 !== 53) { pc = 0x63D0; continue; }
    g.v15fe = (await LOADBMP(g.Pfad$ + "\\Bild\\ernst53.bmp"));
  case 0x63CE:
    pc = 0x642A; continue;
  case 0x63D0:
    if (g.v1568 !== 54) { pc = 0x63FE; continue; }
    g.v15fe = (await LOADBMP(g.Pfad$ + "\\Bild\\ernst54.bmp"));
  case 0x63FC:
    pc = 0x6458; continue;
  case 0x63FE:
    if (g.v1568 !== 55) { pc = 0x642C; continue; }
    g.v15fe = (await LOADBMP(g.Pfad$ + "\\Bild\\ernst55.bmp"));
  case 0x642A:
    pc = 0x6486; continue;
  case 0x642C:
    if (g.v1568 !== 56) { pc = 0x645A; continue; }
    g.v15fe = (await LOADBMP(g.Pfad$ + "\\Bild\\ernst56.bmp"));
  case 0x6458:
    pc = 0x64B4; continue;
  case 0x645A:
    if (g.v1568 !== 57) { pc = 0x6488; continue; }
    g.v15fe = (await LOADBMP(g.Pfad$ + "\\Bild\\ernst57.bmp"));
  case 0x6486:
    pc = 0x64E2; continue;
  case 0x6488:
    if (g.v1568 !== 58) { pc = 0x64B6; continue; }
    g.v15fe = (await LOADBMP(g.Pfad$ + "\\Bild\\ernst58.bmp"));
  case 0x64B4:
    pc = 0x6510; continue;
  case 0x64B6:
    if (g.v1568 !== 59) { pc = 0x64E4; continue; }
    g.v15fe = (await LOADBMP(g.Pfad$ + "\\Bild\\ernst59.bmp"));
  case 0x64E2:
    pc = 0x6510; continue;
  case 0x64E4:
    if (g.v1568 !== 60) { pc = 0x6510; continue; }
    g.v15fe = (await LOADBMP(g.Pfad$ + "\\Bild\\ernst60.bmp"));
  case 0x6510:
    g.v1568 = 0;
    g.v1558 = 0;
    g.v155a = 0;
    return;
  default: throw new Error("Sprungziel " + pc);
  }
}
async function P6_6520() {
  let pc = 0;
  for (;;) switch (pc) {
  case 0:
    if (g.v1558 === 1) { pc = 0x652D; continue; }
    pc = 0x7026; continue;
  case 0x652D:
    if (g.v155a === 0) { pc = 0x6537; continue; }
    pc = 0x7026; continue;
  case 0x6537:
    g.v1568 = TRUNC(RANDOM(60, 419161)) + 1;
    if (g.v1568 !== 1) { pc = 0x658E; continue; }
    g.v15fc = (await LOADBMP(g.Pfad$ + "\\Bild2\\normal1.bmp"));
    pc = 0x65E8; continue;
  case 0x658E:
    if (g.v1568 !== 2) { pc = 0x65BC; continue; }
    g.v15fc = (await LOADBMP(g.Pfad$ + "\\Bild2\\normal2.bmp"));
    pc = 0x6616; continue;
  case 0x65BC:
    if (g.v1568 !== 3) { pc = 0x65EA; continue; }
    g.v15fc = (await LOADBMP(g.Pfad$ + "\\Bild2\\normal3.bmp"));
  case 0x65E8:
    pc = 0x6644; continue;
  case 0x65EA:
    if (g.v1568 !== 4) { pc = 0x6618; continue; }
    g.v15fc = (await LOADBMP(g.Pfad$ + "\\Bild2\\normal4.bmp"));
  case 0x6616:
    pc = 0x6672; continue;
  case 0x6618:
    if (g.v1568 !== 5) { pc = 0x6646; continue; }
    g.v15fc = (await LOADBMP(g.Pfad$ + "\\Bild2\\normal5.bmp"));
  case 0x6644:
    pc = 0x66A0; continue;
  case 0x6646:
    if (g.v1568 !== 6) { pc = 0x6674; continue; }
    g.v15fc = (await LOADBMP(g.Pfad$ + "\\Bild2\\normal6.bmp"));
  case 0x6672:
    pc = 0x66CE; continue;
  case 0x6674:
    if (g.v1568 !== 7) { pc = 0x66A2; continue; }
    g.v15fc = (await LOADBMP(g.Pfad$ + "\\Bild2\\normal7.bmp"));
  case 0x66A0:
    pc = 0x66FC; continue;
  case 0x66A2:
    if (g.v1568 !== 8) { pc = 0x66D0; continue; }
    g.v15fc = (await LOADBMP(g.Pfad$ + "\\Bild2\\normal8.bmp"));
  case 0x66CE:
    pc = 0x672A; continue;
  case 0x66D0:
    if (g.v1568 !== 9) { pc = 0x66FE; continue; }
    g.v15fc = (await LOADBMP(g.Pfad$ + "\\Bild2\\normal9.bmp"));
  case 0x66FC:
    pc = 0x6758; continue;
  case 0x66FE:
    if (g.v1568 !== 10) { pc = 0x672C; continue; }
    g.v15fc = (await LOADBMP(g.Pfad$ + "\\Bild2\\normal10.bmp"));
  case 0x672A:
    pc = 0x6786; continue;
  case 0x672C:
    if (g.v1568 !== 11) { pc = 0x675A; continue; }
    g.v15fc = (await LOADBMP(g.Pfad$ + "\\Bild2\\normal11.bmp"));
  case 0x6758:
    pc = 0x67B4; continue;
  case 0x675A:
    if (g.v1568 !== 12) { pc = 0x6788; continue; }
    g.v15fc = (await LOADBMP(g.Pfad$ + "\\Bild2\\normal12.bmp"));
  case 0x6786:
    pc = 0x67E2; continue;
  case 0x6788:
    if (g.v1568 !== 13) { pc = 0x67B6; continue; }
    g.v15fc = (await LOADBMP(g.Pfad$ + "\\Bild2\\normal13.bmp"));
  case 0x67B4:
    pc = 0x6810; continue;
  case 0x67B6:
    if (g.v1568 !== 14) { pc = 0x67E4; continue; }
    g.v15fc = (await LOADBMP(g.Pfad$ + "\\Bild2\\normal14.bmp"));
  case 0x67E2:
    pc = 0x683E; continue;
  case 0x67E4:
    if (g.v1568 !== 15) { pc = 0x6812; continue; }
    g.v15fc = (await LOADBMP(g.Pfad$ + "\\Bild2\\normal15.bmp"));
  case 0x6810:
    pc = 0x686C; continue;
  case 0x6812:
    if (g.v1568 !== 16) { pc = 0x6840; continue; }
    g.v15fc = (await LOADBMP(g.Pfad$ + "\\Bild2\\normal16.bmp"));
  case 0x683E:
    pc = 0x689A; continue;
  case 0x6840:
    if (g.v1568 !== 17) { pc = 0x686E; continue; }
    g.v15fc = (await LOADBMP(g.Pfad$ + "\\Bild2\\normal17.bmp"));
  case 0x686C:
    pc = 0x68C8; continue;
  case 0x686E:
    if (g.v1568 !== 18) { pc = 0x689C; continue; }
    g.v15fc = (await LOADBMP(g.Pfad$ + "\\Bild2\\normal18.bmp"));
  case 0x689A:
    pc = 0x68F6; continue;
  case 0x689C:
    if (g.v1568 !== 19) { pc = 0x68CA; continue; }
    g.v15fc = (await LOADBMP(g.Pfad$ + "\\Bild2\\normal19.bmp"));
  case 0x68C8:
    pc = 0x6924; continue;
  case 0x68CA:
    if (g.v1568 !== 20) { pc = 0x68F8; continue; }
    g.v15fc = (await LOADBMP(g.Pfad$ + "\\Bild2\\normal20.bmp"));
  case 0x68F6:
    pc = 0x6952; continue;
  case 0x68F8:
    if (g.v1568 !== 21) { pc = 0x6926; continue; }
    g.v15fc = (await LOADBMP(g.Pfad$ + "\\Bild2\\normal21.bmp"));
  case 0x6924:
    pc = 0x6980; continue;
  case 0x6926:
    if (g.v1568 !== 22) { pc = 0x6954; continue; }
    g.v15fc = (await LOADBMP(g.Pfad$ + "\\Bild2\\normal22.bmp"));
  case 0x6952:
    pc = 0x69AE; continue;
  case 0x6954:
    if (g.v1568 !== 23) { pc = 0x6982; continue; }
    g.v15fc = (await LOADBMP(g.Pfad$ + "\\Bild2\\normal23.bmp"));
  case 0x6980:
    pc = 0x69DC; continue;
  case 0x6982:
    if (g.v1568 !== 24) { pc = 0x69B0; continue; }
    g.v15fc = (await LOADBMP(g.Pfad$ + "\\Bild2\\normal24.bmp"));
  case 0x69AE:
    pc = 0x6A0A; continue;
  case 0x69B0:
    if (g.v1568 !== 25) { pc = 0x69DE; continue; }
    g.v15fc = (await LOADBMP(g.Pfad$ + "\\Bild2\\normal25.bmp"));
  case 0x69DC:
    pc = 0x6A38; continue;
  case 0x69DE:
    if (g.v1568 !== 26) { pc = 0x6A0C; continue; }
    g.v15fc = (await LOADBMP(g.Pfad$ + "\\Bild2\\normal26.bmp"));
  case 0x6A0A:
    pc = 0x6A66; continue;
  case 0x6A0C:
    if (g.v1568 !== 27) { pc = 0x6A3A; continue; }
    g.v15fc = (await LOADBMP(g.Pfad$ + "\\Bild2\\normal27.bmp"));
  case 0x6A38:
    pc = 0x6A94; continue;
  case 0x6A3A:
    if (g.v1568 !== 28) { pc = 0x6A68; continue; }
    g.v15fc = (await LOADBMP(g.Pfad$ + "\\Bild2\\normal28.bmp"));
  case 0x6A66:
    pc = 0x6AC2; continue;
  case 0x6A68:
    if (g.v1568 !== 29) { pc = 0x6A96; continue; }
    g.v15fc = (await LOADBMP(g.Pfad$ + "\\Bild2\\normal29.bmp"));
  case 0x6A94:
    pc = 0x6AF0; continue;
  case 0x6A96:
    if (g.v1568 !== 30) { pc = 0x6AC4; continue; }
    g.v15fc = (await LOADBMP(g.Pfad$ + "\\Bild2\\normal30.bmp"));
  case 0x6AC2:
    pc = 0x6B1E; continue;
  case 0x6AC4:
    if (g.v1568 !== 31) { pc = 0x6AF2; continue; }
    g.v15fc = (await LOADBMP(g.Pfad$ + "\\Bild2\\normal31.bmp"));
  case 0x6AF0:
    pc = 0x6B4C; continue;
  case 0x6AF2:
    if (g.v1568 !== 32) { pc = 0x6B20; continue; }
    g.v15fc = (await LOADBMP(g.Pfad$ + "\\Bild2\\normal32.bmp"));
  case 0x6B1E:
    pc = 0x6B7A; continue;
  case 0x6B20:
    if (g.v1568 !== 33) { pc = 0x6B4E; continue; }
    g.v15fc = (await LOADBMP(g.Pfad$ + "\\Bild2\\normal33.bmp"));
  case 0x6B4C:
    pc = 0x6BA8; continue;
  case 0x6B4E:
    if (g.v1568 !== 34) { pc = 0x6B7C; continue; }
    g.v15fc = (await LOADBMP(g.Pfad$ + "\\Bild2\\normal34.bmp"));
  case 0x6B7A:
    pc = 0x6BD6; continue;
  case 0x6B7C:
    if (g.v1568 !== 35) { pc = 0x6BAA; continue; }
    g.v15fc = (await LOADBMP(g.Pfad$ + "\\Bild2\\normal35.bmp"));
  case 0x6BA8:
    pc = 0x6C04; continue;
  case 0x6BAA:
    if (g.v1568 !== 36) { pc = 0x6BD8; continue; }
    g.v15fc = (await LOADBMP(g.Pfad$ + "\\Bild2\\normal36.bmp"));
  case 0x6BD6:
    pc = 0x6C32; continue;
  case 0x6BD8:
    if (g.v1568 !== 37) { pc = 0x6C06; continue; }
    g.v15fc = (await LOADBMP(g.Pfad$ + "\\Bild2\\normal37.bmp"));
  case 0x6C04:
    pc = 0x6C60; continue;
  case 0x6C06:
    if (g.v1568 !== 38) { pc = 0x6C34; continue; }
    g.v15fc = (await LOADBMP(g.Pfad$ + "\\Bild2\\normal38.bmp"));
  case 0x6C32:
    pc = 0x6C8E; continue;
  case 0x6C34:
    if (g.v1568 !== 39) { pc = 0x6C62; continue; }
    g.v15fc = (await LOADBMP(g.Pfad$ + "\\Bild2\\normal39.bmp"));
  case 0x6C60:
    pc = 0x6CBC; continue;
  case 0x6C62:
    if (g.v1568 !== 40) { pc = 0x6C90; continue; }
    g.v15fc = (await LOADBMP(g.Pfad$ + "\\Bild2\\normal40.bmp"));
  case 0x6C8E:
    pc = 0x6CEA; continue;
  case 0x6C90:
    if (g.v1568 !== 41) { pc = 0x6CBE; continue; }
    g.v15fc = (await LOADBMP(g.Pfad$ + "\\Bild2\\normal41.bmp"));
  case 0x6CBC:
    pc = 0x6D18; continue;
  case 0x6CBE:
    if (g.v1568 !== 42) { pc = 0x6CEC; continue; }
    g.v15fc = (await LOADBMP(g.Pfad$ + "\\Bild2\\normal42.bmp"));
  case 0x6CEA:
    pc = 0x6D46; continue;
  case 0x6CEC:
    if (g.v1568 !== 43) { pc = 0x6D1A; continue; }
    g.v15fc = (await LOADBMP(g.Pfad$ + "\\Bild2\\normal43.bmp"));
  case 0x6D18:
    pc = 0x6D74; continue;
  case 0x6D1A:
    if (g.v1568 !== 44) { pc = 0x6D48; continue; }
    g.v15fc = (await LOADBMP(g.Pfad$ + "\\Bild2\\normal44.bmp"));
  case 0x6D46:
    pc = 0x6DA2; continue;
  case 0x6D48:
    if (g.v1568 !== 45) { pc = 0x6D76; continue; }
    g.v15fc = (await LOADBMP(g.Pfad$ + "\\Bild2\\normal45.bmp"));
  case 0x6D74:
    pc = 0x6DD0; continue;
  case 0x6D76:
    if (g.v1568 !== 46) { pc = 0x6DA4; continue; }
    g.v15fc = (await LOADBMP(g.Pfad$ + "\\Bild2\\normal46.bmp"));
  case 0x6DA2:
    pc = 0x6DFE; continue;
  case 0x6DA4:
    if (g.v1568 !== 47) { pc = 0x6DD2; continue; }
    g.v15fc = (await LOADBMP(g.Pfad$ + "\\Bild2\\normal47.bmp"));
  case 0x6DD0:
    pc = 0x6E2C; continue;
  case 0x6DD2:
    if (g.v1568 !== 48) { pc = 0x6E00; continue; }
    g.v15fc = (await LOADBMP(g.Pfad$ + "\\Bild2\\normal48.bmp"));
  case 0x6DFE:
    pc = 0x6E5A; continue;
  case 0x6E00:
    if (g.v1568 !== 49) { pc = 0x6E2E; continue; }
    g.v15fc = (await LOADBMP(g.Pfad$ + "\\Bild2\\normal49.bmp"));
  case 0x6E2C:
    pc = 0x6E88; continue;
  case 0x6E2E:
    if (g.v1568 !== 50) { pc = 0x6E5C; continue; }
    g.v15fc = (await LOADBMP(g.Pfad$ + "\\Bild2\\normal50.bmp"));
  case 0x6E5A:
    pc = 0x6EB6; continue;
  case 0x6E5C:
    if (g.v1568 !== 51) { pc = 0x6E8A; continue; }
    g.v15fc = (await LOADBMP(g.Pfad$ + "\\Bild2\\normal51.bmp"));
  case 0x6E88:
    pc = 0x6EE4; continue;
  case 0x6E8A:
    if (g.v1568 !== 52) { pc = 0x6EB8; continue; }
    g.v15fc = (await LOADBMP(g.Pfad$ + "\\Bild2\\normal52.bmp"));
  case 0x6EB6:
    pc = 0x6F12; continue;
  case 0x6EB8:
    if (g.v1568 !== 53) { pc = 0x6EE6; continue; }
    g.v15fc = (await LOADBMP(g.Pfad$ + "\\Bild2\\normal53.bmp"));
  case 0x6EE4:
    pc = 0x6F40; continue;
  case 0x6EE6:
    if (g.v1568 !== 54) { pc = 0x6F14; continue; }
    g.v15fc = (await LOADBMP(g.Pfad$ + "\\Bild2\\normal54.bmp"));
  case 0x6F12:
    pc = 0x6F6E; continue;
  case 0x6F14:
    if (g.v1568 !== 55) { pc = 0x6F42; continue; }
    g.v15fc = (await LOADBMP(g.Pfad$ + "\\Bild2\\normal55.bmp"));
  case 0x6F40:
    pc = 0x6F9C; continue;
  case 0x6F42:
    if (g.v1568 !== 56) { pc = 0x6F70; continue; }
    g.v15fc = (await LOADBMP(g.Pfad$ + "\\Bild2\\normal56.bmp"));
  case 0x6F6E:
    pc = 0x6FCA; continue;
  case 0x6F70:
    if (g.v1568 !== 57) { pc = 0x6F9E; continue; }
    g.v15fc = (await LOADBMP(g.Pfad$ + "\\Bild2\\normal57.bmp"));
  case 0x6F9C:
    pc = 0x6FF8; continue;
  case 0x6F9E:
    if (g.v1568 !== 58) { pc = 0x6FCC; continue; }
    g.v15fc = (await LOADBMP(g.Pfad$ + "\\Bild2\\normal58.bmp"));
  case 0x6FCA:
    pc = 0x7026; continue;
  case 0x6FCC:
    if (g.v1568 !== 59) { pc = 0x6FFA; continue; }
    g.v15fc = (await LOADBMP(g.Pfad$ + "\\Bild2\\normal59.bmp"));
  case 0x6FF8:
    pc = 0x7026; continue;
  case 0x6FFA:
    if (g.v1568 !== 60) { pc = 0x7026; continue; }
    g.v15fc = (await LOADBMP(g.Pfad$ + "\\Bild2\\normal60.bmp"));
  case 0x7026:
    g.v1568 = 0;
    g.v1558 = 0;
    g.v155a = 0;
    return;
  default: throw new Error("Sprungziel " + pc);
  }
}
async function P6_7036() {
  let pc = 0;
  for (;;) switch (pc) {
  case 0:
    if (g.v1558 === 1) { pc = 0x7043; continue; }
    pc = 0x7B3C; continue;
  case 0x7043:
    if (g.v155a === 0) { pc = 0x704D; continue; }
    pc = 0x7B3C; continue;
  case 0x704D:
    g.v1568 = TRUNC(RANDOM(60, 421999)) + 1;
    if (g.v1568 !== 1) { pc = 0x70A4; continue; }
    g.v1604 = (await LOADBMP(g.Pfad$ + "\\Bild2\\lachen1.bmp"));
    pc = 0x70FE; continue;
  case 0x70A4:
    if (g.v1568 !== 2) { pc = 0x70D2; continue; }
    g.v1604 = (await LOADBMP(g.Pfad$ + "\\Bild2\\lachen2.bmp"));
    pc = 0x712C; continue;
  case 0x70D2:
    if (g.v1568 !== 3) { pc = 0x7100; continue; }
    g.v1604 = (await LOADBMP(g.Pfad$ + "\\Bild2\\lachen3.bmp"));
  case 0x70FE:
    pc = 0x715A; continue;
  case 0x7100:
    if (g.v1568 !== 4) { pc = 0x712E; continue; }
    g.v1604 = (await LOADBMP(g.Pfad$ + "\\Bild2\\lachen4.bmp"));
  case 0x712C:
    pc = 0x7188; continue;
  case 0x712E:
    if (g.v1568 !== 5) { pc = 0x715C; continue; }
    g.v1604 = (await LOADBMP(g.Pfad$ + "\\Bild2\\lachen5.bmp"));
  case 0x715A:
    pc = 0x71B6; continue;
  case 0x715C:
    if (g.v1568 !== 6) { pc = 0x718A; continue; }
    g.v1604 = (await LOADBMP(g.Pfad$ + "\\Bild2\\lachen6.bmp"));
  case 0x7188:
    pc = 0x71E4; continue;
  case 0x718A:
    if (g.v1568 !== 7) { pc = 0x71B8; continue; }
    g.v1604 = (await LOADBMP(g.Pfad$ + "\\Bild2\\lachen7.bmp"));
  case 0x71B6:
    pc = 0x7212; continue;
  case 0x71B8:
    if (g.v1568 !== 8) { pc = 0x71E6; continue; }
    g.v1604 = (await LOADBMP(g.Pfad$ + "\\Bild2\\lachen8.bmp"));
  case 0x71E4:
    pc = 0x7240; continue;
  case 0x71E6:
    if (g.v1568 !== 9) { pc = 0x7214; continue; }
    g.v1604 = (await LOADBMP(g.Pfad$ + "\\Bild2\\lachen9.bmp"));
  case 0x7212:
    pc = 0x726E; continue;
  case 0x7214:
    if (g.v1568 !== 10) { pc = 0x7242; continue; }
    g.v1604 = (await LOADBMP(g.Pfad$ + "\\Bild2\\lachen10.bmp"));
  case 0x7240:
    pc = 0x729C; continue;
  case 0x7242:
    if (g.v1568 !== 11) { pc = 0x7270; continue; }
    g.v1604 = (await LOADBMP(g.Pfad$ + "\\Bild2\\lachen11.bmp"));
  case 0x726E:
    pc = 0x72CA; continue;
  case 0x7270:
    if (g.v1568 !== 12) { pc = 0x729E; continue; }
    g.v1604 = (await LOADBMP(g.Pfad$ + "\\Bild2\\lachen12.bmp"));
  case 0x729C:
    pc = 0x72F8; continue;
  case 0x729E:
    if (g.v1568 !== 13) { pc = 0x72CC; continue; }
    g.v1604 = (await LOADBMP(g.Pfad$ + "\\Bild2\\lachen13.bmp"));
  case 0x72CA:
    pc = 0x7326; continue;
  case 0x72CC:
    if (g.v1568 !== 14) { pc = 0x72FA; continue; }
    g.v1604 = (await LOADBMP(g.Pfad$ + "\\Bild2\\lachen14.bmp"));
  case 0x72F8:
    pc = 0x7354; continue;
  case 0x72FA:
    if (g.v1568 !== 15) { pc = 0x7328; continue; }
    g.v1604 = (await LOADBMP(g.Pfad$ + "\\Bild2\\lachen15.bmp"));
  case 0x7326:
    pc = 0x7382; continue;
  case 0x7328:
    if (g.v1568 !== 16) { pc = 0x7356; continue; }
    g.v1604 = (await LOADBMP(g.Pfad$ + "\\Bild2\\lachen16.bmp"));
  case 0x7354:
    pc = 0x73B0; continue;
  case 0x7356:
    if (g.v1568 !== 17) { pc = 0x7384; continue; }
    g.v1604 = (await LOADBMP(g.Pfad$ + "\\Bild2\\lachen17.bmp"));
  case 0x7382:
    pc = 0x73DE; continue;
  case 0x7384:
    if (g.v1568 !== 18) { pc = 0x73B2; continue; }
    g.v1604 = (await LOADBMP(g.Pfad$ + "\\Bild2\\lachen18.bmp"));
  case 0x73B0:
    pc = 0x740C; continue;
  case 0x73B2:
    if (g.v1568 !== 19) { pc = 0x73E0; continue; }
    g.v1604 = (await LOADBMP(g.Pfad$ + "\\Bild2\\lachen19.bmp"));
  case 0x73DE:
    pc = 0x743A; continue;
  case 0x73E0:
    if (g.v1568 !== 20) { pc = 0x740E; continue; }
    g.v1604 = (await LOADBMP(g.Pfad$ + "\\Bild2\\lachen20.bmp"));
  case 0x740C:
    pc = 0x7468; continue;
  case 0x740E:
    if (g.v1568 !== 21) { pc = 0x743C; continue; }
    g.v1604 = (await LOADBMP(g.Pfad$ + "\\Bild2\\lachen21.bmp"));
  case 0x743A:
    pc = 0x7496; continue;
  case 0x743C:
    if (g.v1568 !== 22) { pc = 0x746A; continue; }
    g.v1604 = (await LOADBMP(g.Pfad$ + "\\Bild2\\lachen22.bmp"));
  case 0x7468:
    pc = 0x74C4; continue;
  case 0x746A:
    if (g.v1568 !== 23) { pc = 0x7498; continue; }
    g.v1604 = (await LOADBMP(g.Pfad$ + "\\Bild2\\lachen23.bmp"));
  case 0x7496:
    pc = 0x74F2; continue;
  case 0x7498:
    if (g.v1568 !== 24) { pc = 0x74C6; continue; }
    g.v1604 = (await LOADBMP(g.Pfad$ + "\\Bild2\\lachen24.bmp"));
  case 0x74C4:
    pc = 0x7520; continue;
  case 0x74C6:
    if (g.v1568 !== 25) { pc = 0x74F4; continue; }
    g.v1604 = (await LOADBMP(g.Pfad$ + "\\Bild2\\lachen25.bmp"));
  case 0x74F2:
    pc = 0x754E; continue;
  case 0x74F4:
    if (g.v1568 !== 26) { pc = 0x7522; continue; }
    g.v1604 = (await LOADBMP(g.Pfad$ + "\\Bild2\\lachen26.bmp"));
  case 0x7520:
    pc = 0x757C; continue;
  case 0x7522:
    if (g.v1568 !== 27) { pc = 0x7550; continue; }
    g.v1604 = (await LOADBMP(g.Pfad$ + "\\Bild2\\lachen27.bmp"));
  case 0x754E:
    pc = 0x75AA; continue;
  case 0x7550:
    if (g.v1568 !== 28) { pc = 0x757E; continue; }
    g.v1604 = (await LOADBMP(g.Pfad$ + "\\Bild2\\lachen28.bmp"));
  case 0x757C:
    pc = 0x75D8; continue;
  case 0x757E:
    if (g.v1568 !== 29) { pc = 0x75AC; continue; }
    g.v1604 = (await LOADBMP(g.Pfad$ + "\\Bild2\\lachen29.bmp"));
  case 0x75AA:
    pc = 0x7606; continue;
  case 0x75AC:
    if (g.v1568 !== 30) { pc = 0x75DA; continue; }
    g.v1604 = (await LOADBMP(g.Pfad$ + "\\Bild2\\lachen30.bmp"));
  case 0x75D8:
    pc = 0x7634; continue;
  case 0x75DA:
    if (g.v1568 !== 31) { pc = 0x7608; continue; }
    g.v1604 = (await LOADBMP(g.Pfad$ + "\\Bild2\\lachen31.bmp"));
  case 0x7606:
    pc = 0x7662; continue;
  case 0x7608:
    if (g.v1568 !== 32) { pc = 0x7636; continue; }
    g.v1604 = (await LOADBMP(g.Pfad$ + "\\Bild2\\lachen32.bmp"));
  case 0x7634:
    pc = 0x7690; continue;
  case 0x7636:
    if (g.v1568 !== 33) { pc = 0x7664; continue; }
    g.v1604 = (await LOADBMP(g.Pfad$ + "\\Bild2\\lachen33.bmp"));
  case 0x7662:
    pc = 0x76BE; continue;
  case 0x7664:
    if (g.v1568 !== 34) { pc = 0x7692; continue; }
    g.v1604 = (await LOADBMP(g.Pfad$ + "\\Bild2\\lachen34.bmp"));
  case 0x7690:
    pc = 0x76EC; continue;
  case 0x7692:
    if (g.v1568 !== 35) { pc = 0x76C0; continue; }
    g.v1604 = (await LOADBMP(g.Pfad$ + "\\Bild2\\lachen35.bmp"));
  case 0x76BE:
    pc = 0x771A; continue;
  case 0x76C0:
    if (g.v1568 !== 36) { pc = 0x76EE; continue; }
    g.v1604 = (await LOADBMP(g.Pfad$ + "\\Bild2\\lachen36.bmp"));
  case 0x76EC:
    pc = 0x7748; continue;
  case 0x76EE:
    if (g.v1568 !== 37) { pc = 0x771C; continue; }
    g.v1604 = (await LOADBMP(g.Pfad$ + "\\Bild2\\lachen37.bmp"));
  case 0x771A:
    pc = 0x7776; continue;
  case 0x771C:
    if (g.v1568 !== 38) { pc = 0x774A; continue; }
    g.v1604 = (await LOADBMP(g.Pfad$ + "\\Bild2\\lachen38.bmp"));
  case 0x7748:
    pc = 0x77A4; continue;
  case 0x774A:
    if (g.v1568 !== 39) { pc = 0x7778; continue; }
    g.v1604 = (await LOADBMP(g.Pfad$ + "\\Bild2\\lachen39.bmp"));
  case 0x7776:
    pc = 0x77D2; continue;
  case 0x7778:
    if (g.v1568 !== 40) { pc = 0x77A6; continue; }
    g.v1604 = (await LOADBMP(g.Pfad$ + "\\Bild2\\lachen40.bmp"));
  case 0x77A4:
    pc = 0x7800; continue;
  case 0x77A6:
    if (g.v1568 !== 41) { pc = 0x77D4; continue; }
    g.v1604 = (await LOADBMP(g.Pfad$ + "\\Bild2\\lachen41.bmp"));
  case 0x77D2:
    pc = 0x782E; continue;
  case 0x77D4:
    if (g.v1568 !== 42) { pc = 0x7802; continue; }
    g.v1604 = (await LOADBMP(g.Pfad$ + "\\Bild2\\lachen42.bmp"));
  case 0x7800:
    pc = 0x785C; continue;
  case 0x7802:
    if (g.v1568 !== 43) { pc = 0x7830; continue; }
    g.v1604 = (await LOADBMP(g.Pfad$ + "\\Bild2\\lachen43.bmp"));
  case 0x782E:
    pc = 0x788A; continue;
  case 0x7830:
    if (g.v1568 !== 42) { pc = 0x785E; continue; }
    g.v1604 = (await LOADBMP(g.Pfad$ + "\\Bild2\\lachen44.bmp"));
  case 0x785C:
    pc = 0x78B8; continue;
  case 0x785E:
    if (g.v1568 !== 45) { pc = 0x788C; continue; }
    g.v1604 = (await LOADBMP(g.Pfad$ + "\\Bild2\\lachen45.bmp"));
  case 0x788A:
    pc = 0x78E6; continue;
  case 0x788C:
    if (g.v1568 !== 46) { pc = 0x78BA; continue; }
    g.v1604 = (await LOADBMP(g.Pfad$ + "\\Bild2\\lachen46.bmp"));
  case 0x78B8:
    pc = 0x7914; continue;
  case 0x78BA:
    if (g.v1568 !== 47) { pc = 0x78E8; continue; }
    g.v1604 = (await LOADBMP(g.Pfad$ + "\\Bild2\\lachen47.bmp"));
  case 0x78E6:
    pc = 0x7942; continue;
  case 0x78E8:
    if (g.v1568 !== 48) { pc = 0x7916; continue; }
    g.v1604 = (await LOADBMP(g.Pfad$ + "\\Bild2\\lachen48.bmp"));
  case 0x7914:
    pc = 0x7970; continue;
  case 0x7916:
    if (g.v1568 !== 49) { pc = 0x7944; continue; }
    g.v1604 = (await LOADBMP(g.Pfad$ + "\\Bild2\\lachen49.bmp"));
  case 0x7942:
    pc = 0x799E; continue;
  case 0x7944:
    if (g.v1568 !== 50) { pc = 0x7972; continue; }
    g.v1604 = (await LOADBMP(g.Pfad$ + "\\Bild2\\lachen50.bmp"));
  case 0x7970:
    pc = 0x79CC; continue;
  case 0x7972:
    if (g.v1568 !== 51) { pc = 0x79A0; continue; }
    g.v1604 = (await LOADBMP(g.Pfad$ + "\\Bild2\\lachen51.bmp"));
  case 0x799E:
    pc = 0x79FA; continue;
  case 0x79A0:
    if (g.v1568 !== 52) { pc = 0x79CE; continue; }
    g.v1604 = (await LOADBMP(g.Pfad$ + "\\Bild2\\lachen52.bmp"));
  case 0x79CC:
    pc = 0x7A28; continue;
  case 0x79CE:
    if (g.v1568 !== 53) { pc = 0x79FC; continue; }
    g.v1604 = (await LOADBMP(g.Pfad$ + "\\Bild2\\lachen53.bmp"));
  case 0x79FA:
    pc = 0x7A56; continue;
  case 0x79FC:
    if (g.v1568 !== 54) { pc = 0x7A2A; continue; }
    g.v1604 = (await LOADBMP(g.Pfad$ + "\\Bild2\\lachen54.bmp"));
  case 0x7A28:
    pc = 0x7A84; continue;
  case 0x7A2A:
    if (g.v1568 !== 55) { pc = 0x7A58; continue; }
    g.v1604 = (await LOADBMP(g.Pfad$ + "\\Bild2\\lachen55.bmp"));
  case 0x7A56:
    pc = 0x7AB2; continue;
  case 0x7A58:
    if (g.v1568 !== 56) { pc = 0x7A86; continue; }
    g.v1604 = (await LOADBMP(g.Pfad$ + "\\Bild2\\lachen56.bmp"));
  case 0x7A84:
    pc = 0x7AE0; continue;
  case 0x7A86:
    if (g.v1568 !== 57) { pc = 0x7AB4; continue; }
    g.v1604 = (await LOADBMP(g.Pfad$ + "\\Bild2\\lachen57.bmp"));
  case 0x7AB2:
    pc = 0x7B0E; continue;
  case 0x7AB4:
    if (g.v1568 !== 58) { pc = 0x7AE2; continue; }
    g.v1604 = (await LOADBMP(g.Pfad$ + "\\Bild2\\lachen58.bmp"));
  case 0x7AE0:
    pc = 0x7B3C; continue;
  case 0x7AE2:
    if (g.v1568 !== 59) { pc = 0x7B10; continue; }
    g.v1604 = (await LOADBMP(g.Pfad$ + "\\Bild2\\lachen59.bmp"));
  case 0x7B0E:
    pc = 0x7B3C; continue;
  case 0x7B10:
    if (g.v1568 !== 60) { pc = 0x7B3C; continue; }
    g.v1604 = (await LOADBMP(g.Pfad$ + "\\Bild2\\lachen60.bmp"));
  case 0x7B3C:
    g.v1568 = 0;
    g.v1558 = 0;
    g.v155a = 0;
    return;
  default: throw new Error("Sprungziel " + pc);
  }
}
async function P7_0000() {
  let pc = 0;
  for (;;) switch (pc) {
  case 0:
    if (g.v1558 === 1) { pc = 0x000D; continue; }
    pc = 0x0B06; continue;
  case 0x000D:
    if (g.v155a === 0) { pc = 0x0017; continue; }
    pc = 0x0B06; continue;
  case 0x0017:
    g.v1568 = TRUNC(RANDOM(60, 458809)) + 1;
    if (g.v1568 !== 1) { pc = 0x006E; continue; }
    g.v1602 = (await LOADBMP(g.Pfad$ + "\\Bild2\\ernst1.bmp"));
    pc = 0x00C8; continue;
  case 0x006E:
    if (g.v1568 !== 2) { pc = 0x009C; continue; }
    g.v1602 = (await LOADBMP(g.Pfad$ + "\\Bild2\\ernst2.bmp"));
    pc = 0x00F6; continue;
  case 0x009C:
    if (g.v1568 !== 3) { pc = 0x00CA; continue; }
    g.v1602 = (await LOADBMP(g.Pfad$ + "\\Bild2\\ernst3.bmp"));
  case 0x00C8:
    pc = 0x0124; continue;
  case 0x00CA:
    if (g.v1568 !== 4) { pc = 0x00F8; continue; }
    g.v1602 = (await LOADBMP(g.Pfad$ + "\\Bild2\\ernst4.bmp"));
  case 0x00F6:
    pc = 0x0152; continue;
  case 0x00F8:
    if (g.v1568 !== 5) { pc = 0x0126; continue; }
    g.v1602 = (await LOADBMP(g.Pfad$ + "\\Bild2\\ernst5.bmp"));
  case 0x0124:
    pc = 0x0180; continue;
  case 0x0126:
    if (g.v1568 !== 6) { pc = 0x0154; continue; }
    g.v1602 = (await LOADBMP(g.Pfad$ + "\\Bild2\\ernst6.bmp"));
  case 0x0152:
    pc = 0x01AE; continue;
  case 0x0154:
    if (g.v1568 !== 7) { pc = 0x0182; continue; }
    g.v1602 = (await LOADBMP(g.Pfad$ + "\\Bild2\\ernst7.bmp"));
  case 0x0180:
    pc = 0x01DC; continue;
  case 0x0182:
    if (g.v1568 !== 8) { pc = 0x01B0; continue; }
    g.v1602 = (await LOADBMP(g.Pfad$ + "\\Bild2\\ernst8.bmp"));
  case 0x01AE:
    pc = 0x020A; continue;
  case 0x01B0:
    if (g.v1568 !== 9) { pc = 0x01DE; continue; }
    g.v1602 = (await LOADBMP(g.Pfad$ + "\\Bild2\\ernst9.bmp"));
  case 0x01DC:
    pc = 0x0238; continue;
  case 0x01DE:
    if (g.v1568 !== 10) { pc = 0x020C; continue; }
    g.v1602 = (await LOADBMP(g.Pfad$ + "\\Bild2\\ernst10.bmp"));
  case 0x020A:
    pc = 0x0266; continue;
  case 0x020C:
    if (g.v1568 !== 11) { pc = 0x023A; continue; }
    g.v1602 = (await LOADBMP(g.Pfad$ + "\\Bild2\\ernst11.bmp"));
  case 0x0238:
    pc = 0x0294; continue;
  case 0x023A:
    if (g.v1568 !== 12) { pc = 0x0268; continue; }
    g.v1602 = (await LOADBMP(g.Pfad$ + "\\Bild2\\ernst12.bmp"));
  case 0x0266:
    pc = 0x02C2; continue;
  case 0x0268:
    if (g.v1568 !== 13) { pc = 0x0296; continue; }
    g.v1602 = (await LOADBMP(g.Pfad$ + "\\Bild2\\ernst13.bmp"));
  case 0x0294:
    pc = 0x02F0; continue;
  case 0x0296:
    if (g.v1568 !== 14) { pc = 0x02C4; continue; }
    g.v1602 = (await LOADBMP(g.Pfad$ + "\\Bild2\\ernst14.bmp"));
  case 0x02C2:
    pc = 0x031E; continue;
  case 0x02C4:
    if (g.v1568 !== 15) { pc = 0x02F2; continue; }
    g.v1602 = (await LOADBMP(g.Pfad$ + "\\Bild2\\ernst15.bmp"));
  case 0x02F0:
    pc = 0x034C; continue;
  case 0x02F2:
    if (g.v1568 !== 16) { pc = 0x0320; continue; }
    g.v1602 = (await LOADBMP(g.Pfad$ + "\\Bild2\\ernst16.bmp"));
  case 0x031E:
    pc = 0x037A; continue;
  case 0x0320:
    if (g.v1568 !== 17) { pc = 0x034E; continue; }
    g.v1602 = (await LOADBMP(g.Pfad$ + "\\Bild2\\ernst17.bmp"));
  case 0x034C:
    pc = 0x03A8; continue;
  case 0x034E:
    if (g.v1568 !== 18) { pc = 0x037C; continue; }
    g.v1602 = (await LOADBMP(g.Pfad$ + "\\Bild2\\ernst18.bmp"));
  case 0x037A:
    pc = 0x03D6; continue;
  case 0x037C:
    if (g.v1568 !== 19) { pc = 0x03AA; continue; }
    g.v1602 = (await LOADBMP(g.Pfad$ + "\\Bild2\\ernst19.bmp"));
  case 0x03A8:
    pc = 0x0404; continue;
  case 0x03AA:
    if (g.v1568 !== 20) { pc = 0x03D8; continue; }
    g.v1602 = (await LOADBMP(g.Pfad$ + "\\Bild2\\ernst20.bmp"));
  case 0x03D6:
    pc = 0x0432; continue;
  case 0x03D8:
    if (g.v1568 !== 21) { pc = 0x0406; continue; }
    g.v1602 = (await LOADBMP(g.Pfad$ + "\\Bild2\\ernst21.bmp"));
  case 0x0404:
    pc = 0x0460; continue;
  case 0x0406:
    if (g.v1568 !== 22) { pc = 0x0434; continue; }
    g.v1602 = (await LOADBMP(g.Pfad$ + "\\Bild2\\ernst22.bmp"));
  case 0x0432:
    pc = 0x048E; continue;
  case 0x0434:
    if (g.v1568 !== 23) { pc = 0x0462; continue; }
    g.v1602 = (await LOADBMP(g.Pfad$ + "\\Bild2\\ernst23.bmp"));
  case 0x0460:
    pc = 0x04BC; continue;
  case 0x0462:
    if (g.v1568 !== 24) { pc = 0x0490; continue; }
    g.v1602 = (await LOADBMP(g.Pfad$ + "\\Bild2\\ernst24.bmp"));
  case 0x048E:
    pc = 0x04EA; continue;
  case 0x0490:
    if (g.v1568 !== 25) { pc = 0x04BE; continue; }
    g.v1602 = (await LOADBMP(g.Pfad$ + "\\Bild2\\ernst25.bmp"));
  case 0x04BC:
    pc = 0x0518; continue;
  case 0x04BE:
    if (g.v1568 !== 26) { pc = 0x04EC; continue; }
    g.v1602 = (await LOADBMP(g.Pfad$ + "\\Bild2\\ernst26.bmp"));
  case 0x04EA:
    pc = 0x0546; continue;
  case 0x04EC:
    if (g.v1568 !== 27) { pc = 0x051A; continue; }
    g.v1602 = (await LOADBMP(g.Pfad$ + "\\Bild2\\ernst27.bmp"));
  case 0x0518:
    pc = 0x0574; continue;
  case 0x051A:
    if (g.v1568 !== 28) { pc = 0x0548; continue; }
    g.v1602 = (await LOADBMP(g.Pfad$ + "\\Bild2\\ernst28.bmp"));
  case 0x0546:
    pc = 0x05A2; continue;
  case 0x0548:
    if (g.v1568 !== 29) { pc = 0x0576; continue; }
    g.v1602 = (await LOADBMP(g.Pfad$ + "\\Bild2\\ernst29.bmp"));
  case 0x0574:
    pc = 0x05D0; continue;
  case 0x0576:
    if (g.v1568 !== 30) { pc = 0x05A4; continue; }
    g.v1602 = (await LOADBMP(g.Pfad$ + "\\Bild2\\ernst30.bmp"));
  case 0x05A2:
    pc = 0x05FE; continue;
  case 0x05A4:
    if (g.v1568 !== 31) { pc = 0x05D2; continue; }
    g.v1602 = (await LOADBMP(g.Pfad$ + "\\Bild2\\ernst31.bmp"));
  case 0x05D0:
    pc = 0x062C; continue;
  case 0x05D2:
    if (g.v1568 !== 32) { pc = 0x0600; continue; }
    g.v1602 = (await LOADBMP(g.Pfad$ + "\\Bild2\\ernst32.bmp"));
  case 0x05FE:
    pc = 0x065A; continue;
  case 0x0600:
    if (g.v1568 !== 33) { pc = 0x062E; continue; }
    g.v1602 = (await LOADBMP(g.Pfad$ + "\\Bild2\\ernst33.bmp"));
  case 0x062C:
    pc = 0x0688; continue;
  case 0x062E:
    if (g.v1568 !== 34) { pc = 0x065C; continue; }
    g.v1602 = (await LOADBMP(g.Pfad$ + "\\Bild2\\ernst34.bmp"));
  case 0x065A:
    pc = 0x06B6; continue;
  case 0x065C:
    if (g.v1568 !== 35) { pc = 0x068A; continue; }
    g.v1602 = (await LOADBMP(g.Pfad$ + "\\Bild2\\ernst35.bmp"));
  case 0x0688:
    pc = 0x06E4; continue;
  case 0x068A:
    if (g.v1568 !== 36) { pc = 0x06B8; continue; }
    g.v1602 = (await LOADBMP(g.Pfad$ + "\\Bild2\\ernst36.bmp"));
  case 0x06B6:
    pc = 0x0712; continue;
  case 0x06B8:
    if (g.v1568 !== 37) { pc = 0x06E6; continue; }
    g.v1602 = (await LOADBMP(g.Pfad$ + "\\Bild2\\ernst37.bmp"));
  case 0x06E4:
    pc = 0x0740; continue;
  case 0x06E6:
    if (g.v1568 !== 38) { pc = 0x0714; continue; }
    g.v1602 = (await LOADBMP(g.Pfad$ + "\\Bild2\\ernst38.bmp"));
  case 0x0712:
    pc = 0x076E; continue;
  case 0x0714:
    if (g.v1568 !== 39) { pc = 0x0742; continue; }
    g.v1602 = (await LOADBMP(g.Pfad$ + "\\Bild2\\ernst39.bmp"));
  case 0x0740:
    pc = 0x079C; continue;
  case 0x0742:
    if (g.v1568 !== 40) { pc = 0x0770; continue; }
    g.v1602 = (await LOADBMP(g.Pfad$ + "\\Bild2\\ernst40.bmp"));
  case 0x076E:
    pc = 0x07CA; continue;
  case 0x0770:
    if (g.v1568 !== 41) { pc = 0x079E; continue; }
    g.v1602 = (await LOADBMP(g.Pfad$ + "\\Bild2\\ernst41.bmp"));
  case 0x079C:
    pc = 0x07F8; continue;
  case 0x079E:
    if (g.v1568 !== 42) { pc = 0x07CC; continue; }
    g.v1602 = (await LOADBMP(g.Pfad$ + "\\Bild2\\ernst42.bmp"));
  case 0x07CA:
    pc = 0x0826; continue;
  case 0x07CC:
    if (g.v1568 !== 43) { pc = 0x07FA; continue; }
    g.v1602 = (await LOADBMP(g.Pfad$ + "\\Bild2\\ernst43.bmp"));
  case 0x07F8:
    pc = 0x0854; continue;
  case 0x07FA:
    if (g.v1568 !== 44) { pc = 0x0828; continue; }
    g.v1602 = (await LOADBMP(g.Pfad$ + "\\Bild2\\ernst44.bmp"));
  case 0x0826:
    pc = 0x0882; continue;
  case 0x0828:
    if (g.v1568 !== 45) { pc = 0x0856; continue; }
    g.v1602 = (await LOADBMP(g.Pfad$ + "\\Bild2\\ernst45.bmp"));
  case 0x0854:
    pc = 0x08B0; continue;
  case 0x0856:
    if (g.v1568 !== 46) { pc = 0x0884; continue; }
    g.v1602 = (await LOADBMP(g.Pfad$ + "\\Bild2\\ernst46.bmp"));
  case 0x0882:
    pc = 0x08DE; continue;
  case 0x0884:
    if (g.v1568 !== 47) { pc = 0x08B2; continue; }
    g.v1602 = (await LOADBMP(g.Pfad$ + "\\Bild2\\ernst47.bmp"));
  case 0x08B0:
    pc = 0x090C; continue;
  case 0x08B2:
    if (g.v1568 !== 48) { pc = 0x08E0; continue; }
    g.v1602 = (await LOADBMP(g.Pfad$ + "\\Bild2\\ernst48.bmp"));
  case 0x08DE:
    pc = 0x093A; continue;
  case 0x08E0:
    if (g.v1568 !== 49) { pc = 0x090E; continue; }
    g.v1602 = (await LOADBMP(g.Pfad$ + "\\Bild2\\ernst49.bmp"));
  case 0x090C:
    pc = 0x0968; continue;
  case 0x090E:
    if (g.v1568 !== 50) { pc = 0x093C; continue; }
    g.v1602 = (await LOADBMP(g.Pfad$ + "\\Bild2\\ernst50.bmp"));
  case 0x093A:
    pc = 0x0996; continue;
  case 0x093C:
    if (g.v1568 !== 51) { pc = 0x096A; continue; }
    g.v1602 = (await LOADBMP(g.Pfad$ + "\\Bild2\\ernst51.bmp"));
  case 0x0968:
    pc = 0x09C4; continue;
  case 0x096A:
    if (g.v1568 !== 52) { pc = 0x0998; continue; }
    g.v1602 = (await LOADBMP(g.Pfad$ + "\\Bild2\\ernst52.bmp"));
  case 0x0996:
    pc = 0x09F2; continue;
  case 0x0998:
    if (g.v1568 !== 53) { pc = 0x09C6; continue; }
    g.v1602 = (await LOADBMP(g.Pfad$ + "\\Bild2\\ernst53.bmp"));
  case 0x09C4:
    pc = 0x0A20; continue;
  case 0x09C6:
    if (g.v1568 !== 54) { pc = 0x09F4; continue; }
    g.v1602 = (await LOADBMP(g.Pfad$ + "\\Bild2\\ernst54.bmp"));
  case 0x09F2:
    pc = 0x0A4E; continue;
  case 0x09F4:
    if (g.v1568 !== 55) { pc = 0x0A22; continue; }
    g.v1602 = (await LOADBMP(g.Pfad$ + "\\Bild2\\ernst55.bmp"));
  case 0x0A20:
    pc = 0x0A7C; continue;
  case 0x0A22:
    if (g.v1568 !== 56) { pc = 0x0A50; continue; }
    g.v1602 = (await LOADBMP(g.Pfad$ + "\\Bild2\\ernst56.bmp"));
  case 0x0A4E:
    pc = 0x0AAA; continue;
  case 0x0A50:
    if (g.v1568 !== 57) { pc = 0x0A7E; continue; }
    g.v1602 = (await LOADBMP(g.Pfad$ + "\\Bild2\\ernst57.bmp"));
  case 0x0A7C:
    pc = 0x0AD8; continue;
  case 0x0A7E:
    if (g.v1568 !== 58) { pc = 0x0AAC; continue; }
    g.v1602 = (await LOADBMP(g.Pfad$ + "\\Bild2\\ernst58.bmp"));
  case 0x0AAA:
    pc = 0x0B06; continue;
  case 0x0AAC:
    if (g.v1568 !== 59) { pc = 0x0ADA; continue; }
    g.v1602 = (await LOADBMP(g.Pfad$ + "\\Bild2\\ernst59.bmp"));
  case 0x0AD8:
    pc = 0x0B06; continue;
  case 0x0ADA:
    if (g.v1568 !== 60) { pc = 0x0B06; continue; }
    g.v1602 = (await LOADBMP(g.Pfad$ + "\\Bild2\\ernst60.bmp"));
  case 0x0B06:
    g.v1568 = 0;
    g.v1558 = 0;
    g.v155a = 0;
    return;
  default: throw new Error("Sprungziel " + pc);
  }
}
async function P7_0B16() {
  let L2 = 0, L4 = 0;
  let pc = 0;
  for (;;) switch (pc) {
  case 0:
    await SCHRIFT(0, 700, 0, 32, 0, 1);
    if (g.v1494 === 0) { pc = 0x0B3D; continue; }
    pc = 0x13B6; continue;
  case 0x0B3D:
    if (g.Spielerzahl === 1) { pc = 0x0B48; continue; }
    pc = 0x0C6E; continue;
  case 0x0B48:
    g.v1558 = 1;
    g.v155a = 0;
    if (!((g.WeltTag === 0) && (g.EuropaTag === 0))) { pc = 0x0BD8; continue; }
    if (g.v14a4 !== 0) { pc = 0x0BAC; continue; }
    L4 = TRUNC(RANDOM(70, 461732)) + 1;
    pc = 0x0BD5; continue;
  case 0x0BAC:
    if (g.v14a4 < 1) { pc = 0x0BD5; continue; }
    g.v14d4 = g.v14d4 + 1;
    L4 = L4 + g.v14d4;
  case 0x0BD5:
    pc = 0x0EEB; continue;
  case 0x0BD8:
    if (!((g.WeltTag === 1) || (g.EuropaTag === 1))) { pc = 0x0C6B; continue; }
    if (g.v14a4 !== 0) { pc = 0x0C2A; continue; }
    L4 = TRUNC(RANDOM(50, 461855) + 71);
    pc = 0x0C6B; continue;
  case 0x0C2A:
    if (g.v14a4 < 1) { pc = 0x0C6B; continue; }
    g.v14d4 = g.v14d4 + 1;
    L4 = g.v14d4 + 70;
    if (L4 < 121) { pc = 0x0C6B; continue; }
    L4 = 120;
    L2 = 0;
  case 0x0C6B:
    pc = 0x0EEB; continue;
  case 0x0C6E:
    if ((g.v1560 === 1) && (g.Spielerzahl === 2)) { pc = 0x0C93; continue; }
    pc = 0x0DB9; continue;
  case 0x0C93:
    g.v1558 = 1;
    g.v155a = 0;
    if (!((g.WeltTag === 0) && (g.EuropaTag === 0))) { pc = 0x0D23; continue; }
    if (g.v14a4 !== 0) { pc = 0x0CF7; continue; }
    L4 = TRUNC(RANDOM(35, 462063)) + 1;
    pc = 0x0D20; continue;
  case 0x0CF7:
    if (g.v14a4 < 1) { pc = 0x0D20; continue; }
    g.v14d4 = g.v14d4 + 1;
    L4 = L4 + g.v14d4;
  case 0x0D20:
    pc = 0x0EEB; continue;
  case 0x0D23:
    if (!((g.WeltTag === 1) || (g.EuropaTag === 1))) { pc = 0x0DB6; continue; }
    if (g.v14a4 !== 0) { pc = 0x0D75; continue; }
    L4 = TRUNC(RANDOM(25, 462186) + 71);
    pc = 0x0DB6; continue;
  case 0x0D75:
    if (g.v14a4 < 1) { pc = 0x0DB6; continue; }
    g.v14d4 = g.v14d4 + 1;
    L4 = g.v14d4 + 70;
    if (L4 < 121) { pc = 0x0DB6; continue; }
    L4 = 120;
    L2 = 0;
  case 0x0DB6:
    pc = 0x0EEB; continue;
  case 0x0DB9:
    if (g.v1560 === 2) { pc = 0x0DC3; continue; }
    pc = 0x0EEB; continue;
  case 0x0DC3:
    if (HI(g.v1560) === 0) { pc = 0x0DCD; continue; }
    pc = 0x0EEB; continue;
  case 0x0DCD:
    g.v1558 = 1;
    g.v155a = 0;
    if (!((g.WeltTag === 0) && (g.EuropaTag === 0))) { pc = 0x0E58; continue; }
    if (g.v14a4 !== 0) { pc = 0x0E26; continue; }
    L4 = TRUNC(RANDOM(25, 462363) + 36);
    pc = 0x0E55; continue;
  case 0x0E26:
    if (g.v14a4 < 1) { pc = 0x0E55; continue; }
    g.v14d0 = g.v14d0 + 1;
    L4 = g.v14d0 + 26;
  case 0x0E55:
    pc = 0x0EEB; continue;
  case 0x0E58:
    if (!((g.WeltTag === 1) || (g.EuropaTag === 1))) { pc = 0x0EEB; continue; }
    if (g.v14a4 !== 0) { pc = 0x0EAA; continue; }
    L4 = TRUNC(RANDOM(25, 462495) + 96);
    pc = 0x0EEB; continue;
  case 0x0EAA:
    if (g.v14a4 < 1) { pc = 0x0EEB; continue; }
    g.v14d0 = g.v14d0 + 1;
    L4 = g.v14d0 + 95;
    if (L4 < 121) { pc = 0x0EEB; continue; }
    L4 = 120;
    L2 = 0;
  case 0x0EEB:
    if ((g.v1400 === 0) && (g.Spielerzahl === 1)) { pc = 0x0F0E; continue; }
    pc = 0x0FA9; continue;
  case 0x0F0E:
    g.v1384 = g.v1384 + 1;
    if ((g.v1384 + 1) !== 0) { pc = 0x0F18; continue; }
    g.v1386 = g.v1386 + 1;
  case 0x0F18:
    if (g.v14a4 !== 0) { pc = 0x0F63; continue; }
    TEXT(390, (g.v1384 * 28) + 180, STR$(g.Minute) + "." + g.A1d00$[L4]);
    pc = 0x0FA6; continue;
  case 0x0F63:
    if (g.v14a4 < 1) { pc = 0x0FA6; continue; }
    TEXT(390, (g.v1384 * 28) + 180, MKL$(778464325) + g.A1d00$[L4]);
  case 0x0FA6:
    pc = 0x13A8; continue;
  case 0x0FA9:
    if ((g.v1400 === 1) && (g.Spielerzahl === 1)) { pc = 0x0FCE; continue; }
    pc = 0x1069; continue;
  case 0x0FCE:
    g.v1384 = g.v1384 + 1;
    if ((g.v1384 + 1) !== 0) { pc = 0x0FD8; continue; }
    g.v1386 = g.v1386 + 1;
  case 0x0FD8:
    if (g.v14a4 !== 0) { pc = 0x1023; continue; }
    TEXT(900, (g.v1384 * 28) + 180, STR$(g.Minute) + "." + g.A1d00$[L4]);
    pc = 0x1066; continue;
  case 0x1023:
    if (g.v14a4 < 1) { pc = 0x1066; continue; }
    TEXT(900, (g.v1384 * 28) + 180, MKL$(778464325) + g.A1d00$[L4]);
  case 0x1066:
    pc = 0x13A8; continue;
  case 0x1069:
    if ((g.v1400 === 1) && ((g.v1560 === 1) && (g.Spielerzahl === 2))) { pc = 0x10AB; continue; }
    pc = 0x1146; continue;
  case 0x10AB:
    g.v1384 = g.v1384 + 1;
    if ((g.v1384 + 1) !== 0) { pc = 0x10B5; continue; }
    g.v1386 = g.v1386 + 1;
  case 0x10B5:
    if (g.v14a4 !== 0) { pc = 0x1100; continue; }
    TEXT(1140, (g.v1384 * 28) + 115, STR$(g.Minute) + "." + g.A1d00$[L4]);
    pc = 0x1143; continue;
  case 0x1100:
    if (g.v14a4 < 1) { pc = 0x1143; continue; }
    TEXT(1140, (g.v1384 * 28) + 115, MKL$(778464325) + g.A1d00$[L4]);
  case 0x1143:
    pc = 0x13A8; continue;
  case 0x1146:
    if ((g.v1400 === 0) && ((g.v1560 === 1) && (g.Spielerzahl === 2))) { pc = 0x1186; continue; }
    pc = 0x1221; continue;
  case 0x1186:
    g.v1384 = g.v1384 + 1;
    if ((g.v1384 + 1) !== 0) { pc = 0x1190; continue; }
    g.v1386 = g.v1386 + 1;
  case 0x1190:
    if (g.v14a4 !== 0) { pc = 0x11DB; continue; }
    TEXT(480, (g.v1384 * 28) + 115, STR$(g.Minute) + "." + g.A1d00$[L4]);
    pc = 0x121E; continue;
  case 0x11DB:
    if (g.v14a4 < 1) { pc = 0x121E; continue; }
    TEXT(480, (g.v1384 * 28) + 115, MKL$(778464325) + g.A1d00$[L4]);
  case 0x121E:
    pc = 0x13A8; continue;
  case 0x1221:
    if ((g.v1404 === 1) && (g.v1560 === 2)) { pc = 0x124C; continue; }
    pc = 0x12E7; continue;
  case 0x124C:
    g.v1388 = g.v1388 + 1;
    if ((g.v1388 + 1) !== 0) { pc = 0x1256; continue; }
    g.v138a = g.v138a + 1;
  case 0x1256:
    if (g.v14a4 !== 0) { pc = 0x12A1; continue; }
    TEXT(1140, (g.v1388 * 28) + 540, STR$(g.Minute) + "." + g.A1d00$[L4]);
    pc = 0x12E4; continue;
  case 0x12A1:
    if (g.v14a4 < 1) { pc = 0x12E4; continue; }
    TEXT(1140, (g.v1388 * 28) + 540, MKL$(778464325) + g.A1d00$[L4]);
  case 0x12E4:
    pc = 0x13A8; continue;
  case 0x12E7:
    if ((g.v1404 === 0) && (g.v1560 === 2)) { pc = 0x1310; continue; }
    pc = 0x13A8; continue;
  case 0x1310:
    g.v1388 = g.v1388 + 1;
    if ((g.v1388 + 1) !== 0) { pc = 0x131A; continue; }
    g.v138a = g.v138a + 1;
  case 0x131A:
    if (g.v14a4 !== 0) { pc = 0x1365; continue; }
    TEXT(480, (g.v1388 * 28) + 540, STR$(g.Minute) + "." + g.A1d00$[L4]);
    pc = 0x13A8; continue;
  case 0x1365:
    if (g.v14a4 < 1) { pc = 0x13A8; continue; }
    TEXT(480, (g.v1388 * 28) + 540, MKL$(778464325) + g.A1d00$[L4]);
  case 0x13A8:
    L4 = 0;
    L2 = 0;
    g.v156c = 0;
    g.v156e = 0;
  case 0x13B6:
    await SCHRIFT(0, 700, 0, 36, 0, 1);
    return;
  default: throw new Error("Sprungziel " + pc);
  }
}
async function P7_13CA() {
  let L2 = 0, L4 = 0;
  let pc = 0;
  for (;;) switch (pc) {
  case 0:
    SETMOUSE(700, 480);
    g.v0444 = (await ALERT(1, " |     Auf geht's in die |  |      Verlängerung...", 1, "Los geht's"));
    g.v1308 = g.v0444;
    await P10_7452();
    g.v1440 = 0;
    g.v1442 = 0;
    g.v1448 = 0;
    g.v144a = 0;
    g.v1384 = 0;
    g.v1386 = 0;
    g.v1388 = 0;
    g.v138a = 0;
    await P7_2CD6();
  case 0x1432:
    g.v1430 = g.v1430 + 1;
    if (((g.SpielerVerein$[1] === g.VereinName$[g.GastLiga][g.GastNr]) || (g.SpielerVerein$[1] === g.VereinName$[g.HeimLiga][g.HeimNr])) && (g.Spielerzahl === 1)) { pc = 0x14A9; continue; }
    pc = 0x1567; continue;
  case 0x14A9:
    TEXT(170, 30, MKI$(8224));
    TEXT(170, 30, STR$((g.v1430 * 5) + (g.v13a0 * 9)) + ".Min.");
    TEXT(840, 550, "Zeit:   ");
    TEXT(1000, 550, STR$((g.v1430 * 5) + (g.v13a0 * 9)) + ".Min.");
  case 0x1567:
    L4 = L4 + 1;
    if (!((g.v149c === 1) && (L4 === 1))) { pc = 0x15C0; continue; }
    g.HeimLiga = g.v161e;
    g.HeimNr = g.v1620;
    g.GastLiga = g.v161f;
    g.GastNr = g.v1621;
    await ANGRIFF();
    pc = 0x160B; continue;
  case 0x15C0:
    if (!((g.v14a0 === 1) && (L4 === 2))) { pc = 0x160B; continue; }
    g.HeimLiga = g.v1622;
    g.HeimNr = g.v1624;
    g.GastLiga = g.v1623;
    g.GastNr = g.v1625;
    await ANGRIFF();
  case 0x160B:
    if ((((g.v14a0 === 1) && (L4 === 2)) || ((g.v149c === 1) && (L4 === 1))) && (g.v1430 === 6)) { pc = 0x1680; continue; }
    pc = 0x17A2; continue;
  case 0x1680:
    if (g.ToreTag[g.GastLiga][g.GastNr] >= g.ToreTag[g.HeimLiga][g.HeimNr]) { pc = 0x16E1; continue; }
    g.DFBDabei[g.HeimLiga][g.HeimNr] = 1;
    g.DFBDabei[g.GastLiga][g.GastNr] = 0;
    pc = 0x1740; continue;
  case 0x16E1:
    if (g.ToreTag[g.GastLiga][g.GastNr] <= g.ToreTag[g.HeimLiga][g.HeimNr]) { pc = 0x1742; continue; }
    g.DFBDabei[g.HeimLiga][g.HeimNr] = 0;
    g.DFBDabei[g.GastLiga][g.GastNr] = 1;
  case 0x1740:
    pc = 0x17A2; continue;
  case 0x1742:
    if ((g.ToreTag[g.GastLiga][g.GastNr] ^ g.ToreTag[g.HeimLiga][g.HeimNr]) !== 0) { pc = 0x17A2; continue; }
    if (L4 !== 1) { pc = 0x178B; continue; }
    if (L2 !== 0) { pc = 0x178B; continue; }
    g.v14a8 = 1;
    pc = 0x17A2; continue;
  case 0x178B:
    if (L4 !== 2) { pc = 0x17A2; continue; }
    if (L2 !== 0) { pc = 0x17A2; continue; }
    g.v14ac = 1;
  case 0x17A2:
    if (g.Spielerzahl === L4) { pc = 0x17B3; continue; }
    pc = 0x1567; continue;
  case 0x17B3:
    L4 = 0;
    L2 = 0;
    await PAUSE(g.Tempo);
    if (g.v1430 === 6) { pc = 0x17CE; continue; }
    pc = 0x1432; continue;
  case 0x17CE:
    if (HI(g.v1430) === 0) { pc = 0x17D8; continue; }
    pc = 0x1432; continue;
  case 0x17D8:
    await P10_7452();
    if ((g.v14ac === 1) || (g.v14a8 === 1)) { pc = 0x1808; continue; }
    pc = 0x1C21; continue;
  case 0x1808:
    g.ChanceAnzeige = 0;
    g.v0444 = (await ALERT(1, " |      Jetzt geht's um die Entscheidung....|  |       Elfmeter - Schießen....", 1, "Los geht's"));
    g.v1308 = g.v0444;
    await SCHRIFT(0, 700, 0, 48, 0, 1);
    if (g.Spielerzahl !== 1) { pc = 0x186F; continue; }
    TEXT(620, 16, "Elfmeterschießen:    .Durchgang");
    pc = 0x1891; continue;
  case 0x186F:
    if (g.v14a8 !== 1) { pc = 0x1891; continue; }
    TEXT(470, 3, "Elfmeterschießen:    .Durchgang       ");
  case 0x1891:
    if (g.v14ac !== 1) { pc = 0x18B4; continue; }
    TEXT(470, 423, "Elfmeterschießen:    .Durchgang       ");
  case 0x18B4:
    await P10_7452();
    g.v1440 = 0;
    g.v1442 = 0;
    g.v1448 = 0;
    g.v144a = 0;
    g.v1384 = 0;
    g.v1386 = 0;
    g.v1388 = 0;
    g.v138a = 0;
    g.v14a4 = 0;
    await P7_2CD6();
  case 0x18DE:
    g.v14a4 = g.v14a4 + 1;
  case 0x18E8:
    L4 = L4 + 1;
    if ((L4 + 1) !== 0) { pc = 0x18F0; continue; }
    L2 = L2 + 1;
  case 0x18F0:
    if (g.Spielerzahl !== 1) { pc = 0x1949; continue; }
    TEXT(1098, 16, STR$(g.v14a4));
    g.HeimLiga = g.v161e;
    g.HeimNr = g.v1620;
    g.GastLiga = g.v161f;
    g.GastNr = g.v1621;
    await ANGRIFF();
    await SCHRIFT(0, 700, 0, 48, 0, 1);
    pc = 0x1A79; continue;
  case 0x1949:
    if (!((g.v14a8 === 1) && (L4 === 1))) { pc = 0x19E8; continue; }
    TEXT(945, 3, STR$(g.v14a4));
    if (g.v1494 !== 1) { pc = 0x19AF; continue; }
    TEXT(945, 423, STR$(g.v14a4));
  case 0x19AF:
    g.HeimLiga = g.v161e;
    g.HeimNr = g.v1620;
    g.GastLiga = g.v161f;
    g.GastNr = g.v1621;
    await ANGRIFF();
    await SCHRIFT(0, 700, 0, 48, 0, 1);
    pc = 0x1A79; continue;
  case 0x19E8:
    if (!((g.v1494 === 0) && ((g.v14ac === 1) && (L4 === 2)))) { pc = 0x1A79; continue; }
    TEXT(945, 423, STR$(g.v14a4));
    g.HeimLiga = g.v1622;
    g.HeimNr = g.v1624;
    g.GastLiga = g.v1623;
    g.GastNr = g.v1625;
    await ANGRIFF();
    await SCHRIFT(0, 700, 0, 48, 0, 1);
  case 0x1A79:
    if (((g.ToreTag[g.GastLiga][g.GastNr] ^ g.ToreTag[g.HeimLiga][g.HeimNr]) !== 0) && (g.v14a4 >= 5)) { pc = 0x1AC9; continue; }
    pc = 0x1BB3; continue;
  case 0x1AC9:
    if (g.ToreTag[g.GastLiga][g.GastNr] >= g.ToreTag[g.HeimLiga][g.HeimNr]) { pc = 0x1B2A; continue; }
    g.DFBDabei[g.HeimLiga][g.HeimNr] = 1;
    g.DFBDabei[g.GastLiga][g.GastNr] = 0;
    pc = 0x1B89; continue;
  case 0x1B2A:
    if (g.ToreTag[g.GastLiga][g.GastNr] <= g.ToreTag[g.HeimLiga][g.HeimNr]) { pc = 0x1B89; continue; }
    g.DFBDabei[g.HeimLiga][g.HeimNr] = 0;
    g.DFBDabei[g.GastLiga][g.GastNr] = 1;
  case 0x1B89:
    if (L4 !== 1) { pc = 0x1B9F; continue; }
    if (L2 !== 0) { pc = 0x1B9F; continue; }
    g.v14a8 = 0;
    pc = 0x1BB3; continue;
  case 0x1B9F:
    if (L4 !== 2) { pc = 0x1BB3; continue; }
    if (L2 !== 0) { pc = 0x1BB3; continue; }
    g.v14ac = 0;
  case 0x1BB3:
    if (g.Spielerzahl === L4) { pc = 0x1BC4; continue; }
    pc = 0x18E8; continue;
  case 0x1BC4:
    L4 = 0;
    L2 = 0;
    await PAUSE(15);
    if ((g.v14ac === 0) && ((g.v14a8 === 0) && (g.v14a4 >= 5))) { pc = 0x1C19; continue; }
    pc = 0x18DE; continue;
  case 0x1C19:
    g.v14a4 = 0;
  case 0x1C21:
    return;
  default: throw new Error("Sprungziel " + pc);
  }
}
async function P7_1C24() {
  let L2 = 0, L4 = 0;
  let pc = 0;
  for (;;) switch (pc) {
  case 0:
    SETMOUSE(700, 480);
    g.v0444 = (await ALERT(1, " |     Auf geht's in die |  |      Verlängerung...", 1, "Los geht's"));
    g.v1308 = g.v0444;
    await P10_7452();
    g.v1440 = 0;
    g.v1442 = 0;
    g.v1448 = 0;
    g.v144a = 0;
    g.v1384 = 0;
    g.v1386 = 0;
    g.v1388 = 0;
    g.v138a = 0;
    await P7_2CD6();
  case 0x1C8C:
    g.v1430 = g.v1430 + 1;
    if (((g.SpielerVerein$[1] === g.VereinName$[g.GastLiga][g.GastNr]) || (g.SpielerVerein$[1] === g.VereinName$[g.HeimLiga][g.HeimNr])) && (g.Spielerzahl === 1)) { pc = 0x1D03; continue; }
    pc = 0x1DC1; continue;
  case 0x1D03:
    TEXT(170, 30, MKI$(8224));
    TEXT(170, 30, STR$((g.v1430 * 5) + (g.v13a0 * 9)) + ".Min.");
    TEXT(840, 550, "Zeit:   ");
    TEXT(1000, 550, STR$((g.v1430 * 5) + (g.v13a0 * 9)) + ".Min.");
  case 0x1DC1:
    L4 = L4 + 1;
    if (!((g.v149c === 1) && (L4 === 1))) { pc = 0x1E1A; continue; }
    g.HeimLiga = g.v161e;
    g.HeimNr = g.v1620;
    g.GastLiga = g.v161f;
    g.GastNr = g.v1621;
    await ANGRIFF();
    pc = 0x1E65; continue;
  case 0x1E1A:
    if (!((g.v14a0 === 1) && (L4 === 2))) { pc = 0x1E65; continue; }
    g.HeimLiga = g.v1622;
    g.HeimNr = g.v1624;
    g.GastLiga = g.v1623;
    g.GastNr = g.v1625;
    await ANGRIFF();
  case 0x1E65:
    if ((((g.v14a0 === 1) && (L4 === 2)) || ((g.v149c === 1) && (L4 === 1))) && (g.v1430 === 6)) { pc = 0x1EDA; continue; }
    pc = 0x1FFC; continue;
  case 0x1EDA:
    if (g.ToreTag[g.GastLiga][g.GastNr] >= g.ToreTag[g.HeimLiga][g.HeimNr]) { pc = 0x1F3B; continue; }
    g.EuropaDabei[g.HeimLiga][g.HeimNr] = 1;
    g.EuropaDabei[g.GastLiga][g.GastNr] = 0;
    pc = 0x1F9A; continue;
  case 0x1F3B:
    if (g.ToreTag[g.GastLiga][g.GastNr] <= g.ToreTag[g.HeimLiga][g.HeimNr]) { pc = 0x1F9C; continue; }
    g.EuropaDabei[g.HeimLiga][g.HeimNr] = 0;
    g.EuropaDabei[g.GastLiga][g.GastNr] = 1;
  case 0x1F9A:
    pc = 0x1FFC; continue;
  case 0x1F9C:
    if ((g.ToreTag[g.GastLiga][g.GastNr] ^ g.ToreTag[g.HeimLiga][g.HeimNr]) !== 0) { pc = 0x1FFC; continue; }
    if (L4 !== 1) { pc = 0x1FE5; continue; }
    if (L2 !== 0) { pc = 0x1FE5; continue; }
    g.v14a8 = 1;
    pc = 0x1FFC; continue;
  case 0x1FE5:
    if (L4 !== 2) { pc = 0x1FFC; continue; }
    if (L2 !== 0) { pc = 0x1FFC; continue; }
    g.v14ac = 1;
  case 0x1FFC:
    if (g.Spielerzahl === L4) { pc = 0x200D; continue; }
    pc = 0x1DC1; continue;
  case 0x200D:
    L4 = 0;
    L2 = 0;
    await PAUSE(g.Tempo);
    if (g.v1430 === 6) { pc = 0x2028; continue; }
    pc = 0x1C8C; continue;
  case 0x2028:
    if (HI(g.v1430) === 0) { pc = 0x2032; continue; }
    pc = 0x1C8C; continue;
  case 0x2032:
    await P10_7452();
    if ((g.v14ac === 1) || (g.v14a8 === 1)) { pc = 0x2062; continue; }
    pc = 0x247B; continue;
  case 0x2062:
    g.ChanceAnzeige = 0;
    g.v0444 = (await ALERT(1, " |      Jetzt geht's um die Entscheidung....|  |       Elfmeter - Schießen....", 1, "Los geht's"));
    g.v1308 = g.v0444;
    await SCHRIFT(0, 700, 0, 48, 0, 1);
    if (g.Spielerzahl !== 1) { pc = 0x20C9; continue; }
    TEXT(620, 16, "Elfmeterschießen:    .Durchgang");
    pc = 0x20EB; continue;
  case 0x20C9:
    if (g.v14a8 !== 1) { pc = 0x20EB; continue; }
    TEXT(470, 3, "Elfmeterschießen:    .Durchgang       ");
  case 0x20EB:
    if (g.v14ac !== 1) { pc = 0x210E; continue; }
    TEXT(470, 423, "Elfmeterschießen:    .Durchgang       ");
  case 0x210E:
    await P10_7452();
    g.v1440 = 0;
    g.v1442 = 0;
    g.v1448 = 0;
    g.v144a = 0;
    g.v1384 = 0;
    g.v1386 = 0;
    g.v14a4 = 0;
    g.v1388 = 0;
    g.v138a = 0;
    await P7_2CD6();
  case 0x2138:
    g.v14a4 = g.v14a4 + 1;
  case 0x2142:
    L4 = L4 + 1;
    if ((L4 + 1) !== 0) { pc = 0x214A; continue; }
    L2 = L2 + 1;
  case 0x214A:
    if (g.Spielerzahl !== 1) { pc = 0x21A3; continue; }
    TEXT(1098, 16, STR$(g.v14a4));
    g.HeimLiga = g.v161e;
    g.HeimNr = g.v1620;
    g.GastLiga = g.v161f;
    g.GastNr = g.v1621;
    await ANGRIFF();
    await SCHRIFT(0, 700, 0, 48, 0, 1);
    pc = 0x22D3; continue;
  case 0x21A3:
    if (!((g.v14a8 === 1) && (L4 === 1))) { pc = 0x2242; continue; }
    TEXT(945, 3, STR$(g.v14a4));
    if (g.v1494 !== 1) { pc = 0x2209; continue; }
    TEXT(477, 220, STR$(g.v14a4));
  case 0x2209:
    g.HeimLiga = g.v161e;
    g.HeimNr = g.v1620;
    g.GastLiga = g.v161f;
    g.GastNr = g.v1621;
    await ANGRIFF();
    await SCHRIFT(0, 700, 0, 48, 0, 1);
    pc = 0x22D3; continue;
  case 0x2242:
    if (!((g.v1494 === 0) && ((g.v14ac === 1) && (L4 === 2)))) { pc = 0x22D3; continue; }
    TEXT(945, 423, STR$(g.v14a4));
    g.HeimLiga = g.v1622;
    g.HeimNr = g.v1624;
    g.GastLiga = g.v1623;
    g.GastNr = g.v1625;
    await ANGRIFF();
    await SCHRIFT(0, 700, 0, 48, 0, 1);
  case 0x22D3:
    if (((g.ToreTag[g.GastLiga][g.GastNr] ^ g.ToreTag[g.HeimLiga][g.HeimNr]) !== 0) && (g.v14a4 >= 5)) { pc = 0x2323; continue; }
    pc = 0x240D; continue;
  case 0x2323:
    if (g.ToreTag[g.GastLiga][g.GastNr] >= g.ToreTag[g.HeimLiga][g.HeimNr]) { pc = 0x2384; continue; }
    g.EuropaDabei[g.HeimLiga][g.HeimNr] = 1;
    g.EuropaDabei[g.GastLiga][g.GastNr] = 0;
    pc = 0x23E3; continue;
  case 0x2384:
    if (g.ToreTag[g.GastLiga][g.GastNr] <= g.ToreTag[g.HeimLiga][g.HeimNr]) { pc = 0x23E3; continue; }
    g.EuropaDabei[g.HeimLiga][g.HeimNr] = 0;
    g.EuropaDabei[g.GastLiga][g.GastNr] = 1;
  case 0x23E3:
    if (L4 !== 1) { pc = 0x23F9; continue; }
    if (L2 !== 0) { pc = 0x23F9; continue; }
    g.v14a8 = 0;
    pc = 0x240D; continue;
  case 0x23F9:
    if (L4 !== 2) { pc = 0x240D; continue; }
    if (L2 !== 0) { pc = 0x240D; continue; }
    g.v14ac = 0;
  case 0x240D:
    if (g.Spielerzahl === L4) { pc = 0x241E; continue; }
    pc = 0x2142; continue;
  case 0x241E:
    L4 = 0;
    L2 = 0;
    await PAUSE(15);
    if ((g.v14ac === 0) && ((g.v14a8 === 0) && (g.v14a4 >= 5))) { pc = 0x2473; continue; }
    pc = 0x2138; continue;
  case 0x2473:
    g.v14a4 = 0;
  case 0x247B:
    return;
  default: throw new Error("Sprungziel " + pc);
  }
}
async function P7_247E() {
  let L2 = 0, L4 = 0;
  let pc = 0;
  for (;;) switch (pc) {
  case 0:
    SETMOUSE(700, 480);
    g.v0444 = (await ALERT(1, " |     Auf geht's in die |  |      Verlängerung...", 1, "Los geht's"));
    g.v1308 = g.v0444;
    await P10_7452();
    g.v1440 = 0;
    g.v1442 = 0;
    g.v1448 = 0;
    g.v144a = 0;
    g.v1384 = 0;
    g.v1386 = 0;
    g.v1388 = 0;
    g.v138a = 0;
    await P7_2CD6();
  case 0x24E6:
    g.v1430 = g.v1430 + 1;
    if (((g.SpielerVerein$[1] === g.VereinName$[g.GastLiga][g.GastNr]) || (g.SpielerVerein$[1] === g.VereinName$[g.HeimLiga][g.HeimNr])) && (g.Spielerzahl === 1)) { pc = 0x255D; continue; }
    pc = 0x261A; continue;
  case 0x255D:
    TEXT(170, 30, CHR$(32));
    TEXT(170, 30, STR$((g.v1430 * 5) + (g.v13a0 * 9)) + ".Min.");
    TEXT(840, 550, "Zeit:   ");
    TEXT(1000, 550, STR$((g.v1430 * 5) + (g.v13a0 * 9)) + ".Min.");
  case 0x261A:
    L4 = L4 + 1;
    if (!((g.v149c === 1) && (L4 === 1))) { pc = 0x2673; continue; }
    g.HeimLiga = g.v161e;
    g.HeimNr = g.v1620;
    g.GastLiga = g.v161f;
    g.GastNr = g.v1621;
    await ANGRIFF();
    pc = 0x26BE; continue;
  case 0x2673:
    if (!((g.v14a0 === 1) && (L4 === 2))) { pc = 0x26BE; continue; }
    g.HeimLiga = g.v1622;
    g.HeimNr = g.v1624;
    g.GastLiga = g.v1623;
    g.GastNr = g.v1625;
    await ANGRIFF();
  case 0x26BE:
    if ((((g.v14a0 === 1) && (L4 === 2)) || ((g.v149c === 1) && (L4 === 1))) && (g.v1430 === 6)) { pc = 0x2733; continue; }
    pc = 0x2855; continue;
  case 0x2733:
    if (g.ToreTag[g.GastLiga][g.GastNr] >= g.ToreTag[g.HeimLiga][g.HeimNr]) { pc = 0x2794; continue; }
    g.WeltDabei[g.HeimLiga][g.HeimNr] = 1;
    g.WeltDabei[g.GastLiga][g.GastNr] = 0;
    pc = 0x27F3; continue;
  case 0x2794:
    if (g.ToreTag[g.GastLiga][g.GastNr] <= g.ToreTag[g.HeimLiga][g.HeimNr]) { pc = 0x27F5; continue; }
    g.WeltDabei[g.HeimLiga][g.HeimNr] = 0;
    g.WeltDabei[g.GastLiga][g.GastNr] = 1;
  case 0x27F3:
    pc = 0x2855; continue;
  case 0x27F5:
    if ((g.ToreTag[g.GastLiga][g.GastNr] ^ g.ToreTag[g.HeimLiga][g.HeimNr]) !== 0) { pc = 0x2855; continue; }
    if (L4 !== 1) { pc = 0x283E; continue; }
    if (L2 !== 0) { pc = 0x283E; continue; }
    g.v14a8 = 1;
    pc = 0x2855; continue;
  case 0x283E:
    if (L4 !== 2) { pc = 0x2855; continue; }
    if (L2 !== 0) { pc = 0x2855; continue; }
    g.v14ac = 1;
  case 0x2855:
    if (g.Spielerzahl === L4) { pc = 0x2866; continue; }
    pc = 0x261A; continue;
  case 0x2866:
    L4 = 0;
    L2 = 0;
    await PAUSE(g.Tempo);
    if (g.v1430 === 6) { pc = 0x2881; continue; }
    pc = 0x24E6; continue;
  case 0x2881:
    if (HI(g.v1430) === 0) { pc = 0x288B; continue; }
    pc = 0x24E6; continue;
  case 0x288B:
    await P10_7452();
    if ((g.v14ac === 1) || (g.v14a8 === 1)) { pc = 0x28BB; continue; }
    pc = 0x2CD4; continue;
  case 0x28BB:
    g.ChanceAnzeige = 0;
    g.v0444 = (await ALERT(1, " |      Jetzt geht's um die Entscheidung....|  |       Elfmeter - Schießen....", 1, "Los geht's"));
    g.v1308 = g.v0444;
    await SCHRIFT(0, 700, 0, 48, 0, 1);
    if (g.Spielerzahl !== 1) { pc = 0x2922; continue; }
    TEXT(620, 16, "Elfmeterschießen:    .Durchgang");
    pc = 0x2944; continue;
  case 0x2922:
    if (g.v14a8 !== 1) { pc = 0x2944; continue; }
    TEXT(470, 3, "Elfmeterschießen:    .Durchgang      ");
  case 0x2944:
    if (g.v14ac !== 1) { pc = 0x2967; continue; }
    TEXT(470, 423, "Elfmeterschießen:    .Durchgang       ");
  case 0x2967:
    await P10_7452();
    g.v1440 = 0;
    g.v1442 = 0;
    g.v1448 = 0;
    g.v144a = 0;
    g.v1384 = 0;
    g.v1386 = 0;
    g.v1388 = 0;
    g.v138a = 0;
    g.v14a4 = 0;
    await P7_2CD6();
  case 0x2991:
    g.v14a4 = g.v14a4 + 1;
  case 0x299B:
    L4 = L4 + 1;
    if ((L4 + 1) !== 0) { pc = 0x29A3; continue; }
    L2 = L2 + 1;
  case 0x29A3:
    if (g.Spielerzahl !== 1) { pc = 0x29FC; continue; }
    TEXT(1098, 16, STR$(g.v14a4));
    g.HeimLiga = g.v161e;
    g.HeimNr = g.v1620;
    g.GastLiga = g.v161f;
    g.GastNr = g.v1621;
    await ANGRIFF();
    await SCHRIFT(0, 700, 0, 48, 0, 1);
    pc = 0x2B2C; continue;
  case 0x29FC:
    if (!((g.v14a8 === 1) && (L4 === 1))) { pc = 0x2A9B; continue; }
    TEXT(945, 3, STR$(g.v14a4));
    if (g.v1494 !== 1) { pc = 0x2A62; continue; }
    TEXT(477, 220, STR$(g.v14a4));
  case 0x2A62:
    g.HeimLiga = g.v161e;
    g.HeimNr = g.v1620;
    g.GastLiga = g.v161f;
    g.GastNr = g.v1621;
    await ANGRIFF();
    await SCHRIFT(0, 700, 0, 48, 0, 1);
    pc = 0x2B2C; continue;
  case 0x2A9B:
    if (!((g.v1494 === 0) && ((g.v14ac === 1) && (L4 === 2)))) { pc = 0x2B2C; continue; }
    TEXT(945, 423, STR$(g.v14a4));
    g.HeimLiga = g.v1622;
    g.HeimNr = g.v1624;
    g.GastLiga = g.v1623;
    g.GastNr = g.v1625;
    await ANGRIFF();
    await SCHRIFT(0, 700, 0, 48, 0, 1);
  case 0x2B2C:
    if (((g.ToreTag[g.GastLiga][g.GastNr] ^ g.ToreTag[g.HeimLiga][g.HeimNr]) !== 0) && (g.v14a4 >= 5)) { pc = 0x2B7C; continue; }
    pc = 0x2C66; continue;
  case 0x2B7C:
    if (g.ToreTag[g.GastLiga][g.GastNr] >= g.ToreTag[g.HeimLiga][g.HeimNr]) { pc = 0x2BDD; continue; }
    g.WeltDabei[g.HeimLiga][g.HeimNr] = 1;
    g.WeltDabei[g.GastLiga][g.GastNr] = 0;
    pc = 0x2C3C; continue;
  case 0x2BDD:
    if (g.ToreTag[g.GastLiga][g.GastNr] <= g.ToreTag[g.HeimLiga][g.HeimNr]) { pc = 0x2C3C; continue; }
    g.WeltDabei[g.HeimLiga][g.HeimNr] = 0;
    g.WeltDabei[g.GastLiga][g.GastNr] = 1;
  case 0x2C3C:
    if (L4 !== 1) { pc = 0x2C52; continue; }
    if (L2 !== 0) { pc = 0x2C52; continue; }
    g.v14a8 = 0;
    pc = 0x2C66; continue;
  case 0x2C52:
    if (L4 !== 2) { pc = 0x2C66; continue; }
    if (L2 !== 0) { pc = 0x2C66; continue; }
    g.v14ac = 0;
  case 0x2C66:
    if (g.Spielerzahl === L4) { pc = 0x2C77; continue; }
    pc = 0x299B; continue;
  case 0x2C77:
    L4 = 0;
    L2 = 0;
    await PAUSE(15);
    if ((g.v14ac === 0) && ((g.v14a8 === 0) && (g.v14a4 >= 5))) { pc = 0x2CCC; continue; }
    pc = 0x2991; continue;
  case 0x2CCC:
    g.v14a4 = 0;
  case 0x2CD4:
    return;
  default: throw new Error("Sprungziel " + pc);
  }
}
async function P7_2CD6() {
  let pc = 0;
  for (;;) switch (pc) {
  case 0:
    if (g.Spielerzahl !== 1) { pc = 0x2D0B; continue; }
    PBOX(350, 200, 1415, 500);
    LINIE_VON(200, 863);
    LINIE_BIS(500, 863);
    pc = 0x2E0B; continue;
  case 0x2D0B:
    if (g.Spielerzahl === 2) { pc = 0x2D16; continue; }
    pc = 0x2E0B; continue;
  case 0x2D16:
    if (!((g.SpielerImWelt[1] === 1) || ((g.SpielerImEuropa[1] === 1) || (g.SpielerImDFB[1] === 1)))) { pc = 0x2D8F; continue; }
    PBOX(460, 132, 760, 405);
    PBOX(1125, 132, 1422, 405);
  case 0x2D8F:
    if (!((g.SpielerImWelt[2] === 1) || ((g.SpielerImEuropa[2] === 1) || (g.SpielerImDFB[2] === 1)))) { pc = 0x2E0B; continue; }
    PBOX(460, 553, 760, 826);
    PBOX(1125, 553, 1422, 826);
  case 0x2E0B:
    return;
  default: throw new Error("Sprungziel " + pc);
  }
}
async function P7_2E0E() {
  let L10 = 0, L14 = 0, L2 = 0, L4 = 0, L6 = 0, L8 = 0, La = 0, Lc = 0, Le = 0;
  let pc = 0;
  for (;;) switch (pc) {
  case 0:
    await SCHRIFT(0, 700, 0, 26, 0, 1);
    if (!((g.v1358 === 0) && (g.Spielerzahl === 2))) { pc = 0x2E6C; continue; }
    PBOX(1, 1, 450, 405);
    PBOX(1, 415, 450, 826);
    pc = 0x2EA6; continue;
  case 0x2E6C:
    if (!((g.v1358 === 0) && (g.Spielerzahl === 1))) { pc = 0x2EA6; continue; }
    PBOX(5, 200, 340, 500);
    Lc = 170;
    La = 0;
  case 0x2EA6:
    COLOR(g.FarbeBlau);
    L14 = g.Spielerzahl;
    L4 = 1;
    pc = 0x3D78; continue;
  case 0x2EC3:
    if (!((g.v1358 === 0) && ((g.Spielerzahl === 2) && (L4 === 1)))) { pc = 0x2F0D; continue; }
    Lc = 10;
    La = 0;
    L10 = 80;
    Le = 0;
    pc = 0x2F8A; continue;
  case 0x2F0D:
    if (!((g.v1358 === 0) && ((g.Spielerzahl === 2) && (L4 === 2)))) { pc = 0x2F5D; continue; }
    Lc = 430;
    La = 0;
    L10 = 80;
    Le = 0;
    pc = 0x2F8A; continue;
  case 0x2F5D:
    if (g.v1358 !== 1) { pc = 0x2F8A; continue; }
    PBOX(5, 105, 300, 400);
    Lc = 80;
    La = 0;
    L10 = 0;
    Le = 0;
  case 0x2F8A:
    L8 = 1;
    pc = 0x3417; continue;
  case 0x2F91:
    if ((g.Verteidiger[L4][L8][1] < 9) && (g.Verteidiger[L4][L8][12] >= 200)) { pc = 0x2FD2; continue; }
    pc = 0x31C1; continue;
  case 0x2FD2:
    g.Verteidiger[L4][L8][12] = 100;
    g.Verteidiger[L4][L8][13] = 100;
    g.Verteidiger[L4][L8][1] = g.Verteidiger[L4][L8][1] + 1;
    if (g.Verteidiger[L4][L8][2] !== 1) { pc = 0x3045; continue; }
    g.AbwehrSumme[L4] = g.AbwehrSumme[L4] + 1;
  case 0x3045:
    TEXT(L10 + 20, Lc + 55, "Gratuliere, " + TRIM$(g.ManagerName$[L4]));
    TEXT(L10 + 20, Lc + 85, "die Leistungsstärke");
    TEXT(L10 + 20, Lc + 115, "von Verteidiger");
    TEXT(L10 + 20, Lc + 190, "steigt wegen guter");
    TEXT(L10 + 20, Lc + 220, "Leistungen um");
    TEXT(L10 + 20, Lc + 250, "einen Punkt auf");
    TEXT(L10 + 20, Lc + 280, "Stärke    S U P E R!");
    COLOR(g.FarbeDunkelrot);
    await SCHRIFT(0, 700, 0, 48, 0, 1);
    TEXT(L10 + 20, Lc + 140, g.A1dc0$[L4][L8]);
    await SCHRIFT(0, 700, 0, 26, 0, 1);
    TEXT(L10 + 110, Lc + 280, STR$(g.Verteidiger[L4][L8][1]));
    COLOR(g.FarbeBlau);
    g.v160b = 1;
    await P10_73C8();
    await P10_766E();
    pc = 0x340B; continue;
  case 0x31C1:
    if ((g.Verteidiger[L4][L8][1] >= 2) && (g.Verteidiger[L4][L8][12] < 70)) { pc = 0x3202; continue; }
    pc = 0x340B; continue;
  case 0x3202:
    g.Verteidiger[L4][L8][12] = 100;
    g.Verteidiger[L4][L8][13] = 100;
    g.Verteidiger[L4][L8][1] = g.Verteidiger[L4][L8][1] - 1;
    if (g.Verteidiger[L4][L8][2] !== 1) { pc = 0x3275; continue; }
    g.AbwehrSumme[L4] = g.AbwehrSumme[L4] - 1;
  case 0x3275:
    TEXT(L10 + 20, Lc + 45, "Manager, " + TRIM$(g.ManagerName$[L4]));
    TEXT(L10 + 20, Lc + 70, "Wegen schwacher");
    TEXT(L10 + 20, Lc + 95, "Leistungen und");
    TEXT(L10 + 20, Lc + 120, "Verletzungen fällt");
    TEXT(L10 + 20, Lc + 145, "die Leistungsstärke");
    TEXT(L10 + 20, Lc + 170, "von Verteidiger   ");
    TEXT(L10 + 20, Lc + 255, "um einen Punkt auf");
    TEXT(L10 + 20, Lc + 285, "Stärke     Mist??");
    COLOR(g.FarbeDunkelrot);
    await SCHRIFT(0, 700, 0, 48, 0, 1);
    TEXT(L10 + 20, Lc + 200, g.A1dc0$[L4][L8]);
    await SCHRIFT(0, 700, 0, 26, 0, 1);
    TEXT(L10 + 110, Lc + 285, STR$(g.Verteidiger[L4][L8][1]));
    COLOR(g.FarbeBlau);
    g.v160b = 1;
    await P10_73FA();
    await P10_766E();
  case 0x340B:
    L8 = L8 + 1;
  case 0x3417:
    if (L8 <= 6) { pc = 0x2F91; continue; }
    L8 = 1;
    pc = 0x38BB; continue;
  case 0x3435:
    if ((g.Mittelfeld[L4][L8][1] < 9) && (g.Mittelfeld[L4][L8][12] >= 200)) { pc = 0x3476; continue; }
    pc = 0x3665; continue;
  case 0x3476:
    g.Mittelfeld[L4][L8][12] = 100;
    g.Mittelfeld[L4][L8][13] = 100;
    g.Mittelfeld[L4][L8][1] = g.Mittelfeld[L4][L8][1] + 1;
    if (g.Mittelfeld[L4][L8][2] !== 1) { pc = 0x34E9; continue; }
    g.AbwehrSumme[L4] = g.AbwehrSumme[L4] + 1;
  case 0x34E9:
    TEXT(L10 + 20, Lc + 55, "Gratuliere, " + TRIM$(g.ManagerName$[L4]));
    TEXT(L10 + 20, Lc + 85, "die Leistungsstärke");
    TEXT(L10 + 20, Lc + 115, "von Mittelfeldspieler");
    TEXT(L10 + 20, Lc + 190, "steigt wegen guter");
    TEXT(L10 + 20, Lc + 220, "Leistungen um");
    TEXT(L10 + 20, Lc + 250, "einen Punkt auf");
    TEXT(L10 + 20, Lc + 280, "Stärke   S U P E R !");
    COLOR(g.FarbeDunkelrot);
    await SCHRIFT(0, 700, 0, 48, 0, 1);
    TEXT(L10 + 20, Lc + 140, g.A1dd0$[L4][L8]);
    await SCHRIFT(0, 700, 0, 26, 0, 1);
    TEXT(L10 + 110, Lc + 280, STR$(g.Mittelfeld[L4][L8][1]));
    COLOR(g.FarbeBlau);
    g.v160b = 1;
    await P10_73C8();
    await P10_766E();
    pc = 0x38AF; continue;
  case 0x3665:
    if ((g.Mittelfeld[L4][L8][1] >= 2) && (g.Mittelfeld[L4][L8][12] < 70)) { pc = 0x36A6; continue; }
    pc = 0x38AF; continue;
  case 0x36A6:
    g.Mittelfeld[L4][L8][12] = 100;
    g.Mittelfeld[L4][L8][13] = 100;
    g.Mittelfeld[L4][L8][1] = g.Mittelfeld[L4][L8][1] - 1;
    if (g.Mittelfeld[L4][L8][2] !== 1) { pc = 0x3719; continue; }
    g.AbwehrSumme[L4] = g.AbwehrSumme[L4] - 1;
  case 0x3719:
    TEXT(L10 + 20, Lc + 45, "Manager, " + TRIM$(g.ManagerName$[L4]));
    TEXT(L10 + 20, Lc + 70, "Wegen schwacher");
    TEXT(L10 + 20, Lc + 95, "Leistungen und");
    TEXT(L10 + 20, Lc + 120, "Verletzungen fällt");
    TEXT(L10 + 20, Lc + 145, "die Leistungsstärke");
    TEXT(L10 + 20, Lc + 170, "von Mittelfeldspieler");
    TEXT(L10 + 20, Lc + 255, "um einen Punkt auf");
    TEXT(L10 + 20, Lc + 285, "Stärke     Mist");
    COLOR(g.FarbeDunkelrot);
    await SCHRIFT(0, 700, 0, 48, 0, 1);
    TEXT(L10 + 20, Lc + 200, g.A1dd0$[L4][L8]);
    await SCHRIFT(0, 700, 0, 26, 0, 1);
    TEXT(L10 + 110, Lc + 285, STR$(g.Mittelfeld[L4][L8][1]));
    COLOR(g.FarbeBlau);
    g.v160b = 1;
    await P10_73FA();
    await P10_766E();
  case 0x38AF:
    L8 = L8 + 1;
  case 0x38BB:
    if (L8 <= 6) { pc = 0x3435; continue; }
    L8 = 1;
    pc = 0x3D55; continue;
  case 0x38D9:
    if ((g.Stuermer[L4][L8][1] < 9) && (g.Stuermer[L4][L8][12] >= 200)) { pc = 0x391A; continue; }
    pc = 0x3B09; continue;
  case 0x391A:
    g.Stuermer[L4][L8][12] = 100;
    g.Stuermer[L4][L8][13] = 100;
    g.Stuermer[L4][L8][1] = g.Stuermer[L4][L8][1] + 1;
    if (g.Stuermer[L4][L8][2] !== 1) { pc = 0x398D; continue; }
    g.SturmSumme[L4] = g.SturmSumme[L4] + 1;
  case 0x398D:
    TEXT(L10 + 20, Lc + 55, "Gratuliere, " + TRIM$(g.ManagerName$[L4]));
    TEXT(L10 + 20, Lc + 85, "die Leistungsstärke");
    TEXT(L10 + 20, Lc + 115, "von Stürmer          ");
    TEXT(L10 + 20, Lc + 190, "steigt wegen guter");
    TEXT(L10 + 20, Lc + 220, "Leistungen um");
    TEXT(L10 + 20, Lc + 250, "einen Punkt auf ");
    TEXT(L10 + 20, Lc + 280, "Stärke   S U P E R !");
    COLOR(g.FarbeDunkelrot);
    await SCHRIFT(0, 700, 0, 48, 0, 1);
    TEXT(L10 + 20, Lc + 140, g.A1de0$[L4][L8]);
    await SCHRIFT(0, 700, 0, 26, 0, 1);
    TEXT(L10 + 110, Lc + 280, STR$(g.Stuermer[L4][L8][1]));
    COLOR(g.FarbeBlau);
    g.v160b = 1;
    await P10_73C8();
    await P10_766E();
    pc = 0x3D49; continue;
  case 0x3B09:
    if ((g.Stuermer[L4][L8][1] >= 2) && (g.Stuermer[L4][L8][12] < 70)) { pc = 0x3B4A; continue; }
    pc = 0x3D49; continue;
  case 0x3B4A:
    g.Stuermer[L4][L8][12] = 100;
    g.Stuermer[L4][L8][13] = 100;
    g.Stuermer[L4][L8][1] = g.Stuermer[L4][L8][1] - 1;
    if (g.Stuermer[L4][L8][2] !== 1) { pc = 0x3BBD; continue; }
    g.SturmSumme[L4] = g.SturmSumme[L4] - 1;
  case 0x3BBD:
    TEXT(L10 + 20, Lc + 45, "Manager, " + TRIM$(g.ManagerName$[L4]));
    TEXT(L10 + 20, Lc + 70, "Wegen schwacher");
    TEXT(L10 + 20, Lc + 95, "Leistungen und");
    TEXT(L10 + 20, Lc + 120, "Verletzungen fällt");
    TEXT(L10 + 20, Lc + 145, "die Leistungsstärke");
    TEXT(L10 + 20, Lc + 170, "von Stürmer          ");
    TEXT(L10 + 20, Lc + 255, "um einen Punkt auf");
    TEXT(L10 + 20, Lc + 285, "Stärke   Schitt...");
    COLOR(g.FarbeDunkelrot);
    await SCHRIFT(0, 700, 0, 48, 0, 1);
    TEXT(L10 + 20, Lc + 200, g.A1de0$[L4][L8]);
    await SCHRIFT(0, 700, 0, 26, 0, 1);
    TEXT(L10 + 110, Lc + 285, STR$(g.Stuermer[L4][L8][1]));
    g.v160b = 1;
    await P10_73FA();
    await P10_766E();
  case 0x3D49:
    L8 = L8 + 1;
  case 0x3D55:
    if (L8 <= 6) { pc = 0x38D9; continue; }
    L4 = L4 + 1;
  case 0x3D78:
    if (L4 <= L14) { pc = 0x2EC3; continue; }
    await SCHRIFT(0, 700, 0, 32, 0, 1);
    COLOR(0);
    if (g.Spielerzahl !== 1) { pc = 0x3DD7; continue; }
    if (g.v160b !== 0) { pc = 0x3E1A; continue; }
    TEXT(L10 + 40, 330, "Kein Ereignis !");
    pc = 0x3E1A; continue;
  case 0x3DD7:
    if (g.Spielerzahl !== 2) { pc = 0x3E1A; continue; }
    if (g.v160b !== 0) { pc = 0x3E1A; continue; }
    TEXT(L10 + 20, 170, "Kein Ereignis !");
    TEXT(L10 + 20, 590, "Kein Ereignis !");
  case 0x3E1A:
    L4 = 0;
    L2 = 0;
    L8 = 0;
    L6 = 0;
    g.v160b = 0;
    return;
  default: throw new Error("Sprungziel " + pc);
  }
}
async function KRAFTVERLUST() {
  let pc = 0;
  for (;;) switch (pc) {
  case 0:
    g.v13a0 = 0;
    g.v1570 = 0;
    g.v1572 = 0;
    g.v1574 = 0;
    g.v13a0 = 1;
    pc = 0x3E7B; continue;
  case 0x3E4B:
    if (g.Verteidiger[g.v138c][g.v13a0][2] !== 1) { pc = 0x3E6E; continue; }
    g.v1570 = g.v1570 + 1;
    if ((g.v1570 + 1) !== 0) { pc = 0x3E6E; continue; }
    g.v1572 = g.v1572 + 1;
  case 0x3E6E:
    g.v13a0 = g.v13a0 + 1;
  case 0x3E7B:
    if (g.v13a0 <= 6) { pc = 0x3E4B; continue; }
    await KRAFTVERLUST_WERT();
    g.v13a0 = 1;
    pc = 0x3F13; continue;
  case 0x3E98:
    if (g.Verteidiger[g.v138c][g.v13a0][2] !== 1) { pc = 0x3F06; continue; }
    g.Verteidiger[g.v138c][g.v13a0][13] = g.Verteidiger[g.v138c][g.v13a0][13] - g.v1574;
    if (g.Verteidiger[g.v138c][g.v13a0][13] >= 51) { pc = 0x3F06; continue; }
    g.Verteidiger[g.v138c][g.v13a0][13] = 50;
  case 0x3F06:
    g.v13a0 = g.v13a0 + 1;
  case 0x3F13:
    if (g.v13a0 <= 6) { pc = 0x3E98; continue; }
    g.v1570 = 0;
    g.v1572 = 0;
    g.v1574 = 0;
    g.v13a0 = 1;
    pc = 0x3F6D; continue;
  case 0x3F3D:
    if (g.Mittelfeld[g.v138c][g.v13a0][2] !== 1) { pc = 0x3F60; continue; }
    g.v1570 = g.v1570 + 1;
    if ((g.v1570 + 1) !== 0) { pc = 0x3F60; continue; }
    g.v1572 = g.v1572 + 1;
  case 0x3F60:
    g.v13a0 = g.v13a0 + 1;
  case 0x3F6D:
    if (g.v13a0 <= 6) { pc = 0x3F3D; continue; }
    await KRAFTVERLUST_WERT();
    g.v13a0 = 1;
    pc = 0x4005; continue;
  case 0x3F8A:
    if (g.Mittelfeld[g.v138c][g.v13a0][2] !== 1) { pc = 0x3FF8; continue; }
    g.Mittelfeld[g.v138c][g.v13a0][13] = g.Mittelfeld[g.v138c][g.v13a0][13] - g.v1574;
    if (g.Mittelfeld[g.v138c][g.v13a0][13] >= 51) { pc = 0x3FF8; continue; }
    g.Mittelfeld[g.v138c][g.v13a0][13] = 50;
  case 0x3FF8:
    g.v13a0 = g.v13a0 + 1;
  case 0x4005:
    if (g.v13a0 <= 6) { pc = 0x3F8A; continue; }
    g.v1570 = 0;
    g.v1572 = 0;
    g.v13a0 = 1;
    pc = 0x4059; continue;
  case 0x4029:
    if (g.Stuermer[g.v138c][g.v13a0][2] !== 1) { pc = 0x404C; continue; }
    g.v1570 = g.v1570 + 1;
    if ((g.v1570 + 1) !== 0) { pc = 0x404C; continue; }
    g.v1572 = g.v1572 + 1;
  case 0x404C:
    g.v13a0 = g.v13a0 + 1;
  case 0x4059:
    if (g.v13a0 <= 6) { pc = 0x4029; continue; }
    await KRAFTVERLUST_WERT();
    g.v13a0 = 1;
    pc = 0x40F1; continue;
  case 0x4076:
    if (g.Stuermer[g.v138c][g.v13a0][2] !== 1) { pc = 0x40E4; continue; }
    g.Stuermer[g.v138c][g.v13a0][13] = g.Stuermer[g.v138c][g.v13a0][13] - g.v1574;
    if (g.Stuermer[g.v138c][g.v13a0][13] >= 51) { pc = 0x40E4; continue; }
    g.Stuermer[g.v138c][g.v13a0][13] = 50;
  case 0x40E4:
    g.v13a0 = g.v13a0 + 1;
  case 0x40F1:
    if (g.v13a0 <= 6) { pc = 0x4076; continue; }
    g.v1574 = 0;
    g.v1570 = 0;
    g.v1572 = 0;
    g.v13a0 = 0;
    return;
  default: throw new Error("Sprungziel " + pc);
  }
}
async function KRAFTVERLUST_WERT() {
  let pc = 0;
  for (;;) switch (pc) {
  case 0:
    if (g.Spielstufe !== 1) { pc = 0x414E; continue; }
    g.v1574 = TRUNC(RANDOM(5, 475458) + 3);
    pc = 0x4192; continue;
  case 0x414E:
    if (g.Spielstufe !== 2) { pc = 0x417C; continue; }
    g.v1574 = TRUNC(RANDOM(4, 475504) + 2);
    pc = 0x4192; continue;
  case 0x417C:
    if (g.Spielstufe !== 3) { pc = 0x4192; continue; }
    g.v1574 = 0;
  case 0x4192:
    return;
  default: throw new Error("Sprungziel " + pc);
  }
}
async function ERHOLUNG_WERT() {
  let pc = 0;
  for (;;) switch (pc) {
  case 0:
    if (g.Spielstufe >= 3) { pc = 0x41B0; continue; }
    g.v1578 = 5;
    pc = 0x41C7; continue;
  case 0x41B0:
    if (g.Spielstufe < 3) { pc = 0x41C7; continue; }
    g.v1578 = 0;
  case 0x41C7:
    return;
  default: throw new Error("Sprungziel " + pc);
  }
}
async function ERHOLUNG() {
  let pc = 0;
  for (;;) switch (pc) {
  case 0:
    g.v13a0 = 0;
    g.v1578 = 0;
    await ERHOLUNG_WERT();
    g.v13a0 = 1;
    pc = 0x425C; continue;
  case 0x41E4:
    if (g.Verteidiger[g.v138c][g.v13a0][2] !== 0) { pc = 0x424F; continue; }
    g.Verteidiger[g.v138c][g.v13a0][13] = g.Verteidiger[g.v138c][g.v13a0][13] + g.v1578;
    if (g.Verteidiger[g.v138c][g.v13a0][13] < 100) { pc = 0x424F; continue; }
    g.Verteidiger[g.v138c][g.v13a0][13] = 100;
  case 0x424F:
    g.v13a0 = g.v13a0 + 1;
  case 0x425C:
    if (g.v13a0 <= 6) { pc = 0x41E4; continue; }
    g.v13a0 = 1;
    pc = 0x42F2; continue;
  case 0x427A:
    if (g.Mittelfeld[g.v138c][g.v13a0][2] !== 0) { pc = 0x42E5; continue; }
    g.Mittelfeld[g.v138c][g.v13a0][13] = g.Mittelfeld[g.v138c][g.v13a0][13] + g.v1578;
    if (g.Mittelfeld[g.v138c][g.v13a0][13] < 100) { pc = 0x42E5; continue; }
    g.Mittelfeld[g.v138c][g.v13a0][13] = 100;
  case 0x42E5:
    g.v13a0 = g.v13a0 + 1;
  case 0x42F2:
    if (g.v13a0 <= 6) { pc = 0x427A; continue; }
    g.v13a0 = 1;
    pc = 0x4388; continue;
  case 0x4310:
    if (g.Stuermer[g.v138c][g.v13a0][2] !== 0) { pc = 0x437B; continue; }
    g.Stuermer[g.v138c][g.v13a0][13] = g.Stuermer[g.v138c][g.v13a0][13] + g.v1578;
    if (g.Stuermer[g.v138c][g.v13a0][13] < 100) { pc = 0x437B; continue; }
    g.Stuermer[g.v138c][g.v13a0][13] = 100;
  case 0x437B:
    g.v13a0 = g.v13a0 + 1;
  case 0x4388:
    if (g.v13a0 <= 6) { pc = 0x4310; continue; }
    g.v13a0 = 0;
    g.v1578 = 0;
    return;
  default: throw new Error("Sprungziel " + pc);
  }
}
async function EINSAETZE_VERTRAEGE() {
  let L2 = 0, L4 = 0, L6 = 0, L8 = 0, Lc = 0;
  let pc = 0;
  for (;;) switch (pc) {
  case 0:
    Lc = g.Spielerzahl;
    L4 = 1;
    pc = 0x48D0; continue;
  case 0x43CA:
    L8 = 1;
    pc = 0x44E5; continue;
  case 0x43D1:
    if (g.Torhueter[L4][L8][2] !== 1) { pc = 0x4404; continue; }
    g.Torhueter[L4][L8][9] = g.Torhueter[L4][L8][9] + 1;
  case 0x4404:
    if (g.Torhueter[L4][L8][3] >= 1) { pc = 0x441F; continue; }
    pc = 0x44D9; continue;
  case 0x441F:
    g.Torhueter[L4][L8][3] = g.Torhueter[L4][L8][3] - 1;
    if (g.Torhueter[L4][L8][3] === 0) g.Torhueter[L4][L8][10] = 0;
    if (!((g.Torhueter[L4][L8][2] === 1) && (g.Torhueter[L4][L8][3] === 0))) { pc = 0x44D9; continue; }
    g.AnzahlAufgestellt[L4] = g.AnzahlAufgestellt[L4] - 1;
    g.AbwehrSumme[L4] = g.AbwehrSumme[L4] - g.Torhueter[L4][L8][1];
    g.Torhueter[L4][L8][2] = 0;
    g.Torhueter[L4][L8][10] = 0;
  case 0x44D9:
    L8 = L8 + 1;
  case 0x44E5:
    if (L8 <= 2) { pc = 0x43D1; continue; }
    L8 = 1;
    pc = 0x4617; continue;
  case 0x4503:
    if (g.Verteidiger[L4][L8][2] !== 1) { pc = 0x4536; continue; }
    g.Verteidiger[L4][L8][9] = g.Verteidiger[L4][L8][9] + 1;
  case 0x4536:
    if (g.Verteidiger[L4][L8][3] >= 1) { pc = 0x4551; continue; }
    pc = 0x460B; continue;
  case 0x4551:
    g.Verteidiger[L4][L8][3] = g.Verteidiger[L4][L8][3] - 1;
    if (g.Verteidiger[L4][L8][3] === 0) g.Verteidiger[L4][L8][10] = 0;
    if (!((g.Verteidiger[L4][L8][2] === 1) && (g.Verteidiger[L4][L8][3] === 0))) { pc = 0x460B; continue; }
    g.AnzahlAufgestellt[L4] = g.AnzahlAufgestellt[L4] - 1;
    g.AbwehrSumme[L4] = g.AbwehrSumme[L4] - g.Verteidiger[L4][L8][1];
    g.Verteidiger[L4][L8][2] = 0;
    g.Verteidiger[L4][L8][10] = 0;
  case 0x460B:
    L8 = L8 + 1;
  case 0x4617:
    if (L8 <= 6) { pc = 0x4503; continue; }
    L8 = 1;
    pc = 0x4749; continue;
  case 0x4635:
    if (g.Mittelfeld[L4][L8][2] !== 1) { pc = 0x4668; continue; }
    g.Mittelfeld[L4][L8][9] = g.Mittelfeld[L4][L8][9] + 1;
  case 0x4668:
    if (g.Mittelfeld[L4][L8][3] >= 1) { pc = 0x4683; continue; }
    pc = 0x473D; continue;
  case 0x4683:
    g.Mittelfeld[L4][L8][3] = g.Mittelfeld[L4][L8][3] - 1;
    if (g.Mittelfeld[L4][L8][3] === 0) g.Mittelfeld[L4][L8][10] = 0;
    if (!((g.Mittelfeld[L4][L8][2] === 1) && (g.Mittelfeld[L4][L8][3] === 0))) { pc = 0x473D; continue; }
    g.AnzahlAufgestellt[L4] = g.AnzahlAufgestellt[L4] - 1;
    g.AbwehrSumme[L4] = g.AbwehrSumme[L4] - g.Mittelfeld[L4][L8][1];
    g.Mittelfeld[L4][L8][2] = 0;
    g.Mittelfeld[L4][L8][10] = 0;
  case 0x473D:
    L8 = L8 + 1;
  case 0x4749:
    if (L8 <= 6) { pc = 0x4635; continue; }
    L8 = 1;
    pc = 0x487B; continue;
  case 0x4767:
    if (g.Stuermer[L4][L8][2] !== 1) { pc = 0x479A; continue; }
    g.Stuermer[L4][L8][9] = g.Stuermer[L4][L8][9] + 1;
  case 0x479A:
    if (g.Stuermer[L4][L8][3] >= 1) { pc = 0x47B5; continue; }
    pc = 0x486F; continue;
  case 0x47B5:
    g.Stuermer[L4][L8][3] = g.Stuermer[L4][L8][3] - 1;
    if (g.Stuermer[L4][L8][3] === 0) g.Stuermer[L4][L8][10] = 0;
    if (!((g.Stuermer[L4][L8][2] === 1) && (g.Stuermer[L4][L8][3] === 0))) { pc = 0x486F; continue; }
    g.AnzahlAufgestellt[L4] = g.AnzahlAufgestellt[L4] - 1;
    g.SturmSumme[L4] = g.SturmSumme[L4] - g.Stuermer[L4][L8][1];
    g.Stuermer[L4][L8][2] = 0;
    g.Stuermer[L4][L8][10] = 0;
  case 0x486F:
    L8 = L8 + 1;
  case 0x487B:
    if (L8 <= 6) { pc = 0x4767; continue; }
    if (g.Trainer[L4][1][3] < 1) { pc = 0x48C4; continue; }
    g.Trainer[L4][1][3] = g.Trainer[L4][1][3] - 1; if (g.Trainer[L4][1][3] === 0) g.Trainer[L4][1][10] = 0;
  case 0x48C4:
    L4 = L4 + 1;
  case 0x48D0:
    if (L4 <= Lc) { pc = 0x43CA; continue; }
    L4 = 0;
    L2 = 0;
    L8 = 0;
    L6 = 0;
    return;
  default: throw new Error("Sprungziel " + pc);
  }
}
async function KARTEN_VERLETZUNGEN() {
  let pc = 0;
  for (;;) switch (pc) {
  case 0:
    if (g.Spielerzahl !== 1) { pc = 0x4947; continue; }
    PBOX(600, 510, 1415, 830);
    COLOR(g.FarbeDunkelrot);
    await SCHRIFT(0, 700, 0, 48, 0, 1);
    TEXT(720, 530, "Karten und Verletzungen");
  case 0x4947:
    await SCHRIFT(0, 700, 0, 28, 0, 1);
    COLOR(0);
    g.v157c = 1;
    pc = 0x60E3; continue;
  case 0x4967:
    g.v162f = 0;
    g.Zufall = TRUNC(RANDOM(9 - g.v1619, 477595)) + 1;
    if (g.Zufall === 1) { pc = 0x49AC; continue; }
    pc = 0x60D6; continue;
  case 0x49AC:
    if (HI(g.Zufall) === 0) { pc = 0x49B6; continue; }
    pc = 0x60D6; continue;
  case 0x49B6:
    if (g.Spielerzahl !== 1) { pc = 0x49EA; continue; }
    g.v1378 = g.v1378 + 1;
    g.v1580 = 820;
    g.v1582 = 0;
    g.v1584 = 560;
    g.v1586 = 0;
    g.v1588 = g.v1378;
    g.v158a = HI(g.v1378);
    pc = 0x4A5C; continue;
  case 0x49EA:
    if (g.v138c !== 1) { pc = 0x4A24; continue; }
    g.v1378 = g.v1378 + 1;
    g.v1580 = 770;
    g.v1582 = 0;
    g.v1584 = 112;
    g.v1586 = 0;
    g.v1588 = g.v1378;
    g.v158a = HI(g.v1378);
    pc = 0x4A5C; continue;
  case 0x4A24:
    if (g.v138c !== 2) { pc = 0x4A5C; continue; }
    g.v137c = g.v137c + 1;
    g.v1580 = 770;
    g.v1582 = 0;
    g.v1584 = 537;
    g.v1586 = 0;
    g.v1588 = g.v137c;
    g.v158a = HI(g.v137c);
  case 0x4A5C:
    g.Zufall = TRUNC(RANDOM(15, 477822)) + 1;
    if (g.Zufall === 1) { pc = 0x4A8F; continue; }
    pc = 0x4E71; continue;
  case 0x4A8F:
    if (HI(g.Zufall) === 0) { pc = 0x4A99; continue; }
    pc = 0x4E71; continue;
  case 0x4A99:
    g.v13a0 = 1;
    pc = 0x4E56; continue;
  case 0x4AA0:
    if (g.Torhueter[g.v138c][g.v13a0][2] === 1) { pc = 0x4AB8; continue; }
    pc = 0x4E49; continue;
  case 0x4AB8:
    if (HI(g.Torhueter[g.v138c][g.v13a0][2]) === 0) { pc = 0x4ABF; continue; }
    pc = 0x4E49; continue;
  case 0x4ABF:
    if (g.v157c < 3) { pc = 0x4AD1; continue; }
    pc = 0x4B6D; continue;
  case 0x4AD1:
    g.Torhueter[g.v138c][g.v13a0][4] = g.Torhueter[g.v138c][g.v13a0][4] + 1;
    if (!((g.Torhueter[g.v138c][g.v13a0][4] === 15) || ((g.Torhueter[g.v138c][g.v13a0][4] === 10) || (g.Torhueter[g.v138c][g.v13a0][4] === 5)))) { pc = 0x4BB0; continue; }
    g.Torhueter[g.v138c][g.v13a0][7] = 1;
    pc = 0x4BB0; continue;
  case 0x4B6D:
    if (g.v157c >= 5) { pc = 0x4BB2; continue; }
    g.Torhueter[g.v138c][g.v13a0][5] = g.Torhueter[g.v138c][g.v13a0][5] + 1;
    g.Torhueter[g.v138c][g.v13a0][7] = 1;
  case 0x4BB0:
    pc = 0x4BFD; continue;
  case 0x4BB2:
    if (g.v157c >= 7) { pc = 0x4BFF; continue; }
    await SPERRDAUER();
    g.Torhueter[g.v138c][g.v13a0][5] = g.Torhueter[g.v138c][g.v13a0][5] + 1;
    g.Torhueter[g.v138c][g.v13a0][7] = g.Zufall;
  case 0x4BFD:
    pc = 0x4C4A; continue;
  case 0x4BFF:
    if (g.v157c >= 9) { pc = 0x4C4A; continue; }
    await SPERRDAUER();
    g.Torhueter[g.v138c][g.v13a0][6] = g.Torhueter[g.v138c][g.v13a0][6] + 1;
    g.Torhueter[g.v138c][g.v13a0][7] = g.Zufall;
  case 0x4C4A:
    if (g.v157c >= 3) { pc = 0x4CC5; continue; }
    TEXT(g.v1580, (g.v1588 * 26) + g.v1584, "Gelb    :" + TRIM$(g.A1db0$[g.v138c][g.v13a0]) + " (" + STR$(g.Torhueter[g.v138c][g.v13a0][4]) + ")");
    pc = 0x4D3E; continue;
  case 0x4CC5:
    if (g.v157c >= 5) { pc = 0x4D40; continue; }
    TEXT(g.v1580, (g.v1588 * 26) + g.v1584, "Gelb/Rot:" + TRIM$(g.A1db0$[g.v138c][g.v13a0]) + " (" + STR$(g.Torhueter[g.v138c][g.v13a0][5]) + ")");
  case 0x4D3E:
    pc = 0x4DB9; continue;
  case 0x4D40:
    if (g.v157c >= 7) { pc = 0x4DBB; continue; }
    TEXT(g.v1580, (g.v1588 * 26) + g.v1584, "Rot     :" + TRIM$(g.A1db0$[g.v138c][g.v13a0]) + " (" + STR$(g.Torhueter[g.v138c][g.v13a0][5]) + ")");
  case 0x4DB9:
    pc = 0x4E34; continue;
  case 0x4DBB:
    if (g.v157c >= 9) { pc = 0x4E34; continue; }
    TEXT(g.v1580, (g.v1588 * 26) + g.v1584, "Verletzt:" + TRIM$(g.A1db0$[g.v138c][g.v13a0]) + " (" + STR$(g.Torhueter[g.v138c][g.v13a0][6]) + ")");
  case 0x4E34:
    g.Torhueter[g.v138c][g.v13a0][2] = 0;
  case 0x4E49:
    g.v13a0 = g.v13a0 + 1;
  case 0x4E56:
    if (g.v13a0 <= 2) { pc = 0x4AA0; continue; }
    pc = 0x60D6; continue;
  case 0x4E71:
    if (g.Zufall >= 11) { pc = 0x4E83; continue; }
    pc = 0x5497; continue;
  case 0x4E83:
    g.v162f = 0;
    g.v13a0 = 1;
    pc = 0x4EB8; continue;
  case 0x4E8E:
    if (g.Verteidiger[g.v138c][g.v13a0][2] !== 1) { pc = 0x4EAB; continue; }
    g.v162f = g.v162f + 1;
  case 0x4EAB:
    g.v13a0 = g.v13a0 + 1;
  case 0x4EB8:
    if (g.v13a0 <= 6) { pc = 0x4E8E; continue; }
    if (g.v162f > 0) { pc = 0x4ED6; continue; }
    pc = 0x5470; continue;
  case 0x4ED6:
    g.Zufall = TRUNC(RANDOM(g.v162f, 478976)) + 1;
    g.v162f = 0;
    g.v13a0 = 1;
    pc = 0x5456; continue;
  case 0x4F13:
    if (g.Verteidiger[g.v138c][g.v13a0][2] === 1) { pc = 0x4F2B; continue; }
    pc = 0x5449; continue;
  case 0x4F2B:
    if (HI(g.Verteidiger[g.v138c][g.v13a0][2]) === 0) { pc = 0x4F32; continue; }
    pc = 0x5449; continue;
  case 0x4F32:
    g.v162f = g.v162f + 1;
    if ((g.v162f ^ g.Zufall) === 0) { pc = 0x4F4B; continue; }
    pc = 0x5449; continue;
  case 0x4F4B:
    if (g.v157c < 3) { pc = 0x4F5D; continue; }
    pc = 0x501B; continue;
  case 0x4F5D:
    g.Verteidiger[g.v138c][g.v13a0][4] = g.Verteidiger[g.v138c][g.v13a0][4] + 1;
    if (!((g.Verteidiger[g.v138c][g.v13a0][4] === 15) || ((g.Verteidiger[g.v138c][g.v13a0][4] === 10) || (g.Verteidiger[g.v138c][g.v13a0][4] === 5)))) { pc = 0x5019; continue; }
    g.Verteidiger[g.v138c][g.v13a0][7] = 1;
    g.Verteidiger[g.v138c][g.v13a0][12] = g.Verteidiger[g.v138c][g.v13a0][12] - 5;
  case 0x5019:
    pc = 0x5080; continue;
  case 0x501B:
    if (g.v157c >= 5) { pc = 0x5083; continue; }
    g.Verteidiger[g.v138c][g.v13a0][5] = g.Verteidiger[g.v138c][g.v13a0][5] + 1;
    g.Verteidiger[g.v138c][g.v13a0][7] = 1;
    g.Verteidiger[g.v138c][g.v13a0][12] = g.Verteidiger[g.v138c][g.v13a0][12] - 5;
  case 0x5080:
    pc = 0x524A; continue;
  case 0x5083:
    if (g.v157c < 7) { pc = 0x5095; continue; }
    pc = 0x5144; continue;
  case 0x5095:
    await SPERRDAUER();
    g.Verteidiger[g.v138c][g.v13a0][5] = g.Verteidiger[g.v138c][g.v13a0][5] + 1;
    g.Verteidiger[g.v138c][g.v13a0][7] = g.Zufall;
    if (g.Saison[1] < 11) { pc = 0x5113; continue; }
    g.Verteidiger[g.v138c][g.v13a0][12] = g.Verteidiger[g.v138c][g.v13a0][12] - (g.Zufall * 8);
    pc = 0x5141; continue;
  case 0x5113:
    g.Verteidiger[g.v138c][g.v13a0][12] = g.Verteidiger[g.v138c][g.v13a0][12] - (g.Zufall * 5);
  case 0x5141:
    pc = 0x524A; continue;
  case 0x5144:
    if (g.v157c < 9) { pc = 0x5156; continue; }
    pc = 0x524A; continue;
  case 0x5156:
    await SPERRDAUER();
    g.Verteidiger[g.v138c][g.v13a0][6] = g.Verteidiger[g.v138c][g.v13a0][6] + 1;
    g.Verteidiger[g.v138c][g.v13a0][7] = g.Zufall;
    if (g.Saison[1] < 11) { pc = 0x51D7; continue; }
    g.Verteidiger[g.v138c][g.v13a0][12] = g.Verteidiger[g.v138c][g.v13a0][12] - (g.Zufall * 13);
    pc = 0x524A; continue;
  case 0x51D7:
    if (g.Saison[1] < 9) { pc = 0x521C; continue; }
    g.Verteidiger[g.v138c][g.v13a0][12] = g.Verteidiger[g.v138c][g.v13a0][12] - (g.Zufall * 12);
    pc = 0x524A; continue;
  case 0x521C:
    g.Verteidiger[g.v138c][g.v13a0][12] = g.Verteidiger[g.v138c][g.v13a0][12] - (g.Zufall * 10);
  case 0x524A:
    if (g.v157c >= 3) { pc = 0x52C5; continue; }
    TEXT(g.v1580, (g.v1588 * 26) + g.v1584, "Gelb    :" + TRIM$(g.A1dc0$[g.v138c][g.v13a0]) + " (" + STR$(g.Verteidiger[g.v138c][g.v13a0][4]) + ")");
    pc = 0x533E; continue;
  case 0x52C5:
    if (g.v157c >= 5) { pc = 0x5340; continue; }
    TEXT(g.v1580, (g.v1588 * 26) + g.v1584, "Gelb/Rot:" + TRIM$(g.A1dc0$[g.v138c][g.v13a0]) + " (" + STR$(g.Verteidiger[g.v138c][g.v13a0][5]) + ")");
  case 0x533E:
    pc = 0x53B9; continue;
  case 0x5340:
    if (g.v157c >= 7) { pc = 0x53BB; continue; }
    TEXT(g.v1580, (g.v1588 * 26) + g.v1584, "Rot     :" + TRIM$(g.A1dc0$[g.v138c][g.v13a0]) + " (" + STR$(g.Verteidiger[g.v138c][g.v13a0][5]) + ")");
  case 0x53B9:
    pc = 0x5434; continue;
  case 0x53BB:
    if (g.v157c >= 9) { pc = 0x5434; continue; }
    TEXT(g.v1580, (g.v1588 * 26) + g.v1584, "Verletzt:" + TRIM$(g.A1dc0$[g.v138c][g.v13a0]) + " (" + STR$(g.Verteidiger[g.v138c][g.v13a0][6]) + ")");
  case 0x5434:
    g.Verteidiger[g.v138c][g.v13a0][2] = 0;
  case 0x5449:
    g.v13a0 = g.v13a0 + 1;
  case 0x5456:
    if (g.v13a0 <= 6) { pc = 0x4F13; continue; }
    pc = 0x5494; continue;
  case 0x5470:
    if (g.v138c !== 1) { pc = 0x548A; continue; }
    g.v1378 = g.v1378 - 1;
    pc = 0x5494; continue;
  case 0x548A:
    g.v137c = g.v137c - 1;
  case 0x5494:
    pc = 0x60D6; continue;
  case 0x5497:
    if (g.Zufall >= 6) { pc = 0x54A9; continue; }
    pc = 0x5AB8; continue;
  case 0x54A9:
    g.v13a0 = 1;
    pc = 0x54D9; continue;
  case 0x54AF:
    if (g.Mittelfeld[g.v138c][g.v13a0][2] !== 1) { pc = 0x54CC; continue; }
    g.v162f = g.v162f + 1;
  case 0x54CC:
    g.v13a0 = g.v13a0 + 1;
  case 0x54D9:
    if (g.v13a0 <= 6) { pc = 0x54AF; continue; }
    if (g.v162f > 0) { pc = 0x54F7; continue; }
    pc = 0x5A91; continue;
  case 0x54F7:
    g.Zufall = TRUNC(RANDOM(g.v162f, 480545)) + 1;
    g.v162f = 0;
    g.v13a0 = 1;
    pc = 0x5A77; continue;
  case 0x5534:
    if (g.Mittelfeld[g.v138c][g.v13a0][2] === 1) { pc = 0x554C; continue; }
    pc = 0x5A6A; continue;
  case 0x554C:
    if (HI(g.Mittelfeld[g.v138c][g.v13a0][2]) === 0) { pc = 0x5553; continue; }
    pc = 0x5A6A; continue;
  case 0x5553:
    g.v162f = g.v162f + 1;
    if ((g.v162f ^ g.Zufall) === 0) { pc = 0x556C; continue; }
    pc = 0x5A6A; continue;
  case 0x556C:
    if (g.v157c < 3) { pc = 0x557E; continue; }
    pc = 0x563C; continue;
  case 0x557E:
    g.Mittelfeld[g.v138c][g.v13a0][4] = g.Mittelfeld[g.v138c][g.v13a0][4] + 1;
    if (!((g.Mittelfeld[g.v138c][g.v13a0][4] === 15) || ((g.Mittelfeld[g.v138c][g.v13a0][4] === 10) || (g.Mittelfeld[g.v138c][g.v13a0][4] === 5)))) { pc = 0x563A; continue; }
    g.Mittelfeld[g.v138c][g.v13a0][7] = 1;
    g.Mittelfeld[g.v138c][g.v13a0][12] = g.Mittelfeld[g.v138c][g.v13a0][12] - 5;
  case 0x563A:
    pc = 0x56A1; continue;
  case 0x563C:
    if (g.v157c >= 5) { pc = 0x56A4; continue; }
    g.Mittelfeld[g.v138c][g.v13a0][5] = g.Mittelfeld[g.v138c][g.v13a0][5] + 1;
    g.Mittelfeld[g.v138c][g.v13a0][7] = 1;
    g.Mittelfeld[g.v138c][g.v13a0][12] = g.Mittelfeld[g.v138c][g.v13a0][12] - 5;
  case 0x56A1:
    pc = 0x586B; continue;
  case 0x56A4:
    if (g.v157c < 7) { pc = 0x56B6; continue; }
    pc = 0x5765; continue;
  case 0x56B6:
    await SPERRDAUER();
    g.Mittelfeld[g.v138c][g.v13a0][5] = g.Mittelfeld[g.v138c][g.v13a0][5] + 1;
    g.Mittelfeld[g.v138c][g.v13a0][7] = g.Zufall;
    if (g.Saison[1] < 11) { pc = 0x5734; continue; }
    g.Mittelfeld[g.v138c][g.v13a0][12] = g.Mittelfeld[g.v138c][g.v13a0][12] - (g.Zufall * 8);
    pc = 0x5762; continue;
  case 0x5734:
    g.Mittelfeld[g.v138c][g.v13a0][12] = g.Mittelfeld[g.v138c][g.v13a0][12] - (g.Zufall * 5);
  case 0x5762:
    pc = 0x586B; continue;
  case 0x5765:
    if (g.v157c < 9) { pc = 0x5777; continue; }
    pc = 0x586B; continue;
  case 0x5777:
    await SPERRDAUER();
    g.Mittelfeld[g.v138c][g.v13a0][6] = g.Mittelfeld[g.v138c][g.v13a0][6] + 1;
    g.Mittelfeld[g.v138c][g.v13a0][7] = g.Zufall;
    if (g.Saison[1] < 11) { pc = 0x57F8; continue; }
    g.Mittelfeld[g.v138c][g.v13a0][12] = g.Mittelfeld[g.v138c][g.v13a0][12] - (g.Zufall * 13);
    pc = 0x586B; continue;
  case 0x57F8:
    if (g.Saison[1] < 9) { pc = 0x583D; continue; }
    g.Mittelfeld[g.v138c][g.v13a0][12] = g.Mittelfeld[g.v138c][g.v13a0][12] - (g.Zufall * 12);
    pc = 0x586B; continue;
  case 0x583D:
    g.Mittelfeld[g.v138c][g.v13a0][12] = g.Mittelfeld[g.v138c][g.v13a0][12] - (g.Zufall * 10);
  case 0x586B:
    if (g.v157c >= 3) { pc = 0x58E6; continue; }
    TEXT(g.v1580, (g.v1588 * 26) + g.v1584, "Gelb    :" + TRIM$(g.A1dd0$[g.v138c][g.v13a0]) + " (" + STR$(g.Mittelfeld[g.v138c][g.v13a0][4]) + ")");
    pc = 0x595F; continue;
  case 0x58E6:
    if (g.v157c >= 5) { pc = 0x5961; continue; }
    TEXT(g.v1580, (g.v1588 * 26) + g.v1584, "Gelb/Rot:" + TRIM$(g.A1dd0$[g.v138c][g.v13a0]) + " (" + STR$(g.Mittelfeld[g.v138c][g.v13a0][5]) + ")");
  case 0x595F:
    pc = 0x59DA; continue;
  case 0x5961:
    if (g.v157c >= 7) { pc = 0x59DC; continue; }
    TEXT(g.v1580, (g.v1588 * 26) + g.v1584, "Rot     :" + TRIM$(g.A1dd0$[g.v138c][g.v13a0]) + " (" + STR$(g.Mittelfeld[g.v138c][g.v13a0][5]) + ")");
  case 0x59DA:
    pc = 0x5A55; continue;
  case 0x59DC:
    if (g.v157c >= 9) { pc = 0x5A55; continue; }
    TEXT(g.v1580, (g.v1588 * 26) + g.v1584, "Verletzt:" + TRIM$(g.A1dd0$[g.v138c][g.v13a0]) + " (" + STR$(g.Mittelfeld[g.v138c][g.v13a0][6]) + ")");
  case 0x5A55:
    g.Mittelfeld[g.v138c][g.v13a0][2] = 0;
  case 0x5A6A:
    g.v13a0 = g.v13a0 + 1;
  case 0x5A77:
    if (g.v13a0 <= 6) { pc = 0x5534; continue; }
    pc = 0x5AB5; continue;
  case 0x5A91:
    if (g.v138c !== 1) { pc = 0x5AAB; continue; }
    g.v1378 = g.v1378 - 1;
    pc = 0x5AB5; continue;
  case 0x5AAB:
    g.v137c = g.v137c - 1;
  case 0x5AB5:
    pc = 0x60D6; continue;
  case 0x5AB8:
    if (g.Zufall >= 2) { pc = 0x5ACA; continue; }
    pc = 0x60D6; continue;
  case 0x5ACA:
    g.v13a0 = 1;
    pc = 0x5AFA; continue;
  case 0x5AD0:
    if (g.Stuermer[g.v138c][g.v13a0][2] !== 1) { pc = 0x5AED; continue; }
    g.v162f = g.v162f + 1;
  case 0x5AED:
    g.v13a0 = g.v13a0 + 1;
  case 0x5AFA:
    if (g.v13a0 <= 6) { pc = 0x5AD0; continue; }
    if (g.v162f > 0) { pc = 0x5B18; continue; }
    pc = 0x60B2; continue;
  case 0x5B18:
    g.Zufall = TRUNC(RANDOM(g.v162f, 482114)) + 1;
    g.v162f = 0;
    g.v13a0 = 1;
    pc = 0x6098; continue;
  case 0x5B55:
    if (g.Stuermer[g.v138c][g.v13a0][2] === 1) { pc = 0x5B6D; continue; }
    pc = 0x608B; continue;
  case 0x5B6D:
    if (HI(g.Stuermer[g.v138c][g.v13a0][2]) === 0) { pc = 0x5B74; continue; }
    pc = 0x608B; continue;
  case 0x5B74:
    g.v162f = g.v162f + 1;
    if ((g.v162f ^ g.Zufall) === 0) { pc = 0x5B8D; continue; }
    pc = 0x608B; continue;
  case 0x5B8D:
    if (g.v157c < 3) { pc = 0x5B9F; continue; }
    pc = 0x5C5D; continue;
  case 0x5B9F:
    g.Stuermer[g.v138c][g.v13a0][4] = g.Stuermer[g.v138c][g.v13a0][4] + 1;
    if (!((g.Stuermer[g.v138c][g.v13a0][4] === 15) || ((g.Stuermer[g.v138c][g.v13a0][4] === 10) || (g.Stuermer[g.v138c][g.v13a0][4] === 5)))) { pc = 0x5C5B; continue; }
    g.Stuermer[g.v138c][g.v13a0][7] = 1;
    g.Stuermer[g.v138c][g.v13a0][12] = g.Stuermer[g.v138c][g.v13a0][12] - 5;
  case 0x5C5B:
    pc = 0x5CC2; continue;
  case 0x5C5D:
    if (g.v157c >= 5) { pc = 0x5CC5; continue; }
    g.Stuermer[g.v138c][g.v13a0][5] = g.Stuermer[g.v138c][g.v13a0][5] + 1;
    g.Stuermer[g.v138c][g.v13a0][7] = 1;
    g.Stuermer[g.v138c][g.v13a0][12] = g.Stuermer[g.v138c][g.v13a0][12] - 5;
  case 0x5CC2:
    pc = 0x5E8C; continue;
  case 0x5CC5:
    if (g.v157c < 7) { pc = 0x5CD7; continue; }
    pc = 0x5D86; continue;
  case 0x5CD7:
    await SPERRDAUER();
    g.Stuermer[g.v138c][g.v13a0][5] = g.Stuermer[g.v138c][g.v13a0][5] + 1;
    g.Stuermer[g.v138c][g.v13a0][7] = g.Zufall;
    if (g.Saison[1] < 11) { pc = 0x5D55; continue; }
    g.Stuermer[g.v138c][g.v13a0][12] = g.Stuermer[g.v138c][g.v13a0][12] - (g.Zufall * 8);
    pc = 0x5D83; continue;
  case 0x5D55:
    g.Stuermer[g.v138c][g.v13a0][12] = g.Stuermer[g.v138c][g.v13a0][12] - (g.Zufall * 5);
  case 0x5D83:
    pc = 0x5E8C; continue;
  case 0x5D86:
    if (g.v157c < 9) { pc = 0x5D98; continue; }
    pc = 0x5E8C; continue;
  case 0x5D98:
    await SPERRDAUER();
    g.Stuermer[g.v138c][g.v13a0][6] = g.Stuermer[g.v138c][g.v13a0][6] + 1;
    g.Stuermer[g.v138c][g.v13a0][7] = g.Zufall;
    if (g.Saison[1] < 11) { pc = 0x5E19; continue; }
    g.Stuermer[g.v138c][g.v13a0][12] = g.Stuermer[g.v138c][g.v13a0][12] - (g.Zufall * 13);
    pc = 0x5E8C; continue;
  case 0x5E19:
    if (g.Saison[1] < 9) { pc = 0x5E5E; continue; }
    g.Stuermer[g.v138c][g.v13a0][12] = g.Stuermer[g.v138c][g.v13a0][12] - (g.Zufall * 12);
    pc = 0x5E8C; continue;
  case 0x5E5E:
    g.Stuermer[g.v138c][g.v13a0][12] = g.Stuermer[g.v138c][g.v13a0][12] - (g.Zufall * 10);
  case 0x5E8C:
    if (g.v157c >= 3) { pc = 0x5F07; continue; }
    TEXT(g.v1580, (g.v1588 * 26) + g.v1584, "Gelb    :" + TRIM$(g.A1de0$[g.v138c][g.v13a0]) + " (" + STR$(g.Stuermer[g.v138c][g.v13a0][4]) + ")");
    pc = 0x5F80; continue;
  case 0x5F07:
    if (g.v157c >= 5) { pc = 0x5F82; continue; }
    TEXT(g.v1580, (g.v1588 * 26) + g.v1584, "Gelb/Rot:" + TRIM$(g.A1de0$[g.v138c][g.v13a0]) + " (" + STR$(g.Stuermer[g.v138c][g.v13a0][5]) + ")");
  case 0x5F80:
    pc = 0x5FFB; continue;
  case 0x5F82:
    if (g.v157c >= 7) { pc = 0x5FFD; continue; }
    TEXT(g.v1580, (g.v1588 * 26) + g.v1584, "Rot     :" + TRIM$(g.A1de0$[g.v138c][g.v13a0]) + " (" + STR$(g.Stuermer[g.v138c][g.v13a0][5]) + ")");
  case 0x5FFB:
    pc = 0x6076; continue;
  case 0x5FFD:
    if (g.v157c >= 9) { pc = 0x6076; continue; }
    TEXT(g.v1580, (g.v1588 * 26) + g.v1584, "Verletzt:" + TRIM$(g.A1de0$[g.v138c][g.v13a0]) + " (" + STR$(g.Stuermer[g.v138c][g.v13a0][6]) + ")");
  case 0x6076:
    g.Stuermer[g.v138c][g.v13a0][2] = 0;
  case 0x608B:
    g.v13a0 = g.v13a0 + 1;
  case 0x6098:
    if (g.v13a0 <= 6) { pc = 0x5B55; continue; }
    pc = 0x60D6; continue;
  case 0x60B2:
    if (g.v138c !== 1) { pc = 0x60CC; continue; }
    g.v1378 = g.v1378 - 1;
    pc = 0x60D6; continue;
  case 0x60CC:
    g.v137c = g.v137c - 1;
  case 0x60D6:
    g.v157c = g.v157c + 1;
  case 0x60E3:
    if (g.v157c <= 7) { pc = 0x4967; continue; }
    COLOR(0);
    return;
  default: throw new Error("Sprungziel " + pc);
  }
}
async function SPERRDAUER() {
  let pc = 0;
  for (;;) switch (pc) {
  case 0:
    if (g.Spielweise[g.v138c] !== 2) { pc = 0x614E; continue; }
    g.Zufall = TRUNC(RANDOM(3, 483653)) + 1;
    pc = 0x619E; continue;
  case 0x614E:
    if (g.Spielweise[g.v138c] !== 1) { pc = 0x6193; continue; }
    g.Zufall = TRUNC(RANDOM(2, 483722)) + 1;
    pc = 0x619E; continue;
  case 0x6193:
    g.Zufall = 1;
  case 0x619E:
    return;
  default: throw new Error("Sprungziel " + pc);
  }
}
async function P7_61A0() {
  let pc = 0;
  for (;;) switch (pc) {
  case 0:
    g.v138c = 1;
    pc = 0x6217; continue;
  case 0x61A9:
    if (g.A1a00[g.v138c] < 4) { pc = 0x620A; continue; }
    g.A1a00[g.v138c] = g.A1a00[g.v138c] - 1;
    if (g.A1a00[g.v138c] !== 3) { pc = 0x620A; continue; }
    g.A1a00[g.v138c] = 0;
  case 0x620A:
    g.v138c = g.v138c + 1;
  case 0x6217:
    if (g.v138c <= 150) { pc = 0x61A9; continue; }
    return;
  default: throw new Error("Sprungziel " + pc);
  }
}
async function PUNKTE_VERGEBEN() {
  let L4 = 0;
  let pc = 0;
  for (;;) switch (pc) {
  case 0:
    g.v1360 = 1;
    pc = 0x62FE; continue;
  case 0x6238:
    L4 = 1;
    pc = 0x62DA; continue;
  case 0x623F:
    if (g.GegentoreTag[g.v1360][L4] >= g.ToreTag[g.v1360][L4]) { pc = 0x6289; continue; }
    g.Punkte[g.v1360][L4] = g.Punkte[g.v1360][L4] + 3;
    pc = 0x62CE; continue;
  case 0x6289:
    if ((g.GegentoreTag[g.v1360][L4] ^ g.ToreTag[g.v1360][L4]) !== 0) { pc = 0x62CE; continue; }
    g.Punkte[g.v1360][L4] = g.Punkte[g.v1360][L4] + 1;
  case 0x62CE:
    L4 = L4 + 1;
  case 0x62DA:
    if (L4 <= 16) { pc = 0x623F; continue; }
    g.v1360 = g.v1360 + 1;
  case 0x62FE:
    if (g.v1360 <= 4) { pc = 0x6238; continue; }
    return;
  default: throw new Error("Sprungziel " + pc);
  }
}
async function ZUSCHAUER_EINNAHMEN() {
  let pc = 0;
  for (;;) switch (pc) {
  case 0:
    ERASE("ZuschauerTag");
    g.ZuschauerTag = DIM([10, 16], 0, "ZuschauerTag");
    await SCHRIFT(0, 700, 0, 32, 0, 1);
    g.v1360 = 1;
    pc = 0x7435; continue;
  case 0x634A:
    g.v13e4 = (g.Spieltag * 16) - 16;
    g.v13ec = g.v13e4 + 16;
  case 0x6372:
    g.v13e4 = g.v13e4 + 1;
    g.HeimNr = TRUNC(VAL(g.Spielplan$[g.v13e4]));
    g.v13e4 = g.v13e4 + 1;
    g.GastNr = TRUNC(VAL(g.Spielplan$[g.v13e4]));
    if (g.Spieltag >= 2) { pc = 0x63EE; continue; }
    pc = 0x64B4; continue;
  case 0x63EE:
    g.v138c = 1;
    pc = 0x642F; continue;
  case 0x63F4:
    if (!(g.TabName$[g.v1360][g.v138c] === g.VereinName$[g.v1360][g.HeimNr])) { pc = 0x6422; continue; }
    g.v1628 = g.v138c;
  case 0x6422:
    g.v138c = g.v138c + 1;
  case 0x642F:
    if (g.v138c <= 16) { pc = 0x63F4; continue; }
    g.v138c = 1;
    pc = 0x6486; continue;
  case 0x6447:
    if (!(g.TabName$[g.v1360][g.v138c] === g.VereinName$[g.v1360][g.GastNr])) { pc = 0x6479; continue; }
    g.v14b0 = g.v138c;
  case 0x6479:
    g.v138c = g.v138c + 1;
  case 0x6486:
    if (g.v138c <= 16) { pc = 0x6447; continue; }
    g.v158c = g.v14b0 + g.v1628;
    pc = 0x64CC; continue;
  case 0x64B4:
    g.v158c = 8;
    g.v1628 = 0;
    g.v14b0 = 0;
  case 0x64CC:
    if (!((g.Eintritt[1] >= 31) && ((((g.v158c >= 15) && (g.v1360 === 1)) && (g.v158c < 26)) && (g.VereinName$[g.v1360][g.HeimNr] === g.SpielerVerein$[1])))) { pc = 0x6595; continue; }
    g.ZuschauerTag[g.v1360][g.HeimNr] = TRUNC(RANDOM(1000, 484749) + 15000);
    pc = 0x6886; continue;
  case 0x6595:
    if (!((g.Eintritt[1] >= 21) && ((((g.v158c >= 15) && (g.v1360 === 2)) && (g.v158c < 26)) && (g.VereinName$[g.v1360][g.HeimNr] === g.SpielerVerein$[1])))) { pc = 0x665E; continue; }
    g.ZuschauerTag[g.v1360][g.HeimNr] = TRUNC(RANDOM(1000, 484950) + 10000);
    pc = 0x6886; continue;
  case 0x665E:
    if (!((g.Eintritt[2] >= 31) && ((((g.v158c >= 15) && (g.v1360 === 1)) && (g.v158c < 26)) && (g.VereinName$[g.v1360][g.HeimNr] === g.SpielerVerein$[2])))) { pc = 0x6728; continue; }
    g.ZuschauerTag[g.v1360][g.HeimNr] = TRUNC(RANDOM(1000, 485152) + 15000);
    pc = 0x6886; continue;
  case 0x6728:
    if (!((g.Eintritt[2] >= 21) && ((((g.v158c >= 15) && (g.v1360 === 2)) && (g.v158c < 26)) && (g.VereinName$[g.v1360][g.HeimNr] === g.SpielerVerein$[2])))) { pc = 0x67F2; continue; }
    g.ZuschauerTag[g.v1360][g.HeimNr] = TRUNC(RANDOM(1000, 485354) + 10000);
    pc = 0x6886; continue;
  case 0x67F2:
    g.v138c = g.Stadion[g.v1360][g.HeimNr];
    if (g.v158c < 27) { pc = 0x6824; continue; }
    g.v158c = 6;
  case 0x6824:
    g.v1378 = TRUNC(34 - g.v158c);
    if (g.v1378 >= 16) { pc = 0x6857; continue; }
    g.v1378 = 16;
  case 0x6857:
    g.ZuschauerTag[g.v1360][g.HeimNr] = (idiv(g.v138c, 31)) * g.v1378;
  case 0x6886:
    g.ZuschauerSaison[g.v1360][g.HeimNr] = g.ZuschauerSaison[g.v1360][g.HeimNr] + g.ZuschauerTag[g.v1360][g.HeimNr];
    COLOR(g.FarbeBlau);
    if ((g.v1590 === 0) && (((g.NrVon[1] ^ g.HeimNr) === 0) && ((g.LigaVon[1] ^ g.v1360) === 0))) { pc = 0x691F; continue; }
    pc = 0x6DCF; continue;
  case 0x691F:
    g.v141c = 1;
    await AUSGABEN_HEIMSPIEL();
    g.v1310 = g.Eintritt[1] * g.ZuschauerTag[g.v1360][g.HeimNr];
    g.v1310 = (g.Saison[g.AktSpieler] * 100000) + g.v1310;
    g.v13b8 = TRUNC(INT((idiv(TRUNC(g.v1310), 100)) * 6.54));
    g.v1310 = g.v1310 - g.v13b8;
    g.Kapital[1] = g.Kapital[1] + TRUNC(g.v1310);
    g.Kapital[1] = g.Kapital[1] - g.AusgabenHeimspiel;
    g.v1534 = TRUNC(g.v1310 - g.AusgabenHeimspiel);
    g.A1af0[0 + 1] = g.v1534;
    g.A19b0[0 + 1] = TRUNC(g.v1310);
    g.A19c0[0 + 1] = g.AusgabenHeimspiel;
    g.EinnahmenSumme[1] = g.EinnahmenSumme[1] + TRUNC(g.v1310);
    if (g.Spielerzahl === 1) { pc = 0x6AB3; continue; }
    pc = 0x6C5A; continue;
  case 0x6AB3:
    LINIE_VON(636, 70);
    LINIE_BIS(636, 509);
    LINIE_VON(720, 70);
    LINIE_BIS(720, 509);
    PRINT_AT(1, 4);
    PRINT("Eintritt: ", 0);
    PRINT_USING("## Euro", g.Eintritt[1]);
    PRINT("", 1);
    PRINT_AT(1, 3);
    PRINT("Zuschauer: ", 0);
    PRINT_USING("###,###", g.ZuschauerTag[g.v1360][g.HeimNr]);
    PRINT("", 1);
    PRINT_AT(4, 18);
    PRINT("Einnahme : ", 0);
    PRINT_USING("##,###,### Euro", g.v1310);
    PRINT("", 1);
    PRINT_AT(4, 19);
    PRINT("Ausgaben :  ", 0);
    PRINT_USING("#,###,### Euro", g.AusgabenHeimspiel);
    PRINT("", 1);
    PRINT_AT(4, 21);
    PRINT("Saldo :     ", 0);
    PRINT_USING("#,###,### Euro", g.v1534);
    PRINT("", 1);
    PRINT_AT(4, 22);
    PRINT("Kapital:  ", 0);
    PRINT_USING("###,###,### Euro", g.Kapital[1]);
    PRINT("", 1);
    pc = 0x6DAD; continue;
  case 0x6C5A:
    if (g.Spielerzahl === 2) { pc = 0x6C65; continue; }
    pc = 0x6DAD; continue;
  case 0x6C65:
    PRINT_AT(4, 3);
    PRINT_USING("###,### Zuschauer", g.ZuschauerTag[g.v1360][g.HeimNr]);
    PRINT("", 1);
    PRINT_AT(1, 5);
    PRINT("Einnahme:", 0);
    PRINT_USING("##,###,### Euro", g.v1310);
    PRINT("", 1);
    PRINT_AT(1, 6);
    PRINT("Ausgaben:", 0);
    PRINT_USING("##,###,### Euro", g.AusgabenHeimspiel);
    PRINT("", 1);
    LINIE_VON(233, 15);
    LINIE_BIS(233, 425);
    PRINT_AT(1, 8);
    PRINT("Saldo   :", 0);
    PRINT_USING("##,###,### Euro", g.v1534);
    PRINT("", 1);
    PRINT_AT(1, 9);
    PRINT("Kapital:", 0);
    PRINT_USING("###,###,### Euro", g.Kapital[1]);
    PRINT("", 1);
  case 0x6DAD:
    g.AusgabenSumme[1] = g.AusgabenSumme[1] + g.AusgabenHeimspiel;
    g.v1590 = 1;
    pc = 0x6F6A; continue;
  case 0x6DCF:
    if ((g.v1590 === 0) && (((g.NrVon[1] ^ g.GastNr) === 0) && ((g.LigaVon[1] ^ g.v1360) === 0))) { pc = 0x6E2D; continue; }
    pc = 0x6F6A; continue;
  case 0x6E2D:
    if (g.Spielerzahl === 1) { pc = 0x6E38; continue; }
    pc = 0x6EE9; continue;
  case 0x6E38:
    PRINT_AT(8, 18);
    PRINT_USING("###,### Zuschauer", g.ZuschauerTag[g.v1360][g.HeimNr]);
    PRINT("", 1);
    TEXT(55, 90, "Auswärtsspiel!");
    TEXT(40, 140, "Keine Einnahmen!");
    PRINT_AT(5, 20);
    PRINT("Kapital: ", 0);
    PRINT_USING("###,###,### Euro", g.Kapital[1]);
    PRINT("", 1);
    pc = 0x6F6A; continue;
  case 0x6EE9:
    if (g.Spielerzahl !== 2) { pc = 0x6F6A; continue; }
    PRINT_AT(5, 3);
    PRINT_USING("###,### Zuschauer", g.ZuschauerTag[g.v1360][g.HeimNr]);
    PRINT("", 1);
    PRINT_AT(6, 5);
    PRINT("Auswärtsspiel!", 1);
    PRINT_AT(5, 7);
    PRINT("Keine Einnahmen!", 1);
  case 0x6F6A:
    g.v1414 = 0;
    g.v1310 = 0;
    g.AusgabenHeimspiel = 0;
    g.v1420 = 0;
    g.v141c = 0;
    if (g.Spielerzahl === 2) { pc = 0x6F9B; continue; }
    pc = 0x73E0; continue;
  case 0x6F9B:
    if ((g.v1598 === 0) && (((g.NrVon[2] ^ g.HeimNr) === 0) && ((g.LigaVon[2] ^ g.v1360) === 0))) { pc = 0x6FFF; continue; }
    pc = 0x730A; continue;
  case 0x6FFF:
    g.v141c = 2;
    await AUSGABEN_HEIMSPIEL();
    g.v1310 = g.Eintritt[2] * g.ZuschauerTag[g.v1360][g.HeimNr];
    g.v1310 = (g.Saison[2] * 100000) + g.v1310;
    g.v13b8 = TRUNC(INT((idiv(TRUNC(g.v1310), 100)) * 6.54));
    g.v1310 = g.v1310 - g.v13b8;
    g.Kapital[2] = g.Kapital[2] + TRUNC(g.v1310);
    g.Kapital[2] = g.Kapital[2] - g.AusgabenHeimspiel;
    g.v1534 = TRUNC(g.v1310 - g.AusgabenHeimspiel);
    g.A1af0[1 + 1] = g.v1534;
    g.A19b0[1 + 1] = TRUNC(g.v1310);
    g.A19c0[1 + 1] = g.AusgabenHeimspiel;
    g.EinnahmenSumme[2] = g.EinnahmenSumme[2] + TRUNC(g.v1310);
    PRINT_AT(4, 17);
    PRINT_USING("###,### Zuschauer", g.ZuschauerTag[g.v1360][g.HeimNr]);
    PRINT("", 1);
    PRINT_AT(1, 19);
    PRINT("Einnahme:", 0);
    PRINT_USING("##,###,### Euro", g.v1310);
    PRINT("", 1);
    PRINT_AT(1, 20);
    PRINT("Ausgaben:", 0);
    PRINT_USING("##,###,### Euro", g.AusgabenHeimspiel);
    PRINT("", 1);
    LINIE_VON(665, 15);
    LINIE_BIS(665, 425);
    PRINT_AT(1, 22);
    PRINT("Saldo   :", 0);
    PRINT_USING("##,###,### Euro", g.v1534);
    PRINT("", 1);
    PRINT_AT(1, 23);
    PRINT("Kapital:", 0);
    PRINT_USING("###,###,### Euro", g.Kapital[2]);
    PRINT("", 1);
    g.AusgabenSumme[2] = g.AusgabenSumme[2] + g.AusgabenHeimspiel;
    g.v1598 = 1;
    pc = 0x73E0; continue;
  case 0x730A:
    if (!((g.v1598 === 0) && (((g.NrVon[2] ^ g.GastNr) === 0) && ((g.LigaVon[2] ^ g.v1360) === 0)))) { pc = 0x73E0; continue; }
    PRINT_AT(5, 17);
    PRINT_USING("###,### Zuschauer", g.ZuschauerTag[g.v1360][g.HeimNr]);
    PRINT("", 1);
    PRINT_AT(6, 19);
    PRINT("Auswärtsspiel!", 1);
    PRINT_AT(5, 21);
    PRINT("Keine Einnahmen!", 1);
  case 0x73E0:
    g.v13b8 = 0;
    g.v1414 = 0;
    g.v1310 = 0;
    g.AusgabenHeimspiel = 0;
    g.v1420 = 0;
    g.v141c = 0;
    g.v1534 = 0;
    if ((g.v13ec ^ g.v13e4) === 0) { pc = 0x7428; continue; }
    pc = 0x6372; continue;
  case 0x7428:
    g.v1360 = g.v1360 + 1;
  case 0x7435:
    if (g.v1360 <= 4) { pc = 0x634A; continue; }
    g.v13e4 = 0;
    g.v1590 = 0;
    g.v1598 = 0;
    g.v1534 = 0;
    g.v1360 = 0;
    g.HeimNr = 0;
    g.GastNr = 0;
    g.v142c = 0;
    g.v13ec = 0;
    return;
  default: throw new Error("Sprungziel " + pc);
  }
}
async function P7_7488() {
  let pc = 0;
  for (;;) switch (pc) {
  case 0:
    if (!(g.SpielerVerein$[g.v138c] === g.VereinName$[g.HeimLiga][g.HeimNr])) { pc = 0x74F5; continue; }
    PRINT_AT(1, 4);
    PRINT("Eintritt : ", 0);
    PRINT_USING("## Euro", g.Eintritt[1]);
    PRINT("", 1);
    pc = 0x752E; continue;
  case 0x74F5:
    PRINT_AT(1, 4);
    PRINT("Eintritt : ", 0);
    PRINT_USING("## Euro", g.v1484);
    PRINT("", 1);
  case 0x752E:
    PRINT_AT(1, 3);
    PRINT("Zuschauer: ", 0);
    PRINT_USING("###,###", g.ZuschauerTag[g.HeimLiga][g.HeimNr]);
    PRINT("", 1);
    PRINT_AT(5, 19);
    PRINT("Werbung  :  ", 0);
    PRINT_USING("##,###,### Euro", g.v159c);
    PRINT("", 1);
    PRINT_AT(5, 20);
    PRINT("Einnahme :  ", 0);
    PRINT_USING("##,###,### Euro", g.v1310);
    PRINT("", 1);
    PRINT_AT(5, 21);
    PRINT("Ausgaben :  ", 0);
    PRINT_USING("##,###,### Euro", g.AusgabenHeimspiel);
    PRINT("", 1);
    PRINT_AT(5, 22);
    PRINT("Saldo    : ", 0);
    PRINT_USING("###,###,### Euro", g.v1534);
    PRINT("", 1);
    PRINT_AT(5, 23);
    PRINT("Kapital  :", 0);
    PRINT_USING("####,###,### Euro", g.Kapital[1]);
    PRINT("", 1);
    return;
  default: throw new Error("Sprungziel " + pc);
  }
}
async function P8_0000() {
  let L6 = 0, L8 = 0, Lc = 0;
  let pc = 0;
  for (;;) switch (pc) {
  case 0:
    Lc = g.Spielerzahl;
    g.v138c = 1;
    pc = 0x0AC7; continue;
  case 0x001A:
    L8 = 0;
    L6 = 0;
    g.AusgabenHeimspiel = 0;
    g.v1310 = 0;
    g.v1534 = 0;
    g.v1434 = 0;
  case 0x0040:
    g.v1484 = 0;
    L8 = L8 + 1;
    g.HeimLiga = TRUNC(VAL(LEFT$(g.DFBPaarung$[L8], 1)));
    g.HeimNr = TRUNC(VAL(RIGHT$(g.DFBPaarung$[L8], 2)));
    L8 = L8 + 1;
    g.GastLiga = TRUNC(VAL(LEFT$(g.DFBPaarung$[L8], 1)));
    g.GastNr = TRUNC(VAL(RIGHT$(g.DFBPaarung$[L8], 2)));
    if ((g.SpielerVerein$[g.v138c] === g.VereinName$[g.GastLiga][g.GastNr]) || (g.SpielerVerein$[g.v138c] === g.VereinName$[g.HeimLiga][g.HeimNr])) { pc = 0x0189; continue; }
    pc = 0x0A57; continue;
  case 0x0189:
    g.v1434 = TRUNC(RANDOM(900, 524715)) + 1;
    if (g.HeimLiga < g.GastLiga) { pc = 0x01C0; continue; }
    pc = 0x047B; continue;
  case 0x01C0:
    if (g.SpielerVerein$[g.v138c] === g.VereinName$[g.HeimLiga][g.HeimNr]) { pc = 0x01F0; continue; }
    pc = 0x0416; continue;
  case 0x01F0:
    if (g.HeimLiga === 1) { pc = 0x01FB; continue; }
    pc = 0x0309; continue;
  case 0x01FB:
    if (g.v150c >= 17) { pc = 0x020D; continue; }
    pc = 0x02C4; continue;
  case 0x020D:
    if (g.Eintritt[g.v138c] < 41) { pc = 0x0280; continue; }
    g.ZuschauerTag[g.HeimLiga][g.HeimNr] = TRUNC(((idiv(g.Stadion[g.HeimLiga][g.HeimNr], 10)) + (idiv(g.Stadion[g.HeimLiga][g.HeimNr], 10))) + g.v1434);
    pc = 0x02C2; continue;
  case 0x0280:
    g.ZuschauerTag[g.HeimLiga][g.HeimNr] = ((idiv(g.Stadion[g.HeimLiga][g.HeimNr], 10)) * 6) + g.v1434;
  case 0x02C2:
    pc = 0x0306; continue;
  case 0x02C4:
    g.ZuschauerTag[g.HeimLiga][g.HeimNr] = ((idiv(g.Stadion[g.HeimLiga][g.HeimNr], 10)) * 6) + g.v1434;
  case 0x0306:
    pc = 0x0744; continue;
  case 0x0309:
    if (g.v150c >= 17) { pc = 0x031B; continue; }
    pc = 0x03D2; continue;
  case 0x031B:
    if (g.Eintritt[g.v138c] < 31) { pc = 0x038E; continue; }
    g.ZuschauerTag[g.HeimLiga][g.HeimNr] = TRUNC(((idiv(g.Stadion[g.HeimLiga][g.HeimNr], 10)) + (idiv(g.Stadion[g.HeimLiga][g.HeimNr], 10))) + g.v1434);
    pc = 0x03D0; continue;
  case 0x038E:
    g.ZuschauerTag[g.HeimLiga][g.HeimNr] = ((idiv(g.Stadion[g.HeimLiga][g.HeimNr], 10)) * 6) + g.v1434;
  case 0x03D0:
    pc = 0x0414; continue;
  case 0x03D2:
    g.ZuschauerTag[g.HeimLiga][g.HeimNr] = ((idiv(g.Stadion[g.HeimLiga][g.HeimNr], 10)) * 6) + g.v1434;
  case 0x0414:
    pc = 0x0478; continue;
  case 0x0416:
    g.ZuschauerTag[g.HeimLiga][g.HeimNr] = ((idiv(g.Stadion[g.HeimLiga][g.HeimNr], 10)) * 6) + g.v1434;
    if (g.HeimLiga !== 1) { pc = 0x046D; continue; }
    g.v1484 = 50;
    pc = 0x0478; continue;
  case 0x046D:
    g.v1484 = 40;
  case 0x0478:
    pc = 0x0744; continue;
  case 0x047B:
    if (g.HeimLiga === g.GastLiga) { pc = 0x0489; continue; }
    pc = 0x06A5; continue;
  case 0x0489:
    if (g.SpielerVerein$[g.v138c] === g.VereinName$[g.HeimLiga][g.HeimNr]) { pc = 0x04B9; continue; }
    pc = 0x0620; continue;
  case 0x04B9:
    if (g.HeimLiga !== 1) { pc = 0x053B; continue; }
    if (g.v150c >= 9) { pc = 0x04F9; continue; }
    g.ZuschauerTag[g.HeimLiga][g.HeimNr] = g.Stadion[g.HeimLiga][g.HeimNr];
    pc = 0x0538; continue;
  case 0x04F9:
    g.ZuschauerTag[g.HeimLiga][g.HeimNr] = ((idiv(g.Stadion[g.HeimLiga][g.HeimNr], 10)) * 8) + g.v1434;
  case 0x0538:
    pc = 0x0744; continue;
  case 0x053B:
    if ((g.HeimLiga - 1) === 1) { pc = 0x0547; continue; }
    pc = 0x0744; continue;
  case 0x0547:
    if (g.Eintritt[g.v138c] < 41) { pc = 0x05A6; continue; }
    g.ZuschauerTag[g.HeimLiga][g.HeimNr] = ((idiv(g.Stadion[g.HeimLiga][g.HeimNr], 10)) * 3) + g.v1434;
    pc = 0x061D; continue;
  case 0x05A6:
    if (g.v150c >= 9) { pc = 0x05DE; continue; }
    g.ZuschauerTag[g.HeimLiga][g.HeimNr] = g.Stadion[g.HeimLiga][g.HeimNr];
    pc = 0x061D; continue;
  case 0x05DE:
    g.ZuschauerTag[g.HeimLiga][g.HeimNr] = ((idiv(g.Stadion[g.HeimLiga][g.HeimNr], 10)) * 8) + g.v1434;
  case 0x061D:
    pc = 0x0744; continue;
  case 0x0620:
    if (g.v150c >= 9) { pc = 0x0658; continue; }
    g.ZuschauerTag[g.HeimLiga][g.HeimNr] = g.Stadion[g.HeimLiga][g.HeimNr];
    pc = 0x0697; continue;
  case 0x0658:
    g.ZuschauerTag[g.HeimLiga][g.HeimNr] = ((idiv(g.Stadion[g.HeimLiga][g.HeimNr], 10)) * 8) + g.v1434;
  case 0x0697:
    g.v1484 = 50;
    pc = 0x0744; continue;
  case 0x06A5:
    if (g.HeimLiga > g.GastLiga) { pc = 0x06B3; continue; }
    pc = 0x0744; continue;
  case 0x06B3:
    if (g.GastLiga !== 1) { pc = 0x06EF; continue; }
    g.v1484 = 50;
    g.ZuschauerTag[g.HeimLiga][g.HeimNr] = g.Stadion[g.HeimLiga][g.HeimNr];
    pc = 0x0744; continue;
  case 0x06EF:
    if (g.GastLiga <= 1) { pc = 0x0744; continue; }
    g.v1484 = 40;
    g.ZuschauerTag[g.HeimLiga][g.HeimNr] = ((idiv(g.Stadion[g.HeimLiga][g.HeimNr], 10)) * 9) + g.v1434;
  case 0x0744:
    g.ZuschauerSaison[g.HeimLiga][g.HeimNr] = g.ZuschauerSaison[g.HeimLiga][g.HeimNr] + g.ZuschauerTag[g.HeimLiga][g.HeimNr];
    if (!(g.SpielerVerein$[g.v138c] === g.VereinName$[g.GastLiga][g.GastNr])) { pc = 0x07E7; continue; }
    g.v1310 = (idiv(g.v1484, 2)) * g.ZuschauerTag[g.HeimLiga][g.HeimNr];
    pc = 0x0865; continue;
  case 0x07E7:
    if (!(g.SpielerVerein$[g.v138c] === g.VereinName$[g.HeimLiga][g.HeimNr])) { pc = 0x0865; continue; }
    g.v1310 = (idiv(g.Eintritt[g.v138c], 2)) * g.ZuschauerTag[g.HeimLiga][g.HeimNr];
  case 0x0865:
    g.v159c = idiv(6400000, g.v150c);
    g.v1310 = g.v159c + g.v1310;
    g.AusgabenHeimspiel = g.AusgabenHeimspiel + 5000;
    g.AusgabenHeimspiel = g.AusgabenHeimspiel + TRUNC(g.Stadion[g.HeimLiga][g.HeimNr] * 1.5);
    g.v13b8 = TRUNC(INT((idiv(TRUNC(g.v1310), 100)) * 6.54));
    g.v1310 = g.v1310 - g.v13b8;
    g.Kapital[g.v138c] = g.Kapital[g.v138c] + TRUNC(g.v1310);
    g.Kapital[g.v138c] = g.Kapital[g.v138c] - g.AusgabenHeimspiel;
    g.v1534 = TRUNC(g.v1310 - g.AusgabenHeimspiel);
    g.A1af0[g.v138c] = g.v1534;
    g.A19b0[g.v138c] = TRUNC(g.v1310);
    g.A19c0[g.v138c] = g.AusgabenHeimspiel;
    g.EinnahmenSumme[g.v138c] = g.EinnahmenSumme[g.v138c] + TRUNC(g.v1310);
    if (g.Spielerzahl !== 1) { pc = 0x0A2F; continue; }
    await P7_7488();
    pc = 0x0A57; continue;
  case 0x0A2F:
    if (g.v138c !== 1) { pc = 0x0A44; continue; }
    await P8_17CC();
    pc = 0x0A57; continue;
  case 0x0A44:
    if (g.v138c !== 2) { pc = 0x0A57; continue; }
    await P8_1962();
  case 0x0A57:
    if (g.v150c === L8) { pc = 0x0A6B; continue; }
    pc = 0x0040; continue;
  case 0x0A6B:
    g.AusgabenSumme[g.v138c] = g.AusgabenSumme[g.v138c] + g.AusgabenHeimspiel;
    g.v159c = 0;
    g.v1310 = 0;
    g.AusgabenHeimspiel = 0;
    g.v1534 = 0;
    g.v1434 = 0;
    g.v1484 = 0;
    g.v13b8 = 0;
    g.v138c = g.v138c + 1;
  case 0x0AC7:
    if (g.v138c <= Lc) { pc = 0x001A; continue; }
    g.v138c = 0;
    return;
  default: throw new Error("Sprungziel " + pc);
  }
}
async function P8_0AEC() {
  let L6 = 0, L8 = 0, Lc = 0;
  let pc = 0;
  for (;;) switch (pc) {
  case 0:
    Lc = g.Spielerzahl;
    g.v138c = 1;
    pc = 0x114B; continue;
  case 0x0B06:
    L8 = 0;
    L6 = 0;
    g.AusgabenHeimspiel = 0;
    g.v1310 = 0;
    g.v1534 = 0;
    g.v1434 = 0;
  case 0x0B2C:
    g.v1484 = 0;
    L8 = L8 + 1;
    g.HeimLiga = TRUNC(VAL(LEFT$(g.EuropaPaarung$[L8], 1)));
    g.HeimNr = TRUNC(VAL(RIGHT$(g.EuropaPaarung$[L8], 2)));
    L8 = L8 + 1;
    g.GastLiga = TRUNC(VAL(LEFT$(g.EuropaPaarung$[L8], 1)));
    g.GastNr = TRUNC(VAL(RIGHT$(g.EuropaPaarung$[L8], 2)));
    if ((g.SpielerVerein$[g.v138c] === g.VereinName$[g.GastLiga][g.GastNr]) || (g.SpielerVerein$[g.v138c] === g.VereinName$[g.HeimLiga][g.HeimNr])) { pc = 0x0C75; continue; }
    pc = 0x10E1; continue;
  case 0x0C75:
    g.v1434 = TRUNC(RANDOM(900, 527511)) + 1;
    if (g.v1518 >= 9) { pc = 0x0CE2; continue; }
    g.ZuschauerTag[g.HeimLiga][g.HeimNr] = g.Stadion[g.HeimLiga][g.HeimNr];
    g.v1484 = 60;
    pc = 0x0DA6; continue;
  case 0x0CE2:
    if (!((g.Eintritt[g.v138c] >= 51) && (g.v1518 >= 17))) { pc = 0x0D5C; continue; }
    g.ZuschauerTag[g.HeimLiga][g.HeimNr] = (((idiv(g.Stadion[g.HeimLiga][g.HeimNr], 10)) + (idiv(g.Stadion[g.HeimLiga][g.HeimNr], 10))) + ((idiv(g.Stadion[g.HeimLiga][g.HeimNr], 10)) + (idiv(g.Stadion[g.HeimLiga][g.HeimNr], 10)))) + g.v1434;
    pc = 0x0D9B; continue;
  case 0x0D5C:
    g.ZuschauerTag[g.HeimLiga][g.HeimNr] = ((idiv(g.Stadion[g.HeimLiga][g.HeimNr], 10)) * 8) + g.v1434;
  case 0x0D9B:
    g.v1484 = 50;
  case 0x0DA6:
    g.ZuschauerSaison[g.HeimLiga][g.HeimNr] = g.ZuschauerSaison[g.HeimLiga][g.HeimNr] + g.ZuschauerTag[g.HeimLiga][g.HeimNr];
    if (!(g.SpielerVerein$[g.v138c] === g.VereinName$[g.GastLiga][g.GastNr])) { pc = 0x0E49; continue; }
    g.v1310 = (idiv(g.v1484, 2)) * g.ZuschauerTag[g.HeimLiga][g.HeimNr];
    pc = 0x0EC7; continue;
  case 0x0E49:
    if (!(g.SpielerVerein$[g.v138c] === g.VereinName$[g.HeimLiga][g.HeimNr])) { pc = 0x0EC7; continue; }
    g.v1310 = (idiv(g.Eintritt[g.v138c], 2)) * g.ZuschauerTag[g.HeimLiga][g.HeimNr];
  case 0x0EC7:
    g.v159c = idiv(12800000, g.v1518);
    g.v1310 = g.v159c + g.v1310;
    g.AusgabenHeimspiel = g.AusgabenHeimspiel + 5000;
    g.AusgabenHeimspiel = g.AusgabenHeimspiel + TRUNC(g.Stadion[g.HeimLiga][g.HeimNr] * 1.5);
    g.v13b8 = TRUNC(INT((idiv(TRUNC(g.v1310), 100)) * 6.54));
    g.v1310 = g.v1310 - g.v13b8;
    g.Kapital[g.v138c] = g.Kapital[g.v138c] + TRUNC(g.v1310);
    g.Kapital[g.v138c] = g.Kapital[g.v138c] - g.AusgabenHeimspiel;
    g.v1534 = TRUNC(g.v1310 - g.AusgabenHeimspiel);
    g.A1af0[g.v138c] = g.v1534;
    g.A19b0[g.v138c] = TRUNC(g.v1310);
    g.A19c0[g.v138c] = g.AusgabenHeimspiel;
    g.EinnahmenSumme[g.v138c] = g.EinnahmenSumme[g.v138c] + TRUNC(g.v1310);
    if (g.Spielerzahl !== 1) { pc = 0x1091; continue; }
    await P7_7488();
    pc = 0x10E1; continue;
  case 0x1091:
    if (!((g.Spielerzahl === 2) && (g.v138c === 1))) { pc = 0x10BA; continue; }
    await P8_17CC();
    pc = 0x10E1; continue;
  case 0x10BA:
    if (!((g.Spielerzahl === 2) && (g.v138c === 2))) { pc = 0x10E1; continue; }
    await P8_1962();
  case 0x10E1:
    if (g.v1518 === L8) { pc = 0x10F5; continue; }
    pc = 0x0B2C; continue;
  case 0x10F5:
    g.AusgabenSumme[g.v138c] = g.AusgabenSumme[g.v138c] + g.AusgabenHeimspiel;
    g.v159c = 0;
    g.v1310 = 0;
    g.AusgabenHeimspiel = 0;
    g.v1534 = 0;
    g.v1434 = 0;
    g.v1484 = 0;
    g.v138c = g.v138c + 1;
  case 0x114B:
    if (g.v138c <= Lc) { pc = 0x0B06; continue; }
    g.v138c = 0;
    return;
  default: throw new Error("Sprungziel " + pc);
  }
}
async function P8_1170() {
  let L6 = 0, L8 = 0, Lc = 0;
  let pc = 0;
  for (;;) switch (pc) {
  case 0:
    Lc = g.Spielerzahl;
    g.v138c = 1;
    pc = 0x17A7; continue;
  case 0x118A:
    L8 = 0;
    L6 = 0;
    g.AusgabenHeimspiel = 0;
    g.v1310 = 0;
    g.v1534 = 0;
    g.v1434 = 0;
  case 0x11B0:
    g.v1484 = 0;
    L8 = L8 + 1;
    g.HeimLiga = TRUNC(VAL(LEFT$(g.WeltPaarung$[L8], 2)));
    g.HeimNr = TRUNC(VAL(RIGHT$(g.WeltPaarung$[L8], 2)));
    L8 = L8 + 1;
    g.GastLiga = TRUNC(VAL(LEFT$(g.WeltPaarung$[L8], 2)));
    g.GastNr = TRUNC(VAL(RIGHT$(g.WeltPaarung$[L8], 2)));
    if ((g.SpielerVerein$[g.v138c] === g.VereinName$[g.GastLiga][g.GastNr]) || (g.SpielerVerein$[g.v138c] === g.VereinName$[g.HeimLiga][g.HeimNr])) { pc = 0x12F9; continue; }
    pc = 0x173D; continue;
  case 0x12F9:
    g.v1434 = TRUNC(RANDOM(900, 529179)) + 1;
    if (g.v1520 >= 9) { pc = 0x1366; continue; }
    g.ZuschauerTag[g.HeimLiga][g.HeimNr] = g.Stadion[g.HeimLiga][g.HeimNr];
    g.v1484 = 60;
    pc = 0x142A; continue;
  case 0x1366:
    if (!((g.Eintritt[g.v138c] >= 51) && (g.v1520 >= 17))) { pc = 0x13E0; continue; }
    g.ZuschauerTag[g.HeimLiga][g.HeimNr] = (((idiv(g.Stadion[g.HeimLiga][g.HeimNr], 10)) + (idiv(g.Stadion[g.HeimLiga][g.HeimNr], 10))) + ((idiv(g.Stadion[g.HeimLiga][g.HeimNr], 10)) + (idiv(g.Stadion[g.HeimLiga][g.HeimNr], 10)))) + g.v1434;
    pc = 0x141F; continue;
  case 0x13E0:
    g.ZuschauerTag[g.HeimLiga][g.HeimNr] = ((idiv(g.Stadion[g.HeimLiga][g.HeimNr], 10)) * 8) + g.v1434;
  case 0x141F:
    g.v1484 = 50;
  case 0x142A:
    g.ZuschauerSaison[g.HeimLiga][g.HeimNr] = g.ZuschauerSaison[g.HeimLiga][g.HeimNr] + g.ZuschauerTag[g.HeimLiga][g.HeimNr];
    if (!(g.SpielerVerein$[g.v138c] === g.VereinName$[g.GastLiga][g.GastNr])) { pc = 0x14CD; continue; }
    g.v1310 = (idiv(g.v1484, 2)) * g.ZuschauerTag[g.HeimLiga][g.HeimNr];
    pc = 0x154B; continue;
  case 0x14CD:
    if (!(g.SpielerVerein$[g.v138c] === g.VereinName$[g.HeimLiga][g.HeimNr])) { pc = 0x154B; continue; }
    g.v1310 = (idiv(g.Eintritt[g.v138c], 2)) * g.ZuschauerTag[g.HeimLiga][g.HeimNr];
  case 0x154B:
    g.v159c = idiv(12800000, g.v1520);
    g.v1310 = g.v159c + g.v1310;
    g.AusgabenHeimspiel = g.AusgabenHeimspiel + 5000;
    g.AusgabenHeimspiel = g.AusgabenHeimspiel + TRUNC(g.Stadion[g.HeimLiga][g.HeimNr] * 1.5);
    g.v13b8 = TRUNC(INT((idiv(TRUNC(g.v1310), 100)) * 6.54));
    g.v1310 = g.v1310 - g.v13b8;
    g.Kapital[g.v138c] = g.Kapital[g.v138c] + TRUNC(g.v1310);
    g.Kapital[g.v138c] = g.Kapital[g.v138c] - g.AusgabenHeimspiel;
    g.v1534 = TRUNC(g.v1310 - g.AusgabenHeimspiel);
    g.A1af0[g.v138c] = g.v1534;
    g.A19b0[g.v138c] = TRUNC(g.v1310);
    g.A19c0[g.v138c] = g.AusgabenHeimspiel;
    g.EinnahmenSumme[g.v138c] = g.EinnahmenSumme[g.v138c] + TRUNC(g.v1310);
    if (g.Spielerzahl !== 1) { pc = 0x1715; continue; }
    await P7_7488();
    pc = 0x173D; continue;
  case 0x1715:
    if (g.v138c !== 1) { pc = 0x172A; continue; }
    await P8_17CC();
    pc = 0x173D; continue;
  case 0x172A:
    if (g.v138c !== 2) { pc = 0x173D; continue; }
    await P8_1962();
  case 0x173D:
    if (g.v1520 === L8) { pc = 0x1751; continue; }
    pc = 0x11B0; continue;
  case 0x1751:
    g.AusgabenSumme[g.v138c] = g.AusgabenSumme[g.v138c] + g.AusgabenHeimspiel;
    g.v159c = 0;
    g.v1310 = 0;
    g.AusgabenHeimspiel = 0;
    g.v1534 = 0;
    g.v1434 = 0;
    g.v1484 = 0;
    g.v138c = g.v138c + 1;
  case 0x17A7:
    if (g.v138c <= Lc) { pc = 0x118A; continue; }
    g.v138c = 0;
    return;
  default: throw new Error("Sprungziel " + pc);
  }
}
async function P8_17CC() {
  COLOR(g.FarbeBlau);
  PRINT_AT(1, 3);
  PRINT("Zuschauer:  ", 0);
  PRINT_USING("###,###", g.ZuschauerTag[g.HeimLiga][g.HeimNr]);
  PRINT("", 1);
  PRINT_AT(1, 4);
  PRINT("Werbung :", 0);
  PRINT_USING("##,###,### Euro", g.v159c);
  PRINT("", 1);
  PRINT_AT(1, 5);
  PRINT("Einnahme:", 0);
  PRINT_USING("##,###,### Euro", g.v1310);
  PRINT("", 1);
  PRINT_AT(1, 6);
  PRINT("Ausgaben:", 0);
  PRINT_USING("##,###,### Euro", g.AusgabenHeimspiel);
  PRINT("", 1);
  LINIE_VON(233, 15);
  LINIE_BIS(233, 425);
  PRINT_AT(1, 8);
  PRINT("Saldo  : ", 0);
  PRINT_USING("##,###,### Euro", g.v1534);
  PRINT("", 1);
  PRINT_AT(1, 9);
  PRINT("Kapital:", 0);
  PRINT_USING("###,###,### Euro", g.Kapital[1]);
  PRINT("", 1);
  return;
}
async function P8_1962() {
  COLOR(g.FarbeBlau);
  PRINT_AT(4, 16);
  PRINT("Zuschauer :  ", 0);
  PRINT_USING("###,###", g.ZuschauerTag[g.HeimLiga][g.HeimNr]);
  PRINT("", 1);
  PRINT_AT(1, 18);
  PRINT("Werbung :", 0);
  PRINT_USING("##,###,### Euro", g.v159c);
  PRINT("", 1);
  PRINT_AT(1, 19);
  PRINT("Einnahme:", 0);
  PRINT_USING("##,###,### Euro", g.v1310);
  PRINT("", 1);
  PRINT_AT(1, 20);
  PRINT("Ausgaben:", 0);
  PRINT_USING("##,###,### Euro", g.AusgabenHeimspiel);
  PRINT("", 1);
  LINIE_VON(665, 15);
  LINIE_BIS(665, 425);
  PRINT_AT(1, 22);
  PRINT("Saldo  : ", 0);
  PRINT_USING("##,###,### EURO", g.v1534);
  PRINT("", 1);
  PRINT_AT(1, 23);
  PRINT("Kapital:", 0);
  PRINT_USING("###,###,### Euro", g.Kapital[2]);
  PRINT("", 1);
  return;
}
async function P8_1AFA() {
  let L4 = 0;
  let pc = 0;
  for (;;) switch (pc) {
  case 0:
    L4 = g.Spielerzahl;
    g.v13a4 = 1;
    pc = 0x1F48; continue;
  case 0x1B10:
    g.v13a0 = 0;
    g.v138c = 1;
    pc = 0x1F23; continue;
  case 0x1B1D:
    if (g.TabName$[g.LigaVon[g.v13a4]][g.v138c] === g.SpielerVerein$[g.v13a4]) { pc = 0x1B55; continue; }
    pc = 0x1F16; continue;
  case 0x1B55:
    g.v1490 = g.TabGegentore[g.LigaVon[g.v13a4]][g.v138c];
    if (g.v1490 < 45) { pc = 0x1B82; continue; }
    pc = 0x1F16; continue;
  case 0x1B82:
    if (!((g.Torhueter[g.v13a4][1][1] < 9) && (g.Torhueter[g.v13a4][2][9] <= g.Torhueter[g.v13a4][1][9]))) { pc = 0x1C33; continue; }
    g.Torhueter[g.v13a4][1][1] = g.Torhueter[g.v13a4][1][1] + 1;
    if (g.Torhueter[g.v13a4][1][2] !== 1) { pc = 0x1C25; continue; }
    g.AbwehrSumme[g.v13a4] = g.AbwehrSumme[g.v13a4] + 1;
  case 0x1C25:
    g.v13a0 = 1;
    pc = 0x1E0F; continue;
  case 0x1C33:
    if (!((g.Torhueter[g.v13a4][2][1] < 9) && (g.Torhueter[g.v13a4][1][9] < g.Torhueter[g.v13a4][2][9]))) { pc = 0x1CE4; continue; }
    g.Torhueter[g.v13a4][2][1] = g.Torhueter[g.v13a4][2][1] + 1;
    if (g.Torhueter[g.v13a4][2][2] !== 1) { pc = 0x1CD6; continue; }
    g.AbwehrSumme[g.v13a4] = g.AbwehrSumme[g.v13a4] + 1;
  case 0x1CD6:
    g.v13a0 = 2;
    pc = 0x1E0F; continue;
  case 0x1CE4:
    if (!((g.Torhueter[g.v13a4][1][1] < 9) && (g.Torhueter[g.v13a4][1][9] >= 10))) { pc = 0x1D7B; continue; }
    g.Torhueter[g.v13a4][1][1] = g.Torhueter[g.v13a4][1][1] + 1;
    if (g.Torhueter[g.v13a4][1][2] !== 1) { pc = 0x1D6D; continue; }
    g.AbwehrSumme[g.v13a4] = g.AbwehrSumme[g.v13a4] + 1;
  case 0x1D6D:
    g.v13a0 = 1;
    pc = 0x1E0F; continue;
  case 0x1D7B:
    if (!((g.Torhueter[g.v13a4][2][1] < 9) && (g.Torhueter[g.v13a4][2][9] >= 10))) { pc = 0x1E0F; continue; }
    g.Torhueter[g.v13a4][2][1] = g.Torhueter[g.v13a4][2][1] + 1;
    if (g.Torhueter[g.v13a4][2][2] !== 1) { pc = 0x1E04; continue; }
    g.AbwehrSumme[g.v13a4] = g.AbwehrSumme[g.v13a4] + 1;
  case 0x1E04:
    g.v13a0 = 2;
  case 0x1E0F:
    if (g.v13a0 >= 1) { pc = 0x1E21; continue; }
    pc = 0x1F16; continue;
  case 0x1E21:
    await P10_763E();
    await SCHRIFT(0, 700, 0, 48, 0, 1);
    COLOR(g.FarbeBlau);
    TEXT(300, 130, "Gratuliere, " + TRIM$(g.ManagerName$[g.v13a4]));
    TEXT(300, 180, "die Leistungsstärke von Torhüter");
    TEXT(300, 300, "steigt wegen guter Leistungen");
    TEXT(300, 350, "um einen Punkt auf Stärke   Super.");
    COLOR(g.FarbeDunkelrot);
    TEXT(940, 350, STR$(g.Torhueter[g.v13a4][g.v13a0][1]));
    await SCHRIFT(0, 700, 0, 64, 0, 1);
    TEXT(300, 230, g.A1db0$[g.v13a4][g.v13a0]);
    await P10_73C8();
    await P10_766E();
  case 0x1F16:
    g.v138c = g.v138c + 1;
  case 0x1F23:
    if (g.v138c <= 16) { pc = 0x1B1D; continue; }
    g.v13a4 = g.v13a4 + 1;
  case 0x1F48:
    if (g.v13a4 <= L4) { pc = 0x1B10; continue; }
    COLOR(0);
    return;
  default: throw new Error("Sprungziel " + pc);
  }
}
async function P8_1F6C() {
  let L2 = 0, L4 = 0;
  let pc = 0;
  for (;;) switch (pc) {
  case 0:
    L4 = 1;
    pc = 0x1FC5; continue;
  case 0x1F77:
    g.v168c$ = g.VereinName$[g.HeimLiga][g.v14b8];
    if (INSTR(g.TabName$[g.HeimLiga][L4], g.v168c$, 1) === 0) { pc = 0x1FB9; continue; }
    g.v1628 = L4;
  case 0x1FB9:
    L4 = L4 + 1;
  case 0x1FC5:
    if (L4 <= 16) { pc = 0x1F77; continue; }
    L4 = 0;
    L2 = 0;
    return;
  default: throw new Error("Sprungziel " + pc);
  }
}
async function P8_1FE0() {
  let L2 = 0, L4 = 0;
  let pc = 0;
  for (;;) switch (pc) {
  case 0:
    L4 = 1;
    pc = 0x2040; continue;
  case 0x1FEB:
    g.v168c$ = g.VereinName$[g.GastLiga][g.v14b8];
    if (INSTR(g.TabName$[g.GastLiga][L4], g.v168c$, 1) === 0) { pc = 0x2034; continue; }
    g.v14b0 = L4;
  case 0x2034:
    L4 = L4 + 1;
  case 0x2040:
    if (L4 <= 16) { pc = 0x1FEB; continue; }
    L4 = 0;
    L2 = 0;
    return;
  default: throw new Error("Sprungziel " + pc);
  }
}
async function AUSGABEN_HEIMSPIEL() {
  let L6 = 0, L8 = 0, La = 0, Lc = 0;
  let pc = 0;
  for (;;) switch (pc) {
  case 0:
    await GEHAELTER();
    g.v1414 = idiv(g.v1414, 15);
    g.AusgabenHeimspiel = g.AusgabenHeimspiel + g.v1414;
    L8 = g.Saison[1] * g.Stadion[g.LigaVon[g.v141c]][g.NrVon[g.v141c]];
    if (L8 < 300000) { pc = 0x20E0; continue; }
    L8 = 300000;
  case 0x20E0:
    g.AusgabenHeimspiel = g.AusgabenHeimspiel + L8;
    if (g.Schulden[g.v141c] < 101) { pc = 0x2152; continue; }
    Lc = TRUNC((idiv(g.Schulden[g.v141c], 100)) * 0.6666666666666666);
    g.AusgabenHeimspiel = g.AusgabenHeimspiel + Lc;
  case 0x2152:
    if (g.Kapital[g.v141c] >= 0) { pc = 0x21A5; continue; }
    Lc = TRUNC((g.Kapital[g.v141c] * -0.15) / 15);
    g.AusgabenHeimspiel = g.AusgabenHeimspiel + Lc;
  case 0x21A5:
    g.AusgabenHeimspiel = g.AusgabenHeimspiel + 5000;
    g.v1414 = 0;
    L8 = 0;
    L6 = 0;
    Lc = 0;
    La = 0;
    return;
  default: throw new Error("Sprungziel " + pc);
  }
}
async function GEHAELTER() { return gehaelterRechnen();
  let L2 = 0, L4 = 0;
  let pc = 0;
  for (;;) switch (pc) {
  case 0:
    L4 = 1;
    pc = 0x22C4; continue;
  case 0x21D2:
    if (g.Torhueter[g.v141c][L4][10] !== 1) { pc = 0x2245; continue; }
    g.v1414 = g.v1414 + TRUNC((g.Torhueter[g.v141c][L4][1] * g.Torhueter[g.v141c][L4][1]) * 35000);
    pc = 0x22B8; continue;
  case 0x2245:
    if (g.Torhueter[g.v141c][L4][10] !== 2) { pc = 0x22B8; continue; }
    g.v1414 = g.v1414 + TRUNC((g.Torhueter[g.v141c][L4][1] * g.Torhueter[g.v141c][L4][1]) * 33000);
  case 0x22B8:
    L4 = L4 + 1;
  case 0x22C4:
    if (L4 <= 2) { pc = 0x21D2; continue; }
    L4 = 1;
    pc = 0x23D4; continue;
  case 0x22E2:
    if (g.Verteidiger[g.v141c][L4][10] !== 1) { pc = 0x2355; continue; }
    g.v1414 = g.v1414 + TRUNC((g.Verteidiger[g.v141c][L4][1] * g.Verteidiger[g.v141c][L4][1]) * 35000);
    pc = 0x23C8; continue;
  case 0x2355:
    if (g.Verteidiger[g.v141c][L4][10] !== 2) { pc = 0x23C8; continue; }
    g.v1414 = g.v1414 + TRUNC((g.Verteidiger[g.v141c][L4][1] * g.Verteidiger[g.v141c][L4][1]) * 33000);
  case 0x23C8:
    L4 = L4 + 1;
  case 0x23D4:
    if (L4 <= 6) { pc = 0x22E2; continue; }
    L4 = 1;
    pc = 0x24E4; continue;
  case 0x23F2:
    if (g.Mittelfeld[g.v141c][L4][10] !== 1) { pc = 0x2465; continue; }
    g.v1414 = g.v1414 + TRUNC((g.Mittelfeld[g.v141c][L4][1] * g.Mittelfeld[g.v141c][L4][1]) * 35000);
    pc = 0x24D8; continue;
  case 0x2465:
    if (g.Mittelfeld[g.v141c][L4][10] !== 2) { pc = 0x24D8; continue; }
    g.v1414 = g.v1414 + TRUNC((g.Mittelfeld[g.v141c][L4][1] * g.Mittelfeld[g.v141c][L4][1]) * 33000);
  case 0x24D8:
    L4 = L4 + 1;
  case 0x24E4:
    if (L4 <= 6) { pc = 0x23F2; continue; }
    L4 = 1;
    pc = 0x25F4; continue;
  case 0x2502:
    if (g.Stuermer[g.v141c][L4][10] !== 1) { pc = 0x2575; continue; }
    g.v1414 = g.v1414 + TRUNC((g.Stuermer[g.v141c][L4][1] * g.Stuermer[g.v141c][L4][1]) * 35000);
    pc = 0x25E8; continue;
  case 0x2575:
    if (g.Stuermer[g.v141c][L4][10] !== 2) { pc = 0x25E8; continue; }
    g.v1414 = g.v1414 + TRUNC((g.Stuermer[g.v141c][L4][1] * g.Stuermer[g.v141c][L4][1]) * 33000);
  case 0x25E8:
    L4 = L4 + 1;
  case 0x25F4:
    if (L4 <= 6) { pc = 0x2502; continue; }
    if (g.Trainer[g.AktSpieler][1][10] !== 1) { pc = 0x267B; continue; }
    g.v1414 = g.v1414 + TRUNC((g.Trainer[g.AktSpieler][1][1] * g.Trainer[g.AktSpieler][1][1]) * 35000);
    pc = 0x26EB; continue;
  case 0x267B:
    if (g.Trainer[g.AktSpieler][1][10] !== 2) { pc = 0x26EB; continue; }
    g.v1414 = g.v1414 + TRUNC((g.Trainer[g.AktSpieler][1][1] * g.Trainer[g.AktSpieler][1][1]) * 33000);
  case 0x26EB:
    L4 = 0;
    L2 = 0;
    return;
  default: throw new Error("Sprungziel " + pc);
  }
}
async function P8_26F6() {
  let L2 = 0, L4 = 0, L6 = 0, L8 = 0, La = 0, Lc = 0;
  let pc = 0;
  for (;;) switch (pc) {
  case 0:
    if (g.Spieltag >= 3) { pc = 0x2713; continue; }
    pc = 0x2C4C; continue;
  case 0x2713:
    L4 = TRUNC(RANDOM(5, 534325)) + 1;
    if (L4 >= 3) { pc = 0x2746; continue; }
    pc = 0x2C2F; continue;
  case 0x2746:
    L4 = TRUNC(RANDOM(10, 534376)) + 1;
    RESTORE(0x48F8);
    g.v1378 = 1;
    pc = 0x27E5; continue;
  case 0x277A:
    if (INSTR(g.TabName$[g.LigaVon[g.AktSpieler]][g.v1378], g.VereinName$[g.LigaVon[g.AktSpieler]][g.NrVon[g.AktSpieler]], 1) === 0) { pc = 0x27D8; continue; }
    g.v158c = g.v1378;
  case 0x27D8:
    g.v1378 = g.v1378 + 1;
  case 0x27E5:
    if (g.v1378 <= 16) { pc = 0x277A; continue; }
  case 0x27F7:
    L8 = L8 + 1;
    if ((L8 + 1) !== 0) { pc = 0x27FF; continue; }
    L6 = L6 + 1;
  case 0x27FF:
    g.Meldung$ = READ$();
    if (L4 !== L8) { pc = 0x27F7; continue; }
    if (!((g.WeltDabei[g.LigaVon[g.AktSpieler]][g.NrVon[g.AktSpieler]] === 1) && ((g.EuropaDabei[g.LigaVon[g.AktSpieler]][g.NrVon[g.AktSpieler]] === 1) && (g.DFBDabei[g.LigaVon[g.AktSpieler]][g.NrVon[g.AktSpieler]] === 1)))) { pc = 0x28EC; continue; }
    if (g.Saison[1] >= 4) { pc = 0x28DF; continue; }
    Lc = 8000000;
    pc = 0x28E9; continue;
  case 0x28DF:
    Lc = 16000000;
  case 0x28E9:
    pc = 0x29DD; continue;
  case 0x28EC:
    if (!((g.EuropaDabei[g.LigaVon[g.AktSpieler]][g.NrVon[g.AktSpieler]] === 1) && (g.DFBDabei[g.LigaVon[g.AktSpieler]][g.NrVon[g.AktSpieler]] === 1))) { pc = 0x2981; continue; }
    if (g.Saison[1] >= 4) { pc = 0x2975; continue; }
    Lc = 6000000;
    pc = 0x29DD; continue;
  case 0x2975:
    Lc = 12000000;
    pc = 0x29DD; continue;
  case 0x2981:
    Lc = TRUNC(17 - g.v158c);
    Lc = TRUNC((Lc * 1000000) / g.LigaVon[g.AktSpieler]);
    if (Lc >= 2000000) { pc = 0x29DD; continue; }
    Lc = 2000000;
  case 0x29DD:
    g.v1658$ = STR$(Lc);
    if (LEN(g.v1658$) !== 7) { pc = 0x2A4D; continue; }
    g.v1654$ = LEFT$(g.v1658$, 1) + "." + MID$(g.v1658$, 2, 3) + "." + MID$(g.v1658$, 5, 3);
    pc = 0x2AAB; continue;
  case 0x2A4D:
    if (LEN(g.v1658$) !== 8) { pc = 0x2AAB; continue; }
    g.v1654$ = LEFT$(g.v1658$, 2) + "." + MID$(g.v1658$, 3, 3) + "." + MID$(g.v1658$, 6, 3);
  case 0x2AAB:
    g.v1650$ = STR$(g.Saison[g.AktSpieler] + 2010);
    g.v16a8$ = "   Manager, " + TRIM$(g.ManagerName$[g.AktSpieler]) + MKL$(538976380) + g.Meldung$ + " macht für " + g.v1650$ + "|   ein Angebot für Trikot-Werbung|   von " + g.v1654$ + " Euro";
    await P10_73C8();
    g.Wahl = (await ALERT(1, g.v16a8$, 0, "Ja|Nein"));
    if (g.Wahl === 1) { pc = 0x2B83; continue; }
    pc = 0x2C2F; continue;
  case 0x2B83:
    g.A1e10$[g.AktSpieler] = g.Meldung$;
    g.A1e20$[g.AktSpieler] = g.v1658$;
    g.A1a70[g.AktSpieler] = 1;
    g.v13b8 = TRUNC(INT(Lc / 100) * 6.54);
    Lc = Lc - g.v13b8;
    g.EinnahmenSumme[g.AktSpieler] = g.EinnahmenSumme[g.AktSpieler] + Lc;
    g.Kapital[g.AktSpieler] = g.Kapital[g.AktSpieler] + Lc;
  case 0x2C2F:
    L4 = 0;
    L2 = 0;
    L8 = 0;
    L6 = 0;
    Lc = 0;
    La = 0;
    g.Wahl = 0;
    g.v13b8 = 0;
  case 0x2C4C:
    return;
  default: throw new Error("Sprungziel " + pc);
  }
}
async function M_Stadion() {
  let pc = 0;
  for (;;) switch (pc) {
  case 0:
    await P10_7604();
    SETMOUSE(675, 500);
    if (g.Stadion[g.LigaVon[g.AktSpieler]][g.NrVon[g.AktSpieler]] >= 220000) { pc = 0x2C9F; continue; }
    g.v13a0 = 1;
    pc = 0x2CD9; continue;
  case 0x2C9F:
    if (g.Stadion[g.LigaVon[g.AktSpieler]][g.NrVon[g.AktSpieler]] < 220000) { pc = 0x2CD9; continue; }
    g.v13a0 = 2;
  case 0x2CD9:
    DEFFILL(0);
    PBOX(205, 11, 1245, 185);
    PBOX(449, 230, 920, 555);
    PBOX(974, 240, 1224, 310);
    PBOX(974, 380, 1224, 455);
    PBOX(34, 230, 390, 520);
    PBOX(144, 616, 1294, 732);
    DEFFILL(8);
    PBOX(200, 16, 1240, 190);
    PBOX(30, 235, 385, 525);
    LINIE_VON(375, 30);
    LINIE_BIS(375, 390);
    PBOX(970, 245, 1220, 315);
    PBOX(970, 385, 1220, 460);
    PBOX(445, 235, 915, 560);
    LINIE_VON(375, 445);
    LINIE_BIS(375, 915);
    PBOX(140, 620, 1290, 736);
    COLOR(g.FarbeDunkelrot);
    await SCHRIFT(0, 700, 0, 70, 0, 1);
    TEXT(440, 30, "Stadion umbauen!");
    TEXT(248, 110, "Maximal 220.000 Zuschauer!");
    await SCHRIFT(0, 700, 0, 32, 0, 1);
    TEXT(485, 395, "Rechts einstellen, dann");
    TEXT(515, 435, "in diesem Feld, die");
    TEXT(485, 475, "linke Maustaste drücken");
    TEXT(485, 515, "Rechte Maustaste FERTIG");
    COLOR(g.FarbeBlau);
    TEXT(100, 260, "Stadiongröße:");
    TEXT(210, 680, "Stadion um 1.000 Zuschauer verkleinern: Kosten 100.000 Euro");
    if (g.v13a0 !== 1) { pc = 0x2F06; continue; }
    COLOR(g.FarbeDunkelrot);
    TEXT(1000, 263, "Vergrößern:");
    COLOR(g.FarbeBlau);
    TEXT(1000, 410, "Verkleinern:");
    pc = 0x2F52; continue;
  case 0x2F06:
    if (g.v13a0 !== 2) { pc = 0x2F52; continue; }
    COLOR(g.FarbeBlau);
    TEXT(1000, 263, "Vergrößern:");
    COLOR(g.FarbeDunkelrot);
    TEXT(1000, 410, "Verkleinern:");
  case 0x2F52:
    COLOR(g.FarbeBlau);
  case 0x2F5C:
    if (g.Stadion[g.LigaVon[g.AktSpieler]][g.NrVon[g.AktSpieler]] < 200000) { pc = 0x2FAE; continue; }
    TEXT(210, 640, "Stadion um 1.000 Zuschauer erweitern: Kosten 25.000.000 Euro");
    g.v1480 = 25000000;
    pc = 0x2FFE; continue;
  case 0x2FAE:
    if (g.Stadion[g.LigaVon[g.AktSpieler]][g.NrVon[g.AktSpieler]] < 150000) { pc = 0x3000; continue; }
    TEXT(210, 640, "Stadion um 1.000 Zuschauer erweitern: Kosten 17.000.000 Euro");
    g.v1480 = 17000000;
  case 0x2FFE:
    pc = 0x3050; continue;
  case 0x3000:
    if (g.Stadion[g.LigaVon[g.AktSpieler]][g.NrVon[g.AktSpieler]] < 100000) { pc = 0x3052; continue; }
    TEXT(210, 640, "Stadion um 1.000 Zuschauer erweitern: Kosten 10.000.000 Euro");
    g.v1480 = 10000000;
  case 0x3050:
    pc = 0x30A2; continue;
  case 0x3052:
    if (g.Stadion[g.LigaVon[g.AktSpieler]][g.NrVon[g.AktSpieler]] < 50000) { pc = 0x30A4; continue; }
    TEXT(210, 640, "Stadion um 1.000 Zuschauer erweitern: Kosten 5.000.000 Euro");
    g.v1480 = 5000000;
  case 0x30A2:
    pc = 0x30F4; continue;
  case 0x30A4:
    if (g.Stadion[g.LigaVon[g.AktSpieler]][g.NrVon[g.AktSpieler]] < 40000) { pc = 0x30F6; continue; }
    TEXT(210, 640, "Stadion um 1.000 Zuschauer erweitern: Kosten 3.000.000 Euro");
    g.v1480 = 3000000;
  case 0x30F4:
    pc = 0x3169; continue;
  case 0x30F6:
    if (g.Stadion[g.LigaVon[g.AktSpieler]][g.NrVon[g.AktSpieler]] < 30000) { pc = 0x3148; continue; }
    TEXT(210, 640, "Stadion um 1.000 Zuschauer erweitern: Kosten 2.000.000 Euro");
    g.v1480 = 2000000;
    pc = 0x3169; continue;
  case 0x3148:
    TEXT(210, 640, "Stadion um 1.000 Zuschauer erweitern: Kosten 1.000.000 Euro");
    g.v1480 = 1000000;
  case 0x3169:
    TEXT(90, 400, "K a p i t a l:");
    PRINT_AT(4, 10);
    PRINT_USING("###,### Zuschauer", g.Stadion[g.LigaVon[g.AktSpieler]][g.NrVon[g.AktSpieler]]);
    PRINT("", 1);
    PRINT_AT(4, 15);
    PRINT_USING("###,###,### Euro", g.Kapital[g.AktSpieler]);
    PRINT("", 1);
  case 0x3218:
    g.v13f0 = 0;
    g.v140c = 0;
    g.v15a0 = 0;
    g.Wahl = 0;
    PRINT_AT(29, 8);
    PRINT_USING("###,###,### Euro für", g.v140c);
    PRINT("", 1);
    PRINT_AT(33, 10);
    PRINT_USING("###,### Zuschauer", g.v13f0);
    PRINT("", 1);
  case 0x3291:
    await P10_766E();
    if (!((g.v13f0 === 0) && (g.v1354 === 2))) { pc = 0x32BF; continue; }
    pc = 0x3DDE; continue;
  case 0x32BF:
    if (!((g.Stadion[g.LigaVon[g.AktSpieler]][g.NrVon[g.AktSpieler]] < 220000) && (((((g.v1398 >= 971) && (g.v1354 === 1)) && (g.v1398 < 1220)) && (g.v139c >= 241)) && (g.v139c < 310)))) { pc = 0x33D4; continue; }
    COLOR(g.FarbeDunkelrot);
    TEXT(1000, 263, "Vergrößern:");
    COLOR(g.FarbeBlau);
    TEXT(1000, 410, "Verkleinern:");
    g.v13a0 = 1;
    g.v13f0 = 0;
    g.v140c = 0;
    g.v15a0 = 0;
    pc = 0x3799; continue;
  case 0x33D4:
    if (!((g.v139c < 460) && ((((g.v1398 >= 971) && (g.v1354 === 1)) && (g.v1398 < 1220)) && (g.v139c >= 381)))) { pc = 0x34AF; continue; }
    COLOR(g.FarbeBlau);
    TEXT(1000, 263, "Vergrößern:");
    COLOR(g.FarbeDunkelrot);
    TEXT(1000, 410, "Verkleinern:");
    g.v13a0 = 2;
    g.v13f0 = 0;
    g.v140c = 0;
    g.v15a0 = 0;
    pc = 0x3799; continue;
  case 0x34AF:
    if ((g.v139c < 560) && (((((g.v1354 === 1) && (g.v13a0 >= 1)) && (g.v1398 >= 446)) && (g.v1398 < 920)) && (g.v139c >= 376))) { pc = 0x3549; continue; }
    pc = 0x3674; continue;
  case 0x3549:
    g.v15a0 = g.v15a0 + 1;
    g.v13f0 = g.v15a0 * 1000;
    if (g.v13a0 !== 1) { pc = 0x3599; continue; }
    g.v140c = g.v1480 * g.v15a0;
    pc = 0x35C0; continue;
  case 0x3599:
    if (g.v13a0 !== 2) { pc = 0x35C0; continue; }
    g.v140c = g.v15a0 * 100000;
  case 0x35C0:
    if (g.Kapital[g.AktSpieler] >= g.v140c) { pc = 0x3799; continue; }
    SETMOUSE(710, 475);
    g.v0444 = (await ALERT(3, "  |     Ohne Moos...nichts los| |     das Kapital reicht nicht aus.", 1, MKI$(25153)));
    g.v1308 = g.v0444;
    g.v15a0 = g.v15a0 - 1;
    g.v13f0 = g.v13f0 - 1000;
    if (g.v13a0 !== 1) { pc = 0x3658; continue; }
    g.v140c = g.v140c - g.v1480;
    pc = 0x3671; continue;
  case 0x3658:
    if (g.v13a0 !== 2) { pc = 0x3671; continue; }
    g.v140c = g.v140c - 100000;
  case 0x3671:
    pc = 0x3799; continue;
  case 0x3674:
    if ((g.v139c < 530) && (((((g.v1354 === 1) && (g.v13a0 >= 1)) && (g.v1398 >= 741)) && (g.v1398 < 920)) && (g.v139c >= 376))) { pc = 0x370E; continue; }
    pc = 0x3799; continue;
  case 0x370E:
    g.v15a0 = g.v15a0 - 1;
    if (g.v15a0 >= 1) { pc = 0x372F; continue; }
    g.v15a0 = 0;
  case 0x372F:
    g.v13f0 = g.v15a0 * 1000;
    if (g.v13a0 !== 1) { pc = 0x3772; continue; }
    g.v140c = g.v1480 * g.v15a0;
    pc = 0x3799; continue;
  case 0x3772:
    if (g.v13a0 !== 2) { pc = 0x3799; continue; }
    g.v140c = g.v15a0 * 100000;
  case 0x3799:
    COLOR(g.FarbeBlau);
    PRINT_AT(27, 8);
    PRINT_USING("##,###,###,### Euro für", g.v140c);
    PRINT("", 1);
    PRINT_AT(34, 10);
    PRINT_USING("###,### Zuschauer", g.v13f0);
    PRINT("", 1);
    await PAUSE(2);
    SETMOUSE(710, 490);
    if ((g.v13a0 === 1) && (g.Stadion[g.LigaVon[g.AktSpieler]][g.NrVon[g.AktSpieler]] < 30000)) { pc = 0x3864; continue; }
    pc = 0x38FB; continue;
  case 0x3864:
    if (!((g.v13a0 === 1) && ((g.Stadion[g.LigaVon[g.AktSpieler]][g.NrVon[g.AktSpieler]] + g.v13f0) >= 30000))) { pc = 0x38F8; continue; }
    g.v1658$ = "  Achtung ! Ab 30.000 Zuschauer|  steigen die Baukosten wegen|  Sicherheitsvorschriften auf |  2.000.000 für 1.000 Zuschauer !";
    g.v0444 = await ALERT(2, g.v1658$, 1, MKI$(19279));
    g.v1308 = g.v0444;
    g.v1354 = 2;
  case 0x38F8:
    pc = 0x3D6C; continue;
  case 0x38FB:
    if ((g.v13a0 === 1) && (g.Stadion[g.LigaVon[g.AktSpieler]][g.NrVon[g.AktSpieler]] < 40000)) { pc = 0x3948; continue; }
    pc = 0x39DF; continue;
  case 0x3948:
    if (!((g.v13a0 === 1) && ((g.Stadion[g.LigaVon[g.AktSpieler]][g.NrVon[g.AktSpieler]] + g.v13f0) >= 40000))) { pc = 0x39DC; continue; }
    g.v1658$ = "  Achtung ! Ab 40.000 Zuschauer|  steigen die Baukosten wegen|  Sicherheitsvorschriften auf |  3.000.000 für 1.000 Zuschauer !";
    g.v0444 = await ALERT(2, g.v1658$, 1, MKI$(19279));
    g.v1308 = g.v0444;
    g.v1354 = 2;
  case 0x39DC:
    pc = 0x3D6C; continue;
  case 0x39DF:
    if ((g.v13a0 === 1) && (g.Stadion[g.LigaVon[g.AktSpieler]][g.NrVon[g.AktSpieler]] < 50000)) { pc = 0x3A2C; continue; }
    pc = 0x3AC3; continue;
  case 0x3A2C:
    if (!((g.v13a0 === 1) && ((g.Stadion[g.LigaVon[g.AktSpieler]][g.NrVon[g.AktSpieler]] + g.v13f0) >= 50000))) { pc = 0x3AC0; continue; }
    g.v1658$ = "  Achtung ! Ab 50.000 Zuschauer|  steigen die Baukosten wegen|  Sicherheitsvorschriften auf |  5.000.000 für 1.000 Zuschauer !";
    g.v0444 = await ALERT(2, g.v1658$, 1, MKI$(19279));
    g.v1308 = g.v0444;
    g.v1354 = 2;
  case 0x3AC0:
    pc = 0x3D6C; continue;
  case 0x3AC3:
    if ((g.v13a0 === 1) && (g.Stadion[g.LigaVon[g.AktSpieler]][g.NrVon[g.AktSpieler]] < 100000)) { pc = 0x3B10; continue; }
    pc = 0x3BA7; continue;
  case 0x3B10:
    if (!((g.v13a0 === 1) && ((g.Stadion[g.LigaVon[g.AktSpieler]][g.NrVon[g.AktSpieler]] + g.v13f0) >= 100000))) { pc = 0x3BA4; continue; }
    g.v1658$ = "  Achtung ! Ab 100.000 Zuschauer|  steigen die Baukosten wegen|  Sicherheitsvorschriften auf |  10.000.000 für 1.000 Zuschauer !";
    g.v0444 = await ALERT(2, g.v1658$, 1, MKI$(19279));
    g.v1308 = g.v0444;
    g.v1354 = 2;
  case 0x3BA4:
    pc = 0x3D6C; continue;
  case 0x3BA7:
    if ((g.v13a0 === 1) && (g.Stadion[g.LigaVon[g.AktSpieler]][g.NrVon[g.AktSpieler]] < 150000)) { pc = 0x3BF4; continue; }
    pc = 0x3C8B; continue;
  case 0x3BF4:
    if (!((g.v13a0 === 1) && ((g.Stadion[g.LigaVon[g.AktSpieler]][g.NrVon[g.AktSpieler]] + g.v13f0) >= 150000))) { pc = 0x3C88; continue; }
    g.v1658$ = "  Achtung ! Ab 150.000 Zuschauer|  steigen die Baukosten wegen|  Sicherheitsvorschriften auf |  17.000.000 für 1.000 Zuschauer !";
    g.v0444 = await ALERT(2, g.v1658$, 1, MKI$(19279));
    g.v1308 = g.v0444;
    g.v1354 = 2;
  case 0x3C88:
    pc = 0x3D6C; continue;
  case 0x3C8B:
    if ((g.v13a0 === 1) && (g.Stadion[g.LigaVon[g.AktSpieler]][g.NrVon[g.AktSpieler]] < 200000)) { pc = 0x3CD8; continue; }
    pc = 0x3D6C; continue;
  case 0x3CD8:
    if (!((g.v13a0 === 1) && ((g.Stadion[g.LigaVon[g.AktSpieler]][g.NrVon[g.AktSpieler]] + g.v13f0) >= 200000))) { pc = 0x3D6C; continue; }
    g.v1658$ = "  Achtung ! Ab 200.000 Zuschauer|  steigen die Baukosten wegen|  Sicherheitsvorschriften auf |  25.000.000 für 1.000 Zuschauer !";
    g.v0444 = await ALERT(2, g.v1658$, 1, MKI$(19279));
    g.v1308 = g.v0444;
    g.v1354 = 2;
  case 0x3D6C:
    if (((g.v13a0 === 1) && ((g.Stadion[g.LigaVon[g.AktSpieler]][g.NrVon[g.AktSpieler]] + g.v13f0) >= 220000)) || (g.v1354 === 2)) { pc = 0x3DDE; continue; }
    pc = 0x3291; continue;
  case 0x3DDE:
    if (!((g.v13f0 === 0) && (g.v1354 === 2))) { pc = 0x3E07; continue; }
    pc = 0x3F08; continue;
  case 0x3E07:
    if (g.Kapital[g.AktSpieler] < g.v140c) { pc = 0x3EFD; continue; }
    g.v164c$ = punkte(g.v13f0);
    SETMOUSE(700, 475);
    if (g.v13a0 !== 1) { pc = 0x3EA2; continue; }
    g.v1658$ = " |   Du möchtest Dein Stadion| |    um " + g.v164c$ + " vergrößern ?";
    g.Wahl = (await ALERT(2, g.v1658$, 1, "OK|Nein"));
    pc = 0x3EF5; continue;
  case 0x3EA2:
    if (g.v13a0 !== 2) { pc = 0x3EF5; continue; }
    g.v1658$ = "  |   Du möchtest Dein Stadion| |    um " + g.v164c$ + " verkleinern ?";
    g.Wahl = (await ALERT(2, g.v1658$, 1, "OK|Nein"));
  case 0x3EF5:
    g.v1354 = 0;
  case 0x3EFD:
    if (g.Wahl === 1) { pc = 0x3F08; continue; }
    pc = 0x3218; continue;
  case 0x3F08:
    if (!((g.v13f0 === 0) || (g.v1354 === 2))) { pc = 0x3F31; continue; }
    pc = 0x404A; continue;
  case 0x3F31:
    if (g.v13a0 !== 1) { pc = 0x3F7B; continue; }
    g.Stadion[g.LigaVon[g.AktSpieler]][g.NrVon[g.AktSpieler]] = g.Stadion[g.LigaVon[g.AktSpieler]][g.NrVon[g.AktSpieler]] + g.v13f0;
    pc = 0x3FC3; continue;
  case 0x3F7B:
    if (g.v13a0 !== 2) { pc = 0x3FC3; continue; }
    g.Stadion[g.LigaVon[g.AktSpieler]][g.NrVon[g.AktSpieler]] = g.Stadion[g.LigaVon[g.AktSpieler]][g.NrVon[g.AktSpieler]] - g.v13f0;
  case 0x3FC3:
    g.Kapital[g.AktSpieler] = g.Kapital[g.AktSpieler] - g.v140c;
    g.AusgabenSumme[g.AktSpieler] = g.AusgabenSumme[g.AktSpieler] + g.v140c;
    if ((g.Stadion[g.LigaVon[g.AktSpieler]][g.NrVon[g.AktSpieler]] >= 220000) || (g.v1354 === 2)) { pc = 0x404A; continue; }
    pc = 0x2F5C; continue;
  case 0x404A:
    SETMOUSE(260, 250);
    return;
  default: throw new Error("Sprungziel " + pc);
  }
}
async function M_Kredit() {
  let pc = 0;
  for (;;) switch (pc) {
  case 0:
    SETMOUSE(400, 490);
    g.v1606 = (await LOADBMP(g.Pfad$ + "\\kredit.bmp"));
    COLOR(0);
    BACKCOLOR(g.FarbeGrau);
    DEFFILL(8);
    PBOX(100, 5, 1310, 800);
    PUT(850, 400, g.v1606);
    FREEBMP(g.v1606);
    COLOR(0);
    BACKCOLOR(g.FarbeGrau);
    PBOX(440, 15, 1030, 130);
    PBOX(140, 180, 500, 750);
    PBOX(860, 180, 1200, 300);
    LINIE_VON(270, 140);
    LINIE_BIS(270, 500);
    LINIE_VON(360, 140);
    LINIE_BIS(360, 500);
    LINIE_VON(440, 140);
    LINIE_BIS(440, 500);
    LINIE_VON(520, 140);
    LINIE_BIS(520, 500);
    LINIE_VON(600, 140);
    LINIE_BIS(600, 500);
    COLOR(g.FarbeDunkelrot);
    await SCHRIFT(0, 700, 0, 48, 0, 1);
    TEXT(520, 23, "S P A R K A S S E");
    TEXT(490, 75, TRIM$(g.SpielerVerein$[g.AktSpieler]));
    await SCHRIFT(0, 700, 0, 32, 0, 1);
    TEXT(200, 195, "K a p i t a l");
    TEXT(190, 280, "S c h u l d e n");
    TEXT(930, 200, "Kredit-Höhe");
    TEXT(180, 385, "Maximaler Kredit");
    COLOR(0); PBOX(140, 40, 400, 100); COLOR(g.FarbeBlau); await SCHRIFT(0, 700, 0, 22, 0, 1); TEXT(166, 59, "Cheat 100.000.000 €"); COLOR(g.FarbeDunkelrot); await SCHRIFT(0, 700, 0, 32, 0, 1);
    TEXT(200, 465, "Maximal tilgen");
    TEXT(230, 547, "Umschulden");
    TEXT(830, 660, "Bitte bedienen Sie sich,");
    TEXT(830, 700, "habe momentan keine Zeit.");
    COLOR(g.FarbeBlau);
    await SCORE_BERECHNEN();
    g.v1438 = (idiv(g.Score, 20)) * 1000000;
    g.v164c$ = STR$(g.v1438);
    await P8_4AE4(g.v1438);
    TEXT(910, 245, g.v164c$ + " Euro");
  case 0x42E9:
    g.v164c$ = STR$(g.Schulden[g.AktSpieler]);
    await P8_4AE4(g.Schulden[g.AktSpieler]);
    TEXT(150, 315, SPACE$(20)); TEXT(Math.min(210, 490 - 17 * LEN(g.v164c$ + " Euro")), 315, g.v164c$ + " Euro");
    g.v164c$ = STR$(g.Kapital[g.AktSpieler]);
    await P8_4AE4(g.Kapital[g.AktSpieler]);
    TEXT(150, 230, SPACE$(20)); TEXT(Math.min(210, 490 - 17 * LEN(g.v164c$ + " Euro")), 230, g.v164c$ + " Euro");
  case 0x43BD:
    g.v15a0 = 0;
    g.v13a0 = 0;
    g.v1354 = 0;
    g.Wahl = 0;
    g.v13a4 = 0;
    g.v15a4 = 0;
    await PAUSE(3);
  case 0x43E7:
    COLOR(0);
    if (g.Schulden[g.AktSpieler] < g.v1438) { pc = 0x446B; continue; }
    PBOX(140, 600, 500, 750);
    COLOR(g.FarbeDunkelrot);
    TEXT(180, 620, "Mit den Schulden");
    TEXT(180, 660, "würdest Du keine");
    TEXT(180, 700, "Lizenz erhalten!");
    pc = 0x449B; continue;
  case 0x446B:
    PBOX(140, 600, 500, 750);
    COLOR(g.FarbeDunkelrot);
    TEXT(180, 660, "Bitte auswählen!");
  case 0x449B:
    COLOR(g.FarbeBlau);
    await P10_766E();
    if (!((g.v1354 === 1) && g.v1398 >= 140 && g.v1398 <= 400 && g.v139c >= 40 && g.v139c <= 100)) { pc = 0x4546; continue; }
    g.Kapital[g.AktSpieler] = Math.min(g.Kapital[g.AktSpieler] + 100000000, 2000000000);
    await SCORE_BERECHNEN(); g.v1438 = (idiv(g.Score, 20)) * 1000000; g.v164c$ = STR$(g.v1438); await P8_4AE4(g.v1438); TEXT(910, 245, (g.v164c$ + " Euro").padEnd(16));
    pc = 0x42E9; continue;
  case 0x4546:
    if (!((g.v139c < 440) && ((((g.v1398 >= 141) && (g.v1354 === 1)) && (g.v1398 < 500)) && (g.v139c >= 361)))) { pc = 0x4602; continue; }
    g.v15a4 = g.v1438 - g.Schulden[g.AktSpieler];
    g.v13a0 = 1;
    g.v1354 = 2;
    pc = 0x4824; continue;
  case 0x4602:
    if (!((g.v139c < 600) && ((((g.v1398 >= 141) && (g.v1354 === 1)) && (g.v1398 < 500)) && (g.v139c >= 521)))) { pc = 0x46E7; continue; }
    if (g.Kapital[g.AktSpieler] >= 0) { pc = 0x46E4; continue; }
    g.v138c = g.Kapital[g.AktSpieler] + 1000000000;
    g.v15a4 = 1000000000 - g.v138c;
    g.v13a0 = 3;
    g.v1354 = 2;
  case 0x46E4:
    pc = 0x4824; continue;
  case 0x46E7:
    if ((g.Schulden[g.AktSpieler] >= 1) && (((((g.v1398 >= 141) && (g.v1354 === 1)) && (g.v1398 < 500)) && (g.v139c >= 441)) && (g.v139c < 520))) { pc = 0x478D; continue; }
    pc = 0x4824; continue;
  case 0x478D:
    if (g.Kapital[g.AktSpieler] > g.Schulden[g.AktSpieler]) { pc = 0x47DB; continue; }
    g.v15a4 = g.Kapital[g.AktSpieler];
    pc = 0x4810; continue;
  case 0x47DB:
    if (g.Kapital[g.AktSpieler] < 1) { pc = 0x4810; continue; }
    g.v15a4 = g.Schulden[g.AktSpieler];
  case 0x4810:
    g.v13a0 = 2;
    g.v1354 = 2;
  case 0x4824:
    await PAUSE(4);
    if (g.v1354 === 2) { pc = 0x4835; continue; }
    pc = 0x43E7; continue;
  case 0x4835:
    if (HI(g.v1354) === 0) { pc = 0x483F; continue; }
    pc = 0x43E7; continue;
  case 0x483F:
    if (!((g.v1354 === 2) && (g.v13a0 === 0))) { pc = 0x4868; continue; }
    pc = 0x49FF; continue;
  case 0x4868:
    g.v164c$ = STR$(g.v15a4);
    await P8_4AE4(g.v15a4);
    SETMOUSE(685, 475);
    if ((g.v13a0 === 3) || (g.v13a0 === 1)) { pc = 0x48BF; continue; }
    pc = 0x4992; continue;
  case 0x48BF:
    if (!((g.v13a0 === 3) && (g.Kapital[g.AktSpieler] < 0))) { pc = 0x493C; continue; }
    g.v1658$ = "  | |     Möchtest Du  " + g.v164c$ + " Euro umschulden?|";
    g.Wahl = (await ALERT(2, g.v1658$, 1, "OK|Nein"));
    pc = 0x4990; continue;
  case 0x493C:
    if (g.v15a4 < 1) { pc = 0x4990; continue; }
    g.v1658$ = "  | |   Möchtest Du " + g.v164c$ + " Euro Kredit aufnehmen?| ";
    g.Wahl = (await ALERT(2, g.v1658$, 1, "OK|Nein"));
  case 0x4990:
    pc = 0x49F4; continue;
  case 0x4992:
    if (g.v13a0 !== 2) { pc = 0x49F4; continue; }
    g.v1658$ = "  | |    Möchtest Du  " + g.v164c$ + " Euro Kredit zurückzahlen?| ";
    if (g.v15a4 < 1) { pc = 0x49F4; continue; }
    g.Wahl = (await ALERT(2, g.v1658$, 1, "OK|Nein"));
  case 0x49F4:
    if (g.Wahl === 1) { pc = 0x49FF; continue; }
    pc = 0x43BD; continue;
  case 0x49FF:
    if (!((g.v1354 === 2) && (g.v13a0 === 0))) { pc = 0x4A28; continue; }
    pc = 0x4AD7; continue;
  case 0x4A28:
    if (!((g.v13a0 === 3) || (g.v13a0 === 1))) { pc = 0x4A8C; continue; }
    g.Schulden[g.AktSpieler] = g.Schulden[g.AktSpieler] + g.v15a4;
    g.Kapital[g.AktSpieler] = g.Kapital[g.AktSpieler] + g.v15a4;
    pc = 0x4AD4; continue;
  case 0x4A8C:
    if (g.v13a0 !== 2) { pc = 0x4AD4; continue; }
    g.Kapital[g.AktSpieler] = g.Kapital[g.AktSpieler] - g.v15a4;
    g.Schulden[g.AktSpieler] = g.Schulden[g.AktSpieler] - g.v15a4;
  case 0x4AD4:
    pc = 0x42E9; continue;
  case 0x4AD7:
    SETMOUSE(600, 50);
    return;
  default: throw new Error("Sprungziel " + pc);
  }
}
async function P8_4AE4() { g.v164c$ = punkte(g.v164c$); return;
  let pc = 0;
  for (;;) switch (pc) {
  case 0:
    if (LEN(g.v164c$) !== 10) { pc = 0x4B53; continue; }
    g.v164c$ = LEFT$(g.v164c$, 1) + "." + MID$(g.v164c$, 2, 3) + MID$(g.v164c$, 5, 3) + "." + RIGHT$(g.v164c$, 3);
    pc = 0x4BAD; continue;
  case 0x4B53:
    if (LEN(g.v164c$) !== 9) { pc = 0x4BAF; continue; }
    g.v164c$ = LEFT$(g.v164c$, 3) + "." + MID$(g.v164c$, 4, 3) + "." + RIGHT$(g.v164c$, 3);
  case 0x4BAD:
    pc = 0x4C09; continue;
  case 0x4BAF:
    if (LEN(g.v164c$) !== 8) { pc = 0x4C0B; continue; }
    g.v164c$ = LEFT$(g.v164c$, 2) + "." + MID$(g.v164c$, 3, 3) + "." + RIGHT$(g.v164c$, 3);
  case 0x4C09:
    pc = 0x4C62; continue;
  case 0x4C0B:
    if (LEN(g.v164c$) !== 7) { pc = 0x4C64; continue; }
    g.v164c$ = LEFT$(g.v164c$, 1) + "." + MID$(g.v164c$, 2, 3) + "." + RIGHT$(g.v164c$, 3);
  case 0x4C62:
    pc = 0x4CDC; continue;
  case 0x4C64:
    if (LEN(g.v164c$) !== 6) { pc = 0x4CA1; continue; }
    g.v164c$ = LEFT$(g.v164c$, 3) + "." + RIGHT$(g.v164c$, 3);
    pc = 0x4D16; continue;
  case 0x4CA1:
    if (LEN(g.v164c$) !== 5) { pc = 0x4CDE; continue; }
    g.v164c$ = LEFT$(g.v164c$, 2) + "." + RIGHT$(g.v164c$, 3);
  case 0x4CDC:
    pc = 0x4D16; continue;
  case 0x4CDE:
    if (LEN(g.v164c$) !== 4) { pc = 0x4D16; continue; }
    g.v164c$ = LEFT$(g.v164c$, 1) + "." + RIGHT$(g.v164c$, 3);
  case 0x4D16:
    return;
  default: throw new Error("Sprungziel " + pc);
  }
}
async function P8_4D1A() {
  let L2 = 0, L4 = 0, L8 = 0, L9 = 0;
  let pc = 0;
  for (;;) switch (pc) {
  case 0:
    if (g.Spieltag >= 3) { pc = 0x4D37; continue; }
    pc = 0x502D; continue;
  case 0x4D37:
    L4 = 1;
    pc = 0x4D8A; continue;
  case 0x4D3D:
    if (!(g.TabName$[g.LigaVon[g.AktSpieler]][L4] === g.SpielerVerein$[g.AktSpieler])) { pc = 0x4D7E; continue; }
    L8 = L4;
  case 0x4D7E:
    L4 = L4 + 1;
  case 0x4D8A:
    if (L4 <= 16) { pc = 0x4D3D; continue; }
    L4 = 0;
    L2 = 0;
    L9 = 0;
  case 0x4DA8:
    L9 = L9 + 1;
    if (g.A1b00[L9] !== 3) { pc = 0x4DCC; continue; }
    pc = 0x5020; continue;
  case 0x4DCC:
    if (g.LigaVon[g.AktSpieler] === 2) { pc = 0x4DE7; continue; }
    pc = 0x4EBE; continue;
  case 0x4DE7:
    if (HI(g.LigaVon[g.AktSpieler]) === 0) { pc = 0x4DEE; continue; }
    pc = 0x4EBE; continue;
  case 0x4DEE:
    g.v13a0 = TRUNC(RANDOM(20, 544272)) + 1;
    if (!((g.v13a0 >= 13) && ((L8 < 5) && (L8 >= 1)))) { pc = 0x4E7A; continue; }
    g.A1b10[L9] = 4;
    pc = 0x4EBB; continue;
  case 0x4E7A:
    if (g.v13a0 < 18) { pc = 0x4EA3; continue; }
    g.A1b10[L9] = 3;
    pc = 0x4EBB; continue;
  case 0x4EA3:
    g.A1b10[L9] = 2;
  case 0x4EBB:
    pc = 0x4FAB; continue;
  case 0x4EBE:
    if (g.LigaVon[g.AktSpieler] === 1) { pc = 0x4ED7; continue; }
    pc = 0x4FAB; continue;
  case 0x4ED7:
    if (HI(g.LigaVon[g.AktSpieler]) === 0) { pc = 0x4EDE; continue; }
    pc = 0x4FAB; continue;
  case 0x4EDE:
    g.v13a0 = TRUNC(RANDOM(20, 544512)) + 1;
    if (!((g.v13a0 >= 13) && ((L8 < 5) && (L8 >= 1)))) { pc = 0x4F6A; continue; }
    g.A1b10[L9] = 5;
    pc = 0x4FAB; continue;
  case 0x4F6A:
    if (g.v13a0 < 11) { pc = 0x4F93; continue; }
    g.A1b10[L9] = 4;
    pc = 0x4FAB; continue;
  case 0x4F93:
    g.A1b10[L9] = 3;
  case 0x4FAB:
    g.v13a0 = TRUNC(RANDOM(16 - L8, 544721)) + 1;
    if (g.v13a0 >= 7) { pc = 0x4FFA; continue; }
    g.A1b00[L9] = 1;
    pc = 0x5020; continue;
  case 0x4FFA:
    if (g.v13a0 < 7) { pc = 0x5020; continue; }
    g.A1b00[L9] = 0;
  case 0x5020:
    if (L9 === 20) { pc = 0x502D; continue; }
    pc = 0x4DA8; continue;
  case 0x502D:
    return;
  default: throw new Error("Sprungziel " + pc);
  }
}
async function M_BandenWerbung() {
  let pc = 0;
  for (;;) switch (pc) {
  case 0:
    if ((g.Spieltag >= 3) && (g.A1b20[g.AktSpieler] < 3)) { pc = 0x506E; continue; }
    pc = 0x56C3; continue;
  case 0x506E:
    await P10_7604();
    DEFFILL(0);
    PBOX(115, 20, 1300, 800);
    DEFFILL(8);
    PBOX(120, 25, 1295, 795);
    await SCHRIFT(0, 700, 0, 64, 0, 1);
    SETMOUSE(680, 400);
    COLOR(g.FarbeDunkelrot);
    TEXT(190, 50, "Banden - Werbung für " + STR$(g.Saison[g.AktSpieler]) + ".Saison");
    await SCHRIFT(0, 700, 0, 36, 0, 1);
    TEXT(190, 115, "In jeder Saison können 3 Angebote angenommen werden !");
  case 0x512E:
    COLOR(g.FarbeDunkelrot);
    TEXT(400, 160, "Angenommene Banden-Werbe-Angebote " + STR$(g.A1b20[g.AktSpieler]));
    await SCHRIFT(0, 700, 0, 48, 0, 1);
    PRINT_AT(12, 14);
    PRINT(CHR$(32), 1);
    PRINT_AT(12, 14);
    PRINT("K A P I T A L : ", 0);
    PRINT_USING("###,###,### Euro", g.Kapital[g.AktSpieler]);
    PRINT("", 1);
    RESTORE(0x493D);
    await SCHRIFT(0, 700, 0, 36, 0, 1);
    g.v1619 = 0;
    g.v1378 = 0;
    g.v1384 = 0;
    g.v1386 = 0;
  case 0x5204:
    g.v1619 = g.v1619 + 1;
    g.v1378 = g.v1378 + 1;
    g.v16ac$ = READ$();
    g.A1e30$[g.v1619] = g.v16ac$ + SPACE$(TRUNC(14 - LEN(g.v16ac$)));
    if (g.A1b00[g.v1619] < 1) { pc = 0x5287; continue; }
    COLOR(g.FarbeGraublau);
    pc = 0x52AA; continue;
  case 0x5287:
    if (g.A1b00[g.v1619] !== 0) { pc = 0x52AA; continue; }
    COLOR(g.FarbeBlau);
  case 0x52AA:
    PRINT_AT(g.v1384 + 11, g.v1378 + 6);
    PRINT(g.A1e30$[g.v1619], 0);
    PRINT(STR$(g.A1b10[g.v1619]), 0);
    PRINT(".000.000", 1);
    if (g.v1378 !== 10) { pc = 0x5316; continue; }
    g.v1384 = 30;
    g.v1386 = 0;
    g.v1378 = 0;
  case 0x5316:
    if (g.v1619 === 20) { pc = 0x5323; continue; }
    pc = 0x5204; continue;
  case 0x5323:
    await P10_766E();
    g.v15a8 = (idiv(g.v139c - 253, 36)) + 1;
    if (!((g.v15a8 >= 11) || (g.v15a8 < 1))) { pc = 0x537B; continue; }
    g.v15a8 = 1;
  case 0x537B:
    if ((g.A1b00[g.v15a8] === 0) && (((((g.v1398 >= 201) && (g.v1354 === 1)) && (g.v1398 < 650)) && (g.v139c >= 254)) && (g.v139c < 615))) { pc = 0x541D; continue; }
    pc = 0x54D8; continue;
  case 0x541D:
    SETMOUSE(680, 470);
    g.Meldung$ = g.A1e30$[g.v15a8];
    g.v16a8$ = "  Manager, " + TRIM$(g.ManagerName$[g.AktSpieler]) + "|   Du möchtest das Angebot von|   " + STR$(g.A1b10[g.v15a8]) + ".000.000 Euro von " + TRIM$(g.Meldung$);
    g.Wahl = (await ALERT(1, g.v16a8$, 0, "Ja|Nein"));
    await P8_571A();
    pc = 0x563C; continue;
  case 0x54D8:
    if ((g.A1b00[g.v15a8 + 10] === 0) && (((((g.v1398 >= 771) && (g.v1354 === 1)) && (g.v1398 < 1225)) && (g.v139c >= 254)) && (g.v139c < 615))) { pc = 0x557A; continue; }
    pc = 0x563C; continue;
  case 0x557A:
    SETMOUSE(680, 470);
    g.v15a8 = g.v15a8 + 10;
    g.Meldung$ = g.A1e30$[g.v15a8];
    g.v16a8$ = "   Manager, " + TRIM$(g.ManagerName$[g.AktSpieler]) + "|    Du möchtest das Angebot von|    " + STR$(g.A1b10[g.v15a8]) + ".000.000 Euro von " + TRIM$(g.Meldung$);
    g.Wahl = (await ALERT(1, g.v16a8$, 0, "Ja|Nein"));
    await P8_571A();
  case 0x563C:
    if ((g.A1b20[g.AktSpieler] === 3) || ((g.v1354 === 2) || (g.Wahl === 1))) { pc = 0x568A; continue; }
    pc = 0x5323; continue;
  case 0x568A:
    if ((g.A1b20[g.AktSpieler] === 3) || (g.v1354 === 2)) { pc = 0x56C1; continue; }
    pc = 0x512E; continue;
  case 0x56C1:
    pc = 0x5717; continue;
  case 0x56C3:
    if (g.A1b20[g.AktSpieler] !== 3) { pc = 0x56FC; continue; }
    g.v1634$ = "In jeder Saison sind nur 3 Banden-";
    g.v1638$ = "werbungsverträge möglich !";
    await P10_7142();
    pc = 0x5717; continue;
  case 0x56FC:
    g.v1634$ = "Bandenwerbungsverträge gibt es erst ab";
    g.v1638$ = "dem 3.Spieltag !";
    await P10_7142();
  case 0x5717:
    return;
  default: throw new Error("Sprungziel " + pc);
  }
}
async function P8_571A() {
  let pc = 0;
  for (;;) switch (pc) {
  case 0:
    if (g.Wahl === 1) { pc = 0x5728; continue; }
    pc = 0x582E; continue;
  case 0x5728:
    g.A1b20[g.AktSpieler] = g.A1b20[g.AktSpieler] + 1;
    g.A1e40$[g.AktSpieler][g.A1b20[g.AktSpieler]] = g.A1e30$[g.v15a8] + STR$(g.A1b10[g.v15a8]);
    g.A1b00[g.v15a8] = 5;
    g.v1354 = g.A1b10[g.v15a8] * 1000000;
    g.v13b8 = TRUNC(INT((g.v1354 / 100) * 6.54));
    g.v1354 = g.v1354 - g.v13b8;
    g.Kapital[g.AktSpieler] = g.Kapital[g.AktSpieler] + g.v1354;
    g.EinnahmenSumme[g.AktSpieler] = g.EinnahmenSumme[g.AktSpieler] + g.v1354;
  case 0x582E:
    return;
  default: throw new Error("Sprungziel " + pc);
  }
}
async function P9_0000() { g.v15ac = 0;
  let pc = 0;
  for (;;) switch (pc) {
  case 0:
    g.v15f4 = GET(0, 0, g.FensterBreite, g.FensterHoehe);
    DEFFILL(8);
    COLOR(0);
    PBOX(360, 30, 1100, 750);
    if (g.v1408 !== 0) { pc = 0x0051; continue; }
    BOX(580, 670, 900, 720);
  case 0x0051:
    COLOR(g.FarbeDunkelrot);
    await SCHRIFT(0, 700, 0, 48, 0, 1);
    TEXT(385, 32, "Info:");
    await SCHRIFT(0, 700, 0, 32, 0, 1);
    COLOR(0);
    PRINT_AT(23, 3);
    PRINT("Aktueller Spieltag         :          ", 0);
    PRINT_USING(MKI$(8995), g.Spieltag);
    PRINT("", 1);
    PRINT_AT(23, 4);
    PRINT("Anzahl Saison", 1);
    PRINT_AT(23, 5);
    PRINT("Anzahl der Spiele (Saison)", 1);
    PRINT_AT(23, 6);
    PRINT("Rest der Vertragslaufzeit", 1);
    PRINT_AT(23, 7);
    PRINT("Vertragslaufzeit in Jahren", 1);
    PRINT_AT(23, 8);
    PRINT("Gehalt je Spiel", 1);
    PRINT_AT(23, 9);
    PRINT("Spieler - Verkaufswert", 1);
    PRINT_AT(23, 12);
    PRINT("Spieler - Stärke", 1);
    PRINT_AT(23, 13);
    PRINT("Spieler - Punkte", 1);
    PRINT_AT(23, 14);
    PRINT("Spieler - Kraft", 1);
    PRINT_AT(23, 15);
    PRINT("Anzahl der Tore", 1);
    PRINT_AT(23, 16);
    PRINT("Gelbe Karten", 1);
    PRINT_AT(23, 17);
    PRINT("Rote Karten", 1);
    PRINT_AT(23, 18);
    PRINT("Verletzungen", 1);
    PRINT_AT(23, 19);
    PRINT("Gesperrt für Spieltage", 1);
    SETMOUSE(630, 750);
    if (!((g.v1370 === 1) && (g.v1368 === 1))) { pc = 0x026D; continue; }
    TEXT(685, 680, "Kaufen");
    pc = 0x02B5; continue;
  case 0x026D:
    if (g.v1368 !== 1) { pc = 0x0292; continue; }
    TEXT(660, 680, "Verkaufen");
    pc = 0x02B5; continue;
  case 0x0292:
    if (g.v136c !== 1) { pc = 0x02B5; continue; }
    TEXT(588, 680, "Vertrag verlängern");
  case 0x02B5:
    if (g.v1370 === 0 && g.v1408 === 0) { pc = 0x02C3; continue; }
    pc = 0x034D; continue;
  case 0x02C3:
    PRINT_AT(23, 10);
    PRINT("K a p i t a l              : ", 0);
    PRINT_USING("###,###,###", g.Kapital[g.AktSpieler]);
    PRINT("", 1);
    PRINT_AT(23, 11);
    PRINT("S c h u l d e n            : ", 0);
    PRINT_USING("###,###,###", g.Schulden[g.AktSpieler]);
    PRINT("", 1);
    pc = 0x0371; continue;
  case 0x034D:
    if (g.v1370 !== 1) { pc = 0x0371; continue; }
    LINIE_VON(340, 360);
    LINIE_BIS(340, 1100);
  case 0x0371:
    LINIE_VON(80, 360);
    LINIE_BIS(80, 1100);
    if ((g.A1830[g.AktSpieler] >= g.v141c) && (g.v141c < 3)) { pc = 0x03CC; continue; }
    pc = 0x0B50; continue;
  case 0x03CC:
    await SCHRIFT(0, 700, 0, 48, 0, 1);
    TEXT(520, 32, g.A1db0$[g.AktSpieler][g.v141c]);
    await SCHRIFT(0, 700, 0, 32, 0, 1);
    PRINT_AT(50, 4);
    PRINT(": ", 0);
    PRINT_USING("###,###,###", g.Torhueter[g.AktSpieler][g.v141c][8]);
    PRINT("", 1);
    PRINT_AT(50, 5);
    PRINT(": ", 0);
    PRINT_USING("###,###,###", g.Torhueter[g.AktSpieler][g.v141c][9]);
    PRINT("", 1);
    PRINT_AT(50, 6);
    PRINT(": ", 0);
    PRINT_USING("###,###,###", g.Torhueter[g.AktSpieler][g.v141c][3]);
    PRINT("", 1);
    PRINT_AT(50, 7);
    PRINT(": ", 0);
    PRINT_USING("###,###,###", g.Torhueter[g.AktSpieler][g.v141c][10]);
    PRINT("", 1);
    if (g.Torhueter[g.AktSpieler][g.v141c][10] !== 1) { pc = 0x05AC; continue; }
    g.v15ac = idiv(g.Torhueter[g.AktSpieler][g.v141c][1] * g.Torhueter[g.AktSpieler][g.v141c][1] * 35000, 15);
    pc = 0x05F4; continue;
  case 0x05AC:
    if (g.Torhueter[g.AktSpieler][g.v141c][10] !== 2) { pc = 0x05F4; continue; }
    g.v15ac = idiv(g.Torhueter[g.AktSpieler][g.v141c][1] * g.Torhueter[g.AktSpieler][g.v141c][1] * 33000, 15);
  case 0x05F4:
    PRINT_AT(50, 8);
    PRINT(": ", 0);
    PRINT_USING("###,###,###", g.v15ac);
    PRINT("", 1);
    if (!((g.v1410 >= 1) && (g.Torhueter[g.AktSpieler][g.v141c][9] >= 10))) { pc = 0x06D8; continue; }
    g.v1330 = (g.v1410 / (g.Spieltag - 1)) / 100;
    g.v13c4 = TRUNC(INT(2 / g.v1330));
    if (g.v13c4 < 151) { pc = 0x06CA; continue; }
    g.v142c = 150;
    pc = 0x06E3; continue;
  case 0x06CA:
    g.v142c = g.v13c4;
    pc = 0x06E3; continue;
  case 0x06D8:
    g.v142c = 100;
  case 0x06E3:
    g.v1424 = TRUNC((((g.Torhueter[g.AktSpieler][g.v141c][1] * g.Torhueter[g.AktSpieler][g.v141c][1]) * g.Torhueter[g.AktSpieler][g.v141c][1]) * 100000) * (g.v142c / 100));
    if (g.Torhueter[g.AktSpieler][g.v141c][1] !== 7) { pc = 0x0799; continue; }
    if (g.v1424 < 54000001) { pc = 0x0809; continue; }
    g.v1424 = 54000000;
    pc = 0x0809; continue;
  case 0x0799:
    if (g.Torhueter[g.AktSpieler][g.v141c][1] !== 8) { pc = 0x07D2; continue; }
    if (g.v1424 < 75000001) { pc = 0x0809; continue; }
    g.v1424 = 75000000;
    pc = 0x0809; continue;
  case 0x07D2:
    if (g.Torhueter[g.AktSpieler][g.v141c][1] !== 9) { pc = 0x0809; continue; }
    if (g.v1424 < 80000001) { pc = 0x0809; continue; }
    g.v1424 = 80000000;
  case 0x0809:
    if (!((g.v1370 === 0) && (g.Torhueter[g.AktSpieler][g.v141c][3] >= 1))) { pc = 0x0856; continue; }
    g.v1424 = idiv(g.v1424, 2);
  case 0x0856:
    g.v1424 = alterPreis(g.v1424, g.A1db0$[g.AktSpieler][g.v141c]);
    PRINT_AT(50, 9);
    PRINT(": ", 0);
    PRINT_USING("###,###,###", g.v1424);
    PRINT("", 1);
    realInfo(0, g.A1db0$[g.AktSpieler][g.v141c], g.Torhueter[g.AktSpieler][g.v141c][1], g.v1424);
    PRINT_AT(50, 12);
    PRINT(": ", 0);
    PRINT_USING("###,###,###", g.Torhueter[g.AktSpieler][g.v141c][1]);
    PRINT("", 1);
    PRINT_AT(50, 13);
    PRINT(": ", 0);
    PRINT_USING("###,###,###", g.v142c);
    PRINT("", 1);
    PRINT_AT(50, 14);
    PRINT(": ", 0);
    PRINT_USING("###,###,###", 100);
    PRINT("", 1);
    PRINT_AT(50, 15);
    PRINT(": ", 0);
    PRINT_USING("###,###,###", 0);
    PRINT("", 1);
    PRINT_AT(50, 16);
    PRINT(": ", 0);
    PRINT_USING("###,###,###", g.Torhueter[g.AktSpieler][g.v141c][4]);
    PRINT("", 1);
    PRINT_AT(50, 17);
    PRINT(": ", 0);
    PRINT_USING("###,###,###", g.Torhueter[g.AktSpieler][g.v141c][5]);
    PRINT("", 1);
    PRINT_AT(50, 18);
    PRINT(": ", 0);
    PRINT_USING("###,###,###", g.Torhueter[g.AktSpieler][g.v141c][6]);
    PRINT("", 1);
    PRINT_AT(50, 19);
    PRINT(":", 0);
    PRINT_TAB(9);
    PRINT_USING("###", g.Torhueter[g.AktSpieler][g.v141c][7]);
    PRINT("", 1);
    if (!(g.TorhueterT$[g.AktSpieler][g.v141c][11] === CHR$(78))) { pc = 0x0B2C; continue; }
    PRINT_AT(23, 20);
    PRINT("Nationalspieler", 1);
    PRINT_AT(50, 20);
    PRINT(":     Ja", 1);
  case 0x0B2C:
    if (g.Torhueter[g.AktSpieler][g.v141c][3] !== 0) { pc = 0x0B4D; continue; }
    g.v15b0 = 1;
  case 0x0B4D:
    pc = 0x279C; continue;
  case 0x0B50:
    if ((g.v141c < 10) && (g.v141c >= 4)) { pc = 0x0B7F; continue; }
    pc = 0x13A7; continue;
  case 0x0B7F:
    await SCHRIFT(0, 700, 0, 48, 0, 1);
    TEXT(520, 32, g.A1dc0$[g.AktSpieler][g.v141c - 3]);
    await SCHRIFT(0, 700, 0, 32, 0, 1);
    PRINT_AT(50, 4);
    PRINT(": ", 0);
    PRINT_USING("###,###,###", g.Verteidiger[g.AktSpieler][g.v141c - 3][8]);
    PRINT("", 1);
    PRINT_AT(50, 5);
    PRINT(": ", 0);
    PRINT_USING("###,###,###", g.Verteidiger[g.AktSpieler][g.v141c - 3][9]);
    PRINT("", 1);
    PRINT_AT(50, 6);
    PRINT(": ", 0);
    PRINT_USING("###,###,###", g.Verteidiger[g.AktSpieler][g.v141c - 3][3]);
    PRINT("", 1);
    PRINT_AT(50, 7);
    PRINT(": ", 0);
    PRINT_USING("###,###,###", g.Verteidiger[g.AktSpieler][g.v141c - 3][10]);
    PRINT("", 1);
    if (g.Verteidiger[g.AktSpieler][g.v141c - 3][10] !== 1) { pc = 0x0D63; continue; }
    g.v15ac = idiv(g.Verteidiger[g.AktSpieler][g.v141c - 3][1] * g.Verteidiger[g.AktSpieler][g.v141c - 3][1] * 35000, 15);
    pc = 0x0DB1; continue;
  case 0x0D63:
    if (g.Verteidiger[g.AktSpieler][g.v141c - 3][10] !== 2) { pc = 0x0DB1; continue; }
    g.v15ac = idiv(g.Verteidiger[g.AktSpieler][g.v141c - 3][1] * g.Verteidiger[g.AktSpieler][g.v141c - 3][1] * 33000, 15);
  case 0x0DB1:
    PRINT_AT(50, 8);
    PRINT(": ", 0);
    PRINT_USING("###,###,###", g.v15ac);
    PRINT("", 1);
    g.v142c = idiv(g.Verteidiger[g.AktSpieler][g.v141c - 3][12] - 100, 2);
    g.v13dc = TRUNC((((g.Verteidiger[g.AktSpieler][g.v141c - 3][1] * g.Verteidiger[g.AktSpieler][g.v141c - 3][1]) * g.Verteidiger[g.AktSpieler][g.v141c - 3][1]) * 100000) * (g.v142c / 100));
    g.v13e0 = TRUNC(((g.Verteidiger[g.AktSpieler][g.v141c - 3][1] * g.Verteidiger[g.AktSpieler][g.v141c - 3][1]) * g.Verteidiger[g.AktSpieler][g.v141c - 3][1]) * 100000);
    g.v1424 = g.v13dc + g.v13e0;
    if (g.Verteidiger[g.AktSpieler][g.v141c - 3][1] !== 7) { pc = 0x0F67; continue; }
    if (g.v1424 < 54000001) { pc = 0x0FA1; continue; }
    g.v1424 = 54000000;
    pc = 0x0FDD; continue;
  case 0x0F67:
    if (g.Verteidiger[g.AktSpieler][g.v141c - 3][1] !== 8) { pc = 0x0FA3; continue; }
    if (g.v1424 < 75000001) { pc = 0x0FDD; continue; }
    g.v1424 = 75000000;
  case 0x0FA1:
    pc = 0x0FDD; continue;
  case 0x0FA3:
    if (g.Verteidiger[g.AktSpieler][g.v141c - 3][1] !== 9) { pc = 0x0FDD; continue; }
    if (g.v1424 < 80000001) { pc = 0x0FDD; continue; }
    g.v1424 = 80000000;
  case 0x0FDD:
    if (!((g.v1370 === 0) && (g.Verteidiger[g.AktSpieler][g.v141c - 3][3] >= 1))) { pc = 0x102D; continue; }
    g.v1424 = idiv(g.v1424, 2);
  case 0x102D:
    g.v1424 = alterPreis(g.v1424, g.A1dc0$[g.AktSpieler][g.v141c - 3]);
    PRINT_AT(50, 9);
    PRINT(": ", 0);
    PRINT_USING("###,###,###", g.v1424);
    PRINT("", 1);
    realInfo(1, g.A1dc0$[g.AktSpieler][g.v141c - 3], g.Verteidiger[g.AktSpieler][g.v141c - 3][1], g.v1424);
    PRINT_AT(50, 12);
    PRINT(": ", 0);
    PRINT_USING("###,###,###", g.Verteidiger[g.AktSpieler][g.v141c - 3][1]);
    PRINT("", 1);
    PRINT_AT(50, 13);
    PRINT(": ", 0);
    PRINT_USING("###,###,###", g.Verteidiger[g.AktSpieler][g.v141c - 3][12]);
    PRINT("", 1);
    PRINT_AT(50, 14);
    PRINT(": ", 0);
    PRINT_USING("###,###,###", g.Verteidiger[g.AktSpieler][g.v141c - 3][13]);
    PRINT("", 1);
    PRINT_AT(50, 15);
    PRINT(": ", 0);
    PRINT_USING("###,###,###", g.Verteidiger[g.AktSpieler][g.v141c - 3][11]);
    PRINT("", 1);
    PRINT_AT(50, 16);
    PRINT(": ", 0);
    PRINT_USING("###,###,###", g.Verteidiger[g.AktSpieler][g.v141c - 3][4]);
    PRINT("", 1);
    PRINT_AT(50, 17);
    PRINT(": ", 0);
    PRINT_USING("###,###,###", g.Verteidiger[g.AktSpieler][g.v141c - 3][5]);
    PRINT("", 1);
    PRINT_AT(50, 18);
    PRINT(": ", 0);
    PRINT_USING("###,###,###", g.Verteidiger[g.AktSpieler][g.v141c - 3][6]);
    PRINT("", 1);
    PRINT_AT(50, 19);
    PRINT(":         ", 0);
    PRINT_USING("###", g.Verteidiger[g.AktSpieler][g.v141c - 3][7]);
    PRINT("", 1);
    if (!(g.VerteidigerT$[g.AktSpieler][g.v141c - 3][14] === CHR$(78))) { pc = 0x1365; continue; }
    PRINT_AT(23, 20);
    PRINT("Nationalspieler", 1);
    PRINT_AT(50, 20);
    PRINT(":     Ja", 1);
  case 0x1365:
    if (!((g.v136c === 1) && (g.Verteidiger[g.AktSpieler][g.v141c - 3][3] === 0))) { pc = 0x13A4; continue; }
    g.v15b0 = 1;
  case 0x13A4:
    pc = 0x279C; continue;
  case 0x13A7:
    if ((g.v141c < 17) && (g.v141c >= 11)) { pc = 0x13D6; continue; }
    pc = 0x1BFE; continue;
  case 0x13D6:
    await SCHRIFT(0, 700, 0, 48, 0, 1);
    TEXT(520, 32, g.A1dd0$[g.AktSpieler][g.v141c - 10]);
    await SCHRIFT(0, 700, 0, 32, 0, 1);
    PRINT_AT(50, 4);
    PRINT(": ", 0);
    PRINT_USING("###,###,###", g.Mittelfeld[g.AktSpieler][g.v141c - 10][8]);
    PRINT("", 1);
    PRINT_AT(50, 5);
    PRINT(": ", 0);
    PRINT_USING("###,###,###", g.Mittelfeld[g.AktSpieler][g.v141c - 10][9]);
    PRINT("", 1);
    PRINT_AT(50, 6);
    PRINT(": ", 0);
    PRINT_USING("###,###,###", g.Mittelfeld[g.AktSpieler][g.v141c - 10][3]);
    PRINT("", 1);
    PRINT_AT(50, 7);
    PRINT(": ", 0);
    PRINT_USING("###,###,###", g.Mittelfeld[g.AktSpieler][g.v141c - 10][10]);
    PRINT("", 1);
    if (g.Mittelfeld[g.AktSpieler][g.v141c - 10][10] !== 1) { pc = 0x15BA; continue; }
    g.v15ac = idiv(g.Mittelfeld[g.AktSpieler][g.v141c - 10][1] * g.Mittelfeld[g.AktSpieler][g.v141c - 10][1] * 35000, 15);
    pc = 0x1608; continue;
  case 0x15BA:
    if (g.Mittelfeld[g.AktSpieler][g.v141c - 10][10] !== 2) { pc = 0x1608; continue; }
    g.v15ac = idiv(g.Mittelfeld[g.AktSpieler][g.v141c - 10][1] * g.Mittelfeld[g.AktSpieler][g.v141c - 10][1] * 33000, 15);
  case 0x1608:
    PRINT_AT(50, 8);
    PRINT(": ", 0);
    PRINT_USING("###,###,###", g.v15ac);
    PRINT("", 1);
    g.v142c = idiv(g.Mittelfeld[g.AktSpieler][g.v141c - 10][12] - 100, 2);
    g.v13dc = TRUNC((((g.Mittelfeld[g.AktSpieler][g.v141c - 10][1] * g.Mittelfeld[g.AktSpieler][g.v141c - 10][1]) * g.Mittelfeld[g.AktSpieler][g.v141c - 10][1]) * 100000) * (g.v142c / 100));
    g.v13e0 = TRUNC(((g.Mittelfeld[g.AktSpieler][g.v141c - 10][1] * g.Mittelfeld[g.AktSpieler][g.v141c - 10][1]) * g.Mittelfeld[g.AktSpieler][g.v141c - 10][1]) * 100000);
    g.v1424 = g.v13dc + g.v13e0;
    if (g.Mittelfeld[g.AktSpieler][g.v141c - 10][1] !== 7) { pc = 0x17BE; continue; }
    if (g.v1424 < 54000001) { pc = 0x17F8; continue; }
    g.v1424 = 54000000;
    pc = 0x1834; continue;
  case 0x17BE:
    if (g.Mittelfeld[g.AktSpieler][g.v141c - 10][1] !== 8) { pc = 0x17FA; continue; }
    if (g.v1424 < 75000001) { pc = 0x1834; continue; }
    g.v1424 = 75000000;
  case 0x17F8:
    pc = 0x1834; continue;
  case 0x17FA:
    if (g.Mittelfeld[g.AktSpieler][g.v141c - 10][1] !== 9) { pc = 0x1834; continue; }
    if (g.v1424 < 80000001) { pc = 0x1834; continue; }
    g.v1424 = 80000000;
  case 0x1834:
    if (!((g.v1370 === 0) && (g.Mittelfeld[g.AktSpieler][g.v141c - 10][3] >= 1))) { pc = 0x1884; continue; }
    g.v1424 = idiv(g.v1424, 2);
  case 0x1884:
    g.v1424 = alterPreis(g.v1424, g.A1dd0$[g.AktSpieler][g.v141c - 10]);
    PRINT_AT(50, 9);
    PRINT(": ", 0);
    PRINT_USING("###,###,###", g.v1424);
    PRINT("", 1);
    realInfo(2, g.A1dd0$[g.AktSpieler][g.v141c - 10], g.Mittelfeld[g.AktSpieler][g.v141c - 10][1], g.v1424);
    PRINT_AT(50, 12);
    PRINT(": ", 0);
    PRINT_USING("###,###,###", g.Mittelfeld[g.AktSpieler][g.v141c - 10][1]);
    PRINT("", 1);
    PRINT_AT(50, 13);
    PRINT(": ", 0);
    PRINT_USING("###,###,###", g.Mittelfeld[g.AktSpieler][g.v141c - 10][12]);
    PRINT("", 1);
    PRINT_AT(50, 14);
    PRINT(": ", 0);
    PRINT_USING("###,###,###", g.Mittelfeld[g.AktSpieler][g.v141c - 10][13]);
    PRINT("", 1);
    PRINT_AT(50, 15);
    PRINT(": ", 0);
    PRINT_USING("###,###,###", g.Mittelfeld[g.AktSpieler][g.v141c - 10][11]);
    PRINT("", 1);
    PRINT_AT(50, 16);
    PRINT(": ", 0);
    PRINT_USING("###,###,###", g.Mittelfeld[g.AktSpieler][g.v141c - 10][4]);
    PRINT("", 1);
    PRINT_AT(50, 17);
    PRINT(": ", 0);
    PRINT_USING("###,###,###", g.Mittelfeld[g.AktSpieler][g.v141c - 10][5]);
    PRINT("", 1);
    PRINT_AT(50, 18);
    PRINT(": ", 0);
    PRINT_USING("###,###,###", g.Mittelfeld[g.AktSpieler][g.v141c - 10][6]);
    PRINT("", 1);
    PRINT_AT(50, 19);
    PRINT(":         ", 0);
    PRINT_USING("###", g.Mittelfeld[g.AktSpieler][g.v141c - 10][7]);
    PRINT("", 1);
    if (!(g.MittelfeldT$[g.AktSpieler][g.v141c - 10][14] === CHR$(78))) { pc = 0x1BBC; continue; }
    PRINT_AT(23, 20);
    PRINT("Nationalspieler", 1);
    PRINT_AT(50, 20);
    PRINT(":     Ja", 1);
  case 0x1BBC:
    if (!((g.v136c === 1) && (g.Mittelfeld[g.AktSpieler][g.v141c - 10][3] === 0))) { pc = 0x1BFB; continue; }
    g.v15b0 = 1;
  case 0x1BFB:
    pc = 0x279C; continue;
  case 0x1BFE:
    if ((g.v141c < 24) && (g.v141c >= 18)) { pc = 0x1C2D; continue; }
    pc = 0x243A; continue;
  case 0x1C2D:
    await SCHRIFT(0, 700, 0, 48, 0, 1);
    TEXT(520, 32, g.A1de0$[g.AktSpieler][g.v141c - 17]);
    await SCHRIFT(0, 700, 0, 32, 0, 1);
    PRINT_AT(50, 4);
    PRINT(": ", 0);
    PRINT_USING("###,###,###", g.Stuermer[g.AktSpieler][g.v141c - 17][8]);
    PRINT("", 1);
    PRINT_AT(50, 5);
    PRINT(": ", 0);
    PRINT_USING("###,###,###", g.Stuermer[g.AktSpieler][g.v141c - 17][9]);
    PRINT("", 1);
    PRINT_AT(50, 6);
    PRINT(": ", 0);
    PRINT_USING("###,###,###", g.Stuermer[g.AktSpieler][g.v141c - 17][3]);
    PRINT("", 1);
    PRINT_AT(50, 7);
    PRINT(": ", 0);
    PRINT_USING("###,###,###", g.Stuermer[g.AktSpieler][g.v141c - 17][10]);
    PRINT("", 1);
    if (g.Stuermer[g.AktSpieler][g.v141c - 17][10] !== 1) { pc = 0x1E11; continue; }
    g.v15ac = idiv(g.Stuermer[g.AktSpieler][g.v141c - 17][1] * g.Stuermer[g.AktSpieler][g.v141c - 17][1] * 35000, 15);
    pc = 0x1E5F; continue;
  case 0x1E11:
    if (g.Stuermer[g.AktSpieler][g.v141c - 17][10] !== 2) { pc = 0x1E5F; continue; }
    g.v15ac = idiv(g.Stuermer[g.AktSpieler][g.v141c - 17][1] * g.Stuermer[g.AktSpieler][g.v141c - 17][1] * 33000, 15);
  case 0x1E5F:
    PRINT_AT(50, 8);
    PRINT(": ", 0);
    PRINT_USING("###,###,###", g.v15ac);
    PRINT("", 1);
    g.v142c = idiv(g.Stuermer[g.AktSpieler][g.v141c - 17][12] - 100, 2);
    g.v13dc = TRUNC((((g.Stuermer[g.AktSpieler][g.v141c - 17][1] * g.Stuermer[g.AktSpieler][g.v141c - 17][1]) * g.Stuermer[g.AktSpieler][g.v141c - 17][1]) * 100000) * (g.v142c / 100));
    g.v13e0 = TRUNC(((g.Stuermer[g.AktSpieler][g.v141c - 17][1] * g.Stuermer[g.AktSpieler][g.v141c - 17][1]) * g.Stuermer[g.AktSpieler][g.v141c - 17][1]) * 100000);
    g.v1424 = g.v13dc + g.v13e0;
    if (g.Stuermer[g.AktSpieler][g.v141c - 17][1] !== 7) { pc = 0x2015; continue; }
    if (g.v1424 < 54000001) { pc = 0x204F; continue; }
    g.v1424 = 54000000;
    pc = 0x208B; continue;
  case 0x2015:
    if (g.Stuermer[g.AktSpieler][g.v141c - 17][1] !== 8) { pc = 0x2051; continue; }
    if (g.v1424 < 75000001) { pc = 0x208B; continue; }
    g.v1424 = 75000000;
  case 0x204F:
    pc = 0x208B; continue;
  case 0x2051:
    if (g.Stuermer[g.AktSpieler][g.v141c - 17][1] !== 9) { pc = 0x208B; continue; }
    if (g.v1424 < 80000001) { pc = 0x208B; continue; }
    g.v1424 = 80000000;
  case 0x208B:
    if (!((g.v1370 === 0) && (g.Stuermer[g.AktSpieler][g.v141c - 17][3] >= 1))) { pc = 0x20DB; continue; }
    g.v1424 = idiv(g.v1424, 2);
  case 0x20DB:
    g.v1424 = alterPreis(g.v1424, g.A1de0$[g.AktSpieler][g.v141c - 17]);
    PRINT_AT(50, 9);
    PRINT(": ", 0);
    PRINT_USING("###,###,###", g.v1424);
    PRINT("", 1);
    realInfo(3, g.A1de0$[g.AktSpieler][g.v141c - 17], g.Stuermer[g.AktSpieler][g.v141c - 17][1], g.v1424);
    PRINT_AT(50, 12);
    PRINT(": ", 0);
    PRINT_USING("###,###,###", g.Stuermer[g.AktSpieler][g.v141c - 17][1]);
    PRINT("", 1);
    PRINT_AT(50, 13);
    PRINT(": ", 0);
    PRINT_USING("###,###,###", g.Stuermer[g.AktSpieler][g.v141c - 17][12]);
    PRINT("", 1);
    PRINT_AT(50, 14);
    PRINT(": ", 0);
    PRINT_USING("###,###,###", g.Stuermer[g.AktSpieler][g.v141c - 17][13]);
    PRINT("", 1);
    PRINT_AT(50, 15);
    PRINT(": ", 0);
    PRINT_USING("###,###,###", g.Stuermer[g.AktSpieler][g.v141c - 17][11]);
    PRINT("", 1);
    PRINT_AT(50, 16);
    PRINT(": ", 0);
    PRINT_USING("###,###,###", g.Stuermer[g.AktSpieler][g.v141c - 17][4]);
    PRINT("", 1);
    PRINT_AT(50, 17);
    PRINT(": ", 0);
    PRINT_USING("###,###,###", g.Stuermer[g.AktSpieler][g.v141c - 17][5]);
    PRINT("", 1);
    PRINT_AT(50, 18);
    PRINT(": ", 0);
    PRINT_USING("###,###,###", g.Stuermer[g.AktSpieler][g.v141c - 17][6]);
    PRINT("", 1);
    PRINT_AT(50, 19);
    PRINT(": ", 0);
    PRINT_USING("###,###,###", g.Stuermer[g.AktSpieler][g.v141c - 17][7]);
    PRINT("", 1);
    if (!(g.StuermerT$[g.AktSpieler][g.v141c - 17][14] === CHR$(78))) { pc = 0x2413; continue; }
    PRINT_AT(23, 20);
    PRINT("Nationalspieler", 1);
    PRINT_AT(50, 20);
    PRINT(":     Ja", 1);
  case 0x2413:
    if (g.Stuermer[g.AktSpieler][g.v141c - 17][3] !== 0) { pc = 0x2437; continue; }
    g.v15b0 = 1;
  case 0x2437:
    pc = 0x279C; continue;
  case 0x243A:
    if (g.v141c === 24) { pc = 0x2444; continue; }
    pc = 0x279C; continue;
  case 0x2444:
    if (HI(g.v141c) === 0) { pc = 0x244E; continue; }
    pc = 0x279C; continue;
  case 0x244E:
    await SCHRIFT(0, 700, 0, 48, 0, 1);
    TEXT(520, 32, g.TrainerName$[g.AktSpieler]);
    await SCHRIFT(0, 700, 0, 32, 0, 1);
    PRINT_AT(50, 4);
    PRINT(": ", 0);
    PRINT_USING("###,###,###", g.Trainer[g.AktSpieler][1][8]);
    PRINT("", 1);
    PRINT_AT(50, 6);
    PRINT(": ", 0);
    PRINT_USING("###,###,###", g.Trainer[g.AktSpieler][1][3]);
    PRINT("", 1);
    PRINT_AT(50, 7);
    PRINT(": ", 0);
    PRINT_USING("###,###,###", g.Trainer[g.AktSpieler][1][10]);
    PRINT("", 1);
    PRINT_AT(50, 12);
    PRINT(": ", 0);
    PRINT_USING("###,###,###", g.Trainer[g.AktSpieler][1][1]);
    PRINT("", 1);
    if (g.Trainer[g.AktSpieler][1][10] !== 1) { pc = 0x2610; continue; }
    g.v15ac = idiv(g.Trainer[g.AktSpieler][1][1] * g.Trainer[g.AktSpieler][1][1] * 35000, 15);
    pc = 0x2654; continue;
  case 0x2610:
    if (g.Trainer[g.AktSpieler][1][10] !== 2) { pc = 0x2654; continue; }
    g.v15ac = idiv(g.Trainer[g.AktSpieler][1][1] * g.Trainer[g.AktSpieler][1][1] * 33000, 15);
  case 0x2654:
    PRINT_AT(50, 8);
    PRINT(": ", 0);
    PRINT_USING("###,###,###", g.v15ac);
    PRINT("", 1);
    g.v1424 = TRUNC(((g.Trainer[g.AktSpieler][1][1] * g.Trainer[g.AktSpieler][1][1]) * g.Trainer[g.AktSpieler][1][1]) * 100000);
    if (!((g.v1370 === 0) && (g.Trainer[g.AktSpieler][1][3] >= 1))) { pc = 0x2740; continue; }
    g.v1424 = idiv(g.v1424, 2);
  case 0x2740:
    PRINT_AT(50, 9);
    PRINT(": ", 0);
    PRINT_USING("###,###,###", g.v1424);
    PRINT("", 1);
    if (g.Trainer[g.AktSpieler][1][3] >= 1) { pc = 0x279C; continue; }
    g.v15b0 = 1;
  case 0x279C:
    await P10_766E();
    if ((g.v1370 === 1) && ((((((g.v1398 < 900) && (g.v1398 >= 581)) && (g.v139c >= 671)) && (g.v139c < 720)) && (g.v1354 === 1)) && (g.v1368 === 1))) { pc = 0x2851; continue; }
    pc = 0x29A7; continue;
  case 0x2851:
    if (g.v141c >= 3) { pc = 0x2871; continue; }
    await P5_2A02();
    await P9_38AA();
    await P5_2A02();
    pc = 0x28E9; continue;
  case 0x2871:
    if (!((g.v141c < 10) && (g.v141c >= 4))) { pc = 0x28AE; continue; }
    await P5_2A02();
    await P9_39F8();
    await P5_2A02();
    pc = 0x2926; continue;
  case 0x28AE:
    if (!((g.v141c < 17) && (g.v141c >= 11))) { pc = 0x28EB; continue; }
    await P5_2A02();
    await P9_3B62();
    await P5_2A02();
  case 0x28E9:
    pc = 0x2926; continue;
  case 0x28EB:
    if (!((g.v141c < 24) && (g.v141c >= 18))) { pc = 0x2928; continue; }
    await P5_2A02();
    await P9_3CCC();
    await P5_2A02();
  case 0x2926:
    pc = 0x2973; continue;
  case 0x2928:
    if (g.v141c !== 24) { pc = 0x2973; continue; }
    g.v0444 = (await ALERT(3, "  Tut mir leid, | | der Trainer lässt sich nicht abwerben.... ", 1, MKI$(19279)));
    g.v1308 = g.v0444;
    g.v1354 = 2;
  case 0x2973:
    if (g.v1354 >= 2) { pc = 0x29A4; continue; }
    await P9_2B7A();
    await SCHRIFT(0, 700, 0, 22, 0, 1);
    g.v1354 = 2;
  case 0x29A4:
    pc = 0x2B15; continue;
  case 0x29A7:
    if (!((g.v1408 === 0) && ((((((g.v1398 < 900) && (g.v1398 >= 581)) && (g.v139c >= 671)) && (g.v139c < 720)) && (g.v1354 === 1)) && (g.v1368 === 1)))) { pc = 0x2A5A; continue; }
    await P9_3DFE();
    pc = 0x2B15; continue;
  case 0x2A5A:
    if (!((g.v1408 === 0) && ((((((g.v1398 < 900) && (g.v1398 >= 581)) && (g.v139c >= 671)) && (g.v139c < 720)) && (g.v1354 === 1)) && (g.v15b0 === 1)))) { pc = 0x2B15; continue; }
    await P9_3E90();
    g.v1354 = 2;
  case 0x2B15:
    if ((g.v14bc === 1) || (g.v1354 === 2)) { pc = 0x2B40; continue; }
    pc = 0x279C; continue;
  case 0x2B40:
    await P1_0D86();
    g.v15b0 = 0;
    g.v15ac = 0;
    g.v1424 = 0;
    g.v1354 = 0;
    SETMOUSE(700, 480);
    COLOR(0);
    await PAUSE(3);
    return;
  default: throw new Error("Sprungziel " + pc);
  }
}
async function P9_2B7A() {
  let L4 = 0;
  let pc = 0;
  for (;;) switch (pc) {
  case 0:
    L4 = 0;
    await P10_4118();
    COLOR(0);
    DEFFILL(8);
    PBOX(200, 20, 1230, 600);
    PBOX(400, 330, 530, 420);
    PBOX(820, 330, 945, 420);
    LINIE_VON(75, 200);
    LINIE_BIS(75, 1230);
    await SCHRIFT(0, 700, 0, 48, 0, 1);
    COLOR(g.FarbeDunkelrot);
    TEXT(345, 23, "Machen Sie bitte ein Angebot!");
    TEXT(450, 350, CHR$(43));
    TEXT(870, 350, CHR$(45));
    TEXT(550, 445, "Mittelwert");
    COLOR(g.FarbeBlau);
    g.v14e4 = g.v1424 - ((idiv(g.v1424, 100)) * 25);
    g.v164c$ = STR$(g.v14e4);
    await P8_4AE4(g.v14e4);
    TEXT(280, 200, g.v164c$ + " Euro   -");
    g.v14e0 = ((idiv(g.v1424, 100)) * 25) + g.v1424;
    g.v164c$ = STR$(g.v14e0);
    await P8_4AE4(g.v14e0);
    TEXT(295, 80, "Laut DFB - Verordnung beträgt die");
    TEXT(315, 135, "Transferwertspanne des Spielers:");
    TEXT(800, 200, g.v164c$ + " Euro");
    TEXT(265, 260, "Jetzt mit dem Mitspieler verhandeln!");
    PRINT_AT(19, 11);
    PRINT_USING("##,###,### Euro", g.v1424);
    PRINT("", 1);
  case 0x2D89:
    await P10_766E();
    if (!((g.v1354 === 1) && ((((g.v1398 < 530) && (g.v1398 >= 401)) && (g.v139c >= 331)) && (g.v139c < 420)))) { pc = 0x2E3F; continue; }
    g.v1424 = g.v1424 + 100000;
    if (g.v14e0 >= g.v1424) { pc = 0x2E3C; continue; }
    g.v1424 = g.v14e0;
    await P10_743E();
  case 0x2E3C:
    pc = 0x2EED; continue;
  case 0x2E3F:
    if (!((g.v1354 === 1) && ((((g.v1398 < 9450) && (g.v1398 >= 821)) && (g.v139c >= 331)) && (g.v139c < 420)))) { pc = 0x2EED; continue; }
    g.v1424 = g.v1424 - 100000;
    if (g.v14e4 <= g.v1424) { pc = 0x2EED; continue; }
    g.v1424 = g.v14e4;
    await P10_743E();
  case 0x2EED:
    if (g.v1354 !== 1) { pc = 0x2F2C; continue; }
    PRINT_AT(19, 11);
    PRINT_USING("##,###,### Euro", g.v1424);
    PRINT("", 1);
  case 0x2F2C:
    if (g.v1354 === 2) { pc = 0x2F36; continue; }
    pc = 0x2D89; continue;
  case 0x2F36:
    if (HI(g.v1354) === 0) { pc = 0x2F40; continue; }
    pc = 0x2D89; continue;
  case 0x2F40:
    g.v164c$ = STR$(g.v1424);
    await P8_4AE4(g.v1424);
    g.Meldung$ = "  |    Geht das Geschäft für " + g.v164c$ + " Euro|  |      in Ordnung ?";
    if ((await ALERT(2, g.Meldung$, 1, "Ja|Nein")) === 1) { pc = 0x2FAE; continue; }
    pc = 0x3899; continue;
  case 0x2FAE:
    if (!(await olTausch())) { pc = 0x3899; continue; }
    g.v14bc = 1;
    L4 = g.AktSpieler;
    await P5_2A02();
    g.Kapital[g.AktSpieler] = g.Kapital[g.AktSpieler] - g.v1424;
    g.AusgabenSumme[g.AktSpieler] = g.AusgabenSumme[g.AktSpieler] + g.v1424;
    if ((g.A1830[g.AktSpieler] >= g.v141c) && (g.v141c < 3)) { pc = 0x304A; continue; }
    pc = 0x31DF; continue;
  case 0x304A:
    g.A1830[g.AktSpieler] = g.A1830[g.AktSpieler] + 1;
    g.A1db0$[g.AktSpieler][g.A1830[g.AktSpieler]] = g.A1db0$[L4][g.v141c];
    g.Torhueter[g.AktSpieler][g.A1830[g.AktSpieler]][1] = g.Torhueter[L4][g.v141c][1];
    g.Torhueter[g.AktSpieler][g.A1830[g.AktSpieler]][10] = g.Torhueter[L4][g.v141c][10];
    g.Torhueter[g.AktSpieler][g.A1830[g.AktSpieler]][3] = g.Torhueter[L4][g.v141c][3];
    g.Torhueter[g.AktSpieler][g.A1830[g.AktSpieler]][8] = 1;
    g.Torhueter[g.AktSpieler][g.A1830[g.AktSpieler]][9] = 0;
    g.Torhueter[g.AktSpieler][g.A1830[g.AktSpieler]][4] = g.Torhueter[L4][g.v141c][4];
    g.Torhueter[g.AktSpieler][g.A1830[g.AktSpieler]][5] = g.Torhueter[L4][g.v141c][5];
    g.Torhueter[g.AktSpieler][g.A1830[g.AktSpieler]][6] = g.Torhueter[L4][g.v141c][6];
    g.TorhueterT$[g.AktSpieler][g.A1830[g.AktSpieler]][11] = g.TorhueterT$[L4][g.v141c][11];
    pc = 0x388D; continue;
  case 0x31DF:
    if ((g.v141c < 10) && (g.v141c >= 4)) { pc = 0x320E; continue; }
    pc = 0x341A; continue;
  case 0x320E:
    g.A1840[g.AktSpieler] = g.A1840[g.AktSpieler] + 1;
    g.A1dc0$[g.AktSpieler][g.A1840[g.AktSpieler]] = g.A1dc0$[L4][g.v141c - 3];
    g.Verteidiger[g.AktSpieler][g.A1840[g.AktSpieler]][1] = g.Verteidiger[L4][g.v141c - 3][1];
    g.Verteidiger[g.AktSpieler][g.A1840[g.AktSpieler]][3] = g.Verteidiger[L4][g.v141c - 3][3];
    g.Verteidiger[g.AktSpieler][g.A1840[g.AktSpieler]][10] = g.Verteidiger[L4][g.v141c - 3][10];
    g.Verteidiger[g.AktSpieler][g.A1840[g.AktSpieler]][8] = 1;
    g.Verteidiger[g.AktSpieler][g.A1840[g.AktSpieler]][9] = 0;
    g.Verteidiger[g.AktSpieler][g.A1840[g.AktSpieler]][4] = g.Verteidiger[L4][g.v141c - 3][4];
    g.Verteidiger[g.AktSpieler][g.A1840[g.AktSpieler]][5] = g.Verteidiger[L4][g.v141c - 3][5];
    g.Verteidiger[g.AktSpieler][g.A1840[g.AktSpieler]][11] = g.Verteidiger[L4][g.v141c - 3][11];
    g.Verteidiger[g.AktSpieler][g.A1840[g.AktSpieler]][6] = g.Verteidiger[L4][g.v141c - 3][6];
    g.Verteidiger[g.AktSpieler][g.A1840[g.AktSpieler]][12] = g.Verteidiger[L4][g.v141c - 3][12];
    g.Verteidiger[g.AktSpieler][g.A1840[g.AktSpieler]][13] = g.Verteidiger[L4][g.v141c - 3][13]; g.VerteidigerT$[g.AktSpieler][g.A1840[g.AktSpieler]][14] = g.VerteidigerT$[L4][g.v141c - 3][14];
    pc = 0x388D; continue;
  case 0x341A:
    if ((g.v141c < 17) && (g.v141c >= 11)) { pc = 0x3449; continue; }
    pc = 0x3655; continue;
  case 0x3449:
    g.A1870[g.AktSpieler] = g.A1870[g.AktSpieler] + 1;
    g.A1dd0$[g.AktSpieler][g.A1870[g.AktSpieler]] = g.A1dd0$[L4][g.v141c - 10];
    g.Mittelfeld[g.AktSpieler][g.A1870[g.AktSpieler]][1] = g.Mittelfeld[L4][g.v141c - 10][1];
    g.Mittelfeld[g.AktSpieler][g.A1870[g.AktSpieler]][3] = g.Mittelfeld[L4][g.v141c - 10][3];
    g.Mittelfeld[g.AktSpieler][g.A1870[g.AktSpieler]][10] = g.Mittelfeld[L4][g.v141c - 10][10];
    g.Mittelfeld[g.AktSpieler][g.A1870[g.AktSpieler]][8] = 1;
    g.Mittelfeld[g.AktSpieler][g.A1870[g.AktSpieler]][9] = 0;
    g.Mittelfeld[g.AktSpieler][g.A1870[g.AktSpieler]][4] = g.Mittelfeld[L4][g.v141c - 10][4];
    g.Mittelfeld[g.AktSpieler][g.A1870[g.AktSpieler]][5] = g.Mittelfeld[L4][g.v141c - 10][5];
    g.Mittelfeld[g.AktSpieler][g.A1870[g.AktSpieler]][11] = g.Mittelfeld[L4][g.v141c - 10][11];
    g.Mittelfeld[g.AktSpieler][g.A1870[g.AktSpieler]][6] = g.Mittelfeld[L4][g.v141c - 10][6];
    g.Mittelfeld[g.AktSpieler][g.A1870[g.AktSpieler]][12] = g.Mittelfeld[L4][g.v141c - 10][12];
    g.Mittelfeld[g.AktSpieler][g.A1870[g.AktSpieler]][13] = g.Mittelfeld[L4][g.v141c - 10][13]; g.MittelfeldT$[g.AktSpieler][g.A1870[g.AktSpieler]][14] = g.MittelfeldT$[L4][g.v141c - 10][14];
    pc = 0x388D; continue;
  case 0x3655:
    if ((g.v141c < 24) && (g.v141c >= 18)) { pc = 0x3684; continue; }
    pc = 0x388D; continue;
  case 0x3684:
    g.A1880[g.AktSpieler] = g.A1880[g.AktSpieler] + 1;
    g.A1de0$[g.AktSpieler][g.A1880[g.AktSpieler]] = g.A1de0$[L4][g.v141c - 17];
    g.Stuermer[g.AktSpieler][g.A1880[g.AktSpieler]][1] = g.Stuermer[L4][g.v141c - 17][1];
    g.Stuermer[g.AktSpieler][g.A1880[g.AktSpieler]][3] = g.Stuermer[L4][g.v141c - 17][3];
    g.Stuermer[g.AktSpieler][g.A1880[g.AktSpieler]][10] = g.Stuermer[L4][g.v141c - 17][10];
    g.Stuermer[g.AktSpieler][g.A1880[g.AktSpieler]][8] = 1;
    g.Stuermer[g.AktSpieler][g.A1880[g.AktSpieler]][9] = 0;
    g.Stuermer[g.AktSpieler][g.A1880[g.AktSpieler]][4] = g.Stuermer[L4][g.v141c - 17][4];
    g.Stuermer[g.AktSpieler][g.A1880[g.AktSpieler]][5] = g.Stuermer[L4][g.v141c - 17][5];
    g.Stuermer[g.AktSpieler][g.A1880[g.AktSpieler]][11] = g.Stuermer[L4][g.v141c - 17][11];
    g.Stuermer[g.AktSpieler][g.A1880[g.AktSpieler]][6] = g.Stuermer[L4][g.v141c - 17][6];
    g.Stuermer[g.AktSpieler][g.A1880[g.AktSpieler]][12] = g.Stuermer[L4][g.v141c - 17][12];
    g.Stuermer[g.AktSpieler][g.A1880[g.AktSpieler]][13] = g.Stuermer[L4][g.v141c - 17][13]; g.StuermerT$[g.AktSpieler][g.A1880[g.AktSpieler]][14] = g.StuermerT$[L4][g.v141c - 17][14];
  case 0x388D:
    await P5_2A02();
    await P10_41B4();
    pc = 0x38A7; continue;
  case 0x3899:
    g.v15b4 = 0;
    g.v15b6 = 0;
    g.v1424 = 0;
  case 0x38A7:
    return;
  default: throw new Error("Sprungziel " + pc);
  }
}
async function P9_38AA() {
  let pc = 0;
  for (;;) switch (pc) {
  case 0:
    if (g.A1830[g.AktSpieler] !== 2) { pc = 0x3909; continue; }
    g.v0444 = (await ALERT(3, "  Achtung ! Es sind nur | |  2 Torhüter möglich....", 1, MKI$(19279)));
    g.v1308 = g.v0444;
    g.v1354 = 2;
    pc = 0x39F6; continue;
  case 0x3909:
    if (!((g.v1354 === 1) && (g.Kapital[g.AktSpieler] < g.v1424))) { pc = 0x3988; continue; }
    g.v0444 = (await ALERT(3, "  Achtung ! Du hast | |  zu wenig Kapital......", 1, MKI$(19279)));
    g.v1308 = g.v0444;
    g.v1354 = 2;
    pc = 0x39F6; continue;
  case 0x3988:
    if (!((g.Torhueter[1][g.v141c][2] === 1) && (g.AktSpieler === 2))) { pc = 0x39F6; continue; }
    g.v0444 = (await ALERT(3, "  Achtung ! Das geht nicht !!!!|  |  Der Torhüter ist schon aufgestellt ......", 1, MKI$(19279)));
    g.v1308 = g.v0444;
    g.v1354 = 2;
  case 0x39F6:
    return;
  default: throw new Error("Sprungziel " + pc);
  }
}
async function P9_39F8() {
  let pc = 0;
  for (;;) switch (pc) {
  case 0:
    if (!((g.A1840[g.AktSpieler] === 6) && (g.v1354 === 1))) { pc = 0x3A6F; continue; }
    g.v0444 = (await ALERT(3, "  Es sind nur| |  6 Verteidiger möglich.......", 1, MKI$(19279)));
    g.v1308 = g.v0444;
    g.v1354 = 2;
    pc = 0x3B5F; continue;
  case 0x3A6F:
    if (!((g.Kapital[g.AktSpieler] < g.v1424) && (g.v1354 === 1))) { pc = 0x3AEE; continue; }
    g.v0444 = (await ALERT(3, "  Achtung ! Du hast| |  zu wenig Kapital......", 1, MKI$(19279)));
    g.v1308 = g.v0444;
    g.v1354 = 2;
    pc = 0x3B5F; continue;
  case 0x3AEE:
    if (!((g.Verteidiger[1][g.v141c - 3][2] === 1) && (g.AktSpieler === 2))) { pc = 0x3B5F; continue; }
    g.v0444 = (await ALERT(3, "  Achtung ! Das geht nicht !!!| |  Der Verteidiger ist schon|  aufgestellt .........", 1, MKI$(19279)));
    g.v1308 = g.v0444;
    g.v1354 = 2;
  case 0x3B5F:
    return;
  default: throw new Error("Sprungziel " + pc);
  }
}
async function P9_3B62() {
  let pc = 0;
  for (;;) switch (pc) {
  case 0:
    if (!((g.A1870[g.AktSpieler] === 6) && (g.v1354 === 1))) { pc = 0x3BD9; continue; }
    g.v0444 = (await ALERT(3, "  Es sind nur| |  6 Mittelfeldspieler möglich.......", 1, MKI$(19279)));
    g.v1308 = g.v0444;
    g.v1354 = 2;
    pc = 0x3CC9; continue;
  case 0x3BD9:
    if (!((g.Kapital[g.AktSpieler] < g.v1424) && (g.v1354 === 1))) { pc = 0x3C58; continue; }
    g.v0444 = (await ALERT(3, "  Achtung ! Du hast| |  zu wenig Kapital......", 1, MKI$(19279)));
    g.v1308 = g.v0444;
    g.v1354 = 2;
    pc = 0x3CC9; continue;
  case 0x3C58:
    if (!((g.Verteidiger[1][g.v141c - 10][2] === 1) && (g.AktSpieler === 2))) { pc = 0x3CC9; continue; }
    g.v0444 = (await ALERT(3, "  Achtung ! Das geht nicht !!!| |  Der Mittelfeldspieler ist schon aufgestellt .........", 1, MKI$(19279)));
    g.v1308 = g.v0444;
    g.v1354 = 2;
  case 0x3CC9:
    return;
  default: throw new Error("Sprungziel " + pc);
  }
}
async function P9_3CCC() {
  let pc = 0;
  for (;;) switch (pc) {
  case 0:
    if (g.A1880[g.AktSpieler] !== 6) { pc = 0x3D2A; continue; }
    g.v0444 = (await ALERT(3, "  Achtung ! Es sind nur | |  6 Stürmer möglich..... ", 1, MKI$(19279)));
    g.v1308 = g.v0444;
    g.v1354 = 2;
    pc = 0x3D88; continue;
  case 0x3D2A:
    if (g.Kapital[g.AktSpieler] >= g.v1424) { pc = 0x3D8A; continue; }
    g.v0444 = (await ALERT(3, "  Achtung ! Du hast| |  zu wenig Kapital........", 1, MKI$(19279)));
    g.v1308 = g.v0444;
    g.v1354 = 2;
  case 0x3D88:
    pc = 0x3DFB; continue;
  case 0x3D8A:
    if (!((g.Stuermer[1][g.v141c - 17][2] === 1) && (g.AktSpieler === 2))) { pc = 0x3DFB; continue; }
    g.v0444 = (await ALERT(3, "   Achtung ! Das geht nicht !!!|   |   Der Stürmer ist schon aufgestellt ......", 1, MKI$(19279)));
    g.v1308 = g.v0444;
    g.v1354 = 2;
  case 0x3DFB:
    return;
  default: throw new Error("Sprungziel " + pc);
  }
}
async function P9_3DFE() {
  let pc = 0;
  for (;;) switch (pc) {
  case 0:
    g.v164c$ = STR$(g.v1424);
    await P8_4AE4(g.v1424);
    g.Meldung$ = "    Willst Du ihn für " + g.v164c$ + " Euro|  |    wirklich verkaufen....";
    SETMOUSE(700, 470);
    if ((await ALERT(2, g.Meldung$, 1, "Ja|Zurück")) !== 1) { pc = 0x3E8A; continue; }
    g.v14bc = 1;
    await P10_41B4();
  case 0x3E8A:
    return;
  default: throw new Error("Sprungziel " + pc);
  }
}
async function P9_3E90() {
  let L4 = 0, L8 = 0, LT10$ = "", LT6$ = "";
  let pc = 0;
  for (;;) switch (pc) {
  case 0:
    /* LOCAL_TEXTE 2   ; LT6$, LT10$ ... lokale Textvariablen */
    if (g.v141c >= 3) { pc = 0x3EF8; continue; }
    L4 = g.Torhueter[g.AktSpieler][g.v141c][1] * g.Torhueter[g.AktSpieler][g.v141c][1] * 35000;
    L8 = g.Torhueter[g.AktSpieler][g.v141c][1] * g.Torhueter[g.AktSpieler][g.v141c][1] * 33000;
    pc = 0x3F53; continue;
  case 0x3EF8:
    if (g.v141c >= 10) { pc = 0x3F55; continue; }
    L4 = g.Verteidiger[g.AktSpieler][g.v141c - 3][1] * g.Verteidiger[g.AktSpieler][g.v141c - 3][1] * 35000;
    L8 = g.Verteidiger[g.AktSpieler][g.v141c - 3][1] * g.Verteidiger[g.AktSpieler][g.v141c - 3][1] * 33000;
  case 0x3F53:
    pc = 0x3FB0; continue;
  case 0x3F55:
    if (g.v141c >= 17) { pc = 0x3FB2; continue; }
    L4 = g.Mittelfeld[g.AktSpieler][g.v141c - 10][1] * g.Mittelfeld[g.AktSpieler][g.v141c - 10][1] * 35000;
    L8 = g.Mittelfeld[g.AktSpieler][g.v141c - 10][1] * g.Mittelfeld[g.AktSpieler][g.v141c - 10][1] * 33000;
  case 0x3FB0:
    pc = 0x400D; continue;
  case 0x3FB2:
    if (g.v141c >= 24) { pc = 0x400F; continue; }
    L4 = g.Stuermer[g.AktSpieler][g.v141c - 17][1] * g.Stuermer[g.AktSpieler][g.v141c - 17][1] * 35000;
    L8 = g.Stuermer[g.AktSpieler][g.v141c - 17][1] * g.Stuermer[g.AktSpieler][g.v141c - 17][1] * 33000;
  case 0x400D:
    pc = 0x405F; continue;
  case 0x400F:
    if (g.v141c !== 24) { pc = 0x405F; continue; }
    L4 = g.Trainer[g.AktSpieler][1][1] * g.Trainer[g.AktSpieler][1][1] * 35000;
    L8 = g.Trainer[g.AktSpieler][1][1] * g.Trainer[g.AktSpieler][1][1] * 33000;
  case 0x405F:
    LT6$ = STR$(L4);
    LT10$ = STR$(L8);
    g.v16a8$ = "  Gehalt bei 1 Jahr    " + LT6$ + " Euro im Jahr|   Gehalt bei 2 Jahren  " + LT10$ + " Euro im Jahr|   Vertrag verlängern ...";
    SETMOUSE(700, 470);
    g.v1544 = (await ALERT(2, g.v16a8$, 3, "1 Jahr|2 Jahre|Zurück"));
    if (g.v1544 < 3) { pc = 0x4107; continue; }
    pc = 0x446D; continue;
  case 0x4107:
    if (!((g.A1830[g.AktSpieler] >= g.v141c) && (g.v141c < 3))) { pc = 0x41C3; continue; }
    if (g.v1544 !== 1) { pc = 0x416F; continue; }
    g.Torhueter[g.AktSpieler][g.v141c][3] = 30;
    pc = 0x4193; continue;
  case 0x416F:
    if (g.v1544 !== 2) { pc = 0x4193; continue; }
    g.Torhueter[g.AktSpieler][g.v141c][3] = 60;
  case 0x4193:
    g.Torhueter[g.AktSpieler][g.v141c][10] = idiv(g.Torhueter[g.AktSpieler][g.v141c][3], 30);
    pc = 0x446D; continue;
  case 0x41C3:
    if ((g.v141c < 10) && (g.v141c >= 4)) { pc = 0x41F2; continue; }
    pc = 0x4278; continue;
  case 0x41F2:
    if (g.v1544 !== 1) { pc = 0x421B; continue; }
    g.Verteidiger[g.AktSpieler][g.v141c - 3][3] = 30;
    pc = 0x4242; continue;
  case 0x421B:
    if (g.v1544 !== 2) { pc = 0x4242; continue; }
    g.Verteidiger[g.AktSpieler][g.v141c - 3][3] = 60;
  case 0x4242:
    g.Verteidiger[g.AktSpieler][g.v141c - 3][10] = idiv(g.Verteidiger[g.AktSpieler][g.v141c - 3][3], 30);
    pc = 0x446D; continue;
  case 0x4278:
    if ((g.v141c < 17) && (g.v141c >= 11)) { pc = 0x42A7; continue; }
    pc = 0x432D; continue;
  case 0x42A7:
    if (g.v1544 !== 1) { pc = 0x42D0; continue; }
    g.Mittelfeld[g.AktSpieler][g.v141c - 10][3] = 30;
    pc = 0x42F7; continue;
  case 0x42D0:
    if (g.v1544 !== 2) { pc = 0x42F7; continue; }
    g.Mittelfeld[g.AktSpieler][g.v141c - 10][3] = 60;
  case 0x42F7:
    g.Mittelfeld[g.AktSpieler][g.v141c - 10][10] = idiv(g.Mittelfeld[g.AktSpieler][g.v141c - 10][3], 30);
    pc = 0x446D; continue;
  case 0x432D:
    if ((g.v141c < 24) && (g.v141c >= 18)) { pc = 0x435C; continue; }
    pc = 0x43E2; continue;
  case 0x435C:
    if (g.v1544 !== 1) { pc = 0x4385; continue; }
    g.Stuermer[g.AktSpieler][g.v141c - 17][3] = 30;
    pc = 0x43AC; continue;
  case 0x4385:
    if (g.v1544 !== 2) { pc = 0x43AC; continue; }
    g.Stuermer[g.AktSpieler][g.v141c - 17][3] = 60;
  case 0x43AC:
    g.Stuermer[g.AktSpieler][g.v141c - 17][10] = idiv(g.Stuermer[g.AktSpieler][g.v141c - 17][3], 30);
    pc = 0x446D; continue;
  case 0x43E2:
    if (g.v141c === 24) { pc = 0x43EC; continue; }
    pc = 0x446D; continue;
  case 0x43EC:
    if (HI(g.v141c) !== 0) { pc = 0x446D; continue; }
    if (g.v1544 !== 1) { pc = 0x4417; continue; }
    g.Trainer[g.AktSpieler][1][3] = 30;
    pc = 0x4439; continue;
  case 0x4417:
    if (g.v1544 !== 2) { pc = 0x4439; continue; }
    g.Trainer[g.AktSpieler][1][3] = 60;
  case 0x4439:
    g.v1548 = 1;
    g.v154a = 0;
    g.Trainer[g.AktSpieler][1][10] = idiv(g.Trainer[g.AktSpieler][1][3], 30);
  case 0x446D:
    return;
  default: throw new Error("Sprungziel " + pc);
  }
}
async function M_TeamInfo() {
  let L2 = 0, L4 = 0, L6 = 0, L8 = 0;
  let pc = 0;
  for (;;) switch (pc) {
  case 0:
    SETMOUSE(700, 450);
    g.v1498 = 1;
    await P1_1C04();
    await P1_16CA();
    COLOR(g.FarbeDunkelrot);
    await SCHRIFT(0, 700, 0, 48, 0, 1);
    TEXT(350, 30, TRIM$(g.ManagerName$[g.AktSpieler]) + ", bitte wählen Sie!");
    await SCHRIFT(0, 400, 0, 20, 0, 1);
    COLOR(g.FarbeBlau);
  case 0x44FF:
    await P1_1C7A();
    if (g.v1354 !== 2) { pc = 0x4515; continue; }
    pc = 0x54F5; continue;
  case 0x4515:
    L8 = 0;
    L6 = 0;
    L4 = 0;
    L2 = 0;
    g.v15f6 = GET(0, 0, g.FensterBreite, g.FensterHoehe);
    if (g.Spieltag >= 2) { pc = 0x4549; continue; }
    pc = 0x45C9; continue;
  case 0x4549:
    L8 = 1;
    pc = 0x45B6; continue;
  case 0x454F:
    L4 = 0;
    L2 = 0;
    L4 = 1;
    pc = 0x4599; continue;
  case 0x455B:
    if (!(g.TabName$[L8][L4] === g.VereinName$[g.v1360][g.v14f8])) { pc = 0x458D; continue; }
    g.v158c = L4;
  case 0x458D:
    L4 = L4 + 1;
  case 0x4599:
    if (L4 <= 16) { pc = 0x455B; continue; }
    L8 = L8 + 1;
  case 0x45B6:
    if (L8 <= 4) { pc = 0x454F; continue; }
    pc = 0x45DF; continue;
  case 0x45C9:
    if (g.Spieltag !== 1) { pc = 0x45DF; continue; }
    g.v158c = 0;
  case 0x45DF:
    L4 = 0;
    L2 = 0;
    L8 = 0;
    L6 = 0;
    COLOR(L6);
    DEFFILL(0);
    PBOX(180, 6, 1235, 705);
    DEFFILL(8);
    PBOX(175, 10, 1230, 700);
    LINIE_VON(125, 180);
    LINIE_BIS(125, 1230);
    await SCHRIFT(0, 700, 0, 48, 0, 1);
    COLOR(g.FarbeDunkelrot);
    TEXT(320, 40, STR$(g.Saison[g.AktSpieler]) + ".Saison / (" + g.A1c90$[g.v1360][g.v14f8] + ")" + TRIM$(g.VereinName$[g.v1360][g.v14f8]));
    await SCHRIFT(0, 700, 0, 32, 0, 1);
    COLOR(g.FarbeBlau);
    if (g.v1360 < 5) { pc = 0x46ED; continue; }
    pc = 0x4F5E; continue;
  case 0x46ED:
    PRINT_AT(20, 6);
    PRINT("Liga / Platzierung:", 0);
    PRINT_TAB(13);
    PRINT_USING("###", g.v1360);
    PRINT("", 1);
    PRINT_AT(56, 6);
    PRINT("/ ", 0);
    PRINT_USING("###", g.v158c);
    PRINT("", 1);
    PRINT_AT(20, 7);
    PRINT("Ligapunkte:     ", 0);
    PRINT_TAB(16);
    PRINT_USING("###", g.Punkte[g.v1360][g.v14f8]);
    PRINT("", 1);
    PRINT_AT(20, 8);
    PRINT("Torverhältnis:", 0);
    PRINT_TAB(18);
    PRINT_USING("###", g.ToreSaison[g.v1360][g.v14f8]);
    PRINT("", 1);
    PRINT_AT(56, 8);
    PRINT("/ ", 0);
    PRINT_USING("###", g.GegentoreSaison[g.v1360][g.v14f8]);
    PRINT("", 1);
    PRINT_AT(20, 9);
    PRINT("Abwehr / Angriffsstärke:", 0);
    PRINT_TAB(8);
    PRINT_USING("###", g.Abwehr[g.v1360][g.v14f8]);
    PRINT("", 1);
    PRINT_AT(56, 9);
    PRINT("/ ", 0);
    PRINT_USING("###", g.Sturm[g.v1360][g.v14f8]);
    PRINT("", 1);
    PRINT_AT(20, 10);
    PRINT("T a k t i k:", 0);
    PRINT_TAB(23);
    PRINT(LEFT$(g.System$[g.v1360][g.v14f8], 1), 0);
    PRINT(" ", 0);
    PRINT(MID$(g.System$[g.v1360][g.v14f8], 2, 1), 0);
    PRINT(" ", 0);
    PRINT(RIGHT$(g.System$[g.v1360][g.v14f8], 1), 1);
    PRINT_AT(20, 11);
    PRINT("Deutscher Meister / DFB-Siege:  ", 0);
    PRINT_USING("###", g.A1b30[g.v1360][g.v14f8]);
    PRINT("", 1);
    PRINT_AT(56, 11);
    PRINT("/ ", 0);
    PRINT_USING("###", g.A1a90[g.v1360][g.v14f8]);
    PRINT("", 1);
    PRINT_AT(20, 12);
    PRINT("Europa / Welt - Pokal - Siege:  ", 0);
    PRINT_USING("###", g.A1aa0[g.v1360][g.v14f8]);
    PRINT("", 1);
    PRINT_AT(56, 12);
    PRINT("/ ", 0);
    PRINT_USING("###", g.A1ab0[g.v1360][g.v14f8]);
    PRINT("", 1);
    PRINT_AT(20, 13);
    PRINT("Double / Triple:", 0);
    PRINT_TAB(16);
    PRINT_USING("###", g.A1b40[g.v1360][g.v14f8]);
    PRINT("", 1);
    PRINT_AT(56, 13);
    PRINT("/ ", 0);
    PRINT_USING("###", g.A1b50[g.v1360][g.v14f8]);
    PRINT("", 1);
    PRINT_AT(20, 14);
    PRINT("Alle 4 Titel:", 0);
    PRINT_TAB(19);
    PRINT_USING("###", g.A1b60[g.v1360][g.v14f8]);
    PRINT("", 1);
    PRINT_AT(20, 15);
    PRINT("Platzierung letzte Saison:", 0);
    PRINT_TAB(8);
    PRINT_USING("##.Platz", g.A1b70[g.v1360][g.v14f8]);
    PRINT("", 1);
    PRINT_AT(20, 16);
    PRINT("D F B - P O K A L", 1);
    if (!(g.VereinName$[g.v1360][g.v14f8] === g.v1698$)) { pc = 0x4C70; continue; }
    PRINT_AT(54, 16);
    PRINT(": Sieger....", 1);
    pc = 0x4CCB; continue;
  case 0x4C70:
    if (g.DFBDabei[g.v1360][g.v14f8] !== 1) { pc = 0x4CA0; continue; }
    PRINT_AT(54, 16);
    PRINT(": noch dabei", 1);
    pc = 0x4CCB; continue;
  case 0x4CA0:
    if (g.DFBDabei[g.v1360][g.v14f8] !== 0) { pc = 0x4CCB; continue; }
    PRINT_AT(54, 16);
    PRINT(": ausgeschieden", 1);
  case 0x4CCB:
    PRINT_AT(20, 17);
    PRINT("E U R O P A - P O K A L", 1);
    if (!(g.VereinName$[g.v1360][g.v14f8] === g.v169c$)) { pc = 0x4D1A; continue; }
    PRINT_AT(54, 17);
    PRINT(": Sieger....", 1);
    pc = 0x4D75; continue;
  case 0x4D1A:
    if (g.EuropaDabei[g.v1360][g.v14f8] !== 1) { pc = 0x4D4A; continue; }
    PRINT_AT(54, 17);
    PRINT(": noch dabei", 1);
    pc = 0x4D75; continue;
  case 0x4D4A:
    if (g.EuropaDabei[g.v1360][g.v14f8] !== 0) { pc = 0x4D75; continue; }
    PRINT_AT(54, 17);
    PRINT(": nicht dabei", 1);
  case 0x4D75:
    PRINT_AT(20, 18);
    PRINT("W E L T - P O K A L", 1);
    if (!(g.VereinName$[g.v1360][g.v14f8] === g.v16a0$)) { pc = 0x4DC4; continue; }
    PRINT_AT(54, 18);
    PRINT(": Sieger....", 1);
    pc = 0x4E1F; continue;
  case 0x4DC4:
    if (g.WeltDabei[g.v1360][g.v14f8] !== 1) { pc = 0x4DF4; continue; }
    PRINT_AT(54, 18);
    PRINT(": noch dabei", 1);
    pc = 0x4E1F; continue;
  case 0x4DF4:
    if (g.WeltDabei[g.v1360][g.v14f8] !== 0) { pc = 0x4E1F; continue; }
    PRINT_AT(54, 18);
    PRINT(": nicht dabei", 1);
  case 0x4E1F:
    if (!(g.VereinName$[g.v1360][g.v14f8] === g.SpielerVerein$[g.AktSpieler])) { pc = 0x4E99; continue; }
    PRINT_AT(20, 19);
    PRINT("Trainings - Lager:", 0);
    PRINT_TAB(16);
    PRINT(STR$(g.A17c0[g.AktSpieler]), 1);
    PRINT_AT(56, 19);
    PRINT("von 2 mögl.", 1);
    pc = 0x4EAF; continue;
  case 0x4E99:
    LINIE_VON(600, 180);
    LINIE_BIS(600, 1230);
  case 0x4EAF:
    PRINT_AT(20, 20);
    PRINT("Stadiongröße:", 0);
    PRINT_TAB(21);
    PRINT_USING("###,###", g.Stadion[g.v1360][g.v14f8]);
    PRINT("", 1);
    PRINT_AT(20, 21);
    PRINT("Gesamt - Zuschauer:", 0);
    PRINT_TAB(11);
    PRINT_USING("###,###,###", g.ZuschauerSaison[g.v1360][g.v14f8]);
    PRINT("", 1);
    pc = 0x54E1; continue;
  case 0x4F5E:
    if (g.v1360 < 9) { pc = 0x4F70; continue; }
    pc = 0x52A1; continue;
  case 0x4F70:
    PRINT_AT(20, 8);
    PRINT("Abwehr / Angriffsstärke:", 0);
    PRINT_TAB(11);
    PRINT_USING(MKI$(8995), g.Abwehr[g.v1360][g.v14f8]);
    PRINT("", 1);
    PRINT_AT(59, 8);
    PRINT("/ ", 0);
    PRINT_USING(MKI$(8995), g.Sturm[g.v1360][g.v14f8]);
    PRINT("", 1);
    PRINT_AT(20, 10);
    PRINT("Europa - Pokal - Siege:", 0);
    PRINT_TAB(11);
    PRINT_USING("###", g.A1aa0[g.v1360][g.v14f8]);
    PRINT("", 1);
    PRINT_AT(20, 12);
    PRINT("E U R O P A - P O K A L", 1);
    if (!(g.VereinName$[g.v1360][g.v14f8] === g.v169c$)) { pc = 0x50BA; continue; }
    PRINT_AT(54, 12);
    PRINT(": Sieger....", 1);
    pc = 0x5115; continue;
  case 0x50BA:
    if (g.EuropaDabei[g.v1360][g.v14f8] !== 1) { pc = 0x50EA; continue; }
    PRINT_AT(54, 12);
    PRINT(": noch dabei", 1);
    pc = 0x5115; continue;
  case 0x50EA:
    if (g.EuropaDabei[g.v1360][g.v14f8] !== 0) { pc = 0x5115; continue; }
    PRINT_AT(54, 12);
    PRINT(": ausgeschieden", 1);
  case 0x5115:
    PRINT_AT(20, 14);
    PRINT("Welt - Pokal - Siege:", 0);
    PRINT_TAB(13);
    PRINT_USING("###", g.A1ab0[g.v1360][g.v14f8]);
    PRINT("", 1);
    PRINT_AT(20, 16);
    PRINT("W E L T - P O K A L", 1);
    if (!(g.VereinName$[g.v1360][g.v14f8] === g.v16a0$)) { pc = 0x51BA; continue; }
    PRINT_AT(54, 16);
    PRINT(": Sieger....", 1);
    pc = 0x5215; continue;
  case 0x51BA:
    if (g.WeltDabei[g.v1360][g.v14f8] !== 1) { pc = 0x51EA; continue; }
    PRINT_AT(54, 16);
    PRINT(": noch dabei", 1);
    pc = 0x5215; continue;
  case 0x51EA:
    if (g.WeltDabei[g.v1360][g.v14f8] !== 0) { pc = 0x5215; continue; }
    PRINT_AT(54, 16);
    PRINT(": nicht dabei", 1);
  case 0x5215:
    PRINT_AT(20, 18);
    PRINT("T a k t i k :", 0);
    PRINT_TAB(23);
    PRINT(g.System$[g.v1360][g.v14f8], 1);
    PRINT_AT(20, 20);
    PRINT("Stadiongröße:", 0);
    PRINT_TAB(21);
    PRINT_USING("###,###", g.Stadion[g.v1360][g.v14f8]);
    PRINT("", 1);
    pc = 0x54E1; continue;
  case 0x52A1:
    if (g.v1360 < 11) { pc = 0x52B3; continue; }
    pc = 0x54E1; continue;
  case 0x52B3:
    PRINT_AT(20, 8);
    PRINT("Abwehr / Angriffsstärke:", 0);
    PRINT_TAB(8);
    PRINT_USING(MKI$(8995), g.Abwehr[g.v1360][g.v14f8]);
    PRINT("", 1);
    PRINT_AT(47, 8);
    PRINT("/ ", 0);
    PRINT_USING(MKI$(8995), g.Sturm[g.v1360][g.v14f8]);
    PRINT("", 1);
    PRINT_AT(20, 10);
    PRINT("Welt - Pokal - Siege:", 0);
    PRINT_TAB(13);
    PRINT_USING("###", g.A1ab0[g.v1360][g.v14f8]);
    PRINT("", 1);
    PRINT_AT(20, 12);
    PRINT("W E L T - P O K A L", 1);
    if (!(g.VereinName$[g.v1360][g.v14f8] === g.v16a0$)) { pc = 0x53FD; continue; }
    PRINT_AT(54, 12);
    PRINT(": Sieger....", 1);
    pc = 0x5458; continue;
  case 0x53FD:
    if (g.WeltDabei[g.v1360][g.v14f8] !== 1) { pc = 0x542D; continue; }
    PRINT_AT(54, 12);
    PRINT(": noch dabei", 1);
    pc = 0x5458; continue;
  case 0x542D:
    if (g.WeltDabei[g.v1360][g.v14f8] !== 0) { pc = 0x5458; continue; }
    PRINT_AT(54, 12);
    PRINT(": ausgeschieden", 1);
  case 0x5458:
    PRINT_AT(20, 14);
    PRINT("T a k t i k :", 0);
    PRINT_TAB(23);
    PRINT(g.System$[g.v1360][g.v14f8], 1);
    PRINT_AT(20, 16);
    PRINT("Stadiongröße:", 0);
    PRINT_TAB(21);
    PRINT_USING("###,###", g.Stadion[g.v1360][g.v14f8]);
    PRINT("", 1);
  case 0x54E1:
    await P10_766E();
    await P1_0D6C();
    await PAUSE(5);
    pc = 0x44FF; continue;
  case 0x54F5:
    return;
  default: throw new Error("Sprungziel " + pc);
  }
}
async function M_RekordMeister1() {
  let L2 = 0, L4 = 0;
  let pc = 0;
  for (;;) switch (pc) {
  case 0:
    await P10_4118();
    COLOR(g.FarbeBlau);
    await SCHRIFT(0, 700, 0, 48, 0, 1);
    TEXT(350, 100, "Die besten 10 Manager !");
    COLOR(0);
    TEXT(350, 150, "MANAGER       Saison    Punkte");
    LINIE_VON(200, 350);
    LINIE_BIS(200, 1100);
    await SCHRIFT(0, 700, 0, 36, 0, 1);
    L4 = 1;
    pc = 0x5601; continue;
  case 0x557F:
    PRINT_AT(19, L4 + 5); if (rekordFrei(L4)) { PRINT("frei", 1); L4 = L4 + 1; pc = 0x5601; continue; }
    PRINT(g.A1e50$[L4], 0);
    PRINT_TAB(10);
    PRINT(g.A1e60$[L4], 0);
    PRINT_TAB(7);
    PRINT_USING(" ##,###", VAL(g.A1e70$[L4]));
    PRINT("", 1);
    L4 = L4 + 1;
  case 0x5601:
    if (L4 <= 10) { pc = 0x557F; continue; }
    await P10_766E();
    L4 = 0;
    L2 = 0;
    return;
  default: throw new Error("Sprungziel " + pc);
  }
}
async function M_RekordMeister2() {
  let pc = 0;
  for (;;) switch (pc) {
  case 0:
    await P10_4118();
    COLOR(g.FarbeBlau);
    await SCHRIFT(0, 700, 0, 48, 0, 1);
    TEXT(350, 100, "Die besten 10 Manager !");
    COLOR(0);
    TEXT(350, 150, "MANAGER       Saison    Punkte");
    LINIE_VON(200, 350);
    LINIE_BIS(200, 1100);
    await SCHRIFT(0, 700, 0, 36, 0, 1);
    g.v138c = 1;
    pc = 0x572E; continue;
  case 0x56AB:
    PRINT_AT(19, g.v138c + 5); if (rekordFrei(g.v138c)) { PRINT("frei", 1); g.v138c = g.v138c + 1; pc = 0x572E; continue; }
    PRINT(g.A1e50$[g.v138c], 0);
    PRINT_TAB(10);
    PRINT(g.A1e60$[g.v138c], 0);
    PRINT_TAB(7);
    PRINT_USING(" ##,###", VAL(g.A1e70$[g.v138c]));
    PRINT("", 1);
    g.v138c = g.v138c + 1;
  case 0x572E:
    if (g.v138c <= 10) { pc = 0x56AB; continue; }
    await P10_766E();
    return;
  default: throw new Error("Sprungziel " + pc);
  }
}
async function M_Finanzen() {
  let pc = 0;
  for (;;) switch (pc) {
  case 0:
    await P10_4118();
    await SCHRIFT(0, 700, 0, 32, 0, 1);
    COLOR(g.FarbeDunkelrot);
    TEXT(325, 115, "A U S G A B E N  J E  H E I M S P I E L :");
    PRINT_AT(19, 13);
    PRINT("E I N N A H M E N :", 1);
    PRINT_AT(19, 21);
    PRINT("K A P I T A L :", 1);
    COLOR(g.FarbeBlau);
    g.v141c = g.AktSpieler;
    await GEHAELTER();
    PRINT_AT(19, 5);
    PRINT("Gehälter im Jahr             ", 0);
    PRINT_USING("###,###,### Euro", g.v1414);
    PRINT("", 1);
    g.v1414 = idiv(g.v1414, 15);
    PRINT_AT(19, 6);
    PRINT("Gehälter je Spiel            ", 0);
    PRINT_USING("###,###,### Euro", g.v1414);
    PRINT("", 1);
    g.v1420 = g.Saison[1] * g.Stadion[g.LigaVon[g.AktSpieler]][g.NrVon[g.AktSpieler]];
    if (g.v1420 < 300000) { pc = 0x58B2; continue; }
    g.v1420 = 300000;
  case 0x58B2:
    PRINT_AT(19, 7);
    PRINT("Stadionkosten                ", 0);
    PRINT_USING("###,###,### Euro", g.v1420);
    PRINT("", 1);
    PRINT_AT(19, 8);
    PRINT("Kredit - Schulden            ", 0);
    PRINT_USING("###,###,### Euro", g.Schulden[g.AktSpieler]);
    PRINT("", 1);
    g.v15b8 = TRUNC((idiv(g.Schulden[g.AktSpieler], 100)) * 0.6666666666666666);
    PRINT_AT(19, 9);
    PRINT("Schuld - Zinsen  10%         ", 0);
    PRINT_USING("###,###,### Euro", g.v15b8);
    PRINT("", 1);
    g.v15b8 = 0;
    g.v1378 = 0;
    if (g.Kapital[g.AktSpieler] >= 0) { pc = 0x59F8; continue; }
    g.v15b8 = TRUNC((g.Kapital[g.AktSpieler] * -0.15) / 15);
  case 0x59F8:
    PRINT_AT(19, 10);
    PRINT("Konto - Zinsen   15%         ", 0);
    PRINT_USING("###,###,### Euro", g.v15b8);
    PRINT("", 1);
    PRINT_AT(19, 11);
    PRINT("Fahrtkosten Auswärtsspiel    ", 0);
    PRINT_USING("###,###,### Euro", 5000);
    PRINT("", 1);
    PRINT_AT(19, 14);
    PRINT("Zuschauer letztes Heimspiel  ", 0);
    PRINT_USING("###,###,### Euro", g.A19b0[g.AktSpieler]);
    PRINT("", 1);
    PRINT_AT(19, 15);
    PRINT("Fernsehrechte je Spiel       ", 0);
    PRINT_USING("###,###,### Euro", g.Saison[g.AktSpieler] * 100000);
    PRINT("", 1);
    if (g.A1a70[g.AktSpieler] !== 1) { pc = 0x5B7D; continue; }
    PRINT_AT(19, 16);
    PRINT("Trikotwerbung  ", 0);
    PRINT(g.A1e10$[g.AktSpieler], 1);
    PRINT_AT(48, 16);
    PRINT_USING("###,###,### Euro", VAL(g.A1e20$[g.AktSpieler]));
    PRINT("", 1);
    pc = 0x5BAC; continue;
  case 0x5B7D:
    if (g.A1a70[g.AktSpieler] !== 0) { pc = 0x5BAC; continue; }
    PRINT_AT(19, 16);
    PRINT("Ohne Trikotwerbung", 1);
  case 0x5BAC:
    if (g.A1b20[g.AktSpieler] >= 1) { pc = 0x5BE2; continue; }
    PRINT_AT(19, 17);
    PRINT("Noch ohne Bandenwerbung", 1);
    pc = 0x5C7B; continue;
  case 0x5BE2:
    g.v1378 = g.v1378 + 1;
    PRINT_AT(19, g.v1378 + 16);
    PRINT("Bandenwerbung  ", 0);
    PRINT(LEFT$(g.A1e40$[g.AktSpieler][g.v1378], 12), 1);
    PRINT_AT(48, g.v1378 + 16);
    PRINT_USING("###,###,### Euro", VAL(RIGHT$(g.A1e40$[g.AktSpieler][g.v1378], 1)) * 1000000);
    PRINT("", 1);
  case 0x5C7B:
    if ((g.A1b20[g.AktSpieler] ^ g.v1378) === 0) { pc = 0x5C9D; continue; }
    pc = 0x5BAC; continue;
  case 0x5C9D:
    PRINT_AT(48, 21);
    PRINT_USING("###,###,### Euro", g.Kapital[g.AktSpieler]);
    PRINT("", 1);
    await P10_766E();
    SETMOUSE(250, 290);
    return;
  default: throw new Error("Sprungziel " + pc);
  }
}
async function M_SteuerInfo() {
  let pc = 0;
  for (;;) switch (pc) {
  case 0:
    await P10_4118();
    await SCHRIFT(0, 700, 0, 32, 0, 1);
    COLOR(g.FarbeDunkelrot);
    LINIE_VON(105, 220);
    LINIE_BIS(105, 1200);
    COLOR(g.FarbeBlau);
    PRINT_AT(20, 4);
    PRINT("K A P I T A L             ", 0);
    PRINT_USING("#,###,###,### Euro", g.Kapital[g.AktSpieler]);
    PRINT("", 1);
    PRINT_AT(20, 6);
    PRINT("S C H U L D E N           ", 0);
    PRINT_USING("#,###,###,### Euro", g.Schulden[g.AktSpieler]);
    PRINT("", 1);
    PRINT_AT(19, 8);
    PRINT("Gesamt - Einnahmen        ", 0);
    PRINT_USING("##,###,###,### Euro", g.EinnahmenSumme[g.AktSpieler]);
    PRINT("", 1);
    PRINT_AT(19, 10);
    PRINT("Gesamt - Ausgaben         ", 0);
    PRINT_USING("##,###,###,### Euro", g.AusgabenSumme[g.AktSpieler]);
    PRINT("", 1);
    g.v13b8 = TRUNC(INT((idiv(g.EinnahmenSumme[g.AktSpieler], 100)) * 6.54));
    PRINT_AT(20, 12);
    PRINT("Bez. Umsatzsteuer         ", 0);
    PRINT_USING("#,###,###,### Euro", g.v13b8);
    PRINT("", 1);
    if (g.AusgabenSumme[g.AktSpieler] >= g.EinnahmenSumme[g.AktSpieler]) { pc = 0x5FED; continue; }
    g.v13a4 = g.EinnahmenSumme[g.AktSpieler] - g.AusgabenSumme[g.AktSpieler];
    if (g.v13a4 < 150000001) { pc = 0x5F54; continue; }
    g.v13bc = (idiv(g.v13a4, 100)) * 50;
    pc = 0x5FB8; continue;
  case 0x5F54:
    if (g.v13a4 < 100000001) { pc = 0x5F87; continue; }
    g.v13bc = (idiv(g.v13a4, 100)) * 40;
    pc = 0x5FF5; continue;
  case 0x5F87:
    if (g.v13a4 < 50000001) { pc = 0x5FBA; continue; }
    g.v13bc = (idiv(g.v13a4, 100)) * 35;
  case 0x5FB8:
    pc = 0x5FF5; continue;
  case 0x5FBA:
    if (g.v13a4 >= 50000001) { pc = 0x5FF5; continue; }
    g.v13bc = (idiv(g.v13a4, 100)) * 30;
    pc = 0x5FF5; continue;
  case 0x5FED:
    g.v13bc = 0;
  case 0x5FF5:
    PRINT_AT(19, 14);
    PRINT("Z.z.Einkommensteuer       ", 0);
    PRINT_USING("##,###,###,### Euro", g.v13bc);
    PRINT("", 1);
    LINIE_VON(480, 220);
    LINIE_BIS(480, 1200);
    PRINT_AT(20, 16);
    PRINT("Die Umsatzsteuer wird sofort bei jeder", 1);
    PRINT_AT(20, 17);
    PRINT("E i n n a h m e  abgezogen.", 1);
    PRINT_AT(20, 19);
    PRINT("Die Abrechnung der Einkommensteuer erfolgt", 1);
    PRINT_AT(20, 20);
    PRINT("bei den Berechnungen für die neue Saison.", 1);
    PRINT_AT(20, 21);
    PRINT("Mehr steht im Menü EXTRAS.", 1);
    await P10_766E();
    SETMOUSE(550, 200);
    return;
  default: throw new Error("Sprungziel " + pc);
  }
}
async function P9_60CE() {
  let L4 = 0;
  let pc = 0;
  for (;;) switch (pc) {
  case 0:
    L4 = g.Spielerzahl;
    g.v138c = 1;
    pc = 0x62CD; continue;
  case 0x60E4:
    g.v13bc = 0;   // Nr. 9: Steuer je Manager neu rechnen
    if (g.AusgabenSumme[g.v138c] >= g.EinnahmenSumme[g.v138c]) { pc = 0x6215; continue; }
    g.v13a4 = g.EinnahmenSumme[g.v138c] - g.AusgabenSumme[g.v138c];
    if (g.v13a4 < 150000001) { pc = 0x617E; continue; }
    g.v13bc = (idiv(g.v13a4, 100)) * 50;
    pc = 0x61E2; continue;
  case 0x617E:
    if (g.v13a4 < 100000001) { pc = 0x61B1; continue; }
    g.v13bc = (idiv(g.v13a4, 100)) * 40;
    pc = 0x6215; continue;
  case 0x61B1:
    if (g.v13a4 < 50000001) { pc = 0x61E4; continue; }
    g.v13bc = (idiv(g.v13a4, 100)) * 35;
  case 0x61E2:
    pc = 0x6215; continue;
  case 0x61E4:
    if (g.v13a4 >= 50000001) { pc = 0x6215; continue; }
    g.v13bc = (idiv(g.v13a4, 100)) * 30;
  case 0x6215:
    if (g.Kapital[g.v138c] >= g.v13bc) { pc = 0x6282; continue; }
    g.v13bc = g.v13bc - g.Kapital[g.v138c];
    g.Kapital[g.v138c] = 0;
    g.Schulden[g.v138c] = g.Schulden[g.v138c] + g.v13bc;
    pc = 0x62C0; continue;
  case 0x6282:
    if (g.Kapital[g.v138c] < g.v13bc) { pc = 0x62C0; continue; }
    g.Kapital[g.v138c] = g.Kapital[g.v138c] - g.v13bc;
  case 0x62C0:
    g.v138c = g.v138c + 1;
  case 0x62CD:
    if (g.v138c <= L4) { pc = 0x60E4; continue; }
    return;
  default: throw new Error("Sprungziel " + pc);
  }
}
async function M_Managerscore() {
  await P10_4118();
  COLOR(0);
  LINIE_VON(110, 125);
  LINIE_BIS(110, 1300);
  COLOR(g.FarbeDunkelrot);
  await SCHRIFT(0, 700, 0, 64, 0, 1);
  PRINT_AT(6, 2);
  PRINT("Manager - Punkte : ", 0);
  PRINT(STR$(g.Saison[g.AktSpieler]), 0);
  PRINT(".Saison", 1);
  await SCORE_BERECHNEN();
  await SCHRIFT(0, 700, 0, 48, 0, 1);
  COLOR(g.FarbeBlau);
  LINIE_VON(215, 325);
  LINIE_BIS(215, 1073);
  PRINT_AT(13, 5);
  PRINT(STR$(g.LigaVon[g.AktSpieler]), 0);
  PRINT(".Bundesliga        ", 0);
  PRINT_USING("### Punkte", g.v1454);
  PRINT("", 1);
  PRINT_AT(13, 6);
  PRINT("DFB - Pokal         ", 0);
  PRINT_USING("### Punkte", g.v1468);
  PRINT("", 1);
  PRINT_AT(13, 7);
  PRINT("Europa - Pokal      ", 0);
  PRINT_USING("### Punkte", g.v146c);
  PRINT("", 1);
  PRINT_AT(13, 8);
  PRINT("Welt-Pokal          ", 0);
  PRINT_USING("### Punkte", g.v1470);
  PRINT("", 1);
  PRINT_AT(13, 9);
  PRINT("Stadion           ", 0);
  PRINT_USING("#,### Punkte", g.v1458);
  PRINT("", 1);
  PRINT_AT(13, 10);
  PRINT("Kapital         ", 0);
  PRINT_USING("###,### Punkte", g.v145c);
  PRINT("", 1);
  PRINT_AT(13, 11);
  PRINT("Spieler           ", 0);
  PRINT_USING("#,### Punkte", g.v1460);
  PRINT("", 1);
  LINIE_VON(593, 325);
  LINIE_BIS(593, 1073);
  PRINT_AT(13, 13);
  PRINT("Gesamtpunkte     ", 0);
  PRINT_USING("##,### Punkte", g.Score);
  PRINT("", 1);
  COLOR(0);
  await P10_766E();
  return;
}
async function P9_659E() {
  let L2 = 0, L4 = 0, L6 = 0, L8 = 0, La = 0, Lc = 0;
  let pc = 0;
  for (;;) switch (pc) {
  case 0:
    if (g.Stadion[g.LigaVon[g.AktSpieler]][g.NrVon[g.AktSpieler]] < 200001) { pc = 0x6640; continue; }
    L4 = g.Stadion[g.LigaVon[g.AktSpieler]][g.NrVon[g.AktSpieler]];
    L8 = idiv(L4, 1000);
    Lc = L8 - 200;
    L4 = (Lc * 20) + 1550;
    g.v1458 = L4;
    pc = 0x6870; continue;
  case 0x6640:
    if (g.Stadion[g.LigaVon[g.AktSpieler]][g.NrVon[g.AktSpieler]] < 150001) { pc = 0x66D7; continue; }
    L4 = g.Stadion[g.LigaVon[g.AktSpieler]][g.NrVon[g.AktSpieler]];
    L8 = idiv(L4, 1000);
    Lc = L8 - 150;
    L4 = (Lc * 15) + 800;
    g.v1458 = L4;
    pc = 0x6870; continue;
  case 0x66D7:
    if (g.Stadion[g.LigaVon[g.AktSpieler]][g.NrVon[g.AktSpieler]] < 100001) { pc = 0x676E; continue; }
    L4 = g.Stadion[g.LigaVon[g.AktSpieler]][g.NrVon[g.AktSpieler]];
    L8 = idiv(L4, 1000);
    Lc = L8 - 100;
    L4 = (Lc * 10) + 300;
    g.v1458 = L4;
    pc = 0x6870; continue;
  case 0x676E:
    if (g.Stadion[g.LigaVon[g.AktSpieler]][g.NrVon[g.AktSpieler]] < 50001) { pc = 0x6804; continue; }
    L4 = g.Stadion[g.LigaVon[g.AktSpieler]][g.NrVon[g.AktSpieler]];
    L8 = idiv(L4, 1000);
    Lc = L8 - 50;
    L4 = (Lc * 5) + 50;
    g.v1458 = L4;
    pc = 0x6870; continue;
  case 0x6804:
    if (g.Stadion[g.LigaVon[g.AktSpieler]][g.NrVon[g.AktSpieler]] >= 50001) { pc = 0x6870; continue; }
    L4 = g.Stadion[g.LigaVon[g.AktSpieler]][g.NrVon[g.AktSpieler]];
    g.v1458 = idiv(L4, 1000);
  case 0x6870:
    L4 = 0;
    L2 = 0;
    L8 = 0;
    L6 = 0;
    Lc = 0;
    La = 0;
    return;
  default: throw new Error("Sprungziel " + pc);
  }
}
async function SCORE_BERECHNEN() {
  let L2 = 0, L4 = 0;
  let pc = 0;
  for (;;) switch (pc) {
  case 0:
    if (g.Spieltag < 2) { pc = 0x6903; continue; }
    g.v14b8 = g.NrVon[g.AktSpieler];
    g.HeimLiga = g.LigaVon[g.AktSpieler];
    await P8_1F6C();
    g.v1454 = TRUNC(((16 - g.v1628) * 10) / g.LigaVon[g.AktSpieler]);
    pc = 0x6941; continue;
  case 0x6903:
    if (g.Spieltag !== 1) { pc = 0x6941; continue; }
    g.v1454 = TRUNC(INT(10 / g.LigaVon[g.AktSpieler]) * 8);
  case 0x6941:
    await P9_659E();
    L4 = g.Kapital[g.AktSpieler] - g.Schulden[g.AktSpieler];
    g.v145c = TRUNC(INT(L4 / 1000000));
    g.v1468 = g.A1ac0[g.AktSpieler];
    g.v146c = g.A1ad0[g.AktSpieler];
    g.v1470 = g.A1ae0[g.AktSpieler];
    await P9_6A28();
    g.Score = (((((g.v1458 + g.v1454) + g.v145c) + g.v1460) + g.v1468) + g.v146c) + g.v1470;
    L4 = 0;
    L2 = 0;
    return;
  default: throw new Error("Sprungziel " + pc);
  }
}
async function P9_6A28() {
  let L2 = 0, L4 = 0;
  let pc = 0;
  for (;;) switch (pc) {
  case 0:
    L4 = 1;
    pc = 0x6A98; continue;
  case 0x6A33:
    g.v1460 = g.v1460 + TRUNC((g.Torhueter[g.AktSpieler][L4][1] * g.Torhueter[g.AktSpieler][L4][1]) * 300000);
    L4 = L4 + 1;
  case 0x6A98:
    if (L4 <= 2) { pc = 0x6A33; continue; }
    L4 = 1;
    pc = 0x6B14; continue;
  case 0x6AAF:
    g.v1460 = g.v1460 + TRUNC((g.Verteidiger[g.AktSpieler][L4][1] * g.Verteidiger[g.AktSpieler][L4][1]) * 300000);
    L4 = L4 + 1;
  case 0x6B14:
    if (L4 <= 6) { pc = 0x6AAF; continue; }
    L4 = 1;
    pc = 0x6B90; continue;
  case 0x6B2B:
    g.v1460 = g.v1460 + TRUNC((g.Mittelfeld[g.AktSpieler][L4][1] * g.Mittelfeld[g.AktSpieler][L4][1]) * 300000);
    L4 = L4 + 1;
  case 0x6B90:
    if (L4 <= 6) { pc = 0x6B2B; continue; }
    L4 = 1;
    pc = 0x6C0C; continue;
  case 0x6BA7:
    g.v1460 = g.v1460 + TRUNC((g.Stuermer[g.AktSpieler][L4][1] * g.Stuermer[g.AktSpieler][L4][1]) * 300000);
    L4 = L4 + 1;
  case 0x6C0C:
    if (L4 <= 6) { pc = 0x6BA7; continue; }
    g.v1460 = TRUNC(INT(g.v1460 / 1000000));
    L4 = 0;
    L2 = 0;
    return;
  default: throw new Error("Sprungziel " + pc);
  }
}
async function M_ManagerBilanz() {
  let pc = 0;
  for (;;) switch (pc) {
  case 0:
    await P10_4118();
    await SCHRIFT(0, 700, 0, 48, 0, 1);
    COLOR(g.FarbeBlau);
    PRINT_AT(15, 4);
    PRINT("KAPITAL : ", 0);
    PRINT_USING("###,###,### Euro", g.Kapital[g.AktSpieler]);
    PRINT("", 1);
    LINIE_VON(180, 375);
    LINIE_BIS(180, 1030);
    TEXT(375, 120, "Manager - Bilanz : " + g.ManagerName$[g.AktSpieler]);
    LINIE_VON(250, 375);
    LINIE_BIS(250, 1030);
    COLOR(g.FarbeDunkelrot);
    TEXT(400, 270, "Ihre Spielstufe: ");
    if (g.Spielstufe !== 1) { pc = 0x6D49; continue; }
    TEXT(825, 270, "Profi");
    pc = 0x6D91; continue;
  case 0x6D49:
    if (g.Spielstufe !== 2) { pc = 0x6D6E; continue; }
    TEXT(825, 270, "Amateur");
    pc = 0x6D91; continue;
  case 0x6D6E:
    if (g.Spielstufe !== 3) { pc = 0x6D91; continue; }
    TEXT(825, 270, "Training");
  case 0x6D91:
    TEXT(400, 350, "Die besten 5 Ergebnisse:");
    COLOR(g.FarbeBlau);
    g.v138c = 1;
    pc = 0x6E06; continue;
  case 0x6DB6:
    PRINT_AT(20, g.v138c + 8);
    PRINT_USING("#,### Punkte", VAL(g.A1c20$[g.AktSpieler][g.v138c]));
    PRINT("", 1);
    g.v138c = g.v138c + 1;
  case 0x6E06:
    if (g.v138c <= 5) { pc = 0x6DB6; continue; }
    await P10_766E();
    return;
  default: throw new Error("Sprungziel " + pc);
  }
}
async function M_ManagerRangliste() {
  let pc = 0;
  for (;;) switch (pc) {
  case 0:
    if ((g.Saison[1] >= 2) && (g.Spielerzahl > 1)) { pc = 0x6E50; continue; }
    pc = 0x71A1; continue;
  case 0x6E50:
    g.v1614 = g.AktSpieler;
    await P10_4118();
    LINIE_VON(350, 300);
    LINIE_BIS(350, 1023);
    COLOR(g.FarbeBlau);
    await SCHRIFT(0, 700, 0, 64, 0, 1);
    TEXT(300, 100, "Manager - Rangliste !");
    await SCHRIFT(0, 700, 0, 48, 0, 1);
    g.AktSpieler = 1;
    await SCORE_BERECHNEN();
    g.A1c20$[1][1] = STR$(g.Score);
    g.v15bc = idiv(TRUNC(VAL(g.A1c20$[1][1])), 3);
    g.AktSpieler = 2;
    await SCORE_BERECHNEN();
    g.A1c20$[2][1] = STR$(g.Score);
    g.v15c0 = idiv(TRUNC(VAL(g.A1c20$[2][1])), 3);
    DEFFILL(2);
    if (g.v15c0 > g.v15bc) { pc = 0x7082; continue; }
    TEXT(300, 200, "1. " + g.ManagerName$[1]);
    PBOX(300, 250, g.v15bc + 300, 280);
    TEXT(300, 290, punkte(g.A1c20$[1][1]) + " Punkte");
    TEXT(300, 360, "2. " + g.ManagerName$[2]);
    PBOX(300, 410, g.v15c0 + 300, 440);
    TEXT(300, 450, punkte(g.A1c20$[2][1]) + " Punkte");
    COLOR(g.FarbeDunkelrot);
    TEXT(300, 530, "He, " + g.ManagerName$[2]);
    pc = 0x7171; continue;
  case 0x7082:
    TEXT(300, 200, "1. " + g.ManagerName$[2]);
    PBOX(300, 250, g.v15c0 + 300, 280);
    TEXT(300, 290, punkte(g.A1c20$[2][1]) + " Punkte");
    TEXT(300, 360, "2. " + g.ManagerName$[1]);
    PBOX(300, 410, g.v15bc + 300, 440);
    TEXT(300, 450, punkte(g.A1c20$[1][1]) + " Punkte");
    COLOR(g.FarbeDunkelrot);
    TEXT(300, 530, "He, " + g.ManagerName$[1]);
  case 0x7171:
    TEXT(300, 570, "nun streng dich mal an.....");
    DEFFILL(1);
    g.AktSpieler = g.v1614;
    await P10_766E();
    pc = 0x71DF; continue;
  case 0x71A1:
    if (g.Spielerzahl !== 1) { pc = 0x71BB; continue; }
    g.v1634$ = "Eine Rangliste gibt's nur bei 2 Spielern !";
    await P10_7142();
    pc = 0x71DF; continue;
  case 0x71BB:
    if (g.Saison[1] !== 1) { pc = 0x71DF; continue; }
    g.v1634$ = "Eine Rangliste gibt es erst ab der zweiten Saison !";
    await P10_7142();
  case 0x71DF:
    return;
  default: throw new Error("Sprungziel " + pc);
  }
}
async function SAISONENDE() {
  let L4 = 0, L8 = 0;
  let pc = 0;
  for (;;) switch (pc) {
  case 0:
    await P10_7604();
    await P8_1AFA();
    SETMOUSE(710, 465);
    L4 = g.Spielerzahl;
    g.v138c = 1;
    pc = 0x191B; continue;
  case 0x002B:
    g.v1378 = 1;
    pc = 0x0096; continue;
  case 0x0031:
    if (INSTR(g.TabName$[g.LigaVon[g.v138c]][g.v1378], g.VereinName$[g.LigaVon[g.v138c]][g.NrVon[g.v138c]], 1) === 0) { pc = 0x0089; continue; }
    g.v1628 = g.v1378;
  case 0x0089:
    g.v1378 = g.v1378 + 1;
  case 0x0096:
    if (g.v1378 <= 16) { pc = 0x0031; continue; }
    if ((g.LigaVon[g.v138c] === 2) && (g.v1628 < 3)) { pc = 0x00DC; continue; }
    pc = 0x01E0; continue;
  case 0x00DC:
    g.Meldung$ = " |   S P I T Z E , " + g.ManagerName$[g.v138c] + " |  |   der Aufstieg ist geschafft !!!!!";
    g.v0444 = (await ALERT(1, g.Meldung$, 1, "Puhh.."));
    g.v1308 = g.v0444;
    if (g.Trainer[g.v138c][1][1] < 9) { pc = 0x0157; continue; }
    pc = 0x1901; continue;
  case 0x0157:
    g.Trainer[g.v138c][1][1] = g.Trainer[g.v138c][1][1] + 1;
    g.Meldung$ = " |  S U P E R , Trainer " + g.TrainerName$[g.v138c] + " | |   steigt um eine Spielstärke !!!!!";
    g.v0444 = await ALERT(1, g.Meldung$, 1, MKI$(19279));
    g.v1308 = g.v0444;
    pc = 0x1901; continue;
  case 0x01E0:
    if ((g.WeltDabei[g.LigaVon[g.v138c]][g.NrVon[g.v138c]] === 1) && ((((g.LigaVon[g.v138c] === 1) && (g.v1628 === 1)) && (g.DFBDabei[g.LigaVon[g.v138c]][g.NrVon[g.v138c]] === 1)) && (g.EuropaDabei[g.LigaVon[g.v138c]][g.NrVon[g.v138c]] === 1))) { pc = 0x02BB; continue; }
    pc = 0x071A; continue;
  case 0x02BB:
    if ((g.Spielstufe === 1) && (await rekordGenug(g.v138c))) { pc = 0x02FB; continue; }
    pc = 0x0616; continue;
  case 0x02FB:
    g.AktSpieler = g.v138c;
    await SCORE_BERECHNEN();
    if ((g.Variante === 1) && ((g.A1b60[g.LigaVon[g.v138c]][g.NrVon[g.v138c]] === 0) && (((VAL(g.A1e70$[1]) < g.Score) && (VAL(g.A1e60$[1]) === g.Saison[g.v138c])) || (VAL(g.A1e60$[1]) > g.Saison[g.v138c])))) { pc = 0x03D4; continue; }
    pc = 0x0471; continue;
  case 0x03D4:
    g.v15e2 = (await LOADBMP(g.Pfad$ + "\\sieg1.bmp"));
    PUT(0, 0, g.v15e2);
    FREEBMP(g.v15e2);
    DEFFILL(8);
    await SCHRIFT(0, 700, 0, 48, 0, 1);
    PBOX(850, 550, 1370, 625);
    PRINT_AT(35, 12);
    PRINT("Manager, ", 0);
    PRINT(TRIM$(g.ManagerName$[g.v138c]), 1);
    await P10_7452();
    await P10_766E();
    pc = 0x04D9; continue;
  case 0x0471:
    if (g.Variante !== 1) { pc = 0x04D9; continue; }
    g.Meldung$ = " |   G R A T U L I E R E , " + g.ManagerName$[g.v138c] + " | |   Triple und Weltpokal geschafft              | |    Du gehörst zu den Rekord - Managern.";
    g.v0444 = (await ALERT(1, g.Meldung$, 1, "Stark"));
    g.v1308 = g.v0444;
  case 0x04D9:
    if (g.Variante === 1) { pc = 0x04E4; continue; }
    pc = 0x05AC; continue;
  case 0x04E4:
    g.A1e50$[10] = g.ManagerName$[g.v138c];
    g.A1e80$[g.v138c] = STR$(g.Saison[g.v138c]);
    g.A1e60$[10] = SPACE$(TRUNC(2 - LEN(g.A1e80$[g.v138c]))) + g.A1e80$[g.v138c];
    g.A1e70$[10] = STR$(g.Score);
    await P10_54A0();
    await M_RekordMeister1();
    g.v1348 = 0;
    pc = 0x0614; continue;
  case 0x05AC:
    if (g.Variante !== 2) { pc = 0x0614; continue; }
    g.Meldung$ = " |  G R A T U L I E R E , " + g.ManagerName$[g.v138c] + " |   Triple und Weltpokal geschafft !!!!!!!!!             | |    S u p e r";
    g.v0444 = (await ALERT(1, g.Meldung$, 1, "Stark"));
    g.v1308 = g.v0444;
  case 0x0614:
    pc = 0x0676; continue;
  case 0x0616:
    g.Meldung$ = " |    G R A T U L I E R E , " + g.ManagerName$[g.v138c] + " |   Triple und Weltpokal geschafft.";
    g.v0444 = (await ALERT(1, g.Meldung$, 1, "Stark"));
    g.v1308 = g.v0444;
  case 0x0676:
    if (g.Trainer[g.v138c][1][1] < 9) { pc = 0x0691; continue; }
    pc = 0x1901; continue;
  case 0x0691:
    g.Trainer[g.v138c][1][1] = g.Trainer[g.v138c][1][1] + 1;
    g.Meldung$ = " |  G R A T U L I E R E , Trainer " + g.TrainerName$[g.v138c] + " | |   steigt um eine Spielstärke !!!!";
    g.v0444 = await ALERT(1, g.Meldung$, 1, MKI$(19279));
    g.v1308 = g.v0444;
    pc = 0x1901; continue;
  case 0x071A:
    if ((g.EuropaDabei[g.LigaVon[g.v138c]][g.NrVon[g.v138c]] === 1) && (((g.LigaVon[g.v138c] === 1) && (g.v1628 === 1)) && (g.DFBDabei[g.LigaVon[g.v138c]][g.NrVon[g.v138c]] === 1))) { pc = 0x07BD; continue; }
    pc = 0x08C1; continue;
  case 0x07BD:
    g.Meldung$ = " |   G R A T U L I E R E , " + g.ManagerName$[g.v138c] + " | |  das Triple ist geschafft....";
    g.v0444 = (await ALERT(1, g.Meldung$, 1, "Stark"));
    g.v1308 = g.v0444;
    if (g.Trainer[g.v138c][1][1] < 9) { pc = 0x0838; continue; }
    pc = 0x1901; continue;
  case 0x0838:
    g.Trainer[g.v138c][1][1] = g.Trainer[g.v138c][1][1] + 1;
    g.Meldung$ = " |  G R A T U L I E R E , Trainer " + g.TrainerName$[g.v138c] + " | |   steigt um eine Spielstärke !!!!";
    g.v0444 = await ALERT(1, g.Meldung$, 1, MKI$(19279));
    g.v1308 = g.v0444;
    pc = 0x1901; continue;
  case 0x08C1:
    if ((g.WeltDabei[g.LigaVon[g.v138c]][g.NrVon[g.v138c]] === 1) && ((g.EuropaDabei[g.LigaVon[g.v138c]][g.NrVon[g.v138c]] === 1) && (g.DFBDabei[g.LigaVon[g.v138c]][g.NrVon[g.v138c]] === 1))) { pc = 0x0969; continue; }
    pc = 0x0A59; continue;
  case 0x0969:
    g.Meldung$ = " |   G R A T U L I E R E , " + g.ManagerName$[g.v138c] + " |   |  Zum Weltpokalsieger !!!! |  |  Zum Europa-Pokal-Sieger und deutschen Pokal-Sieger....";
    g.v0444 = await ALERT(1, g.Meldung$, 1, MKI$(19279));
    g.v1308 = g.v0444;
    g.v1658$ = STR$(g.v1628);
    g.Meldung$ = " |   Manager, " + g.ManagerName$[g.v138c] + "| | Gratuliere zum    " + g.v1658$ + ".Platz in der DM....";
    g.v0444 = await ALERT(1, g.Meldung$, 1, MKI$(19279));
    g.v1308 = g.v0444;
    pc = 0x1901; continue;
  case 0x0A59:
    if ((g.EuropaDabei[g.LigaVon[g.v138c]][g.NrVon[g.v138c]] === 1) && (g.DFBDabei[g.LigaVon[g.v138c]][g.NrVon[g.v138c]] === 1)) { pc = 0x0AC4; continue; }
    pc = 0x0BB4; continue;
  case 0x0AC4:
    g.Meldung$ = " |   G R A T U L I E R E , " + g.ManagerName$[g.v138c] + " |  |  Zum Europa-Pokal-Sieger und deutschen Pokal-Sieger....";
    g.v0444 = await ALERT(1, g.Meldung$, 1, MKI$(19279));
    g.v1308 = g.v0444;
    g.v1658$ = STR$(g.v1628);
    g.Meldung$ = " |   Manager, " + g.ManagerName$[g.v138c] + "| | Gratuliere zum    " + g.v1658$ + ".Platz in der DM....";
    g.v0444 = await ALERT(1, g.Meldung$, 1, MKI$(19279));
    g.v1308 = g.v0444;
    pc = 0x1901; continue;
  case 0x0BB4:
    if ((g.WeltDabei[g.LigaVon[g.v138c]][g.NrVon[g.v138c]] === 1) && (g.DFBDabei[g.LigaVon[g.v138c]][g.NrVon[g.v138c]] === 1)) { pc = 0x0C1F; continue; }
    pc = 0x0D0F; continue;
  case 0x0C1F:
    g.Meldung$ = " |  G R A T U L I E R E , " + g.ManagerName$[g.v138c] + " |  |  Zum Welt-Pokal-Sieger und deutschen Pokal-Sieger....";
    g.v0444 = await ALERT(1, g.Meldung$, 1, MKI$(19279));
    g.v1308 = g.v0444;
    g.v1658$ = STR$(g.v1628);
    g.Meldung$ = " |   Manager, " + g.ManagerName$[g.v138c] + "| |   Gratuliere zum     " + g.v1658$ + ".Platz in der DM....";
    g.v0444 = await ALERT(1, g.Meldung$, 1, MKI$(19279));
    g.v1308 = g.v0444;
    pc = 0x1901; continue;
  case 0x0D0F:
    if ((g.WeltDabei[g.LigaVon[g.v138c]][g.NrVon[g.v138c]] === 1) && (g.EuropaDabei[g.LigaVon[g.v138c]][g.NrVon[g.v138c]] === 1)) { pc = 0x0D7A; continue; }
    pc = 0x0E6A; continue;
  case 0x0D7A:
    g.Meldung$ = " |   G R A T U L I E R E , " + g.ManagerName$[g.v138c] + " | |   Zum Welt-Pokal-Sieger und Europa-Pokal-Sieger....";
    g.v0444 = await ALERT(1, g.Meldung$, 1, MKI$(19279));
    g.v1308 = g.v0444;
    g.v1658$ = STR$(g.v1628);
    g.Meldung$ = " |   Manager, " + g.ManagerName$[g.v138c] + "| |   Gratuliere zum    " + g.v1658$ + ".Platz in der DM....";
    g.v0444 = await ALERT(1, g.Meldung$, 1, MKI$(19279));
    g.v1308 = g.v0444;
    pc = 0x1901; continue;
  case 0x0E6A:
    if ((g.WeltDabei[g.LigaVon[g.v138c]][g.NrVon[g.v138c]] === 1) && ((g.LigaVon[g.v138c] === 1) && (g.v1628 === 1))) { pc = 0x0ED5; continue; }
    pc = 0x0FD9; continue;
  case 0x0ED5:
    g.Meldung$ = " |   G R A T U L I E R E , " + g.ManagerName$[g.v138c] + " | |   Zum Deutschen Meister und Welt-Pokal-Sieger...";
    g.v0444 = await ALERT(1, g.Meldung$, 1, MKI$(19279));
    g.v1308 = g.v0444;
    if (g.Trainer[g.v138c][1][1] < 9) { pc = 0x0F50; continue; }
    pc = 0x1901; continue;
  case 0x0F50:
    g.Trainer[g.v138c][1][1] = g.Trainer[g.v138c][1][1] + 1;
    g.Meldung$ = " |  G R A T U L I E R E , Trainer " + g.TrainerName$[g.v138c] + " | |   steigt um eine Spielstärke !!!!";
    g.v0444 = await ALERT(1, g.Meldung$, 1, MKI$(19279));
    g.v1308 = g.v0444;
    pc = 0x1901; continue;
  case 0x0FD9:
    if ((g.EuropaDabei[g.LigaVon[g.v138c]][g.NrVon[g.v138c]] === 1) && ((g.LigaVon[g.v138c] === 1) && (g.v1628 === 1))) { pc = 0x1044; continue; }
    pc = 0x1148; continue;
  case 0x1044:
    g.Meldung$ = " |   G R A T U L I E R E , " + g.ManagerName$[g.v138c] + " | |   Zum Deutschen Meister und Europa-Pokal-Sieger...";
    g.v0444 = await ALERT(1, g.Meldung$, 1, MKI$(19279));
    g.v1308 = g.v0444;
    if (g.Trainer[g.v138c][1][1] < 9) { pc = 0x10BF; continue; }
    pc = 0x1901; continue;
  case 0x10BF:
    g.Trainer[g.v138c][1][1] = g.Trainer[g.v138c][1][1] + 1;
    g.Meldung$ = " |   G R A T U L I E R E , Trainer " + g.TrainerName$[g.v138c] + " | |   steigt um eine Spielstärke !!!!";
    g.v0444 = await ALERT(1, g.Meldung$, 1, MKI$(19279));
    g.v1308 = g.v0444;
    pc = 0x1901; continue;
  case 0x1148:
    if ((g.DFBDabei[g.LigaVon[g.v138c]][g.NrVon[g.v138c]] === 1) && ((g.LigaVon[g.v138c] === 1) && (g.v1628 === 1))) { pc = 0x11B3; continue; }
    pc = 0x12B7; continue;
  case 0x11B3:
    g.Meldung$ = " |   G R A T U L I E R E , " + g.ManagerName$[g.v138c] + " | |   Zum Deutschen Meister und DFB-Pokal-Sieger...";
    g.v0444 = await ALERT(1, g.Meldung$, 1, MKI$(19279));
    g.v1308 = g.v0444;
    if (g.Trainer[g.v138c][1][1] < 9) { pc = 0x122E; continue; }
    pc = 0x1901; continue;
  case 0x122E:
    g.Trainer[g.v138c][1][1] = g.Trainer[g.v138c][1][1] + 1;
    g.Meldung$ = " |   G R A T U L I E R E , Trainer " + g.TrainerName$[g.v138c] + " | |   steigt um eine Spielstärke !!!!";
    g.v0444 = await ALERT(1, g.Meldung$, 1, MKI$(19279));
    g.v1308 = g.v0444;
    pc = 0x1901; continue;
  case 0x12B7:
    if (!((g.LigaVon[g.v138c] === 1) && (g.v1628 === 1))) { pc = 0x1349; continue; }
    g.Meldung$ = " |   G R A T U L I E R E , " + g.ManagerName$[g.v138c] + " | |   Zum Deutschen Meister...";
    g.v0444 = await ALERT(1, g.Meldung$, 1, MKI$(19279));
    g.v1308 = g.v0444;
    pc = 0x1901; continue;
  case 0x1349:
    if (g.DFBDabei[g.LigaVon[g.v138c]][g.NrVon[g.v138c]] === 1) { pc = 0x1376; continue; }
    pc = 0x146D; continue;
  case 0x1376:
    if (HI(g.DFBDabei[g.LigaVon[g.v138c]][g.NrVon[g.v138c]]) === 0) { pc = 0x137D; continue; }
    pc = 0x146D; continue;
  case 0x137D:
    g.Meldung$ = " |   G R A T U L I E R E , " + g.ManagerName$[g.v138c] + " | |   Zum Deutschen Pokal-Sieger...";
    g.v0444 = await ALERT(1, g.Meldung$, 1, MKI$(19279));
    g.v1308 = g.v0444;
    g.v1658$ = STR$(g.v1628);
    g.Meldung$ = "  Manager, " + g.ManagerName$[g.v138c] + "| |   Gratuliere zum " + g.v1658$ + ".Platz in der DM....";
    g.v0444 = await ALERT(1, g.Meldung$, 1, MKI$(19279));
    g.v1308 = g.v0444;
    pc = 0x1901; continue;
  case 0x146D:
    if (g.WeltDabei[g.LigaVon[g.v138c]][g.NrVon[g.v138c]] === 1) { pc = 0x149A; continue; }
    pc = 0x1591; continue;
  case 0x149A:
    if (HI(g.WeltDabei[g.LigaVon[g.v138c]][g.NrVon[g.v138c]]) === 0) { pc = 0x14A1; continue; }
    pc = 0x1591; continue;
  case 0x14A1:
    g.Meldung$ = " |   G R A T U L I E R E , " + g.ManagerName$[g.v138c] + " | |   Zum Welt-Pokal-Sieger........";
    g.v0444 = await ALERT(1, g.Meldung$, 1, MKI$(19279));
    g.v1308 = g.v0444;
    g.v1658$ = STR$(g.v1628);
    g.Meldung$ = " |   Manager, " + g.ManagerName$[g.v138c] + "| |  Gratuliere zum " + g.v1658$ + ".Platz in der DM....";
    g.v0444 = await ALERT(1, g.Meldung$, 1, MKI$(19279));
    g.v1308 = g.v0444;
    pc = 0x1901; continue;
  case 0x1591:
    if (g.EuropaDabei[g.LigaVon[g.v138c]][g.NrVon[g.v138c]] === 1) { pc = 0x15BE; continue; }
    pc = 0x16B5; continue;
  case 0x15BE:
    if (HI(g.EuropaDabei[g.LigaVon[g.v138c]][g.NrVon[g.v138c]]) === 0) { pc = 0x15C5; continue; }
    pc = 0x16B5; continue;
  case 0x15C5:
    g.Meldung$ = " |   G R A T U L I E R E , " + g.ManagerName$[g.v138c] + " | |   Zum Europa-Pokal-Sieger........";
    g.v0444 = await ALERT(1, g.Meldung$, 1, MKI$(19279));
    g.v1308 = g.v0444;
    g.v1658$ = STR$(g.v1628);
    g.Meldung$ = " |   Manager, " + g.ManagerName$[g.v138c] + "| |   Gratuliere zum " + g.v1658$ + ".Platz in der DM....";
    g.v0444 = await ALERT(1, g.Meldung$, 1, MKI$(19279));
    g.v1308 = g.v0444;
    pc = 0x1901; continue;
  case 0x16B5:
    if (g.v1628 < 8) { pc = 0x16C2; continue; }
    pc = 0x1752; continue;
  case 0x16C2:
    g.v1658$ = STR$(g.v1628);
    g.Meldung$ = " |   Manager, " + g.ManagerName$[g.v138c] + "| |   Gratuliere zum " + g.v1658$ + ".Platz";
    g.v0444 = await ALERT(1, g.Meldung$, 1, MKI$(19279));
    g.v1308 = g.v0444;
    pc = 0x1901; continue;
  case 0x1752:
    if (g.v1628 < 15) { pc = 0x175F; continue; }
    pc = 0x17DF; continue;
  case 0x175F:
    g.v1658$ = STR$(g.v1628);
    g.Meldung$ = g.ManagerName$[g.v138c] + "| |Na ja, immerhin " + g.v1658$ + ".Platz erreicht...";
    g.v0444 = await ALERT(1, g.Meldung$, 1, MKI$(19279));
    g.v1308 = g.v0444;
    pc = 0x184A; continue;
  case 0x17DF:
    if (g.LigaVon[g.v138c] !== 1) { pc = 0x184D; continue; }
    g.Meldung$ = " |   Leider abgestiegen...|  |  " + g.ManagerName$[g.v138c];
    g.v0444 = await ALERT(1, g.Meldung$, 1, MKI$(19279));
    g.v1308 = g.v0444;
  case 0x184A:
    pc = 0x1901; continue;
  case 0x184D:
    if (!((g.Spielerzahl > 1) && (g.LigaVon[g.v138c] === 2))) { pc = 0x18CE; continue; }
    g.Meldung$ = g.ManagerName$[g.v138c] + ",|  Glück gehabt, nicht abgestiegen.|  Durch den Lizenzverlust einer Mannschaft|  darfst Du in der 2.Liga bleiben.";
    g.v0444 = await ALERT(1, g.Meldung$, 1, MKI$(19279));
    g.v1308 = g.v0444;
    pc = 0x1901; continue;
  case 0x18CE:
    if (!((g.Spielerzahl === 1) && (g.LigaVon[g.v138c] === 2))) { pc = 0x1901; continue; }
    await P10_6260();
  case 0x1901:
    if (g.Variante !== 2) { pc = 0x190E; continue; }
    await P10_310E();
  case 0x190E:
    g.v138c = g.v138c + 1;
  case 0x191B:
    if (g.v138c <= L4) { pc = 0x002B; continue; }
    await P10_34D8();
    SETMOUSE(450, 80);
    await P10_7604();
    g.v1390 = 1;
    pc = 0x19EB; continue;
  case 0x1951:
    g.v1378 = 1;
    pc = 0x19C9; continue;
  case 0x1957:
    g.v1380 = 1;
    pc = 0x19AA; continue;
  case 0x195D:
    if (!(g.VereinName$[g.v1390][g.v1378] === g.TabName$[g.v1390][g.v1380])) { pc = 0x199D; continue; }
    g.A1b70[g.v1390][g.v1378] = g.v1380;
  case 0x199D:
    g.v1380 = g.v1380 + 1;
  case 0x19AA:
    if (g.v1380 <= 16) { pc = 0x195D; continue; }
    g.v1378 = g.v1378 + 1;
  case 0x19C9:
    if (g.v1378 <= 16) { pc = 0x1957; continue; }
    g.v1390 = g.v1390 + 1;
  case 0x19EB:
    if (g.v1390 <= 4) { pc = 0x1951; continue; }
    g.v1378 = 1;
    pc = 0x1A46; continue;
  case 0x1A09:
    if (!(g.VereinName$[2][g.v1378] === g.TabName$[2][1])) { pc = 0x1A39; continue; }
    g.v15c4 = g.v1378;
    g.v15c6 = HI(g.v1378);
  case 0x1A39:
    g.v1378 = g.v1378 + 1;
  case 0x1A46:
    if (g.v1378 <= 16) { pc = 0x1A09; continue; }
    g.v1378 = 1;
    pc = 0x1A9B; continue;
  case 0x1A5E:
    if (!(g.VereinName$[2][g.v1378] === g.TabName$[2][2])) { pc = 0x1A8E; continue; }
    g.v15c8 = g.v1378;
    g.v15ca = HI(g.v1378);
  case 0x1A8E:
    g.v1378 = g.v1378 + 1;
  case 0x1A9B:
    if (g.v1378 <= 16) { pc = 0x1A5E; continue; }
    g.v1378 = 1;
    pc = 0x1AF0; continue;
  case 0x1AB3:
    if (!(g.VereinName$[1][g.v1378] === g.TabName$[1][16])) { pc = 0x1AE3; continue; }
    g.v15cc = g.v1378;
    g.v15ce = HI(g.v1378);
  case 0x1AE3:
    g.v1378 = g.v1378 + 1;
  case 0x1AF0:
    if (g.v1378 <= 16) { pc = 0x1AB3; continue; }
    g.v1378 = 1;
    pc = 0x1B45; continue;
  case 0x1B08:
    if (!(g.VereinName$[1][g.v1378] === g.TabName$[1][15])) { pc = 0x1B38; continue; }
    g.v15d0 = g.v1378;
    g.v15d2 = HI(g.v1378);
  case 0x1B38:
    g.v1378 = g.v1378 + 1;
  case 0x1B45:
    if (g.v1378 <= 16) { pc = 0x1B08; continue; }
    g.v1378 = 1;
    pc = 0x1BA8; continue;
  case 0x1B5D:
    if (!(g.VereinName$[1][g.v1378] === g.TabName$[1][1])) { pc = 0x1B9B; continue; }
    g.A1b30[1][g.v1378] = g.A1b30[1][g.v1378] + 1;
  case 0x1B9B:
    g.v1378 = g.v1378 + 1;
  case 0x1BA8:
    if (g.v1378 <= 16) { pc = 0x1B5D; continue; }
    g.Meldung$ = g.VereinName$[1][g.v15cc];
    g.v1648$ = g.VereinName$[2][g.v15c4];
    g.VereinName$[2][g.v15c4] = g.Meldung$;
    g.VereinName$[1][g.v15cc] = g.v1648$;
    g.v1348 = g.Stadion[1][g.v15cc];
    g.v137c = g.Stadion[2][g.v15c4];
    g.Stadion[2][g.v15c4] = g.v1348;
    g.Stadion[1][g.v15cc] = g.v137c;
    g.v1348 = g.A1b70[1][g.v15cc];
    g.v137c = g.A1b70[2][g.v15c4];
    g.A1b70[2][g.v15c4] = g.v1348;
    g.A1b70[1][g.v15cc] = g.v137c;
    g.v1348 = g.A1b30[1][g.v15cc];
    g.v137c = g.A1b30[2][g.v15c4];
    g.A1b30[2][g.v15c4] = g.v1348;
    g.A1b30[1][g.v15cc] = g.v137c;
    g.v1348 = g.A1a90[1][g.v15cc];
    g.v137c = g.A1a90[2][g.v15c4];
    g.A1a90[2][g.v15c4] = g.v1348;
    g.A1a90[1][g.v15cc] = g.v137c;
    g.v1348 = g.A1aa0[1][g.v15cc];
    g.v137c = g.A1aa0[2][g.v15c4];
    g.A1aa0[2][g.v15c4] = g.v1348;
    g.A1aa0[1][g.v15cc] = g.v137c;
    g.v1348 = g.A1ab0[1][g.v15cc];
    g.v137c = g.A1ab0[2][g.v15c4];
    g.A1ab0[2][g.v15c4] = g.v1348;
    g.A1ab0[1][g.v15cc] = g.v137c;
    g.v1348 = g.A1b40[1][g.v15cc];
    g.v137c = g.A1b40[2][g.v15c4];
    g.A1b40[2][g.v15c4] = g.v1348;
    g.A1b40[1][g.v15cc] = g.v137c;
    g.v1348 = g.A1b50[1][g.v15cc];
    g.v137c = g.A1b50[2][g.v15c4];
    g.A1b50[2][g.v15c4] = g.v1348;
    g.A1b50[1][g.v15cc] = g.v137c;
    g.v1348 = g.A1b60[1][g.v15cc];
    g.v137c = g.A1b60[2][g.v15c4];
    g.A1b60[2][g.v15c4] = g.v1348;
    g.A1b60[1][g.v15cc] = g.v137c;
    g.Meldung$ = g.VereinName$[1][g.v15d0];
    g.v1648$ = g.VereinName$[2][g.v15c8];
    g.VereinName$[2][g.v15c8] = g.Meldung$;
    g.VereinName$[1][g.v15d0] = g.v1648$;
    g.v1348 = g.Stadion[1][g.v15d0];
    g.v137c = g.Stadion[2][g.v15c8];
    g.Stadion[2][g.v15c8] = g.v1348;
    g.Stadion[1][g.v15d0] = g.v137c;
    g.v1348 = g.A1b70[1][g.v15d0];
    g.v137c = g.A1b70[2][g.v15c8];
    g.A1b70[2][g.v15c8] = g.v1348;
    g.A1b70[1][g.v15d0] = g.v137c;
    g.v1348 = g.A1b30[1][g.v15d0];
    g.v137c = g.A1b30[2][g.v15c8];
    g.A1b30[2][g.v15c8] = g.v1348;
    g.A1b30[1][g.v15d0] = g.v137c;
    g.v1348 = g.A1a90[1][g.v15d0];
    g.v137c = g.A1a90[2][g.v15c8];
    g.A1a90[2][g.v15c8] = g.v1348;
    g.A1a90[1][g.v15d0] = g.v137c;
    g.v1348 = g.A1aa0[1][g.v15d0];
    g.v137c = g.A1aa0[2][g.v15c8];
    g.A1aa0[2][g.v15c8] = g.v1348;
    g.A1aa0[1][g.v15d0] = g.v137c;
    g.v1348 = g.A1ab0[1][g.v15d0];
    g.v137c = g.A1ab0[2][g.v15c8];
    g.A1ab0[2][g.v15c8] = g.v1348;
    g.A1ab0[1][g.v15d0] = g.v137c;
    g.v1348 = g.A1b40[1][g.v15d0];
    g.v137c = g.A1b40[2][g.v15c8];
    g.A1b40[2][g.v15c8] = g.v1348;
    g.A1b40[1][g.v15d0] = g.v137c;
    g.v1348 = g.A1b50[1][g.v15d0];
    g.v137c = g.A1b50[2][g.v15c8];
    g.A1b50[2][g.v15c8] = g.v1348;
    g.A1b50[1][g.v15d0] = g.v137c;
    g.v1348 = g.A1b60[1][g.v15d0];
    g.v137c = g.A1b60[2][g.v15c8];
    g.A1b60[2][g.v15c8] = g.v1348;
    g.A1b60[1][g.v15d0] = g.v137c;
    g.v1348 = 0;
    g.v137c = 0;
    g.Meldung$ = "";
    g.v1648$ = "";
    L4 = g.Spielerzahl;
    g.v138c = 1;
    pc = 0x2347; continue;
  case 0x2277:
    g.v1360 = 1;
    pc = 0x230A; continue;
  case 0x227E:
    g.v1378 = 1;
    pc = 0x22EB; continue;
  case 0x2284:
    if (!(g.VereinName$[g.v1360][g.v1378] === g.SpielerVerein$[g.v138c])) { pc = 0x22DE; continue; }
    g.LigaVon[g.v138c] = g.v1360;
    g.NrVon[g.v138c] = g.v1378;
  case 0x22DE:
    g.v1378 = g.v1378 + 1;
  case 0x22EB:
    if (g.v1378 <= 16) { pc = 0x2284; continue; }
    g.v1360 = g.v1360 + 1;
  case 0x230A:
    if (g.v1360 <= 2) { pc = 0x227E; continue; }
    g.Saison[g.v138c] = g.Saison[g.v138c] + 1;
    g.v138c = g.v138c + 1;
  case 0x2347:
    if (g.v138c <= L4) { pc = 0x2277; continue; }
    L4 = g.Spielerzahl;
    g.v1378 = 1;
    pc = 0x24E2; continue;
  case 0x2375:
    g.AktSpieler = g.v1378;
    await SCORE_BERECHNEN();
    g.v138c = 1;
    pc = 0x23CC; continue;
  case 0x2389:
    g.A1b80[g.v138c] = TRUNC(VAL(g.A1c20$[g.v1378][g.v138c]));
    g.v138c = g.v138c + 1;
  case 0x23CC:
    if (g.v138c <= 6) { pc = 0x2389; continue; }
    await P14_0000(7040, 1, 0, 0, g.v138c, 0);
    if (g.Score < 10000) { pc = 0x2413; continue; }
    g.Score = 9999;
  case 0x2413:
    g.A1b80[5 + 1] = g.Score;
    await P14_0000(7040, 1, 0, 0, g.v138c, 0);
    g.v138c = 1;
    pc = 0x24C0; continue;
  case 0x244D:
    g.v16b0$ = STR$(g.A1b80[g.v138c]);
    g.A1c20$[g.v1378][g.v138c] = SPACE$(TRUNC(4 - LEN(g.v16b0$))) + g.v16b0$;
    g.v138c = g.v138c + 1;
  case 0x24C0:
    if (g.v138c <= 6) { pc = 0x244D; continue; }
    g.v1378 = g.v1378 + 1;
  case 0x24E2:
    if (g.v1378 <= L4) { pc = 0x2375; continue; }
    g.v138c = 0;
  case 0x2505:
    g.Zufall = TRUNC(RANDOM(16, 664871)) + 1;
    if (!(((g.NrVon[2] ^ g.Zufall) !== 0) && ((g.NrVon[1] ^ g.Zufall) !== 0))) { pc = 0x2505; continue; }
    g.Meldung$ = g.VereinName$[g.LigaVon[1]][g.NrVon[1]];
    g.v1648$ = g.VereinName$[g.LigaVon[1]][g.Zufall];
    g.VereinName$[g.LigaVon[1]][g.Zufall] = g.Meldung$;
    g.VereinName$[g.LigaVon[1]][g.NrVon[1]] = g.v1648$;
    g.v1348 = g.A1b30[g.LigaVon[1]][g.NrVon[1]];
    g.v137c = g.A1b30[g.LigaVon[1]][g.Zufall];
    g.A1b30[g.LigaVon[1]][g.Zufall] = g.v1348;
    g.A1b30[g.LigaVon[1]][g.NrVon[1]] = g.v137c;
    g.v1348 = g.A1a90[g.LigaVon[1]][g.NrVon[1]];
    g.v137c = g.A1a90[g.LigaVon[1]][g.Zufall];
    g.A1a90[g.LigaVon[1]][g.Zufall] = g.v1348;
    g.A1a90[g.LigaVon[1]][g.NrVon[1]] = g.v137c;
    g.v1348 = g.A1aa0[g.LigaVon[1]][g.NrVon[1]];
    g.v137c = g.A1aa0[g.LigaVon[1]][g.Zufall];
    g.A1aa0[g.LigaVon[1]][g.Zufall] = g.v1348;
    g.A1aa0[g.LigaVon[1]][g.NrVon[1]] = g.v137c;
    g.v1348 = g.A1ab0[g.LigaVon[1]][g.NrVon[1]];
    g.v137c = g.A1ab0[g.LigaVon[1]][g.Zufall];
    g.A1ab0[g.LigaVon[1]][g.Zufall] = g.v1348;
    g.A1ab0[g.LigaVon[1]][g.NrVon[1]] = g.v137c;
    g.v1348 = g.A1b40[g.LigaVon[1]][g.NrVon[1]];
    g.v137c = g.A1b40[g.LigaVon[1]][g.Zufall];
    g.A1b40[g.LigaVon[1]][g.Zufall] = g.v1348;
    g.A1b40[g.LigaVon[1]][g.NrVon[1]] = g.v137c;
    g.v1348 = g.A1b50[g.LigaVon[1]][g.NrVon[1]];
    g.v137c = g.A1b50[g.LigaVon[1]][g.Zufall];
    g.A1b50[g.LigaVon[1]][g.Zufall] = g.v1348;
    g.A1b50[g.LigaVon[1]][g.NrVon[1]] = g.v137c;
    g.v1348 = g.A1b60[g.LigaVon[1]][g.NrVon[1]];
    g.v137c = g.A1b60[g.LigaVon[1]][g.Zufall];
    g.A1b60[g.LigaVon[1]][g.Zufall] = g.v1348;
    g.A1b60[g.LigaVon[1]][g.NrVon[1]] = g.v137c;
    g.v1348 = g.Stadion[g.LigaVon[1]][g.NrVon[1]];
    g.v137c = g.Stadion[g.LigaVon[1]][g.Zufall];
    g.Stadion[g.LigaVon[1]][g.Zufall] = g.v1348;
    g.Stadion[g.LigaVon[1]][g.NrVon[1]] = g.v137c;
    g.v1348 = g.A1b70[g.LigaVon[1]][g.NrVon[1]];
    g.v137c = g.A1b70[g.LigaVon[1]][g.Zufall];
    g.A1b70[g.LigaVon[1]][g.Zufall] = g.v1348;
    g.A1b70[g.LigaVon[1]][g.NrVon[1]] = g.v137c;
    g.v1348 = g.NrVon[1];
    g.v137c = g.Zufall;
    g.Zufall = g.v1348;
    g.NrVon[0 + 1] = g.v137c;
    g.v15c4 = 0;
    g.v15c6 = 0;
    g.v15c8 = 0;
    g.v15ca = 0;
    g.v15cc = 0;
    g.v15ce = 0;
    g.v15d0 = 0;
    g.v15d2 = 0;
    g.v1628 = 0;
    g.v14b0 = 0;
    g.Zufall = 0;
    g.v1510 = 0;
    g.v151c = 0;
    g.v1524 = 0;
    g.v1528 = 0;
    g.v152c = 0;
    g.v1530 = 0;
    g.Spieltag = 0;
    g.v1360 = 0;
    g.v138c = 0;
    g.v1378 = 0;
    ARRAYFILL(g.ZuschauerTag, 0);
    ARRAYFILL(g.ZuschauerSaison, 0);
    ARRAYFILL(g.Punkte, 0);
    ARRAYFILL(g.ToreSaison, 0);
    ARRAYFILL(g.GegentoreSaison, 0);
    ARRAYFILL(g.GegentoreTag, 0);
    ARRAYFILL(g.ToreTag, 0);
    ARRAYFILL(g.A19b0, 0);
    ARRAYFILL(g.A19c0, 0);
    ARRAYFILL(g.A1af0, 0);
    ARRAYFILL(g.A1a70, 0);
    ARRAYFILL(g.A19a0, 1);
    await STARTSTAERKEN();
    await MANNSCHAFTSSTAERKE();
    ARRAYFILL(g.DFBDabei, 1);
    ARRAYFILL(g.Eintritt, 30);
    ARRAYFILL(g.EuropaDabei, 0);
    ARRAYFILL(g.WeltDabei, 0);
    ARRAYFILL(g.A1ac0, 0);
    ARRAYFILL(g.A1ad0, 0);
    ARRAYFILL(g.A1ae0, 0);
    ARRAYFILL(g.A17c0, 0);
    ARRAYFILL(g.A1b00, 0);
    ARRAYFILL(g.A1b10, 0);
    ARRAYFILL(g.EinnahmenSumme, 0);
    ARRAYFILL(g.AusgabenSumme, 0);
    L4 = g.Spielerzahl;
    g.v13a0 = 1;
    pc = 0x2F96; continue;
  case 0x2C07:
    L8 = g.A1830[g.v13a0];
    g.v138c = 1;
    pc = 0x2C9B; continue;
  case 0x2C25:
    g.Torhueter[g.v13a0][g.v138c][4] = 0;
    g.Torhueter[g.v13a0][g.v138c][5] = 0;
    g.Torhueter[g.v13a0][g.v138c][6] = 0;
    g.Torhueter[g.v13a0][g.v138c][7] = 0;
    g.Torhueter[g.v13a0][g.v138c][9] = 0;
    g.v138c = g.v138c + 1;
  case 0x2C9B:
    if (g.v138c <= L8) { pc = 0x2C25; continue; }
    L8 = g.A1840[g.v13a0];
    g.v138c = 1;
    pc = 0x2D8C; continue;
  case 0x2CD5:
    g.Verteidiger[g.v13a0][g.v138c][4] = 0;
    g.Verteidiger[g.v13a0][g.v138c][5] = 0;
    g.Verteidiger[g.v13a0][g.v138c][6] = 0;
    g.Verteidiger[g.v13a0][g.v138c][7] = 0;
    g.Verteidiger[g.v13a0][g.v138c][9] = 0;
    g.Verteidiger[g.v13a0][g.v138c][11] = 0;
    g.Verteidiger[g.v13a0][g.v138c][12] = 100;
    g.Verteidiger[g.v13a0][g.v138c][13] = 100;
    g.v138c = g.v138c + 1;
  case 0x2D8C:
    if (g.v138c <= L8) { pc = 0x2CD5; continue; }
    L8 = g.A1870[g.v13a0];
    g.v138c = 1;
    pc = 0x2E7D; continue;
  case 0x2DC6:
    g.Mittelfeld[g.v13a0][g.v138c][4] = 0;
    g.Mittelfeld[g.v13a0][g.v138c][5] = 0;
    g.Mittelfeld[g.v13a0][g.v138c][6] = 0;
    g.Mittelfeld[g.v13a0][g.v138c][7] = 0;
    g.Mittelfeld[g.v13a0][g.v138c][9] = 0;
    g.Mittelfeld[g.v13a0][g.v138c][11] = 0;
    g.Mittelfeld[g.v13a0][g.v138c][12] = 100;
    g.Mittelfeld[g.v13a0][g.v138c][13] = 100;
    g.v138c = g.v138c + 1;
  case 0x2E7D:
    if (g.v138c <= L8) { pc = 0x2DC6; continue; }
    L8 = g.A1880[g.v13a0];
    g.v138c = 1;
    pc = 0x2F6E; continue;
  case 0x2EB7:
    g.Stuermer[g.v13a0][g.v138c][4] = 0;
    g.Stuermer[g.v13a0][g.v138c][5] = 0;
    g.Stuermer[g.v13a0][g.v138c][6] = 0;
    g.Stuermer[g.v13a0][g.v138c][7] = 0;
    g.Stuermer[g.v13a0][g.v138c][9] = 0;
    g.Stuermer[g.v13a0][g.v138c][11] = 0;
    g.Stuermer[g.v13a0][g.v138c][12] = 100;
    g.Stuermer[g.v13a0][g.v138c][13] = 100;
    g.v138c = g.v138c + 1;
  case 0x2F6E:
    if (g.v138c <= L8) { pc = 0x2EB7; continue; }
    g.v13a0 = g.v13a0 + 1;
  case 0x2F96:
    if (g.v13a0 <= L4) { pc = 0x2C07; continue; }
    ERASE("A1e40$");
    ERASE("A1b20");
    g.A1e40$ = DIM([2, 3], "", "A1e40$");
    g.A1b20 = DIM([2], 0, "A1b20");
    ERASE("A1e90$");
    g.A1e90$ = DIM([3, 30], "", "A1e90$");
    L4 = g.Spielerzahl;
    g.v138c = 1;
    pc = 0x305A; continue;
  case 0x300B:
    g.A1e40$[g.v138c][1] = "noch ohne      ";
    g.A1e40$[g.v138c][2] = "noch ohne      ";
    g.A1e40$[g.v138c][3] = "noch ohne      ";
    g.v138c = g.v138c + 1;
  case 0x305A:
    if (g.v138c <= L4) { pc = 0x300B; continue; }
    await P10_3BA0();
    await P10_3E50();
    await P10_5FDC();
    await P10_7604();
    DEFFILL(8);
    await P10_763E();
    await SCHRIFT(0, 700, 0, 64, 0, 1);
    COLOR(g.FarbeDunkelrot);
    TEXT(350, 180, "Auf geht's");
    TEXT(350, 250, "in die nächste Saison");
    COLOR(g.FarbeBlau);
    TEXT(350, 350, "S U P E R");
    g.AktSpieler = 1;
    g.v138c = 0;
    g.v13a0 = 0;
    return;
  default: throw new Error("Sprungziel " + pc);
  }
}
async function P10_310E() {
  let L2 = 0, L4 = 0, L6 = 0, L8 = 0;
  let pc = 0;
  for (;;) switch (pc) {
  case 0:
    L4 = 1;
    pc = 0x3148; continue;
  case 0x311B:
    if (g.Torhueter[g.v138c][L4][1] < 9) { pc = 0x313C; continue; }
    L8 = L8 + 1;
    if ((L8 + 1) !== 0) { pc = 0x313C; continue; }
    L6 = L6 + 1;
  case 0x313C:
    L4 = L4 + 1;
  case 0x3148:
    if (L4 <= 2) { pc = 0x311B; continue; }
    L4 = 1;
    pc = 0x318C; continue;
  case 0x315F:
    if (g.Verteidiger[g.v138c][L4][1] < 9) { pc = 0x3180; continue; }
    L8 = L8 + 1;
    if ((L8 + 1) !== 0) { pc = 0x3180; continue; }
    L6 = L6 + 1;
  case 0x3180:
    L4 = L4 + 1;
  case 0x318C:
    if (L4 <= 6) { pc = 0x315F; continue; }
    L4 = 1;
    pc = 0x31D0; continue;
  case 0x31A3:
    if (g.Mittelfeld[g.v138c][L4][1] < 9) { pc = 0x31C4; continue; }
    L8 = L8 + 1;
    if ((L8 + 1) !== 0) { pc = 0x31C4; continue; }
    L6 = L6 + 1;
  case 0x31C4:
    L4 = L4 + 1;
  case 0x31D0:
    if (L4 <= 6) { pc = 0x31A3; continue; }
    L4 = 1;
    pc = 0x3214; continue;
  case 0x31E7:
    if (g.Stuermer[g.v138c][L4][1] < 9) { pc = 0x3208; continue; }
    L8 = L8 + 1;
    if ((L8 + 1) !== 0) { pc = 0x3208; continue; }
    L6 = L6 + 1;
  case 0x3208:
    L4 = L4 + 1;
  case 0x3214:
    if (L4 <= 6) { pc = 0x31E7; continue; }
    if (L8 >= 20) { pc = 0x3236; continue; }
    pc = 0x34C8; continue;
  case 0x3236:
    if ((g.Spielstufe === 1) && (await rekordGenug(g.v138c))) { pc = 0x3276; continue; }
    pc = 0x34C8; continue;
  case 0x3276:
    g.AktSpieler = g.v138c;
    await SCORE_BERECHNEN();
    if (((VAL(g.A1e70$[1]) < g.Score) && (VAL(g.A1e60$[1]) === g.Saison[g.v138c])) || (VAL(g.A1e60$[1]) > g.Saison[g.v138c])) { pc = 0x3305; continue; }
    pc = 0x33A2; continue;
  case 0x3305:
    g.v15e2 = (await LOADBMP(g.Pfad$ + "\\sieg2.bmp"));
    PUT(0, 0, g.v15e2);
    FREEBMP(g.v15e2);
    DEFFILL(8);
    await SCHRIFT(0, 700, 0, 48, 0, 1);
    PBOX(850, 550, 1370, 625);
    PRINT_AT(35, 12);
    PRINT("Manager, ", 0);
    PRINT(TRIM$(g.ManagerName$[g.v138c]), 1);
    await P10_7452();
    await P10_766E();
    pc = 0x3402; continue;
  case 0x33A2:
    g.Meldung$ = "  G R A T U L I E R E , " + g.ManagerName$[g.v138c] + " |   Ziel ist geschafft   | |    Du gehörst zu den Rekord - Managern.";
    g.v0444 = (await ALERT(1, g.Meldung$, 1, "Stark"));
    g.v1308 = g.v0444;
  case 0x3402:
    g.A1e50$[10] = g.ManagerName$[g.v138c];
    g.A1e80$[g.v138c] = STR$(g.Saison[g.v138c]);
    g.A1e60$[10] = SPACE$(TRUNC(2 - LEN(g.A1e80$[g.v138c]))) + g.A1e80$[g.v138c];
    g.A1e70$[10] = STR$(g.Score);
    await P10_57BE();
    await M_RekordMeister2();
    g.v1348 = 0;
  case 0x34C8:
    L4 = 0;
    L2 = 0;
    L8 = 0;
    L6 = 0;
    return;
  default: throw new Error("Sprungziel " + pc);
  }
}
async function P10_34D8() {
  let pc = 0;
  for (;;) switch (pc) {
  case 0:
    await P10_7604();
    await P10_763E();
    DEFFILL(0);
    PBOX(245, 270, 1215, 460);
    DEFFILL(8);
    PBOX(240, 275, 1210, 465);
    await SCHRIFT(0, 700, 0, 36, 0, 1);
    COLOR(g.FarbeBlau);
    TEXT(270, 90, "Aufgestiegen sind");
    TEXT(850, 90, "Abgestiegen sind");
    await SCHRIFT(0, 700, 0, 32, 0, 1);
    COLOR(g.FarbeDunkelrot);
    TEXT(220, 150, "1.Platz: " + TRIM$(g.TabName$[2][1]));
    TEXT(220, 190, "2.Platz: " + TRIM$(g.TabName$[2][2]));
    COLOR(0);
    TEXT(740, 150, "15.Platz: " + TRIM$(g.TabName$[1][15]));
    TEXT(740, 190, "16.Platz: " + TRIM$(g.TabName$[1][16]));
    COLOR(g.FarbeDunkelrot);
    TEXT(270, 290, "Deutscher Meister      : " + TRIM$(g.TabName$[1][1]));
    TEXT(270, 330, "Deutscher Pokal-Sieger : " + TRIM$(g.v1698$));
    TEXT(270, 370, "Europa-Pokal-Sieger    : " + TRIM$(g.v169c$));
    TEXT(270, 410, "Welt-Pokal-Sieger      : " + TRIM$(g.v16a0$));
    await P10_766E();
    await SCHRIFT(0, 700, 0, 64, 0, 1);
    if ((g.TabName$[1][1] === g.v16a0$) && ((g.TabName$[1][1] === g.v1698$) && (g.TabName$[1][1] === g.v169c$))) { pc = 0x3757; continue; }
    pc = 0x3861; continue;
  case 0x3757:
    await P10_7604();
    await P10_763E();
    COLOR(g.FarbeDunkelrot);
    TEXT(350, 100, TRIM$(g.v1698$));
    COLOR(g.FarbeBlau);
    TEXT(350, 180, "Gratuliere zum");
    TEXT(350, 260, "T r i p l e  u n d");
    TEXT(350, 340, "W e l t - P o k a l");
    g.v1378 = 1;
    pc = 0x3844; continue;
  case 0x37D0:
    if (!(g.VereinName$[1][g.v1378] === g.v1698$)) { pc = 0x3837; continue; }
    g.A1b60[1][g.v1378] = g.A1b60[1][g.v1378] + 1;
    g.A1b50[1][g.v1378] = g.A1b50[1][g.v1378] + 1;
    g.A1b40[1][g.v1378] = g.A1b40[1][g.v1378] + 1;
  case 0x3837:
    g.v1378 = g.v1378 + 1;
  case 0x3844:
    if (g.v1378 <= 16) { pc = 0x37D0; continue; }
    await P10_766E();
    pc = 0x3A42; continue;
  case 0x3861:
    if ((g.TabName$[1][1] === g.v169c$) && (g.TabName$[1][1] === g.v1698$)) { pc = 0x38A0; continue; }
    pc = 0x3970; continue;
  case 0x38A0:
    await P10_7604();
    await P10_763E();
    COLOR(g.FarbeDunkelrot);
    TEXT(350, 120, g.v1698$);
    COLOR(g.FarbeBlau);
    TEXT(350, 220, "Gratuliere");
    TEXT(350, 300, "zum T r i p l e");
    g.v1378 = 1;
    pc = 0x3956; continue;
  case 0x38FC:
    if (!(g.VereinName$[1][g.v1378] === g.v1698$)) { pc = 0x3949; continue; }
    g.A1b50[1][g.v1378] = g.A1b50[1][g.v1378] + 1;
    g.A1b40[1][g.v1378] = g.A1b40[1][g.v1378] + 1;
  case 0x3949:
    g.v1378 = g.v1378 + 1;
  case 0x3956:
    if (g.v1378 <= 16) { pc = 0x38FC; continue; }
    await P10_766E();
    pc = 0x3A42; continue;
  case 0x3970:
    if (g.TabName$[1][1] === g.v1698$) { pc = 0x398F; continue; }
    pc = 0x3A42; continue;
  case 0x398F:
    await P10_7604();
    await P10_763E();
    COLOR(g.FarbeDunkelrot);
    TEXT(350, 120, g.v1698$);
    COLOR(g.FarbeBlau);
    TEXT(350, 220, "Gratuliere");
    TEXT(350, 300, "z u m  D o u b l e");
    g.v1378 = 1;
    pc = 0x3A2B; continue;
  case 0x39EB:
    if (!(g.VereinName$[1][g.v1378] === g.v1698$)) { pc = 0x3A1E; continue; }
    g.A1b40[1][g.v1378] = g.A1b40[1][g.v1378] + 1;
  case 0x3A1E:
    g.v1378 = g.v1378 + 1;
  case 0x3A2B:
    if (g.v1378 <= 16) { pc = 0x39EB; continue; }
    await P10_766E();
  case 0x3A42:
    g.Meldung$ = "";
    g.v1348 = 0;
    return;
  default: throw new Error("Sprungziel " + pc);
  }
}
async function LIZENZ_PRUEFUNG() {
  let pc = 0;
  for (;;) switch (pc) {
  case 0:
    await SCORE_BERECHNEN();
    g.v1438 = (idiv(g.Score, 20)) * 1000000;
    if (g.Kapital[g.AktSpieler] >= 0) { pc = 0x3AEC; continue; }
    g.v138c = g.Kapital[g.AktSpieler] + 1000000000;
    g.v143c = 1000000000 - g.v138c;
    g.v143c = g.v143c + g.Schulden[g.AktSpieler];
    pc = 0x3B06; continue;
  case 0x3AEC:
    g.v143c = g.Schulden[g.AktSpieler];
  case 0x3B06:
    if (g.v143c <= g.v1438) { pc = 0x3B98; continue; }
    g.v143c = g.v143c - g.v1438;
    g.v164c$ = STR$(g.v143c);
    await P8_4AE4(g.v143c);
    g.Meldung$ = MKL$(544036128) + g.v164c$ + " Euro sind die| Schulden zu hoch. Der DFB gibt| Dir noch keine Lizenz. Also| erst die Schulden abbauen.";
    g.Wahl = await ALERT(3, g.Meldung$, 1, MKI$(19279));
    pc = 0x3B9E; continue;
  case 0x3B98:
    g.Wahl = 2;
  case 0x3B9E:
    return;
  default: throw new Error("Sprungziel " + pc);
  }
}
async function P10_3BA0() {
  let L2 = 0, L4 = 0;
  let pc = 0;
  for (;;) switch (pc) {
  case 0:
    L2 = 8;
    g.v1616 = 5;
    pc = 0x3BED; continue;
  case 0x3BAB:
    g.v138c = 1;
    pc = 0x3BD4; continue;
  case 0x3BB1:
    g.EuropaDabei[g.v1616][g.v138c] = 1;
    g.v138c = g.v138c + 1;
  case 0x3BD4:
    if (g.v138c <= 16) { pc = 0x3BB1; continue; }
    if (false) { pc = 0x3BF5; continue; }
    g.v1616 = g.v1616 + 1;
  case 0x3BED:
    if (g.v1616 <= L2) { pc = 0x3BAB; continue; }
  case 0x3BF5:
    g.v138c = 12;
    pc = 0x3C1A; continue;
  case 0x3BFC:
    g.EuropaDabei[8][g.v138c] = 0;
    g.v138c = g.v138c + 1;
  case 0x3C1A:
    if (g.v138c <= 16) { pc = 0x3BFC; continue; }
    g.v1518 = 5;
    L2 = 2;
    g.v1616 = 1;
    pc = 0x3CCA; continue;
  case 0x3C3F:
    g.v138c = 1;
    pc = 0x3CB1; continue;
  case 0x3C45:
    if (!((g.VereinName$[g.v1616][g.v138c] === g.v169c$) || (g.VereinName$[g.v1616][g.v138c] === g.v1698$))) { pc = 0x3CA4; continue; }
    g.EuropaDabei[g.v1616][g.v138c] = 1;
    g.v1518 = g.v1518 - 1;
  case 0x3CA4:
    g.v138c = g.v138c + 1;
  case 0x3CB1:
    if (g.v138c <= 16) { pc = 0x3C45; continue; }
    if (false) { pc = 0x3CD5; continue; }
    g.v1616 = g.v1616 + 1;
  case 0x3CCA:
    if (g.v1616 > L2) { pc = 0x3CD5; continue; }
    pc = 0x3C3F; continue;
  case 0x3CD5:
    g.v13a0 = 0;
  case 0x3CDE:
    g.v13a0 = g.v13a0 + 1;
    g.v138c = 1;
    pc = 0x3D4D; continue;
  case 0x3CEE:
    if (!(g.VereinName$[1][g.v138c] === g.TabName$[1][g.v13a0])) { pc = 0x3D40; continue; }
    if (g.EuropaDabei[1][g.v138c] !== 0) { pc = 0x3D40; continue; }
    g.EuropaDabei[1][g.v138c] = 1;
    g.v1518 = g.v1518 - 1;
  case 0x3D40:
    g.v138c = g.v138c + 1;
  case 0x3D4D:
    if (g.v138c <= 16) { pc = 0x3CEE; continue; }
    if (g.v1518 === 0) { pc = 0x3D6D; continue; }
    pc = 0x3CDE; continue;
  case 0x3D6D:
    L4 = g.Spielerzahl;
    g.v138c = 1;
    pc = 0x3E08; continue;
  case 0x3D80:
    if (g.EuropaDabei[g.LigaVon[g.v138c]][g.NrVon[g.v138c]] !== 1) { pc = 0x3DC5; continue; }
    g.A19d0[g.v138c] = 1;
  case 0x3DC5:
    g.A1e10$[g.v138c] = MKL$(1701734511);
    g.A1e20$[g.v138c] = MKL$(1701734511);
    g.v138c = g.v138c + 1;
  case 0x3E08:
    if (g.v138c <= L4) { pc = 0x3D80; continue; }
    g.v138c = 0;
    g.v1518 = 0;
    g.v1338 = 0;
    g.v133a = 0;
    g.v133c = 0;
    g.v133e = 0;
    g.v151c = 0;
    return;
  default: throw new Error("Sprungziel " + pc);
  }
}
async function P10_3E50() {
  let L2 = 0, L4 = 0;
  let pc = 0;
  for (;;) switch (pc) {
  case 0:
    g.v138c = 1;
    pc = 0x3E78; continue;
  case 0x3E59:
    g.WeltDabei[9][g.v138c] = 1;
    g.v138c = g.v138c + 1;
  case 0x3E78:
    if (g.v138c <= 16) { pc = 0x3E59; continue; }
    g.v138c = 1;
    pc = 0x3EAF; continue;
  case 0x3E90:
    g.WeltDabei[10][g.v138c] = 1;
    g.v138c = g.v138c + 1;
  case 0x3EAF:
    if (g.v138c <= 14) { pc = 0x3E90; continue; }
    g.v13a0 = TRUNC(RANDOM(2, 671459)) + 1;
    L2 = 8;
    g.v1616 = 5;
    pc = 0x3F37; continue;
  case 0x3EF2:
    g.v138c = g.v13a0;
    pc = 0x3F1E; continue;
  case 0x3EFB:
    g.WeltDabei[g.v1616][g.v138c] = 1;
    g.v138c = g.v138c + 2;
  case 0x3F1E:
    if (g.v138c <= 16) { pc = 0x3EFB; continue; }
    if (false) { pc = 0x3F3F; continue; }
    g.v1616 = g.v1616 + 1;
  case 0x3F37:
    if (g.v1616 <= L2) { pc = 0x3EF2; continue; }
  case 0x3F3F:
    g.v1520 = 2;
    g.v1390 = 1;
    pc = 0x3FB9; continue;
  case 0x3F4F:
    g.v138c = 1;
    pc = 0x3F9A; continue;
  case 0x3F55:
    if (!(g.VereinName$[g.v1390][g.v138c] === g.v1698$)) { pc = 0x3F8D; continue; }
    g.WeltDabei[g.v1390][g.v138c] = 1;
    g.v1520 = g.v1520 - 1;
  case 0x3F8D:
    g.v138c = g.v138c + 1;
  case 0x3F9A:
    if (g.v138c <= 16) { pc = 0x3F55; continue; }
    g.v1390 = g.v1390 + 1;
  case 0x3FB9:
    if (g.v1390 <= 2) { pc = 0x3F4F; continue; }
    g.v1390 = 0;
  case 0x3FD3:
    g.v1390 = g.v1390 + 1;
    g.v138c = 1;
    pc = 0x4042; continue;
  case 0x3FE3:
    if (!(g.VereinName$[1][g.v138c] === g.TabName$[1][g.v1390])) { pc = 0x4035; continue; }
    if (g.WeltDabei[1][g.v138c] !== 0) { pc = 0x4035; continue; }
    g.WeltDabei[1][g.v138c] = 1;
    g.v1520 = g.v1520 - 1;
  case 0x4035:
    g.v138c = g.v138c + 1;
  case 0x4042:
    if (g.v138c <= 16) { pc = 0x3FE3; continue; }
    if (g.v1520 === 0) { pc = 0x4062; continue; }
    pc = 0x3FD3; continue;
  case 0x4062:
    L4 = g.Spielerzahl;
    g.v138c = 1;
    pc = 0x40C6; continue;
  case 0x4074:
    if (g.WeltDabei[g.LigaVon[g.v138c]][g.NrVon[g.v138c]] !== 1) { pc = 0x40B9; continue; }
    g.A19e0[g.v138c] = 1;
  case 0x40B9:
    g.v138c = g.v138c + 1;
  case 0x40C6:
    if (g.v138c <= L4) { pc = 0x4074; continue; }
    g.v1616 = 0;
    g.v138c = 0;
    g.v1520 = 0;
    g.v1524 = 0;
    g.v1698$ = "mmmmmmmmmmmmmmmmmmmm";
    g.v169c$ = "mmmmmmmmmmmmmmmmmmmm";
    g.v16a0$ = "mmmmmmmmmmmmmmmmmmmm";
    return;
  default: throw new Error("Sprungziel " + pc);
  }
}
async function P10_4118() {
  let pc = 0;
  for (;;) switch (pc) {
  case 0:
    await P10_7604();
    await SCHRIFT(0, 700, 0, 70, 0, 1);
    DEFFILL(0);
    PBOX(130, 5, 1300, 705);
    if (g.v1370 !== 1) { pc = 0x4167; continue; }
    COLOR(g.FarbeDunkelrot);
    DEFFILL(4);
    pc = 0x416E; continue;
  case 0x4167:
    DEFFILL(8);
  case 0x416E:
    PBOX(125, 10, 1295, 710);
    COLOR(g.FarbeDunkelrot);
    if (g.v1370 !== 0) { pc = 0x41B2; continue; }
    TEXT(350, 30, TRIM$(g.SpielerVerein$[g.AktSpieler]));
  case 0x41B2:
    return;
  default: throw new Error("Sprungziel " + pc);
  }
}
async function P10_41B4() {
  let pc = 0;
  for (;;) switch (pc) {
  case 0:
    if (g.v141c < 3) { pc = 0x41C9; continue; }
    pc = 0x44BB; continue;
  case 0x41C9:
    if (g.Torhueter[g.AktSpieler][g.v141c][2] !== 1) { pc = 0x4239; continue; }
    g.AnzahlAufgestellt[g.AktSpieler] = g.AnzahlAufgestellt[g.AktSpieler] - 1;
    g.Torhueter[g.AktSpieler][g.v141c][2] = 0;
    g.AbwehrSumme[g.AktSpieler] = g.AbwehrSumme[g.AktSpieler] - g.Torhueter[g.AktSpieler][g.v141c][1];
  case 0x4239:
    g.v13b8 = TRUNC(INT((idiv(g.v1424, 100)) * 6.54));
    g.v1424 = g.v1424 - g.v13b8;
    g.Kapital[g.AktSpieler] = g.Kapital[g.AktSpieler] + g.v1424;
    g.EinnahmenSumme[g.AktSpieler] = g.EinnahmenSumme[g.AktSpieler] + g.v1424;
    if (g.v1370 !== 0) { pc = 0x42C7; continue; }
    await P10_50AA();
  case 0x42C7:
    if ((g.A1830[g.AktSpieler] === 2) && (g.v141c === 1)) { pc = 0x42FE; continue; }
    pc = 0x43BC; continue;
  case 0x42FE:
    { const h = g.A1db0$[g.AktSpieler][2]; g.A1db0$[g.AktSpieler][2] = g.A1db0$[g.AktSpieler][1]; g.A1db0$[g.AktSpieler][1] = h; }
    g.TorhueterT$[g.AktSpieler][1][11] = g.TorhueterT$[g.AktSpieler][2][11]; g.TorhueterT$[g.AktSpieler][2][11] = "K";
    g.A1db0$[g.AktSpieler][2] = SPACE$(15);
    g.v13a4 = 1;
    pc = 0x43A7; continue;
  case 0x433F:
    { const h = g.Torhueter[g.AktSpieler][2][g.v13a4]; g.Torhueter[g.AktSpieler][2][g.v13a4] = g.Torhueter[g.AktSpieler][1][g.v13a4]; g.Torhueter[g.AktSpieler][1][g.v13a4] = h; }
    g.Torhueter[g.AktSpieler][2][g.v13a4] = 0;
    g.v13a4 = g.v13a4 + 1;
  case 0x43A7:
    if (g.v13a4 <= 10) { pc = 0x433F; continue; }
    pc = 0x44A0; continue;
  case 0x43BC:
    if (!((g.A1830[g.AktSpieler] === 1) && (g.v141c === 1))) { pc = 0x4442; continue; }
    g.A1db0$[g.AktSpieler][1] = SPACE$(15);
    g.v13a4 = 1;
    pc = 0x442E; continue;
  case 0x440C:
    g.Torhueter[g.AktSpieler][1][g.v13a4] = 0;
    g.v13a4 = g.v13a4 + 1;
  case 0x442E:
    if (g.v13a4 <= 10) { pc = 0x440C; continue; }
    pc = 0x44A0; continue;
  case 0x4442:
    if (g.v141c !== 2) { pc = 0x44A0; continue; }
    g.A1db0$[g.AktSpieler][2] = SPACE$(15);
    g.v13a4 = 1;
    pc = 0x448E; continue;
  case 0x446C:
    g.Torhueter[g.AktSpieler][2][g.v13a4] = 0;
    g.v13a4 = g.v13a4 + 1;
  case 0x448E:
    if (g.v13a4 <= 10) { pc = 0x446C; continue; }
  case 0x44A0:
    g.A1830[g.AktSpieler] = g.A1830[g.AktSpieler] - 1;
    pc = 0x509A; continue;
  case 0x44BB:
    if ((g.v141c < 10) && (g.v141c >= 4)) { pc = 0x44EA; continue; }
    pc = 0x485D; continue;
  case 0x44EA:
    if (g.Verteidiger[g.AktSpieler][g.v141c - 3][2] !== 1) { pc = 0x454B; continue; }
    g.AnzahlAufgestellt[g.AktSpieler] = g.AnzahlAufgestellt[g.AktSpieler] - 1;
    g.AbwehrSumme[g.AktSpieler] = g.AbwehrSumme[g.AktSpieler] - g.Verteidiger[g.AktSpieler][g.v141c - 3][1];
  case 0x454B:
    g.v13b8 = TRUNC(INT((idiv(g.v1424, 100)) * 6.54));
    g.v1424 = g.v1424 - g.v13b8;
    g.Kapital[g.AktSpieler] = g.Kapital[g.AktSpieler] + g.v1424;
    g.EinnahmenSumme[g.AktSpieler] = g.EinnahmenSumme[g.AktSpieler] + g.v1424;
    if (g.v1370 !== 0) { pc = 0x45D9; continue; }
    await P10_5152();
  case 0x45D9:
    g.v138c = g.A1840[g.AktSpieler];
    if ((g.A1840[g.AktSpieler] >= 1) && ((g.v141c - 3) < g.v138c)) { pc = 0x463A; continue; }
    pc = 0x477E; continue;
  case 0x463A:
    { const h = g.A1dc0$[g.AktSpieler][g.v138c]; g.A1dc0$[g.AktSpieler][g.v138c] = g.A1dc0$[g.AktSpieler][g.v141c - 3]; g.A1dc0$[g.AktSpieler][g.v141c - 3] = h; }
    g.A1dc0$[g.AktSpieler][g.v138c] = SPACE$(15);
    g.v13a4 = 1;
    pc = 0x46F1; continue;
  case 0x4680:
    { const h = g.Verteidiger[g.AktSpieler][g.v138c][g.v13a4]; g.Verteidiger[g.AktSpieler][g.v138c][g.v13a4] = g.Verteidiger[g.AktSpieler][g.v141c - 3][g.v13a4]; g.Verteidiger[g.AktSpieler][g.v141c - 3][g.v13a4] = h; }
    g.Verteidiger[g.AktSpieler][g.v138c][g.v13a4] = 0;
    g.v13a4 = g.v13a4 + 1;
  case 0x46F1:
    if (g.v13a4 <= 11) { pc = 0x4680; continue; }
    { const h = g.Verteidiger[g.AktSpieler][g.v138c][12]; g.Verteidiger[g.AktSpieler][g.v138c][12] = g.Verteidiger[g.AktSpieler][g.v141c - 3][12]; g.Verteidiger[g.AktSpieler][g.v141c - 3][12] = h; }
    g.Verteidiger[g.AktSpieler][g.v141c - 3][13] = g.Verteidiger[g.AktSpieler][g.v138c][13]; g.VerteidigerT$[g.AktSpieler][g.v141c - 3][14] = g.VerteidigerT$[g.AktSpieler][g.v138c][14]; g.VerteidigerT$[g.AktSpieler][g.v138c][14] = "K"; g.Verteidiger[g.AktSpieler][g.v138c][13] = 100;
    g.Verteidiger[g.AktSpieler][g.v138c][12] = 100;
    g.Verteidiger[g.AktSpieler][g.v138c][13] = 100;
    pc = 0x482D; continue;
  case 0x477E:
    if ((g.A1840[g.AktSpieler] ^ (g.v141c - 3)) === 0) { pc = 0x47AD; continue; }
    pc = 0x482D; continue;
  case 0x47AD:
    g.A1dc0$[g.AktSpieler][g.v138c] = SPACE$(15);
    g.v13a4 = 1;
    pc = 0x47EF; continue;
  case 0x47CB:
    g.Verteidiger[g.AktSpieler][g.v138c][g.v13a4] = 0;
    g.v13a4 = g.v13a4 + 1;
  case 0x47EF:
    if (g.v13a4 <= 11) { pc = 0x47CB; continue; }
    g.Verteidiger[g.AktSpieler][g.v138c][12] = 100;
    g.Verteidiger[g.AktSpieler][g.v138c][13] = 100;
  case 0x482D:
    g.Verteidiger[g.AktSpieler][g.v138c][2] = 0;
    g.A1840[g.AktSpieler] = g.A1840[g.AktSpieler] - 1;
    pc = 0x509A; continue;
  case 0x485D:
    if ((g.v141c < 17) && (g.v141c >= 11)) { pc = 0x488C; continue; }
    pc = 0x4BFF; continue;
  case 0x488C:
    if (g.Mittelfeld[g.AktSpieler][g.v141c - 10][2] !== 1) { pc = 0x48ED; continue; }
    g.AnzahlAufgestellt[g.AktSpieler] = g.AnzahlAufgestellt[g.AktSpieler] - 1;
    g.AbwehrSumme[g.AktSpieler] = g.AbwehrSumme[g.AktSpieler] - g.Mittelfeld[g.AktSpieler][g.v141c - 10][1];
  case 0x48ED:
    g.v13b8 = TRUNC(INT((idiv(g.v1424, 100)) * 6.54));
    g.v1424 = g.v1424 - g.v13b8;
    g.Kapital[g.AktSpieler] = g.Kapital[g.AktSpieler] + g.v1424;
    g.EinnahmenSumme[g.AktSpieler] = g.EinnahmenSumme[g.AktSpieler] + g.v1424;
    if (g.v1370 !== 0) { pc = 0x497B; continue; }
    await P10_5234();
  case 0x497B:
    g.v138c = g.A1870[g.AktSpieler];
    if ((g.A1870[g.AktSpieler] >= 1) && ((g.v141c - 10) < g.v138c)) { pc = 0x49DC; continue; }
    pc = 0x4B20; continue;
  case 0x49DC:
    { const h = g.A1dd0$[g.AktSpieler][g.v138c]; g.A1dd0$[g.AktSpieler][g.v138c] = g.A1dd0$[g.AktSpieler][g.v141c - 10]; g.A1dd0$[g.AktSpieler][g.v141c - 10] = h; }
    g.A1dd0$[g.AktSpieler][g.v138c] = SPACE$(15);
    g.v13a4 = 1;
    pc = 0x4A93; continue;
  case 0x4A22:
    { const h = g.Mittelfeld[g.AktSpieler][g.v138c][g.v13a4]; g.Mittelfeld[g.AktSpieler][g.v138c][g.v13a4] = g.Mittelfeld[g.AktSpieler][g.v141c - 10][g.v13a4]; g.Mittelfeld[g.AktSpieler][g.v141c - 10][g.v13a4] = h; }
    g.Mittelfeld[g.AktSpieler][g.v138c][g.v13a4] = 0;
    g.v13a4 = g.v13a4 + 1;
  case 0x4A93:
    if (g.v13a4 <= 11) { pc = 0x4A22; continue; }
    { const h = g.Mittelfeld[g.AktSpieler][g.v138c][12]; g.Mittelfeld[g.AktSpieler][g.v138c][12] = g.Mittelfeld[g.AktSpieler][g.v141c - 10][12]; g.Mittelfeld[g.AktSpieler][g.v141c - 10][12] = h; }
    g.Mittelfeld[g.AktSpieler][g.v141c - 10][13] = g.Mittelfeld[g.AktSpieler][g.v138c][13]; g.MittelfeldT$[g.AktSpieler][g.v141c - 10][14] = g.MittelfeldT$[g.AktSpieler][g.v138c][14]; g.MittelfeldT$[g.AktSpieler][g.v138c][14] = "K"; g.Mittelfeld[g.AktSpieler][g.v138c][13] = 100;
    g.Mittelfeld[g.AktSpieler][g.v138c][12] = 100;
    g.Mittelfeld[g.AktSpieler][g.v138c][13] = 100;
    pc = 0x4BCF; continue;
  case 0x4B20:
    if ((g.A1870[g.AktSpieler] ^ (g.v141c - 10)) === 0) { pc = 0x4B4F; continue; }
    pc = 0x4BCF; continue;
  case 0x4B4F:
    g.A1dd0$[g.AktSpieler][g.v138c] = SPACE$(15);
    g.v13a4 = 1;
    pc = 0x4B91; continue;
  case 0x4B6D:
    g.Mittelfeld[g.AktSpieler][g.v138c][g.v13a4] = 0;
    g.v13a4 = g.v13a4 + 1;
  case 0x4B91:
    if (g.v13a4 <= 11) { pc = 0x4B6D; continue; }
    g.Mittelfeld[g.AktSpieler][g.v138c][12] = 100;
    g.Mittelfeld[g.AktSpieler][g.v138c][13] = 100;
  case 0x4BCF:
    g.Mittelfeld[g.AktSpieler][g.v138c][2] = 0;
    g.A1870[g.AktSpieler] = g.A1870[g.AktSpieler] - 1;
    pc = 0x509A; continue;
  case 0x4BFF:
    if ((g.v141c < 24) && (g.v141c >= 18)) { pc = 0x4C2E; continue; }
    pc = 0x4FA1; continue;
  case 0x4C2E:
    if (g.Stuermer[g.AktSpieler][g.v141c - 17][2] !== 1) { pc = 0x4C8F; continue; }
    g.AnzahlAufgestellt[g.AktSpieler] = g.AnzahlAufgestellt[g.AktSpieler] - 1;
    g.SturmSumme[g.AktSpieler] = g.SturmSumme[g.AktSpieler] - g.Stuermer[g.AktSpieler][g.v141c - 17][1];
  case 0x4C8F:
    g.v13b8 = TRUNC(INT((idiv(g.v1424, 100)) * 6.54));
    g.v1424 = g.v1424 - g.v13b8;
    g.Kapital[g.AktSpieler] = g.Kapital[g.AktSpieler] + g.v1424;
    g.EinnahmenSumme[g.AktSpieler] = g.EinnahmenSumme[g.AktSpieler] + g.v1424;
    if (g.v1370 !== 0) { pc = 0x4D1D; continue; }
    await P10_5316();
  case 0x4D1D:
    g.v138c = g.A1880[g.AktSpieler];
    if ((g.A1880[g.AktSpieler] >= 1) && ((g.v141c - 17) < g.v138c)) { pc = 0x4D7E; continue; }
    pc = 0x4EC2; continue;
  case 0x4D7E:
    { const h = g.A1de0$[g.AktSpieler][g.v138c]; g.A1de0$[g.AktSpieler][g.v138c] = g.A1de0$[g.AktSpieler][g.v141c - 17]; g.A1de0$[g.AktSpieler][g.v141c - 17] = h; }
    g.A1de0$[g.AktSpieler][g.v138c] = SPACE$(15);
    g.v13a4 = 1;
    pc = 0x4E35; continue;
  case 0x4DC4:
    { const h = g.Stuermer[g.AktSpieler][g.v138c][g.v13a4]; g.Stuermer[g.AktSpieler][g.v138c][g.v13a4] = g.Stuermer[g.AktSpieler][g.v141c - 17][g.v13a4]; g.Stuermer[g.AktSpieler][g.v141c - 17][g.v13a4] = h; }
    g.Stuermer[g.AktSpieler][g.v138c][g.v13a4] = 0;
    g.v13a4 = g.v13a4 + 1;
  case 0x4E35:
    if (g.v13a4 <= 11) { pc = 0x4DC4; continue; }
    { const h = g.Stuermer[g.AktSpieler][g.v138c][12]; g.Stuermer[g.AktSpieler][g.v138c][12] = g.Stuermer[g.AktSpieler][g.v141c - 17][12]; g.Stuermer[g.AktSpieler][g.v141c - 17][12] = h; }
    g.Stuermer[g.AktSpieler][g.v141c - 17][13] = g.Stuermer[g.AktSpieler][g.v138c][13]; g.StuermerT$[g.AktSpieler][g.v141c - 17][14] = g.StuermerT$[g.AktSpieler][g.v138c][14]; g.StuermerT$[g.AktSpieler][g.v138c][14] = "K"; g.Stuermer[g.AktSpieler][g.v138c][13] = 100;
    g.Stuermer[g.AktSpieler][g.v138c][12] = 100;
    g.Stuermer[g.AktSpieler][g.v138c][12] = 100;
    pc = 0x4F71; continue;
  case 0x4EC2:
    if ((g.A1880[g.AktSpieler] ^ (g.v141c - 17)) === 0) { pc = 0x4EF1; continue; }
    pc = 0x4F71; continue;
  case 0x4EF1:
    g.A1de0$[g.AktSpieler][g.v138c] = SPACE$(15);
    g.v13a4 = 1;
    pc = 0x4F33; continue;
  case 0x4F0F:
    g.Stuermer[g.AktSpieler][g.v138c][g.v13a4] = 0;
    g.v13a4 = g.v13a4 + 1;
  case 0x4F33:
    if (g.v13a4 <= 11) { pc = 0x4F0F; continue; }
    g.Stuermer[g.AktSpieler][g.v138c][12] = 100;
    g.Stuermer[g.AktSpieler][g.v138c][13] = 100;
  case 0x4F71:
    g.Stuermer[g.AktSpieler][g.v138c][2] = 0;
    g.A1880[g.AktSpieler] = g.A1880[g.AktSpieler] - 1;
    pc = 0x509A; continue;
  case 0x4FA1:
    if (g.v141c === 24) { pc = 0x4FAB; continue; }
    pc = 0x509A; continue;
  case 0x4FAB:
    if (HI(g.v141c) === 0) { pc = 0x4FB5; continue; }
    pc = 0x509A; continue;
  case 0x4FB5:
    g.v13b8 = TRUNC(INT((idiv(g.v1424, 100)) * 6.54));
    g.v1424 = g.v1424 - g.v13b8;
    g.Kapital[g.AktSpieler] = g.Kapital[g.AktSpieler] + g.v1424;
    g.EinnahmenSumme[g.AktSpieler] = g.EinnahmenSumme[g.AktSpieler] + g.v1424;
    await P10_53F8();
    g.Trainer[g.AktSpieler][1][1] = 0;
    g.Trainer[g.AktSpieler][1][8] = 0;
    g.Trainer[g.AktSpieler][1][3] = 0;
    g.Trainer[g.AktSpieler][1][10] = 0;
    g.A1a10[g.AktSpieler] = 0;
  case 0x509A:
    g.v13a4 = 0;
    await MANNSCHAFTSSTAERKE();
    return;
  default: throw new Error("Sprungziel " + pc);
  }
}
async function P10_50AA() { return aufDenMarkt(1, 30, g.A1db0$[g.AktSpieler][g.v141c], g.Torhueter[g.AktSpieler][g.v141c][1], 5);
  let L4 = 0;
  let pc = 0;
  for (;;) switch (pc) {
  case 0:
    L4 = 1;
    pc = 0x5139; continue;
  case 0x50B6:
    if (!(LEFT$(g.A1cb0$[L4], 6) === LEFT$(g.A1db0$[g.AktSpieler][g.v141c], 6))) { pc = 0x512D; continue; }
    g.A17b0[L4] = g.Torhueter[g.AktSpieler][g.v141c][1];
    g.A1a00[L4] = 5;
  case 0x512D:
    L4 = L4 + 1;
  case 0x5139:
    if (L4 <= 30) { pc = 0x50B6; continue; }
    return;
  default: throw new Error("Sprungziel " + pc);
  }
}
async function P10_5152() { return aufDenMarkt(31, 60, g.A1dc0$[g.AktSpieler][g.v141c - 3], g.Verteidiger[g.AktSpieler][g.v141c - 3][1]);
  let L4 = 0;
  let pc = 0;
  for (;;) switch (pc) {
  case 0:
    L4 = 31;
    pc = 0x521A; continue;
  case 0x5160:
    if (!(LEFT$(g.A1cb0$[L4], 6) === LEFT$(g.A1dc0$[g.AktSpieler][g.v141c - 3], 6))) { pc = 0x520E; continue; }
    g.A17b0[L4] = g.Verteidiger[g.AktSpieler][g.v141c - 3][1];
    if (g.v14dc !== 1) { pc = 0x51ED; continue; }
    g.A1a00[L4] = 7;
    pc = 0x520E; continue;
  case 0x51ED:
    if (g.v14dc !== 0) { pc = 0x520E; continue; }
    g.A1a00[L4] = 5;
  case 0x520E:
    L4 = L4 + 1;
  case 0x521A:
    if (L4 <= 60) { pc = 0x5160; continue; }
    return;
  default: throw new Error("Sprungziel " + pc);
  }
}
async function P10_5234() { return aufDenMarkt(61, 90, g.A1dd0$[g.AktSpieler][g.v141c - 10], g.Mittelfeld[g.AktSpieler][g.v141c - 10][1]);
  let L4 = 0;
  let pc = 0;
  for (;;) switch (pc) {
  case 0:
    L4 = 61;
    pc = 0x52FC; continue;
  case 0x5242:
    if (!(LEFT$(g.A1cb0$[L4], 6) === LEFT$(g.A1dd0$[g.AktSpieler][g.v141c - 10], 6))) { pc = 0x52F0; continue; }
    g.A17b0[L4] = g.Mittelfeld[g.AktSpieler][g.v141c - 10][1];
    if (g.v14dc !== 1) { pc = 0x52CF; continue; }
    g.A1a00[L4] = 7;
    pc = 0x52F0; continue;
  case 0x52CF:
    if (g.v14dc !== 0) { pc = 0x52F0; continue; }
    g.A1a00[L4] = 5;
  case 0x52F0:
    L4 = L4 + 1;
  case 0x52FC:
    if (L4 <= 90) { pc = 0x5242; continue; }
    return;
  default: throw new Error("Sprungziel " + pc);
  }
}
async function P10_5316() { return aufDenMarkt(91, 120, g.A1de0$[g.AktSpieler][g.v141c - 17], g.Stuermer[g.AktSpieler][g.v141c - 17][1]);
  let L4 = 0;
  let pc = 0;
  for (;;) switch (pc) {
  case 0:
    L4 = 91;
    pc = 0x53DE; continue;
  case 0x5324:
    if (!(LEFT$(g.A1cb0$[L4], 6) === LEFT$(g.A1de0$[g.AktSpieler][g.v141c - 17], 6))) { pc = 0x53D2; continue; }
    g.A17b0[L4] = g.Stuermer[g.AktSpieler][g.v141c - 17][1];
    if (g.v14dc !== 1) { pc = 0x53B1; continue; }
    g.A1a00[L4] = 7;
    pc = 0x53D2; continue;
  case 0x53B1:
    if (g.v14dc !== 0) { pc = 0x53D2; continue; }
    g.A1a00[L4] = 5;
  case 0x53D2:
    L4 = L4 + 1;
  case 0x53DE:
    if (L4 <= 120) { pc = 0x5324; continue; }
    return;
  default: throw new Error("Sprungziel " + pc);
  }
}
async function P10_53F8() {
  let L4 = 0;
  let pc = 0;
  for (;;) switch (pc) {
  case 0:
    L4 = 121;
    pc = 0x5486; continue;
  case 0x5406:
    if (!(LEFT$(g.A1cb0$[L4], 6) === LEFT$(g.TrainerName$[g.AktSpieler], 6))) { pc = 0x547A; continue; }
    g.A17b0[L4] = g.Trainer[g.AktSpieler][1][1];
    g.A1a00[L4] = 5;
  case 0x547A:
    L4 = L4 + 1;
  case 0x5486:
    if (L4 <= 150) { pc = 0x5406; continue; }
    return;
  default: throw new Error("Sprungziel " + pc);
  }
}
async function P10_54A0() { return rekordeOrdnen(11);
  let L2 = 0, L4 = 0;
  let pc = 0;
  for (;;) switch (pc) {
  case 0:
    OPEN("O", 1, g.Pfad$ + CHR$(92) + g.A1ca0$[11]);
    L4 = 1;
    pc = 0x55D0; continue;
  case 0x54D9:
    g.A1b90[L4] = TRUNC(2000 - VAL(g.A1e70$[L4]));
    g.A1e70$[L4] = SPACE$(TRUNC(4 - LEN(STR$(g.A1b90[L4])))) + STR$(g.A1b90[L4]);
    g.A1ea0$[L4] = g.A1e50$[L4] + g.A1e60$[L4] + g.A1e70$[L4];
    L4 = L4 + 1;
  case 0x55D0:
    if (L4 <= 10) { pc = 0x54D9; continue; }
    await P14_0000(7840, 0, 0, 11, L4, 0);
    L4 = 1;
    pc = 0x5797; continue;
  case 0x5608:
    g.A1e50$[L4] = LEFT$(g.A1ea0$[L4], 11);
    g.A1e60$[L4] = MID$(g.A1ea0$[L4], 12, 2);
    g.A1e70$[L4] = MID$(g.A1ea0$[L4], 14, 4);
    g.A1b90[L4] = TRUNC(2000 - VAL(g.A1e70$[L4]));
    g.A1e70$[L4] = SPACE$(TRUNC(4 - LEN(STR$(g.A1b90[L4])))) + STR$(g.A1b90[L4]);
    g.A1ea0$[L4] = g.A1e50$[L4] + g.A1e60$[L4] + g.A1e70$[L4];
    KANAL(1);
    PRINT(g.A1ea0$[L4], 1);
    L4 = L4 + 1;
  case 0x5797:
    if (L4 <= 10) { pc = 0x5608; continue; }
    L4 = 0;
    L2 = 0;
    CLOSE();
    return;
  default: throw new Error("Sprungziel " + pc);
  }
}
async function P10_57BE() { return rekordeOrdnen(17);
  let L2 = 0, L4 = 0;
  let pc = 0;
  for (;;) switch (pc) {
  case 0:
    OPEN("O", 1, g.Pfad$ + CHR$(92) + g.A1ca0$[17]);
    L4 = 1;
    pc = 0x58EE; continue;
  case 0x57F7:
    g.A1b90[L4] = TRUNC(2000 - VAL(g.A1e70$[L4]));
    g.A1e70$[L4] = SPACE$(TRUNC(4 - LEN(STR$(g.A1b90[L4])))) + STR$(g.A1b90[L4]);
    g.A1ea0$[L4] = g.A1e50$[L4] + g.A1e60$[L4] + g.A1e70$[L4];
    L4 = L4 + 1;
  case 0x58EE:
    if (L4 <= 10) { pc = 0x57F7; continue; }
    await P14_0000(7840, 0, 0, 11, L4, 0);
    L4 = 1;
    pc = 0x5AB5; continue;
  case 0x5926:
    g.A1e50$[L4] = LEFT$(g.A1ea0$[L4], 11);
    g.A1e60$[L4] = MID$(g.A1ea0$[L4], 12, 2);
    g.A1e70$[L4] = MID$(g.A1ea0$[L4], 14, 5);
    g.A1b90[L4] = TRUNC(2000 - VAL(g.A1e70$[L4]));
    g.A1e70$[L4] = SPACE$(TRUNC(4 - LEN(STR$(g.A1b90[L4])))) + STR$(g.A1b90[L4]);
    g.A1ea0$[L4] = g.A1e50$[L4] + g.A1e60$[L4] + g.A1e70$[L4];
    KANAL(1);
    PRINT(g.A1ea0$[L4], 1);
    L4 = L4 + 1;
  case 0x5AB5:
    if (L4 <= 10) { pc = 0x5926; continue; }
    L4 = 0;
    L2 = 0;
    CLOSE();
    return;
  default: throw new Error("Sprungziel " + pc);
  }
}
async function P10_5ADC() {
  let pc = 0;
  for (;;) switch (pc) {
  case 0:
    OPEN("I", 1, g.Pfad$ + CHR$(92) + g.A1ca0$[11]);
    g.v138c = 1;
    pc = 0x5B87; continue;
  case 0x5B10:
    KANAL(1);
    g.Meldung$ = LINE_INPUT(1);
    g.A1e50$[g.v138c] = LEFT$(g.Meldung$, 11);
    g.A1e60$[g.v138c] = MID$(g.Meldung$, 12, 2);
    g.A1e70$[g.v138c] = MID$(g.Meldung$, 14, 4);
    g.v138c = g.v138c + 1;
  case 0x5B87:
    if (g.v138c <= 10) { pc = 0x5B10; continue; }
    CLOSE();
    return;
  default: throw new Error("Sprungziel " + pc);
  }
}
async function P10_5BA6() {
  let pc = 0;
  for (;;) switch (pc) {
  case 0:
    OPEN("I", 1, g.Pfad$ + CHR$(92) + g.A1ca0$[17]);
    g.v138c = 1;
    pc = 0x5C51; continue;
  case 0x5BDA:
    KANAL(1);
    g.Meldung$ = LINE_INPUT(1);
    g.A1e50$[g.v138c] = LEFT$(g.Meldung$, 11);
    g.A1e60$[g.v138c] = MID$(g.Meldung$, 12, 2);
    g.A1e70$[g.v138c] = MID$(g.Meldung$, 14, 5);
    g.v138c = g.v138c + 1;
  case 0x5C51:
    if (g.v138c <= 10) { pc = 0x5BDA; continue; }
    CLOSE();
    return;
  default: throw new Error("Sprungziel " + pc);
  }
}
async function P10_5C70() {
  let L4 = 0;
  let pc = 0;
  for (;;) switch (pc) {
  case 0:
    ARRAYFILL(g.DFBDabei, 1);
    ARRAYFILL(g.EuropaDabei, 0);
    ARRAYFILL(g.WeltDabei, 0);
    ARRAYFILL(g.A1b70, 0);
    ARRAYFILL(g.A1a90, 0);
    ARRAYFILL(g.A1b30, 0);
    ARRAYFILL(g.A1b40, 0);
    ARRAYFILL(g.A1b50, 0);
    ARRAYFILL(g.A1b60, 0);
    ARRAYFILL(g.A19a0, 1);
    ARRAYFILL(g.A1aa0, 0);
    ARRAYFILL(g.A1ab0, 0);
    ARRAYFILL(g.A1a00, 0);
    g.v1698$ = "mmmmmmmmmmmmmmmmmmmm";
    g.v169c$ = "mmmmmmmmmmmmmmmmmmmm";
    g.v16a0$ = "mmmmmmmmmmmmmmmmmmmm";
    g.v138c = 1;
    pc = 0x5D50; continue;
  case 0x5D2B:
    g.DFBPaarung$[g.v138c] = "111";
    g.v138c = g.v138c + 1;
  case 0x5D50:
    if (g.v138c <= 64) { pc = 0x5D2B; continue; }
    g.v138c = 1;
    pc = 0x5D8D; continue;
  case 0x5D68:
    g.EuropaPaarung$[g.v138c] = "111";
    g.v138c = g.v138c + 1;
  case 0x5D8D:
    if (g.v138c <= 64) { pc = 0x5D68; continue; }
    g.v138c = 1;
    pc = 0x5DCD; continue;
  case 0x5DA5:
    g.WeltPaarung$[g.v138c] = MKL$(825307441);
    g.v138c = g.v138c + 1;
  case 0x5DCD:
    if (g.v138c <= 64) { pc = 0x5DA5; continue; }
    L4 = g.Spielerzahl;
    g.v138c = 1;
    pc = 0x5FBE; continue;
  case 0x5DF2:
    g.A1d70$[g.v138c][1] = MKL$(1919247724) + SPACE$(16);
    g.A1d70$[g.v138c][2] = MKL$(1919247724) + SPACE$(16);
    g.A1d90$[g.v138c][1] = MKL$(1919247724) + SPACE$(16);
    g.A1d90$[g.v138c][2] = MKL$(1919247724) + SPACE$(16);
    g.A1da0$[g.v138c][1] = MKL$(1919247724) + SPACE$(16);
    g.A1da0$[g.v138c][2] = MKL$(1919247724) + SPACE$(16);
    g.SpielweiseT$[g.v138c] = "Technisch    ";
    g.Spielweise[g.v138c] = 0;
    g.Eintritt[g.v138c] = 20;
    g.Taktik$[g.v138c] = "Normal";
    g.A1e10$[g.v138c] = "------------";
    g.A1e20$[g.v138c] = "--------";
    g.A1e40$[g.v138c][1] = "noch ohne      ";
    g.A1e40$[g.v138c][2] = "noch ohne      ";
    g.A1e40$[g.v138c][3] = "noch ohne      ";
    g.v138c = g.v138c + 1;
  case 0x5FBE:
    if (g.v138c <= L4) { pc = 0x5DF2; continue; }
    return;
  default: throw new Error("Sprungziel " + pc);
  }
}
async function P10_5FDC() {
  let L4 = 0, L8 = 0, Lc = 0;
  let pc = 0;
  for (;;) switch (pc) {
  case 0:
    Lc = g.Spielerzahl;
    L4 = 1;
    pc = 0x6186; continue;
  case 0x5FF6:
    L8 = 1;
    pc = 0x6046; continue;
  case 0x5FFC:
    if (g.Torhueter[L4][L8][1] < 1) { pc = 0x603A; continue; }
    g.Torhueter[L4][L8][8] = g.Torhueter[L4][L8][8] + 1;
  case 0x603A:
    L8 = L8 + 1;
  case 0x6046:
    if (L8 <= 2) { pc = 0x5FFC; continue; }
    L8 = 1;
    pc = 0x60A7; continue;
  case 0x605D:
    if (g.Verteidiger[L4][L8][1] < 1) { pc = 0x609B; continue; }
    g.Verteidiger[L4][L8][8] = g.Verteidiger[L4][L8][8] + 1;
  case 0x609B:
    L8 = L8 + 1;
  case 0x60A7:
    if (L8 <= 6) { pc = 0x605D; continue; }
    L8 = 1;
    pc = 0x6108; continue;
  case 0x60BE:
    if (g.Mittelfeld[L4][L8][1] < 1) { pc = 0x60FC; continue; }
    g.Mittelfeld[L4][L8][8] = g.Mittelfeld[L4][L8][8] + 1;
  case 0x60FC:
    L8 = L8 + 1;
  case 0x6108:
    if (L8 <= 6) { pc = 0x60BE; continue; }
    L8 = 1;
    pc = 0x6169; continue;
  case 0x611F:
    if (g.Stuermer[L4][L8][1] < 1) { pc = 0x615D; continue; }
    g.Stuermer[L4][L8][8] = g.Stuermer[L4][L8][8] + 1;
  case 0x615D:
    L8 = L8 + 1;
  case 0x6169:
    if (L8 <= 6) { pc = 0x611F; continue; }
    L4 = L4 + 1;
  case 0x6186:
    if (L4 <= Lc) { pc = 0x5FF6; continue; }
    return;
  default: throw new Error("Sprungziel " + pc);
  }
}
async function M_Beenden() {
  let pc = 0;
  for (;;) switch (pc) {
  case 0:
    SETMOUSE(715, 485);
    if (g.v1608 !== 0) { pc = 0x61D8; continue; }
    g.Wahl = (await ALERT(3, "    Achtung ! ! ! ! ! | |    Sie haben Ihren Spielstand noch nicht abgespeichert ?|  |    Trotzdem aufhören...", 2, "Ende|Zurück"));
    pc = 0x61DE; continue;
  case 0x61D8:
    g.Wahl = 1;
  case 0x61DE:
    if (g.Wahl !== 1) { pc = 0x61EB; continue; }
    await P10_61EC();
    return;
  case 0x61EB:
    return;
  default: throw new Error("Sprungziel " + pc);
  }
}
async function P10_61EC() {
  FREEBMP(g.v15d8);
  FREEBMP(g.v15f0);
  FREEBMP(g.v1600);
  FREEBMP(g.v1604);
  FREEBMP(g.v15fe);
  FREEBMP(g.v1602);
  FREEBMP(g.v15fa);
  FREEBMP(g.v15fc);
  FREEBMP(g.v15e4);
  SELECT_FONT(TRUNC(g.v1340));
  CLOSEW(1);
  QUIT(0);
  return;
}
async function P10_6260() {
  await P10_7604();
  DEFFILL(8);
  await SCHRIFT(0, 700, 0, 22, 0, 1);
  PBOX(100, 100, 520, 300);
  TEXT(130, 130, "Hier sollte man sich mal Gedanken");
  TEXT(130, 175, "darüber machen, ob dieses Spiel");
  TEXT(130, 220, "das richtige für einen ist ???");
  await P10_766E();
  return;
}
async function M_About() {
  await P10_7604();
  DEFFILL(8);
  await SCHRIFT(0, 700, 0, 72, 0, 1);
  PBOX(240, 60, 1210, 660);
  COLOR(g.FarbeBlau);
  TEXT(400, 100, "Weltfussball 2027");
  COLOR(g.FarbeGruen);
  TEXT(305, 180, "Moderne Interpretation");
  await SCHRIFT(0, 700, 0, 48, 0, 1);
  COLOR(g.FarbeDunkelrot);
  TEXT(555, 272, "des Klassikers"); TEXT(450, 430, "(c) 2026 Slayer Cheffe");
  TEXT(540, 340, "Slayer Cheffe");
  
  
  
  await P10_766E();
  return;
}
async function P10_63C8() {
  g.A1ba0 = DIM([4, 16], 0, "A1ba0");
  g.A1eb0$ = DIM([4, 16], "", "A1eb0$");
  g.Eintritt = DIM([2], 0, "Eintritt");
  g.A1ec0$ = DIM([2], "", "A1ec0$");
  g.SpielweiseT$ = DIM([2], "", "SpielweiseT$");
  g.Spielweise = DIM([2], 0, "Spielweise");
  g.KraftSumme = DIM([2], 0, "KraftSumme");
  g.A1bb0 = DIM([2], 0, "A1bb0");
  g.A1c00$ = DIM([65], "", "A1c00$");
  g.Taktik$ = DIM([2], "", "Taktik$");
  g.A1d00$ = DIM([120], "", "A1d00$");
  g.A1e00$ = DIM([40], "", "A1e00$");
  g.A1ed0$ = DIM([20], "", "A1ed0$");
  g.A1e50$ = DIM([10], "", "A1e50$");
  g.A1e60$ = DIM([10], "", "A1e60$");
  g.A1e70$ = DIM([10], "", "A1e70$");
  g.A1b90 = DIM([10], 0, "A1b90");
  g.A1ea0$ = DIM([10], "", "A1ea0$");
  g.EinnahmenSumme = DIM([2], 0, "EinnahmenSumme");
  g.A1ee0$ = DIM([2], "", "A1ee0$");
  g.AusgabenSumme = DIM([2], 0, "AusgabenSumme");
  g.A1ef0$ = DIM([2], "", "A1ef0$");
  g.A1ca0$ = DIM([17], "", "A1ca0$");
  g.Spielplan$ = DIM([480], "", "Spielplan$");
  g.SpielerVerein$ = DIM([2], "", "SpielerVerein$");
  g.A1f00$ = DIM([2], "", "A1f00$");
  g.NrVon = DIM([2], 0, "NrVon");
  g.ManagerName$ = DIM([2], "", "ManagerName$");
  g.A1f10$ = DIM([2], "", "A1f10$");
  g.LigaVon = DIM([2], 0, "LigaVon");
  g.Saison = DIM([2], 0, "Saison");
  g.A1e80$ = DIM([2], "", "A1e80$");
  g.A1bc0 = DIM([2], 0, "A1bc0");
  g.A1f20$ = DIM([2], "", "A1f20$");
  g.AnzahlAufgestellt = DIM([2], 0, "AnzahlAufgestellt");
  g.A1f30$ = DIM([2], "", "A1f30$");
  g.A1830 = DIM([2], 0, "A1830");
  g.A1840 = DIM([2], 0, "A1840");
  g.A1870 = DIM([2], 0, "A1870");
  g.A1880 = DIM([2], 0, "A1880");
  g.A1f40$ = DIM([2], "", "A1f40$");
  g.A1f50$ = DIM([2], "", "A1f50$");
  g.A1f60$ = DIM([2], "", "A1f60$");
  g.A1f70$ = DIM([2], "", "A1f70$");
  g.AbwehrSumme = DIM([2], 0, "AbwehrSumme");
  g.SturmSumme = DIM([2], 0, "SturmSumme");
  g.A1f80$ = DIM([2], "", "A1f80$");
  g.A1f90$ = DIM([2], "", "A1f90$");
  g.Kapital = DIM([2], 0, "Kapital");
  g.A1fa0$ = DIM([2], "", "A1fa0$");
  g.Schulden = DIM([2], 0, "Schulden");
  g.A1fb0$ = DIM([2], "", "A1fb0$");
  g.A19b0 = DIM([2], 0, "A19b0");
  g.A1fc0$ = DIM([2], "", "A1fc0$");
  g.A19c0 = DIM([2], 0, "A19c0");
  g.A1fd0$ = DIM([2], "", "A1fd0$");
  g.A1af0 = DIM([2], 0, "A1af0");
  g.A1fe0$ = DIM([2], "", "A1fe0$");
  g.A1a70 = DIM([2], 0, "A1a70");
  g.A1ff0$ = DIM([2], "", "A1ff0$");
  g.A1e10$ = DIM([2], "", "A1e10$");
  g.A1e20$ = DIM([2], "", "A1e20$");
  g.A17c0 = DIM([2], 0, "A17c0");
  g.A2000$ = DIM([2], "", "A2000$");
  g.A17d0 = DIM([2], 0, "A17d0");
  g.A2010$ = DIM([2], "", "A2010$");
  g.A1e40$ = DIM([2, 3], "", "A1e40$");
  g.A2020$ = DIM([2], "", "A2020$");
  g.A1b20 = DIM([2], 0, "A1b20");
  g.A1e30$ = DIM([20], "", "A1e30$");
  g.A1b00 = DIM([20], 0, "A1b00");
  g.A2030$ = DIM([20], "", "A2030$");
  g.A1b10 = DIM([20], 0, "A1b10");
  g.TrainerName$ = DIM([2], "", "TrainerName$");
  g.A2040$ = DIM([2], "", "A2040$");
  g.A1a10 = DIM([2], 0, "A1a10");
  g.TabZuschauerTag = DIM([4, 16], 0, "TabZuschauerTag");
  g.TabDiff = DIM([4, 16], 0, "TabDiff");
  g.TabTore = DIM([4, 16], 0, "TabTore");
  g.TabGegentore = DIM([4, 16], 0, "TabGegentore");
  g.TabPunkte = DIM([4, 16], 0, "TabPunkte");
  g.TabName$ = DIM([4, 16], "", "TabName$");
  g.A2050$ = DIM([4, 16], "", "A2050$");
  g.TabStadion = DIM([4, 16], 0, "TabStadion");
  g.TabZuschauerSaison = DIM([4, 16], 0, "TabZuschauerSaison");
  g.TabSortText$ = DIM([16], "", "TabSortText$");
  g.A1db0$ = DIM([2, 2], "", "A1db0$");
  g.A1dc0$ = DIM([2, 6], "", "A1dc0$");
  g.A1dd0$ = DIM([2, 6], "", "A1dd0$");
  g.A1de0$ = DIM([2, 6], "", "A1de0$");
  g.Torhueter = DIM([2, 2, 11], 0, "Torhueter");
  g.Verteidiger = DIM([2, 6, 14], 0, "Verteidiger");
  g.Mittelfeld = DIM([2, 6, 14], 0, "Mittelfeld");
  g.Stuermer = DIM([2, 6, 14], 0, "Stuermer");
  g.Trainer = DIM([2, 1, 10], 0, "Trainer");
  g.TorhueterT$ = DIM([2, 2, 11], "", "TorhueterT$");
  g.VerteidigerT$ = DIM([2, 6, 14], "", "VerteidigerT$");
  g.MittelfeldT$ = DIM([2, 6, 14], "", "MittelfeldT$");
  g.StuermerT$ = DIM([2, 6, 14], "", "StuermerT$");
  g.A2060$ = DIM([2, 1, 10], "", "A2060$");
  g.A1bd0 = DIM([2, 6], 0, "A1bd0");
  g.A1c20$ = DIM([2, 6], "", "A1c20$");
  g.System$ = DIM([10, 16], "", "System$");
  g.A1b80 = DIM([6], 0, "A1b80");
  g.A1d80$ = DIM([2, 20], "", "A1d80$");
  g.A1a00 = DIM([150], 0, "A1a00");
  g.A2070$ = DIM([150], "", "A2070$");
  g.A17b0 = DIM([150], 0, "A17b0");
  g.A1ce0$ = DIM([150], "", "A1ce0$");
  g.A1cf0$ = DIM([150], "", "A1cf0$");
  g.VereinName$ = DIM([10, 16], "", "VereinName$");
  g.A2080$ = DIM([10, 16], "", "A2080$");
  g.Abwehr = DIM([10, 16], 0, "Abwehr");
  g.A2090$ = DIM([10, 16], "", "A2090$");
  g.Sturm = DIM([10, 16], 0, "Sturm");
  g.Stadion = DIM([10, 16], 0, "Stadion");
  g.A1cc0$ = DIM([10, 16], "", "A1cc0$");
  g.ZuschauerTag = DIM([10, 16], 0, "ZuschauerTag");
  g.A20a0$ = DIM([10, 16], "", "A20a0$");
  g.A20b0$ = DIM([10, 16], "", "A20b0$");
  g.ZuschauerSaison = DIM([10, 16], 0, "ZuschauerSaison");
  g.A20c0$ = DIM([4, 16], "", "A20c0$");
  g.Punkte = DIM([4, 16], 0, "Punkte");
  g.A20d0$ = DIM([4, 16], "", "A20d0$");
  g.A20e0$ = DIM([4, 16], "", "A20e0$");
  g.ToreSaison = DIM([4, 16], 0, "ToreSaison");
  g.GegentoreSaison = DIM([4, 16], 0, "GegentoreSaison");
  g.A20f0$ = DIM([10, 16], "", "A20f0$");
  g.A2100$ = DIM([10, 16], "", "A2100$");
  g.ToreTag = DIM([10, 16], 0, "ToreTag");
  g.GegentoreTag = DIM([10, 16], 0, "GegentoreTag");
  g.A1b30 = DIM([4, 16], 0, "A1b30");
  g.A2110$ = DIM([4, 16], "", "A2110$");
  g.A1b70 = DIM([4, 16], 0, "A1b70");
  g.A2120$ = DIM([4, 16], "", "A2120$");
  g.DFBPaarung$ = DIM([64], "", "DFBPaarung$");
  g.A1d70$ = DIM([2, 2], "", "A1d70$");
  g.A1a90 = DIM([4, 16], 0, "A1a90");
  g.A2130$ = DIM([4, 16], "", "A2130$");
  g.SpielerImDFB = DIM([2], 0, "SpielerImDFB");
  g.DFBDabei = DIM([4, 16], 0, "DFBDabei");
  g.A2140$ = DIM([4, 16], "", "A2140$");
  g.A19a0 = DIM([2], 0, "A19a0");
  g.A2150$ = DIM([2], "", "A2150$");
  g.A1b40 = DIM([4, 16], 0, "A1b40");
  g.A2160$ = DIM([4, 16], "", "A2160$");
  g.A1ac0 = DIM([2], 0, "A1ac0");
  g.A2170$ = DIM([2], "", "A2170$");
  g.EuropaPaarung$ = DIM([64], "", "EuropaPaarung$");
  g.A1c90$ = DIM([10, 16], "", "A1c90$");
  g.A1d90$ = DIM([2, 2], "", "A1d90$");
  g.EuropaDabei = DIM([8, 16], 0, "EuropaDabei");
  g.A2180$ = DIM([8, 16], "", "A2180$");
  g.SpielerImEuropa = DIM([2], 0, "SpielerImEuropa");
  g.A19d0 = DIM([2], 0, "A19d0");
  g.A2190$ = DIM([2], "", "A2190$");
  g.A21a0$ = DIM([10, 16], "", "A21a0$");
  g.A1b50 = DIM([10, 16], 0, "A1b50");
  g.A1aa0 = DIM([8, 16], 0, "A1aa0");
  g.A21b0$ = DIM([8, 16], "", "A21b0$");
  g.A1ad0 = DIM([2], 0, "A1ad0");
  g.A21c0$ = DIM([2], "", "A21c0$");
  g.WeltPaarung$ = DIM([64], "", "WeltPaarung$");
  g.A1da0$ = DIM([2, 2], "", "A1da0$");
  g.WeltDabei = DIM([10, 16], 0, "WeltDabei");
  g.A21d0$ = DIM([10, 16], "", "A21d0$");
  g.SpielerImWelt = DIM([2], 0, "SpielerImWelt");
  g.A19e0 = DIM([2], 0, "A19e0");
  g.A21e0$ = DIM([2], "", "A21e0$");
  g.A1ab0 = DIM([10, 16], 0, "A1ab0");
  g.A21f0$ = DIM([10, 16], "", "A21f0$");
  g.A1ae0 = DIM([2], 0, "A1ae0");
  g.A2200$ = DIM([2], "", "A2200$");
  g.A2210$ = DIM([10, 16], "", "A2210$");
  g.A1b60 = DIM([10, 16], 0, "A1b60");
  g.A1ca0$[1] = "MANNSCH1.DAT";
  g.A1ca0$[2] = "MANNSCH2.DAT";
  g.A1ca0$[3] = "MANNSCH3.DAT";
  g.A1ca0$[4] = "MANNSCH4.DAT";
  g.A1ca0$[5] = "MANNSCH5.DAT";
  g.A1ca0$[6] = "MANNSCH6.DAT";
  g.A1ca0$[7] = "MANNSCH7.DAT";
  g.A1ca0$[8] = "MANNSCH8.DAT";
  g.A1ca0$[9] = "MANNSCH9.DAT";
  g.A1ca0$[10] = "MANNSCHZ.DAT";
  g.A1ca0$[11] = "REKORD.DAT";
  g.A1ca0$[12] = "SPIELER.DAT";
  g.A1ca0$[14] = "GEGNER.DAT";
  g.A1ca0$[17] = "REKORD2.DAT";
  return;
}
async function P10_70DC() {
  let pc = 0;
  for (;;) switch (pc) {
  case 0:
    RESTORE(0x4023);
  case 0x70E5:
    g.v15d4 = g.v15d4 + 1;
    g.A1c00$[g.v15d4] = READ$();
    if (!(g.A1c00$[g.v15d4] === "XXX")) { pc = 0x70E5; continue; }
    g.A1c00$[g.v15d4] = "";
    return;
  default: throw new Error("Sprungziel " + pc);
  }
}
async function P10_7142() { await infoFenster([g.v1634$, g.v1638$, g.v163c$, g.v1640$]); g.v1634$ = g.v1638$ = g.v163c$ = g.v1640$ = ""; return;
  let pc = 0;
  for (;;) switch (pc) {
  case 0:
    /* RT_5460(bx="Info Box              Bitte Maus drücken" es=SEG */
    /* RT_5C28(ax=RES_5460 bx=RES_5460 dx=HI(RES_5460) es=SEG(RES_5 */
    /* RT_5C28(ax=RES_5C28 bx=RES_5C28 dx=HI(RES_5C28) es=SEG(RES_5 */
    /* RT_5C28(ax=RES_5C28 bx=RES_5C28 dx=HI(RES_5C28) es=SEG(RES_5 */
    /* RT_5C28(ax=RES_5C28 bx=RES_5C28 dx=HI(RES_5C28) es=SEG(RES_5 */
    /* RT_5C1C(ax=RES_5C28 bx=RES_5C28 dx=HI(RES_5C28) es=SEG(RES_5 */
    /* RT_56F8(ax=1 bx=RES_5C1C dx=HI(RES_5C1C) es=SEG(RES_5C1C)) */
  case 0x71E3:
    await GETEVENT();
    if (!((MOUSEK() === 2) || (MOUSEK() === 1))) { pc = 0x71E3; continue; }
    /* RT_529A(ax=(MOUSEK = 2) OR (MOUSEK = 1) bx=MOUSEK = 1 dx=HI( */
    g.v1634$ = "";
    g.v1638$ = "";
    g.v163c$ = "";
    g.v1640$ = "";
    return;
  default: throw new Error("Sprungziel " + pc);
  }
}
async function M_TonEinAus() {
  let pc = 0;
  for (;;) switch (pc) {
  case 0:
    await P10_7604();
    DEFFILL(8);
    await SCHRIFT(0, 700, 0, 72, 0, 1);
    PBOX(320, 170, 1100, 450);
    COLOR(g.FarbeDunkelrot);
    if (g.v1609 !== 0) { pc = 0x72A7; continue; }
    TEXT(480, 220, "Der Ton ist");
    TEXT(480, 320, "wieder an !!!");
    g.v1609 = 1;
    pc = 0x72DE; continue;
  case 0x72A7:
    if (g.v1609 !== 1) { pc = 0x72DE; continue; }
    TEXT(440, 220, "Ton ist aus !!!");
    TEXT(440, 320, "Ein Genuss !!!");
    g.v1609 = 0;
  case 0x72DE:
    await SCHRIFT(0, 700, 0, 48, 0, 1);
    COLOR(0);
    await P10_766E();
    return;
  default: throw new Error("Sprungziel " + pc);
  }
}
async function M_PokalEinAus() {
  let pc = 0;
  for (;;) switch (pc) {
  case 0:
    await P10_7604();
    DEFFILL(8);
    await SCHRIFT(0, 700, 0, 72, 0, 1);
    PBOX(320, 170, 1100, 450);
    COLOR(g.FarbeDunkelrot);
    if (g.v160a !== 0) { pc = 0x7371; continue; }
    TEXT(440, 220, "Der Pokal");
    TEXT(440, 320, "läuft wieder !!!");
    g.v160a = 1;
    pc = 0x73A8; continue;
  case 0x7371:
    if (g.v160a !== 1) { pc = 0x73A8; continue; }
    TEXT(440, 220, "Der Pokal ist");
    TEXT(440, 320, "abgeschaltet !!!");
    g.v160a = 0;
  case 0x73A8:
    await SCHRIFT(0, 700, 0, 48, 0, 1);
    COLOR(0);
    await P10_766E();
    return;
  default: throw new Error("Sprungziel " + pc);
  }
}
async function P10_73C8() {
  let pc = 0;
  for (;;) switch (pc) {
  case 0:
    if (g.v1609 !== 1) { pc = 0x73E4; continue; }
    await SOUND(300, 5);
    await SOUND(600, 5);
  case 0x73E4:
    return;
  default: throw new Error("Sprungziel " + pc);
  }
}
async function P10_73E6() {
  let pc = 0;
  for (;;) switch (pc) {
  case 0:
    if (g.v1609 !== 1) { pc = 0x73F8; continue; }
    await SOUND(500, 9);
  case 0x73F8:
    return;
  default: throw new Error("Sprungziel " + pc);
  }
}
async function P10_73FA() {
  let pc = 0;
  for (;;) switch (pc) {
  case 0:
    if (g.v1609 !== 1) { pc = 0x742A; continue; }
    await SOUND(280, 3);
    await SOUND(200, 3);
    await SOUND(300, 6);
    await SOUND(200, 6);
  case 0x742A:
    return;
  default: throw new Error("Sprungziel " + pc);
  }
}
async function P10_742C() {
  let pc = 0;
  for (;;) switch (pc) {
  case 0:
    if (g.v1609 !== 1) { pc = 0x743D; continue; }
    await SOUND(100, 8);
  case 0x743D:
    return;
  default: throw new Error("Sprungziel " + pc);
  }
}
async function P10_743E() {
  let pc = 0;
  for (;;) switch (pc) {
  case 0:
    if (g.v1609 !== 1) { pc = 0x7450; continue; }
    await SOUND(700, 4);
  case 0x7450:
    return;
  default: throw new Error("Sprungziel " + pc);
  }
}
async function P10_7452() {
  let L2 = 0, L4 = 0;
  let pc = 0;
  for (;;) switch (pc) {
  case 0:
    if (g.v1609 !== 1) { pc = 0x7489; continue; }
  case 0x7461:
    L4 = L4 + 1;
    if ((L4 + 1) !== 0) { pc = 0x7469; continue; }
    L2 = L2 + 1;
  case 0x7469:
    await SOUND(3200, 0);
    await SOUND(2800, 0);
    if (L4 !== 6) { pc = 0x7461; continue; }
    if (L2 !== 0) { pc = 0x7461; continue; }
  case 0x7489:
    return;
  default: throw new Error("Sprungziel " + pc);
  }
}
async function M_ZielDesSpiels() {
  let pc = 0;
  for (;;) switch (pc) {
  case 0:
    await P10_7604();
    await P10_763E();
    COLOR(g.FarbeBlau);
    await SCHRIFT(0, 700, 0, 48, 0, 1);
    if (g.Variante === 1) { pc = 0x74BD; continue; }
    pc = 0x7559; continue;
  case 0x74BD:
    TEXT(210, 90, "Ziel des Spieles ist...in kürzester Zeit");
    TEXT(210, 320, "zu schaffen. Die 10 besten Manager werden");
    TEXT(230, 380, "bei den 'Rekord - Meistern' eingetragen.");
    TEXT(245, 440, "Also, viel Spaß und Erfolg als Manager.");
    await SCHRIFT(0, 700, 0, 70, 0, 1);
    COLOR(g.FarbeDunkelrot);
    TEXT(420, 165, "das  T r i p l e");
    TEXT(240, 240, "und den  W e l t p o k a l");
    pc = 0x75FD; continue;
  case 0x7559:
    if (g.Variante === 2) { pc = 0x7564; continue; }
    pc = 0x75FD; continue;
  case 0x7564:
    TEXT(210, 90, "Ziel des Spieles ist...in kürzester Zeit");
    TEXT(310, 320, "Die 10 besten Manager werden bei");
    TEXT(270, 380, "den 'Rekord - Meistern' eingetragen.");
    TEXT(245, 440, "Also, viel Spaß und Erfolg als Manager.");
    await SCHRIFT(0, 700, 0, 70, 0, 1);
    COLOR(g.FarbeDunkelrot);
    TEXT(310, 165, "die 20 Nationalspieler");
    TEXT(310, 240, "zu 9ern auszubilden !!");
  case 0x75FD:
    await P10_766E();
    return;
  default: throw new Error("Sprungziel " + pc);
  }
}
async function P10_7604() {
  CLEARW(1);
  COLOR(g.FarbeBlau);
  BACKCOLOR(g.FarbeGrau);
  DEFFILL(4);
  PBOX(0, 0, 1422, 836);
  COLOR(0);
  return;
}
async function P10_763E() {
  DEFFILL(0);
  PBOX(160, 50, 1286, 530);
  DEFFILL(8);
  PBOX(166, 56, 1280, 524);
  return;
}
async function P10_766E() { return mausWarten();
  let pc = 0;
  for (;;) switch (pc) {
  case 0:
    await PAUSE(5);
  case 0x7675:
    await PEEKEVENT();
    g.v1398 = MOUSEX();
    g.v139c = MOUSEY();
    g.v1354 = MOUSEK();
    if (g.v1354 <= 0) { pc = 0x7675; continue; }
    await PAUSE(6);
    return;
  default: throw new Error("Sprungziel " + pc);
  }
}
async function M_DateienAendern() {
  let pc = 0;
  for (;;) switch (pc) {
  case 0:
    g.A2220$ = DIM([150], "", "A2220$");
    await P10_7604();
    await SCHRIFT(0, 700, 0, 32, 0, 1);
  case 0x76E0:
    g.Wahl = 0;
    g.v1390 = 0;
  case 0x76EE:
    g.v16b4$ = await FILESELECT(g.Pfad$ + "\\*.DAT", "");
    if ((INSTR(g.v16b4$, MKL$(1313293639), 0) | (INSTR(g.v16b4$, MKL$(1313751373), 0) | INSTR(g.v16b4$, MKL$(1162432595), 0))) === 0) { pc = 0x779B; continue; }
    OPEN("I", 1, g.v16b4$);
    KANAL(1);
    g.v138c = RECALL(g.A2220$, -1);
    CLOSE();
    pc = 0x77BB; continue;
  case 0x779B:
    g.Wahl = (await ALERT(1, "  Auswahl wurde abgebrochen, |  oder es wurde versucht, |  eine unerlaubte Datei zu laden !", 0, MKI$(19279)));
  case 0x77BB:
    if (g.Wahl === 1) { pc = 0x7820; continue; }
    if ((INSTR(g.v16b4$, MKL$(1313293639), 0) | (INSTR(g.v16b4$, MKL$(1313751373), 0) | INSTR(g.v16b4$, MKL$(1162432595), 0))) !== 0) { pc = 0x7820; continue; }
    pc = 0x76EE; continue;
  case 0x7820:
    if (g.Wahl !== 1) { pc = 0x782B; continue; }
    pc = 0x7BB1; continue;
  case 0x782B:
    await P10_763E();
  case 0x7830:
    PRINT_AT(13, 13);
    PRINT("Achtung!! Wenn Dateien verändert wurden, sollte ein neues", 1);
    PRINT_AT(13, 14);
    PRINT("Spiel beginnen, alte Spielstände sind zwar spielbar,", 1);
    PRINT_AT(13, 15);
    PRINT("aber die Änderungen nutzen dann nichts !", 1);
    if (INSTR(g.v16b4$, MKL$(1313751373), 0) !== 0) { pc = 0x7897; continue; }
    pc = 0x7971; continue;
  case 0x7897:
    g.v1390 = g.v1390 + 1;
    g.v1650$ = g.A2220$[g.v1390];
    PRINT_AT(13, 3);
    PRINT("Bitte Mannschaften ändern oder neue Mannschaften eingeben!", 1);
    PRINT_AT(13, 4);
    PRINT("Achtung!!!! Die Nationalität hat eine Länge von 3!", 1);
    PRINT_AT(13, 5);
    PRINT("Dann das Stadion, mit einer Länge von 6!", 1);
    PRINT_AT(13, 7);
    PRINT(" D 060000Bayern München    ( Beispiel)!", 1);
    PRINT_AT(13, 9);
    PRINT(SPACE$(30), 1);
    PRINT_AT(13, 9);
    g.v1650$ = await FORM_INPUT(29, g.v1650$);
    g.A2220$[g.v1390] = g.v1650$;
    pc = 0x7B30; continue;
  case 0x7971:
    if (INSTR(g.v16b4$, MKL$(1162432595), 0) !== 0) { pc = 0x7990; continue; }
    pc = 0x7A6A; continue;
  case 0x7990:
    g.v1390 = g.v1390 + 1;
    g.v1650$ = g.A2220$[g.v1390];
    PRINT_AT(13, 3);
    PRINT("Bitte Spieler ändern oder neuen Spieler eingeben !!!!", 1);
    PRINT_AT(13, 4);
    PRINT("Die Länge des Spielers mit Stärke ist auf 12 begrenzt!", 1);
    PRINT_AT(13, 5);
    PRINT("Es ist nicht sinnvoll, die Spielerstärken zu ändern, da der", 1);
    PRINT_AT(13, 6);
    PRINT("Schwierigkeitsgrad des Spieles verändert wird.", 1);
    PRINT_AT(13, 9);
    PRINT(SPACE$(18), 1);
    PRINT_AT(13, 9);
    g.v1650$ = await FORM_INPUT(12, g.v1650$);
    g.A2220$[g.v1390] = g.v1650$;
    pc = 0x7B30; continue;
  case 0x7A6A:
    if (INSTR(g.v16b4$, MKL$(1313293639), 0) !== 0) { pc = 0x7A89; continue; }
    pc = 0x7B30; continue;
  case 0x7A89:
    g.v1390 = g.v1390 + 1;
    g.v1650$ = g.A2220$[g.v1390];
    PRINT_AT(13, 5);
    PRINT("Bitte Spieler ändern oder neuen Spieler eingeben !!!!", 1);
    PRINT_AT(13, 6);
    PRINT("Die Länge des Spielers ist auf 11 begrenzt!", 1);
    PRINT_AT(13, 10);
    PRINT(SPACE$(18), 1);
    PRINT_AT(13, 10);
    g.v1650$ = await FORM_INPUT(11, g.v1650$);
    g.A2220$[g.v1390] = g.v1650$;
  case 0x7B30:
    if ((g.v138c ^ g.v1390) === 0) { pc = 0x7B46; continue; }
    pc = 0x7830; continue;
  case 0x7B46:
    if (g.v1390 < 2) { pc = 0x7B7F; continue; }
    OPEN("O", 1, g.v16b4$);
    KANAL(1);
    STORE(g.A2220$, g.v138c);
    CLOSE();
  case 0x7B7F:
    await PAUSE(8);
    g.Wahl = (await ALERT(3, "  |    Noch eine Datei ändern....|  ", 0, "Ja|Nein"));
    if (g.Wahl === 2) { pc = 0x7BB1; continue; }
    pc = 0x76E0; continue;
  case 0x7BB1:
    ERASE("A2220$");
    return;
  default: throw new Error("Sprungziel " + pc);
  }
}
async function M_Laden() {
  let pc = 0;
  for (;;) switch (pc) {
  case 0:
    SETMOUSE(80, 180);
  case 0x000D:
    g.A1ca0$[13] = await FILESELECT(g.Pfad$ + "\\*.SST", "");
    if (EXIST(g.A1ca0$[13])) { pc = 0x0047; continue; }
    pc = 0x045E; continue;
  case 0x0047:
    g.Pfad$ = DIR$(0);
    await SPIELPLAN_LESEN();
    OPEN("I", 1, g.A1ca0$[13]);
    KANAL(1);
    g.v16b8$ = LINE_INPUT(1);
    g.Spieltag = TRUNC(VAL(LEFT$(g.v16b8$, 2)));
    g.Spielerzahl = TRUNC(VAL(MID$(g.v16b8$, 3, 1)));
    g.AktSpieler = TRUNC(VAL(MID$(g.v16b8$, 4, 1)));
    g.Spielstufe = TRUNC(VAL(MID$(g.v16b8$, 5, 1)));
    g.DFBTag = TRUNC(VAL(MID$(g.v16b8$, 6, 1)));
    g.v150c = TRUNC(VAL(MID$(g.v16b8$, 7, 2)));
    g.v1510 = TRUNC(VAL(MID$(g.v16b8$, 9, 1)));
    g.v1528 = TRUNC(VAL(MID$(g.v16b8$, 10, 1)));
    g.v1698$ = MID$(g.v16b8$, 11, 20);
    g.v1518 = TRUNC(VAL(MID$(g.v16b8$, 31, 2)));
    g.v151c = TRUNC(VAL(MID$(g.v16b8$, 33, 1)));
    g.EuropaTag = TRUNC(VAL(MID$(g.v16b8$, 34, 1)));
    g.v169c$ = MID$(g.v16b8$, 35, 20);
    g.v152c = TRUNC(VAL(MID$(g.v16b8$, 55, 1)));
    g.Variante = TRUNC(VAL(MID$(g.v16b8$, 56, 1)));
    KANAL(1);
    g.v16b8$ = LINE_INPUT(1);
    g.v1520 = TRUNC(VAL(LEFT$(g.v16b8$, 2)));
    g.v1524 = TRUNC(VAL(MID$(g.v16b8$, 3, 1)));
    g.WeltTag = TRUNC(VAL(MID$(g.v16b8$, 4, 1)));
    g.v16a0$ = MID$(g.v16b8$, 5, 20);
    g.v1530 = TRUNC(VAL(MID$(g.v16b8$, 25, 1)));
    await P11_054C();
    await P11_0C94();
    await P11_0F5A();
    await P11_1408();
    await P11_1842();
    await P11_1D0A();
    await P11_1DB8();
    await P11_1E66();
    await P11_2092();
    await P11_2756();
    await P11_2ADC();
    await P11_31A2();
    await P11_3528();
    await P11_3BF0();
    await P11_42B6();
    await P11_475C();
    await P11_4BD6();
    await P11_504E();
    await P11_54C8();
    await P11_5976();
    await P11_5DF0();
    await P11_626A();
    await P11_66B6();
    await P11_6A3C();
    await P11_6F26();
    await P11_72AC();
    await P11_73AC();
    await P11_7648();
    await P11_76D0();
    await P11_7A54();
    await P12_0000();
    await P12_0386();
    await P12_070C();
    await P12_0A90();
    await P12_0B18();
    await P12_0B9C();
    await P12_0F22();
    await P12_12A8();
    await P12_14BE();
    await P12_1842();
    await P12_1968();
    await P12_19EC();
    await P12_1D72();
    await P12_20F8();
    await P12_219C();
    await P12_22FA();
    await P12_2746();
    CLOSE();
    await TABELLE_SORTIEREN();
    g.v1360 = g.LigaVon[1];
    g.AktSpieler = 1;
    if (g.Spieltag < 2) { pc = 0x044A; continue; }
    await P1_1660();
  case 0x044A:
    await P1_0DA0();
    if (g.Spielerzahl !== 1) { pc = 0x04B9; continue; }
    await P12_29F2();
    pc = 0x04B9; continue;
  case 0x045E:
    if (!((g.Spieltag === 0) && (g.A1ca0$[13] === ""))) { pc = 0x04A8; continue; }
    await NEUES_SPIEL();
    g.A1ca0$[13] = "anf.ss";
    pc = 0x04B9; continue;
  case 0x04A8:
    g.A1ca0$[13] = "";
  case 0x04B9:
    if (((g.A1ca0$[13] === "") || (LEN(g.A1ca0$[13]) >= 6))) { pc = 0x04ED; continue; }
    pc = 0x000D; continue;
  case 0x04ED:
    if (g.Variante !== 1) { pc = 0x04FC; continue; }
    await P10_5ADC();
    pc = 0x0509; continue;
  case 0x04FC:
    if (g.Variante !== 2) { pc = 0x0509; continue; }
    await P10_5BA6();
  case 0x0509:
    SETMOUSE(500, 80);
    g.v15e2 = (await LOADBMP(g.Pfad$ + "\\titel.bmp"));
    PUT(0, 0, g.v15e2);
    FREEBMP(g.v15e2);
    return;
  default: throw new Error("Sprungziel " + pc);
  }
}
async function P11_054C() {
  let L4 = 0, L8 = 0;
  let pc = 0;
  for (;;) switch (pc) {
  case 0:
    L8 = g.Spielerzahl;
    L4 = 1;
    pc = 0x0C78; continue;
  case 0x0564:
    KANAL(1);
    g.v16b8$ = LINE_INPUT(1);
    g.SpielerVerein$[L4] = LEFT$(g.v16b8$, 20);
    g.ManagerName$[L4] = MID$(g.v16b8$, 21, 11);
    g.LigaVon[L4] = TRUNC(VAL(MID$(g.v16b8$, 32, 1)));
    g.NrVon[L4] = TRUNC(VAL(MID$(g.v16b8$, 33, 2)));
    g.AnzahlAufgestellt[L4] = TRUNC(VAL(MID$(g.v16b8$, 35, 2)));
    g.Kapital[L4] = TRUNC(VAL(MID$(g.v16b8$, 37, 9)));
    g.A1830[L4] = TRUNC(VAL(MID$(g.v16b8$, 46, 1)));
    g.A1840[L4] = TRUNC(VAL(MID$(g.v16b8$, 47, 1)));
    g.A1870[L4] = TRUNC(VAL(MID$(g.v16b8$, 48, 1)));
    g.A1880[L4] = TRUNC(VAL(MID$(g.v16b8$, 49, 1)));
    g.AbwehrSumme[L4] = TRUNC(VAL(MID$(g.v16b8$, 50, 2)));
    g.SturmSumme[L4] = TRUNC(VAL(MID$(g.v16b8$, 52, 2)));
    g.Schulden[L4] = TRUNC(VAL(MID$(g.v16b8$, 54, 8)));
    g.Saison[L4] = TRUNC(VAL(MID$(g.v16b8$, 62, 3)));
    g.A19b0[L4] = TRUNC(VAL(MID$(g.v16b8$, 65, 9)));
    g.A19c0[L4] = TRUNC(VAL(MID$(g.v16b8$, 74, 9)));
    g.A1af0[L4] = TRUNC(VAL(MID$(g.v16b8$, 83, 9)));
    g.A1a70[L4] = TRUNC(VAL(MID$(g.v16b8$, 92, 1)));
    g.Eintritt[L4] = TRUNC(VAL(MID$(g.v16b8$, 93, 2)));
    g.A19a0[L4] = TRUNC(VAL(MID$(g.v16b8$, 95, 1)));
    g.A19d0[L4] = TRUNC(VAL(MID$(g.v16b8$, 96, 1)));
    g.A1e10$[L4] = MID$(g.v16b8$, 97, 12);
    g.A1e20$[L4] = MID$(g.v16b8$, 109, 8);
    g.A1ac0[L4] = TRUNC(VAL(MID$(g.v16b8$, 117, 3)));
    g.A1ad0[L4] = TRUNC(VAL(RIGHT$(g.v16b8$, 3)));
    g.v16b8$ = "";
    KANAL(1);
    g.v16b8$ = LINE_INPUT(1);
    g.A17c0[L4] = TRUNC(VAL(LEFT$(g.v16b8$, 1)));
    g.A19e0[L4] = TRUNC(VAL(MID$(g.v16b8$, 2, 1)));
    g.A1ae0[L4] = TRUNC(VAL(MID$(g.v16b8$, 3, 3)));
    g.A17d0[L4] = TRUNC(VAL(MID$(g.v16b8$, 6, 1)));
    g.A1b20[L4] = TRUNC(VAL(MID$(g.v16b8$, 7, 1)));
    g.EinnahmenSumme[L4] = TRUNC(VAL(MID$(g.v16b8$, 8, 11)));
    g.AusgabenSumme[L4] = TRUNC(VAL(MID$(g.v16b8$, 19, 11)));
    g.A1a10[L4] = TRUNC(VAL(MID$(g.v16b8$, 30, 1)));
    g.TrainerName$[L4] = RIGHT$(g.v16b8$, 11);
    g.v16b8$ = "";
    L4 = L4 + 1;
  case 0x0C78:
    if (L4 <= L8) { pc = 0x0564; continue; }
    return;
  default: throw new Error("Sprungziel " + pc);
  }
}
async function P11_0C94() {
  let L4 = 0, Lc = 0;
  let pc = 0;
  for (;;) switch (pc) {
  case 0:
    Lc = g.Spielerzahl;
    L4 = 1;
    pc = 0x0F3E; continue;
  case 0x0CAE:
    KANAL(1);
    g.v16b8$ = LINE_INPUT(1);
    g.A1db0$[L4][1] = LEFT$(g.v16b8$, 11);
    g.A1db0$[L4][2] = MID$(g.v16b8$, 12, 11);
    g.v16b8$ = "";
    KANAL(1);
    g.v16b8$ = LINE_INPUT(1);
    g.A1dc0$[L4][1] = LEFT$(g.v16b8$, 11);
    g.A1dc0$[L4][2] = MID$(g.v16b8$, 12, 11);
    g.A1dc0$[L4][3] = MID$(g.v16b8$, 23, 11);
    g.A1dc0$[L4][4] = MID$(g.v16b8$, 34, 11);
    g.A1dc0$[L4][5] = MID$(g.v16b8$, 45, 11);
    g.A1dc0$[L4][6] = MID$(g.v16b8$, 56, 11);
    g.v16b8$ = "";
    KANAL(1);
    g.v16b8$ = LINE_INPUT(1);
    g.A1dd0$[L4][1] = LEFT$(g.v16b8$, 11);
    g.A1dd0$[L4][2] = MID$(g.v16b8$, 12, 11);
    g.A1dd0$[L4][3] = MID$(g.v16b8$, 23, 11);
    g.A1dd0$[L4][4] = MID$(g.v16b8$, 34, 11);
    g.A1dd0$[L4][5] = MID$(g.v16b8$, 45, 11);
    g.A1dd0$[L4][6] = MID$(g.v16b8$, 56, 11);
    g.v16b8$ = "";
    KANAL(1);
    g.v16b8$ = LINE_INPUT(1);
    g.A1de0$[L4][1] = LEFT$(g.v16b8$, 11);
    g.A1de0$[L4][2] = MID$(g.v16b8$, 12, 11);
    g.A1de0$[L4][3] = MID$(g.v16b8$, 23, 11);
    g.A1de0$[L4][4] = MID$(g.v16b8$, 34, 11);
    g.A1de0$[L4][5] = MID$(g.v16b8$, 45, 11);
    g.A1de0$[L4][6] = MID$(g.v16b8$, 56, 11);
    g.v16b8$ = "";
    L4 = L4 + 1;
  case 0x0F3E:
    if (L4 <= Lc) { pc = 0x0CAE; continue; }
    return;
  default: throw new Error("Sprungziel " + pc);
  }
}
async function P11_0F5A() {
  let L4 = 0, Lc = 0;
  let pc = 0;
  for (;;) switch (pc) {
  case 0:
    Lc = g.Spielerzahl;
    L4 = 1;
    pc = 0x13EB; continue;
  case 0x0F74:
    KANAL(1);
    g.v16b8$ = LINE_INPUT(1);
    g.Torhueter[L4][1][1] = TRUNC(VAL(LEFT$(g.v16b8$, 1)));
    g.Torhueter[L4][2][1] = TRUNC(VAL(MID$(g.v16b8$, 2, 1)));
    g.Verteidiger[L4][1][1] = TRUNC(VAL(MID$(g.v16b8$, 3, 1)));
    g.Verteidiger[L4][2][1] = TRUNC(VAL(MID$(g.v16b8$, 4, 1)));
    g.Verteidiger[L4][3][1] = TRUNC(VAL(MID$(g.v16b8$, 5, 1)));
    g.Verteidiger[L4][4][1] = TRUNC(VAL(MID$(g.v16b8$, 6, 1)));
    g.Verteidiger[L4][5][1] = TRUNC(VAL(MID$(g.v16b8$, 7, 1)));
    g.Verteidiger[L4][6][1] = TRUNC(VAL(MID$(g.v16b8$, 8, 1)));
    g.Mittelfeld[L4][1][1] = TRUNC(VAL(MID$(g.v16b8$, 9, 1)));
    g.Mittelfeld[L4][2][1] = TRUNC(VAL(MID$(g.v16b8$, 10, 1)));
    g.Mittelfeld[L4][3][1] = TRUNC(VAL(MID$(g.v16b8$, 11, 1)));
    g.Mittelfeld[L4][4][1] = TRUNC(VAL(MID$(g.v16b8$, 12, 1)));
    g.Mittelfeld[L4][5][1] = TRUNC(VAL(MID$(g.v16b8$, 13, 1)));
    g.Mittelfeld[L4][6][1] = TRUNC(VAL(MID$(g.v16b8$, 14, 1)));
    g.Stuermer[L4][1][1] = TRUNC(VAL(MID$(g.v16b8$, 15, 1)));
    g.Stuermer[L4][2][1] = TRUNC(VAL(MID$(g.v16b8$, 16, 1)));
    g.Stuermer[L4][3][1] = TRUNC(VAL(MID$(g.v16b8$, 17, 1)));
    g.Stuermer[L4][4][1] = TRUNC(VAL(MID$(g.v16b8$, 18, 1)));
    g.Stuermer[L4][5][1] = TRUNC(VAL(MID$(g.v16b8$, 19, 1)));
    g.Stuermer[L4][6][1] = TRUNC(VAL(MID$(g.v16b8$, 20, 1)));
    g.Trainer[L4][1][1] = TRUNC(VAL(MID$(g.v16b8$, 21, 1)));
    g.v16b8$ = "";
    L4 = L4 + 1;
  case 0x13EB:
    if (L4 <= Lc) { pc = 0x0F74; continue; }
    return;
  default: throw new Error("Sprungziel " + pc);
  }
}
async function P11_1408() {
  let L4 = 0, L8 = 0;
  let pc = 0;
  for (;;) switch (pc) {
  case 0:
    L8 = g.Spielerzahl;
    L4 = 1;
    pc = 0x1825; continue;
  case 0x1420:
    KANAL(1);
    g.v16b8$ = LINE_INPUT(1);
    g.Verteidiger[L4][1][11] = TRUNC(VAL(LEFT$(g.v16b8$, 2)));
    g.Verteidiger[L4][2][11] = TRUNC(VAL(MID$(g.v16b8$, 3, 2)));
    g.Verteidiger[L4][3][11] = TRUNC(VAL(MID$(g.v16b8$, 5, 2)));
    g.Verteidiger[L4][4][11] = TRUNC(VAL(MID$(g.v16b8$, 7, 2)));
    g.Verteidiger[L4][5][11] = TRUNC(VAL(MID$(g.v16b8$, 9, 2)));
    g.Verteidiger[L4][6][11] = TRUNC(VAL(MID$(g.v16b8$, 11, 2)));
    g.v16b8$ = "";
    KANAL(1);
    g.v16b8$ = LINE_INPUT(1);
    g.Mittelfeld[L4][1][11] = TRUNC(VAL(LEFT$(g.v16b8$, 2)));
    g.Mittelfeld[L4][2][11] = TRUNC(VAL(MID$(g.v16b8$, 3, 2)));
    g.Mittelfeld[L4][3][11] = TRUNC(VAL(MID$(g.v16b8$, 5, 2)));
    g.Mittelfeld[L4][4][11] = TRUNC(VAL(MID$(g.v16b8$, 7, 2)));
    g.Mittelfeld[L4][5][11] = TRUNC(VAL(MID$(g.v16b8$, 9, 2)));
    g.Mittelfeld[L4][6][11] = TRUNC(VAL(MID$(g.v16b8$, 11, 2)));
    g.v16b8$ = "";
    KANAL(1);
    g.v16b8$ = LINE_INPUT(1);
    g.Stuermer[L4][1][11] = TRUNC(VAL(LEFT$(g.v16b8$, 2)));
    g.Stuermer[L4][2][11] = TRUNC(VAL(MID$(g.v16b8$, 3, 2)));
    g.Stuermer[L4][3][11] = TRUNC(VAL(MID$(g.v16b8$, 5, 2)));
    g.Stuermer[L4][4][11] = TRUNC(VAL(MID$(g.v16b8$, 7, 2)));
    g.Stuermer[L4][5][11] = TRUNC(VAL(MID$(g.v16b8$, 9, 2)));
    g.Stuermer[L4][6][11] = TRUNC(VAL(MID$(g.v16b8$, 11, 2)));
    g.v16b8$ = "";
    L4 = L4 + 1;
  case 0x1825:
    if (L4 <= L8) { pc = 0x1420; continue; }
    return;
  default: throw new Error("Sprungziel " + pc);
  }
}
async function P11_1842() {
  let L4 = 0;
  let pc = 0;
  for (;;) switch (pc) {
  case 0:
    L4 = g.Spielerzahl;
    g.v138c = 1;
    pc = 0x1CED; continue;
  case 0x1858:
    g.v16b8$ = "";
    KANAL(1);
    g.v16b8$ = LINE_INPUT(1);
    g.Torhueter[g.v138c][1][2] = TRUNC(VAL(LEFT$(g.v16b8$, 1)));
    g.Torhueter[g.v138c][2][2] = TRUNC(VAL(MID$(g.v16b8$, 2, 1)));
    g.v16b8$ = "";
    KANAL(1);
    g.v16b8$ = LINE_INPUT(1);
    g.Verteidiger[g.v138c][1][2] = TRUNC(VAL(LEFT$(g.v16b8$, 1)));
    g.Verteidiger[g.v138c][2][2] = TRUNC(VAL(MID$(g.v16b8$, 2, 1)));
    g.Verteidiger[g.v138c][3][2] = TRUNC(VAL(MID$(g.v16b8$, 3, 1)));
    g.Verteidiger[g.v138c][4][2] = TRUNC(VAL(MID$(g.v16b8$, 4, 1)));
    g.Verteidiger[g.v138c][5][2] = TRUNC(VAL(MID$(g.v16b8$, 5, 1)));
    g.Verteidiger[g.v138c][6][2] = TRUNC(VAL(MID$(g.v16b8$, 6, 1)));
    g.v16b8$ = "";
    KANAL(1);
    g.v16b8$ = LINE_INPUT(1);
    g.Mittelfeld[g.v138c][1][2] = TRUNC(VAL(LEFT$(g.v16b8$, 1)));
    g.Mittelfeld[g.v138c][2][2] = TRUNC(VAL(MID$(g.v16b8$, 2, 1)));
    g.Mittelfeld[g.v138c][3][2] = TRUNC(VAL(MID$(g.v16b8$, 3, 1)));
    g.Mittelfeld[g.v138c][4][2] = TRUNC(VAL(MID$(g.v16b8$, 4, 1)));
    g.Mittelfeld[g.v138c][5][2] = TRUNC(VAL(MID$(g.v16b8$, 5, 1)));
    g.Mittelfeld[g.v138c][6][2] = TRUNC(VAL(MID$(g.v16b8$, 6, 1)));
    g.v16b8$ = "";
    KANAL(1);
    g.v16b8$ = LINE_INPUT(1);
    g.Stuermer[g.v138c][1][2] = TRUNC(VAL(LEFT$(g.v16b8$, 1)));
    g.Stuermer[g.v138c][2][2] = TRUNC(VAL(MID$(g.v16b8$, 2, 1)));
    g.Stuermer[g.v138c][3][2] = TRUNC(VAL(MID$(g.v16b8$, 3, 1)));
    g.Stuermer[g.v138c][4][2] = TRUNC(VAL(MID$(g.v16b8$, 4, 1)));
    g.Stuermer[g.v138c][5][2] = TRUNC(VAL(MID$(g.v16b8$, 5, 1)));
    g.Stuermer[g.v138c][6][2] = TRUNC(VAL(MID$(g.v16b8$, 6, 1)));
    g.v16b8$ = "";
    g.v138c = g.v138c + 1;
  case 0x1CED:
    if (g.v138c <= L4) { pc = 0x1858; continue; }
    return;
  default: throw new Error("Sprungziel " + pc);
  }
}
async function P11_1D0A() {
  let pc = 0;
  for (;;) switch (pc) {
  case 0:
    KANAL(1);
    g.v16b8$ = LINE_INPUT(1);
    g.A1a00[0 + 1] = TRUNC(VAL(LEFT$(g.v16b8$, 1)));
    g.v138c = 2;
    pc = 0x1D9C; continue;
  case 0x1D55:
    g.A1a00[g.v138c] = TRUNC(VAL(MID$(g.v16b8$, g.v138c, 1)));
    g.v138c = g.v138c + 1;
  case 0x1D9C:
    if (g.v138c <= 150) { pc = 0x1D55; continue; }
    g.v16b8$ = "";
    return;
  default: throw new Error("Sprungziel " + pc);
  }
}
async function P11_1DB8() {
  let pc = 0;
  for (;;) switch (pc) {
  case 0:
    KANAL(1);
    g.v16b8$ = LINE_INPUT(1);
    g.A17b0[0 + 1] = TRUNC(VAL(LEFT$(g.v16b8$, 1)));
    g.v138c = 2;
    pc = 0x1E4A; continue;
  case 0x1E03:
    g.A17b0[g.v138c] = TRUNC(VAL(MID$(g.v16b8$, g.v138c, 1)));
    g.v138c = g.v138c + 1;
  case 0x1E4A:
    if (g.v138c <= 120) { pc = 0x1E03; continue; }
    g.v16b8$ = "";
    return;
  default: throw new Error("Sprungziel " + pc);
  }
}
async function P11_1E66() {
  let pc = 0;
  for (;;) switch (pc) {
  case 0:
    g.v138c = 1;
    pc = 0x2077; continue;
  case 0x1E70:
    KANAL(1);
    g.v16b8$ = LINE_INPUT(1);
    g.VereinName$[g.v138c][1] = LEFT$(g.v16b8$, 20);
    g.VereinName$[g.v138c][2] = MID$(g.v16b8$, 21, 20);
    g.VereinName$[g.v138c][3] = MID$(g.v16b8$, 41, 20);
    g.VereinName$[g.v138c][4] = MID$(g.v16b8$, 61, 20);
    g.VereinName$[g.v138c][5] = MID$(g.v16b8$, 81, 20);
    g.VereinName$[g.v138c][6] = MID$(g.v16b8$, 101, 20);
    g.VereinName$[g.v138c][7] = MID$(g.v16b8$, 121, 20);
    g.VereinName$[g.v138c][8] = MID$(g.v16b8$, 141, 20);
    g.v16b8$ = "";
    KANAL(1);
    g.v16b8$ = LINE_INPUT(1);
    g.VereinName$[g.v138c][9] = LEFT$(g.v16b8$, 20);
    g.VereinName$[g.v138c][10] = MID$(g.v16b8$, 21, 20);
    g.VereinName$[g.v138c][11] = MID$(g.v16b8$, 41, 20);
    g.VereinName$[g.v138c][12] = MID$(g.v16b8$, 61, 20);
    g.VereinName$[g.v138c][13] = MID$(g.v16b8$, 81, 20);
    g.VereinName$[g.v138c][14] = MID$(g.v16b8$, 101, 20);
    g.VereinName$[g.v138c][15] = MID$(g.v16b8$, 121, 20);
    g.VereinName$[g.v138c][16] = MID$(g.v16b8$, 141, 20);
    g.v16b8$ = "";
    g.v138c = g.v138c + 1;
  case 0x2077:
    if (g.v138c <= 4) { pc = 0x1E70; continue; }
    return;
  default: throw new Error("Sprungziel " + pc);
  }
}
async function P11_2092() {
  let pc = 0;
  for (;;) switch (pc) {
  case 0:
    g.v138c = 1;
    pc = 0x273B; continue;
  case 0x209C:
    KANAL(1);
    g.v16b8$ = LINE_INPUT(1);
    g.Abwehr[g.v138c][1] = TRUNC(VAL(LEFT$(g.v16b8$, 1)));
    g.Sturm[g.v138c][1] = TRUNC(VAL(MID$(g.v16b8$, 2, 1)));
    g.Abwehr[g.v138c][2] = TRUNC(VAL(MID$(g.v16b8$, 3, 1)));
    g.Sturm[g.v138c][2] = TRUNC(VAL(MID$(g.v16b8$, 4, 1)));
    g.Abwehr[g.v138c][3] = TRUNC(VAL(MID$(g.v16b8$, 5, 1)));
    g.Sturm[g.v138c][3] = TRUNC(VAL(MID$(g.v16b8$, 6, 1)));
    g.Abwehr[g.v138c][4] = TRUNC(VAL(MID$(g.v16b8$, 7, 1)));
    g.Sturm[g.v138c][4] = TRUNC(VAL(MID$(g.v16b8$, 8, 1)));
    g.Abwehr[g.v138c][5] = TRUNC(VAL(MID$(g.v16b8$, 9, 1)));
    g.Sturm[g.v138c][5] = TRUNC(VAL(MID$(g.v16b8$, 10, 1)));
    g.Abwehr[g.v138c][6] = TRUNC(VAL(MID$(g.v16b8$, 11, 1)));
    g.Sturm[g.v138c][6] = TRUNC(VAL(MID$(g.v16b8$, 12, 1)));
    g.Abwehr[g.v138c][7] = TRUNC(VAL(MID$(g.v16b8$, 13, 1)));
    g.Sturm[g.v138c][7] = TRUNC(VAL(MID$(g.v16b8$, 14, 1)));
    g.Abwehr[g.v138c][8] = TRUNC(VAL(MID$(g.v16b8$, 15, 1)));
    g.Sturm[g.v138c][8] = TRUNC(VAL(MID$(g.v16b8$, 16, 1)));
    g.Abwehr[g.v138c][9] = TRUNC(VAL(MID$(g.v16b8$, 17, 1)));
    g.Sturm[g.v138c][9] = TRUNC(VAL(MID$(g.v16b8$, 18, 1)));
    g.Abwehr[g.v138c][10] = TRUNC(VAL(MID$(g.v16b8$, 19, 1)));
    g.Sturm[g.v138c][10] = TRUNC(VAL(MID$(g.v16b8$, 20, 1)));
    g.Abwehr[g.v138c][11] = TRUNC(VAL(MID$(g.v16b8$, 21, 1)));
    g.Sturm[g.v138c][11] = TRUNC(VAL(MID$(g.v16b8$, 22, 1)));
    g.Abwehr[g.v138c][12] = TRUNC(VAL(MID$(g.v16b8$, 23, 1)));
    g.Sturm[g.v138c][12] = TRUNC(VAL(MID$(g.v16b8$, 24, 1)));
    g.Abwehr[g.v138c][13] = TRUNC(VAL(MID$(g.v16b8$, 25, 1)));
    g.Sturm[g.v138c][13] = TRUNC(VAL(MID$(g.v16b8$, 26, 1)));
    g.Abwehr[g.v138c][14] = TRUNC(VAL(MID$(g.v16b8$, 27, 1)));
    g.Sturm[g.v138c][14] = TRUNC(VAL(MID$(g.v16b8$, 28, 1)));
    g.Abwehr[g.v138c][15] = TRUNC(VAL(MID$(g.v16b8$, 29, 1)));
    g.Sturm[g.v138c][15] = TRUNC(VAL(MID$(g.v16b8$, 30, 1)));
    g.Abwehr[g.v138c][16] = TRUNC(VAL(MID$(g.v16b8$, 31, 1)));
    g.Sturm[g.v138c][16] = TRUNC(VAL(MID$(g.v16b8$, 32, 1)));
    g.v16b8$ = "";
    g.v138c = g.v138c + 1;
  case 0x273B:
    if (g.v138c <= 10) { pc = 0x209C; continue; }
    return;
  default: throw new Error("Sprungziel " + pc);
  }
}
async function P11_2756() {
  let pc = 0;
  for (;;) switch (pc) {
  case 0:
    g.v138c = 1;
    pc = 0x2AC2; continue;
  case 0x2760:
    KANAL(1);
    g.v16b8$ = LINE_INPUT(1);
    g.Stadion[g.v138c][1] = TRUNC(VAL(LEFT$(g.v16b8$, 6)));
    g.Stadion[g.v138c][2] = TRUNC(VAL(MID$(g.v16b8$, 7, 6)));
    g.Stadion[g.v138c][3] = TRUNC(VAL(MID$(g.v16b8$, 13, 6)));
    g.Stadion[g.v138c][4] = TRUNC(VAL(MID$(g.v16b8$, 19, 6)));
    g.Stadion[g.v138c][5] = TRUNC(VAL(MID$(g.v16b8$, 25, 6)));
    g.Stadion[g.v138c][6] = TRUNC(VAL(MID$(g.v16b8$, 31, 6)));
    g.Stadion[g.v138c][7] = TRUNC(VAL(MID$(g.v16b8$, 37, 6)));
    g.Stadion[g.v138c][8] = TRUNC(VAL(MID$(g.v16b8$, 43, 6)));
    g.Stadion[g.v138c][9] = TRUNC(VAL(MID$(g.v16b8$, 49, 6)));
    g.Stadion[g.v138c][10] = TRUNC(VAL(MID$(g.v16b8$, 55, 6)));
    g.Stadion[g.v138c][11] = TRUNC(VAL(MID$(g.v16b8$, 61, 6)));
    g.Stadion[g.v138c][12] = TRUNC(VAL(MID$(g.v16b8$, 67, 6)));
    g.Stadion[g.v138c][13] = TRUNC(VAL(MID$(g.v16b8$, 73, 6)));
    g.Stadion[g.v138c][14] = TRUNC(VAL(MID$(g.v16b8$, 79, 6)));
    g.Stadion[g.v138c][15] = TRUNC(VAL(MID$(g.v16b8$, 85, 6)));
    g.Stadion[g.v138c][16] = TRUNC(VAL(MID$(g.v16b8$, 91, 6)));
    g.v16b8$ = "";
    g.v138c = g.v138c + 1;
  case 0x2AC2:
    if (g.v138c <= 2) { pc = 0x2760; continue; }
    return;
  default: throw new Error("Sprungziel " + pc);
  }
}
async function P11_2ADC() {
  let pc = 0;
  for (;;) switch (pc) {
  case 0:
    g.v138c = 1;
    pc = 0x3188; continue;
  case 0x2AE6:
    KANAL(1);
    g.v16b8$ = LINE_INPUT(1);
    g.ZuschauerTag[g.v138c][1] = TRUNC(VAL(LEFT$(g.v16b8$, 7)));
    g.ZuschauerSaison[g.v138c][1] = TRUNC(VAL(MID$(g.v16b8$, 8, 8)));
    g.ZuschauerTag[g.v138c][2] = TRUNC(VAL(MID$(g.v16b8$, 16, 7)));
    g.ZuschauerSaison[g.v138c][2] = TRUNC(VAL(MID$(g.v16b8$, 23, 8)));
    g.ZuschauerTag[g.v138c][3] = TRUNC(VAL(MID$(g.v16b8$, 31, 7)));
    g.ZuschauerSaison[g.v138c][3] = TRUNC(VAL(MID$(g.v16b8$, 38, 8)));
    g.ZuschauerTag[g.v138c][4] = TRUNC(VAL(MID$(g.v16b8$, 46, 7)));
    g.ZuschauerSaison[g.v138c][4] = TRUNC(VAL(MID$(g.v16b8$, 53, 8)));
    g.ZuschauerTag[g.v138c][5] = TRUNC(VAL(MID$(g.v16b8$, 61, 7)));
    g.ZuschauerSaison[g.v138c][5] = TRUNC(VAL(MID$(g.v16b8$, 68, 8)));
    g.ZuschauerTag[g.v138c][6] = TRUNC(VAL(MID$(g.v16b8$, 76, 7)));
    g.ZuschauerSaison[g.v138c][6] = TRUNC(VAL(MID$(g.v16b8$, 83, 8)));
    g.ZuschauerTag[g.v138c][7] = TRUNC(VAL(MID$(g.v16b8$, 91, 7)));
    g.ZuschauerSaison[g.v138c][7] = TRUNC(VAL(MID$(g.v16b8$, 98, 8)));
    g.ZuschauerTag[g.v138c][8] = TRUNC(VAL(MID$(g.v16b8$, 106, 7)));
    g.ZuschauerSaison[g.v138c][8] = TRUNC(VAL(MID$(g.v16b8$, 113, 8)));
    g.ZuschauerTag[g.v138c][9] = TRUNC(VAL(MID$(g.v16b8$, 121, 7)));
    g.ZuschauerSaison[g.v138c][9] = TRUNC(VAL(MID$(g.v16b8$, 128, 8)));
    g.ZuschauerTag[g.v138c][10] = TRUNC(VAL(MID$(g.v16b8$, 136, 7)));
    g.ZuschauerSaison[g.v138c][10] = TRUNC(VAL(MID$(g.v16b8$, 143, 8)));
    g.ZuschauerTag[g.v138c][11] = TRUNC(VAL(MID$(g.v16b8$, 151, 7)));
    g.ZuschauerSaison[g.v138c][11] = TRUNC(VAL(MID$(g.v16b8$, 158, 8)));
    g.ZuschauerTag[g.v138c][12] = TRUNC(VAL(MID$(g.v16b8$, 166, 7)));
    g.ZuschauerSaison[g.v138c][12] = TRUNC(VAL(MID$(g.v16b8$, 173, 8)));
    g.ZuschauerTag[g.v138c][13] = TRUNC(VAL(MID$(g.v16b8$, 181, 7)));
    g.ZuschauerSaison[g.v138c][13] = TRUNC(VAL(MID$(g.v16b8$, 188, 8)));
    g.ZuschauerTag[g.v138c][14] = TRUNC(VAL(MID$(g.v16b8$, 196, 7)));
    g.ZuschauerSaison[g.v138c][14] = TRUNC(VAL(MID$(g.v16b8$, 203, 8)));
    g.ZuschauerTag[g.v138c][15] = TRUNC(VAL(MID$(g.v16b8$, 211, 7)));
    g.ZuschauerSaison[g.v138c][15] = TRUNC(VAL(MID$(g.v16b8$, 218, 8)));
    g.ZuschauerTag[g.v138c][16] = TRUNC(VAL(MID$(g.v16b8$, 226, 7)));
    g.ZuschauerSaison[g.v138c][16] = TRUNC(VAL(MID$(g.v16b8$, 233, 8)));
    g.v16b8$ = "";
    g.v138c = g.v138c + 1;
  case 0x3188:
    if (g.v138c <= 10) { pc = 0x2AE6; continue; }
    return;
  default: throw new Error("Sprungziel " + pc);
  }
}
async function P11_31A2() {
  let pc = 0;
  for (;;) switch (pc) {
  case 0:
    g.v138c = 1;
    pc = 0x350E; continue;
  case 0x31AC:
    KANAL(1);
    g.v16b8$ = LINE_INPUT(1);
    g.Punkte[g.v138c][1] = TRUNC(VAL(LEFT$(g.v16b8$, 2)));
    g.Punkte[g.v138c][2] = TRUNC(VAL(MID$(g.v16b8$, 3, 2)));
    g.Punkte[g.v138c][3] = TRUNC(VAL(MID$(g.v16b8$, 5, 2)));
    g.Punkte[g.v138c][4] = TRUNC(VAL(MID$(g.v16b8$, 7, 2)));
    g.Punkte[g.v138c][5] = TRUNC(VAL(MID$(g.v16b8$, 9, 2)));
    g.Punkte[g.v138c][6] = TRUNC(VAL(MID$(g.v16b8$, 11, 2)));
    g.Punkte[g.v138c][7] = TRUNC(VAL(MID$(g.v16b8$, 13, 2)));
    g.Punkte[g.v138c][8] = TRUNC(VAL(MID$(g.v16b8$, 15, 2)));
    g.Punkte[g.v138c][9] = TRUNC(VAL(MID$(g.v16b8$, 17, 2)));
    g.Punkte[g.v138c][10] = TRUNC(VAL(MID$(g.v16b8$, 19, 2)));
    g.Punkte[g.v138c][11] = TRUNC(VAL(MID$(g.v16b8$, 21, 2)));
    g.Punkte[g.v138c][12] = TRUNC(VAL(MID$(g.v16b8$, 23, 2)));
    g.Punkte[g.v138c][13] = TRUNC(VAL(MID$(g.v16b8$, 25, 2)));
    g.Punkte[g.v138c][14] = TRUNC(VAL(MID$(g.v16b8$, 27, 2)));
    g.Punkte[g.v138c][15] = TRUNC(VAL(MID$(g.v16b8$, 29, 2)));
    g.Punkte[g.v138c][16] = TRUNC(VAL(MID$(g.v16b8$, 31, 2)));
    g.v16b8$ = "";
    g.v138c = g.v138c + 1;
  case 0x350E:
    if (g.v138c <= 4) { pc = 0x31AC; continue; }
    return;
  default: throw new Error("Sprungziel " + pc);
  }
}
async function P11_3528() {
  let pc = 0;
  for (;;) switch (pc) {
  case 0:
    g.v138c = 1;
    pc = 0x3BD4; continue;
  case 0x3532:
    KANAL(1);
    g.v16b8$ = LINE_INPUT(1);
    g.ToreSaison[g.v138c][1] = TRUNC(VAL(LEFT$(g.v16b8$, 3)));
    g.GegentoreSaison[g.v138c][1] = TRUNC(VAL(MID$(g.v16b8$, 4, 3)));
    g.ToreSaison[g.v138c][2] = TRUNC(VAL(MID$(g.v16b8$, 7, 3)));
    g.GegentoreSaison[g.v138c][2] = TRUNC(VAL(MID$(g.v16b8$, 10, 3)));
    g.ToreSaison[g.v138c][3] = TRUNC(VAL(MID$(g.v16b8$, 13, 3)));
    g.GegentoreSaison[g.v138c][3] = TRUNC(VAL(MID$(g.v16b8$, 16, 3)));
    g.ToreSaison[g.v138c][4] = TRUNC(VAL(MID$(g.v16b8$, 19, 3)));
    g.GegentoreSaison[g.v138c][4] = TRUNC(VAL(MID$(g.v16b8$, 22, 3)));
    g.ToreSaison[g.v138c][5] = TRUNC(VAL(MID$(g.v16b8$, 25, 3)));
    g.GegentoreSaison[g.v138c][5] = TRUNC(VAL(MID$(g.v16b8$, 28, 3)));
    g.ToreSaison[g.v138c][6] = TRUNC(VAL(MID$(g.v16b8$, 31, 3)));
    g.GegentoreSaison[g.v138c][6] = TRUNC(VAL(MID$(g.v16b8$, 34, 3)));
    g.ToreSaison[g.v138c][7] = TRUNC(VAL(MID$(g.v16b8$, 37, 3)));
    g.GegentoreSaison[g.v138c][7] = TRUNC(VAL(MID$(g.v16b8$, 40, 3)));
    g.ToreSaison[g.v138c][8] = TRUNC(VAL(MID$(g.v16b8$, 43, 3)));
    g.GegentoreSaison[g.v138c][8] = TRUNC(VAL(MID$(g.v16b8$, 46, 3)));
    g.ToreSaison[g.v138c][9] = TRUNC(VAL(MID$(g.v16b8$, 49, 3)));
    g.GegentoreSaison[g.v138c][9] = TRUNC(VAL(MID$(g.v16b8$, 52, 3)));
    g.ToreSaison[g.v138c][10] = TRUNC(VAL(MID$(g.v16b8$, 55, 3)));
    g.GegentoreSaison[g.v138c][10] = TRUNC(VAL(MID$(g.v16b8$, 58, 3)));
    g.ToreSaison[g.v138c][11] = TRUNC(VAL(MID$(g.v16b8$, 61, 3)));
    g.GegentoreSaison[g.v138c][11] = TRUNC(VAL(MID$(g.v16b8$, 64, 3)));
    g.ToreSaison[g.v138c][12] = TRUNC(VAL(MID$(g.v16b8$, 67, 3)));
    g.GegentoreSaison[g.v138c][12] = TRUNC(VAL(MID$(g.v16b8$, 70, 3)));
    g.ToreSaison[g.v138c][13] = TRUNC(VAL(MID$(g.v16b8$, 73, 3)));
    g.GegentoreSaison[g.v138c][13] = TRUNC(VAL(MID$(g.v16b8$, 76, 3)));
    g.ToreSaison[g.v138c][14] = TRUNC(VAL(MID$(g.v16b8$, 79, 3)));
    g.GegentoreSaison[g.v138c][14] = TRUNC(VAL(MID$(g.v16b8$, 82, 3)));
    g.ToreSaison[g.v138c][15] = TRUNC(VAL(MID$(g.v16b8$, 85, 3)));
    g.GegentoreSaison[g.v138c][15] = TRUNC(VAL(MID$(g.v16b8$, 88, 3)));
    g.ToreSaison[g.v138c][16] = TRUNC(VAL(MID$(g.v16b8$, 91, 3)));
    g.GegentoreSaison[g.v138c][16] = TRUNC(VAL(MID$(g.v16b8$, 94, 3)));
    g.v16b8$ = "";
    g.v138c = g.v138c + 1;
  case 0x3BD4:
    if (g.v138c <= 4) { pc = 0x3532; continue; }
    return;
  default: throw new Error("Sprungziel " + pc);
  }
}
async function P11_3BF0() {
  let pc = 0;
  for (;;) switch (pc) {
  case 0:
    g.v138c = 1;
    pc = 0x429C; continue;
  case 0x3BFA:
    KANAL(1);
    g.v16b8$ = LINE_INPUT(1);
    g.ToreTag[g.v138c][1] = TRUNC(VAL(LEFT$(g.v16b8$, 2)));
    g.GegentoreTag[g.v138c][1] = TRUNC(VAL(MID$(g.v16b8$, 3, 2)));
    g.ToreTag[g.v138c][2] = TRUNC(VAL(MID$(g.v16b8$, 5, 2)));
    g.GegentoreTag[g.v138c][2] = TRUNC(VAL(MID$(g.v16b8$, 7, 2)));
    g.ToreTag[g.v138c][3] = TRUNC(VAL(MID$(g.v16b8$, 9, 2)));
    g.GegentoreTag[g.v138c][3] = TRUNC(VAL(MID$(g.v16b8$, 11, 2)));
    g.ToreTag[g.v138c][4] = TRUNC(VAL(MID$(g.v16b8$, 13, 2)));
    g.GegentoreTag[g.v138c][4] = TRUNC(VAL(MID$(g.v16b8$, 15, 2)));
    g.ToreTag[g.v138c][5] = TRUNC(VAL(MID$(g.v16b8$, 17, 2)));
    g.GegentoreTag[g.v138c][5] = TRUNC(VAL(MID$(g.v16b8$, 19, 2)));
    g.ToreTag[g.v138c][6] = TRUNC(VAL(MID$(g.v16b8$, 21, 2)));
    g.GegentoreTag[g.v138c][6] = TRUNC(VAL(MID$(g.v16b8$, 23, 2)));
    g.ToreTag[g.v138c][7] = TRUNC(VAL(MID$(g.v16b8$, 25, 2)));
    g.GegentoreTag[g.v138c][7] = TRUNC(VAL(MID$(g.v16b8$, 27, 2)));
    g.ToreTag[g.v138c][8] = TRUNC(VAL(MID$(g.v16b8$, 29, 2)));
    g.GegentoreTag[g.v138c][8] = TRUNC(VAL(MID$(g.v16b8$, 31, 2)));
    g.ToreTag[g.v138c][9] = TRUNC(VAL(MID$(g.v16b8$, 33, 2)));
    g.GegentoreTag[g.v138c][9] = TRUNC(VAL(MID$(g.v16b8$, 35, 2)));
    g.ToreTag[g.v138c][10] = TRUNC(VAL(MID$(g.v16b8$, 37, 2)));
    g.GegentoreTag[g.v138c][10] = TRUNC(VAL(MID$(g.v16b8$, 39, 2)));
    g.ToreTag[g.v138c][11] = TRUNC(VAL(MID$(g.v16b8$, 41, 2)));
    g.GegentoreTag[g.v138c][11] = TRUNC(VAL(MID$(g.v16b8$, 43, 2)));
    g.ToreTag[g.v138c][12] = TRUNC(VAL(MID$(g.v16b8$, 45, 2)));
    g.GegentoreTag[g.v138c][12] = TRUNC(VAL(MID$(g.v16b8$, 47, 2)));
    g.ToreTag[g.v138c][13] = TRUNC(VAL(MID$(g.v16b8$, 49, 2)));
    g.GegentoreTag[g.v138c][13] = TRUNC(VAL(MID$(g.v16b8$, 51, 2)));
    g.ToreTag[g.v138c][14] = TRUNC(VAL(MID$(g.v16b8$, 53, 2)));
    g.GegentoreTag[g.v138c][14] = TRUNC(VAL(MID$(g.v16b8$, 55, 2)));
    g.ToreTag[g.v138c][15] = TRUNC(VAL(MID$(g.v16b8$, 57, 2)));
    g.GegentoreTag[g.v138c][15] = TRUNC(VAL(MID$(g.v16b8$, 59, 2)));
    g.ToreTag[g.v138c][16] = TRUNC(VAL(MID$(g.v16b8$, 61, 2)));
    g.GegentoreTag[g.v138c][16] = TRUNC(VAL(MID$(g.v16b8$, 63, 2)));
    g.v16b8$ = "";
    g.v138c = g.v138c + 1;
  case 0x429C:
    if (g.v138c <= 10) { pc = 0x3BFA; continue; }
    return;
  default: throw new Error("Sprungziel " + pc);
  }
}
async function P11_42B6() {
  let L4 = 0, L8 = 0;
  let pc = 0;
  for (;;) switch (pc) {
  case 0:
    L8 = g.Spielerzahl;
    L4 = 1;
    pc = 0x4740; continue;
  case 0x42CE:
    KANAL(1);
    g.v16b8$ = LINE_INPUT(1);
    g.Torhueter[L4][1][3] = TRUNC(VAL(LEFT$(g.v16b8$, 2)));
    g.Torhueter[L4][2][3] = TRUNC(VAL(MID$(g.v16b8$, 3, 2)));
    g.Verteidiger[L4][1][3] = TRUNC(VAL(MID$(g.v16b8$, 5, 2)));
    g.Verteidiger[L4][2][3] = TRUNC(VAL(MID$(g.v16b8$, 7, 2)));
    g.Verteidiger[L4][3][3] = TRUNC(VAL(MID$(g.v16b8$, 9, 2)));
    g.Verteidiger[L4][4][3] = TRUNC(VAL(MID$(g.v16b8$, 11, 2)));
    g.Verteidiger[L4][5][3] = TRUNC(VAL(MID$(g.v16b8$, 13, 2)));
    g.Verteidiger[L4][6][3] = TRUNC(VAL(MID$(g.v16b8$, 15, 2)));
    g.Mittelfeld[L4][1][3] = TRUNC(VAL(MID$(g.v16b8$, 17, 2)));
    g.Mittelfeld[L4][2][3] = TRUNC(VAL(MID$(g.v16b8$, 19, 2)));
    g.Mittelfeld[L4][3][3] = TRUNC(VAL(MID$(g.v16b8$, 21, 2)));
    g.Mittelfeld[L4][4][3] = TRUNC(VAL(MID$(g.v16b8$, 23, 2)));
    g.Mittelfeld[L4][5][3] = TRUNC(VAL(MID$(g.v16b8$, 25, 2)));
    g.Mittelfeld[L4][6][3] = TRUNC(VAL(MID$(g.v16b8$, 27, 2)));
    g.Stuermer[L4][1][3] = TRUNC(VAL(MID$(g.v16b8$, 29, 2)));
    g.Stuermer[L4][2][3] = TRUNC(VAL(MID$(g.v16b8$, 31, 2)));
    g.Stuermer[L4][3][3] = TRUNC(VAL(MID$(g.v16b8$, 33, 2)));
    g.Stuermer[L4][4][3] = TRUNC(VAL(MID$(g.v16b8$, 35, 2)));
    g.Stuermer[L4][5][3] = TRUNC(VAL(MID$(g.v16b8$, 37, 2)));
    g.Stuermer[L4][6][3] = TRUNC(VAL(MID$(g.v16b8$, 39, 2)));
    g.Trainer[L4][1][3] = TRUNC(VAL(MID$(g.v16b8$, 41, 2)));
    L4 = L4 + 1;
  case 0x4740:
    if (L4 <= L8) { pc = 0x42CE; continue; }
    return;
  default: throw new Error("Sprungziel " + pc);
  }
}
async function P11_475C() {
  let L4 = 0, L8 = 0;
  let pc = 0;
  for (;;) switch (pc) {
  case 0:
    L8 = g.Spielerzahl;
    L4 = 1;
    pc = 0x4BB9; continue;
  case 0x4774:
    KANAL(1);
    g.v16b8$ = LINE_INPUT(1);
    g.Torhueter[L4][1][4] = TRUNC(VAL(LEFT$(g.v16b8$, 2)));
    g.Torhueter[L4][2][4] = TRUNC(VAL(MID$(g.v16b8$, 3, 2)));
    g.Verteidiger[L4][1][4] = TRUNC(VAL(MID$(g.v16b8$, 5, 2)));
    g.Verteidiger[L4][2][4] = TRUNC(VAL(MID$(g.v16b8$, 7, 2)));
    g.Verteidiger[L4][3][4] = TRUNC(VAL(MID$(g.v16b8$, 9, 2)));
    g.Verteidiger[L4][4][4] = TRUNC(VAL(MID$(g.v16b8$, 11, 2)));
    g.Verteidiger[L4][5][4] = TRUNC(VAL(MID$(g.v16b8$, 13, 2)));
    g.Verteidiger[L4][6][4] = TRUNC(VAL(MID$(g.v16b8$, 15, 2)));
    g.Mittelfeld[L4][1][4] = TRUNC(VAL(MID$(g.v16b8$, 17, 2)));
    g.Mittelfeld[L4][2][4] = TRUNC(VAL(MID$(g.v16b8$, 19, 2)));
    g.Mittelfeld[L4][3][4] = TRUNC(VAL(MID$(g.v16b8$, 21, 2)));
    g.Mittelfeld[L4][4][4] = TRUNC(VAL(MID$(g.v16b8$, 23, 2)));
    g.Mittelfeld[L4][5][4] = TRUNC(VAL(MID$(g.v16b8$, 25, 2)));
    g.Mittelfeld[L4][6][4] = TRUNC(VAL(MID$(g.v16b8$, 27, 2)));
    g.Stuermer[L4][1][4] = TRUNC(VAL(MID$(g.v16b8$, 29, 2)));
    g.Stuermer[L4][2][4] = TRUNC(VAL(MID$(g.v16b8$, 31, 2)));
    g.Stuermer[L4][3][4] = TRUNC(VAL(MID$(g.v16b8$, 33, 2)));
    g.Stuermer[L4][4][4] = TRUNC(VAL(MID$(g.v16b8$, 35, 2)));
    g.Stuermer[L4][5][4] = TRUNC(VAL(MID$(g.v16b8$, 37, 2)));
    g.Stuermer[L4][6][4] = TRUNC(VAL(MID$(g.v16b8$, 39, 2)));
    g.v16b8$ = "";
    L4 = L4 + 1;
  case 0x4BB9:
    if (L4 <= L8) { pc = 0x4774; continue; }
    return;
  default: throw new Error("Sprungziel " + pc);
  }
}
async function P11_4BD6() {
  let L4 = 0, Lc = 0;
  let pc = 0;
  for (;;) switch (pc) {
  case 0:
    Lc = g.Spielerzahl;
    L4 = 1;
    pc = 0x5032; continue;
  case 0x4BF0:
    KANAL(1);
    g.v16b8$ = LINE_INPUT(1);
    g.Torhueter[L4][1][7] = TRUNC(VAL(LEFT$(g.v16b8$, 1)));
    g.Torhueter[L4][2][7] = TRUNC(VAL(MID$(g.v16b8$, 2, 1)));
    g.Verteidiger[L4][1][7] = TRUNC(VAL(MID$(g.v16b8$, 3, 1)));
    g.Verteidiger[L4][2][7] = TRUNC(VAL(MID$(g.v16b8$, 4, 1)));
    g.Verteidiger[L4][3][7] = TRUNC(VAL(MID$(g.v16b8$, 5, 1)));
    g.Verteidiger[L4][4][7] = TRUNC(VAL(MID$(g.v16b8$, 6, 1)));
    g.Verteidiger[L4][5][7] = TRUNC(VAL(MID$(g.v16b8$, 7, 1)));
    g.Verteidiger[L4][6][7] = TRUNC(VAL(MID$(g.v16b8$, 8, 1)));
    g.Mittelfeld[L4][1][7] = TRUNC(VAL(MID$(g.v16b8$, 9, 1)));
    g.Mittelfeld[L4][2][7] = TRUNC(VAL(MID$(g.v16b8$, 10, 1)));
    g.Mittelfeld[L4][3][7] = TRUNC(VAL(MID$(g.v16b8$, 11, 1)));
    g.Mittelfeld[L4][4][7] = TRUNC(VAL(MID$(g.v16b8$, 12, 1)));
    g.Mittelfeld[L4][5][7] = TRUNC(VAL(MID$(g.v16b8$, 13, 1)));
    g.Mittelfeld[L4][6][7] = TRUNC(VAL(MID$(g.v16b8$, 14, 1)));
    g.Stuermer[L4][1][7] = TRUNC(VAL(MID$(g.v16b8$, 15, 1)));
    g.Stuermer[L4][2][7] = TRUNC(VAL(MID$(g.v16b8$, 16, 1)));
    g.Stuermer[L4][3][7] = TRUNC(VAL(MID$(g.v16b8$, 17, 1)));
    g.Stuermer[L4][4][7] = TRUNC(VAL(MID$(g.v16b8$, 18, 1)));
    g.Stuermer[L4][5][7] = TRUNC(VAL(MID$(g.v16b8$, 19, 1)));
    g.Stuermer[L4][6][7] = TRUNC(VAL(MID$(g.v16b8$, 20, 1)));
    g.v16b8$ = "";
    L4 = L4 + 1;
  case 0x5032:
    if (L4 <= Lc) { pc = 0x4BF0; continue; }
    return;
  default: throw new Error("Sprungziel " + pc);
  }
}
async function P11_504E() {
  let L4 = 0, L8 = 0;
  let pc = 0;
  for (;;) switch (pc) {
  case 0:
    L8 = g.Spielerzahl;
    L4 = 1;
    pc = 0x54AB; continue;
  case 0x5066:
    KANAL(1);
    g.v16b8$ = LINE_INPUT(1);
    g.Torhueter[L4][1][5] = TRUNC(VAL(LEFT$(g.v16b8$, 2)));
    g.Torhueter[L4][2][5] = TRUNC(VAL(MID$(g.v16b8$, 3, 2)));
    g.Verteidiger[L4][1][5] = TRUNC(VAL(MID$(g.v16b8$, 5, 2)));
    g.Verteidiger[L4][2][5] = TRUNC(VAL(MID$(g.v16b8$, 7, 2)));
    g.Verteidiger[L4][3][5] = TRUNC(VAL(MID$(g.v16b8$, 9, 2)));
    g.Verteidiger[L4][4][5] = TRUNC(VAL(MID$(g.v16b8$, 11, 2)));
    g.Verteidiger[L4][5][5] = TRUNC(VAL(MID$(g.v16b8$, 13, 2)));
    g.Verteidiger[L4][6][5] = TRUNC(VAL(MID$(g.v16b8$, 15, 2)));
    g.Mittelfeld[L4][1][5] = TRUNC(VAL(MID$(g.v16b8$, 17, 2)));
    g.Mittelfeld[L4][2][5] = TRUNC(VAL(MID$(g.v16b8$, 19, 2)));
    g.Mittelfeld[L4][3][5] = TRUNC(VAL(MID$(g.v16b8$, 21, 2)));
    g.Mittelfeld[L4][4][5] = TRUNC(VAL(MID$(g.v16b8$, 23, 2)));
    g.Mittelfeld[L4][5][5] = TRUNC(VAL(MID$(g.v16b8$, 25, 2)));
    g.Mittelfeld[L4][6][5] = TRUNC(VAL(MID$(g.v16b8$, 27, 2)));
    g.Stuermer[L4][1][5] = TRUNC(VAL(MID$(g.v16b8$, 29, 2)));
    g.Stuermer[L4][2][5] = TRUNC(VAL(MID$(g.v16b8$, 31, 2)));
    g.Stuermer[L4][3][5] = TRUNC(VAL(MID$(g.v16b8$, 33, 2)));
    g.Stuermer[L4][4][5] = TRUNC(VAL(MID$(g.v16b8$, 35, 2)));
    g.Stuermer[L4][5][5] = TRUNC(VAL(MID$(g.v16b8$, 37, 2)));
    g.Stuermer[L4][6][5] = TRUNC(VAL(MID$(g.v16b8$, 39, 2)));
    g.v16b8$ = "";
    L4 = L4 + 1;
  case 0x54AB:
    if (L4 <= L8) { pc = 0x5066; continue; }
    return;
  default: throw new Error("Sprungziel " + pc);
  }
}
async function P11_54C8() {
  let L4 = 0, L8 = 0;
  let pc = 0;
  for (;;) switch (pc) {
  case 0:
    L8 = g.Spielerzahl;
    L4 = 1;
    pc = 0x595A; continue;
  case 0x54E0:
    KANAL(1);
    g.v16b8$ = LINE_INPUT(1);
    g.Torhueter[L4][1][8] = TRUNC(VAL(LEFT$(g.v16b8$, 3)));
    g.Torhueter[L4][2][8] = TRUNC(VAL(MID$(g.v16b8$, 4, 3)));
    g.Verteidiger[L4][1][8] = TRUNC(VAL(MID$(g.v16b8$, 7, 3)));
    g.Verteidiger[L4][2][8] = TRUNC(VAL(MID$(g.v16b8$, 10, 3)));
    g.Verteidiger[L4][3][8] = TRUNC(VAL(MID$(g.v16b8$, 13, 3)));
    g.Verteidiger[L4][4][8] = TRUNC(VAL(MID$(g.v16b8$, 16, 3)));
    g.Verteidiger[L4][5][8] = TRUNC(VAL(MID$(g.v16b8$, 19, 3)));
    g.Verteidiger[L4][6][8] = TRUNC(VAL(MID$(g.v16b8$, 22, 3)));
    g.Mittelfeld[L4][1][8] = TRUNC(VAL(MID$(g.v16b8$, 25, 3)));
    g.Mittelfeld[L4][2][8] = TRUNC(VAL(MID$(g.v16b8$, 28, 3)));
    g.Mittelfeld[L4][3][8] = TRUNC(VAL(MID$(g.v16b8$, 31, 3)));
    g.Mittelfeld[L4][4][8] = TRUNC(VAL(MID$(g.v16b8$, 34, 3)));
    g.Mittelfeld[L4][5][8] = TRUNC(VAL(MID$(g.v16b8$, 37, 3)));
    g.Mittelfeld[L4][6][8] = TRUNC(VAL(MID$(g.v16b8$, 40, 3)));
    g.Stuermer[L4][1][8] = TRUNC(VAL(MID$(g.v16b8$, 43, 3)));
    g.Stuermer[L4][2][8] = TRUNC(VAL(MID$(g.v16b8$, 46, 3)));
    g.Stuermer[L4][3][8] = TRUNC(VAL(MID$(g.v16b8$, 49, 3)));
    g.Stuermer[L4][4][8] = TRUNC(VAL(MID$(g.v16b8$, 52, 3)));
    g.Stuermer[L4][5][8] = TRUNC(VAL(MID$(g.v16b8$, 55, 3)));
    g.Stuermer[L4][6][8] = TRUNC(VAL(MID$(g.v16b8$, 58, 3)));
    g.Trainer[L4][1][8] = TRUNC(VAL(MID$(g.v16b8$, 61, 3)));
    g.v16b8$ = "";
    L4 = L4 + 1;
  case 0x595A:
    if (L4 <= L8) { pc = 0x54E0; continue; }
    return;
  default: throw new Error("Sprungziel " + pc);
  }
}
async function P11_5976() {
  let L4 = 0, L8 = 0;
  let pc = 0;
  for (;;) switch (pc) {
  case 0:
    L8 = g.Spielerzahl;
    L4 = 1;
    pc = 0x5DD3; continue;
  case 0x598E:
    KANAL(1);
    g.v16b8$ = LINE_INPUT(1);
    g.Torhueter[L4][1][9] = TRUNC(VAL(LEFT$(g.v16b8$, 2)));
    g.Torhueter[L4][2][9] = TRUNC(VAL(MID$(g.v16b8$, 3, 2)));
    g.Verteidiger[L4][1][9] = TRUNC(VAL(MID$(g.v16b8$, 5, 2)));
    g.Verteidiger[L4][2][9] = TRUNC(VAL(MID$(g.v16b8$, 7, 2)));
    g.Verteidiger[L4][3][9] = TRUNC(VAL(MID$(g.v16b8$, 9, 2)));
    g.Verteidiger[L4][4][9] = TRUNC(VAL(MID$(g.v16b8$, 11, 2)));
    g.Verteidiger[L4][5][9] = TRUNC(VAL(MID$(g.v16b8$, 13, 2)));
    g.Verteidiger[L4][6][9] = TRUNC(VAL(MID$(g.v16b8$, 15, 2)));
    g.Mittelfeld[L4][1][9] = TRUNC(VAL(MID$(g.v16b8$, 17, 2)));
    g.Mittelfeld[L4][2][9] = TRUNC(VAL(MID$(g.v16b8$, 19, 2)));
    g.Mittelfeld[L4][3][9] = TRUNC(VAL(MID$(g.v16b8$, 21, 2)));
    g.Mittelfeld[L4][4][9] = TRUNC(VAL(MID$(g.v16b8$, 23, 2)));
    g.Mittelfeld[L4][5][9] = TRUNC(VAL(MID$(g.v16b8$, 25, 2)));
    g.Mittelfeld[L4][6][9] = TRUNC(VAL(MID$(g.v16b8$, 27, 2)));
    g.Stuermer[L4][1][9] = TRUNC(VAL(MID$(g.v16b8$, 29, 2)));
    g.Stuermer[L4][2][9] = TRUNC(VAL(MID$(g.v16b8$, 31, 2)));
    g.Stuermer[L4][3][9] = TRUNC(VAL(MID$(g.v16b8$, 33, 2)));
    g.Stuermer[L4][4][9] = TRUNC(VAL(MID$(g.v16b8$, 35, 2)));
    g.Stuermer[L4][5][9] = TRUNC(VAL(MID$(g.v16b8$, 37, 2)));
    g.Stuermer[L4][6][9] = TRUNC(VAL(MID$(g.v16b8$, 39, 2)));
    g.v16b8$ = "";
    L4 = L4 + 1;
  case 0x5DD3:
    if (L4 <= L8) { pc = 0x598E; continue; }
    return;
  default: throw new Error("Sprungziel " + pc);
  }
}
async function P11_5DF0() {
  let L4 = 0, L8 = 0;
  let pc = 0;
  for (;;) switch (pc) {
  case 0:
    L8 = g.Spielerzahl;
    L4 = 1;
    pc = 0x624D; continue;
  case 0x5E08:
    KANAL(1);
    g.v16b8$ = LINE_INPUT(1);
    g.Torhueter[L4][1][6] = TRUNC(VAL(LEFT$(g.v16b8$, 2)));
    g.Torhueter[L4][2][6] = TRUNC(VAL(MID$(g.v16b8$, 3, 2)));
    g.Verteidiger[L4][1][6] = TRUNC(VAL(MID$(g.v16b8$, 5, 2)));
    g.Verteidiger[L4][2][6] = TRUNC(VAL(MID$(g.v16b8$, 7, 2)));
    g.Verteidiger[L4][3][6] = TRUNC(VAL(MID$(g.v16b8$, 9, 2)));
    g.Verteidiger[L4][4][6] = TRUNC(VAL(MID$(g.v16b8$, 11, 2)));
    g.Verteidiger[L4][5][6] = TRUNC(VAL(MID$(g.v16b8$, 13, 2)));
    g.Verteidiger[L4][6][6] = TRUNC(VAL(MID$(g.v16b8$, 15, 2)));
    g.Mittelfeld[L4][1][6] = TRUNC(VAL(MID$(g.v16b8$, 17, 2)));
    g.Mittelfeld[L4][2][6] = TRUNC(VAL(MID$(g.v16b8$, 19, 2)));
    g.Mittelfeld[L4][3][6] = TRUNC(VAL(MID$(g.v16b8$, 21, 2)));
    g.Mittelfeld[L4][4][6] = TRUNC(VAL(MID$(g.v16b8$, 23, 2)));
    g.Mittelfeld[L4][5][6] = TRUNC(VAL(MID$(g.v16b8$, 25, 2)));
    g.Mittelfeld[L4][6][6] = TRUNC(VAL(MID$(g.v16b8$, 27, 2)));
    g.Stuermer[L4][1][6] = TRUNC(VAL(MID$(g.v16b8$, 29, 2)));
    g.Stuermer[L4][2][6] = TRUNC(VAL(MID$(g.v16b8$, 31, 2)));
    g.Stuermer[L4][3][6] = TRUNC(VAL(MID$(g.v16b8$, 33, 2)));
    g.Stuermer[L4][4][6] = TRUNC(VAL(MID$(g.v16b8$, 35, 2)));
    g.Stuermer[L4][5][6] = TRUNC(VAL(MID$(g.v16b8$, 37, 2)));
    g.Stuermer[L4][6][6] = TRUNC(VAL(MID$(g.v16b8$, 39, 2)));
    g.v16b8$ = "";
    L4 = L4 + 1;
  case 0x624D:
    if (L4 <= L8) { pc = 0x5E08; continue; }
    return;
  default: throw new Error("Sprungziel " + pc);
  }
}
async function P11_626A() {
  let L4 = 0;
  let pc = 0;
  for (;;) switch (pc) {
  case 0:
    L4 = g.Spielerzahl;
    g.v138c = 1;
    pc = 0x6698; continue;
  case 0x6280:
    KANAL(1);
    g.v16b8$ = LINE_INPUT(1);
    g.Verteidiger[g.v138c][1][12] = TRUNC(VAL(LEFT$(g.v16b8$, 3)));
    g.Verteidiger[g.v138c][2][12] = TRUNC(VAL(MID$(g.v16b8$, 4, 3)));
    g.Verteidiger[g.v138c][3][12] = TRUNC(VAL(MID$(g.v16b8$, 7, 3)));
    g.Verteidiger[g.v138c][4][12] = TRUNC(VAL(MID$(g.v16b8$, 10, 3)));
    g.Verteidiger[g.v138c][5][12] = TRUNC(VAL(MID$(g.v16b8$, 13, 3)));
    g.Verteidiger[g.v138c][6][12] = TRUNC(VAL(MID$(g.v16b8$, 16, 3)));
    g.v16b8$ = "";
    KANAL(1);
    g.v16b8$ = LINE_INPUT(1);
    g.Mittelfeld[g.v138c][1][12] = TRUNC(VAL(LEFT$(g.v16b8$, 3)));
    g.Mittelfeld[g.v138c][2][12] = TRUNC(VAL(MID$(g.v16b8$, 4, 3)));
    g.Mittelfeld[g.v138c][3][12] = TRUNC(VAL(MID$(g.v16b8$, 7, 3)));
    g.Mittelfeld[g.v138c][4][12] = TRUNC(VAL(MID$(g.v16b8$, 10, 3)));
    g.Mittelfeld[g.v138c][5][12] = TRUNC(VAL(MID$(g.v16b8$, 13, 3)));
    g.Mittelfeld[g.v138c][6][12] = TRUNC(VAL(MID$(g.v16b8$, 16, 3)));
    g.v16b8$ = "";
    KANAL(1);
    g.v16b8$ = LINE_INPUT(1);
    g.Stuermer[g.v138c][1][12] = TRUNC(VAL(LEFT$(g.v16b8$, 3)));
    g.Stuermer[g.v138c][2][12] = TRUNC(VAL(MID$(g.v16b8$, 4, 3)));
    g.Stuermer[g.v138c][3][12] = TRUNC(VAL(MID$(g.v16b8$, 7, 3)));
    g.Stuermer[g.v138c][4][12] = TRUNC(VAL(MID$(g.v16b8$, 10, 3)));
    g.Stuermer[g.v138c][5][12] = TRUNC(VAL(MID$(g.v16b8$, 13, 3)));
    g.Stuermer[g.v138c][6][12] = TRUNC(VAL(MID$(g.v16b8$, 16, 3)));
    g.v16b8$ = "";
    g.v138c = g.v138c + 1;
  case 0x6698:
    if (g.v138c <= L4) { pc = 0x6280; continue; }
    return;
  default: throw new Error("Sprungziel " + pc);
  }
}
async function P11_66B6() {
  let pc = 0;
  for (;;) switch (pc) {
  case 0:
    g.v138c = 1;
    pc = 0x6A22; continue;
  case 0x66C0:
    KANAL(1);
    g.v16b8$ = LINE_INPUT(1);
    g.A1b30[g.v138c][1] = TRUNC(VAL(LEFT$(g.v16b8$, 2)));
    g.A1b30[g.v138c][2] = TRUNC(VAL(MID$(g.v16b8$, 3, 2)));
    g.A1b30[g.v138c][3] = TRUNC(VAL(MID$(g.v16b8$, 5, 2)));
    g.A1b30[g.v138c][4] = TRUNC(VAL(MID$(g.v16b8$, 7, 2)));
    g.A1b30[g.v138c][5] = TRUNC(VAL(MID$(g.v16b8$, 9, 2)));
    g.A1b30[g.v138c][6] = TRUNC(VAL(MID$(g.v16b8$, 11, 2)));
    g.A1b30[g.v138c][7] = TRUNC(VAL(MID$(g.v16b8$, 13, 2)));
    g.A1b30[g.v138c][8] = TRUNC(VAL(MID$(g.v16b8$, 15, 2)));
    g.A1b30[g.v138c][9] = TRUNC(VAL(MID$(g.v16b8$, 17, 2)));
    g.A1b30[g.v138c][10] = TRUNC(VAL(MID$(g.v16b8$, 19, 2)));
    g.A1b30[g.v138c][11] = TRUNC(VAL(MID$(g.v16b8$, 21, 2)));
    g.A1b30[g.v138c][12] = TRUNC(VAL(MID$(g.v16b8$, 23, 2)));
    g.A1b30[g.v138c][13] = TRUNC(VAL(MID$(g.v16b8$, 25, 2)));
    g.A1b30[g.v138c][14] = TRUNC(VAL(MID$(g.v16b8$, 27, 2)));
    g.A1b30[g.v138c][15] = TRUNC(VAL(MID$(g.v16b8$, 29, 2)));
    g.A1b30[g.v138c][16] = TRUNC(VAL(MID$(g.v16b8$, 31, 2)));
    g.v16b8$ = "";
    g.v138c = g.v138c + 1;
  case 0x6A22:
    if (g.v138c <= 4) { pc = 0x66C0; continue; }
    return;
  default: throw new Error("Sprungziel " + pc);
  }
}
async function P11_6A3C() {
  let L4 = 0, L8 = 0;
  let pc = 0;
  for (;;) switch (pc) {
  case 0:
    L8 = g.Spielerzahl;
    L4 = 1;
    pc = 0x6F01; continue;
  case 0x6A54:
    g.v16b8$ = "";
    KANAL(1);
    g.v16b8$ = LINE_INPUT(1);
    g.Torhueter[L4][1][10] = TRUNC(VAL(LEFT$(g.v16b8$, 1)));
    g.Torhueter[L4][2][10] = TRUNC(VAL(MID$(g.v16b8$, 2, 1)));
    g.v16b8$ = "";
    KANAL(1);
    g.v16b8$ = LINE_INPUT(1);
    g.Verteidiger[L4][1][10] = TRUNC(VAL(LEFT$(g.v16b8$, 1)));
    g.Verteidiger[L4][2][10] = TRUNC(VAL(MID$(g.v16b8$, 2, 1)));
    g.Verteidiger[L4][3][10] = TRUNC(VAL(MID$(g.v16b8$, 3, 1)));
    g.Verteidiger[L4][4][10] = TRUNC(VAL(MID$(g.v16b8$, 4, 1)));
    g.Verteidiger[L4][5][10] = TRUNC(VAL(MID$(g.v16b8$, 5, 1)));
    g.Verteidiger[L4][6][10] = TRUNC(VAL(MID$(g.v16b8$, 6, 1)));
    g.v16b8$ = "";
    KANAL(1);
    g.v16b8$ = LINE_INPUT(1);
    g.Mittelfeld[L4][1][10] = TRUNC(VAL(LEFT$(g.v16b8$, 1)));
    g.Mittelfeld[L4][2][10] = TRUNC(VAL(MID$(g.v16b8$, 2, 1)));
    g.Mittelfeld[L4][3][10] = TRUNC(VAL(MID$(g.v16b8$, 3, 1)));
    g.Mittelfeld[L4][4][10] = TRUNC(VAL(MID$(g.v16b8$, 4, 1)));
    g.Mittelfeld[L4][5][10] = TRUNC(VAL(MID$(g.v16b8$, 5, 1)));
    g.Mittelfeld[L4][6][10] = TRUNC(VAL(MID$(g.v16b8$, 6, 1)));
    g.v16b8$ = "";
    KANAL(1);
    g.v16b8$ = LINE_INPUT(1);
    g.Stuermer[L4][1][10] = TRUNC(VAL(LEFT$(g.v16b8$, 1)));
    g.Stuermer[L4][2][10] = TRUNC(VAL(MID$(g.v16b8$, 2, 1)));
    g.Stuermer[L4][3][10] = TRUNC(VAL(MID$(g.v16b8$, 3, 1)));
    g.Stuermer[L4][4][10] = TRUNC(VAL(MID$(g.v16b8$, 4, 1)));
    g.Stuermer[L4][5][10] = TRUNC(VAL(MID$(g.v16b8$, 5, 1)));
    g.Stuermer[L4][6][10] = TRUNC(VAL(MID$(g.v16b8$, 6, 1)));
    g.Trainer[L4][1][10] = TRUNC(VAL(MID$(g.v16b8$, 7, 1)));
    L4 = L4 + 1;
  case 0x6F01:
    if (L4 <= L8) { pc = 0x6A54; continue; }
    g.v16b8$ = "";
    return;
  default: throw new Error("Sprungziel " + pc);
  }
}
async function P11_6F26() {
  let pc = 0;
  for (;;) switch (pc) {
  case 0:
    g.v138c = 1;
    pc = 0x7292; continue;
  case 0x6F30:
    KANAL(1);
    g.v16b8$ = LINE_INPUT(1);
    g.A1b70[g.v138c][1] = TRUNC(VAL(LEFT$(g.v16b8$, 2)));
    g.A1b70[g.v138c][2] = TRUNC(VAL(MID$(g.v16b8$, 3, 2)));
    g.A1b70[g.v138c][3] = TRUNC(VAL(MID$(g.v16b8$, 5, 2)));
    g.A1b70[g.v138c][4] = TRUNC(VAL(MID$(g.v16b8$, 7, 2)));
    g.A1b70[g.v138c][5] = TRUNC(VAL(MID$(g.v16b8$, 9, 2)));
    g.A1b70[g.v138c][6] = TRUNC(VAL(MID$(g.v16b8$, 11, 2)));
    g.A1b70[g.v138c][7] = TRUNC(VAL(MID$(g.v16b8$, 13, 2)));
    g.A1b70[g.v138c][8] = TRUNC(VAL(MID$(g.v16b8$, 15, 2)));
    g.A1b70[g.v138c][9] = TRUNC(VAL(MID$(g.v16b8$, 17, 2)));
    g.A1b70[g.v138c][10] = TRUNC(VAL(MID$(g.v16b8$, 19, 2)));
    g.A1b70[g.v138c][11] = TRUNC(VAL(MID$(g.v16b8$, 21, 2)));
    g.A1b70[g.v138c][12] = TRUNC(VAL(MID$(g.v16b8$, 23, 2)));
    g.A1b70[g.v138c][13] = TRUNC(VAL(MID$(g.v16b8$, 25, 2)));
    g.A1b70[g.v138c][14] = TRUNC(VAL(MID$(g.v16b8$, 27, 2)));
    g.A1b70[g.v138c][15] = TRUNC(VAL(MID$(g.v16b8$, 29, 2)));
    g.A1b70[g.v138c][16] = TRUNC(VAL(MID$(g.v16b8$, 31, 2)));
    g.v16b8$ = "";
    g.v138c = g.v138c + 1;
  case 0x7292:
    if (g.v138c <= 4) { pc = 0x6F30; continue; }
    return;
  default: throw new Error("Sprungziel " + pc);
  }
}
async function P11_72AC() {
  let L4 = 0, Lc = 0;
  let pc = 0;
  for (;;) switch (pc) {
  case 0:
    Lc = g.Spielerzahl;
    L4 = 1;
    pc = 0x738F; continue;
  case 0x72C6:
    KANAL(1);
    g.v16b8$ = LINE_INPUT(1);
    g.A1c20$[L4][1] = LEFT$(g.v16b8$, 4);
    g.A1c20$[L4][2] = MID$(g.v16b8$, 5, 4);
    g.A1c20$[L4][3] = MID$(g.v16b8$, 9, 4);
    g.A1c20$[L4][4] = MID$(g.v16b8$, 13, 4);
    g.A1c20$[L4][5] = MID$(g.v16b8$, 17, 4);
    g.A1c20$[L4][6] = MID$(g.v16b8$, 21, 4);
    g.v16b8$ = "";
    L4 = L4 + 1;
  case 0x738F:
    if (L4 <= Lc) { pc = 0x72C6; continue; }
    return;
  default: throw new Error("Sprungziel " + pc);
  }
}
async function P11_73AC() {
  let L4 = 0, Lc = 0;
  let pc = 0;
  for (;;) switch (pc) {
  case 0:
    Lc = g.Spielerzahl;
    L4 = 1;
    pc = 0x762C; continue;
  case 0x73C6:
    KANAL(1);
    g.v16b8$ = LINE_INPUT(1);
    g.A1d80$[L4][1] = LEFT$(g.v16b8$, 15);
    g.A1d80$[L4][2] = MID$(g.v16b8$, 16, 15);
    g.A1d80$[L4][3] = MID$(g.v16b8$, 31, 15);
    g.A1d80$[L4][4] = MID$(g.v16b8$, 46, 15);
    g.A1d80$[L4][5] = MID$(g.v16b8$, 61, 15);
    g.A1d80$[L4][6] = MID$(g.v16b8$, 76, 15);
    g.A1d80$[L4][7] = MID$(g.v16b8$, 91, 15);
    g.A1d80$[L4][8] = MID$(g.v16b8$, 106, 15);
    g.A1d80$[L4][9] = MID$(g.v16b8$, 121, 15);
    g.A1d80$[L4][10] = MID$(g.v16b8$, 136, 15);
    g.v16b8$ = "";
    KANAL(1);
    g.v16b8$ = LINE_INPUT(1);
    g.A1d80$[L4][11] = LEFT$(g.v16b8$, 15);
    g.A1d80$[L4][12] = MID$(g.v16b8$, 16, 15);
    g.A1d80$[L4][13] = MID$(g.v16b8$, 31, 15);
    g.A1d80$[L4][14] = MID$(g.v16b8$, 46, 15);
    g.A1d80$[L4][15] = MID$(g.v16b8$, 61, 15);
    g.A1d80$[L4][16] = MID$(g.v16b8$, 76, 15);
    g.A1d80$[L4][17] = MID$(g.v16b8$, 91, 15);
    g.A1d80$[L4][18] = MID$(g.v16b8$, 106, 15);
    g.A1d80$[L4][19] = MID$(g.v16b8$, 121, 15);
    g.A1d80$[L4][20] = MID$(g.v16b8$, 136, 15);
    g.v16b8$ = "";
    L4 = L4 + 1;
  case 0x762C:
    if (L4 <= Lc) { pc = 0x73C6; continue; }
    return;
  default: throw new Error("Sprungziel " + pc);
  }
}
async function P11_7648() {
  let L2 = 0, L4 = 0;
  let pc = 0;
  for (;;) switch (pc) {
  case 0:
    KANAL(1);
    g.v16b8$ = LINE_INPUT(1);
    g.DFBPaarung$[1] = LEFT$(g.v16b8$, 3);
    L4 = 2;
    pc = 0x76AD; continue;
  case 0x767B:
    g.DFBPaarung$[L4] = MID$(g.v16b8$, (((L4 + L4) + L4) - 1) - 1, 3);
    L4 = L4 + 1;
  case 0x76AD:
    if (L4 <= 64) { pc = 0x767B; continue; }
    g.v16b8$ = "";
    L4 = 0;
    L2 = 0;
    return;
  default: throw new Error("Sprungziel " + pc);
  }
}
async function P11_76D0() {
  let pc = 0;
  for (;;) switch (pc) {
  case 0:
    g.v138c = 1;
    pc = 0x7A39; continue;
  case 0x76DA:
    KANAL(1);
    g.v16b8$ = LINE_INPUT(1);
    g.DFBDabei[g.v138c][1] = TRUNC(VAL(LEFT$(g.v16b8$, 1)));
    g.DFBDabei[g.v138c][2] = TRUNC(VAL(MID$(g.v16b8$, 2, 1)));
    g.DFBDabei[g.v138c][3] = TRUNC(VAL(MID$(g.v16b8$, 3, 1)));
    g.DFBDabei[g.v138c][4] = TRUNC(VAL(MID$(g.v16b8$, 4, 1)));
    g.DFBDabei[g.v138c][5] = TRUNC(VAL(MID$(g.v16b8$, 5, 1)));
    g.DFBDabei[g.v138c][6] = TRUNC(VAL(MID$(g.v16b8$, 6, 1)));
    g.DFBDabei[g.v138c][7] = TRUNC(VAL(MID$(g.v16b8$, 7, 1)));
    g.DFBDabei[g.v138c][8] = TRUNC(VAL(MID$(g.v16b8$, 8, 1)));
    g.DFBDabei[g.v138c][9] = TRUNC(VAL(MID$(g.v16b8$, 9, 1)));
    g.DFBDabei[g.v138c][10] = TRUNC(VAL(MID$(g.v16b8$, 10, 1)));
    g.DFBDabei[g.v138c][11] = TRUNC(VAL(MID$(g.v16b8$, 11, 1)));
    g.DFBDabei[g.v138c][12] = TRUNC(VAL(MID$(g.v16b8$, 12, 1)));
    g.DFBDabei[g.v138c][13] = TRUNC(VAL(MID$(g.v16b8$, 13, 1)));
    g.DFBDabei[g.v138c][14] = TRUNC(VAL(MID$(g.v16b8$, 14, 1)));
    g.DFBDabei[g.v138c][15] = TRUNC(VAL(MID$(g.v16b8$, 15, 1)));
    g.DFBDabei[g.v138c][16] = TRUNC(VAL(MID$(g.v16b8$, 16, 1)));
    g.v16b8$ = "";
    g.v138c = g.v138c + 1;
  case 0x7A39:
    if (g.v138c <= 4) { pc = 0x76DA; continue; }
    return;
  default: throw new Error("Sprungziel " + pc);
  }
}
async function P11_7A54() {
  let L4 = 0;
  let pc = 0;
  for (;;) switch (pc) {
  case 0:
    L4 = g.Spielerzahl;
    g.v138c = 1;
    pc = 0x7AC1; continue;
  case 0x7A69:
    KANAL(1);
    g.v16b8$ = LINE_INPUT(1);
    g.A1d70$[g.v138c][1] = LEFT$(g.v16b8$, 20);
    g.A1d70$[g.v138c][2] = RIGHT$(g.v16b8$, 20);
    g.v16b8$ = "";
    g.v138c = g.v138c + 1;
  case 0x7AC1:
    if (g.v138c <= L4) { pc = 0x7A69; continue; }
    return;
  default: throw new Error("Sprungziel " + pc);
  }
}
async function P12_0000() {
  let pc = 0;
  for (;;) switch (pc) {
  case 0:
    g.v138c = 1;
    pc = 0x036C; continue;
  case 0x000A:
    KANAL(1);
    g.v16b8$ = LINE_INPUT(1);
    g.A1a90[g.v138c][1] = TRUNC(VAL(LEFT$(g.v16b8$, 2)));
    g.A1a90[g.v138c][2] = TRUNC(VAL(MID$(g.v16b8$, 3, 2)));
    g.A1a90[g.v138c][3] = TRUNC(VAL(MID$(g.v16b8$, 5, 2)));
    g.A1a90[g.v138c][4] = TRUNC(VAL(MID$(g.v16b8$, 7, 2)));
    g.A1a90[g.v138c][5] = TRUNC(VAL(MID$(g.v16b8$, 9, 2)));
    g.A1a90[g.v138c][6] = TRUNC(VAL(MID$(g.v16b8$, 11, 2)));
    g.A1a90[g.v138c][7] = TRUNC(VAL(MID$(g.v16b8$, 13, 2)));
    g.A1a90[g.v138c][8] = TRUNC(VAL(MID$(g.v16b8$, 15, 2)));
    g.A1a90[g.v138c][9] = TRUNC(VAL(MID$(g.v16b8$, 17, 2)));
    g.A1a90[g.v138c][10] = TRUNC(VAL(MID$(g.v16b8$, 19, 2)));
    g.A1a90[g.v138c][11] = TRUNC(VAL(MID$(g.v16b8$, 21, 2)));
    g.A1a90[g.v138c][12] = TRUNC(VAL(MID$(g.v16b8$, 23, 2)));
    g.A1a90[g.v138c][13] = TRUNC(VAL(MID$(g.v16b8$, 25, 2)));
    g.A1a90[g.v138c][14] = TRUNC(VAL(MID$(g.v16b8$, 27, 2)));
    g.A1a90[g.v138c][15] = TRUNC(VAL(MID$(g.v16b8$, 29, 2)));
    g.A1a90[g.v138c][16] = TRUNC(VAL(MID$(g.v16b8$, 31, 2)));
    g.v16b8$ = "";
    g.v138c = g.v138c + 1;
  case 0x036C:
    if (g.v138c <= 4) { pc = 0x000A; continue; }
    return;
  default: throw new Error("Sprungziel " + pc);
  }
}
async function P12_0386() {
  let pc = 0;
  for (;;) switch (pc) {
  case 0:
    g.v138c = 1;
    pc = 0x06F2; continue;
  case 0x0390:
    KANAL(1);
    g.v16b8$ = LINE_INPUT(1);
    g.A1b40[g.v138c][1] = TRUNC(VAL(LEFT$(g.v16b8$, 2)));
    g.A1b40[g.v138c][2] = TRUNC(VAL(MID$(g.v16b8$, 3, 2)));
    g.A1b40[g.v138c][3] = TRUNC(VAL(MID$(g.v16b8$, 5, 2)));
    g.A1b40[g.v138c][4] = TRUNC(VAL(MID$(g.v16b8$, 7, 2)));
    g.A1b40[g.v138c][5] = TRUNC(VAL(MID$(g.v16b8$, 9, 2)));
    g.A1b40[g.v138c][6] = TRUNC(VAL(MID$(g.v16b8$, 11, 2)));
    g.A1b40[g.v138c][7] = TRUNC(VAL(MID$(g.v16b8$, 13, 2)));
    g.A1b40[g.v138c][8] = TRUNC(VAL(MID$(g.v16b8$, 15, 2)));
    g.A1b40[g.v138c][9] = TRUNC(VAL(MID$(g.v16b8$, 17, 2)));
    g.A1b40[g.v138c][10] = TRUNC(VAL(MID$(g.v16b8$, 19, 2)));
    g.A1b40[g.v138c][11] = TRUNC(VAL(MID$(g.v16b8$, 21, 2)));
    g.A1b40[g.v138c][12] = TRUNC(VAL(MID$(g.v16b8$, 23, 2)));
    g.A1b40[g.v138c][13] = TRUNC(VAL(MID$(g.v16b8$, 25, 2)));
    g.A1b40[g.v138c][14] = TRUNC(VAL(MID$(g.v16b8$, 27, 2)));
    g.A1b40[g.v138c][15] = TRUNC(VAL(MID$(g.v16b8$, 29, 2)));
    g.A1b40[g.v138c][16] = TRUNC(VAL(MID$(g.v16b8$, 31, 2)));
    g.v16b8$ = "";
    g.v138c = g.v138c + 1;
  case 0x06F2:
    if (g.v138c <= 2) { pc = 0x0390; continue; }
    return;
  default: throw new Error("Sprungziel " + pc);
  }
}
async function P12_070C() {
  let pc = 0;
  for (;;) switch (pc) {
  case 0:
    g.v138c = 1;
    pc = 0x0A75; continue;
  case 0x0716:
    KANAL(1);
    g.v16b8$ = LINE_INPUT(1);
    g.EuropaDabei[g.v138c][1] = TRUNC(VAL(LEFT$(g.v16b8$, 1)));
    g.EuropaDabei[g.v138c][2] = TRUNC(VAL(MID$(g.v16b8$, 2, 1)));
    g.EuropaDabei[g.v138c][3] = TRUNC(VAL(MID$(g.v16b8$, 3, 1)));
    g.EuropaDabei[g.v138c][4] = TRUNC(VAL(MID$(g.v16b8$, 4, 1)));
    g.EuropaDabei[g.v138c][5] = TRUNC(VAL(MID$(g.v16b8$, 5, 1)));
    g.EuropaDabei[g.v138c][6] = TRUNC(VAL(MID$(g.v16b8$, 6, 1)));
    g.EuropaDabei[g.v138c][7] = TRUNC(VAL(MID$(g.v16b8$, 7, 1)));
    g.EuropaDabei[g.v138c][8] = TRUNC(VAL(MID$(g.v16b8$, 8, 1)));
    g.EuropaDabei[g.v138c][9] = TRUNC(VAL(MID$(g.v16b8$, 9, 1)));
    g.EuropaDabei[g.v138c][10] = TRUNC(VAL(MID$(g.v16b8$, 10, 1)));
    g.EuropaDabei[g.v138c][11] = TRUNC(VAL(MID$(g.v16b8$, 11, 1)));
    g.EuropaDabei[g.v138c][12] = TRUNC(VAL(MID$(g.v16b8$, 12, 1)));
    g.EuropaDabei[g.v138c][13] = TRUNC(VAL(MID$(g.v16b8$, 13, 1)));
    g.EuropaDabei[g.v138c][14] = TRUNC(VAL(MID$(g.v16b8$, 14, 1)));
    g.EuropaDabei[g.v138c][15] = TRUNC(VAL(MID$(g.v16b8$, 15, 1)));
    g.EuropaDabei[g.v138c][16] = TRUNC(VAL(MID$(g.v16b8$, 16, 1)));
    g.v16b8$ = "";
    g.v138c = g.v138c + 1;
  case 0x0A75:
    if (g.v138c <= 8) { pc = 0x0716; continue; }
    return;
  default: throw new Error("Sprungziel " + pc);
  }
}
async function P12_0A90() {
  let L2 = 0, L4 = 0;
  let pc = 0;
  for (;;) switch (pc) {
  case 0:
    KANAL(1);
    g.v16b8$ = LINE_INPUT(1);
    g.EuropaPaarung$[1] = LEFT$(g.v16b8$, 3);
    L4 = 2;
    pc = 0x0AF5; continue;
  case 0x0AC3:
    g.EuropaPaarung$[L4] = MID$(g.v16b8$, (((L4 + L4) + L4) - 1) - 1, 3);
    L4 = L4 + 1;
  case 0x0AF5:
    if (L4 <= 64) { pc = 0x0AC3; continue; }
    g.v16b8$ = "";
    L4 = 0;
    L2 = 0;
    return;
  default: throw new Error("Sprungziel " + pc);
  }
}
async function P12_0B18() {
  let L4 = 0;
  let pc = 0;
  for (;;) switch (pc) {
  case 0:
    L4 = g.Spielerzahl;
    g.v138c = 1;
    pc = 0x0B85; continue;
  case 0x0B2D:
    KANAL(1);
    g.v16b8$ = LINE_INPUT(1);
    g.A1d90$[g.v138c][1] = LEFT$(g.v16b8$, 20);
    g.A1d90$[g.v138c][2] = RIGHT$(g.v16b8$, 20);
    g.v16b8$ = "";
    g.v138c = g.v138c + 1;
  case 0x0B85:
    if (g.v138c <= L4) { pc = 0x0B2D; continue; }
    return;
  default: throw new Error("Sprungziel " + pc);
  }
}
async function P12_0B9C() {
  let pc = 0;
  for (;;) switch (pc) {
  case 0:
    g.v138c = 1;
    pc = 0x0F08; continue;
  case 0x0BA6:
    KANAL(1);
    g.v16b8$ = LINE_INPUT(1);
    g.A1b50[g.v138c][1] = TRUNC(VAL(LEFT$(g.v16b8$, 2)));
    g.A1b50[g.v138c][2] = TRUNC(VAL(MID$(g.v16b8$, 3, 2)));
    g.A1b50[g.v138c][3] = TRUNC(VAL(MID$(g.v16b8$, 5, 2)));
    g.A1b50[g.v138c][4] = TRUNC(VAL(MID$(g.v16b8$, 7, 2)));
    g.A1b50[g.v138c][5] = TRUNC(VAL(MID$(g.v16b8$, 9, 2)));
    g.A1b50[g.v138c][6] = TRUNC(VAL(MID$(g.v16b8$, 11, 2)));
    g.A1b50[g.v138c][7] = TRUNC(VAL(MID$(g.v16b8$, 13, 2)));
    g.A1b50[g.v138c][8] = TRUNC(VAL(MID$(g.v16b8$, 15, 2)));
    g.A1b50[g.v138c][9] = TRUNC(VAL(MID$(g.v16b8$, 17, 2)));
    g.A1b50[g.v138c][10] = TRUNC(VAL(MID$(g.v16b8$, 19, 2)));
    g.A1b50[g.v138c][11] = TRUNC(VAL(MID$(g.v16b8$, 21, 2)));
    g.A1b50[g.v138c][12] = TRUNC(VAL(MID$(g.v16b8$, 23, 2)));
    g.A1b50[g.v138c][13] = TRUNC(VAL(MID$(g.v16b8$, 25, 2)));
    g.A1b50[g.v138c][14] = TRUNC(VAL(MID$(g.v16b8$, 27, 2)));
    g.A1b50[g.v138c][15] = TRUNC(VAL(MID$(g.v16b8$, 29, 2)));
    g.A1b50[g.v138c][16] = TRUNC(VAL(MID$(g.v16b8$, 31, 2)));
    g.v16b8$ = "";
    g.v138c = g.v138c + 1;
  case 0x0F08:
    if (g.v138c <= 2) { pc = 0x0BA6; continue; }
    return;
  default: throw new Error("Sprungziel " + pc);
  }
}
async function P12_0F22() {
  let pc = 0;
  for (;;) switch (pc) {
  case 0:
    g.v138c = 1;
    pc = 0x128E; continue;
  case 0x0F2C:
    KANAL(1);
    g.v16b8$ = LINE_INPUT(1);
    g.A1aa0[g.v138c][1] = TRUNC(VAL(LEFT$(g.v16b8$, 2)));
    g.A1aa0[g.v138c][2] = TRUNC(VAL(MID$(g.v16b8$, 3, 2)));
    g.A1aa0[g.v138c][3] = TRUNC(VAL(MID$(g.v16b8$, 5, 2)));
    g.A1aa0[g.v138c][4] = TRUNC(VAL(MID$(g.v16b8$, 7, 2)));
    g.A1aa0[g.v138c][5] = TRUNC(VAL(MID$(g.v16b8$, 9, 2)));
    g.A1aa0[g.v138c][6] = TRUNC(VAL(MID$(g.v16b8$, 11, 2)));
    g.A1aa0[g.v138c][7] = TRUNC(VAL(MID$(g.v16b8$, 13, 2)));
    g.A1aa0[g.v138c][8] = TRUNC(VAL(MID$(g.v16b8$, 15, 2)));
    g.A1aa0[g.v138c][9] = TRUNC(VAL(MID$(g.v16b8$, 17, 2)));
    g.A1aa0[g.v138c][10] = TRUNC(VAL(MID$(g.v16b8$, 19, 2)));
    g.A1aa0[g.v138c][11] = TRUNC(VAL(MID$(g.v16b8$, 21, 2)));
    g.A1aa0[g.v138c][12] = TRUNC(VAL(MID$(g.v16b8$, 23, 2)));
    g.A1aa0[g.v138c][13] = TRUNC(VAL(MID$(g.v16b8$, 25, 2)));
    g.A1aa0[g.v138c][14] = TRUNC(VAL(MID$(g.v16b8$, 27, 2)));
    g.A1aa0[g.v138c][15] = TRUNC(VAL(MID$(g.v16b8$, 29, 2)));
    g.A1aa0[g.v138c][16] = TRUNC(VAL(MID$(g.v16b8$, 31, 2)));
    g.v16b8$ = "";
    g.v138c = g.v138c + 1;
  case 0x128E:
    if (g.v138c <= 8) { pc = 0x0F2C; continue; }
    return;
  default: throw new Error("Sprungziel " + pc);
  }
}
async function P12_12A8() {
  let pc = 0;
  for (;;) switch (pc) {
  case 0:
    g.v138c = 1;
    pc = 0x14A4; continue;
  case 0x12B2:
    KANAL(1);
    g.v16b8$ = LINE_INPUT(1);
    g.System$[g.v138c][1] = LEFT$(g.v16b8$, 3);
    g.System$[g.v138c][2] = MID$(g.v16b8$, 4, 3);
    g.System$[g.v138c][3] = MID$(g.v16b8$, 7, 3);
    g.System$[g.v138c][4] = MID$(g.v16b8$, 10, 3);
    g.System$[g.v138c][5] = MID$(g.v16b8$, 13, 3);
    g.System$[g.v138c][6] = MID$(g.v16b8$, 16, 3);
    g.System$[g.v138c][7] = MID$(g.v16b8$, 19, 3);
    g.System$[g.v138c][8] = MID$(g.v16b8$, 22, 3);
    g.System$[g.v138c][9] = MID$(g.v16b8$, 25, 3);
    g.System$[g.v138c][10] = MID$(g.v16b8$, 28, 3);
    g.System$[g.v138c][11] = MID$(g.v16b8$, 31, 3);
    g.System$[g.v138c][12] = MID$(g.v16b8$, 34, 3);
    g.System$[g.v138c][13] = MID$(g.v16b8$, 37, 3);
    g.System$[g.v138c][14] = MID$(g.v16b8$, 40, 3);
    g.System$[g.v138c][15] = MID$(g.v16b8$, 43, 3);
    g.System$[g.v138c][16] = MID$(g.v16b8$, 46, 3);
    g.v16b8$ = "";
    g.v138c = g.v138c + 1;
  case 0x14A4:
    if (g.v138c <= 10) { pc = 0x12B2; continue; }
    return;
  default: throw new Error("Sprungziel " + pc);
  }
}
async function P12_14BE() {
  let pc = 0;
  for (;;) switch (pc) {
  case 0:
    g.v138c = 1;
    pc = 0x1827; continue;
  case 0x14C8:
    KANAL(1);
    g.v16b8$ = LINE_INPUT(1);
    g.WeltDabei[g.v138c][1] = TRUNC(VAL(LEFT$(g.v16b8$, 1)));
    g.WeltDabei[g.v138c][2] = TRUNC(VAL(MID$(g.v16b8$, 2, 1)));
    g.WeltDabei[g.v138c][3] = TRUNC(VAL(MID$(g.v16b8$, 3, 1)));
    g.WeltDabei[g.v138c][4] = TRUNC(VAL(MID$(g.v16b8$, 4, 1)));
    g.WeltDabei[g.v138c][5] = TRUNC(VAL(MID$(g.v16b8$, 5, 1)));
    g.WeltDabei[g.v138c][6] = TRUNC(VAL(MID$(g.v16b8$, 6, 1)));
    g.WeltDabei[g.v138c][7] = TRUNC(VAL(MID$(g.v16b8$, 7, 1)));
    g.WeltDabei[g.v138c][8] = TRUNC(VAL(MID$(g.v16b8$, 8, 1)));
    g.WeltDabei[g.v138c][9] = TRUNC(VAL(MID$(g.v16b8$, 9, 1)));
    g.WeltDabei[g.v138c][10] = TRUNC(VAL(MID$(g.v16b8$, 10, 1)));
    g.WeltDabei[g.v138c][11] = TRUNC(VAL(MID$(g.v16b8$, 11, 1)));
    g.WeltDabei[g.v138c][12] = TRUNC(VAL(MID$(g.v16b8$, 12, 1)));
    g.WeltDabei[g.v138c][13] = TRUNC(VAL(MID$(g.v16b8$, 13, 1)));
    g.WeltDabei[g.v138c][14] = TRUNC(VAL(MID$(g.v16b8$, 14, 1)));
    g.WeltDabei[g.v138c][15] = TRUNC(VAL(MID$(g.v16b8$, 15, 1)));
    g.WeltDabei[g.v138c][16] = TRUNC(VAL(MID$(g.v16b8$, 16, 1)));
    g.v16b8$ = "";
    g.v138c = g.v138c + 1;
  case 0x1827:
    if (g.v138c <= 10) { pc = 0x14C8; continue; }
    return;
  default: throw new Error("Sprungziel " + pc);
  }
}
async function P12_1842() {
  let L2 = 0, L4 = 0, L6 = 0, L8 = 0;
  let pc = 0;
  for (;;) switch (pc) {
  case 0:
    KANAL(1);
    g.v16b8$ = LINE_INPUT(1);
    g.WeltPaarung$[1] = LEFT$(g.v16b8$, 4);
    L4 = 2;
    pc = 0x18A8; continue;
  case 0x1877:
    g.WeltPaarung$[L4] = MID$(g.v16b8$, ((L4 + L4) + (L4 + L4)) - 3, 4);
    L4 = L4 + 1;
  case 0x18A8:
    if (L4 <= 32) { pc = 0x1877; continue; }
    g.v16b8$ = "";
    L4 = 0;
    L2 = 0;
    L8 = 0;
    L6 = 0;
    KANAL(1);
    g.v16b8$ = LINE_INPUT(1);
    g.WeltPaarung$[33] = LEFT$(g.v16b8$, 4);
    L8 = 1;
    L6 = 0;
    L4 = 34;
    pc = 0x193E; continue;
  case 0x1905:
    L8 = L8 + 1;
    if ((L8 + 1) !== 0) { pc = 0x190D; continue; }
    L6 = L6 + 1;
  case 0x190D:
    g.WeltPaarung$[L4] = MID$(g.v16b8$, ((L8 + L8) + (L8 + L8)) - 3, 4);
    L4 = L4 + 1;
  case 0x193E:
    if (L4 <= 64) { pc = 0x1905; continue; }
    g.v16b8$ = "";
    L4 = 0;
    L2 = 0;
    L8 = 0;
    L6 = 0;
    return;
  default: throw new Error("Sprungziel " + pc);
  }
}
async function P12_1968() {
  let L4 = 0;
  let pc = 0;
  for (;;) switch (pc) {
  case 0:
    L4 = g.Spielerzahl;
    g.v138c = 1;
    pc = 0x19D5; continue;
  case 0x197D:
    KANAL(1);
    g.v16b8$ = LINE_INPUT(1);
    g.A1da0$[g.v138c][1] = LEFT$(g.v16b8$, 20);
    g.A1da0$[g.v138c][2] = RIGHT$(g.v16b8$, 20);
    g.v16b8$ = "";
    g.v138c = g.v138c + 1;
  case 0x19D5:
    if (g.v138c <= L4) { pc = 0x197D; continue; }
    return;
  default: throw new Error("Sprungziel " + pc);
  }
}
async function P12_19EC() {
  let pc = 0;
  for (;;) switch (pc) {
  case 0:
    g.v138c = 1;
    pc = 0x1D58; continue;
  case 0x19F6:
    KANAL(1);
    g.v16b8$ = LINE_INPUT(1);
    g.A1ab0[g.v138c][1] = TRUNC(VAL(LEFT$(g.v16b8$, 2)));
    g.A1ab0[g.v138c][2] = TRUNC(VAL(MID$(g.v16b8$, 3, 2)));
    g.A1ab0[g.v138c][3] = TRUNC(VAL(MID$(g.v16b8$, 5, 2)));
    g.A1ab0[g.v138c][4] = TRUNC(VAL(MID$(g.v16b8$, 7, 2)));
    g.A1ab0[g.v138c][5] = TRUNC(VAL(MID$(g.v16b8$, 9, 2)));
    g.A1ab0[g.v138c][6] = TRUNC(VAL(MID$(g.v16b8$, 11, 2)));
    g.A1ab0[g.v138c][7] = TRUNC(VAL(MID$(g.v16b8$, 13, 2)));
    g.A1ab0[g.v138c][8] = TRUNC(VAL(MID$(g.v16b8$, 15, 2)));
    g.A1ab0[g.v138c][9] = TRUNC(VAL(MID$(g.v16b8$, 17, 2)));
    g.A1ab0[g.v138c][10] = TRUNC(VAL(MID$(g.v16b8$, 19, 2)));
    g.A1ab0[g.v138c][11] = TRUNC(VAL(MID$(g.v16b8$, 21, 2)));
    g.A1ab0[g.v138c][12] = TRUNC(VAL(MID$(g.v16b8$, 23, 2)));
    g.A1ab0[g.v138c][13] = TRUNC(VAL(MID$(g.v16b8$, 25, 2)));
    g.A1ab0[g.v138c][14] = TRUNC(VAL(MID$(g.v16b8$, 27, 2)));
    g.A1ab0[g.v138c][15] = TRUNC(VAL(MID$(g.v16b8$, 29, 2)));
    g.A1ab0[g.v138c][16] = TRUNC(VAL(MID$(g.v16b8$, 31, 2)));
    g.v16b8$ = "";
    g.v138c = g.v138c + 1;
  case 0x1D58:
    if (g.v138c <= 10) { pc = 0x19F6; continue; }
    return;
  default: throw new Error("Sprungziel " + pc);
  }
}
async function P12_1D72() {
  let pc = 0;
  for (;;) switch (pc) {
  case 0:
    g.v138c = 1;
    pc = 0x20DE; continue;
  case 0x1D7C:
    KANAL(1);
    g.v16b8$ = LINE_INPUT(1);
    g.A1b60[g.v138c][1] = TRUNC(VAL(LEFT$(g.v16b8$, 2)));
    g.A1b60[g.v138c][2] = TRUNC(VAL(MID$(g.v16b8$, 3, 2)));
    g.A1b60[g.v138c][3] = TRUNC(VAL(MID$(g.v16b8$, 5, 2)));
    g.A1b60[g.v138c][4] = TRUNC(VAL(MID$(g.v16b8$, 7, 2)));
    g.A1b60[g.v138c][5] = TRUNC(VAL(MID$(g.v16b8$, 9, 2)));
    g.A1b60[g.v138c][6] = TRUNC(VAL(MID$(g.v16b8$, 11, 2)));
    g.A1b60[g.v138c][7] = TRUNC(VAL(MID$(g.v16b8$, 13, 2)));
    g.A1b60[g.v138c][8] = TRUNC(VAL(MID$(g.v16b8$, 15, 2)));
    g.A1b60[g.v138c][9] = TRUNC(VAL(MID$(g.v16b8$, 17, 2)));
    g.A1b60[g.v138c][10] = TRUNC(VAL(MID$(g.v16b8$, 19, 2)));
    g.A1b60[g.v138c][11] = TRUNC(VAL(MID$(g.v16b8$, 21, 2)));
    g.A1b60[g.v138c][12] = TRUNC(VAL(MID$(g.v16b8$, 23, 2)));
    g.A1b60[g.v138c][13] = TRUNC(VAL(MID$(g.v16b8$, 25, 2)));
    g.A1b60[g.v138c][14] = TRUNC(VAL(MID$(g.v16b8$, 27, 2)));
    g.A1b60[g.v138c][15] = TRUNC(VAL(MID$(g.v16b8$, 29, 2)));
    g.A1b60[g.v138c][16] = TRUNC(VAL(MID$(g.v16b8$, 31, 2)));
    g.v16b8$ = "";
    g.v138c = g.v138c + 1;
  case 0x20DE:
    if (g.v138c <= 2) { pc = 0x1D7C; continue; }
    return;
  default: throw new Error("Sprungziel " + pc);
  }
}
async function P12_20F8() {
  let L4 = 0, Lc = 0;
  let pc = 0;
  for (;;) switch (pc) {
  case 0:
    Lc = g.Spielerzahl;
    L4 = 1;
    pc = 0x2182; continue;
  case 0x2111:
    KANAL(1);
    g.v16b8$ = LINE_INPUT(1);
    g.A1e40$[L4][1] = LEFT$(g.v16b8$, 15);
    g.A1e40$[L4][2] = MID$(g.v16b8$, 16, 15);
    g.A1e40$[L4][3] = RIGHT$(g.v16b8$, 15);
    g.v16b8$ = "";
    L4 = L4 + 1;
  case 0x2182:
    if (L4 <= Lc) { pc = 0x2111; continue; }
    return;
  default: throw new Error("Sprungziel " + pc);
  }
}
async function P12_219C() {
  let pc = 0;
  for (;;) switch (pc) {
  case 0:
    KANAL(1);
    g.v16b8$ = LINE_INPUT(1);
    g.A1b00[0 + 1] = TRUNC(VAL(LEFT$(g.v16b8$, 1)));
    g.v138c = 2;
    pc = 0x222E; continue;
  case 0x21E7:
    g.A1b00[g.v138c] = TRUNC(VAL(MID$(g.v16b8$, g.v138c, 1)));
    g.v138c = g.v138c + 1;
  case 0x222E:
    if (g.v138c <= 20) { pc = 0x21E7; continue; }
    g.v16b8$ = "";
    g.v138c = 0;
    KANAL(1);
    g.v16b8$ = LINE_INPUT(1);
    g.A1b10[0 + 1] = TRUNC(VAL(LEFT$(g.v16b8$, 1)));
    g.v138c = 2;
    pc = 0x22DD; continue;
  case 0x2296:
    g.A1b10[g.v138c] = TRUNC(VAL(MID$(g.v16b8$, g.v138c, 1)));
    g.v138c = g.v138c + 1;
  case 0x22DD:
    if (g.v138c <= 20) { pc = 0x2296; continue; }
    g.v16b8$ = "";
    return;
  default: throw new Error("Sprungziel " + pc);
  }
}
async function P12_22FA() {
  let L4 = 0;
  let pc = 0;
  for (;;) switch (pc) {
  case 0:
    L4 = g.Spielerzahl;
    g.v138c = 1;
    pc = 0x2728; continue;
  case 0x2310:
    KANAL(1);
    g.v16b8$ = LINE_INPUT(1);
    g.Verteidiger[g.v138c][1][13] = TRUNC(VAL(LEFT$(g.v16b8$, 3)));
    g.Verteidiger[g.v138c][2][13] = TRUNC(VAL(MID$(g.v16b8$, 4, 3)));
    g.Verteidiger[g.v138c][3][13] = TRUNC(VAL(MID$(g.v16b8$, 7, 3)));
    g.Verteidiger[g.v138c][4][13] = TRUNC(VAL(MID$(g.v16b8$, 10, 3)));
    g.Verteidiger[g.v138c][5][13] = TRUNC(VAL(MID$(g.v16b8$, 13, 3)));
    g.Verteidiger[g.v138c][6][13] = TRUNC(VAL(MID$(g.v16b8$, 16, 3)));
    g.v16b8$ = "";
    KANAL(1);
    g.v16b8$ = LINE_INPUT(1);
    g.Mittelfeld[g.v138c][1][13] = TRUNC(VAL(LEFT$(g.v16b8$, 3)));
    g.Mittelfeld[g.v138c][2][13] = TRUNC(VAL(MID$(g.v16b8$, 4, 3)));
    g.Mittelfeld[g.v138c][3][13] = TRUNC(VAL(MID$(g.v16b8$, 7, 3)));
    g.Mittelfeld[g.v138c][4][13] = TRUNC(VAL(MID$(g.v16b8$, 10, 3)));
    g.Mittelfeld[g.v138c][5][13] = TRUNC(VAL(MID$(g.v16b8$, 13, 3)));
    g.Mittelfeld[g.v138c][6][13] = TRUNC(VAL(MID$(g.v16b8$, 16, 3)));
    g.v16b8$ = "";
    KANAL(1);
    g.v16b8$ = LINE_INPUT(1);
    g.Stuermer[g.v138c][1][13] = TRUNC(VAL(LEFT$(g.v16b8$, 3)));
    g.Stuermer[g.v138c][2][13] = TRUNC(VAL(MID$(g.v16b8$, 4, 3)));
    g.Stuermer[g.v138c][3][13] = TRUNC(VAL(MID$(g.v16b8$, 7, 3)));
    g.Stuermer[g.v138c][4][13] = TRUNC(VAL(MID$(g.v16b8$, 10, 3)));
    g.Stuermer[g.v138c][5][13] = TRUNC(VAL(MID$(g.v16b8$, 13, 3)));
    g.Stuermer[g.v138c][6][13] = TRUNC(VAL(MID$(g.v16b8$, 16, 3)));
    g.v16b8$ = "";
    g.v138c = g.v138c + 1;
  case 0x2728:
    if (g.v138c <= L4) { pc = 0x2310; continue; }
    return;
  default: throw new Error("Sprungziel " + pc);
  }
}
async function P12_2746() {
  let L4 = 0, Lc = 0;
  let pc = 0;
  for (;;) switch (pc) {
  case 0:
    Lc = g.Spielerzahl;
    L4 = 1;
    pc = 0x29D6; continue;
  case 0x2760:
    KANAL(1);
    g.v16b8$ = LINE_INPUT(1);
    g.TorhueterT$[L4][1][11] = LEFT$(g.v16b8$, 1);
    g.TorhueterT$[L4][2][11] = MID$(g.v16b8$, 2, 1);
    g.VerteidigerT$[L4][1][14] = MID$(g.v16b8$, 3, 1);
    g.VerteidigerT$[L4][2][14] = MID$(g.v16b8$, 4, 1);
    g.VerteidigerT$[L4][3][14] = MID$(g.v16b8$, 5, 1);
    g.VerteidigerT$[L4][4][14] = MID$(g.v16b8$, 6, 1);
    g.VerteidigerT$[L4][5][14] = MID$(g.v16b8$, 7, 1);
    g.VerteidigerT$[L4][6][14] = MID$(g.v16b8$, 8, 1);
    g.MittelfeldT$[L4][1][14] = MID$(g.v16b8$, 9, 1);
    g.MittelfeldT$[L4][2][14] = MID$(g.v16b8$, 10, 1);
    g.MittelfeldT$[L4][3][14] = MID$(g.v16b8$, 11, 1);
    g.MittelfeldT$[L4][4][14] = MID$(g.v16b8$, 12, 1);
    g.MittelfeldT$[L4][5][14] = MID$(g.v16b8$, 13, 1);
    g.MittelfeldT$[L4][6][14] = MID$(g.v16b8$, 14, 1);
    g.StuermerT$[L4][1][14] = MID$(g.v16b8$, 15, 1);
    g.StuermerT$[L4][2][14] = MID$(g.v16b8$, 16, 1);
    g.StuermerT$[L4][3][14] = MID$(g.v16b8$, 17, 1);
    g.StuermerT$[L4][4][14] = MID$(g.v16b8$, 18, 1);
    g.StuermerT$[L4][5][14] = MID$(g.v16b8$, 19, 1);
    g.StuermerT$[L4][6][14] = MID$(g.v16b8$, 20, 1);
    g.v16b8$ = "";
    L4 = L4 + 1;
  case 0x29D6:
    if (L4 <= Lc) { pc = 0x2760; continue; }
    return;
  default: throw new Error("Sprungziel " + pc);
  }
}
async function P12_29F2() {
  g.LigaVon[1 + 1] = 0;
  g.SpielerVerein$[2] = "          ";
  g.ManagerName$[2] = "      ";
  g.NrVon[1 + 1] = 0;
  return;
}
async function M_Speichern() {
  let pc = 0;
  for (;;) switch (pc) {
  case 0:
    SETMOUSE(160, 200);
    if (g.Wahl !== 2) { pc = 0x2A96; continue; }
    g.A1ca0$[13] = await FILESELECT(g.Pfad$ + "\\*.SST", "");
    g.Pfad$ = DIR$(0);
  case 0x2A96:
    if (LEN(g.A1ca0$[13]) >= 1) { pc = 0x2AAD; continue; }
    pc = 0x2F34; continue;
  case 0x2AAD:
    DEFMOUSE(2);
    g.v1680$ = STR$(g.Spieltag);
    g.v1680$ = SPACE$(TRUNC(2 - LEN(g.v1680$))) + g.v1680$;
    g.v16bc$ = STR$(g.Spielerzahl);
    g.v16c0$ = STR$(g.AktSpieler);
    g.v16c4$ = STR$(g.Spielstufe);
    g.v16c8$ = STR$(g.DFBTag);
    g.v16cc$ = STR$(g.v150c);
    g.v16cc$ = SPACE$(TRUNC(2 - LEN(g.v16cc$))) + g.v16cc$;
    g.v16d0$ = STR$(g.v1510);
    g.v16d4$ = STR$(g.v1528);
    g.v16d8$ = STR$(g.v1518);
    g.v16d8$ = SPACE$(TRUNC(2 - LEN(g.v16d8$))) + g.v16d8$;
    g.v16dc$ = STR$(g.v151c);
    g.v16e0$ = STR$(g.EuropaTag);
    g.v16e4$ = STR$(g.v152c);
    g.v16e8$ = STR$(g.Variante);
    g.v16b8$ = g.v1680$ + g.v16bc$ + g.v16c0$ + g.v16c4$ + g.v16c8$ + g.v16cc$ + g.v16d0$ + g.v16d4$ + g.v1698$ + g.v16d8$ + g.v16dc$ + g.v16e0$ + g.v169c$ + g.v16e4$ + g.v16e8$;
    OPEN("O", 1, g.A1ca0$[13]);
    KANAL(1);
    FPRINT(1, g.v16b8$);
    g.v16b8$ = "";
    g.v16ec$ = STR$(g.v1520);
    g.v16ec$ = SPACE$(TRUNC(2 - LEN(g.v16ec$))) + g.v16ec$;
    g.v16f0$ = STR$(g.v1524);
    g.v16f4$ = STR$(g.WeltTag);
    g.v16f8$ = STR$(g.v1530);
    g.v16b8$ = g.v16fc$ + g.v16ec$ + g.v16f0$ + g.v16f4$ + g.v16a0$ + g.v16f8$;
    KANAL(1);
    FPRINT(1, g.v16b8$);
    g.v16b8$ = "";
    await P12_2F36();
    await P12_3E00();
    await P12_4048();
    await P12_43D0();
    await P12_4820();
    await P12_4BC2();
    await P12_4C40();
    await P12_4CBE();
    await P12_4E86();
    await P12_4FD8();
    await P12_50E0();
    await P12_5282();
    await P12_538A();
    await P12_552C();
    await P12_56CE();
    await P12_5C58();
    await P12_6166();
    await P12_64D0();
    await P12_69DE();
    await P12_6F8C();
    await P12_749A();
    await P12_79B0();
    await P13_0000();
    await P13_0108();
    await P13_04C0();
    await P13_05C8();
    await P13_06A2();
    await P13_07BE();
    await P13_081C();
    await P13_0922();
    await P13_09A8();
    await P13_0AB0();
    await P13_0BB8();
    await P13_0CBE();
    await P13_0D1C();
    await P13_0DA2();
    await P13_0EAA();
    await P13_0FB2();
    await P13_102C();
    await P13_110E();
    await P13_11CA();
    await P13_1250();
    await P13_1358();
    await P13_1460();
    await P13_14F2();
    await P13_15EE();
    await P13_1A1A();
    CLOSE();
    await P10_743E();
    g.v1608 = 1;
    DEFMOUSE(0);
  case 0x2F34:
    return;
  default: throw new Error("Sprungziel " + pc);
  }
}
async function P12_2F36() {
  let L4 = 0, L8 = 0;
  let pc = 0;
  for (;;) switch (pc) {
  case 0:
    L8 = g.Spielerzahl;
    L4 = 1;
    pc = 0x3DE3; continue;
  case 0x2F4E:
    g.SpielerVerein$[L4] = g.SpielerVerein$[L4] + SPACE$(TRUNC(20 - LEN(g.SpielerVerein$[L4])));
    g.ManagerName$[L4] = g.ManagerName$[L4] + SPACE$(TRUNC(11 - LEN(g.ManagerName$[L4])));
    g.A1f10$[L4] = STR$(g.LigaVon[L4]);
    g.A1f00$[L4] = STR$(g.NrVon[L4]);
    g.A1f00$[L4] = SPACE$(TRUNC(2 - LEN(g.A1f00$[L4]))) + g.A1f00$[L4];
    g.A1f30$[L4] = STR$(g.AnzahlAufgestellt[L4]);
    g.A1f30$[L4] = SPACE$(TRUNC(2 - LEN(g.A1f30$[L4]))) + g.A1f30$[L4];
    g.A1fa0$[L4] = STR$(g.Kapital[L4]);
    g.A1fa0$[L4] = SPACE$(TRUNC(9 - LEN(g.A1fa0$[L4]))) + g.A1fa0$[L4];
    g.A1f40$[L4] = STR$(g.A1830[L4]);
    g.A1f50$[L4] = STR$(g.A1840[L4]);
    g.A1f60$[L4] = STR$(g.A1870[L4]);
    g.A1f70$[L4] = STR$(g.A1880[L4]);
    g.A1f80$[L4] = STR$(g.AbwehrSumme[L4]);
    g.A1f80$[L4] = SPACE$(TRUNC(2 - LEN(g.A1f80$[L4]))) + g.A1f80$[L4];
    g.A1f90$[L4] = STR$(g.SturmSumme[L4]);
    g.A1f90$[L4] = SPACE$(TRUNC(2 - LEN(g.A1f90$[L4]))) + g.A1f90$[L4];
    g.A1fb0$[L4] = STR$(g.Schulden[L4]);
    g.A1fb0$[L4] = SPACE$(TRUNC(8 - LEN(g.A1fb0$[L4]))) + g.A1fb0$[L4];
    g.A1e80$[L4] = STR$(g.Saison[L4]);
    g.A1e80$[L4] = SPACE$(TRUNC(3 - LEN(g.A1e80$[L4]))) + g.A1e80$[L4];
    g.v16b8$ = g.SpielerVerein$[L4] + g.ManagerName$[L4] + g.A1f10$[L4] + g.A1f00$[L4] + g.A1f30$[L4] + g.A1fa0$[L4] + g.A1f40$[L4] + g.A1f50$[L4] + g.A1f60$[L4] + g.A1f70$[L4];
    g.v16b8$ = g.v16b8$ + g.A1f80$[L4] + g.A1f90$[L4] + g.A1fb0$[L4] + g.A1e80$[L4];
    g.A1fc0$[L4] = STR$(g.A19b0[L4]);
    g.A1fc0$[L4] = SPACE$(TRUNC(9 - LEN(g.A1fc0$[L4]))) + g.A1fc0$[L4];
    g.A1fd0$[L4] = STR$(g.A19c0[L4]);
    g.A1fd0$[L4] = SPACE$(TRUNC(9 - LEN(g.A1fd0$[L4]))) + g.A1fd0$[L4];
    g.A1fe0$[L4] = STR$(g.A1af0[L4]);
    g.A1fe0$[L4] = SPACE$(TRUNC(9 - LEN(g.A1fe0$[L4]))) + g.A1fe0$[L4];
    g.A1ff0$[L4] = STR$(g.A1a70[L4]);
    g.A1ec0$[L4] = STR$(g.Eintritt[L4]);
    g.A2150$[L4] = STR$(g.A19a0[L4]);
    g.A2190$[L4] = STR$(g.A19d0[L4]);
    g.A1e10$[L4] = g.A1e10$[L4] + SPACE$(TRUNC(12 - LEN(g.A1e10$[L4])));
    g.A2170$[L4] = STR$(g.A1ac0[L4]);
    g.A2170$[L4] = SPACE$(TRUNC(3 - LEN(g.A2170$[L4]))) + g.A2170$[L4];
    g.A21c0$[L4] = STR$(g.A1ad0[L4]);
    g.A21c0$[L4] = SPACE$(TRUNC(3 - LEN(g.A21c0$[L4]))) + g.A21c0$[L4];
    g.v16b8$ = g.v16b8$ + g.A1fc0$[L4] + g.A1fd0$[L4] + g.A1fe0$[L4] + g.A1ff0$[L4] + g.A1ec0$[L4] + g.A2150$[L4] + g.A2190$[L4];
    g.A1e20$[L4] = SPACE$(TRUNC(8 - LEN(g.A1e20$[L4]))) + g.A1e20$[L4];
    g.v16b8$ = g.v16b8$ + g.A1e10$[L4] + g.A1e20$[L4] + g.A2170$[L4] + g.A21c0$[L4];
    KANAL(1);
    FPRINT(1, g.v16b8$);
    g.v16b8$ = "";
    g.A2000$[L4] = STR$(g.A17c0[L4]);
    g.A21e0$[L4] = STR$(g.A19e0[L4]);
    g.A2200$[L4] = STR$(g.A1ae0[L4]);
    g.A2200$[L4] = SPACE$(TRUNC(3 - LEN(g.A2200$[L4]))) + g.A2200$[L4];
    g.A2010$[L4] = STR$(g.A17d0[L4]);
    g.A2020$[L4] = STR$(g.A1b20[L4]);
    g.A1ee0$[L4] = STR$(g.EinnahmenSumme[L4]);
    g.A1ee0$[L4] = SPACE$(TRUNC(11 - LEN(g.A1ee0$[L4]))) + g.A1ee0$[L4];
    g.A1ef0$[L4] = STR$(g.AusgabenSumme[L4]);
    g.A1ef0$[L4] = SPACE$(TRUNC(11 - LEN(g.A1ef0$[L4]))) + g.A1ef0$[L4];
    g.A2040$[L4] = STR$(g.A1a10[L4]);
    g.TrainerName$[L4] = g.TrainerName$[L4] + SPACE$(TRUNC(11 - LEN(g.TrainerName$[L4])));
    g.v16b8$ = g.A2000$[L4] + g.A21e0$[L4] + g.A2200$[L4] + g.A2010$[L4] + g.A2020$[L4] + g.A1ee0$[L4] + g.A1ef0$[L4] + g.A2040$[L4] + g.TrainerName$[L4];
    KANAL(1);
    FPRINT(1, g.v16b8$);
    g.v16b8$ = "";
    L4 = L4 + 1;
  case 0x3DE3:
    if (L4 <= L8) { pc = 0x2F4E; continue; }
    return;
  default: throw new Error("Sprungziel " + pc);
  }
}
async function P12_3E00() {
  let L4 = 0, L8 = 0;
  let pc = 0;
  for (;;) switch (pc) {
  case 0:
    L8 = g.Spielerzahl;
    L4 = 1;
    pc = 0x402C; continue;
  case 0x3E18:
    g.v16b8$ = g.A1db0$[L4][1] + g.A1db0$[L4][2];
    KANAL(1);
    FPRINT(1, g.v16b8$);
    g.v16b8$ = "";
    g.v16b8$ = g.A1dc0$[L4][1] + g.A1dc0$[L4][2] + g.A1dc0$[L4][3] + g.A1dc0$[L4][4] + g.A1dc0$[L4][5] + g.A1dc0$[L4][6];
    KANAL(1);
    FPRINT(1, g.v16b8$);
    g.v16b8$ = "";
    g.v16b8$ = g.A1dd0$[L4][1] + g.A1dd0$[L4][2] + g.A1dd0$[L4][3] + g.A1dd0$[L4][4] + g.A1dd0$[L4][5] + g.A1dd0$[L4][6];
    KANAL(1);
    FPRINT(1, g.v16b8$);
    g.v16b8$ = "";
    g.v16b8$ = g.A1de0$[L4][1] + g.A1de0$[L4][2] + g.A1de0$[L4][3] + g.A1de0$[L4][4] + g.A1de0$[L4][5] + g.A1de0$[L4][6];
    KANAL(1);
    FPRINT(1, g.v16b8$);
    g.v16b8$ = "";
    L4 = L4 + 1;
  case 0x402C:
    if (L4 <= L8) { pc = 0x3E18; continue; }
    return;
  default: throw new Error("Sprungziel " + pc);
  }
}
async function P12_4048() {
  let L4 = 0, L8 = 0, Lc = 0;
  let pc = 0;
  for (;;) switch (pc) {
  case 0:
    Lc = g.Spielerzahl;
    L4 = 1;
    pc = 0x43B3; continue;
  case 0x4062:
    L8 = 1;
    pc = 0x4099; continue;
  case 0x4068:
    g.TorhueterT$[L4][L8][1] = STR$(g.Torhueter[L4][L8][1]);
    L8 = L8 + 1;
  case 0x4099:
    if (L8 <= 2) { pc = 0x4068; continue; }
    g.v16b8$ = g.TorhueterT$[L4][1][1] + g.TorhueterT$[L4][2][1];
    L8 = 1;
    pc = 0x410E; continue;
  case 0x40DD:
    g.VerteidigerT$[L4][L8][1] = STR$(g.Verteidiger[L4][L8][1]);
    L8 = L8 + 1;
  case 0x410E:
    if (L8 <= 6) { pc = 0x40DD; continue; }
    g.v16b8$ = g.v16b8$ + g.VerteidigerT$[L4][1][1] + g.VerteidigerT$[L4][2][1] + g.VerteidigerT$[L4][3][1] + g.VerteidigerT$[L4][4][1] + g.VerteidigerT$[L4][5][1] + g.VerteidigerT$[L4][6][1];
    L8 = 1;
    pc = 0x41E3; continue;
  case 0x41B2:
    g.MittelfeldT$[L4][L8][1] = STR$(g.Mittelfeld[L4][L8][1]);
    L8 = L8 + 1;
  case 0x41E3:
    if (L8 <= 6) { pc = 0x41B2; continue; }
    g.v16b8$ = g.v16b8$ + g.MittelfeldT$[L4][1][1] + g.MittelfeldT$[L4][2][1] + g.MittelfeldT$[L4][3][1] + g.MittelfeldT$[L4][4][1] + g.MittelfeldT$[L4][5][1] + g.MittelfeldT$[L4][6][1];
    L8 = 1;
    pc = 0x42B8; continue;
  case 0x4287:
    g.StuermerT$[L4][L8][1] = STR$(g.Stuermer[L4][L8][1]);
    L8 = L8 + 1;
  case 0x42B8:
    if (L8 <= 6) { pc = 0x4287; continue; }
    g.A2060$[L4][1][1] = STR$(g.Trainer[L4][1][1]);
    g.v16b8$ = g.v16b8$ + g.StuermerT$[L4][1][1] + g.StuermerT$[L4][2][1] + g.StuermerT$[L4][3][1] + g.StuermerT$[L4][4][1] + g.StuermerT$[L4][5][1] + g.StuermerT$[L4][6][1] + g.A2060$[L4][1][1];
    KANAL(1);
    FPRINT(1, g.v16b8$);
    g.v16b8$ = "";
    L4 = L4 + 1;
  case 0x43B3:
    if (L4 <= Lc) { pc = 0x4062; continue; }
    return;
  default: throw new Error("Sprungziel " + pc);
  }
}
async function P12_43D0() {
  let L4 = 0, L8 = 0, Lc = 0;
  let pc = 0;
  for (;;) switch (pc) {
  case 0:
    Lc = g.Spielerzahl;
    L4 = 1;
    pc = 0x4804; continue;
  case 0x43EA:
    L8 = 1;
    pc = 0x4484; continue;
  case 0x43F1:
    g.VerteidigerT$[L4][L8][11] = STR$(g.Verteidiger[L4][L8][11]);
    g.VerteidigerT$[L4][L8][11] = SPACE$(TRUNC(2 - LEN(g.VerteidigerT$[L4][L8][11]))) + g.VerteidigerT$[L4][L8][11];
    L8 = L8 + 1;
  case 0x4484:
    if (L8 <= 6) { pc = 0x43F1; continue; }
    g.v16b8$ = g.VerteidigerT$[L4][1][11] + g.VerteidigerT$[L4][2][11] + g.VerteidigerT$[L4][3][11] + g.VerteidigerT$[L4][4][11] + g.v16b8$ + g.VerteidigerT$[L4][5][11] + g.VerteidigerT$[L4][6][11];
    KANAL(1);
    FPRINT(1, g.v16b8$);
    g.v16b8$ = "";
    L8 = 1;
    pc = 0x45DE; continue;
  case 0x454B:
    g.MittelfeldT$[L4][L8][11] = STR$(g.Mittelfeld[L4][L8][11]);
    g.MittelfeldT$[L4][L8][11] = SPACE$(TRUNC(2 - LEN(g.MittelfeldT$[L4][L8][11]))) + g.MittelfeldT$[L4][L8][11];
    L8 = L8 + 1;
  case 0x45DE:
    if (L8 <= 6) { pc = 0x454B; continue; }
    g.v16b8$ = g.MittelfeldT$[L4][1][11] + g.MittelfeldT$[L4][2][11] + g.MittelfeldT$[L4][3][11] + g.MittelfeldT$[L4][4][11] + g.v16b8$ + g.MittelfeldT$[L4][5][11] + g.MittelfeldT$[L4][6][11];
    KANAL(1);
    FPRINT(1, g.v16b8$);
    g.v16b8$ = "";
    L8 = 1;
    pc = 0x4738; continue;
  case 0x46A5:
    g.StuermerT$[L4][L8][11] = STR$(g.Stuermer[L4][L8][11]);
    g.StuermerT$[L4][L8][11] = SPACE$(TRUNC(2 - LEN(g.StuermerT$[L4][L8][11]))) + g.StuermerT$[L4][L8][11];
    L8 = L8 + 1;
  case 0x4738:
    if (L8 <= 6) { pc = 0x46A5; continue; }
    g.v16b8$ = g.StuermerT$[L4][1][11] + g.StuermerT$[L4][2][11] + g.StuermerT$[L4][3][11] + g.StuermerT$[L4][4][11] + g.v16b8$ + g.StuermerT$[L4][5][11] + g.StuermerT$[L4][6][11];
    KANAL(1);
    FPRINT(1, g.v16b8$);
    g.v16b8$ = "";
    L4 = L4 + 1;
  case 0x4804:
    if (L4 <= Lc) { pc = 0x43EA; continue; }
    return;
  default: throw new Error("Sprungziel " + pc);
  }
}
async function P12_4820() {
  let L4 = 0, L8 = 0, Lc = 0;
  let pc = 0;
  for (;;) switch (pc) {
  case 0:
    Lc = g.Spielerzahl;
    L4 = 1;
    pc = 0x4BA6; continue;
  case 0x483A:
    L8 = 1;
    pc = 0x4871; continue;
  case 0x4840:
    g.TorhueterT$[L4][L8][2] = STR$(g.Torhueter[L4][L8][2]);
    L8 = L8 + 1;
  case 0x4871:
    if (L8 <= 2) { pc = 0x4840; continue; }
    g.v16b8$ = g.TorhueterT$[L4][1][2] + g.TorhueterT$[L4][2][2];
    KANAL(1);
    FPRINT(1, g.v16b8$);
    g.v16b8$ = "";
    L8 = 1;
    pc = 0x48FE; continue;
  case 0x48CD:
    g.VerteidigerT$[L4][L8][2] = STR$(g.Verteidiger[L4][L8][2]);
    L8 = L8 + 1;
  case 0x48FE:
    if (L8 <= 6) { pc = 0x48CD; continue; }
    g.v16b8$ = g.VerteidigerT$[L4][1][2] + g.VerteidigerT$[L4][2][2] + g.VerteidigerT$[L4][3][2] + g.VerteidigerT$[L4][4][2] + g.v16b8$ + g.VerteidigerT$[L4][5][2] + g.VerteidigerT$[L4][6][2];
    KANAL(1);
    FPRINT(1, g.v16b8$);
    g.v16b8$ = "";
    L8 = 1;
    pc = 0x49EF; continue;
  case 0x49BE:
    g.MittelfeldT$[L4][L8][2] = STR$(g.Mittelfeld[L4][L8][2]);
    L8 = L8 + 1;
  case 0x49EF:
    if (L8 <= 6) { pc = 0x49BE; continue; }
    g.v16b8$ = g.MittelfeldT$[L4][1][2] + g.MittelfeldT$[L4][2][2] + g.MittelfeldT$[L4][3][2] + g.MittelfeldT$[L4][4][2] + g.v16b8$ + g.MittelfeldT$[L4][5][2] + g.MittelfeldT$[L4][6][2];
    KANAL(1);
    FPRINT(1, g.v16b8$);
    g.v16b8$ = "";
    L8 = 1;
    pc = 0x4AE0; continue;
  case 0x4AAF:
    g.StuermerT$[L4][L8][2] = STR$(g.Stuermer[L4][L8][2]);
    L8 = L8 + 1;
  case 0x4AE0:
    if (L8 <= 6) { pc = 0x4AAF; continue; }
    g.v16b8$ = g.StuermerT$[L4][1][2] + g.StuermerT$[L4][2][2] + g.StuermerT$[L4][3][2] + g.StuermerT$[L4][4][2] + g.v16b8$ + g.StuermerT$[L4][5][2] + g.StuermerT$[L4][6][2];
    KANAL(1);
    FPRINT(1, g.v16b8$);
    g.v16b8$ = "";
    L4 = L4 + 1;
  case 0x4BA6:
    if (L4 <= Lc) { pc = 0x483A; continue; }
    return;
  default: throw new Error("Sprungziel " + pc);
  }
}
async function P12_4BC2() {
  let L4 = 0;
  let pc = 0;
  for (;;) switch (pc) {
  case 0:
    L4 = 1;
    pc = 0x4C15; continue;
  case 0x4BCD:
    g.A2070$[L4] = STR$(g.A1a00[L4]);
    g.v16b8$ = g.v16b8$ + g.A2070$[L4];
    L4 = L4 + 1;
  case 0x4C15:
    if (L4 <= 150) { pc = 0x4BCD; continue; }
    KANAL(1);
    FPRINT(1, g.v16b8$);
    g.v16b8$ = "";
    return;
  default: throw new Error("Sprungziel " + pc);
  }
}
async function P12_4C40() {
  let L4 = 0;
  let pc = 0;
  for (;;) switch (pc) {
  case 0:
    L4 = 1;
    pc = 0x4C93; continue;
  case 0x4C4B:
    g.A1ce0$[L4] = STR$(g.A17b0[L4]);
    g.v16b8$ = g.v16b8$ + g.A1ce0$[L4];
    L4 = L4 + 1;
  case 0x4C93:
    if (L4 <= 120) { pc = 0x4C4B; continue; }
    KANAL(1);
    FPRINT(1, g.v16b8$);
    g.v16b8$ = "";
    return;
  default: throw new Error("Sprungziel " + pc);
  }
}
async function P12_4CBE() {
  let L4 = 0;
  let pc = 0;
  for (;;) switch (pc) {
  case 0:
    L4 = 1;
    pc = 0x4E6C; continue;
  case 0x4CCC:
    g.v16b8$ = g.VereinName$[L4][1] + g.VereinName$[L4][2] + g.VereinName$[L4][3] + g.VereinName$[L4][4];
    g.v16b8$ = g.v16b8$ + g.VereinName$[L4][5] + g.VereinName$[L4][6] + g.VereinName$[L4][7] + g.VereinName$[L4][8];
    KANAL(1);
    FPRINT(1, g.v16b8$);
    g.v16b8$ = "";
    g.v16b8$ = g.VereinName$[L4][9] + g.VereinName$[L4][10] + g.VereinName$[L4][11] + g.VereinName$[L4][12];
    g.v16b8$ = g.v16b8$ + g.VereinName$[L4][13] + g.VereinName$[L4][14] + g.VereinName$[L4][15] + g.VereinName$[L4][16];
    KANAL(1);
    FPRINT(1, g.v16b8$);
    g.v16b8$ = "";
    L4 = L4 + 1;
  case 0x4E6C:
    if (L4 <= 4) { pc = 0x4CCC; continue; }
    return;
  default: throw new Error("Sprungziel " + pc);
  }
}
async function P12_4E86() {
  let pc = 0;
  for (;;) switch (pc) {
  case 0:
    g.v138c = 0;
    g.v13a0 = 0;
    g.v138c = 1;
    pc = 0x4FBD; continue;
  case 0x4E9C:
    g.v13a0 = 1;
    pc = 0x4F80; continue;
  case 0x4EA3:
    if (g.Abwehr[g.v138c][g.v13a0] < 10) { pc = 0x4ECB; continue; }
    g.Abwehr[g.v138c][g.v13a0] = 9;
  case 0x4ECB:
    if (g.Sturm[g.v138c][g.v13a0] < 10) { pc = 0x4EF6; continue; }
    g.Sturm[g.v138c][g.v13a0] = 9;
  case 0x4EF6:
    g.A2080$[g.v138c][g.v13a0] = STR$(g.Abwehr[g.v138c][g.v13a0]);
    g.A2090$[g.v138c][g.v13a0] = STR$(g.Sturm[g.v138c][g.v13a0]);
    g.v16b8$ = g.v16b8$ + g.A2080$[g.v138c][g.v13a0] + g.A2090$[g.v138c][g.v13a0];
    g.v13a0 = g.v13a0 + 1;
  case 0x4F80:
    if (g.v13a0 <= 16) { pc = 0x4EA3; continue; }
    KANAL(1);
    FPRINT(1, g.v16b8$);
    g.v16b8$ = "";
    g.v138c = g.v138c + 1;
  case 0x4FBD:
    if (g.v138c <= 10) { pc = 0x4E9C; continue; }
    return;
  default: throw new Error("Sprungziel " + pc);
  }
}
async function P12_4FD8() {
  let L4 = 0, L8 = 0;
  let pc = 0;
  for (;;) switch (pc) {
  case 0:
    L4 = 1;
    pc = 0x50C7; continue;
  case 0x4FE6:
    L8 = 1;
    pc = 0x508C; continue;
  case 0x4FED:
    g.A1cc0$[L4][L8] = STR$(g.Stadion[L4][L8]);
    g.A1cc0$[L4][L8] = SPACE$(TRUNC(6 - LEN(g.A1cc0$[L4][L8]))) + g.A1cc0$[L4][L8];
    g.v16b8$ = g.v16b8$ + g.A1cc0$[L4][L8];
    L8 = L8 + 1;
  case 0x508C:
    if (L8 <= 16) { pc = 0x4FED; continue; }
    KANAL(1);
    FPRINT(1, g.v16b8$);
    g.v16b8$ = "";
    L4 = L4 + 1;
  case 0x50C7:
    if (L4 <= 2) { pc = 0x4FE6; continue; }
    return;
  default: throw new Error("Sprungziel " + pc);
  }
}
async function P12_50E0() {
  let L4 = 0, L8 = 0;
  let pc = 0;
  for (;;) switch (pc) {
  case 0:
    L4 = 1;
    pc = 0x5269; continue;
  case 0x50EE:
    L8 = 1;
    pc = 0x522E; continue;
  case 0x50F5:
    g.A20a0$[L4][L8] = STR$(g.ZuschauerTag[L4][L8]);
    g.A20a0$[L4][L8] = SPACE$(TRUNC(7 - LEN(g.A20a0$[L4][L8]))) + g.A20a0$[L4][L8];
    g.A20b0$[L4][L8] = STR$(g.ZuschauerSaison[L4][L8]);
    g.A20b0$[L4][L8] = SPACE$(TRUNC(8 - LEN(g.A20b0$[L4][L8]))) + g.A20b0$[L4][L8];
    g.v16b8$ = g.v16b8$ + g.A20a0$[L4][L8] + g.A20b0$[L4][L8];
    L8 = L8 + 1;
  case 0x522E:
    if (L8 <= 16) { pc = 0x50F5; continue; }
    KANAL(1);
    FPRINT(1, g.v16b8$);
    g.v16b8$ = "";
    L4 = L4 + 1;
  case 0x5269:
    if (L4 <= 10) { pc = 0x50EE; continue; }
    return;
  default: throw new Error("Sprungziel " + pc);
  }
}
async function P12_5282() {
  let L4 = 0, L8 = 0;
  let pc = 0;
  for (;;) switch (pc) {
  case 0:
    L4 = 1;
    pc = 0x5371; continue;
  case 0x5290:
    L8 = 1;
    pc = 0x5336; continue;
  case 0x5297:
    g.A20c0$[L4][L8] = STR$(g.Punkte[L4][L8]);
    g.A20c0$[L4][L8] = SPACE$(TRUNC(2 - LEN(g.A20c0$[L4][L8]))) + g.A20c0$[L4][L8];
    g.v16b8$ = g.v16b8$ + g.A20c0$[L4][L8];
    L8 = L8 + 1;
  case 0x5336:
    if (L8 <= 16) { pc = 0x5297; continue; }
    KANAL(1);
    FPRINT(1, g.v16b8$);
    g.v16b8$ = "";
    L4 = L4 + 1;
  case 0x5371:
    if (L4 <= 4) { pc = 0x5290; continue; }
    return;
  default: throw new Error("Sprungziel " + pc);
  }
}
async function P12_538A() {
  let L4 = 0, L8 = 0;
  let pc = 0;
  for (;;) switch (pc) {
  case 0:
    L4 = 1;
    pc = 0x5513; continue;
  case 0x5398:
    L8 = 1;
    pc = 0x54D8; continue;
  case 0x539F:
    g.A20d0$[L4][L8] = STR$(g.ToreSaison[L4][L8]);
    g.A20d0$[L4][L8] = SPACE$(TRUNC(3 - LEN(g.A20d0$[L4][L8]))) + g.A20d0$[L4][L8];
    g.A20e0$[L4][L8] = STR$(g.GegentoreSaison[L4][L8]);
    g.A20e0$[L4][L8] = SPACE$(TRUNC(3 - LEN(g.A20e0$[L4][L8]))) + g.A20e0$[L4][L8];
    g.v16b8$ = g.v16b8$ + g.A20d0$[L4][L8] + g.A20e0$[L4][L8];
    L8 = L8 + 1;
  case 0x54D8:
    if (L8 <= 16) { pc = 0x539F; continue; }
    KANAL(1);
    FPRINT(1, g.v16b8$);
    g.v16b8$ = "";
    L4 = L4 + 1;
  case 0x5513:
    if (L4 <= 4) { pc = 0x5398; continue; }
    return;
  default: throw new Error("Sprungziel " + pc);
  }
}
async function P12_552C() {
  let L4 = 0, L8 = 0;
  let pc = 0;
  for (;;) switch (pc) {
  case 0:
    L4 = 1;
    pc = 0x56B5; continue;
  case 0x553A:
    L8 = 1;
    pc = 0x567A; continue;
  case 0x5541:
    g.A20f0$[L4][L8] = STR$(g.ToreTag[L4][L8]);
    g.A20f0$[L4][L8] = SPACE$(TRUNC(2 - LEN(g.A20f0$[L4][L8]))) + g.A20f0$[L4][L8];
    g.A2100$[L4][L8] = STR$(g.GegentoreTag[L4][L8]);
    g.A2100$[L4][L8] = SPACE$(TRUNC(2 - LEN(g.A2100$[L4][L8]))) + g.A2100$[L4][L8];
    g.v16b8$ = g.v16b8$ + g.A20f0$[L4][L8] + g.A2100$[L4][L8];
    L8 = L8 + 1;
  case 0x567A:
    if (L8 <= 16) { pc = 0x5541; continue; }
    KANAL(1);
    FPRINT(1, g.v16b8$);
    g.v16b8$ = "";
    L4 = L4 + 1;
  case 0x56B5:
    if (L4 <= 10) { pc = 0x553A; continue; }
    return;
  default: throw new Error("Sprungziel " + pc);
  }
}
async function P12_56CE() {
  let L4 = 0, L8 = 0, Lc = 0;
  let pc = 0;
  for (;;) switch (pc) {
  case 0:
    Lc = g.Spielerzahl;
    L4 = 1;
    pc = 0x5C3C; continue;
  case 0x56E8:
    L8 = 1;
    pc = 0x5782; continue;
  case 0x56EF:
    g.TorhueterT$[L4][L8][3] = STR$(g.Torhueter[L4][L8][3]);
    g.TorhueterT$[L4][L8][3] = SPACE$(TRUNC(2 - LEN(g.TorhueterT$[L4][L8][3]))) + g.TorhueterT$[L4][L8][3];
    L8 = L8 + 1;
  case 0x5782:
    if (L8 <= 2) { pc = 0x56EF; continue; }
    g.v16b8$ = g.TorhueterT$[L4][1][3] + g.TorhueterT$[L4][2][3];
    L8 = 1;
    pc = 0x5860; continue;
  case 0x57CD:
    g.VerteidigerT$[L4][L8][3] = STR$(g.Verteidiger[L4][L8][3]);
    g.VerteidigerT$[L4][L8][3] = SPACE$(TRUNC(2 - LEN(g.VerteidigerT$[L4][L8][3]))) + g.VerteidigerT$[L4][L8][3];
    L8 = L8 + 1;
  case 0x5860:
    if (L8 <= 6) { pc = 0x57CD; continue; }
    g.v16b8$ = g.v16b8$ + g.VerteidigerT$[L4][1][3] + g.VerteidigerT$[L4][2][3] + g.VerteidigerT$[L4][3][3] + g.VerteidigerT$[L4][4][3] + g.VerteidigerT$[L4][5][3] + g.VerteidigerT$[L4][6][3];
    L8 = 1;
    pc = 0x599E; continue;
  case 0x590B:
    g.MittelfeldT$[L4][L8][3] = STR$(g.Mittelfeld[L4][L8][3]);
    g.MittelfeldT$[L4][L8][3] = SPACE$(TRUNC(2 - LEN(g.MittelfeldT$[L4][L8][3]))) + g.MittelfeldT$[L4][L8][3];
    L8 = L8 + 1;
  case 0x599E:
    if (L8 <= 6) { pc = 0x590B; continue; }
    g.v16b8$ = g.v16b8$ + g.MittelfeldT$[L4][1][3] + g.MittelfeldT$[L4][2][3] + g.MittelfeldT$[L4][3][3] + g.MittelfeldT$[L4][4][3] + g.MittelfeldT$[L4][5][3] + g.MittelfeldT$[L4][6][3];
    L8 = 1;
    pc = 0x5ADC; continue;
  case 0x5A49:
    g.StuermerT$[L4][L8][3] = STR$(g.Stuermer[L4][L8][3]);
    g.StuermerT$[L4][L8][3] = SPACE$(TRUNC(2 - LEN(g.StuermerT$[L4][L8][3]))) + g.StuermerT$[L4][L8][3];
    L8 = L8 + 1;
  case 0x5ADC:
    if (L8 <= 6) { pc = 0x5A49; continue; }
    g.A2060$[L4][1][3] = STR$(g.Trainer[L4][1][3]);
    g.A2060$[L4][1][3] = SPACE$(TRUNC(2 - LEN(g.A2060$[L4][1][3]))) + g.A2060$[L4][1][3];
    g.v16b8$ = g.v16b8$ + g.StuermerT$[L4][1][3] + g.StuermerT$[L4][2][3] + g.StuermerT$[L4][3][3] + g.StuermerT$[L4][4][3] + g.StuermerT$[L4][5][3] + g.StuermerT$[L4][6][3] + g.A2060$[L4][1][3];
    KANAL(1);
    FPRINT(1, g.v16b8$);
    g.v16b8$ = "";
    L4 = L4 + 1;
  case 0x5C3C:
    if (L4 <= Lc) { pc = 0x56E8; continue; }
    return;
  default: throw new Error("Sprungziel " + pc);
  }
}
async function P12_5C58() {
  let L4 = 0, L8 = 0, Lc = 0;
  let pc = 0;
  for (;;) switch (pc) {
  case 0:
    Lc = g.Spielerzahl;
    L4 = 1;
    pc = 0x6149; continue;
  case 0x5C72:
    L8 = 1;
    pc = 0x5D0C; continue;
  case 0x5C79:
    g.TorhueterT$[L4][L8][4] = STR$(g.Torhueter[L4][L8][4]);
    g.TorhueterT$[L4][L8][4] = SPACE$(TRUNC(2 - LEN(g.TorhueterT$[L4][L8][4]))) + g.TorhueterT$[L4][L8][4];
    L8 = L8 + 1;
  case 0x5D0C:
    if (L8 <= 2) { pc = 0x5C79; continue; }
    g.v16b8$ = g.TorhueterT$[L4][1][4] + g.TorhueterT$[L4][2][4];
    L8 = 1;
    pc = 0x5DEA; continue;
  case 0x5D57:
    g.VerteidigerT$[L4][L8][4] = STR$(g.Verteidiger[L4][L8][4]);
    g.VerteidigerT$[L4][L8][4] = SPACE$(TRUNC(2 - LEN(g.VerteidigerT$[L4][L8][4]))) + g.VerteidigerT$[L4][L8][4];
    L8 = L8 + 1;
  case 0x5DEA:
    if (L8 <= 6) { pc = 0x5D57; continue; }
    g.v16b8$ = g.v16b8$ + g.VerteidigerT$[L4][1][4] + g.VerteidigerT$[L4][2][4] + g.VerteidigerT$[L4][3][4] + g.VerteidigerT$[L4][4][4];
    g.v16b8$ = g.v16b8$ + g.VerteidigerT$[L4][5][4] + g.VerteidigerT$[L4][6][4];
    L8 = 1;
    pc = 0x5F31; continue;
  case 0x5E9E:
    g.MittelfeldT$[L4][L8][4] = STR$(g.Mittelfeld[L4][L8][4]);
    g.MittelfeldT$[L4][L8][4] = SPACE$(TRUNC(2 - LEN(g.MittelfeldT$[L4][L8][4]))) + g.MittelfeldT$[L4][L8][4];
    L8 = L8 + 1;
  case 0x5F31:
    if (L8 <= 6) { pc = 0x5E9E; continue; }
    g.v16b8$ = g.v16b8$ + g.MittelfeldT$[L4][1][4] + g.MittelfeldT$[L4][2][4] + g.MittelfeldT$[L4][3][4] + g.MittelfeldT$[L4][4][4];
    g.v16b8$ = g.v16b8$ + g.MittelfeldT$[L4][5][4] + g.MittelfeldT$[L4][6][4];
    L8 = 1;
    pc = 0x6078; continue;
  case 0x5FE5:
    g.StuermerT$[L4][L8][4] = STR$(g.Stuermer[L4][L8][4]);
    g.StuermerT$[L4][L8][4] = SPACE$(TRUNC(2 - LEN(g.StuermerT$[L4][L8][4]))) + g.StuermerT$[L4][L8][4];
    L8 = L8 + 1;
  case 0x6078:
    if (L8 <= 6) { pc = 0x5FE5; continue; }
    g.v16b8$ = g.v16b8$ + g.StuermerT$[L4][1][4] + g.StuermerT$[L4][2][4] + g.StuermerT$[L4][3][4] + g.StuermerT$[L4][4][4];
    g.v16b8$ = g.v16b8$ + g.StuermerT$[L4][5][4] + g.StuermerT$[L4][6][4];
    KANAL(1);
    FPRINT(1, g.v16b8$);
    g.v16b8$ = "";
    L4 = L4 + 1;
  case 0x6149:
    if (L4 <= Lc) { pc = 0x5C72; continue; }
    return;
  default: throw new Error("Sprungziel " + pc);
  }
}
async function P12_6166() {
  let L4 = 0, L8 = 0, Lc = 0;
  let pc = 0;
  for (;;) switch (pc) {
  case 0:
    Lc = g.Spielerzahl;
    L4 = 1;
    pc = 0x64B3; continue;
  case 0x6180:
    L8 = 1;
    pc = 0x61B7; continue;
  case 0x6186:
    g.TorhueterT$[L4][L8][7] = STR$(g.Torhueter[L4][L8][7]);
    L8 = L8 + 1;
  case 0x61B7:
    if (L8 <= 2) { pc = 0x6186; continue; }
    g.v16b8$ = g.TorhueterT$[L4][1][7] + g.TorhueterT$[L4][2][7];
    L8 = 1;
    pc = 0x622C; continue;
  case 0x61FB:
    g.VerteidigerT$[L4][L8][7] = STR$(g.Verteidiger[L4][L8][7]);
    L8 = L8 + 1;
  case 0x622C:
    if (L8 <= 6) { pc = 0x61FB; continue; }
    g.v16b8$ = g.v16b8$ + g.VerteidigerT$[L4][1][7] + g.VerteidigerT$[L4][2][7] + g.VerteidigerT$[L4][3][7] + g.VerteidigerT$[L4][4][7];
    g.v16b8$ = g.v16b8$ + g.VerteidigerT$[L4][5][7] + g.VerteidigerT$[L4][6][7];
    L8 = 1;
    pc = 0x630A; continue;
  case 0x62D9:
    g.MittelfeldT$[L4][L8][7] = STR$(g.Mittelfeld[L4][L8][7]);
    L8 = L8 + 1;
  case 0x630A:
    if (L8 <= 6) { pc = 0x62D9; continue; }
    g.v16b8$ = g.v16b8$ + g.MittelfeldT$[L4][1][7] + g.MittelfeldT$[L4][2][7] + g.MittelfeldT$[L4][3][7] + g.MittelfeldT$[L4][4][7];
    g.v16b8$ = g.v16b8$ + g.MittelfeldT$[L4][5][7] + g.MittelfeldT$[L4][6][7];
    L8 = 1;
    pc = 0x63E8; continue;
  case 0x63B7:
    g.StuermerT$[L4][L8][7] = STR$(g.Stuermer[L4][L8][7]);
    L8 = L8 + 1;
  case 0x63E8:
    if (L8 <= 6) { pc = 0x63B7; continue; }
    g.v16b8$ = g.v16b8$ + g.StuermerT$[L4][1][7] + g.StuermerT$[L4][2][7] + g.StuermerT$[L4][3][7] + g.StuermerT$[L4][4][7];
    g.v16b8$ = g.v16b8$ + g.StuermerT$[L4][5][7] + g.StuermerT$[L4][6][7];
    KANAL(1);
    FPRINT(1, g.v16b8$);
    g.v16b8$ = "";
    L4 = L4 + 1;
  case 0x64B3:
    if (L4 <= Lc) { pc = 0x6180; continue; }
    return;
  default: throw new Error("Sprungziel " + pc);
  }
}
async function P12_64D0() {
  let L4 = 0, L8 = 0, Lc = 0;
  let pc = 0;
  for (;;) switch (pc) {
  case 0:
    Lc = g.Spielerzahl;
    L4 = 1;
    pc = 0x69C1; continue;
  case 0x64EA:
    L8 = 1;
    pc = 0x6584; continue;
  case 0x64F1:
    g.TorhueterT$[L4][L8][5] = STR$(g.Torhueter[L4][L8][5]);
    g.TorhueterT$[L4][L8][5] = SPACE$(TRUNC(2 - LEN(g.TorhueterT$[L4][L8][5]))) + g.TorhueterT$[L4][L8][5];
    L8 = L8 + 1;
  case 0x6584:
    if (L8 <= 2) { pc = 0x64F1; continue; }
    g.v16b8$ = g.TorhueterT$[L4][1][5] + g.TorhueterT$[L4][2][5];
    L8 = 1;
    pc = 0x6662; continue;
  case 0x65CF:
    g.VerteidigerT$[L4][L8][5] = STR$(g.Verteidiger[L4][L8][5]);
    g.VerteidigerT$[L4][L8][5] = SPACE$(TRUNC(2 - LEN(g.VerteidigerT$[L4][L8][5]))) + g.VerteidigerT$[L4][L8][5];
    L8 = L8 + 1;
  case 0x6662:
    if (L8 <= 6) { pc = 0x65CF; continue; }
    g.v16b8$ = g.v16b8$ + g.VerteidigerT$[L4][1][5] + g.VerteidigerT$[L4][2][5] + g.VerteidigerT$[L4][3][5] + g.VerteidigerT$[L4][4][5];
    g.v16b8$ = g.v16b8$ + g.VerteidigerT$[L4][5][5] + g.VerteidigerT$[L4][6][5];
    L8 = 1;
    pc = 0x67A9; continue;
  case 0x6716:
    g.MittelfeldT$[L4][L8][5] = STR$(g.Mittelfeld[L4][L8][5]);
    g.MittelfeldT$[L4][L8][5] = SPACE$(TRUNC(2 - LEN(g.MittelfeldT$[L4][L8][5]))) + g.MittelfeldT$[L4][L8][5];
    L8 = L8 + 1;
  case 0x67A9:
    if (L8 <= 6) { pc = 0x6716; continue; }
    g.v16b8$ = g.v16b8$ + g.MittelfeldT$[L4][1][5] + g.MittelfeldT$[L4][2][5] + g.MittelfeldT$[L4][3][5] + g.MittelfeldT$[L4][4][5];
    g.v16b8$ = g.v16b8$ + g.MittelfeldT$[L4][5][5] + g.MittelfeldT$[L4][6][5];
    L8 = 1;
    pc = 0x68F0; continue;
  case 0x685D:
    g.StuermerT$[L4][L8][5] = STR$(g.Stuermer[L4][L8][5]);
    g.StuermerT$[L4][L8][5] = SPACE$(TRUNC(2 - LEN(g.StuermerT$[L4][L8][5]))) + g.StuermerT$[L4][L8][5];
    L8 = L8 + 1;
  case 0x68F0:
    if (L8 <= 6) { pc = 0x685D; continue; }
    g.v16b8$ = g.v16b8$ + g.StuermerT$[L4][1][5] + g.StuermerT$[L4][2][5] + g.StuermerT$[L4][3][5] + g.StuermerT$[L4][4][5];
    g.v16b8$ = g.v16b8$ + g.StuermerT$[L4][5][5] + g.StuermerT$[L4][6][5];
    KANAL(1);
    FPRINT(1, g.v16b8$);
    g.v16b8$ = "";
    L4 = L4 + 1;
  case 0x69C1:
    if (L4 <= Lc) { pc = 0x64EA; continue; }
    return;
  default: throw new Error("Sprungziel " + pc);
  }
}
async function P12_69DE() {
  let L4 = 0, L8 = 0, Lc = 0;
  let pc = 0;
  for (;;) switch (pc) {
  case 0:
    Lc = g.Spielerzahl;
    L4 = 1;
    pc = 0x6F67; continue;
  case 0x69F8:
    L8 = 1;
    pc = 0x6A92; continue;
  case 0x69FF:
    g.TorhueterT$[L4][L8][8] = STR$(g.Torhueter[L4][L8][8]);
    g.TorhueterT$[L4][L8][8] = SPACE$(TRUNC(3 - LEN(g.TorhueterT$[L4][L8][8]))) + g.TorhueterT$[L4][L8][8];
    L8 = L8 + 1;
  case 0x6A92:
    if (L8 <= 2) { pc = 0x69FF; continue; }
    g.v16b8$ = g.TorhueterT$[L4][1][8] + g.TorhueterT$[L4][2][8];
    L8 = 1;
    pc = 0x6B70; continue;
  case 0x6ADD:
    g.VerteidigerT$[L4][L8][8] = STR$(g.Verteidiger[L4][L8][8]);
    g.VerteidigerT$[L4][L8][8] = SPACE$(TRUNC(3 - LEN(g.VerteidigerT$[L4][L8][8]))) + g.VerteidigerT$[L4][L8][8];
    L8 = L8 + 1;
  case 0x6B70:
    if (L8 <= 6) { pc = 0x6ADD; continue; }
    g.v16b8$ = g.v16b8$ + g.VerteidigerT$[L4][1][8] + g.VerteidigerT$[L4][2][8] + g.VerteidigerT$[L4][3][8] + g.VerteidigerT$[L4][4][8];
    g.v16b8$ = g.v16b8$ + g.VerteidigerT$[L4][5][8] + g.VerteidigerT$[L4][6][8];
    L8 = 1;
    pc = 0x6CB7; continue;
  case 0x6C24:
    g.MittelfeldT$[L4][L8][8] = STR$(g.Mittelfeld[L4][L8][8]);
    g.MittelfeldT$[L4][L8][8] = SPACE$(TRUNC(3 - LEN(g.MittelfeldT$[L4][L8][8]))) + g.MittelfeldT$[L4][L8][8];
    L8 = L8 + 1;
  case 0x6CB7:
    if (L8 <= 6) { pc = 0x6C24; continue; }
    g.v16b8$ = g.v16b8$ + g.MittelfeldT$[L4][1][8] + g.MittelfeldT$[L4][2][8] + g.MittelfeldT$[L4][3][8] + g.MittelfeldT$[L4][4][8];
    g.v16b8$ = g.v16b8$ + g.MittelfeldT$[L4][5][8] + g.MittelfeldT$[L4][6][8];
    L8 = 1;
    pc = 0x6DFE; continue;
  case 0x6D6B:
    g.StuermerT$[L4][L8][8] = STR$(g.Stuermer[L4][L8][8]);
    g.StuermerT$[L4][L8][8] = SPACE$(TRUNC(3 - LEN(g.StuermerT$[L4][L8][8]))) + g.StuermerT$[L4][L8][8];
    L8 = L8 + 1;
  case 0x6DFE:
    if (L8 <= 6) { pc = 0x6D6B; continue; }
    g.A2060$[L4][1][8] = STR$(g.Trainer[L4][1][8]);
    g.A2060$[L4][1][8] = SPACE$(TRUNC(3 - LEN(g.A2060$[L4][1][8]))) + g.A2060$[L4][1][8];
    g.v16b8$ = g.v16b8$ + g.StuermerT$[L4][1][8] + g.StuermerT$[L4][2][8] + g.StuermerT$[L4][3][8] + g.StuermerT$[L4][4][8];
    g.v16b8$ = g.v16b8$ + g.StuermerT$[L4][5][8] + g.StuermerT$[L4][6][8] + g.A2060$[L4][1][8];
    KANAL(1);
    FPRINT(1, g.v16b8$);
    g.v16b8$ = "";
    L4 = L4 + 1;
  case 0x6F67:
    if (L4 <= Lc) { pc = 0x69F8; continue; }
    g.v16b8$ = "";
    return;
  default: throw new Error("Sprungziel " + pc);
  }
}
async function P12_6F8C() {
  let L4 = 0, L8 = 0, Lc = 0;
  let pc = 0;
  for (;;) switch (pc) {
  case 0:
    Lc = g.Spielerzahl;
    L4 = 1;
    pc = 0x747D; continue;
  case 0x6FA6:
    L8 = 1;
    pc = 0x7040; continue;
  case 0x6FAD:
    g.TorhueterT$[L4][L8][9] = STR$(g.Torhueter[L4][L8][9]);
    g.TorhueterT$[L4][L8][9] = SPACE$(TRUNC(2 - LEN(g.TorhueterT$[L4][L8][9]))) + g.TorhueterT$[L4][L8][9];
    L8 = L8 + 1;
  case 0x7040:
    if (L8 <= 2) { pc = 0x6FAD; continue; }
    g.v16b8$ = g.TorhueterT$[L4][1][9] + g.TorhueterT$[L4][2][9];
    L8 = 1;
    pc = 0x711E; continue;
  case 0x708B:
    g.VerteidigerT$[L4][L8][9] = STR$(g.Verteidiger[L4][L8][9]);
    g.VerteidigerT$[L4][L8][9] = SPACE$(TRUNC(2 - LEN(g.VerteidigerT$[L4][L8][9]))) + g.VerteidigerT$[L4][L8][9];
    L8 = L8 + 1;
  case 0x711E:
    if (L8 <= 6) { pc = 0x708B; continue; }
    g.v16b8$ = g.v16b8$ + g.VerteidigerT$[L4][1][9] + g.VerteidigerT$[L4][2][9] + g.VerteidigerT$[L4][3][9] + g.VerteidigerT$[L4][4][9];
    g.v16b8$ = g.v16b8$ + g.VerteidigerT$[L4][5][9] + g.VerteidigerT$[L4][6][9];
    L8 = 1;
    pc = 0x7265; continue;
  case 0x71D2:
    g.MittelfeldT$[L4][L8][9] = STR$(g.Mittelfeld[L4][L8][9]);
    g.MittelfeldT$[L4][L8][9] = SPACE$(TRUNC(2 - LEN(g.MittelfeldT$[L4][L8][9]))) + g.MittelfeldT$[L4][L8][9];
    L8 = L8 + 1;
  case 0x7265:
    if (L8 <= 6) { pc = 0x71D2; continue; }
    g.v16b8$ = g.v16b8$ + g.MittelfeldT$[L4][1][9] + g.MittelfeldT$[L4][2][9] + g.MittelfeldT$[L4][3][9] + g.MittelfeldT$[L4][4][9];
    g.v16b8$ = g.v16b8$ + g.MittelfeldT$[L4][5][9] + g.MittelfeldT$[L4][6][9];
    L8 = 1;
    pc = 0x73AC; continue;
  case 0x7319:
    g.StuermerT$[L4][L8][9] = STR$(g.Stuermer[L4][L8][9]);
    g.StuermerT$[L4][L8][9] = SPACE$(TRUNC(2 - LEN(g.StuermerT$[L4][L8][9]))) + g.StuermerT$[L4][L8][9];
    L8 = L8 + 1;
  case 0x73AC:
    if (L8 <= 6) { pc = 0x7319; continue; }
    g.v16b8$ = g.v16b8$ + g.StuermerT$[L4][1][9] + g.StuermerT$[L4][2][9] + g.StuermerT$[L4][3][9] + g.StuermerT$[L4][4][9];
    g.v16b8$ = g.v16b8$ + g.StuermerT$[L4][5][9] + g.StuermerT$[L4][6][9];
    KANAL(1);
    FPRINT(1, g.v16b8$);
    g.v16b8$ = "";
    L4 = L4 + 1;
  case 0x747D:
    if (L4 <= Lc) { pc = 0x6FA6; continue; }
    return;
  default: throw new Error("Sprungziel " + pc);
  }
}
async function P12_749A() {
  let L4 = 0, L8 = 0, Lc = 0;
  let pc = 0;
  for (;;) switch (pc) {
  case 0:
    Lc = g.Spielerzahl;
    L4 = 1;
    pc = 0x798B; continue;
  case 0x74B4:
    L8 = 1;
    pc = 0x754E; continue;
  case 0x74BB:
    g.TorhueterT$[L4][L8][6] = STR$(g.Torhueter[L4][L8][6]);
    g.TorhueterT$[L4][L8][6] = SPACE$(TRUNC(2 - LEN(g.TorhueterT$[L4][L8][6]))) + g.TorhueterT$[L4][L8][6];
    L8 = L8 + 1;
  case 0x754E:
    if (L8 <= 2) { pc = 0x74BB; continue; }
    g.v16b8$ = g.TorhueterT$[L4][1][6] + g.TorhueterT$[L4][2][6];
    L8 = 1;
    pc = 0x762C; continue;
  case 0x7599:
    g.VerteidigerT$[L4][L8][6] = STR$(g.Verteidiger[L4][L8][6]);
    g.VerteidigerT$[L4][L8][6] = SPACE$(TRUNC(2 - LEN(g.VerteidigerT$[L4][L8][6]))) + g.VerteidigerT$[L4][L8][6];
    L8 = L8 + 1;
  case 0x762C:
    if (L8 <= 6) { pc = 0x7599; continue; }
    g.v16b8$ = g.v16b8$ + g.VerteidigerT$[L4][1][6] + g.VerteidigerT$[L4][2][6] + g.VerteidigerT$[L4][3][6] + g.VerteidigerT$[L4][4][6];
    g.v16b8$ = g.v16b8$ + g.VerteidigerT$[L4][5][6] + g.VerteidigerT$[L4][6][6];
    L8 = 1;
    pc = 0x7773; continue;
  case 0x76E0:
    g.MittelfeldT$[L4][L8][6] = STR$(g.Mittelfeld[L4][L8][6]);
    g.MittelfeldT$[L4][L8][6] = SPACE$(TRUNC(2 - LEN(g.MittelfeldT$[L4][L8][6]))) + g.MittelfeldT$[L4][L8][6];
    L8 = L8 + 1;
  case 0x7773:
    if (L8 <= 6) { pc = 0x76E0; continue; }
    g.v16b8$ = g.v16b8$ + g.MittelfeldT$[L4][1][6] + g.MittelfeldT$[L4][2][6] + g.MittelfeldT$[L4][3][6] + g.MittelfeldT$[L4][4][6];
    g.v16b8$ = g.v16b8$ + g.MittelfeldT$[L4][5][6] + g.MittelfeldT$[L4][6][6];
    L8 = 1;
    pc = 0x78BA; continue;
  case 0x7827:
    g.StuermerT$[L4][L8][6] = STR$(g.Stuermer[L4][L8][6]);
    g.StuermerT$[L4][L8][6] = SPACE$(TRUNC(2 - LEN(g.StuermerT$[L4][L8][6]))) + g.StuermerT$[L4][L8][6];
    L8 = L8 + 1;
  case 0x78BA:
    if (L8 <= 6) { pc = 0x7827; continue; }
    g.v16b8$ = g.v16b8$ + g.StuermerT$[L4][1][6] + g.StuermerT$[L4][2][6] + g.StuermerT$[L4][3][6] + g.StuermerT$[L4][4][6];
    g.v16b8$ = g.v16b8$ + g.StuermerT$[L4][5][6] + g.StuermerT$[L4][6][6];
    KANAL(1);
    FPRINT(1, g.v16b8$);
    g.v16b8$ = "";
    L4 = L4 + 1;
  case 0x798B:
    if (L4 <= Lc) { pc = 0x74B4; continue; }
    g.v16b8$ = "";
    return;
  default: throw new Error("Sprungziel " + pc);
  }
}
async function P12_79B0() {
  let L4 = 0, L8 = 0, Lc = 0;
  let pc = 0;
  for (;;) switch (pc) {
  case 0:
    Lc = g.Spielerzahl;
    L4 = 1;
    pc = 0x7DC0; continue;
  case 0x79CA:
    L8 = 1;
    pc = 0x7A64; continue;
  case 0x79D1:
    g.VerteidigerT$[L4][L8][12] = STR$(g.Verteidiger[L4][L8][12]);
    g.VerteidigerT$[L4][L8][12] = SPACE$(TRUNC(3 - LEN(g.VerteidigerT$[L4][L8][12]))) + g.VerteidigerT$[L4][L8][12];
    L8 = L8 + 1;
  case 0x7A64:
    if (L8 <= 6) { pc = 0x79D1; continue; }
    g.v16b8$ = g.VerteidigerT$[L4][1][12] + g.VerteidigerT$[L4][2][12] + g.VerteidigerT$[L4][3][12] + g.VerteidigerT$[L4][4][12] + g.VerteidigerT$[L4][5][12] + g.VerteidigerT$[L4][6][12];
    KANAL(1);
    FPRINT(1, g.v16b8$);
    g.v16b8$ = "";
    L8 = 1;
    pc = 0x7BB2; continue;
  case 0x7B1F:
    g.MittelfeldT$[L4][L8][12] = STR$(g.Mittelfeld[L4][L8][12]);
    g.MittelfeldT$[L4][L8][12] = SPACE$(TRUNC(3 - LEN(g.MittelfeldT$[L4][L8][12]))) + g.MittelfeldT$[L4][L8][12];
    L8 = L8 + 1;
  case 0x7BB2:
    if (L8 <= 6) { pc = 0x7B1F; continue; }
    g.v16b8$ = g.MittelfeldT$[L4][1][12] + g.MittelfeldT$[L4][2][12] + g.MittelfeldT$[L4][3][12] + g.MittelfeldT$[L4][4][12] + g.MittelfeldT$[L4][5][12] + g.MittelfeldT$[L4][6][12];
    KANAL(1);
    FPRINT(1, g.v16b8$);
    g.v16b8$ = "";
    L8 = 1;
    pc = 0x7D00; continue;
  case 0x7C6D:
    g.StuermerT$[L4][L8][12] = STR$(g.Stuermer[L4][L8][12]);
    g.StuermerT$[L4][L8][12] = SPACE$(TRUNC(3 - LEN(g.StuermerT$[L4][L8][12]))) + g.StuermerT$[L4][L8][12];
    L8 = L8 + 1;
  case 0x7D00:
    if (L8 <= 6) { pc = 0x7C6D; continue; }
    g.v16b8$ = g.StuermerT$[L4][1][12] + g.StuermerT$[L4][2][12] + g.StuermerT$[L4][3][12] + g.StuermerT$[L4][4][12] + g.StuermerT$[L4][5][12] + g.StuermerT$[L4][6][12];
    KANAL(1);
    FPRINT(1, g.v16b8$);
    g.v16b8$ = "";
    L4 = L4 + 1;
  case 0x7DC0:
    if (L4 <= Lc) { pc = 0x79CA; continue; }
    return;
  default: throw new Error("Sprungziel " + pc);
  }
}
async function P13_0000() {
  let L4 = 0, L8 = 0;
  let pc = 0;
  for (;;) switch (pc) {
  case 0:
    L4 = 1;
    pc = 0x00EF; continue;
  case 0x000E:
    L8 = 1;
    pc = 0x00B4; continue;
  case 0x0015:
    g.A2110$[L4][L8] = STR$(g.A1b30[L4][L8]);
    g.A2110$[L4][L8] = SPACE$(TRUNC(2 - LEN(g.A2110$[L4][L8]))) + g.A2110$[L4][L8];
    g.v16b8$ = g.v16b8$ + g.A2110$[L4][L8];
    L8 = L8 + 1;
  case 0x00B4:
    if (L8 <= 16) { pc = 0x0015; continue; }
    KANAL(1);
    FPRINT(1, g.v16b8$);
    g.v16b8$ = "";
    L4 = L4 + 1;
  case 0x00EF:
    if (L4 <= 4) { pc = 0x000E; continue; }
    return;
  default: throw new Error("Sprungziel " + pc);
  }
}
async function P13_0108() {
  let L4 = 0, L8 = 0, Lc = 0;
  let pc = 0;
  for (;;) switch (pc) {
  case 0:
    Lc = g.Spielerzahl;
    L4 = 1;
    pc = 0x04A3; continue;
  case 0x0122:
    L8 = 1;
    pc = 0x0159; continue;
  case 0x0128:
    g.TorhueterT$[L4][L8][10] = STR$(g.Torhueter[L4][L8][10]);
    L8 = L8 + 1;
  case 0x0159:
    if (L8 <= 2) { pc = 0x0128; continue; }
    g.v16b8$ = g.TorhueterT$[L4][1][10] + g.TorhueterT$[L4][2][10];
    KANAL(1);
    FPRINT(1, g.v16b8$);
    g.v16b8$ = "";
    L8 = 1;
    pc = 0x01E6; continue;
  case 0x01B5:
    g.VerteidigerT$[L4][L8][10] = STR$(g.Verteidiger[L4][L8][10]);
    L8 = L8 + 1;
  case 0x01E6:
    if (L8 <= 6) { pc = 0x01B5; continue; }
    g.v16b8$ = g.VerteidigerT$[L4][1][10] + g.VerteidigerT$[L4][2][10] + g.VerteidigerT$[L4][3][10] + g.VerteidigerT$[L4][4][10] + g.VerteidigerT$[L4][5][10] + g.VerteidigerT$[L4][6][10];
    KANAL(1);
    FPRINT(1, g.v16b8$);
    g.v16b8$ = "";
    L8 = 1;
    pc = 0x02CB; continue;
  case 0x029A:
    g.MittelfeldT$[L4][L8][10] = STR$(g.Mittelfeld[L4][L8][10]);
    L8 = L8 + 1;
  case 0x02CB:
    if (L8 <= 6) { pc = 0x029A; continue; }
    g.v16b8$ = g.MittelfeldT$[L4][1][10] + g.MittelfeldT$[L4][2][10] + g.MittelfeldT$[L4][3][10] + g.MittelfeldT$[L4][4][10] + g.MittelfeldT$[L4][5][10] + g.MittelfeldT$[L4][6][10];
    KANAL(1);
    FPRINT(1, g.v16b8$);
    g.v16b8$ = "";
    L8 = 1;
    pc = 0x03B0; continue;
  case 0x037F:
    g.StuermerT$[L4][L8][10] = STR$(g.Stuermer[L4][L8][10]);
    L8 = L8 + 1;
  case 0x03B0:
    if (L8 <= 6) { pc = 0x037F; continue; }
    g.A2060$[L4][1][10] = STR$(g.Trainer[L4][1][10]);
    g.v16b8$ = g.StuermerT$[L4][1][10] + g.StuermerT$[L4][2][10] + g.StuermerT$[L4][3][10] + g.StuermerT$[L4][4][10] + g.StuermerT$[L4][5][10] + g.StuermerT$[L4][6][10] + g.A2060$[L4][1][10];
    KANAL(1);
    FPRINT(1, g.v16b8$);
    g.v16b8$ = "";
    L4 = L4 + 1;
  case 0x04A3:
    if (L4 <= Lc) { pc = 0x0122; continue; }
    return;
  default: throw new Error("Sprungziel " + pc);
  }
}
async function P13_04C0() {
  let L4 = 0, L8 = 0;
  let pc = 0;
  for (;;) switch (pc) {
  case 0:
    L4 = 1;
    pc = 0x05AF; continue;
  case 0x04CE:
    L8 = 1;
    pc = 0x0574; continue;
  case 0x04D5:
    g.A2120$[L4][L8] = STR$(g.A1b70[L4][L8]);
    g.A2120$[L4][L8] = SPACE$(TRUNC(2 - LEN(g.A2120$[L4][L8]))) + g.A2120$[L4][L8];
    g.v16b8$ = g.v16b8$ + g.A2120$[L4][L8];
    L8 = L8 + 1;
  case 0x0574:
    if (L8 <= 16) { pc = 0x04D5; continue; }
    KANAL(1);
    FPRINT(1, g.v16b8$);
    g.v16b8$ = "";
    L4 = L4 + 1;
  case 0x05AF:
    if (L4 <= 4) { pc = 0x04CE; continue; }
    return;
  default: throw new Error("Sprungziel " + pc);
  }
}
async function P13_05C8() {
  let L4 = 0, Lc = 0;
  let pc = 0;
  for (;;) switch (pc) {
  case 0:
    Lc = g.Spielerzahl;
    L4 = 1;
    pc = 0x0685; continue;
  case 0x05E2:
    g.v16b8$ = g.A1c20$[L4][1] + g.A1c20$[L4][2] + g.A1c20$[L4][3] + g.A1c20$[L4][4] + g.A1c20$[L4][5] + g.A1c20$[L4][6];
    KANAL(1);
    FPRINT(1, g.v16b8$);
    g.v16b8$ = "";
    L4 = L4 + 1;
  case 0x0685:
    if (L4 <= Lc) { pc = 0x05E2; continue; }
    return;
  default: throw new Error("Sprungziel " + pc);
  }
}
async function P13_06A2() {
  let L4 = 0, L8 = 0, Lc = 0;
  let pc = 0;
  for (;;) switch (pc) {
  case 0:
    Lc = g.Spielerzahl;
    L4 = 1;
    pc = 0x07A2; continue;
  case 0x06BC:
    L8 = 1;
    pc = 0x077F; continue;
  case 0x06C3:
    g.A1d80$[L4][L8] = SPACE$(TRUNC(15 - LEN(g.A1d80$[L4][L8]))) + g.A1d80$[L4][L8];
    g.v16b8$ = g.v16b8$ + g.A1d80$[L4][L8];
    if (!((L8 === 20) || (L8 === 10))) { pc = 0x0773; continue; }
    KANAL(1);
    FPRINT(1, g.v16b8$);
    g.v16b8$ = "";
  case 0x0773:
    L8 = L8 + 1;
  case 0x077F:
    if (L8 <= 20) { pc = 0x06C3; continue; }
    L4 = L4 + 1;
  case 0x07A2:
    if (L4 <= Lc) { pc = 0x06BC; continue; }
    return;
  default: throw new Error("Sprungziel " + pc);
  }
}
async function P13_07BE() {
  let L2 = 0, L4 = 0;
  let pc = 0;
  for (;;) switch (pc) {
  case 0:
    L4 = 1;
    pc = 0x07E8; continue;
  case 0x07C9:
    g.v16b8$ = g.v16b8$ + g.DFBPaarung$[L4];
    L4 = L4 + 1;
  case 0x07E8:
    if (L4 <= 64) { pc = 0x07C9; continue; }
    KANAL(1);
    FPRINT(1, g.v16b8$);
    g.v16b8$ = "";
    L4 = 0;
    L2 = 0;
    return;
  default: throw new Error("Sprungziel " + pc);
  }
}
async function P13_081C() {
  let L14 = 0, L2 = 0, L4 = 0, L6 = 0, L8 = 0, La = 0, Lc = 0;
  let pc = 0;
  for (;;) switch (pc) {
  case 0:
    L14 = 4;
    L8 = 1;
    if (1 <= 4) { pc = 0x0849; continue; }
    pc = 0x0908; continue;
  case 0x0849:
    Lc = 1;
    pc = 0x08C4; continue;
  case 0x084F:
    g.A2140$[TRUNC(L8)][Lc] = STR$(g.DFBDabei[TRUNC(L8)][Lc]);
    g.v16b8$ = g.v16b8$ + g.A2140$[TRUNC(L8)][Lc];
    Lc = Lc + 1;
  case 0x08C4:
    if (Lc <= 16) { pc = 0x084F; continue; }
    KANAL(1);
    FPRINT(1, g.v16b8$);
    g.v16b8$ = "";
    L8 = 1 + L8;
    if (L8 > L14) { pc = 0x0908; continue; }
    pc = 0x0849; continue;
  case 0x0908:
    L8 = 0;
    L6 = 0;
    L4 = 0;
    L2 = 0;
    Lc = 0;
    La = 0;
    return;
  default: throw new Error("Sprungziel " + pc);
  }
}
async function P13_0922() {
  let L4 = 0, Lc = 0;
  let pc = 0;
  for (;;) switch (pc) {
  case 0:
    Lc = g.Spielerzahl;
    L4 = 1;
    pc = 0x0992; continue;
  case 0x093B:
    g.v16b8$ = g.v16b8$ + g.A1d70$[L4][1] + g.A1d70$[L4][2];
    KANAL(1);
    FPRINT(1, g.v16b8$);
    g.v16b8$ = "";
    L4 = L4 + 1;
  case 0x0992:
    if (L4 <= Lc) { pc = 0x093B; continue; }
    return;
  default: throw new Error("Sprungziel " + pc);
  }
}
async function P13_09A8() {
  let L4 = 0, L8 = 0;
  let pc = 0;
  for (;;) switch (pc) {
  case 0:
    L4 = 1;
    pc = 0x0A97; continue;
  case 0x09B6:
    L8 = 1;
    pc = 0x0A5C; continue;
  case 0x09BD:
    g.A2130$[L4][L8] = STR$(g.A1a90[L4][L8]);
    g.A2130$[L4][L8] = SPACE$(TRUNC(2 - LEN(g.A2130$[L4][L8]))) + g.A2130$[L4][L8];
    g.v16b8$ = g.v16b8$ + g.A2130$[L4][L8];
    L8 = L8 + 1;
  case 0x0A5C:
    if (L8 <= 16) { pc = 0x09BD; continue; }
    KANAL(1);
    FPRINT(1, g.v16b8$);
    g.v16b8$ = "";
    L4 = L4 + 1;
  case 0x0A97:
    if (L4 <= 4) { pc = 0x09B6; continue; }
    return;
  default: throw new Error("Sprungziel " + pc);
  }
}
async function P13_0AB0() {
  let L4 = 0, L8 = 0;
  let pc = 0;
  for (;;) switch (pc) {
  case 0:
    L4 = 1;
    pc = 0x0B9F; continue;
  case 0x0ABE:
    L8 = 1;
    pc = 0x0B64; continue;
  case 0x0AC5:
    g.A2160$[L4][L8] = STR$(g.A1b40[L4][L8]);
    g.A2160$[L4][L8] = SPACE$(TRUNC(2 - LEN(g.A2160$[L4][L8]))) + g.A2160$[L4][L8];
    g.v16b8$ = g.v16b8$ + g.A2160$[L4][L8];
    L8 = L8 + 1;
  case 0x0B64:
    if (L8 <= 16) { pc = 0x0AC5; continue; }
    KANAL(1);
    FPRINT(1, g.v16b8$);
    g.v16b8$ = "";
    L4 = L4 + 1;
  case 0x0B9F:
    if (L4 <= 2) { pc = 0x0ABE; continue; }
    return;
  default: throw new Error("Sprungziel " + pc);
  }
}
async function P13_0BB8() {
  let L14 = 0, L2 = 0, L4 = 0, L6 = 0, L8 = 0, La = 0, Lc = 0;
  let pc = 0;
  for (;;) switch (pc) {
  case 0:
    L14 = 8;
    L8 = 1;
    if (1 <= 8) { pc = 0x0BE5; continue; }
    pc = 0x0CA4; continue;
  case 0x0BE5:
    Lc = 1;
    pc = 0x0C60; continue;
  case 0x0BEB:
    g.A2180$[TRUNC(L8)][Lc] = STR$(g.EuropaDabei[TRUNC(L8)][Lc]);
    g.v16b8$ = g.v16b8$ + g.A2180$[TRUNC(L8)][Lc];
    Lc = Lc + 1;
  case 0x0C60:
    if (Lc <= 16) { pc = 0x0BEB; continue; }
    KANAL(1);
    FPRINT(1, g.v16b8$);
    g.v16b8$ = "";
    L8 = 1 + L8;
    if (L8 > L14) { pc = 0x0CA4; continue; }
    pc = 0x0BE5; continue;
  case 0x0CA4:
    L8 = 0;
    L6 = 0;
    L4 = 0;
    L2 = 0;
    Lc = 0;
    La = 0;
    return;
  default: throw new Error("Sprungziel " + pc);
  }
}
async function P13_0CBE() {
  let L2 = 0, L4 = 0;
  let pc = 0;
  for (;;) switch (pc) {
  case 0:
    L4 = 1;
    pc = 0x0CE8; continue;
  case 0x0CC9:
    g.v16b8$ = g.v16b8$ + g.EuropaPaarung$[L4];
    L4 = L4 + 1;
  case 0x0CE8:
    if (L4 <= 64) { pc = 0x0CC9; continue; }
    KANAL(1);
    FPRINT(1, g.v16b8$);
    g.v16b8$ = "";
    L4 = 0;
    L2 = 0;
    return;
  default: throw new Error("Sprungziel " + pc);
  }
}
async function P13_0D1C() {
  let L4 = 0, Lc = 0;
  let pc = 0;
  for (;;) switch (pc) {
  case 0:
    Lc = g.Spielerzahl;
    L4 = 1;
    pc = 0x0D8C; continue;
  case 0x0D35:
    g.v16b8$ = g.v16b8$ + g.A1d90$[L4][1] + g.A1d90$[L4][2];
    KANAL(1);
    FPRINT(1, g.v16b8$);
    g.v16b8$ = "";
    L4 = L4 + 1;
  case 0x0D8C:
    if (L4 <= Lc) { pc = 0x0D35; continue; }
    return;
  default: throw new Error("Sprungziel " + pc);
  }
}
async function P13_0DA2() {
  let L4 = 0, L8 = 0;
  let pc = 0;
  for (;;) switch (pc) {
  case 0:
    L4 = 1;
    pc = 0x0E91; continue;
  case 0x0DB0:
    L8 = 1;
    pc = 0x0E56; continue;
  case 0x0DB7:
    g.A21a0$[L4][L8] = STR$(g.A1b50[L4][L8]);
    g.A21a0$[L4][L8] = SPACE$(TRUNC(2 - LEN(g.A21a0$[L4][L8]))) + g.A21a0$[L4][L8];
    g.v16b8$ = g.v16b8$ + g.A21a0$[L4][L8];
    L8 = L8 + 1;
  case 0x0E56:
    if (L8 <= 16) { pc = 0x0DB7; continue; }
    KANAL(1);
    FPRINT(1, g.v16b8$);
    g.v16b8$ = "";
    L4 = L4 + 1;
  case 0x0E91:
    if (L4 <= 2) { pc = 0x0DB0; continue; }
    return;
  default: throw new Error("Sprungziel " + pc);
  }
}
async function P13_0EAA() {
  let L4 = 0, L8 = 0;
  let pc = 0;
  for (;;) switch (pc) {
  case 0:
    L4 = 1;
    pc = 0x0F99; continue;
  case 0x0EB8:
    L8 = 1;
    pc = 0x0F5E; continue;
  case 0x0EBF:
    g.A21b0$[L4][L8] = STR$(g.A1aa0[L4][L8]);
    g.A21b0$[L4][L8] = SPACE$(TRUNC(2 - LEN(g.A21b0$[L4][L8]))) + g.A21b0$[L4][L8];
    g.v16b8$ = g.v16b8$ + g.A21b0$[L4][L8];
    L8 = L8 + 1;
  case 0x0F5E:
    if (L8 <= 16) { pc = 0x0EBF; continue; }
    KANAL(1);
    FPRINT(1, g.v16b8$);
    g.v16b8$ = "";
    L4 = L4 + 1;
  case 0x0F99:
    if (L4 <= 8) { pc = 0x0EB8; continue; }
    return;
  default: throw new Error("Sprungziel " + pc);
  }
}
async function P13_0FB2() {
  let L4 = 0, L8 = 0;
  let pc = 0;
  for (;;) switch (pc) {
  case 0:
    L4 = 1;
    pc = 0x1019; continue;
  case 0x0FBF:
    L8 = 1;
    pc = 0x0FE4; continue;
  case 0x0FC5:
    g.v16b8$ = g.v16b8$ + g.System$[L4][L8];
    L8 = L8 + 1;
  case 0x0FE4:
    if (L8 <= 16) { pc = 0x0FC5; continue; }
    KANAL(1);
    FPRINT(1, g.v16b8$);
    g.v16b8$ = "";
    L4 = L4 + 1;
  case 0x1019:
    if (L4 <= 10) { pc = 0x0FBF; continue; }
    return;
  default: throw new Error("Sprungziel " + pc);
  }
}
async function P13_102C() {
  let L8 = 0;
  let pc = 0;
  for (;;) switch (pc) {
  case 0:
    L8 = 10;
    g.v1318 = 1;
  case 0x103F:
    g.v138c = 1;
    pc = 0x10BF; continue;
  case 0x1045:
    g.A21d0$[TRUNC(g.v1318)][g.v138c] = STR$(g.WeltDabei[TRUNC(g.v1318)][g.v138c]);
    g.v16b8$ = g.v16b8$ + g.A21d0$[TRUNC(g.v1318)][g.v138c];
    g.v138c = g.v138c + 1;
  case 0x10BF:
    if (g.v138c <= 16) { pc = 0x1045; continue; }
    KANAL(1);
    FPRINT(1, g.v16b8$);
    g.v16b8$ = "";
    g.v1318 = 1 + g.v1318;
    if (g.v1318 > L8) { pc = 0x1108; continue; }
    pc = 0x103F; continue;
  case 0x1108:
    return;
  default: throw new Error("Sprungziel " + pc);
  }
}
async function P13_110E() {
  let pc = 0;
  for (;;) switch (pc) {
  case 0:
    g.v13a0 = 1;
    pc = 0x113A; continue;
  case 0x1117:
    g.v16b8$ = g.v16b8$ + g.WeltPaarung$[g.v13a0];
    g.v13a0 = g.v13a0 + 1;
  case 0x113A:
    if (g.v13a0 <= 32) { pc = 0x1117; continue; }
    KANAL(1);
    FPRINT(1, g.v16b8$);
    g.v16b8$ = "";
    g.v13a0 = 0;
    g.v13a0 = 33;
    pc = 0x1195; continue;
  case 0x1172:
    g.v16b8$ = g.v16b8$ + g.WeltPaarung$[g.v13a0];
    g.v13a0 = g.v13a0 + 1;
  case 0x1195:
    if (g.v13a0 <= 64) { pc = 0x1172; continue; }
    KANAL(1);
    FPRINT(1, g.v16b8$);
    g.v16b8$ = "";
    g.v13a0 = 0;
    return;
  default: throw new Error("Sprungziel " + pc);
  }
}
async function P13_11CA() {
  let L4 = 0;
  let pc = 0;
  for (;;) switch (pc) {
  case 0:
    L4 = g.Spielerzahl;
    g.v138c = 1;
    pc = 0x1239; continue;
  case 0x11DF:
    g.v16b8$ = g.v16b8$ + g.A1da0$[g.v138c][1] + g.A1da0$[g.v138c][2];
    KANAL(1);
    FPRINT(1, g.v16b8$);
    g.v16b8$ = "";
    g.v138c = g.v138c + 1;
  case 0x1239:
    if (g.v138c <= L4) { pc = 0x11DF; continue; }
    return;
  default: throw new Error("Sprungziel " + pc);
  }
}
async function P13_1250() {
  let L4 = 0, L8 = 0;
  let pc = 0;
  for (;;) switch (pc) {
  case 0:
    L4 = 1;
    pc = 0x133F; continue;
  case 0x125E:
    L8 = 1;
    pc = 0x1304; continue;
  case 0x1265:
    g.A21f0$[L4][L8] = STR$(g.A1ab0[L4][L8]);
    g.A21f0$[L4][L8] = SPACE$(TRUNC(2 - LEN(g.A21f0$[L4][L8]))) + g.A21f0$[L4][L8];
    g.v16b8$ = g.v16b8$ + g.A21f0$[L4][L8];
    L8 = L8 + 1;
  case 0x1304:
    if (L8 <= 16) { pc = 0x1265; continue; }
    KANAL(1);
    FPRINT(1, g.v16b8$);
    g.v16b8$ = "";
    L4 = L4 + 1;
  case 0x133F:
    if (L4 <= 10) { pc = 0x125E; continue; }
    return;
  default: throw new Error("Sprungziel " + pc);
  }
}
async function P13_1358() {
  let L4 = 0, L8 = 0;
  let pc = 0;
  for (;;) switch (pc) {
  case 0:
    L4 = 1;
    pc = 0x1447; continue;
  case 0x1366:
    L8 = 1;
    pc = 0x140C; continue;
  case 0x136D:
    g.A2210$[L4][L8] = STR$(g.A1b60[L4][L8]);
    g.A2210$[L4][L8] = SPACE$(TRUNC(2 - LEN(g.A2210$[L4][L8]))) + g.A2210$[L4][L8];
    g.v16b8$ = g.v16b8$ + g.A2210$[L4][L8];
    L8 = L8 + 1;
  case 0x140C:
    if (L8 <= 16) { pc = 0x136D; continue; }
    KANAL(1);
    FPRINT(1, g.v16b8$);
    g.v16b8$ = "";
    L4 = L4 + 1;
  case 0x1447:
    if (L4 <= 2) { pc = 0x1366; continue; }
    return;
  default: throw new Error("Sprungziel " + pc);
  }
}
async function P13_1460() {
  let L4 = 0, L8 = 0;
  let pc = 0;
  for (;;) switch (pc) {
  case 0:
    L8 = g.Spielerzahl;
    L4 = 1;
    pc = 0x14DB; continue;
  case 0x1477:
    g.v16b8$ = g.A1e40$[L4][1] + g.A1e40$[L4][2] + g.A1e40$[L4][3];
    KANAL(1);
    FPRINT(1, g.v16b8$);
    g.v16b8$ = "";
    L4 = L4 + 1;
  case 0x14DB:
    if (L4 <= L8) { pc = 0x1477; continue; }
    return;
  default: throw new Error("Sprungziel " + pc);
  }
}
async function P13_14F2() {
  let pc = 0;
  for (;;) switch (pc) {
  case 0:
    g.v138c = 1;
    pc = 0x1546; continue;
  case 0x14FB:
    g.A1e30$[g.v138c] = STR$(g.A1b00[g.v138c]);
    g.v16b8$ = g.v16b8$ + g.A1e30$[g.v138c];
    g.v138c = g.v138c + 1;
  case 0x1546:
    if (g.v138c <= 20) { pc = 0x14FB; continue; }
    KANAL(1);
    FPRINT(1, g.v16b8$);
    g.v16b8$ = "";
    g.v138c = 1;
    pc = 0x15C1; continue;
  case 0x1576:
    g.A2030$[g.v138c] = STR$(g.A1b10[g.v138c]);
    g.v16b8$ = g.v16b8$ + g.A2030$[g.v138c];
    g.v138c = g.v138c + 1;
  case 0x15C1:
    if (g.v138c <= 20) { pc = 0x1576; continue; }
    KANAL(1);
    FPRINT(1, g.v16b8$);
    g.v16b8$ = "";
    return;
  default: throw new Error("Sprungziel " + pc);
  }
}
async function P13_15EE() {
  let L4 = 0, L8 = 0, Lc = 0;
  let pc = 0;
  for (;;) switch (pc) {
  case 0:
    Lc = g.Spielerzahl;
    L4 = 1;
    pc = 0x19FE; continue;
  case 0x1608:
    L8 = 1;
    pc = 0x16A2; continue;
  case 0x160F:
    g.VerteidigerT$[L4][L8][13] = STR$(g.Verteidiger[L4][L8][13]);
    g.VerteidigerT$[L4][L8][13] = SPACE$(TRUNC(3 - LEN(g.VerteidigerT$[L4][L8][13]))) + g.VerteidigerT$[L4][L8][13];
    L8 = L8 + 1;
  case 0x16A2:
    if (L8 <= 6) { pc = 0x160F; continue; }
    g.v16b8$ = g.VerteidigerT$[L4][1][13] + g.VerteidigerT$[L4][2][13] + g.VerteidigerT$[L4][3][13] + g.VerteidigerT$[L4][4][13] + g.VerteidigerT$[L4][5][13] + g.VerteidigerT$[L4][6][13];
    KANAL(1);
    FPRINT(1, g.v16b8$);
    g.v16b8$ = "";
    L8 = 1;
    pc = 0x17F0; continue;
  case 0x175D:
    g.MittelfeldT$[L4][L8][13] = STR$(g.Mittelfeld[L4][L8][13]);
    g.MittelfeldT$[L4][L8][13] = SPACE$(TRUNC(3 - LEN(g.MittelfeldT$[L4][L8][13]))) + g.MittelfeldT$[L4][L8][13];
    L8 = L8 + 1;
  case 0x17F0:
    if (L8 <= 6) { pc = 0x175D; continue; }
    g.v16b8$ = g.MittelfeldT$[L4][1][13] + g.MittelfeldT$[L4][2][13] + g.MittelfeldT$[L4][3][13] + g.MittelfeldT$[L4][4][13] + g.MittelfeldT$[L4][5][13] + g.MittelfeldT$[L4][6][13];
    KANAL(1);
    FPRINT(1, g.v16b8$);
    g.v16b8$ = "";
    L8 = 1;
    pc = 0x193E; continue;
  case 0x18AB:
    g.StuermerT$[L4][L8][13] = STR$(g.Stuermer[L4][L8][13]);
    g.StuermerT$[L4][L8][13] = SPACE$(TRUNC(3 - LEN(g.StuermerT$[L4][L8][13]))) + g.StuermerT$[L4][L8][13];
    L8 = L8 + 1;
  case 0x193E:
    if (L8 <= 6) { pc = 0x18AB; continue; }
    g.v16b8$ = g.StuermerT$[L4][1][13] + g.StuermerT$[L4][2][13] + g.StuermerT$[L4][3][13] + g.StuermerT$[L4][4][13] + g.StuermerT$[L4][5][13] + g.StuermerT$[L4][6][13];
    KANAL(1);
    FPRINT(1, g.v16b8$);
    g.v16b8$ = "";
    L4 = L4 + 1;
  case 0x19FE:
    if (L4 <= Lc) { pc = 0x1608; continue; }
    return;
  default: throw new Error("Sprungziel " + pc);
  }
}
async function P13_1A1A() {
  let L4 = 0, Lc = 0;
  let pc = 0;
  for (;;) switch (pc) {
  case 0:
    Lc = g.Spielerzahl;
    L4 = 1;
    pc = 0x1C47; continue;
  case 0x1A34:
    g.v16b8$ = g.TorhueterT$[L4][1][11] + g.TorhueterT$[L4][2][11];
    g.v16b8$ = g.v16b8$ + g.VerteidigerT$[L4][1][14] + g.VerteidigerT$[L4][2][14] + g.VerteidigerT$[L4][3][14] + g.VerteidigerT$[L4][4][14];
    g.v16b8$ = g.v16b8$ + g.VerteidigerT$[L4][5][14] + g.VerteidigerT$[L4][6][14];
    g.v16b8$ = g.v16b8$ + g.MittelfeldT$[L4][1][14] + g.MittelfeldT$[L4][2][14] + g.MittelfeldT$[L4][3][14] + g.MittelfeldT$[L4][4][14];
    g.v16b8$ = g.v16b8$ + g.MittelfeldT$[L4][5][14] + g.MittelfeldT$[L4][6][14];
    g.v16b8$ = g.v16b8$ + g.StuermerT$[L4][1][14] + g.StuermerT$[L4][2][14] + g.StuermerT$[L4][3][14] + g.StuermerT$[L4][4][14];
    g.v16b8$ = g.v16b8$ + g.StuermerT$[L4][5][14] + g.StuermerT$[L4][6][14];
    KANAL(1);
    FPRINT(1, g.v16b8$);
    g.v16b8$ = "";
    L4 = L4 + 1;
  case 0x1C47:
    if (L4 <= Lc) { pc = 0x1A34; continue; }
    return;
  default: throw new Error("Sprungziel " + pc);
  }
}
const PROZEDUREN = {HAUPTPROGRAMM, P1_02D8, P1_0362, SCHRIFT, MENUE_AUSWAHL, M_Anleitung, P1_0D52, P1_0D6C, P1_0D86, P1_0DA0, NEUES_SPIEL, P1_1660, P1_16CA, P1_1C04, P1_1C7A, P1_25D2, P1_299A, STARTSTAERKEN, P1_36FE, P1_3926, SPIELPLAN_LESEN, M_Trainingslager, M_Tabelle, TABELLE_SORTIEREN, P3_1B96, M_DFBPokal, P3_2102, P3_24CA, P3_261A, P3_2700, M_EuropaPokal, P3_2C98, P3_3072, M_WeltPokal, P3_34F8, P3_38CC, P3_3A0E, P3_3B40, M_Vorschau, M_LetzterSpieltag, M_NaechsterSpieltag, M_LetztesSpiel, M_Transfermarkt, P3_7570, P3_7E0C, P3_7EA2, P3_8128, P3_8314, M_Aufstellung_Verkauf_Vertrag, P4_304A, P4_312C, P4_35D4, P4_3F70, MANNSCHAFTSSTAERKE, M_Weiter, AUFSTELLUNG_PRUEFEN, PAARUNG_SPIELER_ZEIGEN, P4_66E4, P4_6F7C, P5_0000, SYSTEMBONUS, ZUFALLSEREIGNIS, GROSSEREIGNIS, P5_1630, M_Abwerben, P5_2A02, P5_2A38, SPIELTAG, SPIELTAG_VORBEREITUNG, SPERREN_ABBAUEN, P5_4000, NACH_DEM_SPIEL, P5_45F4, P5_4EB4, P5_4F6E, NAECHSTE_PAARUNG, P5_5E1C, CHANCE_COMPUTER, CHANCE_SPIELER1, CHANCENTEXT, CHANCE_SPIELER2, P6_0000, TOR_ENTSCHEIDUNG, TOR_ENTSCHEIDUNG2, P6_2644, FEHLSCHUSSTEXT, P6_2AB4, ANGRIFF, P6_350E, P6_3812, P6_3AB6, P6_3D60, P6_405E, P6_43DE, P6_4EF4, P6_5A0A, P6_6520, P6_7036, P7_0000, P7_0B16, P7_13CA, P7_1C24, P7_247E, P7_2CD6, P7_2E0E, KRAFTVERLUST, KRAFTVERLUST_WERT, ERHOLUNG_WERT, ERHOLUNG, EINSAETZE_VERTRAEGE, KARTEN_VERLETZUNGEN, SPERRDAUER, P7_61A0, PUNKTE_VERGEBEN, ZUSCHAUER_EINNAHMEN, P7_7488, P8_0000, P8_0AEC, P8_1170, P8_17CC, P8_1962, P8_1AFA, P8_1F6C, P8_1FE0, AUSGABEN_HEIMSPIEL, GEHAELTER, P8_26F6, M_Stadion, M_Kredit, P8_4AE4, P8_4D1A, M_BandenWerbung, P8_571A, P9_0000, P9_2B7A, P9_38AA, P9_39F8, P9_3B62, P9_3CCC, P9_3DFE, P9_3E90, M_TeamInfo, M_RekordMeister1, M_RekordMeister2, M_Finanzen, M_SteuerInfo, P9_60CE, M_Managerscore, P9_659E, SCORE_BERECHNEN, P9_6A28, M_ManagerBilanz, M_ManagerRangliste, SAISONENDE, P10_310E, P10_34D8, LIZENZ_PRUEFUNG, P10_3BA0, P10_3E50, P10_4118, P10_41B4, P10_50AA, P10_5152, P10_5234, P10_5316, P10_53F8, P10_54A0, P10_57BE, P10_5ADC, P10_5BA6, P10_5C70, P10_5FDC, M_Beenden, P10_61EC, P10_6260, M_About, P10_63C8, P10_70DC, P10_7142, M_TonEinAus, M_PokalEinAus, P10_73C8, P10_73E6, P10_73FA, P10_742C, P10_743E, P10_7452, M_ZielDesSpiels, P10_7604, P10_763E, P10_766E, M_DateienAendern, M_Laden, P11_054C, P11_0C94, P11_0F5A, P11_1408, P11_1842, P11_1D0A, P11_1DB8, P11_1E66, P11_2092, P11_2756, P11_2ADC, P11_31A2, P11_3528, P11_3BF0, P11_42B6, P11_475C, P11_4BD6, P11_504E, P11_54C8, P11_5976, P11_5DF0, P11_626A, P11_66B6, P11_6A3C, P11_6F26, P11_72AC, P11_73AC, P11_7648, P11_76D0, P11_7A54, P12_0000, P12_0386, P12_070C, P12_0A90, P12_0B18, P12_0B9C, P12_0F22, P12_12A8, P12_14BE, P12_1842, P12_1968, P12_19EC, P12_1D72, P12_20F8, P12_219C, P12_22FA, P12_2746, P12_29F2, M_Speichern, P12_2F36, P12_3E00, P12_4048, P12_43D0, P12_4820, P12_4BC2, P12_4C40, P12_4CBE, P12_4E86, P12_4FD8, P12_50E0, P12_5282, P12_538A, P12_552C, P12_56CE, P12_5C58, P12_6166, P12_64D0, P12_69DE, P12_6F8C, P12_749A, P12_79B0, P13_0000, P13_0108, P13_04C0, P13_05C8, P13_06A2, P13_07BE, P13_081C, P13_0922, P13_09A8, P13_0AB0, P13_0BB8, P13_0CBE, P13_0D1C, P13_0DA2, P13_0EAA, P13_0FB2, P13_102C, P13_110E, P13_11CA, P13_1250, P13_1358, P13_1460, P13_14F2, P13_15EE, P13_1A1A};
