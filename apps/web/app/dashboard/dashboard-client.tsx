"use client";

import Link from "next/link";
import { useEffect, useMemo, useState } from "react";
import { ArrowRight, Plus } from "lucide-react";
import {
  listStudiesApi,
  StudyListItem,
} from "@/lib/api-client";
import { STUDY_TYPE_META } from "@/lib/product-catalog";
import { useLocale, STUDY_TYPE_I18N } from "@/lib/i18n";
import { Card, EmptyState, PlanBadge, StatusBadge } from "@/components/ui";
import { formatRelativeTime, isRunning, needsAction } from "@/lib/utils";

const QUICK_TEMPLATES = [
  {
    icon: "🐈",
    label: { en: "Thailand Baseline Demo", th: "รายงานตัวอย่างไทย", zh: "泰国宠物饮水机样例报告" },
    href: "/demo/pet-water",
  },
  {
    icon: "📦",
    label: { en: "Product Validation", th: "ทดสอบสินค้าใหม่", zh: "通用新品" },
    href: "/studies/new?type=PRODUCT_VALIDATION",
  },
  {
    icon: "฿",
    label: { en: "Pricing & Elasticity", th: "ทดสอบความยืดหยุ่นราคา", zh: "价格测试" },
    href: "/studies/new?type=PRICING_STUDY",
  },
];

export function DashboardClient() {
  const { locale } = useLocale();
  const [studies, setStudies] = useState<StudyListItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [offlineNote, setOfflineNote] = useState<string | null>(null);

  useEffect(() => {
    listStudiesApi()
      .then(records => setStudies(records))
      .catch(() => setOfflineNote("Backend API not connected (static preview mode)"))
      .finally(() => setLoading(false));
  }, []);

  const summary = useMemo(
    () => ({
      running: studies.filter(study => isRunning(study.status)).length,
      completed: studies.filter(study => study.status === "COMPLETED").length,
      action: studies.filter(study => needsAction(study.status)).length,
    }),
    [studies],
  );

  if (loading) {
    return <div className="p-8 text-sm text-neutral-400">Loading workspace…</div>;
  }

  return (
    <div className="p-5 sm:p-8 space-y-8 max-w-7xl mx-auto">
      {offlineNote && (
        <Card className="border-neutral-800 bg-neutral-950/70">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div className="text-xs text-neutral-400">
              {locale === "en"
                ? "Academic static UI mode — you can configure a new experiment or inspect the built-in Thailand baseline report directly."
                : locale === "th"
                  ? "โหมดแสดงผลหน้าเว็บวิชาการ — สามารถเริ่มตั้งค่าการทดลองใหม่หรือดูรายงานตัวอย่างของไทยได้ทันที"
                  : "当前为纯静态前端预览模式 — 可直接新建实验或查看内置泰国基线案例报告。"}
            </div>
            <Link href="/studies/new" className="btn-cmai-primary text-xs shrink-0">
              {locale === "en" ? "New Experiment" : locale === "th" ? "สร้างงานวิจัยใหม่" : "新建实验"} <ArrowRight size={13} />
            </Link>
          </div>
        </Card>
      )}
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 pb-8 border-b border-neutral-900">
        <div className="max-w-2xl">
          <span className="eyebrow mb-3">
            {locale === "en"
              ? "Thailand Market Twin · Academic Console"
              : locale === "th"
                ? "Thailand Market Twin · แผงควบคุมงานวิจัย"
                : "泰国数字市场孪生 · 学术控制台"}
          </span>
          <h1 className="text-3xl sm:text-4xl font-semibold text-white tracking-tight leading-tight">
            {locale === "en"
              ? "Discrete-Choice Simulation Workspace (Thailand NSO)"
              : locale === "th"
                ? "พื้นที่ทดลองแบบจำลองการเลือกผู้บริโภคไทย (NSO)"
                : "泰国 77 府合成消费人群与离散选择实验台"}
          </h1>
          <p className="text-sm text-neutral-400 font-light mt-3 leading-relaxed">
            {locale === "en"
              ? "Covers product validation, pricing elasticity, venue feasibility, ad testing, and operating scenarios."
              : locale === "th"
                ? "ครอบคลุมการทดสอบสินค้า ความยืดหยุ่นราคา ศักยภาพทำเล สื่อโฆษณา และแบบจำลองการดำเนินงาน"
                : "覆盖消费品验证、动态定价、门店选址、广告素材与经营情景推演。"}
          </p>
        </div>
        <Link href="/studies/new" className="btn-cmai-primary shrink-0">
          <Plus size={15} /> 启动新推演 🚀
        </Link>
      </div>

      <div className="grid grid-cols-2 lg:grid-cols-6 gap-4">
        <StatCard label={locale === "en" ? "Running" : locale === "th" ? "กำลังรัน" : "运行中"} value={summary.running} />
        <StatCard label={locale === "en" ? "Completed" : locale === "th" ? "เสร็จสิ้น" : "已完成"} value={summary.completed} />
        <StatCard label={locale === "en" ? "Action Needed" : locale === "th" ? "ต้องตรวจสอบ" : "需要处理"} value={summary.action} />
        <StatCard label={locale === "en" ? "Total Studies" : locale === "th" ? "งานวิจัยทั้งหมด" : "研究总数"} value={studies.length} />
        <StatCard label={locale === "en" ? "TH Provinces" : locale === "th" ? "จังหวัดไทย" : "泰国府数"} value={77} />
        <StatCard label={locale === "en" ? "Synthetic Base" : locale === "th" ? "ประชากรจำลอง" : "数字人基数"} value={300000} />
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">
        <Card className="xl:col-span-2">
          <div className="flex items-center justify-between mb-5">
            <div>
              <span className="eyebrow">最近研究</span>
              <h2 className="text-base font-semibold text-white mt-1">最近项目</h2>
            </div>
            <Link href="/studies" className="text-xs text-neutral-400 hover:text-white">
              查看全部
            </Link>
          </div>
          {studies.length === 0 ? (
            <EmptyState
              title="还没有研究项目"
              description="从宠物智能饮水机模板或通用消费品模板开始。"
            />
          ) : (
            <div className="space-y-2">
              {studies.slice(0, 6).map(study => (
                <StudyRow key={study.id} study={study} />
              ))}
            </div>
          )}
        </Card>

        <Card>
          <span className="eyebrow">快速开始</span>
          <h2 className="text-base font-semibold text-white mt-1 mb-4">快速开始</h2>
          <div className="space-y-2">
            {QUICK_TEMPLATES.map(item => (
              <Link
                key={item.href}
                href={item.href}
                className="flex items-center gap-3 rounded-xl border border-neutral-900 bg-black p-3 hover:border-neutral-700 transition-colors"
              >
                <span className="text-lg">{item.icon}</span>
                <span className="text-xs text-neutral-200">{item.label[locale]}</span>
                <ArrowRight size={13} className="ml-auto text-neutral-500" />
              </Link>
            ))}
          </div>
          <div className="mt-5 pt-4 border-t border-neutral-900 text-[11px] text-neutral-500 leading-relaxed">
            宠物饮水机模板已连接公开竞品价格面板；其他品类使用通用消费品先验并在报告中标注。
          </div>
        </Card>
      </div>
    </div>
  );
}

function StatCard({ label, value }: { label: string; value: number }) {
  return (
    <Card className="!p-4">
      <div className="text-2xl font-semibold text-white tabular-nums">{value}</div>
      <div className="text-[11px] text-neutral-500 mt-1">{label}</div>
    </Card>
  );
}

function StudyRow({ study }: { study: StudyListItem }) {
  const meta =
    STUDY_TYPE_META[study.study_type as keyof typeof STUDY_TYPE_META];
  const href =
    study.status === "COMPLETED"
      ? `/studies/report?id=${encodeURIComponent(study.id)}`
      : `/studies/view?id=${encodeURIComponent(study.id)}`;
  return (
    <Link
      href={href}
      className="flex items-center gap-3 rounded-xl border border-neutral-900 bg-black p-3 hover:border-neutral-700 transition-colors"
    >
      <div className="w-9 h-9 rounded-lg bg-neutral-900 flex items-center justify-center">
        {meta?.icon || "📦"}
      </div>
      <div className="min-w-0 flex-1">
        <div className="text-xs text-white truncate">{study.name}</div>
        <div className="text-[10px] text-neutral-500 mt-1">
          {formatRelativeTime(study.updated_at)}
        </div>
      </div>
      <StatusBadge status={study.status as Parameters<typeof StatusBadge>[0]["status"]} />
      <PlanBadge plan={study.plan_code as Parameters<typeof PlanBadge>[0]["plan"]} />
    </Link>
  );
}
