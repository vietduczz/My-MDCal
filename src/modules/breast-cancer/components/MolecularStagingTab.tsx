import { useMemo, useState } from 'react';
import {
  AlertTriangle,
  Dna,
  Layers,
  Microscope,
  ShieldAlert,
} from 'lucide-react';
import { parseClinicalNumber } from '../../../utils/format';
import { classifyHer2Spectrum, evaluateBreastAjcc8 } from '../calculations';
import {
  AJCC8_TNM_TABLE,
  BIOMARKER_STANDARDS_6,
  BIOPSY_MODALITIES_5,
  INTRINSIC_SUBTYPES_ROWS,
  MULTIGENE_ASSAYS_5,
  SEEDING_EVIDENCE_5,
  SIGNALING_OTHER_5_ROWS,
} from '../data/molecularStagingData';
import type {
  BreastGrade,
  BreastNCategory,
  BreastTMode,
  Her2IhcScore,
  Her2IshStatus,
} from '../types';
import { getBreastToneBadge, getBreastToneCard } from './toneStyles';

type MolStageSubTab = 'ajcc_her2' | 'biology_multigene' | 'biopsy_seeding';

export function MolecularStagingTab() {
  const [subTab, setSubTab] = useState<MolStageSubTab>('ajcc_her2');

  // AJCC 8th calculator state
  const [tMode, setTMode] = useState<BreastTMode>('invasive_mm');
  const [sizeRaw, setSizeRaw] = useState('1,5');
  const [nVal, setNVal] = useState<BreastNCategory>('pN0');
  const [hasM1, setHasM1] = useState(false);
  const [grade, setGrade] = useState<BreastGrade>(2);
  const [erPos, setErPos] = useState(true);
  const [prPos, setPrPos] = useState(true);
  const [her2Pos, setHer2Pos] = useState(false);
  const [oncotypeRaw, setOncotypeRaw] = useState('');

  // HER2 spectrum state
  const [her2Ihc, setHer2Ihc] = useState<Her2IhcScore>('0_ultralow');
  const [her2Ish, setHer2Ish] = useState<Her2IshStatus>('negative');

  const ajccResult = useMemo(
    () =>
      evaluateBreastAjcc8({
        tMode,
        invasiveSizeMm: parseClinicalNumber(sizeRaw) ?? 15,
        n: nVal,
        hasDistantMetastasis: hasM1,
        grade,
        erPositive: erPos,
        prPositive: prPos,
        her2Positive: her2Pos,
        oncotypeRs: parseClinicalNumber(oncotypeRaw),
      }),
    [tMode, sizeRaw, nVal, hasM1, grade, erPos, prPos, her2Pos, oncotypeRaw]
  );

  const her2Result = useMemo(
    () => classifyHer2Spectrum(her2Ihc, her2Ish),
    [her2Ihc, her2Ish]
  );

  return (
    <div className="space-y-4">
      {/* Sub-tabs */}
      <div className="flex flex-wrap items-center gap-2 rounded-2xl border border-slate-200 bg-white p-2 shadow-2xs dark:border-slate-800 dark:bg-[#111827]">
        {[
          { id: 'ajcc_her2' as const, label: 'Phân giai đoạn AJCC 8th & Phổ HER2-Low/Ultralow', icon: Layers },
          { id: 'biology_multigene' as const, label: 'Cơ chế SHPT, 5 Bảng Đa gen & ctDNA MRD', icon: Dna },
          { id: 'biopsy_seeding' as const, label: 'Sinh thiết (2025), Tiền phân tích & Rủi ro Seeding', icon: Microscope },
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

      {/* 1. AJCC 8TH + HER2 SPECTRUM */}
      {subTab === 'ajcc_her2' && (
        <div className="space-y-4">
          <div className="grid grid-cols-1 gap-4 xl:grid-cols-12">
            {/* AJCC 8th Calculator */}
            <section className="rounded-2xl border border-slate-200 bg-white p-4 shadow-xs sm:p-5 xl:col-span-7 dark:border-slate-800 dark:bg-[#111827]">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div>
                  <h2 className="text-sm font-extrabold text-slate-900 dark:text-white">
                    Công cụ Phân giai đoạn AJCC 8th (Quy tắc Làm tròn &amp; Oncotype RS &lt; 11)
                  </h2>
                  <p className="text-[11px] text-slate-500 dark:text-slate-400">
                    Tự động kiểm tra làm tròn 1,1–1,9 mm → 2 mm (pT1a), hạ bậc RS &lt;11 → Stage IA &amp; chỉ định bilan di căn xa
                  </p>
                </div>
                <div className="flex flex-wrap gap-1">
                  <button
                    type="button"
                    onClick={() => {
                      setTMode('invasive_mm');
                      setSizeRaw('1,5');
                      setNVal('pN0');
                      setHasM1(false);
                      setOncotypeRaw('');
                    }}
                    className="rounded-lg bg-slate-100 px-2 py-1 text-[10.5px] font-bold text-slate-700 hover:bg-rose-100 dark:bg-slate-800 dark:text-slate-300"
                  >
                    Bẫy 1,5 mm
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setTMode('invasive_mm');
                      setSizeRaw('32');
                      setNVal('pN0');
                      setHasM1(false);
                      setGrade(3);
                      setErPos(true);
                      setHer2Pos(false);
                      setOncotypeRaw('9');
                    }}
                    className="rounded-lg bg-slate-100 px-2 py-1 text-[10.5px] font-bold text-slate-700 hover:bg-rose-100 dark:bg-slate-800 dark:text-slate-300"
                  >
                    T2N0 + RS 9
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setTMode('invasive_mm');
                      setSizeRaw('14');
                      setNVal('pN0');
                      setHasM1(false);
                      setGrade(3);
                      setErPos(false);
                      setPrPos(false);
                      setHer2Pos(false);
                      setOncotypeRaw('');
                    }}
                    className="rounded-lg bg-slate-100 px-2 py-1 text-[10.5px] font-bold text-slate-700 hover:bg-rose-100 dark:bg-slate-800 dark:text-slate-300"
                  >
                    T1N0 G3 TNBC
                  </button>
                </div>
              </div>

              <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-3">
                <label className="block">
                  <span className="block text-[11px] font-bold text-slate-600 dark:text-slate-300">
                    Loại khối u (T)
                  </span>
                  <select
                    value={tMode}
                    onChange={(e) => setTMode(e.target.value as BreastTMode)}
                    className="mt-1 w-full rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-xs font-bold text-slate-900 focus:border-rose-500 focus:bg-white focus:outline-none dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100 dark:focus:bg-slate-900"
                  >
                    <option value="invasive_mm" className="bg-white text-slate-900 dark:bg-slate-900 dark:text-slate-100">Xâm nhập (nhập mm)</option>
                    <option value="Tis_DCIS" className="bg-white text-slate-900 dark:bg-slate-900 dark:text-slate-100">Tis(DCIS)</option>
                    <option value="Tis_Paget" className="bg-white text-slate-900 dark:bg-slate-900 dark:text-slate-100">Tis(Paget)</option>
                    <option value="T4a" className="bg-white text-slate-900 dark:bg-slate-900 dark:text-slate-100">T4a (Thành ngực)</option>
                    <option value="T4b" className="bg-white text-slate-900 dark:bg-slate-900 dark:text-slate-100">T4b (Loét da / vệ tinh)</option>
                    <option value="T4c" className="bg-white text-slate-900 dark:bg-slate-900 dark:text-slate-100">T4c (T4a + T4b)</option>
                    <option value="T4d" className="bg-white text-slate-900 dark:bg-slate-900 dark:text-slate-100">T4d (Thể Viêm IBC)</option>
                  </select>
                </label>

                {tMode === 'invasive_mm' && (
                  <label className="block">
                    <span className="block text-[11px] font-bold text-slate-600 dark:text-slate-300">
                      Kích thước xâm nhập lớn nhất (mm)
                    </span>
                    <input
                      type="text"
                      inputMode="decimal"
                      value={sizeRaw}
                      onChange={(e) => setSizeRaw(e.target.value)}
                      className="num-tabular mt-1 w-full rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-xs font-bold text-slate-900 focus:border-rose-500 focus:bg-white focus:outline-none dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100 dark:focus:bg-slate-900"
                    />
                  </label>
                )}

                <label className="block">
                  <span className="block text-[11px] font-bold text-slate-600 dark:text-slate-300">
                    Hạch vùng (pN)
                  </span>
                  <select
                    value={nVal}
                    onChange={(e) => setNVal(e.target.value as BreastNCategory)}
                    className="mt-1 w-full rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-xs font-bold text-slate-900 focus:border-rose-500 focus:bg-white focus:outline-none dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100 dark:focus:bg-slate-900"
                  >
                    <option value="pN0" className="bg-white text-slate-900 dark:bg-slate-900 dark:text-slate-100">pN0 (Âm tính)</option>
                    <option value="pN0(i+)" className="bg-white text-slate-900 dark:bg-slate-900 dark:text-slate-100">pN0(i+) (ITC ≤0,2 mm / ≤200 TB)</option>
                    <option value="pN1mi" className="bg-white text-slate-900 dark:bg-slate-900 dark:text-slate-100">pN1mi (Vi di căn &gt;0,2–2,0 mm)</option>
                    <option value="pN1a" className="bg-white text-slate-900 dark:bg-slate-900 dark:text-slate-100">pN1a (1–3 hạch nách &gt;2 mm)</option>
                    <option value="pN2a" className="bg-white text-slate-900 dark:bg-slate-900 dark:text-slate-100">pN2a (4–9 hạch nách)</option>
                    <option value="pN3a" className="bg-white text-slate-900 dark:bg-slate-900 dark:text-slate-100">pN3a (≥10 hạch / Level III)</option>
                    <option value="pN3c" className="bg-white text-slate-900 dark:bg-slate-900 dark:text-slate-100">pN3c (Hạch thượng đòn đồng bên)</option>
                  </select>
                </label>
              </div>

              <div className="mt-3 flex flex-wrap items-center gap-2">
                <div className="inline-flex items-center gap-1 rounded-xl border border-slate-200 bg-slate-50 p-1 dark:border-slate-700 dark:bg-slate-900">
                  {([1, 2, 3] as BreastGrade[]).map((g) => (
                    <button
                      key={g}
                      type="button"
                      onClick={() => setGrade(g)}
                      className={`rounded-lg px-2.5 py-1 text-xs font-extrabold ${
                        grade === g
                          ? 'bg-rose-600 text-white dark:bg-rose-500'
                          : 'text-slate-600 dark:text-slate-300'
                      }`}
                    >
                      Grade {g}
                    </button>
                  ))}
                </div>
                {[
                  { label: 'ER(+)', checked: erPos, set: setErPos },
                  { label: 'PR(+)', checked: prPos, set: setPrPos },
                  { label: 'HER2(+)', checked: her2Pos, set: setHer2Pos },
                  { label: 'M1 (Di căn xa)', checked: hasM1, set: setHasM1 },
                ].map((ck) => (
                  <label
                    key={ck.label}
                    className="inline-flex cursor-pointer items-center gap-1.5 rounded-xl border border-slate-200 bg-slate-50 px-2.5 py-1.5 text-xs font-bold text-slate-700 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200"
                  >
                    <input
                      type="checkbox"
                      checked={ck.checked}
                      onChange={(e) => ck.set(e.target.checked)}
                      className="h-3.5 w-3.5 rounded accent-rose-600"
                    />
                    {ck.label}
                  </label>
                ))}
                <input
                  type="text"
                  inputMode="numeric"
                  placeholder="Oncotype RS (tùy chọn)"
                  value={oncotypeRaw}
                  onChange={(e) => setOncotypeRaw(e.target.value)}
                  className="num-tabular w-40 rounded-xl border border-slate-200 bg-slate-50 px-2.5 py-1.5 text-xs font-bold text-slate-900 focus:border-rose-500 focus:bg-white focus:outline-none dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100 dark:focus:bg-slate-900"
                />
              </div>

              {/* Output Box */}
              <div className="mt-4 rounded-2xl border-2 border-rose-300 bg-rose-50/60 p-4 dark:border-rose-500/45 dark:bg-rose-950/25">
                <div className="flex flex-wrap items-center gap-3">
                  <div className="rounded-xl bg-rose-600 px-3.5 py-2 text-center text-white dark:bg-rose-500">
                    <span className="block text-[10px] font-bold uppercase opacity-90">Phân loại TNM</span>
                    <span className="num-tabular text-base font-black">
                      {ajccResult.pT} {nVal} {hasM1 ? 'M1' : 'M0'}
                    </span>
                  </div>
                  <div className="rounded-xl border border-slate-200 bg-white px-3.5 py-2 text-center dark:border-slate-700 dark:bg-slate-900">
                    <span className="block text-[10px] font-bold text-slate-500 uppercase dark:text-slate-400">
                      Anatomic Stage
                    </span>
                    <span className="num-tabular text-base font-black text-slate-900 dark:text-white">
                      GĐ {ajccResult.anatomicStage}
                    </span>
                  </div>
                  {ajccResult.oncotypeDownstagedToIA && (
                    <span className="rounded-full bg-emerald-600 px-3 py-1 text-xs font-extrabold text-white">
                      HẠ BẬC RS &lt; 11 → Prognostic Stage IA
                    </span>
                  )}
                </div>

                {ajccResult.roundingApplied && ajccResult.roundingNote && (
                  <p className="mt-3 flex items-start gap-1.5 rounded-xl border border-amber-400 bg-amber-50 p-2.5 text-xs font-bold text-amber-950 dark:border-amber-500/50 dark:bg-amber-950/40 dark:text-amber-100">
                    <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0 text-amber-600" />
                    <span>{ajccResult.roundingNote}</span>
                  </p>
                )}

                <p className="num-tabular mt-2.5 text-xs leading-relaxed font-semibold text-slate-900 dark:text-slate-100">
                  {ajccResult.prognosticNote}
                </p>
                <p
                  className={`mt-2.5 rounded-xl border p-2.5 text-xs leading-relaxed font-semibold ${
                    ajccResult.systemicImagingRequired
                      ? 'border-amber-300 bg-amber-50/90 text-amber-950 dark:border-amber-500/40 dark:bg-amber-950/35 dark:text-amber-100'
                      : 'border-emerald-300 bg-emerald-50/90 text-emerald-950 dark:border-emerald-500/40 dark:bg-emerald-950/35 dark:text-emerald-100'
                  }`}
                >
                  {ajccResult.systemicImagingNote}
                </p>
              </div>
            </section>

            {/* HER2 Spectrum Classifier */}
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
          </div>

          {/* TNM Definitions + Biomarkers Table */}
          <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
            <section className="rounded-2xl border border-slate-200 bg-white p-4 shadow-xs dark:border-slate-800 dark:bg-[#111827]">
              <h3 className="text-sm font-extrabold text-slate-900 dark:text-white">
                Tóm tắt Hạng mục TNM AJCC 8th &amp; Định nghĩa pCR Chuẩn
              </h3>
              <div className="num-tabular mt-3 space-y-2 text-xs">
                {AJCC8_TNM_TABLE.map((r) => (
                  <div key={r.code} className="rounded-xl border border-slate-200 bg-slate-50/70 p-2.5 dark:border-slate-800 dark:bg-slate-900/55">
                    <strong className="text-rose-800 dark:text-rose-300">{r.code}:</strong>{' '}
                    <span className="text-slate-700 dark:text-slate-300">{r.def}</span>
                  </div>
                ))}
              </div>
            </section>

            <section className="rounded-2xl border border-slate-200 bg-white p-4 shadow-xs dark:border-slate-800 dark:bg-[#111827]">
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
        </div>
      )}

      {/* 2. MOLECULAR BIOLOGY, INTRINSIC SUBTYPES, 5 MULTIGENE ASSAYS & ctDNA */}
      {subTab === 'biology_multigene' && (
        <div className="space-y-4">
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

          {/* 5 Other Signaling Axes */}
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

      {/* 3. BIOPSY TECHNIQUES & NEEDLE TRACK SEEDING */}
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
