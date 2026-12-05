import {
  AlertOctagon,
  AlertTriangle,
  BookOpen,
  Calculator,
  Info,
  ShieldAlert,
} from 'lucide-react';

export function FormulasSafetyTab() {
  return (
    <div className="space-y-5">
      {/* 1. FORMULA REFERENCE SHEET */}
      <section className="rounded-2xl border border-slate-200 bg-white p-4 shadow-xs sm:p-5 dark:border-slate-800 dark:bg-[#111827]">
        <div className="mb-4 flex items-center gap-2.5 border-b border-slate-100 pb-3 dark:border-slate-800">
          <Calculator className="h-5 w-5 text-teal-600 dark:text-teal-400" />
          <div>
            <h2 className="text-base font-bold text-slate-900 dark:text-slate-50">
              Bộ Công Thức Tính Toán Chuẩn Trong App (BYT &amp; Adrogué–Madias)
            </h2>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              Đối chiếu nhanh từng bước công thức khi kiểm tra y lệnh bù nước tự do.
            </p>
          </div>
        </div>

        <div className="num-tabular grid grid-cols-1 gap-3.5 md:grid-cols-2">
          <div className="rounded-xl border border-slate-200 bg-slate-50/70 p-3.5 text-xs dark:border-slate-800 dark:bg-slate-900/50">
            <span className="font-extrabold text-teal-700 dark:text-teal-400">
              1. Tổng lượng nước cơ thể (TBW — lít)
            </span>
            <p className="mt-1.5 font-mono text-xs font-bold text-slate-900 dark:text-slate-100">
              TBW = Cân nặng (kg) × k
            </p>
            <p className="mt-1 text-[11px] text-slate-600 dark:text-slate-400">
              Nam &lt; 65: <strong>k = 0,60</strong> · Nữ &lt; 65 hoặc Nam ≥ 65:{' '}
              <strong>k = 0,50</strong> · Nữ ≥ 65: <strong>k = 0,45</strong>.
            </p>
          </div>

          <div className="rounded-xl border border-slate-200 bg-slate-50/70 p-3.5 text-xs dark:border-slate-800 dark:bg-slate-900/50">
            <span className="font-extrabold text-teal-700 dark:text-teal-400">
              2. Tổng lượng nước tự do thiếu (BYT — lít)
            </span>
            <p className="mt-1.5 font-mono text-xs font-bold text-slate-900 dark:text-slate-100">
              Nước thiếu (L) = TBW × (Na⁺ hiện tại / 140 − 1)
            </p>
            <p className="mt-1 text-[11px] text-slate-600 dark:text-slate-400">
              Ước tính tổng lượng nước tự do cần để đưa Na⁺ máu về 140 mmol/L (chưa tính mất tiếp diễn).
            </p>
          </div>

          <div className="rounded-xl border border-slate-200 bg-slate-50/70 p-3.5 text-xs dark:border-slate-800 dark:bg-slate-900/50">
            <span className="font-extrabold text-teal-700 dark:text-teal-400">
              3. Công thức Adrogué–Madias (Thể tích &amp; Tốc độ)
            </span>
            <p className="mt-1.5 font-mono text-[11px] font-bold text-slate-900 dark:text-slate-100">
              ΔNa⁺/1L = ([Na⁺]dịch + [K⁺]dịch − Na⁺ hiện tại) / (TBW + 1)
            </p>
            <p className="mt-1 font-mono text-[11px] font-bold text-slate-900 dark:text-slate-100">
              V hạ Na (mL) = ((Na⁺ hiện tại − Na⁺ mục tiêu) / |ΔNa⁺/1L|) × 1000
            </p>
            <p className="mt-1 font-mono text-[11px] font-bold text-teal-800 dark:text-teal-300">
              Tốc độ (mL/giờ) = (V hạ Na / T khuyến nghị) + Mất tiếp diễn
            </p>
          </div>

          <div className="rounded-xl border border-slate-200 bg-slate-50/70 p-3.5 text-xs dark:border-slate-800 dark:bg-slate-900/50">
            <span className="font-extrabold text-teal-700 dark:text-teal-400">
              4. Nước mất tiếp diễn &amp; Thanh thải nước tự do (cH₂Oe)
            </span>
            <p className="mt-1.5 font-mono text-[11px] font-bold text-slate-900 dark:text-slate-100">
              cH₂Oe (mL/giờ) = UV × (1 − (UNa + UK) / Na⁺ máu)
            </p>
            <p className="mt-1 text-[11px] text-slate-600 dark:text-slate-400">
              Mất không nhận biết (da, hô hấp, phân — BYT): <strong>+30 mL/giờ</strong> (+100–150 mL/ngày cho mỗi 1°C sốt trên 37°C).
            </p>
          </div>

          <div className="rounded-xl border border-indigo-200 bg-indigo-50/50 p-3.5 text-xs md:col-span-2 dark:border-indigo-900/60 dark:bg-indigo-950/25">
            <span className="flex items-center gap-1.5 font-extrabold text-indigo-900 dark:text-indigo-300">
              <BookOpen className="h-4 w-4" />
              5. Hiệu chỉnh Na⁺ máu khi tăng đường huyết
            </span>
            <p className="mt-1.5 font-mono text-xs font-bold text-slate-900 dark:text-slate-100">
              Na⁺ hiệu chỉnh = Na⁺ đo + 0,4 × (Glucose [mmol/L] − 5,6)
            </p>
            <p className="mt-1 text-[11px] text-slate-600 dark:text-slate-400">
              (Dùng hệ số <strong>2,4 cho mỗi 100 mg/dL</strong> nếu Glucose &gt; 400 mg/dL. Khi tăng đường huyết, ưu tiên đổi Glucose 5% sang <strong>NaCl 0,45%</strong>.)
            </p>
          </div>
        </div>
      </section>

      {/* 2. ALL 5 MANDATORY RED-FLAG ALERTS OVERVIEW */}
      <section className="rounded-2xl border border-slate-200 bg-white p-4 shadow-xs sm:p-5 dark:border-slate-800 dark:bg-[#111827]">
        <div className="mb-3.5 flex items-center gap-2.5 border-b border-slate-100 pb-3 dark:border-slate-800">
          <ShieldAlert className="h-5 w-5 text-red-600 dark:text-red-400" />
          <h2 className="text-base font-bold text-slate-900 dark:text-slate-50">
            5 Quy Tắc Cảnh Báo An Toàn Tự Động (Red-Flag Alerts)
          </h2>
        </div>

        <div className="space-y-2.5 text-xs">
          <div className="flex items-start gap-2.5 rounded-xl border border-red-300 bg-red-50/70 p-3 text-red-950 dark:border-red-800 dark:bg-red-950/40 dark:text-red-100">
            <AlertOctagon className="mt-0.5 h-4 w-4 shrink-0 text-red-600 dark:text-red-400" />
            <div>
              <strong>ALERT 1 — Vượt trần giảm Na⁺ (Đỏ):</strong> Báo động ngay nếu thể mạn giảm{' '}
              <strong className="num-tabular">&gt; 10–12 mmol/L/24h</strong> hoặc{' '}
              <strong className="num-tabular">&gt; 0,5 mmol/L/giờ</strong> (nguy cơ <strong>phù não hồi ứng &amp; co giật</strong>; ngừng ngay dịch nhược trương nếu co giật).
            </div>
          </div>

          <div className="flex items-start gap-2.5 rounded-xl border border-red-300 bg-red-50/70 p-3 text-red-950 dark:border-red-800 dark:bg-red-950/40 dark:text-red-100">
            <AlertOctagon className="mt-0.5 h-4 w-4 shrink-0 text-red-600 dark:text-red-400" />
            <div>
              <strong>ALERT 2 — Ưu tiên hồi sức tuần hoàn (Đỏ):</strong> Khi có tụt HA / sốc giảm thể tích → bắt buộc truyền <strong>NaCl 0,9%</strong> ổn định huyết động trước khi hạ Na⁺ bằng dịch nhược trương.
            </div>
          </div>

          <div className="flex items-start gap-2.5 rounded-xl border border-amber-300 bg-amber-50/70 p-3 text-amber-950 dark:border-amber-800 dark:bg-amber-950/35 dark:text-amber-100">
            <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0 text-amber-600 dark:text-amber-400" />
            <div>
              <strong>ALERT 3 — Tăng đường huyết khi truyền Glucose 5% (Vàng):</strong> Khi tốc độ D5W{' '}
              <strong className="num-tabular">&gt; 150–200 mL/giờ</strong> hoặc dùng corticoid / đái tháo đường → cân nhắc <strong>NaCl 0,45%</strong> hoặc theo dõi đường huyết sát tránh lợi niệu thẩm thấu.
            </div>
          </div>

          <div className="flex items-start gap-2.5 rounded-xl border border-amber-300 bg-amber-50/70 p-3 text-amber-950 dark:border-amber-800 dark:bg-amber-950/35 dark:text-amber-100">
            <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0 text-amber-600 dark:text-amber-400" />
            <div>
              <strong>ALERT 4 — Đái tháo nhạt do thận ở bệnh nhân Ung thư (Vàng):</strong> Đa niệu kèm tăng Na⁺ → kiểm tra &amp; điều trị đồng thời <strong>tăng Calci máu ác tính</strong> và <strong>hạ Kali máu</strong>.
            </div>
          </div>

          <div className="flex items-start gap-2.5 rounded-xl border border-sky-300 bg-sky-50/70 p-3 text-sky-950 dark:border-sky-800 dark:bg-sky-950/35 dark:text-sky-100">
            <Info className="mt-0.5 h-4 w-4 shrink-0 text-sky-600 dark:text-sky-400" />
            <div>
              <strong>ALERT 5 — Lịch theo dõi xét nghiệm (Xanh dương):</strong> Kiểm tra lại điện giải đồ (Na⁺, K⁺) và Glucose mỗi{' '}
              <strong className="num-tabular">4–6 giờ</strong> (mỗi <strong className="num-tabular">2–4 giờ</strong> ở thể cấp) cùng bilan dịch vào–ra để điều chỉnh tốc độ truyền thực tế.
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
