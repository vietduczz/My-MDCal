import type {
  HyponatremiaFormState,
  IvFluidOption,
  VolumeStatus,
} from './types';

export const IV_FLUIDS: IvFluidOption[] = [
  {
    id: 'nacl_3',
    name: 'NaCl 3%',
    shortName: 'NaCl 3%',
    tonicityLabel: 'Ưu trương',
    naConc: 513,
    kConc: 0,
    clinicalIndication:
      'Triệu chứng thần kinh nặng, hạ Na⁺ cấp tính (≤ 48h), hoặc hạ Na⁺ nặng cần nâng kiểm soát chặt.',
  },
  {
    id: 'nacl_09',
    name: 'NaCl 0,9%',
    shortName: 'NaCl 0,9%',
    tonicityLabel: 'Đẳng trương',
    naConc: 154,
    kConc: 0,
    clinicalIndication:
      'Hạ Na⁺ giảm thể tích (mất nước, nôn, tiêu chảy, mất muối qua thận do Cisplatin).',
    cautionNote: 'Thận trọng trong SIADH: có thể làm hạ Na⁺ thêm do hiện tượng khử muối (desalination).',
  },
  {
    id: 'ringer_lactate',
    name: 'Ringer Lactate',
    shortName: 'Ringer Lactate',
    tonicityLabel: 'Cân bằng (130 Na⁺)',
    naConc: 130,
    kConc: 4,
    clinicalIndication: 'Bù thể tích nhẹ–trung bình.',
    cautionNote: '[Na⁺] = 130 mmol/L thấp hơn NaCl 0,9%; không nâng được Na⁺ nếu Na⁺ máu ≥ 134 mmol/L.',
  },
  {
    id: 'd5w',
    name: 'Glucose 5% (D5W)',
    shortName: 'Glucose 5%',
    tonicityLabel: 'Nước tự do (Cứu hộ)',
    naConc: 0,
    kConc: 0,
    clinicalIndication:
      'Cứu hộ khi bù quá mức (truyền 6 mL/kg trong 2h giúp hạ ~2 mmol/L).',
    cautionNote: 'Không dùng để nâng Na⁺ máu — chứa 0 mmol/L Na⁺.',
  },
];

export const INITIAL_HYPONATREMIA_FORM: HyponatremiaFormState = {
  ageGroup: null,
  ageYearsInput: '',
  sex: null,
  weightKg: '',
  currentNa: '',
  targetNa: '',
  currentK: '',
  fluidId: null,
  durationHours: '24',

  severeNeuroSymptoms: false,
  volumeStatus: null,
  manualOdsOverride: null,
  glucoseInput: '',
  glucoseUnit: 'mmol/L',
  useCorrectedNa: false,
  addedKPerLiter: '0',
};

/**
 * Benchmark validation case:
 * Nam < 65 tuổi, 60 kg, Na+ = 118, mục tiêu 124, K+ = 4,0, NaCl 3%, 24h
 * -> TBW = 36 L, Na+ thiếu = 216 mmol, ΔNa+/1L = +10,68 mmol/L, V ≈ 562 mL, tốc độ ≈ 23,4 mL/giờ
 */
export const SAMPLE_CASE_FORM: HyponatremiaFormState = {
  ageGroup: 'under65',
  ageYearsInput: '54',
  sex: 'male',
  weightKg: '60',
  currentNa: '118',
  targetNa: '124',
  currentK: '4,0',
  fluidId: 'nacl_3',
  durationHours: '24',

  severeNeuroSymptoms: false,
  volumeStatus: 'euvolemic',
  manualOdsOverride: null,
  glucoseInput: '',
  glucoseUnit: 'mmol/L',
  useCorrectedNa: false,
  addedKPerLiter: '0',
};

export interface VolumeSuggestion {
  status: VolumeStatus;
  label: string;
  shortDesc: string;
  recommendedFluidId: 'nacl_09' | 'nacl_3';
  guidanceTitle: string;
  guidanceBody: string;
}

export const VOLUME_STATUS_SUGGESTIONS: Record<VolumeStatus, VolumeSuggestion> = {
  hypovolemic: {
    status: 'hypovolemic',
    label: 'Giảm thể tích',
    shortDesc: 'Da khô, mạch nhanh, tụt HA tư thế',
    recommendedFluidId: 'nacl_09',
    guidanceTitle: 'Gợi ý: NaCl 0,9% (154 mmol/L)',
    guidanceBody:
      'Ưu tiên phục hồi thể tích tuần hoàn bằng NaCl 0,9% (lưu ý: khi hồi phục thể tích, ADH giảm đột ngột có thể gây thải nước tự do nhanh → theo dõi Na⁺ sát). Với RSWS do Cisplatin, tuyệt đối không hạn chế dịch.',
  },
  euvolemic: {
    status: 'euvolemic',
    label: 'Đẳng thể tích',
    shortDesc: 'Không phù, không mất nước (SIADH...)',
    recommendedFluidId: 'nacl_3',
    guidanceTitle: 'Gợi ý: Hạn chế dịch / Phác đồ SIADH — hoặc NaCl 3% nếu nặng',
    guidanceBody:
      'Nếu không có triệu chứng nặng: xem Tab SIADH (hạn chế dịch, Urea, Tolvaptan). Nếu có triệu chứng thần kinh hoặc cần nâng Na⁺ kiểm soát chặt: chọn NaCl 3%. Tránh NaCl 0,9% đơn thuần trong SIADH vì có thể làm hạ Na⁺ thêm.',
  },
  hypervolemic: {
    status: 'hypervolemic',
    label: 'Tăng thể tích',
    shortDesc: 'Phù, cổ chướng, tĩnh mạch cổ nổi',
    recommendedFluidId: 'nacl_3',
    guidanceTitle: 'Gợi ý: Hạn chế dịch + Lợi tiểu quai (chỉ dùng NaCl 3% khi nặng)',
    guidanceBody:
      'Điều trị nền suy tim / xơ gan / hội chứng thận hư bằng hạn chế muối-nước và lợi tiểu quai. Chỉ dùng NaCl 3% liều kiểm soát chặt (thường phối hợp lợi tiểu quai) nếu có triệu chứng thần kinh nặng; tránh quá tải dịch với NaCl 0,9%.',
  },
};

export interface EtiologyRow {
  volumeStatus: VolumeStatus;
  label: string;
  badgeClass: string;
  clinicalSigns: string;
  commonCauses: string;
  oncologyNotes: string;
  fluidPriority: string;
}

export const ECV_ETIOLOGY_TABLE: EtiologyRow[] = [
  {
    volumeStatus: 'hypovolemic',
    label: 'Giảm thể tích',
    badgeClass:
      'bg-amber-100 text-amber-800 border-amber-200 dark:bg-amber-950/60 dark:text-amber-300 dark:border-amber-800/60',
    clinicalSigns: 'Da khô, niêm mạc khô, mạch nhanh, tụt HA tư thế, Hct / Ure máu tăng.',
    commonCauses: 'Nôn ói, tiêu chảy, dò tiêu hóa, bỏng, dùng lợi tiểu, suy thượng thận tiên phát.',
    oncologyNotes:
      'Hội chứng mất muối qua thận do Cisplatin (RSWS) — tuyệt đối không được hạn chế dịch.',
    fluidPriority: 'Bù NaCl 0,9% + bổ sung muối/điện giải',
  },
  {
    volumeStatus: 'euvolemic',
    label: 'Đẳng thể tích',
    badgeClass:
      'bg-teal-100 text-teal-800 border-teal-200 dark:bg-teal-950/60 dark:text-teal-300 dark:border-teal-800/60',
    clinicalSigns: 'Không phù, không dấu mất nước, huyết động ổn định.',
    commonCauses: 'SIADH, suy giáp nặng, suy thượng thận thứ phát, lợi tiểu thiazide, uống nhiều nước ít muối.',
    oncologyNotes:
      'SIADH cận ung thư (SCLC, ung thư đầu cổ, u não), vincristine, cyclophosphamide, suy thượng thận do thuốc miễn dịch (ICI).',
    fluidPriority: 'Hạn chế dịch / Phác đồ SIADH; NaCl 3% nếu triệu chứng nặng',
  },
  {
    volumeStatus: 'hypervolemic',
    label: 'Tăng thể tích',
    badgeClass:
      'bg-sky-100 text-sky-800 border-sky-200 dark:bg-sky-950/60 dark:text-sky-300 dark:border-sky-800/60',
    clinicalSigns: 'Phù ngoại biên, cổ chướng, tĩnh mạch cổ nổi, ran ẩm phổi.',
    commonCauses: 'Suy tim sung huyết, xơ gan cổ chướng, hội chứng thận hư, suy thận cấp/mạn.',
    oncologyNotes: 'Tràn dịch đa màng do ung thư, suy kiệt giảm albumin máu nặng.',
    fluidPriority: 'Hạn chế muối-nước + lợi tiểu quai; NaCl 3% thận trọng nếu cấp cứu',
  },
];
