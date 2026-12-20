import { useMemo, useState } from 'react';
import {
  AlertOctagon,
  Calculator,
  ClipboardCheck,
  GraduationCap,
  ShieldAlert,
  Stethoscope,
  X,
} from 'lucide-react';
import { TopicQuizTab } from '../../components/quiz/TopicQuizTab';
import { calculateHypoalbuminemia } from './calculations';
import {
  INITIAL_HYPOALBUMINEMIA_FORM,
  SAMPLE_HYPOALBUMINEMIA_FORM,
} from './constants';
import { CalculatorTab } from './components/CalculatorTab';
import { EtiologyOncologyTab } from './components/EtiologyOncologyTab';
import { IndicationsVialsTab } from './components/IndicationsVialsTab';
import { SafetyAlertsTab } from './components/SafetyAlertsTab';
import type { HypoalbuminemiaFormState } from './types';

type HypoalbuminemiaTabId =
  | 'calculator'
  | 'indications'
  | 'safety'
  | 'etiology'
  | 'quiz';

interface TabDef {
  id: HypoalbuminemiaTabId;
  label: string;
  mobileLabel: string;
  icon: typeof Calculator;
}

const TABS: TabDef[] = [
  {
    id: 'calculator',
    label: 'Chỉ Định Truyền & Tính Liều Albumin',
    mobileLabel: 'Tính liều',
    icon: Calculator,
  },
  {
    id: 'indications',
    label: 'Ma Trận ICTMG 2024 & Chế Phẩm',
    mobileLabel: 'ICTMG & Chai',
    icon: ClipboardCheck,
  },
  {
    id: 'safety',
    label: '5 Cảnh Báo An Toàn & Tương Tác',
    mobileLabel: 'An toàn',
    icon: ShieldAlert,
  },
  {
    id: 'etiology',
    label: 'Sinh Lý, Nguyên Nhân & Ung Thư',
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

export function HypoalbuminemiaModule() {
  const [activeTab, setActiveTab] = useState<HypoalbuminemiaTabId>('calculator');
  const [form, setForm] = useState<HypoalbuminemiaFormState>(
    INITIAL_HYPOALBUMINEMIA_FORM
  );

  const calculationResult = useMemo(
    () => calculateHypoalbuminemia(form),
    [form]
  );

  const handleReset = () => {
    setForm(INITIAL_HYPOALBUMINEMIA_FORM);
  };

  const handleLoadSample = () => {
    setForm(SAMPLE_HYPOALBUMINEMIA_FORM);
  };

  return (
    <div className="space-y-4 pb-16 lg:pb-6">
      {/* ALERT 2 — TOP RED TACO BANNER (When Heart Failure / Volume Overload / Severe Anemia toggled) */}
      {form.heartFailureOrOverload && (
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
                  CẢNH BÁO PHÙ PHỔI CẤP / QUÁ TẢI TUẦN HOÀN — TACO (ALERT 2)
                </p>
                <p className="num-tabular mt-1 text-sm font-extrabold sm:text-base">
                  Bắt buộc giảm tốc độ truyền xuống tối thiểu ≤ 1 mL/phút (2–4 giờ / chai Albumin 20%–25%)
                </p>
                <p className="mt-1 text-xs leading-relaxed text-red-50/95 dark:text-red-200">
                  Theo dõi liên tục SpO₂, nhịp thở, mạch, huyết áp và nghe ran ẩm đáy phổi. Ngừng truyền ngay nếu xuất hiện khó thở hoặc tụt SpO₂.
                </p>
              </div>
            </div>

            <button
              type="button"
              onClick={() =>
                setForm((prev) => ({ ...prev, heartFailureOrOverload: false }))
              }
              aria-label="Tắt trạng thái suy tim / quá tải dịch"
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
              Hồi sức · Gan mật &amp; Ung bướu
            </span>
            <span className="text-[11px] font-medium text-slate-500 dark:text-slate-400">
              ICTMG 2024 (CHEST) · AASLD/EASL · SSC 2021 &amp; Dược lâm sàng VN
            </span>
          </div>
          <h1 className="mt-1.5 text-xl font-extrabold tracking-tight text-slate-900 sm:text-2xl dark:text-slate-50">
            Hạ Albumin máu{' '}
            <span className="text-base font-semibold text-slate-400 sm:text-lg dark:text-slate-500">
              (Hypoalbuminemia)
            </span>
          </h1>
        </div>
      </header>

      {/* ALWAYS-VISIBLE SAFETY STRIP (ALERT 3 Sterile Water Hemolysis + ICTMG Stewardship) */}
      <div
        role="alert"
        className="flex items-start gap-2.5 rounded-2xl border-2 border-red-400 bg-red-50 px-3.5 py-3 text-red-950 shadow-2xs dark:border-red-700 dark:bg-red-950/55 dark:text-red-100"
      >
        <ShieldAlert className="mt-0.5 h-5 w-5 shrink-0 text-red-600 dark:text-red-400" />
        <p className="num-tabular text-xs leading-relaxed font-medium">
          <strong className="font-extrabold text-red-700 uppercase dark:text-red-300">
            AN TOÀN TRUYỀN ALBUMIN (ALERT 3):
          </strong>{' '}
          <strong>TUYỆT ĐỐI KHÔNG pha loãng Albumin bằng nước cất pha tiêm</strong> (nguy cơ <strong>tan máu cấp đe dọa tính mạng</strong> — chỉ truyền trực tiếp hoặc qua NaCl 0,9% / D5W) ·{' '}
          <strong>Stewardship:</strong> KHÔNG truyền Albumin đơn thuần khi ≥ 25 g/L (chỉ bù theo Công thức 2 cho BN Ung thư khi <strong>&lt; 25 g/L</strong> theo thực hành lâm sàng) · Trần liều <strong>≤ 2 g/kg/ngày</strong>.
        </p>
      </div>

      {/* 5-TAB CLINICAL NAVIGATION BAR */}
      <nav
        aria-label="Các mục Hạ Albumin máu"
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
        {activeTab === 'indications' && <IndicationsVialsTab />}
        {activeTab === 'safety' && <SafetyAlertsTab />}
        {activeTab === 'etiology' && <EtiologyOncologyTab />}
        {activeTab === 'quiz' && (
          <TopicQuizTab
            topicId="hypoalbuminemia"
            topicTitle="Hạ Albumin máu"
            accent="purple"
          />
        )}
      </div>

      {/* MOBILE STICKY BOTTOM QUICK-TAB NAV (< sm) */}
      <nav
        aria-label="Điều hướng nhanh 5 mục Hạ Albumin máu"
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

export default HypoalbuminemiaModule;
