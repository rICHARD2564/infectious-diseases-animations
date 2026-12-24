/* 乙脑与流脑图解：按人卫《传染病学》第 10 版第三章第十一节（p113–119）、第五章第二节（p167–172）整理 */
(function () {
  'use strict';
  var Sh = window.Shell, S = Sh.S, T = Sh.T, K = window.Kit, C = K.C;

  /* ---------- 1 乙脑：猪—蚊—人 ---------- */
  function dJeCyc(g, q) {
    K.title(g, '乙脑：猪是主要传染源，三带喙库蚊传播', '第 10 版 p113–114');
    var pig = K.icon(g, 150, 200, '🐖', 70), mos = K.icon(g, 420, 120, '🦟', 58), kid = K.icon(g, 690, 200, '🧒', 70);
    var lp = K.text(g, 150, 262, '猪（尤其幼猪）', { size: 15, bold: true, anchor: 'middle', color: C.red });
    var lp2 = K.text(g, 150, 284, '感染率最高、病毒血症长', { size: 12.5, anchor: 'middle', cls: 't-mut' });
    var lm = K.text(g, 420, 180, '三带喙库蚊', { size: 15, bold: true, anchor: 'middle', color: C.amber });
    var lm2 = K.text(g, 420, 200, '传播媒介，也是长期储存宿主', { size: 12.5, anchor: 'middle', cls: 't-mut' });
    var lk = K.text(g, 690, 262, '人：终末宿主', { size: 15, bold: true, anchor: 'middle', color: C.blue });
    var lk2 = K.text(g, 690, 284, '病毒血症短暂、量少，不是主要传染源', { size: 12.5, anchor: 'middle', cls: 't-mut' });
    var a1 = K.arrow(g, 210, 170, 370, 128, { color: C.amber, w: 2.5, bend: -30, label: '叮咬病猪', lx: -14, ly: -26 });
    var a2 = K.arrow(g, 470, 128, 630, 170, { color: C.amber, w: 2.5, bend: -30, label: '叮咬人', lx: 14, ly: -26 });
    var a3 = K.arrow(g, 380, 150, 196, 196, { color: 'var(--mut)', w: 2, bend: -40, dash: '5 4', label: '蚊—猪—蚊循环', lx: 12, ly: 44 });
    [[pig, lp, lp2], [a1, a3], [mos, lm, lm2], [a2], [kid, lk, lk2]].forEach(function (grp, i) { grp.forEach(function (e) { q.show(e, 300 + i * 900); }); });
    var cs = [
      K.card(g, 24, 330, 296, 0, '季节', ['亚热带和温带严格季节性', '80%–90% 集中在 7、8、9 月', '人类流行前 1–2 个月猪群已广泛传播'], { color: C.amber, size: 13.5, gap: 4 }),
      K.card(g, 332, 330, 296, 0, '人群', ['10 岁以下儿童为主，2–6 岁最高', '显性 : 隐性 = 1 : (300–2000)', '感染后获较持久免疫；成人多因隐性感染而免疫'], { color: C.blue, size: 13.5, gap: 4 }),
      K.card(g, 640, 330, 296, 0, '流行特征', ['高度散发，家庭中很少多人同时发病', '农村高于城市', '自然疫源性疾病（人兽共患）'], { color: C.green, size: 13.5, gap: 4 })
    ];
    K.equalize(cs);
    cs.forEach(function (c, i) { q.show(c.g, 4800 + i * 700); });
  }

  /* ---------- 2 乙脑病理 ---------- */
  /* ---------- 冠状切面的脑：皮质带、外侧裂和岛叶、胼胝体、侧脑室、尾状核、豆状核、丘脑、海马；cx,cy 为中心，半宽 150×s。返回各核团的路径 ---------- */
  function plCoronal(g, cx, cy, s, o) {
    o = o || {}; var A = window.Atlas, Sh = window.Shell, mx = A.mx, DK = A.DK, WM = 'var(--wm)', GM = 'var(--gm)', W = S('g', { class: 'flat', transform: 'translate(' + cx + ',' + cy + ') scale(' + s + ')' }, g);
    var H = Sh.smooth([[4, -104], [16, -115], [40, -118], [70, -110], [98, -93], [122, -69], [140, -38], [149, -6], [150, 20], [147, 46], [137, 72], [117, 89], [92, 96], [69, 92], [53, 80], [45, 66], [33, 58], [17, 60], [2, 62], [2, 20], [2, -20], [3, -62]], true, .8);
    var N = { cau: 'M50,-37 C60,-39 67,-31 63,-20 C59,-11 50,-11 48,-18 C54,-22 57,-30 50,-37 Z', put: 'M75,-25 C87,-18 93,0 89,18 C85,31 75,33 71,23 C76,8 77,-8 71,-18 C70,-24 72,-27 75,-25 Z', pal: 'M68,-15 C74,-4 72,12 67,22 C57,18 51,11 49,5 C55,-3 61,-9 68,-15 Z', tha: 'M5,-6 C17,-14 35,-14 41,-4 C45,8 35,24 22,28 C12,30 6,22 5,12 Z' };
    A.shade(W, H, .34, 5).setAttribute('transform', 'translate(3,4)');
    [1, -1].forEach(function (k) {
      var B = S('g', { transform: k < 0 ? 'scale(-1,1)' : null }, W); S('path', { d: H, fill: WM }, B); A.soft(B, 'M20,-70 C60,-70 100,-50 116,-14', '#fff', 26, .1, 9);
      A.ribbon(B, H, { w: 8, step: 25, len: 27, ao: 20, seed: k > 0 ? 7 : 19, skip: function (x, y) { return (x < 12 && y > -48) || (y > 50 && x < 48) || (x > 138 && y > 4 && y < 34); } });
      // 外侧裂：伸到岛叶，再上下分开
      var F = 'M152,20 C138,21 124,17 112,8 M112,8 C107,-4 107,-14 112,-24 M112,8 C109,16 110,24 114,32'; var fid = 'coF' + (plCoronal.n = (plCoronal.n || 0) + 1), FG = S('g', { 'clip-path': 'url(#' + fid + ')' }, B); S('path', { d: H }, S('clipPath', { id: fid }, B)); A.line(FG, F, GM, 19); A.line(FG, F, mx(GM, 74, DK), 5.4, .8); A.line(FG, F, DK, 2.2, .85);
      A.line(B, 'M97,-22 C102,-6 102,12 96,28', mx(GM, 88, DK), 2.6, .9);   // 屏状核
      A.solid(B, 'M52,57 C62,47 79,50 83,61 C84,72 71,77 61,71 C68,70 73,65 70,60 C65,56 58,58 56,64 Z', GM, { ao: 5, rim: 1.2, sw: .8 }); S('path', { d: 'M85,56 C92,60 90,70 83,75 C86,68 87,62 85,56 Z', fill: 'var(--csf)', stroke: 'var(--csf-edge)', 'stroke-width': .8 }, B);   // 海马、侧脑室下角
      ['put', 'pal', 'cau', 'tha'].forEach(function (n) { A.solid(B, N[n], n === 'pal' ? mx(GM, 62, WM) : GM, { ao: 8, aoo: .42, rim: 1.5, sw: 1, edge: mx(GM, 54, DK) }); }); A.line(B, 'M84,-14 l-6,1 M87,0 l-7,0 M86,12 l-7,-1 M61,-4 C65,4 64,12 61,18', mx(GM, 60, WM), 1.2, .7);
      A.solid(B, 'M4,-27 C17,-25 37,-31 51,-37 C57,-33 55,-24 47,-19 C35,-15 19,-13 7,-9 C4,-13 3,-20 4,-27 Z', mx('var(--csf)', 70, DK), { ao: 7, aoo: .5, rim: 0, sw: 1, edge: 'var(--csf-edge)' });
    });
    A.tube(W, 'M-64,-44 C-42,-33 -20,-37 0,-37 C20,-37 42,-33 64,-44', 13, WM); A.line(W, 'M0,-31 V-10', mx(WM, 70, DK), 1.8); A.solid(W, 'M-9,-10 C-5,-14 5,-14 9,-10 C7,-4 3,-4 0,-7 C-3,-4 -7,-4 -9,-10 Z', WM, { ao: 3, rim: 1, sw: .8 });
    A.solid(W, 'M-2.6,-2 C-4,12 -4,28 0,40 C4,28 4,12 2.6,-2 C1,-4 -1,-4 -2.6,-2 Z', mx('var(--csf)', 60, DK), { ao: 3, rim: 0, sw: .9, edge: 'var(--csf-edge)' }); A.line(W, 'M0,-112 V-46', DK, 3, .7); A.line(W, 'M-14,59 C-8,54 -3,54 0,58 C3,54 8,54 14,59', mx(GM, 50, DK), 1.4, .7);
    W.N = N; W.H = H; return W;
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
  function dJePath(g, q) {
    K.title(g, '乙脑病理：脑实质炎症，皮质、基底核、丘脑最重', '第 10 版 p114');
    // 冠状切面示意
    var B = S('g', null, g), cx = 220, cy = 260;
    var CO = plCoronal(B, cx, cy + 6, 1.13), inf = S('g', { class: 'flat', transform: 'translate(' + cx + ',' + (cy + 6) + ') scale(1.13)' }, g), CTX = Sh.smooth([[4, -104], [16, -115], [40, -118], [70, -110], [98, -93], [122, -69], [140, -38], [149, -6], [150, 20], [147, 46], [137, 72], [117, 89], [92, 96], [69, 92]], false, .8); S('path', { d: CO.H }, S('clipPath', { id: 'jeC' }, inf));
    [1, -1].forEach(function (k) { var I = S('g', { transform: k < 0 ? 'scale(-1,1)' : null }, inf); S('path', { d: CTX, fill: 'none', stroke: 'var(--lesion)', 'stroke-width': 24, 'stroke-opacity': .5, 'clip-path': 'url(#jeC)' }, I); ['cau', 'put', 'pal', 'tha'].forEach(function (n) { S('path', { d: CO.N[n], fill: 'var(--lesion)', 'fill-opacity': .55 }, I); }); });
    K.text(g, cx, cy + 140, '大脑皮质、基底核、丘脑（视丘）最重；脊髓最轻', { size: 14, bold: true, anchor: 'middle', color: C.red });
    q.show(inf, 800);
    var L = [
      ['① 神经细胞变性、坏死', '病毒在神经元内增殖：肿胀、尼氏体消失、核固缩溶解'],
      ['② 软化灶', '灶性坏死液化 → 镂空的筛网状软化灶'],
      ['③ 血管变化与炎症', '血管扩张淤血、脑水肿；炎细胞围绕血管周围间隙 → 血管套'],
      ['④ 胶质细胞增生', '小胶质细胞结节；病程长者星形胶质瘢痕']
    ];
    var y = 70;
    L.forEach(function (l, i) { var c = K.card(g, 450, y, 486, 0, l[0], l[1], { color: [C.red, C.amber, C.purple, C.blue][i], size: 13.5 }); q.show(c.g, 1600 + i * 1000); y = c.bottom + 10; });
    var tr = K.card(g, 450, y + 4, 486, 0, '原题陷阱', '“神经纤维脱髓鞘”不是乙脑的病理改变；乙脑是脑实质炎症（神经元坏死、软化灶、血管套、胶质结节）', { color: C.deep, size: 13.5 });
    q.show(tr.g, 6000);
  }

  /* ---------- 3 乙脑四期 ---------- */
  var JP = [
    ['初期（第 1–3 天）', C.amber, ['相当于病毒血症期，起病急', '1–2 天内体温升至 39–40℃', '精神萎靡、嗜睡、食欲缺乏，大儿童头痛', '神经体征不明显，易误为上感']],
    ['极期（第 4–10 天）', C.red, ['高热 40℃，持续 7–10 天，热越高越长病越重', '意识障碍：嗜睡 → 昏迷，多在第 3–8 天', '惊厥或抽搐 40%–60%', '呼吸衰竭（中枢性为主）：主要死因', '脑膜刺激征、病理征；婴幼儿前囟隆起']],
    ['恢复期', C.green, ['体温下降，神经症状好转', '一般 2 周左右恢复；重型 1–6 个月', '可有低热、多汗、失语、瘫痪、痴呆等']],
    ['后遗症期', C.purple, ['发病半年后仍不能恢复', '5%–20% 重型患者', '失语、肢体瘫痪、意识障碍、精神失常、痴呆、癫痫']]
  ];
  function dJeCourse(g, q) {
    K.title(g, '乙脑典型四期', '潜伏期 4–21 天，一般 10–14 天');
    var ch = K.chart(g, { x: 70, y: 86, w: 560, h: 230, x0: 0, x1: 30, y0: 36, y1: 41, yticks: [[37, '37'], [39, '39'], [41, '41']], ylabel: '体温 ℃', grid: true,
      xticks: [[0, '0'], [3, '3'], [10, '10'], [20, '20'], [30, '30 天']],
      bands: [{ from: 0, to: 3, label: '初期', color: C.amber }, { from: 3, to: 10, label: '极期', color: C.red }, { from: 10, to: 30, label: '恢复期', color: C.green }],
      series: [{ pts: [[0, 37.2], [1, 39.2], [2, 39.8], [3, 40.1], [5, 40.4], [7, 40.2], [9, 39.8], [10, 39.0], [12, 37.8], [15, 37.3], [20, 37.1], [30, 36.9]], color: C.red, width: 3.2 }] });
    var ev = S('g', null, g);
    [['意识障碍', 3, 10, C.purple], ['抽搐 40%–60%', 4, 9, C.amber], ['呼吸衰竭（重型）', 5, 9, C.deep]].forEach(function (e, i) {
      var x1 = ch.X(e[1]), x2 = ch.X(e[2]), y = 340 + i * 30;
      S('rect', { x: x1, y: y, width: x2 - x1, height: 20, rx: 10, fill: e[3], 'fill-opacity': .25, stroke: e[3] }, ev);
      K.text(ev, x2 + 8, y + 15, e[0], { size: 13, bold: true, color: e[3] });
    });
    q.show(ev, 3000);
    var tp = K.card(g, 70, 440, 560, 0, '临床分型看极期：体温、意识、抽搐、呼衰', '轻型 <39℃ 神志清；普通型 39–40℃ 浅昏迷偶抽；重型 >40℃ 昏迷反复抽搐；极重型（暴发型）迅速呼衰、脑疝，病死率高', { color: C.blue, size: 13 });
    q.show(tp.g, 6000);
    var card = S('g', null, g), cur = -1;
    q.tick = function (t) {
      var v = ch.to(t / 9000 * 30), k = v < 3 ? 0 : v < 10 ? 1 : 2;
      if (t > 9500) { ch.full(); k = t > 12500 ? 3 : 1; }
      if (k !== cur) { cur = k; card.innerHTML = ''; K.card(card, 650, 80, 286, 0, JP[k][0], JP[k][2], { color: JP[k][1], size: 13.5, gap: 6 }); }
    };
  }

  /* ---------- 4 三关：高热、抽搐、呼吸衰竭 ---------- */
  function dJeTriad(g, q) {
    K.title(g, '极期三关：高热、抽搐、呼吸衰竭互为因果', '第 10 版 p115、118');
    var cyc = K.cycle(g, 250, 230, 150, 120, [
      { t: '高热', sub: '耗氧↑，加重脑水肿', c: C.red, w: 170, h: 58 },
      { t: '抽搐', sub: '缺氧加重', c: C.amber, w: 170, h: 58 },
      { t: '呼吸衰竭', sub: '主要死因', c: C.deep, w: 170, h: 58 }
    ], { bend: 30, color: 'var(--mut)', start: -Math.PI / 2 });
    cyc.boxes.forEach(function (b, i) { q.show(b, 300 + i * 700); });
    cyc.arrows.forEach(function (a, i) { q.show(a, 700 + i * 700); });
    var rf = K.card(g, 24, 400, 450, 0, '呼吸衰竭两类', ['中枢性（主要）：延髓呼吸中枢受损、脑水肿、脑疝；节律不规则——双吸气、叹息样、潮式、抽泣样，最后停止', '周围性：脊髓病变致呼吸肌麻痹'], { color: C.deep, size: 13, gap: 4 });
    q.show(rf.g, 2600);
    var tx = [
      ['高热：物理降温为主、药物为辅', '肛温保持 38℃ 左右；冰敷、乙醇擦浴，禁冰水擦浴；持续高热伴反复抽搐用亚冬眠（氯丙嗪 + 异丙嗪各 0.5–1 mg/kg，q4–6h）', C.red],
      ['抽搐：去除病因 + 镇静', '高热所致降温；脑水肿所致 20% 甘露醇 1–2 g/kg；脑实质病变用地西泮、水合氯醛，或亚冬眠', C.amber],
      ['呼吸衰竭：按病因处理', '吸氧、脱水、吸痰；必要时气管插管或切开、呼吸机；中枢性用洛贝林；东莨菪碱、山莨菪碱改善微循环；纳洛酮', C.deep]
    ];
    var y = 64;
    tx.forEach(function (x, i) { var c = K.card(g, 490, y, 446, 0, x[0], x[1], { color: x[2], size: 13.5 }); q.show(c.g, 3400 + i * 1100); y = c.bottom + 10; });
    var ns = K.text(g, 490, y + 20, '无特效抗病毒药；激素不常规使用；补液不宜过多（成人 1500–2000 ml/d）', { size: 12.5, cls: 't-mut' });
    q.show(ns, 7000);
  }

  /* ---------- 5 流脑：病原与传播 ---------- */
  function dMen(g, q) {
    K.title(g, '流脑：脑膜炎奈瑟菌，冬春季，飞沫传播', '第 10 版 p167–168');
    var bugs = S('g', null, g);
    var i, fd = plField(bugs, 124, 134, 64); [[94, 116, 20], [104, 124, 80], [112, 110, 140], [146, 152, 40], [158, 162, 100], [148, 170, 10], [80, 160, 60], [168, 118, 30], [138, 92, 150], [96, 178, 110], [176, 146, 70], [120, 156, 0], [152, 100, 60]].forEach(function (p) { K.bug(S('g', { transform: 'rotate(' + p[2] + ' ' + p[0] + ' ' + p[1] + ')' }, fd), p[0], p[1], 'diplo', { color: '#c22f74', s: .72 }); });
    K.text(bugs, 124, 218, '革兰阴性双球菌', { size: 14, bold: true, anchor: 'middle', color: '#e26d9e' });
    K.text(bugs, 124, 238, '人是唯一天然宿主', { size: 12.5, anchor: 'middle', cls: 't-mut' });
    q.show(bugs, 300);
    var c1 = K.card(g, 250, 64, 330, 0, '传染源', ['带菌者 + 患者', '流行期人群带菌率可达 50%', '带菌者作为传染源意义更重要（患者治疗后菌很快消失）'], { color: C.red, size: 13.5, gap: 4 });
    var c2 = K.card(g, 600, 64, 336, 0, '传播与人群', ['咳嗽、喷嚏飞沫直接传播；密切接触对 2 岁以下婴幼儿重要', '5 岁以下，尤其 6 个月–2 岁发病率最高', '冬春季，2–4 月为高峰'], { color: C.blue, size: 13.5, gap: 4 });
    q.show(c1.g, 1100); q.show(c2.g, 1900);
    var fl = [
      [40, 300, '鼻咽部定植\n多为带菌状态', C.mut], [250, 300, '侵入血流\n败血症', C.red], [460, 300, '内毒素\n施瓦茨曼反应', C.purple], [670, 300, '通过血脑屏障\n化脓性脑膜炎', C.amber]
    ].map(function (b) { return K.box(g, b[0], b[1], 190, 62, b[2], { color: b[3], size: 14.5, sub: true }); });
    var ar = [];
    for (i = 0; i < 3; i++) ar.push(K.link(g, fl[i], fl[i + 1], { color: 'var(--mut)' }));
    q.seq(fl, 2800, 800); q.seq(ar, 3200, 800);
    var res = K.card(g, 40, 390, 896, 0, '内毒素引起的后果', ['皮肤黏膜小血管内皮损伤、栓塞 → 瘀点、瘀斑（典型体征）', '微循环障碍 → 感染性休克；DIC → 大片瘀斑、出血', '人群感染后仅约 1% 出现典型表现；感染后产生持久免疫'], { color: C.purple, size: 13.5, gap: 4 });
    q.show(res.g, 6400);
  }

  /* ---------- 6 普通型四期 ---------- */
  function dMenCourse(g, q) {
    K.title(g, '普通型（约 90%）：四期', '第 10 版 p168');
    var P = K.person(g, 260, 62, 1.15, {});
    var M = [
      P.mark('armR', 'pete', { n: 14, r: 12, seed: 3 }), P.mark('armL', 'pete', { n: 14, r: 12, seed: 4 }),
      P.mark('thighR', 'pete', { n: 12, r: 12, seed: 6 }), P.mark('calfL', 'pete', { n: 12, r: 12, seed: 8 }),
      P.mark('thighL', 'ecchy', { n: 3, r: 10, seed: 9 }), P.mark('abd', 'pete', { n: 10, r: 12, seed: 2 })
    ];
    M.forEach(function (m, i) { q.show(m, 2600 + i * 200); });
    var lab = K.text(g, 260, 500, '瘀点：四肢、软腭、眼结膜、臀部，70%–90%', { size: 14, bold: true, anchor: 'middle', color: C.red });
    q.show(lab, 3200);
    var ST = [
      ['前驱期（上感期）1–2 天', '低热、鼻塞、咽痛，常被忽视', C.mut],
      ['败血症期 1–2 天', '寒战高热 40℃ 以上、全身中毒症状；70%–90% 皮肤黏膜瘀点，迅速增多扩大，重者中央紫黑坏死', C.red],
      ['脑膜炎期 2–5 天', '剧烈头痛、喷射性呕吐、烦躁；颈强直、Kernig 征、Brudzinski 征阳性；婴儿前囟隆起', C.amber],
      ['恢复期 1–3 周', '体温正常，瘀点瘀斑吸收；约 10% 口周疱疹；病后 7–14 天可有免疫复合物所致关节炎', C.green]
    ];
    var y = 64;
    ST.forEach(function (s, i) { var c = K.card(g, 500, y, 436, 0, s[0], s[1], { color: s[2], size: 13.5 }); q.show(c.g, 600 + i * 1500); y = c.bottom + 10; });
  }

  /* ---------- 7 暴发型 ---------- */
  function dFul(g, q) {
    K.title(g, '暴发型流脑：24 小时内可危及生命', '儿童多见');
    var T3 = [
      ['休克型', C.red, ['急起寒战高热，重者体温不升', '短时间内瘀点瘀斑迅速增多、融合成片', '24 h 内循环衰竭：面色苍白、发绀、皮肤发花、四肢厥冷、脉细速、血压下降', '常并发 DIC', '脑脊液多无改变'], ['尽早抗菌（可联合）', '扩容纠酸：先盐后糖、先快后慢；首小时成人 1000 ml、儿童 10–20 ml/kg', '扩容纠酸基础上用山莨菪碱（654-2）', '怀疑 DIC 尽早肝素', '激素：地塞米松或氢化可的松，一般 ≤3 天']],
      ['脑膜脑炎型', C.purple, ['1–2 天内出现严重神经系统症状', '高热、头痛、呕吐，迅速昏迷', '颅内压增高，惊厥，锥体束征阳性', '严重者脑疝、呼吸衰竭'], ['抗菌同前', '关键：及早脱水防脑疝——20% 甘露醇，可加白蛋白、呋塞米、激素', '保持气道通畅，必要时插管、呼吸机']],
      ['混合型', C.deep, ['先后或同时出现两型表现', '最凶险，病死率极高'], ['抗感染同时，抗休克与防治脑水肿兼顾，有所侧重']]
    ];
    var x = 24, cs = [];
    T3.forEach(function (t, i) {
      var c = K.card(g, x, 56, 296, 0, t[0] + '：表现', t[2], { color: t[1], size: 13, gap: 4 });
      cs.push(c); q.show(c.g, 300 + i * 1400); x += 308;
    });
    var by = K.equalize(cs);
    x = 24; var ts = [];
    T3.forEach(function (t, i) { var c = K.card(g, x, by + 12, 296, 0, t[0] + '：治疗', t[3], { color: t[1], size: 13, gap: 4 }); ts.push(c); q.show(c.g, 4600 + i * 1200); x += 308; });
    K.equalize(ts);
  }

  /* ---------- 8 中枢感染脑脊液对比 ---------- */
  function dCsf(g, q) {
    K.title(g, '四种“发热 + 抽搐/意识障碍”怎么用脑脊液分', '表 3-6');
    var gr = K.grid(g, {
      x: 24, y: 60, cols: [104, 160, 160, 160, 160, 168], rh: 44, hh: 40, size: 13,
      head: ['', '正常', '流脑（化脓性）', '结核性脑膜炎', '乙脑（病毒性）', '中毒性菌痢'],
      rows: [
        ['季节', '—', '冬春季，瘀点瘀斑', '无季节，起病缓', '夏秋季，脑实质损害', '夏秋季，儿童'],
        ['压力', '正常', '↑↑↑', '↑↑', '↑', '正常'],
        ['外观', '清亮', '浑浊、米汤样/脓样', '微混，薄膜', '清亮或微混', '正常'],
        ['白细胞', '(0–5)×10⁶/L', '>1000，多核为主', '50–500，淋巴为主', '50–500，早期中性后淋巴', '正常'],
        ['蛋白', '正常', '↑↑', '↑↑', '轻度↑', '正常'],
        ['糖', '正常', '↓↓', '↓', '正常或偏高', '正常'],
        ['氯化物', '正常', '↓', '↓↓', '正常', '正常'],
        ['病原', '—', '脑膜炎奈瑟菌（瘀点涂片）', '结核分枝杆菌', '乙脑 IgM（3–4 天出现）', '灌肠粪检大量脓细胞']
      ],
      hcolor: function (ci) { return ['', 'var(--ok)', 'var(--lesion)', 'var(--sym)', 'var(--stt)', 'var(--cn)'][ci] || null; },
      color: function (ri, ci, t) { return /↓/.test(t) ? 'var(--stt)' : /↑/.test(t) ? 'var(--lesion)' : null; }
    });
    gr.rows.forEach(function (r, i) { q.show(r, 300 + i * 500); });
    gr.cols.forEach(function (c) { q.show(c, 300); });
    var tip = K.text(g, 24, 520, '乙脑与中毒性菌痢同在夏秋季、同为儿童高热抽搐：中毒性菌痢 24 h 内休克，脑膜刺激征多阴性，脑脊液正常', { size: 13, bold: true, color: C.purple });
    q.show(tip, 4800);
    q.tick = function (t) { var k = Math.floor(Math.max(0, t - 5600) / 1400); gr.hlCol(t > 5600 && k < 4 ? k + 2 : -1); };
  }

  /* ---------- 9 流脑诊断、治疗与预防 ---------- */
  function dMenTx(g, q) {
    K.title(g, '流脑：怀疑即在 30 分钟内用抗菌药', '第 10 版 p169–171');
    var a = K.card(g, 24, 56, 448, 0, '确诊', ['瘀点组织液或脑脊液涂片：阳性率 60%–80%，用抗生素早期仍可阳性，是早期诊断的重要方法', '瘀斑组织液、血或脑脊液培养（用药前采集）', '抗原检测阳性率 90% 以上', '脑脊液：化脓性改变；病初或休克者可正常，12–24 h 复查', '血象：白细胞 (10–20)×10⁹/L，中性 80%–90%'], { color: C.blue, size: 13.5, gap: 4 });
    var b = K.card(g, 488, 56, 448, 0, '普通型病原治疗', ['青霉素：仍高度敏感，大剂量可在脑脊液达有效浓度；成人 800 万 U q8h，儿童 20 万–40 万 U/(kg·d)，疗程 5–7 天', '第三代头孢：头孢噻肟或头孢曲松，易透过血脑屏障，疗程 7 天', '氯霉素：用于不能用青霉素者，注意骨髓抑制', '颅高压：20% 甘露醇 1–2 g/kg'], { color: C.green, size: 13.5, gap: 4 });
    var c = K.card(g, 24, 0, 912, 0, '预防', ['隔离至症状消失后 3 天，一般不少于病后 7 天；密切接触者医学观察 7 天', '流行期避免大型集会，不带婴儿去公共场所；接种流脑疫苗'], { color: C.amber, size: 13.5, gap: 4 });
    var by = K.equalize([a, b]);
    c.g.setAttribute('transform', 'translate(0,' + (by + 12) + ')');
    q.show(a.g, 300); q.show(b.g, 1600); q.show(c.g, 3200);
  }

  var HTML = {
    jecyc: '<h2>乙脑流行病学</h2><ul><li>乙脑病毒（黄病毒属），人兽共患自然疫源性疾病</li><li><b>猪是主要传染源</b>（仔猪感染率近 100%，病毒血症长）；人不是主要传染源</li><li>传播：蚊叮咬，<b>三带喙库蚊</b>是主要媒介；蚊可越冬、经卵传代，也是长期储存宿主</li><li>人群：10 岁以下儿童为主，2～6 岁最高；显性 : 隐性 = 1 : (300～2000)</li><li>季节：80%～90% 在 7、8、9 月；高度散发</li></ul><div class="box tip"><b class="t">名词解释·流行性乙型脑炎</b>乙脑病毒引起的以脑实质炎症为主要病变的急性中枢神经系统传染病；经蚊传播，猪为主要传染源，夏秋季流行；以高热、意识障碍、抽搐、病理反射及脑膜刺激征为特征，重者中枢性呼吸衰竭。</div>',
    jepath: '<h2>乙脑病理</h2><p>累及整个中枢神经系统灰质，以<b>大脑皮质、基底核、视丘</b>最重，脊髓最轻。</p><ol><li>神经细胞变性、坏死</li><li>软化灶：筛网状</li><li>血管变化和炎症反应：血管套</li><li>胶质细胞增生：小胶质细胞结节</li></ol><div class="box warn"><b class="t">原题</b>不是乙脑病理改变的是“神经纤维脱髓鞘改变”。</div>',
    jecourse: '<h2>乙脑临床四期</h2><div class="tw"><table><tr><th>分期</th><th>时间</th><th>要点</th></tr><tr><td>初期</td><td>第 1～3 天</td><td>病毒血症期；高热 39～40℃，精神萎靡、嗜睡</td></tr><tr><td>极期</td><td>第 4～10 天</td><td>高热、意识障碍、惊厥抽搐、呼吸衰竭；脑膜刺激征、病理征；循环衰竭少见</td></tr><tr><td>恢复期</td><td>约 2 周；重型 1～6 个月</td><td>低热、多汗、失语、瘫痪、痴呆等</td></tr><tr><td>后遗症期</td><td>半年后</td><td>5%～20% 重型：失语、瘫痪、精神失常、痴呆、癫痫</td></tr></table></div><p>实验室：白细胞 (10～20)×10⁹/L，中性 &gt;80%；脑脊液无色透明或微混，白细胞多在 (50～500)×10⁶/L，早期中性后淋巴，糖正常或偏高，氯化物正常；特异性 IgM 病后 3～4 天出现，2 周达高峰，用于早期诊断。</p>',
    jetriad: '<h2>高热、抽搐、呼吸衰竭</h2><p>三者互为因果，呼吸衰竭是主要死因。</p><ul><li><b>高热</b>：物理降温为主、药物为辅，肛温保持 38℃ 左右；禁冰水擦浴；亚冬眠：氯丙嗪和异丙嗪各 0.5～1.0 mg/kg，q4～6h，3～5 天</li><li><b>抽搐</b>：去除病因（降温、20% 甘露醇 1～2 g/kg 脱水）+ 镇静（地西泮、水合氯醛）</li><li><b>呼吸衰竭</b>：吸氧、脱水、吸痰，必要时气管插管/切开、呼吸机；中枢性首选洛贝林；东莨菪碱、山莨菪碱；纳洛酮</li></ul><p>脑疝：颞叶疝患侧瞳孔先小后大；枕骨大孔疝生命体征紊乱早、可突发呼吸骤停。</p>',
    men: '<h2>流脑病原与流行病学</h2><ul><li>脑膜炎奈瑟菌，革兰阴性双球菌；人是唯一天然宿主</li><li>传染源：带菌者和患者，<b>带菌者意义更重要</b></li><li>飞沫传播；5 岁以下尤其 6 个月～2 岁发病率最高；冬春季（2～4 月）</li><li>内毒素是致病的重要因素：微循环障碍、休克、DIC、瘀点瘀斑</li></ul><div class="box tip"><b class="t">名词解释·流行性脑脊髓膜炎</b>脑膜炎奈瑟菌引起的急性化脓性脑膜炎，经飞沫传播，冬春季高发；突发高热、剧烈头痛、频繁呕吐、皮肤黏膜瘀点瘀斑和脑膜刺激征，重者感染性休克和脑实质损害。</div>',
    mencourse: '<h2>普通型四期（p168）</h2><ol><li>前驱期（上感期）：1～2 天</li><li>败血症期：1～2 天，高热寒战、<b>瘀点</b>（70%～90%，四肢、软腭、眼结膜、臀部）</li><li>脑膜炎期：2～5 天，剧烈头痛、喷射性呕吐、脑膜刺激征；婴儿前囟隆起</li><li>恢复期：1～3 周；约 10% 口周疱疹</li></ol><p>另有轻型（流行后期）、慢性型（成人多，间歇发热、成批皮疹、关节痛）。</p>',
    ful: '<h2>暴发型流脑</h2><div class="tw"><table><tr><th>型</th><th>表现</th><th>治疗要点</th></tr><tr><td>休克型</td><td>瘀点瘀斑迅速融合成片，24 h 内循环衰竭，常并发 DIC</td><td>尽早抗菌；扩容纠酸（先盐后糖、先快后慢）；山莨菪碱；肝素；激素</td></tr><tr><td>脑膜脑炎型</td><td>1～2 天内昏迷、惊厥、颅高压、脑疝</td><td>抗菌；甘露醇脱水防脑疝；呼吸支持</td></tr><tr><td>混合型</td><td>两型兼有，最凶险</td><td>兼顾，有所侧重</td></tr></table></div>',
    csf: '<h2>中枢感染脑脊液鉴别</h2><div class="tw"><table><tr><th></th><th>流脑</th><th>结脑</th><th>乙脑</th><th>中毒性菌痢</th></tr><tr><td>季节</td><td>冬春</td><td>无</td><td>夏秋</td><td>夏秋</td></tr><tr><td>外观</td><td>脓样</td><td>微混、薄膜</td><td>清亮或微混</td><td>正常</td></tr><tr><td>白细胞</td><td>&gt;1000，多核</td><td>50～500，淋巴</td><td>50～500</td><td>正常</td></tr><tr><td>糖</td><td>↓↓</td><td>↓</td><td>正常</td><td>正常</td></tr><tr><td>氯化物</td><td>↓</td><td>↓↓</td><td>正常</td><td>正常</td></tr></table></div><p>乙脑：脑实质损害为主，脑脊液为无菌性脑膜炎改变；流脑：瘀点瘀斑 + 化脓性脑脊液。</p>',
    mentx: '<h2>流脑诊断与治疗（p169–171）</h2><ul><li>瘀点涂片阳性率 60%～80%，早期诊断重要方法；培养用药前采集</li><li><b>高度怀疑即在 30 分钟内给抗菌药</b></li><li>青霉素：成人 800 万 U q8h；儿童 20 万～40 万 U/(kg·d) 分 3 次；5～7 天</li><li>头孢噻肟、头孢曲松：7 天；氯霉素：不能用青霉素者</li><li>颅高压：20% 甘露醇 1～2 g/kg</li></ul><p>预防：隔离至症状消失后 3 天，一般不少于病后 7 天；接触者医学观察 7 天；疫苗。</p>'
  };
  var TABLE = HTML.csf;
  var ITEMS = [
    { id: 'jecyc', name: '乙脑：猪—蚊—人', short: '乙脑传播', group: '乙脑', cap: '猪是主要传染源，三带喙库蚊传播，7–9 月，10 岁以下儿童；人是终末宿主', tourMs: 9000, draw: dJeCyc },
    { id: 'jepath', name: '乙脑病理：脑实质炎症', short: '乙脑病理', group: '乙脑', cap: '皮质、基底核、丘脑最重；神经元坏死、筛网状软化灶、血管套、胶质结节；不是脱髓鞘', tourMs: 8000, draw: dJePath },
    { id: 'jecourse', name: '乙脑四期', short: '乙脑四期', group: '乙脑', cap: '初期 1–3 天，极期 4–10 天（高热、意识障碍、抽搐、呼衰），恢复期，后遗症期（半年后）', tourMs: 14000, draw: dJeCourse },
    { id: 'jetriad', name: '极期三关：高热、抽搐、呼吸衰竭', short: '三关', group: '乙脑', cap: '三者互为因果，呼吸衰竭是主要死因；物理降温为主，去因镇静止抽，呼衰按病因处理', tourMs: 9000, draw: dJeTriad },
    { id: 'men', name: '流脑：病原、传播与发病', short: '流脑传播', group: '流脑', cap: '脑膜炎奈瑟菌，带菌者是更重要的传染源，飞沫传播，冬春季，6 个月–2 岁最高；内毒素致瘀点休克', tourMs: 8500, draw: dMen },
    { id: 'mencourse', name: '流脑普通型四期', short: '普通型四期', group: '流脑', cap: '前驱期 → 败血症期（瘀点）→ 脑膜炎期（脑膜刺激征）→ 恢复期', tourMs: 8500, draw: dMenCourse },
    { id: 'ful', name: '暴发型流脑三型', short: '暴发型', group: '流脑', cap: '休克型（瘀斑融合、24 h 循环衰竭、DIC）、脑膜脑炎型（颅高压、脑疝）、混合型（最凶险）', tourMs: 9000, draw: dFul },
    { id: 'csf', name: '中枢感染的脑脊液鉴别', short: '脑脊液鉴别', group: '鉴别', cap: '流脑化脓性、结脑氯化物最低、乙脑糖氯正常、中毒性菌痢脑脊液正常', tourMs: 11500, draw: dCsf },
    { id: 'mentx', name: '流脑的诊断、治疗与预防', short: '流脑诊治', group: '流脑', cap: '瘀点涂片早期诊断；30 分钟内抗菌：大剂量青霉素或第三代头孢', tourMs: 6000, draw: dMenTx }
  ];
  ITEMS.forEach(function (it) { it.html = HTML[it.id]; });

  var QUIZ = [
    { q: '流行性乙型脑炎的传播途径是', o: ['呼吸道传播', '粪-口传播', '密切接触', '虫媒传播', '血液传播'], a: 3, why: '三带喙库蚊叮咬传播（原题）。', id: 'jecyc', src: 'WMU 原题' },
    { q: '我国大多数地区乙脑流行季节为', o: ['4、5、6 月', '5、6、7 月', '6、7、8 月', '7、8、9 月', '8、9、10 月'], a: 3, why: '80%–90% 病例集中在 7、8、9 月（原题）。', id: 'jecyc', src: 'WMU 原题' },
    { q: '乙脑的主要传染源是', o: ['患者', '隐性感染者', '猪', '蚊', '鸟类'], a: 2, why: '猪感染率最高、病毒血症长；蚊是传播媒介和长期储存宿主。', id: 'jecyc' },
    { q: '以下传染病中属于自然疫源性疾病的是', o: ['流脑', '乙脑', '伤寒', '细菌性痢疾', '霍乱'], a: 1, why: '乙脑、肾综合征出血热、钩体病、鼠疫、狂犬病等以动物为主要传染源（原题）。', id: 'jecyc', src: 'WMU 原题' },
    { q: '哪一项不是乙脑的中枢神经系统病理改变', o: ['血管内皮细胞肿胀、坏死', '神经细胞变性、坏死', '胶质细胞增生', '神经纤维脱髓鞘改变', '血管套'], a: 3, why: '乙脑为脑实质炎症；脱髓鞘不是其主要病理（原题）。', id: 'jepath', src: 'WMU 原题' },
    { q: '乙脑最主要的 3 种凶险症状是', o: ['高热、休克、循环衰竭', '高热、抽搐、呼吸衰竭', '昏迷、抽搐、休克', '昏迷、呼吸衰竭、休克', '昏迷、呼吸衰竭、高热'], a: 1, why: '三者互为因果，呼吸衰竭为主要死因（原题）。', id: 'jetriad', src: 'WMU 原题' },
    { q: '乙脑患者死亡的主要原因是', o: ['循环衰竭', '中枢性呼吸衰竭', '肾衰竭', '消化道出血', '继发感染'], a: 1, why: '以脑实质病变尤其延髓呼吸中枢病变为主要原因。', id: 'jetriad' },
    { q: '乙脑高热的处理原则是', o: ['药物降温为主', '物理降温为主、药物为辅，肛温保持 38℃ 左右', '冰水擦浴快速降温', '大剂量激素', '不必处理'], a: 1, why: '禁冰水擦浴，防寒战虚脱；持续高热伴抽搐用亚冬眠。', id: 'jetriad' },
    { q: '乙脑早期诊断常用', o: ['病毒分离', '血清特异性 IgM 抗体', '补体结合试验', '双份血清 IgG', '脑电图'], a: 1, why: 'IgM 病后 3–4 天出现，脑脊液最早第 2 天可测到，2 周达高峰。', id: 'jecourse' },
    { q: '流脑最重要的传染源是', o: ['患者', '带菌者', '猪', '鼠', '蚊'], a: 1, why: '流行期带菌率可达 50%，不易发现；患者治疗后细菌很快消失。', id: 'men' },
    { q: '流脑败血症期最具特征的体征是', o: ['玫瑰疹', '皮肤黏膜瘀点、瘀斑', '焦痂', '三红', '腓肠肌压痛'], a: 1, why: '70%–90% 患者出现瘀点，见于四肢、软腭、眼结膜及臀部。', id: 'mencourse' },
    { q: '暴发型流脑休克型的特点是', o: ['脑脊液明显化脓性改变', '24 小时内出现循环衰竭，瘀斑迅速融合成片', '起病缓慢', '多见于成人', '无皮疹'], a: 1, why: '休克型常并发 DIC；病初脑脊液多无改变。', id: 'ful' },
    { q: '流脑早期诊断简便而重要的方法是', o: ['血培养', '瘀点涂片找细菌', '脑脊液培养', '咽拭子培养', '头颅 CT'], a: 1, why: '瘀点涂片阳性率 60%–80%，用抗生素早期仍可阳性。', id: 'mentx' },
    { q: '夏秋季 5 岁儿童高热、抽搐、昏迷，脑脊液压力稍高、白细胞 200×10⁶/L、糖和氯化物正常，最可能是', o: ['流脑', '乙脑', '结核性脑膜炎', '中毒性菌痢', '隐球菌脑膜炎'], a: 1, why: '夏秋季 + 脑实质损害 + 无菌性脑膜炎脑脊液 → 乙脑；中毒性菌痢脑脊液正常。', id: 'csf' },
    { q: '普通型流脑首选的抗菌药物是', o: ['大剂量青霉素', '庆大霉素', '红霉素', '甲硝唑', '万古霉素'], a: 0, why: '青霉素仍高度敏感，加大剂量可在脑脊液达有效浓度；也可用头孢噻肟、头孢曲松。', id: 'mentx' }
  ];

  K.page({
    title: '乙脑与流脑图解',
    sub: '乙脑：猪—蚊—人、脑实质病理、四期与高热抽搐呼衰三关；流脑：带菌者与飞沫、瘀点瘀斑、普通型四期与暴发型三型；中枢感染脑脊液鉴别',
    items: ITEMS, quiz: QUIZ, table: TABLE, tableName: '脑脊液鉴别'
  });
})();
