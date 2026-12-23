import { useState } from 'react';
import {
  AlertOctagon,
  AlertTriangle,
  Calculator,
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  Info,
  Sparkles,
  Stethoscope,
} from 'lucide-react';
import { parseClinicalNumber } from '../../../utils/format';
import {
  computeSbrGrade,
  type AjccErInput,
  type AjccGradeInput,
  type AjccHer2Input,
  type AjccHistologyCheck,
  type AjccLocalExtension,
  type AjccMInput,
  type AjccPrInput,
  type AjccStagingMode,
  type ClinicalNInput,
  type ClinicalNSuffix,
  type FullAjcc8Input,
  type FullAjcc8Result,
  type PathologicalNMode,
} from '../ajcc8Engine';

const INPUT_CLS =
  'mt-1 w-full rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-xs font-bold text-slate-900 focus:border-rose-500 focus:bg-white focus:outline-none focus:ring-2 focus:ring-rose-500/20 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100 dark:focus:border-rose-400 dark:focus:bg-slate-900';

const OPTION_CLS =
  'bg-white text-slate-900 dark:bg-slate-900 dark:text-slate-100';

export const DEFAULT_AJCC8_INPUT: FullAjcc8Input = {
  mode: 'pathological',
  histology: 'invasive',
  tumorSizeMm: 58,
  localExtension: 'none',
  isMultifocal: false,
  clinicalN: 'cN1',
  clinicalNSuffix: 'f',
  pathNMode: 'auto_axillary',
  positiveNodesGt02mm: 2,
  largestNodalMetMm: 8,
  hasItcNodes: false,
  totalNodesExamined: 12,
  hadAxillaryDissection: true,
  mStatus: 'cM0',
  postNacHasLvi: false,
  postNacInitialWasM1: false,
  postNacInitialWasIbcT4d: false,
  postNacBaselineT: 'T2',
  postNacBaselineN: 'N1',
  postNacResidualDcIsOnly: false,
  grade: 'G2',
  er: 'positive_gt10',
  pr: 'positive',
  her2: 'ihc_3_pos',
  oncotypeRs: null,
  isPregnant: false,
  hasLocalizedSymptoms: false,
};

interface Ajcc8StagingCalculatorProps {
  input: FullAjcc8Input;
  setInput: React.Dispatch<React.SetStateAction<FullAjcc8Input>>;
  sizeRaw: string;
  setSizeRaw: React.Dispatch<React.SetStateAction<string>>;
  largestMetRaw: string;
  setLargestMetRaw: React.Dispatch<React.SetStateAction<string>>;
  oncotypeRaw: string;
  setOncotypeRaw: React.Dispatch<React.SetStateAction<string>>;
  result: FullAjcc8Result;
  onJumpToMatrices: () => void;
}

const MODE_TABS: { id: AjccStagingMode; label: string; desc: string }[] = [
  { id: 'clinical', label: 'Lâm sàng (cTNM)', desc: 'Mọi BN trước điều trị' },
  { id: 'pathological', label: 'Mổ ngay (pTNM)', desc: 'Phẫu thuật đầu tay' },
  { id: 'post_neoadjuvant', label: 'Hậu Tân bổ trợ (ypTNM)', desc: 'Khóa GĐ Tiên lượng MBH' },
  { id: 'anatomic_only', label: 'Giải phẫu thuần túy', desc: 'Khi thiếu ER/PR/HER2' },
];

export function Ajcc8StagingCalculator({
  input,
  setInput,
  sizeRaw,
  setSizeRaw,
  largestMetRaw,
  setLargestMetRaw,
  oncotypeRaw,
  setOncotypeRaw,
  result,
  onJumpToMatrices,
}: Ajcc8StagingCalculatorProps) {
  const [showSbrHelper, setShowSbrHelper] = useState(false);
  const [sbrTubule, setSbrTubule] = useState<1 | 2 | 3>(2);
  const [sbrNuclear, setSbrNuclear] = useState<1 | 2 | 3>(2);
  const [sbrMitotic, setSbrMitotic] = useState<1 | 2 | 3>(2);

  const sbrComputed = computeSbrGrade(sbrTubule, sbrNuclear, sbrMitotic);

  const update = <K extends keyof FullAjcc8Input>(
    key: K,
    value: FullAjcc8Input[K]
  ) => {
    setInput((prev) => ({ ...prev, [key]: value }));
  };

  const applyPreset = (
    next: FullAjcc8Input,
    nextSizeRaw: string,
    nextMetRaw = '0',
    nextRsRaw = ''
  ) => {
    setInput(next);
    setSizeRaw(nextSizeRaw);
    setLargestMetRaw(nextMetRaw);
    setOncotypeRaw(nextRsRaw);
  };

  const isExcludedHistology =
    input.histology === 'lcis' ||
    input.histology === 'sarcoma' ||
    input.histology === 'phyllodes' ||
    input.histology === 'lymphoma';

  const isPathOrPostNac =
    input.mode === 'pathological' || input.mode === 'post_neoadjuvant';

  const showOncotypeInput =
    input.mode === 'pathological' &&
    input.histology === 'invasive' &&
    input.mStatus !== 'cM1' &&
    input.mStatus !== 'pM1';

  return (
    <div className="space-y-4">
      {/* Quick Clinical & Trap Presets */}
      <section className="rounded-2xl border border-slate-200 bg-white p-4 shadow-xs dark:border-slate-800 dark:bg-[#111827]">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-1.5">
            <Sparkles className="h-4 w-4 text-rose-600 dark:text-rose-400" />
            <span className="text-xs font-extrabold uppercase tracking-wider text-slate-600 dark:text-slate-300">
              Nạp nhanh tình huống &amp; 8 bẫy phân loại AJCC 8th
            </span>
          </div>
          <button
            type="button"
            onClick={onJumpToMatrices}
            className="text-xs font-bold text-rose-700 hover:underline dark:text-rose-300"
          >
            Xem đầy đủ 3 bảng ma trận 120 tổ hợp →
          </button>
        </div>

        <div className="mt-2.5 flex flex-wrap gap-1.5">
          <button
            type="button"
            onClick={() => applyPreset(DEFAULT_AJCC8_INPUT, '58', '8', '')}
            className="rounded-xl border border-rose-200 bg-rose-50/80 px-2.5 py-1.5 text-[11px] font-bold text-rose-900 hover:bg-rose-100 dark:border-rose-500/35 dark:bg-rose-950/40 dark:text-rose-100"
          >
            Hạ bậc IIIA → IB (Cảnh báo!)
          </button>
          <button
            type="button"
            onClick={() =>
              applyPreset(
                {
                  ...DEFAULT_AJCC8_INPUT,
                  mode: 'pathological',
                  tumorSizeMm: 1.4,
                  positiveNodesGt02mm: 0,
                  largestNodalMetMm: 0,
                  totalNodesExamined: 3,
                  hadAxillaryDissection: false,
                  grade: 'G2',
                  er: 'positive_gt10',
                  pr: 'positive',
                  her2: 'ihc_0_null',
                },
                '1,4',
                '0',
                ''
              )
            }
            className="rounded-xl border border-amber-200 bg-amber-50/80 px-2.5 py-1.5 text-[11px] font-bold text-amber-900 hover:bg-amber-100 dark:border-amber-500/35 dark:bg-amber-950/40 dark:text-amber-100"
          >
            Bẫy 1,4 mm → T1a
          </button>
          <button
            type="button"
            onClick={() =>
              applyPreset(
                {
                  ...DEFAULT_AJCC8_INPUT,
                  mode: 'pathological',
                  tumorSizeMm: 34,
                  positiveNodesGt02mm: 0,
                  largestNodalMetMm: 0,
                  totalNodesExamined: 3,
                  hadAxillaryDissection: false,
                  grade: 'G3',
                  er: 'low_1_10',
                  pr: 'negative',
                  her2: 'ihc_1_low',
                  oncotypeRs: 9,
                },
                '34',
                '0',
                '9'
              )
            }
            className="rounded-xl border border-emerald-200 bg-emerald-50/80 px-2.5 py-1.5 text-[11px] font-bold text-emerald-900 hover:bg-emerald-100 dark:border-emerald-500/35 dark:bg-emerald-950/40 dark:text-emerald-100"
          >
            T2N0 ER-low + RS 9 → IA
          </button>
          <button
            type="button"
            onClick={() =>
              applyPreset(
                {
                  ...DEFAULT_AJCC8_INPUT,
                  mode: 'clinical',
                  tumorSizeMm: 32,
                  localExtension: 'pectoral_muscle_only',
                  isMultifocal: true,
                  clinicalN: 'cN1',
                  clinicalNSuffix: 'f',
                  grade: 'G2',
                  er: 'positive_gt10',
                  pr: 'positive',
                  her2: 'ihc_0_null',
                },
                '32',
                '0',
                ''
              )
            }
            className="rounded-xl border border-sky-200 bg-sky-50/80 px-2.5 py-1.5 text-[11px] font-bold text-sky-900 hover:bg-sky-100 dark:border-sky-500/35 dark:bg-sky-950/40 dark:text-sky-100"
          >
            Bẫy Cơ ngực ≠ T4a
          </button>
          <button
            type="button"
            onClick={() =>
              applyPreset(
                {
                  ...DEFAULT_AJCC8_INPUT,
                  mode: 'post_neoadjuvant',
                  tumorSizeMm: 0,
                  localExtension: 't0_no_primary',
                  positiveNodesGt02mm: 0,
                  hasItcNodes: true,
                  totalNodesExamined: 4,
                  hadAxillaryDissection: false,
                  postNacHasLvi: false,
                },
                '0',
                '0',
                ''
              )
            }
            className="rounded-xl border border-purple-200 bg-purple-50/80 px-2.5 py-1.5 text-[11px] font-bold text-purple-900 hover:bg-purple-100 dark:border-purple-500/35 dark:bg-purple-950/40 dark:text-purple-100"
          >
            Hậu NAC: pCR giả ypN0(i+)
          </button>
          <button
            type="button"
            onClick={() =>
              applyPreset(
                {
                  ...DEFAULT_AJCC8_INPUT,
                  mode: 'clinical',
                  tumorSizeMm: 0,
                  localExtension: 't0_no_primary',
                  clinicalN: 'cN1',
                  clinicalNSuffix: 'f',
                  grade: 'G3',
                  er: 'negative',
                  pr: 'negative',
                  her2: 'ihc_0_null',
                },
                '0',
                '0',
                ''
              )
            }
            className="rounded-xl border border-slate-300 bg-slate-100 px-2.5 py-1.5 text-[11px] font-bold text-slate-800 hover:bg-slate-200 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100"
          >
            UT vú Ẩn T0 cN1(f)
          </button>
          <button
            type="button"
            onClick={() =>
              applyPreset(
                { ...DEFAULT_AJCC8_INPUT, histology: 'lcis' },
                '15',
                '0',
                ''
              )
            }
            className="rounded-xl border border-rose-300 bg-rose-50 px-2.5 py-1.5 text-[11px] font-bold text-rose-800 hover:bg-rose-100 dark:border-rose-500/40 dark:bg-rose-950/50 dark:text-rose-200"
          >
            Bẫy LCIS loại trừ
          </button>
        </div>
      </section>

      {/* Main 7-Step Staging Form */}
      <section className="rounded-2xl border border-slate-200 bg-white p-4 shadow-xs sm:p-5 dark:border-slate-800 dark:bg-[#111827]">
        <div className="flex items-center gap-2">
          <Calculator className="h-5 w-5 text-rose-600 dark:text-rose-400" />
          <h2 className="text-sm font-extrabold text-slate-900 sm:text-base dark:text-white">
            Công cụ Phân giai đoạn TNM Ung thư vú (AJCC 8th Chương 48 &amp; NCCN v2.2026)
          </h2>
        </div>

        {/* Step 1: Staging Mode */}
        <div className="mt-4">
          <span className="block text-[11px] font-extrabold uppercase tracking-wider text-rose-700 dark:text-rose-300">
            Bước 1 · Chọn Chế độ Phân giai đoạn (Staging Mode)
          </span>
          <div className="mt-2 grid grid-cols-2 gap-2 lg:grid-cols-4">
            {MODE_TABS.map((m) => {
              const active = input.mode === m.id;
              return (
                <button
                  key={m.id}
                  type="button"
                  onClick={() => update('mode', m.id)}
                  className={`rounded-xl border px-3 py-2 text-left transition ${
                    active
                      ? 'border-rose-500 bg-rose-600 text-white shadow-xs dark:bg-rose-500'
                      : 'border-slate-200 bg-slate-50 text-slate-800 hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200 dark:hover:bg-slate-800'
                  }`}
                >
                  <div className="text-xs font-extrabold">{m.label}</div>
                  <div
                    className={`mt-0.5 text-[10.5px] ${
                      active
                        ? 'text-rose-100'
                        : 'text-slate-500 dark:text-slate-400'
                    }`}
                  >
                    {m.desc}
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        {/* Step 2 & 3: Histology + Primary Tumor (T) */}
        <div className="mt-4 grid grid-cols-1 gap-3 border-t border-slate-200 pt-4 sm:grid-cols-2 lg:grid-cols-3 dark:border-slate-800">
          <label className="block">
            <span className="block text-[11px] font-bold text-slate-700 dark:text-slate-200">
              Bước 2 · Kiểm tra Mô bệnh học
            </span>
            <select
              value={input.histology}
              onChange={(e) =>
                update('histology', e.target.value as AjccHistologyCheck)
              }
              className={INPUT_CLS}
            >
              <option value="invasive" className={OPTION_CLS}>
                Ung thư biểu mô xâm nhập (NST, ILC, Nhầy, Ống nhỏ...)
              </option>
              <option value="dcis" className={OPTION_CLS}>
                DCIS (hoặc Biểu mô nhú có vỏ bọc không xâm nhập → Tis)
              </option>
              <option value="paget_only" className={OPTION_CLS}>
                Paget núm vú KHÔNG kèm DCIS/xâm nhập → Tis(Paget)
              </option>
              <option value="lcis" className={OPTION_CLS}>
                LCIS đơn thuần (Loại trừ khỏi AJCC 8th!)
              </option>
              <option value="sarcoma" className={OPTION_CLS}>
                Sarcoma vú (Loại trừ — Chương 41)
              </option>
              <option value="phyllodes" className={OPTION_CLS}>
                U diệp thể / Phyllodes (Loại trừ — PHYLL-1)
              </option>
              <option value="lymphoma" className={OPTION_CLS}>
                Lymphoma vú (Loại trừ — Chương 79–81)
              </option>
            </select>
          </label>

          {!isExcludedHistology && input.histology === 'invasive' && (
            <>
              <label className="block">
                <span className="block text-[11px] font-bold text-slate-700 dark:text-slate-200">
                  Bước 3 · Xâm lấn tại chỗ (T)
                </span>
                <select
                  value={input.localExtension}
                  onChange={(e) =>
                    update(
                      'localExtension',
                      e.target.value as AjccLocalExtension
                    )
                  }
                  className={INPUT_CLS}
                >
                  <option value="none" className={OPTION_CLS}>
                    Không xâm lấn da/thành ngực (xếp theo kích thước mm)
                  </option>
                  <option value="pectoral_muscle_only" className={OPTION_CLS}>
                    Chỉ xâm lấn cơ ngực lớn/bé (Bẫy — KHÔNG xếp T4a!)
                  </option>
                  <option value="chest_wall_t4a" className={OPTION_CLS}>
                    T4a: Thành ngực (xương sườn / liên sườn / răng trước)
                  </option>
                  <option value="skin_ulcer_satellite_t4b" className={OPTION_CLS}>
                    T4b: Loét da / Nốt vệ tinh đại thể / Phù da cam &lt;1/3
                  </option>
                  <option value="both_t4c" className={OPTION_CLS}>
                    T4c: Cả T4a và T4b
                  </option>
                  <option value="ibc_t4d" className={OPTION_CLS}>
                    T4d: Ung thư vú thể viêm (IBC ≥1/3 vú, ≤6 tháng)
                  </option>
                  <option value="t0_no_primary" className={OPTION_CLS}>
                    T0: Không bằng chứng u nguyên phát (Ẩn / ypT0)
                  </option>
                  <option value="tx_unknown" className={OPTION_CLS}>
                    TX: Không đánh giá được u nguyên phát
                  </option>
                </select>
              </label>

              {(input.localExtension === 'none' ||
                input.localExtension === 'pectoral_muscle_only') && (
                <label className="block">
                  <span className="block text-[11px] font-bold text-slate-700 dark:text-slate-200">
                    Đường kính ổ xâm nhập lớn nhất (mm)
                  </span>
                  <input
                    type="text"
                    inputMode="decimal"
                    value={sizeRaw}
                    onChange={(e) => {
                      setSizeRaw(e.target.value);
                      update('tumorSizeMm', parseClinicalNumber(e.target.value));
                    }}
                    placeholder="VD: 1,4 hoặc 25"
                    className={`${INPUT_CLS} num-tabular`}
                  />
                </label>
              )}
            </>
          )}
        </div>

        {/* Extra T checkboxes (Multifocal & Post-NAC DCIS/IBC/LVI) */}
        {!isExcludedHistology && input.histology === 'invasive' && (
          <div className="mt-3 flex flex-wrap gap-3">
            <label className="inline-flex cursor-pointer items-center gap-1.5 rounded-xl border border-slate-200 bg-slate-50 px-2.5 py-1.5 text-xs font-bold text-slate-700 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200">
              <input
                type="checkbox"
                checked={input.isMultifocal}
                onChange={(e) => update('isMultifocal', e.target.checked)}
                className="h-3.5 w-3.5 rounded accent-rose-600"
              />
              Đa ổ đại thể cùng bên — thêm hậu tố (m)
            </label>

            {input.mode === 'post_neoadjuvant' && (
              <>
                <label className="inline-flex cursor-pointer items-center gap-1.5 rounded-xl border border-slate-200 bg-slate-50 px-2.5 py-1.5 text-xs font-bold text-slate-700 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200">
                  <input
                    type="checkbox"
                    checked={input.postNacResidualDcIsOnly}
                    onChange={(e) =>
                      update('postNacResidualDcIsOnly', e.target.checked)
                    }
                    className="h-3.5 w-3.5 rounded accent-rose-600"
                  />
                  Chỉ còn DCIS tồn dư tại vú (ypTis — vẫn đạt pCR nếu ypN0)
                </label>
                <label className="inline-flex cursor-pointer items-center gap-1.5 rounded-xl border border-rose-200 bg-rose-50 px-2.5 py-1.5 text-xs font-bold text-rose-800 dark:border-rose-500/40 dark:bg-rose-950/40 dark:text-rose-200">
                  <input
                    type="checkbox"
                    checked={input.postNacHasLvi}
                    onChange={(e) => update('postNacHasLvi', e.target.checked)}
                    className="h-3.5 w-3.5 rounded accent-rose-600"
                  />
                  Còn LVI (+) đơn thuần (Loại trừ pCR!)
                </label>
                <label className="inline-flex cursor-pointer items-center gap-1.5 rounded-xl border border-amber-200 bg-amber-50 px-2.5 py-1.5 text-xs font-bold text-amber-900 dark:border-amber-500/40 dark:bg-amber-950/40 dark:text-amber-200">
                  <input
                    type="checkbox"
                    checked={input.postNacInitialWasIbcT4d}
                    onChange={(e) =>
                      update('postNacInitialWasIbcT4d', e.target.checked)
                    }
                    className="h-3.5 w-3.5 rounded accent-amber-600"
                  />
                  Tiền sử cT4d (IBC) ban đầu
                </label>
                <label className="inline-flex cursor-pointer items-center gap-1.5 rounded-xl border border-purple-200 bg-purple-50 px-2.5 py-1.5 text-xs font-bold text-purple-900 dark:border-purple-500/40 dark:bg-purple-950/40 dark:text-purple-200">
                  <input
                    type="checkbox"
                    checked={input.postNacInitialWasM1}
                    onChange={(e) =>
                      update('postNacInitialWasM1', e.target.checked)
                    }
                    className="h-3.5 w-3.5 rounded accent-purple-600"
                  />
                  Ban đầu đã là M1 (Giữ GĐ IV)
                </label>
              </>
            )}
          </div>
        )}

        {/* Step 4 & 5: Nodal (cN or pN/ypN) + Distant M (No pM0!) */}
        {!isExcludedHistology && (
          <div className="mt-4 border-t border-slate-200 pt-4 dark:border-slate-800">
            <span className="block text-[11px] font-extrabold uppercase tracking-wider text-rose-700 dark:text-rose-300">
              Bước 4 &amp; 5 · Hạch vùng ({isPathOrPostNac ? 'pN / ypN' : 'cN'}) &amp; Di căn xa (M — Không tồn tại pM0)
            </span>

            {!isPathOrPostNac ? (
              <div className="mt-2 grid grid-cols-1 gap-3 sm:grid-cols-3">
                <label className="block">
                  <span className="block text-[11px] font-bold text-slate-700 dark:text-slate-200">
                    Hạch vùng Lâm sàng (cN)
                  </span>
                  <select
                    value={input.clinicalN}
                    onChange={(e) =>
                      update('clinicalN', e.target.value as ClinicalNInput)
                    }
                    className={INPUT_CLS}
                  >
                    <option value="cN0" className={OPTION_CLS}>cN0 — Âm tính lâm sàng/hình ảnh</option>
                    <option value="cN1mi" className={OPTION_CLS}>cN1mi — Vi di căn SLNB trước mổ/NAC</option>
                    <option value="cN1" className={OPTION_CLS}>cN1 — Nách chặng I–II còn di động</option>
                    <option value="cN2a" className={OPTION_CLS}>cN2a — Nách chặng I–II dính nhau/cấu trúc</option>
                    <option value="cN2b" className={OPTION_CLS}>cN2b — Vú trong (LS/CĐHA), nách âm</option>
                    <option value="cN3a" className={OPTION_CLS}>cN3a — Hạch hạ đòn (Chặng III)</option>
                    <option value="cN3b" className={OPTION_CLS}>cN3b — Vú trong + Hạch nách I–II</option>
                    <option value="cN3c" className={OPTION_CLS}>cN3c — Hạch thượng đòn cùng bên</option>
                    <option value="cNX" className={OPTION_CLS}>cNX — Không đánh giá được</option>
                  </select>
                </label>

                <label className="block">
                  <span className="block text-[11px] font-bold text-slate-700 dark:text-slate-200">
                    Hậu tố xác nhận hạch cN
                  </span>
                  <select
                    value={input.clinicalNSuffix}
                    onChange={(e) =>
                      update(
                        'clinicalNSuffix',
                        e.target.value as ClinicalNSuffix
                      )
                    }
                    className={INPUT_CLS}
                  >
                    <option value="none" className={OPTION_CLS}>Không hậu tố (khám/CĐHA)</option>
                    <option value="f" className={OPTION_CLS}>(f) — FNA / Core biopsy (+)</option>
                    <option value="sn" className={OPTION_CLS}>(sn) — Sinh thiết hạch gác trước cắt u/NAC</option>
                  </select>
                </label>

                <label className="block">
                  <span className="block text-[11px] font-bold text-slate-700 dark:text-slate-200">
                    Di căn xa (M · Cấm pM0!)
                  </span>
                  <select
                    value={input.mStatus}
                    onChange={(e) =>
                      update('mStatus', e.target.value as AjccMInput)
                    }
                    className={INPUT_CLS}
                  >
                    <option value="cM0" className={OPTION_CLS}>cM0 — Không di căn xa (LS/CĐHA)</option>
                    <option value="cM0(i+)" className={OPTION_CLS}>cM0(i+) — Chỉ CTC/mô ≤0,2 mm (xếp như M0)</option>
                    <option value="cM1" className={OPTION_CLS}>cM1 — Di căn xa (LS/CĐHA → GĐ IV)</option>
                    <option value="pM1" className={OPTION_CLS}>pM1 — Di căn xa xác nhận MBH (&gt;0,2 mm → GĐ IV)</option>
                  </select>
                </label>
              </div>
            ) : (
              <div className="mt-2 space-y-3">
                <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
                  <label className="block sm:col-span-2">
                    <span className="block text-[11px] font-bold text-slate-700 dark:text-slate-200">
                      Kiểu đánh giá hạch vùng mô bệnh học ({input.mode === 'post_neoadjuvant' ? 'ypN' : 'pN'})
                    </span>
                    <select
                      value={input.pathNMode}
                      onChange={(e) =>
                        update('pathNMode', e.target.value as PathologicalNMode)
                      }
                      className={INPUT_CLS}
                    >
                      <option value="auto_axillary" className={OPTION_CLS}>
                        Tự động tính hạch nách (theo số hạch &gt;0,2 mm, kích thước ổ lớn nhất &amp; ITC)
                      </option>
                      <option value="pN0_mol_plus" className={OPTION_CLS}>
                        N0(mol+) — RT-PCR (+) nhưng không thấy ITC trên H&amp;E/IHC
                      </option>
                      <option value="pN1b_imn_sn" className={OPTION_CLS}>
                        N1b — Hạch gác vú trong (+) (&gt;0,2 mm, âm tính LS/CĐHA)
                      </option>
                      <option value="pN1c_ax_imn_sn" className={OPTION_CLS}>
                        N1c — Kết hợp N1a + N1b
                      </option>
                      <option value="pN2b_imn_clin_ax_neg" className={OPTION_CLS}>
                        N2b — Hạch vú trong (+) trên LS/CĐHA, hạch nách âm tính MBH
                      </option>
                      <option value="pN3a_infraclavicular" className={OPTION_CLS}>
                        N3a — Hạch hạ đòn cùng bên (Chặng III)
                      </option>
                      <option value="pN3b_imn_plus_ax" className={OPTION_CLS}>
                        N3b — N1a/N2a + cN2b HOẶC N2a + N1b
                      </option>
                      <option value="pN3c_supraclavicular" className={OPTION_CLS}>
                        N3c — Hạch thượng đòn cùng bên
                      </option>
                      <option value="pNX" className={OPTION_CLS}>
                        NX — Không đánh giá được hạch vùng
                      </option>
                    </select>
                  </label>

                  <label className="block sm:col-span-2">
                    <span className="block text-[11px] font-bold text-slate-700 dark:text-slate-200">
                      Di căn xa (M — Luôn ghép cM0, KHÔNG tồn tại pM0!)
                    </span>
                    <select
                      value={input.mStatus}
                      onChange={(e) =>
                        update('mStatus', e.target.value as AjccMInput)
                      }
                      className={INPUT_CLS}
                    >
                      <option value="cM0" className={OPTION_CLS}>cM0 — Không bằng chứng di căn xa</option>
                      <option value="cM0(i+)" className={OPTION_CLS}>cM0(i+) — CTC / mô ≤0,2 mm (xếp như M0)</option>
                      <option value="cM1" className={OPTION_CLS}>cM1 — Di căn xa LS/CĐHA (→ GĐ IV)</option>
                      <option value="pM1" className={OPTION_CLS}>pM1 — Di căn xa MBH &gt;0,2 mm (→ GĐ IV)</option>
                    </select>
                  </label>
                </div>

                {input.pathNMode === 'auto_axillary' && (
                  <div className="grid grid-cols-1 gap-3 rounded-xl border border-slate-200 bg-slate-50/75 p-3 sm:grid-cols-2 lg:grid-cols-4 dark:border-slate-800 dark:bg-slate-900/50">
                    <label className="block">
                      <span className="block text-[11px] font-bold text-slate-700 dark:text-slate-200">
                        Số hạch (+) &gt;0,2 mm (KHÔNG đếm ITC)
                      </span>
                      <input
                        type="number"
                        min={0}
                        max={60}
                        value={input.positiveNodesGt02mm}
                        onChange={(e) =>
                          update(
                            'positiveNodesGt02mm',
                            Math.max(0, Number(e.target.value) || 0)
                          )
                        }
                        className={`${INPUT_CLS} num-tabular`}
                      />
                    </label>

                    <label className="block">
                      <span className="block text-[11px] font-bold text-slate-700 dark:text-slate-200">
                        Ổ di căn hạch lớn nhất (mm)
                      </span>
                      <input
                        type="text"
                        inputMode="decimal"
                        value={largestMetRaw}
                        onChange={(e) => {
                          setLargestMetRaw(e.target.value);
                          update(
                            'largestNodalMetMm',
                            parseClinicalNumber(e.target.value)
                          );
                        }}
                        placeholder="≤2 → N1mi · >2 → N1a+"
                        className={`${INPUT_CLS} num-tabular`}
                      />
                    </label>

                    <label className="block">
                      <span className="block text-[11px] font-bold text-slate-700 dark:text-slate-200">
                        Tổng số hạch khảo sát (&lt;6 gắn (sn))
                      </span>
                      <input
                        type="number"
                        min={0}
                        max={80}
                        value={input.totalNodesExamined}
                        onChange={(e) =>
                          update(
                            'totalNodesExamined',
                            Math.max(0, Number(e.target.value) || 0)
                          )
                        }
                        className={`${INPUT_CLS} num-tabular`}
                      />
                    </label>

                    <div className="flex flex-col justify-center gap-2 pt-1">
                      <label className="inline-flex cursor-pointer items-center gap-1.5 text-xs font-bold text-slate-700 dark:text-slate-200">
                        <input
                          type="checkbox"
                          checked={input.hasItcNodes}
                          onChange={(e) => update('hasItcNodes', e.target.checked)}
                          className="h-3.5 w-3.5 rounded accent-rose-600"
                        />
                        Có hạch ITC (≤0,2 mm / &lt;200 TB)
                      </label>
                      <label className="inline-flex cursor-pointer items-center gap-1.5 text-xs font-bold text-slate-700 dark:text-slate-200">
                        <input
                          type="checkbox"
                          checked={input.hadAxillaryDissection}
                          onChange={(e) =>
                            update('hadAxillaryDissection', e.target.checked)
                          }
                          className="h-3.5 w-3.5 rounded accent-rose-600"
                        />
                        Đã vét hạch nách (ALND — bỏ (sn))
                      </label>
                    </div>
                  </div>
                )}

                {input.mode === 'post_neoadjuvant' && (
                  <div className="grid grid-cols-2 gap-3 sm:max-w-md">
                    <label className="block">
                      <span className="block text-[11px] font-bold text-slate-700 dark:text-slate-200">
                        cT ban đầu trước NAC (để tính pPR/NR)
                      </span>
                      <select
                        value={input.postNacBaselineT}
                        onChange={(e) =>
                          update(
                            'postNacBaselineT',
                            e.target.value as FullAjcc8Input['postNacBaselineT']
                          )
                        }
                        className={INPUT_CLS}
                      >
                        <option value="T1" className={OPTION_CLS}>cT1</option>
                        <option value="T2" className={OPTION_CLS}>cT2</option>
                        <option value="T3" className={OPTION_CLS}>cT3</option>
                        <option value="T4" className={OPTION_CLS}>cT4</option>
                      </select>
                    </label>
                    <label className="block">
                      <span className="block text-[11px] font-bold text-slate-700 dark:text-slate-200">
                        cN ban đầu trước NAC
                      </span>
                      <select
                        value={input.postNacBaselineN}
                        onChange={(e) =>
                          update(
                            'postNacBaselineN',
                            e.target.value as FullAjcc8Input['postNacBaselineN']
                          )
                        }
                        className={INPUT_CLS}
                      >
                        <option value="N0" className={OPTION_CLS}>cN0</option>
                        <option value="N1" className={OPTION_CLS}>cN1</option>
                        <option value="N2" className={OPTION_CLS}>cN2</option>
                        <option value="N3" className={OPTION_CLS}>cN3</option>
                      </select>
                    </label>
                  </div>
                )}
              </div>
            )}
          </div>
        )}

        {/* Step 6 & 7: Prognostic Biomarkers (Grade + SBR, ER, PR, HER2, Oncotype RS) */}
        {!isExcludedHistology && input.mode !== 'anatomic_only' && (
          <div className="mt-4 border-t border-slate-200 pt-4 dark:border-slate-800">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span className="text-[11px] font-extrabold uppercase tracking-wider text-rose-700 dark:text-rose-300">
                Bước 6 &amp; 7 · Dấu ấn Tiên lượng Bắt buộc (Grade SBR · ER · PR · HER2 · Oncotype RS)
              </span>
              <button
                type="button"
                onClick={() => setShowSbrHelper((v) => !v)}
                className="inline-flex items-center gap-1 rounded-lg border border-slate-200 bg-slate-50 px-2.5 py-1 text-[11px] font-bold text-slate-700 hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200"
              >
                Tính 3 điểm Nottingham SBR
                {showSbrHelper ? (
                  <ChevronUp className="h-3.5 w-3.5" />
                ) : (
                  <ChevronDown className="h-3.5 w-3.5" />
                )}
              </button>
            </div>

            {showSbrHelper && (
              <div className="mt-2.5 rounded-xl border border-rose-200 bg-rose-50/60 p-3 dark:border-rose-500/35 dark:bg-rose-950/30">
                <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-4">
                  <label className="block">
                    <span className="block text-[11px] font-bold text-slate-700 dark:text-slate-200">
                      1. Tạo ống tuyến (1–3)
                    </span>
                    <select
                      value={sbrTubule}
                      onChange={(e) => {
                        const v = Number(e.target.value) as 1 | 2 | 3;
                        setSbrTubule(v);
                        update('grade', computeSbrGrade(v, sbrNuclear, sbrMitotic).grade);
                      }}
                      className={INPUT_CLS}
                    >
                      <option value={1} className={OPTION_CLS}>1 điểm (&gt;75%)</option>
                      <option value={2} className={OPTION_CLS}>2 điểm (10–75%)</option>
                      <option value={3} className={OPTION_CLS}>3 điểm (&lt;10%)</option>
                    </select>
                  </label>
                  <label className="block">
                    <span className="block text-[11px] font-bold text-slate-700 dark:text-slate-200">
                      2. Đa hình nhân (1–3)
                    </span>
                    <select
                      value={sbrNuclear}
                      onChange={(e) => {
                        const v = Number(e.target.value) as 1 | 2 | 3;
                        setSbrNuclear(v);
                        update('grade', computeSbrGrade(sbrTubule, v, sbrMitotic).grade);
                      }}
                      className={INPUT_CLS}
                    >
                      <option value={1} className={OPTION_CLS}>1 điểm (Nhỏ, đều)</option>
                      <option value={2} className={OPTION_CLS}>2 điểm (Trung bình)</option>
                      <option value={3} className={OPTION_CLS}>3 điểm (Đa hình rõ)</option>
                    </select>
                  </label>
                  <label className="block">
                    <span className="block text-[11px] font-bold text-slate-700 dark:text-slate-200">
                      3. Chỉ số phân bào (1–3)
                    </span>
                    <select
                      value={sbrMitotic}
                      onChange={(e) => {
                        const v = Number(e.target.value) as 1 | 2 | 3;
                        setSbrMitotic(v);
                        update('grade', computeSbrGrade(sbrTubule, sbrNuclear, v).grade);
                      }}
                      className={INPUT_CLS}
                    >
                      <option value={1} className={OPTION_CLS}>1 điểm (Thấp)</option>
                      <option value={2} className={OPTION_CLS}>2 điểm (Trung bình)</option>
                      <option value={3} className={OPTION_CLS}>3 điểm (Cao)</option>
                    </select>
                  </label>
                  <div className="flex flex-col justify-center rounded-xl bg-white/90 px-3 py-2 text-xs dark:bg-slate-900/80">
                    <span className="font-semibold text-slate-500 dark:text-slate-400">
                      Tổng SBR: <strong>{sbrComputed.total}/9</strong>
                    </span>
                    <span className="font-extrabold text-rose-700 dark:text-rose-300">
                      → {sbrComputed.label}
                    </span>
                  </div>
                </div>
              </div>
            )}

            <div className="mt-2.5 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-5">
              <label className="block">
                <span className="block text-[11px] font-bold text-slate-700 dark:text-slate-200">
                  Độ mô học (Grade)
                </span>
                <select
                  value={input.grade}
                  onChange={(e) =>
                    update('grade', e.target.value as AjccGradeInput)
                  }
                  className={INPUT_CLS}
                >
                  <option value="G1" className={OPTION_CLS}>G1 (3–5 điểm)</option>
                  <option value="G2" className={OPTION_CLS}>G2 (6–7 điểm)</option>
                  <option value="G3" className={OPTION_CLS}>G3 (8–9 điểm)</option>
                  <option value="GX" className={OPTION_CLS}>GX (Không đánh giá được)</option>
                </select>
              </label>

              <label className="block">
                <span className="block text-[11px] font-bold text-slate-700 dark:text-slate-200">
                  ER (IHC)
                </span>
                <select
                  value={input.er}
                  onChange={(e) => update('er', e.target.value as AjccErInput)}
                  className={INPUT_CLS}
                >
                  <option value="positive_gt10" className={OPTION_CLS}>ER+ điển hình (&gt; 10%)</option>
                  <option value="low_1_10" className={OPTION_CLS}>ER-low-positive (1%–10%)</option>
                  <option value="negative" className={OPTION_CLS}>ER− (&lt; 1%)</option>
                  <option value="unknown" className={OPTION_CLS}>Chưa rõ / Thiếu</option>
                </select>
              </label>

              <label className="block">
                <span className="block text-[11px] font-bold text-slate-700 dark:text-slate-200">
                  PR (IHC)
                </span>
                <select
                  value={input.pr}
                  onChange={(e) => update('pr', e.target.value as AjccPrInput)}
                  className={INPUT_CLS}
                >
                  <option value="positive" className={OPTION_CLS}>PR+ (≥ 1%)</option>
                  <option value="negative" className={OPTION_CLS}>PR− (&lt; 1%)</option>
                  <option value="unknown" className={OPTION_CLS}>Chưa rõ / Thiếu</option>
                </select>
              </label>

              <label className="block">
                <span className="block text-[11px] font-bold text-slate-700 dark:text-slate-200">
                  HER2 (IHC / ISH)
                </span>
                <select
                  value={input.her2}
                  onChange={(e) =>
                    update('her2', e.target.value as AjccHer2Input)
                  }
                  className={INPUT_CLS}
                >
                  <option value="ihc_0_null" className={OPTION_CLS}>IHC 0 (HER2-Null → HER2−)</option>
                  <option value="ihc_0_ultralow" className={OPTION_CLS}>IHC 0+ (Ultralow → HER2−)</option>
                  <option value="ihc_1_low" className={OPTION_CLS}>IHC 1+ (HER2-Low → HER2−)</option>
                  <option value="ihc_2_ish_neg" className={OPTION_CLS}>IHC 2+ / ISH− (HER2-Low → HER2−)</option>
                  <option value="ihc_2_ish_pos" className={OPTION_CLS}>IHC 2+ / ISH+ (→ HER2+)</option>
                  <option value="ihc_3_pos" className={OPTION_CLS}>IHC 3+ (→ HER2+)</option>
                  <option value="ihc_2_ish_equivocal_2013" className={OPTION_CLS}>ISH Equivocal cũ 2013 (→ HER2−)</option>
                  <option value="ihc_2_ish_pending" className={OPTION_CLS}>IHC 2+ chưa có ISH</option>
                  <option value="unknown" className={OPTION_CLS}>Chưa rõ / Thiếu</option>
                </select>
              </label>

              {showOncotypeInput && (
                <label className="block">
                  <span className="block text-[11px] font-bold text-slate-700 dark:text-slate-200">
                    Oncotype DX RS (T1–2 N0 ER+ HER2−)
                  </span>
                  <input
                    type="text"
                    inputMode="numeric"
                    value={oncotypeRaw}
                    onChange={(e) => {
                      setOncotypeRaw(e.target.value);
                      update('oncotypeRs', parseClinicalNumber(e.target.value));
                    }}
                    placeholder="RS < 11 → IA"
                    className={`${INPUT_CLS} num-tabular`}
                  />
                </label>
              )}
            </div>

            {/* Workup Context Toggles */}
            <div className="mt-3 flex flex-wrap gap-3">
              <label className="inline-flex cursor-pointer items-center gap-1.5 rounded-xl border border-slate-200 bg-slate-50 px-2.5 py-1.5 text-xs font-bold text-slate-700 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200">
                <input
                  type="checkbox"
                  checked={input.hasLocalizedSymptoms}
                  onChange={(e) =>
                    update('hasLocalizedSymptoms', e.target.checked)
                  }
                  className="h-3.5 w-3.5 rounded accent-rose-600"
                />
                Có triệu chứng khu trú / tăng ALP / tăng men gan
              </label>
              <label className="inline-flex cursor-pointer items-center gap-1.5 rounded-xl border border-rose-200 bg-rose-50 px-2.5 py-1.5 text-xs font-bold text-rose-800 dark:border-rose-500/40 dark:bg-rose-950/40 dark:text-rose-200">
                <input
                  type="checkbox"
                  checked={input.isPregnant}
                  onChange={(e) => update('isPregnant', e.target.checked)}
                  className="h-3.5 w-3.5 rounded accent-rose-600"
                />
                Bệnh nhân đang mang thai (PREG-1 Workup)
              </label>
            </div>
          </div>
        )}
      </section>

      {/* === OUTPUT DASHBOARD === */}
      <section className="rounded-2xl border-2 border-rose-300 bg-gradient-to-br from-rose-50/80 via-white to-slate-50 p-4 shadow-xs sm:p-5 dark:border-rose-500/45 dark:from-rose-950/35 dark:via-[#111827] dark:to-slate-950">
        {/* Top Result Cards */}
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
          <div className="rounded-2xl bg-rose-600 p-3.5 text-white shadow-xs dark:bg-rose-500">
            <div className="text-[10px] font-bold uppercase tracking-wider opacity-90">
              Chuỗi TNM Chuẩn hóa
            </div>
            <div className="num-tabular mt-1 text-lg font-black tracking-tight">
              {result.tnmString}
            </div>
            <div className="mt-1 text-[11px] opacity-90">
              {result.primaryStageLabel}
            </div>
          </div>

          <div className="rounded-2xl border border-rose-200 bg-white p-3.5 dark:border-rose-500/35 dark:bg-slate-900">
            <div className="text-[10px] font-bold uppercase tracking-wider text-rose-700 dark:text-rose-300">
              Giai đoạn Chính (Primary Stage)
            </div>
            <div className="num-tabular mt-1 text-xl font-black text-slate-900 dark:text-white">
              {result.primaryStageValue}
            </div>
            {result.oncotypeOverriddenToIA && (
              <span className="mt-1 inline-block rounded-full bg-emerald-600 px-2 py-0.5 text-[10px] font-extrabold text-white">
                Oncotype RS &lt; 11 → IA
              </span>
            )}
          </div>

          <div className="rounded-2xl border border-slate-200 bg-white p-3.5 dark:border-slate-700 dark:bg-slate-900">
            <div className="text-[10px] font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
              Đối chiếu 3 Hệ thống AJCC 8th
            </div>
            <div className="num-tabular mt-1.5 space-y-1 text-xs font-bold">
              <div className="flex justify-between gap-2">
                <span className="text-slate-600 dark:text-slate-300">Tiên lượng Lâm sàng:</span>
                <span className="text-rose-700 dark:text-rose-300">
                  {result.clinicalPrognosticStage
                    ? `GĐ ${result.clinicalPrognosticStage}`
                    : '—'}
                </span>
              </div>
              <div className="flex justify-between gap-2">
                <span className="text-slate-600 dark:text-slate-300">Tiên lượng MBH:</span>
                <span className="text-emerald-700 dark:text-emerald-300">
                  {input.mode === 'post_neoadjuvant'
                    ? 'Khóa sau NAC'
                    : result.pathologicalPrognosticStage
                      ? `GĐ ${result.pathologicalPrognosticStage}`
                      : '—'}
                </span>
              </div>
              <div className="flex justify-between gap-2">
                <span className="text-slate-600 dark:text-slate-300">Giải phẫu tham chiếu:</span>
                <span className="text-slate-900 dark:text-white">
                  {result.anatomicStage === 'Không xếp được'
                    ? '—'
                    : `GĐ ${result.anatomicStage}`}
                </span>
              </div>
            </div>
          </div>

          <div className="rounded-2xl border border-slate-200 bg-white p-3.5 dark:border-slate-700 dark:bg-slate-900">
            <div className="text-[10px] font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
              MD Anderson Bioscore (Bảng 48.4)
            </div>
            <div className="num-tabular mt-1 text-xl font-black text-slate-900 dark:text-white">
              {result.bioscore !== null ? `${result.bioscore} / 3 điểm` : '—'}
            </div>
            <p className="mt-1 text-[11px] leading-snug text-slate-600 dark:text-slate-300">
              {result.bioscoreBreakdown}
            </p>
          </div>
        </div>

        {/* Post-Neoadjuvant Response Banner */}
        {result.postNacResponse && (
          <div
            className={`mt-3.5 rounded-2xl border p-3.5 text-xs ${
              result.postNacResponse.isFalsePcrAlert
                ? 'border-rose-400 bg-rose-50 text-rose-950 dark:border-rose-500/50 dark:bg-rose-950/55 dark:text-rose-100'
                : result.postNacResponse.code === 'pCR'
                  ? 'border-emerald-400 bg-emerald-50 text-emerald-950 dark:border-emerald-500/45 dark:bg-emerald-950/45 dark:text-emerald-100'
                  : 'border-amber-300 bg-amber-50 text-amber-950 dark:border-amber-500/40 dark:bg-amber-950/40 dark:text-amber-100'
            }`}
          >
            <div className="font-extrabold">{result.postNacResponse.label}</div>
            <p className="mt-1 leading-relaxed">{result.postNacResponse.detail}</p>
          </div>
        )}

        {/* Automated Validation & Red-Flag Alerts */}
        {result.alerts.length > 0 && (
          <div className="mt-3.5 space-y-2">
            {result.alerts.map((a) => {
              const cls =
                a.level === 'red'
                  ? 'border-rose-400 bg-rose-50 text-rose-950 dark:border-rose-500/50 dark:bg-rose-950/60 dark:text-rose-100'
                  : a.level === 'amber'
                    ? 'border-amber-300 bg-amber-50 text-amber-950 dark:border-amber-500/45 dark:bg-amber-950/45 dark:text-amber-100'
                    : a.level === 'emerald'
                      ? 'border-emerald-300 bg-emerald-50 text-emerald-950 dark:border-emerald-500/45 dark:bg-emerald-950/40 dark:text-emerald-100'
                      : 'border-sky-300 bg-sky-50 text-sky-950 dark:border-sky-500/45 dark:bg-sky-950/40 dark:text-sky-100';
              const Icon =
                a.level === 'red'
                  ? AlertOctagon
                  : a.level === 'amber'
                    ? AlertTriangle
                    : a.level === 'emerald'
                      ? CheckCircle2
                      : Info;
              return (
                <div
                  key={a.id}
                  className={`flex items-start gap-2.5 rounded-xl border px-3.5 py-2.5 text-xs ${cls}`}
                >
                  <Icon className="mt-0.5 h-4 w-4 shrink-0" />
                  <div>
                    <div className="font-extrabold">{a.title}</div>
                    <p className="mt-0.5 leading-relaxed opacity-95">{a.detail}</p>
                  </div>
                </div>
              );
            })}
          </div>
        )}

        {/* Section 7: Automatic Staging Workup Checklist */}
        <div className="mt-4 rounded-2xl border border-slate-200 bg-white p-4 dark:border-slate-700 dark:bg-slate-900/90">
          <div className="flex items-center gap-2">
            <Stethoscope className="h-4 w-4 text-rose-600 dark:text-rose-400" />
            <h3 className="text-xs font-extrabold uppercase tracking-wider text-slate-900 dark:text-white">
              Checklist Cận lâm sàng Đánh giá Giai đoạn (NCCN v2.2026) — {result.workupGroupTitle}
            </h3>
          </div>
          <div className="mt-2.5 space-y-2">
            {result.workupItems.map((line, i) => (
              <div
                key={i}
                className="rounded-xl border border-slate-200/80 bg-slate-50/80 px-3 py-2 text-xs leading-relaxed text-slate-800 dark:border-slate-700/80 dark:bg-slate-800/60 dark:text-slate-200"
              >
                • {line}
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
