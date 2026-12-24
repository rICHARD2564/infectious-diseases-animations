/* 传染病学次重点 · 细菌、真菌与寄生虫：每病一张速查卡；内容按人卫《传染病学》第 10 版第五至十章和附录整理 */
(function () {
  'use strict';
  var A = window.Scan, H = A.H, S = A.S, T = A.T, K = A.K, C = A.C, Sh = window.Shell;
  /* ---------- 管壁各层的组织学纹理：黏膜（隐窝）、黏膜下层（胶原、小血管）、肌层（内环外纵）、浆膜、尿路上皮、脂肪 ---------- */
  function plLayer(g, kind, x, y, w, h, o) {
    o = o || {}; var A = window.Atlas, mx = A.mx, DK = A.DK, id = 'gl' + (plLayer.n = (plLayer.n || 0) + 1), sd = Math.round(x * 3 + y * 7 + w) % 997 + 3, i, j, a = '', b = '', c = '', d = '', cx, cy;
    function R() { sd = (sd * 16807) % 2147483647; return sd / 2147483647; } R(); R(); function n(v) { return v.toFixed(1); }
    function wave(yy, amp, len) { var s = 'M' + n(x - 6) + ',' + n(yy), k; for (k = x - 6; k < x + w + 6; k += len) s += ' q' + n(len / 4) + ',' + n(-amp) + ' ' + n(len / 2) + ',0 t' + n(len / 2) + ',0'; return s + ' '; }
    var G = S('g', { class: 'flat' }, g); S('rect', { x: x, y: y, width: w, height: h }, S('clipPath', { id: id }, G)); var I = S('g', { 'clip-path': 'url(#' + id + ')' }, G), MU = 'var(--muc)', SU = o.c || 'var(--sub)', MS = 'var(--mus)', q = function (col) { S('rect', { x: x, y: y, width: w, height: h, fill: col }, I); };
    if (kind === 'muc') {
      q(MU); var st = Math.max(8, Math.min(17, h * .44)), dp = h * .7;
      for (cx = x + st * .5; cx < x + w + st; cx += st) { var e = (R() - .5) * st * .14, z = dp * (.9 + R() * .16); a += 'M' + n(cx) + ',' + n(y - 1) + ' q' + n(e) + ',' + n(z * .5) + ' ' + n(e) + ',' + n(z) + ' '; b += 'M' + n(cx - st * .27) + ',' + n(y + 2) + ' q' + n(e) + ',' + n(z * .5) + ' ' + n(e) + ',' + n(z) + ' M' + n(cx + st * .27) + ',' + n(y + 2) + ' q' + n(e) + ',' + n(z * .5) + ' ' + n(e) + ',' + n(z) + ' '; }
      A.line(I, a, mx(MU, 70, '#fff1ea'), st * .72); var t = A.line(I, b, '#5a2f5e', Math.max(1.3, st * .13), .85); t.setAttribute('stroke-dasharray', n(st * .16) + ' ' + n(st * .2)); t.setAttribute('stroke-linecap', 'butt'); A.line(I, a, mx(MU, 40, DK), Math.max(.8, st * .1), .75);
      A.line(I, 'M' + x + ',' + (y + 1) + ' H' + (x + w), mx(MU, 62, '#fff1ea'), 2.6, .9); A.line(I, wave(y + h - 1.6, .8, 26), mx(MS, 70, DK), 2.2, .8);
    } else if (kind === 'sub') {
      q(SU); for (i = 0; i < Math.max(3, h / 5); i++) a += wave(y + (i + .5) * h / Math.max(3, h / 5) + (R() - .5) * 2, 1.4 + R() * 1.8, 22 + R() * 20); A.line(I, a, mx(SU, 66, DK), .9, .5); A.line(I, a, '#fff', .7, .22).setAttribute('transform', 'translate(0,1.4)');
      for (i = 0; i < w * h / 1500 + 1; i++) { cx = x + 10 + R() * (w - 20); cy = y + h * (.3 + R() * .4); var r = Math.min(h * .24, 3 + R() * 3); if (o.skip && o.skip(cx, cy)) continue; if (i % 2) { S('ellipse', { cx: n(cx), cy: n(cy), rx: n(r * 1.5), ry: n(r * .86), fill: mx('var(--vein)', 72, DK), stroke: mx(SU, 50, DK), 'stroke-width': .9 }, I); } else { S('circle', { cx: n(cx), cy: n(cy), r: n(r), fill: mx('var(--blood)', 80, DK), stroke: mx('var(--blood)', 44, '#f2c9bb'), 'stroke-width': n(r * .42) }, I); } }
    } else if (kind === 'mus') {
      q(MS); var m = y + h * .58, sp = 4.4; for (cy = y + 3; cy < m - 1; cy += sp) for (cx = x + (Math.round((cy - y) / sp) % 2) * 5; cx < x + w; cx += 10.5) a += 'M' + n(cx + R() * 2) + ',' + n(cy + (R() - .5) * 1.4) + 'h' + n(4 + R() * 3); A.line(I, a, mx(MS, 62, DK), 2.3, .5); A.line(I, a, mx(MS, 60, '#ffd9c8'), .8, .42).setAttribute('transform', 'translate(-.4,-.9)');
      for (cy = m + 3; cy < y + h; cy += 3.8) b += wave(cy, .7, 46 + R() * 20); A.line(I, b, mx(MS, 58, DK), 1.2, .5); A.line(I, wave(m, .7, 40), mx(SU, 60, MS), 2, .8);
      for (i = 0; i < w / 70; i++) c += 'M' + n(x + 20 + i * 70 + R() * 20) + ',' + n(m) + 'h' + n(5 + R() * 5); A.line(I, c, '#d9b46a', 3.4, .85);
    } else if (kind === 'ser') {
      q('var(--ser)'); for (cx = x; cx < x + w; cx += 7) a += 'M' + n(cx + R() * 3) + ',' + n(y + h * (.3 + R() * .3)) + 'h' + n(3 + R() * 3); A.line(I, a, mx('var(--ser)', 60, DK), 1, .5); A.line(I, 'M' + x + ',' + (y + h - .8) + ' H' + (x + w), mx('var(--ser)', 60, '#fff'), 1.6, .8);
    } else if (kind === 'uro') {   // 尿路上皮：几层细胞核，表面是大的伞细胞
      q(MU); var rows = Math.max(3, Math.round(h / 6)); for (j = 0; j < rows; j++) for (cx = x + (j % 2) * 4 + 2; cx < x + w; cx += j ? 8 : 15) (j ? (a += 'M' + n(cx + R() * 2) + ',' + n(y + (j + .55) * h / rows + (R() - .5)) + 'h2.4 ') : (b += 'M' + n(cx + 4) + ',' + n(y + h / rows * .5) + 'h4 ')); A.line(I, a, '#5a2f5e', 2.6, .8); A.line(I, b, '#5a2f5e', 3, .75);
      for (cx = x; cx < x + w; cx += 15) c += 'M' + n(cx) + ',' + n(y - 1) + 'v' + n(h / rows) + ' '; A.line(I, c, mx(MU, 58, DK), .9, .6); A.line(I, 'M' + x + ',' + (y + h - .6) + 'H' + (x + w), mx(MU, 48, DK), 1.4, .8);
    } else if (kind === 'fat') {
      var F = o.c || 'var(--fat)'; q(mx(F, 74, DK)); for (cy = y + 3; cy < y + h + 6; cy += 8.4) for (cx = x + (Math.round((cy - y) / 8.4) % 2) * 5; cx < x + w + 6; cx += 10) { var rr = 4.3 + R() * 1.1; a += 'M' + n(cx - rr) + ',' + n(cy) + 'a' + n(rr) + ',' + n(rr * .86) + ' 0 1 0 ' + n(rr * 2) + ',0a' + n(rr) + ',' + n(rr * .86) + ' 0 1 0 ' + n(-rr * 2) + ',0Z'; } S('path', { d: a, fill: F, stroke: mx(F, 58, DK), 'stroke-width': .8 }, I);
    } else if (kind === 'lp') {   // 疏松结缔组织
      q(SU); for (i = 0; i < 7; i++) a += wave(y + 4 + i * (h - 6) / 6.5, 2.6 + R() * 2, 40 + R() * 26); A.line(I, a, mx(SU, 70, DK), 1.1, .45); for (i = 0; i < w / 34; i++) b += 'M' + n(x + 12 + i * 34 + R() * 16) + ',' + n(y + 8 + R() * (h - 16)) + 'l6,' + n((R() - .5) * 3); A.line(I, b, '#6b4a7a', 2.8, .5);
    }
    if (o.edge !== false) { A.line(G, 'M' + x + ',' + y + ' H' + (x + w), mx(DK, 60, 'transparent'), 1, .3); } A.soft(I, 'M' + (x - 4) + ',' + (y + h) + ' H' + (x + w + 4), DK, Math.min(9, h * .3), .2, 2.4); return G;
  }
  // 溃疡、坏死腔：不整齐的边缘、坏死苔、内侧暗
  function plUlcer(g, d, o) { o = o || {}; var A = window.Atlas; S('path', { d: d, fill: 'none', stroke: A.mx('var(--ulc)', 40, '#d6b87a'), 'stroke-width': 5, 'stroke-linejoin': 'round', class: 'flat' }, g); return A.solid(g, d, o.c || 'var(--ulc)', { ao: o.ao || 10, aoo: .6, rim: 1.4, sw: 1.2, edge: A.mx('#a3557a', 60, A.DK) }); }
  /* ---------- 柱状上皮一排：刷状缘、基底核、杯状细胞 ---------- */
  function plEpi(g, x, y, n, cw, ch, gap) {
    var A = window.Atlas, mx = A.mx, DK = A.DK, MU = 'var(--muc)', G = S('g', { class: 'flat' }, g), i, s = ''; gap = gap == null ? 1.4 : gap;
    for (i = 0; i < n; i++) {
      var a = x + i * (cw + gap), b = a + cw, gb = i % 4 === 2, q = A.solid(G, 'M' + (a + 1) + ',' + (y + 3) + ' C' + (a + cw * .3) + ',' + y + ' ' + (b - cw * .3) + ',' + y + ' ' + (b - 1) + ',' + (y + 3) + ' C' + (b - cw * .03) + ',' + (y + ch * .4) + ' ' + (b - cw * .05) + ',' + (y + ch * .8) + ' ' + (b - cw * .08) + ',' + (y + ch) + ' H' + (a + cw * .08) + ' C' + (a + cw * .05) + ',' + (y + ch * .8) + ' ' + (a + cw * .03) + ',' + (y + ch * .4) + ' ' + (a + 1) + ',' + (y + 3) + ' Z', mx(MU, 88, '#fff1ea'), { ao: Math.min(12, cw * .3), aoo: .4, rim: 1.4, sw: 1 });
      if (gb) { A.solid(q.inner, A.ell(a + cw / 2, y + ch * .34, cw * .3, ch * .3), mx('#e9dff0', 82, MU), { ao: 5, rim: 1, sw: .8 }); }
      A.solid(q.inner, A.ell(a + cw / 2, y + ch * (gb ? .82 : .7), cw * (gb ? .22 : .2), ch * (gb ? .09 : .17)), '#7a4a86', { ao: 4, rim: 1, sw: .8 });
      if (!gb) for (var k = a + 3; k < b - 2; k += 2.4) s += 'M' + k.toFixed(1) + ',' + (y + 1.6) + 'v-3.6 ';
    }
    A.line(G, s, mx(MU, 60, '#fff'), 1.1, .9); A.line(G, 'M' + x + ',' + (y + ch + 1) + ' H' + (x + n * (cw + gap) - gap), mx('var(--sub)', 70, '#7a4a86'), 1.8, .8); return G;
  }
  /* ---------- 虫卵肉芽肿：虫卵（侧棘、毛蚴）、上皮样细胞、嗜酸性粒细胞、淋巴细胞，外围纤维 ---------- */
  function plGranCell(G, x, y, kind, a) {
    var A = window.Atlas, W = S('g', { transform: 'translate(' + x.toFixed(1) + ',' + y.toFixed(1) + ') rotate(' + (a * 57.3).toFixed(0) + ')', opacity: 0, class: 'flat' }, G), i;
    if (kind === 'eo') { S('circle', { r: 8.6, fill: '#f0a196', stroke: '#b1463a', 'stroke-width': 1 }, W); for (i = 0; i < 9; i++) S('circle', { cx: (Math.cos(i * 2.4) * (2.4 + i * .55)).toFixed(1), cy: (Math.sin(i * 2.4) * (2.4 + i * .55)).toFixed(1), r: 1.1, fill: '#d8584a' }, W); S('path', { d: 'M-5.4,-1 C-6,-5 -1,-6 -.6,-2.6 C.4,-1.6 1,-1.6 1.6,-2.8 C3,-6 7,-3 5.4,.4 C4,3 1.4,2 .8,.4 C0,-.4 -.6,-.2 -1.4,.8 C-3,2.6 -5.2,1.6 -5.4,-1 Z', fill: '#5b3a78' }, W); }
    else if (kind === 'ly') { S('circle', { r: 7, fill: '#cdbbe6', stroke: '#6d55a0', 'stroke-width': .9 }, W); S('circle', { cx: .5, r: 5.4, fill: '#5d4591' }, W); S('circle', { cx: -1, cy: -1.6, r: 1.6, fill: '#8d76bd' }, W); }
    else { S('path', { d: 'M-12,1 C-10,-7 -2,-8.600 5,-7 C12,-5 13.400,3 9,6.600 C2,9.600 -11,9 -12,1 Z', fill: '#e6c9bd', stroke: '#a97a6c', 'stroke-width': .9 }, W); S('ellipse', { cx: 0, cy: -.4, rx: 5, ry: 3.2, fill: '#8d6a9c' }, W); S('circle', { cx: 1.4, cy: -.6, r: 1, fill: '#55366a' }, W); }
    return W;
  }
  function plGranuloma(g, cx, cy) {
    var A = window.Atlas, mx = A.mx, DK = A.DK, G = S('g', { class: 'flat' }, g), cells = [], sd = 41, i, k; function R() { sd = (sd * 16807) % 2147483647; return sd / 2147483647; } R();
    A.solid(G, A.ell(cx, cy, 172, 152), mx('var(--sub)', 46, 'var(--pan)'), { ao: 26, aoo: .4, rim: 2, sw: 1 }); var CG = S('g', null, G);
    for (i = 0; i < 132; i++) { var a = i * 2.39996, r = 50 + 98 * Math.sqrt((i + .5) / 132) + (R() - .5) * 5, f = (r - 50) / 98, kind = f < .42 ? (i % 4 ? 'ep' : 'eo') : i % 3 === 0 ? 'eo' : 'ly'; cells.push(plGranCell(CG, cx + Math.cos(a) * r, cy + Math.sin(a) * r * .87, kind, a + 1.57)); }
    var E = S('g', null, G); A.shade(E, A.ell(cx + 2, cy + 3, 40, 29), .5, 4); A.solid(E, 'M' + (cx - 38) + ',' + cy + ' C' + (cx - 38) + ',' + (cy - 18) + ' ' + (cx - 20) + ',' + (cy - 27) + ' ' + cx + ',' + (cy - 27) + ' C' + (cx + 14) + ',' + (cy - 27) + ' ' + (cx + 25) + ',' + (cy - 23) + ' ' + (cx + 31) + ',' + (cy - 15.500) + ' L' + (cx + 38) + ',' + (cy - 18) + ' L' + (cx + 35) + ',' + (cy - 9) + ' C' + (cx + 38) + ',' + (cy - 3) + ' ' + (cx + 38) + ',' + (cy + 27) + ' ' + cx + ',' + (cy + 27) + ' C' + (cx - 20) + ',' + (cy + 27) + ' ' + (cx - 38) + ',' + (cy + 18) + ' ' + (cx - 38) + ',' + cy + ' Z', '#c9a44c', { ao: 9, rim: 2, sw: 1.6 });
    A.solid(E, A.ell(cx, cy, 31, 21), '#ead9a0', { ao: 7, rim: 1.4, sw: .9 }); var m = A.solid(E, 'M' + (cx - 24) + ',' + (cy + 1) + ' C' + (cx - 22) + ',' + (cy - 13) + ' ' + (cx + 8) + ',' + (cy - 16) + ' ' + (cx + 22) + ',' + (cy - 5) + ' C' + (cx + 26) + ',' + (cy + 3) + ' ' + (cx + 12) + ',' + (cy + 15) + ' ' + (cx - 8) + ',' + (cy + 14) + ' C' + (cx - 18) + ',' + (cy + 13) + ' ' + (cx - 24) + ',' + (cy + 9) + ' ' + (cx - 24) + ',' + (cy + 1) + ' Z', '#d9b566', { ao: 5, rim: 1.2, sw: .9 }), cil = ''; for (i = 0; i < 34; i++) { var q = m.body.getPointAtLength(m.body.getTotalLength() * i / 34), z = Math.hypot(q.x - cx, q.y - cy) || 1; cil += 'M' + q.x.toFixed(1) + ',' + q.y.toFixed(1) + 'l' + ((q.x - cx) / z * 3.4).toFixed(1) + ',' + ((q.y - cy) / z * 3.4).toFixed(1); } A.line(E, cil, '#8a6a2f', .8, .8);
    // 何博礼现象：放射状嗜酸性物质；纤维化：同心胶原
    var rays = S('g', { class: 'flat' }, g), s = ''; for (i = 0; i < 26; i++) { var b = i / 26 * 6.283 + (R() - .5) * .1, l = 12 + R() * 11, x0 = cx + Math.cos(b) * 39, y0 = cy + Math.sin(b) * 28, x1 = cx + Math.cos(b) * (39 + l), y1 = cy + Math.sin(b) * (28 + l * .86), px = -Math.sin(b) * 3, py = Math.cos(b) * 2.6; s += 'M' + (x0 - px * .6).toFixed(1) + ',' + (y0 - py * .6).toFixed(1) + ' Q' + (x1 - px * 1.5).toFixed(1) + ',' + (y1 - py * 1.5).toFixed(1) + ' ' + x1.toFixed(1) + ',' + y1.toFixed(1) + ' Q' + (x1 + px * 1.5).toFixed(1) + ',' + (y1 + py * 1.5).toFixed(1) + ' ' + (x0 + px * .6).toFixed(1) + ',' + (y0 + py * .6).toFixed(1) + ' Z '; } S('path', { d: s, fill: '#e2513f', stroke: '#8f1f17', 'stroke-width': .7 }, rays);
    var fib = S('g', { opacity: 0, class: 'flat' }, g), w = '', nu = ''; for (k = 0; k < 6; k++) { var rr = 143 + k * 6.4, p = []; for (i = 0; i <= 90; i++) { var t = i / 90 * 6.283, o = rr + Math.sin(t * (13 + k * 2) + k) * 2.6; p.push((i ? 'L' : 'M') + (cx + Math.cos(t) * o).toFixed(1) + ',' + (cy + Math.sin(t) * o * .885).toFixed(1)); } w += p.join(' ') + 'Z '; for (i = 0; i < 7; i++) { var u = i / 7 * 6.283 + k * .5 + R() * .3; nu += 'M' + (cx + Math.cos(u) * rr).toFixed(1) + ',' + (cy + Math.sin(u) * rr * .885).toFixed(1) + 'l' + (-Math.sin(u) * 9).toFixed(1) + ',' + (Math.cos(u) * 8).toFixed(1); } } A.line(fib, w, '#8d9aa6', 4.4, .95); A.line(fib, w, '#cfd8de', 1.6, .9); A.line(fib, nu, '#51416b', 2.8, .9);
    return { cells: cells, rays: rays, fib: fib, egg: E };
  }
  /* ---------- 小肠隐窝上皮细胞（霍乱肠毒素） ---------- */
  function plCrypt(G, X, Y, W, H) {
    var A = window.Atlas, mx = A.mx, DK = A.DK, CE = mx('var(--cell)', 88, 'var(--muc)'), P = S('g', { class: 'flat' }, G), i, s = '';
    var gr = S('linearGradient', { id: 'cryF', x1: 0, x2: 1 }, S('defs', null, P)); [[0, 0], [1, 1]].forEach(function (z) { S('stop', { offset: z[0], 'stop-color': '#fff', 'stop-opacity': z[1] }, gr); }); var gr2 = S('linearGradient', { id: 'cryB', x1: 0, x2: 1 }, P.firstChild); [[0, 1], [1, 0]].forEach(function (z) { S('stop', { offset: z[0], 'stop-color': '#fff', 'stop-opacity': z[1] }, gr2); });
    [[X - 74, 'cryF', 'cryL'], [X + W + 4, 'cryB', 'cryR']].forEach(function (n, k) { var m = S('mask', { id: n[2], maskUnits: 'userSpaceOnUse', x: n[0], y: Y - 24, width: 70, height: H + 40 }, P); S('rect', { x: n[0], y: Y - 24, width: 70, height: H + 40, fill: 'url(#' + n[1] + ')' }, m); var Q = S('g', { mask: 'url(#' + n[2] + ')', opacity: .7 }, P); A.solid(Q, k ? 'M' + n[0] + ',' + Y + ' H' + (n[0] + 90) + ' V' + (Y + H) + ' H' + n[0] + ' Z' : 'M' + (n[0] - 20) + ',' + Y + ' H' + (n[0] + 70) + ' V' + (Y + H) + ' H' + (n[0] - 20) + ' Z', CE, { ao: 24, rim: 3, sw: 1.4 }); });
    for (i = 0; i < 27; i++) s += 'M' + (X + 8 + i * 10.9).toFixed(1) + ',' + (Y + 3) + ' v-17 '; A.line(P, s, mx(CE, 48, DK), 7.6); A.line(P, s, CE, 5.6); A.line(P, s, mx(CE, 60, '#fff'), 1.6, .6).setAttribute('transform', 'translate(-1.2,-.6)');
    var c = A.solid(P, 'M' + (X + 10) + ',' + Y + ' H' + (X + W - 10) + ' C' + (X + W - 2) + ',' + Y + ' ' + (X + W) + ',' + (Y + 4) + ' ' + (X + W) + ',' + (Y + 14) + ' V' + (Y + H - 22) + ' C' + (X + W) + ',' + (Y + H - 6) + ' ' + (X + W - 8) + ',' + (Y + H) + ' ' + (X + W - 24) + ',' + (Y + H) + ' H' + (X + 24) + ' C' + (X + 8) + ',' + (Y + H) + ' ' + X + ',' + (Y + H - 6) + ' ' + X + ',' + (Y + H - 22) + ' V' + (Y + 14) + ' C' + X + ',' + (Y + 4) + ' ' + (X + 2) + ',' + Y + ' ' + (X + 10) + ',' + Y + ' Z', CE, { ao: 34, aoo: .5, rim: 4, sw: 2 });
    [[X + 1, 1], [X + W - 1, -1]].forEach(function (e) { S('rect', { x: e[0] - 4, y: Y + 8, width: 8, height: 13, rx: 3, fill: '#3f3247', opacity: .8 }, P); S('ellipse', { cx: e[0], cy: Y + 34, rx: 3.6, ry: 5, fill: '#3f3247', opacity: .7 }, P); });   // 紧密连接、桥粒
    A.line(c.inner, 'M' + (X + 10) + ',' + (Y + H - 10) + ' q30,-12 60,0 t60,0 t60,0 t60,0 t40,0', mx(CE, 60, DK), 1.2, .5);
    [[X + 46, Y + 212, -24], [X + 256, Y + 214, 20], [X + 262, Y + 178, -30], [X + 40, Y + 178, 28]].forEach(function (m) { var M = S('g', { transform: 'translate(' + m[0] + ',' + m[1] + ') rotate(' + m[2] + ')', opacity: .92 }, c.inner), p = A.solid(M, 'M-15,-8 H15 C24,-8 24,8 15,8 H-15 C-24,8 -24,-8 -15,-8 Z', mx('#c47f5e', 58, CE), { ao: 6, rim: 1.4, sw: 1 }); A.line(p.inner, 'M-15,-7 V3 M-8,7 V-3 M-1,-7 V3 M6,7 V-3 M13,-7 V3', mx('#c47f5e', 40, DK), 2.2, .7); });
    A.line(c.inner, 'M' + (X + 98) + ',' + (Y + 178) + ' C' + (X + 86) + ',' + (Y + 196) + ' ' + (X + 90) + ',' + (Y + 222) + ' ' + (X + 106) + ',' + (Y + 232) + ' M' + (X + 88) + ',' + (Y + 182) + ' C' + (X + 76) + ',' + (Y + 198) + ' ' + (X + 80) + ',' + (Y + 226) + ' ' + (X + 98) + ',' + (Y + 238) + ' M' + (X + 204) + ',' + (Y + 178) + ' C' + (X + 216) + ',' + (Y + 196) + ' ' + (X + 212) + ',' + (Y + 222) + ' ' + (X + 196) + ',' + (Y + 232) + ' M' + (X + 214) + ',' + (Y + 184) + ' C' + (X + 226) + ',' + (Y + 200) + ' ' + (X + 220) + ',' + (Y + 226) + ' ' + (X + 204) + ',' + (Y + 238), mx('#8f7bc0', 60, CE), 3.4, .75);
    var nu = A.solid(P, A.ell(X + 150, Y + 204, 44, 31), '#8a6a9e', { ao: 14, aoo: .5, rim: 3, sw: 1.6 }), sd = 9, ch = ''; for (i = 0; i < 46; i++) { sd = sd * 16807 % 2147483647; var a = sd / 2147483647 * 6.283; sd = sd * 16807 % 2147483647; var r = Math.sqrt(sd / 2147483647); ch += 'M' + (X + 150 + Math.cos(a) * r * 38).toFixed(1) + ',' + (Y + 204 + Math.sin(a) * r * 26).toFixed(1) + 'h2.4 '; } A.line(nu.inner, ch, '#4a2f5e', 2.8, .5); S('circle', { cx: X + 172, cy: Y + 194, r: 6, fill: '#4a2f5e', opacity: .8 }, nu.inner);
    return P;
  }
  /* ---------- 输液袋 ---------- */
  function plBag(g, x, y, w, h, c) {
    var A = window.Atlas, mx = A.mx, DK = A.DK, G = S('g', { class: 'flat' }, g), cx = x + w / 2; A.line(G, 'M' + cx + ',' + (y - 14) + ' v9', 'var(--mut)', 2.4);
    A.solid(G, 'M' + (x + 12) + ',' + (y - 6) + ' H' + (x + w - 12) + ' C' + (x + w - 4) + ',' + (y - 5) + ' ' + (x + w - 3) + ',' + (y + 4) + ' ' + (x + w) + ',' + (y + 14) + ' V' + (y + h - 20) + ' C' + (x + w) + ',' + (y + h - 8) + ' ' + (x + w - 12) + ',' + (y + h - 4) + ' ' + (cx + 14) + ',' + (y + h - 2) + ' H' + (cx - 14) + ' C' + (x + 12) + ',' + (y + h - 4) + ' ' + x + ',' + (y + h - 8) + ' ' + x + ',' + (y + h - 20) + ' V' + (y + 14) + ' C' + (x + 3) + ',' + (y + 4) + ' ' + (x + 4) + ',' + (y - 5) + ' ' + (x + 12) + ',' + (y - 6) + ' Z', mx(c, 34, 'var(--pan)'), { ao: 12, aoo: .4, rim: 3, sw: 1.6, edge: mx(c, 80, 'var(--ink)') });
    A.solid(G, 'M' + (x + 4) + ',' + (y + 20) + ' q' + (w / 4 - 2) + ',4 ' + (w / 2 - 4) + ',0 t' + (w / 2 - 4) + ',0 V' + (y + h - 22) + ' C' + (x + w - 4) + ',' + (y + h - 12) + ' ' + (x + w - 14) + ',' + (y + h - 8) + ' ' + (cx + 13) + ',' + (y + h - 6) + ' H' + (cx - 13) + ' C' + (x + 14) + ',' + (y + h - 8) + ' ' + (x + 4) + ',' + (y + h - 12) + ' ' + (x + 4) + ',' + (y + h - 22) + ' Z', mx(c, 62, 'var(--pan)'), { ao: 10, aoo: .35, rim: 2, sw: .8 }); S('circle', { cx: cx, cy: y + 1, r: 3.2, fill: 'var(--pan)', stroke: mx(c, 60, DK), 'stroke-width': 1 }, G);
    var s = ''; for (var i = 0; i < 6; i++) s += 'M' + (x + w - 7) + ',' + (y + 28 + i * 8.4) + 'h-' + (i % 2 ? 5 : 8) + ' '; A.line(G, s, 'var(--ink)', 1, .6); A.soft(G, 'M' + (x + 8) + ',' + (y + 12) + ' V' + (y + h - 26), '#fff', 4, .24, 1.6); [[-9, 8], [9, 11]].forEach(function (p) { S('rect', { x: cx + p[0] - 3.4, y: y + h - 4, width: 6.8, height: p[1], rx: 1.8, fill: mx(c, 60, 'var(--pan)'), stroke: mx(c, 60, DK), 'stroke-width': .9 }, G); }); return G;
  }
  /* ---------- 稻田里的疫水 ---------- */
  function plPaddy(g) {
    var A = window.Atlas, mx = A.mx, DK = A.DK, G = S('g', { class: 'flat' }, g), i, s = '', sd = 5; function R() { sd = (sd * 16807) % 2147483647; return sd / 2147483647; } R();
    for (i = 0; i < 9; i++) { var x = 488 + i * 31 + R() * 8, h = 34 + R() * 20, c = i % 2 ? '#6f9a4a' : '#8bb35c'; A.line(G, 'M' + x + ',352 C' + (x + 1) + ',330 ' + (x - 2) + ',312 ' + x + ',' + (300 - h * .5) + ' M' + x + ',318 C' + (x + 4) + ',300 ' + (x + 12) + ',' + (296 - h * .4) + ' ' + (x + 17) + ',' + (302 - h * .3) + ' M' + x + ',324 C' + (x - 4) + ',304 ' + (x - 9) + ',' + (298 - h * .5) + ' ' + (x - 15) + ',' + (304 - h * .4), c, 2.2, .9); }
    A.solid(G, 'M462,352 C500,346 540,356 580,350 C630,344 690,356 758,349 V374 H462 Z', '#6b4d34', { ao: 9, rim: 2, sw: 1 }); for (i = 0; i < 60; i++) s += 'M' + (468 + R() * 284).toFixed(1) + ',' + (357 + R() * 13).toFixed(1) + 'h' + (1 + R() * 2).toFixed(1); A.line(G, s, '#3c2818', 1.8, .6);
    var W = S('path', { d: 'M462,300 C500,293 540,306 580,300 C630,293 690,306 758,300 V350 C690,357 630,345 580,351 C540,357 500,347 462,353 Z', fill: '#4b93cf', 'fill-opacity': .42 }, G); A.line(G, 'M462,300 C500,293 540,306 580,300 C630,293 690,306 758,300', '#a9d4f5', 2.2, .9); A.line(G, 'M480,310 h36 M560,309 h50 M660,311 h40 M520,317 h22 M630,318 h28 M712,317 h30', '#cfe8fb', 1.2, .4); return G;
  }
  /* ---------- 镜下视野：革兰染色的脑膜炎奈瑟菌，细胞内外成对排列 ---------- */
  function plField(g, cx, cy, r) {
    var A = window.Atlas, G = S('g', { class: 'flat' }, g), id = 'fld'; S('circle', { cx: cx, cy: cy, r: r }, S('clipPath', { id: id }, G)); S('circle', { cx: cx, cy: cy, r: r + 3, fill: '#0c0e12' }, G); S('circle', { cx: cx, cy: cy, r: r, fill: '#f6eaee' }, G); var I = S('g', { 'clip-path': 'url(#' + id + ')' }, G);
    [[-22, -14, 0], [26, 24, 1.8]].forEach(function (c) { var x = cx + c[0], y = cy + c[1]; A.solid(I, Sh.smooth([0, 1, 2, 3, 4, 5, 6].map(function (i) { var t = i / 7 * 6.283 + c[2], q = 23 + (i % 2) * 3; return [x + Math.cos(t) * q, y + Math.sin(t) * q]; }), true), '#f3cfd9', { ao: 8, aoo: .2, rim: 1, sw: .9, edge: '#c98a9c' }); [[-8, -7], [4, -9], [9, 2]].forEach(function (n) { A.solid(I, A.ell(x + n[0], y + n[1], 7.4, 6.2), '#cf6f92', { ao: 4, aoo: .3, rim: 1, sw: .8 }); }); A.line(I, 'M' + (x - 3) + ',' + (y - 9) + ' h4 M' + (x + 7) + ',' + (y - 5) + ' l1,3', '#cf6f92', 3); });
    A.soft(I, 'M' + (cx - r) + ',' + (cy + r * .4) + ' A' + r + ',' + r + ' 0 0 0 ' + (cx + r) + ',' + (cy + r * .2), '#6b3a48', 14, .22, 6); return I;
  }
  /* ---------- 肝内病灶：阿米巴脓肿、细粒棘球蚴囊 ---------- */
  function plAbscess(g, cx, cy) {
    var A = window.Atlas, W = [[-52, -4], [-40, -28], [-14, -39], [16, -37], [42, -24], [52, 2], [42, 26], [14, 38], [-18, 37], [-42, 24]].map(function (p, i) { return [cx + p[0] * (i % 2 ? .97 : 1.03), cy + p[1] * (i % 2 ? 1.03 : .97)]; }), G = S('g', { class: 'flat' }, g); A.solid(G, Sh.smooth(W, true), '#d9b48c', { ao: 7, rim: 2, sw: 1.4 });
    var q = A.solid(G, Sh.smooth(W.map(function (p, i) { var k = i % 2 ? .8 : .87; return [cx + (p[0] - cx) * k, cy + (p[1] - cy) * k]; }), true), '#5b2f1c', { ao: 18, aoo: .7, rim: 0, sw: 1.4 }), s = '', i, sd = 3; for (i = 0; i < 40; i++) { sd = sd * 16807 % 2147483647; var a = sd / 2147483647 * 6.283; sd = sd * 16807 % 2147483647; var r = Math.sqrt(sd / 2147483647) * .82; s += 'M' + (cx + Math.cos(a) * r * 44).toFixed(1) + ',' + (cy + Math.sin(a) * r * 32).toFixed(1) + 'h2.6 '; } A.line(q.inner, s, '#8b5533', 3.4, .5); A.line(q.inner, 'M' + (cx - 44) + ',' + (cy - 12) + ' l16,7 M' + (cx - 38) + ',' + (cy + 18) + ' l13,-8 M' + (cx + 40) + ',' + (cy - 14) + ' l-14,6 M' + (cx + 38) + ',' + (cy + 16) + ' l-12,-7', '#b98a62', 2.4, .75); A.soft(q.inner, 'M' + (cx - 30) + ',' + (cy - 18) + ' q18,-12 40,-8', '#d8a27c', 4, .35, 2); return G;
  }
  function plHydatid(g, cx, cy, r, kids) {
    var A = window.Atlas, G = S('g', { class: 'flat' }, g), k; A.shade(G, A.ell(cx + 2, cy + 3, r + 5, r + 5), .4, 4); A.solid(G, A.ell(cx, cy, r + 5, r + 5), '#c9b39a', { ao: 6, rim: 2, sw: 1.4 }); A.solid(G, A.ell(cx, cy, r, r), '#f3f2ec', { ao: 5, rim: 1, sw: 1.2 }); for (k = 1; k < 4; k++) S('circle', { cx: cx, cy: cy, r: r - k * 1.8, fill: 'none', stroke: '#9fb0b8', 'stroke-width': .8, opacity: .8 }, G);
    var L = A.solid(G, A.ell(cx, cy, r - 7, r - 7), '#bcd6e2', { ao: 16, aoo: .35, rim: 2.4, sw: 1 }); kids.forEach(function (p) { A.shade(L.inner, A.ell(p[0] + 1.5, p[1] + 2, p[2], p[2]), .28, 2); var q = A.solid(L.inner, A.ell(p[0], p[1], p[2], p[2]), '#eef6fa', { ao: 5, aoo: .3, rim: 1.6, sw: 1.2, edge: '#6c8a97' }), i; for (i = 0; i < 3; i++) { var a = i * 2.1 + p[0], x = p[0] + Math.cos(a) * p[2] * .45, y = p[1] + Math.sin(a) * p[2] * .45; S('ellipse', { cx: x.toFixed(1), cy: y.toFixed(1), rx: 2.6, ry: 2, fill: '#7f98a4' }, q.inner); S('circle', { cx: x.toFixed(1), cy: y.toFixed(1), r: .8, fill: '#2f4650' }, q.inner); } });
    var s = '', sd = 7; for (k = 0; k < 46; k++) { sd = sd * 16807 % 2147483647; s += 'M' + (cx - r * .62 + sd / 2147483647 * r * 1.24).toFixed(1) + ','; sd = sd * 16807 % 2147483647; s += (cy + r * (.58 + sd / 2147483647 * .22)).toFixed(1) + 'h1.4 '; } A.line(L.inner, s, '#6c8a97', 1.8, .7); A.soft(G, 'M' + (cx - r * .62) + ',' + (cy - r * .42) + ' Q' + (cx - r * .3) + ',' + (cy - r * .78) + ' ' + (cx + r * .16) + ',' + (cy - r * .76), '#fff', 5, .7, 1.8); return G;
  }

  /* ---------- 解剖肝（和内科图解同一套画法） ---------- */
  var PLV = (function () { var Sh = window.Shell, S = Sh.S, M = {}, uid = 800; M.rnd = function (seed) { var s = seed || 7; return function () { s = (s * 16807) % 2147483647; return (s - 1) / 2147483646; }; };
  M.liver = function (g, cx, cy, s, o) {
    o = o || {}; var AT = window.Atlas, mx = AT.mx, DK = AT.DK, W = S('g', { transform: 'translate(' + cx + ',' + cy + ') scale(' + s + ')' }, g), B = S('g', { class: 'flat' }, W), r = M.rnd(o.seed || 11), i;
    var fat = o.fill && /--sym/.test(o.fill), LV = fat ? mx('var(--fat)', +(o.fill.match(/(\d+)%/) || [0, 26])[1] * 1.7, 'var(--liver)') : (o.fill || 'var(--liver)');
    var D = 'M-98,-8C-102,-44 -72,-60 -36,-58C8,-56 62,-52 98,-34C106,-28 98,-17 82,-11C58,-3 42,6 24,20C4,38 -20,56 -48,58C-78,58 -94,30 -98,-8Z';
    if (o.gb !== false) AT.solid(B, 'M-13,22C-21,36 -27,56 -18,66C-10,72 2,62 2,46C2,36 0,28 -3,22Z', 'var(--bile)', { ao: 8, rim: 2, sw: 1 });
    var nd = mx('var(--fat)', 24, mx(LV, 84, DK)), EB = S('g', { opacity: o.nod ? 1 : 0 }, B), NG;
    var q0 = AT.solid(B, D, LV, { ao: 26, aoo: .55, rim: 3.4, sw: 1.4 }), len = q0.body.getTotalLength ? q0.body.getTotalLength() : 0, e = '';
    for (i = 0; len && i < len - 6; i += 9 + r() * 4) { var p = q0.body.getPointAtLength(i), rr = 4.4 + r() * 2.2; e += 'M' + (p.x - rr).toFixed(1) + ',' + p.y.toFixed(1) + ' a' + rr.toFixed(1) + ',' + rr.toFixed(1) + ' 0 1 0 ' + (rr * 2).toFixed(1) + ',0 a' + rr.toFixed(1) + ',' + rr.toFixed(1) + ' 0 1 0 ' + (-rr * 2).toFixed(1) + ',0 Z'; }
    S('path', { d: e, fill: mx(LV, 82, DK), stroke: mx(LV, 44, DK), 'stroke-width': 1.2, 'stroke-linejoin': 'round' }, EB);
    var id = 'lv' + (++uid), cl = S('clipPath', { id: id }, W); S('path', { d: D }, cl);
    NG = S('g', { opacity: o.nod ? 1 : 0 }, q0.inner);   // 再生结节：错开排布的小丘，间隔是纤维带
    var grid = ''; for (var yy = -60, k = 0; yy < 62; yy += 11.5, k++) for (var xx = -100 + (k % 2) * 7; xx < 106; xx += 13.4) { var x = xx + (r() - .5) * 4.5, y = yy + (r() - .5) * 4, z = 4.700 + r() * 2.700; grid += 'M' + (x - z).toFixed(1) + ',' + y.toFixed(1) + ' a' + z.toFixed(1) + ',' + (z * .92).toFixed(1) + ' 0 1 0 ' + (z * 2).toFixed(1) + ',0 a' + z.toFixed(1) + ',' + (z * .92).toFixed(1) + ' 0 1 0 ' + (-z * 2).toFixed(1) + ',0 Z'; }
    S('path', { d: D, fill: mx(LV, 62, mx('var(--bone)', 40, DK)), 'fill-opacity': .55 }, NG); S('path', { d: grid, fill: nd, stroke: mx(LV, 38, DK), 'stroke-width': 1, 'stroke-opacity': .8, style: 'filter:' + Sh.fx('vol', 3) }, NG);
    S('path', { d: D, fill: 'none', stroke: mx(LV, 26, DK), 'stroke-width': 24, class: 'at-ao', filter: AT.blur(7), transform: 'translate(-4,-5)' }, NG);
    AT.soft(q0.inner, 'M21,-58C26,-34 26,-6 23,22', mx(LV, 34, DK), 4.4, .6, 1.4); AT.line(q0.inner, 'M22,-58C27,-34 27,-6 24,22', mx(LV, 42, '#fff3ea'), 1.3, .55);   // 镰状韧带
    AT.soft(q0.inner, 'M-84,-26 C-70,-44 -40,-48 -8,-46', '#fff3ea', 5, .22, 2.6);
    var over = S('g', null, W), PT = { R: [-50, -4], L: [58, -30], hilum: [-6, 30], dome: [-40, -56], gb: [-12, 50], low: [-48, 50] };
    return { g: W, over: over, body: q0.body, set: function (k) { NG.setAttribute('opacity', k); EB.setAttribute('opacity', k); }, at: function (n) { var a = PT[n] || n; return [cx + a[0] * s, cy + a[1] * s]; }, clip: 'url(#' + id + ')' };
  };
    return M; })();
  /* ---------- 伸出的舌面。white：白苔里透出红乳头（草莓舌）；否则苔脱、通红（杨梅舌） ---------- */
  function plTongue(g, cx, y, white) {
    var A = window.Atlas, mx = A.mx, DK = A.DK, G = S('g', { transform: 'translate(' + cx + ',' + y + ')', class: 'flat' }, g), RED = white ? '#d4707a' : '#cf3346', sd = 7, i, j, a = '', D = 'M-31,2 C-34,24 -29,54 0,66 C29,54 34,24 31,2 C21,-6 -21,-6 -31,2 Z';
    function R() { sd = (sd * 16807) % 2147483647; return sd / 2147483647; } A.soft(G, D, DK, 5, .3, 3); var T0 = A.solid(G, D, RED, { ao: 11, aoo: .5, rim: 1.6, sw: 1.1 }), I = T0.inner;
    if (white) { S('path', { d: 'M-22,-4 C-25,20 -21,44 0,53 C21,44 25,20 22,-4 Z', fill: '#efe7db', 'fill-opacity': .92, filter: A.blur(2.4) }, I); for (i = 0; i < 90; i++) { var x = (R() - .5) * 48, yy = R() * 52; a += 'M' + x.toFixed(1) + ',' + yy.toFixed(1) + 'l.5,1.8 '; } A.line(I, a, '#c9b9a6', .8, .7); }
    A.soft(I, 'M0,2 C-1.5,20 -1,40 0,54', DK, 2.4, .34, 1); A.line(I, 'M1.4,4 C0,22 .5,40 1.2,52', '#fff', .7, .3);
    for (j = 0; j < 7; j++) for (i = 0; i < 7; i++) { var px = -24 + i * 8 + (j % 2) * 4 + (R() - .5) * 3, py = 5 + j * 8 + (R() - .5) * 3; if (Math.abs(px) < 2.6 || Math.pow(px / 27, 2) + Math.pow((py - 22) / 38, 2) > 1) continue; S('circle', { cx: px.toFixed(1), cy: py.toFixed(1), r: 2.3, fill: A.grad(white ? '#c4263c' : '#a5122a', { hi: 52, lo: 40 }), stroke: mx('#8c1023', 80, DK), 'stroke-width': .5 }, I); S('circle', { cx: (px - .7).toFixed(1), cy: (py - .8).toFixed(1), r: .7, fill: '#fff', 'fill-opacity': .7 }, I); }
    return G;
  }
  /* ---------- 张口看咽部：唇、上牙、软腭、悬雍垂、扁桃体、咽后壁、舌。半宽 128、半高 96。返回 { inner } ---------- */
  function plThroat(g, cx, cy, k, pal) {
    var A = window.Atlas, mx = A.mx, DK = A.DK, G = S('g', { transform: 'translate(' + cx + ',' + cy + ') scale(' + (k || 1) + ')', class: 'flat' }, g), id = 'th' + (plThroat.n = (plThroat.n || 0) + 1), i, O = 'M-108,0 C-92,-46 -50,-71 0,-71 C50,-71 92,-46 108,0 C92,50 48,75 0,75 C-48,75 -92,50 -108,0 Z';
    A.solid(G, 'M-128,0 C-112,-62 -58,-97 -22,-92 C-10,-90 -5,-85 0,-85 C5,-85 10,-90 22,-92 C58,-97 112,-62 128,0 C108,64 54,98 0,98 C-54,98 -108,64 -128,0 Z', '#b8605f', { ao: 20, aoo: .5, rim: 3, sw: 1.4 });
    for (i = 0; i < 15; i++) { var x = -98 + i * 14; A.line(G, 'M' + x + ',' + (70 * Math.sqrt(Math.max(0, 1 - Math.pow(x / 112, 2))) + 8).toFixed(1) + ' l' + (x * .03).toFixed(1) + ',12', '#8a3d40', 1, .45); }
    S('path', { d: O }, S('clipPath', { id: id }, G)); S('path', { d: O, fill: '#2b080d' }, G); var I = S('g', { 'clip-path': 'url(#' + id + ')' }, G);
    S('ellipse', { cx: 0, cy: 12, rx: 58, ry: 58, fill: A.grad('#a8484d', { cx: .5, cy: .4, hi: 22, lo: 74 }) }, I); A.line(I, 'M-22,-4 C-16,10 -24,20 -18,36 M10,-8 C18,8 8,18 16,38 M-4,20 C-8,28 2,34 -2,46', '#7a1c28', 1, .55);
    [-1, 1].forEach(function (s) { var Q = S('g', { transform: 'scale(' + s + ',1)' }, I); A.solid(Q, 'M34,80 C40,44 40,8 14,-20 C40,-20 58,8 58,80 Z', '#b9565a', { ao: 8, rim: 1, sw: .8 }); var t = A.solid(Q, 'M52,-4 C66,-10 78,2 79,20 C80,40 70,52 60,50 C48,46 44,12 52,-4 Z', '#c4646a', { ao: 10, aoo: .5, rim: 1.8, sw: 1 }); A.line(t.inner, 'M58,6 l2,3 M66,14 l-2,4 M58,22 l3,3 M68,30 l-3,3 M60,38 l2,3', '#6e1a26', 2, .7); });
    if (pal) pal(S('g', { transform: 'scale(' + (1 / k).toFixed(4) + ') translate(' + -cx + ',' + -cy + ')' }, I)); else { var P = A.solid(I, 'M-120,-90 H120 V0 C100,-2 86,4 78,40 C76,8 62,-20 36,-28 C22,-32 13,-29 9,-20 C8,-4 6,14 0,16 C-6,14 -8,-4 -9,-20 C-13,-29 -22,-32 -36,-28 C-62,-20 -76,8 -78,40 C-86,4 -100,-2 -120,0 Z', '#d07c78', { ao: 13, aoo: .5, rim: 2.4, sw: 1.1 }); A.line(P.inner, 'M-60,-40 C-46,-52 -30,-46 -20,-56 M58,-40 C46,-50 34,-46 22,-58 M-78,-22 C-70,-30 -64,-30 -58,-38 M76,-22 C70,-30 62,-30 56,-40', '#b03a48', 1, .5); A.line(P.inner, 'M0,-70 V-26', DK, 1.4, .25); }
    var TG = A.solid(I, 'M-100,84 C-96,50 -56,40 0,42 C56,40 96,50 100,84 Z', '#cc6f73', { ao: 14, aoo: .5, rim: 2.6, sw: 1.1 }); A.soft(TG.inner, 'M0,42 V80', DK, 3, .35, 1.4); var d = ''; for (i = 0; i < 60; i++) d += 'M' + (-84 + (i * 37) % 168) + ',' + (50 + (i * 13) % 26) + 'h1.6 '; A.line(TG.inner, d, '#f3b7b2', 1.6, .6);
    for (i = -4; i < 4; i++) { var w = [23, 21, 18, 16][Math.min(3, i < 0 ? -i - 1 : i)], X = i < 0 ? -[23, 44, 62, 78][-i - 1] : [0, 23, 44, 62][i], yy = -72 + Math.pow((X + w / 2) / 104, 2) * 44; A.solid(I, 'M' + (X + .6) + ',' + yy.toFixed(1) + ' h' + (w - 1.2) + ' v14 q-1,6 -' + (w / 2 - .6) + ',6 q-' + (w / 2 - 1.6) + ',0 -' + (w / 2 - .6) + ',-6 Z', '#efe8d8', { ao: 5, aoo: .35, rim: 1, sw: .7, edge: '#a8987f' }); }
    S('path', { d: O, fill: 'none', stroke: DK, 'stroke-width': 16, 'stroke-opacity': .45, filter: A.blur(6) }, I); S('path', { d: O, fill: 'none', stroke: '#7a3236', 'stroke-width': 1.6 }, G); G.inner = I; return G;
  }
  var G1 = '甲类与动物源性', G2 = '呼吸道细菌', G3 = '腹泻、食物中毒与结核', G4 = '真菌与梅毒', G5 = '寄生虫', G6 = '医院感染与预防';

  var D = [
    { id: 'plague', name: '鼠疫', short: '鼠疫', group: G1, p: '第 10 版 p217–222',
      rows: [
        ['病原', '鼠疫耶尔森菌，革兰阴性，两端钝圆、两极浓染的短杆菌'],
        ['传播', '传染源为鼠类、旱獭等啮齿动物；鼠蚤叮咬 → 腺鼠疫；飞沫 → 肺鼠疫；潜伏期 1～6 天，多为 2～3 天'],
        ['表现', '骤起高热、寒战，剧烈头痛。腺鼠疫最常见：单侧腹股沟等处淋巴结迅速肿大、坚硬、剧痛、粘连固定；肺鼠疫最重：剧烈胸痛、咳大量粉红色泡沫或鲜红血痰，体征少与症状重不相称；败血症型：皮肤广泛出血坏死，称“黑死病”'],
        ['诊断', '疫区史 + 临床；检出鼠疫耶尔森菌是最重要依据'],
        ['治疗', '早期、联合、足量抗菌：链霉素为首选；就地治疗、不宜转送'],
        ['管理', '甲类，2 小时内上报；腺鼠疫隔离到淋巴结肿大消散后再观察 7 天，肺鼠疫到痰培养 6 次阴性；接触者观察 9 天']
      ],
      key: '甲类：鼠疫、霍乱。腺鼠疫最常见，肺鼠疫最重；首选链霉素',
      mix: '急性淋巴结炎有原发感染灶、全身症状轻；肺鼠疫要和大叶性肺炎、肺炭疽鉴别。',
      fig: function (F, q) {
        H.chain(F, q, 42, [['🐀', '鼠、旱獭'], ['v:flea', '鼠蚤'], ['🧍', '腺鼠疫']], { size: 28 });
        H.man(F, q, [['groinR', 'node', { label: '淋巴结肿痛', lx: -60, ly: 212, color: C.red }, 1500], ['chestR', 'organ', { rx: 13, ry: 22, color: C.red }, 2200], ['chestL', 'organ', { rx: 13, ry: 22, color: C.red, label: '肺鼠疫：血痰', lx: 72, ly: 104, size: 13 }, 2200], ['thighL', 'ecchy', { n: 6, r: 14, label: '皮肤出血坏死', lx: 60, ly: 252, color: C.pink, size: 13 }, 2900]], { y: 124, s: .84 });
        H.foot(F, '腺型最常见，肺型最重，败血症型最快', C.red);
      } },
    { id: 'anthrax', name: '炭疽', short: '炭疽', group: G1, p: '第 10 版 p214–217',
      rows: [
        ['病原', '炭疽芽孢杆菌，革兰阳性大杆菌，竹节状排列，有荚膜、可形成芽孢'],
        ['传播', '传染源为牛、马、羊等草食动物；接触病畜和皮毛（皮肤型）、吸入芽孢（肺型）、食入病畜肉（肠型）'],
        ['表现', '皮肤炭疽占 90% 以上：裸露部位丘疹 → 水疱 → 中心出血性坏死 → 黑色焦痂，周围非凹陷性水肿明显，不痛；肺炭疽：出血性肺炎、纵隔增宽；肠炭疽极罕见：剧烈腹痛、腹泻、呕血黑便'],
        ['诊断', '接触史 + 典型皮损；涂片和培养确诊'],
        ['治疗', '首选青霉素 G；皮肤病灶切忌挤压和切开引流；重症可用激素'],
        ['管理', '乙类；肺炭疽按甲类管理；接触者观察 8 天']
      ],
      key: '牧民、皮毛工 + 裸露皮肤无痛性黑色焦痂 + 明显水肿 → 皮肤炭疽，不能切开',
      mix: '恙虫病焦痂小、在隐蔽部位、无明显水肿，伴全身出疹；痈有明显疼痛。',
      fig: function (F, q) {
        H.cap(F, '皮肤炭疽的演变');
        var n = [['丘疹', 1], ['水疱', 2], ['坏死', 3], ['黑色焦痂', 4]];
        n.forEach(function (r, i) {
          var g = S('g', null, F), x = 52 + i * 90, y = 110;
          S('circle', { cx: x, cy: y, r: 36, fill: '#e9b9a4', 'fill-opacity': .35 + i * .12 }, g);
          if (i === 0) S('circle', { cx: x, cy: y, r: 9, fill: '#d9506a' }, g);
          if (i === 1) S('circle', { cx: x, cy: y, r: 16, fill: '#f6ebc8', stroke: '#d9a24e', 'stroke-width': 2 }, g);
          if (i >= 2) { for (var k = 0; k < 9; k++) S('circle', { cx: x + Math.cos(k * .7) * 23, cy: y + Math.sin(k * .7) * 23, r: 4, fill: '#f6ebc8', stroke: '#d9a24e' }, g); S('ellipse', { cx: x, cy: y, rx: 15, ry: 12, fill: i === 2 ? '#7a2436' : '#17110f' }, g); }
          K.text(g, x, 172, r[0], { size: 13.5, bold: true, anchor: 'middle' }); if (i) K.arrow(g, x - 56, 110, x - 38, 110, { w: 2, color: C.mut, hl: 7, hw: 4 }); q.show(g, 400 + i * 500);
        });
        H.card(F, q, 196, '皮肤炭疽（>90%）', ['面、颈、肩、手、脚等裸露部位', '不痛、非凹陷性水肿；切忌挤压、切开'], C.red, 2500);
        H.card(F, q, 292, '肺炭疽', '出血性肺炎 + 纵隔增宽；按甲类管理', C.purple, 3100);
        H.card(F, q, 364, '肠炭疽', '极罕见：高热、剧烈腹痛、腹泻、呕血和黑便', C.amber, 3600);
      } },
    { id: 'bruc', name: '布鲁菌病', short: '布病', group: G1, p: '第 10 版 p211–214',
      rows: [
        ['病原', '布鲁菌，革兰阴性短小杆菌，细胞内寄生；我国以羊种为主，羊种和猪种感染多较重'],
        ['传播', '病畜（羊、牛、猪）；接触流产物、皮毛，食用生乳，吸入气溶胶；牧民、兽医、屠宰工'],
        ['表现', '起病多缓；发热（5%～20% 为典型波状热）、多汗、乏力、多发性游走性大关节痛、睾丸肿痛，肝脾淋巴结肿大；腰椎受累'],
        ['诊断', '接触史 + 临床 + 试管凝集试验或 ELISA 或培养任何一项阳性'],
        ['治疗', '早期、联合、规律、适量、全程：多西环素 + 利福平，疗程 6 周；或多西环素 + 链霉素'],
        ['预防', '乙类；检疫病畜，防护，乳品消毒；高危人群接种']
      ],
      key: '牧区羊接触史 + 波状热、多汗、关节痛、睾丸肿痛 → 布鲁菌病',
      mix: '伤寒：相对缓脉、玫瑰疹；结核：盗汗、肺部病灶；风湿热：无接触史。慢性期：病程超过 6 个月。',
      fig: function (F, q) {
        H.cap(F, '波状热与多系统受累');
        var ch = K.chart(F, { x: 40, y: 56, w: 316, h: 84, x0: 0, x1: 10, y0: 36.5, y1: 40.5, reveal: false, noY: true, xticks: [[0, '0'], [2.5, '发热 2–3 周'], [5, '间歇'], [7.5, '再发热']], series: [{ pts: [[0, 37], [.8, 38.8], [1.8, 39.6], [2.8, 39], [3.6, 37.4], [4.6, 36.9], [5.4, 37.2], [6.4, 39], [7.3, 39.4], [8.3, 38.6], [9.2, 37.2], [10, 37]], color: C.red, width: 2.8 }] }); q.show(ch.g, 400);
        H.man(F, q, [['head', 'flush', { rx: 24, ry: 20, op: .3, label: '多汗、乏力', lx: 78, ly: 24, color: C.amber }, 1200], ['back', 'pain', { label: '腰椎痛', lx: 88, ly: 170, color: C.red }, 1700], [[-24, 270], 'pain', { label: '大关节痛', lx: -62, ly: 270, color: C.red }, 2200], [[0, 224], 'ring', { r: 13, color: C.purple, label: '睾丸肿痛', lx: -66, ly: 206 }, 2700], ['luq', 'organ', { rx: 10, ry: 13, color: C.pink }, 3000]], { y: 184, s: .78 });
      } },
    { id: 'scarlet', name: '猩红热', short: '猩红热', group: G2, p: '第 10 版 p163–166',
      rows: [
        ['病原', 'A 组乙型溶血性链球菌；致热外毒素（红疹毒素）引起发热和皮疹'],
        ['传播', '患者和带菌者；飞沫；儿童，冬春季；潜伏期 1～7 天，多为 2～3 天'],
        ['表现', '发热、咽峡炎；24 小时内出疹，耳后、颈、上胸部开始，弥漫充血基础上针尖大小丘疹，压之褪色；口周苍白圈、草莓舌 → 杨梅舌、皮肤皱褶处线状疹（巴氏线）；疹退后大片脱皮'],
        ['并发症', '化脓性；中毒性；病后 2～3 周变态反应：风湿热、急性肾小球肾炎'],
        ['治疗', '首选青霉素，疗程 5～7 天；过敏者用红霉素'],
        ['预防', '乙类；隔离到咽拭子培养 3 次阴性，自治疗日起不少于 7 天']
      ],
      key: '发热 + 咽峡炎 + 疹间皮肤充血的弥漫针尖样皮疹 + 草莓舌 → 猩红热，青霉素',
      mix: '麻疹疹间皮肤正常、有麻疹黏膜斑；药疹有用药史，分布不均匀，无杨梅舌。',
      fig: function (F, q) {
        H.cap(F, '弥漫充血 + 针尖样丘疹');
        H.man(F, q, [['neck', 'flush', { rx: 14, ry: 10, op: .5 }, 500], ['chest', 'flush', { rx: 40, ry: 34, op: .34, label: '疹间充血', lx: 90, ly: 100, color: C.red }, 700], ['abd', 'flush', { rx: 34, ry: 34, op: .3 }, 900], ['chest', 'macule', { r: 34, n: 46 }, 1200], ['abd', 'macule', { r: 30, n: 36 }, 1200], ['mouth', 'ring', { r: 12, color: '#f7efe6', lc: 'var(--ink)', label: '口周苍白圈', lx: 66, ly: 34, size: 13 }, 1700], ['axR', 'ring', { r: 9, color: C.acc, label: '皱褶处线状疹', lx: -60, ly: 78, size: 13 }, 2200]], { y: 46, s: .84 });
        var g = S('g', null, F); [[100, '草莓舌', '#f3e9e4'], [272, '杨梅舌', '#d8485c']].forEach(function (r) { plTongue(g, r[0], 356, r[1] === '草莓舌'); K.text(g, r[0], 440, r[1], { size: 13.5, bold: true, anchor: 'middle' }); }); K.arrow(g, 146, 386, 224, 386, { w: 2.2, color: C.mut, label: '白苔脱落' }); q.show(g, 2700);
      } },
    { id: 'diph', name: '白喉', short: '白喉', group: G2, p: '第 10 版 p172–175',
      rows: [
        ['病原', '白喉棒状杆菌，革兰阳性；外毒素是主要致病物质'],
        ['传播', '患者和带菌者；飞沫为主；冬春季多发；1～5 岁发病率最高；锡克试验查免疫力'],
        ['表现', '咽白喉最常见（约 80%）：灰白色片状假膜，边缘清楚，不易剥离，强行剥离则出血；极重型颈部水肿呈“牛颈”；喉白喉：声嘶、犬吠样咳、吸气性呼吸困难'],
        ['并发症', '中毒性心肌炎（第 2～3 周，最常见，主要死因）；周围神经麻痹（第 3～4 周，软腭麻痹多见）'],
        ['治疗', '早期足量白喉抗毒素是关键（先皮试，静脉注射或肌注）；同时用青霉素；严格卧床 2～6 周'],
        ['预防', '乙类；接触者检疫 7 天；接种百白破疫苗']
      ],
      key: '咽部灰白色假膜不易剥离 → 白喉：抗毒素 + 青霉素',
      mix: '急性扁桃体炎：渗出物限于扁桃体，松软易剥离；鹅口疮白膜易擦去。',
      fig: function (F, q) {
        H.cap(F, '咽部假膜');
        var g = S('g', null, F); var TH = plThroat(g, 186, 160, 1); q.show(g, 300);
        var m = S('g', { class: 'flat' }, TH.inner), PM = window.Atlas; [-1, 1].forEach(function (s) { var Z = S('g', { transform: 'scale(' + s + ',1)' }, m), M1 = PM.solid(Z, 'M50,-10 C58,-20 78,-10 82,8 C88,30 80,54 66,58 C52,60 50,46 44,34 C40,22 42,2 50,-10 Z', '#c3c8bf', { ao: 8, aoo: .4, rim: 2, sw: 1.2, edge: '#7f867e' }); PM.line(M1.inner, 'M52,2 C60,8 66,2 74,10 M48,18 C58,24 66,18 78,28 M52,36 C60,40 68,36 76,44 M60,-8 C62,8 58,26 64,54', '#8d948b', 1.1, .7); PM.line(M1.inner, 'M56,12 h1 M68,22 h1 M58,32 h1 M70,38 h1', '#6d726b', 2, .6); }); PM.solid(m, 'M-44,-6 C-34,-26 -18,-32 -9,-24 C-6,-14 -7,-2 -10,2 C-20,-8 -32,-4 -40,8 Z', '#c3c8bf', { ao: 5, aoo: .35, rim: 1.4, sw: 1, edge: '#7f867e' }); PM.line(m, 'M-49,42 l-3,5 M49,40 l4,5 M-43,10 l-3,4', '#b3162a', 2.4, .9); q.show(m, 1100);
        H.card(F, q, 274, '假膜特点', ['灰白、片状、边缘清楚', '不易剥离，强剥则基底出血'], C.red, 1700);
        H.card(F, q, 370, '外毒素走远处', '心肌炎（第 2–3 周，主要死因）、软腭等神经麻痹（第 3–4 周）', C.purple, 2400);
      } },
    { id: 'pert', name: '百日咳', short: '百日咳', group: G2, p: '第 10 版 p175–177',
      rows: [
        ['病原', '百日咳鲍特菌，革兰阴性短杆菌'],
        ['传播', '患者为主，卡他期传染性最强；飞沫；5 岁以下多见；潜伏期 2～21 天，平均 7～10 天'],
        ['表现', '卡他期 7～10 天似感冒；痉咳期 2～6 周：阵发性、痉挛性咳嗽，终末鸡鸣样吸气吼声，夜间重；婴儿可无痉咳而窒息发作；恢复期 2～3 周'],
        ['诊断', '白细胞和淋巴细胞明显增多；鼻咽拭子培养是金标准；PCR'],
        ['治疗', '大环内酯类（红霉素、阿奇霉素），3 周内用；婴儿专人守护防窒息'],
        ['预防', '乙类；隔离至病后 40 天；接触者观察至少 3 周；百白破疫苗']
      ],
      key: '阵发性痉咳 + 鸡鸣样吼声 + 淋巴细胞显著增多 → 百日咳',
      mix: '细菌感染而淋巴细胞增多的典型例子；喉白喉是犬吠样咳嗽、吸气性困难。',
      fig: function (F, q) {
        H.cap(F, '三期与痉咳');
        H.man(F, q, [['face', 'flush', { rx: 22, ry: 18, op: .5, label: '面红、发绀', lx: 72, ly: 24, color: C.red }, 500], ['mouth', 'pain', { label: '痉咳 10 余声', lx: -60, ly: 46, color: C.red }, 900]], { y: 46, s: .56 });
        var g = S('g', null, F), d = 'M20,300'; for (var i = 0; i < 12; i++) d += ' l7,-' + (30 + i * 2) + ' l7,' + (30 + i * 2); d += ' q30,-90 66,-60 q24,20 30,60'; S('path', { d: d, fill: 'none', stroke: C.red, 'stroke-width': 2.6, 'stroke-linejoin': 'round' }, g); K.text(g, 96, 326, '连续短促咳嗽', { size: 13, anchor: 'middle' }); K.text(g, 250, 326, '鸡鸣样吸气吼声', { size: 13, bold: true, anchor: 'middle', color: C.acc }); q.show(g, 1500);
        var b = S('g', null, F); [['卡他期 7–10 天', 80, C.blue], ['痉咳期 2–6 周', 160, C.red], ['恢复期 2–3 周', 92, C.green]].reduce(function (x, r) { S('rect', { x: x, y: 360, width: r[1], height: 40, rx: 8, fill: K.mix(r[2], 28), stroke: r[2] }, b); Sh.block(b, x + r[1] / 2, r[1] < 100 ? 377 : 385, r[0], { size: 12.5, lh: 15, width: r[1] - 8, attrs: { 'text-anchor': 'middle', 'font-weight': 700 } }); return x + r[1] + 4; }, 16); K.text(b, 56, 424, '传染性最强', { size: 13, bold: true, anchor: 'middle', color: C.acc }); q.show(b, 2300);
        H.foot(F, '淋巴细胞显著增多；培养是金标准', C.purple);
      } },
    { id: 'diar', name: '细菌感染性腹泻', short: '感染性腹泻', group: G3, p: '第 10 版 p190–196',
      rows: [
        ['定义', '除霍乱、菌痢、伤寒、副伤寒以外，由细菌引起的以腹泻为主的肠道传染病；超过 14 天为迁延性腹泻'],
        ['传播', '粪-口途径（食物、水、手、苍蝇）；夏秋季多；老幼体弱、用抗菌药者和旅游者易感'],
        ['机制', '分泌性：肠毒素使肠黏膜大量分泌，如肠产毒型大肠埃希菌；侵袭性：细菌侵入小肠末端和结肠黏膜，如沙门菌、弯曲菌、耶尔森菌'],
        ['表现', 'O157：剧烈腹痛、血性便，低热或不发热，1 周后可并发溶血性尿毒综合征；艰难梭菌：用广谱抗菌药后水样泻、假膜性肠炎'],
        ['诊断', '粪便病原菌培养和特异性检查'],
        ['治疗', '补液为主；不常规用抗菌药；O157 禁用抗生素；艰难梭菌先停原抗菌药，重者用甲硝唑或万古霉素；慎用止泻的阿片类']
      ],
      key: '水样便、无腹痛 → 分泌性；脓血便、有腹痛 → 侵袭性；治疗先补液，不急着上抗菌药',
      mix: '菌痢：里急后重明显，粪便大量脓细胞，培养出志贺菌；霍乱：分泌性腹泻的代表，米泔水样便。',
      fig: function (F, q) {
        H.cap(F, '先分两类：分泌性与侵袭性');
        [[16, '分泌性', C.blue, 0], [192, '侵袭性', C.red, 1]].forEach(function (r) {
          var g = S('g', null, F), x = r[0], i;
          S('rect', { x: x, y: 48, width: 164, height: 134, rx: 12, fill: 'var(--pan)', stroke: K.mix(r[2], 55), 'stroke-width': 1.4 }, g); K.text(g, x + 82, 70, r[1], { size: 15, bold: true, anchor: 'middle', color: r[2] });
          plEpi(g, x + 11, 126, 6, 22, 30, 2);
          plLayer(g, 'lp', x + 11, 158, 142, 15);
          if (!r[3]) { for (i = 0; i < 4; i++) K.bug(g, x + 28 + i * 36, 118, 'rod', { color: 'var(--cn)', s: .8 }); for (i = 0; i < 3; i++) K.arrow(g, x + 46 + i * 36, 140, x + 46 + i * 36, 84, { color: C.blue, w: 2.6 }); }
          else { plUlcer(g, 'M' + (x + 44) + ',124 q38,46 78,0 Z'); for (i = 0; i < 4; i++) K.bug(g, x + 28 + i * 36, i % 2 ? 164 : 142, 'rod', { color: 'var(--cn)', s: .8 }); for (i = 0; i < 9; i++) S('circle', { cx: x + 48 + (i * 29) % 72, cy: 88 + (i * 13) % 32, r: 2.6 + i % 2, fill: '#d9384c' }, g); }
          q.show(g, 400 + r[3] * 700);
        });
        H.tab(F, q, 194, [74, 137, 137], ['', '分泌性', '侵袭性'], [['部位', '小肠', '小肠末端、结肠'], ['粪便', '水样便', '黏液脓血便'], ['腹痛', '一般没有', '多有'], ['代表', '产毒性大肠埃希菌', '沙门菌、弯曲菌']], 1900, { rh: 32 });
        H.card(F, q, 368, '两种特殊情况', ['O157：禁用抗生素，防溶血性尿毒综合征', '艰难梭菌：先停用原来的抗菌药'], C.amber, 2700);
      } },
    { id: 'food', name: '细菌性食物中毒', short: '食物中毒', group: G3, p: '第 10 版 p196–203',
      rows: [
        ['分型', '胃肠型：沙门菌、副溶血弧菌、金黄色葡萄球菌、变形杆菌、蜡样芽孢杆菌；神经型：肉毒杆菌外毒素'],
        ['传播', '进食污染食物，共餐者集体发病，潜伏期短；夏秋季；一般不传人'],
        ['表现', '胃肠型：先吐后泻、上中腹绞痛、水样便，多在 1～3 天恢复；神经型：胃肠症状轻或无，眼肌瘫痪（视物模糊、复视、眼睑下垂、瞳孔散大）→ 吞咽、呼吸困难，神志清、感觉正常、不发热'],
        ['诊断', '可疑食物和吐泻物检出同一细菌或毒素；肉毒：动物实验检毒素'],
        ['治疗', '胃肠型：对症补液，一般不用抗菌药；神经型：4 小时内 5% 碳酸氢钠或高锰酸钾洗胃，尽早用多价抗毒素，呼吸支持']
      ],
      key: '变质罐头、肉、豆制品 + 眼肌瘫痪 + 神志清楚 → 肉毒中毒，尽早抗毒素',
      mix: '霍乱先泻后吐、无腹痛；食物中毒先吐后泻、腹部绞痛。吉兰-巴雷综合征有感觉障碍。',
      fig: function (F, q) {
        H.cap(F, '潜伏期和常见食物');
        H.tab(F, q, 48, [118, 92, 138], ['细菌', '潜伏期', '常见食物'], [['金葡菌', '1–5 h', '剩饭、奶、糕点'], ['蜡样芽孢杆菌', '1–2 h', '剩米饭'], ['沙门菌', '4–24 h', '肉、蛋、奶'], ['副溶血弧菌', '6–12 h', '海产品'], ['变形杆菌', '5–18 h', '熟肉、内脏'], ['肉毒杆菌', '12–36 h', '罐头、腌制品']], 500, { rh: 31 });
        var cp = S('clipPath', { id: 'foodclip' }, F); S('rect', { x: 14, y: 282, width: 112, height: 128 }, cp); var hb = S('g', { 'clip-path': 'url(#foodclip)' }, F), P = K.person(hb, 70, 284, 1.05, {}), g = S('g', null, F); H.lid(P);
        q.show(P.mark('eyeR', 'ring', { r: 8, color: C.red }), 1500); q.show(P.mark('eyeL', 'ring', { r: 8, color: C.red }), 1500); q.show(P.mark('neck', 'ring', { r: 9, color: C.amber }), 2100);
        K.text(g, 136, 304, '肉毒中毒：由上而下', { size: 14, bold: true, color: C.red }); ['① 视物模糊、复视、眼睑下垂', '② 吞咽、说话困难', '③ 呼吸肌麻痹 → 死亡', '神志清楚，感觉正常，不发热'].forEach(function (s, i) { K.text(g, 136, 330 + i * 25, s, { size: 13, bold: i === 3, color: i === 3 ? C.blue : null }); }); q.show(g, 1900);
        H.foot(F, '共餐者集体发病是共同线索', C.teal, 452);
      } },
    { id: 'tb', name: '结核病', short: '结核', group: G3, p: '第 10 版 p222–229',
      rows: [
        ['病原', '结核分枝杆菌，抗酸染色阳性，细胞内寄生'],
        ['传播', '痰涂片阳性的肺结核患者；飞沫传播；肺结核占 80%～90%'],
        ['表现', '全身：午后低热、盗汗、乏力、消瘦；呼吸：咳嗽、咳痰迁延不愈，咯血、胸痛；肺外：胸膜炎、淋巴结核、结脑、骨结核'],
        ['诊断', '痰涂片、培养、核酸检测（Xpert）；胸部影像；结核菌素试验、γ-干扰素释放试验为辅助'],
        ['治疗', '原则：早期、联合、适量、规律、全程；初治方案 2HRZE/4HR，共 6 个月'],
        ['预防', '乙类；卡介苗；发现并治愈涂阳患者是关键']
      ],
      key: '低热盗汗 + 咳嗽迁延、咯血 → 查痰；化疗五字原则“早联适规全”',
      mix: '不良反应：异烟肼——周围神经炎、肝损害；利福平——肝损害、胃肠道不适；乙胺丁醇——视神经炎；链霉素——听力和肾损害；吡嗪酰胺——高尿酸、肝损害。',
      fig: function (F, q) {
        H.cap(F, '标准方案 2HRZE / 4HR');
        [['H', '异烟肼', 1], ['R', '利福平', 1], ['Z', '吡嗪酰胺', 0], ['E', '乙胺丁醇', 0]].forEach(function (r, i) {
          var g = S('g', null, F), y = 70 + i * 40; K.text(g, 20, y + 19, r[0] + ' ' + r[1], { size: 13.5, bold: true }); S('rect', { x: 118, y: y, width: 80, height: 28, rx: 6, fill: C.red, 'fill-opacity': .75 }, g); T(g, 158, y + 19, '2 个月', { 'font-size': 12.5, 'text-anchor': 'middle', fill: 'var(--on)', 'font-weight': 700 }); if (r[2]) { S('rect', { x: 202, y: y, width: 154, height: 28, rx: 6, fill: C.green, 'fill-opacity': .75 }, g); T(g, 279, y + 19, '4 个月', { 'font-size': 12.5, 'text-anchor': 'middle', fill: 'var(--on)', 'font-weight': 700 }); } q.show(g, 400 + i * 400);
        });
        var t = S('g', null, F); K.text(t, 158, 58, '强化期', { size: 13, bold: true, anchor: 'middle', color: C.red }); K.text(t, 279, 58, '巩固期', { size: 13, bold: true, anchor: 'middle', color: C.green }); q.show(t, 300);
        var L = S('g', null, F), cx = 186, cy = 342; [-1, 1].forEach(function (s) { S('path', { d: 'M' + (cx + s * 12) + ',' + (cy - 72) + ' C' + (cx + s * 80) + ',' + (cy - 72) + ' ' + (cx + s * 96) + ',' + (cy + 30) + ' ' + (cx + s * 84) + ',' + (cy + 66) + ' C' + (cx + s * 50) + ',' + (cy + 78) + ' ' + (cx + s * 24) + ',' + (cy + 74) + ' ' + (cx + s * 12) + ',' + (cy + 62) + ' Z', fill: '#26333a', stroke: '#7f949e', 'stroke-width': 1.6 }, L); }); [[-38, -44, 9], [-26, -34, 6], [-48, -30, 6], [34, -46, 5]].forEach(function (p) { S('circle', { cx: cx + p[0], cy: cy + p[1], r: p[2], fill: '#dfe8ec', 'fill-opacity': .85 }, L); }); S('circle', { cx: cx - 40, cy: cy - 40, r: 15, fill: 'none', stroke: C.acc, 'stroke-width': 2.4 }, L); K.text(L, 14, 268, '上叶尖后段多见', { size: 13, bold: true, color: C.acc }); q.show(L, 2300);
        H.foot(F, '早期 · 联合 · 适量 · 规律 · 全程', C.green);
      } },
    { id: 'crypto', name: '新型隐球菌病与念珠菌、曲霉', short: '深部真菌', group: G4, p: '第 10 版 p230–245',
      rows: [
        ['病原', '新型隐球菌：有厚荚膜，墨汁染色见透亮荚膜；鸽粪中多见'],
        ['传播', '吸入含菌尘埃；艾滋病、长期用激素或免疫抑制剂者易感'],
        ['表现', '隐球菌脑膜炎最常见（80% 以上）：起病缓慢，剧烈头痛进行性加重，颅内压明显升高，脑膜刺激征，视力下降'],
        ['诊断', '脑脊液压力明显升高、糖和氯化物下降、淋巴细胞为主；墨汁涂片约 70% 阳性；荚膜抗原检测'],
        ['治疗', '两性霉素 B + 氟胞嘧啶诱导，再用氟康唑巩固；降颅压很重要'],
        ['其他', '念珠菌：鹅口疮、阴道炎、播散性，氟康唑、棘白菌素；曲霉：肺和鼻窦，侵袭性首选伏立康唑，G、GM 试验阳性'
        ]
      ],
      key: '免疫低下 + 慢性剧烈头痛 + 颅内压很高 + 墨汁染色阳性 → 隐球菌脑膜炎',
      mix: '最易误诊为结核性脑膜炎：两者糖、氯化物都低；隐球菌视力受损多见、颅内压更高，靠墨汁染色和抗原鉴别。',
      fig: function (F, q) {
        H.cap(F, '墨汁染色：透亮的厚荚膜');
        var g = S('g', null, F); S('circle', { cx: 186, cy: 156, r: 108, fill: '#15181a', stroke: 'var(--mut)', 'stroke-width': 3 }, g); [[150, 118, 26, 11], [226, 146, 32, 13], [150, 206, 28, 12], [214, 214, 18, 8], [200, 92, 16, 7]].forEach(function (c) { S('circle', { cx: c[0], cy: c[1], r: c[2], fill: '#e9eef0' }, g); S('circle', { cx: c[0], cy: c[1], r: c[3], fill: '#8fa4ad', stroke: '#51646d', 'stroke-width': 1.6 }, g); }); S('circle', { cx: 244, cy: 134, r: 6, fill: '#8fa4ad', stroke: '#51646d' }, g); q.show(g, 400);
        H.chain(F, q, 300, [['🕊️', '鸽粪'], ['🫁', '吸入'], ['🧠', '脑膜炎']], { size: 26, t: 1200 });
        H.card(F, q, 366, '脑脊液', ['压力可达 600 mmH₂O 以上', '糖、氯化物降低，淋巴细胞为主'], C.purple, 2400);
      } },
    { id: 'syph', name: '梅毒', short: '梅毒', group: G4, p: '第 10 版 p251–256',
      rows: [
        ['病原', '梅毒螺旋体（苍白螺旋体），体外抵抗力极弱'],
        ['传播', '性接触为主；母婴；血液'],
        ['表现', '一期（2～4 周）：硬下疳，单个、无痛、软骨样硬度；二期（4～10 周）：全身对称铜红色斑疹、掌跖受累、不痒，扁平湿疣传染性强，虫蚀状脱发；三期（>2 年）：树胶肿、心血管梅毒、神经梅毒'],
        ['诊断', '暗视野找螺旋体；非特异性试验（RPR 等）初筛和疗效观察，梅毒螺旋体抗原试验确认'],
        ['治疗', '首选青霉素（苄星青霉素）；过敏者头孢曲松、多西环素；防赫氏反应；至少随访 3 年'],
        ['预防', '乙类；性伴同查同治；孕妇筛查，防先天梅毒']
      ],
      key: '无痛性硬下疳 → 一期；掌跖铜红色斑疹、扁平湿疣 → 二期；青霉素首选',
      mix: '软下疳疼痛、质软、多发；生殖器疱疹为成簇痛性水疱。早期与晚期以 2 年为界。',
      fig: function (F, q) {
        H.cap(F, '三期损害');
        H.man(F, q, [[[0, 226], 'eschar', { label: '一期：硬下疳', lx: 56, ly: 254, color: C.red, size: 13.5 }, 500], ['chest', 'macule', { r: 30, n: 22, label: '二期：铜红色斑疹', lx: 62, ly: 96, color: C.amber, size: 13 }, 1200], ['abd', 'macule', { r: 26, n: 16 }, 1200], ['handR', 'macule', { r: 8, n: 7, label: '掌跖', lx: -84, ly: 214, color: C.amber }, 1600], ['footR', 'macule', { r: 8, n: 6 }, 1600], ['head', 'ring', { r: 30, color: C.purple, label: '三期：神经、心血管', lx: 40, ly: 0, size: 13, dash: '4 3' }, 2400]], { y: 62, s: .9 });
        var b = S('g', null, F); [['2–4 周', C.red], ['4–10 周', C.amber], ['>2 年', C.purple]].forEach(function (r, i) { S('rect', { x: 16 + i * 116, y: 396, width: 108, height: 32, rx: 8, fill: K.mix(r[1], 26), stroke: r[1] }, b); K.text(b, 70 + i * 116, 417, ['一期 ', '二期 ', '晚期 '][i] + r[0], { size: 13, bold: true, anchor: 'middle', color: r[1] }); }); K.text(b, 186, 454, '早期 <2 年传染性强；晚期 ≥2 年', { size: 13, anchor: 'middle', bold: true }); q.show(b, 3000);
      } },
    { id: 'amoeba', name: '阿米巴病（肠与肝脓肿）', short: '阿米巴', group: G5, p: '第 10 版 p261–269',
      rows: [
        ['病原', '溶组织内阿米巴；大滋养体致病、吞噬红细胞；成熟包囊是感染阶段'],
        ['传播', '慢性患者和排包囊者；经口食入包囊'],
        ['表现', '肠阿米巴：起病缓；果酱样黏液血便，便量中等、粪质较多、有腥臭味，右下腹轻压痛。肝脓肿：缓起弛张热、盗汗、肝区痛可放射到右肩，肝大叩痛，多为右叶单个大脓肿'],
        ['诊断', '新鲜粪便找到吞噬红细胞的滋养体；肝脓肿：B 超液性暗区，穿刺抽出巧克力样（棕褐色）脓液'],
        ['治疗', '首选甲硝唑 0.4 g，每天 3 次，10 天；再加肠腔内药物（巴龙霉素、二氯尼特）清除包囊；大脓肿穿刺引流'],
        ['预防', '饮食饮水卫生；治疗排包囊者']
      ],
      key: '果酱样便 + 右下腹痛 → 肠阿米巴；肝右叶单个大脓肿 + 巧克力样脓液 → 阿米巴肝脓肿；甲硝唑',
      mix: '细菌性肝脓肿：起病急、寒战高热，多发小脓肿，黄白色脓液，血培养可阳性，用抗菌药。',
      fig: function (F, q) {
        H.cap(F, '从结肠经门静脉到肝');
        var g = S('g', null, F); PLV.liver(g, 192, 122, 1.4, { gb: false }); K.text(g, 258, 98, '左叶', { size: 13, bold: true, cls: 'halo' }); q.show(g, 300);
        var a = S('g', null, F); plAbscess(a, 124, 116); K.text(a, 124, 112, '巧克力样', { size: 13, bold: true, anchor: 'middle', color: '#f7e6e0' }); K.text(a, 124, 130, '坏死物', { size: 13, bold: true, anchor: 'middle', color: '#f7e6e0' }); q.show(a, 1100);
        var u = S('g', null, F); plLayer(u, 'muc', 30, 226, 312, 18); plLayer(u, 'sub', 30, 244, 312, 22); plLayer(u, 'mus', 30, 266, 312, 16); plUlcer(u, 'M180,226 L178,238 C150,246 152,272 188,272 C224,272 226,246 198,238 L196,226 Z'); K.text(u, 186, 304, '结肠：口小底大的烧瓶样溃疡', { size: 13.5, bold: true, anchor: 'middle' }); K.arrow(u, 224, 222, 176, 158, { color: C.blue, w: 2.6 }); K.text(u, 236, 206, '门静脉', { size: 13, bold: true, color: C.blue }); q.show(u, 1700);
        H.tab(F, q, 322, [92, 128, 128], ['', '阿米巴性', '细菌性'], [['脓肿', '右叶单个、大', '多发、小'], ['脓液', '棕褐色', '黄白色'], ['用药', '甲硝唑', '抗菌药']], 2500, { rh: 30 });
      } },
    { id: 'kala', name: '黑热病与弓形虫病', short: '黑热病、弓形虫', group: G5, p: '第 10 版 p275–283',
      rows: [
        ['病原', '黑热病：杜氏利什曼原虫；弓形虫病：刚地弓形虫，终宿主是猫'],
        ['传播', '黑热病：患者、病犬，经白蛉叮咬；弓形虫：食入含包囊的生肉、猫粪污染，或经胎盘'],
        ['表现', '黑热病：长期不规则发热（可双峰热）、消瘦、进行性脾大、全血细胞减少、球蛋白升高、皮肤色素沉着。弓形虫：多为隐性；先天性：流产、脑积水、小头畸形、脑钙化、视网膜脉络膜炎；艾滋病患者弓形虫脑病'],
        ['诊断', '黑热病：骨髓涂片找利杜体；弓形虫：血清学或找到病原体'],
        ['治疗', '黑热病：葡萄糖酸锑钠（锑剂）首选；弓形虫：乙胺嘧啶 + 磺胺嘧啶']
      ],
      key: '白蛉 + 长期发热 + 巨脾 + 全血细胞减少 → 黑热病，骨髓找利杜体',
      mix: 'TORCH：弓形虫、其他（梅毒等）、风疹、巨细胞病毒、单纯疱疹，都可经胎盘致畸。',
      fig: function (F, q) {
        H.cap(F, '黑热病：进行性脾大');
        H.man(F, q, [[[16, 158], 'organ', { rx: 22, ry: 36, color: C.pink, label: '巨脾', lx: 88, ly: 150 }, 600], [[-14, 140], 'organ', { rx: 17, ry: 11, color: '#9b3b2f', lc: C.red, label: '肝大', lx: -84, ly: 136 }, 1100], ['face', 'flush', { rx: 22, ry: 18, op: .22, label: '色素沉着', lx: 70, ly: 26, color: C.mut }, 1500], ['axL', 'node', { color: C.amber }, 1500]], { y: 48, s: .84 });
        var g = S('g', null, F); K.icon(g, 64, 380, '🐈', 34); K.text(g, 106, 374, '弓形虫：猫为终宿主', { size: 14, bold: true, color: C.teal }); K.text(g, 106, 396, '孕妇感染可致流产、胎儿畸形', { size: 13 }); K.text(g, 106, 416, '艾滋病患者可发生弓形虫脑病', { size: 13 }); q.show(g, 2100);
        H.foot(F, '三系减少 + 球蛋白升高', C.purple);
      } },
    { id: 'fluke', name: '肺吸虫病与肝吸虫病', short: '肺吸虫、肝吸虫', group: G5, p: '第 10 版 p290–298',
      rows: [
        ['病原', '并殖吸虫（卫氏、斯氏）；华支睾吸虫；都是雌雄同体，第一中间宿主为淡水螺'],
        ['传播', '肺吸虫：生食溪蟹、蝲蛄；肝吸虫：生食淡水鱼、虾'],
        ['表现', '肺吸虫：咳嗽、铁锈色（或烂桃样）痰、胸痛、胸腔积液；斯氏多为游走性皮下包块；脑型癫痫。肝吸虫：上腹隐痛、腹泻、肝大（左叶明显），胆管炎、胆石症，与胆管癌有关'],
        ['诊断', '肺吸虫：痰、粪找虫卵，或皮下包块找虫体；肝吸虫：粪便或十二指肠引流液找虫卵'],
        ['治疗', '都首选吡喹酮；肺吸虫 75 mg/(kg·d)，分 3 次，连用 3 天'],
        ['预防', '不吃生的或半熟的蟹、蝲蛄、鱼、虾']
      ],
      key: '生蟹 + 铁锈色痰 + 嗜酸性粒细胞增多 → 肺吸虫；生鱼 + 肝大、胆道症状 → 肝吸虫',
      mix: '铁锈色痰也见于大叶性肺炎；日本血吸虫雌雄异体、经皮肤感染。',
      fig: function (F, q) {
        H.cap(F, '吃出来的两种吸虫');
        H.chain(F, q, 76, [['🐌', '川卷螺'], ['🦀', '溪蟹、蝲蛄'], ['🫁', '肺']], { size: 30 });
        H.chain(F, q, 180, [['🐌', '淡水螺'], ['🐟', '淡水鱼虾'], ['liver', '肝内胆管']], { size: 30, t: 1500 });
        H.card(F, q, 256, '卫氏并殖吸虫', '咳铁锈色痰、胸痛、胸腔积液', C.red, 2500);
        H.card(F, q, 326, '斯氏并殖吸虫', '幼虫移行：游走性皮下包块，痰中无虫卵', C.amber, 3000);
        H.card(F, q, 396, '华支睾吸虫', '胆管炎、胆石症 → 胆管癌', C.purple, 3500);
      } },
    { id: 'nema', name: '钩虫、蛔虫、蛲虫病', short: '线虫病', group: G5, p: '第 10 版 p300–308',
      rows: [
        ['病原', '十二指肠钩虫、美洲钩虫；似蚓蛔线虫；蠕形住肠线虫'],
        ['传播', '钩虫：丝状蚴经皮肤（赤足下田）；蛔虫：食入感染期虫卵；蛲虫：手-口自身感染、家庭聚集'],
        ['表现', '钩虫：钩蚴皮炎（“粪毒”）、缺铁性贫血、异嗜癖；蛔虫：多无症状，脐周痛，胆道蛔虫症、肠梗阻；蛲虫：夜间肛周、会阴瘙痒'],
        ['诊断', '粪便找虫卵（饱和盐水漂浮法）；蛲虫：清晨肛周透明胶纸法或入睡后 1～3 小时查成虫'],
        ['治疗', '阿苯达唑、甲苯达唑；钩虫病补铁；蛲虫需 2 周后重复 1 次'],
        ['预防', '粪便管理，不赤足下田，洗手剪指甲']
      ],
      key: '赤足下田 + 皮炎 + 缺铁性贫血 → 钩虫；夜间肛周痒 → 蛲虫；突发上腹阵发绞痛 → 胆道蛔虫',
      mix: '贫血看钩虫，梗阻看蛔虫，肛痒看蛲虫。',
      fig: function (F, q) {
        H.cap(F, '三种肠道线虫');
        H.man(F, q, [['footR', 'macule', { r: 10, n: 9, label: '钩蚴皮炎', lx: -48, ly: 322, color: C.red }, 500], ['face', 'flush', { rx: 1, ry: 1, op: 0, label: '贫血（钩虫）', lx: 72, ly: 26, color: C.red }, 1000], ['abd', 'pain', { label: '脐周痛（蛔虫）', lx: 60, ly: 160, color: C.amber, size: 13 }, 1500], ['ruq', 'ring', { r: 12, color: C.amber, label: '胆道蛔虫', lx: -84, ly: 128 }, 1900], [[0, 224], 'ring', { r: 12, color: C.purple, label: '夜间肛痒（蛲虫）', lx: 48, ly: 250, size: 13 }, 2400]], { y: 48, s: .98 });
        H.foot(F, '阿苯达唑可用于三种线虫', C.green);
      } },
    { id: 'taenia', name: '绦虫病与囊尾蚴病', short: '绦虫、囊虫', group: G5, p: '第 10 版 p309–316',
      rows: [
        ['病原', '猪带绦虫、牛带绦虫；囊尾蚴病由猪带绦虫幼虫引起'],
        ['传播', '吃含囊尾蚴的生肉（“米猪肉”）→ 肠绦虫病；食入猪带绦虫卵（或自身感染）→ 囊尾蚴病'],
        ['表现', '绦虫病：粪便中白色带状节片、腹部隐痛；囊虫病：脑型以癫痫发作最常见，头痛、颅内压增高；皮下、肌肉无痛性结节；眼型视力障碍'],
        ['诊断', '绦虫：粪便节片或虫卵；囊虫：头颅 CT、MRI，皮下结节活检，血清或脑脊液抗体'],
        ['治疗', '绦虫病首选吡喹酮；囊虫病用阿苯达唑或吡喹酮，住院用药并防颅内压升高；眼囊虫先手术'],
        ['预防', '肉类检疫，生熟砧板分开，治疗绦虫病患者']
      ],
      key: '吃“米猪肉”得绦虫，吃“虫卵”得囊虫；有绦虫病史 + 癫痫 → 脑囊虫',
      mix: '牛带绦虫不引起人囊尾蚴病；眼囊虫不宜药物治疗，用药前先排除眼囊虫。',
      fig: function (F, q) {
        H.cap(F, '人既是终宿主又是中间宿主');
        H.chain(F, q, 78, [['🥩', '生猪肉', '含囊尾蚴'], ['🧍', '肠绦虫病', '排出节片和虫卵']], { size: 32 });
        H.chain(F, q, 176, [['ovumT', '虫卵', '污染的食物、手'], ['🧠', '囊尾蚴病', '脑、皮下、眼']], { size: 32, t: 1400 });
        H.man(F, q, [['head', 'pain', { label: '癫痫（脑型）', lx: 62, ly: 18, color: C.red }, 2300], ['chestR', 'node', { label: '皮下结节', lx: -60, ly: 100, color: C.amber }, 2800], ['armL', 'node', { color: C.amber }, 2800], ['eyeR', 'ring', { r: 7, color: C.purple, label: '眼', lx: -54, ly: 28 }, 3200]], { y: 246, s: .6 });
      } },
    { id: 'echino', name: '棘球蚴病（包虫病）', short: '包虫病', group: G5, p: '第 10 版 p317–321',
      rows: [
        ['病原', '细粒棘球绦虫（囊型）、多房棘球绦虫（泡型）的幼虫'],
        ['传播', '终宿主是犬；人误食犬粪中的虫卵；西北、西南牧区，牧民'],
        ['表现', '肝囊型约占 75%，多在肝右叶，无痛性囊性肿块；肺囊型可咳出粉皮样膜状物；囊破裂 → 过敏性休克、继发播散'],
        ['诊断', '牧区史 + B 超、CT 见囊性病变 + 血清免疫试验；避免诊断性穿刺（囊液外漏）'],
        ['治疗', '手术是根治最有效的方法；药物首选阿苯达唑，用于术前术后和不能手术者'],
        ['预防', '丙类；犬定期驱虫（吡喹酮），病畜内脏深埋，饭前洗手']
      ],
      key: '牧区、犬接触史 + 肝区无痛性囊性包块 → 包虫病；避免穿刺，手术治疗',
      mix: '泡型包虫呈浸润性生长，有“虫癌”之称，需与肝癌鉴别。',
      fig: function (F, q) {
        H.chain(F, q, 42, [['🐕', '犬（终宿主）'], ['ovumT', '虫卵'], ['🐑', '羊、人']], { size: 28 });
        var g = S('g', null, F); PLV.liver(g, 192, 212, 1.4, { gb: false }); q.show(g, 1500);
        var c = S('g', null, F); plHydatid(c, 130, 208, 48, [[112, 190, 11], [146, 194, 14], [118, 222, 13], [151, 226, 8]]); K.text(c, 250, 196, '囊中有囊', { size: 14, bold: true, anchor: 'middle', cls: 'halo' }); q.show(c, 2100);
        H.card(F, q, 304, '囊液外漏的后果', ['过敏性休克', '头节播散 → 继发性包虫病'], C.red, 2800);
        H.foot(F, '所以：避免诊断性穿刺', C.acc, 440);
      } },
    { id: 'nosoc', name: '医院感染', short: '医院感染', group: G6, p: '第 10 版 p340–345',
      rows: [
        ['定义', '指住院患者在医院内获得的感染，包括出院后才发病者；医务人员在院内获得的感染也算'],
        ['病原', '细菌占 90% 以上，G⁻ : G⁺ 约 7:3，大肠埃希菌居首；耐药菌多：MRSA、VRE、产 ESBLs、CRE、CRPA、CRAB'],
        ['传播', '接触传播最重要，也可经空气飞沫、共同媒介；内源性：自身菌群移位'],
        ['表现', '肺炎居首位，其次为尿路感染、手术部位感染、血流感染'],
        ['诊断', '有明确潜伏期者：入院后超过平均潜伏期发生；无明确潜伏期者：入院 48 小时后发生'],
        ['预防', '手卫生是关键措施；无菌操作、消毒隔离、合理用抗菌药、早拔导管']
      ],
      key: '入院时已存在或处于潜伏期的感染不算医院感染；新生儿经产道获得的感染算',
      mix: '呼吸机相关肺炎：机械通气 >2 天，或拔管后 48 小时内发生的肺炎。',
      fig: function (F, q) {
        H.cap(F, '算不算医院感染');
        [[1, '住院第 3 天发生肺炎'], [1, '出院后才发病，院内获得'], [1, '新生儿经产道获得'], [1, '医务人员院内获得'], [0, '入院时已处于潜伏期'], [0, '入院前已存在的感染'], [0, '新生儿经胎盘获得（先天）']].forEach(function (r, i) {
          var g = S('g', null, F), y = 50 + i * 50, c = r[0] ? C.green : C.red; S('rect', { x: 16, y: y, width: 340, height: 42, rx: 10, fill: K.mix(c, 10), stroke: K.mix(c, 55) }, g); S('circle', { cx: 40, cy: y + 21, r: 12, fill: c }, g); T(g, 40, y + 26, r[0] ? '✓' : '✗', { 'font-size': 15, 'text-anchor': 'middle', fill: 'var(--on)', 'font-weight': 700 }); K.text(g, 62, y + 26, r[1], { size: 14.5, bold: true }); q.show(g, 400 + i * 360);
        });
        H.foot(F, '关键措施：手卫生', C.teal, 440);
      } },
    { id: 'disinf', name: '消毒与隔离', short: '消毒与隔离', group: G6, p: '第 10 版 附录一 p364–370',
      rows: [
        ['高效', '能杀灭芽孢、真菌孢子在内的各种微生物：2% 碘酊、戊二醛、过氧乙酸、甲醛、环氧乙烷、过氧化氢', C.red],
        ['中低效', '中效：杀灭芽孢以外的微生物，如乙醇、部分含氯制剂；低效：只杀细菌繁殖体和亲脂病毒，如氯己定、某些季铵盐类', C.amber],
        ['热力', '煮沸 100℃ 10 分钟杀繁殖体，被乙肝病毒污染的物品 15～20 分钟；高压蒸汽 121～126℃ 15～20 分钟，可杀芽孢', C.orange],
        ['隔离', '附录五种——严密：霍乱、肺鼠疫、肺炭疽、SARS；呼吸道：流感、麻疹、白喉、水痘；消化道：伤寒、菌痢、甲肝；接触：狂犬病、破伤风；昆虫：疟疾、斑疹伤寒。总论（p16）另有血液-体液隔离（乙肝、丙肝、艾滋病）和保护性隔离（免疫低下者）', C.teal]
      ],
      key: '杀芽孢选高效消毒剂或高压蒸汽；乙醇不能杀芽孢',
      mix: '疫源地消毒包括随时消毒和终末消毒；预防性消毒是没有发现传染源时进行的。',
      fig: function (F, q) {
        H.cap(F, '微生物抵抗力与消毒剂');
        [['细菌芽孢', 340, C.red, '只有高效能杀'], ['分枝杆菌、真菌孢子', 290, C.orange, '中效以上'], ['亲水病毒', 240, C.amber, '中效以上'], ['亲脂病毒、细菌繁殖体', 190, C.green, '低效即可']].forEach(function (r, i) { var g = S('g', null, F), y = 54 + i * 62; S('rect', { x: 186 - r[1] / 2, y: y, width: r[1], height: 52, rx: 10, fill: K.mix(r[2], 22), stroke: r[2], 'stroke-width': 1.6 }, g); K.text(g, 186, y + 22, r[0], { size: 14, bold: true, anchor: 'middle', color: r[2] }); K.text(g, 186, y + 42, r[3], { size: 12.5, anchor: 'middle' }); q.show(g, 400 + i * 420); });
        H.card(F, q, 318, '内镜、精密仪器', '戊二醛、环氧乙烷；戊二醛对金属无腐蚀', C.blue, 2300);
        H.card(F, q, 390, '含氯消毒剂', '杀菌强但腐蚀金属；粪便用漂白粉', C.teal, 2800);
      } },
    { id: 'vacc', name: '预防接种', short: '预防接种', group: G6, p: '第 10 版 p17、附录二 p370',
      rows: [
        ['自动', '人工自动免疫：疫苗、菌苗、类毒素；1～4 周产生，维持数月至数年；用于预防', C.green],
        ['被动', '人工被动免疫：抗毒血清、免疫球蛋白；立即生效，维持 2～3 周；用于治疗和紧急预防', C.red],
        ['儿童', '儿童按国家免疫规划程序（2021 年版）接种：乙肝、卡介苗、脊灰、百白破、麻腮风、乙脑、流脑、甲肝等'],
        ['程序', '乙肝：0、1、6 个月；狂犬病：0、3、7、14、28 天；乙肝暴露：HBIG + 疫苗；HIV 暴露：72 小时内抗病毒药', C.amber]
      ],
      key: '自动免疫慢而久，被动免疫快而短；暴露后常“被动 + 自动”一起用',
      mix: '卡介苗、麻疹、水痘是减毒活疫苗，免疫缺陷者和孕妇一般不用；乙肝疫苗是基因工程疫苗。',
      fig: function (F, q) {
        H.cap(F, '两种免疫的抗体曲线');
        var ch = K.chart(F, { x: 40, y: 62, w: 312, h: 150, x0: 0, x1: 12, y0: 0, y1: 100, noY: true, reveal: false, xticks: [[0, '接种'], [3, '3 周'], [8, '数月'], [12, '数年']], ylabel: '', series: [{ pts: [[0, 0], [1, 6], [2, 30], [3.4, 70], [5, 84], [8, 78], [12, 62]], color: C.green, width: 3 }, { pts: [[0, 88], [.6, 84], [1.6, 52], [2.6, 20], [3.4, 6], [5, 1]], color: C.red, width: 3 }] }); q.show(ch.g, 500);
        q.show(K.legend(F, 60, 256, [[C.green, '自动免疫（疫苗）'], [C.red, '被动免疫（血清）']]), 900);
        H.tab(F, q, 282, [116, 116, 116], ['暴露', '被动', '自动'], [['乙肝母婴', 'HBIG 12 h 内', '乙肝疫苗'], ['犬咬伤', '免疫球蛋白', '狂犬病疫苗'], ['破伤风', '抗毒素', '类毒素'], ['白喉', '抗毒素', '百白破']], 1500, { rh: 33 });
      } }
  ];

  var QUIZ = [
    { q: '我国法定甲类传染病是', o: ['鼠疫、霍乱', '鼠疫、炭疽', '霍乱、SARS', '艾滋病、狂犬病', '鼠疫、天花'], a: 0, why: '甲类只有鼠疫和霍乱；SARS、肺炭疽为乙类按甲类管理。', id: 'plague' },
    { q: '鼠疫最常见的临床类型是', o: ['腺鼠疫', '肺鼠疫', '败血症型', '轻型', '皮肤鼠疫'], a: 0, why: '腺鼠疫最常见；肺鼠疫最重、流行病学危害最大。', id: 'plague' },
    { q: '皮肤炭疽病灶的处理，错误的是', o: ['青霉素 G 治疗', '高锰酸钾溶液湿敷', '切开引流', '严格隔离', '接触者医学观察'], a: 2, why: '切忌挤压和切开引流，以免细菌入血。', id: 'anthrax' },
    { q: '牧民，长期发热、多汗、大关节游走痛、睾丸肿痛，治疗首选', o: ['青霉素', '多西环素 + 利福平', '头孢曲松', '异烟肼 + 利福平', '左氧氟沙星单药'], a: 1, why: '布鲁菌病：WHO 首选多西环素联合利福平（或链霉素），疗程 6 周。', id: 'bruc' },
    { q: '猩红热的首选药物是', o: ['红霉素', '青霉素', '头孢曲松', '阿奇霉素', '利巴韦林'], a: 1, why: 'A 组链球菌对青霉素敏感。', id: 'scarlet' },
    { q: '白喉患者最重要的特异性治疗是', o: ['青霉素', '白喉抗毒素', '红霉素', '激素', '气管切开'], a: 1, why: '抗毒素只能中和游离毒素，应尽早足量。', id: 'diph' },
    { q: '细菌感染而外周血淋巴细胞显著增多的是', o: ['伤寒', '百日咳', '猩红热', '白喉', '流脑'], a: 1, why: '百日咳。', id: 'pert' },
    { q: '肠出血型大肠埃希菌 O157:H7 所致腹泻，处理错误的是', o: ['口服或静脉补液', '卧床休息', '警惕溶血性尿毒综合征', '尽早使用抗生素', '粪便培养'], a: 3, why: '抗生素可促使 O157 释放毒素，增加并发溶血性尿毒综合征的危险，禁止使用。', id: 'diar' },
    { q: '长期用广谱抗菌药后水样腹泻、肠镜见假膜，最可能的病原菌是', o: ['志贺菌', '艰难梭菌', '霍乱弧菌', '沙门菌', '副溶血弧菌'], a: 1, why: '抗生素相关性腹泻（假膜性肠炎）多由艰难梭菌引起；先停用原抗菌药。', id: 'diar' },
    { q: '食用自制罐头后视物模糊、眼睑下垂、吞咽困难，神志清楚，最重要的治疗是', o: ['大剂量青霉素', '多价肉毒抗毒素', '甘露醇', '阿托品', '激素'], a: 1, why: '肉毒中毒：尽早用抗毒素，并保证呼吸支持。', id: 'food' },
    { q: '进食后 1～5 小时剧烈呕吐，最可能的病原是', o: ['沙门菌', '副溶血弧菌', '金黄色葡萄球菌', '志贺菌', '变形杆菌'], a: 2, why: '金葡菌肠毒素潜伏期 1～5 小时，呕吐剧烈。', id: 'food' },
    { q: '初治敏感肺结核标准方案是', o: ['2HRZE/4HR', '4HR', '2HRZS/7HRE', '6HRZ', '1 个月 HR'], a: 0, why: '强化期 2 个月 + 巩固期 4 个月。', id: 'tb' },
    { q: '艾滋病患者慢性头痛、颅内压明显升高，脑脊液墨汁染色阳性，治疗首选', o: ['异烟肼 + 利福平', '两性霉素 B + 氟胞嘧啶', '青霉素', '阿昔洛韦', 'SMZ-TMP'], a: 1, why: '隐球菌脑膜炎诱导期：两性霉素 B 联合氟胞嘧啶。', id: 'crypto' },
    { q: '掌跖部对称性铜红色斑疹、不痒，提示', o: ['一期梅毒', '二期梅毒', '三期梅毒', '药疹', '手足口病'], a: 1, why: '二期梅毒疹。', id: 'syph' },
    { q: '阿米巴肝脓肿穿刺液的特点是', o: ['黄绿色脓液', '棕褐色巧克力样', '乳白色', '血性', '清亮'], a: 1, why: '肝组织坏死液化，呈巧克力酱样。', id: 'amoeba' },
    { q: '确诊黑热病最常用的方法是', o: ['血涂片找环状体', '骨髓涂片找利杜体', '粪便找虫卵', '肥达试验', '墨汁染色'], a: 1, why: '骨髓涂片找到利杜体。', id: 'kala' },
    { q: '生食溪蟹后咳铁锈色痰、胸腔积液、嗜酸性粒细胞增多，首选', o: ['阿苯达唑', '吡喹酮', '甲硝唑', '青霉素', '氯喹'], a: 1, why: '并殖吸虫病首选吡喹酮。', id: 'fluke' },
    { q: '囊尾蚴病的感染方式是', o: ['生食含囊尾蚴的猪肉', '食入猪带绦虫卵', '生食牛肉', '接触疫水', '蚊虫叮咬'], a: 1, why: '食入虫卵（包括自身感染）引起囊尾蚴病；食入囊尾蚴引起肠绦虫病。', id: 'taenia' },
    { q: '疑为肝包虫病时，不应做的检查是', o: ['B 超', 'CT', '血清免疫试验', '诊断性穿刺', '胸部 X 线'], a: 3, why: '囊液外漏可致过敏性休克和播散。', id: 'echino' },
    { q: '下列属于医院感染的是', o: ['入院时已处于潜伏期的水痘', '新生儿经产道获得的感染', '入院前已有的肺炎', '经胎盘获得的弓形虫病', '慢性感染急性发作'], a: 1, why: '新生儿经产道获得的感染属于医院感染。', id: 'nosoc' },
    { q: '不能杀灭细菌芽孢的消毒剂是', o: ['戊二醛', '过氧乙酸', '环氧乙烷', '乙醇', '甲醛'], a: 3, why: '乙醇为中效消毒剂。', id: 'disinf' }
  ];
  var TABLE = '<h2>一病一眼</h2><div class="tw"><table><tr><th>病</th><th>题眼</th><th>页码</th></tr>' + D.map(function (d) { return '<tr><td><b>' + Sh.esc(d.name) + '</b></td><td>' + Sh.esc(d.key) + '</td><td>' + Sh.esc(d.p.replace('第 10 版 ', '')) + '</td></tr>'; }).join('') + '</table></div>' +
    '<h2>首选药一览</h2><div class="tw"><table><tr><th>首选药</th><th>疾病</th></tr><tr><td>青霉素</td><td>猩红热、炭疽、梅毒、钩体病、流脑、白喉（配合抗毒素）</td></tr><tr><td>多西环素</td><td>斑疹伤寒、恙虫病、无形体病、布病（联合利福平）、莱姆病</td></tr><tr><td>链霉素</td><td>鼠疫</td></tr><tr><td>大环内酯类</td><td>百日咳</td></tr><tr><td>喹诺酮类</td><td>伤寒、菌痢</td></tr><tr><td>吡喹酮</td><td>血吸虫、肺吸虫、肝吸虫、绦虫病</td></tr><tr><td>阿苯达唑</td><td>线虫病、包虫病、囊尾蚴病</td></tr><tr><td>甲硝唑</td><td>阿米巴病</td></tr><tr><td>锑剂</td><td>黑热病</td></tr></table></div>';
  K.page({
    title: '传染病学次重点·细菌、真菌与寄生虫',
    sub: '鼠疫必考点和炭疽、布病、猩红热、食物中毒、结核、梅毒、阿米巴、包虫病等 ' + D.length + ' 张速查卡，加医院感染、消毒隔离、预防接种',
    items: D.map(A.item), quiz: QUIZ, table: TABLE, tableName: '一病一眼'
  });
})();
