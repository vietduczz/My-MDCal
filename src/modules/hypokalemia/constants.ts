import type { HypokalemiaFormState } from './types';

export const KCL_500MG_MMOL = 6.8;
export const KCL_600MG_MMOL = 8.0;
export const KCL_10_PCT_AMPOULE_MMOL = 13.6; // 10 mL = 1 g KCl = 13.6 mmol K+

export const INITIAL_HYPOKALEMIA_FORM: HypokalemiaFormState = {
  currentK: '',
  targetK: '',
  weightKg: '',
  route: null,
  ivAccess: null,

  severeEcgOrSymptoms: false,
  cardiacOrQtcRisk: false,
  renalImpairment: false,
  nephrotoxicMgDrugs: false,
  serumMg: '',
  arterialPh: '',

  customBatchDoseMmol: '',
  customDiluentVolumeMl: '',
  customInfusionHours: '',
};

/**
 * Benchmark example directly from ha_kali_mau_clinical_app_spec.md (line 58):
 * K+ hiện tại = 2,8 mmol/L, mục tiêu = 3,5 mmol/L, 60 kg, Không uống được (IV), Ngoại biên
 * -> ΔK+ = 0,7 mmol/L -> K+ cần bù = 70 mmol -> chia 2 đợt (35 mmol/đợt hoặc 40 + 30 mmol)
 */
export const SAMPLE_HYPOKALEMIA_FORM: HypokalemiaFormState = {
  currentK: '2,8',
  targetK: '3,5',
  weightKg: '60',
  route: 'iv',
  ivAccess: 'peripheral',

  severeEcgOrSymptoms: false,
  cardiacOrQtcRisk: false,
  renalImpairment: false,
  nephrotoxicMgDrugs: false,
  serumMg: '',
  arterialPh: '',

  customBatchDoseMmol: '',
  customDiluentVolumeMl: '',
  customInfusionHours: '',
};

export interface PotassiumPreparation {
  name: string;
  routeBadge: string;
  mmolPerUnit: string;
  formulaNote: string;
  warning?: string;
}

export const POTASSIUM_PREPARATIONS: PotassiumPreparation[] = [
  {
    name: 'Viên KCl 500 mg',
    routeBadge: 'Đường uống',
    mmolPerUnit: '6,8 mmol K⁺ / viên (~0,5 g KCl)',
    formulaNote: 'Số viên = K⁺ cần bù / 6,8. Uống nguyên viên với nhiều nước sau ăn.',
  },
  {
    name: 'Viên KCl 600 mg (phóng thích chậm)',
    routeBadge: 'Đường uống',
    mmolPerUnit: '8,0 mmol K⁺ / viên',
    formulaNote: 'Số viên = K⁺ cần bù / 8,0. Không bẻ/nghiền viên phóng thích chậm.',
  },
  {
    name: 'Ống KCl 10% (10 mL)',
    routeBadge: 'Pha truyền TM',
    mmolPerUnit: '13,6 mmol K⁺ / ống (1 g KCl)',
    formulaNote: 'Số ống = K⁺ cần bù / 13,6 (theo BYT: 1 g KCl = 13,6 mmol K⁺).',
    warning: 'CẤM TIÊM TĨNH MẠCH TRỰC TIẾP — bắt buộc pha loãng trong NaCl 0,9%.',
  },
  {
    name: 'Panangin (K⁺ + Mg²⁺)',
    routeBadge: 'Hỗ trợ nhẹ',
    mmolPerUnit: 'Viên: ~0,9 mmol K⁺ | Ống: ~2,6 mmol K⁺',
    formulaNote: 'Chỉ dùng hỗ trợ nhẹ / dự phòng.',
    warning: 'KHÔNG dùng làm nguồn chính điều trị hạ K⁺ mức độ vừa–nặng.',
  },
];

export interface ProtocolScenarioRow {
  scenario: string;
  badgeTone: 'sky' | 'amber' | 'orange' | 'rose' | 'red';
  preferredRoute: string;
  regimen: string;
  recheck: string;
}

export const PROTOCOL_SCENARIOS: ProtocolScenarioRow[] = [
  {
    scenario: 'Nhẹ (3,0–3,4 mmol/L), không triệu chứng, uống được',
    badgeTone: 'sky',
    preferredRoute: 'Đường uống',
    regimen: 'KCl uống 20–40 mmol/ngày chia 2–3 lần (3–6 viên KCl 500 mg/ngày).',
    recheck: 'Sau 24 giờ',
  },
  {
    scenario: 'Trung bình (2,5–2,9 mmol/L), không triệu chứng nặng, uống được',
    badgeTone: 'amber',
    preferredRoute: 'Đường uống (hoặc IV nếu mất nhiều)',
    regimen: 'KCl uống 40–80 mmol/ngày chia nhỏ (20 mmol mỗi 4–6 giờ).',
    recheck: 'Sau 4–6 giờ',
  },
  {
    scenario: 'Nhẹ–Trung bình (2,5–3,4 mmol/L) nhưng KHÔNG uống được (nôn, viêm niêm mạc miệng, tắc ruột)',
    badgeTone: 'orange',
    preferredRoute: 'Truyền tĩnh mạch',
    regimen: 'KCl 20–40 mmol pha trong 1.000 mL NaCl 0,9%, truyền tốc độ 10 mmol/giờ.',
    recheck: 'Sau mỗi 40 mmol hoặc 4–6 giờ',
  },
  {
    scenario: 'Nặng (≤ 2,5 mmol/L), chưa có liệt cơ / loạn nhịp nặng',
    badgeTone: 'rose',
    preferredRoute: 'Truyền TM ± Uống',
    regimen:
      'Truyền TM KCl 10 mmol/giờ (và/hoặc uống KCl 10–20 mmol mỗi 2–3 giờ nếu uống được; không cộng dồn quá liều).',
    recheck: 'Sau 2–4 giờ',
  },
  {
    scenario: 'Cấp cứu (≤ 2,5 mmol/L hoặc < 3,0 dùng Digoxin) KÈM liệt cơ / ECG nặng',
    badgeTone: 'red',
    preferredRoute: 'Truyền TM (ưu tiên CVC / Port-a-cath) + Monitor ECG liên tục',
    regimen:
      'Truyền TM KCl 13–20 mmol/giờ (1–1,5 g/giờ, ~1–1,5 ống KCl 10%/giờ) liên tục trong 3 giờ.',
    recheck: 'Sau 2–3 giờ',
  },
];

export interface HypoKEtiologyRow {
  group: string;
  badgeClass: string;
  commonCauses: string;
  oncologyNotes: string;
}

export const HYPOK_ETIOLOGY_TABLE: HypoKEtiologyRow[] = [
  {
    group: 'Mất qua thận',
    badgeClass:
      'bg-rose-100 text-rose-800 border-rose-200 dark:bg-rose-950/60 dark:text-rose-300 dark:border-rose-800/60',
    commonCauses:
      'Lợi tiểu (furosemide, thiazide), hạ Magie máu, đa niệu, toan ống thận typ I/II, cường aldosterone, hội chứng Cushing.',
    oncologyNotes:
      'Cisplatin, Ifosfamide, Cetuximab / Panitumumab (gây hạ Mg²⁺ kéo theo hạ K⁺ kháng trị), Abiraterone, Amphotericin B, u thận / ACTH lạc chỗ.',
  },
  {
    group: 'Mất qua tiêu hóa',
    badgeClass:
      'bg-amber-100 text-amber-800 border-amber-200 dark:bg-amber-950/60 dark:text-amber-300 dark:border-amber-800/60',
    commonCauses:
      'Nôn ói, dẫn lưu dạ dày, tiêu chảy nặng, mở thông hồi tràng, thụt tháo.',
    oncologyNotes:
      'Nôn ói / tiêu chảy do hóa trị, xạ trị vùng bụng–chậu, viêm niêm mạc ruột.',
  },
  {
    group: 'Dịch chuyển vào tế bào',
    badgeClass:
      'bg-indigo-100 text-indigo-800 border-indigo-200 dark:bg-indigo-950/60 dark:text-indigo-300 dark:border-indigo-800/60',
    commonCauses:
      'Insulin, truyền Glucose, kiềm máu, chủ vận β2 (salbutamol), hạ thân nhiệt, liệt chu kỳ Westphal.',
    oncologyNotes:
      'Hội chứng nuôi ăn lại (Refeeding syndrome); điều trị thiếu vitamin B12 / acid folic; Giả hạ K⁺ máu ở bạch cầu cấp/mạn (WBC > 50–100 G/L) để mẫu lâu.',
  },
  {
    group: 'Nhập không đủ',
    badgeClass:
      'bg-slate-200/80 text-slate-800 border-slate-300 dark:bg-slate-800 dark:text-slate-200 dark:border-slate-700',
    commonCauses: 'Thiếu ăn, suy dinh dưỡng, nghiện rượu.',
    oncologyNotes:
      'Chán ăn do ung thư, viêm niêm mạc miệng nặng, tắc nghẽn đường tiêu hóa do khối u.',
  },
];
