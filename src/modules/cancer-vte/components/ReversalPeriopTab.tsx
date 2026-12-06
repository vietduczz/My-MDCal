import { useState } from 'react';
import {
  AlertOctagon,
  Clock,
  Droplets,
  Info,
  ShieldAlert,
  Syringe,
} from 'lucide-react';
import { formatViNumber, parseClinicalNumber } from '../../../utils/format';
import {
  calculateProtamineForEnoxaparin,
  calculateProtamineForUfh,
  calculateWarfarinPcc,
} from '../calculations';
import { UFH_APTT_TABLE } from '../constants';
import type { ReversalDrugType } from '../types';

interface ReversalPeriopTabProps {
  weightKgInput: string;
}

export function ReversalPeriopTab({ weightKgInput }: ReversalPeriopTabProps) {
  const [drug, setDrug] = useState<ReversalDrugType>('apixaban_rivaroxaban');
  const [localWeight, setLocalWeight] = useState(weightKgInput || '');
  const [ufhLast4hUnits, setUfhLast4hUnits] = useState('4000');
  const [enoxDoseMg, setEnoxDoseMg] = useState('60');
  const [enoxHours, setEnoxHours] = useState<'under8' | '8to12' | 'over12'>('under8');
  const [warfarinInr, setWarfarinInr] = useState<'2to4' | '4to6' | 'over6'>('4to6');

  const effectiveWeight =
    parseClinicalNumber(localWeight) ?? parseClinicalNumber(weightKgInput);
  const parsedUfhUnits = parseClinicalNumber(ufhLast4hUnits);
  const parsedEnoxMg = parseClinicalNumber(enoxDoseMg);

  const ufhProtamine =
    parsedUfhUnits !== null ? calculateProtamineForUfh(parsedUfhUnits) : null;
  const enoxProtamine =
    parsedEnoxMg !== null
      ? calculateProtamineForEnoxaparin(parsedEnoxMg, enoxHours)
      : null;
  const warfarinPcc =
    effectiveWeight !== null && effectiveWeight > 0
      ? calculateWarfarinPcc(effectiveWeight, warfarinInr)
      : null;

  return (
    <div className="space-y-5">
      {/* 1. INTERACTIVE REVERSAL CALCULATOR FOR LIFE-THREATENING BLEEDING */}
      <section className="rounded-2xl border border-slate-200 bg-white p-4 shadow-xs sm:p-5 dark:border-slate-800 dark:bg-[#111827]">
        <div className="mb-4 flex flex-wrap items-start justify-between gap-3 border-b border-slate-100 pb-3.5 dark:border-slate-800">
          <div className="flex items-start gap-2.5">
            <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-red-100 text-red-700 dark:bg-red-950 dark:text-red-400">
              <AlertOctagon className="h-5 w-5" />
            </div>
            <div>
              <h2 className="text-base font-bold text-slate-900 dark:text-slate-50">
                Tính liều Hóa giải chống đông khi Chảy máu đe dọa tính mạng
              </h2>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                NCCN 1.2026 &amp; Hướng dẫn Bộ Y tế — Chọn thuốc bệnh nhân đang dùng để tính liều hóa giải ngay.
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <label
              htmlFor="rev-weight"
              className="text-xs font-semibold text-slate-600 dark:text-slate-300"
            >
              Cân nặng:
            </label>
            <div className="relative w-24">
              <input
                id="rev-weight"
                type="text"
                inputMode="decimal"
                value={localWeight}
                onChange={(e) => setLocalWeight(e.target.value)}
                placeholder={weightKgInput || '60'}
                className="num-tabular w-full rounded-lg border border-slate-200 bg-white py-1.5 pr-7 pl-2.5 text-xs font-bold text-slate-900 focus:border-teal-500 focus:outline-none dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100"
              />
              <span className="pointer-events-none absolute inset-y-0 right-2 flex items-center text-[10px] text-slate-400">
                kg
              </span>
            </div>
          </div>
        </div>

        {/* Drug selector pills */}
        <div className="mb-4 grid grid-cols-2 gap-1.5 sm:grid-cols-5">
          {(
            [
              { id: 'ufh', label: 'UFH (Heparin)' },
              { id: 'enoxaparin', label: 'Enoxaparin' },
              { id: 'apixaban_rivaroxaban', label: 'Apixaban / Rivaroxaban' },
              { id: 'dabigatran', label: 'Dabigatran' },
              { id: 'warfarin', label: 'Warfarin / Sintrom' },
            ] as { id: ReversalDrugType; label: string }[]
          ).map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => setDrug(item.id)}
              className={`rounded-xl border px-2.5 py-2 text-xs font-bold transition ${
                drug === item.id
                  ? 'border-red-600 bg-red-600 text-white shadow-xs dark:border-red-500 dark:bg-red-600'
                  : 'border-slate-200 bg-slate-50 text-slate-700 hover:border-red-300 dark:border-slate-800 dark:bg-slate-900/60 dark:text-slate-300'
              }`}
            >
              {item.label}
            </button>
          ))}
        </div>

        {/* Reversal Details Panel */}
        <div className="num-tabular rounded-xl border-2 border-red-200 bg-red-50/45 p-4 text-xs dark:border-red-900/70 dark:bg-red-950/25">
          {drug === 'ufh' && (
            <div className="space-y-3">
              <div className="flex flex-wrap items-center gap-3">
                <label className="font-bold text-slate-800 dark:text-slate-200">
                  Tổng lượng UFH truyền trong 4 giờ gần nhất (IU):
                </label>
                <input
                  type="text"
                  inputMode="decimal"
                  value={ufhLast4hUnits}
                  onChange={(e) => setUfhLast4hUnits(e.target.value)}
                  className="w-32 rounded-lg border border-slate-300 bg-white px-2.5 py-1.5 font-bold text-slate-900 dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100"
                />
              </div>
              <div className="rounded-xl bg-white p-3.5 shadow-2xs dark:bg-slate-900/80">
                <p className="text-[11px] font-extrabold text-red-700 uppercase dark:text-red-400">
                  Protamine sulfate (1 mg / 100 IU UFH, tối đa 50 mg)
                </p>
                <p className="mt-1 text-base font-extrabold text-slate-900 dark:text-slate-50">
                  {ufhProtamine
                    ? `${formatViNumber(ufhProtamine.protamineMg, 1)} mg TM chậm${ufhProtamine.cappedAt50 ? ' (đã chạm trần tối đa 50 mg)' : ''}`
                    : 'Nhập lượng UFH để tính liều'}
                </p>
                <p className="mt-1.5 leading-relaxed text-slate-700 dark:text-slate-300">
                  <strong>Lưu ý an toàn bắt buộc:</strong> Truyền TM chậm <strong>≤ 5 mg/phút</strong> (nguy cơ phản vệ, tụt huyết áp); tránh quá liều (<strong>&gt; 1,3 mg/100 IU</strong> gây tác dụng chống đông / chảy máu ngược).
                </p>
              </div>
            </div>
          )}

          {drug === 'enoxaparin' && (
            <div className="space-y-3">
              <div className="flex flex-wrap items-center gap-3">
                <div className="flex items-center gap-2">
                  <label className="font-bold text-slate-800 dark:text-slate-200">
                    Liều Enoxaparin gần nhất (mg):
                  </label>
                  <input
                    type="text"
                    inputMode="decimal"
                    value={enoxDoseMg}
                    onChange={(e) => setEnoxDoseMg(e.target.value)}
                    className="w-24 rounded-lg border border-slate-300 bg-white px-2.5 py-1.5 font-bold text-slate-900 dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100"
                  />
                </div>
                <div className="inline-flex rounded-lg border border-slate-200 bg-white p-0.5 dark:border-slate-700 dark:bg-slate-900">
                  {(
                    [
                      { id: 'under8', label: '≤ 8 giờ (1:1)' },
                      { id: '8to12', label: '8–12 giờ (0,5:1)' },
                      { id: 'over12', label: '> 12 giờ' },
                    ] as const
                  ).map((h) => (
                    <button
                      key={h.id}
                      type="button"
                      onClick={() => setEnoxHours(h.id)}
                      className={`rounded-md px-2 py-1 text-[11px] font-bold ${
                        enoxHours === h.id
                          ? 'bg-red-600 text-white'
                          : 'text-slate-600 dark:text-slate-300'
                      }`}
                    >
                      {h.label}
                    </button>
                  ))}
                </div>
              </div>
              <div className="rounded-xl bg-white p-3.5 shadow-2xs dark:bg-slate-900/80">
                <p className="text-[11px] font-extrabold text-red-700 uppercase dark:text-red-400">
                  Protamine sulfate (tối đa 50 mg)
                </p>
                <p className="mt-1 text-base font-extrabold text-slate-900 dark:text-slate-50">
                  {enoxProtamine
                    ? enoxProtamine.needed
                      ? `${formatViNumber(enoxProtamine.protamineMg, 1)} mg TM chậm ≤ 5 mg/phút${enoxProtamine.cappedAt50 ? ' (đã chạm trần 50 mg)' : ''}`
                      : 'Thường KHÔNG cần Protamine (> 12 giờ sau tiêm)'
                    : 'Nhập liều Enoxaparin để tính'}
                </p>
                <p className="mt-1.5 leading-relaxed text-slate-700 dark:text-slate-300">
                  <strong>Lưu ý:</strong> Protamine chỉ trung hòa được một phần hoạt tính anti-Xa của LMWH (<strong>~60–75%</strong>). Truyền chậm ≤ 5 mg/phút để tránh tụt HA/phản vệ.
                </p>
              </div>
            </div>
          )}

          {drug === 'apixaban_rivaroxaban' && (
            <div className="rounded-xl bg-white p-3.5 shadow-2xs dark:bg-slate-900/80">
              <p className="text-[11px] font-extrabold text-red-700 uppercase dark:text-red-400">
                4-Factor PCC (25–50 IU/kg hoặc liều cố định 2.000 IU) + Than hoạt
              </p>
              <p className="mt-1 text-base font-extrabold text-slate-900 dark:text-slate-50">
                {effectiveWeight
                  ? `4F-PCC: ${formatViNumber(Math.round(effectiveWeight * 25), 0)} – ${formatViNumber(Math.round(effectiveWeight * 50), 0)} IU TM (hoặc liều cố định 2.000 IU)`
                  : '4F-PCC: 25–50 IU/kg TM (hoặc liều cố định 2.000 IU) — nhập cân nặng phía trên để tính cụ thể'}
              </p>
              <ul className="mt-2 space-y-1 leading-relaxed text-slate-700 dark:text-slate-300">
                <li>
                  • <strong>Than hoạt đường uống:</strong> Cân nhắc nếu vừa uống thuốc trong vòng <strong>≤ 2 giờ</strong>.
                </li>
                <li>
                  • <strong>Cập nhật quan trọng NCCN 1.2026:</strong> Đã <strong>loại bỏ Andexanet alfa</strong> khỏi khuyến cáo; <strong>4F-PCC</strong> là lựa chọn chính (lưu ý nguy cơ huyết khối sau dùng PCC).
                </li>
              </ul>
            </div>
          )}

          {drug === 'dabigatran' && (
            <div className="rounded-xl bg-white p-3.5 shadow-2xs dark:bg-slate-900/80">
              <p className="text-[11px] font-extrabold text-red-700 uppercase dark:text-red-400">
                Idarucizumab (Praxbind) — Chất đối kháng đặc hiệu
              </p>
              <p className="mt-1 text-base font-extrabold text-slate-900 dark:text-slate-50">
                Idarucizumab: 2 × 2,5 g (tổng 5 g) tiêm TM liên tiếp
              </p>
              <p className="mt-1.5 leading-relaxed text-slate-700 dark:text-slate-300">
                • Có thể <strong>lọc máu (hemodialysis)</strong> bổ sung nếu suy thận nặng và không sẵn có Idarucizumab. Than hoạt nếu uống trong vòng 2 giờ.
              </p>
            </div>
          )}

          {drug === 'warfarin' && (
            <div className="space-y-3">
              <div className="flex flex-wrap items-center gap-2">
                <span className="font-bold text-slate-800 dark:text-slate-200">
                  Mức INR hiện tại:
                </span>
                {(
                  [
                    { id: '2to4', label: 'INR 2 – < 4 (25 IU/kg, max 2.500)' },
                    { id: '4to6', label: 'INR 4 – 6 (35 IU/kg, max 3.500)' },
                    { id: 'over6', label: 'INR > 6 (50 IU/kg, max 5.000)' },
                  ] as const
                ).map((t) => (
                  <button
                    key={t.id}
                    type="button"
                    onClick={() => setWarfarinInr(t.id)}
                    className={`rounded-lg border px-2.5 py-1.5 text-[11px] font-bold ${
                      warfarinInr === t.id
                        ? 'border-red-600 bg-red-600 text-white'
                        : 'border-slate-200 bg-white text-slate-700 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-300'
                    }`}
                  >
                    {t.label}
                  </button>
                ))}
              </div>
              <div className="rounded-xl bg-white p-3.5 shadow-2xs dark:bg-slate-900/80">
                <p className="text-[11px] font-extrabold text-red-700 uppercase dark:text-red-400">
                  Vitamin K₁ 10 mg TM chậm + 4-Factor PCC theo INR
                </p>
                <p className="mt-1 text-base font-extrabold text-slate-900 dark:text-slate-50">
                  Vitamin K₁ 10 mg TM chậm (≤ 1 mg/phút) +{' '}
                  {warfarinPcc
                    ? `4F-PCC ${formatViNumber(warfarinPcc.pccIu, 0)} IU (${warfarinPcc.dosePerKg} IU/kg, max ${formatViNumber(warfarinPcc.maxCapIu, 0)} IU)`
                    : '4F-PCC (nhập cân nặng phía trên để tính)'}
                </p>
                <p className="mt-1.5 leading-relaxed text-slate-700 dark:text-slate-300">
                  • Nếu bệnh viện không có 4F-PCC: truyền <strong>Huyết tương tươi đông lạnh (FFP) 10–15 mL/kg</strong>
                  {warfarinPcc
                    ? ` (≈ ${formatViNumber(warfarinPcc.ffpMinMl, 0)}–${formatViNumber(warfarinPcc.ffpMaxMl, 0)} mL)`
                    : ''}
                  .
                </p>
              </div>
            </div>
          )}
        </div>
      </section>

      {/* 2. UFH IV aPTT TITRATION PROTOCOL (BYT) */}
      <section className="rounded-2xl border border-slate-200 bg-white p-4 shadow-xs sm:p-5 dark:border-slate-800 dark:bg-[#111827]">
        <div className="mb-3.5 flex items-center gap-2.5 border-b border-slate-100 pb-3 dark:border-slate-800">
          <Droplets className="h-5 w-5 text-teal-600 dark:text-teal-400" />
          <div>
            <h2 className="text-base font-bold text-slate-900 dark:text-slate-50">
              Phác đồ chỉnh tốc độ UFH truyền TM theo aPTT (BYT)
            </h2>
            <p className="num-tabular text-xs text-slate-500 dark:text-slate-400">
              Khởi đầu: Bolus 80 IU/kg (tối đa 10.000 IU) → Truyền 18 IU/kg/giờ · Xét nghiệm aPTT mỗi 6 giờ (đích 46–70 giây / 1,5–2,3× chứng).
            </p>
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full border-collapse text-left text-xs">
            <thead>
              <tr className="border-b border-slate-200 bg-slate-50 text-[11px] font-bold text-slate-600 uppercase dark:border-slate-800 dark:bg-slate-900/70 dark:text-slate-400">
                <th className="rounded-tl-xl px-3 py-2.5">Kết quả aPTT</th>
                <th className="px-3 py-2.5">Bolus / Tạm ngừng</th>
                <th className="rounded-tr-xl px-3 py-2.5">Điều chỉnh tốc độ truyền</th>
              </tr>
            </thead>
            <tbody className="num-tabular divide-y divide-slate-100 dark:divide-slate-800">
              {UFH_APTT_TABLE.map((row) => (
                <tr
                  key={row.apttRange}
                  className={
                    row.apttRange.includes('ĐÍCH')
                      ? 'bg-emerald-50/70 font-bold dark:bg-emerald-950/30'
                      : ''
                  }
                >
                  <td className="px-3 py-2.5 font-bold text-slate-900 dark:text-slate-100">
                    {row.apttRange}
                  </td>
                  <td className="px-3 py-2.5 text-slate-700 dark:text-slate-300">
                    {row.bolusRule}
                    {effectiveWeight && row.bolusPerKg > 0 && (
                      <span className="ml-1 font-extrabold text-teal-700 dark:text-teal-400">
                        ({formatViNumber(Math.min(10000, Math.round(effectiveWeight * row.bolusPerKg)), 0)} IU)
                      </span>
                    )}
                  </td>
                  <td className="px-3 py-2.5 text-slate-700 dark:text-slate-300">
                    {row.rateChange}
                    {effectiveWeight && row.rateDeltaPerKg !== 0 && (
                      <span className="ml-1 font-extrabold text-teal-700 dark:text-teal-400">
                        ({row.rateDeltaPerKg > 0 ? '+' : ''}
                        {formatViNumber(Math.round(effectiveWeight * row.rateDeltaPerKg), 0)} IU/giờ)
                      </span>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* 3. PRE-OPERATIVE HOLD & NEURAXIAL ANESTHESIA TIMING (NCCN 1.2026 + ALERT 4) */}
      <section className="rounded-2xl border border-slate-200 bg-white p-4 shadow-xs sm:p-5 dark:border-slate-800 dark:bg-[#111827]">
        <div className="mb-3.5 flex items-center gap-2.5 border-b border-slate-100 pb-3 dark:border-slate-800">
          <Clock className="h-5 w-5 text-teal-600 dark:text-teal-400" />
          <h2 className="text-base font-bold text-slate-900 dark:text-slate-50">
            Thời gian ngừng chống đông trước phẫu thuật &amp; Gây tê trục thần kinh (NCCN 1.2026)
          </h2>
        </div>

        <div className="num-tabular grid grid-cols-1 gap-3 text-xs md:grid-cols-3">
          <div className="rounded-xl border border-slate-200 bg-slate-50/70 p-3.5 dark:border-slate-800 dark:bg-slate-900/50">
            <strong className="flex items-center gap-1.5 text-teal-800 dark:text-teal-300">
              <Syringe className="h-4 w-4" />
              Apixaban / Rivaroxaban (CrCl ≥ 30)
            </strong>
            <ul className="mt-2 space-y-1.5 leading-relaxed text-slate-700 dark:text-slate-300">
              <li>
                • <strong>Nguy cơ chảy máu thấp:</strong> Ngừng <strong>24–48 giờ</strong> (2 liều Rivaroxaban / 4 liều Apixaban).
              </li>
              <li>
                • <strong>Nguy cơ trung bình–cao:</strong> Ngừng <strong>48–72 giờ</strong> (3 liều Rivaroxaban / 6 liều Apixaban).
              </li>
            </ul>
          </div>

          <div className="rounded-xl border border-slate-200 bg-slate-50/70 p-3.5 dark:border-slate-800 dark:bg-slate-900/50">
            <strong className="flex items-center gap-1.5 text-teal-800 dark:text-teal-300">
              <Syringe className="h-4 w-4" />
              Enoxaparin điều trị (trước phẫu thuật TB–cao)
            </strong>
            <ul className="mt-2 space-y-1.5 leading-relaxed text-slate-700 dark:text-slate-300">
              <li>
                • <strong>CrCl &gt; 50 mL/phút:</strong> Ngừng <strong>24 giờ</strong> (2 liều).
              </li>
              <li>
                • <strong>CrCl 30–50 mL/phút:</strong> Ngừng <strong>24–36 giờ</strong>.
              </li>
              <li>
                • <strong>CrCl &lt; 30 mL/phút:</strong> Ngừng <strong>24–48 giờ</strong>.
              </li>
            </ul>
          </div>

          <div className="rounded-xl border-2 border-red-300 bg-red-50/60 p-3.5 text-red-950 dark:border-red-800 dark:bg-red-950/35 dark:text-red-100">
            <strong className="flex items-center gap-1.5 text-red-700 uppercase dark:text-red-300">
              <ShieldAlert className="h-4 w-4" />
              Gây tê trục thần kinh / Chọc tủy sống (ALERT 4)
            </strong>
            <ul className="mt-2 space-y-1.5 leading-relaxed">
              <li>
                • Trì hoãn chọc / rút catheter <strong>≥ 12 giờ</strong> sau liều dự phòng LMWH và <strong>≥ 24 giờ</strong> sau liều điều trị LMWH.
              </li>
              <li>
                • Chỉ tiêm lại LMWH sớm nhất <strong>4 giờ</strong> sau rút catheter.
              </li>
              <li>
                • Khi đang lưu catheter: <strong>KHÓA tuyệt đối</strong> DOAC, Fondaparinux &amp; Enoxaparin &gt; 40 mg/ngày.
              </li>
            </ul>
          </div>
        </div>

        <p className="mt-3 flex items-center gap-1.5 text-[11px] text-slate-500 dark:text-slate-400">
          <Info className="h-3.5 w-3.5 shrink-0" />
          Với thủ thuật khẩn cấp hoặc suy thận nặng đang dùng DOAC, cân nhắc định lượng anti-Xa đặc hiệu / thời gian Thrombin (dTT) nếu có.
        </p>
      </section>
    </div>
  );
}
