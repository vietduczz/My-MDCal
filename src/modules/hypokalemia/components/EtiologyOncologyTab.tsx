import {
  AlertOctagon,
  AlertTriangle,
  HeartPulse,
  Microscope,
  Ribbon,
  Stethoscope,
} from 'lucide-react';
import { HYPOK_ETIOLOGY_TABLE } from '../constants';

export function EtiologyOncologyTab() {
  return (
    <div className="space-y-5">
      {/* 1. 4-GROUP ETIOLOGY TABLE (Desktop Table + Mobile Cards) */}
      <section className="rounded-2xl border border-slate-200 bg-white p-4 shadow-xs sm:p-5 dark:border-slate-800 dark:bg-[#111827]">
        <div className="mb-4 flex items-start gap-3 border-b border-slate-100 pb-3.5 dark:border-slate-800">
          <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-teal-100 text-teal-700 dark:bg-teal-950 dark:text-teal-400">
            <Stethoscope className="h-5 w-5" />
          </div>
          <div>
            <h2 className="text-base font-bold text-slate-900 dark:text-slate-50">
              Bảng tra nhanh 4 nhóm nguyên nhân Hạ Kali máu (Kèm đặc thù Ung thư)
            </h2>
            <p className="mt-0.5 text-xs text-slate-500 dark:text-slate-400">
              Tìm và cắt đứt nguồn mất K⁺ (thuốc, tiêu hóa, hạ Mg²⁺) song song với bù Kali.
            </p>
          </div>
        </div>

        {/* Desktop Table */}
        <div className="hidden overflow-x-auto md:block">
          <table className="w-full border-collapse text-left text-xs">
            <thead>
              <tr className="border-b border-slate-200 bg-slate-50 text-[11px] font-bold tracking-wider text-slate-600 uppercase dark:border-slate-800 dark:bg-slate-900/70 dark:text-slate-400">
                <th className="w-44 rounded-tl-xl px-3.5 py-3">Nhóm nguyên nhân</th>
                <th className="px-3.5 py-3">Nguyên nhân thường gặp (BYT &amp; Quốc tế)</th>
                <th className="rounded-tr-xl px-3.5 py-3">Lưu ý đặc thù bệnh nhân Ung thư</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
              {HYPOK_ETIOLOGY_TABLE.map((row) => (
                <tr
                  key={row.group}
                  className="align-top transition hover:bg-slate-50/70 dark:hover:bg-slate-900/40"
                >
                  <td className="px-3.5 py-3.5">
                    <span
                      className={`inline-block rounded-lg border px-2.5 py-1 text-xs font-extrabold ${row.badgeClass}`}
                    >
                      {row.group}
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

        {/* Mobile Stacked Cards (< md, zero horizontal overflow at 390px) */}
        <div className="space-y-3 md:hidden">
          {HYPOK_ETIOLOGY_TABLE.map((row) => (
            <div
              key={row.group}
              className="rounded-xl border border-slate-200 bg-slate-50/60 p-3.5 dark:border-slate-800 dark:bg-slate-900/50"
            >
              <span
                className={`inline-block rounded-lg border px-2.5 py-1 text-xs font-extrabold ${row.badgeClass}`}
              >
                {row.group}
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

      {/* 2. MAJOR ONCOLOGY PITFALLS IN HYPOKALEMIA */}
      <section className="space-y-3.5">
        <div className="flex items-center gap-2 px-1">
          <Ribbon className="h-5 w-5 text-red-600 dark:text-red-400" />
          <h2 className="text-base font-extrabold text-slate-900 dark:text-slate-50">
            Cạm Bẫy Lâm Sàng Thường Gặp Ở Bệnh Nhân Ung Thư
          </h2>
        </div>

        <div className="grid grid-cols-1 gap-4 lg:grid-cols-3">
          {/* Pitfall 1: Nephrotoxic / Mg-wasting oncology drugs */}
          <article className="rounded-2xl border-2 border-red-300 bg-red-50/50 p-4 shadow-xs dark:border-red-800/80 dark:bg-red-950/25">
            <div className="flex items-start gap-2.5">
              <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-red-100 text-red-700 dark:bg-red-950 dark:text-red-400">
                <AlertOctagon className="h-5 w-5" />
              </div>
              <div>
                <span className="inline-block rounded-full bg-red-600 px-2 py-0.5 text-[10px] font-extrabold text-white uppercase">
                  Cạm bẫy 1 · Hạ K⁺ kháng trị
                </span>
                <h3 className="mt-1 text-sm font-extrabold text-red-950 dark:text-red-100">
                  Cisplatin, Cetuximab, Ifosfamide &amp; Abiraterone
                </h3>
              </div>
            </div>
            <p className="mt-3 text-xs leading-relaxed text-slate-800 dark:text-slate-200">
              <strong>Cisplatin, Ifosfamide, Cetuximab/Panitumumab, Amphotericin B</strong> gây tổn thương ống thận làm mất <strong>Mg²⁺</strong> nặng kéo theo hạ K⁺ kéo dài. <strong>Abiraterone</strong> gây dư thừa mineralocorticoid làm hạ K⁺ &amp; tăng huyết áp.
            </p>
            <p className="mt-2 rounded-lg bg-white/85 p-2.5 text-[11px] font-bold text-red-900 dark:bg-slate-900/75 dark:text-red-200">
              Hành động: Luôn định lượng &amp; bù <strong>MgSO₄</strong> song song; theo dõi điện giải định kỳ trước mỗi chu kỳ hóa trị.
            </p>
          </article>

          {/* Pitfall 2: Pseudohypokalemia in Leukemia */}
          <article className="rounded-2xl border-2 border-amber-300 bg-amber-50/50 p-4 shadow-xs dark:border-amber-800/80 dark:bg-amber-950/25">
            <div className="flex items-start gap-2.5">
              <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-amber-200/80 text-amber-800 dark:bg-amber-950 dark:text-amber-400">
                <Microscope className="h-5 w-5" />
              </div>
              <div>
                <span className="inline-block rounded-full bg-amber-600 px-2 py-0.5 text-[10px] font-extrabold text-white uppercase">
                  Cạm bẫy 2 · Bẫy xét nghiệm
                </span>
                <h3 className="mt-1 text-sm font-extrabold text-amber-950 dark:text-amber-100">
                  Giả hạ K⁺ máu ở Bạch cầu cấp/mạn (WBC &gt; 50–100 G/L)
                </h3>
              </div>
            </div>
            <p className="mt-3 text-xs leading-relaxed text-slate-800 dark:text-slate-200">
              Khi bạch cầu quá cao và ống máu để lâu ở nhiệt độ phòng trước khi ly tâm, các tế bào bạch cầu tiếp tục hấp thu K⁺ trong ống nghiệm → trả kết quả <strong>hạ K⁺ giả tạo</strong> dù K⁺ thật bình thường!
            </p>
            <p className="mt-2 rounded-lg bg-white/85 p-2.5 text-[11px] font-bold text-amber-950 dark:bg-slate-900/75 dark:text-amber-200">
              Hành động: Đối chiếu ECG + kiểm tra lại ngay bằng <strong>khí máu động mạch / tách huyết tương tức thì</strong> trước khi truyền KCl ồ ạt gây tăng K⁺ nguy hiểm.
            </p>
          </article>

          {/* Pitfall 3: Refeeding Syndrome & QTc-prolonging oncology drugs */}
          <article className="rounded-2xl border-2 border-purple-300 bg-purple-50/50 p-4 shadow-xs dark:border-purple-800/80 dark:bg-purple-950/25">
            <div className="flex items-start gap-2.5">
              <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-purple-200/80 text-purple-800 dark:bg-purple-950 dark:text-purple-400">
                <HeartPulse className="h-5 w-5" />
              </div>
              <div>
                <span className="inline-block rounded-full bg-purple-700 px-2 py-0.5 text-[10px] font-extrabold text-white uppercase">
                  Cạm bẫy 3 · Xoắn đỉnh &amp; Refeeding
                </span>
                <h3 className="mt-1 text-sm font-extrabold text-purple-950 dark:text-purple-100">
                  Refeeding Syndrome &amp; Thuốc kéo dài QTc
                </h3>
              </div>
            </div>
            <p className="mt-3 text-xs leading-relaxed text-slate-800 dark:text-slate-200">
              Bệnh nhân ung thư suy kiệt khi bắt đầu nuôi ăn lại dễ tụt đột ngột <strong>K⁺, PO₄³⁻, Mg²⁺</strong>. Các thuốc <strong>ribociclib, arsenic trioxide, TKI, ondansetron liều cao</strong> làm tăng mạnh nguy cơ xoắn đỉnh khi K⁺ thấp.
            </p>
            <p className="mt-2 flex items-start gap-1.5 rounded-lg bg-white/85 p-2.5 text-[11px] font-bold text-purple-950 dark:bg-slate-900/75 dark:text-purple-200">
              <AlertTriangle className="mt-0.5 h-3.5 w-3.5 shrink-0 text-purple-600 dark:text-purple-400" />
              <span>
                Hành động: Luôn giữ mục tiêu <strong>K⁺ ≥ 4,0 mmol/L</strong> và Mg²⁺ bình thường ở bệnh nhân dùng thuốc kéo dài QTc.
              </span>
            </p>
          </article>
        </div>
      </section>
    </div>
  );
}
