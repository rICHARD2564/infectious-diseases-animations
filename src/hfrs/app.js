/* 肾综合征出血热图解：按人卫《传染病学》第 10 版第三章第十二节（p119–129）整理 */
(function () {
  'use strict';
  var Sh = window.Shell, S = Sh.S, T = Sh.T, K = window.Kit, C = K.C;

  /* ---------- 1 汉坦病毒、鼠与传播 ---------- */
  function dSrc(g, q) {
    K.title(g, '汉坦病毒：鼠是传染源，主要经呼吸道吸入', '第 10 版 p119–120');
    var r1 = K.card(g, 24, 60, 300, 0, '野鼠型（姬鼠型）', ['汉滩病毒（HTNV）→ 重型', '黑线姬鼠、大林姬鼠', '农作物区、林区，散发为主', '秋末和冬季，部分地区 6–7 月小高峰'], { color: C.red, size: 13.5, gap: 4 });
    var r2 = K.card(g, 24, 230, 300, 0, '家鼠型', ['汉城病毒（SEOV）→ 轻型', '褐家鼠、实验大白鼠', '城镇和近郊，暴发为主', '3–5 月'], { color: C.amber, size: 13.5, gap: 4 });
    q.show(r1.g, 300); q.show(r2.g, 1100);
    var rat = K.icon(g, 430, 250, '🐀', 64);
    var P = K.person(g, 880, 120, 0.9, {});
    q.show(rat, 1800); q.show(P.g, 1800);
    var aer = K.flow(g, 'M470,226 C580,140 700,140 868,150', 10, { color: '#a7a29a', r: 3.5, period: 2600, fade: true });
    var routes = [
      ['① 呼吸道：排泄物形成尘埃或气溶胶吸入（主要）', 196, C.red],
      ['② 消化道：污染的水和食物', 222, C.amber],
      ['③ 接触：黏膜、破损皮肤接触鼠的尿粪血', 248, C.purple],
      ['④ 母婴：经胎盘（虫媒仅在动物实验证实）', 274, C.mut]
    ].map(function (r) { return K.text(g, 482, r[1] + 80, r[0], { size: 13.5, bold: r[2] === C.red, color: r[2] }); });
    q.seq(routes, 2600, 700);
    var hm = K.card(g, 470, 384, 350, 0, '人群与免疫', ['人群普遍易感，男性青壮年为主；我国疫情最严重', '患者作为传染源引起水平传播的可能性小', '病后对同型病毒有稳定持久免疫，二次发病极罕见'], { color: C.blue, size: 13.5, gap: 4 });
    q.show(hm.g, 5600);
    q.tick = function (t) { aer.on = t > 2200; aer.tick(t); };
  }

  /* ---------- 2 发病机制 ---------- */
  /* ---------- 小血管纵切：内皮细胞、红细胞；o.gap 列出受损、收缩的内皮 ---------- */
  function plVessel(g, x, y, w, h, o) {
    o = o || {}; var A = window.Atlas, mx = A.mx, DK = A.DK, G = S('g', { class: 'flat' }, g), sd = 23, i, r = h / 2; function R() { sd = (sd * 16807) % 2147483647; return sd / 2147483647; } R();
    var d = 'M' + (x + r * .5) + ',' + y + ' H' + (x + w - r * .5) + ' C' + (x + w + r * .3) + ',' + (y + h * .2) + ' ' + (x + w + r * .3) + ',' + (y + h * .8) + ' ' + (x + w - r * .5) + ',' + (y + h) + ' H' + (x + r * .5) + ' C' + (x - r * .3) + ',' + (y + h * .8) + ' ' + (x - r * .3) + ',' + (y + h * .2) + ' ' + (x + r * .5) + ',' + y + ' Z', L = A.solid(G, d, mx('var(--blood)', 60, DK), { ao: Math.min(26, h * .4), aoo: .55, rim: 0, sw: 0 });
    var n = Math.round(w * h / 460), RB = S('g', { opacity: o.rbc == null ? 1 : o.rbc }, L.inner); for (i = 0; i < n; i++) { var cx = x + 8 + (i + R() * .8) * (w - 16) / n, cy = y + h * (.2 + R() * .6), rx = 6.4, ry = 3.4 + R() * 2.4, a = (R() - .5) * 70; var E = S('g', { transform: 'translate(' + cx.toFixed(1) + ',' + cy.toFixed(1) + ') rotate(' + a.toFixed(0) + ')' }, RB); S('ellipse', { rx: rx, ry: ry, fill: '#cf4a40', stroke: '#7a1f1c', 'stroke-width': .8 }, E); S('ellipse', { rx: rx * .46, ry: ry * .44, fill: '#9c2c28' }, E); }
    var N = o.n || Math.round(w / 38), cw = (w - r * .6) / N; [0, 1].forEach(function (b) { for (i = 0; i < N; i++) {   // 内皮：梭形，核向腔内突
      if (!b && o.hole && x + r * .3 + (i + .5) * cw > o.hole[0] && x + r * .3 + (i + .5) * cw < o.hole[1]) continue; var bad = o.gap && o.gap.indexOf(b * 100 + i) >= 0, sh = bad ? cw * .24 : 1.2, x0 = x + r * .3 + i * cw + sh, x1 = x + r * .3 + (i + 1) * cw - sh, k = b ? -1 : 1, yy = b ? y + h : y, m = (x0 + x1) / 2, t = bad ? 7 : 6; var c = bad ? '#e07a5c' : mx('#e3a79a', 84, 'var(--pan)');
      A.solid(G, 'M' + x0 + ',' + yy + ' C' + (x0 + cw * .2) + ',' + (yy - k * 3) + ' ' + (x1 - cw * .2) + ',' + (yy - k * 3) + ' ' + x1 + ',' + yy + ' C' + (m + cw * .26) + ',' + (yy + k * 2.4) + ' ' + (m + cw * .16) + ',' + (yy + k * t) + ' ' + m + ',' + (yy + k * t) + ' C' + (m - cw * .16) + ',' + (yy + k * t) + ' ' + (m - cw * .26) + ',' + (yy + k * 2.4) + ' ' + x0 + ',' + yy + ' Z', c, { ao: 3, rim: 1, sw: .9 }); S('ellipse', { cx: m, cy: yy + k * 2.6, rx: Math.min(7, cw * .2), ry: 2.3, fill: '#6a3558', opacity: .9 }, G);
    } }); return G;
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
  function dMech(g, q) {
    K.title(g, '核心病变：全身小血管和毛细血管广泛损伤', '第 10 版 p121–122');
    var c1 = K.box(g, 40, 70, 260, 60, '病毒直接作用', { color: C.purple, size: 15 });
    var c2 = K.box(g, 40, 150, 260, 76, '免疫病理损伤\n免疫复合物沉积（Ⅲ型）为主', { color: C.red, size: 15, sub: true });
    q.show(c1, 300); q.show(c2, 900);
    // 毛细血管渗漏
    var V = S('g', null, g), vx = 360, vy = 140;
    plVessel(V, vx, vy, 300, 60, { n: 8, gap: [1, 4, 6, 101, 102, 105] });
    K.text(V, vx + 150, vy - 16, '内皮受损 → 通透性增加', { size: 13.5, bold: true, anchor: 'middle', color: C.red });
    q.show(V, 1500);
    var leak = K.flow(g, 'M' + (vx + 90) + ',' + (vy + 64) + ' L' + (vx + 70) + ',' + (vy + 130), 6, { color: '#f2d64b', r: 4, period: 1400, fade: true });
    var leak2 = K.flow(g, 'M' + (vx + 210) + ',' + (vy + 64) + ' L' + (vx + 230) + ',' + (vy + 130), 6, { color: '#f2d64b', r: 4, period: 1700, fade: true });
    K.link(g, c1, { cx: vx, cy: vy + 30, w: 2, h: 2 }, { color: 'var(--mut)' }); K.link(g, c2, { cx: vx, cy: vy + 40, w: 2, h: 2 }, { color: 'var(--mut)' });
    var OUT = [
      [40, '血浆外渗', '球结膜水肿、腹水；血液浓缩 → 低血容量休克', C.amber],
      [270, '出血', '血管壁损伤 + 血小板减少和功能障碍 + DIC', C.red],
      [500, '急性肾损伤', '肾血流不足、肾小球滤过下降、肾间质水肿与免疫损伤', C.purple],
      [730, '发热与中毒', '病毒血症和炎症因子：高热、三痛、消化道症状', C.blue]
    ];
    OUT.forEach(function (o, i) { var c = K.card(g, o[0], 300, 210, 136, o[1], o[2], { color: o[3], size: 13.5 }); q.show(c.g, 3000 + i * 900); });
    var tip = K.card(g, 40, 452, 900, 0, null, '五期经过就是这几种损伤此起彼伏：发热期中毒、渗出 → 休克期血浆大量外渗 → 少尿期肾衰竭 → 多尿期肾小管回吸收功能恢复迟于肾小球滤过 → 恢复', { color: C.green, size: 13.5 });
    q.show(tip.g, 6800);
    q.tick = function (t) { leak.on = leak2.on = t > 2000; leak.tick(t); leak2.tick(t); };
  }

  /* ---------- 3 五期经过 ---------- */
  var PH = [
    ['发热期', 0, 5, C.red, ['起病急，高热 38–40℃，持续 4–6 天；热越高病越重', '三痛：头痛、腰痛、眼眶痛', '三红：面、颈、上胸部潮红，似酒醉貌', '球结膜水肿；腋下、胸背条索样出血点', '第 2–4 天即出现蛋白尿']],
    ['低血压休克期', 5, 7, C.amber, ['病程第 3–7 天，持续 1–3 天', '热退而症状反而加重', '血浆大量外渗：血压下降、脉细速、四肢厥冷', '渗出、出血突出，常合并 DIC']],
    ['少尿期（极期）', 7, 11, C.purple, ['病程第 5–8 天，持续 2–5 天', '尿量 <400 ml/d 少尿，<100 ml/d 无尿', '氮质血症、高血钾、高血容量综合征', '酸中毒（Kussmaul 呼吸）、稀释性低钠、出血加重']],
    ['多尿期', 11, 21, C.blue, ['病程第 9–14 天', '400–2500 ml/d 移行期；>2500 ml/d 多尿期', '肾小管回吸收功能恢复迟于肾小球滤过', '易脱水、低钾、低钠，甚至二次休克']],
    ['恢复期', 21, 30, C.green, ['病后第 3–4 周开始', '尿量 <2500 ml/d 为进入恢复期的标志', '重者需 1–3 个月，少数遗留高血压、垂体功能减退']]
  ];
  function dPhases(g, q) {
    K.title(g, '典型五期：热退症状反加重', '第 10 版 p122–124');
    var SHORT = ['发热期', '休克', '少尿', '多尿期', '恢复期'];
    var bands = PH.map(function (p, i) { return { from: p[1], to: p[2], label: SHORT[i], color: p[3], size: 12 }; });
    var X = 70, W = 560;
    var tc = K.chart(g, { x: X, y: 74, w: W, h: 120, x0: 0, x1: 30, y0: 36, y1: 41, yticks: [[37, '37'], [39, '39'], [41, '41']], ylabel: '体温 ℃', bands: bands,
      series: [{ pts: [[0, 37], [0.8, 39.6], [2, 40.1], [3.5, 39.8], [4.6, 38.9], [5.4, 37.2], [8, 36.9], [30, 36.8]], color: C.red, width: 3 }] });
    var bc = K.chart(g, { x: X, y: 224, w: W, h: 100, x0: 0, x1: 30, y0: 50, y1: 140, yticks: [[60, '60'], [90, '90'], [120, '120']], ylabel: '收缩压 mmHg',
      series: [{ pts: [[0, 118], [4, 112], [5.4, 82], [6.2, 68], [7, 92], [9, 122], [11, 116], [20, 112], [30, 114]], color: C.amber, width: 3 }] });
    var uc = K.chart(g, { x: X, y: 354, w: W, h: 100, x0: 0, x1: 30, y0: 0, y1: 5000, yticks: [[400, '400'], [2500, '2500'], [5000, '5000']], ylabel: '尿量 ml/d', xticks: [[0, '0'], [5, '5'], [10, '10'], [15, '15'], [20, '20'], [25, '25'], [30, '30 天']], grid: true,
      series: [{ pts: [[0, 1500], [4, 1100], [6, 700], [7.5, 240], [9.5, 120], [11, 900], [12.5, 3200], [15, 4600], [18, 3900], [21, 2300], [30, 1600]], color: C.blue, width: 3 }] });
    var tag = K.text(g, tc.X(6.6), 96, '热退症状反加重', { size: 13, bold: true, color: C.amber, cls: 'halo' });
    q.show(tag, 4200);
    var card = S('g', null, g), cur = -1;
    var ov = K.text(g, X, 500, '轻型可越过休克期、少尿期；重症患者发热期、休克期、少尿期可重叠', { size: 12.5, cls: 't-mut' });
    q.show(ov, 9600);
    q.tick = function (t) {
      var v = tc.to(t / 11000 * 30); bc.to(v); uc.to(v);
      var k = tc.band(v);
      if (t > 11500) { tc.full(); bc.full(); uc.full(); k = 2; }
      if (k !== cur && k >= 0) { cur = k; card.innerHTML = ''; var P = PH[k]; K.card(card, 660, 70, 276, 0, P[0], P[4], { color: P[3], size: 13.5, gap: 6 }); }
    };
  }

  /* ---------- 4 发热期：三痛三红 ---------- */
  function dFever(g, q) {
    K.title(g, '发热期体征：三痛、三红、渗出与出血', '第 10 版 p123');
    var P = K.person(g, 330, 60, 1.22, {});
    var flush = S('g', null, g);
    [['face', 24, 22], ['neck', 12, 10], ['chestU', 36, 16]].forEach(function (f) { var a = P.at(f[0]); S('ellipse', { cx: a[0], cy: a[1], rx: f[1] * 1.22, ry: f[2] * 1.22, fill: 'var(--lesion)', 'fill-opacity': 0.42 }, flush); });
    var M = [
      [flush, 400],
      [P.mark('head', 'pain', { label: '头痛', lx: -78, ly: 4, color: C.red }), 1200],
      [P.mark('eyeR', 'pain', { label: '眼眶痛', lx: -78, ly: 36, color: C.red }), 1800],
      [P.mark('waistR', 'pain', { label: '腰痛（肾区叩痛）', lx: -88, ly: 186, color: C.red }), 2400],
      [P.mark('eyeL', 'ring', { r: 6, color: C.blue, label: '球结膜水肿、充血', lx: 82, ly: 24 }), 3200],
      [P.mark('axL', 'pete', { n: 18, r: 10, sy: 1.6, label: '腋下条索样出血点', lx: 92, ly: 88, color: '#b3162a', lc: C.red }), 4000],
      [P.mark('chestL', 'pete', { n: 10, r: 9, seed: 5 }), 4000]
    ];
    M.forEach(function (m) { q.show(m[0], m[1]); });
    var fl = K.text(g, 330, 512, '三红：面、颈、上胸部潮红，似酒醉貌', { size: 14, bold: true, color: 'var(--lesion)', anchor: 'middle' });
    q.show(fl, 600);
    var cs = [
      K.card(g, 600, 62, 336, 0, '感染中毒', ['畏寒、高热 38–40℃，一般 4–6 天', '三痛：头痛（两颞、前额）、腰痛（突发剧烈腰痛警惕肾破裂）、眼眶痛', '食欲缺乏、恶心、呕吐，可有腹痛'], { color: C.red, size: 13.5, gap: 4 }),
      K.card(g, 600, 0, 336, 0, '血管损伤（第 2–3 天）', ['三红：面、颈、上胸部潮红（酒醉貌）', '黏膜出血：软腭、腭垂、咽后壁；球结膜出血', '皮肤出血：腋下、前胸、肩背，条索样或搔抓样', '渗出水肿最早见于球结膜，越重病越重'], { color: C.amber, size: 13.5, gap: 4 })
    ];
    cs[1].g.setAttribute('transform', 'translate(0,' + (cs[0].bottom + 10) + ')');
    q.show(cs[0].g, 4800); q.show(cs[1].g, 5600);
  }

  /* ---------- 5 低血压休克期 ---------- */
  function dShock(g, q) {
    K.title(g, '低血压休克期：液体复苏是首要措施', '第 10 版 p127–128');
    var rule = ['先快后慢', '先晶后胶', '晶三胶一', '胶不过千'];
    var pills = rule.map(function (r, i) { return K.pill(g, 120 + i * 210, 92, r, { color: [C.red, C.blue, C.purple, C.amber][i], size: 18, solid: true, anchor: 'middle' }); });
    q.seq(pills, 300, 600);
    // 输液袋：晶 3 胶 1
    var bags = S('g', null, g);
    for (var i = 0; i < 4; i++) {
      var x = 70 + i * 92, cr = i < 3;
      plBag(bags, x, 150, 64, 96, cr ? '#4f9bd6' : '#d6a63e');
      K.text(bags, x + 32, 204, cr ? '晶体' : '胶体', { size: 14, bold: true, anchor: 'middle', cls: 'halo' });
    }
    K.text(bags, 70, 280, '晶体：复方醋酸钠林格、乳酸钠林格、糖盐水；胶体：低分子右旋糖酐、血浆、白蛋白', { size: 12.5, cls: 't-mut' });
    q.show(bags, 2800);
    var first = K.card(g, 440, 140, 496, 0, '速度', '发生休克时，首剂 1000 ml 在 60 分钟内快速滴入，其后 2 小时内再输 1000 ml；按血压、脉压、中心静脉压、血红蛋白、末梢循环和尿量调整', { color: C.red, size: 13.5 });
    q.show(first.g, 3600);
    var goal = K.card(g, 24, 300, 440, 0, '复苏是否充分（无监测条件时）', ['收缩压 90–100 mmHg', '脉压 >30 mmHg 或平均动脉压 >65 mmHg', '心率 <100 次/分', '尿量 >25 ml/h', '乳酸 <2 mmol/L，微循环改善', '红细胞、血红蛋白、血细胞比容接近正常'], { color: C.green, size: 13.5, gap: 3 });
    var oth = K.card(g, 480, 300, 456, 0, '其他措施', ['纠正酸中毒：5% 碳酸氢钠，按血气定量', '血管活性药：血容量恢复是前提；首选去甲肾上腺素，灌注不足或心输出量低时联用多巴胺', '强心：老幼、心肺功能不全或快速大量输液者酌用西地兰', '可用氢化可的松或地塞米松；处理 DIC 与纤溶'], { color: C.purple, size: 13.5, gap: 4 });
    q.show(goal.g, 4800); q.show(oth.g, 6000);
  }

  /* ---------- 6 少尿期 ---------- */
  function dOlig(g, q) {
    K.title(g, '少尿期是极期：稳、促、透', '第 10 版 p123、128');
    // 尿量刻度
    var G = S('g', null, g), x = 70, y0 = 90, h = 300, sy = function (v) { return y0 + h - v / 1200 * h; };
    S('rect', { x: x, y: y0, width: 60, height: h, rx: 10, fill: 'var(--pan2)', stroke: 'var(--line)' }, G);
    var lvl = S('rect', { x: x + 4, y: sy(1000), width: 52, height: sy(0) - sy(1000), rx: 6, fill: '#e8c21c', 'fill-opacity': .6 }, G);
    [[1000, '1000'], [400, '400 少尿'], [100, '100 无尿']].forEach(function (m) { S('line', { x1: x - 6, y1: sy(m[0]), x2: x + 66, y2: sy(m[0]), stroke: m[0] === 1000 ? 'var(--mut)' : C.red, 'stroke-width': 1.5, 'stroke-dasharray': '5 3' }, G); K.text(G, x + 74, sy(m[0]) + 5, m[1], { size: 13, bold: true, color: m[0] === 1000 ? 'var(--mut)' : C.red }); });
    K.text(G, x + 30, y0 + h + 24, '24 h 尿量 ml', { size: 12.5, anchor: 'middle', cls: 't-mut' });
    K.text(G, x + 74, sy(700) + 5, '400–1000 少尿倾向', { size: 12, cls: 't-mut' });
    // 三高 + 其他
    var hi = [['氮质血症', 'BUN、肌酐明显升高；尿毒症脑病', C.purple], ['高血钾', '多不超过 6.5 mmol/L；限制含钾药物', C.red], ['高血容量综合征', '面部、下肢水肿，肺水肿，与休克期扩容有关', C.blue]];
    var y = 70;
    var hs = hi.map(function (h3, i) { var c = K.card(g, 290, y, 300, 0, h3[0], h3[1], { color: h3[2], size: 13.5 }); y = c.bottom + 10; return c; });
    hs.forEach(function (c, i) { q.show(c.g, 2400 + i * 800); });
    var also = K.para(g, 290, y + 18, '还有：代谢性酸中毒（Kussmaul 呼吸）、稀释性低钠、顽固性呃逆、出血加重', { size: 12.5, width: 300, cls: 't-mut' });
    q.show(also.g, 4800);
    var tx = K.card(g, 610, 70, 326, 0, '治疗', ['稳：严格限液——每天补液量 = 前一天尿量 + 吐泻量 + 500–700 ml；高渗糖为主，糖 ≥200 g/d，限钾；稀释性低钠一般不补钠', '促：呋塞米 20–40 mg，无效加至 100–200 mg/次；曾休克者血压稳定 12–24 h 后再利尿', '透：血液净化（IHD；血流动力学不稳定用 CRRT）'], { color: C.green, size: 13.5, gap: 6 });
    var ind = K.card(g, 610, tx.bottom + 10, 326, 0, '血液净化指征', ['少尿 >3 天或无尿 1 天，利尿无效', '氮质血症日趋严重，BUN >30 mmol/L', '高血容量综合征伴肺水肿、脑水肿、尿毒症脑病', '血 K⁺ >6.5，Na⁺ >160 或 <125 mmol/L'], { color: C.red, size: 13, gap: 3 });
    q.show(tx.g, 5600); q.show(ind.g, 7000);
    q.tick = function (t) { var u = Math.min(1, t / 2200), v = 1000 - u * 900; lvl.setAttribute('y', sy(v)); lvl.setAttribute('height', sy(0) - sy(v)); lvl.setAttribute('fill', v < 400 ? '#c0392b' : '#e8c21c'); };
  }

  /* ---------- 7 化验 ---------- */
  function dLab(g, q) {
    K.title(g, '化验：白细胞升高、异型淋巴、血小板减少、尿蛋白骤增', '第 10 版 p124–126');
    var ch = K.chart(g, { x: 70, y: 82, w: 520, h: 222, x0: 0, x1: 14, y0: 0, y1: 10, noY: true, grid: false,
      xticks: [[0, '0'], [2, '2'], [4, '4'], [6, '6'], [8, '8'], [10, '10'], [12, '12'], [14, '14 天']],
      bands: [{ from: 0, to: 5, label: '发热期', color: C.red }, { from: 5, to: 7, label: '休克', color: C.amber }, { from: 7, to: 11, label: '少尿', color: C.purple }, { from: 11, to: 14, label: '多尿', color: C.blue }],
      series: [
        { pts: [[0, 3], [3, 5.5], [5, 7.2], [7, 8.6], [9, 8.2], [11, 6], [14, 4]], color: C.orange, width: 3, label: '白细胞 ↑', lpos: [7.2, 9.3] },
        { pts: [[0, 1], [1.5, 4.5], [4.5, 7.8], [7, 5.5], [10, 3], [14, 1.6]], color: C.teal, width: 3, dash: '7 4', label: '异型淋巴', lpos: [3.2, 8.6] },
        { pts: [[0, 6], [2, 5.8], [4, 3.4], [6.5, 1.0], [9, 1.2], [11, 4], [13, 7.6], [14, 8]], color: C.purple, width: 3, label: '血小板 ↓', lpos: [9.6, 1.0] },
        { pts: [[0, 0.3], [2, 0.6], [3, 4], [4, 8.6], [10, 8.8], [12, 6], [14, 3]], color: C.red, width: 3, label: '尿蛋白', lpos: [4.3, 9.4] }
      ] });
    var notes = K.card(g, 610, 70, 326, 0, '要点', ['白细胞 (15–30)×10⁹/L，休克期和少尿期达高峰，中性粒增多、核左移', '异型淋巴细胞第 1–2 天出现，4–5 天达高峰，越高病越重', '血小板第 2 天起减少，休克、少尿期最低 (10–60)×10⁹/L', '尿蛋白第 2–4 天出现，1 天内由 + 突增到 +++～++++；重者尿中排出膜状物', '血液浓缩：红细胞、血红蛋白休克期最高'], { color: C.blue, size: 13, gap: 4 });
    var dx = K.card(g, 70, 334, 520, 0, '确诊', '特异性 IgM 抗体阳性（第 1–2 天可检出）或 RT-PCR 检出病毒 RNA，或 IgG 双份血清效价升高 4 倍', { color: C.green, size: 13.5 });
    var cl = K.card(g, 70, dx.bottom + 10, 520, 0, '临床诊断线索', '流行区、流行季节、鼠接触史 + 发热、三痛三红、出血、肾损伤；“热退症状加重”；非典型者注意有无多尿（>2500 ml/d）', { color: C.amber, size: 13.5 });
    q.show(notes.g, 3600); q.show(dx.g, 5200); q.show(cl.g, 6200);
    q.tick = function (t) { ch.to(t / 3200 * 14, false); };
  }

  /* ---------- 8 治疗总纲与预防 ---------- */
  function dTx(g, q) {
    K.title(g, '治疗总纲：三早一就，把好三关', '第 10 版 p127–129');
    var top = K.card(g, 24, 56, 912, 0, null, '三早一就：早诊断、早休息、早治疗、就近治疗；把好三关：休克、少尿、出血', { color: C.red, size: 16 });
    q.show(top.g, 300);
    var gr = K.grid(g, {
      x: 24, y: top.bottom + 12, cols: [110, 802], rh: 58, hh: 32, size: 13,
      head: ['分期', '治疗要点'],
      rows: [
        ['发热期', '卧床、补液；物理降温，慎用对乙酰氨基酚，避免阿司匹林、布洛芬；抗渗出（钙剂、甘露醇、激素）；防出血、防 DIC；早期利巴韦林 10–15 mg/(kg·d)，<7 天'],
        ['低血压休克期', '液体复苏：先快后慢、先晶后胶、晶三胶一、胶不过千；纠酸；去甲肾上腺素 ± 多巴胺；强心；激素'],
        ['少尿期', '稳：限液（前一天尿量 + 吐泻量 + 500–700 ml），高渗糖、限钾；促：呋塞米；透：血液净化'],
        ['多尿期', '移行期和多尿早期同少尿期；尿量骤增时补足水和电解质，防脱水、低钾、低钠、二次休克和继发感染'],
        ['恢复期', '补充营养，逐渐增加活动；复查血、尿常规和肾功能']
      ],
      color: function (ri, ci) { return ci === 0 ? [C.red, C.amber, C.purple, C.blue, C.green][ri] : null; }
    });
    gr.rows.forEach(function (r, i) { q.show(r, 1200 + i * 900); });
    gr.cols.forEach(function (c) { q.show(c, 1200); });
    var pv = K.text(g, 24, 528, '预防：灭鼠防鼠、治理环境、预防接种、个人防护，以灭鼠防鼠和疫苗接种为主', { size: 13.5, bold: true, color: C.green });
    q.show(pv, 6200);
  }

  var HTML = {
    src: '<h2>病原与流行病学</h2><ul><li>汉坦病毒（HV），我国只有汉滩病毒（HTNV，重型，黑线姬鼠、大林姬鼠）和汉城病毒（SEOV，轻型，褐家鼠）</li><li>传染源：啮齿类为主；患者引起水平传播可能性小</li><li>传播：<b>呼吸道（气溶胶）为主</b>，消化道，接触，母婴；虫媒仅动物实验证实</li><li>男性青壮年为主；我国疫情最严重，黑、吉、辽、陕高流行</li><li>野鼠型：秋末冬季（部分地区 6–7 月小高峰）；家鼠型：3–5 月</li><li>病后对同型病毒持久免疫</li></ul><div class="box tip"><b class="t">名词解释·肾综合征出血热</b>又称流行性出血热，由汉坦病毒引起、以鼠类为主要传染源的自然疫源性疾病；基本病理为全身小血管和毛细血管广泛损害，临床以发热、休克、充血出血和急性肾损伤为特征，典型病程五期经过。</div>',
    mech: '<h2>发病机制</h2><ul><li>病毒直接作用：发病始动环节</li><li>免疫病理损伤：免疫复合物沉积于微血管壁、肾小球基膜、肾小管、红细胞和血小板表面，激活补体（Ⅲ型变态反应为主，Ⅰ、Ⅱ型和细胞免疫也参与）</li><li>基本病变：<b>全身小血管和毛细血管广泛损伤</b> → 血浆外渗（休克）、出血、急性肾损伤</li><li>出血原因：血管壁损伤、血小板减少和功能障碍、DIC 与继发纤溶</li></ul>',
    phases: '<h2>五期经过（p122–124）</h2><div class="tw"><table><tr><th>分期</th><th>时间</th><th>要点</th></tr><tr><td>发热期</td><td>持续 4～6 天</td><td>高热、三痛、三红、渗出出血、早期蛋白尿</td></tr><tr><td>低血压休克期</td><td>第 3～7 天，1～3 天</td><td>热退症状反加重；休克越早越长病越重</td></tr><tr><td>少尿期</td><td>第 5～8 天，2～5 天</td><td>极期：&lt;400 ml/d 少尿，&lt;100 ml/d 无尿；氮质血症、高血钾、高血容量</td></tr><tr><td>多尿期</td><td>第 9～14 天，1～2 周</td><td>400～2500 移行期，&gt;2500 多尿；防脱水、低钾低钠、二次休克</td></tr><tr><td>恢复期</td><td>第 3～4 周起</td><td>尿量 &lt;2500 ml/d 为标志；1～3 个月</td></tr></table></div><p>轻型可越期；重型前三期可重叠。“热退症状加重”有诊断参考价值。</p>',
    fever: '<h2>发热期</h2><ul><li>高热 38～40℃，一般持续 4～6 天，热越高病越重</li><li><b>三痛</b>：头痛、腰痛、眼眶痛</li><li><b>三红</b>：颜面、颈部、上胸部潮红，似酒醉貌（第 2～3 天）</li><li>黏膜出血：软腭、腭垂、咽后壁；球结膜出血</li><li>皮肤出血：腋下、前胸、肩背，出血点或搔抓样、条索样；束臂试验阳性</li><li>渗出水肿最早见于<b>球结膜</b>，程度反映血浆外渗，越重病越重</li><li>肾损伤：第 2～4 天即出现蛋白尿</li></ul>',
    shock: '<h2>低血压休克期治疗</h2><p>液体复苏是首要措施，口诀：<b>先快后慢、先晶后胶、晶三胶一、胶不过千</b>。</p><ul><li>首剂 1000 ml 在 60 分钟内滴入，其后 2 小时内再输 1000 ml</li><li>复苏目标：收缩压 90～100 mmHg；脉压 &gt;30 或 MAP &gt;65 mmHg；心率 &lt;100；尿量 &gt;25 ml/h；乳酸 &lt;2；红细胞和血细胞比容接近正常</li><li>纠酸：5% 碳酸氢钠</li><li>血管活性药：血容量恢复是前提；首选去甲肾上腺素，必要时联用多巴胺</li><li>强心：西地兰；激素：氢化可的松或地塞米松</li></ul>',
    oliguria: '<h2>少尿期（p123、128）</h2><ul><li>24 h 尿量 400～1000 ml 少尿倾向，&lt;400 ml 少尿，&lt;100 ml 无尿</li><li>氮质血症、高血钾（多 ≤6.5 mmol/L）、高血容量综合征、代谢性酸中毒、稀释性低钠</li><li>顽固性呃逆、水肿、肺水肿；BUN &gt;50 mmol/L 或 Cr &gt;1500 μmol/L 可出现尿毒症脑病</li></ul><h3>治疗：稳、促、透</h3><ul><li>稳定内环境：每天补液量 = 前一天尿量 + 吐泻量 + 500～700 ml；高渗糖为主，糖 ≥200 g/d；限钾；稀释性低钠一般不补钠</li><li>促进利尿：呋塞米 20～40 mg，无效加大至 100～200 mg/次；曾休克者血压稳定 12～24 h 后开始</li><li>血液净化指征：少尿 &gt;3 天或无尿 1 天；BUN &gt;30 mmol/L；高血容量伴肺水肿、脑水肿、尿毒症脑病；K⁺ &gt;6.5、Na⁺ &gt;160 或 &lt;125 mmol/L</li></ul><p>旧版口诀“稳、促、导、透”，第 10 版治疗中不再列导泻。</p>',
    lab: '<h2>实验室检查</h2><ul><li>血常规：白细胞增多 (15～30)×10⁹/L；异型淋巴细胞第 1～2 天出现、4～5 天高峰；血小板第 2 天开始减少，休克和少尿期最低；红细胞、血红蛋白休克期最高（血液浓缩）</li><li>尿常规：第 2～4 天出现蛋白尿，1 天内由“+”突增至“+++～++++”；重症可见<b>膜状物</b>、管型</li><li>生化：BUN、Cr 少尿期和多尿早期达高峰；发热期和低血压早期呼吸性碱中毒为主，休克和少尿期代谢性酸中毒为主</li><li>确诊：特异性 IgM 阳性（第 1～2 天可检出）、RT-PCR 检出病毒 RNA，或 IgG 双份血清 4 倍升高</li></ul>',
    tx: '<h2>治疗总纲</h2><p><b>三早一就</b>：早诊断、早休息、早治疗、就近治疗；<b>把好三关</b>：休克、少尿、出血。</p><div class="tw"><table><tr><th>分期</th><th>要点</th></tr><tr><td>发热期</td><td>抗病毒（利巴韦林）、减轻外渗、改善中毒症状、预防 DIC；慎用退热发汗药，避免阿司匹林和布洛芬</td></tr><tr><td>低血压休克期</td><td>液体复苏，纠酸，血管活性药，强心，激素</td></tr><tr><td>少尿期</td><td>稳定内环境、促进利尿、血液净化</td></tr><tr><td>多尿期</td><td>补足水和电解质，防二次休克和继发感染</td></tr><tr><td>恢复期</td><td>营养支持，复查肾功能</td></tr></table></div><p>预防：灭鼠防鼠和疫苗接种为主。</p>'
  };
  var TABLE = HTML.phases;
  var ITEMS = [
    { id: 'src', name: '汉坦病毒、鼠与传播途径', short: '病原与传播', group: '病原与机制', cap: '黑线姬鼠（重型）与褐家鼠（轻型）；以呼吸道吸入气溶胶为主；男性青壮年多见', tourMs: 9000, draw: dSrc },
    { id: 'mech', name: '发病机制：全身小血管损伤', short: '发病机制', group: '病原与机制', cap: '病毒直接作用 + 免疫复合物损伤 → 血浆外渗、出血、急性肾损伤', tourMs: 9000, draw: dMech },
    { id: 'phases', name: '五期经过：体温、血压与尿量', short: '五期经过', group: '临床表现', cap: '发热期 → 低血压休克期（热退症状反加重）→ 少尿期（极期）→ 多尿期 → 恢复期', tourMs: 15000, draw: dPhases },
    { id: 'fever', name: '发热期：三痛三红、渗出与出血', short: '三痛三红', group: '临床表现', cap: '头痛、腰痛、眼眶痛；面、颈、上胸部潮红（酒醉貌）；球结膜水肿；腋下条索样出血点', tourMs: 8000, draw: dFever },
    { id: 'shock', name: '低血压休克期：液体复苏', short: '休克期治疗', group: '治疗', cap: '先快后慢、先晶后胶、晶三胶一、胶不过千；首选去甲肾上腺素，血容量恢复是前提', tourMs: 8500, draw: dShock },
    { id: 'oliguria', name: '少尿期：三高与稳、促、透', short: '少尿期', group: '治疗', cap: '少尿 <400、无尿 <100 ml/d；氮质血症、高血钾、高血容量；限液、利尿、血液净化', tourMs: 9500, draw: dOlig },
    { id: 'lab', name: '化验与确诊', short: '化验', group: '诊断', cap: '白细胞↑、异型淋巴细胞、血小板↓、尿蛋白 1 天内骤增、膜状物；IgM 确诊', tourMs: 8500, draw: dLab },
    { id: 'tx', name: '治疗总纲：三早一就', short: '治疗总纲', group: '治疗', cap: '早诊断、早休息、早治疗、就近治疗；把好休克、少尿、出血三关', tourMs: 8500, draw: dTx }
  ];
  ITEMS.forEach(function (it) { it.html = HTML[it.id]; });

  var QUIZ = [
    { q: '我国肾综合征出血热重型的主要病原和宿主是', o: ['汉城病毒，褐家鼠', '汉滩病毒，黑线姬鼠', '普马拉病毒，棕背䶄', '辛诺柏病毒，鹿鼠', '汉滩病毒，褐家鼠'], a: 1, why: '汉滩病毒（黑线姬鼠、大林姬鼠）引起重型；汉城病毒（褐家鼠）引起轻型。', id: 'src' },
    { q: '肾综合征出血热的主要传播途径是', o: ['蚊虫叮咬', '呼吸道吸入鼠排泄物形成的气溶胶', '输血', '粪-口', '性接触'], a: 1, why: '呼吸道传播是主要方式；另有消化道、接触、母婴传播。', id: 'src' },
    { q: '肾综合征出血热的基本病理变化是', o: ['肝细胞坏死', '全身小血管和毛细血管广泛损伤', '肾小球肾炎', '脑实质炎症', '肠黏膜溃疡'], a: 1, why: '全身微小血管弥漫性损伤 → 血浆外渗、出血、肾损伤。', id: 'mech' },
    { q: '肾综合征出血热“三痛”是指', o: ['头痛、腰痛、腹痛', '头痛、腰痛、眼眶痛', '头痛、肌痛、关节痛', '腰痛、腹痛、眼眶痛', '头痛、胸痛、腰痛'], a: 1, why: '三红：面、颈、上胸部潮红。', id: 'fever' },
    { q: '肾综合征出血热渗出水肿最早见于', o: ['眼睑', '球结膜', '下肢', '腹腔', '胸腔'], a: 1, why: '球结膜水肿是早期特有表现之一，程度反映血浆外渗，越重病越重。', id: 'fever' },
    { q: '肾综合征出血热“热退症状反而加重”常见于进入', o: ['发热期', '低血压休克期', '少尿期', '多尿期', '恢复期'], a: 1, why: '病程第 3–7 天体温下降或骤退而其他症状加重，出现低血压或休克。', id: 'phases' },
    { q: '肾综合征出血热的极期是', o: ['发热期', '低血压休克期', '少尿期', '多尿期', '恢复期'], a: 2, why: '少尿期为本病极期，可与休克期重叠。', id: 'phases' },
    { q: '24 小时尿量少于多少称为无尿', o: ['50 ml', '100 ml', '400 ml', '500 ml', '1000 ml'], a: 1, why: '400–1000 少尿倾向，<400 少尿，<100 无尿。', id: 'oliguria' },
    { q: '肾综合征出血热进入恢复期的标志是 24 小时尿量降至', o: ['<400 ml', '<1000 ml', '<2000 ml', '<2500 ml', '<5000 ml'], a: 3, why: '>2500 ml/d 为多尿期；降至 2500 ml 以下为进入恢复期。', id: 'phases' },
    { q: '肾综合征出血热休克期液体复苏原则不包括', o: ['先快后慢', '先晶后胶', '晶三胶一', '胶不过千', '先用血管活性药再补液'], a: 4, why: '血容量恢复是使用血管活性药物的前提。', id: 'shock' },
    { q: '少尿期每天补液量为', o: ['前一天尿量 + 吐泻量 + 500–700 ml', '固定 3000 ml', '前一天尿量 × 2', '2000 ml + 尿量', '不限制'], a: 0, why: '严格限液；高渗糖为主；限钾。', id: 'oliguria' },
    { q: '下列哪项不是少尿期血液净化的指征', o: ['少尿超过 3 天', '无尿 1 天', 'BUN >30 mmol/L', '血钾 >6.5 mmol/L', '尿蛋白 ++++'], a: 4, why: '指征：少尿 >3 天或无尿 1 天、BUN >30、高血容量伴肺水肿脑水肿、K⁺ >6.5、Na⁺ >160 或 <125。', id: 'oliguria' },
    { q: '肾综合征出血热早期具有诊断价值的血象变化是', o: ['白细胞减少、嗜酸性粒细胞消失', '白细胞增高、异型淋巴细胞、血小板减少', '红细胞减少', '单核细胞增多', '嗜酸性粒细胞增多'], a: 1, why: 'A 是伤寒的血象；HFRS 尿蛋白还会 1 天内骤增。', id: 'lab' },
    { q: '肾综合征出血热的治疗原则“三早一就”中的“一就”是', o: ['就地取材', '就近治疗', '就地隔离', '就地抢救', '就医随访'], a: 1, why: '早诊断、早休息、早治疗、就近治疗；把好休克、少尿、出血三关。', id: 'tx' },
    { q: '肾综合征出血热发热期退热应避免使用', o: ['物理降温', '冰袋', '阿司匹林和布洛芬', '温水擦浴', '补液'], a: 2, why: '有抗血小板作用增加出血；对乙酰氨基酚等发汗药可加重血容量不足，慎用。', id: 'tx' }
  ];

  K.page({
    title: '肾综合征出血热图解',
    sub: '汉坦病毒与鼠，全身小血管损伤，五期经过的体温、血压、尿量，三痛三红，休克期液体复苏，少尿期稳促透，化验，三早一就',
    items: ITEMS, quiz: QUIZ, table: TABLE, tableName: '五期总表'
  });
})();
