import type { ReactNode } from 'react';
import type { AntibioticGroupId } from '../types';

/**
 * Splits semicolon / pipe / uppercase "HOẶC" separated regimen or dosing text
 * into individual, cleanly formatted lines (preserving lowercase "hoặc" inside single drug doses).
 */
export function splitClinicalLines(raw: string): string[] {
  return raw
    .split(/\s*(?:;|\||(?:\bHOẶC\b))\s*/)
    .map((s) => s.trim())
    .filter((s) => s.length > 0);
}

/**
 * Vivid, distinct color badge per antibiotic drug class.
 */
export function getDrugGroupChipClass(group: AntibioticGroupId): string {
  switch (group) {
    case 'penicillin_bli':
      return 'bg-sky-100 text-sky-900 border-sky-200 dark:bg-sky-950/70 dark:text-sky-200 dark:border-sky-800';
    case 'cephalosporin':
      return 'bg-emerald-100 text-emerald-900 border-emerald-200 dark:bg-emerald-950/70 dark:text-emerald-200 dark:border-emerald-800';
    case 'carbapenem':
      return 'bg-purple-100 text-purple-900 border-purple-200 dark:bg-purple-950/70 dark:text-purple-200 dark:border-purple-800';
    case 'fluoroquinolone':
      return 'bg-indigo-100 text-indigo-900 border-indigo-200 dark:bg-indigo-950/70 dark:text-indigo-200 dark:border-indigo-800';
    case 'aminoglycoside':
      return 'bg-amber-100 text-amber-900 border-amber-200 dark:bg-amber-950/70 dark:text-amber-200 dark:border-amber-800';
    case 'glycopeptide':
      return 'bg-rose-100 text-rose-900 border-rose-200 dark:bg-rose-950/70 dark:text-rose-200 dark:border-rose-800';
    case 'macrolide':
      return 'bg-pink-100 text-pink-900 border-pink-200 dark:bg-pink-950/70 dark:text-pink-200 dark:border-pink-800';
    case 'nitroimidazole':
      return 'bg-cyan-100 text-cyan-900 border-cyan-200 dark:bg-cyan-950/70 dark:text-cyan-200 dark:border-cyan-800';
    case 'fosfomycin':
      return 'bg-orange-100 text-orange-900 border-orange-200 dark:bg-orange-950/70 dark:text-orange-200 dark:border-orange-800';
    case 'sulfonamide':
    default:
      return 'bg-fuchsia-100 text-fuchsia-900 border-fuchsia-200 dark:bg-fuchsia-950/70 dark:text-fuchsia-200 dark:border-fuchsia-800';
  }
}

export function getDrugGroupLeftBorder(group: AntibioticGroupId): string {
  switch (group) {
    case 'penicillin_bli':
      return 'border-l-sky-500';
    case 'cephalosporin':
      return 'border-l-emerald-500';
    case 'carbapenem':
      return 'border-l-purple-500';
    case 'fluoroquinolone':
      return 'border-l-indigo-500';
    case 'aminoglycoside':
      return 'border-l-amber-500';
    case 'glycopeptide':
      return 'border-l-rose-500';
    case 'macrolide':
      return 'border-l-pink-500';
    case 'nitroimidazole':
      return 'border-l-cyan-500';
    case 'fosfomycin':
      return 'border-l-orange-500';
    case 'sulfonamide':
    default:
      return 'border-l-fuchsia-500';
  }
}

const RENAL_CRITICAL_REGEX =
  /(TRÁNH DÙNG|Không cần chỉnh(?: liều)?|Giảm 50% liều|độc thần kinh|co giật|TDM|tối đa [0-9,–-]+\s*g\/ngày|sau (?:mỗi lần )?HD|sau lọc máu)/gi;

export function renderRenalCellText(text: string): ReactNode {
  const parts = text.split(RENAL_CRITICAL_REGEX);
  return parts.map((part, idx) => {
    if (!part) return null;
    const lower = part.toLowerCase();
    if (lower.includes('tránh dùng') || lower.includes('độc thần kinh') || lower.includes('co giật')) {
      return (
        <span
          key={idx}
          className="inline-block rounded bg-red-100 px-1 py-0.2 font-extrabold text-red-800 dark:bg-red-950/80 dark:text-red-300"
        >
          {part}
        </span>
      );
    }
    if (lower.includes('không cần chỉnh')) {
      return (
        <span
          key={idx}
          className="inline-block rounded bg-emerald-100/90 px-1.5 py-0.5 font-bold text-emerald-800 dark:bg-emerald-950/70 dark:text-emerald-300"
        >
          {part}
        </span>
      );
    }
    if (
      lower.includes('giảm 50%') ||
      lower.includes('tối đa') ||
      lower.includes('tdm') ||
      lower.includes('hd') ||
      lower.includes('lọc máu')
    ) {
      return (
        <span
          key={idx}
          className="font-extrabold text-amber-800 dark:text-amber-300"
        >
          {part}
        </span>
      );
    }
    return <span key={idx}>{part}</span>;
  });
}

const ADR_RED_REGEX =
  /(CHỐNG CHỈ ĐỊNH PHỐI HỢP|CHỐNG CHỈ ĐỊNH|sốc phản vệ|SJS[–-]TEN|SJS\/TEN|kết tủa phổi–thận|ức chế tủy xương chí mạng|co giật không kiểm soát|co giật toàn thể|co giật|bệnh não|xoắn đỉnh|liệt cơ hô hấp|chẹn thần kinh–cơ|ngộ độc tử vong|đứt gân Achilles|đứt gân|phình tách động mạch chủ|tiêu cơ vân|nhược cơ nặng)/gi;

const ADR_AMBER_REGEX =
  /(tổn thương thận cấp|AKI|độc thận|độc tai|độc thần kinh|kéo dài khoảng QTc|kéo dài QTc|Hội chứng Red-man|rối loạn đông máu|giảm Prothrombin|tăng INR mạnh|viêm gan ứ mật|quá tải Natri|quá tải Na⁺|hạ Kali máu|hạ K⁺|tăng Kali máu nặng|tăng K⁺ máu nặng|tăng Kali máu|phản ứng (?:kiểu )?Disulfiram|bệnh thần kinh ngoại biên|hạ đường huyết nặng|C\. difficile|bất hoạt nhau|Cisplatin|Methotrexate|Valproic acid|Natri valproat|Warfarin|Ondansetron|5-FU|Busulfan|Colchicin)/gi;

export function renderHighlightedAdrText(text: string): ReactNode {
  const redParts = text.split(ADR_RED_REGEX);
  return redParts.map((segment, rIdx) => {
    if (!segment) return null;
    if (ADR_RED_REGEX.test(segment)) {
      ADR_RED_REGEX.lastIndex = 0;
      return (
        <span
          key={`r-${rIdx}`}
          className="font-extrabold text-red-700 underline decoration-red-300 decoration-2 underline-offset-2 dark:text-red-400 dark:decoration-red-700"
        >
          {segment}
        </span>
      );
    }
    ADR_RED_REGEX.lastIndex = 0;

    const amberParts = segment.split(ADR_AMBER_REGEX);
    return amberParts.map((sub, aIdx) => {
      if (!sub) return null;
      if (ADR_AMBER_REGEX.test(sub)) {
        ADR_AMBER_REGEX.lastIndex = 0;
        const isOncoDrug =
          /Cisplatin|Methotrexate|5-FU|Busulfan|Ondansetron/i.test(sub);
        return (
          <span
            key={`a-${rIdx}-${aIdx}`}
            className={
              isOncoDrug
                ? 'rounded bg-purple-100/90 px-1 font-extrabold text-purple-900 dark:bg-purple-950/70 dark:text-purple-200'
                : 'font-bold text-amber-800 dark:text-amber-300'
            }
          >
            {sub}
          </span>
        );
      }
      ADR_AMBER_REGEX.lastIndex = 0;
      return <span key={`t-${rIdx}-${aIdx}`}>{sub}</span>;
    });
  });
}
