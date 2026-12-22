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
    <div className="space-y-5 pb-20 sm:pb-6">
      {/* Header Banner */}
      <section className="rounded-3xl border border-violet-200/90 bg-gradient-to-br from-violet-50 via-white to-fuchsia-50/70 p-4 shadow-xs sm:p-6 dark:border-violet-500/30 dark:from-violet-950/50 dark:via-slate-900 dark:to-slate-950">
        <div className="flex flex-wrap items-start justify-between gap-3">
          <div className="flex items-start gap-3">
            <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-violet-600 text-white shadow-sm shadow-violet-600/30 dark:bg-violet-500">
              <Syringe className="h-6 w-6" />
            </div>
            <div>
              <div className="flex flex-wrap items-center gap-2">
                <span className="inline-flex rounded-full bg-violet-600 px-2.5 py-0.5 text-[11px] font-bold text-white dark:bg-violet-500">
                  Hóa trị · Toàn thân
                </span>
                <span className="inline-flex rounded-full border border-violet-300/80 bg-white/80 px-2.5 py-0.5 text-[11px] font-bold text-violet-800 dark:border-violet-500/35 dark:bg-slate-900/70 dark:text-violet-200">
                  NCCN v2.2026 (27/02/2026) &amp; QĐ 3128/QĐ-BYT
                </span>
              </div>
              <h1 className="mt-1.5 text-xl font-black tracking-tight text-slate-900 sm:text-2xl dark:text-slate-50">
                Điều trị Toàn thân Ung thư vú
              </h1>
              <p className="mt-1 text-xs leading-relaxed text-slate-600 sm:text-sm dark:text-slate-300">
                Nhập thông số bệnh nhân → tự động tính <strong>BSA Mosteller</strong>,{' '}
                <strong>CrCl Cockcroft–Gault</strong>, <strong>Carboplatin Calvert</strong> (trần CrCl 125),
                xuất phác đồ khuyến cáo tách từng dòng rõ ràng kèm liều chính xác của từng thuốc.
              </p>
            </div>
          </div>
        </div>

        {/* Always-Visible Red Safety Strip */}
        <div className="mt-4 flex items-start gap-2.5 rounded-2xl border border-rose-300/90 bg-rose-50/90 px-3.5 py-2.5 text-xs font-semibold leading-relaxed text-rose-950 dark:border-rose-500/40 dark:bg-rose-950/60 dark:text-rose-100">
          <AlertOctagon className="mt-0.5 h-4 w-4 shrink-0 text-rose-600 dark:text-rose-400" />
          <span>
            <strong>Nguyên tắc An toàn Cứng:</strong> CẤM dùng đồng thời Anthracycline + Trastuzumab/Pertuzumab (LVEF mỗi 3 tháng) ·
            CẤM AI đơn trị ở Nam giới (BINV-J) · Thai kỳ cấm hóa trị Quý 1, ngừng sau tuần 35 và CẤM tuyệt đối kháng HER2/Nội tiết/Đích/ADC/Miễn dịch ·
            Không dùng T-DXd khi có ILD đang hoạt động · Trần CrCl Calvert = 125 mL/phút.
          </span>
        </div>
      </section>

      {/* Desktop / Tablet 5-Tab Bar */}
      <nav
        aria-label="Điều hướng 5 mục Điều trị toàn thân Ung thư vú"
        className="hidden gap-1.5 rounded-2xl border border-slate-200 bg-slate-100/90 p-1.5 sm:grid sm:grid-cols-5 dark:border-slate-800 dark:bg-slate-900/90"
      >
        {TABS.map((tab) => {
          const Icon = tab.icon;
          const isActive = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              type="button"
              onClick={() => setActiveTab(tab.id)}
              className={`flex items-center justify-center gap-1.5 rounded-xl px-2.5 py-2.5 text-xs font-bold transition ${
                isActive
                  ? 'bg-violet-600 text-white shadow-xs shadow-violet-600/25 dark:bg-violet-500 dark:text-white'
                  : 'text-slate-600 hover:bg-white hover:text-slate-900 dark:text-slate-300 dark:hover:bg-slate-800 dark:hover:text-white'
              }`}
            >
              <Icon className="h-4 w-4 shrink-0" />
              <span className="truncate">{tab.label}</span>
            </button>
          );
        })}
      </nav>

      {/* Active Tab Content */}
      <div>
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
        className="fixed inset-x-0 bottom-0 z-30 border-t border-slate-200 bg-white/95 px-1.5 pt-1.5 pb-[calc(env(safe-area-inset-bottom)+0.35rem)] backdrop-blur-md sm:hidden dark:border-slate-800 dark:bg-slate-950/95"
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
                className={`flex flex-col items-center justify-center gap-0.5 rounded-xl py-1.5 text-[10px] font-bold transition ${
                  isActive
                    ? 'bg-violet-600 text-white shadow-xs dark:bg-violet-500'
                    : 'text-slate-600 dark:text-slate-300'
                }`}
              >
                <Icon className="h-4 w-4" />
                <span className="truncate max-w-full px-0.5">{tab.mobileLabel}</span>
              </button>
            );
          })}
        </div>
      </nav>
    </div>
  );
}

export default BreastSystemicTherapyModule;
