import {
  AlertOctagon,
  Clock,
  Droplets,
  Pill,
  ShieldAlert,
  Syringe,
} from 'lucide-react';
import { ZOLEDRONIC_CRCL_TABLE } from '../constants';

export function DrugsDosingTab() {
  return (
    <div className="space-y-5">
      {/* 1. ZOLEDRONIC ACID CrCl DOSE TABLE */}
      <section className="rounded-2xl border-2 border-teal-200 bg-white p-4 shadow-xs sm:p-5 dark:border-teal-900/70 dark:bg-[#111827]">
        <div className="mb-4 flex items-start gap-3 border-b border-slate-100 pb-3.5 dark:border-slate-800">
          <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-teal-100 text-teal-700 dark:bg-teal-950 dark:text-teal-400">
            <Syringe className="h-5 w-5" />
          </div>
          <div>
            <h2 className="text-base font-bold text-slate-900 dark:text-slate-50">
              Bảng hiệu chỉnh liều Zoledronic acid theo CrCl (mL/phút)
            </h2>
            <p className="mt-0.5 text-xs text-slate-500 dark:text-slate-400">
              Pha trong 50–100 mL NaCl 0,9% hoặc D5W. Vượt trội Pamidronate (đáp ứng 83–90% vs. 64%; tái phát 30 vs. 17 ngày).
            </p>
          </div>
        </div>

        {/* Desktop Table */}
        <div className="hidden overflow-x-auto md:block">
          <table className="num-tabular w-full border-collapse text-left text-xs">
            <thead>
              <tr className="border-b border-slate-200 bg-slate-50 text-[11px] font-bold text-slate-600 uppercase dark:border-slate-800 dark:bg-slate-900/70 dark:text-slate-400">
                <th className="w-40 rounded-tl-xl px-3.5 py-2.5">CrCl (mL/phút)</th>
                <th className="w-40 px-3.5 py-2.5">Liều Zoledronic acid</th>
                <th className="w-36 px-3.5 py-2.5">Thời gian truyền</th>
                <th className="rounded-tr-xl px-3.5 py-2.5">Xử trí thực hành</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
              {ZOLEDRONIC_CRCL_TABLE.map((row) => (
                <tr
                  key={row.crClRange}
                  className={
                    row.isDanger ? 'bg-red-50/70 dark:bg-red-950/35' : undefined
                  }
                >
                  <td className="px-3.5 py-3 font-extrabold text-slate-900 dark:text-slate-100">
                    {row.crClRange}
                  </td>
                  <td
                    className={`px-3.5 py-3 font-extrabold ${
                      row.isDanger
                        ? 'text-red-700 dark:text-red-400'
                        : 'text-teal-700 dark:text-teal-300'
                    }`}
                  >
                    {row.dose}
                  </td>
                  <td className="px-3.5 py-3 font-semibold text-slate-700 dark:text-slate-300">
                    {row.infusionTime}
                  </td>
                  <td className="px-3.5 py-3 text-slate-700 dark:text-slate-300">
                    {row.action}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Mobile Stacked Cards */}
        <div className="num-tabular space-y-2 md:hidden">
          {ZOLEDRONIC_CRCL_TABLE.map((row) => (
            <div
              key={row.crClRange}
              className={`rounded-xl border p-3 text-xs ${
                row.isDanger
                  ? 'border-red-300 bg-red-50/70 dark:border-red-800 dark:bg-red-950/40'
                  : 'border-slate-200 bg-slate-50/70 dark:border-slate-800 dark:bg-slate-900/50'
              }`}
            >
              <div className="flex items-center justify-between gap-2">
                <strong className="text-slate-900 dark:text-slate-100">
                  CrCl {row.crClRange}
                </strong>
                <span
                  className={`rounded-md px-2 py-0.5 text-[11px] font-extrabold ${
                    row.isDanger
                      ? 'bg-red-600 text-white'
                      : 'bg-teal-100 text-teal-800 dark:bg-teal-950 dark:text-teal-300'
                  }`}
                >
                  {row.dose}
                </span>
              </div>
              <p className="mt-1 text-[11px] text-slate-600 dark:text-slate-300">
                Truyền: <strong>{row.infusionTime}</strong> — {row.action}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* 2. ALL 4 STEPS DRUG COMPARISON CARDS */}
      <section className="grid grid-cols-1 gap-4 md:grid-cols-2">
        {/* Step 1 Hydration */}
        <div className="rounded-2xl border border-sky-200 bg-white p-4 shadow-xs dark:border-sky-900/60 dark:bg-[#111827]">
          <h3 className="flex items-center gap-2 text-sm font-extrabold text-sky-900 dark:text-sky-300">
            <Droplets className="h-4 w-4" />
            Bước 1 · Bù dịch NaCl 0,9%
          </h3>
          <ul className="num-tabular mt-2.5 space-y-1.5 text-xs leading-relaxed text-slate-700 dark:text-slate-300">
            <li>
              • <strong>Không quá tải dịch:</strong> Bolus <strong>1–2 L</strong>, sau đó{' '}
              <strong>200–300 mL/giờ</strong> (tối đa 500 mL/giờ nếu mất nước nặng &amp; tim thận tốt); mục tiêu nước tiểu{' '}
              <strong>100–150 mL/giờ</strong>.
            </li>
            <li>
              • <strong>Quá tải dịch / suy tim:</strong> Giảm tốc độ NaCl 0,9% +{' '}
              <strong>Furosemide 20–40 mg TM</strong> khi thực sự quá tải thể tích.
            </li>
            <li className="font-bold text-red-700 dark:text-red-400">
              • KHÔNG dùng Furosemide thường quy ở bệnh nhân thiếu dịch (Endocrine Society 2022/2023).
            </li>
          </ul>
        </div>

        {/* Step 2 Calcitonin */}
        <div className="rounded-2xl border border-amber-200 bg-white p-4 shadow-xs dark:border-amber-900/60 dark:bg-[#111827]">
          <h3 className="flex items-center gap-2 text-sm font-extrabold text-amber-900 dark:text-amber-300">
            <Clock className="h-4 w-4" />
            Bước 2 · Calcitonin (Bắc cầu khi Ca²⁺ ≥ 3,5 / Nặng)
          </h3>
          <ul className="num-tabular mt-2.5 space-y-1.5 text-xs leading-relaxed text-slate-700 dark:text-slate-300">
            <li>
              • <strong>Liều:</strong> <strong>4–8 IU/kg</strong> SC hoặc IM mỗi <strong>6–12 giờ</strong> (BYT cũng nêu truyền TM 250–400 IU trong 6–8 giờ).
            </li>
            <li>
              • <strong>Khởi phát:</strong> Nhanh trong <strong>2–6 giờ</strong> (giảm 0,25–0,5 mmol/L).
            </li>
            <li className="font-bold text-amber-800 dark:text-amber-400">
              • Giới hạn: Dùng tối đa <strong>48–72 giờ</strong> do quen thuốc nhanh (tachyphylaxis). Luôn phối hợp Bước 3!
            </li>
          </ul>
        </div>

        {/* Step 3 Denosumab & Pamidronate */}
        <div className="rounded-2xl border border-indigo-200 bg-white p-4 shadow-xs dark:border-indigo-900/60 dark:bg-[#111827]">
          <h3 className="flex items-center gap-2 text-sm font-extrabold text-indigo-900 dark:text-indigo-300">
            <Syringe className="h-4 w-4" />
            Bước 3 · Denosumab &amp; Pamidronate
          </h3>
          <ul className="num-tabular mt-2.5 space-y-1.5 text-xs leading-relaxed text-slate-700 dark:text-slate-300">
            <li>
              • <strong>Denosumab (Kháng RANKL):</strong> <strong>120 mg SC</strong> ngày <strong>1, 8, 15, 29</strong>, sau đó mỗi 4 tuần. Ưu tiên bắt buộc khi <strong>CrCl &lt; 30</strong> hoặc kháng trị Bisphosphonate (không cần chỉnh liều thận; duy trì trung vị 104 ngày).
            </li>
            <li>
              • <strong>Pamidronate (thay thế Zoledronic):</strong> <strong>60–90 mg</strong> (1–1,5 mg/kg) truyền TM <strong>2–4 giờ</strong> (≤ 60 mg/giờ theo BYT; kéo dài tới 24h nếu suy thận).
            </li>
          </ul>
        </div>

        {/* Step 4 Glucocorticoid, Cinacalcet, Dialysis */}
        <div className="rounded-2xl border border-purple-200 bg-white p-4 shadow-xs dark:border-purple-900/60 dark:bg-[#111827]">
          <h3 className="flex items-center gap-2 text-sm font-extrabold text-purple-900 dark:text-purple-300">
            <Pill className="h-4 w-4" />
            Bước 4 · Đặc hiệu (Corticoid, Cinacalcet) &amp; Lọc máu
          </h3>
          <ul className="num-tabular mt-2.5 space-y-1.5 text-xs leading-relaxed text-slate-700 dark:text-slate-300">
            <li>
              • <strong>Glucocorticoid</strong> (U lympho, ĐUTX, u hạt, ngộ độc Vit D): <strong>Hydrocortisone 200–300 mg/ngày</strong> TM × 3–5 ngày (hoặc Methylprednisolone 40–80 mg/ngày) → Prednisone 20–40 mg/ngày; ngừng nếu không đáp ứng sau 10 ngày.
            </li>
            <li>
              • <strong>Cinacalcet:</strong> <strong>30 mg × 2 lần/ngày</strong> (tối đa 90 mg × 3–4 lần/ngày) cho Ung thư biểu mô tuyến cận giáp / tăng Ca²⁺ phụ thuộc PTH.
            </li>
            <li className="font-bold text-red-700 dark:text-red-400">
              • Lọc máu cấp cứu (dịch lọc không/ít Calci): Khi Ca²⁺ &gt; 4,5–5,0 mmol/L đe dọa tính mạng kháng trị, hoặc suy thận/suy tim không bù được dịch.
            </li>
          </ul>
        </div>
      </section>

      {/* Bottom Warning Strip */}
      <div className="flex items-start gap-2.5 rounded-xl border border-red-200 bg-red-50/70 px-3.5 py-2.5 text-xs font-semibold text-red-900 dark:border-red-900/60 dark:bg-red-950/35 dark:text-red-200">
        <AlertOctagon className="mt-0.5 h-4 w-4 shrink-0 text-red-600 dark:text-red-400" />
        <span>
          <ShieldAlert className="mr-1 inline h-3.5 w-3.5" />
          Tránh các thuốc lỗi thời / độc tính cao (<strong>Gallium nitrate, EDTA</strong>) và luôn kiểm tra răng miệng trước liệu trình chống hủy xương kéo dài (phòng ONJ).
        </span>
      </div>
    </div>
  );
}
