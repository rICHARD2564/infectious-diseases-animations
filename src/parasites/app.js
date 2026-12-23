/* 疟疾与血吸虫病图解：按人卫《传染病学》第 10 版第八章第二节（p269–275）、第九章第一节（p284–290）整理 */
(function () {
  'use strict';
  var Sh = window.Shell, S = Sh.S, T = Sh.T, K = window.Kit, C = K.C;

  /* ---------- 1 疟原虫生活史 ---------- */
  function dMlife(g, q) {
    K.title(g, '疟原虫：在人体无性繁殖，在按蚊有性繁殖', '第 10 版 p269，图 8-1');
    var mos = K.icon(g, 150, 120, '🦟', 60);
    K.text(g, 150, 176, '雌性按蚊', { size: 14, bold: true, anchor: 'middle', color: C.amber });
    var nodes = [
      K.box(g, 330, 70, 200, 58, '子孢子\n叮咬时随唾液进入人体', { color: C.amber, size: 14, sub: true }),
      K.box(g, 600, 70, 230, 58, '肝细胞内（红外期）\n裂体增殖 → 裂殖子', { color: C.purple, size: 14, sub: true }),
      K.box(g, 600, 230, 230, 74, '红细胞内（红内期）\n环状体 → 滋养体 → 裂殖体\n红细胞破裂 = 发作', { color: C.red, size: 14, sub: true }),
      K.box(g, 330, 230, 200, 58, '部分发育成\n雌、雄配子体', { color: C.blue, size: 14, sub: true }),
      K.box(g, 60, 230, 200, 74, '蚊体内有性繁殖\n配子 → 合子 → 动合子\n→ 囊合子 → 子孢子', { color: C.amber, size: 14, sub: true })
    ];
    var links = [[0, 1], [1, 2], [2, 3], [3, 4]].map(function (p) { return K.link(g, nodes[p[0]], nodes[p[1]], { color: 'var(--mut)' }); });
    links.push(K.arrow(g, 160, 228, 160, 186, { color: 'var(--mut)' }), K.arrow(g, 212, 110, 326, 100, { color: 'var(--mut)' }));
    var loop = K.arrow(g, 836, 280, 836, 250, { color: C.red, w: 2, bend: -40 });
    var ll = K.text(g, 862, 272, '再侵入新红细胞', { size: 12, color: C.red });
    q.show(mos, 200);
    nodes.forEach(function (n, i) { q.show(n, 500 + i * 900); });
    links.forEach(function (l, i) { q.show(l, 900 + i * 900); });
    q.show(loop, 2300); q.show(ll, 2300);
    var cs = [
      K.card(g, 24, 338, 300, 0, '红内期周期 = 发作周期', ['间日疟、卵形疟约 48 h', '三日疟约 72 h', '恶性疟 36–48 h，发育先后不一，发作不规则'], { color: C.red, size: 13.5, gap: 3 }),
      K.card(g, 336, 338, 300, 0, '迟发型子孢子（休眠子）', ['只有间日疟、卵形疟有', '6–11 个月后才发育成熟', '= 复发的根源 → 需加伯氨喹'], { color: C.purple, size: 13.5, gap: 3 }),
      K.card(g, 648, 338, 288, 0, '传播', ['雌性按蚊叮咬', '少数经输血、垂直传播', '各型之间无交叉免疫；免疫不持久'], { color: C.amber, size: 13.5, gap: 3 })
    ];
    K.equalize(cs);
    cs.forEach(function (c, i) { q.show(c.g, 5400 + i * 700); });
  }

  /* ---------- 2 发作周期 ---------- */
  function wave(per, n, irregular) {
    var pts = [[0, 37]], t = 4;
    for (var i = 0; i < n; i++) {
      var p = irregular ? per + (i % 2 ? 8 : -6) : per;
      pts.push([t, 37], [t + 0.5, 38.5], [t + 2, 40.6], [t + 5, 40.4], [t + 7, 37.0]);
      t += p;
    }
    pts.push([t, 37]);
    return pts.filter(function (p) { return p[0] <= 168; });
  }
  function dMfever(g, q) {
    K.title(g, '典型发作：发冷 → 发热 → 出汗，然后间歇', '第 10 版 p271–272');
    var rows = [['间日疟、卵形疟', 48, false, C.blue, '隔天发作，间歇约 48 h'], ['三日疟', 72, false, C.purple, '间歇约 72 h'], ['恶性疟', 40, true, C.red, '36–48 h，不规则']];
    var charts = rows.map(function (r, i) {
      var ch = K.chart(g, { x: 150, y: 70 + i * 112, w: 520, h: 80, x0: 0, x1: 168, y0: 36.5, y1: 41.2, noY: true,
        xticks: i === 2 ? [[0, '0'], [48, '48 h'], [96, '96 h'], [144, '144 h']] : [], series: [{ pts: r[2] ? [[0, 37], [4, 37], [6, 39.5], [10, 40.2], [16, 39.1], [22, 40.4], [30, 38.2], [40, 39.6], [48, 38.8], [56, 40.3], [66, 38.4], [80, 40.2], [92, 39.2], [104, 40.5], [118, 38.6], [130, 40.1], [144, 39.0], [156, 40.3], [168, 39.5]] : wave(r[1], 4), color: r[3], width: 2.6, lin: !r[2] }] });
      K.text(g, 140, 70 + i * 112 + 34, r[0], { size: 14, bold: true, anchor: 'end', color: r[3] });
      K.text(g, 140, 70 + i * 112 + 54, r[4], { size: 11.5, anchor: 'end', cls: 't-mut' });
      return ch;
    });
    var ph = [['发冷期', '骤起畏寒、剧烈寒战、口唇发绀，10–15 分钟（反复后 30–45 分钟）', C.blue], ['发热期', '39–41℃，颜面潮红、头痛口渴，重者谵妄抽搐；2–6 小时', C.red], ['出汗期', '突然大汗，体温骤降，困倦思睡；2–3 小时', C.green]];
    var y = 64;
    ph.forEach(function (p, i) { var c = K.card(g, 700, y, 236, 0, p[0], p[1], { color: p[2], size: 13 }); q.show(c.g, 3400 + i * 900); y = c.bottom + 8; });
    var tot = K.card(g, 700, y + 4, 236, 0, null, '一次发作共 6–10 小时；反复发作 → 贫血、脾大', { color: C.amber, size: 13 });
    q.show(tot.g, 6200);
    var lat = K.text(g, 150, 430, '潜伏期：间日疟、卵形疟 13–15 天；三日疟 24–30 天；恶性疟 7–12 天；输血感染约 1 周', { size: 13, cls: 't-mut' });
    q.show(lat, 6800);
    q.tick = function (t) { charts.forEach(function (c) { c.to(Math.min(168, t / 3000 * 168), false); }); };
  }

  /* ---------- 3 重症疟疾、黑尿热、复发与再燃 ---------- */
  function dMsevere(g, q) {
    K.title(g, '重症疟疾、黑尿热、复发与再燃', '第 10 版 p271–272');
    var a = K.card(g, 24, 56, 448, 0, '重症疟疾（多由恶性疟，脑型最多见）', ['无免疫力人群多见', '发热、意识受损、多次抽搐、酸中毒、低血糖、严重贫血、肾损害、黄疸、肺水肿/ARDS、出血、休克', '原虫密度 >10%（WHO）；我国人群免疫力低，>5% 即可重症', '机制：受染红细胞黏附脑微血管 → 阻塞缺氧'], { color: C.red, size: 13.5, gap: 4 });
    var b = K.card(g, 488, 56, 448, 0, '黑尿热（溶血尿毒综合征）', ['大量受染红细胞在血管内裂解 → 高血红蛋白血症', '腰痛、酱油色尿、贫血、黄疸，重者急性肾衰竭', '可由抗疟药（如伯氨喹）诱发，与 G6PD 缺乏有关'], { color: C.deep, size: 13.5, gap: 4 });
    K.equalize([a, b]);
    q.show(a.g, 300); q.show(b.g, 1600);
    // 复发 vs 再燃
    var A = K.chart(g, { x: 70, y: 336, w: 380, h: 108, x0: 0, x1: 300, y0: 36.5, y1: 41, noY: true, xticks: [[0, '治愈'], [30, '1 个月'], [300, '约 10 个月']],
      bands: [{ from: 200, to: 260, label: '休眠子激活', color: C.purple }],
      series: [{ pts: [[0, 37], [200, 37], [205, 40.5], [212, 37], [220, 40.6], [228, 37], [300, 37]], color: C.purple, width: 2.5, lin: true }] });
    var B = K.chart(g, { x: 530, y: 336, w: 380, h: 108, x0: 0, x1: 60, y0: 36.5, y1: 41, noY: true, xticks: [[0, '治愈'], [30, '1 个月'], [60, '2 个月']],
      bands: [{ from: 10, to: 30, label: '1 个月内', color: C.red }],
      series: [{ pts: [[0, 37], [14, 37], [15, 40.4], [16.5, 37], [18, 40.5], [19.5, 37], [60, 37]], color: C.red, width: 2.5, lin: true }] });
    var la = K.text(g, 70, 296, '复发：肝内休眠子（迟发型子孢子），只见于间日疟、卵形疟', { size: 13.5, bold: true, color: C.purple });
    var lb = K.text(g, 530, 296, '再燃：血液内残存疟原虫，4 种都可', { size: 13.5, bold: true, color: C.red });
    q.show(A.g, 3000); q.show(la, 3000); q.show(B.g, 4400); q.show(lb, 4400);
    var nt = K.text(g, 70, 500, '复发要用抗肝内期的伯氨喹根治；名词解释“黑尿热”考过 2 次', { size: 13, cls: 't-mut' });
    q.show(nt, 5600);
    q.tick = function (t) {
      A.to(Math.max(0, Math.min(300, (t - 3000) / 1400 * 300)), false);
      B.to(Math.max(0, Math.min(60, (t - 4400) / 1200 * 60)), false);
    };
  }

  /* ---------- 4 抗疟药与诊断 ---------- */
  function dMdrug(g, q) {
    K.title(g, '抗疟药各管一段：红内期控制发作，肝内期防复发', '第 10 版 p273–274');
    var st = [[40, '肝内期（休眠子）', C.purple], [340, '红内期无性体', C.red], [640, '配子体', C.blue]];
    st.forEach(function (s) { K.box(g, s[0], 56, 280, 40, s[1], { color: s[2], size: 15 }); });
    var drugs = [
      ['青蒿素类（青蒿琥酯、蒿甲醚、双氢青蒿素）', [1], C.red, '杀各种疟原虫红内期无性体，用于抗氯喹恶性疟；易通过血脑屏障，重症首选青蒿琥酯注射；口服用复方（ACT）'],
      ['氯喹', [1], C.amber, '杀红内期，控制发作；大部分恶性疟已耐药，不推荐用于恶性疟'],
      ['伯氨喹', [0, 2], C.purple, '杀肝内期 → 防复发；抑制配子体 → 防传播；对红内期几乎无作用；G6PD 缺乏者可溶血，孕妇禁用']
    ];
    var y = 106;
    drugs.forEach(function (d, i) {
      var G = S('g', null, g);
      d[1].forEach(function (k) { S('rect', { x: st[k][0] + 8, y: y, width: 264, height: 14, rx: 7, fill: d[2], 'fill-opacity': .5 }, G); });
      var c = K.card(G, 40, y + 20, 880, 0, d[0], d[3], { color: d[2], size: 13.5, tsize: 14.5 });
      q.show(G, 600 + i * 1400);
      y = c.bottom + 10;
    });
    var rx = K.card(g, 40, y, 880, 0, '方案（非重症）', ['间日疟、卵形疟：氯喹 3 天（总 1.2 g）+ 伯氨喹 22.5 mg/d × 8 天；或青蒿素复方 + 伯氨喹', '恶性疟、三日疟：青蒿素复方（如双氢青蒿素/磷酸哌喹）', '诊断金标准：外周血厚、薄涂片镜检（骨髓涂片阳性率稍高）；另有快速抗原检测（RDT）、PCR'], { color: C.green, size: 13, gap: 4 });
    q.show(rx.g, 5200);
  }

  /* ---------- 5 血吸虫生活史 ---------- */
  function dSlife(g, q) {
    K.title(g, '日本血吸虫生活史：钉螺是唯一中间宿主', '第 10 版 p284–285');
    var N = [
      [40, 80, '成虫\n肠系膜下静脉，雌雄异体', C.red], [300, 80, '虫卵\n沉积肝、肠壁；部分随粪排出', C.amber], [560, 80, '毛蚴\n虫卵入水 25–30℃ 孵出', C.blue],
      [760, 210, '钉螺\n母胞蚴 → 子胞蚴，7–8 周', C.green], [560, 330, '尾蚴\n逸出，漂浮于水面', C.blue], [300, 330, '经皮肤或黏膜侵入\n（接触疫水）', C.purple], [40, 330, '童虫：随血流经肺到肝\n约 30 天发育为成虫', C.purple]
    ];
    var boxes = N.map(function (n) { return K.box(g, n[0], n[1], n[0] === 760 ? 180 : 220, 64, n[2], { color: n[3], size: 14, sub: true }); });
    var ls = [];
    for (var i = 0; i < boxes.length; i++) ls.push(K.link(g, boxes[i], boxes[(i + 1) % boxes.length], { color: 'var(--mut)' }));
    boxes.forEach(function (b, i) { q.show(b, 300 + i * 800); });
    ls.forEach(function (l, i) { q.show(l, 700 + i * 800); });
    var sn = K.icon(g, 850, 182, '🐌', 34);
    q.show(sn, 2700);
    var cs = [
      K.card(g, 24, 418, 296, 0, '宿主', ['人是终末宿主', '钉螺：必需的唯一中间宿主', '牛、猪、犬等 41 种哺乳动物为保虫宿主'], { color: C.green, size: 13, gap: 3 }),
      K.card(g, 332, 418, 296, 0, '传播三条件', ['带虫卵的粪便入水', '钉螺孳生', '人、畜接触疫水'], { color: C.blue, size: 13, gap: 3 }),
      K.card(g, 640, 418, 296, 0, '原题陷阱', ['日本血吸虫是雌雄异体', '感染阶段：尾蚴', '主要致病阶段：虫卵'], { color: C.red, size: 13, gap: 3 })
    ];
    K.equalize(cs);
    cs.forEach(function (c, i) { q.show(c.g, 6200 + i * 600); });
  }

  /* ---------- 6 虫卵肉芽肿 ---------- */
  function dSgran(g, q) {
    K.title(g, '虫卵是主要致病因素：虫卵肉芽肿 → 纤维化', '第 10 版 p285–286');
    var cx = 200, cy = 250, G = S('g', null, g);
    var cells = [];
    for (var i = 0; i < 60; i++) {
      var a = i * 2.4, r = 70 + (i % 5) * 16, x = cx + Math.cos(a) * r, y = cy + Math.sin(a) * r * 0.85;
      var eo = i % 3 === 0;
      cells.push(S('circle', { cx: x, cy: y, r: eo ? 9 : 8, fill: eo ? '#f3a6a0' : '#cdb7e8', stroke: eo ? '#c0392b' : 'var(--cn)', 'stroke-width': 1, opacity: 0 }, G));
    }
    S('ellipse', { cx: cx, cy: cy, rx: 34, ry: 24, fill: '#e9d9a6', stroke: '#8a6a2f', 'stroke-width': 2 }, G);
    S('path', { d: 'M' + (cx + 30) + ',' + (cy - 10) + ' l12,-8', stroke: '#8a6a2f', 'stroke-width': 3 }, G);
    var rays = S('g', null, g);
    for (i = 0; i < 16; i++) { var b = i / 16 * 6.283; S('line', { x1: cx + Math.cos(b) * 36, y1: cy + Math.sin(b) * 26, x2: cx + Math.cos(b) * 52, y2: cy + Math.sin(b) * 38, stroke: 'var(--lesion)', 'stroke-width': 2.5 }, rays); }
    var fib = S('ellipse', { cx: cx, cy: cy, rx: 160, ry: 140, fill: 'none', stroke: '#9aa7ad', 'stroke-width': 10, 'stroke-dasharray': '18 8', opacity: 0 }, g);
    K.text(g, cx, cy + 4, '虫卵', { size: 13, bold: true, anchor: 'middle', color: '#5a4318' });
    var l1 = K.text(g, cx, 448, '可溶性虫卵抗原 → T 细胞致敏 → 巨噬细胞、嗜酸性粒细胞聚集', { size: 13, anchor: 'middle', bold: true, color: C.purple });
    var l2 = K.text(g, cx, 470, '红色放射状物 = 何博礼现象（抗原抗体复合物）', { size: 13, anchor: 'middle', bold: true, color: C.red });
    q.show(l1, 600); q.show(rays, 2400); q.show(l2, 2600);
    var org = [
      ['结肠', '直肠、乙状结肠、降结肠最重；早期充血、浅溃疡，慢性肠壁增厚、息肉、狭窄', C.amber],
      ['肝', '虫卵经门静脉入肝：早期虫卵结节；晚期门静脉周围广泛纤维化，呈典型“干线状纤维化”；窦前阻塞 → 门静脉高压', C.red],
      ['脾', '早期充血；晚期门脉高压 → 进行性增大，巨脾、脾亢', C.purple],
      ['异位损害', '肺（间质性虫卵肉芽肿）、脑（顶叶、颞叶，感染后 6 个月至 1 年）', C.blue]
    ];
    var y = 60;
    org.forEach(function (o, i) { var c = K.card(g, 430, y, 506, 0, o[0], o[1], { color: o[2], size: 13.5 }); q.show(c.g, 3600 + i * 1000); y = c.bottom + 8; });
    var im = K.text(g, 430, y + 20, '急性期：体液 + 细胞免疫混合；慢性与晚期：迟发型（Ⅳ型）变态反应', { size: 13, cls: 't-mut' });
    q.show(im, 7800);
    q.tick = function (t) {
      var n = Math.floor(Math.max(0, t - 800) / 30);
      cells.forEach(function (c, j) { c.setAttribute('opacity', j < n ? 1 : 0); });
      fib.setAttribute('opacity', Math.min(0.8, Math.max(0, (t - 7000) / 1500)).toFixed(2));
    };
  }

  /* ---------- 7 急性血吸虫病 ---------- */
  function dSacute(g, q) {
    K.title(g, '急性血吸虫病：疫水接触 + 发热 + 肝大 + 嗜酸性粒细胞显著增多', '第 10 版 p286');
    var P = K.person(g, 250, 62, 1.18, {});
    var M = [
      P.mark('calfR', 'rose', { n: 8, r: 12, seed: 4, label: '尾蚴性皮炎：蚤咬样红色皮损', lx: -40, ly: 300, color: C.red }),
      P.mark('ruq', 'organ', { rx: 20, ry: 10, color: '#9b3b2f', lc: C.red, label: '肝大压痛（>90%，左叶显著）', lx: 96, ly: 130 }),
      P.mark('luq', 'organ', { rx: 10, ry: 7, color: 'var(--cn)', lc: C.purple, label: '半数轻度脾大', lx: 96, ly: 160 }),
      P.mark('chest', 'ring', { r: 16, color: C.blue, dash: '4 3', label: '咳嗽、气喘（2 周内）', lx: -84, ly: 100 })
    ];
    M.forEach(function (m, i) { q.show(m, 600 + i * 800); });
    var cs = [
      ['发热', '均有发热，间歇型、弛张型多见，一般 2–3 周，重者数月；发热前少寒战；重症可有缓脉', C.red],
      ['过敏反应', '荨麻疹、血管神经性水肿、淋巴结肿大；嗜酸性粒细胞显著增多（多 20%–40%，可达 90% 以上），对诊断有重要价值', C.amber],
      ['消化道', '腹痛、腹泻 3–5 次/天，可有脓血黏液便', C.purple]
    ];
    var y = 62;
    cs.forEach(function (c, i) { var k = K.card(g, 560, y, 376, 0, c[0], c[1], { color: c[2], size: 13.5 }); q.show(k.g, 3600 + i * 900); y = k.bottom + 8; });
    var ep = K.card(g, 560, y + 4, 376, 0, '谁、何时', '7–9 月；初次重度感染，男性青壮年和儿童；捕鱼、抓蟹、游泳等明确疫水接触；接触后可有尾蚴性皮炎，2–3 天消退；病程一般不超过 6 个月', { color: C.green, size: 13.5 });
    q.show(ep.g, 6300);
  }

  /* ---------- 8 慢性、晚期与异位 ---------- */
  function dStypes(g, q) {
    K.title(g, '慢性、晚期与异位血吸虫病', '第 10 版 p286–287');
    var ch = K.card(g, 24, 56, 912, 0, '慢性血吸虫病（流行区绝大多数，病程半年以上，可达 10–20 年）', ['无症状型：仅粪检发现虫卵或 B 超见网络样改变', '有症状型：血吸虫性肉芽肿肝病和结肠炎——慢性腹泻、间歇脓血黏液便，肝大、脾逐渐增大，下腹包块'], { color: C.amber, size: 13.5, gap: 4 });
    q.show(ch.g, 300);
    var L4 = [
      ['巨脾型', '最常见：脾进行性增大达盆腔，质硬，常伴脾亢；肝逐渐缩小，可并发上消化道出血和腹水', C.purple],
      ['腹水型', '严重肝硬化的重要标志：腹水进行性增多、腹壁静脉怒张、脐疝；多死于上消化道出血、肝衰竭、肝性脑病、败血症', C.blue],
      ['结肠肉芽肿型', '腹痛、腹泻与便秘交替、黏液脓血便、肠梗阻；左下腹肿块；肠镜见息肉、狭窄，较易癌变', C.amber],
      ['侏儒型', '极少见：幼年反复感染致腺垂体、性腺等功能减退，身材矮小、面容苍老、性发育不良，智力多正常', C.red]
    ];
    var cs = L4.map(function (l, i) { return K.card(g, 24 + i * 230, ch.bottom + 34, 218, 0, l[0], l[1], { color: l[2], size: 13 }); });
    var by = K.equalize(cs);
    var hd = K.text(g, 24, ch.bottom + 24, '晚期血吸虫病（肝硬化、门脉高压，病程多在 10 年以上）四型', { size: 14.5, bold: true, color: C.red });
    q.show(hd, 1400);
    cs.forEach(function (c, i) { q.show(c.g, 1600 + i * 900); });
    var ec = K.card(g, 24, by + 12, 912, 0, '异位血吸虫病', ['肺型：肺间质病变，弥漫云雾状、点片状、粟粒样阴影，多在中下肺', '脑型：酷似脑膜脑炎；慢性型以局限性癫痫为主，CT 见顶叶单侧多发高密度结节 → 流行区癫痫患者要排除脑血吸虫病'], { color: C.green, size: 13, gap: 3 });
    q.show(ec.g, 5600);
  }

  /* ---------- 9 诊断与治疗 ---------- */
  function dSdx(g, q) {
    K.title(g, '血吸虫病：粪检确诊，吡喹酮治疗', '第 10 版 p288–289');
    var a = K.card(g, 24, 56, 448, 0, '诊断', ['流行病学：疫水接触史', '确诊：粪便检出虫卵或孵出毛蚴（改良加藤厚涂片、毛蚴孵化）；急性期检出率高', '直肠黏膜活检查虫卵', '免疫学：COPT、IHA、ELISA 测抗体——治愈后长期阳性，不能区分既往与现症；循环抗原反映活虫，可判断疗效', '血象：急性期嗜酸性粒细胞显著增多；晚期脾亢三系减少', '肝功能：晚期白蛋白/球蛋白倒置'], { color: C.blue, size: 13, gap: 3 });
    var b = K.card(g, 488, 56, 448, 0, '吡喹酮（首选，各期各型均可用）', ['急性：成人总量 120 mg/kg（儿童 140），6 天分服，前 2 天服一半；体重 >60 kg 按 60 kg 计', '慢性：成人总量 60 mg/kg，2 天分 4 次', '晚期：肝功能代偿者 40–60 mg/kg，2 天分服；年老体弱者 60 mg/kg，3 天分服', '不宜：严重心律失常或心衰未控制、肝肾功能极差；精神病禁用，癫痫慎用'], { color: C.green, size: 13, gap: 3 });
    var by = K.equalize([a, b]);
    var c = K.card(g, 24, by + 12, 912, 0, '鉴别与预防', ['急性：伤寒（相对缓脉、嗜酸性粒细胞减少）、阿米巴肝脓肿、粟粒性肺结核；慢性：阿米巴痢疾、慢性菌痢；晚期：门脉性肝硬化（血吸虫性者巨脾、静脉曲张多，肝功能损害较轻）', '预防：查治患者和病畜；粪便管理；灭螺；防护避免接触疫水'], { color: C.amber, size: 13, gap: 3 });
    q.show(a.g, 300); q.show(b.g, 1600); q.show(c.g, 3200);
  }

  var HTML = {
    mlife: '<h2>疟原虫生活史</h2><ul><li>人体内（无性繁殖）：子孢子 → 肝细胞内裂体增殖（红外期）→ 裂殖子入血侵入红细胞 → 环状体 → 滋养体 → 裂殖体 → <b>红细胞破裂引起发作</b>，裂殖子再侵入新红细胞</li><li>部分发育为雌雄配子体，被按蚊吸入</li><li>按蚊体内（有性繁殖）：配子 → 合子 → 动合子 → 囊合子 → 子孢子，移行到唾液腺</li><li>红内期周期：间日疟、卵形疟约 48 h；三日疟约 72 h；恶性疟 36～48 h，不规则</li><li><b>迟发型子孢子（休眠子）</b>只见于间日疟、卵形疟，是复发的根源；三日疟、恶性疟无复发</li></ul><p>传播：雌性按蚊叮咬；少数输血、垂直传播。各型无交叉免疫。</p>',
    mfever: '<h2>典型发作</h2><ol><li>发冷期：骤起寒战，10～15 分钟（反复后 30～45 分钟）</li><li>发热期：39～41℃，2～6 小时</li><li>出汗期：大汗、体温骤降，2～3 小时</li></ol><p>一次发作 6～10 小时；间日疟、卵形疟间歇约 48 h，三日疟约 72 h；恶性疟发热不规律、常无明显间歇。反复发作 → 贫血、脾大。</p><p>潜伏期：间日疟、卵形疟 13～15 天；三日疟 24～30 天；恶性疟 7～12 天。</p>',
    msevere: '<h2>重症疟疾与黑尿热</h2><ul><li>重症多由恶性疟引起，<b>脑型疟</b>多见：受染红细胞黏附于脑微血管 → 阻塞、缺氧</li><li>表现：意识受损、抽搐、酸中毒、低血糖、严重贫血、肾损害、黄疸、肺水肿、出血、休克；原虫密度 &gt;10%（我国 &gt;5%）</li></ul><div class="box tip"><b class="t">名词解释·黑尿热</b>疟疾（多为恶性疟）患者发生的急性血管内大量溶血：寒战高热、腰痛、酱油色尿（血红蛋白尿）、贫血、黄疸，重者急性肾衰竭；可由伯氨喹等抗疟药诱发，与 G6PD 缺乏有关；又称溶血尿毒综合征。</div><div class="tw"><table><tr><th></th><th>复发</th><th>再燃</th></tr><tr><td>原因</td><td>肝内休眠子（迟发型子孢子）</td><td>血液内残存疟原虫</td></tr><tr><td>虫种</td><td>间日疟、卵形疟</td><td>4 种都可</td></tr><tr><td>时间</td><td>数月后</td><td>临床治愈后 1 个月内</td></tr></table></div>',
    mdrug: '<h2>抗疟药与诊断</h2><div class="tw"><table><tr><th>药物</th><th>作用环节</th><th>要点</th></tr><tr><td>青蒿素类</td><td>红内期</td><td>抗氯喹恶性疟、重症（青蒿琥酯注射）；口服用 ACT 复方</td></tr><tr><td>氯喹</td><td>红内期</td><td>控制发作；恶性疟多已耐药</td></tr><tr><td>伯氨喹</td><td>肝内期、配子体</td><td>防复发、防传播；G6PD 缺乏者溶血；孕妇禁用</td></tr></table></div><ul><li>间日疟、卵形疟根治：氯喹（总 1.2 g，3 天）+ 伯氨喹 22.5 mg/d × 8 天</li><li>诊断：非洲或东南亚流行区停留史或 2 周内输血史；外周血厚薄涂片镜检为金标准，骨髓涂片阳性率稍高；RDT、PCR</li></ul>',
    slife: '<h2>日本血吸虫生活史</h2><p>成虫（雌雄异体）寄生于门静脉系统，在肠系膜下静脉产卵 → 虫卵沉积于肝和肠壁，部分随粪便排出 → 入水孵出毛蚴 → 侵入<b>钉螺</b>（唯一中间宿主），经母胞蚴、子胞蚴，7～8 周后逸出尾蚴 → 人畜接触疫水，尾蚴经皮肤或黏膜侵入 → 童虫随血流经肺到肝，约 30 天发育为成虫。</p><ul><li>人是终末宿主；牛、猪等为保虫宿主</li><li>传播三条件：粪便入水、钉螺孳生、接触疫水</li><li>男性青壮年农民、渔民感染率最高；夏秋季</li></ul>',
    sgran: '<h2>虫卵肉芽肿</h2><p>虫卵是主要致病因素：可溶性虫卵抗原致敏 T 细胞 → 巨噬细胞、单核细胞、嗜酸性粒细胞聚集 → 虫卵肉芽肿（虫卵结节）；虫卵周围嗜酸性辐射样棒状物 = 何博礼现象。</p><ul><li>结肠：直肠、乙状结肠、降结肠最重</li><li>肝：干线状纤维化，窦前性门静脉高压</li><li>脾：巨脾、脾亢</li><li>异位：肺、脑</li></ul><p>急性期为体液与细胞免疫混合；慢性与晚期属迟发型变态反应。</p>',
    sacute: '<h2>急性血吸虫病（p286）</h2><ul><li>7～9 月，初次重度感染，明确疫水接触</li><li>尾蚴性皮炎：蚤咬样红色皮损</li><li>发热：间歇或弛张，2～3 周，少寒战</li><li>过敏：荨麻疹、血管神经性水肿；<b>嗜酸性粒细胞显著增多</b></li><li>消化道：腹痛、腹泻，可有脓血</li><li>肝大压痛（左叶显著），半数脾大；咳嗽气喘</li></ul><div class="box tip"><b class="t">病例题（2025 两次考）</b>34 岁男性，发热 1 个月 + 疫水接触 + 肝脾大肝区触痛 + 嗜酸性粒细胞显著升高 → 急性血吸虫病；检查：粪检虫卵/毛蚴孵化、免疫学；鉴别：伤寒、败血症、粟粒性结核、肝脓肿；治疗：吡喹酮 120 mg/kg 6 日疗法。</div>',
    stypes: '<h2>慢性与晚期</h2><ul><li>慢性：无症状型；有症状型（肉芽肿肝病 + 结肠炎）</li><li>晚期四型：<b>巨脾型</b>（最常见）、<b>腹水型</b>（严重肝硬化标志）、<b>结肠肉芽肿型</b>（易癌变）、<b>侏儒型</b>（极少见，内分泌功能减退，智力多正常）</li><li>异位：肺型、脑型（局限性癫痫，顶叶结节）</li></ul>',
    sdx: '<h2>诊断与治疗</h2><ul><li>确诊：粪便虫卵或毛蚴孵化阳性；直肠黏膜活检</li><li>抗体（COPT、IHA、ELISA）不能区分既往与现症；循环抗原可判断现症和疗效</li><li><b>吡喹酮</b>：急性 120 mg/kg（儿童 140）6 天，前 2 天服一半；慢性 60 mg/kg 2 天；晚期 40～60 mg/kg</li><li>急性重症毒血症状明显者可短程加用激素</li></ul>'
  };
  var TABLE = '<h2>疟疾与血吸虫病对照</h2><div class="tw"><table><tr><th></th><th>疟疾</th><th>日本血吸虫病</th></tr><tr><td>病原</td><td>疟原虫（原虫）</td><td>日本血吸虫（吸虫，雌雄异体）</td></tr><tr><td>媒介/中间宿主</td><td>雌性按蚊</td><td>钉螺（唯一）</td></tr><tr><td>感染方式</td><td>蚊叮咬（子孢子）</td><td>接触疫水（尾蚴经皮肤）</td></tr><tr><td>致病</td><td>红细胞破裂 → 周期性发作</td><td>虫卵肉芽肿 → 肝纤维化</td></tr><tr><td>血象</td><td>贫血</td><td>嗜酸性粒细胞增多</td></tr><tr><td>确诊</td><td>血涂片找疟原虫</td><td>粪检虫卵、毛蚴孵化</td></tr><tr><td>首选药</td><td>青蒿素类（控制）+ 伯氨喹（根治）</td><td>吡喹酮</td></tr></table></div>';
  var ITEMS = [
    { id: 'mlife', name: '疟原虫生活史', short: '疟原虫生活史', group: '疟疾', cap: '按蚊叮咬注入子孢子 → 肝内期 → 红内期（破裂即发作）→ 配子体回到蚊体；休眠子致复发', tourMs: 9000, draw: dMlife },
    { id: 'mfever', name: '典型发作与周期', short: '发作周期', group: '疟疾', cap: '发冷 → 发热 → 出汗；间日疟 48 h、三日疟 72 h、恶性疟不规则', tourMs: 8500, draw: dMfever },
    { id: 'msevere', name: '重症疟疾、黑尿热、复发与再燃', short: '重症与黑尿热', group: '疟疾', cap: '脑型疟多由恶性疟；黑尿热 = 急性血管内溶血；复发靠休眠子（间日、卵形），再燃靠血内残虫', tourMs: 7500, draw: dMsevere },
    { id: 'mdrug', name: '抗疟药作用环节与诊断', short: '抗疟药', group: '疟疾', cap: '青蒿素、氯喹杀红内期控制发作；伯氨喹杀肝内期和配子体防复发防传播；血涂片是金标准', tourMs: 7000, draw: dMdrug },
    { id: 'slife', name: '日本血吸虫生活史', short: '血吸虫生活史', group: '血吸虫病', cap: '虫卵 → 毛蚴 → 钉螺 → 尾蚴 → 经皮肤侵入 → 肺 → 肝 → 肠系膜下静脉产卵；雌雄异体', tourMs: 9000, draw: dSlife },
    { id: 'sgran', name: '虫卵肉芽肿与肝纤维化', short: '虫卵肉芽肿', group: '血吸虫病', cap: '虫卵抗原致敏 → 肉芽肿（何博礼现象）→ 干线状肝纤维化、窦前门脉高压、巨脾', tourMs: 9500, draw: dSgran },
    { id: 'sacute', name: '急性血吸虫病', short: '急性', group: '血吸虫病', cap: '疫水接触 + 发热 + 肝大压痛 + 嗜酸性粒细胞显著增多；7–9 月初次重度感染', tourMs: 8500, draw: dSacute },
    { id: 'stypes', name: '慢性、晚期与异位血吸虫病', short: '慢性与晚期', group: '血吸虫病', cap: '晚期四型：巨脾型最常见、腹水型、结肠肉芽肿型（易癌变）、侏儒型；异位：肺、脑', tourMs: 7000, draw: dStypes },
    { id: 'sdx', name: '血吸虫病的诊断与吡喹酮', short: '诊断与治疗', group: '血吸虫病', cap: '粪检虫卵、毛蚴孵化确诊；吡喹酮急性 120 mg/kg 6 天、慢性 60 mg/kg 2 天', tourMs: 5500, draw: dSdx }
  ];
  ITEMS.forEach(function (it) { it.html = HTML[it.id]; });

  var QUIZ = [
    { q: '疟疾临床发作是由于', o: ['子孢子侵入肝细胞', '红细胞内裂殖体成熟、红细胞破裂释放裂殖子和代谢产物', '配子体形成', '迟发型子孢子激活', '蚊叮咬'], a: 1, why: '红细胞破裂释放裂殖子及代谢产物引起发作。', id: 'mlife' },
    { q: '间日疟复发的根源是', o: ['红内期残存疟原虫', '肝内迟发型子孢子（休眠子）', '配子体', '再次感染', '耐药'], a: 1, why: '只有间日疟、卵形疟有休眠子；再燃是血内残存疟原虫，4 种都可。', id: 'msevere' },
    { q: '恶性疟的发作特点是', o: ['每 48 小时 1 次', '每 72 小时 1 次', '36–48 小时，不规则，常无明显间歇', '只在夜间', '无发热'], a: 2, why: '恶性疟原虫发育先后不一，发作不规则；最易引起重症（脑型疟）。', id: 'mfever' },
    { q: '黑尿热的本质是', o: ['肾小球肾炎', '急性血管内溶血', '肝衰竭', '横纹肌溶解', 'DIC'], a: 1, why: '大量红细胞在血管内裂解 → 酱油色尿、贫血、黄疸、急性肾衰竭；可由伯氨喹诱发（G6PD 缺乏）。', id: 'msevere' },
    { q: '防止间日疟复发和传播的药物是', o: ['氯喹', '青蒿素', '伯氨喹', '奎宁', '乙胺嘧啶'], a: 2, why: '伯氨喹杀肝内期和配子体；对红内期几乎无作用；用前查 G6PD，孕妇禁用。', id: 'mdrug' },
    { q: '非洲归国人员恶性疟，控制发作首选', o: ['氯喹', '青蒿素类（ACT）', '伯氨喹', '奎宁', '甲硝唑'], a: 1, why: '大部分恶性疟原虫对氯喹耐药；重症用青蒿琥酯注射。', id: 'mdrug' },
    { q: '疟疾诊断的金标准是', o: ['血培养', '外周血厚、薄涂片镜检找疟原虫', '肥达试验', '血清抗体', '骨髓培养'], a: 1, why: '骨髓涂片阳性率稍高；另有 RDT 和 PCR。', id: 'mdrug' },
    { q: '关于日本血吸虫，错误的是', o: ['雌雄同体', '钉螺是唯一中间宿主', '感染阶段是尾蚴', '主要致病阶段是虫卵', '寄生于门静脉系统'], a: 0, why: '原题陷阱：日本血吸虫是雌雄异体。', id: 'slife', src: '2024-01 仁济原题' },
    { q: '血吸虫病的主要病理损害由什么引起', o: ['尾蚴', '童虫', '成虫', '虫卵', '毛蚴'], a: 3, why: '虫卵肉芽肿和纤维化是主要病理损害。', id: 'sgran' },
    { q: '晚期血吸虫病肝脏的典型病变是', o: ['小结节性肝硬化', '干线状纤维化', '脂肪肝', '肝脓肿', '胆汁性肝硬化'], a: 1, why: '虫卵结节纤维化在门静脉周围形成干线状纤维化，窦前性门脉高压。', id: 'sgran' },
    { q: '急性血吸虫病最有诊断参考价值的血象改变是', o: ['白细胞减少', '嗜酸性粒细胞显著增多', '淋巴细胞增多', '血小板减少', '单核细胞增多'], a: 1, why: '多 20%–40%，可达 90% 以上；伤寒恰恰相反（嗜酸性粒细胞减少或消失）。', id: 'sacute' },
    { q: '晚期血吸虫病最常见的类型是', o: ['腹水型', '巨脾型', '结肠肉芽肿型', '侏儒型', '脑型'], a: 1, why: '巨脾型占绝大多数；腹水型是严重肝硬化标志；结肠肉芽肿型易癌变。', id: 'stypes' },
    { q: '血吸虫病确诊的直接依据是', o: ['环卵沉淀试验阳性', '粪便检出虫卵或孵出毛蚴', '嗜酸性粒细胞增多', '肝脾大', 'B 超网络样改变'], a: 1, why: '抗体检测治愈后长期阳性，不能区分既往与现症。', id: 'sdx' },
    { q: '治疗血吸虫病的首选药物是', o: ['阿苯达唑', '吡喹酮', '甲硝唑', '氯喹', '乙胺嗪'], a: 1, why: '急性 120 mg/kg 6 天分服；慢性 60 mg/kg 2 天。', id: 'sdx' }
  ];

  K.page({
    title: '疟疾与血吸虫病图解',
    sub: '疟原虫生活史与发作周期，重症疟疾、黑尿热、复发与再燃，抗疟药作用环节；血吸虫生活史与钉螺，虫卵肉芽肿，急性、慢性与晚期，吡喹酮',
    items: ITEMS, quiz: QUIZ, table: TABLE, tableName: '两病对照'
  });
})();
