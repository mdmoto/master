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

export const STUDY_TYPE_I18N: Record<
  string,
  Record<Locale, { label: string; desc: string }>
> = {
  PRODUCT_VALIDATION: {
    en: {
      label: "Product Validation",
      desc: "Estimate target segment purchase probability and competitor substitution before production.",
    },
    th: {
      label: "การทดสอบศักยภาพสินค้า",
      desc: "ประเมินอัตราการตัดสินใจซื้อของกลุ่มเป้าหมายและการทดแทนคู่แข่งก่อนลงทุนผลิตจริง",
    },
    zh: {
      label: "消费品验证",
      desc: "新品能爆吗？投产前精准测算目标客群买单率与竞品替代率。",
    },
  },
  PRICING_STUDY: {
    en: {
      label: "Pricing & Elasticity",
      desc: "Identify the optimal balance between conversion rate and gross margin across price tiers.",
    },
    th: {
      label: "การกำหนดราคาและความยืดหยุ่น",
      desc: "ค้นหาจุดสมดุลระหว่างอัตราการซื้อและกำไรขั้นต้นในแต่ละระดับราคา",
    },
    zh: {
      label: "消费品定价",
      desc: "卖多贵最赚钱？寻找高转化与高毛利的黄金交叉点。",
    },
  },
  VENUE_STUDY: {
    en: {
      label: "Offline Venue Validation",
      desc: "Evaluate visit intention, table turnover, and average check ceiling for cafes, dining, and retail.",
    },
    th: {
      label: "การประเมินหน้าร้านและบริการ",
      desc: "ประเมินโอกาสการเข้าร้าน อัตราการหมุนเวียน และเพดานการใช้จ่ายต่อบิลสำหรับร้านอาหารและคาเฟ่",
    },
    zh: {
      label: "线下门店验证",
      desc: "评估餐厅、咖啡馆、酒吧和零售门店的到店意向、翻台率与客单价上限。",
    },
  },
  SITE_COMPARISON: {
    en: {
      label: "Site & District Comparison",
      desc: "Compare candidate locations on foot-traffic reach, travel friction, and local competition.",
    },
    th: {
      label: "การเปรียบเทียบทำเลที่ตั้ง",
      desc: "เปรียบเทียบศักยภาพทำเล ระยะทางเข้าถึง และความหนาแน่นของคู่แข่งในพื้นที่เป้าหมาย",
    },
    zh: {
      label: "商圈与选址比较",
      desc: "对比候选点位的流量穿透力、出行阻力、竞争强度与选址优劣。",
    },
  },
  CREATIVE_TEST: {
    en: {
      label: "Ad & Creative Testing",
      desc: "Compare ad visuals, copy, video scripts, and landing pages on comprehension and purchase intent.",
    },
    th: {
      label: "การทดสอบสื่อโฆษณา",
      desc: "เปรียบเทียบความเข้าใจและแนวโน้มการตัดสินใจซื้อจากภาพ ข้อความ และสคริปต์โฆษณา",
    },
    zh: {
      label: "广告与素材测试",
      desc: "比较广告图片、文案、视频脚本或落地页的理解力与行动购买倾向。",
    },
  },
  OPERATING_SCENARIO: {
    en: {
      label: "Operating Scenarios",
      desc: "Simulate operating hours, capacity, promotions, and average ticket impact on profitability.",
    },
    th: {
      label: "แบบจำลองการดำเนินงานร้าน",
      desc: "จำลองผลกระทบของเวลาเปิด-ปิด ความจุร้าน โปรโมชั่น และยอดใช้จ่ายต่อหัว",
    },
    zh: {
      label: "门店经营情景",
      desc: "推演营业时间、容量、促销活动与客单价对最终盈利的影响。",
    },
  },
};

export const PLAN_I18N: Record<
  string,
  Record<Locale, { label: string; desc: string }>
> = {
  PREVIEW: {
    en: {
      label: "Baseline Pilot",
      desc: "100 synthetic agents to quickly verify input schema and directional utility.",
    },
    th: {
      label: "การทดสอบนำร่อง (Pilot)",
      desc: "กลุ่มตัวอย่างสังเคราะห์ 100 ราย เพื่อตรวจสอบโครงสร้างข้อมูลและทิศทางเบื้องต้น",
    },
    zh: {
      label: "方向预检 (Pilot)",
      desc: "100 名合成样本，快速校验产品逻辑与研究方向。",
    },
  },
  STANDARD: {
    en: {
      label: "Standard Cohort",
      desc: "5,000 synthetic consumers for price elasticity curves and core driver analysis.",
    },
    th: {
      label: "กลุ่มตัวอย่างมาตรฐาน",
      desc: "ผู้บริโภคสังเคราะห์ 5,000 ราย สำหรับวิเคราะห์ความยืดหยุ่นต่อราคาและปัจจัยหลัก",
    },
    zh: {
      label: "标准分层 (Standard)",
      desc: "调动 5,000 名高仿真数字消费者，测算价格弹性与核心卖点。",
    },
  },
  BASIC_DECISION: {
    en: {
      label: "Decision Cohort",
      desc: "20,000 synthetic consumers for multi-competitor substitution and segment sensitivity.",
    },
    th: {
      label: "กลุ่มตัวอย่างเชิงลึก",
      desc: "ผู้บริโภคสังเคราะห์ 20,000 ราย สำหรับวิเคราะห์การทดแทนคู่แข่งและกลุ่มรายได้",
    },
    zh: {
      label: "进阶样本 (Decision)",
      desc: "调动 20,000 名合成消费人群，生成核心决策研报。",
    },
  },
  PROFESSIONAL: {
    en: {
      label: "Full Macro Twin",
      desc: "300,000 Thailand NSO-weighted synthetic consumers for complete thesis simulation output.",
    },
    th: {
      label: "ประชากรจำลองเต็มรูปแบบ",
      desc: "ประชากรสังเคราะห์ 300,000 ราย ถ่วงน้ำหนักตามข้อมูล NSO ทั้ง 77 จังหวัดของไทย",
    },
    zh: {
      label: "全量孪生 (Full Twin)",
      desc: "调动 30 万名全泰合成消费人群，生成完整学术仿真报告。",
    },
  },
};
