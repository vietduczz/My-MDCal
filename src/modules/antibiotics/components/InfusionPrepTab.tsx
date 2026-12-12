import { useEffect, useMemo, useState } from 'react';
import {
  AlertOctagon,
  AlertTriangle,
  Droplets,
  Search,
  Syringe,
} from 'lucide-react';
import {
  formatViNumber,
  normalizeSearchText,
  parseClinicalNumber,
} from '../../../utils/format';
import { calculateInfusionSafety } from '../calculations';
import { ANTIBIOTIC_DRUGS_24, DRUG_BY_ID } from '../data/drugs24';
import type { AntibioticId, DiluentChoice, InfusionRoute } from '../types';
import { getDrugGroupChipClass } from '../utils/uiHelpers';

interface InfusionPrepTabProps {
  focusedDrugId: AntibioticId | null;
}

export function InfusionPrepTab({ focusedDrugId }: InfusionPrepTabProps) {
  const initialDrug =
    (focusedDrugId && DRUG_BY_ID[focusedDrugId]) || DRUG_BY_ID['vancomycin'];

  const [drugId, setDrugId] = useState<AntibioticId>(initialDrug.id);
  const [doseInput, setDoseInput] = useState(String(initialDrug.defaultDoseMg));
  const [volumeInput, setVolumeInput] = useState(
    String(initialDrug.defaultVolumeMl)
  );
  const [durationInput, setDurationInput] = useState(
    String(initialDrug.defaultDurationMin)
  );
  const [route, setRoute] = useState<InfusionRoute>('iv_infusion');
  const [diluent, setDiluent] = useState<DiluentChoice>('nacl09');
  const [tableSearch, setTableSearch] = useState('');

  useEffect(() => {
    if (focusedDrugId && DRUG_BY_ID[focusedDrugId]) {
      const d = DRUG_BY_ID[focusedDrugId];
      setDrugId(d.id);
      setDoseInput(String(d.defaultDoseMg));
      setVolumeInput(String(d.defaultVolumeMl));
      setDurationInput(String(d.defaultDurationMin));
      setRoute('iv_infusion');
      setDiluent(
        d.id === 'piperacillin' ||
          d.id === 'cotrimoxazole' ||
          d.id === 'moxifloxacin'
          ? 'glu5'
          : 'nacl09'
      );
    }
  }, [focusedDrugId]);

  const activeDrug = DRUG_BY_ID[drugId] ?? ANTIBIOTIC_DRUGS_24[0];

  const handleSelectDrug = (nextId: AntibioticId) => {
    const d = DRUG_BY_ID[nextId];
    if (!d) return;
    setDrugId(d.id);
    setDoseInput(String(d.defaultDoseMg));
    setVolumeInput(String(d.defaultVolumeMl));
    setDurationInput(String(d.defaultDurationMin));
    setRoute('iv_infusion');
    setDiluent(
      d.id === 'piperacillin' ||
        d.id === 'cotrimoxazole' ||
        d.id === 'moxifloxacin'
        ? 'glu5'
        : 'nacl09'
    );
  };

  const calc = calculateInfusionSafety(
    activeDrug,
    parseClinicalNumber(doseInput),
    parseClinicalNumber(volumeInput),
    parseClinicalNumber(durationInput),
    route,
    diluent
  );

  const filteredTable = useMemo(() => {
    const q = normalizeSearchText(tableSearch);
    if (!q) return ANTIBIOTIC_DRUGS_24;
    return ANTIBIOTIC_DRUGS_24.filter((d) =>
      normalizeSearchText(
        `${d.name} ${d.groupLabel} ${d.compatibleSolvents} ${d.ivInfusionPrep}`
      ).includes(q)
    );
  }, [tableSearch]);

  return (
    <div className="space-y-5">
      {/* 1. INTERACTIVE PUMP RATE (mL/h) + DROPS/MIN + CONCENTRATION SAFETY CALCULATOR */}
      <section className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm sm:p-5 dark:border-slate-800 dark:bg-[#111827]">
        <div className="mb-4 flex items-start gap-2.5 border-b border-slate-100 pb-3.5 dark:border-slate-800">
          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-sky-500 to-teal-600 text-white shadow-sm">
            <Droplets className="h-5 w-5" />
          </div>
          <div>
            <h2 className="text-base font-extrabold text-slate-950 dark:text-white">
              Máy tính Tốc độ truyền (mL/giờ · giọt/phút) &amp; Kiểm tra Nồng độ sau pha
            </h2>
            <p className="mt-0.5 text-xs font-medium text-slate-600 dark:text-slate-300">
              Tính ngay <strong>mL/giờ</strong> và <strong>giọt/phút</strong> (<code>mL/h ÷ 3 = V × 20 ÷ phút</code>), kiểm tra ngưỡng Vancomycin (≤ 5 mg/mL &amp; ≤ 10 mg/phút), cấm IV bolus và tương kỵ Ceftriaxone–Ca²⁺.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 gap-4 lg:grid-cols-12">
          {/* Controls */}
          <div className="space-y-3.5 lg:col-span-7">
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
              <div>
                <label
                  htmlFor="inf-drug"
                  className="mb-1 block text-xs font-bold text-slate-800 dark:text-slate-200"
                >
                  Chọn kháng sinh (24 thuốc)
                </label>
                <select
                  id="inf-drug"
                  value={drugId}
                  onChange={(e) => handleSelectDrug(e.target.value as AntibioticId)}
                  className="w-full rounded-xl border border-slate-300 bg-white px-3 py-2.5 text-xs font-bold text-slate-950 focus:border-teal-500 focus:ring-2 focus:ring-teal-500/20 focus:outline-none dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100"
                >
                  {ANTIBIOTIC_DRUGS_24.map((d) => (
                    <option key={d.id} value={d.id}>
                      {d.index}. {d.name} ({d.strengths})
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <span className="mb-1 block text-xs font-bold text-slate-800 dark:text-slate-200">
                  Đường dùng dự kiến
                </span>
                <div className="grid grid-cols-3 gap-1.5">
                  {(
                    [
                      { id: 'iv_infusion', label: 'Truyền TM' },
                      { id: 'iv_bolus', label: 'IV bolus' },
                      { id: 'im', label: 'Tiêm bắp' },
                    ] as { id: InfusionRoute; label: string }[]
                  ).map((r) => (
                    <button
                      key={r.id}
                      type="button"
                      onClick={() => setRoute(r.id)}
                      className={`rounded-xl border py-2 text-xs font-extrabold transition ${
                        route === r.id
                          ? 'border-teal-700 bg-teal-700 text-white shadow-xs dark:border-teal-400 dark:bg-teal-400 dark:text-slate-950'
                          : 'border-slate-200 bg-slate-50 text-slate-700 hover:border-teal-400 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200'
                      }`}
                    >
                      {r.label}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            <div className="grid grid-cols-3 gap-2.5">
              <div>
                <label className="mb-1 block text-xs font-bold text-slate-800 dark:text-slate-200">
                  Tổng liều (mg)
                </label>
                <input
                  type="text"
                  inputMode="decimal"
                  value={doseInput}
                  onChange={(e) => setDoseInput(e.target.value)}
                  className="num-tabular w-full rounded-xl border border-slate-300 bg-white px-3 py-2 text-sm font-extrabold text-slate-950 focus:border-teal-500 focus:outline-none dark:border-slate-700 dark:bg-slate-950 dark:text-white"
                />
              </div>
              <div>
                <label className="mb-1 block text-xs font-bold text-slate-800 dark:text-slate-200">
                  Thể tích pha (mL)
                </label>
                <input
                  type="text"
                  inputMode="decimal"
                  value={volumeInput}
                  onChange={(e) => setVolumeInput(e.target.value)}
                  className="num-tabular w-full rounded-xl border border-slate-300 bg-white px-3 py-2 text-sm font-extrabold text-slate-950 focus:border-teal-500 focus:outline-none dark:border-slate-700 dark:bg-slate-950 dark:text-white"
                />
              </div>
              <div>
                <label className="mb-1 block text-xs font-bold text-slate-800 dark:text-slate-200">
                  Thời gian (phút)
                </label>
                <input
                  type="text"
                  inputMode="decimal"
                  value={durationInput}
                  onChange={(e) => setDurationInput(e.target.value)}
                  className="num-tabular w-full rounded-xl border border-slate-300 bg-white px-3 py-2 text-sm font-extrabold text-slate-950 focus:border-teal-500 focus:outline-none dark:border-slate-700 dark:bg-slate-950 dark:text-white"
                />
              </div>
            </div>

            <div>
              <span className="mb-1 block text-xs font-bold text-slate-800 dark:text-slate-200">
                Dung môi pha loãng
              </span>
              <div className="grid grid-cols-2 gap-1.5 sm:grid-cols-4">
                {(
                  [
                    { id: 'nacl09', label: 'NaCl 0,9%' },
                    { id: 'glu5', label: 'Glucose 5%' },
                    { id: 'rl_hartmann', label: 'Ringer Lactat / Hartmann' },
                    { id: 'ncpt', label: 'Nước cất pha tiêm' },
                  ] as { id: DiluentChoice; label: string }[]
                ).map((s) => (
                  <button
                    key={s.id}
                    type="button"
                    onClick={() => setDiluent(s.id)}
                    className={`rounded-xl border px-2.5 py-2 text-xs font-bold transition ${
                      diluent === s.id
                        ? s.id === 'rl_hartmann' && activeDrug.calciumIncompatible
                          ? 'border-red-600 bg-red-600 text-white'
                          : 'border-teal-600 bg-teal-50 text-teal-950 ring-1 ring-teal-600 dark:border-teal-400 dark:bg-teal-950/60 dark:text-teal-100'
                        : 'border-slate-200 bg-slate-50 text-slate-700 hover:border-teal-400 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-300'
                    }`}
                  >
                    {s.label}
                  </button>
                ))}
              </div>
            </div>

            {/* Official Phụ lục 4 guide for selected drug */}
            <div className="space-y-1.5 rounded-xl border border-sky-200 bg-sky-50/55 p-3.5 text-xs dark:border-sky-900/70 dark:bg-sky-950/30">
              <div className="flex flex-wrap items-center gap-2">
                <p className="text-[13px] font-extrabold text-sky-950 dark:text-sky-200">
                  Phụ lục 4 BYT — {activeDrug.name} ({activeDrug.strengths})
                </p>
                <span
                  className={`rounded-md border px-1.5 py-0.5 text-[10px] font-bold ${getDrugGroupChipClass(activeDrug.group)}`}
                >
                  {activeDrug.groupLabel}
                </span>
              </div>
              <p className="text-slate-800 dark:text-slate-200">
                • <strong>Tiêm bắp (IM):</strong> {activeDrug.imPrep}
              </p>
              <p
                className={
                  activeDrug.noIvBolus
                    ? 'font-bold text-red-700 dark:text-red-400'
                    : 'text-slate-800 dark:text-slate-200'
                }
              >
                • <strong>IV bolus:</strong> {activeDrug.ivBolusPrep}
              </p>
              <p className="text-slate-800 dark:text-slate-200">
                • <strong>Truyền TM:</strong> {activeDrug.ivInfusionPrep}
              </p>
              <p className="text-slate-800 dark:text-slate-200">
                • <strong>Dung môi &amp; ổn định:</strong> {activeDrug.compatibleSolvents}
              </p>
            </div>
          </div>

          {/* Vivid Calculated Output Panel (mL/h + GIỌT/PHÚT + Concentration) */}
          <div className="space-y-3 lg:col-span-5">
            {/* Primary Rate & Drops/min Hero Cards */}
            <div className="num-tabular grid grid-cols-2 gap-2.5">
              <div className="rounded-2xl bg-gradient-to-br from-teal-600 to-emerald-700 p-3.5 text-white shadow-md shadow-teal-600/20">
                <span className="block text-[10px] font-extrabold tracking-wider text-teal-100 uppercase">
                  Tốc độ máy truyền
                </span>
                <strong className="mt-1 block text-2xl font-black sm:text-3xl">
                  {calc.rateMlPerHr !== null
                    ? formatViNumber(calc.rateMlPerHr, 1)
                    : '—'}
                </strong>
                <span className="text-xs font-bold text-teal-100">mL / giờ</span>
              </div>

              <div className="rounded-2xl bg-gradient-to-br from-sky-600 to-indigo-700 p-3.5 text-white shadow-md shadow-sky-600/20">
                <span className="block text-[10px] font-extrabold tracking-wider text-sky-100 uppercase">
                  Số giọt / phút
                </span>
                <strong className="mt-1 block text-2xl font-black sm:text-3xl">
                  {calc.dropsPerMinRounded !== null
                    ? `~${calc.dropsPerMinRounded}`
                    : '—'}
                </strong>
                <span className="text-xs font-bold text-sky-100">
                  giọt/phút{' '}
                  {calc.dropsPerMin !== null &&
                    `(${formatViNumber(calc.dropsPerMin, 1)})`}
                </span>
              </div>
            </div>

            {/* Formula Explanation & Concentration Strip */}
            <div className="num-tabular rounded-xl border border-slate-200 bg-slate-50/90 p-3 text-xs dark:border-slate-800 dark:bg-slate-900/70">
              <p className="text-[11px] font-semibold text-sky-900 dark:text-sky-300">
                Công thức: <strong>Giọt/phút</strong> = Tốc độ (mL/h) ÷ 3 = Thể tích (mL) × 20 ÷ Thời gian (phút)
              </p>
              <div className="mt-2 grid grid-cols-2 gap-2 border-t border-slate-200 pt-2 dark:border-slate-800">
                <div>
                  <span className="block text-[10px] font-bold text-slate-500 uppercase dark:text-slate-400">
                    Nồng độ sau pha
                  </span>
                  <strong className="text-sm font-extrabold text-slate-950 dark:text-white">
                    {calc.concentrationMgPerMl !== null
                      ? `${formatViNumber(calc.concentrationMgPerMl, 2)} mg/mL`
                      : '—'}
                  </strong>
                  {activeDrug.maxConcMgPerMl && (
                    <span className="block text-[10px] font-semibold text-slate-600 dark:text-slate-400">
                      Trần ≤ {formatViNumber(activeDrug.maxConcMgPerMl, 1)} mg/mL
                    </span>
                  )}
                </div>
                <div>
                  <span className="block text-[10px] font-bold text-slate-500 uppercase dark:text-slate-400">
                    Tốc độ thuốc
                  </span>
                  <strong className="text-sm font-extrabold text-slate-950 dark:text-white">
                    {calc.rateMgPerMin !== null
                      ? `${formatViNumber(calc.rateMgPerMin, 2)} mg/phút`
                      : '—'}
                  </strong>
                  {activeDrug.maxRateMgPerMin && (
                    <span className="block text-[10px] font-semibold text-slate-600 dark:text-slate-400">
                      Trần ≤ {activeDrug.maxRateMgPerMin} mg/phút
                    </span>
                  )}
                </div>
              </div>

              {calc.fosfomycinSodiumMeq !== null && (
                <div className="mt-2 rounded-lg border border-orange-300 bg-orange-50 px-2.5 py-1.5 text-xs font-extrabold text-orange-950 dark:border-orange-800 dark:bg-orange-950/60 dark:text-orange-200">
                  Tải lượng Na⁺ của liều này: {formatViNumber(calc.fosfomycinSodiumMeq, 1)} mEq Na⁺ (14,4 mEq/g)
                </div>
              )}
            </div>

            {calc.redFlags.map((flag) => (
              <div
                key={flag}
                role="alert"
                className="flex items-start gap-2 rounded-xl border border-red-300 border-l-4 border-l-red-600 bg-red-50 p-3 text-xs font-extrabold text-red-950 dark:border-red-900 dark:border-l-red-500 dark:bg-red-950/55 dark:text-red-100"
              >
                <AlertOctagon className="mt-0.5 h-4 w-4 shrink-0 text-red-600 dark:text-red-400" />
                <span>{flag}</span>
              </div>
            ))}

            {calc.warnings.map((warn) => (
              <div
                key={warn}
                className="flex items-start gap-2 rounded-xl border border-amber-300 border-l-4 border-l-amber-500 bg-amber-50 p-3 text-xs font-bold text-amber-950 dark:border-amber-900 dark:border-l-amber-400 dark:bg-amber-950/45 dark:text-amber-100"
              >
                <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0 text-amber-600 dark:text-amber-400" />
                <span>{warn}</span>
              </div>
            ))}

            {calc.redFlags.length === 0 && calc.warnings.length === 0 && (
              <div className="rounded-xl border border-emerald-300 bg-emerald-50/90 p-3 text-xs font-bold text-emerald-950 dark:border-emerald-800 dark:bg-emerald-950/40 dark:text-emerald-200">
                ✓ Thông số pha, nồng độ và tốc độ truyền nằm trong ngưỡng an toàn Phụ lục 4 BYT.
              </div>
            )}
          </div>
        </div>
      </section>

      {/* 2. COMPLETE PHỤ LỤC 4 TABLE (ALL 24 ANTIBIOTICS — COLORFUL & CRISP) */}
      <section className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm sm:p-5 dark:border-slate-800 dark:bg-[#111827]">
        <div className="mb-3.5 flex flex-wrap items-center justify-between gap-2 border-b border-slate-100 pb-3 dark:border-slate-800">
          <div className="flex items-center gap-2">
            <Syringe className="h-5 w-5 text-teal-600 dark:text-teal-400" />
            <h2 className="text-base font-extrabold text-slate-950 dark:text-white">
              Bảng Phụ lục 4 — Pha tiêm/truyền 24 Kháng sinh
            </h2>
          </div>
          <div className="relative w-full sm:w-64">
            <Search className="pointer-events-none absolute top-1/2 left-2.5 h-3.5 w-3.5 -translate-y-1/2 text-slate-400" />
            <input
              type="search"
              value={tableSearch}
              onChange={(e) => setTableSearch(e.target.value)}
              placeholder="Lọc theo tên kháng sinh, dung môi..."
              className="w-full rounded-xl border border-slate-300 bg-slate-50 py-1.5 pr-3 pl-8 text-xs text-slate-950 focus:border-teal-500 focus:bg-white focus:outline-none dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100 dark:focus:bg-slate-900"
            />
          </div>
        </div>

        {/* Desktop Table */}
        <div className="hidden overflow-x-auto rounded-xl border border-slate-200 md:block dark:border-slate-800">
          <table className="w-full border-collapse text-left text-[13px]">
            <thead>
              <tr className="border-b-2 border-slate-200 bg-slate-100/90 text-[11px] font-extrabold text-slate-700 uppercase dark:border-slate-700 dark:bg-slate-900 dark:text-slate-300">
                <th className="px-3 py-3">Kháng sinh</th>
                <th className="px-3 py-3">Tiêm bắp (IM)</th>
                <th className="px-3 py-3">IV bolus</th>
                <th className="bg-teal-50/70 px-3 py-3 text-teal-900 dark:bg-teal-950/40 dark:text-teal-200">
                  Truyền TM &amp; Thời gian
                </th>
                <th className="px-3 py-3">Dung môi &amp; Lưu ý</th>
              </tr>
            </thead>
            <tbody className="num-tabular divide-y divide-slate-200 dark:divide-slate-800">
              {filteredTable.map((d) => (
                <tr
                  key={d.id}
                  onClick={() => handleSelectDrug(d.id)}
                  className={`cursor-pointer align-top transition odd:bg-white even:bg-slate-50/80 hover:bg-teal-50/60 dark:odd:bg-[#111827] dark:even:bg-slate-900/50 dark:hover:bg-teal-950/30 ${
                    d.id === drugId
                      ? '!bg-teal-50 ring-1 ring-inset ring-teal-400 dark:!bg-teal-950/50'
                      : ''
                  }`}
                >
                  <td className="px-3 py-3">
                    <strong className="block text-sm font-extrabold text-slate-950 dark:text-white">
                      {d.index}. {d.name}
                    </strong>
                    <span
                      className={`mt-1 inline-block rounded-md border px-1.5 py-0.5 text-[10px] font-bold ${getDrugGroupChipClass(d.group)}`}
                    >
                      {d.strengths}
                    </span>
                  </td>
                  <td
                    className={`px-3 py-3 ${
                      d.noIm
                        ? 'font-bold text-rose-700 dark:text-rose-400'
                        : 'text-slate-800 dark:text-slate-200'
                    }`}
                  >
                    {d.imPrep}
                  </td>
                  <td
                    className={`px-3 py-3 ${
                      d.noIvBolus
                        ? 'font-extrabold text-red-700 dark:text-red-400'
                        : 'text-slate-800 dark:text-slate-200'
                    }`}
                  >
                    {d.ivBolusPrep}
                  </td>
                  <td className="bg-teal-50/30 px-3 py-3 font-medium text-slate-900 dark:bg-teal-950/15 dark:text-slate-100">
                    {d.ivInfusionPrep}
                  </td>
                  <td className="px-3 py-3 text-slate-800 dark:text-slate-200">
                    {d.compatibleSolvents}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Mobile Cards */}
        <div className="num-tabular space-y-2.5 md:hidden">
          {filteredTable.map((d) => (
            <div
              key={d.id}
              onClick={() => handleSelectDrug(d.id)}
              className="rounded-xl border border-slate-200 bg-slate-50/80 p-3.5 text-xs shadow-2xs dark:border-slate-800 dark:bg-slate-900/60"
            >
              <div className="flex flex-wrap items-center justify-between gap-1.5">
                <strong className="text-sm font-extrabold text-slate-950 dark:text-white">
                  {d.index}. {d.name}
                </strong>
                <span
                  className={`rounded-md border px-1.5 py-0.5 text-[10px] font-bold ${getDrugGroupChipClass(d.group)}`}
                >
                  {d.strengths}
                </span>
              </div>
              <p className="mt-1.5 text-[13px] font-medium text-slate-900 dark:text-slate-100">
                <strong>Truyền TM:</strong> {d.ivInfusionPrep}
              </p>
              <p
                className={`mt-1 ${
                  d.noIvBolus
                    ? 'font-extrabold text-red-700 dark:text-red-400'
                    : 'text-slate-700 dark:text-slate-300'
                }`}
              >
                <strong>IV bolus:</strong> {d.ivBolusPrep} · <strong>IM:</strong> {d.imPrep}
              </p>
              <p className="mt-1 text-slate-700 dark:text-slate-300">
                <strong>Dung môi:</strong> {d.compatibleSolvents}
              </p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
