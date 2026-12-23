import { useMemo, useState } from 'react';
import {
  Calculator,
  Dna,
  Layers,
  Microscope,
  ShieldAlert,
} from 'lucide-react';
import { evaluateFullBreastAjcc8, type FullAjcc8Input } from '../ajcc8Engine';
import { classifyHer2Spectrum } from '../calculations';
import {
  BIOMARKER_STANDARDS_6,
  BIOPSY_MODALITIES_5,
  INTRINSIC_SUBTYPES_ROWS,
  MULTIGENE_ASSAYS_5,
  SEEDING_EVIDENCE_5,
  SIGNALING_OTHER_5_ROWS,
} from '../data/molecularStagingData';
import type { Her2IhcScore, Her2IshStatus } from '../types';
import { Ajcc8ReferenceTab } from './Ajcc8ReferenceTab';
import {
  Ajcc8StagingCalculator,
  DEFAULT_AJCC8_INPUT,
} from './Ajcc8StagingCalculator';
import { getBreastToneBadge, getBreastToneCard } from './toneStyles';

type MolStageSubTab =
  | 'ajcc_calculator'
  | 'ajcc_matrices'
  | 'her2_biology'
  | 'biopsy_seeding';

export function MolecularStagingTab() {
  const [subTab, setSubTab] = useState<MolStageSubTab>('ajcc_calculator');

  // Shared AJCC 8th full 3-system calculator state (synced with Matrix highlighter!)
  const [ajccInput, setAjccInput] = useState<FullAjcc8Input>(DEFAULT_AJCC8_INPUT);
  const [sizeRaw, setSizeRaw] = useState('58');
  const [largestMetRaw, setLargestMetRaw] = useState('8');
  const [oncotypeRaw, setOncotypeRaw] = useState('');

  // HER2 spectrum state
  const [her2Ihc, setHer2Ihc] = useState<Her2IhcScore>('0_ultralow');
  const [her2Ish, setHer2Ish] = useState<Her2IshStatus>('negative');

  const fullAjccResult = useMemo(
    () => evaluateFullBreastAjcc8(ajccInput),
    [ajccInput]
  );

  const her2Result = useMemo(
    () => classifyHer2Spectrum(her2Ihc, her2Ish),
    [her2Ihc, her2Ish]
  );

  return (
    <div className="space-y-4">
      {/* 4 Sub-tabs */}
      <div className="flex flex-wrap items-center gap-2 rounded-2xl border border-slate-200 bg-white p-2 shadow-2xs dark:border-slate-800 dark:bg-[#111827]">
        {[
          {
            id: 'ajcc_calculator' as const,
            label: 'Công cụ TNM AJCC 8th (3 Hệ thống)',
            icon: Calculator,
          },
          {
            id: 'ajcc_matrices' as const,
            label: '3 Bảng Ma trận (120 Tổ hợp) & Định nghĩa',
            icon: Layers,
          },
          {
            id: 'her2_biology' as const,
            label: 'Phổ HER2, SHPT & 5 Bảng Đa gen',
            icon: Dna,
          },
          {
            id: 'biopsy_seeding' as const,
            label: 'Sinh thiết (2025) & Rủi ro Seeding',
            icon: Microscope,
          },
        ].map((item) => {
          const Icon = item.icon;
          const active = subTab === item.id;
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => setSubTab(item.id)}
              className={`inline-flex items-center gap-1.5 rounded-xl px-3 py-2 text-xs font-bold transition ${
                active
                  ? 'bg-rose-600 text-white shadow-xs dark:bg-rose-500 dark:text-white'
                  : 'bg-slate-50 text-slate-700 hover:bg-slate-100 dark:bg-slate-900/70 dark:text-slate-300 dark:hover:bg-slate-800'
              }`}
            >
              <Icon className="h-3.5 w-3.5 shrink-0" />
              <span>{item.label}</span>
            </button>
          );
        })}
      </div>

      {/* 1. FULL AJCC 8TH 3-SYSTEM INTERACTIVE CALCULATOR */}
      {subTab === 'ajcc_calculator' && (
        <Ajcc8StagingCalculator
          input={ajccInput}
          setInput={setAjccInput}
          sizeRaw={sizeRaw}
          setSizeRaw={setSizeRaw}
          largestMetRaw={largestMetRaw}
          setLargestMetRaw={setLargestMetRaw}
          oncotypeRaw={oncotypeRaw}
          setOncotypeRaw={setOncotypeRaw}
          result={fullAjccResult}
          onJumpToMatrices={() => {
            setSubTab('ajcc_matrices');
            window.scrollTo({ top: 0, behavior: 'smooth' });
          }}
        />
      )}

      {/* 2. FULL 120-CELL MATRICES, ICD-O-3, WHO 2019, T/N/M TABLES, WORKUP & 8 RED FLAGS */}
      {subTab === 'ajcc_matrices' && (
        <Ajcc8ReferenceTab
          currentResult={fullAjccResult}
          currentGrade={ajccInput.grade}
        />
      )}

      {/* 3. HER2 SPECTRUM, MOLECULAR BIOLOGY, 6 BIOMARKERS, 5 MULTIGENE ASSAYS & ctDNA */}
      {subTab === 'her2_biology' && (
        <div className="space-y-4">
          {/* HER2 Spectrum + 6 Biomarkers */}
          <div className="grid grid-cols-1 gap-4 xl:grid-cols-12">
            <section className="rounded-2xl border border-slate-200 bg-white p-4 shadow-xs sm:p-5 xl:col-span-5 dark:border-slate-800 dark:bg-[#111827]">
              <h2 className="text-sm font-extrabold text-slate-900 dark:text-white">
                Phân tầng Phổ HER2 Mới (CAP 06/2025 &amp; DB-04/06)
              </h2>
              <p className="text-[11px] text-slate-500 dark:text-slate-400">
                Phá bỏ ranh giới nhị phân HER2(+)/HER2(−) truyền thống
              </p>

              <div className="mt-3 space-y-3">
                <label className="block">
                  <span className="block text-[11px] font-bold text-slate-600 dark:text-slate-300">
                    Kết quả Nhuộm Hóa mô Miễn dịch (HER2 IHC)
                  </span>
                  <select
                    value={her2Ihc}
                    onChange={(e) => setHer2Ihc(e.target.value as Her2IhcScore)}
                    className="mt-1 w-full rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-xs font-bold text-slate-900 focus:border-purple-500 focus:bg-white focus:outline-none dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100 dark:focus:bg-slate-900"
                  >
                    <option value="0_null" className="bg-white text-slate-900 dark:bg-slate-900 dark:text-slate-100">IHC 0 hoàn toàn (0% màng)</option>
                    <option value="0_ultralow" className="bg-white text-slate-900 dark:bg-slate-900 dark:text-slate-100">IHC 0+ (màng mờ &gt;0% đến ≤10%)</option>
                    <option value="1+" className="bg-white text-slate-900 dark:bg-slate-900 dark:text-slate-100">IHC 1+ (màng mờ &gt;10%)</option>
                    <option value="2+" className="bg-white text-slate-900 dark:bg-slate-900 dark:text-slate-100">IHC 2+ (nghi ngờ — phản xạ ISH)</option>
                    <option value="3+" className="bg-white text-slate-900 dark:bg-slate-900 dark:text-slate-100">IHC 3+ (màng đậm hoàn toàn &gt;10%)</option>
                  </select>
                </label>

                {her2Ihc === '2+' && (
                  <label className="block">
                    <span className="block text-[11px] font-bold text-slate-600 dark:text-slate-300">
                      Kết quả ISH (FISH / DISH)
                    </span>
                    <select
                      value={her2Ish}
                      onChange={(e) => setHer2Ish(e.target.value as Her2IshStatus)}
                      className="mt-1 w-full rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-xs font-bold text-slate-900 focus:border-purple-500 focus:bg-white focus:outline-none dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100 dark:focus:bg-slate-900"
                    >
                      <option value="negative" className="bg-white text-slate-900 dark:bg-slate-900 dark:text-slate-100">ISH Âm tính → HER2-Low</option>
                      <option value="positive" className="bg-white text-slate-900 dark:bg-slate-900 dark:text-slate-100">ISH Dương tính → HER2-Positive</option>
                      <option value="pending" className="bg-white text-slate-900 dark:bg-slate-900 dark:text-slate-100">Chưa có kết quả ISH</option>
                    </select>
                  </label>
                )}

                <div className={`rounded-2xl border-2 p-3.5 ${getBreastToneCard(her2Result.tone)}`}>
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="text-base font-black text-slate-900 dark:text-white">
                      {her2Result.tier}
                    </span>
                    <span className={`rounded-full px-2.5 py-0.5 text-[10.5px] font-extrabold ${getBreastToneBadge(her2Result.tone)}`}>
                      {her2Result.prevalence}
                    </span>
                  </div>
                  <p className="mt-2 text-xs font-bold text-slate-800 dark:text-slate-200">
                    {her2Result.criteria}
                  </p>
                  <p className="num-tabular mt-1.5 text-xs leading-relaxed text-slate-700 dark:text-slate-300">
                    {her2Result.treatmentImplication}
                  </p>
                  <p className="mt-2 border-t border-current/15 pt-2 text-[11px] leading-relaxed text-slate-600 dark:text-slate-400">
                    {her2Result.preAnalyticalAlert}
                  </p>
                </div>
              </div>
            </section>

            <section className="rounded-2xl border border-slate-200 bg-white p-4 shadow-xs sm:p-5 xl:col-span-7 dark:border-slate-800 dark:bg-[#111827]">
              <h3 className="text-sm font-extrabold text-slate-900 dark:text-white">
                6 Dấu ấn Sinh học Bắt buộc (IHC / ISH / NGS / ctDNA)
              </h3>
              <div className="num-tabular mt-3 space-y-2 text-xs">
                {BIOMARKER_STANDARDS_6.map((b) => (
                  <div key={b.marker} className="rounded-xl border border-slate-200 bg-slate-50/70 p-2.5 dark:border-slate-800 dark:bg-slate-900/55">
                    <div className="flex flex-wrap items-center justify-between gap-1">
                      <strong className="text-purple-800 dark:text-purple-300">{b.marker}</strong>
                      <span className="text-[10.5px] font-semibold text-slate-500 dark:text-slate-400">{b.stage}</span>
                    </div>
                    <p className="mt-1 leading-relaxed text-slate-700 dark:text-slate-300">{b.cutoff}</p>
                  </div>
                ))}
              </div>
            </section>
          </div>

          <div className="grid grid-cols-1 gap-3 lg:grid-cols-2">
            <div className="rounded-2xl border border-rose-200 bg-rose-50/55 p-4 text-xs leading-relaxed dark:border-rose-500/30 dark:bg-rose-950/25">
              <h3 className="font-extrabold text-rose-900 uppercase dark:text-rose-200">
                Trục Nội tiết (ERα / PR) &amp; Kháng Nội tiết
              </h3>
              <p className="mt-1.5 text-slate-800 dark:text-slate-200">
                ERα (<em>ESR1</em>, 6q) gồm 6 miền A–F (AF-1 độc lập ligand; Miền C gắn ERE; Miền E LBD gắn E₂/Tam/Ful). PR ≥20% phản ánh trục ER nguyên vẹn (Luminal A). <strong>Kháng nội tiết:</strong> đột biến LBD <strong><em>ESR1</em> (Y537S, D538G)</strong> tăng từ &lt;2% lên <strong>20–40% sau AI</strong> → kháng AI nhưng còn nhạy SERD uống mới (Elacestrant, Camizestrant, Imlunestrant); ngoài ra cross-talk HER2/FGFR1/IGF-1R và mất <em>RB1</em>.
              </p>
            </div>
            <div className="rounded-2xl border border-purple-200 bg-purple-50/55 p-4 text-xs leading-relaxed dark:border-purple-500/30 dark:bg-purple-950/25">
              <h3 className="font-extrabold text-purple-900 uppercase dark:text-purple-200">
                Trục HER2 (ERBB2 · BFB) &amp; Kháng Trastuzumab
              </h3>
              <p className="mt-1.5 text-slate-800 dark:text-slate-200">
                Khuếch đại 17q12–q21 qua chu trình <strong>Breakage–Fusion–Bridge (BFB)</strong> tăng thụ thể lên tới <strong>2.000.000/TB</strong>; cặp <strong>HER2–HER3</strong> mạnh nhất. <strong>Trastuzumab</strong> gắn <strong>Domain IV</strong> (+ ADCC); <strong>Pertuzumab</strong> gắn <strong>Domain II</strong> chặn dị trùng hóa HER2–HER3; <strong>TKI (Tucatinib)</strong> thấm não &amp; vượt <strong>p95HER2</strong>. Kháng Trastuzumab: p95HER2 / MUC4, IGF-1R/c-MET, đột biến <em>PIK3CA</em> / mất <em>PTEN</em>.
              </p>
            </div>
          </div>

          {/* 5 Other Signaling Axes & 6 Intrinsic Subtypes */}
          <section className="rounded-2xl border border-slate-200 bg-white p-4 shadow-xs sm:p-5 dark:border-slate-800 dark:bg-[#111827]">
            <h3 className="text-sm font-extrabold text-slate-900 dark:text-white">
              5 Trục Tín hiệu Đích Khác &amp; 6 Phân nhóm Nội tại (Intrinsic Subtypes / FUSCC)
            </h3>
            <div className="mt-3 grid grid-cols-1 gap-2.5 md:grid-cols-2 lg:grid-cols-3">
              {SIGNALING_OTHER_5_ROWS.map((r) => (
                <div key={r.axis} className={`rounded-xl border p-3 text-xs ${getBreastToneCard(r.tone)}`}>
                  <span className={`inline-block rounded-md px-2 py-0.5 text-[11px] font-extrabold ${getBreastToneBadge(r.tone)}`}>
                    {r.axis}
                  </span>
                  <p className="num-tabular mt-1.5 text-slate-700 dark:text-slate-300">{r.components}</p>
                  <p className="mt-1 font-bold text-slate-900 dark:text-white">{r.drugs}</p>
                </div>
              ))}
            </div>

            <div className="mt-4 overflow-x-auto rounded-xl border border-slate-200 dark:border-slate-800">
              <table className="w-full min-w-[700px] border-collapse text-left text-xs">
                <thead>
                  <tr className="bg-slate-100 text-[11px] font-extrabold text-slate-700 uppercase dark:bg-slate-800/90 dark:text-slate-200">
                    <th className="px-3 py-2">Phân nhóm</th>
                    <th className="px-3 py-2">HMMD (St. Gallen)</th>
                    <th className="px-3 py-2">Tỷ lệ</th>
                    <th className="px-3 py-2">Sinh học &amp; Tiên lượng</th>
                  </tr>
                </thead>
                <tbody className="num-tabular divide-y divide-slate-200 dark:divide-slate-800">
                  {INTRINSIC_SUBTYPES_ROWS.map((row) => (
                    <tr key={row.subtype} className="hover:bg-slate-50/70 dark:hover:bg-slate-900/50">
                      <td className="px-3 py-2 align-top">
                        <span className={`inline-block rounded-md px-2 py-0.5 text-[11px] font-extrabold ${getBreastToneBadge(row.tone)}`}>
                          {row.subtype}
                        </span>
                      </td>
                      <td className="px-3 py-2 align-top font-semibold text-slate-900 dark:text-slate-100">{row.ihc}</td>
                      <td className="px-3 py-2 align-top font-bold text-rose-700 dark:text-rose-300">{row.rate}</td>
                      <td className="px-3 py-2 align-top text-slate-700 dark:text-slate-300">{row.biology}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>

          {/* 5 Multigene Assays + ctDNA MRD */}
          <section className="rounded-2xl border border-slate-200 bg-white p-4 shadow-xs sm:p-5 dark:border-slate-800 dark:bg-[#111827]">
            <h3 className="text-sm font-extrabold text-slate-900 dark:text-white">
              5 Xét nghiệm Đa gen Chuẩn (HR+/HER2−) &amp; Sinh thiết lỏng ctDNA MRD (SERENA-6)
            </h3>
            <div className="mt-3 overflow-x-auto rounded-xl border border-slate-200 dark:border-slate-800">
              <table className="w-full min-w-[700px] border-collapse text-left text-xs">
                <thead>
                  <tr className="bg-slate-100 text-[11px] font-extrabold text-slate-700 uppercase dark:bg-slate-800/90 dark:text-slate-200">
                    <th className="px-3 py-2">Xét nghiệm</th>
                    <th className="px-3 py-2">Giá trị Tiên lượng vs Tiên đoán</th>
                    <th className="px-3 py-2">Bằng chứng &amp; Ngưỡng Lâm sàng</th>
                  </tr>
                </thead>
                <tbody className="num-tabular divide-y divide-slate-200 dark:divide-slate-800">
                  {MULTIGENE_ASSAYS_5.map((row) => (
                    <tr key={row.assay} className="hover:bg-slate-50/70 dark:hover:bg-slate-900/50">
                      <td className="px-3 py-2 align-top">
                        <span className={`inline-block rounded-md px-2 py-0.5 text-[11px] font-extrabold ${getBreastToneBadge(row.tone)}`}>
                          {row.assay}
                        </span>
                      </td>
                      <td className="px-3 py-2 align-top font-bold text-slate-900 dark:text-slate-100">{row.role}</td>
                      <td className="px-3 py-2 align-top text-slate-700 dark:text-slate-300">{row.evidence}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <div className="num-tabular mt-3 rounded-xl border border-purple-300 bg-purple-50/75 p-3 text-xs leading-relaxed text-slate-800 dark:border-purple-500/40 dark:bg-purple-950/30 dark:text-slate-200">
              <strong className="text-purple-900 dark:text-purple-200">Sinh thiết lỏng ctDNA MRD:</strong> Tumor-informed (Signatera/RaDaR/Pathlight, nhạy tới 1 ppm VAF) vs Tumor-agnostic (Guardant Reveal). Theo dõi lặp lại (Surveillance) đạt độ nhạy <strong>0,79 / ĐH 0,98</strong> (vượt hẳn 1 lần Landmark <strong>0,40 / 0,95</strong>), đi trước tái phát hình ảnh <strong>8–11 tháng</strong> (GĐ sớm chưa đổi trị liệu chỉ vì MRD+ ngoài thử nghiệm). Trong <strong>mBC (SERENA-6 ASCO 2025):</strong> chuyển sớm từ AI → <strong>Camizestrant + CDK4/6i</strong> ngay khi nổi <em>ESR1</em>m trên ctDNA kéo dài PFS từ <strong>9,2 lên 16,0 tháng (HR 0,44)</strong>!
            </div>
          </section>
        </div>
      )}

      {/* 4. BIOPSY TECHNIQUES & NEEDLE TRACK SEEDING */}
      {subTab === 'biopsy_seeding' && (
        <div className="space-y-4">
          <section className="rounded-2xl border border-slate-200 bg-white p-4 shadow-xs sm:p-5 dark:border-slate-800 dark:bg-[#111827]">
            <h2 className="text-sm font-extrabold text-slate-900 dark:text-white">
              5 Phương thức Sinh thiết Tuyến vú (Đồng thuận Quốc tế 2025) &amp; Quy tắc Tiền phân tích
            </h2>
            <div className="mt-3 overflow-x-auto rounded-xl border border-slate-200 dark:border-slate-800">
              <table className="w-full min-w-[660px] border-collapse text-left text-xs">
                <thead>
                  <tr className="bg-slate-100 text-[11px] font-extrabold text-slate-700 uppercase dark:bg-slate-800/90 dark:text-slate-200">
                    <th className="px-3 py-2">Phương thức</th>
                    <th className="px-3 py-2">Ưu điểm &amp; Chỉ định Ưu tiên</th>
                    <th className="px-3 py-2">Hạn chế &amp; Lưu ý</th>
                  </tr>
                </thead>
                <tbody className="num-tabular divide-y divide-slate-200 dark:divide-slate-800">
                  {BIOPSY_MODALITIES_5.map((row) => (
                    <tr key={row.method} className="hover:bg-slate-50/70 dark:hover:bg-slate-900/50">
                      <td className="px-3 py-2 align-top">
                        <span className={`inline-block rounded-md px-2 py-0.5 text-[11px] font-extrabold ${getBreastToneBadge(row.tone)}`}>
                          {row.method}
                        </span>
                      </td>
                      <td className="px-3 py-2 align-top font-semibold text-slate-900 dark:text-slate-100">{row.pros}</td>
                      <td className="px-3 py-2 align-top text-slate-700 dark:text-slate-300">{row.cons}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <div className="mt-3 flex items-start gap-2 rounded-xl border border-amber-300 bg-amber-50/80 p-3 text-xs leading-relaxed text-amber-950 dark:border-amber-500/40 dark:bg-amber-950/35 dark:text-amber-100">
              <ShieldAlert className="mt-0.5 h-4 w-4 shrink-0 text-amber-600 dark:text-amber-400" />
              <span>
                <strong>3 Quy tắc Sống còn Tiền phân tích (ASCO/CAP):</strong> (1) <strong>Gắn Marker Clip</strong> cho tổn thương &lt;1–1,5 cm, vi vôi hóa, nang phức hợp và BẮT BUỘC đặt clip cả u nguyên phát lẫn hạch (+) trước NAC (cho TAD); (2) <strong>Tách thủy dịch (Hydrodissection)</strong> khi u sát da/cơ/túi độn; (3) Ngâm Formalin đệm trung tính 10% trong vòng <strong>&lt; 1 giờ</strong> (cold ischemia) và cố định đủ <strong>6–72 giờ</strong> để không hỏng ER/PR &amp; HER2-low/ultralow!
              </span>
            </div>
          </section>

          <section className="rounded-2xl border border-slate-200 bg-white p-4 shadow-xs sm:p-5 dark:border-slate-800 dark:bg-[#111827]">
            <h3 className="text-sm font-extrabold text-slate-900 dark:text-white">
              Rủi ro Gieo rắc Tế bào U qua Đường Kim (Needle Track Seeding — Loughran &amp; Keeling)
            </h3>
            <div className="mt-3 overflow-x-auto rounded-xl border border-slate-200 dark:border-slate-800">
              <table className="w-full min-w-[660px] border-collapse text-left text-xs">
                <thead>
                  <tr className="bg-slate-100 text-[11px] font-extrabold text-slate-700 uppercase dark:bg-slate-800/90 dark:text-slate-200">
                    <th className="px-3 py-2">Khía cạnh Bằng chứng</th>
                    <th className="px-3 py-2">Số liệu Định lượng</th>
                    <th className="px-3 py-2">Diễn giải &amp; Thực hành</th>
                  </tr>
                </thead>
                <tbody className="num-tabular divide-y divide-slate-200 dark:divide-slate-800">
                  {SEEDING_EVIDENCE_5.map((row) => (
                    <tr key={row.aspect} className="hover:bg-slate-50/70 dark:hover:bg-slate-900/50">
                      <td className="px-3 py-2 align-top font-extrabold text-slate-900 dark:text-white">{row.aspect}</td>
                      <td className="px-3 py-2 align-top text-slate-700 dark:text-slate-300">{row.data}</td>
                      <td className="px-3 py-2 align-top font-semibold text-emerald-800 dark:text-emerald-300">{row.practice}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>
        </div>
      )}
    </div>
  );
}
