import {
  AlertOctagon,
  Clock,
  Droplets,
  ShieldAlert,
  Syringe,
} from 'lucide-react';

const FLUID_SELECTION_MATRIX = [
  {
    condition: 'Huyết động không ổn định / Sốc (bất kể ECV)',
    fluid: 'Bước 1: NaCl 0,9% (hồi sức tuần hoàn trước)',
    naConc: '154 mmol/L',
    note: 'Sau khi ổn định huyết động mới chuyển sang dịch nhược trương bên dưới.',
    urgent: true,
  },
  {
    condition: 'Uống / Sonde được (huyết động ổn định)',
    fluid: 'Nước tự do (Uống / Sonde dạ dày)',
    naConc: '0 mmol/L',
    note: 'Sinh lý và an toàn nhất, tránh tăng đường huyết.',
    urgent: false,
  },
  {
    condition: 'Truyền TM + Giảm thể tích (huyết động ổn định)',
    fluid: 'NaCl 0,45% (nhược trương)',
    naConc: '77 mmol/L',
    note: 'Hoặc NaCl 0,9% nếu còn dấu thiếu dịch lòng mạch rõ; tránh D5W nếu tăng đường huyết.',
    urgent: false,
  },
  {
    condition: 'Truyền TM + Đẳng thể tích',
    fluid: 'Glucose 5% (D5W) — hoặc NaCl 0,45% nếu tăng đường huyết',
    naConc: '0 hoặc 77 mmol/L',
    note: 'Nếu Đái tháo nhạt trung ương (AVP-D): phối hợp Desmopressin (Minirin / DDAVP).',
    urgent: false,
  },
  {
    condition: 'Truyền TM + Tăng thể tích (quá tải muối)',
    fluid: 'Glucose 5% (D5W) + Furosemide TM',
    naConc: '0 mmol/L',
    note: 'Tạo bilan muối âm; cân nhắc lọc máu nếu suy thận nặng / vô niệu.',
    urgent: false,
  },
];

export function FluidsTimingTab() {
  return (
    <div className="space-y-5">
      {/* 1. SAFE REDUCTION RATE: CHRONIC vs ACUTE */}
      <section className="rounded-2xl border-2 border-red-200 bg-white p-4 shadow-xs sm:p-5 dark:border-red-900/70 dark:bg-[#111827]">
        <div className="mb-4 flex items-start gap-3 border-b border-slate-100 pb-3.5 dark:border-slate-800">
          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-red-100 text-red-600 dark:bg-red-950 dark:text-red-400">
            <Clock className="h-5 w-5" />
          </div>
          <div>
            <h2 className="text-base font-extrabold text-slate-900 dark:text-slate-50">
              Tốc độ giảm Na⁺ &amp; Thời gian truyền an toàn (Cấp vs. Mạn)
            </h2>
            <p className="mt-0.5 text-xs text-slate-500 dark:text-slate-400">
              Giảm quá nhanh ở thể mạn gây <strong>phù não hồi ứng (rebound cerebral edema)</strong> và <strong>co giật</strong>.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
          {/* Chronic */}
          <div className="rounded-xl border-2 border-teal-200 bg-teal-50/40 p-4 dark:border-teal-900/70 dark:bg-teal-950/20">
            <div className="flex items-center justify-between gap-2">
              <h3 className="text-sm font-extrabold text-teal-950 dark:text-teal-200">
                Tăng Na⁺ MẠN (&gt; 48h hoặc không rõ)
              </h3>
              <span className="rounded-full bg-teal-700 px-2 py-0.5 text-[10px] font-bold text-white dark:bg-teal-500 dark:text-slate-950">
                Phổ biến nhất
              </span>
            </div>
            <ul className="num-tabular mt-2.5 space-y-1.5 text-xs leading-relaxed text-slate-700 dark:text-slate-300">
              <li>
                • <strong>Tốc độ giảm chuẩn:</strong> <strong>0,4 mmol/L/giờ</strong> (~9,6 mmol/L trong 24 giờ).
              </li>
              <li>
                • <strong>Trần cứng tuyệt đối:</strong>{' '}
                <strong className="text-red-700 dark:text-red-400">
                  ≤ 0,5 mmol/L/giờ và ≤ 10–12 mmol/L/24h
                </strong>
                .
              </li>
              <li>
                • <strong>Mục tiêu đợt đầu:</strong> Giảm 8–10 mmol/L trong 24h đầu; bù hết lượng nước thiếu về 140 mmol/L thường mất <strong>48–72 giờ</strong>.
              </li>
            </ul>
          </div>

          {/* Acute */}
          <div className="rounded-xl border-2 border-amber-200 bg-amber-50/40 p-4 dark:border-amber-900/70 dark:bg-amber-950/20">
            <div className="flex items-center justify-between gap-2">
              <h3 className="text-sm font-extrabold text-amber-950 dark:text-amber-200">
                Tăng Na⁺ CẤP thực sự (≤ 24–48h)
              </h3>
              <span className="rounded-full bg-amber-600 px-2 py-0.5 text-[10px] font-bold text-white">
                Chắc chắn thời điểm
              </span>
            </div>
            <ul className="num-tabular mt-2.5 space-y-1.5 text-xs leading-relaxed text-slate-700 dark:text-slate-300">
              <li>
                • <strong>Giai đoạn đầu (6–10 giờ):</strong> Hạ <strong>1 mmol/L/giờ</strong> (tối đa 1–2 mmol/L/giờ) để chống co rút tế bào não cấp.
              </li>
              <li>
                • <strong>Giai đoạn sau:</strong> Giảm chậm xuống <strong>≤ 0,5 mmol/L/giờ</strong> để hoàn tất đưa về <strong>&lt; 145 mmol/L trong 24 giờ</strong>.
              </li>
              <li>
                • <strong>Theo dõi sát hơn:</strong> Định lượng lại điện giải đồ &amp; Glucose mỗi <strong>2–4 giờ</strong>.
              </li>
            </ul>
          </div>
        </div>

        {/* Emergency Seizure Stop Rule */}
        <div className="mt-4 flex items-start gap-2.5 rounded-xl border-2 border-red-400 bg-red-50 p-3 text-xs font-semibold text-red-950 dark:border-red-700 dark:bg-red-950/60 dark:text-red-100">
          <AlertOctagon className="mt-0.5 h-4.5 w-4.5 shrink-0 text-red-600 dark:text-red-400" />
          <span>
            <strong>Xử trí khẩn khi xuất hiện co giật / tri giác xấu đi trong lúc đang hạ Na⁺:</strong>{' '}
            <strong>NGỪNG NGAY dịch nhược trương</strong> (nghi ngờ phù não hồi ứng), kiểm tra Na⁺ máu ngay và cân nhắc hội chẩn hồi sức / truyền NaCl 3% theo chỉ định chuyên khoa!
          </span>
        </div>
      </section>

      {/* 2. AUTO FLUID SELECTION MATRIX */}
      <section className="rounded-2xl border border-slate-200 bg-white p-4 shadow-xs sm:p-5 dark:border-slate-800 dark:bg-[#111827]">
        <div className="mb-4 flex items-center gap-2.5 border-b border-slate-100 pb-3 dark:border-slate-800">
          <Droplets className="h-5 w-5 text-teal-600 dark:text-teal-400" />
          <div>
            <h2 className="text-base font-bold text-slate-900 dark:text-slate-50">
              Quy tắc chọn loại dịch truyền theo tình huống lâm sàng
            </h2>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              Ưu tiên đường uống / sonde dạ dày khi huyết động ổn định; luôn hồi sức NaCl 0,9% trước nếu tụt HA / sốc.
            </p>
          </div>
        </div>

        {/* Desktop Table */}
        <div className="hidden overflow-x-auto md:block">
          <table className="w-full border-collapse text-left text-xs">
            <thead>
              <tr className="border-b border-slate-200 bg-slate-50 text-[11px] font-bold text-slate-600 uppercase dark:border-slate-800 dark:bg-slate-900/70 dark:text-slate-400">
                <th className="rounded-tl-xl px-3.5 py-3">Điều kiện đầu vào</th>
                <th className="px-3.5 py-3">Dịch khuyến nghị ưu tiên</th>
                <th className="w-32 px-3.5 py-3">[Na⁺] dịch</th>
                <th className="rounded-tr-xl px-3.5 py-3">Dịch thay thế / Xử trí kèm theo</th>
              </tr>
            </thead>
            <tbody className="num-tabular divide-y divide-slate-100 dark:divide-slate-800">
              {FLUID_SELECTION_MATRIX.map((row) => (
                <tr
                  key={row.condition}
                  className={`align-top ${
                    row.urgent ? 'bg-red-50/50 dark:bg-red-950/25' : ''
                  }`}
                >
                  <td className="px-3.5 py-3 font-bold text-slate-900 dark:text-slate-100">
                    {row.condition}
                  </td>
                  <td
                    className={`px-3.5 py-3 font-extrabold ${
                      row.urgent
                        ? 'text-red-700 dark:text-red-400'
                        : 'text-teal-700 dark:text-teal-300'
                    }`}
                  >
                    {row.fluid}
                  </td>
                  <td className="px-3.5 py-3 font-bold text-slate-800 dark:text-slate-200">
                    {row.naConc}
                  </td>
                  <td className="px-3.5 py-3 leading-relaxed text-slate-600 dark:text-slate-300">
                    {row.note}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Mobile Stacked Cards */}
        <div className="num-tabular space-y-2.5 md:hidden">
          {FLUID_SELECTION_MATRIX.map((row) => (
            <div
              key={row.condition}
              className={`rounded-xl border p-3 text-xs ${
                row.urgent
                  ? 'border-red-300 bg-red-50/60 dark:border-red-900/70 dark:bg-red-950/30'
                  : 'border-slate-200 bg-slate-50/70 dark:border-slate-800 dark:bg-slate-900/50'
              }`}
            >
              <p className="font-bold text-slate-900 dark:text-slate-100">
                {row.condition}
              </p>
              <p
                className={`mt-1 font-extrabold ${
                  row.urgent
                    ? 'text-red-700 dark:text-red-400'
                    : 'text-teal-700 dark:text-teal-400'
                }`}
              >
                {row.fluid} ({row.naConc})
              </p>
              <p className="mt-1 text-[11px] leading-relaxed text-slate-600 dark:text-slate-300">
                {row.note}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* 3. DIABETES INSIPIDUS QUICK GUIDE (AVP-D vs AVP-R) */}
      <section className="rounded-2xl border border-slate-200 bg-white p-4 shadow-xs sm:p-5 dark:border-slate-800 dark:bg-[#111827]">
        <div className="mb-3 flex items-center gap-2.5">
          <Syringe className="h-5 w-5 text-indigo-600 dark:text-indigo-400" />
          <h2 className="text-base font-bold text-slate-900 dark:text-slate-50">
            Xử trí nhanh Đái tháo nhạt (Đa niệu loãng kèm Tăng Na⁺ máu)
          </h2>
        </div>

        <div className="grid grid-cols-1 gap-3 md:grid-cols-2">
          <div className="rounded-xl border border-indigo-200 bg-indigo-50/50 p-3.5 text-xs dark:border-indigo-900/60 dark:bg-indigo-950/25">
            <h3 className="font-extrabold text-indigo-950 dark:text-indigo-200">
              Đái tháo nhạt trung ương (AVP-D)
            </h3>
            <p className="mt-1.5 leading-relaxed text-slate-700 dark:text-slate-300">
              Thiếu hụt bài tiết ADH (di căn tuyến yên/dưới đồi, u não, sau xạ trị sọ não, bạch cầu cấp AML).
            </p>
            <p className="mt-1.5 font-semibold text-indigo-900 dark:text-indigo-300">
              • Phối hợp <strong>Desmopressin (Minirin / DDAVP)</strong> kèm bù nước tự do và theo dõi sát tránh tụt Na⁺ quá nhanh.
            </p>
          </div>

          <div className="rounded-xl border border-amber-200 bg-amber-50/50 p-3.5 text-xs dark:border-amber-900/60 dark:bg-amber-950/25">
            <h3 className="flex items-center gap-1.5 font-extrabold text-amber-950 dark:text-amber-200">
              <ShieldAlert className="h-4 w-4 text-amber-600 dark:text-amber-400" />
              Đái tháo nhạt do thận (AVP-R) — Hay gặp ở Ung thư
            </h3>
            <p className="mt-1.5 leading-relaxed text-slate-700 dark:text-slate-300">
              Thận kháng ADH (không đáp ứng DDAVP chuẩn). Nguyên nhân ung thư điển hình:{' '}
              <strong>tăng Calci máu ác tính</strong>, <strong>hạ Kali máu nặng</strong>,{' '}
              <strong>Cisplatin, Ifosfamide, Amphotericin B, Foscarnet</strong>.
            </p>
            <p className="mt-1.5 font-semibold text-amber-950 dark:text-amber-200">
              • Bắt buộc điều trị gốc: <strong>hạ Calci máu</strong>, <strong>bù Kali</strong>, rà soát/ngừng thuốc gây độc thận và bù đủ nước mất tiếp diễn (`cH₂Oe`).
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}
