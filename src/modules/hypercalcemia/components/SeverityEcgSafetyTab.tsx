import {
  Activity,
  AlertOctagon,
  AlertTriangle,
  HeartPulse,
  Info,
  ShieldAlert,
} from 'lucide-react';

export function SeverityEcgSafetyTab() {
  return (
    <div className="space-y-5">
      {/* 1. SEVERITY CLASSIFICATION & BYT MILESTONES */}
      <section className="rounded-2xl border border-slate-200 bg-white p-4 shadow-xs sm:p-5 dark:border-slate-800 dark:bg-[#111827]">
        <div className="mb-4 flex items-center gap-2.5 border-b border-slate-100 pb-3 dark:border-slate-800">
          <Activity className="h-5 w-5 text-teal-600 dark:text-teal-400" />
          <div>
            <h2 className="text-base font-bold text-slate-900 dark:text-slate-50">
              Phân độ lâm sàng &amp; Ngưỡng can thiệp Tăng Calci máu
            </h2>
            <p className="num-tabular text-xs text-slate-500 dark:text-slate-400">
              Chẩn đoán: Ca²⁺ hiệu chỉnh ≥ 2,60–2,70 mmol/L (&gt; 10,5 mg/dL) hoặc Ca²⁺ ion hóa &gt; 1,30 mmol/L.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 gap-3.5 md:grid-cols-3">
          <div className="rounded-xl border border-sky-200 bg-sky-50/50 p-3.5 dark:border-sky-900/60 dark:bg-sky-950/25">
            <div className="flex items-center justify-between gap-2">
              <span className="text-xs font-extrabold text-sky-900 dark:text-sky-200">
                NHẸ
              </span>
              <span className="num-tabular rounded-md bg-sky-600 px-2 py-0.5 text-[11px] font-bold text-white">
                2,60 – 2,99 mmol/L
              </span>
            </div>
            <p className="num-tabular mt-1 text-[11px] font-semibold text-sky-800 dark:text-sky-300">
              10,5 – 11,9 mg/dL
            </p>
            <p className="mt-2 text-xs leading-relaxed text-slate-700 dark:text-slate-300">
              Thường không triệu chứng hoặc mệt mỏi, chán ăn, táo bón, tiểu nhiều. Bù dịch đường uống nếu không triệu chứng; điều trị bệnh nền.
            </p>
          </div>

          <div className="rounded-xl border border-amber-200 bg-amber-50/60 p-3.5 dark:border-amber-900/60 dark:bg-amber-950/25">
            <div className="flex items-center justify-between gap-2">
              <span className="text-xs font-extrabold text-amber-900 dark:text-amber-200">
                TRUNG BÌNH
              </span>
              <span className="num-tabular rounded-md bg-amber-600 px-2 py-0.5 text-[11px] font-bold text-white">
                3,00 – 3,49 mmol/L
              </span>
            </div>
            <p className="num-tabular mt-1 text-[11px] font-semibold text-amber-800 dark:text-amber-300">
              12,0 – 13,9 mg/dL
            </p>
            <p className="mt-2 text-xs leading-relaxed text-slate-800 dark:text-slate-200">
              Buồn nôn, nôn, mất nước, yếu cơ, bắt đầu rối loạn tri giác.{' '}
              <strong>Mốc BYT (&gt; 3,0 mmol/L) bắt đầu điều trị tích cực</strong> (bù dịch TM + thuốc chống hủy xương).
            </p>
          </div>

          <div className="rounded-xl border-2 border-red-400 bg-red-50/70 p-3.5 dark:border-red-700 dark:bg-red-950/35">
            <div className="flex items-center justify-between gap-2">
              <span className="text-xs font-extrabold text-red-900 dark:text-red-200">
                NẶNG (Cấp cứu)
              </span>
              <span className="num-tabular rounded-md bg-red-600 px-2 py-0.5 text-[11px] font-bold text-white">
                ≥ 3,50 mmol/L
              </span>
            </div>
            <p className="num-tabular mt-1 text-[11px] font-bold text-red-700 dark:text-red-300">
              ≥ 14,0 mg/dL (hoặc bất kỳ mức nào có triệu chứng nặng)
            </p>
            <p className="mt-2 text-xs leading-relaxed text-slate-800 dark:text-slate-200">
              Lơ mơ, lú lẫn, hôn mê, co giật (PRES), suy thận cấp, rối loạn nhịp → Bù dịch TM + <strong>Calcitonin</strong> bắc cầu + thuốc chống hủy xương ngay.
            </p>
            <p className="num-tabular mt-2 rounded-lg bg-white/85 px-2.5 py-1.5 text-[11px] font-bold text-red-800 dark:bg-slate-900/80 dark:text-red-200">
              BYT: Đe dọa tính mạng &gt; 4,0–5,0 mmol/L · Nguy cơ ngừng tim &gt; 7,5 mmol/L.
            </p>
          </div>
        </div>
      </section>

      {/* 2. ECG FINDINGS */}
      <section className="rounded-2xl border border-rose-200 bg-rose-50/40 p-4 shadow-xs sm:p-5 dark:border-rose-900/70 dark:bg-rose-950/20">
        <div className="mb-3 flex items-center gap-2.5">
          <HeartPulse className="h-5 w-5 text-rose-600 dark:text-rose-400" />
          <h2 className="text-base font-extrabold text-rose-950 dark:text-rose-100">
            Dấu hiệu Điện tâm đồ (ECG) đặc trưng trong Tăng Calci máu
          </h2>
        </div>

        <div className="grid grid-cols-1 gap-2.5 text-xs sm:grid-cols-2 lg:grid-cols-3">
          {[
            {
              title: 'Khoảng QT ngắn (kinh điển)',
              desc: 'Dấu hiệu sớm và đặc trưng nhất (do rút ngắn đoạn ST).',
            },
            {
              title: 'ST chênh xuống & Giả STEMI',
              desc: 'Có thể gây hình ảnh giả nhồi máu cơ tim ST chênh lên (STEMI-mimic) hoặc sóng Osborn.',
            },
            {
              title: 'Rối loạn dẫn truyền & Loạn nhịp',
              desc: 'Kéo dài PR và QRS, nhịp chậm, block nhĩ–thất, loạn nhịp nhĩ/thất, ngừng tim.',
            },
          ].map((item) => (
            <div
              key={item.title}
              className="rounded-xl border border-rose-200/80 bg-white/90 p-3 dark:border-rose-900/60 dark:bg-slate-900/75"
            >
              <strong className="text-rose-900 dark:text-rose-300">{item.title}</strong>
              <p className="mt-1 leading-relaxed text-slate-700 dark:text-slate-300">
                {item.desc}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* 3. ALL 6 MANDATORY RED-FLAG ALERTS */}
      <section className="rounded-2xl border border-slate-200 bg-white p-4 shadow-xs sm:p-5 dark:border-slate-800 dark:bg-[#111827]">
        <div className="mb-3.5 flex items-center gap-2.5 border-b border-slate-100 pb-3 dark:border-slate-800">
          <ShieldAlert className="h-5 w-5 text-red-600 dark:text-red-400" />
          <h2 className="text-base font-bold text-slate-900 dark:text-slate-50">
            6 Quy Tắc Cảnh Báo An Toàn Tự Động (Red-Flag Alerts)
          </h2>
        </div>

        <div className="space-y-2.5 text-xs">
          <div className="flex items-start gap-2.5 rounded-xl border border-red-300 bg-red-50/70 p-3 text-red-950 dark:border-red-800 dark:bg-red-950/40 dark:text-red-100">
            <AlertOctagon className="mt-0.5 h-4 w-4 shrink-0 text-red-600 dark:text-red-400" />
            <div>
              <strong>ALERT 1 — CHỐNG CHỈ ĐỊNH Digoxin (Đỏ):</strong> Tuyệt đối KHÔNG dùng Digoxin khi đang tăng Calci máu vì nguy cơ <strong>ngừng tim đột ngột</strong> (BYT).
            </div>
          </div>

          <div className="flex items-start gap-2.5 rounded-xl border border-red-300 bg-red-50/70 p-3 text-red-950 dark:border-red-800 dark:bg-red-950/40 dark:text-red-100">
            <AlertOctagon className="mt-0.5 h-4 w-4 shrink-0 text-red-600 dark:text-red-400" />
            <div>
              <strong>ALERT 2 — Chống chỉ định Zoledronic acid khi CrCl &lt; 30 (Đỏ):</strong> Khóa Zoledronic acid (nguy cơ hoại tử ống thận cấp), tự động chuyển <strong>Denosumab 120 mg SC</strong>.
            </div>
          </div>

          <div className="flex items-start gap-2.5 rounded-xl border border-red-300 bg-red-50/70 p-3 text-red-950 dark:border-red-800 dark:bg-red-950/40 dark:text-red-100">
            <AlertOctagon className="mt-0.5 h-4 w-4 shrink-0 text-red-600 dark:text-red-400" />
            <div>
              <strong>ALERT 3 — Không dùng Furosemide thường quy (Đỏ):</strong> Chỉ dùng khi thực sự có quá tải dịch / suy tim / suy thận trong quá trình truyền NaCl 0,9%; tránh dùng để "ép thải Calci" ở người còn thiếu dịch.
            </div>
          </div>

          <div className="flex items-start gap-2.5 rounded-xl border border-amber-300 bg-amber-50/70 p-3 text-amber-950 dark:border-amber-800 dark:bg-amber-950/35 dark:text-amber-100">
            <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0 text-amber-600 dark:text-amber-400" />
            <div>
              <strong>ALERT 4 — Quen thuốc nhanh với Calcitonin (Vàng):</strong> Ngừng sau <strong>48–72 giờ</strong> (<em>tachyphylaxis</em>) và bắt buộc phối hợp thuốc chống hủy xương nền tảng.
            </div>
          </div>

          <div className="flex items-start gap-2.5 rounded-xl border border-amber-300 bg-amber-50/70 p-3 text-amber-950 dark:border-amber-800 dark:bg-amber-950/35 dark:text-amber-100">
            <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0 text-amber-600 dark:text-amber-400" />
            <div>
              <strong>ALERT 5 — Hạ Calci máu nặng &amp; Hoại tử xương hàm ONJ (Vàng):</strong> Theo dõi sát Ca²⁺, Phospho, Mg²⁺ sau Denosumab / Bisphosphonate (đặc biệt trên nền CKD hoặc thiếu Vitamin D) và đánh giá răng miệng phòng ONJ.
            </div>
          </div>

          <div className="flex items-start gap-2.5 rounded-xl border border-sky-300 bg-sky-50/70 p-3 text-sky-950 dark:border-sky-800 dark:bg-sky-950/35 dark:text-sky-100">
            <Info className="mt-0.5 h-4 w-4 shrink-0 text-sky-600 dark:text-sky-400" />
            <div>
              <strong>ALERT 6 — Ngừng thuốc &amp; Điều trị bệnh nền (Xanh dương):</strong> Ngừng chế phẩm Calci, Vitamin D, Thiazide, Lithium; tránh bất động kéo dài; tránh thuốc độc tính cao (Gallium nitrate, EDTA); kiểm soát bệnh ung thư nền để ngăn tái phát lâu dài.
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
