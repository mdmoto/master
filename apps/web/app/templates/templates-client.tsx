"use client";

import Link from "next/link";
import { DEMO_CASES, TEMPLATES, STUDY_TYPE_META } from "@/lib/product-catalog";
import { Locale, PLAN_I18N, STUDY_TYPE_I18N, useLocale } from "@/lib/i18n";
import { Card } from "@/components/ui";

const GROUP_KEYS = [
  "消费品与电商渠道",
  "定价与传播测试",
  "空间选址与线下业态",
  "容量与经营情景",
] as const;

const GROUP_LABELS: Record<(typeof GROUP_KEYS)[number], Record<Locale, string>> = {
  消费品与电商渠道: {
    en: "Consumer Goods & E-Commerce",
    th: "สินค้าอุปโภคบริโภคและอีคอมเมิร์ซ",
    zh: "消费品与电商渠道",
  },
  定价与传播测试: {
    en: "Price Elasticity & Communication Stimuli",
    th: "ความยืดหยุ่นราคาและสิ่งเร้าทางการสื่อสาร",
    zh: "定价与传播测试",
  },
  空间选址与线下业态: {
    en: "Spatial Catchment & Offline Venues",
    th: "การวิเคราะห์พื้นที่และสถานประกอบการ",
    zh: "空间选址与线下业态",
  },
  容量与经营情景: {
    en: "Service Capacity & Operating Scenarios",
    th: "ความจุบริการและแบบจำลองการดำเนินงาน",
    zh: "容量与经营情景",
  },
};

const TPL_PAGE_COPY: Record<
  Locale,
  {
    heading: string;
    sub: string;
    demoEyebrow: string;
    demoDesc: string;
    demoCta: string;
    scenariosUnit: string;
    recPrefix: string;
    customAsk: string;
    customCta: string;
  }
> = {
  en: {
    heading: "Standardized Experimental Scenario Presets",
    sub: "Pre-configured Thailand consumer, pricing, and spatial parameter sets for reproducible discrete-choice experiments.",
    demoEyebrow: "Pre-Computed Reference Benchmark",
    demoDesc:
      "Inspect the frozen N = 10,000 Thailand Smart Pet Water Fountain simulation output, data provenance, P10–P90 intervals, and dual-scope empirical disclosures.",
    demoCta: "Open Baseline Report →",
    scenariosUnit: "scenarios",
    recPrefix: "Cohort:",
    customAsk: "Designing a custom thesis experiment?",
    customCta: "Initialize Blank Specification →",
  },
  th: {
    heading: "ชุดรูปแบบการทดลองมาตรฐานสำหรับตลาดประเทศไทย",
    sub: "ชุดพารามิเตอร์ตั้งต้นสำหรับทดสอบสินค้า ความยืดหยุ่นราคา และทำเลพื้นที่ เพื่อการจำลองที่ทำซ้ำและเปรียบเทียบได้",
    demoEyebrow: "รายงานอ้างอิงที่ประมวลผลไว้แล้ว",
    demoDesc:
      "ศึกษารายงานผลการจำลองน้ำพุสัตว์เลี้ยงในตลาดไทย (N = 10,000) พร้อมแหล่งที่มาของข้อมูล ช่วงคาดการณ์ P10–P90 และข้อจำกัดเชิงระเบียบวิธีวิจัย",
    demoCta: "เปิดรายงานอ้างอิง →",
    scenariosUnit: "ทางเลือก",
    recPrefix: "แนะนำ:",
    customAsk: "ต้องการกำหนดตัวแปรการวิจัยด้วยตนเองทั้งหมด?",
    customCta: "สร้างการทดลองแบบกำหนดเอง →",
  },
  zh: {
    heading: "标准化离散选择实验场景预设",
    sub: "预置泰国消费品、电商履约、价格梯度与清迈/曼谷空间选址参数集，用于快速初始化可复现实验。",
    demoEyebrow: "已固化基线对照报告 · 直接查阅",
    demoDesc:
      "查看已保存的泰国宠物智能饮水机标准仿真结果（N = 10,000）、公开竞品面板来源、P10–P90 区间与双层实证边界声明。",
    demoCta: "查看完整基线报告 →",
    scenariosUnit: "组情景",
    recPrefix: "推荐规模：",
    customAsk: "需要完全自定义实验变量与竞品集？",
    customCta: "从空白规格新建实验 →",
  },
};

export function TemplatesClient() {
  const { locale } = useLocale();
  const c = TPL_PAGE_COPY[locale];

  return (
    <div className="p-6 space-y-6 animate-fade-in max-w-7xl mx-auto">
      <div>
        <h2 className="font-display text-base font-semibold text-primary">
          {c.heading}
        </h2>
        <p className="text-sm text-muted mt-1">{c.sub}</p>
      </div>

      <Link href={DEMO_CASES[0].result_href}>
        <Card hover className="border-blue-400/20 bg-blue-500/5">
          <div className="grid sm:grid-cols-[1fr_auto] gap-5 items-center">
            <div className="flex items-center gap-4">
              <div className="w-14 h-14 rounded-2xl bg-blue-500/10 flex items-center justify-center text-3xl">
                {DEMO_CASES[0].icon}
              </div>
              <div>
                <span className="eyebrow text-blue-300">{c.demoEyebrow}</span>
                <h3 className="text-base font-semibold text-white mt-1">
                  {DEMO_CASES[0].label[locale]}
                </h3>
                <p className="text-xs text-neutral-400 mt-1">{c.demoDesc}</p>
              </div>
            </div>
            <span className="btn-research-primary shrink-0">{c.demoCta}</span>
          </div>
        </Card>
      </Link>

      {GROUP_KEYS.map(group => (
        <section key={group} className="space-y-3">
          <div className="flex items-center gap-3">
            <h3 className="text-xs font-semibold text-white">
              {GROUP_LABELS[group][locale]}
            </h3>
            <div className="h-px bg-blue-400/10 flex-1" />
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-4 stagger-children">
            {TEMPLATES.filter(template => template.group === group).map(t => {
              const meta = STUDY_TYPE_META[t.study_type];
              const studyLoc = STUDY_TYPE_I18N[t.study_type]?.[locale];
              const planLoc = PLAN_I18N[t.recommended_plan]?.[locale];
              const tplLoc = t.i18n[locale];
              return (
                <Link
                  key={t.id}
                  href={`/studies/new?template=${t.id}&type=${t.study_type}&category=${t.category}`}
                >
                  <Card hover className="h-full group">
                    <div className="flex items-start gap-3 mb-3">
                      <div
                        className="w-12 h-12 rounded-xl flex items-center justify-center text-2xl shrink-0 transition-smooth group-hover:scale-110"
                        style={{ background: `${meta?.color}18` }}
                      >
                        {t.icon}
                      </div>
                      <div>
                        <h3 className="font-semibold text-primary text-sm group-hover:text-white transition-smooth">
                          {tplLoc.label}
                        </h3>
                        <p className="text-xs text-muted mt-0.5">
                          {studyLoc?.label || meta?.label}
                        </p>
                      </div>
                    </div>
                    <p className="text-xs text-secondary line-clamp-2 mb-3">
                      {tplLoc.summary}
                    </p>
                    <div className="divider mb-3" />
                    <div className="flex items-center justify-between text-xs text-muted">
                      <div className="flex gap-2 items-center">
                        <span>
                          {t.scenarios} {c.scenariosUnit}
                        </span>
                        <span>·</span>
                        <span>
                          {c.recPrefix} {planLoc?.short || t.recommended_plan}
                        </span>
                      </div>
                      <span>⏱ {tplLoc.est}</span>
                    </div>
                  </Card>
                </Link>
              );
            })}
          </div>
        </section>
      ))}

      <div className="text-center py-4">
        <p className="text-sm text-muted mb-3">{c.customAsk}</p>
        <Link href="/studies/new" className="btn-secondary">
          {c.customCta}
        </Link>
      </div>
    </div>
  );
}
