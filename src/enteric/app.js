/* 细菌性痢疾与霍乱图解：按人卫《传染病学》第 10 版第五章第六节（p185–190）、第九节（p203–211）整理 */
(function () {
  'use strict';
  var Sh = window.Shell, S = Sh.S, T = Sh.T, K = window.Kit, C = K.C;

  /* 结肠示意：返回各段，便于高亮 */
  /* ---------- 整条结肠：一次画完，结肠袋连贯；病变段用柔边蒙版换色，不露接头。返回 hl(段名数组, 颜色) ---------- */
  function plColon(g, P) {
    var A = window.Atlas, mx = A.mx, DK = A.DK, cut = function (k) { return P[k].replace(/^M[^A-Za-z]+/, ' '); }, all = P.cecum + ['asc', 'trans', 'desc', 'sig'].map(cut).join(''), full = all + cut('rect'), N = plColon.n = (plColon.n || 0) + 1, Z = S('g', { class: 'flat', fill: 'none', 'stroke-linejoin': 'round' }, g), done = {};
    function draw(G, c) {
      A.tube(G, P.ileum, 11, c, { ends: [1, 0] });
      var E = S('g', { stroke: mx(c, 42, DK) }, G), H = S('g', { stroke: c, style: 'filter:' + Sh.fx('vol', 5) }, G);
      [[E, 2.4], [H, 0]].forEach(function (q) { S('path', { d: full, 'stroke-width': 19 + q[1], 'stroke-linecap': 'round' }, q[0]); S('path', { d: all, 'stroke-width': 25 + q[1], 'stroke-linecap': 'round', 'stroke-dasharray': '.1 13.4' }, q[0]); });
      S('path', { d: all, stroke: mx(c, 36, DK), 'stroke-width': 19, 'stroke-dasharray': '1.5 12', 'stroke-dashoffset': -6, 'stroke-opacity': .5, filter: A.blur(.6) }, G); S('path', { d: all, stroke: mx(c, 50, '#fff3ea'), 'stroke-width': 14, 'stroke-dasharray': '1.6 11.9', 'stroke-dashoffset': -7.6, 'stroke-opacity': .4, filter: A.blur(.6) }, G);
      A.line(G, full, mx(c, 46, '#fff3ea'), 2.8, .42); A.line(G, full, mx(c, 50, DK), .7, .4);
    }
    draw(S('g', null, Z), 'var(--gut)');
    return function (keys, c) {
      var id = 'pc' + N + keys.join(''); if (done[id]) return; done[id] = 1;
      var m = S('mask', { id: id, maskUnits: 'userSpaceOnUse', x: -30, y: -30, width: 340, height: 340 }, Z), end = keys[keys.length - 1] === 'rect' ? ' l0,20' : ''; S('path', { d: P[keys[0]] + keys.slice(1).map(cut).join('') + end, stroke: '#fff', 'stroke-width': 38, filter: A.blur(2.6) }, m); if (keys[0] === 'cecum') S('circle', { cx: 42, cy: 204, r: 24, fill: '#fff', filter: A.blur(2.6) }, m);
      draw(S('g', { mask: 'url(#' + id + ')' }, Z), c);
    };
  }
  function colon(g, x, y, s) {
    var G = S('g', { transform: 'translate(' + x + ',' + y + ') scale(' + s + ')' }, g), seg = {};
    var P = {
      ileum: 'M120,196 C100,198 78,198 58,194',
      cecum: 'M44,206 C30,206 26,190 30,176',
      asc: 'M30,176 L30,58',
      trans: 'M30,58 C30,30 60,26 130,30 C200,26 236,30 236,58',
      desc: 'M236,58 L236,168',
      sig: 'M236,168 C236,206 206,214 186,198 C168,184 150,190 146,206',
      rect: 'M146,206 L146,252'
    };
    var HL = plColon(G, P);
    T(G, 11, 120, '升', { 'font-size': 13, 'text-anchor': 'end', class: 't-mut' }); T(G, 255, 120, '降', { 'font-size': 13, class: 't-mut' });
    T(G, 133, 6, '横结肠', { 'font-size': 13, 'text-anchor': 'middle', class: 't-mut' });
    T(G, 34, 236, '盲肠', { 'font-size': 13, 'text-anchor': 'middle', class: 't-mut' }); T(G, 212, 238, '乙状', { 'font-size': 13, class: 't-mut' });
    T(G, 168, 254, '直肠', { 'font-size': 13, class: 't-mut' }); T(G, 72, 186, '回肠末段', { 'font-size': 12, class: 't-mut' });
    seg.g = G;
    seg.hl = HL;
    return seg;
  }

  /* ---------- 1 志贺菌侵袭结肠 ---------- */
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
  function dInv(g, q) {
    K.title(g, '志贺菌：侵袭结肠黏膜，病变在乙状结肠与直肠', '第 10 版 p186');
    var c = colon(g, 40, 70, 1.25);
    q.at(900, function () { c.hl(['sig', 'rect'], '#e0605a'); });
    var lab = K.text(g, 210, 418, '病变以乙状结肠、直肠为主', { size: 15, bold: true, color: C.red, anchor: 'middle' });
    q.show(lab, 1000);
    // 黏膜侵袭小图
    var X = 400, Y = 70, G = S('g', null, g);
    S('rect', { x: X, y: Y, width: 536, height: 226, rx: 12, class: 'pc' }, G);
    K.text(G, X + 16, Y + 26, '黏膜里发生了什么', { size: 15, bold: true });
    var i; plEpi(G, X + 26, Y + 70, 10, 46, 56, 4);
    plLayer(G, 'lp', X + 26, Y + 128, 496, 54);
    K.text(G, X + 514, Y + 92, '上皮', { size: 12.5, bold: true, cls: 'halo', anchor: 'end' });
    K.text(G, X + 514, Y + 176, '固有层', { size: 12.5, bold: true, cls: 'halo', anchor: 'end' });
    var bugs = [];
    for (i = 0; i < 7; i++) bugs.push(K.bug(G, X + 60 + i * 66, Y + 50, 'rod', { color: 'var(--cn)' }));
    var neut = S('g', { opacity: 0 }, G);
    for (i = 0; i < 9; i++) { S('circle', { cx: X + 60 + i * 52, cy: Y + 156 + (i % 2) * 10, r: 7, fill: '#e8d7f5', stroke: 'var(--cn)' }, neut); [[-3, -1.6], [1.4, -3], [2.8, 1.8]].forEach(function (l) { S('circle', { cx: X + 60 + i * 52 + l[0], cy: Y + 156 + (i % 2) * 10 + l[1], r: 2.5, fill: '#5d4591' }, neut); }); }
    var ulcer = S('g', { opacity: 0 }, G); plUlcer(ulcer, 'M' + (X + 176) + ',' + (Y + 70) + ' C' + (X + 196) + ',' + (Y + 108) + ' ' + (X + 300) + ',' + (Y + 108) + ' ' + (X + 320) + ',' + (Y + 70) + ' Z');
    var pm = K.text(G, X + 248, Y + 210, '纤维素 + 坏死组织 + 炎细胞 → 假膜，脱落后成“地图状”浅溃疡', { size: 13, anchor: 'middle', bold: true, color: C.red });
    pm.setAttribute('opacity', 0);
    q.at(2200, function () { Sh.fade(neut, 1, 500); });
    q.at(3600, function () { Sh.fade(ulcer, 0.9, 600); Sh.fade(pm, 1, 500); });
    var flow = K.card(g, 400, 310, 536, 0, '两种毒素，两类后果', ['内毒素入血 → 发热、毒血症；释放血管活性物质 → 微循环衰竭 → 感染性休克、DIC = 中毒性菌痢', '志贺毒素（外毒素）抑制蛋白质合成 → 上皮损伤 → 出血性结肠炎、溶血尿毒症综合征', '10～100 个强毒力细菌即可致病；病后免疫短暂，型间无交叉免疫，易反复感染'], { color: C.purple, size: 13.5, gap: 5 });
    q.show(flow.g, 5200);
    q.tick = function (t) {
      bugs.forEach(function (b, i) {
        var u = Math.min(1, Math.max(0, (t - 600 - i * 120) / 1400));
        b.setAttribute('transform', 'translate(' + (X + 60 + i * 66) + ',' + (Y + 50 + u * 100) + ')');
      });
    };
  }

  /* ---------- 2 急性菌痢四型与慢性菌痢 ---------- */
  function dTypes(g, q) {
    K.title(g, '菌痢分型：急性四型 + 慢性三型', '第 10 版 p187');
    var T4 = [
      ['普通型（典型）', C.amber, ['畏寒、发热 ≥39℃', '稀水样便 1–2 天后转黏液脓血便，每天 10 余次至数十次，量少', '里急后重明显，左下腹压痛', '病程 1–2 周，少数转慢性']],
      ['轻型（非典型）', C.green, ['无热或低热', '每天 <10 次，稀便有黏液，可无脓血', '里急后重轻或缺如', '1 周左右自愈']],
      ['重型', C.red, ['老年、体弱、营养不良多见', '每天 30 次以上稀水脓血便，可排出假膜', '中毒性肠麻痹、外周循环衰竭', '可以中毒性休克为突出表现']],
      ['中毒型', C.deep, ['2–7 岁儿童多见', '起病急骤，高热、惊厥、昏迷', '迅速发生循环和/或呼吸衰竭', '肠道症状很轻或缺如']]
    ];
    var cs = T4.map(function (t, i) { return K.card(g, 24 + i * 230, 56, 218, 0, t[0], t[2], { color: t[1], size: 14, gap: 8 }); });
    var by = K.equalize(cs);
    cs.forEach(function (c, i) { q.show(c.g, 300 + i * 1300); });
    var ch = K.card(g, 24, by + 16, 912, 0, '慢性菌痢：反复发作或迁延不愈达 2 个月以上', ['慢性迁延型：迁延不愈、时轻时重，长期腹泻致营养不良、贫血', '急性发作型：有慢性菌痢史，又出现急性表现，但全身毒血症状不明显', '慢性隐匿型：有急性菌痢史，无明显症状，粪便培养可检出志贺菌，肠镜见病变'], { color: C.purple, size: 13.5, gap: 5 });
    q.show(ch.g, 5800);
  }

  /* ---------- 3 中毒性菌痢 ---------- */
  function dToxic(g, q) {
    K.title(g, '中毒性菌痢：先休克、抽搐，后才腹泻', '2–7 岁儿童，夏秋季');
    var ch = K.chart(g, {
      x: 70, y: 86, w: 420, h: 180, x0: 0, x1: 24, y0: 36.5, y1: 41.5, grid: true,
      xticks: [[0, '0'], [6, '6 h'], [12, '12 h'], [18, '18 h'], [24, '24 h']], yticks: [[37, '37'], [39, '39'], [41, '41']], ylabel: '体温 ℃',
      series: [{ pts: [[0, 37], [1, 38.6], [2, 40], [4, 40.8], [8, 40.9], [12, 40.6], [18, 40.4], [24, 40.2]], color: C.red, width: 3 }]
    });
    var ev = [[3, '惊厥、嗜睡', C.purple], [7, '面色苍白、四肢厥冷、血压下降', C.red], [13, '才出现痢疾样粪便', C.amber]].map(function (e, i) {
      var G = ch.vline(e[0], e[2], e[1], { dy: 160 - i * 46, size: 12.5 }); return G;
    });
    ev.forEach(function (e, i) { q.show(e, 1400 + i * 1400); });
    var tip = K.card(g, 70, 300, 420, 0, '怎么确诊', '起病时可无腹痛腹泻：用生理盐水灌肠或肛拭子取粪便镜检，见大量白细胞（≥15 个/HP）、脓细胞和红细胞；粪培养出志贺菌确诊', { color: C.blue, size: 13.5 });
    q.show(tip.g, 5600);
    var T3 = [
      ['休克型（周围循环衰竭型）', C.red, '较常见：面色苍白、四肢厥冷、皮肤花斑、发绀、脉细速、血压下降，可伴心肾功能不全'],
      ['脑型（呼吸衰竭型）', C.purple, '脑血管痉挛 → 脑水肿、颅内压增高甚至脑疝：剧烈头痛、频繁呕吐、惊厥昏迷、瞳孔不等大，中枢性呼吸衰竭；病死率高'],
      ['混合型', C.deep, '兼有两型表现，最凶险，病死率 90% 以上']
    ];
    var y = 60;
    T3.forEach(function (t, i) { var c = K.card(g, 520, y, 416, 0, t[0], t[2], { color: t[1], size: 13.5 }); q.show(c.g, 2200 + i * 1500); y = c.bottom + 10; });
    var tx = K.card(g, 520, 366, 416, 0, '抢救要点', ['降温止惊：物理降温，高热惊厥用亚冬眠', '休克型：扩容纠酸，血管活性药，激素，早期 DIC 用肝素', '脑型：20% 甘露醇 1–2 g/kg 每 4–6 h；保持气道、吸氧，必要时呼吸机', '抗菌：同急性菌痢，先静脉后口服'], { color: C.green, size: 13, gap: 3 });
    q.show(tx.g, 7600);
    q.tick = function (t) { ch.to(t / 5000 * 24, false); };
  }

  /* ---------- 4 菌痢与阿米巴痢疾 ---------- */
  function dAmoeba(g, q) {
    K.title(g, '细菌性痢疾与阿米巴痢疾', '表 5-1');
    var c1 = colon(g, 34, 60, 0.82), c2 = colon(g, 264, 60, 0.82);
    c1.hl(['sig', 'rect'], '#e0605a'); c2.hl(['cecum', 'asc'], '#a65f00');
    K.text(g, 140, 302, '菌痢：直肠、乙状结肠', { size: 14, bold: true, color: C.red, anchor: 'middle' });
    K.text(g, 370, 302, '阿米巴：盲肠、升结肠', { size: 14, bold: true, color: C.warn, anchor: 'middle' });
    // 溃疡形态
    var u = S('g', null, g);
    plLayer(u, 'muc', 40, 330, 200, 22); plLayer(u, 'sub', 40, 352, 200, 48);
    plUlcer(u, 'M70,330 C80,344 110,344 120,330 Z'); plUlcer(u, 'M140,330 C146,340 170,342 186,330 Z');
    K.text(u, 140, 420, '浅表、地图状溃疡 + 假膜', { size: 13, anchor: 'middle', cls: 't-mut' });
    plLayer(u, 'muc', 270, 330, 200, 22); plLayer(u, 'sub', 270, 352, 200, 48);
    plUlcer(u, 'M360,330 L364,346 C340,356 336,388 370,392 C404,388 400,356 376,346 L380,330 Z');
    K.text(u, 370, 420, '口小底大的烧瓶样溃疡', { size: 13, anchor: 'middle', cls: 't-mut' });
    q.show(u, 1200);
    var gr = K.grid(g, {
      x: 494, y: 56, cols: [86, 178, 178], rh: 52, hh: 34, size: 12.5,
      head: ['', '细菌性痢疾', '阿米巴痢疾'],
      rows: [['病原', '志贺菌', '溶组织内阿米巴'], ['潜伏期', '数小时至 7 天', '数周至数月'], ['全身', '多有发热、毒血症状', '多不发热，少毒血症状'], ['腹痛', '重，有里急后重，左下腹压痛', '轻，无里急后重，右下腹压痛'], ['粪便', '量少，黏液脓血便；大量白细胞、红细胞，可见巨噬细胞', '量多，暗红色果酱样，腥臭；红细胞多、白细胞少，夏科-莱登结晶，找到滋养体'], ['血白细胞', '总数、中性粒明显增多', '早期略增多'], ['肠镜', '弥漫充血水肿、浅表溃疡', '散发溃疡，边缘深切，周围红晕']],
      hcolor: function (ci) { return ci === 1 ? 'var(--lesion)' : ci === 2 ? 'var(--warn)' : null; }
    });
    gr.rows.forEach(function (r, i) { q.show(r, 2000 + i * 700); });
    gr.cols.forEach(function (c, i) { if (i) q.show(c, 2000); });
    q.tick = function (t) { var k = Math.floor(Math.max(0, t - 2000) / 700); gr.hlRow(t > 2000 && k < 7 ? k : -1); };
  }

  /* ---------- 5 菌痢诊断与治疗 ---------- */
  function dDtx(g, q) {
    K.title(g, '菌痢：诊断与治疗', '第 10 版 p187–190');
    var a = K.card(g, 24, 56, 444, 0, '诊断', ['夏秋季，不洁饮食或接触史', '发热、腹痛、腹泻、里急后重、黏液脓血便，左下腹压痛', '粪便镜检白细胞 ≥15 个/HP、脓细胞、红细胞，见巨噬细胞有助诊断', '确诊：粪便培养出志贺菌（用抗菌药前、取黏液脓血部分、早期多次送检）', '血象：白细胞 (10–20)×10⁹/L，中性粒为主'], { color: C.blue, size: 13.5, gap: 5 });
    var b = K.card(g, 490, 56, 446, 0, '急性普通型治疗', ['消化道隔离至症状消失、粪便培养连续 2 次阴性', '轻型可不用抗菌药；抗菌疗程 3–5 天', '首选喹诺酮类（环丙沙星）；儿童、孕妇、哺乳期非必要不用', '二线：头孢曲松、匹美西林，任何年龄可用', '小檗碱减少肠道分泌；补液首选 ORS'], { color: C.green, size: 13.5, gap: 5 });
    var c = K.card(g, 24, 324, 444, 0, '慢性菌痢', ['按药敏联用 2 种不同类型药物，疗程延长', '0.3% 小檗碱等药物保留灌肠，10–14 天为 1 个疗程', '菌群失调用微生态制剂'], { color: C.purple, size: 13.5, gap: 5 });
    var d = K.card(g, 490, 324, 446, 0, '鉴别要点', ['阿米巴痢疾：果酱样便、右下腹痛、找到滋养体', '细菌性食物中毒：集体发病，粪便白细胞 ≤5 个/HP', '中毒型的脑型要和乙脑鉴别：乙脑进展较缓、脑膜刺激征明显、脑脊液异常、乙脑 IgM 阳性', '慢性菌痢与结直肠癌、溃疡性结肠炎、慢性血吸虫病鉴别'], { color: C.amber, size: 13.5, gap: 5 });
    [a, b, c, d].forEach(function (x, i) { q.show(x.g, 300 + i * 1500); });
  }

  /* ---------- 6 霍乱肠毒素 ---------- */
  function dCt(g, q) {
    K.title(g, '霍乱肠毒素：cAMP 打开“分泌阀门”', '第 10 版 p204–205');
    var X = 140, Y = 150, W = 300, H = 250, G = S('g', null, g);
    S('rect', { x: 40, y: 64, width: 600, height: 72, rx: 10, fill: 'color-mix(in srgb,#5fb0ff 14%,var(--pan))', stroke: 'var(--line)' }, G);
    K.text(G, 56, 88, '肠腔（小肠上段）', { size: 13, cls: 't-mut' });
    var DK = 'var(--ink)', i; plCrypt(G, X, Y, W, H);
    K.text(G, X + 142, Y + 209, '核', { size: 12, anchor: 'middle', cls: 'halo' });
    K.text(G, X + W + 62, Y + 232, '隐窝细胞', { size: 13, cls: 't-mut' });
    // 毒素 A-B5
    var tox = S('g', null, g);
    for (i = 0; i < 5; i++) S('circle', { cx: 290 + i * 13, cy: 120, r: 7, fill: '#5fb0ff', stroke: 'var(--stt)' }, tox);
    S('circle', { cx: 316, cy: 104, r: 9, fill: '#e0605a', stroke: C.deep }, tox);
    var tl = K.text(g, 56, 112, '霍乱肠毒素 CT', { size: 13.5, bold: true, color: C.red }); var tl2 = K.text(g, 56, 130, '1 个 A（毒性）+ 5 个 B（结合）', { size: 12.5, cls: 't-mut' });
    var recp = K.text(g, X + 18, Y + 26, 'B 亚单位结合神经节苷脂 GM1', { size: 13, color: 'var(--stt)', bold: true, cls: 'halo' });
    var steps = [
      [Y + 64, 'A1 进入细胞：使 Gs 蛋白（GTP 酶）失活'], [Y + 94, '→ 腺苷环化酶持续活化'], [Y + 124, '→ ATP 不断变成 cAMP']
    ].map(function (s) { return K.text(g, X + 18, s[0], s[1], { size: 13.5, bold: true, cls: 'halo' }); });
    var camp = S('g', null, g), cps = [];
    for (i = 0; i < 16; i++) cps.push(S('circle', { cx: X + 40 + (i * 37) % 220, cy: Y + 150 + Math.floor(i / 6) * 10, r: 4, fill: 'var(--sym)', opacity: 0 }, camp));
    // 分泌与吸收
    var cl = K.flow(g, 'M' + (X + 260) + ',' + (Y + 30) + ' L' + (X + 260) + ',' + (Y - 70), 6, { color: 'var(--stt)', r: 4.5, period: 1600 });
    var wt = K.flow(g, 'M' + (X + 286) + ',' + (Y + 30) + ' L' + (X + 286) + ',' + (Y - 70), 6, { color: '#5fb0ff', r: 6, period: 2000 });
    var sec = K.text(g, 452, 96, '分泌 Cl⁻、HCO₃⁻、水 ↑↑', { size: 13, bold: true, color: C.blue });
    var abs = K.text(g, 452, 122, '吸收 Na⁺、Cl⁻ ↓', { size: 13, bold: true, color: C.red });
    var glu = K.card(g, 600, 160, 336, 0, 'ORS 为什么有效', '肠毒素抑制了 Na⁺、Cl⁻ 吸收，但葡萄糖吸收完好：葡萄糖带动 Na⁺ 配对吸收，进而带动 K⁺、碳酸氢盐和水吸收', { color: C.green, size: 13.5 });
    var nb = K.card(g, 600, 330, 336, 0, '记住', ['霍乱弧菌只黏附在小肠上段黏膜刷状缘，不侵入黏膜下层', '腹泻物是等渗的，含钾为血钾的 4–6 倍、碳酸氢盐很多 → 低钾、代谢性酸中毒', '胆汁减少 + 黏液增加 → 米泔水样便'], { color: C.purple, size: 13, gap: 4 });
    q.show(tox, 200); q.show(tl, 200); q.show(tl2, 200); q.show(recp, 1200); q.seq(steps, 2200, 900); q.show(sec, 5200); q.show(abs, 6000); q.show(glu.g, 7200); q.show(nb.g, 8400);
    q.tick = function (t) {
      var u = Math.min(1, Math.max(0, (t - 300) / 900));
      tox.setAttribute('transform', 'translate(0,' + (u * 26).toFixed(1) + ')');
      var n = Math.floor(Math.max(0, t - 4000) / 160);
      cps.forEach(function (c, i) { c.setAttribute('opacity', i < n ? 0.9 : 0); });
      cl.on = wt.on = t > 5000; cl.tick(t); wt.tick(t);
    };
  }

  /* ---------- 7 霍乱三期与脱水 ---------- */
  function dStages(g, q) {
    K.title(g, '霍乱的三期与脱水分度', '第 10 版 p205–206');
    var P = [
      ['泻吐期', C.blue, ['无痛性剧烈腹泻，不伴里急后重（首发）', '泥浆样 → 米泔水样或洗肉水样，无粪臭，稍有鱼腥味', '先泻后吐，喷射性，多不伴恶心', '多不发热；O139 群发热、腹痛较常见']],
      ['脱水期', C.red, ['脱水：眼窝凹陷、声音嘶哑、霍乱面容', '肌肉痉挛：低钠 → 腓肠肌、腹直肌', '低血钾：肌张力低、鼓肠、心律失常', '酸中毒：呼吸深快（Kussmaul）', '循环衰竭：低血容量性休克，可致急性肾衰竭']],
      ['恢复期（反应期）', C.green, ['腹泻停止、脱水纠正后症状消失', '约 1/3 因肠腔残留内毒素吸收出现反应性发热 38–39℃，1–3 天自退，儿童多见']]
    ];
    var x = 24, cs = [];
    P.forEach(function (p, i) { var c = K.card(g, x, 56, 296, 0, p[0], p[2], { color: p[1], size: 13.5, gap: 6 }); cs.push(c); q.show(c.g, 300 + i * 1500); x += 308; });
    var by = K.equalize(cs);
    var gr = K.grid(g, {
      x: 24, y: by + 14, cols: [100, 270, 270, 272], rh: 44, hh: 32, size: 13,
      head: ['脱水', '表现', '失水量（成人）', '儿童'],
      rows: [['轻度', '皮肤黏膜稍干燥，皮肤弹性略差', '约 1000 ml', '70–80 ml/kg'], ['中度', '皮肤弹性差、眼窝凹陷、声嘶、血压下降、尿少', '3000–3500 ml', '80–100 ml/kg'], ['重度', '霍乱面容、神志淡漠或不清、极度乏力、尿量明显减少', '约 4000 ml', '100–120 ml/kg']],
      color: function (ri, ci) { return ci === 0 ? ['var(--ok)', 'var(--sym)', 'var(--lesion)'][ri] : null; }
    });
    q.show(gr.g, 4800);
    var dry = K.text(g, 24, 530, '干性霍乱（暴发型/中毒型）：起病急骤，尚未出现吐泻即进入中毒性休克而死亡', { size: 13.5, bold: true, color: C.deep });
    q.show(dry, 6400);
  }

  /* ---------- 8 补液 ---------- */
  function dFluid(g, q) {
    K.title(g, '治疗关键是补液：先快后慢，见尿补钾', '第 10 版 p209–210');
    var a = K.card(g, 24, 56, 300, 0, 'ORS（WHO 配方，每 1000 ml）', ['葡萄糖 20 g', '氯化钠 3.5 g', '碳酸氢钠 2.5 g', '氯化钾 1.5 g', '轻度脱水以口服为主'], { color: C.green, size: 14, gap: 4 });
    var b = K.card(g, 24, 262, 300, 0, '静脉 541 液（每 1000 ml）', ['氯化钠 5 g、碳酸氢钠 4 g、氯化钾 1 g', '另加 50% 葡萄糖 20 ml 防低血糖', '中、重度脱水或呕吐不能口服者静脉补液，好转后尽快改口服'], { color: C.blue, size: 13.5, gap: 4 });
    q.show(a.g, 300); q.show(b.g, 1500);
    // 最初 24 h 补液量
    var X = 360, Y = 96, W = 560, G = S('g', null, g);
    K.text(G, X, 76, '最初 24 小时补液量（成人，ml）', { size: 15, bold: true });
    var R = [['轻度', 3000, 4000, C.green, '儿童 120–150 ml/kg'], ['中度', 4000, 8000, C.amber, '150–200 ml/kg'], ['重度', 8000, 12000, C.red, '200–250 ml/kg']];
    var sx = function (v) { return X + 60 + v / 12000 * (W - 300); };
    [0, 4000, 8000, 12000].forEach(function (v) { S('line', { x1: sx(v), y1: Y, x2: sx(v), y2: Y + 150, stroke: 'var(--line)', 'stroke-dasharray': '3 4' }, G); K.text(G, sx(v), Y + 168, String(v), { size: 12, anchor: 'middle', cls: 't-mut' }); });
    var bars = R.map(function (r, i) {
      var BG = S('g', null, g), y = Y + 14 + i * 46;
      K.text(BG, X + 48, y + 20, r[0], { size: 14, bold: true, anchor: 'end', color: r[3] });
      S('rect', { x: sx(0), y: y, width: sx(r[2]) - sx(0), height: 28, rx: 6, fill: r[3], 'fill-opacity': 0.12 }, BG);
      var rng = S('rect', { x: sx(r[1]), y: y, width: sx(r[2]) - sx(r[1]), height: 28, rx: 6, fill: r[3], 'fill-opacity': 0.55 }, BG);
      K.text(BG, sx(r[2]) + 8, y + 19, r[1] + '–' + r[2] + '（' + r[4] + '）', { size: 12.5, cls: 't-mut' });
      return BG;
    });
    bars.forEach(function (b, i) { q.show(b, 2400 + i * 700); });
    var sp = K.card(g, 360, 290, 576, 0, '速度与补钾', ['最初 1–2 小时快速滴入：中型每分钟 5–10 ml；重型开始每分钟 40–80 ml，以后 20–30 ml，需多条通路或加压', '脱水纠正、有尿后补钾：0.1–0.3 g/kg，浓度不超过 0.3%（儿童尤其重要）', '24 小时后按病情调整；输液过快易致急性心力衰竭、肺水肿'], { color: C.red, size: 13.5, gap: 5 });
    var ab = K.card(g, 24, 452, 912, 0, null, '抗菌药只是辅助（缩短病程、减少腹泻、清除病原）：环丙沙星、诺氟沙星、多西环素或 SMZ-TMP 口服；氯丙嗪、小檗碱有抗肠毒素作用', { color: C.purple, size: 13.5 });
    q.show(sp.g, 4600); q.show(ab.g, 6200);
  }

  /* ---------- 9 诊断与报告 ---------- */
  function dDx(g, q) {
    K.title(g, '霍乱的确诊与甲类管理', '第 10 版 p206–209');
    // 显微镜视野：动力试验与制动试验
    var cx = 220, cy = 250, R = 150, G = S('g', null, g);
    S('circle', { cx: cx, cy: cy, r: R, fill: '#0d1a1e', stroke: 'var(--line)', 'stroke-width': 3 }, G);
    var cid = 'ctc' + Math.round(Math.random() * 1e6), clip = S('clipPath', { id: cid }, G); S('circle', { cx: cx, cy: cy, r: R - 2 }, clip);
    var V = S('g', { 'clip-path': 'url(#' + cid + ')' }, G), vib = [];
    for (var i = 0; i < 16; i++) vib.push({ el: K.bug(V, cx, cy, 'comma', { color: '#d6c8ff', s: 1.3 }), x: cx + ((i * 53) % 220) - 110, y: cy + ((i * 97) % 220) - 110, vx: ((i * 37) % 7) - 3 + 0.5, vy: ((i * 29) % 7) - 3 + 0.5 });
    var lab = K.text(g, cx, 430, '暗视野：穿梭状运动（动力试验阳性）', { size: 14, bold: true, anchor: 'middle', color: C.blue });
    var stop = K.text(g, cx, 456, '加 O1 群抗血清 → 停止运动 = O1 群', { size: 14, bold: true, anchor: 'middle', color: C.red });
    var st2 = K.text(g, cx, 480, '仍运动 → 再加 O139 抗血清 → 停止 = O139 群', { size: 13, anchor: 'middle', cls: 't-mut' });
    q.show(stop, 5000); q.show(st2, 6000);
    var a = K.card(g, 420, 56, 516, 0, '病原学检查', ['粪便涂片革兰染色：革兰阴性弧菌，鱼群样排列', '动力试验 + 制动试验：快速初步诊断', '增菌培养：用抗菌药前留粪，pH 8.6 碱性蛋白胨水 37℃ 6–8 小时 → TCBS 等选择性培养基分离（确诊）', '血象：血液浓缩，红、白细胞均升高'], { color: C.blue, size: 13.5, gap: 5 });
    var b = K.card(g, 420, 270, 516, 0, '甲类传染病：严格隔离、立即上报', ['确诊和疑似病例分别隔离，排泄物彻底消毒', '症状消失后隔天粪便培养 1 次，连续 2 次阴性解除隔离', '接触者严密检疫 5 天，留粪培养并服药预防', '病后免疫不持久；O1 群与 O139 群之间无交叉免疫'], { color: C.red, size: 13.5, gap: 5 });
    q.show(a.g, 2400); q.show(b.g, 3800);
    q.tick = function (t, dt) {
      var stopped = t > 5000;
      vib.forEach(function (v, i) {
        if (!stopped) { v.x += v.vx * 1.6; v.y += v.vy * 1.6; if (Math.abs(v.x - cx) > R - 16) v.vx *= -1; if (Math.abs(v.y - cy) > R - 16) v.vy *= -1; }
        v.el.setAttribute('transform', 'translate(' + v.x.toFixed(1) + ',' + v.y.toFixed(1) + ') rotate(' + (Math.atan2(v.vy, v.vx) * 57.3).toFixed(0) + ') scale(1.3)');
      });
    };
  }

  var HTML = {
    inv: '<h2>志贺菌的致病</h2><ul><li>志贺菌属 4 群：A 痢疾志贺菌（毒力最强）、B 福氏（易转慢性）、C 鲍氏、D 宋内（症状轻）；我国以福氏、宋内为主</li><li>革兰阴性杆菌，无鞭毛、无动力；10～100 个强毒力细菌即可致病</li><li>侵袭结肠黏膜上皮 → 固有层繁殖 → 炎症、坏死、溃疡 → 黏液脓血便</li><li>内毒素：发热、毒血症；微循环衰竭 → 感染性休克、DIC（中毒性菌痢）</li><li>志贺毒素（外毒素）：抑制蛋白质合成 → 出血性结肠炎、溶血尿毒症综合征</li></ul><h3>病理</h3><p>以<b>乙状结肠与直肠</b>为主，严重者波及整个结肠和回肠末段；基本病变为<b>弥漫性纤维蛋白渗出性炎症</b>：急性卡他性炎 → 假膜性炎 → 约 1 周假膜脱落成“地图状”溃疡 → 愈合。中毒型肠道病变轻微，突出的是脑和脑干水肿。慢性者瘢痕、息肉，少数肠腔狭窄。</p><p>传播：粪-口；人群普遍易感，病后免疫短暂，型间无交叉免疫，易反复感染；夏秋季高发。</p>',
    types: '<h2>临床分型（p187）</h2><p>潜伏期一般 1～4 天。</p><div class="tw"><table><tr><th>型</th><th>要点</th></tr><tr><td>普通型</td><td>畏寒发热 ≥39℃；稀水样便 1～2 天后转黏液脓血便，每天十余次至数十次，量少；里急后重、左下腹压痛；病程 1～2 周</td></tr><tr><td>轻型</td><td>无热或低热；每天 &lt;10 次，可无脓血；里急后重轻；1 周左右自愈</td></tr><tr><td>重型</td><td>老年体弱多见；每天 30 次以上稀水脓血便，可排假膜；中毒性肠麻痹、循环衰竭</td></tr><tr><td>中毒型</td><td>2～7 岁儿童；高热、惊厥、昏迷，迅速循环/呼吸衰竭；肠道症状轻或缺如</td></tr></table></div><h3>慢性菌痢（≥2 个月）</h3><ul><li>慢性迁延型</li><li>急性发作型</li><li>慢性隐匿型：无症状但粪培养阳性</li></ul>',
    toxic: '<h2>中毒性菌痢</h2><ul><li>2～7 岁儿童多见，起病急骤，突起高热、全身中毒症状重，嗜睡或烦躁、昏迷、抽搐，迅速循环和呼吸衰竭</li><li><b>肠道症状很轻或缺如</b>，常于发病数小时后才出现痢疾样粪便 → 盐水灌肠或肛拭子取粪镜检</li></ul><div class="tw"><table><tr><th>型</th><th>表现</th></tr><tr><td>休克型（周围循环衰竭型）</td><td>较常见；面色苍白、四肢厥冷、皮肤花斑、发绀、脉细速、血压下降</td></tr><tr><td>脑型（呼吸衰竭型）</td><td>脑血管痉挛 → 脑水肿、颅高压、脑疝；惊厥、昏迷、瞳孔不等大、中枢性呼吸衰竭；病死率高</td></tr><tr><td>混合型</td><td>两型兼有，最凶险，病死率 90% 以上</td></tr></table></div><h3>抢救</h3><ul><li>降温止惊（亚冬眠）</li><li>休克型：扩容纠酸、血管活性药、激素、早期 DIC 用肝素</li><li>脑型：20% 甘露醇 1～2 g/kg 每 4～6 h；保持气道，必要时呼吸机</li><li>抗菌：先静脉，好转后口服</li></ul><div class="box tip"><b class="t">名词解释·中毒性细菌性痢疾</b>急性菌痢的危重型，多见于 2～7 岁儿童，起病急骤，突发高热、惊厥、嗜睡昏迷，迅速发生循环衰竭和/或呼吸衰竭，而肠道症状轻微甚至缺如。</div><div class="box warn"><b class="t">和乙脑鉴别</b>都在夏秋季、都是儿童高热抽搐；中毒性菌痢 24 h 内即出现休克、脑膜刺激征多阴性、脑脊液正常，灌肠粪检见大量脓细胞。</div>',
    amoeba: '<h2>急性细菌性痢疾与急性阿米巴痢疾（表 5-1）</h2><div class="tw"><table><tr><th></th><th>细菌性痢疾</th><th>阿米巴痢疾</th></tr><tr><td>病原</td><td>志贺菌</td><td>溶组织内阿米巴</td></tr><tr><td>潜伏期</td><td>数小时至 7 天</td><td>数周至数月</td></tr><tr><td>全身症状</td><td>多有发热、毒血症状</td><td>多不发热，少有毒血症状</td></tr><tr><td>腹痛与里急后重</td><td>腹痛重，有里急后重；左下腹压痛</td><td>腹痛轻，无里急后重；右下腹压痛</td></tr><tr><td>腹泻</td><td>每天十余次至数十次，量少</td><td>每天数次，量多</td></tr><tr><td>粪便</td><td>黏液脓血便，大量白细胞、红细胞，可见巨噬细胞；培养出志贺菌</td><td>暗红色果酱样，腥臭；白细胞少、红细胞多，夏科-莱登结晶，找到滋养体</td></tr><tr><td>血白细胞</td><td>总数和中性粒明显增多</td><td>早期略增多</td></tr><tr><td>结肠镜</td><td>弥漫性充血水肿、浅表溃疡，以直肠、乙状结肠为主</td><td>散发溃疡，边缘深切，周围红晕，溃疡间黏膜正常；以盲肠、升结肠为主</td></tr></table></div><p>阿米巴溃疡呈口小底大的烧瓶样；菌痢为浅表的地图状溃疡。</p>',
    dtx: '<h2>诊断与治疗（p188–190）</h2><h3>诊断</h3><ul><li>夏秋季、不洁饮食或接触史</li><li>发热、腹痛、腹泻、里急后重、黏液脓血便，左下腹压痛</li><li>粪便镜检白细胞 ≥15 个/HP、脓细胞、红细胞即可诊断；<b>确诊靠粪便培养出志贺菌</b></li></ul><h3>急性普通型</h3><ul><li>消化道隔离至症状消失、粪便培养连续 2 次阴性</li><li>轻型可不用抗菌药；疗程 3～5 天</li><li>首选喹诺酮类（环丙沙星）；儿童、孕妇、哺乳期非必要不用</li><li>WHO 二线：头孢曲松、匹美西林（任何年龄可用）</li><li>小檗碱 0.1～0.3 g 每天 3 次；补液以 ORS 为主</li><li>腹痛剧烈用颠茄或阿托品</li></ul><h3>慢性</h3><p>联用 2 种不同类型抗菌药、延长疗程；药物保留灌肠；微生态制剂。</p><h3>预防</h3><p>以切断传播途径为主；口服活菌苗（F2a 型依链株）对同型保护率约 80%。</p>',
    ct: '<h2>霍乱肠毒素的作用</h2><ol><li>霍乱弧菌靠鞭毛运动和毒素共调菌毛（TCP）黏附于小肠上段黏膜刷状缘，<b>不侵入黏膜下层</b></li><li>霍乱肠毒素（CT）：B 亚单位结合上皮细胞的神经节苷脂受体；A 亚单位（A1）进入细胞</li><li>A1 使 GTP 酶（Gs）失活 → 腺苷环化酶持续活化 → cAMP 大量生成</li><li>隐窝细胞过度分泌水、氯化物、碳酸盐；绒毛细胞对 Na⁺、Cl⁻ 吸收受抑制 → 剧烈水样腹泻</li><li>杯状细胞分泌黏液增加；胆汁分泌减少 → 米泔水样便</li></ol><div class="box tip"><b class="t">口服补液的原理</b>霍乱时肠道对葡萄糖的吸收能力仍然完好，葡萄糖的吸收能带动 Na⁺ 配对吸收以及 K⁺、碳酸氢盐和水的吸收。</div><p>粪便为等渗性：钠 135、氯 100、钾 15、碳酸氢盐 45 mmol/L；钾含量是血钾的 4～6 倍 → 有尿就补钾；碳酸氢盐丢失 → 代谢性酸中毒。</p>',
    stages: '<h2>霍乱的三期（p205–206）</h2><ol><li><b>泻吐期</b>：无痛性剧烈腹泻、不伴里急后重，泥浆样 → 米泔水样或洗肉水样，无粪臭，稍有鱼腥味；呕吐在腹泻之后，喷射性，多不伴恶心；多不发热（O139 群发热、腹痛较常见）</li><li><b>脱水期</b>：①脱水（霍乱面容：眼眶下陷、两颊深凹、神志淡漠）②肌肉痉挛（低钠：腓肠肌、腹直肌）③低血钾 ④尿毒症、酸中毒（Kussmaul 大呼吸）⑤循环衰竭（低血容量性休克）</li><li><b>恢复期或反应期</b>：约 1/3 出现反应性发热 38～39℃，持续 1～3 天，儿童多见</li></ol><div class="tw"><table><tr><th>脱水</th><th>表现</th><th>失水（成人/儿童）</th></tr><tr><td>轻度</td><td>皮肤黏膜稍干燥，弹性略差</td><td>约 1000 ml / 70～80 ml/kg</td></tr><tr><td>中度</td><td>弹性差、眼窝凹陷、声嘶、血压下降、尿少</td><td>3000～3500 ml / 80～100 ml/kg</td></tr><tr><td>重度</td><td>霍乱面容、神志淡漠或不清、极度乏力、尿量明显减少</td><td>约 4000 ml / 100～120 ml/kg</td></tr></table></div><div class="box tip"><b class="t">名词解释·干性霍乱</b>罕见的暴发型（中毒型）霍乱，起病急骤，尚未出现腹泻和呕吐即进入中毒性休克而死亡。</div><div class="box tip"><b class="t">简答“霍乱脱水期的临床表现”</b>按脱水、肌肉痉挛、低钾、尿毒症与酸中毒、循环衰竭五条写。</div>',
    fluid: '<h2>治疗：严格隔离，及时补液，辅以抗菌和对症</h2><h3>口服补液（ORS，每 1000 ml）</h3><p>葡萄糖 20 g、氯化钠 3.5 g、碳酸氢钠 2.5 g、氯化钾 1.5 g。轻度脱水以口服为主。</p><h3>静脉补液：541 液</h3><p>每升含氯化钠 5 g、碳酸氢钠 4 g、氯化钾 1 g，另加 50% 葡萄糖 20 ml 防低血糖；中、重度或剧烈呕吐者静脉补液，稳定后尽快改口服。</p><div class="tw"><table><tr><th>脱水</th><th>成人最初 24 h</th><th>儿童</th></tr><tr><td>轻度</td><td>3000～4000 ml</td><td>120～150 ml/kg</td></tr><tr><td>中度</td><td>4000～8000 ml</td><td>150～200 ml/kg</td></tr><tr><td>重度</td><td>8000～12000 ml</td><td>200～250 ml/kg</td></tr></table></div><ul><li>最初 1～2 h 快速：中型 5～10 ml/min；重型开始 40～80 ml/min，以后 20～30 ml/min</li><li>脱水纠正、有尿时补钾 0.1～0.3 g/kg，浓度 ≤0.3%</li><li>输液过快易致急性心衰、肺水肿</li></ul><h3>抗菌（辅助）</h3><p>环丙沙星、诺氟沙星、多西环素、SMZ-TMP 口服；氯丙嗪、小檗碱有抗肠毒素作用。</p>',
    dx: '<h2>诊断与管理</h2><ul><li>粪便涂片：革兰阴性弧菌，<b>鱼群样排列</b></li><li><b>动力试验</b>：新鲜粪便暗视野见穿梭状运动；<b>制动试验</b>：加 O1 群抗血清运动停止 → O1 群；否则加 O139 抗血清</li><li><b>增菌培养</b>：用抗菌药前留粪，pH 8.6 碱性蛋白胨水 → TCBS 等选择性培养基分离，确诊</li><li>血液浓缩，尿素氮、肌酐升高，碳酸氢根下降；纠酸后出现低钾</li></ul><div class="box warn"><b class="t">甲类传染病</b>严格隔离，确诊和疑似分别隔离，及时上报；症状消失后隔天粪便培养 1 次，连续 2 次阴性解除隔离；接触者检疫 5 天。</div><p>鉴别：菌痢（发热、里急后重、黏液脓血便）、细菌性食物中毒（集体发病、腹痛、先吐后泻）、ETEC 肠炎、病毒性肠炎（轮状病毒，秋冬季婴幼儿）。病后免疫不持久，O1 与 O139 无交叉免疫。</p>'
  };
  var TABLE = '<h2>四种“肠道病”一眼分</h2><div class="tw"><table><tr><th></th><th>伤寒</th><th>细菌性痢疾</th><th>阿米巴痢疾</th><th>霍乱</th></tr>' +
    '<tr><td>病原</td><td>伤寒沙门菌</td><td>志贺菌</td><td>溶组织内阿米巴</td><td>霍乱弧菌 O1/O139</td></tr>' +
    '<tr><td>部位</td><td>回肠下段淋巴组织</td><td>乙状结肠、直肠</td><td>盲肠、升结肠</td><td>小肠上段（不侵入）</td></tr>' +
    '<tr><td>发热</td><td>持续高热</td><td>有</td><td>多无</td><td>多无</td></tr>' +
    '<tr><td>腹痛</td><td>右下腹隐痛</td><td>重，里急后重，左下腹</td><td>轻，右下腹</td><td>无痛</td></tr>' +
    '<tr><td>粪便</td><td>便秘多见</td><td>黏液脓血便，量少</td><td>果酱样，量多腥臭</td><td>米泔水样，量大</td></tr>' +
    '<tr><td>确诊</td><td>血、骨髓培养</td><td>粪培养志贺菌</td><td>找到滋养体</td><td>粪培养霍乱弧菌</td></tr>' +
    '<tr><td>治疗重点</td><td>喹诺酮/头孢曲松 14 天</td><td>喹诺酮 3～5 天</td><td>甲硝唑</td><td>补液</td></tr></table></div>';

  var ITEMS = [
    { id: 'inv', name: '志贺菌侵袭结肠与病理', short: '菌痢发病', group: '细菌性痢疾', cap: '侵袭乙状结肠、直肠黏膜 → 纤维蛋白渗出性炎、假膜、地图状溃疡；内毒素致中毒型，志贺毒素致 HUS', tourMs: 10000, draw: dInv },
    { id: 'types', name: '菌痢分型：急性四型与慢性三型', short: '菌痢分型', group: '细菌性痢疾', cap: '普通型、轻型、重型、中毒型；慢性 ≥2 个月：迁延型、急性发作型、隐匿型', tourMs: 9500, draw: dTypes },
    { id: 'toxic', name: '中毒性菌痢：休克型、脑型、混合型', short: '中毒性菌痢', group: '细菌性痢疾', cap: '2–7 岁儿童，先高热惊厥、休克，后才腹泻；灌肠取粪镜检；混合型病死率 90% 以上', tourMs: 11000, draw: dToxic },
    { id: 'amoeba', name: '细菌性痢疾与阿米巴痢疾鉴别', short: '菌痢与阿米巴', group: '细菌性痢疾', cap: '菌痢：左下腹痛、里急后重、脓血便；阿米巴：右下腹、果酱样便、找到滋养体', tourMs: 10500, draw: dAmoeba },
    { id: 'dtx', name: '菌痢的诊断与治疗', short: '菌痢诊治', group: '细菌性痢疾', cap: '粪培养志贺菌确诊；首选喹诺酮（环丙沙星）3–5 天，儿童孕妇用头孢曲松', tourMs: 8500, draw: dDtx },
    { id: 'ct', name: '霍乱肠毒素的作用机制', short: '霍乱毒素', group: '霍乱', cap: 'B 亚单位结合 GM1，A1 → 腺苷环化酶持续活化 → cAMP↑ → 大量分泌 Cl⁻ 和水；葡萄糖吸收完好是 ORS 的原理', tourMs: 11500, draw: dCt },
    { id: 'stages', name: '霍乱三期与脱水分度', short: '三期与脱水', group: '霍乱', cap: '泻吐期无痛性米泔水样便、先泻后吐；脱水期五大表现；反应期 1/3 反应性发热', tourMs: 9000, draw: dStages },
    { id: 'fluid', name: '霍乱补液：ORS、541 液与补钾', short: '补液', group: '霍乱', cap: '轻度口服 ORS，中重度静脉 541 液；先快后慢，见尿补钾，抗菌只是辅助', tourMs: 8500, draw: dFluid },
    { id: 'dx', name: '霍乱的确诊与甲类管理', short: '确诊与管理', group: '霍乱', cap: '动力试验、制动试验快速诊断；碱性蛋白胨水增菌培养确诊；按甲类严格隔离', tourMs: 8500, draw: dDx }
  ];
  ITEMS.forEach(function (it) { it.html = HTML[it.id]; });

  var QUIZ = [
    { q: '细菌性痢疾的病变部位主要在', o: ['回肠末段', '盲肠和升结肠', '乙状结肠和直肠', '横结肠', '十二指肠'], a: 2, why: '菌痢以乙状结肠、直肠为主；阿米巴以盲肠、升结肠为主；伤寒在回肠下段。', id: 'inv' },
    { q: '细菌性痢疾肠黏膜的基本病理变化是', o: ['烧瓶样溃疡', '弥漫性纤维蛋白渗出性炎症', '集合淋巴结增生坏死', '肉芽肿性炎', '黏膜萎缩'], a: 1, why: '形成特征性假膜，脱落后为地图状浅溃疡（2025-06 判断题方向）。', id: 'inv' },
    { q: '我国细菌性痢疾的优势菌群是', o: ['痢疾志贺菌和鲍氏志贺菌', '福氏志贺菌和宋内志贺菌', '仅宋内志贺菌', '痢疾志贺菌', '鲍氏志贺菌'], a: 1, why: '福氏易转慢性，宋内症状轻，痢疾志贺菌毒力最强。', id: 'inv' },
    { q: '慢性菌痢是指病程超过', o: ['2 周', '1 个月', '2 个月', '3 个月', '6 个月'], a: 2, why: '反复发作或迁延不愈达 2 个月以上。', id: 'types' },
    { q: '5 岁男孩，夏季突发高热 40.5℃、反复惊厥 4 小时，面色苍白、四肢厥冷、血压下降，尚无腹泻。最可能的诊断是', o: ['流行性乙型脑炎', '中毒性细菌性痢疾', '流行性脑脊髓膜炎', '高热惊厥', '霍乱'], a: 1, why: '2–7 岁儿童、起病急骤、高热惊厥、迅速休克而肠道症状缺如 → 中毒性菌痢；应灌肠取粪镜检。', id: 'toxic' },
    { q: '中毒性菌痢病情最凶险的是', o: ['休克型', '脑型', '混合型', '普通型', '重型'], a: 2, why: '混合型兼有循环、呼吸、中枢衰竭，病死率 90% 以上；休克型最常见。', id: 'toxic' },
    { q: '下列哪项支持阿米巴痢疾而不是细菌性痢疾', o: ['里急后重明显', '左下腹压痛', '暗红色果酱样便、腥臭', '粪便大量白细胞', '血白细胞明显增多'], a: 2, why: '阿米巴：果酱样便、红细胞多白细胞少、夏科-莱登结晶、找到滋养体，右下腹压痛。', id: 'amoeba' },
    { q: '细菌性痢疾确诊的依据是', o: ['黏液脓血便', '粪便白细胞 ≥15 个/HP', '粪便培养出志贺菌', '血白细胞增高', '结肠镜见溃疡'], a: 2, why: '镜检可作临床诊断，确诊依赖病原学：粪便培养出志贺菌。', id: 'dtx' },
    { q: '成人急性菌痢首选的抗菌药物是', o: ['氯霉素', '环丙沙星', '甲硝唑', '庆大霉素', '万古霉素'], a: 1, why: '首选喹诺酮类（环丙沙星），疗程 3–5 天；儿童孕妇可用头孢曲松、匹美西林。', id: 'dtx' },
    { q: '霍乱腹泻的主要机制是', o: ['细菌侵袭肠黏膜引起溃疡', '霍乱肠毒素使肠上皮细胞 cAMP 升高', '内毒素引起微循环障碍', '肠道菌群失调', '小肠吸收面积减少'], a: 1, why: 'A1 使 Gs 失活 → 腺苷环化酶持续活化 → cAMP↑ → 分泌大量水和电解质；弧菌不侵入黏膜下层。', id: 'ct' },
    { q: '霍乱患者可以口服补液的原因是', o: ['肠黏膜对 Na⁺ 吸收正常', '肠道对葡萄糖的吸收能力仍然完好', '肠毒素被胃酸灭活', '口服液能抑制肠毒素', '肠道吸收面积增加'], a: 1, why: '葡萄糖吸收带动 Na⁺ 配对吸收以及 K⁺、碳酸氢盐、水的吸收。', id: 'ct' },
    { q: '典型霍乱的临床特点不包括', o: ['无痛性剧烈腹泻', '先泻后吐', '米泔水样便', '明显里急后重', '多不发热'], a: 3, why: '霍乱不伴里急后重；里急后重是菌痢的特点。', id: 'stages' },
    { q: '霍乱患者出现腓肠肌和腹直肌痉挛，主要原因是', o: ['低钾', '低钠', '低钙', '酸中毒', '高热'], a: 1, why: '吐泻丢失大量钠盐，低钠引起腓肠肌和腹直肌痉挛；低钾表现为肌张力降低、鼓肠、心律失常。', id: 'stages' },
    { q: '尚未出现吐泻即迅速发生中毒性休克死亡的霍乱称为', o: ['轻型霍乱', '重型霍乱', '干性霍乱', '副霍乱', 'O139 霍乱'], a: 2, why: '干性霍乱（暴发型、中毒型），罕见（2025-01 名词解释）。', id: 'stages' },
    { q: '霍乱治疗的关键是', o: ['抗菌药物', '及时补充液体和电解质', '止泻药', '糖皮质激素', '血管活性药物'], a: 1, why: '补液是关键；抗菌只是辅助。', id: 'fluid' },
    { q: '541 液每升含', o: ['氯化钠 5 g、碳酸氢钠 4 g、氯化钾 1 g', '氯化钠 4 g、碳酸氢钠 5 g、氯化钾 1 g', '氯化钠 3.5 g、碳酸氢钠 2.5 g、氯化钾 1.5 g', '氯化钠 9 g', '葡萄糖 20 g、氯化钠 3.5 g'], a: 0, why: '另加 50% 葡萄糖 20 ml 防低血糖；C 项是 ORS 中的电解质。', id: 'fluid' },
    { q: '霍乱快速初步诊断可用', o: ['肥达试验', '外斐反应', '动力试验和制动试验', '血培养', '粪便隐血'], a: 2, why: '暗视野见穿梭状运动，加 O1 抗血清后停止 → O1 群。确诊靠增菌培养。', id: 'dx' },
    { q: '关于霍乱，正确的是', o: ['属乙类传染病', '病后可获得长期免疫', 'O1 群与 O139 群有交叉免疫', '接触者检疫 5 天', '首选止泻剂'], a: 3, why: '霍乱为甲类；病后免疫不持久（2025-06 判断题）；O1 与 O139 无交叉免疫。', id: 'dx' }
  ];

  K.page({
    title: '细菌性痢疾与霍乱图解',
    sub: '志贺菌侵袭结肠，菌痢分型与中毒性菌痢，菌痢与阿米巴痢疾鉴别；霍乱肠毒素，三期与脱水分度，ORS 与 541 液，动力制动试验',
    items: ITEMS, quiz: QUIZ, table: TABLE, tableName: '肠道病对照'
  });
})();
