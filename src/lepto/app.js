/* 钩端螺旋体病图解：按人卫《传染病学》第 10 版第七章第一节（p246–251）整理 */
(function () {
  'use strict';
  var Sh = window.Shell, S = Sh.S, T = Sh.T, K = window.Kit, C = K.C;
  var SP = '#d6a21e';

  /* ---------- 1 传染源与传播 ---------- */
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
  function dSrc(g, q) {
    K.title(g, '鼠和猪排尿污染水，人经皮肤接触疫水感染', '第 10 版 p246–247');
    var rat = K.icon(g, 110, 140, '🐀', 54), pig = K.icon(g, 110, 250, '🐖', 54), dog = K.icon(g, 110, 350, '🐕', 48);
    var lr = K.text(g, 160, 136, '鼠：南方稻田型（黄疸出血群）', { size: 13.5, bold: true, color: C.red });
    var lp = K.text(g, 160, 246, '猪：北方洪水型、雨水型（波摩那群）', { size: 13.5, bold: true, color: C.amber });
    var ld = K.text(g, 160, 346, '犬：雨水型（犬群，较轻）', { size: 13.5, bold: true, color: C.mut });
    [[rat, lr], [pig, lp], [dog, ld]].forEach(function (p, i) { q.show(p[0], 300 + i * 600); q.show(p[1], 300 + i * 600); });
    var water = S('g', null, g);
    plPaddy(water);
    K.text(water, 560, 394, '疫水：稻田、洪水、暴雨积水', { size: 13.5, anchor: 'middle', bold: true, color: C.blue });
    q.show(water, 2000);
    var sp = [];
    for (var i = 0; i < 5; i++) sp.push(K.bug(g, 500 + i * 52, 326, 'spiro', { color: SP }));
    var P = K.person(g, 850, 100, 0.8, {});
    var ins = K.arrow(g, 760, 326, 828, 372, { color: C.amber, w: 2.5, label: '经皮肤、黏膜（破损处）', lx: -58, ly: 60 });
    q.show(P.g, 2600); q.show(ins, 3200);
    var cs = K.card(g, 24, 436, 912, 0, null, ['直接接触疫水是主要感染方式（收割水稻、洪水）；也可经消化道（鼠尿污染食物和水）、鼠犬咬伤', '夏秋季 6–10 月；青壮年男性；农民、渔民、屠宰工、矿工；人尿酸性，人作为传染源意义不大'], { color: C.green, size: 13.5, gap: 4 });
    q.show(cs.g, 4200);
    q.tick = function (t) { sp.forEach(function (s, i) { s.setAttribute('transform', 'translate(' + (500 + i * 52 + 6 * Math.sin(t / 300 + i)) + ',' + (326 + 3 * Math.cos(t / 250 + i)) + ')'); }); };
  }

  /* ---------- 2 早期：三症状三体征 ---------- */
  function dEarly(g, q) {
    K.title(g, '早期（钩体血症期，第 1–3 天）：三症状、三体征', '第 10 版 p248');
    var P = K.person(g, 300, 60, 1.25, {});
    var M = [
      P.mark('eyeR', 'flush', { rx: 5, ry: 3.4, op: .7, label: '眼结膜充血（第 1 天即可出现）', lx: -70, ly: 26, color: C.red }),
      P.mark('eyeL', 'flush', { rx: 5, ry: 3.4, op: .7 }),
      P.mark('groinR', 'node', { label: '腹股沟淋巴结肿大、压痛', lx: -82, ly: 214, color: C.amber }),
      P.mark('axL', 'node', { label: '腋窝淋巴结', lx: 84, ly: 100, color: C.amber }),
      P.mark('calfR', 'pain', { label: '腓肠肌压痛（特征性）', lx: -90, ly: 292, color: C.red }),
      P.mark('calfL', 'pain')
    ];
    M.forEach(function (m, i) { q.show(m, 3200 + i * 500); });
    var s3 = K.card(g, 600, 60, 336, 0, '三症状', ['寒热：急起发热 39℃ 左右，多为稽留热，热程约 7 天', '酸痛：头痛、全身肌肉酸痛', '全身乏力：腿软明显，甚至不能站立行走'], { color: C.red, size: 13.5, gap: 5 });
    var s3b = K.card(g, 600, s3.bottom + 10, 336, 0, '三体征', ['眼结膜充血：可结膜下出血', '腓肠肌压痛：重者拒按、不能行走', '浅表淋巴结肿大：第 2 天起，腹股沟多见，其次腋窝'], { color: C.amber, size: 13.5, gap: 5 });
    var mn = K.card(g, 600, s3b.bottom + 10, 336, 0, '口诀', '寒热酸痛一身乏，眼红腿痛淋结大', { color: C.green, size: 15 });
    q.show(s3.g, 300); q.show(s3b.g, 1800); q.show(mn.g, 6600);
  }

  /* ---------- 3 中期五型 ---------- */
  function dTypes(g, q) {
    K.title(g, '中期（器官损伤期，第 3–10 天）：五型', '第 10 版 p248–249');
    var root = K.box(g, 380, 56, 200, 50, '早期钩体血症', { color: C.amber, size: 15 });
    var TY = [
      ['流感伤寒型', '最多见、最轻：只有感染中毒症状，无明显器官损害，5–10 天', C.green],
      ['肺出血型', '咳嗽、血痰或咯血；肺弥漫性出血型是近年无黄疸型的常见死因', C.red],
      ['黄疸出血型（Weil 病）', '病程 4–8 天出现进行性黄疸、出血、肾损害；肾衰竭是主要死因（60%–70%）', C.amber],
      ['肾衰竭型', '各型都可有肾损害，单纯肾衰竭型较少见', C.purple],
      ['脑膜脑炎型', '剧烈头痛、颈强直、Kernig 征；嗜睡、谵妄、抽搐、昏迷，可脑疝', C.blue]
    ];
    var cs = TY.map(function (t, i) { return K.card(g, 24 + i * 184, 150, 176, 0, t[0], t[1], { color: t[2], size: 13, tsize: 14 }); });
    var by = K.equalize(cs);
    cs.forEach(function (c, i) { q.show(K.arrow(g, 480, 108, 112 + i * 184, 146, { color: 'var(--mut)', w: 1.6 }), 600 + i * 700); q.show(c.g, 800 + i * 700); });
    q.show(root, 300);
    var tb = K.grid(g, {
      x: 24, y: by + 18, cols: [112, 112, 150, 230, 308], rh: 32, hh: 30, size: 12.5,
      head: ['流行类型', '主要传染源', '主要菌群', '传播因素', '临床类型'],
      rows: [['稻田型', '鼠类', '黄疸出血群', '鼠尿污染稻田、水塘', '流感伤寒型、黄疸出血型、肺出血型'], ['雨水型', '猪、犬', '波摩那群', '暴雨积水', '流感伤寒型'], ['洪水型', '鼠、猪', '波摩那群', '洪水淹没', '流感伤寒型，少数脑膜脑炎型']]
    });
    q.show(tb.g, 4800);
  }

  /* ---------- 4 肺弥漫性出血型三期 ---------- */
  var LS = [
    ['先兆期', C.amber, '气促、心慌、烦躁，呼吸和心率进行性增快；双肺散在、逐渐增多的湿啰音，可有血痰；X 线散在点片状阴影。及时治疗尚可逆转'],
    ['出血期', C.red, '数小时内面色极度苍白或青灰，发绀，烦躁加重，有窒息和恐惧感；心率呼吸显著增快，第一心音减弱或奔马律；双肺满布湿啰音，咯血；X 线大片融合'],
    ['垂危期', C.deep, '1–3 小时内迅速加重：极度烦躁、昏迷，呼吸不规则、高度发绀，口鼻涌出不凝泡沫状血液，迅即窒息死亡']
  ];
  /* ---------- 图版小部件：不规则轮廓、分叶的胰腺、肝癌结节、开窗的腹部、肠袢 ---------- */
  function plBlob(x, y, r, seed, n, k) {   // 不规则团块；k 为扁度
    var P = [], i; function R() { seed = (seed * 16807) % 2147483647; return seed / 2147483647; } R(); n = n || 10;
    for (i = 0; i < n; i++) { var a = i / n * 6.283 + (R() - .5) * .3, q = r * (.82 + R() * .34); P.push([x + Math.cos(a) * q, y + Math.sin(a) * q * (k || 1)]); }
    return Sh.smooth(P, true, .9);
  }
  function plPancreas(g, d, box, o) {   // 小叶状的腺体；box [x, y, 宽, 高]
    o = o || {}; var A = window.Atlas, mx = A.mx, DK = A.DK, PC = o.c || mx('#d9ab7c', 80, 'var(--pan)'), z = o.z || 5, q = A.solid(g, d, PC, { ao: z * 2.6, rim: z * .4, sw: Math.max(1, z * .22) }), s = '', sd = o.seed || 5, k = 0, x, y;
    function R() { sd = (sd * 16807) % 2147483647; return sd / 2147483647; } R();
    for (y = box[1]; y < box[1] + box[3] + z; y += z * 1.62, k++) for (x = box[0] + (k % 2) * z; x < box[0] + box[2] + z; x += z * 1.96) { var u = x + (R() - .5) * z * .7, v = y + (R() - .5) * z * .6, w = z * (.86 + R() * .34), h = w * .84; s += 'M' + (u - w).toFixed(1) + ',' + v.toFixed(1) + ' a' + w.toFixed(1) + ',' + h.toFixed(1) + ' 0 1 0 ' + (w * 2).toFixed(1) + ',0 a' + w.toFixed(1) + ',' + h.toFixed(1) + ' 0 1 0 ' + (-w * 2).toFixed(1) + ',0 Z'; }
    S('path', { d: d, fill: mx(PC, 68, DK) }, q.inner); S('path', { d: s, fill: PC, stroke: mx(PC, 50, DK), 'stroke-width': z * .15, 'stroke-opacity': .7, style: 'filter:' + Sh.fx('vol', Math.max(2, Math.round(z * .5))) }, q.inner);
    S('path', { d: d, fill: 'none', stroke: mx(PC, 24, DK), 'stroke-width': z * 3.2, class: 'at-ao', filter: A.blur(z), transform: 'translate(' + -z * .5 + ',' + -z * .7 + ')' }, q.inner); S('path', { d: d, fill: 'none', stroke: mx(PC, 34, '#fff'), 'stroke-width': z * .5, 'stroke-opacity': .5, class: 'at-rim', filter: A.blur(1), transform: 'translate(' + z * .4 + ',' + z * .5 + ')' }, q.inner);
    if (o.duct) { A.line(q.inner, o.duct, mx(PC, 40, DK), z * .85, .6); A.line(q.inner, o.duct, '#f3e2bd', z * .5, .95); } return q;
  }
  function plTumor(g, x, y, r, seed) {   // 肝癌结节：有包膜，切面多色镶嵌
    var A = window.Atlas, mx = A.mx, q = A.solid(g, plBlob(x, y, r, seed, 12), '#d3ab7c', { ao: r * .5, aoo: .5, rim: 2, sw: 1.8, edge: '#6d2a20' }), d = q.body.getAttribute('d');
    [[-.36, -.34, .42, '#dfc08f'], [.36, -.28, .4, '#b98f5e'], [.1, .4, .46, '#c4b277'], [-.46, .3, .34, '#b3584a'], [.5, .3, .28, '#e0c79c'], [.02, -.02, .3, '#a5664d']].forEach(function (p, i) { A.solid(q.inner, plBlob(x + p[0] * r, y + p[1] * r, p[2] * r, seed + 3 + i, 8), p[3], { ao: r * .2, rim: .9, sw: .7, edge: mx(p[3], 52, A.DK) }); });
    S('path', { d: d, fill: 'none', stroke: '#f0dfc6', 'stroke-width': 3.4, 'stroke-opacity': .62 }, q.inner); return q;
  }
  // 躯干正面 + 腹壁开窗。cav 腹腔轮廓；返回腹腔内的图层（已按轮廓裁切）
  function plAbdomen(g, cx, y0, y1, hw, cav, box) {
    var A = window.Atlas, SK = 'var(--skin)', dk = A.mx(SK, 42, '#4a1c10'), LT = '#fff4e6', id = 'ab' + Math.round(cx * 7 + y1), W = S('g', { class: 'flat', 'clip-path': 'url(#' + id + ')' }, g), H = y1 - y0, X = function (a) { return (cx + a * hw).toFixed(1); }, Y = function (v) { return (y0 + v * H).toFixed(1); }, p = function (a, v) { return X(a) + ',' + Y(v); };
    S('rect', { x: box[0], y: box[1], width: box[2], height: box[3], rx: 14 }, S('clipPath', { id: id }, W));
    var M = A.flesh(W, 5.5); S('path', { d: 'M' + p(-.8, -.1) + ' C' + p(-.84, .1) + ' ' + p(-1, .28) + ' ' + p(-1.02, .5) + ' C' + p(-1.03, .72) + ' ' + p(-.92, .86) + ' ' + p(-.9, 1.1) + ' L' + p(.9, 1.1) + ' C' + p(.92, .86) + ' ' + p(1.03, .72) + ' ' + p(1.02, .5) + ' C' + p(1, .28) + ' ' + p(.84, .1) + ' ' + p(.8, -.1) + ' Z' }, M);
    A.soft(W, 'M' + p(-.86, .16) + ' C' + p(-.95, .34) + ' ' + p(-.98, .6) + ' ' + p(-.88, .86), LT, 7, .24, 3.2); A.soft(W, 'M' + p(.9, .2) + ' C' + p(.98, .4) + ' ' + p(.98, .66) + ' ' + p(.86, .9), dk, 9, .28, 4.4); A.soft(W, 'M' + p(-.7, .93) + ' C' + p(-.5, 1) + ' ' + p(-.3, 1.05) + ' ' + p(-.12, 1.08) + ' M' + p(.7, .93) + ' C' + p(.5, 1) + ' ' + p(.3, 1.05) + ' ' + p(.12, 1.08), dk, 2.4, .34, 1.4);
    [[17, A.mx('var(--fat)', 60, A.DK)], [15, 'var(--fat)'], [9.4, A.mx('var(--musc)', 58, A.DK)], [8, 'var(--musc)'], [2.6, A.mx('var(--gut)', 62, '#fff')]].forEach(function (s) { S('path', { d: cav, fill: 'none', stroke: s[1], 'stroke-width': s[0], 'stroke-linejoin': 'round' }, W); });
    var q = A.solid(W, cav, 'var(--cavity)', { ao: 22, aoo: .75, rim: 0, sw: 1, edge: A.mx('var(--gut)', 46, A.DK) }); return { in: q.inner, W: W };
  }
  // 小肠袢：一圈圈环形皱襞
  function plBowel(g, d, w, c) {
    var A = window.Atlas; c = c || 'var(--gut)'; A.shade(g, d, 0, 2); var t = A.tube(g, d, w, c, { cap: 'round' }), p = S('path', { d: d, fill: 'none', stroke: A.mx(c, 44, A.DK), 'stroke-width': (w * .82).toFixed(1), 'stroke-dasharray': '1 ' + (w * .38).toFixed(1), 'stroke-opacity': .32 }, t); S('path', { d: d, fill: 'none', stroke: A.mx(c, 40, '#fff'), 'stroke-width': (w * .7).toFixed(1), 'stroke-dasharray': '.8 ' + (w * .38 + .2).toFixed(1), 'stroke-dashoffset': -1.2, 'stroke-opacity': .3 }, t); return p;
  }
  /* ---------- 解剖肺（和内科图解同一套画法）与出血斑 ---------- */
  var PLM = (function () { var Sh = window.Shell, S = Sh.S, T = Sh.T, K = window.Kit, M = {}, uid = 700; M.rnd = function (seed) { var s = seed || 7; return function () { s = (s * 16807) % 2147483647; return (s - 1) / 2147483646; }; };
  // 肺：默认是解剖图；o.fill 为 #2b3438 画成胸片，为 #4b7fa6 画成核素显像。锚点、叶区、病灶接口不变
  var DR = 'M-44,-91 C-34,-92 -25,-85 -21,-73 C-17,-60 -15,-48 -14,-34 C-13,-20 -11,-8 -12,6 C-13,22 -18,34 -18,50 C-18,57 -19,61 -23,62 C-37,59 -52,64 -66,74 C-76,82 -85,91 -89,86 C-95,78 -96,52 -94,24 C-92,-8 -84,-42 -70,-68 C-63,-82 -54,-90 -44,-91 Z';
  var DL = 'M46,-91 C36,-92 27,-85 23,-73 C19,-61 17,-49 15,-36 C13,-24 13,-14 17,-6 C27,2 37,14 39,28 C40,38 33,45 28,53 C26,58 28,62 33,62 C47,59 60,66 72,76 C80,84 88,92 91,87 C96,79 96,50 94,22 C92,-10 85,-44 72,-69 C65,-83 56,-90 46,-91 Z';
  function bronchTree(seeds, dep, sd, spread) {   // 逐级分支：返回每一级的路径
    var R = M.rnd(sd), lv = [];
    (function go(L, d) { L.forEach(function (b) { var a = b[2], n = b[3], x = b[0], y = b[1], x2 = x + Math.cos(a) * n, y2 = y + Math.sin(a) * n, c = (R() - .5) * n * .3; lv[d] = (lv[d] || '') + 'M' + x.toFixed(1) + ',' + y.toFixed(1) + ' Q' + (x + Math.cos(a) * n * .5 - Math.sin(a) * c).toFixed(1) + ',' + (y + Math.sin(a) * n * .5 + Math.cos(a) * c).toFixed(1) + ' ' + x2.toFixed(1) + ',' + y2.toFixed(1); if (d < dep - 1) go([[x2, y2, a - spread * (.6 + R() * .7), n * (.66 + R() * .2)], [x2, y2, a + spread * (.6 + R() * .7), n * (.66 + R() * .2)]], d + 1); }); })(seeds, 0);
    return lv;
  }
  M.lungs = function (g, cx, cy, s, o) {
    o = o || {}; var AT = window.Atlas, mx = AT.mx, DK = AT.DK, W = S('g', { transform: 'translate(' + cx + ',' + cy + ') scale(' + s + ')' }, g), B = S('g', null, W), id = 'lg' + (++uid), film = o.fill === '#2b3438', scan = !!o.fill && !film, FL = S('g', { class: 'flat' }, B);
    [['R', DR], ['L', DL]].forEach(function (a) { var c = S('clipPath', { id: id + a[0] }, W); S('path', { d: a[1] }, c); });
    var both = S('clipPath', { id: id + 'B' }, W); S('path', { d: DR + DL }, both);
    var LB = { RUL: ['R', 'M-100,-100H0V-1L-100,-9Z'], RML: ['R', 'M-100,-9L0,-1V80L-38,72L-74,34Z'], RLL: ['R', 'M-100,-9L-74,34L-38,72L-20,100H-100Z'], LUL: ['L', 'M0,-100H100V-6L60,40L30,90H0Z'], LLL: ['L', 'M100,-6L60,40L30,90L30,110H100Z'], R: ['R', 'M-100,-100H0V110H-100Z'], L: ['L', 'M0,-100H100V110H0Z'], RT: ['R', 'M-100,-100H0V-46H-100Z'], LT: ['L', 'M0,-100H100V-46H0Z'], RB: ['R', 'M-100,28H0V110H-100Z'], LB: ['L', 'M0,28H100V110H0Z'] };
    var shade = {}, solid = {}, mid, line, SEG = [[-34, -47, -2.1, 13], [-36, -46, 3.35, 14], [-44, 9, 2.75, 15], [-45, 10, 1.7, 13], [-37, 28, 2.45, 16], [-36, 30, 1.65, 13], [42, -43, -1.05, 13], [43, -42, -.2, 14], [51, 6, .3, 13], [47, 34, .95, 15], [46, 34, .35, 14]];
    if (film) {   // 胸片：越密实越白
      var cp = S('clipPath', { id: id + 'F' }, W); S('rect', { x: -103, y: -108, width: 206, height: 207, rx: 2 }, cp);
      var X = S('g', { 'clip-path': 'url(#' + id + 'F)' }, FL), bg = S('linearGradient', { id: id + 'g', x1: 0, y1: 0, x2: 1, y2: 0 }, X); [[0, '#3c454a'], [.3, '#7d898e'], [.5, '#c3cccf'], [.62, '#a5b0b4'], [1, '#3c454a']].forEach(function (p) { S('stop', { offset: p[0], 'stop-color': p[1] }, bg); });
      S('rect', { x: -103, y: -108, width: 206, height: 207, fill: '#07090b' }, X);
      S('path', { d: 'M-110,-62 C-84,-80 -52,-90 -25,-97 L-19,-112 H19 L25,-97 C52,-90 84,-80 110,-62 V104 H-110 Z', fill: 'url(#' + id + 'g)', filter: AT.blur(3) }, X);
      S('path', { d: DR + DL, fill: '#12171a', filter: AT.blur(1.6) }, X); S('path', { d: DR + DL, fill: '#0b0f12', 'fill-opacity': .55, filter: AT.blur(6), transform: 'translate(0,-6)' }, X);
      var VT = S('g', { 'clip-path': 'url(#' + id + 'B)', fill: 'none', stroke: '#aebabf', 'stroke-linecap': 'round' }, X);
      bronchTree([[-15, -20, -2.2, 21], [-16, -14, 3.1, 20], [-16, -6, 2.4, 22], [-15, 0, 1.9, 24], [17, -24, -1, 21], [18, -18, -.2, 20], [24, -6, .5, 22], [30, 8, 1, 20]], 5, 21, .5).forEach(function (d, i) { S('path', { d: d, 'stroke-width': [3, 2, 1.3, .9, .6][i], 'stroke-opacity': [.34, .3, .26, .22, .18][i] }, VT); });
      shade.R = shade.L = S('g', null, X); mid = S('g', null, X);
      S('path', { d: 'M-12,-104 L-14,-44 C-17,-24 -27,-8 -31,18 C-33,42 -28,60 -16,70 L48,74 C60,68 62,50 53,32 C43,14 29,4 25,-10 C22,-24 28,-34 27,-46 C26,-57 17,-61 13,-68 L12,-104 Z', fill: '#d3dbde', 'fill-opacity': .74, filter: AT.blur(2.6) }, X);
      S('path', { d: 'M0,-108 V-48 M0,-48 L-13,-30 M0,-48 L15,-28', fill: 'none', stroke: '#15191c', 'stroke-width': 7, 'stroke-opacity': .34, filter: AT.blur(1.6) }, X);
      for (var v = 0; v < 13; v++) S('path', { d: 'M-8,' + (-98 + v * 15.5) + ' H8', stroke: '#fff', 'stroke-width': 1.1, 'stroke-opacity': .16, fill: 'none' }, X);
      var RB = S('g', { fill: 'none', 'stroke-linecap': 'round' }, X), rib = '', fr = '';
      for (var r = 0; r < 9; r++) { var ry = -80 + r * 17.5, rx = [62, 80, 92, 99, 102, 104, 105, 105, 104][r]; [-1, 1].forEach(function (k) { rib += 'M' + k * 9 + ',' + (ry + 6) + ' C' + k * rx * .34 + ',' + (ry - 9) + ' ' + k * rx * .82 + ',' + (ry - 6) + ' ' + k * rx + ',' + (ry + 24); if (r > 0 && r < 7) fr += 'M' + k * rx + ',' + (ry + 14) + ' C' + k * rx * .86 + ',' + (ry + 40) + ' ' + k * rx * .55 + ',' + (ry + 52) + ' ' + k * 34 + ',' + (ry + 58); }); }
      S('path', { d: rib, stroke: '#dfe7ea', 'stroke-width': 7.6, 'stroke-opacity': .17 }, RB); S('path', { d: rib, stroke: '#dfe7ea', 'stroke-width': 1, 'stroke-opacity': .25, transform: 'translate(0,3.6)' }, RB); S('path', { d: fr, stroke: '#dfe7ea', 'stroke-width': 7, 'stroke-opacity': .065 }, RB);
      S('path', { d: 'M-104,-74 C-78,-82 -46,-64 -10,-70 M104,-74 C78,-82 46,-64 10,-70', stroke: '#e6edef', 'stroke-width': 7.5, 'stroke-opacity': .24 }, RB);
    } else {
      var LC = scan ? o.fill : (o.fill || 'var(--lungf)');
      [['R', DR], ['L', DL]].forEach(function (a) { var q = solid[a[0]] = AT.solid(FL, a[1], LC, { ao: scan ? 14 : 24, aoo: .55, rim: scan ? 1.6 : 3, sw: 1.1, edge: scan ? o.edge : null }); shade[a[0]] = S('g', null); q.insertBefore(shade[a[0]], q.body.nextSibling); });
      mid = S('g', null, W);
      var TX = S('g', { 'clip-path': 'url(#' + id + 'B)' }, FL), Rn = M.rnd(17), i;
      if (scan) for (i = 0; i < 260; i++) S('circle', { cx: ((Rn() - .5) * 196).toFixed(1), cy: (-92 + Rn() * 184).toFixed(1), r: (1 + Rn() * 1.8).toFixed(1), fill: '#d9f0ff', 'fill-opacity': (.05 + Rn() * .16).toFixed(2) }, TX);
      else {
        // 小叶纹理：很淡的多边形网
        var hx = ''; for (var yy = -96, k = 0; yy < 98; yy += 10.4, k++) for (var xx = -100 + (k % 2) * 6; xx < 100; xx += 12) { var jx = (Rn() - .5) * 3.4, jy = (Rn() - .5) * 3; hx += 'M' + (xx + jx).toFixed(1) + ',' + (yy + jy).toFixed(1) + ' l6,3.4 l0,7 M' + (xx + 6 + jx).toFixed(1) + ',' + (yy + 3.4 + jy).toFixed(1) + ' l6,-3.4'; }
        S('path', { d: hx, fill: 'none', stroke: mx('var(--lungf)', 40, DK), 'stroke-width': .7, 'stroke-opacity': .2, 'stroke-linejoin': 'round' }, TX);
        if (o.fissure !== false) {   // 叶间裂：一道暗沟，下缘一线亮
          line = S('g', { 'clip-path': 'url(#' + id + 'B)' }, FL); var fd = 'M-98,-8 C-72,-10 -40,1 -10,-1 M-98,-6 C-90,12 -79,31 -64,48 C-54,60 -45,67 -36,74 M98,-4 C86,14 73,28 62,41 C51,54 41,61 30,66';
          AT.line(line, fd, mx('var(--lungf)', 24, DK), 4, .28).setAttribute('filter', AT.blur(1.6)); AT.line(line, fd, mx('var(--lungf)', 34, DK), 1.3, .85); AT.line(line, fd, mx('var(--lungf)', 40, '#fff'), .9, .5).setAttribute('transform', 'translate(.6,1.4)');
        }
        // 肺血管与支气管树
        var VG = S('g', { 'clip-path': 'url(#' + id + 'B)', fill: 'none', 'stroke-linecap': 'round' }, FL);
        [[3, 'var(--vein)', 3], [8, 'var(--blood)', -3]].forEach(function (c) { bronchTree([[-15, -26 + c[2], -2.25, 20], [-16, -18 + c[2], 3.05, 19], [-15, -8 + c[2], 2.35, 21], [-14, 0 + c[2], 1.85, 22], [17, -28 + c[2], -.95, 20], [18, -20 + c[2], -.1, 19], [24, -8 + c[2], .55, 21], [32, 6 + c[2], 1.05, 18]], 4, c[0], .55).forEach(function (d, i) { S('path', { d: d, stroke: c[1], 'stroke-width': [2.4, 1.6, 1, .65][i], 'stroke-opacity': [.42, .36, .3, .24][i] }, VG); }); });
        var CT = 'var(--cart)', TW = S('g', { class: 'flat' }, W), lv = bronchTree(SEG, 4, 5, .52);
        [3, 2, 1, 0].forEach(function (i) { var w = [2.7, 1.9, 1.3, .9][i], C2 = S('g', { 'clip-path': 'url(#' + id + 'B)' }, TW); AT.line(C2, lv[i], mx(CT, 42, DK), w + 1, [.75, .65, .55, .45][i]); AT.line(C2, lv[i], CT, w, [.95, .85, .75, .65][i]); });
        AT.tube(TW, 'M-15,-31 C-22,-38 -28,-43 -35,-47', 4.6, CT); AT.tube(TW, 'M-25,-16 C-32,-8 -38,0 -44,9', 4.4, CT); AT.tube(TW, 'M-25,-16 C-29,-2 -33,14 -37,29', 4.4, CT); AT.tube(TW, 'M21,-21 C28,-29 35,-37 42,-43', 4.6, CT); AT.tube(TW, 'M28,-10 C36,-6 44,0 51,6', 4, CT); AT.tube(TW, 'M29,-9 C36,4 42,19 47,34', 4.4, CT);
        AT.tube(TW, 'M0,-50 C-5,-38 -15,-28 -26,-15', 8, CT); AT.tube(TW, 'M0,-50 C6,-36 17,-22 30,-8', 7.2, CT); AT.tube(TW, 'M0,-113 V-46', 11.5, CT, { ends: [1, 0] });
        var rg = ''; for (i = 0; i < 10; i++) rg += 'M-5.2,' + (-107 + i * 6) + ' Q0,' + (-103.6 + i * 6) + ' 5.2,' + (-107 + i * 6);
        AT.line(TW, rg, mx(CT, 40, DK), 1.2, .5).setAttribute('transform', 'translate(0,1.9)'); AT.line(TW, rg, mx(CT, 45, '#fff'), 2.2, .6);
        AT.line(TW, 'M-8.6,-33 l5,3.4 M-13,-28.600 l5,3.6 M-17.600,-23.400 l5,3.6 M9,-33.400 l-4.600,3.8 M14,-28 l-4.600,3.8 M19,-22 l-4.600,3.8'.replace(/(\.\d)00/g, '$1'), mx(CT, 45, '#fff'), 1.5, .5);
      }
    }
    var over = S('g', film ? { 'clip-path': 'url(#' + id + 'F)' } : null, W);
    var PT = { trachea: [0, -84], carina: [0, -44], RUL: [-46, -48], RML: [-36, 30], RLL: [-66, 46], LUL: [46, -40], LLL: [66, 46], RT: [-42, -70], LT: [42, -70], Rhil: [-24, -18], Lhil: [28, -10], Rcpa: [-80, 70], Lcpa: [80, 72], Rbase: [-52, 58], Lbase: [58, 62], heart: [14, 38], Rlat: [-82, 12], Llat: [82, 12] };
    var api = { g: W, body: B, over: over, clipR: 'url(#' + id + 'R)', clipL: 'url(#' + id + 'L)' };
    api.at = function (n) { var a = PT[n] || n; return [cx + a[0] * s, cy + a[1] * s]; };
    api.lobe = function (n, c, op) { return S('path', { d: LB[n][1], fill: c || C.red, 'fill-opacity': op == null ? .55 : op, 'clip-path': 'url(#' + id + LB[n][0] + ')', filter: film ? AT.blur(1) : null }, shade[LB[n][0]]); };
    // 结节、空洞、斑片：在局部坐标画
    api.spot = function (n, kind, p) {
      p = p || {}; var a = PT[n] || n, x = a[0] + (p.dx || 0), y = a[1] + (p.dy || 0), r = p.r || 9, G2 = S('g', { class: 'flat' }, over), c = p.color || C.red, R = M.rnd(p.seed || 9), i;
      function blob(k, sd) { var q = M.rnd(sd), pts = []; for (var j = 0; j < 11; j++) { var an = j / 11 * 6.283, rr = r * k * (.9 + q() * .22); pts.push([x + Math.cos(an) * rr, y + Math.sin(an) * rr]); } return Sh.smooth(pts, true, .9); }
      if (kind === 'node') S('path', { d: blob(1, 4 + Math.round(x + 200)), fill: AT.grad(c), 'fill-opacity': Math.max(.86, p.op || 0), stroke: mx(c, 50, DK), 'stroke-width': .9, style: 'filter:' + AT.inner(5) }, G2);
      else if (kind === 'cav') { S('path', { d: blob(1.04, 3), fill: AT.grad(c), 'fill-opacity': .9, stroke: mx(c, 50, DK), 'stroke-width': .9, style: 'filter:' + AT.inner(5) }, G2); S('path', { d: blob(.6, 6), fill: film ? '#0a0d0f' : mx(c, 26, DK), stroke: mx(c, 60, DK), 'stroke-width': .8 }, G2); if (p.fluid) S('path', { d: 'M' + (x - r * .56) + ',' + (y + 1) + 'H' + (x + r * .56) + 'A' + r * .57 + ',' + r * .57 + ' 0 0 1 ' + (x - r * .56) + ',' + (y + 1) + 'Z', fill: C.amber, 'fill-opacity': .95 }, G2); }
      else if (kind === 'patch') for (i = 0; i < (p.n || 9); i++) S('circle', { cx: x + (R() - .5) * r * 2.4, cy: y + (R() - .5) * r * 2.4, r: 2.4 + R() * 3.8, fill: c, 'fill-opacity': .5, filter: AT.blur(.8) }, G2);
      else if (kind === 'miliary') { ['R', 'L'].forEach(function (sd) { var MG = S('g', { 'clip-path': 'url(#' + id + sd + ')' }, G2), sg = sd === 'R' ? -1 : 1; for (i = 0; i < 90; i++) S('circle', { cx: sg * (10 + R() * 80), cy: -84 + R() * 162, r: 1.35, fill: c, 'fill-opacity': .88 }, MG); }); }
      return G2;
    };
    // 胸腔积液：side 'R'|'L'，lv 液面高度（局部 y）；外高内低的弧形液面
    api.fluid = function (side, lv, c) {
      var sg = side === 'R' ? -1 : 1, d = 'M' + sg * 100 + ',' + (lv - 34) + 'Q' + sg * 70 + ',' + (lv + 8) + ' ' + sg * 8 + ',' + (lv + 10) + 'V110H' + sg * 100 + 'Z';
      return S('path', { d: d, fill: c || C.blue, 'fill-opacity': film ? .8 : .62, 'clip-path': 'url(#' + id + side + ')', filter: film ? AT.blur(1.4) : null }, film ? mid : over);
    };
    // 气胸：肺向肺门压缩 k=0..1，返回可更新的对象
    api.ptx = function (side) {
      var sg = side === 'R' ? -1 : 1, hx = sg * 22, hy = -10, D = side === 'R' ? DR : DL, G2 = S('g', { class: 'flat' }, mid);
      var air = S('path', { d: D, fill: film ? '#050708' : 'var(--cavity)', stroke: film ? 'none' : mx('var(--lungf)', 55, DK), 'stroke-width': 1.4 }, G2), lung = S('path', { d: D, fill: film ? '#59666c' : AT.grad(mx('var(--lungf)', 86, DK)), stroke: film ? '#eef3f5' : mx('var(--lungf)', 45, DK), 'stroke-width': film ? 1.8 : 1.4, style: 'filter:' + AT.inner(9) }, G2);
      return { g: G2, air: air, lung: lung, set: function (k) { var z = 1 - .62 * k; lung.setAttribute('transform', 'translate(' + hx * (1 - z) + ',' + hy * (1 - z) + ') scale(' + z + ')'); } };
    };
    api.breathe = function (t, p) { var k = 1 + .028 * Math.sin(t / (p || 3400) * 6.283); B.setAttribute('transform', 'scale(' + (1 + (k - 1) * .7).toFixed(4) + ',' + k.toFixed(4) + ')'); };
    return api;
  };

    return M; })();
  function dLung(g, q) {
    K.title(g, '肺弥漫性出血型：数小时至 24 小时走完三期', '第 10 版 p248–249');
    var L = S('g', null, g), cx = 210, cy = 280;
    var LU = PLM.lungs(L, cx, cy + 6, 1.48, {}), sp = ['clipR', 'clipL'].map(function (k) { return S('g', { 'clip-path': LU[k], class: 'flat' }, LU.over); }), dots = [];
    var R = (function () { var s = 7; return function () { s = (s * 16807) % 2147483647; return (s - 1) / 2147483646; }; })();
    for (var i = 0; i < 140; i++) {
      var side = i % 2 ? 1 : -1, x = side * (20 + R() * 74), y = -84 + R() * 166, z = 3 + R() * 5.4, dg = S('g', { opacity: 0 }, sp[i % 2]);
      S('path', { d: plBlob(x, y, z * 1.5, 17 + i, 9, .86), fill: '#a01418', 'fill-opacity': .42, filter: window.Atlas.blur(1.6) }, dg); S('path', { d: plBlob(x, y, z * .92, 31 + i, 9, .86), fill: '#7d0b12', 'fill-opacity': .74 }, dg); dots.push(dg);
    }
    K.text(g, cx, 470, '非破裂性、弥漫性肺毛细血管漏出性出血', { size: 13.5, bold: true, anchor: 'middle', color: C.red });
    var vs = S('g', null, g);
    var hr = K.text(vs, 40, 80, '', { size: 14, bold: true, color: C.red }), rr = K.text(vs, 40, 102, '', { size: 14, bold: true, color: C.amber });
    var card = S('g', null, g), cur = -1;
    var tx = K.card(g, 440, 330, 496, 0, '抢救要点（简答考过）', ['绝对卧床、就地抢救，避免搬动；吸氧，保持气道通畅', '及早镇静：异丙嗪、氯丙嗪、地西泮，必要时哌替啶', '氢化可的松缓慢静注，严重者 1000–2000 mg/d', '青霉素杀菌，注意赫氏反应诱发肺弥漫性出血', '酌用强心药；慎用升压药和高渗溶液，补液不宜过快过多'], { color: C.green, size: 13, gap: 3 });
    q.show(tx.g, 9000);
    q.tick = function (t) {
      var u = Math.min(1, t / 8000), k = u < 0.34 ? 0 : u < 0.7 ? 1 : 2;
      var n = Math.floor(Math.pow(u, 1.3) * dots.length);
      dots.forEach(function (d, j) { d.setAttribute('opacity', j < n ? 1 : 0); });
      hr.textContent = '心率 ' + Math.round(100 + u * 60) + ' 次/分'; rr.textContent = '呼吸 ' + Math.round(26 + u * 24) + ' 次/分';
      if (k !== cur) { cur = k; card.innerHTML = ''; K.card(card, 440, 64, 496, 0, LS[k][0], LS[k][2], { color: LS[k][1], size: 13.5 }); }
    };
  }

  /* ---------- 5 赫氏反应 ---------- */
  function dHerx(g, q) {
    K.title(g, '赫氏反应：青霉素杀死大量钩体后的“加重反应”', '第 10 版 p250');
    var ch = K.chart(g, { x: 70, y: 90, w: 470, h: 240, x0: 0, x1: 6, y0: 36, y1: 41, grid: true, yticks: [[37, '37'], [39, '39'], [41, '41']], ylabel: '体温 ℃',
      xticks: [[0, '首剂'], [1, '1 h'], [2, '2 h'], [4, '4 h'], [6, '6 h']],
      bands: [{ from: 0.5, to: 4, label: '多在首剂后 0.5–4 h 发生', color: C.red }],
      series: [{ pts: [[0, 38.6], [0.6, 38.6], [1.0, 40.6], [1.4, 40.8], [1.8, 39.6], [2.4, 37.4], [3, 37.6], [4, 38.0], [6, 37.8]], color: C.red, width: 3.2, k: 0.6 }] });
    var lab = K.text(g, ch.X(1.6), ch.Y(40.3), '寒战高热、症状加重，持续 30 分钟至 1 小时', { size: 13, bold: true, color: C.red, cls: 'halo' });
    var lab2 = K.text(g, ch.X(2.4), ch.Y(37.0), '部分体温骤降、四肢厥冷', { size: 12.5, bold: true, color: C.blue, cls: 'halo' });
    q.show(lab, 2600); q.show(lab2, 3400);
    // 钩体被杀灭 → 释放毒素
    var box = S('g', null, g), bx = 590, by = 80;
    S('rect', { x: bx, y: by, width: 346, height: 170, rx: 12, class: 'pc' }, box);
    var sps = [], tox = [];
    for (var i = 0; i < 8; i++) sps.push(K.bug(box, bx + 40 + (i % 4) * 80, by + 50 + Math.floor(i / 4) * 60, 'spiro', { color: SP }));
    for (i = 0; i < 40; i++) tox.push(S('circle', { cx: bx + 30 + (i * 37) % 290, cy: by + 30 + (i * 53) % 120, r: 2.6, fill: C.deep, opacity: 0 }, box));
    var pen = K.pill(g, bx + 173, by + 196, '青霉素 → 大量钩体裂解 → 释放毒素', { color: C.purple, anchor: 'middle', size: 13 });
    var d = K.card(g, 590, 300, 346, 0, '名词解释·赫氏反应', '用青霉素等杀菌药治疗钩体病（或梅毒）后，大量病原体被杀灭释放毒素，0.5–4 小时内突发寒战、高热、头痛、全身痛，心率呼吸加快、原有症状加重，少数体温骤降、四肢厥冷，甚至诱发肺弥漫性出血；一般持续 30 分钟至 1 小时', { color: C.red, size: 13 });
    var t = K.card(g, 70, 380, 470, 0, '预防与处理', ['青霉素剂量大时更容易发生：国内常用 40 万 U/次，每 6–8 小时肌注', '一旦发生：尽快用镇静剂，静滴氢化可的松', '其他钩体敏感抗菌药也可引起'], { color: C.green, size: 13.5, gap: 4 });
    q.show(d.g, 5200); q.show(t.g, 6400);
    q.tick = function (tt) {
      ch.to(Math.min(6, tt / 4000 * 6), false);
      var kill = Math.min(1, Math.max(0, (tt - 700) / 1200));
      sps.forEach(function (s, j) { s.setAttribute('opacity', (1 - kill).toFixed(2)); });
      tox.forEach(function (c, j) { var a = Math.min(1, kill * 1.4 - j / 60); c.setAttribute('opacity', Math.max(0, a).toFixed(2)); c.setAttribute('cy', (by + 30 + (j * 53) % 120 + Math.sin(tt / 400 + j) * 4).toFixed(1)); });
    };
  }

  /* ---------- 6 后期：后发症 ---------- */
  function dLate(g, q) {
    K.title(g, '后期（第 10 天以后）：后发症，多与变态反应有关', '第 10 版 p249');
    var ch = K.chart(g, { x: 70, y: 86, w: 520, h: 170, x0: 0, x1: 30, y0: 36, y1: 41, yticks: [[37, '37'], [39, '39']], ylabel: '体温 ℃', grid: true,
      xticks: [[0, '0'], [7, '7'], [10, '10 天'], [20, '20'], [30, '30 天']],
      bands: [{ from: 0, to: 3, label: '早期', color: C.amber }, { from: 3, to: 10, label: '中期', color: C.red }, { from: 10, to: 30, label: '后期', color: C.green }],
      series: [{ pts: [[0, 37.2], [1, 39.2], [3, 39.3], [6, 39], [8, 37.4], [10, 36.9], [11.5, 37.0], [12.5, 38.1], [14, 38.0], [15, 37.0], [30, 36.8]], color: C.red, width: 3 }] });
    var hb = K.text(g, ch.X(13.2), ch.Y(38.5), '后发热', { size: 13.5, bold: true, color: C.amber, cls: 'halo' });
    q.show(hb, 3200);
    var L = [
      ['后发热', '热退后 1–5 天再发热，38℃ 左右，1–3 天自退；与青霉素剂量、疗程无关（迟发型变态反应），不需抗生素', C.amber],
      ['眼后发症', '多见于波摩那群；热退后 1 周至 1 个月：葡萄膜炎、虹膜睫状体炎最常见 → 阿托品扩瞳，必要时激素', C.blue],
      ['反应性脑膜炎', '与后发热同时出现脑膜炎表现，脑脊液钩体培养阴性，预后良好', C.purple],
      ['闭塞性脑动脉炎', '病后半个月至 5 个月：偏瘫、失语、反复短暂肢体瘫痪；造影见脑基底部多发动脉狭窄 → 大剂量青霉素 + 激素', C.deep]
    ];
    var x0 = 610, y = 70;
    L.forEach(function (l, i) { var c = K.card(g, x0, y, 326, 0, l[0], l[1], { color: l[2], size: 13 }); q.show(c.g, 1000 + i * 1300); y = c.bottom + 8; });
    var stage = K.card(g, 70, 300, 520, 0, '三期一览', ['早期（1–3 天）：钩体血症，三症状三体征', '中期（3–10 天）：器官损伤，五型', '后期（10 天后）：多数痊愈，少数出现后发症'], { color: C.green, size: 13.5, gap: 4 });
    q.show(stage.g, 600);
    q.tick = function (t) { ch.to(t / 3000 * 30, false); };
  }

  /* ---------- 7 诊断 ---------- */
  function dDx(g, q) {
    K.title(g, '诊断：流行病学 + 临床 + 病原或血清学', '第 10 版 p249–250');
    var a = K.card(g, 24, 56, 448, 0, '诊断三条', ['流行区、流行季节，28 天内接触疫水或病畜', '急起发热、全身酸痛、腓肠肌压痛、腹股沟淋巴结肿大；或伴肺出血、黄疸、肾损害、脑膜脑炎；或青霉素治疗中出现赫氏反应', '特异性血清学或病原学检查阳性可确诊'], { color: C.blue, size: 13.5, gap: 5 });
    var b = K.card(g, 488, 56, 448, 0, '实验室', ['显微凝集试验（MAT）：最常用；病后 1 周阳性，15–20 天高峰；单次效价 ≥1:400 或双份血清 4 倍升高', 'ELISA 测 IgM：敏感特异，可测脑脊液', '血培养：1 周内取血，柯氏培养基 28℃ 1–8 周，阳性率 20%–70%', 'PCR 早期诊断；暗视野：第 1 周血、第 2 周尿', '血象：白细胞轻度升高或正常；约 2/3 有轻度蛋白尿'], { color: C.purple, size: 13, gap: 4 });
    var by = K.equalize([a, b]);
    var gr = K.grid(g, {
      x: 24, y: by + 14, cols: [170, 742], rh: 34, hh: 30, size: 13,
      head: ['临床型', '需要鉴别'],
      rows: [['流感伤寒型', '上呼吸道感染、流感、伤寒、败血症'], ['肺出血型', '肺结核咯血、大叶性肺炎'], ['黄疸出血型', '急性黄疸型病毒性肝炎、肾综合征出血热、急性溶血性贫血'], ['脑膜脑炎型', '病毒性脑膜脑炎、化脓性脑膜炎、结核性脑膜炎'], ['肾衰竭型', '急性肾炎、肾综合征出血热']]
    });
    q.show(a.g, 300); q.show(b.g, 1500); q.show(gr.g, 3000);
  }

  /* ---------- 8 治疗与预防 ---------- */
  function dTx(g, q) {
    K.title(g, '治疗：三早一就；杀灭病原是关键', '第 10 版 p250–251');
    var a = K.card(g, 24, 56, 448, 0, '病原治疗（疗程一般 7 天）', ['轻症口服：多西环素、阿莫西林、氨苄西林或阿奇霉素', '重症静脉：青霉素、头孢曲松或头孢噻肟', '青霉素国内常用 40 万 U/次，每 6–8 小时肌注，7 天或至热退后 3 天', '首剂后 0.5–4 小时警惕赫氏反应'], { color: C.red, size: 13.5, gap: 5 });
    var b = K.card(g, 488, 56, 448, 0, '对症治疗', ['较重者常规镇静：异丙嗪、氯丙嗪、地西泮、苯巴比妥，必要时哌替啶', '赫氏反应：镇静 + 静滴氢化可的松', '肺弥漫性出血型：及早镇静 + 氢化可的松（重者 1000–2000 mg/d），酌用强心；慎用升压药和高渗液，补液不宜过快过多', '黄疸出血型：护肝、解毒、止血；肾衰竭按急性肾衰竭处理'], { color: C.amber, size: 13.5, gap: 5 });
    var by = K.equalize([a, b]);
    var c = K.card(g, 24, by + 12, 912, 0, '预防', ['灭鼠；圈猪积肥，粪尿不入水沟稻田；拴养家犬', '收割前 1 周放干稻田积水；不在池沼、水沟捕鱼游泳；穿长筒胶靴、戴胶皮手套', '流行前 1 个月（4 月底、5 月初）接种多价灭活钩体菌苗，免疫力约 1 年', '短期进入疫区者服多西环素 0.2 g/周；疑似已感染者青霉素 80 万–120 万 U/d 肌注 2–3 天'], { color: C.green, size: 13.5, gap: 4 });
    q.show(a.g, 300); q.show(b.g, 1600); q.show(c.g, 3200);
  }

  var HTML = {
    src: '<h2>流行病学（p246–247）</h2><ul><li>传染源：<b>鼠类和猪</b>为主要储存宿主和传染源；鼠 → 南方稻田型（黄疸出血群）；猪 → 北方洪水型、雨水型（波摩那群）；犬 → 雨水型（犬群）</li><li>人尿为酸性，人作为传染源意义不大</li><li>传播：<b>直接接触疫水</b>（皮肤、尤其破损处和黏膜）是主要方式；也可经消化道、咬伤</li><li>夏秋季 6～10 月；青壮年男性，农民、渔民、屠宰工、矿工；感染后同型免疫较强</li></ul>',
    early: '<h2>早期（钩体血症期，1～3 天）</h2><ul><li><b>三症状</b>：发热（39℃ 左右，多稽留热，约 7 天）、头痛身痛（全身酸痛）、全身乏力（腿软明显）</li><li><b>三体征</b>：眼结膜充血（第 1 天即可出现，可结膜下出血）、腓肠肌压痛（特征性）、浅表淋巴结肿大（腹股沟、腋窝，有压痛，不化脓）</li><li>其他：咽痛充血、软腭出血点、恶心呕吐、肝脾轻度大</li></ul><div class="box tip"><b class="t">口诀</b>寒热酸痛一身乏，眼红腿痛淋结大。</div>',
    types: '<h2>中期（器官损伤期，3～10 天）五型</h2><ol><li><b>流感伤寒型</b>：最多见，轻型，无明显器官损害</li><li><b>肺出血型</b>：普通型（血痰、少许啰音）与<b>肺弥漫性出血型</b>（近年无黄疸型钩体病的常见死因）</li><li><b>黄疸出血型（Weil 病）</b>：病程 4～8 天出现进行性黄疸、出血、肾损害；黄疸第 10 天左右达高峰；<b>肾衰竭是主要死因</b>（60%～70%）</li><li><b>肾衰竭型</b>：单纯型少见</li><li><b>脑膜脑炎型</b>：脑膜炎 + 脑炎表现，可脑疝、呼吸衰竭；脑脊液白细胞多 &lt;500，淋巴为主</li></ol><div class="box tip"><b class="t">简答“钩体病的分型和临床表现”</b>2025-06 考过：先写早期三症三征，再写中期五型，最后写后期后发症。</div>',
    lung: '<h2>肺弥漫性出血型</h2><p>在渐进性变化基础上突然恶化；病理为非破裂性、弥漫性肺毛细血管漏出性出血。</p><ol><li><b>先兆期</b>：气促、心慌、烦躁，呼吸心率进行性增快，散在增多的湿啰音，可有血痰；X 线散在点片影。此期可逆</li><li><b>出血期</b>：面色极度苍白或青灰、发绀、窒息感，双肺满布湿啰音，咯血；X 线广泛点片影或大片融合</li><li><b>垂危期</b>：1～3 小时内迅速加重，昏迷、呼吸不规则、高度发绀，口鼻涌出不凝泡沫状血液，窒息死亡</li></ol><p>三期演变短则数小时、长则 24 小时。</p><h3>治疗原则（2025-01 简答）</h3><ul><li>绝对卧床、就地抢救，吸氧</li><li>及早镇静（异丙嗪、氯丙嗪等）</li><li>氢化可的松缓慢静注，严重者 1000～2000 mg/d</li><li>青霉素病原治疗，警惕赫氏反应</li><li>酌用强心药；慎用升压药和高渗液，补液不宜过快过多</li></ul>',
    herx: '<h2>赫氏反应（Herxheimer reaction）</h2><div class="box tip"><b class="t">名词解释</b>青霉素等杀菌药治疗钩体病（或梅毒）后，大量病原体被杀灭释放毒素所致的加重反应：首剂后 0.5～4 小时突然寒战、高热、头痛、全身痛，心率呼吸加快，原有症状加重，部分体温骤降、四肢厥冷，一般持续 30 分钟至 1 小时，少数可诱发肺弥漫性出血。</div><ul><li>青霉素剂量较大时更易发生</li><li>处理：尽快用镇静剂，静滴氢化可的松</li></ul>',
    late: '<h2>后期（后发症期）</h2><ul><li><b>后发热</b>：热退后 1～5 天，38℃ 左右，1～3 天自退；与青霉素剂量疗程无关，迟发型变态反应；对症即可</li><li><b>眼后发症</b>：多见于波摩那群，热退后 1 周至 1 个月；葡萄膜炎、虹膜睫状体炎 → 阿托品或去氧肾上腺素扩瞳，必要时激素</li><li><b>反应性脑膜炎</b>：脑脊液培养阴性，预后好</li><li><b>闭塞性脑动脉炎</b>：病后半个月至 5 个月，偏瘫、失语；脑基底部多发动脉狭窄 → 大剂量青霉素 + 激素 + 扩血管</li></ul>',
    dx: '<h2>诊断（p249–250）</h2><ul><li>流行病学：28 天内接触疫水或病畜</li><li>临床：发热、全身酸痛、腓肠肌压痛、腹股沟淋巴结肿大，或各型器官损害，或治疗中出现赫氏反应</li><li><b>MAT</b>：最常用，1 周后阳性，15～20 天高峰；≥1:400 或 4 倍升高</li><li>ELISA IgM；血培养（1 周内，柯氏培养基，28℃）；PCR；暗视野（第 1 周血、第 2 周尿）</li></ul>',
    tx: '<h2>治疗与预防</h2><p>治疗原则“三早一就”：早发现、早诊断、早治疗、就近治疗。</p><ul><li>病原治疗是关键：轻症口服多西环素、阿莫西林、氨苄西林、阿奇霉素；重症青霉素、头孢曲松、头孢噻肟静脉，疗程 7 天</li><li>青霉素国内 40 万 U/次 q6～8h 肌注，7 天或热退后 3 天；首剂后警惕赫氏反应</li><li>青霉素过敏：多西环素等</li><li>预防：灭鼠、管猪犬，放干稻田水，个人防护，流行前 1 个月接种菌苗，多西环素 0.2 g/周预防</li></ul>'
  };
  var TABLE = '<h2>钩体病三期</h2><div class="tw"><table><tr><th>分期</th><th>时间</th><th>要点</th></tr><tr><td>早期（钩体血症期）</td><td>1～3 天</td><td>三症状（寒热、酸痛、乏力）+ 三体征（结膜充血、腓肠肌压痛、淋巴结肿大）</td></tr><tr><td>中期（器官损伤期）</td><td>3～10 天</td><td>流感伤寒型、肺出血型、黄疸出血型、肾衰竭型、脑膜脑炎型</td></tr><tr><td>后期（后发症期）</td><td>10 天后</td><td>后发热、眼后发症、反应性脑膜炎、闭塞性脑动脉炎</td></tr></table></div>';
  var ITEMS = [
    { id: 'src', name: '传染源与传播：疫水与皮肤', short: '传染源', group: '流行病学', cap: '鼠（稻田型）、猪（洪水型、雨水型）；接触疫水经皮肤黏膜感染；夏秋季，农民渔民', tourMs: 7000, draw: dSrc },
    { id: 'early', name: '早期：三症状、三体征', short: '早期三症三征', group: '临床', cap: '寒热、酸痛、一身乏；眼结膜充血、腓肠肌压痛、腹股沟淋巴结肿大', tourMs: 9000, draw: dEarly },
    { id: 'types', name: '中期五型', short: '中期五型', group: '临床', cap: '流感伤寒型最多见；肺出血型（弥漫性出血型常见死因）；黄疸出血型肾衰竭致死；肾衰竭型；脑膜脑炎型', tourMs: 8000, draw: dTypes },
    { id: 'lung', name: '肺弥漫性出血型：先兆期、出血期、垂危期', short: '肺出血型', group: '临床', cap: '呼吸心率进行性增快、啰音增多 → 咯血、发绀 → 口鼻涌血窒息；镇静 + 氢化可的松，慎用升压药', tourMs: 11000, draw: dLung },
    { id: 'herx', name: '赫氏反应', short: '赫氏反应', group: '治疗', cap: '青霉素首剂后 0.5–4 h 寒战高热、症状加重，持续 30 min–1 h；镇静 + 氢化可的松', tourMs: 8500, draw: dHerx },
    { id: 'late', name: '后期：后发症', short: '后发症', group: '临床', cap: '后发热、眼后发症（葡萄膜炎）、反应性脑膜炎、闭塞性脑动脉炎', tourMs: 7500, draw: dLate },
    { id: 'dx', name: '诊断与鉴别', short: '诊断', group: '诊断', cap: '28 天内疫水接触 + 临床 + MAT（≥1:400 或 4 倍升高）/培养/PCR', tourMs: 6000, draw: dDx },
    { id: 'tx', name: '治疗与预防', short: '治疗预防', group: '治疗', cap: '三早一就；青霉素 40 万 U q6–8h 肌注 7 天，警惕赫氏反应；灭鼠、防护、菌苗', tourMs: 6000, draw: dTx }
  ];
  ITEMS.forEach(function (it) { it.html = HTML[it.id]; });

  var QUIZ = [
    { q: '钩体病的主要传播方式是', o: ['呼吸道飞沫', '蚊虫叮咬', '皮肤黏膜接触疫水', '输血', '性接触'], a: 2, why: '带菌动物排尿污染水，人经皮肤（尤其破损处）和黏膜接触疫水感染。', id: 'src' },
    { q: '我国南方稻田型钩体病的主要传染源是', o: ['猪', '鼠类', '犬', '牛', '患者'], a: 1, why: '鼠类（黄疸出血群）；北方洪水型、雨水型以猪为主（波摩那群）。', id: 'src' },
    { q: '钩体病早期最具特征性的体征是', o: ['玫瑰疹', '腓肠肌压痛', '焦痂', '瘀点瘀斑', '肝掌'], a: 1, why: '三体征：眼结膜充血、腓肠肌压痛、淋巴结肿大；腓肠肌压痛有一定特征性。', id: 'early' },
    { q: '钩体病最常见的临床类型是', o: ['肺出血型', '黄疸出血型', '流感伤寒型', '肾衰竭型', '脑膜脑炎型'], a: 2, why: '流感伤寒型最多见、最轻。', id: 'types' },
    { q: '钩体病黄疸出血型的主要死亡原因是', o: ['肝性脑病', '肾衰竭', '消化道出血', '肺弥漫性出血', '心肌炎'], a: 1, why: '肾衰竭占死亡病例的 60%–70%。', id: 'types' },
    { q: '近年无黄疸型钩体病的常见死因是', o: ['肾衰竭', '肺弥漫性出血', '脑疝', '心力衰竭', '休克'], a: 1, why: '肺弥漫性出血型：先兆期 → 出血期 → 垂危期，可在数小时内死亡。', id: 'lung' },
    { q: '钩体病肺弥漫性出血型的治疗，错误的是', o: ['及早使用镇静剂', '氢化可的松缓慢静注', '大量快速补液和升压药', '青霉素抗菌', '必要时强心'], a: 2, why: '慎用升压药和高渗溶液，补液不宜过快过多，以免加重出血。', id: 'lung' },
    { q: '治疗钩体病的首选药物是', o: ['黄连素', '林可霉素', '沙星类', '青霉素', '庆大霉素'], a: 3, why: '原题干扰项：黄连素、林可霉素、沙星类；首选青霉素，过敏者用多西环素。', id: 'tx', src: '2024-01 仁济原题' },
    { q: '赫氏反应多发生在青霉素首剂后', o: ['5 分钟内', '0.5–4 小时', '12 小时', '24 小时', '1 周'], a: 1, why: '由大量钩体被杀灭释放毒素所致，持续 30 分钟至 1 小时，可诱发肺弥漫性出血。', id: 'herx' },
    { q: '赫氏反应的处理是', o: ['加大青霉素剂量', '立即停所有抗菌药', '镇静 + 静滴氢化可的松', '大量补液', '使用肾上腺素'], a: 2, why: '尽快使用镇静剂并静滴氢化可的松。', id: 'herx' },
    { q: '钩体病热退后 1–5 天再出现 38℃ 左右发热、1–3 天自退，称为', o: ['再燃', '复发', '后发热', '赫氏反应', '重复感染'], a: 2, why: '后发热与迟发型变态反应有关，不需抗生素。', id: 'late' },
    { q: '国内最常用的钩体血清学诊断方法是', o: ['肥达反应', '外斐反应', '显微凝集试验', '补体结合试验', '鲎试验'], a: 2, why: 'MAT 病后 1 周阳性，15–20 天高峰；≥1:400 或 4 倍升高有诊断意义。', id: 'dx' }
  ];

  K.page({
    title: '钩端螺旋体病图解',
    sub: '鼠猪与疫水，早期三症状三体征，中期五型，肺弥漫性出血型三期，赫氏反应，后发症，MAT 诊断，青霉素与预防',
    items: ITEMS, quiz: QUIZ, table: TABLE, tableName: '三期总表'
  });
})();
