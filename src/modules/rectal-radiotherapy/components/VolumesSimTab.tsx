import {
  AlertTriangle,
  CheckCircle2,
  Layers,
  ScanLine,
  Target,
} from 'lucide-react';
import {
  OAR_TG263_GROUPS,
  SIMULATION_IGRT_STEPS,
  TARGET_VOLUME_TABLE,
} from '../constants';

function getStepPalette(color: string) {
  switch (color) {
    case 'amber':
      return {
        border: 'border-amber-200 dark:border-amber-500/35',
        bg: 'bg-amber-50/60 dark:bg-amber-950/25',
        num: 'bg-amber-600 text-white dark:bg-amber-400 dark:text-slate-950',
        badge:
          'bg-amber-100 text-amber-900 dark:bg-amber-500/20 dark:text-amber-200',
      };
    case 'teal':
      return {
        border: 'border-teal-200 dark:border-teal-500/35',
        bg: 'bg-teal-50/60 dark:bg-teal-950/25',
        num: 'bg-teal-600 text-white dark:bg-teal-400 dark:text-slate-950',
        badge:
          'bg-teal-100 text-teal-900 dark:bg-teal-500/20 dark:text-teal-200',
      };
    case 'indigo':
      return {
        border: 'border-indigo-200 dark:border-indigo-500/35',
        bg: 'bg-indigo-50/60 dark:bg-indigo-950/25',
        num: 'bg-indigo-600 text-white dark:bg-indigo-400 dark:text-slate-950',
        badge:
          'bg-indigo-100 text-indigo-900 dark:bg-indigo-500/20 dark:text-indigo-200',
      };
    case 'rose':
      return {
        border: 'border-rose-200 dark:border-rose-500/35',
        bg: 'bg-rose-50/60 dark:bg-rose-950/25',
        num: 'bg-rose-600 text-white dark:bg-rose-500 dark:text-white',
        badge:
          'bg-rose-100 text-rose-900 dark:bg-rose-500/20 dark:text-rose-200',
      };
    case 'sky':
    default:
      return {
        border: 'border-sky-200 dark:border-sky-500/35',
        bg: 'bg-sky-50/60 dark:bg-sky-950/25',
        num: 'bg-sky-600 text-white dark:bg-sky-400 dark:text-slate-950',
        badge:
          'bg-sky-100 text-sky-900 dark:bg-sky-500/20 dark:text-sky-200',
      };
  }
}

export function VolumesSimTab() {
  return (
    <div className="space-y-4">
      {/* SECTION 4: PATIENT PREP, IMMOBILIZATION, CT SIM & IGRT */}
      <section className="rounded-2xl border border-slate-200 bg-white p-4 shadow-xs sm:p-5 dark:border-slate-800 dark:bg-[#111827]">
        <div className="flex items-center gap-2 border-b border-slate-100 pb-3 dark:border-slate-800">
          <ScanLine className="h-4 w-4 text-amber-600 dark:text-amber-400" />
          <div>
            <h2 className="text-sm font-extrabold text-slate-900 sm:text-base dark:text-white">
              Chuẩn bị Bệnh nhân, Bất động, Chụp CT Mô phỏng &amp; IGRT (ESTRO 2026 &amp; SFRO 2025)
            </h2>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              5 chốt quy trình bắt buộc để tái lập giải phẫu chính xác và hạn chế tối đa di động ruột non / trực tràng.
            </p>
          </div>
        </div>

        <div className="mt-4 grid grid-cols-1 gap-3 lg:grid-cols-2">
          {SIMULATION_IGRT_STEPS.map((s) => {
            const p = getStepPalette(s.color);
            return (
              <div
                key={s.step}
                className={`rounded-xl border p-3.5 ${p.border} ${p.bg} ${
                  s.step === '5' ? 'lg:col-span-2' : ''
                }`}
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="flex items-center gap-2">
                    <span
                      className={`num-tabular flex h-6 w-6 shrink-0 items-center justify-center rounded-lg text-xs font-black ${p.num}`}
                    >
                      {s.step}
                    </span>
                    <h3 className="text-xs font-extrabold text-slate-900 sm:text-sm dark:text-white">
                      {s.title}
                    </h3>
                  </div>
                  <span
                    className={`rounded-md px-2 py-0.5 text-[10.5px] font-extrabold ${p.badge}`}
                  >
                    {s.badge}
                  </span>
                </div>
                <ul className="mt-2.5 space-y-1.5 text-xs leading-relaxed text-slate-800 dark:text-slate-200">
                  {s.points.map((pt) => (
                    <li key={pt} className="flex items-start gap-2">
                      <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-slate-500 dark:text-slate-400" />
                      <span>{pt}</span>
                    </li>
                  ))}
                </ul>
              </div>
            );
          })}
        </div>
      </section>

      {/* SECTION 5.1: TARGET VOLUMES (GTV, CTV, PTV) */}
      <section className="rounded-2xl border border-slate-200 bg-white p-4 shadow-xs sm:p-5 dark:border-slate-800 dark:bg-[#111827]">
        <div className="flex items-center gap-2 border-b border-slate-100 pb-3 dark:border-slate-800">
          <Target className="h-4 w-4 text-amber-600 dark:text-amber-400" />
          <div>
            <h2 className="text-sm font-extrabold text-slate-900 sm:text-base dark:text-white">
              Xác định Thể tích bia (GTV, CTV, PTV) — SFRO 2025, RTOG &amp; Stanford
            </h2>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              Đối chiếu trực tiếp ranh giới vẽ thể tích giữa bối cảnh Tiền phẫu (Preoperative) và Hậu phẫu (Postoperative).
            </p>
          </div>
        </div>

        {/* Core TNT Rule Callout */}
        <div className="mt-3.5 flex items-start gap-2.5 rounded-xl border-2 border-amber-400 bg-amber-50 p-3 text-amber-950 dark:border-amber-500/70 dark:bg-amber-950/45 dark:text-amber-100">
          <AlertTriangle className="mt-0.5 h-5 w-5 shrink-0 text-amber-600 dark:text-amber-400" />
          <p className="text-xs leading-relaxed">
            <strong className="font-extrabold uppercase">
              Quy tắc cốt lõi cho TNT (VD: PRODIGE 23):
            </strong>{' '}
            Khi bệnh nhân đã hóa trị dẫn đầu trước xạ trị,{' '}
            <strong>
              PHẢI vẽ GTV/CTV và vùng tăng liều dựa trên thể tích u &amp; hạch TRƯỚC HÓA TRỊ
            </strong>{' '}
            (kể cả khi đáp ứng hoàn toàn trên MRI sau hóa trị).
          </p>
        </div>

        {/* Target Volume Table */}
        <div className="mt-3.5 overflow-x-auto rounded-xl border border-slate-200 dark:border-slate-800">
          <table className="w-full min-w-[700px] border-collapse text-left text-xs">
            <thead>
              <tr className="border-b border-slate-200 bg-slate-100/90 text-[11px] font-extrabold text-slate-700 uppercase dark:border-slate-800 dark:bg-slate-900 dark:text-slate-300">
                <th className="w-44 px-3.5 py-2.5">Thể tích</th>
                <th className="bg-sky-100/60 px-3.5 py-2.5 text-sky-950 dark:bg-sky-500/15 dark:text-sky-200">
                  Tiền phẫu (Preoperative)
                </th>
                <th className="bg-purple-100/60 px-3.5 py-2.5 text-purple-950 dark:bg-purple-500/15 dark:text-purple-200">
                  Hậu phẫu (Postoperative)
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200/80 dark:divide-slate-800">
              {TARGET_VOLUME_TABLE.map((row, idx) => (
                <tr
                  key={row.volume}
                  className={
                    idx % 2 === 0
                      ? 'bg-white dark:bg-[#111827]'
                      : 'bg-slate-50/70 dark:bg-slate-900/40'
                  }
                >
                  <td className="px-3.5 py-3 align-top">
                    <span className="block font-extrabold text-slate-900 dark:text-white">
                      {row.volume}
                    </span>
                    <span className="mt-0.5 block text-[11px] text-slate-500 dark:text-slate-400">
                      {row.subtitle}
                    </span>
                  </td>
                  <td className="px-3.5 py-3 align-top leading-relaxed whitespace-pre-line text-slate-800 dark:text-slate-200">
                    {row.preop}
                  </td>
                  <td className="px-3.5 py-3 align-top leading-relaxed whitespace-pre-line text-slate-800 dark:text-slate-200">
                    {row.postop}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* SECTION 5.2: AAPM TG-263 OAR NOMENCLATURE */}
      <section className="rounded-2xl border border-slate-200 bg-white p-4 shadow-xs sm:p-5 dark:border-slate-800 dark:bg-[#111827]">
        <div className="flex items-center gap-2 border-b border-slate-100 pb-3 dark:border-slate-800">
          <Layers className="h-4 w-4 text-teal-600 dark:text-teal-400" />
          <div>
            <h2 className="text-sm font-extrabold text-slate-900 sm:text-base dark:text-white">
              Danh mục Cơ quan lành (OAR) chuẩn AAPM TG-263 (ESTRO 2026)
            </h2>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              Đặt tên chuẩn hóa giúp đồng bộ phần mềm lập kế hoạch (TPS) và kiểm tra ràng buộc liều tự động.
            </p>
          </div>
        </div>

        <div className="mt-4 grid grid-cols-1 gap-3 lg:grid-cols-3">
          {OAR_TG263_GROUPS.map((group) => {
            const palette =
              group.color === 'red'
                ? {
                    card: 'border-red-200 bg-red-50/50 dark:border-red-500/35 dark:bg-red-950/25',
                    header:
                      'bg-red-600 text-white dark:bg-red-500 dark:text-white',
                    code: 'bg-red-100 text-red-900 dark:bg-red-500/20 dark:text-red-200',
                  }
                : group.color === 'amber'
                  ? {
                      card: 'border-amber-200 bg-amber-50/50 dark:border-amber-500/35 dark:bg-amber-950/25',
                      header:
                        'bg-amber-600 text-white dark:bg-amber-400 dark:text-slate-950',
                      code: 'bg-amber-100 text-amber-900 dark:bg-amber-500/20 dark:text-amber-200',
                    }
                  : {
                      card: 'border-indigo-200 bg-indigo-50/50 dark:border-indigo-500/35 dark:bg-indigo-950/25',
                      header:
                        'bg-indigo-600 text-white dark:bg-indigo-400 dark:text-slate-950',
                      code: 'bg-indigo-100 text-indigo-900 dark:bg-indigo-500/20 dark:text-indigo-200',
                    };

            return (
              <div
                key={group.tier}
                className={`rounded-xl border p-3.5 ${palette.card}`}
              >
                <span
                  className={`inline-block rounded-lg px-2.5 py-1 text-[11px] font-extrabold ${palette.header}`}
                >
                  {group.tier}
                </span>
                <div className="mt-3 space-y-2.5">
                  {group.items.map((item) => (
                    <div
                      key={item.code}
                      className="rounded-lg bg-white/90 p-2.5 ring-1 ring-slate-200/75 dark:bg-slate-900/75 dark:ring-slate-800"
                    >
                      <code
                        className={`inline-block rounded px-1.5 py-0.5 font-mono text-[11px] font-bold ${palette.code}`}
                      >
                        {item.code}
                      </code>
                      <p className="mt-1 text-xs leading-relaxed text-slate-700 dark:text-slate-300">
                        {item.detail}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      </section>
    </div>
  );
}
