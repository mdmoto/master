"use client";

import { useSearchParams } from "next/navigation";
import { Card } from "@/components/ui";
import { useLocale } from "@/lib/i18n";
import { RunProgressClient } from "../[id]/run/run-client";

export function RunQueryClient() {
  const { locale } = useLocale();
  const searchParams = useSearchParams();
  const studyId = searchParams.get("id");
  const planCode = searchParams.get("plan");

  if (!studyId) {
    return (
      <div className="p-8">
        <Card>
          <h2 className="text-base font-semibold text-white">
            {locale === "en"
              ? "Missing Experiment Identifier"
              : locale === "th"
                ? "ไม่พบรหัสการทดลอง"
                : "缺少实验编号"}
          </h2>
          <p className="text-xs text-neutral-400 mt-2">
            {locale === "en"
              ? "Initialize a simulation from the Experimental Design wizard first."
              : locale === "th"
                ? "กรุณาเริ่มสร้างการทดลองจากหน้ากำหนดพารามิเตอร์ก่อน"
                : "请先从实验参数配置流程发起推演。"}
          </p>
        </Card>
      </div>
    );
  }

  return <RunProgressClient studyId={studyId} planCode={planCode} />;
}
