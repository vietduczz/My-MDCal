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
        d.id === 'piperacillin' || d.id === 'cotrimoxazole' || d.id === 'moxifloxacin'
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
      d.id === 'piperacillin' || d.id === 'cotrimoxazole' || d.id === 'moxifloxacin'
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
      {/* 1. INTERACTIVE PUMP RATE & CONCENTRATION SAFETY CALCULATOR */}
      <section className="rounded-2xl border border-slate-200 bg-white p-4 shadow-xs sm:p-5 dark:border-slate-800 dark:bg-[#111827]">
        <div className="mb-4 flex items-start gap-2.5 border-b border-slate-100 pb-3.5 dark:border-slate-800">
          <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-teal-100 text-teal-700 dark:bg-teal-950 dark:text-teal-400">
            <Droplets className="h-5 w-5" />
          </div>
          <div>
            <h2 className="text-base font-bold text-slate-900 dark:text-slate-50">
              Máy tính Tốc độ truyền (mL/giờ) &amp; Kiểm tra Nồng độ sau pha
            </h2>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              Tự động kiểm tra ngưỡng nồng độ tối đa (Vancomycin ≤ 5 mg/mL &amp; ≤ 10 mg/phút; Cipro ≤ 2 mg/mL; Levo ≤ 5 mg/mL), cấm IV bolus và tương kỵ Ceftriaxone–Ca²⁺.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 gap-4 lg:grid-cols-12">
          {/* Controls */}
          <div className="space-y-3 lg:col-span-7">
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
              <div>
                <label
                  htmlFor="inf-drug"
                  className="mb-1 block text-xs font-semibold text-slate-700 dark:text-slate-200"
                >
                  Chọn kháng sinh (24 thuốc)
                </label>
                <select
                  id="inf-drug"
                  value={drugId}
                  onChange={(e) => handleSelectDrug(e.target.value as AntibioticId)}
                  className="w-full rounded-xl border border-slate-200 bg-white px-3 py-2 text-xs font-bold text-slate-900 focus:border-teal-500 focus:outline-none dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100"
                >
                  {ANTIBIOTIC_DRUGS_24.map((d) => (
                    <option key={d.id} value={d.id}>
                      {d.index}. {d.name} ({d.strengths})
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <span className="mb-1 block text-xs font-semibold text-slate-700 dark:text-slate-200">
                  Đường dùng dự kiến
                </span>
                <div className="grid grid-cols-3 gap-1">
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
                      className={`rounded-xl border py-2 text-xs font-bold transition ${
                        route === r.id
                          ? 'border-teal-600 bg-teal-700 text-white dark:border-teal-400 dark:bg-teal-500 dark:text-slate-950'
                          : 'border-slate-200 bg-slate-50 text-slate-700 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-300'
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
                <label className="mb-1 block text-xs font-semibold text-slate-700 dark:text-slate-200">
                  Tổng liều (mg)
                </label>
                <input
                  type="text"
                  inputMode="decimal"
                  value={doseInput}
                  onChange={(e) => setDoseInput(e.target.value)}
                  className="num-tabular w-full rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm font-bold text-slate-900 focus:border-teal-500 focus:outline-none dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100"
                />
              </div>
              <div>
                <label className="mb-1 block text-xs font-semibold text-slate-700 dark:text-slate-200">
                  Thể tích pha (mL)
                </label>
                <input
                  type="text"
                  inputMode="decimal"
                  value={volumeInput}
                  onChange={(e) => setVolumeInput(e.target.value)}
                  className="num-tabular w-full rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm font-bold text-slate-900 focus:border-teal-500 focus:outline-none dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100"
                />
              </div>
              <div>
                <label className="mb-1 block text-xs font-semibold text-slate-700 dark:text-slate-200">
                  Thời gian (phút)
                </label>
                <input
                  type="text"
                  inputMode="decimal"
                  value={durationInput}
                  onChange={(e) => setDurationInput(e.target.value)}
                  className="num-tabular w-full rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm font-bold text-slate-900 focus:border-teal-500 focus:outline-none dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100"
                />
              </div>
            </div>

            <div>
              <span className="mb-1 block text-xs font-semibold text-slate-700 dark:text-slate-200">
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
                    className={`rounded-xl border px-2.5 py-2 text-[11px] font-bold transition ${
                      diluent === s.id
                        ? s.id === 'rl_hartmann' && activeDrug.calciumIncompatible
                          ? 'border-red-600 bg-red-600 text-white'
                          : 'border-teal-600 bg-teal-50 text-teal-900 ring-1 ring-teal-600 dark:bg-teal-950/50 dark:text-teal-200'
                        : 'border-slate-200 bg-slate-50 text-slate-700 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-300'
                    }`}
                  >
                    {s.label}
                  </button>
                ))}
              </div>
            </div>

            {/* Official Phụ lục 4 guide for selected drug */}
            <div className="rounded-xl border border-slate-200 bg-slate-50/70 p-3 text-xs space-y-1 dark:border-slate-800 dark:bg-slate-900/50">
              <p className="font-extrabold text-teal-800 dark:text-teal-300">
                Hướng dẫn Phụ lục 4 BYT — {activeDrug.name} ({activeDrug.strengths}):
              </p>
              <p className="text-slate-700 dark:text-slate-300">
                • <strong>Tiêm bắp (IM):</strong> {activeDrug.imPrep}
              </p>
              <p className="text-slate-700 dark:text-slate-300">
                • <strong>IV bolus:</strong> {activeDrug.ivBolusPrep}
              </p>
              <p className="text-slate-700 dark:text-slate-300">
                • <strong>Truyền TM:</strong> {activeDrug.ivInfusionPrep}
              </p>
              <p className="text-slate-700 dark:text-slate-300">
                • <strong>Dung môi &amp; ổn định:</strong> {activeDrug.compatibleSolvents}
              </p>
            </div>
          </div>

          {/* Calculated Output Panel */}
          <div className="space-y-3 lg:col-span-5">
            <div className="num-tabular grid grid-cols-2 gap-2.5 rounded-xl border border-teal-200 bg-teal-50/55 p-3.5 dark:border-teal-900/70 dark:bg-teal-950/30">
              <div>
                <span className="block text-[10px] font-extrabold text-teal-800 uppercase dark:text-teal-300">
                  Tốc độ máy truyền
                </span>
                <strong className="mt-1 block text-xl font-extrabold text-slate-900 dark:text-slate-50">
                  {calc.rateMlPerHr !== null
                    ? `${formatViNumber(calc.rateMlPerHr, 1)} mL/giờ`
                    : '—'}
                </strong>
              </div>
              <div>
                <span className="block text-[10px] font-extrabold text-teal-800 uppercase dark:text-teal-300">
                  Nồng độ sau pha
                </span>
                <strong className="mt-1 block text-xl font-extrabold text-slate-900 dark:text-slate-50">
                  {calc.concentrationMgPerMl !== null
                    ? `${formatViNumber(calc.concentrationMgPerMl, 2)} mg/mL`
                    : '—'}
                </strong>
              </div>
              {calc.rateMgPerMin !== null && (
                <div className="col-span-2 border-t border-teal-200/80 pt-2 text-xs text-slate-700 dark:border-teal-900 dark:text-slate-300">
                  Tốc độ thuốc: <strong>{formatViNumber(calc.rateMgPerMin, 2)} mg/phút</strong>
                  {activeDrug.maxRateMgPerMin && (
                    <span className="ml-1 text-slate-500">
                      (giới hạn ≤ {activeDrug.maxRateMgPerMin} mg/phút)
                    </span>
                  )}
                </div>
              )}
              {calc.fosfomycinSodiumMeq !== null && (
                <div className="col-span-2 rounded-lg bg-amber-100/80 px-2.5 py-1.5 text-xs font-bold text-amber-950 dark:bg-amber-950/60 dark:text-amber-200">
                  Tải lượng Na⁺ của liều này: {formatViNumber(calc.fosfomycinSodiumMeq, 1)} mEq Na⁺ (14,4 mEq/g)
                </div>
              )}
            </div>

            {calc.redFlags.map((flag) => (
              <div
                key={flag}
                role="alert"
                className="flex items-start gap-2 rounded-xl border border-red-300 border-l-4 border-l-red-600 bg-red-50 p-3 text-xs font-bold text-red-950 dark:border-red-900 dark:border-l-red-500 dark:bg-red-950/55 dark:text-red-100"
              >
                <AlertOctagon className="mt-0.5 h-4 w-4 shrink-0 text-red-600 dark:text-red-400" />
                <span>{flag}</span>
              </div>
            ))}

            {calc.warnings.map((warn) => (
              <div
                key={warn}
                className="flex items-start gap-2 rounded-xl border border-amber-200 border-l-4 border-l-amber-500 bg-amber-50 p-3 text-xs font-semibold text-amber-950 dark:border-amber-900 dark:border-l-amber-400 dark:bg-amber-950/40 dark:text-amber-100"
              >
                <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0 text-amber-600 dark:text-amber-400" />
                <span>{warn}</span>
              </div>
            ))}

            {calc.redFlags.length === 0 && calc.warnings.length === 0 && (
              <div className="rounded-xl border border-emerald-200 bg-emerald-50/70 p-3 text-xs font-semibold text-emerald-900 dark:border-emerald-900 dark:bg-emerald-950/35 dark:text-emerald-200">
                Thông số pha và tốc độ truyền nằm trong ngưỡng an toàn Phụ lục 4 BYT.
              </div>
            )}
          </div>
        </div>
      </section>

      {/* 2. COMPLETE PHỤ LỤC 4 TABLE (ALL 24 ANTIBIOTICS) */}
      <section className="rounded-2xl border border-slate-200 bg-white p-4 shadow-xs sm:p-5 dark:border-slate-800 dark:bg-[#111827]">
        <div className="mb-3.5 flex flex-wrap items-center justify-between gap-2 border-b border-slate-100 pb-3 dark:border-slate-800">
          <div className="flex items-center gap-2">
            <Syringe className="h-5 w-5 text-teal-600 dark:text-teal-400" />
            <h2 className="text-base font-bold text-slate-900 dark:text-slate-50">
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
              className="w-full rounded-xl border border-slate-200 bg-slate-50 py-1.5 pr-3 pl-8 text-xs text-slate-900 focus:border-teal-500 focus:bg-white focus:outline-none dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100"
            />
          </div>
        </div>

        {/* Desktop Table */}
        <div className="hidden overflow-x-auto md:block">
          <table className="w-full border-collapse text-left text-xs">
            <thead>
              <tr className="border-b border-slate-200 bg-slate-50 text-[11px] font-bold text-slate-600 uppercase dark:border-slate-800 dark:bg-slate-900/70 dark:text-slate-400">
                <th className="rounded-tl-xl px-2.5 py-2.5">Kháng sinh</th>
                <th className="px-2.5 py-2.5">Tiêm bắp (IM)</th>
                <th className="px-2.5 py-2.5">IV bolus</th>
                <th className="px-2.5 py-2.5">Truyền TM &amp; Thời gian</th>
                <th className="rounded-tr-xl px-2.5 py-2.5">Dung môi &amp; Lưu ý</th>
              </tr>
            </thead>
            <tbody className="num-tabular divide-y divide-slate-100 dark:divide-slate-800">
              {filteredTable.map((d) => (
                <tr
                  key={d.id}
                  onClick={() => handleSelectDrug(d.id)}
                  className={`cursor-pointer align-top transition hover:bg-teal-50/40 dark:hover:bg-teal-950/20 ${
                    d.id === drugId ? 'bg-teal-50/60 dark:bg-teal-950/30' : ''
                  }`}
                >
                  <td className="px-2.5 py-2.5 font-extrabold text-slate-900 dark:text-slate-100">
                    {d.index}. {d.name}
                    <span className="block text-[10px] font-medium text-slate-500">
                      {d.strengths}
                    </span>
                  </td>
                  <td className="px-2.5 py-2.5 text-slate-700 dark:text-slate-300">
                    {d.imPrep}
                  </td>
                  <td
                    className={`px-2.5 py-2.5 ${
                      d.noIvBolus
                        ? 'font-bold text-red-700 dark:text-red-400'
                        : 'text-slate-700 dark:text-slate-300'
                    }`}
                  >
                    {d.ivBolusPrep}
                  </td>
                  <td className="px-2.5 py-2.5 text-slate-700 dark:text-slate-300">
                    {d.ivInfusionPrep}
                  </td>
                  <td className="px-2.5 py-2.5 text-slate-700 dark:text-slate-300">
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
              className="rounded-xl border border-slate-200 bg-slate-50/70 p-3 text-xs dark:border-slate-800 dark:bg-slate-900/50"
            >
              <strong className="text-sm text-slate-900 dark:text-slate-100">
                {d.index}. {d.name} ({d.strengths})
              </strong>
              <p className="mt-1 text-slate-700 dark:text-slate-300">
                <strong>Truyền TM:</strong> {d.ivInfusionPrep}
              </p>
              <p
                className={`mt-0.5 ${
                  d.noIvBolus
                    ? 'font-bold text-red-700 dark:text-red-400'
                    : 'text-slate-600 dark:text-slate-400'
                }`}
              >
                <strong>IV bolus:</strong> {d.ivBolusPrep} · <strong>IM:</strong> {d.imPrep}
              </p>
              <p className="mt-0.5 text-[11px] text-slate-600 dark:text-slate-400">
                <strong>Dung môi:</strong> {d.compatibleSolvents}
              </p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
