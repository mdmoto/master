"use client";

import Link from "next/link";
import { LanguageSwitcher, Locale, useLocale } from "@/lib/i18n";

const METHOD_COPY: Record<
  Locale,
  {
    back: string;
    title: string;
    sections: { title: string; body: string }[];
  }
> = {
  en: {
    back: "← Back to Home",
    title: "System Architecture, Data Calibration & Empirical Boundaries",
    sections: [
      {
        title: "1. Research Objective (Master's Thesis Prototype)",
        body: "Provides a reproducible decision-simulation sandbox for Thailand consumer markets. By digitizing demographic strata, household income distributions, and competitive choice sets, researchers can evaluate product-market fit, pricing elasticity, and site viability prior to capital commitment.",
      },
      {
        title: "2. 300,000 Synthetic Consumer Population (Thailand NSO)",
        body: "Grounded in Thailand National Statistical Office (NSO) public macro aggregates across all 77 provinces, the population model synthesizes 300,000 representative agents characterized by age, income tier (LOW to LUXURY), regional expenditure multipliers, and behavioral traits.",
      },
      {
        title: "3. Multinomial Logit (MNL) Discrete-Choice Model",
        body: "Unlike pure text generation from LLMs, conversion probabilities are computed via an econometric Multinomial Logit choice model over focal product, named competitors, and an explicit outside ('no-purchase') option, paired with Monte Carlo uncertainty draws (P10–P90).",
      },
      {
        title: "4. Bounded LLM Weak Signals (BYOK)",
        body: "Researchers supply their own Gemini API Key (Bring Your Own Key). The LLM is strictly bounded to structured qualitative barrier/driver extraction and never fabricates purchase rates or replaces the underlying MNL utility math.",
      },
      {
        title: "5. Dual-Scope Transparency (Calibration vs Validation)",
        body: "Every simulation output explicitly separates macro demographic calibration (official NSO aggregates) from localized expert choice priors (unvalidated against private merchant transaction logs), ensuring rigorous academic honesty.",
      },
    ],
  },
  th: {
    back: "← กลับสู่หน้าแรก",
    title: "สถาปัตยกรรมแบบจำลอง แหล่งข้อมูล และขอบเขตความน่าเชื่อถือ",
    sections: [
      {
        title: "1. วัตถุประสงค์ของงานวิจัย (ต้นแบบวิทยานิพนธ์ปริญญาโท)",
        body: "พัฒนาระบบจำลองการตัดสินใจสำหรับตลาดผู้บริโภคในประเทศไทย โดยแปลงข้อมูลประชากร รายได้ครัวเรือน และโครงสร้างการแข่งขันให้เป็นแบบจำลองเชิงปริมาณ เพื่อทดสอบความเหมาะสมของสินค้า ความยืดหยุ่นต่อราคา และศักยภาพทำเลก่อนลงทุนจริง",
      },
      {
        title: "2. ประชากรสังเคราะห์ 300,000 ราย (ข้อมูล NSO ประเทศไทย)",
        body: "อ้างอิงจากข้อมูลสถิติมหภาคสาธารณะทั้ง 77 จังหวัดของสำนักงานสถิติแห่งชาติ (NSO) เพื่อสร้างตัวแทนผู้บริโภค 300,000 ราย ที่มีช่วงอายุ ระดับรายได้ครัวเรือน (LOW ถึง LUXURY) และตัวคูณรายจ่ายระดับภูมิภาคตามจริง",
      },
      {
        title: "3. แบบจำลองการเลือกเชิงไม่ต่อเนื่อง (Multinomial Logit, MNL)",
        body: "การคำนวณอัตราการซื้อไม่ได้เกิดจากการเดาข้อความของ AI แต่คำนวณด้วยสมการเศรษฐมิติ MNL เปรียบเทียบระหว่างสินค้าเป้าหมาย คู่แข่ง และทางเลือกไม่ซื้อ ร่วมกับการสุ่มแบบ Monte Carlo เพื่อสร้างช่วงคาดการณ์ P10–P90",
      },
      {
        title: "4. การใช้ LLM อย่างมีขอบเขต (BYOK)",
        body: "ผู้วิจัยกรอก Gemini API Key ของตนเองก่อนเริ่มการทดลอง โดยโมเดลภาษาขนาดใหญ่จะทำหน้าที่เพียงสกัดสัญญาณเชิงคุณภาพและอุปสรรคในการซื้อเท่านั้น ไม่สามารถแก้ไขหรือสร้างตัวเลขความน่าจะเป็นขึ้นมาเองได้",
      },
      {
        title: "5. ความโปร่งใสสองมิติ (Calibration vs Validation Scope)",
        body: "รายงานผลทุกฉบับจะแยกแยะชัดเจนระหว่างส่วนที่ปรับเทียบจากสถิติระดับชาติ (NSO) กับค่าพารามิเตอร์ตั้งต้นที่ยังไม่ได้สอบเทียบกับข้อมูลธุรกรรมจริงของร้านค้า เพื่อให้เป็นไปตามมาตรฐานจริยธรรมทางวิชาการ",
      },
    ],
  },
  zh: {
    back: "← 返回首页",
    title: "算法架构、数据源与决策可靠度保障",
    sections: [
      {
        title: "1. 研究设计初衷（硕士开题原型）",
        body: "为泰国消费市场研究提供可复现的数字化推演沙盘。通过将人口结构、家庭收入分布与竞品选择集数字化，帮助研究者在实际投入前评估产品匹配度、价格弹性与商圈选址可行性。",
      },
      {
        title: "2. 什么是 30 万数字孪生消费者（泰国 NSO）",
        body: "系统基于泰国国家统计局（NSO）全泰 77 府公开宏观快照与收入分层，构建 30 万具备年龄、收入层级（LOW 至 LUXURY）、区域支出乘数与行为偏好的合成消费个体。",
      },
      {
        title: "3. 多项式离散选择模型（MNL）与蒙特卡洛区间",
        body: "区别于大模型的纯文本生成，系统采用计量经济学 Multinomial Logit（MNL）算法，在“焦点方案、竞品方案、放弃购买”三方博弈中计算效用与转化概率，并输出 P10–P90 先验预测区间。",
      },
      {
        title: "4. 受限 LLM 弱信号与 BYOK 准入",
        body: "研究者需自备 Gemini API Key（BYOK）。大语言模型仅用于生成受限的结构化定性买点与阻力信号，绝不替代底层计量经济学计算。",
      },
      {
        title: "5. 校准范围与实证验证双层声明",
        body: "每份报告均显式区分“官方 NSO 宏观人口校准”与“尚未经私有交易流水拟合的本地专家先验”，保证学术研究的严谨性与边界诚实。",
      },
    ],
  },
};

export default function MethodologyPage() {
  const { locale } = useLocale();
  const t = METHOD_COPY[locale];

  return (
    <main className="min-h-screen bg-base">
      <div className="max-w-3xl mx-auto px-5 py-16">
        <div className="flex items-center justify-between">
          <Link href="/" className="text-xs text-neutral-400 hover:text-white">
            {t.back}
          </Link>
          <LanguageSwitcher />
        </div>
        <h1 className="text-3xl font-semibold text-white mt-8 mb-10">{t.title}</h1>
        <div className="space-y-8">
          {t.sections.map(s => (
            <section key={s.title}>
              <h2 className="text-base font-semibold text-white">{s.title}</h2>
              <p className="text-sm text-neutral-400 leading-7 mt-2">{s.body}</p>
            </section>
          ))}
        </div>
      </div>
    </main>
  );
}
