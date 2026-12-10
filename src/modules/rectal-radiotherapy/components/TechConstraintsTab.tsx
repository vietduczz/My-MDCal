import { useState } from 'react';
import {
  AlertOctagon,
  Cpu,
  Pill,
  ShieldAlert,
  SlidersHorizontal,
} from 'lucide-react';
import { OAR_CONSTRAINTS_TABLE } from '../constants';

interface TechConstraintsTabProps {
  activeConstraintProfile: 'lcrt' | 'scrt';
}

type ConstraintFilter = 'all' | 'lcrt' | 'scrt';

export function TechConstraintsTab({
  activeConstraintProfile,
}: TechConstraintsTabProps) {
  const [filter, setFilter] = useState<ConstraintFilter>('all');

  return (
    <div className="space-y-4">
      {/* SECTION 6.1: RECOMMENDED RT TECHNIQUE & PTV OBJECTIVES */}
      <section className="rounded-2xl border border-slate-200 bg-white p-4 shadow-xs sm:p-5 dark:border-slate-800 dark:bg-[#111827]">
        <div className="flex items-center gap-2 border-b border-slate-100 pb-3 dark:border-slate-800">
          <Cpu className="h-4 w-4 text-amber-600 dark:text-amber-400" />
          <div>
            <h2 className="text-sm font-extrabold text-slate-900 sm:text-base dark:text-white">
              Kỹ thuật xạ trị (IMRT / VMAT) &amp; Mục tiêu độ phủ PTV (ESTRO 2026 &amp; ICRU 83)
            </h2>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              Chuẩn vật lý lập kế hoạch và báo cáo liều hiện hành theo ESTRO 2026 và SFRO 2025.
            </p>
          </div>
        </div>

        <div className="mt-3.5 grid grid-cols-1 gap-3 lg:grid-cols-2">
          {/* Technique Specs */}
          <div className="space-y-2.5 rounded-xl border border-sky-200 bg-sky-50/60 p-3.5 dark:border-sky-500/30 dark:bg-sky-950/25">
            <h3 className="text-xs font-extrabold tracking-wide text-sky-900 uppercase dark:text-sky-200">
              Kỹ thuật lập kế hoạch &amp; Thuật toán tính liều
            </h3>
            <ul className="space-y-2 text-xs leading-relaxed text-slate-800 dark:text-slate-200">
              <li>
                <strong>Kỹ thuật chuẩn:</strong>{' '}
                <strong className="text-sky-900 dark:text-sky-200">
                  IMRT hoặc VMAT
                </strong>{' '}
                (năng lượng <strong>6 MV</strong> đủ cho đa số BN; cân nhắc{' '}
                <strong>10–15 MV</strong> cho BN béo phì/u sâu lớn).
              </li>
              <li>
                <strong>Bố trí chùm tia:</strong> <strong>VMAT 2 cung (dual arc)</strong>{' '}
                giảm rõ thời gian chiếu, giảm di động nội phân liều (<strong>&lt; 15 phút</strong>);{' '}
                <strong>IMRT cố định 7 trường chiếu</strong> tránh chiếu thẳng từ phía trước. Cho phép thực hiện{' '}
                <strong>SIB</strong> và giảm độc tính ruột – bàng quang cấp so với 3D-CRT.
              </li>
              <li>
                <strong>Thuật toán &amp; Báo cáo liều (ESTRO 2026):</strong> Dùng thuật toán loại{' '}
                <strong>B/C</strong> (Convolution/Superposition, Monte Carlo, Boltzmann) và báo cáo theo{' '}
                <strong>Dose-to-Medium (Dₘ)</strong>.
              </li>
            </ul>
          </div>

          {/* PTV Coverage Objectives */}
          <div className="space-y-2.5 rounded-xl border border-emerald-200 bg-emerald-50/60 p-3.5 dark:border-emerald-500/30 dark:bg-emerald-950/25">
            <h3 className="text-xs font-extrabold tracking-wide text-emerald-900 uppercase dark:text-emerald-200">
              Mục tiêu độ phủ PTV &amp; SIB (ESTRO 2026 · ICRU 83)
            </h3>
            <div className="space-y-2 text-xs">
              <div className="rounded-lg bg-white/90 p-2.5 ring-1 ring-emerald-200/80 dark:bg-slate-900/75 dark:ring-emerald-500/25">
                <span className="font-mono text-[11px] font-bold text-emerald-800 dark:text-emerald-300">
                  GTVp · GTVn · CTVp · CTVn · CTVe
                </span>
                <p className="num-tabular mt-1 font-semibold text-slate-900 dark:text-white">
                  Tránh điểm lạnh · <strong>V₉₅% ≥ 99%</strong>
                </p>
              </div>
              <div className="rounded-lg bg-white/90 p-2.5 ring-1 ring-emerald-200/80 dark:bg-slate-900/75 dark:ring-emerald-500/25">
                <span className="font-mono text-[11px] font-bold text-emerald-800 dark:text-emerald-300">
                  PTVp · PTVn · PTVe
                </span>
                <p className="num-tabular mt-1 leading-relaxed font-semibold text-slate-900 dark:text-white">
                  <strong>D₉₉% ≥ 90%</strong> · <strong>D₉₅% ≥ 95%</strong>{' '}
                  <span className="font-normal text-slate-600 dark:text-slate-300">
                    (ICRU 83: D₉₈% ≥ 95%)
                  </span>{' '}
                  · <strong>D₅₀% = 100% ± 2%</strong> ·{' '}
                  <strong>D₂% ≤ 105%</strong>{' '}
                  <span className="font-normal text-slate-600 dark:text-slate-300">
                    (chấp nhận ≤ 107–110% ICRU 83)
                  </span>
                </p>
              </div>
              <div className="rounded-lg bg-white/90 p-2.5 ring-1 ring-amber-200/90 dark:bg-slate-900/75 dark:ring-amber-500/30">
                <span className="font-mono text-[11px] font-bold text-amber-800 dark:text-amber-300">
                  Cấu trúc đánh giá SIB: PTVe minus [PTVp&amp;n + 5 mm]
                </span>
                <p className="num-tabular mt-1 font-semibold text-slate-900 dark:text-white">
                  <strong>V₁₀₇% &lt; 15%</strong>{' '}
                  <span className="font-normal text-slate-600 dark:text-slate-300">
                    (giới hạn tràn liều cao sang vùng dự phòng)
                  </span>
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 6.2: OAR DOSE CONSTRAINTS TABLE */}
      <section className="rounded-2xl border border-slate-200 bg-white p-4 shadow-xs sm:p-5 dark:border-slate-800 dark:bg-[#111827]">
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-100 pb-3 dark:border-slate-800">
          <div className="flex items-center gap-2">
            <SlidersHorizontal className="h-4 w-4 text-amber-600 dark:text-amber-400" />
            <div>
              <h2 className="text-sm font-extrabold text-slate-900 sm:text-base dark:text-white">
                Bảng Ràng buộc liều Cơ quan lành (OAR Dose Constraints)
              </h2>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                Tổng hợp SFRO 2025, ESTRO 2026, QUANTEC, RTOG 0822 &amp; RecoRad · Đang nổi bật cột{' '}
                <strong>
                  {activeConstraintProfile === 'scrt'
                    ? 'SCRT (25 Gy / 5 fx)'
                    : 'LCRT (45–54 Gy)'}
                </strong>{' '}
                theo phác đồ bạn chọn.
              </p>
            </div>
          </div>

          <div className="inline-flex rounded-xl border border-slate-200 bg-slate-50 p-1 dark:border-slate-700 dark:bg-slate-900">
            {(
              [
                { id: 'all', label: 'Xem cả 2' },
                { id: 'lcrt', label: 'LCRT (45–54 Gy)' },
                { id: 'scrt', label: 'SCRT (25 Gy/5 fx)' },
              ] as const
            ).map((opt) => (
              <button
                key={opt.id}
                type="button"
                onClick={() => setFilter(opt.id)}
                className={`rounded-lg px-2.5 py-1 text-[11px] font-bold transition ${
                  filter === opt.id
                    ? 'bg-amber-600 text-white shadow-2xs dark:bg-amber-400 dark:text-slate-950'
                    : 'text-slate-600 hover:text-slate-900 dark:text-slate-300 dark:hover:text-white'
                }`}
              >
                {opt.label}
              </button>
            ))}
          </div>
        </div>

        <div className="mt-3.5 overflow-x-auto rounded-xl border border-slate-200 dark:border-slate-800">
          <table className="w-full min-w-[680px] border-collapse text-left text-xs">
            <thead>
              <tr className="border-b border-slate-200 bg-slate-100/90 text-[11px] font-extrabold text-slate-700 uppercase dark:border-slate-800 dark:bg-slate-900 dark:text-slate-300">
                <th className="w-52 px-3.5 py-2.5">Cơ quan lành (OAR)</th>
                {(filter === 'all' || filter === 'lcrt') && (
                  <th
                    className={`px-3.5 py-2.5 ${
                      activeConstraintProfile === 'lcrt'
                        ? 'bg-amber-100/80 text-amber-950 dark:bg-amber-500/20 dark:text-amber-200'
                        : ''
                    }`}
                  >
                    Phác đồ dài ngày LCRT (45–54 Gy) — SFRO 2025 / ESTRO 2026 / RTOG 0822
                  </th>
                )}
                {(filter === 'all' || filter === 'scrt') && (
                  <th
                    className={`px-3.5 py-2.5 ${
                      activeConstraintProfile === 'scrt'
                        ? 'bg-teal-100/80 text-teal-950 dark:bg-teal-500/20 dark:text-teal-200'
                        : ''
                    }`}
                  >
                    Phác đồ ngắn ngày SCRT (25 Gy / 5 fx) — RecoRad / SFRO 2025
                  </th>
                )}
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200/80 dark:divide-slate-800">
              {OAR_CONSTRAINTS_TABLE.map((row) => {
                const rowTint =
                  row.priority === 'critical'
                    ? 'bg-rose-50/45 dark:bg-rose-950/15'
                    : row.priority === 'high'
                      ? 'bg-amber-50/35 dark:bg-amber-950/10'
                      : 'bg-white dark:bg-[#111827]';
                const badge =
                  row.priority === 'critical'
                    ? 'bg-rose-600 text-white'
                    : row.priority === 'high'
                      ? 'bg-amber-500 text-slate-950'
                      : 'bg-slate-200 text-slate-700 dark:bg-slate-800 dark:text-slate-300';

                return (
                  <tr key={row.oar} className={rowTint}>
                    <td className="px-3.5 py-3 align-top">
                      <div className="flex flex-wrap items-center gap-1.5">
                        <span className="font-extrabold text-slate-900 dark:text-white">
                          {row.oar}
                        </span>
                        {row.priority === 'critical' && (
                          <span
                            className={`rounded px-1.5 py-0.5 text-[9.5px] font-black uppercase ${badge}`}
                          >
                            Ưu tiên #1
                          </span>
                        )}
                      </div>
                      <code className="mt-1 inline-block rounded bg-slate-200/75 px-1.5 py-0.5 font-mono text-[10.5px] font-bold text-slate-700 dark:bg-slate-800 dark:text-slate-300">
                        {row.tg263}
                      </code>
                      <p className="mt-1 text-[11px] leading-snug text-slate-500 dark:text-slate-400">
                        {row.clinicalNote}
                      </p>
                    </td>

                    {(filter === 'all' || filter === 'lcrt') && (
                      <td
                        className={`num-tabular px-3.5 py-3 align-top leading-relaxed font-semibold text-slate-900 dark:text-slate-100 ${
                          activeConstraintProfile === 'lcrt'
                            ? 'bg-amber-50/40 dark:bg-amber-500/[0.04]'
                            : ''
                        }`}
                      >
                        {row.lcrtConstraint}
                      </td>
                    )}

                    {(filter === 'all' || filter === 'scrt') && (
                      <td
                        className={`num-tabular px-3.5 py-3 align-top leading-relaxed font-semibold text-slate-900 dark:text-slate-100 ${
                          activeConstraintProfile === 'scrt'
                            ? 'bg-teal-50/40 dark:bg-teal-500/[0.04]'
                            : ''
                        }`}
                      >
                        {row.scrtConstraint}
                      </td>
                    )}
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </section>

      {/* SECTION 7: CONCURRENT CHEMO REFERENCE & 4 SAFETY FLAGS */}
      <section className="rounded-2xl border border-slate-200 bg-white p-4 shadow-xs sm:p-5 dark:border-slate-800 dark:bg-[#111827]">
        <div className="flex items-center gap-2 border-b border-slate-100 pb-3 dark:border-slate-800">
          <Pill className="h-4 w-4 text-violet-600 dark:text-violet-400" />
          <div>
            <h2 className="text-sm font-extrabold text-slate-900 sm:text-base dark:text-white">
              Hóa trị đồng thời chuẩn &amp; 4 Cảnh báo an toàn tự động (Red / Yellow Flags)
            </h2>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              Áp dụng cho hóa xạ đồng thời dài ngày (LCRT — 5 tuần) theo SFRO 2025 &amp; PRODIGE 23.
            </p>
          </div>
        </div>

        <div className="mt-3.5 grid grid-cols-1 gap-3 md:grid-cols-2">
          <div className="rounded-xl border border-violet-200 bg-violet-50/60 p-3.5 dark:border-violet-500/35 dark:bg-violet-950/25">
            <span className="rounded-md bg-violet-600 px-2 py-0.5 text-[10.5px] font-extrabold text-white">
              Ưu tiên #1 — Đường uống
            </span>
            <h3 className="mt-2 text-sm font-extrabold text-slate-900 dark:text-white">
              Capecitabine uống
            </h3>
            <p className="num-tabular mt-1 text-xs font-bold text-violet-900 dark:text-violet-200">
              825 mg/m²/lần (hoặc 800 mg/m² theo PRODIGE 23) × 2 lần/ngày (tổng 1600–1650 mg/m²/ngày)
            </p>
            <p className="mt-1.5 text-xs leading-relaxed text-slate-700 dark:text-slate-300">
              Uống <strong>5 ngày/tuần</strong> vào các ngày có xạ trị (sau ăn 30 phút, sáng – tối cách nhau 12 giờ) trong suốt 5–5,5 tuần xạ. Tự động làm tròn theo viên 500 mg (và 150 mg nếu có).
            </p>
          </div>

          <div className="rounded-xl border border-teal-200 bg-teal-50/60 p-3.5 dark:border-teal-500/35 dark:bg-teal-950/25">
            <span className="rounded-md bg-teal-600 px-2 py-0.5 text-[10.5px] font-extrabold text-white dark:bg-teal-500 dark:text-slate-950">
              Thay thế / Khi CrCl &lt; 30
            </span>
            <h3 className="mt-2 text-sm font-extrabold text-slate-900 dark:text-white">
              5-FU truyền tĩnh mạch liên tục
            </h3>
            <p className="num-tabular mt-1 text-xs font-bold text-teal-900 dark:text-teal-200">
              225–250 mg/m²/ngày (SFRO 2025: 250 mg/m²/ngày)
            </p>
            <p className="mt-1.5 text-xs leading-relaxed text-slate-700 dark:text-slate-300">
              Truyền tĩnh mạch liên tục (qua buồng tiêm / bơm truyền) <strong>5 ngày/tuần</strong> trong 5 tuần xạ trị. Bắt buộc chọn thay thế khi chống chỉ định Capecitabine.
            </p>
          </div>
        </div>

        {/* 4 Red/Yellow Flags Grid */}
        <div className="mt-3.5 grid grid-cols-1 gap-2.5 md:grid-cols-2">
          <div className="flex items-start gap-2.5 rounded-xl border border-red-300 bg-red-50/80 p-3 text-red-950 dark:border-red-600/60 dark:bg-red-950/40 dark:text-red-100">
            <AlertOctagon className="mt-0.5 h-4 w-4 shrink-0 text-red-600 dark:text-red-400" />
            <div className="text-xs leading-relaxed">
              <strong className="font-extrabold">1. Suy thận với Capecitabine:</strong>{' '}
              <code>CrCl 30–50 mL/phút</code> → <strong>Cảnh báo vàng: Giảm 25% liều khởi đầu</strong>;{' '}
              <code>CrCl &lt; 30 mL/phút</code> → <strong>Cảnh báo đỏ: CHỐNG CHỈ ĐỊNH Capecitabine</strong> (chuyển 5-FU).
            </div>
          </div>

          <div className="flex items-start gap-2.5 rounded-xl border border-red-300 bg-red-50/80 p-3 text-red-950 dark:border-red-600/60 dark:bg-red-950/40 dark:text-red-100">
            <ShieldAlert className="mt-0.5 h-4 w-4 shrink-0 text-red-600 dark:text-red-400" />
            <div className="text-xs leading-relaxed">
              <strong className="font-extrabold">2. Độc tính 5-FU / Capecitabine &amp; DPD:</strong>{' '}
              Nhắc sàng lọc thiếu hụt <strong>DPD</strong>; <strong>NGỪNG NGAY</strong> nếu đau thắt ngực / thiếu máu cơ tim cấp, tiêu chảy Độ ≥ 2, hoặc hội chứng bàn tay–bàn chân nặng.
            </div>
          </div>

          <div className="flex items-start gap-2.5 rounded-xl border border-amber-300 bg-amber-50/80 p-3 text-amber-950 dark:border-amber-500/50 dark:bg-amber-950/35 dark:text-amber-100">
            <ShieldAlert className="mt-0.5 h-4 w-4 shrink-0 text-amber-600 dark:text-amber-400" />
            <div className="text-xs leading-relaxed">
              <strong className="font-extrabold">3. Bệnh nhân nữ còn tuổi sinh sản:</strong>{' '}
              Luôn tư vấn <strong>nguy cơ vô sinh và mãn kinh sớm</strong> khi xạ tiểu khung (cân nhắc treo buồng trứng / trữ trứng trước xạ và khoanh định <code>Adnexa_R/L</code>).
            </div>
          </div>

          <div className="flex items-start gap-2.5 rounded-xl border border-emerald-300 bg-emerald-50/80 p-3 text-emerald-950 dark:border-emerald-500/50 dark:bg-emerald-950/35 dark:text-emerald-100">
            <ShieldAlert className="mt-0.5 h-4 w-4 shrink-0 text-emerald-700 dark:text-emerald-400" />
            <div className="text-xs leading-relaxed">
              <strong className="font-extrabold">4. Kiểm tra thời điểm phẫu thuật TME:</strong>{' '}
              Đánh giá MRI tái phân giai đoạn &amp; mổ TME ở mốc <strong>+6 đến +8 tuần</strong> sau ngày kết thúc xạ trị (GRECCAR 6: chờ 11 tuần không tăng pCR nhưng tăng biến chứng).
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
