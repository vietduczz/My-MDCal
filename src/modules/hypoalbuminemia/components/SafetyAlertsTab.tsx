import {
  AlertOctagon,
  AlertTriangle,
  Info,
  Pill,
  ShieldAlert,
} from 'lucide-react';

export function SafetyAlertsTab() {
  return (
    <div className="space-y-5">
      {/* ALL 5 MANDATORY RED-FLAG ALERTS */}
      <section className="rounded-2xl border border-slate-200 bg-white p-4 shadow-xs sm:p-5 dark:border-slate-800 dark:bg-[#111827]">
        <div className="mb-4 flex items-center gap-2.5 border-b border-slate-100 pb-3 dark:border-slate-800">
          <ShieldAlert className="h-5 w-5 text-red-600 dark:text-red-400" />
          <div>
            <h2 className="text-base font-bold text-slate-900 dark:text-slate-50">
              5 Quy Tắc Cảnh Báo An Toàn Tự Động Khi Dùng Albumin (Red-Flag Alerts)
            </h2>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              Phòng tránh lạm dụng, phù phổi cấp (TACO), tan máu do pha nước cất và ngộ độc thuốc gắn protein cao.
            </p>
          </div>
        </div>

        <div className="space-y-3 text-xs">
          <div className="flex items-start gap-2.5 rounded-xl border-2 border-red-300 bg-red-50/70 p-3.5 text-red-950 dark:border-red-800 dark:bg-red-950/40 dark:text-red-100">
            <AlertOctagon className="mt-0.5 h-5 w-5 shrink-0 text-red-600 dark:text-red-400" />
            <div>
              <strong className="uppercase">ALERT 1 — Chặn lạm dụng truyền Albumin (ICTMG 2024 &amp; Thực hành lâm sàng):</strong>
              <p className="mt-1 leading-relaxed">
                <strong>KHÔNG khuyến cáo truyền Albumin TM</strong> cho hạ Albumin đơn thuần khi <strong>≥ 25 g/L</strong>, suy dinh dưỡng thuần túy, xơ gan nhập viện chỉ để nâng Albumin &gt; 30 g/L, hay cổ trướng ác tính không tăng áp lực tĩnh mạch cửa. Ở <strong>bệnh nhân Ung thư có Albumin &lt; 25 g/L</strong>, nếu chỉ định bù theo thực hành lâm sàng, tính đúng liều thiếu hụt theo <strong>Công thức 2</strong> (đích 25 g/L), đánh giá lại sau đợt truyền và bắt buộc kết hợp dinh dưỡng tích cực.
              </p>
            </div>
          </div>

          <div className="flex items-start gap-2.5 rounded-xl border-2 border-red-300 bg-red-50/70 p-3.5 text-red-950 dark:border-red-800 dark:bg-red-950/40 dark:text-red-100">
            <AlertOctagon className="mt-0.5 h-5 w-5 shrink-0 text-red-600 dark:text-red-400" />
            <div>
              <strong className="uppercase">ALERT 2 — Nguy cơ phù phổi cấp / Quá tải tuần hoàn (TACO):</strong>
              <p className="num-tabular mt-1 leading-relaxed">
                Albumin 20%–25% kéo dịch vào lòng mạch gấp 4–5 lần thể tích truyền. Ở bệnh nhân <strong>suy tim / quá tải thể tích / thiếu máu nặng / người cao tuổi</strong>: bắt buộc truyền chậm <strong>≤ 1 mL/phút (2–4 giờ / chai)</strong>, theo dõi sát SpO₂, mạch, huyết áp và nghe ran ẩm đáy phổi.
              </p>
            </div>
          </div>

          <div className="flex items-start gap-2.5 rounded-xl border-2 border-red-400 bg-red-100/70 p-3.5 text-red-950 dark:border-red-700 dark:bg-red-950/60 dark:text-red-100">
            <AlertOctagon className="mt-0.5 h-5 w-5 shrink-0 text-red-600 dark:text-red-400" />
            <div>
              <strong className="uppercase">ALERT 3 — CHỐNG CHỈ ĐỊNH pha loãng bằng nước cất pha tiêm:</strong>
              <p className="mt-1 leading-relaxed font-semibold">
                TUYỆT ĐỐI KHÔNG pha loãng Albumin bằng nước cất pha tiêm (gây dung dịch nhược trương dẫn đến <strong>TAN MÁU CẤP đe dọa tính mạng</strong>) — chỉ truyền trực tiếp hoặc qua đường truyền <strong>NaCl 0,9% / Glucose 5%</strong>.
              </p>
            </div>
          </div>

          <div className="flex items-start gap-2.5 rounded-xl border-2 border-amber-300 bg-amber-50/75 p-3.5 text-amber-950 dark:border-amber-800 dark:bg-amber-950/40 dark:text-amber-100">
            <AlertTriangle className="mt-0.5 h-5 w-5 shrink-0 text-amber-600 dark:text-amber-400" />
            <div>
              <strong className="uppercase">ALERT 4 — Tăng độc tính thuốc gắn Albumin cao (khi Albumin &lt; 30 g/L):</strong>
              <p className="mt-1 leading-relaxed">
                Hạ Albumin làm <strong>tăng phần thuốc tự do có hoạt tính</strong> dù tổng nồng độ thuốc trong máu bình thường! Cần đặc biệt thận trọng và hiệu chỉnh liều / theo dõi độc tính của:{' '}
                <strong>Phenytoin</strong> (hiệu chỉnh Sheiner–Tozer hoặc đo nồng độ tự do),{' '}
                <strong>Warfarin</strong> (dễ tăng INR đột biến), và các thuốc hóa trị / đích gắn protein cao (<strong>Cisplatin, Taxanes, TKI</strong>).
              </p>
            </div>
          </div>

          <div className="flex items-start gap-2.5 rounded-xl border border-sky-300 bg-sky-50/80 p-3.5 text-sky-950 dark:border-sky-800 dark:bg-sky-950/35 dark:text-sky-100">
            <Info className="mt-0.5 h-5 w-5 shrink-0 text-sky-600 dark:text-sky-400" />
            <div>
              <strong className="uppercase">ALERT 5 — Trần liều ≤ 2 g/kg/ngày &amp; Theo dõi phản vệ:</strong>
              <p className="num-tabular mt-1 leading-relaxed">
                Tổng liều không vượt quá <strong>2 g/kg/ngày</strong>; theo dõi sát dấu hiệu phản vệ, sốt, rét run trong <strong>15–30 phút đầu</strong> và đánh giá lại lâm sàng sau mỗi đợt truyền thay vì lặp lại tự động.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* FREE DRUG TOXICITY QUICK REMINDER */}
      <section className="rounded-2xl border border-amber-200 bg-amber-50/40 p-4 shadow-xs dark:border-amber-900/60 dark:bg-amber-950/20">
        <h3 className="flex items-center gap-2 text-sm font-extrabold text-amber-950 dark:text-amber-200">
          <Pill className="h-4 w-4 text-amber-600 dark:text-amber-400" />
          Mẹo dược lâm sàng: Hiệu chỉnh Phenytoin khi Hạ Albumin máu
        </h3>
        <p className="num-tabular mt-1.5 text-xs leading-relaxed text-slate-700 dark:text-slate-300">
          Ở bệnh nhân có Albumin thấp (ví dụ 20 g/L), nồng độ Phenytoin toàn phần đo được trông có vẻ "trong ngưỡng điều trị" nhưng phần tự do đã ở ngưỡng gây độc thần kinh (rung giật nhãn cầu, thất điều, lơ mơ). Luôn kiểm tra triệu chứng lâm sàng, đo nồng độ tự do nếu có, hoặc hiệu chỉnh theo Albumin.
        </p>
      </section>
    </div>
  );
}
