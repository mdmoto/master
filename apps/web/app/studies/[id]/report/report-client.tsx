"use client";

import { useState, useEffect } from "react";
import {
  BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer,
  CartesianGrid, LineChart, Line, ScatterChart, Scatter, ZAxis, Legend,
} from "recharts";
import { AlertTriangle, BookOpen, Download, FileText, Share2, MapPin, ShoppingBag } from "lucide-react";
import { Card } from "@/components/ui";
import { Locale, useLocale } from "@/lib/i18n";
import { trData, translateLimitationReason, translateWarning } from "@/lib/report-i18n";
import { cn, formatPercent } from "@/lib/utils";
import {
  THAILAND_BOUNDARY_SOURCE,
  THAILAND_BOUNDARY_VERSION,
  THAILAND_COUNTRY_PATH,
  THAILAND_MAP_BOUNDS,
  THAILAND_PROVINCE_PATH,
} from "@/lib/thailand-boundary";

const COUNTRY_NAME_I18N: Record<string, Record<Locale, string>> = {
  TH: { en: "Thailand", th: "ประเทศไทย", zh: "泰国" },
};

interface ReportData {
  study_name: string;
  study_type?: string;
  country_code?: string;
  country_name?: string;
  currency_code?: string;
  currency_symbol?: string;
  run_id: string;
  world_model_version: string;
  simulation_model_version: string;
  category_key?: string;
  population_size: number;
  category_eligible_population?: number;
  model_sample_size?: number;
  mc_rounds: number;
  generated_at: string;
  calibration_status?: string;
  calibration_scope?: {
    population_demographics?: string;
    income_tier_distribution?: string;
    regional_income_spread?: string;
    choice_coefficients?: string;
    behavioral_traits?: string;
  };
  validation_scope?: {
    macro_demographics?: string;
    choice_coefficients?: string;
    behavioral_traits?: string;
  };
  executive_summary: {
    recommendation: string;
    best_audience: string;
    main_barrier: string;
    best_scenario: string;
    next_steps: string[];
    key_metrics: { label: string; value: number; ci: number[]; interval_type?: string }[];
  };
  funnel: { stage: string; label: string; value: number; rate?: number }[];
  segments: {
    segment_id?: string;
    name: string;
    size: number;
    purchase_rate: number;
    drivers: string[];
    barriers: string[];
    preferred_channel?: string;
  }[];
  price_elasticity: { price: number; purchase_rate: number; revenue_idx: number; purchase_p10?: number; purchase_p90?: number }[];
  scenarios: { name: string; purchase_rate: number; revenue_idx: number; margin_idx: number; purchase_p10?: number; purchase_p90?: number }[];
  regional_breakdown: { region: string; share: string; purchase_rate: number; readiness: string }[];
  channels: {
    channel: string;
    fit_score: number;
    relative_purchase_index?: number;
    conversion?: string;
    recommendation: string;
    method?: string;
  }[];
  consumer_voices: {
    persona: string;
    segment: string;
    sentiment: string;
    quote: string;
    reasoning: string;
    price_reaction?: string;
    preferred_channel?: string;
  }[];
  sample_profile?: {
    population_size: number;
    display_sample_size: number;
    location_status: string;
    location_disclosure: string;
    points: Array<{
      person_id: string;
      age: number;
      age_group: string;
      household_income_thb: number;
      household_income_local?: number;
      income_tier: string;
      region: string;
      province: string;
      latitude: number;
      longitude: number;
      category_eligible: boolean;
    }>;
    age_distribution: Array<{ label: string; share: number }>;
    income_distribution: Array<{ label: string; share: number }>;
    region_distribution: Array<{ label: string; share: number }>;
  };
  social_dynamics?: Array<{
    scenario_id: string;
    name: string;
    period: number;
    awareness_rate: number;
    cumulative_adoption_rate: number;
    relative_sales_index: number;
    sentiment_balance: number;
    status: string;
  }>;
  social_evidence?: {
    version: string;
    effective_date: string;
    policy: string;
    platforms: Array<{
      platform: string;
      recommended_path: string;
      public_market_scan: string;
      status: string;
      official_reference?: string | null;
    }>;
  };
  evidence_estimates?: Array<{
    topic: string;
    result: string;
    grade: string;
    basis: string;
    limitation: string;
  }>;
  evidence_acquisition?: {
    execution_policy: string;
    collectors: Array<{
      collector: string;
      status: string;
      result_count: number;
      fallback_result?: string | null;
    }>;
  };
  market_research?: {
    version: string;
    status: string;
    query?: string;
    consumer_search_query?: string;
    source_count: number;
    candidate_count?: number;
    platform_counts: Record<string, number>;
    consumer_search_queries?: string[];
    evidence_target?: {
      minimum: number;
      target: number;
      maximum: number;
      target_met: boolean;
    };
    collectors?: Array<{
      collector: string;
      status: string;
      requested: number;
      result_count: number;
      query_count?: number;
      completed_queries?: number;
      estimated_credits?: number;
      access_mode?: string;
      failure_reason?: string | null;
      fallback_result?: string | null;
    }>;
    source_health?: {
      version: string;
      checked_at: string;
      overall_status: string;
      health_counts: Record<string, number>;
      adapters: Array<{
        adapter_id: string;
        collector: string;
        health: string;
        collector_status: string;
        requested: number;
        result_count: number;
        success_rate?: number | null;
        failure_reason?: string | null;
        fallback_result?: string | null;
      }>;
    };
    evidence_audit?: {
      version: string;
      status: string;
      accepted_count: number;
      duplicate_url_count: number;
      duplicate_content_count: number;
      provenance_coverage: number;
      content_hash_coverage: number;
      publication_time_coverage: number;
      stale_publication_count: number;
      top_domain?: string | null;
      top_domain_share: number;
      data_status_counts: Record<string, number>;
      flags: string[];
    };
    evidence: Array<{
      source_id: string;
      source_type: string;
      collector: string;
      platform: string;
      title: string;
      url: string;
      published_at?: string | null;
      collected_at: string;
      evidence_grade: string;
      content_sha256: string;
      excerpt?: string;
      observed_fields?: string[];
      evidence_role?: string;
      evidence_quality_score?: number;
      data_status?: string;
      limitation: string;
    }>;
    warnings?: string[];
    usage_policy?: {
      quantitative_effect?: string;
      allowed?: string[];
      not_allowed?: string[];
    };
  };
  macro_context?: {
    status: string;
    generated_at?: string;
    quantitative_effect: string;
    source_count?: number;
    reason?: string;
    national_cpi?: {
      year: number;
      month: number;
      price_index?: number | null;
      mom?: number | null;
      yoy?: number | null;
      aoa?: number | null;
    } | null;
    consumer_confidence?: {
      year: number;
      month: number;
      index_all?: number | null;
      index_current?: number | null;
      index_future?: number | null;
    } | null;
  };
  implied_wtp?: { attribute: string; score_increase: number; implied_wtp_thb: number; status: string }[];
  geo_analysis?: {
    dataset_id?: string;
    venue_type: string;
    locations: Array<{
      id: string;
      name: string;
      matched_zone?: string | null;
      latitude?: number | null;
      longitude?: number | null;
      coordinate_status: string;
      observed_poi: Record<string, number>;
      observed_poi_status: string;
      score_status?: string;
      formatted_address?: string | null;
      province?: string | null;
      target_audience_index: number;
      tourism_index: number;
      access_index: number;
      parking_index: number;
      market_activity_index: number;
      competition_saturation_index: number;
      resident_catchment_population_15m?: number | null;
      resident_population_index?: number | null;
      footfall_opportunity_index?: number | null;
      footfall_opportunity_status?: string;
      site_score: number;
      rank: number;
    }>;
    heatmap: Array<{
      latitude: number;
      longitude: number;
      intensity: number;
      data_class: string;
    }>;
    catchments: Array<{
      minutes: number;
      radius_km?: number;
      area_km2?: number | null;
      mode: string;
      data_class: string;
      location_id?: string;
      location_name?: string;
      estimated_resident_population?: number;
      estimated_resident_density_per_km2?: number | null;
      population_status?: string;
      population_dataset_id?: string;
      population_runtime_resolution?: string;
    }>;
    operations: {
      daily_visit_prior: number;
      daily_revenue_index_thb: number;
      peak_capacity_utilization: number;
      queue_risk: string;
      service_minutes_prior: number;
      status: string;
      hourly_demand: Array<{
        hour: string;
        visits: number;
        capacity_utilization: number;
        data_class: string;
      }>;
    };
    legend: Array<{ key: string; label: string; color: string }>;
    warnings: string[];
  } | null;
  commerce_analysis?: {
    marketplaces: string[];
    delivery_days: number;
    shipping_fee_thb: number;
    cod_available: boolean;
    official_store: boolean;
    checkout_trust_index: number;
    frictions: string[];
    status: string;
  } | null;
  visual_evidence?: {
    status: string;
    model_id?: string;
    appearance_summary?: string;
    visible_claims?: string[];
    visual_differentiators?: string[];
    trust_risks?: string[];
    confidence?: number;
    limitation?: string;
  };
  warnings?: string[];
  model_lineage?: {
    model_family?: string;
    calibration?: {
      profile_version?: string;
      status?: string;
      claim?: string;
      limitations?: string[];
      sources?: { source_id?: string; observed?: boolean }[];
      calibration_scope?: {
        population_demographics?: string;
        income_tier_distribution?: string;
        regional_income_spread?: string;
        choice_coefficients?: string;
        behavioral_traits?: string;
      };
      validation_scope?: {
        macro_demographics?: string;
        choice_coefficients?: string;
        behavioral_traits?: string;
      };
    };
    uncertainty?: { interval_type?: string; components?: string[]; validated_forecast_error?: number | null };
    agent_signal?: { status?: string; effective_weight?: number; sample_size?: number };
    decision_journey?: {
      version?: string;
      enabled?: boolean;
      stages?: string[];
      consumer_parameter_count?: number;
      advanced_choice_parameter_count?: number;
      status?: string;
    };
    category?: {
      category_key?: string;
      profile_version?: string;
      eligibility_status?: string;
      eligible_population_share?: number;
    };
  };
}

const EMPTY_REPORT: ReportData = {
  study_name: "Loading…",
  run_id: "—",
  world_model_version: "—",
  simulation_model_version: "—",
  population_size: 0,
  mc_rounds: 0,
  generated_at: "",
  calibration_status: "unknown",
  executive_summary: {
    recommendation: "",
    best_audience: "",
    main_barrier: "",
    best_scenario: "",
    next_steps: [],
    key_metrics: [],
  },
  funnel: [],
  segments: [],
  price_elasticity: [],
  scenarios: [],
  regional_breakdown: [],
  channels: [],
  consumer_voices: [],
};

const SECTIONS = [
  "executive_summary", "market_response", "segments",
  "sample_profile", "price_elasticity", "scenarios", "geo", "regional", "channels",
  "social_dynamics",
  "market_intelligence", "visual_evidence", "consumer_voices", "sensitivity", "methodology"
] as const;

const SECTION_LABELS_I18N: Record<typeof SECTIONS[number], Record<Locale, string>> = {
  executive_summary: { en: "Executive Synthesis", th: "บทสรุปผลการทดลอง", zh: "执行摘要" },
  market_response: { en: "Decision Funnel", th: "ลำดับขั้นการตัดสินใจ", zh: "转化漏斗" },
  segments: { en: "Strata Breakdown", th: "การวิเคราะห์กลุ่มประชากร", zh: "分层人群表现" },
  sample_profile: { en: "NSO Sample Distribution", th: "การกระจายตัวกลุ่มตัวอย่าง NSO", zh: "NSO 抽样分布" },
  price_elasticity: { en: "Price Elasticity Curve", th: "เส้นความยืดหยุ่นต่อราคา", zh: "价格响应弹性" },
  scenarios: { en: "Counterfactual Scenarios", th: "การเปรียบเทียบสถานการณ์จำลอง", zh: "反事实情景对比" },
  geo: { en: "Spatial & Operations", th: "พื้นที่และการดำเนินงาน", zh: "空间与分时容量" },
  regional: { en: "Regional Breakdown", th: "ผลลัพธ์รายภูมิภาค", zh: "区域表现" },
  channels: { en: "Channel Fit Index", th: "ความเหมาะสมของช่องทาง", zh: "渠道适配指数" },
  social_dynamics: { en: "Diffusion Scenarios", th: "แบบจำลองการแพร่กระจาย", zh: "扩散情景推演" },
  market_intelligence: { en: "Grounded Public Evidence", th: "หลักฐานข้อมูลสาธารณะ", zh: "公开证据审计" },
  visual_evidence: { en: "Visual Stimulus Audit", th: "การวิเคราะห์ภาพสิ่งเร้า", zh: "视觉刺激分析" },
  consumer_voices: { en: "Qualitative Weak Signals", th: "สัญญาณเชิงคุณภาพตัวอย่าง", zh: "定性代表反馈" },
  sensitivity: { en: "Parameter Sensitivity", th: "ความอ่อนไหวของพารามิเตอร์", zh: "参数敏感性分析" },
  methodology: { en: "Lineage & Appendix", th: "แหล่งข้อมูลและภาคผนวก", zh: "数据血缘与附录" },
};

function reportTerms(data: ReportData, locale: Locale) {
  const venue = ["VENUE_STUDY", "SITE_COMPARISON", "OPERATING_SCENARIO"].includes(data.study_type ?? "");
  const creative = data.study_type === "CREATIVE_TEST";
  if (locale === "en") {
    return {
      intent: venue ? "Visit Propensity" : creative ? "Action Propensity" : "Choice Probability",
      probability: venue ? "Model Visit Probability" : creative ? "Model Action Probability" : "Model Choice Probability",
      scenario: venue ? "Venue & Operating Counterfactuals" : creative ? "Stimulus Framing Counterfactuals" : "Product & Pricing Counterfactuals",
      channel: venue ? "Visit-Acquisition Channel Affinity" : creative ? "Exposure Channel Affinity" : "Distribution Channel Affinity",
      relative: venue ? "Relative Visit Index" : creative ? "Relative Action Index" : "Relative Choice Index",
    };
  }
  if (locale === "th") {
    return {
      intent: venue ? "แนวโน้มการเข้าใช้บริการ" : creative ? "แนวโน้มการตอบสนอง" : "ความน่าจะเป็นในการเลือกซื้อ",
      probability: venue ? "ความน่าจะเป็นเข้าร้านตามแบบจำลอง" : creative ? "ความน่าจะเป็นตอบสนองตามแบบจำลอง" : "ความน่าจะเป็นเลือกซื้อตามแบบจำลอง",
      scenario: venue ? "การเปรียบเทียบสถานการณ์หน้าร้านและการดำเนินงาน" : creative ? "การเปรียบเทียบชุดสื่อสิ่งเร้า" : "การเปรียบเทียบสถานการณ์สินค้าและระดับราคา",
      channel: venue ? "ดัชนีความเหมาะสมของช่องทางดึงลูกค้าเข้าร้าน" : creative ? "ดัชนีความเหมาะสมของช่องทางสื่อสาร" : "ดัชนีความเหมาะสมของช่องทางจัดจำหน่าย",
      relative: venue ? "ดัชนีการเข้าร้านสัมพัทธ์" : creative ? "ดัชนีการตอบสนองสัมพัทธ์" : "ดัชนีการเลือกซื้อสัมพัทธ์",
    };
  }
  return {
    intent: venue ? "到店意向率" : creative ? "行动倾向率" : "选择意向率",
    probability: venue ? "模型到店概率" : creative ? "模型行动概率" : "模型选择概率",
    scenario: venue ? "门店与经营反事实情景对比" : creative ? "传播刺激反事实情景对比" : "产品与定价反事实情景对比",
    channel: venue ? "获客渠道适配度指数" : creative ? "触达渠道适配度指数" : "分发渠道适配度指数",
    relative: venue ? "相对到店指数" : creative ? "相对行动指数" : "相对选择指数",
  };
}

const SENTIMENT_STYLE: Record<string, { tagClass: string; label: Record<Locale, string> }> = {
  positive: { tagClass: "tag-positive", label: { en: "Positive", th: "เชิงบวก", zh: "积极" } },
  neutral: { tagClass: "tag-neutral", label: { en: "Neutral", th: "เป็นกลาง", zh: "中立" } },
  negative: { tagClass: "tag-negative", label: { en: "Negative", th: "เชิงลบ", zh: "消极" } },
};

function calibrationLabel(
  locale: Locale,
  status?: string,
  countryCode?: string,
  calibrationScope?: { choice_coefficients?: string; behavioral_traits?: string },
) {
  const code = (countryCode || "TH").toUpperCase();
  const cName = COUNTRY_NAME_I18N[code]?.[locale] || "Thailand";
  const isLocalized =
    calibrationScope?.choice_coefficients === "localized_expert_prior" ||
    status === "official_macro_population_with_localized_choice_priors" ||
    status === "official_macro_calibrated_choice_prior";

  if (locale === "en") {
    if (status === "validated") return `${cName} Empirically Backtested`;
    if (status === "observed_choice_fit_unvalidated") return `${cName} Observed-Choice Fitted (Pending Holdout)`;
    return isLocalized
      ? `${cName} Official NSO Macro Calibration · Localized Choice Priors`
      : `${cName} Official Macro Calibration · Transferred Choice Priors`;
  }
  if (locale === "th") {
    if (status === "validated") return `${cName} ผ่านการทดสอบย้อนหลังเชิงประจักษ์แล้ว`;
    if (status === "observed_choice_fit_unvalidated") return `${cName} ประมาณค่าจากข้อมูลเลือกจริง (รอทดสอบนอกกลุ่มตัวอย่าง)`;
    return isLocalized
      ? `ปรับเทียบสถิติมหภาค NSO ${cName} · พารามิเตอร์พฤติกรรมเฉพาะพื้นที่`
      : `ปรับเทียบสถิติมหภาค ${cName} · พารามิเตอร์เทียบเคียงข้ามตลาด`;
  }
  if (status === "validated") return `${cName}已完成历史回测`;
  if (status === "observed_choice_fit_unvalidated") return `${cName}真实选择数据拟合（待样本外回测）`;
  return isLocalized
    ? `${cName}官方宏观校准 · 本地化专家先验`
    : `${cName}官方宏观校准 · 迁移先验`;
}

const FUNNEL_COPY: Record<
  Locale,
  Record<string, Record<string, { label: string; description: string }>>
> = {
  en: {
    product: {
      eligible: { label: "Category-Eligible Stratum", description: "Synthetic households satisfying category eligibility priors" },
      aware: { label: "Product Awareness", description: "Agents reached under baseline exposure parameters" },
      understood: { label: "Value Comprehension", description: "Agents comprehending core attributes, price P, and utility claims" },
      searched: { label: "Information Acquisition", description: "Agents completing active/passive specification lookup" },
      compared: { label: "Choice-Set Comparison", description: "Agents evaluating focal product against competitors & outside option" },
      trusted: { label: "Trust Threshold Cleared", description: "Brand, review, and warranty signals exceed agent trust threshold" },
      checkout: { label: "Transaction Friction Cleared", description: "Payment, shipping, and budget constraints satisfied" },
      considered: { label: "Active Consideration Set", description: "Agents retaining focal product inside final MNL evaluation set" },
      purchased: { label: "Expected Choice Selection", description: "Expected synthetic agents selecting focal product in MNL utility draw" },
      repeated: { label: "Post-Choice Repeat Propensity", description: "Expected choosers exhibiting repeat purchase propensity" },
      referred: { label: "Post-Choice Referral Propensity", description: "Expected choosers exhibiting peer word-of-mouth propensity" },
    },
    venue: {
      eligible: { label: "Catchment-Eligible Stratum", description: "Synthetic residents matching venue category and expenditure tier" },
      aware: { label: "Venue Awareness", description: "Agents aware of venue under local discovery assumptions" },
      understood: { label: "Occasion Fit", description: "Venue concept aligns with dining, cafe, or retail occasion" },
      searched: { label: "Location & Review Lookup", description: "Agents checking distance, average check, and ratings" },
      compared: { label: "Alternative Venue Comparison", description: "Evaluated against nearby venues and stay-at-home option" },
      trusted: { label: "Service Trust Cleared", description: "Ratings and concept signals clear personal quality threshold" },
      checkout: { label: "Travel & Check Friction Cleared", description: "Travel time, parking, and ticket size constraints met" },
      considered: { label: "Visit Consideration Set", description: "Agents retaining venue in active visit choice set" },
      purchased: { label: "Expected Venue Visit", description: "Expected agents choosing to visit under MNL utility model" },
      repeated: { label: "Repeat Visit Propensity", description: "Expected visitors inclined to return" },
      referred: { label: "Peer Recommendation Propensity", description: "Expected visitors inclined to recommend venue" },
    },
    creative: {
      eligible: { label: "Target Audience Stratum", description: "Synthetic cohort matching communication targeting rules" },
      aware: { label: "Stimulus Attention", description: "Agents attending to the visual/copy stimulus" },
      understood: { label: "Message Comprehension", description: "Agents accurately decoding core value claim" },
      searched: { label: "Follow-Up Inquiry", description: "Agents seeking supplementary product information" },
      compared: { label: "Claim Evaluation", description: "Comparing stimulus claim against alternatives" },
      trusted: { label: "Credibility Threshold", description: "Stimulus proof clears skepticism threshold" },
      checkout: { label: "Action Friction Cleared", description: "Click, inquiry, or purchase hesitation overcome" },
      considered: { label: "Action Consideration", description: "Agents inclined to evaluate promoted offer" },
      purchased: { label: "Expected Target Action", description: "Expected agents executing target conversion action" },
      repeated: { label: "Sustained Engagement", description: "Expected actors maintaining follow-on engagement" },
      referred: { label: "Stimulus Sharing Propensity", description: "Expected actors sharing or forwarding stimulus" },
    },
  },
  th: {
    product: {
      eligible: { label: "ประชากรที่เข้าเกณฑ์หมวดหมู่", description: "ตัวแทนครัวเรือนสังเคราะห์ที่ผ่านเกณฑ์คุณสมบัติของสินค้า" },
      aware: { label: "การรับรู้สินค้า (Awareness)", description: "ตัวแทนที่รับรู้ถึงสินค้าภายใต้เงื่อนไขการเปิดรับสื่อตั้งต้น" },
      understood: { label: "ความเข้าใจคุณค่าสินค้า", description: "เข้าใจฟังก์ชันหลัก ระดับราคา P และจุดเด่นของสินค้า" },
      searched: { label: "การสืบค้นข้อมูลประกอบ", description: "รวบรวมข้อมูลรายละเอียดและรีวิวเพียงพอต่อการประเมิน" },
      compared: { label: "การเปรียบเทียบชุดทางเลือก", description: "เปรียบเทียบราคาและคุณภาพกับคู่แข่งและทางเลือกไม่ซื้อ" },
      trusted: { label: "ผ่านเกณฑ์ความเชื่อมั่น", description: "คะแนนรีวิว การรับประกัน และความน่าเชื่อถือผ่านเกณฑ์ส่วนบุคคล" },
      checkout: { label: "ก้าวข้ามแรงเสียดทานการซื้อ", description: "ยอมรับเงื่อนไขงบประมาณ การชำระเงิน และการจัดส่ง" },
      considered: { label: "กลุ่มที่รับไว้พิจารณา (Consideration)", description: "นำสินค้าเป้าหมายเข้าสู่ชุดตัดสินใจเลือกขั้นสุดท้าย" },
      purchased: { label: "คาดการณ์การตัดสินใจเลือกซื้อ", description: "จำนวนคาดหมายของผู้บริโภคที่เลือกสินค้านี้ในสมการ MNL" },
      repeated: { label: "แนวโน้มการซื้อซ้ำ", description: "ผู้ที่เลือกซื้อซึ่งมีแนวโน้มกลับมาซื้อซ้ำในรอบถัดไป" },
      referred: { label: "แนวโน้มการบอกต่อ", description: "ผู้ที่เลือกซื้อซึ่งมีแนวโน้มแนะนำหรือแชร์ต่อให้ผู้อื่น" },
    },
    venue: {
      eligible: { label: "ประชากรกลุ่มเป้าหมายในพื้นที่", description: "ผู้บริโภคที่สอดคล้องกับประเภทร้านและระดับกำลังซื้อ" },
      aware: { label: "การรับรู้หน้าร้าน", description: "รับรู้การมีอยู่ของร้านภายใต้เงื่อนไขการค้นหาในพื้นที่" },
      understood: { label: "สอดคล้องกับโอกาสการใช้บริการ", description: "แนวคิดร้านตรงกับความต้องการมื้ออาหาร คาเฟ่ หรือการซื้อสินค้า" },
      searched: { label: "ตรวจสอบพิกัดและรีวิว", description: "รับทราบที่ตั้ง ราคาต่อบิล และเวลาเปิดทำการ" },
      compared: { label: "เปรียบเทียบกับร้านทางเลือกอื่น", description: "เปรียบเทียบกับคู่แข่งในย่านและทางเลือกไม่ออกเดินทาง" },
      trusted: { label: "ผ่านเกณฑ์ความไว้วางใจ", description: "ภาพลักษณ์และรีวิวผ่านเกณฑ์ความเชื่อมั่น" },
      checkout: { label: "ก้าวข้ามอุปสรรคการเดินทาง", description: "ยอมรับระยะทาง ที่จอดรถ และระดับราคาต่อบิล" },
      considered: { label: "รับไว้พิจารณาเข้าใช้บริการ", description: "นำร้านเข้าสู่ชุดตัวเลือกในการตัดสินใจเดินทาง" },
      purchased: { label: "คาดการณ์การเข้าใช้บริการ", description: "จำนวนคาดหมายของผู้ที่ตัดสินใจเข้าร้านตามสมการ MNL" },
      repeated: { label: "แนวโน้มการกลับมาซ้ำ", description: "ผู้เข้าใช้บริการที่มีแนวโน้มกลับมาอีกครั้ง" },
      referred: { label: "แนวโน้มการแนะนำต่อ", description: "ผู้เข้าใช้บริการที่มีแนวโน้มบอกต่อคนใกล้ชิด" },
    },
    creative: {
      eligible: { label: "กลุ่มผู้รับสารเป้าหมาย", description: "ประชากรสังเคราะห์ที่ตรงตามเงื่อนไขกลุ่มเป้าหมายของสื่อ" },
      aware: { label: "การเข้าถึงและดึงดูดความสนใจ", description: "สังเกตเห็นสื่อสิ่งเร้าภายใต้เงื่อนไขช่องทางที่กำหนด" },
      understood: { label: "ความเข้าใจสาระสำคัญ", description: "ตีความข้อเสนอและคุณค่าหลักในสื่อได้อย่างถูกต้อง" },
      searched: { label: "การค้นหาข้อมูลเพิ่มเติม", description: "สืบค้นรายละเอียดต่อยอดหลังจากเห็นสื่อ" },
      compared: { label: "เปรียบเทียบข้อเสนอกับทางเลือกอื่น", description: "ประเมินความน่าสนใจเทียบกับคู่แข่งในตลาด" },
      trusted: { label: "เกิดความเชื่อถือในเนื้อหา", description: "หลักฐานในสื่อผ่านเกณฑ์ความน่าเชื่อถือ" },
      checkout: { label: "ลดความลังเลในการตอบสนอง", description: "ก้าวข้ามอุปสรรคในการคลิกหรือสอบถาม" },
      considered: { label: "เกิดความตั้งใจพิจารณา", description: "พร้อมพิจารณาข้อเสนอที่สื่อสาร" },
      purchased: { label: "คาดการณ์การตอบสนองเป้าหมาย", description: "จำนวนคาดหมายของผู้ที่ดำเนินการตามเป้าหมายของสื่อ" },
      repeated: { label: "การติดตามต่อเนื่อง", description: "ผู้ที่มีแนวโน้มมีส่วนร่วมต่อเนื่องในระยะถัดไป" },
      referred: { label: "แนวโน้มการแชร์สื่อต่อ", description: "ผู้ที่มีแนวโน้มส่งต่อข้อมูลให้ผู้อื่น" },
    },
  },
  zh: {
    product: {
      eligible: { label: "符合品类资格的目标样本", description: "根据品类资格先验筛出的潜在合成消费者" },
      aware: { label: "商品认知触达", description: "在基准曝光参数下注意到被测商品" },
      understood: { label: "属性与价值理解", description: "理解主要功能属性、价格变量 P 与核心效用主张" },
      searched: { label: "信息检索完成", description: "完成必要的主动或被动商品规格核查" },
      compared: { label: "选择集多方案比较", description: "将被测商品与具名竞品及不购买项进行效用比较" },
      trusted: { label: "跨过信任门槛", description: "评价、品牌与售后保障信号达到个体信任阈值" },
      checkout: { label: "跨过交易摩擦", description: "预算约束、支付方式与配送条件满足要求" },
      considered: { label: "纳入最终考虑集", description: "愿意在最终 MNL 离散选择集中保留被测商品" },
      purchased: { label: "预计选择采纳", description: "MNL 随机效用模型中最终选择被测商品的期望人数" },
      repeated: { label: "采纳后预计复购", description: "预计选择者中具备重复购买倾向的期望人数" },
      referred: { label: "采纳后预计推荐", description: "预计选择者中具备口碑分享倾向的期望人数" },
    },
    venue: {
      eligible: { label: "符合商圈条件的目标样本", description: "根据业态类型、区域与消费能力筛出的潜在顾客" },
      aware: { label: "点位认知触达", description: "在本地可见性设定下注意到该点位" },
      understood: { label: "消费场景匹配", description: "点位定位与用餐、休闲或零售场景相符" },
      searched: { label: "位置与评价核查", description: "获取距离、人均消费与营业时段信息" },
      compared: { label: "替代去处比较", description: "与周边竞品点位及不出行外部项进行比较" },
      trusted: { label: "建立服务信任", description: "评价与品质信号达到个体信任门槛" },
      checkout: { label: "跨过出行与预算摩擦", description: "跨过路网耗时、停车便利度与客单价约束" },
      considered: { label: "纳入到店考虑集", description: "愿意将该点位保留在出行选择集中" },
      purchased: { label: "预计选择到店", description: "MNL 选择模型中最终选择到店的期望人数" },
      repeated: { label: "到店后预计复访", description: "预计到店者中具备再次访问倾向的人数" },
      referred: { label: "到店后预计推荐", description: "预计到店者中愿意推荐分享的人数" },
    },
    creative: {
      eligible: { label: "符合定向条件的受众样本", description: "按传播定向规则筛出的潜在受众" },
      aware: { label: "注意刺激素材", description: "在渠道触达条件下注意到视觉或文案刺激" },
      understood: { label: "核心信息理解", description: "准确理解核心主张、功能与价值表达" },
      searched: { label: "延伸信息搜集", description: "从刺激物及公开信息中取得足够判断线索" },
      compared: { label: "主张与替代项比较", description: "将传播主张与替代产品或不行动项比较" },
      trusted: { label: "形成可信判断", description: "素材证据与品牌信任达到个体阈值" },
      checkout: { label: "跨过行动摩擦", description: "克服点击、了解或转化顾虑" },
      considered: { label: "产生行动考虑", description: "愿意进一步评估刺激物所指向的标的" },
      purchased: { label: "预计执行目标行动", description: "模型中预计完成目标响应动作的期望人数" },
      repeated: { label: "预计持续互动", description: "采取行动后保持后续关注倾向的人数" },
      referred: { label: "预计转发分享", description: "采取行动后愿意分享传播的人数" },
    },
  },
};

function funnelCopy(data: ReportData, stage: string, locale: Locale) {
  const group = ["VENUE_STUDY", "SITE_COMPARISON", "OPERATING_SCENARIO", "RESTAURANT", "CAFE", "BAR", "RETAIL"].includes(data.study_type ?? "")
    ? "venue"
    : data.study_type === "CREATIVE_TEST"
      ? "creative"
      : "product";
  return FUNNEL_COPY[locale][group][stage] ?? {
    label: stage,
    description:
      locale === "en"
        ? "Estimated analytically under current experimental specification"
        : locale === "th"
          ? "ประมาณค่าจากสมการภายใต้เงื่อนไขการทดลองปัจจุบัน"
          : "本阶段由模型按当前实验条件估计",
  };
}

const CATEGORY_LABELS: Record<string, Record<Locale, string>> = {
  PET_WATER_FOUNTAIN: { en: "Smart Pet Water Fountain", th: "น้ำพุสัตว์เลี้ยงอัจฉริยะ", zh: "宠物智能饮水机" },
  GENERAL_CONSUMER_PRODUCT: { en: "General Consumer Product", th: "สินค้าอุปโภคบริโภคทั่วไป", zh: "通用消费品" },
  GENERIC_CONSUMER_PRODUCT: { en: "General Consumer Product", th: "สินค้าอุปโภคบริโภคทั่วไป", zh: "通用消费品" },
};

const MODEL_LABELS: Record<string, Record<Locale, string>> = {
  mnl_prior: {
    en: "Multinomial Logit (MNL, localized prior coefficients)",
    th: "แบบจำลอง Multinomial Logit (MNL, สัมประสิทธิ์ตั้งต้น)",
    zh: "多项逻辑离散选择模型（MNL，先验效用系数）",
  },
  mnl_with_observed_heterogeneity: {
    en: "Multinomial Logit with Observed Demographic Heterogeneity",
    th: "แบบจำลอง Multinomial Logit ที่รวมความแตกต่างของลักษณะประชากร",
    zh: "纳入可观测人口异质性的多项离散选择模型",
  },
  hybrid_journey_mixed_logit: {
    en: "Multi-Stage Decision Journey & Mixed Logit Random-Taste Model",
    th: "แบบจำลองลำดับขั้นการตัดสินใจและ Mixed Logit แบบความชอบสุ่ม",
    zh: "多阶段消费决策旅程与随机偏好混合 Logit 模型",
  },
  mixed_logit: {
    en: "Mixed Logit (Random-Coefficients Discrete Choice)",
    th: "แบบจำลอง Mixed Logit (สัมประสิทธิ์ความชอบแบบสุ่ม)",
    zh: "混合逻辑离散选择模型（Mixed Logit）",
  },
  latent_class: {
    en: "Latent-Class Multinomial Choice Model",
    th: "แบบจำลองการเลือกแบบแบ่งกลุ่มแฝง (Latent Class)",
    zh: "潜在类别离散选择模型（Latent Class）",
  },
  hierarchical_bayes: {
    en: "Hierarchical Bayes Conjoint Utility Model",
    th: "แบบจำลองอรรถประโยชน์แบบลำดับชั้นเบย์เซียน (Hierarchical Bayes)",
    zh: "分层贝叶斯联合效用模型",
  },
};

const UNCERTAINTY_LABELS: Record<string, Record<Locale, string>> = {
  prior_predictive_p10_p90: {
    en: "Prior-Predictive Interval (10th–90th Percentile, P10–P90)",
    th: "ช่วงคาดการณ์ตั้งต้น (เปอร์เซ็นไทล์ที่ 10–90, P10–P90)",
    zh: "先验预测区间（第 10–90 百分位，P10–P90）",
  },
  coefficient_prior_uncertainty: {
    en: "Parameter prior dispersion across Monte Carlo draws",
    th: "ความไม่แน่นอนของค่าพารามิเตอร์ตั้งต้นในการสุ่ม Monte Carlo",
    zh: "效用系数先验分布不确定性",
  },
  observed_population_heterogeneity: {
    en: "Thailand NSO demographic & household income stratification",
    th: "ความแตกต่างเชิงโครงสร้างประชากรและรายได้ครัวเรือน NSO",
    zh: "官方宏观人口与收入分层异质性",
  },
  fixed_taste_mnl: {
    en: "Fixed within-stratum taste structure",
    th: "โครงสร้างความชอบคงที่ภายในกลุ่มประชากรย่อย",
    zh: "分层内部固定偏好结构假定",
  },
  random_taste_heterogeneity: {
    en: "Individual-level random taste draws",
    th: "ความแปรปรวนของรสนิยมระดับบุคคลแบบสุ่ม",
    zh: "个体级随机偏好扰动",
  },
  multi_stage_consumer_decision_journey: {
    en: "Multi-stage funnel attrition journey",
    th: "การคัดกรองผ่านลำดับขั้นการตัดสินใจหลายระยะ",
    zh: "多阶段消费决策漏斗筛选",
  },
  single_stage_choice_journey: {
    en: "Single-stage multinomial utility evaluation",
    th: "การประเมินอรรถประโยชน์ขั้นตอนเดียว",
    zh: "单阶段离散选择效用评估",
  },
  no_llm_quantitative_effect: {
    en: "Zero LLM quantitative weight in this run",
    th: "ไม่มีผลกระทบเชิงปริมาณจาก LLM ในการรันครั้งนี้ (น้ำหนัก = 0)",
    zh: "本次大模型信号定量权重为 0",
  },
};

const STATUS_LABELS: Record<string, Record<Locale, string>> = {
  available: { en: "Available", th: "พร้อมใช้งาน", zh: "可用" },
  unavailable: { en: "Not Active", th: "ไม่ได้เปิดใช้งาน", zh: "未启用" },
  not_used: { en: "Not Used", th: "ไม่ได้ใช้", zh: "未使用" },
  disabled: { en: "Disabled", th: "ปิดใช้งาน", zh: "未启用" },
  partial: { en: "Partial", th: "บางส่วน", zh: "部分完成" },
  succeeded: { en: "Succeeded", th: "สำเร็จ", zh: "采集成功" },
  fallback: { en: "Prior Fallback", th: "ใช้ค่าตั้งต้นแทน", zh: "回退至先验" },
  not_supplied: { en: "Not Supplied", th: "ไม่ได้ระบุ", zh: "未提供" },
  threshold_not_met_or_customer_fit_used: { en: "Prior / Unpooled", th: "ใช้พารามิเตอร์ตั้งต้น", zh: "采用独立先验" },
  healthy: { en: "Healthy", th: "ปกติ", zh: "运行正常" },
  degraded: { en: "Degraded", th: "ลดระดับบางส่วน", zh: "部分降级" },
  inactive: { en: "Inactive", th: "ไม่ทำงาน", zh: "未启用" },
  not_run: { en: "Not Executed", th: "ไม่ได้รัน", zh: "未运行" },
  not_refreshed: { en: "Snapshot Pending", th: "รออัปเดต", zh: "尚未刷新" },
  passed: { en: "Audit Passed", th: "ผ่านการตรวจสอบ", zh: "审计通过" },
  attention_required: { en: "Review Advised", th: "ควรตรวจสอบ", zh: "需要关注" },
  not_applicable: { en: "Not Applicable", th: "ไม่เกี่ยวข้อง", zh: "本研究不适用" },
  public_only: { en: "Public Metadata Only", th: "เฉพาะข้อมูลสาธารณะ", zh: "仅使用公开资料" },
  customer_authorization_required: { en: "Authorization Required", th: "ต้องได้รับสิทธิ์เข้าถึง", zh: "需授权导出" },
  customer_authorization_or_provider_required: { en: "Research API / Auth", th: "ต้องใช้ Research API", zh: "需研究接口授权" },
  paid_api_access_required: { en: "Official API Tier", th: "ต้องใช้ Official API", zh: "需官方接口权限" },
  api_key_and_quota_required: { en: "API Key & Quota", th: "ต้องใช้คีย์และโควตา API", zh: "需官方接口密钥与配额" },
  mixed_public_and_authorized_data: { en: "Public + Panel Export", th: "ข้อมูลสาธารณะและพาเนล", zh: "公开证据与面板数据" },
};

const COLLECTOR_LABELS: Record<string, Record<Locale, string>> = {
  "Thailand NSO versioned snapshots": {
    en: "Thailand NSO Versioned Macro Snapshots",
    th: "ชุดข้อมูลสถิติมหภาคสำนักงานสถิติแห่งชาติ (NSO ไทย)",
    zh: "泰国国家统计局（NSO）版本化宏观快照",
  },
  "Thailand MOC CPI and consumer confidence": {
    en: "Thailand Ministry of Commerce CPI & Confidence",
    th: "ดัชนีราคาผู้บริโภค (CPI) และความเชื่อมั่น กระทรวงพาณิชย์ไทย",
    zh: "泰国商务部（MOC）CPI 与消费者信心指数",
  },
  "Category competitor public evidence": {
    en: "Category Competitor Public Retail Panel",
    th: "ชุดข้อมูลราคาและคุณลักษณะคู่แข่งสาธารณะในหมวดหมู่",
    zh: "品类竞品公开零售面板证据",
  },
  "Customer observed choice calibration": {
    en: "Empirical Observed-Choice Calibration (DCE / Logs)",
    th: "การสอบเทียบจากข้อมูลการตัดสินใจเลือกเชิงประจักษ์",
    zh: "实测观测选择集拟合校准",
  },
  "Pooled platform category calibration": {
    en: "Pooled De-Identified Category Benchmark",
    th: "ค่าอ้างอิงระดับหมวดหมู่จากการสังเคราะห์รวม",
    zh: "去标识化品类聚合基准",
  },
  "Open geospatial / POI evidence": {
    en: "Open Geospatial Street Network, POI & WorldPop Grid",
    th: "ข้อมูลภูมิสารสนเทศ โครงข่ายถนน สถานที่สำคัญ และ WorldPop",
    zh: "开放地理路网、周边设施与 WorldPop 网格",
  },
  "Structured LLM research": {
    en: "Bounded LLM Qualitative Weak-Signal Extraction",
    th: "การสกัดสัญญาณเชิงคุณภาพอย่างมีขอบเขตด้วย LLM",
    zh: "受限大语言模型结构化弱信号提取",
  },
  "Social platform evidence": {
    en: "Public Social & Diffusion Metadata",
    th: "ข้อมูลเมตาการแพร่กระจายบนแพลตฟอร์มสาธารณะ",
    zh: "公开社交传播元数据",
  },
  "Crawl4AI public page reader": {
    en: "Robots-Compliant Public Product Page Reader",
    th: "ตัวอ่านข้อมูลหน้าเว็บสินค้าสาธารณะตามกฎ robots.txt",
    zh: "合规公开网页元数据读取器",
  },
  "Firecrawl multi-query consumer research": {
    en: "Multi-Query Thai Consumer Public Search",
    th: "การสืบค้นข้อมูลสาธารณะหลายหัวข้อภาษาไทย",
    zh: "多主题泰文公开检索采集器",
  },
  "Gemini Grounding with Google Search": {
    en: "Citation-Grounded Public Web Search",
    th: "การสืบค้นเว็บสาธารณะพร้อมแหล่งอ้างอิง",
    zh: "带引用溯源的公开网页检索",
  },
  "YouTube public metadata": {
    en: "YouTube Public Video Metadata",
    th: "ข้อมูลเมตาวิดีโอสาธารณะบน YouTube",
    zh: "YouTube 公开视频元数据",
  },
  "Meta / TikTok public discovery": {
    en: "Meta / TikTok Public Content Discovery",
    th: "การสำรวจเนื้อหาสาธารณะบน Meta / TikTok",
    zh: "Meta / TikTok 公开内容索引",
  },
  "Lazada / Shopee public commerce evidence": {
    en: "Shopee / Lazada Public Offer Metadata",
    th: "ข้อมูลเมตาราคาเสนอขายสาธารณะบน Shopee / Lazada",
    zh: "Shopee / Lazada 公开商品报价元数据",
  },
};

const FALLBACK_LABELS: Record<string, Record<Locale, string>> = {
  versioned_population_prior: { en: "versioned macro population prior", th: "พารามิเตอร์ประชากรตั้งต้นตามเวอร์ชัน", zh: "版本化人口分布先验" },
  generic_competitor_prior: { en: "generic outside-option competitor prior", th: "พารามิเตอร์คู่แข่งมาตรฐาน", zh: "通用竞争选择集先验" },
  disclosed_choice_coefficient_prior: { en: "disclosed localized MNL coefficient priors", th: "สัมประสิทธิ์ MNL ตั้งต้นที่เปิดเผยไว้", zh: "已披露的本地化 MNL 系数先验" },
  customer_or_disclosed_choice_model: { en: "disclosed study-specific MNL priors", th: "แบบจำลองการเลือกตามค่าตั้งต้นที่เปิดเผย", zh: "已披露的专项选择模型先验" },
  synthetic_region_distribution: { en: "NSO synthetic regional distribution", th: "การกระจายตัวรายภูมิภาคสังเคราะห์ตาม NSO", zh: "NSO 合成区域分布" },
  model_segment_summary: { en: "deterministic MNL stratum summary", th: "บทสรุปกลุ่มประชากรจากสมการ MNL", zh: "选择模型确定性分群摘要" },
  disclosed_social_propagation_scenarios: { en: "disclosed dynamic diffusion shock priors", th: "สถานการณ์จำลองการแพร่กระจายตามค่าตั้งต้น", zh: "已披露参数的动态扩散情景" },
  public_search_discovery: { en: "public search index discovery", th: "ดัชนีการค้นหาสาธารณะ", zh: "公开搜索索引发现" },
  official_api_key_or_public_url: { en: "official API or public URL metadata", th: "API ทางการหรือ URL สาธารณะ", zh: "官方接口或公开网页元数据" },
  public_url_evidence_only: { en: "public URL metadata only", th: "เฉพาะข้อมูลจาก URL สาธารณะ", zh: "仅使用公开网页证据" },
  public_product_metadata_only: { en: "public product listing metadata only", th: "เฉพาะข้อมูลเมตาสินค้าสาธารณะ", zh: "仅使用公开商品元数据" },
  no_macro_shock_adjustment: { en: "zero macro-shock perturbation", th: "ไม่ปรับค่าผลกระทบมหภาคเพิ่มเติม", zh: "不施加额外宏观冲击扰动" },
};

const SOURCE_TYPE_LABELS: Record<string, Record<Locale, string>> = {
  public_page: { en: "Direct Public Page", th: "หน้าเว็บสาธารณะโดยตรง", zh: "直接公开页面" },
  consumer_public_search: { en: "Public Search Evidence", th: "ผลลัพธ์การค้นหาสาธารณะ", zh: "公开检索线索" },
  youtube_public_metadata: { en: "Public Video Metadata", th: "ข้อมูลเมตาวิดีโอสาธารณะ", zh: "公开视频元数据" },
};

const PLATFORM_ACCESS_LABELS: Record<string, Record<Locale, string>> = {
  restricted_for_commercial_use: {
    en: "Unauthenticated scraping prohibited by platform terms",
    th: "ข้อกำหนดแพลตฟอร์มไม่อนุญาตให้กวาดข้อมูลสาธารณะโดยไม่ผ่าน API",
    zh: "平台条款限制非授权公开抓取",
  },
  research_api_not_available_for_general_commercial_market_research: {
    en: "Research API restricted to approved academic / public-interest protocols",
    th: "Research API จำกัดเฉพาะโครงการวิจัยที่ผ่านการอนุมัติอย่างเป็นทางการ",
    zh: "研究接口仅面向获批学术协议开放",
  },
  paid_official_api_required: {
    en: "Requires approved official developer API tier",
    th: "ต้องเข้าถึงผ่านระดับสิทธิ์นักพัฒนาของ Official API",
    zh: "需通过官方开发者 API 权限读取",
  },
  official_api_with_quota: {
    en: "Accessible via official Data API subject to daily quota",
    th: "เข้าถึงได้ผ่าน Official Data API ภายใต้โควตารายวัน",
    zh: "可通过官方接口按配额读取",
  },
  transaction_and_conversion_not_public: {
    en: "Realized unit sales and checkout conversion rates are non-public",
    th: "ยอดขายจริงและอัตราการแปลงผลไม่ได้เปิดเผยต่อสาธารณะ",
    zh: "真实成交量与结账转化率非公开数据",
  },
};

const ATTRIBUTE_LABELS: Record<string, Record<Locale, string>> = {
  quality_score: { en: "Product Quality & Reliability", th: "คุณภาพและความทนทานของสินค้า", zh: "品质与可靠性" },
  review_score: { en: "Verified Review & Social Proof", th: "คะแนนรีวิวและหลักฐานจากผู้ใช้จริง", zh: "评价与口碑证据" },
  convenience_score: { en: "Purchase & Usage Convenience", th: "ความสะดวกในการซื้อและใช้งาน", zh: "购买与使用便利性" },
  localization_score: { en: "Thailand Context Localization", th: "ความสอดคล้องกับบริบทผู้บริโภคไทย", zh: "泰国本地化适配度" },
};

const REGION_LABELS: Record<string, Record<Locale, string>> = {
  "Bangkok Metro": {
    en: "Bangkok Metropolitan (Bangkok / Nonthaburi / Samut Prakan)",
    th: "กรุงเทพมหานครและปริมณฑล (กทม. / นนทบุรี / สมุทรปราการ)",
    zh: "曼谷都市圈（大曼谷 / 暖武里 / 北榄）",
  },
  "曼谷都市圈": {
    en: "Bangkok Metropolitan (Bangkok / Nonthaburi / Samut Prakan)",
    th: "กรุงเทพมหานครและปริมณฑล",
    zh: "曼谷都市圈（大曼谷 / 暖武里 / 北榄）",
  },
  "East / EEC": {
    en: "Eastern Economic Corridor — EEC (Chonburi / Pattaya / Rayong)",
    th: "ภาคตะวันออก / EEC (ชลบุรี / พัทยา / ระยอง)",
    zh: "东部经济走廊 EEC（春武里 / 芭提雅 / 罗勇）",
  },
  "东部经济走廊（EEC）": {
    en: "Eastern Economic Corridor — EEC",
    th: "ภาคตะวันออก / EEC",
    zh: "东部经济走廊 EEC（春武里 / 芭提雅 / 罗勇）",
  },
  Central: {
    en: "Central Plains (Ayutthaya / Samut Sakhon / Nakhon Pathom)",
    th: "ภาคกลาง (พระนครศรีอยุธยา / สมุทรสาคร / นครปฐม)",
    zh: "中部地区（大城 / 龙仔厝 / 佛统）",
  },
  "中部地区": {
    en: "Central Plains",
    th: "ภาคกลาง",
    zh: "中部地区（大城 / 龙仔厝 / 佛统）",
  },
  North: {
    en: "Northern Region (Chiang Mai / Chiang Rai / Phitsanulok)",
    th: "ภาคเหนือ (เชียงใหม่ / เชียงราย / พิษณุโลก)",
    zh: "北部地区（清迈 / 清莱 / 彭世洛）",
  },
  "北部地区": {
    en: "Northern Region",
    th: "ภาคเหนือ",
    zh: "北部地区（清迈 / 清莱 / 彭世洛）",
  },
  South: {
    en: "Southern Region (Phuket / Hat Yai / Surat Thani)",
    th: "ภาคใต้ (ภูเก็ต / หาดใหญ่ / สุราษฎร์ธานี)",
    zh: "南部地区（普吉岛 / 合艾 / 苏梅岛）",
  },
  "南部地区": {
    en: "Southern Region",
    th: "ภาคใต้",
    zh: "南部地区（普吉岛 / 合艾 / 苏梅岛）",
  },
  Northeast: {
    en: "Northeastern / Isan (Khon Kaen / Nakhon Ratchasima / Ubon)",
    th: "ภาคตะวันออกเฉียงเหนือ / อีสาน (ขอนแก่น / นครราชสีมา / อุบลฯ)",
    zh: "东北部地区 / 伊森（孔敬 / 呵叻 / 乌汶）",
  },
  "东北部地区": {
    en: "Northeastern / Isan",
    th: "ภาคตะวันออกเฉียงเหนือ (อีสาน)",
    zh: "东北部地区 / 伊森（孔敬 / 呵叻 / 乌汶）",
  },
};

function statusLabel(status: string | undefined, locale: Locale) {
  if (!status) return locale === "en" ? "Unrecorded" : locale === "th" ? "ไม่ระบุ" : "未记录";
  return STATUS_LABELS[status]?.[locale] ?? status;
}

function calibrationClaimText(
  locale: Locale,
  claim?: string,
) {
  if (locale === "en") {
    if (claim && /^[A-Za-z]/.test(claim.trim())) return claim;
    return "Thailand regional population, binary sex margins, household-income bands, provincial expenditure multipliers, and household size are calibrated to versioned NSO public aggregates; behavioral traits and discrete-choice utility coefficients remain localized expert priors.";
  }
  if (locale === "th") {
    return "โครงสร้างประชากรรายภูมิภาค สัดส่วนเพศ ชั้นรายได้ครัวเรือน รายจ่ายระดับจังหวัด และขนาดครัวเรือนได้รับการปรับเทียบจากข้อมูลสถิติสาธารณะของสำนักงานสถิติแห่งชาติ (NSO ไทย) ส่วนคุณลักษณะเชิงพฤติกรรมและสัมประสิทธิ์อรรถประโยชน์การเลือกเป็นค่าพารามิเตอร์ตั้งต้นของผู้เชี่ยวชาญเฉพาะพื้นที่";
  }
  return "泰国各府人口、性别分布、家庭收入分位数、省级收支与户均规模已使用泰国国家统计局（NSO）版本化公开汇总数据校准；行为特征与离散选择效用系数属于待验证的本地化专家先验。";
}

export function ReportClient({
  reportId,
  publicReportUrl,
}: {
  reportId?: string;
  publicReportUrl?: string;
}) {
  const { locale } = useLocale();
  const [activeSection, setActiveSection] = useState<typeof SECTIONS[number] | "all">("executive_summary");
  const [printingFull, setPrintingFull] = useState(false);
  const [preparingPdf, setPreparingPdf] = useState(false);
  const [reportData, setReportData] = useState<ReportData>(EMPTY_REPORT);
  const [loading, setLoading] = useState(true);
  const [loadError, setLoadError] = useState<string | null>(null);
  const [shareStatus, setShareStatus] = useState<string | null>(null);
  const visibleSections = SECTIONS.filter(section => (
    (section !== "geo" || Boolean(reportData.geo_analysis))
    && (section !== "visual_evidence" || reportData.visual_evidence?.status === "analyzed")
  ));
  const showAllSections = activeSection === "all" || printingFull;

  useEffect(() => {
    const handleAfterPrint = () => {
      setPrintingFull(false);
      setPreparingPdf(false);
    };
    window.addEventListener("afterprint", handleAfterPrint);
    return () => window.removeEventListener("afterprint", handleAfterPrint);
  }, []);

  const handlePrintFullReport = () => {
    if (activeSection === "all") {
      window.print();
      return;
    }
    setPreparingPdf(true);
    setPrintingFull(true);
    // Allow React to mount all 15 sections and Recharts ResponsiveContainers to measure real width before print dialog opens
    window.requestAnimationFrame(() => {
      window.setTimeout(() => {
        setPreparingPdf(false);
        window.print();
      }, 380);
    });
  };

  const handlePrintCurrentSection = () => {
    setPrintingFull(false);
    window.print();
  };

  const shareReport = async () => {
    try {
      const url = window.location.href;
      if (navigator.share) {
        await navigator.share({ title: trData(reportData.study_name, locale), url });
        setShareStatus(locale === "en" ? "Share sheet opened" : locale === "th" ? "เปิดหน้าต่างแชร์แล้ว" : "分享面板已打开");
      } else {
        await navigator.clipboard.writeText(url);
        setShareStatus(locale === "en" ? "Report URL copied" : locale === "th" ? "คัดลอกลิงก์รายงานแล้ว" : "报告链接已复制");
      }
    } catch (error) {
      if (error instanceof DOMException && error.name === "AbortError") return;
      setShareStatus(locale === "en" ? "Copy URL from address bar" : locale === "th" ? "กรุณาคัดลอกลิงก์จากแถบเบราว์เซอร์" : "请直接复制浏览器地址栏链接");
    }
  };

  useEffect(() => {
    if (publicReportUrl) {
      (async () => {
        try {
          const response = await fetch(publicReportUrl);
          if (!response.ok) throw new Error("Baseline report JSON unavailable");
          const data = await response.json() as ReportData;
          if (!data.executive_summary) throw new Error("Incomplete report schema");
          setReportData(data);
        } catch (error) {
          setLoadError(error instanceof Error ? error.message : "Failed to load baseline report");
        } finally {
          setLoading(false);
        }
      })();
      return;
    }
    if (reportId && (reportId.startsWith("rpt_") || reportId.startsWith("study_"))) {
      (async () => {
        try {
          const { getReportApi } = await import("@/lib/api-client");
          const data = await getReportApi<ReportData>(reportId);
          if (data && data.executive_summary) {
            setReportData(data);
          } else {
            throw new Error("Incomplete report schema");
          }
        } catch (error) {
          setLoadError(error instanceof Error ? error.message : "Failed to load report");
        } finally {
          setLoading(false);
        }
      })();
    } else {
      setLoadError("Missing valid report identifier");
      setLoading(false);
    }
  }, [reportId, publicReportUrl]);

  if (loading) {
    return (
      <div className="p-8">
        <Card>
          <div className="eyebrow mb-2">
            {locale === "en" ? "Loading Output" : locale === "th" ? "กำลังโหลดรายงาน" : "正在读取报告"}
          </div>
          <p className="text-sm text-neutral-300">
            {locale === "en"
              ? "Retrieving simulation output and lineage metadata…"
              : locale === "th"
                ? "กำลังดึงข้อมูลผลลัพธ์การจำลองและประวัติชุดข้อมูล…"
                : "正在读取仿真输出与数据血缘记录…"}
          </p>
        </Card>
      </div>
    );
  }

  if (loadError) {
    return (
      <div className="p-8">
        <Card>
          <div className="eyebrow mb-2">
            {locale === "en" ? "Report Unavailable" : locale === "th" ? "ไม่สามารถเปิดรายงานได้" : "报告暂不可用"}
          </div>
          <h2 className="text-base font-semibold text-white">
            {locale === "en" ? "Unable to Load Simulation Report" : locale === "th" ? "โหลดข้อมูลรายงานไม่สำเร็จ" : "报告读取失败"}
          </h2>
          <p className="text-xs text-neutral-400 mt-2">{loadError}</p>
        </Card>
      </div>
    );
  }

  const renderSection = (sec: typeof SECTIONS[number]) => {
    switch (sec) {
      case "executive_summary":
        return <ExecutiveSummarySection data={reportData} locale={locale} />;
      case "market_response":
        return <MarketResponseSection data={reportData} locale={locale} />;
      case "segments":
        return <SegmentsSection data={reportData} locale={locale} />;
      case "sample_profile":
        return <SampleProfileSection data={reportData} locale={locale} noAnim={showAllSections} />;
      case "price_elasticity":
        return <PriceElasticitySection data={reportData} locale={locale} noAnim={showAllSections} />;
      case "scenarios":
        return <ScenariosSection data={reportData} locale={locale} noAnim={showAllSections} />;
      case "geo":
        return <GeoAnalysisSection data={reportData} locale={locale} noAnim={showAllSections} />;
      case "regional":
        return <RegionalSection data={reportData} locale={locale} />;
      case "channels":
        return <ChannelsSection data={reportData} locale={locale} />;
      case "social_dynamics":
        return <SocialDynamicsSection data={reportData} locale={locale} noAnim={showAllSections} />;
      case "market_intelligence":
        return <MarketIntelligenceSection data={reportData} locale={locale} />;
      case "visual_evidence":
        return <VisualEvidenceSection data={reportData} locale={locale} />;
      case "consumer_voices":
        return <ConsumerVoicesSection data={reportData} locale={locale} />;
      case "sensitivity":
        return <SensitivitySection data={reportData} locale={locale} />;
      case "methodology":
        return <MethodologySection data={reportData} locale={locale} />;
      default:
        return null;
    }
  };

  return (
    <div className="print-report-wrap flex h-full">
      <aside className="w-56 shrink-0 border-r border-neutral-900 bg-base py-6 sticky top-0 h-screen overflow-y-auto">
        <div className="px-4 mb-3">
          <span className="eyebrow">
            {locale === "en" ? "Report Sections" : locale === "th" ? "สารบัญรายงาน" : "报告章节"}
          </span>
        </div>
        <div className="px-2 mb-3 pb-3 border-b border-neutral-900">
          <button
            onClick={() => setActiveSection("all")}
            className={cn(
              "w-full text-left px-3 py-2 rounded-lg text-xs font-medium transition-colors flex items-center gap-2",
              activeSection === "all"
                ? "bg-blue-500/15 text-blue-200 border border-blue-400/30 font-semibold"
                : "text-neutral-300 hover:text-white hover:bg-neutral-900/50 border border-neutral-800/70"
            )}
          >
            <BookOpen size={13} className="shrink-0" />
            <span className="truncate">
              {locale === "en"
                ? `Full Report (${visibleSections.length})`
                : locale === "th"
                  ? `ฉบับสมบูรณ์ (${visibleSections.length} บท)`
                  : `完整全文视图 (${visibleSections.length} 章)`}
            </span>
          </button>
        </div>
        <nav className="space-y-1 px-2">
          {visibleSections.map(sec => (
            <button
              key={sec}
              onClick={() => setActiveSection(sec)}
              className={cn(
                "w-full text-left px-3 py-2 rounded-lg text-xs font-medium transition-colors flex items-center gap-2",
                activeSection === sec
                  ? "bg-neutral-900 text-white font-semibold"
                  : "text-neutral-400 hover:text-white hover:bg-neutral-900/40"
              )}
            >
              {activeSection === sec && <span className="w-1 h-1 rounded-full bg-white shrink-0" />}
              {SECTION_LABELS_I18N[sec][locale]}
            </button>
          ))}
        </nav>

        <div className="mx-3 mt-8 p-3 rounded-xl bg-neutral-950 border border-neutral-900 text-[10px] space-y-2">
          <div>
            <div className="text-neutral-500">
              {locale === "en" ? "Run Identifier" : locale === "th" ? "รหัสการประมวลผล" : "运行编号"}
            </div>
            <div className="font-mono text-neutral-300 truncate">{reportData.run_id}</div>
          </div>
          <div>
            <div className="text-neutral-500">
              {locale === "en" ? "Population Snapshot" : locale === "th" ? "เวอร์ชันข้อมูลประชากร" : "人口模型快照"}
            </div>
            <div className="font-mono text-neutral-300">{reportData.world_model_version}</div>
          </div>
          <div>
            <div className="text-neutral-500">
              {locale === "en" ? "Synthetic Cohort" : locale === "th" ? "ขนาดประชากรสังเคราะห์" : "合成人群规模"}
            </div>
            <div className="text-neutral-300">
              N = {reportData.population_size.toLocaleString()} ({reportData.mc_rounds} MC)
            </div>
          </div>
        </div>
      </aside>

      <main className="print-report-body flex-1 overflow-y-auto p-8 space-y-8 max-w-5xl">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-6 border-b border-neutral-900">
          <div>
            <div className="eyebrow mb-1">
              {locale === "en"
                ? "Thailand Digital Market Twin · Discrete-Choice Simulation Report"
                : locale === "th"
                  ? "Thailand Digital Market Twin · รายงานผลการจำลองแบบจำลองการเลือกเชิงไม่ต่อเนื่อง"
                  : "泰国数字市场孪生 · 离散选择仿真实验报告"}
            </div>
            <h1 className="text-2xl font-semibold text-white tracking-tight">
              {trData(reportData.study_name, locale)}
            </h1>
            <p className="text-xs text-neutral-400 font-light mt-1">
              {locale === "en"
                ? `Synthetic population base N = ${reportData.population_size.toLocaleString()} (Thailand NSO) · Evaluated sample ${(reportData.model_sample_size ?? reportData.population_size).toLocaleString()} · ${reportData.mc_rounds} Monte Carlo draws`
                : locale === "th"
                  ? `ฐานประชากรสังเคราะห์ N = ${reportData.population_size.toLocaleString()} (NSO ไทย) · กลุ่มตัวอย่างคำนวณ ${(reportData.model_sample_size ?? reportData.population_size).toLocaleString()} · สุ่ม ${reportData.mc_rounds} รอบ Monte Carlo`
                  : `泰国 NSO 合成人口基数 N = ${reportData.population_size.toLocaleString()} · 抽样计算样本 ${(reportData.model_sample_size ?? reportData.population_size).toLocaleString()} · ${reportData.mc_rounds} 轮蒙特卡洛抽样`}
            </p>
            <p className="text-[10px] text-neutral-500 mt-1">
              {locale === "en"
                ? "Synthetic agents are generated from macro statistical margins rather than human survey respondents or merchant order logs."
                : locale === "th"
                  ? "ตัวแทนผู้บริโภคสังเคราะห์ถูกสร้างขึ้นจากข้อมูลสถิติมหภาค ไม่ใช่ผู้ตอบแบบสอบถามจริงหรือบันทึกคำสั่งซื้อจริง"
                  : "合成消费者个体由官方宏观分布生成，非人类问卷受访者或历史交易订单；人数代表模型加权覆盖规模。"}
            </p>
            <p className="text-[10px] text-neutral-500 font-mono mt-1">
              {calibrationLabel(locale, reportData.calibration_status, reportData.country_code, reportData.calibration_scope || reportData.model_lineage?.calibration?.calibration_scope)} · {reportData.simulation_model_version}
            </p>
            <p className="text-[10px] text-amber-400/90 font-mono mt-0.5">
              {locale === "en"
                ? "Validation Scope: Choice utility coefficients and behavioral traits are localized expert priors not yet fitted against private transaction microdata; empirical field validation is recommended."
                : locale === "th"
                  ? "ขอบเขตความตรงเชิงประจักษ์: สัมประสิทธิ์อรรถประโยชน์และคุณลักษณะเชิงพฤติกรรมเป็นค่าพารามิเตอร์ตั้งต้นที่ยังไม่ได้สอบเทียบกับข้อมูลธุรกรรมจริง แนะนำให้ทดสอบซ้ำภาคสนาม"
                  : "实证范围：选择系数与行为特征为本地化专家先验，尚未经本地私有交易流水拟合，正式决策前建议结合受控实验回测。"}
            </p>
            {reportData.model_lineage?.decision_journey?.enabled && (
              <p className="text-[10px] text-cyan-200/70 mt-1">
                {locale === "en"
                  ? `Multi-Stage Decision Model: ${reportData.model_lineage.decision_journey.consumer_parameter_count ?? 0} consumer covariates · ${reportData.model_lineage.decision_journey.advanced_choice_parameter_count ?? 0} utility parameters · ${reportData.model_lineage.decision_journey.stages?.length ?? 0} stages`
                  : locale === "th"
                    ? `แบบจำลองการตัดสินใจหลายขั้นตอน: ตัวแปรผู้บริโภค ${reportData.model_lineage.decision_journey.consumer_parameter_count ?? 0} รายการ · พารามิเตอร์การเลือก ${reportData.model_lineage.decision_journey.advanced_choice_parameter_count ?? 0} รายการ · ${reportData.model_lineage.decision_journey.stages?.length ?? 0} ขั้นตอน`
                    : `多阶段决策模型：${reportData.model_lineage.decision_journey.consumer_parameter_count ?? 0} 项消费者参数 · ${reportData.model_lineage.decision_journey.advanced_choice_parameter_count ?? 0} 项选择参数 · ${reportData.model_lineage.decision_journey.stages?.length ?? 0} 个决策阶段`}
              </p>
            )}
          </div>
          <div className="no-print flex flex-wrap items-center gap-2 shrink-0">
            <button onClick={shareReport} className="btn-research-secondary text-xs py-1.5 px-3">
              <Share2 size={13} /> {locale === "en" ? "Share" : locale === "th" ? "แชร์" : "分享"}
            </button>
            {activeSection !== "all" && (
              <button
                onClick={handlePrintCurrentSection}
                className="btn-research-secondary text-xs py-1.5 px-3"
                title={
                  locale === "en"
                    ? "Export only the currently selected chapter to PDF"
                    : locale === "th"
                      ? "ส่งออก PDF เฉพาะบทที่เปิดอยู่ปัจจุบัน"
                      : "仅将当前选中的单个章节导出为 PDF"
                }
              >
                <FileText size={13} />{" "}
                {locale === "en" ? "Current Section PDF" : locale === "th" ? "PDF เฉพาะบทนี้" : "当前章节 PDF"}
              </button>
            )}
            <button
              onClick={handlePrintFullReport}
              disabled={preparingPdf}
              className="btn-research-primary text-xs py-1.5 px-3.5"
              title={
                locale === "en"
                  ? "Compile all report chapters and charts into one complete PDF"
                  : locale === "th"
                    ? "รวมทุกบทและกราฟทั้งหมดเป็นไฟล์ PDF ฉบับสมบูรณ์ชุดเดียว"
                    : "将全部章节与图表合并导出为整套完整 PDF 报告"
              }
            >
              <Download size={13} />{" "}
              {preparingPdf
                ? locale === "en"
                  ? "Compiling All Chapters…"
                  : locale === "th"
                    ? "กำลังรวมทุกบท…"
                    : "正在排版全部章节…"
                : locale === "en"
                  ? "Export Full Report PDF"
                  : locale === "th"
                    ? "ส่งออก PDF ฉบับสมบูรณ์"
                    : "导出整套完整 PDF"}
            </button>
          </div>
        </div>
        {shareStatus && <p className="no-print text-[11px] text-neutral-400 -mt-6">{shareStatus}</p>}

        {showAllSections ? (
          <div className="space-y-12">
            {visibleSections.map((sec, idx) => (
              <section
                key={sec}
                className={cn(idx > 0 && "print-chapter-block pt-10 border-t border-neutral-900")}
              >
                <div className="print-chapter-header flex items-center gap-2.5 mb-5">
                  <span className="text-[11px] font-mono px-2 py-0.5 rounded bg-blue-500/10 text-blue-300 border border-blue-400/20">
                    {String(idx + 1).padStart(2, "0")} / {String(visibleSections.length).padStart(2, "0")}
                  </span>
                  <span className="text-sm font-semibold text-white tracking-tight">
                    {SECTION_LABELS_I18N[sec][locale]}
                  </span>
                </div>
                {renderSection(sec)}
              </section>
            ))}
          </div>
        ) : (
          renderSection(activeSection)
        )}
      </main>
    </div>
  );
}

// ─────────────────────────────────────────
// 1. Executive Summary
// ─────────────────────────────────────────
function ExecutiveSummarySection({ data, locale }: { data: ReportData; locale: Locale }) {
  const { executive_summary } = data;
  const L = {
    en: {
      eyebrow: "Empirical Simulation Synthesis",
      heading: "Counterfactual Choice-Model Findings",
      bestAudience: "Highest-Propensity Stratum",
      mainBarrier: "Primary Funnel Constraint",
      bestScenario: "Highest Revenue-Index Scenario",
      nextEyebrow: "Methodological Validation Roadmap",
      nextHeading: "Recommended Empirical Verification Steps",
    },
    th: {
      eyebrow: "บทสรุปเชิงประจักษ์จากการจำลอง",
      heading: "ข้อค้นพบหลักจากแบบจำลองการเลือก (MNL)",
      bestAudience: "กลุ่มประชากรที่มีแนวโน้มตอบรับสูงสุด",
      mainBarrier: "ข้อจำกัดหลักในลำดับขั้นการตัดสินใจ",
      bestScenario: "สถานการณ์จำลองที่ให้ดัชนีรายได้สูงสุด",
      nextEyebrow: "แนวทางการตรวจสอบความตรงเชิงประจักษ์",
      nextHeading: "ขั้นตอนการวิจัยและสอบเทียบข้อมูลในลำดับถัดไป",
    },
    zh: {
      eyebrow: "核心实证推演结论",
      heading: "离散选择反事实评估摘要",
      bestAudience: "最高采纳倾向分层人群",
      mainBarrier: "首要漏斗约束与不确定性",
      bestScenario: "最高收益指数反事实情景",
      nextEyebrow: "实证回测建议",
      nextHeading: "后续实证验证与参数拟合路线",
    },
  }[locale];

  return (
    <div className="space-y-6">
      <Card>
        <div className="flex items-start gap-4">
          <div className="w-8 h-8 rounded-full bg-neutral-900 border border-neutral-800 flex items-center justify-center text-neutral-300 font-bold text-xs shrink-0 mt-0.5">
            ✓
          </div>
          <div>
            <div className="eyebrow mb-1">{L.eyebrow}</div>
            <h2 className="text-base font-semibold text-white tracking-tight mb-1">{L.heading}</h2>
            <p className="text-xs text-neutral-300 font-light leading-relaxed max-w-3xl">
              {trData(executive_summary.recommendation, locale)}
            </p>
          </div>
        </div>
      </Card>

      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
        {executive_summary.key_metrics.map((m, i) => (
          <Card key={i} className="text-center">
            <div className="text-3xl font-semibold text-white tracking-tight">
              {formatPercent(m.value)}
            </div>
            <div className="text-xs text-neutral-400 font-light mt-1">
              {trData(m.label, locale)}
            </div>
            <div className="text-[10px] text-neutral-500 font-mono mt-0.5">
              [{formatPercent(m.ci[0])} – {formatPercent(m.ci[1])}]
            </div>
          </Card>
        ))}
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <InsightCard title={L.bestAudience} tagClass="tag-positive" content={trData(executive_summary.best_audience, locale)} />
        <InsightCard title={L.mainBarrier} tagClass="tag-negative" content={trData(executive_summary.main_barrier, locale)} />
        <InsightCard title={L.bestScenario} tagClass="tag-neutral" content={trData(executive_summary.best_scenario, locale)} />
      </div>

      <Card>
        <div className="eyebrow mb-3">{L.nextEyebrow}</div>
        <h3 className="text-sm font-semibold text-white mb-4">{L.nextHeading}</h3>
        <div className="space-y-3">
          {executive_summary.next_steps.map((step, i) => (
            <div key={i} className="flex items-start gap-3 text-xs text-neutral-300 font-light">
              <span className="w-5 h-5 rounded-full bg-neutral-900 border border-neutral-800 flex items-center justify-center text-[10px] font-mono font-medium text-neutral-300 shrink-0">
                0{i + 1}
              </span>
              <span className="pt-0.5 leading-relaxed">{trData(step, locale)}</span>
            </div>
          ))}
        </div>
      </Card>
    </div>
  );
}

// ─────────────────────────────────────────
// 2. Decision Funnel
// ─────────────────────────────────────────
function MarketResponseSection({ data, locale }: { data: ReportData; locale: Locale }) {
  const { funnel } = data;
  const eligibleStage = funnel.find(item => item.stage === "eligible");
  const purchaseStage = funnel.find(item => item.stage === "purchased");
  const eligibleBase = Math.max(1, eligibleStage?.value ?? funnel[0]?.value ?? 1);
  const purchaseBase = Math.max(1, purchaseStage?.value ?? 1);
  const mainStages = funnel.filter(item =>
    ["eligible", "aware", "understood", "considered", "purchased"].includes(item.stage),
  );
  const postPurchaseStages = funnel.filter(item =>
    ["repeated", "referred"].includes(item.stage),
  );
  const totalPopulation = Math.max(1, data.population_size);

  const L = {
    en: {
      eyebrow: "Multi-Stage Attrition Path",
      heading: "Stage-by-Stage Progression from Eligible Stratum to Choice Selection",
      intro: `From the total synthetic cohort of N = ${data.population_size.toLocaleString()}, the engine filters the category-eligible stratum and evaluates sequential attrition across awareness, comprehension, consideration, and final MNL selection. Counts represent expected weighted agents, not human survey respondents.`,
      colStage: "Stage & Operational Definition",
      colShare: "% of Eligible",
      colPrev: "Step Retention",
      start: "Base",
      unit: "agents",
      postHeading: "Two Independent Post-Choice Propensities",
      postSub: "Repeat and referral propensities are evaluated independently conditional on initial choice selection rather than sequentially.",
      ofChoosers: "of choosers",
      note: "Methodological Note: Funnel stages identify primary attrition bottlenecks across counterfactuals. Prior to fitting empirical DCE or transaction microdata, counts and shares represent prior-predictive model expectations.",
    },
    th: {
      eyebrow: "ลำดับขั้นการคัดกรองการตัดสินใจ",
      heading: "การเปลี่ยนแปลงตามลำดับขั้นตั้งแต่ประชากรกลุ่มเป้าหมายจนถึงการเลือกซื้อ",
      intro: `จากฐานประชากรสังเคราะห์ทั้งหมด N = ${data.population_size.toLocaleString()} ราย ระบบคัดกรองกลุ่มที่เข้าเกณฑ์หมวดหมู่ และคำนวณการส่งต่อผ่านขั้นการรับรู้ ความเข้าใจ การรับไว้พิจารณา และการเลือกขั้นสุดท้ายตามสมการ MNL ตัวเลขแสดงจำนวนคาดหมายเชิงสถิติ ไม่ใช่จำนวนผู้ตอบแบบสอบถามจริง`,
      colStage: "ขั้นตอนและคำนิยามเชิงปฏิบัติการ",
      colShare: "สัดส่วนต่อกลุ่มเข้าเกณฑ์",
      colPrev: "เทียบขั้นตอนก่อนหน้า",
      start: "จุดเริ่มต้น",
      unit: "ราย",
      postHeading: "แนวโน้มผลลัพธ์อิสระ 2 ด้านหลังการตัดสินใจเลือก",
      postSub: "แนวโน้มการซื้อซ้ำและการบอกต่อคำนวณแยกเป็นอิสระจากกันโดยมีเงื่อนไขว่าผ่านการเลือกซื้อในขั้นแรกแล้ว",
      ofChoosers: "ของผู้ที่เลือกซื้อ",
      note: "ข้อควรระวังในการตีความ: ผลลัพธ์นี้เหมาะสำหรับระบุจุดคอขวดที่ผู้บริโภคหลุดออกจากกระบวนการและเปรียบเทียบทางเลือก หากยังไม่ได้สอบเทียบสัมประสิทธิ์กับข้อมูลเลือกจริง ตัวเลขจะถือเป็นค่าคาดหมายตั้งต้นของแบบจำลอง",
    },
    zh: {
      eyebrow: "多阶段消费决策漏斗",
      heading: "从合格目标样本到最终离散选择的逐层留存",
      intro: `系统从全部 N = ${data.population_size.toLocaleString()} 名合成消费个体中筛出符合品类资格的目标层，依次计算经注意、理解、纳入考虑集至最终 MNL 选择的期望留存人数（模型加权期望值，非人类受访者人数）。`,
      colStage: "决策阶段与定义",
      colShare: "占合格样本比",
      colPrev: "较上一阶段留存",
      start: "基准起点",
      unit: "人",
      postHeading: "选择采纳后的两项独立倾向指标",
      postSub: "复购与推荐均以最终选择者为条件独立测算，二者并非“先复购、再推荐”的串联步骤。",
      ofChoosers: "占最终选择者",
      note: "实证解读提示：漏斗结构用于识别各反事实情景的主要流失环节。在未接入受控选择实验或微观成交数据拟合前，人数与转化率属于先验预测估计。",
    },
  }[locale];

  return (
    <div className="space-y-6">
      <div>
        <div className="eyebrow mb-1">{L.eyebrow}</div>
        <h2 className="text-base font-semibold text-white tracking-tight">{L.heading}</h2>
        <p className="text-xs text-neutral-400 mt-2 leading-relaxed">{L.intro}</p>
      </div>

      <Card>
        <div className="grid grid-cols-[minmax(0,1fr)_auto_auto] gap-x-4 pb-2 border-b border-neutral-800 text-[10px] text-neutral-500">
          <span>{L.colStage}</span>
          <span className="text-right">{L.colShare}</span>
          <span className="text-right">{L.colPrev}</span>
        </div>
        <div className="space-y-4 mt-4">
          {mainStages.map((f, i) => {
            const copy = funnelCopy(data, f.stage, locale);
            const previous = i === 0 ? null : mainStages[i - 1];
            return (
              <div key={f.stage} className="space-y-1.5">
                <div className="grid grid-cols-[minmax(0,1fr)_auto_auto] gap-x-4 items-start">
                  <div>
                    <div className="text-xs font-medium text-white">{copy.label}</div>
                    <div className="text-[10px] text-neutral-500 mt-0.5">{copy.description}</div>
                  </div>
                  <span className="font-mono text-xs text-neutral-200 text-right whitespace-nowrap">
                    {f.value.toLocaleString()} {L.unit}<br />
                    <span className="text-[10px] text-neutral-500">{formatPercent(f.value / eligibleBase)}</span>
                  </span>
                  <span className="font-mono text-xs text-neutral-300 text-right whitespace-nowrap min-w-14">
                    {previous ? formatPercent(f.value / Math.max(1, previous.value)) : L.start}
                  </span>
                </div>
                <div className="h-2.5 rounded bg-neutral-900 overflow-hidden">
                  <div
                    className="h-full rounded-sm bg-blue-300 transition-all duration-500"
                    style={{
                      width: `${Math.min(100, (f.value / eligibleBase) * 100)}%`,
                      opacity: 0.45 + (i / Math.max(1, mainStages.length - 1)) * 0.55,
                    }}
                  />
                </div>
              </div>
            );
          })}
        </div>
        <div className="mt-5 pt-4 border-t border-neutral-800 text-[11px] text-neutral-400 leading-relaxed">
          {locale === "en" ? (
            <>
              Eligible stratum share of total synthetic cohort:{" "}
              <strong className="text-white">{formatPercent((eligibleStage?.value ?? 0) / totalPopulation)}</strong>;{" "}
              unconditional choice share of total cohort:{" "}
              <strong className="text-white">{formatPercent((purchaseStage?.value ?? 0) / totalPopulation)}</strong>.
            </>
          ) : locale === "th" ? (
            <>
              สัดส่วนประชากรกลุ่มเข้าเกณฑ์ต่อประชากรสังเคราะห์ทั้งหมด:{" "}
              <strong className="text-white">{formatPercent((eligibleStage?.value ?? 0) / totalPopulation)}</strong>{" "}
              · สัดส่วนผู้เลือกซื้อต่อประชากรสังเคราะห์ทั้งหมด:{" "}
              <strong className="text-white">{formatPercent((purchaseStage?.value ?? 0) / totalPopulation)}</strong>
            </>
          ) : (
            <>
              合格目标层占全部合成人口的{" "}
              <strong className="text-white">{formatPercent((eligibleStage?.value ?? 0) / totalPopulation)}</strong>；
              最终选择者占全部合成人口的{" "}
              <strong className="text-white">{formatPercent((purchaseStage?.value ?? 0) / totalPopulation)}</strong>。
            </>
          )}
        </div>
      </Card>

      {!!postPurchaseStages.length && (
        <div>
          <h3 className="text-sm font-semibold text-white">{L.postHeading}</h3>
          <p className="text-xs text-neutral-500 mt-1">{L.postSub}</p>
          <div className="grid sm:grid-cols-2 gap-3 mt-3">
            {postPurchaseStages.map(f => {
              const copy = funnelCopy(data, f.stage, locale);
              return (
                <Card key={f.stage}>
                  <div className="flex items-start justify-between gap-4">
                    <div>
                      <div className="text-xs font-semibold text-white">{copy.label}</div>
                      <p className="text-[10px] text-neutral-500 mt-1 leading-relaxed">{copy.description}</p>
                    </div>
                    <div className="text-right shrink-0">
                      <div className="text-xl font-semibold text-white">
                        {f.value.toLocaleString()} {L.unit}
                      </div>
                      <div className="text-[10px] text-neutral-500 mt-1">
                        {L.ofChoosers} {formatPercent(f.value / purchaseBase)}
                      </div>
                    </div>
                  </div>
                </Card>
              );
            })}
          </div>
        </div>
      )}

      <Card className="border-amber-300/20">
        <div className="flex gap-3">
          <AlertTriangle size={16} className="text-amber-200 shrink-0 mt-0.5" />
          <p className="text-xs text-neutral-400 leading-relaxed">{L.note}</p>
        </div>
      </Card>
    </div>
  );
}

// ─────────────────────────────────────────
// 3. Strata Breakdown
// ─────────────────────────────────────────
function SegmentsSection({ data, locale }: { data: ReportData; locale: Locale }) {
  const terms = reportTerms(data, locale);
  const shareLbl = locale === "en" ? "Share" : locale === "th" ? "สัดส่วน" : "占比";
  return (
    <div className="space-y-6">
      <div>
        <div className="eyebrow mb-1">
          {locale === "en" ? "Demographic & Behavioral Strata" : locale === "th" ? "การจำแนกกลุ่มประชากรย่อย" : "消费者分层结构"}
        </div>
        <h2 className="text-base font-semibold text-white tracking-tight">
          {locale === "en"
            ? "Stratum Profiles, Utility Drivers & Choice Probabilities"
            : locale === "th"
              ? "คุณลักษณะกลุ่มย่อย ปัจจัยขับเคลื่อน และความน่าจะเป็นในการเลือก"
              : "各细分人群画像、效用驱动项与选择概率"}
        </h2>
      </div>

      <div className="space-y-3">
        {data.segments.map((seg, i) => (
          <Card key={i}>
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                <div className="flex items-center gap-3 mb-1 flex-wrap">
                  <span className="font-semibold text-sm text-white">
                    {trData(seg.name, locale)}
                  </span>
                  <span className="text-xs text-neutral-500 font-mono">
                    {shareLbl} {formatPercent(seg.size)}
                  </span>
                  {seg.preferred_channel && (
                    <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-neutral-900 text-neutral-400 border border-neutral-800">
                      {trData(seg.preferred_channel, locale)}
                    </span>
                  )}
                </div>
                {seg.drivers.length > 0 && (
                  <div className="flex flex-wrap gap-x-3 gap-y-1 mt-2 tag-label">
                    {seg.drivers.map(d => (
                      <span key={d} className="tag-positive">+ {trData(d, locale)}</span>
                    ))}
                    {seg.barriers.map(b => (
                      <span key={b} className="tag-negative">− {trData(b, locale)}</span>
                    ))}
                  </div>
                )}
              </div>

              <div className="flex items-center gap-3 shrink-0">
                <span className="text-xs text-neutral-400 font-light">{terms.probability}</span>
                <span className="text-lg font-semibold text-white tabular-nums">{formatPercent(seg.purchase_rate)}</span>
              </div>
            </div>
          </Card>
        ))}
      </div>
    </div>
  );
}

// ─────────────────────────────────────────
// 4. Price Elasticity
// ─────────────────────────────────────────
function PriceElasticitySection({ data, locale, noAnim = false }: { data: ReportData; locale: Locale; noAnim?: boolean }) {
  const elasticity = data.price_elasticity || [];
  const terms = reportTerms(data, locale);
  const currencyCode = data.currency_code ?? "THB";

  const rates = elasticity.map(e => Number(e.purchase_rate) * (Number(e.purchase_rate) <= 1 ? 100 : 1));
  const revs = elasticity.map(e => Number(e.revenue_idx));
  const minRate = rates.length ? Math.max(0, Math.floor(Math.min(...rates) * 0.8 * 10) / 10) : 0;
  const maxRate = rates.length ? Math.ceil(Math.max(...rates) * 1.25 * 10) / 10 : 10;
  const minRev = revs.length ? Math.max(40, Math.floor(Math.min(...revs) * 0.88)) : 80;
  const maxRev = revs.length ? Math.ceil(Math.max(...revs) * 1.12) : 120;

  const chartData = elasticity.map(e => ({
    ...e,
    purchase_rate_pct: Number(e.purchase_rate) <= 1 ? Number(e.purchase_rate) * 100 : Number(e.purchase_rate),
  }));

  const xLabel =
    locale === "en"
      ? `Price Variable P (${currencyCode})`
      : locale === "th"
        ? `ตัวแปรราคา P (${currencyCode})`
        : `商品价格自变量 P（${currencyCode}）`;
  const revLabel =
    locale === "en"
      ? "Relative Revenue Index (Baseline = 100)"
      : locale === "th"
        ? "ดัชนีรายได้สัมพัทธ์ (กรณีฐาน = 100)"
        : "相对收益指数 (基准=100)";
  const revSeries =
    locale === "en" ? "Relative Revenue Index" : locale === "th" ? "ดัชนีรายได้สัมพัทธ์" : "相对收益指数";

  return (
    <div className="space-y-6">
      <div>
        <div className="eyebrow mb-1">
          {locale === "en" ? "Demand & Price Elasticity" : locale === "th" ? "อุปสงค์และความยืดหยุ่นต่อราคา" : "需求与价格响应关系"}
        </div>
        <h2 className="text-base font-semibold text-white tracking-tight">
          {locale === "en"
            ? "MNL Choice Share & Relative Revenue Response Curve"
            : locale === "th"
              ? "เส้นการตอบสนองอัตราการเลือกซื้อและดัชนีรายได้ต่อระดับราคา"
              : "价格自变量响应曲线与相对收益指数"}
        </h2>
      </div>

      <Card>
        <div className="h-72 pt-4">
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={chartData} margin={{ top: 10, right: 25, left: 10, bottom: 15 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="#242424" />
              <XAxis dataKey="price" tick={{ fill: "#86868b", fontSize: 11 }} label={{ value: xLabel, position: "insideBottom", offset: -8, fill: "#86868b", fontSize: 10 }} />
              <YAxis
                yAxisId="left"
                orientation="left"
                domain={[minRate, maxRate]}
                tick={{ fill: "#6ba0ff", fontSize: 10 }}
                tickFormatter={v => `${Number(v).toFixed(1)}%`}
                label={{ value: `${terms.intent} (%)`, angle: -90, position: "insideLeft", offset: -5, fill: "#6ba0ff", fontSize: 10 }}
              />
              <YAxis
                yAxisId="right"
                orientation="right"
                domain={[minRev, maxRev]}
                tick={{ fill: "#5dd8c1", fontSize: 10 }}
                tickFormatter={v => `${Math.round(Number(v))}`}
                label={{ value: revLabel, angle: 90, position: "insideRight", offset: -5, fill: "#5dd8c1", fontSize: 10 }}
              />
              <Tooltip contentStyle={{ background: "#131313", border: "1px solid #242424", borderRadius: 8, color: "#f5f5f7", fontSize: 12 }} formatter={(value, name) => name === terms.intent ? [`${Number(value).toFixed(1)}%`, name] : [`${Number(value).toFixed(1)}`, name]} />
              <Legend wrapperStyle={{ fontSize: 11, paddingTop: 6 }} />
              <Line isAnimationActive={!noAnim} yAxisId="left" type="monotone" dataKey="purchase_rate_pct" name={terms.intent} stroke="#6ba0ff" strokeWidth={2.5} dot={{ r: 4, fill: "#6ba0ff" }} />
              <Line isAnimationActive={!noAnim} yAxisId="right" type="monotone" dataKey="revenue_idx" name={revSeries} stroke="#5dd8c1" strokeWidth={2.5} strokeDasharray="4 4" dot={{ r: 4, fill: "#5dd8c1" }} />
            </LineChart>
          </ResponsiveContainer>
        </div>

        <div className="mt-4 grid grid-cols-2 sm:grid-cols-5 gap-2 text-center">
          {elasticity.map((e, i) => (
            <div key={i} className="p-2.5 rounded-lg bg-black border border-neutral-900">
              <div className="text-[10px] text-neutral-500 font-mono">{currencyCode} {e.price}</div>
              <div className="text-xs font-semibold text-white mt-0.5">{formatPercent(e.purchase_rate)}</div>
            </div>
          ))}
        </div>
      </Card>
    </div>
  );
}

// ─────────────────────────────────────────
// 5. Counterfactual Scenarios
// ─────────────────────────────────────────
function ScenariosSection({ data, locale, noAnim = false }: { data: ReportData; locale: Locale; noAnim?: boolean }) {
  const terms = reportTerms(data, locale);
  const scenarios = data.scenarios || [];

  const rates = scenarios.map(s => Number(s.purchase_rate) * (Number(s.purchase_rate) <= 1 ? 100 : 1));
  const revs = scenarios.map(s => Number(s.revenue_idx));
  const minRate = rates.length ? Math.max(0, Math.floor(Math.min(...rates) * 0.8 * 10) / 10) : 0;
  const maxRate = rates.length ? Math.ceil(Math.max(...rates) * 1.25 * 10) / 10 : 10;
  const minRev = revs.length ? Math.max(40, Math.floor(Math.min(...revs) * 0.88)) : 80;
  const maxRev = revs.length ? Math.ceil(Math.max(...revs) * 1.12) : 120;

  const chartData = scenarios.map(s => ({
    ...s,
    displayName: trData(s.name, locale),
    purchase_rate_pct: Number(s.purchase_rate) <= 1 ? Number(s.purchase_rate) * 100 : Number(s.purchase_rate),
  }));

  const revSeries =
    locale === "en" ? "Relative Revenue Index" : locale === "th" ? "ดัชนีรายได้สัมพัทธ์" : "相对收益指数";
  const revAxis =
    locale === "en"
      ? "Relative Revenue Index (Baseline = 100)"
      : locale === "th"
        ? "ดัชนีรายได้สัมพัทธ์ (ฐาน = 100)"
        : "相对收益指数 (基准=100)";

  return (
    <div className="space-y-6">
      <div>
        <div className="eyebrow mb-1">
          {locale === "en" ? "Counterfactual Evaluation" : locale === "th" ? "การประเมินสถานการณ์จำลอง" : "反事实情景评估"}
        </div>
        <h2 className="text-base font-semibold text-white tracking-tight">{terms.scenario}</h2>
      </div>

      <Card>
        <div className="h-72 pt-4">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={chartData} margin={{ top: 10, right: 25, left: 10, bottom: 5 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="#242424" />
              <XAxis dataKey="displayName" tick={{ fill: "#86868b", fontSize: 10 }} />
              <YAxis
                yAxisId="left"
                orientation="left"
                domain={[minRate, maxRate]}
                tick={{ fill: "#6ba0ff", fontSize: 10 }}
                tickFormatter={v => `${Number(v).toFixed(1)}%`}
                label={{ value: `${terms.intent} (%)`, angle: -90, position: "insideLeft", offset: -5, fill: "#6ba0ff", fontSize: 10 }}
              />
              <YAxis
                yAxisId="right"
                orientation="right"
                domain={[minRev, maxRev]}
                tick={{ fill: "#5dd8c1", fontSize: 10 }}
                tickFormatter={v => `${Math.round(Number(v))}`}
                label={{ value: revAxis, angle: 90, position: "insideRight", offset: -5, fill: "#5dd8c1", fontSize: 10 }}
              />
              <Tooltip contentStyle={{ background: "#131313", border: "1px solid #242424", borderRadius: 8, color: "#f5f5f7", fontSize: 12 }} formatter={(value, name) => name === terms.intent ? [`${Number(value).toFixed(1)}%`, name] : [`${Number(value).toFixed(1)}`, name]} />
              <Legend wrapperStyle={{ fontSize: 11, paddingTop: 4 }} />
              <Bar isAnimationActive={!noAnim} yAxisId="left" dataKey="purchase_rate_pct" name={terms.intent} fill="#6ba0ff" radius={[4, 4, 0, 0]} />
              <Bar isAnimationActive={!noAnim} yAxisId="right" dataKey="revenue_idx" name={revSeries} fill="#5dd8c1" radius={[4, 4, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>

        <div className="mt-6 grid grid-cols-1 sm:grid-cols-3 gap-3">
          {data.scenarios.map((s, i) => {
            const isBest = s.name === data.executive_summary.best_scenario;
            return (
              <div key={i} className={cn(
                "p-3 rounded-xl border text-center transition-colors",
                isBest ? "bg-neutral-900 border-neutral-700 text-white" : "bg-black border-neutral-800 text-neutral-400"
              )}>
                <div className="text-[11px] font-medium leading-tight mb-1 whitespace-pre-line">
                  {trData(s.name, locale)}
                </div>
                <div className="text-sm font-semibold text-white">{formatPercent(s.purchase_rate)}</div>
                {isBest && (
                  <div className="tag-label tag-positive mt-0.5">
                    {locale === "en" ? "Peak Revenue Index" : locale === "th" ? "ดัชนีรายได้สูงสุด" : "最高收益指数"}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </Card>
    </div>
  );
}

// ─────────────────────────────────────────
// 6. Geospatial & Operations
// ─────────────────────────────────────────
function GeoAnalysisSection({ data, locale, noAnim = false }: { data: ReportData; locale: Locale; noAnim?: boolean }) {
  const geo = data.geo_analysis;
  if (!geo) {
    return (
      <Card>
        <p className="text-xs text-neutral-400">
          {locale === "en"
            ? "Spatial catchment analysis is not enabled for this study module."
            : locale === "th"
              ? "โมดูลการทดลองนี้ไม่มีการวิเคราะห์พื้นที่ภูมิสารสนเทศ"
              : "本实验模块不包含空间地理分析。"}
        </p>
      </Card>
    );
  }
  const points = geo.heatmap;
  const latitudes = points.map(point => point.latitude);
  const longitudes = points.map(point => point.longitude);
  const minLat = Math.min(...latitudes);
  const maxLat = Math.max(...latitudes);
  const minLng = Math.min(...longitudes);
  const maxLng = Math.max(...longitudes);
  const projectX = (longitude: number) => 35 + ((longitude - minLng) / Math.max(0.0001, maxLng - minLng)) * 630;
  const projectY = (latitude: number) => 345 - ((latitude - minLat) / Math.max(0.0001, maxLat - minLat)) * 310;
  const queueLabel = {
    high: locale === "en" ? "High" : locale === "th" ? "สูง" : "高",
    medium: locale === "en" ? "Moderate" : locale === "th" ? "ปานกลาง" : "中",
    low: locale === "en" ? "Low" : locale === "th" ? "ต่ำ" : "低",
  }[geo.operations.queue_risk] ?? geo.operations.queue_risk;

  return (
    <div className="space-y-6">
      <div>
        <div className="eyebrow mb-1">
          {locale === "en" ? "Spatial Catchment & Capacity" : locale === "th" ? "พื้นที่ให้บริการและความจุรายชั่วโมง" : "地理需求与分时容量"}
        </div>
        <h2 className="text-base font-semibold text-white tracking-tight">
          {locale === "en"
            ? "Spatial Demand Surface & Hourly Service Utilization"
            : locale === "th"
              ? "แผนที่ความหนาแน่นอุปสงค์เชิงพื้นที่และแบบจำลองความจุรายชั่วโมง"
              : "地理需求热力面与小时服务容量模型"}
        </h2>
        <p className="text-xs text-neutral-400 mt-2">
          {locale === "en"
            ? "POI counts derive from public map aggregates and 15-minute walking catchment residents from the WorldPop 2025 grid. Heatmap intensities represent model proxies rather than mobile-carrier or POS footfall telemetry."
            : locale === "th"
              ? "จำนวนสถานที่สำคัญมาจากข้อมูลแผนที่สาธารณะ และประชากรในรัศมีเดินเท้ามาจากกริด WorldPop 2025 พื้นที่ความร้อนและดัชนีโอกาสเข้าร้านเป็นค่าประมาณจากแบบจำลอง ไม่ใช่สัญญาณโทรศัพท์มือถือหรือยอดขายจริง"
              : "周边设施数量来自公开地图聚合数据，步行圈常住人口来自 WorldPop 2025 人口网格。热区与到店机会指数为模型代理指标，非手机信令或实测闸机客流。"}
        </p>
      </div>

      <div className="grid lg:grid-cols-[1.55fr_.75fr] gap-4">
        <Card className="overflow-hidden !p-0">
          <div className="px-5 py-4 border-b border-blue-400/10 flex flex-wrap items-center justify-between gap-3">
            <div>
              <div className="text-xs font-semibold text-white">
                {locale === "en" ? "Candidate Coordinates & Model Demand Surface" : locale === "th" ? "จุดพิกัดเป้าหมายและพื้นผิวอุปสงค์จำลอง" : "候选点位与模型需求热区"}
              </div>
              <div className="text-[10px] text-neutral-500 font-mono mt-1">
                Dataset: {geo.dataset_id ?? "—"}
              </div>
            </div>
          </div>
          {points.length > 0 ? (
            <svg viewBox="0 0 700 380" className="w-full h-auto bg-[#050a13]" role="img" aria-label="Spatial demand heatmap">
              <defs>
                <pattern id="geo-grid" width="50" height="50" patternUnits="userSpaceOnUse">
                  <path d="M 50 0 L 0 0 0 50" fill="none" stroke="#17243a" strokeWidth="1" />
                </pattern>
                <filter id="heat-blur"><feGaussianBlur stdDeviation="13" /></filter>
              </defs>
              <rect width="700" height="380" fill="url(#geo-grid)" />
              {points.map((point, index) => (
                <circle
                  key={index}
                  cx={projectX(point.longitude)}
                  cy={projectY(point.latitude)}
                  r={8 + point.intensity * 0.18}
                  fill="#ff9f43"
                  opacity={0.04 + point.intensity / 180}
                  filter="url(#heat-blur)"
                />
              ))}
              {geo.locations.filter(location => location.latitude != null && location.longitude != null).map(location => (
                <g key={location.id} transform={`translate(${projectX(Number(location.longitude))},${projectY(Number(location.latitude))})`}>
                  <circle r="13" fill="#07101f" stroke="#6ba0ff" strokeWidth="2" />
                  <circle r="4" fill="#6ba0ff" />
                  <text y="-19" textAnchor="middle" fill="#f8fafc" fontSize="10">{location.rank}. {location.matched_zone || location.name}</text>
                </g>
              ))}
            </svg>
          ) : (
            <div className="h-72 flex items-center justify-center text-xs text-neutral-500">
              {locale === "en" ? "Coordinates unresolved for heatmap projection." : locale === "th" ? "ไม่สามารถแปลงพิกัดสำหรับแผนที่ความร้อนได้" : "缺少可解析坐标，无法绘制热力图。"}
            </div>
          )}
          <div className="px-5 py-3 border-t border-blue-400/10 flex flex-wrap gap-2">
            {geo.catchments.map(item => (
              <span key={`${item.location_id ?? "site"}-${item.minutes}`} className="text-[10px] px-2.5 py-1 rounded-full bg-orange-400/10 text-orange-200 border border-orange-300/10">
                {item.location_name ? `${item.location_name} · ` : ""}
                {locale === "en" ? `${item.minutes}-min walk` : locale === "th" ? `เดินเท้า ${item.minutes} นาที` : `步行 ${item.minutes} 分钟`}
                {item.mode === "walking_network_isochrone"
                  ? ` · ${item.area_km2 ?? "—"} km²`
                  : ` ≈ ${item.radius_km} km`}
                {item.estimated_resident_population != null
                  ? locale === "en"
                    ? ` · ~${item.estimated_resident_population.toLocaleString()} residents`
                    : locale === "th"
                      ? ` · ประชากร ~${item.estimated_resident_population.toLocaleString()} ราย`
                      : ` · 约 ${item.estimated_resident_population.toLocaleString()} 名常住人口`
                  : ""}
              </span>
            ))}
          </div>
          <div className="px-5 pb-3 text-[9px] text-neutral-600">
            Street network & POIs: Google Maps · Resident grid: WorldPop 2025 (CC BY 4.0)
          </div>
        </Card>

        <div className="space-y-3">
          {geo.locations.map(location => (
            <Card key={location.id} className={location.rank === 1 ? "border-blue-400/30" : ""}>
              <div className="flex items-start justify-between gap-3">
                <div>
                  <span className="eyebrow">
                    {locale === "en" ? `Rank #${location.rank}` : locale === "th" ? `อันดับที่ ${location.rank}` : `综合排名第 ${location.rank} 名`}
                  </span>
                  <h3 className="text-sm font-semibold text-white mt-1">{location.name}</h3>
                  <p className="text-[10px] text-neutral-500 mt-1">
                    {location.formatted_address || (location.coordinate_status === "resolved" ? `${location.latitude}, ${location.longitude}` : "—")}
                  </p>
                </div>
                <div className="text-2xl font-semibold text-blue-200">{location.site_score}</div>
              </div>
              <div className="grid grid-cols-2 gap-2 mt-4 text-[10px]">
                <div className="rounded-lg bg-black/40 p-2 text-neutral-400">
                  {locale === "en" ? "Target Stratum" : locale === "th" ? "กลุ่มเป้าหมาย" : "目标客群"}{" "}
                  <strong className="block text-white text-xs mt-0.5">{location.target_audience_index}</strong>
                </div>
                <div className="rounded-lg bg-black/40 p-2 text-neutral-400">
                  {locale === "en" ? "Accessibility" : locale === "th" ? "การเดินทาง" : "交通可达"}{" "}
                  <strong className="block text-white text-xs mt-0.5">{location.access_index}</strong>
                </div>
                <div className="rounded-lg bg-black/40 p-2 text-neutral-400">
                  {locale === "en" ? "Commercial Activity" : locale === "th" ? "ความคึกคัก" : "商业活跃"}{" "}
                  <strong className="block text-white text-xs mt-0.5">{location.market_activity_index}</strong>
                </div>
                <div className="rounded-lg bg-black/40 p-2 text-neutral-400">
                  {locale === "en" ? "POI Saturation" : locale === "th" ? "ความอิ่มตัวคู่แข่ง" : "竞争饱和"}{" "}
                  <strong className="block text-white text-xs mt-0.5">{location.competition_saturation_index}</strong>
                </div>
                <div className="rounded-lg bg-black/40 p-2 text-neutral-400">
                  {locale === "en" ? "15-min Residents" : locale === "th" ? "ประชากรในรัศมี 15 นาที" : "15 分钟常住人口"}{" "}
                  <strong className="block text-white text-xs mt-0.5">
                    {location.resident_catchment_population_15m != null ? location.resident_catchment_population_15m.toLocaleString() : "—"}
                  </strong>
                </div>
                <div className="rounded-lg bg-black/40 p-2 text-neutral-400">
                  {locale === "en" ? "Footfall Proxy" : locale === "th" ? "ดัชนีโอกาสเข้าร้าน" : "到店机会指数"}{" "}
                  <strong className="block text-orange-200 text-xs mt-0.5">{location.footfall_opportunity_index ?? "—"}</strong>
                </div>
              </div>
            </Card>
          ))}
        </div>
      </div>

      <div className="grid lg:grid-cols-[1.5fr_.5fr] gap-4">
        <Card>
          <div className="eyebrow mb-1">
            {locale === "en" ? "Hourly Demand Prior" : locale === "th" ? "การกระจายอุปสงค์รายชั่วโมง" : "小时访问与容量先验"}
          </div>
          <h3 className="text-sm font-semibold text-white">
            {locale === "en" ? "Simulated Hourly Visits & Capacity Load" : locale === "th" ? "จำนวนผู้เข้าใช้บริการจำลองรายชั่วโมง" : "小时访问量与容量占用"}
          </h3>
          <div className="h-64 mt-5">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={geo.operations.hourly_demand}>
                <CartesianGrid strokeDasharray="3 3" stroke="#17243a" />
                <XAxis dataKey="hour" tick={{ fill: "#8793a8", fontSize: 10 }} />
                <YAxis tick={{ fill: "#8793a8", fontSize: 10 }} />
                <Tooltip contentStyle={{ background: "#091120", border: "1px solid #213456", borderRadius: 8, fontSize: 12 }} />
                <Bar
                  isAnimationActive={!noAnim}
                  dataKey="visits"
                  name={locale === "en" ? "Model Visits" : locale === "th" ? "จำนวนเข้าร้านจำลอง" : "模型访问量"}
                  fill="#6ba0ff"
                  radius={[4, 4, 0, 0]}
                />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </Card>
        <div className="grid grid-cols-2 lg:grid-cols-1 gap-3">
          <Card>
            <span className="eyebrow">{locale === "en" ? "Daily Visit Prior" : locale === "th" ? "ผู้เข้าร้านต่อวันตั้งต้น" : "模型日访问先验"}</span>
            <div className="text-2xl font-semibold text-white mt-2">{geo.operations.daily_visit_prior}</div>
          </Card>
          <Card>
            <span className="eyebrow">{locale === "en" ? "Relative Daily Revenue" : locale === "th" ? "ดัชนีรายได้รายวัน" : "相对日收益指标"}</span>
            <div className="text-2xl font-semibold text-white mt-2">{data.currency_symbol ?? "฿"}{geo.operations.daily_revenue_index_thb.toLocaleString()}</div>
          </Card>
          <Card>
            <span className="eyebrow">{locale === "en" ? "Peak Utilization" : locale === "th" ? "อัตราใช้ความจุสูงสุด" : "峰值容量利用率"}</span>
            <div className="text-2xl font-semibold text-white mt-2">{formatPercent(geo.operations.peak_capacity_utilization)}</div>
          </Card>
          <Card>
            <span className="eyebrow">{locale === "en" ? "Queue Risk" : locale === "th" ? "ความเสี่ยงคิวรอ" : "排队风险等级"}</span>
            <div className="text-2xl font-semibold text-white mt-2">{queueLabel}</div>
          </Card>
        </div>
      </div>
    </div>
  );
}

function mapPoint(
  longitude: number,
  latitude: number,
  bounds: readonly [number, number, number, number],
  width: number,
  height: number,
) {
  const [minLongitude, minLatitude, maxLongitude, maxLatitude] = bounds;
  return {
    x: 12 + ((longitude - minLongitude) / (maxLongitude - minLongitude)) * (width - 24),
    y: 12 + ((maxLatitude - latitude) / (maxLatitude - minLatitude)) * (height - 24),
  };
}

// ─────────────────────────────────────────
// 7. Sample Profile (NSO 77-Province Map & Scatter)
// ─────────────────────────────────────────
function SampleProfileSection({ data, locale, noAnim = false }: { data: ReportData; locale: Locale; noAnim?: boolean }) {
  const sample = data.sample_profile;
  if (!sample) {
    return (
      <Card>
        <p className="text-xs text-neutral-400">
          {locale === "en"
            ? "Stratified sample visualization is not attached to this archived report."
            : locale === "th"
              ? "รายงานฉบับนี้ไม่มีข้อมูลภาพการกระจายตัวของกลุ่มตัวอย่าง"
              : "该报告未附带抽样分布可视化数据。"}
        </p>
      </Card>
    );
  }
  const eligible = sample.points.filter(point => point.category_eligible);
  const other = sample.points.filter(point => !point.category_eligible);
  const currencyCode = data.currency_code ?? "THB";
  const currencySymbol = data.currency_symbol ?? "฿";
  const countryName = COUNTRY_NAME_I18N.TH[locale];

  const cities = [
    { name: { en: "Chiang Mai", th: "เชียงใหม่", zh: "清迈" }[locale], lat: 18.7883, lng: 98.9853, dx: 7, dy: 3, anchor: "start" },
    { name: { en: "Bangkok", th: "กรุงเทพฯ", zh: "曼谷" }[locale], lat: 13.7563, lng: 100.5018, dx: -7, dy: 3, anchor: "end" },
    { name: { en: "Chonburi / EEC", th: "ชลบุรี / พัทยา", zh: "春武里 / 芭提雅" }[locale], lat: 12.9236, lng: 100.8825, dx: 7, dy: 3, anchor: "start" },
    { name: { en: "Phuket", th: "ภูเก็ต", zh: "普吉岛" }[locale], lat: 7.8804, lng: 98.3923, dx: 7, dy: 3, anchor: "start" },
    { name: { en: "Khon Kaen", th: "ขอนแก่น", zh: "孔敬" }[locale], lat: 16.4322, lng: 102.8236, dx: 7, dy: 3, anchor: "start" },
    { name: { en: "Nakhon Ratchasima", th: "นครราชสีมา", zh: "呵叻" }[locale], lat: 14.9799, lng: 102.0978, dx: 7, dy: 3, anchor: "start" },
    { name: { en: "Hat Yai", th: "หาดใหญ่", zh: "合艾" }[locale], lat: 7.0086, lng: 100.4747, dx: 7, dy: 3, anchor: "start" },
  ];

  const incomeValues = sample.points
    .map(point => point.household_income_local ?? point.household_income_thb)
    .sort((a, b) => a - b);
  const p95Income = incomeValues[Math.floor(incomeValues.length * 0.95)] ?? 100000;

  const ageAxisName = locale === "en" ? "Age" : locale === "th" ? "อายุ" : "年龄";
  const incAxisName = locale === "en" ? "Monthly Household Income" : locale === "th" ? "รายได้ครัวเรือนต่อเดือน" : "家庭月收入";
  const eligLegend = locale === "en" ? "Category-Eligible Agents" : locale === "th" ? "กลุ่มเป้าหมายในหมวดหมู่" : "品类合格样本";
  const otherLegend = locale === "en" ? "General Population Agents" : locale === "th" ? "กลุ่มตัวอย่างทั่วไป" : "其他大盘样本";
  const cityLegend = locale === "en" ? "Reference Cities" : locale === "th" ? "เมืองหลัก" : "主要城市";
  const shareBarName = locale === "en" ? "Sample Share" : locale === "th" ? "สัดส่วนกลุ่มตัวอย่าง" : "样本占比";

  return (
    <div className="space-y-6">
      <div>
        <div className="eyebrow mb-1">
          {locale === "en" ? "Thailand NSO Synthetic Cohort" : locale === "th" ? "การกระจายตัวของประชากรสังเคราะห์ NSO" : "泰国 NSO 合成人群分布"}
        </div>
        <h2 className="text-base font-semibold text-white tracking-tight">
          {locale === "en"
            ? "Stratified Age, Monthly Household Income & 77-Province Spatial Distribution"
            : locale === "th"
              ? "การกระจายตัวตามช่วงอายุ รายได้ครัวเรือนต่อเดือน และภูมิศาสตร์ 77 จังหวัด"
              : "抽样年龄、家庭月收入与 77 府地域空间分布"}
        </h2>
        <p className="text-xs text-neutral-400 mt-2">
          {locale === "en"
            ? `Stratified display subsample of ${sample.display_sample_size.toLocaleString()} representative agents drawn from N = ${sample.population_size.toLocaleString()} synthetic consumers.`
            : locale === "th"
              ? `สุ่มตัวอย่างแบบแบ่งชั้นภูมิจำนวน ${sample.display_sample_size.toLocaleString()} จุด จากฐานประชากรสังเคราะห์ N = ${sample.population_size.toLocaleString()} ราย เพื่อแสดงผลการกระจายตัว`
              : `从 N = ${sample.population_size.toLocaleString()} 名合成消费者中分层抽取 ${sample.display_sample_size.toLocaleString()} 个代表点用于空间与联合分布展示。`}
        </p>
      </div>

      <div className="grid lg:grid-cols-[.78fr_1.22fr] gap-4">
        <Card>
          <div className="eyebrow mb-1">
            {locale === "en" ? `${countryName} ADM1 Spatial Sample` : locale === "th" ? `การกระจายตัวเชิงพื้นที่ ${countryName}` : `${countryName}样本空间分布`}
          </div>
          <h3 className="text-sm font-semibold text-white">
            {locale === "en" ? "77-Province Synthetic Agent Dot Map" : locale === "th" ? "แผนที่จุดตัวแทนสังเคราะห์รายจังหวัด" : "77 府合成样本点状图"}
          </h3>
          <svg viewBox="0 0 360 560" className="thai-vector-map w-full h-[440px] mt-4" role="img" aria-label="Thailand NSO synthetic population distribution">
            <defs>
              <linearGradient id="thai-map-fill" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0%" stopColor="#12233d" />
                <stop offset="100%" stopColor="#08111f" />
              </linearGradient>
              <clipPath id="market-country-clip">
                <path d={THAILAND_COUNTRY_PATH} fillRule="evenodd" />
              </clipPath>
            </defs>
            <path
              d={THAILAND_COUNTRY_PATH}
              fill="url(#thai-map-fill)"
              fillRule="evenodd"
              stroke="#4b75aa"
              strokeWidth="1.6"
            />
            <path
              d={THAILAND_PROVINCE_PATH}
              fill="none"
              stroke="#2a456b"
              strokeWidth=".45"
              opacity=".75"
            />
            <g clipPath="url(#market-country-clip)">
              {other.map(point => {
                const projected = mapPoint(point.longitude, point.latitude, THAILAND_MAP_BOUNDS, 360, 560);
                return <circle key={point.person_id} cx={projected.x} cy={projected.y} r="2.1" fill="#7c8aa1" opacity=".35" />;
              })}
              {eligible.map(point => {
                const projected = mapPoint(point.longitude, point.latitude, THAILAND_MAP_BOUNDS, 360, 560);
                return <circle key={point.person_id} cx={projected.x} cy={projected.y} r="2.4" fill="#67d9c4" opacity=".7" />;
              })}
            </g>
            {cities.map(city => {
              const pos = mapPoint(city.lng, city.lat, THAILAND_MAP_BOUNDS, 360, 560);
              return (
                <g key={city.name} className="pointer-events-none">
                  <circle cx={pos.x} cy={pos.y} r="5" fill="#f43f5e" opacity="0.35" />
                  <circle cx={pos.x} cy={pos.y} r="2.5" fill="#fb7185" stroke="#ffffff" strokeWidth="1" />
                  <text
                    x={pos.x + city.dx}
                    y={pos.y + city.dy}
                    textAnchor={city.anchor as "start" | "end" | "middle"}
                    fill="#ffffff"
                    fontSize="10"
                    fontWeight="600"
                    stroke="#08111f"
                    strokeWidth="3"
                    paintOrder="stroke"
                  >
                    {city.name}
                  </text>
                </g>
              );
            })}
          </svg>
          <div className="flex flex-wrap gap-3 text-[10px] text-neutral-400">
            <span><i className="inline-block w-2 h-2 rounded-full bg-teal-300 mr-1" />{eligLegend}</span>
            <span><i className="inline-block w-2 h-2 rounded-full bg-slate-400 mr-1" />{otherLegend}</span>
            <span><i className="inline-block w-2 h-2 rounded-full bg-rose-400 mr-1" />{cityLegend}</span>
          </div>
          <p className="text-[10px] leading-relaxed text-neutral-500 mt-3">
            {trData(sample.location_disclosure, locale)}
          </p>
          <p className="text-[9px] leading-relaxed text-neutral-600 mt-2">
            Vector boundary: {THAILAND_BOUNDARY_SOURCE} · {THAILAND_BOUNDARY_VERSION} (77 ADM1 provinces)
          </p>
        </Card>

        <Card>
          <div className="eyebrow mb-1">
            {locale === "en" ? "Joint Micro-Distribution" : locale === "th" ? "การกระจายตัวร่วมอายุและรายได้" : "年龄与家庭月收入联合分布"}
          </div>
          <h3 className="text-sm font-semibold text-white">
            {locale === "en" ? "Adult Age vs. Monthly Household Income (THB)" : locale === "th" ? "แผนภาพกระจายอายุเทียบกับรายได้ครัวเรือนต่อเดือน (บาท)" : "年龄与家庭月收入散点图"}
          </h3>
          <div className="h-[440px] mt-4">
            <ResponsiveContainer width="100%" height="100%">
              <ScatterChart margin={{ top: 10, right: 18, bottom: 22, left: 18 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="#17243a" />
                <XAxis type="number" dataKey="age" name={ageAxisName} domain={[18, 78]} tick={{ fill: "#8793a8", fontSize: 10 }} label={{ value: ageAxisName, position: "bottom", fill: "#8793a8", fontSize: 11 }} />
                <YAxis type="number" dataKey="household_income_local" name={incAxisName} unit={` ${currencyCode}`} domain={[0, p95Income]} tick={{ fill: "#8793a8", fontSize: 10 }} tickFormatter={value => `${Math.round(Number(value) / 1000)}k`} />
                <ZAxis range={[18, 18]} />
                <Tooltip cursor={{ strokeDasharray: "3 3" }} contentStyle={{ background: "#091120", border: "1px solid #213456", borderRadius: 8, fontSize: 11 }} formatter={(value, name) => name === incAxisName ? [`${currencySymbol}${Number(value).toLocaleString()}`, name] : [value, name]} />
                <Legend />
                <Scatter isAnimationActive={!noAnim} name={eligLegend} data={eligible.filter(point => (point.household_income_local ?? point.household_income_thb) <= p95Income)} fill="#67d9c4" fillOpacity={0.7} />
                <Scatter isAnimationActive={!noAnim} name={otherLegend} data={other.filter(point => (point.household_income_local ?? point.household_income_thb) <= p95Income)} fill="#718096" fillOpacity={0.35} />
              </ScatterChart>
            </ResponsiveContainer>
          </div>
          <p className="text-[10px] text-neutral-500">
            {locale === "en"
              ? "Y-axis denotes total monthly household income (truncated at 95th percentile for visual legibility) rather than individual wages."
              : locale === "th"
                ? "แกนตั้งแสดงรายได้ครัวเรือนต่อเดือน (แสดงถึงเปอร์เซ็นไทล์ที่ 95 เพื่อความชัดเจนในการอ่านกราฟ) ไม่ใช่ค่าจ้างรายบุคคล"
                : "纵轴表示家庭月总收入（非个人工资），图形截取至样本第 95 百分位以保证可读性。"}
          </p>
        </Card>
      </div>

      <div className="grid md:grid-cols-2 gap-4">
        <Card>
          <h3 className="text-sm font-semibold text-white">
            {locale === "en" ? "Adult Age-Bracket Distribution" : locale === "th" ? "สัดส่วนตามช่วงอายุ" : "年龄分层占比"}
          </h3>
          <div className="h-52 mt-4">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={sample.age_distribution}>
                <CartesianGrid strokeDasharray="3 3" stroke="#17243a" />
                <XAxis dataKey="label" tick={{ fill: "#8793a8", fontSize: 10 }} />
                <YAxis tick={{ fill: "#8793a8", fontSize: 10 }} tickFormatter={value => `${Math.round(Number(value) * 100)}%`} />
                <Tooltip formatter={value => formatPercent(Number(value))} contentStyle={{ background: "#091120", border: "1px solid #213456", borderRadius: 8, fontSize: 11 }} />
                <Bar isAnimationActive={!noAnim} dataKey="share" name={shareBarName} fill="#6ba0ff" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </Card>
        <Card>
          <h3 className="text-sm font-semibold text-white">
            {locale === "en" ? "Household Income-Tier Distribution" : locale === "th" ? "สัดส่วนตามระดับรายได้ครัวเรือน" : "家庭收入层级占比"}
          </h3>
          <div className="h-52 mt-4">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={sample.income_distribution}>
                <CartesianGrid strokeDasharray="3 3" stroke="#17243a" />
                <XAxis dataKey="label" tick={{ fill: "#8793a8", fontSize: 10 }} />
                <YAxis tick={{ fill: "#8793a8", fontSize: 10 }} tickFormatter={value => `${Math.round(Number(value) * 100)}%`} />
                <Tooltip formatter={value => formatPercent(Number(value))} contentStyle={{ background: "#091120", border: "1px solid #213456", borderRadius: 8, fontSize: 11 }} />
                <Bar isAnimationActive={!noAnim} dataKey="share" name={shareBarName} fill="#c19bff" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </Card>
      </div>
    </div>
  );
}

// ─────────────────────────────────────────
// 8. Regional Breakdown
// ─────────────────────────────────────────
function RegionalSection({ data, locale }: { data: ReportData; locale: Locale }) {
  const regions = data.regional_breakdown || [];
  const cName = COUNTRY_NAME_I18N[data.country_code || "TH"]?.[locale] || "Thailand";
  return (
    <div className="space-y-6">
      <div>
        <div className="eyebrow mb-1">
          {locale === "en" ? "Macro-Regional Heterogeneity" : locale === "th" ? "ผลลัพธ์แยกตามภูมิภาคหลัก" : "宏观大区异质性表现"}
        </div>
        <h2 className="text-base font-semibold text-white tracking-tight">
          {locale === "en"
            ? `${cName} NSO Macro-Region Choice Propensities`
            : locale === "th"
              ? `อัตราการเลือกซื้อจำแนกตามภูมิภาคหลักใน${cName}`
              : `${cName}各主要统计大区选择概率表现`}
        </h2>
      </div>

      <Card>
        <div className="space-y-3">
          {regions.map((r, i) => (
            <div key={i} className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 py-2 border-b border-neutral-900 last:border-0 text-xs">
              <div className="flex items-center gap-2 flex-wrap">
                <MapPin size={14} className="text-neutral-500 shrink-0" />
                <span className="font-medium text-white">
                  {REGION_LABELS[r.region]?.[locale] ?? r.region}
                </span>
                <span className="text-[10px] text-neutral-500 font-mono">
                  {locale === "en" ? `Pop. weight ${r.share}` : locale === "th" ? `สัดส่วนประชากร ${r.share}` : `人口权重 ${r.share}`}
                </span>
              </div>
              <div className="flex items-center gap-4">
                <span className="text-neutral-400 font-light">
                  {locale === "en" ? "Choice rate:" : locale === "th" ? "อัตราการเลือก:" : "选择率:"}{" "}
                  <strong className="text-white font-mono">{formatPercent(r.purchase_rate)}</strong>
                </span>
                <span className={cn("text-[10px] px-2 py-0.5 rounded font-mono bg-neutral-900", r.readiness === "高" ? "text-neutral-100" : "text-neutral-400")}>
                  {locale === "en" ? "Propensity:" : locale === "th" ? "แนวโน้ม:" : "相对倾向:"}{" "}
                  {trData(r.readiness, locale)}
                </span>
              </div>
            </div>
          ))}
        </div>
      </Card>
    </div>
  );
}

// ─────────────────────────────────────────
// 9. Channels
// ─────────────────────────────────────────
function ChannelsSection({ data, locale }: { data: ReportData; locale: Locale }) {
  const channels = data.channels || [];
  const terms = reportTerms(data, locale);
  const cName = COUNTRY_NAME_I18N[data.country_code || "TH"]?.[locale] || "Thailand";
  return (
    <div className="space-y-6">
      <div>
        <div className="eyebrow mb-1">
          {locale === "en" ? "Distribution & Fulfillment Affinity" : locale === "th" ? "ความเหมาะสมของช่องทางจัดจำหน่าย" : "渠道适配度分析"}
        </div>
        <h2 className="text-base font-semibold text-white tracking-tight">{terms.channel}</h2>
      </div>

      {data.commerce_analysis && (
        <Card className="border-blue-400/20">
          <div className="grid sm:grid-cols-[1fr_auto] gap-5">
            <div>
              <span className="eyebrow text-blue-300">
                {locale === "en" ? "E-Commerce Fulfillment Covariates" : locale === "th" ? "ตัวแปรการจัดส่งและความน่าเชื่อถืออีคอมเมิร์ซ" : "电商履约与信任协变量"}
              </span>
              <h3 className="text-sm font-semibold text-white mt-1">
                {locale === "en"
                  ? `${cName} Marketplace Fulfillment & Checkout Trust`
                  : locale === "th"
                    ? `การวิเคราะห์เงื่อนไขการจัดส่งและความเชื่อมั่นใน${cName}`
                    : `${cName}电商履约摩擦与结账信任诊断`}
              </h3>
              <div className="flex flex-wrap gap-2 mt-3">
                {data.commerce_analysis.marketplaces.map(item => (
                  <span key={item} className="text-[10px] px-2 py-1 rounded-full bg-blue-400/10 text-blue-200">{item}</span>
                ))}
              </div>
              <p className="text-xs text-neutral-400 mt-3">
                {locale === "en"
                  ? `Shipping ${data.currency_symbol ?? "฿"}${data.commerce_analysis.shipping_fee_thb} · ~${data.commerce_analysis.delivery_days} days delivery · COD ${data.commerce_analysis.cod_available ? "enabled" : "disabled"} · Official Mall badge ${data.commerce_analysis.official_store ? "present" : "absent"}`
                  : locale === "th"
                    ? `ค่าจัดส่ง ${data.currency_symbol ?? "฿"}${data.commerce_analysis.shipping_fee_thb} · จัดส่ง ~${data.commerce_analysis.delivery_days} วัน · เก็บเงินปลายทาง (COD) ${data.commerce_analysis.cod_available ? "รองรับ" : "ไม่รองรับ"} · ร้านค้าทางการ ${data.commerce_analysis.official_store ? "มี" : "ไม่มี"}`
                    : `运费 ${data.currency_symbol ?? "฿"}${data.commerce_analysis.shipping_fee_thb} · 约 ${data.commerce_analysis.delivery_days} 天送达 · 货到付款（COD）${data.commerce_analysis.cod_available ? "支持" : "不支持"} · 官方店标识 ${data.commerce_analysis.official_store ? "有" : "无"}`}
              </p>
            </div>
            <div className="sm:text-right">
              <span className="eyebrow">
                {locale === "en" ? "Checkout Trust Index" : locale === "th" ? "ดัชนีความเชื่อมั่นการชำระเงิน" : "结账信任指数"}
              </span>
              <div className="text-4xl font-semibold text-blue-200 mt-2">{data.commerce_analysis.checkout_trust_index}</div>
              <div className="text-[10px] text-neutral-500 mt-1">
                {locale === "en" ? "Structured prior / 100" : locale === "th" ? "ค่าตั้งต้น / 100" : "结构化先验 / 100"}
              </div>
            </div>
          </div>
        </Card>
      )}

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        {channels.map((c, i) => (
          <Card key={i}>
            <div className="flex items-start gap-3">
              <ShoppingBag size={18} className="text-neutral-500 shrink-0 mt-0.5" />
              <div className="flex-1 min-w-0">
                <div className="flex items-center justify-between mb-1">
                  <span className="font-semibold text-xs text-white">
                    {trData(c.channel, locale)}
                  </span>
                  <span className="text-xs font-mono text-neutral-300">
                    {locale === "en" ? `Affinity ${c.fit_score}/100` : locale === "th" ? `ความเหมาะสม ${c.fit_score}/100` : `适配度 ${c.fit_score}/100`}
                  </span>
                </div>
                <p className="text-xs text-neutral-400 font-light leading-relaxed">
                  {trData(c.recommendation, locale)}
                </p>
                <div className="mt-2 text-[10px] text-neutral-500 font-mono">
                  {c.relative_purchase_index !== undefined
                    ? `${terms.relative}: ${c.relative_purchase_index} (${locale === "en" ? "Baseline = 100" : locale === "th" ? "ค่าฐาน = 100" : "总体基准 = 100"})`
                    : `${c.conversion ?? "—"}`}
                </div>
              </div>
            </div>
          </Card>
        ))}
      </div>
    </div>
  );
}

// ─────────────────────────────────────────
// 10. Social Diffusion Dynamics
// ─────────────────────────────────────────
const SOCIAL_COLORS: Record<string, string> = {
  baseline: "#8b98ad",
  ugc_showcase: "#67d9c4",
  positive_reviews: "#6ba0ff",
  creator_campaign: "#c19bff",
  negative_review_shock: "#ff7d8f",
};

function SocialDynamicsSection({ data, locale, noAnim = false }: { data: ReportData; locale: Locale; noAnim?: boolean }) {
  const dynamics = data.social_dynamics || [];
  if (!dynamics.length) {
    return (
      <Card>
        <p className="text-xs text-neutral-400">
          {locale === "en"
            ? "Dynamic social diffusion shocks are not attached to this archived report."
            : locale === "th"
              ? "รายงานฉบับนี้ไม่มีข้อมูลจำลองการแพร่กระจายทางสังคม"
              : "该报告未包含动态传播扩散情景。"}
        </p>
      </Card>
    );
  }
  const scenarios = Array.from(
    new Map(dynamics.map(item => [item.scenario_id, trData(item.name, locale)])).entries(),
  );
  const periods = Array.from(new Set(dynamics.map(item => item.period))).sort((a, b) => a - b);
  const chartData = periods.map(period => {
    const row: Record<string, number> = { period };
    dynamics.filter(item => item.period === period).forEach(item => {
      row[item.scenario_id] = item.relative_sales_index;
    });
    return row;
  });
  const finalPeriod = Math.max(...periods);
  const finalPoints = dynamics
    .filter(item => item.period === finalPeriod)
    .sort((a, b) => b.relative_sales_index - a.relative_sales_index);

  const relIdxLbl =
    locale === "en" ? "Relative Adoption Index" : locale === "th" ? "ดัชนีการยอมรับสัมพัทธ์" : "相对采纳指数";

  return (
    <div className="space-y-6">
      <div>
        <div className="eyebrow mb-1">
          {locale === "en" ? "Word-of-Mouth & Diffusion Stress-Test" : locale === "th" ? "พลวัตการบอกต่อและการแพร่กระจาย" : "口碑与社交扩散压力测试"}
        </div>
        <h2 className="text-base font-semibold text-white tracking-tight">
          {locale === "en"
            ? "UGC, Review Accumulation, Creator Seeding & Negative Shock Trajectories"
            : locale === "th"
              ? "สถานการณ์จำลองรีวิวผู้ใช้จริง ครีเอเตอร์ และผลกระทบจากรีวิวเชิงลบ"
              : "晒单、好评累积、创作者种草与差评冲击动态轨迹"}
        </h2>
        <p className="text-xs text-neutral-400 mt-2">
          {locale === "en"
            ? "Models buyer UGC, cumulative review ratings, creator seeding, and negative review shocks as bounded dynamic perturbations rather than equating raw social likes with unit sales."
            : locale === "th"
              ? "จำลองการรีวิวของผู้ซื้อ คะแนนสะสม การสื่อสารผ่านครีเอเตอร์ และวิกฤตรีวิวเชิงลบเป็นแรงกระแทกเชิงพลวัต โดยไม่นำยอดไลก์มาแปลงเป็นยอดขายโดยตรง"
              : "将晒单扩散、好评累积、创作者推广与集中差评作为独立动态冲击代入扩散方程，绝不将点赞互动量直接折算为成交销量。"}
        </p>
      </div>
      <Card>
        <div className="h-80">
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={chartData} margin={{ top: 10, right: 20, left: 0, bottom: 5 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="#17243a" />
              <XAxis
                dataKey="period"
                tick={{ fill: "#8793a8", fontSize: 10 }}
                label={{
                  value: locale === "en" ? "Simulation Period (t)" : locale === "th" ? "คาบเวลาจำลอง (t)" : "模拟周期 (t)",
                  position: "bottom",
                  fill: "#8793a8",
                  fontSize: 11,
                }}
              />
              <YAxis tick={{ fill: "#8793a8", fontSize: 10 }} domain={["auto", "auto"]} tickFormatter={value => `${Math.round(Number(value))}`} />
              <Tooltip contentStyle={{ background: "#091120", border: "1px solid #213456", borderRadius: 8, fontSize: 11 }} formatter={value => [`${Number(value).toFixed(1)}`, relIdxLbl]} />
              <Legend />
              {scenarios.map(([id, name]) => (
                <Line isAnimationActive={!noAnim} key={id} type="monotone" dataKey={id} name={name} stroke={SOCIAL_COLORS[id] ?? "#ffffff"} strokeWidth={id === "baseline" ? 2 : 2.4} dot={{ r: 2 }} />
              ))}
            </LineChart>
          </ResponsiveContainer>
        </div>
        <p className="text-[10px] text-neutral-500 mt-3">
          {locale === "en"
            ? "Organic baseline = 100. Diffusion parameters represent replaceable structural priors pending empirical impression-to-checkout attribution."
            : locale === "th"
              ? "การแพร่กระจายตามธรรมชาติ = 100 พารามิเตอร์การแพร่กระจายเป็นค่าตั้งต้นสำหรับการเปรียบเทียบก่อนมีข้อมูลการมองเห็นถึงยอดขายจริง"
              : "自然传播基准 = 100。当前扩散系数为可替换结构先验，尚未经真实曝光—互动—归因成交链路拟合。"}
        </p>
      </Card>
      <div className="grid sm:grid-cols-2 lg:grid-cols-5 gap-3">
        {finalPoints.map(item => (
          <Card key={item.scenario_id}>
            <span className="eyebrow">{trData(item.name, locale)}</span>
            <div className="text-2xl font-semibold mt-2" style={{ color: SOCIAL_COLORS[item.scenario_id] }}>
              {item.relative_sales_index.toFixed(1)}
            </div>
            <div className="text-[10px] text-neutral-500 mt-1">
              {locale === "en"
                ? `Terminal index · Sentiment ${item.sentiment_balance > 0 ? "+" : ""}${item.sentiment_balance}`
                : locale === "th"
                  ? `ดัชนีปลายงวด · ดุลอารมณ์ ${item.sentiment_balance > 0 ? "+" : ""}${item.sentiment_balance}`
                  : `期末指数 · 情绪净值 ${item.sentiment_balance > 0 ? "+" : ""}${item.sentiment_balance}`}
            </div>
          </Card>
        ))}
      </div>
      {data.social_evidence && (
        <div>
          <div className="flex items-end justify-between gap-3 mb-3">
            <div>
              <div className="eyebrow">
                {locale === "en" ? "Platform Data Governance" : locale === "th" ? "ธรรมาภิบาลข้อมูลแพลตฟอร์ม" : "平台数据合规治理"}
              </div>
              <h3 className="text-sm font-semibold text-white mt-1">
                {locale === "en"
                  ? "Social & Marketplace Data Access Scope"
                  : locale === "th"
                    ? "ขอบเขตการเข้าถึงข้อมูลโซเชียลและอีคอมเมิร์ซ"
                    : "社交与电商公开数据边界状态"}
              </h3>
            </div>
            <span className="text-[10px] text-neutral-500 font-mono">{data.social_evidence.version}</span>
          </div>
          <div className="grid md:grid-cols-2 gap-3">
            {data.social_evidence.platforms.map(platform => (
              <Card key={platform.platform}>
                <div className="flex justify-between gap-3">
                  <strong className="text-xs text-white">{platform.platform}</strong>
                  <span className="text-[9px] text-blue-200 bg-blue-400/10 px-2 py-1 rounded-full h-fit">
                    {statusLabel(platform.status, locale)}
                  </span>
                </div>
                <p className="text-[11px] text-neutral-400 leading-relaxed mt-3">
                  {trData(platform.recommended_path, locale)}
                </p>
                <p className="text-[10px] text-neutral-500 mt-2">
                  {locale === "en" ? "Scope note: " : locale === "th" ? "ข้อจำกัดข้อมูลสาธารณะ: " : "公开口径边界："}
                  {PLATFORM_ACCESS_LABELS[platform.public_market_scan]?.[locale] ?? platform.public_market_scan}
                </p>
              </Card>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

// ─────────────────────────────────────────
// 11. Grounded Public Evidence & Macro Context
// ─────────────────────────────────────────
function MarketIntelligenceSection({ data, locale }: { data: ReportData; locale: Locale }) {
  const research = data.market_research;
  const macro = data.macro_context;
  const platformEntries = Object.entries(research?.platform_counts ?? {});
  const consumerSearchSources = research?.evidence?.filter(
    item => item.source_type === "consumer_public_search",
  ) ?? [];
  const firecrawlCollector = research?.collectors?.find(
    item => item.collector === "Firecrawl multi-query consumer research",
  );
  const sourceHealth = research?.source_health;
  const evidenceAudit = research?.evidence_audit;
  const activeAdapters = sourceHealth?.adapters.filter(
    item => item.health !== "inactive",
  ) ?? [];

  return (
    <div className="space-y-6">
      <div>
        <div className="eyebrow mb-1">
          {locale === "en" ? "Grounded Public Evidence Audit" : locale === "th" ? "การตรวจสอบหลักฐานข้อมูลสาธารณะ" : "公开证据采集与可信度审计"}
        </div>
        <h2 className="text-base font-semibold text-white tracking-tight">
          {locale === "en"
            ? "Public Sources, SHA-256 Content Provenance & Thailand Macro Context"
            : locale === "th"
              ? "แหล่งข้อมูลสาธารณะ ลายนิ้วมือดิจิทัล SHA-256 และบริบทเศรษฐกิจมหภาคไทย"
              : "公开数据源、SHA-256 内容指纹与泰国宏观情境"}
        </h2>
        <p className="text-xs text-neutral-400 mt-2 max-w-3xl leading-relaxed">
          {locale === "en"
            ? "Evidence collectors access strictly robots.txt-permitted public pages, recording timestamps and SHA-256 hashes while excluding login-gated, CAPTCHA-protected, or private merchant records."
            : locale === "th"
              ? "ระบบรวบรวมเฉพาะข้อมูลสาธารณะที่ได้รับอนุญาตตามกฎ robots.txt พร้อมบันทึกเวลาและค่าแฮช SHA-256 โดยไม่เข้าถึงหน้าที่ต้องล็อกอินหรือข้อมูลส่วนบุคคล"
              : "证据采集严格遵守 robots.txt 协议，仅读取公开可访问页面并保存采集时间戳与 SHA-256 内容哈希；受限页面与非公开经营记录不会进入数据集。"}
        </p>
      </div>

      <div className="grid sm:grid-cols-3 gap-3">
        <Card>
          <div className="eyebrow">
            {locale === "en" ? "Thailand MOC Macro Snapshot" : locale === "th" ? "ข้อมูลมหภาคกระทรวงพาณิชย์ไทย" : "泰国商务部宏观快照"}
          </div>
          <div className="text-sm text-white mt-2">{statusLabel(macro?.status ?? "not_refreshed", locale)}</div>
          <div className="text-[10px] text-neutral-500 mt-1">
            {macro?.source_count
              ? locale === "en"
                ? `${macro.source_count} versioned series`
                : locale === "th"
                  ? `${macro.source_count} ชุดข้อมูลตามเวอร์ชัน`
                  : `${macro.source_count} 个版本化序列`
              : locale === "en"
                ? "Context metadata only"
                : locale === "th"
                  ? "ข้อมูลบริบทอ้างอิง"
                  : "宏观背景参照"}
          </div>
        </Card>
        <Card>
          <div className="eyebrow">
            {locale === "en" ? "Thailand Headline CPI (YoY)" : locale === "th" ? "อัตราเงินเฟ้อทั่วไป CPI (YoY)" : "泰国全国 CPI 同比"}
          </div>
          <div className="text-lg text-white mt-2">
            {typeof macro?.national_cpi?.yoy === "number" ? `${macro.national_cpi.yoy.toFixed(1)}%` : "—"}
          </div>
          <div className="text-[10px] text-neutral-500 mt-1">
            {macro?.national_cpi ? `${macro.national_cpi.year}-${String(macro.national_cpi.month).padStart(2, "0")}` : "MOC Monthly Series"}
          </div>
        </Card>
        <Card>
          <div className="eyebrow">
            {locale === "en" ? "Consumer Confidence Index" : locale === "th" ? "ดัชนีความเชื่อมั่นผู้บริโภค" : "消费者信心指数"}
          </div>
          <div className="text-lg text-white mt-2">
            {typeof macro?.consumer_confidence?.index_all === "number" ? macro.consumer_confidence.index_all.toFixed(1) : "—"}
          </div>
          <div className="text-[10px] text-neutral-500 mt-1">
            {locale === "en"
              ? "Contextual covariate (unadjusted prior to backtest)"
              : locale === "th"
                ? "แสดงเป็นบริบทเศรษฐกิจ (ไม่ปรับเปลี่ยนอัตราซื้อก่อนสอบเทียบ)"
                : "仅作宏观情境披露，回测前不直接偏移选择率"}
          </div>
        </Card>
      </div>

      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-3">
        <Card>
          <div className="eyebrow">{locale === "en" ? "Collection Status" : locale === "th" ? "สถานะการสืบค้น" : "采集状态"}</div>
          <div className="text-lg text-white mt-2">{statusLabel(research?.status ?? "not_used", locale)}</div>
        </Card>
        <Card>
          <div className="eyebrow">{locale === "en" ? "Traceable Sources" : locale === "th" ? "แหล่งข้อมูลตรวจสอบได้" : "可追溯来源数"}</div>
          <div className="text-lg text-white mt-2">{research?.source_count ?? 0}</div>
        </Card>
        <Card>
          <div className="eyebrow">{locale === "en" ? "Public Search Clues" : locale === "th" ? "ผลการค้นหาสาธารณะ" : "公开检索线索"}</div>
          <div className="text-lg text-white mt-2">{consumerSearchSources.length}</div>
          <div className="text-[10px] text-neutral-500 mt-1">
            {statusLabel(firecrawlCollector?.status ?? "not_used", locale)}
          </div>
        </Card>
        <Card>
          <div className="eyebrow">{locale === "en" ? "Pipeline Version" : locale === "th" ? "เวอร์ชันตัวรวบรวม" : "采集器版本"}</div>
          <div className="text-[11px] text-neutral-300 font-mono mt-2 break-all">
            {research?.version ?? "—"}
          </div>
        </Card>
      </div>

      {!!platformEntries.length && (
        <div className="flex flex-wrap gap-2">
          {platformEntries.map(([platform, count]) => (
            <span key={platform} className="text-[10px] px-2.5 py-1 rounded-full bg-blue-400/10 text-blue-100">
              {platform} · {count}
            </span>
          ))}
        </div>
      )}

      {(sourceHealth || evidenceAudit) && (
        <div className="grid md:grid-cols-2 gap-3">
          {sourceHealth && (
            <Card className="border-blue-300/20">
              <div className="flex items-start justify-between gap-4">
                <div>
                  <div className="eyebrow">{locale === "en" ? "Collector Adapter Health" : locale === "th" ? "สถานะตัวเชื่อมต่อข้อมูล" : "采集通道健康度"}</div>
                  <p className="text-xs text-neutral-300 mt-2 leading-relaxed">
                    {locale === "en"
                      ? `${activeAdapters.length} adapters participated; individual adapter failures fail open to disclosed priors.`
                      : locale === "th"
                        ? `ตัวเชื่อมต่อที่ทำงาน ${activeAdapters.length} ช่องทาง หากช่องทางใดขัดข้องระบบจะใช้ค่าตั้งต้นที่เปิดเผยไว้แทน`
                        : `${activeAdapters.length} 个采集通道参与任务；单通道受阻时自动回退至已披露的保守先验。`}
                  </p>
                </div>
                <span className="text-[9px] text-blue-100 bg-blue-400/10 px-2 py-1 rounded-full whitespace-nowrap">
                  {statusLabel(sourceHealth.overall_status, locale)}
                </span>
              </div>
            </Card>
          )}
          {evidenceAudit && (
            <Card className={cn(evidenceAudit.status === "passed" ? "border-emerald-300/20" : "border-amber-300/20")}>
              <div className="flex items-start justify-between gap-4">
                <div>
                  <div className="eyebrow">{locale === "en" ? "Provenance & Hash Audit" : locale === "th" ? "การตรวจสอบแหล่งที่มาและค่าแฮช" : "证据血缘与哈希审计"}</div>
                  <p className="text-xs text-neutral-300 mt-2 leading-relaxed">
                    {locale === "en"
                      ? `Provenance coverage ${Math.round((evidenceAudit.provenance_coverage ?? 0) * 100)}% · SHA-256 hash coverage ${Math.round((evidenceAudit.content_hash_coverage ?? 0) * 100)}%.`
                      : locale === "th"
                        ? `ความครบถ้วนของแหล่งที่มา ${Math.round((evidenceAudit.provenance_coverage ?? 0) * 100)}% · ความครบถ้วนของค่าแฮช SHA-256 ${Math.round((evidenceAudit.content_hash_coverage ?? 0) * 100)}%`
                        : `来源可追溯率 ${Math.round((evidenceAudit.provenance_coverage ?? 0) * 100)}%，SHA-256 指纹覆盖率 ${Math.round((evidenceAudit.content_hash_coverage ?? 0) * 100)}%。`}
                  </p>
                </div>
                <span className="text-[9px] text-emerald-100 bg-emerald-400/10 px-2 py-1 rounded-full whitespace-nowrap">
                  {statusLabel(evidenceAudit.status, locale)}
                </span>
              </div>
            </Card>
          )}
        </div>
      )}

      {!research?.evidence?.length ? (
        <Card className="border-amber-300/20">
          <div className="flex gap-3">
            <AlertTriangle size={17} className="text-amber-200 shrink-0 mt-0.5" />
            <p className="text-xs text-neutral-400 leading-relaxed">
              {locale === "en"
                ? "No live external web pages were crawled during this run. The simulation relies strictly on versioned Thailand NSO macro distributions, the attached category retail benchmark panel, and disclosed MNL priors—never fabricating web excerpts or reviews."
                : locale === "th"
                  ? "ไม่มีการดึงหน้าเว็บภายนอกเพิ่มเติมในการรันครั้งนี้ การจำลองอ้างอิงข้อมูลมหภาค NSO ไทย ชุดข้อมูลราคาอ้างอิงในระบบ และพารามิเตอร์ตั้งต้นที่เปิดเผยไว้ โดยไม่สร้างรีวิวหรือข้อมูลเทียมขึ้นมาเอง"
                  : "本次运行未执行外部实时网页抓取。仿真严格基于内置的泰国 NSO 版本化宏观数据、公开零售基准面板与显式披露的 MNL 先验，绝不伪造网页摘要或评论。"}
            </p>
          </div>
        </Card>
      ) : (
        <div className="grid md:grid-cols-2 gap-3">
          {research.evidence.map(item => (
            <Card key={item.source_id}>
              <div className="flex items-start justify-between gap-3">
                <div className="flex flex-wrap gap-1.5">
                  <span className="text-[10px] text-blue-100 bg-blue-400/10 px-2 py-1 rounded-full">
                    {item.platform}
                  </span>
                  <span className="text-[10px] text-cyan-100 bg-cyan-400/10 px-2 py-1 rounded-full">
                    {SOURCE_TYPE_LABELS[item.source_type]?.[locale] ?? item.source_type}
                  </span>
                </div>
                <span className="text-[10px] text-neutral-500">
                  {locale === "en" ? `Grade ${item.evidence_grade}` : locale === "th" ? `ระดับ ${item.evidence_grade}` : `证据 ${item.evidence_grade} 级`}
                </span>
              </div>
              <a
                href={item.url}
                target="_blank"
                rel="noreferrer"
                className="block text-sm text-white font-medium mt-3 hover:underline"
              >
                {item.title}
              </a>
              {item.excerpt && (
                <p className="text-[11px] text-neutral-400 mt-2 leading-relaxed line-clamp-4">
                  {item.excerpt}
                </p>
              )}
              <div className="text-[9px] text-neutral-600 font-mono mt-3 break-all">
                {COLLECTOR_LABELS[item.collector]?.[locale] ?? item.collector} · {item.collected_at} · {item.content_sha256.slice(0, 16)}
              </div>
            </Card>
          ))}
        </div>
      )}
    </div>
  );
}

// ─────────────────────────────────────────
// 12. Visual Stimulus Audit
// ─────────────────────────────────────────
function VisualEvidenceSection({ data, locale }: { data: ReportData; locale: Locale }) {
  const visual = data.visual_evidence;
  if (!visual || visual.status !== "analyzed") return null;
  return (
    <section className="space-y-5">
      <div>
        <div className="eyebrow mb-1">
          {locale === "en" ? "Multimodal Stimulus Audit" : locale === "th" ? "การวิเคราะห์ภาพสิ่งเร้าด้วยโมเดลภาษาและภาพ" : "视觉刺激特征识别"}
        </div>
        <h2 className="text-xl font-semibold text-white">
          {locale === "en"
            ? "Bounded Visual Attribute Extraction"
            : locale === "th"
              ? "การสกัดคุณลักษณะจากภาพสินค้าเข้าสู่แบบจำลองอย่างมีขอบเขต"
              : "实验图片特征如何以受限权重进入模拟"}
        </h2>
      </div>
      <Card>
        <div className="text-sm text-neutral-200 leading-6">{visual.appearance_summary}</div>
        <div className="mt-3 text-[10px] font-mono text-neutral-500">
          Model: {visual.model_id || "—"} · Confidence: {formatPercent(visual.confidence ?? 0, 0)}
        </div>
      </Card>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <Card>
          <div className="eyebrow mb-2">{locale === "en" ? "Visible Claims" : locale === "th" ? "ข้อมูลที่ปรากฏบนภาพ" : "可见产品主张"}</div>
          <ul className="space-y-2 text-xs text-neutral-300">{(visual.visible_claims || []).map((item, index) => <li key={index}>• {item}</li>)}</ul>
        </Card>
        <Card>
          <div className="eyebrow mb-2">{locale === "en" ? "Visual Differentiators" : locale === "th" ? "จุดแตกต่างทางสายตา" : "视觉差异点"}</div>
          <ul className="space-y-2 text-xs text-neutral-300">{(visual.visual_differentiators || []).map((item, index) => <li key={index}>• {item}</li>)}</ul>
        </Card>
        <Card>
          <div className="eyebrow mb-2">{locale === "en" ? "Trust Risks" : locale === "th" ? "ความเสี่ยงด้านความเชื่อมั่น" : "待验证信任风险"}</div>
          <ul className="space-y-2 text-xs text-neutral-300">{(visual.trust_risks || []).map((item, index) => <li key={index}>• {item}</li>)}</ul>
        </Card>
      </div>
    </section>
  );
}

// ─────────────────────────────────────────
// 13. Qualitative Weak Signals
// ─────────────────────────────────────────
function ConsumerVoicesSection({ data, locale }: { data: ReportData; locale: Locale }) {
  const terms = reportTerms(data, locale);
  return (
    <div className="space-y-6">
      <div>
        <div className="eyebrow mb-1">
          {locale === "en" ? "Qualitative Weak Signals & Stratum Explanations" : locale === "th" ? "สัญญาณเชิงคุณภาพและคำอธิบายรายกลุ่มประชากร" : "定性弱信号与分群原因解释"}
        </div>
        <h2 className="text-base font-semibold text-white tracking-tight">
          {locale === "en"
            ? "Structured Behavioral Drivers & MNL Stratum Diagnostics"
            : locale === "th"
              ? "การวินิจฉัยแรงจูงใจและอุปสรรคเชิงโครงสร้างตามกลุ่มประชากร"
              : "结构化动机解释与离散选择分群诊断"}
        </h2>
      </div>

      <div className="p-4 rounded-xl bg-neutral-950 border border-neutral-900 flex items-start gap-3">
        <AlertTriangle size={15} className="text-neutral-500 shrink-0 mt-0.5" />
        <p className="text-xs text-neutral-300 font-light leading-relaxed">
          {locale === "en"
            ? `Methodological Boundary: When an LLM credential is supplied, representative structured weak-signal rationales appear below; when omitted, deterministic MNL stratum summaries are shown instead. Neither represents verbatim human interview transcripts nor directly overrides ${terms.probability}.`
            : locale === "th"
              ? `ขอบเขตระเบียบวิธีวิจัย: เมื่อเชื่อมต่อ LLM ระบบจะแสดงเหตุผลเชิงโครงสร้างของตัวแทนกลุ่มตัวอย่าง แต่หากไม่ได้เปิดใช้ ระบบจะแสดงบทสรุปจากกลุ่มย่อยในสมการ MNL แทน ทั้งสองกรณีไม่ใช่คำสัมภาษณ์ของมนุษย์จริงและไม่เข้าแทนที่${terms.probability}`
              : `方法边界说明：启用 LLM 密钥时展示代表样本的结构化辅助判断；未启用时展示 MNL 选择模型的确定性分群摘要。两者均非真人访谈原话，也不会越界直接决定${terms.probability}。`}
        </p>
      </div>

      <div className="space-y-4">
        {data.consumer_voices.length === 0 && (
          <>
            <Card>
              <p className="text-xs text-neutral-400">
                {locale === "en"
                  ? "No live LLM weak-signal completions were executed in this baseline run (quantitative LLM weight = 0). Deterministic MNL stratum summaries are reported below without fabricating synthetic persona quotes."
                  : locale === "th"
                    ? "ไม่มีการเรียกใช้ LLM ในการประมวลผลชุดนี้ (น้ำหนักเชิงปริมาณของ LLM = 0) ด้านล่างคือบทสรุปเชิงกำหนดจากสมการ MNL รายกลุ่มประชากร โดยไม่มีการแต่งคำพูดจำลองขึ้นมาเอง"
                    : "本次运行未调用大语言模型生成代表个体文本（LLM 定量权重 = 0）。以下为离散选择模型的确定性分群摘要，不伪造任何虚拟受访者原话。"}
              </p>
            </Card>
            {data.segments.slice(0, 5).map(segment => (
              <Card key={segment.segment_id ?? segment.name}>
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <strong className="text-sm text-white">{trData(segment.name, locale)}</strong>
                  <span className="text-[10px] px-2 py-1 rounded-full bg-amber-300/10 text-amber-200">
                    {locale === "en"
                      ? "Deterministic Stratum Summary · Non-Verbatim"
                      : locale === "th"
                        ? "บทสรุปจากแบบจำลอง · ไม่ใช่คำพูดผู้บริโภคจริง"
                        : "模型分群摘要 · 非访谈原话"}
                  </span>
                </div>
                <p className="text-xs text-neutral-300 mt-3">
                  {locale === "en" ? (
                    <>
                      Primary utility drivers: {segment.drivers.map(d => trData(d, locale)).join(", ") || "—"};{" "}
                      primary adoption barriers: {segment.barriers.map(b => trData(b, locale)).join(", ") || "—"}.
                    </>
                  ) : locale === "th" ? (
                    <>
                      ปัจจัยขับเคลื่อนหลัก: {segment.drivers.map(d => trData(d, locale)).join(", ") || "—"} ·{" "}
                      อุปสรรคหลัก: {segment.barriers.map(b => trData(b, locale)).join(", ") || "—"}
                    </>
                  ) : (
                    <>
                      主要效用驱动：{segment.drivers.map(d => trData(d, locale)).join("、") || "—"}；
                      主要采纳阻力：{segment.barriers.map(b => trData(b, locale)).join("、") || "—"}。
                    </>
                  )}
                </p>
                <p className="text-[10px] text-neutral-500 mt-2">
                  {terms.probability}: {formatPercent(segment.purchase_rate)} ·{" "}
                  {locale === "en" ? "Preferred channel:" : locale === "th" ? "ช่องทางหลัก:" : "偏好渠道:"}{" "}
                  {trData(segment.preferred_channel, locale) || "—"}
                </p>
              </Card>
            ))}
          </>
        )}
        {data.consumer_voices.map((v, i) => {
          const s = SENTIMENT_STYLE[v.sentiment] ?? SENTIMENT_STYLE.neutral;
          return (
            <Card key={i}>
              <div className="space-y-3">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1 text-xs">
                  <span className="font-medium text-white">{v.persona}</span>
                  <div className="flex items-center gap-3">
                    <span className={cn("tag-label", s.tagClass)}>{s.label[locale]}</span>
                    <span className="font-mono text-neutral-500">{trData(v.segment, locale)}</span>
                    {v.preferred_channel && (
                      <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-neutral-900 text-neutral-400 border border-neutral-800">
                        {trData(v.preferred_channel, locale)}
                      </span>
                    )}
                  </div>
                </div>
                <blockquote className="text-sm text-white font-light italic pl-3 py-1 border-l border-neutral-700">
                  &ldquo;{v.quote}&rdquo;
                </blockquote>
                <div className="p-3 rounded-lg bg-black border border-neutral-900 text-xs text-neutral-400 font-light space-y-1">
                  <div>
                    <strong className="text-neutral-300 font-semibold">
                      {locale === "en" ? "Utility Rationale:" : locale === "th" ? "การวิเคราะห์เหตุผล:" : "决策动机分析："}
                    </strong>{" "}
                    {v.reasoning}
                  </div>
                  {v.price_reaction && (
                    <div>
                      <strong className="text-neutral-300 font-semibold">
                        {locale === "en" ? "Price Sensitivity:" : locale === "th" ? "ปฏิกิริยาต่อราคา:" : "对价格反应："}
                      </strong>{" "}
                      {v.price_reaction}
                    </div>
                  )}
                </div>
              </div>
            </Card>
          );
        })}
      </div>
    </div>
  );
}

// ─────────────────────────────────────────
// 14. Parameter Sensitivity & Implied WTP
// ─────────────────────────────────────────
function SensitivitySection({ data, locale }: { data: ReportData; locale: Locale }) {
  const elasticity = data.price_elasticity || [];
  const midpoint = elasticity.length > 0 ? elasticity[Math.floor(elasticity.length / 2)] : null;
  const currencySymbol = data.currency_symbol ?? "฿";
  const params = (data.implied_wtp || []).map(item => {
    const attrName = ATTRIBUTE_LABELS[item.attribute]?.[locale] ?? item.attribute;
    const desc =
      locale === "en"
        ? `A +${item.score_increase.toFixed(1)} unit attribute improvement yields an implied prior marginal WTP of ~${currencySymbol}${item.implied_wtp_thb.toFixed(2)}`
        : locale === "th"
          ? `เมื่อคะแนนคุณลักษณะเพิ่มขึ้น +${item.score_increase.toFixed(1)} ค่าความเต็มใจจ่ายส่วนเพิ่ม (Implied WTP) ตามพารามิเตอร์ตั้งต้นอยู่ที่ประมาณ ${currencySymbol}${item.implied_wtp_thb.toFixed(2)}`
          : `属性评分提高 +${item.score_increase.toFixed(1)} 时，模型推算的先验边际支付意愿（WTP）约为 ${currencySymbol}${item.implied_wtp_thb.toFixed(2)}`;
    return {
      name: attrName,
      impact: Math.min(1, Math.abs(item.implied_wtp_thb) / Math.max(1, midpoint?.price ?? 1)),
      desc,
    };
  });
  if (midpoint && elasticity.length >= 3) {
    const lower = elasticity[Math.max(0, Math.floor(elasticity.length / 2) - 1)];
    params.unshift({
      name: locale === "en" ? "Price Variable (P)" : locale === "th" ? "ตัวแปรราคา (P)" : "价格自变量 (P)",
      impact: Math.min(1, Math.abs(lower.purchase_rate - midpoint.purchase_rate) / Math.max(0.01, midpoint.purchase_rate)),
      desc:
        locale === "en"
          ? `Shifting P from ${currencySymbol}${midpoint.price} to ${currencySymbol}${lower.price} moves choice probability from ${formatPercent(midpoint.purchase_rate)} to ${formatPercent(lower.purchase_rate)}`
          : locale === "th"
            ? `การปรับราคา P จาก ${currencySymbol}${midpoint.price} เป็น ${currencySymbol}${lower.price} เปลี่ยนความน่าจะเป็นในการเลือกจาก ${formatPercent(midpoint.purchase_rate)} เป็น ${formatPercent(lower.purchase_rate)}`
            : `测试商品价格 P 从 ${currencySymbol}${midpoint.price} 调整至 ${currencySymbol}${lower.price} 时，模型选择概率由 ${formatPercent(midpoint.purchase_rate)} 变为 ${formatPercent(lower.purchase_rate)}`,
    });
  }

  return (
    <div className="space-y-6">
      <div>
        <div className="eyebrow mb-1">
          {locale === "en" ? "Marginal Utility & WTP Sensitivity" : locale === "th" ? "ความอ่อนไหวของพารามิเตอร์และค่า WTP" : "边际效用与参数敏感性"}
        </div>
        <h2 className="text-base font-semibold text-white tracking-tight">
          {locale === "en"
            ? "Key Parameter Perturbations & Implied Marginal Willingness-to-Pay"
            : locale === "th"
              ? "การวิเคราะห์ความอ่อนไหวของตัวแปรหลักและความเต็มใจจ่ายส่วนเพิ่ม (Implied WTP)"
              : "关键参数扰动响应与隐含边际支付意愿（WTP）"}
        </h2>
      </div>

      <Card>
        <div className="space-y-4">
          {params.length === 0 && (
            <p className="text-xs text-neutral-400">
              {locale === "en"
                ? "Implied marginal WTP decomposition was not computed for this cohort configuration."
                : locale === "th"
                  ? "การตั้งค่ากลุ่มตัวอย่างนี้ไม่ได้คำนวณแยกองค์ประกอบค่า WTP ส่วนเพิ่ม"
                  : "当前抽样配置未输出边际支付意愿（WTP）分解项。"}
            </p>
          )}
          {params.map((p, i) => (
            <div key={i} className="space-y-1">
              <div className="flex flex-col sm:flex-row sm:justify-between gap-1 text-xs font-light">
                <span className="text-white font-medium">{p.name}</span>
                <span className="text-neutral-400">{p.desc}</span>
              </div>
              <div className="h-1.5 bg-neutral-900 rounded-full overflow-hidden">
                <div
                  className="h-full rounded-full bg-neutral-200"
                  style={{ width: `${p.impact * 100}%` }}
                />
              </div>
            </div>
          ))}
        </div>
      </Card>
    </div>
  );
}

// ─────────────────────────────────────────
// 15. Lineage & Methodological Appendix
// ─────────────────────────────────────────
function MethodologySection({ data, locale }: { data: ReportData; locale: Locale }) {
  const calibration = data.model_lineage?.calibration;
  const uncertainty = data.model_lineage?.uncertainty;
  const agentSignal = data.model_lineage?.agent_signal;
  const decisionJourney = data.model_lineage?.decision_journey;
  const category = data.model_lineage?.category;
  const catKey = category?.category_key ?? data.category_key ?? "GENERAL_CONSUMER_PRODUCT";
  const catName = CATEGORY_LABELS[catKey]?.[locale] ?? catKey;
  const modelFam =
    MODEL_LABELS[data.model_lineage?.model_family ?? ""]?.[locale] ??
    data.model_lineage?.model_family ??
    "—";
  const intervalLbl =
    UNCERTAINTY_LABELS[uncertainty?.interval_type ?? ""]?.[locale] ??
    uncertainty?.interval_type ??
    "—";
  const compList =
    (uncertainty?.components ?? [])
      .map(c => UNCERTAINTY_LABELS[c]?.[locale] ?? c)
      .join(locale === "zh" ? "；" : "; ") || "—";
  const stageList =
    (decisionJourney?.stages ?? [])
      .map(st => funnelCopy(data, st, locale).label)
      .join(locale === "zh" ? "、" : " → ") || "—";
  const observedSourcesCount = (calibration?.sources ?? []).filter(s => s.observed).length;

  return (
    <div className="space-y-6">
      <div>
        <div className="eyebrow mb-1">
          {locale === "en" ? "Empirical Provenance & Model Lineage" : locale === "th" ? "แหล่งที่มาของข้อมูลและภาคผนวกระเบียบวิธีวิจัย" : "数据血缘与方法论附录"}
        </div>
        <h2 className="text-base font-semibold text-white tracking-tight">
          {locale === "en"
            ? "Calibration Scope, Econometric Specification & Methodological Limitations"
            : locale === "th"
              ? "ขอบเขตการปรับเทียบ สมการเศรษฐมิติ และข้อจำกัดของแบบจำลอง"
              : "校准范围、计量模型规格与方法局限披露"}
        </h2>
      </div>

      <Card>
        <div className="space-y-4 text-xs text-neutral-300 font-light leading-relaxed">
          <p>
            <strong className="text-white font-semibold">
              {locale === "en"
                ? "1. Demographic Calibration & Empirical Validation Scope:"
                : locale === "th"
                  ? "1. ขอบเขตการปรับเทียบข้อมูลประชากรและความตรงเชิงประจักษ์:"
                  : "1. 人口数据校准与实证验证范围："}
            </strong>{" "}
            {calibrationLabel(locale, calibration?.status ?? data.calibration_status, data.country_code, calibration?.calibration_scope ?? data.calibration_scope)}.{" "}
            {calibrationClaimText(locale, calibration?.claim)}
            <span className="block mt-1 text-amber-300/90 font-normal">
              {locale === "en"
                ? "Orthogonal Validation Disclosure: Choice utility coefficients and behavioral traits represent localized expert priors (unvalidated_against_local_transactions); empirical DCE or trial holdout validation is advised prior to deployment."
                : locale === "th"
                  ? "คำชี้แจงการตรวจสอบความตรง: สัมประสิทธิ์อรรถประโยชน์การเลือกและคุณลักษณะเชิงพฤติกรรมเป็นพารามิเตอร์ผู้เชี่ยวชาญเฉพาะพื้นที่ซึ่งยังไม่ได้สอบเทียบกับข้อมูลธุรกรรมจริงระดับจุลภาค แนะนำให้ทำซ้ำด้วยการทดลองภาคสนาม"
                  : "正交实证声明：选择效用系数与行为特征属于基于当地特征设定的本地化专家先验（尚未经本地私有微观交易流水直接拟合），正式决策前建议结合受控实验或试销回测。"}
            </span>
          </p>
          <p>
            <strong className="text-white font-semibold">
              {locale === "en" ? "2. Discrete-Choice Econometric Core:" : locale === "th" ? "2. สมการเศรษฐมิติการเลือกของผู้บริโภค:" : "2. 离散选择计量模型："}
            </strong>{" "}
            {modelFam}.{" "}
            {locale === "en"
              ? "Agents evaluate utility across the focal option, competitor alternatives, and an explicit no-purchase outside option; free-text LLM completions are never averaged into market share."
              : locale === "th"
                ? "ตัวแทนผู้บริโภคประเมินอรรถประโยชน์เปรียบเทียบระหว่างทางเลือกเป้าหมาย คู่แข่ง และทางเลือกไม่ซื้อ (Outside Option) โดยไม่นำข้อความตอบกลับจาก LLM มาเฉลี่ยเป็นส่วนแบ่งตลาด"
                : "模型要求合成个体在被测标的、竞品集与显式“不购买/不到店”外部项之间进行随机效用选择；大语言模型文本绝不被直接平均折算为市场份额。"}
          </p>
          <p>
            <strong className="text-white font-semibold">
              {locale === "en" ? "3. Multi-Stage Decision Journey:" : locale === "th" ? "3. ลำดับขั้นการตัดสินใจหลายระยะ:" : "3. 多阶段消费决策流水线："}
            </strong>{" "}
            {locale === "en"
              ? `Parameterized with ${decisionJourney?.consumer_parameter_count ?? "—"} consumer covariates and ${decisionJourney?.advanced_choice_parameter_count ?? "—"} choice parameters across: ${stageList}.`
              : locale === "th"
                ? `กำหนดพารามิเตอร์ผู้บริโภค ${decisionJourney?.consumer_parameter_count ?? "—"} รายการ และพารามิเตอร์การเลือก ${decisionJourney?.advanced_choice_parameter_count ?? "—"} รายการ ผ่านขั้นตอน: ${stageList}`
                : `共纳入 ${decisionJourney?.consumer_parameter_count ?? "—"} 项消费者协变量与 ${decisionJourney?.advanced_choice_parameter_count ?? "—"} 项选择参数，依次推演：${stageList}。`}
          </p>
          <p>
            <strong className="text-white font-semibold">
              {locale === "en" ? "4. Interval Estimation & Uncertainty:" : locale === "th" ? "4. การประมาณค่าช่วงความไม่แน่นอน:" : "4. 结果区间与不确定性来源："}
            </strong>{" "}
            {intervalLbl}.{" "}
            {locale === "en" ? `Incorporated components: ${compList}.` : locale === "th" ? `องค์ประกอบความไม่แน่นอนที่รวมแล้ว: ${compList}` : `已纳入不确定性分量：${compList}。`}
          </p>
          <p>
            <strong className="text-white font-semibold">
              {locale === "en" ? "5. Bounded Qualitative LLM Signal:" : locale === "th" ? "5. สัญญาณเสริมเชิงคุณภาพจาก LLM:" : "5. 受限大语言模型辅助信号："}
            </strong>{" "}
            {locale === "en"
              ? `Status: ${statusLabel(agentSignal?.status ?? "not_used", locale)} · Effective quantitative weight: ${formatPercent(agentSignal?.effective_weight ?? 0)} · Completed representative agents: ${agentSignal?.sample_size ?? 0}.`
              : locale === "th"
                ? `สถานะ: ${statusLabel(agentSignal?.status ?? "not_used", locale)} · น้ำหนักต่อผลเชิงปริมาณ: ${formatPercent(agentSignal?.effective_weight ?? 0)} · จำนวนตัวอย่างตัวแทน: ${agentSignal?.sample_size ?? 0} ราย`
                : `运行状态：“${statusLabel(agentSignal?.status ?? "not_used", locale)}”，定量有效权重 ${formatPercent(agentSignal?.effective_weight ?? 0)}，完成代表样本 ${agentSignal?.sample_size ?? 0} 个。`}
          </p>
          <p>
            <strong className="text-white font-semibold">
              {locale === "en" ? "6. Category Eligibility Stratum:" : locale === "th" ? "6. การคัดกรองประชากรในหมวดหมู่:" : "6. 品类合格人群筛选："}
            </strong>{" "}
            {catName} ({formatPercent(category?.eligible_population_share ?? 1)}{" "}
            {locale === "en" ? "of total synthetic cohort" : locale === "th" ? "ของประชากรสังเคราะห์ทั้งหมด" : "占全部合成人口"}
            ) · {trData(category?.eligibility_status, locale) || "—"}.
          </p>
          <p>
            <strong className="text-white font-semibold">
              {locale === "en" ? "7. Reproducibility & Traceability:" : locale === "th" ? "7. ความสามารถในการตรวจสอบย้อนกลับ:" : "7. 可复现数据追溯："}
            </strong>{" "}
            {locale === "en"
              ? `${observedSourcesCount} verified public macro datasets linked · Run ID `
              : locale === "th"
                ? `เชื่อมโยงชุดข้อมูลสถิติสาธารณะที่ยืนยันแล้ว ${observedSourcesCount} รายการ · รหัสการรัน `
                : `已关联 ${observedSourcesCount} 个官方公开观测数据源 · 本次运行唯一编号 `}
            <code className="text-white font-mono bg-neutral-900 px-1 py-0.5 rounded">{data.run_id}</code>.
          </p>
          {(data.warnings || []).map((warning, index) => (
            <div key={index} className="p-3 rounded-lg bg-black/40 border border-neutral-900">
              <p className="text-neutral-300">
                <strong className="text-white">
                  {locale === "en" ? `Limitation ${index + 1}: ` : locale === "th" ? `ข้อจำกัดที่ ${index + 1}: ` : `方法限制 ${index + 1}：`}
                </strong>
                {translateWarning(warning, locale)}
              </p>
              <span className="inline-block mt-2 text-[10px] px-2 py-0.5 rounded-full bg-amber-300/10 text-amber-200">
                {locale === "en" ? "Basis: " : locale === "th" ? "สาเหตุ: " : "成因："}
                {translateLimitationReason(warning, locale)}
              </span>
            </div>
          ))}
        </div>
      </Card>

      <div>
        <div className="eyebrow mb-1">
          {locale === "en" ? "Evidence-Graded Output Summary" : locale === "th" ? "สรุปผลลัพธ์แยกตามระดับหลักฐาน" : "证据分级估计汇总"}
        </div>
        <h3 className="text-sm font-semibold text-white">
          {locale === "en"
            ? "Conservative Estimates & Explicit Epistemic Grades"
            : locale === "th"
              ? "ค่าประมาณเชิงอนุรักษ์และระดับความน่าเชื่อถือของหลักฐาน (B / C / D)"
              : "各核心维度证据等级与使用边界（B / C / D 级）"}
        </h3>
      </div>
      <div className="grid md:grid-cols-2 gap-3">
        {(data.evidence_estimates || []).map(item => (
          <Card key={item.topic}>
            <div className="flex items-center justify-between gap-3">
              <strong className="text-xs text-white">{trData(item.topic, locale)}</strong>
              <span className={cn(
                "text-[10px] px-2 py-1 rounded-full",
                item.grade === "B" ? "bg-emerald-400/10 text-emerald-200" :
                item.grade === "C" ? "bg-blue-400/10 text-blue-200" :
                "bg-amber-300/10 text-amber-200"
              )}>
                {locale === "en" ? `Evidence Grade ${item.grade}` : locale === "th" ? `หลักฐานระดับ ${item.grade}` : `证据等级 ${item.grade}`}
              </span>
            </div>
            <p className="text-sm text-white mt-3">{trData(item.result, locale)}</p>
            <p className="text-[10px] text-neutral-500 mt-2">
              {locale === "en" ? "Basis: " : locale === "th" ? "ฐานการคำนวณ: " : "计算依据："}
              {trData(item.basis, locale)}
            </p>
            <p className="text-[10px] text-amber-100/70 mt-1">
              {locale === "en" ? "Boundary: " : locale === "th" ? "ข้อจำกัด: " : "实证边界："}
              {trData(item.limitation, locale)}
            </p>
          </Card>
        ))}
      </div>
      <p className="text-[10px] text-neutral-500 leading-relaxed">
        {locale === "en"
          ? "Epistemic Grading Rubric: Grade B denotes traceable official statistics (Thailand NSO) or verified public retail offer panels; Grade C denotes macro-calibrated populations paired with unvalidated behavioral choice priors; Grade D denotes disclosed structural priors for directional counterfactual stress-testing."
          : locale === "th"
            ? "เกณฑ์ระดับหลักฐาน: ระดับ B หมายถึงสถิติทางการที่ตรวจสอบย้อนกลับได้ (NSO) หรือข้อมูลราคาขายปลีกสาธารณะ ระดับ C หมายถึงโครงสร้างประชากรปรับเทียบแล้วแต่ใช้พารามิเตอร์พฤติกรรมตั้งต้น และระดับ D หมายถึงสมมติฐานโครงสร้างสำหรับการทดสอบสถานการณ์จำลองเชิงทิศทาง"
            : "证据分级准则：B 级表示具备可追溯官方汇总统计（NSO）或公开商品报价面板支撑；C 级表示宏观人口分布已校准、核心选择系数仍处待验证阶段；D 级表示用于反事实方向比较与压力测试的显式结构先验。"}
      </p>

      {!!data.evidence_acquisition?.collectors?.length && (
        <>
          <div>
            <div className="eyebrow mb-1">
              {locale === "en" ? "Module Acquisition Status" : locale === "th" ? "สถานะการดึงข้อมูลรายโมดูล" : "独立证据源状态"}
            </div>
            <h3 className="text-sm font-semibold text-white">
              {locale === "en"
                ? "Independent Data Collectors & Fail-Open Fallbacks"
                : locale === "th"
                  ? "สถานะการทำงานของตัวรวบรวมข้อมูลและกลไกสำรอง"
                  : "各独立数据源状态与保守回退记录"}
            </h3>
          </div>
          <div className="grid md:grid-cols-2 gap-3">
            {data.evidence_acquisition.collectors.map(item => (
              <Card key={item.collector}>
                <div className="flex items-start justify-between gap-3">
                  <strong className="text-xs text-white">
                    {COLLECTOR_LABELS[item.collector]?.[locale] ?? item.collector}
                  </strong>
                  <span className={cn(
                    "text-[10px] px-2 py-1 rounded-full shrink-0",
                    item.status === "succeeded"
                      ? "bg-emerald-400/10 text-emerald-200"
                      : item.status === "not_applicable"
                        ? "bg-neutral-700/50 text-neutral-300"
                        : "bg-amber-300/10 text-amber-200"
                  )}>
                    {statusLabel(item.status, locale)}
                  </span>
                </div>
                <p className="text-[10px] text-neutral-500 mt-3">
                  {locale === "en"
                    ? `${item.result_count} records linked`
                    : locale === "th"
                      ? `เชื่อมโยงข้อมูล ${item.result_count} รายการ`
                      : `已关联 ${item.result_count} 条记录`}
                  {item.fallback_result
                    ? locale === "en"
                      ? `; fallback applied: ${FALLBACK_LABELS[item.fallback_result]?.en ?? item.fallback_result}`
                      : locale === "th"
                        ? ` · ใช้ค่าสำรอง: ${FALLBACK_LABELS[item.fallback_result]?.th ?? item.fallback_result}`
                        : `；缺省时采用“${FALLBACK_LABELS[item.fallback_result]?.zh ?? item.fallback_result}”`
                    : ""}
                </p>
              </Card>
            ))}
          </div>
        </>
      )}
    </div>
  );
}

function InsightCard({ title, content, tagClass }: { title: string; content: string; tagClass?: string }) {
  return (
    <Card>
      <div className="eyebrow mb-1">{title}</div>
      <p className="text-xs text-neutral-200 font-light leading-relaxed">{content}</p>
      {tagClass && <span className={cn("tag-label mt-2 inline-block", tagClass)}>●</span>}
    </Card>
  );
}
