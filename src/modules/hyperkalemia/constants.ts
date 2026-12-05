import type { HyperkalemiaFormState } from './types';

export const INITIAL_HYPERKALEMIA_FORM: HyperkalemiaFormState = {
  currentK: '',
  ecgChange: null,
  glucoseInput: '',
  glucoseUnit: 'mmol/L',
  weightKg: '',
  renalStatus: null,

  hemodynamicInstability: false,
  arterialPh: '',
  tumorLysisSyndrome: false,
  highWbcOrPlt: false,
  digoxinToxicityRisk: false,
  cancerCachexia: false,
};

/**
 * Representative emergency oncology/renal test case:
 * K+ = 6,6 mmol/L, Sóng T nhọn, Glucose = 6,2 mmol/L (< 7,0 -> cần truyền duy trì D10%),
 * Cân nặng = 55 kg, Suy thận eGFR < 30 (giảm Insulin còn 5 UI).
 */
export const SAMPLE_HYPERKALEMIA_FORM: HyperkalemiaFormState = {
  currentK: '6,6',
  ecgChange: 'peaked_t',
  glucoseInput: '6,2',
  glucoseUnit: 'mmol/L',
  weightKg: '55',
  renalStatus: 'ckd_egfr_lt_30',

  hemodynamicInstability: false,
  arterialPh: '',
  tumorLysisSyndrome: false,
  highWbcOrPlt: false,
  digoxinToxicityRisk: false,
  cancerCachexia: false,
};

export interface EliminationMeasure {
  name: string;
  badge: string;
  dose: string;
  onset: string;
  clinicalNotes: string;
  warning?: string;
}

export const ELIMINATION_MEASURES: EliminationMeasure[] = [
  {
    name: 'Lợi tiểu quai (Furosemide)',
    badge: 'Thải qua thận',
    dose: '40–60 mg tiêm TM (có thể tăng liều nếu suy thận mạn)',
    onset: '15–30 phút',
    clinicalNotes:
      'Chỉ hiệu quả khi bệnh nhân còn nước tiểu và không thiếu dịch (cân nhắc bù NaCl 0,9% song song nếu đẳng/giảm thể tích).',
  },
  {
    name: 'Sodium Zirconium Cyclosilicate (SZC — Lokelma)',
    badge: 'Ưu tiên mới 2024–2026',
    dose: '10 g uống × 3 lần/ngày (tối đa 48h), sau đó duy trì 5–10 g/ngày',
    onset: '~1 giờ',
    clinicalNotes:
      'An toàn nhất, hạ K⁺ nhanh, ưu tiên thay thế Kayexalate nếu cơ sở có thuốc.',
  },
  {
    name: 'Patiromer',
    badge: 'Cập nhật mới',
    dose: '8,4 g uống 1 lần/ngày',
    onset: '4–7 giờ',
    clinicalNotes:
      'Phù hợp kiểm soát tăng K⁺ mạn tính / duy trì thuốc tim mạch (RAASi).',
  },
  {
    name: 'Kayexalate / Resonium (SPS)',
    badge: 'Phổ biến tại VN (BYT)',
    dose: 'Uống 15–30 g (pha nước)',
    onset: '1–2 giờ (đỉnh 6 giờ)',
    clinicalNotes: 'Nhựa trao đổi ion thải K⁺ qua đường tiêu hóa.',
    warning:
      'CẢNH BÁO: Tránh pha với Sorbitol do nguy cơ hoại tử đại tràng (đặc biệt ở bệnh nhân ung thư suy kiệt, táo bón, sau mổ bụng).',
  },
  {
    name: 'Lọc máu cấp cứu (IHD / CRRT)',
    badge: 'Hạ K⁺ nhanh nhất',
    dose: 'IHD: giảm ~1 mmol/L sau 1h, ~2 mmol/L sau 3h; CRRT liên tục cho TLS/huyết động yếu',
    onset: '30 phút',
    clinicalNotes:
      'Chỉ định ngay: K⁺ ≥ 6,5 kèm ECG nặng kém đáp ứng nội khoa, vô niệu/thiểu niệu, quá tải dịch, toan nặng (pH < 7,10), hoặc TLS tiến triển (CRRT ưu tiên trong TLS tăng phospho nặng để chống hồi ứng).',
  },
];

export interface HyperKEtiologyRow {
  mechanism: string;
  badgeClass: string;
  commonCauses: string;
  oncologyNotes: string;
}

export const HYPERK_ETIOLOGY_TABLE: HyperKEtiologyRow[] = [
  {
    mechanism: '1. Giảm bài tiết qua thận',
    badgeClass:
      'bg-rose-100 text-rose-800 border-rose-200 dark:bg-rose-950/60 dark:text-rose-300 dark:border-rose-800/60',
    commonCauses:
      'Suy thận cấp/mạn (phổ biến nhất), toan ống thận typ IV, suy thượng thận, thuốc: ACEi, ARB, lợi tiểu giữ K⁺, NSAIDs, Heparin, Trimethoprim–SMX.',
    oncologyNotes:
      'Tổn thương thận cấp do hóa chất (Cisplatin), tắc nghẽn niệu quản do u vùng chậu; suy thượng thận do di căn thượng thận 2 bên hoặc viêm thượng thận do ICI; dự phòng PJP bằng Trimethoprim–SMX.',
  },
  {
    mechanism: '2. Dịch chuyển ra ngoài tế bào',
    badgeClass:
      'bg-amber-100 text-amber-800 border-amber-200 dark:bg-amber-950/60 dark:text-amber-300 dark:border-amber-800/60',
    commonCauses:
      'Hủy hoại tế bào (tiêu cơ vân, tan máu, bỏng), toan chuyển hóa vô cơ, thuốc (chẹn beta, succinylcholine, ngộ độc digitalis).',
    oncologyNotes:
      'Hội chứng ly giải khối u (TLS) trong vòng 7 ngày sau hóa trị / xạ trị / corticoid (u lympho độ ác cao, bạch cầu cấp) — tăng K⁺ là nguyên nhân gây tử vong nhanh nhất.',
  },
  {
    mechanism: '3. Tăng đưa vào',
    badgeClass:
      'bg-sky-100 text-sky-800 border-sky-200 dark:bg-sky-950/60 dark:text-sky-300 dark:border-sky-800/60',
    commonCauses:
      'Truyền máu lưu trữ lâu, bù KCl quá mức (đặc biệt trên nền suy thận).',
    oncologyNotes:
      'Truyền nhiều khối hồng cầu ở bệnh nhân suy tủy / xuất huyết kèm suy thận.',
  },
];
