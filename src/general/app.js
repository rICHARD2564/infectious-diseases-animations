/* 传染病总论图解：按人卫《传染病学》第 10 版第一章总论（p1–17）整理 */
(function () {
  'use strict';
  var Sh = window.Shell, S = Sh.S, T = Sh.T, K = window.Kit, C = K.C;
  function cl(v, a, b) { return Math.max(a, Math.min(b, v)); }
  var DARK = '#183048';
  // 自动换行的一组胶囊标签；以 * 开头的高亮
  function chips(g, x0, y0, w, list, o) {
    o = o || {};
    var x = x0, y = y0, size = o.size || 12.5, out = [], lh = o.lh || 30;
    list.forEach(function (s) {
      var hi = s.charAt(0) === '*'; if (hi) s = s.slice(1);
      var cw = K.tw(s) * size + 18;
      if (x + cw > x0 + w) { x = x0; y += lh; }
      out.push(K.pill(g, x, y, s, { color: hi ? (o.hi || C.red) : (o.color || C.blue), size: size }));
      x += cw + 6;
    });
    return { chips: out, bottom: y + 10 };
  }

  /* ---------- 1 感染谱：冰山 ---------- */
  function dSpectrum(g, q) {
    K.title(g, '感染谱：五种表现，像一座冰山', '第 10 版 p2–4');
    S('rect', { x: 24, y: 170, width: 446, height: 350, rx: 12, fill: '#2d6a9f', 'fill-opacity': 0.16 }, g);
    var wave = S('path', { d: 'M24,170 L470,170', fill: 'none', stroke: '#5aa0d8', 'stroke-width': 2 }, g);
    K.text(g, 466, 162, '水面 = 有无临床表现', { size: 12, anchor: 'end', cls: 't-mut' });
    var body = S('path', { d: 'M128,170 L330,170 L370,210 L395,250 L410,330 L420,420 L330,490 L200,500 L120,460 L90,350 L105,250 L112,210 Z', fill: '#cfe3f3', 'fill-opacity': .62, stroke: '#7fb2da', 'stroke-width': 1.5 }, g);
    var band = S('path', { d: 'M128,170 L330,170 L370,210 L395,250 L105,250 L112,210 Z', fill: '#e0a526', 'fill-opacity': .45, stroke: '#b8860b', 'stroke-width': 1.2 }, g);
    var tip = S('path', { d: 'M180,170 L215,112 L250,126 L282,170 Z', fill: 'var(--lesion)', 'fill-opacity': .6, stroke: '#c0392b', 'stroke-width': 1.5 }, g);
    var lt = K.text(g, 232, 100, '显性感染（比重最低）', { size: 14, bold: true, anchor: 'middle', color: C.red });
    var lb = K.text(g, 250, 217, '病原携带状态（次之）', { size: 14, bold: true, anchor: 'middle', color: '#5a3d06' });
    var lh = K.text(g, 255, 372, '隐性感染（最常见）', { size: 18, bold: true, anchor: 'middle', color: DARK });
    var LT = S('g', null, g);
    S('ellipse', { cx: 250, cy: 450, rx: 66, ry: 20, fill: 'var(--cn)', 'fill-opacity': .18, stroke: 'var(--cn)', 'stroke-width': 1.6, 'stroke-dasharray': '5 4' }, LT);
    K.text(LT, 250, 455, '潜伏性感染', { size: 13, bold: true, anchor: 'middle', color: '#4b2a7a' });
    var CL = S('g', null, g);
    K.bug(CL, 64, 116, 'rod', { color: 'var(--cn)', s: 1.4 });
    S('path', { d: 'M50,104 L78,128 M78,104 L50,128', stroke: C.green, 'stroke-width': 2.5, 'stroke-linecap': 'round' }, CL);
    K.text(CL, 64, 150, '病原体被清除', { size: 12.5, bold: true, anchor: 'middle', color: C.green });
    var defs = [
      ['病原体被清除', '非特异性免疫（屏障、胃酸、溶菌、吞噬）或已有的特异性免疫将病原体清除', C.green],
      ['隐性感染（亚临床感染）', '只诱导特异性免疫，无症状、体征甚至生化改变，靠免疫学检查发现；多数病毒病（脊灰、乙脑）最常见', C.blue],
      ['显性感染（临床感染）', '免疫应答 + 组织损伤 → 临床表现；多数病只占小部分，麻疹、水痘以显性为主', C.red],
      ['病原携带状态', '无症状而排出病原体 → 重要传染源（伤寒、菌痢、霍乱、白喉、流脑、乙肝）；>3 个月为慢性（HBV >6 个月）', C.amber],
      ['潜伏性感染', '病原体潜伏、一般不排出体外（区别于携带）；免疫下降时发病：HSV、水痘病毒、疟原虫、结核', C.purple]
    ];
    var y = 54, cards = defs.map(function (d) { var c = K.card(g, 488, y, 448, 0, d[0], d[1], { color: d[2], size: 12, tsize: 14, lh: 17 }); y = c.bottom + 6; return c; });
    var ft = K.text(g, 488, y + 20, '五种表现可相互转变：隐性感染 > 病原携带状态 > 显性感染', { size: 13.5, bold: true, color: C.acc });
    var order = [2, 3, 1, 4, 0], parts = [[tip, lt], [band, lb], [body, lh], [LT], [CL]];
    order.forEach(function (k, i) { q.show(cards[k].g, 400 + i * 1400); parts[i].forEach(function (p) { q.show(p, 400 + i * 1400); }); });
    q.show(ft, 7200);
    q.tick = function (t) {
      var d = 'M24,170';
      for (var x = 36; x <= 470; x += 12) d += ' L' + x + ',' + (170 + Math.sin(x / 26 + t / 380) * 2.4).toFixed(1);
      wave.setAttribute('d', d);
      var k = Math.floor((t - 400) / 1400);
      cards.forEach(function (c, j) { c.rect.setAttribute('stroke-width', k >= 0 && k < 5 && order[k] === j ? 3 : 1.4); });
    };
  }

  /* ---------- 2 病原体的作用与免疫应答 ---------- */
  function dPathogen(g, q) {
    K.title(g, '能否发病 = 病原体致病能力 vs 机体免疫功能', '第 10 版 p4–6');
    var sc = S('g', null, g);
    S('path', { d: 'M480,74 L466,124 L494,124 Z', fill: 'var(--mut)' }, sc);
    var beam = S('line', { x1: 370, y1: 74, x2: 590, y2: 74, stroke: 'var(--ink)', 'stroke-width': 3, 'stroke-linecap': 'round' }, sc);
    S('circle', { cx: 480, cy: 74, r: 5, fill: 'var(--acc)' }, sc);
    function pan(lbl, color) {
      var P = S('g', null, sc);
      S('path', { d: 'M0,0 L-26,24 M0,0 L26,24', stroke: 'var(--mut)', 'stroke-width': 1.2 }, P);
      S('path', { d: 'M-34,24 Q0,40 34,24 Z', fill: K.mix(color, 40), stroke: color, 'stroke-width': 1.5 }, P);
      K.text(P, 0, 58, lbl, { size: 13.5, bold: true, anchor: 'middle', color: color });
      return P;
    }
    var pl = pan('病原体致病能力', C.red), pr = pan('机体免疫功能', C.blue);
    var L = [
      ['侵袭力', '侵入机体并生长繁殖的能力；钩体、钩虫丝状蚴、血吸虫尾蚴可直接侵入；伤寒 Vi 抗原抑制吞噬', C.red],
      ['毒力', '外毒素（白喉、破伤风、霍乱）与靶细胞受体结合；内毒素（伤寒、志贺菌）激活单核/巨噬细胞释放细胞因子', C.orange],
      ['数量', '同一种病与致病能力成正比；不同病差别大：伤寒需 10 万个菌体，菌痢仅 10 个', C.amber],
      ['变异性', '多次传代减毒（卡介苗）；宿主间反复传播增强（肺鼠疫）；抗原变异逃逸免疫（流感、HCV、HIV）', C.pink]
    ];
    var y = 170, lc = L.map(function (d) { var c = K.card(g, 24, y, 440, 0, d[0], d[1], { color: d[2], size: 12.5, tsize: 14.5 }); y = c.bottom + 8; return c; });
    var im = K.card(g, 488, 170, 448, 0, '免疫应答', ['非特异性：天然屏障（皮肤黏膜；血脑、胎盘屏障）、吞噬作用、体液因子（补体、溶菌酶、细胞因子）', '特异性：细胞免疫（清除胞内病原体）+ 体液免疫（抗体，主要作用于胞外）', 'IgM 最先出现 = 近期感染标志；IgG 随后出现、持续久；IgA 为黏膜局部抗体；IgE 针对原虫、蠕虫'], { color: C.blue, size: 12.5, tsize: 14.5, gap: 3 });
    var dm = K.card(g, 488, im.bottom + 8, 448, 0, '组织损伤的三种机制', ['直接损伤：阿米巴滋养体、脊灰病毒（细胞溶解）、鼠疫（炎症坏死）', '毒素作用：肉毒神经毒素、霍乱肠毒素；内毒素 → 发热、休克、DIC', '免疫机制：麻疹抑制细胞免疫，HIV 破坏 T 细胞；Ⅲ型变态反应（HFRS）、Ⅳ型（结核、血吸虫）最常见'], { color: C.purple, size: 12.5, tsize: 14.5, gap: 3 });
    q.show(sc, 0);
    lc.forEach(function (c, i) { q.show(c.g, 600 + i * 900); });
    q.show(im.g, 4400); q.show(dm.g, 5600);
    q.tick = function (t) {
      var a = Math.sin(t / 1100) * 0.09, dx = Math.cos(a) * 110, dy = Math.sin(a) * 110;
      beam.setAttribute('x1', (480 - dx).toFixed(1)); beam.setAttribute('y1', (74 - dy).toFixed(1));
      beam.setAttribute('x2', (480 + dx).toFixed(1)); beam.setAttribute('y2', (74 + dy).toFixed(1));
      pl.setAttribute('transform', 'translate(' + (480 - dx).toFixed(1) + ',' + (74 - dy).toFixed(1) + ')');
      pr.setAttribute('transform', 'translate(' + (480 + dx).toFixed(1) + ',' + (74 + dy).toFixed(1) + ')');
    };
  }

  /* ---------- 3 流行过程三环节 ---------- */
  function dChain(g, q) {
    K.title(g, '流行过程三环节：传染源 → 传播途径 → 易感人群', '第 10 版 p7–9');
    var hx = [57, 369, 681], hd = [['传染源', C.red], ['传播途径', C.amber], ['易感人群', C.blue]];
    var hb = hd.map(function (h, i) { return K.box(g, hx[i], 58, 230, 46, h[0], { color: h[1], size: 19 }); });
    var a1 = K.arrow(g, 291, 81, 365, 81, { color: 'var(--mut)', w: 2.5 }), a2 = K.arrow(g, 603, 81, 677, 81, { color: 'var(--mut)', w: 2.5 });
    var f1 = K.flow(g, 'M291,81 L363,81', 4, { color: 'var(--cn)', r: 4, period: 1600 }), f2 = K.flow(g, 'M603,81 L675,81', 4, { color: 'var(--cn)', r: 4, period: 1600 });
    var cs = [
      ['名解：传染源', ['体内有病原体生存、繁殖并能将病原体排出体外的人和动物', '① 患者：多数病最重要，发病早期传染性最大', '② 隐性感染者：流脑、脊灰', '③ 病原携带者：伤寒、菌痢', '④ 受感染的动物：啮齿类最常见；鼠疫、狂犬病中动物发病，乙脑、恙虫病中动物不发病'], C.red],
      ['传播途径', ['呼吸道：麻疹、白喉、结核、禽流感、SARS', '消化道：伤寒、菌痢、霍乱', '接触：钩体、血吸虫、钩虫（疫水、土壤）；性接触：HIV、HBV、HCV、梅毒、淋病', '虫媒：疟疾（按蚊）、流行性斑疹伤寒（人虱）、地方性斑疹伤寒（鼠蚤）、黑热病（白蛉）、莱姆病（硬蜱）、恙虫病（恙螨）', '血液、体液：疟疾、乙肝、丙肝、艾滋病', '医源性：器械、血制品污染', '以上为水平传播；母婴传播 = 垂直传播'], C.amber],
      ['人群易感性', ['对某病缺乏特异性免疫的人 = 易感者', '易感者比例决定人群易感性；比例升高 + 传染源 + 传播途径 → 流行', '周期性：麻疹、水痘、乙脑病后免疫巩固，一次流行后须数年易感者积累才再流行', '普遍人工主动免疫可阻止周期性'], C.blue]
    ];
    var cards = cs.map(function (d, i) { return K.card(g, 24 + i * 312, 118, 288, 0, d[0], d[1], { color: d[2], size: 12.5, tsize: 14.5, gap: 2, nobullet: i === 0 }); });
    var bot = K.equalize(cards);
    cards.forEach(function (c, i) { q.show(c.g, 700 + i * 1300); });
    var cut = S('g', null, g);
    K.icon(cut, 640, 81, '✂️', 26);
    var ct = K.text(g, 480, bot + 26, '三个环节必须同时存在；切断任何一个环节，流行即告终止', { size: 15, bold: true, anchor: 'middle', color: C.acc });
    var fs = [
      ['自然因素', '地理、气象、生态 → 地区性、季节性；寄生虫病、虫媒病最依赖；自然疫源性传染病：鼠疫、钩体、HFRS、森林脑炎', C.green],
      ['社会因素', '社会制度、经济、生活条件、文化水平；人口流动、生活方式改变 → 结核病、艾滋病上升', C.purple],
      ['个人行为因素', '旅游、集会、日常生活、饲养宠物中的不良行为和习惯', C.teal]
    ];
    var fc = fs.map(function (d, i) { return K.card(g, 24 + i * 312, bot + 40, 288, 0, d[0], d[1], { color: d[2], size: 12.5, tsize: 14 }); });
    K.equalize(fc);
    q.show(cut, 4800); q.show(ct, 4800);
    fc.forEach(function (c, i) { q.show(c.g, 5800 + i * 600); });
    q.tick = function (t) {
      f1.on = true; f2.on = t < 4800;
      f1.tick(t); f2.tick(t);
      a2.path.setAttribute('stroke-dasharray', t >= 4800 ? '5 5' : '');
    };
  }

  /* ---------- 4 四个基本特征 ---------- */
  function dFeatures(g, q) {
    K.title(g, '传染病的四个基本特征', '第 10 版 p9–10');
    var cs = [
      ['① 病原体', ['每种传染病都由特异性病原体引起：微生物、寄生虫，甚至螨虫', '朊粒（无核酸的感染性蛋白）：克-雅病、库鲁病', '特定病原体的检出对诊断和流行病学意义重大'], C.purple],
      ['② 传染性', ['与其他感染性疾病的主要区别：流脑有传染性须隔离，耳源性脑膜炎没有', '传染期在每种病相对固定 → 隔离患者的依据之一'], C.red],
      ['③ 流行病学特征', ['流行性：散发、暴发、流行、大流行', '季节性：呼吸道病冬春，肠道和虫媒病夏秋', '地方性：恙虫病、疟疾、血吸虫病、丝虫病、黑热病', '外来性：如霍乱'], C.amber],
      ['④ 感染后免疫', ['显性或隐性感染后都产生特异性免疫（属主动免疫）', '持久：麻疹、脊灰、乙脑；短暂：流感、菌痢、阿米巴病', '再感染：痊愈后再感染（感冒、菌痢）；重复感染：病程中再感染，蠕虫病多见'], C.blue]
    ];
    var made = cs.map(function (d, i) { return K.card(g, i % 2 ? 488 : 24, 0, 448, 0, d[0], d[1], { color: d[3], size: 12.5, tsize: 15, gap: 3 }); });
    function place(c, y) { c.g.setAttribute('transform', 'translate(0,' + y + ')'); c.bottom += y; }
    place(made[0], 56); place(made[1], 56);
    var b1 = Math.max(made[0].bottom, made[1].bottom);
    made[0].rect.setAttribute('height', b1 - 56); made[1].rect.setAttribute('height', b1 - 56);
    place(made[2], b1 + 10); place(made[3], b1 + 10);
    var b2 = Math.max(made[2].bottom, made[3].bottom);
    made[2].rect.setAttribute('height', b2 - b1 - 10); made[3].rect.setAttribute('height', b2 - b1 - 10);
    made.forEach(function (c, i) { q.show(c.g, 400 + i * 1000); });
    // 流行强度柱
    var base = 470, top0 = b2 + 30;
    var st = K.text(g, 24, top0, '流行性的四种强度', { size: 13.5, bold: true, color: C.amber });
    var lv = [['散发', '常年一般发病率水平'], ['暴发', '局部或集体单位短期内突然出现大量同一疾病患者（同一传染源或传播途径）'], ['流行', '显著超过常年发病率，或为散发的数倍'], ['大流行', '迅速传播，波及全国甚至超出国界、洲境（SARS、新冠）']];
    var hmax = base - top0 - 40;
    var bars = lv.map(function (d, i) {
      var G = S('g', null, g), x = 60 + i * 226, h = hmax * (i + 1) / 4;
      var r = S('rect', { x: x, y: base, width: 150, height: 0, rx: 6, fill: K.mix('#e0a526', 30 + i * 15), stroke: '#b8860b' }, G);
      var lab = K.text(G, x + 75, base - 8, d[0], { size: 15, bold: true, anchor: 'middle', color: C.amber });
      var ds = K.para(G, x - 6, base + 22, d[1], { size: 12, width: 200, cls: 't-mut' });
      return { g: G, r: r, h: h, lab: lab, t0: 4600 + i * 600 };
    });
    q.show(st, 4400);
    bars.forEach(function (b) { q.show(b.g, b.t0); });
    q.tick = function (t) {
      bars.forEach(function (b) {
        var p = cl((t - b.t0) / 600, 0, 1), h = b.h * (1 - Math.pow(1 - p, 3));
        b.r.setAttribute('y', (base - h).toFixed(1)); b.r.setAttribute('height', h.toFixed(1));
        b.lab.setAttribute('y', (base - h - 8).toFixed(1));
      });
    };
  }

  /* ---------- 5 病程分期、再燃与复发 ---------- */
  function dCourse(g, q) {
    K.title(g, '病程四期 + 再燃与复发', '第 10 版 p10–11');
    var ch = K.chart(g, { x: 70, y: 86, w: 840, h: 108, x0: 0, x1: 28, y0: 36.5, y1: 40.5, ylabel: '℃',
      xticks: [[0, '病原体侵入'], [7, '起病'], [28, '']], yticks: [[37, '37'], [39, '39']], grid: true,
      bands: [{ from: 0, to: 7, label: '潜伏期', color: C.blue }, { from: 7, to: 9, label: '前驱期', color: C.amber }, { from: 9, to: 19, label: '症状明显期', color: C.red }, { from: 19, to: 28, label: '恢复期', color: C.green }],
      series: [{ pts: [[0, 36.8], [7, 36.9], [7.6, 37.6], [9, 38.4], [10, 39.6], [12, 39.8], [15, 39.7], [17, 39.2], [19, 37.6], [21, 37.0], [28, 36.8]], color: C.red, width: 3 }] });
    var ds = [
      ['潜伏期', '侵入至出现症状；检疫、留验接触者的依据；长短与感染量成反比，末期可有传染性', C.blue],
      ['前驱期', '头痛、发热、乏力等非特异性表现，一般 1–3 天；已有传染性；起病急者可无', C.amber],
      ['症状明显期', '特有症状体征充分表现：皮疹、黄疸、肝脾大、脑膜刺激征；乙脑、脊灰多为顿挫型', C.red],
      ['恢复期', '症状体征基本消失；可有残余病变（伤寒）或生化改变（肝炎），病原体未必清除；抗体效价升至最高', C.green]
    ];
    var cards = ds.map(function (d, i) { return K.card(g, 24 + i * 230, 226, 220, 0, d[0], d[1], { color: d[2], size: 12, tsize: 14 }); });
    var cb = K.equalize(cards);
    cards.forEach(function (c, i) { q.show(c.g, [200, 1500, 2400, 3800][i]); });
    var y0 = cb + 12;
    function mini(x, title, def, pts, band, color, t0) {
      var c = K.card(g, x, y0, 448, 0, title, [], { color: color, tsize: 15 });
      var m = K.chart(g, { x: x + 40, y: y0 + 40, w: 380, h: 62, x0: 0, x1: 20, y0: 36.5, y1: 40.2, noY: true, yticks: [[37, '37']], grid: true,
        bands: band ? [band] : [], series: [{ pts: pts, color: color, width: 2.6 }] });
      var p = K.para(g, x + 14, y0 + 128, def, { size: 12.5, width: 420 });
      c.rect.setAttribute('height', p.y - y0 - 4);
      q.show(c.g, t0); q.show(m.g, t0); q.show(p.g, t0);
      return m;
    }
    var m1 = mini(24, '再燃（名解）', '症状体征减轻、体温尚未降至正常的缓解阶段，潜伏于血液或组织中的病原体再度繁殖 → 体温再升高、初发症状再现', [[0, 39.8], [3, 39.6], [6, 38.8], [8, 38.2], [9, 38.6], [10, 39.6], [13, 39.5], [16, 38.2], [20, 37.2]], { from: 7, to: 9, label: '未退到正常', color: C.orange, size: 11.5 }, C.orange, 4800);
    var m2 = mini(488, '复发（名解）', '进入恢复期、热退一段时间后，体内残存的病原体再度繁殖 → 临床表现再度出现', [[0, 39.6], [4, 39.2], [6.5, 37.4], [8, 36.9], [12, 36.9], [13, 38.4], [14, 39.6], [17, 39.2], [20, 37.4]], { from: 8, to: 12, label: '已热退一段时间', color: C.purple, size: 11.5 }, C.purple, 5800);
    var nt = K.text(g, 24, 528, '再燃、复发见于伤寒、疟疾、细菌性痢疾；后遗症多见于中枢神经系统传染病（脊灰、乙脑、流脑）', { size: 12.5, cls: 't-mut' });
    q.show(nt, 6600);
    q.tick = function (t) {
      ch.to(t / 4400 * 28);
      if (t > 4600) ch.full();
      m1.to(cl((t - 4800) / 1000 * 20, 0, 20), false);
      m2.to(cl((t - 5800) / 1000 * 20, 0, 20), false);
    };
  }

  /* ---------- 6 热型 ---------- */
  function dFever(g, q) {
    K.title(g, '五种热型（另有波状热）：看 24 小时波动和最低点', '第 10 版 p11');
    function rng(a, n, f) { var r = []; for (var i = 0; i <= n; i++) r.push(f(a * i / n)); return r; }
    var F = [
      ['稽留热', '>39℃，24 h 内波动 ≤1℃：伤寒、斑疹伤寒的极期', C.red, 96, [[0, 37.1], [6, 38.6], [10, 39.6], [16, 40.0], [22, 39.4], [28, 39.9], [34, 39.4], [40, 40.0], [46, 39.4], [52, 39.9], [58, 39.4], [64, 39.9], [70, 39.5], [76, 40.0], [82, 39.4], [88, 39.9], [96, 39.5]]],
      ['弛张热', '24 h 内波动 >1℃，但最低点未到正常：败血症、伤寒缓解期、HFRS', C.orange, 96, [[0, 38.2], [6, 40.0], [12, 38.6], [18, 38.0], [24, 38.3], [30, 40.1], [36, 38.5], [42, 37.9], [48, 38.4], [54, 40.0], [60, 38.6], [66, 38.0], [72, 38.3], [78, 39.9], [84, 38.4], [90, 37.9], [96, 38.2]]],
      ['间歇热', '发热期与无热期规律交替，体温下限可达正常：疟疾、败血症', C.purple, 96, [[0, 36.8], [8, 36.8], [10, 40.4], [14, 40.2], [16, 37.0], [20, 36.7], [32, 36.8], [34, 40.5], [38, 40.2], [40, 37.0], [44, 36.7], [56, 36.8], [58, 40.4], [62, 40.1], [64, 37.0], [68, 36.7], [80, 36.8], [82, 40.4], [86, 40.2], [88, 37.0], [96, 36.8]]],
      ['回归热', '高热数天后自行消退，数天后再出现高热：回归热、布鲁菌病', C.blue, 20, [[0, 37], [0.6, 39.8], [2, 40.2], [4, 39.9], [5, 40.1], [5.6, 37.1], [7, 36.8], [10, 36.9], [11, 37.1], [11.6, 39.9], [13, 40.2], [15, 39.9], [15.6, 37.1], [17, 36.8], [20, 36.9]]],
      ['波状热', '发热在病程中多次重复出现、持续数月之久', C.teal, 60, rng(60, 30, function (d) { return [d, 37.3 + 1.2 * (1 - Math.cos(d / 20 * 6.283))]; })],
      ['不规则热', '体温曲线无一定规律：流感、败血症', C.pink, 96, [[0, 37.4], [6, 38.9], [10, 38.1], [16, 39.7], [22, 37.8], [28, 38.6], [34, 40.1], [40, 38.3], [46, 37.6], [52, 39.2], [58, 38.0], [64, 38.8], [72, 37.5], [80, 39.5], [88, 38.2], [96, 38.9]]]
    ];
    var units = { 96: '4 天', 20: '20 天', 60: '2 个月' };
    var made = F.map(function (f, i) {
      var x = 24 + (i % 3) * 312, y = i < 3 ? 56 : 284, G = S('g', null, g);
      K.text(G, x + 4, y + 18, f[0], { size: 16, bold: true, color: f[2] });
      K.text(G, x + 288, y + 18, '横轴：' + units[f[3]], { size: 11.5, anchor: 'end', cls: 't-mut' });
      var ch = K.chart(G, { x: x + 40, y: y + 34, w: 244, h: 96, x0: 0, x1: f[3], y0: 36.5, y1: 41, yticks: [[37, '37'], [39, '39']], grid: true,
        series: [{ pts: f[4], color: f[2], width: 2.6, k: f[0] === '间歇热' || f[0] === '回归热' ? 0.4 : 0.85 }] });
      K.para(G, x + 4, y + 160, f[1], { size: 12.5, width: 284 });
      return { g: G, ch: ch, t0: 300 + i * 1100, x1: f[3] };
    });
    made.forEach(function (m) { q.show(m.g, m.t0); });
    var lv = K.text(g, 480, 520, '发热程度（口温）：低热 37.3–38℃ · 中度 38.1–39℃ · 高热 39.1–41℃ · 超高热 >41℃', { size: 13.5, bold: true, anchor: 'middle', color: C.acc });
    q.show(lv, 7000);
    q.tick = function (t) { made.forEach(function (m) { m.ch.to(cl((t - m.t0) / 1000, 0, 1) * m.x1, false); }); };
  }

  /* ---------- 7 出疹时间与皮疹形态 ---------- */
  function dRash(g, q) {
    K.title(g, '出疹时间：水风猩麻 · 斑伤（第 1、1、2、3、5、6 天）', '第 10 版 p11–12');
    var X = function (d) { return 90 + (d - 0.5) * 130; };
    var R = S('g', null, g);
    S('line', { x1: 90, y1: 226, x2: 870, y2: 226, stroke: 'var(--mut)', 'stroke-width': 2 }, R);
    for (var d = 1; d <= 6; d++) { S('line', { x1: X(d), y1: 222, x2: X(d), y2: 232, stroke: 'var(--mut)', 'stroke-width': 1.5 }, R); K.text(R, X(d), 250, '第 ' + d + ' 天', { size: 13, anchor: 'middle', cls: 't-mut' }); }
    var ds = [[1, '水痘', 0, C.teal], [1, '风疹', 1, C.pink], [2, '猩红热', 0, C.red], [3, '麻疹', 0, C.orange], [5, '斑疹伤寒', 0, C.purple], [6, '伤寒', 0, C.amber]];
    var drops = ds.map(function (e, i) {
      var G = S('g', null, g), w = K.tw(e[1]) * 16 + 24, y = 190 - e[2] * 40;
      S('rect', { x: X(e[0]) - w / 2, y: y, width: w, height: 30, rx: 15, fill: K.mix(e[3], 22), stroke: e[3], 'stroke-width': 1.5 }, G);
      K.text(G, X(e[0]), y + 21, e[1], { size: 16, bold: true, anchor: 'middle', color: e[3] });
      return { g: G, t0: 400 + i * 700 };
    });
    var n1 = K.text(g, 24, 82, '第 10 版：麻疹多于第 3 天出疹（旧书“麻疹第 4 天”，按第 10 版答）', { size: 13.5, bold: true, color: C.acc });
    var n2 = K.text(g, 24, 106, '分布：水痘以躯干为主；麻疹先耳后、面部 → 躯干、四肢，并有黏膜疹（科氏斑）', { size: 13, cls: 't-mut' });
    var types = [
      ['斑丘疹', '斑疹不凸出（斑疹伤寒、猩红热）；丘疹凸出（麻疹、恙虫病、传单）；玫瑰疹属丘疹（伤寒）；斑丘疹：麻疹、登革热、风疹、伤寒、猩红热', C.pink, 'mp'],
      ['出血疹', '瘀点，可融合成瘀斑：HFRS、登革热、流脑', C.red, 'pe'],
      ['疱疹', '水痘、单纯疱疹、带状疱疹；也见于立克次体痘、金葡菌败血症；液体脓性 = 脓疱疹', C.teal, 've'],
      ['荨麻疹', '病毒性肝炎、蠕虫蚴移行症、丝虫病', C.amber, 'ur'],
      ['焦痂', '虫媒叮咬处：恙虫病', C.purple, 'es']
    ];
  /* ---------- 皮疹形态：一小块皮肤上画出高低和颜色。mp 斑丘疹 pe 出血疹 ve 疱疹 ur 风团 es 焦痂 ---------- */
  function plRash(g, cx, cy, kind) {
    var A = window.Atlas, mx = A.mx, DK = A.DK, SK = 'var(--skin)', G = S('g', { class: 'flat' }, g), e = 13, i, s = '', RED = '#d2475a', B = A.solid(G, 'M' + (cx - 71) + ',' + (cy - 13) + ' q0,-7 7,-7 h128 q7,0 7,7 v26 q0,7 -7,7 h-128 q-7,0 -7,-7 Z', SK, { ao: 9, aoo: .35, rim: 2, sw: 1 }), I = B.inner; function R(n) { e = e * 16807 % 2147483647; return e % n; }
    for (i = 0; i < 46; i++) { var x = cx - 72 + R(142), y = cy - 19 + R(38); s += 'M' + x + ',' + y + ' l' + (4 + R(6)) + ',' + (R(5) - 2) + ' '; } A.line(I, s, mx(SK, 66, DK), .7, .4); s = ''; for (i = 0; i < 60; i++) s += 'M' + (cx - 70 + R(140)) + ',' + (cy - 18 + R(36)) + 'h.1 '; A.line(I, s, mx(SK, 50, DK), 1, .45);
    function glow(x, y, rx, ry, c, op) { S('ellipse', { cx: x, cy: y, rx: rx, ry: ry, fill: c, 'fill-opacity': op, filter: A.blur(Math.max(1, Math.min(rx, ry) * .3).toFixed(1)) }, I); }
    function dome(x, y, r, c, o) { S('ellipse', { cx: x + r * .3, cy: y + r * .45, rx: r * 1.1, ry: r * .95, fill: DK, 'fill-opacity': .28, filter: A.blur(1) }, I); S('circle', { cx: x, cy: y, r: r, fill: A.grad(c, { hi: 58, lo: 34 }), stroke: mx(c, 60, DK), 'stroke-width': .6 }, I); S('ellipse', { cx: x - r * .32, cy: y - r * .4, rx: r * .34, ry: r * .2, fill: '#fff', 'fill-opacity': o || .55 }, I); }
    if (kind === 'mp') [[-40, -6], [-22, 8], [-6, -8], [10, 6], [28, -5], [44, 7], [-50, 9]].forEach(function (p, k) { glow(cx + p[0], cy + p[1], 9, 8, RED, .5); if (k % 3 !== 1) dome(cx + p[0], cy + p[1], 4.2, '#d9606f', .4); });
    if (kind === 'pe') { for (i = 0; i < 16; i++) { var px = cx - 58 + (i * 37 % 116), py = cy - 12 + (i * 13 % 24); glow(px, py, 2.6, 2.6, '#b3162a', .5); S('circle', { cx: px, cy: py, r: 1.5, fill: '#9c1024' }, I); } glow(cx + 36, cy, 16, 10, '#8a6a4a', .45); S('path', { d: Sh.smooth([[cx + 23, cy], [cx + 28, cy - 7], [cx + 38, cy - 6], [cx + 48, cy - 3], [cx + 47, cy + 4], [cx + 38, cy + 8], [cx + 27, cy + 6]], true), fill: '#5e2360', 'fill-opacity': .82, filter: A.blur(1.2) }, I); }
    if (kind === 've') [[-40, 0], [-18, -6], [4, 6], [26, -4], [46, 6]].forEach(function (p, j) { glow(cx + p[0], cy + p[1], 11, 9, RED, .55); dome(cx + p[0], cy + p[1], 5.6, j === 4 ? '#e3cf7c' : '#e9ddd6', .85); if (j < 4) S('circle', { cx: cx + p[0] + .5, cy: cy + p[1] + .6, r: 1.1, fill: mx(RED, 60, DK), 'fill-opacity': .55 }, I); });
    if (kind === 'ur') [[-30, -2, 18, 9], [8, 4, 22, 10], [44, -6, 12, 7]].forEach(function (p) { glow(cx + p[0], cy + p[1], p[2] * 1.4, p[3] * 1.4, RED, .5); A.solid(I, Sh.smooth([[cx + p[0] - p[2], cy + p[1] + 1], [cx + p[0] - p[2] * .5, cy + p[1] - p[3]], [cx + p[0] + p[2] * .3, cy + p[1] - p[3] * .8], [cx + p[0] + p[2], cy + p[1] - 1], [cx + p[0] + p[2] * .5, cy + p[1] + p[3]], [cx + p[0] - p[2] * .4, cy + p[1] + p[3] * .8]], true), '#eec0bd', { ao: 5, aoo: .4, rim: 1.8, sw: .8, edge: '#c75468' }); });
    if (kind === 'es') { glow(cx, cy, 24, 16, RED, .7); A.solid(I, A.ell(cx, cy, 13, 10), '#b5665c', { ao: 4, rim: 1.4, sw: .8 }); var C = A.solid(I, Sh.smooth([[cx - 8.500, cy], [cx - 5, cy - 6], [cx + 2, cy - 6.500], [cx + 8, cy - 2], [cx + 7, cy + 4], [cx, cy + 6.500], [cx - 6, cy + 5]], true), '#231714', { ao: 4, rim: 1.6, sw: .8 }); A.line(C.inner, 'M' + (cx - 5) + ',' + (cy - 2) + ' l4,2 l2,-3 M' + (cx + 1) + ',' + (cy + 1) + ' l3,2 M' + (cx - 3) + ',' + (cy + 3) + ' l3,-1', '#6a4a3c', .9, .8); }
    return G;
  }
    var cards = types.map(function (t, i) {
      var x = 24 + i * 184.4, c = K.card(g, x, 286, 174, 0, t[0], [], { color: t[2], tsize: 15 });
      plRash(c.g, x + 87, 335, t[3]);
      var p = K.para(c.g, x + 12, 376, t[1], { size: 12, width: 152 });
      c.p = p;
      return c;
    });
    var mx = Math.max.apply(null, cards.map(function (c) { return c.p.y; }));
    cards.forEach(function (c) { c.rect.setAttribute('height', mx - 286 - 4); });
    var n3 = K.text(g, 24, mx + 22, '登革热、流脑可同时出现斑丘疹和出血疹；皮疹分外疹和内疹（黏膜疹）', { size: 13, cls: 't-mut' });
    q.show(R, 0); q.show(n1, 4600); q.show(n2, 5200);
    drops.forEach(function (dp) { q.show(dp.g, dp.t0, 200); });
    cards.forEach(function (c, i) { q.show(c.g, 5600 + i * 400); });
    q.show(n3, 7800);
    q.tick = function (t) { drops.forEach(function (dp) { var p = cl((t - dp.t0) / 450, 0, 1); dp.g.setAttribute('transform', 'translate(0,' + (-50 * Math.pow(1 - p, 2)).toFixed(1) + ')'); }); };
  }

  /* ---------- 8 诊断三类资料与治疗原则 ---------- */
  function dDx(g, q) {
    K.title(g, '诊断三类资料：临床 + 流行病学 + 实验室', '第 10 版 p12–14');
    var a = K.card(g, 24, 56, 440, 0, '临床资料', ['起病方式、诱因、热型及伴随症状（腹泻、头痛、黄疸）', '特征性体征：麻疹口腔黏膜斑、百日咳痉挛性咳嗽、白喉假膜、伤寒玫瑰疹、脊灰弛缓性瘫痪、霍乱无痛性腹泻和米泔水样便、破伤风牙关紧闭和苦笑面容'], { color: C.red, size: 12.5, tsize: 14.5, gap: 3 });
    var b = K.card(g, 24, a.bottom + 8, 440, 0, '流行病学资料', ['地区分布：黑热病、血吸虫病', '时间分布：季节性、周期性（乙脑夏秋季）', '人群分布：百日咳、猩红热多见于 1–5 岁儿童；林业工人易患森林脑炎、莱姆病', '接触史、预防接种史'], { color: C.amber, size: 12.5, tsize: 14.5, gap: 3 });
    var c = K.card(g, 24, b.bottom + 8, 440, 0, '治疗原则', ['综合治疗：治疗与护理、隔离与消毒并重；一般治疗、对症治疗与病原治疗并重', '目的：促进康复，同时控制传染源、防止传播', '隔离标识：空气隔离黄色、飞沫隔离粉色、接触隔离蓝色'], { color: C.green, size: 12.5, tsize: 14.5, gap: 3 });
    var gr = K.grid(g, {
      x: 488, y: 56, cols: [128, 320], rh: 40, hh: 30, size: 12.5,
      head: ['血象', '常见于'],
      rows: [
        ['WBC 显著↑', '化脓性细菌感染：流脑、败血症、猩红热'],
        ['WBC 不高或↓', 'G⁻ 杆菌（伤寒、副伤寒、布鲁菌病）；病毒（流感、登革热、肝炎）；原虫（疟疾、黑热病）'],
        ['病毒病却 ↑', 'HFRS、乙脑白细胞总数往往增加'],
        ['异型淋巴细胞', 'HFRS（中性比例↓、淋巴↑）、传染性单核细胞增多症'],
        ['嗜酸性粒细胞', '↑：蠕虫（钩虫、血吸虫、并殖吸虫）；↓：伤寒、流脑'],
        ['WBC 不高但中性↑', '甚至出现幼稚细胞 → 提示严重感染']
      ],
      hcolor: function () { return C.blue; }
    });
    var e = K.card(g, 488, 56 + gr.H + 10, 448, 0, '病原学与免疫学', ['病原学：直接镜检（疟原虫、虫卵、隐球菌墨汁染色）、分离培养、抗原、核酸', '双份血清抗体由阴转阳或滴度升高 4 倍以上有诊断意义', 'IgM = 现存或近期感染；IgG 评价免疫状态；Western blot 用于艾滋病确诊；鲎试验 → G⁻ 内毒素'], { color: C.purple, size: 12.5, tsize: 14.5, gap: 3 });
    q.show(a.g, 300); q.show(b.g, 1500); q.show(gr.g, 2700); q.show(e.g, 4300); q.show(c.g, 5500);
    gr.rows.forEach(function (r, i) { q.show(r, 2700 + i * 250); });
    q.tick = function (t) { var k = Math.floor(Math.max(0, t - 2700) / 250); gr.hlRow(t > 2700 && k < 6 ? k : -1); };
  }

  /* ---------- 9 法定传染病分类与报告 ---------- */
  function dReport(g, q) {
    K.title(g, '法定传染病 41 种：甲 2 · 乙 28 · 丙 11', '第 10 版 p16');
    var cols = [
      [24, 210, '甲类 · 强制管理', 2, '发现后 2 小时内上报', C.red],
      [246, 462, '乙类 · 严格管理', 28, '诊断后 24 小时内上报', C.orange],
      [720, 216, '丙类 · 监测管理', 11, '监测管理', C.blue]
    ];
    var nums = [];
    var heads = cols.map(function (c) {
      var G = S('g', null, g);
      S('rect', { x: c[0], y: 54, width: c[1], height: 76, rx: 12, fill: K.mix(c[5], 10), stroke: K.mix(c[5], 55), 'stroke-width': 1.4 }, G);
      K.text(G, c[0] + 14, 80, c[2], { size: 15.5, bold: true, color: c[5] });
      var n = K.text(G, c[0] + c[1] - 16, 116, '0', { size: 36, bold: true, anchor: 'end', color: c[5] });
      K.text(G, c[0] + 14, 116, c[4], { size: 13, bold: true, cls: 't-mut' });
      nums.push({ el: n, v: c[3] });
      return G;
    });
    var A = chips(g, 34, 168, 190, ['鼠疫', '霍乱'], { size: 17, color: C.red, lh: 40 });
    var aj = K.card(g, 24, 232, 210, 0, '乙类甲管（按甲类报告、管理）', ['严重急性呼吸综合征（SARS）', '肺炭疽'], { color: C.red, size: 13, tsize: 14 });
    var B = chips(g, 256, 168, 446, ['*SARS', '艾滋病', '病毒性肝炎', '脊髓灰质炎', '人感染高致病性禽流感', '麻疹', '肾综合征出血热', '狂犬病', '流行性乙型脑炎', '登革热', '*炭疽', '细菌性和阿米巴痢疾', '肺结核', '伤寒和副伤寒', '流行性脑脊髓膜炎', '百日咳', '白喉', '新生儿破伤风', '猩红热', '布鲁菌病', '淋病', '梅毒', '钩端螺旋体病', '血吸虫病', '疟疾', '人感染 H7N9 禽流感', '新型冠状病毒感染', '猴痘'], { size: 12.5, color: C.orange });
    var Cc = chips(g, 730, 168, 200, ['流行性感冒', '流行性腮腺炎', '风疹', '急性出血性结膜炎', '麻风病', '流行性和地方性斑疹伤寒', '黑热病', '棘球蚴病', '丝虫病', '其他感染性腹泻病', '手足口病'], { size: 12.5, color: C.blue });
    var ny = Math.max(B.bottom, Cc.bottom, aj.bottom) + 26;
    var nt = K.card(g, 24, ny, 912, 0, '变动记录（第 10 版）', '人感染 H7N9 禽流感 2013 年列入乙类；新冠 2023 年 1 月起“乙类乙管”；猴痘 2023 年 9 月列入乙类；手足口病 2008 年列入丙类；甲型 H1N1 流感 2014 年并入丙类“流行性感冒”', { color: C.mut, size: 12.5, tsize: 14 });
    heads.forEach(function (h, i) { q.show(h, i * 400); });
    A.chips.forEach(function (c, i) { q.show(c, 900 + i * 300); });
    q.show(aj.g, 1700);
    B.chips.forEach(function (c, i) { q.show(c, 2200 + i * 110); });
    Cc.chips.forEach(function (c, i) { q.show(c, 5400 + i * 120); });
    q.show(nt.g, 7000);
    q.tick = function (t) {
      nums.forEach(function (n, i) { var p = cl((t - [600, 2200, 5400][i]) / ([600, 3100, 1300][i]), 0, 1); n.el.textContent = Math.round(n.v * p); });
    };
  }

  /* ---------- 10 隔离、消毒与预防接种 ---------- */
  function dIsolate(g, q) {
    K.title(g, '切断传播途径：七种隔离 + 消毒；保护易感人群：预防接种', '第 10 版 p16–17');
    var gr = K.grid(g, {
      x: 24, y: 54, cols: [120, 418], rh: 36, hh: 30, size: 12.5,
      head: ['隔离种类', '适用疾病'],
      rows: [
        ['严密隔离', '传染性强、病死率高：霍乱、鼠疫、狂犬病（住单人房）'],
        ['呼吸道隔离', 'SARS、流感、流脑、麻疹、白喉、百日咳、肺结核'],
        ['消化道隔离', '伤寒、菌痢、甲肝、戊肝、阿米巴病'],
        ['血液-体液隔离', '乙肝、丙肝、艾滋病、钩体病'],
        ['接触隔离', '破伤风、炭疽、梅毒、淋病、皮肤真菌感染'],
        ['昆虫隔离', '乙脑、疟疾、斑疹伤寒、回归热、丝虫病（防蚊、蝇、螨、虱、蚤）'],
        ['保护性隔离', '长期大量用免疫抑制剂、严重烧伤、早产儿、器官移植患者']
      ],
      hcolor: function () { return C.amber; },
      color: function (ri, ci) { return ci === 0 ? null : null; }
    });
    gr.rows.forEach(function (r, i) { q.show(r, 300 + i * 500); });
    gr.cols.forEach(function (c, i) { if (i) q.show(c, 300); });
    var xs = K.card(g, 578, 54, 358, 0, '消毒', ['狭义：消灭污染环境的病原体；广义还包括消灭传播媒介', '疫源地消毒（随时消毒、终末消毒）+ 预防性消毒', '物理消毒法、化学消毒法'], { color: C.teal, size: 12.5, tsize: 14.5, gap: 2 });
    var gl = K.card(g, 578, xs.bottom + 8, 358, 0, '管理传染源', ['早发现、早报告、早隔离（按甲、乙、丙类时限）', '接触者：按潜伏期检疫、医学观察，必要时药物预防或预防接种', '病原携带者：治疗、教育、调岗、随访；饮食、保育人员定期带菌检查'], { color: C.red, size: 12.5, tsize: 14.5, gap: 2 });
    q.show(xs.g, 3900); q.show(gl.g, 4500);
    var y2 = Math.max(54 + gr.H, gl.bottom) + 12;
    var im = K.grid(g, {
      x: 24, y: y2, cols: [150, 381, 381], rh: 27, hh: 28, size: 12.5,
      head: ['保护易感人群', '人工自动免疫', '人工被动免疫'],
      rows: [
        ['制剂', '疫苗、菌苗、类毒素', '抗毒血清、人血丙种球蛋白等（含特异性抗体）'],
        ['免疫出现', '1–4 周内主动产生', '注射后立即出现'],
        ['持续时间', '数月至数年', '仅 2–3 周'],
        ['次数', '1–3 次', '多为 1 次'],
        ['用途', '有计划地预防传染病', '治疗外毒素所致疾病，或接触后应急']
      ],
      hcolor: function (ci) { return ci === 1 ? C.green : ci === 2 ? C.purple : C.blue; }
    });
    im.rows.forEach(function (r, i) { q.show(r, 4900 + i * 200); });
    im.cols.forEach(function (c, i) { if (i) q.show(c, 4900); });
    q.tick = function (t) { var k = Math.floor(Math.max(0, t - 300) / 500); gr.hlRow(t > 300 && k < 7 ? k : -1); };
  }

  var HTML = {
    spectrum: '<h2>感染谱（感染过程的五种表现）</h2><ol><li><b>病原体被清除</b>：非特异性免疫或已有的特异性免疫清除</li><li><b>隐性感染</b>（亚临床感染）：只引起特异性免疫应答，无临床表现，只能通过免疫学检查发现；最常见（脊灰、乙脑）</li><li><b>显性感染</b>（临床感染）：比重最低，但易识别；麻疹、水痘以显性为主</li><li><b>病原携带状态</b>：无症状而排出病原体，是重要传染源；&lt;3 个月为急性携带者，&gt;3 个月为慢性（HBV &gt;6 个月）</li><li><b>潜伏性感染</b>：病原体潜伏、一般不排出体外；免疫功能下降时发病（HSV、VZV、疟原虫、结核）</li></ol><p>隐性感染最常见，病原携带状态次之，显性感染比重最低；五种表现可相互转变。</p>',
    pathogen: '<h2>病原体的作用</h2><ul><li>侵袭力、毒力（外毒素：白喉、破伤风、霍乱；内毒素：伤寒、志贺菌）、数量（伤寒 10 万个、菌痢 10 个）、变异性（卡介苗减毒、抗原变异致慢性化）</li></ul><h2>免疫应答</h2><ul><li>非特异性：天然屏障、吞噬、体液因子</li><li>特异性：细胞免疫、体液免疫；<b>IgM 最早出现，是近期感染的标志</b>；IgG 持续久；IgA 黏膜局部；IgE 针对原虫、蠕虫</li></ul><h2>组织损伤</h2><p>直接损伤、毒素作用、免疫机制（Ⅲ型：HFRS；Ⅳ型：结核、血吸虫）。</p>',
    chain: '<h2>流行过程三环节</h2><div class="box tip"><b class="t">名词解释·传染源</b>体内有病原体生存、繁殖并能将病原体排出体外的人和动物，包括患者、隐性感染者、病原携带者和受感染的动物。</div><ul><li>传播途径：呼吸道、消化道、接触、虫媒、血液体液、医源性（水平传播）；母婴传播为垂直传播</li><li>人群易感性：易感者比例决定；周期性（麻疹、水痘、乙脑）</li><li>三环节同时存在才能流行，切断任一环节流行即终止</li><li>影响因素：自然因素、社会因素、个人行为因素</li><li>自然疫源性传染病：鼠疫、钩体、HFRS、森林脑炎</li></ul>',
    features: '<h2>四个基本特征</h2><ol><li>病原体</li><li>传染性（与其他感染性疾病的主要区别）</li><li>流行病学特征：流行性（散发、暴发、流行、大流行）、季节性、地方性、外来性</li><li>感染后免疫：再感染、重复感染</li></ol><p>临床类型：按病程分急性、亚急性、慢性；按轻重分轻型、典型（中型、普通型）、重型、暴发型。</p>',
    course: '<h2>病程发展的阶段性</h2><ol><li>潜伏期：检疫的依据</li><li>前驱期：非特异性表现，1～3 天，已有传染性</li><li>症状明显期</li><li>恢复期</li></ol><div class="box tip"><b class="t">名词解释·再燃</b>患者症状体征逐渐减轻、体温尚未完全恢复正常的缓解阶段，潜伏于血液或组织中的病原体再度繁殖，体温再次升高，初发病的症状和体征再度出现。</div><div class="box tip"><b class="t">名词解释·复发</b>患者进入恢复期，已热退一段时间，由于体内残存的病原体再度繁殖，临床表现再度出现。</div><p>见于伤寒、疟疾、细菌性痢疾。后遗症多见于脊灰、乙脑、流脑。</p>',
    fever: '<h2>热型</h2><ul><li><b>稽留热</b>：&gt;39℃，24 h 波动 ≤1℃（伤寒、斑疹伤寒极期）</li><li><b>弛张热</b>：24 h 波动 &gt;1℃，最低点未达正常（败血症、伤寒缓解期、HFRS）</li><li><b>间歇热</b>：发热与无热交替，下限可达正常（疟疾、败血症）</li><li><b>回归热</b>：高热数天后消退，数天后再出现（回归热、布鲁菌病）；多次重复、持续数月 = 波状热</li><li><b>不规则热</b>：流感、败血症</li></ul><p>发热过程：体温上升期、极期、体温下降期。程度：低热 37.3～38℃，中度 38.1～39℃，高热 39.1～41℃，超高热 &gt;41℃。</p>',
    rash: '<h2>出疹时间</h2><p>水痘、风疹第 1 天，猩红热第 2 天，<b>麻疹第 3 天</b>，斑疹伤寒第 5 天，伤寒第 6 天。</p><h2>皮疹形态</h2><ul><li>斑丘疹：麻疹、登革热、风疹、伤寒（玫瑰疹）、猩红热</li><li>出血疹：HFRS、登革热、流脑</li><li>疱疹：水痘、单纯疱疹、带状疱疹、金葡菌败血症</li><li>荨麻疹：病毒性肝炎、蠕虫蚴移行症、丝虫病</li><li>焦痂：恙虫病</li></ul>',
    dx: '<h2>诊断</h2><ul><li>临床资料：特征性体征（科氏斑、玫瑰疹、假膜、米泔水样便……）</li><li>流行病学资料：地区、时间、人群分布，接触史，预防接种史</li><li>实验室：血象规律；病原学（镜检、培养、抗原、核酸）；双份血清抗体 4 倍升高；IgM 提示近期感染</li></ul><h2>治疗原则</h2><p>治疗与护理、隔离与消毒并重；一般治疗、对症治疗与病原治疗并重。</p>',
    report: '<h2>法定传染病（41 种）</h2><ul><li><b>甲类 2 种</b>：鼠疫、霍乱——2 小时内上报</li><li><b>乙类 28 种</b>：诊断后 24 小时内上报；SARS、肺炭疽按甲类管理</li><li><b>丙类 11 种</b>：流感、腮腺炎、风疹、急性出血性结膜炎、麻风病、斑疹伤寒、黑热病、棘球蚴病、丝虫病、其他感染性腹泻病、手足口病</li></ul>',
    isolate: '<h2>预防</h2><ul><li>管理传染源：报告、隔离、检疫接触者、处理携带者</li><li>切断传播途径：隔离（严密、呼吸道、消化道、血液-体液、接触、昆虫、保护性）和消毒；对消化道、虫媒传染病和寄生虫病起主导作用</li><li>保护易感人群：人工自动免疫 1～4 周产生、维持数月至数年；人工被动免疫立即生效、仅 2～3 周</li></ul>'
  };

  var TABLE = '<h2>热型、出疹时间与隔离速查</h2><div class="tw"><table><tr><th>热型</th><th>特点</th><th>代表病</th></tr><tr><td>稽留热</td><td>&gt;39℃，日差 ≤1℃</td><td>伤寒、斑疹伤寒极期</td></tr><tr><td>弛张热</td><td>日差 &gt;1℃，不到正常</td><td>败血症、伤寒缓解期、HFRS</td></tr><tr><td>间歇热</td><td>热与无热交替</td><td>疟疾、败血症</td></tr><tr><td>回归热</td><td>数天高热、数天无热</td><td>回归热、布鲁菌病</td></tr><tr><td>不规则热</td><td>无规律</td><td>流感、败血症</td></tr></table></div><div class="tw"><table><tr><th>出疹日</th><th>疾病</th></tr><tr><td>第 1 天</td><td>水痘、风疹</td></tr><tr><td>第 2 天</td><td>猩红热</td></tr><tr><td>第 3 天</td><td>麻疹</td></tr><tr><td>第 5 天</td><td>斑疹伤寒</td></tr><tr><td>第 6 天</td><td>伤寒</td></tr></table></div>';

  var ITEMS = [
    { id: 'spectrum', name: '感染谱：五种表现', short: '感染谱', group: '感染与发病', cap: '病原体被清除、隐性感染（最常见）、显性感染（最少）、病原携带状态（次之）、潜伏性感染', tourMs: 9500, draw: dSpectrum },
    { id: 'pathogen', name: '病原体的作用与免疫应答', short: '致病与免疫', group: '感染与发病', cap: '侵袭力、毒力、数量、变异性 vs 非特异性与特异性免疫；IgM 是近期感染标志；组织损伤三机制', tourMs: 8000, draw: dPathogen },
    { id: 'chain', name: '流行过程三环节', short: '三环节', group: '流行过程', cap: '传染源（名解）、传播途径、人群易感性同时存在才流行；切断任一环节流行即终止', tourMs: 9500, draw: dChain },
    { id: 'features', name: '传染病的四个基本特征', short: '四个特征', group: '流行过程', cap: '病原体、传染性、流行病学特征（散发、暴发、流行、大流行）、感染后免疫', tourMs: 8000, draw: dFeatures },
    { id: 'course', name: '病程分期、再燃与复发', short: '病程与复发', group: '临床特点', cap: '潜伏期 → 前驱期 → 症状明显期 → 恢复期；再燃：体温未正常又升；复发：热退一段时间后再现', tourMs: 9000, draw: dCourse },
    { id: 'fever', name: '五种热型', short: '热型', group: '临床特点', cap: '稽留热、弛张热、间歇热、回归热（波状热）、不规则热及代表病', tourMs: 9000, draw: dFever },
    { id: 'rash', name: '出疹时间与皮疹形态', short: '出疹', group: '临床特点', cap: '水痘风疹第 1 天、猩红热第 2 天、麻疹第 3 天、斑疹伤寒第 5 天、伤寒第 6 天；斑丘疹、出血疹、疱疹、荨麻疹、焦痂', tourMs: 9800, draw: dRash },
    { id: 'dx', name: '诊断资料与治疗原则', short: '诊断与治疗', group: '诊断与防治', cap: '临床资料、流行病学资料、实验室检查；血象规律；双份血清 4 倍升高；综合治疗原则', tourMs: 7500, draw: dDx },
    { id: 'report', name: '法定传染病分类与报告时限', short: '法定传染病', group: '诊断与防治', cap: '甲类 2 种 2 小时；乙类 28 种 24 小时，SARS、肺炭疽按甲类管理；丙类 11 种', tourMs: 8800, draw: dReport },
    { id: 'isolate', name: '隔离、消毒与预防接种', short: '隔离与免疫', group: '诊断与防治', cap: '七种隔离及代表病；疫源地消毒与预防性消毒；人工自动免疫与人工被动免疫对比', tourMs: 7500, draw: dIsolate }
  ];
  ITEMS.forEach(function (it) { it.html = HTML[it.id]; });

  var QUIZ = [
    { q: '感染过程的五种表现中最常见的是', o: ['病原体被清除', '隐性感染', '显性感染', '病原携带状态', '潜伏性感染'], a: 1, why: '隐性感染最常见，病原携带状态次之，显性感染比重最低。', id: 'spectrum' },
    { q: '潜伏性感染与病原携带状态的主要区别是', o: ['有无症状', '病原体一般不排出体外', '有无免疫应答', '病程长短', '是否需要治疗'], a: 1, why: '潜伏性感染期间病原体一般不排出体外。', id: 'spectrum' },
    { q: '乙型肝炎病毒慢性携带者的时间界限是', o: ['>1 个月', '>3 个月', '>6 个月', '>1 年', '>2 年'], a: 2, why: '一般携带 >3 个月为慢性；HBV 须超过 6 个月。', id: 'spectrum' },
    { q: '提示近期感染的抗体是', o: ['IgG', 'IgA', 'IgM', 'IgE', 'IgD'], a: 2, why: 'IgM 最早出现、持续不长；IgG 随后出现、持续久。', id: 'pathogen' },
    { q: '引起细菌性痢疾所需的最低菌量约为', o: ['10 个', '1000 个', '10 万个', '100 万个', '1 亿个'], a: 0, why: '伤寒需 10 万个菌体，菌痢仅 10 个。', id: 'pathogen' },
    { q: '传染病流行过程的三个基本条件是', o: ['病原体、宿主、环境', '传染源、传播途径、人群易感性', '自然因素、社会因素、个人行为', '病原体、传染性、免疫', '传染源、病原体、易感者'], a: 1, why: '三者同时存在才流行，切断任一环节流行即终止。', id: 'chain' },
    { q: '下列属于虫媒传播且媒介配对正确的是', o: ['疟疾—库蚊', '流行性斑疹伤寒—人虱', '黑热病—硬蜱', '恙虫病—鼠蚤', '莱姆病—白蛉'], a: 1, why: '疟疾—按蚊；黑热病—白蛉；恙虫病—恙螨；莱姆病—硬蜱；地方性斑疹伤寒—鼠蚤。', id: 'chain' },
    { q: '传染病与其他感染性疾病的主要区别是', o: ['有病原体', '有传染性', '有发热', '有免疫', '有季节性'], a: 1, why: '如流脑有传染性须隔离，耳源性脑膜炎无传染性。', id: 'features' },
    { q: '在疾病尚在进行中，同一种病原体再度侵袭而感染，称为', o: ['再感染', '重复感染', '复发', '再燃', '混合感染'], a: 1, why: '蠕虫病常见；痊愈后再感染称为再感染。', id: 'features' },
    { q: '患者进入恢复期，已热退一段时间，又出现临床表现，称为', o: ['再燃', '复发', '重复感染', '再感染', '后遗症'], a: 1, why: '体温尚未降至正常又升高为再燃。', id: 'course' },
    { q: '检疫、留验接触者的重要依据是', o: ['前驱期', '潜伏期', '症状明显期', '恢复期', '传染期'], a: 1, why: '传染期则是隔离患者的依据之一。', id: 'course' },
    { q: '24 小时内体温波动超过 1℃，但最低点未达正常，称为', o: ['稽留热', '弛张热', '间歇热', '回归热', '不规则热'], a: 1, why: '见于败血症、伤寒缓解期、HFRS。', id: 'fever' },
    { q: '伤寒极期的典型热型是', o: ['稽留热', '弛张热', '间歇热', '波状热', '不规则热'], a: 0, why: '>39℃，24 h 波动 ≤1℃。', id: 'fever' },
    { q: '按第 10 版教材，麻疹多于病程第几天出疹', o: ['第 1 天', '第 2 天', '第 3 天', '第 5 天', '第 6 天'], a: 2, why: '水痘风疹第 1 天、猩红热第 2 天、麻疹第 3 天、斑疹伤寒第 5 天、伤寒第 6 天。', id: 'rash' },
    { q: '焦痂见于', o: ['伤寒', '恙虫病', '流脑', '麻疹', 'HFRS'], a: 1, why: '焦痂发生于昆虫媒介叮咬处。', id: 'rash' },
    { q: '病毒性感染白细胞一般不高，但下列例外的是', o: ['流感', '登革热', '病毒性肝炎', '肾综合征出血热', '麻疹'], a: 3, why: 'HFRS、乙脑白细胞总数往往增加；HFRS 还可见异型淋巴细胞。', id: 'dx' },
    { q: '属于甲类传染病的是', o: ['艾滋病', '鼠疫', '肺结核', '狂犬病', '流脑'], a: 1, why: '甲类只有鼠疫、霍乱；SARS、肺炭疽属乙类但按甲类管理。', id: 'report' },
    { q: '乙类传染病（除按甲类管理者外）应在诊断后多长时间内上报', o: ['2 小时', '6 小时', '12 小时', '24 小时', '48 小时'], a: 3, why: '甲类及按甲类管理者 2 小时内。', id: 'report' },
    { q: '伤寒患者应采取', o: ['严密隔离', '呼吸道隔离', '消化道隔离', '接触隔离', '昆虫隔离'], a: 2, why: '消化道隔离：伤寒、菌痢、甲肝、戊肝、阿米巴病。', id: 'isolate' },
    { q: '关于人工被动免疫，正确的是', o: ['1–4 周后产生免疫', '维持数月至数年', '注射后立即出现免疫，维持 2–3 周', '常需接种 3 次', '主要用于计划免疫'], a: 2, why: '用于治疗外毒素所致疾病，或接触后应急。', id: 'isolate' }
  ];

  K.page({
    title: '传染病总论图解',
    sub: '感染谱与冰山，致病能力与免疫，流行过程三环节，四个基本特征，病程分期与再燃复发，热型，出疹时间，诊断资料，法定传染病，隔离与预防接种',
    items: ITEMS, quiz: QUIZ, table: TABLE, tableName: '热型与出疹速查'
  });
})();
