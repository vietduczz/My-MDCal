import {
  AlertOctagon,
  AlertTriangle,
  Info,
  Ribbon,
  Scale,
  Stethoscope,
} from 'lucide-react';
import { ECV_ETIOLOGY_TABLE } from '../constants';

export function EtiologyPitfallsTab() {
  return (
    <div className="space-y-5">
      {/* 1. ECV 3-STATE CLASSIFICATION TABLE (Desktop table + Mobile stacked cards) */}
      <section className="rounded-2xl border border-slate-200 bg-white p-4 shadow-xs sm:p-5 dark:border-slate-800 dark:bg-[#111827]">
        <div className="mb-4 flex items-start gap-3 border-b border-slate-100 pb-3.5 dark:border-slate-800">
          <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-teal-100 text-teal-700 dark:bg-teal-950 dark:text-teal-400">
            <Stethoscope className="h-5 w-5" />
          </div>
          <div>
            <h2 className="text-base font-bold text-slate-900 dark:text-slate-50">
              Bảng tra nhanh nguyên nhân theo 3 trạng thái thể tích dịch (ECV)
            </h2>
            <p className="mt-0.5 text-xs text-slate-500 dark:text-slate-400">
              Đánh giá lâm sàng thể tích dịch ngoại bào là bước định hướng chọn dịch truyền cốt lõi (kèm lưu ý Ung thư học).
            </p>
          </div>
        </div>

        {/* Desktop Table */}
        <div className="hidden overflow-x-auto md:block">
          <table className="w-full border-collapse text-left text-xs">
            <thead>
              <tr className="border-b border-slate-200 bg-slate-50 text-[11px] font-bold tracking-wider text-slate-600 uppercase dark:border-slate-800 dark:bg-slate-900/70 dark:text-slate-400">
                <th className="w-40 rounded-tl-xl px-3.5 py-3">Thể tích dịch (ECV)</th>
                <th className="px-3.5 py-3">Dấu hiệu nhận biết nhanh</th>
                <th className="px-3.5 py-3">Nguyên nhân thường gặp</th>
                <th className="px-3.5 py-3">Lưu ý đặc thù Ung thư</th>
                <th className="rounded-tr-xl px-3.5 py-3">Hướng dịch ưu tiên</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
              {ECV_ETIOLOGY_TABLE.map((row) => (
                <tr
                  key={row.volumeStatus}
                  className="align-top transition hover:bg-slate-50/70 dark:hover:bg-slate-900/40"
                >
                  <td className="px-3.5 py-3.5">
                    <span
                      className={`inline-block rounded-lg border px-2.5 py-1 text-xs font-extrabold ${row.badgeClass}`}
                    >
                      {row.label}
                    </span>
                  </td>
                  <td className="px-3.5 py-3.5 leading-relaxed text-slate-700 dark:text-slate-300">
                    {row.clinicalSigns}
                  </td>
                  <td className="px-3.5 py-3.5 leading-relaxed text-slate-700 dark:text-slate-300">
                    {row.commonCauses}
                  </td>
                  <td className="px-3.5 py-3.5 leading-relaxed font-medium text-purple-900 dark:text-purple-200">
                    {row.oncologyNotes}
                  </td>
                  <td className="px-3.5 py-3.5 leading-relaxed font-semibold text-teal-800 dark:text-teal-300">
                    {row.fluidPriority}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Mobile Stacked Cards (< md, zero horizontal scroll at 390px) */}
        <div className="space-y-3 md:hidden">
          {ECV_ETIOLOGY_TABLE.map((row) => (
            <div
              key={row.volumeStatus}
              className="rounded-xl border border-slate-200 bg-slate-50/60 p-3.5 dark:border-slate-800 dark:bg-slate-900/50"
            >
              <span
                className={`inline-block rounded-lg border px-2.5 py-1 text-xs font-extrabold ${row.badgeClass}`}
              >
                {row.label}
              </span>
              <dl className="mt-2.5 space-y-2 text-xs">
                <div>
                  <dt className="font-bold text-slate-500 dark:text-slate-400">
                    Dấu hiệu nhận biết nhanh:
                  </dt>
                  <dd className="mt-0.5 text-slate-800 dark:text-slate-200">
                    {row.clinicalSigns}
                  </dd>
                </div>
                <div>
                  <dt className="font-bold text-slate-500 dark:text-slate-400">
                    Nguyên nhân thường gặp:
                  </dt>
                  <dd className="mt-0.5 text-slate-800 dark:text-slate-200">
                    {row.commonCauses}
                  </dd>
                </div>
                <div className="rounded-lg bg-purple-50/80 p-2 dark:bg-purple-950/35">
                  <dt className="font-bold text-purple-800 dark:text-purple-300">
                    Lưu ý đặc thù Ung thư:
                  </dt>
                  <dd className="mt-0.5 font-medium text-purple-950 dark:text-purple-100">
                    {row.oncologyNotes}
                  </dd>
                </div>
                <div className="rounded-lg bg-teal-50/80 p-2 dark:bg-teal-950/35">
                  <dt className="font-bold text-teal-800 dark:text-teal-300">
                    Hướng dịch ưu tiên:
                  </dt>
                  <dd className="mt-0.5 font-semibold text-teal-950 dark:text-teal-100">
                    {row.fluidPriority}
                  </dd>
                </div>
              </dl>
            </div>
          ))}
        </div>
      </section>

      {/* 2. TWO MAJOR ONCOLOGY PITFALLS */}
      <section className="space-y-3.5">
        <div className="flex items-center gap-2 px-1">
          <Ribbon className="h-5 w-5 text-red-600 dark:text-red-400" />
          <h2 className="text-base font-extrabold text-slate-900 dark:text-slate-50">
            2 Cạm Bẫy Lớn Trong Ung Thư Học (Cảnh Báo Lâm Sàng)
          </h2>
        </div>

        <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
          {/* Pitfall 1: Cisplatin RSWS vs SIADH */}
          <article className="rounded-2xl border-2 border-red-300 bg-red-50/50 p-4 shadow-xs sm:p-5 dark:border-red-800/80 dark:bg-red-950/25">
            <div className="flex items-start gap-3">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-red-100 text-red-700 dark:bg-red-950 dark:text-red-400">
                <AlertOctagon className="h-5 w-5" />
              </div>
              <div>
                <span className="inline-block rounded-full bg-red-600 px-2.5 py-0.5 text-[10px] font-extrabold tracking-wider text-white uppercase">
                  Cạm bẫy 1 · Nhầm lẫn gây nguy hiểm
                </span>
                <h3 className="mt-1 text-sm font-extrabold text-red-950 sm:text-base dark:text-red-100">
                  Mất muối qua thận do Cisplatin (RSWS) vs. SIADH
                </h3>
              </div>
            </div>

            <div className="mt-3.5 space-y-2.5 text-xs leading-relaxed text-slate-800 dark:text-slate-200">
              <p>
                <strong>Điểm dễ nhầm:</strong> Cả RSWS và SIADH đều có{' '}
                <strong className="num-tabular">Na⁺ niệu (U<sub>Na</sub>) cao</strong> và áp lực thẩm thấu niệu tăng.
              </p>

              <div className="grid grid-cols-2 gap-2 rounded-xl border border-red-200 bg-white/90 p-3 dark:border-red-900/60 dark:bg-slate-900/75">
                <div>
                  <span className="block text-[11px] font-extrabold text-red-700 uppercase dark:text-red-400">
                    RSWS (Cisplatin)
                  </span>
                  <ul className="mt-1 space-y-1 text-[11px]">
                    <li>• <strong>GIẢM thể tích</strong> (mất nước, đa niệu)</li>
                    <li>• Tụt HA tư thế, Hct/Ure tăng</li>
                    <li>• Acid uric có thể thấp/bt</li>
                  </ul>
                </div>
                <div className="border-l border-slate-200 pl-2.5 dark:border-slate-700">
                  <span className="block text-[11px] font-extrabold text-teal-700 uppercase dark:text-teal-400">
                    SIADH
                  </span>
                  <ul className="mt-1 space-y-1 text-[11px]">
                    <li>• <strong>ĐẲNG thể tích</strong></li>
                    <li>• Không mất nước, không phù</li>
                    <li>• Acid uric / Ure máu thường thấp</li>
                  </ul>
                </div>
              </div>

              <div className="rounded-xl border border-red-400 bg-red-100/80 p-3 font-semibold text-red-950 dark:border-red-700 dark:bg-red-950/70 dark:text-red-100">
                Xử trí bắt buộc: <strong>TUYỆT ĐỐI KHÔNG hạn chế dịch</strong> ở RSWS (sẽ làm tụt huyết áp, suy thận cấp và tụt Na⁺ nặng hơn) → Phải{' '}
                <strong>bù NaCl 0,9% + bổ sung muối NaCl tích cực</strong>!
              </div>
            </div>
          </article>

          {/* Pitfall 2: ICI Adrenal Insufficiency */}
          <article className="rounded-2xl border-2 border-amber-300 bg-amber-50/50 p-4 shadow-xs sm:p-5 dark:border-amber-800/80 dark:bg-amber-950/25">
            <div className="flex items-start gap-3">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-amber-200/80 text-amber-800 dark:bg-amber-950 dark:text-amber-400">
                <AlertTriangle className="h-5 w-5" />
              </div>
              <div>
                <span className="inline-block rounded-full bg-amber-600 px-2.5 py-0.5 text-[10px] font-extrabold tracking-wider text-white uppercase">
                  Cạm bẫy 2 · Bẫy vượt trần ODS sau điều trị
                </span>
                <h3 className="mt-1 text-sm font-extrabold text-amber-950 sm:text-base dark:text-amber-100">
                  Suy thượng thận do thuốc miễn dịch ICI (Ipilimumab / Anti-PD-1)
                </h3>
              </div>
            </div>

            <div className="mt-3.5 space-y-2.5 text-xs leading-relaxed text-slate-800 dark:text-slate-200">
              <p>
                Các thuốc ức chế điểm kiểm soát miễn dịch (đặc biệt <strong>ipilimumab</strong> gây{' '}
                <strong>viêm tuyến yên — hypophysitis</strong>) gây suy thượng thận thứ phát biểu hiện{' '}
                <strong>giống hệt SIADH</strong> (đẳng thể tích, U<sub>Na</sub> cao, thường không tăng K⁺ máu).
              </p>

              <div className="rounded-xl border border-amber-200 bg-white/90 p-3 dark:border-amber-900/60 dark:bg-slate-900/75">
                <p className="font-bold text-amber-900 dark:text-amber-200">
                  Nguyên tắc tầm soát bắt buộc:
                </p>
                <p className="mt-1 text-[11px] leading-relaxed">
                  Luôn định lượng <strong>Cortisol máu buổi sáng (8h)</strong> (± ACTH) trước khi chẩn đoán SIADH ở mọi bệnh nhân ung thư đang hoặc từng điều trị ICI.
                </p>
              </div>

              <div className="rounded-xl border border-red-400 bg-red-100/80 p-3 font-semibold text-red-950 dark:border-red-700 dark:bg-red-950/70 dark:text-red-100">
                Cảnh báo ODS: Ngay khi <strong>bù Hydrocortisone</strong>, ADH được ức chế đột ngột → gây{' '}
                <strong>thải nước tự do ồ ạt (aquaresis)</strong> làm Na⁺ tăng vọt! Bắt buộc theo dõi sát nước tiểu giờ &amp; Na⁺ máu mỗi 4–6h, sẵn sàng D5W / DDAVP để không vượt trần ODS.
              </div>
            </div>
          </article>
        </div>
      </section>

      {/* 3. QUICK CLINICAL PEARLS: SEVERITY THRESHOLDS & PSEUDOHYPONATREMIA */}
      <section className="grid grid-cols-1 gap-4 md:grid-cols-2">
        <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-xs dark:border-slate-800 dark:bg-[#111827]">
          <h3 className="flex items-center gap-2 text-sm font-bold text-slate-900 dark:text-slate-100">
            <Scale className="h-4 w-4 text-teal-600 dark:text-teal-400" />
            Ngưỡng chẩn đoán &amp; phân độ Hạ Na⁺ máu
          </h3>
          <ul className="num-tabular mt-2.5 space-y-1.5 text-xs text-slate-700 dark:text-slate-300">
            <li>• <strong>Hạ Na⁺ máu:</strong> &lt; 135 mmol/L</li>
            <li>• <strong>Nhẹ:</strong> 130–134 mmol/L · <strong>Trung bình:</strong> 125–129 mmol/L</li>
            <li>
              • <strong>Nặng:</strong> &lt; 125 mmol/L <em>(Bộ Y tế VN)</em> / &lt; 120 mmol/L{' '}
              <em>(Khuyến cáo Quốc tế)</em>
            </li>
            <li>
              • <strong>Rất nặng (Nguy cơ ODS cao):</strong> ≤ 105 mmol/L
            </li>
          </ul>
        </div>

        <div className="rounded-2xl border border-sky-200 bg-sky-50/50 p-4 shadow-xs dark:border-sky-900/60 dark:bg-sky-950/25">
          <h3 className="flex items-center gap-2 text-sm font-bold text-sky-950 dark:text-sky-100">
            <Info className="h-4 w-4 text-sky-600 dark:text-sky-400" />
            Loại trừ Hạ Na⁺ giả &amp; Tăng đường huyết
          </h3>
          <p className="mt-2 text-xs leading-relaxed text-slate-700 dark:text-slate-300">
            Luôn kiểm tra <strong>Glucose máu</strong> (hiệu chỉnh Katz ở Tab 1) và cảnh giác{' '}
            <strong>hạ Na⁺ giả (pseudohyponatremia)</strong> khi tăng protein máu nặng (như{' '}
            <strong>đa u tủy xương — Multiple Myeloma</strong>) hoặc tăng triglyceride máu nặng (áp lực thẩm thấu máu đo trực tiếp bình thường).
          </p>
        </div>
      </section>
    </div>
  );
}
