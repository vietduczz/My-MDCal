import { useMemo, useState } from 'react';
import {
  Activity,
  AlertOctagon,
  Calendar,
  Globe,
  ShieldAlert,
  Stethoscope,
} from 'lucide-react';
import { evaluateTdxdIldAction } from '../calculations';
import {
  ADC_3_PROFILES,
  BCRL_STAGING_ROCKSON,
  BCRL_SURGERY_KUNG_4,
  PREGNANCY_PABC_ROWS,
  RARE_CLINICAL_ENTITIES_5,
  SUPPORTIVE_CARE_CARDS,
  SURVEILLANCE_BINV17_ROWS,
  VIETNAM_BVK_QUALITY_PILLARS,
} from '../data/specialSafetyData';
import type { TdxdIldGrade, TdxdRecoveryBucket } from '../types';
import { getBreastToneBadge, getBreastToneCard } from './toneStyles';

type SpecialSubTab = 'tdxd_support' | 'male_pabc_rare' | 'bcrl' | 'surv_vn';

export function SpecialSafetyTab() {
  const [subTab, setSubTab] = useState<SpecialSubTab>('tdxd_support');

  // T-DXd ILD 5S calculator state
  const [ildGrade, setIldGrade] = useState<TdxdIldGrade>('grade1');
  const [onsetAfterDay22, setOnsetAfterDay22] = useState(true);
  const [recoveryBucket, setRecoveryBucket] = useState<TdxdRecoveryBucket>('29_49d');

  const ildResult = useMemo(
    () =>
      evaluateTdxdIldAction({
        grade: ildGrade,
        onsetAfterDay22,
        recoveryBucket,
      }),
    [ildGrade, onsetAfterDay22, recoveryBucket]
  );

  return (
    <div className="space-y-4">
      {/* Sub-tabs */}
      <div className="flex flex-wrap items-center gap-2 rounded-2xl border border-slate-200 bg-white p-2 shadow-2xs dark:border-slate-800 dark:bg-[#111827]">
        {[
          { id: 'tdxd_support' as const, label: 'Chặn đứng ILD T-DXd (5S), 3 ADC & Hỗ trợ BrightPink', icon: ShieldAlert },
          { id: 'male_pabc_rare' as const, label: 'Nam giới, Thai kỳ (PABC/POSITIVE) & 5 Thể Hiếm', icon: Stethoscope },
          { id: 'bcrl' as const, label: 'Phù Bạch huyết (BCRL), CDT & Phẫu thuật Kung 2017', icon: Activity },
          { id: 'surv_vn' as const, label: 'Theo dõi BINV-17/28 & 🇻🇳 13 Tiêu chuẩn BV K', icon: Globe },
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

      {/* 1. T-DXd ILD 5S CALCULATOR + 3 ADCs + SUPPORTIVE CARE */}
      {subTab === 'tdxd_support' && (
        <div className="space-y-4">
          <section className="rounded-2xl border border-slate-200 bg-white p-4 shadow-xs sm:p-5 dark:border-slate-800 dark:bg-[#111827]">
            <h2 className="text-sm font-extrabold text-slate-900 dark:text-white">
              Công cụ Xử trí Bắt buộc Viêm Phổi Kẽ (ILD) do T-DXd (Quy tắc 5S — FDA / NCCN v2.2026)
            </h2>
            <p className="text-[11px] text-slate-500 dark:text-slate-400">
              Tỷ lệ ILD do T-DXd ~12–15%, tử vong ~1–2% nếu xử trí muộn → Chặn đứng ngay từ Độ 1!
            </p>

            <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-3">
              <label className="block">
                <span className="block text-[11px] font-bold text-slate-600 dark:text-slate-300">
                  Phân độ ILD (CTCAE)
                </span>
                <select
                  value={ildGrade}
                  onChange={(e) => setIldGrade(e.target.value as TdxdIldGrade)}
                  className="mt-1 w-full rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-xs font-bold text-slate-900 focus:border-rose-500 focus:bg-white focus:outline-none dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100 dark:focus:bg-slate-900"
                >
                  <option value="grade1" className="bg-white text-slate-900 dark:bg-slate-900 dark:text-slate-100">
                    Độ 1: Không triệu chứng (chỉ phát hiện trên CT)
                  </option>
                  <option value="grade2_plus" className="bg-white text-slate-900 dark:bg-slate-900 dark:text-slate-100">
                    Độ ≥ 2: Có triệu chứng (ho, khó thở, tụt SpO₂)
                  </option>
                </select>
              </label>

              {ildGrade === 'grade1' && (
                <>
                  <label className="block">
                    <span className="block text-[11px] font-bold text-slate-600 dark:text-slate-300">
                      Thời điểm khởi phát ILD Độ 1
                    </span>
                    <select
                      value={onsetAfterDay22 ? 'after_22' : 'le_22'}
                      onChange={(e) => setOnsetAfterDay22(e.target.value === 'after_22')}
                      className="mt-1 w-full rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-xs font-bold text-slate-900 focus:border-rose-500 focus:bg-white focus:outline-none dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100 dark:focus:bg-slate-900"
                    >
                      <option value="le_22" className="bg-white text-slate-900 dark:bg-slate-900 dark:text-slate-100">
                        Trong vòng ≤ Ngày 22 điều trị
                      </option>
                      <option value="after_22" className="bg-white text-slate-900 dark:bg-slate-900 dark:text-slate-100">
                        Xảy ra SAU Ngày 22 điều trị
                      </option>
                    </select>
                  </label>

                  <label className="block">
                    <span className="block text-[11px] font-bold text-slate-600 dark:text-slate-300">
                      Thời gian hồi phục hoàn toàn về Độ 0
                    </span>
                    <select
                      value={recoveryBucket}
                      onChange={(e) => setRecoveryBucket(e.target.value as TdxdRecoveryBucket)}
                      className="mt-1 w-full rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-xs font-bold text-slate-900 focus:border-rose-500 focus:bg-white focus:outline-none dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100 dark:focus:bg-slate-900"
                    >
                      <option value="le_28d" className="bg-white text-slate-900 dark:bg-slate-900 dark:text-slate-100">
                        Hồi phục Độ 0 trong ≤ 28 ngày
                      </option>
                      <option value="29_49d" className="bg-white text-slate-900 dark:bg-slate-900 dark:text-slate-100">
                        Hồi phục Độ 0 sau &gt; 28 ngày (≤ 49 ngày)
                      </option>
                      <option value="gt_49d" className="bg-white text-slate-900 dark:bg-slate-900 dark:text-slate-100">
                        Chưa hồi phục sau &gt; 49 ngày từ liều cuối
                      </option>
                    </select>
                  </label>
                </>
              )}
            </div>

            <div className={`mt-4 rounded-2xl border-2 p-4 ${getBreastToneCard(ildResult.tone)}`}>
              <p className="text-sm font-black text-slate-900 dark:text-white">{ildResult.verdict}</p>
              <div className="num-tabular mt-2.5 grid grid-cols-1 gap-2.5 text-xs md:grid-cols-2">
                <div className="rounded-xl bg-white/90 p-3 ring-1 ring-slate-200/70 dark:bg-slate-900/75 dark:ring-slate-800">
                  <strong className="text-rose-800 dark:text-rose-300">Quyết định Liều T-DXd:</strong>
                  <p className="mt-1 leading-relaxed text-slate-800 dark:text-slate-200">{ildResult.doseAction}</p>
                </div>
                <div className="rounded-xl bg-white/90 p-3 ring-1 ring-slate-200/70 dark:bg-slate-900/75 dark:ring-slate-800">
                  <strong className="text-purple-800 dark:text-purple-300">Phác đồ Corticoid:</strong>
                  <p className="mt-1 leading-relaxed text-slate-800 dark:text-slate-200">{ildResult.steroidProtocol}</p>
                </div>
              </div>
              <p className="num-tabular mt-2.5 text-[11px] font-semibold text-slate-700 dark:text-slate-300">
                {ildResult.monitoringNote}
              </p>
            </div>
          </section>

          {/* 3 ADCs Toxicity Comparison */}
          <div className="grid grid-cols-1 gap-3 lg:grid-cols-3">
            {ADC_3_PROFILES.map((adc) => (
              <div key={adc.drug} className={`rounded-2xl border p-4 text-xs ${getBreastToneCard(adc.tone)}`}>
                <span className={`inline-block rounded-md px-2 py-0.5 text-[11px] font-extrabold ${getBreastToneBadge(adc.tone)}`}>
                  {adc.drug}
                </span>
                <p className="num-tabular mt-2 text-slate-800 dark:text-slate-200">
                  <strong>Độc tính đặc trưng:</strong> {adc.keyToxicities}
                </p>
                <p className="num-tabular mt-1.5 font-semibold text-slate-900 dark:text-white">
                  <strong>Dự phòng chủ động:</strong> {adc.prophylaxis}
                </p>
              </div>
            ))}
          </div>

          {/* Supportive Care & BrightPink */}
          <div className="grid grid-cols-1 gap-3 md:grid-cols-2">
            {SUPPORTIVE_CARE_CARDS.map((card) => (
              <div key={card.title} className={`rounded-2xl border p-4 text-xs ${getBreastToneCard(card.tone)}`}>
                <h3 className="font-extrabold text-slate-900 dark:text-white">{card.title}</h3>
                <p className="num-tabular mt-1.5 leading-relaxed text-slate-700 dark:text-slate-300">{card.text}</p>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* 2. MALE BREAST CANCER, PREGNANCY (PABC/POSITIVE) & 5 RARE ENTITIES */}
      {subTab === 'male_pabc_rare' && (
        <div className="space-y-4">
          {/* Male Breast Cancer Alert Card */}
          <section className="rounded-2xl border-2 border-sky-300 bg-sky-50/70 p-4 dark:border-sky-500/40 dark:bg-sky-950/30">
            <h2 className="text-sm font-extrabold text-sky-950 dark:text-sky-100">
              Ung thư Vú Nam giới (Male Breast Cancer — NCCN BINV-J)
            </h2>
            <ul className="num-tabular mt-2 space-y-1.5 text-xs leading-relaxed text-slate-800 dark:text-slate-200">
              <li>• Chiếm ~1% UTV, đỉnh 60–70t, chủ yếu <strong>IDC &gt;85%</strong> và <strong>ER+ &gt;90%</strong>. Nguy cơ rất cao ở hội chứng <strong>Klinefelter (47,XXY — RR 20–50×)</strong>.</li>
              <li>• <strong>BẮT BUỘC xét nghiệm di truyền dòng mầm</strong> cho MỌI nam giới mắc UTV (~10–15% mang đột biến, mạnh nhất <strong>BRCA2</strong>, tiếp theo BRCA1, PALB2, CHEK2).</li>
              <li className="rounded-xl border border-rose-400 bg-rose-50 p-2.5 font-bold text-rose-950 dark:border-rose-500/60 dark:bg-rose-950/45 dark:text-rose-100">
                <AlertOctagon className="mr-1.5 inline h-4 w-4 text-rose-600 dark:text-rose-400" />
                Nội tiết đầu tay duy nhất là <strong>Tamoxifen 20 mg × 5–10 năm</strong>. <strong>CHỐNG CHỈ ĐỊNH TUYỆT ĐỐI AI ĐƠN TRỊ</strong> (ức chế phản hồi âm → tăng vọt LH/FSH &amp; Testosterone/Estrogen tinh hoàn!) — nếu bắt buộc dùng AI (hoặc AI + CDK4/6i) PHẢI phối hợp <strong>Đồng vận GnRH</strong>!
              </li>
            </ul>
          </section>

          {/* Pregnancy & POSITIVE */}
          <section className="rounded-2xl border border-slate-200 bg-white p-4 shadow-xs sm:p-5 dark:border-slate-800 dark:bg-[#111827]">
            <h3 className="text-sm font-extrabold text-slate-900 dark:text-white">
              Ung thư Vú Liên quan Thai kỳ (PABC — PREG-1..2) &amp; Bảo tồn Sinh sản (BINV-C / POSITIVE)
            </h3>
            <div className="mt-3 overflow-x-auto rounded-xl border border-slate-200 dark:border-slate-800">
              <table className="w-full min-w-[680px] border-collapse text-left text-xs">
                <thead>
                  <tr className="bg-slate-100 text-[11px] font-extrabold text-slate-700 uppercase dark:bg-slate-800/90 dark:text-slate-200">
                    <th className="px-3 py-2">Thành phần</th>
                    <th className="px-3 py-2">Khuyến cáo An toàn</th>
                    <th className="px-3 py-2">🔴 Chống chỉ định &amp; Cảnh báo</th>
                  </tr>
                </thead>
                <tbody className="num-tabular divide-y divide-slate-200 dark:divide-slate-800">
                  {PREGNANCY_PABC_ROWS.map((row) => (
                    <tr key={row.area}>
                      <td className="px-3 py-2.5 align-top font-extrabold text-slate-900 dark:text-white">{row.area}</td>
                      <td className="px-3 py-2.5 align-top text-slate-800 dark:text-slate-200">{row.safe}</td>
                      <td className="px-3 py-2.5 align-top font-bold text-rose-800 dark:text-rose-300">{row.contraindicated}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>

          {/* 5 Rare Entities */}
          <section className="rounded-2xl border border-slate-200 bg-white p-4 shadow-xs sm:p-5 dark:border-slate-800 dark:bg-[#111827]">
            <h3 className="text-sm font-extrabold text-slate-900 dark:text-white">
              5 Thể Lâm sàng Hiếm &amp; Đặc biệt (Paget · Occult · Phyllodes · IBC T4d · RASB)
            </h3>
            <div className="mt-3 space-y-2.5">
              {RARE_CLINICAL_ENTITIES_5.map((row) => (
                <div key={row.entity} className={`rounded-xl border p-3.5 text-xs ${getBreastToneCard(row.tone)}`}>
                  <span className={`inline-block rounded-md px-2 py-0.5 text-[11px] font-extrabold ${getBreastToneBadge(row.tone)}`}>
                    {row.entity}
                  </span>
                  <div className="num-tabular mt-2 grid grid-cols-1 gap-2 lg:grid-cols-2">
                    <p className="text-slate-700 dark:text-slate-300">
                      <strong>Nhận diện &amp; Chẩn đoán:</strong> {row.diagnosis}
                    </p>
                    <p className="font-semibold text-slate-900 dark:text-slate-100">
                      <strong>Điều trị Chuẩn:</strong> {row.treatment}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </section>
        </div>
      )}

      {/* 3. BCRL (LYMPHEDEMA) */}
      {subTab === 'bcrl' && (
        <div className="space-y-4">
          <section className="rounded-2xl border border-slate-200 bg-white p-4 shadow-xs sm:p-5 dark:border-slate-800 dark:bg-[#111827]">
            <h2 className="text-sm font-extrabold text-slate-900 dark:text-white">
              Phù Bạch huyết Chi trên Sau Điều trị UTV (BCRL — Starling, Rockson 0–3, CDT &amp; Kung 2017)
            </h2>
            <p className="num-tabular mt-1.5 rounded-xl border border-rose-200 bg-rose-50/75 p-3 text-xs leading-relaxed text-slate-800 dark:border-rose-500/35 dark:bg-rose-950/30 dark:text-slate-200">
              <strong>Tỷ lệ mắc:</strong> SLNB ~5–7% · ALND ~10–20% · <strong>ALND + Xạ hạch vùng 35–40%</strong>. <strong>Định luật Starling:</strong> Lọc 20 L/ngày − Tĩnh mạch tái hấp thu 17 L = <strong>3 L dịch giàu protein</strong> phải đi qua hệ bạch huyết. Ứ trệ protein kéo dài gây viêm mạn → tăng sinh mỡ &amp; xơ hóa không hồi phục!
            </p>

            {/* Rockson 0-3 Table */}
            <div className="mt-3 overflow-x-auto rounded-xl border border-slate-200 dark:border-slate-800">
              <table className="w-full min-w-[640px] border-collapse text-left text-xs">
                <thead>
                  <tr className="bg-slate-100 text-[11px] font-extrabold text-slate-700 uppercase dark:bg-slate-800/90 dark:text-slate-200">
                    <th className="px-3 py-2">Phân độ ISL / Rockson</th>
                    <th className="px-3 py-2">Đặc điểm Lâm sàng &amp; Mô học</th>
                    <th className="px-3 py-2">Cận lâm sàng &amp; Ngưỡng Chẩn đoán</th>
                  </tr>
                </thead>
                <tbody className="num-tabular divide-y divide-slate-200 dark:divide-slate-800">
                  {BCRL_STAGING_ROCKSON.map((r) => (
                    <tr key={r.stage}>
                      <td className="px-3 py-2">
                        <span className={`inline-block rounded-md px-2 py-0.5 text-[11px] font-extrabold ${getBreastToneBadge(r.tone)}`}>
                          {r.stage}
                        </span>
                      </td>
                      <td className="px-3 py-2 text-slate-800 dark:text-slate-200">{r.clinical}</td>
                      <td className="px-3 py-2 font-semibold text-slate-700 dark:text-slate-300">{r.workup}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <div className="mt-3 grid grid-cols-1 gap-3 lg:grid-cols-2 text-xs">
              <div className="rounded-xl border border-emerald-200 bg-emerald-50/60 p-3.5 dark:border-emerald-500/30 dark:bg-emerald-950/25">
                <strong className="text-emerald-900 uppercase dark:text-emerald-200">
                  CDT 2 Pha (Nền tảng) &amp; 17 Quy tắc Phòng ngừa
                </strong>
                <ul className="mt-2 space-y-1.5 leading-relaxed text-slate-800 dark:text-slate-200">
                  <li>• <strong>Pha 1 Tấn công:</strong> MLD (Vodder: 4 động tác vòng tròn cố định – xoay chuyển – bơm – múc, lực nhẹ 30–40 mmHg đẩy qua <em>watershed zones</em> sang nách đối bên/bẹn cùng bên) + Băng ép nhiều lớp ít co giãn + Tập vận động + Chăm sóc da.</li>
                  <li>• <strong>Pha 2 Duy trì suốt đời:</strong> Vớ ép dệt phẳng (<em>flat-knitted</em>) ban ngày + tự MLD + tập luyện.</li>
                  <li>• <strong>Phòng ngừa cốt lõi:</strong> Tránh lấy máu/tiêm truyền/đo HA bên vét hạch; đeo găng làm vườn/rửa bát; dùng dao cạo điện; xử trí kháng sinh NGAY khi viêm mô bào; đeo vớ ép khi bay dài; giữ BMI &lt;25–30.</li>
                </ul>
              </div>
              <div className="rounded-xl border border-slate-200 bg-slate-50/75 p-3.5 dark:border-slate-800 dark:bg-slate-900/55">
                <strong className="text-slate-900 uppercase dark:text-white">
                  Lưu đồ Phẫu thuật Phục hồi (Kung 2017)
                </strong>
                <div className="mt-2 space-y-2">
                  {BCRL_SURGERY_KUNG_4.map((s) => (
                    <div key={s.method}>
                      <span className={`inline-block rounded-md px-2 py-0.5 text-[10.5px] font-extrabold ${getBreastToneBadge(s.tone)}`}>
                        {s.method}
                      </span>
                      <p className="mt-0.5 leading-relaxed text-slate-700 dark:text-slate-300">{s.detail}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </section>
        </div>
      )}

      {/* 4. SURVEILLANCE BINV-17/28 & VIETNAM BV K 13 STANDARDS */}
      {subTab === 'surv_vn' && (
        <div className="space-y-4">
          <section className="rounded-2xl border border-slate-200 bg-white p-4 shadow-xs sm:p-5 dark:border-slate-800 dark:bg-[#111827]">
            <div className="flex items-center gap-2">
              <Calendar className="h-4 w-4 text-rose-600 dark:text-rose-400" />
              <h2 className="text-sm font-extrabold text-slate-900 dark:text-white">
                Lịch Theo dõi Chuẩn (NCCN v2.2026 BINV-17 / BINV-28) &amp; Khuyến cáo Choosing Wisely
              </h2>
            </div>
            <div className="mt-3 overflow-x-auto rounded-xl border border-slate-200 dark:border-slate-800">
              <table className="w-full min-w-[680px] border-collapse text-left text-xs">
                <thead>
                  <tr className="bg-slate-100 text-[11px] font-extrabold text-slate-700 uppercase dark:bg-slate-800/90 dark:text-slate-200">
                    <th className="px-3 py-2">Hạng mục</th>
                    <th className="px-3 py-2">Tần suất &amp; Quy định BINV-17</th>
                    <th className="px-3 py-2">🔴 Tránh Lạm dụng &amp; Cảnh báo</th>
                  </tr>
                </thead>
                <tbody className="num-tabular divide-y divide-slate-200 dark:divide-slate-800">
                  {SURVEILLANCE_BINV17_ROWS.map((row) => (
                    <tr key={row.item}>
                      <td className="px-3 py-2.5 align-top font-extrabold text-slate-900 dark:text-white">{row.item}</td>
                      <td className="px-3 py-2.5 align-top text-slate-800 dark:text-slate-200">{row.schedule}</td>
                      <td className="px-3 py-2.5 align-top font-semibold text-rose-800 dark:text-rose-300">{row.avoid}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>

          <section className="rounded-2xl border border-rose-200 bg-white p-4 shadow-xs sm:p-5 dark:border-rose-500/30 dark:bg-[#111827]">
            <h3 className="text-sm font-extrabold text-slate-900 dark:text-white">
              🇻🇳 Chuẩn Chất lượng Việt Nam: Dự thảo Bộ 13 Tiêu chuẩn BV K &amp; NCCN Hub-and-Spoke
            </h3>
            <div className="mt-3 grid grid-cols-1 gap-3 md:grid-cols-2">
              {VIETNAM_BVK_QUALITY_PILLARS.map((item) => (
                <div
                  key={item.pillar}
                  className="rounded-xl border border-slate-200 bg-slate-50/70 p-3.5 text-xs dark:border-slate-800 dark:bg-slate-900/55"
                >
                  <strong className="text-rose-800 dark:text-rose-300">{item.pillar}</strong>
                  <p className="num-tabular mt-1 leading-relaxed text-slate-700 dark:text-slate-300">{item.detail}</p>
                </div>
              ))}
            </div>
          </section>
        </div>
      )}
    </div>
  );
}
