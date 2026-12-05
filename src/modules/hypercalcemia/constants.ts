import type { HypercalcemiaFormState } from './types';

export const INITIAL_HYPERCALCEMIA_FORM: HypercalcemiaFormState = {
  calciumType: 'total',
  calciumInput: '',
  calciumUnit: 'mmol/L',
  albuminInput: '',
  albuminUnit: 'g/L',
  crClInput: '',
  weightKg: '',
  symptomLevel: null,

  heartFailureOrOverload: false,
  steroidResponsiveCause: false,
  bisphosphonateRefractory: false,
  onDigoxin: false,
  anuriaOrRefractoryRenal: false,
};

/**
 * Representative oncology severe hypercalcemia case:
 * Ca2+ toàn phần = 3,30 mmol/L, Albumin = 25 g/L -> Ca hiệu chỉnh = 3,60 mmol/L (14,4 mg/dL, Nặng),
 * CrCl = 45 mL/phút (-> Zoledronic acid giảm liều 3,3 mg truyền 30–60 phút),
 * Cân nặng = 55 kg (-> Calcitonin 220–440 IU SC/IM; Pamidronate 55–82,5 mg),
 * Triệu chứng nặng (lơ mơ).
 */
export const SAMPLE_HYPERCALCEMIA_FORM: HypercalcemiaFormState = {
  calciumType: 'total',
  calciumInput: '3,30',
  calciumUnit: 'mmol/L',
  albuminInput: '25',
  albuminUnit: 'g/L',
  crClInput: '45',
  weightKg: '55',
  symptomLevel: 'severe',

  heartFailureOrOverload: false,
  steroidResponsiveCause: false,
  bisphosphonateRefractory: false,
  onDigoxin: false,
  anuriaOrRefractoryRenal: false,
};

export interface ZoledronicCrClRow {
  crClRange: string;
  dose: string;
  infusionTime: string;
  action: string;
  isDanger?: boolean;
}

export const ZOLEDRONIC_CRCL_TABLE: ZoledronicCrClRow[] = [
  {
    crClRange: '> 60 mL/phút',
    dose: '4,0 mg',
    infusionTime: '15–30 phút',
    action: 'Dùng liều chuẩn (pha trong 50–100 mL NaCl 0,9% hoặc D5W).',
  },
  {
    crClRange: '50 – 60 mL/phút',
    dose: '3,5 mg',
    infusionTime: '30–60 phút',
    action: 'Giảm liều + kéo dài thời gian truyền để bảo vệ thận.',
  },
  {
    crClRange: '40 – 49 mL/phút',
    dose: '3,3 mg',
    infusionTime: '30–60 phút',
    action: 'Giảm liều + kéo dài thời gian truyền để bảo vệ thận.',
  },
  {
    crClRange: '30 – 39 mL/phút',
    dose: '3,0 mg',
    infusionTime: '30–60 phút',
    action: 'Giảm liều + kéo dài thời gian truyền + theo dõi Creatinine sát.',
  },
  {
    crClRange: '< 30 mL/phút',
    dose: 'CHỐNG CHỈ ĐỊNH',
    infusionTime: '—',
    action: 'Khóa Zoledronic acid → Tự động chuyển sang Denosumab 120 mg SC.',
    isDanger: true,
  },
];

export interface HcmMechanismRow {
  mechanism: string;
  proportion: string;
  badgeClass: string;
  tumors: string;
  labs: string;
  specificTreatment: string;
}

export const HCM_MECHANISMS_TABLE: HcmMechanismRow[] = [
  {
    mechanism: '1. Thể dịch (Humoral HCM — tiết PTHrP)',
    proportion: '~80%',
    badgeClass:
      'bg-rose-100 text-rose-800 border-rose-200 dark:bg-rose-950/60 dark:text-rose-300 dark:border-rose-800/60',
    tumors:
      'Ung thư phổi, tế bào vảy đầu cổ / thực quản / cổ tử cung, thận, vú, bàng quang, buồng trứng.',
    labs: 'PTH thấp, PTHrP tăng, Phospho thấp, 1,25(OH)₂D thấp / bình thường.',
    specificTreatment: 'Bù dịch NaCl 0,9% + Bisphosphonate TM hoặc Denosumab.',
  },
  {
    mechanism: '2. Tiêu xương tại chỗ (Osteolytic)',
    proportion: '~20%',
    badgeClass:
      'bg-amber-100 text-amber-800 border-amber-200 dark:bg-amber-950/60 dark:text-amber-300 dark:border-amber-800/60',
    tumors: 'Đa u tủy xương (MIP-1α, RANKL, IL-6), ung thư vú di căn xương.',
    labs: 'PTH thấp, Phospho bình thường / tăng, PTHrP thấp.',
    specificTreatment:
      'Bù dịch + Bisphosphonate TM hoặc Denosumab (Đa u tủy xương có thể đáp ứng thêm Corticoid).',
  },
  {
    mechanism: '3. Tăng Calcitriol (1,25(OH)₂D)',
    proportion: '~1%',
    badgeClass:
      'bg-purple-100 text-purple-800 border-purple-200 dark:bg-purple-950/60 dark:text-purple-300 dark:border-purple-800/60',
    tumors:
      'U lympho Hodgkin & Không Hodgkin, u tế bào mầm buồng trứng (ngoài ung thư: lao, sarcoidosis).',
    labs: 'PTH thấp, 1,25(OH)₂D tăng, Phospho bình thường / tăng.',
    specificTreatment: 'Bổ sung Glucocorticoid + bù dịch ± thuốc chống hủy xương.',
  },
  {
    mechanism: '4. Tiết PTH lạc chỗ / Cường cận giáp (PHPT)',
    proportion: '< 1%',
    badgeClass:
      'bg-sky-100 text-sky-800 border-sky-200 dark:bg-sky-950/60 dark:text-sky-300 dark:border-sky-800/60',
    tumors: 'Ung thư biểu mô tuyến cận giáp, u thần kinh nội tiết; hoặc PHPT lành tính.',
    labs: 'PTH tăng (hoặc không bị ức chế), Phospho thấp.',
    specificTreatment:
      'Phẫu thuật nếu có chỉ định; Cinacalcet cho ung thư biểu mô tuyến cận giáp.',
  },
];
