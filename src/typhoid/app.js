/* 伤寒图解：按人卫《传染病学》第 10 版第五章第五节（p177–185）整理 */
(function () {
  'use strict';
  var Sh = window.Shell, S = Sh.S, T = Sh.T, K = window.Kit, C = K.C;
  var BUG = 'var(--cn)';

  /* ---------- 1 发病机制：两次菌血症 ---------- */
  function dPath(g, q) {
    K.title(g, '发病机制：两次菌血症', '第 10 版 p178–179');
    var B = [
      [24, 64, 150, '经口摄入\n水、食物被污染'], [214, 64, 160, '胃\n胃酸 pH<2 可杀灭'], [414, 64, 210, '回肠下段集合淋巴结\n巨噬细胞内繁殖'], [664, 64, 200, '肠系膜淋巴结\n→ 胸导管入血'],
      [664, 186, 200, '第一次菌血症\n潜伏期，无症状'], [384, 186, 240, '肝、脾、骨髓\n单核巨噬细胞内再繁殖'], [40, 186, 304, '第二次菌血症 → 全身播散\n发热、玫瑰疹、肝脾大（第 1–3 周）'],
      [40, 308, 250, '胆道大量繁殖\n随胆汁再入肠道'], [330, 308, 290, '再侵入已致敏的淋巴组织\n坏死 → 溃疡（第 3–4 周）'], [660, 308, 270, '累及血管 → 肠出血\n穿透肌层浆膜 → 肠穿孔']
    ];
    var COLS = [C.mut, C.mut, C.purple, C.purple, C.red, C.purple, C.red, C.amber, C.amber, C.red];
    var boxes = B.map(function (b, i) { return K.box(g, b[0], b[1], b[2], 62, b[3], { color: COLS[i], size: 14.5, sub: true }); });
    var arrows = [];
    for (var i = 0; i < boxes.length - 1; i++) arrows.push(K.link(g, boxes[i], boxes[i + 1], { color: 'var(--mut)', w: 2 }));
    var pts = boxes.map(function (b) { return [b.cx, b.cy]; });
    var d = 'M' + pts.map(function (p) { return p[0] + ',' + p[1]; }).join(' L');
    var fl = K.flow(g, d, 9, { color: BUG, r: 4.6, period: 12000, under: true, limit: function (t) { return (t - 900) / 8100; } });
    boxes.forEach(function (b, i) { q.show(b, 300 + i * 900); });
    arrows.forEach(function (a, i) { q.show(a, 750 + i * 900); });
    var c1 = K.card(g, 40, 410, 430, 0, '内毒素 → 典型中毒表现', '伤寒沙门菌释放脂多糖内毒素，激活单核巨噬细胞释放 IL-1、TNF → 持续发热、表情淡漠、相对缓脉、休克、白细胞减少', { color: C.red, size: 13.5 });
    var c2 = K.card(g, 490, 410, 440, 0, '伤寒细胞与伤寒小结', '巨噬细胞吞噬伤寒沙门菌、红细胞、淋巴细胞和细胞碎片 = 伤寒细胞；聚集成团 = 伤寒小结（伤寒肉芽肿），有病理诊断意义', { color: C.purple, size: 13.5 });
    q.show(c1.g, 9600); q.show(c2.g, 10400);
    q.tick = function (t) { fl.on = t > 900; fl.tick(t); };
  }

  /* ---------- 2 回肠集合淋巴结四期病变 ---------- */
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
  function wall(g, x, y, w) {
    var G = S('g', null, g);
    plLayer(G, 'muc', x, y, w, 26);          // 黏膜
    plLayer(G, 'sub', x, y + 26, w, 34);       // 黏膜下层
    plLayer(G, 'mus', x, y + 60, w, 30);       // 肌层
    plLayer(G, 'ser', x, y + 90, w, 6);        // 浆膜
    S('circle', { cx: x + w / 2 + 26, cy: y + 44, r: 5, fill: '#c0392b', stroke: '#7d1f16' }, G);     // 小血管
    return G;
  }
  function dPatho(g, q) {
    K.title(g, '回肠集合淋巴结：四周四期病变', '临床分期与病理一一对应');
    var X0 = 26, PW = 220, GAP = 10, Y = 130;
    var ST = [
      ['第 1 周', '增生（髓样肿胀）', '淋巴结肿胀隆起', C.purple, '初期'],
      ['第 2 周', '坏死', '中央坏死', C.amber, '极期'],
      ['第 3 周', '溃疡', '坏死组织脱落', C.red, '极期 → 缓解期'],
      ['第 4 周', '愈合', '肉芽填平，不留狭窄', C.green, '缓解期 → 恢复期']
    ];
    var panels = ST.map(function (s, i) {
      var x = X0 + i * (PW + GAP), G = S('g', null, g);
      S('rect', { x: x, y: 60, width: PW, height: 380, rx: 12, class: 'pc' }, G);
      K.text(G, x + 14, 86, s[0], { size: 15, bold: true, color: s[3] });
      K.text(G, x + PW - 12, 86, s[4], { size: 12, anchor: 'end', cls: 't-mut' });
      K.text(G, x + 14, 112, s[1], { size: 17, bold: true });
      wall(G, x + 10, Y + 40, PW - 20);
      var cx = x + PW / 2, top = Y + 40;
      if (i === 0) S('path', { d: 'M' + (cx - 46) + ',' + top + ' C' + (cx - 40) + ',' + (top - 34) + ' ' + (cx + 40) + ',' + (top - 34) + ' ' + (cx + 46) + ',' + top + ' L' + (cx + 40) + ',' + (top + 40) + ' L' + (cx - 40) + ',' + (top + 40) + ' Z', fill: 'var(--lym)', stroke: '#a3557a', 'stroke-width': 1.4 }, G);
      if (i === 1) {
        S('path', { d: 'M' + (cx - 46) + ',' + top + ' C' + (cx - 40) + ',' + (top - 30) + ' ' + (cx + 40) + ',' + (top - 30) + ' ' + (cx + 46) + ',' + top + ' L' + (cx + 40) + ',' + (top + 40) + ' L' + (cx - 40) + ',' + (top + 40) + ' Z', fill: 'var(--lym)', stroke: '#a3557a', 'stroke-width': 1.4 }, G);
        S('path', { d: Sh.smooth([[cx - 30, top - 10], [cx - 10, top - 22], [cx + 18, top - 20], [cx + 30, top - 6], [cx + 10, top + 6], [cx - 20, top + 4]], true), fill: '#8a6a2f', stroke: '#5a4318' }, G);
      }
      if (i === 2) {
        S('path', { d: 'M' + (cx - 44) + ',' + top + ' C' + (cx - 34) + ',' + (top + 30) + ' ' + (cx - 20) + ',' + (top + 62) + ' ' + cx + ',' + (top + 64) + ' C' + (cx + 20) + ',' + (top + 62) + ' ' + (cx + 34) + ',' + (top + 30) + ' ' + (cx + 44) + ',' + top + ' Z', fill: 'var(--pan)', stroke: '#a3557a', 'stroke-width': 1.6 }, G);
        var bl = S('g', null, G);
        [[cx + 22, top + 52], [cx + 30, top + 66], [cx + 14, top + 76]].forEach(function (p) { S('circle', { cx: p[0], cy: p[1], r: 3.2, fill: '#c0392b' }, bl); });
        q.show(bl, 5200);
      }
      if (i === 3) S('path', { d: 'M' + (cx - 40) + ',' + top + ' C' + (cx - 30) + ',' + (top + 10) + ' ' + (cx + 30) + ',' + (top + 10) + ' ' + (cx + 40) + ',' + top + ' Z', fill: 'var(--muc)', stroke: 'var(--muc-edge)', 'stroke-width': 1.2 }, G);
      K.text(G, cx, Y + 160, s[2], { size: 14, anchor: 'middle', cls: 't-mut' });
      return G;
    });
    // 第 3 周：出血、穿孔风险
    var risk = S('g', null, g);
    var rx = X0 + 2 * (PW + GAP);
    K.text(risk, rx + PW / 2, Y + 186, '累及血管 → 肠出血', { size: 13.5, bold: true, color: C.red, anchor: 'middle' });
    K.text(risk, rx + PW / 2, Y + 208, '穿透肌层、浆膜 → 肠穿孔', { size: 13.5, bold: true, color: C.red, anchor: 'middle' });
    // 溃疡俯视：长轴与肠管长轴平行
    var top = S('g', null, g), ty = 356;
    S('rect', { x: rx + 16, y: ty, width: PW - 32, height: 42, rx: 21, fill: 'var(--muc)', stroke: 'var(--muc-edge)' }, top);
    S('ellipse', { cx: rx + PW / 2, cy: ty + 21, rx: 44, ry: 11, fill: 'var(--pan)', stroke: '#a3557a', 'stroke-width': 1.5 }, top);
    K.arrow(top, rx + 22, ty + 52, rx + PW - 22, ty + 52, { color: C.mut, w: 1.6 });
    K.text(top, rx + PW / 2, ty + 72, '俯视：溃疡长轴与肠管长轴平行', { size: 12, anchor: 'middle', cls: 't-mut' });
    panels.forEach(function (p, i) { q.show(p, 300 + i * 1500); });
    q.show(risk, 5600); q.show(top, 6800);
    var foot = K.card(g, 26, 452, 910, 0, null, '病变部位：回肠下段的集合淋巴结和孤立淋巴滤泡。坏死和溃疡期（相当于第 2–4 周）累及血管引起肠出血，侵犯肌层和浆膜引起肠穿孔；穿孔多在回肠末段。溃疡长轴与肠管平行，愈合后一般不引起肠狭窄（病理学）', { color: C.purple, size: 13.5 });
    q.show(foot.g, 7800);
  }

  /* ---------- 3 四周热程与典型表现 ---------- */
  var TEMP = [[0, 36.9], [0.5, 37.6], [1, 37.3], [1.5, 38.1], [2, 37.8], [2.5, 38.6], [3, 38.3], [3.5, 39.1], [4, 38.8], [4.5, 39.5], [5, 39.3], [5.5, 39.9], [6, 39.7], [7, 40.0], [8, 40.2], [9, 39.8], [10, 40.2], [11, 39.9], [12, 40.2], [13, 39.8], [14, 40.1], [15, 39.9], [16, 40.1], [17, 39.7], [18, 40.0], [19, 39.7], [20, 39.9], [21, 39.5], [21.5, 38.3], [22, 39.3], [22.5, 38.0], [23, 39.0], [23.5, 37.7], [24, 38.7], [24.5, 37.5], [25, 38.3], [25.5, 37.3], [26, 38.0], [26.5, 37.1], [27, 37.6], [27.5, 36.9], [28, 37.2], [29, 36.8], [31, 36.9], [33, 36.7], [35, 36.8]];
  var PHASE = [
    ['初期（第 1 周）', C.purple, ['起病缓慢，发热最早出现', '阶梯形上升，3–7 天达 39–40℃', '畏寒，寒战少见；乏力、头痛、干咳、食欲缺乏', '右下腹轻压痛，部分已可触及肝脾']],
    ['极期（第 2–3 周）', C.red, ['高热，多呈稽留热', '表情淡漠、反应迟钝、重听；重者谵妄', '相对缓脉（成人常见）', '玫瑰疹（第 7–14 天）', '便秘多见，右下腹深压痛；肝脾大']],
    ['缓解期（第 4 周）', C.amber, ['体温逐步下降（弛张）', '神经、消化系统症状减轻', '小肠仍处溃疡期：警惕肠出血、肠穿孔']],
    ['恢复期（第 5 周）', C.green, ['体温正常，症状消失', '肝脾恢复正常', '粪便培养查有无带菌']]
  ];
  function dCourse(g, q) {
    K.title(g, '典型伤寒：四周热程', '第 10 版 p179');
    var ch = K.chart(g, {
      x: 66, y: 78, w: 590, h: 210, x0: 0, x1: 35, y0: 36, y1: 41,
      xticks: [[0, '0'], [7, '7 天'], [14, '14'], [21, '21'], [28, '28'], [35, '35']], yticks: [[37, '37'], [38, '38'], [39, '39'], [40, '40'], [41, '41']], ylabel: '体温 ℃', grid: true,
      bands: [{ from: 0, to: 7, label: '初期', color: C.purple }, { from: 7, to: 21, label: '极期', color: C.red }, { from: 21, to: 28, label: '缓解期', color: C.amber }, { from: 28, to: 35, label: '恢复期', color: C.green }],
      series: [{ pts: TEMP, color: C.red, width: 3, k: 0.6 }]
    });
    var tl = S('g', null, g);
    K.text(tl, ch.X(3.2), ch.Y(39.9), '阶梯形上升', { size: 12.5, bold: true, color: C.purple, anchor: 'middle', cls: 'halo' });
    K.text(tl, ch.X(14), ch.Y(40.55), '稽留热（日差 <1℃）', { size: 12.5, bold: true, color: C.red, anchor: 'middle', cls: 'halo' });
    K.text(tl, ch.X(24.5), ch.Y(39.6), '弛张下降', { size: 12.5, bold: true, color: C.amber, anchor: 'middle', cls: 'halo' });
    // 脉搏小图：相对缓脉
    var pc = K.chart(g, {
      x: 66, y: 330, w: 590, h: 86, x0: 0, x1: 35, y0: 60, y1: 130, yticks: [[70, '70'], [100, '100'], [130, '130']], ylabel: '脉搏 次/分',
      series: [{ pts: [[0, 82], [4, 94], [7, 112], [14, 116], [21, 110], [25, 96], [28, 84], [35, 78]], color: 'var(--mut)', width: 2, dash: '5 4', label: '按体温预期', lpos: [9.5, 124] },
               { pts: [[0, 80], [4, 86], [7, 88], [14, 90], [21, 88], [25, 84], [28, 78], [35, 76]], color: C.blue, width: 3, label: '实际脉搏', lpos: [9.5, 98] }]
    });
    var rb = S('g', null, g);
    S('line', { x1: pc.X(16), y1: pc.Y(115), x2: pc.X(16), y2: pc.Y(91), stroke: C.purple, 'stroke-width': 2 }, rb);
    K.text(rb, pc.X(16.6), pc.Y(101), '相对缓脉', { size: 13, bold: true, color: C.purple, cls: 'halo' });
    // 事件条
    var ev = S('g', null, g), EV = [['玫瑰疹', 7, 14, C.pink], ['肠出血、肠穿孔多见', 14, 21, C.red], ['溃疡期仍可发生', 21, 28, C.amber]];
    EV.forEach(function (e, i) {
      var x1 = ch.X(e[1]), x2 = ch.X(e[2]);
      S('rect', { x: x1, y: 446 + i * 0, width: x2 - x1, height: 18, rx: 9, fill: e[3], 'fill-opacity': 0.25, stroke: e[3] }, ev);
      K.text(ev, (x1 + x2) / 2, 476 + (i === 2 ? 0 : 0), e[0], { size: 12.5, anchor: 'middle', bold: true, color: e[3] });
    });
    var card = S('g', null, g);
    q.show(tl, 1200); q.show(pc.g, 1800); q.show(rb, 9000); q.show(ev, 4500);
    var cur = -1;
    q.tick = function (t) {
      var v = ch.to(t / 11000 * 35); pc.to(v);
      var k = v < 7 ? 0 : v < 21 ? 1 : v < 28 ? 2 : 3;
      if (t > 11500) k = 1;
      if (k !== cur) {
        cur = k; card.innerHTML = '';
        var P = PHASE[k];
        K.card(card, 686, 78, 252, 0, P[0], P[2], { color: P[1], size: 14, gap: 7 });
      }
      if (t > 11500) { ch.full(); pc.full(); }
    };
  }

  /* ---------- 4 极期体征 ---------- */
  function dSigns(g, q) {
    K.title(g, '极期体征：一眼认出伤寒', '第 2–3 周');
    var P = K.person(g, 330, 62, 1.22, {});
    var M = [
      P.mark('face', 'ring', { r: 30, color: C.purple, label: '表情淡漠、重听', lx: -90, ly: 20 }),
      P.mark('chest', 'rose', { n: 5, r: 20, seed: 7, label: '玫瑰疹 <10 个', lx: 92, ly: 98, color: C.pink }),
      P.mark('abd', 'rose', { n: 3, r: 14, seed: 9 }),
      P.mark('ruq', 'organ', { rx: 15, ry: 9, color: '#9b3b2f', lc: C.red, label: '肝大（轻度）', lx: -100, ly: 136 }),
      P.mark('luq', 'organ', { rx: 12, ry: 8, color: 'var(--cn)', lc: C.purple, label: '脾大（轻度）', lx: 92, ly: 150 }),
      P.mark('rlq', 'pain', { label: '右下腹深压痛', lx: -100, ly: 196 })
    ];
    M.forEach(function (m, i) { q.show(m, 600 + i * 1200); });
    // 体温与心率监护
    var mon = S('g', null, g), mx = 616, my = 64;
    S('rect', { x: mx, y: my, width: 320, height: 190, rx: 14, fill: '#0d1a1e', stroke: 'var(--line)' }, mon);
    T(mon, mx + 18, my + 30, '体温', { 'font-size': 14, fill: '#9fc3cf' });
    T(mon, mx + 18, my + 78, '40.0℃', { 'font-size': 40, fill: '#ff6b5c', 'font-weight': 700 });
    T(mon, mx + 180, my + 30, '心率', { 'font-size': 14, fill: '#9fc3cf' });
    var hr = T(mon, mx + 180, my + 78, '88', { 'font-size': 40, fill: '#3cd17a', 'font-weight': 700 });
    T(mon, mx + 252, my + 78, '次/分', { 'font-size': 13, fill: '#9fc3cf' });
    var ecg = S('path', { fill: 'none', stroke: '#3cd17a', 'stroke-width': 2 }, mon);
    T(mon, mx + 18, my + 176, '高热而心率不相应增快 = 相对缓脉', { 'font-size': 14, fill: '#f2d64b', 'font-weight': 700 });
    q.show(mon, 300);
    var notes = K.card(g, 616, 270, 320, 0, '要点', ['玫瑰疹：约半数患者第 7–14 天出现，淡红色小斑丘疹，直径 2–4 mm，压之褪色，2–4 天消退，可分批出现', '相对缓脉：成人常见；并发心肌炎时不明显，儿童多无', '神经系统中毒症状重者谵妄、颈项强直（虚性脑膜炎），儿童可抽搐'], { color: C.purple, size: 13.5, gap: 6 });
    q.show(notes.g, 7600);
    q.tick = function (t) {
      var x0 = mx + 18, w = 284, d = '', per = 680, base = my + 128;
      for (var i = 0; i <= 60; i++) {
        var x = x0 + i / 60 * w, ph = ((t / 2.2 + i / 60 * w * 3) % per) / per, y = base;
        if (ph > .42 && ph < .46) y = base - 30; else if (ph >= .46 && ph < .5) y = base + 14; else if (ph > .6 && ph < .7) y = base - 7 * Math.sin((ph - .6) / .1 * Math.PI);
        d += (i ? ' L' : 'M') + x.toFixed(1) + ',' + y.toFixed(1);
      }
      ecg.setAttribute('d', d);
      hr.textContent = String(86 + Math.round(2 * Math.sin(t / 900)));
    };
  }

  /* ---------- 5 化验的时间窗 ---------- */
  function dLab(g, q) {
    K.title(g, '查什么、什么时候查：阳性率随病程变化', '第 10 版 p180');
    var ch = K.chart(g, {
      x: 70, y: 92, w: 560, h: 300, x0: 0.6, x1: 5.4, y0: 0, y1: 100, grid: true,
      xticks: [[1, '第 1 周'], [2, '第 2 周'], [3, '第 3 周'], [4, '第 4 周'], [5, '第 5 周']], yticks: [[0, '0'], [25, '25%'], [50, '50%'], [75, '75%'], [100, '100%']], ylabel: '阳性率',
      series: [
        { pts: [[0.6, 86], [1, 86], [2, 85], [3, 50], [4, 22], [5, 8], [5.4, 5]], color: C.red, width: 3.2, k: 0.7 },
        { pts: [[0.6, 90], [1, 90], [2, 92], [3, 82], [4, 66], [5, 50], [5.4, 44]], color: C.purple, width: 3.2, dash: '7 4', k: 0.7 },
        { pts: [[0.6, 4], [1, 6], [2, 35], [3, 72], [4, 75], [5, 45], [5.4, 35]], color: C.amber, width: 3.2, k: 0.7 },
        { pts: [[0.6, 2], [1, 3], [2, 10], [3, 24], [4, 25], [5, 12], [5.4, 8]], color: C.teal, width: 2.6, k: 0.7 },
        { pts: [[0.6, 2], [1, 4], [2, 30], [3, 50], [4, 80], [5, 82], [5.4, 82]], color: C.blue, width: 3.2, k: 0.7 }
      ]
    });
    K.legend(g, 150, 66, [[C.red, '血培养'], [C.purple, '骨髓培养', 'dash'], [C.amber, '粪便培养'], [C.teal, '尿培养'], [C.blue, '肥达试验']], { size: 12.5 });
    var marks = [
      [0.75, 97, '骨髓培养 80%–95%，受抗菌药物影响小', C.purple, 'start'], [0.75, 76, '血培养第 1–2 周 80%–90%，第 3 周末约 50%', C.red, 'start'],
      [3.6, 95, '粪便培养第 3–4 周最高约 75%', C.amber, 'start'], [5.35, 86.5, '肥达第 2 周起阳性，第 4–5 周约 80%', C.blue, 'end']
    ].map(function (m) { return K.text(g, ch.X(m[0]), ch.Y(m[1]), m[2], { size: 12.5, bold: true, color: m[3], cls: 'halo', anchor: m[4] }); });
    marks.forEach(function (m, i) { q.show(m, 2600 + i * 1200); });
    var c1 = K.card(g, 660, 72, 276, 0, '血象', ['白细胞 (3–5)×10⁹/L，中性粒细胞减少', '嗜酸性粒细胞减少或消失：恢复后回升，复发时再降'], { color: C.red, size: 13, gap: 4 });
    var c2 = K.card(g, 660, 222, 276, 0, '肥达试验怎么判读', ['O ≥1:80 且 H ≥1:160，或 O 效价 4 倍升高才有辅助诊断意义', '阴性不能排除伤寒；结核、结缔组织病也可阳性', 'Vi 抗体 >1:40 用于慢性带菌者调查'], { color: C.blue, size: 13, gap: 4 });
    var c3 = K.card(g, 660, 412, 276, 0, '确诊依据', '血或骨髓培养阳性；用过抗菌药物、血培养阴性时首选骨髓培养', { color: C.green, size: 13 });
    q.show(c1.g, 7000); q.show(c2.g, 7800); q.show(c3.g, 8600);
    var cap = S('g', null, g);
    K.text(cap, 70, 432, '第 1–2 周：血、骨髓培养　　第 3–4 周：粪便培养 + 肥达试验', { size: 14, bold: true });
    K.text(cap, 70, 455, '尿培养仅约 25%　　慢性带菌者：粪便培养、Vi 抗体', { size: 13.5, bold: true });
    K.text(cap, 70, 480, '曲线为按教材数字绘制的示意', { size: 12, cls: 't-mut' });
    q.show(cap, 1500);
    q.tick = function (t) { ch.to(0.6 + Math.min(1, t / 2500) * 4.8, false); };
  }

  /* ---------- 6 并发症 ---------- */
  function dComp(g, q) {
    K.title(g, '并发症：出血常见、穿孔最重', '第 10 版 p181');
    var ch = K.chart(g, { x: 190, y: 92, w: 520, h: 196, x0: 0, x1: 5, y0: 0, y1: 5, reveal: false, noY: true, xticks: [[0, '0'], [1, '第 1 周末'], [2, '2'], [3, '3'], [4, '4'], [5, '5 周']] });
    var R = [
      ['中毒性肝炎', 0, 3, '10%–50%：ALT 轻中度↑', C.amber],
      ['肠出血', 1, 3, '2%–15%，常见的严重并发症', C.red],
      ['肠穿孔', 1, 3, '1%–4%，最严重，回肠末段', C.deep],
      ['中毒性心肌炎', 1, 3, '脉搏增快、血压下降、心律失常', C.purple],
      ['其他', 0, 4, '肺炎、HUS、胆囊炎、骨髓炎', C.mut]
    ];
    var rows = R.map(function (r, i) {
      var G = S('g', null, g), y = 104 + i * 38;
      K.text(G, 180, y + 15, r[0], { size: 14.5, bold: true, anchor: 'end', color: r[4] });
      S('rect', { x: ch.X(r[1]), y: y, width: ch.X(r[2]) - ch.X(r[1]), height: 22, rx: 11, fill: r[4], 'fill-opacity': 0.22, stroke: r[4] }, G);
      K.text(G, ch.X(r[2]) + 10, y + 16, r[3], { size: 12.5, cls: 't-mut' });
      return G;
    });
    rows.forEach(function (r, i) { q.show(r, 400 + i * 900); });
    // 肠穿孔三期
    var Y = 330, box = [];
    [['休克期', '右下腹突然剧痛、恶心呕吐，四肢冰冷、脉细速，体温和血压下降', C.red], ['平静期', '1–2 小时后腹痛和休克暂时缓解（易误判为好转）', C.amber], ['腹膜炎期', '体温迅速上升，全腹压痛反跳痛、肠鸣音消失，白细胞升高，膈下游离气体', C.deep]].forEach(function (s, i) {
      var c = K.card(g, 24 + i * 312, Y + 34, 292, 120, s[0], s[1], { color: s[2], size: 14 }); box.push(c.g);
    });
    var hd = K.text(g, 24, Y + 18, '肠穿孔的三期（第 2–3 周；可发生在治疗后病情明显好转的数天内）', { size: 15, bold: true, color: C.deep });
    var a1 = K.arrow(g, 318, Y + 100, 334, Y + 100, { color: C.mut }), a2 = K.arrow(g, 630, Y + 100, 646, Y + 100, { color: C.mut });
    q.show(hd, 5200); q.show(box[0], 5800); q.show(a1, 6600); q.show(box[1], 6900); q.show(a2, 7700); q.show(box[2], 8000);
    var trig = K.text(g, 24, 530, '肠出血诱因：饮食不当、活动过多、腹泻、排便用力 → 大出血时体温骤降、面色苍白、脉细速、血压下降', { size: 12.5, cls: 't-mut' });
    q.show(trig, 9200);
  }

  /* ---------- 7 再燃、复发与带菌 ---------- */
  function dRelapse(g, q) {
    K.title(g, '再燃与复发：差在“体温有没有降到正常”', '第 10 版 p180');
    var A = K.chart(g, {
      x: 60, y: 96, w: 390, h: 200, x0: 0, x1: 42, y0: 36.5, y1: 41, xticks: [[0, '0'], [14, '14'], [21, '21'], [28, '28'], [42, '42 天']], yticks: [[37, '37'], [39, '39'], [41, '41']], grid: true,
      bands: [{ from: 21, to: 32, label: '缓解期内再升高', color: C.red }],
      series: [{ pts: [[0, 37], [7, 40], [14, 40], [21, 39.6], [24, 38.4], [26, 38.1], [28, 39.6], [31, 39.4], [33, 38], [35, 37.2], [38, 36.9], [42, 36.9]], color: C.red, width: 3 }]
    });
    var B = K.chart(g, {
      x: 520, y: 96, w: 400, h: 200, x0: 0, x1: 56, y0: 36.5, y1: 41, xticks: [[0, '0'], [14, '14'], [28, '28'], [42, '42'], [56, '56 天']], yticks: [[37, '37'], [39, '39'], [41, '41']], grid: true,
      bands: [{ from: 28, to: 42, label: '热退 1–3 周', color: C.green }, { from: 42, to: 52, label: '症状再现', color: C.red }],
      series: [{ pts: [[0, 37], [7, 40], [14, 40], [21, 39.4], [26, 37.6], [28, 36.9], [35, 36.8], [41, 36.9], [44, 39.2], [48, 39.3], [51, 37.6], [56, 36.9]], color: C.red, width: 3 }]
    });
    var tA = K.text(g, 60, 76, '再燃', { size: 18, bold: true, color: C.red }), tB = K.text(g, 520, 76, '复发', { size: 18, bold: true, color: C.red });
    var dA = K.para(g, 60, 336, '缓解期体温还没降到正常又重新升高，持续 5–7 天热退；血培养可再阳性，与菌血症尚未完全控制有关。足量有效抗菌药可减少再燃。', { width: 390, size: 13.5 });
    var dB = K.para(g, 520, 336, '热退后 1–3 周症状再度出现；血培养可再阳性，与病灶内细菌未被清除、重新入血有关。氯霉素治疗者 10%–20% 复发，少数复发 2 次以上。', { width: 400, size: 13.5 });
    var cr = K.card(g, 60, 432, 860, 0, '慢性带菌者：恢复期排菌超过 3 个月', '胆石症、慢性胆囊炎的女性或老年人易成为慢性带菌者，少数终身排菌，是伤寒不断传播甚至流行的主要传染源；按药敏选左氧氟沙星或环丙沙星，疗程 4–6 周', { color: C.purple, size: 13.5 });
    q.show(tA, 200); q.show(dA.g, 3000); q.show(tB, 3800); q.show(B.g, 3800); q.show(dB.g, 7400); q.show(cr.g, 8200);
    q.tick = function (t) { A.to(Math.min(42, t / 3000 * 42), false); B.to(Math.max(0, Math.min(56, (t - 4000) / 3500 * 56)), false); };
  }

  /* ---------- 8 治疗与预防 ---------- */
  function dTx(g, q) {
    K.title(g, '治疗与预防', '第 10 版 p182–184');
    var cards = [
      K.card(g, 24, 54, 448, 196, '病原治疗', ['首选第三代喹诺酮类：左氧氟沙星 0.5 g 每天 1 次，或环丙沙星 0.5 g 每天 2 次，疗程 14 天', '18 岁以下、孕妇、哺乳期：首选头孢曲松（第三代头孢菌素）', '慢性带菌者：左氧氟沙星或环丙沙星 4–6 周'], { color: C.red, size: 14.5, gap: 5 }),
      K.card(g, 488, 54, 448, 196, '一般治疗', ['按肠道传染病消毒隔离', '发热期卧床；热退后 1 周才逐渐恢复活动', '流质或无渣半流质，少量多餐；热退后 2 周才恢复正常饮食——过早吃多渣、坚硬、产气食物会诱发出血穿孔'], { color: C.blue, size: 14.5, gap: 5 }),
      K.card(g, 24, 262, 448, 196, '对症治疗：几个“禁用”', ['高热物理降温，阿司匹林可致低血压，慎用', '便秘：生理盐水低压灌肠；禁高压灌肠和泻剂', '腹胀：禁用新斯的明；腹泻不用阿片制剂', '激素只用于谵妄、昏迷、休克等严重毒血症，须配足量抗菌药，可掩盖肠穿孔'], { color: C.amber, size: 14.5, gap: 4 }),
      K.card(g, 488, 262, 448, 196, '并发症处理', ['肠出血：绝对卧床、暂禁食、镇静、补液、止血，必要时输血；内科无效手术', '肠穿孔：禁食 + 胃肠减压 + 加强抗菌控制腹膜炎；并发腹膜炎及时手术', '心肌炎：卧床、营养心肌，必要时激素'], { color: C.purple, size: 14.5, gap: 4 }),
      K.card(g, 24, 470, 912, 62, null, '解除隔离：症状消失后每隔 5–7 天送粪便培养，连续 2 次阴性（或体温正常后第 15 天）；接触者医学观察 15 天；高危人群接种伤寒、副伤寒甲乙三联菌苗', { color: C.green, size: 13.5 })
    ];
    cards.forEach(function (c, i) { q.show(c.g, 300 + i * 1500); });
  }

  var HTML = {
    path: '<h2>发病机制：两次菌血症</h2><ol><li>经口摄入（水源污染最重要，可暴发流行）；胃酸 pH&lt;2 时很快被杀灭，摄入量 ≥10⁵ 才发病</li><li>未被杀灭者到达<b>回肠下段</b>，侵入集合淋巴结（Peyer 斑）的单核巨噬细胞内繁殖 → 肠系膜淋巴结 → 胸导管入血 = <b>第一次菌血症</b>（潜伏期）</li><li>被肝、脾、骨髓等单核巨噬细胞系统吞噬并繁殖后再次入血 = <b>第二次菌血症</b>，播散到肝、脾、胆、骨髓、肾、皮肤；肠壁淋巴结髓样肿胀、增生、坏死（初期和极期，第 1–3 周）</li><li>胆道内大量繁殖，随胆汁入肠，一部分随粪便排出，一部分再侵入已致敏的淋巴组织 → 溃疡（缓解期，第 3–4 周）</li><li>溃疡累及血管 → 肠出血；侵犯肌层和浆膜 → 肠穿孔</li></ol><div class="box tip"><b class="t">内毒素</b>脂多糖内毒素激活单核巨噬细胞释放 IL-1、TNF → 持续发热、表情淡漠、相对缓脉、休克和白细胞减少。</div><p>伤寒细胞：巨噬细胞吞噬伤寒沙门菌、红细胞、淋巴细胞及细胞碎片；伤寒小结（伤寒肉芽肿）有病理诊断意义。</p>',
    patho: '<h2>回肠集合淋巴结四期病变</h2><div class="tw"><table><tr><th>病程</th><th>病理</th><th>临床分期</th></tr><tr><td>第 1 周</td><td>增生（髓样肿胀）</td><td>初期</td></tr><tr><td>第 2 周</td><td>坏死</td><td>极期</td></tr><tr><td>第 3 周</td><td>溃疡（坏死组织脱落）</td><td>极期末 → 缓解期</td></tr><tr><td>第 4 周</td><td>愈合</td><td>缓解期 → 恢复期</td></tr></table></div><ul><li>部位：回肠下段的集合淋巴结与孤立淋巴滤泡</li><li>溃疡累及血管 → 肠出血；穿透肌层和浆膜 → 肠穿孔（多在回肠末段）</li><li>溃疡长轴与肠管长轴平行，愈合后一般不引起肠狭窄（病理学教材）</li></ul><div class="box warn"><b class="t">易混</b>菌痢：乙状结肠和直肠的弥漫性纤维蛋白渗出性炎症、浅表溃疡；阿米巴：盲肠、升结肠的烧瓶样溃疡；伤寒：回肠下段淋巴组织。</div>',
    course: '<h2>典型伤寒的四期（p179）</h2><div class="tw"><table><tr><th>分期</th><th>表现</th></tr><tr><td>初期（第 1 周）</td><td>起病缓慢，发热呈阶梯形上升，3–7 天达 39–40℃；畏寒，寒战少见；乏力、头痛、食欲缺乏；右下腹轻压痛，部分可触及肝脾</td></tr><tr><td>极期（第 2–3 周）</td><td>①稽留热 ②神经系统中毒症状：表情淡漠、反应迟钝、耳鸣、重听，重者谵妄、虚性脑膜炎 ③相对缓脉 ④玫瑰疹 ⑤便秘多见、右下腹深压痛 ⑥肝脾大</td></tr><tr><td>缓解期（第 4 周）</td><td>体温逐步下降，症状减轻；小肠仍处溃疡期，可出现肠出血、肠穿孔</td></tr><tr><td>恢复期（第 5 周）</td><td>体温正常，神经、消化系统症状消失，肝、脾恢复正常</td></tr></table></div><p>潜伏期 3–60 天，通常 7–14 天。其他类型：轻型、暴发型、迁延型（发热 5 周至数月，见于慢性乙肝、胆石症、血吸虫病患者）、逍遥型（直到肠出血或穿孔才确诊）。</p><div class="box tip"><b class="t">简答题“伤寒各期临床表现”</b>按初期、极期（六条）、缓解期、恢复期四段写，极期的六条是得分点。</div>',
    signs: '<h2>极期体征</h2><ul><li><b>玫瑰疹</b>：约半数患者第 7–14 天出现，淡红色小斑丘疹，直径 2–4 mm，压之褪色，多在 10 个以下，分布于胸、腹、肩背，四肢罕见，2–4 天消退，可分批出现</li><li><b>相对缓脉</b>：体温高而脉搏不相应增快；成人常见，并发心肌炎时不明显</li><li><b>伤寒面容</b>：表情淡漠、呆滞、反应迟钝、耳鸣、重听；重者谵妄、颈项强直（虚性脑膜炎），儿童可抽搐</li><li>腹部：便秘多见，仅约 10% 腹泻；右下腹深压痛</li><li>肝脾大：多为轻度</li></ul><div class="box tip"><b class="t">名词解释·玫瑰疹</b>伤寒极期（病程 7–14 天）出现于胸、腹、肩背的淡红色小斑丘疹，直径 2–4 mm，压之褪色，多在 10 个以下，2–4 天内消退，可分批出现。</div><p>小儿伤寒多无相对缓脉，玫瑰疹少见，肝脾大明显，白细胞可不减少；老年伤寒发热不高，易虚脱，病死率高。</p>',
    lab: '<h2>实验室检查（p180）</h2><div class="tw"><table><tr><th>检查</th><th>何时阳性</th><th>意义</th></tr><tr><td>血培养</td><td>第 1–2 周最高 80%–90%，第 3 周末约 50%</td><td>确诊；再燃、复发时可再阳性</td></tr><tr><td>骨髓培养</td><td>与血培养相仿，阳性率稍高 80%–95%</td><td>确诊；用过抗菌药物、血培养阴性时更有帮助</td></tr><tr><td>粪便培养</td><td>第 2 周起增加，第 3–4 周最高约 75%</td><td>带菌者诊断、解除隔离</td></tr><tr><td>尿培养</td><td>第 3–4 周约 25%</td><td>辅助</td></tr><tr><td>肥达试验</td><td>第 2 周起阳性，第 3 周约 50%，第 4–5 周约 80%</td><td>辅助诊断</td></tr></table></div><ul><li>血象：白细胞 (3–5)×10⁹/L，中性粒细胞减少；<b>嗜酸性粒细胞减少或消失</b>，恢复期回升，复发时再降</li><li>肥达试验：O ≥1:80 且 H ≥1:160，或 O 效价 4 倍以上升高才有辅助意义；O 抗体升高只支持沙门菌感染；阴性不能排除</li><li>Vi 抗体：带菌者常高且持久，&gt;1:40 有参考价值</li></ul>',
    comp: '<h2>并发症（p181）</h2><div class="tw"><table><tr><th>并发症</th><th>时间</th><th>要点</th></tr><tr><td>肠出血</td><td>第 2–3 周</td><td>常见的严重并发症（2%–15%）；诱因：饮食不当、活动过多、腹泻、排便用力；大出血时体温骤降、休克</td></tr><tr><td>肠穿孔</td><td>第 2–3 周</td><td>最严重（1%–4%），多在回肠末段；可发生在治疗后好转的数天内；休克期 → 平静期 → 腹膜炎期，膈下游离气体</td></tr><tr><td>中毒性肝炎</td><td>第 1–3 周</td><td>10%–50%；肝大压痛，ALT 轻中度升高</td></tr><tr><td>中毒性心肌炎</td><td>第 2–3 周</td><td>脉搏增快、血压下降、心律失常，ECG P-R 延长、ST-T 改变</td></tr><tr><td>其他</td><td>—</td><td>支气管炎及肺炎、溶血尿毒症综合征、胆囊炎、骨髓炎、肾盂肾炎</td></tr></table></div><div class="box warn"><b class="t">病例题陷阱</b>伤寒合并中毒性肝炎时 ALT 升高，不要因此误诊为病毒性肝炎：持续高热 + 相对缓脉 + 嗜酸性粒细胞减少，先想伤寒。</div>',
    relapse: '<h2>再燃、复发与慢性带菌</h2><div class="tw"><table><tr><th></th><th>再燃</th><th>复发</th></tr><tr><td>时间</td><td>缓解期，体温<b>未降到正常</b>又升高，持续 5–7 天</td><td>热退后 1–3 周症状再现</td></tr><tr><td>原因</td><td>菌血症尚未完全控制</td><td>病灶内细菌未清除，重新侵入血流</td></tr><tr><td>血培养</td><td colspan="2">都可再次阳性</td></tr></table></div><ul><li>复发：氯霉素治疗者 10%–20%，第三代头孢菌素治疗复发率 &lt;5%</li><li>慢性带菌者：恢复期排菌超过 3 个月；胆道疾病的女性或老年人多见，是伤寒不断传播甚至流行的主要传染源</li><li>伤寒病后可获得较稳固免疫，伤寒与副伤寒之间无交叉免疫</li></ul><h3>副伤寒（p185）</h3><ul><li>副伤寒甲、乙：潜伏期较短（一般 8–10 天）；起病常有急性胃肠炎症状，2–3 天后体温升高；稽留热少见，热程短（甲约 3 周，乙约 2 周）；皮疹出现早、稍大、色深、量多；肠出血、肠穿孔少见</li><li>副伤寒丙：以脓毒血症型多见，起病急、寒战、热型不规则，可有肺、骨骼、关节的化脓灶</li><li>治疗与伤寒相同；副伤寒丙有脓肿时要排脓</li></ul>',
    tx: '<h2>治疗（p182–184）</h2><h3>病原治疗</h3><ul><li><b>首选第三代喹诺酮类</b>：左氧氟沙星 0.5 g 口服，每天 1 次；或环丙沙星 0.5 g 口服，每天 2 次；疗程 14 天</li><li><b>18 岁以下、孕妇、哺乳期首选头孢曲松</b>（第三代头孢菌素也用于多重耐药株）</li><li>氯霉素、氨苄西林、SMZ-TMP 仅用于敏感菌株</li><li>带菌者：左氧氟沙星或环丙沙星，疗程 4–6 周</li></ul><h3>一般与对症</h3><ul><li>肠道隔离；卧床；流质或无渣半流质，热退后 2 周才恢复正常饮食</li><li>便秘用生理盐水低压灌肠，<b>禁用高压灌肠和泻剂</b>；腹胀<b>禁用新斯的明</b>；腹泻不用阿片制剂</li><li>激素仅用于谵妄、昏迷、休克等严重毒血症，须配足量抗菌药，可掩盖肠穿孔</li></ul><h3>预防</h3><p>体温正常后第 15 天解除隔离，或症状消失后 5 天、10 天各做尿、粪培养，连续 2 次阴性；接触者医学观察 15 天；切断粪-口传播；接种伤寒、副伤寒甲乙三联菌苗。</p>'
  };
  var TABLE = '<h2>伤寒四期总表</h2><div class="tw"><table><tr><th>周</th><th>分期</th><th>热型</th><th>病理</th><th>化验</th><th>并发症</th></tr>' +
    '<tr><td>1</td><td>初期</td><td>阶梯形上升</td><td>髓样肿胀</td><td>血、骨髓培养</td><td>中毒性肝炎</td></tr>' +
    '<tr><td>2</td><td>极期</td><td>稽留热</td><td>坏死</td><td>血、骨髓培养；肥达渐阳性</td><td>肠出血、肠穿孔、心肌炎</td></tr>' +
    '<tr><td>3</td><td>极期</td><td>稽留热</td><td>溃疡</td><td>粪便培养、肥达</td><td>肠出血、肠穿孔</td></tr>' +
    '<tr><td>4</td><td>缓解期</td><td>弛张下降</td><td>溃疡→愈合</td><td>粪便培养、肥达</td><td>仍可出血、穿孔</td></tr>' +
    '<tr><td>5</td><td>恢复期</td><td>正常</td><td>愈合</td><td>粪便培养查带菌</td><td>—</td></tr></table></div>' +
    '<p>伤寒“三件套”：持续高热 + 相对缓脉 + 嗜酸性粒细胞减少或消失；再加玫瑰疹、肝脾大、表情淡漠。确诊靠血或骨髓培养。</p>';

  var ITEMS = [
    { id: 'path', name: '发病机制：两次菌血症', short: '发病机制', group: '发病与病理', cap: '回肠下段集合淋巴结 → 第一次菌血症（潜伏期）→ 单核巨噬细胞系统 → 第二次菌血症（发病）→ 胆汁再入肠 → 溃疡', tourMs: 13500, draw: dPath },
    { id: 'patho', name: '回肠集合淋巴结四期病变', short: '肠道病理', group: '发病与病理', cap: '第 1 周增生、第 2 周坏死、第 3 周溃疡、第 4 周愈合；溃疡累及血管出血，穿透浆膜穿孔', tourMs: 10500, draw: dPatho },
    { id: 'course', name: '典型伤寒四期与热程', short: '四期热程', group: '临床表现', cap: '初期阶梯形上升 → 极期稽留热 → 缓解期弛张下降 → 恢复期；极期有相对缓脉和玫瑰疹', tourMs: 17000, draw: dCourse },
    { id: 'signs', name: '极期体征：玫瑰疹、相对缓脉、肝脾大', short: '极期体征', group: '临床表现', cap: '表情淡漠 + 玫瑰疹 + 相对缓脉 + 肝脾大 + 右下腹深压痛', tourMs: 10500, draw: dSigns },
    { id: 'lab', name: '化验的时间窗：培养与肥达试验', short: '化验时间窗', group: '诊断', cap: '第 1–2 周血、骨髓培养；第 3–4 周粪便培养和肥达试验；嗜酸性粒细胞减少或消失', tourMs: 13000, draw: dLab },
    { id: 'comp', name: '并发症：肠出血、肠穿孔', short: '并发症', group: '诊断', cap: '肠出血常见、肠穿孔最严重，都多在第 2–3 周；穿孔分休克期、平静期、腹膜炎期', tourMs: 11000, draw: dComp },
    { id: 'relapse', name: '再燃、复发与慢性带菌', short: '再燃与复发', group: '治疗与预防', cap: '再燃：体温未正常又升高；复发：热退 1–3 周后再发；带菌：排菌超过 3 个月', tourMs: 11500, draw: dRelapse },
    { id: 'tx', name: '治疗与预防', short: '治疗', group: '治疗与预防', cap: '成人首选第三代喹诺酮，儿童孕妇首选头孢曲松，疗程 14 天；禁高压灌肠、泻剂、新斯的明', tourMs: 9500, draw: dTx }
  ];
  ITEMS.forEach(function (it) { it.html = HTML[it.id]; });

  var QUIZ = [
    { q: '伤寒沙门菌最初侵入并繁殖的部位是', o: ['胃黏膜', '十二指肠', '回肠下段集合淋巴结', '结肠黏膜', '胆囊'], a: 2, why: '穿过回肠下段黏膜，侵入集合淋巴结（Peyer 斑）的单核巨噬细胞内繁殖，形成初发病灶。', id: 'path' },
    { q: '伤寒潜伏期相当于', o: ['第一次菌血症', '第二次菌血症', '胆道内繁殖期', '肠壁溃疡期', '恢复期'], a: 0, why: '第一次菌血症时临床处于潜伏期；第二次菌血症后播散发病（初期、极期）。', id: 'path' },
    { q: '典型伤寒的热型是', o: ['弛张热', '间歇热', '稽留热', '回归热', '波状热'], a: 2, why: '初期阶梯形上升，极期多呈稽留热，缓解期弛张下降。', id: 'course' },
    { q: '伤寒玫瑰疹出现的时间一般在病程', o: ['第 1–3 天', '第 4–6 天', '第 7–14 天', '第 3–4 周', '恢复期'], a: 2, why: '约半数患者在病程 7–14 天出现，2–4 天消退，可分批出现。', id: 'signs' },
    { q: '关于伤寒玫瑰疹，错误的是', o: ['淡红色小斑丘疹', '压之褪色', '多在 10 个以下', '以四肢为主', '可分批出现'], a: 3, why: '主要分布在胸、腹及肩背部，四肢罕见。', id: 'signs' },
    { q: '男，28 岁，持续高热 2 周，T 39.8℃，HR 88 次/分，脾大，嗜酸性粒细胞消失。此心率表现称为', o: ['窦性心动过缓', '相对缓脉', '奇脉', '交替脉', '水冲脉'], a: 1, why: '高热时脉搏不相应增快 = 相对缓脉，是伤寒极期特征（2026-01 真题病例）。', id: 'signs', src: '2026-01 病例改编' },
    { q: '伤寒患者已用过抗菌药物，血培养阴性，确诊最有价值的检查是', o: ['粪便培养', '尿培养', '骨髓培养', '肥达试验', '玫瑰疹刮取液培养'], a: 2, why: '骨髓中巨噬细胞吞噬细菌多、存在时间长，阳性率 80%–95%，受抗菌药物影响小。', id: 'lab' },
    { q: '伤寒病程第 3–4 周阳性率最高的培养是', o: ['血培养', '骨髓培养', '粪便培养', '尿培养', '十二指肠引流液培养'], a: 2, why: '粪便培养第 2 周起增加，第 3–4 周最高约 75%；血培养第 1–2 周最高。', id: 'lab' },
    { q: '肥达试验有辅助诊断意义的标准是', o: ['O ≥1:40，H ≥1:80', 'O ≥1:80，H ≥1:160', 'O ≥1:160，H ≥1:80', '仅 Vi ≥1:40', 'H 抗体单独 ≥1:80'], a: 1, why: 'O ≥1:80 且 H ≥1:160，或 O 抗体 4 倍以上升高。Vi 抗体用于带菌者调查。', id: 'lab' },
    { q: '伤寒最严重的并发症是', o: ['肠出血', '肠穿孔', '中毒性肝炎', '中毒性心肌炎', '支气管肺炎'], a: 1, why: '肠穿孔最严重（1%–4%）；肠出血是常见的严重并发症。都多在第 2–3 周。', id: 'comp' },
    { q: '伤寒患者缓解期体温尚未降至正常又再升高，血培养阳性，称为', o: ['复发', '再燃', '重复感染', '混合感染', '慢性带菌'], a: 1, why: '再燃：体温没降到正常就再升；复发：热退后 1–3 周再出现症状。', id: 'relapse' },
    { q: '伤寒慢性带菌者是指恢复期排菌超过', o: ['2 周', '1 个月', '3 个月', '6 个月', '1 年'], a: 2, why: '恢复期排菌 >3 个月；胆石症、慢性胆囊炎的女性或老年人多见，是主要传染源。', id: 'relapse' },
    { q: '成人伤寒经验治疗首选', o: ['氯霉素', '氨苄西林', '第三代喹诺酮类', 'SMZ-TMP', '庆大霉素'], a: 2, why: '首选左氧氟沙星或环丙沙星，疗程 14 天；18 岁以下、孕妇、哺乳期首选头孢曲松。', id: 'tx' },
    { q: '伤寒患者便秘，正确的处理是', o: ['口服泻剂', '高压灌肠', '生理盐水低压灌肠', '新斯的明', '大量进食粗纤维'], a: 2, why: '禁用高压灌肠和泻剂；腹胀禁用新斯的明，均可诱发肠出血、肠穿孔。', id: 'tx' },
    { q: '13 岁伤寒患儿首选的抗菌药物是', o: ['左氧氟沙星', '环丙沙星', '头孢曲松', '氯霉素', '四环素'], a: 2, why: '18 岁以下患者、孕妇、哺乳期首选头孢曲松。', id: 'tx' }
  ];

  K.page({
    title: '伤寒图解',
    sub: '两次菌血症与回肠病变，四周热程，玫瑰疹与相对缓脉，培养与肥达试验的时间窗，肠出血肠穿孔，再燃与复发，治疗',
    items: ITEMS, quiz: QUIZ, table: TABLE, tableName: '四期总表'
  });
})();
