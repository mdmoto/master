"use client";

import Link from "next/link";
import { TopBar } from "@/components/layout";
import { Locale, useLocale } from "@/lib/i18n";

const DEMO_BANNER: Record<Locale, { cta: string; note: string }> = {
  en: {
    cta: "Run Custom Parameterization",
    note: "Reference Benchmark Output: Pre-computed over N = 10,000 Thailand NSO-calibrated synthetic consumer agents against a 15-offer Thailand public retail choice set.",
  },
  th: {
    cta: "ทดลองด้วยพารามิเตอร์ของคุณ",
    note: "รายงานอ้างอิงมาตรฐาน: ประมวลผลจากตัวแทนผู้บริโภคสังเคราะห์ N = 10,000 รายตามโครงสร้าง NSO ไทย เปรียบเทียบกับข้อมูลราคาสินค้าสาธารณะในไทย 15 รายการ",
  },
  zh: {
    cta: "自定义参数重新推演",
    note: "基线对照实验输出：基于 N = 10,000 名泰国 NSO 宏观校准合成消费者样本，结合 15 项泰国公开零售报价选择集生成的固化基准报告。",
  },
};

export function PetWaterDemoHeader() {
  const { locale } = useLocale();
  const t = DEMO_BANNER[locale];

  return (
    <>
      <TopBar
        titleKey="demo"
        actions={
          <Link
            href="/studies/new?type=PRODUCT_VALIDATION&category=PET_WATER_FOUNTAIN"
            className="btn-research-primary text-xs"
          >
            {t.cta}
          </Link>
        }
      />
      <div className="no-print border-b border-blue-400/15 bg-blue-500/5 px-5 sm:px-8 py-3 text-xs text-blue-100/80">
        {t.note}
      </div>
    </>
  );
}
