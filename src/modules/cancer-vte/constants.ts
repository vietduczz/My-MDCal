import type {
  CancerSiteCategory,
  CancerVteFormState,
  VteProphylaxisSubtype,
  VteTreatmentSubtype,
} from './types';

export const INITIAL_CANCER_VTE_FORM: CancerVteFormState = {
  mode: 'treatment',
  treatmentSubtype: 'dvt_proximal_pe',
  prophylaxisSubtype: 'inpatient_medical',

  weightKg: '',
  heightCm: '',
  crClMlMin: '',
  plateletsGL: '',
  cancerSite: null,
  liverFunction: null,

  recurrenceRisk: 'high',
  wbcOver11: false,
  hbUnder10OrEsa: false,
  abdominalPelvicSurgery: false,
  gastricResectionOrVomiting: false,

  hemodynamicInstability: false,
  absoluteContraindication: false,
  strongCypPgpOrAps: false,
  suspectedHit: false,
  hasCentralCatheter: false,
};

/**
 * Representative Gastric Cancer CAT benchmark case:
 * 60 kg, 165 cm (BMI 22.0), CrCl 68 mL/min, PLT 180 G/L, Gastric/Esophageal unresected, Normal liver
 * -> Locks DOAC (ALERT 1 GI bleeding risk) -> Prefers Enoxaparin 60 mg TDD q12h (1 mg/kg q12h).
 */
export const SAMPLE_CANCER_VTE_FORM: CancerVteFormState = {
  mode: 'treatment',
  treatmentSubtype: 'dvt_proximal_pe',
  prophylaxisSubtype: 'inpatient_medical',

  weightKg: '60',
  heightCm: '165',
  crClMlMin: '68',
  plateletsGL: '180',
  cancerSite: 'gastric_esophageal',
  liverFunction: 'normal',

  recurrenceRisk: 'high',
  wbcOver11: false,
  hbUnder10OrEsa: false,
  abdominalPelvicSurgery: false,
  gastricResectionOrVomiting: false,

  hemodynamicInstability: false,
  absoluteContraindication: false,
  strongCypPgpOrAps: false,
  suspectedHit: false,
  hasCentralCatheter: false,
};

export interface TreatmentSubtypeOption {
  id: VteTreatmentSubtype;
  label: string;
  sub: string;
}

export const TREATMENT_SUBTYPE_OPTIONS: TreatmentSubtypeOption[] = [
  {
    id: 'dvt_proximal_pe',
    label: 'DVT đoạn gần / PE cấp',
    sub: 'Chống đông ngay · Kéo dài ≥ 3–6 tháng',
  },
  {
    id: 'dvt_distal',
    label: 'DVT chi dưới đoạn xa',
    sub: 'Nguy cơ tái phát thấp hơn khi giảm tiểu cầu',
  },
  {
    id: 'crt',
    label: 'Huyết khối Catheter (CRT)',
    sub: 'Giữ catheter nếu hoạt động tốt, không nhiễm trùng',
  },
  {
    id: 'spvt',
    label: 'Huyết khối TM tạng (SPVT)',
    sub: 'Cân nhắc LMWH ưu tiên nếu u đường tiêu hóa',
  },
];

export interface ProphylaxisSubtypeOption {
  id: VteProphylaxisSubtype;
  label: string;
  sub: string;
}

export const PROPHYLAXIS_SUBTYPE_OPTIONS: ProphylaxisSubtypeOption[] = [
  {
    id: 'inpatient_medical',
    label: 'Nội trú nội khoa ung thư',
    sub: 'NCCN 2026: Dự phòng hầu hết BN nằm viện cấp',
  },
  {
    id: 'major_surgery',
    label: 'Phẫu thuật ung thư (> 45 phút)',
    sub: '7–10 ngày · Kéo dài 4 tuần nếu bụng–chậu',
  },
  {
    id: 'outpatient_chemo',
    label: 'Ngoại trú hóa trị toàn thân',
    sub: 'Dựa theo điểm Khorana ≥ 2 (tối đa 6 tháng)',
  },
];

export interface CancerSiteOption {
  id: CancerSiteCategory;
  label: string;
  shortBadge: string;
  badgeTone: 'rose' | 'amber' | 'sky' | 'purple' | 'slate';
  khoranaPoints: number | null; // null = Khorana not applicable
  highGiGuBleedRisk: boolean;
}

export const CANCER_SITE_OPTIONS: CancerSiteOption[] = [
  {
    id: 'gastric_esophageal',
    label: 'Dạ dày / Thực quản (chưa cắt)',
    shortBadge: '+2 Khorana · XH GI cao',
    badgeTone: 'rose',
    khoranaPoints: 2,
    highGiGuBleedRisk: true,
  },
  {
    id: 'pancreas',
    label: 'Ung thư Tụy',
    shortBadge: '+2 Khorana · VTE rất cao',
    badgeTone: 'amber',
    khoranaPoints: 2,
    highGiGuBleedRisk: false,
  },
  {
    id: 'gi_other_unresected',
    label: 'Đường tiêu hóa khác chưa cắt (đại trực tràng...)',
    shortBadge: 'XH GI cao · Ưu tiên LMWH',
    badgeTone: 'rose',
    khoranaPoints: 0,
    highGiGuBleedRisk: true,
  },
  {
    id: 'genitourinary',
    label: 'Tiết niệu / Bàng quang / Tinh hoàn',
    shortBadge: '+1 Khorana · Thận trọng DOAC',
    badgeTone: 'amber',
    khoranaPoints: 1,
    highGiGuBleedRisk: true,
  },
  {
    id: 'lung',
    label: 'Ung thư Phổi',
    shortBadge: '+1 Khorana',
    badgeTone: 'sky',
    khoranaPoints: 1,
    highGiGuBleedRisk: false,
  },
  {
    id: 'gynecologic',
    label: 'Ung thư Phụ khoa',
    shortBadge: '+1 Khorana',
    badgeTone: 'sky',
    khoranaPoints: 1,
    highGiGuBleedRisk: false,
  },
  {
    id: 'lymphoma',
    label: 'U lympho (Lymphoma)',
    shortBadge: '+1 Khorana',
    badgeTone: 'sky',
    khoranaPoints: 1,
    highGiGuBleedRisk: false,
  },
  {
    id: 'brain',
    label: 'U não nguyên phát / Di căn não',
    shortBadge: 'Ưu tiên LMWH (ESMO)',
    badgeTone: 'purple',
    khoranaPoints: null,
    highGiGuBleedRisk: false,
  },
  {
    id: 'myeloma',
    label: 'Đa u tủy xương (IMiD)',
    shortBadge: 'Dùng SAVED / IMPEDE',
    badgeTone: 'purple',
    khoranaPoints: null,
    highGiGuBleedRisk: false,
  },
  {
    id: 'other',
    label: 'Ung thư khác (Vú, đầu cổ, phần mềm...)',
    shortBadge: '0 điểm Khorana',
    badgeTone: 'slate',
    khoranaPoints: 0,
    highGiGuBleedRisk: false,
  },
];

export interface AnticoagulantContraRow {
  drugClass: string;
  absolute: string;
  relative: string;
}

export const ANTICOAGULANT_CONTRA_TABLE: AnticoagulantContraRow[] = [
  {
    drugClass: 'UFH (Heparin không phân đoạn)',
    absolute: '• HIT cấp hoặc mới xảy ra.\n• Quá mẫn với Heparin.',
    relative: '• Tiền sử HIT cũ (ưu tiên thuốc không chứa Heparin).',
  },
  {
    drugClass: 'LMWH (Enoxaparin, Dalteparin)',
    absolute:
      '• HIT cấp hoặc mới xảy ra.\n• Dị ứng sản phẩm từ lợn hoặc dị ứng LMWH.\n• Đang lưu catheter trục thần kinh với liều > 40 mg/ngày (Enoxaparin).',
    relative:
      '• Tiền sử HIT cũ.\n• Suy thận nặng (CrCl < 30 mL/phút): giảm liều Enoxaparin (1 mg/kg/24h điều trị; 30 mg/ngày dự phòng) hoặc chuyển UFH; tránh Dalteparin; cân nhắc đo anti-Xa.',
  },
  {
    drugClass: 'Fondaparinux (ít sẵn có tại VN)',
    absolute:
      '• Suy thận nặng (CrCl < 30 mL/phút).\n• Đang lưu catheter trục thần kinh.',
    relative:
      '• Suy thận trung bình (CrCl 30–50 mL/phút), cân nặng < 50 kg, tuổi > 75.',
  },
  {
    drugClass: 'DOACs (Apixaban, Rivaroxaban, Dabigatran, Edoxaban)',
    absolute:
      '• Hội chứng kháng phospholipid (APS) (ưu tiên Warfarin).\n• Phụ nữ có thai hoặc đang cho con bú.\n• Suy thận giai đoạn IV–V (CrCl < 30 mL/phút) (riêng Apixaban có dữ liệu quan sát lọc máu, NCCN 2026 thận trọng ngoài chỉ định chuẩn).\n• Bệnh gan có ý nghĩa lâm sàng: Apixaban/Rivaroxaban/Edoxaban (Child-Pugh B/C hoặc AST/ALT > 3× ULN, Bilirubin > 2× ULN); Dabigatran (Child-Pugh C hoặc AST/ALT > 2× ULN).\n• Thuốc ức chế/cảm ứng mạnh kép CYP3A4 + P-gp (Apixaban/Rivaroxaban) hoặc P-gp (Dabigatran/Edoxaban).\n• Đang lưu catheter trục thần kinh; PLT < 50 G/L.',
    relative:
      '• U hoặc tổn thương đường tiêu hóa (đặc biệt dạ dày–thực quản) / đường tiết niệu chưa cắt (tăng nguy cơ xuất huyết).\n• Cân nặng < 50 kg (cảnh báo mới NCCN 1.2026; tránh Apixaban dự phòng nếu < 40 kg).\n• Sau cắt dạ dày / cắt ruột non đoạn gần (giảm hấp thu; không dùng Dabigatran qua sonde dạ dày).\n• Suy gan/thận nhẹ–trung bình hoặc hóa trị độc gan/thận; tương tác trung bình (Rifampin, Carbamazepine, Enzalutamide).',
  },
  {
    drugClass: 'Warfarin / Sintrom (Kháng Vitamin K)',
    absolute:
      '• Phụ nữ có thai (gây quái thai).\n• HIT cấp khi tiểu cầu chưa hồi phục ≥ 150 G/L (nguy cơ hoại tử chi tĩnh mạch).',
    relative:
      '• Tương tác CYP2C9, CYP1A2, CYP3A4.\n• Nôn nhiều, kém hấp thu do hóa trị, thay đổi Vitamin K ăn uống hoặc không theo dõi INR định kỳ được.',
  },
];

export interface UfhApttRow {
  apttRange: string;
  bolusRule: string;
  rateChange: string;
  bolusPerKg: number;
  rateDeltaPerKg: number;
  holdHours: number;
}

export const UFH_APTT_TABLE: UfhApttRow[] = [
  {
    apttRange: '< 35 giây (< 1,2× chứng)',
    bolusRule: 'Bolus lại 80 IU/kg',
    rateChange: 'Tăng tốc độ truyền +4 IU/kg/giờ',
    bolusPerKg: 80,
    rateDeltaPerKg: 4,
    holdHours: 0,
  },
  {
    apttRange: '35 – 45 giây (1,2 – 1,5× chứng)',
    bolusRule: 'Bolus lại 40 IU/kg',
    rateChange: 'Tăng tốc độ truyền +2 IU/kg/giờ',
    bolusPerKg: 40,
    rateDeltaPerKg: 2,
    holdHours: 0,
  },
  {
    apttRange: '46 – 70 giây (1,5 – 2,3× chứng — ĐÍCH)',
    bolusRule: 'Không bolus',
    rateChange: 'Giữ nguyên tốc độ truyền (kiểm tra lại sau 6h, ổn định → mỗi 24h)',
    bolusPerKg: 0,
    rateDeltaPerKg: 0,
    holdHours: 0,
  },
  {
    apttRange: '71 – 90 giây (2,3 – 3,0× chứng)',
    bolusRule: 'Không bolus',
    rateChange: 'Giảm tốc độ truyền −2 IU/kg/giờ',
    bolusPerKg: 0,
    rateDeltaPerKg: -2,
    holdHours: 0,
  },
  {
    apttRange: '> 90 giây (> 3,0× chứng)',
    bolusRule: 'Ngừng truyền 2 giờ',
    rateChange: 'Sau đó giảm tốc độ truyền −3 IU/kg/giờ',
    bolusPerKg: 0,
    rateDeltaPerKg: -3,
    holdHours: 2,
  },
];
