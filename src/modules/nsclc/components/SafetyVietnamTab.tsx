import { useMemo, useState } from 'react';
import {
  AlertOctagon,
  AlertTriangle,
  Calendar,
  Clock,
  FileWarning,
  Globe,
  ShieldAlert,
  Syringe,
} from 'lucide-react';
import { formatViNumber, parseClinicalNumber } from '../../../utils/format';
import { calculateAmivantamabPlan } from '../calculations';
import {
  DILD_AGENT_MANAGEMENT,
  DILD_KEY_STATS,
  IRAE_MANAGEMENT_ROWS,
  POST_ADAURA_RELAPSE_RULES,
  SOURCE_ERRATA_ROWS,
  SPECIAL_POPULATION_ROWS,
  SURVEILLANCE_ROWS,
  TARGETED_SUPPORT_TOXICITY_ROWS,
  VN_BHYT_ACCESS_ROWS,
} from '../data/safetyVietnamData';
import type { AmivantamabRegimenMode } from '../types';
import { getToneBadgeClasses, getToneCardClasses } from './toneStyles';

type SafetySubTab =
  | 'amivantamab_dild'
  | 'irae_support'
  | 'surveillance_special'
  | 'vietnam_bhyt'
  | 'errata';

export function SafetyVietnamTab() {
  const [subTab, setSubTab] = useState<SafetySubTab>('amivantamab_dild');

  // Amivantamab split-dosing calculator state
  const [weightRaw, setWeightRaw] = useState('62');
  const [amiRegimen, setAmiRegimen] =
    useState<AmivantamabRegimenMode>('mono_ex20ins');

  const amiPlan = useMemo(
    () => calculateAmivantamabPlan(parseClinicalNumber(weightRaw) ?? 60, amiRegimen),
    [weightRaw, amiRegimen]
  );

  return (
    <div className="space-y-4">
      {/* Sub-navigation Pills */}
      <div className="flex flex-wrap items-center gap-2 rounded-2xl border border-slate-200 bg-white p-2 shadow-2xs dark:border-slate-800 dark:bg-[#111827]">
        {[
          { id: 'amivantamab_dild' as const, label: 'Amivantamab (SKIPPirr/COCOON) & DILD', icon: Syringe },
          { id: 'irae_support' as const, label: 'irAEs (QĐ 10498e), TKI & Chống nôn/G-CSF', icon: ShieldAlert },
          { id: 'surveillance_special' as const, label: 'Theo dõi NSCL-17, Hậu ADAURA & BN Đặc biệt', icon: Calendar },
          { id: 'vietnam_bhyt' as const, label: '🇻🇳 BHYT, Khả dụng Thuốc & HTA Việt Nam', icon: Globe },
          { id: 'errata' as const, label: '🔴 Đính chính Nguồn (11 Errata)', icon: FileWarning },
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

      {/* 1. AMIVANTAMAB SPLIT-DOSING CALCULATOR & DILD */}
      {subTab === 'amivantamab_dild' && (
        <div className="space-y-4">
          <section className="rounded-2xl border border-slate-200 bg-white p-4 shadow-xs sm:p-5 dark:border-slate-800 dark:bg-[#111827]">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div>
                <h2 className="text-sm font-extrabold text-slate-900 dark:text-white">
                  Công cụ Chia Liều, Pha chế &amp; Bộ Ba Dự phòng Amivantamab (QĐ 284/QĐ-QLD &amp; NCCN v5.2026)
                </h2>
                <p className="text-[11px] text-slate-500 dark:text-slate-400">
                  Mỗi lọ 350 mg / 7 mL · Tự tính rút dịch túi 250 mL, lịch truyền W1D1–W5+, SKIPPirr &amp; COCOON
                </p>
              </div>
              <div className="flex gap-1.5">
                <button
                  type="button"
                  onClick={() => setWeightRaw('62')}
                  className="rounded-lg bg-slate-100 px-2.5 py-1 text-[11px] font-bold text-slate-700 hover:bg-emerald-100 dark:bg-slate-800 dark:text-slate-300 dark:hover:bg-emerald-500/20"
                >
                  &lt; 80 kg (62 kg)
                </button>
                <button
                  type="button"
                  onClick={() => setWeightRaw('85')}
                  className="rounded-lg bg-slate-100 px-2.5 py-1 text-[11px] font-bold text-slate-700 hover:bg-emerald-100 dark:bg-slate-800 dark:text-slate-300 dark:hover:bg-emerald-500/20"
                >
                  ≥ 80 kg (85 kg)
                </button>
              </div>
            </div>

            <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-3">
              <label className="block">
                <span className="block text-[11px] font-bold text-slate-600 dark:text-slate-300">
                  Cân nặng nền của bệnh nhân (kg)
                </span>
                <input
                  type="text"
                  inputMode="decimal"
                  value={weightRaw}
                  onChange={(e) => setWeightRaw(e.target.value)}
                  className="num-tabular mt-1 w-full rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-xs font-bold text-slate-900 focus:border-emerald-500 focus:bg-white focus:ring-2 focus:ring-emerald-500/20 focus:outline-none dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100 dark:focus:border-emerald-400 dark:focus:bg-slate-900"
                />
              </label>

              <label className="block sm:col-span-2">
                <span className="block text-[11px] font-bold text-slate-600 dark:text-slate-300">
                  Bối cảnh phác đồ Amivantamab
                </span>
                <select
                  value={amiRegimen}
                  onChange={(e) => setAmiRegimen(e.target.value as AmivantamabRegimenMode)}
                  className="mt-1 w-full rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-xs font-bold text-slate-900 focus:border-emerald-500 focus:bg-white focus:ring-2 focus:ring-emerald-500/20 focus:outline-none dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100 dark:focus:border-emerald-400 dark:focus:bg-slate-900"
                >
                  <option value="mono_ex20ins" className="bg-white text-slate-900 dark:bg-slate-900 dark:text-slate-100">
                    Đơn trị Bước 2+ EGFR Ex20ins (CHRYSALIS — Đã duyệt VN QĐ 284)
                  </option>
                  <option value="ami_laz_mariposa" className="bg-white text-slate-900 dark:bg-slate-900 dark:text-slate-100">
                    Phối hợp Lazertinib 1L EGFR cổ điển (MARIPOSA — Bắt buộc kháng đông VTE!)
                  </option>
                  <option value="ami_chemo_papillon_m2" className="bg-white text-slate-900 dark:bg-slate-900 dark:text-slate-100">
                    Phối hợp Carboplatin + Pemetrexed (PAPILLON 1L Ex20ins / MARIPOSA-2 hậu Osi)
                  </option>
                </select>
              </label>
            </div>

            {/* Key Summary Metrics */}
            <div className="num-tabular mt-4 grid grid-cols-2 gap-2.5 sm:grid-cols-4">
              <div className="rounded-xl border border-emerald-300 bg-emerald-50/75 p-3 dark:border-emerald-500/40 dark:bg-emerald-950/30">
                <span className="block text-[10.5px] font-bold text-emerald-800 dark:text-emerald-300">
                  Liều đầy đủ ({amiPlan.weightTier === '<80kg' ? '< 80 kg' : '≥ 80 kg'})
                </span>
                <span className="mt-0.5 block text-lg font-black text-slate-900 dark:text-white">
                  {formatViNumber(amiPlan.fullDoseMg, 0)} mg
                </span>
              </div>
              <div className="rounded-xl border border-sky-300 bg-sky-50/75 p-3 dark:border-sky-500/40 dark:bg-sky-950/30">
                <span className="block text-[10.5px] font-bold text-sky-800 dark:text-sky-300">
                  Số lọ (350 mg / 7 mL)
                </span>
                <span className="mt-0.5 block text-lg font-black text-slate-900 dark:text-white">
                  {amiPlan.vialsPerFullDose} lọ
                </span>
              </div>
              <div className="rounded-xl border border-purple-300 bg-purple-50/75 p-3 dark:border-purple-500/40 dark:bg-purple-950/30">
                <span className="block text-[10.5px] font-bold text-purple-800 dark:text-purple-300">
                  Rút bỏ khỏi túi 250 mL
                </span>
                <span className="mt-0.5 block text-lg font-black text-slate-900 dark:text-white">
                  {amiPlan.withdrawMlPerFullDose} mL
                </span>
              </div>
              <div className="rounded-xl border border-amber-300 bg-amber-50/75 p-3 dark:border-amber-500/40 dark:bg-amber-950/30">
                <span className="block text-[10.5px] font-bold text-amber-900 dark:text-amber-300">
                  Bậc giảm liều độc tính
                </span>
                <span className="mt-0.5 block text-base font-black text-slate-900 dark:text-white">
                  {amiPlan.doseReductionStepsMg.map((d) => `${formatViNumber(d, 0)}`).join(' → ')} mg
                </span>
              </div>
            </div>

            {amiPlan.requiresAnticoagulation && (
              <div className="mt-3 flex items-start gap-2 rounded-xl border-2 border-rose-500 bg-rose-50 p-3 text-xs font-bold text-rose-950 dark:border-rose-500/70 dark:bg-rose-950/45 dark:text-rose-100">
                <AlertOctagon className="mt-0.5 h-4 w-4 shrink-0 text-rose-600 dark:text-rose-400" />
                <span>
                  BẮT BUỘC KHÁNG ĐÔNG DỰ PHÒNG VTE (MARIPOSA): Phối hợp Amivantamab + Lazertinib có tỷ lệ huyết khối tĩnh mạch 37% vs 9% → Khởi động kháng đông dự phòng ngay khi bắt đầu điều trị!
                </span>
              </div>
            )}

            <p className="mt-2.5 rounded-xl border border-orange-200 bg-orange-50/70 p-2.5 text-xs font-semibold text-orange-950 dark:border-orange-500/35 dark:bg-orange-950/30 dark:text-orange-100">
              🇻🇳 <strong>Tình trạng Việt Nam:</strong> {amiPlan.vnApprovalNote}
            </p>

            {/* Infusion Schedule Table */}
            <div className="mt-3 overflow-x-auto rounded-xl border border-slate-200 dark:border-slate-800">
              <table className="w-full min-w-[660px] border-collapse text-left text-xs">
                <thead>
                  <tr className="bg-slate-100 text-[11px] font-extrabold text-slate-700 uppercase dark:bg-slate-800/90 dark:text-slate-200">
                    <th className="px-3 py-2">Thời điểm</th>
                    <th className="px-3 py-2">Liều (mg)</th>
                    <th className="px-3 py-2">Lọ / Rút dịch</th>
                    <th className="px-3 py-2">Tốc độ truyền</th>
                    <th className="px-3 py-2">Đường truyền &amp; Lưu ý</th>
                  </tr>
                </thead>
                <tbody className="num-tabular divide-y divide-slate-200 dark:divide-slate-800">
                  {amiPlan.schedule.map((row) => (
                    <tr key={row.timepoint} className="hover:bg-slate-50/70 dark:hover:bg-slate-900/50">
                      <td className="px-3 py-2 font-extrabold text-slate-900 dark:text-white">{row.timepoint}</td>
                      <td className="px-3 py-2 font-black text-emerald-700 dark:text-emerald-300">
                        {formatViNumber(row.doseMg, 0)} mg
                      </td>
                      <td className="px-3 py-2 text-slate-700 dark:text-slate-300">
                        {row.vials} lọ · rút {row.withdrawMl} mL
                      </td>
                      <td className="px-3 py-2 font-bold text-sky-800 dark:text-sky-300">{row.infusionRate}</td>
                      <td className="px-3 py-2 text-slate-600 dark:text-slate-400">{row.routeNote}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {/* SKIPPirr, COCOON, Prep Rules */}
            <div className="mt-3 grid grid-cols-1 gap-3 lg:grid-cols-3">
              <div className="rounded-xl border border-purple-200 bg-purple-50/60 p-3 text-xs dark:border-purple-500/30 dark:bg-purple-950/25">
                <h3 className="font-extrabold text-purple-900 uppercase dark:text-purple-200">
                  Dự phòng IRR (SKIPPirr: 67,4% → 22,5%)
                </h3>
                <ul className="mt-1.5 space-y-1.5 leading-relaxed text-slate-700 dark:text-slate-300">
                  {amiPlan.skippirrProtocol.map((s) => (
                    <li key={s}>• {s}</li>
                  ))}
                </ul>
              </div>
              <div className="rounded-xl border border-emerald-200 bg-emerald-50/60 p-3 text-xs dark:border-emerald-500/30 dark:bg-emerald-950/25">
                <h3 className="font-extrabold text-emerald-900 uppercase dark:text-emerald-200">
                  Dự phòng Da &amp; Móng (COCOON)
                </h3>
                <ul className="mt-1.5 space-y-1.5 leading-relaxed text-slate-700 dark:text-slate-300">
                  {amiPlan.cocoonProtocol.map((c) => (
                    <li key={c}>• {c}</li>
                  ))}
                </ul>
              </div>
              <div className="rounded-xl border border-sky-200 bg-sky-50/60 p-3 text-xs dark:border-sky-500/30 dark:bg-sky-950/25">
                <h3 className="font-extrabold text-sky-900 uppercase dark:text-sky-200">
                  Quy tắc Pha chế &amp; Màng lọc
                </h3>
                <ul className="mt-1.5 space-y-1.5 leading-relaxed text-slate-700 dark:text-slate-300">
                  {amiPlan.preparationRules.map((p) => (
                    <li key={p}>• {p}</li>
                  ))}
                </ul>
              </div>
            </div>
          </section>

          {/* DILD Section (Dai 2023 Table 6) */}
          <section className="rounded-2xl border border-slate-200 bg-white p-4 shadow-xs sm:p-5 dark:border-slate-800 dark:bg-[#111827]">
            <h2 className="text-sm font-extrabold text-slate-900 dark:text-white">
              Xử trí Khẩn cấp Viêm phổi kẽ do Thuốc (DILD — Dai 2023 Table 6) &amp; Phiên giải BAL
            </h2>
            <p className="mt-1 text-xs text-rose-800 font-semibold dark:text-rose-300">
              Ho mới, khó thở, tụt SpO₂ khi đang dùng ICI/TKI/ADC → TẠM NGƯNG THUỐC NGAY + HRCT ngực + Khí máu/SpO₂ + Procalcitonin/Cấy đờm/PCR Lao-Virus-Nấm + Siêu âm tim! Nếu không đáp ứng sau 48h hoặc nghi nhiễm trùng cơ hội → Nội soi phế quản + BAL.
            </p>
            <div className="mt-3 grid grid-cols-1 gap-2.5 md:grid-cols-2">
              {DILD_KEY_STATS.map((s) => (
                <div
                  key={s.label}
                  className="rounded-xl border border-slate-200 bg-slate-50/75 p-3 text-xs dark:border-slate-800 dark:bg-slate-900/55"
                >
                  <strong className="text-emerald-800 dark:text-emerald-300">{s.label}:</strong>{' '}
                  <span className="num-tabular text-slate-700 dark:text-slate-300">{s.value}</span>
                </div>
              ))}
            </div>
            <div className="mt-3 grid grid-cols-1 gap-3 lg:grid-cols-2">
              {DILD_AGENT_MANAGEMENT.map((block) => (
                <div
                  key={block.agent}
                  className={`rounded-xl border p-3.5 ${getToneCardClasses(block.tone)}`}
                >
                  <span className={`inline-block rounded-md px-2 py-0.5 text-[11px] font-extrabold ${getToneBadgeClasses(block.tone)}`}>
                    {block.agent}
                  </span>
                  <ul className="num-tabular mt-2 space-y-1.5 text-xs leading-relaxed text-slate-800 dark:text-slate-200">
                    {block.steps.map((st) => (
                      <li key={st}>• {st}</li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </section>
        </div>
      )}

      {/* 2. IRAES & TARGETED / SUPPORTIVE CARE */}
      {subTab === 'irae_support' && (
        <div className="space-y-4">
          <section className="rounded-2xl border border-slate-200 bg-white p-4 shadow-xs sm:p-5 dark:border-slate-800 dark:bg-[#111827]">
            <h2 className="text-sm font-extrabold text-slate-900 dark:text-white">
              Bảng Xử trí Độc tính Miễn dịch Đa cơ quan (irAEs — CTCAE &amp; BYT VN QĐ 10498e)
            </h2>
            <div className="mt-3 overflow-x-auto rounded-xl border border-slate-200 dark:border-slate-800">
              <table className="w-full min-w-[740px] border-collapse text-left text-xs">
                <thead>
                  <tr className="bg-slate-100 text-[11px] font-extrabold text-slate-700 uppercase dark:bg-slate-800/90 dark:text-slate-200">
                    <th className="px-3 py-2.5">Cơ quan</th>
                    <th className="px-3 py-2.5">Độ 1 (Nhẹ)</th>
                    <th className="px-3 py-2.5">Độ 2 (Trung bình)</th>
                    <th className="px-3 py-2.5">Độ 3–4 &amp; Tiêu chuẩn Ngưng Vĩnh viễn</th>
                  </tr>
                </thead>
                <tbody className="num-tabular divide-y divide-slate-200 dark:divide-slate-800">
                  {IRAE_MANAGEMENT_ROWS.map((row) => (
                    <tr key={row.organ} className="hover:bg-slate-50/70 dark:hover:bg-slate-900/50">
                      <td className="px-3 py-2.5 align-top">
                        <span className={`inline-block rounded-md px-2 py-0.5 text-[11px] font-extrabold ${getToneBadgeClasses(row.tone)}`}>
                          {row.organ}
                        </span>
                      </td>
                      <td className="px-3 py-2.5 align-top text-slate-700 dark:text-slate-300">{row.grade1}</td>
                      <td className="px-3 py-2.5 align-top font-semibold text-amber-900 dark:text-amber-200">{row.grade2}</td>
                      <td className="px-3 py-2.5 align-top font-bold text-rose-800 dark:text-rose-300">{row.grade34AndStop}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>

          <section className="rounded-2xl border border-slate-200 bg-white p-4 shadow-xs sm:p-5 dark:border-slate-800 dark:bg-[#111827]">
            <h3 className="text-sm font-extrabold text-slate-900 dark:text-white">
              Độc tính Chuyên biệt Thuốc Đích (EGFR-TKI, Ceritinib) &amp; Hỗ trợ Hóa trị (Chống nôn / G-CSF)
            </h3>
            <div className="mt-3 overflow-x-auto rounded-xl border border-slate-200 dark:border-slate-800">
              <table className="w-full min-w-[700px] border-collapse text-left text-xs">
                <thead>
                  <tr className="bg-slate-100 text-[11px] font-extrabold text-slate-700 uppercase dark:bg-slate-800/90 dark:text-slate-200">
                    <th className="px-3 py-2.5">Nhóm Thuốc / Hỗ trợ</th>
                    <th className="px-3 py-2.5">Hồ sơ Độc tính &amp; Cơ chế</th>
                    <th className="px-3 py-2.5">Xử trí &amp; Quy tắc Giảm liều Chuẩn</th>
                  </tr>
                </thead>
                <tbody className="num-tabular divide-y divide-slate-200 dark:divide-slate-800">
                  {TARGETED_SUPPORT_TOXICITY_ROWS.map((row) => (
                    <tr key={row.drugOrSupport} className="hover:bg-slate-50/70 dark:hover:bg-slate-900/50">
                      <td className="px-3 py-2.5 align-top">
                        <span className={`inline-block rounded-md px-2 py-0.5 text-[11px] font-extrabold ${getToneBadgeClasses(row.tone)}`}>
                          {row.drugOrSupport}
                        </span>
                      </td>
                      <td className="px-3 py-2.5 align-top text-slate-700 dark:text-slate-300">{row.mechanismProfile}</td>
                      <td className="px-3 py-2.5 align-top font-semibold text-slate-900 dark:text-slate-100">{row.managementAndReduction}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>
        </div>
      )}

      {/* 3. SURVEILLANCE NSCL-17, POST-ADAURA & SPECIAL POPULATIONS */}
      {subTab === 'surveillance_special' && (
        <div className="space-y-4">
          <section className="rounded-2xl border border-slate-200 bg-white p-4 shadow-xs sm:p-5 dark:border-slate-800 dark:bg-[#111827]">
            <h2 className="text-sm font-extrabold text-slate-900 dark:text-white">
              Lịch Theo dõi Chuẩn (NSCL-17) &amp; Xử trí Tái phát Liên quan ADAURA
            </h2>
            <div className="mt-3 overflow-x-auto rounded-xl border border-slate-200 dark:border-slate-800">
              <table className="w-full min-w-[700px] border-collapse text-left text-xs">
                <thead>
                  <tr className="bg-slate-100 text-[11px] font-extrabold text-slate-700 uppercase dark:bg-slate-800/90 dark:text-slate-200">
                    <th className="px-3 py-2.5">Nhóm Bệnh nhân</th>
                    <th className="px-3 py-2.5">Lịch Khám &amp; CT Ngực</th>
                    <th className="px-3 py-2.5">Quy tắc Hình ảnh, MRD &amp; Sống sót (NSCL-G)</th>
                  </tr>
                </thead>
                <tbody className="num-tabular divide-y divide-slate-200 dark:divide-slate-800">
                  {SURVEILLANCE_ROWS.map((row) => (
                    <tr key={row.group} className="hover:bg-slate-50/70 dark:hover:bg-slate-900/50">
                      <td className="px-3 py-2.5 align-top">
                        <span className={`inline-block rounded-md px-2 py-0.5 text-[11px] font-extrabold ${getToneBadgeClasses(row.tone)}`}>
                          {row.group}
                        </span>
                      </td>
                      <td className="px-3 py-2.5 align-top font-bold text-slate-900 dark:text-slate-100">{row.ctSchedule}</td>
                      <td className="px-3 py-2.5 align-top text-slate-700 dark:text-slate-300">{row.goldenRules}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <div className="mt-3 grid grid-cols-1 gap-3 lg:grid-cols-2">
              {POST_ADAURA_RELAPSE_RULES.map((rule) => (
                <div
                  key={rule.timing}
                  className={`rounded-xl border p-3.5 ${getToneCardClasses(rule.tone)}`}
                >
                  <span className={`inline-block rounded-md px-2 py-0.5 text-[11px] font-extrabold ${getToneBadgeClasses(rule.tone)}`}>
                    {rule.timing}
                  </span>
                  <p className="mt-2 text-xs font-bold text-slate-900 dark:text-white">{rule.biology}</p>
                  <p className="num-tabular mt-1 text-xs leading-relaxed text-slate-700 dark:text-slate-300">
                    {rule.management}
                  </p>
                </div>
              ))}
            </div>
          </section>

          {/* 5 Special Populations + Chronotherapy */}
          <section className="rounded-2xl border border-slate-200 bg-white p-4 shadow-xs sm:p-5 dark:border-slate-800 dark:bg-[#111827]">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h3 className="text-sm font-extrabold text-slate-900 dark:text-white">
                Quản lý 5 Nhóm Bệnh nhân Đặc biệt &amp; Thời khắc Trị liệu (Chronotherapy &lt; 15:00)
              </h3>
              <span className="inline-flex items-center gap-1 rounded-full bg-emerald-100 px-2.5 py-0.5 text-[11px] font-extrabold text-emerald-800 dark:bg-emerald-500/20 dark:text-emerald-200">
                <Clock className="h-3.5 w-3.5" />
                Truyền Hóa-ICI trước 15:00 → HR OS 0,45!
              </span>
            </div>
            <div className="mt-3 space-y-2.5">
              {SPECIAL_POPULATION_ROWS.map((row) => (
                <div
                  key={row.population}
                  className={`rounded-xl border p-3.5 ${getToneCardClasses(row.tone)}`}
                >
                  <span className={`inline-block rounded-md px-2 py-0.5 text-[11px] font-extrabold ${getToneBadgeClasses(row.tone)}`}>
                    {row.population}
                  </span>
                  <div className="num-tabular mt-2 grid grid-cols-1 gap-2.5 text-xs lg:grid-cols-2">
                    <p className="leading-relaxed text-slate-700 dark:text-slate-300">
                      <strong className="text-slate-900 dark:text-white">Bằng chứng:</strong> {row.evidence}
                    </p>
                    <p className="rounded-lg bg-white/85 p-2.5 leading-relaxed font-semibold text-slate-900 ring-1 ring-slate-200/70 dark:bg-slate-900/75 dark:text-slate-100 dark:ring-slate-800">
                      <strong className="text-emerald-800 dark:text-emerald-300">Thực hành tối ưu:</strong>{' '}
                      {row.recommendation}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </section>
        </div>
      )}

      {/* 4. VIETNAM BHYT, DRUG AVAILABILITY & HTA */}
      {subTab === 'vietnam_bhyt' && (
        <section className="rounded-2xl border border-slate-200 bg-white p-4 shadow-xs sm:p-5 dark:border-slate-800 dark:bg-[#111827]">
          <h2 className="text-sm font-extrabold text-slate-900 dark:text-white">
            🇻🇳 Thực hành Lâm sàng, Khả dụng Thuốc, BHYT &amp; Kinh tế Dược tại Việt Nam (2025–2026)
          </h2>
          <p className="mt-1 text-xs text-slate-600 dark:text-slate-300">
            Tổng hợp trực tiếp từ BV Ung Bướu TP.HCM (VATS/uVATS &gt;90%, ERAS xuất viện ngày 3–5), BV Chợ Rẫy, BV K, BVTW Huế, ĐHY Hà Nội &amp; BV ĐHYD TP.HCM.
          </p>

          <div className="num-tabular mt-3 grid grid-cols-1 gap-2.5 md:grid-cols-3">
            <div className="rounded-xl border border-emerald-300 bg-emerald-50/75 p-3 text-xs dark:border-emerald-500/40 dark:bg-emerald-950/30">
              <span className="font-extrabold text-emerald-800 uppercase dark:text-emerald-300">
                Thông tư 39/2024/TT-BYT
              </span>
              <p className="mt-1 font-bold text-slate-900 dark:text-white">
                BHYT chi trả xét nghiệm EGFR cho TẤT CẢ các giai đoạn (bãi bỏ giới hạn GĐ III–IV)!
              </p>
            </div>
            <div className="rounded-xl border border-orange-300 bg-orange-50/75 p-3 text-xs dark:border-orange-500/40 dark:bg-orange-950/30">
              <span className="font-extrabold text-orange-900 uppercase dark:text-orange-300">
                HTA Ceritinib 1L (ĐHY HN 10/2025)
              </span>
              <p className="mt-1 font-bold text-slate-900 dark:text-white">
                Chiến lược ÁP ĐẢO (DOMINANT): Tiết kiệm −113,32 triệu VND (+0,69 QALY) so với Pem+Plat; BHYT trả 50% tiết kiệm Quỹ −33,65 tỷ VND/5 năm!
              </p>
            </div>
            <div className="rounded-xl border border-sky-300 bg-sky-50/75 p-3 text-xs dark:border-sky-500/40 dark:bg-sky-950/30">
              <span className="font-extrabold text-sky-900 uppercase dark:text-sky-300">
                Số liệu BVUB TP.HCM (2024–10T/2025)
              </span>
              <p className="mt-1 font-bold text-slate-900 dark:text-white">
                EGFR 39% / 36% · ALK 6,0% / 4,6% · PD-L1 (&lt;1%: 30,6%; 1–49%: 39,9%; ≥50%: 29,5%).
              </p>
            </div>
          </div>

          <div className="mt-3 overflow-x-auto rounded-xl border border-slate-200 dark:border-slate-800">
            <table className="w-full min-w-[740px] border-collapse text-left text-xs">
              <thead>
                <tr className="bg-slate-100 text-[11px] font-extrabold text-slate-700 uppercase dark:bg-slate-800/90 dark:text-slate-200">
                  <th className="px-3 py-2.5">Nhóm Thuốc / Xét nghiệm</th>
                  <th className="px-3 py-2.5">Phê duyệt &amp; Lưu hành VN</th>
                  <th className="px-3 py-2.5">BHYT &amp; Lưu ý Lâm sàng</th>
                  <th className="px-3 py-2.5">Nguồn</th>
                </tr>
              </thead>
              <tbody className="num-tabular divide-y divide-slate-200 dark:divide-slate-800">
                {VN_BHYT_ACCESS_ROWS.map((row) => (
                  <tr key={row.item} className="hover:bg-slate-50/70 dark:hover:bg-slate-900/50">
                    <td className="px-3 py-2.5 align-top">
                      <span className={`inline-block rounded-md px-2 py-0.5 text-[11px] font-extrabold ${getToneBadgeClasses(row.tone)}`}>
                        {row.item}
                      </span>
                    </td>
                    <td className="px-3 py-2.5 align-top font-semibold text-slate-900 dark:text-slate-100">
                      {row.approvalStatus}
                    </td>
                    <td className="px-3 py-2.5 align-top text-slate-700 dark:text-slate-300">
                      {row.bhytAndClinicalNotes}
                    </td>
                    <td className="px-3 py-2.5 align-top text-[11px] font-semibold text-slate-500 dark:text-slate-400">
                      {row.source}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>
      )}

      {/* 5. SOURCE ERRATA (11 VERIFIED CORRECTIONS) */}
      {subTab === 'errata' && (
        <section className="rounded-2xl border border-rose-200 bg-white p-4 shadow-xs sm:p-5 dark:border-rose-500/30 dark:bg-[#111827]">
          <div className="flex items-start gap-2">
            <AlertTriangle className="mt-0.5 h-5 w-5 shrink-0 text-rose-600 dark:text-rose-400" />
            <div>
              <h2 className="text-sm font-extrabold text-slate-900 dark:text-white">
                Phụ lục Đính chính Nguồn (11 Source Errata &amp; Xung đột Tài liệu từ 41 PDF gốc)
              </h2>
              <p className="text-xs text-slate-600 dark:text-slate-400">
                Các lỗi in ấn, tráo chú thích, sai lệch slide đã được thẩm định trực tiếp trên 3.019 trang gốc để tránh chép nhầm khi ôn thi hoặc thực hành.
              </p>
            </div>
          </div>

          <div className="mt-3 overflow-x-auto rounded-xl border border-slate-200 dark:border-slate-800">
            <table className="w-full min-w-[740px] border-collapse text-left text-xs">
              <thead>
                <tr className="bg-rose-50 text-[11px] font-extrabold text-rose-900 uppercase dark:bg-rose-950/50 dark:text-rose-200">
                  <th className="px-3 py-2.5">Tài liệu Nguồn</th>
                  <th className="px-3 py-2.5">Lỗi / Xung đột Phát hiện</th>
                  <th className="px-3 py-2.5">Sự thật Chuẩn xác Cần Ghi nhớ</th>
                </tr>
              </thead>
              <tbody className="num-tabular divide-y divide-slate-200 dark:divide-slate-800">
                {SOURCE_ERRATA_ROWS.map((row) => (
                  <tr key={row.sourceRef} className="hover:bg-slate-50/70 dark:hover:bg-slate-900/50">
                    <td className="px-3 py-2.5 align-top font-extrabold text-slate-900 dark:text-white">
                      {row.sourceRef}
                    </td>
                    <td className="px-3 py-2.5 align-top text-rose-800 dark:text-rose-300">
                      {row.errorFound}
                    </td>
                    <td className="px-3 py-2.5 align-top font-bold text-emerald-800 dark:text-emerald-300">
                      {row.verifiedTruth}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>
      )}
    </div>
  );
}
