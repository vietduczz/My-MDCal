import { useState } from 'react';
import {
  Activity,
  AlertOctagon,
  AlertTriangle,
  ArrowRight,
  Calculator,
  CheckCircle2,
  ClipboardList,
  HeartPulse,
  Info,
  Stethoscope,
} from 'lucide-react';
import { formatViNumber } from '../../../utils/format';
import {
  calculate4TScore,
  calculateImproveBleeding,
  calculateKhorana,
  calculatePadua,
  calculateSpesiRisk,
} from '../calculations';
import type { CancerVteTabId } from './CalculatorTab';
import type {
  CancerVteCalculationResult,
  CancerVteFormState,
  FourTInput,
  ImproveBleedingInput,
  KhoranaInput,
  PaduaInput,
  SpesiInput,
} from '../types';

type ScoreSubTab = 'khorana' | 'padua_improve' | 'spesi' | 'four_t';

interface ScoresTabProps {
  form: CancerVteFormState;
  result: CancerVteCalculationResult;
  onNavigateTab: (tab: CancerVteTabId) => void;
}

export function ScoresTab({ form, result, onNavigateTab }: ScoresTabProps) {
  const [activeScore, setActiveScore] = useState<ScoreSubTab>(
    form.suspectedHit ? 'four_t' : 'khorana'
  );

  // Pre-seed Khorana from Tab 1 inputs if available
  const initialSiteRisk: KhoranaInput['siteRisk'] =
    form.cancerSite === 'gastric_esophageal' || form.cancerSite === 'pancreas'
      ? 'very_high'
      : form.cancerSite === 'lung' ||
          form.cancerSite === 'lymphoma' ||
          form.cancerSite === 'gynecologic' ||
          form.cancerSite === 'genitourinary'
        ? 'high'
        : 'other';

  const [khorana, setKhorana] = useState<KhoranaInput>({
    siteRisk: initialSiteRisk,
    plateletsGe350: result.platelets !== null && result.platelets >= 350,
    wbcGt11: form.wbcOver11,
    hbLt10OrEsa: form.hbUnder10OrEsa,
    bmiGe35: result.bmi !== null && result.bmi >= 35,
  });

  const [padua, setPadua] = useState<PaduaInput>({
    activeCancer: true,
    previousVte: false,
    reducedMobility3Days: false,
    thrombophilia: false,
    recentTraumaSurgery1Mo: false,
    ageGt70: false,
    heartOrRespFailure: false,
    acuteMiOrStroke: false,
    acuteInfectionOrRheum: false,
    bmiGe30: result.bmi !== null && result.bmi >= 30,
    ongoingHormone: false,
  });

  const [improve, setImprove] = useState<ImproveBleedingInput>({
    activeGdu: false,
    bleedWithin3Mo: false,
    plateletsLt50: result.platelets !== null && result.platelets < 50,
    ageGe85: false,
    hepaticFailureInrGt15: form.liverFunction === 'impaired',
    crClLt30: result.crCl !== null && result.crCl < 30,
    icuAdmission: false,
    cvad: form.hasCentralCatheter,
    rheumaticDisease: false,
    activeCancer: true,
    age40To84: false,
    maleSex: false,
    crCl30To59:
      result.crCl !== null && result.crCl >= 30 && result.crCl <= 59,
  });

  const [spesi, setSpesi] = useState<SpesiInput>({
    ageGt80: false,
    cancer: true,
    cardiopulmonaryDisease: false,
    heartRateGe110: false,
    sbpLt100: false,
    spo2Lt90: false,
    hemodynamicInstability: form.hemodynamicInstability,
    rvDysfunction: false,
    elevatedTroponinOrBnp: false,
  });

  const [fourT, setFourT] = useState<FourTInput>({
    thrombocytopenia: 0,
    timing: 0,
    thrombosis: 0,
    otherCauses: 0,
  });

  const khoranaRes = calculateKhorana(khorana);
  const paduaRes = calculatePadua(padua);
  const improveRes = calculateImproveBleeding(improve);
  const spesiRes = calculateSpesiRisk(spesi);
  const fourTRes = calculate4TScore(fourT);

  return (
    <div className="space-y-5">
      {/* SUB-NAVIGATION FOR 5 INTERACTIVE SCORES */}
      <div className="grid grid-cols-2 gap-1.5 rounded-2xl border border-slate-200 bg-white p-1.5 shadow-xs sm:grid-cols-4 dark:border-slate-800 dark:bg-[#111827]">
        {(
          [
            { id: 'khorana', label: 'A. Khorana (Ngoại trú)' },
            { id: 'padua_improve', label: 'B. Padua & IMPROVE' },
            { id: 'spesi', label: 'C. sPESI (PE cấp)' },
            { id: 'four_t', label: 'D. 4T Score (HIT)' },
          ] as { id: ScoreSubTab; label: string }[]
        ).map((tab) => (
          <button
            key={tab.id}
            type="button"
            onClick={() => setActiveScore(tab.id)}
            className={`rounded-xl px-2.5 py-2 text-xs font-bold transition ${
              activeScore === tab.id
                ? 'bg-teal-700 text-white shadow-xs dark:bg-teal-500 dark:text-slate-950'
                : 'text-slate-600 hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-slate-800'
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {/* A. KHORANA SCORE */}
      {activeScore === 'khorana' && (
        <section className="rounded-2xl border border-slate-200 bg-white p-4 shadow-xs sm:p-5 dark:border-slate-800 dark:bg-[#111827]">
          <div className="mb-4 flex flex-wrap items-center justify-between gap-2 border-b border-slate-100 pb-3 dark:border-slate-800">
            <div>
              <h2 className="text-base font-bold text-slate-900 dark:text-slate-50">
                Thang điểm Khorana (Dự phòng ngoại trú BN hóa trị)
              </h2>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                NCCN 1.2026 / ASCO / ESMO — Không áp dụng cho Đa u tủy xương (dùng SAVED/IMPEDE-VTE), Bạch cầu cấp, u não.
              </p>
            </div>
            <span
              className={`num-tabular rounded-xl px-3 py-1.5 text-sm font-extrabold ${
                khoranaRes.riskTier === 'intermediate_high'
                  ? 'bg-amber-100 text-amber-900 dark:bg-amber-950 dark:text-amber-300'
                  : 'bg-emerald-100 text-emerald-900 dark:bg-emerald-950 dark:text-emerald-300'
              }`}
            >
              Tổng điểm: {khoranaRes.score}
            </span>
          </div>

          <div className="space-y-3 text-xs">
            <div>
              <span className="mb-1.5 block font-bold text-slate-700 dark:text-slate-200">
                1. Vị trí khối u nguyên phát:
              </span>
              <div className="grid grid-cols-1 gap-2 sm:grid-cols-3">
                {(
                  [
                    {
                      id: 'very_high',
                      label: 'Nguy cơ rất cao (+2)',
                      sub: 'Dạ dày, Tụy',
                    },
                    {
                      id: 'high',
                      label: 'Nguy cơ cao (+1)',
                      sub: 'Phổi, U lympho, Phụ khoa, Bàng quang, Tinh hoàn',
                    },
                    {
                      id: 'other',
                      label: 'Vị trí khác (0)',
                      sub: 'Vú, Đại trực tràng, Đầu cổ...',
                    },
                  ] as const
                ).map((opt) => (
                  <button
                    key={opt.id}
                    type="button"
                    onClick={() =>
                      setKhorana((prev) => ({ ...prev, siteRisk: opt.id }))
                    }
                    className={`rounded-xl border p-2.5 text-left transition ${
                      khorana.siteRisk === opt.id
                        ? 'border-teal-600 bg-teal-50 ring-1 ring-teal-600 dark:border-teal-400 dark:bg-teal-950/45'
                        : 'border-slate-200 bg-slate-50/70 dark:border-slate-800 dark:bg-slate-900/50'
                    }`}
                  >
                    <span className="block font-bold text-slate-900 dark:text-slate-100">
                      {opt.label}
                    </span>
                    <span className="block text-[11px] text-slate-500 dark:text-slate-400">
                      {opt.sub}
                    </span>
                  </button>
                ))}
              </div>
            </div>

            <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
              {(
                [
                  {
                    key: 'plateletsGe350',
                    label: 'Tiểu cầu trước hóa trị ≥ 350 G/L (+1)',
                  },
                  {
                    key: 'wbcGt11',
                    label: 'Bạch cầu trước hóa trị > 11 G/L (+1)',
                  },
                  {
                    key: 'hbLt10OrEsa',
                    label: 'Hb < 10 g/dL hoặc đang dùng thuốc tạo hồng cầu ESA (+1)',
                  },
                  {
                    key: 'bmiGe35',
                    label: 'BMI ≥ 35 kg/m² (+1)',
                  },
                ] as { key: keyof Omit<KhoranaInput, 'siteRisk'>; label: string }[]
              ).map((item) => (
                <label
                  key={item.key}
                  className="flex cursor-pointer items-center justify-between gap-2 rounded-xl border border-slate-200 bg-slate-50/60 px-3 py-2.5 dark:border-slate-800 dark:bg-slate-900/50"
                >
                  <span className="font-semibold text-slate-800 dark:text-slate-200">
                    {item.label}
                  </span>
                  <input
                    type="checkbox"
                    checked={khorana[item.key]}
                    onChange={(e) =>
                      setKhorana((prev) => ({
                        ...prev,
                        [item.key]: e.target.checked,
                      }))
                    }
                    className="h-4 w-4 shrink-0 cursor-pointer accent-teal-600"
                  />
                </label>
              ))}
            </div>

            <div
              className={`rounded-xl border-l-4 p-3.5 ${
                khoranaRes.riskTier === 'intermediate_high'
                  ? 'border-amber-500 bg-amber-50/80 text-amber-950 dark:bg-amber-950/40 dark:text-amber-100'
                  : 'border-emerald-500 bg-emerald-50/80 text-emerald-950 dark:bg-emerald-950/35 dark:text-emerald-100'
              }`}
            >
              <p className="font-extrabold">{khoranaRes.label}</p>
              <p className="mt-1 leading-relaxed">{khoranaRes.recommendation}</p>
            </div>
          </div>
        </section>
      )}

      {/* B. PADUA & IMPROVE-BLEEDING SIDE-BY-SIDE */}
      {activeScore === 'padua_improve' && (
        <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
          {/* PADUA */}
          <section className="rounded-2xl border border-slate-200 bg-white p-4 shadow-xs dark:border-slate-800 dark:bg-[#111827]">
            <div className="mb-3 flex items-center justify-between gap-2 border-b border-slate-100 pb-3 dark:border-slate-800">
              <div>
                <h2 className="text-sm font-bold text-slate-900 dark:text-slate-50">
                  Thang điểm Padua (Nguy cơ VTE nội trú)
                </h2>
                <p className="text-[11px] text-slate-500">≥ 4 điểm = Nguy cơ cao</p>
              </div>
              <span
                className={`num-tabular rounded-xl px-2.5 py-1 text-xs font-extrabold ${
                  paduaRes.highRisk
                    ? 'bg-amber-100 text-amber-900 dark:bg-amber-950 dark:text-amber-300'
                    : 'bg-slate-100 text-slate-700 dark:bg-slate-800 dark:text-slate-300'
                }`}
              >
                {paduaRes.score} điểm
              </span>
            </div>

            <div className="space-y-1.5 text-xs">
              {(
                [
                  { k: 'activeCancer', l: 'Ung thư tiến triển (+3)' },
                  { k: 'previousVte', l: 'Tiền sử VTE (+3)' },
                  { k: 'reducedMobility3Days', l: 'Bất động ≥ 3 ngày (+3)' },
                  { k: 'thrombophilia', l: 'Bệnh tăng đông (+3)' },
                  { k: 'recentTraumaSurgery1Mo', l: 'Chấn thương / phẫu thuật ≤ 1 tháng (+2)' },
                  { k: 'ageGt70', l: 'Tuổi > 70 (+1)' },
                  { k: 'heartOrRespFailure', l: 'Suy tim hoặc suy hô hấp (+1)' },
                  { k: 'acuteMiOrStroke', l: 'NMCT cấp hoặc đột quỵ thiếu máu (+1)' },
                  { k: 'acuteInfectionOrRheum', l: 'Nhiễm khuẩn cấp hoặc bệnh khớp (+1)' },
                  { k: 'bmiGe30', l: 'Béo phì BMI ≥ 30 (+1)' },
                  { k: 'ongoingHormone', l: 'Đang điều trị hormone (+1)' },
                ] as { k: keyof PaduaInput; l: string }[]
              ).map((item) => (
                <label
                  key={item.k}
                  className="flex cursor-pointer items-center justify-between rounded-lg border border-slate-100 bg-slate-50/70 px-2.5 py-1.5 dark:border-slate-800 dark:bg-slate-900/50"
                >
                  <span className="text-slate-800 dark:text-slate-200">{item.l}</span>
                  <input
                    type="checkbox"
                    checked={padua[item.k]}
                    onChange={(e) =>
                      setPadua((prev) => ({ ...prev, [item.k]: e.target.checked }))
                    }
                    className="h-4 w-4 shrink-0 cursor-pointer accent-teal-600"
                  />
                </label>
              ))}
            </div>

            <div className="mt-3 rounded-xl border-l-4 border-teal-600 bg-teal-50/75 p-3 text-xs text-teal-950 dark:bg-teal-950/35 dark:text-teal-100">
              <p className="font-extrabold">{paduaRes.label}</p>
              <p className="mt-1 leading-relaxed">{paduaRes.recommendation}</p>
            </div>
          </section>

          {/* IMPROVE-BLEEDING */}
          <section className="rounded-2xl border border-slate-200 bg-white p-4 shadow-xs dark:border-slate-800 dark:bg-[#111827]">
            <div className="mb-3 flex items-center justify-between gap-2 border-b border-slate-100 pb-3 dark:border-slate-800">
              <div>
                <h2 className="text-sm font-bold text-slate-900 dark:text-slate-50">
                  IMPROVE-Bleeding (Nguy cơ chảy máu nội trú)
                </h2>
                <p className="text-[11px] text-slate-500">≥ 7 điểm = Chảy máu cao → Ưu tiên IPC</p>
              </div>
              <span
                className={`num-tabular rounded-xl px-2.5 py-1 text-xs font-extrabold ${
                  improveRes.highBleedRisk
                    ? 'bg-red-100 text-red-800 dark:bg-red-950 dark:text-red-300'
                    : 'bg-emerald-100 text-emerald-800 dark:bg-emerald-950 dark:text-emerald-300'
                }`}
              >
                {formatViNumber(improveRes.score, 1)} điểm
              </span>
            </div>

            <div className="space-y-1.5 text-xs">
              {(
                [
                  { k: 'activeGdu', l: 'Loét dạ dày–tá tràng tiến triển (+4,5)' },
                  { k: 'bleedWithin3Mo', l: 'Chảy máu trong vòng 3 tháng (+4)' },
                  { k: 'plateletsLt50', l: 'Tiểu cầu < 50 G/L (+4)' },
                  { k: 'ageGe85', l: 'Tuổi ≥ 85 (+3,5)' },
                  { k: 'hepaticFailureInrGt15', l: 'Suy gan (INR > 1,5) (+2,5)' },
                  { k: 'crClLt30', l: 'Suy thận nặng CrCl < 30 mL/phút (+2,5)' },
                  { k: 'icuAdmission', l: 'Đang nằm ICU / Hồi sức (+2,5)' },
                  { k: 'cvad', l: 'Đang đặt Catheter TM trung tâm CVAD (+2)' },
                  { k: 'rheumaticDisease', l: 'Bệnh thấp khớp (+2)' },
                  { k: 'activeCancer', l: 'Đang bị ung thư (+2)' },
                  { k: 'age40To84', l: 'Tuổi 40–84 (+1,5)' },
                  { k: 'maleSex', l: 'Nam giới (+1)' },
                  { k: 'crCl30To59', l: 'CrCl 30–59 mL/phút (+1)' },
                ] as { k: keyof ImproveBleedingInput; l: string }[]
              ).map((item) => (
                <label
                  key={item.k}
                  className="flex cursor-pointer items-center justify-between rounded-lg border border-slate-100 bg-slate-50/70 px-2.5 py-1.5 dark:border-slate-800 dark:bg-slate-900/50"
                >
                  <span className="text-slate-800 dark:text-slate-200">{item.l}</span>
                  <input
                    type="checkbox"
                    checked={improve[item.k]}
                    onChange={(e) =>
                      setImprove((prev) => ({
                        ...prev,
                        [item.k]: e.target.checked,
                      }))
                    }
                    className="h-4 w-4 shrink-0 cursor-pointer accent-rose-600"
                  />
                </label>
              ))}
            </div>

            <div
              className={`mt-3 rounded-xl border-l-4 p-3 text-xs ${
                improveRes.highBleedRisk
                  ? 'border-red-600 bg-red-50/85 text-red-950 dark:bg-red-950/45 dark:text-red-100'
                  : 'border-emerald-500 bg-emerald-50/75 text-emerald-950 dark:bg-emerald-950/35 dark:text-emerald-100'
              }`}
            >
              <p className="font-extrabold">{improveRes.label}</p>
              <p className="mt-1 leading-relaxed">{improveRes.recommendation}</p>
            </div>
          </section>
        </div>
      )}

      {/* C. sPESI & ACUTE PE RISK STRATIFICATION */}
      {activeScore === 'spesi' && (
        <section className="rounded-2xl border border-slate-200 bg-white p-4 shadow-xs sm:p-5 dark:border-slate-800 dark:bg-[#111827]">
          <div className="mb-4 flex flex-wrap items-center justify-between gap-2 border-b border-slate-100 pb-3 dark:border-slate-800">
            <div className="flex items-center gap-2">
              <HeartPulse className="h-5 w-5 text-rose-600 dark:text-rose-400" />
              <div>
                <h2 className="text-base font-bold text-slate-900 dark:text-slate-50">
                  Thang điểm sPESI &amp; Phân tầng nguy cơ Thuyên tắc phổi (PE cấp)
                </h2>
                <p className="text-xs text-slate-500 dark:text-slate-400">
                  Phân tầng 4 mức theo Hướng dẫn Bộ Y tế / ESC (Cao · TB–Cao · TB–Thấp · Thấp).
                </p>
              </div>
            </div>
            <span className="num-tabular rounded-xl bg-slate-100 px-3 py-1.5 text-sm font-extrabold text-slate-900 dark:bg-slate-800 dark:text-slate-100">
              sPESI = {spesiRes.score}/6
            </span>
          </div>

          <div className="space-y-3 text-xs">
            <label className="flex cursor-pointer items-center justify-between gap-3 rounded-xl border-2 border-red-300 bg-red-50/75 p-3 dark:border-red-800 dark:bg-red-950/40">
              <span className="font-extrabold text-red-900 dark:text-red-200">
                Rối loạn huyết động? (HATT &lt; 90 mmHg ≥ 15 phút / sốc tắc nghẽn / ngừng tuần hoàn)
              </span>
              <input
                type="checkbox"
                checked={spesi.hemodynamicInstability}
                onChange={(e) =>
                  setSpesi((prev) => ({
                    ...prev,
                    hemodynamicInstability: e.target.checked,
                  }))
                }
                className="h-4.5 w-4.5 shrink-0 cursor-pointer accent-red-600"
              />
            </label>

            <div className="grid grid-cols-1 gap-2 sm:grid-cols-2 lg:grid-cols-3">
              {(
                [
                  { k: 'ageGt80', l: 'Tuổi > 80 (+1)' },
                  { k: 'cancer', l: 'Tiền sử / đang bị Ung thư (+1)' },
                  { k: 'cardiopulmonaryDisease', l: 'Suy tim / bệnh phổi mạn (+1)' },
                  { k: 'heartRateGe110', l: 'Mạch ≥ 110 lần/phút (+1)' },
                  { k: 'sbpLt100', l: 'HATT < 100 mmHg (+1)' },
                  { k: 'spo2Lt90', l: 'SpO₂ < 90% (+1)' },
                ] as { k: keyof SpesiInput; l: string }[]
              ).map((item) => (
                <label
                  key={item.k}
                  className="flex cursor-pointer items-center justify-between rounded-xl border border-slate-200 bg-slate-50/60 px-3 py-2 dark:border-slate-800 dark:bg-slate-900/50"
                >
                  <span className="font-semibold text-slate-800 dark:text-slate-200">
                    {item.l}
                  </span>
                  <input
                    type="checkbox"
                    checked={Boolean(spesi[item.k])}
                    onChange={(e) =>
                      setSpesi((prev) => ({
                        ...prev,
                        [item.k]: e.target.checked,
                      }))
                    }
                    className="h-4 w-4 shrink-0 cursor-pointer accent-teal-600"
                  />
                </label>
              ))}
            </div>

            <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
              <label className="flex cursor-pointer items-center justify-between rounded-xl border border-amber-200 bg-amber-50/50 px-3 py-2.5 dark:border-amber-900/70 dark:bg-amber-950/30">
                <span className="font-bold text-amber-950 dark:text-amber-200">
                  Giãn / rối loạn chức năng thất phải (SA tim hoặc CTPA)
                </span>
                <input
                  type="checkbox"
                  checked={spesi.rvDysfunction}
                  onChange={(e) =>
                    setSpesi((prev) => ({
                      ...prev,
                      rvDysfunction: e.target.checked,
                    }))
                  }
                  className="h-4 w-4 shrink-0 cursor-pointer accent-amber-600"
                />
              </label>
              <label className="flex cursor-pointer items-center justify-between rounded-xl border border-amber-200 bg-amber-50/50 px-3 py-2.5 dark:border-amber-900/70 dark:bg-amber-950/30">
                <span className="font-bold text-amber-950 dark:text-amber-200">
                  Tăng dấu ấn tim (Troponin hoặc NT-proBNP)
                </span>
                <input
                  type="checkbox"
                  checked={spesi.elevatedTroponinOrBnp}
                  onChange={(e) =>
                    setSpesi((prev) => ({
                      ...prev,
                      elevatedTroponinOrBnp: e.target.checked,
                    }))
                  }
                  className="h-4 w-4 shrink-0 cursor-pointer accent-amber-600"
                />
              </label>
            </div>

            <div
              className={`rounded-xl border-l-4 p-3.5 ${
                spesiRes.tier === 'high'
                  ? 'border-red-600 bg-red-50 text-red-950 dark:bg-red-950/55 dark:text-red-100'
                  : spesiRes.tier === 'intermediate_high'
                    ? 'border-amber-500 bg-amber-50 text-amber-950 dark:bg-amber-950/45 dark:text-amber-100'
                    : 'border-teal-600 bg-teal-50 text-teal-950 dark:bg-teal-950/40 dark:text-teal-100'
              }`}
            >
              <p className="font-extrabold uppercase">{spesiRes.label}</p>
              <p className="mt-1 leading-relaxed">{spesiRes.action}</p>
            </div>
          </div>
        </section>
      )}

      {/* D. 4T SCORE (HIT SCREENING) */}
      {activeScore === 'four_t' && (
        <section className="rounded-2xl border border-slate-200 bg-white p-4 shadow-xs sm:p-5 dark:border-slate-800 dark:bg-[#111827]">
          <div className="mb-4 flex flex-wrap items-center justify-between gap-2 border-b border-slate-100 pb-3 dark:border-slate-800">
            <div className="flex items-center gap-2">
              <Activity className="h-5 w-5 text-red-600 dark:text-red-400" />
              <div>
                <h2 className="text-base font-bold text-slate-900 dark:text-slate-50">
                  Thang điểm 4T — Đánh giá Giảm tiểu cầu do Heparin (HIT)
                </h2>
                <p className="text-xs text-slate-500 dark:text-slate-400">
                  ≥ 4 điểm: NGỪNG NGAY mọi nguồn Heparin (kể cả tráng catheter), gửi PF4-ELISA &amp; đổi chống đông không Heparin.
                </p>
              </div>
            </div>
            <span
              className={`num-tabular rounded-xl px-3 py-1.5 text-sm font-extrabold ${
                fourTRes.score >= 4
                  ? 'bg-red-600 text-white'
                  : 'bg-emerald-100 text-emerald-900 dark:bg-emerald-950 dark:text-emerald-300'
              }`}
            >
              4T = {fourTRes.score}/8
            </span>
          </div>

          <div className="space-y-3 text-xs">
            {(
              [
                {
                  field: 'thrombocytopenia',
                  title: '1. Thrombocytopenia (Mức giảm tiểu cầu)',
                  opts: [
                    { v: 2, t: '+2: Giảm > 50% & đáy ≥ 20 G/L' },
                    { v: 1, t: '+1: Giảm 30–50% hoặc đáy 10–19 G/L' },
                    { v: 0, t: '0: Giảm < 30% hoặc đáy < 10 G/L' },
                  ],
                },
                {
                  field: 'timing',
                  title: '2. Timing (Thời điểm giảm tiểu cầu sau Heparin)',
                  opts: [
                    { v: 2, t: '+2: Ngày 5–10 hoặc ≤ 1 ngày (dùng trong 30 ngày qua)' },
                    { v: 1, t: '+1: > 10 ngày hoặc ≤ 1 ngày (dùng 30–100 ngày qua)' },
                    { v: 0, t: '0: ≤ 4 ngày không tiền sử dùng Heparin gần đây' },
                  ],
                },
                {
                  field: 'thrombosis',
                  title: '3. Thrombosis (Huyết khối hoặc biến chứng da/toàn thân)',
                  opts: [
                    { v: 2, t: '+2: Huyết khối mới / hoại tử da / phản ứng toàn thân' },
                    { v: 1, t: '+1: Huyết khối tiến triển hoặc tái phát' },
                    { v: 0, t: '0: Không có' },
                  ],
                },
                {
                  field: 'otherCauses',
                  title: '4. oTher causes (Nguyên nhân giảm tiểu cầu khác)',
                  opts: [
                    { v: 2, t: '+2: Không có nguyên nhân nào khác' },
                    { v: 1, t: '+1: Có thể có nguyên nhân khác' },
                    { v: 0, t: '0: Rõ ràng có nguyên nhân khác (vd: hóa trị, nhiễm khuẩn)' },
                  ],
                },
              ] as const
            ).map((group) => (
              <div key={group.field}>
                <span className="mb-1.5 block font-bold text-slate-800 dark:text-slate-200">
                  {group.title}
                </span>
                <div className="grid grid-cols-1 gap-1.5 sm:grid-cols-3">
                  {group.opts.map((o) => {
                    const active = fourT[group.field] === o.v;
                    return (
                      <button
                        key={o.v}
                        type="button"
                        onClick={() =>
                          setFourT((prev) => ({ ...prev, [group.field]: o.v }))
                        }
                        className={`rounded-xl border p-2.5 text-left transition ${
                          active
                            ? o.v === 2
                              ? 'border-red-500 bg-red-50 font-bold text-red-900 ring-1 ring-red-500 dark:bg-red-950/50 dark:text-red-100'
                              : 'border-teal-600 bg-teal-50 font-bold text-teal-900 ring-1 ring-teal-600 dark:bg-teal-950/50 dark:text-teal-100'
                            : 'border-slate-200 bg-slate-50/70 text-slate-700 dark:border-slate-800 dark:bg-slate-900/50 dark:text-slate-300'
                        }`}
                      >
                        {o.t}
                      </button>
                    );
                  })}
                </div>
              </div>
            ))}

            <div
              className={`flex items-start gap-2.5 rounded-xl border-l-4 p-3.5 ${
                fourTRes.score >= 4
                  ? 'border-red-600 bg-red-50 text-red-950 dark:bg-red-950/55 dark:text-red-100'
                  : 'border-emerald-500 bg-emerald-50 text-emerald-950 dark:bg-emerald-950/35 dark:text-emerald-100'
              }`}
            >
              {fourTRes.score >= 4 ? (
                <AlertOctagon className="mt-0.5 h-5 w-5 shrink-0 text-red-600 dark:text-red-400" />
              ) : (
                <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-emerald-600 dark:text-emerald-400" />
              )}
              <div>
                <p className="font-extrabold uppercase">{fourTRes.label}</p>
                <p className="mt-1 leading-relaxed">{fourTRes.action}</p>
              </div>
            </div>
          </div>
        </section>
      )}

      {/* DIAGNOSTIC GOLDEN RULES & 4 CAT RISK FACTOR GROUPS (Spec Section 2.1) */}
      <section className="rounded-2xl border border-slate-200 bg-white p-4 shadow-xs sm:p-5 dark:border-slate-800 dark:bg-[#111827]">
        <div className="mb-3 flex items-center gap-2 border-b border-slate-100 pb-3 dark:border-slate-800">
          <Stethoscope className="h-5 w-5 text-teal-600 dark:text-teal-400" />
          <h2 className="text-base font-bold text-slate-900 dark:text-slate-50">
            Quy tắc Chẩn đoán đặc thù (ESMO 2023 · NCCN 1.2026) &amp; 4 nhóm nguy cơ CAT
          </h2>
        </div>

        <div className="mb-3.5 flex items-start gap-2.5 rounded-xl border-l-4 border-amber-500 bg-amber-50/80 p-3 text-xs text-amber-950 dark:bg-amber-950/35 dark:text-amber-100">
          <AlertTriangle className="mt-0.5 h-4.5 w-4.5 shrink-0 text-amber-600 dark:text-amber-400" />
          <div className="space-y-1 leading-relaxed">
            <p>
              <strong>Nguyên tắc vàng:</strong> Ở BN ung thư, <strong>D-dimer thường dương tính giả</strong> và Wells/Geneva có hiệu năng loại trừ kém → <strong>Đi thẳng vào chẩn đoán hình ảnh xác định</strong>:
            </p>
            <p>
              • <strong>Nghi DVT:</strong> <strong>Siêu âm Duplex tĩnh mạch có nghiệm pháp ấn (CUS)</strong> hàng 1 (CTV/MRV nếu nghi tầng chậu–IVC).
            </p>
            <p>
              • <strong>Nghi PE:</strong> <strong>Chụp CT động mạch phổi có cản quang (CTPA)</strong> hàng 1 (V/Q nếu CCĐ cản quang; siêu âm tim tại giường nếu tụt HA).
            </p>
            <p>
              • <strong>Huyết khối tình cờ (Incidental DVT / PE):</strong> Điều trị <strong>giống hệt huyết khối có triệu chứng</strong> (trừ PE dưới phân thùy đơn độc không kèm DVT &amp; nguy cơ chảy máu cao).
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 gap-2.5 text-xs sm:grid-cols-2 lg:grid-cols-4">
          {[
            {
              title: '1. Yếu tố Khối u',
              body: 'Tụy, dạ dày, não, phổi, phụ khoa, thận, u lympho, đa u tủy; giai đoạn di căn xa (OR ≈ 19,8).',
            },
            {
              title: '2. Yếu tố Điều trị',
              body: 'Đại phẫu ung thư (tăng ~22 lần), hóa trị (Cisplatin, 5-FU, IMiD + Dexa), kháng sinh mạch, Tamoxifen, ESA, CVAD.',
            },
            {
              title: '3. Yếu tố Bệnh nhân',
              body: 'Tiền sử VTE, bất động kéo dài, nhiễm trùng cấp, béo phì, tuổi cao, bệnh đồng mắc.',
            },
            {
              title: '4. Yếu tố Sinh học',
              body: 'Tiểu cầu ≥ 350 G/L, bạch cầu > 11 G/L, Hb < 10 g/dL (các biến số cốt lõi của Khorana).',
            },
          ].map((card) => (
            <div
              key={card.title}
              className="rounded-xl border border-slate-200 bg-slate-50/70 p-3 dark:border-slate-800 dark:bg-slate-900/50"
            >
              <strong className="flex items-center gap-1.5 text-teal-800 dark:text-teal-300">
                <ClipboardList className="h-3.5 w-3.5" />
                {card.title}
              </strong>
              <p className="mt-1.5 text-[11px] leading-relaxed text-slate-700 dark:text-slate-300">
                {card.body}
              </p>
            </div>
          ))}
        </div>

        <div className="mt-3.5 flex flex-wrap items-center justify-between gap-2 border-t border-slate-100 pt-3 dark:border-slate-800">
          <p className="flex items-center gap-1.5 text-[11px] text-slate-500 dark:text-slate-400">
            <Info className="h-3.5 w-3.5 shrink-0" />
            Các thông số Cân nặng/BMI, CrCl, PLT, Vị trí u và Gan bạn nhập ở tab Chọn Thuốc &amp; Tính Liều sẽ tự động đồng bộ vào các thang điểm trên.
          </p>
          <button
            type="button"
            onClick={() => onNavigateTab('calculator')}
            className="inline-flex items-center gap-1.5 rounded-xl bg-teal-700 px-3.5 py-2 text-xs font-bold text-white shadow-xs transition hover:bg-teal-800 dark:bg-teal-500 dark:text-slate-950 dark:hover:bg-teal-400"
          >
            <Calculator className="h-3.5 w-3.5" />
            Tiếp theo: Chọn Thuốc &amp; Tính Liều
            <ArrowRight className="h-3.5 w-3.5" />
          </button>
        </div>
      </section>
    </div>
  );
}
