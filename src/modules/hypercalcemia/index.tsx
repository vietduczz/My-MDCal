import { useMemo, useState } from 'react';
import {
  Activity,
  AlertOctagon,
  Calculator,
  GraduationCap,
  Ribbon,
  ShieldAlert,
  Syringe,
  X,
} from 'lucide-react';
import { TopicQuizTab } from '../../components/quiz/TopicQuizTab';
import { calculateHypercalcemia } from './calculations';
import {
  INITIAL_HYPERCALCEMIA_FORM,
  SAMPLE_HYPERCALCEMIA_FORM,
} from './constants';
import { CalculatorTab } from './components/CalculatorTab';
import { DrugsDosingTab } from './components/DrugsDosingTab';
import { EtiologyOncologyTab } from './components/EtiologyOncologyTab';
import { SeverityEcgSafetyTab } from './components/SeverityEcgSafetyTab';
import type { HypercalcemiaFormState } from './types';

type HypercalcemiaTabId =
  | 'calculator'
  | 'drugs'
  | 'severity_ecg'
  | 'etiology'
  | 'quiz';

interface TabDef {
  id: HypercalcemiaTabId;
  label: string;
  mobileLabel: string;
  icon: typeof Calculator;
}

const TABS: TabDef[] = [
  {
    id: 'calculator',
    label: 'Tính Ca²⁺ Hiệu Chỉnh & Phác Đồ 4 Bước',
    mobileLabel: 'Tính Ca²⁺',
    icon: Calculator,
  },
  {
    id: 'drugs',
    label: 'Liều Thuốc, CrCl Zoledronic & Lọc Máu',
    mobileLabel: 'Thuốc & CrCl',
    icon: Syringe,
  },
  {
    id: 'severity_ecg',
    label: 'Phân Độ, ECG & 6 Cảnh Báo',
    mobileLabel: 'ECG & An toàn',
    icon: Activity,
  },
  {
    id: 'etiology',
    label: '4 Cơ Chế Ung Thư (HCM) & Nguyên Nhân',
    mobileLabel: 'Ung thư HCM',
    icon: Ribbon,
  },
  {
    id: 'quiz',
    label: 'Ôn Tập (10 Câu)',
    mobileLabel: 'Ôn tập',
    icon: GraduationCap,
  },
];

export function HypercalcemiaModule() {
  const [activeTab, setActiveTab] = useState<HypercalcemiaTabId>('calculator');
  const [form, setForm] = useState<HypercalcemiaFormState>(
    INITIAL_HYPERCALCEMIA_FORM
  );

  const calculationResult = useMemo(() => calculateHypercalcemia(form), [form]);

  const handleReset = () => {
    setForm(INITIAL_HYPERCALCEMIA_FORM);
  };

  const handleLoadSample = () => {
    setForm(SAMPLE_HYPERCALCEMIA_FORM);
  };

  return (
    <div className="space-y-4 pb-16 lg:pb-6">
      {/* ALERT 1 — TOP RED DIGOXIN CONTRAINDICATION BANNER (When onDigoxin is ON) */}
      {form.onDigoxin && (
        <div
          role="alert"
          className="rounded-2xl border-2 border-red-600 bg-red-600 p-4 text-white shadow-lg shadow-red-600/20 dark:border-red-500 dark:bg-red-950 dark:text-red-50"
        >
          <div className="flex flex-wrap items-start justify-between gap-3">
            <div className="flex items-start gap-3">
              <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-white/15">
                <AlertOctagon className="h-5 w-5 text-white dark:text-red-400" />
              </div>
              <div>
                <p className="text-xs font-extrabold tracking-wider text-red-100 uppercase dark:text-red-300">
                  CHỐNG CHỈ ĐỊNH TUYỆT ĐỐI DIGOXIN (ALERT 1 — BYT)
                </p>
                <p className="mt-1 text-sm font-extrabold sm:text-base">
                  TUYỆT ĐỐI KHÔNG dùng Digoxin khi đang tăng Calci máu — Nguy cơ NGỪNG TIM ĐỘT NGỘT!
                </p>
                <p className="mt-1 text-xs leading-relaxed text-red-50/95 dark:text-red-200">
                  Ngừng ngay Digoxin, mắc Monitor ECG liên tục (chú ý QT ngắn, block nhĩ–thất, loạn nhịp thất) và hạ Calci tích cực.
                </p>
              </div>
            </div>

            <button
              type="button"
              onClick={() => setForm((prev) => ({ ...prev, onDigoxin: false }))}
              aria-label="Tắt trạng thái đang dùng Digoxin"
              className="rounded-xl bg-white/15 p-2 text-white transition hover:bg-white/25"
            >
              <X className="h-4 w-4" />
            </button>
          </div>
        </div>
      )}

      {/* TOPIC HEADER */}
      <header className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <div className="flex flex-wrap items-center gap-2">
            <span className="rounded-md bg-teal-100 px-2 py-0.5 text-[11px] font-bold text-teal-800 dark:bg-teal-950 dark:text-teal-300">
              Điện giải · Ung bướu &amp; Nội khoa
            </span>
            <span className="text-[11px] font-medium text-slate-500 dark:text-slate-400">
              BYT VN · Endocrine Society (2022–2025) &amp; Cells 2024
            </span>
          </div>
          <h1 className="mt-1.5 text-xl font-extrabold tracking-tight text-slate-900 sm:text-2xl dark:text-slate-50">
            Tăng Calci máu{' '}
            <span className="text-base font-semibold text-slate-400 sm:text-lg dark:text-slate-500">
              (Hypercalcemia)
            </span>
          </h1>
        </div>
      </header>

      {/* ALWAYS-VISIBLE SAFETY STRIP (3 Critical Guardrails at 1-second scan) */}
      <div
        role="alert"
        className="flex items-start gap-2.5 rounded-2xl border-2 border-red-400 bg-red-50 px-3.5 py-3 text-red-950 shadow-2xs dark:border-red-700 dark:bg-red-950/55 dark:text-red-100"
      >
        <ShieldAlert className="mt-0.5 h-5 w-5 shrink-0 text-red-600 dark:text-red-400" />
        <p className="num-tabular text-xs leading-relaxed font-medium">
          <strong className="font-extrabold text-red-700 uppercase dark:text-red-300">
            3 NGUYÊN TẮC AN TOÀN TỐI QUAN TRỌNG:
          </strong>{' '}
          <strong>(1) CẤM Digoxin</strong> (nguy cơ ngừng tim đột ngột) ·{' '}
          <strong>(2) KHÔNG dùng Furosemide thường quy</strong> khi thiếu dịch ·{' '}
          <strong>(3) CrCl &lt; 30 mL/phút: CCĐ Zoledronic acid → chuyển Denosumab 120 mg SC</strong>.
        </p>
      </div>

      {/* 5-TAB CLINICAL NAVIGATION BAR */}
      <nav
        aria-label="Các mục Tăng Calci máu"
        className="hidden gap-1.5 rounded-2xl border border-slate-200 bg-white p-1.5 shadow-xs sm:grid sm:grid-cols-5 dark:border-slate-800 dark:bg-[#111827]"
      >
        {TABS.map((tab) => {
          const Icon = tab.icon;
          const active = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              type="button"
              onClick={() => setActiveTab(tab.id)}
              className={`flex items-center justify-center gap-1.5 rounded-xl px-2 py-2.5 text-center text-xs font-bold transition ${
                active
                  ? 'bg-teal-700 text-white shadow-xs dark:bg-teal-500 dark:text-slate-950'
                  : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900 dark:text-slate-400 dark:hover:bg-slate-800/80 dark:hover:text-slate-100'
              }`}
            >
              <Icon className="h-4 w-4 shrink-0" />
              <span className="hidden xl:inline">{tab.label}</span>
              <span className="xl:hidden">{tab.mobileLabel}</span>
            </button>
          );
        })}
      </nav>

      {/* ACTIVE TAB VIEW */}
      <div className="min-w-0">
        {activeTab === 'calculator' && (
          <CalculatorTab
            form={form}
            result={calculationResult}
            onChange={setForm}
            onReset={handleReset}
            onLoadSample={handleLoadSample}
            onNavigateTab={setActiveTab}
          />
        )}
        {activeTab === 'drugs' && <DrugsDosingTab />}
        {activeTab === 'severity_ecg' && <SeverityEcgSafetyTab />}
        {activeTab === 'etiology' && <EtiologyOncologyTab />}
        {activeTab === 'quiz' && (
          <TopicQuizTab
            topicId="hypercalcemia"
            topicTitle="Tăng Calci máu"
            accent="emerald"
          />
        )}
      </div>

      {/* MOBILE STICKY BOTTOM QUICK-TAB NAV (< sm) */}
      <nav
        aria-label="Điều hướng nhanh 5 mục Tăng Calci máu"
        className="fixed inset-x-0 bottom-0 z-30 border-t border-slate-200 bg-white/95 px-2 pt-1.5 pb-[max(0.5rem,env(safe-area-inset-bottom))] backdrop-blur-md sm:hidden dark:border-slate-800 dark:bg-[#0f172a]/95"
      >
        <div className="grid grid-cols-5 gap-1">
          {TABS.map((tab) => {
            const Icon = tab.icon;
            const active = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => {
                  setActiveTab(tab.id);
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                }}
                className={`flex flex-col items-center justify-center gap-0.5 rounded-xl py-1.5 text-[10px] font-bold transition ${
                  active
                    ? 'bg-teal-50 text-teal-700 dark:bg-teal-950/70 dark:text-teal-300'
                    : 'text-slate-500 dark:text-slate-400'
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

export default HypercalcemiaModule;
