"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import {
  AlertTriangle,
  ArrowRight,
  Check,
  Loader2,
  RotateCcw,
} from "lucide-react";
import { Card } from "@/components/ui";
import {
  getRunStatusApi,
  runSimulationApi,
  SimulationRunStatus,
} from "@/lib/api-client";
import { PLAN_META } from "@/lib/product-catalog";
import { Locale, PLAN_I18N, useLocale } from "@/lib/i18n";
import { cn } from "@/lib/utils";

type RunStatus = "running" | "completed" | "failed";
type PlanCode = keyof typeof PLAN_META;

function planMetaFor(code?: string | null) {
  if (code && code in PLAN_META) {
    return PLAN_META[code as PlanCode];
  }
  return PLAN_META.PROFESSIONAL;
}

function stagesForPlan(code: string | null | undefined, locale: Locale) {
  const plan = planMetaFor(code);
  const population = plan.population.toLocaleString();
  if (locale === "en") {
    return [
      {
        code: "COLLECTING_PUBLIC_EVIDENCE",
        label: "Scanning Public Market Metadata",
        detail: "Retrieving robots.txt-permitted product pages, public reviews, and category benchmarks in Thailand.",
      },
      {
        code: "COLLECTING_PUBLIC_EVIDENCE",
        label: "Auditing Source Provenance",
        detail: "Computing SHA-256 content hashes and excluding login-gated, duplicate, or unverified pages.",
      },
      {
        code: "GENERATING_POPULATION",
        label: "Synthesizing Thailand NSO Cohort",
        detail: "Sampling stratified household agents aligned with 77-province NSO income and demographic margins.",
      },
      {
        code: "RUNNING_AGENTS",
        label: "Evaluating Multi-Stage Decision Journey",
        detail: "Simulating awareness, comprehension, comparison, trust threshold, and bounded qualitative signals.",
      },
      {
        code: "RUNNING_SIMULATION",
        label: "Executing MNL & Monte Carlo Draws",
        detail: `Evaluating random-utility choice probabilities across ${population} synthetic consumers.`,
      },
      {
        code: "RUNNING_SIMULATION",
        label: "Computing Price Elasticity & Counterfactuals",
        detail: "Deriving P10–P90 prior-predictive intervals, scenario comparisons, and implied WTP.",
      },
      {
        code: "GENERATING_REPORT",
        label: "Compiling Lineage & Empirical Report",
        detail: "Recording dataset versions, calibration scope, and validation boundaries.",
      },
    ];
  }
  if (locale === "th") {
    return [
      {
        code: "COLLECTING_PUBLIC_EVIDENCE",
        label: "สืบค้นข้อมูลตลาดสาธารณะ",
        detail: "ดึงข้อมูลสินค้าสาธารณะ รีวิว และราคาเปรียบเทียบในประเทศไทยภายใต้ข้อกำหนด robots.txt",
      },
      {
        code: "COLLECTING_PUBLIC_EVIDENCE",
        label: "ตรวจสอบแหล่งที่มาและความน่าเชื่อถือ",
        detail: "คำนวณค่าแฮช SHA-256 และคัดกรองข้อมูลซ้ำซ้อนหรือหน้าที่ต้องเข้าสู่ระบบออก",
      },
      {
        code: "GENERATING_POPULATION",
        label: "สังเคราะห์ประชากรตามโครงสร้าง NSO ไทย",
        detail: "สุ่มตัวแทนครัวเรือนแบบแบ่งชั้นภูมิให้สอดคล้องกับข้อมูลประชากรและรายได้ทั้ง 77 จังหวัด",
      },
      {
        code: "RUNNING_AGENTS",
        label: "จำลองลำดับขั้นการตัดสินใจของผู้บริโภค",
        detail: "ประเมินการรับรู้ ความเข้าใจ การเปรียบเทียบ ความเชื่อมั่น และสกัดสัญญาณเชิงคุณภาพ",
      },
      {
        code: "RUNNING_SIMULATION",
        label: "คำนวณสมการ MNL และสุ่ม Monte Carlo",
        detail: `ประมวลผลความน่าจะเป็นในการเลือกซื้อจากตัวแทนผู้บริโภคสังเคราะห์ ${population} ราย`,
      },
      {
        code: "RUNNING_SIMULATION",
        label: "วิเคราะห์ความยืดหยุ่นราคาและสถานการณ์จำลอง",
        detail: "คำนวณช่วงคาดการณ์ P10–P90 เปรียบเทียบทางเลือก และค่าความเต็มใจจ่าย (WTP)",
      },
      {
        code: "GENERATING_REPORT",
        label: "เรียบเรียงรายงานและประวัติชุดข้อมูล",
        detail: "บันทึกเวอร์ชันแบบจำลอง ขอบเขตการปรับเทียบ และข้อจำกัดเชิงประจักษ์",
      },
    ];
  }
  return [
    {
      code: "COLLECTING_PUBLIC_EVIDENCE",
      label: "检索公开市场与商品元数据",
      detail: "按 robots.txt 规范读取泰国公开商品页、公开评测与品类价格基准。",
    },
    {
      code: "COLLECTING_PUBLIC_EVIDENCE",
      label: "审计证据血缘与完整性",
      detail: "计算页面 SHA-256 摘要，自动剔除重复索引与受限页面。",
    },
    {
      code: "GENERATING_POPULATION",
      label: "生成泰国 NSO 分层合成样本",
      detail: "对齐泰国 77 府人口结构、家庭收入分位与区域支出乘数生成合成个体。",
    },
    {
      code: "RUNNING_AGENTS",
      label: "推演多阶段消费决策路径",
      detail: "评估注意、理解、信息检索、竞品比较、信任门槛与受限定性弱信号。",
    },
    {
      code: "RUNNING_SIMULATION",
      label: "求解 MNL 效用与蒙特卡洛抽样",
      detail: `对 ${population} 名合成消费者样本执行多轮参数扰动与选择概率计算。`,
    },
    {
      code: "RUNNING_SIMULATION",
      label: "计算价格弹性与反事实情景",
      detail: "导出 P10–P90 先验预测区间、情景对照表与边际支付意愿（WTP）。",
    },
    {
      code: "GENERATING_REPORT",
      label: "编译数据血缘与实证报告",
      detail: "汇总结论指标、模型版本快照及校准/验证双层范围声明。",
    },
  ];
}

const STAGE_RANK: Record<string, number> = {
  QUEUED: -2,
  PREPARING_POPULATION: -1,
  COLLECTING_PUBLIC_EVIDENCE: 0,
  GENERATING_POPULATION: 2,
  RUNNING_AGENTS: 3,
  RUNNING_SIMULATION: 4,
  GENERATING_REPORT: 6,
  COMPLETED: 7,
};

function createRequestKey(): string {
  const nonce =
    typeof crypto !== "undefined" && "randomUUID" in crypto
      ? crypto.randomUUID()
      : `${Date.now()}-${Math.random().toString(36).slice(2)}`;
  return `web-${nonce}`;
}

export function RunProgressClient({
  studyId,
  planCode,
}: {
  studyId: string;
  planCode?: string | null;
}) {
  const { locale } = useLocale();
  const [status, setStatus] = useState<RunStatus>("running");
  const [reportId, setReportId] = useState<string | null>(null);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [elapsed, setElapsed] = useState(0);
  const [attempt, setAttempt] = useState(0);
  const [serverStatus, setServerStatus] =
    useState<SimulationRunStatus | null>(null);

  const storageKey = useMemo(
    () => `market-twin-run:${studyId}:${planCode || "stored-plan"}`,
    [studyId, planCode],
  );

  const copy = {
    en: {
      failJob: "Simulation task did not complete. Please verify your parameters and Gemini API credential, then retry.",
      failPoll: "Unable to poll simulation status from backend. Return to the Experiment Registry and try again.",
      noJobId: "Backend accepted the request without returning a job identifier.",
      execErr: "Simulation execution failed.",
      doneTitle: "Simulation Completed",
      doneMeta: (t: string, id: string) => `Elapsed ${t} · Report ID ${id}`,
      openReport: "Inspect Report",
      failTitle: "Simulation Interrupted",
      retryBtn: "Re-run Experiment",
      runningEyebrow: (lbl: string) => `Executing ${lbl}`,
      submitting: "Dispatching simulation job to engine…",
      elapsedMeta: (t: string, pct?: number) =>
        `Elapsed ${t}${pct !== undefined ? ` · Progress ${pct}%` : ""}`,
      bgSafe: "Computation runs asynchronously on the simulation server; you may return to this experiment at any time.",
      stagesEyebrow: "Pipeline Execution Stages",
    },
    th: {
      failJob: "การประมวลผลไม่สำเร็จ กรุณาตรวจสอบตัวแปรและคีย์ Gemini API แล้วลองใหม่อีกครั้ง",
      failPoll: "ไม่สามารถอ่านสถานะจากเซิร์ฟเวอร์ประมวลผลได้ กรุณากลับไปยังทะเบียนการทดลองแล้วลองใหม่",
      noJobId: "เซิร์ฟเวอร์รับคำขอแล้วแต่ไม่ได้ส่งรหัสงานกลับมา",
      execErr: "การประมวลผลแบบจำลองขัดข้อง",
      doneTitle: "การจำลองเสร็จสมบูรณ์",
      doneMeta: (t: string, id: string) => `ใช้เวลา ${t} · รหัสรายงาน ${id}`,
      openReport: "เปิดรายงานผล",
      failTitle: "การประมวลผลหยุดชะงัก",
      retryBtn: "ประมวลผลใหม่อีกครั้ง",
      runningEyebrow: (lbl: string) => `กำลังรัน ${lbl}`,
      submitting: "กำลังส่งงานไปยังเครื่องมือจำลอง…",
      elapsedMeta: (t: string, pct?: number) =>
        `เวลาที่ผ่านไป ${t}${pct !== undefined ? ` · ความคืบหน้า ${pct}%` : ""}`,
      bgSafe: "เซิร์ฟเวอร์กำลังประมวลผลแบบอะซิงโครนัส คุณสามารถกลับมาตรวจสอบความคืบหน้าได้ตลอดเวลา",
      stagesEyebrow: "ลำดับขั้นตอนการประมวลผล",
    },
    zh: {
      failJob: "后台仿真任务未能完成，请检查实验参数及 Gemini API 密钥配置后重试。",
      failPoll: "暂时无法读取仿真服务状态，请确认后端运行状态后重试。",
      noJobId: "仿真服务已接收请求，但未返回任务编号。",
      execErr: "仿真计算执行异常。",
      doneTitle: "离散选择仿真已完成",
      doneMeta: (t: string, id: string) => `计算耗时 ${t} · 报告编号 ${id}`,
      openReport: "查看实验报告",
      failTitle: "仿真计算中断",
      retryBtn: "重新运行",
      runningEyebrow: (lbl: string) => `正在执行 · ${lbl}`,
      submitting: "正在向仿真引擎提交计算任务…",
      elapsedMeta: (t: string, pct?: number) =>
        `已运行 ${t}${pct !== undefined ? ` · 节点进度 ${pct}%` : ""}`,
      bgSafe: "仿真计算在服务端异步执行，稍后重新进入实验详情页即可查看最新进度。",
      stagesEyebrow: "计算流水线阶段",
    },
  }[locale];

  useEffect(() => {
    if (status !== "running") return;
    const timer = window.setInterval(() => setElapsed(value => value + 1), 1000);
    return () => window.clearInterval(timer);
  }, [status, attempt]);

  useEffect(() => {
    let active = true;
    let pollTimer: number | null = null;
    let consecutivePollErrors = 0;

    const finish = (nextReportId: string) => {
      if (!active) return;
      window.localStorage.removeItem(storageKey);
      setReportId(nextReportId);
      setStatus("completed");
    };

    const fail = (message: string) => {
      if (!active) return;
      window.localStorage.removeItem(storageKey);
      setErrorMessage(message);
      setStatus("failed");
    };

    const poll = async (runJobId: string) => {
      if (!active) return;
      try {
        const current = await getRunStatusApi(runJobId);
        if (!active) return;
        consecutivePollErrors = 0;
        setServerStatus(current);
        if (current.status === "COMPLETED" && current.report_id) {
          finish(current.report_id);
          return;
        }
        if (current.status === "FAILED") {
          fail(copy.failJob);
          return;
        }
        pollTimer = window.setTimeout(() => poll(runJobId), 5000);
      } catch {
        consecutivePollErrors += 1;
        if (consecutivePollErrors >= 6) {
          fail(copy.failPoll);
          return;
        }
        pollTimer = window.setTimeout(() => poll(runJobId), 8000);
      }
    };

    const startOrResume = async () => {
      setStatus("running");
      setReportId(null);
      setErrorMessage(null);
      setServerStatus(null);
      setElapsed(0);

      let requestKey = "";
      let savedRunJobId = "";
      try {
        const saved = JSON.parse(
          window.localStorage.getItem(storageKey) || "{}",
        ) as { requestKey?: string; runJobId?: string };
        requestKey = saved.requestKey || "";
        savedRunJobId = saved.runJobId || "";
      } catch {
        window.localStorage.removeItem(storageKey);
      }
      if (savedRunJobId) {
        await poll(savedRunJobId);
        return;
      }
      if (!requestKey) {
        requestKey = createRequestKey();
        window.localStorage.setItem(
          storageKey,
          JSON.stringify({ requestKey }),
        );
      }

      try {
        const result = await runSimulationApi({
          study_id: studyId,
          plan_code: planCode || undefined,
          idempotency_key: requestKey,
        });
        if (!active) return;
        if (result.report_id && !result.run_job_id) {
          finish(result.report_id);
          return;
        }
        if (!result.run_job_id) {
          throw new Error(copy.noJobId);
        }
        window.localStorage.setItem(
          storageKey,
          JSON.stringify({
            requestKey,
            runJobId: result.run_job_id,
          }),
        );
        if (result.status) {
          setServerStatus(result as SimulationRunStatus);
        }
        await poll(result.run_job_id);
      } catch (error) {
        fail(error instanceof Error ? error.message : copy.execErr);
      }
    };

    startOrResume();
    return () => {
      active = false;
      if (pollTimer !== null) window.clearTimeout(pollTimer);
    };
  }, [studyId, planCode, attempt, storageKey]);

  const retry = () => {
    window.localStorage.removeItem(storageKey);
    setAttempt(value => value + 1);
  };
  const formatElapsed = (seconds: number) =>
    `${Math.floor(seconds / 60)}:${(seconds % 60).toString().padStart(2, "0")}`;
  const activeRank = STAGE_RANK[serverStatus?.stage || "QUEUED"] ?? -2;
  const displayPlanCode = (serverStatus?.plan_code || planCode || "PROFESSIONAL") as PlanCode;
  const displayPlanLabel =
    PLAN_I18N[displayPlanCode]?.[locale]?.label || planMetaFor(displayPlanCode).label;
  const serverStages = stagesForPlan(displayPlanCode, locale);

  return (
    <div className="max-w-3xl mx-auto p-5 sm:p-8 space-y-8">
      <Card className="text-center py-10">
        {status === "completed" && reportId ? (
          <div className="space-y-3">
            <div className="w-10 h-10 rounded-full bg-white text-black font-bold flex items-center justify-center mx-auto text-lg">
              ✓
            </div>
            <h2 className="text-xl font-semibold text-white tracking-tight">
              {copy.doneTitle}
            </h2>
            <p className="text-xs text-neutral-400 font-light">
              {copy.doneMeta(formatElapsed(elapsed), reportId)}
            </p>
            <Link
              href={`/studies/report?id=${encodeURIComponent(reportId)}`}
              className="btn-research-primary inline-flex mt-2"
            >
              {copy.openReport} <ArrowRight size={14} />
            </Link>
          </div>
        ) : status === "failed" ? (
          <div className="space-y-3">
            <AlertTriangle size={24} className="text-red-400 mx-auto" />
            <h2 className="text-xl font-semibold text-white tracking-tight">
              {copy.failTitle}
            </h2>
            <p className="text-xs text-red-300/80 max-w-lg mx-auto">
              {errorMessage}
            </p>
            <button
              onClick={retry}
              className="btn-research-secondary inline-flex mt-2"
            >
              <RotateCcw size={14} /> {copy.retryBtn}
            </button>
          </div>
        ) : (
          <div className="space-y-3">
            <Loader2 size={22} className="animate-spin text-white mx-auto" />
            <div className="eyebrow">{copy.runningEyebrow(displayPlanLabel)}</div>
            <h2 className="text-xl font-semibold text-white tracking-tight">
              {serverStatus?.stage_label || copy.submitting}
            </h2>
            <p className="text-xs text-neutral-400 font-mono tabular-nums">
              {copy.elapsedMeta(
                formatElapsed(elapsed),
                serverStatus?.progress_percent,
              )}
            </p>
            <p className="text-[11px] text-emerald-300/80">{copy.bgSafe}</p>
          </div>
        )}
      </Card>

      <div className="space-y-3">
        <span className="eyebrow">{copy.stagesEyebrow}</span>
        <div className="space-y-2">
          {serverStages.map((stage, index) => {
            const completed = status === "completed" || activeRank > index;
            const active = status === "running" && activeRank === index;
            return (
              <Card
                key={`${stage.label}-${index}`}
                className={cn(
                  "!p-4",
                  completed && "border-neutral-700",
                  active && "border-blue-500/60 bg-blue-500/[0.04]",
                  status === "failed" && "border-red-950",
                )}
              >
                <div className="flex items-center gap-4">
                  <div
                    className={cn(
                      "w-7 h-7 rounded-full flex items-center justify-center text-xs font-mono font-medium shrink-0",
                      completed
                        ? "bg-white text-black"
                        : active
                          ? "bg-blue-500 text-white"
                          : status === "failed"
                            ? "bg-red-950 text-red-300 border border-red-900"
                            : "bg-neutral-900 text-neutral-400 border border-neutral-800",
                    )}
                  >
                    {completed ? <Check size={14} /> : index + 1}
                  </div>
                  <div>
                    <div className="text-xs font-semibold text-white">
                      {stage.label}
                    </div>
                    <p className="text-[11px] text-neutral-400 font-light mt-0.5">
                      {stage.detail}
                    </p>
                  </div>
                </div>
              </Card>
            );
          })}
        </div>
      </div>
    </div>
  );
}
