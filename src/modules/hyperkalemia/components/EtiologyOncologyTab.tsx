import {
  AlertOctagon,
  AlertTriangle,
  Microscope,
  Ribbon,
  Stethoscope,
} from 'lucide-react';
import { HYPERK_ETIOLOGY_TABLE } from '../constants';

export function EtiologyOncologyTab() {
  return (
    <div className="space-y-5">
      {/* 1. 3-MECHANISM ETIOLOGY TABLE (Desktop Table + Mobile Cards) */}
      <section className="rounded-2xl border border-slate-200 bg-white p-4 shadow-xs sm:p-5 dark:border-slate-800 dark:bg-[#111827]">
        <div className="mb-4 flex items-start gap-3 border-b border-slate-100 pb-3.5 dark:border-slate-800">
          <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-teal-100 text-teal-700 dark:bg-teal-950 dark:text-teal-400">
            <Stethoscope className="h-5 w-5" />
          </div>
          <div>
            <h2 className="text-base font-bold text-slate-900 dark:text-slate-50">
              Bảng tra nhanh 3 cơ chế nguyên nhân Tăng Kali máu (Kèm đặc thù Ung thư)
            </h2>
            <p className="mt-0.5 text-xs text-slate-500 dark:text-slate-400">
              Song song xử trí 3 trụ cột, luôn rà soát thuốc giữ K⁺, tắc nghẽn đường niệu và hội chứng ly giải khối u (TLS).
            </p>
          </div>
        </div>

        {/* Desktop Table */}
        <div className="hidden overflow-x-auto md:block">
          <table className="w-full border-collapse text-left text-xs">
            <thead>
              <tr className="border-b border-slate-200 bg-slate-50 text-[11px] font-bold tracking-wider text-slate-600 uppercase dark:border-slate-800 dark:bg-slate-900/70 dark:text-slate-400">
                <th className="w-48 rounded-tl-xl px-3.5 py-3">Cơ chế</th>
                <th className="px-3.5 py-3">Nguyên nhân thường gặp (BYT &amp; Quốc tế)</th>
                <th className="rounded-tr-xl px-3.5 py-3">Lưu ý đặc thù bệnh nhân Ung thư</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
              {HYPERK_ETIOLOGY_TABLE.map((row) => (
                <tr
                  key={row.mechanism}
                  className="align-top transition hover:bg-slate-50/70 dark:hover:bg-slate-900/40"
                >
                  <td className="px-3.5 py-3.5">
                    <span
                      className={`inline-block rounded-lg border px-2.5 py-1 text-xs font-extrabold ${row.badgeClass}`}
                    >
                      {row.mechanism}
                    </span>
                  </td>
                  <td className="px-3.5 py-3.5 leading-relaxed text-slate-700 dark:text-slate-300">
                    {row.commonCauses}
                  </td>
                  <td className="px-3.5 py-3.5 leading-relaxed font-medium text-purple-900 dark:text-purple-200">
                    {row.oncologyNotes}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Mobile Stacked Cards (< md, zero overflow at 390px) */}
        <div className="space-y-3 md:hidden">
          {HYPERK_ETIOLOGY_TABLE.map((row) => (
            <div
              key={row.mechanism}
              className="rounded-xl border border-slate-200 bg-slate-50/60 p-3.5 dark:border-slate-800 dark:bg-slate-900/50"
            >
              <span
                className={`inline-block rounded-lg border px-2.5 py-1 text-xs font-extrabold ${row.badgeClass}`}
              >
                {row.mechanism}
              </span>
              <dl className="mt-2.5 space-y-2 text-xs">
                <div>
                  <dt className="font-bold text-slate-500 dark:text-slate-400">
                    Nguyên nhân thường gặp:
                  </dt>
                  <dd className="mt-0.5 leading-relaxed text-slate-800 dark:text-slate-200">
                    {row.commonCauses}
                  </dd>
                </div>
                <div className="rounded-lg bg-purple-50/80 p-2 dark:bg-purple-950/35">
                  <dt className="font-bold text-purple-800 dark:text-purple-300">
                    Lưu ý đặc thù Ung thư:
                  </dt>
                  <dd className="mt-0.5 leading-relaxed font-medium text-purple-950 dark:text-purple-100">
                    {row.oncologyNotes}
                  </dd>
                </div>
              </dl>
            </div>
          ))}
        </div>
      </section>

      {/* 2. TWO CRITICAL ONCOLOGY PITFALLS: TLS & PSEUDOHYPERKALEMIA */}
      <section className="space-y-3.5">
        <div className="flex items-center gap-2 px-1">
          <Ribbon className="h-5 w-5 text-red-600 dark:text-red-400" />
          <h2 className="text-base font-extrabold text-slate-900 dark:text-slate-50">
            2 Cạm Bẫy Sống Còn Trong Ung Thư Học
          </h2>
        </div>

        <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
          {/* Pitfall 1: Tumor Lysis Syndrome (TLS) */}
          <article className="rounded-2xl border-2 border-red-300 bg-red-50/50 p-4 shadow-xs sm:p-5 dark:border-red-800/80 dark:bg-red-950/25">
            <div className="flex items-start gap-3">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-red-100 text-red-700 dark:bg-red-950 dark:text-red-400">
                <AlertOctagon className="h-5 w-5" />
              </div>
              <div>
                <span className="inline-block rounded-full bg-red-600 px-2.5 py-0.5 text-[10px] font-extrabold text-white uppercase">
                  Cạm bẫy 1 · Tử vong nhanh nhất trong TLS
                </span>
                <h3 className="mt-1 text-sm font-extrabold text-red-950 sm:text-base dark:text-red-100">
                  Hội chứng Ly giải Khối u (TLS) — Bẫy tiêm Calci
                </h3>
              </div>
            </div>

            <div className="mt-3.5 space-y-2.5 text-xs leading-relaxed text-slate-800 dark:text-slate-200">
              <p>
                Xảy ra trong vòng <strong>7 ngày sau hóa trị / xạ trị / corticoid</strong> (đặc biệt u lympho độ ác cao, bạch cầu cấp) với tam chứng sinh hóa: <strong>tăng K⁺ + tăng acid uric + tăng phospho máu</strong> (kèm hạ calci thứ phát).
              </p>

              <div className="rounded-xl border border-red-400 bg-red-100/80 p-3 font-semibold text-red-950 dark:border-red-700 dark:bg-red-950/70 dark:text-red-100">
                Cảnh báo Calci: <strong>CHỈ tiêm Calci khi có biến đổi ECG đe dọa tính mạng hoặc loạn nhịp!</strong> Tiêm Calci khi tăng phospho nặng làm kết tủa lắng đọng <strong>calci–phosphat</strong> gây tổn thương thận cấp nặng hơn &amp; vôi hóa mô mềm.
              </div>

              <p className="rounded-xl border border-red-200 bg-white/90 p-3 dark:border-red-900/60 dark:bg-slate-900/75">
                <strong>Lọc máu sớm:</strong> Hội chẩn thận–lọc máu ngay khi TLS tiến triển; ưu tiên{' '}
                <strong>CRRT</strong> trong TLS tăng phospho nặng để lọc liên tục và chống tăng K⁺ hồi ứng.
              </p>
            </div>
          </article>

          {/* Pitfall 2: Pseudohyperkalemia */}
          <article className="rounded-2xl border-2 border-amber-300 bg-amber-50/50 p-4 shadow-xs sm:p-5 dark:border-amber-800/80 dark:bg-amber-950/25">
            <div className="flex items-start gap-3">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-amber-200/80 text-amber-800 dark:bg-amber-950 dark:text-amber-400">
                <Microscope className="h-5 w-5" />
              </div>
              <div>
                <span className="inline-block rounded-full bg-amber-600 px-2.5 py-0.5 text-[10px] font-extrabold text-white uppercase">
                  Cạm bẫy 2 · ~20% mẫu tăng K⁺ bất ngờ khi ECG bình thường
                </span>
                <h3 className="mt-1 text-sm font-extrabold text-amber-950 sm:text-base dark:text-amber-100">
                  Giả tăng Kali máu (Pseudohyperkalemia) trong Ung thư huyết học
                </h3>
              </div>
            </div>

            <div className="mt-3.5 space-y-2.5 text-xs leading-relaxed text-slate-800 dark:text-slate-200">
              <p>
                Thường gặp do tán huyết khi lấy máu, garo chặt/nắm tay lâu, hoặc{' '}
                <strong>ly giải tế bào trong ống nghiệm</strong> ở bệnh nhân bạch cầu cấp/mạn (
                <strong className="num-tabular">AML / CLL / CML với WBC &gt; 50–100 G/L</strong>) hay tăng tiểu cầu (
                <strong className="num-tabular">PLT &gt; 500–1.000 G/L</strong>).
              </p>

              <div className="rounded-xl border border-amber-200 bg-white/90 p-3 dark:border-amber-900/60 dark:bg-slate-900/75">
                <p className="font-bold text-amber-900 dark:text-amber-200">
                  Quy trình xác nhận nhanh tại giường bệnh:
                </p>
                <ol className="mt-1.5 space-y-1 text-[11px] leading-relaxed">
                  <li>1. Đối chiếu ngay <strong>ECG 12 chuyển đạo</strong> (giả tăng K⁺ có ECG hoàn toàn bình thường).</li>
                  <li>2. Lấy máu nhẹ nhàng <strong>không garo chặt</strong> bằng <strong>bơm tiêm tráng heparin</strong> (khí máu động mạch hoặc tĩnh mạch toàn phần).</li>
                  <li>3. <strong>Mang tay trực tiếp</strong> xuống phòng xét nghiệm — <strong>KHÔNG gửi qua hệ thống ống khí nén</strong> (rung lắc làm vỡ bạch cầu!).</li>
                </ol>
              </div>

              <div className="flex items-start gap-2 rounded-xl border border-amber-400 bg-amber-100/80 p-2.5 text-[11px] font-semibold text-amber-950 dark:border-amber-700 dark:bg-amber-950/60 dark:text-amber-100">
                <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0 text-amber-700 dark:text-amber-400" />
                <span>
                  Xử trí hạ K⁺ mạnh ở ca giả tăng K⁺ máu có thể đẩy bệnh nhân vào <strong>hạ K⁺ máu nặng gây loạn nhịp</strong>!
                </span>
              </div>
            </div>
          </article>
        </div>
      </section>
    </div>
  );
}
