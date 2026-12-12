import { useMemo, useState } from 'react';
import {
  CheckCircle2,
  ClipboardCheck,
  Search,
  ShieldAlert,
  SlidersHorizontal,
} from 'lucide-react';
import { formatViNumber, normalizeSearchText } from '../../../utils/format';
import { DRUG_CLASS_SAFETY_TABLE } from '../data/diagnoses15';
import { ANTIBIOTIC_DRUGS_24 } from '../data/drugs24';
import type { AntibioticGroupId } from '../types';
import {
  getDrugGroupChipClass,
  getDrugGroupLeftBorder,
  renderHighlightedAdrText,
  renderRenalCellText,
} from '../utils/uiHelpers';

interface RenalAdrStewardshipTabProps {
  patientCrCl: number | null;
  patientCrClBand: 'gt50' | '30to50' | '10to29' | 'lt10_hd' | null;
}

const GROUP_IDS_ORDER: AntibioticGroupId[] = [
  'penicillin_bli',
  'cephalosporin',
  'carbapenem',
  'fluoroquinolone',
  'aminoglycoside',
  'glycopeptide',
  'macrolide',
  'nitroimidazole',
  'fosfomycin',
  'sulfonamide',
];

export function RenalAdrStewardshipTab({
  patientCrCl,
  patientCrClBand,
}: RenalAdrStewardshipTabProps) {
  const [search, setSearch] = useState('');
  const [switchChecks, setSwitchChecks] = useState({
    afebrileStable: false,
    giAbsorptionOk: false,
    notDeepIvOnly: false,
    cultureReviewed: false,
  });

  const filteredDrugs = useMemo(() => {
    const q = normalizeSearchText(search);
    if (!q) return ANTIBIOTIC_DRUGS_24;
    return ANTIBIOTIC_DRUGS_24.filter((d) =>
      normalizeSearchText(`${d.name} ${d.groupLabel} ${d.hepaticDosing}`).includes(q)
    );
  }, [search]);

  const allSwitchReady =
    switchChecks.afebrileStable &&
    switchChecks.giAbsorptionOk &&
    switchChecks.notDeepIvOnly &&
    switchChecks.cultureReviewed;

  const colCellHighlight = (band: 'gt50' | '30to50' | '10to29' | 'lt10_hd') => {
    if (patientCrClBand === band) {
      return 'bg-teal-100/75 ring-1 ring-inset ring-teal-500/40 font-semibold text-slate-950 dark:bg-teal-950/60 dark:text-white';
    }
    switch (band) {
      case 'gt50':
        return 'bg-emerald-50/25 dark:bg-emerald-950/10';
      case '30to50':
        return 'bg-sky-50/25 dark:bg-sky-950/10';
      case '10to29':
        return 'bg-amber-50/35 dark:bg-amber-950/15';
      case 'lt10_hd':
        return 'bg-rose-50/35 dark:bg-rose-950/15';
    }
  };

  return (
    <div className="space-y-5">
      {/* 1. COLORFUL 24-DRUG RENAL & HEPATIC DOSING TABLE (Section 5) */}
      <section className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm sm:p-5 dark:border-slate-800 dark:bg-[#111827]">
        <div className="mb-3 flex flex-wrap items-center justify-between gap-2 border-b border-slate-100 pb-3 dark:border-slate-800">
          <div className="flex items-center gap-2.5">
            <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-teal-600 to-sky-600 text-white shadow-xs">
              <SlidersHorizontal className="h-4.5 w-4.5" />
            </div>
            <div>
              <h2 className="text-base font-extrabold text-slate-950 dark:text-white">
                Bảng Hiệu chỉnh liều Gan – Thận (Đầy đủ 24 Kháng sinh)
              </h2>
              <p className="num-tabular text-xs font-medium text-slate-600 dark:text-slate-300">
                Liều đầu tiên (Loading dose) luôn giữ 100% liều chuẩn.
                {patientCrCl !== null && (
                  <strong className="ml-1.5 rounded bg-teal-100 px-1.5 py-0.5 text-teal-900 dark:bg-teal-950 dark:text-teal-200">
                    Đang tô sáng cột CrCl = {formatViNumber(patientCrCl, 1)} mL/phút
                  </strong>
                )}
              </p>
            </div>
          </div>

          <div className="relative w-full sm:w-64">
            <Search className="pointer-events-none absolute top-1/2 left-2.5 h-3.5 w-3.5 -translate-y-1/2 text-slate-400" />
            <input
              type="search"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Lọc kháng sinh trong 24 thuốc..."
              className="w-full rounded-xl border border-slate-300 bg-slate-50 py-1.5 pr-3 pl-8 text-xs text-slate-950 focus:border-teal-500 focus:bg-white focus:outline-none dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100 dark:focus:bg-slate-900"
            />
          </div>
        </div>

        {/* Color Legend */}
        <div className="mb-3 flex flex-wrap items-center gap-2 text-[11px] font-bold">
          <span className="rounded-md bg-emerald-100 px-2 py-0.5 text-emerald-900 dark:bg-emerald-950/70 dark:text-emerald-300">
            ● Xanh lá: Không cần chỉnh / CrCl &gt; 50
          </span>
          <span className="rounded-md bg-amber-100 px-2 py-0.5 text-amber-900 dark:bg-amber-950/70 dark:text-amber-300">
            ● Vàng cam: Giảm liều / TDM / Sau lọc máu HD
          </span>
          <span className="rounded-md bg-red-100 px-2 py-0.5 text-red-900 dark:bg-red-950/70 dark:text-red-300">
            ● Đỏ: Tránh dùng / Nguy cơ co giật – độc thần kinh
          </span>
          <span className="rounded-md bg-purple-100 px-2 py-0.5 text-purple-900 dark:bg-purple-950/70 dark:text-purple-300">
            ● Tím: Chỉnh liều Suy gan
          </span>
        </div>

        {/* Desktop Vivid Color-Coded Table */}
        <div className="hidden overflow-x-auto rounded-xl border border-slate-200 md:block dark:border-slate-800">
          <table className="w-full min-w-[820px] border-collapse text-left text-[13px]">
            <thead>
              <tr className="border-b-2 border-slate-300 text-[11px] font-black uppercase dark:border-slate-700">
                <th className="w-48 bg-slate-100 px-3 py-3 text-slate-800 dark:bg-slate-900 dark:text-slate-200">
                  Kháng sinh &amp; Nhóm
                </th>
                <th
                  className={`px-3 py-3 ${
                    patientCrClBand === 'gt50'
                      ? 'bg-teal-600 text-white'
                      : 'bg-emerald-100/90 text-emerald-950 dark:bg-emerald-950/70 dark:text-emerald-200'
                  }`}
                >
                  CrCl &gt; 50 mL/phút
                </th>
                <th
                  className={`px-3 py-3 ${
                    patientCrClBand === '30to50'
                      ? 'bg-teal-600 text-white'
                      : 'bg-sky-100/90 text-sky-950 dark:bg-sky-950/70 dark:text-sky-200'
                  }`}
                >
                  CrCl 30–50 mL/phút
                </th>
                <th
                  className={`px-3 py-3 ${
                    patientCrClBand === '10to29'
                      ? 'bg-teal-600 text-white'
                      : 'bg-amber-100/90 text-amber-950 dark:bg-amber-950/70 dark:text-amber-200'
                  }`}
                >
                  CrCl 10–29 mL/phút
                </th>
                <th
                  className={`px-3 py-3 ${
                    patientCrClBand === 'lt10_hd'
                      ? 'bg-teal-600 text-white'
                      : 'bg-rose-100/90 text-rose-950 dark:bg-rose-950/70 dark:text-rose-200'
                  }`}
                >
                  CrCl &lt; 10 / Lọc máu HD
                </th>
                <th className="bg-purple-100/90 px-3 py-3 text-purple-950 dark:bg-purple-950/70 dark:text-purple-200">
                  Suy gan (Child-Pugh)
                </th>
              </tr>
            </thead>
            <tbody className="num-tabular divide-y divide-slate-200 dark:divide-slate-800">
              {filteredDrugs.map((d) => (
                <tr
                  key={d.id}
                  className="align-top transition odd:bg-white even:bg-slate-50/90 hover:bg-teal-50/40 dark:odd:bg-[#111827] dark:even:bg-slate-900/60 dark:hover:bg-teal-950/25"
                >
                  <td
                    className={`border-l-4 px-3 py-3 ${getDrugGroupLeftBorder(d.group)}`}
                  >
                    <strong className="block text-sm font-extrabold text-slate-950 dark:text-white">
                      {d.index}. {d.name}
                    </strong>
                    <span
                      className={`mt-1 inline-block rounded-md border px-1.5 py-0.5 text-[10px] font-bold ${getDrugGroupChipClass(d.group)}`}
                    >
                      {d.groupLabel}
                    </span>
                  </td>
                  <td
                    className={`px-3 py-3 leading-snug text-slate-900 dark:text-slate-100 ${colCellHighlight('gt50')}`}
                  >
                    {renderRenalCellText(d.renalCrClGt50)}
                  </td>
                  <td
                    className={`px-3 py-3 leading-snug text-slate-900 dark:text-slate-100 ${colCellHighlight('30to50')}`}
                  >
                    {renderRenalCellText(d.renalCrCl30To50)}
                  </td>
                  <td
                    className={`px-3 py-3 leading-snug text-slate-900 dark:text-slate-100 ${colCellHighlight('10to29')}`}
                  >
                    {renderRenalCellText(d.renalCrCl10To29)}
                  </td>
                  <td
                    className={`px-3 py-3 leading-snug text-slate-900 dark:text-slate-100 ${colCellHighlight('lt10_hd')}`}
                  >
                    {renderRenalCellText(d.renalCrClLt10OrHd)}
                  </td>
                  <td className="bg-purple-50/30 px-3 py-3 leading-snug text-slate-900 dark:bg-purple-950/15 dark:text-slate-100">
                    {renderRenalCellText(d.hepaticDosing)}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Mobile Colorful Stacked Cards */}
        <div className="num-tabular space-y-3 md:hidden">
          {filteredDrugs.map((d) => (
            <div
              key={d.id}
              className={`rounded-xl border border-slate-200 border-l-4 ${getDrugGroupLeftBorder(d.group)} bg-white p-3.5 text-xs shadow-2xs dark:border-slate-800 dark:bg-slate-900/70`}
            >
              <div className="flex flex-wrap items-center justify-between gap-1.5">
                <strong className="text-sm font-extrabold text-slate-950 dark:text-white">
                  {d.index}. {d.name}
                </strong>
                <span
                  className={`rounded-md border px-1.5 py-0.5 text-[10px] font-bold ${getDrugGroupChipClass(d.group)}`}
                >
                  {d.groupLabel}
                </span>
              </div>
              <div className="mt-2 space-y-1.5">
                <p className="rounded-lg bg-emerald-50/80 px-2.5 py-1.5 text-slate-900 dark:bg-emerald-950/35 dark:text-slate-100">
                  <strong className="text-emerald-800 dark:text-emerald-300">CrCl &gt; 50:</strong>{' '}
                  {renderRenalCellText(d.renalCrClGt50)}
                </p>
                <p className="rounded-lg bg-sky-50/80 px-2.5 py-1.5 text-slate-900 dark:bg-sky-950/35 dark:text-slate-100">
                  <strong className="text-sky-800 dark:text-sky-300">CrCl 30–50:</strong>{' '}
                  {renderRenalCellText(d.renalCrCl30To50)}
                </p>
                <p className="rounded-lg bg-amber-50/85 px-2.5 py-1.5 text-slate-900 dark:bg-amber-950/35 dark:text-slate-100">
                  <strong className="text-amber-900 dark:text-amber-300">CrCl 10–29:</strong>{' '}
                  {renderRenalCellText(d.renalCrCl10To29)}
                </p>
                <p className="rounded-lg bg-rose-50/85 px-2.5 py-1.5 text-slate-900 dark:bg-rose-950/35 dark:text-slate-100">
                  <strong className="text-rose-900 dark:text-rose-300">CrCl &lt; 10 / HD:</strong>{' '}
                  {renderRenalCellText(d.renalCrClLt10OrHd)}
                </p>
                <p className="rounded-lg bg-purple-50/85 px-2.5 py-1.5 text-slate-900 dark:bg-purple-950/35 dark:text-slate-100">
                  <strong className="text-purple-900 dark:text-purple-300">Suy gan:</strong>{' '}
                  {renderRenalCellText(d.hepaticDosing)}
                </p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 2. HIGHLIGHTED ADR, CONTRAINDICATIONS & INTERACTIONS MATRIX (10 CLASSES) */}
      <section className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm sm:p-5 dark:border-slate-800 dark:bg-[#111827]">
        <div className="mb-3 flex items-start gap-2.5 border-b border-slate-100 pb-3 dark:border-slate-800">
          <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-red-100 text-red-700 dark:bg-red-950 dark:text-red-300">
            <ShieldAlert className="h-5 w-5" />
          </div>
          <div>
            <h2 className="text-base font-extrabold text-slate-950 dark:text-white">
              ADR Nổi bật, Chống chỉ định &amp; Tương tác thuốc (10 nhóm / 24 Kháng sinh)
            </h2>
            <p className="mt-0.5 text-xs font-medium text-slate-600 dark:text-slate-300">
              Tô màu nổi bật các độc tính đặc biệt, nghiêm trọng và tương tác chí mạng ở bệnh nhân Nội khoa &amp; Ung thư.
            </p>
          </div>
        </div>

        {/* Severity Highlight Legend */}
        <div className="mb-3 flex flex-wrap items-center gap-2 text-[11px] font-bold">
          <span className="rounded-md bg-red-100 px-2 py-0.5 text-red-800 dark:bg-red-950/70 dark:text-red-300">
            ● Chữ Đỏ đậm: Độc tính đe dọa tính mạng / Chống chỉ định tuyệt đối
          </span>
          <span className="rounded-md bg-amber-100 px-2 py-0.5 text-amber-900 dark:bg-amber-950/70 dark:text-amber-300">
            ● Chữ Cam đậm: Độc tính cơ quan &amp; tương tác cần theo dõi sát
          </span>
          <span className="rounded-md bg-purple-100 px-2 py-0.5 text-purple-900 dark:bg-purple-950/70 dark:text-purple-200">
            ● Nhãn Tím: Thuốc hóa trị / Ung thư tương tác trọng yếu
          </span>
        </div>

        {/* Desktop Table */}
        <div className="hidden overflow-x-auto rounded-xl border border-slate-200 md:block dark:border-slate-800">
          <table className="w-full border-collapse text-left text-[13px]">
            <thead>
              <tr className="border-b-2 border-slate-300 text-[11px] font-black uppercase dark:border-slate-700">
                <th className="w-48 bg-slate-100 px-3 py-3 text-slate-800 dark:bg-slate-900 dark:text-slate-200">
                  Nhóm kháng sinh
                </th>
                <th className="bg-amber-100/80 px-3 py-3 text-amber-950 dark:bg-amber-950/60 dark:text-amber-200">
                  ADR đặc biệt &amp; nghiêm trọng
                </th>
                <th className="bg-red-100/85 px-3 py-3 text-red-900 dark:bg-red-950/65 dark:text-red-200">
                  Chống chỉ định chính
                </th>
                <th className="bg-indigo-100/80 px-3 py-3 text-indigo-950 dark:bg-indigo-950/60 dark:text-indigo-200">
                  Tương tác thuốc trọng yếu
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200 dark:divide-slate-800">
              {DRUG_CLASS_SAFETY_TABLE.map((row, idx) => {
                const grpId = GROUP_IDS_ORDER[idx] ?? 'penicillin_bli';
                return (
                  <tr
                    key={row.groupLabel}
                    className="align-top transition odd:bg-white even:bg-slate-50/85 hover:bg-slate-100/60 dark:odd:bg-[#111827] dark:even:bg-slate-900/55"
                  >
                    <td
                      className={`border-l-4 px-3 py-3.5 ${getDrugGroupLeftBorder(grpId)}`}
                    >
                      <span
                        className={`inline-block rounded-lg border px-2 py-0.5 text-xs font-extrabold ${getDrugGroupChipClass(grpId)}`}
                      >
                        {row.groupLabel}
                      </span>
                      <span className="mt-1.5 block text-[11px] leading-snug font-medium text-slate-600 dark:text-slate-400">
                        {row.drugsList}
                      </span>
                    </td>
                    <td className="px-3 py-3.5 leading-relaxed text-slate-900 dark:text-slate-100">
                      {renderHighlightedAdrText(row.keyAdr)}
                    </td>
                    <td className="bg-red-50/35 px-3 py-3.5 leading-relaxed text-slate-900 dark:bg-red-950/15 dark:text-slate-100">
                      {renderHighlightedAdrText(row.contraindications)}
                    </td>
                    <td className="px-3 py-3.5 leading-relaxed text-slate-900 dark:text-slate-100">
                      {renderHighlightedAdrText(row.keyInteractions)}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>

        {/* Mobile Cards */}
        <div className="space-y-3 md:hidden">
          {DRUG_CLASS_SAFETY_TABLE.map((row, idx) => {
            const grpId = GROUP_IDS_ORDER[idx] ?? 'penicillin_bli';
            return (
              <div
                key={row.groupLabel}
                className={`rounded-xl border border-slate-200 border-l-4 ${getDrugGroupLeftBorder(grpId)} bg-white p-3.5 text-xs shadow-2xs dark:border-slate-800 dark:bg-slate-900/70`}
              >
                <span
                  className={`inline-block rounded-lg border px-2 py-0.5 text-xs font-extrabold ${getDrugGroupChipClass(grpId)}`}
                >
                  {row.groupLabel}
                </span>
                <span className="mt-1 block text-[11px] font-medium text-slate-600 dark:text-slate-400">
                  {row.drugsList}
                </span>
                <p className="mt-2 rounded-lg bg-amber-50/70 p-2.5 leading-relaxed text-slate-900 dark:bg-amber-950/30 dark:text-slate-100">
                  <strong className="text-amber-900 dark:text-amber-300">ADR nổi bật:</strong>{' '}
                  {renderHighlightedAdrText(row.keyAdr)}
                </p>
                <p className="mt-1.5 rounded-lg bg-red-50/80 p-2.5 leading-relaxed text-slate-900 dark:bg-red-950/35 dark:text-slate-100">
                  <strong className="text-red-800 dark:text-red-300">Chống chỉ định:</strong>{' '}
                  {renderHighlightedAdrText(row.contraindications)}
                </p>
                <p className="mt-1.5 rounded-lg bg-indigo-50/70 p-2.5 leading-relaxed text-slate-900 dark:bg-indigo-950/30 dark:text-slate-100">
                  <strong className="text-indigo-900 dark:text-indigo-300">Tương tác thuốc:</strong>{' '}
                  {renderHighlightedAdrText(row.keyInteractions)}
                </p>
              </div>
            );
          })}
        </div>
      </section>

      {/* 3. 48–72H DE-ESCALATION & IV -> PO SWITCH CHECKLIST (Section 7.2) */}
      <section className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm sm:p-5 dark:border-slate-800 dark:bg-[#111827]">
        <div className="mb-3.5 flex items-start gap-2.5 border-b border-slate-100 pb-3 dark:border-slate-800">
          <ClipboardCheck className="mt-0.5 h-5 w-5 shrink-0 text-teal-600 dark:text-teal-400" />
          <div>
            <h2 className="text-base font-extrabold text-slate-950 dark:text-white">
              Đánh giá đáp ứng, Xuống thang &amp; Chuyển IV → PO (sau 48–72 giờ)
            </h2>
            <p className="text-xs font-medium text-slate-600 dark:text-slate-300">
              Xuống thang ngay khi có kết quả cấy &amp; kháng sinh đồ; ngừng Vancomycin nếu cấy âm tính MRSA sau 48–72 giờ.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 gap-2 text-xs sm:grid-cols-2">
          {(
            [
              {
                k: 'afebrileStable',
                l: '1. Cải thiện lâm sàng rõ rệt, hết sốt ≥ 24–48 giờ, huyết động ổn định',
              },
              {
                k: 'giAbsorptionOk',
                l: '2. Đường tiêu hóa hấp thu tốt (không nôn, không tiêu chảy nặng, không tắc ruột)',
              },
              {
                k: 'notDeepIvOnly',
                l: '3. Không thuộc nhóm bắt buộc IV kéo dài (viêm màng não mủ, viêm nội tâm mạc, áp xe sâu chưa dẫn lưu, sốc NK chưa ổn)',
              },
              {
                k: 'cultureReviewed',
                l: '4. Đã rà soát kết quả cấy vi khuẩn / kháng sinh đồ để chọn phổ hẹp nhất',
              },
            ] as { k: keyof typeof switchChecks; l: string }[]
          ).map((item) => (
            <label
              key={item.k}
              className={`flex cursor-pointer items-start justify-between gap-2.5 rounded-xl border p-3 transition ${
                switchChecks[item.k]
                  ? 'border-emerald-500 bg-emerald-50 font-bold text-emerald-950 dark:border-emerald-600 dark:bg-emerald-950/45 dark:text-emerald-100'
                  : 'border-slate-200 bg-slate-50/80 font-medium text-slate-800 dark:border-slate-800 dark:bg-slate-900/50 dark:text-slate-200'
              }`}
            >
              <span className="leading-relaxed">{item.l}</span>
              <input
                type="checkbox"
                checked={switchChecks[item.k]}
                onChange={(e) =>
                  setSwitchChecks((prev) => ({
                    ...prev,
                    [item.k]: e.target.checked,
                  }))
                }
                className="mt-0.5 h-4 w-4 shrink-0 cursor-pointer accent-emerald-600"
              />
            </label>
          ))}
        </div>

        <div
          className={`mt-3 rounded-xl border-l-4 p-3.5 text-xs ${
            allSwitchReady
              ? 'border-emerald-600 bg-emerald-50 text-emerald-950 dark:bg-emerald-950/45 dark:text-emerald-100'
              : 'border-sky-500 bg-sky-50/85 text-sky-950 dark:bg-sky-950/35 dark:text-sky-100'
          }`}
        >
          <p className="flex items-center gap-1.5 text-sm font-extrabold">
            <CheckCircle2 className="h-4 w-4 shrink-0" />
            {allSwitchReady
              ? 'ĐỦ ĐIỀU KIỆN CHUYỂN SANG ĐƯỜNG UỐNG (IV → PO SWITCH THERAPY)!'
              : 'Kháng sinh ưu tiên chuyển IV → PO (sinh khả dụng đường uống cao tương đương IV):'}
          </p>
          <p className="mt-1 text-[13px] leading-relaxed font-semibold">
            <strong>Levofloxacin · Moxifloxacin · Ciprofloxacin · Metronidazole · Co-trimoxazole</strong> (và Amoxicillin / Amoxicillin-clavulanate khi vi khuẩn nhạy cảm).
          </p>
        </div>
      </section>
    </div>
  );
}
