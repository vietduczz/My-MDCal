import {
  AlertOctagon,
  AlertTriangle,
  Droplets,
  Ribbon,
  Stethoscope,
} from 'lucide-react';
import { HYPERNA_ETIOLOGY_TABLE } from '../constants';

export function EtiologyOncologyTab() {
  return (
    <div className="space-y-5">
      {/* 1. 3-STATE ECV ETIOLOGY TABLE (Desktop Table + Mobile Stacked Cards) */}
      <section className="rounded-2xl border border-slate-200 bg-white p-4 shadow-xs sm:p-5 dark:border-slate-800 dark:bg-[#111827]">
        <div className="mb-4 flex items-start gap-3 border-b border-slate-100 pb-3.5 dark:border-slate-800">
          <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-teal-100 text-teal-700 dark:bg-teal-950 dark:text-teal-400">
            <Stethoscope className="h-5 w-5" />
          </div>
          <div>
            <h2 className="text-base font-bold text-slate-900 dark:text-slate-50">
              Bảng tra nhanh nguyên nhân Tăng Natri máu theo thể tích dịch (ECV)
            </h2>
            <p className="mt-0.5 text-xs text-slate-500 dark:text-slate-400">
              Đánh giá đúng trạng thái thể tích dịch giúp chọn dịch truyền tối ưu và phát hiện nguyên nhân ung thư học đặc thù.
            </p>
          </div>
        </div>

        {/* Desktop Table */}
        <div className="hidden overflow-x-auto md:block">
          <table className="w-full border-collapse text-left text-xs">
            <thead>
              <tr className="border-b border-slate-200 bg-slate-50 text-[11px] font-bold tracking-wider text-slate-600 uppercase dark:border-slate-800 dark:bg-slate-900/70 dark:text-slate-400">
                <th className="w-44 rounded-tl-xl px-3.5 py-3">Thể tích dịch (ECV)</th>
                <th className="px-3.5 py-3">Dấu hiệu nhận biết nhanh</th>
                <th className="px-3.5 py-3">Nguyên nhân thường gặp (BYT &amp; QT)</th>
                <th className="rounded-tr-xl px-3.5 py-3">Lưu ý đặc thù bệnh nhân Ung thư</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
              {HYPERNA_ETIOLOGY_TABLE.map((row) => (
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
                    <span className="mt-1 block text-[10px] text-slate-500 dark:text-slate-400">
                      {row.subtitle}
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
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Mobile Stacked Cards (< md, zero overflow at 390px) */}
        <div className="space-y-3 md:hidden">
          {HYPERNA_ETIOLOGY_TABLE.map((row) => (
            <div
              key={row.volumeStatus}
              className="rounded-xl border border-slate-200 bg-slate-50/60 p-3.5 dark:border-slate-800 dark:bg-slate-900/50"
            >
              <div className="flex flex-wrap items-center gap-2">
                <span
                  className={`inline-block rounded-lg border px-2.5 py-1 text-xs font-extrabold ${row.badgeClass}`}
                >
                  {row.label}
                </span>
                <span className="text-[11px] font-medium text-slate-500 dark:text-slate-400">
                  {row.subtitle}
                </span>
              </div>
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
                    {row.autoFluidSummary}
                  </dd>
                </div>
              </dl>
            </div>
          ))}
        </div>
      </section>

      {/* 2. ONCOLOGY SPOTLIGHT PITFALLS */}
      <section className="space-y-3.5">
        <div className="flex items-center gap-2 px-1">
          <Ribbon className="h-5 w-5 text-red-600 dark:text-red-400" />
          <h2 className="text-base font-extrabold text-slate-900 dark:text-slate-50">
            3 Điểm Lưu Ý Đặc Thù Tăng Natri Máu Ở Bệnh Nhân Ung Thư
          </h2>
        </div>

        <div className="grid grid-cols-1 gap-4 lg:grid-cols-3">
          {/* Card 1: Oncology AVP-R */}
          <article className="rounded-2xl border-2 border-amber-300 bg-amber-50/50 p-4 shadow-xs dark:border-amber-800/80 dark:bg-amber-950/25">
            <div className="flex items-start gap-2.5">
              <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-amber-200/80 text-amber-800 dark:bg-amber-950 dark:text-amber-400">
                <AlertTriangle className="h-5 w-5" />
              </div>
              <div>
                <span className="inline-block rounded-full bg-amber-600 px-2 py-0.5 text-[10px] font-extrabold text-white uppercase">
                  ALERT 4 · Đái tháo nhạt do thận
                </span>
                <h3 className="mt-1 text-sm font-extrabold text-amber-950 dark:text-amber-100">
                  AVP-R do Tăng Calci máu ác tính &amp; Hóa chất
                </h3>
              </div>
            </div>
            <p className="mt-3 text-xs leading-relaxed text-slate-800 dark:text-slate-200">
              Khi bệnh nhân ung thư có <strong>đa niệu loãng kèm tăng Na⁺ máu</strong>, phải kiểm tra ngay{' '}
              <strong>Calci máu hiệu chỉnh</strong> (tăng Ca²⁺ ác tính), <strong>Kali máu</strong> (hạ K⁺ nặng) và các thuốc độc ống thận:{' '}
              <strong>Cisplatin, Ifosfamide, Amphotericin B, Foscarnet</strong>.
            </p>
          </article>

          {/* Card 2: Oncology AVP-D */}
          <article className="rounded-2xl border-2 border-purple-300 bg-purple-50/50 p-4 shadow-xs dark:border-purple-800/80 dark:bg-purple-950/25">
            <div className="flex items-start gap-2.5">
              <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-purple-200/80 text-purple-800 dark:bg-purple-950 dark:text-purple-400">
                <Droplets className="h-5 w-5" />
              </div>
              <div>
                <span className="inline-block rounded-full bg-purple-700 px-2 py-0.5 text-[10px] font-extrabold text-white uppercase">
                  Đái tháo nhạt trung ương
                </span>
                <h3 className="mt-1 text-sm font-extrabold text-purple-950 dark:text-purple-100">
                  AVP-D do Di căn tuyến yên / U não / AML
                </h3>
              </div>
            </div>
            <p className="mt-3 text-xs leading-relaxed text-slate-800 dark:text-slate-200">
              Gặp ở di căn tuyến yên / vùng dưới đồi (ung thư vú, phổi), u não, sau xạ trị sọ não hoặc bạch cầu cấp (AML). Phối hợp{' '}
              <strong>Desmopressin (Minirin / DDAVP)</strong> kèm bù nước tự do và kiểm soát chặt tốc độ giảm Na⁺.
            </p>
          </article>

          {/* Card 3: Corticoid, Mucositis, ICU NaCl 0.9% */}
          <article className="rounded-2xl border-2 border-red-300 bg-red-50/50 p-4 shadow-xs dark:border-red-800/80 dark:bg-red-950/25">
            <div className="flex items-start gap-2.5">
              <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-red-100 text-red-700 dark:bg-red-950 dark:text-red-400">
                <AlertOctagon className="h-5 w-5" />
              </div>
              <div>
                <span className="inline-block rounded-full bg-red-600 px-2 py-0.5 text-[10px] font-extrabold text-white uppercase">
                  Bẫy thường gặp nội trú / ICU
                </span>
                <h3 className="mt-1 text-sm font-extrabold text-red-950 dark:text-red-100">
                  Corticoid, Viêm niêm mạc &amp; Truyền NaCl 0,9% kéo dài
                </h3>
              </div>
            </div>
            <p className="mt-3 text-xs leading-relaxed text-slate-800 dark:text-slate-200">
              Viêm niêm mạc miệng, khó nuốt, mê sảng làm bệnh nhân mất khả năng uống nước; <strong>corticoid liều cao</strong> gây lợi niệu thẩm thấu do tăng đường huyết; truyền <strong>NaCl 0,9%</strong> kéo dài không kèm nước tự do dễ gây tăng Na⁺ tăng thể tích tại ICU.
            </p>
          </article>
        </div>
      </section>
    </div>
  );
}
