import type {
  HyperNaFluidId,
  HyperNaFluidOption,
  HypernatremiaFormState,
  VolumeStatus,
} from './types';

export const HYPERNA_FLUIDS: HyperNaFluidOption[] = [
  {
    id: 'free_water',
    name: 'Nước tự do (Uống / Sonde dạ dày)',
    shortName: 'Nước tự do',
    naConc: 0,
    kConc: 0,
    description: 'Sinh lý và an toàn nhất khi bệnh nhân uống hoặc bơm qua sonde được; tránh tăng đường huyết.',
  },
  {
    id: 'd5w',
    name: 'Glucose 5% (D5W)',
    shortName: 'Glucose 5%',
    naConc: 0,
    kConc: 0,
    description: 'Cung cấp 100% nước tự do đường tĩnh mạch (ưu tiên đẳng thể tích hoặc tăng thể tích + Furosemide).',
  },
  {
    id: 'nacl_045',
    name: 'NaCl 0,45% (Nhược trương)',
    shortName: 'NaCl 0,45%',
    naConc: 77,
    kConc: 0,
    description: 'Ưu tiên khi giảm thể tích (huyết động ổn định) hoặc thay thế D5W khi tăng đường huyết.',
  },
  {
    id: 'nacl_09',
    name: 'NaCl 0,9% (Đẳng trương)',
    shortName: 'NaCl 0,9%',
    naConc: 154,
    kConc: 0,
    description: 'Bước 1 hồi sức tuần hoàn khi tụt HA / sốc giảm thể tích trước khi hạ Na⁺ bằng dịch nhược trương.',
  },
];

export function getHyperNaFluidById(id: HyperNaFluidId): HyperNaFluidOption {
  return HYPERNA_FLUIDS.find((f) => f.id === id) ?? HYPERNA_FLUIDS[1];
}

export const INITIAL_HYPERNATREMIA_FORM: HypernatremiaFormState = {
  ageGroup: null,
  ageYearsInput: '',
  sex: null,
  weightKg: '',
  currentNa: '',
  volumeStatus: null,
  onset: null,
  route: null,

  hemodynamicInstability: false,
  customTargetNa: '',
  customDurationHours: '',
  overrideFluidId: null,

  glucoseInput: '',
  glucoseUnit: 'mmol/L',
  useCorrectedNa: false,
  steroidOrDiabetesRisk: false,
  polyuriaOrDiabetesInsipidus: false,

  addedKPerLiter: '0',

  includeOngoingLosses: false,
  feverTempC: '',
  urineVolumeMlPerH: '',
  urineNa: '',
  urineK: '',
};

/**
 * Representative chronic bedside case:
 * Nam < 65 tuổi, 60 kg, Na+ = 158 mmol/L, Đẳng thể tích, Mạn (> 48h), Cần truyền TM
 * -> TBW = 36 L, Nước thiếu = 4,63 L, Dịch tự động: Glucose 5% (D5W),
 * Mục tiêu tự động 24h: 148,4 mmol/L (-9,6 mmol/L, 0,4 mmol/L/giờ),
 * ΔNa+/1L = -4,27 mmol/L, V = 2.248 mL, Tốc độ = 93,7 mL/giờ (+30 mL/giờ nếu bật mất tiếp diễn).
 */
export const SAMPLE_HYPERNATREMIA_FORM: HypernatremiaFormState = {
  ageGroup: 'under65',
  ageYearsInput: '58',
  sex: 'male',
  weightKg: '60',
  currentNa: '158',
  volumeStatus: 'euvolemic',
  onset: 'chronic',
  route: 'iv',

  hemodynamicInstability: false,
  customTargetNa: '',
  customDurationHours: '',
  overrideFluidId: null,

  glucoseInput: '',
  glucoseUnit: 'mmol/L',
  useCorrectedNa: false,
  steroidOrDiabetesRisk: false,
  polyuriaOrDiabetesInsipidus: false,

  addedKPerLiter: '0',

  includeOngoingLosses: true,
  feverTempC: '',
  urineVolumeMlPerH: '',
  urineNa: '',
  urineK: '',
};

export interface HyperNaEtiologyRow {
  volumeStatus: VolumeStatus;
  label: string;
  subtitle: string;
  badgeClass: string;
  clinicalSigns: string;
  commonCauses: string;
  oncologyNotes: string;
  autoFluidSummary: string;
}

export const HYPERNA_ETIOLOGY_TABLE: HyperNaEtiologyRow[] = [
  {
    volumeStatus: 'hypovolemic',
    label: 'Giảm thể tích',
    subtitle: 'Mất nước > mất muối (Phổ biến nhất)',
    badgeClass:
      'bg-amber-100 text-amber-800 border-amber-200 dark:bg-amber-950/60 dark:text-amber-300 dark:border-amber-800/60',
    clinicalSigns:
      'Da niêm khô, nếp véo da chậm, mạch nhanh, tụt HA tư thế, sụt cân.',
    commonCauses:
      'Thiếu nước uống (người già, rối loạn ý thức), lợi tiểu, lợi niệu thẩm thấu (tăng đường huyết, nuôi ăn giàu đạm/ure, mannitol), tiêu chảy/nôn, sau giải áp tắc nghẽn tiết niệu.',
    oncologyNotes:
      'Giảm uống nước do viêm niêm mạc miệng, khó nuốt, mê sảng; tăng đường huyết do corticoid liều cao; tiêu chảy/nôn do hóa xạ trị; giải áp tắc nghẽn niệu quản do u chậu.',
    autoFluidSummary: 'NaCl 0,9% trước nếu tụt HA/sốc → chuyển NaCl 0,45% (77 mmol/L)',
  },
  {
    volumeStatus: 'euvolemic',
    label: 'Đẳng thể tích',
    subtitle: 'Mất nước tự do đơn thuần',
    badgeClass:
      'bg-teal-100 text-teal-800 border-teal-200 dark:bg-teal-950/60 dark:text-teal-300 dark:border-teal-800/60',
    clinicalSigns:
      'Không phù, huyết động tương đối ổn định, có thể đa niệu nước tiểu loãng.',
    commonCauses:
      'Sốt, mất nước qua da/hô hấp; Đái tháo nhạt trung ương (AVP-D); Đái tháo nhạt do thận (AVP-R).',
    oncologyNotes:
      'AVP-D: Di căn tuyến yên/vùng dưới đồi, u não, sau xạ trị sọ não, bạch cầu cấp (AML). AVP-R: Tăng Calci máu ác tính, hạ Kali máu nặng, Cisplatin, Ifosfamide, Amphotericin B, Foscarnet.',
    autoFluidSummary: 'Nước tự do (uống/sonde) hoặc Glucose 5% (NaCl 0,45% nếu tăng đường huyết) ± DDAVP',
  },
  {
    volumeStatus: 'hypervolemic',
    label: 'Tăng thể tích',
    subtitle: 'Quá tải muối (Hay gặp ở ICU)',
    badgeClass:
      'bg-sky-100 text-sky-800 border-sky-200 dark:bg-sky-950/60 dark:text-sky-300 dark:border-sky-800/60',
    clinicalSigns:
      'Phù ngoại vi, tăng cân, tĩnh mạch cổ nổi, bilan dịch dương lớn.',
    commonCauses:
      'Truyền nhiều NaCl 0,9%, NaCl 3%, NaHCO₃, bù KCl ưu trương trên nền suy thận, hội chứng Cushing/Conn.',
    oncologyNotes:
      'Bù dịch NaCl 0,9% kéo dài trong chăm sóc nội trú / ICU mà không bổ sung nước tự do.',
    autoFluidSummary: 'Glucose 5% (D5W) + Furosemide TM (tạo bilan muối âm; lọc máu nếu vô niệu)',
  },
];
