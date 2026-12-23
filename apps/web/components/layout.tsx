"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { clsx } from "clsx";
import {
  BookOpen,
  ChevronLeft,
  ChevronRight,
  Database,
  FileText,
  FlaskConical,
  LayoutDashboard,
} from "lucide-react";
import { BrandMark } from "@/components/brand-mark";
import { LanguageSwitcher, Locale, TOPBAR_I18N, useLocale } from "@/lib/i18n";

const NAV_LABELS: Record<
  Locale,
  {
    workspace: string;
    dashboard: string;
    studies: string;
    templates: string;
    methodology: string;
    calibTitle: string;
    calibSub: string;
  }
> = {
  en: {
    workspace: "Research Workspace",
    dashboard: "Workspace",
    studies: "Experiments",
    templates: "Presets",
    methodology: "Methodology",
    calibTitle: "Thailand NSO · 77 Provinces",
    calibSub: "MNL + Monte Carlo v2.1",
  },
  th: {
    workspace: "พื้นที่งานวิจัย",
    dashboard: "พื้นที่ทดลอง",
    studies: "ทะเบียนการทดลอง",
    templates: "ชุดรูปแบบมาตรฐาน",
    methodology: "ระเบียบวิธีวิจัย",
    calibTitle: "ข้อมูล NSO ไทย · 77 จังหวัด",
    calibSub: "MNL + Monte Carlo v2.1",
  },
  zh: {
    workspace: "研究工作区",
    dashboard: "实验台",
    studies: "实验项目",
    templates: "场景预设",
    methodology: "方法与数据",
    calibTitle: "泰国 NSO · 77 府宏观校准",
    calibSub: "MNL + Monte Carlo v2.1",
  },
};

export function Sidebar() {
  const pathname = usePathname();
  const [collapsed, setCollapsed] = useState(false);
  const { locale } = useLocale();
  const t = NAV_LABELS[locale];

  const navItems = [
    { href: "/dashboard", label: t.dashboard, icon: LayoutDashboard },
    { href: "/studies", label: t.studies, icon: FlaskConical },
    { href: "/templates", label: t.templates, icon: FileText },
    { href: "/methodology", label: t.methodology, icon: BookOpen },
  ];

  return (
    <aside
      className={clsx(
        "flex flex-col h-screen sticky top-0 transition-all duration-300 shrink-0",
        "border-r border-neutral-900 bg-base relative",
        collapsed ? "w-16" : "w-60",
      )}
    >
      <div
        className={clsx(
          "flex items-center gap-3 px-4 h-20 border-b border-neutral-900",
          collapsed && "justify-center px-0",
        )}
      >
        <Link href="/" className="flex items-center w-full">
          <BrandMark full={!collapsed} priority />
        </Link>
      </div>

      <nav className="flex-1 py-4 space-y-0.5 px-3 overflow-y-auto">
        {!collapsed && (
          <div className="px-2 mb-2 text-[10px] uppercase font-mono tracking-widest text-neutral-400 font-semibold">
            {t.workspace}
          </div>
        )}
        {navItems.map(({ href, label, icon: Icon }) => {
          const active = pathname === href || pathname.startsWith(`${href}/`);
          return (
            <Link
              key={href}
              href={href}
              className={clsx(
                "flex items-center gap-3 px-3 py-2 rounded-lg text-[13px] font-medium transition-colors group",
                active
                  ? "bg-neutral-900 text-white"
                  : "text-neutral-400 hover:text-white hover:bg-neutral-900/60",
              )}
              title={collapsed ? label : undefined}
            >
              <Icon size={16} className="shrink-0" />
              {!collapsed && <span>{label}</span>}
              {active && !collapsed && (
                <span className="ml-auto w-1 h-1 rounded-full bg-white" />
              )}
            </Link>
          );
        })}
      </nav>

      <div className="p-3 border-t border-neutral-900 space-y-2.5">
        {!collapsed && (
          <div className="flex justify-center">
            <LanguageSwitcher compact />
          </div>
        )}
        <div
          className={clsx(
            "p-2.5 rounded-xl bg-neutral-950 border border-neutral-900 space-y-1",
            collapsed && "text-center px-1",
          )}
        >
          <div className="flex items-center gap-2 text-xs font-medium text-neutral-200 justify-center sm:justify-start">
            <Database size={13} className="text-blue-300 shrink-0" />
            {!collapsed && <span className="truncate">{t.calibTitle}</span>}
          </div>
          {!collapsed && (
            <div className="text-[10px] font-mono text-neutral-400">
              {t.calibSub}
            </div>
          )}
        </div>
      </div>

      <button
        onClick={() => setCollapsed(!collapsed)}
        aria-label={collapsed ? "Expand sidebar" : "Collapse sidebar"}
        className="absolute -right-3 top-1/2 -translate-y-1/2 w-5 h-5 rounded-full bg-neutral-900 border border-neutral-800 flex items-center justify-center text-neutral-400 hover:text-white transition-colors z-10"
      >
        {collapsed ? <ChevronRight size={11} /> : <ChevronLeft size={11} />}
      </button>
    </aside>
  );
}

export function TopBar({
  title,
  titleKey,
  showNewExperimentButton = false,
  actions,
}: {
  title?: string;
  titleKey?: string;
  showNewExperimentButton?: boolean;
  actions?: React.ReactNode;
}) {
  const { locale } = useLocale();
  const localized = titleKey ? TOPBAR_I18N[titleKey]?.[locale] : undefined;
  const resolvedTitle = localized?.title ?? title;

  return (
    <header className="flex items-center justify-between px-5 sm:px-8 h-16 border-b border-neutral-900 bg-black/80 backdrop-blur-md sticky top-0 z-30 gap-3">
      {resolvedTitle && (
        <h1 className="text-sm font-semibold text-neutral-100 tracking-tight truncate">
          {resolvedTitle}
        </h1>
      )}
      <div className="flex items-center gap-3 ml-auto shrink-0">
        <LanguageSwitcher compact />
        {showNewExperimentButton && (
          <Link href="/studies/new" className="btn-primary text-xs">
            <span>+</span>{" "}
            {localized?.newStudyBtn ||
              (locale === "en"
                ? "New Experiment"
                : locale === "th"
                  ? "สร้างการทดลองใหม่"
                  : "新建实验")}
          </Link>
        )}
        {actions}
      </div>
    </header>
  );
}

export const TopHeader = TopBar;

export function AppShell({ children }: { children: React.ReactNode }) {
  return (
    <div className="print-shell flex h-screen overflow-hidden bg-base text-neutral-100">
      <Sidebar />
      <main className="print-main flex-1 overflow-y-auto bg-base">{children}</main>
    </div>
  );
}
