import { BookOpen, CheckCircle2, Layers, ShieldAlert } from 'lucide-react';
import {
  MENOPAUSE_CRITERIA_BINVO,
  MOLECULAR_SUBTYPE_TABLE,
  POST_NAC_ROWS,
  UPFRONT_ADJUVANT_ROWS,
} from '../data/referenceTables';
import { TONE_BADGE_CLASSES, TONE_BORDER_CLASSES } from './toneStyles';

export function EarlyDecisionTab() {
  return (
    <div className="space-y-6">
      {/* Section 2.2 & 2.3: Menopause BINV-O + Molecular Subtype Classification */}
      <section className="rounded-2xl border border-slate-200 bg-white p-4 shadow-xs sm:p-5 dark:border-slate-800 dark:bg-slate-900/90">
        <div className="flex items-center gap-2">
          <BookOpen className="h-5 w-5 text-violet-600 dark:text-violet-400" />
          <h3 className="text-base font-extrabold text-slate-900 sm:text-lg dark:text-slate-50">
            1. Tiêu chuẩn Mãn kinh (NCCN BINV-O) & Phân nhóm Sinh học Phân tử
          </h3>
        </div>

        <div className="mt-4 rounded-xl border border-violet-200/80 bg-violet-50/70 p-4 dark:border-violet-500/30 dark:bg-violet-950/35">
          <h4 className="text-sm font-bold text-violet-950 dark:text-violet-100">
            Tiêu chuẩn xác định Đã mãn kinh (thỏa mãn ≥ 1 tiêu chí)
          </h4>
          <ol className="mt-2.5 space-y-2 text-sm text-slate-700 dark:text-slate-200">
            {MENOPAUSE_CRITERIA_BINVO.criteria.map((item, idx) => (
              <li key={idx} className="flex items-start gap-2.5">
                <span className="mt-0.5 inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-violet-600 text-[11px] font-bold text-white dark:bg-violet-500">
                  {idx + 1}
                </span>
                <span className="leading-relaxed">{item}</span>
              </li>
            ))}
          </ol>
          <p className="mt-3 rounded-lg border border-amber-300/80 bg-amber-50 px-3 py-2 text-xs font-semibold text-amber-900 dark:border-amber-500/40 dark:bg-amber-950/50 dark:text-amber-200">
            ⚠️ {MENOPAUSE_CRITERIA_BINVO.warning}
          </p>
        </div>

        {/* 4 Molecular Subtypes — Distinct Cards */}
        <div className="mt-4 space-y-3">
          {MOLECULAR_SUBTYPE_TABLE.map((row) => (
            <div
              key={row.subtype}
              className={`rounded-xl border border-slate-200 border-l-4 bg-slate-50/70 p-3.5 dark:border-slate-700/80 dark:bg-slate-800/50 ${TONE_BORDER_CLASSES[row.tone]}`}
            >
              <div className="flex flex-wrap items-center gap-2">
                <span
                  className={`inline-flex rounded-full border px-2.5 py-0.5 text-xs font-bold ${TONE_BADGE_CLASSES[row.tone]}`}
                >
                  {row.subtype}
                </span>
              </div>
              <div className="mt-2 space-y-2 text-sm text-slate-700 dark:text-slate-200">
                <p>
                  <strong className="text-slate-900 dark:text-slate-50">NCCN v2.2026:</strong>{' '}
                  {row.nccnDef}
                </p>
                <div className="space-y-1">
                  <strong className="text-slate-900 dark:text-slate-50">
                    St. Gallen 2015 (BYT QĐ 3128):
                  </strong>
                  {row.stGallenByt.map((line, i) => (
                    <div key={i} className="pl-3 text-slate-700 dark:text-slate-300">
                      • {line}
                    </div>
                  ))}
                </div>
                <p>
                  <strong className="text-slate-900 dark:text-slate-50">Hướng điều trị:</strong>{' '}
                  {row.meaning}
                </p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Section 3.1 & 3.2: DCIS & Neoadjuvant */}
      <section className="rounded-2xl border border-slate-200 bg-white p-4 shadow-xs sm:p-5 dark:border-slate-800 dark:bg-slate-900/90">
        <div className="flex items-center gap-2">
          <Layers className="h-5 w-5 text-violet-600 dark:text-violet-400" />
          <h3 className="text-base font-extrabold text-slate-900 sm:text-lg dark:text-slate-50">
            2. Giai đoạn 0 (DCIS) & Chỉ định Tân bổ trợ (BINV-L · BYT 4.3.2)
          </h3>
        </div>

        <div className="mt-4 space-y-4">
          <div className="rounded-xl border border-emerald-200 bg-emerald-50/60 p-4 dark:border-emerald-500/30 dark:bg-emerald-950/30">
            <h4 className="text-sm font-extrabold text-emerald-950 dark:text-emerald-100">
              Giai đoạn 0 — DCIS (TisN0M0, ER+) — Không cần xét nghiệm HER2
            </h4>
            <div className="mt-2.5 space-y-2 text-sm text-slate-800 dark:text-slate-200">
              <div className="rounded-lg bg-white/85 px-3 py-2 dark:bg-slate-900/70">
                <strong>Chưa mãn kinh:</strong> Tamoxifen 20 mg/ngày × 5 năm (Cat 1 sau BCS+RT) · Tùy chọn liều thấp <strong>BabyTam 5 mg/ngày</strong> (hoặc 10 mg cách ngày) × 3–5 năm theo TAM-01 nếu không dung nạp.
              </div>
              <div className="rounded-lg bg-white/85 px-3 py-2 dark:bg-slate-900/70">
                <strong>Đã mãn kinh:</strong> Tamoxifen hoặc AI (Anastrozole 1 mg / Letrozole 2,5 mg / Exemestane 25 mg) × 5 năm (ưu tiên AI nếu &lt; 60 tuổi hoặc có nguy cơ huyết khối).
              </div>
            </div>
          </div>

          <div className="rounded-xl border border-violet-200 bg-violet-50/50 p-4 dark:border-violet-500/30 dark:bg-violet-950/30">
            <h4 className="text-sm font-extrabold text-violet-950 dark:text-violet-100">
              Điều trị Tân bổ trợ (Trước phẫu thuật)
            </h4>
            <div className="mt-2.5 space-y-2.5 text-sm text-slate-800 dark:text-slate-200">
              <div className="rounded-lg border-l-4 border-rose-500 bg-white/90 px-3.5 py-2.5 dark:bg-slate-900/80">
                <strong>Chỉ định Bắt buộc (Không mổ được ban đầu):</strong> Thể viêm (IBC — T4d), cT4, hạch nách dính/lớn (cN2), cN3.
              </div>
              <div className="rounded-lg border-l-4 border-violet-500 bg-white/90 px-3.5 py-2.5 dark:bg-slate-900/80">
                <strong>Chỉ định Ưu tiên (Mổ được):</strong> HER2(+) hoặc TNBC từ ≥ cT2 hoặc ≥ cN1 (cân nhắc ngay từ cT1cN0); u lớn cần thu nhỏ để bảo tồn vú; cN+ kỳ vọng chuyển cN0 để sinh thiết hạch gác.
              </div>
              <div className="rounded-lg bg-white/90 px-3.5 py-2.5 dark:bg-slate-900/80">
                <strong>HR+/HER2−:</strong> ddAC → Paclitaxel (hoặc TC). Nội tiết tân bổ trợ đơn thuần (AI 4–6 tháng) chỉ cân nhắc ở Lòng ống nguy cơ thấp/nhiều bệnh nền.
              </div>
              <div className="rounded-lg bg-white/90 px-3.5 py-2.5 dark:bg-slate-900/80">
                <strong>HER2(+):</strong> Ưu tiên <strong>TCHP × 6 chu kỳ</strong> hoặc <strong>ddAC/AC → Taxane + Trastuzumab + Pertuzumab</strong> (KHÔNG dùng đồng thời Anthracycline + Trastuzumab/Pertuzumab!).
              </div>
              <div className="rounded-lg bg-white/90 px-3.5 py-2.5 dark:bg-slate-900/80">
                <strong>TNBC GĐ II–III:</strong> Chuẩn vàng Cat 1 <strong>KEYNOTE-522</strong> (Carbo + Paclitaxel + Pembro × 4 → AC/EC + Pembro × 4 → Mổ → Pembro bổ trợ × 9). Nếu không có Pembro (BYT 3128): ddAC → Paclitaxel ± Carboplatin hoặc TC.
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Section 3.3: Upfront Surgery Adjuvant Decision Cards (Each Regimen on Its Own Line!) */}
      <section className="rounded-2xl border border-slate-200 bg-white p-4 shadow-xs sm:p-5 dark:border-slate-800 dark:bg-slate-900/90">
        <div className="flex items-center gap-2">
          <CheckCircle2 className="h-5 w-5 text-emerald-600 dark:text-emerald-400" />
          <h3 className="text-base font-extrabold text-slate-900 sm:text-lg dark:text-slate-50">
            3. Bổ trợ sau Phẫu thuật ngay (BINV-5..11 & BYT Sơ đồ 3–6)
          </h3>
        </div>

        <div className="mt-4 space-y-3.5">
          {UPFRONT_ADJUVANT_ROWS.map((row, idx) => (
            <div
              key={idx}
              className={`rounded-xl border border-slate-200 border-l-4 bg-slate-50/70 p-4 dark:border-slate-700/80 dark:bg-slate-800/45 ${TONE_BORDER_CLASSES[row.tone]}`}
            >
              <div className="flex flex-wrap items-center gap-2">
                <span
                  className={`inline-flex rounded-full border px-2.5 py-0.5 text-xs font-bold ${TONE_BADGE_CLASSES[row.tone]}`}
                >
                  {row.subtype}
                </span>
                <span className="text-sm font-bold text-slate-900 dark:text-slate-100">
                  {row.stage}
                </span>
              </div>
              <div className="mt-3 space-y-2">
                {row.regimens.map((line, lineIdx) => (
                  <div
                    key={lineIdx}
                    className="rounded-lg border border-slate-200/80 bg-white px-3.5 py-2 text-sm leading-relaxed text-slate-800 dark:border-slate-700/70 dark:bg-slate-900/80 dark:text-slate-200"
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
      <section className="rounded-2xl border border-slate-200 bg-white p-4 shadow-xs sm:p-5 dark:border-slate-800 dark:bg-slate-900/90">
        <div className="flex items-center gap-2">
          <ShieldAlert className="h-5 w-5 text-rose-600 dark:text-rose-400" />
          <h3 className="text-base font-extrabold text-slate-900 sm:text-lg dark:text-slate-50">
            4. Bổ trợ sau Điều trị Tân bổ trợ (BINV-16 · pCR vs Còn u tồn dư)
          </h3>
        </div>
        <p className="mt-1 text-xs text-slate-600 dark:text-slate-400">
          Hoàn tất đủ chu kỳ hóa trị dự kiến nếu chưa đủ trước mổ; tiêu chuẩn tồn dư không áp dụng cho DCIS đơn thuần (ypTis).
        </p>

        <div className="mt-4 space-y-4">
          {POST_NAC_ROWS.map((row) => (
            <div
              key={row.subtype}
              className={`rounded-xl border border-slate-200 border-l-4 bg-slate-50/70 p-4 dark:border-slate-700/80 dark:bg-slate-800/45 ${TONE_BORDER_CLASSES[row.tone]}`}
            >
              <span
                className={`inline-flex rounded-full border px-2.5 py-0.5 text-xs font-bold ${TONE_BADGE_CLASSES[row.tone]}`}
              >
                {row.subtype}
              </span>

              <div className="mt-3 grid gap-3 md:grid-cols-2">
                <div className="rounded-xl border border-emerald-200/80 bg-emerald-50/60 p-3.5 dark:border-emerald-500/30 dark:bg-emerald-950/30">
                  <div className="text-xs font-extrabold uppercase tracking-wider text-emerald-800 dark:text-emerald-300">
                    Đạt pCR (ypT0/Tis ypN0)
                  </div>
                  <div className="mt-2 space-y-2">
                    {row.pcrLines.map((line, i) => (
                      <div
                        key={i}
                        className="rounded-lg bg-white/90 px-3 py-2 text-sm text-slate-800 dark:bg-slate-900/80 dark:text-slate-200"
                      >
                        {line}
                      </div>
                    ))}
                  </div>
                </div>

                <div className="rounded-xl border border-rose-200/80 bg-rose-50/60 p-3.5 dark:border-rose-500/30 dark:bg-rose-950/30">
                  <div className="text-xs font-extrabold uppercase tracking-wider text-rose-800 dark:text-rose-300">
                    Còn u xâm nhập tồn dư (ypT1–4 / ypN+)
                  </div>
                  <div className="mt-2 space-y-2">
                    {row.residualLines.map((line, i) => (
                      <div
                        key={i}
                        className="rounded-lg bg-white/90 px-3 py-2 text-sm text-slate-800 dark:bg-slate-900/80 dark:text-slate-200"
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
      <section className="rounded-2xl border border-slate-200 bg-white p-4 shadow-xs sm:p-5 dark:border-slate-800 dark:bg-slate-900/90">
        <h3 className="text-base font-extrabold text-slate-900 sm:text-lg dark:text-slate-50">
          5. Nội tiết 5–10 năm, OFS, CDK4/6i Bổ trợ (BINV-K) & Biến đổi Xương
        </h3>

        <div className="mt-4 space-y-3">
          <div className="rounded-xl border border-emerald-200 bg-emerald-50/50 p-4 dark:border-emerald-500/30 dark:bg-emerald-950/30">
            <h4 className="text-sm font-extrabold text-emerald-900 dark:text-emerald-200">
              Phác đồ Nội tiết Bổ trợ & OFS (SOFT/TEXT 15 năm: DFS 73,5% vs 70,5% vs 67,0%)
            </h4>
            <div className="mt-2.5 space-y-2 text-sm text-slate-800 dark:text-slate-200">
              <div className="rounded-lg bg-white/90 px-3 py-2 dark:bg-slate-900/80">
                <strong>Chưa mãn kinh nguy cơ thấp:</strong> Tamoxifen 20 mg/ngày × 5 năm (Cat 1) → sau 5 năm nếu đã mãn kinh chuyển AI thêm 5 năm hoặc tiếp Tamoxifen đủ 10 năm.
              </div>
              <div className="rounded-lg bg-white/90 px-3 py-2 dark:bg-slate-900/80">
                <strong>Chưa mãn kinh nguy cơ cao (&lt; 35t, G3, N+, đã hóa trị):</strong> OFS + AI (Exemestane / Anastrozole / Letrozole) × 5 năm (Cat 1) hoặc OFS + Tamoxifen × 5 năm.
              </div>
              <div className="rounded-lg bg-white/90 px-3 py-2 dark:bg-slate-900/80">
                <strong>Liều OFS (tối ưu 5 năm, tối thiểu 2 năm):</strong> Goserelin 3,6 mg SC/4w (10,8 mg/12w) · Leuprolide 3,75–7,5 mg IM/SC/4w (11,25–22,5 mg/12w) · Triptorelin 3,75 mg IM/4w (11,25 mg/12w) · hoặc cắt buồng trứng.
              </div>
              <div className="rounded-lg bg-white/90 px-3 py-2 dark:bg-slate-900/80">
                <strong>Đã mãn kinh:</strong> AI (Anastrozole 1 mg / Letrozole 2,5 mg / Exemestane 25 mg) × 5 năm (Cat 1) → cân nhắc kéo dài thêm 3–5 năm (tổng 7,5–10 năm khi N+ hoặc BCI H/I cao); hoặc chiến lược chuyển đổi AI ↔ Tamoxifen.
              </div>
            </div>
          </div>

          <div className="grid gap-3 md:grid-cols-2">
            <div className="rounded-xl border border-violet-200 bg-violet-50/50 p-4 dark:border-violet-500/30 dark:bg-violet-950/30">
              <h4 className="text-sm font-extrabold text-violet-900 dark:text-violet-200">
                Abemaciclib Bổ trợ (monarchE · Cat 1 Preferred)
              </h4>
              <p className="mt-1.5 text-sm font-bold text-slate-900 dark:text-slate-100">
                150 mg PO × 2 lần/ngày × 2 năm + Nội tiết
              </p>
              <div className="mt-2 space-y-1.5 text-sm text-slate-700 dark:text-slate-300">
                <div className="rounded-lg bg-white/85 px-3 py-1.5 dark:bg-slate-900/75">
                  • ≥ 4 hạch nách dương tính, <strong>HOẶC</strong>
                </div>
                <div className="rounded-lg bg-white/85 px-3 py-1.5 dark:bg-slate-900/75">
                  • 1–3 hạch nách (+) kèm <strong>Grade 3</strong> HOẶC kích thước u <strong>≥ 5 cm</strong>.
                </div>
                <div className="text-xs font-medium text-amber-800 dark:text-amber-200">
                  Thận trọng nguy cơ VTE nếu phối hợp Abemaciclib + Tamoxifen.
                </div>
              </div>
            </div>

            <div className="rounded-xl border border-sky-200 bg-sky-50/50 p-4 dark:border-sky-500/30 dark:bg-sky-950/30">
              <h4 className="text-sm font-extrabold text-sky-900 dark:text-sky-200">
                Ribociclib Bổ trợ (NATALEE · Cat 1 Preferred)
              </h4>
              <p className="mt-1.5 text-sm font-bold text-slate-900 dark:text-slate-100">
                400 mg PO × 1 lần/ngày (N1–21, q28d) × 3 năm + AI (± OFS)
              </p>
              <div className="mt-2 space-y-1.5 text-sm text-slate-700 dark:text-slate-300">
                <div className="rounded-lg bg-white/85 px-3 py-1.5 dark:bg-slate-900/75">
                  • Bất kỳ di căn hạch nách đại thể nào (trừ vi di căn đơn thuần), <strong>HOẶC</strong>
                </div>
                <div className="rounded-lg bg-white/85 px-3 py-1.5 dark:bg-slate-900/75">
                  • Hạch âm tính (N0) kèm u <strong>&gt; 5 cm</strong>, HOẶC u <strong>2–5 cm</strong> kèm <strong>G3</strong> hay <strong>G2 + (nguy cơ gen cao hoặc Ki-67 ≥ 20%)</strong>.
                </div>
                <div className="text-xs font-medium text-sky-900 dark:text-sky-200">
                  Lưu ý liều bổ trợ 400 mg khác liều di căn 600 mg!
                </div>
              </div>
            </div>
          </div>

          <div className="rounded-xl border border-amber-200 bg-amber-50/60 px-4 py-3 text-sm text-amber-950 dark:border-amber-500/35 dark:bg-amber-950/35 dark:text-amber-100">
            <strong>Bisphosphonate bổ trợ (NCCN & BYT):</strong> Cân nhắc <strong>Zoledronic acid 4 mg IV mỗi 6 tháng</strong> hoặc <strong>Clodronate uống</strong> trong <strong>3–5 năm</strong> cho phụ nữ đã mãn kinh (tự nhiên hoặc do OFS) nguy cơ tái phát cao để giảm di căn xương.
          </div>
        </div>
      </section>
    </div>
  );
}
