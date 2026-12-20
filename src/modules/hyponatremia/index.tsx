import { useMemo, useState } from 'react';
import {
  AlertOctagon,
  ArrowRight,
  Calculator,
  Droplets,
  GraduationCap,
  Stethoscope,
  Syringe,
  X,
} from 'lucide-react';
import { TopicQuizTab } from '../../components/quiz/TopicQuizTab';
import { calculateHyponatremia } from './calculations';
import { INITIAL_HYPONATREMIA_FORM, SAMPLE_CASE_FORM } from './constants';
import { CalculatorTab } from './components/CalculatorTab';
import { EmergencyMixingTab } from './components/EmergencyMixingTab';
import { EtiologyPitfallsTab } from './components/EtiologyPitfallsTab';
import { SiadhTab } from './components/SiadhTab';
import type { HyponatremiaFormState } from './types';

type HyponatremiaTabId =
  | 'calculator'
  | 'emergency'
  | 'siadh'
  | 'etiology'
  | 'quiz';

interface TabDef {
  id: HyponatremiaTabId;
  label: string;
  mobileLabel: string;
  icon: typeof Calculator;
}

const TABS: TabDef[] = [
  {
    id: 'calculator',
    label: 'Tính Bù Dịch & Tốc Độ Truyền',
    mobileLabel: 'Tính bù dịch',
    icon: Calculator,
  },
  {
    id: 'emergency',
    label: 'Cấp Cứu & Pha NaCl 3%',
    mobileLabel: 'Cấp cứu & 3%',
    icon: Syringe,
  },
  {
    id: 'siadh',
    label: 'Điều Trị SIADH',
    mobileLabel: 'SIADH',
    icon: Droplets,
  },
  {
    id: 'etiology',
    label: 'Nguyên Nhân & Cạm Bẫy Ung Thư',
    mobileLabel: 'Nguyên nhân',
    icon: Stethoscope,
  },
  {
    id: 'quiz',
    label: 'Ôn Tập (10 Câu)',
    mobileLabel: 'Ôn tập',
    icon: GraduationCap,
  },
];

export function HyponatremiaModule() {
  const [activeTab, setActiveTab] = useState<HyponatremiaTabId>('calculator');
  const [form, setForm] = useState<HyponatremiaFormState>(INITIAL_HYPONATREMIA_FORM);

  const calculationResult = useMemo(() => calculateHyponatremia(form), [form]);

  const handleReset = () => {
    setForm(INITIAL_HYPONATREMIA_FORM);
  };

  const handleLoadSample = () => {
    setForm(SAMPLE_CASE_FORM);
  };

  return (
    <div className="space-y-4 pb-16 lg:pb-6">
      {/* RED EMERGENCY BANNER (Shown at very top whenever Severe Neuro Symptoms toggle is ON) */}
      {form.severeNeuroSymptoms && (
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
                <p className="text-xs font-extrabold tracking-wider uppercase text-red-100 dark:text-red-300">
                  CẤP CỨU THẦN KINH NẶNG — ƯU TIÊN BOLUS NaCl 3% NGAY
                </p>
                <p className="num-tabular mt-1 text-sm font-extrabold sm:text-base">
                  Bolus 100–150 mL NaCl 3% TM trong 20 phút (dùng được tĩnh mạch ngoại biên)
                </p>
                <p className="mt-1 text-xs leading-relaxed text-red-50/95 dark:text-red-200">
                  Đánh giá lại lâm sàng &amp; Na⁺ sau 20–60 phút; lặp tối đa 2 lần nếu triệu chứng còn &amp; Na⁺ tăng &lt; 5 mmol/L. Mục tiêu cấp cứu: <strong>+4 đến +6 mmol/L</strong> trong 1–6 giờ đầu → ngừng NaCl 3%.
                </p>
              </div>
            </div>

            <div className="flex items-center gap-2">
              {activeTab !== 'emergency' && (
                <button
                  type="button"
                  onClick={() => setActiveTab('emergency')}
                  className="inline-flex items-center gap-1 rounded-xl bg-white px-3 py-2 text-xs font-extrabold text-red-700 shadow-xs transition hover:bg-red-50 dark:bg-red-600 dark:text-white dark:hover:bg-red-500"
                >
                  Xem cách pha 3% <ArrowRight className="h-3.5 w-3.5" />
                </button>
              )}
              <button
                type="button"
                onClick={() =>
                  setForm((prev) => ({ ...prev, severeNeuroSymptoms: false }))
                }
                aria-label="Tắt trạng thái cấp cứu thần kinh nặng"
                className="rounded-xl bg-white/15 p-2 text-white transition hover:bg-white/25"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
          </div>
        </div>
      )}

      {/* TOPIC HEADER */}
      <header className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <div className="flex flex-wrap items-center gap-2">
            <span className="rounded-md bg-teal-100 px-2 py-0.5 text-[11px] font-bold text-teal-800 dark:bg-teal-950 dark:text-teal-300">
              Điện giải · Nội khoa
            </span>
            <span className="text-[11px] font-medium text-slate-500 dark:text-slate-400">
              Phác đồ BYT VN &amp; Khuyến cáo Quốc tế 2024–2026
            </span>
          </div>
          <h1 className="mt-1.5 text-xl font-extrabold tracking-tight text-slate-900 sm:text-2xl dark:text-slate-50">
            Hạ Natri máu{' '}
            <span className="text-base font-semibold text-slate-400 sm:text-lg dark:text-slate-500">
              (Hyponatremia)
            </span>
          </h1>
        </div>
      </header>

      {/* 5-TAB CLINICAL NAVIGATION BAR (Desktop & Tablet) */}
      <nav
        aria-label="Các mục Hạ Natri máu"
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
        {activeTab === 'emergency' && (
          <EmergencyMixingTab weightKgInput={form.weightKg} />
        )}
        {activeTab === 'siadh' && <SiadhTab currentNaInput={form.currentNa} />}
        {activeTab === 'etiology' && <EtiologyPitfallsTab />}
        {activeTab === 'quiz' && (
          <TopicQuizTab
            topicId="hyponatremia"
            topicTitle="Hạ Natri máu"
            accent="sky"
          />
        )}
      </div>

      {/* MOBILE STICKY BOTTOM QUICK-TAB NAV (< sm) */}
      <nav
        aria-label="Điều hướng nhanh 5 mục Hạ Natri máu"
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
                <span className="truncate max-w-full px-0.5">{tab.mobileLabel}</span>
              </button>
            );
          })}
        </div>
      </nav>
    </div>
  );
}

export default HyponatremiaModule;
