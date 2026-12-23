import { formatViNumber } from '../../utils/format';
import {
  CLINICAL_PROGNOSTIC_MATRIX,
  PATHOLOGICAL_PROGNOSTIC_MATRIX,
  RECEPTOR_COLUMNS,
  STAGE_RANK,
  type Ajcc8StageLabel,
  type AjccGradeNum,
  type TnmGroupKey,
} from './ajcc8Data';

export type AjccStagingMode =
  | 'clinical'
  | 'pathological'
  | 'post_neoadjuvant'
  | 'anatomic_only';

export type AjccHistologyCheck =
  | 'invasive'
  | 'dcis'
  | 'paget_only'
  | 'lcis'
  | 'sarcoma'
  | 'phyllodes'
  | 'lymphoma';

export type AjccLocalExtension =
  | 'none'
  | 'pectoral_muscle_only'
  | 'chest_wall_t4a'
  | 'skin_ulcer_satellite_t4b'
  | 'both_t4c'
  | 'ibc_t4d'
  | 't0_no_primary'
  | 'tx_unknown';

export type ClinicalNInput =
  | 'cNX'
  | 'cN0'
  | 'cN1'
  | 'cN1mi'
  | 'cN2a'
  | 'cN2b'
  | 'cN3a'
  | 'cN3b'
  | 'cN3c';

export type ClinicalNSuffix = 'none' | 'f' | 'sn';

export type PathologicalNMode =
  | 'auto_axillary'
  | 'pNX'
  | 'pN0_mol_plus'
  | 'pN1b_imn_sn'
  | 'pN1c_ax_imn_sn'
  | 'pN2b_imn_clin_ax_neg'
  | 'pN3a_infraclavicular'
  | 'pN3b_imn_plus_ax'
  | 'pN3c_supraclavicular';

export type AjccMInput = 'cM0' | 'cM0(i+)' | 'cM1' | 'pM1';

export type AjccGradeInput = 'G1' | 'G2' | 'G3' | 'GX';
export type AjccErInput = 'negative' | 'low_1_10' | 'positive_gt10' | 'unknown';
export type AjccPrInput = 'negative' | 'positive' | 'unknown';
export type AjccHer2Input =
  | 'ihc_0_null'
  | 'ihc_0_ultralow'
  | 'ihc_1_low'
  | 'ihc_2_ish_neg'
  | 'ihc_2_ish_pos'
  | 'ihc_2_ish_equivocal_2013'
  | 'ihc_2_ish_pending'
  | 'ihc_3_pos'
  | 'unknown';

export interface FullAjcc8Input {
  mode: AjccStagingMode;
  histology: AjccHistologyCheck;

  // T inputs
  tumorSizeMm: number | null;
  localExtension: AjccLocalExtension;
  isMultifocal: boolean;

  // Clinical N inputs (used in clinical & anatomic_only modes)
  clinicalN: ClinicalNInput;
  clinicalNSuffix: ClinicalNSuffix;

  // Pathological N inputs (used in pathological & post_neoadjuvant modes)
  pathNMode: PathologicalNMode;
  positiveNodesGt02mm: number;
  largestNodalMetMm: number | null;
  hasItcNodes: boolean;
  totalNodesExamined: number;
  hadAxillaryDissection: boolean;

  // M status (pM0 is strictly disallowed!)
  mStatus: AjccMInput;

  // Post-NAC specific checks
  postNacHasLvi: boolean;
  postNacInitialWasM1: boolean;
  postNacInitialWasIbcT4d: boolean;
  postNacBaselineT: 'T1' | 'T2' | 'T3' | 'T4';
  postNacBaselineN: 'N0' | 'N1' | 'N2' | 'N3';
  postNacResidualDcIsOnly: boolean;

  // Prognostic biomarkers
  grade: AjccGradeInput;
  er: AjccErInput;
  pr: AjccPrInput;
  her2: AjccHer2Input;
  oncotypeRs: number | null;
  isPregnant: boolean;
  hasLocalizedSymptoms: boolean;
}

export interface Ajcc8Alert {
  id: string;
  level: 'red' | 'amber' | 'sky' | 'emerald';
  title: string;
  detail: string;
}

export interface FullAjcc8Result {
  isExcluded: boolean;
  exclusionTitle?: string;
  exclusionDetail?: string;

  tnmString: string;
  tCode: string;
  nCode: string;
  mCode: AjccMInput;

  anatomicStage: Ajcc8StageLabel | 'Không xếp được';
  clinicalPrognosticStage: Ajcc8StageLabel | null;
  pathologicalPrognosticStage: Ajcc8StageLabel | null;
  primaryStageLabel: string;
  primaryStageValue: string;

  tnmGroupKey: TnmGroupKey | null;
  receptorColIndex: number | null;
  oncotypeOverriddenToIA: boolean;
  downstagedVsAnatomic: boolean;
  bioscore: number | null;
  bioscoreBreakdown: string;

  postNacResponse?: {
    code: 'pCR' | 'pPR' | 'NR' | 'Giữ GĐ IV';
    label: string;
    detail: string;
    isFalsePcrAlert: boolean;
  };

  workupGroupTitle: string;
  workupLevel: 'early' | 'locally_advanced' | 'symptoms' | 'pregnancy';
  workupItems: string[];

  alerts: Ajcc8Alert[];
}

export function computeSbrGrade(
  tubule: 1 | 2 | 3,
  nuclear: 1 | 2 | 3,
  mitotic: 1 | 2 | 3
): { total: number; grade: 'G1' | 'G2' | 'G3'; label: string } {
  const total = tubule + nuclear + mitotic;
  if (total <= 5) return { total, grade: 'G1', label: 'G1 — Biệt hóa rõ (3–5 điểm)' };
  if (total <= 7) return { total, grade: 'G2', label: 'G2 — Biệt hóa vừa (6–7 điểm)' };
  return { total, grade: 'G3', label: 'G3 — Biệt hóa kém (8–9 điểm)' };
}

function classifyTBase(
  input: FullAjcc8Input,
  alerts: Ajcc8Alert[]
): { baseT: string; tBucket: 'TX' | 'T0' | 'Tis' | 'T1' | 'T2' | 'T3' | 'T4' } {
  if (input.histology === 'dcis') {
    return { baseT: 'Tis(DCIS)', tBucket: 'Tis' };
  }
  if (input.histology === 'paget_only') {
    return { baseT: 'Tis(Paget)', tBucket: 'Tis' };
  }

  if (input.mode === 'post_neoadjuvant' && input.postNacResidualDcIsOnly) {
    return { baseT: 'Tis', tBucket: 'Tis' };
  }

  if (input.localExtension === 'tx_unknown') {
    return { baseT: 'TX', tBucket: 'TX' };
  }
  if (input.localExtension === 't0_no_primary') {
    return { baseT: 'T0', tBucket: 'T0' };
  }
  if (input.localExtension === 'chest_wall_t4a') {
    return { baseT: 'T4a', tBucket: 'T4' };
  }
  if (input.localExtension === 'skin_ulcer_satellite_t4b') {
    return { baseT: 'T4b', tBucket: 'T4' };
  }
  if (input.localExtension === 'both_t4c') {
    return { baseT: 'T4c', tBucket: 'T4' };
  }
  if (input.localExtension === 'ibc_t4d') {
    return { baseT: 'T4d', tBucket: 'T4' };
  }

  if (input.localExtension === 'pectoral_muscle_only') {
    alerts.push({
      id: 'pectoral-not-t4a',
      level: 'amber',
      title: 'Bẫy T4a: Xâm lấn cơ ngực lớn/bé đơn thuần KHÔNG xếp T4a!',
      detail:
        'Thành ngực theo AJCC 8th chỉ gồm xương sườn, cơ liên sườn và cơ răng trước (serratus anterior). Xâm lấn/dính cơ ngực đơn thuần → phân loại T theo kích thước khối u.',
    });
  }

  const raw = input.tumorSizeMm;
  if (raw === null || !Number.isFinite(raw) || raw < 0) {
    return { baseT: 'TX', tBucket: 'TX' };
  }
  if (raw === 0) {
    return { baseT: 'T0', tBucket: 'T0' };
  }
  if (raw <= 1.0) {
    return { baseT: 'T1mi', tBucket: 'T1' };
  }
  if (raw > 1.0 && raw < 2.0) {
    alerts.push({
      id: 'rounding-t1mi-t1a',
      level: 'amber',
      title: `Quy tắc làm tròn AJCC 8th: ${formatViNumber(raw, 1)} mm → Làm tròn LÊN 2 mm (T1a)`,
      detail:
        'Ngoại lệ bắt buộc AJCC 8th: Mọi kích thước > 1,0 mm đến 1,4 mm (và 1,1–1,9 mm) PHẢI làm tròn lên 2 mm để xếp T1a, tuyệt đối KHÔNG làm tròn xuống 1 mm (T1mi)!',
    });
    return { baseT: 'T1a', tBucket: 'T1' };
  }

  // Standard AJCC rounding to nearest integer mm (e.g. 4.9 -> 5 T1a, 10.4 -> 10 T1b, 20.4 -> 20 T1c, 20.5 -> 21 T2)
  const roundedMm = Math.round(raw);
  if (roundedMm <= 5) return { baseT: 'T1a', tBucket: 'T1' };
  if (roundedMm <= 10) return { baseT: 'T1b', tBucket: 'T1' };
  if (roundedMm <= 20) return { baseT: 'T1c', tBucket: 'T1' };
  if (roundedMm <= 50) return { baseT: 'T2', tBucket: 'T2' };
  return { baseT: 'T3', tBucket: 'T3' };
}

function classifyN(
  input: FullAjcc8Input
): {
  nDisplay: string;
  nBucket: 'NX' | 'N0' | 'N1mi' | 'N1_macro' | 'N2' | 'N3';
  isItcOnly: boolean;
} {
  if (input.mode === 'clinical' || input.mode === 'anatomic_only') {
    const suffix =
      input.clinicalN !== 'cNX' && input.clinicalN !== 'cN0'
        ? input.clinicalNSuffix === 'f'
          ? '(f)'
          : input.clinicalNSuffix === 'sn'
            ? '(sn)'
            : ''
        : input.clinicalN === 'cN0' && input.clinicalNSuffix === 'sn'
          ? '(sn)'
          : '';
    const nDisplay = `${input.clinicalN}${suffix}`;
    switch (input.clinicalN) {
      case 'cNX':
        return { nDisplay, nBucket: 'NX', isItcOnly: false };
      case 'cN0':
        return { nDisplay, nBucket: 'N0', isItcOnly: false };
      case 'cN1mi':
        return { nDisplay, nBucket: 'N1mi', isItcOnly: false };
      case 'cN1':
        return { nDisplay, nBucket: 'N1_macro', isItcOnly: false };
      case 'cN2a':
      case 'cN2b':
        return { nDisplay, nBucket: 'N2', isItcOnly: false };
      case 'cN3a':
      case 'cN3b':
      case 'cN3c':
        return { nDisplay, nBucket: 'N3', isItcOnly: false };
    }
  }

  // Pathological or Post-neoadjuvant (pN / ypN)
  const prefix = input.mode === 'post_neoadjuvant' ? 'yp' : 'p';
  const needSnSuffix =
    !input.hadAxillaryDissection &&
    input.totalNodesExamined > 0 &&
    input.totalNodesExamined < 6;
  const sn = needSnSuffix ? '(sn)' : '';

  if (input.pathNMode === 'pNX') {
    return { nDisplay: `${prefix}NX`, nBucket: 'NX', isItcOnly: false };
  }
  if (input.pathNMode === 'pN0_mol_plus') {
    return { nDisplay: `${prefix}N0(mol+)${sn}`, nBucket: 'N0', isItcOnly: false };
  }
  if (input.pathNMode === 'pN1b_imn_sn') {
    return { nDisplay: `${prefix}N1b${sn}`, nBucket: 'N1_macro', isItcOnly: false };
  }
  if (input.pathNMode === 'pN1c_ax_imn_sn') {
    return { nDisplay: `${prefix}N1c${sn}`, nBucket: 'N1_macro', isItcOnly: false };
  }
  if (input.pathNMode === 'pN2b_imn_clin_ax_neg') {
    return { nDisplay: `${prefix}N2b`, nBucket: 'N2', isItcOnly: false };
  }
  if (input.pathNMode === 'pN3a_infraclavicular') {
    return { nDisplay: `${prefix}N3a`, nBucket: 'N3', isItcOnly: false };
  }
  if (input.pathNMode === 'pN3b_imn_plus_ax') {
    return { nDisplay: `${prefix}N3b`, nBucket: 'N3', isItcOnly: false };
  }
  if (input.pathNMode === 'pN3c_supraclavicular') {
    return { nDisplay: `${prefix}N3c`, nBucket: 'N3', isItcOnly: false };
  }

  // auto_axillary
  const posNodes = Math.max(0, Math.floor(input.positiveNodesGt02mm));
  const maxMet = input.largestNodalMetMm ?? 0;

  if (posNodes === 0) {
    if (input.hasItcNodes) {
      return { nDisplay: `${prefix}N0(i+)${sn}`, nBucket: 'N0', isItcOnly: true };
    }
    return { nDisplay: `${prefix}N0${sn}`, nBucket: 'N0', isItcOnly: false };
  }

  // If positive nodes exist (>0.2 mm) but largest focus <= 2.0 mm -> N1mi
  if (maxMet <= 2.0) {
    return { nDisplay: `${prefix}N1mi${sn}`, nBucket: 'N1mi', isItcOnly: false };
  }

  if (posNodes <= 3) {
    return { nDisplay: `${prefix}N1a${sn}`, nBucket: 'N1_macro', isItcOnly: false };
  }
  if (posNodes <= 9) {
    return { nDisplay: `${prefix}N2a${sn}`, nBucket: 'N2', isItcOnly: false };
  }
  return { nDisplay: `${prefix}N3a`, nBucket: 'N3', isItcOnly: false };
}

function getAnatomicStage(
  tBucket: 'TX' | 'T0' | 'Tis' | 'T1' | 'T2' | 'T3' | 'T4',
  nBucket: 'NX' | 'N0' | 'N1mi' | 'N1_macro' | 'N2' | 'N3',
  isM1: boolean
): Ajcc8StageLabel | 'Không xếp được' {
  if (isM1) return 'IV';
  if (nBucket === 'N3') return 'IIIC';
  if (tBucket === 'T4' && (nBucket === 'N0' || nBucket === 'N1mi' || nBucket === 'N1_macro' || nBucket === 'N2')) {
    return 'IIIB';
  }
  if (tBucket === 'TX' || nBucket === 'NX') return 'Không xếp được';
  if (tBucket === 'Tis' && nBucket === 'N0') return '0';
  if (tBucket === 'T1' && nBucket === 'N0') return 'IA';
  if ((tBucket === 'T0' || tBucket === 'T1') && nBucket === 'N1mi') return 'IB';
  if (
    ((tBucket === 'T0' || tBucket === 'T1') && nBucket === 'N1_macro') ||
    (tBucket === 'T2' && nBucket === 'N0')
  ) {
    return 'IIA';
  }
  if (
    (tBucket === 'T2' && (nBucket === 'N1mi' || nBucket === 'N1_macro')) ||
    (tBucket === 'T3' && nBucket === 'N0')
  ) {
    return 'IIB';
  }
  if (
    ((tBucket === 'T0' || tBucket === 'T1' || tBucket === 'T2' || tBucket === 'T3') && nBucket === 'N2') ||
    (tBucket === 'T3' && (nBucket === 'N1mi' || nBucket === 'N1_macro'))
  ) {
    return 'IIIA';
  }
  return 'Không xếp được';
}

function getTnmGroupKey(
  tBucket: 'TX' | 'T0' | 'Tis' | 'T1' | 'T2' | 'T3' | 'T4',
  nBucket: 'NX' | 'N0' | 'N1mi' | 'N1_macro' | 'N2' | 'N3'
): TnmGroupKey | null {
  if (nBucket === 'N3') return 'E';
  if (tBucket === 'T4' && (nBucket === 'N0' || nBucket === 'N1mi' || nBucket === 'N1_macro' || nBucket === 'N2')) {
    return 'E';
  }
  if (tBucket === 'TX' || nBucket === 'NX' || tBucket === 'Tis') return null;
  if (
    (tBucket === 'T1' && nBucket === 'N0') ||
    ((tBucket === 'T0' || tBucket === 'T1') && nBucket === 'N1mi')
  ) {
    return 'A';
  }
  if (
    ((tBucket === 'T0' || tBucket === 'T1') && nBucket === 'N1_macro') ||
    (tBucket === 'T2' && nBucket === 'N0')
  ) {
    return 'B';
  }
  if (
    (tBucket === 'T2' && (nBucket === 'N1mi' || nBucket === 'N1_macro')) ||
    (tBucket === 'T3' && nBucket === 'N0')
  ) {
    return 'C';
  }
  if (
    ((tBucket === 'T0' || tBucket === 'T1' || tBucket === 'T2' || tBucket === 'T3') && nBucket === 'N2') ||
    (tBucket === 'T3' && (nBucket === 'N1mi' || nBucket === 'N1_macro'))
  ) {
    return 'D';
  }
  return null;
}

function resolveHer2Binary(her2: AjccHer2Input): boolean | null {
  switch (her2) {
    case 'ihc_3_pos':
    case 'ihc_2_ish_pos':
      return true;
    case 'ihc_0_null':
    case 'ihc_0_ultralow':
    case 'ihc_1_low':
    case 'ihc_2_ish_neg':
    case 'ihc_2_ish_equivocal_2013':
      return false;
    case 'ihc_2_ish_pending':
    case 'unknown':
      return null;
  }
}

function resolveGradeNum(grade: AjccGradeInput): AjccGradeNum | null {
  if (grade === 'G1') return 1;
  if (grade === 'G2') return 2;
  if (grade === 'G3') return 3;
  return null;
}

/**
 * Complete AJCC 8th Edition (Chapter 48) + NCCN v2.2026 Breast Cancer TNM Staging Engine.
 */
export function evaluateFullBreastAjcc8(
  input: FullAjcc8Input
): FullAjcc8Result {
  // === CHECK EXCLUSION HISTOLOGIES (Section 2.1 & Red Flag #4) ===
  if (
    input.histology === 'lcis' ||
    input.histology === 'sarcoma' ||
    input.histology === 'phyllodes' ||
    input.histology === 'lymphoma'
  ) {
    const map = {
      lcis: {
        title: 'LOẠI TRỪ TNM VÚ: LCIS đã bị xóa khỏi Tis trong AJCC 8th!',
        detail:
          'LCIS (kể cả biến thể đa hình/độ cao) không còn được xếp Tis (Giai đoạn 0) từ AJCC Ấn bản 8. Quản lý như tổn thương nguy cơ cao lành tính (tầm soát sát + hóa dự phòng; riêng Pleomorphic/Florid LCIS cắt rộng ≥ 2 mm).',
      },
      sarcoma: {
        title: 'LOẠI TRỪ TNM VÚ: Sarcoma vú (AJCC Chương 41)',
        detail:
          'KHÔNG dùng bảng TNM Ung thư biểu mô tuyến vú cho Sarcoma vú — hãy phân giai đoạn theo Sarcoma mô mềm (AJCC 8th Chương 41).',
      },
      phyllodes: {
        title: 'LOẠI TRỪ TNM VÚ: U diệp thể — Phyllodes Tumor (NCCN PHYLL-1 / Chương 45)',
        detail:
          'U diệp thể không sử dụng hệ thống TNM Ung thư biểu mô vú; phân loại Lành / Ranh giới / Ác tính và cắt rộng diện cắt âm tính ≥ 1 cm (NCCN PHYLL-1 / AJCC Chương 45).',
      },
      lymphoma: {
        title: 'LOẠI TRỪ TNM VÚ: Lymphoma tuyến vú (AJCC Chương 79–81)',
        detail:
          'KHÔNG dùng TNM Ung thư biểu mô vú cho Lymphoma tuyến vú — xếp giai đoạn theo hệ thống Lymphoma (Lugano / AJCC Chương 79–81).',
      },
    }[input.histology];

    return {
      isExcluded: true,
      exclusionTitle: map.title,
      exclusionDetail: map.detail,
      tnmString: 'Không áp dụng TNM Ung thư biểu mô vú',
      tCode: '—',
      nCode: '—',
      mCode: input.mStatus,
      anatomicStage: 'Không xếp được',
      clinicalPrognosticStage: null,
      pathologicalPrognosticStage: null,
      primaryStageLabel: 'Bị loại trừ khỏi TNM AJCC 8th Tuyến vú',
      primaryStageValue: 'Không áp dụng',
      tnmGroupKey: null,
      receptorColIndex: null,
      oncotypeOverriddenToIA: false,
      downstagedVsAnatomic: false,
      bioscore: null,
      bioscoreBreakdown: '',
      workupGroupTitle: 'Xử trí theo nhóm bệnh lý chuyên biệt tương ứng',
      workupLevel: 'early',
      workupItems: [map.detail],
      alerts: [
        {
          id: `exclude-${input.histology}`,
          level: 'red',
          title: map.title,
          detail: map.detail,
        },
      ],
    };
  }

  const alerts: Ajcc8Alert[] = [];

  // === T, N, M RESOLUTION ===
  const { baseT, tBucket } = classifyTBase(input, alerts);
  const tPrefix =
    input.mode === 'post_neoadjuvant'
      ? 'yp'
      : input.mode === 'pathological'
        ? 'p'
        : 'c';
  const multiSuffix =
    input.isMultifocal &&
    !['TX', 'T0', 'Tis(DCIS)', 'Tis(Paget)', 'Tis'].includes(baseT)
      ? '(m)'
      : '';
  const tCode = `${tPrefix}${baseT}${multiSuffix}`;

  const { nDisplay: nCode, nBucket, isItcOnly } = classifyN(input);

  // Red Flag #2: pM0 never exists; mStatus is strictly typed to cM0 | cM0(i+) | cM1 | pM1
  const mCode: AjccMInput = input.mStatus;
  const isM1 =
    mCode === 'cM1' ||
    mCode === 'pM1' ||
    (input.mode === 'post_neoadjuvant' && input.postNacInitialWasM1);

  const tnmString = `${tCode} ${nCode} ${mCode}`;
  const anatomicStage = getAnatomicStage(tBucket, nBucket, isM1);
  const tnmGroupKey = isM1 ? null : getTnmGroupKey(tBucket, nBucket);

  // === BIOMARKERS, ER-LOW, HER2 EQUIVOCAL 2013, T0 N+ & BIOSCORE ===
  if (input.er === 'low_1_10') {
    alerts.push({
      id: 'er-low-positive',
      level: 'amber',
      title: 'Cảnh báo ER-Low-Positive (1%–10% · NCCN v2.2026 BINV-A)',
      detail:
        'Trong bảng tính AJCC 8th vẫn tra cột ER(+), nhưng nhóm ER 1%–10% có đặc tính sinh học gần giống TNBC — cân nhắc chiến lược điều trị toàn thân tương tự TNBC kết hợp hội chẩn đa chuyên khoa.',
    });
  }

  if (input.her2 === 'ihc_2_ish_equivocal_2013') {
    alerts.push({
      id: 'her2-equivocal-2013',
      level: 'sky',
      title: 'Quy đổi hồ sơ cũ ISH "Equivocal" (tiêu chuẩn 2013) → HER2(−)',
      detail:
        'Theo quy ước AJCC 8th, trường hợp hồ sơ cũ ghi ISH Equivocal theo tiêu chuẩn 2013 được quy đổi về HER2(−) khi tra bảng Giai đoạn Tiên lượng.',
    });
  }

  if (input.her2 === 'ihc_2_ish_pending') {
    alerts.push({
      id: 'her2-pending-ish',
      level: 'amber',
      title: 'HER2 IHC 2+ chưa có kết quả ISH phản xạ',
      detail:
        'Bắt buộc làm xét nghiệm lai tại chỗ Dual-probe ISH (Nhóm 1–5 ASCO/CAP) trước khi xác định Giai đoạn Tiên lượng AJCC 8th.',
    });
  }

  const gradeNum = resolveGradeNum(input.grade);
  const erBool =
    input.er === 'positive_gt10' || input.er === 'low_1_10'
      ? true
      : input.er === 'negative'
        ? false
        : null;
  const prBool =
    input.pr === 'positive' ? true : input.pr === 'negative' ? false : null;
  const her2Bool = resolveHer2Binary(input.her2);

  if (
    (tBucket === 'T0' || tBucket === 'Tis') &&
    nBucket !== 'N0' &&
    nBucket !== 'NX'
  ) {
    alerts.push({
      id: 't0-n-plus-node-markers',
      level: 'amber',
      title: 'Quy tắc T0 N+ / Tis N+: Lấy Grade, ER, PR, HER2 từ khối u trong HẠCH!',
      detail:
        'Khi không tìm thấy u nguyên phát trong vú (ung thư vú ẩn T0) hoặc chỉ có Tis kèm di căn hạch vùng, hãy nhập Grade, ER, PR và HER2 lấy từ mẫu sinh thiết/bệnh phẩm HẠCH để tra Giai đoạn Tiên lượng.',
    });
  }

  const hasCompleteBiomarkers =
    gradeNum !== null && erBool !== null && prBool !== null && her2Bool !== null;

  let receptorColIndex: number | null = null;
  if (hasCompleteBiomarkers) {
    receptorColIndex = RECEPTOR_COLUMNS.findIndex(
      (col) =>
        col.her2 === her2Bool && col.er === erBool && col.pr === prBool
    );
  }

  // MD Anderson Bioscore (AJCC Table 48.4): G3 (+1), ER- (+1), HER2- (+1) -> 0..3
  let bioscore: number | null = null;
  let bioscoreBreakdown = 'Cần đủ Grade, ER và HER2 để tính MD Anderson Bioscore (0–3 điểm).';
  if (gradeNum !== null && erBool !== null && her2Bool !== null) {
    const gPt = gradeNum === 3 ? 1 : 0;
    const erPt = !erBool ? 1 : 0;
    const her2Pt = !her2Bool ? 1 : 0;
    bioscore = gPt + erPt + her2Pt;
    bioscoreBreakdown = `G${gradeNum} (+${gPt}) + ER${erBool ? '+' : '−'} (+${erPt}) + HER2${her2Bool ? '+' : '−'} (+${her2Pt}) = ${bioscore}/3 điểm`;
  }

  // === PROGNOSTIC STAGE COMPUTATION ===
  let clinicalPrognosticStage: Ajcc8StageLabel | null = null;
  let pathologicalPrognosticStage: Ajcc8StageLabel | null = null;
  let oncotypeOverriddenToIA = false;

  if (input.mode !== 'anatomic_only') {
    if (isM1) {
      clinicalPrognosticStage = 'IV';
      if (input.mode === 'pathological') pathologicalPrognosticStage = 'IV';
    } else if (tBucket === 'Tis' && nBucket === 'N0') {
      clinicalPrognosticStage = '0';
      if (input.mode === 'pathological') pathologicalPrognosticStage = '0';
    } else if (
      tnmGroupKey !== null &&
      hasCompleteBiomarkers &&
      receptorColIndex !== null &&
      receptorColIndex >= 0
    ) {
      clinicalPrognosticStage =
        CLINICAL_PROGNOSTIC_MATRIX[tnmGroupKey][gradeNum!][receptorColIndex]!;

      if (input.mode === 'pathological') {
        pathologicalPrognosticStage =
          PATHOLOGICAL_PROGNOSTIC_MATRIX[tnmGroupKey][gradeNum!][
            receptorColIndex
          ]!;

        // Genomic Profile Override (AJCC Table 5): pT1-T2 N0 M0 + HER2- + ER+ + RS < 11 -> IA
        const eligibleOncotype =
          (tBucket === 'T1' || tBucket === 'T2') &&
          nBucket === 'N0' &&
          !isM1 &&
          erBool === true &&
          her2Bool === false &&
          input.oncotypeRs !== null &&
          Number.isFinite(input.oncotypeRs) &&
          input.oncotypeRs >= 0 &&
          input.oncotypeRs < 11;

        if (eligibleOncotype) {
          pathologicalPrognosticStage = 'IA';
          oncotypeOverriddenToIA = true;
          alerts.push({
            id: 'oncotype-ia-override',
            level: 'emerald',
            title: `Ngoại lệ Đa gen AJCC 8th (Bảng 5): Oncotype DX RS = ${formatViNumber(input.oncotypeRs!, 0)} (< 11) → Giai đoạn Tiên lượng Mô bệnh học IA`,
            detail:
              'Áp dụng cho pT1–T2 pN0 M0, ER(+), HER2(−) (mọi Grade, mọi PR) khi mổ ngay ban đầu (Chứng cứ mức I — TAILORx).',
          });
        }
      }
    } else if (
      input.mode !== 'post_neoadjuvant' &&
      !isM1 &&
      !(tBucket === 'Tis' && nBucket === 'N0') &&
      !hasCompleteBiomarkers
    ) {
      alerts.push({
        id: 'missing-biomarkers-fallback',
        level: 'amber',
        title: 'Thiếu dấu ấn sinh học (GX hoặc thiếu ER/PR/HER2) → Chuyển sang Giai đoạn Giải phẫu',
        detail:
          'AJCC 8th yêu cầu đủ 4 yếu tố (Grade, ER, PR, HER2) để tính Giai đoạn Tiên lượng. Hiện hiển thị Giai đoạn Giải phẫu tham chiếu.',
      });
    }
  }

  // === POST-NEOADJUVANT RESPONSE (Section 6 & Red Flag #6) ===
  let postNacResponse: FullAjcc8Result['postNacResponse'];
  if (input.mode === 'post_neoadjuvant') {
    if (input.postNacInitialWasIbcT4d) {
      alerts.push({
        id: 'post-nac-ibc-history',
        level: 'amber',
        title: 'Tiền sử cT4d (Ung thư vú thể viêm — IBC) trước tân bổ trợ',
        detail:
          'Bệnh nhân ban đầu là cT4d vẫn được quản lý như ung thư vú thể viêm sau điều trị kể cả khi hồng ban/phù da biến mất hoàn toàn (ghi nhận rõ tiền sử cT4d trong báo cáo GPB).',
      });
    }

    if (isM1) {
      postNacResponse = {
        code: 'Giữ GĐ IV',
        label: 'Giữ nguyên Giai đoạn IV (M1 ban đầu)',
        detail:
          'Bệnh nhân đã là Giai đoạn IV trước tân bổ trợ luôn giữ nguyên Giai đoạn IV bất kể đáp ứng tại vú và hạch.',
        isFalsePcrAlert: false,
      };
    } else {
      const noInvasiveBreast = tBucket === 'T0' || tBucket === 'Tis';
      const trulyNodeFree = nBucket === 'N0' && !isItcOnly;

      if (noInvasiveBreast && trulyNodeFree && !input.postNacHasLvi) {
        postNacResponse = {
          code: 'pCR',
          label: 'ĐẠT Đáp ứng Hoàn toàn Mô bệnh học (pCR — RCB-0)',
          detail:
            'Không còn tế bào xâm nhập tại vú (cho phép tồn dư ypTis) VÀ sạch hoàn toàn hạch vùng (không còn ITC, không còn LVI). KHÔNG gán Giai đoạn Tiên lượng Mô bệnh học sau tân bổ trợ.',
          isFalsePcrAlert: false,
        };
      } else if (noInvasiveBreast && (input.postNacHasLvi || isItcOnly)) {
        const reasons: string[] = [];
        if (input.postNacHasLvi) reasons.push('còn xâm nhập mạch bạch huyết-mạch máu (LVI+)');
        if (isItcOnly) reasons.push('còn tế bào u đơn lẻ trong hạch ypN0(i+)');
        postNacResponse = {
          code: 'pPR',
          label: 'KHÔNG ĐẠT pCR (Cảnh báo pCR giả — Đáp ứng một phần)',
          detail: `Dù không còn ổ u xâm nhập đại thể trong vú nhưng ${reasons.join(' và ')} → theo AJCC 8th LOẠI TRỪ pCR!`,
          isFalsePcrAlert: true,
        };
        alerts.push({
          id: 'false-pcr-alert',
          level: 'red',
          title: '🔴 CẢNH BÁO pCR GIẢ: KHÔNG ĐẠT pCR!',
          detail: `Sau điều trị tân bổ trợ có ${reasons.join(' và ')} → theo AJCC 8th KHÔNG được xếp pCR dù hết ổ u nhu mô!`,
        });
      } else {
        const tOrder = { T0: 0, Tis: 0, T1: 1, T2: 2, T3: 3, T4: 4, TX: 9 } as const;
        const nOrder = { N0: 0, N1mi: 1, N1_macro: 1, N2: 2, N3: 3, NX: 9 } as const;
        const baseTScore = tOrder[input.postNacBaselineT];
        const baseNScore = nOrder[input.postNacBaselineN === 'N1' ? 'N1_macro' : input.postNacBaselineN];
        const curTScore = tOrder[tBucket];
        const curNScore = nOrder[nBucket];

        const decreased =
          (curTScore < baseTScore || curNScore < baseNScore) &&
          curTScore <= baseTScore &&
          curNScore <= baseNScore;

        postNacResponse = decreased
          ? {
              code: 'pPR',
              label: 'Đáp ứng Một phần (pPR — Còn u xâm nhập tồn dư)',
              detail:
                'Có giảm bậc T và/hoặc N so với ban đầu và không tăng bậc ở bất kỳ thành phần nào. Khuyến cáo tính bổ sung chỉ số RCB (RCB-I / II / III) và cân nhắc nâng thang bổ trợ (T-DM1/T-DXd, Capecitabine, Olaparib).',
              isFalsePcrAlert: false,
            }
          : {
              code: 'NR',
              label: 'Không Đáp ứng / Tiến triển (NR)',
              detail:
                'Không giảm rõ rệt hoặc tăng bậc T/N so với ban đầu. Giữ nguyên Giai đoạn Tiên lượng Lâm sàng ban đầu, không gán Giai đoạn Tiên lượng Mô bệnh học.',
              isFalsePcrAlert: false,
            };
      }
    }
  }

  // === PRIMARY STAGE SELECTION & RED FLAG #1 ("Downstage != De-escalate") ===
  let primaryStageLabel = 'Giai đoạn Giải phẫu';
  let primaryStageValue: string = anatomicStage;
  let activePrognosticForCompare: Ajcc8StageLabel | null = null;

  if (input.mode === 'post_neoadjuvant') {
    primaryStageLabel = 'Sau Tân bổ trợ (Khóa GĐ Tiên lượng Mô bệnh học)';
    primaryStageValue = postNacResponse?.code ?? 'ypTNM';
  } else if (input.mode === 'pathological' && pathologicalPrognosticStage) {
    primaryStageLabel = 'Giai đoạn Tiên lượng Mô bệnh học (Pathological Prognostic)';
    primaryStageValue = `Giai đoạn ${pathologicalPrognosticStage}`;
    activePrognosticForCompare = pathologicalPrognosticStage;
  } else if (input.mode === 'clinical' && clinicalPrognosticStage) {
    primaryStageLabel = 'Giai đoạn Tiên lượng Lâm sàng (Clinical Prognostic)';
    primaryStageValue = `Giai đoạn ${clinicalPrognosticStage}`;
    activePrognosticForCompare = clinicalPrognosticStage;
  } else {
    primaryStageLabel = 'Giai đoạn Giải phẫu (Anatomic Stage)';
    primaryStageValue =
      anatomicStage === 'Không xếp được' ? anatomicStage : `Giai đoạn ${anatomicStage}`;
  }

  const downstagedVsAnatomic =
    activePrognosticForCompare !== null &&
    anatomicStage !== 'Không xếp được' &&
    STAGE_RANK[activePrognosticForCompare] < STAGE_RANK[anatomicStage];

  if (downstagedVsAnatomic && activePrognosticForCompare) {
    alerts.unshift({
      id: 'downstage-not-deescalate',
      level: 'red',
      title: `🔴 CẢNH BÁO: Hạ Giai đoạn Tiên lượng (${anatomicStage} → ${activePrognosticForCompare}) ≠ Giảm Điều trị!`,
      detail:
        'Giai đoạn Tiên lượng thuận lợi phản ánh kết quả sống còn KHI bệnh nhân được điều trị đa mô thức chuẩn đầy đủ (nội tiết / kháng HER2 / hóa trị). TUYỆT ĐỐI KHÔNG dùng mức hạ giai đoạn này để cắt giảm điều trị toàn thân!',
    });
  }

  // === STAGING WORKUP CHECKLIST (Section 7 — NCCN v2.2026) ===
  let workupLevel: FullAjcc8Result['workupLevel'] = 'early';
  let workupGroupTitle = 'Giai đoạn sớm (I–IIB, không triệu chứng gợi ý di căn)';
  let workupItems = [
    'Bắt buộc: Chụp nhũ ảnh chẩn đoán 2 bên (± siêu âm vú/nách), sinh thiết lõi xác định MBH + ER/PR/HER2, công thức máu (CBC), sinh hóa gan–thận + ALP. Tư vấn di truyền nếu đủ tiêu chuẩn.',
    'KHÔNG làm thường quy: CT ngực/bụng/chậu, xạ hình xương, FDG PET/CT khi không có triệu chứng lâm sàng hoặc bất thường men gan/ALP.',
  ];

  if (input.isPregnant) {
    workupLevel = 'pregnancy';
    workupGroupTitle = 'Thai kỳ (NCCN PREG-1)';
    workupItems = [
      'Chụp X-quang ngực (che chắn bụng), siêu âm gan, MRI KHÔNG tiêm gadolinium nếu cần đánh giá xương/não.',
      'CHỐNG CHỈ ĐỊNH: CT / PET / xạ hình xương thường quy và thuốc cản từ gadolinium trong suốt thai kỳ!',
    ];
  } else if (input.hasLocalizedSymptoms) {
    workupLevel = 'symptoms';
    workupGroupTitle = 'Có triệu chứng khu trú / bất thường sinh hóa (Bất kỳ giai đoạn nào)';
    workupItems = [
      'Đau xương / tăng ALP → Xạ hình xương hoặc PET/CT.',
      'Triệu chứng bụng / tăng men gan → CT hoặc MRI bụng.',
      'Triệu chứng hô hấp → CT ngực có cản quang.',
      'Triệu chứng thần kinh → MRI não có cản từ.',
    ];
  } else if (
    isM1 ||
    tBucket === 'T4' ||
    nBucket === 'N2' ||
    nBucket === 'N3' ||
    (tBucket === 'T3' && (nBucket === 'N1mi' || nBucket === 'N1_macro'))
  ) {
    workupLevel = 'locally_advanced';
    workupGroupTitle =
      'Giai đoạn tiến triển tại chỗ (cT3 N1, GĐ IIIA–IIIC), Thể viêm (T4d) hoặc M1';
    workupItems = [
      'Khuyến cáo làm đầy đủ: CT ngực có cản quang + CT bụng/chậu có cản quang (hoặc MRI bụng) + Xạ hình xương (hoặc NaF PET/CT).',
      'FDG PET/CT có thể thay thế hoặc bổ sung khi CT/xạ hình xương không rõ ràng (đặc biệt hữu ích ở GĐ III và IBC).',
    ];
  }

  return {
    isExcluded: false,
    tnmString,
    tCode,
    nCode,
    mCode,
    anatomicStage,
    clinicalPrognosticStage,
    pathologicalPrognosticStage,
    primaryStageLabel,
    primaryStageValue,
    tnmGroupKey,
    receptorColIndex,
    oncotypeOverriddenToIA,
    downstagedVsAnatomic,
    bioscore,
    bioscoreBreakdown,
    postNacResponse,
    workupGroupTitle,
    workupLevel,
    workupItems,
    alerts,
  };
}
