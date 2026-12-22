"use client";

import Link from "next/link";
import {
  ArrowRight,
  BarChart3,
  Check,
  Database,
  KeyRound,
  ShieldCheck,
} from "lucide-react";
import { BrandMark } from "@/components/brand-mark";
import { STUDY_TYPE_META } from "@/lib/product-catalog";
import {
  LanguageSwitcher,
  Locale,
  PLAN_I18N,
  STUDY_TYPE_I18N,
  useLocale,
} from "@/lib/i18n";

const HOME_COPY: Record<
  Locale,
  {
    navMethod: string;
    navDemo: string;
    navStart: string;
    eyebrow: string;
    heroTitle1: string;
    heroTitle2: string;
    heroDesc: string;
    ctaDemo: string;
    ctaStart: string;
    ctaMethod: string;
    bullets: string[];
    metrics: { value: string; label: string }[];
    workflowEyebrow: string;
    workflowTitle: string;
    workflow: { title: string; text: string }[];
    scenariosEyebrow: string;
    scenariosTitle: string;
    scenariosDesc: string;
    scalesEyebrow: string;
    scalesTitle: string;
    scalesDesc: string;
    scaleBadge: string;
    roundsLabel: Record<string, string>;
    boundaryTitle: string;
    boundaryDesc: string;
    boundaryItems: string[];
    footerMethod: string;
    footerDemo: string;
    footerStart: string;
  }
> = {
  en: {
    navMethod: "Methodology",
    navDemo: "Baseline Demo",
    navStart: "Start Simulation",
    eyebrow: "Master's Thesis Research Prototype · Thailand Only (NSO)",
    heroTitle1: "Thailand Digital Market Twin &",
    heroTitle2: "Discrete-Choice Simulation",
    heroDesc:
      "An academic research prototype calibrated with Thailand National Statistical Office (NSO) 77-province macro data. Synthesizes 300,000 consumer agents with Multinomial Logit (MNL), Monte Carlo interval estimation, and researcher-supplied Gemini API Key (BYOK) inference—with zero login or commercial billing.",
    ctaDemo: "View Thailand Baseline Demo",
    ctaStart: "Launch Simulation (BYOK)",
    ctaMethod: "Read Methodology",
    bullets: [
      "Thailand 77-province NSO macro calibration",
      "Direct open access — no login or registration required",
      "Non-commercial academic prototype (zero billing)",
      "Mandatory BYOK: Bring Your Own Gemini API Key",
    ],
    metrics: [
      { value: "77 Provinces", label: "Full Thailand NSO demographic & income coverage" },
      { value: "300,000", label: "Weighted synthetic consumer population base" },
      { value: "MNL + MC", label: "Discrete-choice utility & P10–P90 intervals" },
      { value: "Open + BYOK", label: "No account required; researcher-supplied AI API key" },
    ],
    workflowEyebrow: "Research Pipeline",
    workflowTitle: "Three Steps to a Reproducible Thailand Market Simulation",
    workflow: [
      {
        title: "1. Configure Research & Priors",
        text: "Specify product attributes, pricing, or venue parameters; the engine aligns with Thailand NSO 77-province income tiers.",
      },
      {
        title: "2. Supply Researcher AI API Key",
        text: "Zero registration or fees. Researchers enter their own Gemini API Key directly in the wizard to authorize LLM weak-signal reasoning.",
      },
      {
        title: "3. MNL Simulation & Traceable Report",
        text: "Generates P10–P90 prediction intervals, price elasticity curves, channel fit indices, and explicit dual-scope calibration disclosures.",
      },
    ],
    scenariosEyebrow: "Research Scenarios",
    scenariosTitle: "6 Thailand Market & Consumer Decision Modules",
    scenariosDesc:
      "Covers product validation, pricing elasticity, offline venue viability, site comparison, ad creative testing, and operating scenarios.",
    scalesEyebrow: "Sample Scales & Access",
    scalesTitle: "Academic Open Access · BYOK AI API Gate",
    scalesDesc:
      "All commercial subscriptions and paywalls have been removed. Select any cohort scale below and enter your own Gemini API Key to run experiments.",
    scaleBadge: "Academic Free (BYOK)",
    roundsLabel: {
      PREVIEW: "40 MC Rounds",
      STANDARD: "80 MC Rounds",
      BASIC_DECISION: "140 MC Rounds",
      PROFESSIONAL: "220 MC Rounds",
    },
    boundaryTitle: "Methodological Boundaries & Empirical Disclosure",
    boundaryDesc:
      "The system explicitly separates official macro demographic calibration from localized expert choice priors to prevent over-claiming.",
    boundaryItems: [
      "Demographics & Income: Calibrated to Thailand NSO 77-province public macro aggregates",
      "Discrete-Choice Modeling: Evaluates focal option, competitors, and outside option via MNL",
      "Bounded LLM Signals: AI provides structured weak signals only, never replacing econometric math",
      "Reproducible Lineage: Every output includes study_id, model version, and validation scope",
    ],
    footerMethod: "Methodology",
    footerDemo: "Baseline Demo",
    footerStart: "Start Experiment",
  },
  th: {
    navMethod: "ระเบียบวิธีวิจัย",
    navDemo: "ตัวอย่างรายงาน",
    navStart: "เริ่มการจำลอง",
    eyebrow: "ต้นแบบงานวิจัยระดับปริญญาโท · เฉพาะประเทศไทย (ข้อมูล NSO)",
    heroTitle1: "ระบบฝาแฝดตลาดดิจิทัลไทยและ",
    heroTitle2: "แบบจำลองการเลือกเชิงไม่ต่อเนื่อง (MNL)",
    heroDesc:
      "ต้นแบบระบบวิจัยทางวิชาการที่ปรับเทียบด้วยข้อมูลมหภาค 77 จังหวัดจากสำนักงานสถิติแห่งชาติ (NSO) จำลองผู้บริโภคสังเคราะห์ 300,000 รายด้วยแบบจำลอง Multinomial Logit (MNL) การสุ่มแบบ Monte Carlo และการใช้ Gemini API Key ของผู้วิจัยเอง (BYOK) โดยไม่ต้องลงทะเบียนหรือชำระค่าบริการ",
    ctaDemo: "ดูรายงานตัวอย่างกรณีศึกษาไทย",
    ctaStart: "เริ่มการทดลองจำลอง (ใช้ API Key)",
    ctaMethod: "อ่านระเบียบวิธีวิจัย",
    bullets: [
      "ปรับเทียบข้อมูลประชากรและรายได้ทั้ง 77 จังหวัดจาก NSO ไทย",
      "เข้าใช้งานได้ทันที — ไม่ต้องสมัครสมาชิกหรือเข้าสู่ระบบ",
      "ระบบวิจัยเพื่อการศึกษา ไม่มีระบบคิดค่าบริการหรือเติมเครดิต",
      "บังคับกรอก Gemini API Key ของผู้วิจัยเองก่อนประมวลผล",
    ],
    metrics: [
      { value: "77 จังหวัด", label: "ครอบคลุมโครงสร้างประชากรและรายได้ตามข้อมูล NSO ไทย" },
      { value: "300,000", label: "ฐานประชากรผู้บริโภคจำลองเชิงสถิติ" },
      { value: "MNL + MC", label: "แบบจำลองอรรถประโยชน์และช่วงความเชื่อมั่น P10–P90" },
      { value: "Open + BYOK", label: "ใช้งานได้ทันที เพียงกรอก AI API Key ของตนเอง" },
    ],
    workflowEyebrow: "ขั้นตอนการวิจัย",
    workflowTitle: "3 ขั้นตอนสู่การจำลองตลาดไทยที่ตรวจสอบย้อนกลับได้",
    workflow: [
      {
        title: "1. กำหนดตัวแปรและสมมติฐาน",
        text: "ระบุข้อมูลสินค้า ราคา หรือทำเลเป้าหมาย ระบบจะเชื่อมโยงกับระดับรายได้ครัวเรือนทั้ง 77 จังหวัดในประเทศไทย",
      },
      {
        title: "2. ระบุ Gemini API Key ของผู้วิจัย",
        text: "ไม่ต้องลงทะเบียนหรือจ่ายเงิน ผู้วิจัยเพียงกรอก Gemini API Key ส่วนตัวเพื่อใช้ประมวลผลสัญญาณเชิงคุณภาพ",
      },
      {
        title: "3. ประมวลผล MNL และออกรายงาน",
        text: "คำนวณช่วงคาดการณ์ P10–P90 เส้นความยืดหยุ่นต่อราคา ความเหมาะสมของช่องทาง และระบุขอบเขตการตรวจสอบอย่างโปร่งใส",
      },
    ],
    scenariosEyebrow: "ขอบเขตการทดลอง",
    scenariosTitle: "6 โมดูลการตัดสินใจทางการตลาดสำหรับประเทศไทย",
    scenariosDesc:
      "ครอบคลุมการทดสอบสินค้าใหม่ ความยืดหยุ่นราคา ศักยภาพหน้าร้าน การเปรียบเทียบทำเล สื่อโฆษณา และแบบจำลองการดำเนินงาน",
    scalesEyebrow: "ขนาดกลุ่มตัวอย่างและการเข้าถึง",
    scalesTitle: "เปิดใช้งานเพื่อการศึกษา · กรอก AI API Key ก่อนรัน (BYOK)",
    scalesDesc:
      "ตัดระบบค่าบริการเชิงพาณิชย์ออกทั้งหมด ผู้วิจัยสามารถเลือกขนาดกลุ่มตัวอย่างและกรอก Gemini API Key เพื่อเริ่มการทดลองได้ทันที",
    scaleBadge: "ฟรีเพื่อการศึกษา (BYOK)",
    roundsLabel: {
      PREVIEW: "40 รอบ Monte Carlo",
      STANDARD: "80 รอบ Monte Carlo",
      BASIC_DECISION: "140 รอบ Monte Carlo",
      PROFESSIONAL: "220 รอบ Monte Carlo",
    },
    boundaryTitle: "ขอบเขตระเบียบวิธีวิจัยและความโปร่งใสเชิงประจักษ์",
    boundaryDesc:
      "ระบบแยกแยะอย่างชัดเจนระหว่างการปรับเทียบข้อมูลสถิติมหภาคระดับชาติ กับค่าพารามิเตอร์ตั้งต้นของผู้เชี่ยวชาญ เพื่อความซื่อสัตย์ทางวิชาการ",
    boundaryItems: [
      "ประชากรและรายได้: ปรับเทียบจากข้อมูลสถิติสาธารณะ 77 จังหวัดของ NSO ประเทศไทย",
      "แบบจำลอง MNL: จำลองการเลือกซื้อสินค้าเปรียบเทียบกับคู่แข่งและทางเลือกที่จะไม่ซื้อ",
      "การจำกัดบทบาท LLM: AI ทำหน้าที่สร้างสัญญาณเชิงคุณภาพที่มีขอบเขต ไม่แทนที่การคำนวณทางคณิตศาสตร์",
      "ตรวจสอบย้อนกลับได้: ทุกรายงานระบุ study_id เวอร์ชันแบบจำลอง และขอบเขตการรับรองผล",
    ],
    footerMethod: "ระเบียบวิธีวิจัย",
    footerDemo: "ตัวอย่างรายงาน",
    footerStart: "เริ่มการทดลอง",
  },
  zh: {
    navMethod: "方法论与数据口径",
    navDemo: "基线案例演示",
    navStart: "启动仿真实验",
    eyebrow: "Master's Thesis Research Prototype · 仅限泰国 (NSO)",
    heroTitle1: "泰国数字市场孪生与",
    heroTitle2: "离散选择仿真研究系统",
    heroDesc:
      "硕士学位入学课题及毕业答辩研究原型。基于泰国国家统计局（NSO）77 府官方宏观人口与收入分位数据，构建 30 万合成消费人群，结合多项式离散选择模型（MNL）、蒙特卡洛区间估计与研究者自备 Gemini API Key（BYOK）推理，无需登录注册即可直接使用。",
    ctaDemo: "查看泰国基线实验报告",
    ctaStart: "立即开始实验（免登录）",
    ctaMethod: "阅读模型方法论",
    bullets: [
      "仅面向泰国 77 府（NSO 官方宏观校准）",
      "免登录注册，直接进入使用",
      "非盈利学术原型（无任何商业收费或充值体系）",
      "强制 BYOK：需自备 Gemini API Key 运行仿真",
    ],
    metrics: [
      { value: "77 府", label: "泰国全境 NSO 人口结构与收入分位覆盖" },
      { value: "300,000", label: "合成数字孪生体基准人口池" },
      { value: "MNL + MC", label: "多项式 Logit 效用模型与 P10–P90 区间估计" },
      { value: "免登录 + BYOK", label: "直接开放使用，强制自备 AI API Key 准入" },
    ],
    workflowEyebrow: "实验流程",
    workflowTitle: "三步完成可追溯的泰国市场仿真实验",
    workflow: [
      {
        title: "1. 录入研究设计与先验假设",
        text: "输入泰国目标产品或线下业态参数，系统自动匹配泰国国家统计局（NSO）77 府人口与家庭收入分层分布。",
      },
      {
        title: "2. 校验研究者 AI API Key（BYOK）",
        text: "无需登录注册与付费；运行推理前须由研究者自行填入 Gemini API Key，确保算力透明隔离。",
      },
      {
        title: "3. 离散选择推演与结构化报告",
        text: "基于 MNL 效用模型与蒙特卡洛抽样计算 P10–P90 预测区间、价格弹性曲线与可追溯仿真血缘。",
      },
    ],
    scenariosEyebrow: "课题场景",
    scenariosTitle: "6 类泰国消费与商业实验场景",
    scenariosDesc:
      "覆盖新品验证、定价弹性、线下门店、商圈选址、广告素材测试与经营情景推演。",
    scalesEyebrow: "实验算力规模与准入说明",
    scalesTitle: "学术免费开放 · 自备 AI API Key（BYOK）准入机制",
    scalesDesc:
      "本项目已移除全部商业计费与登录门槛。研究者可在下方 4 种样本规模中自由切换，仅需在提交实验前填入有效的 Gemini API Key 即可启动推演。",
    scaleBadge: "学术免费 (BYOK)",
    roundsLabel: {
      PREVIEW: "40 轮蒙特卡洛",
      STANDARD: "80 轮蒙特卡洛",
      BASIC_DECISION: "140 轮蒙特卡洛",
      PROFESSIONAL: "220 轮蒙特卡洛",
    },
    boundaryTitle: "方法论边界与实证声明",
    boundaryDesc:
      "系统严格区分官方宏观人口校准与局部专家先验假设，防止将未拟合的先验系数误作真实交易流水结论。",
    boundaryItems: [
      "人口与收入：同步泰国国家统计局（NSO）77 府公开宏观与收入分位统计",
      "离散选择建模：对焦点方案、竞品与不购买选项进行 MNL 效用博弈计算",
      "LLM 弱信号隔离：大语言模型仅提供受限结构化弱信号，不直接替代数值估计",
      "可复现血缘：每份报告均附带 study_id、版本快照与校准/验证双层范围声明",
    ],
    footerMethod: "方法论",
    footerDemo: "基线演示",
    footerStart: "启动实验",
  },
};

export default function HomePage() {
  const { locale } = useLocale();
  const t = HOME_COPY[locale];

  return (
    <div className="relative w-full min-h-screen bg-black overflow-x-hidden">
      <div className="w-full min-h-screen flex flex-col bg-base">
        <header className="max-w-7xl mx-auto px-5 sm:px-8 h-20 w-full flex items-center justify-between border-b border-blue-400/10 gap-3">
          <Link href="/" className="flex items-center shrink-0">
            <BrandMark full priority />
          </Link>
          <nav className="flex items-center gap-2 sm:gap-3">
            <LanguageSwitcher />
            <Link href="/methodology" className="hidden md:inline-flex btn-cmai-ghost">
              {t.navMethod}
            </Link>
            <Link href="/demo/pet-water" className="hidden sm:inline-flex btn-cmai-secondary">
              {t.navDemo}
            </Link>
            <Link
              href="/studies/new?type=PRODUCT_VALIDATION"
              className="btn-cmai-primary"
            >
              {t.navStart}
            </Link>
          </nav>
        </header>

        <main className="flex-grow">
          <section className="hero-grid max-w-7xl mx-auto px-5 sm:px-8 pt-16 sm:pt-24 pb-20">
            <div className="max-w-4xl">
              <span className="eyebrow text-blue-300">{t.eyebrow}</span>
              <h1 className="text-4xl sm:text-6xl font-semibold tracking-tight leading-[1.08] text-white mt-5">
                {t.heroTitle1}
                <br />
                {t.heroTitle2}
              </h1>
              <p className="text-base sm:text-lg text-neutral-400 leading-relaxed max-w-2xl mt-6">
                {t.heroDesc}
              </p>
              <div className="flex flex-wrap gap-3 mt-8">
                <Link href="/studies/new?type=PRODUCT_VALIDATION" className="btn-cmai-primary">
                  {t.ctaStart} <ArrowRight size={14} />
                </Link>
                <Link href="/demo/pet-water" className="btn-cmai-secondary">
                  {t.ctaDemo}
                </Link>
                <Link href="/methodology" className="btn-cmai-ghost">
                  {t.ctaMethod}
                </Link>
              </div>
              <div className="flex flex-wrap gap-x-6 gap-y-2 mt-8 text-xs text-neutral-500">
                {t.bullets.map(b => (
                  <span key={b} className="flex items-center gap-1.5">
                    <Check size={13} /> {b}
                  </span>
                ))}
              </div>
            </div>
          </section>

          <section className="border-y border-neutral-900 bg-[#0d0d0d]">
            <div className="max-w-7xl mx-auto px-5 sm:px-8 py-12 grid grid-cols-2 lg:grid-cols-4 gap-6">
              {t.metrics.map(m => (
                <Metric key={m.value} value={m.value} label={m.label} />
              ))}
            </div>
          </section>

          <section className="max-w-7xl mx-auto px-5 sm:px-8 py-20">
            <div className="max-w-2xl mb-10">
              <span className="eyebrow">{t.workflowEyebrow}</span>
              <h2 className="text-3xl font-semibold text-white mt-3">
                {t.workflowTitle}
              </h2>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {[Database, KeyRound, BarChart3].map((Icon, index) => (
                <div key={t.workflow[index].title} className="cmai-card p-6">
                  <div className="flex items-center justify-between">
                    <Icon size={20} className="text-neutral-300" />
                    <span className="text-xs font-mono text-neutral-600">
                      0{index + 1}
                    </span>
                  </div>
                  <h3 className="text-base font-semibold text-white mt-8">
                    {t.workflow[index].title}
                  </h3>
                  <p className="text-sm text-neutral-400 leading-relaxed mt-2">
                    {t.workflow[index].text}
                  </p>
                </div>
              ))}
            </div>
          </section>

          <section className="max-w-7xl mx-auto px-5 sm:px-8 pb-20">
            <div className="max-w-2xl mb-10">
              <span className="eyebrow">{t.scenariosEyebrow}</span>
              <h2 className="text-3xl font-semibold text-white mt-3">
                {t.scenariosTitle}
              </h2>
              <p className="text-sm text-neutral-400 mt-3">
                {t.scenariosDesc}
              </p>
            </div>
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {Object.entries(STUDY_TYPE_META).map(([key, item]) => {
                const loc = STUDY_TYPE_I18N[key]?.[locale];
                return (
                  <Link
                    key={key}
                    href={`/studies/new?type=${key}`}
                    className="cmai-card p-5 group"
                  >
                    <div className="flex items-start justify-between">
                      <span className="text-2xl">{item.icon}</span>
                      <ArrowRight
                        size={15}
                        className="text-neutral-600 group-hover:text-blue-300 transition-colors"
                      />
                    </div>
                    <h3 className="text-sm font-semibold text-white mt-5">
                      {loc?.label || item.label}
                    </h3>
                    <p className="text-xs text-neutral-400 leading-relaxed mt-2">
                      {loc?.desc || item.desc}
                    </p>
                  </Link>
                );
              })}
            </div>
          </section>

          <section className="border-y border-neutral-900 bg-[#0d0d0d]">
            <div className="max-w-7xl mx-auto px-5 sm:px-8 py-20">
              <div className="max-w-2xl mb-10">
                <span className="eyebrow">{t.scalesEyebrow}</span>
                <h2 className="text-3xl font-semibold text-white mt-3">
                  {t.scalesTitle}
                </h2>
                <p className="text-sm text-neutral-400 mt-3">{t.scalesDesc}</p>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-4">
                {(["PREVIEW", "STANDARD", "BASIC_DECISION", "PROFESSIONAL"] as const).map(code => {
                  const loc = PLAN_I18N[code][locale];
                  return (
                    <div key={code} className="cmai-card p-6">
                      <span className="eyebrow">{code}</span>
                      <div className="text-lg font-semibold text-white mt-3">
                        {loc.label}
                      </div>
                      <p className="text-xs font-mono text-blue-300 mt-1">
                        {t.roundsLabel[code]} · {t.scaleBadge}
                      </p>
                      <p className="text-xs text-neutral-400 leading-relaxed mt-4">
                        {loc.desc}
                      </p>
                    </div>
                  );
                })}
              </div>
            </div>
          </section>

          <section className="max-w-7xl mx-auto px-5 sm:px-8 py-20">
            <div className="cmai-card p-7 sm:p-10 grid grid-cols-1 lg:grid-cols-2 gap-10">
              <div>
                <ShieldCheck size={24} className="text-neutral-300" />
                <h2 className="text-2xl font-semibold text-white mt-5">
                  {t.boundaryTitle}
                </h2>
                <p className="text-sm text-neutral-400 leading-relaxed mt-3">
                  {t.boundaryDesc}
                </p>
              </div>
              <div className="space-y-3 text-sm text-neutral-300">
                {t.boundaryItems.map(item => (
                  <div
                    key={item}
                    className="flex items-start gap-2 border-b border-neutral-900 pb-3"
                  >
                    <Check
                      size={14}
                      className="mt-0.5 text-emerald-400 shrink-0"
                    />
                    <span>{item}</span>
                  </div>
                ))}
              </div>
            </div>
          </section>
        </main>

        <footer className="border-t border-neutral-900">
          <div className="max-w-7xl mx-auto px-5 sm:px-8 py-8 flex flex-col sm:flex-row justify-between items-center gap-4 text-xs text-neutral-500">
            <div className="flex items-center gap-3">
              <span>Thailand Digital Market Twin · Master&apos;s Thesis Research Prototype</span>
            </div>
            <div className="flex gap-4">
              <Link href="/methodology">{t.footerMethod}</Link>
              <Link href="/demo/pet-water">{t.footerDemo}</Link>
              <Link href="/studies/new">{t.footerStart}</Link>
            </div>
          </div>
        </footer>
      </div>
    </div>
  );
}

function Metric({ value, label }: { value: string; label: string }) {
  return (
    <div>
      <div className="text-2xl sm:text-3xl font-semibold text-white">
        {value}
      </div>
      <div className="text-xs text-neutral-500 mt-2">{label}</div>
    </div>
  );
}
