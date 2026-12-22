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
        body: "Provides a reproducible discrete-choice simulation framework for Thailand consumer markets. By combining official macro-demographic margins, household income distributions, and structured competitive choice sets, researchers can evaluate product concepts, price elasticity, and spatial venue viability.",
      },
      {
        title: "2. 300,000 Synthetic Consumer Population (Thailand NSO)",
        body: "Grounded in public macro aggregates released by the National Statistical Office (NSO) of Thailand across all 77 provinces, the population generator synthesizes 300,000 representative agents characterized by age, household income tier (LOW to LUXURY), regional expenditure multipliers, and category eligibility priors.",
      },
      {
        title: "3. Multinomial Logit (MNL) & Prior-Predictive Monte Carlo",
        body: "Rather than averaging free-text LLM completions into synthetic survey counts, choice probabilities are computed via an econometric Multinomial Logit utility model over the focal option, named competitors, and an explicit outside ('no-purchase') option, paired with Monte Carlo parameter draws (P10–P90).",
      },
      {
        title: "4. Bounded Qualitative Weak-Signal Extraction",
        body: "During interactive runs, researchers supply a Google Gemini API credential in the browser session. The LLM is strictly confined to structured qualitative driver/barrier extraction and grounded public evidence reading, never overriding the underlying MNL utility identification.",
      },
      {
        title: "5. Orthogonal Dual-Scope Disclosure (Calibration vs. Validation)",
        body: "Every output explicitly separates calibration_scope (official Thailand NSO macro demographics + localized expert choice priors) from validation_scope (parameters not yet fitted against private transaction microdata), maintaining strict empirical transparency.",
      },
    ],
  },
  th: {
    back: "← กลับสู่หน้าแรก",
    title: "สถาปัตยกรรมแบบจำลอง การปรับเทียบข้อมูล และขอบเขตเชิงประจักษ์",
    sections: [
      {
        title: "1. วัตถุประสงค์ของงานวิจัย (ต้นแบบวิทยานิพนธ์ปริญญาโท)",
        body: "พัฒนากรอบการจำลองการตัดสินใจเลือกของผู้บริโภคในประเทศไทยที่สามารถทำซ้ำและตรวจสอบย้อนกลับได้ โดยผสานโครงสร้างประชากรมหภาค การกระจายรายได้ครัวเรือน และชุดทางเลือกการแข่งขัน เพื่อวิเคราะห์แนวคิดสินค้า ความยืดหยุ่นต่อราคา และศักยภาพเชิงพื้นที่",
      },
      {
        title: "2. ประชากรสังเคราะห์ 300,000 ราย (ข้อมูล NSO ประเทศไทย 77 จังหวัด)",
        body: "อ้างอิงจากข้อมูลสถิติมหภาคสาธารณะทั้ง 77 จังหวัดของสำนักงานสถิติแห่งชาติ (NSO) เพื่อสังเคราะห์ตัวแทนผู้บริโภค 300,000 ราย ที่ประกอบด้วยช่วงอายุ ระดับรายได้ครัวเรือน (LOW ถึง LUXURY) และตัวคูณรายจ่ายระดับภูมิภาค",
      },
      {
        title: "3. สมการเศรษฐมิติ Multinomial Logit (MNL) และ Monte Carlo",
        body: "ความน่าจะเป็นในการเลือกซื้อคำนวณด้วยสมการอรรถประโยชน์ MNL เปรียบเทียบระหว่างทางเลือกเป้าหมาย คู่แข่ง และทางเลือกไม่ซื้อ (Outside Option) ร่วมกับการสุ่มความไม่แน่นอนแบบ Monte Carlo เพื่อประมาณช่วงคาดการณ์ P10–P90 โดยไม่ใช้การเฉลี่ยคำตอบข้อความจาก AI",
      },
      {
        title: "4. การสกัดสัญญาณเชิงคุณภาพอย่างมีขอบเขต",
        body: "ในการประมวลผลเชิงโต้ตอบ ผู้วิจัยกำหนดคีย์เชื่อมต่อ Google Gemini API ในเบราว์เซอร์เพื่อใช้สกัดปัจจัยขับเคลื่อน อุปสรรคเชิงคุณภาพ และอ่านข้อมูลสินค้าสาธารณะเท่านั้น โดยไม่สามารถแก้ไขสมการอรรถประโยชน์เชิงปริมาณได้",
      },
      {
        title: "5. การเปิดเผยขอบเขตสองมิติ (Calibration vs. Validation Scope)",
        body: "รายงานผลทุกฉบับแยกสถานะการปรับเทียบข้อมูลมหภาคจากสถิติทางการ (NSO) ออกจากพารามิเตอร์พฤติกรรมตั้งต้นที่ยังไม่ได้สอบเทียบกับข้อมูลธุรกรรมระดับจุลภาคของร้านค้า เพื่อรักษามาตรฐานความซื่อสัตย์ทางวิชาการ",
      },
    ],
  },
  zh: {
    back: "← 返回首页",
    title: "模型架构、数据校准口径与实证边界声明",
    sections: [
      {
        title: "1. 研究设计目标（硕士课题原型）",
        body: "构建面向泰国消费市场的可复现离散选择仿真实验框架。通过整合官方宏观人口分布、家庭收入分层与结构化竞品选择集，对产品概念、价格弹性及空间选址进行先验定量评估。",
      },
      {
        title: "2. 30 万分层合成消费人群（泰国 NSO 77 府）",
        body: "基于泰国国家统计局（NSO）全泰 77 府公开人口、户均规模与家庭收支统计快照，合成 300,000 名具备年龄分层、收入等级（LOW 至 LUXURY）、区域支出乘数及品类资格先验的代表性个体。",
      },
      {
        title: "3. 多项式离散选择模型（MNL）与蒙特卡洛区间",
        body: "严格区别于大语言模型的自由文本角色扮演投票，系统采用计量经济学 Multinomial Logit（MNL）随机效用框架，在被测目标商品、具名竞品与不购买外部项（Outside Option）之间计算选择概率，并通过蒙特卡洛抽样输出 P10–P90 先验预测区间。",
      },
      {
        title: "4. 受限定性弱信号提取机制",
        body: "交互式实验在浏览器会话中使用研究者配置的 Google Gemini API 密钥调用推理接口。大语言模型被严格限制于定性驱动/阻力归纳与公开网页元数据提取，绝不替代底层计量参数识别。",
      },
      {
        title: "5. 校准范围与实证验证正交双层声明",
        body: "每份实验报告均独立输出 calibration_scope（泰国 NSO 宏观人口校准 + 本地化专家选择先验）与 validation_scope（尚未经私有微观交易流水拟合验证），确保学术表述的严谨与透明。",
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
