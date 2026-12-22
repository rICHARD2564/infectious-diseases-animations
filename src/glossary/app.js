/* 传染病学名词解释速记：先回忆两句（定义 + 特点），再看答案，自评“记住了 / 没记住”
   r：近两年考过的考期；页码为人卫《传染病学》第 10 版印刷页 */
(function () {
  'use strict';
  var Sh = window.Shell, S = Sh.S, T = Sh.T;
  var AUTO = Sh.mode === 'shot' || Sh.tour;
  var KEY = 'infect-terms', REVEAL = 3600, TOUR_MS = 9000;
  var OK = 'var(--ok)', BLUE = 'var(--stt)', ORG = 'var(--sym)', MUT = 'var(--mut)', INK = 'var(--ink)', LES = 'var(--lesion)', ACC = 'var(--acc)';
  var GC = { '真题考过': ACC, '总论': 'var(--stt)', '感染相关问题': 'var(--cn)', '病毒性疾病': 'var(--sym)', '细菌性疾病': 'var(--dcml)', '螺旋体、寄生虫等': 'var(--vis)' };
  // t 名词；en 英文；g 分组；c 章节；p 印刷页；d 定义；f 特点；x 易混（可无）；s 一句话（选择题选项用）；r 考期
  var TERMS = [
    { id: 'rose', t: '玫瑰疹', en: 'rose spots', g: '真题考过', r: '2024-01、2025-01、2025-06', c: '伤寒', p: 179, d: '伤寒极期（病程第 7～14 天）出现的淡红色小斑丘疹。', f: '直径 2～4 mm，压之褪色，多在 10 个以下，主要分布于胸、腹及肩背部，四肢罕见，2～4 天内消退，可分批出现；约半数以上患者可见。', x: '和流脑、出血热的瘀点不同：玫瑰疹压之褪色；有时可变成压之不褪色的小出血点。', s: '伤寒第 7～14 天的淡红色小斑丘疹，压之褪色' },
    { id: 'window', t: '艾滋病窗口期', en: 'window period', g: '真题考过', r: '2024-01、2025-01', c: '艾滋病', p: 142, d: '从 HIV 侵入人体，到血清中产生足量、可被检测出的抗-HIV 抗体的一段时期。', f: '通常 2～6 周，一般不超过 3 个月；抗体检测阴性，但体内已有病毒复制，HIV RNA 和 p24 抗原可阳性，具有传染性。', x: 'p24 抗原和核酸检测可以缩短窗口期，帮助早期诊断和新生儿感染诊断。', s: '感染 HIV 后抗体尚不能检出、但已有传染性的时期' },
    { id: 'bwf', t: '黑尿热', en: 'blackwater fever', g: '真题考过', r: '2024-01、2025-06', c: '疟疾', p: 271, d: '大量被疟原虫寄生的红细胞在血管内裂解，引起高血红蛋白血症的急性溶血综合征，又称溶血尿毒综合征。', f: '表现为寒战高热、腰痛、酱油色尿，中度以上贫血、黄疸，严重者急性肾衰竭；可由抗疟药如伯氨喹诱发，与 G6PD 缺乏有关。', x: '一出现就停用伯氨喹等可疑药物；不是疟疾复发。', s: '疟疾患者血管内大量溶血，酱油色尿、急性肾衰竭' },
    { id: 'herx', t: '赫氏反应', en: 'Herxheimer reaction', g: '真题考过', r: '2024-01、2025-06', c: '钩端螺旋体病', p: 250, d: '青霉素治疗钩体病（或梅毒）时，大量病原体被杀灭后释放毒素所致的加重反应。', f: '多在首剂后半小时至 4 小时发生：突然寒战、高热、头痛、全身痛，心率和呼吸增快，原有症状加重，部分体温骤降、四肢厥冷；一般持续 30 分钟至 1 小时，少数诱发肺弥漫性出血。处理：镇静剂 + 氢化可的松。', x: '不是青霉素过敏；青霉素剂量较大时更容易发生。', s: '首剂青霉素后 0.5～4 小时，病原体大量裂解引起的加重反应' },
    { id: 'je', t: '流行性乙型脑炎', en: 'epidemic encephalitis B', g: '真题考过', r: '2025-01、2025-06', c: '流行性乙型脑炎', p: 113, d: '由乙型脑炎病毒引起的、以脑实质炎症为主要病变的急性中枢神经系统传染病。', f: '经蚊传播，猪是主要传染源，多见于夏秋季儿童；临床以高热、意识障碍、抽搐、病理反射及脑膜刺激征为特征，重者有中枢性呼吸衰竭，病死率高，可留后遗症。', x: '流脑是脑膜的化脓性炎症，冬春季发病，有瘀点瘀斑。', s: '经蚊传播的脑实质炎症，高热、昏迷、抽搐、呼吸衰竭' },
    { id: 'hfrs', t: '肾综合征出血热', en: 'hemorrhagic fever with renal syndrome', g: '真题考过', r: '2025-01、2025-06', c: '肾综合征出血热', p: 119, d: '又称流行性出血热，是由汉坦病毒引起、以鼠类为主要传染源的自然疫源性疾病。', f: '基本病理改变为全身小血管和毛细血管广泛损害；临床以发热、低血压休克、充血出血和肾损害为主要表现，典型病程有发热期、低血压休克期、少尿期、多尿期、恢复期五期。', s: '汉坦病毒所致的自然疫源性疾病，发热、休克、出血、肾损害' },
    { id: 'sicca', t: '干性霍乱', en: 'cholera sicca', g: '真题考过', r: '2025-01', c: '霍乱', p: 206, d: '霍乱的一种罕见临床类型，又称暴发型或中毒型霍乱。', f: '起病急骤，发展迅速，尚未出现腹泻和呕吐症状即进入中毒性休克而死亡。', x: '“干性”指没有吐泻，不是脱水轻。', s: '未出现吐泻即因中毒性休克死亡的暴发型霍乱' },
    { id: 'toxicdys', t: '中毒性细菌性痢疾', en: 'toxic bacillary dysentery', g: '真题考过', r: '2025-01', c: '细菌性痢疾', p: 187, d: '急性细菌性痢疾的危重类型，以严重毒血症状、休克和/或中毒性脑病为主要表现。', f: '2～7 岁儿童多见，起病急骤，突起高热、反复惊厥、嗜睡、昏迷，迅速发生循环和呼吸衰竭；肠道症状很轻或缺如，常需灌肠取粪镜检。分休克型、脑型、混合型。', x: '夏秋季要和乙脑鉴别：乙脑很少循环衰竭，脑脊液异常。', s: '儿童突起高热惊厥、休克或呼吸衰竭而肠道症状很轻的菌痢' },
    { id: 'source', t: '传染源', en: 'source of infection', g: '真题考过', r: '2025-06', c: '总论·流行过程', p: 7, d: '体内有病原体生存、繁殖，并能将病原体排出体外的人和动物。', f: '包括患者、隐性感染者、病原携带者和受感染的动物四类；是流行过程三个基本条件之一。', x: '带菌者没有症状，同样是传染源（判断题考过）。', s: '体内有病原体生存繁殖并能排出病原体的人和动物' },
    { id: 'sirs', t: '全身炎症反应综合征（SIRS）', en: 'systemic inflammatory response syndrome', g: '真题考过', r: '2025-06', c: '败血症', p: 325, d: '机体对感染或非感染因素产生的全身性炎症反应，具备 4 项表现中的 2 项或以上。', f: '①体温 >38℃ 或 <36℃；②心率 >90 次/分；③呼吸 >20 次/分或 PaCO₂ <32 mmHg；④白细胞 >12×10⁹/L 或 <4×10⁹/L，或杆状核粒细胞 >10%。', x: '创伤、大面积烧伤、急性胰腺炎、恶性肿瘤等非感染因素也可引起。', s: '体温、心率、呼吸、白细胞四项中具备两项以上' },
    { id: 'he', t: '肝性脑病', en: 'hepatic encephalopathy', g: '真题考过', r: '2025-06', c: '病毒性肝炎', p: 35, d: '严重肝病或门-体分流引起的、以代谢紊乱为基础的中枢神经系统功能失调综合征。', f: '表现为性格行为改变、扑翼样震颤、意识障碍直至昏迷；与血氨升高、支链/芳香氨基酸比例失调、假性神经递质等有关；诱因有消化道出血、高蛋白饮食、感染、大量利尿、放腹水、镇静剂。', s: '严重肝病所致、以代谢紊乱为基础的中枢神经功能失调' },
    { id: 'mening', t: '流行性脑脊髓膜炎', en: 'meningococcal meningitis', g: '真题考过', r: '2025-01', c: '流行性脑脊髓膜炎', p: 167, d: '由脑膜炎奈瑟菌引起的急性化脓性脑膜炎。', f: '经呼吸道飞沫传播，冬春季多见，儿童发病率高；突发高热、剧烈头痛、频繁呕吐、皮肤黏膜瘀点瘀斑和脑膜刺激征，重者有感染性休克和脑实质损害。', x: '乙脑是病毒性脑实质炎症，经蚊传播，夏秋季发病，无瘀点。', s: '脑膜炎奈瑟菌所致的化脓性脑膜炎，瘀点瘀斑 + 脑膜刺激征' },
    { id: 'abx', t: '抗菌药物', en: 'antibacterial agents', g: '真题考过', r: '2024-01', c: '抗菌药物的临床应用', p: 345, d: '具有杀菌或抑菌活性、主要供全身应用，用于治疗细菌、真菌等感染的药物。', f: '包括各种抗生素，化学合成的抗菌药物（磺胺类、硝基咪唑类、喹诺酮类、呋喃类），以及抗结核药、抗真菌药；细菌性感染是应用指征，对病毒感染无效。', x: '抗生素只是抗菌药物的一部分：来自微生物的产物及其衍生物。', s: '有杀菌或抑菌活性、主要供全身应用的抗感染药物' },

    { id: 'spectrum', t: '感染谱', en: 'infection spectrum', g: '总论', c: '总论·感染与免疫', p: 2, d: '病原体进入机体后，因防御功能及病原体数量、毒力不同而出现的五种不同结局。', f: '病原体被清除、隐性感染、显性感染、病原携带状态、潜伏性感染；隐性感染最常见，显性感染比重最低但最易识别；五种表现可以相互转变。', s: '感染后五种不同结局的总称' },
    { id: 'covert', t: '隐性感染', en: 'covert infection', g: '总论', c: '总论·感染与免疫', p: 3, d: '病原体侵入后仅诱导特异性免疫应答，不引起或只引起轻微组织损伤的感染，又称亚临床感染。', f: '临床上没有症状、体征，甚至没有生化改变，只能通过免疫学检查发现；是大多数病毒性传染病最常见的表现，病后获得特异性免疫。', x: '潜伏性感染是病原体“潜伏”在体内；隐性感染多数随后被清除。', s: '只引起特异性免疫应答，无临床表现，靠免疫学检查发现' },
    { id: 'carrier', t: '病原携带状态', en: 'carrier state', g: '总论', c: '总论·感染与免疫', p: 3, d: '病原体侵入后在体内生长繁殖，机体不出现疾病状态，但能携带并排出病原体。', f: '共同特征是无临床症状而能排出病原体，因此是重要传染源；持续短于 3 个月为急性携带者，长于 3 个月为慢性携带者（HBV 以 6 个月为界）。', s: '无症状而能不断排出病原体' },
    { id: 'latent', t: '潜伏性感染', en: 'latent infection', g: '总论', c: '总论·感染与免疫', p: 3, d: '机体免疫能把病原体局限化而不引起显性感染，但不足以清除，病原体长期潜伏于某些部位。', f: '免疫功能下降时可引起显性感染；见于单纯疱疹病毒、水痘病毒、疟原虫、结核分枝杆菌等。', x: '潜伏期间一般不排出病原体，这是与病原携带状态的不同之处。', s: '病原体长期潜伏、一般不排出，免疫低下时发病' },
    { id: 'incub', t: '潜伏期', en: 'incubation period', g: '总论', c: '总论·临床特点', p: 10, d: '从病原体侵入机体起，至开始出现临床症状为止的时期。', f: '每种传染病的潜伏期都有一定范围并呈常态分布，是检疫观察、留验接触者的重要依据。', s: '从病原体侵入到开始出现症状的时期，是检疫依据' },
    { id: 'recr', t: '再燃', en: 'recrudescence', g: '总论', c: '总论·临床特点', p: 10, d: '症状体征逐渐减轻，但体温尚未完全恢复正常的缓解阶段，潜伏于血液或组织中的病原体再度繁殖，体温再次升高，初发病的症状、体征再度出现。', f: '见于伤寒、疟疾、细菌性痢疾等。', x: '复发：体温已经正常一段时间后再出现。', s: '体温还没降到正常又再升高，症状重现' },
    { id: 'rel', t: '复发', en: 'relapse', g: '总论', c: '总论·临床特点', p: 10, d: '患者进入恢复期后，已稳定退热一段时间，由于体内残存的病原体再度繁殖，临床表现再度出现。', f: '见于伤寒、疟疾、细菌性痢疾等；间日疟和卵形疟的复发来自肝内的迟发型子孢子（休眠子）。', x: '再燃：体温尚未恢复正常时又升高。', s: '退热一段时间后，残存病原体再繁殖，症状重现' },
    { id: 'natural', t: '自然疫源性传染病', en: 'natural focal infectious disease', g: '总论', c: '总论·流行过程', p: 7, d: '以野生动物为传染源传播的疾病。', f: '病原体在野生动物之间传播，人进入该地区时可受感染；有地区性和严格的季节性；如鼠疫、钩端螺旋体病、肾综合征出血热、森林脑炎。', s: '以野生动物为传染源，人进入疫源地可受感染的疾病' },
    { id: 'active', t: '人工自动免疫', en: 'artificial active immunity', g: '总论', c: '总论·预防', p: 17, d: '有计划地给易感者接种疫苗、菌苗、类毒素，使机体主动产生免疫力。', f: '1～4 周内产生，维持数月至数年，接种 1～3 次，用于预防传染病。', x: '人工被动免疫注射含特异性抗体的免疫血清，立即见效，只维持 2～3 周，用于治疗或接触后应急。', s: '接种疫苗、菌苗、类毒素，1～4 周产生、维持数月至数年' },

    { id: 'bacter', t: '菌血症', en: 'bacteremia', g: '感染相关问题', c: '败血症', p: 325, d: '病原菌进入血液循环后迅速被机体免疫功能清除，未引起明显的全身炎症反应。', f: '败血症和菌血症统称血流感染；伤寒发病中有两次菌血症。', x: '毒血症：细菌留在局部，只有毒素入血。', s: '细菌入血后迅速被清除，无明显全身炎症反应' },
    { id: 'septic', t: '败血症', en: 'septicemia', g: '感染相关问题', c: '败血症', p: 325, d: '病原菌侵入血液循环，在其中生长繁殖，产生大量毒素并诱发 SIRS 的急性全身性感染。', f: '表现为寒战高热、毒血症状、皮疹、关节痛、肝脾大，重者感染性休克、DIC；血或骨髓培养阳性确诊。', s: '细菌入血繁殖、产生大量毒素并诱发 SIRS 的全身感染' },
    { id: 'pyemia', t: '脓毒败血症', en: 'septicopyemia', g: '感染相关问题', c: '败血症', p: 325, d: '败血症患者同时存在原发性或迁徙性化脓性病灶。', f: '多见于金黄色葡萄球菌等 G⁺ 球菌败血症，病程第 2 周起可出现皮下脓肿、肺脓肿、骨髓炎等转移性脓肿。', s: '败血症 + 原发性或迁徙性化脓灶' },
    { id: 'shock', t: '感染性休克', en: 'septic shock', g: '感染相关问题', c: '感染性休克', p: 331, d: '侵入血液循环的病原微生物及其毒素激活免疫系统，引起 SIRS，造成组织缺氧、细胞损害、代谢和功能障碍，以休克为突出表现的危重综合征。', f: '可发展为多器官功能衰竭；治疗：尽快抗菌（1 小时内），液体复苏，去甲肾上腺素维持 MAP ≥65 mmHg。', s: '病原体及毒素引起 SIRS，以休克为突出表现的危重综合征' },
    { id: 'nosoc', t: '医院感染', en: 'nosocomial infection', g: '感染相关问题', c: '医院感染', p: 340, d: '住院患者在医院内获得的感染，包括住院期间发生的感染，以及在医院内获得、出院后才出现临床表现的感染。', f: '不包括入院前已存在或入院时已处于潜伏期的感染；医院工作人员在医院内获得的感染、新生儿经产道获得的感染也属于医院感染；90% 以上由细菌引起，以 G⁻ 菌为主。', x: '医源性感染指诊疗过程中由病原体传播造成的感染，场所不限于住院。', s: '住院患者在医院内获得的感染，不含入院时已处于潜伏期者' },

    { id: 'alf', t: '急性肝衰竭', en: 'acute liver failure', g: '病毒性疾病', c: '病毒性肝炎', p: 37, d: '起病急，发病 2 周内出现以Ⅱ度以上肝性脑病为特征的肝衰竭综合征，又称暴发型肝炎。', f: '极度乏力、严重消化道症状，黄疸迅速加深，PTA <40%，出血倾向，肝浊音界缩小；病死率高，病程不超过 3 周。', x: '亚急性肝衰竭：发病 15 天～26 周内出现。', s: '发病 2 周内出现Ⅱ度以上肝性脑病' },
    { id: 'enzyme', t: '胆酶分离', en: 'bilirubin-enzyme separation', g: '病毒性疾病', c: '病毒性肝炎', p: 38, d: '肝衰竭患者 ALT 快速下降而胆红素不断升高的现象。', f: '提示肝细胞大量坏死，预后差。', x: 'ALT 下降不等于好转，要看胆红素和 PTA。', s: 'ALT 快速下降而胆红素不断升高，提示肝细胞大量坏死' },
    { id: 'hrs', t: '肝肾综合征', en: 'hepato-renal syndrome', g: '病毒性疾病', c: '病毒性肝炎', p: 36, d: '肝衰竭或肝硬化等终末期肝病时，因肾血管收缩、肾缺血、有效血容量下降等引起的功能性肾衰竭。', f: '肾小球滤过率和肾血浆流量降低，表现为少尿或无尿、氮质血症；肾脏本身早期无器质性病变，预后差。', s: '终末期肝病引起的功能性肾衰竭' },
    { id: 'iris', t: '免疫重建炎症反应综合征（IRIS）', en: 'immune reconstitution inflammatory syndrome', g: '病毒性疾病', c: '艾滋病', p: 146, d: '艾滋病患者开始抗病毒治疗后，免疫功能恢复时，原有机会性感染的临床表现反而加重或恶化。', f: '此时病毒载量下降、CD4⁺T 细胞增多，与新的感染、肿瘤、药物不良反应或治疗失败无关；应继续抗病毒，同时针对潜伏性感染治疗。', s: '抗病毒治疗后免疫恢复，机会性感染表现反而加重' },
    { id: 'negri', t: '内氏小体', en: 'Negri body', g: '病毒性疾病', c: '狂犬病', p: 135, d: '狂犬病患者脑神经细胞胞质内的嗜酸性包涵体，为狂犬病毒的集落。', f: '最常见于海马和小脑浦肯野细胞，圆形或椭圆形，HE 染色呈樱桃红色，有诊断意义；旧译内基小体。', s: '狂犬病神经细胞胞质内的嗜酸性包涵体' },
    { id: 'koplik', t: '麻疹黏膜斑（科氏斑）', en: 'Koplik spots', g: '病毒性疾病', c: '麻疹', p: 92, d: '麻疹前驱期出现在双侧第二磨牙对面颊黏膜上的白色点状突起。', f: '发病后 2～3 天出现，见于 90% 以上患者，0.5～1.0 mm 针尖大小，周围有红晕；是麻疹前驱期的特征性体征和早期临床诊断依据。', s: '麻疹前驱期第二磨牙对面颊黏膜的白色小点' },

    { id: 'tcell', t: '伤寒小结（伤寒肉芽肿）', en: 'typhoid nodule', g: '细菌性疾病', c: '伤寒', p: 178, d: '吞噬了伤寒沙门菌、红细胞、淋巴细胞及细胞碎片的巨噬细胞（伤寒细胞）聚集成团形成的小结节。', f: '多见于回肠下段集合淋巴结等单核巨噬细胞系统，具有病理诊断意义。', s: '伤寒细胞聚集成的小结节，有病理诊断意义' },
    { id: 'bradyc', t: '相对缓脉', en: 'relative bradycardia', g: '细菌性疾病', c: '伤寒', p: 179, d: '体温升高而脉搏不相应增快的现象。', f: '成人伤寒极期常见，并发心肌炎时不明显，小儿少见；和持续高热、嗜酸性粒细胞减少一起提示伤寒。', s: '体温高而脉搏不相应增快，伤寒常见' },

    { id: 'eschar', t: '焦痂', en: 'eschar', g: '螺旋体、寄生虫等', c: '恙虫病', p: 157, d: '恙螨幼虫叮咬处的皮肤小水疱中央坏死、出血后形成的圆形或椭圆形黑色痂皮。', f: '脱落后成溃疡，附近淋巴结肿大压痛；多见于腋窝、腹股沟、会阴、肛周等处；对恙虫病最有诊断价值。', s: '恙螨叮咬处的黑色痂皮，对恙虫病最有诊断价值' },
    { id: 'granu', t: '虫卵肉芽肿（虫卵结节）', en: 'egg granuloma', g: '螺旋体、寄生虫等', c: '日本血吸虫病', p: 285, d: '血吸虫虫卵释放可溶性抗原致敏 T 淋巴细胞，使巨噬细胞、单核细胞、嗜酸性粒细胞聚集于虫卵周围形成的结节。', f: '是血吸虫病的基本病理改变，主要见于肝和结肠，最终纤维化；虫卵周围的嗜酸性辐射样棒状物是抗原抗体复合物，称何博礼现象。', s: '虫卵抗原致敏 T 细胞，炎细胞聚集于虫卵周围形成的结节' },
    { id: 'hypno', t: '迟发型子孢子（休眠子）', en: 'hypnozoite', g: '螺旋体、寄生虫等', c: '疟疾', p: 269, d: '在肝细胞内发育缓慢、需 6～11 个月才发育为成熟裂殖体的疟原虫子孢子。', f: '只见于间日疟和卵形疟，是复发的根源；用伯氨喹杀灭。', x: '三日疟、恶性疟没有休眠子，只有再燃，没有复发。', s: '间日疟、卵形疟复发的根源，伯氨喹可杀灭' }
  ];
  var byId = {}; TERMS.forEach(function (x) { byId[x.id] = x; });
  var store = {}, L = {}, st = null;
  function load() { try { store = JSON.parse(localStorage.getItem(KEY) || '{}') || {}; } catch (e) { store = {}; } }
  function save() { try { localStorage.setItem(KEY, JSON.stringify(store)); } catch (e) { } }
  var esc = Sh.esc;
  function lbl(g, x, y, s, color, anchor, size, w) { var t = T(g, x, y, s, { 'font-size': size || 13, 'text-anchor': anchor || 'start', 'font-weight': w || 700 }); t.style.fill = color || INK; return t; }
  function lines(s, w, size) { return Sh.wrap(s, w / size).length; }
  function times(it) { return it.r ? it.r.split('、').length : 0; }

  function render(id) {
    var it = byId[id], g = L.root, idx = TERMS.indexOf(it), col = GC[it.g] || BLUE;
    g.innerHTML = '';
    st = { it: it, revealed: false, intro: [], rows: [] };
    S('rect', { x: 20, y: 48, width: 920, height: 484, rx: 14, class: 'pc' }, g);
    var top = S('g', { opacity: 0 }, g); st.intro.push(top);
    var tag = it.r ? '真题 ' + it.r : it.g;
    S('rect', { x: 40, y: 64, width: tagW(tag), height: 26, rx: 13, fill: col, opacity: .9 }, top); lbl(top, 54, 82, tag, 'var(--on)', 'start', 13);
    lbl(top, 920, 82, '第 ' + (idx + 1) + ' / ' + TERMS.length + ' 个', MUT, 'end', 13, 600);
    var head = S('g', { opacity: 0 }, g); st.intro.push(head);
    lbl(head, 480, 138, it.t, INK, 'middle', it.t.length > 14 ? 30 : 36);
    lbl(head, 480, 168, it.en, MUT, 'middle', 15, 600);
    st.ph = S('g', { opacity: 0 }, g); st.intro.push(st.ph);
    lbl(st.ph, 480, 250, '先在心里说出两句：', MUT, 'middle', 16, 600);
    lbl(st.ph, 480, 282, '① 它是什么　　② 有什么特点', INK, 'middle', 18);
    if (AUTO) {
      S('circle', { cx: 480, cy: 380, r: 46, fill: 'none', stroke: 'var(--line)', 'stroke-width': 6 }, st.ph);
      st.ring = S('circle', { cx: 480, cy: 380, r: 46, fill: 'none', stroke: col, 'stroke-width': 6, 'stroke-dasharray': '289', 'stroke-dashoffset': '0', transform: 'rotate(-90 480 380)' }, st.ph);
      st.cd = lbl(st.ph, 480, 392, '3', INK, 'middle', 32);
    } else {
      lbl(st.ph, 480, 360, '按空格键或点“显示答案”，看完用数字键 1 / 2 自评', MUT, 'middle', 14, 600);
      var r = store[id]; if (r) lbl(st.ph, 480, 392, r === 'ok' ? '上次：记住了' : '上次：没记住', r === 'ok' ? OK : LES, 'middle', 14);
    }
    // 答案（揭晓后显示）；先量总高，放不下就缩小一号
    var W = 820, blocks = [['① 定义', it.d, OK, 18], ['② 特点', it.f, BLUE, 16.5]].concat(it.x ? [['易混', it.x, ORG, 15.5]] : []), k = 1;
    function hOf(b, kk) { var sz = b[3] * kk; return 38 + lines(b[1], W - 8, sz) * Math.round(sz * 1.45) + 8; }
    while (k > .8 && blocks.reduce(function (s, b) { return s + hOf(b, k) + 10; }, 0) > 296) k -= .04;
    var y = 192;
    blocks.forEach(function (b) {
      var sz = b[3] * k, lh = Math.round(sz * 1.45), h = hOf(b, k), gg = S('g', { opacity: 0 }, g);
      S('rect', { x: 50, y: y, width: 860, height: h, rx: 10, fill: 'var(--pan)', stroke: b[2], 'stroke-width': 1.6 }, gg);
      lbl(gg, 66, y + 25, b[0], b[2], 'start', 14);
      Sh.block(gg, 66, y + 50, b[1], { size: sz, width: W - 8, lh: lh });
      st.rows.push(gg); y += h + 10;
    });
    var ft = S('g', { opacity: 0 }, g); st.rows.push(ft);
    lbl(ft, 50, Math.min(522, y + 18), '教材：第 10 版 ' + it.c + '，p' + it.p, MUT, 'start', 12.5, 600);
    if (L.bShow) { L.bShow.disabled = false; L.bOk.disabled = true; L.bNo.disabled = true; }
    return { html: pane(it), cap: AUTO ? '倒数 3 秒后显示答案' : '先回忆定义和特点，再显示答案' };
  }
  function tagW(s) { var n = 0; for (var i = 0; i < s.length; i++) n += /[\x00-\xff]/.test(s[i]) ? 7.6 : 13; return n + 28; }
  function reveal() {
    if (!st || st.revealed) return;
    st.revealed = true; st.rAt = Sh.clock.t || 0;
    Sh.fade(st.ph, 0, 250);
    if (Sh.ui && Sh.ui.cap) Sh.ui.cap.innerHTML = '<b>' + esc(st.it.t) + '</b><span>' + esc(st.it.s) + '</span>';
    if (L.bShow) { L.bShow.disabled = true; L.bOk.disabled = false; L.bNo.disabled = false; }
    if (!AUTO) { var d = document.querySelector('.pane details'); if (d) d.open = true; }
    if (!Sh.clock.playing) st.rows.forEach(function (r) { r.setAttribute('opacity', 1); r.__on = 1; });
  }
  function grade(v) { if (!st || !st.revealed) return; store[st.it.id] = v; save(); marks(); setTimeout(function () { step(1); }, 350); }
  function step(d) {
    var i = TERMS.indexOf(st.it), n = TERMS.length;
    for (var k = 1; k <= n; k++) { var j = (i + d * k + n * 2) % n; if (!L.only || store[TERMS[j].id] !== 'ok') { Sh.go(TERMS[j].id); return; } }
    Sh.go(TERMS[(i + d + n) % n].id);
  }
  function marks() {
    var ok = 0, no = 0;
    [].forEach.call(document.querySelectorAll('.chip'), function (b) { var r = store[b.getAttribute('data-id')]; b.classList.toggle('ok', r === 'ok'); b.classList.toggle('no', r === 'no'); });
    for (var k in store) { if (!byId[k]) continue; if (store[k] === 'ok') ok++; else if (store[k] === 'no') no++; }
    if (L.score) L.score.textContent = '记住 ' + ok + ' / ' + TERMS.length + (no ? '，没记住 ' + no + '（红色标记）' : '');
  }
  function tick(t) {
    if (!st) return;
    st.intro.forEach(function (el, i) { if (!el.__on && t > 60 + i * 140) { el.__on = 1; Sh.fade(el, 1, 330); } });
    if (AUTO && !st.revealed) {
      var left = REVEAL - t;
      if (left <= 3000 && left > 0) { st.ring.setAttribute('stroke-dashoffset', (289 * (1 - left / 3000)).toFixed(1)); st.cd.textContent = Math.ceil(left / 1000); }
      if (t >= REVEAL) reveal();
    }
    if (st.revealed) { var u = t - st.rAt; st.rows.forEach(function (el, i) { if (!el.__on && u > 100 + i * 450) { el.__on = 1; Sh.fade(el, 1, 330); } }); }
  }
  function onKey(e) {
    if (e.ctrlKey || e.metaKey || e.altKey || !st) return;
    var tg = e.target && e.target.tagName;
    if (tg === 'INPUT' || tg === 'TEXTAREA' || tg === 'SELECT' || tg === 'BUTTON') return;
    if (e.key === ' ' || e.key === 'Enter') { if (!st.revealed) { reveal(); e.preventDefault(); } }
    else if (e.key === '1') { grade('ok'); }
    else if (e.key === '2') { grade('no'); }
    else if (e.key === 'ArrowRight') { step(1); e.preventDefault(); }
    else if (e.key === 'ArrowLeft') { step(-1); e.preventDefault(); }
  }
  function pane(it) {
    return '<h2>' + esc(it.t) + '</h2><p class="en">' + esc(it.en) + (it.r ? ' · 考过 ' + times(it) + ' 次：' + esc(it.r) : ' · ' + esc(it.g)) + '</p><p>先自己说出定义和特点，再展开核对。</p>' +
      '<details><summary>答案与要点</summary><p><b>定义：</b>' + esc(it.d) + '</p><p><b>特点：</b>' + esc(it.f) + '</p>' +
      (it.x ? '<div class="box tip"><b class="t">易混</b>' + esc(it.x) + '</div>' : '') +
      '<p>教材：《传染病学》第 10 版 ' + esc(it.c) + '，p' + it.p + '</p></details>';
  }
  // 自测：从同组（不够时从全部）的一句话里出干扰项
  function hash(s) { var h = 7; for (var i = 0; i < s.length; i++) h = (h * 31 + s.charCodeAt(i)) % 100003; return h; }
  var QUIZ = TERMS.map(function (it) {
    var pool = TERMS.filter(function (o) { return o !== it && o.g === it.g; });
    if (pool.length < 3) pool = pool.concat(TERMS.filter(function (o) { return o !== it && o.g !== it.g; }));
    var h = hash(it.id), picks = pool.slice().sort(function (x, y) { return hash(it.id + x.id) - hash(it.id + y.id); }).slice(0, 3);
    var opts = picks.map(function (o) { return o.s; }), a = h % 4;
    opts.splice(a, 0, it.s);
    return { q: '“' + it.t + '”指的是', o: opts, a: a, why: it.d, id: it.id, card: ['名词解释：' + it.t, it.d + ' ' + it.f] };
  });
  var TABLE = '<h2>名词一览</h2><div class="tw"><table><tr><th>名词</th><th>一句话</th><th>考过</th><th>页码</th></tr>' + TERMS.map(function (it) { return '<tr><td>' + esc(it.t) + '</td><td>' + esc(it.s) + '</td><td>' + (it.r ? times(it) + ' 次' : '—') + '</td><td>p' + it.p + '</td></tr>'; }).join('') + '</table></div>';

  load();
  Sh.mount({
    title: '传染病学名词解释速记',
    sub: '先说两句：定义 + 特点，再看答案自评；近两年考过的 13 个 + 高频 ' + (TERMS.length - 13) + ' 个，按第 10 版教材核对并标页码',
    viewBox: '0 0 960 540', defaultId: TERMS[0].id,
    items: TERMS.map(function (it) { return { id: it.id, name: it.t, short: it.t.replace(/（.*?）/g, ''), group: it.g, cap: '', tourMs: TOUR_MS }; }),
    init: function (svg) {
      L.root = S('g', null, svg); Sh.onTick(tick);
      if (!AUTO) {
        L.bShow = Sh.addControl('显示答案', { title: '空格键' }); L.bShow.addEventListener('click', reveal);
        L.bOk = Sh.addControl('记住了 ✓', { title: '数字键 1' }); L.bOk.addEventListener('click', function () { grade('ok'); });
        L.bNo = Sh.addControl('没记住 ✗', { title: '数字键 2' }); L.bNo.addEventListener('click', function () { grade('no'); });
        if (Sh.mode !== 'embed') { var bp = Sh.addControl('← 上一个'); bp.addEventListener('click', function () { step(-1); }); }
        var bn = Sh.addControl('下一个 →'); bn.addEventListener('click', function () { step(1); });
        if (Sh.mode !== 'embed') {
          Sh.addSep();
          L.score = Sh.addCtrlLabel('');
          var bo = Sh.addControl('只刷没记住的', { title: '跳过已标“记住了”的名词' });
          bo.addEventListener('click', function () { L.only = !L.only; bo.classList.toggle('on', L.only); bo.textContent = L.only ? '刷全部' : '只刷没记住的'; });
          var bc = Sh.addControl('清空记录'); bc.addEventListener('click', function () { store = {}; save(); marks(); });
        }
        document.addEventListener('keydown', onKey);
      }
      marks();
    },
    render: render, quiz: QUIZ, table: TABLE, tableName: '名词一览'
  });
})();
