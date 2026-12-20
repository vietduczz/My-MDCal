import { useMemo, useState } from 'react';
import {
  AlertOctagon,
  ArrowRight,
  BookOpen,
  Calculator,
  Droplets,
  GraduationCap,
  ShieldAlert,
  Stethoscope,
  X,
} from 'lucide-react';
import { TopicQuizTab } from '../../components/quiz/TopicQuizTab';
import { calculateHypernatremia } from './calculations';
import {
  INITIAL_HYPERNATREMIA_FORM,
  SAMPLE_HYPERNATREMIA_FORM,
} from './constants';
import { CalculatorTab } from './components/CalculatorTab';
import { EtiologyOncologyTab } from './components/EtiologyOncologyTab';
import { FluidsTimingTab } from './components/FluidsTimingTab';
import { FormulasSafetyTab } from './components/FormulasSafetyTab';
import type { HypernatremiaFormState } from './types';

type HypernatremiaTabId =
  | 'calculator'
  | 'fluids_timing'
  | 'etiology'
  | 'formulas'
  | 'quiz';

interface TabDef {
  id: HypernatremiaTabId;
  label: string;
  mobileLabel: string;
  icon: typeof Calculator;
}

const TABS: TabDef[] = [
  {
    id: 'calculator',
    label: 'Tính Bù Nước & Tốc Độ Truyền',
    mobileLabel: 'Tính bù nước',
    icon: Calculator,
  },
  {
    id: 'fluids_timing',
    label: 'Chọn Dịch, Tốc Độ & Đái Tháo Nhạt',
    mobileLabel: 'Chọn dịch',
    icon: Droplets,
  },
  {
    id: 'etiology',
    label: 'Nguyên Nhân (ECV) & Ung Thư',
    mobileLabel: 'Nguyên nhân',
    icon: Stethoscope,
  },
  {
    id: 'formulas',
    label: 'Công Thức & Quy Tắc An Toàn',
    mobileLabel: 'Công thức',
    icon: BookOpen,
  },
  {
    id: 'quiz',
    label: 'Ôn Tập (10 Câu)',
    mobileLabel: 'Ôn tập',
    icon: GraduationCap,
  },
];

export function HypernatremiaModule() {
  const [activeTab, setActiveTab] = useState<HypernatremiaTabId>('calculator');
  const [form, setForm] = useState<HypernatremiaFormState>(
    INITIAL_HYPERNATREMIA_FORM
  );

  const calculationResult = useMemo(() => calculateHypernatremia(form), [form]);

  const handleReset = () => {
    setForm(INITIAL_HYPERNATREMIA_FORM);
  };

  const handleLoadSample = () => {
    setForm(SAMPLE_HYPERNATREMIA_FORM);
  };

  return (
    <div className="space-y-4 pb-16 lg:pb-6">
      {/* ALERT 2 — TOP RED SHOCK RESUSCITATION BANNER (When Hemodynamic Instability is ON) */}
      {form.hemodynamicInstability && (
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
                  CẤP CỨU SỐC / TỤT HUYẾT ÁP (ALERT 2) — ƯU TIÊN HỒI SỨC TUẦN HOÀN TRƯỚC
                </p>
                <p className="num-tabular mt-1 text-sm font-extrabold sm:text-base">
                  Bước 1: Truyền NaCl 0,9% (154 mmol/L) ổn định huyết áp &amp; tưới máu trước
                </p>
                <p className="mt-1 text-xs leading-relaxed text-red-50/95 dark:text-red-200">
                  Tuyệt đối chưa dùng dịch nhược trương để hạ Na⁺ khi bệnh nhân còn tụt HA/sốc. Chỉ chuyển sang NaCl 0,45% / Glucose 5% / Nước tự do sau khi huyết động ổn định.
                </p>
              </div>
            </div>

            <div className="flex items-center gap-2">
              {activeTab !== 'fluids_timing' && (
                <button
                  type="button"
                  onClick={() => setActiveTab('fluids_timing')}
                  className="inline-flex items-center gap-1 rounded-xl bg-white px-3 py-2 text-xs font-extrabold text-red-700 shadow-xs transition hover:bg-red-50 dark:bg-red-600 dark:text-white dark:hover:bg-red-500"
                >
                  Bảng chọn dịch <ArrowRight className="h-3.5 w-3.5" />
                </button>
              )}
              <button
                type="button"
                onClick={() =>
                  setForm((prev) => ({ ...prev, hemodynamicInstability: false }))
                }
                aria-label="Tắt trạng thái sốc/tụt huyết áp"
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
              BYT VN · Critical Care &amp; Cập nhật Quốc tế 2024–2026
            </span>
          </div>
          <h1 className="mt-1.5 text-xl font-extrabold tracking-tight text-slate-900 sm:text-2xl dark:text-slate-50">
            Tăng Natri máu{' '}
            <span className="text-base font-semibold text-slate-400 sm:text-lg dark:text-slate-500">
              (Hypernatremia)
            </span>
          </h1>
        </div>
      </header>

      {/* ALWAYS-VISIBLE SAFETY STRIP: CEREBRAL EDEMA CEILING (ALERT 1 REMINDER) */}
      <div
        role="alert"
        className="flex items-start gap-2.5 rounded-2xl border-2 border-red-400 bg-red-50 px-3.5 py-3 text-red-950 shadow-2xs dark:border-red-700 dark:bg-red-950/55 dark:text-red-100"
      >
        <ShieldAlert className="mt-0.5 h-5 w-5 shrink-0 text-red-600 dark:text-red-400" />
        <p className="num-tabular text-xs leading-relaxed font-medium">
          <strong className="font-extrabold text-red-700 uppercase dark:text-red-300">
            PHÒNG PHÙ NÃO HỒI ỨNG (ALERT 1):
          </strong>{' '}
          Với thể mạn (&gt; 48h / không rõ thời điểm), <strong>KHÔNG giảm quá 0,5 mmol/L/giờ và 10–12 mmol/L/24 giờ</strong> (chuẩn tính: 0,4 mmol/L/giờ).{' '}
          <strong>Nếu xuất hiện co giật khi đang hạ Na⁺ → NGỪNG NGAY dịch nhược trương!</strong>
        </p>
      </div>

      {/* 5-TAB CLINICAL NAVIGATION BAR */}
      <nav
        aria-label="Các mục Tăng Natri máu"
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
        {activeTab === 'fluids_timing' && <FluidsTimingTab />}
        {activeTab === 'etiology' && <EtiologyOncologyTab />}
        {activeTab === 'formulas' && <FormulasSafetyTab />}
        {activeTab === 'quiz' && (
          <TopicQuizTab
            topicId="hypernatremia"
            topicTitle="Tăng Natri máu"
            accent="amber"
          />
        )}
      </div>

      {/* MOBILE STICKY BOTTOM QUICK-TAB NAV (< sm) */}
      <nav
        aria-label="Điều hướng nhanh 5 mục Tăng Natri máu"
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

export default HypernatremiaModule;
