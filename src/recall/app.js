/* 传染病学原题陷阱速刷：精品课程题库原题 10 道 + 2024–2026 回忆判断与考点题；答案按第 10 版教材核对 */
(function () {
  'use strict';
  var Sh = window.Shell, S = Sh.S, T = Sh.T, K = window.Kit, C = K.C, W = 422;
  var ORI = '精品课程题库 · 原题';

  /* ---------- 图解小件 ---------- */
  function seq(els, gap) { els.forEach(function (e) { e.setAttribute('opacity', 0); }); return { els: els, gap: gap || 420 }; }
  function icons(g, y, list, color) {      // 一排图标 + 箭头
    var n = list.length, step = W / n;
    return list.map(function (it, i) {
      var G = S('g', null, g), x = step * (i + .5);
      K.icon(G, x, y, it[0], 34); K.text(G, x, y + 38, it[1], { size: 13.5, bold: true, anchor: 'middle' });
      if (it[2]) K.text(G, x, y + 56, it[2], { size: 12, anchor: 'middle', cls: 't-mut' });
      if (i && it[3] !== false) K.arrow(G, x - step + 34, y, x - 34, y, { color: color || C.teal, w: 2.4 });
      return G;
    });
  }
  function months(g, y, on, color, label) {
    var G = S('g', null, g);
    for (var i = 1; i <= 12; i++) {
      var hit = on.indexOf(i) >= 0, x = (i - 1) * 35.2;
      S('rect', { x: x, y: y, width: 32, height: 25, rx: 5, fill: hit ? color : 'var(--pan2)', stroke: 'var(--line)' }, G);
      T(G, x + 16, y + 17, i + '月', { 'font-size': 12, 'text-anchor': 'middle', 'font-weight': hit ? 700 : 400, fill: hit ? 'var(--on)' : 'var(--mut)' });
    }
    K.text(G, 0, y - 8, label, { size: 13, bold: true, color: color });
    return G;
  }
  function tab(g, y, cols, head, rows, o) {
    o = o || {};
    var t = K.grid(g, { x: 0, y: y, cols: cols, rh: o.rh || 31, hh: 28, size: o.size || 12.5, head: head, rows: rows, color: o.color, boldCell: o.bold });
    if (o.hi != null) t.hlRow(o.hi);
    return t.g;
  }
  function list(g, y, rows, o) {          // 勾叉清单
    o = o || {}; var h = o.h || 34;
    return rows.map(function (r, i) {
      var G = S('g', null, g), yy = y + i * (h + 5), ok = r[0], c = ok ? C.green : C.red;
      S('rect', { x: 0, y: yy, width: W, height: h, rx: 9, fill: K.mix(c, 9), stroke: K.mix(c, 55) }, G);
      S('circle', { cx: 19, cy: yy + h / 2, r: 10, fill: c }, G); T(G, 19, yy + h / 2 + 4.6, ok ? '✓' : '✗', { 'font-size': 13, 'text-anchor': 'middle', 'font-weight': 700, fill: 'var(--on)' });
      K.text(G, 38, yy + h / 2 + 4.6, r[1], { size: 13.5, bold: true });
      if (r[2]) K.text(G, W - 10, yy + h / 2 + 4.6, r[2], { size: 12.5, anchor: 'end', cls: 't-mut' });
      return G;
    });
  }
  function boxes(g, y, h, arr) {           // 一排卡片
    var n = arr.length, w = (W - (n - 1) * 8) / n, cs = arr.map(function (a, i) { return K.card(g, i * (w + 8), y, w, h || 0, a[0], a[1], { color: a[2], size: 12.5, tsize: 14, lh: 17.5, gap: 3 }); });
    if (!h) K.equalize(cs);
    return cs.map(function (c) { return c.g; });
  }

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
  var ITEMS = [
    { id: 'jeroute', name: '乙脑的传播途径', short: '乙脑传播', group: '原题精选', kind: 'orig', src: ORI,
      q: '流行性乙型脑炎的传播途径是', o: ['呼吸道传播', '粪-口传播', '密切接触', '虫媒传播', '其他'], a: 3, tm: [0],
      why: '乙脑经蚊叮咬传播，三带喙库蚊是主要传播媒介。',
      traps: [[0, '呼吸道飞沫传播的是流脑；两个病名只差一字，传播途径完全不同。'], [1, '粪-口传播见于伤寒、菌痢、霍乱、甲肝、戊肝。']],
      key: '乙脑 = 猪 → 蚊 → 人；流脑 = 人 → 飞沫 → 人', ref: ['第三章 · 流行性乙型脑炎', 113], dh: 220,
      draw: function (g) { var a = icons(g, 40, [['🐖', '猪', '主要传染源'], ['🦟', '三带喙库蚊', '主要媒介'], ['🧒', '儿童', '易感者']]); return seq(a.concat([K.card(g, 0, 122, W, 0, '人不是主要传染源', '人感染后病毒血症期短、血中病毒数量少；猪的感染率高、病毒血症期长，病毒含量多，所以猪是主要传染源。', { color: C.teal, size: 13, lh: 19 }).g])); } },
    { id: 'jeseason', name: '乙脑的流行季节', short: '乙脑季节', group: '原题精选', kind: 'orig', src: ORI,
      q: '流行性乙型脑炎在我国大多数地区的流行季节为', o: ['4、5、6 月', '5、6、7 月', '6、7、8 月', '7、8、9 月', '8、9、10 月'], a: 3, tm: [2],
      why: '80%～90% 的病例集中在 7、8、9 三个月，与蚊繁殖、气温和雨量有关。',
      traps: [[2, '“夏季 6–8 月”是最常见的错选；教材写的是 7、8、9 月。'], ['!', '流脑为冬春季，2～4 月为高峰。']],
      key: '乙脑 7–9 月，流脑 2–4 月', ref: ['第三章 · 流行性乙型脑炎', 114], dh: 210,
      draw: function (g) { return seq([months(g, 30, [7, 8, 9], C.teal, '乙脑：7、8、9 月（夏秋季）'), months(g, 100, [2, 3, 4], C.purple, '流脑：2～4 月（冬春季）'), K.text(g, 0, 164, '同样在夏秋季的：菌痢、中毒性菌痢、伤寒、疟疾、钩体病', { size: 13 })]); } },
    { id: 'jeage', name: '乙脑的好发年龄', short: '乙脑年龄', group: '原题精选', kind: 'orig', src: ORI,
      q: '流行性乙型脑炎发病人数 80% 以上的年龄组为', o: ['10 岁以下儿童', '10–20 岁', '21–30 岁', '30–40 岁', '41 岁以上'], a: 0, tm: [],
      why: '乙脑集中在 10 岁以下儿童，2～6 岁发病率最高。',
      traps: [['!', '儿童广泛接种疫苗后，近年成人和老年人病例相对增加；做题仍按 10 岁以下。'], ['!', '人感染后多为隐性感染，显性与隐性之比约 1:300～1:2000。']],
      key: '乙脑 10 岁以下；流脑 5 岁以下（尤其 6 个月～2 岁）；中毒性菌痢 2～7 岁', ref: ['第三章 · 流行性乙型脑炎', 114], dh: 200,
      draw: function (g) {
        var ax = 96, X = function (v) { return ax + v / 12 * (W - ax - 6); }, els = [];
        [['乙脑', 0, 10, C.teal, '<10 岁（2–6 岁最高）'], ['流脑', 0.5, 5, C.purple, '<5 岁（6 月–2 岁最高）'], ['中毒性菌痢', 2, 7, C.red, '2–7 岁']].forEach(function (r, i) {
          var G = S('g', null, g), y = 14 + i * 44; K.text(G, 0, y + 18, r[0], { size: 13.5, bold: true, color: r[3] });
          S('rect', { x: X(r[1]), y: y, width: X(r[2]) - X(r[1]), height: 26, rx: 6, fill: r[3], 'fill-opacity': .8 }, G);
          if (K.tw(r[4]) * 12.5 < X(r[2]) - X(r[1]) - 8) T(G, (X(r[1]) + X(r[2])) / 2, y + 17.5, r[4], { 'font-size': 12.5, 'text-anchor': 'middle', 'font-weight': 700, fill: 'var(--on)' }); else K.text(G, X(r[2]) + 8, y + 17.5, r[4], { size: 12.5, bold: true, color: r[3] }); els.push(G);
        });
        var A = S('g', null, g); S('line', { x1: ax, y1: 150, x2: W, y2: 150, stroke: 'var(--mut)' }, A); [0, 2, 4, 6, 8, 10, 12].forEach(function (v) { K.text(A, X(v), 168, v + ' 岁', { size: 12, anchor: 'middle', cls: 't-mut' }); });
        return seq([A].concat(els)); } },
    { id: 'jepath', name: '不是乙脑的病理改变', short: '乙脑病理', group: '原题精选', kind: 'orig', src: ORI, neg: true,
      q: '下列哪一项不是流行性乙型脑炎的中枢神经系统病理改变', o: ['血管内皮细胞肿胀、坏死性炎症', '神经细胞退行性变、坏死', '胶质细胞增生', '神经纤维脱髓鞘改变', '血管周围有淋巴细胞及单核细胞浸润'], a: 3, tm: [0],
      why: '乙脑是脑实质炎症，病变是神经细胞变性坏死、软化灶、血管病变和炎症反应、胶质细胞增生，没有脱髓鞘。',
      traps: [[0, '血管内皮细胞肿胀、坏死、脱落属于乙脑的血管变化，不要误选。'], [4, '血管周围炎细胞浸润形成“血管套”，是乙脑的典型改变。']],
      key: '乙脑四改变：神经细胞坏死、筛网状软化灶、血管套、胶质结节', ref: ['第三章 · 流行性乙型脑炎', 114], dh: 210,
      draw: function (g) { return seq(list(g, 4, [[1, '神经细胞变性、坏死'], [1, '筛网状软化灶'], [1, '血管变化和炎症反应', '血管套'], [1, '胶质细胞增生', '小胶质细胞结节'], [0, '神经纤维脱髓鞘', '多发性硬化等']])); } },
    { id: 'jethree', name: '乙脑三大凶险症状', short: '乙脑三关', group: '原题精选', kind: 'orig', src: ORI,
      q: '乙型脑炎最主要的 3 种凶险症状为', o: ['高热、休克、循环衰竭', '高热、抽搐、呼吸衰竭', '昏迷、抽搐、休克', '昏迷、呼吸衰竭、休克', '昏迷、呼吸衰竭、高热'], a: 1, tm: [4],
      why: '高热、抽搐、呼吸衰竭是极期的严重表现，三者互相影响，呼吸衰竭是引起死亡的主要原因。',
      traps: [[4, '昏迷也是极期表现，但“三关”固定是高热、抽搐、呼吸衰竭。'], [[0, 2, 3], '乙脑很少出现休克、循环衰竭；带“休克”的选项都可以先排除。']],
      key: '乙脑三关：高热、抽搐、呼吸衰竭', ref: ['第三章 · 流行性乙型脑炎', 115], dh: 210,
      draw: function (g) {
        var a = K.box(g, 151, 6, 120, 42, '高热', { color: C.red }), b = K.box(g, 14, 118, 120, 42, '抽搐', { color: C.red }), c = K.box(g, 288, 118, 120, 42, '呼吸衰竭', { color: C.red, solid: true });
        var L = S('g', null, g); K.arrow(L, 168, 52, 92, 112, { color: C.red, w: 2.4 }); K.arrow(L, 254, 52, 330, 112, { color: C.red, w: 2.4 }); K.arrow(L, 140, 139, 282, 139, { color: C.red, w: 2.4 });
        K.text(L, 211, 130, '互相影响', { size: 12.5, anchor: 'middle', cls: 't-mut' });
        return seq([a, b, c, L, K.text(g, 211, 190, '处理：物理降温、止抽脱水、保持气道通畅和呼吸支持', { size: 13, anchor: 'middle', bold: true, color: C.green })]); } },
    { id: 'negri', name: '内基小体见于哪种病', short: '内基小体', group: '原题精选', kind: 'orig', src: ORI,
      q: '内基小体（Negri body）是下列哪一种传染病的特征性病变', o: ['狂犬病', '伤寒', '霍乱', '乙型脑炎', '疟疾'], a: 0, tm: [3],
      why: '内氏（内基）小体是狂犬病毒集落形成的胞质内嗜酸性包涵体，最常见于海马和小脑浦肯野细胞，有诊断意义。',
      traps: [[3, '乙脑也累及脑神经细胞，但没有这种包涵体。'], [1, '伤寒的特征性病变是伤寒小结（伤寒肉芽肿）。']],
      key: '见到 Negri 小体就选狂犬病', ref: ['第三章 · 狂犬病', 135], dh: 226,
      draw: function (g) { return seq([tab(g, 4, [190, 232], ['特征性病变或体征', '疾病'], [['内氏（内基）小体', '狂犬病'], ['伤寒小结', '伤寒'], ['虫卵肉芽肿、何博礼现象', '血吸虫病'], ['麻疹黏膜斑', '麻疹'], ['焦痂', '恙虫病'], ['膜状物（尿）', '肾综合征出血热']], { hi: 0, rh: 30 })]); } },
    { id: 'pgl', name: 'HIV 相关淋巴结肿大的特点', short: 'PGL 三特点', group: '原题精选', kind: 'orig', src: ORI, neg: true,
      q: '艾滋病患者可出现持续性全身淋巴结肿大，其特点不包括', o: ['除腹股沟以外有两个或两个以上部位的淋巴结肿大', '淋巴结无压痛', '淋巴结直径 <1 cm', '淋巴结无粘连', '持续时间 3 个月以上'], a: 2, tm: [0],
      why: '淋巴结直径应 ≥1 cm，无压痛、无粘连，持续 3 个月以上。',
      traps: [[0, '注意“除腹股沟以外”：健康人腹股沟也常摸到小淋巴结，所以不算。']],
      key: '两个部位（除腹股沟）、≥1 cm、≥3 个月、不痛不粘连', ref: ['第三章 · 艾滋病', 141], dh: 220,
      draw: function (g) {
        var P = K.person(g, 90, 4, .62, {}), m = [P.mark('neck', 'node', { label: '颈部', lx: 66, ly: 58, color: C.green, size: 12.5 }), P.mark('axL', 'node', { label: '腋窝', lx: 88, ly: 100, color: C.green, size: 12.5 }), P.mark('groinR', 'node', { label: '腹股沟不计', lx: -34, ly: 250, color: C.red, size: 12.5 })];
        var c1 = K.card(g, 208, 4, 214, 0, '三个条件', ['除腹股沟外 ≥2 个部位', '直径 ≥1 cm，不痛、不粘连', '持续 3 个月以上'], { color: C.green, size: 13, tsize: 14, lh: 18, gap: 2 }), cs = [c1.g, K.card(g, 208, c1.bottom + 8, 214, 0, '其他 HIV 相关症状', '发热、盗汗、腹泻 ≥1 个月，体重减轻 10% 以上', { color: C.amber, size: 13, tsize: 14, lh: 18 }).g];
        return seq(m.concat(cs)); } },
    { id: 'hev', name: '急性戊型肝炎的血清学依据', short: '急性戊肝', group: '原题精选', kind: 'orig', src: ORI,
      q: '下列哪一项是急性 HEV（戊型肝炎）现症感染的直接血清学依据', o: ['丙氨酸转氨酶（ALT）升高', '血清总胆红素（TBil）进行性升高', '凝血酶原时间（PT）延长', 'HEV RNA（−）', '抗-HEV IgM（+）'], a: 4, tm: [0],
      why: '抗-HEV IgM 在发病初期产生，是近期 HEV 感染的标志，多数在 3 个月内阴转。',
      traps: [[[0, 1, 2], 'ALT、胆红素、PT 只说明肝损伤和严重程度，不能区分是哪一型肝炎。'], [3, 'HEV RNA 阴性不支持现症感染，阳性才是。']],
      key: '问“哪一型”看病毒标志物，问“多严重”看 PTA、胆红素', ref: ['第三章 · 病毒性肝炎', 41], dh: 214,
      draw: function (g) { return seq([tab(g, 4, [74, 348], ['型别', '急性（近期）感染的标志'], [['甲型', '抗-HAV IgM 阳性'], ['乙型', 'HBsAg + 高滴度抗-HBc IgM'], ['丙型', 'HCV RNA 阳性（抗-HCV 出现较晚）'], ['丁型', 'HDAg、HDV RNA（须 HBsAg 阳性）'], ['戊型', '抗-HEV IgM 阳性，或 HEV RNA 阳性']], { hi: 4, rh: 32 })]); } },
    { id: 'hbcag', name: 'HBcAg 由哪个区编码', short: 'HBV 基因', group: '原题精选', kind: 'orig', src: ORI,
      q: 'HBcAg 是由 HBV 基因组的哪个区编码', o: ['S 区', '前 C 区', 'C 区', 'X 区', 'P 区'], a: 2, tm: [1],
      why: 'C 区由前 C 基因和 C 基因组成：从 C 基因开始编码得到 HBcAg，从前 C 基因开始（含前 C 和 C）得到 HBeAg。',
      traps: [[1, '前 C 区参与编码的是 HBeAg；前 C 区突变时 HBeAg 阴性而病毒仍复制。'], [0, 'S 区编码 HBsAg（前 S1、前 S2、S）。']],
      key: 'S → HBsAg；C → HBcAg；前 C + C → HBeAg；P → DNA 聚合酶；X → HBxAg', ref: ['第三章 · 病毒性肝炎', 28], dh: 214,
      draw: function (g) {
        var cx = 104, cy = 108, R = 78, els = [], arcs = [['S 区', 'HBsAg', -150, -62, C.blue], ['P 区', 'DNA 聚合酶', -58, 70, C.mut], ['X 区', 'HBxAg', 74, 112, C.amber], ['C 区', 'HBcAg、HBeAg', 116, 206, C.red]];
        S('circle', { cx: cx, cy: cy, r: R - 18, fill: 'none', stroke: 'var(--line)', 'stroke-width': 2 }, g);
        T(g, cx, cy - 2, 'HBV DNA', { 'font-size': 13, 'text-anchor': 'middle', 'font-weight': 700 }); T(g, cx, cy + 16, '部分双链环状', { 'font-size': 11.5, 'text-anchor': 'middle', class: 't-mut' });
        arcs.forEach(function (a, i) {
          var G = S('g', null, g), a0 = a[2] * Math.PI / 180, a1 = a[3] * Math.PI / 180;
          S('path', { d: 'M' + (cx + R * Math.cos(a0)) + ',' + (cy + R * Math.sin(a0)) + ' A' + R + ',' + R + ' 0 ' + (a[3] - a[2] > 180 ? 1 : 0) + ' 1 ' + (cx + R * Math.cos(a1)) + ',' + (cy + R * Math.sin(a1)), fill: 'none', stroke: a[4], 'stroke-width': 15 }, G);
          var y = 26 + i * 48; S('rect', { x: 216, y: y - 16, width: 206, height: 38, rx: 9, fill: K.mix(a[4], 10), stroke: K.mix(a[4], 55) }, G);
          K.text(G, 228, y + 8, a[0], { size: 14, bold: true, color: a[4] }); K.text(G, 412, y + 8, '→ ' + a[1], { size: 13, anchor: 'end' }); els.push(G);
        });
        return seq(els); } },
    { id: 'natural', name: '哪个是自然疫源性疾病', short: '自然疫源性', group: '原题精选', kind: 'orig', src: ORI,
      q: '以下传染病中，属于自然疫源性疾病的是', o: ['流行性脑脊髓膜炎', '乙型脑炎', '伤寒', '细菌性痢疾', '霍乱'], a: 1, tm: [0],
      why: '乙脑是人兽共患的自然疫源性疾病，猪等动物是传染源。',
      traps: [[[0, 2, 3, 4], '流脑、伤寒、菌痢、霍乱的传染源都是人（患者和带菌者）。']],
      key: '传染源是动物 → 自然疫源性；只有人 → 不是', ref: ['第三章 · 流行性乙型脑炎', 113], dh: 214,
      draw: function (g) { return seq(boxes(g, 6, 0, [['自然疫源性', ['乙脑（猪）', '出血热（鼠）', '钩体病（鼠、猪）', '鼠疫（鼠、旱獭）', '恙虫病（鼠）', '森林脑炎'], C.green], ['传染源只有人', ['流脑', '伤寒', '菌痢', '霍乱', '麻疹、水痘', '丙肝、艾滋病'], C.red]])); } },

    { id: 'carrier', name: '判断：带菌者是不是传染源', short: '带菌者', group: '回忆判断题', kind: 'recall', src: '2025-06 判断题',
      q: '判断：传染病患者和带菌者都可以成为传染源', o: ['正确', '错误'], a: 0, tm: [1],
      why: '传染源是体内有病原体生存、繁殖并能排出病原体的人和动物，包括患者、隐性感染者、病原携带者和受感染的动物。',
      traps: [[1, '带菌者没有症状，活动不受限，流行病学意义反而更大（伤寒慢性带菌者、流脑带菌者）。']],
      key: '传染源四类：患者、隐性感染者、病原携带者、受感染动物', ref: ['第一章 · 总论', 7], dh: 216,
      draw: function (g) { return seq(icons(g, 40, [['🤒', '患者', '发病早期传染性最大', false], ['🙂', '隐性感染者', '流脑、脊灰', false]]).concat(icons(g, 146, [['🚶', '病原携带者', '伤寒、菌痢、流脑', false], ['🐀', '受感染的动物', '鼠疫、钩体、出血热', false]]))); } },
    { id: 'choleraimm', name: '判断：霍乱病后免疫是否持久', short: '霍乱免疫', group: '回忆判断题', kind: 'recall', src: '2025-06 判断题',
      q: '判断：霍乱感染后可获得长期免疫', o: ['正确', '错误'], a: 1, tm: [0],
      why: '霍乱病后可获得一定免疫力，但仅维持数月，之后仍可能再感染；O1 群与 O139 群之间没有交叉免疫。',
      traps: [[0, '持久免疫见于麻疹、水痘、伤寒（较稳固）、出血热（同型）；肠道菌霍乱、菌痢病后免疫都不持久。']],
      key: '霍乱、菌痢病后免疫都不持久', ref: ['第五章 · 霍乱', 204], dh: 214,
      draw: function (g) { return seq(boxes(g, 6, 0, [['持久或较稳固', ['麻疹、水痘、风疹', '甲肝、脊灰', '伤寒（较稳固）', '出血热（同型）', '白喉'], C.green], ['短暂、可反复感染', ['霍乱', '细菌性痢疾', '流感（变异快）', '疟疾、钩体（不同型）', '血吸虫病'], C.red]])); } },
    { id: 'caz', name: '判断：头孢他啶对铜绿假单胞菌', short: '头孢他啶', group: '回忆判断题', kind: 'recall', src: '2024-01 仁济 判断题',
      q: '判断：第三代头孢菌素中，头孢他啶抗铜绿假单胞菌的活性最强', o: ['正确', '错误'], a: 0, tm: [],
      why: '头孢他啶是第三代头孢菌素中抗铜绿假单胞菌活性最强者；头孢哌酮也有活性，但对多数 β-内酰胺酶的稳定性较差。',
      traps: [['!', '第一、二代头孢对铜绿假单胞菌基本耐药；头孢曲松、头孢噻肟对它作用弱。'], ['!', '头孢曲松半衰期长 6～9 小时，可每天给药 1 次。']],
      key: '铜绿：头孢他啶最强，头孢哌酮次之', ref: ['第十章 · 抗菌药物', 350], dh: 214,
      draw: function (g) { return seq([tab(g, 4, [60, 86, 90, 186], ['头孢', 'G⁺ 球菌', 'G⁻ 杆菌', '记住'], [['第一代', '强', '弱', '头孢唑林；铜绿耐药'], ['第二代', '相近或稍差', '增强', '头孢呋辛；铜绿基本耐药'], ['第三代', '较差', '强', '头孢他啶抗铜绿最强'], ['第四代', '较三代强', '强', '头孢吡肟']], { hi: 2, rh: 36 })]); } },
    { id: 'dysph', name: '菌痢的主要病理改变', short: '菌痢病理', group: '回忆考点题', kind: 'recall', src: '2025-06 回忆考点（选项自拟）',
      q: '急性细菌性痢疾肠道病变的基本特点是', o: ['回肠下段集合淋巴结增生、坏死、溃疡', '结肠弥漫性纤维蛋白渗出性炎症，浅表溃疡', '盲肠、升结肠口小底大的烧瓶样溃疡', '小肠黏膜无明显炎症，仅分泌亢进', '回盲部干酪样坏死和环形溃疡'], a: 1, tm: [2],
      why: '菌痢病变主要在乙状结肠和直肠，为弥漫性纤维蛋白渗出性炎症，假膜脱落后形成大小不等的“地图状”浅溃疡。',
      traps: [[2, '烧瓶样溃疡是阿米巴痢疾，溃疡间黏膜正常。'], [0, '回肠下段集合淋巴结是伤寒。'], [3, '霍乱弧菌不侵入黏膜，靠肠毒素致病。'], [4, '肠结核。']],
      key: '菌痢：乙状结肠、直肠，弥漫、表浅、假膜、地图状', ref: ['第五章 · 细菌性痢疾', 186], dh: 200,
      draw: function (g) {
        function ulcer(x, title, sub, d, color) { var G = S('g', null, g); plLayer(G, 'muc', x, 60, 126, 18); plLayer(G, 'sub', x, 78, 126, 22); plLayer(G, 'mus', x, 100, 126, 22); plUlcer(G, d); K.text(G, x + 63, 24, title, { size: 14, bold: true, anchor: 'middle', color: color }); K.text(G, x + 63, 44, sub, { size: 12, anchor: 'middle', cls: 't-mut' }); return G; }
        return seq([
          ulcer(0, '菌痢', '乙状结肠、直肠', 'M8,60 q10,14 24,8 t28,6 t26,-4 t28,-10 Z', C.green), ulcer(148, '阿米巴', '盲肠、升结肠', 'M203,60 L200,74 C172,84 172,112 211,112 C250,112 250,84 222,74 L219,60 Z', C.red), ulcer(296, '伤寒', '回肠下段', 'M326,60 L330,92 L386,92 L392,60 Z', C.amber),
          K.text(g, 63, 144, '浅、弥漫、地图状', { size: 12.5, anchor: 'middle', bold: true }), K.text(g, 211, 144, '口小底大、烧瓶样', { size: 12.5, anchor: 'middle', bold: true }), K.text(g, 359, 144, '与肠长轴平行', { size: 12.5, anchor: 'middle', bold: true })], 360); } },
    { id: 'schdio', name: '日本血吸虫：哪项错误', short: '雌雄异体', group: '回忆考点题', kind: 'recall', src: '2024-01 仁济 回忆考点（选项自拟）', neg: true,
      q: '关于日本血吸虫，下列错误的是', o: ['成虫雌雄同体', '钉螺是唯一中间宿主', '感染阶段是尾蚴', '虫卵是主要致病因素', '首选吡喹酮治疗'], a: 0, tm: [],
      why: '日本血吸虫雌雄异体，寄生在门静脉系统；其他多数吸虫（肝吸虫、肺吸虫）才是雌雄同体。',
      traps: [[3, '可溶性虫卵抗原引起虫卵肉芽肿和纤维化，是主要病理损害。'], [2, '尾蚴接触皮肤或黏膜后很快侵入。']],
      key: '血吸虫：雌雄异体、钉螺、尾蚴经皮、虫卵致病、吡喹酮', ref: ['第九章 · 血吸虫病', 284], dh: 210,
      draw: function (g) {
        var a = icons(g, 36, [['🥚', '虫卵', '随粪入水'], ['🐌', '钉螺', '毛蚴侵入'], ['cerc', '尾蚴', '疫水中'], ['🧑‍🌾', '人', '经皮肤感染']]);
        return seq(a.concat([K.card(g, 0, 112, W, 0, '雌雄异体', ['成虫寄生在门静脉系统，在血管内交配产卵，一条雌虫每天可产卵 2000～3000 个', '雌雄同体的是肝吸虫、肺吸虫、绦虫'], { color: C.red, size: 13, gap: 4 }).g])); } },
    { id: 'leptodrug', name: '钩体病的首选药物', short: '钩体首选药', group: '回忆考点题', kind: 'recall', src: '2024-01 仁济 回忆考点',
      q: '治疗钩端螺旋体病，国内首选的抗菌药物是', o: ['黄连素', '林可霉素', '左氧氟沙星', '青霉素', '庆大霉素'], a: 3, tm: [2],
      why: '钩体对青霉素高度敏感，国内常用 40 万 U，每 6～8 小时肌注 1 次，疗程 7 天。',
      traps: [[2, '喹诺酮类只是“可能有潜在治疗作用”，不是首选。'], ['!', '首剂后半小时至 4 小时警惕赫氏反应；青霉素过敏者可用多西环素等。']],
      key: '钩体、梅毒、流脑都对青霉素敏感；钩体和梅毒要防赫氏反应', ref: ['第七章 · 钩端螺旋体病', 250], dh: 210,
      draw: function (g) {
        var ch = K.chart(g, { x: 40, y: 34, w: 366, h: 100, x0: 0, x1: 12, y0: 36.5, y1: 41, reveal: false, xticks: [[0, '首剂青霉素'], [4, '4 h'], [8, '8 h'], [12, '12 h']], yticks: [[37, '37'], [39, '39'], [41, '41']], bands: [{ from: 0.5, to: 4, label: '赫氏反应 0.5–4 h', color: C.red }], series: [{ pts: [[0, 39], [0.6, 39.1], [1.4, 40.6], [2, 40.4], [2.8, 39], [4, 38.4], [8, 37.8], [12, 37.3]], color: C.red, width: 2.8 }] });
        return seq([ch.g, K.text(g, 0, 186, '处理：镇静剂 + 氢化可的松，不是停用青霉素', { size: 13.5, bold: true, color: C.green })]); } },
    { id: 'mrsa', name: 'MRSA 败血症选药', short: 'MRSA', group: '回忆考点题', kind: 'recall', src: '2026-01 抗菌药物考点（选项自拟）',
      q: '耐甲氧西林金黄色葡萄球菌（MRSA）败血症，应首选', o: ['苯唑西林', '头孢唑林', '万古霉素', '头孢曲松', '阿莫西林/克拉维酸'], a: 2, tm: [0],
      why: 'MRSA 对所有常用 β-内酰胺类耐药，选糖肽类（万古霉素、去甲万古霉素、替考拉宁）或利奈唑胺等。',
      traps: [[0, '苯唑西林、头孢唑林用于甲氧西林敏感的金葡菌。'], [[3, 4], '对 MRSA 都无效。']],
      key: 'MRSA → 万古霉素；ESBLs → 碳青霉烯类', ref: ['第十章 · 败血症', 330], dh: 214, draw: drug.bind(null, 0) },
    { id: 'esbl', name: '产 ESBLs 菌选药', short: 'ESBLs', group: '回忆考点题', kind: 'recall', src: '2026-01 抗菌药物考点（选项自拟）',
      q: '产超广谱 β-内酰胺酶（ESBLs）大肠埃希菌所致败血症，宜选用', o: ['头孢曲松', '头孢噻肟', '美罗培南', '氨苄西林', '青霉素'], a: 2, tm: [0],
      why: '产 ESBLs 菌可水解第三代头孢菌素，宜选碳青霉烯类，或 β-内酰胺类/酶抑制剂复方。',
      traps: [[[0, 1], '第三代头孢易被 ESBLs 水解，单用无效；加酶抑制剂才行。']],
      key: '产 ESBLs：碳青霉烯类，或头孢哌酮/舒巴坦、哌拉西林/他唑巴坦', ref: ['第十章 · 败血症', 330], dh: 214, draw: drug.bind(null, 1) },
    { id: 'quin', name: '18 岁以下慎用哪类药', short: '喹诺酮禁忌', group: '回忆考点题', kind: 'recall', src: '2024–2026 考点（选项自拟）',
      q: '儿童伤寒患者一般不宜选用', o: ['头孢曲松', '头孢噻肟', '左氧氟沙星', '阿奇霉素', '氨苄西林（敏感株）'], a: 2, tm: [],
      why: '动物实验发现喹诺酮类影响幼年动物软骨发育，18 岁以下、孕妇、哺乳期妇女不宜使用；儿童和孕妇伤寒首选头孢曲松。',
      traps: [['!', '成人伤寒首选喹诺酮、菌痢首选环丙沙星，题干一出现儿童、孕妇就换头孢曲松。']],
      key: '儿童、孕妇、哺乳期 → 不用喹诺酮，用头孢曲松', ref: ['第五章 · 伤寒', 182], dh: 190,
      draw: function (g) { return seq([tab(g, 4, [96, 150, 176], ['疾病', '成人首选', '儿童、孕妇'], [['伤寒', '喹诺酮 14 天', '头孢曲松'], ['菌痢', '环丙沙星 3–5 天', '头孢曲松、匹美西林'], ['霍乱（辅助）', '环丙沙星、多西环素', '补液为主，酌情选药']], { rh: 38, color: function (r, c) { return c === 2 ? C.green : null; } })]); } },
    { id: 'bc', name: '血培养什么时候采', short: '血培养时机', group: '回忆考点题', kind: 'recall', src: '2026-01 败血症考点（选项自拟）', neg: true,
      q: '为提高败血症血培养阳性率，下列做法不正确的是', o: ['在使用抗菌药物前采血', '寒战、高热时采血', '不同部位、多次采血', '每次采血 5～10 ml', '退热后、使用抗菌药 3 天再采血'], a: 4, tm: [],
      why: '应在用抗菌药前、寒战高热时、不同部位、多次采血，每次 5～10 ml；必要时加骨髓培养。',
      traps: [['!', '骨髓中细菌较多、受抗菌药影响小，阳性率高于血培养。']],
      key: '药前、寒战高热时、多部位、多次、5～10 ml', ref: ['第十章 · 败血症', 328], dh: 210,
      draw: function (g) {
        var ch = K.chart(g, { x: 40, y: 34, w: 366, h: 104, x0: 0, x1: 24, y0: 36.5, y1: 41, reveal: false, xticks: [[0, '0'], [6, '6'], [12, '12'], [18, '18'], [24, '24 h']], yticks: [[37, '37'], [39, '39'], [41, '41']], series: [{ pts: [[0, 38], [3, 37.6], [6, 38.2], [8, 40.4], [9.5, 40.6], [12, 39], [16, 38], [20, 37.6], [24, 38.4]], color: C.red, width: 2.8 }] });
        var m = S('g', null, g); S('rect', { x: ch.X(6.2), y: 34, width: ch.X(10) - ch.X(6.2), height: 104, fill: C.green, 'fill-opacity': .18 }, m); K.text(m, ch.X(8.1), 26, '寒战高热时采血', { size: 13, bold: true, color: C.green, anchor: 'middle' });
        return seq([ch.g, m, K.text(g, 0, 190, '抗菌药前 · 不同部位 · 多次 · 每次 5–10 ml · 需氧 + 厌氧', { size: 13, bold: true, color: C.green })]); } },
    { id: 'culture', name: '伤寒第 4 周最可能阳性的培养', short: '伤寒培养', group: '回忆考点题', kind: 'recall', src: '2025-01 伤寒串题方向（选项自拟）',
      q: '伤寒患者病程第 4 周，下列培养阳性率最高的是', o: ['血培养', '粪便培养', '尿培养', '胆汁培养', '痰培养'], a: 1, tm: [0],
      why: '粪便培养第 2 周起阳性率增加，第 3～4 周最高（约 75%）；血培养第 1～2 周最高，第 3 周末约 50%，以后迅速下降。',
      traps: [[0, '血培养是第 1～2 周的答案；题干给出“第几周”，就是在考时间窗。'], [2, '尿培养第 3～4 周阳性率仅约 25%。']],
      key: '血 1–2 周，肥达第 2 周起，粪便 3–4 周；用过药做骨髓', ref: ['第五章 · 伤寒', 180], dh: 214,
      draw: function (g) {
        var ch = K.chart(g, { x: 40, y: 20, w: 366, h: 128, x0: 0, x1: 5, y0: 0, y1: 100, reveal: false, xticks: [[.5, '第 1 周'], [1.5, '2'], [2.5, '3'], [3.5, '4'], [4.5, '5']], yticks: [[0, '0'], [50, '50'], [100, '100%']], bands: [{ from: 3, to: 4, label: '', color: C.acc }], series: [{ pts: [[0, 60], [.6, 85], [1.4, 85], [2, 70], [3, 50], [4, 18], [5, 5]], color: C.red }, { pts: [[0, 5], [1, 15], [2, 45], [3, 75], [3.6, 75], [4.4, 50], [5, 30]], color: C.amber }, { pts: [[0, 0], [1, 12], [2, 34], [3, 55], [4, 76], [5, 80]], color: C.blue, dash: '6 4' }] });
        return seq([ch.g, K.legend(g, 40, 198, [[C.red, '血培养'], [C.amber, '粪便培养'], [C.blue, '肥达试验', 'dash']])]); } },
    { id: 'hbs', name: '乙肝唯一的保护性抗体', short: '保护性抗体', group: '回忆考点题', kind: 'recall', src: '2025-01 肝炎串题方向（选项自拟）',
      q: '接种乙肝疫苗成功后，血清中出现的标志物是', o: ['仅抗-HBs 阳性', '抗-HBs 和抗-HBc 阳性', '仅抗-HBc 阳性', 'HBsAg 和抗-HBs 阳性', '抗-HBe 阳性'], a: 0, tm: [1],
      why: '疫苗只含 HBsAg 成分，接种后只产生抗-HBs；它是唯一的保护性抗体。',
      traps: [[1, '抗-HBs 和抗-HBc 都阳性说明曾经感染过并已恢复，不是疫苗所致。'], [2, '仅抗-HBc 阳性提示既往感染，或处于窗口期。']],
      key: '只有抗-HBs → 疫苗；抗-HBs + 抗-HBc → 感染后恢复', ref: ['第三章 · 病毒性肝炎', 29], dh: 226,
      draw: function (g) { return seq([tab(g, 4, [58, 46, 48, 48, 48, 174], ['HBsAg', '抗-HBs', 'HBeAg', '抗-HBe', '抗-HBc', '意义'], [['−', '+', '−', '−', '−', '疫苗接种后'], ['−', '+', '−', '±', '+', '既往感染，已恢复'], ['+', '−', '+', '−', '+', '“大三阳”，复制活跃'], ['+', '−', '−', '+', '+', '“小三阳”，查 HBV DNA'], ['−', '−', '−', '−', '+', '既往感染或窗口期']], { hi: 0, rh: 33, size: 12.5, color: function (r, c, t) { return c < 5 && t === '+' ? C.red : null; } })]); } },
    { id: 'pcp', name: '艾滋病最常见的机会性肺炎', short: 'PCP 首选药', group: '回忆考点题', kind: 'recall', src: '2025-01 艾滋病串题方向（选项自拟）',
      q: '艾滋病患者 CD4⁺T 细胞 80/μl，发热、干咳、进行性气促，肺部啰音少，X 线示双肺弥漫性间质浸润，治疗首选', o: ['青霉素', '磺胺甲唑-甲氧苄啶', '异烟肼', '氟康唑', '更昔洛韦'], a: 1, tm: [3],
      why: '典型的肺孢子菌肺炎，首选 SMZ-TMP，首剂加倍，疗程 2～3 周。',
      traps: [[3, '氟康唑用于念珠菌、隐球菌感染，对肺孢子菌无效。'], [4, '更昔洛韦用于巨细胞病毒感染。']],
      key: '症状重、体征少 + CD4 <200 → PCP → SMZ-TMP', ref: ['第三章 · 艾滋病', 146], dh: 214,
      draw: function (g) { return seq([tab(g, 4, [120, 112, 190], ['机会性感染', 'CD4（临床参考）', '治疗首选'], [['肺孢子菌肺炎', '<200', 'SMZ-TMP'], ['隐球菌脑膜炎', '<100', '两性霉素 B + 氟胞嘧啶'], ['弓形虫脑病', '<100', '乙胺嘧啶 + 磺胺嘧啶'], ['CMV 感染', '<50', '更昔洛韦'], ['口腔念珠菌', '<500', '制霉菌素、氟康唑']], { hi: 0, rh: 33 })]); } },
    { id: 'relapse', name: '防止间日疟复发用什么药', short: '疟疾复发', group: '回忆考点题', kind: 'recall', src: '2025-01 疟疾串题方向（选项自拟）',
      q: '间日疟患者用氯喹控制发作后，为防止复发还应加用', o: ['奎宁', '青蒿琥酯', '伯氨喹', '乙胺嘧啶', '甲氟喹'], a: 2, tm: [1],
      why: '间日疟、卵形疟复发来自肝内休眠子，伯氨喹能杀灭肝内期原虫和配子体。',
      traps: [[1, '青蒿琥酯只杀红细胞内的原虫，控制发作和重症，不能防复发。'], ['!', '用伯氨喹前查 G6PD，缺乏者可发生急性血管内溶血。']],
      key: '控制发作：氯喹、青蒿素；防复发、防传播：伯氨喹', ref: ['第八章 · 疟疾', 273], dh: 200,
      draw: function (g) {
        var a = [K.box(g, 0, 20, 128, 58, '肝细胞内\n休眠子', { color: C.purple, sub: true }), K.box(g, 148, 20, 128, 58, '红细胞内\n发作', { color: C.red, sub: true }), K.box(g, 296, 20, 126, 58, '配子体\n传给按蚊', { color: C.amber, sub: true })];
        var L = S('g', null, g); K.arrow(L, 130, 49, 145, 49, { w: 2 }); K.arrow(L, 278, 49, 293, 49, { w: 2 });
        var d = [K.pill(g, 64, 114, '伯氨喹', { color: C.purple, anchor: 'middle', size: 13.5 }), K.pill(g, 212, 114, '氯喹、青蒿素类', { color: C.red, anchor: 'middle', size: 13.5 }), K.pill(g, 359, 114, '伯氨喹', { color: C.purple, anchor: 'middle', size: 13.5 })];
        return seq(a.concat([L], d, [K.text(g, 211, 158, '恶性疟、三日疟没有休眠子：只会再燃，不会复发', { size: 13, bold: true, anchor: 'middle' })])); } }
  ];
  function drug(hi, g) {
    return seq([tab(g, 4, [150, 272], ['病原', '首选'], [['MRSA', '万古霉素、替考拉宁、利奈唑胺'], ['产 ESBLs 肠杆菌科', '碳青霉烯类；或加酶抑制剂复方'], ['铜绿假单胞菌', '头孢他啶、哌拉西林/他唑巴坦等'], ['厌氧菌', '甲硝唑、奥硝唑'], ['真菌', '氟康唑、两性霉素 B、卡泊芬净']], { hi: hi, rh: 34 })]);
  }
  function tableHTML() {
    var L = window.Trap.LET;
    return '<h2>题眼一览</h2><div class="tw"><table><tr><th>#</th><th>考点</th><th>答案</th><th>题眼</th></tr>' +
      ITEMS.map(function (it, i) { return '<tr><td>' + (i + 1) + '</td><td>' + Sh.esc(it.name) + '</td><td>' + L[it.a] + '. ' + Sh.esc(it.o[it.a]) + '</td><td>' + Sh.esc(it.key) + '</td></tr>'; }).join('') + '</table></div>';
  }
  window.Trap.mount({
    key: 'recall', title: '传染病学原题陷阱速刷',
    sub: '精品课程题库原题 10 道 + 2024–2026 回忆的判断题和考点题 14 道：先作答，再看每个干扰项错在哪；做错的题会标红',
    items: ITEMS, table: tableHTML, tableName: '题眼一览'
  });
})();
