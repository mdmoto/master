"use client";

import Link from "next/link";
import { useEffect, useMemo, useState } from "react";
import { ArrowRight, Plus } from "lucide-react";
import { listStudiesApi, StudyListItem } from "@/lib/api-client";
import { STUDY_TYPE_META } from "@/lib/product-catalog";
import { Locale, useLocale } from "@/lib/i18n";
import { Card, EmptyState, PlanBadge, StatusBadge } from "@/components/ui";
import { formatRelativeTime, isRunning, needsAction } from "@/lib/utils";

const QUICK_TEMPLATES = [
  {
    icon: "🐈",
    label: {
      en: "Thailand Baseline Case Study (N = 10,000)",
      th: "กรณีศึกษาอ้างอิงในไทย (N = 10,000)",
      zh: "泰国宠物智能饮水机基线对照实验 (N = 10,000)",
    },
    href: "/demo/pet-water",
  },
  {
    icon: "📦",
    label: {
      en: "Product Concept Validation",
      th: "การทดสอบแนวคิดสินค้าใหม่",
      zh: "消费品概念验证实验",
    },
    href: "/studies/new?type=PRODUCT_VALIDATION",
  },
  {
    icon: "฿",
    label: {
      en: "Price Elasticity & WTP Curve",
      th: "ความยืดหยุ่นต่อราคาและค่า WTP",
      zh: "定价弹性与支付意愿实验",
    },
    href: "/studies/new?type=PRICING_STUDY",
  },
];

const DASH_COPY: Record<
  Locale,
  {
    loading: string;
    staticBanner: string;
    newExp: string;
    eyebrow: string;
    title: string;
    sub: string;
    cta: string;
    running: string;
    completed: string;
    action: string;
    total: string;
    provinces: string;
    popBase: string;
    recentEyebrow: string;
    recentTitle: string;
    viewAll: string;
    emptyTitle: string;
    emptyDesc: string;
    quickEyebrow: string;
    quickTitle: string;
    quickNote: string;
  }
> = {
  en: {
    loading: "Loading simulation workspace…",
    staticBanner:
      "Static research interface active — inspect the pre-computed Thailand baseline study or configure a new simulation experiment.",
    newExp: "New Experiment",
    eyebrow: "Thailand Digital Market Twin · Research Workspace",
    title: "Discrete-Choice Simulation Lab (Thailand NSO)",
    sub: "Stratified 77-province synthetic consumer cohorts paired with Multinomial Logit (MNL) utility evaluation and Monte Carlo intervals.",
    cta: "Configure Experiment",
    running: "Active Runs",
    completed: "Completed",
    action: "Pending Review",
    total: "Experiments",
    provinces: "TH Provinces",
    popBase: "Synthetic Base",
    recentEyebrow: "Experiment Log",
    recentTitle: "Recent Simulation Studies",
    viewAll: "View all",
    emptyTitle: "No local simulation runs recorded",
    emptyDesc:
      "Inspect the Thailand Smart Pet Water Fountain baseline report or initialize a new discrete-choice study.",
    quickEyebrow: "Reference & Presets",
    quickTitle: "Quick Entry Points",
    quickNote:
      "The Smart Pet Water Fountain study includes a 15-offer Thailand public retail benchmark panel; general categories apply disclosed macro-calibrated priors.",
  },
  th: {
    loading: "กำลังโหลดพื้นที่ทดลอง…",
    staticBanner:
      "โหมดแสดงผลหน้าเว็บวิจัย — สามารถเปิดดูรายงานกรณีศึกษาอ้างอิงของไทย หรือกำหนดพารามิเตอร์การทดลองใหม่ได้ทันที",
    newExp: "สร้างการทดลองใหม่",
    eyebrow: "Thailand Digital Market Twin · พื้นที่ปฏิบัติการวิจัย",
    title: "ห้องปฏิบัติการจำลองการเลือกผู้บริโภคไทย (NSO)",
    sub: "ประชากรสังเคราะห์แบบแบ่งชั้นภูมิ 77 จังหวัด ร่วมกับการประเมินอรรถประโยชน์ Multinomial Logit (MNL) และการสุ่ม Monte Carlo",
    cta: "กำหนดการทดลองใหม่",
    running: "กำลังประมวลผล",
    completed: "เสร็จสมบูรณ์",
    action: "รอตรวจสอบ",
    total: "งานทดลองทั้งหมด",
    provinces: "จังหวัดในไทย",
    popBase: "ฐานประชากรสังเคราะห์",
    recentEyebrow: "บันทึกการทดลอง",
    recentTitle: "โครงการจำลองล่าสุด",
    viewAll: "ดูทั้งหมด",
    emptyTitle: "ยังไม่มีบันทึกการจำลองในเซสชันนี้",
    emptyDesc:
      "เริ่มต้นจากการศึกษารายงานอ้างอิงน้ำพุสัตว์เลี้ยงในตลาดไทย หรือสร้างการทดลองใหม่จากชุดตัวแปรมาตรฐาน",
    quickEyebrow: "กรณีศึกษาและชุดตัวแปร",
    quickTitle: "เริ่มต้นอย่างรวดเร็ว",
    quickNote:
      "กรณีศึกษาน้ำพุสัตว์เลี้ยงเชื่อมโยงกับชุดข้อมูลราคาขายปลีกสาธารณะในไทย 15 รายการ ส่วนหมวดหมู่อื่นใช้ค่าพารามิเตอร์ตั้งต้นที่เปิดเผยแหล่งที่มาอย่างชัดเจน",
  },
  zh: {
    loading: "正在加载实验工作区…",
    staticBanner:
      "当前处于静态前端预览模式 — 可直接查阅内置泰国基线对照实验报告，或配置新的离散选择实验参数。",
    newExp: "新建实验",
    eyebrow: "泰国数字市场孪生 · 仿真实验工作区",
    title: "泰国 77 府合成消费人群与离散选择实验台",
    sub: "基于泰国国家统计局（NSO）分层人口构建合成样本，结合多项式 Logit（MNL）效用方程与蒙特卡洛区间估计。",
    cta: "配置新实验",
    running: "运行中",
    completed: "已完成",
    action: "待确认",
    total: "实验总数",
    provinces: "泰国覆盖府数",
    popBase: "合成人口基数",
    recentEyebrow: "实验记录",
    recentTitle: "近期仿真项目",
    viewAll: "查看全部",
    emptyTitle: "当前会话暂无实验记录",
    emptyDesc:
      "可先查阅泰国宠物智能饮水机基线对照报告，或基于标准场景预设新建实验。",
    quickEyebrow: "基线案例与预设",
    quickTitle: "快速入口",
    quickNote:
      "宠物智能饮水机案例已接入 15 项泰国公开零售报价面板；其余品类采用显式披露的宏观校准加专家行为先验。",
  },
};

export function DashboardClient() {
  const { locale } = useLocale();
  const t = DASH_COPY[locale];
  const [studies, setStudies] = useState<StudyListItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [offlineNote, setOfflineNote] = useState(false);

  useEffect(() => {
    listStudiesApi()
      .then(records => setStudies(records))
      .catch(() => setOfflineNote(true))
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
    return <div className="p-8 text-sm text-neutral-400">{t.loading}</div>;
  }

  return (
    <div className="p-5 sm:p-8 space-y-8 max-w-7xl mx-auto">
      {offlineNote && (
        <Card className="border-neutral-800 bg-neutral-950/70">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div className="text-xs text-neutral-400">{t.staticBanner}</div>
            <Link href="/studies/new" className="btn-research-primary text-xs shrink-0">
              {t.newExp} <ArrowRight size={13} />
            </Link>
          </div>
        </Card>
      )}
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 pb-8 border-b border-neutral-900">
        <div className="max-w-2xl">
          <span className="eyebrow mb-3">{t.eyebrow}</span>
          <h1 className="text-3xl sm:text-4xl font-semibold text-white tracking-tight leading-tight">
            {t.title}
          </h1>
          <p className="text-sm text-neutral-400 font-light mt-3 leading-relaxed">
            {t.sub}
          </p>
        </div>
        <Link href="/studies/new" className="btn-research-primary shrink-0">
          <Plus size={15} /> {t.cta}
        </Link>
      </div>

      <div className="grid grid-cols-2 lg:grid-cols-6 gap-4">
        <StatCard label={t.running} value={summary.running} />
        <StatCard label={t.completed} value={summary.completed} />
        <StatCard label={t.action} value={summary.action} />
        <StatCard label={t.total} value={studies.length} />
        <StatCard label={t.provinces} value={77} />
        <StatCard label={t.popBase} value={300000} />
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">
        <Card className="xl:col-span-2">
          <div className="flex items-center justify-between mb-5">
            <div>
              <span className="eyebrow">{t.recentEyebrow}</span>
              <h2 className="text-base font-semibold text-white mt-1">{t.recentTitle}</h2>
            </div>
            <Link href="/studies" className="text-xs text-neutral-400 hover:text-white">
              {t.viewAll}
            </Link>
          </div>
          {studies.length === 0 ? (
            <EmptyState title={t.emptyTitle} description={t.emptyDesc} />
          ) : (
            <div className="space-y-2">
              {studies.slice(0, 6).map(study => (
                <StudyRow key={study.id} study={study} />
              ))}
            </div>
          )}
        </Card>

        <Card>
          <span className="eyebrow">{t.quickEyebrow}</span>
          <h2 className="text-base font-semibold text-white mt-1 mb-4">{t.quickTitle}</h2>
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
            {t.quickNote}
          </div>
        </Card>
      </div>
    </div>
  );
}

function StatCard({ label, value }: { label: string; value: number }) {
  return (
    <Card className="!p-4">
      <div className="text-2xl font-semibold text-white tabular-nums">
        {value.toLocaleString()}
      </div>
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
