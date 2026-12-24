import { BookOpen, CheckCircle2, Layers, ShieldAlert, Sparkles } from 'lucide-react';
import {
  MENOPAUSE_CRITERIA_BINVO,
  MOLECULAR_SUBTYPE_TABLE,
  POST_NAC_ROWS,
  UPFRONT_ADJUVANT_ROWS,
} from '../data/referenceTables';
import { TONE_BADGE_CLASSES, TONE_BORDER_CLASSES } from './toneStyles';

function SectionHeader({
  icon: Icon,
  iconTone,
  title,
  subtitle,
}: {
  icon: typeof BookOpen;
  iconTone: string;
  title: string;
  subtitle?: string;
}) {
  return (
    <div className="flex items-start gap-3 border-b border-slate-100 pb-3.5 dark:border-slate-800/90">
      <span
        className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-xl ring-1 ${iconTone}`}
      >
        <Icon className="h-4 w-4" />
      </span>
      <div className="min-w-0">
        <h3 className="text-base font-extrabold tracking-tight text-slate-900 sm:text-lg dark:text-slate-50">
          {title}
        </h3>
        {subtitle && (
          <p className="mt-0.5 text-xs leading-relaxed text-slate-500 dark:text-slate-400">
            {subtitle}
          </p>
        )}
      </div>
    </div>
  );
}

export function EarlyDecisionTab() {
  return (
    <div className="space-y-6">
      {/* Section 2.2 & 2.3: Menopause BINV-O + Molecular Subtype Classification */}
      <section className="rounded-3xl border border-slate-200/90 bg-white p-4 shadow-sm sm:p-6 dark:border-slate-800 dark:bg-slate-900/95">
        <SectionHeader
          icon={BookOpen}
          iconTone="bg-violet-50 text-violet-700 ring-violet-200/80 dark:bg-violet-500/15 dark:text-violet-300 dark:ring-violet-400/25"
          title="1. Tiêu chuẩn Mãn kinh (NCCN BINV-O) & Phân nhóm Sinh học Phân tử"
        />

        <div className="mt-4 rounded-2xl border border-violet-200/80 bg-violet-50/45 p-4 dark:border-violet-500/30 dark:bg-violet-950/30">
          <h4 className="text-sm font-extrabold text-violet-950 dark:text-violet-100">
            Tiêu chuẩn xác định Đã mãn kinh (thỏa mãn ≥ 1 tiêu chí)
          </h4>
          <ol className="mt-3 space-y-2 text-sm text-slate-700 dark:text-slate-200">
            {MENOPAUSE_CRITERIA_BINVO.criteria.map((item, idx) => (
              <li
                key={idx}
                className="flex items-start gap-2.5 rounded-xl border border-violet-100/90 bg-white/95 px-3.5 py-2.5 shadow-2xs dark:border-violet-500/20 dark:bg-slate-900/85"
              >
                <span className="num-tabular mt-0.5 inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-violet-600 text-[11px] font-bold text-white dark:bg-violet-500">
                  {idx + 1}
                </span>
                <span className="leading-relaxed">{item}</span>
              </li>
            ))}
          </ol>
          <p className="mt-3 rounded-xl border border-amber-200/90 border-l-4 border-l-amber-500 bg-amber-50/90 px-3.5 py-2.5 text-xs font-semibold leading-relaxed text-amber-950 dark:border-amber-500/35 dark:border-l-amber-400 dark:bg-amber-950/50 dark:text-amber-100">
            ⚠️ {MENOPAUSE_CRITERIA_BINVO.warning}
          </p>
        </div>

        {/* 4 Molecular Subtypes — Distinct Elevated Cards */}
        <div className="mt-4 space-y-3">
          {MOLECULAR_SUBTYPE_TABLE.map((row) => (
            <div
              key={row.subtype}
              className={`rounded-2xl border border-slate-200/90 border-l-4 bg-slate-50/55 p-4 transition-colors hover:bg-slate-50 dark:border-slate-800 dark:bg-slate-950/40 dark:hover:bg-slate-900/70 ${TONE_BORDER_CLASSES[row.tone]}`}
            >
              <div className="flex flex-wrap items-center gap-2">
                <span
                  className={`inline-flex rounded-full border px-3 py-0.5 text-xs font-extrabold ${TONE_BADGE_CLASSES[row.tone]}`}
                >
                  {row.subtype}
                </span>
              </div>
              <div className="mt-2.5 space-y-2 text-sm leading-relaxed text-slate-700 dark:text-slate-200">
                <p>
                  <strong className="font-bold text-slate-900 dark:text-slate-50">
                    NCCN v2.2026:
                  </strong>{' '}
                  {row.nccnDef}
                </p>
                <div className="space-y-1">
                  <strong className="font-bold text-slate-900 dark:text-slate-50">
                    St. Gallen 2015 (BYT QĐ 3128):
                  </strong>
                  {row.stGallenByt.map((line, i) => (
                    <div key={i} className="pl-3 text-slate-700 dark:text-slate-300">
                      • {line}
                    </div>
                  ))}
                </div>
                <p>
                  <strong className="font-bold text-slate-900 dark:text-slate-50">
                    Hướng điều trị:
                  </strong>{' '}
                  {row.meaning}
                </p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Section 3.1 & 3.2: DCIS & Neoadjuvant */}
      <section className="rounded-3xl border border-slate-200/90 bg-white p-4 shadow-sm sm:p-6 dark:border-slate-800 dark:bg-slate-900/95">
        <SectionHeader
          icon={Layers}
          iconTone="bg-indigo-50 text-indigo-700 ring-indigo-200/80 dark:bg-indigo-500/15 dark:text-indigo-300 dark:ring-indigo-400/25"
          title="2. Giai đoạn 0 (DCIS) & Chỉ định Tân bổ trợ (BINV-L · BYT 4.3.2)"
        />

        <div className="mt-4 space-y-4">
          <div className="rounded-2xl border border-emerald-200/85 bg-emerald-50/45 p-4 dark:border-emerald-500/30 dark:bg-emerald-950/25">
            <h4 className="text-sm font-extrabold text-emerald-950 dark:text-emerald-100">
              Giai đoạn 0 — DCIS (TisN0M0, ER+) — Không cần xét nghiệm HER2
            </h4>
            <div className="mt-3 space-y-2.5 text-sm leading-relaxed text-slate-800 dark:text-slate-200">
              <div className="rounded-xl border border-emerald-200/60 bg-white px-3.5 py-2.5 shadow-2xs dark:border-emerald-500/20 dark:bg-slate-900/85">
                <strong>Chưa mãn kinh:</strong> Tamoxifen 20 mg/ngày × 5 năm (Cat 1 sau BCS+RT) · Tùy chọn liều thấp{' '}
                <strong>BabyTam 5 mg/ngày</strong> (hoặc 10 mg cách ngày) × 3–5 năm theo TAM-01 nếu không dung nạp.
              </div>
              <div className="rounded-xl border border-emerald-200/60 bg-white px-3.5 py-2.5 shadow-2xs dark:border-emerald-500/20 dark:bg-slate-900/85">
                <strong>Đã mãn kinh:</strong> Tamoxifen hoặc AI (Anastrozole 1 mg / Letrozole 2,5 mg / Exemestane 25 mg) × 5 năm (ưu tiên AI nếu &lt; 60 tuổi hoặc có nguy cơ huyết khối).
              </div>
            </div>
          </div>

          <div className="rounded-2xl border border-violet-200/85 bg-violet-50/40 p-4 dark:border-violet-500/30 dark:bg-violet-950/25">
            <h4 className="text-sm font-extrabold text-violet-950 dark:text-violet-100">
              Điều trị Tân bổ trợ (Trước phẫu thuật)
            </h4>
            <div className="mt-3 space-y-2.5 text-sm leading-relaxed text-slate-800 dark:text-slate-200">
              <div className="rounded-xl border border-rose-200/80 border-l-4 border-l-rose-500 bg-white px-3.5 py-2.5 shadow-2xs dark:border-rose-500/25 dark:border-l-rose-400 dark:bg-slate-900/85">
                <strong>Chỉ định Bắt buộc (Không mổ được ban đầu):</strong> Thể viêm (IBC — T4d), cT4, hạch nách dính/lớn (cN2), cN3.
              </div>
              <div className="rounded-xl border border-violet-200/80 border-l-4 border-l-violet-500 bg-white px-3.5 py-2.5 shadow-2xs dark:border-violet-500/25 dark:border-l-violet-400 dark:bg-slate-900/85">
                <strong>Chỉ định Ưu tiên (Mổ được):</strong> HER2(+) hoặc TNBC từ ≥ cT2 hoặc ≥ cN1 (cân nhắc ngay từ cT1cN0); u lớn cần thu nhỏ để bảo tồn vú; cN+ kỳ vọng chuyển cN0 để sinh thiết hạch gác.
              </div>
              <div className="rounded-xl border border-slate-200/80 bg-white px-3.5 py-2.5 shadow-2xs dark:border-slate-800 dark:bg-slate-900/85">
                <strong>HR+/HER2−:</strong> ddAC → Paclitaxel (hoặc TC). Nội tiết tân bổ trợ đơn thuần (AI 4–6 tháng) chỉ cân nhắc ở Lòng ống nguy cơ thấp/nhiều bệnh nền.
              </div>
              <div className="rounded-xl border border-slate-200/80 bg-white px-3.5 py-2.5 shadow-2xs dark:border-slate-800 dark:bg-slate-900/85">
                <strong>HER2(+):</strong> Ưu tiên <strong>TCHP × 6 chu kỳ</strong> hoặc{' '}
                <strong>ddAC/AC → Taxane + Trastuzumab + Pertuzumab</strong> (KHÔNG dùng đồng thời Anthracycline + Trastuzumab/Pertuzumab!).
              </div>
              <div className="rounded-xl border border-slate-200/80 bg-white px-3.5 py-2.5 shadow-2xs dark:border-slate-800 dark:bg-slate-900/85">
                <strong>TNBC GĐ II–III:</strong> Chuẩn vàng Cat 1 <strong>KEYNOTE-522</strong> (Carbo + Paclitaxel + Pembro × 4 → AC/EC + Pembro × 4 → Mổ → Pembro bổ trợ × 9). Nếu không có Pembro (BYT 3128): ddAC → Paclitaxel ± Carboplatin hoặc TC.
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Section 3.3: Upfront Surgery Adjuvant Decision Cards */}
      <section className="rounded-3xl border border-slate-200/90 bg-white p-4 shadow-sm sm:p-6 dark:border-slate-800 dark:bg-slate-900/95">
        <SectionHeader
          icon={CheckCircle2}
          iconTone="bg-emerald-50 text-emerald-700 ring-emerald-200/80 dark:bg-emerald-500/15 dark:text-emerald-300 dark:ring-emerald-400/25"
          title="3. Bổ trợ sau Phẫu thuật ngay (BINV-5..11 & BYT Sơ đồ 3–6)"
        />

        <div className="mt-4 space-y-4">
          {UPFRONT_ADJUVANT_ROWS.map((row, idx) => (
            <div
              key={idx}
              className={`rounded-2xl border border-slate-200/90 border-l-4 bg-slate-50/55 p-4 dark:border-slate-800 dark:bg-slate-950/40 ${TONE_BORDER_CLASSES[row.tone]}`}
            >
              <div className="flex flex-wrap items-center gap-2">
                <span
                  className={`inline-flex rounded-full border px-3 py-0.5 text-xs font-extrabold ${TONE_BADGE_CLASSES[row.tone]}`}
                >
                  {row.subtype}
                </span>
                <span className="text-sm font-bold text-slate-900 dark:text-slate-100">
                  {row.stage}
                </span>
              </div>
              <div className="mt-3 space-y-2.5">
                {row.regimens.map((line, lineIdx) => (
                  <div
                    key={lineIdx}
                    className="rounded-xl border border-slate-200/80 bg-white px-3.5 py-2.5 text-sm leading-relaxed text-slate-800 shadow-2xs dark:border-slate-800 dark:bg-slate-900/90 dark:text-slate-200"
                  >
                    {line}
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Section 3.4: Post-NAC Adjuvant (pCR vs Residual) */}
      <section className="rounded-3xl border border-slate-200/90 bg-white p-4 shadow-sm sm:p-6 dark:border-slate-800 dark:bg-slate-900/95">
        <SectionHeader
          icon={ShieldAlert}
          iconTone="bg-rose-50 text-rose-700 ring-rose-200/80 dark:bg-rose-500/15 dark:text-rose-300 dark:ring-rose-400/25"
          title="4. Bổ trợ sau Điều trị Tân bổ trợ (BINV-16 · pCR vs Còn u tồn dư)"
          subtitle="Hoàn tất đủ chu kỳ hóa trị dự kiến nếu chưa đủ trước mổ; tiêu chuẩn tồn dư không áp dụng cho DCIS đơn thuần (ypTis)."
        />

        <div className="mt-4 space-y-4">
          {POST_NAC_ROWS.map((row) => (
            <div
              key={row.subtype}
              className={`rounded-2xl border border-slate-200/90 border-l-4 bg-slate-50/55 p-4 dark:border-slate-800 dark:bg-slate-950/40 ${TONE_BORDER_CLASSES[row.tone]}`}
            >
              <span
                className={`inline-flex rounded-full border px-3 py-0.5 text-xs font-extrabold ${TONE_BADGE_CLASSES[row.tone]}`}
              >
                {row.subtype}
              </span>

              <div className="mt-3 grid gap-3.5 md:grid-cols-2">
                <div className="rounded-2xl border border-emerald-200/80 bg-emerald-50/45 p-3.5 dark:border-emerald-500/30 dark:bg-emerald-950/25">
                  <div className="inline-flex items-center gap-1.5 rounded-full bg-emerald-100/90 px-2.5 py-0.5 text-[11px] font-extrabold uppercase tracking-wider text-emerald-900 dark:bg-emerald-500/20 dark:text-emerald-200">
                    Đạt pCR (ypT0/Tis ypN0)
                  </div>
                  <div className="mt-2.5 space-y-2">
                    {row.pcrLines.map((line, i) => (
                      <div
                        key={i}
                        className="rounded-xl border border-emerald-200/60 bg-white px-3.5 py-2.5 text-sm leading-relaxed text-slate-800 shadow-2xs dark:border-emerald-500/20 dark:bg-slate-900/90 dark:text-slate-200"
                      >
                        {line}
                      </div>
                    ))}
                  </div>
                </div>

                <div className="rounded-2xl border border-rose-200/80 bg-rose-50/45 p-3.5 dark:border-rose-500/30 dark:bg-rose-950/25">
                  <div className="inline-flex items-center gap-1.5 rounded-full bg-rose-100/90 px-2.5 py-0.5 text-[11px] font-extrabold uppercase tracking-wider text-rose-900 dark:bg-rose-500/20 dark:text-rose-200">
                    Còn u xâm nhập tồn dư (ypT1–4 / ypN+)
                  </div>
                  <div className="mt-2.5 space-y-2">
                    {row.residualLines.map((line, i) => (
                      <div
                        key={i}
                        className="rounded-xl border border-rose-200/60 bg-white px-3.5 py-2.5 text-sm leading-relaxed text-slate-800 shadow-2xs dark:border-rose-500/20 dark:bg-slate-900/90 dark:text-slate-200"
                      >
                        {line}
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Section 4: Endocrine 5-10y, OFS, CDK4/6i (monarchE / NATALEE) & Bisphosphonate */}
      <section className="rounded-3xl border border-slate-200/90 bg-white p-4 shadow-sm sm:p-6 dark:border-slate-800 dark:bg-slate-900/95">
        <SectionHeader
          icon={Sparkles}
          iconTone="bg-amber-50 text-amber-700 ring-amber-200/80 dark:bg-amber-500/15 dark:text-amber-300 dark:ring-amber-400/25"
          title="5. Nội tiết 5–10 năm, OFS, CDK4/6i Bổ trợ (BINV-K) & Biến đổi Xương"
        />

        <div className="mt-4 space-y-4">
          <div className="rounded-2xl border border-emerald-200/80 bg-emerald-50/45 p-4 dark:border-emerald-500/30 dark:bg-emerald-950/25">
            <h4 className="text-sm font-extrabold text-emerald-950 dark:text-emerald-100">
              Phác đồ Nội tiết Bổ trợ & OFS (SOFT/TEXT 15 năm: DFS 73,5% vs 70,5% vs 67,0%)
            </h4>
            <div className="mt-3 space-y-2.5 text-sm leading-relaxed text-slate-800 dark:text-slate-200">
              <div className="rounded-xl border border-emerald-200/60 bg-white px-3.5 py-2.5 shadow-2xs dark:border-emerald-500/20 dark:bg-slate-900/90">
                <strong>Chưa mãn kinh nguy cơ thấp:</strong> Tamoxifen 20 mg/ngày × 5 năm (Cat 1) → sau 5 năm nếu đã mãn kinh chuyển AI thêm 5 năm hoặc tiếp Tamoxifen đủ 10 năm.
              </div>
              <div className="rounded-xl border border-emerald-200/60 bg-white px-3.5 py-2.5 shadow-2xs dark:border-emerald-500/20 dark:bg-slate-900/90">
                <strong>Chưa mãn kinh nguy cơ cao (&lt; 35t, G3, N+, đã hóa trị):</strong> OFS + AI (Exemestane / Anastrozole / Letrozole) × 5 năm (Cat 1) hoặc OFS + Tamoxifen × 5 năm.
              </div>
              <div className="rounded-xl border border-emerald-200/60 bg-white px-3.5 py-2.5 shadow-2xs dark:border-emerald-500/20 dark:bg-slate-900/90">
                <strong>Liều OFS (tối ưu 5 năm, tối thiểu 2 năm):</strong> Goserelin 3,6 mg SC/4w (10,8 mg/12w) · Leuprolide 3,75–7,5 mg IM/SC/4w (11,25–22,5 mg/12w) · Triptorelin 3,75 mg IM/4w (11,25 mg/12w) · hoặc cắt buồng trứng.
              </div>
              <div className="rounded-xl border border-emerald-200/60 bg-white px-3.5 py-2.5 shadow-2xs dark:border-emerald-500/20 dark:bg-slate-900/90">
                <strong>Đã mãn kinh:</strong> AI (Anastrozole 1 mg / Letrozole 2,5 mg / Exemestane 25 mg) × 5 năm (Cat 1) → cân nhắc kéo dài thêm 3–5 năm (tổng 7,5–10 năm khi N+ hoặc BCI H/I cao); hoặc chiến lược chuyển đổi AI ↔ Tamoxifen.
              </div>
            </div>
          </div>

          <div className="grid gap-4 md:grid-cols-2">
            <div className="rounded-2xl border border-violet-200/85 bg-violet-50/45 p-4 dark:border-violet-500/30 dark:bg-violet-950/25">
              <h4 className="text-sm font-extrabold text-violet-950 dark:text-violet-100">
                Abemaciclib Bổ trợ (monarchE · Cat 1 Preferred)
              </h4>
              <p className="num-tabular mt-1.5 inline-flex rounded-lg bg-violet-100/90 px-2.5 py-1 text-xs font-extrabold text-violet-950 dark:bg-violet-500/20 dark:text-violet-100">
                150 mg PO × 2 lần/ngày × 2 năm + Nội tiết
              </p>
              <div className="mt-2.5 space-y-2 text-sm text-slate-700 dark:text-slate-300">
                <div className="rounded-xl border border-violet-200/60 bg-white px-3.5 py-2 shadow-2xs dark:border-violet-500/20 dark:bg-slate-900/90">
                  • ≥ 4 hạch nách dương tính, <strong>HOẶC</strong>
                </div>
                <div className="rounded-xl border border-violet-200/60 bg-white px-3.5 py-2 shadow-2xs dark:border-violet-500/20 dark:bg-slate-900/90">
                  • 1–3 hạch nách (+) kèm <strong>Grade 3</strong> HOẶC kích thước u{' '}
                  <strong>≥ 5 cm</strong>.
                </div>
                <div className="text-xs font-semibold text-amber-800 dark:text-amber-200">
                  Thận trọng nguy cơ VTE nếu phối hợp Abemaciclib + Tamoxifen.
                </div>
              </div>
            </div>

            <div className="rounded-2xl border border-sky-200/85 bg-sky-50/45 p-4 dark:border-sky-500/30 dark:bg-sky-950/25">
              <h4 className="text-sm font-extrabold text-sky-950 dark:text-sky-100">
                Ribociclib Bổ trợ (NATALEE · Cat 1 Preferred)
              </h4>
              <p className="num-tabular mt-1.5 inline-flex rounded-lg bg-sky-100/90 px-2.5 py-1 text-xs font-extrabold text-sky-950 dark:bg-sky-500/20 dark:text-sky-100">
                400 mg PO × 1 lần/ngày (N1–21, q28d) × 3 năm + AI (± OFS)
              </p>
              <div className="mt-2.5 space-y-2 text-sm text-slate-700 dark:text-slate-300">
                <div className="rounded-xl border border-sky-200/60 bg-white px-3.5 py-2 shadow-2xs dark:border-sky-500/20 dark:bg-slate-900/90">
                  • Bất kỳ di căn hạch nách đại thể nào (trừ vi di căn đơn thuần),{' '}
                  <strong>HOẶC</strong>
                </div>
                <div className="rounded-xl border border-sky-200/60 bg-white px-3.5 py-2 shadow-2xs dark:border-sky-500/20 dark:bg-slate-900/90">
                  • Hạch âm tính (N0) kèm u <strong>&gt; 5 cm</strong>, HOẶC u{' '}
                  <strong>2–5 cm</strong> kèm <strong>G3</strong> hay{' '}
                  <strong>G2 + (nguy cơ gen cao hoặc Ki-67 ≥ 20%)</strong>.
                </div>
                <div className="text-xs font-semibold text-sky-900 dark:text-sky-200">
                  Lưu ý liều bổ trợ 400 mg khác liều di căn 600 mg!
                </div>
              </div>
            </div>
          </div>

          <div className="rounded-2xl border border-amber-200/90 border-l-4 border-l-amber-500 bg-amber-50/75 px-4 py-3 text-sm leading-relaxed text-amber-950 dark:border-amber-500/35 dark:border-l-amber-400 dark:bg-amber-950/35 dark:text-amber-100">
            <strong>Bisphosphonate bổ trợ (NCCN & BYT):</strong> Cân nhắc{' '}
            <strong>Zoledronic acid 4 mg IV mỗi 6 tháng</strong> hoặc{' '}
            <strong>Clodronate uống</strong> trong <strong>3–5 năm</strong> cho phụ nữ đã mãn kinh (tự nhiên hoặc do OFS) nguy cơ tái phát cao để giảm di căn xương.
          </div>
        </div>
      </section>
    </div>
  );
}
