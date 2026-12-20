import { useMemo, useState } from 'react';
import {
  AlertOctagon,
  BookOpen,
  Calculator,
  Droplets,
  GraduationCap,
  ShieldAlert,
  SlidersHorizontal,
} from 'lucide-react';
import { TopicQuizTab } from '../../components/quiz/TopicQuizTab';
import { calculateAntibiotics } from './calculations';
import {
  INITIAL_ANTIBIOTICS_FORM,
  SAMPLE_ANTIBIOTICS_FORM,
} from './data/diagnoses15';
import {
  CalculatorTab,
  type AntibioticsTabId,
} from './components/CalculatorTab';
import { InfusionPrepTab } from './components/InfusionPrepTab';
import { RenalAdrStewardshipTab } from './components/RenalAdrStewardshipTab';
import { ScoresDiseasesTab } from './components/ScoresDiseasesTab';
import type { AntibioticId, AntibioticsFormState, DiagnosisId } from './types';

interface TabDef {
  id: AntibioticsTabId;
  label: string;
  mobileLabel: string;
  icon: typeof Calculator;
}

const TABS: TabDef[] = [
  {
    id: 'calculator',
    label: 'Phác Đồ & Chỉnh Liều',
    mobileLabel: 'Chỉnh liều',
    icon: Calculator,
  },
  {
    id: 'infusion',
    label: 'Pha Tiêm & Tốc Độ Truyền',
    mobileLabel: 'Pha truyền',
    icon: Droplets,
  },
  {
    id: 'scores_diseases',
    label: 'MASCC & 15 Bệnh Lý',
    mobileLabel: '15 Bệnh lý',
    icon: BookOpen,
  },
  {
    id: 'renal_adr',
    label: 'Gan–Thận, ADR & Xuống Thang',
    mobileLabel: 'ADR & Thận',
    icon: SlidersHorizontal,
  },
  {
    id: 'quiz',
    label: 'Ôn Tập (10 Câu)',
    mobileLabel: 'Ôn tập',
    icon: GraduationCap,
  },
];

export function AntibioticsModule() {
  const [activeTab, setActiveTab] = useState<AntibioticsTabId>('calculator');
  const [form, setForm] = useState<AntibioticsFormState>(
    INITIAL_ANTIBIOTICS_FORM
  );
  const [focusedDrugId, setFocusedDrugId] = useState<AntibioticId | null>(null);

  const calculationResult = useMemo(() => calculateAntibiotics(form), [form]);

  const handleReset = () => {
    setForm(INITIAL_ANTIBIOTICS_FORM);
  };

  const handleLoadSample = () => {
    setForm(SAMPLE_ANTIBIOTICS_FORM);
  };

  const handleApplyDiagnosisTier = (diagnosisId: DiagnosisId, tierId: string) => {
    setForm((prev) => ({
      ...prev,
      diagnosisId,
      tierId,
    }));
    setActiveTab('calculator');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleInspectDrugInfusion = (drugId: AntibioticId) => {
    setFocusedDrugId(drugId);
    setActiveTab('infusion');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const hasHardBlock = calculationResult.adjustedDrugs.some((d) => d.isBlocked);

  return (
    <div className="space-y-4 pb-16 lg:pb-6">
      {/* DYNAMIC TOP RED BLOCK BANNER WHEN A HARD CONTRAINDICATION TRIGGERS */}
      {hasHardBlock && (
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
                CẢNH BÁO ĐỎ — PHÁT HIỆN CHỐNG CHỈ ĐỊNH / TƯƠNG TÁC CHẶN TRONG ĐƠN KHÁNG SINH
              </p>
              <ul className="mt-1 space-y-0.5 text-xs leading-relaxed font-bold">
                {calculationResult.adjustedDrugs
                  .filter((d) => d.isBlocked && d.blockReason)
                  .map((d) => (
                    <li key={d.drug.id}>
                      • {d.drug.name}: {d.blockReason}
                    </li>
                  ))}
              </ul>
            </div>
          </div>
        </div>
      )}

      {/* TOPIC HEADER */}
      <header className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <div className="flex flex-wrap items-center gap-2">
            <span className="rounded-md bg-teal-100 px-2 py-0.5 text-[11px] font-bold text-teal-800 dark:bg-teal-950 dark:text-teal-300">
              Truyền nhiễm · Nội khoa &amp; Ung thư
            </span>
            <span className="text-[11px] font-medium text-slate-500 dark:text-slate-400">
              QĐ 708/QĐ-BYT (Phụ lục 4) · 15 Bệnh lý &amp; 24 Kháng sinh tiêm/truyền
            </span>
          </div>
          <h1 className="mt-1.5 text-xl font-extrabold tracking-tight text-slate-900 sm:text-2xl dark:text-slate-50">
            Sử dụng Kháng sinh{' '}
            <span className="text-base font-semibold text-slate-400 sm:text-lg dark:text-slate-500">
              (Antimicrobial Guide)
            </span>
          </h1>
        </div>
      </header>

      {/* ALWAYS-VISIBLE SAFETY STRIP (Core Red Flags at 1-second scan) */}
      <div
        role="alert"
        className="flex items-start gap-2.5 rounded-2xl border-2 border-red-400 bg-red-50 px-3.5 py-3 text-red-950 shadow-2xs dark:border-red-700 dark:bg-red-950/55 dark:text-red-100"
      >
        <ShieldAlert className="mt-0.5 h-5 w-5 shrink-0 text-red-600 dark:text-red-400" />
        <p className="num-tabular text-xs leading-relaxed font-medium">
          <strong className="font-extrabold text-red-700 uppercase dark:text-red-300">
            NGUYÊN TẮC AN TOÀN KHÁNG SINH:
          </strong>{' '}
          <strong>(1) Liều đầu tiên (Loading dose) giữ 100% liều chuẩn</strong> ·{' '}
          <strong>(2) CẤM</strong> Carbapenem + Valproate, Co-trimoxazole + Methotrexate, Ceftriaxone + dịch chứa Ca²⁺ (RL/Hartmann) ·{' '}
          <strong>(3) CẤM IV bolus</strong> Vancomycin (≤ 10 mg/phút), FQ, Aminoglycosid (nguy cơ liệt cơ hô hấp).
        </p>
      </div>

      {/* 5-TAB CLINICAL NAVIGATION BAR (Desktop & Tablet — Hidden on Mobile < sm) */}
      <nav
        aria-label="Các mục Sử dụng Kháng sinh"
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
            onInspectDrugInfusion={handleInspectDrugInfusion}
          />
        )}
        {activeTab === 'infusion' && (
          <InfusionPrepTab focusedDrugId={focusedDrugId} />
        )}
        {activeTab === 'scores_diseases' && (
          <ScoresDiseasesTab
            patientAgeYears={calculationResult.ageYears}
            onApplyDiagnosisTier={handleApplyDiagnosisTier}
          />
        )}
        {activeTab === 'renal_adr' && (
          <RenalAdrStewardshipTab
            patientCrCl={calculationResult.crCl}
            patientCrClBand={calculationResult.crClBand}
          />
        )}
        {activeTab === 'quiz' && (
          <TopicQuizTab
            topicId="antibiotics"
            topicTitle="Sử dụng Kháng sinh (BYT 708)"
            accent="orange"
          />
        )}
      </div>

      {/* MOBILE STICKY BOTTOM QUICK-TAB NAV (< sm) */}
      <nav
        aria-label="Điều hướng nhanh 5 mục Sử dụng Kháng sinh"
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

export default AntibioticsModule;
