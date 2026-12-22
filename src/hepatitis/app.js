/* 病毒性肝炎图解：按人卫《传染病学》第 10 版第三章第一节（p26–50）整理 */
(function () {
  'use strict';
  var Sh = window.Shell, S = Sh.S, T = Sh.T, K = window.Kit, C = K.C;
  function arc(cx, cy, r, a0, a1) {
    var p0 = [cx + r * Math.cos(a0), cy + r * Math.sin(a0)], p1 = [cx + r * Math.cos(a1), cy + r * Math.sin(a1)];
    return 'M' + p0[0].toFixed(1) + ',' + p0[1].toFixed(1) + ' A' + r + ',' + r + ' 0 ' + (a1 - a0 > Math.PI ? 1 : 0) + ' 1 ' + p1[0].toFixed(1) + ',' + p1[1].toFixed(1);
  }
  var D2R = Math.PI / 180;

  /* ---------- 1 五型肝炎对比 ---------- */
  function dFive(g, q) {
    K.title(g, '五型肝炎：两条路传播，三种会慢性化', '第 10 版 p26–31');
    var gr = K.grid(g, {
      x: 24, y: 56, cols: [96, 160, 190, 160, 150, 156], rh: 62, hh: 40, size: 13,
      head: ['', '甲型 HAV', '乙型 HBV', '丙型 HCV', '丁型 HDV', '戊型 HEV'],
      rows: [
        ['病毒', 'RNA', 'DNA（cccDNA 难清除）', 'RNA，易变异', '缺陷 RNA 病毒，需 HBsAg 包装', 'RNA'],
        ['传播', '粪-口', '血液、母婴、性接触', '血液为主', '同乙型', '粪-口（水型暴发）'],
        ['慢性化', '不慢性化', '会；感染年龄越小越易', '最易慢性化', '重叠感染约 70% 转慢性', '多为急性经过'],
        ['特点', '预后好，病死率约 0.01%', '无症状携带多', '多无症状，ALT 轻中度↑', '同时感染或重叠感染', '孕晚期病死率 10%–40%'],
        ['预防/治疗', '甲肝疫苗', '乙肝疫苗 + HBIG；NAs、干扰素', '无疫苗；DAA 可治愈', '接种乙肝疫苗即可预防', '戊肝疫苗（我国 2012）']
      ],
      hcolor: function (ci) { return ['', 'var(--ok)', 'var(--lesion)', 'var(--cn)', 'var(--sym)', 'var(--stt)'][ci] || null; },
      color: function (ri, ci, t) { return ri === 2 && /会|最易|70%/.test(t) ? 'var(--lesion)' : null; }
    });
    gr.rows.forEach(function (r, i) { q.show(r, 300 + i * 600); });
    gr.cols.forEach(function (c, i) { if (i) q.show(c, 300); });
    var b1 = K.pill(g, 24 + 96 + 80, 430, '粪-口：甲、戊（急性，不慢性化）', { color: C.green, anchor: 'middle', size: 13.5 });
    var b2 = K.pill(g, 24 + 96 + 160 + 190 + 80, 430, '血液：乙、丙、丁（可慢性化）', { color: C.red, anchor: 'middle', size: 13.5 });
    var tip = K.card(g, 24, 452, 912, 0, null, '急性乙肝 60%–90% 可完全康复，10%–40% 转为慢性或病毒携带；急性丙肝易转慢性；丁肝重叠 HBV 感染约 70% 转慢性；戊肝病情较甲肝重（病死率 1%–5%），老年和孕妇更重', { color: C.purple, size: 13.5 });
    q.show(b1, 3800); q.show(b2, 4400); q.show(tip.g, 5200);
    var cols = [1, 2, 3, 4, 5];
    q.tick = function (t) { var k = Math.floor(Math.max(0, t - 6000) / 1200); gr.hlCol(t > 6000 && k < 5 ? cols[k] : -1); };
  }

  /* ---------- 2 HBV 基因组与 Dane 颗粒 ---------- */
  function dHbv(g, q) {
    K.title(g, 'HBV：四个开放读码框，翻译出“两对半”', '第 10 版 p27–28');
    var cx = 220, cy = 290, G = S('g', null, g);
    S('circle', { cx: cx, cy: cy, r: 118, fill: 'none', stroke: 'var(--line)', 'stroke-width': 1 }, G);
    S('circle', { cx: cx, cy: cy, r: 104, fill: 'none', stroke: 'var(--mut)', 'stroke-width': 2.5 }, G);
    S('path', { d: arc(cx, cy, 96, 20 * D2R, 300 * D2R), fill: 'none', stroke: 'var(--mut)', 'stroke-width': 2.5, 'stroke-dasharray': '1 0' }, G);
    K.text(G, cx, cy - 6, 'HBV DNA', { size: 15, bold: true, anchor: 'middle' });
    K.text(G, cx, cy + 14, '部分双链环状', { size: 12.5, anchor: 'middle', cls: 't-mut' });
    var ORF = [
      ['P 区', 130, 70, 418, C.purple, 'DNA 聚合酶（反转录酶）'],
      ['S 区', 146, 120, 250, C.blue, '前 S1 + 前 S2 + S → HBsAg（大、中、小蛋白）'],
      ['C 区', 146, 260, 330, C.green, '前 C + C → HBeAg；C → HBcAg'],
      ['X 区', 146, 340, 380, C.amber, 'HBxAg，与肝癌发生有关']
    ];
    var arcs = ORF.map(function (o, i) {
      var AG = S('g', null, g), r = o[1], a0 = o[2] * D2R, a1 = o[3] * D2R;
      var p = S('path', { d: arc(cx, cy, r, a0, a1), fill: 'none', stroke: o[4], 'stroke-width': i === 0 ? 10 : 12, 'stroke-linecap': 'round', opacity: 0.85 }, AG);
      var am = (a0 + a1) / 2, lr = r + (i === 0 ? 0 : 22), lx = cx + lr * Math.cos(am), ly = cy + lr * Math.sin(am);
      if (i === 0) { lx = cx + 118; ly = cy + 118; }
      K.text(AG, lx, ly + 5, o[0], { size: 14, bold: true, color: o[4], anchor: 'middle', cls: 'halo' });
      return AG;
    });
    arcs.forEach(function (a, i) { q.show(a, 400 + i * 900); });
    var lst = S('g', null, g);
    ORF.forEach(function (o, i) { K.text(lst, 30, 448 + i * 22, o[0] + '：' + o[5], { size: 13, color: o[4], bold: i === 2 }); });
    q.show(lst, 3800);
    // Dane 颗粒
    var dx = 640, dy = 210, D = S('g', null, g);
    for (var k = 0; k < 24; k++) { var a = k / 24 * 6.283; S('line', { x1: dx + Math.cos(a) * 86, y1: dy + Math.sin(a) * 86, x2: dx + Math.cos(a) * 96, y2: dy + Math.sin(a) * 96, stroke: C.blue, 'stroke-width': 3 }, D); }
    S('circle', { cx: dx, cy: dy, r: 86, fill: K.mix('var(--stt)', 12), stroke: C.blue, 'stroke-width': 3 }, D);
    var hex = []; for (k = 0; k < 6; k++) { var b = k / 6 * 6.283 + Math.PI / 6; hex.push([dx + Math.cos(b) * 56, dy + Math.sin(b) * 56]); }
    S('path', { d: 'M' + hex.map(function (p) { return p[0].toFixed(1) + ',' + p[1].toFixed(1); }).join(' L') + ' Z', fill: K.mix('var(--ok)', 18), stroke: C.green, 'stroke-width': 3 }, D);
    S('path', { d: arc(dx, dy, 26, 20 * D2R, 330 * D2R), fill: 'none', stroke: 'var(--ink)', 'stroke-width': 2.5 }, D);
    S('circle', { cx: dx + 24, cy: dy + 10, r: 6, fill: C.purple }, D);
    K.text(D, dx, dy - 108, 'Dane 颗粒（完整的 HBV）', { size: 15, bold: true, anchor: 'middle' });
    var lb = [[dx + 104, dy - 60, '包膜：HBsAg', C.blue], [dx + 104, dy - 30, '核心：HBcAg', C.green], [dx + 104, dy + 0, '内含 DNA + DNA 聚合酶', 'var(--ink)']];
    lb.forEach(function (l) { K.text(D, l[0], l[1], l[2], { size: 13.5, bold: true, color: l[3] }); });
    var e = S('g', null, g);
    for (k = 0; k < 7; k++) S('circle', { cx: 760 + (k * 23) % 90, cy: 250 + (k * 17) % 46, r: 4, fill: C.green, 'fill-opacity': .6 }, e);
    K.text(e, 744, 318, 'HBeAg：可溶性，分泌入血', { size: 13, color: C.green, bold: true });
    q.show(D, 4400); q.show(e, 5200);
    var cc = K.card(g, 470, 352, 466, 0, '为什么乙肝难根治', ['HBV DNA 进入肝细胞核，补齐缺口形成 cccDNA（共价闭合环状 DNA）', 'cccDNA 是病毒复制的原始模板，难以彻底清除，是慢性化的重要机制', '经肝细胞膜上的 NTCP 受体进入肝细胞'], { color: C.red, size: 13.5, gap: 4 });
    q.show(cc.g, 6200);
  }

  /* ---------- 3 两对半 ---------- */
  var PAT = [
    ['+', '−', '+', '−', '+', '“大三阳”：复制活跃，传染性强'],
    ['+', '−', '−', '+', '+', '“小三阳”：复制较弱，查 HBV DNA（前 C 区变异可仍复制）'],
    ['+', '−', '−', '−', '+', '急性或慢性 HBV 感染'],
    ['−', '+', '−', '+', '+', '既往感染已恢复，有免疫力'],
    ['−', '+', '−', '−', '−', '接种疫苗后或既往感染，有免疫力'],
    ['−', '−', '−', '−', '+', '既往感染，或急性感染窗口期（查抗-HBc IgM）'],
    ['−', '−', '−', '−', '−', '未感染，易感者 → 接种疫苗']
  ];
  function dMarkers(g, q) {
    K.title(g, '“两对半”怎么读', '第 10 版 p28–29');
    var gr = K.grid(g, {
      x: 24, y: 56, cols: [80, 80, 80, 80, 80, 412], rh: 42, hh: 40, size: 14,
      head: ['HBsAg', '抗-HBs', 'HBeAg', '抗-HBe', '抗-HBc', '意义'], center0: true,
      rows: PAT,
      color: function (ri, ci, t) { return ci < 5 ? (t === '+' ? 'var(--lesion)' : 'var(--mut)') : null; },
      boldCell: function (ri, ci, t) { return ci < 5 && t === '+'; }
    });
    gr.rows.forEach(function (r, i) { q.show(r, 300 + i * 500); });
    gr.cols.forEach(function (c) { q.show(c, 300); });
    var notes = [
      ['HBsAg', '感染的标志；本身只有抗原性，无传染性', C.red],
      ['抗-HBs', '唯一的保护性抗体', C.green],
      ['HBeAg', '复制活跃、传染性强', C.red],
      ['抗-HBc IgM', '急性期或慢性肝炎急性发作；IgG 可终身存在', C.purple],
      ['HBV DNA', '病毒复制最直接、最可靠的指标', C.blue]
    ];
    var NG = S('g', null, g);
    notes.forEach(function (n, i) { var y = 413 + i * 25; K.text(NG, 30, y, n[0], { size: 14, bold: true, color: n[2] }); K.text(NG, 150, y, n[1], { size: 14 }); });
    q.show(NG, 4200);
    var hl = K.card(g, 600, 404, 336, 0, null, 'HBcAg 主要在 Dane 颗粒核心和肝细胞核内，血中游离极少，故常规不测；测的是抗-HBc', { color: C.amber, size: 13 });
    q.show(hl.g, 5000);
    q.tick = function (t) { var k = Math.floor(Math.max(0, t - 5600) / 1000); gr.hlRow(t > 5600 && k < PAT.length ? k : -1); };
  }

  /* ---------- 4 慢性 HBV 感染自然史 ---------- */
  function dNat(g, q) {
    K.title(g, '慢性 HBV 感染自然史：四期', '表 3-1');
    var ch = K.chart(g, {
      x: 70, y: 92, w: 640, h: 250, x0: 0, x1: 40, y0: 0, y1: 10, noY: false,
      bands: [{ from: 0, to: 12, label: '免疫耐受期', color: C.blue }, { from: 12, to: 22, label: '免疫清除期', color: C.red }, { from: 22, to: 32, label: '免疫控制期', color: C.green }, { from: 32, to: 40, label: '再活动期', color: C.amber }],
      xticks: [[0, '感染'], [10, '10 年'], [20, '20'], [30, '30'], [40, '40 年']],
      series: [
        { pts: [[0, 9.2], [10, 9.0], [13, 8.4], [16, 7.4], [19, 5.8], [22, 3.2], [24, 1.2], [28, 0.8], [32, 1.0], [34, 4.5], [37, 5.2], [40, 5.0]], color: C.purple, width: 3.2, label: 'HBV DNA', lpos: [2, 9.6] },
        { pts: [[0, 1.2], [11, 1.2], [13, 4.8], [14.5, 2.6], [16, 6.0], [17.5, 3.2], [19, 5.4], [21, 2.0], [22, 1.2], [32, 1.2], [33.5, 4.6], [35, 2.6], [36.5, 5.2], [38, 3.0], [40, 4.4]], color: C.red, width: 2.6, k: 0.6, label: 'ALT', lpos: [14.6, 6.5] }
      ]
    });
    var he = S('g', null, g), hx1 = ch.X(0), hx2 = ch.X(22), hx3 = ch.X(40);
    S('rect', { x: hx1, y: 372, width: hx2 - hx1, height: 22, rx: 6, fill: C.red, 'fill-opacity': .25, stroke: C.red }, he);
    K.text(he, (hx1 + hx2) / 2, 388, 'HBeAg 阳性', { size: 13, bold: true, color: C.red, anchor: 'middle' });
    S('rect', { x: hx2, y: 372, width: hx3 - hx2, height: 22, rx: 6, fill: C.green, 'fill-opacity': .2, stroke: C.green }, he);
    K.text(he, (hx2 + hx3) / 2, 388, 'HBeAg 阴性（抗-HBe 阳性）', { size: 13, bold: true, color: C.green, anchor: 'middle' });
    K.text(he, hx2, 412, '↑ HBeAg 血清学转换', { size: 12, anchor: 'middle', cls: 't-mut' });
    q.show(he, 3000);
    var PH = [
      ['免疫耐受期', C.blue, 'HBeAg 阳性慢性 HBV 感染', ['HBV DNA 很高（>2×10⁶ IU/ml）', 'HBsAg 高', 'ALT 正常', '肝组织无明显炎症坏死']],
      ['免疫清除期', C.red, 'HBeAg 阳性 CHB', ['HBV DNA、HBsAg、HBeAg 阳性', 'ALT 持续或反复升高', '明显炎症坏死和/或纤维化']],
      ['免疫控制期', C.green, 'HBeAg 阴性慢性 HBV 感染', ['HBsAg 低（<1×10³ IU/ml）', 'HBV DNA 检测不到或低', 'ALT 正常；可持续终身']],
      ['再活动期', C.amber, 'HBeAg 阴性 CHB', ['HBeAg 阴性，HBV DNA 再升高', 'ALT 持续或反复异常', '明显炎症坏死和/或纤维化']]
    ];
    var card = S('g', null, g), cur = -1;
    var foot = K.text(g, 70, 446, '示意图，时间长短因人而异。青少年或成年期感染 HBV 多无免疫耐受期，直接进入免疫清除期；并非所有感染者都经过四期', { size: 13, cls: 't-mut' });
    q.show(foot, 6000);
    q.tick = function (t) {
      var v = ch.to(t / 9000 * 40), k = ch.band(v);
      if (t > 9500) { ch.full(); k = 1; }
      if (k !== cur && k >= 0) { cur = k; card.innerHTML = ''; var P = PH[k]; K.card(card, 728, 86, 210, 0, P[0], [P[2]].concat(P[3]), { color: P[1], size: 13, gap: 5 }); }
    };
  }

  /* ---------- 5 急性黄疸型肝炎 ---------- */
  function dAcute(g, q) {
    K.title(g, '急性黄疸型肝炎：三期', '第 10 版 p36');
    var ch = K.chart(g, {
      x: 70, y: 96, w: 520, h: 230, x0: 0, x1: 14, y0: 0, y1: 10, noY: true,
      bands: [{ from: 0, to: 1, label: '黄疸前期', color: C.amber, size: 12 }, { from: 1, to: 6, label: '黄疸期 2–6 周', color: C.yellow }, { from: 6, to: 14, label: '恢复期 1–2 个月', color: C.green }],
      xticks: [[0, '起病'], [1, '1 周'], [4, '4'], [6, '6'], [10, '10'], [14, '14 周']],
      series: [
        { pts: [[0, 2], [0.6, 7.5], [1.2, 9.2], [2, 8.2], [3, 6.2], [4.5, 4], [6, 2.4], [8, 1.4], [11, 1.0], [14, 0.9]], color: C.red, width: 3.2, label: 'ALT', lpos: [1.35, 9.5] },
        { pts: [[0, 0.4], [0.8, 1.2], [1.5, 4.5], [2.5, 7.2], [3.2, 7.4], [4.5, 5.0], [6, 2.4], [8, 1.0], [11, 0.6], [14, 0.5]], color: C.yellow, width: 3.2, label: '胆红素', lpos: [3.2, 7.9] }
      ]
    });
    var P = K.person(g, 790, 70, 1.05, {});
    var pl = K.text(g, 790, 452, '', { size: 14, bold: true, anchor: 'middle' });
    var PH = [['黄疸前期 5–7 天', C.amber, '乏力、食欲缺乏、恶心、厌油、腹胀、尿色加深；甲、戊型起病急，约 80% 发热；ALT、AST 升高'], ['黄疸期 2–6 周', C.yellow, '尿黄加深，巩膜和皮肤黄染，1–3 周达高峰；可有一过性粪色变浅、皮肤瘙痒（梗阻性黄疸表现）；肝大、压痛叩痛'], ['恢复期 1–2 个月', C.green, '黄疸消退，肝脾回缩，肝功能恢复；总病程 2–4 个月']];
    var card = S('g', null, g), cur = -1;
    var note = K.text(g, 70, 380, '无黄疸型比黄疸型多见，症状轻，病程多在 3 个月内；急性丙肝无黄疸型占 2/3 以上', { size: 13, cls: 't-mut' });
    q.show(note, 5200);
    q.tick = function (t) {
      var v = ch.to(t / 8000 * 14), k = v < 1 ? 0 : v < 6 ? 1 : 2;
      if (t > 8500) { ch.full(); k = 1; }
      if (k !== cur) {
        cur = k; card.innerHTML = '';
        K.card(card, 70, 404, 560, 0, PH[k][0], PH[k][2], { color: PH[k][1], size: 13.5 });
        P.jaundice(k === 1, 500); pl.textContent = k === 1 ? '巩膜、皮肤黄染' : ''; pl.style.fill = C.yellow;
      }
    };
  }

  /* ---------- 6 肝衰竭 ---------- */
  function dFail(g, q) {
    K.title(g, '肝衰竭：四类与三期', '第 10 版 p37');
    var tl = S('g', null, g), X = 40, Y = 86, sx = function (w) { return X + w / 26 * 520; };
    S('line', { x1: X, y1: Y + 44, x2: X + 540, y2: Y + 44, stroke: 'var(--mut)', 'stroke-width': 1.5 }, tl);
    [[0, '发病'], [2, '2 周'], [26, '26 周']].forEach(function (m) { S('line', { x1: sx(m[0]), y1: Y + 38, x2: sx(m[0]), y2: Y + 50, stroke: 'var(--mut)' }, tl); K.text(tl, sx(m[0]), Y + 66, m[1], { size: 12.5, anchor: 'middle', cls: 't-mut' }); });
    var a1 = S('rect', { x: sx(0), y: Y + 6, width: sx(2) - sx(0), height: 30, rx: 6, fill: C.red, 'fill-opacity': .35, stroke: C.red }, tl);
    K.text(tl, sx(0) + 6, Y, '急性 ALF：2 周内出现Ⅱ度以上肝性脑病', { size: 13, bold: true, color: C.red });
    S('rect', { x: sx(2), y: Y + 6, width: sx(26) - sx(2), height: 30, rx: 6, fill: C.amber, 'fill-opacity': .3, stroke: C.amber }, tl);
    K.text(tl, sx(9), Y + 26, '亚急性 SALF：15 天–26 周出现肝衰竭', { size: 13, bold: true, color: C.amber });
    q.show(tl, 300);
    var c1 = K.card(g, 40, 170, 266, 0, '慢加急性 ACLF', '在慢性肝病基础上出现急性或亚急性肝功能失代偿', { color: C.purple, size: 13.5 });
    var c2 = K.card(g, 318, 170, 262, 0, '慢性 CLF', '在肝硬化基础上肝功能进行性减退：腹水、门静脉高压、凝血障碍、肝性脑病', { color: C.mut, size: 13.5 });
    q.show(c1.g, 1400); q.show(c2.g, 2000);
    var crit = K.card(g, 40, 300, 540, 0, '肝衰竭综合征', ['极度乏力，严重消化道症状', '黄疸进行性加深：总胆红素 ≥10 倍正常上限或每天上升 ≥17.1 μmol/L', '明显出血倾向：PTA ≤40% 或 INR ≥1.5', '肝性脑病（扑翼样震颤）、腹水、肝浊音界进行性缩小、肝臭', '胆酶分离、血氨升高；可出现肝肾综合征'], { color: C.red, size: 13.5, gap: 4 });
    q.show(crit.g, 2800);
    // 胆酶分离
    var ch = K.chart(g, { x: 640, y: 96, w: 290, h: 150, x0: 0, x1: 10, y0: 0, y1: 10, noY: true, xticks: [[0, '早'], [10, '晚']],
      series: [{ pts: [[0, 8.5], [3, 9], [6, 5], [10, 2]], color: C.red, width: 3, label: 'ALT ↓', lpos: [7.4, 5.2] }, { pts: [[0, 2], [3, 4], [6, 6.8], [10, 9.2]], color: C.yellow, width: 3, label: '胆红素 ↑', lpos: [5.0, 8.6] }] });
    var ct = K.text(g, 785, 82, '胆酶分离：预后差的信号', { size: 14, bold: true, anchor: 'middle', color: C.red });
    q.show(ct, 3800);
    // PTA 分期
    var st = [['早期', '30% < PTA ≤ 40%', '未出现肝性脑病或明显腹水', C.amber], ['中期', '20% < PTA ≤ 30%', 'Ⅱ度以下肝性脑病和/或明显腹水', C.red], ['晚期', 'PTA ≤ 20%', 'Ⅲ度以上肝性脑病或难治性并发症', C.deep]];
    var y = 286;
    st.forEach(function (s, i) {
      var c = K.card(g, 640, y, 296, 0, s[0] + '　' + s[1], s[2], { color: s[3], size: 13 }); q.show(c.g, 4600 + i * 900); y = c.bottom + 8;
    });
    q.tick = function (t) { ch.to(Math.max(0, (t - 3800) / 2500 * 10), false); };
  }

  /* ---------- 7 抗病毒治疗 ---------- */
  function dTx(g, q) {
    K.title(g, '慢性乙肝什么时候抗病毒、用什么', '第 10 版 p44–46');
    var b0 = K.box(g, 24, 64, 260, 52, '肝硬化（代偿或失代偿）', { color: C.red, size: 15 });
    var b0r = K.box(g, 330, 64, 300, 52, '不论 ALT、HBV DNA、HBeAg → 治疗', { color: C.red, size: 14, bold: false });
    var b1 = K.box(g, 24, 140, 260, 52, 'HBV DNA 阳性 + ALT 持续异常', { color: C.amber, size: 14.5 });
    var b1r = K.box(g, 330, 140, 300, 52, '排除其他原因 → 治疗', { color: C.amber, size: 14, bold: false });
    var b2 = K.box(g, 24, 216, 260, 120, 'HBV DNA 阳性\n不论 ALT 高低，\n符合任一条', { color: C.blue, size: 14.5, sub: true });
    var b2r = K.card(g, 330, 216, 300, 0, null, ['肝硬化或肝癌家族史', '年龄 >30 岁', '明显炎症（G≥2）或纤维化（F≥2）', 'HBV 相关肝外表现'], { color: C.blue, size: 13.5, gap: 3 });
    [[b0, b0r], [b1, b1r], [b2, b2r.g]].forEach(function (p, i) { q.show(p[0], 300 + i * 1300); q.show(K.arrow(g, 288, p[0].cy, 326, p[0].cy, { color: 'var(--mut)' }), 700 + i * 1300); q.show(p[1], 800 + i * 1300); });
    var gr = K.grid(g, {
      x: 24, y: 354, cols: [130, 400, 382], rh: 30, hh: 32, size: 13,
      head: ['', '核苷（酸）类似物 NAs', '聚乙二醇干扰素-α'],
      rows: [['药物', '一线：恩替卡韦（0.5 mg 空腹）、TDF、TAF', 'Peg-IFN-α 皮下注射'], ['机制', '直接抑制 HBV DNA 聚合酶', '抗病毒 + 免疫调节'], ['疗程', '不固定，需长期服药', '有限疗程 48–96 周'], ['特点', '抑制 HBV DNA 强，耐受好', '抑制 HBsAg 较明显，不良反应常见']],
      hcolor: function (ci) { return ci === 1 ? 'var(--stt)' : ci === 2 ? 'var(--cn)' : null; }
    });
    q.show(gr.g, 4600);
    var side = K.card(g, 650, 64, 286, 0, '另外三条', ['丙肝：HCV RNA 阳性即治疗；DAA 治疗结束后 12 周持续病毒学应答（SVR12）≈ 临床治愈', '急性肝炎一般不抗病毒，急性丙肝例外', '失代偿期乙肝肝硬化：用 NAs，不用干扰素'], { color: C.purple, size: 13.5, gap: 6 });
    q.show(side.g, 3600);
  }

  /* ---------- 8 预防：疫苗与母婴阻断 ---------- */
  function dPrev(g, q) {
    K.title(g, '预防：乙肝疫苗是最关键的措施', '第 10 版 p49');
    var X = 60, W = 840, Y = 160, sx = function (m) { return X + (m + 4) / 10.5 * W; };
    var axis = S('g', null, g);
    S('line', { x1: X, y1: Y, x2: X + W, y2: Y, stroke: 'var(--mut)', 'stroke-width': 2 }, axis);
    [[-4, '孕 24–28 周'], [0, '出生'], [1, '1 月龄'], [6, '6 月龄']].forEach(function (m) { S('circle', { cx: sx(m[0]), cy: Y, r: 6, fill: 'var(--pan)', stroke: 'var(--mut)', 'stroke-width': 2 }, axis); K.text(axis, sx(m[0]), Y + 28, m[1], { size: 13.5, anchor: 'middle', bold: true }); });
    q.show(axis, 200);
    var ev = [
      [-4, '母亲 HBV DNA >2×10⁶ IU/ml：知情同意后服 TDF 或 LdT，产后评估停药，可母乳喂养', C.purple, -1],
      [0, '12 小时内尽早：HBIG 100 IU + 第 1 剂乙肝疫苗', C.red, 1],
      [1, '第 2 剂', C.blue, -1],
      [6, '第 3 剂；全程完成保护率 95% 以上', C.green, 1]
    ];
    ev.forEach(function (e, i) {
      var G = S('g', null, g), x = sx(e[0]), up = e[3] < 0;
      var w = i === 0 ? 300 : i === 1 ? 260 : 210, bx = Math.min(X + W - w, Math.max(X - 30, x - w / 2));
      var c = K.card(G, bx, up ? 52 : Y + 62, w, 0, null, e[1], { color: e[2], size: 13 });
      S('line', { x1: x, y1: up ? c.bottom : Y + 40, x2: x, y2: up ? Y - 8 : Y + 62, stroke: e[2], 'stroke-width': 2 }, G);
      q.show(G, 900 + i * 1200);
    });
    var cs = [
      K.card(g, 24, 300, 296, 0, '乙肝疫苗', ['基因工程疫苗 0、1、6 个月，每次 10–20 μg', '抗-HBs 阳转率 90% 以上', '新生儿普种；医务人员等高危人群'], { color: C.blue, size: 13.5, gap: 4 }),
      K.card(g, 332, 300, 296, 0, 'HBIG（被动免疫）', ['用于 HBV 感染母亲的新生儿和暴露后的易感者', '暴露后尽早注射，保护期约 3 个月'], { color: C.red, size: 13.5, gap: 4 }),
      K.card(g, 640, 300, 296, 0, '甲肝、戊肝', ['粪-口传播：管好水源、粪便、饮食', '甲肝灭活/减毒疫苗', '戊肝疫苗：16 岁及以上，0、1、6 个月三针'], { color: C.green, size: 13.5, gap: 4 })
    ];
    K.equalize(cs);
    cs.forEach(function (c, i) { q.show(c.g, 5800 + i * 700); });
    var nb = K.text(g, 24, 520, 'HBV 标志阳性者不能献血、捐器官和精子；有生育要求者尽量孕前治疗，意外怀孕：用干扰素者终止妊娠，用 NAs 者换 TDF 或 LdT', { size: 12.5, cls: 't-mut' });
    q.show(nb, 8000);
  }

  var HTML = {
    five: '<h2>五型肝炎对比</h2><div class="tw"><table><tr><th></th><th>甲</th><th>乙</th><th>丙</th><th>丁</th><th>戊</th></tr><tr><td>核酸</td><td>RNA</td><td>DNA</td><td>RNA</td><td>RNA（缺陷）</td><td>RNA</td></tr><tr><td>传播</td><td>粪-口</td><td>血液、母婴、性</td><td>血液为主</td><td>同乙型</td><td>粪-口</td></tr><tr><td>慢性化</td><td>无</td><td>有</td><td>易</td><td>重叠感染约 70%</td><td>多急性</td></tr><tr><td>预防</td><td>疫苗</td><td>疫苗 + HBIG</td><td>无疫苗</td><td>乙肝疫苗</td><td>疫苗（≥16 岁）</td></tr></table></div><ul><li>急性乙肝：60%～90% 完全康复，10%～40% 转慢性或携带</li><li>丁型：同时感染（coinfection）或重叠感染（superinfection），需 HBsAg 包装</li><li>戊型：病情较甲型重，病死率 1%～5%；<b>妊娠晚期合并戊肝病死率 10%～40%</b>；老年人急性肝炎以戊型较多</li><li>丙型：无疫苗，DAA 可治愈；急性丙肝 HCV RNA 阳性即开始抗病毒</li></ul>',
    hbv: '<h2>HBV 基因组与抗原</h2><ul><li>部分双链环状 DNA，4 个开放读码框：<b>S 区</b>（前 S1、前 S2、S → HBsAg）、<b>C 区</b>（前 C + C → HBeAg；C → HBcAg）、<b>P 区</b>（DNA 聚合酶）、<b>X 区</b>（HBxAg）</li><li>Dane 颗粒 = 完整病毒：包膜 HBsAg，核心 HBcAg，内含 DNA 和 DNA 聚合酶</li><li>经肝细胞膜 NTCP 受体进入肝细胞，在核内形成 <b>cccDNA</b>，是复制原始模板，难以清除 → 慢性化</li><li>前 C 区突变可致 HBeAg 阴性而病毒仍复制；S 区突变可致 HBsAg 阴性乙肝</li></ul><div class="box tip"><b class="t">原题</b>HBcAg 由 C 区编码；HBsAg 由 S 区编码；HBeAg 由前 C + C 区编码；P 区编码 DNA 聚合酶。</div>',
    markers: '<h2>乙肝血清标志物</h2><ul><li><b>HBsAg</b>：感染后 1～12 周出现；本身只有抗原性，无传染性</li><li><b>抗-HBs</b>：唯一保护性抗体；疫苗接种后或感染恢复</li><li><b>HBeAg</b>：复制活跃、传染性强（高感染低应答）</li><li><b>抗-HBe</b>：复制减弱，但前 C 区变异者仍可复制</li><li><b>抗-HBc IgM</b>：急性期或慢性肝炎急性发作；<b>抗-HBc IgG</b>：既往感染，可终身</li><li><b>HBV DNA</b>：复制最直接、最可靠的指标</li></ul><div class="tw"><table><tr><th>模式</th><th>意义</th></tr><tr><td>HBsAg、HBeAg、抗-HBc 阳性</td><td>“大三阳”，复制活跃</td></tr><tr><td>HBsAg、抗-HBe、抗-HBc 阳性</td><td>“小三阳”，查 HBV DNA</td></tr><tr><td>仅抗-HBs 阳性</td><td>疫苗接种后或既往感染</td></tr><tr><td>抗-HBs、抗-HBe、抗-HBc 阳性</td><td>既往感染恢复</td></tr><tr><td>仅抗-HBc 阳性</td><td>既往感染或窗口期</td></tr></table></div>',
    nat: '<h2>慢性 HBV 感染自然史（表 3-1）</h2><div class="tw"><table><tr><th>分期</th><th>临床诊断</th><th>HBeAg</th><th>HBV DNA</th><th>ALT</th><th>肝组织</th></tr><tr><td>免疫耐受期</td><td>HBeAg 阳性慢性 HBV 感染</td><td>+</td><td>&gt;2×10⁶ IU/ml</td><td>正常</td><td>无明显炎症</td></tr><tr><td>免疫清除期</td><td>HBeAg 阳性 CHB</td><td>+</td><td>+</td><td>持续或反复↑</td><td>明显炎症/纤维化</td></tr><tr><td>免疫控制期</td><td>HBeAg 阴性慢性 HBV 感染</td><td>−</td><td>−/低</td><td>正常</td><td>无或轻度炎症</td></tr><tr><td>再活动期</td><td>HBeAg 阴性 CHB</td><td>−</td><td>+</td><td>持续或反复↑</td><td>明显炎症/纤维化</td></tr></table></div><p>青少年或成年期感染多无免疫耐受期而直接进入免疫清除期。肝细胞损伤主要由机体免疫应答（尤其细胞免疫）引起。</p>',
    acute: '<h2>急性黄疸型肝炎</h2><ol><li><b>黄疸前期</b>（5～7 天）：甲、戊型起病急，约 80% 发热；乙、丙、丁型起病较缓；乏力、食欲缺乏、恶心、厌油、腹胀、尿色加深；ALT、AST 升高</li><li><b>黄疸期</b>（2～6 周）：巩膜、皮肤黄染，1～3 周达高峰；可有一过性粪色变浅、皮肤瘙痒、心动徐缓；肝大压痛</li><li><b>恢复期</b>（1～2 个月）：总病程 2～4 个月</li></ol><p>急性无黄疸型发病率远高于黄疸型；急性丙肝多无症状。肝细胞性黄疸时尿胆红素和尿胆原均阳性。</p>',
    fail: '<h2>肝衰竭（p37）</h2><h3>四类</h3><ul><li><b>急性 ALF</b>（暴发型肝炎）：发病 2 周内出现Ⅱ度以上肝性脑病；病死率高</li><li><b>亚急性 SALF</b>：15 天～26 周内出现肝衰竭综合征；脑病型、腹水型</li><li><b>慢加急性 ACLF</b>：慢性肝病基础上的急性或亚急性失代偿</li><li><b>慢性 CLF</b>：肝硬化基础上的进行性失代偿</li></ul><h3>表现</h3><p>极度乏力；严重消化道症状；神经精神症状；明显出血，INR &gt;1.5、PTA &lt;40%；黄疸进行性加深，胆红素 &gt;10 倍正常值；中毒性鼓肠、肝臭、肝肾综合征；扑翼样震颤，肝浊音界缩小；胆酶分离、血氨升高。</p><div class="tw"><table><tr><th>时相</th><th>PTA</th><th>其他</th></tr><tr><td>早期</td><td>30%～40%（INR 1.5～1.9）</td><td>总胆红素 ≥171 μmol/L 或每天上升 ≥17.1；无肝性脑病或明显腹水</td></tr><tr><td>中期</td><td>20%～30%（INR 1.9～2.6）</td><td>Ⅱ度以下肝性脑病和/或明显腹水；胆酶分离</td></tr><tr><td>晚期</td><td>≤20%（INR ≥2.6）</td><td>Ⅲ度以上肝性脑病或难治性并发症</td></tr></table></div><div class="box tip"><b class="t">简答“肝衰竭的定义、分类和表现”</b>2024-01 考过：定义 → 四类（按时间写清 2 周、26 周、慢性基础、肝硬化基础）→ 表现（乏力、消化道、黄疸、出血 PTA、肝性脑病、腹水和肝肾综合征）。</div>',
    tx: '<h2>抗病毒治疗（p44–46）</h2><h3>乙肝适应证</h3><ul><li>代偿期和失代偿期乙肝肝硬化：不论 ALT、HBV DNA、HBeAg，均应治疗</li><li>HBV DNA 阳性、ALT 持续异常且排除其他原因</li><li>HBV DNA 阳性，不论 ALT，有下列之一：肝硬化或 HCC 家族史；年龄 &gt;30 岁；明显炎症（G≥2）或纤维化（F≥2）；HBV 相关肝外表现</li></ul><h3>药物</h3><ul><li><b>NAs</b>：一线 ETV（0.5 mg 空腹）、TDF、TAF；口服，长期服药，耐受好</li><li><b>Peg-IFN-α</b>：皮下注射，48～96 周；抗病毒 + 免疫调节；不良反应多</li></ul><h3>丙肝</h3><p>HCV RNA 或 HCV 核心抗原阳性即应治疗；治疗结束 12 周 SVR 相当于临床治愈。</p><div class="box warn"><b class="t">病例题</b>失代偿期乙肝肝硬化：只要 HBV DNA 阳性就终身 NAs（恩替卡韦、替诺福韦），禁用干扰素。</div>',
    prev: '<h2>预防（p49）</h2><ul><li>乙肝疫苗：0、1、6 个月，每次 10～20 μg，抗-HBs 阳转率 90% 以上；是我国预防乙肝最关键的措施</li><li><b>HBV 慢性感染母亲的新生儿</b>：出生后 12 小时内尽早注射 HBIG 100 IU，同时接种第 1 剂疫苗，完成三剂后保护率 95% 以上</li><li>妊娠中后期 HBV DNA &gt;2×10⁶ IU/ml：知情同意后孕 24～28 周开始 TDF 或 LdT，可母乳喂养</li><li>HBIG：被动免疫，保护期约 3 个月</li><li>甲肝、戊肝：防止病从口入；戊肝疫苗 2012 年我国上市，16 岁以上</li></ul>'
  };
  var TABLE = HTML.five;

  var ITEMS = [
    { id: 'five', name: '五型肝炎对比', short: '五型对比', group: '病原与传播', cap: '甲戊粪-口、急性；乙丙丁血液传播、可慢性化；丁型需 HBsAg；戊肝孕晚期凶险', tourMs: 12500, draw: dFive },
    { id: 'hbv', name: 'HBV 基因组、Dane 颗粒与 cccDNA', short: 'HBV 结构', group: '病原与传播', cap: 'S 区→HBsAg，前 C+C→HBeAg，C→HBcAg，P→聚合酶，X→HBxAg；cccDNA 难清除', tourMs: 9000, draw: dHbv },
    { id: 'markers', name: '乙肝两对半判读', short: '两对半', group: '诊断', cap: '抗-HBs 唯一保护性抗体；HBeAg 提示传染性强；抗-HBc IgM 提示急性；HBV DNA 是复制金标准', tourMs: 13000, draw: dMarkers },
    { id: 'nat', name: '慢性 HBV 感染自然史四期', short: '自然史', group: '诊断', cap: '免疫耐受 → 免疫清除 → 免疫控制 → 再活动；看 HBeAg、HBV DNA、ALT', tourMs: 12000, draw: dNat },
    { id: 'acute', name: '急性黄疸型肝炎三期', short: '急性黄疸型', group: '临床', cap: '黄疸前期 5–7 天，黄疸期 2–6 周，恢复期 1–2 个月；ALT 先升，胆红素随后', tourMs: 10500, draw: dAcute },
    { id: 'fail', name: '肝衰竭：分类、表现与分期', short: '肝衰竭', group: '临床', cap: 'ALF 2 周内、SALF 15 天–26 周、ACLF 慢性基础、CLF 肝硬化基础；PTA ≤40%、胆酶分离', tourMs: 9500, draw: dFail },
    { id: 'tx', name: '抗病毒治疗的指征与药物', short: '抗病毒', group: '治疗与预防', cap: '肝硬化一律治疗；DNA 阳性 + ALT 异常或 >30 岁等即治疗；一线 ETV、TDF、TAF', tourMs: 9000, draw: dTx },
    { id: 'prev', name: '预防：疫苗与母婴阻断', short: '母婴阻断', group: '治疗与预防', cap: '新生儿 12 小时内 HBIG + 疫苗，0、1、6 个月三针；孕妇高病毒载量 24–28 周服 TDF', tourMs: 10500, draw: dPrev }
  ];
  ITEMS.forEach(function (it) { it.html = HTML[it.id]; });

  var QUIZ = [
    { q: '下列肝炎病毒中属于 DNA 病毒的是', o: ['HAV', 'HBV', 'HCV', 'HDV', 'HEV'], a: 1, why: '只有 HBV 是 DNA 病毒（部分双链环状）。', id: 'five' },
    { q: '妊娠晚期合并哪型肝炎病死率最高', o: ['甲型', '乙型', '丙型', '丁型', '戊型'], a: 4, why: '妊娠晚期合并戊肝病死率 10%–40%（p44）。', id: 'five' },
    { q: '丁型肝炎病毒复制必须依赖', o: ['HAV', 'HBV（HBsAg）', 'HCV', 'HEV', 'EB 病毒'], a: 1, why: 'HDV 是缺陷病毒，需要 HBsAg 包装；接种乙肝疫苗即可预防。', id: 'five' },
    { q: 'HBcAg 由 HBV 基因组的哪个区编码', o: ['S 区', '前 C 区', 'C 区', 'X 区', 'P 区'], a: 2, why: '原题：S→HBsAg，前 C+C→HBeAg，C→HBcAg，P→聚合酶，X→HBxAg。', id: 'hbv', src: 'WMU 原题' },
    { q: '乙肝难以彻底清除的重要分子机制是', o: ['病毒变异快', 'cccDNA 存在于肝细胞核内', '抗-HBs 不能产生', 'HBsAg 有传染性', 'NTCP 受体缺失'], a: 1, why: 'cccDNA 是复制的原始模板，难以清除。', id: 'hbv' },
    { q: '乙肝血清标志物中唯一的保护性抗体是', o: ['抗-HBc IgG', '抗-HBc IgM', '抗-HBe', '抗-HBs', '抗-HBx'], a: 3, why: '抗-HBs 阳性表示有免疫力。', id: 'markers' },
    { q: '反映 HBV 复制最直接、最可靠的指标是', o: ['HBsAg', 'HBeAg', '抗-HBc', 'HBV DNA', 'ALT'], a: 3, why: 'HBV DNA 定量直接反映复制水平，也用于决定抗病毒和评估疗效。', id: 'markers' },
    { q: '仅抗-HBs 阳性，其余均阴性，最可能是', o: ['急性乙肝', '慢性乙肝', '接种乙肝疫苗后', '乙肝窗口期', 'HBV 携带者'], a: 2, why: '疫苗只含 HBsAg，接种后只产生抗-HBs；既往感染恢复者一般还有抗-HBc。', id: 'markers' },
    { q: '提示急性乙型肝炎或慢性乙肝急性发作的是', o: ['抗-HBc IgG', '抗-HBc IgM', '抗-HBs', '抗-HBe', 'HBsAg'], a: 1, why: '抗-HBc IgM 多在感染第 1 周出现，6 个月内消失。', id: 'markers' },
    { q: 'HBeAg 阳性、HBV DNA 很高、ALT 正常、肝组织无明显炎症，处于', o: ['免疫耐受期', '免疫清除期', '免疫控制期', '再活动期', '恢复期'], a: 0, why: '表 3-1：免疫耐受期 = HBeAg 阳性慢性 HBV 感染。', id: 'nat' },
    { q: '急性黄疸型肝炎黄疸期一般持续', o: ['3–5 天', '5–7 天', '2–6 周', '1–2 个月', '3–6 个月'], a: 2, why: '黄疸前期 5–7 天，黄疸期 2–6 周，恢复期 1–2 个月。', id: 'acute' },
    { q: '急性肝衰竭是指发病多长时间内出现Ⅱ度以上肝性脑病', o: ['1 周', '2 周', '4 周', '8 周', '26 周'], a: 1, why: 'ALF 2 周内；SALF 15 天–26 周。', id: 'fail' },
    { q: '肝衰竭的凝血诊断标准是', o: ['PTA ≤60%', 'PTA ≤40% 或 INR ≥1.5', 'PTA ≤20%', 'INR ≥3', '血小板 <50×10⁹/L'], a: 1, why: '有明显出血倾向，PTA ≤40%（或 INR ≥1.5）。', id: 'fail' },
    { q: '重型肝炎时 ALT 下降而胆红素持续上升，称为', o: ['酶胆分离', '胆酶分离', '肝肾综合征', '肝肺综合征', '淤胆'], a: 1, why: '胆酶分离提示肝细胞大量坏死，预后差。', id: 'fail' },
    { q: '乙肝肝硬化失代偿期、HBV DNA 阳性，抗病毒首选', o: ['聚乙二醇干扰素', '恩替卡韦或替诺福韦', '拉米夫定', '利巴韦林', '暂不抗病毒'], a: 1, why: '肝硬化不论 ALT 均应治疗，用一线 NAs；失代偿期禁用干扰素。', id: 'tx' },
    { q: 'HBsAg 阳性母亲的新生儿，正确的处理是', o: ['只接种乙肝疫苗', '只注射 HBIG', '出生后 12 小时内注射 HBIG 并接种第 1 剂疫苗', '满月后接种疫苗', '禁止母乳喂养'], a: 2, why: 'HBIG 100 IU + 疫苗（0、1、6 个月），保护率 95% 以上。', id: 'prev' }
  ];

  /* ---------- 两对半判读器：在“两对半”的要点栏里点按钮切换阴阳性 ---------- */
  // m 有五个字段：HBsAg、antiHBs、HBeAg、antiHBe、antiHBc，true = 阳性，false = 阴性；返回一句判读结果
  function interpretHBV(m) {
    // 先挑出少见和互相矛盾的组合，否则会被下面的常规顺序误判（例如只有 HBeAg 阳性会落到“易感”）
    if (m.HBsAg && m.antiHBs) return '恢复期（HBsAg 尚未消失、抗-HBs 已产生），或 S 基因变异、感染了免疫逃避株';   // p40
    if (m.HBeAg && !m.HBsAg) return '少见，先复查：HBeAg 一般只见于 HBsAg 阳性的血清';   // p28
    if (m.HBeAg && m.antiHBe) return '少见：多在 e 抗原血清转换途中（HBeAg 将消失、抗-HBe 刚产生），隔段时间再查';   // p29、p40
    if (m.antiHBe && !m.antiHBc && !m.antiHBs) return '少见，先复查：感染过的人几乎都能查到抗-HBc';   // p29
    // 常规顺序：① HBsAg 看现在有没有感染，② 有感染再看 e 抗原和 e 抗体，③ 没有感染再看抗-HBs、抗-HBc
    if (m.HBsAg) {
      if (!m.antiHBc) return '感染早期：血中最先出现 HBsAg，抗-HBc 还没产生' + (m.HBeAg ? '；HBeAg 阳性，传染性强' : '');
      if (m.HBeAg) return '大三阳：病毒复制活跃，传染性强';
      if (m.antiHBe) return '小三阳：复制多已减弱、传染性降低，但仍要查 HBV DNA';
      return '急性或慢性 HBV 感染：再查抗-HBc IgM 和 HBV DNA';
    }
    if (m.antiHBs) return m.antiHBc || m.antiHBe ? '既往感染已恢复，有免疫力' : '接种疫苗后有免疫力（也可见于既往感染）';
    if (m.antiHBc) return '既往感染或窗口期（HBsAg 已转阴、抗-HBs 还没出现），也可能是低水平感染：查抗-HBc IgM 和 HBV DNA';   // p28、p29、p40
    return '易感：没感染过也没有免疫力，应接种乙肝疫苗';
  }
  var HB = [['HBsAg', 'HBsAg'], ['antiHBs', '抗-HBs'], ['HBeAg', 'HBeAg'], ['antiHBe', '抗-HBe'], ['antiHBc', '抗-HBc']], hb = { HBsAg: true, antiHBs: false, HBeAg: true, antiHBe: false, antiHBc: true };
  function hbPanel() {
    return '<div class="box tip" id="hbTool"><b class="t">点按钮切换阴阳性，看怎么判读</b><p>' + HB.map(function (h) { var on = hb[h[0]]; return '<button type="button" data-hb="' + h[0] + '" aria-pressed="' + on + '" style="margin:3px;padding:5px 11px;border-radius:99px;border:1px solid ' + (on ? 'var(--acc)' : 'var(--line)') + ';background:' + (on ? 'var(--acc2)' : 'var(--pan)') + '">' + h[1] + (on ? ' ＋' : ' －') + '</button>'; }).join('') + '</p><p><b>' + Sh.esc(interpretHBV(hb)) + '</b></p></div>';
  }
  (function () {
    var it = ITEMS.filter(function (x) { return x.id === 'markers'; })[0], base = it.html;
    // 截图和导出笔记时（?shot=1）不放判读器：静态图和笔记里的按钮点不了
    it.html = function () { return (document.documentElement.classList.contains('shot') ? '' : hbPanel()) + base; };
    document.addEventListener('click', function (e) {
      var b = e.target.closest && e.target.closest('[data-hb]'); if (!b) return;
      var k = b.getAttribute('data-hb'); hb[k] = !hb[k];
      document.getElementById('hbTool').outerHTML = hbPanel();
      document.querySelector('[data-hb="' + k + '"]').focus();   // 重画后焦点还给刚按的按钮，键盘可以接着按
    });
  })();

  K.page({
    title: '病毒性肝炎图解',
    sub: '五型对比，HBV 基因组与两对半，慢性 HBV 感染自然史，急性黄疸型肝炎，肝衰竭分类与分期，抗病毒指征与药物，母婴阻断',
    items: ITEMS, quiz: QUIZ, table: TABLE, tableName: '五型对比'
  });
})();
