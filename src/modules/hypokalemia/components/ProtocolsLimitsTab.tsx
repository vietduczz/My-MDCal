import {
  AlertOctagon,
  ClipboardList,
  Pill,
  ShieldCheck,
  Syringe,
} from 'lucide-react';
import { formatViNumber, parseClinicalNumber } from '../../../utils/format';
import { POTASSIUM_PREPARATIONS, PROTOCOL_SCENARIOS } from '../constants';

interface ProtocolsLimitsTabProps {
  weightKgInput: string;
}

export function ProtocolsLimitsTab({ weightKgInput }: ProtocolsLimitsTabProps) {
  const parsedWeight = parseClinicalNumber(weightKgInput);
  const validWeight =
    parsedWeight !== null && parsedWeight > 0 && parsedWeight <= 300
      ? parsedWeight
      : null;

  return (
    <div className="space-y-5">
      {/* 1. HARD SAFETY LIMITS: PERIPHERAL vs CENTRAL IV */}
      <section className="rounded-2xl border-2 border-teal-200 bg-white p-4 shadow-xs sm:p-5 dark:border-teal-900/70 dark:bg-[#111827]">
        <div className="mb-4 flex items-start gap-3 border-b border-slate-100 pb-3.5 dark:border-slate-800">
          <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-teal-100 text-teal-700 dark:bg-teal-950 dark:text-teal-400">
            <ShieldCheck className="h-5 w-5" />
          </div>
          <div>
            <h2 className="text-base font-bold text-slate-900 dark:text-slate-50">
              Giới hạn an toàn tuyệt đối khi pha &amp; truyền KCl tĩnh mạch
            </h2>
            <p className="mt-0.5 text-xs text-slate-500 dark:text-slate-400">
              Luôn dùng dung môi <strong>NaCl 0,9%</strong> (tránh Glucose 5%) và kiểm soát qua bơm tiêm điện / máy truyền dịch.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
          {/* Peripheral IV */}
          <div className="rounded-xl border-2 border-amber-200 bg-amber-50/40 p-4 dark:border-amber-900/70 dark:bg-amber-950/20">
            <div className="flex items-center justify-between gap-2">
              <h3 className="flex items-center gap-1.5 text-sm font-extrabold text-amber-950 dark:text-amber-200">
                <Syringe className="h-4 w-4 text-amber-600 dark:text-amber-400" />
                Đường truyền NGOẠI BIÊN
              </h3>
              <span className="rounded-full bg-amber-100 px-2.5 py-0.5 text-[10px] font-bold text-amber-800 dark:bg-amber-900/80 dark:text-amber-200">
                Khoa thường
              </span>
            </div>

            <dl className="num-tabular mt-3 space-y-2 text-xs">
              <div className="flex items-start justify-between gap-2 border-b border-amber-200/60 pb-2 dark:border-amber-900/40">
                <dt className="text-slate-600 dark:text-slate-400">Dung môi pha</dt>
                <dd className="text-right font-bold text-slate-900 dark:text-slate-100">
                  NaCl 0,9% <span className="font-normal text-rose-600 dark:text-rose-400">(tránh D5W)</span>
                </dd>
              </div>
              <div className="flex items-start justify-between gap-2 border-b border-amber-200/60 pb-2 dark:border-amber-900/40">
                <dt className="text-slate-600 dark:text-slate-400">Nồng độ tối đa</dt>
                <dd className="text-right font-extrabold text-red-700 dark:text-red-400">
                  ≤ 40 mmol/L
                  <span className="block text-[10px] font-medium text-slate-500 dark:text-slate-400">
                    (≤ 3 ống KCl 10%/1.000 mL; ≤ 1,5 ống/500 mL)
                  </span>
                </dd>
              </div>
              <div className="flex items-start justify-between gap-2 border-b border-amber-200/60 pb-2 dark:border-amber-900/40">
                <dt className="text-slate-600 dark:text-slate-400">Tốc độ chuẩn</dt>
                <dd className="text-right font-extrabold text-amber-900 dark:text-amber-300">
                  ≤ 10 mmol/giờ
                  <span className="block text-[10px] font-medium text-slate-500 dark:text-slate-400">
                    (~0,75 ống KCl 10%/giờ)
                  </span>
                </dd>
              </div>
              <div className="flex items-start justify-between gap-2 border-b border-amber-200/60 pb-2 dark:border-amber-900/40">
                <dt className="text-slate-600 dark:text-slate-400">Tốc độ cấp cứu</dt>
                <dd className="text-right font-semibold text-slate-800 dark:text-slate-200">
                  ≤ 10–20 mmol/giờ
                  <span className="block text-[10px] font-normal text-slate-500 dark:text-slate-400">
                    (&gt; 10 mmol/giờ: tĩnh mạch lớn + monitor ECG)
                  </span>
                </dd>
              </div>
              <div className="flex items-start justify-between gap-2">
                <dt className="text-slate-600 dark:text-slate-400">Tổng liều tối đa / 24h</dt>
                <dd className="text-right font-extrabold text-slate-900 dark:text-slate-100">
                  ≤ 100 mmol/ngày (~7 ống)
                </dd>
              </div>
            </dl>
          </div>

          {/* Central IV */}
          <div className="rounded-xl border-2 border-sky-200 bg-sky-50/40 p-4 dark:border-sky-900/70 dark:bg-sky-950/20">
            <div className="flex items-center justify-between gap-2">
              <h3 className="flex items-center gap-1.5 text-sm font-extrabold text-sky-950 dark:text-sky-200">
                <Syringe className="h-4 w-4 text-sky-600 dark:text-sky-400" />
                Đường truyền TRUNG TÂM
              </h3>
              <span className="rounded-full bg-sky-100 px-2.5 py-0.5 text-[10px] font-bold text-sky-800 dark:bg-sky-900/80 dark:text-sky-200">
                CVC / Port-a-cath
              </span>
            </div>

            <dl className="num-tabular mt-3 space-y-2 text-xs">
              <div className="flex items-start justify-between gap-2 border-b border-sky-200/60 pb-2 dark:border-sky-900/40">
                <dt className="text-slate-600 dark:text-slate-400">Dung môi pha</dt>
                <dd className="text-right font-bold text-slate-900 dark:text-slate-100">
                  NaCl 0,9%
                </dd>
              </div>
              <div className="flex items-start justify-between gap-2 border-b border-sky-200/60 pb-2 dark:border-sky-900/40">
                <dt className="text-slate-600 dark:text-slate-400">Nồng độ tối đa</dt>
                <dd className="text-right font-extrabold text-sky-900 dark:text-sky-300">
                  40–100 mmol/L
                  <span className="block text-[10px] font-medium text-slate-500 dark:text-slate-400">
                    (ICU có monitor có thể pha đậm đặc hơn qua BTĐ)
                  </span>
                </dd>
              </div>
              <div className="flex items-start justify-between gap-2 border-b border-sky-200/60 pb-2 dark:border-sky-900/40">
                <dt className="text-slate-600 dark:text-slate-400">Tốc độ chuẩn</dt>
                <dd className="text-right font-extrabold text-sky-900 dark:text-sky-300">
                  10–20 mmol/giờ
                  <span className="block text-[10px] font-medium text-slate-500 dark:text-slate-400">
                    (tối đa 20 mmol/giờ kèm monitor ECG)
                  </span>
                </dd>
              </div>
              <div className="flex items-start justify-between gap-2 border-b border-sky-200/60 pb-2 dark:border-sky-900/40">
                <dt className="text-slate-600 dark:text-slate-400">Tốc độ cấp cứu</dt>
                <dd className="text-right font-semibold text-slate-800 dark:text-slate-200">
                  BYT: ≤ 26 mmol/giờ (2 g/giờ)
                  <span className="block text-[10px] font-medium text-red-600 dark:text-red-400">
                    ICU: tối đa 30–40 mmol/giờ + Monitor ECG liên tục
                  </span>
                </dd>
              </div>
              <div className="flex items-start justify-between gap-2">
                <dt className="text-slate-600 dark:text-slate-400">Tổng liều tối đa / 24h</dt>
                <dd className="text-right font-extrabold text-slate-900 dark:text-slate-100">
                  2–3 mmol/kg/24h (ICU)
                  {validWeight !== null && (
                    <span className="block text-[10px] font-bold text-teal-700 dark:text-teal-400">
                      Theo {formatViNumber(validWeight, 1)} kg: {Math.round(validWeight * 2)}–
                      {Math.round(validWeight * 3)} mmol/24h
                    </span>
                  )}
                </dd>
              </div>
            </dl>
          </div>
        </div>
      </section>

      {/* 2. ROUTE & REGIMEN FLOWCHART BY CLINICAL SEVERITY */}
      <section className="rounded-2xl border border-slate-200 bg-white p-4 shadow-xs sm:p-5 dark:border-slate-800 dark:bg-[#111827]">
        <div className="mb-4 flex items-center gap-2.5 border-b border-slate-100 pb-3.5 dark:border-slate-800">
          <ClipboardList className="h-5 w-5 text-teal-600 dark:text-teal-400" />
          <div>
            <h2 className="text-base font-bold text-slate-900 dark:text-slate-50">
              Lưu đồ chọn đường dùng &amp; Liều theo mức độ (BYT &amp; Quốc tế)
            </h2>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              Ưu tiên đường uống khi bệnh nhân uống được và không có dấu hiệu nặng/cấp cứu.
            </p>
          </div>
        </div>

        {/* Desktop Table */}
        <div className="hidden overflow-x-auto md:block">
          <table className="w-full border-collapse text-left text-xs">
            <thead>
              <tr className="border-b border-slate-200 bg-slate-50 text-[11px] font-bold tracking-wider text-slate-600 uppercase dark:border-slate-800 dark:bg-slate-900/70 dark:text-slate-400">
                <th className="rounded-tl-xl px-3.5 py-3">Tình huống lâm sàng</th>
                <th className="w-44 px-3.5 py-3">Đường dùng ưu tiên</th>
                <th className="px-3.5 py-3">Liều lượng &amp; Tốc độ cụ thể</th>
                <th className="w-40 rounded-tr-xl px-3.5 py-3">Xét nghiệm lại K⁺</th>
              </tr>
            </thead>
            <tbody className="num-tabular divide-y divide-slate-100 dark:divide-slate-800">
              {PROTOCOL_SCENARIOS.map((row) => (
                <tr
                  key={row.scenario}
                  className="align-top transition hover:bg-slate-50/70 dark:hover:bg-slate-900/40"
                >
                  <td className="px-3.5 py-3 font-bold text-slate-900 dark:text-slate-100">
                    {row.scenario}
                  </td>
                  <td className="px-3.5 py-3 font-semibold text-teal-700 dark:text-teal-300">
                    {row.preferredRoute}
                  </td>
                  <td className="px-3.5 py-3 leading-relaxed text-slate-700 dark:text-slate-300">
                    {row.regimen}
                  </td>
                  <td className="px-3.5 py-3 font-bold text-slate-800 dark:text-slate-200">
                    {row.recheck}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Mobile Stacked Cards */}
        <div className="num-tabular space-y-3 md:hidden">
          {PROTOCOL_SCENARIOS.map((row) => (
            <div
              key={row.scenario}
              className={`rounded-xl border p-3.5 text-xs ${
                row.badgeTone === 'red'
                  ? 'border-red-300 bg-red-50/60 dark:border-red-900/70 dark:bg-red-950/30'
                  : 'border-slate-200 bg-slate-50/60 dark:border-slate-800 dark:bg-slate-900/50'
              }`}
            >
              <p className="font-extrabold text-slate-900 dark:text-slate-100">
                {row.scenario}
              </p>
              <p className="mt-1.5 font-bold text-teal-700 dark:text-teal-400">
                Đường dùng: {row.preferredRoute}
              </p>
              <p className="mt-1 leading-relaxed text-slate-700 dark:text-slate-300">
                {row.regimen}
              </p>
              <p className="mt-1.5 inline-block rounded-md bg-white px-2 py-0.5 text-[11px] font-bold text-slate-700 dark:bg-slate-800 dark:text-slate-200">
                XN lại K⁺: {row.recheck}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* 3. VIETNAMESE KCl PREPARATIONS CONVERSION GUIDE */}
      <section className="rounded-2xl border border-slate-200 bg-white p-4 shadow-xs sm:p-5 dark:border-slate-800 dark:bg-[#111827]">
        <div className="mb-3.5 flex items-center gap-2.5 border-b border-slate-100 pb-3 dark:border-slate-800">
          <Pill className="h-5 w-5 text-teal-600 dark:text-teal-400" />
          <h2 className="text-base font-bold text-slate-900 dark:text-slate-50">
            Quy đổi chế phẩm Kali phổ biến tại Việt Nam
          </h2>
        </div>

        <div className="grid grid-cols-1 gap-3 md:grid-cols-2">
          {POTASSIUM_PREPARATIONS.map((prep) => (
            <div
              key={prep.name}
              className="rounded-xl border border-slate-200 bg-slate-50/70 p-3.5 dark:border-slate-800 dark:bg-slate-900/50"
            >
              <div className="flex flex-wrap items-center justify-between gap-2">
                <h3 className="text-sm font-extrabold text-slate-900 dark:text-slate-100">
                  {prep.name}
                </h3>
                <span className="rounded-full bg-teal-100 px-2 py-0.5 text-[10px] font-bold text-teal-800 dark:bg-teal-950 dark:text-teal-300">
                  {prep.routeBadge}
                </span>
              </div>
              <p className="num-tabular mt-1.5 text-xs font-extrabold text-teal-700 dark:text-teal-400">
                {prep.mmolPerUnit}
              </p>
              <p className="mt-1 text-xs leading-relaxed text-slate-600 dark:text-slate-300">
                {prep.formulaNote}
              </p>
              {prep.warning && (
                <p className="mt-2 flex items-start gap-1.5 rounded-lg bg-red-50 px-2.5 py-1.5 text-[11px] font-bold text-red-700 dark:bg-red-950/50 dark:text-red-300">
                  <AlertOctagon className="mt-0.5 h-3.5 w-3.5 shrink-0" />
                  <span>{prep.warning}</span>
                </p>
              )}
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
