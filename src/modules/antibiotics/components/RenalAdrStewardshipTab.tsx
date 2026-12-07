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

interface RenalAdrStewardshipTabProps {
  patientCrCl: number | null;
  patientCrClBand: 'gt50' | '30to50' | '10to29' | 'lt10_hd' | null;
}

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

  const colHighlight = (band: 'gt50' | '30to50' | '10to29' | 'lt10_hd') =>
    patientCrClBand === band
      ? 'bg-teal-50/90 font-bold text-teal-950 dark:bg-teal-950/45 dark:text-teal-100'
      : '';

  return (
    <div className="space-y-5">
      {/* 1. 48–72H DE-ESCALATION & IV -> PO SWITCH CHECKLIST (Section 7.2) */}
      <section className="rounded-2xl border border-slate-200 bg-white p-4 shadow-xs sm:p-5 dark:border-slate-800 dark:bg-[#111827]">
        <div className="mb-3.5 flex items-start gap-2.5 border-b border-slate-100 pb-3 dark:border-slate-800">
          <ClipboardCheck className="mt-0.5 h-5 w-5 shrink-0 text-teal-600 dark:text-teal-400" />
          <div>
            <h2 className="text-base font-bold text-slate-900 dark:text-slate-50">
              Đánh giá đáp ứng, Xuống thang &amp; Chuyển IV → PO (sau 48–72 giờ)
            </h2>
            <p className="text-xs text-slate-500 dark:text-slate-400">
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
                  ? 'border-emerald-400 bg-emerald-50/75 dark:border-emerald-700 dark:bg-emerald-950/35'
                  : 'border-slate-200 bg-slate-50/60 dark:border-slate-800 dark:bg-slate-900/50'
              }`}
            >
              <span className="leading-relaxed font-medium text-slate-800 dark:text-slate-200">
                {item.l}
              </span>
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
          className={`mt-3 rounded-xl border-l-4 p-3 text-xs ${
            allSwitchReady
              ? 'border-emerald-600 bg-emerald-50 text-emerald-950 dark:bg-emerald-950/45 dark:text-emerald-100'
              : 'border-sky-500 bg-sky-50/80 text-sky-950 dark:bg-sky-950/35 dark:text-sky-100'
          }`}
        >
          <p className="flex items-center gap-1.5 font-extrabold">
            <CheckCircle2 className="h-4 w-4 shrink-0" />
            {allSwitchReady
              ? 'ĐỦ ĐIỀU KIỆN CHUYỂN SANG ĐƯỜNG UỐNG (IV → PO SWITCH THERAPY)!'
              : 'Kháng sinh ưu tiên chuyển IV → PO (sinh khả dụng đường uống cao tương đương IV):'}
          </p>
          <p className="mt-1 leading-relaxed">
            <strong>Levofloxacin · Moxifloxacin · Ciprofloxacin · Metronidazole · Co-trimoxazole</strong> (và Amoxicillin / Amoxicillin-clavulanate khi vi khuẩn nhạy cảm).
          </p>
        </div>
      </section>

      {/* 2. COMPLETE 24-DRUG RENAL & HEPATIC DOSING TABLE (Section 5) */}
      <section className="rounded-2xl border border-slate-200 bg-white p-4 shadow-xs sm:p-5 dark:border-slate-800 dark:bg-[#111827]">
        <div className="mb-3.5 flex flex-wrap items-center justify-between gap-2 border-b border-slate-100 pb-3 dark:border-slate-800">
          <div className="flex items-center gap-2">
            <SlidersHorizontal className="h-5 w-5 text-teal-600 dark:text-teal-400" />
            <div>
              <h2 className="text-base font-bold text-slate-900 dark:text-slate-50">
                Bảng Hiệu chỉnh liều Gan – Thận (Đầy đủ 24 Kháng sinh)
              </h2>
              <p className="num-tabular text-xs text-slate-500 dark:text-slate-400">
                Liều đầu tiên (Loading dose) luôn giữ 100% liều chuẩn.
                {patientCrCl !== null && (
                  <strong className="ml-1 text-teal-700 dark:text-teal-400">
                    (Đang tô sáng cột tương ứng CrCl = {formatViNumber(patientCrCl, 1)} mL/phút)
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
              className="w-full rounded-xl border border-slate-200 bg-slate-50 py-1.5 pr-3 pl-8 text-xs text-slate-900 focus:border-teal-500 focus:bg-white focus:outline-none dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100"
            />
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full min-w-[760px] border-collapse text-left text-xs">
            <thead>
              <tr className="border-b border-slate-200 bg-slate-50 text-[10px] font-bold text-slate-600 uppercase dark:border-slate-800 dark:bg-slate-900/70 dark:text-slate-400">
                <th className="rounded-tl-xl px-2.5 py-2.5">Kháng sinh</th>
                <th className={`px-2.5 py-2.5 ${colHighlight('gt50')}`}>CrCl &gt; 50</th>
                <th className={`px-2.5 py-2.5 ${colHighlight('30to50')}`}>CrCl 30–50</th>
                <th className={`px-2.5 py-2.5 ${colHighlight('10to29')}`}>CrCl 10–29</th>
                <th className={`px-2.5 py-2.5 ${colHighlight('lt10_hd')}`}>CrCl &lt; 10 / HD</th>
                <th className="rounded-tr-xl px-2.5 py-2.5">Suy gan (Child-Pugh)</th>
              </tr>
            </thead>
            <tbody className="num-tabular divide-y divide-slate-100 dark:divide-slate-800">
              {filteredDrugs.map((d) => (
                <tr key={d.id} className="align-top">
                  <td className="px-2.5 py-2.5 font-extrabold text-slate-900 dark:text-slate-100">
                    {d.index}. {d.name}
                  </td>
                  <td className={`px-2.5 py-2.5 text-slate-700 dark:text-slate-300 ${colHighlight('gt50')}`}>
                    {d.renalCrClGt50}
                  </td>
                  <td className={`px-2.5 py-2.5 text-slate-700 dark:text-slate-300 ${colHighlight('30to50')}`}>
                    {d.renalCrCl30To50}
                  </td>
                  <td className={`px-2.5 py-2.5 text-slate-700 dark:text-slate-300 ${colHighlight('10to29')}`}>
                    {d.renalCrCl10To29}
                  </td>
                  <td className={`px-2.5 py-2.5 text-slate-700 dark:text-slate-300 ${colHighlight('lt10_hd')}`}>
                    {d.renalCrClLt10OrHd}
                  </td>
                  <td className="px-2.5 py-2.5 text-slate-700 dark:text-slate-300">
                    {d.hepaticDosing}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* 3. ADR, CONTRAINDICATIONS & INTERACTIONS MATRIX (10 CLASSES — Section 6) */}
      <section className="rounded-2xl border border-slate-200 bg-white p-4 shadow-xs sm:p-5 dark:border-slate-800 dark:bg-[#111827]">
        <div className="mb-3.5 flex items-center gap-2 border-b border-slate-100 pb-3 dark:border-slate-800">
          <ShieldAlert className="h-5 w-5 text-red-600 dark:text-red-400" />
          <h2 className="text-base font-bold text-slate-900 dark:text-slate-50">
            ADR nổi bật, Chống chỉ định &amp; Tương tác thuốc (10 nhóm / 24 Kháng sinh)
          </h2>
        </div>

        {/* Desktop Table */}
        <div className="hidden overflow-x-auto md:block">
          <table className="w-full border-collapse text-left text-xs">
            <thead>
              <tr className="border-b border-slate-200 bg-slate-50 text-[11px] font-bold text-slate-600 uppercase dark:border-slate-800 dark:bg-slate-900/70 dark:text-slate-400">
                <th className="w-44 rounded-tl-xl px-3 py-2.5">Nhóm kháng sinh</th>
                <th className="px-3 py-2.5">ADR nổi bật cần theo dõi</th>
                <th className="px-3 py-2.5 text-red-700 dark:text-red-400">Chống chỉ định</th>
                <th className="rounded-tr-xl px-3 py-2.5 text-amber-800 dark:text-amber-300">
                  Tương tác thuốc quan trọng
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
              {DRUG_CLASS_SAFETY_TABLE.map((row) => (
                <tr key={row.groupLabel} className="align-top">
                  <td className="px-3 py-3 font-extrabold text-slate-900 dark:text-slate-100">
                    {row.groupLabel}
                    <span className="mt-0.5 block text-[10px] font-medium text-slate-500">
                      {row.drugsList}
                    </span>
                  </td>
                  <td className="px-3 py-3 leading-relaxed text-slate-700 dark:text-slate-300">
                    {row.keyAdr}
                  </td>
                  <td className="px-3 py-3 leading-relaxed text-red-950 dark:text-red-200">
                    {row.contraindications}
                  </td>
                  <td className="px-3 py-3 leading-relaxed text-slate-800 dark:text-slate-200">
                    {row.keyInteractions}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Mobile Cards */}
        <div className="space-y-3 md:hidden">
          {DRUG_CLASS_SAFETY_TABLE.map((row) => (
            <div
              key={row.groupLabel}
              className="rounded-xl border border-slate-200 bg-slate-50/70 p-3 text-xs dark:border-slate-800 dark:bg-slate-900/50"
            >
              <strong className="text-sm text-slate-900 dark:text-slate-100">
                {row.groupLabel}
              </strong>
              <span className="block text-[10px] text-slate-500">{row.drugsList}</span>
              <p className="mt-1.5 text-slate-700 dark:text-slate-300">
                <strong>ADR:</strong> {row.keyAdr}
              </p>
              <p className="mt-1 rounded-lg bg-red-50/80 p-2 text-red-950 dark:bg-red-950/35 dark:text-red-200">
                <strong>Chống chỉ định:</strong> {row.contraindications}
              </p>
              <p className="mt-1 rounded-lg bg-amber-50/75 p-2 text-amber-950 dark:bg-amber-950/30 dark:text-amber-200">
                <strong>Tương tác:</strong> {row.keyInteractions}
              </p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
