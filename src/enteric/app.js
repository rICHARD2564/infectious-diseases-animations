/* 细菌性痢疾与霍乱图解：按人卫《传染病学》第 10 版第五章第六节（p185–190）、第九节（p203–211）整理 */
(function () {
  'use strict';
  var Sh = window.Shell, S = Sh.S, T = Sh.T, K = window.Kit, C = K.C;

  /* 结肠示意：返回各段，便于高亮 */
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
    var OUT = S('g', null, G), MID = S('g', null, G), TOP = S('g', { 'pointer-events': 'none' }, G);
    Object.keys(P).forEach(function (k) {
      var w = k === 'ileum' ? 10 : 22, a = { d: P[k], fill: 'none', 'stroke-linecap': 'round', 'stroke-linejoin': 'round' };
      S('path', Object.assign({ stroke: 'var(--mus-edge)', 'stroke-width': w + 3.4 }, a), OUT);
      seg[k] = S('path', Object.assign({ stroke: 'var(--gut)', 'stroke-width': w }, a), MID);
      if (k !== 'ileum') S('path', { d: P[k], fill: 'none', stroke: 'var(--mus-edge)', 'stroke-opacity': .5, 'stroke-width': w - 1, 'stroke-dasharray': '1.5 14', 'stroke-dashoffset': -7 }, TOP);
      S('path', Object.assign({ stroke: '#fff', 'stroke-opacity': .2, 'stroke-width': w * .3 }, a), TOP);
    });
    T(G, 11, 120, '升', { 'font-size': 13, 'text-anchor': 'end', class: 't-mut' }); T(G, 255, 120, '降', { 'font-size': 13, class: 't-mut' });
    T(G, 133, 6, '横结肠', { 'font-size': 13, 'text-anchor': 'middle', class: 't-mut' });
    T(G, 34, 236, '盲肠', { 'font-size': 13, 'text-anchor': 'middle', class: 't-mut' }); T(G, 212, 238, '乙状', { 'font-size': 13, class: 't-mut' });
    T(G, 168, 254, '直肠', { 'font-size': 13, class: 't-mut' }); T(G, 72, 186, '回肠末段', { 'font-size': 12, class: 't-mut' });
    seg.g = G;
    seg.hl = function (keys, color) { keys.forEach(function (k) { seg[k].setAttribute('stroke', color); }); };
    return seg;
  }

  /* ---------- 1 志贺菌侵袭结肠 ---------- */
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
    for (var i = 0; i < 10; i++) S('rect', { x: X + 26 + i * 50, y: Y + 70, width: 46, height: 56, rx: 6, fill: 'var(--muc)', stroke: 'var(--muc-edge)' }, G);
    S('rect', { x: X + 26, y: Y + 128, width: 496, height: 54, fill: 'var(--sub)', stroke: 'var(--sub-edge)' }, G);
    K.text(G, X + 514, Y + 92, '上皮', { size: 12.5, bold: true, color: 'var(--ink)', anchor: 'end' });
    K.text(G, X + 514, Y + 176, '固有层', { size: 12.5, bold: true, color: 'var(--ink)', anchor: 'end' });
    var bugs = [];
    for (i = 0; i < 7; i++) bugs.push(K.bug(G, X + 60 + i * 66, Y + 50, 'rod', { color: 'var(--cn)' }));
    var neut = S('g', { opacity: 0 }, G);
    for (i = 0; i < 9; i++) { S('circle', { cx: X + 60 + i * 52, cy: Y + 156 + (i % 2) * 10, r: 7, fill: '#e8d7f5', stroke: 'var(--cn)' }, neut); S('circle', { cx: X + 58 + i * 52, cy: Y + 155 + (i % 2) * 10, r: 2.4, fill: 'var(--cn)' }, neut); }
    var ulcer = S('path', { d: 'M' + (X + 176) + ',' + (Y + 70) + ' C' + (X + 196) + ',' + (Y + 108) + ' ' + (X + 300) + ',' + (Y + 108) + ' ' + (X + 320) + ',' + (Y + 70) + ' Z', fill: 'var(--ulc)', opacity: 0 }, G);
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
    S('rect', { x: 40, y: 330, width: 200, height: 70, fill: 'var(--sub)', stroke: 'var(--sub-edge)' }, u); S('rect', { x: 40, y: 330, width: 200, height: 20, fill: 'var(--muc)', stroke: 'var(--muc-edge)' }, u);
    S('path', { d: 'M70,330 C80,344 110,344 120,330 Z M140,330 C146,340 170,342 186,330 Z', fill: 'var(--ulc)' }, u);
    K.text(u, 140, 420, '浅表、地图状溃疡 + 假膜', { size: 13, anchor: 'middle', cls: 't-mut' });
    S('rect', { x: 270, y: 330, width: 200, height: 70, fill: 'var(--sub)', stroke: 'var(--sub-edge)' }, u); S('rect', { x: 270, y: 330, width: 200, height: 20, fill: 'var(--muc)', stroke: 'var(--muc-edge)' }, u);
    S('path', { d: 'M360,330 L364,346 C340,356 336,388 370,392 C404,388 400,356 376,346 L380,330 Z', fill: 'var(--ulc)' }, u);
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
    S('rect', { x: X, y: Y, width: W, height: H, rx: 18, fill: 'var(--cell)', stroke: 'var(--cell-edge)', 'stroke-width': 1.5 }, G);
    var DK = 'var(--ink)';
    for (var i = 0; i < 14; i++) S('rect', { x: X + 8 + i * 21, y: Y - 14, width: 12, height: 16, rx: 6, fill: 'var(--cell)', stroke: 'var(--cell-edge)' }, G);
    S('ellipse', { cx: X + 150, cy: Y + 196, rx: 34, ry: 24, fill: 'var(--lym)', stroke: 'var(--cell-edge)' }, G);
    K.text(G, X + 150, Y + 201, '核', { size: 12, anchor: 'middle', color: DK });
    K.text(G, X + W + 10, Y + 232, '隐窝细胞', { size: 13, cls: 't-mut' });
    // 毒素 A-B5
    var tox = S('g', null, g);
    for (i = 0; i < 5; i++) S('circle', { cx: 290 + i * 13, cy: 120, r: 7, fill: '#5fb0ff', stroke: 'var(--stt)' }, tox);
    S('circle', { cx: 316, cy: 104, r: 9, fill: '#e0605a', stroke: C.deep }, tox);
    var tl = K.text(g, 56, 112, '霍乱肠毒素 CT', { size: 13.5, bold: true, color: C.red }); var tl2 = K.text(g, 56, 130, '1 个 A（毒性）+ 5 个 B（结合）', { size: 12.5, cls: 't-mut' });
    var recp = K.text(g, X + 18, Y + 26, 'B 亚单位结合神经节苷脂 GM1', { size: 13, color: 'var(--stt)', bold: true });
    var steps = [
      [Y + 64, 'A1 进入细胞：使 Gs 蛋白（GTP 酶）失活'], [Y + 94, '→ 腺苷环化酶持续活化'], [Y + 124, '→ ATP 不断变成 cAMP']
    ].map(function (s) { return K.text(g, X + 18, s[0], s[1], { size: 13.5, bold: true, color: DK }); });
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
