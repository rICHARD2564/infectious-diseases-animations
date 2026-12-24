/* 败血症与感染性休克图解：按人卫《传染病学》第 10 版第十章第一、二、四节（p325–340、p345–347）整理 */
(function () {
  'use strict';
  var Sh = window.Shell, S = Sh.S, T = Sh.T, K = window.Kit, C = K.C;
  function cl(v, a, b) { return Math.max(a, Math.min(b, v)); }

  /* ---------- 1 概念与 SIRS ---------- */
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
  function dConcept(g, q) {
    K.title(g, '四个概念 + SIRS：病原菌、毒素进没进血，有没有全身炎症', '第 10 版 p325、p336');
    // 局部病灶与血管
    var V = S('g', null, g);
    plVessel(V, 44, 104, 466, 42, { n: 13, rbc: .42 });
    K.text(V, 500, 98, '血液循环', { size: 12.5, bold: true, anchor: 'end', color: C.red });
    var F = S('g', null, g);
    S('ellipse', { cx: 108, cy: 72, rx: 50, ry: 17, fill: K.mix('#d4a017', 22), stroke: '#b8860b', 'stroke-width': 1.4 }, F);
    K.text(F, 108, 77, '局部病灶', { size: 12.5, bold: true, anchor: 'middle', color: C.amber });
    var lg = K.legend(g, 250, 78, [['var(--cn)', '病原菌', 'dot'], ['#e0a526', '毒素', 'dot']], { size: 12 });
    var bac0 = K.flow(g, 'M108,89 C110,100 128,125 160,125 L300,125', 6, { color: 'var(--cn)', r: 4.2, period: 2200, fade: true });
    var bac = K.flow(g, 'M108,89 C110,100 128,125 160,125 L505,125', 16, { color: 'var(--cn)', r: 4.2, period: 4200 });
    var tox = K.flow(g, 'M140,86 C160,96 180,113 210,113 L505,113', 12, { color: '#e0a526', r: 2.8, period: 3000 });
    var clr = K.text(g, 312, 130, '被清除', { size: 12.5, bold: true, color: C.green });
    var MG = S('g', null, g);
    [[330, 176], [440, 176]].forEach(function (p) {
      S('line', { x1: p[0], y1: 146, x2: p[0], y2: 166, stroke: '#b8860b', 'stroke-width': 2 }, MG);
      S('circle', { cx: p[0], cy: p[1], r: 10, fill: K.mix('#d4a017', 35), stroke: '#b8860b', 'stroke-width': 1.6 }, MG);
    });
    K.text(MG, 458, 181, '迁徙性脓肿', { size: 12.5, bold: true, color: C.amber });
    var defs = [
      ['菌血症', '病原菌入血后迅速被机体清除，未引起明显全身炎症反应', C.green],
      ['毒血症', '病原菌在局部繁殖，只有毒素入血，病原菌不入血', C.amber],
      ['败血症', '病原菌侵入血液循环，生长繁殖、产生大量毒素，诱发 SIRS 的急性全身性感染', C.red],
      ['脓毒败血症', '败血症 + 原发性或迁徙性化脓性病灶', C.purple]
    ];
    var cards = defs.map(function (d, i) { return K.card(g, i % 2 ? 272 : 24, 0, 238, 0, d[0], d[1], { color: d[2], size: 13.5 }); });
    // 两行取齐
    function place(c, y) { var dy = y - (+c.rect.getAttribute('y')); c.g.setAttribute('transform', 'translate(0,' + dy + ')'); c.bottom += dy; }
    place(cards[0], 196); place(cards[1], 196);
    var b1 = Math.max(cards[0].bottom, cards[1].bottom);
    [0, 1].forEach(function (i) { cards[i].rect.setAttribute('height', b1 - 196); });
    place(cards[2], b1 + 10); place(cards[3], b1 + 10);
    var b2 = Math.max(cards[2].bottom, cards[3].bottom);
    [2, 3].forEach(function (i) { cards[i].rect.setAttribute('height', b2 - b1 - 10); });
    var bsi = K.para(g, 24, b2 + 26, '败血症 + 菌血症 = 血流感染（BSI）；败血症是严重的血流感染。现倾向用“脓毒症”取代“败血症”，但四个概念更全面。', { size: 13, width: 490, cls: 't-mut' });
    // SIRS 判定
    var sc = K.card(g, 540, 56, 396, 214, 'SIRS（全身炎症反应综合征）：≥2 项', [], { color: C.purple });
    var crit = ['① 体温 >38℃ 或 <36℃', '② 心率 >90 次/min', '③ 呼吸 >20 次/min，或过度通气 PaCO₂ <32 mmHg', '④ 白细胞 >12×10⁹/L 或 <4×10⁹/L，或杆状核（未成熟）粒细胞 >10%'];
    var cy = 112, cg = crit.map(function (s) { var p = K.para(g, 556, cy, s, { size: 13.5, width: 366 }); cy = p.y + 6; return p.g; });
    var cn = K.para(g, 556, cy + 4, '感染以外：创伤、大面积烧伤、急性胰腺炎、恶性肿瘤也可引起 SIRS', { size: 12.5, width: 366, cls: 't-mut' });
    var s3 = K.card(g, 540, 284, 396, 0, '脓毒症新标准（Sepsis-3，p336）', ['脓毒症 = 感染 + SOFA 较基线升高 ≥2 分', 'qSOFA ≥2 项（呼吸 ≥22 次/min、意识改变、收缩压 ≤100 mmHg）→ 进一步评估器官功能', '感染性休克 = 脓毒症 + 充分补液后仍需血管活性药维持 MAP ≥65 mmHg，且血乳酸 >2 mmol/L'], { color: C.blue, size: 13, gap: 4 });
    var tip = K.text(g, 540, s3.bottom + 26, '名解真题：SIRS；败血症、菌血症要能区分', { size: 13, bold: true, color: C.acc });
    q.show(F, 0); q.show(V, 0); q.show(lg, 200);
    q.show(cards[0].g, 400); q.show(cards[1].g, 2800); q.show(cards[2].g, 5400); q.show(cards[3].g, 8000);
    q.show(sc.g, 5400); cg.forEach(function (c, i) { q.show(c, 5800 + i * 450); }); q.show(cn.g, 7700);
    q.show(bsi.g, 8600); q.show(s3.g, 9000); q.show(tip, 9400);
    MG.setAttribute('opacity', 0); clr.setAttribute('opacity', 0);
    q.tick = function (t) {
      var ph = t < 2600 ? 0 : t < 5200 ? 1 : t < 7800 ? 2 : 3;
      bac0.on = ph === 0; bac.on = ph >= 2; tox.on = ph >= 1;
      bac0.tick(t); bac.tick(t); tox.tick(t);
      clr.setAttribute('opacity', ph === 0 ? 1 : 0);
      MG.setAttribute('opacity', ph === 3 ? 1 : 0);
      cards.forEach(function (c, i) { c.rect.setAttribute('stroke-width', i === ph ? 3 : 1.4); });
    };
  }

  /* ---------- 2 共同临床表现 ---------- */
  function dCommon(g, q) {
    K.title(g, '败血症的共同表现：六条（2024 简答）', '第 10 版 p326–327');
    var P = K.person(g, 480, 80, 1.12, {});
    var mk = [
      P.mark('head', 'ring', { r: 30, color: C.red }),
      P.mark('chest', 'pete', { r: 26, n: 18 }),
      P.mark([-22, 268], 'pain', {}),
      S('g', null, P.marks),
      P.mark('armL', 'flush', { rx: 8, ry: 6, op: .6 }),
      P.mark('chestL', 'ring', { r: 10, color: C.amber, dash: '3 2' })
    ];
    var liver = P.mark('ruq', 'organ', { rx: 18, ry: 9, color: '#9b3b2f' }), spleen = P.mark('luq', 'organ', { rx: 9, ry: 6, color: 'var(--cn)' });
    mk[3].appendChild(liver); mk[3].appendChild(spleen);
    var bone = P.mark('calfL', 'ring', { r: 9, color: C.amber, dash: '3 2' });
    mk[5].appendChild(bone);
    var L = [
      ['毒血症状', ['寒战、高热（多弛张热或间歇热）', '头痛、关节痛、乏力，脉搏和呼吸增快，可有胃肠道症状', '重者：中毒性脑病、心肌炎、肠麻痹、休克、DIC'], C.red, 'head'],
      ['皮疹', ['瘀点多见：躯干、四肢、口腔黏膜、眼结膜，数量少', '也可荨麻疹、猩红热样皮疹、脓疱疹、瘀斑', '铜绿假单胞菌：坏死性皮疹'], C.pink, 'chest'],
      ['关节损害', ['G⁺ 球菌和产碱杆菌败血症多见', '膝等大关节红肿、疼痛、活动受限，少数积液或积脓'], C.orange, [-22, 268]]
    ];
    var R = [
      ['肝脾大', ['常为轻度肿大', '并发中毒性肝炎或肝脓肿时肝显著肿大、压痛，可有黄疸'], C.purple, 'ruq'],
      ['原发病灶', ['毛囊炎、痈或脓肿，皮肤烧伤、压疮', '呼吸道、胆道、消化道、泌尿生殖道感染，开放性创伤感染'], C.amber, 'armL'],
      ['迁徙性病灶', ['多见于病程较长的 G⁺ 球菌和厌氧菌败血症', '第 2 周起转移性脓肿：皮下及深部软组织、肺脓肿、骨髓炎、关节炎、心包炎', '少数并发感染性心内膜炎'], C.teal, 'chestL']
    ];
    var shows = [];
    function col(list, x, side) {
      var y = 58;
      list.forEach(function (d) {
        var c = K.card(g, x, y, 300, 0, d[0], d[1], { color: d[2], size: 12.5, tsize: 14.5, gap: 2 });
        var a = P.at(d[3]), ex = side < 0 ? x + 300 : x, ey = (y + c.bottom) / 2;
        var ln = S('path', { d: 'M' + ex + ',' + ey + ' L' + (ex + side * -26) + ',' + ey + ' L' + a[0].toFixed(1) + ',' + a[1].toFixed(1), fill: 'none', stroke: d[2], 'stroke-width': 1.3, 'stroke-dasharray': '4 3' }, g);
        shows.push([c.g, ln]);
        y = c.bottom + 10;
      });
    }
    col(L, 24, -1); col(R, 636, 1);
    // 迁徙灶再连一条到小腿（骨髓炎）
    var last = shows[5][1], bA = P.at('calfL');
    var ln2 = S('path', { d: 'M636,' + last.getAttribute('d').split(' ')[0].split(',')[1] + ' L610,' + last.getAttribute('d').split(' ')[0].split(',')[1] + ' L' + bA[0].toFixed(1) + ',' + bA[1].toFixed(1), fill: 'none', stroke: C.teal, 'stroke-width': 1.3, 'stroke-dasharray': '4 3' }, g);
    var order = [0, 1, 2, 3, 4, 5];
    order.forEach(function (k, i) { q.show(shows[k][0], 500 + i * 1100); q.show(shows[k][1], 500 + i * 1100); q.show(mk[k], 500 + i * 1100); });
    q.show(ln2, 500 + 5 * 1100);
    var tip = K.text(g, 480, 520, '答题：毒血症状 + 皮疹 + 关节损害 + 肝脾大 + 原发病灶 + 迁徙性病灶', { size: 14, bold: true, anchor: 'middle', color: C.acc });
    q.show(tip, 7200);
    var ring = mk[0].firstChild;
    q.tick = function (t) { if (ring) ring.setAttribute('r', (30 + Math.sin(t / 260) * 2.5).toFixed(1)); };
  }

  /* ---------- 3 G⁺ 与 G⁻ 败血症 ---------- */
  function dGpgn(g, q) {
    K.title(g, 'G⁺ 与 G⁻ 败血症对比（G⁻ 特点：2026 简答）', '第 10 版 p325–327');
    var gr = K.grid(g, {
      x: 24, y: 56, cols: [96, 296, 296], rh: 48, hh: 34, size: 12.5,
      head: ['', 'G⁺ 菌败血症', 'G⁻ 菌败血症'],
      rows: [
        ['常见病原', '金葡菌最常见（MRSA 等耐药菌增多），肠球菌、链球菌', '肠杆菌科（大肠埃希菌、克雷伯菌），铜绿假单胞菌、不动杆菌'],
        ['原发病灶', '严重痈、急性蜂窝织炎、骨与关节化脓症、大面积烧伤', '病前情况较差，多有严重基础病；原发于肺、泌尿道、腹膜、胆道'],
        ['热型', '发病急，寒战、高热，弛张热或稽留热', '寒战开始，间歇发热，可体温不升或低于正常'],
        ['皮疹', '多形性皮疹、脓点常见，可有脓疱疹', '少见；铜绿假单胞菌可致坏死性皮疹'],
        ['关节', '约 1/4 伴大关节红肿、疼痛', '少见'],
        ['迁徙灶', '常见：腰背、四肢及肺、肝脓肿；瓣膜病老人、静脉药瘾者易并发心内膜炎', '少见'],
        ['感染性休克', '较少见', '发生率高、发生早、持续时间长（内毒素）']
      ],
      hcolor: function (ci) { return ci === 1 ? C.purple : ci === 2 ? C.red : null; },
      boldCell: function (ri, ci) { return ri === 6 && ci === 2; },
      color: function (ri, ci) { return ri === 6 && ci === 2 ? C.red : null; }
    });
    gr.rows.forEach(function (r, i) { q.show(r, 600 + i * 800); });
    gr.cols.forEach(function (c, i) { if (i) q.show(c, 600); });
    var tpl = K.card(g, 24, 440, 688, 0, '答题模板：G⁻ 败血症的特点', '病前情况差、有基础病 → 原发于肺、尿路、腹膜、胆道 → 寒战后间歇发热或体温不升 → 中毒症状重，休克多、早、长', { color: C.red, size: 13.5 });
    q.show(tpl.g, 6400);
    var an = K.card(g, 728, 56, 208, 0, '厌氧菌败血症', ['入侵途径：胃肠道、女性生殖道，其次压疮、坏疽', '黄疸、脓毒性血栓性静脉炎、转移性化脓灶', '约 30% 发生休克或 DIC'], { color: C.amber, size: 12.5, tsize: 14.5, gap: 2 });
    var fu = K.card(g, 728, an.bottom + 10, 208, 0, '真菌败血症', ['老年、体弱、久病者', '似 G⁻ 败血症，病情重；偶仅低热或不发热，可被细菌感染掩盖', '病死率 20%–40%'], { color: C.teal, size: 12.5, tsize: 14.5, gap: 2 });
    var hint = K.card(g, 728, fu.bottom + 10, 208, 0, '化验线索', ['鲎试验（内毒素）→ G⁻ 菌', 'G 试验、GM 试验 → 真菌'], { color: C.blue, size: 12.5, tsize: 14.5, gap: 2 });
    q.show(an.g, 7000); q.show(fu.g, 7600); q.show(hint.g, 8200);
    q.tick = function (t) { var k = Math.floor(Math.max(0, t - 600) / 800); gr.hlRow(t > 600 && k < 7 ? k : -1); };
  }

  /* ---------- 4 特殊人群与鉴别 ---------- */
  function dSpecial(g, q) {
    K.title(g, '特殊类型败血症与鉴别诊断', '第 10 版 p327–329');
    var cs = [
      ['老年人败血症', '👴', ['免疫功能差，局部或肺部感染后易发生；由压疮侵入常见', '以大肠埃希菌、克雷伯菌等 G⁻ 菌及厌氧菌为主', '易并发心内膜炎；可死于心、肺、脑、肾衰竭'], C.blue],
      ['新生儿败血症', '👶', ['母亲产道感染、吸入感染羊水，或经脐带、皮肤侵入', '以大肠埃希菌、B 组溶血性链球菌为主', '食欲缺乏、呕吐、精神萎靡、呼吸困难、惊厥；血脑屏障不健全，易并发颅内感染'], C.pink],
      ['烧伤败血症', '🔥', ['多在烧伤后 2 周（最早 36 小时）；早期单一菌，晚期混合感染或真菌', '金葡菌、铜绿假单胞菌、大肠埃希菌、变形杆菌为主', '过高热（>41℃）或低体温，多弛张热；易麻痹性肠梗阻、意识障碍'], C.orange],
      ['医院感染败血症', '🏥', ['占败血症 30%–50%；有严重基础病或较大手术史', '肺炎克雷伯菌、聚团肠杆菌多见；高营养液中假丝酵母菌易生长', '常被基础病掩盖：发热或低温，白细胞增高或正常；预后差'], C.purple],
      ['免疫功能低下者', '🛡️', ['MRSA、肺炎链球菌、肠球菌、大肠埃希菌、肺炎克雷伯菌、假丝酵母菌等', '不典型：发热可为唯一症状，也可低体温、低血压、休克或 MOF'], C.teal],
      ['鉴别诊断', '🔍', ['成人 Still 病：毒血症状轻，皮疹短暂反复，多次血、骨髓培养阴性，抗菌药无效而激素或吲哚美辛有效', '伤寒：多无寒战，相对缓脉、表情淡漠，嗜酸性粒细胞减少', '粟粒型结核：结核史、盗汗潮热，胸片粟粒影（早期可阴性）'], C.red]
    ];
    var made = [], y = [56, 56];
    cs.forEach(function (d, i) {
      var col = i % 2, x = col ? 488 : 24;
      var c = K.card(g, x, y[col], 448, 0, d[0], d[2], { color: d[3], size: 12.5, tsize: 14.5, gap: 2 });
      var ic = K.icon(c.g, x + 424, y[col] + 20, d[1], 20);
      made.push(c);
      if (col) { var bot = K.equalize([made[i - 1], c]); y = [bot + 10, bot + 10]; }
    });
    made.forEach(function (c, i) { q.show(c.g, 400 + i * 1000); });
  }

  /* ---------- 5 实验室检查与诊断 ---------- */
  function dLab(g, q) {
    K.title(g, '确诊靠血培养：抗菌药前、寒战高热时、不同部位、多次', '第 10 版 p328–329');
    var ch = K.chart(g, { x: 74, y: 112, w: 400, h: 124, x0: 0, x1: 72, y0: 36, y1: 41.2, ylabel: '体温 ℃',
      xticks: [[0, '第 1 天'], [24, '第 2 天'], [48, '第 3 天'], [72, '']], yticks: [[37, '37'], [39, '39'], [41, '41']], grid: true,
      series: [{ pts: [[0, 37.4], [5, 37.8], [8, 40.4], [12, 38.3], [20, 37.6], [27, 38.2], [30, 40.6], [35, 38.4], [44, 37.6], [51, 38.3], [54, 40.5], [59, 38.4], [72, 37.8]], color: C.red, width: 3 }] });
    var draws = [[8, '左臂'], [30, '右臂'], [54, '股静脉']].map(function (d) {
      var G = S('g', null, g), x = ch.X(d[0]), y = ch.Y(40.6) - 12;
      S('rect', { x: x - 5, y: y - 22, width: 10, height: 22, rx: 3, fill: K.mix('#c0392b', 30), stroke: '#c0392b', 'stroke-width': 1.3 }, G);
      S('rect', { x: x - 5, y: y - 9, width: 10, height: 9, rx: 2, fill: '#c0392b' }, G);
      K.text(G, x, y - 28, '采血 · ' + d[1], { size: 12, bold: true, anchor: 'middle', color: C.red });
      return G;
    });
    var ttl = K.text(g, 74, 66, '寒战、高热时采血阳性率高（每次 5–10 ml，同时需氧 + 厌氧 + 真菌）', { size: 13, bold: true, color: C.ink });
    var bc = K.card(g, 520, 56, 416, 0, '血培养：确诊依据', ['用抗菌药物前，寒战、高热时采血', '不同部位采血、多次送检，每次 5–10 ml', '尽量同时作需氧、厌氧和真菌培养', '已用抗菌药者：培养基加硫酸镁、β-内酰胺酶等，或血块培养'], { color: C.red, size: 13, gap: 3 });
    var bm = K.card(g, 520, bc.bottom + 10, 416, 0, '骨髓培养', ['骨髓中细菌多、受抗菌药物影响小 → 阳性率高于血培养', '可代替血培养，或血培养 + 骨髓培养'], { color: C.purple, size: 13, gap: 3 });
    var ot = K.card(g, 520, bm.bottom + 10, 416, 0, '其他检查', ['体液培养：脓液、胸腹水、脑脊液、瘀点挤液涂片或培养', 'G 试验（1,3-β-D 葡聚糖）、GM 试验 → 真菌；鲎试验 → G⁻ 内毒素', 'PCT >0.5 μg/L 提示细菌感染，并可动态监测指导疗程'], { color: C.blue, size: 13, gap: 3 });
    var wb = K.card(g, 24, 276, 470, 0, '血象', ['白细胞多 (10–30)×10⁹/L，中性粒细胞↑，核左移、中毒颗粒', '免疫反应差及少数 G⁻ 败血症：白细胞可正常或降低，但中性粒百分比仍高', '并发 DIC 时血小板减少；病程长可有贫血'], { color: C.amber, size: 13, gap: 3 });
    var dx = K.card(g, 24, wb.bottom + 10, 470, 0, '诊断', ['疑诊：急性高热，白细胞及中性粒明显升高，不限于某一系统感染；局部感染加重、抗菌药控制不住、出现迁徙灶，或留置导管者发热、低血压、少尿', '确诊：血培养和/或骨髓培养阳性'], { color: C.green, size: 13, gap: 3 });
    q.show(ttl, 200);
    draws.forEach(function (d, i) { q.show(d, [900, 2400, 3900][i]); });
    q.show(bc.g, 4400); q.show(bm.g, 5200); q.show(wb.g, 6000); q.show(ot.g, 6800); q.show(dx.g, 7600);
    q.tick = function (t) { ch.to(t / 4400 * 72, false); };
  }

  /* ---------- 6 感染性休克分期与诊断 ---------- */
  function dShock(g, q) {
    K.title(g, '感染性休克：早期 → 中期 → 晚期（DIC + MODS）', '第 10 版 p331–336');
    var ch = K.chart(g, { x: 74, y: 86, w: 450, h: 160, x0: 0, x1: 3, y0: 0, y1: 130, ylabel: 'mmHg',
      xticks: [[0, ''], [1, ''], [2, ''], [3, '']], yticks: [[40, '40'], [80, '80'], [120, '120']], grid: true,
      bands: [{ from: 0, to: 1, label: '休克早期', color: C.amber }, { from: 1, to: 2, label: '休克中期', color: C.orange }, { from: 2, to: 3, label: '休克晚期', color: C.red }],
      series: [
        { pts: [[0, 118], [0.4, 110], [0.9, 98], [1.2, 84], [1.6, 74], [2.0, 66], [2.5, 57], [3, 50]], color: C.red, width: 3.2, label: '收缩压', lpos: [2.55, 66] },
        { pts: [[0, 42], [0.5, 32], [1, 26], [1.5, 21], [2, 17], [3, 12]], color: C.blue, width: 2.4, dash: '6 4', label: '脉压', lpos: [2.55, 24] }
      ] });
    var h80 = ch.hline(80, C.orange, '80 mmHg', { anchor: 'start' });
    var st = [
      ['早期：交感兴奋', ['神志清，但烦躁、焦虑', '面色苍白、口唇甲床轻度发绀、肢端湿冷', '心率快、呼吸深快；血压正常或偏低，脉压小，尿少', '眼底和甲皱：动脉痉挛'], C.amber],
      ['中期：低血压', ['收缩压 <80 mmHg、脉压小，脉搏细速', '心音低钝，浅静脉萎陷；呼吸浅快、发绀', '皮肤湿冷、花斑；烦躁、嗜睡或意识不清', '尿量进一步减少甚至无尿'], C.orange],
      ['晚期：DIC + MODS', ['顽固性低血压，皮肤黏膜、内脏、腔道广泛出血', '急性肾衰竭、心功能不全、ARDS（PaO₂/FiO₂ ≤200）、脑功能障碍、肝衰竭、胃肠功能紊乱'], C.red]
    ];
    var cards = st.map(function (d, i) { return K.card(g, 24 + i * 312, 290, 296, 0, d[0], d[1], { color: d[2], size: 12.5, tsize: 14.5, gap: 2 }); });
    var bot = K.equalize(cards);
    cards.forEach(function (c, i) { q.show(c.g, 300 + i * 2000); });
    var dg = K.card(g, 556, 56, 380, 0, '诊断与预警（p336）', ['休克：血压下降、脉压减小、心率快、呼吸促、皮肤苍白湿冷或花斑、发绀、尿少、烦躁或意识障碍', '预警：体温骤升 >40.5℃ 或骤降 <36℃；非神经系统感染出现神志改变；肢端与躯干温差增大；心率与体温不平行', '暖休克 = 高排低阻（少数）；冷休克 = 低排高阻（多数）'], { color: C.blue, size: 12.5, tsize: 14.5, gap: 3 });
    q.show(dg.g, 6400);
    var nt = K.text(g, 24, bot + 26, '常见病因：G⁻ 菌败血症、暴发型流脑、中毒性肺炎、化脓性胆管炎、腹腔感染、中毒性菌痢；HFRS 也易休克', { size: 13, cls: 't-mut' });
    q.show(nt, 6800);
    q.tick = function (t) {
      var v = ch.to(t / 6000 * 3);
      if (t > 6200) ch.full();
    };
  }

  /* ---------- 7 感染性休克的治疗 ---------- */
  function dShocktx(g, q) {
    K.title(g, '感染性休克的治疗：抗感染 + 抗休克', '第 10 版 p337–340');
    var X = [60, 300, 560, 860], lab = ['拟诊感染性休克', '1 小时内（≤3 h）', '3 小时内', '6 小时内'];
    var ru = S('g', null, g);
    S('line', { x1: 60, y1: 78, x2: 900, y2: 78, stroke: 'var(--mut)', 'stroke-width': 2 }, ru);
    X.forEach(function (x, i) { S('circle', { cx: x, cy: 78, r: 5, fill: 'var(--acc)' }, ru); K.text(ru, x, 66, lab[i], { size: 12.5, bold: true, anchor: i === 0 ? 'start' : i === 3 ? 'end' : 'middle', color: C.acc }); });
    var clk = S('circle', { cx: 60, cy: 78, r: 8, fill: 'none', stroke: 'var(--acc)', 'stroke-width': 2.5 }, g);
    var top = [
      [200, '抗菌药物', '先留培养，立即经验用药：强力、广谱、足量杀菌剂', C.red],
      [440, '初始复苏', '晶体液 ≥30 ml/kg', C.blue],
      [636, '复苏目标', 'CVP 8–12 mmHg · MAP ≥65 mmHg · 尿量 >0.5 ml/(kg·h) · ScvO₂ >70% · 乳酸恢复正常', C.green]
    ];
    var pos = [[150, 250], [414, 208], [636, 300]];
    var tb = top.map(function (d, i) { return K.card(g, pos[i][0], 92, pos[i][1], 0, d[1], d[2], { color: d[3], size: 12.5, tsize: 14, gap: 2 }); });
    var amb = K.icon(g, 86, 128, '🚑', 34);
    q.show(amb, 200);
    var tbot = K.equalize(tb);
    tb.forEach(function (c, i) { q.show(c.g, 600 + i * 1400); });
    var cs = [
      ['补充血容量', ['晶体液为主（平衡盐液）；胶体无显著获益', '先快后慢、先多后少；补液试验：30 min 内晶体 ≥1000 ml 或胶体 300–500 ml', '达标：神清肢暖、SBP >90、脉压 >30 mmHg、脉率 <120、尿量 >0.5 ml/(kg·h)'], C.blue],
      ['纠正酸中毒', ['动脉血 pH <7.0 时用', '5% 碳酸氢钠首剂 100–250 ml，1–4 h 后复查血气', '根本在改善微循环灌注'], C.purple],
      ['血管活性药', ['去甲肾上腺素首选；不够加抗利尿激素，再加肾上腺素', '多巴胺：心动过缓等患者的替代', '冷休克充分扩容后可用扩血管药：酚妥拉明、山莨菪碱、东莨菪碱'], C.red],
      ['糖皮质激素', ['需持续用血管活性药者：小剂量氢化可的松 200–300 mg/d 静滴', '不再需要升压药即停用；注意继发感染、高血糖'], C.amber],
      ['维护器官功能', ['心：控制输液，强心（西地兰）；肺：吸氧、必要时机械通气', '肾：补足容量后尿仍少用甘露醇或呋塞米；脑水肿：脱水、山莨菪碱', 'DIC：确诊后及早肝素 0.5–1.0 mg/kg'], C.teal],
      ['去除感染灶', ['寻找并处理原发灶和迁徙灶', '更换留置导管、脓肿外科引流、清除坏死组织'], C.green]
    ];
    var made = [], y0 = tbot + 14;
    cs.forEach(function (d, i) {
      var c = K.card(g, 24 + (i % 3) * 308, y0, 296, 0, d[0], d[1], { color: d[3] || d[2], size: 12.5, tsize: 14.5, gap: 2 });
      made.push(c);
      if (i % 3 === 2) { y0 = K.equalize(made.slice(i - 2, i + 1)) + 10; }
    });
    made.forEach(function (c, i) { q.show(c.g, 4400 + i * 700); });
    q.tick = function (t) {
      var u = cl(t / 4200, 0, 1), x = u < 0.33 ? 60 + (300 - 60) * u / 0.33 : u < 0.66 ? 300 + (560 - 300) * (u - 0.33) / 0.33 : 560 + (860 - 560) * (u - 0.66) / 0.34;
      clk.setAttribute('cx', x.toFixed(1));
    };
  }

  /* ---------- 8 病原治疗：按菌选药 ---------- */
  function dAbx(g, q) {
    K.title(g, '按病原选药：MRSA 用糖肽类，ESBLs 用碳青霉烯', '第 10 版 p329–331');
    var gr = K.grid(g, {
      x: 24, y: 56, cols: [176, 500], rh: 42, hh: 32, size: 12.5,
      head: ['病原', '可选药物'],
      rows: [
        ['社区 G⁺ 球菌', '不产酶金葡、A 组溶血性链球菌：青霉素 G 或苯唑西林；或一代头孢（头孢唑林）'],
        ['B 组溶血性链球菌', '一代头孢，或联合氨基糖苷类'],
        ['MRSA（医院葡萄球菌败血症 90% 以上）', '万古霉素、去甲万古霉素、替考拉宁，或利奈唑胺；可联合利福平'],
        ['肠球菌', '糖肽类，或氨苄西林 + 氨基糖苷类'],
        ['非多重耐药 G⁻ 菌', '按药敏：三代头孢（头孢噻肟、头孢曲松）或四代头孢（头孢吡肟）'],
        ['产 ESBLs 肠杆菌科', '碳青霉烯类（亚胺培南、美罗培南等），或头孢哌酮/舒巴坦、哌拉西林/他唑巴坦'],
        ['MDR / XDR G⁻ 菌', 'MDR：头孢哌酮/舒巴坦等 ± 阿米卡星、米诺环素或喹诺酮；XDR：替加环素、多黏菌素等 2–3 药联合'],
        ['XDR 铜绿假单胞菌', '多黏菌素、环丙沙星、头孢他啶、头孢吡肟、哌拉西林/他唑巴坦、碳青霉烯类（不含厄他培南）联合'],
        ['厌氧菌', '甲硝唑、替硝唑、奥硝唑；头孢西丁、头孢替坦，亚胺培南/西司他丁；兼顾需氧菌'],
        ['真菌', '氟康唑、伊曲康唑、伏立康唑；两性霉素 B（毒性大，可用脂质体）；卡泊芬净']
      ],
      boldCell: function (ri, ci) { return ri === 2 || ri === 5; },
      color: function (ri, ci) { return ci === 1 && (ri === 2 || ri === 5) ? C.red : null; }
    });
    gr.rows.forEach(function (r, i) { q.show(r, 400 + i * 600); });
    gr.cols.forEach(function (c, i) { if (i) q.show(c, 400); });
    var a = K.card(g, 712, 56, 224, 0, '降阶梯治疗', ['危重、病原未明：先用强力广谱（碳青霉烯类、糖肽类）', '拿到药敏或好转 → 换窄谱目标治疗', '缺点：二重感染、菌群失调、诱导耐药'], { color: C.purple, size: 12.5, tsize: 14.5, gap: 2 });
    var b = K.card(g, 712, a.bottom + 10, 224, 0, '疗程', ['一般 2 周左右', '体温正常、症状体征消失后再用 5–10 天', '有迁徙灶适当延长；心内膜炎 4–6 周', '可动态监测 PCT'], { color: C.green, size: 12.5, tsize: 14.5, gap: 2 });
    var c = K.card(g, 712, b.bottom + 10, 224, 0, '联合用药', '早期或病原未明时可两药联合；好转后单药有效就别联合', { color: C.amber, size: 12.5, tsize: 14.5 });
    q.show(a.g, 6600); q.show(b.g, 7200); q.show(c.g, 7800);
    q.tick = function (t) { var k = Math.floor(Math.max(0, t - 400) / 600); gr.hlRow(t > 400 && k < 10 ? k : -1); };
  }

  /* ---------- 9 抗菌药物应用原则与 PK/PD ---------- */
  function dPrinciple(g, q) {
    K.title(g, '抗菌药物：定义、基本原则与 PK/PD', '第 10 版 p345–347');
    var d1 = K.card(g, 24, 56, 440, 0, '名解：抗菌药物', '具有杀菌或抑菌活性、主要供全身应用（含口服、肌注、静注、静滴，部分也可局部用）治疗细菌、真菌等感染的药物；包括抗生素，磺胺、硝咪唑、喹诺酮、呋喃类等化学合成药，以及抗结核、抗真菌药', { color: C.acc, size: 13 });
    var d2 = K.card(g, 24, d1.bottom + 10, 440, 0, '临床应用基本原则', ['细菌性感染是唯一指征：病毒感染用之无效；部分可预防用药（某些外科手术、霍乱或流脑接触者、粒细胞缺乏者）', '先明确感染部位、类型，留标本做培养和药敏', '危重者结合本地耐药情况经验治疗 → 按药敏目标治疗', '按 PK/PD 制订方案；按肝肾功能、年龄调整'], { color: C.green, size: 13, gap: 3 });
    var d3 = K.card(g, 24, d2.bottom + 10, 440, 0, '特殊人群', ['肾功能减退：氨基糖苷类等需调整方案；四环素、呋喃妥因不宜用', '新生儿不宜肌注；老年人按肾功能调剂量', '喹诺酮类：儿童、孕妇、哺乳期避免（伤寒、菌痢改用三代头孢）'], { color: C.amber, size: 13, gap: 3 });
    q.show(d1.g, 300); q.show(d2.g, 1200); q.show(d3.g, 2100);
    // 时间依赖性：q8h
    function concA(tt) { var s = 0; [0, 8, 16].forEach(function (d) { if (tt >= d) s += 10 * Math.exp(-0.35 * (tt - d)); }); return s; }
    var pa = [], pb = [];
    for (var i = 0; i <= 96; i++) {
      var tt = i / 4;
      [8, 16].forEach(function (d) { if (Math.abs(tt - d) < 1e-6) pa.push([d - 0.01, concA(d - 0.01)]); });
      pa.push([tt, concA(tt)]);
      pb.push([tt, 40 * Math.exp(-0.25 * tt)]);
    }
    var tA = K.text(g, 500, 70, '时间依赖性（T>MIC）：一日分次给药', { size: 13.5, bold: true, color: C.blue });
    var A = K.chart(g, { x: 520, y: 84, w: 400, h: 96, x0: 0, x1: 24, y0: 0, y1: 11, noY: false,
      xticks: [[0, '0'], [8, '8 h'], [16, '16 h'], [24, '24 h']],
      bands: [{ from: 0, to: 3.96, label: '', color: C.blue }, { from: 8, to: 11.96, label: '', color: C.blue }, { from: 16, to: 19.96, label: '', color: C.blue }],
      series: [{ pts: pa, color: C.blue, width: 2.6, lin: true }] });
    A.hline(2.5, C.red, 'MIC');
    K.text(A.g, A.X(1.98), 176, 'T>MIC', { size: 11.5, bold: true, anchor: 'middle', color: C.blue });
    var lA = K.para(g, 500, 218, 'T>MIC 需超过给药间隔的 40%：青霉素类、头孢菌素类、碳青霉烯类、氨曲南、多数大环内酯类、克林霉素', { size: 12.5, width: 436, cls: 't-mut' });
    var tB = K.text(g, 500, 276, '浓度依赖性（Cmax/MIC、AUC/MIC）：每日 1 次足量', { size: 13.5, bold: true, color: C.purple });
    var B = K.chart(g, { x: 520, y: 290, w: 400, h: 96, x0: 0, x1: 24, y0: 0, y1: 42,
      xticks: [[0, '0'], [8, '8 h'], [16, '16 h'], [24, '24 h']],
      series: [{ pts: pb, color: C.purple, width: 2.6, lin: true }] });
    B.hline(2.5, C.red, 'MIC');
    var lB = K.para(g, 500, 424, '氨基糖苷类、氟喹诺酮类、甲硝唑、达托霉素、两性霉素 B', { size: 12.5, width: 436, cls: 't-mut' });
    var lC = K.para(g, 500, 452, '长 PAE 的时间依赖性（看 AUC/MIC）：万古霉素、替考拉宁、阿奇霉素、四环素、利奈唑胺', { size: 12.5, width: 436, cls: 't-mut' });
    q.show(tA, 2600); q.show(A.g, 2600); q.show(lA.g, 4200); q.show(tB, 4600); q.show(B.g, 4600); q.show(lB.g, 6200); q.show(lC.g, 6800);
    q.tick = function (t) {
      A.to(cl((t - 2600) / 1600 * 24, 0, 24), false);
      B.to(cl((t - 4600) / 1600 * 24, 0, 24), false);
    };
  }

  var HTML = {
    concept: '<h2>四个概念</h2><ul><li><b>菌血症</b>：病原菌入血后迅速被清除，无明显全身炎症反应</li><li><b>毒血症</b>：病原菌在局部繁殖，毒素入血，病原菌不入血</li><li><b>败血症</b>：病原菌侵入血液循环并生长繁殖、产生大量毒素，诱发 SIRS 的急性全身性感染</li><li><b>脓毒败血症</b>：败血症 + 原发性或迁徙性化脓性病灶</li><li>败血症 + 菌血症 = 血流感染（BSI）</li></ul><div class="box tip"><b class="t">名词解释·SIRS</b>全身炎症反应综合征，具备下列 2 项或以上：①体温 &gt;38℃ 或 &lt;36℃；②心率 &gt;90 次/min；③呼吸 &gt;20 次/min 或 PaCO₂ &lt;32 mmHg；④白细胞 &gt;12×10⁹/L 或 &lt;4×10⁹/L，或杆状核粒细胞 &gt;10%。除感染外，创伤、烧伤、急性胰腺炎、恶性肿瘤等也可引起。</div><p>Sepsis-3（p336）：感染 + SOFA 升高 ≥2 分 = 脓毒症；qSOFA（呼吸 ≥22 次/min、意识改变、收缩压 ≤100 mmHg）≥2 项提示需评估；充分补液后仍需血管活性药维持 MAP ≥65 mmHg 且乳酸 &gt;2 mmol/L = 感染性休克。</p>',
    common: '<h2>败血症共同表现（简答）</h2><ol><li><b>毒血症状</b>：寒战、高热，多为弛张热或间歇热；头痛、关节痛、乏力，脉搏和呼吸加快；重者中毒性脑病、中毒性心肌炎、肠麻痹、感染性休克、DIC</li><li><b>皮疹</b>：瘀点最多见（躯干、四肢、口腔黏膜、眼结膜），也可荨麻疹、猩红热样皮疹、脓疱疹；铜绿假单胞菌致坏死性皮疹</li><li><b>关节损害</b>：G⁺ 球菌和产碱杆菌多见，膝等大关节红肿痛</li><li><b>肝脾大</b>：常轻度；中毒性肝炎、肝脓肿时显著，可有黄疸</li><li><b>原发病灶</b>：毛囊炎、痈、脓肿、烧伤、压疮，呼吸道、胆道、消化道、泌尿生殖道感染</li><li><b>迁徙性病灶</b>：G⁺ 球菌和厌氧菌、病程较长者多见，第 2 周起转移性脓肿，少数心内膜炎</li></ol>',
    gpgn: '<h2>G⁺ 与 G⁻ 败血症</h2><p><b>G⁺</b>：严重痈、蜂窝织炎、骨关节化脓、烧伤后；发病急，弛张热或稽留热；多形性皮疹、脓点；约 1/4 大关节红肿痛；迁徙灶常见，易并发心内膜炎；休克较少。</p><p><b>G⁻</b>：病前一般情况差、有严重基础病或免疫抑制药物；原发于肺、泌尿道、腹膜、胆道；寒战后间歇发热，可体温不升；中毒症状明显，<b>感染性休克发生率高、发生早、持续时间长</b>。</p><ul><li>厌氧菌：胃肠道、女性生殖道入侵；黄疸、脓毒性血栓性静脉炎；约 30% 休克或 DIC</li><li>真菌：老年体弱久病者；似 G⁻；可仅低热；病死率 20%～40%</li></ul>',
    special: '<h2>特殊类型</h2><ul><li>老年人：压疮侵入常见，G⁻ 菌及厌氧菌为主，易并发心内膜炎</li><li>新生儿：大肠埃希菌、B 组链球菌为主，易并发颅内感染</li><li>烧伤：多在伤后 2 周，金葡菌、铜绿、大肠埃希菌、变形杆菌；过高热或低体温</li><li>医院感染：占 30%～50%，表现不典型，预后差</li><li>免疫低下者：发热可为唯一症状</li></ul><h2>鉴别诊断</h2><ul><li>成人 Still 病：多次培养阴性，抗菌药无效，激素或吲哚美辛有效</li><li>伤寒：无寒战、相对缓脉、表情淡漠、嗜酸性粒细胞减少</li><li>粟粒型结核：结核史、胸片粟粒影</li></ul>',
    lab: '<h2>检查与诊断</h2><ul><li>血象：白细胞 (10～30)×10⁹/L，中性粒↑、核左移、中毒颗粒；部分 G⁻ 败血症白细胞可不高</li><li><b>血培养</b>：抗菌药前、寒战高热时、不同部位、多次，每次 5～10 ml；需氧 + 厌氧 + 真菌</li><li><b>骨髓培养</b>阳性率高于血培养</li><li>G 试验、GM 试验 → 真菌；鲎试验 → 内毒素（G⁻）；PCT &gt;0.5 μg/L 提示细菌感染</li></ul><p>诊断：急性高热、白细胞及中性粒明显升高而不限于某一系统感染时应考虑；<b>血培养和/或骨髓培养阳性是确诊依据</b>。</p>',
    shock: '<h2>感染性休克分期</h2><div class="tw"><table><tr><th>分期</th><th>表现</th></tr><tr><td>早期</td><td>交感兴奋：烦躁焦虑、苍白、肢端湿冷、心率快；血压正常或偏低、脉压小、尿少</td></tr><tr><td>中期</td><td>收缩压 &lt;80 mmHg、脉细速、皮肤花斑、意识障碍、少尿或无尿</td></tr><tr><td>晚期</td><td>DIC（顽固低血压 + 广泛出血）+ 多器官衰竭（肾、心、ARDS、脑、肝、胃肠）</td></tr></table></div><p>暖休克 = 高排低阻型（少数）；冷休克 = 低排高阻型（多数），充分扩容后可用扩血管药。</p><p>特殊类型：中毒性休克综合征（金葡菌 TSS、链球菌 TSS），外毒素所致，可有猩红热样皮疹、恢复期脱屑。</p>',
    shocktx: '<h2>治疗要点</h2><ul><li>抗感染：入院或诊断后尽快用药，最好 1 小时内、不迟于 3 小时；先留培养</li><li>早期复苏：3 小时内晶体液 ≥30 ml/kg；6 小时目标 CVP 8～12 mmHg、MAP ≥65 mmHg、尿量 &gt;0.5 ml/(kg·h)、ScvO₂ &gt;70%</li><li>补液：晶体为主，先快后慢、先多后少</li><li>纠酸：pH &lt;7.0 用 5% 碳酸氢钠 100～250 ml</li><li><b>去甲肾上腺素首选</b>；冷休克扩容后用酚妥拉明、山莨菪碱等扩血管</li><li>小剂量氢化可的松 200～300 mg/d</li><li>维护心、肺、肾、脑功能，防治 DIC（肝素）；去除感染灶</li></ul>',
    abx: '<h2>病原治疗</h2><ul><li>社区 G⁺：青霉素、苯唑西林或一代头孢</li><li><b>MRSA：万古霉素、去甲万古霉素、替考拉宁或利奈唑胺</b></li><li>肠球菌：糖肽类或氨苄西林 + 氨基糖苷</li><li>G⁻（非耐药）：三、四代头孢</li><li><b>ESBLs：碳青霉烯类</b>或 β-内酰胺/酶抑制剂复合制剂</li><li>XDR：替加环素、多黏菌素等联合</li><li>厌氧菌：甲硝唑类；真菌：唑类、两性霉素 B、卡泊芬净</li></ul><p>疗程约 2 周，热退、症状体征消失后再用 5～10 天；心内膜炎 4～6 周。降阶梯治疗用于危重患者。</p>',
    principle: '<h2>抗菌药物</h2><div class="box tip"><b class="t">名词解释·抗菌药物</b>具杀菌或抑菌活性、主要供全身应用（含口服、肌注、静注、静滴，部分也可局部用）治疗细菌、真菌等感染的药物，包括各种抗生素，磺胺、硝咪唑、喹诺酮、呋喃类等化学合成药，以及抗结核、抗真菌药。</div><ul><li>细菌性感染是应用的唯一指征；病毒感染无效</li><li>先留标本，经验治疗 → 目标治疗</li><li>时间依赖性（β-内酰胺类等）：T&gt;MIC ≥40% 给药间隔，分次给药</li><li>浓度依赖性（氨基糖苷类、喹诺酮类、甲硝唑）：每日 1 次足量</li></ul>'
  };

  var TABLE = '<h2>G⁺ 与 G⁻ 败血症对照</h2><div class="tw"><table><tr><th></th><th>G⁺ 菌败血症</th><th>G⁻ 菌败血症</th></tr><tr><td>常见病原</td><td>金葡菌（MRSA）、肠球菌、链球菌</td><td>大肠埃希菌、克雷伯菌、铜绿假单胞菌、不动杆菌</td></tr><tr><td>原发灶</td><td>痈、蜂窝织炎、骨关节化脓、烧伤</td><td>肺、泌尿道、腹膜、胆道感染</td></tr><tr><td>病前状况</td><td>—</td><td>较差，多有严重基础病</td></tr><tr><td>热型</td><td>弛张热或稽留热</td><td>间歇热，可体温不升</td></tr><tr><td>皮疹</td><td>多形性皮疹、脓点</td><td>少见（铜绿：坏死性皮疹）</td></tr><tr><td>关节</td><td>约 1/4 大关节红肿痛</td><td>少见</td></tr><tr><td>迁徙灶</td><td>常见，易并发心内膜炎</td><td>少见</td></tr><tr><td>感染性休克</td><td>较少</td><td>多、早、持续长</td></tr></table></div>';

  var ITEMS = [
    { id: 'concept', name: '菌血症、败血症与 SIRS', short: '概念与 SIRS', group: '败血症', cap: '菌血症入血即被清除；毒血症只有毒素入血；败血症 = 病原菌入血繁殖 + SIRS；脓毒败血症另有化脓灶', tourMs: 12000, draw: dConcept },
    { id: 'common', name: '败血症的共同表现', short: '共同表现', group: '败血症', cap: '毒血症状、皮疹、关节损害、肝脾大、原发病灶、迁徙性病灶（2024 简答）', tourMs: 9500, draw: dCommon },
    { id: 'gpgn', name: 'G⁺ 与 G⁻ 败血症对比', short: 'G⁺ 与 G⁻', group: '败血症', cap: 'G⁺：痈、蜂窝织炎，皮疹、关节、迁徙灶多，休克少；G⁻：基础病差，间歇热或体温不升，休克多、早、长', tourMs: 10500, draw: dGpgn },
    { id: 'special', name: '特殊类型败血症与鉴别', short: '特殊类型', group: '败血症', cap: '老年人、新生儿、烧伤、医院感染、免疫低下者；与成人 Still 病、伤寒、粟粒型结核鉴别', tourMs: 8000, draw: dSpecial },
    { id: 'lab', name: '血培养与诊断', short: '血培养', group: '败血症', cap: '抗菌药前、寒战高热时、不同部位、多次采血，每次 5–10 ml；骨髓培养阳性率更高；培养阳性确诊', tourMs: 10000, draw: dLab },
    { id: 'shock', name: '感染性休克的分期与诊断', short: '休克分期', group: '感染性休克', cap: '早期交感兴奋、血压正常或偏低；中期收缩压 <80 mmHg；晚期 DIC + 多器官衰竭', tourMs: 9000, draw: dShock },
    { id: 'shocktx', name: '感染性休克的治疗', short: '休克治疗', group: '感染性休克', cap: '1 小时内抗菌药；3 小时内晶体液 ≥30 ml/kg；6 小时达标；去甲肾上腺素首选；小剂量氢化可的松', tourMs: 9500, draw: dShocktx },
    { id: 'abx', name: '按病原选择抗菌药物', short: '按菌选药', group: '抗菌药物', cap: 'MRSA → 万古霉素等糖肽类；ESBLs → 碳青霉烯类；厌氧菌 → 甲硝唑类；真菌 → 唑类、两性霉素 B', tourMs: 9800, draw: dAbx },
    { id: 'principle', name: '抗菌药物应用原则与 PK/PD', short: '用药原则', group: '抗菌药物', cap: '细菌性感染是唯一指征；时间依赖性药分次给药，浓度依赖性药每日 1 次足量', tourMs: 9000, draw: dPrinciple }
  ];
  ITEMS.forEach(function (it) { it.html = HTML[it.id]; });

  var QUIZ = [
    { q: '病原菌在局部繁殖，只有毒素进入血液循环，称为', o: ['菌血症', '毒血症', '败血症', '脓毒败血症', '脓毒症'], a: 1, why: '病原菌不入血；菌血症是入血后迅速清除。', id: 'concept' },
    { q: '下列不属于 SIRS 诊断条件的是', o: ['体温 >38℃ 或 <36℃', '心率 >90 次/min', '呼吸 >20 次/min', '收缩压 <90 mmHg', '白细胞 >12×10⁹/L 或 <4×10⁹/L'], a: 3, why: 'SIRS 4 条：体温、心率、呼吸（或 PaCO₂ <32 mmHg）、白细胞（或杆状核 >10%），具备 2 项即可；血压不在其中。', id: 'concept' },
    { q: '败血症伴有原发性或迁徙性化脓性病灶，称为', o: ['菌血症', '毒血症', '脓毒败血症', '感染性休克', 'SIRS'], a: 2, why: '败血症 + 化脓灶 = 脓毒败血症。', id: 'concept' },
    { q: '败血症最常见的皮疹是', o: ['玫瑰疹', '瘀点', '水疱', '斑丘疹', '荨麻疹'], a: 1, why: '多分布于躯干、四肢、口腔黏膜、眼结膜，数量少；铜绿假单胞菌可致坏死性皮疹。', id: 'common' },
    { q: '迁徙性病灶多见于', o: ['G⁻ 杆菌败血症', 'G⁺ 球菌和厌氧菌败血症', '真菌败血症', '病毒血症', '菌血症'], a: 1, why: '病程较长者第 2 周起出现转移性脓肿，少数并发感染性心内膜炎。', id: 'common' },
    { q: '关于 G⁻ 菌败血症，错误的是', o: ['病前一般情况较差', '原发感染多在肺、泌尿道、胆道、腹膜', '常有间歇热，可体温不升', '感染性休克少见', '休克发生早、持续时间长'], a: 3, why: 'G⁻ 败血症休克发生率高；G⁺ 败血症休克较少。', id: 'gpgn' },
    { q: '约 1/4 病例伴大关节红肿疼痛、多形性皮疹常见的败血症是', o: ['大肠埃希菌败血症', '金黄色葡萄球菌败血症', '铜绿假单胞菌败血症', '厌氧菌败血症', '真菌败血症'], a: 1, why: 'G⁺ 败血症特点：痈、蜂窝织炎起病，皮疹、关节损害、迁徙灶多见。', id: 'gpgn' },
    { q: '新生儿败血症最常见的病原是', o: ['金黄色葡萄球菌、肺炎链球菌', '大肠埃希菌、B 组溶血性链球菌', '铜绿假单胞菌、不动杆菌', '真菌', '厌氧菌'], a: 1, why: '多经母亲产道、羊水、脐带或皮肤感染；易并发颅内感染。', id: 'special' },
    { q: '与败血症鉴别时，提示成人 Still 病的是', o: ['血培养阳性', '抗菌药物治疗有效', '多次血、骨髓培养阴性，抗菌药无效而激素有效', '白细胞减少', '相对缓脉'], a: 2, why: 'Still 病毒血症状不明显、皮疹短暂反复；相对缓脉更像伤寒。', id: 'special' },
    { q: '提高血培养阳性率的做法，错误的是', o: ['在应用抗菌药物前采血', '寒战、高热时采血', '同一部位一次采血即可', '每次采血 5–10 ml', '同时作需氧和厌氧培养'], a: 2, why: '应在不同部位采血、多次送检。', id: 'lab' },
    { q: '败血症确诊的依据是', o: ['白细胞明显升高', 'PCT 升高', '血培养和/或骨髓培养阳性', '鲎试验阳性', '高热寒战'], a: 2, why: '骨髓培养阳性率高于血培养。', id: 'lab' },
    { q: '感染性休克中期的表现是', o: ['血压正常、脉压小', '收缩压 <80 mmHg、脉细速、皮肤花斑', '广泛出血、DIC', '神志清但烦躁', '多器官衰竭'], a: 1, why: '早期血压正常或偏低；中期收缩压降到 80 mmHg 以下；晚期 DIC + MODS。', id: 'shock' },
    { q: '感染性休克首选的血管加压药是', o: ['多巴胺', '去甲肾上腺素', '肾上腺素', '间羟胺', '异丙肾上腺素'], a: 1, why: '不够时加抗利尿激素，再加肾上腺素；多巴胺用于心动过缓等患者。', id: 'shocktx' },
    { q: '感染性休克初始液体复苏，3 小时内晶体液至少', o: ['10 ml/kg', '20 ml/kg', '30 ml/kg', '50 ml/kg', '100 ml/kg'], a: 2, why: '6 小时目标：CVP 8–12 mmHg、MAP ≥65 mmHg、尿量 >0.5 ml/(kg·h)、ScvO₂ >70%。', id: 'shocktx' },
    { q: '医院感染 MRSA 败血症应首选', o: ['青霉素 G', '苯唑西林', '头孢唑林', '万古霉素', '头孢曲松'], a: 3, why: '糖肽类（万古霉素、去甲万古霉素、替考拉宁）或利奈唑胺。', id: 'abx' },
    { q: '产 ESBLs 肠杆菌科细菌败血症可选', o: ['头孢曲松', '碳青霉烯类', '青霉素', '红霉素', '万古霉素'], a: 1, why: '或头孢哌酮/舒巴坦、哌拉西林/他唑巴坦；我国 ESBL 以 CTX-M 型为主，对头孢噻肟、头孢曲松耐药性高。', id: 'abx' },
    { q: '属于浓度依赖性的抗菌药物是', o: ['青霉素', '头孢曲松', '亚胺培南', '阿米卡星', '克林霉素'], a: 3, why: '氨基糖苷类、氟喹诺酮类、甲硝唑为浓度依赖性，可每日 1 次足量；β-内酰胺类为时间依赖性。', id: 'principle' }
  ];

  K.page({
    title: '败血症与感染性休克图解',
    sub: '菌血症、毒血症、败血症与 SIRS，共同表现，G⁺ 与 G⁻ 对比，特殊类型与鉴别，血培养；感染性休克的分期与治疗；按病原选药与抗菌药物应用原则',
    items: ITEMS, quiz: QUIZ, table: TABLE, tableName: 'G⁺ 与 G⁻ 对照'
  });
})();
