import { useMemo, useState } from 'react';
import {
  AlertTriangle,
  CheckCircle2,
  Compass,
  Globe,
  Microscope,
  ScanLine,
  ShieldAlert,
  Stethoscope,
  XCircle,
} from 'lucide-react';
import { parseClinicalNumber } from '../../../utils/format';
import { evaluateLdctScreening, evaluatePulmonaryNodule } from '../calculations';
import {
  CLINICAL_INVASION_RECURRENCE,
  GLOBAL_US_EPI_CARDS,
  IHC_DIFFERENTIAL_ROWS,
  LDCT_TECHNICAL_SPECS,
  NCCN_11_OCCUPATIONAL_CARCINOGENS,
  PARANEOPLASTIC_ROWS,
  RISK_FACTOR_ROWS,
  SCREENING_TRIALS_4,
  VIETNAM_EPI_ROWS,
  WHO_HISTOLOGY_HIGHLIGHTS,
} from '../data/overviewData';
import type {
  IncidentalRiskLevel,
  NoduleContext,
  NoduleDensity,
  ScreeningNoduleStatus,
} from '../types';
import { getToneBadgeClasses, getToneCardClasses } from './toneStyles';

type OverviewSubTab = 'screening' | 'epi_risk' | 'pathology_clinical';

export function OverviewScreeningTab() {
  const [subTab, setSubTab] = useState<OverviewSubTab>('screening');

  // LDCT Screening Calculator state
  const [ageRaw, setAgeRaw] = useState('62');
  const [packYearsRaw, setPackYearsRaw] = useState('25');
  const [smokingYearsRaw, setSmokingYearsRaw] = useState('25');
  const [quitYearsRaw, setQuitYearsRaw] = useState('16');
  const [isFitForCurative, setIsFitForCurative] = useState(true);
  const [hasSymptomsOrPrior, setHasSymptomsOrPrior] = useState(false);
  const [hasCompetingMortality, setHasCompetingMortality] = useState(false);

  // Pulmonary Nodule Navigator state
  const [noduleContext, setNoduleContext] = useState<NoduleContext>('screening');
  const [noduleDensity, setNoduleDensity] = useState<NoduleDensity>('solid');
  const [noduleStatus, setNoduleStatus] = useState<ScreeningNoduleStatus>('baseline');
  const [incidentalRisk, setIncidentalRisk] = useState<IncidentalRiskLevel>('high');
  const [totalSizeRaw, setTotalSizeRaw] = useState('10');
  const [solidSizeRaw, setSolidSizeRaw] = useState('6');

  const screeningResult = useMemo(
    () =>
      evaluateLdctScreening({
        ageYears: parseClinicalNumber(ageRaw) ?? 0,
        packYears: parseClinicalNumber(packYearsRaw) ?? 0,
        smokingYears: parseClinicalNumber(smokingYearsRaw) ?? 0,
        quitYears: parseClinicalNumber(quitYearsRaw) ?? 0,
        isFitForCurative,
        hasSymptomsOrPriorLungCancer: hasSymptomsOrPrior,
        hasCompetingMortality,
      }),
    [
      ageRaw,
      packYearsRaw,
      smokingYearsRaw,
      quitYearsRaw,
      isFitForCurative,
      hasSymptomsOrPrior,
      hasCompetingMortality,
    ]
  );

  const noduleResult = useMemo(
    () =>
      evaluatePulmonaryNodule({
        context: noduleContext,
        density: noduleDensity,
        status: noduleStatus,
        incidentalRisk,
        totalSizeMm: parseClinicalNumber(totalSizeRaw) ?? 0,
        solidSizeMm: parseClinicalNumber(solidSizeRaw) ?? 0,
      }),
    [
      noduleContext,
      noduleDensity,
      noduleStatus,
      incidentalRisk,
      totalSizeRaw,
      solidSizeRaw,
    ]
  );

  const urgencyStyles =
    noduleResult.urgency === 'red'
      ? 'border-rose-400 bg-rose-50 text-rose-950 dark:border-rose-500/70 dark:bg-rose-950/40 dark:text-rose-100'
      : noduleResult.urgency === 'orange'
        ? 'border-orange-400 bg-orange-50 text-orange-950 dark:border-orange-500/70 dark:bg-orange-950/40 dark:text-orange-100'
        : noduleResult.urgency === 'amber'
          ? 'border-amber-400 bg-amber-50 text-amber-950 dark:border-amber-500/70 dark:bg-amber-950/40 dark:text-amber-100'
          : 'border-emerald-400 bg-emerald-50 text-emerald-950 dark:border-emerald-500/70 dark:bg-emerald-950/40 dark:text-emerald-100';

  return (
    <div className="space-y-4">
      {/* Sub-navigation Pills */}
      <div className="flex flex-wrap items-center gap-2 rounded-2xl border border-slate-200 bg-white p-2 shadow-2xs dark:border-slate-800 dark:bg-[#111827]">
        {[
          { id: 'screening' as const, label: 'Tầm soát LDCT & Nốt phổi (NCCN v1.2026)', icon: ScanLine },
          { id: 'epi_risk' as const, label: 'Dịch tễ VN–Toàn cầu & Nguy cơ', icon: Globe },
          { id: 'pathology_clinical' as const, label: 'Mô bệnh học WHO 2021, IHC & Cận ung thư', icon: Microscope },
        ].map((item) => {
          const Icon = item.icon;
          const active = subTab === item.id;
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => setSubTab(item.id)}
              className={`inline-flex items-center gap-1.5 rounded-xl px-3 py-2 text-xs font-bold transition ${
                active
                  ? 'bg-emerald-600 text-white shadow-xs dark:bg-emerald-400 dark:text-slate-950'
                  : 'bg-slate-50 text-slate-700 hover:bg-slate-100 dark:bg-slate-900/70 dark:text-slate-300 dark:hover:bg-slate-800'
              }`}
            >
              <Icon className="h-3.5 w-3.5 shrink-0" />
              <span>{item.label}</span>
            </button>
          );
        })}
      </div>

      {/* SECTION 1: INTERACTIVE LDCT SCREENING & PULMONARY NODULE NAVIGATOR */}
      {subTab === 'screening' && (
        <div className="space-y-4">
          <div className="grid grid-cols-1 gap-4 xl:grid-cols-2">
            {/* Tool A: LDCT Eligibility */}
            <section className="rounded-2xl border border-slate-200 bg-white p-4 shadow-xs sm:p-5 dark:border-slate-800 dark:bg-[#111827]">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="flex items-center gap-2">
                  <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-emerald-100 text-emerald-700 dark:bg-emerald-500/20 dark:text-emerald-300">
                    <Compass className="h-5 w-5" />
                  </div>
                  <div>
                    <h2 className="text-sm font-extrabold text-slate-900 dark:text-white">
                      Thẩm định Tiêu chuẩn Tầm soát LDCT
                    </h2>
                    <p className="text-[11px] font-medium text-slate-500 dark:text-slate-400">
                      Đối chiếu NCCN v1.2026 vs USPSTF 2021 vs CMS 2022
                    </p>
                  </div>
                </div>
                <div className="flex flex-wrap gap-1">
                  <button
                    type="button"
                    onClick={() => {
                      setAgeRaw('66');
                      setPackYearsRaw('28');
                      setSmokingYearsRaw('24');
                      setQuitYearsRaw('18');
                      setIsFitForCurative(true);
                      setHasSymptomsOrPrior(false);
                      setHasCompetingMortality(false);
                    }}
                    className="rounded-lg bg-slate-100 px-2 py-1 text-[10.5px] font-bold text-slate-700 hover:bg-emerald-100 hover:text-emerald-900 dark:bg-slate-800 dark:text-slate-300 dark:hover:bg-emerald-500/20 dark:hover:text-emerald-200"
                  >
                    Mẫu: Cai &gt;15 năm
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setAgeRaw('56');
                      setPackYearsRaw('12');
                      setSmokingYearsRaw('22');
                      setQuitYearsRaw('0');
                      setIsFitForCurative(true);
                      setHasSymptomsOrPrior(false);
                      setHasCompetingMortality(false);
                    }}
                    className="rounded-lg bg-slate-100 px-2 py-1 text-[10.5px] font-bold text-slate-700 hover:bg-emerald-100 hover:text-emerald-900 dark:bg-slate-800 dark:text-slate-300 dark:hover:bg-emerald-500/20 dark:hover:text-emerald-200"
                  >
                    Mẫu: Cat 2B (≥20 năm)
                  </button>
                </div>
              </div>

              <div className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-4">
                {[
                  { id: 'ldct-age', label: 'Tuổi (năm)', val: ageRaw, set: setAgeRaw },
                  { id: 'ldct-py', label: 'Gói-năm (PY)', val: packYearsRaw, set: setPackYearsRaw },
                  { id: 'ldct-sy', label: 'Số năm hút', val: smokingYearsRaw, set: setSmokingYearsRaw },
                  { id: 'ldct-qy', label: 'Số năm đã cai (0=đang hút)', val: quitYearsRaw, set: setQuitYearsRaw },
                ].map((f) => (
                  <label key={f.id} className="block">
                    <span className="block text-[11px] font-bold text-slate-600 dark:text-slate-300">
                      {f.label}
                    </span>
                    <input
                      id={f.id}
                      type="text"
                      inputMode="decimal"
                      value={f.val}
                      onChange={(e) => f.set(e.target.value)}
                      className="num-tabular mt-1 w-full rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-xs font-bold text-slate-900 focus:border-emerald-500 focus:bg-white focus:ring-2 focus:ring-emerald-500/20 focus:outline-none dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100 dark:focus:border-emerald-400 dark:focus:bg-slate-900"
                    />
                  </label>
                ))}
              </div>

              <div className="mt-3 flex flex-wrap gap-2">
                <label className="inline-flex cursor-pointer items-center gap-2 rounded-xl border border-slate-200 bg-slate-50/80 px-3 py-1.5 text-xs font-semibold text-slate-700 dark:border-slate-800 dark:bg-slate-900/60 dark:text-slate-200">
                  <input
                    type="checkbox"
                    checked={isFitForCurative}
                    onChange={(e) => setIsFitForCurative(e.target.checked)}
                    className="h-3.5 w-3.5 rounded accent-emerald-600"
                  />
                  Đủ sức điều trị triệt căn (PT/SABR)
                </label>
                <label className="inline-flex cursor-pointer items-center gap-2 rounded-xl border border-slate-200 bg-slate-50/80 px-3 py-1.5 text-xs font-semibold text-slate-700 dark:border-slate-800 dark:bg-slate-900/60 dark:text-slate-200">
                  <input
                    type="checkbox"
                    checked={hasSymptomsOrPrior}
                    onChange={(e) => setHasSymptomsOrPrior(e.target.checked)}
                    className="h-3.5 w-3.5 rounded accent-rose-600"
                  />
                  Có triệu chứng / Tiền sử K phổi
                </label>
                <label className="inline-flex cursor-pointer items-center gap-2 rounded-xl border border-slate-200 bg-slate-50/80 px-3 py-1.5 text-xs font-semibold text-slate-700 dark:border-slate-800 dark:bg-slate-900/60 dark:text-slate-200">
                  <input
                    type="checkbox"
                    checked={hasCompetingMortality}
                    onChange={(e) => setHasCompetingMortality(e.target.checked)}
                    className="h-3.5 w-3.5 rounded accent-rose-600"
                  />
                  Bệnh cạnh tranh tử vong gần
                </label>
              </div>

              {/* Screening Outputs */}
              <div className="mt-4 space-y-2.5">
                <div
                  className={`rounded-xl border-2 p-3 ${
                    screeningResult.nccnEligible
                      ? 'border-emerald-400 bg-emerald-50/80 dark:border-emerald-500/60 dark:bg-emerald-950/35'
                      : 'border-slate-300 bg-slate-50 dark:border-slate-700 dark:bg-slate-900/70'
                  }`}
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-xs font-extrabold text-slate-900 dark:text-white">
                      NCCN Screening v1.2026 (Chuẩn ưu tiên)
                    </span>
                    <span
                      className={`inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-[11px] font-extrabold ${
                        screeningResult.nccnEligible
                          ? 'bg-emerald-600 text-white dark:bg-emerald-400 dark:text-slate-950'
                          : 'bg-slate-200 text-slate-700 dark:bg-slate-800 dark:text-slate-300'
                      }`}
                    >
                      {screeningResult.nccnEligible ? (
                        <CheckCircle2 className="h-3.5 w-3.5" />
                      ) : (
                        <XCircle className="h-3.5 w-3.5" />
                      )}
                      {screeningResult.nccnCategory}
                    </span>
                  </div>
                  <p className="mt-1.5 text-xs leading-relaxed text-slate-700 dark:text-slate-200">
                    {screeningResult.nccnReason}
                  </p>
                </div>

                <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
                  <div className="rounded-xl border border-slate-200 bg-slate-50/70 p-2.5 dark:border-slate-800 dark:bg-slate-900/55">
                    <div className="flex items-center justify-between gap-1">
                      <span className="text-[11px] font-extrabold text-sky-800 dark:text-sky-300">
                        USPSTF 2021 (Grade B)
                      </span>
                      <span
                        className={`rounded-md px-1.5 py-0.5 text-[10px] font-extrabold ${
                          screeningResult.uspstfEligible
                            ? 'bg-emerald-100 text-emerald-800 dark:bg-emerald-500/20 dark:text-emerald-200'
                            : 'bg-rose-100 text-rose-800 dark:bg-rose-500/20 dark:text-rose-200'
                        }`}
                      >
                        {screeningResult.uspstfEligible ? 'Đạt' : 'Không đạt'}
                      </span>
                    </div>
                    <p className="mt-1 text-[11px] leading-relaxed text-slate-600 dark:text-slate-400">
                      {screeningResult.uspstfReason}
                    </p>
                  </div>
                  <div className="rounded-xl border border-slate-200 bg-slate-50/70 p-2.5 dark:border-slate-800 dark:bg-slate-900/55">
                    <div className="flex items-center justify-between gap-1">
                      <span className="text-[11px] font-extrabold text-amber-800 dark:text-amber-300">
                        CMS 2022 (Bảo hiểm Mỹ)
                      </span>
                      <span
                        className={`rounded-md px-1.5 py-0.5 text-[10px] font-extrabold ${
                          screeningResult.cmsEligible
                            ? 'bg-emerald-100 text-emerald-800 dark:bg-emerald-500/20 dark:text-emerald-200'
                            : 'bg-rose-100 text-rose-800 dark:bg-rose-500/20 dark:text-rose-200'
                        }`}
                      >
                        {screeningResult.cmsEligible ? 'Đạt' : 'Không đạt'}
                      </span>
                    </div>
                    <p className="mt-1 text-[11px] leading-relaxed text-slate-600 dark:text-slate-400">
                      {screeningResult.cmsReason}
                    </p>
                  </div>
                </div>

                {screeningResult.warnings.length > 0 && (
                  <div className="space-y-1 rounded-xl border border-amber-300 bg-amber-50/80 p-2.5 text-[11px] text-amber-950 dark:border-amber-500/40 dark:bg-amber-950/35 dark:text-amber-100">
                    {screeningResult.warnings.map((w) => (
                      <p key={w} className="flex items-start gap-1.5 leading-relaxed font-medium">
                        <AlertTriangle className="mt-0.5 h-3.5 w-3.5 shrink-0 text-amber-600 dark:text-amber-400" />
                        <span>{w}</span>
                      </p>
                    ))}
                  </div>
                )}
              </div>
            </section>

            {/* Tool B: Pulmonary Nodule Management */}
            <section className="rounded-2xl border border-slate-200 bg-white p-4 shadow-xs sm:p-5 dark:border-slate-800 dark:bg-[#111827]">
              <div className="flex items-center gap-2">
                <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-sky-100 text-sky-700 dark:bg-sky-500/20 dark:text-sky-300">
                  <ScanLine className="h-5 w-5" />
                </div>
                <div>
                  <h2 className="text-sm font-extrabold text-slate-900 dark:text-white">
                    Tra cứu Xử trí Nốt Phổi (Tầm soát vs Tình cờ)
                  </h2>
                  <p className="text-[11px] font-medium text-slate-500 dark:text-slate-400">
                    NCCN Screening v1.2026 (LCS-2..11) vs Incidental v3.2024
                  </p>
                </div>
              </div>

              <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2">
                <label className="block">
                  <span className="block text-[11px] font-bold text-slate-600 dark:text-slate-300">
                    Bối cảnh phát hiện
                  </span>
                  <select
                    value={noduleContext}
                    onChange={(e) => {
                      const next = e.target.value as NoduleContext;
                      setNoduleContext(next);
                      if (
                        next === 'incidental' &&
                        (noduleDensity === 'endobronchial' || noduleDensity === 'infectious')
                      ) {
                        setNoduleDensity('solid');
                      }
                    }}
                    className="mt-1 w-full rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-xs font-bold text-slate-900 focus:border-emerald-500 focus:bg-white focus:ring-2 focus:ring-emerald-500/20 focus:outline-none dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100 dark:focus:border-emerald-400 dark:focus:bg-slate-900"
                  >
                    <option value="screening" className="bg-white text-slate-900 dark:bg-slate-900 dark:text-slate-100">
                      Tầm soát LDCT (NCCN v1.2026)
                    </option>
                    <option value="incidental" className="bg-white text-slate-900 dark:bg-slate-900 dark:text-slate-100">
                      Nốt Tình cờ (Incidental NCCN v3.2024)
                    </option>
                  </select>
                </label>

                <label className="block">
                  <span className="block text-[11px] font-bold text-slate-600 dark:text-slate-300">
                    Mật độ / Hình thái nốt
                  </span>
                  <select
                    value={noduleDensity}
                    onChange={(e) => setNoduleDensity(e.target.value as NoduleDensity)}
                    className="mt-1 w-full rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-xs font-bold text-slate-900 focus:border-emerald-500 focus:bg-white focus:ring-2 focus:ring-emerald-500/20 focus:outline-none dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100 dark:focus:border-emerald-400 dark:focus:bg-slate-900"
                  >
                    <option value="solid" className="bg-white text-slate-900 dark:bg-slate-900 dark:text-slate-100">
                      Nốt Đặc (Solid)
                    </option>
                    <option value="part_solid" className="bg-white text-slate-900 dark:bg-slate-900 dark:text-slate-100">
                      Nốt Bán đặc (Part-solid)
                    </option>
                    <option value="ggo" className="bg-white text-slate-900 dark:bg-slate-900 dark:text-slate-100">
                      Nốt Kính mờ thuần (Pure GGO)
                    </option>
                    {noduleContext === 'screening' && (
                      <>
                        <option value="endobronchial" className="bg-white text-slate-900 dark:bg-slate-900 dark:text-slate-100">
                          Nốt nội khí–phế quản (Lung-RADS v2022)
                        </option>
                        <option value="infectious" className="bg-white text-slate-900 dark:bg-slate-900 dark:text-slate-100">
                          Nghi viêm / nhiễm trùng nhiều ổ
                        </option>
                      </>
                    )}
                  </select>
                </label>

                {noduleContext === 'screening' &&
                  noduleDensity !== 'endobronchial' &&
                  noduleDensity !== 'infectious' && (
                    <label className="block">
                      <span className="block text-[11px] font-bold text-slate-600 dark:text-slate-300">
                        Diễn tiến nốt (Tầm soát)
                      </span>
                      <select
                        value={noduleStatus}
                        onChange={(e) => setNoduleStatus(e.target.value as ScreeningNoduleStatus)}
                        className="mt-1 w-full rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-xs font-bold text-slate-900 focus:border-emerald-500 focus:bg-white focus:ring-2 focus:ring-emerald-500/20 focus:outline-none dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100 dark:focus:border-emerald-400 dark:focus:bg-slate-900"
                      >
                        <option value="baseline" className="bg-white text-slate-900 dark:bg-slate-900 dark:text-slate-100">
                          Nốt nền (Baseline) / Ổn định
                        </option>
                        <option value="new" className="bg-white text-slate-900 dark:bg-slate-900 dark:text-slate-100">
                          Nốt mới xuất hiện (New ≥4 mm)
                        </option>
                        <option value="growing" className="bg-white text-slate-900 dark:bg-slate-900 dark:text-slate-100">
                          Nốt tăng trưởng (tăng &gt;1,5 mm)
                        </option>
                      </select>
                    </label>
                  )}

                {noduleContext === 'incidental' && noduleDensity === 'solid' && (
                  <label className="block">
                    <span className="block text-[11px] font-bold text-slate-600 dark:text-slate-300">
                      Phân tầng nguy cơ lâm sàng
                    </span>
                    <select
                      value={incidentalRisk}
                      onChange={(e) => setIncidentalRisk(e.target.value as IncidentalRiskLevel)}
                      className="mt-1 w-full rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-xs font-bold text-slate-900 focus:border-emerald-500 focus:bg-white focus:ring-2 focus:ring-emerald-500/20 focus:outline-none dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100 dark:focus:border-emerald-400 dark:focus:bg-slate-900"
                    >
                      <option value="low" className="bg-white text-slate-900 dark:bg-slate-900 dark:text-slate-100">
                        Nguy cơ thấp
                      </option>
                      <option value="high" className="bg-white text-slate-900 dark:bg-slate-900 dark:text-slate-100">
                        Nguy cơ cao
                      </option>
                    </select>
                  </label>
                )}

                {noduleDensity !== 'endobronchial' && noduleDensity !== 'infectious' && (
                  <div className="grid grid-cols-2 gap-2">
                    <label className="block">
                      <span className="block text-[11px] font-bold text-slate-600 dark:text-slate-300">
                        Đường kính TB (mm)
                      </span>
                      <input
                        type="text"
                        inputMode="decimal"
                        value={totalSizeRaw}
                        onChange={(e) => setTotalSizeRaw(e.target.value)}
                        className="num-tabular mt-1 w-full rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-xs font-bold text-slate-900 focus:border-emerald-500 focus:bg-white focus:ring-2 focus:ring-emerald-500/20 focus:outline-none dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100 dark:focus:border-emerald-400 dark:focus:bg-slate-900"
                      />
                    </label>
                    {noduleDensity === 'part_solid' && (
                      <label className="block">
                        <span className="block text-[11px] font-bold text-slate-600 dark:text-slate-300">
                          Phần đặc (mm)
                        </span>
                        <input
                          type="text"
                          inputMode="decimal"
                          value={solidSizeRaw}
                          onChange={(e) => setSolidSizeRaw(e.target.value)}
                          className="num-tabular mt-1 w-full rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-xs font-bold text-slate-900 focus:border-emerald-500 focus:bg-white focus:ring-2 focus:ring-emerald-500/20 focus:outline-none dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100 dark:focus:border-emerald-400 dark:focus:bg-slate-900"
                        />
                      </label>
                    )}
                  </div>
                )}
              </div>

              <div className={`mt-4 rounded-xl border-2 p-3.5 ${urgencyStyles}`}>
                <p className="text-[11px] font-extrabold tracking-wide uppercase opacity-80">
                  {noduleResult.headline}
                </p>
                <p className="mt-1 text-sm font-black">{noduleResult.action}</p>
                <p className="mt-1.5 text-xs leading-relaxed opacity-90">{noduleResult.rationale}</p>
                <ul className="mt-2 space-y-1 border-t border-current/15 pt-2 text-[11px] leading-relaxed">
                  {noduleResult.alerts.map((a) => (
                    <li key={a}>• {a}</li>
                  ))}
                </ul>
              </div>
            </section>
          </div>

          {/* LDCT Technical Specs + 4 Pivotal Screening Trials */}
          <section className="rounded-2xl border border-slate-200 bg-white p-4 shadow-xs sm:p-5 dark:border-slate-800 dark:bg-[#111827]">
            <h3 className="text-sm font-extrabold text-slate-900 dark:text-white">
              Thông số Kỹ thuật LDCT Chuẩn (LCS-A) &amp; 4 Nghiên cứu Tầm soát Bản lề
            </h3>
            <div className="mt-3 grid grid-cols-1 gap-2.5 md:grid-cols-2">
              {LDCT_TECHNICAL_SPECS.map((spec) => (
                <div
                  key={spec.label}
                  className="rounded-xl border border-slate-200 bg-slate-50/70 p-3 dark:border-slate-800 dark:bg-slate-900/55"
                >
                  <span className="text-[11px] font-extrabold text-emerald-700 uppercase dark:text-emerald-300">
                    {spec.label}
                  </span>
                  <p className="num-tabular mt-1 text-xs leading-relaxed text-slate-700 dark:text-slate-200">
                    {spec.value}
                  </p>
                </div>
              ))}
            </div>

            <div className="mt-4 overflow-x-auto rounded-xl border border-slate-200 dark:border-slate-800">
              <table className="w-full min-w-[680px] border-collapse text-left text-xs">
                <thead>
                  <tr className="bg-slate-100 text-[11px] font-extrabold text-slate-700 uppercase dark:bg-slate-800/90 dark:text-slate-200">
                    <th className="px-3 py-2.5">Nghiên cứu</th>
                    <th className="px-3 py-2.5">Dân số &amp; Thiết kế</th>
                    <th className="px-3 py-2.5">Giảm Tử vong &amp; Dịch chuyển Giai đoạn</th>
                    <th className="px-3 py-2.5">Dương tính giả &amp; Lưu ý</th>
                  </tr>
                </thead>
                <tbody className="num-tabular divide-y divide-slate-200 dark:divide-slate-800">
                  {SCREENING_TRIALS_4.map((row) => (
                    <tr
                      key={row.trial}
                      className="hover:bg-slate-50/80 dark:hover:bg-slate-900/50"
                    >
                      <td className="px-3 py-2.5 font-extrabold text-emerald-800 dark:text-emerald-300">
                        {row.trial}
                      </td>
                      <td className="px-3 py-2.5 text-slate-700 dark:text-slate-300">
                        {row.population}
                      </td>
                      <td className="px-3 py-2.5 font-semibold text-slate-900 dark:text-slate-100">
                        {row.mortalityAndStage}
                      </td>
                      <td className="px-3 py-2.5 text-slate-600 dark:text-slate-400">
                        {row.falsePositiveAndNotes}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>
        </div>
      )}

      {/* SECTION 2: EPIDEMIOLOGY & RISK FACTORS */}
      {subTab === 'epi_risk' && (
        <div className="space-y-4">
          <div className="grid grid-cols-1 gap-3 md:grid-cols-2">
            {GLOBAL_US_EPI_CARDS.map((card) => (
              <div
                key={card.region}
                className={`rounded-2xl border p-4 shadow-2xs ${getToneCardClasses(card.tone)}`}
              >
                <span className={`inline-block rounded-md px-2 py-0.5 text-[10.5px] font-extrabold ${getToneBadgeClasses(card.tone)}`}>
                  {card.region}
                </span>
                <p className="num-tabular mt-2 text-sm font-black text-slate-900 dark:text-white">
                  {card.headline}
                </p>
                <p className="num-tabular mt-1 text-xs leading-relaxed text-slate-700 dark:text-slate-300">
                  {card.detail}
                </p>
              </div>
            ))}
          </div>

          <section className="rounded-2xl border border-slate-200 bg-white p-4 shadow-xs sm:p-5 dark:border-slate-800 dark:bg-[#111827]">
            <h3 className="text-sm font-extrabold text-slate-900 dark:text-white">
              🇻🇳 Bảng Chỉ số Dịch tễ Ung thư Phổi tại Việt Nam (GLOBOCAN 2022 &amp; BVUB 2024)
            </h3>
            <div className="mt-3 overflow-x-auto rounded-xl border border-slate-200 dark:border-slate-800">
              <table className="w-full min-w-[680px] border-collapse text-left text-xs">
                <thead>
                  <tr className="bg-slate-100 text-[11px] font-extrabold text-slate-700 uppercase dark:bg-slate-800/90 dark:text-slate-200">
                    <th className="px-3 py-2.5">Chỉ số Dịch tễ</th>
                    <th className="px-3 py-2.5">Số liệu Thống kê</th>
                    <th className="px-3 py-2.5">Thứ hạng &amp; Nhận xét Lâm sàng</th>
                    <th className="px-3 py-2.5">Nguồn</th>
                  </tr>
                </thead>
                <tbody className="num-tabular divide-y divide-slate-200 dark:divide-slate-800">
                  {VIETNAM_EPI_ROWS.map((row) => (
                    <tr key={row.indicator} className="hover:bg-slate-50/70 dark:hover:bg-slate-900/50">
                      <td className="px-3 py-2.5 font-bold text-slate-900 dark:text-slate-100">
                        {row.indicator}
                      </td>
                      <td className="px-3 py-2.5 font-extrabold text-emerald-800 dark:text-emerald-300">
                        {row.statistic}
                      </td>
                      <td className="px-3 py-2.5 text-slate-700 dark:text-slate-300">
                        {row.clinicalNote}
                      </td>
                      <td className="px-3 py-2.5 text-[11px] font-semibold text-slate-500 dark:text-slate-400">
                        {row.source}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>

          {/* Risk Factors & Smoking Cessation */}
          <section className="rounded-2xl border border-slate-200 bg-white p-4 shadow-xs sm:p-5 dark:border-slate-800 dark:bg-[#111827]">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h3 className="text-sm font-extrabold text-slate-900 dark:text-white">
                9 Nhóm Yếu tố Nguy cơ Ung thư Phổi &amp; 11 Tác nhân Nghề nghiệp (NCCN)
              </h3>
              <span className="rounded-full bg-rose-100 px-2.5 py-0.5 text-[11px] font-extrabold text-rose-800 dark:bg-rose-500/20 dark:text-rose-200">
                10%–25% toàn cầu chưa từng hút thuốc
              </span>
            </div>

            <div className="mt-3 rounded-xl border border-emerald-200 bg-emerald-50/70 p-3 text-xs leading-relaxed text-emerald-950 dark:border-emerald-500/30 dark:bg-emerald-950/30 dark:text-emerald-100">
              <strong className="font-extrabold">Cai thuốc lá — Không bao giờ là quá muộn:</strong> Cai trước tuổi trung niên tránh <strong>&gt;90% nguy cơ</strong>; sau chẩn đoán NSCLC, tiếp tục hút tăng biến chứng hô hấp hậu phẫu tới <strong>6 lần</strong> → cai tối thiểu <strong>≥2 tuần (lý tưởng 4–8 tuần) trước phẫu thuật</strong>. Phối hợp tư vấn 5 A&apos;s + thuốc FDA: <strong>NRT, Bupropion, Varenicline</strong> (mạnh hơn Bupropion đơn). <strong>LDCT KHÔNG thay thế cai thuốc lá!</strong>
            </div>

            <div className="mt-3 flex flex-wrap gap-1.5">
              <span className="text-[11px] font-extrabold text-slate-600 dark:text-slate-300">
                11 chất nghề nghiệp NCCN:
              </span>
              {NCCN_11_OCCUPATIONAL_CARCINOGENS.map((c) => (
                <span
                  key={c}
                  className="rounded-md bg-rose-50 px-2 py-0.5 text-[11px] font-semibold text-rose-800 ring-1 ring-rose-200 dark:bg-rose-500/15 dark:text-rose-200 dark:ring-rose-400/25"
                >
                  {c}
                </span>
              ))}
            </div>

            <div className="mt-3 overflow-x-auto rounded-xl border border-slate-200 dark:border-slate-800">
              <table className="w-full min-w-[740px] border-collapse text-left text-xs">
                <thead>
                  <tr className="bg-slate-100 text-[11px] font-extrabold text-slate-700 uppercase dark:bg-slate-800/90 dark:text-slate-200">
                    <th className="px-3 py-2.5">Nhóm Nguy cơ</th>
                    <th className="px-3 py-2.5">Mức độ Nguy cơ (RR / HR)</th>
                    <th className="px-3 py-2.5">Cơ chế &amp; Đặc điểm Dịch tễ</th>
                    <th className="px-3 py-2.5">Chính sách Tầm soát NCCN v1.2026</th>
                  </tr>
                </thead>
                <tbody className="num-tabular divide-y divide-slate-200 dark:divide-slate-800">
                  {RISK_FACTOR_ROWS.map((row) => (
                    <tr key={row.group} className="hover:bg-slate-50/70 dark:hover:bg-slate-900/50">
                      <td className="px-3 py-2.5 align-top">
                        <span className={`inline-block rounded-md px-2 py-0.5 text-[11px] font-extrabold ${getToneBadgeClasses(row.tone)}`}>
                          {row.group}
                        </span>
                      </td>
                      <td className="px-3 py-2.5 align-top font-bold text-slate-900 dark:text-slate-100">
                        {row.riskMagnitude}
                      </td>
                      <td className="px-3 py-2.5 align-top text-slate-700 dark:text-slate-300">
                        {row.mechanism}
                      </td>
                      <td className="px-3 py-2.5 align-top text-slate-600 dark:text-slate-400">
                        {row.screeningPolicy}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>
        </div>
      )}

      {/* SECTION 3: PATHOLOGY WHO 2021, IHC & PARANEOPLASTIC SYNDROMES */}
      {subTab === 'pathology_clinical' && (
        <div className="space-y-4">
          <div className="grid grid-cols-1 gap-3 lg:grid-cols-3">
            {WHO_HISTOLOGY_HIGHLIGHTS.map((card) => (
              <div
                key={card.title}
                className="rounded-2xl border border-slate-200 bg-white p-4 shadow-2xs dark:border-slate-800 dark:bg-[#111827]"
              >
                <h3 className="text-xs font-extrabold text-emerald-800 uppercase dark:text-emerald-300">
                  {card.title}
                </h3>
                <p className="num-tabular mt-2 text-xs leading-relaxed text-slate-700 dark:text-slate-300">
                  {card.text}
                </p>
              </div>
            ))}
          </div>

          <section className="rounded-2xl border border-slate-200 bg-white p-4 shadow-xs sm:p-5 dark:border-slate-800 dark:bg-[#111827]">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h3 className="text-sm font-extrabold text-slate-900 dark:text-white">
                Bảng Hóa mô Miễn dịch (IHC) Chẩn đoán Phân biệt NSCLC &amp; Thần kinh Nội tiết
              </h3>
              <span className="rounded-full bg-sky-100 px-2.5 py-0.5 text-[11px] font-bold text-sky-800 dark:bg-sky-500/20 dark:text-sky-200">
                Tiết kiệm mô: Panel tối giản TTF-1 + p40
              </span>
            </div>
            <div className="mt-3 overflow-x-auto rounded-xl border border-slate-200 dark:border-slate-800">
              <table className="w-full min-w-[700px] border-collapse text-left text-xs">
                <thead>
                  <tr className="bg-slate-100 text-[11px] font-extrabold text-slate-700 uppercase dark:bg-slate-800/90 dark:text-slate-200">
                    <th className="px-3 py-2.5">Thể Mô bệnh học</th>
                    <th className="px-3 py-2.5">Marker Dương tính (+)</th>
                    <th className="px-3 py-2.5">Marker Âm tính (−)</th>
                    <th className="px-3 py-2.5">Chẩn đoán Phân biệt / WHO 2021</th>
                  </tr>
                </thead>
                <tbody className="num-tabular divide-y divide-slate-200 dark:divide-slate-800">
                  {IHC_DIFFERENTIAL_ROWS.map((row) => (
                    <tr key={row.histology} className="hover:bg-slate-50/70 dark:hover:bg-slate-900/50">
                      <td className="px-3 py-2.5 align-top">
                        <span className={`inline-block rounded-md px-2 py-0.5 text-[11px] font-extrabold ${getToneBadgeClasses(row.tone)}`}>
                          {row.histology}
                        </span>
                      </td>
                      <td className="px-3 py-2.5 align-top font-bold text-emerald-800 dark:text-emerald-300">
                        {row.positiveMarkers}
                      </td>
                      <td className="px-3 py-2.5 align-top font-semibold text-rose-700 dark:text-rose-300">
                        {row.negativeMarkers}
                      </td>
                      <td className="px-3 py-2.5 align-top text-slate-700 dark:text-slate-300">
                        {row.differentialNotes}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>

          <section className="rounded-2xl border border-slate-200 bg-white p-4 shadow-xs sm:p-5 dark:border-slate-800 dark:bg-[#111827]">
            <div className="flex items-start gap-2">
              <Stethoscope className="mt-0.5 h-4 w-4 shrink-0 text-orange-600 dark:text-orange-400" />
              <div>
                <h3 className="text-sm font-extrabold text-slate-900 dark:text-white">
                  Hội chứng Cận ung thư (KHÔNG chống chỉ định điều trị triệt căn!)
                </h3>
                <p className="text-[11px] text-slate-500 dark:text-slate-400">
                  Không phải do xâm lấn hay di căn trực tiếp; lưu ý bẫy ANP trong SIADH &amp; ngược cơ lực LEMS vs Myasthenia Gravis
                </p>
              </div>
            </div>
            <div className="mt-3 overflow-x-auto rounded-xl border border-slate-200 dark:border-slate-800">
              <table className="w-full min-w-[720px] border-collapse text-left text-xs">
                <thead>
                  <tr className="bg-slate-100 text-[11px] font-extrabold text-slate-700 uppercase dark:bg-slate-800/90 dark:text-slate-200">
                    <th className="px-3 py-2.5">Hội chứng</th>
                    <th className="px-3 py-2.5">Tần suất &amp; Mô học</th>
                    <th className="px-3 py-2.5">Cơ chế</th>
                    <th className="px-3 py-2.5">Cảnh báo Lâm sàng &amp; Xử trí</th>
                  </tr>
                </thead>
                <tbody className="num-tabular divide-y divide-slate-200 dark:divide-slate-800">
                  {PARANEOPLASTIC_ROWS.map((row) => (
                    <tr key={row.syndrome} className="hover:bg-slate-50/70 dark:hover:bg-slate-900/50">
                      <td className="px-3 py-2.5 align-top">
                        <span className={`inline-block rounded-md px-2 py-0.5 text-[11px] font-extrabold ${getToneBadgeClasses(row.tone)}`}>
                          {row.syndrome}
                        </span>
                      </td>
                      <td className="px-3 py-2.5 align-top font-semibold text-slate-900 dark:text-slate-100">
                        {row.frequencyHistology}
                      </td>
                      <td className="px-3 py-2.5 align-top text-slate-700 dark:text-slate-300">
                        {row.mechanism}
                      </td>
                      <td className="px-3 py-2.5 align-top text-slate-700 dark:text-slate-300">
                        {row.managementAlert}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>

          <div className="grid grid-cols-1 gap-3 lg:grid-cols-3">
            {CLINICAL_INVASION_RECURRENCE.map((block) => (
              <div
                key={block.title}
                className="rounded-2xl border border-slate-200 bg-white p-4 shadow-2xs dark:border-slate-800 dark:bg-[#111827]"
              >
                <div className="flex items-center gap-1.5">
                  <ShieldAlert className="h-4 w-4 text-orange-600 dark:text-orange-400" />
                  <h3 className="text-xs font-extrabold text-slate-900 uppercase dark:text-white">
                    {block.title}
                  </h3>
                </div>
                <ul className="num-tabular mt-2.5 space-y-2 text-xs leading-relaxed text-slate-700 dark:text-slate-300">
                  {block.bullets.map((b) => (
                    <li key={b}>• {b}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
