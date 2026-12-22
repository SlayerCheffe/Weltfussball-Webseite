// Zeichentrick-Fußballbilder als Ersatz für die Fotos (eigene Zeichnungen, keine fremden Rechte)
// fussballbild(stimmung, nr, breite, hoehe) -> SVG-Text.  stimmung: 'normal' | 'lachen' | 'ernst', nr: 1..60
(function (wurzel) {
  'use strict';
  const RAND = '#241f2e';
  const zufall = s => { let a = (s * 2654435761) >>> 0; return () => { a = (a + 0x6D2B79F5) >>> 0; let t = Math.imul(a ^ (a >>> 15), 1 | a); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; };
  const f = n => Math.round(n * 10) / 10;
  const heller = (c, p) => { const n = parseInt(c.slice(1), 16), z = v => Math.max(0, Math.min(255, Math.round(p > 0 ? v + (255 - v) * p : v * (1 + p)))); return '#' + [n >> 16, (n >> 8) & 255, n & 255].map(v => z(v).toString(16).padStart(2, '0')).join(''); };

  // ---- Grundformen ----
  const el = (n, a, i) => `<${n} ${Object.entries(a).map(([k, v]) => `${k}="${typeof v === 'number' ? f(v) : v}"`).join(' ')}${i === undefined ? '/>' : `>${i}</${n}>`}`;
  const pf = (d, fuell, x) => el('path', Object.assign({ d, fill: fuell || 'none', stroke: RAND, 'stroke-width': 4, 'stroke-linejoin': 'round', 'stroke-linecap': 'round' }, x || {}));
  const kr = (cx, cy, r, fuell, x) => el('circle', Object.assign({ cx, cy, r, fill: fuell, stroke: RAND, 'stroke-width': 4 }, x || {}));
  const ov = (cx, cy, rx, ry, fuell, x) => el('ellipse', Object.assign({ cx, cy, rx, ry, fill: fuell, stroke: RAND, 'stroke-width': 4 }, x || {}));
  const ohne = { stroke: 'none' };
  // Arm/Bein: dicke Linie mit Umriss
  const glied = (d, farbe, b) => pf(d, 'none', { 'stroke-width': b + 8 }) + pf(d, 'none', { stroke: farbe, 'stroke-width': b });
  const weg = p => 'M' + p.map(q => f(q[0]) + ' ' + f(q[1])).join(' L');
  const bogen = p => p.length === 3 ? `M${f(p[0][0])} ${f(p[0][1])} Q${f(p[1][0])} ${f(p[1][1])} ${f(p[2][0])} ${f(p[2][1])}` : weg(p);
  const teil = (a, b, t) => [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t];

  // ---- Fußball ----
  function ball(cx, cy, r, dreh, farbe) {
    const F = farbe || '#fff', d = (dreh || 0) * Math.PI / 180, P = [], id = 'b' + Math.round(cx * 7 + cy * 13 + r * 17);
    for (let i = 0; i < 5; i++) { const w = d + i * 2 * Math.PI / 5 - Math.PI / 2; P.push([Math.cos(w), Math.sin(w)]); }
    const fünf = (mx, my, g, w0) => weg([0, 1, 2, 3, 4].map(i => { const w = w0 + i * 2 * Math.PI / 5; return [mx + Math.cos(w) * g, my + Math.sin(w) * g]; })) + 'Z';
    let s = `<defs><clipPath id="${id}"><circle cx="${f(cx)}" cy="${f(cy)}" r="${f(r)}"/></clipPath></defs>` + kr(cx, cy, r, F, { 'stroke-width': Math.max(3, r / 14) });
    let g = pf(fünf(cx, cy, r * .36, d - Math.PI / 2), RAND, { 'stroke-width': r / 30 });
    P.forEach(([x, y], i) => { g += pf(`M${f(cx + x * r * .36)} ${f(cy + y * r * .36)} L${f(cx + x * r * .68)} ${f(cy + y * r * .68)}`, 'none', { 'stroke-width': r / 16 }); g += pf(fünf(cx + x * r * .98, cy + y * r * .98, r * .33, d - Math.PI / 2 + i * 2 * Math.PI / 5 + Math.PI), RAND, { 'stroke-width': r / 30 }); const n = P[(i + 1) % 5]; g += pf(weg([[cx + x * r * .68, cy + y * r * .68], [cx + (x + n[0]) * r * .5, cy + (y + n[1]) * r * .5], [cx + n[0] * r * .68, cy + n[1] * r * .68]]), 'none', { 'stroke-width': r / 16 }); });
    s += `<g clip-path="url(#${id})">${g}${ov(cx - r * .35, cy - r * .45, r * .3, r * .18, '#fff', { stroke: 'none', opacity: .55, transform: `rotate(-35 ${f(cx - r * .35)} ${f(cy - r * .45)})` })}${pf(`M${f(cx - r)} ${f(cy + r * .35)} A${f(r)} ${f(r)} 0 0 0 ${f(cx + r)} ${f(cy + r * .1)} A${f(r * 1.25)} ${f(r * 1.1)} 0 0 1 ${f(cx - r)} ${f(cy + r * .35)}Z`, '#000', { stroke: 'none', opacity: .13 })}</g>`;
    return s + kr(cx, cy, r, 'none', { 'stroke-width': Math.max(3, r / 14) });
  }

  // ---- Hintergründe ----
  function hintergrund(W, H, art, r, stimmung, F) {
    const id = 'h' + stimmung; let s = '';
    const himmel = { lachen: ['#4fb7f5', '#c9efff'], normal: ['#86c5e8', '#e4f3fa'], ernst: ['#5d6b7d', '#aab5bf'] }[stimmung], nacht = art === 'nacht';
    const h = nacht ? ['#141a3c', '#3a4685'] : himmel, HZ = H * .56;
    s += `<defs><linearGradient id="${id}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${h[0]}"/><stop offset="1" stop-color="${h[1]}"/></linearGradient></defs><rect width="${W}" height="${H}" fill="url(#${id})"/>`;
    if (stimmung === 'lachen' && !nacht) for (let i = 0; i < 12; i++) { const w = i * Math.PI / 6 + r() * .1; s += pf(`M${W * .5} ${H * .4} L${f(W * .5 + Math.cos(w) * W)} ${f(H * .4 + Math.sin(w) * W)} L${f(W * .5 + Math.cos(w + .26) * W)} ${f(H * .4 + Math.sin(w + .26) * W)}Z`, '#fff', { stroke: 'none', opacity: .22 }); }
    // Flutlicht
    if (nacht) for (const x of [W * .1, W * .9]) { s += pf(`M${f(x)} ${f(HZ)} L${f(x)} ${f(H * .1)}`, 'none', { stroke: '#1b1f38', 'stroke-width': 6 }); s += ov(x, H * .1, 60, 44, '#fff6c9', { stroke: 'none', opacity: .25 }); for (let i = 0; i < 6; i++) s += kr(x - 16 + (i % 3) * 16, H * .06 + Math.floor(i / 3) * 15, 6, '#fff8d8', { 'stroke-width': 2 }); }
    // Tribüne mit Zuschauern
    const oben = H * .2, dunkel = nacht || stimmung === 'ernst';
    s += pf(`M0 ${f(oben + 12)} Q${W / 2} ${f(oben - 14)} ${W} ${f(oben + 12)} L${W} ${f(HZ)} L0 ${f(HZ)}Z`, dunkel ? '#3b4058' : '#7d86a6', { stroke: 'none' });
    const bunt = [F.a, F.b, '#ffffff', F.a, '#f2c14e', '#e36a5c', '#5d8fd6'];
    for (let y = 0; y < 6; y++) for (let x = 0; x < W / 13; x++) { const px = x * 13 + (y % 2) * 6 + r() * 3, py = oben + 14 + y * (HZ - oben - 18) / 6 + r() * 3; s += el('circle', { cx: px, cy: py - 5, r: 3.4, fill: ['#f3c9a5', '#d9a074', '#8d5a3a'][Math.floor(r() * 3)], opacity: dunkel ? .55 : .9 }) + el('rect', { x: px - 4.5, y: py - 2, width: 9, height: 8, rx: 3, fill: bunt[Math.floor(r() * bunt.length)], opacity: dunkel ? .5 : .85 }); }
    s += el('rect', { x: 0, y: f(oben + (HZ - oben) * .48), width: W, height: 5, fill: dunkel ? '#282c40' : '#5b6380' });
    // Banden
    const bh = H * .075, W4 = W / 4; for (let i = 0; i < 4; i++) { const t = ['TOR!', 'FAIR PLAY', 'ANPFIFF', 'HEIMSPIEL', 'SPIELTAG', 'ECKE'][Math.floor(r() * 6)]; s += el('rect', { x: f(i * W4), y: f(HZ - bh), width: f(W4), height: f(bh), fill: ['#f7f7f7', F.a, '#fff3c4', F.b][i], stroke: RAND, 'stroke-width': 2 }); s += `<text x="${f(i * W4 + W4 / 2)}" y="${f(HZ - bh * .27)}" text-anchor="middle" font-family="Arial,Helvetica,sans-serif" font-weight="900" font-size="${f(bh * .56)}" fill="${RAND}">${t}</text>`; }
    // Rasen
    const g = nacht ? ['#2c8a3f', '#267a37'] : stimmung === 'ernst' ? ['#4f8a4a', '#477e43'] : ['#4fbf4b', '#43ad41'];
    for (let i = 0; i < 6; i++) s += pf(`M${f(W * (i / 6))} ${f(HZ)} L${f(W * ((i + 1) / 6))} ${f(HZ)} L${f(W / 2 + (W * ((i + 1) / 6) - W / 2) * 2.2)} ${H} L${f(W / 2 + (W * (i / 6) - W / 2) * 2.2)} ${H}Z`, g[i % 2], { stroke: 'none' });
    s += pf(`M0 ${f(HZ + 9)} L${W} ${f(HZ + 9)}`, 'none', { stroke: '#fff', 'stroke-width': 3, opacity: .85 });
    if (art === 'tor') { const x0 = W * .06, x1 = W * .94, y0 = H * .14, y1 = H * .8; for (let i = 1; i < 16; i++) s += pf(`M${f(x0 + (x1 - x0) * i / 16)} ${f(y0)} L${f(x0 + (x1 - x0) * i / 16)} ${f(y1)}`, 'none', { stroke: '#fff', 'stroke-width': 1.6, opacity: .7 }); for (let i = 1; i < 10; i++) s += pf(`M${f(x0)} ${f(y0 + (y1 - y0) * i / 10)} L${f(x1)} ${f(y0 + (y1 - y0) * i / 10)}`, 'none', { stroke: '#fff', 'stroke-width': 1.6, opacity: .7 }); s += glied(weg([[x0, y1], [x0, y0], [x1, y0], [x1, y1]]), '#fff', 7); }
    return s;
  }
  function regen(W, H, r) { let s = ''; for (let i = 0; i < 46; i++) { const x = r() * W * 1.1, y = r() * H; s += pf(`M${f(x)} ${f(y)} l-7 20`, 'none', { stroke: '#dfeaf5', 'stroke-width': 2.4, opacity: .75 }); } return s; }
  function wolke(x, y, g, farbe) { return pf(`M${f(x - 46 * g)} ${f(y + 16 * g)} q${f(-22 * g)} 0 ${f(-20 * g)} ${f(-18 * g)} q${f(2 * g)} ${f(-17 * g)} ${f(22 * g)} ${f(-14 * g)} q${f(8 * g)} ${f(-26 * g)} ${f(36 * g)} ${f(-20 * g)} q${f(22 * g)} ${f(-16 * g)} ${f(38 * g)} ${f(8 * g)} q${f(26 * g)} ${f(-4 * g)} ${f(26 * g)} ${f(20 * g)} q0 ${f(24 * g)} ${f(-26 * g)} ${f(24 * g)}Z`, farbe); }
  function konfetti(W, H, r, F) { let s = ''; const c = [F.a, F.b, '#ffd23f', '#ff5d73', '#3ec1d3', '#fff']; for (let i = 0; i < 44; i++) { const x = r() * W, y = r() * H * .8, w = r() * 180; s += el('rect', { x: f(x), y: f(y), width: 9, height: 5, rx: 1, fill: c[i % c.length], stroke: RAND, 'stroke-width': 1, transform: `rotate(${f(w)} ${f(x)} ${f(y)})` }); } return s; }

  // ---- Gesicht (Mitte cx, cy; g = Größe) ----
  function gesicht(cx, cy, g, art, o) {
    const p = (x, y) => `${f(cx + x * g)} ${f(cy + y * g)}`, st = b => ({ 'stroke-width': f(b * g) }); let s = '';
    const auge = (x, y, blick, lid) => { let a = ov(cx + x * g, cy + y * g, 12 * g, 15 * g, '#fff', st(3.2)) + kr(cx + (x + blick[0]) * g, cy + (y + blick[1]) * g, 6 * g, '#22202a', ohne) + kr(cx + (x + blick[0] + 2) * g, cy + (y + blick[1] - 2.4) * g, 2.1 * g, '#fff', ohne); if (lid) a += pf(`M${p(x - 12.5, y - 1)} Q${p(x, y - 26)} ${p(x + 12.5, y - 1)}Z`, o.lid, st(3.2)); return a; };
    const braue = (x, y1, y2) => pf(`M${p(x - 13, y1)} Q${p(x, Math.min(y1, y2) - 4)} ${p(x + 13, y2)}`, 'none', { stroke: o.braue, 'stroke-width': f(6 * g) });
    const zu = x => pf(`M${p(x - 12, 2)} Q${p(x, -13)} ${p(x + 12, 2)}`, 'none', st(5));
    const wange = k => ov(cx - 34 * g, cy + 21 * g, 9 * g, 6 * g, k, { stroke: 'none', opacity: .55 }) + ov(cx + 34 * g, cy + 21 * g, 9 * g, 6 * g, k, { stroke: 'none', opacity: .55 });
    const lachmund = (b, t) => pf(`M${p(-b, 22)} Q${p(0, 30)} ${p(b, 22)} Q${p(b * .86, 22 + t)} ${p(0, 24 + t)} Q${p(-b * .86, 22 + t)} ${p(-b, 22)}Z`, '#7b1e2b', st(3.6)) + pf(`M${p(-b * .82, 24.6)} Q${p(0, 31)} ${p(b * .82, 24.6)} L${p(b * .74, 32)} Q${p(0, 37)} ${p(-b * .74, 32)}Z`, '#fff', { stroke: 'none' }) + ov(cx, cy + (17 + t) * g, b * .45 * g, 6 * g, '#e8637a', ohne);
    const nase = pf(`M${p(-3, 5)} Q${p(-9, 16)} ${p(4, 16)}`, 'none', { stroke: o.nase, 'stroke-width': f(4 * g) }), traene = (x, y) => pf(`M${p(x, y)} q${f(-8 * g)} ${f(13 * g)} 0 ${f(16 * g)} q${f(8 * g)} ${f(-3 * g)} 0 ${f(-16 * g)}Z`, '#8fd3ff', st(2.4));
    switch (art) {
      case 'lach': s = wange('#ff8a80') + zu(-20) + zu(20) + braue(-20, -20, -24) + braue(20, -24, -20) + nase + lachmund(25, 22); break;
      case 'jubel': s = wange('#ff8a80') + auge(-20, -2, [1, -2]) + auge(20, -2, [-1, -2]) + braue(-20, -26, -30) + braue(20, -30, -26) + nase + lachmund(24, 27); break;
      case 'grins': s = wange('#ff8a80') + auge(-20, 0, [2, 0]) + auge(20, 0, [2, 0]) + braue(-20, -21, -26) + braue(20, -26, -21) + nase + pf(`M${p(-25, 22)} Q${p(0, 33)} ${p(25, 22)} Q${p(18, 43)} ${p(0, 43)} Q${p(-18, 43)} ${p(-25, 22)}Z`, '#fff', st(3.6)) + pf(`M${p(-20, 31)} Q${p(0, 39)} ${p(20, 31)}`, 'none', st(2)); break;
      case 'zwinker': s = wange('#ff8a80') + auge(-20, 0, [2, 0]) + zu(20) + braue(-20, -22, -27) + braue(20, -20, -18) + nase + lachmund(21, 17); break;
      case 'freundlich': s = auge(-20, 0, [2, 1]) + auge(20, 0, [2, 1]) + braue(-20, -19, -22) + braue(20, -22, -19) + nase + pf(`M${p(-17, 27)} Q${p(0, 39)} ${p(17, 27)}`, 'none', st(4.4)); break;
      case 'neutral': s = auge(-20, 0, [0, 1]) + auge(20, 0, [0, 1]) + braue(-20, -20, -20) + braue(20, -20, -20) + nase + pf(`M${p(-14, 31)} L${p(14, 31)}`, 'none', st(4.4)); break;
      case 'denk': s = auge(-20, 0, [4, -4]) + auge(20, 0, [4, -4]) + braue(-20, -18, -17) + braue(20, -28, -25) + nase + pf(`M${p(-10, 33)} Q${p(4, 27)} ${p(16, 30)}`, 'none', st(4.4)); break;
      case 'pfeif': s = auge(-20, 0, [1, 0]) + auge(20, 0, [-1, 0]) + braue(-20, -20, -17) + braue(20, -17, -20) + nase + kr(cx, cy + 31 * g, 6 * g, '#7b1e2b', st(3.4)); break;
      case 'traurig': s = auge(-20, 1, [0, 4]) + auge(20, 1, [0, 4]) + braue(-20, -14, -25) + braue(20, -25, -14) + nase + pf(`M${p(-16, 37)} Q${p(0, 23)} ${p(16, 37)}`, 'none', st(4.4)) + traene(-26, 17); break;
      case 'heult': s = pf(`M${p(-32, -3)} Q${p(-20, 9)} ${p(-8, -3)}`, 'none', st(5)) + pf(`M${p(8, -3)} Q${p(20, 9)} ${p(32, -3)}`, 'none', st(5)) + braue(-20, -13, -25) + braue(20, -25, -13) + nase + pf(`M${p(-19, 42)} Q${p(0, 14)} ${p(19, 42)} Q${p(0, 36)} ${p(-19, 42)}Z`, '#7b1e2b', st(3.6)) + traene(-24, 8) + traene(24, 8) + traene(-31, 24) + traene(31, 24); break;
      case 'wuetend': s = wange('#ff5a4a') + auge(-20, 1, [4, 2]) + auge(20, 1, [-4, 2]) + braue(-20, -24, -9) + braue(20, -9, -24) + nase + pf(`M${p(-20, 25)} L${p(20, 25)} Q${p(24, 33)} ${p(20, 41)} L${p(-20, 41)} Q${p(-24, 33)} ${p(-20, 25)}Z`, '#fff', st(3.6)) + pf(`M${p(-21, 33)} L${p(21, 33)} M${p(-10, 25)} L${p(-10, 41)} M${p(0, 25)} L${p(0, 41)} M${p(10, 25)} L${p(10, 41)}`, 'none', st(2.2)); break;
      case 'schreit': s = wange('#ff5a4a') + auge(-20, 0, [4, 1]) + auge(20, 0, [-4, 1]) + braue(-20, -26, -11) + braue(20, -11, -26) + nase + pf(`M${p(-18, 24)} Q${p(0, 17)} ${p(18, 24)} Q${p(23, 48)} ${p(0, 50)} Q${p(-23, 48)} ${p(-18, 24)}Z`, '#7b1e2b', st(3.6)) + pf(`M${p(-14, 25)} Q${p(0, 20)} ${p(14, 25)} L${p(12, 30)} Q${p(0, 26)} ${p(-12, 30)}Z`, '#fff', ohne) + ov(cx, cy + 43 * g, 9 * g, 4.5 * g, '#e8637a', ohne); break;
      case 'entsetzt': s = auge(-20, -2, [0, 0]) + auge(20, -2, [0, 0]) + braue(-20, -24, -31) + braue(20, -31, -24) + nase + ov(cx, cy + 34 * g, 9 * g, 12 * g, '#7b1e2b', st(3.6)); break;
      default: s = auge(-20, 0, [0, 3], 1) + auge(20, 0, [0, 3], 1) + braue(-20, -17, -21) + braue(20, -21, -17) + nase + pf(`M${p(-14, 34)} Q${p(0, 28)} ${p(14, 34)}`, 'none', st(4.4));
    }
    return s;
  }

  // ---- Haare ----
  function haareHinten(cx, cy, art, c) {
    if (art === 'lang') return pf(`M${cx - 58} ${cy - 8} Q${cx - 66} ${cy + 60} ${cx - 50} ${cy + 88} L${cx + 50} ${cy + 88} Q${cx + 66} ${cy + 60} ${cx + 58} ${cy - 8}Z`, c);
    if (art === 'zopf') return pf(`M${cx + 34} ${cy - 40} Q${cx + 92} ${cy - 50} ${cx + 84} ${cy + 12} Q${cx + 80} ${cy + 34} ${cx + 66} ${cy + 40} Q${cx + 74} ${cy - 6} ${cx + 44} ${cy - 14}Z`, c);
    if (art === 'afro') return kr(cx, cy - 22, 70, c);
    return '';
  }
  function haareVorn(cx, cy, art, c) {
    const h = heller(c, .28);
    switch (art) {
      case 'kurz': return pf(`M${cx - 56} ${cy - 2} Q${cx - 62} ${cy - 66} ${cx} ${cy - 68} Q${cx + 62} ${cy - 66} ${cx + 56} ${cy - 2} Q${cx + 50} ${cy - 24} ${cx + 38} ${cy - 32} Q${cx} ${cy - 22} ${cx - 34} ${cy - 36} Q${cx - 50} ${cy - 24} ${cx - 56} ${cy - 2}Z`, c) + pf(`M${cx - 30} ${cy - 54} Q${cx - 6} ${cy - 62} ${cx + 18} ${cy - 58}`, 'none', { stroke: h, 'stroke-width': 4, opacity: .8 });
      case 'stachel': return pf(`M${cx - 57} ${cy - 4} L${cx - 64} ${cy - 40} L${cx - 44} ${cy - 38} L${cx - 42} ${cy - 74} L${cx - 20} ${cy - 54} L${cx - 4} ${cy - 86} L${cx + 14} ${cy - 56} L${cx + 38} ${cy - 76} L${cx + 40} ${cy - 42} L${cx + 64} ${cy - 40} L${cx + 57} ${cy - 4} Q${cx + 48} ${cy - 28} ${cx + 34} ${cy - 32} Q${cx} ${cy - 40} ${cx - 34} ${cy - 32} Q${cx - 48} ${cy - 28} ${cx - 57} ${cy - 4}Z`, c);
      case 'locken': { let s = ''; for (const [x, y, r] of [[-50, -14, 15], [-46, -38, 17], [-26, -56, 18], [0, -62, 19], [26, -56, 18], [46, -38, 17], [50, -14, 15]]) s += kr(cx + x, cy + y, r, c); return s + pf(`M${cx - 44} ${cy - 24} Q${cx} ${cy - 58} ${cx + 44} ${cy - 24} L${cx + 40} ${cy - 46} L${cx} ${cy - 66} L${cx - 40} ${cy - 46}Z`, c, ohne); }
      case 'afro': return pf(`M${cx - 54} ${cy - 10} Q${cx - 40} ${cy - 40} ${cx} ${cy - 38} Q${cx + 40} ${cy - 40} ${cx + 54} ${cy - 10} Q${cx + 60} ${cy - 60} ${cx} ${cy - 66} Q${cx - 60} ${cy - 60} ${cx - 54} ${cy - 10}Z`, c, ohne);
      case 'lang': case 'zopf': return pf(`M${cx - 57} ${cy + 4} Q${cx - 64} ${cy - 66} ${cx} ${cy - 68} Q${cx + 64} ${cy - 66} ${cx + 57} ${cy + 4} Q${cx + 46} ${cy - 30} ${cx + 8} ${cy - 46} Q${cx - 34} ${cy - 34} ${cx - 57} ${cy + 4}Z`, c) + pf(`M${cx - 30} ${cy - 54} Q${cx - 6} ${cy - 62} ${cx + 18} ${cy - 58}`, 'none', { stroke: h, 'stroke-width': 4, opacity: .8 });
      case 'seite': return pf(`M${cx - 57} ${cy} Q${cx - 66} ${cy - 58} ${cx - 14} ${cy - 70} Q${cx + 58} ${cy - 76} ${cx + 57} ${cy} Q${cx + 50} ${cy - 24} ${cx + 40} ${cy - 30} Q${cx - 4} ${cy - 26} ${cx - 30} ${cy - 48} Q${cx - 36} ${cy - 26} ${cx - 57} ${cy}Z`, c);
      case 'glatze': return pf(`M${cx - 57} ${cy + 6} Q${cx - 62} ${cy - 14} ${cx - 50} ${cy - 24} Q${cx - 46} ${cy - 6} ${cx - 52} ${cy + 12}Z M${cx + 57} ${cy + 6} Q${cx + 62} ${cy - 14} ${cx + 50} ${cy - 24} Q${cx + 46} ${cy - 6} ${cx + 52} ${cy + 12}Z`, c) + ov(cx - 16, cy - 44, 13, 6, '#fff', { stroke: 'none', opacity: .5, transform: `rotate(-18 ${cx - 16} ${cy - 44})` });
    }
    return '';
  }
  const kappe = (cx, cy, c) => pf(`M${cx - 58} ${cy - 20} Q${cx - 56} ${cy - 74} ${cx} ${cy - 74} Q${cx + 56} ${cy - 74} ${cx + 58} ${cy - 20}Z`, c) + pf(`M${cx - 60} ${cy - 20} Q${cx} ${cy - 40} ${cx + 60} ${cy - 20} Q${cx + 40} ${cy - 6} ${cx} ${cy - 14} Q${cx - 40} ${cy - 6} ${cx - 60} ${cy - 20}Z`, heller(c, -.25)) + kr(cx, cy - 74, 5, c);

  // ---- Hände ----
  function hand(x, y, art, haut, w, hs) {
    const H = hs || haut, dreh = i => `<g transform="translate(${f(x)} ${f(y)}) rotate(${f(w || 0)})">${i}</g>`;
    if (hs) { // Torwarthandschuh
      let s = ''; for (const [a, b] of [[-13, -4], [-5, -4], [4, -4], [12, -3]]) s += pf(`M${a} 0 L${a * 1.25} -25`, 'none', { 'stroke-width': 17 }); for (const a of [-13, -5, 4, 12]) s += pf(`M${a} 0 L${a * 1.25} -25`, 'none', { stroke: H, 'stroke-width': 10 });
      return dreh(s + pf('M16 2 L30 -8', 'none', { 'stroke-width': 18 }) + pf('M16 2 L30 -8', 'none', { stroke: H, 'stroke-width': 11 }) + pf('M-20 -6 Q-22 20 -12 22 L13 22 Q22 18 20 -6Z', H) + pf('M-12 -2 Q0 8 12 -2 L10 12 L-10 12Z', '#fff', { 'stroke-width': 2.5 }));
    }
    if (art === 'faust') return dreh(pf('M-16 -13 Q0 -20 16 -13 Q20 2 14 14 Q0 20 -14 14 Q-20 2 -16 -13Z', H) + pf('M-7 -15 L-7 -3 M1 -16 L1 -3 M9 -15 L9 -3', 'none', { 'stroke-width': 2.6 }) + pf('M-17 2 Q-4 -4 6 4', 'none', { 'stroke-width': 3 }));
    if (art === 'daumen') return dreh(pf('M-6 -10 L-3 -30 Q4 -36 8 -28 L7 -10Z', H) + pf('M-16 -12 Q0 -17 16 -12 Q20 2 14 14 Q0 19 -14 14 Q-20 2 -16 -12Z', H) + pf('M4 -7 L15 -6 M4 1 L16 2 M4 8 L14 9', 'none', { 'stroke-width': 2.6 }));
    if (art === 'zeig') return dreh(pf('M-5 -8 L-4 -34 Q1 -40 6 -34 L6 -8Z', H) + pf('M-15 -11 Q0 -16 15 -11 Q19 2 13 14 Q0 19 -13 14 Q-19 2 -15 -11Z', H) + pf('M7 -10 L7 0 M-14 2 Q-4 -3 4 4', 'none', { 'stroke-width': 2.6 }));
    let s = ''; for (const a of [-11, -4, 4, 11]) s += pf(`M${a} -4 L${f(a * 1.5)} -22`, 'none', { 'stroke-width': 13 }); for (const a of [-11, -4, 4, 11]) s += pf(`M${a} -4 L${f(a * 1.5)} -22`, 'none', { stroke: H, 'stroke-width': 7 });
    return dreh(s + pf('M13 4 L25 -6', 'none', { 'stroke-width': 14 }) + pf('M13 4 L25 -6', 'none', { stroke: H, 'stroke-width': 8 }) + pf('M-15 -7 Q-18 12 -8 16 L9 16 Q18 12 15 -7 Q0 -12 -15 -7Z', H, { 'stroke-width': 3.6 }) + pf('M-12 -6 Q0 -10 12 -6', 'none', { stroke: H, 'stroke-width': 7 }));
  }
  function arm(p, o, h, hw, lang) { // p = [Schulter, Ellbogen, Hand]
    const d = bogen([p[0], p[1], p[2]]), am = [], q = t => [(1 - t) * (1 - t) * p[0][0] + 2 * t * (1 - t) * p[1][0] + t * t * p[2][0], (1 - t) * (1 - t) * p[0][1] + 2 * t * (1 - t) * p[1][1] + t * t * p[2][1]]; for (let t = 0; t <= (lang ? .84 : .42); t += .07) am.push(q(t));
    return glied(d, o.haut, 21) + pf(weg(am), 'none', { 'stroke-width': 39, 'stroke-linecap': 'butt' }) + pf(weg(am), 'none', { stroke: o.aermel, 'stroke-width': 31 }) + (lang ? '' : pf(weg(am.slice(-2)), 'none', { stroke: o.b, 'stroke-width': 31, 'stroke-linecap': 'butt' })) + (h ? hand(p[2][0], p[2][1], h, o.haut, hw, o.handschuh) : '');
  }

  // ---- Trikot ----
  function rumpf(cx, o) {
    const id = 't' + Math.round(cx) + o.muster, d = `M${cx - 24} 180 Q${cx - 60} 186 ${cx - 70} 212 L${cx - 62} 304 L${cx + 62} 304 L${cx + 70} 212 Q${cx + 60} 186 ${cx + 24} 180 Q${cx} 200 ${cx - 24} 180Z`; let m = '';
    if (o.muster === 'laengs') for (let x = -60; x < 70; x += 30) m += el('rect', { x: cx + x, y: 170, width: 15, height: 140, fill: o.b });
    if (o.muster === 'quer') for (let y = 206; y < 310; y += 34) m += el('rect', { x: cx - 80, y, width: 160, height: 17, fill: o.b });
    if (o.muster === 'halb') m += el('rect', { x: cx, y: 170, width: 90, height: 140, fill: o.b });
    if (o.muster === 'schraeg') m += pf(`M${cx - 80} 180 L${cx - 40} 180 L${cx + 80} 290 L${cx + 80} 320 L${cx + 50} 320Z`, o.b, ohne);
    if (o.muster === 'jacke') m += pf(`M${cx - 72} 200 Q${cx - 44} 196 ${cx - 40} 310 L${cx - 52} 310 Q${cx - 54} 212 ${cx - 72} 212Z`, o.b, ohne) + pf(`M${cx + 72} 200 Q${cx + 44} 196 ${cx + 40} 310 L${cx + 52} 310 Q${cx + 54} 212 ${cx + 72} 212Z`, o.b, ohne) + pf(`M${cx} 196 L${cx} 310`, 'none', { 'stroke-width': 5 }) + pf(`M${cx} 196 L${cx} 310`, 'none', { stroke: '#c9ced8', 'stroke-width': 1.6, 'stroke-dasharray': '4 3' });
    if (o.muster === 'brust') m += el('rect', { x: cx - 80, y: 222, width: 160, height: 26, fill: o.b });
    let s = pf(d, o.a) + `<defs><clipPath id="${id}"><path d="${d}"/></clipPath></defs><g clip-path="url(#${id})">${m}${pf(`M${cx + 30} 180 Q${cx + 46} 240 ${cx + 40} 310 L${cx + 90} 310 L${cx + 90} 180Z`, '#000', { stroke: 'none', opacity: .12 })}</g>` + pf(d, 'none');
    if (o.nr) s += `<text x="${cx}" y="274" text-anchor="middle" font-family="Arial Black,Arial,Helvetica,sans-serif" font-weight="900" font-size="50" fill="#fff" stroke="${RAND}" stroke-width="7" paint-order="stroke" stroke-linejoin="round">${o.nr}</text>`;
    return s;
  }
  const hals = (cx, o) => pf(`M${cx - 17} 158 L${cx - 19} 184 Q${cx} 204 ${cx + 19} 184 L${cx + 17} 158Z`, heller(o.haut, -.14)) + pf(`M${cx - 26} 181 Q${cx} 210 ${cx + 26} 181`, 'none', { stroke: RAND, 'stroke-width': 13 }) + pf(`M${cx - 26} 181 Q${cx} 210 ${cx + 26} 181`, 'none', { stroke: o.b, 'stroke-width': 6 });
  function kopf(cx, cy, o, mimik, neig) {
    const g = { braue: heller(o.haar, -.2), nase: heller(o.haut, -.38), lid: heller(o.haut, -.08) };
    let s = haareHinten(cx, cy, o.frisur, o.haar) + kr(cx - 55, cy + 6, 12, o.haut) + kr(cx + 55, cy + 6, 12, o.haut) + pf(`M${cx - 55} ${cy - 8} Q${cx - 56} ${cy - 62} ${cx} ${cy - 62} Q${cx + 56} ${cy - 62} ${cx + 55} ${cy - 8} Q${cx + 56} ${cy + 40} ${cx + 24} ${cy + 56} Q${cx} ${cy + 64} ${cx - 24} ${cy + 56} Q${cx - 56} ${cy + 40} ${cx - 55} ${cy - 8}Z`, o.rot ? '#f0705c' : o.haut);
    if (o.bart === 'voll') s += pf(`M${cx - 55} ${cy + 4} Q${cx - 50} ${cy + 60} ${cx} ${cy + 66} Q${cx + 50} ${cy + 60} ${cx + 55} ${cy + 4} Q${cx + 40} ${cy + 18} ${cx + 26} ${cy + 17} Q${cx} ${cy + 12} ${cx - 26} ${cy + 17} Q${cx - 40} ${cy + 18} ${cx - 55} ${cy + 4}Z`, o.haar);
    s += gesicht(cx, cy, 1, mimik, g);
    if (o.bart === 'schnauz') s += pf(`M${cx} ${cy + 19} Q${cx - 14} ${cy + 12} ${cx - 27} ${cy + 24} Q${cx - 12} ${cy + 27} ${cx} ${cy + 23} Q${cx + 12} ${cy + 27} ${cx + 27} ${cy + 24} Q${cx + 14} ${cy + 12} ${cx} ${cy + 19}Z`, o.haar, { 'stroke-width': 3 });
    s += o.kappe ? kappe(cx, cy, o.kappe) : haareVorn(cx, cy, o.frisur, o.haar);
    if (o.stirnband) s += pf(`M${cx - 57} ${cy - 22} Q${cx} ${cy - 48} ${cx + 57} ${cy - 22} L${cx + 56} ${cy - 34} Q${cx} ${cy - 62} ${cx - 56} ${cy - 34}Z`, o.stirnband);
    return neig ? `<g transform="rotate(${neig} ${cx} ${cy + 60})">${s}</g>` : s;
  }
  const schalstreifen = (d, o, b) => pf(d, 'none', { 'stroke-width': b + 8, 'stroke-linecap': 'butt' }) + pf(d, 'none', { stroke: o.a, 'stroke-width': b, 'stroke-linecap': 'butt' }) + pf(d, 'none', { stroke: o.b === '#ffffff' ? '#fff' : o.b, 'stroke-width': b, 'stroke-linecap': 'butt', 'stroke-dasharray': '16 16' });
  const pokal = (cx, cy, g) => `<g transform="translate(${f(cx)} ${f(cy)}) scale(${g})">` + pf('M-24 -34 Q-52 -36 -46 -10 Q-40 8 -18 8', 'none', { 'stroke-width': 15 }) + pf('M24 -34 Q52 -36 46 -10 Q40 8 18 8', 'none', { 'stroke-width': 15 }) + pf('M-24 -34 Q-52 -36 -46 -10 Q-40 8 -18 8', 'none', { stroke: '#f5b81f', 'stroke-width': 7 }) + pf('M24 -34 Q52 -36 46 -10 Q40 8 18 8', 'none', { stroke: '#f5b81f', 'stroke-width': 7 }) + pf('M-30 -44 L30 -44 Q32 10 8 20 L8 32 L20 38 L20 48 L-20 48 L-20 38 L-8 32 L-8 20 Q-32 10 -30 -44Z', '#ffd23f') + pf('M-18 -34 Q-18 -4 -6 8', 'none', { stroke: '#fff', 'stroke-width': 6, opacity: .8 }) + '</g>';
  const sterne = (l) => l.map(([x, y, g]) => pf(weg([0, 1, 2, 3, 4, 5, 6, 7, 8, 9].map(i => { const w = -Math.PI / 2 + i * Math.PI / 5, q = i % 2 ? g * .45 : g; return [x + Math.cos(w) * q, y + Math.sin(w) * q]; })) + 'Z', '#ffd23f', { 'stroke-width': 3 })).join('');
  const ruf = (x, y, t, g, c) => { const n = 11, P = []; for (let i = 0; i < n * 2; i++) { const w = i * Math.PI / n, q = i % 2 ? .74 : 1; P.push([x + Math.cos(w) * 52 * g * q * (1 + t.length * .07), y + Math.sin(w) * 30 * g * q]); } return pf(weg(P) + 'Z', c || '#ffe14d') + `<text x="${f(x)}" y="${f(y + 9 * g)}" text-anchor="middle" font-family="Arial Black,Arial,Helvetica,sans-serif" font-weight="900" font-size="${f(25 * g)}" fill="#d42a2a" stroke="#fff" stroke-width="3" paint-order="stroke">${t}</text>`; };

  // ---- Figuren (Höhe 300, Mitte cx) ----
  function mensch(cx, o, mimik, pose, kn) {
    const L = cx - 58, R = cx + 58, Y = 212; let hinten = '', vorn = '', ueber = '', cy = 112, lang = o.lang;
    switch (pose) {
      case 'hoch': hinten = arm([[L, Y], [L - 62, 178], [L - 34, 78]], o, 'faust', -8, lang) + arm([[R, Y], [R + 62, 178], [R + 34, 78]], o, 'faust', 8, lang); break;
      case 'offenhoch': hinten = arm([[L, Y], [L - 70, 184], [L - 48, 84]], o, 'offen', -14, lang) + arm([[R, Y], [R + 70, 184], [R + 48, 84]], o, 'offen', 14, lang); break;
      case 'eine': hinten = arm([[R, Y], [R + 62, 176], [R + 32, 74]], o, 'faust', 8, lang); vorn = arm([[L, Y], [L - 54, 258], [L + 6, 268]], o, 'faust', 60, lang); break;
      case 'daumen': vorn = arm([[L, Y], [L - 50, 276], [L + 2, 244]], o, 'daumen', 0, lang) + arm([[R, Y], [R + 50, 276], [R - 2, 244]], o, 'daumen', 0, lang); break;
      case 'daumen1': vorn = arm([[R, Y], [R + 54, 276], [R + 22, 214]], o, 'daumen', 6, lang) + arm([[L, Y], [L - 34, 262], [L - 16, 306]], o, null, 0, lang); break;
      case 'pokal': hinten = arm([[L, Y], [L - 56, 154], [cx - 38, 62]], o, null, 0, lang) + arm([[R, Y], [R + 56, 154], [cx + 38, 62]], o, null, 0, lang); ueber = pokal(cx, 47, .88) + hand(cx - 38, 62, 'faust', o.haut, 24) + hand(cx + 38, 62, 'faust', o.haut, -24); cy = 138; break;
      case 'schal': hinten = arm([[L, Y], [L - 60, 160], [L - 34, 60]], o, null, 0, lang) + arm([[R, Y], [R + 60, 160], [R + 34, 60]], o, null, 0, lang); ueber = schalstreifen(`M${L - 62} 62 Q${L - 48} 40 ${L - 34} 40 Q${cx} 66 ${R + 34} 40 Q${R + 48} 40 ${R + 62} 62`, o, 30) + hand(L - 34, 50, 'faust', o.haut, -10) + hand(R + 34, 50, 'faust', o.haut, 10); cy = 126; break;
      case 'ballarm': vorn = ball(R + 6, 262, 38, 14) + arm([[R, Y], [R + 74, 246], [R + 30, 292]], o, 'offen', -70, lang) + arm([[L, Y], [L - 44, 250], [L + 2, 270]], o, 'faust', 70, lang); break;
      case 'ballvorn': vorn = arm([[L, Y], [L - 40, 280], [cx - 40, 262]], o, null, 0, lang) + arm([[R, Y], [R + 40, 280], [cx + 40, 262]], o, null, 0, lang) + ball(cx, 256, 42, 8) + hand(cx - 44, 262, 'offen', o.haut, 40, o.handschuh) + hand(cx + 44, 262, 'offen', o.haut, -40, o.handschuh); break;
      case 'ballhoch': hinten = arm([[R, Y], [R + 66, 184], [R + 40, 96]], o, null, 0, lang); ueber = ball(R + 40, 58, 34, 20) + hand(R + 40, 98, 'offen', o.haut, 0, o.handschuh); vorn = arm([[L, Y], [L - 54, 258], [L + 6, 268]], o, 'faust', 60, lang); break;
      case 'verschraenkt': vorn = pf(`M${L} ${Y} Q${L - 22} 250 ${L + 6} 258`, 'none', { 'stroke-width': 39 }) + pf(`M${L} ${Y} Q${L - 22} 250 ${L + 6} 258`, 'none', { stroke: o.aermel, 'stroke-width': 31 }) + pf(`M${R} ${Y} Q${R + 22} 250 ${R - 6} 258`, 'none', { 'stroke-width': 39 }) + pf(`M${R} ${Y} Q${R + 22} 250 ${R - 6} 258`, 'none', { stroke: o.aermel, 'stroke-width': 31 }) + glied(weg([[R - 4, 262], [cx - 38, 244]]), lang ? o.aermel : o.haut, 22) + hand(cx - 44, 240, 'faust', o.haut, -70) + glied(weg([[L + 4, 264], [cx + 38, 254]]), lang ? o.aermel : o.haut, 22) + hand(cx + 48, 246, 'offen', o.haut, 60); break;
      case 'kopf': ueber = arm([[L, Y], [L - 76, 172], [cx - 40, 62]], o, 'offen', 52, lang) + arm([[R, Y], [R + 76, 172], [cx + 40, 62]], o, 'offen', -52, lang); break;
      case 'gesicht': ueber = arm([[L, Y], [L - 46, 268], [cx - 34, 160]], o, 'faust', 20, lang) + arm([[R, Y], [R + 46, 268], [cx + 34, 160]], o, 'faust', -20, lang); break;
      case 'zeigen': hinten = arm([[R, Y], [R + 40, 214], [R + 58, 168]], o, 'zeig', 38, lang); vorn = arm([[L, Y], [L - 54, 258], [L + 6, 268]], o, 'faust', 60, lang); break;
      case 'schulter': vorn = arm([[L, Y], [L - 44, 262], [L - 52, 214]], o, 'offen', -46, lang) + arm([[R, Y], [R + 44, 262], [R + 52, 214]], o, 'offen', 46, lang); break;
      case 'karte': hinten = arm([[R, Y], [R + 58, 180], [R + 26, 92]], o, null, 0, lang); ueber = el('rect', { x: R + 6, y: 14, width: 40, height: 58, rx: 5, fill: kn, stroke: RAND, 'stroke-width': 4, transform: `rotate(9 ${R + 26} 44)` }) + hand(R + 25, 86, 'faust', o.haut, 6); vorn = arm([[L, Y], [L - 54, 258], [L + 6, 268]], o, 'faust', 60, lang); break;
      case 'pfeife': vorn = arm([[L, Y], [L - 34, 262], [L - 16, 306]], o, null, 0, lang); ueber = arm([[R, Y], [R + 34, 262], [cx + 30, 156]], o, 'faust', -30, lang) + pf(`M${cx - 4} 139 L${cx + 22} 137 L${cx + 26} 148 Q${cx + 24} 160 ${cx + 12} 160 Q${cx} 160 ${cx} 148Z`, '#c9ced8', { 'stroke-width': 3 }); break;
      case 'brett': vorn = arm([[L, Y], [L - 44, 280], [cx - 46, 264]], o, null, 0, lang) + `<g transform="rotate(-8 ${cx - 14} 252)">` + el('rect', { x: cx - 58, y: 210, width: 84, height: 96, rx: 6, fill: '#a9713f', stroke: RAND, 'stroke-width': 4 }) + el('rect', { x: cx - 50, y: 222, width: 68, height: 84, fill: '#fff', stroke: RAND, 'stroke-width': 2.5 }) + pf(`M${cx - 40} 238 l10 10 m0 -10 l-10 10 M${cx - 4} 244 a7 7 0 1 0 .1 0 M${cx - 32} 262 Q${cx - 14} 246 ${cx + 6} 274`, 'none', { stroke: '#d42a2a', 'stroke-width': 3.4 }) + el('rect', { x: cx - 30, y: 204, width: 28, height: 13, rx: 4, fill: '#c9ced8', stroke: RAND, 'stroke-width': 3 }) + '</g>' + hand(cx - 60, 262, 'faust', o.haut, 80) + arm([[R, Y], [R + 42, 282], [cx + 34, 246]], o, 'zeig', -56, lang); break;
      case 'uhr': vorn = arm([[R, Y], [R + 46, 270], [cx + 40, 250]], o, null, 0, lang) + arm([[L, Y], [L - 46, 276], [cx + 2, 236]], o, 'faust', 62, lang) + kr(cx - 26, 247, 13, '#fff') + pf(`M${cx - 26} 247 l0 -8 M${cx - 26} 247 l6 3`, 'none', { 'stroke-width': 3 }) + hand(cx + 34, 252, 'zeig', o.haut, -66); break;
      case 'fahne': hinten = pf(`M${R + 34} 300 L${R + 34} 18`, 'none', { 'stroke-width': 11 }) + pf(`M${R + 34} 300 L${R + 34} 18`, 'none', { stroke: '#c98b4a', 'stroke-width': 4 }) + pf(`M${R + 34} 20 Q${R + 2} 6 ${cx + 26} 24 Q${cx + 12} 30 ${cx + 2} 22 L${cx + 2} 22 Q${cx + 30} 44 ${cx + 40} 66 Q${R + 2} 50 ${R + 34} 74Z`, o.a, { transform: `translate(${2 * (R + 34)} 0) scale(-1 1)` }); vorn = arm([[R, Y], [R + 62, 246], [R + 34, 196]], o, 'faust', 0, lang) + arm([[L, Y], [L - 54, 258], [L + 6, 268]], o, 'faust', 60, lang); break;
      default: vorn = arm([[L, Y], [L - 36, 258], [L - 18, 308]], o, null, 0, lang) + arm([[R, Y], [R + 36, 258], [R + 18, 308]], o, null, 0, lang);
    }
    const pfeife = o.pfeife && !['brett', 'verschraenkt', 'uhr'].includes(pose) ? pf(`M${cx - 22} 190 Q${cx - 8} 226 ${cx + 6} 238 M${cx + 22} 190 Q${cx + 16} 222 ${cx + 6} 238`, 'none', { stroke: '#e02b2b', 'stroke-width': 4 }) + pf(`M${cx - 8} 236 L${cx + 14} 236 L${cx + 16} 246 Q${cx + 12} 258 ${cx + 2} 256 Q${cx - 6} 254 ${cx - 6} 246Z`, '#c9ced8', { 'stroke-width': 3 }) : '';
    const extra = pfeife + (o.halsschal ? schalstreifen(`M${cx - 34} 182 Q${cx} 214 ${cx + 34} 182`, o, 24) + schalstreifen(`M${cx - 26} 196 Q${cx - 34} 240 ${cx - 30} 286`, o, 24) : '');
    return hinten + rumpf(cx, o) + hals(cx, o) + extra + kopf(cx, cy, o, mimik, o.neig) + vorn + ueber;
  }
  function maskball(cx, cy, r) {
    const id = 'mb' + Math.round(cx + cy); let g = '';
    for (let i = 0; i < 6; i++) { const w = -Math.PI / 2 + i * Math.PI / 3, mx = cx + Math.cos(w) * r * 1.0, my = cy + Math.sin(w) * r * 1.0; g += pf(weg([0, 1, 2, 3, 4].map(k => { const v = w + Math.PI + k * 2 * Math.PI / 5; return [mx + Math.cos(v) * r * .3, my + Math.sin(v) * r * .3]; })) + 'Z', RAND, { 'stroke-width': 2 }); }
    return `<defs><clipPath id="${id}"><circle cx="${f(cx)}" cy="${f(cy)}" r="${r}"/></clipPath></defs>` + kr(cx, cy, r, '#fff') + `<g clip-path="url(#${id})">` + pf(`M${cx + r * .5} ${cy - r} Q${cx + r * .95} ${cy + r * .3} ${cx - r * .2} ${cy + r} L${cx + r} ${cy + r} L${cx + r} ${cy - r}Z`, '#5b6b8c', { stroke: 'none', opacity: .16 }) + g + '</g>';
  }
  // Maskottchen: Fußball mit Gesicht, Armen und Beinen
  function kugel(cx, o, mimik, pose) {
    const cy = pose === 'sprung' ? 128 : pose === 'sitzt' ? 196 : 150, r = 72, H = '#fff'; let s = ov(cx, 288, pose === 'sprung' ? 52 : 80, 9, '#000', { stroke: 'none', opacity: .28 });
    const bein = (p, w) => glied(bogen(p), RAND, 9) + `<g transform="translate(${f(p[2][0])} ${f(p[2][1])}) rotate(${w})">` + pf('M-12 -9 L10 -9 Q34 -2 34 12 L-14 12Z', o.a) + pf('M-14 12 L34 12', 'none', { 'stroke-width': 7 }) + pf('M8 -6 l5 7 M16 -4 l5 7', 'none', { stroke: '#fff', 'stroke-width': 3 }) + '</g>', a = (p, art, w) => glied(bogen(p), RAND, 9) + hand(p[2][0], p[2][1], art, H, w);
    const spiegel = (p) => p.map(q => [2 * cx - q[0], q[1]]);
    if (pose === 'sprung') { const b = [[cx + 34, cy + 60], [cx + 82, cy + 84], [cx + 58, cy + 118]]; s += bein(b, 24) + `<g transform="translate(${2 * cx} 0) scale(-1 1)">${bein(b, 24)}</g>` + a([[cx + 60, cy - 26], [cx + 104, cy - 30], [cx + 100, cy - 84]], 'faust', 8) + a(spiegel([[cx + 60, cy - 26], [cx + 104, cy - 30], [cx + 100, cy - 84]]), 'faust', -8); }
    else if (pose === 'sitzt') s += bein([[cx + 30, cy + 62], [cx + 66, cy + 30], [cx + 84, 276]], 0) + `<g transform="translate(${2 * cx} 0) scale(-1 1)">${bein([[cx + 30, cy + 62], [cx + 66, cy + 30], [cx + 84, 276]], 0)}</g>`;
    else { s += bein([[cx + 26, cy + 64], [cx + 34, cy + 92], [cx + 30, 274]], 0) + `<g transform="translate(${2 * cx} 0) scale(-1 1)">${bein([[cx + 26, cy + 64], [cx + 34, cy + 92], [cx + 30, 274]], 0)}</g>`; s += pose === 'winkt' ? a([[cx + 66, cy - 6], [cx + 112, cy], [cx + 104, cy - 64]], 'offen', 12) + a(spiegel([[cx + 66, cy + 10], [cx + 108, cy + 44], [cx + 66, cy + 58]]), 'faust', 60) : a([[cx + 66, cy + 4], [cx + 112, cy + 44], [cx + 98, cy + 84]], 'faust', 150) + a(spiegel([[cx + 66, cy + 4], [cx + 112, cy + 44], [cx + 98, cy + 84]]), 'faust', -150); }
    s += maskball(cx, cy, r) + gesicht(cx, cy, .98, mimik, { braue: RAND, nase: '#8d8794', lid: '#d9d9e0' }) + kr(cx, cy, r, 'none', { 'stroke-width': 5 });
    if (pose === 'sitzt') { s += a([[cx + 58, cy - 6], [cx + 104, cy + 34], [cx + 52, cy + 50]], 'faust', -40) + a(spiegel([[cx + 58, cy - 6], [cx + 104, cy + 34], [cx + 52, cy + 50]]), 'faust', 40) + `<g transform="rotate(28 ${cx + 38} ${cy - 46})">` + el('rect', { x: cx + 18, y: cy - 54, width: 42, height: 16, rx: 7, fill: '#f2c79a', stroke: RAND, 'stroke-width': 3 }) + el('rect', { x: cx + 32, y: cy - 53, width: 14, height: 14, fill: '#e8b27c' }) + '</g>'; }
    if (o.stirnband && pose !== 'sitzt') s += pf(`M${cx - 66} ${cy - 30} Q${cx} ${cy - 58} ${cx + 66} ${cy - 30} L${cx + 58} ${cy - 44} Q${cx} ${cy - 72} ${cx - 58} ${cy - 44}Z`, o.stirnband);
    return s;
  }

  // ---- Farben und Szenen ----
  const TEAM = [['#d8232a', '#ffffff'], ['#1f56c4', '#ffffff'], ['#ffd21f', '#1d1d1f'], ['#1f9d4d', '#ffffff'], ['#7a2bbf', '#ffe14d'], ['#f07b1a', '#1c2f6b'], ['#19a7ce', '#0b2a5b'], ['#b3122f', '#1d3b8f'], ['#f5f5f5', '#d8232a'], ['#222a44', '#ff9d2e']];
  const HAUT = ['#f8d0ac', '#efb98d', '#c98a5a', '#8c5a3a', '#f3c49b', '#6d432b'], HAAR = ['#5a3420', '#1f1a1c', '#e0a838', '#b5522a', '#7b4a2a', '#3b2a22'], MUSTER = ['glatt', 'laengs', 'quer', 'halb', 'schraeg', 'brust'];
  const S = {
    lachen: [['spieler', 'jubel', 'hoch', 'konfetti,tor'], ['ball', 'lach', 'sprung', 'konfetti'], ['tw', 'grins', 'daumen', ''], ['trainer', 'lach', 'eine', 'konfetti'], ['fan', 'jubel', 'schal', 'konfetti'], ['spielerin', 'lach', 'hoch', 'konfetti'], ['spieler', 'lach', 'pokal', 'konfetti,sterne'], ['tw', 'lach', 'ballhoch', 'sterne'], ['trainer', 'zwinker', 'daumen', ''], ['spielerin', 'jubel', 'offenhoch', 'tor'], ['ball', 'jubel', 'winkt', 'sterne'], ['fanin', 'lach', 'offenhoch', 'konfetti'], ['spieler', 'zwinker', 'daumen1', 'sterne'], ['spielerin', 'grins', 'pokal', 'konfetti'], ['fan', 'lach', 'daumen', 'tor']],
    normal: [['spieler', 'freundlich', 'ballarm', ''], ['trainer', 'denk', 'brett', ''], ['schiri', 'pfeif', 'pfeife', ''], ['tw', 'neutral', 'ballvorn', ''], ['ball', 'freundlich', 'winkt', ''], ['spielerin', 'freundlich', 'ballarm', ''], ['fan', 'neutral', 'fahne', ''], ['trainer', 'neutral', 'verschraenkt', ''], ['spieler', 'denk', 'schulter', ''], ['schiri', 'neutral', 'uhr', ''], ['spielerin', 'neutral', 'verschraenkt', ''], ['ball', 'neutral', 'steht', ''], ['fanin', 'freundlich', 'fahne', ''], ['tw', 'freundlich', 'ballarm', ''], ['spieler', 'neutral', 'ballvorn', '']],
    ernst: [['spieler', 'entsetzt', 'kopf', ''], ['trainer', 'schreit', 'zeigen', 'dampf'], ['ball', 'heult', 'sitzt', 'regen,wolke'], ['tw', 'traurig', 'schulter', 'imnetz'], ['fan', 'traurig', 'haengt', 'regen,wolke'], ['schiri', 'wuetend', 'karte', 'rot'], ['spielerin', 'wuetend', 'verschraenkt', 'blitz'], ['spieler', 'heult', 'gesicht', 'regen'], ['trainer', 'muede', 'uhr', 'schweiss'], ['fanin', 'entsetzt', 'gesicht', ''], ['tw', 'wuetend', 'kopf', 'imnetz'], ['trainer', 'wuetend', 'verschraenkt', 'dampf'], ['ball', 'wuetend', 'steht', 'blitz'], ['spielerin', 'traurig', 'kopf', 'regen'], ['spieler', 'muede', 'haengt', 'wolke']]
  };
  function fussballbild(stimmung, nr, B, HH, farben) {
    B = B || 332; HH = HH || 297; const H = 300, W = Math.round(B / HH * H), r = zufall(nr * 31 + { normal: 1, lachen: 2, ernst: 3 }[stimmung]), Z = S[stimmung][(nr - 1) % S[stimmung].length], runde = Math.floor((nr - 1) / S[stimmung].length);
    const [wer, mimik, pose, extra] = Z, x = extra.split(','), team = farben || TEAM[(nr * 3 + runde * 4) % TEAM.length], cx = Math.round(W / 2 + (pose === 'karte' || pose === 'zeigen' || pose === 'ballhoch' || pose === 'fahne' ? -26 : 0));
    const o = { a: team[0], b: team[1], haut: HAUT[(nr + runde * 2) % HAUT.length], haar: HAAR[(nr * 5 + runde) % HAAR.length], muster: MUSTER[(nr + runde) % MUSTER.length] }; o.aermel = o.muster === 'halb' ? o.a : o.a; if (o.haut === '#8c5a3a' || o.haut === '#6d432b') o.haar = HAAR[1];
    const maenner = ['kurz', 'stachel', 'locken', 'seite', o.haut === '#6d432b' || o.haut === '#8c5a3a' ? 'afro' : 'kurz'], frauen = ['zopf', 'lang', 'locken', 'zopf'];
    o.frisur = maenner[(nr + runde * 3) % maenner.length];
    if (wer === 'spieler') { o.nr = 1 + (nr * 7) % 22; if (o.nr === 1) o.nr = 10; if (nr % 5 === 2) o.bart = 'voll'; if (nr % 7 === 3) o.stirnband = o.b; }
    if (wer === 'spielerin') { o.frisur = frauen[(nr + runde) % 4]; o.nr = 2 + (nr * 5) % 20; if (nr % 3 === 0) o.stirnband = o.b; }
    if (wer === 'tw') { o.lang = true; o.a = ['#3ecf6b', '#ff8a1f', '#b7e23a', '#29b6d8'][(nr + runde) % 4]; o.b = '#1d1d1f'; o.aermel = o.a; o.muster = 'brust'; o.handschuh = ['#ff5d3a', '#ffd23f', '#3f7bff'][(nr + runde) % 3]; o.nr = 1; }
    if (wer === 'trainer') { o.lang = true; o.a = ['#27324f', '#3c3f46', '#1c5a3c', '#5b1d2a'][(nr + runde) % 4]; o.b = ['#ffffff', '#ffd23f'][(nr + runde) % 2]; o.aermel = o.a; o.muster = 'jacke'; o.pfeife = true; o.haar = ['#8c8c92', '#5a3420', '#d8d8dc', '#1f1a1c'][(nr + runde) % 4]; o.bart = ['schnauz', '', 'voll', 'schnauz'][(nr + runde * 3) % 4]; if ((nr + runde) % 2) o.kappe = team[0]; else o.frisur = ['glatze', 'seite'][runde % 2]; }
    if (wer === 'schiri') { o.lang = false; o.a = ['#1d1d1f', '#ffe14d', '#58c4e8'][(nr + runde) % 3]; o.b = o.a === '#1d1d1f' ? '#ffffff' : '#1d1d1f'; o.aermel = o.a; o.muster = 'glatt'; o.frisur = ['kurz', 'glatze', 'seite'][(nr + runde) % 3]; }
    if (wer === 'fan' || wer === 'fanin') { o.halsschal = pose !== 'schal'; o.muster = MUSTER[(nr + 1) % 3]; if (wer === 'fanin') o.frisur = frauen[(nr + 1 + runde) % 4]; else if (runde % 2) o.bart = 'voll'; }
    if (mimik === 'schreit' || (mimik === 'wuetend' && wer === 'trainer')) o.rot = true;
    if (stimmung === 'ernst' && pose === 'haengt') o.neig = 5; if (wer === 'ball' && nr % 2) o.stirnband = o.a;
    const art = wer === 'tw' ? 'tor' : (nr + runde) % 3 === 0 ? 'nacht' : 'stadion';
    let s = hintergrund(W, H, art, r, stimmung, o);
    if (x.includes('imnetz')) s += ball(W * .82, 246, 25, 30);
    if (x.includes('wolke')) s += wolke(cx + 6, 34, 1.05, '#7c8794');
    if (x.includes('blitz')) for (const [bx, by] of [[W * .13, 40], [W * .87, 52]]) s += pf(`M${f(bx)} ${by} l-16 34 l14 -2 l-10 32 l32 -44 l-15 3 l12 -23Z`, '#ffd23f');
    if (x.includes('konfetti')) s += konfetti(W, H, r, o);
    s += wer === 'ball' ? kugel(cx, o, mimik, pose) : mensch(cx, o, mimik, pose, '#e02b2b');
    if (x.includes('regen')) s += regen(W, H, r);
    if (x.includes('dampf')) for (const q of [-1, 1]) s += wolke(cx + q * 82, 62, .34, '#fff') + wolke(cx + q * 98, 40, .24, '#fff');
    if (x.includes('schweiss')) for (const [a, b] of [[-66, 70], [70, 62], [-74, 100]]) s += pf(`M${cx + a} ${b} q-8 13 0 16 q8 -3 0 -16Z`, '#8fd3ff', { 'stroke-width': 3 });
    if (x.includes('sterne')) s += sterne([[W * .1, 60, 17], [W * .9, 44, 20], [W * .86, 110, 11], [W * .14, 118, 12]]);
    if (x.includes('tor')) s += ruf(W * .2, 40, 'TOR!', .92);
    return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}" width="${B}" height="${HH}">${s}</svg>`;
  }
  wurzel.fussballbild = fussballbild; wurzel.fussballSzenen = S;
  if (typeof module !== 'undefined' && module.exports) module.exports = { fussballbild, S };
})(typeof globalThis !== 'undefined' ? globalThis : this);
