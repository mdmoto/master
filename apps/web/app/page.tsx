"use client";

import Link from "next/link";
import {
  ArrowRight,
  BarChart3,
  Check,
  Database,
  GitCompareArrows,
  KeyRound,
  ShieldCheck,
} from "lucide-react";
import { BrandMark } from "@/components/brand-mark";
import { STUDY_TYPE_META } from "@/lib/product-catalog";

const WORKFLOW = [
  {
    icon: Database,
    title: "1. 录入研究设计与先验假设",
    text: "输入泰国目标产品或线下业态参数，系统自动匹配泰国国家统计局（NSO）77 府人口与家庭收入分层分布。",
  },
  {
    icon: KeyRound,
    title: "2. 校验研究者 AI API Key（BYOK）",
    text: "本学术原型不设商业收费或充值体系；运行推理前须由研究者自行填入 Gemini API Key，确保算力透明隔离。",
  },
  {
    icon: BarChart3,
    title: "3. 离散选择推演与结构化报告",
    text: "基于 MNL 效用模型与蒙特卡洛抽样计算 P10–P90 预测区间、价格弹性曲线与可追溯仿真血缘。",
  },
];

const RESEARCH_SCALES = [
  {
    name: "Baseline Pilot",
    zh: "方向预检 (100 合成样本)",
    rounds: "40 轮蒙特卡洛",
    desc: "用于快速验证输入 Schema 与基础效用方向。",
  },
  {
    name: "Standard Cohort",
    zh: "标准分层 (5,000 合成样本)",
    rounds: "80 轮蒙特卡洛",
    desc: "用于单品价格弹性测试与多情景对照实验。",
  },
  {
    name: "Decision Cohort",
    zh: "进阶样本 (20,000 合成样本)",
    rounds: "140 轮蒙特卡洛",
    desc: "用于多竞品替代率分析与细分人群敏感度对比。",
  },
  {
    name: "Full Macro Twin",
    zh: "全量孪生 (300,000 合成样本)",
    rounds: "220 轮蒙特卡洛",
    desc: "用于全泰 77 府宏观加权基准与完整学术实验输出。",
  },
];

export default function HomePage() {
  return (
    <div className="relative w-full min-h-screen bg-black overflow-x-hidden">
      <div className="w-full min-h-screen flex flex-col bg-base">
        <header className="max-w-7xl mx-auto px-5 sm:px-8 h-20 w-full flex items-center justify-between border-b border-blue-400/10">
          <Link href="/" className="flex items-center">
            <BrandMark full priority />
          </Link>
          <nav className="flex items-center gap-2 sm:gap-3">
            <Link href="/methodology" className="btn-cmai-ghost">
              方法论与数据口径
            </Link>
            <Link href="/demo/pet-water" className="btn-cmai-secondary">
              基线案例演示
            </Link>
            <Link
              href="/studies/new?type=PRODUCT_VALIDATION"
              className="btn-cmai-primary"
            >
              启动仿真实验
            </Link>
          </nav>
        </header>

        <main className="flex-grow">
          <section className="hero-grid max-w-7xl mx-auto px-5 sm:px-8 pt-16 sm:pt-24 pb-20">
            <div className="max-w-4xl">
              <span className="eyebrow text-blue-300">
                Master&apos;s Thesis Research Prototype · Thailand Only (NSO)
              </span>
              <h1 className="text-4xl sm:text-6xl font-semibold tracking-tight leading-[1.08] text-white mt-5">
                泰国数字市场孪生与
                <br />
                离散选择仿真研究系统
              </h1>
              <p className="text-base sm:text-lg text-neutral-400 leading-relaxed max-w-2xl mt-6">
                硕士学位入学课题研究原型。基于泰国国家统计局（NSO）77 府官方宏观人口与收入分位数据，构建 30 万合成消费人群，结合多项式离散选择模型（MNL）、蒙特卡洛区间估计与研究者自备 AI API Key（BYOK）弱信号推理，开展可复现的市场决策仿真实验。
              </p>
              <div className="flex flex-wrap gap-3 mt-8">
                <Link href="/demo/pet-water" className="btn-cmai-primary">
                  查看泰国基线实验报告 <ArrowRight size={14} />
                </Link>
                <Link href="/studies/new?type=PRODUCT_VALIDATION" className="btn-cmai-secondary">
                  新建仿真实验（需填 AI API Key）
                </Link>
                <Link href="/methodology" className="btn-cmai-ghost">
                  阅读模型方法论
                </Link>
              </div>
              <div className="flex flex-wrap gap-x-6 gap-y-2 mt-8 text-xs text-neutral-500">
                <span className="flex items-center gap-1.5">
                  <Check size={13} /> 仅面向泰国 77 府（NSO 宏观校准）
                </span>
                <span className="flex items-center gap-1.5">
                  <Check size={13} /> 非盈利学术原型（无商业收费与充值体系）
                </span>
                <span className="flex items-center gap-1.5">
                  <Check size={13} /> 强制 BYOK：需自备 Gemini API Key 运行实验
                </span>
                <span className="flex items-center gap-1.5">
                  <Check size={13} /> 显式区分宏观校准范围与未拟合先验边界
                </span>
              </div>
            </div>
          </section>

          <section className="border-y border-neutral-900 bg-[#0d0d0d]">
            <div className="max-w-7xl mx-auto px-5 sm:px-8 py-12 grid grid-cols-2 lg:grid-cols-4 gap-6">
              <Metric
                value="77 府"
                label="泰国全境 NSO 人口结构与收入分位覆盖"
              />
              <Metric
                value="300,000"
                label="合成数字孪生体基准人口池"
              />
              <Metric
                value="MNL + MC"
                label="多项式 Logit 效用模型与 P10–P90 区间估计"
              />
              <Metric
                value="BYOK"
                label="纯学术开放架构，强制自备 AI API Key 准入"
              />
            </div>
          </section>

          <section className="max-w-7xl mx-auto px-5 sm:px-8 py-20">
            <div className="max-w-2xl mb-10">
              <span className="eyebrow">实验流程</span>
              <h2 className="text-3xl font-semibold text-white mt-3">
                三步完成可追溯的泰国市场仿真实验
              </h2>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {WORKFLOW.map((item, index) => (
                <div key={item.title} className="cmai-card p-6">
                  <div className="flex items-center justify-between">
                    <item.icon size={20} className="text-neutral-300" />
                    <span className="text-xs font-mono text-neutral-600">
                      0{index + 1}
                    </span>
                  </div>
                  <h3 className="text-base font-semibold text-white mt-8">
                    {item.title}
                  </h3>
                  <p className="text-sm text-neutral-400 leading-relaxed mt-2">
                    {item.text}
                  </p>
                </div>
              ))}
            </div>
          </section>

          <section className="max-w-7xl mx-auto px-5 sm:px-8 pb-20">
            <div className="max-w-2xl mb-10">
              <span className="eyebrow">课题场景</span>
              <h2 className="text-3xl font-semibold text-white mt-3">
                6 类泰国消费与商业实验场景
              </h2>
              <p className="text-sm text-neutral-400 mt-3">
                覆盖新品验证、定价弹性、线下门店、商圈选址、广告素材测试与经营情景推演。
              </p>
            </div>
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {Object.entries(STUDY_TYPE_META).map(([key, item]) => (
                <Link
                  key={key}
                  href={`/studies/new?type=${key}`}
                  className="cmai-card p-5 group"
                >
                  <div className="flex items-start justify-between">
                    <span className="text-2xl">{item.icon}</span>
                    <ArrowRight
                      size={15}
                      className="text-neutral-600 group-hover:text-blue-300 transition-colors"
                    />
                  </div>
                  <h3 className="text-sm font-semibold text-white mt-5">
                    {item.label}
                  </h3>
                  <p className="text-xs text-neutral-400 leading-relaxed mt-2">
                    {item.desc}
                  </p>
                </Link>
              ))}
            </div>
          </section>

          <section className="border-y border-neutral-900 bg-[#0d0d0d]">
            <div className="max-w-7xl mx-auto px-5 sm:px-8 py-20">
              <div className="max-w-2xl mb-10">
                <span className="eyebrow">实验算力规模与准入说明</span>
                <h2 className="text-3xl font-semibold text-white mt-3">
                  学术免费 · 自备 AI API Key（BYOK）准入机制
                </h2>
                <p className="text-sm text-neutral-400 mt-3">
                  本项目已移除全部商业计费与积分体系。研究者可在下方 4 种样本规模中自由切换，仅需在提交实验前填入有效的 Gemini API Key 即可启动推演。
                </p>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-4">
                {RESEARCH_SCALES.map(scale => (
                  <div key={scale.name} className="cmai-card p-6">
                    <span className="eyebrow">{scale.name}</span>
                    <div className="text-lg font-semibold text-white mt-3">
                      {scale.zh}
                    </div>
                    <p className="text-xs font-mono text-blue-300 mt-1">
                      {scale.rounds} · 学术免费 (BYOK)
                    </p>
                    <p className="text-xs text-neutral-400 leading-relaxed mt-4">
                      {scale.desc}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </section>

          <section className="max-w-7xl mx-auto px-5 sm:px-8 py-20">
            <div className="cmai-card p-7 sm:p-10 grid grid-cols-1 lg:grid-cols-2 gap-10">
              <div>
                <ShieldCheck size={24} className="text-neutral-300" />
                <h2 className="text-2xl font-semibold text-white mt-5">
                  方法论边界与实证声明
                </h2>
                <p className="text-sm text-neutral-400 leading-relaxed mt-3">
                  系统严格区分官方宏观人口校准与局部专家先验假设，防止将未拟合的先验系数误作真实交易流水结论。
                </p>
              </div>
              <div className="space-y-3 text-sm text-neutral-300">
                {[
                  "人口与收入：同步泰国国家统计局（NSO）77 府公开宏观与收入分位统计",
                  "离散选择建模：对焦点方案、竞品与不购买选项进行 MNL 效用博弈计算",
                  "LLM 弱信号隔离：大语言模型仅提供受限结构化弱信号，不直接替代数值估计",
                  "可复现血缘：每份报告均附带 study_id、版本快照与校准/验证双层范围声明",
                ].map(item => (
                  <div
                    key={item}
                    className="flex items-start gap-2 border-b border-neutral-900 pb-3"
                  >
                    <Check
                      size={14}
                      className="mt-0.5 text-emerald-400 shrink-0"
                    />
                    <span>{item}</span>
                  </div>
                ))}
              </div>
            </div>
          </section>
        </main>

        <footer className="border-t border-neutral-900">
          <div className="max-w-7xl mx-auto px-5 sm:px-8 py-8 flex flex-col sm:flex-row justify-between items-center gap-4 text-xs text-neutral-500">
            <div className="flex items-center gap-3">
              <span>Thailand Digital Market Twin · Master&apos;s Thesis Research Prototype</span>
            </div>
            <div className="flex gap-4">
              <Link href="/methodology">方法论</Link>
              <Link href="/demo/pet-water">基线演示</Link>
              <Link href="/studies/new">启动实验</Link>
            </div>
          </div>
        </footer>
      </div>
    </div>
  );
}

function Metric({ value, label }: { value: string; label: string }) {
  return (
    <div>
      <div className="text-2xl sm:text-3xl font-semibold text-white">
        {value}
      </div>
      <div className="text-xs text-neutral-500 mt-2">{label}</div>
    </div>
  );
}
