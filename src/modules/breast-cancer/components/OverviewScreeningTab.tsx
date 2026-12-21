import { useMemo, useState } from 'react';
import {
  AlertOctagon,
  Compass,
  Globe,
  Microscope,
  ScanLine,
  Sparkles,
} from 'lucide-react';
import { evaluateBreastScreening } from '../calculations';
import {
  BENIGN_DUPONT_PAGE_ROWS,
  BREAST_EPI_CARDS,
  BREAST_RISK_FACTOR_ROWS,
  GENETIC_PENETRANCE_ROWS,
  RISK_MODELS_AND_CHEMOPREV,
  SCREENING_BIASES_HARMS,
  SCREENING_MODALITIES_6,
  SCREENING_PROFILE_OPTIONS,
} from '../data/overviewData';
import type { ScreeningProfileId } from '../types';
import { getBreastToneBadge, getBreastToneCard } from './toneStyles';

type OverviewSubTab = 'screening_ai' | 'epi_genetics' | 'benign';

export function OverviewScreeningTab() {
  const [subTab, setSubTab] = useState<OverviewSubTab>('screening_ai');
  const [profileId, setProfileId] = useState<ScreeningProfileId>('brca1');

  const plan = useMemo(() => evaluateBreastScreening(profileId), [profileId]);

  return (
    <div className="space-y-4">
      {/* Sub-tabs */}
      <div className="flex flex-wrap items-center gap-2 rounded-2xl border border-slate-200 bg-white p-2 shadow-2xs dark:border-slate-800 dark:bg-[#111827]">
        {[
          { id: 'screening_ai' as const, label: 'Tầm soát Phân tầng, AI Breast-Expert & Mặt trái', icon: ScanLine },
          { id: 'epi_genetics' as const, label: 'Dịch tễ VN, Di truyền (BRCA/TP53) & Hóa dự phòng', icon: Globe },
          { id: 'benign' as const, label: 'Bệnh học Lành tính (Dupont–Page) & Đặc thù', icon: Microscope },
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

      {/* 1. SCREENING INTERACTIVE PLANNER + MODALITIES + AI + HARMS */}
      {subTab === 'screening_ai' && (
        <div className="space-y-4">
          <section className="rounded-2xl border border-slate-200 bg-white p-4 shadow-xs sm:p-5 dark:border-slate-800 dark:bg-[#111827]">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex items-center gap-2">
                <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-rose-100 text-rose-700 dark:bg-rose-500/20 dark:text-rose-300">
                  <Compass className="h-5 w-5" />
                </div>
                <div>
                  <h2 className="text-sm font-extrabold text-slate-900 dark:text-white">
                    Công cụ Phân tầng Nguy cơ &amp; Lịch Tầm soát Ung thư vú (NCCN v2.2025 / v3.2026)
                  </h2>
                  <p className="text-[11px] text-slate-500 dark:text-slate-400">
                    Chọn hồ sơ nguy cơ / đột biến dòng mầm để xem tuổi khởi đầu MMG, MRI, RRM, RRSO và cảnh báo phóng xạ
                  </p>
                </div>
              </div>
            </div>

            <div className="mt-3">
              <label className="block">
                <span className="block text-[11px] font-bold text-slate-600 dark:text-slate-300">
                  Chọn nhóm đối tượng / đột biến gen di truyền
                </span>
                <select
                  value={profileId}
                  onChange={(e) => setProfileId(e.target.value as ScreeningProfileId)}
                  className="mt-1 w-full rounded-xl border border-slate-200 bg-slate-50 px-3 py-2.5 text-xs font-bold text-slate-900 focus:border-rose-500 focus:bg-white focus:ring-2 focus:ring-rose-500/20 focus:outline-none dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100 dark:focus:border-rose-400 dark:focus:bg-slate-900"
                >
                  {SCREENING_PROFILE_OPTIONS.map((opt) => (
                    <option
                      key={opt.id}
                      value={opt.id}
                      className="bg-white text-slate-900 dark:bg-slate-900 dark:text-slate-100"
                    >
                      {opt.label}
                    </option>
                  ))}
                </select>
              </label>
            </div>

            <div className={`mt-4 rounded-2xl border-2 p-4 ${getBreastToneCard(plan.tone)}`}>
              <div className="flex flex-wrap items-center justify-between gap-2">
                <h3 className="text-sm font-black text-slate-900 dark:text-white">{plan.title}</h3>
                <span className={`num-tabular rounded-full px-2.5 py-0.5 text-[11px] font-extrabold ${getBreastToneBadge(plan.tone)}`}>
                  {plan.lifetimeRiskLabel}
                </span>
              </div>

              {plan.redFlag && (
                <div className="mt-3 flex items-start gap-2 rounded-xl border-2 border-rose-500 bg-rose-600 p-3 text-xs font-bold text-white dark:bg-rose-950 dark:text-rose-100">
                  <AlertOctagon className="mt-0.5 h-4 w-4 shrink-0" />
                  <span>{plan.redFlag}</span>
                </div>
              )}

              <div className="num-tabular mt-3 grid grid-cols-1 gap-2.5 md:grid-cols-2">
                <div className="rounded-xl bg-white/90 p-3 ring-1 ring-slate-200/80 dark:bg-slate-900/80 dark:ring-slate-800">
                  <span className="text-[10.5px] font-extrabold text-rose-700 uppercase dark:text-rose-300">
                    Nhũ ảnh (MMG / DBT)
                  </span>
                  <p className="mt-1 text-xs leading-relaxed font-bold text-slate-900 dark:text-slate-100">
                    {plan.mmgStart}
                  </p>
                </div>
                <div className="rounded-xl bg-white/90 p-3 ring-1 ring-slate-200/80 dark:bg-slate-900/80 dark:ring-slate-800">
                  <span className="text-[10.5px] font-extrabold text-purple-700 uppercase dark:text-purple-300">
                    Cộng hưởng từ Vú (MRI có thuốc)
                  </span>
                  <p className="mt-1 text-xs leading-relaxed font-bold text-slate-900 dark:text-slate-100">
                    {plan.mriStart}
                  </p>
                </div>
                <div className="rounded-xl bg-white/90 p-3 ring-1 ring-slate-200/80 dark:bg-slate-900/80 dark:ring-slate-800">
                  <span className="text-[10.5px] font-extrabold text-sky-700 uppercase dark:text-sky-300">
                    Khám Lâm sàng &amp; Ung thư Liên quan
                  </span>
                  <p className="mt-1 text-xs leading-relaxed text-slate-800 dark:text-slate-200">
                    {plan.clinicalExamAndOther}
                  </p>
                </div>
                <div className="rounded-xl bg-white/90 p-3 ring-1 ring-slate-200/80 dark:bg-slate-900/80 dark:ring-slate-800">
                  <span className="text-[10.5px] font-extrabold text-emerald-700 uppercase dark:text-emerald-300">
                    Dự phòng (RRM / RRSO / Hóa dự phòng)
                  </span>
                  <p className="mt-1 text-xs leading-relaxed text-slate-800 dark:text-slate-200">
                    {plan.preventionAction}
                  </p>
                </div>
              </div>
            </div>
          </section>

          {/* AI MASAI & Vietnam Breast-Expert */}
          <div className="grid grid-cols-1 gap-3 lg:grid-cols-2">
            <div className="rounded-2xl border border-purple-200 bg-purple-50/60 p-4 dark:border-purple-500/30 dark:bg-purple-950/25">
              <div className="flex items-center gap-1.5 text-xs font-extrabold text-purple-900 uppercase dark:text-purple-200">
                <Sparkles className="h-4 w-4" />
                AI Tầm soát Toàn cầu (MASAI — Lancet Oncol 2023)
              </div>
              <p className="num-tabular mt-1.5 text-xs leading-relaxed text-slate-800 dark:text-slate-200">
                Đọc hỗ trợ bằng AI (Second Reader / Triage) <strong>tăng tỷ lệ phát hiện ung thư +20–29%</strong> (6,1 vs 5,1/1.000) đồng thời <strong>giảm ~44,3% khối lượng đọc phim</strong> mà không tăng dương tính giả!
              </p>
            </div>
            <div className="rounded-2xl border border-rose-200 bg-rose-50/60 p-4 dark:border-rose-500/30 dark:bg-rose-950/25">
              <div className="flex items-center gap-1.5 text-xs font-extrabold text-rose-900 uppercase dark:text-rose-200">
                <Sparkles className="h-4 w-4" />
                🇻🇳 Phần mềm AI Việt Nam: Breast-Expert (Bộ Y tế / BV K)
              </div>
              <p className="num-tabular mt-1.5 text-xs leading-relaxed text-slate-800 dark:text-slate-200">
                Huấn luyện trên <strong>15.040 phim DICOM chuẩn hóa tại VN</strong> (CNN Ensemble) đạt <strong>mAUC = 0,9199</strong> (Ác tính/Không ác tính AUC 0,8976). Ngoại kiểm mù đôi lâm sàng (N=96): <strong>Độ nhạy 98,1%, Độ đặc hiệu 74,4%</strong>!
              </p>
            </div>
          </div>

          {/* 6 Imaging Modalities Table */}
          <section className="rounded-2xl border border-slate-200 bg-white p-4 shadow-xs sm:p-5 dark:border-slate-800 dark:bg-[#111827]">
            <h3 className="text-sm font-extrabold text-slate-900 dark:text-white">
              So sánh 6 Phương tiện Tầm soát &amp; Chẩn đoán Hình ảnh Tuyến vú
            </h3>
            <div className="mt-3 overflow-x-auto rounded-xl border border-slate-200 dark:border-slate-800">
              <table className="w-full min-w-[700px] border-collapse text-left text-xs">
                <thead>
                  <tr className="bg-slate-100 text-[11px] font-extrabold text-slate-700 uppercase dark:bg-slate-800/90 dark:text-slate-200">
                    <th className="px-3 py-2.5">Phương tiện</th>
                    <th className="px-3 py-2.5">Độ nhạy / Đặc hiệu</th>
                    <th className="px-3 py-2.5">Ưu điểm Nổi bật</th>
                    <th className="px-3 py-2.5">Hạn chế &amp; Chỉ định</th>
                  </tr>
                </thead>
                <tbody className="num-tabular divide-y divide-slate-200 dark:divide-slate-800">
                  {SCREENING_MODALITIES_6.map((m) => (
                    <tr key={m.modality} className="hover:bg-slate-50/70 dark:hover:bg-slate-900/50">
                      <td className="px-3 py-2.5 align-top">
                        <span className={`inline-block rounded-md px-2 py-0.5 text-[11px] font-extrabold ${getBreastToneBadge(m.tone)}`}>
                          {m.modality}
                        </span>
                      </td>
                      <td className="px-3 py-2.5 align-top font-bold text-slate-900 dark:text-slate-100">{m.sensSpec}</td>
                      <td className="px-3 py-2.5 align-top text-slate-700 dark:text-slate-300">{m.pros}</td>
                      <td className="px-3 py-2.5 align-top text-slate-600 dark:text-slate-400">{m.cons}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>

          {/* Harms & Biases */}
          <section className="rounded-2xl border border-slate-200 bg-white p-4 shadow-xs sm:p-5 dark:border-slate-800 dark:bg-[#111827]">
            <h3 className="text-sm font-extrabold text-slate-900 dark:text-white">
              Mặt trái của Tầm soát, Các Thiên kiến (Biases) &amp; Bằng chứng LMIC (Mumbai RCT)
            </h3>
            <div className="mt-3 grid grid-cols-1 gap-2.5 md:grid-cols-2 lg:grid-cols-3">
              {SCREENING_BIASES_HARMS.map((b) => (
                <div
                  key={b.term}
                  className="rounded-xl border border-slate-200 bg-slate-50/70 p-3 text-xs dark:border-slate-800 dark:bg-slate-900/55"
                >
                  <strong className="text-rose-800 dark:text-rose-300">{b.term}</strong>
                  <p className="num-tabular mt-1 leading-relaxed text-slate-700 dark:text-slate-300">{b.detail}</p>
                </div>
              ))}
            </div>
          </section>
        </div>
      )}

      {/* 2. EPIDEMIOLOGY, ANATOMY, RISK FACTORS, GENETICS & CHEMOPREVENTION */}
      {subTab === 'epi_genetics' && (
        <div className="space-y-4">
          <div className="grid grid-cols-1 gap-3 md:grid-cols-2">
            {BREAST_EPI_CARDS.map((card) => (
              <div
                key={card.region}
                className={`rounded-2xl border p-4 shadow-2xs ${getBreastToneCard(card.tone)}`}
              >
                <span className={`inline-block rounded-md px-2 py-0.5 text-[10.5px] font-extrabold ${getBreastToneBadge(card.tone)}`}>
                  {card.region}
                </span>
                <p className="num-tabular mt-2 text-sm font-black text-slate-900 dark:text-white">{card.headline}</p>
                <p className="num-tabular mt-1 text-xs leading-relaxed text-slate-700 dark:text-slate-300">{card.detail}</p>
              </div>
            ))}
          </div>

          {/* Genetics Penetrance & Mainstreaming 5-step */}
          <section className="rounded-2xl border border-slate-200 bg-white p-4 shadow-xs sm:p-5 dark:border-slate-800 dark:bg-[#111827]">
            <h3 className="text-sm font-extrabold text-slate-900 dark:text-white">
              Di truyền học Ung thư vú (5–10% dòng mầm — NCCN v3.2026) &amp; Quy trình Mainstreaming 5 bước
            </h3>
            <p className="mt-1.5 rounded-xl border border-sky-200 bg-sky-50/70 p-3 text-xs leading-relaxed text-slate-800 dark:border-sky-500/30 dark:bg-sky-950/30 dark:text-slate-200">
              <strong>Mô hình Mainstreaming 5 bước tại khoa lâm sàng:</strong> (1) Xác định đối tượng → (2) Tư vấn cơ bản trước XN → (3) Xét nghiệm panel đa gen → (4) Phiên giải kết quả (<strong>PV/LPV</strong> vs <strong>Lành tính</strong> vs <strong>VUS — TUYỆT ĐỐI KHÔNG xử trí lâm sàng như PV!</strong>) → (5) Cá thể hóa điều trị (PARPi/PT) &amp; <strong>xét nghiệm tầng thác (cascade testing)</strong> cho thân nhân.
            </p>
            <div className="mt-3 overflow-x-auto rounded-xl border border-slate-200 dark:border-slate-800">
              <table className="w-full min-w-[740px] border-collapse text-left text-xs">
                <thead>
                  <tr className="bg-slate-100 text-[11px] font-extrabold text-slate-700 uppercase dark:bg-slate-800/90 dark:text-slate-200">
                    <th className="px-3 py-2">Gen (Tầng)</th>
                    <th className="px-3 py-2">Nguy cơ UT vú suốt đời</th>
                    <th className="px-3 py-2">Ung thư liên quan khác</th>
                    <th className="px-3 py-2">Quản lý Chuẩn NCCN v3.2026</th>
                  </tr>
                </thead>
                <tbody className="num-tabular divide-y divide-slate-200 dark:divide-slate-800">
                  {GENETIC_PENETRANCE_ROWS.map((row) => (
                    <tr key={row.gene} className="hover:bg-slate-50/70 dark:hover:bg-slate-900/50">
                      <td className="px-3 py-2 align-top">
                        <span className={`inline-block rounded-md px-2 py-0.5 text-[11px] font-extrabold ${getBreastToneBadge(row.tone)}`}>
                          {row.gene} ({row.tier})
                        </span>
                      </td>
                      <td className="px-3 py-2 align-top font-bold text-slate-900 dark:text-slate-100">{row.breastRisk}</td>
                      <td className="px-3 py-2 align-top text-slate-700 dark:text-slate-300">{row.otherCancers}</td>
                      <td className="px-3 py-2 align-top text-slate-700 dark:text-slate-300">{row.management}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>

          {/* Risk Factors + Risk Models & Chemoprevention */}
          <section className="rounded-2xl border border-slate-200 bg-white p-4 shadow-xs sm:p-5 dark:border-slate-800 dark:bg-[#111827]">
            <h3 className="text-sm font-extrabold text-slate-900 dark:text-white">
              8 Nhóm Yếu tố Nguy cơ (RR), 4 Mô hình Dự báo &amp; Hóa dự phòng (BabyTam / AI / SERM)
            </h3>
            <div className="mt-3 overflow-x-auto rounded-xl border border-slate-200 dark:border-slate-800">
              <table className="w-full min-w-[660px] border-collapse text-left text-xs">
                <thead>
                  <tr className="bg-slate-100 text-[11px] font-extrabold text-slate-700 uppercase dark:bg-slate-800/90 dark:text-slate-200">
                    <th className="px-3 py-2">Yếu tố Nguy cơ</th>
                    <th className="px-3 py-2">Nguy cơ Tương đối (RR)</th>
                    <th className="px-3 py-2">Cơ chế Sinh bệnh học</th>
                  </tr>
                </thead>
                <tbody className="num-tabular divide-y divide-slate-200 dark:divide-slate-800">
                  {BREAST_RISK_FACTOR_ROWS.map((row) => (
                    <tr key={row.group} className="hover:bg-slate-50/70 dark:hover:bg-slate-900/50">
                      <td className="px-3 py-2 align-top">
                        <span className={`inline-block rounded-md px-2 py-0.5 text-[11px] font-extrabold ${getBreastToneBadge(row.tone)}`}>
                          {row.group}
                        </span>
                      </td>
                      <td className="px-3 py-2 align-top font-bold text-slate-900 dark:text-slate-100">{row.rr}</td>
                      <td className="px-3 py-2 align-top text-slate-700 dark:text-slate-300">{row.mechanism}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <div className="mt-4 grid grid-cols-1 gap-3 lg:grid-cols-2">
              <div className="rounded-xl border border-slate-200 bg-slate-50/70 p-3.5 text-xs dark:border-slate-800 dark:bg-slate-900/55">
                <strong className="text-slate-900 uppercase dark:text-white">4 Mô hình Dự báo Nguy cơ</strong>
                <ul className="num-tabular mt-2 space-y-1.5 leading-relaxed text-slate-700 dark:text-slate-300">
                  {RISK_MODELS_AND_CHEMOPREV.models.map((m) => (
                    <li key={m}>• {m}</li>
                  ))}
                </ul>
              </div>
              <div className="rounded-xl border border-emerald-200 bg-emerald-50/60 p-3.5 text-xs dark:border-emerald-500/30 dark:bg-emerald-950/25">
                <strong className="text-emerald-900 uppercase dark:text-emerald-200">
                  Hóa dự phòng (Chemoprevention — Dữ liệu Bản lề)
                </strong>
                <ul className="num-tabular mt-2 space-y-1.5 leading-relaxed text-slate-800 dark:text-slate-200">
                  {RISK_MODELS_AND_CHEMOPREV.chemoprev.map((c) => (
                    <li key={c}>• {c}</li>
                  ))}
                </ul>
              </div>
            </div>
          </section>
        </div>
      )}

      {/* 3. BENIGN BREAST DISEASE (DUPONT & PAGE) */}
      {subTab === 'benign' && (
        <section className="rounded-2xl border border-slate-200 bg-white p-4 shadow-xs sm:p-5 dark:border-slate-800 dark:bg-[#111827]">
          <h2 className="text-sm font-extrabold text-slate-900 dark:text-white">
            Phân loại Nguy cơ Tổn thương Lành tính (Dupont &amp; Page) &amp; Các Bất thường Đặc thù
          </h2>
          <div className="mt-3 overflow-x-auto rounded-xl border border-slate-200 dark:border-slate-800">
            <table className="w-full min-w-[720px] border-collapse text-left text-xs">
              <thead>
                <tr className="bg-slate-100 text-[11px] font-extrabold text-slate-700 uppercase dark:bg-slate-800/90 dark:text-slate-200">
                  <th className="px-3 py-2.5">Nhóm Bệnh học</th>
                  <th className="px-3 py-2.5">Tổn thương Đại diện</th>
                  <th className="px-3 py-2.5">Nguy cơ (RR)</th>
                  <th className="px-3 py-2.5">Xử trí Lâm sàng Chuẩn</th>
                </tr>
              </thead>
              <tbody className="num-tabular divide-y divide-slate-200 dark:divide-slate-800">
                {BENIGN_DUPONT_PAGE_ROWS.map((row) => (
                  <tr key={row.group} className="hover:bg-slate-50/70 dark:hover:bg-slate-900/50">
                    <td className="px-3 py-2.5 align-top">
                      <span className={`inline-block rounded-md px-2 py-0.5 text-[11px] font-extrabold ${getBreastToneBadge(row.tone)}`}>
                        {row.group}
                      </span>
                    </td>
                    <td className="px-3 py-2.5 align-top text-slate-700 dark:text-slate-300">{row.lesions}</td>
                    <td className="px-3 py-2.5 align-top font-black text-rose-700 dark:text-rose-300">{row.rr}</td>
                    <td className="px-3 py-2.5 align-top font-semibold text-slate-900 dark:text-slate-100">{row.action}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="mt-4 grid grid-cols-1 gap-3 md:grid-cols-3 text-xs">
            <div className="rounded-xl border border-amber-200 bg-amber-50/70 p-3 dark:border-amber-500/30 dark:bg-amber-950/25">
              <strong className="text-amber-900 dark:text-amber-200">Tiết dịch núm vú bệnh lý</strong>
              <p className="mt-1 leading-relaxed text-slate-700 dark:text-slate-300">
                Tự phát, một bên, một lỗ ống, trong suốt như nước hoặc lẫn máu → MMG + US sau quầng vú → MRI nếu âm → cắt ống chọn lọc/VAB. (Dịch xanh đục nhiều lỗ khi bóp thường lành tính).
              </p>
            </div>
            <div className="rounded-xl border border-rose-200 bg-rose-50/70 p-3 dark:border-rose-500/30 dark:bg-rose-950/25">
              <strong className="text-rose-900 dark:text-rose-200">Thay đổi da vú (Paget / IBC)</strong>
              <p className="mt-1 leading-relaxed text-slate-700 dark:text-slate-300">
                Loét/chàm núm vú (Paget) hoặc da cam ≥1/3 vú &lt;6 tháng (IBC) → Bắt buộc <strong>skin punch biopsy</strong> (≥2 vị trí cho IBC)! Không trì hoãn quá 1–2 tuần kháng sinh nếu viêm vú không đỡ.
              </p>
            </div>
            <div className="rounded-xl border border-purple-200 bg-purple-50/70 p-3 dark:border-purple-500/30 dark:bg-purple-950/25">
              <strong className="text-purple-900 dark:text-purple-200">Túi độn nhám &amp; BIA-ALCL</strong>
              <p className="mt-1 leading-relaxed text-slate-700 dark:text-slate-300">
                Tụ dịch muộn &gt;1 năm sau đặt túi nhám (textured) → chọc dịch tế bào dòng chảy + <strong>CD30(+) / ALK(−)</strong> loại trừ BIA-ALCL, hoặc sinh thiết bao xơ loại trừ BIA-SCC.
              </p>
            </div>
          </div>
        </section>
      )}
    </div>
  );
}
