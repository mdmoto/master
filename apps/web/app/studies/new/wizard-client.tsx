"use client";

import { useState, useCallback } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { Check, ChevronRight, ImagePlus, Plus, X, Link as LinkIcon } from "lucide-react";
import { STUDY_TYPE_META, PLAN_META, TEMPLATES } from "@/lib/product-catalog";
import { getStoredAiApiKey, setStoredAiApiKey } from "@/lib/api-client";
import { Locale, useLocale, STUDY_TYPE_I18N, PLAN_I18N } from "@/lib/i18n";
import { Card, Input } from "@/components/ui";
import { cn } from "@/lib/utils";

type StudyType = keyof typeof STUDY_TYPE_META;
type PlanCode = keyof typeof PLAN_META;
type CountryCode = "TH";

interface WizardState {
  country_code: CountryCode;
  study_type: StudyType | null;
  name: string;
  description: string;
  product_name: string;
  product_image_data_url: string;
  category: string;
  price: string;
  reference_price: string;
  variable_cost: string;
  selling_points: string[];
  competitors: string[];
  url: string;
  research_urls: string[];
  plan_code: PlanCode;
  business_questions: string[];
  venue_type: string;
  location_text: string;
  average_check: string;
  capacity: string;
  opening_hours: string;
  creative_format: string;
  channel: string;
  creative_content: string;
  preset_scenarios: Array<Record<string, unknown>>;
  template_key: string;
  marketplaces: string[];
  shipping_fee: string;
  delivery_days: string;
  cod_available: boolean;
  official_store: boolean;
  venue_history_text: string;
}

const INIT_STATE: WizardState = {
  country_code: "TH",
  study_type: null,
  name: "",
  description: "",
  product_name: "",
  product_image_data_url: "",
  category: "GENERIC_CONSUMER_PRODUCT",
  price: "",
  reference_price: "",
  variable_cost: "",
  selling_points: [""],
  competitors: [""],
  url: "",
  research_urls: [""],
  plan_code: "STANDARD",
  business_questions: [],
  venue_type: "RESTAURANT",
  location_text: "",
  average_check: "",
  capacity: "",
  opening_hours: "",
  creative_format: "IMAGE",
  channel: "META",
  creative_content: "",
  preset_scenarios: [],
  template_key: "",
  marketplaces: ["Shopee", "Lazada", "TikTok Shop"],
  shipping_fee: "0",
  delivery_days: "4",
  cod_available: true,
  official_store: false,
  venue_history_text: "",
};

export interface MarketCalibrationScope {
  population_demographics: string;
  income_tier_distribution: string;
  regional_income_spread: string;
  choice_coefficients: "localized_expert_prior" | "unvalidated_cross_market_prior" | "validated";
  behavioral_traits: "localized_expert_prior" | "unvalidated_cross_market_prior" | "validated";
}

export function marketTagFromScope(scope: MarketCalibrationScope): { tag: string; detailSuffix: string } {
  if (scope.choice_coefficients === "localized_expert_prior") {
    return { tag: "本地化先验", detailSuffix: "本地化先验" };
  }
  return { tag: "迁移先验", detailSuffix: "迁移先验" };
}

export const MARKET_CONFIG: Record<string, {
  name: string;
  currency: string;
  symbol: string;
  priceExample: string;
  areas: string;
  source: string;
  marketplaces: string[];
  calibrationScope: MarketCalibrationScope;
}> = {
  TH: {
    name: "泰国",
    currency: "THB",
    symbol: "฿",
    priceExample: "500",
    areas: "77 府",
    source: "NSO",
    marketplaces: ["Shopee Thailand", "Lazada Thailand", "TikTok Shop Thailand"],
    calibrationScope: {
      population_demographics: "official_macro_calibrated",
      income_tier_distribution: "official_macro_calibrated",
      regional_income_spread: "official_macro_calibrated",
      choice_coefficients: "localized_expert_prior",
      behavioral_traits: "localized_expert_prior",
    },
  },
};

function parseVenueHistory(value: string) {
  return value
    .split(/\n+/)
    .map(line => line.trim())
    .filter(Boolean)
    .map(line => line.split(/[,，\t]+/).map(item => item.trim()))
    .map(parts => {
      if (/^\d{4}-\d{1,2}-\d{1,2}$/.test(parts[0] || "")) {
        return {
          date: parts[0],
          hour: Number(String(parts[1] || "").replace(/:00$/, "")),
          visits: Number(parts[2]),
          service_minutes: parts[3] ? Number(parts[3]) : undefined,
        };
      }
      return {
        location_label: parts[0],
        average_daily_visits: Number(parts[1]),
      };
    })
    .filter(row => (
      ("visits" in row && Number.isFinite(row.visits))
      || ("average_daily_visits" in row && Number.isFinite(row.average_daily_visits))
    ));
}

async function compressImageForStudy(file: File): Promise<string> {
  if (!file.type.startsWith("image/")) {
    throw new Error("Please upload a JPG, PNG, or WebP image.");
  }
  if (file.size > 12 * 1024 * 1024) {
    throw new Error("Image file size must not exceed 12 MB.");
  }
  const bitmap = await createImageBitmap(file);
  const longestSide = Math.max(bitmap.width, bitmap.height);
  const scale = Math.min(1, 1200 / longestSide);
  const canvas = document.createElement("canvas");
  canvas.width = Math.max(1, Math.round(bitmap.width * scale));
  canvas.height = Math.max(1, Math.round(bitmap.height * scale));
  canvas.getContext("2d")?.drawImage(bitmap, 0, 0, canvas.width, canvas.height);
  bitmap.close();
  const dataUrl = canvas.toDataURL("image/jpeg", 0.8);
  if (dataUrl.length > 780_000) {
    throw new Error("Compressed image exceeds size threshold; please crop and retry.");
  }
  return dataUrl;
}

const RESEARCH_QUESTIONS: Record<string, Record<Locale, string[]>> = {
  PRODUCT_VALIDATION: {
    en: [
      "Which THB price tier maximizes choice probability across target strata?",
      "Which household income and regional strata exhibit highest adoption propensity?",
      "What are the primary funnel attrition barriers (awareness vs. trust vs. price)?",
      "Which distribution channel yields the highest relative purchase index?",
      "How does the focal product substitute against incumbent alternatives?",
    ],
    th: [
      "ระดับราคาใด (บาท) ที่ให้อัตราการตัดสินใจซื้อสูงสุดในกลุ่มเป้าหมาย?",
      "กลุ่มระดับรายได้ครัวเรือนและภูมิภาคใดมีแนวโน้มยอมรับสินค้าสูงสุด?",
      "อุปสรรคหลักในการตัดสินใจซื้ออยู่ที่ขั้นตอนใด (การรับรู้ ความเชื่อมั่น หรือราคา)?",
      "ช่องทางจัดจำหน่ายใดให้ดัชนีความเหมาะสมสูงสุด?",
      "สินค้าเป้าหมายมีอัตราการทดแทนคู่แข่งเดิมในตลาดอย่างไร?",
    ],
    zh: [
      "哪个泰铢价格梯度在目标分层客群中的选择概率最高？",
      "哪些家庭收入分位与地理区域的采纳倾向最强？",
      "转化漏斗的主要流失阻力集中在认知、信任还是价格？",
      "哪个分发渠道具备最高的相对购买适配指数？",
      "目标测试商品相对于既有竞品的替代优劣势如何？",
    ],
  },
  PRICING_STUDY: {
    en: [
      "At which price point is the relative revenue index maximized?",
      "At which price point is the contribution margin index maximized?",
      "What share of the eligible cohort exhibits high price elasticity?",
      "How severely does an upward price shift depress choice share?",
    ],
    th: [
      "ระดับราคาใดทำให้ดัชนีรายได้สัมพัทธ์สูงสุด?",
      "ระดับราคาใดทำให้ดัชนีกำไรส่วนเกินสูงสุด?",
      "สัดส่วนผู้บริโภคที่มีความอ่อนไหวต่อราคาสูงคิดเป็นเท่าใด?",
      "การปรับขึ้นราคามีผลกระทบต่อความน่าจะเป็นในการเลือกซื้อมากน้อยเพียงใด?",
    ],
    zh: [
      "哪个价格点对应相对收益指数峰值？",
      "哪个价格点对应边际毛利指数最优解？",
      "高价格弹性敏感人群在目标样本中的占比是多少？",
      "价格上调对模型选择概率的边际抑制幅度有多大？",
    ],
  },
  VENUE_STUDY: {
    en: [
      "Which demographic and residential strata form the primary catchment?",
      "Is the proposed average check aligned with local expenditure multipliers?",
      "What are the primary visit frictions (accessibility vs. saturation)?",
      "Which operating configuration warrants empirical field pilot testing?",
    ],
    th: [
      "ประชากรกลุ่มใดเป็นกลุ่มลูกค้าหลักในพื้นที่ให้บริการ?",
      "ยอดใช้จ่ายเฉลี่ยต่อบิลสอดคล้องกับระดับรายจ่ายในพื้นที่หรือไม่?",
      "อุปสรรคหลักในการเข้าใช้บริการคืออะไร (การเดินทางหรือความหนาแน่นคู่แข่ง)?",
      "รูปแบบการดำเนินงานใดเหมาะสมที่สุดสำหรับการทดสอบภาคสนาม?",
    ],
    zh: [
      "哪些人口统计与收入分层构成核心到店客群？",
      "设定客单价与所在府域支出乘数是否匹配？",
      "主要到店摩擦来自可达性阻力还是竞品饱和？",
      "哪种经营配置方案最值得开展实地试运行回测？",
    ],
  },
  SITE_COMPARISON: {
    en: [
      "Which candidate site achieves the highest composite spatial score?",
      "How large is the 15-minute walking catchment population differential?",
      "How do travel accessibility and local POI saturation trade off across sites?",
    ],
    th: [
      "ทำเลตัวเลือกใดได้คะแนนศักยภาพเชิงพื้นที่รวมสูงสุด?",
      "จำนวนประชากรในรัศมีเดินเท้า 15 นาทีของแต่ละทำเลแตกต่างกันเพียงใด?",
      "ความสะดวกในการเข้าถึงเทียบกับความอิ่มตัวของคู่แข่งในแต่ละย่านเป็นอย่างไร?",
    ],
    zh: [
      "哪个候选点位的综合空间评分相对最高？",
      "各候选点位 15 分钟步行等时圈常住人口差异有多大？",
      "交通可达性与周边竞品饱和度在各点位间如何权衡？",
    ],
  },
  CREATIVE_TEST: {
    en: [
      "Which communication stimulus achieves the highest comprehension rate?",
      "Which stimulus generates stronger trust threshold and action propensity?",
      "What are the dominant misinterpretations or rejection triggers?",
    ],
    th: [
      "สื่อสิ่งเร้าชุดใดสร้างความเข้าใจในคุณค่าสินค้าได้ชัดเจนที่สุด?",
      "สื่อชุดใดสร้างความไว้วางใจและแนวโน้มการตัดสินใจได้สูงกว่า?",
      "สาเหตุหลักของความเข้าใจคลาดเคลื่อนหรือการปฏิเสธสื่อคืออะไร?",
    ],
    zh: [
      "哪组信息刺激在理解度阶段表现最优？",
      "哪组刺激的信任建立与行动倾向概率更高？",
      "受众产生误解或放弃行动的主要触发点是什么？",
    ],
  },
  OPERATING_SCENARIO: {
    en: [
      "How do operating-hour shifts alter daily visit opportunity priors?",
      "What are the peak-hour capacity utilization and queue risks?",
      "Which service capacity scenario balances throughput and utilization?",
    ],
    th: [
      "การปรับเวลาเปิดทำการส่งผลต่อโอกาสการเข้าใช้บริการรายวันอย่างไร?",
      "ความเสี่ยงในการรอคิวและอัตราการใช้ความจุสูงสุดในช่วงพีคเป็นอย่างไร?",
      "แผนการจัดสรรความจุใดให้ความสมดุลสูงสุดก่อนทดสอบจริง?",
    ],
    zh: [
      "营业时段调整如何影响分时访问机会先验？",
      "峰值容量占用率与排队流失风险处于什么水平？",
      "哪种服务容量配置在吞吐量与利用率之间更均衡？",
    ],
  },
  DEFAULT: {
    en: [
      "Which demographic strata show highest adoption probability?",
      "What are the primary utility barriers and parameter sensitivities?",
      "How does the focal option perform against the outside option?",
      "Which counterfactual scenario performs best?",
    ],
    th: [
      "กลุ่มประชากรใดมีแนวโน้มการยอมรับสูงสุด?",
      "อุปสรรคหลักและความอ่อนไหวของพารามิเตอร์อยู่ที่จุดใด?",
      "ทางเลือกเป้าหมายเปรียบเทียบกับคู่แข่งและทางเลือกไม่ซื้อเป็นอย่างไร?",
      "สถานการณ์จำลองใดให้ผลลัพธ์เหมาะสมที่สุด?",
    ],
    zh: [
      "哪些人口统计分层表现出最高的采纳概率？",
      "主要效用阻力与关键参数敏感点是什么？",
      "目标测试样本相对于竞品集与外部不购买项表现如何？",
      "哪组反事实情景综合表现最优？",
    ],
  },
};

function getQuestions(type: StudyType | null, locale: Locale) {
  const bucket = (type && RESEARCH_QUESTIONS[type]) || RESEARCH_QUESTIONS.DEFAULT;
  return bucket[locale];
}

export function NewStudyWizard() {
  const router = useRouter();
  const params = useSearchParams();
  const typeParam = params.get("type");
  const initialType = typeParam && typeParam in STUDY_TYPE_META ? typeParam as StudyType : null;
  const initialCategory = params.get("category");
  const initialTemplate = TEMPLATES.find(item => item.id === params.get("template"));
  const templateDefaults = (initialTemplate?.defaults || {}) as Partial<WizardState> & {
    scenarios?: Array<Record<string, unknown>>;
  };

  const [step, setStep] = useState(initialType ? 2 : 1);
  const [state, setState] = useState<WizardState>({
    ...INIT_STATE,
    ...templateDefaults,
    study_type: initialType,
    category: initialType && ["PRODUCT_VALIDATION", "PRICING_STUDY", "CREATIVE_TEST"].includes(initialType)
      ? initialCategory || INIT_STATE.category
      : INIT_STATE.category,
    venue_type: templateDefaults.venue_type || initialCategory || INIT_STATE.venue_type,
    selling_points: templateDefaults.selling_points || INIT_STATE.selling_points,
    preset_scenarios: templateDefaults.scenarios || INIT_STATE.preset_scenarios,
    template_key: initialTemplate?.key === "ecommerce"
      ? "ECOMMERCE"
      : initialTemplate?.key?.toUpperCase() || "",
  });

  const update = useCallback((updates: Partial<WizardState>) => {
    setState(prev => ({ ...prev, ...updates }));
  }, []);

  const { locale } = useLocale();
  const [submitting, setSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);

  const handleSubmit = async () => {
    if (submitting) return;
    setSubmitting(true);
    setSubmitError(null);
    try {
      const { createStudyApi, confirmStudyApi } = await import("@/lib/api-client");
      const isOffline = Boolean(
        state.study_type
        && ["VENUE_STUDY", "SITE_COMPARISON", "OPERATING_SCENARIO"].includes(state.study_type),
      );
      const candidateLocations = state.study_type === "SITE_COMPARISON"
        ? state.location_text.split(/[;\n、]+/).map(value => value.trim()).filter(Boolean)
        : [];
      const study = await createStudyApi({
        name: state.name || "Untitled Thailand Simulation",
        study_type: state.study_type || "PRODUCT_VALIDATION",
        country_code: state.country_code,
        plan_code: state.plan_code,
        template_key: state.template_key || undefined,
        product_name: state.product_name,
        product_image_data_url: state.product_image_data_url || undefined,
        category: state.category,
        price: state.price ? Number(state.price) : undefined,
        reference_price: state.reference_price ? Number(state.reference_price) : undefined,
        variable_cost: state.variable_cost ? Number(state.variable_cost) : undefined,
        url: state.url,
        research_urls: state.research_urls.filter(Boolean),
        description: state.description,
        selling_points: state.selling_points.filter(Boolean),
        competitors: state.competitors.filter(Boolean),
        business_questions: state.business_questions,
        venue_type: isOffline ? state.venue_type : undefined,
        average_check: state.average_check ? Number(state.average_check) : undefined,
        capacity: state.capacity ? Number(state.capacity) : undefined,
        opening_hours: state.opening_hours || undefined,
        creative_format: state.study_type === "CREATIVE_TEST" ? state.creative_format : undefined,
        channel: state.study_type === "CREATIVE_TEST" ? state.channel : undefined,
        location: isOffline && state.study_type !== "SITE_COMPARISON" && state.location_text
          ? { label: state.location_text }
          : undefined,
        candidate_locations: candidateLocations.map(label => ({ label })),
        venue_history: isOffline
          ? parseVenueHistory(state.venue_history_text)
          : undefined,
        scenarios: candidateLocations.length
          ? candidateLocations.map(label => ({
              name: label,
              price: Number(state.average_check),
            }))
          : state.preset_scenarios,
        marketplaces: state.template_key === "ECOMMERCE" ? state.marketplaces : undefined,
        shipping_fee: state.template_key === "ECOMMERCE" ? Number(state.shipping_fee) : undefined,
        delivery_days: state.template_key === "ECOMMERCE" ? Number(state.delivery_days) : undefined,
        cod_available: state.template_key === "ECOMMERCE" ? state.cod_available : undefined,
        official_store: state.template_key === "ECOMMERCE" ? state.official_store : undefined,
      });

      await confirmStudyApi(study.id);
      router.push(`/studies/run?id=${encodeURIComponent(study.id)}&plan=${encodeURIComponent(state.plan_code)}`);
    } catch (err) {
      console.error("API submission error:", err);
      setSubmitError(
        err instanceof Error
          ? err.message
          : locale === "en"
            ? "Failed to submit experiment to simulation backend. Verify local/remote API connection."
            : locale === "th"
              ? "ไม่สามารถส่งข้อมูลไปยังเซิร์ฟเวอร์จำลองได้ กรุณาตรวจสอบการเชื่อมต่อ API"
              : "实验提交失败，请确认仿真后端服务已启动并可访问。",
      );
    } finally {
      setSubmitting(false);
    }
  };

  const STEPS = [
    { label: locale === "en" ? "1. Module" : locale === "th" ? "1. โมดูลวิจัย" : "1. 实验模块" },
    { label: locale === "en" ? "2. Parameters" : locale === "th" ? "2. ตัวแปรนำเข้า" : "2. 变量录入" },
    { label: locale === "en" ? "3. Priors Audit" : locale === "th" ? "3. ตรวจสอบสมมติฐาน" : "3. 先验审计" },
    { label: locale === "en" ? "4. Hypotheses" : locale === "th" ? "4. คำถามวิจัย" : "4. 研究问题" },
    { label: locale === "en" ? "5. Cohort & LLM" : locale === "th" ? "5. กลุ่มตัวอย่าง & API" : "5. 抽样与推理" },
  ];

  return (
    <div className="max-w-4xl mx-auto p-5 sm:p-8 space-y-8">
      <div className="flex items-center gap-2 pb-6 border-b border-neutral-900">
        {STEPS.map((s, i) => {
          const num = i + 1;
          const done = step > num;
          const active = step === num;
          return (
            <div key={i} className="flex items-center gap-2 flex-1">
              <div
                className={cn(
                  "w-6 h-6 rounded-full text-xs font-mono font-semibold flex items-center justify-center shrink-0 transition-colors",
                  done ? "bg-white text-black" :
                  active ? "bg-neutral-800 text-white border border-neutral-600" :
                  "bg-neutral-950 text-neutral-600 border border-neutral-900"
                )}
              >
                {done ? "✓" : num}
              </div>
              <span className={cn(
                "text-xs font-medium hidden sm:block truncate transition-colors",
                active ? "text-white" : done ? "text-neutral-300" : "text-neutral-600"
              )}>
                {s.label}
              </span>
              {i < STEPS.length - 1 && (
                <div className={cn(
                  "flex-1 h-px mx-1 transition-colors",
                  done ? "bg-neutral-500" : "bg-neutral-900"
                )} />
              )}
            </div>
          );
        })}
      </div>

      <div key={step}>
        {step === 1 && <Step1 state={state} update={update} onNext={() => setStep(2)} />}
        {step === 2 && <Step2 state={state} update={update} onNext={() => setStep(3)} onBack={() => setStep(1)} />}
        {step === 3 && <Step3 state={state} onNext={() => setStep(4)} onBack={() => setStep(2)} />}
        {step === 4 && <Step4 state={state} update={update} onNext={() => setStep(5)} onBack={() => setStep(3)} />}
        {step === 5 && (
          <Step5
            state={state}
            update={update}
            onBack={() => setStep(4)}
            onSubmit={handleSubmit}
            submitting={submitting}
          />
        )}
      </div>
      {submitError && (
        <div className="p-3 rounded-lg border border-rose-900 bg-rose-950/30 text-xs text-rose-300">
          {submitError}
        </div>
      )}
    </div>
  );
}

// ─────────────────────────────────────────
// Step 1: Study Type
// ─────────────────────────────────────────
function Step1({ state, update, onNext }: {
  state: WizardState;
  update: (u: Partial<WizardState>) => void;
  onNext: () => void;
}) {
  const { locale } = useLocale();
  const nextLabel = locale === "en" ? "Continue" : locale === "th" ? "ถัดไป" : "下一步";
  const marketNameLoc = locale === "en" ? "Thailand (TH)" : locale === "th" ? "ประเทศไทย (TH)" : "泰国 (TH)";
  const priorBadgeLoc =
    locale === "en" ? "Localized Priors" : locale === "th" ? "พารามิเตอร์เฉพาะพื้นที่" : "本地化先验";
  const detailLoc =
    locale === "en"
      ? "NSO 77-province macro calibration · Localized choice priors"
      : locale === "th"
        ? "ปรับเทียบสถิติมหภาค NSO 77 จังหวัด · พารามิเตอร์พฤติกรรมในไทย"
        : "NSO 77 府宏观校准 · 本地化先验";

  return (
    <div className="space-y-6">
      <div>
        <div className="eyebrow mb-1">
          {locale === "en" ? "Step 1 of 5" : locale === "th" ? "ขั้นตอนที่ 1 จาก 5" : "第 1 步 / 共 5 步"}
        </div>
        <h2 className="font-display text-xl font-semibold text-white tracking-tight">
          {locale === "en"
            ? "Select Discrete-Choice Experimental Module"
            : locale === "th"
              ? "เลือกโมดูลการทดลองแบบจำลองการเลือก"
              : "选择离散选择实验模块"}
        </h2>
        <p className="text-xs text-neutral-400 font-light mt-1">
          {locale === "en"
            ? "Grounded in Thailand National Statistical Office (NSO) 77-province demographic and household income distributions."
            : locale === "th"
              ? "อ้างอิงโครงสร้างประชากรและรายได้ครัวเรือนทั้ง 77 จังหวัดจากสำนักงานสถิติแห่งชาติ (NSO)"
              : "基于泰国国家统计局（NSO）77 府人口与家庭收入分布构建分层合成样本。"}
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        {(Object.keys(MARKET_CONFIG) as CountryCode[]).map(code => {
          const market = MARKET_CONFIG[code];
          const { tag } = marketTagFromScope(market.calibrationScope);
          return (
            <button
              type="button"
              key={code}
              onClick={() => update({
                country_code: code,
                marketplaces: market.marketplaces,
              })}
              className={cn(
                "surface-card p-3.5 text-left transition-colors relative",
                state.country_code === code ? "bg-neutral-900 border-neutral-500" : "hover:bg-[#171717]",
              )}
            >
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <strong className="text-sm text-white">{marketNameLoc}</strong>
                  <span className={cn(
                    "text-[9px] px-1.5 py-0.5 rounded font-mono",
                    tag === "本地化先验" ? "bg-cyan-500/10 text-cyan-400 border border-cyan-500/20" : "bg-neutral-800 text-neutral-400 border border-neutral-700/40"
                  )}>
                    {priorBadgeLoc}
                  </span>
                </div>
                {state.country_code === code && <Check size={14} className="text-white shrink-0" />}
              </div>
              <p className="text-[10px] text-neutral-400 mt-1">{detailLoc}</p>
            </button>
          );
        })}
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        {Object.entries(STUDY_TYPE_META).map(([key, meta]) => {
          const active = state.study_type === key;
          const loc = STUDY_TYPE_I18N[key]?.[locale];
          return (
            <button
              key={key}
              onClick={() => update({ study_type: key as StudyType })}
              className={cn(
                "surface-card p-5 text-left transition-colors relative group",
                active ? "bg-neutral-900 border-neutral-600" : "hover:bg-[#171717]"
              )}
            >
              <div className="flex items-start gap-4">
                <div
                  className="w-10 h-10 rounded-xl flex items-center justify-center text-xl shrink-0"
                  style={{ background: `${meta.color}18` }}
                >
                  {meta.icon}
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center justify-between">
                    <span className={cn("text-xs font-semibold tracking-tight", active ? "text-white" : "text-neutral-200")}>
                      {loc?.label || meta.label}
                    </span>
                    {active && <Check size={14} className="text-white" />}
                  </div>
                  <p className="text-[11px] text-neutral-400 font-light mt-1 line-clamp-2 leading-relaxed">{loc?.desc || meta.desc}</p>
                </div>
              </div>
            </button>
          );
        })}
      </div>

      <div className="flex justify-end pt-4">
        <button
          onClick={onNext}
          disabled={!state.study_type}
          className={cn("btn-research-primary", !state.study_type && "opacity-40 cursor-not-allowed")}
        >
          {nextLabel} <ChevronRight size={14} />
        </button>
      </div>
    </div>
  );
}

// ─────────────────────────────────────────
// Step 2: Input Data
// ─────────────────────────────────────────
function Step2({ state, update, onNext, onBack }: {
  state: WizardState;
  update: (u: Partial<WizardState>) => void;
  onNext: () => void;
  onBack: () => void;
}) {
  const { locale } = useLocale();
  const meta = state.study_type ? STUDY_TYPE_META[state.study_type] : null;
  const locMeta = state.study_type ? STUDY_TYPE_I18N[state.study_type]?.[locale] : null;
  const isProduct = state.study_type === "PRODUCT_VALIDATION";
  const isPricing = state.study_type === "PRICING_STUDY";
  const isCreative = state.study_type === "CREATIVE_TEST";
  const isOffline = Boolean(state.study_type && ["VENUE_STUDY", "SITE_COMPARISON", "OPERATING_SCENARIO"].includes(state.study_type));
  const siteCount = state.location_text.split(/[;\n、]+/).map(value => value.trim()).filter(Boolean).length;
  const market = MARKET_CONFIG[state.country_code] || MARKET_CONFIG.TH;

  const L = {
    en: {
      eyebrow: "Step 2 of 5",
      title: "Specify Focal Offer & Choice-Set Variables",
      sub: "Complete product, pricing, or spatial attributes to parameterize the MNL utility equation.",
      studyName: "Experiment Title",
      studyNamePh: "e.g., Thailand Smart Pet Water Fountain Price Elasticity",
      urlLabel: "Focal Product / Reference URL (Optional)",
      urlPh: "https:// public product or specification page",
      extraUrls: "Additional Public Evidence URLs (Optional)",
      extraUrlsHint: "Public retail listings or specification pages; robots.txt rules are respected and login-gated pages are excluded.",
      extraUrlPh: "https:// public competitor or retail page",
      addUrl: "Add public URL",
      focalProd: isCreative ? "Focal Brand / Product" : "Focal Product Name",
      focalProdPh: isCreative ? "e.g., Stainless-Steel Pet Fountain" : "e.g., Foldable Pet Stroller",
      catLabel: "Category Prior Profile",
      cats: {
        PET_WATER_FOUNTAIN: "Smart Pet Water Fountain (15-Offer TH Retail Panel)",
        BEAUTY_PERSONAL_CARE: "Beauty & Personal Care",
        FOOD_BEVERAGE: "Food & Beverage",
        HOME_LIVING: "Home & Living",
        ELECTRONICS: "Consumer Electronics & Appliances",
        PET_SUPPLIES: "General Pet Supplies",
        GENERIC_CONSUMER_PRODUCT: "General Consumer Product",
      },
      imgTitle: "Stimulus / Product Visual (Optional)",
      imgHint: "Upload a product photo, packaging mockup, or visual stimulus (compressed locally in browser).",
      imgRemove: "Remove",
      imgChange: "Replace image",
      imgPick: "Select image",
      priceLabel: `${isPricing ? "Baseline Product Unit Price — Variable P" : "Hypothetical Product Unit Price — Variable P"} (${market.currency})`,
      pricePh: "Enter hypothetical product unit price (e.g. 500)",
      priceHint: "Exogenous product price variable P evaluated in the MNL utility function",
      refPriceLabel: "Category Reference Price — Anchor P_ref (Optional, THB)",
      varCostLabel: "Product Unit Variable Cost — Parameter C (Optional, THB)",
      creativeFmt: "Stimulus Format",
      fmtOpts: { IMAGE: "Visual / Image Ad", COPY: "Text Copy", VIDEO_SCRIPT: "Short-Video Script", LANDING_PAGE: "Landing Page" },
      channelLabel: "Distribution / Exposure Channel",
      creativeText: "Stimulus Copy / Key Message (Optional)",
      creativePh: "Enter headline, body copy, script, or primary value proposition…",
      ecomEyebrow: "Thailand E-Commerce Fulfillment Covariates",
      ecomTitle: "Marketplace Logistics & Store Trust",
      shipFee: `Shipping Fee (${market.currency})`,
      delivDays: "Estimated Delivery Days",
      cod: "Cash-on-Delivery (COD) Supported",
      mall: "Official Store / Mall Badge",
      ecomNote: "Evaluates Shopee, Lazada, and TikTok Shop fulfillment friction; public listings serve strictly as price/feature evidence.",
      venueName: "Venue / Site Study Label",
      venuePh: "e.g., Nimman Specialty Coffee Concept",
      venueType: "Venue Classification",
      venueOpts: { RESTAURANT: "Restaurant / Dining", CAFE: "Specialty Cafe", BAR: "Bar / Nightlife", RETAIL: "Retail Store" },
      locLabel: state.study_type === "SITE_COMPARISON" ? "Candidate Districts / Addresses (semicolon or newline separated, min 2)" : "Target Address or District",
      locPh: state.study_type === "SITE_COMPARISON" ? "e.g., Thonglor, Bangkok; Ari, Bangkok" : "e.g., Nimman Soi 9, Chiang Mai",
      locHint: "Enter searchable Thailand district or street names; coordinates, walking isochrones, and WorldPop grids resolve at runtime.",
      avgCheck: `Hypothetical Average Check per Visitor — Variable P (${market.currency})`,
      capLabel: "Seating / Service Capacity",
      hoursLabel: "Operating Hours",
      histLabel: "Empirical Venue Observation Override (Optional)",
      histPh: "Multi-site: district_name,avg_daily_visits\nHourly: 2026-07-01,10,35,60",
      histNote: "Optional empirical override (≥4 sites or ≥4 hourly intervals); flagged explicitly as researcher-supplied data in lineage.",
      spLabel: isOffline ? "Differentiating Venue Attributes" : isCreative ? "Key Value Claims" : "Core Product Attributes / Drivers",
      spPh: (i: number) => `Attribute ${i + 1}`,
      addSp: "Add attribute",
      compLabel: isOffline ? "Nearby Competitor Venues (Optional)" : "Named Competitor Alternatives (Optional)",
      compPh: (i: number) => `Competitor ${i + 1} (name or public URL)`,
      addComp: "Add competitor",
      back: "← Back",
      next: "Continue",
    },
    th: {
      eyebrow: "ขั้นตอนที่ 2 จาก 5",
      title: "กำหนดคุณลักษณะทางเลือกเป้าหมายและชุดตัวแปร",
      sub: "ระบุข้อมูลสินค้า ราคา หรือพิกัดพื้นที่ เพื่อกำหนดพารามิเตอร์ในสมการอรรถประโยชน์ MNL",
      studyName: "ชื่อการทดลอง",
      studyNamePh: "เช่น การศึกษาความยืดหยุ่นราคาน้ำพุสัตว์เลี้ยงในไทย",
      urlLabel: "ลิงก์ข้อมูลสินค้าอ้างอิง (ไม่บังคับ)",
      urlPh: "https:// หน้าเว็บรายละเอียดสินค้าสาธารณะ",
      extraUrls: "แหล่งข้อมูลสาธารณะเพิ่มเติม (ไม่บังคับ)",
      extraUrlsHint: "สามารถระบุหน้าสินค้าคู่แข่งสาธารณะ ระบบเคารพกฎ robots.txt และไม่เก็บข้อมูลหน้าที่ต้องเข้าสู่ระบบ",
      extraUrlPh: "https:// หน้าสินค้าคู่แข่งหรือรีวิวสาธารณะ",
      addUrl: "เพิ่มลิงก์สาธารณะ",
      focalProd: isCreative ? "ชื่อสินค้า / แบรนด์ที่ทดสอบ" : "ชื่อสินค้าเป้าหมาย",
      focalProdPh: isCreative ? "เช่น น้ำพุสัตว์เลี้ยงสแตนเลส" : "เช่น รถเข็นสัตว์เลี้ยงพับได้",
      catLabel: "หมวดหมู่พารามิเตอร์ตั้งต้น",
      cats: {
        PET_WATER_FOUNTAIN: "น้ำพุสัตว์เลี้ยงอัจฉริยะ (มีชุดข้อมูลราคาตลาดไทย 15 รายการ)",
        BEAUTY_PERSONAL_CARE: "ความงามและผลิตภัณฑ์ดูแลส่วนบุคคล",
        FOOD_BEVERAGE: "อาหารและเครื่องดื่ม",
        HOME_LIVING: "ของใช้ในบ้านและไลฟ์สไตล์",
        ELECTRONICS: "อุปกรณ์อิเล็กทรอนิกส์และเครื่องใช้ไฟฟ้า",
        PET_SUPPLIES: "อุปกรณ์สัตว์เลี้ยงทั่วไป",
        GENERIC_CONSUMER_PRODUCT: "สินค้าอุปโภคบริโภคทั่วไป",
      },
      imgTitle: "ภาพสินค้า / สื่อสิ่งเร้า (ไม่บังคับ)",
      imgHint: "อัปโหลดภาพสินค้า บรรจุภัณฑ์ หรือภาพโฆษณา ระบบจะย่อขนาดและจัดเก็บในโครงการโดยอัตโนมัติ",
      imgRemove: "ลบภาพ",
      imgChange: "เปลี่ยนภาพ",
      imgPick: "เลือกภาพ",
      priceLabel: `${isPricing ? "ราคาฐานต่อหน่วยของสินค้าที่ศึกษา — ตัวแปร P" : "ราคาสมมติต่อหน่วยของสินค้าที่ศึกษา — ตัวแปร P"} (${market.currency})`,
      pricePh: "ระบุราคาสินค้าสมมติสำหรับการทดลอง (เช่น 500)",
      priceHint: "ตัวแปรอิสระด้านราคาสินค้า (P) ที่ใช้คำนวณในสมการอรรถประโยชน์ MNL",
      refPriceLabel: "ราคาอ้างอิงในหมวดหมู่ — ค่าสมอ P_ref (ไม่บังคับ, THB)",
      varCostLabel: "ต้นทุนผันแปรต่อหน่วยสินค้า — ตัวแปร C (ไม่บังคับ, THB)",
      creativeFmt: "รูปแบบสื่อสิ่งเร้า",
      fmtOpts: { IMAGE: "ภาพโฆษณา", COPY: "ข้อความโฆษณา", VIDEO_SCRIPT: "สคริปต์วิดีโอสั้น", LANDING_PAGE: "หน้า Landing Page" },
      channelLabel: "ช่องทางการสื่อสาร",
      creativeText: "ข้อความสื่อสาร / สคริปต์หลัก (ไม่บังคับ)",
      creativePh: "ระบุข้อความพาดหัว เนื้อหา หรือประเด็นสำคัญที่ต้องการสื่อสาร…",
      ecomEyebrow: "ตัวแปรการจัดส่งอีคอมเมิร์ซในไทย",
      ecomTitle: "เงื่อนไขการจัดส่งและความน่าเชื่อถือของร้านค้า",
      shipFee: `ค่าจัดส่ง (${market.currency})`,
      delivDays: "จำนวนวันจัดส่งโดยประมาณ",
      cod: "รองรับการเก็บเงินปลายทาง (COD)",
      mall: "ร้านค้าทางการ (Official / Mall)",
      ecomNote: "เปรียบเทียบ Shopee, Lazada และ TikTok Shop โดยใช้ข้อมูลหน้าเว็บสาธารณะเป็นหลักฐานด้านราคาเท่านั้น",
      venueName: "ชื่อสถานประกอบการ / จุดศึกษา",
      venuePh: "เช่น คาเฟ่แนวคิดใหม่ย่านนิมมาน",
      venueType: "ประเภทกิจการ",
      venueOpts: { RESTAURANT: "ร้านอาหาร", CAFE: "คาเฟ่ / ร้านกาแฟ", BAR: "บาร์ / สถานบันเทิง", RETAIL: "ร้านค้าปลีก" },
      locLabel: state.study_type === "SITE_COMPARISON" ? "ย่านหรือทำเลตัวเลือก (คั่นด้วย ; หรือขึ้นบรรทัดใหม่ อย่างน้อย 2 แห่ง)" : "ที่ตั้งหรือย่านเป้าหมาย",
      locPh: state.study_type === "SITE_COMPARISON" ? "เช่น Thonglor, Bangkok; Ari, Bangkok" : "เช่น Nimman Soi 9, Chiang Mai",
      locHint: "ระบุชื่อย่านหรือถนนในประเทศไทย ระบบจะแปลงพิกัด โครงข่ายทางเดิน และข้อมูลประชากร WorldPop โดยอัตโนมัติ",
      avgCheck: `ยอดใช้จ่ายสมมติต่อคนของผู้เข้าใช้บริการ — ตัวแปร P (${market.currency})`,
      capLabel: "ความจุ / จำนวนที่นั่ง",
      hoursLabel: "เวลาเปิดทำการ",
      histLabel: "ข้อมูลสังเกตการณ์จริงเพื่อปรับเทียบ (ไม่บังคับ)",
      histPh: "หลายสาขา: ชื่อสาขา,จำนวนลูกค้าเฉลี่ยต่อวัน\nรายชั่วโมง: 2026-07-01,10,35,60",
      histNote: "หากระบุข้อมูลจริง ระบบจะระบุสถานะแยกจากข้อมูลสถิติสาธารณะอย่างชัดเจน",
      spLabel: isOffline ? "จุดเด่นของร้าน / บริการ" : isCreative ? "ประเด็นหลักที่ต้องการสื่อ" : "คุณลักษณะเด่นของสินค้า",
      spPh: (i: number) => `คุณลักษณะที่ ${i + 1}`,
      addSp: "เพิ่มคุณลักษณะ",
      compLabel: isOffline ? "คู่แข่งในพื้นที่ใกล้เคียง (ไม่บังคับ)" : "ทางเลือกคู่แข่งในตลาด (ไม่บังคับ)",
      compPh: (i: number) => `คู่แข่งที่ ${i + 1} (ชื่อหรือลิงก์สาธารณะ)`,
      addComp: "เพิ่มคู่แข่ง",
      back: "← ย้อนกลับ",
      next: "ถัดไป",
    },
    zh: {
      eyebrow: "第 2 步 / 共 5 步",
      title: "录入被测样本与选择集自变量",
      sub: "完善被测商品属性、假设价格变量或空间坐标参数，以构建 MNL 离散选择效用方程。",
      studyName: "实验名称",
      studyNamePh: "例：泰国宠物智能饮水机价格弹性实验",
      urlLabel: "产品或参考页面 URL（选填）",
      urlPh: "https:// 公开商品或规格页面",
      extraUrls: "补充公开证据来源（选填）",
      extraUrlsHint: "可添加公开竞品商品页或评测页面。采集器严格遵守 robots.txt 协议，不抓取受限或个人页面。",
      extraUrlPh: "https:// 公开商品页或对标竞品页",
      addUrl: "添加公开来源",
      focalProd: isCreative ? "测试产品 / 品牌名称" : "被测商品名称",
      focalProdPh: isCreative ? "例：不锈钢智能宠物饮水机" : "例：可折叠宠物推车",
      catLabel: "品类先验画像",
      cats: {
        PET_WATER_FOUNTAIN: "宠物智能饮水机（内置泰国 15 项公开零售报价面板）",
        BEAUTY_PERSONAL_CARE: "美妆与个人护理",
        FOOD_BEVERAGE: "食品与饮料",
        HOME_LIVING: "家居与生活用品",
        ELECTRONICS: "消费电子与小家电",
        PET_SUPPLIES: "通用宠物用品",
        GENERIC_CONSUMER_PRODUCT: "通用消费品",
      },
      imgTitle: "实验刺激物 / 产品图片（选填）",
      imgHint: "上传产品图、包装图或视觉刺激素材，浏览器自动本地压缩编码。",
      imgRemove: "移除图片",
      imgChange: "更换图片",
      imgPick: "选择图片",
      priceLabel: `${isPricing ? "被测商品基准单价 — 自变量 P" : "被测商品假设单价 — 自变量 P"}（单位：${market.currency}）`,
      pricePh: "输入被测商品假设零售单价（例：500）",
      priceHint: "代入 MNL 离散选择效用方程的商品价格自变量 P",
      refPriceLabel: "市场同类参考锚价 — 参数 P_ref（选填，THB）",
      varCostLabel: "被测商品单位变动成本 — 参数 C（选填，THB）",
      creativeFmt: "刺激素材形式",
      fmtOpts: { IMAGE: "平面视觉图像", COPY: "文本标题与文案", VIDEO_SCRIPT: "短视频脚本", LANDING_PAGE: "落地页结构" },
      channelLabel: "触达渠道语境",
      creativeText: "文本刺激内容 / 核心信息主张（选填）",
      creativePh: "输入标题、正文、脚本或希望测试的核心价值主张…",
      ecomEyebrow: "泰国电商履约协变量",
      ecomTitle: "平台履约摩擦与店铺信任设定",
      shipFee: `实验假设物流运费 — 协变量 F_ship（${market.currency}）`,
      delivDays: "预计配送天数",
      cod: "支持货到付款（COD）",
      mall: "官方旗舰店 / Mall 认证标识",
      ecomNote: "比较 Shopee、Lazada 与 TikTok Shop 渠道适配度；公开页面信息仅作报价与属性证据，不冒充成交销量。",
      venueName: "点位 / 业态样本名称",
      venuePh: "例：清迈尼曼路精品咖啡点位",
      venueType: "线下业态分类",
      venueOpts: { RESTAURANT: "餐饮门店", CAFE: "咖啡馆", BAR: "夜间酒吧 / Pub", RETAIL: "社区/商业零售" },
      locLabel: state.study_type === "SITE_COMPARISON" ? "候选街区或地址（分号或换行分隔，至少 2 处）" : "目标街区或地址",
      locPh: state.study_type === "SITE_COMPARISON" ? "例：Thonglor, Bangkok; Ari, Bangkok" : "例：Nimman Soi 9, Chiang Mai",
      locHint: "填写泰国可检索街区或道路名称；运行时自动解析地理坐标、步行路网等时圈及 WorldPop 人口网格。",
      avgCheck: `样本点位假设人均消费 — 自变量 P（单位：${market.currency}）`,
      capLabel: "服务容量 / 座位数",
      hoursLabel: "营业时段",
      histLabel: "实测客流校准覆盖数据（选填）",
      histPh: "多点位校准：地址标签,日均客流\n分时校准：2026-07-01,10,35,60",
      histNote: "如填入实测样本（≥4 个点位或 ≥4 个分时区间），数据血缘将单独标记为研究者观测校准数据。",
      spLabel: isOffline ? "差异化业态特征" : isCreative ? "核心传播主张" : "核心产品属性 / 效用驱动项",
      spPh: (i: number) => `属性项 ${i + 1}`,
      addSp: "添加属性项",
      compLabel: isOffline ? "周边对标点位（选填）" : "选择集具名竞品（选填）",
      compPh: (i: number) => `竞品 ${i + 1}（名称或公开商品页 URL）`,
      addComp: "添加竞品项",
      back: "← 返回",
      next: "下一步",
    },
  }[locale];

  const addListItem = (field: "selling_points" | "competitors") => {
    update({ [field]: [...state[field], ""] });
  };

  const updateListItem = (field: "selling_points" | "competitors", idx: number, val: string) => {
    const arr = [...state[field]];
    arr[idx] = val;
    update({ [field]: arr });
  };

  const removeListItem = (field: "selling_points" | "competitors", idx: number) => {
    const arr = state[field].filter((_, i) => i !== idx);
    update({ [field]: arr.length ? arr : [""] });
  };

  const canProceed = state.name.trim().length > 0
    && state.product_name.trim().length > 0
    && (isOffline
      ? state.location_text.trim().length > 0
        && Number(state.average_check) > 0
        && (state.study_type !== "SITE_COMPARISON" || siteCount >= 2)
      : isCreative
        ? true
        : Number(state.price) > 0);

  return (
    <div className="space-y-6">
      <div>
        <div className="eyebrow mb-1">{L.eyebrow}</div>
        <h2 className="font-display text-xl font-semibold text-white tracking-tight">{L.title}</h2>
        <p className="text-xs text-neutral-400 font-light mt-1">
          {meta ? `${meta.icon} ${locMeta?.label || meta.label} — ` : ""}
          {L.sub}
        </p>
      </div>

      <div className="space-y-4">
        <Input
          label={L.studyName}
          required
          placeholder={L.studyNamePh}
          value={state.name}
          onChange={e => update({ name: e.target.value })}
        />

        <div className="space-y-1.5">
          <label className="block text-xs font-medium text-neutral-400 tracking-wide">{L.urlLabel}</label>
          <div className="relative">
            <LinkIcon size={14} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-neutral-500" />
            <input
              className="input-research pl-9"
              placeholder={L.urlPh}
              value={state.url}
              onChange={e => update({ url: e.target.value })}
            />
          </div>
        </div>

        <div className="space-y-2">
          <div>
            <label className="block text-xs font-medium text-neutral-400 tracking-wide">{L.extraUrls}</label>
            <p className="mt-1 text-[11px] leading-5 text-neutral-500">{L.extraUrlsHint}</p>
          </div>
          {state.research_urls.map((value, index) => (
            <div className="flex gap-2" key={`research-url-${index}`}>
              <div className="relative flex-1">
                <LinkIcon size={14} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-neutral-500" />
                <input
                  className="input-research pl-9"
                  placeholder={L.extraUrlPh}
                  value={value}
                  onChange={event => {
                    const researchUrls = [...state.research_urls];
                    researchUrls[index] = event.target.value;
                    update({ research_urls: researchUrls });
                  }}
                />
              </div>
              {state.research_urls.length > 1 && (
                <button
                  type="button"
                  aria-label="Remove URL"
                  className="rounded-lg border border-neutral-800 px-3 text-neutral-500 transition hover:border-neutral-600 hover:text-white"
                  onClick={() => update({ research_urls: state.research_urls.filter((_, itemIndex) => itemIndex !== index) })}
                >
                  <X size={15} />
                </button>
              )}
            </div>
          ))}
          {state.research_urls.length < 5 && (
            <button
              type="button"
              className="inline-flex items-center gap-1.5 text-xs text-blue-300 transition hover:text-blue-200"
              onClick={() => update({ research_urls: [...state.research_urls, ""] })}
            >
              <Plus size={14} /> {L.addUrl}
            </button>
          )}
        </div>

        {(isProduct || isPricing || isCreative) && (
          <>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <Input
                label={L.focalProd}
                required
                placeholder={L.focalProdPh}
                value={state.product_name}
                onChange={e => update({ product_name: e.target.value })}
              />
              <div className="space-y-1.5">
                <label className="block text-xs font-medium text-neutral-400 tracking-wide">{L.catLabel}</label>
                <select className="input-research" value={state.category} onChange={event => update({ category: event.target.value })}>
                  <option value="PET_WATER_FOUNTAIN">{L.cats.PET_WATER_FOUNTAIN}</option>
                  <option value="BEAUTY_PERSONAL_CARE">{L.cats.BEAUTY_PERSONAL_CARE}</option>
                  <option value="FOOD_BEVERAGE">{L.cats.FOOD_BEVERAGE}</option>
                  <option value="HOME_LIVING">{L.cats.HOME_LIVING}</option>
                  <option value="ELECTRONICS">{L.cats.ELECTRONICS}</option>
                  <option value="PET_SUPPLIES">{L.cats.PET_SUPPLIES}</option>
                  <option value="GENERIC_CONSUMER_PRODUCT">{L.cats.GENERIC_CONSUMER_PRODUCT}</option>
                </select>
              </div>
            </div>

            <div className="surface-card p-4 space-y-3">
              <div className="flex items-start justify-between gap-4">
                <div>
                  <div className="text-xs font-medium text-white">{L.imgTitle}</div>
                  <p className="text-[11px] text-neutral-500 mt-1">{L.imgHint}</p>
                </div>
                {state.product_image_data_url ? (
                  <button type="button" onClick={() => update({ product_image_data_url: "" })} className="text-xs text-neutral-400 hover:text-white">{L.imgRemove}</button>
                ) : null}
              </div>
              <div className="flex items-center gap-4">
                {state.product_image_data_url ? <img src={state.product_image_data_url} alt="Preview" className="h-20 w-20 rounded-lg object-cover border border-neutral-800" /> : <div className="h-20 w-20 rounded-lg border border-dashed border-neutral-700 flex items-center justify-center text-neutral-500"><ImagePlus size={22} /></div>}
                <label className="btn-research-ghost cursor-pointer">
                  <ImagePlus size={14} /> {state.product_image_data_url ? L.imgChange : L.imgPick}
                  <input
                    className="hidden"
                    type="file"
                    accept="image/png,image/jpeg,image/webp"
                    onChange={async event => {
                      const file = event.target.files?.[0];
                      if (!file) return;
                      try {
                        update({ product_image_data_url: await compressImageForStudy(file) });
                      } catch (error) {
                        window.alert(error instanceof Error ? error.message : "Image processing failed.");
                      }
                    }}
                  />
                </label>
              </div>
            </div>

            {!isCreative && (
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <Input label={L.priceLabel} required type="number" placeholder={L.pricePh} hint={L.priceHint} value={state.price} onChange={e => update({ price: e.target.value })} />
                {isPricing && <Input label={L.refPriceLabel} type="number" placeholder="650" value={state.reference_price} onChange={e => update({ reference_price: e.target.value })} />}
                {isPricing && <Input label={L.varCostLabel} type="number" placeholder="220" value={state.variable_cost} onChange={e => update({ variable_cost: e.target.value })} />}
              </div>
            )}
          </>
        )}

        {isCreative && (
          <>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="space-y-1.5">
                <label className="block text-xs font-medium text-neutral-400 tracking-wide">{L.creativeFmt}</label>
                <select className="input-research" value={state.creative_format} onChange={e => update({ creative_format: e.target.value })}>
                  <option value="IMAGE">{L.fmtOpts.IMAGE}</option>
                  <option value="COPY">{L.fmtOpts.COPY}</option>
                  <option value="VIDEO_SCRIPT">{L.fmtOpts.VIDEO_SCRIPT}</option>
                  <option value="LANDING_PAGE">{L.fmtOpts.LANDING_PAGE}</option>
                </select>
              </div>
              <div className="space-y-1.5">
                <label className="block text-xs font-medium text-neutral-400 tracking-wide">{L.channelLabel}</label>
                <select className="input-research" value={state.channel} onChange={e => update({ channel: e.target.value })}>
                  <option value="META">Facebook / Instagram</option>
                  <option value="TIKTOK">TikTok</option>
                  <option value="LINE">LINE Thailand</option>
                  <option value="MARKETPLACE">Shopee / Lazada</option>
                </select>
              </div>
            </div>
            <div className="space-y-1.5">
              <label className="block text-xs font-medium text-neutral-400 tracking-wide">{L.creativeText}</label>
              <textarea className="input-research min-h-28 resize-y" placeholder={L.creativePh} value={state.creative_content} onChange={e => update({ creative_content: e.target.value, description: e.target.value })} />
            </div>
          </>
        )}

        {state.template_key === "ECOMMERCE" && (
          <div className="surface-card p-5 space-y-4">
            <div>
              <span className="eyebrow text-blue-300">{L.ecomEyebrow}</span>
              <h3 className="text-sm font-semibold text-white mt-1">{L.ecomTitle}</h3>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <Input
                label={L.shipFee}
                type="number"
                value={state.shipping_fee}
                onChange={e => update({ shipping_fee: e.target.value })}
              />
              <Input
                label={L.delivDays}
                type="number"
                value={state.delivery_days}
                onChange={e => update({ delivery_days: e.target.value })}
              />
            </div>
            <div className="flex flex-wrap gap-5 text-xs text-neutral-300">
              <label className="flex items-center gap-2">
                <input type="checkbox" checked={state.cod_available} onChange={e => update({ cod_available: e.target.checked })} />
                {L.cod}
              </label>
              <label className="flex items-center gap-2">
                <input type="checkbox" checked={state.official_store} onChange={e => update({ official_store: e.target.checked })} />
                {L.mall}
              </label>
            </div>
            <p className="text-[10px] text-neutral-500">{L.ecomNote}</p>
          </div>
        )}

        {isOffline && (
          <>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <Input
                label={L.venueName}
                required
                placeholder={L.venuePh}
                value={state.product_name}
                onChange={e => update({ product_name: e.target.value })}
              />
              <div className="space-y-1.5">
                <label className="block text-xs font-medium text-neutral-400 tracking-wide">{L.venueType}</label>
                <select className="input-research" value={state.venue_type} onChange={e => update({ venue_type: e.target.value })}>
                  <option value="RESTAURANT">{L.venueOpts.RESTAURANT}</option>
                  <option value="CAFE">{L.venueOpts.CAFE}</option>
                  <option value="BAR">{L.venueOpts.BAR}</option>
                  <option value="RETAIL">{L.venueOpts.RETAIL}</option>
                </select>
              </div>
            </div>
            <Input
              label={L.locLabel}
              required
              placeholder={L.locPh}
              value={state.location_text}
              onChange={e => update({ location_text: e.target.value })}
            />
            {state.study_type === "SITE_COMPARISON" && (
              <p className="text-[11px] text-neutral-500 -mt-2">{L.locHint}</p>
            )}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <Input
                label={L.avgCheck}
                type="number"
                required
                placeholder="350"
                value={state.average_check}
                onChange={e => update({ average_check: e.target.value, price: e.target.value })}
              />
              <Input
                label={L.capLabel}
                type="number"
                placeholder="60"
                value={state.capacity}
                onChange={e => update({ capacity: e.target.value })}
              />
              <Input
                label={L.hoursLabel}
                placeholder="10:00–22:00"
                value={state.opening_hours}
                onChange={e => update({ opening_hours: e.target.value })}
              />
            </div>
            <div className="space-y-1.5">
              <label className="block text-xs font-medium text-neutral-400 tracking-wide">{L.histLabel}</label>
              <textarea
                className="input-research min-h-24 resize-y"
                placeholder={L.histPh}
                value={state.venue_history_text}
                onChange={event => update({ venue_history_text: event.target.value })}
              />
              <p className="text-[10px] text-neutral-500">{L.histNote}</p>
            </div>
          </>
        )}

        <div className="space-y-2">
          <label className="block text-xs font-medium text-neutral-400 tracking-wide">{L.spLabel}</label>
          {state.selling_points.map((sp, i) => (
            <div key={i} className="flex gap-2">
              <input
                className="input-research flex-1"
                placeholder={L.spPh(i)}
                value={sp}
                onChange={e => updateListItem("selling_points", i, e.target.value)}
              />
              {state.selling_points.length > 1 && (
                <button onClick={() => removeListItem("selling_points", i)} className="text-neutral-500 hover:text-neutral-300 p-2">
                  <X size={14} />
                </button>
              )}
            </div>
          ))}
          <button onClick={() => addListItem("selling_points")} className="text-xs text-neutral-300 hover:text-white flex items-center gap-1">
            <Plus size={13} /> {L.addSp}
          </button>
        </div>

        <div className="space-y-2">
          <label className="block text-xs font-medium text-neutral-400 tracking-wide">{L.compLabel}</label>
          {state.competitors.map((c, i) => (
            <div key={i} className="flex gap-2">
              <input
                className="input-research flex-1"
                placeholder={L.compPh(i)}
                value={c}
                onChange={e => updateListItem("competitors", i, e.target.value)}
              />
              {state.competitors.length > 1 && (
                <button onClick={() => removeListItem("competitors", i)} className="text-neutral-500 hover:text-neutral-300 p-2">
                  <X size={14} />
                </button>
              )}
            </div>
          ))}
          <button onClick={() => addListItem("competitors")} className="text-xs text-neutral-300 hover:text-white flex items-center gap-1">
            <Plus size={13} /> {L.addComp}
          </button>
        </div>
      </div>

      <div className="flex justify-between pt-4">
        <button onClick={onBack} className="btn-research-ghost">{L.back}</button>
        <button
          onClick={onNext}
          disabled={!canProceed}
          className={cn("btn-research-primary", !canProceed && "opacity-40 cursor-not-allowed")}
        >
          {L.next} <ChevronRight size={14} />
        </button>
      </div>
    </div>
  );
}

// ─────────────────────────────────────────
// Step 3: Assumption Confirmation
// ─────────────────────────────────────────
function Step3({ state, onNext, onBack }: {
  state: WizardState;
  onNext: () => void;
  onBack: () => void;
}) {
  const { locale } = useLocale();
  const meta = state.study_type ? STUDY_TYPE_META[state.study_type] : null;
  const locMeta = state.study_type ? STUDY_TYPE_I18N[state.study_type]?.[locale] : null;
  const isOffline = Boolean(state.study_type && ["VENUE_STUDY", "SITE_COMPARISON", "OPERATING_SCENARIO"].includes(state.study_type));
  const isCreative = state.study_type === "CREATIVE_TEST";
  const market = MARKET_CONFIG[state.country_code] || MARKET_CONFIG.TH;
  const isPetWater = state.category === "PET_WATER_FOUNTAIN";
  const price = Number(state.price);

  const C = {
    en: {
      eyebrow: "Step 3 of 5",
      title: "Audit Model Priors & Evidence Grades",
      sub: "Review the distinction between researcher-specified parameters, NSO macro-calibrated margins, and unvalidated behavioral priors.",
      sec1: "01. Researcher-Specified Experimental Parameters",
      studyName: "Experiment Title",
      studyType: "Experimental Module",
      focalLabel: isOffline ? "Focal Venue / Site" : isCreative ? "Focal Brand / Product" : "Focal Product",
      priceLabel: isOffline ? "Hypothetical Average Check (Variable P)" : "Hypothetical Product Unit Price (Variable P)",
      locOrCat: isOffline ? "Location & Classification" : "Category Profile",
      catVal: isPetWater ? "Smart Pet Water Fountain (TH Benchmark)" : state.category,
      sec2: "02. Calibrated Macro Margins & Public Benchmark Evidence",
      sec3: "03. Disclosed Prior Assumptions (Unvalidated Against Micro-Transactions)",
      gradeSuffix: (g: string) => `Grade ${g}`,
      footnote:
        "* Evidence Grade B denotes traceable public statistics (Thailand NSO) or robots.txt-verified retail panels; Grade D denotes engineering/expert choice priors not yet fitted to observed consumer transactions. Reports preserve this boundary explicitly.",
      back: "← Back",
      next: "Confirm Priors & Continue",
      inferences: [
        { label: "Population Geography", value: "Thailand 77-province ADM1 population weights", grade: "B" },
        { label: "Demographics & Income", value: "Thailand NSO public household income & size aggregates", grade: "B" },
        {
          label: isOffline ? "Spatial & Catchment Reference" : isCreative ? "Stimulus Response Reference" : "Price Anchor Reference",
          value: isOffline
            ? "Runtime resolution of Thailand street network, POIs, and WorldPop 2025 grid"
            : isCreative
              ? "Structured funnel response priors (no live ad-server impression logs)"
              : isPetWater
                ? `${price < 1200 ? "Below" : price > 2500 ? "Above" : "Within"} Thailand public retail panel median (฿435–฿3,290)`
                : "Localized category anchor prior (no empirical retail price panel attached)",
          grade: isOffline || isPetWater ? "B" : "D",
        },
        {
          label: "Competitive Choice Set",
          value: isPetWater
            ? "15 Thailand public retail offers compressed into representative MNL choice set"
            : "Researcher-specified competitors + explicit outside (no-purchase) option",
          grade: isPetWater ? "B" : "D",
        },
      ],
      defaults: [
        { label: "Baseline Brand Trust", value: "Conservative neutral prior evaluated under parameter sensitivity", grade: "D" },
        { label: "Category Eligibility Share", value: isPetWater ? "Pet-owning household prior (pending official NSO pet-penetration release)" : "Localized behavioral eligibility prior for directional comparison", grade: "D" },
        {
          label: "Choice Utility Coefficients",
          value: state.venue_history_text.trim()
            ? "Calibrated to researcher-supplied venue observations; out-of-sample holdout validation recommended"
            : "Localized expert MNL priors; outputs represent prior-predictive comparisons rather than realized sales forecasts",
          grade: "D",
        },
      ],
    },
    th: {
      eyebrow: "ขั้นตอนที่ 3 จาก 5",
      title: "ตรวจสอบสมมติฐานและระดับหลักฐานเชิงประจักษ์",
      sub: "ตรวจสอบการแยกระหว่างตัวแปรที่ผู้วิจัยกำหนด ข้อมูลมหภาคจาก NSO และค่าพารามิเตอร์ตั้งต้นที่ยังไม่ได้สอบเทียบกับธุรกรรมจริง",
      sec1: "01. ตัวแปรการทดลองที่ผู้วิจัยกำหนด",
      studyName: "ชื่อการทดลอง",
      studyType: "โมดูลการทดลอง",
      focalLabel: isOffline ? "สถานประกอบการ / จุดศึกษา" : isCreative ? "สินค้า / แบรนด์ที่ทดสอบ" : "สินค้าเป้าหมาย",
      priceLabel: isOffline ? "ยอดใช้จ่ายสมมติต่อคน (ตัวแปร P)" : "ราคาสมมติต่อหน่วยสินค้า (ตัวแปร P)",
      locOrCat: isOffline ? "พิกัดและประเภทกิจการ" : "โปรไฟล์หมวดหมู่",
      catVal: isPetWater ? "น้ำพุสัตว์เลี้ยงอัจฉริยะ (ชุดข้อมูลตลาดไทย)" : state.category,
      sec2: "02. ข้อมูลมหภาคที่ปรับเทียบแล้วและหลักฐานสาธารณะ",
      sec3: "03. สมมติฐานพารามิเตอร์ตั้งต้น (ยังไม่ได้สอบเทียบกับธุรกรรมจริง)",
      gradeSuffix: (g: string) => `ระดับ ${g}`,
      footnote:
        "* หลักฐานระดับ B หมายถึงข้อมูลสถิติทางการ (NSO) หรือชุดข้อมูลราคาสาธารณะที่ตรวจสอบย้อนกลับได้ ส่วนระดับ D หมายถึงค่าพารามิเตอร์ตั้งต้นที่ยังไม่ได้สอบเทียบกับยอดขายจริง รายงานจะเปิดเผยขอบเขตนี้อย่างชัดเจน",
      back: "← ย้อนกลับ",
      next: "ยืนยันสมมติฐานและดำเนินการต่อ",
      inferences: [
        { label: "ขอบเขตประชากรจำลอง", value: "ถ่วงน้ำหนักประชากรทั้ง 77 จังหวัดในประเทศไทย", grade: "B" },
        { label: "โครงสร้างประชากรและรายได้", value: "ปรับเทียบจากข้อมูลสถิติสาธารณะของสำนักงานสถิติแห่งชาติ (NSO)", grade: "B" },
        {
          label: isOffline ? "ข้อมูลอ้างอิงเชิงพื้นที่" : isCreative ? "ข้อมูลอ้างอิงการตอบสนองสื่อ" : "ข้อมูลอ้างอิงระดับราคา",
          value: isOffline
            ? "วิเคราะห์โครงข่ายทางเดิน สถานที่สำคัญ และกริดประชากร WorldPop 2025 ในประเทศไทย"
            : isCreative
              ? "พารามิเตอร์การตอบสนองตามลำดับขั้น (ยังไม่ได้เชื่อมข้อมูลคลิกโฆษณาจริง)"
              : isPetWater
                ? `${price < 1200 ? "ต่ำกว่า" : price > 2500 ? "สูงกว่า" : "อยู่ใน"}ช่วงราคาหลักของชุดข้อมูลค้าปลีกในไทย (฿435–฿3,290)`
                : "ใช้ค่าพารามิเตอร์ราคาอ้างอิงตามหมวดหมู่สินค้า",
          grade: isOffline || isPetWater ? "B" : "D",
        },
        {
          label: "ชุดทางเลือกการแข่งขัน (Choice Set)",
          value: isPetWater
            ? "ข้อเสนอขายปลีกสาธารณะในไทย 15 รายการ ย่อเป็นชุดทางเลือกตัวแทนในสมการ MNL"
            : "คู่แข่งที่ผู้วิจัยระบุ + ทางเลือกที่จะไม่ซื้อ (Outside Option)",
          grade: isPetWater ? "B" : "D",
        },
      ],
      defaults: [
        { label: "ความเชื่อมั่นต่อแบรนด์ตั้งต้น", value: "ใช้ค่าตั้งต้นเชิงอนุรักษ์และนำไปวิเคราะห์ความอ่อนไหวของพารามิเตอร์", grade: "D" },
        { label: "สัดส่วนประชากรกลุ่มเป้าหมายในหมวดหมู่", value: isPetWater ? "ค่าตั้งต้นครัวเรือนที่เลี้ยงสัตว์ในไทย" : "ค่าพารามิเตอร์พฤติกรรมตั้งต้นสำหรับการเปรียบเทียบเชิงทิศทาง", grade: "D" },
        {
          label: "สัมประสิทธิ์อรรถประโยชน์การเลือกซื้อ",
          value: state.venue_history_text.trim()
            ? "ปรับเทียบจากข้อมูลสังเกตการณ์ที่ผู้วิจัยระบุ (แนะนำให้ทดสอบซ้ำภาคสนาม)"
            : "พารามิเตอร์ผู้เชี่ยวชาญเฉพาะพื้นที่ ผลลัพธ์ใช้เปรียบเทียบทางเลือก ไม่ใช่การพยากรณ์ยอดขายจริง",
          grade: "D",
        },
      ],
    },
    zh: {
      eyebrow: "第 3 步 / 共 5 步",
      title: "审计模型先验假设与证据等级",
      sub: "核查研究者设定参数、泰国 NSO 宏观统计校准项与待验证行为先验之间的实证边界。",
      sec1: "01. 研究者设定的实验事实参数",
      studyName: "实验名称",
      studyType: "实验模块",
      focalLabel: isOffline ? "测试点位 / 业态" : isCreative ? "测试产品 / 品牌" : "被测商品名称",
      priceLabel: isOffline ? "假设人均消费（自变量 P）" : "被测商品假设单价（自变量 P）",
      locOrCat: isOffline ? "空间位置与业态" : "品类先验画像",
      catVal: isPetWater ? "宠物智能饮水机（泰国公开零售基准）" : state.category,
      sec2: "02. 官方宏观校准与公开市场参照项",
      sec3: "03. 缺少微观流水拟合时采用的披露先验",
      gradeSuffix: (g: string) => `证据 ${g} 级`,
      footnote:
        "* B 级表示源自泰国国家统计局（NSO）公开统计或可追溯公开商品面板；D 级表示尚未经微观成交数据拟合的本地化专家先验。输出报告将完整保留来源、哈希与不确定性区间声明。",
      back: "← 返回",
      next: "确认先验并继续",
      inferences: [
        { label: "目标空间口径", value: `泰国全境 ${market.areas} ADM1 人口权重`, grade: "B" },
        { label: "人口与家庭收支", value: `${market.source} 官方公开汇总统计校准`, grade: "B" },
        {
          label: isOffline ? "空间路网与人口网格" : isCreative ? "传播响应参照" : "品类价格参照系",
          value: isOffline
            ? "运行时解析泰国街区路网、周边公开 POI 与 WorldPop 2025 常住人口网格"
            : isCreative
              ? "采用多阶段结构化响应先验，未接入真实投放曝光点击日志"
              : isPetWater
                ? `${price < 1200 ? "低于" : price > 2500 ? "高于" : "位于"}泰国公开零售面板中位区间（样本 ฿435–฿3,290）`
                : "采用品类本地化价格锚点先验（无专属公开零售报价面板）",
          grade: isOffline || isPetWater ? "B" : "D",
        },
        {
          label: "MNL 竞争选择集",
          value: isPetWater
            ? "15 项泰国公开零售报价聚类压缩为代表性竞争选择集 + 不购买外部项"
            : "研究者输入具名竞品 + 显式不购买/不到店外部选项（Outside Option）",
          grade: isPetWater ? "B" : "D",
        },
      ],
      defaults: [
        { label: "初始品牌信任度", value: "无历史私有数据时采用中性保守先验，并纳入参数敏感性分析", grade: "D" },
        { label: "品类合格人群渗透率", value: isPetWater ? "泰国养宠家庭比例采用披露先验，非官方普查实测" : "采用本地化品类参与度先验，供多方案方向比较", grade: "D" },
        {
          label: "离散选择效用系数",
          value: state.venue_history_text.trim()
            ? "将结合输入的实测点位数据拟合权重，仍需样本外留出验证"
            : "采用本地化专家先验系数，输出为先验预测比较指标，不宣称为实测销量预测",
          grade: "D",
        },
      ],
    },
  }[locale];

  const facts = [
    state.product_name && { label: C.focalLabel, value: state.product_name },
    (isOffline ? state.average_check : state.price) && {
      label: C.priceLabel,
      value: `${market.symbol}${isOffline ? state.average_check : state.price} (${market.currency})`,
    },
    isOffline
      ? { label: C.locOrCat, value: `${state.location_text} · ${state.venue_type}` }
      : { label: C.locOrCat, value: C.catVal },
  ].filter(Boolean) as { label: string; value: string }[];

  return (
    <div className="space-y-6">
      <div>
        <div className="eyebrow mb-1">{C.eyebrow}</div>
        <h2 className="font-display text-xl font-semibold text-white tracking-tight">{C.title}</h2>
        <p className="text-xs text-neutral-400 font-light mt-1">{C.sub}</p>
      </div>

      <Card>
        <div className="eyebrow mb-3">{C.sec1}</div>
        <div className="space-y-2 text-xs">
          <div className="flex justify-between py-1.5 border-b border-neutral-900">
            <span className="text-neutral-400">{C.studyName}</span>
            <span className="text-white font-medium">{state.name}</span>
          </div>
          <div className="flex justify-between py-1.5 border-b border-neutral-900">
            <span className="text-neutral-400">{C.studyType}</span>
            <span className="text-white font-medium">{locMeta?.label || meta?.label}</span>
          </div>
          {facts.map((f, i) => (
            <div key={i} className="flex justify-between py-1.5 border-b border-neutral-900 last:border-0">
              <span className="text-neutral-400">{f.label}</span>
              <span className="text-white font-medium">{f.value}</span>
            </div>
          ))}
        </div>
      </Card>

      <Card>
        <div className="eyebrow mb-3">{C.sec2}</div>
        <div className="space-y-2 text-xs">
          {C.inferences.map((inf, i) => (
            <div key={i} className="flex justify-between items-center gap-4 py-1.5 border-b border-neutral-900 last:border-0">
              <span className="text-neutral-400 shrink-0">{inf.label}</span>
              <div className="flex items-center gap-2 text-right">
                <span className="text-neutral-200">{inf.value}</span>
                <span className="text-[10px] font-mono px-1.5 py-0.5 rounded bg-neutral-900 text-neutral-400 shrink-0">
                  {C.gradeSuffix(inf.grade)}
                </span>
              </div>
            </div>
          ))}
        </div>
      </Card>

      <Card>
        <div className="eyebrow mb-3">{C.sec3}</div>
        <div className="space-y-2 text-xs">
          {C.defaults.map((d, i) => (
            <div key={i} className="flex justify-between items-center gap-4 py-1.5 border-b border-neutral-900 last:border-0">
              <span className="text-neutral-400 shrink-0">{d.label}</span>
              <div className="flex items-center gap-2 text-right">
                <span className="text-neutral-300 font-light">{d.value}</span>
                <span className="text-[10px] font-mono px-1.5 py-0.5 rounded bg-neutral-900 text-neutral-400 shrink-0">
                  {C.gradeSuffix(d.grade)}
                </span>
              </div>
            </div>
          ))}
        </div>
        <p className="text-[11px] text-neutral-400 font-light mt-3 p-3 bg-black rounded-lg border border-neutral-900">
          {C.footnote}
        </p>
      </Card>

      <div className="flex justify-between pt-4">
        <button onClick={onBack} className="btn-research-ghost">{C.back}</button>
        <button onClick={onNext} className="btn-research-primary">
          {C.next} <ChevronRight size={14} />
        </button>
      </div>
    </div>
  );
}

// ─────────────────────────────────────────
// Step 4: Research Questions
// ─────────────────────────────────────────
function Step4({ state, update, onNext, onBack }: {
  state: WizardState;
  update: (u: Partial<WizardState>) => void;
  onNext: () => void;
  onBack: () => void;
}) {
  const { locale } = useLocale();
  const questions = getQuestions(state.study_type, locale);

  const toggle = (q: string) => {
    const current = state.business_questions;
    if (current.includes(q)) {
      update({ business_questions: current.filter(x => x !== q) });
    } else {
      update({ business_questions: [...current, q] });
    }
  };

  return (
    <div className="space-y-6">
      <div>
        <div className="eyebrow mb-1">
          {locale === "en" ? "Step 4 of 5" : locale === "th" ? "ขั้นตอนที่ 4 จาก 5" : "第 4 步 / 共 5 步"}
        </div>
        <h2 className="font-display text-xl font-semibold text-white tracking-tight">
          {locale === "en"
            ? "Select Focal Research Questions"
            : locale === "th"
              ? "เลือกคำถามการวิจัยที่ต้องการวิเคราะห์"
              : "选择重点研究问题与评估假设"}
        </h2>
        <p className="text-xs text-neutral-400 font-light mt-1">
          {locale === "en"
            ? "Selected analytical questions structure the executive synthesis and sensitivity commentary."
            : locale === "th"
              ? "ระบบจะสรุปผลการทดลองและวิเคราะห์ความอ่อนไหวโดยมุ่งเน้นคำถามการวิจัยที่เลือก"
              : "实验报告摘要与敏感性分析将围绕选定的研究问题展开结构化论述。"}
        </p>
      </div>

      <div className="space-y-2">
        {questions.map((q, i) => {
          const selected = state.business_questions.includes(q);
          return (
            <button
              key={i}
              onClick={() => toggle(q)}
              className={cn(
                "w-full surface-card p-4 text-left flex items-center gap-3 transition-colors",
                selected ? "bg-neutral-900 border-neutral-600" : "hover:bg-[#171717]"
              )}
            >
              <div className={cn(
                "w-4 h-4 rounded border flex items-center justify-center text-[10px] shrink-0 transition-colors",
                selected ? "bg-white text-black font-bold border-transparent" : "border-neutral-700"
              )}>
                {selected && "✓"}
              </div>
              <span className={cn("text-xs font-medium", selected ? "text-white" : "text-neutral-300")}>
                {q}
              </span>
            </button>
          );
        })}
      </div>

      <div className="flex justify-between pt-4">
        <button onClick={onBack} className="btn-research-ghost">
          {locale === "en" ? "← Back" : locale === "th" ? "← ย้อนกลับ" : "← 返回"}
        </button>
        <button onClick={onNext} className="btn-research-primary">
          {locale === "en" ? "Continue" : locale === "th" ? "ถัดไป" : "下一步"} <ChevronRight size={14} />
        </button>
      </div>
    </div>
  );
}

// ─────────────────────────────────────────
// Step 5: Cohort Scale & LLM Inference Credential
// ─────────────────────────────────────────
function Step5({ state, update, onBack, onSubmit, submitting }: {
  state: WizardState;
  update: (u: Partial<WizardState>) => void;
  onBack: () => void;
  onSubmit: () => void;
  submitting: boolean;
}) {
  const { locale } = useLocale();
  const selected = PLAN_META[state.plan_code];
  const [aiApiKey, setAiApiKey] = useState(() => getStoredAiApiKey());
  const keyValid = aiApiKey.trim().length >= 10;

  const step5Labels = {
    en: {
      eyebrow: "Step 5 of 5",
      title: "Synthetic Cohort Depth & LLM Inference Credential",
      sub: "Select the stratified Thailand NSO sample size and Monte Carlo draw count, and configure your Google Gemini API key for qualitative weak-signal extraction.",
      keyLabel: "Google Gemini API Key (Runtime Qualitative & Grounding Engine)",
      required: "* Required",
      keyHint: "Stored in local browser session only; passed via X-AI-API-Key header",
      keyPlaceholder: "Paste Google Gemini API Key (e.g. AIzaSy...)",
      keyErr: "Provide a valid Google Gemini API Key (minimum 10 characters) to authorize qualitative weak-signal extraction.",
      agents: "synthetic agents",
      draws: (n: number) => `${n} MC draws`,
      scenarios: "counterfactual scenarios",
      summary: "Experimental Configuration Summary",
      studyName: "Experiment Title",
      unnamed: "(Untitled)",
      studyType: "Experimental Module",
      scale: "Cohort Specification",
      pop: "Synthetic Population (N)",
      mc: "Monte Carlo Draws",
      inference: "Qualitative Signal Engine",
      inferenceVal: "Google Gemini API (Client Session Key)",
      back: "← Back",
      run: "Execute Simulation →",
      running: "Initializing Simulation…",
    },
    th: {
      eyebrow: "ขั้นตอนที่ 5 จาก 5",
      title: "กำหนดขนาดประชากรสังเคราะห์และการเชื่อมต่อโมเดลภาษา",
      sub: "เลือกระดับจำนวนตัวแทนผู้บริโภคสังเคราะห์และรอบการสุ่ม Monte Carlo พร้อมระบุคีย์ Google Gemini API สำหรับสกัดสัญญาณเชิงคุณภาพขณะประมวลผล",
      keyLabel: "Google Gemini API Key (สำหรับการสกัดสัญญาณเชิงคุณภาพ)",
      required: "* จำเป็น",
      keyHint: "จัดเก็บเฉพาะในเบราว์เซอร์ของผู้วิจัย และส่งผ่าน Header X-AI-API-Key",
      keyPlaceholder: "ระบุคีย์ Google Gemini API (เช่น AIzaSy...)",
      keyErr: "กรุณาระบุคีย์ Google Gemini API ที่ถูกต้อง (อย่างน้อย 10 ตัวอักษร) เพื่อเริ่มการจำลอง",
      agents: "ตัวแทนสังเคราะห์",
      draws: (n: number) => `${n} รอบ MC`,
      scenarios: "สถานการณ์เปรียบเทียบ",
      summary: "สรุปพารามิเตอร์การประมวลผล",
      studyName: "ชื่อการทดลอง",
      unnamed: "(ยังไม่ระบุ)",
      studyType: "โมดูลการทดลอง",
      scale: "ระดับกลุ่มตัวอย่าง",
      pop: "จำนวนประชากรสังเคราะห์ (N)",
      mc: "จำนวนรอบสุ่ม Monte Carlo",
      inference: "การประมวลผลสัญญาณเชิงคุณภาพ",
      inferenceVal: "Google Gemini API (คีย์ประจำเซสชันผู้วิจัย)",
      back: "← ย้อนกลับ",
      run: "เริ่มประมวลผลการจำลอง →",
      running: "กำลังเริ่มต้นการทดลอง…",
    },
    zh: {
      eyebrow: "第 5 步 / 共 5 步",
      title: "抽样深度与推理模型密钥配置",
      sub: "选择泰国 NSO 分层合成人口规模与蒙特卡洛抽样轮数，并配置用于运行时定性弱信号提取的 Google Gemini API 密钥。",
      keyLabel: "Google Gemini API Key（运行时定性弱信号与公开检索推理）",
      required: "* 必填",
      keyHint: "仅保存在当前浏览器会话，随请求头 X-AI-API-Key 转发",
      keyPlaceholder: "填入 Google Gemini API Key（例如 AIzaSy...）",
      keyErr: "请填入有效的 Google Gemini API Key（不少于 10 位字符）以启用实验推理流水线。",
      agents: "名合成消费个体",
      draws: (n: number) => `${n} 轮 MC 抽样`,
      scenarios: "组反事实情景",
      summary: "实验运行规格确认",
      studyName: "实验名称",
      unnamed: "（未命名）",
      studyType: "实验模块",
      scale: "样本组配置",
      pop: "合成人口规模 (N)",
      mc: "蒙特卡洛轮数",
      inference: "弱信号推理引擎",
      inferenceVal: "Google Gemini API（客户端会话密钥）",
      back: "← 返回",
      run: "提交并启动仿真实验 →",
      running: "正在初始化实验…",
    },
  }[locale];

  return (
    <div className="space-y-6">
      <div>
        <div className="eyebrow mb-1">{step5Labels.eyebrow}</div>
        <h2 className="font-display text-xl font-semibold text-white tracking-tight">{step5Labels.title}</h2>
        <p className="text-xs text-neutral-400 font-light mt-1">{step5Labels.sub}</p>
      </div>

      <Card className="bg-neutral-950 border-neutral-800 space-y-2">
        <div className="flex items-center justify-between gap-2 flex-wrap">
          <label className="text-xs font-semibold text-white">
            {step5Labels.keyLabel} <span className="text-rose-400">{step5Labels.required}</span>
          </label>
          <span className="text-[10px] font-mono text-neutral-400">{step5Labels.keyHint}</span>
        </div>
        <Input
          type="password"
          value={aiApiKey}
          placeholder={step5Labels.keyPlaceholder}
          onChange={(e: React.ChangeEvent<HTMLInputElement>) => {
            setAiApiKey(e.target.value);
            setStoredAiApiKey(e.target.value);
          }}
        />
        {!keyValid && (
          <p className="text-[11px] text-amber-400 font-mono">{step5Labels.keyErr}</p>
        )}
      </Card>

      <div className="space-y-3">
        {(Object.entries(PLAN_META) as [PlanCode, typeof PLAN_META[PlanCode]][]).map(([code, plan]) => {
          const active = state.plan_code === code;
          const locPlan = PLAN_I18N[code]?.[locale];
          return (
            <button
              key={code}
              onClick={() => update({ plan_code: code })}
              className={cn(
                "w-full surface-card p-5 text-left transition-colors relative",
                active ? "bg-neutral-900 border-neutral-600" : "hover:bg-[#171717]"
              )}
            >
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <span className="font-semibold text-xs text-white">{locPlan?.label || plan.label}</span>
                  <span className="text-xs font-mono text-neutral-400">
                    N = {plan.population.toLocaleString()} {step5Labels.agents}
                  </span>
                </div>
                <span className="text-xs font-mono text-blue-300">{step5Labels.draws(plan.mc_rounds)}</span>
              </div>
              <p className="text-[11px] text-neutral-400 font-light mt-1">{locPlan?.desc || plan.desc}</p>
              <div className="flex items-center gap-3 mt-2 text-[10px] text-neutral-500 font-mono">
                <span>MNL + Prior-Predictive MC</span>
                <span>·</span>
                <span>{plan.scenarios} {step5Labels.scenarios}</span>
              </div>
            </button>
          );
        })}
      </div>

      <Card className="bg-black">
        <div className="eyebrow mb-2">{step5Labels.summary}</div>
        <div className="space-y-1.5 text-xs font-light">
          <div className="flex justify-between"><span className="text-neutral-400">{step5Labels.studyName}</span><span className="text-white">{state.name || step5Labels.unnamed}</span></div>
          <div className="flex justify-between"><span className="text-neutral-400">{step5Labels.studyType}</span><span className="text-white">{state.study_type ? (STUDY_TYPE_I18N[state.study_type]?.[locale]?.label || STUDY_TYPE_META[state.study_type].label) : "—"}</span></div>
          <div className="flex justify-between"><span className="text-neutral-400">{step5Labels.scale}</span><span className="text-white">{PLAN_I18N[state.plan_code]?.[locale]?.label || selected.label}</span></div>
          <div className="flex justify-between"><span className="text-neutral-400">{step5Labels.pop}</span><span className="text-white font-mono">{selected.population.toLocaleString()}</span></div>
          <div className="flex justify-between"><span className="text-neutral-400">{step5Labels.mc}</span><span className="text-white font-mono">{selected.mc_rounds}</span></div>
          <div className="flex justify-between"><span className="text-neutral-400">{step5Labels.inference}</span><span className="text-white font-mono">{step5Labels.inferenceVal}</span></div>
        </div>
      </Card>

      <div className="flex justify-between pt-4">
        <button onClick={onBack} className="btn-research-ghost">{step5Labels.back}</button>
        <button
          onClick={onSubmit}
          disabled={submitting || !keyValid}
          className={cn("btn-research-primary", (submitting || !keyValid) && "opacity-50 cursor-not-allowed")}
        >
          {submitting ? step5Labels.running : step5Labels.run}
        </button>
      </div>
    </div>
  );
}
