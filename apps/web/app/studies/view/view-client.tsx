"use client";

import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { useEffect, useState } from "react";
import { ArrowRight, RotateCcw } from "lucide-react";
import { getStudyApi, StudyDetail } from "@/lib/api-client";
import { Locale, STUDY_TYPE_I18N, useLocale } from "@/lib/i18n";
import { Card, PlanBadge, StatusBadge } from "@/components/ui";

const VIEW_COPY: Record<
  Locale,
  {
    missingId: string;
    loading: string;
    eyebrow: string;
    latestReport: string;
    monitorRun: string;
    rerun: string;
    startRun: string;
    inputsEyebrow: string;
    studyType: string;
    country: string;
    thailand: string;
    category: string;
    productName: string;
    price: string;
    refPrice: string;
    competitors: string;
    panelVer: string;
    interpEyebrow: string;
    interpBody: string;
  }
> = {
  en: {
    missingId: "Missing experiment identifier.",
    loading: "Loading experiment specification…",
    eyebrow: "Simulation Experiment",
    latestReport: "Open Latest Report",
    monitorRun: "View Execution Progress",
    rerun: "Re-run Experiment",
    startRun: "Execute Simulation",
    inputsEyebrow: "Confirmed Parameter Specification",
    studyType: "Experimental Module",
    country: "Target Geography",
    thailand: "Thailand (77 Provinces, NSO)",
    category: "Category Key",
    productName: "Focal Offer / Venue",
    price: "Price / Check",
    refPrice: "Reference Anchor Price",
    competitors: "Competitor Alternatives",
    panelVer: "Benchmark Panel Version",
    interpEyebrow: "Methodological Scope Note",
    interpBody:
      "Outputs support comparative counterfactual evaluation. Demographic and household income distributions are calibrated to Thailand NSO public macro statistics; without empirical choice-experiment or transaction microdata overrides, choice probabilities and implied WTP represent prior-predictive estimates.",
  },
  th: {
    missingId: "ไม่พบรหัสการทดลอง",
    loading: "กำลังโหลดรายละเอียดการทดลอง…",
    eyebrow: "โครงการทดลองจำลอง",
    latestReport: "ดูรายงานล่าสุด",
    monitorRun: "ดูความคืบหน้าการประมวลผล",
    rerun: "ประมวลผลซ้ำ",
    startRun: "เริ่มประมวลผล",
    inputsEyebrow: "พารามิเตอร์การทดลองที่ยืนยันแล้ว",
    studyType: "โมดูลการทดลอง",
    country: "พื้นที่เป้าหมาย",
    thailand: "ประเทศไทย (77 จังหวัด, NSO)",
    category: "รหัสหมวดหมู่",
    productName: "สินค้า / สถานประกอบการ",
    price: "ราคา / ยอดต่อบิล",
    refPrice: "ราคาอ้างอิงในตลาด",
    competitors: "จำนวนคู่แข่งในชุดทางเลือก",
    panelVer: "เวอร์ชันชุดข้อมูลอ้างอิง",
    interpEyebrow: "คำชี้แจงขอบเขตการตีความผล",
    interpBody:
      "ผลลัพธ์ใช้สำหรับการเปรียบเทียบทางเลือกเชิงสัมพัทธ์ โครงสร้างประชากรและรายได้ปรับเทียบจากข้อมูลสถิติมหภาคของ NSO ประเทศไทย ทั้งนี้หากไม่มีข้อมูลการทดลองเลือกจริงหรือข้อมูลธุรกรรมมาสอบเทียบ ความน่าจะเป็นในการซื้อและค่า WTP จะถือเป็นค่าคาดการณ์ตั้งต้น (Prior Predictive Estimates)",
  },
  zh: {
    missingId: "缺少实验编号。",
    loading: "正在读取实验规格…",
    eyebrow: "离散选择实验项目",
    latestReport: "查看最新报告",
    monitorRun: "查看执行进度",
    rerun: "重新运行实验",
    startRun: "启动仿真计算",
    inputsEyebrow: "已确认的实验输入参数",
    studyType: "实验模块",
    country: "目标区域口径",
    thailand: "泰国（77 府，NSO 宏观校准）",
    category: "品类标识",
    productName: "焦点产品 / 点位名称",
    price: "设定价格 / 客单价",
    refPrice: "市场参考锚价",
    competitors: "纳入竞品数量",
    panelVer: "品类面板版本",
    interpEyebrow: "实证解读边界说明",
    interpBody:
      "本实验输出用于多方案反事实方向比较。人口结构与家庭收入分布已采用泰国国家统计局（NSO）公开宏观数据校准；在未接入受控选择实验或私有微观成交数据拟合前，购买概率与隐含支付意愿（WTP）均作为待验证先验预测指标披露。",
  },
};

export function StudyViewClient() {
  const { locale } = useLocale();
  const t = VIEW_COPY[locale];
  const searchParams = useSearchParams();
  const studyId = searchParams.get("id");
  const [study, setStudy] = useState<StudyDetail | null>(null);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!studyId) return;
    getStudyApi(studyId)
      .then(setStudy)
      .catch(err => setError(err instanceof Error ? err.message : "Failed to load experiment"));
  }, [studyId]);

  if (!studyId) {
    return <div className="p-8 text-sm text-neutral-400">{t.missingId}</div>;
  }
  if (error) {
    return (
      <div className="p-8 max-w-3xl mx-auto">
        <Card>
          <p className="text-sm text-rose-300">{error}</p>
        </Card>
      </div>
    );
  }
  if (!study) {
    return <div className="p-8 text-sm text-neutral-400">{t.loading}</div>;
  }

  const facts = study.facts || {};
  const canRun = ["READY", "FAILED_RECOVERABLE", "COMPLETED"].includes(study.status);
  const isRunning = [
    "QUEUED",
    "PREPARING_POPULATION",
    "COLLECTING_PUBLIC_EVIDENCE",
    "GENERATING_POPULATION",
    "RUNNING_AGENTS",
    "RUNNING_SIMULATION",
    "GENERATING_REPORT",
  ].includes(study.status);

  const studyTypeLabel =
    STUDY_TYPE_I18N[study.study_type]?.[locale]?.label || study.study_type;

  return (
    <div className="p-5 sm:p-8 max-w-4xl mx-auto space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-5">
        <div>
          <span className="eyebrow">{t.eyebrow}</span>
          <h1 className="text-2xl font-semibold text-white mt-2">{study.name}</h1>
          <div className="flex items-center gap-2 mt-3">
            <StatusBadge status={study.status as Parameters<typeof StatusBadge>[0]["status"]} />
            <PlanBadge plan={study.plan_code as Parameters<typeof PlanBadge>[0]["plan"]} />
          </div>
        </div>
        <div className="flex gap-2">
          {study.status === "COMPLETED" && (
            <Link
              href={`/studies/report?id=${encodeURIComponent(study.id)}`}
              className="btn-research-secondary"
            >
              {t.latestReport}
            </Link>
          )}
          {isRunning && (
            <Link
              href={`/studies/run?id=${encodeURIComponent(study.id)}&plan=${encodeURIComponent(study.plan_code)}`}
              className="btn-research-primary"
            >
              <ArrowRight size={14} />
              {t.monitorRun}
            </Link>
          )}
          {canRun && (
            <Link
              href={`/studies/run?id=${encodeURIComponent(study.id)}&plan=${encodeURIComponent(study.plan_code)}`}
              className="btn-research-primary"
            >
              {study.status === "COMPLETED" ? <RotateCcw size={14} /> : <ArrowRight size={14} />}
              {study.status === "COMPLETED" ? t.rerun : t.startRun}
            </Link>
          )}
        </div>
      </div>

      <Card>
        <span className="eyebrow">{t.inputsEyebrow}</span>
        <div className="mt-4 divide-y divide-neutral-900 text-sm">
          <Fact label={t.studyType} value={studyTypeLabel} />
          <Fact label={t.country} value={t.thailand} />
          <Fact label={t.category} value={facts.category} />
          <Fact label={t.productName} value={facts.product_name} />
          <Fact
            label={t.price}
            value={facts.price ? `฿${Number(facts.price).toLocaleString()}` : undefined}
          />
          <Fact
            label={t.refPrice}
            value={
              facts.reference_price
                ? `฿${Number(facts.reference_price).toLocaleString()}`
                : undefined
            }
          />
          <Fact
            label={t.competitors}
            value={
              Array.isArray(facts.competitor_data)
                ? String(facts.competitor_data.length)
                : "0"
            }
          />
          <Fact label={t.panelVer} value={facts.category_panel_version} />
        </div>
      </Card>

      <Card>
        <span className="eyebrow">{t.interpEyebrow}</span>
        <p className="text-sm text-neutral-300 mt-3 leading-relaxed">
          {t.interpBody}
        </p>
      </Card>
    </div>
  );
}

function Fact({ label, value }: { label: string; value: unknown }) {
  if (value === undefined || value === null || value === "") return null;
  return (
    <div className="flex justify-between gap-6 py-3">
      <span className="text-neutral-500">{label}</span>
      <span className="text-white text-right break-all">{String(value)}</span>
    </div>
  );
}
