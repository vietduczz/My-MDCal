import { useMemo, useState } from 'react';
import {
  AlertOctagon,
  BookOpen,
  Calculator,
  GraduationCap,
  Layers,
  Syringe,
  Target,
} from 'lucide-react';
import { TopicQuizTab } from '../../components/quiz/TopicQuizTab';
import { evaluateBreastSystemicPlan } from './calculations';
import { INITIAL_BREAST_SYSTEMIC_FORM } from './constants';
import { EarlyDecisionTab } from './components/EarlyDecisionTab';
import { MetastaticDecisionTab } from './components/MetastaticDecisionTab';
import { PlannerCalculatorTab } from './components/PlannerCalculatorTab';
import { RegimenLibrarySafetyTab } from './components/RegimenLibrarySafetyTab';
import type { BreastSystemicFormState, BreastSystemicTabId } from './types';

interface TabDef {
  id: BreastSystemicTabId;
  label: string;
  mobileLabel: string;
  icon: typeof Calculator;
}

const TABS: TabDef[] = [
  {
    id: 'calculator',
    label: 'Tư Vấn & Tính Liều',
    mobileLabel: 'Tính liều',
    icon: Calculator,
  },
  {
    id: 'early_decision',
    label: 'GĐ 0 & Sớm (M0)',
    mobileLabel: 'GĐ Sớm',
    icon: Layers,
  },
  {
    id: 'metastatic_decision',
    label: 'Di Căn (GĐ IV)',
    mobileLabel: 'Di căn',
    icon: Target,
  },
  {
    id: 'regimen_library',
    label: 'Thư Viện & An Toàn',
    mobileLabel: 'Thư viện',
    icon: BookOpen,
  },
  {
    id: 'quiz',
    label: 'Ôn Tập (10 Câu)',
    mobileLabel: 'Ôn tập',
    icon: GraduationCap,
  },
];

export function BreastSystemicTherapyModule() {
  const [activeTab, setActiveTab] = useState<BreastSystemicTabId>('calculator');
  const [form, setForm] = useState<BreastSystemicFormState>(
    INITIAL_BREAST_SYSTEMIC_FORM
  );

  const planResult = useMemo(() => evaluateBreastSystemicPlan(form), [form]);

  const handleReset = () => {
    setForm(INITIAL_BREAST_SYSTEMIC_FORM);
  };

  return (
    <div className="space-y-5 pb-20 sm:pb-8">
      {/* Executive Clinical Header Card */}
      <section className="relative overflow-hidden rounded-3xl border border-slate-200/90 bg-white shadow-sm dark:border-slate-800 dark:bg-slate-900/95">
        {/* Top Accent Gradient Bar */}
        <div
          aria-hidden="true"
          className="h-1.5 w-full bg-gradient-to-r from-violet-600 via-fuchsia-500 to-indigo-500 dark:from-violet-500 dark:via-fuchsia-400 dark:to-indigo-400"
        />
        {/* Subtle Corner Ambient Glow */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-24 -right-24 h-56 w-56 rounded-full bg-violet-500/8 blur-3xl dark:bg-violet-500/12"
        />

        <div className="relative p-4 sm:p-6">
          <div className="flex flex-wrap items-start gap-3.5 sm:gap-4">
            <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br from-violet-600 to-indigo-600 text-white shadow-md shadow-violet-600/25 ring-4 ring-violet-100 dark:from-violet-500 dark:to-indigo-500 dark:ring-violet-500/20">
              <Syringe className="h-6 w-6" />
            </div>

            <div className="min-w-0 flex-1">
              <div className="flex flex-wrap items-center gap-2">
                <span className="inline-flex items-center rounded-full bg-violet-600 px-2.5 py-0.5 text-[11px] font-bold tracking-wide text-white shadow-2xs dark:bg-violet-500">
                  Hóa trị · Toàn thân
                </span>
                <span className="inline-flex items-center rounded-full border border-slate-200 bg-slate-50 px-2.5 py-0.5 text-[11px] font-semibold text-slate-700 dark:border-slate-700 dark:bg-slate-800/90 dark:text-slate-200">
                  NCCN v2.2026 (27/02/2026) &amp; QĐ 3128/QĐ-BYT
                </span>
              </div>

              <h1 className="mt-2 text-xl font-black tracking-tight text-slate-900 sm:text-2xl dark:text-slate-50">
                Điều trị Toàn thân Ung thư vú
              </h1>

              <p className="mt-1.5 max-w-4xl text-xs leading-relaxed text-slate-600 sm:text-sm dark:text-slate-300">
                Nhập thông số bệnh nhân → tự động tính{' '}
                <strong className="font-semibold text-slate-900 dark:text-slate-100">
                  BSA Mosteller
                </strong>
                ,{' '}
                <strong className="font-semibold text-slate-900 dark:text-slate-100">
                  CrCl Cockcroft–Gault
                </strong>
                ,{' '}
                <strong className="font-semibold text-slate-900 dark:text-slate-100">
                  Carboplatin Calvert
                </strong>{' '}
                (trần CrCl 125), xuất phác đồ khuyến cáo tách từng dòng rõ ràng kèm liều chính xác của từng thuốc.
              </p>
            </div>
          </div>

          {/* Always-Visible Clinical Guardrail Strip */}
          <div className="mt-4 flex items-start gap-3 rounded-2xl border border-rose-200/90 border-l-4 border-l-rose-600 bg-rose-50/75 px-4 py-3 text-xs leading-relaxed text-rose-950 dark:border-rose-500/30 dark:border-l-rose-400 dark:bg-rose-950/45 dark:text-rose-100">
            <div className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-lg bg-rose-100 text-rose-600 dark:bg-rose-500/20 dark:text-rose-300">
              <AlertOctagon className="h-4 w-4" />
            </div>
            <p className="font-medium">
              <strong className="font-extrabold text-rose-900 dark:text-rose-200">
                Nguyên tắc An toàn Cứng:
              </strong>{' '}
              CẤM dùng đồng thời Anthracycline + Trastuzumab/Pertuzumab (LVEF mỗi 3 tháng) ·
              CẤM AI đơn trị ở Nam giới (BINV-J) · Thai kỳ cấm hóa trị Quý 1, ngừng sau tuần 35 và CẤM tuyệt đối kháng HER2/Nội tiết/Đích/ADC/Miễn dịch ·
              Không dùng T-DXd khi có ILD đang hoạt động · Trần CrCl Calvert = 125 mL/phút.
            </p>
          </div>
        </div>
      </section>

      {/* Desktop / Tablet Segmented 5-Tab Bar */}
      <nav
        aria-label="Điều hướng 5 mục Điều trị toàn thân Ung thư vú"
        className="hidden gap-1.5 rounded-2xl border border-slate-200/90 bg-slate-100/85 p-1.5 shadow-inner sm:grid sm:grid-cols-5 dark:border-slate-800 dark:bg-slate-900/95"
      >
        {TABS.map((tab) => {
          const Icon = tab.icon;
          const isActive = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              type="button"
              onClick={() => setActiveTab(tab.id)}
              className={`flex items-center justify-center gap-1.5 rounded-xl px-3 py-2.5 text-xs font-bold transition-all duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-500/40 ${
                isActive
                  ? 'bg-violet-600 text-white shadow-sm shadow-violet-600/25 ring-1 ring-violet-500/20 dark:bg-violet-500 dark:text-white'
                  : 'text-slate-600 hover:bg-white/90 hover:text-slate-900 hover:shadow-2xs dark:text-slate-300 dark:hover:bg-slate-800/90 dark:hover:text-white'
              }`}
            >
              <Icon className="h-4 w-4 shrink-0" />
              <span className="truncate">{tab.label}</span>
            </button>
          );
        })}
      </nav>

      {/* Active Tab View with Subtle Entrance Animation */}
      <div key={activeTab} className="animate-clinical-fade">
        {activeTab === 'calculator' && (
          <PlannerCalculatorTab
            form={form}
            setForm={setForm}
            result={planResult}
            onReset={handleReset}
          />
        )}
        {activeTab === 'early_decision' && <EarlyDecisionTab />}
        {activeTab === 'metastatic_decision' && <MetastaticDecisionTab />}
        {activeTab === 'regimen_library' && (
          <RegimenLibrarySafetyTab metrics={planResult.metrics} />
        )}
        {activeTab === 'quiz' && (
          <TopicQuizTab
            topicId="breast-systemic-therapy"
            topicTitle="Điều trị Toàn thân Ung thư vú"
            accent="purple"
          />
        )}
      </div>

      {/* Mobile Sticky Bottom 5-Tab Bar (< sm) */}
      <nav
        aria-label="Điều hướng nhanh 5 mục Điều trị toàn thân Ung thư vú"
        className="fixed inset-x-0 bottom-0 z-30 border-t border-slate-200/90 bg-white/95 px-1.5 pt-1.5 pb-[calc(env(safe-area-inset-bottom)+0.35rem)] shadow-lg backdrop-blur-md sm:hidden dark:border-slate-800 dark:bg-slate-950/95"
      >
        <div className="grid grid-cols-5 gap-1">
          {TABS.map((tab) => {
            const Icon = tab.icon;
            const isActive = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => {
                  setActiveTab(tab.id);
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                }}
                className={`flex flex-col items-center justify-center gap-0.5 rounded-xl py-1.5 text-[10px] font-bold transition-all duration-150 ${
                  isActive
                    ? 'bg-violet-600 text-white shadow-xs dark:bg-violet-500'
                    : 'text-slate-600 hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-slate-800/80'
                }`}
              >
                <Icon className="h-4 w-4" />
                <span className="max-w-full truncate px-0.5">{tab.mobileLabel}</span>
              </button>
            );
          })}
        </div>
      </nav>
    </div>
  );
}

export default BreastSystemicTherapyModule;
