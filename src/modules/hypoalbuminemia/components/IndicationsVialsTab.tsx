import {
  Calculator,
  ClipboardCheck,
  Syringe,
} from 'lucide-react';
import { ALBUMIN_PREPARATIONS } from '../constants';

const INDICATION_MATRIX = [
  {
    context: 'Xơ gan — Chọc tháo dịch báng > 5 L',
    verdict: 'CÓ CHỈ ĐỊNH',
    verdictTone: 'teal',
    prep: 'Albumin 20% hoặc 25%',
    regimen: '6–8 g cho mỗi lít dịch báng tháo ra (VD: tháo 6 L → 36–48 g), truyền cuối hoặc ngay sau thủ thuật (phòng PICD).',
  },
  {
    context: 'Xơ gan — Viêm phúc mạc nhiễm khuẩn (SBP)',
    verdict: 'CÓ CHỈ ĐỊNH',
    verdictTone: 'teal',
    prep: 'Albumin 20% hoặc 25%',
    regimen: 'Ngày 1: 1,5 g/kg (tối đa 100 g) trong 6 giờ đầu; Ngày 3: 1,0 g/kg (tối đa 100 g) — giảm suy thận & tử vong.',
  },
  {
    context: 'Xơ gan — Hội chứng gan–thận (HRS-AKI)',
    verdict: 'CÓ CHỈ ĐỊNH',
    verdictTone: 'teal',
    prep: 'Albumin 20% hoặc 25%',
    regimen: 'Ngày 1–2: 1,0 g/kg/ngày (tối đa 100 g/ngày); Duy trì: 20–40 g/ngày cùng Terlipressin / Noradrenaline (tối đa 14 ngày).',
  },
  {
    context: 'Sốc nhiễm khuẩn / Sepsis đã bù lượng lớn dịch tinh thể',
    verdict: 'CÂN NHẮC BỔ SUNG',
    verdictTone: 'amber',
    prep: 'Albumin 5% (hoặc 20% nếu hạn chế dịch)',
    regimen: 'Albumin 5%: 250–500 mL truyền 30–60 phút (mục tiêu MAP ≥ 65 mmHg; không dùng làm dịch hàng 1).',
  },
  {
    context: 'Hội chứng thận hư nặng (< 20 g/L) + phù kháng lợi tiểu',
    verdict: 'CÂN NHẮC NGẮN HẠN',
    verdictTone: 'amber',
    prep: 'Albumin 20% hoặc 25%',
    regimen: '10–25 g/lần truyền chậm 2–4 giờ + Furosemide TM ngay giữa/cuối chai (không truyền kéo dài nếu không đáp ứng).',
  },
  {
    context: 'Hạ Albumin đơn thuần ở BN Ung thư (Albumin < 25 g/L — Thực hành lâm sàng VN)',
    verdict: 'CÓ CHỈ ĐỊNH (< 25 g/L)',
    verdictTone: 'teal',
    prep: 'Albumin 20% hoặc 25%',
    regimen: 'Tính tổng liều thiếu hụt theo Công thức 2 (đích 25 g/L): ((25 − Alb) × kg × 0,8) / 10; chia truyền 20–40 g/ngày (10–20 g/ngày nếu nguy cơ TACO), kiểm tra lại Albumin sau 24–48 giờ và bắt buộc phối hợp dinh dưỡng ung thư.',
  },
  {
    context: 'Hạ Albumin đơn thuần khác (≥ 25 g/L) / Suy dinh dưỡng thuần túy / Cổ trướng ác tính không tăng áp lực cửa / Lọc máu',
    verdict: 'KHÔNG KHUYẾN CÁO',
    verdictTone: 'rose',
    prep: '—',
    regimen: 'Điều trị bệnh nền + Dinh dưỡng tích cực (ung thư: đạm 1,2–1,5 g/kg/ngày; 25–30 kcal/kg/ngày).',
  },
];

export function IndicationsVialsTab() {
  return (
    <div className="space-y-5">
      {/* 1. ICTMG 2024 DECISION MATRIX */}
      <section className="rounded-2xl border border-slate-200 bg-white p-4 shadow-xs sm:p-5 dark:border-slate-800 dark:bg-[#111827]">
        <div className="mb-4 flex items-start gap-3 border-b border-slate-100 pb-3.5 dark:border-slate-800">
          <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-teal-100 text-teal-700 dark:bg-teal-950 dark:text-teal-400">
            <ClipboardCheck className="h-5 w-5" />
          </div>
          <div>
            <h2 className="text-base font-bold text-slate-900 dark:text-slate-50">
              Ma trận chỉ định truyền Albumin TM (ICTMG 2024 · AASLD/EASL · SSC 2021)
            </h2>
            <p className="mt-0.5 text-xs text-slate-500 dark:text-slate-400">
              Quyết định dựa trên bối cảnh bệnh lý chứng cứ — không truyền chỉ để "làm đẹp" con số Albumin máu.
            </p>
          </div>
        </div>

        {/* Desktop Table */}
        <div className="hidden overflow-x-auto md:block">
          <table className="w-full border-collapse text-left text-xs">
            <thead>
              <tr className="border-b border-slate-200 bg-slate-50 text-[11px] font-bold text-slate-600 uppercase dark:border-slate-800 dark:bg-slate-900/70 dark:text-slate-400">
                <th className="w-56 rounded-tl-xl px-3 py-3">Bối cảnh lâm sàng</th>
                <th className="w-36 px-3 py-3">Khuyến nghị</th>
                <th className="w-40 px-3 py-3">Chế phẩm ưu tiên</th>
                <th className="rounded-tr-xl px-3 py-3">Phác đồ liều &amp; Cách dùng chuẩn</th>
              </tr>
            </thead>
            <tbody className="num-tabular divide-y divide-slate-100 dark:divide-slate-800">
              {INDICATION_MATRIX.map((row) => (
                <tr key={row.context} className="align-top">
                  <td className="px-3 py-3 font-bold text-slate-900 dark:text-slate-100">
                    {row.context}
                  </td>
                  <td className="px-3 py-3">
                    <span
                      className={`inline-block rounded-md px-2 py-0.5 text-[10px] font-extrabold uppercase ${
                        row.verdictTone === 'teal'
                          ? 'bg-emerald-100 text-emerald-800 dark:bg-emerald-950 dark:text-emerald-300'
                          : row.verdictTone === 'amber'
                            ? 'bg-amber-100 text-amber-800 dark:bg-amber-950 dark:text-amber-300'
                            : 'bg-rose-100 text-rose-800 dark:bg-rose-950 dark:text-rose-300'
                      }`}
                    >
                      {row.verdict}
                    </span>
                  </td>
                  <td className="px-3 py-3 font-semibold text-teal-800 dark:text-teal-300">
                    {row.prep}
                  </td>
                  <td className="px-3 py-3 leading-relaxed text-slate-700 dark:text-slate-300">
                    {row.regimen}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Mobile Stacked Cards */}
        <div className="num-tabular space-y-2.5 md:hidden">
          {INDICATION_MATRIX.map((row) => (
            <div
              key={row.context}
              className="rounded-xl border border-slate-200 bg-slate-50/70 p-3 text-xs dark:border-slate-800 dark:bg-slate-900/50"
            >
              <div className="flex flex-wrap items-center justify-between gap-1.5">
                <span
                  className={`rounded-md px-2 py-0.5 text-[10px] font-extrabold uppercase ${
                    row.verdictTone === 'teal'
                      ? 'bg-emerald-100 text-emerald-800 dark:bg-emerald-950 dark:text-emerald-300'
                      : row.verdictTone === 'amber'
                        ? 'bg-amber-100 text-amber-800 dark:bg-amber-950 dark:text-amber-300'
                        : 'bg-rose-100 text-rose-800 dark:bg-rose-950 dark:text-rose-300'
                  }`}
                >
                  {row.verdict}
                </span>
                <span className="font-bold text-teal-700 dark:text-teal-400">
                  {row.prep}
                </span>
              </div>
              <p className="mt-1.5 font-bold text-slate-900 dark:text-slate-100">
                {row.context}
              </p>
              <p className="mt-1 text-[11px] leading-relaxed text-slate-600 dark:text-slate-300">
                {row.regimen}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* 2. VIETNAMESE ALBUMIN PREPARATIONS & SAFE INFUSION RATES */}
      <section className="rounded-2xl border border-slate-200 bg-white p-4 shadow-xs sm:p-5 dark:border-slate-800 dark:bg-[#111827]">
        <div className="mb-4 flex items-center gap-2.5 border-b border-slate-100 pb-3 dark:border-slate-800">
          <Syringe className="h-5 w-5 text-teal-600 dark:text-teal-400" />
          <h2 className="text-base font-bold text-slate-900 dark:text-slate-50">
            Chế phẩm Albumin phổ biến tại Việt Nam &amp; Tốc độ truyền tối đa
          </h2>
        </div>

        <div className="grid grid-cols-1 gap-3.5 md:grid-cols-3">
          {ALBUMIN_PREPARATIONS.map((item) => (
            <div
              key={item.name}
              className="rounded-xl border border-slate-200 bg-slate-50/70 p-3.5 text-xs dark:border-slate-800 dark:bg-slate-900/50"
            >
              <h3 className="text-sm font-extrabold text-teal-800 dark:text-teal-300">
                {item.name}
              </h3>
              <p className="num-tabular mt-1.5 font-extrabold text-slate-900 dark:text-slate-100">
                {item.vnVials}
              </p>
              <p className="mt-1.5 leading-relaxed text-slate-700 dark:text-slate-300">
                {item.physiology}
              </p>
              <p className="num-tabular mt-2 rounded-lg bg-white/90 p-2 text-[11px] font-semibold text-slate-800 dark:bg-slate-950/70 dark:text-slate-200">
                Tốc độ tối đa: {item.maxRate}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* 3. FORMULA REFERENCE */}
      <section className="rounded-2xl border border-slate-200 bg-white p-4 shadow-xs sm:p-5 dark:border-slate-800 dark:bg-[#111827]">
        <div className="mb-3 flex items-center gap-2">
          <Calculator className="h-5 w-5 text-teal-600 dark:text-teal-400" />
          <h2 className="text-base font-bold text-slate-900 dark:text-slate-50">
            Bộ Công Thức Tính Liều Trong App
          </h2>
        </div>
        <div className="num-tabular grid grid-cols-1 gap-3 md:grid-cols-2">
          <div className="rounded-xl border border-slate-200 bg-slate-50/70 p-3.5 text-xs dark:border-slate-800 dark:bg-slate-900/50">
            <strong className="text-teal-700 dark:text-teal-400">
              Công thức 1 — Theo chỉ định chuẩn chứng cứ:
            </strong>
            <ul className="mt-1.5 space-y-1 text-[11px] text-slate-700 dark:text-slate-300">
              <li>• Chọc dịch báng &gt; 5 L: <strong>(6 đến 8) × V dịch báng (L)</strong> (g)</li>
              <li>• SBP: Ngày 1 = <strong>min(1,5 × kg, 100)</strong> g · Ngày 3 = <strong>min(1,0 × kg, 100)</strong> g</li>
              <li>• HRS-AKI: Ngày 1–2 = <strong>min(1,0 × kg, 100)</strong> g/ngày · Duy trì 20–40 g/ngày</li>
            </ul>
          </div>

          <div className="rounded-xl border border-slate-200 bg-slate-50/70 p-3.5 text-xs dark:border-slate-800 dark:bg-slate-900/50">
            <strong className="text-teal-700 dark:text-teal-400">
              Công thức 2 — Tính liều thiếu hụt (BN Ung thư &lt; 25 g/L &amp; Dược lâm sàng VN):
            </strong>
            <p className="mt-1.5 font-mono text-[11px] font-bold text-slate-900 dark:text-slate-100">
              Tổng liều (g) = ((25 − Albumin [g/L]) × Cân nặng × 0,8) / 10
            </p>
            <p className="mt-1 text-[11px] text-slate-600 dark:text-slate-400">
              Dùng trực tiếp để tính tổng liều bù cho <strong>BN Ung thư hạ Albumin đơn thuần &lt; 25 g/L</strong> (đích 25 g/L), tự động quy đổi chai 20%/25% &amp; chia liều theo ngày; trần liều an toàn tuyệt đối <strong>≤ 2 g/kg/ngày</strong>.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}
