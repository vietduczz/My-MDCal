import { useState } from 'react';
import {
  AlertOctagon,
  AlertTriangle,
  ArrowDownCircle,
  Calculator,
  ChevronDown,
  ChevronUp,
  Info,
  RotateCcw,
  ShieldAlert,
  Sparkles,
  UserCheck,
} from 'lucide-react';
import { formatViNumber } from '../../../utils/format';
import { BREAST_SYSTEMIC_PRESETS } from '../constants';
import { MENOPAUSE_CRITERIA_BINVO } from '../data/referenceTables';
import type {
  BreastSystemicFormState,
  BreastSystemicPlanResult,
  ErStatus,
  Her2Status,
  HistologicGrade,
  HistologyType,
  MammaPrintResult,
  MenopauseStatus,
  NStage,
  PatientSex,
  PdL1Status,
  PregnancyStatus,
  PrStatus,
  ScrUnit,
  TStage,
  TreatmentSetting,
} from '../types';
import { RegimenCard } from './RegimenCard';
import {
  DARK_SAFE_INPUT_CLASS,
  DARK_SAFE_OPTION_CLASS,
  TONE_BADGE_CLASSES,
} from './toneStyles';

interface PlannerCalculatorTabProps {
  form: BreastSystemicFormState;
  setForm: React.Dispatch<React.SetStateAction<BreastSystemicFormState>>;
  result: BreastSystemicPlanResult;
  onReset: () => void;
}

export function PlannerCalculatorTab({
  form,
  setForm,
  result,
  onReset,
}: PlannerCalculatorTabProps) {
  const [showMenopauseGuide, setShowMenopauseGuide] = useState(false);

  const updateField = <K extends keyof BreastSystemicFormState>(
    key: K,
    value: BreastSystemicFormState[K]
  ) => {
    setForm((prev) => ({ ...prev, [key]: value }));
  };

  const isMetastatic =
    form.setting === 'metastatic_1l' ||
    form.setting === 'metastatic_2l' ||
    form.setting === 'metastatic_3l_plus';
  const isPostNac =
    form.setting === 'adjuvant_post_nac_pcr' ||
    form.setting === 'adjuvant_post_nac_residual';
  const isEarlyStage =
    form.setting === 'neoadjuvant' || form.setting === 'adjuvant_upfront';

  const totalRegimens =
    (result.boneModifyingRegimen ? 1 : 0) +
    result.preferredRegimens.length +
    result.alternativeRegimens.length +
    result.addonRegimens.length;

  const { metrics, subtype } = result;

  return (
    <div className="space-y-6">
      {/* Quick Presets Bar */}
      <section className="rounded-2xl border border-slate-200 bg-white p-4 shadow-xs dark:border-slate-800 dark:bg-slate-900/90">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <Sparkles className="h-4 w-4 text-violet-600 dark:text-violet-400" />
            <span className="text-xs font-extrabold uppercase tracking-wider text-slate-600 dark:text-slate-300">
              Nạp nhanh ca lâm sàng mẫu
            </span>
          </div>
          <button
            type="button"
            onClick={onReset}
            className="inline-flex items-center gap-1.5 rounded-lg border border-slate-300 bg-slate-50 px-2.5 py-1 text-xs font-semibold text-slate-700 transition hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200 dark:hover:bg-slate-700"
          >
            <RotateCcw className="h-3.5 w-3.5" />
            Đặt lại
          </button>
        </div>

        <div className="mt-2.5 flex flex-wrap gap-2">
          {BREAST_SYSTEMIC_PRESETS.map((preset) => (
            <button
              key={preset.id}
              type="button"
              onClick={() => setForm(preset.form)}
              className="inline-flex items-center gap-1.5 rounded-xl border border-violet-200/90 bg-violet-50/75 px-3 py-1.5 text-xs font-semibold text-violet-900 transition hover:border-violet-400 hover:bg-violet-100 dark:border-violet-500/35 dark:bg-violet-950/40 dark:text-violet-100 dark:hover:bg-violet-900/60"
            >
              <span>{preset.label}</span>
              <span className="rounded-md bg-violet-600 px-1.5 py-0.5 text-[10px] font-bold text-white dark:bg-violet-500">
                {preset.badge}
              </span>
            </button>
          ))}
        </div>
      </section>

      {/* Live Anthropometric Big Tiles: BSA / CrCl / Calvert Carboplatin */}
      <section className="grid gap-3 md:grid-cols-3">
        <div className="rounded-2xl border border-violet-300/90 bg-gradient-to-br from-violet-50 to-fuchsia-50/60 p-4 shadow-xs dark:border-violet-500/40 dark:from-violet-950/60 dark:to-slate-900">
          <div className="text-[11px] font-extrabold uppercase tracking-wider text-violet-700 dark:text-violet-300">
            Diện tích da (BSA · Mosteller)
          </div>
          <div className="mt-1 text-2xl font-black tracking-tight text-violet-950 sm:text-3xl dark:text-violet-100">
            {metrics.bsaM2 !== null
              ? `${formatViNumber(metrics.bsaM2, 2)} m²`
              : '—'}
          </div>
          <div className="mt-1 text-xs text-slate-600 dark:text-slate-300">
            {metrics.heightCm && metrics.weightKg
              ? `Cao ${formatViNumber(metrics.heightCm, 0)} cm · Nặng ${formatViNumber(metrics.weightKg, 1)} kg`
              : 'Nhập chiều cao & cân nặng bên dưới'}
          </div>
        </div>

        <div
          className={`rounded-2xl border p-4 shadow-xs ${
            metrics.crclMlMin !== null && metrics.crclMlMin < 50
              ? 'border-amber-300 bg-gradient-to-br from-amber-50 to-orange-50/60 dark:border-amber-500/40 dark:from-amber-950/55 dark:to-slate-900'
              : 'border-sky-300/90 bg-gradient-to-br from-sky-50 to-cyan-50/60 dark:border-sky-500/40 dark:from-sky-950/55 dark:to-slate-900'
          }`}
        >
          <div className="text-[11px] font-extrabold uppercase tracking-wider text-sky-800 dark:text-sky-300">
            CrCl (Cockcroft–Gault)
          </div>
          <div className="mt-1 text-2xl font-black tracking-tight text-sky-950 sm:text-3xl dark:text-sky-100">
            {metrics.crclMlMin !== null
              ? `${formatViNumber(metrics.crclMlMin, 1)} mL/phút`
              : '—'}
          </div>
          <div className="mt-1 text-xs font-medium text-slate-700 dark:text-slate-300">
            {metrics.isCrclCappedAt125
              ? 'Trần FDA Calvert: dùng 125 mL/phút'
              : metrics.crclMlMin !== null && metrics.crclMlMin < 50
                ? '⚠️ CrCl < 50 mL/phút (yếu tố nguy cơ G-CSF)'
                : metrics.scrMgDl !== null
                  ? `SCr = ${formatViNumber(metrics.scrMgDl, 2)} mg/dL`
                  : 'Nhập tuổi, cân nặng & Creatinin'}
          </div>
        </div>

        <div className="rounded-2xl border border-emerald-300/90 bg-gradient-to-br from-emerald-50 to-teal-50/60 p-4 shadow-xs dark:border-emerald-500/40 dark:from-emerald-950/55 dark:to-slate-900">
          <div className="text-[11px] font-extrabold uppercase tracking-wider text-emerald-800 dark:text-emerald-300">
            Carboplatin (Calvert · Trần 125)
          </div>
          <div className="mt-1.5 grid grid-cols-2 gap-x-3 gap-y-1 text-xs sm:text-sm">
            <div className="flex items-center justify-between rounded-lg bg-white/80 px-2 py-1 dark:bg-slate-900/75">
              <span className="font-semibold text-slate-600 dark:text-slate-300">AUC 6:</span>
              <strong className="font-extrabold text-emerald-900 dark:text-emerald-200">
                {metrics.carboplatinAuc6Mg !== null ? `${metrics.carboplatinAuc6Mg} mg` : '—'}
              </strong>
            </div>
            <div className="flex items-center justify-between rounded-lg bg-white/80 px-2 py-1 dark:bg-slate-900/75">
              <span className="font-semibold text-slate-600 dark:text-slate-300">AUC 5:</span>
              <strong className="font-extrabold text-emerald-900 dark:text-emerald-200">
                {metrics.carboplatinAuc5Mg !== null ? `${metrics.carboplatinAuc5Mg} mg` : '—'}
              </strong>
            </div>
            <div className="flex items-center justify-between rounded-lg bg-white/80 px-2 py-1 dark:bg-slate-900/75">
              <span className="font-semibold text-slate-600 dark:text-slate-300">AUC 2:</span>
              <strong className="font-extrabold text-emerald-900 dark:text-emerald-200">
                {metrics.carboplatinAuc2Mg !== null ? `${metrics.carboplatinAuc2Mg} mg` : '—'}
              </strong>
            </div>
            <div className="flex items-center justify-between rounded-lg bg-white/80 px-2 py-1 dark:bg-slate-900/75">
              <span className="font-semibold text-slate-600 dark:text-slate-300">AUC 1,5:</span>
              <strong className="font-extrabold text-emerald-900 dark:text-emerald-200">
                {metrics.carboplatinAuc15Mg !== null ? `${metrics.carboplatinAuc15Mg} mg` : '—'}
              </strong>
            </div>
          </div>
        </div>
      </section>

      {/* 4-Section Patient Input Form */}
      <section className="rounded-2xl border border-slate-200 bg-white p-4 shadow-xs sm:p-5 dark:border-slate-800 dark:bg-slate-900/90">
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-200 pb-3 dark:border-slate-800">
          <div className="flex items-center gap-2">
            <Calculator className="h-5 w-5 text-violet-600 dark:text-violet-400" />
            <h3 className="text-base font-extrabold text-slate-900 sm:text-lg dark:text-slate-50">
              Nhập Thông Tin Bệnh Nhân (Tự động gợi ý phác đồ & tính liều từng thuốc)
            </h3>
          </div>
          <a
            href="#recommended-regimens-output"
            onClick={(e) => {
              e.preventDefault();
              document
                .getElementById('recommended-regimens-output')
                ?.scrollIntoView({ behavior: 'smooth' });
            }}
            className="inline-flex items-center gap-1.5 rounded-xl bg-violet-600 px-3 py-1.5 text-xs font-bold text-white shadow-xs transition hover:bg-violet-700 dark:bg-violet-500 dark:hover:bg-violet-400"
          >
            <ArrowDownCircle className="h-3.5 w-3.5" />
            Xem {totalRegimens} phác đồ gợi ý
          </a>
        </div>

        <div className="mt-5 space-y-6">
          {/* Group 1: Demographics & Anthropometrics */}
          <div>
            <h4 className="text-xs font-extrabold uppercase tracking-wider text-violet-700 dark:text-violet-300">
              1. Đặc điểm Bệnh nhân & Nhân trắc (Tính BSA · CrCl · Carboplatin)
            </h4>
            <div className="mt-3 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
              <div>
                <label className="mb-1 block text-xs font-bold text-slate-700 dark:text-slate-200">
                  Tuổi (năm)
                </label>
                <input
                  type="text"
                  inputMode="decimal"
                  value={form.age}
                  onChange={(e) => updateField('age', e.target.value)}
                  placeholder="VD: 52"
                  className={DARK_SAFE_INPUT_CLASS}
                />
              </div>

              <div>
                <label className="mb-1 block text-xs font-bold text-slate-700 dark:text-slate-200">
                  Giới tính
                </label>
                <select
                  value={form.sex}
                  onChange={(e) => {
                    const nextSex = e.target.value as PatientSex;
                    setForm((prev) => ({
                      ...prev,
                      sex: nextSex,
                      pregnancy: nextSex === 'male' ? 'none' : prev.pregnancy,
                    }));
                  }}
                  className={DARK_SAFE_INPUT_CLASS}
                >
                  <option value="female" className={DARK_SAFE_OPTION_CLASS}>
                    Nữ giới
                  </option>
                  <option value="male" className={DARK_SAFE_OPTION_CLASS}>
                    Nam giới (Nhánh BINV-J)
                  </option>
                </select>
              </div>

              <div>
                <label className="mb-1 block text-xs font-bold text-slate-700 dark:text-slate-200">
                  Chiều cao (cm)
                </label>
                <input
                  type="text"
                  inputMode="decimal"
                  value={form.heightCm}
                  onChange={(e) => updateField('heightCm', e.target.value)}
                  placeholder="VD: 158"
                  className={DARK_SAFE_INPUT_CLASS}
                />
              </div>

              <div>
                <label className="mb-1 block text-xs font-bold text-slate-700 dark:text-slate-200">
                  Cân nặng (kg)
                </label>
                <input
                  type="text"
                  inputMode="decimal"
                  value={form.weightKg}
                  onChange={(e) => updateField('weightKg', e.target.value)}
                  placeholder="VD: 56"
                  className={DARK_SAFE_INPUT_CLASS}
                />
              </div>

              <div className="sm:col-span-2">
                <label className="mb-1 block text-xs font-bold text-slate-700 dark:text-slate-200">
                  Creatinin huyết thanh (SCr)
                </label>
                <div className="flex gap-2">
                  <input
                    type="text"
                    inputMode="decimal"
                    value={form.scrValue}
                    onChange={(e) => updateField('scrValue', e.target.value)}
                    placeholder={form.scrUnit === 'umol_L' ? 'VD: 72' : 'VD: 0,85'}
                    className={DARK_SAFE_INPUT_CLASS}
                  />
                  <select
                    aria-label="Đơn vị Creatinin"
                    value={form.scrUnit}
                    onChange={(e) =>
                      updateField('scrUnit', e.target.value as ScrUnit)
                    }
                    className={`${DARK_SAFE_INPUT_CLASS} max-w-[130px]`}
                  >
                    <option value="umol_L" className={DARK_SAFE_OPTION_CLASS}>
                      µmol/L
                    </option>
                    <option value="mg_dL" className={DARK_SAFE_OPTION_CLASS}>
                      mg/dL
                    </option>
                  </select>
                </div>
              </div>

              {form.sex === 'female' && (
                <>
                  <div>
                    <div className="mb-1 flex items-center justify-between gap-1">
                      <label className="text-xs font-bold text-slate-700 dark:text-slate-200">
                        Tình trạng mãn kinh
                      </label>
                      <button
                        type="button"
                        onClick={() => setShowMenopauseGuide((v) => !v)}
                        className="inline-flex items-center gap-0.5 text-[11px] font-bold text-violet-700 hover:underline dark:text-violet-300"
                      >
                        BINV-O
                        {showMenopauseGuide ? (
                          <ChevronUp className="h-3 w-3" />
                        ) : (
                          <ChevronDown className="h-3 w-3" />
                        )}
                      </button>
                    </div>
                    <select
                      value={form.menopause}
                      onChange={(e) =>
                        updateField(
                          'menopause',
                          e.target.value as MenopauseStatus
                        )
                      }
                      className={DARK_SAFE_INPUT_CLASS}
                    >
                      <option value="premenopausal" className={DARK_SAFE_OPTION_CLASS}>
                        Chưa mãn kinh
                      </option>
                      <option value="postmenopausal" className={DARK_SAFE_OPTION_CLASS}>
                        Đã mãn kinh
                      </option>
                      <option value="unknown" className={DARK_SAFE_OPTION_CLASS}>
                        Không rõ (Kiểm tra BINV-O)
                      </option>
                    </select>
                  </div>

                  <div>
                    <label className="mb-1 block text-xs font-bold text-slate-700 dark:text-slate-200">
                      Mang thai (PREG-1/2)
                    </label>
                    <select
                      value={form.pregnancy}
                      onChange={(e) =>
                        updateField(
                          'pregnancy',
                          e.target.value as PregnancyStatus
                        )
                      }
                      className={DARK_SAFE_INPUT_CLASS}
                    >
                      <option value="none" className={DARK_SAFE_OPTION_CLASS}>
                        Không mang thai
                      </option>
                      <option value="trimester_1" className={DARK_SAFE_OPTION_CLASS}>
                        Quý 1 (≤ 12 tuần — CẤM hóa trị)
                      </option>
                      <option value="trimester_2_3_le35" className={DARK_SAFE_OPTION_CLASS}>
                        Quý 2–3 (≤ 35 tuần — AC / wP)
                      </option>
                      <option value="gt_35w" className={DARK_SAFE_OPTION_CLASS}>
                        &gt; 35 tuần (Ngừng hóa trị)
                      </option>
                    </select>
                  </div>
                </>
              )}
            </div>

            {showMenopauseGuide && form.sex === 'female' && (
              <div className="mt-3 rounded-xl border border-violet-200 bg-violet-50/75 p-3.5 text-xs text-slate-800 dark:border-violet-500/35 dark:bg-violet-950/40 dark:text-slate-200">
                <div className="font-extrabold text-violet-900 dark:text-violet-200">
                  Tiêu chuẩn xác định Đã mãn kinh (NCCN BINV-O — thỏa mãn ≥ 1 tiêu chí):
                </div>
                <ul className="mt-1.5 space-y-1 pl-4 list-disc">
                  {MENOPAUSE_CRITERIA_BINVO.criteria.map((c, idx) => (
                    <li key={idx}>{c}</li>
                  ))}
                </ul>
                <p className="mt-2 font-semibold text-amber-900 dark:text-amber-200">
                  ⚠️ {MENOPAUSE_CRITERIA_BINVO.warning}
                </p>
              </div>
            )}
          </div>

          {/* Group 2: Diagnosis & Setting */}
          <div className="border-t border-slate-200 pt-5 dark:border-slate-800">
            <h4 className="text-xs font-extrabold uppercase tracking-wider text-violet-700 dark:text-violet-300">
              2. Bối cảnh Điều trị, Mô bệnh học & Giai đoạn
            </h4>
            <div className="mt-3 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
              <div className="sm:col-span-2">
                <label className="mb-1 block text-xs font-bold text-slate-700 dark:text-slate-200">
                  Bối cảnh điều trị
                </label>
                <select
                  value={form.setting}
                  onChange={(e) =>
                    updateField('setting', e.target.value as TreatmentSetting)
                  }
                  className={DARK_SAFE_INPUT_CLASS}
                >
                  <option value="dcis" className={DARK_SAFE_OPTION_CLASS}>
                    GĐ 0 — DCIS (TisN0M0)
                  </option>
                  <option value="neoadjuvant" className={DARK_SAFE_OPTION_CLASS}>
                    GĐ I–III: Tân bổ trợ (Trước phẫu thuật)
                  </option>
                  <option value="adjuvant_upfront" className={DARK_SAFE_OPTION_CLASS}>
                    GĐ I–III: Bổ trợ sau phẫu thuật ngay
                  </option>
                  <option value="adjuvant_post_nac_pcr" className={DARK_SAFE_OPTION_CLASS}>
                    GĐ I–III: Bổ trợ sau Tân bổ trợ — Đạt pCR (ypT0/Tis ypN0)
                  </option>
                  <option value="adjuvant_post_nac_residual" className={DARK_SAFE_OPTION_CLASS}>
                    GĐ I–III: Bổ trợ sau Tân bổ trợ — Còn u tồn dư (ypT1–4 / ypN+)
                  </option>
                  <option value="metastatic_1l" className={DARK_SAFE_OPTION_CLASS}>
                    GĐ IV Di căn / Tái phát không mổ được — Bước 1
                  </option>
                  <option value="metastatic_2l" className={DARK_SAFE_OPTION_CLASS}>
                    GĐ IV Di căn — Bước 2
                  </option>
                  <option value="metastatic_3l_plus" className={DARK_SAFE_OPTION_CLASS}>
                    GĐ IV Di căn — Bước 3+ / Bước 4+
                  </option>
                </select>
              </div>

              <div className="sm:col-span-2">
                <label className="mb-1 block text-xs font-bold text-slate-700 dark:text-slate-200">
                  Thể mô bệnh học
                </label>
                <select
                  value={form.histology}
                  onChange={(e) =>
                    updateField('histology', e.target.value as HistologyType)
                  }
                  className={DARK_SAFE_INPUT_CLASS}
                >
                  <option value="common_nst" className={DARK_SAFE_OPTION_CLASS}>
                    Thường gặp (NST/Ống, Tiểu thùy, Hỗn hợp, Vi nhú...)
                  </option>
                  <option value="favorable_hr_pos" className={DARK_SAFE_OPTION_CLASS}>
                    Thể tiên lượng tốt HR+ (Ống nhỏ, Nhầy, Mặt sàng &gt;90%)
                  </option>
                  <option value="favorable_tnbc" className={DARK_SAFE_OPTION_CLASS}>
                    Thể tiên lượng tốt TNBC (Tuyến nang, Chế tiết, Dị sản độ thấp)
                  </option>
                  <option value="ibc_t4d" className={DARK_SAFE_OPTION_CLASS}>
                    Thể viêm (IBC — T4d · Bắt buộc tân bổ trợ)
                  </option>
                </select>
              </div>

              {(isEarlyStage || isPostNac) && (
                <>
                  <div>
                    <label className="mb-1 block text-xs font-bold text-slate-700 dark:text-slate-200">
                      Giai đoạn T (ban đầu / sau mổ)
                    </label>
                    <select
                      value={form.tStage}
                      onChange={(e) => updateField('tStage', e.target.value as TStage)}
                      className={DARK_SAFE_INPUT_CLASS}
                    >
                      <option value="T1mi" className={DARK_SAFE_OPTION_CLASS}>T1mi (≤ 1 mm)</option>
                      <option value="T1a" className={DARK_SAFE_OPTION_CLASS}>T1a (≤ 0,5 cm)</option>
                      <option value="T1b" className={DARK_SAFE_OPTION_CLASS}>T1b (0,6–1,0 cm)</option>
                      <option value="T1c" className={DARK_SAFE_OPTION_CLASS}>T1c (1,1–2,0 cm)</option>
                      <option value="T2" className={DARK_SAFE_OPTION_CLASS}>T2 (2,1–5,0 cm)</option>
                      <option value="T3" className={DARK_SAFE_OPTION_CLASS}>T3 (&gt; 5,0 cm)</option>
                      <option value="T4" className={DARK_SAFE_OPTION_CLASS}>T4 (Thành ngực / Da / IBC)</option>
                    </select>
                  </div>

                  <div>
                    <label className="mb-1 block text-xs font-bold text-slate-700 dark:text-slate-200">
                      Giai đoạn Hạch N
                    </label>
                    <select
                      value={form.nStage}
                      onChange={(e) => updateField('nStage', e.target.value as NStage)}
                      className={DARK_SAFE_INPUT_CLASS}
                    >
                      <option value="N0" className={DARK_SAFE_OPTION_CLASS}>N0 (Âm tính)</option>
                      <option value="N1mi" className={DARK_SAFE_OPTION_CLASS}>N1mi (Vi di căn 0,2–2 mm)</option>
                      <option value="N1" className={DARK_SAFE_OPTION_CLASS}>N1 (1–3 hạch đại thể)</option>
                      <option value="N2" className={DARK_SAFE_OPTION_CLASS}>N2 (4–9 hạch)</option>
                      <option value="N3" className={DARK_SAFE_OPTION_CLASS}>N3 (≥ 10 hạch / Thượng đòn)</option>
                    </select>
                  </div>

                  <div>
                    <label className="mb-1 block text-xs font-bold text-slate-700 dark:text-slate-200">
                      Độ mô học (Grade)
                    </label>
                    <select
                      value={form.grade}
                      onChange={(e) =>
                        updateField('grade', Number(e.target.value) as HistologicGrade)
                      }
                      className={DARK_SAFE_INPUT_CLASS}
                    >
                      <option value={1} className={DARK_SAFE_OPTION_CLASS}>Grade 1 (Biệt hóa cao)</option>
                      <option value={2} className={DARK_SAFE_OPTION_CLASS}>Grade 2 (Biệt hóa vừa)</option>
                      <option value={3} className={DARK_SAFE_OPTION_CLASS}>Grade 3 (Biệt hóa kém)</option>
                    </select>
                  </div>
                </>
              )}
            </div>

            {isPostNac && (
              <div className="mt-3 flex flex-wrap gap-3 rounded-xl border border-slate-200 bg-slate-50/80 p-3 dark:border-slate-700 dark:bg-slate-800/50">
                {form.setting === 'adjuvant_post_nac_pcr' && (
                  <label className="inline-flex cursor-pointer items-center gap-2 text-xs font-semibold text-slate-800 dark:text-slate-200">
                    <input
                      type="checkbox"
                      checked={form.initialNodePositivePreNac}
                      onChange={(e) =>
                        updateField('initialNodePositivePreNac', e.target.checked)
                      }
                      className="h-4 w-4 rounded accent-violet-600"
                    />
                    Ban đầu cN+ trước tân bổ trợ (giữ Pertuzumab nếu HER2+)
                  </label>
                )}
                {form.setting === 'adjuvant_post_nac_residual' && (
                  <>
                    <label className="inline-flex cursor-pointer items-center gap-2 text-xs font-semibold text-slate-800 dark:text-slate-200">
                      <input
                        type="checkbox"
                        checked={form.postNacHighRiskDb05}
                        onChange={(e) =>
                          updateField('postNacHighRiskDb05', e.target.checked)
                        }
                        className="h-4 w-4 rounded accent-violet-600"
                      />
                      Nguy cơ cao DB-05 (cT4/cN2–3 ban đầu HOẶC còn ypN1–3)
                    </label>
                    <label className="inline-flex cursor-pointer items-center gap-2 text-xs font-semibold text-slate-800 dark:text-slate-200">
                      <input
                        type="checkbox"
                        checked={form.postNacCpsEgGe3}
                        onChange={(e) =>
                          updateField('postNacCpsEgGe3', e.target.checked)
                        }
                        className="h-4 w-4 rounded accent-violet-600"
                      />
                      Điểm CPS+EG ≥ 3 (OlympiA HR+)
                    </label>
                  </>
                )}
                <label className="inline-flex cursor-pointer items-center gap-2 text-xs font-semibold text-slate-800 dark:text-slate-200">
                  <input
                    type="checkbox"
                    checked={form.priorNeoadjuvantPembro}
                    onChange={(e) =>
                      updateField('priorNeoadjuvantPembro', e.target.checked)
                    }
                    className="h-4 w-4 rounded accent-violet-600"
                  />
                  Đã dùng Pembrolizumab tân bổ trợ (KEYNOTE-522)
                </label>
              </div>
            )}
          </div>

          {/* Group 3: Molecular Biology & Biomarkers */}
          <div className="border-t border-slate-200 pt-5 dark:border-slate-800">
            <h4 className="text-xs font-extrabold uppercase tracking-wider text-violet-700 dark:text-violet-300">
              3. Sinh học Phân tử & Dấu ấn Đích
            </h4>
            <div className="mt-3 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
              <div>
                <label className="mb-1 block text-xs font-bold text-slate-700 dark:text-slate-200">
                  Thụ thể ER
                </label>
                <select
                  value={form.erStatus}
                  onChange={(e) => updateField('erStatus', e.target.value as ErStatus)}
                  className={DARK_SAFE_INPUT_CLASS}
                >
                  <option value="negative" className={DARK_SAFE_OPTION_CLASS}>Âm tính (&lt; 1%)</option>
                  <option value="low_1_10" className={DARK_SAFE_OPTION_CLASS}>Dương tính thấp (ER-low 1–10%)</option>
                  <option value="positive_gt10" className={DARK_SAFE_OPTION_CLASS}>Dương tính (&gt; 10%)</option>
                </select>
              </div>

              <div>
                <label className="mb-1 block text-xs font-bold text-slate-700 dark:text-slate-200">
                  Thụ thể PR
                </label>
                <select
                  value={form.prStatus}
                  onChange={(e) => updateField('prStatus', e.target.value as PrStatus)}
                  className={DARK_SAFE_INPUT_CLASS}
                >
                  <option value="negative" className={DARK_SAFE_OPTION_CLASS}>Âm tính (&lt; 1%)</option>
                  <option value="low_1_19" className={DARK_SAFE_OPTION_CLASS}>Dương thấp (1–19%)</option>
                  <option value="high_ge20" className={DARK_SAFE_OPTION_CLASS}>Dương cao (≥ 20%)</option>
                </select>
              </div>

              <div>
                <label className="mb-1 block text-xs font-bold text-slate-700 dark:text-slate-200">
                  Tình trạng HER2 (IHC / ISH)
                </label>
                <select
                  value={form.her2Status}
                  onChange={(e) => updateField('her2Status', e.target.value as Her2Status)}
                  className={DARK_SAFE_INPUT_CLASS}
                >
                  <option value="null_0" className={DARK_SAFE_OPTION_CLASS}>IHC 0 (HER2-Null)</option>
                  <option value="ultralow_0plus" className={DARK_SAFE_OPTION_CLASS}>IHC 0+ (HER2-Ultralow)</option>
                  <option value="low_1_2ishneg" className={DARK_SAFE_OPTION_CLASS}>IHC 1+ hoặc 2+/ISH− (HER2-Low)</option>
                  <option value="positive" className={DARK_SAFE_OPTION_CLASS}>IHC 3+ hoặc ISH+ (HER2 Dương tính)</option>
                </select>
              </div>

              <div>
                <label className="mb-1 block text-xs font-bold text-slate-700 dark:text-slate-200">
                  Ki-67 (%)
                </label>
                <input
                  type="text"
                  inputMode="decimal"
                  value={form.ki67Pct}
                  onChange={(e) => updateField('ki67Pct', e.target.value)}
                  placeholder="VD: 25"
                  className={DARK_SAFE_INPUT_CLASS}
                />
              </div>

              {form.setting === 'adjuvant_upfront' &&
                subtype.id === 'hr_pos_her2_neg' && (
                  <>
                    <div>
                      <label className="mb-1 block text-xs font-bold text-slate-700 dark:text-slate-200">
                        Oncotype DX (RS — để trống nếu chưa làm)
                      </label>
                      <input
                        type="text"
                        inputMode="decimal"
                        value={form.oncotypeRs}
                        onChange={(e) => updateField('oncotypeRs', e.target.value)}
                        placeholder="VD: 18 hoặc để trống"
                        className={DARK_SAFE_INPUT_CLASS}
                      />
                    </div>
                    <div>
                      <label className="mb-1 block text-xs font-bold text-slate-700 dark:text-slate-200">
                        MammaPrint (70 gen)
                      </label>
                      <select
                        value={form.mammaPrint}
                        onChange={(e) =>
                          updateField('mammaPrint', e.target.value as MammaPrintResult)
                        }
                        className={DARK_SAFE_INPUT_CLASS}
                      >
                        <option value="not_done" className={DARK_SAFE_OPTION_CLASS}>Chưa làm</option>
                        <option value="low" className={DARK_SAFE_OPTION_CLASS}>Low Risk</option>
                        <option value="high" className={DARK_SAFE_OPTION_CLASS}>High Risk (High 1–2)</option>
                      </select>
                    </div>
                  </>
                )}

              {isMetastatic && subtype.id === 'tnbc' && (
                <div className="sm:col-span-2">
                  <label className="mb-1 block text-xs font-bold text-slate-700 dark:text-slate-200">
                    PD-L1 (22C3 CPS / SP142 IC)
                  </label>
                  <select
                    value={form.pdL1Status}
                    onChange={(e) =>
                      updateField('pdL1Status', e.target.value as PdL1Status)
                    }
                    className={DARK_SAFE_INPUT_CLASS}
                  >
                    <option value="none_or_lt10" className={DARK_SAFE_OPTION_CLASS}>
                      Âm tính / CPS &lt; 10
                    </option>
                    <option value="cps_ge10" className={DARK_SAFE_OPTION_CLASS}>
                      PD-L1 CPS ≥ 10 (22C3 — NCCN Pembrolizumab / SG+Pembro)
                    </option>
                    <option value="ic_ge1_byt" className={DARK_SAFE_OPTION_CLASS}>
                      PD-L1 IC ≥ 1% (BYT QĐ 3128 — Atezolizumab + nab-Paclitaxel)
                    </option>
                  </select>
                </div>
              )}
            </div>

            {/* Genetic & Target Checkboxes */}
            <div className="mt-3 flex flex-wrap gap-x-5 gap-y-2.5 rounded-xl border border-slate-200 bg-slate-50/75 p-3.5 dark:border-slate-700 dark:bg-slate-800/45">
              <label className="inline-flex cursor-pointer items-center gap-2 text-xs font-semibold text-slate-800 dark:text-slate-200">
                <input
                  type="checkbox"
                  checked={form.gBrcaMutated}
                  onChange={(e) => updateField('gBrcaMutated', e.target.checked)}
                  className="h-4 w-4 rounded accent-violet-600"
                />
                gBRCA1/2 (+)
              </label>
              <label className="inline-flex cursor-pointer items-center gap-2 text-xs font-semibold text-slate-800 dark:text-slate-200">
                <input
                  type="checkbox"
                  checked={form.gPalb2Mutated}
                  onChange={(e) => updateField('gPalb2Mutated', e.target.checked)}
                  className="h-4 w-4 rounded accent-violet-600"
                />
                gPALB2 (+)
              </label>

              {isMetastatic && (
                <>
                  <label className="inline-flex cursor-pointer items-center gap-2 text-xs font-semibold text-slate-800 dark:text-slate-200">
                    <input
                      type="checkbox"
                      checked={form.pik3caMutated}
                      onChange={(e) => updateField('pik3caMutated', e.target.checked)}
                      className="h-4 w-4 rounded accent-violet-600"
                    />
                    PIK3CA (+)
                  </label>
                  <label className="inline-flex cursor-pointer items-center gap-2 text-xs font-semibold text-slate-800 dark:text-slate-200">
                    <input
                      type="checkbox"
                      checked={form.akt1OrPtenAltered}
                      onChange={(e) => updateField('akt1OrPtenAltered', e.target.checked)}
                      className="h-4 w-4 rounded accent-violet-600"
                    />
                    AKT1 (+) / mất PTEN
                  </label>
                  <label className="inline-flex cursor-pointer items-center gap-2 text-xs font-semibold text-slate-800 dark:text-slate-200">
                    <input
                      type="checkbox"
                      checked={form.esr1Mutated}
                      onChange={(e) => updateField('esr1Mutated', e.target.checked)}
                      className="h-4 w-4 rounded accent-violet-600"
                    />
                    ESR1 (+) (ctDNA)
                  </label>
                  <label className="inline-flex cursor-pointer items-center gap-2 text-xs font-semibold text-slate-800 dark:text-slate-200">
                    <input
                      type="checkbox"
                      checked={form.msiOrTmbHigh}
                      onChange={(e) => updateField('msiOrTmbHigh', e.target.checked)}
                      className="h-4 w-4 rounded accent-violet-600"
                    />
                    MSI-H / TMB-H ≥ 10
                  </label>
                  <label className="inline-flex cursor-pointer items-center gap-2 text-xs font-semibold text-slate-800 dark:text-slate-200">
                    <input
                      type="checkbox"
                      checked={form.ntrkFusion}
                      onChange={(e) => updateField('ntrkFusion', e.target.checked)}
                      className="h-4 w-4 rounded accent-violet-600"
                    />
                    NTRK1/2/3 (+)
                  </label>
                  <label className="inline-flex cursor-pointer items-center gap-2 text-xs font-semibold text-slate-800 dark:text-slate-200">
                    <input
                      type="checkbox"
                      checked={form.retFusion}
                      onChange={(e) => updateField('retFusion', e.target.checked)}
                      className="h-4 w-4 rounded accent-violet-600"
                    />
                    RET (+)
                  </label>
                  {subtype.id === 'hr_pos_her2_neg' && form.setting !== 'metastatic_1l' && (
                    <label className="inline-flex cursor-pointer items-center gap-2 text-xs font-semibold text-slate-800 dark:text-slate-200">
                      <input
                        type="checkbox"
                        checked={form.cdk46iNaiveIn2L}
                        onChange={(e) => updateField('cdk46iNaiveIn2L', e.target.checked)}
                        className="h-4 w-4 rounded accent-violet-600"
                      />
                      Chưa dùng CDK4/6i trước đó
                    </label>
                  )}
                </>
              )}
            </div>
          </div>

          {/* Group 4: Clinical & Safety Flags */}
          <div className="border-t border-slate-200 pt-5 dark:border-slate-800">
            <h4 className="text-xs font-extrabold uppercase tracking-wider text-violet-700 dark:text-violet-300">
              4. Cờ Lâm sàng & An toàn (Lọc phác đồ tức thì)
            </h4>
            <div className="mt-3 flex flex-wrap gap-x-5 gap-y-2.5 rounded-xl border border-slate-200 bg-slate-50/75 p-3.5 dark:border-slate-700 dark:bg-slate-800/45">
              {isMetastatic && (
                <>
                  <label className="inline-flex cursor-pointer items-center gap-2 text-xs font-semibold text-rose-800 dark:text-rose-200">
                    <input
                      type="checkbox"
                      checked={form.visceralCrisis}
                      onChange={(e) => updateField('visceralCrisis', e.target.checked)}
                      className="h-4 w-4 rounded accent-rose-600"
                    />
                    Khủng hoảng tạng (Visceral crisis)
                  </label>
                  {subtype.id === 'hr_pos_her2_neg' && (
                    <label className="inline-flex cursor-pointer items-center gap-2 text-xs font-semibold text-slate-800 dark:text-slate-200">
                      <input
                        type="checkbox"
                        checked={form.endocrineResistant}
                        onChange={(e) => updateField('endocrineResistant', e.target.checked)}
                        className="h-4 w-4 rounded accent-violet-600"
                      />
                      Đã kháng nội tiết
                    </label>
                  )}
                  <label className="inline-flex cursor-pointer items-center gap-2 text-xs font-semibold text-slate-800 dark:text-slate-200">
                    <input
                      type="checkbox"
                      checked={form.earlyRelapseLe12m}
                      onChange={(e) => updateField('earlyRelapseLe12m', e.target.checked)}
                      className="h-4 w-4 rounded accent-violet-600"
                    />
                    Tái phát sớm (≤12m sau NT / ≤6m sau kháng HER2)
                  </label>
                  <label className="inline-flex cursor-pointer items-center gap-2 text-xs font-semibold text-amber-900 dark:text-amber-200">
                    <input
                      type="checkbox"
                      checked={form.hasBoneMets}
                      onChange={(e) => updateField('hasBoneMets', e.target.checked)}
                      className="h-4 w-4 rounded accent-amber-600"
                    />
                    Di căn xương (kích hoạt Bước 0)
                  </label>
                  <label className="inline-flex cursor-pointer items-center gap-2 text-xs font-semibold text-rose-800 dark:text-rose-200">
                    <input
                      type="checkbox"
                      checked={form.hasBrainMets}
                      onChange={(e) => updateField('hasBrainMets', e.target.checked)}
                      className="h-4 w-4 rounded accent-rose-600"
                    />
                    Di căn não / CNS tiến triển
                  </label>
                </>
              )}

              <label className="inline-flex cursor-pointer items-center gap-2 text-xs font-semibold text-slate-800 dark:text-slate-200">
                <input
                  type="checkbox"
                  checked={form.contraindicationAnthracycline}
                  onChange={(e) =>
                    updateField('contraindicationAnthracycline', e.target.checked)
                  }
                  className="h-4 w-4 rounded accent-violet-600"
                />
                Chống chỉ định Anthracycline / Nguy cơ tim
              </label>

              <label className="inline-flex cursor-pointer items-center gap-2 text-xs font-semibold text-slate-800 dark:text-slate-200">
                <input
                  type="checkbox"
                  checked={form.contraindicationAi}
                  onChange={(e) => updateField('contraindicationAi', e.target.checked)}
                  className="h-4 w-4 rounded accent-violet-600"
                />
                Chống chỉ định / Không dung nạp AI
              </label>

              <label className="inline-flex cursor-pointer items-center gap-2 text-xs font-semibold text-rose-800 dark:text-rose-200">
                <input
                  type="checkbox"
                  checked={form.hasIldHistory}
                  onChange={(e) => updateField('hasIldHistory', e.target.checked)}
                  className="h-4 w-4 rounded accent-rose-600"
                />
                Tiền sử / Đang có ILD (Viêm phổi kẽ)
              </label>

              <label className="inline-flex cursor-pointer items-center gap-2 text-xs font-semibold text-slate-800 dark:text-slate-200">
                <input
                  type="checkbox"
                  checked={form.highBilirubinOrPriorTx}
                  onChange={(e) =>
                    updateField('highBilirubinOrPriorTx', e.target.checked)
                  }
                  className="h-4 w-4 rounded accent-violet-600"
                />
                Bilirubin &gt; 34,2 µmol/L hoặc đã hóa/xạ trị / xâm lấn tủy (G-CSF)
              </label>
            </div>
          </div>
        </div>
      </section>

      {/* === LIVE OUTPUT SECTION === */}
      <div id="recommended-regimens-output" className="space-y-5 scroll-mt-6">
        {/* Subtype & Strategy Summary Card */}
        <section className="rounded-2xl border border-violet-300/90 bg-white p-4 shadow-xs sm:p-5 dark:border-violet-500/35 dark:bg-slate-900/95">
          <div className="flex flex-wrap items-center gap-2">
            <span
              className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-xs font-extrabold ${TONE_BADGE_CLASSES[subtype.tone]}`}
            >
              <UserCheck className="h-3.5 w-3.5" />
              {subtype.nccnLabel}
            </span>
            <span className="inline-flex rounded-full border border-slate-200 bg-slate-100 px-3 py-1 text-xs font-semibold text-slate-700 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200">
              {subtype.stGallenLabel}
            </span>
            <span className="inline-flex rounded-full border border-slate-200 bg-slate-100 px-3 py-1 text-xs font-semibold text-slate-700 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200">
              {subtype.her2SpectrumLabel}
            </span>
          </div>

          <h3 className="mt-3 text-base font-extrabold text-slate-900 sm:text-lg dark:text-slate-50">
            {result.settingHeadline}
          </h3>
          <p className="mt-1.5 text-sm leading-relaxed text-slate-700 dark:text-slate-200">
            {result.decisionSummary}
          </p>
        </section>

        {/* Automated Safety Alerts */}
        {result.alerts.length > 0 && (
          <section className="space-y-2.5">
            {result.alerts.map((alert) => {
              const style =
                alert.level === 'red'
                  ? 'border-rose-300 bg-rose-50 text-rose-950 dark:border-rose-500/40 dark:bg-rose-950/55 dark:text-rose-100'
                  : alert.level === 'amber'
                    ? 'border-amber-300 bg-amber-50 text-amber-950 dark:border-amber-500/40 dark:bg-amber-950/50 dark:text-amber-100'
                    : 'border-sky-300 bg-sky-50 text-sky-950 dark:border-sky-500/40 dark:bg-sky-950/45 dark:text-sky-100';
              const Icon =
                alert.level === 'red'
                  ? AlertOctagon
                  : alert.level === 'amber'
                    ? AlertTriangle
                    : Info;

              return (
                <div
                  key={alert.id}
                  className={`flex items-start gap-3 rounded-2xl border px-4 py-3 text-sm shadow-2xs ${style}`}
                >
                  <Icon className="mt-0.5 h-4 w-4 shrink-0" />
                  <div className="min-w-0">
                    <div className="font-extrabold">{alert.title}</div>
                    <p className="mt-0.5 text-xs leading-relaxed opacity-95 sm:text-sm">
                      {alert.detail}
                    </p>
                  </div>
                </div>
              );
            })}
          </section>
        )}

        {/* Step 0: Bone Modifying Agent */}
        {result.boneModifyingRegimen && (
          <section className="space-y-3">
            <h3 className="flex items-center gap-2 text-sm font-extrabold uppercase tracking-wider text-amber-800 dark:text-amber-300">
              <ShieldAlert className="h-4 w-4" />
              Bước 0 — Thuốc Biến đổi Xương (Di căn xương · Cat 1)
            </h3>
            <RegimenCard regimen={result.boneModifyingRegimen} />
          </section>
        )}

        {/* Group A: Preferred NCCN v2.2026 Regimens */}
        {result.preferredRegimens.length > 0 && (
          <section className="space-y-4">
            <h3 className="text-sm font-extrabold uppercase tracking-wider text-violet-800 dark:text-violet-300">
              Phác đồ Khuyến cáo Ưu tiên — Preferred NCCN v2.2026 ({result.preferredRegimens.length} phác đồ)
            </h3>
            <div className="space-y-5">
              {result.preferredRegimens.map((reg, idx) => (
                <RegimenCard key={reg.templateId} regimen={reg} index={idx} />
              ))}
            </div>
          </section>
        )}

        {/* Group B: Alternative / BYT QD 3128 Regimens */}
        {result.alternativeRegimens.length > 0 && (
          <section className="space-y-4">
            <h3 className="text-sm font-extrabold uppercase tracking-wider text-emerald-800 dark:text-emerald-300">
              Phác đồ Thay thế / Đối chiếu BYT QĐ 3128 ({result.alternativeRegimens.length} phác đồ)
            </h3>
            <div className="space-y-5">
              {result.alternativeRegimens.map((reg, idx) => (
                <RegimenCard key={reg.templateId} regimen={reg} index={idx} />
              ))}
            </div>
          </section>
        )}

        {/* Group C: Add-on / Endocrine / Supportive Regimens */}
        {result.addonRegimens.length > 0 && (
          <section className="space-y-4">
            <h3 className="text-sm font-extrabold uppercase tracking-wider text-sky-800 dark:text-sky-300">
              Nội tiết / Tăng cường / Hỗ trợ đi kèm ({result.addonRegimens.length} phác đồ)
            </h3>
            <div className="space-y-5">
              {result.addonRegimens.map((reg, idx) => (
                <RegimenCard key={reg.templateId} regimen={reg} index={idx} />
              ))}
            </div>
          </section>
        )}
      </div>
    </div>
  );
}
