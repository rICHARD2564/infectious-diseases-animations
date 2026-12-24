/* 传染病学病例分析大题拆解：题干线索 → 诊断依据（流行病学 / 临床 / 实验室）→ 检查、鉴别、治疗
   真题题干来自近两年回忆；答案按人卫《传染病学》第 10 版核对。题干中 [n:文字] 对应 ev 第 n 条依据 */
(function () {
  'use strict';
  var Sh = window.Shell, S = Sh.S, T = Sh.T, K = window.Kit, C = K.C, NUM = K.NUM, tw = K.tw;
  var COL = { e: C.teal, c: C.red, b: C.purple };

  var CASES = [
    {
      id: 'typhoid', name: '真题：伤寒合并中毒性肝炎', short: '伤寒', group: '近年真题',
      cap: '持续高热 2 周 + 相对缓脉 + 嗜酸性粒细胞减少 → 伤寒；ALT 升高是中毒性肝炎，别误诊成病毒性肝炎',
      title: '真题｜伤寒（极期）合并中毒性肝炎', src: '2026-01 本部临床（回忆原题）',
      stem: '患者男，[1:28 岁]，温州人。[2:持续高热 2 周]。查体：[2:体温 39.8℃]，[3:心率 88 次/分]，[4:脾大]。实验室检查：血常规示[5:嗜酸性粒细胞下降]，[6:丙氨酸转氨酶（ALT）升高]。',
      qs: ['① 诊断及诊断依据', '② 需要做哪些检查及原因', '③ 针对病原的治疗药物'],
      dx: '伤寒（极期），合并中毒性肝炎',
      ev: [['e', '28 岁青年', '学龄期儿童和青年多见'], ['c', '高热 2 周、39.8℃', '极期稽留热（第 2～3 周）'], ['c', '39.8℃ 而心率仅 88 次/分', '相对缓脉'], ['c', '脾大', '极期多有轻度肝脾大'], ['b', '嗜酸性粒细胞下降', '伤寒的特征性血象'], ['b', 'ALT 升高', '中毒性肝炎，不是病毒性肝炎']],
      ls: [
        { h: '二、检查及原因', c: C.blue, items: ['血培养：第 1～2 周阳性率最高（80%～90%），可确诊', '骨髓培养：阳性率稍高（80%～95%），用过抗菌药仍有帮助', '肥达试验：第 2 周起阳性，O ≥1:80 且 H ≥1:160 有辅助意义', '粪便培养：第 3～4 周阳性率最高；肝炎标志物、B 超排除病毒性肝炎'] },
        { h: '三、病原治疗', c: C.green, items: ['首选第三代喹诺酮：左氧氟沙星 0.5 g 每天 1 次，或环丙沙星 0.5 g 每天 2 次，疗程 14 天', '18 岁以下、孕妇、哺乳期及多重耐药株：头孢曲松'] }
      ], draw: dTyphoid
    },
    {
      id: 'cirrhosis', name: '真题：乙肝肝硬化失代偿期（腹水）', short: '乙肝肝硬化', group: '近年真题',
      cap: 'HBsAg 阳性 + 腹水 → 乙肝肝硬化失代偿期；长期口服恩替卡韦或替诺福韦，禁用干扰素',
      title: '真题｜乙型肝炎肝硬化失代偿期', src: '2026-01 本部临床（题干按考点补全）',
      stem: '患者男，52 岁。[1:发现 HBsAg 阳性 20 年]，未正规治疗。[2:乏力、食欲缺乏 3 个月]，[3:腹胀、尿少、双下肢水肿 2 周]。查体：神志清，[4:巩膜轻度黄染，可见肝掌、蜘蛛痣]，[5:脾肋下 3 cm，移动性浊音阳性]。实验室检查：[6:白蛋白 28 g/L，总胆红素 48 μmol/L，PTA 52%]；[7:HBsAg、抗-HBe、抗-HBc 阳性，HBV DNA 2×10⁵ IU/ml]。',
      qs: ['① 诊断　② 进一步检查　③ 治疗'],
      dx: '乙型肝炎肝硬化（失代偿期），腹水',
      ev: [['e', 'HBsAg 阳性 20 年', '慢性 HBV 感染史'], ['c', '乏力、食欲缺乏', '慢性肝炎病史表现'], ['c', '腹胀、尿少、下肢水肿', '腹水、低白蛋白血症'], ['c', '黄疸、肝掌、蜘蛛痣', '肝功能减退'], ['c', '脾大、移动性浊音阳性', '门静脉高压、腹水'], ['b', 'ALB <35、TBil >35、PTA <60%', '达到失代偿标准'], ['b', 'HBV DNA 阳性', '病毒仍在复制']],
      ls: [
        { h: '二、进一步检查', c: C.blue, items: ['病毒：两对半、HBV DNA 定量；查抗-HCV、抗-HDV', '肝功能、凝血（PTA、INR）、血常规、肾功能、电解质、血氨', '诊断性腹腔穿刺：常规、生化、培养，排除自发性腹膜炎', 'B 超、增强 CT 或 MRI、AFP 查肝癌；胃镜查静脉曲张'] },
        { h: '三、治疗', c: C.green, items: ['抗病毒：不论 ALT 和 HBV DNA 均应治疗，恩替卡韦、TDF 或 TAF 长期口服；禁用干扰素', '腹水：限钠，螺内酯 + 呋塞米，补充白蛋白', '防治消化道出血、肝性脑病、感染、肝肾综合征；肝移植'] }
      ], draw: dCirr
    },
    {
      id: 'schisto', name: '真题：急性血吸虫病', short: '急性血吸虫病', group: '近年真题',
      cap: '疫水接触 + 发热 1 个月 + 肝大压痛 + 嗜酸性粒细胞显著增多 → 急性血吸虫病；粪检虫卵或毛蚴孵化确诊',
      title: '真题｜急性血吸虫病', src: '2025-06 眼视光、2025-01 全科（回忆原题）',
      stem: '患者男，34 岁，[2:发热、头痛 1 个月]。[1:有疫水接触史]。查体：[3:肝脾大，肝区触痛]。血常规示[4:嗜酸性粒细胞显著升高]。',
      qs: ['① 诊断及诊断依据（5 分）', '② 进一步检查（3 分）　③ 鉴别诊断（3 分）'],
      dx: '急性血吸虫病（日本血吸虫病）',
      ev: [['e', '疫水接触史', '尾蚴经皮肤侵入；诊断的必要条件'], ['c', '发热 1 个月、头痛', '急性期发热，间歇型或弛张型多见'], ['c', '肝脾大、肝区触痛', '90% 以上肝大伴压痛，左叶显著'], ['b', '嗜酸性粒细胞显著升高', '有重要鉴别价值，排除伤寒']],
      ls: [
        { h: '二、进一步检查', c: C.blue, items: ['粪便查虫卵（改良加藤厚涂片）、毛蚴孵化：阳性即确诊', '免疫学：COPT、IHA、ELISA 查抗体；循环抗原阳性提示体内有活虫', '必要时直肠黏膜活检；肝功能、B 超'] },
        { h: '三、鉴别诊断', c: C.amber, items: ['伤寒：相对缓脉、玫瑰疹，嗜酸性粒细胞减少，血培养阳性', '阿米巴肝脓肿：B 超见液性暗区，脓液呈巧克力样', '粟粒性结核：胸片见粟粒影；败血症：寒战、中性粒细胞升高、血培养阳性'] },
        { h: '治疗（补充）', c: C.green, items: ['吡喹酮总量 120 mg/kg，6 天分次服，前 2 天服完一半'] }
      ], draw: dSchisto
    },
    {
      id: 'dysentery', name: '真题：急性细菌性痢疾（普通型）', short: '急性菌痢', group: '近年真题',
      cap: '发热 + 黏液脓血便 + 粪便大量白细胞 → 急性菌痢；粪便培养确诊，首选环丙沙星 3～5 天',
      title: '真题｜急性细菌性痢疾（普通型）', src: '2025-06 眼视光、2025-01（回忆原题）',
      stem: '患者为[1:江西九江渔民]，[2:发热、腹泻]，[3:初为水样便，后转为黏液脓血便]。粪便常规：[4:白细胞 +++，红细胞 +++，黏液 +++]。血常规：[5:白细胞升高，中性粒细胞 88%]。',
      qs: ['① 诊断及依据（5 分）', '② 进一步检查（3 分）　③ 详细治疗方案（3 分）'],
      dx: '急性细菌性痢疾（普通型）',
      ev: [['e', '渔民，饮食饮水易污染', '粪-口途径传播，夏秋季多见'], ['c', '发热、腹泻', '毒血症状 + 肠道感染'], ['c', '水样便 → 黏液脓血便', '志贺菌侵袭结肠黏膜'], ['b', '粪便白细胞、红细胞 +++', '白细胞 ≥15 个/HP 即可临床诊断'], ['b', '血中性粒细胞 88%', '急性细菌感染（不是血吸虫病）']],
      ls: [
        { h: '二、进一步检查', c: C.blue, items: ['粪便培养 + 药敏：用抗菌药前取脓血部分，多次送检；检出志贺菌即确诊', '粪便镜检找阿米巴滋养体、血吸虫卵，用于鉴别', '电解质、肾功能，评估脱水'] },
        { h: '三、治疗方案', c: C.green, items: ['一般：消化道隔离到症状消失、粪便培养连续 2 次阴性；流食', '抗菌 3～5 天：首选环丙沙星；儿童、孕妇、哺乳期用头孢曲松；可加小檗碱', '对症：ORS 补液，严重脱水先静脉；物理降温；腹痛剧烈用颠茄或阿托品'] }
      ], draw: dDysent
    },
    {
      id: 'je', name: '真题：流行性乙型脑炎', short: '乙脑', group: '近年真题',
      cap: '7 岁 + 夏季乡下 + 养猪大户 + 突发高热、抽搐 → 乙脑；早期诊断查特异性 IgM，鉴别中毒性菌痢和流脑',
      title: '真题｜流行性乙型脑炎', src: '2025-06 夏季卷（后半段体征为补全）',
      stem: '患儿，[2:7 岁]，[1:夏季到乡下，住处旁边有养猪大户]。[3:突发高热 3 天]，[4:嗜睡 1 天，抽搐 1 次]。查体：[3:T 40℃]，[4:昏睡]，[5:颈抵抗，双侧 Babinski 征阳性]，皮肤无瘀点。',
      qs: ['① 诊断及依据　② 鉴别诊断　③ 进一步检查'],
      dx: '流行性乙型脑炎',
      ev: [['e', '夏季、住处旁有养猪场', '猪—蚊—人传播，7～9 月高发'], ['e', '7 岁', '10 岁以下儿童多见'], ['c', '突发高热、40℃', '急性起病'], ['c', '嗜睡、昏睡、抽搐', '脑实质损害'], ['c', '颈抵抗、病理征阳性', '脑膜刺激征、锥体束受累']],
      ls: [
        { h: '二、鉴别诊断', c: C.amber, items: ['中毒性菌痢：起病更急，24 h 内高热、抽搐、休克；一般无脑膜刺激征，脑脊液多正常；灌肠粪检见大量脓细胞', '流脑：冬春季，皮肤黏膜瘀点，脑脊液脓样、糖和氯化物低', '结脑：起病缓，脑脊液蛋白明显增高，氯化物、糖降低'] },
        { h: '三、进一步检查', c: C.blue, items: ['血清或脑脊液特异性 IgM：病后 3～4 天出现，早期诊断', '脑脊液：无色透明或微混，白细胞 50～500，糖、氯化物正常', '血常规（白细胞 10～20，中性 >80%）；灌肠粪检；头颅影像'] },
        { h: '治疗（补充）', c: C.green, items: ['过好三关：高热（物理降温）、抽搐（甘露醇、地西泮）、呼吸衰竭'] }
      ], draw: dJe
    },
    {
      id: 'cholera', name: '真题：霍乱（脱水期，中型）', short: '霍乱', group: '近年真题',
      cap: '无痛性米泔水样泻 + 先泻后吐 + 脱水、肌肉痉挛 → 霍乱；动力、制动试验快速诊断，粪便培养确诊，2 小时内上报',
      title: '真题｜霍乱（脱水期）', src: '2025-06 夏季卷（题干按考点补全）',
      stem: '患者男，40 岁。[1:昨日进食不洁海鲜]，今晨[2:突发剧烈腹泻，无腹痛和里急后重，10 余次后呈米泔水样]，[3:随后呕吐]，尿少。查体：[4:T 36.5℃]，[5:BP 80/50 mmHg，脉细速，眼窝凹陷，声音嘶哑，皮肤干燥皱瘪]，[6:腓肠肌痉挛]。',
      qs: ['① 诊断与鉴别诊断', '② 进一步检查'],
      dx: '霍乱（脱水期，中型）',
      ev: [['e', '不洁海鲜', '经污染的水和食物传播'], ['c', '无痛性泻、米泔水样便', '肠毒素致分泌性腹泻'], ['c', '先泻后吐', '与食物中毒（先吐后泻）相反'], ['c', '体温正常', '弧菌不侵入黏膜，多不发热'], ['c', 'BP 80/50、眼窝凹陷、声嘶', '中型脱水、循环衰竭'], ['c', '腓肠肌痉挛', '低钠']],
      ls: [
        { h: '鉴别诊断', c: C.amber, items: ['急性菌痢：发热、腹痛、里急后重、黏液脓血便', '细菌性食物中毒：共餐者发病，先吐后泻，阵发性腹部剧痛', '产毒性大肠埃希菌肠炎、病毒性肠炎：靠粪便培养、病毒检测'] },
        { h: '二、进一步检查', c: C.blue, items: ['粪便动力试验 + 制动试验（快速）；涂片见鱼群样排列 G⁻ 弧菌', '增菌培养（pH 8.6 碱性蛋白胨水 → TCBS）：确诊，用药前留粪', '血常规（血液浓缩）、电解质、肾功能、血气'] },
        { h: '处理（补充）', c: C.green, items: ['甲类：2 h 内上报、严格隔离；541 液早期迅速足量，见尿补钾'] }
      ], draw: dCholera
    },
    {
      id: 'lepto', name: '真题：钩体病肺弥漫性出血型', short: '钩体病', group: '近年真题',
      cap: '下田接触疫水 + 三症状三体征 + 气促、血痰、啰音增多 → 肺弥漫性出血先兆期；镇静、氢化可的松、青霉素防赫氏反应',
      title: '真题｜钩端螺旋体病，肺弥漫性出血型', src: '2025-01 他卷考过（题干按考点补全）',
      stem: '患者男，32 岁，农民。[1:10 天前抢收水稻，赤脚下田]。[2:高热、头痛、全身酸痛、乏力 3 天]，[4:今晨心慌、气促，痰中带血]。查体：T 39.5℃，[4:P 126 次/分，R 34 次/分]，[3:眼结膜充血，腓肠肌压痛，腹股沟淋巴结肿大]，[4:双肺散在湿啰音]。胸片示[5:双肺散在点片状阴影]。',
      qs: ['① 诊断及依据　② 进一步检查　③ 治疗原则'],
      dx: '钩端螺旋体病，肺弥漫性出血型（先兆期）',
      ev: [['e', '10 天前赤脚下稻田', '28 天内接触疫水'], ['c', '高热、头痛身痛、乏力', '早期三症状'], ['c', '结膜充血、腓肠肌压痛、淋巴结大', '三体征'], ['c', '心慌气促、血痰、湿啰音', '肺弥漫性出血先兆期'], ['b', '胸片散在点片影', '肺毛细血管漏出性出血']],
      ls: [
        { h: '二、进一步检查', c: C.blue, items: ['显微凝集试验（MAT）：1 次 ≥1:400，或双份血清 4 倍升高', '血培养（1 周内，柯氏培养基 28℃）、PCR；血气、血小板、肾功能'] },
        { h: '三、治疗原则（肺出血型）', c: C.green, items: ['绝对卧床、就地抢救、吸氧；异丙嗪、氯丙嗪等及早镇静', '氢化可的松缓慢静注，严重者 1000～2000 mg/d', '青霉素 40 万 U，每 6～8 h 肌注，首剂后警惕赫氏反应', '酌用强心药；慎用升压药和高渗液，补液不宜过快过多'] }
      ], draw: dLepto
    },
    {
      id: 'hfrs', name: '预测：肾综合征出血热低血压休克期', short: '出血热休克期', group: '高频预测',
      cap: '秋冬 + 鼠 + 三痛三红 + 热退病反重 → 出血热低血压休克期；特异性 IgM 确诊，液体复苏先快后慢、先晶后胶',
      title: '预测｜肾综合征出血热（低血压休克期）', src: '自拟预测题',
      stem: '患者男，38 岁，农民。[1:11 月秋收后发病，家中有鼠]。[2:发热 5 天，伴头痛、腰痛、眼眶痛]；[5:今日体温正常，却头晕、心慌、尿少]。查体：T 36.8℃，P 118 次/分，[5:BP 80/56 mmHg]，[3:颜面、颈、上胸部潮红，球结膜水肿]，[4:腋下条索状出血点]。化验：WBC 22×10⁹/L，[6:异型淋巴细胞 12%，血小板 38×10⁹/L，尿蛋白 +++]。',
      qs: ['① 诊断及依据　② 确诊检查　③ 治疗原则'],
      dx: '肾综合征出血热（低血压休克期）',
      ev: [['e', '秋末冬初、农民、有鼠', '野鼠型流行季节和暴露史'], ['c', '发热 + 头痛、腰痛、眼眶痛', '三痛'], ['c', '面颈胸潮红、球结膜水肿', '三红、血浆外渗'], ['c', '腋下条索状出血点', '小血管损伤、血小板减少'], ['c', '热退而血压降、尿少', '进入低血压休克期'], ['b', '异淋↑、血小板↓、尿蛋白 +++', '典型化验改变']],
      ls: [
        { h: '二、确诊检查', c: C.blue, items: ['特异性 IgM 阳性（第 1～2 天可检出）或检出病毒 RNA；IgG 双份血清 4 倍升高', '肾功能、电解质、血气、凝血功能'] },
        { h: '三、治疗原则', c: C.green, items: ['三早一就；把好休克、少尿、出血三关', '液体复苏：先快后慢、先晶后胶、晶三胶一、胶不过千', '5% 碳酸氢钠纠酸；血容量恢复后仍低血压首选去甲肾上腺素', '强心、糖皮质激素；预防急性肾衰竭和继发感染'] }
      ], draw: dHfrs
    },
    {
      id: 'mening', name: '预测：暴发型流脑（休克型）', short: '暴发型流脑', group: '高频预测',
      cap: '冬春季儿童 + 高热 + 瘀点融合成瘀斑 + 休克 → 休克型流脑；30 分钟内用抗菌药，扩容纠酸',
      title: '预测｜流行性脑脊髓膜炎（暴发型，休克型）', src: '自拟预测题',
      stem: '患儿女，4 岁。[1:2 月发病，幼儿园有类似病例]。[2:突起高热、头痛、呕吐 12 小时]，[3:皮肤瘀点迅速增多并融合成片]。查体：T 40℃，[4:BP 60/40 mmHg，面色苍白，四肢厥冷]，[3:躯干、四肢大片瘀斑]，颈软。化验：[5:WBC 24×10⁹/L，中性粒细胞 92%]，[6:血小板 42×10⁹/L，凝血酶原时间延长]。',
      qs: ['① 诊断及依据　② 进一步检查　③ 治疗'],
      dx: '流行性脑脊髓膜炎（暴发型，休克型），并发 DIC',
      ev: [['e', '2 月、幼儿园有类似病例', '冬春季流行，飞沫传播'], ['c', '突起高热、头痛、呕吐', '败血症期全身中毒症状'], ['c', '瘀点迅速融合成瘀斑', '内毒素致微循环障碍'], ['c', 'BP 60/40、四肢厥冷', '24 h 内循环衰竭 → 休克型'], ['b', '白细胞、中性粒细胞升高', '急性细菌感染'], ['b', '血小板↓、PT 延长', '并发 DIC']],
      ls: [
        { h: '二、进一步检查', c: C.blue, items: ['瘀点涂片（阳性率 60%～80%，早期诊断）、血培养：用药前留取', '脑脊液：休克期可无改变，12～24 h 后复查；DIC 检查'] },
        { h: '三、治疗', c: C.green, items: ['30 分钟内用抗菌药：大剂量青霉素，或头孢噻肟、头孢曲松', '扩容、5% 碳酸氢钠纠酸（先盐后糖、先快后慢），再用山莨菪碱', 'DIC 早用肝素 0.5～1.0 mg/kg；激素短程，一般不超过 3 天', '保护心、肾；隔离到症状消失后 3 天，不少于病后 7 天'] }
      ], draw: dMen
    },
    {
      id: 'malaria', name: '预测：重症恶性疟（脑型疟）', short: '脑型疟', group: '高频预测',
      cap: '非洲归国 + 不规则寒热 + 意识障碍 + 血涂片环状体 → 恶性疟脑型；首选青蒿琥酯静脉注射',
      title: '预测｜重症恶性疟（脑型疟）', src: '自拟预测题',
      stem: '患者男，45 岁。[1:10 天前从尼日利亚回国]，在当地未用蚊帐。[2:不规则寒战、高热、大汗 4 天]，[3:今日意识模糊，抽搐 1 次]。查体：T 40.2℃，嗜睡，[4:贫血貌，巩膜轻度黄染，脾肋下 2 cm]。化验：[5:Hb 68 g/L，血小板 45×10⁹/L，血糖 2.2 mmol/L]；[6:外周血涂片见环状体，原虫密度 8%]。',
      qs: ['① 诊断及依据　② 检查　③ 治疗'],
      dx: '恶性疟，重症疟疾（脑型）',
      ev: [['e', '10 天前离开非洲', '流行区停留史；潜伏期 7～12 天'], ['c', '不规则寒热、大汗', '恶性疟发热不规律'], ['c', '意识障碍、抽搐', '脑型疟（受染红细胞阻塞脑微血管）'], ['c', '贫血、黄疸、脾大', '红细胞反复破坏'], ['b', '严重贫血、低血糖、血小板 <50', '重症表现'], ['b', '环状体、原虫密度 8%', '确诊；>5% 即可致重症']],
      ls: [
        { h: '二、检查', c: C.blue, items: ['外周血厚、薄涂片找疟原虫（金标准）；骨髓涂片阳性率稍高；RDT、PCR 定种', '血糖、血气、肾功能、尿常规（警惕黑尿热）；腰穿排除脑膜炎'] },
        { h: '三、治疗', c: C.green, items: ['首选青蒿琥酯静注：120 mg，0、12、24 h 各 1 次，以后每天 1 次，至少 7 天', '清醒能进食后改口服青蒿素复方（ACT）1 个疗程', '对症：降温；甘露醇脱水、地西泮止抽；纠正低血糖、酸中毒'] }
      ], draw: dMal
    },
    {
      id: 'aids', name: '预测：艾滋病合并肺孢子菌肺炎', short: '艾滋病 + PCP', group: '高频预测',
      cap: '抗-HIV 确证阳性 + CD4 <200 + 干咳气促、啰音少、弥漫性间质浸润 → 艾滋病期合并 PCP；首选 SMZ-TMP',
      title: '预测｜艾滋病期，肺孢子菌肺炎', src: '自拟预测题',
      stem: '患者男，36 岁。[1:有男男性行为史 5 年]。[2:间断发热、腹泻 3 个月，体重下降 12 kg]；[3:干咳、进行性气促 3 周]。查体：T 38.5℃，R 32 次/分，[4:口腔黏膜见白色膜状物，易擦去]，[3:双肺啰音少]。血氧饱和度 86%。化验：[5:抗-HIV 筛查和确证试验均阳性，CD4⁺T 细胞 46/μl]。[6:胸部 CT：双肺弥漫性间质浸润]。',
      qs: ['① 诊断及依据　② 进一步检查　③ 治疗'],
      dx: '艾滋病（艾滋病期），肺孢子菌肺炎，口腔念珠菌病',
      ev: [['e', '男男性行为史', '性接触是主要传播途径'], ['c', '发热、腹泻 >1 个月，体重减轻 >10%', 'HIV 相关症状'], ['c', '干咳、气促，肺部啰音少', '肺孢子菌肺炎（PCP）'], ['c', '口腔白色膜状物', '口腔念珠菌感染'], ['b', '抗-HIV 确证阳性、CD4 46', '<200 即可诊断艾滋病期'], ['b', '双肺弥漫性间质浸润', 'PCP 的典型影像']],
      ls: [
        { h: '二、进一步检查', c: C.blue, items: ['痰、支气管肺泡灌洗液找肺孢子菌包囊或滋养体；血气分析', 'HIV RNA 定量；查结核、隐球菌、CMV、弓形虫、梅毒和肝炎'] },
        { h: '三、治疗', c: C.green, items: ['PCP：卧床、吸氧，SMZ-TMP 2 片每 6 h 1 次，首剂加倍，2～3 周', '念珠菌：制霉菌素涂抹、氟康唑等', '机会性感染控制后启动抗病毒：2 种 NRTIs + 第三类药物，终身', '乙类传染病，报告并动员性伴检测'] }
      ], draw: dAids
    }
  ];

  /* ========== 排版引擎：左侧题干 + 图，右侧答题纸 ========== */
  var STEP = 950, START = 700, LAB = 400, GAP = 550, ITEM = 450;
  function dur(c) {
    var t = START + LAB + c.ev.length * STEP + GAP;
    c.ls.forEach(function (l) { t += LAB + l.items.length * ITEM + GAP; });
    return t;
  }
  CASES.forEach(function (c) { c.tourMs = Math.round((dur(c) + 3600) / 100) * 100; });

  function parse(stem) {
    var str = '', kinds = [], re = /\[(\d):([^\]]+)\]/g, last = 0, m, i;
    function add(s, k) { str += s; for (i = 0; i < s.length; i++) kinds.push(k); }
    while ((m = re.exec(stem))) { add(stem.slice(last, m.index), null); add(m[2], m[1]); last = re.lastIndex; }
    add(stem.slice(last), null);
    return { str: str, kinds: kinds };
  }
  // 折行时保留每行在原文中的起止下标，才能把高亮对回原文
  function wrapIdx(str, cap) {
    var re = /[\x21-\x7eμα-ω²³⁴⁵⁶⁹⁺⁻₀-₉–×≥≤℃]+|[\s\S]/g, m, lines = [], s = 0, w = 0;
    while ((m = re.exec(str))) {
      var tk = m[0], k = tw(tk);
      if (w + k > cap && w > 0 && !/^[，。、；：）！？”,.;:)%]/.test(tk)) {
        lines.push([s, m.index]); s = m.index; w = 0;
        if (tk === ' ') { s = m.index + 1; continue; }
      }
      w += k;
    }
    if (s < str.length) lines.push([s, str.length]);
    return lines;
  }
  function richText(gT, gH, x, y, src, o) {
    var P = parse(src), size = o.size, lh = o.lh, lines = wrapIdx(P.str, o.width / size), pieces = {};
    lines.forEach(function (ln, li) {
      var yy = y + li * lh, t = S('text', { x: x, y: yy, 'font-size': size }, gT), off = 0, em = 0, i = ln[0];
      while (i < ln[1]) {
        var k = P.kinds[i], j = i;
        while (j < ln[1] && P.kinds[j] === k) j++;
        var s = P.str.slice(i, j), sp = S('tspan', null, t);
        sp.textContent = s;
        if (k) (pieces[k] = pieces[k] || []).push({ t: t, cs: off, n: j - i, sp: sp, y: yy, ex0: x + em * size, ex1: x + (em + tw(s)) * size });
        off += j - i; em += tw(s); i = j;
      }
    });
    Object.keys(pieces).forEach(function (k) {
      pieces[k].forEach(function (p) {
        var x0 = p.ex0, x1 = p.ex1;
        try { x0 = p.t.getStartPositionOfChar(p.cs).x; x1 = p.t.getEndPositionOfChar(p.cs + p.n - 1).x; } catch (e) { /* 用估算值 */ }
        if (!(x1 > x0)) { x0 = p.ex0; x1 = p.ex1; }
        p.x0 = x0; p.x1 = x1;
        p.r = S('rect', { x: (x0 - 2).toFixed(1), y: (p.y - size + 1).toFixed(1), width: (x1 - x0 + 4).toFixed(1), height: size + 6, rx: 4, 'fill-opacity': .2, opacity: 0 }, gH);
      });
    });
    return { pieces: pieces, end: y + (lines.length - 1) * lh };
  }

  // 右侧答题纸：按给定字号画一遍，返回各部件和底边，供自动选字号
  function sheet(parent, c, size) {
    var x = 492, W = 436, y = 74, g = S('g', null, parent), out = { g: g, ev: [], ls: [] }, lh = Math.round(size * 1.42);
    T(g, x, y, '答题纸', { 'font-size': 14, class: 't-b' });
    y += 4; c.qs.forEach(function (s) { y = Sh.block(g, x, y + 16, s, { size: 12, lh: 16, width: W, attrs: { class: 't-mut' } }) - 16; }); y += 8;
    var GH = S('g', null, g); out.dxh = GH;
    var h = '一、诊断：', hw = tw(h) * 15 + 2;
    T(GH, x, y + 15, h, { 'font-size': 15, class: 't-b' }).style.fill = C.acc;
    var GA = S('g', null, g); out.dxa = GA;
    y = Sh.block(GA, x, y + 15, c.dx, { size: 15, lh: 20, width: W, first: (W - hw) / 15, indent: hw, attrs: { class: 't-b' } }) - 15 + 1;
    [].forEach.call(GA.childNodes, function (t) { t.style.fill = C.acc; });
    var GL = S('g', null, GH), lx = x;
    T(GL, lx, y + 13, '诊断依据', { 'font-size': 12, class: 't-mut' }); lx += 58;
    [['流行病学', 'e'], ['临床', 'c'], ['实验室', 'b']].forEach(function (d) {
      S('circle', { cx: lx + 5, cy: y + 9, r: 4.5, fill: COL[d[1]] }, GL);
      T(GL, lx + 13, y + 13, d[0], { 'font-size': 12, class: 't-mut' }); lx += 13 + tw(d[0]) * 12 + 14;
    });
    y += 19;
    c.ev.forEach(function (e, j) {
      var G = S('g', null, g), color = COL[e[0]], yy = y + size + 1, one = tw(NUM[j] + ' ' + e[1] + ' → ' + e[2]) * size < W - 6;
      var tx = S('text', { x: x + 4, y: yy, 'font-size': size }, G);
      var a = S('tspan', { 'font-weight': 700 }, tx); a.textContent = NUM[j] + ' '; a.style.fill = color;
      S('tspan', null, tx).textContent = e[1];
      if (one) {
        var ar = S('tspan', null, tx); ar.textContent = ' → '; ar.style.fill = 'var(--mut)';
        var st = S('tspan', { 'font-weight': 700 }, tx); st.textContent = e[2]; st.style.fill = color;
        y += lh + 1;
      } else {
        T(G, x + 22, yy + lh - 1, '→ ' + e[2], { 'font-size': size, 'font-weight': 700 }).style.fill = color;
        y += lh * 2;
      }
      out.ev.push({ g: G, ay: yy - 4, color: color });
    });
    y += 6;
    c.ls.forEach(function (l) {
      var H = S('g', null, g), its = [];
      T(H, x, y + 14, l.h, { 'font-size': 14, class: 't-b' }).style.fill = l.c;
      y += 18;
      l.items.forEach(function (it) {
        var G = S('g', null, g);
        var B = S('g', null, G); T(B, x + 4, y + size, '•', { 'font-size': size }).style.fill = l.c;
        y = Sh.block(G, x + 16, y + size, it, { size: size, lh: lh, width: W - 18 }) - size + 1;
        its.push(G);
      });
      y += 6;
      out.ls.push({ h: H, items: its });
    });
    out.bottom = y - 6;
    return out;
  }

  function build(c, g, q) {
    T(g, 24, 34, c.title, { 'font-size': 18, class: 't-b' });
    S('rect', { x: 20, y: 48, width: 444, height: 484, rx: 12, class: 'pc' }, g);
    S('rect', { x: 476, y: 48, width: 464, height: 484, rx: 12, class: 'pc' }, g);
    T(g, 36, 74, '题干', { 'font-size': 14, class: 't-b' });
    T(g, 448, 74, c.src, { 'font-size': 12, 'text-anchor': 'end', class: 't-mut' });
    var gH = S('g', null, g), gT = S('g', null, g);
    var RT = richText(gT, gH, 36, 100, c.stem, { size: 14, lh: 22, width: 410 });
    var dy = RT.end + 14;
    S('line', { x1: 32, y1: dy, x2: 452, y2: dy, class: 'sep', 'stroke-dasharray': '4 4' }, g);
    var avail = 526 - (dy + 8), s = Math.min(1, avail / 260);
    var D = S('g', { transform: 'translate(' + (26 + (432 - 432 * s) / 2).toFixed(1) + ',' + (dy + 8 + Math.max(0, (avail - 260 * s) / 2)).toFixed(1) + ') scale(' + s.toFixed(3) + ')' }, g);
    var M = c.draw(D) || {}, gC = S('g', null, g), sh = null, conns = [];
    [13, 12.5, 12, 11.5, 11].some(function (sz) { if (sh) sh.g.remove(); sh = sheet(g, c, sz); return sh.bottom <= 526; });
    if (sh.bottom > 528) console.warn('答题纸超高', c.id, sh.bottom);

    var t = START;
    function mark(k, ms) {
      (M[k] || []).forEach(function (m) { if (typeof m === 'function') q.at(ms, m); else q.show(m, ms); });
    }
    q.show(sh.dxh, t); t += LAB;
    c.ev.forEach(function (e, j) {
      var k = String(j + 1), color = COL[e[0]], ev = sh.ev[j], at = t;
      q.show(ev.g, at);
      q.at(at, function () {
        (RT.pieces[k] || []).forEach(function (p) { p.r.setAttribute('fill', color); Sh.fade(p.r, 1, 350); p.sp.style.fill = color; p.sp.style.fontWeight = 700; });
      });
      var p = (RT.pieces[k] || [])[0];
      if (p) {
        var x1 = p.x1 + 3, y1 = p.y - 5, x2 = 490, y2 = ev.ay, mx = (x1 + x2) / 2;
        var path = S('path', { d: 'M' + x1.toFixed(1) + ',' + y1.toFixed(1) + ' C' + mx.toFixed(1) + ',' + y1.toFixed(1) + ' ' + mx.toFixed(1) + ',' + y2.toFixed(1) + ' ' + x2 + ',' + y2.toFixed(1), class: 'conn', stroke: color, opacity: 0 }, gC);
        var len = 400; try { len = path.getTotalLength(); } catch (er) { }
        path.setAttribute('stroke-dasharray', len.toFixed(1)); path.setAttribute('stroke-dashoffset', len.toFixed(1));
        conns.push({ p: path, len: len, t0: at });
      }
      mark(k, at); t += STEP;
    });
    q.show(sh.dxa, t); mark('dx', t); t += GAP;
    sh.ls.forEach(function (l, i) {
      q.show(l.h, t); mark('l' + i, t); t += LAB;
      l.items.forEach(function (G) { q.show(G, t); t += ITEM; });
      t += GAP;
    });
    q.tick = function (now) {
      conns.forEach(function (cn) {
        var u = (now - cn.t0) / 550;
        if (u < 0) return;
        cn.p.setAttribute('stroke-dashoffset', (cn.len * (1 - Math.min(1, u))).toFixed(1));
        cn.p.setAttribute('opacity', (u < 1 ? 0.95 : Math.max(0.16, 0.95 - (u - 2.2) * 0.8)).toFixed(2));
      });
    };
  }

  /* ========== 每题配图（432×260），返回 { 依据序号: [元素或函数] } ========== */
  function add(M, k, el) { (M[k] = M[k] || []).push(el); return el; }
  function capt(G, s) { K.text(G, 0, 12, s, { size: 12, cls: 't-mut' }); }
  function bar(G, x, y, w, h, s, color, size) {
    var B = S('g', null, G);
    S('rect', { x: x, y: y, width: w, height: h, rx: h / 2, fill: color, 'fill-opacity': .85 }, B);
    T(B, x + w / 2, y + h / 2 + (size || 12) * .36, s, { 'font-size': size || 12, 'text-anchor': 'middle', 'font-weight': 700, fill: 'var(--on)' });
    return B;
  }
  function rnd(seed) { var s = seed; return function () { s = (s * 16807) % 2147483647; return (s - 1) / 2147483646; }; }

  function dTyphoid(G) {
    var M = {};
    capt(G, '典型伤寒热程与培养时间窗（示意）');
    var ch = K.chart(G, {
      x: 34, y: 40, w: 392, h: 96, x0: 0, x1: 35, y0: 36.5, y1: 40.6, reveal: false, tsize: 11,
      xticks: [[3.5, '第 1 周'], [10.5, '第 2 周'], [17.5, '第 3 周'], [24.5, '第 4 周'], [31.5, '第 5 周']], yticks: [[37, '37'], [38, '38'], [39, '39'], [40, '40']],
      bands: [{ from: 0, to: 7, label: '初期', color: C.blue, size: 11.5, ly: 6 }, { from: 7, to: 21, label: '极期', color: C.red, size: 11.5, ly: 6 }, { from: 21, to: 28, label: '缓解期', color: C.amber, size: 11.5, ly: 6 }, { from: 28, to: 35, label: '恢复期', color: C.green, size: 11.5, ly: 6 }],
      series: [{ pts: [[0, 37.2], [1.5, 38], [3, 38.6], [5, 39.2], [7, 39.7], [10, 39.8], [14, 39.8], [18, 39.7], [21, 39.4], [24, 38.4], [26, 37.8], [28, 37.1], [31, 36.9], [35, 36.9]], color: C.red, width: 2.6 }]
    });
    var d = S('g', null, G);
    S('line', { x1: ch.X(14), y1: 40, x2: ch.X(14), y2: 136, stroke: C.red, 'stroke-width': 1.4, 'stroke-dasharray': '4 3' }, d);
    S('circle', { cx: ch.X(14), cy: ch.Y(39.8), r: 5.5, fill: C.red, stroke: 'var(--pan)', 'stroke-width': 2 }, d);
    K.text(d, ch.X(14) + 8, ch.Y(38.75), '本例：第 14 天', { size: 12, bold: true, color: C.red });
    add(M, 2, d);
    add(M, 3, K.text(G, ch.X(14) + 8, ch.Y(37.45), 'P 88：脉搏不相应增快', { size: 12, bold: true, color: C.blue }));
    add(M, 'l0', bar(G, ch.X(0), 166, ch.X(14) - ch.X(0), 19, '血、骨髓培养 1–2 周', C.red));
    add(M, 'l0', bar(G, ch.X(7), 189, ch.X(35) - ch.X(7), 19, '肥达试验 第 2 周起', C.blue));
    add(M, 'l0', bar(G, ch.X(14), 212, ch.X(28) - ch.X(14), 19, '粪便培养 3–4 周', C.amber));
    add(M, 4, K.pill(G, 34, 252, '脾大', { color: C.red, size: 12 }));
    add(M, 5, K.pill(G, 96, 252, '嗜酸性粒细胞 ↓', { color: C.purple, size: 12 }));
    add(M, 6, K.pill(G, 218, 252, 'ALT ↑：中毒性肝炎（10%–50%）', { color: C.purple, size: 12 }));
    return M;
  }

  function dCirr(G) {
    var M = {}, P = K.person(G, 104, 10, .7, { jop: .34 });
    capt(G, '体征归为两类');
    add(M, 4, function () { P.jaundice(true); });
    add(M, 4, P.mark('chestR', 'macule', { n: 6, r: 11, label: '蜘蛛痣', lx: -72, ly: 92, color: C.red, size: 12 }));
    add(M, 4, P.mark('handR', 'flush', { rx: 9, ry: 9, op: .6, label: '肝掌', lx: -84, ly: 232, color: C.red, size: 12 }));
    add(M, 3, P.mark('abd', 'organ', { rx: 34, ry: 38, color: '#3b82c4', label: '腹水', lx: 84, ly: 166, size: 12 }));
    add(M, 3, P.mark('calfL', 'organ', { rx: 11, ry: 30, color: '#3b82c4', label: '水肿', lx: 62, ly: 292, size: 12 }));
    add(M, 5, P.mark([22, 136], 'organ', { rx: 10, ry: 15, color: C.pink, label: '脾大', lx: 84, ly: 124, size: 12 }));
    var a = K.card(G, 214, 26, 218, 0, '肝功能减退', ['黄疸、肝掌、蜘蛛痣', 'ALB 28，PTA 52%：合成下降'], { color: C.red, size: 12, tsize: 13, lh: 16, gap: 1 });
    var b = K.card(G, 214, a.bottom + 7, 218, 0, '门静脉高压', ['腹水、脾大（血小板可↓）', '食管胃底静脉曲张 → 出血'], { color: C.pink, size: 12, tsize: 13, lh: 16, gap: 1 });
    var c = K.card(G, 214, b.bottom + 7, 218, 0, '病毒仍在复制', 'HBV DNA 阳性 → 长期口服 NAs', { color: C.purple, size: 12, tsize: 13, lh: 16 });
    add(M, 4, a.g); add(M, 5, b.g); add(M, 7, c.g);
    return M;
  }

  function dSchisto(G) {
    var M = {};
    capt(G, '感染途径与鉴别关键');
    var st = [['🐌', '钉螺逸出尾蚴'], ['water', '接触疫水'], ['🖐', '经皮肤侵入'], ['liver', '肺 → 肝发育'], ['🥚', '虫卵沉积肝、肠']];
    st.forEach(function (s, i) {
      var g = S('g', null, G), x = 44 + i * 86;
      K.icon(g, x, 36, s[0], 22); K.text(g, x, 64, s[1], { size: 11.5, anchor: 'middle' });
      if (i) K.arrow(g, x - 62, 36, x - 26, 36, { w: 1.8, color: C.teal });
      add(M, i < 3 ? 1 : 3, g);
    });
    var P = K.person(G, 78, 74, .53, {});
    add(M, 2, P.mark('head', 'flush', { rx: 24, ry: 20, op: .35, label: '发热、头痛', lx: 44, ly: 14, color: C.red, size: 12 }));
    add(M, 3, P.mark('ruq', 'organ', { rx: 20, ry: 13, label: '肝大、触痛', lx: 88, ly: 130, color: C.red, size: 12 }));
    add(M, 3, P.mark([20, 146], 'organ', { rx: 9, ry: 12, color: C.pink, label: '脾大', lx: 88, ly: 168, size: 12 }));
    // 嗜酸性粒细胞比例：条形对比
    var X = 200, Y0 = 234, H = 128, g = S('g', null, G);
    K.text(g, X, 90, '嗜酸性粒细胞百分比', { size: 12.5, bold: true, color: C.purple });
    S('line', { x1: X, y1: Y0, x2: 430, y2: Y0, stroke: 'var(--mut)' }, g);
    [['正常', 5, C.mut, '0.5–5%'], ['急性血吸虫病', 40, C.purple, '20–40%'], ['伤寒', 0.8, C.red, '减少或消失']].forEach(function (b, i) {
      var x = X + 14 + i * 78, h = b[1] / 40 * (H - 18);
      S('rect', { x: x, y: Y0 - h, width: 48, height: h, rx: 3, fill: b[2], 'fill-opacity': .75 }, g);
      if (i === 1) S('rect', { x: x, y: Y0 - h, width: 48, height: h / 2, rx: 3, fill: 'var(--pan)', 'fill-opacity': .35 }, g);
      K.text(g, x + 24, Y0 - h - 6, b[3], { size: 12, bold: true, anchor: 'middle', color: b[2] });
      K.text(g, x + 24, Y0 + 16, b[0], { size: 12, anchor: 'middle' });
    });
    add(M, 4, g);
    return M;
  }

  function dDysent(G) {
    var M = {}, c = S('g', { transform: 'translate(4,18) scale(.86)' }, G), seg = {};
    capt(G, '病变部位与粪便镜检');
    var P = { ileum: 'M120,196 C100,198 78,198 58,194', cecum: 'M44,206 C30,206 26,190 30,176', asc: 'M30,176 L30,58', trans: 'M30,58 C30,30 60,26 130,30 C200,26 236,30 236,58', desc: 'M236,58 L236,168', sig: 'M236,168 C236,206 206,214 186,198 C168,184 150,190 146,206', rect: 'M146,206 L146,252' };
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
    var HL = plColon(c, P);
    add(M, 3, function () { HL(['sig', 'rect'], '#e0605a'); });
    add(M, 3, K.text(G, 124, 116, '乙状结肠、直肠', { size: 13, bold: true, color: C.red, anchor: 'middle' }));
    add(M, 3, K.text(G, 124, 134, '弥漫性炎症、浅表溃疡', { size: 12, color: C.red, anchor: 'middle' }));
    add(M, 1, K.pill(G, 232, 34, '粪-口途径', { color: C.teal, size: 12 }));
    // 显微镜视野
    var g = S('g', null, G), cx = 330, cy = 142, r = 82, R = rnd(11), i, x, y;
    S('circle', { cx: cx, cy: cy, r: r, fill: '#fbf6ec', stroke: 'var(--mut)', 'stroke-width': 3 }, g);
    for (i = 0; i < 26; i++) { var a = R() * 6.283, d = Math.sqrt(R()) * (r - 12); x = cx + Math.cos(a) * d; y = cy + Math.sin(a) * d; S('circle', { cx: x, cy: y, r: 5, fill: '#e8857f', stroke: '#b5473f', 'stroke-width': .8 }, g); }
    for (i = 0; i < 24; i++) { var a2 = R() * 6.283, d2 = Math.sqrt(R()) * (r - 14); x = cx + Math.cos(a2) * d2; y = cy + Math.sin(a2) * d2; S('circle', { cx: x, cy: y, r: 7.5, fill: '#dcd3ef', stroke: '#7d62b5', 'stroke-width': 1 }, g); [[-2.4, -1], [2.2, -1.6], [0, 2.4]].forEach(function (o) { S('circle', { cx: x + o[0], cy: y + o[1], r: 2.3, fill: '#5d3f96' }, g); }); }
    K.text(g, cx, 244, '白细胞 +++、红细胞 +++', { size: 12.5, bold: true, color: C.purple, anchor: 'middle' });
    add(M, 4, g);
    add(M, 5, K.pill(G, 324, 34, '血中性粒 88%', { color: C.purple, size: 12 }));
    return M;
  }

  function dJe(G) {
    var M = {};
    capt(G, '传播链、季节与极期三关');
    [['🐖', '猪', '主要传染源'], ['🦟', '三带喙库蚊', '叮咬传播'], ['🧒', '7 岁儿童', '易感者']].forEach(function (s, i) {
      var g = S('g', null, G), x = 74 + i * 142;
      K.icon(g, x, 46, s[0], 34); K.text(g, x, 84, s[1], { size: 13, bold: true, anchor: 'middle' }); K.text(g, x, 101, s[2], { size: 12, anchor: 'middle', cls: 't-mut' });
      if (i) K.arrow(g, x - 104, 46, x - 38, 46, { color: C.teal, w: 2.4 });
      add(M, i < 2 ? 1 : 2, g);
    });
    var m = S('g', null, G);
    for (var i = 0; i < 12; i++) {
      var on = i >= 6 && i <= 8, x = 6 + i * 35.4;
      S('rect', { x: x, y: 118, width: 32, height: 24, rx: 5, fill: on ? C.teal : 'var(--pan)', stroke: 'var(--line)' }, m);
      T(m, x + 16, 135, (i + 1) + '月', { 'font-size': 12, 'text-anchor': 'middle', 'font-weight': on ? 700 : 400, fill: on ? 'var(--on)' : 'var(--mut)' });
    }
    add(M, 1, m);
    var bx = [K.box(G, 16, 168, 112, 40, '高热', { color: C.red }), K.box(G, 160, 168, 112, 40, '抽搐', { color: C.red }), K.box(G, 304, 168, 112, 40, '呼吸衰竭', { color: C.red })];
    add(M, 3, bx[0]); add(M, 4, bx[1]); add(M, 'dx', bx[2]);
    var ln = S('g', null, G);
    K.arrow(ln, 130, 184, 156, 184, { w: 2, color: C.red }); K.arrow(ln, 158, 196, 132, 196, { w: 2, color: C.red });
    K.arrow(ln, 274, 184, 300, 184, { w: 2, color: C.red }); K.arrow(ln, 302, 196, 276, 196, { w: 2, color: C.red });
    K.text(ln, 216, 230, '三者互为因果；呼吸衰竭是主要死因', { size: 12.5, bold: true, color: C.red, anchor: 'middle' });
    add(M, 'dx', ln);
    add(M, 5, K.text(G, 216, 252, '脑膜刺激征 + 病理征 = 脑膜和脑实质都受累', { size: 12, anchor: 'middle', cls: 't-mut' }));
    return M;
  }

  function dCholera(G) {
    var M = {}, P = K.person(G, 98, 12, .7, {});
    capt(G, '脱水体征与临床分型');
    add(M, 5, P.mark('eyeR', 'ring', { r: 7, color: C.blue, label: '眼窝凹陷', lx: -62, ly: 26, size: 12 }));
    add(M, 5, P.mark('neck', 'ring', { r: 8, color: C.blue, label: '声嘶', lx: 62, ly: 60, size: 12 }));
    add(M, 5, P.mark('handL', 'ring', { r: 11, color: C.blue, label: '皱瘪', lx: 84, ly: 238, size: 12 }));
    add(M, 6, P.mark('calfR', 'pain', { label: '腓肠肌痉挛', lx: -44, ly: 312, color: C.red, size: 12 }));
    add(M, 2, P.mark('abd', 'organ', { rx: 20, ry: 14, color: C.teal, label: '无痛性腹泻', lx: 58, ly: 168, size: 12 }));
    var g = S('g', null, G);
    S('path', { d: 'M226,34 L234,86 L278,86 L286,34 Z', fill: 'none', stroke: 'var(--mut)', 'stroke-width': 2 }, g);
    S('path', { d: 'M229,50 L234.500,85 L277.500,85 L283,50 Z', fill: '#dfe3e0', stroke: 'none' }, g);
    [[240, 60], [256, 70], [268, 58], [262, 79], [245, 76]].forEach(function (p) { S('ellipse', { cx: p[0], cy: p[1], rx: 3.2, ry: 1.8, fill: '#b9c0bb' }, g); });
    K.text(g, 298, 50, '米泔水样便', { size: 13, bold: true, color: C.teal }); K.text(g, 298, 70, '无粪臭，稍有鱼腥味', { size: 12, cls: 't-mut' });
    add(M, 2, g);
    var tb = K.grid(G, { x: 222, y: 112, cols: [54, 50, 58, 50], rh: 28, hh: 26, size: 12, head: ['', '轻型', '中型', '重型'], rows: [['便次', '<10', '10–20', '>20'], ['收缩压', '正常', '70–90', '<70'], ['尿量/24h', '略少', '<500', '<50']], hcolor: function (i) { return [null, C.green, C.amber, C.red][i]; } });
    add(M, 5, function () { tb.hlCol(2); });
    add(M, 5, K.text(G, 328, 244, 'BP 80/50 → 中型', { size: 12.5, bold: true, color: C.amber, anchor: 'middle' }));
    return M;
  }

  function dLepto(G) {
    var M = {}, P = K.person(G, 104, 12, .7, {});
    capt(G, '三体征与肺弥漫性出血型三期');
    add(M, 1, P.mark('footL', 'organ', { rx: 15, ry: 9, color: C.teal, label: '疫水', lx: 62, ly: 338, size: 12 }));
    add(M, 2, P.mark('head', 'flush', { rx: 24, ry: 22, op: .28 }));
    add(M, 3, P.mark('eyeR', 'ring', { r: 7, color: C.red, label: '结膜充血', lx: -58, ly: 28, size: 12 }));
    add(M, 3, P.mark('calfR', 'pain', { label: '腓肠肌压痛', lx: -46, ly: 296, color: C.red, size: 12 }));
    add(M, 3, P.mark('groinL', 'node', { label: '淋巴结大', lx: 80, ly: 236, color: C.amber, size: 12 }));
    add(M, 4, P.mark('chestR', 'organ', { rx: 13, ry: 22, color: '#b3162a' }));
    add(M, 4, P.mark('chestL', 'organ', { rx: 13, ry: 22, color: C.red, label: '肺出血', lx: 84, ly: 108, size: 12 }));
    var ph = [['先兆期（可逆）', '气促、心慌、血痰；散在啰音、点片影', C.amber], ['出血期', '面色青灰、发绀；满肺啰音、咯血', C.red], ['垂危期', '口鼻涌出血性泡沫，窒息死亡', C.pink]];
    ph.forEach(function (p, i) {
      var c = K.card(G, 218, 30 + i * 76, 214, 62, p[0], p[1], { color: p[2], size: 12, tsize: 13, lh: 16 });
      if (i) K.arrow(c.g, 325, 30 + i * 76 - 13, 325, 30 + i * 76 - 2, { w: 2, color: p[2], hl: 7, hw: 4.5 });
      add(M, i ? 'dx' : 4, c.g);
    });
    var now = S('rect', { x: 214, y: 26, width: 222, height: 70, rx: 14, fill: 'none', stroke: C.acc, 'stroke-width': 2.4, 'stroke-dasharray': '6 4' }, G);
    add(M, 5, now);
    return M;
  }

  function dHfrs(G) {
    var M = {}, P = K.person(G, 92, 12, .7, {});
    capt(G, '三红、出血点与五期曲线');
    add(M, 2, P.mark('head', 'pain', { label: '头痛', lx: -48, ly: 36, color: C.red, size: 12 }));
    add(M, 2, P.mark('waistR', 'pain', { label: '腰痛', lx: -58, ly: 186, color: C.red, size: 12 }));
    var fl = S('g', null, G);
    [['face', 24, 20], ['neck', 12, 10], ['chestU', 36, 16]].forEach(function (f) { var a = P.at(f[0]); S('ellipse', { cx: a[0], cy: a[1], rx: f[1] * .7, ry: f[2] * .7, fill: 'var(--lesion)', 'fill-opacity': .42 }, fl); });
    add(M, 3, fl); add(M, 3, K.text(G, 126, 62, '三红', { size: 12, bold: true, color: C.red }));
    add(M, 4, P.mark('axL', 'pete', { n: 18, r: 10, sy: 1.6, label: '条索样出血点', lx: 78, ly: 98, color: C.red, size: 12 }));
    var ch = K.chart(G, {
      x: 236, y: 44, w: 192, h: 126, x0: 0, x1: 14, y0: 0, y1: 100, reveal: false, noY: true, tsize: 11,
      xticks: [[0, '第 1'], [5, '5'], [9, '9'], [14, '14']],
      bands: [{ from: 0, to: 5, label: '发热期', color: C.red, size: 11, ly: 6 }, { from: 5, to: 7, label: '休克', color: C.purple, size: 11, ly: 6 }, { from: 7, to: 10.5, label: '少尿', color: C.amber, size: 11, ly: 6 }, { from: 10.5, to: 14, label: '多尿', color: C.blue, size: 11, ly: 6 }],
      series: [{ pts: [[0, 30], [1, 84], [2, 90], [4, 88], [5, 60], [6, 28], [14, 26]], color: C.red, width: 2.4 }, { pts: [[0, 72], [4, 70], [5, 56], [6, 30], [7, 50], [9, 78], [14, 72]], color: C.purple, width: 2.4 }]
    });
    K.legend(G, 236, 208, [[C.red, '体温'], [C.purple, '收缩压']], { size: 12 });
    var d = S('g', null, G);
    S('line', { x1: ch.X(6), y1: 44, x2: ch.X(6), y2: 170, stroke: C.acc, 'stroke-width': 2, 'stroke-dasharray': '4 3' }, d);
    K.text(d, ch.X(6) + 6, ch.Y(4), '本例：热退血压降', { size: 12, bold: true, color: C.acc });
    add(M, 5, d);
    add(M, 6, K.pill(G, 236, 240, '异淋↑、血小板↓、尿蛋白 +++', { color: C.purple, size: 12 }));
    return M;
  }

  function dMen(G) {
    var M = {}, P = K.person(G, 92, 12, .7, {});
    capt(G, '瘀点融合成瘀斑 → 休克 → DIC');
    add(M, 2, P.mark('head', 'pain', { label: '头痛', lx: -48, ly: 36, color: C.red, size: 12 }));
    var ec = S('g', null, P.marks);
    ['chestR', 'abdL', 'thighR', 'thighL', 'calfL', 'armL'].forEach(function (n, i) { ec.appendChild(P.mark(n, 'ecchy', { n: 4, r: 11, seed: 31 + i })); ec.appendChild(P.mark(n, 'pete', { n: 10, r: 16, seed: 71 + i })); });
    add(M, 3, ec);
    add(M, 3, K.text(G, 134, 208, '瘀斑', { size: 12, bold: true, color: C.pink }));
    var st = [['内毒素（脂寡糖）', '小血管损伤、微循环障碍', C.purple, 3], ['感染性休克', 'BP 60/40，面色苍白，四肢厥冷', C.red, 4], ['DIC', '血小板减少，凝血酶原时间延长', C.pink, 6]];
    st.forEach(function (p, i) {
      var c = K.card(G, 206, 26 + i * 64, 226, 50, p[0], p[1], { color: p[2], size: 12, tsize: 13, lh: 16 });
      if (i) K.arrow(c.g, 318, 26 + i * 64 - 13, 318, 26 + i * 64 - 2, { w: 2, color: p[2], hl: 7, hw: 4.5 });
      add(M, p[3], c.g);
    });
    var m = S('g', null, G);
    for (var i = 0; i < 12; i++) {
      var on = i >= 1 && i <= 3, x = 206 + i * 18.900;
      S('rect', { x: x, y: 222, width: 17.5, height: 20, rx: 4, fill: on ? C.teal : 'var(--pan)', stroke: 'var(--line)' }, m);
      T(m, x + 8.700, 236, String(i + 1), { 'font-size': 11.5, 'text-anchor': 'middle', 'font-weight': on ? 700 : 400, fill: on ? 'var(--on)' : 'var(--mut)' });
    }
    K.text(m, 318, 257, '2～4 月为流行高峰', { size: 12, anchor: 'middle', color: C.teal, bold: true });
    add(M, 1, m);
    return M;
  }

  function dMal(G) {
    var M = {};
    capt(G, '外周血薄涂片与发热曲线（示意）');
    var ch = K.chart(G, { x: 212, y: 40, w: 216, h: 86, x0: 0, x1: 96, y0: 36.5, y1: 41.2, reveal: false, tsize: 11, xticks: [[0, '第 1'], [24, '2'], [48, '3'], [72, '4'], [96, '天']], yticks: [[37, '37'], [39, '39'], [41, '41']], series: [{ lin: true, pts: [[0, 37], [5, 39.8], [14, 38.6], [22, 40.4], [32, 38.2], [38, 39.900], [50, 38.900], [58, 40.7], [70, 38.8], [80, 40.3], [96, 40.2]], color: C.red, width: 2.4 }] });
    ch.g.setAttribute('opacity', 0); add(M, 2, ch.g);
    add(M, 2, K.text(G, 320, 162, '恶性疟：发热不规则、常无间歇', { size: 12, anchor: 'middle', bold: true, color: C.red }));
    var g = S('g', null, G), cx = 96, cy = 116, r = 90, R = rnd(23), pts = [], i;
    S('circle', { cx: cx, cy: cy, r: r, fill: '#fdf5ee', stroke: 'var(--mut)', 'stroke-width': 3 }, g);
    for (i = 0; i < 400 && pts.length < 32; i++) { var a = R() * 6.283, d = Math.sqrt(R()) * (r - 15), x = cx + Math.cos(a) * d, y = cy + Math.sin(a) * d; if (pts.every(function (p) { return Math.hypot(p[0] - x, p[1] - y) > 25; })) pts.push([x, y]); }
    pts.forEach(function (p, j) {
      S('circle', { cx: p[0], cy: p[1], r: 12, fill: '#f2b0a8', stroke: '#d48a80', 'stroke-width': 1 }, g); S('circle', { cx: p[0], cy: p[1], r: 4.5, fill: '#f9d9d3' }, g);
      if (j % 4 === 0) (j % 8 === 0 ? [[-3, -2], [4, 4]] : [[3, -3]]).forEach(function (o) { S('circle', { cx: p[0] + o[0], cy: p[1] + o[1], r: 3.6, fill: 'none', stroke: '#4b5bb5', 'stroke-width': 1.5 }, g); S('circle', { cx: p[0] + o[0] + 3.2, cy: p[1] + o[1] - 1.8, r: 1.5, fill: '#a3174b' }, g); });
    });
    K.text(g, cx, 226, '环状体，一个红细胞可有多个', { size: 12, anchor: 'middle', bold: true, color: C.purple });
    add(M, 6, g);
    add(M, 1, K.pill(G, 0, 252, '✈ 非洲 → 10 天内发病', { color: C.teal, size: 12 }));
    add(M, 3, K.card(G, 206, 176, 226, 0, '脑型疟', '受染红细胞黏附脑微血管 → 阻塞、缺氧 → 昏迷、抽搐', { color: C.red, size: 12, tsize: 13, lh: 16 }).g);
    return M;
  }

  function dAids(G) {
    var M = {}, cx = 100, cy = 128, L = S('g', null, G);
    capt(G, '胸部影像示意与 CD4 分层');
    [-1, 1].forEach(function (s) { S('path', { d: 'M' + (cx + s * 12) + ',' + (cy - 78) + ' C' + (cx + s * 72) + ',' + (cy - 78) + ' ' + (cx + s * 86) + ',' + (cy + 30) + ' ' + (cx + s * 74) + ',' + (cy + 72) + ' C' + (cx + s * 48) + ',' + (cy + 82) + ' ' + (cx + s * 22) + ',' + (cy + 78) + ' ' + (cx + s * 12) + ',' + (cy + 66) + ' Z', fill: '#26333a', stroke: '#7f949e', 'stroke-width': 1.6 }, L); });
    S('rect', { x: cx - 5, y: cy - 98, width: 10, height: 36, rx: 4, fill: '#7f949e' }, L);
    var net = S('g', null, G), R = rnd(5), i;
    for (i = 0; i < 170; i++) { var side = i % 2 ? 1 : -1, x = cx + side * (20 + R() * 50), y = cy - 58 + R() * 122; S('path', { d: 'M' + x.toFixed(1) + ',' + y.toFixed(1) + ' l' + (R() * 14 - 7).toFixed(1) + ',' + (R() * 14 - 7).toFixed(1), stroke: '#dfe8ec', 'stroke-width': 1.3, 'stroke-opacity': .7 }, net); }
    add(M, 6, net);
    add(M, 6, K.text(G, cx, 226, '双肺弥漫性间质浸润', { size: 12.5, bold: true, color: C.purple, anchor: 'middle' }));
    add(M, 3, K.text(G, cx, 246, '干咳、气促重而啰音少', { size: 12, color: C.red, anchor: 'middle' }));
    // CD4 标尺
    var g = S('g', null, G), X = 216, W = 212, y0 = 58;
    K.text(g, X, 36, 'CD4⁺T（个/μl）', { size: 12.5, bold: true });
    var XX = function (v) { return X + W - v / 500 * W; };
    S('rect', { x: X, y: y0, width: W, height: 14, rx: 7, fill: 'var(--pan)', stroke: 'var(--line)' }, g);
    [[500, 200, C.green], [200, 100, C.amber], [100, 50, C.orange], [50, 0, C.red]].forEach(function (b) { S('rect', { x: XX(b[0]), y: y0, width: XX(b[1]) - XX(b[0]), height: 14, fill: b[2], 'fill-opacity': .55 }, g); });
    [500, 200, 100, 0].forEach(function (v) { K.text(g, XX(v), y0 + 30, String(v), { size: 11.5, anchor: 'middle', cls: 't-mut' }); });
    [['<200', '肺孢子菌肺炎、隐孢子虫', C.amber], ['<100', '弓形虫脑病、隐球菌脑膜炎', C.orange], ['<50', 'CMV、MAC 播散', C.red]].forEach(function (r, i) { var yy = 116 + i * 26; K.pill(g, X, yy, r[0], { color: r[2], size: 12 }); K.text(g, X + 52, yy, r[1], { size: 12 }); });
    add(M, 5, g);
    var mk = S('g', null, G);
    S('path', { d: 'M' + XX(46) + ',' + (y0 - 2) + ' l-6,-10 l12,0 Z', fill: C.acc }, mk); K.text(mk, XX(46) - 10, y0 - 6, '本例 46', { size: 12, bold: true, color: C.acc, anchor: 'end' });
    add(M, 5, mk);
    add(M, 4, K.pill(G, 216, 204, '口腔念珠菌：易擦去的白膜', { color: C.red, size: 12 }));
    add(M, 2, K.pill(G, 216, 236, '发热、腹泻、消瘦：HIV 相关症状', { color: C.red, size: 12 }));
    return M;
  }

  /* ========== 右侧要点：可以照着写的完整答案 ========== */
  function ans(rows) { return rows.map(function (r) { return '<h3>' + r[0] + '</h3>' + (Array.isArray(r[1]) ? '<ul>' + r[1].map(function (x) { return '<li>' + x + '</li>'; }).join('') + '</ul>' : '<p>' + r[1] + '</p>'); }).join(''); }
  function warn(s, t) { return '<div class="box warn"><b class="t">' + (t || '易错') + '</b>' + s + '</div>'; }
  var HTML = {
    typhoid: '<h2>伤寒合并中毒性肝炎</h2><p class="en">2026-01 本部临床考过；第 10 版 p178–184</p>' + ans([
      ['诊断', '伤寒（极期），合并中毒性肝炎'],
      ['诊断依据', ['流行病学：青年男性（伤寒以夏秋季、学龄期儿童和青年多见）', '临床：持续高热 2 周、体温 39.8℃，处于极期；心率 88 次/分，体温高而脉搏不相应增快，即相对缓脉；脾大', '实验室：嗜酸性粒细胞减少是伤寒的特征性血象；ALT 升高提示并发中毒性肝炎']],
      ['检查及原因', ['血培养：病程第 1～2 周阳性率最高（80%～90%），是确诊依据', '骨髓培养：阳性率 80%～95%，用过抗菌药物、血培养阴性时更有帮助', '肥达试验：第 2 周起阳性，O ≥1:80 且 H ≥1:160 有辅助意义，动态 4 倍升高意义更大', '粪便培养第 3～4 周阳性率最高（约 75%），尿培养约 25%', '血常规、肝功能、肝炎病毒标志物、腹部 B 超：评估中毒性肝炎，排除病毒性肝炎']],
      ['病原治疗', ['首选第三代喹诺酮：左氧氟沙星 0.5 g 口服，每天 1 次；或环丙沙星 0.5 g 口服，每天 2 次；疗程 14 天', '18 岁以下、孕妇、哺乳期妇女和多重耐药株：头孢曲松等第三代头孢菌素', '补充：肠道隔离，流质或无渣饮食，便秘用生理盐水低压灌肠，防肠出血、肠穿孔']]
    ]) + warn('看到 ALT 升高就写“病毒性肝炎”是这道题最常见的失分点。持续高热、相对缓脉、嗜酸性粒细胞减少同时出现，先写伤寒。'),
    cirrhosis: '<h2>乙型肝炎肝硬化失代偿期（腹水）</h2><p class="en">2026-01 本部临床考过，回忆只有“乙肝抗原阳性、腹水”，其余题干为补全；第 10 版 p38、p42、p44–47</p>' + ans([
      ['诊断', '乙型肝炎肝硬化（失代偿期），腹水'],
      ['诊断依据', ['流行病学：HBsAg 阳性 20 年', '临床：乏力、食欲缺乏、腹胀、尿少；黄疸、肝掌、蜘蛛痣（肝功能减退）；脾大、腹水（门静脉高压）', '实验室：白蛋白 <35 g/L、总胆红素 >35 μmol/L、PTA <60%，达到失代偿标准；HBsAg、HBV DNA 阳性']],
      ['进一步检查', ['病毒学：两对半定量、HBV DNA 定量；抗-HCV、抗-HDV 排除重叠感染', '肝功能全套、凝血功能（PTA、INR）、血常规（脾功能亢进）、肾功能、电解质、血氨', '诊断性腹腔穿刺：常规、生化、细菌培养，排除自发性细菌性腹膜炎', 'B 超、增强 CT 或 MRI、AFP：筛查肝细胞癌；胃镜：食管胃底静脉曲张；瞬时弹性成像']],
      ['治疗', ['抗病毒：失代偿期乙肝肝硬化不论 ALT、HBV DNA 和 HBeAg 情况均应治疗；选恩替卡韦、TDF 或 TAF，长期口服；禁用干扰素（失代偿期肝硬化是绝对禁忌证）', '一般：休息，合理饮食，戒酒，避免损肝药物', '腹水：限钠，螺内酯加呋塞米，补充白蛋白，必要时放腹水（按内科学）', '防治并发症：上消化道出血、肝性脑病、感染、肝肾综合征；定期 B 超和 AFP 监测；终末期考虑肝移植']]
    ]) + warn('题干若给出“短期内黄疸迅速加深、PTA ≤40%”，要改写慢加急性或慢性肝衰竭。失代偿期不能用干扰素。'),
    schisto: '<h2>急性血吸虫病</h2><p class="en">2025-06 眼视光、2025-01 全科考过；第 10 版 p286–289</p>' + ans([
      ['诊断', '急性血吸虫病（日本血吸虫病）'],
      ['诊断依据（5 分）', ['流行病学：青年男性，有疫水接触史（诊断的必要条件）', '临床：发热、头痛 1 个月；肝脾大、肝区触痛（90% 以上肝大伴压痛，左叶显著；半数轻度脾大）', '实验室：嗜酸性粒细胞显著升高（急性期多占 20%～40%）']],
      ['进一步检查（3 分）', ['病原学：粪便查虫卵（改良加藤厚涂片法）、毛蚴孵化，检出即确诊；必要时直肠黏膜活检', '免疫学：抗体（COPT、IHA、ELISA）；循环抗原可判断现症感染和疗效', '肝功能、B 超；胸片']],
      ['鉴别诊断（3 分）', ['伤寒：持续高热、相对缓脉、玫瑰疹，嗜酸性粒细胞减少或消失，血培养阳性', '阿米巴肝脓肿：肝区痛明显，B 超见液性暗区，脓液呈巧克力样，可找到滋养体', '粟粒性结核：结核中毒症状，胸片见粟粒影', '败血症：寒战高热，中性粒细胞升高，血培养阳性']],
      ['治疗（补充）', '吡喹酮总量 120 mg/kg（儿童 140 mg/kg），6 天分次服，其中一半在前 2 天服完；高热、中毒症状严重者补液和支持']
    ]) + warn('有的急性重症患者也可出现缓脉，区分伤寒和血吸虫病主要看嗜酸性粒细胞：血吸虫病显著增多，伤寒减少或消失。'),
    dysentery: '<h2>急性细菌性痢疾（普通型）</h2><p class="en">2025-06 眼视光、2025-01 考过；第 10 版 p185–190</p>' + ans([
      ['诊断', '急性细菌性痢疾（普通型）'],
      ['诊断依据（5 分）', ['流行病学：渔民，饮食、饮水易受污染；粪-口途径传播，夏秋季多见', '临床：发热、腹泻，由水样便转为黏液脓血便（多伴腹痛、里急后重、左下腹压痛）', '实验室：粪便大量白细胞、红细胞和黏液（白细胞 ≥15 个/HP 即可临床诊断）；血白细胞升高，中性粒细胞 88%']],
      ['进一步检查（3 分）', ['粪便培养 + 药敏试验：检出志贺菌为确诊依据；用抗菌药前取脓血部分，早期、多次送检', '粪便镜检找溶组织内阿米巴滋养体、血吸虫卵；必要时毛蚴孵化', '电解质、肾功能、血气']],
      ['详细治疗方案（3 分）', ['一般治疗：消化道隔离到临床症状消失、粪便培养连续 2 次阴性；卧床，流食，忌生冷油腻', '抗菌治疗：首选喹诺酮类，环丙沙星口服，疗程 3～5 天；儿童、孕妇和哺乳期妇女如非必要不用，改用头孢曲松或匹美西林；可同时用小檗碱', '对症：口服补液盐，严重脱水先静脉后口服；高热物理降温；腹痛剧烈用颠茄或阿托品']]
    ]) + warn('“九江渔民”容易让人想到血吸虫病：血吸虫病发热时间长、嗜酸性粒细胞升高；本例病程短、中性粒细胞升高、脓血便，先写菌痢，再把血吸虫病放进鉴别诊断。'),
    je: '<h2>流行性乙型脑炎</h2><p class="en">2025-06 夏季卷考过；第 10 版 p113–119</p>' + ans([
      ['诊断', '流行性乙型脑炎'],
      ['诊断依据', ['流行病学：7 岁儿童，夏季到乡下，住处旁有养猪场（猪是主要传染源，三带喙库蚊传播，80%～90% 病例在 7～9 月，10 岁以下多见）', '临床：突发高热，嗜睡、昏睡、抽搐，颈抵抗，病理征阳性；皮肤无瘀点']],
      ['鉴别诊断', ['中毒性菌痢：起病更急，24 小时内出现高热、抽搐、昏迷和感染性休克；一般无脑膜刺激征，脑脊液多正常；肛拭子或灌肠取粪镜检见大量脓细胞', '化脓性脑膜炎（流脑）：冬春季，皮肤黏膜瘀点瘀斑，脑脊液脓样，糖和氯化物明显降低，涂片、培养找到细菌', '结核性脑膜炎：起病较缓，有结核病史，脑脊液蛋白明显增高、氯化物明显下降、糖降低，抗酸染色阳性', '其他病毒性脑炎：靠血清学和病毒分离']],
      ['进一步检查', ['乙脑病毒特异性 IgM（血清或脑脊液）：病后 3～4 天出现，早期诊断', '腰椎穿刺：压力增高，无色透明或微混，白细胞多在 (50～500)×10⁶/L，蛋白轻度增高，糖和氯化物正常', '血常规：白细胞 (10～20)×10⁹/L，中性粒细胞 >80%', '灌肠取粪镜检排除中毒性菌痢；头颅 CT 或 MRI']],
      ['治疗（补充）', '把好高热、抽搐、呼吸衰竭三关：物理降温为主，肛温保持 38℃ 左右；20% 甘露醇脱水，地西泮止抽；保持气道通畅，必要时机械通气']
    ]) + warn('夏秋季儿童高热、抽搐，鉴别诊断第一条一定写中毒性菌痢；乙脑很少出现循环衰竭。'),
    cholera: '<h2>霍乱（脱水期，中型）</h2><p class="en">2025-06 夏季卷考过；第 10 版 p203–210</p>' + ans([
      ['诊断', '霍乱（脱水期，中型）；未获病原学结果前写“疑似霍乱”'],
      ['诊断依据', ['流行病学：进食不洁海鲜', '临床：无痛性剧烈腹泻，米泔水样便，先泻后吐，不发热；脱水、血压下降（80/50 mmHg）、腓肠肌痉挛']],
      ['鉴别诊断', ['急性细菌性痢疾：发热、腹痛、里急后重、黏液脓血便', '细菌性食物中毒：共餐者集体发病，潜伏期短，先吐后泻，阵发性腹部剧痛', '大肠埃希菌性肠炎（ETEC、EPEC）：粪便培养鉴别', '病毒性肠炎：轮状病毒等，秋冬季、婴幼儿多见']],
      ['进一步检查', ['粪便动力试验和制动试验：快速诊断（O1 群抗血清不能制动，再加 O139 抗血清）', '粪便涂片：革兰阴性弧菌，鱼群样排列', '增菌培养：pH 8.6 碱性蛋白胨水增菌后接种 TCBS 等选择性培养基，确诊；用抗菌药前留取', '快速抗原检测、PCR；双份血清抗体 4 倍升高', '血常规（血液浓缩）、电解质、尿素氮、肌酐、血气']],
      ['处理（补充）', ['甲类传染病：2 小时内上报，严格隔离；症状消失后隔天粪便培养 1 次，连续 2 次阴性才解除隔离', '补液是关键：早期、迅速、足量，先盐后糖，先快后慢，纠酸补钙，见尿补钾；中型最初 1～2 小时每分钟 5～10 ml', '抗菌药只是辅助：环丙沙星、多西环素等']]
    ]) + warn('分型看收缩压：中型 70～90 mmHg，重型低于 70 mmHg；抗菌药不能代替补液。'),
    lepto: '<h2>钩端螺旋体病，肺弥漫性出血型</h2><p class="en">2025-01 他卷病例考过钩体病，同轮简答考“肺出血型的表现和治疗原则”；第 10 版 p246–251</p>' + ans([
      ['诊断', '钩端螺旋体病，肺弥漫性出血型（先兆期）'],
      ['诊断依据', ['流行病学：青壮年农民，10 天前赤脚下稻田（28 天内接触疫水）', '临床：高热、全身酸痛、乏力（三症状）；眼结膜充血、腓肠肌压痛、淋巴结肿大（三体征）；第 4 天出现心慌、气促、血痰，呼吸心率增快、肺部湿啰音', '实验室：胸片双肺散在点片状阴影']],
      ['进一步检查', ['显微凝集试验（MAT）：1 次效价 ≥1:400，或早晚期双份血清 4 倍升高', 'ELISA 查特异性 IgM；血培养（发病 1 周内，柯氏培养基，28℃）；PCR', '血气分析、血常规、肾功能、尿常规']],
      ['治疗原则', ['三早一就：早发现、早诊断、早治疗、就近治疗', '绝对卧床、就地抢救，吸氧，保持气道通畅', '及早使用镇静剂：异丙嗪、氯丙嗪、地西泮，必要时哌替啶', '氢化可的松缓慢静脉注射，严重者每天 1000～2000 mg', '病原治疗：青霉素 40 万 U，每 6～8 小时肌注，疗程 7 天；首剂后半小时至 4 小时警惕赫氏反应', '酌情用强心药；慎用升压药和高渗液，补液不宜过多过快']]
    ]) + warn('第 10 版写的是“严重者每天 1000～2000 mg”氢化可的松，不要照旧笔记写 200～300 mg。'),
    hfrs: '<h2>肾综合征出血热，低血压休克期</h2><p class="en">预测题：近两年名词解释考过两次，还没出过病例；第 10 版 p119–129</p>' + ans([
      ['诊断', '肾综合征出血热（低血压休克期）'],
      ['诊断依据', ['流行病学：秋末冬初，农民，家中有鼠', '临床：发热伴头痛、腰痛、眼眶痛；颜面、颈、上胸部潮红，球结膜水肿，腋下条索状出血点；体温下降后症状反而加重，血压 80/56 mmHg、尿少', '实验室：白细胞增多，异型淋巴细胞 12%，血小板减少，尿蛋白 +++']],
      ['确诊检查', ['特异性 IgM 阳性（发病第 1～2 天即可检出），或检出病毒 RNA，或特异性 IgG 双份血清 4 倍升高', '肾功能、电解质、血气、凝血功能、心电图']],
      ['鉴别诊断', '流脑、伤寒、败血症、钩体病、流行性斑疹伤寒；休克期还要鉴别中毒性菌痢、休克型肺炎'],
      ['治疗原则', ['三早一就：早诊断、早休息、早治疗、就近治疗；把好休克、少尿、出血三关', '液体复苏：先快后慢、先晶后胶、晶三胶一、胶不过千；首剂 1000 ml 在 60 分钟内滴入', '纠正酸中毒：5% 碳酸氢钠', '血容量恢复后仍低血压：首选去甲肾上腺素，必要时联用多巴胺；强心、糖皮质激素', '为少尿期做准备：稳定内环境、促进利尿、血液净化']]
    ]) + warn('“热退症状反而加重”是出血热和一般感染的分水岭；发热期慎用退热发汗药。', '题眼'),
    mening: '<h2>暴发型流脑，休克型</h2><p class="en">预测题：名词解释考过流脑；第 10 版 p166–171</p>' + ans([
      ['诊断', '流行性脑脊髓膜炎（暴发型，休克型），并发 DIC'],
      ['诊断依据', ['流行病学：4 岁，2 月发病，幼儿园有类似病例', '临床：突起高热、头痛、呕吐；瘀点迅速增多、融合成瘀斑；24 小时内血压下降、四肢厥冷；颈软（休克型脑膜刺激征可不明显）', '实验室：白细胞和中性粒细胞明显升高；血小板减少、凝血酶原时间延长']],
      ['进一步检查', ['瘀点组织液涂片：阳性率 60%～80%，早期诊断；血、瘀斑组织液培养，用抗菌药前采集', '脑脊液：病初或休克患者多无改变，12～24 小时后复查', '脑膜炎奈瑟菌抗原检测；凝血功能和 DIC 指标、血气、乳酸']],
      ['鉴别诊断', '其他细菌所致败血症和感染性休克、各种紫癜、中毒性菌痢、乙脑'],
      ['治疗', ['尽早抗菌：高度怀疑后 30 分钟内给药；大剂量青霉素，或头孢噻肟、头孢曲松，可联合用药', '迅速纠正休克：扩充血容量（儿童最初 1 小时 10～20 ml/kg），5% 碳酸氢钠纠酸，“先盐后糖、先快后慢”；在此基础上用山莨菪碱每次 0.3～0.5 mg/kg，重者 1 mg/kg，隔 10～15 分钟静注', 'DIC：高度怀疑时尽早用肝素 0.5～1.0 mg/kg，之后补充新鲜血液、血浆和维生素 K', '毒血症状明显者短程激素，一般不超过 3 天；保护心、肾等重要器官', '隔离到症状消失后 3 天，一般不少于病后 7 天；接触者医学观察 7 天']]
    ]) + warn('休克型早期脑脊液可以正常，不能因为“脑脊液正常”排除流脑；瘀斑加休克就先用抗菌药。'),
    malaria: '<h2>重症恶性疟（脑型疟）</h2><p class="en">预测题：名词解释考过黑尿热两次；第 10 版 p267–275</p>' + ans([
      ['诊断', '恶性疟，重症疟疾（脑型）'],
      ['诊断依据', ['流行病学：10 天前离开非洲疟疾流行区，未防蚊（恶性疟潜伏期 7～12 天）', '临床：不规则寒战、高热、大汗；意识障碍、抽搐；贫血、黄疸、脾大', '实验室：外周血涂片见环状体，原虫密度 8%（我国人群 >5% 即可致重症）；严重贫血、血小板减少、低血糖']],
      ['检查', ['外周血厚、薄涂片染色镜检：确诊的金标准；骨髓涂片阳性率稍高；RDT、PCR 确定虫种', '血糖、血气、肝肾功能、尿常规（酱油色尿提示黑尿热）；G6PD 活性', '腰椎穿刺、头颅影像排除其他中枢感染']],
      ['鉴别诊断', '乙脑、流脑、中毒性菌痢、败血症、伤寒等发热伴意识障碍的疾病'],
      ['治疗', ['首选青蒿琥酯静脉注射：成人每次 120 mg，0、12、24 小时各 1 次，以后每天 1 次，至少 7 天', '清醒、能进食后改口服青蒿素复方制剂（ACT）1 个疗程', '对症支持：物理降温；甘露醇脱水、地西泮止抽；纠正低血糖、酸中毒、低氧血症', '及时报告；消灭按蚊、防蚊叮咬']]
    ]) + warn('恶性疟没有休眠子，不会“复发”，但治疗不彻底可以“再燃”；氯喹不推荐用于恶性疟。'),
    aids: '<h2>艾滋病期合并肺孢子菌肺炎</h2><p class="en">预测题：简答考过艾滋病期表现；第 10 版 p138–147</p>' + ans([
      ['诊断', '艾滋病（艾滋病期）；肺孢子菌肺炎；口腔念珠菌病'],
      ['诊断依据', ['流行病学：男男性行为史', '临床：不明原因发热、腹泻超过 1 个月，体重减轻 10% 以上；干咳、进行性气促、低氧而肺部啰音少；口腔白色膜状物', '实验室：抗-HIV 筛查和确证试验阳性；CD4⁺T 46/μl（<200 即可诊断艾滋病期）；CT 示双肺弥漫性间质浸润']],
      ['进一步检查', ['痰、支气管肺泡灌洗液找肺孢子菌包囊或滋养体；血气分析', 'HIV RNA 定量、CD4/CD8；耐药检测', '筛查结核、隐球菌、弓形虫、CMV（眼底）、梅毒和病毒性肝炎']],
      ['治疗', ['肺孢子菌肺炎：卧床、吸氧；首选 SMZ-TMP，每次 2 片，每 6 小时 1 次，首剂加倍，疗程 2～3 周，重症可静脉用药', '口腔念珠菌：制霉菌素涂抹、克霉唑或氟康唑', '抗病毒：机会性感染病情稳定后尽早启动，2 种 NRTIs + 第三类药物（INSTIs、NNRTIs 或增强型 PIs），终身治疗；注意免疫重建炎症综合征', '乙类传染病，按规定报告；性伴检测，避孕套']]
    ]) + warn('PCP 的特点是“症状重、体征轻”：气促明显而肺部啰音很少。')
  };

  var TABLE = '<h2>大题一表过</h2><div class="tw"><table><tr><th>病</th><th>题眼</th><th>确诊</th><th>首选治疗</th><th>第一鉴别</th></tr>' + [
    ['伤寒', '持续高热 + 相对缓脉 + 嗜酸性粒细胞减少', '血、骨髓培养', '第三代喹诺酮 14 天', '病毒性肝炎、败血症'],
    ['乙肝肝硬化', 'HBsAg 阳性 + 腹水、脾大', '肝功能、HBV DNA、影像', '恩替卡韦、TDF、TAF 长期', '肝衰竭、肝癌'],
    ['急性血吸虫病', '疫水 + 肝大压痛 + 嗜酸性粒细胞显著增多', '粪便虫卵、毛蚴孵化', '吡喹酮 120 mg/kg，6 天', '伤寒'],
    ['急性菌痢', '发热 + 里急后重 + 黏液脓血便', '粪便培养志贺菌', '环丙沙星 3～5 天', '阿米巴痢疾'],
    ['乙脑', '夏秋 + 猪、蚊 + 儿童高热抽搐', '特异性 IgM', '过三关', '中毒性菌痢'],
    ['霍乱', '无痛米泔水样泻，先泻后吐', '粪便培养霍乱弧菌', '补液', '食物中毒、菌痢'],
    ['钩体病', '疫水 + 三症状三体征', 'MAT ≥1:400', '青霉素，防赫氏反应', '出血热、流感'],
    ['出血热', '秋冬 + 鼠 + 三痛三红，热退病重', '特异性 IgM', '液体复苏', '流脑、钩体病'],
    ['暴发型流脑', '冬春 + 瘀点融合成瘀斑 + 休克', '瘀点涂片、培养', '青霉素、三代头孢；扩容', '败血症、紫癜'],
    ['脑型疟', '非洲归国 + 寒热 + 昏迷', '血涂片', '青蒿琥酯静注', '乙脑'],
    ['艾滋病 + PCP', 'CD4 <200 + 干咳气促啰音少', '抗-HIV 确证；找肺孢子菌', 'SMZ-TMP；稳定后抗病毒', '肺结核']
  ].map(function (r) { return '<tr><td><b>' + r[0] + '</b></td>' + r.slice(1).map(function (x) { return '<td>' + x + '</td>'; }).join('') + '</tr>'; }).join('') + '</table></div>' +
    '<p>答题顺序：诊断写全（病名 + 分期或分型 + 并发症）→ 依据按流行病学、临床、实验室三段写 → 检查先写确诊项 → 治疗按一般、病原、对症三段写，传染病别忘了隔离和报告。</p>';

  var QUIZ = [
    { q: '青年男性，持续高热 2 周，T 39.8℃、P 88 次/分，脾大，嗜酸性粒细胞减少，ALT 升高，首先考虑', o: ['急性病毒性肝炎', '伤寒', '败血症', '急性血吸虫病', '粟粒性结核'], a: 1, why: '持续高热、相对缓脉、嗜酸性粒细胞减少是伤寒的组合；ALT 升高为中毒性肝炎。', id: 'typhoid' },
    { q: '上题为明确诊断，此时最有价值的检查是', o: ['肥达试验', '粪便培养', '血培养', '尿培养', '肝炎病毒标志物'], a: 2, why: '病程第 1～2 周血培养阳性率最高（80%～90%），可确诊。', id: 'typhoid' },
    { q: '失代偿期乙肝肝硬化的抗病毒治疗，正确的是', o: ['ALT 正常可以不治疗', '首选聚乙二醇干扰素', 'HBV DNA 阴性可以不治疗', '选恩替卡韦或替诺福韦长期口服', '疗程 48 周后停药'], a: 3, why: '不论 ALT、HBV DNA 均应治疗；失代偿期肝硬化是干扰素的绝对禁忌证。', id: 'cirrhosis' },
    { q: '疫水接触后发热 1 个月，肝脾大、肝区触痛，最能支持急性血吸虫病而不是伤寒的是', o: ['长期发热', '脾大', '嗜酸性粒细胞显著升高', '头痛', '缓脉'], a: 2, why: '伤寒嗜酸性粒细胞减少或消失；急性血吸虫病显著增多。重症血吸虫病也可有缓脉。', id: 'schisto' },
    { q: '急性血吸虫病用吡喹酮治疗，成人总量和疗程是', o: ['60 mg/kg，2 天', '40 mg/kg，1 天', '120 mg/kg，6 天', '120 mg/kg，2 天', '90 mg/kg，6 天'], a: 2, why: '急性 120 mg/kg、6 天分次服，前 2 天服一半；慢性 60 mg/kg、2 天。', id: 'schisto' },
    { q: '发热、腹泻由水样便转为黏液脓血便，粪便白细胞 +++，确诊依据是', o: ['粪便白细胞 ≥15 个/HP', '血中性粒细胞升高', '粪便培养检出志贺菌', '结肠镜见浅溃疡', '抗菌治疗有效'], a: 2, why: '镜检可作临床诊断，确诊靠粪便培养出志贺菌。', id: 'dysentery' },
    { q: '孕妇患急性菌痢，适宜的抗菌药物是', o: ['环丙沙星', '左氧氟沙星', '头孢曲松', '庆大霉素肌注', '氯霉素'], a: 2, why: '喹诺酮类对儿童、孕妇、哺乳期妇女如非必要不用；头孢曲松可用于任何年龄组。', id: 'dysentery' },
    { q: '7 岁儿童夏季突发高热、抽搐，和乙脑鉴别时最应先排除', o: ['结核性脑膜炎', '中毒性菌痢', '隐球菌脑膜炎', '热射病', '破伤风'], a: 1, why: '同在夏秋季、同为儿童高热抽搐；中毒性菌痢起病更急、早期休克，脑脊液多正常，灌肠粪检可鉴别。', id: 'je' },
    { q: '乙脑早期诊断最有价值的检查是', o: ['血常规', '特异性 IgM 抗体', '特异性 IgG 抗体', '血培养', '脑电图'], a: 1, why: '特异性 IgM 病后 3～4 天出现；IgG 出现晚，用于回顾性诊断。', id: 'je' },
    { q: '霍乱与细菌性食物中毒鉴别，更支持霍乱的是', o: ['先吐后泻', '阵发性腹部剧痛', '无痛性腹泻，先泻后吐', '黏液脓血便', '发热'], a: 2, why: '霍乱无痛、先泻后吐、多不发热；食物中毒常先吐后泻、腹部剧痛。', id: 'cholera' },
    { q: '疑似霍乱患者的上报时限是', o: ['2 小时内', '6 小时内', '12 小时内', '24 小时内', '48 小时内'], a: 0, why: '霍乱是甲类传染病，2 小时内上报。', id: 'cholera' },
    { q: '钩体病患者出现心慌、气促、血痰，呼吸心率进行性加快，下列处理不当的是', o: ['镇静', '氢化可的松静注', '就地抢救、绝对卧床', '快速大量补液并用升压药', '吸氧'], a: 3, why: '肺弥漫性出血型慎用升压药和高渗液，补液不宜过快过多。', id: 'lepto' },
    { q: '农民 11 月发热 5 天，热退后血压反而下降，三痛三红、血小板减少、尿蛋白 +++，处于', o: ['发热期', '低血压休克期', '少尿期', '多尿期', '恢复期'], a: 1, why: '热退而症状加重、血压下降，是出血热低血压休克期。', id: 'hfrs' },
    { q: '暴发型流脑休克型，用山莨菪碱的前提是', o: ['先用肝素', '先用激素', '已扩充血容量并纠正酸中毒', '先用甘露醇', '先做腰穿'], a: 2, why: '血管活性药在扩容和纠酸的基础上使用。', id: 'mening' },
    { q: '重症恶性疟首选', o: ['氯喹口服', '伯氨喹口服', '青蒿琥酯静脉注射', '奎宁口服', '乙胺嘧啶'], a: 2, why: '第 10 版：重症疟疾首选青蒿琥酯注射剂静脉注射。', id: 'malaria' },
    { q: '艾滋病患者 CD4 46/μl，干咳、气促，肺部啰音少，CT 弥漫性间质浸润，首选', o: ['青霉素', '异烟肼 + 利福平', 'SMZ-TMP', '更昔洛韦', '两性霉素 B'], a: 2, why: '肺孢子菌肺炎首选 SMZ-TMP。', id: 'aids' }
  ];

  K.page({
    title: '传染病学病例分析大题拆解',
    sub: '11 分病例题实战：题干线索按流行病学、临床、实验室三色标出，逐条连到答题纸；近年真题 7 道 + 预测 4 道',
    items: CASES.map(function (c) { return { id: c.id, name: c.name, short: c.short, group: c.group, cap: c.cap, tourMs: c.tourMs, html: HTML[c.id], draw: function (g, q) { build(c, g, q); } }; }),
    defaultId: 'typhoid', quiz: QUIZ, table: TABLE, tableName: '大题一表过'
  });
})();
