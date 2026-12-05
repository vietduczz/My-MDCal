import {
  Activity,
  Info,
  Ribbon,
  Stethoscope,
} from 'lucide-react';
import { HYPOALB_ETIOLOGY_TABLE } from '../constants';

export function EtiologyOncologyTab() {
  return (
    <div className="space-y-5">
      {/* 1. PHYSIOLOGY & SEVERITY GRADES */}
      <section className="rounded-2xl border border-slate-200 bg-white p-4 shadow-xs sm:p-5 dark:border-slate-800 dark:bg-[#111827]">
        <div className="mb-3.5 flex items-center gap-2.5 border-b border-slate-100 pb-3 dark:border-slate-800">
          <Activity className="h-5 w-5 text-teal-600 dark:text-teal-400" />
          <div>
            <h2 className="text-base font-bold text-slate-900 dark:text-slate-50">
              Sinh lý lâm sàng &amp; Phân độ Hạ Albumin máu
            </h2>
            <p className="num-tabular text-xs text-slate-500 dark:text-slate-400">
              Bình thường: 35–50 g/L (3,5–5,0 g/dL) · Tạo ~80% áp lực keo · t½ ~20 ngày · 40% lòng mạch / 60% ngoài lòng mạch.
            </p>
          </div>
        </div>

        <div className="mb-3.5 flex items-start gap-2.5 rounded-xl border border-sky-200 bg-sky-50/70 p-3 text-xs text-sky-950 dark:border-sky-900/70 dark:bg-sky-950/35 dark:text-sky-100">
          <Info className="mt-0.5 h-4 w-4 shrink-0 text-sky-600 dark:text-sky-400" />
          <p className="leading-relaxed">
            <strong>Nguyên tắc cốt lõi:</strong> Albumin là <strong>protein pha cấp âm tính (negative acute-phase reactant)</strong> — giảm nhanh trong viêm cấp, nhiễm khuẩn, ung thư tiến xa chủ yếu do tăng tính thấm mao mạch và ức chế tổng hợp bởi cytokine (<strong>IL-6, TNF-α</strong>),{' '}
            <strong>không đơn thuần phản ánh suy dinh dưỡng</strong>.
          </p>
        </div>

        <div className="num-tabular grid grid-cols-1 gap-2.5 sm:grid-cols-2 lg:grid-cols-4">
          {[
            {
              title: 'Nhẹ',
              range: '30 – 34,9 g/L',
              desc: 'Thường không triệu chứng; chủ yếu phản ánh bệnh nền hoặc phản ứng viêm.',
              cls: 'border-sky-200 bg-sky-50/50 dark:border-sky-900/60 dark:bg-sky-950/25',
            },
            {
              title: 'Trung bình',
              range: '25 – 29,9 g/L',
              desc: 'Giảm áp lực keo nhẹ; thường chưa có chỉ định truyền nếu không thuộc nhóm đặc hiệu.',
              cls: 'border-amber-200 bg-amber-50/50 dark:border-amber-900/60 dark:bg-amber-950/25',
            },
            {
              title: 'Nặng',
              range: '20 – 24,9 g/L',
              desc: 'Bắt đầu phù ngoại vi, tăng biến chứng hậu phẫu/nhiễm khuẩn và tăng phần thuốc tự do.',
              cls: 'border-rose-200 bg-rose-50/50 dark:border-rose-900/60 dark:bg-rose-950/25',
            },
            {
              title: 'Rất nặng',
              range: '< 20 g/L',
              desc: 'Phù toàn thân, tràn dịch đa màng, nguy cơ giảm thể tích lòng mạch hiệu dụng & kháng lợi tiểu.',
              cls: 'border-red-400 bg-red-50/70 dark:border-red-800 dark:bg-red-950/35',
            },
          ].map((b) => (
            <div key={b.title} className={`rounded-xl border p-3 text-xs ${b.cls}`}>
              <div className="flex items-center justify-between gap-1">
                <strong className="text-slate-900 dark:text-slate-100">{b.title}</strong>
                <span className="font-extrabold text-teal-800 dark:text-teal-300">
                  {b.range}
                </span>
              </div>
              <p className="mt-1.5 text-[11px] leading-relaxed text-slate-700 dark:text-slate-300">
                {b.desc}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* 2. 4 MECHANISM ETIOLOGY TABLE (Desktop Table + Mobile Stacked Cards) */}
      <section className="rounded-2xl border border-slate-200 bg-white p-4 shadow-xs sm:p-5 dark:border-slate-800 dark:bg-[#111827]">
        <div className="mb-4 flex items-start gap-3 border-b border-slate-100 pb-3.5 dark:border-slate-800">
          <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-teal-100 text-teal-700 dark:bg-teal-950 dark:text-teal-400">
            <Stethoscope className="h-5 w-5" />
          </div>
          <div>
            <h2 className="text-base font-bold text-slate-900 dark:text-slate-50">
              4 Nhóm cơ chế nguyên nhân Hạ Albumin máu (Kèm đặc thù Ung thư)
            </h2>
          </div>
        </div>

        {/* Desktop Table */}
        <div className="hidden overflow-x-auto md:block">
          <table className="w-full border-collapse text-left text-xs">
            <thead>
              <tr className="border-b border-slate-200 bg-slate-50 text-[11px] font-bold tracking-wider text-slate-600 uppercase dark:border-slate-800 dark:bg-slate-900/70 dark:text-slate-400">
                <th className="w-48 rounded-tl-xl px-3.5 py-3">Nhóm cơ chế</th>
                <th className="px-3.5 py-3">Nguyên nhân thường gặp (Nội khoa)</th>
                <th className="rounded-tr-xl px-3.5 py-3">Lưu ý đặc thù bệnh nhân Ung thư</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
              {HYPOALB_ETIOLOGY_TABLE.map((row) => (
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

        {/* Mobile Stacked Cards */}
        <div className="space-y-3 md:hidden">
          {HYPOALB_ETIOLOGY_TABLE.map((row) => (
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
              </dl>
            </div>
          ))}
        </div>
      </section>

      {/* 3. ONCOLOGY NUTRITION & MALIGNANT ASCITES SPOTLIGHT */}
      <section className="rounded-2xl border-2 border-purple-200 bg-purple-50/50 p-4 shadow-xs sm:p-5 dark:border-purple-900/70 dark:bg-purple-950/25">
        <div className="flex items-center gap-2 border-b border-purple-200/70 pb-3 dark:border-purple-900/50">
          <Ribbon className="h-5 w-5 text-purple-700 dark:text-purple-400" />
          <h2 className="text-base font-extrabold text-purple-950 dark:text-purple-100">
            Thực hành Hạ Albumin máu trong Ung thư học
          </h2>
        </div>
        <div className="mt-3 grid grid-cols-1 gap-3 md:grid-cols-2 text-xs leading-relaxed text-slate-800 dark:text-slate-200">
          <div className="rounded-xl border border-purple-200 bg-white/90 p-3.5 dark:border-purple-900/60 dark:bg-slate-900/75">
            <strong className="text-purple-900 dark:text-purple-300">
              Suy kiệt ung thư &amp; Chỉ định bù khi Albumin &lt; 25 g/L:
            </strong>
            <p className="num-tabular mt-1.5">
              Truyền Albumin không thay thế được dinh dưỡng. Trọng tâm nền tảng là kiểm soát u + can thiệp dinh dưỡng sớm: <strong>đạm 1,2–1,5 g/kg/ngày</strong>, <strong>năng lượng 25–30 kcal/kg/ngày</strong>. Trong thực hành lâm sàng tại VN, khi <strong>Albumin máu &lt; 25 g/L</strong> ở BN Ung thư, có thể chỉ định truyền bù theo <strong>Công thức 2</strong> (đích 25 g/L) chia liều hợp lý và đánh giá lại sau 24–48 giờ.
            </p>
          </div>
          <div className="rounded-xl border border-purple-200 bg-white/90 p-3.5 dark:border-purple-900/60 dark:bg-slate-900/75">
            <strong className="text-purple-900 dark:text-purple-300">
              Cổ trướng ác tính chọc tháo lượng lớn:
            </strong>
            <p className="mt-1.5">
              Khác với xơ gan tăng áp lực cửa, cổ trướng ác tính thuần túy chưa có bằng chứng lợi ích bù Albumin thường quy sau chọc tháo — chỉ cân nhắc cá thể hóa nếu tụt huyết áp, suy thận cấp hoặc có tăng áp lực cửa kèm theo (di căn gan lan tỏa).
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}
