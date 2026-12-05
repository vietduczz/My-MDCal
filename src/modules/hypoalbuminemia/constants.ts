import type {
  AlbuminClinicalContext,
  HypoalbuminemiaFormState,
} from './types';

export const INITIAL_HYPOALBUMINEMIA_FORM: HypoalbuminemiaFormState = {
  albuminInput: '',
  albuminUnit: 'g/L',
  weightKg: '',
  clinicalContext: null,
  ascitesVolumeL: '',

  heartFailureOrOverload: false,
  isOncologyPatient: false,
};

/**
 * Representative Cirrhosis SBP benchmark case:
 * Albumin = 22 g/L, Cân nặng = 60 kg, Xơ gan — SBP
 * -> Ngày 1: 1,5 × 60 = 90 g (4,5 chai 20% 100 mL / 9 chai 20% 50 mL) trong 6 giờ đầu;
 *    Ngày 3: 1,0 × 60 = 60 g (3 chai 20% 100 mL);
 *    Trần ngày: ≤ 120 g/ngày; Tham khảo công thức 2 (đích 25 g/L): (25-22)×60×0,8/10 = 14,4 g.
 */
export const SAMPLE_HYPOALBUMINEMIA_FORM: HypoalbuminemiaFormState = {
  albuminInput: '22',
  albuminUnit: 'g/L',
  weightKg: '60',
  clinicalContext: 'cirrhosis_sbp',
  ascitesVolumeL: '',

  heartFailureOrOverload: false,
  isOncologyPatient: false,
};

export interface ClinicalContextOption {
  id: AlbuminClinicalContext;
  title: string;
  shortTag: string;
  tagTone: 'teal' | 'amber' | 'rose';
}

export const CLINICAL_CONTEXT_OPTIONS: ClinicalContextOption[] = [
  {
    id: 'cirrhosis_paracentesis',
    title: 'Xơ gan — Chọc tháo dịch báng lượng lớn (> 5 L)',
    shortTag: 'Có chỉ định (PICD)',
    tagTone: 'teal',
  },
  {
    id: 'cirrhosis_sbp',
    title: 'Xơ gan — Viêm phúc mạc nhiễm khuẩn nguyên phát (SBP)',
    shortTag: 'Có chỉ định chuẩn',
    tagTone: 'teal',
  },
  {
    id: 'cirrhosis_hrs',
    title: 'Xơ gan — Hội chứng gan–thận (HRS-AKI)',
    shortTag: 'Có chỉ định + Co mạch',
    tagTone: 'teal',
  },
  {
    id: 'septic_shock',
    title: 'Sốc nhiễm khuẩn / Sepsis đã bù lượng lớn dịch tinh thể',
    shortTag: 'Cân nhắc bổ sung',
    tagTone: 'amber',
  },
  {
    id: 'nephrotic_refractory',
    title: 'Hội chứng thận hư nặng / Phù toàn thân kháng lợi tiểu (Albumin < 20 g/L)',
    shortTag: 'Cân nhắc ngắn hạn',
    tagTone: 'amber',
  },
  {
    id: 'oncology_isolated_severe',
    title: 'Hạ Albumin đơn thuần ở BN Ung thư (Albumin < 25 g/L — Thực hành lâm sàng)',
    shortTag: 'Có chỉ định (< 25 g/L)',
    tagTone: 'teal',
  },
  {
    id: 'isolated_malnutrition_cancer',
    title: 'Hạ Albumin đơn thuần khác (≥ 25 g/L) / Suy dinh dưỡng / Cổ trướng ác tính',
    shortTag: 'Không khuyến cáo (ICTMG)',
    tagTone: 'rose',
  },
];

export interface AlbuminPreparationRow {
  name: string;
  vnVials: string;
  physiology: string;
  maxRate: string;
}

export const ALBUMIN_PREPARATIONS: AlbuminPreparationRow[] = [
  {
    name: 'Albumin 5%',
    vnVials: 'Chai 250 mL = 12,5 g',
    physiology:
      'Đẳng áp keo — bù thể tích lòng mạch 1:1 (sốc / sepsis, giảm thể tích, thay huyết tương).',
    maxRate:
      '2–5 mL/phút (120–300 mL/giờ); giảm còn 1–2 mL/phút nếu nguy cơ quá tải dịch.',
  },
  {
    name: 'Albumin 20%',
    vnVials: 'Chai 50 mL = 10 g · Chai 100 mL = 20 g',
    physiology:
      'Ưu trương keo — kéo dịch từ khoảng kẽ vào lòng mạch gấp ~4 lần thể tích truyền (xơ gan, phù nặng, hạn chế dịch).',
    maxRate:
      '1–2 mL/phút (60–120 mL/giờ: chai 50 mL trong 30–60 phút, chai 100 mL trong 1–2 giờ; truyền chậm 2–4 giờ nếu người già / suy tim).',
  },
  {
    name: 'Albumin 25%',
    vnVials: 'Chai 50 mL = 12,5 g · Chai 100 mL = 25 g',
    physiology:
      'Ưu trương keo mạnh — kéo dịch gấp ~5 lần thể tích truyền.',
    maxRate:
      '≤ 1–2 mL/phút (60–120 mL/giờ; ưu tiên truyền chậm 2–4 giờ để tránh phù phổi cấp).',
  },
];

export interface HypoAlbEtiologyRow {
  mechanism: string;
  badgeClass: string;
  commonCauses: string;
  oncologyNotes: string;
}

export const HYPOALB_ETIOLOGY_TABLE: HypoAlbEtiologyRow[] = [
  {
    mechanism: '1. Giảm tổng hợp',
    badgeClass:
      'bg-amber-100 text-amber-800 border-amber-200 dark:bg-amber-950/60 dark:text-amber-300 dark:border-amber-800/60',
    commonCauses: 'Xơ gan, suy gan cấp/mạn; suy dinh dưỡng nặng, kém hấp thu.',
    oncologyNotes:
      'Suy kiệt ung thư (cancer cachexia), viêm hệ thống mạn tính do u, di căn gan lan tỏa, viêm niêm mạc / chán ăn do hóa xạ trị.',
  },
  {
    mechanism: '2. Tăng mất Albumin',
    badgeClass:
      'bg-rose-100 text-rose-800 border-rose-200 dark:bg-rose-950/60 dark:text-rose-300 dark:border-rose-800/60',
    commonCauses:
      'Hội chứng thận hư (tiểu đạm > 3,5 g/24h), bệnh ruột mất protein, bỏng nặng, chọc tháo dịch lặp lại.',
    oncologyNotes:
      'Tràn dịch màng bụng / màng phổi ác tính chọc tháo nhiều lần, rò tiêu hóa / dưỡng chấp, tổn thương cầu thận cận ung thư hoặc do thuốc đích (kháng VEGF / TKI).',
  },
  {
    mechanism: '3. Thoát mạch / Phân bố lại',
    badgeClass:
      'bg-purple-100 text-purple-800 border-purple-200 dark:bg-purple-950/60 dark:text-purple-300 dark:border-purple-800/60',
    commonCauses:
      'Nhiễm khuẩn huyết, sốc, viêm tụy cấp, chấn thương / hậu phẫu lớn (hội chứng rò mao mạch).',
    oncologyNotes:
      'Sốc nhiễm khuẩn giảm bạch cầu hạt, hội chứng giải phóng cytokine (CRS), viêm mạnh sau phẫu thuật ung thư lớn.',
  },
  {
    mechanism: '4. Hòa loãng máu',
    badgeClass:
      'bg-sky-100 text-sky-800 border-sky-200 dark:bg-sky-950/60 dark:text-sky-300 dark:border-sky-800/60',
    commonCauses: 'Quá tải dịch truyền tinh thể, suy tim ứ huyết, SIADH.',
    oncologyNotes: 'Truyền dịch kéo dài trong hóa trị hoặc hồi sức nội trú.',
  },
];
