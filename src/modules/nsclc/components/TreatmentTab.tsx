import { useState } from 'react';
import {
  AlertOctagon,
  CheckCircle2,
  Compass,
  Dna,
  Pill,
  Radiation,
  ShieldAlert,
  Target,
} from 'lucide-react';
import {
  CORE_MULTIMODAL_PRINCIPLES,
  SABR_OAR_CONSTRAINTS,
  SPECIAL_SITES_ROWS,
  STAGE_12_ROWS,
  STAGE_3_CCRT_ROWS,
  STAGE_3_MDT_GROUPS,
  STAGE_4_DRIVER_ROWS,
  STAGE_4_NON_DRIVER_ROWS,
} from '../data/treatmentData';
import { getToneBadgeClasses, getToneCardClasses } from './toneStyles';

type TreatmentStageTab =
  | 'stage12'
  | 'stage3'
  | 'stage4_driver'
  | 'stage4_nondriver'
  | 'special_sites';

export function TreatmentTab() {
  const [stageTab, setStageTab] = useState<TreatmentStageTab>('stage4_driver');
  const [selectedDriverId, setSelectedDriverId] = useState<string>(
    STAGE_4_DRIVER_ROWS[0]!.id
  );

  const selectedDriver =
    STAGE_4_DRIVER_ROWS.find((d) => d.id === selectedDriverId) ??
    STAGE_4_DRIVER_ROWS[0]!;

  return (
    <div className="space-y-4">
      {/* Core Multimodal Principles Strip */}
      <section className="rounded-2xl border border-emerald-200 bg-emerald-50/70 p-4 shadow-2xs dark:border-emerald-500/30 dark:bg-emerald-950/25">
        <div className="flex items-center gap-2 text-xs font-extrabold text-emerald-900 uppercase dark:text-emerald-200">
          <CheckCircle2 className="h-4 w-4 text-emerald-600 dark:text-emerald-400" />
          4 Nguyên tắc Đa mô thức &amp; Biomarker Gatekeeping (NSCL-1, NCCN v5.2026)
        </div>
        <ul className="mt-2 grid grid-cols-1 gap-1.5 text-xs leading-relaxed text-slate-800 md:grid-cols-2 dark:text-slate-200">
          {CORE_MULTIMODAL_PRINCIPLES.map((p, idx) => (
            <li
              key={p}
              className={`rounded-xl border p-2.5 ${
                idx === 3
                  ? 'border-rose-300 bg-rose-50/90 font-semibold text-rose-950 dark:border-rose-500/50 dark:bg-rose-950/40 dark:text-rose-100'
                  : 'border-emerald-200/70 bg-white/85 dark:border-slate-800 dark:bg-slate-900/70'
              }`}
            >
              {p}
            </li>
          ))}
        </ul>
      </section>

      {/* Stage Navigation Pills */}
      <div className="flex flex-wrap items-center gap-2 rounded-2xl border border-slate-200 bg-white p-2 shadow-2xs dark:border-slate-800 dark:bg-[#111827]">
        {[
          { id: 'stage12' as const, label: 'GĐ I–II (PT / SABR / Chu phẫu)', icon: Compass },
          { id: 'stage3' as const, label: 'GĐ III (MDT · cCRT · PACIFIC/LAURA)', icon: Radiation },
          { id: 'stage4_driver' as const, label: 'GĐ IV Có đích (10 Gen + 2 IHC)', icon: Dna },
          { id: 'stage4_nondriver' as const, label: 'GĐ IV Không đích (PD-L1 × Mô học)', icon: Pill },
          { id: 'special_sites' as const, label: 'Oligo · Não · Xương · M1a', icon: Target },
        ].map((item) => {
          const Icon = item.icon;
          const active = stageTab === item.id;
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => setStageTab(item.id)}
              className={`inline-flex items-center gap-1.5 rounded-xl px-3 py-2 text-xs font-bold transition ${
                active
                  ? 'bg-emerald-600 text-white shadow-xs dark:bg-emerald-400 dark:text-slate-950'
                  : 'bg-slate-50 text-slate-700 hover:bg-slate-100 dark:bg-slate-900/70 dark:text-slate-300 dark:hover:bg-slate-800'
              }`}
            >
              <Icon className="h-3.5 w-3.5 shrink-0" />
              <span>{item.label}</span>
            </button>
          );
        })}
      </div>

      {/* 1. STAGE I - II */}
      {stageTab === 'stage12' && (
        <div className="space-y-4">
          <section className="rounded-2xl border border-slate-200 bg-white p-4 shadow-xs sm:p-5 dark:border-slate-800 dark:bg-[#111827]">
            <h2 className="text-sm font-extrabold text-slate-900 dark:text-white">
              Điều trị Chuẩn Giai đoạn I–II (NCCN v5.2026 &amp; ESMO 2025)
            </h2>
            <div className="mt-3 overflow-x-auto rounded-xl border border-slate-200 dark:border-slate-800">
              <table className="w-full min-w-[760px] border-collapse text-left text-xs">
                <thead>
                  <tr className="bg-slate-100 text-[11px] font-extrabold text-slate-700 uppercase dark:bg-slate-800/90 dark:text-slate-200">
                    <th className="px-3 py-2.5">Nhóm Bệnh nhân</th>
                    <th className="px-3 py-2.5">Lựa chọn Ưu tiên (Preferred / Cat 1)</th>
                    <th className="px-3 py-2.5">Lựa chọn Thay thế &amp; Kỹ thuật Cốt lõi</th>
                    <th className="px-3 py-2.5">Chống chỉ định / Sai lầm Cần tránh</th>
                  </tr>
                </thead>
                <tbody className="num-tabular divide-y divide-slate-200 dark:divide-slate-800">
                  {STAGE_12_ROWS.map((row) => (
                    <tr key={row.group} className="hover:bg-slate-50/70 dark:hover:bg-slate-900/50">
                      <td className="px-3 py-2.5 align-top">
                        <span className={`inline-block rounded-md px-2 py-0.5 text-[11px] font-extrabold ${getToneBadgeClasses(row.tone)}`}>
                          {row.group}
                        </span>
                      </td>
                      <td className="px-3 py-2.5 align-top font-bold text-emerald-900 dark:text-emerald-200">
                        {row.preferred}
                      </td>
                      <td className="px-3 py-2.5 align-top text-slate-700 dark:text-slate-300">
                        {row.alternativesAndTech}
                      </td>
                      <td className="px-3 py-2.5 align-top font-semibold text-rose-800 dark:text-rose-300">
                        {row.contraindications}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>

          <section className="rounded-2xl border border-slate-200 bg-white p-4 shadow-xs sm:p-5 dark:border-slate-800 dark:bg-[#111827]">
            <h3 className="text-sm font-extrabold text-slate-900 dark:text-white">
              Bảng Ràng buộc Liều Tối đa Cơ quan Lành (OAR Constraints) cho SABR (NSCL-C 7 of 12)
            </h3>
            <div className="mt-3 overflow-x-auto rounded-xl border border-slate-200 dark:border-slate-800">
              <table className="w-full min-w-[640px] border-collapse text-left text-xs">
                <thead>
                  <tr className="bg-slate-100 text-[11px] font-extrabold text-slate-700 uppercase dark:bg-slate-800/90 dark:text-slate-200">
                    <th className="px-3 py-2">Cơ quan Lành (OAR)</th>
                    <th className="px-3 py-2">1 Phân liều</th>
                    <th className="px-3 py-2">3 Phân liều</th>
                    <th className="px-3 py-2">4 Phân liều</th>
                    <th className="px-3 py-2">5 Phân liều</th>
                  </tr>
                </thead>
                <tbody className="num-tabular divide-y divide-slate-200 dark:divide-slate-800">
                  {SABR_OAR_CONSTRAINTS.map((row) => (
                    <tr key={row.oar} className="hover:bg-slate-50/70 dark:hover:bg-slate-900/50">
                      <td className="px-3 py-2 font-extrabold text-slate-900 dark:text-white">{row.oar}</td>
                      <td className="px-3 py-2 text-slate-700 dark:text-slate-300">{row.fx1}</td>
                      <td className="px-3 py-2 font-bold text-amber-800 dark:text-amber-300">{row.fx3}</td>
                      <td className="px-3 py-2 text-slate-700 dark:text-slate-300">{row.fx4}</td>
                      <td className="px-3 py-2 font-bold text-emerald-800 dark:text-emerald-300">{row.fx5}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>
        </div>
      )}

      {/* 2. STAGE III */}
      {stageTab === 'stage3' && (
        <div className="space-y-4">
          <div className="grid grid-cols-1 gap-3 lg:grid-cols-3">
            {STAGE_3_MDT_GROUPS.map((grp) => (
              <div
                key={grp.name}
                className={`rounded-2xl border p-4 shadow-2xs ${getToneCardClasses(grp.tone)}`}
              >
                <span className={`inline-block rounded-md px-2 py-0.5 text-[11px] font-extrabold ${getToneBadgeClasses(grp.tone)}`}>
                  {grp.name}
                </span>
                <p className="num-tabular mt-2 text-xs leading-relaxed text-slate-700 dark:text-slate-300">
                  <strong>Tiêu chí MDT:</strong> {grp.criteria}
                </p>
                <p className="num-tabular mt-2 border-t border-current/10 pt-2 text-xs leading-relaxed font-semibold text-slate-900 dark:text-slate-100">
                  <strong>Phác đồ:</strong> {grp.plan}
                </p>
              </div>
            ))}
          </div>

          <section className="rounded-2xl border border-slate-200 bg-white p-4 shadow-xs sm:p-5 dark:border-slate-800 dark:bg-[#111827]">
            <h2 className="text-sm font-extrabold text-slate-900 dark:text-white">
              Bảng Phác đồ Hóa Xạ trị Đồng thời (cCRT), Kỹ thuật IMRT/VMAT &amp; Giới hạn OAR (NSCL-C &amp; F)
            </h2>
            <div className="mt-3 overflow-x-auto rounded-xl border border-slate-200 dark:border-slate-800">
              <table className="w-full min-w-[700px] border-collapse text-left text-xs">
                <thead>
                  <tr className="bg-slate-100 text-[11px] font-extrabold text-slate-700 uppercase dark:bg-slate-800/90 dark:text-slate-200">
                    <th className="px-3 py-2.5">Thành phần</th>
                    <th className="px-3 py-2.5">Khuyến cáo Chuẩn (NCCN v5.2026 &amp; ESMO 2025)</th>
                    <th className="px-3 py-2.5">Bẫy Lâm sàng &amp; Tối ưu hóa</th>
                  </tr>
                </thead>
                <tbody className="num-tabular divide-y divide-slate-200 dark:divide-slate-800">
                  {STAGE_3_CCRT_ROWS.map((row) => (
                    <tr key={row.component} className="hover:bg-slate-50/70 dark:hover:bg-slate-900/50">
                      <td className="px-3 py-2.5 align-top font-extrabold text-slate-900 dark:text-white">
                        {row.component}
                      </td>
                      <td className="px-3 py-2.5 align-top text-slate-700 dark:text-slate-200">
                        {row.standardRec}
                      </td>
                      <td className="px-3 py-2.5 align-top font-semibold text-rose-800 dark:text-rose-300">
                        {row.pitfallsAndNotes}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>
        </div>
      )}

      {/* 3. STAGE IV WITH DRIVER (10 GENES + 2 IHC) */}
      {stageTab === 'stage4_driver' && (
        <div className="space-y-4">
          {/* Interactive Target Selector Card */}
          <section className="rounded-2xl border border-slate-200 bg-white p-4 shadow-xs sm:p-5 dark:border-slate-800 dark:bg-[#111827]">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div>
                <h2 className="text-sm font-extrabold text-slate-900 dark:text-white">
                  Định tuyến Nhanh 10 Đích Phân tử &amp; 2 Đích IHC mới (NSCL-20..37)
                </h2>
                <p className="text-[11px] text-slate-500 dark:text-slate-400">
                  Thuốc đích LUÔN ƯU TIÊN hơn ICI ở bước 1 (kể cả PD-L1 ≥50%) · Dùng xuyên suốt PS 0–4 · Giữ TKI + SABR/SRS nếu Oligoprogression ≤3–5 ổ
                </p>
              </div>
            </div>

            {/* Target Chips */}
            <div className="mt-3 flex flex-wrap gap-1.5">
              {STAGE_4_DRIVER_ROWS.map((d) => {
                const active = d.id === selectedDriver.id;
                return (
                  <button
                    key={d.id}
                    type="button"
                    onClick={() => setSelectedDriverId(d.id)}
                    className={`rounded-xl border px-2.5 py-1.5 text-xs font-bold transition ${
                      active
                        ? 'border-emerald-600 bg-emerald-600 text-white shadow-xs dark:border-emerald-400 dark:bg-emerald-400 dark:text-slate-950'
                        : 'border-slate-200 bg-slate-50 text-slate-700 hover:border-emerald-300 hover:bg-emerald-50/60 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200 dark:hover:border-emerald-500/40'
                    }`}
                  >
                    {d.target}
                  </button>
                );
              })}
            </div>

            {/* Selected Driver Focused Card */}
            <div className={`mt-4 rounded-2xl border-2 p-4 ${getToneCardClasses(selectedDriver.tone)}`}>
              <div className="flex flex-wrap items-center justify-between gap-2">
                <h3 className="text-base font-black text-slate-900 dark:text-white">
                  {selectedDriver.target}
                </h3>
                <span className={`num-tabular rounded-full px-2.5 py-0.5 text-[11px] font-extrabold ${getToneBadgeClasses(selectedDriver.tone)}`}>
                  {selectedDriver.prevalence}
                </span>
              </div>

              <div className="num-tabular mt-3 grid grid-cols-1 gap-3 lg:grid-cols-2">
                <div className="rounded-xl bg-white/90 p-3 ring-1 ring-slate-200/80 dark:bg-slate-900/80 dark:ring-slate-800">
                  <span className="text-[10.5px] font-extrabold text-emerald-700 uppercase dark:text-emerald-300">
                    Bước 1 Ưu tiên (Preferred / Cat 1)
                  </span>
                  <p className="mt-1 text-xs leading-relaxed font-bold text-slate-900 dark:text-slate-100">
                    {selectedDriver.firstLinePreferred}
                  </p>
                  <p className="mt-1.5 text-[11px] text-slate-600 dark:text-slate-400">
                    <strong>Khác / Hữu ích:</strong> {selectedDriver.firstLineOther}
                  </p>
                </div>

                <div className="rounded-xl bg-white/90 p-3 ring-1 ring-slate-200/80 dark:bg-slate-900/80 dark:ring-slate-800">
                  <span className="text-[10.5px] font-extrabold text-sky-700 uppercase dark:text-sky-300">
                    Bước 2+ khi Tiến triển
                  </span>
                  <p className="mt-1 text-xs leading-relaxed text-slate-800 dark:text-slate-200">
                    {selectedDriver.subsequentLine}
                  </p>
                </div>

                <div className="rounded-xl bg-white/90 p-3 ring-1 ring-slate-200/80 dark:bg-slate-900/80 dark:ring-slate-800">
                  <span className="text-[10.5px] font-extrabold text-purple-700 uppercase dark:text-purple-300">
                    Xuyên não (CNS), Độc tính &amp; Lưu ý Chuyên sâu
                  </span>
                  <p className="mt-1 text-xs leading-relaxed text-slate-800 dark:text-slate-200">
                    {selectedDriver.cnsToxicityNotes}
                  </p>
                </div>

                <div className="rounded-xl border border-orange-300/80 bg-orange-50/80 p-3 dark:border-orange-500/40 dark:bg-orange-950/35">
                  <span className="text-[10.5px] font-extrabold text-orange-900 uppercase dark:text-orange-200">
                    🇻🇳 Khả dụng &amp; BHYT tại Việt Nam (2025–2026)
                  </span>
                  <p className="mt-1 text-xs leading-relaxed font-semibold text-orange-950 dark:text-orange-100">
                    {selectedDriver.vnStatus}
                  </p>
                </div>
              </div>
            </div>

            {/* Hard Cross-Switching Prohibition Banner */}
            <div className="mt-3 flex items-start gap-2 rounded-xl border border-rose-300 bg-rose-50/80 p-3 text-xs leading-relaxed text-rose-950 dark:border-rose-500/50 dark:bg-rose-950/35 dark:text-rose-100">
              <AlertOctagon className="mt-0.5 h-4 w-4 shrink-0 text-rose-600 dark:text-rose-400" />
              <span>
                <strong>QUY TẮC CẤM ĐỔI THUỐC CÙNG CƠ CHẾ KHI TIẾN TRIỂN (NSCL-J 2):</strong> Không chuyển chéo giữa <strong>Sotorasib ↔ Adagrasib</strong> (KRAS G12C), <strong>Capmatinib ↔ Tepotinib</strong> (METex14), <strong>Selpercatinib ↔ Pralsetinib</strong> (RET), <strong>Zongertinib ↔ Sevabertinib</strong> (HER2). Chỉ cân nhắc đổi nếu không dung nạp độc tính mà bệnh chưa tiến triển!
              </span>
            </div>
          </section>

          {/* Complete 12-Row Summary Matrix */}
          <section className="rounded-2xl border border-slate-200 bg-white p-4 shadow-xs sm:p-5 dark:border-slate-800 dark:bg-[#111827]">
            <h3 className="text-sm font-extrabold text-slate-900 dark:text-white">
              Bảng Tổng lực Toàn bộ 10 Đích Phân tử &amp; 2 Đích IHC mới (NCCN NSCLC v5.2026)
            </h3>
            <div className="mt-3 overflow-x-auto rounded-xl border border-slate-200 dark:border-slate-800">
              <table className="w-full min-w-[820px] border-collapse text-left text-xs">
                <thead>
                  <tr className="bg-slate-100 text-[11px] font-extrabold text-slate-700 uppercase dark:bg-slate-800/90 dark:text-slate-200">
                    <th className="px-3 py-2.5">Đích Sinh học</th>
                    <th className="px-3 py-2.5">Bước 1 Ưu tiên</th>
                    <th className="px-3 py-2.5">Bước 2+ khi Tiến triển</th>
                    <th className="px-3 py-2.5">CNS, Độc tính &amp; Lưu ý</th>
                  </tr>
                </thead>
                <tbody className="num-tabular divide-y divide-slate-200 dark:divide-slate-800">
                  {STAGE_4_DRIVER_ROWS.map((row) => (
                    <tr
                      key={row.id}
                      onClick={() => setSelectedDriverId(row.id)}
                      className={`cursor-pointer transition hover:bg-emerald-50/40 dark:hover:bg-emerald-950/20 ${
                        row.id === selectedDriver.id
                          ? 'bg-emerald-50/70 dark:bg-emerald-950/30'
                          : ''
                      }`}
                    >
                      <td className="px-3 py-2.5 align-top">
                        <span className={`inline-block rounded-md px-2 py-0.5 text-[11px] font-extrabold ${getToneBadgeClasses(row.tone)}`}>
                          {row.target}
                        </span>
                        <span className="mt-1 block text-[10.5px] text-slate-500 dark:text-slate-400">
                          {row.prevalence}
                        </span>
                      </td>
                      <td className="px-3 py-2.5 align-top font-bold text-slate-900 dark:text-slate-100">
                        {row.firstLinePreferred}
                      </td>
                      <td className="px-3 py-2.5 align-top text-slate-700 dark:text-slate-300">
                        {row.subsequentLine}
                      </td>
                      <td className="px-3 py-2.5 align-top text-slate-600 dark:text-slate-400">
                        {row.cnsToxicityNotes}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>
        </div>
      )}

      {/* 4. STAGE IV NON-DRIVER */}
      {stageTab === 'stage4_nondriver' && (
        <section className="rounded-2xl border border-slate-200 bg-white p-4 shadow-xs sm:p-5 dark:border-slate-800 dark:bg-[#111827]">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div>
              <h2 className="text-sm font-extrabold text-slate-900 dark:text-white">
                Ma trận Điều trị GĐ IV Không có Đích Phân tử (PD-L1 × Mô học × ECOG PS)
              </h2>
              <p className="text-[11px] text-slate-500 dark:text-slate-400">
                NCCN v5.2026 NSCL-38..39, NSCL-J/K · Bao gồm phác đồ thực hành BVUB Nội 2 (Metronomic Vinorelbine)
              </p>
            </div>
            <span className="inline-flex items-center gap-1 rounded-full bg-rose-100 px-2.5 py-0.5 text-[11px] font-extrabold text-rose-800 dark:bg-rose-500/20 dark:text-rose-200">
              <ShieldAlert className="h-3.5 w-3.5" />
              CẤM Pemetrexed &amp; Bevacizumab ở LUSC
            </span>
          </div>

          <div className="mt-3 overflow-x-auto rounded-xl border border-slate-200 dark:border-slate-800">
            <table className="w-full min-w-[820px] border-collapse text-left text-xs">
              <thead>
                <tr className="bg-slate-100 text-[11px] font-extrabold text-slate-700 uppercase dark:bg-slate-800/90 dark:text-slate-200">
                  <th className="px-3 py-2.5">Phân tầng</th>
                  <th className="px-3 py-2.5">Phác đồ Ưu tiên (Cat 1)</th>
                  <th className="px-3 py-2.5">Lựa chọn Khác / Hữu ích</th>
                  <th className="px-3 py-2.5">Duy trì &amp; Bước 2+</th>
                  <th className="px-3 py-2.5">Cảnh báo Bắt buộc</th>
                </tr>
              </thead>
              <tbody className="num-tabular divide-y divide-slate-200 dark:divide-slate-800">
                {STAGE_4_NON_DRIVER_ROWS.map((row) => (
                  <tr key={row.stratum} className="hover:bg-slate-50/70 dark:hover:bg-slate-900/50">
                    <td className="px-3 py-2.5 align-top">
                      <span className={`inline-block rounded-md px-2 py-0.5 text-[11px] font-extrabold ${getToneBadgeClasses(row.tone)}`}>
                        {row.stratum}
                      </span>
                    </td>
                    <td className="px-3 py-2.5 align-top font-bold text-slate-900 dark:text-slate-100">
                      {row.preferredCat1}
                    </td>
                    <td className="px-3 py-2.5 align-top text-slate-700 dark:text-slate-300">
                      {row.otherUseful}
                    </td>
                    <td className="px-3 py-2.5 align-top text-slate-700 dark:text-slate-300">
                      {row.maintenanceAnd2L}
                    </td>
                    <td className="px-3 py-2.5 align-top font-semibold text-rose-800 dark:text-rose-300">
                      {row.safetyAlerts}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>
      )}

      {/* 5. SPECIAL SITES */}
      {stageTab === 'special_sites' && (
        <div className="grid grid-cols-1 gap-3 lg:grid-cols-2">
          {SPECIAL_SITES_ROWS.map((row) => (
            <section
              key={row.scenario}
              className={`rounded-2xl border p-4 shadow-2xs ${getToneCardClasses(row.tone)}`}
            >
              <span className={`inline-block rounded-md px-2 py-0.5 text-[11px] font-extrabold ${getToneBadgeClasses(row.tone)}`}>
                {row.scenario}
              </span>
              <div className="num-tabular mt-3 space-y-2 text-xs leading-relaxed">
                <p className="text-slate-700 dark:text-slate-300">
                  <strong className="text-slate-900 dark:text-white">Bằng chứng bản lề:</strong>{' '}
                  {row.evidence}
                </p>
                <p className="rounded-xl bg-white/85 p-2.5 font-semibold text-slate-900 ring-1 ring-slate-200/70 dark:bg-slate-900/75 dark:text-slate-100 dark:ring-slate-800">
                  <strong className="text-emerald-800 dark:text-emerald-300">Chiến lược chuẩn:</strong>{' '}
                  {row.strategy}
                </p>
                <p className="text-slate-700 dark:text-slate-300">
                  <strong className="text-rose-800 dark:text-rose-300">Độc tính &amp; Chăm sóc:</strong>{' '}
                  {row.safetyCare}
                </p>
              </div>
            </section>
          ))}
        </div>
      )}
    </div>
  );
}
