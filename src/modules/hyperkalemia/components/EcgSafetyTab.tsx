import {
  Activity,
  AlertOctagon,
  AlertTriangle,
  Clock,
  HeartPulse,
  ShieldAlert,
} from 'lucide-react';

export function EcgSafetyTab() {
  return (
    <div className="space-y-5">
      {/* 1. ECG PROGRESSION & SEVERITY CLASSIFICATION */}
      <section className="rounded-2xl border border-slate-200 bg-white p-4 shadow-xs sm:p-5 dark:border-slate-800 dark:bg-[#111827]">
        <div className="mb-4 flex items-center gap-2.5 border-b border-slate-100 pb-3 dark:border-slate-800">
          <Activity className="h-5 w-5 text-red-600 dark:text-red-400" />
          <div>
            <h2 className="text-base font-bold text-slate-900 dark:text-slate-50">
              Phân độ nặng &amp; Diễn tiến Điện tâm đồ (ECG) trong Tăng Kali máu
            </h2>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              Biến đổi ECG là <strong>yếu tố ưu tiên số 1</strong> kích hoạt tiêm Calci cấp cứu (không chờ kết quả K⁺ lặp lại nếu ECG nguy hiểm).
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 gap-3.5 md:grid-cols-3">
          <div className="rounded-xl border border-sky-200 bg-sky-50/50 p-3.5 dark:border-sky-900/60 dark:bg-sky-950/25">
            <div className="flex items-center justify-between gap-2">
              <span className="text-xs font-extrabold text-sky-900 dark:text-sky-200">
                Tăng K⁺ NHẸ
              </span>
              <span className="num-tabular rounded-md bg-sky-600 px-2 py-0.5 text-[11px] font-bold text-white">
                5,1 – 5,9 mmol/L
              </span>
            </div>
            <p className="mt-1 text-[10px] text-slate-500 dark:text-slate-400">
              (Quốc tế phân độ nhẹ: 5,5–5,9 mmol/L)
            </p>
            <p className="mt-2 text-xs leading-relaxed text-slate-700 dark:text-slate-300">
              <strong>ECG:</strong> Bình thường hoặc sóng T bắt đầu cao nhọn.
            </p>
            <p className="mt-2 rounded-lg bg-white/85 px-2.5 py-1.5 text-[11px] font-semibold text-sky-900 dark:bg-slate-900/75 dark:text-sky-200">
              Xử trí nguyên nhân, ngừng thuốc giữ K⁺, thải K⁺ (lợi tiểu / SZC / Kayexalate).
            </p>
          </div>

          <div className="rounded-xl border border-amber-200 bg-amber-50/60 p-3.5 dark:border-amber-900/60 dark:bg-amber-950/25">
            <div className="flex items-center justify-between gap-2">
              <span className="text-xs font-extrabold text-amber-900 dark:text-amber-200">
                Tăng K⁺ TRUNG BÌNH
              </span>
              <span className="num-tabular rounded-md bg-amber-600 px-2 py-0.5 text-[11px] font-bold text-white">
                6,0 – 6,4 mmol/L
              </span>
            </div>
            <p className="mt-2 text-xs leading-relaxed text-slate-800 dark:text-slate-200">
              <strong>ECG đặc trưng:</strong> Sóng T cao nhọn đối xứng (
              <strong className="num-tabular">≥ 2/3 sóng R ở V2–V3</strong>).
            </p>
            <p className="mt-2 rounded-lg bg-white/85 px-2.5 py-1.5 text-[11px] font-semibold text-amber-950 dark:bg-slate-900/75 dark:text-amber-200">
              Đẩy K⁺ vào tế bào (Insulin–Glucose + Salbutamol) + Thải K⁺ + Tiêm Calci nếu có sóng T nhọn &amp; theo dõi ECG sát.
            </p>
          </div>

          <div className="rounded-xl border-2 border-red-400 bg-red-50/70 p-3.5 dark:border-red-700 dark:bg-red-950/35">
            <div className="flex items-center justify-between gap-2">
              <span className="text-xs font-extrabold text-red-900 dark:text-red-200">
                Tăng K⁺ NẶNG (Cấp cứu)
              </span>
              <span className="num-tabular rounded-md bg-red-600 px-2 py-0.5 text-[11px] font-bold text-white">
                ≥ 6,5 mmol/L
              </span>
            </div>
            <p className="mt-1 text-[10px] font-bold text-red-700 dark:text-red-300">
              (Hoặc BẤT KỲ mức K⁺ nào kèm ECG nặng)
            </p>
            <p className="mt-1.5 text-xs leading-relaxed text-slate-800 dark:text-slate-200">
              <strong>ECG nguy kịch:</strong> <strong>PR kéo dài</strong>, <strong>sóng P dẹt/mất</strong>,{' '}
              <strong>QRS giãn rộng</strong>, <strong>sóng hình sin</strong> → <strong>Rung thất / Vô tâm thu</strong>.
            </p>
            <p className="mt-2 rounded-lg bg-white/90 px-2.5 py-1.5 text-[11px] font-extrabold text-red-800 dark:bg-slate-900/80 dark:text-red-200">
              Cấp cứu tối khẩn 3 trụ cột + Monitor ECG liên tục + Chuẩn bị lọc máu!
            </p>
          </div>
        </div>
      </section>

      {/* 2. CRITICAL DRUG INCOMPATIBILITIES & CONTRAINDICATIONS (ALERT 5) */}
      <section className="rounded-2xl border-2 border-red-300 bg-red-50/40 p-4 shadow-xs sm:p-5 dark:border-red-800/80 dark:bg-red-950/20">
        <div className="mb-4 flex items-center gap-2.5">
          <ShieldAlert className="h-5 w-5 text-red-600 dark:text-red-400" />
          <h2 className="text-base font-extrabold text-red-950 dark:text-red-100">
            3 Quy Tắc Tương Kỵ &amp; Chống Chỉ Định Thuốc Bắt Buộc (ALERT 5)
          </h2>
        </div>

        <div className="grid grid-cols-1 gap-3.5 md:grid-cols-3">
          <div className="rounded-xl border border-red-300 bg-white/95 p-3.5 dark:border-red-900/70 dark:bg-slate-900/80">
            <div className="flex items-center gap-2 text-xs font-extrabold text-red-700 uppercase dark:text-red-400">
              <AlertOctagon className="h-4 w-4 shrink-0" />
              1. Calci + NaHCO₃
            </div>
            <p className="mt-2 text-xs leading-relaxed text-slate-700 dark:text-slate-300">
              <strong>KHÔNG pha chung hoặc truyền cùng 1 dây truyền</strong> giữa Calci và Natri Bicarbonate → gây{' '}
              <strong>kết tủa CaCO₃</strong> tắc đường truyền và bất hoạt thuốc. Phải dùng 2 đường truyền riêng hoặc tráng sạch dây bằng NaCl 0,9%.
            </p>
          </div>

          <div className="rounded-xl border border-amber-300 bg-white/95 p-3.5 dark:border-amber-900/70 dark:bg-slate-900/80">
            <div className="flex items-center gap-2 text-xs font-extrabold text-amber-800 uppercase dark:text-amber-400">
              <HeartPulse className="h-4 w-4 shrink-0" />
              2. Calci + Ngộ độc Digoxin
            </div>
            <p className="mt-2 text-xs leading-relaxed text-slate-700 dark:text-slate-300">
              <strong>Thận trọng tối đa với tiêm Calci nhanh</strong> ở bệnh nhân đang dùng / nghi ngộ độc Digitalis. Nếu có kháng thể kháng Digoxin (Fab), ưu tiên giải độc đặc hiệu; nếu buộc phải dùng Calci, chỉ truyền pha loãng chậm kèm monitor ECG liên tục.
            </p>
          </div>

          <div className="rounded-xl border border-red-300 bg-white/95 p-3.5 dark:border-red-900/70 dark:bg-slate-900/80">
            <div className="flex items-center gap-2 text-xs font-extrabold text-red-700 uppercase dark:text-red-400">
              <AlertTriangle className="h-4 w-4 shrink-0" />
              3. Kayexalate + Sorbitol
            </div>
            <p className="mt-2 text-xs leading-relaxed text-slate-700 dark:text-slate-300">
              <strong>Tránh phối hợp Kayexalate (SPS) với Sorbitol</strong> do nguy cơ{' '}
              <strong>hoại tử đại tràng</strong> — đặc biệt nguy hiểm ở bệnh nhân ung thư suy kiệt, táo bón, liệt ruột hoặc sau phẫu thuật ổ bụng.
            </p>
          </div>
        </div>
      </section>

      {/* 3. DUAL MANDATORY MONITORING SCHEDULE */}
      <section className="rounded-2xl border border-sky-300 bg-sky-50/70 p-4 shadow-xs sm:p-5 dark:border-sky-800/80 dark:bg-sky-950/30">
        <div className="mb-3 flex items-center gap-2.5">
          <Clock className="h-5 w-5 text-sky-600 dark:text-sky-400" />
          <h2 className="text-base font-extrabold text-sky-950 dark:text-sky-100">
            Lịch Theo Dõi Kép Bắt Buộc Sau Xử Trí Cấp Cứu (ALERT 6)
          </h2>
        </div>

        <div className="num-tabular grid grid-cols-1 gap-3 md:grid-cols-2">
          <div className="rounded-xl border border-sky-200 bg-white/90 p-3.5 text-xs dark:border-sky-900/60 dark:bg-slate-900/75">
            <strong className="text-sky-900 dark:text-sky-300">
              1. Theo dõi K⁺ máu &amp; ECG:
            </strong>
            <ul className="mt-1.5 space-y-1 text-slate-700 dark:text-slate-300">
              <li>• Định lượng lại K⁺ máu sau <strong>1–2 giờ</strong>.</li>
              <li>• Lặp lại mỗi <strong>2 giờ</strong> cho đến khi K⁺ <strong>&lt; 5,5 mmol/L</strong>.</li>
              <li>• Làm lại ECG và K⁺ ngay lập tức nếu xuất hiện biến đổi mới trên Monitor.</li>
            </ul>
          </div>

          <div className="rounded-xl border border-amber-200 bg-white/90 p-3.5 text-xs dark:border-amber-900/60 dark:bg-slate-900/75">
            <strong className="text-amber-900 dark:text-amber-300">
              2. Theo dõi Đường huyết mao mạch (sau Insulin):
            </strong>
            <ul className="mt-1.5 space-y-1 text-slate-700 dark:text-slate-300">
              <li>• Mỗi <strong>30 phút</strong> trong <strong>2 giờ đầu</strong> (đỉnh hạ đường huyết ~2 giờ).</li>
              <li>• Sau đó mỗi <strong>1 giờ</strong> trong ít nhất <strong>6 giờ</strong> (đặc biệt kéo dài ở suy thận).</li>
            </ul>
          </div>
        </div>
      </section>
    </div>
  );
}
