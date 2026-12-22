"use client";

import React, { createContext, useContext, useEffect, useState } from "react";

export type Locale = "en" | "th" | "zh";

const STORAGE_KEY = "tmt_academic_locale";

interface LocaleContextValue {
  locale: Locale;
  setLocale: (loc: Locale) => void;
}

const LocaleContext = createContext<LocaleContextValue>({
  locale: "en",
  setLocale: () => {},
});

export function LocaleProvider({ children }: { children: React.ReactNode }) {
  const [locale, setLocaleState] = useState<Locale>("en");

  useEffect(() => {
    try {
      const saved = window.localStorage.getItem(STORAGE_KEY) as Locale | null;
      if (saved === "en" || saved === "th" || saved === "zh") {
        setLocaleState(saved);
      }
    } catch {
      // ignore storage errors
    }
  }, []);

  const setLocale = (loc: Locale) => {
    setLocaleState(loc);
    try {
      window.localStorage.setItem(STORAGE_KEY, loc);
    } catch {
      // ignore storage errors
    }
  };

  return (
    <LocaleContext.Provider value={{ locale, setLocale }}>
      {children}
    </LocaleContext.Provider>
  );
}

export function useLocale() {
  return useContext(LocaleContext);
}

export function LanguageSwitcher({ compact = false }: { compact?: boolean }) {
  const { locale, setLocale } = useLocale();
  const options: { code: Locale; label: string }[] = [
    { code: "en", label: "EN" },
    { code: "th", label: "ไทย" },
    { code: "zh", label: "中文" },
  ];

  return (
    <div
      className="inline-flex items-center rounded-lg border border-neutral-800 bg-neutral-950 p-0.5"
      role="group"
      aria-label="Language switcher"
    >
      {options.map(opt => {
        const active = locale === opt.code;
        return (
          <button
            key={opt.code}
            type="button"
            onClick={() => setLocale(opt.code)}
            className={
              active
                ? `rounded-md bg-blue-500/20 text-blue-200 border border-blue-400/30 font-medium transition-colors ${compact ? "px-2 py-0.5 text-[10px]" : "px-2.5 py-1 text-xs"}`
                : `rounded-md text-neutral-400 hover:text-white transition-colors ${compact ? "px-2 py-0.5 text-[10px]" : "px-2.5 py-1 text-xs"}`
            }
          >
            {opt.label}
          </button>
        );
      })}
    </div>
  );
}

export const TOPBAR_I18N: Record<
  string,
  Record<Locale, { title: string; newStudyBtn?: string }>
> = {
  dashboard: {
    en: { title: "Simulation Workspace", newStudyBtn: "New Experiment" },
    th: { title: "พื้นที่ทดลองงานวิจัย", newStudyBtn: "สร้างการทดลองใหม่" },
    zh: { title: "仿真实验台", newStudyBtn: "新建实验" },
  },
  studies: {
    en: { title: "Experiment Registry", newStudyBtn: "New Experiment" },
    th: { title: "ทะเบียนการทดลอง", newStudyBtn: "สร้างการทดลองใหม่" },
    zh: { title: "实验项目库", newStudyBtn: "新建实验" },
  },
  templates: {
    en: { title: "Experimental Scenario Presets" },
    th: { title: "ชุดรูปแบบจำลองมาตรฐาน" },
    zh: { title: "实验场景预设库" },
  },
  newStudy: {
    en: { title: "Experimental Design & Parameter Specification (Thailand NSO)" },
    th: { title: "การออกแบบการทดลองและกำหนดพารามิเตอร์ (ประเทศไทย NSO)" },
    zh: { title: "实验设计与先验参数配置（泰国 NSO 77 府口径）" },
  },
  demo: {
    en: { title: "Baseline Case Study · Thailand Smart Pet Water Fountain (N = 10,000)" },
    th: { title: "กรณีศึกษาอ้างอิง · น้ำพุสัตว์เลี้ยงอัจฉริยะในตลาดไทย (N = 10,000)" },
    zh: { title: "基线对照实验 · 泰国宠物智能饮水机离散选择分析（N = 10,000）" },
  },
  report: {
    en: { title: "Simulation Output & Empirical Lineage" },
    th: { title: "รายงานผลการจำลองและแหล่งที่มาของข้อมูล" },
    zh: { title: "仿真实验输出与数据血缘报告" },
  },
  run: {
    en: { title: "Simulation Execution Monitor" },
    th: { title: "สถานะการประมวลผลแบบจำลอง" },
    zh: { title: "仿真计算执行监控" },
  },
  studyView: {
    en: { title: "Experiment Specification" },
    th: { title: "รายละเอียดตัวแปรการทดลอง" },
    zh: { title: "实验参数与规格详情" },
  },
};

export const STUDY_TYPE_I18N: Record<
  string,
  Record<Locale, { label: string; desc: string }>
> = {
  PRODUCT_VALIDATION: {
    en: {
      label: "Product Concept Validation",
      desc: "Estimate segment-level prior purchase probabilities, funnel attrition, and competitor substitution.",
    },
    th: {
      label: "การทดสอบแนวคิดและศักยภาพสินค้า",
      desc: "ประเมินความน่าจะเป็นในการเลือกซื้อตามกลุ่มรายได้ การคัดกรองตามลำดับขั้น และการทดแทนคู่แข่ง",
    },
    zh: {
      label: "产品与概念验证",
      desc: "基于合成消费人群与离散选择模型，测算目标细分客群的先验购买概率与竞品替代弹性。",
    },
  },
  PRICING_STUDY: {
    en: {
      label: "Price Elasticity & WTP",
      desc: "Model demand response curves, implied willingness-to-pay (WTP), and revenue-margin trade-offs across price points.",
    },
    th: {
      label: "ความยืดหยุ่นต่อราคาและความเต็มใจจ่าย (WTP)",
      desc: "จำลองเส้นอุปสงค์ต่อราคา ความเต็มใจจ่ายส่วนเพิ่ม และความสมดุลระหว่างอัตราการซื้อกับดัชนีรายได้",
    },
    zh: {
      label: "定价与价格弹性",
      desc: "构建不同价格梯度下的需求响应曲线与边际支付意愿（WTP），评估转化概率与收益指数平衡点。",
    },
  },
  VENUE_STUDY: {
    en: {
      label: "Retail & Dining Venue Viability",
      desc: "Evaluate visit intention, hourly capacity utilization, and average check sensitivity using local catchment priors.",
    },
    th: {
      label: "การประเมินศักยภาพหน้าร้านและบริการ",
      desc: "วิเคราะห์แนวโน้มการเข้าใช้บริการ อัตราการใช้ความจุรายชั่วโมง และความอ่อนไหวต่อยอดใช้จ่ายต่อบิล",
    },
    zh: {
      label: "线下业态与门店评估",
      desc: "结合周边人口密度与路网可达性，评估餐饮、咖啡与零售点位的到店意向、容量占用与客单价弹性。",
    },
  },
  SITE_COMPARISON: {
    en: {
      label: "Spatial Site & Catchment Comparison",
      desc: "Compare candidate districts on walking-network resident population, POI density, and competitive saturation.",
    },
    th: {
      label: "การเปรียบเทียบทำเลและพื้นที่ให้บริการ",
      desc: "เปรียบเทียบประชากรในรัศมีเดินเท้า ความหนาแน่นของสถานที่สำคัญ และความอิ่มตัวของการแข่งขันในแต่ละย่าน",
    },
    zh: {
      label: "候选商圈与点位比较",
      desc: "对多个候选地址进行步行等时圈常住人口、周边设施特征与竞争饱和度的多指标比较。",
    },
  },
  CREATIVE_TEST: {
    en: {
      label: "Communication & Stimulus Testing",
      desc: "Evaluate comprehension, trust formation, and action propensity across visual, copy, and landing-page stimuli.",
    },
    th: {
      label: "การทดสอบสิ่งเร้าและสื่อการสื่อสาร",
      desc: "ประเมินระดับความเข้าใจ ความเชื่อมั่น และแนวโน้มการตัดสินใจจากภาพ ข้อความ และสคริปต์นำเสนอ",
    },
    zh: {
      label: "传播与信息刺激测试",
      desc: "评估不同视觉或文案刺激在注意、理解、信任建立与行动意向各漏斗阶段的结构化响应。",
    },
  },
  OPERATING_SCENARIO: {
    en: {
      label: "Service Capacity & Operating Scenarios",
      desc: "Simulate operating hours, seating capacity, and service duration effects on peak utilization and queue risk.",
    },
    th: {
      label: "แบบจำลองความจุและเวลาดำเนินงาน",
      desc: "จำลองผลกระทบของช่วงเวลาเปิดทำการ จำนวนที่นั่ง และระยะเวลาให้บริการต่อความเสี่ยงในการรอคิว",
    },
    zh: {
      label: "服务容量与经营情景",
      desc: "推演营业时段、服务容量、客单价设定与分时客流先验对峰值利用率及排队风险的影响。",
    },
  },
};

export const PLAN_I18N: Record<
  string,
  Record<Locale, { label: string; short: string; desc: string }>
> = {
  PREVIEW: {
    en: {
      label: "Pilot Cohort",
      short: "Pilot (N=100)",
      desc: "100 synthetic agents × 40 Monte Carlo draws for rapid schema verification and directional sanity checks.",
    },
    th: {
      label: "กลุ่มตัวอย่างนำร่อง (Pilot)",
      short: "Pilot (N=100)",
      desc: "ตัวแทนผู้บริโภคสังเคราะห์ 100 ราย × 40 รอบ Monte Carlo สำหรับตรวจสอบโครงสร้างตัวแปรเบื้องต้น",
    },
    zh: {
      label: "预检样本组 (Pilot)",
      short: "预检组 (N=100)",
      desc: "100 名合成样本 × 40 轮蒙特卡洛抽样，用于快速校验变量结构与效用方向。",
    },
  },
  STANDARD: {
    en: {
      label: "Standard Stratified Cohort",
      short: "Standard (N=5k)",
      desc: "5,000 stratified synthetic consumers × 80 Monte Carlo draws for price elasticity curves and segment decomposition.",
    },
    th: {
      label: "กลุ่มตัวอย่างแบบแบ่งชั้นมาตรฐาน",
      short: "Standard (N=5k)",
      desc: "ผู้บริโภคสังเคราะห์ 5,000 ราย × 80 รอบ Monte Carlo สำหรับวิเคราะห์เส้นความยืดหยุ่นราคาและกลุ่มย่อย",
    },
    zh: {
      label: "标准分层样本组 (Standard)",
      short: "标准组 (N=5k)",
      desc: "5,000 名分层合成样本 × 80 轮蒙特卡洛抽样，用于测算价格弹性曲线与细分人群响应。",
    },
  },
  BASIC_DECISION: {
    en: {
      label: "Extended Evaluation Cohort",
      short: "Extended (N=20k)",
      desc: "20,000 synthetic consumers × 140 Monte Carlo draws for multi-competitor substitution and attribute WTP analysis.",
    },
    th: {
      label: "กลุ่มตัวอย่างประเมินผลเชิงลึก",
      short: "Extended (N=20k)",
      desc: "ผู้บริโภคสังเคราะห์ 20,000 ราย × 140 รอบ Monte Carlo สำหรับจำลองการแข่งขันหลายทางเลือกและค่า WTP",
    },
    zh: {
      label: "扩展评估样本组 (Extended)",
      short: "扩展组 (N=20k)",
      desc: "20,000 名合成消费样本 × 140 轮蒙特卡洛抽样，支持多竞品替代博弈与属性边际支付意愿分析。",
    },
  },
  PROFESSIONAL: {
    en: {
      label: "Full Thailand Macro Twin",
      short: "Full Twin (N=300k)",
      desc: "300,000 Thailand NSO 77-province weighted synthetic consumers × 220 Monte Carlo draws with grounded public evidence audit.",
    },
    th: {
      label: "ประชากรจำลองมหภาคเต็มรูปแบบ",
      short: "Full Twin (N=300k)",
      desc: "ประชากรสังเคราะห์ 300,000 ราย ถ่วงน้ำหนักตามข้อมูล NSO ทั้ง 77 จังหวัด × 220 รอบ Monte Carlo พร้อมการสังเคราะห์หลักฐานสาธารณะ",
    },
    zh: {
      label: "全量宏观孪生组 (Full Macro Twin)",
      short: "全量组 (N=300k)",
      desc: "300,000 名泰国 NSO 77 府加权合成消费人群 × 220 轮蒙特卡洛抽样，包含完整公开证据检索与血缘审计。",
    },
  },
};
