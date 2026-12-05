import {
  Activity,
  AlertOctagon,
  AlertTriangle,
  Beaker,
  HeartPulse,
  Scale,
  ShieldAlert,
} from 'lucide-react';

export function EcgMagnesiumTab() {
  return (
    <div className="space-y-5">
      {/* 1. EMERGENCY PROTOCOL: SEVERE HYPOKALEMIA + ECG / PARALYSIS */}
      <section className="rounded-2xl border-2 border-red-300 bg-white p-4 shadow-xs sm:p-5 dark:border-red-800/80 dark:bg-[#111827]">
        <div className="flex items-start gap-3 border-b border-red-100 pb-3.5 dark:border-red-900/50">
          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-red-100 text-red-600 dark:bg-red-950 dark:text-red-400">
            <HeartPulse className="h-5 w-5" />
          </div>
          <div>
            <span className="inline-block rounded-full bg-red-100 px-2.5 py-0.5 text-[10px] font-extrabold tracking-wider text-red-700 uppercase dark:bg-red-950 dark:text-red-300">
              Cấp cứu — K⁺ ≤ 2,5 mmol/L (hoặc &lt; 3,0 dùng Digoxin) KÈM ECG nặng / Liệt cơ
            </span>
            <h2 className="mt-1 text-base font-extrabold text-slate-900 sm:text-lg dark:text-slate-50">
              Phác đồ xử trí cấp cứu Hạ Kali máu nặng
            </h2>
          </div>
        </div>

        <div className="mt-4 grid grid-cols-1 gap-3 md:grid-cols-3">
          <div className="rounded-xl border border-red-200 bg-red-50/70 p-3.5 dark:border-red-900/60 dark:bg-red-950/35">
            <div className="flex items-center gap-2 text-xs font-extrabold text-red-700 uppercase dark:text-red-300">
              <span className="num-tabular flex h-5 w-5 items-center justify-center rounded-full bg-red-600 text-[11px] text-white">
                1
              </span>
              Monitor &amp; Đường truyền
            </div>
            <p className="mt-2 text-sm font-extrabold text-slate-900 dark:text-slate-50">
              Mắc Monitor ECG liên tục ngay
            </p>
            <p className="mt-1 text-xs leading-relaxed text-slate-700 dark:text-slate-300">
              Ưu tiên đường truyền <strong>TM trung tâm (CVC / Port-a-cath)</strong>. Nếu truyền ngoại biên tốc độ &gt; 10 mmol/giờ, bắt buộc chọn tĩnh mạch lớn và theo dõi sát dấu viêm tắc/hoại tử.
            </p>
          </div>

          <div className="rounded-xl border border-amber-200 bg-amber-50/70 p-3.5 dark:border-amber-900/60 dark:bg-amber-950/30">
            <div className="flex items-center gap-2 text-xs font-extrabold text-amber-800 uppercase dark:text-amber-300">
              <span className="num-tabular flex h-5 w-5 items-center justify-center rounded-full bg-amber-600 text-[11px] text-white">
                2
              </span>
              Truyền KCl pha NaCl 0,9%
            </div>
            <p className="num-tabular mt-2 text-lg font-extrabold text-slate-900 dark:text-slate-50">
              13–20 mmol/giờ × 3 giờ
            </p>
            <p className="num-tabular mt-1 text-xs leading-relaxed text-slate-700 dark:text-slate-300">
              Tương đương <strong>1–1,5 g/giờ</strong> (~1–1,5 ống KCl 10%/giờ) qua bơm tiêm điện / máy truyền dịch. Mục tiêu cấp cứu: nâng nhanh qua ngưỡng nguy hiểm <strong>&gt; 3,0 mmol/L</strong>.
            </p>
          </div>

          <div className="rounded-xl border border-teal-200 bg-teal-50/70 p-3.5 dark:border-teal-900/60 dark:bg-teal-950/30">
            <div className="flex items-center gap-2 text-xs font-extrabold text-teal-800 uppercase dark:text-teal-300">
              <span className="num-tabular flex h-5 w-5 items-center justify-center rounded-full bg-teal-600 text-[11px] text-white">
                3
              </span>
              Đánh giá lại &amp; Magie
            </div>
            <p className="num-tabular mt-2 text-lg font-extrabold text-slate-900 dark:text-slate-50">
              XN lại K⁺ sau 2–3 giờ
            </p>
            <p className="mt-1 text-xs leading-relaxed text-slate-700 dark:text-slate-300">
              Kiểm tra và bù <strong>MgSO₄</strong> song song (đặc biệt nếu có kéo dài QTc / xoắn đỉnh: MgSO₄ 2 g TM chậm). Khi qua ngưỡng nguy hiểm, hạ tốc độ và duy trì mục tiêu 3,5–4,5 mmol/L.
            </p>
          </div>
        </div>
      </section>

      {/* 2. SEVERITY & ECG CHANGES TABLE */}
      <section className="rounded-2xl border border-slate-200 bg-white p-4 shadow-xs sm:p-5 dark:border-slate-800 dark:bg-[#111827]">
        <div className="mb-3.5 flex items-center gap-2.5 border-b border-slate-100 pb-3 dark:border-slate-800">
          <Activity className="h-5 w-5 text-teal-600 dark:text-teal-400" />
          <div>
            <h2 className="text-base font-bold text-slate-900 dark:text-slate-50">
              Phân độ nặng, Biến đổi ECG &amp; Mục tiêu K⁺ máu
            </h2>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              Nhận diện nhanh biến đổi điện tâm đồ và ngưỡng nâng mục tiêu cho nhóm Tim mạch / Digoxin / thuốc kéo dài QTc.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 gap-3 md:grid-cols-3">
          <div className="rounded-xl border border-sky-200 bg-sky-50/50 p-3.5 dark:border-sky-900/60 dark:bg-sky-950/25">
            <div className="flex items-center justify-between gap-2">
              <span className="text-xs font-extrabold text-sky-900 dark:text-sky-200">
                Hạ K⁺ NHẸ
              </span>
              <span className="num-tabular rounded-md bg-sky-600 px-2 py-0.5 text-[11px] font-bold text-white">
                3,0 – 3,4 mmol/L
              </span>
            </div>
            <p className="mt-2 text-xs leading-relaxed text-slate-700 dark:text-slate-300">
              <strong>Lâm sàng &amp; ECG:</strong> Thường không triệu chứng, ECG bình thường.
            </p>
            <p className="num-tabular mt-2 rounded-lg bg-white/80 px-2.5 py-1.5 text-[11px] font-semibold text-sky-900 dark:bg-slate-900/70 dark:text-sky-200">
              Mục tiêu: ≥ 3,5 mmol/L (hoặc ≥ 4,0 nếu bệnh tim / Digoxin / QTc).
            </p>
          </div>

          <div className="rounded-xl border border-amber-200 bg-amber-50/60 p-3.5 dark:border-amber-900/60 dark:bg-amber-950/25">
            <div className="flex items-center justify-between gap-2">
              <span className="text-xs font-extrabold text-amber-900 dark:text-amber-200">
                Hạ K⁺ TRUNG BÌNH
              </span>
              <span className="num-tabular rounded-md bg-amber-600 px-2 py-0.5 text-[11px] font-bold text-white">
                2,5 – 2,9 mmol/L
              </span>
            </div>
            <p className="mt-2 text-xs leading-relaxed text-slate-700 dark:text-slate-300">
              <strong>Lâm sàng &amp; ECG:</strong> Mệt mỏi, chuột rút, táo bón/chướng bụng; ECG có{' '}
              <strong>sóng T dẹt, ST chênh xuống</strong>.
            </p>
            <p className="num-tabular mt-2 rounded-lg bg-white/80 px-2.5 py-1.5 text-[11px] font-semibold text-amber-900 dark:bg-slate-900/70 dark:text-amber-200">
              Mục tiêu: ≥ 3,5 – 4,0 mmol/L (bắt đầu kiểm tra Mg²⁺ máu).
            </p>
          </div>

          <div className="rounded-xl border-2 border-red-300 bg-red-50/60 p-3.5 dark:border-red-800 dark:bg-red-950/30">
            <div className="flex items-center justify-between gap-2">
              <span className="text-xs font-extrabold text-red-900 dark:text-red-200">
                Hạ K⁺ NẶNG (Cấp cứu)
              </span>
              <span className="num-tabular rounded-md bg-red-600 px-2 py-0.5 text-[11px] font-bold text-white">
                ≤ 2,5 mmol/L
              </span>
            </div>
            <p className="mt-1 text-[10px] font-bold text-red-700 dark:text-red-300">
              (Hoặc &lt; 3,0 mmol/L nếu đang dùng Digoxin)
            </p>
            <p className="mt-1.5 text-xs leading-relaxed text-slate-800 dark:text-slate-200">
              <strong>Lâm sàng &amp; ECG:</strong> Yếu/liệt cơ (kể cả cơ hô hấp), tiêu cơ vân; ECG có{' '}
              <strong>sóng U rõ, QT kéo dài, nhịp nhanh thất, xoắn đỉnh</strong>.
            </p>
            <p className="num-tabular mt-2 rounded-lg bg-white/85 px-2.5 py-1.5 text-[11px] font-bold text-red-800 dark:bg-slate-900/75 dark:text-red-200">
              Mục tiêu: Nâng nhanh &gt; 3,0 mmol/L → sau đó về 3,5 – 4,5 mmol/L.
            </p>
          </div>
        </div>
      </section>

      {/* 3. MANDATORY MAGNESIUM CHECK & REPLACEMENT */}
      <section className="rounded-2xl border-2 border-amber-300 bg-amber-50/50 p-4 shadow-xs sm:p-5 dark:border-amber-800/80 dark:bg-amber-950/25">
        <div className="flex items-start gap-3">
          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-amber-200/80 text-amber-800 dark:bg-amber-900/80 dark:text-amber-300">
            <Beaker className="h-5 w-5" />
          </div>
          <div className="min-w-0 flex-1">
            <span className="inline-block rounded-full bg-amber-600 px-2.5 py-0.5 text-[10px] font-extrabold tracking-wider text-white uppercase">
              Chìa khóa điều trị hạ K⁺ kháng trị
            </span>
            <h2 className="mt-1 text-base font-extrabold text-slate-900 dark:text-slate-50">
              Kiểm tra &amp; Bù Magie máu (Mg²⁺) đi kèm
            </h2>

            <div className="mt-3 space-y-2.5 text-xs leading-relaxed text-slate-800 dark:text-slate-200">
              <p>
                <strong>Tại sao bắt buộc?</strong> Hạ Magie máu làm mất ức chế kênh ROMK ở ống thận, khiến thận tiếp tục thải K⁺ không kiểm soát →{' '}
                <strong>bù KCl đơn thuần sẽ không thể nâng được K⁺ máu</strong> nếu chưa bù Magie!
              </p>

              <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                <div className="rounded-xl border border-amber-200 bg-white/90 p-3 dark:border-amber-900/60 dark:bg-slate-900/75">
                  <p className="font-bold text-amber-900 dark:text-amber-200">
                    Khi nào bắt buộc kiểm tra &amp; bù Mg²⁺?
                  </p>
                  <ul className="num-tabular mt-1.5 space-y-1 text-[11px]">
                    <li>• Mọi trường hợp <strong>K⁺ ≤ 2,9 mmol/L</strong></li>
                    <li>• <strong>Mg²⁺ máu &lt; 0,7 mmol/L</strong></li>
                    <li>
                      • Bệnh nhân ung thư dùng <strong>Cisplatin, Cetuximab, Panitumumab, Ifosfamide, Amphotericin B</strong>
                    </li>
                    <li>• Có kéo dài QTc / loạn nhịp thất / xoắn đỉnh</li>
                  </ul>
                </div>

                <div className="rounded-xl border border-amber-200 bg-white/90 p-3 dark:border-amber-900/60 dark:bg-slate-900/75">
                  <p className="font-bold text-teal-900 dark:text-teal-300">
                    Phác đồ bù MgSO₄ thực hành:
                  </p>
                  <ul className="num-tabular mt-1.5 space-y-1 text-[11px]">
                    <li>
                      • <strong>MgSO₄ 1–2 g</strong> pha loãng truyền TM trong{' '}
                      <strong>30–60 phút</strong> trước hoặc song song với KCl.
                    </li>
                    <li className="font-bold text-red-700 dark:text-red-400">
                      • KHÔNG pha chung chai với KCl.
                    </li>
                    <li>
                      • Thận trọng giảm 50% liều và theo dõi phản xạ gân xương nếu có suy thận.
                    </li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 4. BYT pH ADJUSTMENT RULE */}
      <section className="rounded-2xl border border-slate-200 bg-white p-4 shadow-xs sm:p-5 dark:border-slate-800 dark:bg-[#111827]">
        <div className="flex items-start gap-3">
          <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-indigo-100 text-indigo-700 dark:bg-indigo-950 dark:text-indigo-400">
            <Scale className="h-5 w-5" />
          </div>
          <div className="space-y-2 text-xs leading-relaxed text-slate-700 dark:text-slate-300">
            <h2 className="text-sm font-bold text-slate-900 dark:text-slate-100">
              Quy tắc hiệu chỉnh tham khảo theo pH máu động mạch (BYT)
            </h2>
            <p className="num-tabular">
              • <strong>Kiềm máu:</strong> Mỗi khi pH tăng thêm <strong>+0,1</strong> đơn vị → K⁺ máu giảm tương đương{' '}
              <strong>~0,4 mmol/L</strong> (K⁺ dịch chuyển vào nội bào).
            </p>
            <p className="num-tabular">
              • <strong>Toan máu:</strong> Mỗi khi pH giảm <strong>−0,1</strong> đơn vị → K⁺ máu tăng giả tạo{' '}
              <strong>~0,4–0,6 mmol/L</strong> (K⁺ ra ngoại bào).
            </p>
            <div className="flex items-start gap-2 rounded-xl border border-rose-200 bg-rose-50/70 p-2.5 text-[11px] font-semibold text-rose-900 dark:border-rose-900/60 dark:bg-rose-950/35 dark:text-rose-200">
              <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0 text-rose-600 dark:text-rose-400" />
              <span>
                Cảnh giác cao ở bệnh nhân <strong>toan chuyển hóa nặng (DKA, tiêu chảy mất bicarbonat)</strong>: K⁺ máu đo được có thể trông bình thường hoặc chỉ hạ nhẹ, nhưng dự trữ K⁺ toàn cơ thể đã cạn kiệt và sẽ tụt sâu rất nhanh ngay khi điều chỉnh toan / truyền Insulin!
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* Bottom reminder strip */}
      <div className="flex items-center gap-2 rounded-xl border border-red-200 bg-red-50/70 px-3.5 py-2.5 text-xs font-semibold text-red-800 dark:border-red-900/60 dark:bg-red-950/40 dark:text-red-200">
        <AlertOctagon className="h-4 w-4 shrink-0 text-red-600 dark:text-red-400" />
        <span>
          <ShieldAlert className="mr-1 inline h-3.5 w-3.5" />
          Nhắc lại an toàn: KCl đậm đặc KHÔNG BAO GIỜ tiêm TM trực tiếp; luôn pha trong NaCl 0,9% (tránh Glucose 5%).
        </span>
      </div>
    </div>
  );
}
