import { useMemo, useState } from 'react';
import {
  Activity,
  AlertOctagon,
  ArrowRight,
  Calculator,
  GraduationCap,
  HeartPulse,
  Stethoscope,
} from 'lucide-react';
import { TopicQuizTab } from '../../components/quiz/TopicQuizTab';
import { formatViNumber } from '../../utils/format';
import { calculateHyperkalemia } from './calculations';
import { INITIAL_HYPERKALEMIA_FORM, SAMPLE_HYPERKALEMIA_FORM } from './constants';
import { CalculatorTab } from './components/CalculatorTab';
import { EcgSafetyTab } from './components/EcgSafetyTab';
import { EtiologyOncologyTab } from './components/EtiologyOncologyTab';
import { ThreePillarsTab } from './components/ThreePillarsTab';
import type { HyperkalemiaFormState } from './types';

type HyperkalemiaTabId =
  | 'calculator'
  | 'pillars'
  | 'ecg_safety'
  | 'etiology'
  | 'quiz';

interface TabDef {
  id: HyperkalemiaTabId;
  label: string;
  mobileLabel: string;
  icon: typeof Calculator;
}

const TABS: TabDef[] = [
  {
    id: 'calculator',
    label: 'Xử Trí 3 Trụ Cột & Insulin–Glucose',
    mobileLabel: 'Xử trí 3 trụ',
    icon: Calculator,
  },
  {
    id: 'pillars',
    label: 'Chi Tiết 3 Trụ Cột & Lọc Máu',
    mobileLabel: '3 trụ & Lọc máu',
    icon: HeartPulse,
  },
  {
    id: 'ecg_safety',
    label: 'ECG & Tương Kỵ Thuốc',
    mobileLabel: 'ECG & An toàn',
    icon: Activity,
  },
  {
    id: 'etiology',
    label: 'Nguyên Nhân, Giả Tăng K⁺ & TLS',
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

export function HyperkalemiaModule() {
  const [activeTab, setActiveTab] = useState<HyperkalemiaTabId>('calculator');
  const [form, setForm] = useState<HyperkalemiaFormState>(
    INITIAL_HYPERKALEMIA_FORM
  );

  const calculationResult = useMemo(() => calculateHyperkalemia(form), [form]);

  const handleReset = () => {
    setForm(INITIAL_HYPERKALEMIA_FORM);
  };

  const handleLoadSample = () => {
    setForm(SAMPLE_HYPERKALEMIA_FORM);
  };

  return (
    <div className="space-y-4 pb-16 lg:pb-6">
      {/* ALERT 1 — ALWAYS-VISIBLE RED EMERGENCY BANNER (Auto-tailors when ECG / K+ >= 6.5 / Hemodynamic instability is entered) */}
      <div
        role="alert"
        className={`rounded-2xl border-2 p-4 text-white shadow-lg transition ${
          calculationResult.isEmergencyBannerActive
            ? 'border-red-600 bg-red-600 shadow-red-600/25 ring-2 ring-red-400/50 dark:border-red-500 dark:bg-red-950 dark:text-red-50'
            : 'border-red-600 bg-red-600 shadow-red-600/15 dark:border-red-600 dark:bg-red-950/90 dark:text-red-50'
        }`}
      >
        <div className="flex flex-wrap items-start justify-between gap-3">
          <div className="flex items-start gap-3">
            <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-white/15">
              <AlertOctagon className="h-5 w-5 text-white dark:text-red-400" />
            </div>
            <div>
              <div className="flex flex-wrap items-center gap-2">
                <p className="text-xs font-extrabold tracking-wider text-red-100 uppercase dark:text-red-300">
                  CẤP CỨU NGỪNG TIM / ECG NẶNG (ALERT 1) — MẮC MONITOR ECG LIÊN TỤC NGAY
                </p>
                {calculationResult.isEmergencyBannerActive && (
                  <span className="rounded-full bg-white/20 px-2 py-0.5 text-[10px] font-extrabold tracking-wide text-white uppercase">
                    Đang kích hoạt theo ca bệnh
                  </span>
                )}
              </div>
              <p className="num-tabular mt-1 text-sm font-extrabold sm:text-base">
                1. Tiêm Calci (1–3 phút) → 2. Insulin + Glucose + Khí dung Salbutamol → 3. Thải K⁺ / Hội chẩn lọc máu
              </p>
              <p className="num-tabular mt-1 text-xs leading-relaxed text-red-50/95 dark:text-red-200">
                {form.hemodynamicInstability
                  ? 'Huyết động không ổn định / Ngừng tim → Ưu tiên Calcium Chloride 10% (5–10 mL TM chậm 2–3 phút).'
                  : calculationResult.isEmergencyBannerActive &&
                      calculationResult.currentK !== null
                    ? `K⁺ = ${formatViNumber(calculationResult.currentK, 1)} mmol/L · Ưu tiên Calcium Gluconate 10% (10 mL TM chậm 3–5 phút; lặp sau 5–10 phút nếu ECG chưa cải thiện).`
                    : 'Chỉ định khi có biến đổi ECG hoặc K⁺ ≥ 6,5 mmol/L: Ưu tiên Calcium Gluconate 10% (10 mL TM chậm 3–5 phút) nếu huyết động ổn định — hoặc Calcium Chloride 10% (5–10 mL TM chậm 2–3 phút) nếu ngừng tim / tụt HA.'}
              </p>
            </div>
          </div>

          {activeTab !== 'pillars' && (
            <button
              type="button"
              onClick={() => setActiveTab('pillars')}
              className="inline-flex items-center gap-1 rounded-xl bg-white px-3 py-2 text-xs font-extrabold text-red-700 shadow-xs transition hover:bg-red-50 dark:bg-red-600 dark:text-white dark:hover:bg-red-500"
            >
              Phác đồ 3 trụ cột <ArrowRight className="h-3.5 w-3.5" />
            </button>
          )}
        </div>
      </div>

      {/* TOPIC HEADER */}
      <header className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <div className="flex flex-wrap items-center gap-2">
            <span className="rounded-md bg-teal-100 px-2 py-0.5 text-[11px] font-bold text-teal-800 dark:bg-teal-950 dark:text-teal-300">
              Điện giải · Cấp cứu Nội khoa
            </span>
            <span className="text-[11px] font-medium text-slate-500 dark:text-slate-400">
              BYT VN &amp; Khuyến cáo Quốc tế 2024–2026 (UKKA · NEJM TLS)
            </span>
          </div>
          <h1 className="mt-1.5 text-xl font-extrabold tracking-tight text-slate-900 sm:text-2xl dark:text-slate-50">
            Tăng Kali máu{' '}
            <span className="text-base font-semibold text-slate-400 sm:text-lg dark:text-slate-500">
              (Hyperkalemia)
            </span>
          </h1>
        </div>
      </header>

      {/* 5-TAB CLINICAL NAVIGATION BAR */}
      <nav
        aria-label="Các mục Tăng Kali máu"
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
        {activeTab === 'pillars' && <ThreePillarsTab />}
        {activeTab === 'ecg_safety' && <EcgSafetyTab />}
        {activeTab === 'etiology' && <EtiologyOncologyTab />}
        {activeTab === 'quiz' && (
          <TopicQuizTab
            topicId="hyperkalemia"
            topicTitle="Tăng Kali máu"
            accent="rose"
          />
        )}
      </div>

      {/* MOBILE STICKY BOTTOM QUICK-TAB NAV (< sm) */}
      <nav
        aria-label="Điều hướng nhanh 5 mục Tăng Kali máu"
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

export default HyperkalemiaModule;
