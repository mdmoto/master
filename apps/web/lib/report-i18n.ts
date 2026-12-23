import type { Locale } from "./i18n";

const EXACT_STRINGS: Record<string, { en: string; th: string; zh?: string }> = {
  // Study names
  "泰国宠物饮水机上市验证": {
    en: "Thailand Smart Pet Water Fountain Market Entry Study",
    th: "การศึกษาน้ำพุสัตว์เลี้ยงอัจฉริยะในตลาดประเทศไทย",
    zh: "泰国宠物智能饮水机离散选择实验",
  },

  // Key metrics
  "总体购买概率": { en: "Overall Choice Probability", th: "ความน่าจะเป็นในการเลือกซื้อรวม" },
  "品牌认知概率": { en: "Awareness Probability", th: "ความน่าจะเป็นในการรับรู้แบรนด์" },
  "进入考虑概率": { en: "Consideration Probability", th: "ความน่าจะเป็นในการรับไว้พิจารณา" },
  "购买后复购倾向": { en: "Post-Choice Repeat Propensity", th: "แนวโน้มการซื้อซ้ำหลังตัดสินใจ" },
  "总体到店概率": { en: "Overall Visit Probability", th: "ความน่าจะเป็นในการเข้าใช้บริการ" },
  "门店认知概率": { en: "Venue Awareness Probability", th: "ความน่าจะเป็นในการรับรู้หน้าร้าน" },
  "进入到店考虑概率": { en: "Visit Consideration Probability", th: "ความน่าจะเป็นในการพิจารณาเข้าร้าน" },
  "到店后复访倾向": { en: "Repeat Visit Propensity", th: "แนวโน้มการกลับมาใช้บริการซ้ำ" },
  "总体行动倾向": { en: "Overall Action Propensity", th: "แนวโน้มการตัดสินใจดำเนินการ" },
  "广告触达认知概率": { en: "Stimulus Reach & Awareness", th: "อัตราการรับรู้จากสื่อสิ่งเร้า" },
  "后续转化倾向": { en: "Follow-Through Propensity", th: "แนวโน้มการดำเนินการต่อเนื่อง" },

  // Segments
  "高收入数字消费人群": { en: "Affluent Digital Consumers", th: "กลุ่มผู้บริโภครายได้สูงยุคดิจิทัล" },
  "主流谨慎消费人群": { en: "Mainstream Deliberate Consumers", th: "กลุ่มผู้บริโภคกระแสหลักที่ตัดสินใจอย่างรอบคอบ" },
  "年轻潮流探索人群": { en: "Young Trend Explorers", th: "กลุ่มคนรุ่นใหม่ผู้เปิดรับเทรนด์ใหม่" },
  "本地信任线下人群": { en: "Offline Local-Trust Consumers", th: "กลุ่มผู้บริโภคที่เน้นความเชื่อมั่นหน้าร้านในพื้นที่" },
  "价格敏感价值人群": { en: "Price-Sensitive Value Seekers", th: "กลุ่มผู้บริโภคที่อ่อนไหวต่อราคาและเน้นความคุ้มค่า" },
  "谨慎查证型人群": { en: "Evidence-Driven Evaluators", th: "กลุ่มผู้บริโภคที่ตรวจสอบข้อมูลและรีวิวเชิงลึก" },
  "社交电商影响人群": { en: "Social-Commerce Driven Consumers", th: "กลุ่มผู้บริโภคที่ขับเคลื่อนด้วยโซเชียลคอมเมิร์ซ" },
  "家庭务实决策人群": { en: "Pragmatic Household Buyers", th: "กลุ่มผู้ตัดสินใจซื้อเพื่อครัวเรือนเน้นการใช้งานจริง" },
  "暂无可识别人群": { en: "No dominant stratum identified", th: "ไม่พบกลุ่มประชากรเด่นชัด" },

  // Drivers & Barriers
  "品质与保障": { en: "Quality & Warranty Assurance", th: "คุณภาพและการรับประกันสินค้า" },
  "品牌可信度": { en: "Brand Credibility", th: "ความน่าเชื่อถือของแบรนด์" },
  "线上购买便利": { en: "Online Checkout Convenience", th: "ความสะดวกในการสั่งซื้อออนไลน์" },
  "本地售后证据不足": { en: "Limited Local After-Sales Proof", th: "หลักฐานบริการหลังการขายในพื้นที่ยังไม่เพียงพอ" },
  "评价证据": { en: "Verified Review Evidence", th: "หลักฐานรีวิวจากผู้ใช้งาน" },
  "稳定品质": { en: "Consistent Reliability", th: "คุณภาพสินค้าที่สม่ำเสมอ" },
  "购买便利": { en: "Purchase Convenience", th: "ความสะดวกในการซื้อ" },
  "品牌认知": { en: "Low Brand Familiarity", th: "การรับรู้แบรนด์ยังจำกัด" },
  "决策惯性": { en: "Habitual Switching Inertia", th: "ความเคยชินกับทางเลือกเดิม" },
  "设计新颖": { en: "Design Novelty", th: "ดีไซน์และความแปลกใหม่" },
  "社交推荐": { en: "Social Endorsement", th: "การแนะนำผ่านโซเชียลมีเดีย" },
  "尝鲜动机": { en: "Trial Curiosity", th: "แรงจูงใจในการทดลองสิ่งใหม่" },
  "口碑不足": { en: "Insufficient Peer Word-of-Mouth", th: "รีวิวบอกต่อยังไม่มากพอ" },
  "预算波动": { en: "Discretionary Budget Volatility", th: "ข้อจำกัดด้านงบประมาณผันแปร" },
  "本地认证": { en: "Local Certification & Standards", th: "มาตรฐานและการรับรองในไทย" },
  "线下体验": { en: "In-Store Physical Inspection", th: "การได้สัมผัสสินค้าจริงหน้าร้าน" },
  "熟人推荐": { en: "Peer & Acquaintance Referral", th: "คำแนะนำจากคนใกล้ชิด" },
  "新品牌信任": { en: "Unfamiliar Brand Hesitation", th: "ความลังเลต่อแบรนด์ใหม่" },
  "售后与物流": { en: "Fulfillment & Warranty Friction", th: "ความกังวลด้านขนส่งและบริการหลังการขาย" },
  "折扣": { en: "Promotional Discounts", th: "ส่วนลดและโปรโมชั่น" },
  "包邮": { en: "Free Shipping", th: "การจัดส่งฟรี" },
  "明确性价比": { en: "Clear Value-for-Money", th: "ความคุ้มค่าเมื่อเทียบกับราคา" },
  "价格": { en: "Unit Price Barrier", th: "ระดับราคาต่อหน่วย" },
  "替代品丰富": { en: "Abundant Lower-Priced Substitutes", th: "มีสินค้าทดแทนราคาประหยัดจำนวนมาก" },
  "可验证评价": { en: "Verifiable Buyer Reviews", th: "รีวิวที่ตรวจสอบได้" },
  "保修与退货保障": { en: "Warranty & Return Protection", th: "เงื่อนไขการรับประกันและคืนสินค้า" },
  "详细对比信息": { en: "Detailed Specification Comparison", th: "ข้อมูลเปรียบเทียบสเปกอย่างละเอียด" },
  "信息不完整": { en: "Incomplete Specification Disclosure", th: "ข้อมูลรายละเอียดสินค้าไม่ครบถ้วน" },
  "品牌可信度不足": { en: "Insufficient Brand Trust Signals", th: "สัญญาณความน่าเชื่อถือของแบรนด์ยังไม่เพียงพอ" },
  "售后不确定": { en: "After-Sales Service Uncertainty", th: "ความไม่แน่นอนของบริการหลังการขาย" },
  "创作者演示": { en: "Creator Product Demonstration", th: "การสาธิตใช้งานโดยครีเอเตอร์" },
  "真实使用场景": { en: "Authentic Usage Context", th: "ภาพการใช้งานจริงในชีวิตประจำวัน" },
  "社交口碑": { en: "Social Proof & Engagement", th: "กระแสตอบรับบนโซเชียล" },
  "广告感过强": { en: "Overly Sponsored Appearance", th: "เนื้อหาดูเป็นการโฆษณาเกินไป" },
  "缺少长期评价": { en: "Lack of Long-Term Durability Reviews", th: "ขาดรีวิวการใช้งานระยะยาว" },
  "冲动购买顾虑": { en: "Post-Impulse Regret Hesitation", th: "ความกังวลจากการตัดสินใจซื้อฉับพลัน" },
  "家庭适用性": { en: "Household Practicality", th: "ความเหมาะสมกับการใช้งานในครัวเรือน" },
  "耐用与安全": { en: "Durability & Safety", th: "ความทนทานและความปลอดภัย" },
  "配送售后便利": { en: "Delivery & Maintenance Ease", th: "ความสะดวกในการจัดส่งและดูแลรักษา" },
  "家庭成员意见不一致": { en: "Multi-Member Household Consensus", th: "ความเห็นที่แตกต่างกันในครอบครัว" },
  "维护成本": { en: "Ongoing Consumable / Maintenance Cost", th: "ต้นทุนการดูแลรักษาต่อเนื่อง" },
  "退换货麻烦": { en: "Return & Exchange Complexity", th: "ขั้นตอนการเปลี่ยนหรือคืนสินค้ายุ่งยาก" },

  // Channels & Channel Recommendations
  "Lazada / 品牌旗舰店": { en: "Lazada / Official Flagship Mall", th: "Lazada / ร้านค้าทางการ (LazMall)" },
  "TikTok Shop / 社交电商": { en: "TikTok Shop / Social Commerce", th: "TikTok Shop / โซเชียลคอมเมิร์ซ" },
  "线下零售 / 门店": { en: "Offline Retail / Physical Stores", th: "ร้านค้าปลีก / หน้าร้านออฟไลน์" },
  "品牌官网 / Lazada 官方店": { en: "Direct Brand Store / LazMall", th: "เว็บไซต์แบรนด์ / Lazada Official" },
  "TikTok Shop / Facebook 内容": { en: "TikTok Shop / Facebook Social", th: "TikTok Shop / คอนเทนต์ Facebook" },
  "Shopee / Lazada 官方店": { en: "Shopee Mall / LazMall", th: "Shopee Mall / LazMall" },
  "Google Maps / 本地搜索": { en: "Google Maps / Local Search", th: "Google Maps / การค้นหาในพื้นที่" },
  "TikTok 探店内容": { en: "TikTok Local Venue Discovery", th: "คอนเทนต์รีวิวร้านบน TikTok" },
  "商圈自然到店 / 周边可见性": { en: "District Walk-In / Street Visibility", th: "ลูกค้าเดินผ่านในย่าน / การมองเห็นหน้าร้าน" },
  "Facebook / LINE 本地社群": { en: "Facebook / LINE Local Communities", th: "กลุ่มชุมชนในพื้นที่บน Facebook / LINE" },
  "进入渠道 A/B 测试优先级": {
    en: "Primary candidate for controlled channel A/B validation",
    th: "จัดเป็นช่องทางหลักสำหรับการทดสอบเปรียบเทียบ (A/B Test)",
  },
  "作为补充测试渠道": {
    en: "Secondary complementary distribution channel",
    th: "ใช้เป็นช่องทางเสริมในการทดลองกระจายสินค้า",
  },
  "优先作为到店获客路径做小范围验证": {
    en: "Primary local visit-acquisition channel for pilot validation",
    th: "ช่องทางหลักในการดึงลูกค้าเข้าร้านสำหรับการทดสอบนำร่อง",
  },
  "作为补充到店获客路径": {
    en: "Secondary local discovery channel",
    th: "ช่องทางเสริมในการสร้างการรับรู้หน้าร้าน",
  },

  // Scenarios
  "基准方案": { en: "Baseline Specification", th: "กรณีฐาน (Baseline)", zh: "基准对照设定" },
  "首发降价 12%": { en: "Price Reduction (-12%)", th: "ปรับลดราคาลง 12%" },
  "品质增强与溢价 12%": { en: "Quality Upgrade & +12% Price", th: "ยกระดับคุณภาพและปรับราคา +12%" },
  "KOL 与口碑强化": { en: "Creator & Social-Proof Lift", th: "เสริมสร้างการรีวิวและผู้มีอิทธิพลทางความคิด" },
  "泰国本地化与信任增强": { en: "Thailand Localization & Trust Lift", th: "ยกระดับการปรับตัวเข้ากับบริบทไทยและความเชื่อมั่น" },
  "素材 A · 基准表达": { en: "Stimulus A · Baseline Framing", th: "สื่อชุด A · การนำเสนอแบบมาตรฐาน" },
  "素材 B · 信息清晰与泰文化": { en: "Stimulus B · Clarity & Thai Localization", th: "สื่อชุด B · ความชัดเจนและบริบทภาษาไทย" },
  "素材 C · 评价与信任证据": { en: "Stimulus C · Review & Trust Proof", th: "สื่อชุด C · หลักฐานรีวิวและความน่าเชื่อถือ" },
  "素材 D · 视觉与新颖度强化": { en: "Stimulus D · Visual Salience & Novelty", th: "สื่อชุด D · ความโดดเด่นทางสายตาและความแปลกใหม่" },
  "基准经营方案": { en: "Baseline Operating Config", th: "รูปแบบการดำเนินงานฐาน" },
  "客单价下调 10%": { en: "Average Check Reduction (-10%)", th: "ปรับลดยอดใช้จ่ายต่อบิลลง 10%" },
  "交通、停车与到店便利强化": { en: "Accessibility & Parking Enhancement", th: "ยกระดับความสะดวกในการเดินทางและที่จอดรถ" },
  "服务品质与评价强化": { en: "Service Quality & Review Lift", th: "ยกระดับคุณภาพบริการและคะแนนรีวิว" },
  "活动与本地口碑引流": { en: "Local Activation & Word-of-Mouth", th: "กิจกรรมส่งเสริมการรับรู้และกระแสบอกต่อในพื้นที่" },

  // Social diffusion scenarios
  "自然传播基准": { en: "Organic Diffusion Baseline", th: "การแพร่กระจายตามธรรมชาติ (กรณีฐาน)" },
  "客户晒单扩散": { en: "Buyer UGC Showcase Diffusion", th: "การบอกต่อผ่านโพสต์รีวิวของผู้ซื้อจริง (UGC)" },
  "持续好评累积": { en: "Cumulative Positive Review Momentum", th: "การสะสมคะแนนรีวิวเชิงบวกอย่างต่อเนื่อง" },
  "Facebook / Instagram 创作者推广": { en: "Facebook / Instagram Creator Seeding", th: "การสื่อสารผ่านครีเอเตอร์บน Facebook / Instagram" },
  "集中差评冲击": { en: "Negative Review Shock Stress-Test", th: "การทดสอบภาวะวิกฤตรีวิวเชิงลบกระจุกตัว" },

  // Readiness levels
  "高": { en: "High", th: "สูง" },
  "中": { en: "Moderate", th: "ปานกลาง" },
  "低": { en: "Conservative", th: "ระมัดระวัง" },

  // Main barriers & Next steps
  "当前基线的主要约束是品牌认知不足；此判断来自选择模型漏斗，不是 LLM 投票。": {
    en: "Primary baseline constraint is limited initial awareness; derived analytically from the MNL decision funnel rather than LLM voting.",
    th: "ข้อจำกัดหลักในกรณีฐานคืออัตราการรับรู้เริ่มต้นยังต่ำ ซึ่งคำนวณจากลำดับขั้นแบบจำลองการเลือก (MNL) ไม่ใช่การลงคะแนนของ LLM",
  },
  "当前缺少可验证的竞品与历史转化数据，模型不确定性仍是首要决策约束。": {
    en: "Primary constraint is prior coefficient uncertainty due to the absence of empirical observed-choice or historical conversion microdata.",
    th: "ข้อจำกัดหลักคือความไม่แน่นอนของพารามิเตอร์ตั้งต้น เนื่องจากยังไม่มีข้อมูลการทดลองเลือกจริงหรือข้อมูลการซื้อในอดีตมาสอบเทียบ",
  },
  "补充至少一个可验证的竞品价格、评价、渠道和品牌认知基准。": {
    en: "Incorporate verifiable empirical benchmarks for competitor pricing, review distributions, channel mix, and baseline awareness.",
    th: "รวบรวมข้อมูลอ้างอิงเชิงประจักษ์เพิ่มเติมด้านราคาคู่แข่ง รีวิว ช่องทางจำหน่าย และระดับการรับรู้แบรนด์ตั้งต้น",
  },
  "导入客户历史订单、投放或 A/B 测试数据，拟合并替换当前系数先验。": {
    en: "Collect stated-preference discrete-choice experiment (DCE) or controlled A/B choice data to fit conditional logit coefficients and replace prior weights.",
    th: "เก็บข้อมูลการทดลองทางเลือก (Discrete-Choice Experiment) หรือผลทดสอบ A/B เพื่อประมาณค่าสัมประสิทธิ์ Logit แทนค่าตั้งต้น",
    zh: "采集受控离散选择实验（DCE）或小规模试销观测样本，拟合条件多项 Logit 系数以替换当前先验。",
  },
  "导入客户历史订单、选择实验或 A/B 选择数据，拟合并替换当前系数先验。": {
    en: "Collect stated-preference discrete-choice experiment (DCE) or controlled A/B choice data to fit conditional logit coefficients and replace prior weights.",
    th: "เก็บข้อมูลการทดลองทางเลือก (Discrete-Choice Experiment) หรือผลทดสอบ A/B เพื่อประมาณค่าสัมประสิทธิ์ Logit แทนค่าตั้งต้น",
    zh: "采集受控离散选择实验（DCE）或小规模试销观测样本，拟合条件多项 Logit 系数以替换当前先验。",
  },
  "扩大真实选择样本，并执行时间外或样本外回测。": {
    en: "Expand the empirical observed-choice sample and conduct out-of-sample and out-of-time holdout validation.",
    th: "ขยายขนาดกลุ่มตัวอย่างการเลือกจริง และดำเนินการทดสอบความแม่นยำนอกกลุ่มตัวอย่าง (Out-of-Sample Backtest)",
  },
  "补充当前产品的真实选择数据，验证平台品类基准。": {
    en: "Collect product-specific observed choices to validate pooled category benchmark coefficients.",
    th: "เก็บข้อมูลการตัดสินใจเลือกจริงของสินค้านี้เพื่อตรวจสอบความตรงกับค่าอ้างอิงระดับหมวดหมู่",
  },
  "上线前执行时间外回测，并记录预测误差、数据版本与模型版本。": {
    en: "Conduct out-of-time holdout backtesting prior to deployment, logging forecast error metrics alongside dataset and model version hashes.",
    th: "ดำเนินการทดสอบย้อนหลังตามช่วงเวลา (Out-of-Time Backtesting) พร้อมบันทึกค่าความคลาดเคลื่อนและเวอร์ชันชุดข้อมูลอย่างเป็นระบบ",
    zh: "开展样本外与时间外留出回测（Holdout Backtest），完整记录预测误差、数据集版本及模型快照。",
  },

  // Evidence estimates topics, bases, limitations
  "购买 / 到店选择": { en: "Choice / Visit Probability", th: "ความน่าจะเป็นในการเลือกซื้อ / เข้าใช้บริการ" },
  "品类目标人群": { en: "Category Eligible Stratum", th: "สัดส่วนประชากรกลุ่มเป้าหมายในหมวดหมู่" },
  "消费者理由与阻碍": { en: "Qualitative Drivers & Barriers", th: "ปัจจัยขับเคลื่อนและอุปสรรคของผู้บริโภค" },
  "竞品证据": { en: "Competitive Choice-Set Evidence", th: "หลักฐานชุดทางเลือกคู่แข่ง" },
  "传播影响": { en: "Social Diffusion Sensitivity", th: "ความอ่อนไหวต่อการแพร่กระจายข้อมูล" },
  "官方宏观校准人口 + 行业选择模型 + 竞品与不选择选项": {
    en: "Thailand NSO macro-calibrated cohort + category MNL utility model + competitors & outside option",
    th: "ประชากรปรับเทียบสถิติ NSO ไทย + แบบจำลองอรรถประโยชน์ MNL + คู่แข่งและทางเลือกไม่ซื้อ",
  },
  "官方宏观校准人口 + 真实选择组条件多项 Logit 拟合 + 竞品与不选择选项": {
    en: "NSO macro-calibrated cohort + empirical conditional multinomial logit fit + outside option",
    th: "ประชากรปรับเทียบสถิติ NSO + การประมาณค่า Conditional Multinomial Logit จากข้อมูลจริง + ทางเลือกไม่ซื้อ",
  },
  "官方宏观校准人口 + 去标识化品类选择基准 + 竞品与不选择选项": {
    en: "NSO macro-calibrated cohort + de-identified category choice benchmark + outside option",
    th: "ประชากรปรับเทียบสถิติ NSO + ค่าอ้างอิงหมวดหมู่แบบไม่ระบุตัวตน + ทางเลือกไม่ซื้อ",
  },
  "选择系数尚未由真实订单、选择实验或 A/B 数据拟合。": {
    en: "Choice utility coefficients have not yet been fitted to empirical transaction logs, DCE panels, or controlled A/B experiments.",
    th: "สัมประสิทธิ์อรรถประโยชน์การเลือกยังไม่ได้ประมาณค่าจากธุรกรรมจริง การทดลองเลือก (DCE) หรือการทดสอบ A/B",
  },
  "选择系数已经拟合，但尚未完成时间外或样本外回测。": {
    en: "Coefficients are empirically fitted, pending out-of-time / out-of-sample holdout backtesting.",
    th: "ประมาณค่าสัมประสิทธิ์แล้ว แต่ยังอยู่ระหว่างรอการทดสอบความแม่นยำนอกกลุ่มตัวอย่าง",
  },
  "品类基准来自多项目聚合，尚未完成当前项目的样本外回测。": {
    en: "Category benchmark aggregates pooled studies and has not been holdout-validated on this specific stimulus.",
    th: "ค่าอ้างอิงระดับหมวดหมู่มาจากการสังเคราะห์รวม ยังไม่ได้สอบเทียบเฉพาะเจาะจงกับสิ่งเร้านี้",
  },
  "behavioral_prior_not_officially_calibrated": {
    en: "Disclosed behavioral eligibility prior (not yet calibrated to official category penetration survey)",
    th: "พารามิเตอร์พฤติกรรมตั้งต้นที่เปิดเผยชัดเจน (ยังไม่ได้ปรับเทียบกับอัตราการเข้าถึงหมวดหมู่จากสถิติทางการ)",
    zh: "已披露的行为资格先验（尚未使用官方品类渗透率调查校准）",
  },
  "通用品类资格先验": {
    en: "General category eligibility prior",
    th: "พารามิเตอร์คัดกรองกลุ่มเป้าหมายทั่วไป",
  },
  "没有官方品类渗透率时使用已披露的行为先验。": {
    en: "Applies disclosed behavioral eligibility priors where official NSO category penetration margins are unavailable.",
    th: "ใช้พารามิเตอร์พฤติกรรมตั้งต้นที่เปิดเผยไว้เมื่อยังไม่มีสถิติอัตราการครอบครองในหมวดหมู่นั้นจากทางการ",
  },
  "使用五类模型细分的驱动因素、阻碍与渠道偏好摘要": {
    en: "Synthesized from 5 MNL demographic-behavioral strata summaries (drivers, barriers, channel affinity)",
    th: "สังเคราะห์จากบทสรุป 5 กลุ่มประชากรในแบบจำลอง MNL (แรงจูงใจ อุปสรรค และช่องทางที่เหมาะสม)",
  },
  "代表样本结构化解释": {
    en: "Bounded structured qualitative extraction over representative synthetic agents",
    th: "การสกัดคำอธิบายเชิงโครงสร้างอย่างมีขอบเขตจากกลุ่มตัวอย่างตัวแทน",
  },
  "选择模型细分摘要；未虚构访谈原话": {
    en: "Deterministic choice-model stratum summary; zero fabricated human interview quotes",
    th: "บทสรุปกลุ่มย่อยจากแบบจำลองการเลือกโดยไม่สร้างบทสัมภาษณ์จำลองขึ้นมาเอง",
  },
  "LLM 或真人定性研究不可用时，仍输出模型摘要，但不得称为消费者原话。": {
    en: "When LLM weak-signal extraction or human qualitative interviews are absent, model stratum summaries are reported without mimicking verbatim quotes.",
    th: "เมื่อไม่ได้เปิดใช้ LLM หรือไม่มีข้อมูลสัมภาษณ์ผู้บริโภคจริง ระบบจะแสดงบทสรุปจากแบบจำลองโดยไม่อ้างเป็นคำพูดของผู้บริโภค",
  },
  "公开报价、商家功能声明与显式字段先验": {
    en: "Public retail price listings, observed product feature claims, and disclosed attribute priors",
    th: "ข้อมูลราคาขายปลีกสาธารณะ คุณสมบัติสินค้าที่เปิดเผย และค่าตั้งต้นของคุณลักษณะที่ระบุไว้อย่างโปร่งใส",
  },
  "公开页面价格和评价不等于成交量或真实转化率。": {
    en: "Publicly listed prices and review counts constitute offer evidence, not realized sales volume or conversion rates.",
    th: "ราคาและจำนวนรีวิวบนหน้าเว็บสาธารณะเป็นเพียงหลักฐานข้อเสนอในตลาด ไม่ใช่ยอดขายจริงหรืออัตราการซื้อจริง",
  },
  "晒单、好评、创作者推广与差评冲击的动态传播先验": {
    en: "Dynamic diffusion priors across UGC showcase, cumulative positive reviews, creator seeding, and negative review shocks",
    th: "พารามิเตอร์พลวัตการแพร่กระจายภายใต้สถานการณ์โพสต์รีวิว รีวิวเชิงบวกสะสม ครีเอเตอร์ และวิกฤตรีวิวเชิงลบ",
  },
  "未接入平台曝光—互动—归因成交前，只用于压力测试。": {
    en: "Intended strictly for comparative stress-testing prior to empirical impression-engagement-conversion attribution.",
    th: "ใช้สำหรับการทดสอบความทนทานเชิงเปรียบเทียบเท่านั้น จนกว่าจะมีข้อมูลการมองเห็นถึงยอดขายจริงมายืนยัน",
  },

  // Sample profile location disclosure
  "点位依据合成人口所属府，在真实泰国府界多边形内确定性抽样，仅展示地域分布；不是个人住址、设备定位或实测客流。": {
    en: "Coordinates are deterministically sampled inside official Thailand 77-province ADM1 polygons according to NSO regional weights to visualize spatial distribution—never representing personal home addresses, GPS traces, or footfall logs.",
    th: "พิกัดจุดตัวอย่างถูกสุ่มอย่างเป็นระบบภายในขอบเขตจังหวัดจริงทั้ง 77 จังหวัดของไทยตามน้ำหนักประชากร NSO เพื่อแสดงการกระจายตัวเชิงพื้นที่เท่านั้น ไม่ใช่ที่อยู่ส่วนบุคคลหรือพิกัดอุปกรณ์จริง",
  },

  // Social platform access recommended paths
  "客户授权的商业账号 Insights、广告数据与评论导出": {
    en: "Authorized Graph / Insights exports or controlled ad-experiment logs",
    th: "ข้อมูลสถิติบัญชีทางการที่ได้รับอนุญาต หรือบันทึกผลการทดลองสื่อโฆษณา",
    zh: "经授权的官方 Insights 统计或受控投放实验导出数据",
  },
  "客户授权的 TikTok Business / Ads 数据或合规数据供应商": {
    en: "Authorized TikTok Research / Business API or licensed academic datasets",
    th: "ข้อมูลจาก TikTok Research / Business API ที่ได้รับอนุญาตตามระเบียบแพลตฟอร์ม",
    zh: "经授权的官方研究接口或合规学术开放数据集",
  },
  "官方 X API 按批准权限和实际读取量采集": {
    en: "Official X API under approved developer tier and rate quotas",
    th: "เชื่อมต่อผ่าน Official X API ตามสิทธิ์และโควตาที่ได้รับอนุมัติ",
  },
  "YouTube Data API 获取公开视频与评论线程": {
    en: "YouTube Data API v3 for public video metadata and comment threads",
    th: "YouTube Data API v3 สำหรับดึงข้อมูลเมตาของวิดีโอและความคิดเห็นสาธารณะ",
  },
  "公开商品证据、客户店铺导出、联盟或授权供应商数据": {
    en: "Robots-permitted public product metadata or authorized merchant panel exports",
    th: "ข้อมูลเมตาสินค้าสาธารณะตามข้อกำหนด robots.txt หรือข้อมูลพาเนลที่ได้รับอนุญาต",
    zh: "符合 robots.txt 的公开商品元数据或经授权的面板导出记录",
  },
};

const MODEL_CALIBRATION_TERMS: Record<string, { en: string; th: string }> = {
  "宏观人口已校准": { en: "macro-demographics calibrated to Thailand NSO", th: "ปรับเทียบประชากรมหภาคตามข้อมูล NSO ไทยแล้ว" },
  "宏观人口仍为先验": { en: "macro-demographics using prior margins", th: "ใช้ค่าตั้งต้นสำหรับโครงสร้างประชากรมหภาค" },
  "选择系数已完成历史回测": { en: "historically backtested choice coefficients", th: "สัมประสิทธิ์การเลือกผ่านการทดสอบย้อนหลังแล้ว" },
  "选择系数已由观测选择拟合但尚未回测": { en: "empirically fitted choice coefficients (pending holdout backtest)", th: "สัมประสิทธิ์การเลือกประมาณค่าจากข้อมูลสังเกตแล้ว (รอทดสอบนอกกลุ่มตัวอย่าง)" },
  "选择系数已采用平台品类基准但尚未回测": { en: "pooled category benchmark coefficients (pending holdout backtest)", th: "สัมประสิทธิ์อ้างอิงระดับหมวดหมู่ (รอทดสอบนอกกลุ่มตัวอย่าง)" },
  "选择系数为本地化专家先验": { en: "localized expert choice priors", th: "สัมประสิทธิ์การเลือกเป็นค่าพารามิเตอร์ผู้เชี่ยวชาญเฉพาะพื้นที่" },
  "选择系数为跨市场迁移先验": { en: "cross-market transferred choice priors", th: "สัมประสิทธิ์การเลือกเป็นค่าตั้งต้นเทียบเคียงข้ามตลาด" },
  "选择系数仍为先验": { en: "prior-stage choice utility coefficients", th: "สัมประสิทธิ์อรรถประโยชน์การเลือกยังเป็นค่าตั้งต้น (Priors)" },
};

export function trData(text: string | undefined | null, locale: Locale): string {
  if (!text) return "";
  const trimmed = text.trim();
  const exact = EXACT_STRINGS[trimmed];
  if (exact) {
    if (locale === "en") return exact.en;
    if (locale === "th") return exact.th;
    return exact.zh ?? trimmed;
  }

  // Pattern 1: Executive summary recommendation
  // 当前{pop}、{choice}的 {model_key} 模型中，“{scen}”的相对收入指数最高（{idx}）。{rest}
  const recMatch = trimmed.match(
    /^当前(.+?)、(.+?)的\s*(\S+)\s*模型中，“(.+?)”的相对收入指数最高（([\d.]+)）。(.+)$/,
  );
  if (recMatch) {
    const [, popZh, choiceZh, modelKey, scenZh, revIdx] = recMatch;
    const scenLoc = trData(scenZh, locale);
    if (locale === "en") {
      const popEn = MODEL_CALIBRATION_TERMS[popZh]?.en ?? popZh;
      const choiceEn = MODEL_CALIBRATION_TERMS[choiceZh]?.en ?? choiceZh;
      return `Under the ${modelKey} specification (${popEn}; ${choiceEn}), "${scenLoc}" achieves the highest relative revenue index (${revIdx}). Prior to fitting empirical stated/revealed choice microdata and completing out-of-sample holdout validation, this output serves strictly for comparative counterfactual screening rather than a sales volume forecast.`;
    }
    if (locale === "th") {
      const popTh = MODEL_CALIBRATION_TERMS[popZh]?.th ?? popZh;
      const choiceTh = MODEL_CALIBRATION_TERMS[choiceZh]?.th ?? choiceZh;
      return `ภายใต้แบบจำลอง ${modelKey} (${popTh} และ${choiceTh}) สถานการณ์จำลอง "${scenLoc}" ให้ดัชนีรายได้สัมพัทธ์สูงสุด (${revIdx}) ทั้งนี้ก่อนการสอบเทียบกับข้อมูลการทดลองเลือกจริงหรือข้อมูลธุรกรรมและการทดสอบย้อนหลัง ผลลัพธ์นี้ใช้เพื่อคัดกรองทางเลือกเชิงเปรียบเทียบเท่านั้น ไม่ใช่การรับรองยอดขายจริง`;
    }
    return `在当前${popZh}、${choiceZh}的 ${modelKey} 计量规格下，“${scenLoc}”取得最高相对收益指数（${revIdx}）。在接入受控离散选择实验（DCE）或微观交易数据完成样本外回测前，该结果用于多方案反事实筛选比较，不构成实测销量预测。`;
  }

  // Pattern 2: Best audience: {segment}（模型购买率 2.0%）
  const audMatch = trimmed.match(
    /^(.+?)（(模型购买率|模型到店率|模型行动率)\s*([\d.]+%)）$/,
  );
  if (audMatch) {
    const [, segZh, rateTypeZh, pct] = audMatch;
    const segLoc = trData(segZh, locale);
    if (locale === "en") {
      const rateEn =
        rateTypeZh === "模型到店率"
          ? "model visit rate"
          : rateTypeZh === "模型行动率"
            ? "model action rate"
            : "model choice rate";
      return `${segLoc} (${rateEn} ${pct})`;
    }
    if (locale === "th") {
      const rateTh =
        rateTypeZh === "模型到店率"
          ? "อัตราเข้าใช้บริการตามแบบจำลอง"
          : rateTypeZh === "模型行动率"
            ? "อัตราการตอบสนองตามแบบจำลอง"
            : "อัตราการเลือกซื้อตามแบบจำลอง";
      return `${segLoc} (${rateTh} ${pct})`;
    }
    return `${segLoc}（${rateTypeZh} ${pct}）`;
  }

  // Pattern 3: Next step dynamic scenario: 优先验证“{scen}”，同时保留基准方案作为对照组。
  const nextScenMatch = trimmed.match(
    /^优先验证“(.+?)”，同时保留基准方案作为对照组。$/,
  );
  if (nextScenMatch) {
    const scenLoc = trData(nextScenMatch[1], locale);
    if (locale === "en") {
      return `Prioritize "${scenLoc}" in empirical validation while retaining the Baseline Specification as a control condition.`;
    }
    if (locale === "th") {
      return `ให้ความสำคัญกับการทดสอบสถานการณ์ "${scenLoc}" โดยคงกรณีฐาน (Baseline) ไว้เป็นกลุ่มควบคุม`;
    }
    return `在实证对照实验中优先测试“${scenLoc}”，并保留基准对照设定作为控制组。`;
  }

  // Pattern 4: Representative barrier: 代表样本最常见的结构化阻碍是 {top}；该信号尚需真实调研验证。
  const barMatch = trimmed.match(
    /^代表样本最常见的结构化阻碍是\s*(.+?)；该信号尚需真实调研验证。$/,
  );
  if (barMatch) {
    const topLoc = trData(barMatch[1], locale);
    if (locale === "en") {
      return `Most frequent bounded qualitative barrier among representative agents: ${topLoc} (requires empirical field verification).`;
    }
    if (locale === "th") {
      return `อุปสรรคเชิงโครงสร้างที่พบบ่อยที่สุดในกลุ่มตัวอย่างตัวแทนคือ ${topLoc} (ควรตรวจสอบซ้ำด้วยการวิจัยภาคสนาม)`;
    }
  }

  // Pattern 5: Evidence estimate 1: 1.49%，先验预测区间 1.06%–1.89%
  const ev1Match = trimmed.match(
    /^([\d.]+%)，(先验预测区间|校准后模型预测区间)\s*([\d.%–-]+)$/,
  );
  if (ev1Match) {
    const [, mean, kindZh, range] = ev1Match;
    if (locale === "en") {
      const kindEn =
        kindZh === "校准后模型预测区间"
          ? "calibrated predictive interval"
          : "prior-predictive P10–P90 interval";
      return `${mean} (${kindEn}: ${range})`;
    }
    if (locale === "th") {
      const kindTh =
        kindZh === "校准后模型预测区间"
          ? "ช่วงคาดการณ์หลังปรับเทียบ"
          : "ช่วงคาดการณ์ตั้งต้น P10–P90";
      return `${mean} (${kindTh} ${range})`;
    }
  }

  // Pattern 6: Evidence estimate 2: 34.2% 的(合成人口|AI 模拟消费人群)符合当前品类资格规则
  const ev2Match = trimmed.match(
    /^([\d.]+%)\s*的(?:合成人口|AI\s*模拟消费人群)符合当前品类资格规则$/,
  );
  if (ev2Match) {
    const [, pct] = ev2Match;
    if (locale === "en") {
      return `${pct} of the synthetic population meets category eligibility criteria`;
    }
    if (locale === "th") {
      return `${pct} ของประชากรสังเคราะห์ผ่านเกณฑ์คุณสมบัติของหมวดหมู่สินค้านี้`;
    }
    return `${pct} 的合成人口符合当前品类资格筛选规则`;
  }

  // Pattern 7: Evidence estimate 3: 获得 {n} 份结构化 LLM 弱信号
  const ev3Match = trimmed.match(/^获得\s*(\d+)\s*份结构化 LLM 弱信号$/);
  if (ev3Match) {
    const [, n] = ev3Match;
    if (locale === "en") return `Extracted ${n} bounded structured LLM weak-signal records`;
    if (locale === "th") return `สกัดสัญญาณเชิงโครงสร้างจาก LLM จำนวน ${n} รายการ`;
  }

  // Pattern 8: Evidence estimate 4: 纳入 {n} 个竞品选择项并记录缺失字段
  const ev4Match = trimmed.match(/^纳入\s*(\d+)\s*个竞品选择项并记录缺失字段$/);
  if (ev4Match) {
    const [, n] = ev4Match;
    if (locale === "en") return `${n} competitor alternatives included in MNL choice set with missing-field lineage`;
    if (locale === "th") return `รวมทางเลือกคู่แข่ง ${n} รายการในสมการ MNL พร้อมบันทึกตัวแปรที่ใช้ค่าตั้งต้น`;
  }

  // Pattern 9: Evidence estimate 5: 期末相对销售指数范围 68.7–128.1（自然传播 = 100）
  const ev5Match = trimmed.match(
    /^期末相对销售指数范围\s*([\d.–-]+)（自然传播\s*=\s*100）$/,
  );
  if (ev5Match) {
    const [, rng] = ev5Match;
    if (locale === "en") return `Terminal relative adoption index range ${rng} (organic baseline = 100)`;
    if (locale === "th") return `ดัชนีการยอมรับสัมพัทธ์ปลายงวดอยู่ในช่วง ${rng} (การแพร่กระจายตามธรรมชาติ = 100)`;
  }

  // Pattern 10: Location disclosure dynamic ADM1
  const locMatch = trimmed.match(
    /^点位依据.+?在\s*(\S+)\s*的真实 ADM1 边界多边形内确定性抽样.+$/,
  );
  if (locMatch) {
    if (locale === "en") {
      return `Coordinates are deterministically sampled inside official ${locMatch[1]} ADM1 boundary polygons according to macro population weights—illustrating spatial distribution only, never personal addresses or GPS traces.`;
    }
    if (locale === "th") {
      return `พิกัดจุดตัวอย่างถูกสุ่มอย่างเป็นระบบภายในขอบเขตการปกครองจริงของ ${locMatch[1]} ตามน้ำหนักประชากรมหภาค เพื่อแสดงการกระจายตัวเชิงพื้นที่เท่านั้น`;
    }
  }

  // Pattern 11: Dynamic scenario name 方案 N
  const scenNum = trimmed.match(/^方案\s*(\d+)$/);
  if (scenNum) {
    if (locale === "en") return `Scenario ${scenNum[1]}`;
    if (locale === "th") return `สถานการณ์ที่ ${scenNum[1]}`;
  }

  // Pattern 12: {country}本地化与信任增强
  if (trimmed.endsWith("本地化与信任增强")) {
    if (locale === "en") return "Thailand Localization & Trust Lift";
    if (locale === "th") return "ยกระดับการปรับเข้ากับบริบทไทยและความเชื่อมั่น";
  }

  return trimmed;
}

export function translateWarning(warning: string, locale: Locale): string {
  if (locale === "en") {
    // Backend warnings are already authored in formal academic English!
    return warning;
  }
  if (warning.includes("aggregate margins") || warning.includes("joint dependencies")) {
    return locale === "th"
      ? "ข้อมูลสถิติทางการเป็นค่าสรุปรวมระดับมหภาค ไม่ใช่ข้อมูลระดับครัวเรือนรายบุคคล ความสัมพันธ์ร่วมระหว่างอายุ รายได้ และพื้นที่จึงเกิดจากการสังเคราะห์ทางสถิติ"
      : "官方输入是汇总统计，而不是逐户微观数据；年龄、收入、地区等变量之间的联合关系由系统合成。";
  }
  if (warning.includes("all ages") || warning.includes("decision population starts at age 18")) {
    return locale === "th"
      ? "สัดส่วนประชากรรายภูมิภาคตามทะเบียนราษฎรครอบคลุมทุกช่วงวัย ในขณะที่ประชากรจำลองสำหรับการตัดสินใจซื้อเริ่มตั้งแต่อายุ 18 ปีขึ้นไป"
      : "官方地区人口占比覆盖全部年龄，而本次消费决策模拟仅纳入 18 岁及以上人群，两者统计口径不同。";
  }
  if (warning.includes("binary sex") || warning.includes("non-binary")) {
    return locale === "th"
      ? "ข้อมูลสาธารณะของ NSO รายงานเฉพาะเพศชายและหญิง สัดส่วน Non-binary 1% ในแบบจำลองจึงเป็นสมมติฐานเชิงวิศวกรรมที่เปิดเผยไว้อย่างชัดเจน"
      : "泰国国家统计局当前公开口径只提供男性和女性；模型保留的 1% 非二元性别比例属于明确披露的工程假设。";
  }
  if (warning.includes("households, not individual wages")) {
    return locale === "th"
      ? "ข้อมูลรายได้และรายจ่ายเป็นระดับครัวเรือนรวม ไม่ใช่ค่าจ้างรายบุคคล แกนรายได้ในรายงานจึงหมายถึงรายได้ครัวเรือนต่อเดือน"
      : "收入与支出数据描述的是家庭整体，不是个人工资；报告中的收入坐标均应按家庭月收入理解。";
  }
  if (warning.includes("Behavioral traits") || warning.includes("category engagement")) {
    return locale === "th"
      ? "คุณลักษณะเชิงพฤติกรรมและระดับความผูกพันกับหมวดหมู่สินค้าเป็นค่าพารามิเตอร์ตั้งต้นสำหรับการวิจัยที่สามารถปรับเปลี่ยนและตรวจสอบย้อนกลับได้"
      : "消费行为特征和品类参与度尚无可直接使用的真实调查数据，目前采用可替换、可追溯的开发先验。";
  }
  if (warning.includes("Choice coefficients") || warning.includes("WTP and conversion rates")) {
    return locale === "th"
      ? "สัมประสิทธิ์การเลือก ความเต็มใจจ่าย (WTP) และอัตราการซื้อยังไม่ได้ประมาณค่าจากคำสั่งซื้อจริงหรือการทดลองเลือก (DCE) จึงใช้เพื่อเปรียบเทียบทางเลือกเท่านั้น"
      : "选择系数、支付意愿和转化率尚未使用真实订单、选择实验或广告测试数据拟合，因此只能用于方案比较，不能作为销量承诺。";
  }
  if (warning.includes("Marketplace page prices") || warning.includes("transaction volume")) {
    return locale === "th"
      ? "ข้อมูลหน้าเว็บอีคอมเมิร์ซสาธารณะยืนยันได้เฉพาะราคาเสนอขายและรีวิวที่แสดง ไม่สามารถใช้แทนปริมาณยอดขายจริงหรืออัตราการแปลงผลได้"
      : "电商公开页面只能证明展示价格、评价和卖点，不能证明真实成交量、退款率或转化率。";
  }
  if (warning.includes("Forecast intervals") || warning.includes("validated forecast intervals")) {
    return locale === "th"
      ? "ช่วงคาดการณ์ P10–P90 สะท้อนความไม่แน่นอนของพารามิเตอร์ตั้งต้นและความแตกต่างของประชากร ยังไม่รวมความคลาดเคลื่อนจากการทดสอบย้อนหลังจริง"
      : "当前区间反映模型先验和人群差异，不包含历史预测误差，因此不是经过回测验证的销量置信区间。";
  }
  if (warning.includes("competitor model fields") || warning.includes("assumed_fields")) {
    return locale === "th"
      ? "คุณลักษณะบางประการของคู่แข่งไม่สามารถสังเกตได้จากหน้าเว็บสาธารณะและใช้ค่าตั้งต้นที่เปิดเผยไว้ในบันทึกประวัติแบบจำลอง (model_lineage)"
      : "部分竞品属性无法从公开页面确认，系统使用了已披露的字段先验；具体字段可在模型血缘记录中追溯。";
  }
  if (warning.includes("pet-ownership") || warning.includes("category sales forecast")) {
    return locale === "th"
      ? "การคัดกรองกลุ่มเป้าหมายใช้พารามิเตอร์สัดส่วนการเลี้ยงสัตว์ตั้งต้น ความน่าจะเป็นในการซื้อจึงไม่ใช่การพยากรณ์ยอดขายรวมของตลาด"
      : "品类目标人群使用尚未校准的养宠行为先验，因此购买概率不能直接解释为该品类的真实销量预测。";
  }
  if (warning.includes("LLM weak signals") || warning.includes("zero effect")) {
    return locale === "th"
      ? "การสกัดสัญญาณเสริมจาก LLM ไม่ได้เปิดใช้งานในการรันครั้งนี้ จึงมีน้ำหนักต่อผลลัพธ์เชิงปริมาณเป็น 0 โดยไม่มีการสร้างบทสัมภาษณ์เทียมมาทดแทน"
      : "本次大模型弱信号不可用或未启用，对任何定量结果的权重为 0；系统没有用固定虚拟人物替代。";
  }
  return warning;
}

export function translateLimitationReason(warning: string, locale: Locale): string {
  if (warning.includes("LLM weak signals")) {
    return locale === "en"
      ? "Runtime config: LLM weak-signal credential omitted (weight = 0)"
      : locale === "th"
        ? "การตั้งค่ารันไทม์: ไม่ได้เปิดใช้คีย์โมเดลภาษา (น้ำหนัก = 0)"
        : "运行配置：未启用模型密钥";
  }
  if (warning.includes("microdata") || warning.includes("joint dependencies")) {
    return locale === "en"
      ? "Data granularity: public macro margins rather than household microdata"
      : locale === "th"
        ? "ความละเอียดข้อมูล: สถิติมหภาคระดับรวม ไม่ใช่ข้อมูลรายครัวเรือน"
        : "数据粒度：只有官方聚合统计";
  }
  if (warning.includes("all ages") || warning.includes("binary sex") || warning.includes("households")) {
    return locale === "en"
      ? "Statistical definition: official NSO universe differs from adult choice unit"
      : locale === "th"
        ? "นิยามทางสถิติ: ขอบเขตข้อมูลทางการต่างจากหน่วยผู้ตัดสินใจซื้อ"
        : "统计口径：官方数据定义不同";
  }
  if (warning.includes("Behavioral traits") || warning.includes("pet-ownership")) {
    return locale === "en"
      ? "Pending empirical behavioral or category-penetration survey"
      : locale === "th"
        ? "รอข้อมูลสำรวจพฤติกรรมหรืออัตราการเข้าถึงหมวดหมู่เชิงประจักษ์"
        : "缺少真实行为或品类渗透调查";
  }
  if (warning.includes("Choice coefficients") || warning.includes("Forecast intervals")) {
    return locale === "en"
      ? "Pending observed choice experiment (DCE) & out-of-sample holdout backtest"
      : locale === "th"
        ? "รอข้อมูลการทดลองเลือกจริง (DCE) และการทดสอบย้อนหลังนอกกลุ่มตัวอย่าง"
        : "缺少真实选择、销量与历史回测";
  }
  if (warning.includes("Marketplace page") || warning.includes("competitor model fields")) {
    return locale === "en"
      ? "Public web scope: retail listings exclude private sell-through logs"
      : locale === "th"
        ? "ขอบเขตข้อมูลสาธารณะ: หน้าเว็บสินค้าไม่รวมยอดขายจริงหลังบ้าน"
        : "平台公开数据不包含完整成交与转化";
  }
  return locale === "en"
    ? "Outside current empirical validation scope"
    : locale === "th"
      ? "อยู่นอกเหนือขอบเขตหลักฐานเชิงประจักษ์ปัจจุบัน"
      : "证据或验证尚未覆盖";
}
