import { useMemo, useState } from 'react';
import {
  AlertOctagon,
  ArrowRight,
  Calculator,
  ClipboardList,
  GraduationCap,
  ShieldAlert,
  Syringe,
  X,
} from 'lucide-react';
import { TopicQuizTab } from '../../components/quiz/TopicQuizTab';
import { calculateCancerVte } from './calculations';
import { INITIAL_CANCER_VTE_FORM, SAMPLE_CANCER_VTE_FORM } from './constants';
import { CalculatorTab, type CancerVteTabId } from './components/CalculatorTab';
import { ReversalPeriopTab } from './components/ReversalPeriopTab';
import { SafetyContraindicationsTab } from './components/SafetyContraindicationsTab';
import { ScoresTab } from './components/ScoresTab';
import type { CancerVteFormState } from './types';

interface TabDef {
  id: CancerVteTabId;
  label: string;
  mobileLabel: string;
  icon: typeof Calculator;
}

const TABS: TabDef[] = [
  {
    id: 'scores',
    label: '5 Thang Điểm (Khorana · 4T)',
    mobileLabel: 'Thang điểm',
    icon: ClipboardList,
  },
  {
    id: 'calculator',
    label: 'Chọn Thuốc & Tính Liều',
    mobileLabel: 'Chọn thuốc',
    icon: Calculator,
  },
  {
    id: 'reversal',
    label: 'Hóa Giải, UFH & Ngừng Mổ',
    mobileLabel: 'Hóa giải',
    icon: Syringe,
  },
  {
    id: 'safety',
    label: 'Chống Chỉ Định & 6 Cảnh Báo',
    mobileLabel: 'An toàn',
    icon: ShieldAlert,
  },
  {
    id: 'quiz',
    label: 'Ôn Tập (10 Câu)',
    mobileLabel: 'Ôn tập',
    icon: GraduationCap,
  },
];

export function CancerVteModule() {
  const [activeTab, setActiveTab] = useState<CancerVteTabId>('scores');
  const [form, setForm] = useState<CancerVteFormState>(INITIAL_CANCER_VTE_FORM);

  const calculationResult = useMemo(() => calculateCancerVte(form), [form]);

  const handleReset = () => {
    setForm(INITIAL_CANCER_VTE_FORM);
  };

  const handleLoadSample = () => {
    setForm(SAMPLE_CANCER_VTE_FORM);
  };

  return (
    <div className="space-y-4 pb-16 lg:pb-6">
      {/* EMERGENCY BANNER: HIGH-RISK PE (HEMODYNAMIC INSTABILITY) */}
      {form.mode === 'treatment' && form.hemodynamicInstability && (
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
                  CẤP CỨU PE NGUY CƠ CAO — RỐI LOẠN HUYẾT ĐỘNG / SỐC TẮC NGHẼN
                </p>
                <p className="num-tabular mt-1 text-sm font-extrabold sm:text-base">
                  UFH TM ngay (Bolus 80 IU/kg → 18 IU/kg/h) + Tiêu sợi huyết Alteplase (rt-PA) 100 mg TM trong 2 giờ
                </p>
                <p className="mt-1 text-xs leading-relaxed text-red-50/95 dark:text-red-200">
                  Ngừng UFH trong lúc truyền rt-PA; truyền lại (không bolus) sau 15–30 phút hoặc khi aPTT &lt; 2×. Nếu chống chỉ định rt-PA → hút huyết khối qua ống thông / phẫu thuật / VA-ECMO.
                </p>
              </div>
            </div>

            <button
              type="button"
              onClick={() =>
                setForm((prev) => ({ ...prev, hemodynamicInstability: false }))
              }
              aria-label="Tắt trạng thái PE nguy cơ cao"
              className="rounded-xl bg-white/15 p-2 text-white transition hover:bg-white/25"
            >
              <X className="h-4 w-4" />
            </button>
          </div>
        </div>
      )}

      {/* EMERGENCY BANNER: SUSPECTED / HISTORY OF HIT */}
      {form.suspectedHit && (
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
                  CẢNH BÁO HIT (ALERT 5) — KHÓA TOÀN BỘ UFH &amp; LMWH
                </p>
                <p className="mt-1 text-sm font-extrabold sm:text-base">
                  NGỪNG NGAY mọi nguồn Heparin (kể cả tráng catheter) · Tính ngay Thang điểm 4T &amp; gửi PF4-ELISA
                </p>
                <p className="mt-1 text-xs leading-relaxed text-red-50/95 dark:text-red-200">
                  Chuyển chống đông KHÔNG Heparin (Apixaban/Rivaroxaban nếu ổn định; Argatroban/Bivalirudin/Fondaparinux nếu nặng). <strong>CẤM Warfarin khi PLT &lt; 150 G/L</strong>!
                </p>
              </div>
            </div>

            <div className="flex items-center gap-2">
              {activeTab !== 'scores' && (
                <button
                  type="button"
                  onClick={() => setActiveTab('scores')}
                  className="inline-flex items-center gap-1 rounded-xl bg-white px-3 py-2 text-xs font-extrabold text-red-700 shadow-xs transition hover:bg-red-50 dark:bg-red-600 dark:text-white"
                >
                  Mở 4T Score <ArrowRight className="h-3.5 w-3.5" />
                </button>
              )}
              <button
                type="button"
                onClick={() =>
                  setForm((prev) => ({ ...prev, suspectedHit: false }))
                }
                aria-label="Tắt trạng thái nghi ngờ HIT"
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
              Ung bướu · Huyết học &amp; Tim mạch
            </span>
            <span className="text-[11px] font-medium text-slate-500 dark:text-slate-400">
              NCCN v1.2026 (05/2026) · ESMO 2023 · ASCO 2023 &amp; BYT VN
            </span>
          </div>
          <h1 className="mt-1.5 text-xl font-extrabold tracking-tight text-slate-900 sm:text-2xl dark:text-slate-50">
            Huyết khối tĩnh mạch Ung thư{' '}
            <span className="text-base font-semibold text-slate-400 sm:text-lg dark:text-slate-500">
              (Cancer-Associated VTE / CAT)
            </span>
          </h1>
        </div>
      </header>

      {/* ALWAYS-VISIBLE SAFETY STRIP (ALERT 1 + 2 + 3 at 1-second scan) */}
      <div
        role="alert"
        className="flex items-start gap-2.5 rounded-2xl border-2 border-red-400 bg-red-50 px-3.5 py-3 text-red-950 shadow-2xs dark:border-red-700 dark:bg-red-950/55 dark:text-red-100"
      >
        <ShieldAlert className="mt-0.5 h-5 w-5 shrink-0 text-red-600 dark:text-red-400" />
        <p className="num-tabular text-xs leading-relaxed font-medium">
          <strong className="font-extrabold text-red-700 uppercase dark:text-red-300">
            3 CHỐT AN TOÀN CAT (NCCN 1.2026):
          </strong>{' '}
          <strong>(1) KHÔNG dùng D-dimer</strong> để loại trừ VTE ở BN ung thư (đi thẳng CUS / CTPA) ·{' '}
          <strong>(2) Khóa DOAC</strong> khi u GI trên chưa cắt, CrCl &lt; 30, Child-Pugh B/C, APS hoặc PLT &lt; 50 G/L ·{' '}
          <strong>(3) Quy tắc tiểu cầu 50 / 25 G/L</strong> (&lt; 25 G/L tạm ngừng chống đông).
        </p>
      </div>

      {/* 5-TAB CLINICAL NAVIGATION BAR (Desktop & Tablet) */}
      <nav
        aria-label="Các mục Huyết khối tĩnh mạch Ung thư"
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
              className={`flex items-center justify-center gap-2 rounded-xl px-2.5 py-2.5 text-center text-xs font-bold transition ${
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
        {activeTab === 'scores' && (
          <ScoresTab
            form={form}
            result={calculationResult}
            onNavigateTab={setActiveTab}
          />
        )}
        {activeTab === 'reversal' && (
          <ReversalPeriopTab weightKgInput={form.weightKg} />
        )}
        {activeTab === 'safety' && <SafetyContraindicationsTab />}
        {activeTab === 'quiz' && (
          <TopicQuizTab
            topicId="cancer-vte"
            topicTitle="Huyết khối tĩnh mạch Ung thư"
            accent="teal"
          />
        )}
      </div>

      {/* MOBILE STICKY BOTTOM QUICK-TAB NAV (< sm — avoids duplicate top tab grid on phones!) */}
      <nav
        aria-label="Điều hướng nhanh 5 mục Huyết khối tĩnh mạch Ung thư"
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

export default CancerVteModule;
