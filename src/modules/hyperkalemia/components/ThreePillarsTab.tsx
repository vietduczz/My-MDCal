import {
  AlertOctagon,
  Clock,
  Droplets,
  HeartPulse,
  ShieldAlert,
  Syringe,
} from 'lucide-react';
import { ELIMINATION_MEASURES } from '../constants';

export function ThreePillarsTab() {
  return (
    <div className="space-y-5">
      {/* PILLAR 1: CALCIUM MEMBRANE STABILIZATION */}
      <section className="rounded-2xl border-2 border-red-300 bg-white p-4 shadow-xs sm:p-5 dark:border-red-800/80 dark:bg-[#111827]">
        <div className="flex flex-wrap items-start justify-between gap-2 border-b border-red-100 pb-3.5 dark:border-red-900/50">
          <div className="flex items-start gap-3">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-red-100 text-red-600 dark:bg-red-950 dark:text-red-400">
              <HeartPulse className="h-5 w-5" />
            </div>
            <div>
              <span className="inline-block rounded-full bg-red-100 px-2.5 py-0.5 text-[10px] font-extrabold text-red-700 uppercase dark:bg-red-950 dark:text-red-300">
                Trụ cột 1 · Khởi phát 1–3 phút · Kéo dài 30–60 phút
              </span>
              <h2 className="mt-1 text-base font-extrabold text-slate-900 dark:text-slate-50">
                Ổn định màng tế bào cơ tim (KHÔNG làm giảm K⁺ máu)
              </h2>
              <p className="mt-0.5 text-xs text-slate-600 dark:text-slate-400">
                <strong>Chỉ định bắt buộc:</strong> Có <strong>bất kỳ biến đổi ECG nào</strong> do tăng K⁺ HOẶC <strong>K⁺ ≥ 6,5 mmol/L</strong>.
              </p>
            </div>
          </div>
        </div>

        <div className="mt-4 grid grid-cols-1 gap-3.5 md:grid-cols-2">
          <div className="rounded-xl border-2 border-teal-200 bg-teal-50/40 p-4 dark:border-teal-900/70 dark:bg-teal-950/20">
            <div className="flex items-center justify-between gap-2">
              <h3 className="text-sm font-extrabold text-teal-950 dark:text-teal-200">
                Calcium Gluconate 10%
              </h3>
              <span className="rounded-full bg-teal-100 px-2 py-0.5 text-[10px] font-bold text-teal-800 dark:bg-teal-900 dark:text-teal-200">
                Ưu tiên ngoại biên / ổn định
              </span>
            </div>
            <p className="num-tabular mt-2 text-sm font-extrabold text-slate-900 dark:text-slate-50">
              Tiêm TM chậm 10 mL (1 g) trong 3–5 phút
            </p>
            <p className="num-tabular mt-1.5 text-xs leading-relaxed text-slate-700 dark:text-slate-300">
              • Cập nhật quốc tế 2024–2026 cho phép dùng tới <strong>20–30 mL (2–3 g)</strong> truyền chậm trong 5–10 phút nếu ECG nặng.
              <br />• Lặp lại sau <strong>5–10 phút</strong> nếu ECG chưa cải thiện.
            </p>
          </div>

          <div className="rounded-xl border-2 border-red-200 bg-red-50/40 p-4 dark:border-red-900/70 dark:bg-red-950/25">
            <div className="flex items-center justify-between gap-2">
              <h3 className="text-sm font-extrabold text-red-950 dark:text-red-200">
                Calcium Chloride 10%
              </h3>
              <span className="rounded-full bg-red-600 px-2 py-0.5 text-[10px] font-bold text-white">
                Ngừng tim / Huyết động yếu
              </span>
            </div>
            <p className="num-tabular mt-2 text-sm font-extrabold text-slate-900 dark:text-slate-50">
              BYT: Tiêm TM chậm 0,5–1 g (5–10 mL) trong 2–3 phút
            </p>
            <p className="num-tabular mt-1.5 text-xs leading-relaxed text-slate-700 dark:text-slate-300">
              • Hàm lượng Ca²⁺ nguyên tố <strong>gấp 3 lần</strong> Calcium Gluconate; ưu tiên đường <strong>TM trung tâm</strong> (tránh hoại tử mô do thoát mạch).
              <br />• Lặp lại sau <strong>5 phút</strong> nếu QRS chưa hẹp lại (tổng liều 0,5–3 g).
            </p>
          </div>
        </div>
      </section>

      {/* PILLAR 2: SHIFT K+ INTO CELLS (INSULIN + GLUCOSE + SALBUTAMOL + NaHCO3) */}
      <section className="rounded-2xl border border-slate-200 bg-white p-4 shadow-xs sm:p-5 dark:border-slate-800 dark:bg-[#111827]">
        <div className="flex items-start gap-3 border-b border-slate-100 pb-3.5 dark:border-slate-800">
          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-teal-100 text-teal-700 dark:bg-teal-950 dark:text-teal-400">
            <Syringe className="h-5 w-5" />
          </div>
          <div>
            <span className="inline-block rounded-full bg-teal-100 px-2.5 py-0.5 text-[10px] font-extrabold text-teal-800 uppercase dark:bg-teal-950 dark:text-teal-300">
              Trụ cột 2 · Giảm 0,5–1,2 mmol/L sau 15–30 phút · Kéo dài 2–6 giờ
            </span>
            <h2 className="mt-1 text-base font-bold text-slate-900 dark:text-slate-50">
              Đẩy Kali vào trong tế bào (Insulin–Glucose + Salbutamol ± NaHCO₃)
            </h2>
          </div>
        </div>

        {/* Insulin Dose Rule */}
        <div className="mt-3.5 grid grid-cols-1 gap-3 md:grid-cols-2">
          <div className="rounded-xl border border-slate-200 bg-slate-50/70 p-3.5 text-xs dark:border-slate-800 dark:bg-slate-900/50">
            <p className="font-extrabold text-slate-900 dark:text-slate-100">
              A. Liều Regular Insulin TM:
            </p>
            <ul className="num-tabular mt-1.5 space-y-1 text-slate-700 dark:text-slate-300">
              <li>• <strong>Mặc định:</strong> <strong>10 UI</strong> tiêm/truyền TM.</li>
              <li>
                • <strong>Giảm liều còn 5 UI</strong> (hoặc <strong>0,1 UI/kg</strong>, tối đa 10 UI) khi:{' '}
                <strong>suy thận nặng (eGFR &lt; 30)</strong>, <strong>cân nặng &lt; 50 kg</strong>, hoặc{' '}
                <strong>ung thư suy kiệt</strong> → giảm ~50% nguy cơ hạ đường huyết muộn.
              </li>
            </ul>
          </div>

          <div className="rounded-xl border border-amber-200 bg-amber-50/60 p-3.5 text-xs dark:border-amber-900/60 dark:bg-amber-950/25">
            <p className="flex items-center gap-1.5 font-extrabold text-amber-950 dark:text-amber-200">
              <Clock className="h-4 w-4 text-amber-600 dark:text-amber-400" />
              Lịch theo dõi đường huyết mao mạch bắt buộc:
            </p>
            <p className="num-tabular mt-1.5 leading-relaxed text-slate-800 dark:text-slate-200">
              Đo mỗi <strong>30 phút trong 2 giờ đầu</strong>, sau đó mỗi{' '}
              <strong>1 giờ trong ít nhất 6 giờ</strong> (đỉnh hạ đường huyết thường xuất hiện sau ~2 giờ).
            </p>
          </div>
        </div>

        {/* Glucose Protocol Table (Desktop Table + Mobile Cards) */}
        <div className="mt-4">
          <h3 className="mb-2 text-xs font-extrabold tracking-wide text-slate-600 uppercase dark:text-slate-400">
            Phác đồ Glucose đi kèm theo Đường huyết trước điều trị
          </h3>

          <div className="hidden overflow-x-auto md:block">
            <table className="num-tabular w-full border-collapse text-left text-xs">
              <thead>
                <tr className="border-b border-slate-200 bg-slate-50 text-[11px] font-bold text-slate-600 uppercase dark:border-slate-800 dark:bg-slate-900/70 dark:text-slate-400">
                  <th className="w-44 rounded-tl-xl px-3.5 py-2.5">Glucose ban đầu</th>
                  <th className="px-3.5 py-2.5">Phác đồ Glucose khuyến nghị</th>
                  <th className="rounded-tr-xl px-3.5 py-2.5">Quy đổi chai thực hành tại VN</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
                <tr>
                  <td className="px-3.5 py-3 font-extrabold text-red-700 dark:text-red-400">
                    &lt; 7,0 mmol/L<br />
                    <span className="font-normal text-slate-500">(&lt; 126 mg/dL)</span>
                  </td>
                  <td className="px-3.5 py-3 font-semibold text-slate-800 dark:text-slate-200">
                    Bolus 25 g Glucose + truyền duy trì thêm 25 g trong 5 giờ (Tổng 50 g)
                  </td>
                  <td className="px-3.5 py-3 text-slate-700 dark:text-slate-300">
                    <strong>125 mL Glucose 20%</strong> (15–30 phút) + <strong>250 mL Glucose 10%</strong> (<strong>50 mL/giờ × 5h</strong>)
                  </td>
                </tr>
                <tr>
                  <td className="px-3.5 py-3 font-extrabold text-teal-700 dark:text-teal-400">
                    7,0 – 13,9 mmol/L<br />
                    <span className="font-normal text-slate-500">(126–250 mg/dL)</span>
                  </td>
                  <td className="px-3.5 py-3 font-semibold text-slate-800 dark:text-slate-200">
                    Truyền 25 g Glucose trong 15–30 phút (BYT: 50–100 mL Glucose 20%)
                  </td>
                  <td className="px-3.5 py-3 text-slate-700 dark:text-slate-300">
                    <strong>125 mL Glucose 20%</strong> (hoặc 50 mL Glucose 50%, hoặc 250 mL Glucose 10%)
                  </td>
                </tr>
                <tr>
                  <td className="px-3.5 py-3 font-extrabold text-slate-800 dark:text-slate-200">
                    ≥ 14,0 mmol/L<br />
                    <span className="font-normal text-slate-500">(≥ 250 mg/dL)</span>
                  </td>
                  <td className="px-3.5 py-3 font-semibold text-slate-800 dark:text-slate-200">
                    Không cần truyền thêm Glucose (dùng Insulin đơn độc)
                  </td>
                  <td className="px-3.5 py-3 text-slate-700 dark:text-slate-300">
                    Theo dõi đường huyết mao mạch sát
                  </td>
                </tr>
              </tbody>
            </table>
          </div>

          <div className="num-tabular space-y-2.5 md:hidden">
            <div className="rounded-xl border border-red-200 bg-red-50/50 p-3 text-xs dark:border-red-900/60 dark:bg-red-950/25">
              <strong className="text-red-700 dark:text-red-400">&lt; 7,0 mmol/L (&lt; 126 mg/dL):</strong>
              <p className="mt-1 font-semibold">Bolus 25 g + duy trì 25 g / 5h (tổng 50 g)</p>
              <p className="mt-0.5 text-[11px] text-slate-600 dark:text-slate-300">
                125 mL Glucose 20% (15–30p) + 250 mL Glucose 10% (50 mL/giờ × 5h).
              </p>
            </div>
            <div className="rounded-xl border border-teal-200 bg-teal-50/50 p-3 text-xs dark:border-teal-900/60 dark:bg-teal-950/25">
              <strong className="text-teal-700 dark:text-teal-400">7,0 – 13,9 mmol/L (126–250 mg/dL):</strong>
              <p className="mt-1 font-semibold">Truyền 25 g Glucose trong 15–30 phút</p>
              <p className="mt-0.5 text-[11px] text-slate-600 dark:text-slate-300">
                125 mL Glucose 20% (hoặc 50 mL Glucose 50%, hoặc 250 mL Glucose 10%).
              </p>
            </div>
            <div className="rounded-xl border border-slate-200 bg-slate-50 p-3 text-xs dark:border-slate-800 dark:bg-slate-900/50">
              <strong>≥ 14,0 mmol/L (≥ 250 mg/dL):</strong>
              <p className="mt-1">Không cần truyền thêm Glucose (Insulin đơn độc + theo dõi sát).</p>
            </div>
          </div>
        </div>

        {/* Adjunctive Shift Measures */}
        <div className="mt-4 grid grid-cols-1 gap-3 md:grid-cols-2">
          <div className="rounded-xl border border-slate-200 bg-slate-50/70 p-3.5 text-xs dark:border-slate-800 dark:bg-slate-900/50">
            <strong className="text-slate-900 dark:text-slate-100">
              B1. Chủ vận β2 (Salbutamol / Albuterol):
            </strong>
            <p className="num-tabular mt-1 leading-relaxed text-slate-700 dark:text-slate-300">
              Khí dung <strong>10–20 mg</strong> trong 15 phút (giảm thêm 0,5–1,0 mmol/L, hiệp đồng với Insulin; thận trọng nhịp nhanh / bệnh mạch vành; không dùng đơn độc).
            </p>
          </div>
          <div className="rounded-xl border border-indigo-200 bg-indigo-50/50 p-3.5 text-xs dark:border-indigo-900/60 dark:bg-indigo-950/25">
            <strong className="text-indigo-950 dark:text-indigo-200">
              B2. Natri Bicarbonate (NaHCO₃):
            </strong>
            <p className="num-tabular mt-1 leading-relaxed text-slate-700 dark:text-slate-300">
              Chỉ dùng khi kèm <strong>toan chuyển hóa nặng (pH &lt; 7,15 hoặc HCO₃⁻ &lt; 18)</strong>: truyền <strong>45–50 mmol</strong> (~50 mL NaHCO₃ 8,4% hoặc ~300 mL NaHCO₃ 1,4%). <strong>KHÔNG truyền chung dây với Calci!</strong>
            </p>
          </div>
        </div>
      </section>

      {/* PILLAR 3: ELIMINATION & EMERGENCY DIALYSIS */}
      <section className="rounded-2xl border border-slate-200 bg-white p-4 shadow-xs sm:p-5 dark:border-slate-800 dark:bg-[#111827]">
        <div className="mb-4 flex items-start gap-3 border-b border-slate-100 pb-3.5 dark:border-slate-800">
          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-sky-100 text-sky-700 dark:bg-sky-950 dark:text-sky-400">
            <Droplets className="h-5 w-5" />
          </div>
          <div>
            <span className="inline-block rounded-full bg-sky-100 px-2.5 py-0.5 text-[10px] font-extrabold text-sky-800 uppercase dark:bg-sky-950 dark:text-sky-300">
              Trụ cột 3 · Giải quyết gốc rễ — tránh tăng K⁺ hồi ứng
            </span>
            <h2 className="mt-1 text-base font-bold text-slate-900 dark:text-slate-50">
              Đào thải Kali ra khỏi cơ thể &amp; Lọc máu cấp cứu
            </h2>
          </div>
        </div>

        <div className="grid grid-cols-1 gap-3 md:grid-cols-2">
          {ELIMINATION_MEASURES.map((item) => (
            <div
              key={item.name}
              className={`rounded-xl border p-3.5 text-xs ${
                item.name.includes('Lọc máu')
                  ? 'border-red-300 bg-red-50/40 md:col-span-2 dark:border-red-900/70 dark:bg-red-950/20'
                  : 'border-slate-200 bg-slate-50/70 dark:border-slate-800 dark:bg-slate-900/50'
              }`}
            >
              <div className="flex flex-wrap items-center justify-between gap-2">
                <h3 className="text-sm font-extrabold text-slate-900 dark:text-slate-100">
                  {item.name}
                </h3>
                <span className="num-tabular rounded-full bg-teal-100 px-2 py-0.5 text-[10px] font-bold text-teal-800 dark:bg-teal-950 dark:text-teal-300">
                  {item.badge} · Khởi phát {item.onset}
                </span>
              </div>
              <p className="num-tabular mt-1.5 font-bold text-slate-900 dark:text-slate-100">
                {item.dose}
              </p>
              <p className="mt-1 leading-relaxed text-slate-600 dark:text-slate-300">
                {item.clinicalNotes}
              </p>
              {item.warning && (
                <p className="mt-2 flex items-start gap-1.5 rounded-lg bg-red-100/80 px-2.5 py-1.5 text-[11px] font-bold text-red-800 dark:bg-red-950/70 dark:text-red-300">
                  <AlertOctagon className="mt-0.5 h-3.5 w-3.5 shrink-0" />
                  <span>{item.warning}</span>
                </p>
              )}
            </div>
          ))}
        </div>

        <div className="mt-3.5 flex items-center gap-2 rounded-xl border border-amber-200 bg-amber-50/70 px-3.5 py-2.5 text-xs font-semibold text-amber-900 dark:border-amber-900/60 dark:bg-amber-950/35 dark:text-amber-200">
          <ShieldAlert className="h-4 w-4 shrink-0 text-amber-600 dark:text-amber-400" />
          <span>
            Nhớ ngừng ngay các thuốc giữ K⁺ (ACEi, ARB, Spironolactone, NSAIDs, Trimethoprim–SMX, dịch truyền có Kali).
          </span>
        </div>
      </section>
    </div>
  );
}
