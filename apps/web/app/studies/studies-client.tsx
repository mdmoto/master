"use client";

import Link from "next/link";
import { useEffect, useMemo, useState } from "react";
import { ArrowUpRight, LayoutGrid, List, Search } from "lucide-react";
import { listStudiesApi, StudyListItem } from "@/lib/api-client";
import { STUDY_TYPE_META } from "@/lib/product-catalog";
import { Locale, STUDY_TYPE_I18N, useLocale } from "@/lib/i18n";
import { Card, EmptyState, PlanBadge, StatusBadge } from "@/components/ui";
import { formatRelativeTime } from "@/lib/utils";

const LIST_COPY: Record<
  Locale,
  {
    loading: string;
    offline: string;
    newStudy: string;
    demo: string;
    searchPlaceholder: string;
    all: string;
    completed: string;
    ready: string;
    recoverable: string;
    totalPrefix: string;
    totalSuffix: string;
    emptyMatch: string;
    emptyMatchDesc: string;
    emptyFirstDesc: string;
  }
> = {
  en: {
    loading: "Loading experiment registry…",
    offline:
      "Local simulation API is currently not connected. You can configure a new experiment specification or inspect the Thailand baseline study.",
    newStudy: "New Experiment",
    demo: "Baseline Study",
    searchPlaceholder: "Filter experiments by title…",
    all: "All",
    completed: "Completed",
    ready: "Ready",
    recoverable: "Recoverable",
    totalPrefix: "Showing",
    totalSuffix: "experiments",
    emptyMatch: "No matching experiments",
    emptyMatchDesc: "Adjust your search query or status filter.",
    emptyFirstDesc: "Initialize your first Thailand discrete-choice experiment.",
  },
  th: {
    loading: "กำลังโหลดทะเบียนการทดลอง…",
    offline:
      "ยังไม่ได้เชื่อมต่อเซิร์ฟเวอร์ประมวลผลในเครื่อง คุณสามารถตั้งค่าการทดลองใหม่หรือเปิดดูรายงานกรณีศึกษาอ้างอิงของไทยได้ทันที",
    newStudy: "สร้างการทดลองใหม่",
    demo: "กรณีศึกษาอ้างอิง",
    searchPlaceholder: "ค้นหาชื่อการทดลอง…",
    all: "ทั้งหมด",
    completed: "เสร็จสมบูรณ์",
    ready: "พร้อมรัน",
    recoverable: "รันใหม่ได้",
    totalPrefix: "แสดง",
    totalSuffix: "รายการ",
    emptyMatch: "ไม่พบการทดลองที่ตรงเงื่อนไข",
    emptyMatchDesc: "ลองเปลี่ยนคำค้นหาหรือตัวกรองสถานะ",
    emptyFirstDesc: "สร้างโครงการทดลองแบบจำลองการเลือกผู้บริโภคไทยรายการแรก",
  },
  zh: {
    loading: "正在读取实验记录…",
    offline:
      "本地仿真后端当前未连接。您仍可配置实验参数流程，或直接查阅内置泰国基线对照报告。",
    newStudy: "新建实验",
    demo: "查看基线案例",
    searchPlaceholder: "按实验名称筛选…",
    all: "全部",
    completed: "已完成",
    ready: "待运行",
    recoverable: "可重试",
    totalPrefix: "共",
    totalSuffix: "项实验",
    emptyMatch: "未找到匹配实验",
    emptyMatchDesc: "请调整搜索关键词或状态筛选条件。",
    emptyFirstDesc: "创建第一个泰国离散选择仿真实验项目。",
  },
};

export function StudiesClient() {
  const { locale } = useLocale();
  const t = LIST_COPY[locale];
  const [studies, setStudies] = useState<StudyListItem[]>([]);
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("");
  const [view, setView] = useState<"list" | "grid">("list");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    listStudiesApi()
      .then(setStudies)
      .catch(err => setError(err instanceof Error ? err.message : "offline"))
      .finally(() => setLoading(false));
  }, []);

  const statusFilters = [
    { label: t.all, value: "" },
    { label: t.completed, value: "COMPLETED" },
    { label: t.ready, value: "READY" },
    { label: t.recoverable, value: "FAILED_RECOVERABLE" },
  ];

  const filtered = useMemo(
    () =>
      studies.filter(study => {
        const matchesSearch = study.name
          .toLowerCase()
          .includes(search.toLowerCase());
        const matchesStatus = !statusFilter || study.status === statusFilter;
        return matchesSearch && matchesStatus;
      }),
    [search, statusFilter, studies],
  );

  if (loading) {
    return <div className="p-8 text-sm text-neutral-400">{t.loading}</div>;
  }

  return (
    <div className="p-5 sm:p-8 space-y-6 max-w-7xl mx-auto">
      {error && (
        <Card>
          <p className="text-sm text-neutral-300">{t.offline}</p>
          <div className="flex gap-3 mt-4">
            <Link href="/studies/new" className="btn-research-primary">
              {t.newStudy}
            </Link>
            <Link href="/demo/pet-water" className="btn-research-secondary">
              {t.demo}
            </Link>
          </div>
        </Card>
      )}
      {!error && (
        <>
          <div className="flex flex-col lg:flex-row gap-3">
            <div className="relative flex-1">
              <Search
                size={15}
                className="absolute left-3.5 top-1/2 -translate-y-1/2 text-neutral-500"
              />
              <input
                type="search"
                placeholder={t.searchPlaceholder}
                value={search}
                onChange={event => setSearch(event.target.value)}
                className="input-research pl-10"
              />
            </div>
            <div className="flex flex-wrap items-center gap-2">
              {statusFilters.map(filter => (
                <button
                  key={filter.value}
                  onClick={() => setStatusFilter(filter.value)}
                  className={`px-3 py-2 rounded-full text-xs transition-colors ${
                    statusFilter === filter.value
                      ? "bg-white text-black"
                      : "bg-neutral-900 text-neutral-400 hover:text-white"
                  }`}
                >
                  {filter.label}
                </button>
              ))}
              <div className="flex items-center bg-neutral-900 rounded-full p-1">
                <button
                  aria-label="List view"
                  onClick={() => setView("list")}
                  className={`p-1.5 rounded-full ${view === "list" ? "bg-neutral-700 text-white" : "text-neutral-500"}`}
                >
                  <List size={14} />
                </button>
                <button
                  aria-label="Grid view"
                  onClick={() => setView("grid")}
                  className={`p-1.5 rounded-full ${view === "grid" ? "bg-neutral-700 text-white" : "text-neutral-500"}`}
                >
                  <LayoutGrid size={14} />
                </button>
              </div>
            </div>
          </div>

          <p className="text-xs text-neutral-400">
            {t.totalPrefix}{" "}
            <span className="text-white">{filtered.length}</span>{" "}
            {t.totalSuffix}
          </p>

          {filtered.length === 0 ? (
            <Card>
              <EmptyState
                title={t.emptyMatch}
                description={studies.length ? t.emptyMatchDesc : t.emptyFirstDesc}
              />
              {!studies.length && (
                <div className="text-center">
                  <Link href="/studies/new" className="btn-research-primary mt-3">
                    {t.newStudy}
                  </Link>
                </div>
              )}
            </Card>
          ) : view === "list" ? (
            <div className="space-y-3">
              {filtered.map(study => (
                <StudyListRow key={study.id} study={study} locale={locale} />
              ))}
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-4">
              {filtered.map(study => (
                <StudyGridCard key={study.id} study={study} />
              ))}
            </div>
          )}
        </>
      )}
    </div>
  );
}

function studyHref(study: StudyListItem) {
  return study.status === "COMPLETED"
    ? `/studies/report?id=${encodeURIComponent(study.id)}`
    : `/studies/view?id=${encodeURIComponent(study.id)}`;
}

function StudyListRow({
  study,
  locale,
}: {
  study: StudyListItem;
  locale: Locale;
}) {
  const meta =
    STUDY_TYPE_META[study.study_type as keyof typeof STUDY_TYPE_META];
  const locType = STUDY_TYPE_I18N[study.study_type]?.[locale];
  return (
    <Link href={studyHref(study)}>
      <Card hover className="!p-4">
        <div className="flex items-center gap-4">
          <div className="w-10 h-10 rounded-xl bg-neutral-900 flex items-center justify-center text-lg shrink-0">
            {meta?.icon || "📦"}
          </div>
          <div className="flex-1 min-w-0">
            <div className="flex items-center gap-2 mb-1 flex-wrap">
              <StatusBadge status={study.status as Parameters<typeof StatusBadge>[0]["status"]} />
              <PlanBadge plan={study.plan_code as Parameters<typeof PlanBadge>[0]["plan"]} />
              <span className="text-xs text-neutral-500">
                {locType?.label || meta?.label}
              </span>
            </div>
            <p className="text-xs font-medium text-white truncate">{study.name}</p>
          </div>
          <span className="hidden sm:block text-xs text-neutral-500">
            {formatRelativeTime(study.updated_at)}
          </span>
          <ArrowUpRight size={14} className="text-neutral-500" />
        </div>
      </Card>
    </Link>
  );
}

function StudyGridCard({ study }: { study: StudyListItem }) {
  const meta =
    STUDY_TYPE_META[study.study_type as keyof typeof STUDY_TYPE_META];
  return (
    <Link href={studyHref(study)}>
      <Card hover className="h-full">
        <div className="flex items-center justify-between mb-4">
          <div className="w-10 h-10 rounded-xl bg-neutral-900 flex items-center justify-center text-lg">
            {meta?.icon || "📦"}
          </div>
          <StatusBadge status={study.status as Parameters<typeof StatusBadge>[0]["status"]} />
        </div>
        <h3 className="font-medium text-white text-sm mb-5">{study.name}</h3>
        <div className="flex items-center justify-between pt-3 border-t border-neutral-900">
          <PlanBadge plan={study.plan_code as Parameters<typeof PlanBadge>[0]["plan"]} />
          <span className="text-[11px] text-neutral-500">
            {formatRelativeTime(study.updated_at)}
          </span>
        </div>
      </Card>
    </Link>
  );
}
