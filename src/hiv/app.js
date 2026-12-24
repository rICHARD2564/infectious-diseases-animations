/* 艾滋病图解：按人卫《传染病学》第 10 版第三章第十五节（p137–147）整理 */
(function () {
  'use strict';
  var Sh = window.Shell, S = Sh.S, T = Sh.T, K = window.Kit, C = K.C;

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
  /* ---------- CD4+ T 细胞：双层膜、受体、细胞核（异染色质、核孔）、线粒体、内质网、高尔基体 ---------- */
  function plCell(g, cx, cy) {
    var A = window.Atlas, mx = A.mx, DK = A.DK, G = S('g', { class: 'flat' }, g), CY = mx('var(--stt)', 24, 'var(--pan)'), NU = mx('var(--cn)', 40, 'var(--pan)'), PH = mx('var(--stt)', 72, 'var(--pan)');
    function E(x, y, a, b) { return A.ell(x, y, a, b); }
    var c = A.solid(G, E(cx, cy, 247, 197), CY, { ao: 54, aoo: .55, rim: 5, sw: 1 }), I = c.inner, i, s, a, sd = 9; function R() { sd = (sd * 16807) % 2147483647; return sd / 2147483647; } R();
    // 膜：内外两层磷脂头
    S('path', { d: E(cx, cy, 247, 197), fill: 'none', stroke: mx('var(--stt)', 34, DK), 'stroke-width': 9 }, G); [[250.4, 200.4], [243.6, 193.6]].forEach(function (r) { S('path', { d: E(cx, cy, r[0], r[1]), fill: 'none', stroke: PH, 'stroke-width': 4.4, 'stroke-linecap': 'round', 'stroke-dasharray': '0 5.6' }, G); });
    // 膜上的受体：近病毒一侧多一些
    [-166, -156, -146, -137, -128, -112, -88, -60, -20, 14, 40, 74, 112, 150, 176].forEach(function (d) { a = d * Math.PI / 180; var x = cx + 247 * Math.cos(a), y = cy + 197 * Math.sin(a), n = Math.atan2(Math.sin(a) / 197, Math.cos(a) / 247) * 180 / Math.PI + 90; var g2 = S('g', { transform: 'translate(' + x.toFixed(1) + ',' + y.toFixed(1) + ') rotate(' + n.toFixed(1) + ')' }, G); A.tube(g2, 'M0,7 V-9', 3.6, 'var(--sym)'); A.solid(g2, 'M-4.4,-9 C-5.6,-14 -3,-18 0,-18 C3,-18 5.6,-14 4.4,-9 C2.6,-7.4 -2.6,-7.4 -4.4,-9 Z', 'var(--sym)', { ao: 3, rim: .8, sw: .7 }); });
    // 核糖体
    s = ''; for (i = 0; i < 120; i++) { a = R() * 6.283; var q = .46 + R() * .48; s += 'M' + (cx + 236 * q * Math.cos(a)).toFixed(1) + ',' + (cy + 186 * q * Math.sin(a)).toFixed(1) + 'h.1'; } A.line(I, s, mx('var(--stt)', 60, DK), 2.6, .5);
    // 内质网：贴着核的几层膜
    [0, 1, 2, 3].forEach(function (k) { var o = 14 + k * 11, d = 'M' + (cx - 104 - o * .75) + ',' + (cy + 34 - k * 2) + ' C' + (cx - 100 - o) + ',' + (cy + 88 + k * 5) + ' ' + (cx - 58 - o * .4) + ',' + (cy + 126 + k * 8) + ' ' + (cx - 14 + k * 3) + ',' + (cy + 132 + k * 9); A.line(I, d, mx('var(--stt)', 38, DK), 6.4, .7); A.line(I, d, mx('var(--stt)', 48, 'var(--pan)'), 3.8, .9); });
    // 高尔基体
    [0, 1, 2, 3].forEach(function (k) { var d = 'M' + (cx + 142 + k * 9) + ',' + (cy - 92 + k * 5) + ' C' + (cx + 168 + k * 8) + ',' + (cy - 78 + k * 3) + ' ' + (cx + 178 + k * 8) + ',' + (cy - 54 + k) + ' ' + (cx + 170 + k * 9) + ',' + (cy - 30 - k * 4); A.line(I, d, mx('var(--sym)', 36, DK), 6.4, .7); A.line(I, d, mx('var(--sym)', 46, 'var(--pan)'), 4, .9); });
    // 线粒体
    [[-150, -92, -24], [-168, 26, 62], [44, -148, 10], [126, 128, -34], [196, 38, 78]].forEach(function (m) { var g3 = S('g', { transform: 'translate(' + (cx + m[0]) + ',' + (cy + m[1]) + ') rotate(' + m[2] + ')' }, I), p = A.solid(g3, 'M-17,-9 H17 C27,-9 27,9 17,9 H-17 C-27,9 -27,-9 -17,-9 Z', mx('#c47f5e', 62, 'var(--pan)'), { ao: 6, rim: 1.4, sw: 1.1 }); A.line(p.inner, 'M-19,-8 V3 M-12,8 V-3 M-5,-8 V3 M2,8 V-3 M9,-8 V3 M16,8 V-3', mx('#c47f5e', 34, DK), 3.4, .8); A.line(p.inner, 'M-19,-8 V3 M-12,8 V-3 M-5,-8 V3 M2,8 V-3 M9,-8 V3 M16,8 V-3', mx('#e0a883', 60, 'var(--pan)'), 1.5, .9); });
    // 核
    A.shade(I, E(cx + 24, cy + 46, 112, 82), .3, 7); var n = A.solid(G, E(cx + 20, cy + 40, 110, 80), NU, { ao: 28, aoo: .55, rim: 3, sw: 1 }); s = ''; for (i = 0; i < 26; i++) { a = i / 26 * 6.283 + R() * .16; var rr = .88 + R() * .1; S('path', { d: plBlob(cx + 20 + 110 * rr * Math.cos(a), cy + 40 + 80 * rr * Math.sin(a), 7 + R() * 7, 40 + i, 8), fill: mx('var(--cn)', 42, DK), 'fill-opacity': .55, filter: A.blur(1.6) }, n.inner); }
    for (i = 0; i < 14; i++) { a = R() * 6.283; var u = R() * .62; S('path', { d: plBlob(cx + 20 + 100 * u * Math.cos(a), cy + 40 + 72 * u * Math.sin(a), 5 + R() * 8, 90 + i, 8), fill: mx('var(--cn)', 46, DK), 'fill-opacity': .34, filter: A.blur(2.4) }, n.inner); }
    S('path', { d: E(cx + 20, cy + 40, 110, 80), fill: 'none', stroke: mx('var(--cn)', 42, DK), 'stroke-width': 7 }, G); S('path', { d: E(cx + 20, cy + 40, 110, 80), fill: 'none', stroke: mx('var(--cn)', 84, 'var(--pan)'), 'stroke-width': 4.6, 'stroke-dasharray': '25 4.6' }, G);
  }
  // 染色体 DNA 双螺旋；中间一段换成病毒的颜色（前病毒）
  function plHelix(g, x, y, w, n) {
    var A = window.Atlas, G = S('g', { class: 'flat' }, g), i, k, N = 60, st = [[], []], rung = ''; function py(t, p) { return y + 9 * Math.sin(t * n * 6.283 + p); }
    for (i = 0; i <= N; i++) { var t = i / N, X = x + w * t; st[0].push([X, py(t, 0)]); st[1].push([X, py(t, 2.5)]); if (i % 3 === 1) rung += 'M' + X.toFixed(1) + ',' + py(t, 0).toFixed(1) + ' V' + py(t, 2.5).toFixed(1) + ' '; }
    A.line(G, rung, 'var(--ink)', 1.3, .5); function sub(a, b, k) { return st[k].slice(a, b + 1).map(function (p, j) { return (j ? 'L' : 'M') + p[0].toFixed(1) + ',' + p[1].toFixed(1); }).join(''); }
    [[0, N, 'var(--cn)'], [22, 42, '#e26d9e']].forEach(function (s) { [0, 1].forEach(function (k) { A.line(G, sub(s[0], s[1], k), A.mx(s[2], 40, A.DK), 5); A.line(G, sub(s[0], s[1], k), s[2], 3.2); }); }); return G;
  }
  /* ---------- 1 生命周期与药物作用点 ---------- */
  function dLife(g, q) {
    K.title(g, 'HIV 复制周期：每一步都有一类药', '第 10 版 p140、144–145');
    var cx = 330, cy = 300, G = S('g', null, g);
    plCell(G, cx, cy);
    K.text(G, cx + 20, cy + 106, '细胞核', { size: 13, bold: true, anchor: 'middle', cls: 'halo' });
    K.text(G, cx, cy - 152, 'CD4⁺ T 淋巴细胞', { size: 15, bold: true, anchor: 'middle', color: C.blue, cls: 'halo' });
    // 病毒颗粒
    var vir = K.bug(g, 160, 92, 'virus', { color: '#e26d9e', s: 1.5 });
    var STEP = [
      [130, 150, '① 吸附与融合', 'gp120 先结合 CD4，再结合 CCR5/CXCR4；gp41 介导膜融合', '融合抑制剂、CCR5 拮抗剂', C.red],
      [200, 240, '② 反转录', '反转录酶：病毒 RNA → cDNA', 'NRTIs、NNRTIs', C.amber],
      [300, 330, '③ 整合', '整合酶把病毒 DNA 插入宿主染色体 = 前病毒', 'INSTIs（多替拉韦、拉替拉韦）', C.purple],
      [470, 290, '④ 转录与翻译', '前病毒活化，产生病毒 RNA 和蛋白', '', C.blue],
      [500, 170, '⑤ 装配、出芽、成熟', '蛋白酶切割前体蛋白，病毒成熟', 'PIs（洛匹那韦/利托那韦等）', C.green]
    ];
    var marks = STEP.map(function (s, i) {
      var M = S('g', null, g);
      S('circle', { cx: s[0], cy: s[1], r: 15, fill: s[5] }, M);
      K.text(M, s[0], s[1] + 5, String(i + 1), { size: 15, bold: true, anchor: 'middle', color: 'var(--on)' });
      return M;
    });
    var ly = 50;
    var list = STEP.map(function (s, i) {
      var c = K.card(g, 600, ly, 336, 0, s[2], s[4] ? [s[3], '药物：' + s[4]] : s[3], { color: s[5], size: 12.5, tsize: 14, nobullet: true, gap: 1 });
      ly = c.bottom + 6;
      return c.g;
    });
    marks.forEach(function (m, i) { q.show(m, 900 + i * 1300); q.show(list[i], 900 + i * 1300); });
    var dna = plHelix(g, cx - 12, cy + 30, 124, 2.6);
    q.show(dna, 3400);
    var buds = S('g', null, g);
    [[520, 120], [556, 150]].forEach(function (p) { K.bug(buds, p[0], p[1], 'virus', { color: '#e26d9e', s: 1.1 }); });
    q.show(buds, 6200);
    q.tick = function (t) { var u = Math.min(1, t / 900); vir.setAttribute('transform', 'translate(' + (160 - u * 30) + ',' + (92 + u * 50) + ') scale(1.5)'); };
  }

  /* ---------- 2 传播途径 ---------- */
  function dRoute(g, q) {
    K.title(g, '三条传播途径；日常生活接触不传播', '第 10 版 p139');
    var R = [
      ['性接触', '主要途径；精液含病毒量远高于阴道分泌物；与性伴数、性伴感染阶段、方式和保护措施有关', C.red, '❤'],
      ['血液和血制品', '共用针具静脉吸毒、输入污染血液或血制品、介入性医疗操作', C.purple, '💉'],
      ['母婴（垂直）', '经胎盘、产道、产后血性分泌物和哺乳；HIV 阳性孕妇 11%–60% 垂直传播', C.amber, '🤱']
    ];
    R.forEach(function (r, i) {
      var x = 24 + i * 308, c = K.card(g, x, 120, 296, 0, r[0], r[1], { color: r[2], size: 14 });
      var ic = K.icon(g, x + 148, 86, r[3], 40);
      q.show(ic, 300 + i * 1000); q.show(c.g, 300 + i * 1000);
    });
    var no = K.card(g, 24, 290, 450, 0, '不传播', ['食物、水、昆虫叮咬', '握手、拥抱、共餐等一般生活接触', '唾液、眼泪、乳汁虽含病毒，但日常接触无证据传播'], { color: C.green, size: 14, gap: 5 });
    var hi = K.card(g, 486, 290, 450, 0, '人群', ['人群普遍易感，15–49 岁占 80%', '高危：男男性行为者、静脉药瘾者、多性伴者、多次输血者', '其他：器官移植、人工授精、医务人员针刺伤'], { color: C.blue, size: 14, gap: 5 });
    q.show(no.g, 3600); q.show(hi.g, 4600);
    var ty = K.text(g, 24, 520, 'HIV-1 是全球和我国主要流行株；HIV-2 主要在西非，传染性和致病性较低', { size: 13, cls: 't-mut' });
    q.show(ty, 5600);
  }

  /* ---------- 3 自然史 ---------- */
  var PH = [
    ['急性期', C.amber, ['初次感染后 6 个月内', '发热最常见，可有咽痛、皮疹、淋巴结肿大等，1–3 周缓解', '可检出 HIV RNA、p24 抗原；抗体数周后才出现', 'CD4 一过性下降，CD4/CD8 倒置']],
    ['无症状期', C.blue, ['一般 4–8 年', '无症状但病毒持续复制，有传染性', 'CD4 逐渐下降', '长短取决于病毒量和型别、途径、免疫状况']],
    ['艾滋病期', C.red, ['终末期：CD4 多 <200 个/μl', '病毒载量明显升高', 'HIV 相关症状 + 各种机会性感染和肿瘤']]
  ];
  function dNat(g, q) {
    K.title(g, '自然史：CD4 一路往下，病毒载量“先高后稳再高”', '第 10 版 p141');
    var ch = K.chart(g, { x: 80, y: 90, w: 540, h: 300, x0: 0, x1: 12, y0: 0, y1: 1100, grid: true,
      yticks: [[200, '200'], [500, '500'], [1000, '1000']], ylabel: 'CD4 个/μl',
      xticks: [[0, '感染'], [0.5, '6 月'], [4, '4 年'], [8, '8 年'], [12, '12 年']],
      bands: [{ from: 0, to: 0.5, label: '急性期', color: C.amber, size: 11.5 }, { from: 0.5, to: 8.5, label: '无症状期 4–8 年', color: C.blue }, { from: 8.5, to: 12, label: '艾滋病期', color: C.red }],
      series: [
        { pts: [[0, 1000], [0.15, 560], [0.4, 820], [1, 760], [3, 620], [5, 480], [7, 330], [8.5, 200], [10, 110], [12, 40]], color: C.blue, width: 3.4, label: 'CD4⁺ T', lpos: [1.4, 840] },
        { pts: [[0, 100], [0.12, 980], [0.35, 420], [1, 330], [4, 360], [7, 420], [8.5, 560], [10, 820], [12, 1000]], color: C.red, width: 3, dash: '7 4', label: '病毒载量（示意）', lpos: [9.2, 900] }
      ] });
    var th = ch.hline(200, C.red, 'CD4 <200 → 艾滋病期', { anchor: 'start' });
    q.show(th, 5000);
    var card = S('g', null, g), cur = -1;
    q.tick = function (t) {
      var v = ch.to(t / 8500 * 12), k = ch.band(v);
      if (t > 9000) { ch.full(); k = 2; }
      if (k !== cur && k >= 0) { cur = k; card.innerHTML = ''; K.card(card, 646, 84, 290, 0, PH[k][0], PH[k][2], { color: PH[k][1], size: 13.5, gap: 6 }); }
    };
  }

  /* ---------- 4 窗口期与诊断 ---------- */
  function dWin(g, q) {
    K.title(g, '窗口期：抗体还测不到，但已有传染性', '第 10 版 p141–142');
    var X = 70, W = 820, Y = 120, sx = function (d) { return X + d / 90 * W; };
    var ax = S('g', null, g);
    S('line', { x1: X, y1: Y, x2: X + W, y2: Y, stroke: 'var(--mut)', 'stroke-width': 2 }, ax);
    [[0, '感染'], [14, '2 周'], [28, '4 周'], [42, '6 周'], [90, '3 个月']].forEach(function (m) { S('line', { x1: sx(m[0]), y1: Y - 5, x2: sx(m[0]), y2: Y + 5, stroke: 'var(--mut)' }, ax); K.text(ax, sx(m[0]), Y + 22, m[1], { size: 12.5, anchor: 'middle', cls: 't-mut' }); });
    q.show(ax, 200);
    var bars = [[10, 'HIV RNA（核酸）', C.purple], [16, 'p24 抗原', C.amber], [30, 'HIV 抗体（一般 2–6 周，多不超过 3 个月）', C.green]].map(function (b, i) {
      var G = S('g', null, g), y = Y + 44 + i * 40;
      S('rect', { x: sx(b[0]), y: y, width: sx(90) - sx(b[0]), height: 26, rx: 13, fill: b[2], 'fill-opacity': .25, stroke: b[2] }, G);
      K.text(G, sx(b[0]) + 10, y + 18, b[1] + ' 可测出', { size: 13.5, bold: true, color: b[2] });
      return G;
    });
    bars.forEach(function (b, i) { q.show(b, 800 + i * 1000); });
    var win = S('g', null, g);
    S('rect', { x: sx(0), y: Y - 64, width: sx(30) - sx(0), height: 40, rx: 8, fill: C.red, 'fill-opacity': .14, stroke: C.red, 'stroke-dasharray': '5 3' }, win);
    K.text(win, (sx(0) + sx(30)) / 2, Y - 38, '窗口期：抗体阴性，病毒已在复制', { size: 13.5, bold: true, color: C.red, anchor: 'middle' });
    q.show(win, 3800);
    var d = K.card(g, 70, 290, 420, 0, '名词解释·窗口期', '从 HIV 侵入人体到血清中产生足以被检出的抗 HIV 抗体的这段时期（一般 2–6 周，多不超过 3 个月）；期间抗体阴性，但 HIV RNA 和 p24 抗原可阳性，具有较强传染性。检测 HIV RNA 和 p24 抗原可缩短窗口期。', { color: C.red, size: 13.5 });
    var dx = K.card(g, 506, 290, 430, 0, '诊断 HIV 感染（成人和 18 月龄以上儿童，符合 1 项）', ['抗体筛查试验阳性 + 补充试验阳性（抗体确证试验，或核酸定性阳性，或核酸定量 >5000 拷贝/ml）', '有流行病学史或相关临床表现，2 次 HIV 核酸检测均阳性', 'HIV 分离试验阳性'], { color: C.blue, size: 13, gap: 4 });
    q.show(d.g, 4800); q.show(dx.g, 6000);
  }

  /* ---------- 5 艾滋病期 ---------- */
  function dAids(g, q) {
    K.title(g, '艾滋病期：HIV 相关症状 + 机会性感染 + 肿瘤', '第 10 版 p141、143');
    var P = K.person(g, 230, 66, 1.15, {});
    var M = [
      P.mark('neck', 'node', { label: '颈部', lx: -72, ly: 66 }), P.mark('axR', 'node', { label: '腋窝', lx: -88, ly: 100 }), P.mark('axL', 'node'),
      P.mark('mouth', 'ring', { r: 6, color: '#e8e0ff', lc: 'var(--ink)', label: '鹅口疮', lx: 70, ly: 52 }),
      P.mark('chest', 'ring', { r: 22, color: C.blue, dash: '4 3', label: 'PCP：干咳、低氧', lx: 84, ly: 104 }),
      P.mark('calfR', 'organ', { rx: 6, ry: 4, color: '#7a2a6a', lc: C.pink, label: '卡波西肉瘤', lx: -60, ly: 292 })
    ];
    M.forEach(function (m, i) { q.show(m, 600 + i * 500); });
    var pg = K.card(g, 470, 56, 466, 0, '持续性全身淋巴结肿大（原题考过“不包括”）', ['除腹股沟外 ≥2 个部位', '直径 ≥1 cm，无压痛、无粘连', '持续 3 个月以上'], { color: C.amber, size: 13.5, gap: 4 });
    var hs = K.card(g, 470, pg.bottom + 10, 466, 0, 'HIV 相关症状', ['发热、盗汗、腹泻持续 1 个月以上', '体重下降 10% 以上', '记忆力减退、淡漠、癫痫、痴呆（HIV 相关神经认知障碍）'], { color: C.red, size: 13.5, gap: 4 });
    var dg = K.card(g, 470, hs.bottom + 10, 466, 0, '诊断艾滋病期（HIV 抗体阳性 + 任 1 项）', ['不明原因持续发热 >38℃ 1 个月以上；慢性腹泻 >3 次/d 1 个月以上；6 个月内体重下降 10% 以上', '反复口腔真菌感染、疱疹；PCP；反复细菌性肺炎；活动性结核；深部真菌；中枢病变；中青年痴呆；CMV；弓形虫脑病；马尔尼菲篮状菌病；反复败血症；卡波西肉瘤、淋巴瘤', '或无上述表现但 CD4 <200 个/μl'], { color: C.deep, size: 12.5, gap: 4 });
    q.show(pg.g, 3600); q.show(hs.g, 4600); q.show(dg.g, 5800);
  }

  /* ---------- 6 机会性感染 ---------- */
  function dOi(g, q) {
    K.title(g, 'CD4 越低，机会性感染越重', '阈值为临床常用参考');
    var X = 60, Y0 = 80, H = 400, sy = function (v) { return Y0 + H - Math.log(Math.max(v, 20) / 20) / Math.log(30) * H; };
    var ax = S('g', null, g);
    S('rect', { x: X, y: Y0, width: 34, height: H, rx: 10, fill: 'var(--pan2)', stroke: 'var(--line)' }, ax);
    var fill = S('rect', { x: X + 4, y: sy(500), width: 26, height: sy(0) - sy(500), rx: 7, fill: C.blue, 'fill-opacity': .6 }, ax);
    K.text(ax, X + 17, Y0 + H + 22, 'CD4', { size: 13, anchor: 'middle', bold: true });
    var L = [
      [500, '<500', '结核、带状疱疹、口腔念珠菌病、细菌性肺炎', C.amber],
      [200, '<200', '肺孢子菌肺炎（PCP，最常见）：干咳、低氧，啰音少，间质浸润；首选 SMZ-TMP；隐孢子虫肠炎', C.red],
      [100, '<100', '弓形虫脑病、新型隐球菌脑膜炎（墨汁染色）、马尔尼菲篮状菌病', C.purple],
      [50, '<50', 'CMV 视网膜炎/肠炎、鸟分枝杆菌复合群（MAC）播散', C.deep]
    ];
    var rows = L.map(function (l, i) {
      var G = S('g', null, g), y = sy(l[0]);
      S('line', { x1: X - 6, y1: y, x2: X + 60, y2: y, stroke: l[3], 'stroke-width': 2, 'stroke-dasharray': '5 3' }, G);
      K.text(G, X + 66, y + 5, l[1], { size: 15, bold: true, color: l[3] });
      var c = K.card(G, X + 120, Math.max(Y0 - 10, y - 24), 520, 0, null, l[2], { color: l[3], size: 13.5 });
      return G;
    });
    rows.forEach(function (r, i) { q.show(r, 600 + i * 1400); });
    var tm = K.card(g, 706, 70, 230, 0, '肿瘤', ['卡波西肉瘤', '非霍奇金淋巴瘤', '浸润性宫颈癌'], { color: C.pink, size: 13.5, gap: 4 });
    var pc = K.card(g, 706, tm.bottom + 10, 230, 0, 'PCP 治疗', 'SMZ-TMP 2 片 q6h，首剂加倍，2–3 周；重症静脉', { color: C.red, size: 13.5 });
    var ms = K.card(g, 706, pc.bottom + 10, 230, 0, '其他', ['食管念珠菌：氟康唑', 'CMV、HSV：阿昔洛韦、更昔洛韦', 'MAC：克拉霉素 + 乙胺丁醇 ± 利福布汀，2 周后启动 HAART'], { color: C.purple, size: 13, gap: 4 });
    q.show(tm.g, 6200); q.show(pc.g, 6800); q.show(ms.g, 7400);
    q.tick = function (t) { var v = Math.max(30, 500 - t / 6000 * 470); fill.setAttribute('y', sy(v)); fill.setAttribute('height', sy(0) - sy(v)); fill.setAttribute('fill', v < 200 ? 'var(--lesion)' : 'var(--stt)'); };
  }

  /* ---------- 7 抗病毒治疗 ---------- */
  function dArt(g, q) {
    K.title(g, '抗病毒治疗：一旦确诊，立即开始，终身服药', '第 10 版 p144–146');
    var top = K.card(g, 24, 56, 912, 0, null, '无论 CD4 高低，确诊 HIV 感染即建议立即开始治疗；有严重机会性感染或慢性病急性发作者先控制病情，稳定后再开始', { color: C.red, size: 15 });
    q.show(top.g, 300);
    var reg = S('g', null, g), y = top.bottom + 26;
    K.text(reg, 24, y, '初治推荐方案', { size: 15, bold: true });
    var b1 = K.box(g, 24, y + 14, 260, 70, '2 种 NRTIs\n骨干药物（如 TDF/TAF + 3TC/FTC）', { color: C.amber, size: 15, sub: true });
    var plus = K.text(g, 302, y + 58, '+', { size: 30, bold: true, anchor: 'middle' });
    var b2 = K.box(g, 320, y + 14, 380, 70, '第三类药物：INSTIs 或 NNRTIs 或增强型 PIs\n也可用复方单片制剂（STR）', { color: C.purple, size: 15, sub: true });
    q.show(reg, 1200); q.show(b1, 1600); q.show(plus, 2000); q.show(b2, 2400);
    var gr = K.grid(g, {
      x: 24, y: y + 104, cols: [140, 300, 472], rh: 34, hh: 32, size: 13,
      head: ['类别', '作用环节', '代表药物'],
      rows: [['NRTIs', '反转录（核苷类）', '替诺福韦（TDF/TAF）、拉米夫定、恩曲他滨、阿巴卡韦、齐多夫定'], ['NNRTIs', '反转录（非核苷类）', '依非韦伦、奈韦拉平、多拉韦林'], ['PIs', '蛋白酶（成熟）', '洛匹那韦/利托那韦、达芦那韦、阿扎那韦'], ['INSTIs', '整合', '多替拉韦、拉替拉韦']],
      color: function (ri, ci) { return ci === 0 ? [C.amber, C.amber, C.green, C.purple][ri] : null; }
    });
    q.show(gr.g, 3400);
    var ir = K.card(g, 24, gr.y + gr.H + 12, 912, 0, '免疫重建炎症反应综合征（IRIS）', '开始治疗后 CD4 回升、病毒载量下降，原有结核、隐球菌等机会性感染反而加重（排除新感染、耐药、药物反应）；处理：继续抗病毒，针对性治疗该感染', { color: C.blue, size: 13.5 });
    q.show(ir.g, 5200);
  }

  /* ---------- 8 预防 ---------- */
  function dPrev(g, q) {
    K.title(g, '预防：治疗即预防', '第 10 版 p147');
    var cs = [
      K.card(g, 24, 56, 448, 0, '管理传染源', ['乙类传染病；发现 HIV 感染者：城镇 6 小时内、农村 12 小时内向当地疾控报告', '感染者早期启动抗病毒治疗（病毒抑制后传播风险显著下降）'], { color: C.red, size: 13.5, gap: 5 }),
      K.card(g, 488, 56, 448, 0, '切断传播途径', ['宣传教育，高危人群用避孕套，规范治疗性病', '严格筛查血液和血制品，一次性注射器，器械严格消毒', '不共用牙具、剃须刀'], { color: C.amber, size: 13.5, gap: 5 })
    ];
    var by = K.equalize(cs);
    var pep = K.card(g, 24, by + 12, 448, 0, '暴露后预防（PEP）', ['未感染者与 HIV 感染者或感染状态不明者发生明确体液交换后', '尽早服药，不超过 72 小时（越早越好）', '职业暴露推荐：TDF + FTC（或 3TC）+ LPV/r 或 RAL'], { color: C.purple, size: 13.5, gap: 5 });
    var mt = K.card(g, 488, by + 12, 448, 0, '阻断母婴传播', ['孕妇抗病毒治疗', '产科干预：终止妊娠或择期剖宫产', '人工喂养'], { color: C.green, size: 13.5, gap: 5 });
    var by2 = K.equalize([pep, mt]);
    var vac = K.card(g, 24, by2 + 12, 912, 0, null, 'HIV 疫苗尚处于研究阶段；另有暴露前预防（PrEP）用于高风险人群', { color: C.blue, size: 13.5 });
    [cs[0], cs[1], pep, mt, vac].forEach(function (c, i) { q.show(c.g, 300 + i * 1200); });
  }

  var HTML = {
    life: '<h2>HIV 复制与药物（p140、144–145）</h2><ol><li><b>吸附与穿入</b>：gp120 先与 CD4（主要受体）结合，再与 CCR5 或 CXCR4（第二受体）结合，gp41 介导膜融合</li><li><b>反转录与整合</b>：反转录酶把 RNA 反转录为 cDNA，再成双链 DNA，经整合酶整合入宿主染色体（前病毒）</li><li><b>转录和翻译</b>：前病毒潜伏数月或数年后活化</li><li><b>装配、成熟和出芽</b>：蛋白酶切割前体蛋白</li></ol><p>HIV 主要侵犯 CD4⁺ T 淋巴细胞，也感染巨噬细胞和树突状细胞；病毒储存库使病毒不能被完全清除。</p><div class="tw"><table><tr><th>药物</th><th>作用环节</th></tr><tr><td>NRTIs、NNRTIs</td><td>反转录</td></tr><tr><td>INSTIs</td><td>整合</td></tr><tr><td>PIs</td><td>蛋白酶（成熟）</td></tr><tr><td>融合抑制剂、CCR5 拮抗剂</td><td>进入</td></tr></table></div>',
    route: '<h2>传播途径</h2><ul><li><b>性接触</b>：主要途径</li><li><b>血液和血制品</b>：共用针具吸毒、输血、介入操作</li><li><b>母婴</b>：胎盘、产道、产后分泌物、哺乳；HIV 阳性孕妇 11%～60% 垂直传播</li><li>其他：器官移植、人工授精、针刺伤</li></ul><p>无证据表明可经食物、水、昆虫或生活接触传播。15～49 岁占 80%。</p>',
    nat: '<h2>临床分期（p141）</h2><div class="tw"><table><tr><th>期</th><th>要点</th></tr><tr><td>急性期</td><td>初次感染 6 个月内；发热最常见，1～3 周缓解；HIV RNA、p24 可阳性，抗体数周后出现；CD4 一过性下降，CD4/CD8 倒置</td></tr><tr><td>无症状期</td><td>一般 4～8 年；病毒持续复制，有传染性；CD4 逐渐下降</td></tr><tr><td>艾滋病期</td><td>CD4 多 &lt;200 个/μl，病毒载量明显升高；HIV 相关症状、机会性感染和肿瘤</td></tr></table></div>',
    win: '<h2>窗口期与诊断</h2><div class="box tip"><b class="t">名词解释·艾滋病窗口期</b>从 HIV 侵入人体到血清中产生足量可被检测出的抗 HIV 抗体的时期，通常 2～6 周，一般不超过 3 个月；期间抗体检测阴性，但 HIV RNA 和 p24 抗原可阳性，具有较强传染性。</div><ul><li>HIV RNA 和 p24 抗原检测能缩短窗口期，帮助早期诊断和新生儿感染诊断</li><li>诊断 HIV 感染：抗体筛查阳性 + 补充试验阳性（抗体确证、核酸定性阳性或核酸定量 &gt;5000 拷贝/ml）；或有流行病学史/临床表现 + 2 次核酸阳性；或病毒分离阳性</li><li>蛋白印迹（WB）常用于确证</li></ul>',
    aids: '<h2>艾滋病期（p141、143）</h2><ul><li>HIV 相关症状：发热、盗汗、腹泻持续 1 个月以上；体重减轻 10% 以上；记忆力减退、淡漠、癫痫、痴呆</li><li><b>持续性全身淋巴结肿大</b>：①除腹股沟外 ≥2 个部位 ②直径 ≥1 cm，无压痛、无粘连 ③持续 3 个月以上</li><li>机会性感染：呼吸（PCP、MAC、CMV 肺炎）、中枢（隐球菌脑膜炎、弓形虫脑病、CMV、结核性脑膜炎）、消化（念珠菌食管炎、CMV 肠炎、隐孢子虫）、口腔（鹅口疮、毛状白斑）、皮肤（带状疱疹）、眼（CMV 视网膜炎）</li><li>肿瘤：卡波西肉瘤、淋巴瘤</li></ul><div class="box tip"><b class="t">简答“艾滋病期的临床表现”</b>2025-06 考过：CD4 &lt;200 + HIV 相关症状 + PGL 三特点 + 按系统列机会性感染 + 肿瘤。</div>',
    oi: '<h2>机会性感染</h2><div class="tw"><table><tr><th>CD4（个/μl）</th><th>常见（临床参考阈值）</th></tr><tr><td>&lt;500</td><td>结核、带状疱疹、口腔念珠菌病、细菌性肺炎</td></tr><tr><td>&lt;200</td><td>肺孢子菌肺炎（最常见）、隐孢子虫</td></tr><tr><td>&lt;100</td><td>弓形虫脑病、隐球菌脑膜炎</td></tr><tr><td>&lt;50</td><td>CMV、MAC 播散</td></tr></table></div><ul><li>PCP：发热、干咳、胸闷、低氧，肺部啰音少；X 线弥漫网状结节样间质浸润；首选 SMZ-TMP 2 片 q6h，首剂加倍，2～3 周</li><li>隐球菌脑膜炎：两性霉素 B、氟胞嘧啶或氟康唑</li></ul>',
    art: '<h2>抗病毒治疗（HAART）</h2><ul><li><b>一旦确诊，无论 CD4 高低，均建议立即开始，原则上终身治疗</b></li><li>严重机会性感染或慢性病急性发作者：先控制病情，稳定后再开始（如 MAC 治疗 2 周后启动）</li><li>初治方案：2 种 NRTIs + 第三类药物（INSTIs、NNRTIs 或增强型 PIs）；也可用复方单片制剂</li></ul><h3>IRIS</h3><p>开始 ART 后病毒载量下降、CD4 上升，原有机会性感染临床表现反而恶化；应继续抗病毒，并针对该感染治疗。</p>',
    prev: '<h2>预防（p147）</h2><ul><li>乙类传染病；发现感染者城镇 6 h、农村 12 h 内报告疾控</li><li>高危人群用避孕套；严格筛查血液；一次性注射器</li><li><b>暴露后预防</b>：尽早服药，不超过 72 小时；职业暴露推荐 TDF + FTC（3TC）+ LPV/r 或 RAL</li><li>母婴阻断：抗病毒药物 + 产科干预 + 人工喂养</li><li>“治疗即预防”；疫苗尚在研究</li></ul>'
  };
  var TABLE = HTML.nat;
  var ITEMS = [
    { id: 'life', name: 'HIV 复制周期与药物作用点', short: '复制与药物', group: '病原', cap: 'gp120 结合 CD4 + CCR5/CXCR4 → 反转录 → 整合 → 转录翻译 → 装配成熟；对应 NRTIs/NNRTIs、INSTIs、PIs', tourMs: 9500, draw: dLife },
    { id: 'route', name: '三条传播途径', short: '传播途径', group: '病原', cap: '性接触为主，血液和血制品，母婴；日常生活接触不传播', tourMs: 7000, draw: dRoute },
    { id: 'nat', name: '自然史：急性期、无症状期、艾滋病期', short: '自然史', group: '临床', cap: 'CD4 逐年下降，<200 进入艾滋病期；无症状期一般 4–8 年', tourMs: 12000, draw: dNat },
    { id: 'win', name: '窗口期与诊断', short: '窗口期', group: '诊断', cap: '抗体阴性但已有传染性；核酸和 p24 抗原缩短窗口期；筛查 + 补充试验确诊', tourMs: 8500, draw: dWin },
    { id: 'aids', name: '艾滋病期的临床表现', short: '艾滋病期', group: '临床', cap: 'HIV 相关症状、持续性全身淋巴结肿大（除腹股沟外 ≥2 处、≥1 cm、≥3 个月）、机会性感染与肿瘤', tourMs: 8000, draw: dAids },
    { id: 'oi', name: '机会性感染按 CD4 分层', short: '机会性感染', group: '临床', cap: '<200 肺孢子菌肺炎（首选 SMZ-TMP）；<100 弓形虫、隐球菌；<50 CMV、MAC', tourMs: 9500, draw: dOi },
    { id: 'art', name: '抗病毒治疗与 IRIS', short: '抗病毒', group: '治疗与预防', cap: '确诊即治、终身服药；2 NRTIs + 第三类；IRIS 时继续抗病毒', tourMs: 7500, draw: dArt },
    { id: 'prev', name: '预防：PEP 与母婴阻断', short: '预防', group: '治疗与预防', cap: '暴露后尽早、不超过 72 小时服药；母婴：抗病毒 + 产科干预 + 人工喂养', tourMs: 7500, draw: dPrev }
  ];
  ITEMS.forEach(function (it) { it.html = HTML[it.id]; });

  var QUIZ = [
    { q: 'HIV 进入 CD4⁺ T 细胞时首先结合的病毒蛋白是', o: ['gp41', 'gp120', 'p24', '反转录酶', '整合酶'], a: 1, why: 'gp120 先与 CD4 结合，再与 CCR5/CXCR4 结合；gp41 介导融合。', id: 'life' },
    { q: '多替拉韦属于', o: ['NRTI', 'NNRTI', '蛋白酶抑制剂', '整合酶抑制剂', '融合抑制剂'], a: 3, why: 'INSTIs：多替拉韦、拉替拉韦。', id: 'life' },
    { q: 'HIV 的主要传播途径是', o: ['性接触', '蚊虫叮咬', '共用餐具', '握手拥抱', '飞沫'], a: 0, why: '另有血液和血制品、母婴传播；生活接触不传播。', id: 'route' },
    { q: 'HIV 感染无症状期一般持续', o: ['1–3 周', '6 个月', '1–2 年', '4–8 年', '15 年以上'], a: 3, why: '此期病毒持续复制，有传染性，CD4 逐渐下降。', id: 'nat' },
    { q: 'HIV 抗体阳性者，即使无症状，CD4 低于多少也可诊断艾滋病期', o: ['500 个/μl', '350 个/μl', '200 个/μl', '100 个/μl', '50 个/μl'], a: 2, why: 'CD4 <200 个/μl 即可诊断艾滋病期。', id: 'nat' },
    { q: '艾滋病窗口期内可以检出的是', o: ['HIV 抗体', 'HIV RNA 和 p24 抗原', '只有 CD4 下降', '抗 HBs', '什么都检测不到'], a: 1, why: '窗口期抗体阴性，但核酸和 p24 抗原可阳性，且有较强传染性。', id: 'win' },
    { q: '艾滋病期持续性全身淋巴结肿大的特点不包括', o: ['除腹股沟外两个或两个以上部位', '淋巴结无压痛', '淋巴结直径 <1 cm', '淋巴结无粘连', '持续 3 个月以上'], a: 2, why: '应为直径 ≥1 cm（原题）。', id: 'aids', src: 'WMU 原题' },
    { q: '艾滋病患者最常见的机会性感染是', o: ['肺孢子菌肺炎', '弓形虫脑病', 'CMV 视网膜炎', '隐球菌脑膜炎', '结核性脑膜炎'], a: 0, why: 'PCP：发热、干咳、低氧，肺部啰音少，间质浸润；首选 SMZ-TMP。', id: 'oi' },
    { q: '艾滋病合并肺孢子菌肺炎首选', o: ['青霉素', 'SMZ-TMP', '氟康唑', '更昔洛韦', '异烟肼'], a: 1, why: '2 片 q6h，首剂加倍，疗程 2–3 周。', id: 'oi' },
    { q: '关于 HIV 抗病毒治疗时机，正确的是', o: ['CD4 <200 才开始', 'CD4 <350 才开始', '一旦确诊，无论 CD4 高低均建议立即开始', '出现机会性感染才开始', '无症状期不需要治疗'], a: 2, why: '确诊即治、终身服药；有严重机会性感染者先控制病情。', id: 'art' },
    { q: '开始抗病毒治疗后，CD4 回升，原有结核病表现反而加重，最可能是', o: ['耐药', '治疗失败', '免疫重建炎症反应综合征', '药物过敏', '新发感染'], a: 2, why: 'IRIS：继续抗病毒，同时针对机会性感染治疗。', id: 'art' },
    { q: 'HIV 暴露后预防用药应在暴露后尽早，最迟不超过', o: ['2 小时', '24 小时', '48 小时', '72 小时', '7 天'], a: 3, why: '越早越好，不超过 72 小时。', id: 'prev' }
  ];

  K.page({
    title: '艾滋病图解',
    sub: 'HIV 复制与药物作用点，传播途径，CD4 与病毒载量的自然史，窗口期与诊断，艾滋病期表现，按 CD4 分层的机会性感染，HAART、IRIS 与暴露后预防',
    items: ITEMS, quiz: QUIZ, table: TABLE, tableName: '临床分期'
  });
})();
