"use client";

import Link from "next/link";
import {
  ArrowRight,
  BarChart3,
  Check,
  Cpu,
  Database,
  ShieldCheck,
} from "lucide-react";
import { BrandMark } from "@/components/brand-mark";
import { PLAN_META, STUDY_TYPE_META } from "@/lib/product-catalog";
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
    navWorkspace: string;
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
    navDemo: "Baseline Study",
    navWorkspace: "Workspace",
    navStart: "New Experiment",
    eyebrow: "Master's Thesis Research Prototype · Thailand NSO (77 Provinces)",
    heroTitle1: "Thailand Digital Market Twin &",
    heroTitle2: "Discrete-Choice Simulation",
    heroDesc:
      "A macro-calibrated synthetic population and Multinomial Logit (MNL) simulation framework grounded in National Statistical Office (NSO) of Thailand 77-province demographic and household income distributions, paired with prior-predictive Monte Carlo estimation and bounded LLM weak-signal extraction.",
    ctaDemo: "Inspect Baseline Case Study",
    ctaStart: "Design New Experiment",
    ctaMethod: "Methodology & Lineage",
    bullets: [
      "Thailand NSO 77-province demographic & income margins",
      "Multinomial Logit (MNL) utility & outside-option competition",
      "Prior-predictive Monte Carlo intervals (P10–P90)",
      "Orthogonal calibration vs. empirical validation disclosure",
    ],
    metrics: [
      { value: "77 Provinces", label: "Thailand NSO ADM1 demographic & household income margins" },
      { value: "N = 300,000", label: "Stratified synthetic consumer population base" },
      { value: "MNL + MC", label: "Random-utility choice equations & P10–P90 intervals" },
      { value: "Dual-Scope", label: "Explicit macro calibration vs. local transaction validation status" },
    ],
    workflowEyebrow: "Experimental Architecture",
    workflowTitle: "Three-Stage Econometric & Weak-Signal Pipeline",
    workflow: [
      {
        title: "1. Parameterize Choice Set & Context",
        text: "Specify product attributes, THB price tiers, competitor alternatives, or spatial coordinates aligned with Thailand NSO 77-province household income strata.",
      },
      {
        title: "2. Bounded Qualitative Signal Extraction",
        text: "Configure a Google Gemini API credential in the browser session to extract structured consumer drivers, barriers, and grounded public product metadata without overriding econometric identification.",
      },
      {
        title: "3. MNL Utility & Monte Carlo Estimation",
        text: "Evaluate focal, competitor, and no-purchase utilities across up to 220 Monte Carlo draws, producing demand elasticity curves, regional maps, and auditable model lineage.",
      },
    ],
    scenariosEyebrow: "Experimental Domains",
    scenariosTitle: "Six Thailand Consumer & Spatial Choice Modules",
    scenariosDesc:
      "Structured discrete-choice specifications spanning product concept testing, price elasticity, retail/dining venue viability, multi-district site comparison, communication stimuli, and service capacity.",
    scalesEyebrow: "Sampling Configurations",
    scalesTitle: "Stratified Synthetic Cohort Scales",
    scalesDesc:
      "Select the synthetic sample size and Monte Carlo draw depth appropriate for exploratory pilot checks, elasticity curve estimation, or full 77-province thesis experiments.",
    roundsLabel: {
      PREVIEW: "N = 100 · 40 MC Draws",
      STANDARD: "N = 5,000 · 80 MC Draws",
      BASIC_DECISION: "N = 20,000 · 140 MC Draws",
      PROFESSIONAL: "N = 300,000 · 220 MC Draws",
    },
    boundaryTitle: "Methodological Boundaries & Empirical Honesty",
    boundaryDesc:
      "Every generated report separates official macro-statistical calibration from localized behavioral priors so simulated prior predictions are never conflated with realized transaction microdata.",
    boundaryItems: [
      "Macro Demographics & Income: Calibrated to public Thailand NSO 77-province releases",
      "Econometric Core: Choice shares derive from MNL utility over focal, competitor, and outside options",
      "Strict LLM Isolation: Qualitative LLM signals remain bounded weak covariates (zero weight if omitted)",
      "Reproducible Provenance: Full dataset SHA-256 hashes, run IDs, and dual-scope disclosures",
    ],
    footerMethod: "Methodology",
    footerDemo: "Baseline Study",
    footerStart: "Workspace",
  },
  th: {
    navMethod: "ระเบียบวิธีวิจัย",
    navDemo: "กรณีศึกษาอ้างอิง",
    navWorkspace: "พื้นที่ทดลอง",
    navStart: "สร้างการทดลอง",
    eyebrow: "ต้นแบบงานวิจัยระดับปริญญาโท · ข้อมูลสถิติมหภาคประเทศไทย (NSO 77 จังหวัด)",
    heroTitle1: "ระบบฝาแฝดตลาดดิจิทัลไทยและ",
    heroTitle2: "แบบจำลองการเลือกเชิงไม่ต่อเนื่อง (MNL)",
    heroDesc:
      "กรอบการจำลองประชากรผู้บริโภคสังเคราะห์และสมการเศรษฐมิติ Multinomial Logit (MNL) ที่ปรับเทียบกับโครงสร้างประชากรและรายได้ครัวเรือนทั้ง 77 จังหวัดจากสำนักงานสถิติแห่งชาติ (NSO) ร่วมกับการจำลองความไม่แน่นอนแบบ Monte Carlo และการสกัดสัญญาณเชิงคุณภาพอย่างมีขอบเขต",
    ctaDemo: "ดูรายงานกรณีศึกษาอ้างอิง",
    ctaStart: "ออกแบบการทดลองใหม่",
    ctaMethod: "ระเบียบวิธีวิจัยและแหล่งข้อมูล",
    bullets: [
      "ปรับเทียบโครงสร้างประชากรและรายได้ครัวเรือน 77 จังหวัดจาก NSO ไทย",
      "สมการอรรถประโยชน์ Multinomial Logit (MNL) พร้อมทางเลือกไม่ซื้อ",
      "การประมาณค่าช่วงความไม่แน่นอน P10–P90 ด้วยวิธี Monte Carlo",
      "เปิดเผยขอบเขตการปรับเทียบและการตรวจสอบความตรงเชิงประจักษ์แยกสองมิติ",
    ],
    metrics: [
      { value: "77 จังหวัด", label: "ข้อมูลมหภาคระดับจังหวัดจากสำนักงานสถิติแห่งชาติ (NSO)" },
      { value: "N = 300,000", label: "ฐานประชากรผู้บริโภคสังเคราะห์แบบแบ่งชั้นภูมิ" },
      { value: "MNL + MC", label: "แบบจำลองอรรถประโยชน์และการสุ่มความไม่แน่นอน P10–P90" },
      { value: "Dual-Scope", label: "แยกสถานะการปรับเทียบข้อมูลมหภาคออกจากข้อมูลธุรกรรมจริง" },
    ],
    workflowEyebrow: "สถาปัตยกรรมการทดลอง",
    workflowTitle: "กระบวนการประมวลผลเชิงเศรษฐมิติและสัญญาณเชิงคุณภาพ 3 ขั้นตอน",
    workflow: [
      {
        title: "1. กำหนดชุดทางเลือกและตัวแปรบริบท",
        text: "ระบุคุณลักษณะสินค้า ระดับราคา (บาท) คู่แข่งในตลาด หรือพิกัดพื้นที่เป้าหมาย เพื่อเชื่อมโยงกับชั้นรายได้ครัวเรือน 77 จังหวัดของไทย",
      },
      {
        title: "2. สกัดสัญญาณเชิงคุณภาพด้วยโมเดลภาษา",
        text: "กำหนดคีย์เชื่อมต่อ Google Gemini API ในเซสชันของเบราว์เซอร์เพื่อสกัดปัจจัยจูงใจ อุปสรรค และข้อมูลสินค้าสาธารณะ โดยไม่เข้าแทนที่สมการเศรษฐมิติหลัก",
      },
      {
        title: "3. คำนวณอรรถประโยชน์ MNL และ Monte Carlo",
        text: "ประเมินความน่าจะเป็นในการเลือกซื้อ เส้นความยืดหยุ่นต่อราคา การกระจายตัวรายภูมิภาค และรายงานแหล่งที่มาของข้อมูลที่ตรวจสอบย้อนกลับได้",
      },
    ],
    scenariosEyebrow: "ขอบเขตการทดลอง",
    scenariosTitle: "6 โมดูลแบบจำลองการตัดสินใจของผู้บริโภคและพื้นที่ในประเทศไทย",
    scenariosDesc:
      "รองรับการทดสอบแนวคิดสินค้า ความยืดหยุ่นราคาและค่า WTP ศักยภาพหน้าร้าน การเปรียบเทียบทำเลหลายย่าน การทดสอบสื่อการสื่อสาร และความจุการให้บริการ",
    scalesEyebrow: "การตั้งค่าขนาดกลุ่มตัวอย่าง",
    scalesTitle: "ระดับขนาดประชากรสังเคราะห์แบบแบ่งชั้นภูมิ",
    scalesDesc:
      "เลือกระดับจำนวนประชากรสังเคราะห์และจำนวนรอบการสุ่ม Monte Carlo ให้เหมาะสมกับการตรวจสอบเบื้องต้น การวิเคราะห์ความยืดหยุ่น หรือการทดลองเต็มรูปแบบสำหรับวิทยานิพนธ์",
    roundsLabel: {
      PREVIEW: "N = 100 · 40 รอบ MC",
      STANDARD: "N = 5,000 · 80 รอบ MC",
      BASIC_DECISION: "N = 20,000 · 140 รอบ MC",
      PROFESSIONAL: "N = 300,000 · 220 รอบ MC",
    },
    boundaryTitle: "ขอบเขตระเบียบวิธีวิจัยและความโปร่งใสทางวิชาการ",
    boundaryDesc:
      "รายงานทุกฉบับแยกแยะอย่างเคร่งครัดระหว่างข้อมูลประชากรมหภาคจากสถิติทางการ กับพารามิเตอร์พฤติกรรมตั้งต้น เพื่อป้องกันการกล่าวอ้างเกินขอบเขตข้อมูลเชิงประจักษ์",
    boundaryItems: [
      "ประชากรและรายได้: ปรับเทียบกับข้อมูลสถิติสาธารณะ 77 จังหวัดของ NSO ประเทศไทย",
      "แกนหลักเชิงปริมาณ: คำนวณสัดส่วนการเลือกซื้อด้วยสมการ MNL ระหว่างสินค้าเป้าหมาย คู่แข่ง และทางเลือกไม่ซื้อ",
      "การจำกัดบทบาท LLM: สัญญาณจาก AI เป็นเพียงตัวแปรเสริมที่มีขอบเขตชัดเจน (มีน้ำหนักเป็นศูนย์หากไม่เปิดใช้งาน)",
      "ความสามารถในการทำซ้ำ: บันทึกรหัสการรัน ค่าแฮช SHA-256 ของชุดข้อมูล และสถานะการตรวจสอบครบถ้วน",
    ],
    footerMethod: "ระเบียบวิธีวิจัย",
    footerDemo: "กรณีศึกษาอ้างอิง",
    footerStart: "พื้นที่ทดลอง",
  },
  zh: {
    navMethod: "模型方法论",
    navDemo: "基线对照案例",
    navWorkspace: "实验工作区",
    navStart: "新建仿真实验",
    eyebrow: "Master's Thesis Research Prototype · 泰国国家统计局（NSO）77 府宏观校准",
    heroTitle1: "泰国数字市场孪生与",
    heroTitle2: "离散选择仿真研究系统",
    heroDesc:
      "面向泰国消费市场研究的合成人口与多项式离散选择（Multinomial Logit, MNL）实验系统。基于泰国国家统计局（NSO）全泰 77 府公开人口与家庭收入分布构建 30 万分层合成样本，结合蒙特卡洛先验预测区间与受限大语言模型弱信号提取。",
    ctaDemo: "查看基线对照实验报告",
    ctaStart: "配置新仿真实验",
    ctaMethod: "阅读方法论与数据口径",
    bullets: [
      "泰国国家统计局（NSO）77 府人口与家庭收入分布校准",
      "包含被测商品、竞品集与外部不购买项的 MNL 效用模型",
      "先验预测蒙特卡洛不确定性区间估计（P10–P90）",
      "校准范围（Calibration）与实证验证（Validation）正交双层披露",
    ],
    metrics: [
      { value: "77 府", label: "泰国 NSO 省级人口结构与家庭收支宏观覆盖" },
      { value: "N = 300,000", label: "分层加权合成消费者基准人口库" },
      { value: "MNL + MC", label: "随机效用离散选择方程与 P10–P90 预测区间" },
      { value: "Dual-Scope", label: "宏观人口校准与局部行为先验状态严格分离披露" },
    ],
    workflowEyebrow: "实验计算架构",
    workflowTitle: "计量离散选择与受限弱信号三阶段流水线",
    workflow: [
      {
        title: "1. 设定选择集与研究变量",
        text: "定义被测商品属性、假设价格自变量、对标竞品或地理商圈坐标，引擎自动对齐泰国 NSO 77 府家庭收入分位结构。",
      },
      {
        title: "2. 受限定性弱信号提取",
        text: "在浏览器实验会话中配置 Google Gemini API 密钥，用于提取结构化购买驱动力、阻力及公开商品页面元数据，绝不越界替代底层效用方程。",
      },
      {
        title: "3. MNL 效用求解与蒙特卡洛抽样",
        text: "在最高 220 轮蒙特卡洛参数扰动下计算选择概率、价格响应弹性曲线、区域分布图及可复现数据血缘报告。",
      },
    ],
    scenariosEyebrow: "实验模块",
    scenariosTitle: "6 类泰国消费者选择与空间评估模块",
    scenariosDesc:
      "涵盖产品概念验证、定价与边际支付意愿（WTP）、线下业态评估、多商圈步行等时圈比较、传播刺激测试及服务容量仿真。",
    scalesEyebrow: "抽样规模配置",
    scalesTitle: "多级分层合成样本组规格",
    scalesDesc:
      "支持从快速变量结构校验（N = 100）到全泰 77 府加权宏观孪生推演（N = 300,000）的 4 种实验抽样深度。",
    roundsLabel: {
      PREVIEW: "N = 100 · 40 轮蒙特卡洛",
      STANDARD: "N = 5,000 · 80 轮蒙特卡洛",
      BASIC_DECISION: "N = 20,000 · 140 轮蒙特卡洛",
      PROFESSIONAL: "N = 300,000 · 220 轮蒙特卡洛",
    },
    boundaryTitle: "方法论边界与学术实证规范",
    boundaryDesc:
      "系统在每份输出报告中严格区分官方宏观统计校准维度与尚未经私有交易流水拟合的专家先验系数，杜绝过度实证宣称。",
    boundaryItems: [
      "宏观人口与收入：对齐泰国国家统计局（NSO）77 府公开人口与家庭收入分位统计",
      "计量经济学核心：转化概率由被测商品、竞品与不购买项的 MNL 效用方程解析导出",
      "LLM 信号严格受限：大语言模型仅输出结构化弱协变量（未启用时定量权重严格为 0）",
      "完整可复现血缘：记录数据源 SHA-256 摘要、模型版本快照与双层范围声明",
    ],
    footerMethod: "方法论",
    footerDemo: "基线案例",
    footerStart: "实验工作区",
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
            <Link href="/methodology" className="hidden md:inline-flex btn-research-ghost">
              {t.navMethod}
            </Link>
            <Link href="/dashboard" className="hidden lg:inline-flex btn-research-ghost">
              {t.navWorkspace}
            </Link>
            <Link href="/demo/pet-water" className="hidden sm:inline-flex btn-research-secondary">
              {t.navDemo}
            </Link>
            <Link
              href="/studies/new?type=PRODUCT_VALIDATION"
              className="btn-research-primary"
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
                <Link href="/studies/new?type=PRODUCT_VALIDATION" className="btn-research-primary">
                  {t.ctaStart} <ArrowRight size={14} />
                </Link>
                <Link href="/demo/pet-water" className="btn-research-secondary">
                  {t.ctaDemo}
                </Link>
                <Link href="/methodology" className="btn-research-ghost">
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
              {[Database, Cpu, BarChart3].map((Icon, index) => (
                <div key={t.workflow[index].title} className="surface-card p-6">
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
                    className="surface-card p-5 group"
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
                  const meta = PLAN_META[code];
                  return (
                    <div key={code} className="surface-card p-6">
                      <span className="eyebrow">{meta.scenarios} {locale === "en" ? "Scenarios" : locale === "th" ? "ทางเลือกจำลอง" : "组对照情景"}</span>
                      <div className="text-lg font-semibold text-white mt-3">
                        {loc.label}
                      </div>
                      <p className="text-xs font-mono text-blue-300 mt-1">
                        {t.roundsLabel[code]}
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
            <div className="surface-card p-7 sm:p-10 grid grid-cols-1 lg:grid-cols-2 gap-10">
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
              <Link href="/dashboard">{t.footerStart}</Link>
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
