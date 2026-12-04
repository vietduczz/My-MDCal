import {
  AlertOctagon,
  Clock,
  Droplets,
  FlaskConical,
  LifeBuoy,
  ShieldAlert,
  Syringe,
} from 'lucide-react';
import { formatViNumber, parseClinicalNumber } from '../../../utils/format';
import { IV_FLUIDS } from '../constants';

interface EmergencyMixingTabProps {
  weightKgInput: string;
}

export function EmergencyMixingTab({ weightKgInput }: EmergencyMixingTabProps) {
  const parsedWeight = parseClinicalNumber(weightKgInput);
  const validWeight =
    parsedWeight !== null && parsedWeight > 0 && parsedWeight <= 300
      ? parsedWeight
      : null;
  const d5wRescueMl = validWeight !== null ? Math.round(validWeight * 6) : null;
  const d5wRateMlPerHour = d5wRescueMl !== null ? Math.round(d5wRescueMl / 2) : null;

  return (
    <div className="space-y-5">
      {/* 1. EMERGENCY RIB PROTOCOL */}
      <section className="rounded-2xl border-2 border-red-300 bg-white p-4 shadow-xs sm:p-5 dark:border-red-800/80 dark:bg-[#111827]">
        <div className="flex flex-wrap items-start justify-between gap-3 border-b border-red-100 pb-3.5 dark:border-red-900/50">
          <div className="flex items-start gap-3">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-red-100 text-red-600 dark:bg-red-950 dark:text-red-400">
              <ShieldAlert className="h-5 w-5" />
            </div>
            <div>
              <span className="inline-block rounded-full bg-red-100 px-2.5 py-0.5 text-[10px] font-extrabold tracking-wider text-red-700 uppercase dark:bg-red-950 dark:text-red-300">
                Cấp cứu — Triệu chứng thần kinh nặng
              </span>
              <h2 className="mt-1 text-base font-extrabold text-slate-900 sm:text-lg dark:text-slate-50">
                Phác đồ Bolus ngắt quãng nhanh (RIB) — NaCl 3%
              </h2>
              <p className="mt-0.5 text-xs text-slate-600 dark:text-slate-400">
                Áp dụng ngay khi có nôn ói liên tục, lơ mơ, kích thích, co giật, hôn mê hoặc suy hô hấp do phù não.
              </p>
            </div>
          </div>
        </div>

        <div className="mt-4 grid grid-cols-1 gap-3 md:grid-cols-3">
          <div className="rounded-xl border border-red-200 bg-red-50/70 p-3.5 dark:border-red-900/60 dark:bg-red-950/35">
            <div className="flex items-center gap-2 text-xs font-extrabold text-red-700 uppercase dark:text-red-300">
              <span className="num-tabular flex h-5 w-5 items-center justify-center rounded-full bg-red-600 text-[11px] text-white">
                1
              </span>
              Bolus khởi đầu ngay
            </div>
            <p className="num-tabular mt-2 text-lg font-extrabold text-slate-900 dark:text-slate-50">
              100–150 mL NaCl 3%
            </p>
            <p className="mt-1 text-xs leading-relaxed text-slate-700 dark:text-slate-300">
              Truyền tĩnh mạch trong <strong className="num-tabular">20 phút</strong>.{' '}
              <strong>Dùng được đường tĩnh mạch ngoại biên</strong> — không trì hoãn chờ đặt catheter tĩnh mạch trung tâm.
            </p>
          </div>

          <div className="rounded-xl border border-amber-200 bg-amber-50/70 p-3.5 dark:border-amber-900/60 dark:bg-amber-950/30">
            <div className="flex items-center gap-2 text-xs font-extrabold text-amber-800 uppercase dark:text-amber-300">
              <span className="num-tabular flex h-5 w-5 items-center justify-center rounded-full bg-amber-600 text-[11px] text-white">
                2
              </span>
              Đánh giá lại sau 20–60 phút
            </div>
            <p className="num-tabular mt-2 text-lg font-extrabold text-slate-900 dark:text-slate-50">
              Lặp lại tối đa 2 lần
            </p>
            <p className="mt-1 text-xs leading-relaxed text-slate-700 dark:text-slate-300">
              Kiểm tra lại lâm sàng thần kinh và định lượng Na⁺ máu. Chỉ lặp thêm bolus nếu triệu chứng nặng vẫn tồn tại và Na⁺ tăng{' '}
              <strong className="num-tabular">&lt; 5 mmol/L</strong>.
            </p>
          </div>

          <div className="rounded-xl border border-teal-200 bg-teal-50/70 p-3.5 dark:border-teal-900/60 dark:bg-teal-950/30">
            <div className="flex items-center gap-2 text-xs font-extrabold text-teal-800 uppercase dark:text-teal-300">
              <span className="num-tabular flex h-5 w-5 items-center justify-center rounded-full bg-teal-600 text-[11px] text-white">
                3
              </span>
              Mục tiêu cấp cứu (1–6h đầu)
            </div>
            <p className="num-tabular mt-2 text-lg font-extrabold text-slate-900 dark:text-slate-50">
              +4 đến +6 mmol/L
            </p>
            <p className="mt-1 text-xs leading-relaxed text-slate-700 dark:text-slate-300">
              Đạt mục tiêu / hết triệu chứng nặng → <strong>ngừng ngay NaCl 3%</strong>, chuyển theo dõi sát Na⁺ mỗi 4–6h và điều trị nguyên nhân nền để tổng mức tăng 24h không vượt trần ODS.
            </p>
          </div>
        </div>
      </section>

      {/* 2. PRACTICAL NaCl 3% MIXING GUIDE */}
      <section className="rounded-2xl border border-slate-200 bg-white p-4 shadow-xs sm:p-5 dark:border-slate-800 dark:bg-[#111827]">
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-100 pb-3.5 dark:border-slate-800">
          <div className="flex items-center gap-2.5">
            <FlaskConical className="h-5 w-5 text-teal-600 dark:text-teal-400" />
            <div>
              <h2 className="text-base font-bold text-slate-900 dark:text-slate-50">
                Hướng dẫn pha NaCl 3% thực hành tại khoa
              </h2>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                Pha từ chai <strong>NaCl 0,9%</strong> và ống{' '}
                <strong className="num-tabular">NaCl 10% (10 mL = 1 g = 17,1 mmol Na⁺)</strong>
              </p>
            </div>
          </div>
        </div>

        {/* BYT Conversion Pill Bar */}
        <div className="num-tabular mt-3.5 flex flex-wrap gap-2 rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2.5 text-xs font-semibold text-slate-700 dark:border-slate-800 dark:bg-slate-900/70 dark:text-slate-300">
          <span className="text-teal-700 dark:text-teal-400">Quy đổi chuẩn (BYT):</span>
          <span>1 g NaCl = 17 mmol Na⁺</span>
          <span className="text-slate-300 dark:text-slate-600">|</span>
          <span>1 mmol Na⁺ = 0,06 g NaCl</span>
          <span className="text-slate-300 dark:text-slate-600">|</span>
          <span>1 ống NaCl 10% (10 mL) = 1 g = 17,1 mmol Na⁺</span>
        </div>

        {/* Two Visual Mixing Recipe Cards */}
        <div className="mt-4 grid grid-cols-1 gap-4 md:grid-cols-2">
          {/* 100 mL Recipe */}
          <div className="rounded-xl border-2 border-teal-200 bg-teal-50/40 p-4 dark:border-teal-900/70 dark:bg-teal-950/20">
            <div className="flex items-center justify-between gap-2">
              <span className="inline-flex items-center gap-1.5 text-sm font-extrabold text-teal-900 dark:text-teal-200">
                <Syringe className="h-4 w-4 text-teal-600 dark:text-teal-400" />
                Pha 100 mL NaCl 3%
              </span>
              <span className="rounded-full bg-teal-100 px-2.5 py-0.5 text-[11px] font-bold text-teal-800 dark:bg-teal-900/80 dark:text-teal-200">
                Cho liều Bolus
              </span>
            </div>

            <ol className="num-tabular mt-3 space-y-2.5 text-xs text-slate-700 dark:text-slate-200">
              <li className="flex items-start gap-2.5">
                <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-md bg-slate-200 font-bold text-slate-800 dark:bg-slate-800 dark:text-slate-200">
                  1
                </span>
                <span>
                  Lấy 1 chai <strong>NaCl 0,9% 100 mL</strong>.
                </span>
              </li>
              <li className="flex items-start gap-2.5">
                <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-md bg-rose-100 font-bold text-rose-700 dark:bg-rose-950 dark:text-rose-300">
                  2
                </span>
                <span>
                  <strong>Rút bỏ 23 mL</strong> dung dịch NaCl 0,9% khỏi chai.
                </span>
              </li>
              <li className="flex items-start gap-2.5">
                <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-md bg-teal-600 font-bold text-white dark:bg-teal-500 dark:text-slate-950">
                  3
                </span>
                <span>
                  <strong>Bơm thêm 23 mL NaCl 10%</strong> (tương đương{' '}
                  <strong className="text-teal-800 dark:text-teal-300">2,3 ống</strong> 10 mL) vào chai, lắc đều.
                </span>
              </li>
            </ol>
            <p className="num-tabular mt-3 rounded-lg bg-white/80 px-2.5 py-1.5 text-[11px] font-medium text-slate-600 dark:bg-slate-900/70 dark:text-slate-400">
              Kết quả: 100 mL NaCl 3% (≈ 513 mmol/L Na⁺; tổng ~51,3 mmol Na⁺ / 3 g NaCl).
            </p>
          </div>

          {/* 500 mL Recipe */}
          <div className="rounded-xl border-2 border-sky-200 bg-sky-50/40 p-4 dark:border-sky-900/70 dark:bg-sky-950/20">
            <div className="flex items-center justify-between gap-2">
              <span className="inline-flex items-center gap-1.5 text-sm font-extrabold text-sky-900 dark:text-sky-200">
                <Droplets className="h-4 w-4 text-sky-600 dark:text-sky-400" />
                Pha 500 mL NaCl 3%
              </span>
              <span className="rounded-full bg-sky-100 px-2.5 py-0.5 text-[11px] font-bold text-sky-800 dark:bg-sky-900/80 dark:text-sky-200">
                Cho truyền duy trì
              </span>
            </div>

            <ol className="num-tabular mt-3 space-y-2.5 text-xs text-slate-700 dark:text-slate-200">
              <li className="flex items-start gap-2.5">
                <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-md bg-slate-200 font-bold text-slate-800 dark:bg-slate-800 dark:text-slate-200">
                  1
                </span>
                <span>
                  Lấy 1 chai <strong>NaCl 0,9% 500 mL</strong>.
                </span>
              </li>
              <li className="flex items-start gap-2.5">
                <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-md bg-rose-100 font-bold text-rose-700 dark:bg-rose-950 dark:text-rose-300">
                  2
                </span>
                <span>
                  <strong>Rút bỏ 115 mL</strong> dung dịch NaCl 0,9% khỏi chai.
                </span>
              </li>
              <li className="flex items-start gap-2.5">
                <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-md bg-sky-600 font-bold text-white dark:bg-sky-500 dark:text-slate-950">
                  3
                </span>
                <span>
                  <strong>Bơm thêm 115 mL NaCl 10%</strong> (tương đương{' '}
                  <strong className="text-sky-800 dark:text-sky-300">11,5 ống</strong> 10 mL) vào chai, lắc đều.
                </span>
              </li>
            </ol>
            <p className="num-tabular mt-3 rounded-lg bg-white/80 px-2.5 py-1.5 text-[11px] font-medium text-slate-600 dark:bg-slate-900/70 dark:text-slate-400">
              Kết quả: 500 mL NaCl 3% (≈ 513 mmol/L Na⁺; tổng ~256,5 mmol Na⁺ / 15 g NaCl).
            </p>
          </div>
        </div>
      </section>

      {/* 3. OVERCORRECTION RESCUE */}
      <section className="rounded-2xl border-2 border-amber-300 bg-amber-50/60 p-4 shadow-xs sm:p-5 dark:border-amber-800/80 dark:bg-amber-950/25">
        <div className="flex items-start gap-3">
          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-amber-200/80 text-amber-800 dark:bg-amber-900/80 dark:text-amber-300">
            <LifeBuoy className="h-5 w-5" />
          </div>
          <div className="min-w-0 flex-1">
            <span className="inline-block rounded-full bg-amber-200/80 px-2.5 py-0.5 text-[10px] font-extrabold tracking-wider text-amber-900 uppercase dark:bg-amber-900 dark:text-amber-200">
              Cứu hộ khi bù quá mức (Overcorrection Rescue)
            </span>
            <h2 className="mt-1 text-base font-extrabold text-slate-900 dark:text-slate-50">
              Xử trí ngay khi Na⁺ tăng vượt trần an toàn ODS
            </h2>

            <div className="mt-3 space-y-2.5 text-xs text-slate-800 dark:text-slate-200">
              <div className="flex items-start gap-2.5 rounded-xl border border-amber-200 bg-white/90 p-3 dark:border-amber-900/60 dark:bg-slate-900/70">
                <AlertOctagon className="mt-0.5 h-4 w-4 shrink-0 text-red-600 dark:text-red-400" />
                <div>
                  <strong className="text-red-700 dark:text-red-300">Bước 1 — Ngừng ngay:</strong>{' '}
                  Ngừng toàn bộ dịch chứa muối (NaCl 3%, NaCl 0,9%...) và các tác nhân đang làm tăng Na⁺ máu.
                </div>
              </div>

              <div className="flex items-start gap-2.5 rounded-xl border border-amber-200 bg-white/90 p-3 dark:border-amber-900/60 dark:bg-slate-900/70">
                <Droplets className="mt-0.5 h-4 w-4 shrink-0 text-sky-600 dark:text-sky-400" />
                <div className="w-full">
                  <strong>Bước 2 — Truyền Glucose 5% (D5W):</strong> Truyền{' '}
                  <strong className="num-tabular text-sky-700 dark:text-sky-300">
                    6 mL/kg trong 2 giờ
                  </strong>{' '}
                  (dự kiến hạ Na⁺ máu <span className="num-tabular font-semibold">~2 mmol/L</span>).
                  {d5wRescueMl !== null && d5wRateMlPerHour !== null && validWeight !== null && (
                    <div className="num-tabular mt-2 rounded-lg border border-sky-200 bg-sky-50 px-3 py-2 text-xs font-bold text-sky-900 dark:border-sky-800 dark:bg-sky-950/60 dark:text-sky-200">
                      Ước tính theo cân nặng đã nhập ({formatViNumber(validWeight, 1)} kg): truyền{' '}
                      {formatViNumber(d5wRescueMl, 0)} mL D5W trong 2 giờ (~
                      {formatViNumber(d5wRateMlPerHour, 0)} mL/giờ).
                    </div>
                  )}
                </div>
              </div>

              <div className="flex items-start gap-2.5 rounded-xl border border-amber-200 bg-white/90 p-3 dark:border-amber-900/60 dark:bg-slate-900/70">
                <Clock className="mt-0.5 h-4 w-4 shrink-0 text-amber-600 dark:text-amber-400" />
                <div>
                  <strong>Bước 3 — ± Desmopressin (DDAVP):</strong> Tiêm tĩnh mạch{' '}
                  <strong className="num-tabular">2 mcg mỗi 6–8 giờ</strong> để chặn thải nước tự do (đặc biệt khi bệnh nhân đang đa niệu nước tiểu loãng) và kiểm tra lại Na⁺ máu mỗi 2–4 giờ cho đến khi hạ về dưới trần an toàn.
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 4. QUICK REFERENCE TABLES: ODS CEILINGS & STANDARD FLUIDS */}
      <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
        {/* ODS Safety Ceiling Table */}
        <section className="rounded-2xl border border-slate-200 bg-white p-4 shadow-xs dark:border-slate-800 dark:bg-[#111827]">
          <h3 className="mb-3 text-sm font-bold text-slate-900 dark:text-slate-100">
            Mục tiêu & Trần tốc độ tăng Na⁺ an toàn (Phòng ODS)
          </h3>
          <div className="space-y-2.5">
            <div className="rounded-xl border border-red-200 bg-red-50/60 p-3 dark:border-red-900/60 dark:bg-red-950/25">
              <div className="flex items-center justify-between gap-2">
                <span className="text-xs font-extrabold text-red-800 dark:text-red-300">
                  Nguy cơ ODS CAO
                </span>
                <span className="num-tabular rounded-md bg-red-600 px-2 py-0.5 text-xs font-extrabold text-white">
                  TRẦN ≤ 8 mmol/L/24h
                </span>
              </div>
              <p className="mt-1 text-[11px] text-slate-600 dark:text-slate-400">
                Ung thư suy kiệt, Na⁺ ≤ 105, hạ K⁺ &lt; 3,5, nghiện rượu, bệnh gan.
              </p>
              <p className="num-tabular mt-1.5 text-xs font-semibold text-slate-800 dark:text-slate-200">
                Mục tiêu KN: +4 đến +6 mmol/L/24h · Tốc độ tối đa ≤ 0,3–0,5 mmol/L/giờ
              </p>
            </div>

            <div className="rounded-xl border border-teal-200 bg-teal-50/50 p-3 dark:border-teal-900/60 dark:bg-teal-950/20">
              <div className="flex items-center justify-between gap-2">
                <span className="text-xs font-extrabold text-teal-800 dark:text-teal-300">
                  Nguy cơ ODS THẤP
                </span>
                <span className="num-tabular rounded-md bg-teal-700 px-2 py-0.5 text-xs font-extrabold text-white dark:bg-teal-500 dark:text-slate-950">
                  TRẦN ≤ 10 mmol/L/24h
                </span>
              </div>
              <p className="num-tabular mt-1.5 text-xs font-semibold text-slate-800 dark:text-slate-200">
                Mục tiêu KN: +6 đến +8 mmol/L/24h · Tốc độ tối đa ≤ 0,5 mmol/L/giờ{' '}
                <span className="font-normal text-slate-500 dark:text-slate-400">
                  (BYT: tối đa 12)
                </span>
              </p>
            </div>
          </div>
        </section>

        {/* Standard IV Fluids Table */}
        <section className="rounded-2xl border border-slate-200 bg-white p-4 shadow-xs dark:border-slate-800 dark:bg-[#111827]">
          <h3 className="mb-3 text-sm font-bold text-slate-900 dark:text-slate-100">
            Bảng nồng độ 4 dịch truyền chuẩn
          </h3>
          <div className="space-y-2">
            {IV_FLUIDS.map((f) => (
              <div
                key={f.id}
                className="flex flex-col gap-1 rounded-xl border border-slate-200/80 bg-slate-50/70 p-2.5 text-xs dark:border-slate-800 dark:bg-slate-900/50"
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="font-bold text-slate-900 dark:text-slate-100">
                    {f.name}{' '}
                    <span className="font-normal text-slate-500">({f.tonicityLabel})</span>
                  </span>
                  <span className="num-tabular font-bold text-teal-700 dark:text-teal-400">
                    Na⁺ {f.naConc} · K⁺ {f.kConc} mmol/L
                  </span>
                </div>
                <p className="text-[11px] leading-snug text-slate-600 dark:text-slate-400">
                  {f.clinicalIndication}
                </p>
              </div>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}
