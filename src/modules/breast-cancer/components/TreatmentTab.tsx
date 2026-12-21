import { useMemo, useState } from 'react';
import {
  AlertOctagon,
  CheckCircle2,
  Compass,
  Pill,
  Radiation,
  Target,
  XCircle,
} from 'lucide-react';
import { parseClinicalNumber } from '../../../utils/format';
import { evaluateAdjuvantCdk46 } from '../calculations';
import {
  AXILLA_DEESCALATION_ROWS,
  EARLY_SYSTEMIC_SUMMARY_3,
  MBC_LOCAL_SPECIAL_CARDS,
  MBC_SUBTYPE_MATRIX,
  RADIOTHERAPY_7_ROWS,
  STAGE0_DCIS_LCIS_ROWS,
  SURGERY_ONCOPLASTY_ROWS,
} from '../data/treatmentData';
import type { BreastGrade } from '../types';
import { getBreastToneBadge, getBreastToneCard } from './toneStyles';

type TreatmentSubTab = 'local_rt' | 'early_systemic' | 'metastatic';

export function TreatmentTab() {
  const [subTab, setSubTab] = useState<TreatmentSubTab>('early_systemic');

  // Interactive Adjuvant CDK4/6i (monarchE vs NATALEE) & Olaparib (OlympiA) checker
  const [pT, setPT] = useState<'T1' | 'T2' | 'T3' | 'T4'>('T2');
  const [nodesRaw, setNodesRaw] = useState('0');
  const [grade, setGrade] = useState<BreastGrade>(2);
  const [ki67Raw, setKi67Raw] = useState('25');
  const [highGenomic, setHighGenomic] = useState(false);
  const [gBrca, setGBrca] = useState(false);
  const [cpsEgGe3, setCpsEgGe3] = useState(false);

  const cdkResult = useMemo(
    () =>
      evaluateAdjuvantCdk46({
        pT,
        positiveNodes: parseClinicalNumber(nodesRaw) ?? 0,
        grade,
        ki67Pct: parseClinicalNumber(ki67Raw) ?? 0,
        highGenomicRisk: highGenomic,
        gBrcaMutated: gBrca,
        postNacNonPcrCpsEgGe3: cpsEgGe3,
      }),
    [pT, nodesRaw, grade, ki67Raw, highGenomic, gBrca, cpsEgGe3]
  );

  return (
    <div className="space-y-4">
      {/* Sub-tabs */}
      <div className="flex flex-wrap items-center gap-2 rounded-2xl border border-slate-200 bg-white p-2 shadow-2xs dark:border-slate-800 dark:bg-[#111827]">
        {[
          { id: 'early_systemic' as const, label: 'Toàn thân GĐ Sớm (I–III) & Công cụ CDK4/6i / OlympiA', icon: Pill },
          { id: 'local_rt' as const, label: 'GĐ 0 (DCIS), Phẫu thuật Oncoplasty, Hạch & Xạ trị', icon: Radiation },
          { id: 'metastatic' as const, label: 'GĐ IV Di căn (mBC): HR+, HER2+, TNBC & Não/Oligo', icon: Target },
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

      {/* 1. EARLY SYSTEMIC + INTERACTIVE CDK4/6i & OLYMPIA EVALUATOR */}
      {subTab === 'early_systemic' && (
        <div className="space-y-4">
          <section className="rounded-2xl border border-slate-200 bg-white p-4 shadow-xs sm:p-5 dark:border-slate-800 dark:bg-[#111827]">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex items-center gap-2">
                <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-rose-100 text-rose-700 dark:bg-rose-500/20 dark:text-rose-300">
                  <Compass className="h-5 w-5" />
                </div>
                <div>
                  <h2 className="text-sm font-extrabold text-slate-900 dark:text-white">
                    Thẩm định Bổ trợ HR(+)/HER2(−): monarchE vs NATALEE vs OlympiA
                  </h2>
                  <p className="text-[11px] text-slate-500 dark:text-slate-400">
                    Đối chiếu tức thời Abemaciclib 2 năm, Ribociclib 3 năm (bao gồm N0 nguy cơ cao) và Olaparib 1 năm
                  </p>
                </div>
              </div>
              <div className="flex flex-wrap gap-1">
                <button
                  type="button"
                  onClick={() => {
                    setPT('T2');
                    setNodesRaw('0');
                    setGrade(2);
                    setKi67Raw('25');
                    setHighGenomic(false);
                    setGBrca(false);
                    setCpsEgGe3(false);
                  }}
                  className="rounded-lg bg-slate-100 px-2 py-1 text-[10.5px] font-bold text-slate-700 hover:bg-rose-100 dark:bg-slate-800 dark:text-slate-300"
                >
                  Mẫu: N0 NATALEE
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setPT('T2');
                    setNodesRaw('5');
                    setGrade(3);
                    setKi67Raw('35');
                    setHighGenomic(true);
                    setGBrca(true);
                    setCpsEgGe3(false);
                  }}
                  className="rounded-lg bg-slate-100 px-2 py-1 text-[10.5px] font-bold text-slate-700 hover:bg-rose-100 dark:bg-slate-800 dark:text-slate-300"
                >
                  Mẫu: ≥4 hạch + gBRCA+
                </button>
              </div>
            </div>

            <div className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-4">
              <label className="block">
                <span className="block text-[11px] font-bold text-slate-600 dark:text-slate-300">Kích thước pT</span>
                <select
                  value={pT}
                  onChange={(e) => setPT(e.target.value as 'T1' | 'T2' | 'T3' | 'T4')}
                  className="mt-1 w-full rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-xs font-bold text-slate-900 focus:border-rose-500 focus:bg-white focus:outline-none dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100 dark:focus:bg-slate-900"
                >
                  <option value="T1" className="bg-white text-slate-900 dark:bg-slate-900 dark:text-slate-100">T1 (≤2 cm)</option>
                  <option value="T2" className="bg-white text-slate-900 dark:bg-slate-900 dark:text-slate-100">T2 (&gt;2–5 cm)</option>
                  <option value="T3" className="bg-white text-slate-900 dark:bg-slate-900 dark:text-slate-100">T3 (&gt;5 cm)</option>
                  <option value="T4" className="bg-white text-slate-900 dark:bg-slate-900 dark:text-slate-100">T4</option>
                </select>
              </label>

              <label className="block">
                <span className="block text-[11px] font-bold text-slate-600 dark:text-slate-300">Số hạch nách (+)</span>
                <input
                  type="text"
                  inputMode="numeric"
                  value={nodesRaw}
                  onChange={(e) => setNodesRaw(e.target.value)}
                  className="num-tabular mt-1 w-full rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-xs font-bold text-slate-900 focus:border-rose-500 focus:bg-white focus:outline-none dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100 dark:focus:bg-slate-900"
                />
              </label>

              <label className="block">
                <span className="block text-[11px] font-bold text-slate-600 dark:text-slate-300">Độ mô học (Grade)</span>
                <select
                  value={grade}
                  onChange={(e) => setGrade(Number(e.target.value) as BreastGrade)}
                  className="mt-1 w-full rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-xs font-bold text-slate-900 focus:border-rose-500 focus:bg-white focus:outline-none dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100 dark:focus:bg-slate-900"
                >
                  <option value={1} className="bg-white text-slate-900 dark:bg-slate-900 dark:text-slate-100">Grade 1</option>
                  <option value={2} className="bg-white text-slate-900 dark:bg-slate-900 dark:text-slate-100">Grade 2</option>
                  <option value={3} className="bg-white text-slate-900 dark:bg-slate-900 dark:text-slate-100">Grade 3</option>
                </select>
              </label>

              <label className="block">
                <span className="block text-[11px] font-bold text-slate-600 dark:text-slate-300">Ki-67 (%)</span>
                <input
                  type="text"
                  inputMode="decimal"
                  value={ki67Raw}
                  onChange={(e) => setKi67Raw(e.target.value)}
                  className="num-tabular mt-1 w-full rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-xs font-bold text-slate-900 focus:border-rose-500 focus:bg-white focus:outline-none dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100 dark:focus:bg-slate-900"
                />
              </label>
            </div>

            <div className="mt-3 flex flex-wrap gap-2">
              {[
                { label: 'Nguy cơ Đa gen Cao (Oncotype/MammaPrint)', val: highGenomic, set: setHighGenomic },
                { label: 'Đột biến dòng mầm gBRCA1/2 (+)', val: gBrca, set: setGBrca },
                { label: 'Non-pCR sau NAC kèm CPS+EG ≥ 3', val: cpsEgGe3, set: setCpsEgGe3 },
              ].map((ck) => (
                <label
                  key={ck.label}
                  className="inline-flex cursor-pointer items-center gap-1.5 rounded-xl border border-slate-200 bg-slate-50 px-3 py-1.5 text-xs font-semibold text-slate-700 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200"
                >
                  <input
                    type="checkbox"
                    checked={ck.val}
                    onChange={(e) => ck.set(e.target.checked)}
                    className="h-3.5 w-3.5 rounded accent-rose-600"
                  />
                  {ck.label}
                </label>
              ))}
            </div>

            {cdkResult.conflictWarning && (
              <div className="mt-3 flex items-start gap-2 rounded-xl border-2 border-rose-500 bg-rose-600 p-3 text-xs font-bold text-white dark:bg-rose-950 dark:text-rose-100">
                <AlertOctagon className="mt-0.5 h-4 w-4 shrink-0" />
                <span>{cdkResult.conflictWarning}</span>
              </div>
            )}

            <div className="num-tabular mt-4 grid grid-cols-1 gap-3 lg:grid-cols-3">
              {[
                { title: 'Abemaciclib 2 năm (monarchE)', ok: cdkResult.monarchEEligible, desc: cdkResult.monarchECohort },
                { title: 'Ribociclib 3 năm (NATALEE)', ok: cdkResult.nataleeEligible, desc: cdkResult.nataleeReason },
                { title: 'Olaparib 1 năm (OlympiA)', ok: cdkResult.olympiaEligible, desc: cdkResult.olympiaReason },
              ].map((card) => (
                <div
                  key={card.title}
                  className={`rounded-xl border-2 p-3 text-xs ${
                    card.ok
                      ? 'border-emerald-400 bg-emerald-50/75 dark:border-emerald-500/50 dark:bg-emerald-950/30'
                      : 'border-slate-200 bg-slate-50/70 dark:border-slate-800 dark:bg-slate-900/50'
                  }`}
                >
                  <div className="flex items-center justify-between gap-1">
                    <span className="font-extrabold text-slate-900 dark:text-white">{card.title}</span>
                    {card.ok ? (
                      <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-600 dark:text-emerald-400" />
                    ) : (
                      <XCircle className="h-4 w-4 shrink-0 text-slate-400" />
                    )}
                  </div>
                  <p className="mt-1.5 leading-relaxed text-slate-700 dark:text-slate-300">{card.desc}</p>
                </div>
              ))}
            </div>
          </section>

          {/* Summary Matrix of All 3 Subtypes Early Stage */}
          <section className="rounded-2xl border border-slate-200 bg-white p-4 shadow-xs sm:p-5 dark:border-slate-800 dark:bg-[#111827]">
            <h3 className="text-sm font-extrabold text-slate-900 dark:text-white">
              Bảng Tổng lực Điều trị Toàn thân Giai đoạn Sớm I–III (NCCN v2.2026)
            </h3>
            <div className="mt-3 space-y-3">
              {EARLY_SYSTEMIC_SUMMARY_3.map((row) => (
                <div
                  key={row.subtype}
                  className={`rounded-2xl border p-4 ${getBreastToneCard(row.tone)}`}
                >
                  <span className={`inline-block rounded-md px-2.5 py-0.5 text-xs font-black ${getBreastToneBadge(row.tone)}`}>
                    {row.subtype}
                  </span>
                  <div className="num-tabular mt-2.5 grid grid-cols-1 gap-2.5 text-xs lg:grid-cols-3">
                    <div className="rounded-xl bg-white/90 p-3 ring-1 ring-slate-200/70 dark:bg-slate-900/75 dark:ring-slate-800">
                      <span className="text-[10.5px] font-extrabold text-slate-500 uppercase dark:text-slate-400">
                        Rất sớm / Nguy cơ thấp
                      </span>
                      <p className="mt-1 leading-relaxed text-slate-800 dark:text-slate-200">{row.lowRisk}</p>
                    </div>
                    <div className="rounded-xl bg-white/90 p-3 ring-1 ring-slate-200/70 dark:bg-slate-900/75 dark:ring-slate-800">
                      <span className="text-[10.5px] font-extrabold text-rose-700 uppercase dark:text-rose-300">
                        GĐ II–III Tân bổ trợ (NAC)
                      </span>
                      <p className="mt-1 leading-relaxed font-semibold text-slate-900 dark:text-slate-100">{row.highRiskNac}</p>
                    </div>
                    <div className="rounded-xl bg-white/90 p-3 ring-1 ring-slate-200/70 dark:bg-slate-900/75 dark:ring-slate-800">
                      <span className="text-[10.5px] font-extrabold text-emerald-700 uppercase dark:text-emerald-300">
                        Phân tầng Bổ trợ Sau mổ
                      </span>
                      <p className="mt-1 leading-relaxed text-slate-800 dark:text-slate-200">{row.adjuvantEscalation}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </section>
        </div>
      )}

      {/* 2. STAGE 0 (DCIS/LCIS), SURGERY, AXILLA & RADIOTHERAPY */}
      {subTab === 'local_rt' && (
        <div className="space-y-4">
          {/* DCIS & LCIS */}
          <section className="rounded-2xl border border-slate-200 bg-white p-4 shadow-xs sm:p-5 dark:border-slate-800 dark:bg-[#111827]">
            <h2 className="text-sm font-extrabold text-slate-900 dark:text-white">
              Giai đoạn 0: DCIS (Tis N0 M0) &amp; LCIS (Classic vs Pleomorphic)
            </h2>
            <div className="mt-3 overflow-x-auto rounded-xl border border-slate-200 dark:border-slate-800">
              <table className="w-full min-w-[700px] border-collapse text-left text-xs">
                <thead>
                  <tr className="bg-slate-100 text-[11px] font-extrabold text-slate-700 uppercase dark:bg-slate-800/90 dark:text-slate-200">
                    <th className="px-3 py-2">Thể tại chỗ</th>
                    <th className="px-3 py-2">Phẫu thuật &amp; Hạch nách</th>
                    <th className="px-3 py-2">Xạ trị Bổ trợ</th>
                    <th className="px-3 py-2">Nội tiết Bổ trợ</th>
                  </tr>
                </thead>
                <tbody className="num-tabular divide-y divide-slate-200 dark:divide-slate-800">
                  {STAGE0_DCIS_LCIS_ROWS.map((row) => (
                    <tr key={row.entity}>
                      <td className="px-3 py-2.5 align-top">
                        <span className={`inline-block rounded-md px-2 py-0.5 text-[11px] font-extrabold ${getBreastToneBadge(row.tone)}`}>
                          {row.entity}
                        </span>
                      </td>
                      <td className="px-3 py-2.5 align-top text-slate-800 dark:text-slate-200">{row.surgeryNodes}</td>
                      <td className="px-3 py-2.5 align-top text-slate-700 dark:text-slate-300">{row.radiotherapy}</td>
                      <td className="px-3 py-2.5 align-top font-semibold text-emerald-800 dark:text-emerald-300">{row.endocrine}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>

          {/* Surgery Oncoplasty & Reconstruction */}
          <section className="rounded-2xl border border-slate-200 bg-white p-4 shadow-xs sm:p-5 dark:border-slate-800 dark:bg-[#111827]">
            <h3 className="text-sm font-extrabold text-slate-900 dark:text-white">
              Phẫu thuật Bảo tồn, Oncoplasty (Clough) &amp; Tái tạo Hiện đại
            </h3>
            <p className="mt-1.5 rounded-xl border border-rose-200 bg-rose-50/75 p-2.5 text-xs text-rose-950 dark:border-rose-500/35 dark:bg-rose-950/30 dark:text-rose-100">
              <strong>Chống chỉ định BCS:</strong> Đa trung tâm ≥2 góc phần tư xa nhau, vi vôi hóa ác tính lan tỏa, diện cắt (+) dai dẳng, chống chỉ định RT (đã xạ thành ngực trước, bệnh mô liên kết nặng, tam cá nguyệt 1–2 không trì hoãn được RT, <strong>đột biến dòng mầm <em>TP53</em></strong>).
            </p>
            <div className="mt-3 grid grid-cols-1 gap-3 md:grid-cols-2">
              {SURGERY_ONCOPLASTY_ROWS.map((r) => (
                <div key={r.group} className={`rounded-xl border p-3.5 text-xs ${getBreastToneCard(r.tone)}`}>
                  <span className={`inline-block rounded-md px-2 py-0.5 text-[11px] font-extrabold ${getBreastToneBadge(r.tone)}`}>
                    {r.group}
                  </span>
                  <p className="num-tabular mt-2 leading-relaxed text-slate-800 dark:text-slate-200">{r.tech}</p>
                  <p className="num-tabular mt-1.5 font-semibold text-slate-700 dark:text-slate-300">{r.vnPractice}</p>
                </div>
              ))}
            </div>
          </section>

          {/* Axilla De-escalation */}
          <section className="rounded-2xl border border-slate-200 bg-white p-4 shadow-xs sm:p-5 dark:border-slate-800 dark:bg-[#111827]">
            <h3 className="text-sm font-extrabold text-slate-900 dark:text-white">
              Quản lý Hạch nách: Xuống thang Hạch Cửa &amp; TAD Sau NAC (Giảm BCRL từ 25% xuống &lt;5%)
            </h3>
            <div className="mt-3 overflow-x-auto rounded-xl border border-slate-200 dark:border-slate-800">
              <table className="w-full min-w-[680px] border-collapse text-left text-xs">
                <thead>
                  <tr className="bg-slate-100 text-[11px] font-extrabold text-slate-700 uppercase dark:bg-slate-800/90 dark:text-slate-200">
                    <th className="px-3 py-2">Thử nghiệm</th>
                    <th className="px-3 py-2">Tiêu chuẩn Áp dụng</th>
                    <th className="px-3 py-2">Kết quả &amp; Thực hành NCCN v2.2026</th>
                  </tr>
                </thead>
                <tbody className="num-tabular divide-y divide-slate-200 dark:divide-slate-800">
                  {AXILLA_DEESCALATION_ROWS.map((row) => (
                    <tr key={row.trial}>
                      <td className="px-3 py-2 align-top">
                        <span className={`inline-block rounded-md px-2 py-0.5 text-[11px] font-extrabold ${getBreastToneBadge(row.tone)}`}>
                          {row.trial}
                        </span>
                      </td>
                      <td className="px-3 py-2 align-top text-slate-700 dark:text-slate-300">{row.criteria}</td>
                      <td className="px-3 py-2 align-top font-bold text-slate-900 dark:text-slate-100">{row.outcome}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>

          {/* 7 Radiotherapy Regimens + DIBH */}
          <section className="rounded-2xl border border-slate-200 bg-white p-4 shadow-xs sm:p-5 dark:border-slate-800 dark:bg-[#111827]">
            <h3 className="text-sm font-extrabold text-slate-900 dark:text-white">
              7 Phác đồ Xạ trị Ung thư vú (NCCN v2.2026 &amp; ASTRO 2024) &amp; Bảo vệ Tim DIBH
            </h3>
            <div className="mt-2.5 rounded-xl border border-sky-200 bg-sky-50/75 p-3 text-xs leading-relaxed text-slate-800 dark:border-sky-500/35 dark:bg-sky-950/30 dark:text-slate-200">
              <strong>Kỹ thuật Yale – VN NCCN Workshop:</strong> Chuẩn hàng đầu là <strong>3D Forward-planned Field-in-Field (Fp-FiF)</strong> (MU thấp, đồng nhất cao, không lạm dụng VMAT đại trà gây liều thấp lan rộng). <strong>Hít sâu nín thở (DIBH)</strong> với SGRT (&lt;3 mm) nâng tỷ lệ đạt <strong>Mean Heart Dose &lt; 2 Gy &amp; V5Gy &lt; 5% lên tới 97%</strong> (vs 50–59% thở tự do)!
            </div>
            <div className="mt-3 overflow-x-auto rounded-xl border border-slate-200 dark:border-slate-800">
              <table className="w-full min-w-[700px] border-collapse text-left text-xs">
                <thead>
                  <tr className="bg-slate-100 text-[11px] font-extrabold text-slate-700 uppercase dark:bg-slate-800/90 dark:text-slate-200">
                    <th className="px-3 py-2">Phương thức</th>
                    <th className="px-3 py-2">Liều Chuẩn &amp; Ràng buộc</th>
                    <th className="px-3 py-2">Bằng chứng &amp; Chỉ định</th>
                  </tr>
                </thead>
                <tbody className="num-tabular divide-y divide-slate-200 dark:divide-slate-800">
                  {RADIOTHERAPY_7_ROWS.map((row) => (
                    <tr key={row.regimen}>
                      <td className="px-3 py-2 align-top">
                        <span className={`inline-block rounded-md px-2 py-0.5 text-[11px] font-extrabold ${getBreastToneBadge(row.tone)}`}>
                          {row.regimen}
                        </span>
                      </td>
                      <td className="px-3 py-2 align-top font-bold text-slate-900 dark:text-slate-100">{row.dose}</td>
                      <td className="px-3 py-2 align-top text-slate-700 dark:text-slate-300">{row.evidence}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>
        </div>
      )}

      {/* 3. METASTATIC BREAST CANCER (mBC) */}
      {subTab === 'metastatic' && (
        <div className="space-y-4">
          <div className="rounded-2xl border border-rose-300 bg-rose-50/80 p-3.5 text-xs leading-relaxed font-semibold text-rose-950 dark:border-rose-500/45 dark:bg-rose-950/35 dark:text-rose-100">
            <strong>Nguyên tắc Nền tảng mBC (NCCN v2.2026):</strong> BẮT BUỘC <strong>sinh thiết lại ổ di căn</strong> (tỷ lệ chuyển đổi ER/PR/HER2 đạt <strong>10–20%</strong>) để phân tầng lại HER2 (0 / ultralow / low / 3+), làm sớm <strong>NGS mô/ctDNA</strong> (<em>PIK3CA, AKT1, PTEN, ESR1, ERBB2</em>), <strong><em>gBRCA1/2, PALB2</em></strong> và <strong>PD-L1 22C3 CPS</strong> (TNBC).
          </div>

          <section className="rounded-2xl border border-slate-200 bg-white p-4 shadow-xs sm:p-5 dark:border-slate-800 dark:bg-[#111827]">
            <h2 className="text-sm font-extrabold text-slate-900 dark:text-white">
              Chuỗi Điều trị Ung thư vú Giai đoạn IV (mBC) Cập nhật NCCN v2.2026 (ASCO/ESMO 2025)
            </h2>
            <div className="mt-3 space-y-3">
              {MBC_SUBTYPE_MATRIX.map((row) => (
                <div key={row.subtype} className={`rounded-2xl border p-4 ${getBreastToneCard(row.tone)}`}>
                  <span className={`inline-block rounded-md px-2.5 py-0.5 text-xs font-black ${getBreastToneBadge(row.tone)}`}>
                    {row.subtype}
                  </span>
                  <div className="num-tabular mt-2.5 grid grid-cols-1 gap-2.5 text-xs lg:grid-cols-3">
                    <div className="rounded-xl bg-white/90 p-3 ring-1 ring-slate-200/70 dark:bg-slate-900/75 dark:ring-slate-800">
                      <span className="text-[10.5px] font-extrabold text-emerald-700 uppercase dark:text-emerald-300">
                        Bước 1 Chuẩn &amp; Đột phá 2025–2026
                      </span>
                      <p className="mt-1 leading-relaxed font-bold text-slate-900 dark:text-slate-100">{row.firstLine}</p>
                    </div>
                    <div className="rounded-xl bg-white/90 p-3 ring-1 ring-slate-200/70 dark:bg-slate-900/75 dark:ring-slate-800">
                      <span className="text-[10.5px] font-extrabold text-purple-700 uppercase dark:text-purple-300">
                        Bước 2 Cá thể hóa theo Biomarker / NGS
                      </span>
                      <p className="mt-1 leading-relaxed text-slate-800 dark:text-slate-200">{row.secondLine}</p>
                    </div>
                    <div className="rounded-xl bg-white/90 p-3 ring-1 ring-slate-200/70 dark:bg-slate-900/75 dark:ring-slate-800">
                      <span className="text-[10.5px] font-extrabold text-slate-500 uppercase dark:text-slate-400">
                        Bước 3+ &amp; Tùy chọn Bổ sung
                      </span>
                      <p className="mt-1 leading-relaxed text-slate-700 dark:text-slate-300">{row.thirdLine}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </section>

          <div className="grid grid-cols-1 gap-3 lg:grid-cols-3">
            {MBC_LOCAL_SPECIAL_CARDS.map((card) => (
              <div key={card.title} className={`rounded-2xl border p-4 text-xs ${getBreastToneCard(card.tone)}`}>
                <h3 className="font-extrabold text-slate-900 dark:text-white">{card.title}</h3>
                <p className="num-tabular mt-1.5 leading-relaxed text-slate-700 dark:text-slate-300">{card.text}</p>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
