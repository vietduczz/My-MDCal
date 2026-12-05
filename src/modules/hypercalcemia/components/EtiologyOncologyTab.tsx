import {
  AlertTriangle,
  Info,
  Microscope,
  Ribbon,
  Stethoscope,
} from 'lucide-react';
import { HCM_MECHANISMS_TABLE } from '../constants';

export function EtiologyOncologyTab() {
  return (
    <div className="space-y-5">
      {/* 1. OVERVIEW: PHPT vs HCM */}
      <section className="rounded-2xl border border-purple-200 bg-purple-50/50 p-4 shadow-xs sm:p-5 dark:border-purple-900/70 dark:bg-purple-950/25">
        <div className="flex items-start gap-3">
          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-purple-200/80 text-purple-800 dark:bg-purple-950 dark:text-purple-300">
            <Ribbon className="h-5 w-5" />
          </div>
          <div className="space-y-1.5 text-xs leading-relaxed text-slate-800 dark:text-slate-200">
            <h2 className="text-base font-extrabold text-purple-950 dark:text-purple-100">
              Hai nguyên nhân hàng đầu: Cường cận giáp (PHPT) vs. Bệnh lý ác tính (HCM)
            </h2>
            <p>
              • <strong>Cường cận giáp nguyên phát (PHPT):</strong> PTH tăng hoặc bình thường không phù hợp (không bị ức chế).
              <br />• <strong>Tăng Calci máu ác tính (HCM):</strong> <strong>PTH bị ức chế / thấp</strong>. Gặp ở{' '}
              <strong className="num-tabular">20–30%</strong> bệnh nhân ung thư giai đoạn tiến xa (tử vong trong 30 ngày{' '}
              <strong className="num-tabular">~50%</strong>); hay gặp nhất ở{' '}
              <strong>Đa u tủy xương, Phổi, Vú, Thận, Ung thư biểu mô tế bào vảy (đầu cổ, thực quản, cổ tử cung) và U lympho</strong>.
            </p>
          </div>
        </div>
      </section>

      {/* 2. 4 ONCOLOGY MECHANISMS TABLE (Desktop Table + Mobile Stacked Cards) */}
      <section className="rounded-2xl border border-slate-200 bg-white p-4 shadow-xs sm:p-5 dark:border-slate-800 dark:bg-[#111827]">
        <div className="mb-4 flex items-start gap-3 border-b border-slate-100 pb-3.5 dark:border-slate-800">
          <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-teal-100 text-teal-700 dark:bg-teal-950 dark:text-teal-400">
            <Stethoscope className="h-5 w-5" />
          </div>
          <div>
            <h2 className="text-base font-bold text-slate-900 dark:text-slate-50">
              4 Cơ chế Tăng Calci máu trong Ung thư học (HCM)
            </h2>
            <p className="mt-0.5 text-xs text-slate-500 dark:text-slate-400">
              Định hướng nhanh qua PTH, PTHrP, Phospho và 1,25(OH)₂D để quyết định thêm Glucocorticoid hay Cinacalcet.
            </p>
          </div>
        </div>

        {/* Desktop Table */}
        <div className="hidden overflow-x-auto md:block">
          <table className="w-full border-collapse text-left text-xs">
            <thead>
              <tr className="border-b border-slate-200 bg-slate-50 text-[11px] font-bold tracking-wider text-slate-600 uppercase dark:border-slate-800 dark:bg-slate-900/70 dark:text-slate-400">
                <th className="w-48 rounded-tl-xl px-3 py-3">Cơ chế (Tỷ lệ)</th>
                <th className="px-3 py-3">Loại u / Bệnh cảnh điển hình</th>
                <th className="px-3 py-3">Đặc điểm xét nghiệm nhanh</th>
                <th className="rounded-tr-xl px-3 py-3">Hướng xử trí đặc hiệu</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
              {HCM_MECHANISMS_TABLE.map((row) => (
                <tr
                  key={row.mechanism}
                  className="align-top transition hover:bg-slate-50/70 dark:hover:bg-slate-900/40"
                >
                  <td className="px-3 py-3.5">
                    <span
                      className={`inline-block rounded-lg border px-2 py-1 text-xs font-extrabold ${row.badgeClass}`}
                    >
                      {row.mechanism}
                    </span>
                    <span className="num-tabular mt-1 block text-[11px] font-extrabold text-slate-500 dark:text-slate-400">
                      Tỷ lệ: {row.proportion}
                    </span>
                  </td>
                  <td className="px-3 py-3.5 leading-relaxed text-slate-700 dark:text-slate-300">
                    {row.tumors}
                  </td>
                  <td className="px-3 py-3.5 leading-relaxed font-medium text-slate-800 dark:text-slate-200">
                    {row.labs}
                  </td>
                  <td className="px-3 py-3.5 leading-relaxed font-semibold text-teal-800 dark:text-teal-300">
                    {row.specificTreatment}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Mobile Stacked Cards (< md) */}
        <div className="space-y-3 md:hidden">
          {HCM_MECHANISMS_TABLE.map((row) => (
            <div
              key={row.mechanism}
              className="rounded-xl border border-slate-200 bg-slate-50/60 p-3.5 dark:border-slate-800 dark:bg-slate-900/50"
            >
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span
                  className={`inline-block rounded-lg border px-2.5 py-1 text-xs font-extrabold ${row.badgeClass}`}
                >
                  {row.mechanism}
                </span>
                <span className="num-tabular rounded-md bg-slate-200/80 px-2 py-0.5 text-[11px] font-extrabold text-slate-700 dark:bg-slate-800 dark:text-slate-300">
                  {row.proportion}
                </span>
              </div>
              <dl className="mt-2.5 space-y-2 text-xs">
                <div>
                  <dt className="font-bold text-slate-500 dark:text-slate-400">
                    Bệnh cảnh điển hình:
                  </dt>
                  <dd className="mt-0.5 text-slate-800 dark:text-slate-200">
                    {row.tumors}
                  </dd>
                </div>
                <div>
                  <dt className="font-bold text-slate-500 dark:text-slate-400">
                    Xét nghiệm nhanh:
                  </dt>
                  <dd className="mt-0.5 font-medium text-slate-800 dark:text-slate-200">
                    {row.labs}
                  </dd>
                </div>
                <div className="rounded-lg bg-teal-50/80 p-2 dark:bg-teal-950/35">
                  <dt className="font-bold text-teal-800 dark:text-teal-300">
                    Xử trí đặc hiệu:
                  </dt>
                  <dd className="mt-0.5 font-semibold text-teal-950 dark:text-teal-100">
                    {row.specificTreatment}
                  </dd>
                </div>
              </dl>
            </div>
          ))}
        </div>
      </section>

      {/* 3. MULTIPLE MYELOMA & ACIDOSIS DIAGNOSTIC PEARLS */}
      <section className="grid grid-cols-1 gap-4 md:grid-cols-2">
        <div className="rounded-2xl border-2 border-amber-300 bg-amber-50/50 p-4 shadow-xs dark:border-amber-800/80 dark:bg-amber-950/25">
          <h3 className="flex items-center gap-2 text-sm font-extrabold text-amber-950 dark:text-amber-100">
            <Microscope className="h-4.5 w-4.5 text-amber-700 dark:text-amber-400" />
            Cạm bẫy Đa u tủy xương: Ưu tiên Ca²⁺ ion hóa
          </h3>
          <p className="mt-2 text-xs leading-relaxed text-slate-800 dark:text-slate-200">
            Paraprotein (protein đơn dòng) tăng cao trong <strong>Đa u tủy xương</strong> có thể gắn Calci tạo hiện tượng{' '}
            <strong>tăng Calci toàn phần giả tạo (pseudohypercalcemia)</strong> dù bệnh nhân không triệu chứng. Luôn kiểm tra{' '}
            <strong>Ca²⁺ ion hóa</strong> để xác nhận trước khi điều trị tích cực.
          </p>
        </div>

        <div className="rounded-2xl border border-sky-200 bg-sky-50/50 p-4 shadow-xs dark:border-sky-900/60 dark:bg-sky-950/25">
          <h3 className="flex items-center gap-2 text-sm font-bold text-sky-950 dark:text-sky-100">
            <Info className="h-4.5 w-4.5 text-sky-600 dark:text-sky-400" />
            Ảnh hưởng của Toan máu &amp; Liên hệ Đái tháo nhạt do thận
          </h3>
          <p className="mt-2 text-xs leading-relaxed text-slate-700 dark:text-slate-300">
            • <strong>Toan máu</strong> làm giảm gắn Calci vào Albumin → tăng tỷ lệ <strong>Ca²⁺ ion hóa</strong> có hoạt tính sinh học.
            <br />• Tăng Calci máu nặng gây <strong>đái tháo nhạt do thận (AVP-R)</strong> làm mất nước tự do mạnh và dẫn tới{' '}
            <strong className="inline-flex items-center gap-0.5 text-amber-700 dark:text-amber-400">
              <AlertTriangle className="h-3 w-3" /> Tăng Natri máu đi kèm
            </strong>
            .
          </p>
        </div>
      </section>
    </div>
  );
}
