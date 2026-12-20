import { useMemo, useState } from 'react';
import {
  AlertOctagon,
  BookOpen,
  Calculator,
  GraduationCap,
  ScanLine,
  ShieldAlert,
  SlidersHorizontal,
} from 'lucide-react';
import { TopicQuizTab } from '../../components/quiz/TopicQuizTab';
import { calculateRectalRadiotherapy } from './calculations';
import {
  DOSE_PRESETS,
  INITIAL_RECTAL_RT_FORM,
  REGIMEN_MAP,
  SAMPLE_RECTAL_RT_FORM,
} from './constants';
import { PlannerTab } from './components/PlannerTab';
import { RegimensBedTab } from './components/RegimensBedTab';
import { TechConstraintsTab } from './components/TechConstraintsTab';
import { VolumesSimTab } from './components/VolumesSimTab';
import type {
  DosePresetId,
  RectalRtFormState,
  RectalRtTabId,
  TreatmentIntentId,
} from './types';

interface TabDef {
  id: RectalRtTabId;
  label: string;
  mobileLabel: string;
  icon: typeof Calculator;
}

const TABS: TabDef[] = [
  {
    id: 'planner',
    label: 'Kế Hoạch, BED/EQD2 & Hóa Trị',
    mobileLabel: 'Kế hoạch',
    icon: Calculator,
  },
  {
    id: 'regimens',
    label: '6 Phác Đồ & Bảng BED/EQD2',
    mobileLabel: 'Phác đồ',
    icon: BookOpen,
  },
  {
    id: 'volumes',
    label: 'Mô Phỏng CT, Thể Tích & OAR',
    mobileLabel: 'Thể tích',
    icon: ScanLine,
  },
  {
    id: 'constraints',
    label: 'IMRT/VMAT & Ràng Buộc OAR',
    mobileLabel: 'Ràng buộc',
    icon: SlidersHorizontal,
  },
  {
    id: 'quiz',
    label: 'Ôn Tập (10 Câu)',
    mobileLabel: 'Ôn tập',
    icon: GraduationCap,
  },
];

export function RectalRadiotherapyModule() {
  const [activeTab, setActiveTab] = useState<RectalRtTabId>('planner');
  const [form, setForm] = useState<RectalRtFormState>(INITIAL_RECTAL_RT_FORM);

  const calculationResult = useMemo(
    () => calculateRectalRadiotherapy(form),
    [form]
  );

  const handleReset = () => {
    setForm(INITIAL_RECTAL_RT_FORM);
  };

  const handleLoadSample = () => {
    setForm(SAMPLE_RECTAL_RT_FORM);
  };

  const handleApplyRegimen = (
    intent: TreatmentIntentId,
    presetId: DosePresetId
  ) => {
    const preset = DOSE_PRESETS.find((p) => p.id === presetId);
    const reg = REGIMEN_MAP[intent];
    setForm((prev) => ({
      ...prev,
      intent,
      dosePresetId: preset ? preset.id : reg.defaultPresetId,
      fractions: String(preset ? preset.fractions : reg.defaultFractions),
      dosePerFractionGy: String(
        preset ? preset.dosePerFractionGy : reg.defaultDosePerFx
      ),
      capecitabineStandard:
        intent === 'neoadjuvant_tnt_prodige23' ? '800' : '825',
    }));
    setActiveTab('planner');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleApplyDosePreset = (presetId: DosePresetId) => {
    const preset = DOSE_PRESETS.find((p) => p.id === presetId);
    if (!preset) return;
    setForm((prev) => ({
      ...prev,
      dosePresetId: preset.id,
      fractions: String(preset.fractions),
      dosePerFractionGy: String(preset.dosePerFractionGy),
    }));
    setActiveTab('planner');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const hasCapecitabineBlock =
    calculationResult.regimen.hasConcurrentChemo &&
    calculationResult.renalTier === 'severe';

  return (
    <div className="space-y-4 pb-16 lg:pb-6">
      {/* DYNAMIC TOP RED BANNER: HARD CAPECITABINE CONTRAINDICATION */}
      {hasCapecitabineBlock && (
        <div
          role="alert"
          className="rounded-2xl border-2 border-red-600 bg-red-600 p-4 text-white shadow-lg shadow-red-600/20 dark:border-red-500 dark:bg-red-950 dark:text-red-50"
        >
          <div className="flex items-start gap-3">
            <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-white/15">
              <AlertOctagon className="h-5 w-5 text-white dark:text-red-400" />
            </div>
            <div>
              <p className="text-xs font-extrabold tracking-wider text-red-100 uppercase dark:text-red-300">
                CẢNH BÁO ĐỎ — CHỐNG CHỈ ĐỊNH CAPECITABINE (CrCl &lt; 30 mL/PHÚT)
              </p>
              <p className="mt-1 text-sm font-extrabold sm:text-base">
                Khóa đơn Capecitabine uống · Bắt buộc chuyển sang 5-FU truyền TM liên tục (225–250 mg/m²/ngày, 5 ngày/tuần)
              </p>
            </div>
          </div>
        </div>
      )}

      {/* TOPIC HEADER */}
      <header className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <div className="flex flex-wrap items-center gap-2">
            <span className="rounded-md bg-amber-100 px-2 py-0.5 text-[11px] font-bold text-amber-900 dark:bg-amber-950 dark:text-amber-300">
              Xạ trị · Ung bướu Tiêu hóa
            </span>
            <span className="text-[11px] font-medium text-slate-500 dark:text-slate-400">
              SFRO 2025 · ESTRO 2026 (IMRT &amp; IGRT) · Stanford/MD Anderson Ch. 18
            </span>
          </div>
          <h1 className="mt-1.5 text-xl font-extrabold tracking-tight text-slate-900 sm:text-2xl dark:text-slate-50">
            Xạ trị Ung thư trực tràng{' '}
            <span className="text-base font-semibold text-slate-400 sm:text-lg dark:text-slate-500">
              (Rectal Cancer Radiotherapy)
            </span>
          </h1>
        </div>
      </header>

      {/* ALWAYS-VISIBLE CLINICAL SAFETY STRIP */}
      <div
        role="alert"
        className="flex items-start gap-2.5 rounded-2xl border-2 border-amber-400 bg-amber-50 px-3.5 py-3 text-amber-950 shadow-2xs dark:border-amber-600/80 dark:bg-amber-950/45 dark:text-amber-100"
      >
        <ShieldAlert className="mt-0.5 h-5 w-5 shrink-0 text-amber-600 dark:text-amber-400" />
        <p className="num-tabular text-xs leading-relaxed font-medium">
          <strong className="font-extrabold text-amber-900 uppercase dark:text-amber-300">
            3 CHỐT AN TOÀN XẠ TRỊ TRỰC TRÀNG:
          </strong>{' '}
          <strong>(1) TNT:</strong> Vẽ GTV/CTV theo <strong>MRI TRƯỚC hóa trị</strong> ·{' '}
          <strong>(2) Mô phỏng CT &amp; IGRT:</strong> Bàng quang đầy (300–500 mL, trước 30–45 phút), trực tràng rỗng (<strong>đường kính ≤ 4 cm</strong>, cấm bơm gel), CBCT 3D hằng ngày ·{' '}
          <strong>(3) Hóa xạ &amp; Mổ:</strong> Capecitabine giảm 25% khi CrCl 30–50, <strong>CẤM khi CrCl &lt; 30</strong>; mổ TME sau xạ <strong>6–8 tuần</strong>.
        </p>
      </div>

      {/* 5-TAB NAVIGATION BAR (Desktop & Tablet) */}
      <nav
        aria-label="Các mục Xạ trị Ung thư trực tràng"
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
                  ? 'bg-amber-600 text-white shadow-xs dark:bg-amber-400 dark:text-slate-950'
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
        {activeTab === 'planner' && (
          <PlannerTab
            form={form}
            result={calculationResult}
            onChange={setForm}
            onReset={handleReset}
            onLoadSample={handleLoadSample}
            onNavigateTab={setActiveTab}
          />
        )}
        {activeTab === 'regimens' && (
          <RegimensBedTab
            onApplyRegimen={handleApplyRegimen}
            onApplyDosePreset={handleApplyDosePreset}
          />
        )}
        {activeTab === 'volumes' && <VolumesSimTab />}
        {activeTab === 'constraints' && (
          <TechConstraintsTab
            activeConstraintProfile={calculationResult.regimen.constraintProfile}
          />
        )}
        {activeTab === 'quiz' && (
          <TopicQuizTab
            topicId="rectal-radiotherapy"
            topicTitle="Xạ trị Ung thư trực tràng"
            accent="amber"
          />
        )}
      </div>

      {/* MOBILE STICKY BOTTOM QUICK-TAB NAV (< sm) */}
      <nav
        aria-label="Điều hướng nhanh 5 mục Xạ trị Ung thư trực tràng"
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
                    ? 'bg-amber-50 text-amber-800 dark:bg-amber-950/70 dark:text-amber-300'
                    : 'text-slate-500 dark:text-slate-400'
                }`}
              >
                <Icon className="h-4 w-4" />
                <span className="max-w-full truncate px-0.5">
                  {tab.mobileLabel}
                </span>
              </button>
            );
          })}
        </div>
      </nav>
    </div>
  );
}

export default RectalRadiotherapyModule;
