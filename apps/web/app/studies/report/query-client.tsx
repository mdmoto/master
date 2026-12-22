"use client";

import { useSearchParams } from "next/navigation";
import { Card } from "@/components/ui";
import { useLocale } from "@/lib/i18n";
import { ReportClient } from "../[id]/report/report-client";

export function ReportQueryClient() {
  const { locale } = useLocale();
  const searchParams = useSearchParams();
  const reportId = searchParams.get("id");

  if (!reportId) {
    return (
      <div className="p-8">
        <Card>
          <h2 className="text-base font-semibold text-white">
            {locale === "en"
              ? "Missing Report Identifier"
              : locale === "th"
                ? "ไม่พบรหัสรายงานผล"
                : "缺少报告编号"}
          </h2>
          <p className="text-xs text-neutral-400 mt-2">
            {locale === "en"
              ? "Open a completed experiment from the Experiment Registry to inspect its report."
              : locale === "th"
                ? "กรุณาเลือกการทดลองที่ประมวลผลเสร็จแล้วจากทะเบียนการทดลอง"
                : "请从已完成的仿真实验记录进入报告页面。"}
          </p>
        </Card>
      </div>
    );
  }

  return <ReportClient reportId={reportId} />;
}
