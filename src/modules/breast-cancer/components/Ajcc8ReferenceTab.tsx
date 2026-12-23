import { useState } from 'react';
import {
  AlertOctagon,
  BookOpen,
  Layers,
  MapPin,
  ShieldAlert,
} from 'lucide-react';
import {
  AJCC8_CN_DEFS,
  AJCC8_EIGHT_RED_FLAGS,
  AJCC8_EXCLUSIONS,
  AJCC8_M_DEFS,
  AJCC8_PN_DEFS,
  AJCC8_T_DEFS,
  ANATOMIC_STAGE_TABLE_5_1,
  CLINICAL_PROGNOSTIC_MATRIX,
  ICD_O_3_SITES,
  PATHOLOGICAL_PROGNOSTIC_MATRIX,
  RECEPTOR_COLUMNS,
  STAGING_WORKUP_4_GROUPS,
  TNM_GROUP_META,
  WHO_2019_HISTOLOGY_GROUPS,
  type Ajcc8StageLabel,
  type AjccGradeNum,
  type TnmGroupKey,
} from '../ajcc8Data';
import type { FullAjcc8Result } from '../ajcc8Engine';
import { getBreastToneBadge, getBreastToneCard } from './toneStyles';

interface Ajcc8ReferenceTabProps {
  currentResult: FullAjcc8Result;
  currentGrade: 'G1' | 'G2' | 'G3' | 'GX';
}

function getStageCellClass(stage: Ajcc8StageLabel, isHighlighted: boolean): string {
  const ring = isHighlighted
    ? 'ring-2 ring-slate-900 ring-offset-1 dark:ring-white dark:ring-offset-slate-900 font-black scale-105'
    : 'font-bold';
  switch (stage) {
    case '0':
    case 'IA':
      return `${ring} bg-emerald-100 text-emerald-900 dark:bg-emerald-500/25 dark:text-emerald-200`;
    case 'IB':
      return `${ring} bg-teal-100 text-teal-900 dark:bg-teal-500/25 dark:text-teal-200`;
    case 'IIA':
      return `${ring} bg-sky-100 text-sky-900 dark:bg-sky-500/25 dark:text-sky-200`;
    case 'IIB':
      return `${ring} bg-amber-100 text-amber-900 dark:bg-amber-500/25 dark:text-amber-200`;
    case 'IIIA':
      return `${ring} bg-orange-100 text-orange-900 dark:bg-orange-500/25 dark:text-orange-200`;
    case 'IIIB':
      return `${ring} bg-rose-100 text-rose-900 dark:bg-rose-500/25 dark:text-rose-200`;
    case 'IIIC':
      return `${ring} bg-rose-200 text-rose-950 dark:bg-rose-600/40 dark:text-rose-100`;
    case 'IV':
    default:
      return `${ring} bg-purple-200 text-purple-950 dark:bg-purple-600/40 dark:text-purple-100`;
  }
}

export function Ajcc8ReferenceTab({
  currentResult,
  currentGrade,
}: Ajcc8ReferenceTabProps) {
  const [matrixMode, setMatrixMode] = useState<'clinical' | 'pathological'>(
    'pathological'
  );

  const activeMatrix =
    matrixMode === 'clinical'
      ? CLINICAL_PROGNOSTIC_MATRIX
      : PATHOLOGICAL_PROGNOSTIC_MATRIX;

  const groups: TnmGroupKey[] = ['A', 'B', 'C', 'D', 'E'];
  const grades: AjccGradeNum[] = [1, 2, 3];

  const activeGradeNum: AjccGradeNum | null =
    currentGrade === 'G1'
      ? 1
      : currentGrade === 'G2'
        ? 2
        : currentGrade === 'G3'
          ? 3
          : null;

  return (
    <div className="space-y-5">
      {/* Section 5.2 & 5.3: Full 120-Combination Prognostic Stage Matrix */}
      <section className="rounded-2xl border border-slate-200 bg-white p-4 shadow-xs sm:p-5 dark:border-slate-800 dark:bg-[#111827]">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div>
            <h2 className="flex items-center gap-2 text-sm font-extrabold text-slate-900 sm:text-base dark:text-white">
              <Layers className="h-4 w-4 text-rose-600 dark:text-rose-400" />
              Ma trận Tra cứu Đầy đủ 120 Tổ hợp Giai đoạn Tiên lượng (AJCC 8th)
            </h2>
            <p className="mt-0.5 text-[11px] text-slate-500 dark:text-slate-400">
              Ô viền đậm đánh dấu chính xác vị trí bệnh nhân đang nhập trong Công cụ Phân GĐ · Tis N0 M0 = GĐ 0 · M1 = GĐ IV
            </p>
          </div>
          <div className="inline-flex rounded-xl border border-slate-200 bg-slate-100 p-1 dark:border-slate-700 dark:bg-slate-900">
            <button
              type="button"
              onClick={() => setMatrixMode('clinical')}
              className={`rounded-lg px-3 py-1.5 text-xs font-extrabold transition ${
                matrixMode === 'clinical'
                  ? 'bg-rose-600 text-white shadow-xs dark:bg-rose-500'
                  : 'text-slate-600 hover:text-slate-900 dark:text-slate-300'
              }`}
            >
              5.2 Tiên lượng Lâm sàng (120)
            </button>
            <button
              type="button"
              onClick={() => setMatrixMode('pathological')}
              className={`rounded-lg px-3 py-1.5 text-xs font-extrabold transition ${
                matrixMode === 'pathological'
                  ? 'bg-rose-600 text-white shadow-xs dark:bg-rose-500'
                  : 'text-slate-600 hover:text-slate-900 dark:text-slate-300'
              }`}
            >
              5.3 Tiên lượng MBH (120)
            </button>
          </div>
        </div>

        <p className="mt-2 rounded-xl bg-slate-50 px-3 py-2 text-[11.5px] leading-relaxed text-slate-700 dark:bg-slate-900/70 dark:text-slate-300">
          {matrixMode === 'clinical' ? (
            <>
              <strong>Tiên lượng Lâm sàng (5.2):</strong> Áp dụng cho <strong>TẤT CẢ</strong> bệnh nhân dựa trên khám lâm sàng, hình ảnh học &amp; sinh thiết lõi trước điều trị (kể cả BN sẽ điều trị tân bổ trợ).
            </>
          ) : (
            <>
              <strong>Tiên lượng Mô bệnh học (5.3):</strong> CHỈ áp dụng khi <strong>phẫu thuật là điều trị đầu tiên</strong> (KHÔNG áp dụng sau tân bổ trợ!). Ngoại lệ Bảng 5: <strong>pT1–T2 pN0 M0 + HER2− + ER+ + Oncotype DX RS &lt; 11 → IA</strong>.
            </>
          )}
        </p>

        <div className="mt-3 overflow-x-auto rounded-xl border border-slate-200 dark:border-slate-800">
          <table className="w-full min-w-[760px] border-collapse text-center text-xs">
            <thead>
              <tr className="bg-slate-100 text-[11px] font-extrabold text-slate-700 dark:bg-slate-800 dark:text-slate-200">
                <th className="px-2.5 py-2 text-left">Nhóm TNM (M0)</th>
                <th className="px-2 py-2">Grade</th>
                {RECEPTOR_COLUMNS.map((col) => (
                  <th key={col.key} className="px-1.5 py-2 whitespace-nowrap">
                    {col.label}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200 dark:divide-slate-800">
              {groups.map((grp) =>
                grades.map((gr, gIdx) => (
                  <tr
                    key={`${grp}-${gr}`}
                    className="hover:bg-slate-50/70 dark:hover:bg-slate-900/40"
                  >
                    {gIdx === 0 && (
                      <td
                        rowSpan={3}
                        className="border-r border-slate-200 bg-slate-50/70 px-2.5 py-2 text-left align-top dark:border-slate-800 dark:bg-slate-900/50"
                      >
                        <div className="font-extrabold text-rose-800 dark:text-rose-300">
                          {TNM_GROUP_META[grp].title}
                        </div>
                        <div className="mt-0.5 text-[10.5px] leading-snug text-slate-600 dark:text-slate-400">
                          {TNM_GROUP_META[grp].combos}
                        </div>
                      </td>
                    )}
                    <td className="border-r border-slate-200 px-2 py-1.5 font-extrabold text-slate-800 dark:border-slate-800 dark:text-slate-200">
                      G{gr}
                    </td>
                    {activeMatrix[grp][gr].map((stage, colIdx) => {
                      const highlighted =
                        currentResult.tnmGroupKey === grp &&
                        activeGradeNum === gr &&
                        currentResult.receptorColIndex === colIdx;
                      return (
                        <td key={colIdx} className="p-1">
                          <span
                            className={`inline-block w-full rounded-md px-1.5 py-1 text-[11px] transition ${getStageCellClass(
                              stage,
                              highlighted
                            )}`}
                          >
                            {stage}
                          </span>
                        </td>
                      );
                    })}
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
        <p className="mt-2 text-[11px] text-slate-500 dark:text-slate-400">
          Ký hiệu: <strong>T1*</strong> = T1mi/1a/1b/1c · <strong>N1**</strong> = N1 không gồm N1mi (N1a/1b/1c/cN1) · <strong>N1***</strong> = N1 gồm cả N1mi · <strong>M0</strong> gồm cả cM0(i+) · <strong>H</strong> = HER2, <strong>E</strong> = ER, <strong>P</strong> = PR.
        </p>
      </section>

      {/* Section 5.1: Anatomic Stage Groups + Section 6: Post-NAC & RCB */}
      <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
        <section className="rounded-2xl border border-slate-200 bg-white p-4 shadow-xs dark:border-slate-800 dark:bg-[#111827]">
          <h3 className="text-sm font-extrabold text-slate-900 dark:text-white">
            5.1. Bảng Giai đoạn Giải phẫu Tham chiếu (Anatomic Stage)
          </h3>
          <div className="mt-3 space-y-2 text-xs">
            {ANATOMIC_STAGE_TABLE_5_1.map((row) => (
              <div
                key={row.stage}
                className="flex items-center gap-2.5 rounded-xl border border-slate-200 bg-slate-50/75 px-3 py-2 dark:border-slate-800 dark:bg-slate-900/55"
              >
                <span
                  className={`inline-flex min-w-12 justify-center rounded-lg px-2 py-0.5 text-xs font-black ${getBreastToneBadge(row.tone)}`}
                >
                  GĐ {row.stage}
                </span>
                <span className="num-tabular font-semibold text-slate-800 dark:text-slate-200">
                  {row.combos}
                </span>
              </div>
            ))}
          </div>
        </section>

        <section className="rounded-2xl border border-slate-200 bg-white p-4 shadow-xs dark:border-slate-800 dark:bg-[#111827]">
          <h3 className="text-sm font-extrabold text-slate-900 dark:text-white">
            6. Phân giai đoạn sau Tân bổ trợ (yc / ypTNM) &amp; Chỉ số RCB
          </h3>
          <div className="mt-3 space-y-2.5 text-xs leading-relaxed text-slate-700 dark:text-slate-300">
            <div className="rounded-xl border border-rose-200 bg-rose-50/70 p-3 dark:border-rose-500/35 dark:bg-rose-950/30">
              <strong className="text-rose-900 dark:text-rose-200">Nguyên tắc khóa giai đoạn:</strong> Tân bổ trợ KHÔNG đổi GĐ Tiên lượng Lâm sàng ban đầu và <strong>KHÔNG gán GĐ Tiên lượng Mô bệnh học</strong>. Nếu đã là M1 trước NAC → luôn giữ GĐ IV.
            </div>
            <div className="rounded-xl border border-slate-200 bg-slate-50/75 p-3 dark:border-slate-800 dark:bg-slate-900/55">
              <strong>Đo ypT &amp; ypN:</strong> Đo kích thước ổ xâm nhập tồn dư lớn nhất liên tục duy nhất, <strong>LOẠI TRỪ mô xơ hóa</strong> do điều trị; thêm <strong>(m)</strong> nếu nhiều ổ rời rạc. Tiền sử <strong>cT4d</strong> vẫn ghi nhận thể viêm dù da đã bình thường.
            </div>
            <div className="rounded-xl border border-emerald-200 bg-emerald-50/70 p-3 dark:border-emerald-500/35 dark:bg-emerald-950/30">
              <strong className="text-emerald-900 dark:text-emerald-200">Đáp ứng pCR / pPR / NR:</strong> <strong>pCR = ypT0 ypN0 hoặc ypTis ypN0</strong> (còn DCIS vẫn tính pCR; còn <strong>LVI+</strong> đơn thuần hoặc <strong>ypN0(i+)</strong> → LOẠI TRỪ pCR!).
            </div>
            <div className="rounded-xl border border-purple-200 bg-purple-50/70 p-3 dark:border-purple-500/35 dark:bg-purple-950/30">
              <strong className="text-purple-900 dark:text-purple-200">Chỉ số RCB (Residual Cancer Burden — NCCN BINV-L Cat 2B):</strong> Tính từ diện giường u, mật độ TB xâm nhập, tỷ lệ DCIS, số hạch (+) và đường kính ổ di căn hạch lớn nhất → <strong>RCB-0 (pCR), RCB-I, RCB-II, RCB-III</strong>.
            </div>
          </div>
        </section>
      </div>

      {/* Section 2: Exclusions, ICD-O-3, WHO 2019 & Anatomical Boundaries */}
      <section className="rounded-2xl border border-slate-200 bg-white p-4 shadow-xs sm:p-5 dark:border-slate-800 dark:bg-[#111827]">
        <h3 className="flex items-center gap-2 text-sm font-extrabold text-slate-900 dark:text-white">
          <MapPin className="h-4 w-4 text-rose-600 dark:text-rose-400" />
          2. Phạm vi Áp dụng, 4 Thể Loại trừ, Mã ICD-O-3, WHO 2019 &amp; Ranh giới Giải phẫu
        </h3>

        <div className="mt-3 grid grid-cols-1 gap-3 md:grid-cols-2">
          <div className="rounded-xl border border-rose-200 bg-rose-50/60 p-3.5 dark:border-rose-500/35 dark:bg-rose-950/30">
            <div className="text-xs font-extrabold text-rose-900 uppercase dark:text-rose-200">
              4 Thể BỊ LOẠI TRỪ (KHÔNG dùng TNM Ung thư vú)
            </div>
            <div className="mt-2 space-y-2 text-xs">
              {AJCC8_EXCLUSIONS.map((ex) => (
                <div key={ex.entity} className="rounded-lg bg-white/90 p-2.5 dark:bg-slate-900/75">
                  <strong className="text-rose-800 dark:text-rose-300">{ex.entity}:</strong>{' '}
                  <span className="text-slate-700 dark:text-slate-300">{ex.detail}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="space-y-3">
            <div className="rounded-xl border border-slate-200 bg-slate-50/75 p-3.5 dark:border-slate-800 dark:bg-slate-900/55">
              <div className="text-xs font-extrabold text-slate-900 uppercase dark:text-white">
                Mã vị trí Giải phẫu ICD-O-3 (C50.0 – C50.9)
              </div>
              <div className="mt-2 grid grid-cols-2 gap-1.5 text-[11.5px] sm:grid-cols-3">
                {ICD_O_3_SITES.map((s) => (
                  <div
                    key={s.code}
                    className="rounded-lg bg-white px-2 py-1 dark:bg-slate-800/80"
                  >
                    <strong className="text-rose-700 dark:text-rose-300">{s.code}</strong>{' '}
                    <span className="text-slate-700 dark:text-slate-300">{s.site}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="rounded-xl border border-sky-200 bg-sky-50/60 p-3.5 text-xs leading-relaxed dark:border-sky-500/35 dark:bg-sky-950/30">
              <strong className="text-sky-900 dark:text-sky-200">Ranh giới Giải phẫu Thành ngực &amp; Hạch M1:</strong>
              <p className="mt-1 text-slate-700 dark:text-slate-300">
                • <strong>Thành ngực (T4a):</strong> Xương sườn, cơ liên sườn, cơ răng trước (<strong>KHÔNG gồm cơ ngực lớn/bé!</strong>).<br />
                • <strong>Hạch vùng:</strong> Nách cùng bên Chặng I–III (gồm Rotter &amp; hạch trong vú tính như Chặng I), Vú trong cùng bên, Thượng đòn cùng bên.<br />
                • <strong>Tính là Di căn xa (M1):</strong> Hạch nách/vú trong/thượng đòn <strong>đối bên</strong>, hạch cổ thấp ngoài hố thượng đòn.
              </p>
            </div>
          </div>
        </div>

        <div className="mt-3 grid grid-cols-1 gap-2.5 md:grid-cols-3">
          {WHO_2019_HISTOLOGY_GROUPS.map((g) => (
            <div key={g.title} className={`rounded-xl border p-3 text-xs ${getBreastToneCard(g.tone)}`}>
              <span className={`inline-block rounded-md px-2 py-0.5 text-[11px] font-extrabold ${getBreastToneBadge(g.tone)}`}>
                {g.title}
              </span>
              <p className="mt-1.5 leading-relaxed text-slate-700 dark:text-slate-300">{g.detail}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Section 3: Detailed T, cN, pN, M Reference Tables */}
      <section className="rounded-2xl border border-slate-200 bg-white p-4 shadow-xs sm:p-5 dark:border-slate-800 dark:bg-[#111827]">
        <h3 className="flex items-center gap-2 text-sm font-extrabold text-slate-900 dark:text-white">
          <BookOpen className="h-4 w-4 text-rose-600 dark:text-rose-400" />
          3. Bảng Định nghĩa Chi tiết T, cN, pN và M (AJCC 8th)
        </h3>

        <div className="mt-3 space-y-4">
          <div className="overflow-x-auto rounded-xl border border-slate-200 dark:border-slate-800">
            <table className="w-full min-w-[660px] border-collapse text-left text-xs">
              <thead>
                <tr className="bg-slate-100 text-[11px] font-extrabold text-slate-700 uppercase dark:bg-slate-800 dark:text-slate-200">
                  <th className="px-3 py-2 w-28">Hạng mục T</th>
                  <th className="px-3 py-2">Tiêu chuẩn chi tiết</th>
                  <th className="px-3 py-2">Quy tắc đo &amp; Bẫy</th>
                </tr>
              </thead>
              <tbody className="num-tabular divide-y divide-slate-200 dark:divide-slate-800">
                {AJCC8_T_DEFS.map((r) => (
                  <tr key={r.code}>
                    <td className="px-3 py-2 align-top font-extrabold text-rose-700 dark:text-rose-300">{r.code}</td>
                    <td className="px-3 py-2 align-top font-semibold text-slate-900 dark:text-slate-100">{r.criteria}</td>
                    <td className="px-3 py-2 align-top text-slate-600 dark:text-slate-300">{r.note}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
            <div className="rounded-xl border border-slate-200 bg-slate-50/70 p-3.5 dark:border-slate-800 dark:bg-slate-900/50">
              <div className="text-xs font-extrabold text-sky-900 uppercase dark:text-sky-300">
                3.2. Hạch vùng Lâm sàng (cN · hậu tố (f), (sn))
              </div>
              <div className="mt-2 space-y-1.5 text-xs">
                {AJCC8_CN_DEFS.map((r) => (
                  <div key={r.code} className="rounded-lg bg-white p-2 dark:bg-slate-900/80">
                    <strong className="text-sky-800 dark:text-sky-300">{r.code}:</strong>{' '}
                    <span className="text-slate-700 dark:text-slate-300">{r.criteria}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="rounded-xl border border-slate-200 bg-slate-50/70 p-3.5 dark:border-slate-800 dark:bg-slate-900/50">
              <div className="text-xs font-extrabold text-purple-900 uppercase dark:text-purple-300">
                3.3. Hạch vùng Mô bệnh học (pN · hậu tố (sn) khi &lt;6 hạch không ALND)
              </div>
              <div className="mt-2 space-y-1.5 text-xs">
                {AJCC8_PN_DEFS.map((r) => (
                  <div key={r.code} className="rounded-lg bg-white p-2 dark:bg-slate-900/80">
                    <strong className="text-purple-800 dark:text-purple-300">{r.code}:</strong>{' '}
                    <span className="text-slate-700 dark:text-slate-300">{r.criteria}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="rounded-xl border border-amber-200 bg-amber-50/60 p-3.5 dark:border-amber-500/35 dark:bg-amber-950/30">
            <div className="text-xs font-extrabold text-amber-950 uppercase dark:text-amber-200">
              3.4. Di căn xa (M) &amp; Quy tắc Cửa sổ 4 Tháng (Cấm pM0!)
            </div>
            <div className="mt-2 grid grid-cols-1 gap-2 sm:grid-cols-2 text-xs">
              {AJCC8_M_DEFS.map((r) => (
                <div key={r.code} className="rounded-lg bg-white/90 p-2.5 dark:bg-slate-900/80">
                  <strong className="text-rose-700 dark:text-rose-300">{r.code}:</strong>{' '}
                  <span className="text-slate-700 dark:text-slate-300">{r.criteria}</span>
                </div>
              ))}
            </div>
            <p className="mt-2 text-xs font-semibold text-amber-950 dark:text-amber-200">
              Quy tắc cửa sổ 4 tháng: BN chưa tân bổ trợ mà CĐHA sau mổ trong vòng 4 tháng từ lúc chẩn đoán phát hiện M1 (không có bằng chứng tiến triển) → chuyển thành Giai đoạn IV.
            </p>
          </div>
        </div>
      </section>

      {/* Section 7 & 8: Workup Table + 8 Red Flags */}
      <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
        <section className="rounded-2xl border border-slate-200 bg-white p-4 shadow-xs dark:border-slate-800 dark:bg-[#111827]">
          <h3 className="flex items-center gap-2 text-sm font-extrabold text-slate-900 dark:text-white">
            <ShieldAlert className="h-4 w-4 text-emerald-600 dark:text-emerald-400" />
            7. Chỉ định Cận lâm sàng Đánh giá Giai đoạn (NCCN v2.2026)
          </h3>
          <div className="mt-3 space-y-2.5">
            {STAGING_WORKUP_4_GROUPS.map((w) => (
              <div key={w.group} className={`rounded-xl border p-3 text-xs ${getBreastToneCard(w.tone)}`}>
                <span className={`inline-block rounded-md px-2 py-0.5 text-[11px] font-extrabold ${getBreastToneBadge(w.tone)}`}>
                  {w.group}
                </span>
                <div className="mt-2 space-y-1.5">
                  {w.items.map((item, idx) => (
                    <div key={idx} className="rounded-lg bg-white/85 px-2.5 py-1.5 text-slate-800 dark:bg-slate-900/75 dark:text-slate-200">
                      • {item}
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </section>

        <section className="rounded-2xl border border-rose-200 bg-white p-4 shadow-xs dark:border-rose-500/35 dark:bg-[#111827]">
          <h3 className="flex items-center gap-2 text-sm font-extrabold text-rose-900 dark:text-rose-200">
            <AlertOctagon className="h-4 w-4 text-rose-600 dark:text-rose-400" />
            8. 8 Cảnh báo An toàn &amp; Bẫy Phân loại TNM (AJCC 8th)
          </h3>
          <div className="mt-3 space-y-2 text-xs">
            {AJCC8_EIGHT_RED_FLAGS.map((rf) => (
              <div
                key={rf.num}
                className="rounded-xl border border-rose-200/80 bg-rose-50/50 p-2.5 dark:border-rose-500/30 dark:bg-rose-950/25"
              >
                <div className="font-extrabold text-rose-900 dark:text-rose-200">
                  {rf.num}. {rf.title}
                </div>
                <p className="mt-0.5 leading-relaxed text-slate-700 dark:text-slate-300">
                  {rf.detail}
                </p>
              </div>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}
