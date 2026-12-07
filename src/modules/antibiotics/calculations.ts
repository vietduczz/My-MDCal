import { formatViNumber, parseClinicalNumber } from '../../utils/format';
import { DIAGNOSES_15 } from './data/diagnoses15';
import { DRUG_BY_ID } from './data/drugs24';
import type {
  AntibioticAlert,
  AntibioticDrugDef,
  AntibioticId,
  AntibioticMissingField,
  AntibioticsCalculationResult,
  AntibioticsFormState,
  Curb65Input,
  DiluentChoice,
  DrugAdjustedRecommendation,
  InfusionCalcResult,
  InfusionRoute,
  LiverStatus,
  MasccInput,
  PatientSex,
  ScrUnit,
  WeightCalculationInfo,
} from './types';

/**
 * Ideal Body Weight (Devine / Spec Section 2.1):
 * Male:   50 + 0.9 * (H_cm - 152.4)
 * Female: 45.5 + 0.9 * (H_cm - 152.4)
 */
export function calculateIbwKg(heightCm: number, sex: PatientSex): number {
  const base = sex === 'male' ? 50 : 45.5;
  const raw = base + 0.9 * (heightCm - 152.4);
  return Math.round(Math.max(25, raw) * 10) / 10;
}

/**
 * Adjusted Body Weight (Spec Section 2.1):
 * AdjBW = IBW + 0.4 * (ABW - IBW)
 */
export function calculateAdjBwKg(abwKg: number, ibwKg: number): number {
  return Math.round((ibwKg + 0.4 * (abwKg - ibwKg)) * 10) / 10;
}

export function calculateWeightInfo(
  abwKg: number,
  heightCm: number,
  sex: PatientSex
): WeightCalculationInfo {
  const ibwKg = calculateIbwKg(heightCm, sex);
  const adjBwKg = calculateAdjBwKg(abwKg, ibwKg);
  const heightM = heightCm / 100;
  const bmi = Math.round((abwKg / (heightM * heightM)) * 10) / 10;

  let dosingWeightKg: number;
  let dosingWeightType: 'ABW' | 'IBW' | 'AdjBW';
  let isObeseForDosing = false;

  if (abwKg < ibwKg) {
    dosingWeightKg = abwKg;
    dosingWeightType = 'ABW';
  } else if (abwKg <= 1.25 * ibwKg) {
    dosingWeightKg = ibwKg;
    dosingWeightType = 'IBW';
  } else {
    dosingWeightKg = adjBwKg;
    dosingWeightType = 'AdjBW';
    isObeseForDosing = true;
  }

  return {
    abwKg,
    ibwKg,
    adjBwKg,
    dosingWeightKg,
    dosingWeightType,
    isObeseForDosing,
    bmi,
  };
}

export function toScrMgDl(value: number, unit: ScrUnit): number {
  return unit === 'umol/L' ? value / 88.4 : value;
}

/**
 * Cockcroft-Gault Creatinine Clearance (mL/min):
 * CrCl = ((140 - Age) * DosingWeight) / (72 * SCr_mgdL) * (0.85 if female)
 */
export function calculateCockcroftGaultCrCl(
  ageYears: number,
  sex: PatientSex,
  dosingWeightKg: number,
  scrMgDl: number
): number {
  const raw =
    (((140 - ageYears) * dosingWeightKg) / (72 * scrMgDl)) *
    (sex === 'female' ? 0.85 : 1);
  return Math.round(Math.max(1, raw) * 10) / 10;
}

/**
 * Selects exact per-drug renal maintenance dose using drug-specific CrCl cutoffs from Section 5.
 */
export function getRenalAdjustedDrugRec(
  drug: AntibioticDrugDef,
  crCl: number,
  onHd: boolean,
  liverStatus: LiverStatus,
  weightInfo: WeightCalculationInfo,
  form: AntibioticsFormState
): DrugAdjustedRecommendation {
  let renalBandLabel: string;
  let adjustedRenalDose: string;

  if (onHd) {
    renalBandLabel = 'Lọc máu ngắt quãng (HD)';
    adjustedRenalDose = drug.renalCrClLt10OrHd;
  } else {
    // Handle drug-specific renal cutoffs accurately per Section 5
    switch (drug.id) {
      case 'piperacillin_tazobactam':
        if (crCl > 40) {
          renalBandLabel = 'CrCl > 40 mL/phút';
          adjustedRenalDose = '4,5 g / 6–8 giờ';
        } else if (crCl >= 20) {
          renalBandLabel = 'CrCl 20–40 mL/phút';
          adjustedRenalDose = '2,25 g / 6 giờ (HAP/NK nặng: 3,375 g / 6 giờ)';
        } else {
          renalBandLabel = 'CrCl < 20 mL/phút';
          adjustedRenalDose = '2,25 g / 8 giờ (HAP/NK nặng: 2,25 g / 6 giờ)';
        }
        break;

      case 'cefepime':
        if (crCl > 60) {
          renalBandLabel = 'CrCl > 60 mL/phút';
          adjustedRenalDose = '1–2 g / 8–12 giờ';
        } else if (crCl >= 30) {
          renalBandLabel = 'CrCl 30–60 mL/phút';
          adjustedRenalDose = '1–2 g / 12–24 giờ';
        } else if (crCl >= 11) {
          renalBandLabel = 'CrCl 11–29 mL/phút';
          adjustedRenalDose = '0,5–2 g / 24 giờ';
        } else {
          renalBandLabel = 'CrCl ≤ 10 mL/phút';
          adjustedRenalDose = '0,25–1 g / 24 giờ';
        }
        break;

      case 'imipenem_cilastatin':
        if (crCl >= 60) {
          renalBandLabel = 'CrCl ≥ 60 mL/phút';
          adjustedRenalDose = '500 mg / 6 giờ (hoặc 1 g / 8 giờ)';
        } else if (crCl >= 30) {
          renalBandLabel = 'CrCl 30–59 mL/phút';
          adjustedRenalDose = '250–500 mg / 6–8 giờ';
        } else if (crCl >= 15) {
          renalBandLabel = 'CrCl 15–29 mL/phút';
          adjustedRenalDose = '250–500 mg / 12 giờ';
        } else {
          renalBandLabel = 'CrCl < 15 mL/phút';
          adjustedRenalDose =
            'TRÁNH DÙNG trừ khi có lọc máu chu kỳ (nguy cơ co giật cao)';
        }
        break;

      case 'meropenem':
        if (crCl > 50) {
          renalBandLabel = 'CrCl > 50 mL/phút';
          adjustedRenalDose = '1 g / 8 giờ (Viêm màng não: 2 g / 8 giờ)';
        } else if (crCl >= 26) {
          renalBandLabel = 'CrCl 26–50 mL/phút';
          adjustedRenalDose = '1 g / 12 giờ';
        } else if (crCl >= 10) {
          renalBandLabel = 'CrCl 10–25 mL/phút';
          adjustedRenalDose = '500 mg / 12 giờ';
        } else {
          renalBandLabel = 'CrCl < 10 mL/phút';
          adjustedRenalDose = '500 mg / 24 giờ';
        }
        break;

      case 'levofloxacin':
        if (crCl >= 50) {
          renalBandLabel = 'CrCl ≥ 50 mL/phút';
          adjustedRenalDose = '500–750 mg / 24 giờ';
        } else if (crCl >= 20) {
          renalBandLabel = 'CrCl 20–49 mL/phút';
          adjustedRenalDose =
            '750 mg / 48 giờ hoặc nạp 500 mg → 250 mg / 24 giờ';
        } else {
          renalBandLabel = 'CrCl < 20 mL/phút';
          adjustedRenalDose =
            'Nạp 750 mg → 500 mg / 48 giờ (hoặc nạp 500 mg → 250 mg / 48 giờ)';
        }
        break;

      case 'ofloxacin':
        if (crCl > 50) {
          renalBandLabel = 'CrCl > 50 mL/phút';
          adjustedRenalDose = '200–400 mg / 12 giờ';
        } else if (crCl >= 20) {
          renalBandLabel = 'CrCl 20–50 mL/phút';
          adjustedRenalDose = '200–400 mg / 24 giờ';
        } else {
          renalBandLabel = 'CrCl < 20 mL/phút';
          adjustedRenalDose = 'Nạp 200–400 mg → 100–200 mg / 24 giờ';
        }
        break;

      case 'fosfomycin':
        if (crCl > 40) {
          renalBandLabel = 'CrCl > 40 mL/phút';
          adjustedRenalDose = '4 g / 6–8 giờ (hoặc 4–8 g / 12 giờ, tối đa 16 g/ngày)';
        } else if (crCl > 30) {
          renalBandLabel = 'CrCl 31–40 mL/phút';
          adjustedRenalDose = 'Nạp ≤ 8 g → 70% liều ngày (chia 2–3 lần)';
        } else if (crCl > 20) {
          renalBandLabel = 'CrCl 21–30 mL/phút';
          adjustedRenalDose = 'Nạp ≤ 8 g → 60% liều ngày (chia 2–3 lần)';
        } else if (crCl > 10) {
          renalBandLabel = 'CrCl 11–20 mL/phút';
          adjustedRenalDose = '40% liều ngày (chia 1–2 lần)';
        } else {
          renalBandLabel = 'CrCl ≤ 10 mL/phút';
          adjustedRenalDose = '20% liều ngày (chia 1–2 lần)';
        }
        break;

      case 'cotrimoxazole':
        if (crCl > 30) {
          renalBandLabel = 'CrCl > 30 mL/phút';
          adjustedRenalDose = '100% liều (8–20 mg TMP/kg/ngày)';
        } else if (crCl >= 15) {
          renalBandLabel = 'CrCl 15–30 mL/phút';
          adjustedRenalDose = 'Giảm 50% liều chuẩn';
        } else {
          renalBandLabel = 'CrCl < 15 mL/phút';
          adjustedRenalDose =
            'TRÁNH DÙNG (nếu bắt buộc: 50% liều + theo dõi sát K⁺, SCr)';
        }
        break;

      case 'cefotaxime':
        if (crCl >= 20) {
          renalBandLabel = 'CrCl ≥ 20 mL/phút';
          adjustedRenalDose = '1–2 g / 6–8 giờ';
        } else if (crCl >= 10) {
          renalBandLabel = 'CrCl 10–19 mL/phút';
          adjustedRenalDose = '1–2 g / 12 giờ';
        } else {
          renalBandLabel = 'CrCl < 10 mL/phút';
          adjustedRenalDose = '1–2 g / 24 giờ';
        }
        break;

      default:
        if (crCl > 50) {
          renalBandLabel = 'CrCl > 50 mL/phút';
          adjustedRenalDose = drug.renalCrClGt50;
        } else if (crCl >= 30) {
          renalBandLabel = 'CrCl 30–50 mL/phút';
          adjustedRenalDose = drug.renalCrCl30To50;
        } else if (crCl >= 10) {
          renalBandLabel = 'CrCl 10–29 mL/phút';
          adjustedRenalDose = drug.renalCrCl10To29;
        } else {
          renalBandLabel = 'CrCl < 10 mL/phút';
          adjustedRenalDose = drug.renalCrClLt10OrHd;
        }
        break;
    }
  }

  // Hepatic adjustment note when liver dysfunction is selected
  let hepaticNote: string | null = null;
  if (liverStatus !== 'normal') {
    if (drug.id === 'cefoperazone') {
      if (liverStatus === 'child_c' || liverStatus === 'severe_cholestasis') {
        hepaticNote =
          crCl < 30 || onHd
            ? 'Suy gan nặng / tắc mật + Suy thận nặng → GIỚI HẠN TỐI ĐA 1–2 g/ngày (theo dõi INR).'
            : 'Suy gan nặng / tắc mật nặng → GIỚI HẠN TỐI ĐA 2–4 g/ngày (theo dõi INR, bổ sung Vitamin K nếu cần).';
      } else {
        hepaticNote = 'Child-Pugh A–B: theo dõi INR & chức năng gan, không vượt 4 g/ngày.';
      }
    } else if (drug.id === 'metronidazole' && liverStatus === 'child_c') {
      hepaticNote = 'Child-Pugh C → GIẢM 50% LIỀU (500 mg / 12–24 giờ).';
    } else if (
      drug.id === 'erythromycin' &&
      (liverStatus === 'child_c' || liverStatus === 'severe_cholestasis')
    ) {
      hepaticNote =
        'Suy gan nặng / tắc mật → GIẢM 50% LIỀU hoặc TRÁNH DÙNG (nguy cơ viêm gan ứ mật).';
    } else if (drug.id === 'cotrimoxazole' && liverStatus === 'child_c') {
      hepaticNote = 'Suy gan nặng (Child-Pugh C) → TRÁNH DÙNG Co-trimoxazole.';
    } else if (drug.id === 'ofloxacin' && liverStatus === 'child_c') {
      hepaticNote = 'Xơ gan cổ trướng / suy gan nặng → Tối đa 400 mg/ngày.';
    } else if (
      drug.id === 'ceftriaxone' &&
      (liverStatus === 'child_c' || liverStatus === 'severe_cholestasis') &&
      (crCl < 30 || onHd)
    ) {
      hepaticNote = 'Suy gan nặng + suy thận nặng phối hợp → Tối đa 2 g/ngày.';
    } else if (
      drug.id === 'amoxicillin_clavulanate' ||
      drug.id === 'ciprofloxacin' ||
      drug.id === 'moxifloxacin'
    ) {
      hepaticNote = drug.hepaticDosing;
    }
  }

  // Exact weight-based dose calculations (Spec Section 2.1)
  let weightBasedCalcNote: string | null = null;
  const dw = weightInfo.dosingWeightKg;
  const abw = weightInfo.abwKg;

  if (drug.id === 'amikacin') {
    const d15 = Math.round(dw * 15);
    const d20 = Math.round(dw * 20);
    const d75 = Math.round(dw * 7.5);
    weightBasedCalcNote =
      crCl > 50 && !onHd
        ? `Tính theo ${weightInfo.dosingWeightType} (${formatViNumber(dw, 1)} kg): 15–20 mg/kg = ${formatViNumber(d15, 0)}–${formatViNumber(d20, 0)} mg / 24 giờ.`
        : `Tính theo ${weightInfo.dosingWeightType} (${formatViNumber(dw, 1)} kg): Liều giảm/nạp 7,5 mg/kg = ${formatViNumber(d75, 0)} mg (theo dõi TDM đáy < 5 µg/mL).`;
  } else if (drug.id === 'gentamicin') {
    const d5 = Math.round(dw * 5);
    const d7 = Math.round(dw * 7);
    const d2 = Math.round(dw * 2);
    weightBasedCalcNote =
      crCl >= 10 && !onHd
        ? `Tính theo ${weightInfo.dosingWeightType} (${formatViNumber(dw, 1)} kg): 5–7 mg/kg = ${formatViNumber(d5, 0)}–${formatViNumber(d7, 0)} mg (${crCl > 50 ? 'mỗi 24h' : crCl >= 30 ? 'mỗi 36h' : 'mỗi 48h + TDM'}).`
        : `Tính theo ${weightInfo.dosingWeightType} (${formatViNumber(dw, 1)} kg): Liều nạp 2 mg/kg = ${formatViNumber(d2, 0)} mg (lặp theo TDM đáy < 1 µg/mL).`;
  } else if (drug.id === 'vancomycin') {
    const maint15 = Math.min(2000, Math.round((abw * 15) / 250) * 250 || 250);
    const maint20 = Math.min(2000, Math.round((abw * 20) / 250) * 250 || 250);
    const load25 = Math.min(3000, Math.round((abw * 25) / 250) * 250 || 500);
    weightBasedCalcNote = `Tính theo ABW (${formatViNumber(abw, 1)} kg): Liều nạp (NK nặng) ~25 mg/kg = ${formatViNumber(load25, 0)} mg (max 3 g) · Duy trì 15–20 mg/kg = ${formatViNumber(maint15, 0)}–${formatViNumber(maint20, 0)} mg/liều (max 2 g/liều; làm tròn 250 mg + TDM).`;
  } else if (drug.id === 'cotrimoxazole') {
    const tmpMin = Math.round(abw * 8);
    const tmpMax = Math.round(abw * 20);
    const factor = crCl < 30 || onHd ? 0.5 : 1;
    weightBasedCalcNote = `Tính theo ABW (${formatViNumber(abw, 1)} kg${factor < 1 ? ' · giảm 50%' : ''}): ${formatViNumber(Math.round(tmpMin * factor), 0)}–${formatViNumber(Math.round(tmpMax * factor), 0)} mg TMP/ngày (chia 2–4 lần; 1 ống 5 mL = 80 mg TMP).`;
  }

  // Fosfomycin automatic Na+ load note (Spec Section 7.1)
  let fosfomycinSodiumMeqNote: string | null = null;
  if (drug.id === 'fosfomycin') {
    const estDailyGrams =
      onHd || crCl <= 10
        ? 4
        : crCl <= 20
          ? 6
          : crCl <= 30
            ? 8
            : crCl <= 40
              ? 10
              : 12;
    const naMeq = Math.round(estDailyGrams * 14.4 * 10) / 10;
    fosfomycinSodiumMeqNote = `Tải lượng Na⁺ ước tính (liều ~${estDailyGrams} g/ngày × 14,4 mEq/g): ~${formatViNumber(naMeq, 1)} mEq Na⁺/ngày (16 g/ngày = 230,4 mEq) — theo dõi sát K⁺ máu & quá tải dịch!`;
  }

  // Hard drug blocks per Section 7.1
  let isBlocked = false;
  let blockReason: string | null = null;

  if (drug.isBetaLactam && form.betaLactamAllergy === 'severe_anaphylaxis_sjs') {
    isBlocked = true;
    blockReason =
      'CHẶN: Dị ứng nặng Beta-lactam (Sốc phản vệ / SJS–TEN) — chuyển nhóm thay thế an toàn!';
  } else if (drug.isCarbapenem && form.onValproate) {
    isBlocked = true;
    blockReason =
      'CHỐNG CHỈ ĐỊNH PHỐI HỢP: Carbapenem + Valproate giảm nồng độ Valproate 60–90% trong 24–48h!';
  } else if (drug.id === 'cotrimoxazole' && form.onMethotrexate) {
    isBlocked = true;
    blockReason =
      'CHỐNG CHỈ ĐỊNH: Co-trimoxazole + Methotrexate gây ức chế tủy xương chí mạng!';
  } else if (drug.id === 'cotrimoxazole' && (crCl < 15 || onHd)) {
    isBlocked = true;
    blockReason =
      'CHẶN: CrCl < 15 mL/phút — Tránh dùng Co-trimoxazole (nguy cơ tăng K⁺ & độc tính tích lũy)!';
  } else if (drug.id === 'imipenem_cilastatin' && crCl < 15 && !onHd) {
    isBlocked = true;
    blockReason =
      'TRÁNH DÙNG: Imipenem-cilastatin khi CrCl < 15 mL/phút không lọc máu (nguy cơ co giật)!';
  } else if (drug.id === 'cotrimoxazole' && liverStatus === 'child_c') {
    isBlocked = true;
    blockReason = 'CHẶN: Suy gan nặng (Child-Pugh C) — Tránh dùng Co-trimoxazole!';
  }

  return {
    drug,
    renalBandLabel,
    adjustedRenalDose,
    hepaticNote,
    weightBasedCalcNote,
    fosfomycinSodiumMeqNote,
    isBlocked,
    blockReason,
  };
}

export function calculateAntibiotics(
  form: AntibioticsFormState
): AntibioticsCalculationResult {
  const missingFields: AntibioticMissingField[] = [];
  const requiredCountTotal = 6; // Age, Sex, ABW, Height, SCr, plus Diagnosis or >=1 Drug

  const ageYears = parseClinicalNumber(form.ageYears);
  if (ageYears === null || ageYears < 14 || ageYears > 120) {
    missingFields.push({
      fieldKey: 'ageYears',
      label: 'Tuổi (năm)',
      reason: form.ageYears.trim() ? 'Nhập tuổi người lớn (14–120)' : undefined,
    });
  }

  if (!form.sex) {
    missingFields.push({
      fieldKey: 'sex',
      label: 'Giới tính (Nam / Nữ)',
    });
  }

  const abwKg = parseClinicalNumber(form.weightKg);
  if (abwKg === null || abwKg < 25 || abwKg > 250) {
    missingFields.push({
      fieldKey: 'weightKg',
      label: 'Cân nặng thực ABW (kg)',
      reason: form.weightKg.trim() ? 'Nhập cân nặng hợp lệ (25–250 kg)' : undefined,
    });
  }

  const heightCm = parseClinicalNumber(form.heightCm);
  if (heightCm === null || heightCm < 110 || heightCm > 230) {
    missingFields.push({
      fieldKey: 'heightCm',
      label: 'Chiều cao (cm)',
      reason: form.heightCm.trim() ? 'Nhập chiều cao hợp lệ (110–230 cm)' : undefined,
    });
  }

  const parsedScr = parseClinicalNumber(form.scrInput);
  const scrMgDl =
    parsedScr !== null && parsedScr > 0
      ? toScrMgDl(parsedScr, form.scrUnit)
      : null;
  if (scrMgDl === null || scrMgDl < 0.2 || scrMgDl > 25) {
    missingFields.push({
      fieldKey: 'scrInput',
      label: 'Creatinin huyết thanh (SCr)',
      reason: form.scrInput.trim()
        ? form.scrUnit === 'umol/L'
          ? 'Giá trị hợp lệ: 18–2200 µmol/L'
          : 'Giá trị hợp lệ: 0,2–25 mg/dL'
        : undefined,
    });
  }

  if (!form.diagnosisId && form.selectedDrugIds.length === 0) {
    missingFields.push({
      fieldKey: 'diagnosisId',
      label: 'Chọn 1 Chẩn đoán nhiễm khuẩn (hoặc ít nhất 1 Kháng sinh)',
    });
  }

  const weightInfo =
    abwKg !== null && heightCm !== null && form.sex
      ? calculateWeightInfo(abwKg, heightCm, form.sex)
      : null;

  const crCl =
    ageYears !== null &&
    form.sex &&
    weightInfo !== null &&
    scrMgDl !== null
      ? calculateCockcroftGaultCrCl(
          ageYears,
          form.sex,
          weightInfo.dosingWeightKg,
          scrMgDl
        )
      : null;

  const crClBand =
    crCl === null
      ? null
      : form.onHemodialysis || crCl < 10
        ? 'lt10_hd'
        : crCl < 30
          ? '10to29'
          : crCl <= 50
            ? '30to50'
            : 'gt50';

  const activeDiagnosis = form.diagnosisId
    ? DIAGNOSES_15.find((d) => d.id === form.diagnosisId) ?? null
    : null;
  const activeTier =
    activeDiagnosis
      ? activeDiagnosis.tiers.find((t) => t.id === form.tierId) ??
        activeDiagnosis.tiers[0]
      : null;

  if (
    missingFields.length > 0 ||
    ageYears === null ||
    scrMgDl === null ||
    weightInfo === null ||
    crCl === null
  ) {
    return {
      isReady: false,
      requiredCountTotal,
      missingFields,
      ageYears,
      scrMgDl,
      weightInfo,
      crCl,
      crClBand,
      activeDiagnosis,
      activeTier,
      adjustedDrugs: [],
      alerts: [],
    };
  }

  const selectedDrugs = form.selectedDrugIds
    .map((id) => DRUG_BY_ID[id])
    .filter((d): d is AntibioticDrugDef => Boolean(d));

  const adjustedDrugs = selectedDrugs.map((drug) =>
    getRenalAdjustedDrugRec(
      drug,
      crCl,
      form.onHemodialysis,
      form.liverStatus,
      weightInfo,
      form
    )
  );

  // =========================================================================
  // AUTOMATED RED / YELLOW SAFETY ALERTS (Spec Section 7.1 + Section 6)
  // =========================================================================
  const alerts: AntibioticAlert[] = [];
  const hasId = (id: AntibioticId) => form.selectedDrugIds.includes(id);
  const hasBetaLactam = selectedDrugs.some((d) => d.isBetaLactam);
  const hasCarbapenem = selectedDrugs.some((d) => d.isCarbapenem);
  const hasFq = selectedDrugs.some((d) => d.isFluoroquinolone);
  const hasAg = selectedDrugs.some((d) => d.isAminoglycoside);
  const hasQtDrug = selectedDrugs.some((d) => d.qtProlonging);
  const hasWarfarinRisk = selectedDrugs.some((d) => d.warfarinInrRisk);
  const hasPregnancyAvoid = selectedDrugs.some((d) => d.avoidInPregnancy);

  // RED 1: Severe Beta-lactam allergy + Beta-lactam selected
  if (hasBetaLactam && form.betaLactamAllergy === 'severe_anaphylaxis_sjs') {
    alerts.push({
      id: 'red_betalactam_allergy',
      severity: 'critical',
      title: 'CHẶN BETA-LACTAM — TIỀN SỬ DỊ ỨNG NẶNG (SỐC PHẢN VỆ / SJS–TEN)',
      message:
        'Đơn đang có kháng sinh nhóm Beta-lactam ở BN dị ứng nặng Beta-lactam!',
      detail:
        'Chuyển sang nhóm thay thế an toàn tùy phổ vi khuẩn: Fluoroquinolon (Levo/Moxi/Cipro), Aminoglycosid (Amikacin/Gentamicin), Vancomycin (Gram+), Metronidazole (kỵ khí), Fosfomycin hoặc Co-trimoxazole.',
    });
  } else if (hasBetaLactam && form.betaLactamAllergy === 'mild_rash') {
    alerts.push({
      id: 'warn_betalactam_mild_allergy',
      severity: 'warning',
      title: 'Thận trọng tiền sử phát ban nhẹ với Beta-lactam',
      message:
        'Kiểm tra phản ứng chéo chuỗi bên R1 giữa Penicillin và Cephalosporin; theo dõi sát 30 phút đầu sau liều đầu tiên.',
    });
  }

  // RED 2: Carbapenem + Valproate
  if (hasCarbapenem && form.onValproate) {
    alerts.push({
      id: 'red_carbapenem_valproate',
      severity: 'critical',
      title: 'CHỐNG CHỈ ĐỊNH PHỐI HỢP — CARBAPENEM + VALPROATE',
      message:
        'Imipenem / Meropenem làm giảm nồng độ Valproate huyết thanh 60–90% chỉ trong 24–48 giờ → nguy cơ CO GIẬT KHÔNG KIỂM SOÁT!',
      detail:
        'Thay Carbapenem bằng kháng sinh khác (Cefepime, Piperacillin-tazobactam...) hoặc hội chẩn Thần kinh đổi thuốc chống động kinh.',
    });
  }

  // RED 3: Co-trimoxazole + Methotrexate or CrCl < 15
  if (hasId('cotrimoxazole') && form.onMethotrexate) {
    alerts.push({
      id: 'red_cotri_mtx',
      severity: 'critical',
      title: 'CHỐNG CHỈ ĐỊNH — CO-TRIMOXAZOLE + METHOTREXATE',
      message:
        'Hiệp đồng kháng folat gây ỨC CHẾ TỦY XƯƠNG CHÍ MẠNG (giảm 3 dòng máu nặng)!',
      detail: 'Ngừng hoặc thay thế Co-trimoxazole ngay ở bệnh nhân đang hóa trị Methotrexate.',
    });
  }
  if (hasId('cotrimoxazole') && (crCl < 15 || form.onHemodialysis)) {
    alerts.push({
      id: 'red_cotri_crcl15',
      severity: 'critical',
      title: 'CHẶN CO-TRIMOXAZOLE — CrCl < 15 mL/PHÚT',
      message:
        'Tránh dùng Co-trimoxazole khi CrCl < 15 mL/phút (nguy cơ tăng K⁺ máu nặng & tích lũy độc tính).',
    });
  }

  // RED 4: Ceftriaxone + Calcium incompatibility reminder
  if (hasId('ceftriaxone')) {
    alerts.push({
      id: 'red_ceftriaxone_calcium',
      severity: 'critical',
      title: 'CẤM PHA / TRUYỀN CHUNG CEFTRIAXONE VỚI DỊCH CHỨA Ca²⁺',
      message:
        'TUYỆT ĐỐI KHÔNG pha hoặc truyền chung đường truyền với Ringer Lactat / Hartmann (nguy cơ kết tủa Ceftriaxone–Calci ở phổi và thận).',
      detail: 'Chỉ pha trong NaCl 0,9% hoặc Glucose 5%; tráng đường truyền kỹ bằng NaCl 0,9% giữa hai thuốc.',
    });
  }

  // RED 5: Imipenem CrCl < 15 without HD
  if (hasId('imipenem_cilastatin') && crCl < 15 && !form.onHemodialysis) {
    alerts.push({
      id: 'red_imipenem_crcl15',
      severity: 'critical',
      title: 'TRÁNH IMIPENEM-CILASTATIN KHI CrCl < 15 mL/PHÚT KHÔNG LỌC MÁU',
      message:
        'Tích lũy cilastatin và chất chuyển hóa gây co giật nặng — cân nhắc chuyển sang Meropenem 500 mg/24h.',
    });
  }

  // YELLOW 1: Vancomycin + Pip-tazo AKI synergy
  if (hasId('vancomycin') && hasId('piperacillin_tazobactam')) {
    alerts.push({
      id: 'warn_vanco_piptazo',
      severity: 'warning',
      title: 'NGUY CƠ TỔN THƯƠNG THẬN CẤP (AKI) — VANCOMYCIN + PIPERACILLIN-TAZOBACTAM',
      message:
        'Phối hợp Vancomycin + Pip-tazo làm tăng rõ rệt tỷ lệ AKI — theo dõi SCr hằng ngày và định lượng TDM Vancomycin (hoặc cân nhắc dùng Cefepime / Meropenem thay Pip-tazo nếu phù hợp).',
    });
  }

  // YELLOW 2: Vancomycin / AG + Cisplatin or Vancomycin + AG synergy
  if (
    (hasId('vancomycin') || hasAg) &&
    (form.onCisplatin || (hasId('vancomycin') && hasAg))
  ) {
    alerts.push({
      id: 'warn_nephro_ototox',
      severity: 'warning',
      title: 'CỘNG HƯỞNG ĐỘC THẬN & ĐỘC TAI (VANCOMYCIN / AMINOGLYCOSID / CISPLATIN)',
      message:
        'Theo dõi Creatinin huyết thanh hằng ngày, lượng nước tiểu, thính lực và định lượng nồng độ đáy TDM (Vancomycin / Amikacin / Gentamicin).',
    });
  }

  // YELLOW 3: Beta-lactam + Aminoglycoside Y-site inactivation
  if (hasBetaLactam && hasAg) {
    alerts.push({
      id: 'warn_bl_ag_separate',
      severity: 'warning',
      title: 'KHÔNG TRỘN CHUNG CHAI BETA-LACTAM + AMINOGLYCOSID',
      message:
        'Beta-lactam làm bất hoạt Aminoglycosid khi trộn chung dung dịch — bắt buộc truyền riêng đường truyền hoặc tráng dây kỹ giữa hai lần truyền.',
    });
  }

  // YELLOW 4: QTc prolongation (FQ + Erythromycin or QT drug + Ondansetron)
  if ((hasFq && hasId('erythromycin')) || (hasQtDrug && form.onQtDrugOndansetron)) {
    alerts.push({
      id: 'warn_qtc_torsades',
      severity: 'warning',
      title: 'CẢNH BÁO KÉO DÀI KHOẢNG QTc / XOẮN ĐỈNH',
      message:
        'Phối hợp thuốc kéo dài QTc (Fluoroquinolon / Erythromycin / Ondansetron ở BN hóa trị) → Bắt buộc đo ECG kiểm tra QTc nền & sau 48h, giữ K⁺ > 4,0 và Mg²⁺ > 0,8 mmol/L.',
    });
  }

  // YELLOW 5: Cefepime / Imipenem neurotoxicity when CrCl < 50
  if (
    (hasId('cefepime') || hasId('imipenem_cilastatin')) &&
    (crCl < 50 || form.onHemodialysis)
  ) {
    alerts.push({
      id: 'warn_neurotox_renal',
      severity: 'warning',
      title: `NGUY CƠ BỆNH NÃO / CO GIẬT DO ${hasId('cefepime') ? 'CEFEPIME' : 'IMIPENEM'} (CrCl = ${formatViNumber(crCl, 1)} < 50)`,
      message:
        'Đã tự động áp dụng mức giảm liều thận — theo dõi tri giác, rung giật cơ, lú lẫn; không được quên giảm liều duy trì.',
    });
  }

  // YELLOW 6: Fosfomycin Na+ overload & Hypokalemia
  if (hasId('fosfomycin')) {
    alerts.push({
      id: 'warn_fosfomycin_na_k',
      severity: 'warning',
      title: 'QUÁ TẢI NATRI & HẠ KALI MÁU DO FOSFOMYCIN IV',
      message:
        'Mỗi 1 g Fosfomycin IV chứa ~14,4 mEq Na⁺ (12 g/ngày ≈ 172,8 mEq Na⁺) — thận trọng suy tim/quá tải dịch và theo dõi K⁺ máu định kỳ (nhất là khi dùng lợi tiểu / Corticoid).',
    });
  }

  // YELLOW 7: INR monitoring (Cefoperazone in cholestasis/liver or Warfarin risk drugs)
  if (
    (hasId('cefoperazone') &&
      (form.liverStatus === 'child_c' ||
        form.liverStatus === 'severe_cholestasis')) ||
    (hasWarfarinRisk && form.onWarfarin)
  ) {
    alerts.push({
      id: 'warn_inr_bleed',
      severity: 'warning',
      title: 'NGUY CƠ TĂNG INR & RỐI LOẠN ĐÔNG MÁU — KIỂM TRA INR SAU 48–72 GIỜ',
      message:
        'Cefoperazone (vòng MTT, đặc biệt khi tắc mật/suy gan) hoặc Metronidazole / Co-trimoxazole / Ciprofloxacin / Erythromycin dùng cùng Warfarin làm tăng INR mạnh → Kiểm tra INR sau 48–72h và bổ sung Vitamin K nếu cần.',
    });
  }

  // YELLOW 8: Pregnancy / Lactation warning
  if (form.isPregnantOrLactating && hasPregnancyAvoid) {
    alerts.push({
      id: 'warn_pregnancy',
      severity: 'warning',
      title: 'CẢNH BÁO PHỤ NỮ CÓ THAI / CHO CON BÚ',
      message:
        'Tránh Fluoroquinolon, Aminoglycosid và Co-trimoxazole trong thai kỳ (ưu tiên Beta-lactam an toàn như Amox-clav, Ceftriaxone, Cefotaxime, Cefepime).',
    });
  }

  // YELLOW 9: Penicillin + Methotrexate clearance reduction
  if (
    selectedDrugs.some((d) => d.group === 'penicillin_bli') &&
    form.onMethotrexate
  ) {
    alerts.push({
      id: 'warn_penicillin_mtx',
      severity: 'warning',
      title: 'TƯƠNG TÁC PENICILLIN + METHOTREXATE',
      message:
        'Penicillin / Piperacillin làm giảm thải trừ Methotrexate qua ống thận → tăng nguy cơ độc tính tủy xương và viêm niêm mạc; theo dõi nồng độ MTX & công thức máu.',
    });
  }

  // INFO: Golden Rule Loading Dose + 48–72h De-escalation reminder
  alerts.push({
    id: 'info_loading_and_deescalation',
    severity: 'info',
    title: 'Nguyên tắc vàng: Liều nạp 100% & Đánh giá xuống thang sau 48–72 giờ',
    message:
      'Liều đầu tiên (Loading dose) trong NKH / sốc nhiễm khuẩn / viêm màng não LUÔN giữ nguyên 100% liều chuẩn, sau đó mới giảm liều duy trì theo CrCl / gan. Đánh giá lại cấy vi khuẩn, xuống thang và chuyển IV → PO sau 48–72 giờ.',
  });

  return {
    isReady: true,
    requiredCountTotal,
    missingFields: [],
    ageYears,
    scrMgDl: Math.round(scrMgDl * 100) / 100,
    weightInfo,
    crCl,
    crClBand,
    activeDiagnosis,
    activeTier,
    adjustedDrugs,
    alerts,
  };
}

// =========================================================================
// INTERACTIVE STRATIFICATION SCORES (Spec Section 2.2)
// =========================================================================

export function calculateCurb65(input: Curb65Input): {
  score: number;
  disposition: 'outpatient' | 'ward' | 'icu';
  label: string;
  recommendation: string;
  suggestedTierId: string;
} {
  const score =
    (input.confusion ? 1 : 0) +
    (input.ureaGt7 ? 1 : 0) +
    (input.rrGe30 ? 1 : 0) +
    (input.lowBp ? 1 : 0) +
    (input.ageGe65 ? 1 : 0);

  if (score >= 3) {
    return {
      score,
      disposition: 'icu',
      label: `CURB-65 = ${score}/5 — NẶNG / CÂN NHẮC ICU`,
      recommendation:
        'Nhập viện điều trị tích cực (ICU): Beta-lactam IV (Amox-clav / Cefotaxime / Ceftriaxone) + Macrolid hoặc FQ hô hấp IV (mở rộng phủ P. aeruginosa / MRSA nếu có YTNC).',
      suggestedTierId: 'cap_curb35',
    };
  }
  if (score === 2) {
    return {
      score,
      disposition: 'ward',
      label: 'CURB-65 = 2/5 — NHẬP VIỆN KHOA NỘI',
      recommendation:
        'Điều trị nội trú: Amoxicillin, Cefotaxime, Ceftriaxone hoặc Ampicillin-sulbactam IV + Macrolid / FQ hô hấp.',
      suggestedTierId: 'cap_curb2',
    };
  }
  return {
    score,
    disposition: 'outpatient',
    label: `CURB-65 = ${score}/5 — NGOẠI TRÚ (nguy cơ thấp)`,
    recommendation:
      'Có thể điều trị ngoại trú (Amoxicillin hoặc Erythromycin nếu khỏe mạnh; nếu có bệnh nền / ung thư → FQ hô hấp hoặc Amox-clav + Macrolid).',
    suggestedTierId: 'cap_curb01_comorbid',
  };
}

export function calculateMascc(input: MasccInput): {
  score: number;
  riskTier: 'low' | 'high';
  label: string;
  recommendation: string;
} {
  const burdenPts =
    input.symptomBurden === 'none_mild'
      ? 5
      : input.symptomBurden === 'moderate'
        ? 3
        : 0;
  const score =
    burdenPts +
    (input.noHypotension ? 5 : 0) +
    (input.noCopd ? 4 : 0) +
    (input.solidOrNoFungalHeme ? 4 : 0) +
    (input.noDehydration ? 3 : 0) +
    (input.outpatientOnset ? 3 : 0) +
    (input.ageLt60 ? 2 : 0);

  if (score >= 21) {
    return {
      score,
      riskTier: 'low',
      label: `MASCC = ${score}/26 (≥ 21) — NGUY CƠ THẤP`,
      recommendation:
        'Nguy cơ biến chứng thấp nếu ANC không kéo dài > 7 ngày và không suy tạng; có thể xem xét phác đồ đường uống theo dõi chặt (Amox-clav + Ciprofloxacin) hoặc chuyển PO sớm.',
    };
  }
  return {
    score,
    riskTier: 'high',
    label: `MASCC = ${score}/26 (< 21) — NGUY CƠ CAO (CẤP CỨU)`,
    recommendation:
      'BẮT BUỘC truyền kháng sinh chống Pseudomonas đường tĩnh mạch trong vòng 60 PHÚT (Cefepime 2 g/8h, Pip-tazo 4,5 g/6h, Imipenem hoặc Meropenem 1 g/8h ± Vancomycin / Amikacin nếu có chỉ định).',
  };
}

// =========================================================================
// INFUSION RATE & CONCENTRATION SAFETY CALCULATOR (Spec Section 2.3 & 7.1)
// =========================================================================

export function calculateInfusionSafety(
  drug: AntibioticDrugDef,
  doseMg: number | null,
  volumeMl: number | null,
  durationMin: number | null,
  route: InfusionRoute,
  diluent: DiluentChoice
): InfusionCalcResult {
  const redFlags: string[] = [];
  const warnings: string[] = [];

  if (route === 'iv_bolus' && drug.noIvBolus) {
    redFlags.push(
      `CẢNH BÁO ĐỎ: KHÔNG được tiêm IV bolus ${drug.name}! (${drug.ivBolusPrep})`
    );
  }
  if (route === 'im' && drug.noIm) {
    redFlags.push(`CẢNH BÁO ĐỎ: ${drug.name} KHÔNG dùng đường tiêm bắp (Không IM)!`);
  }
  if (drug.calciumIncompatible && diluent === 'rl_hartmann') {
    redFlags.push(
      'CẢNH BÁO ĐỎ: TUYỆT ĐỐI KHÔNG pha hoặc truyền Ceftriaxone với Ringer Lactat / Hartmann (dịch chứa Ca²⁺ gây kết tủa đe dọa tính mạng)!'
    );
  }
  if (
    drug.id === 'piperacillin' &&
    route === 'iv_infusion' &&
    diluent !== 'glu5'
  ) {
    warnings.push('Phụ lục 4 BYT: Piperacillin ưu tiên dung môi Glucose 5%.');
  }
  if (
    drug.id === 'cotrimoxazole' &&
    route === 'iv_infusion' &&
    diluent !== 'glu5'
  ) {
    warnings.push(
      'Phụ lục 4 BYT: Co-trimoxazole IV chỉ tương hợp chuẩn với Glucose 5% — dùng ngay sau pha, không để kết tủa.'
    );
  }

  let rateMlPerHr: number | null = null;
  let concentrationMgPerMl: number | null = null;
  let rateMgPerMin: number | null = null;
  let fosfomycinSodiumMeq: number | null = null;

  if (doseMg !== null && doseMg > 0 && drug.sodiumMeqPerGram) {
    fosfomycinSodiumMeq =
      Math.round((doseMg / 1000) * drug.sodiumMeqPerGram * 10) / 10;
  }

  if (route === 'iv_infusion') {
    if (volumeMl !== null && volumeMl > 0 && durationMin !== null && durationMin > 0) {
      rateMlPerHr = Math.round((volumeMl / (durationMin / 60)) * 10) / 10;
    }
    if (doseMg !== null && doseMg > 0 && volumeMl !== null && volumeMl > 0) {
      concentrationMgPerMl = Math.round((doseMg / volumeMl) * 100) / 100;
    }
    if (doseMg !== null && doseMg > 0 && durationMin !== null && durationMin > 0) {
      rateMgPerMin = Math.round((doseMg / durationMin) * 100) / 100;
    }

    if (
      drug.maxConcMgPerMl &&
      concentrationMgPerMl !== null &&
      concentrationMgPerMl > drug.maxConcMgPerMl
    ) {
      redFlags.push(
        `Nồng độ sau pha (${formatViNumber(concentrationMgPerMl, 2)} mg/mL) VƯỢT NGƯỠNG tối đa ≤ ${formatViNumber(drug.maxConcMgPerMl, 1)} mg/mL của ${drug.name}! Hãy tăng thể tích dịch pha.`
      );
    }

    if (
      drug.maxRateMgPerMin &&
      rateMgPerMin !== null &&
      rateMgPerMin > drug.maxRateMgPerMin
    ) {
      redFlags.push(
        `Tốc độ truyền ${formatViNumber(rateMgPerMin, 1)} mg/phút VƯỢT NGƯỠNG ≤ ${drug.maxRateMgPerMin} mg/phút (nguy cơ Hội chứng Red-man / tụt HA)! Hãy kéo dài thời gian truyền.`
      );
    }

    if (
      drug.minDurationMin &&
      durationMin !== null &&
      durationMin < drug.minDurationMin
    ) {
      warnings.push(
        `Thời gian truyền (${durationMin} phút) ngắn hơn khuyến cáo tối thiểu ≥ ${drug.minDurationMin} phút cho ${drug.name}.`
      );
    }

    if (
      drug.id === 'levofloxacin' &&
      doseMg !== null &&
      doseMg >= 750 &&
      durationMin !== null &&
      durationMin < 90
    ) {
      warnings.push(
        'Levofloxacin liều 750 mg cần truyền tối thiểu ≥ 90 phút để tránh tụt huyết áp.'
      );
    }

    if (
      drug.id === 'vancomycin' &&
      doseMg !== null &&
      doseMg > 1000 &&
      durationMin !== null &&
      durationMin < 90
    ) {
      warnings.push(
        'Vancomycin liều > 1 g bắt buộc truyền tối thiểu 90–120 phút (≤ 10 mg/phút).'
      );
    }

    if (drug.minVolumeMl && volumeMl !== null && volumeMl < drug.minVolumeMl) {
      warnings.push(
        `${drug.name} cần pha loãng trong tối thiểu ≥ ${drug.minVolumeMl} mL dịch truyền.`
      );
    }
  }

  return {
    rateMlPerHr,
    concentrationMgPerMl,
    rateMgPerMin,
    fosfomycinSodiumMeq,
    redFlags,
    warnings,
  };
}

export function buildAntibioticsSummaryText(
  form: AntibioticsFormState,
  result: AntibioticsCalculationResult
): string {
  if (!result.isReady || !result.weightInfo || result.crCl === null) return '';

  const lines: string[] = [
    '=== TÓM TẮT PHÁC ĐỒ & HIỆU CHỈNH KHÁNG SINH (QĐ 708/QĐ-BYT) ===',
    `• Bệnh nhân: ${result.ageYears} tuổi · ${form.sex === 'male' ? 'Nam' : 'Nữ'} · ABW ${formatViNumber(result.weightInfo.abwKg, 1)} kg · IBW ${formatViNumber(result.weightInfo.ibwKg, 1)} kg · Dùng ${result.weightInfo.dosingWeightType} (${formatViNumber(result.weightInfo.dosingWeightKg, 1)} kg)`,
    `• Chức năng thận: SCr ${form.scrInput} ${form.scrUnit} → CrCl (Cockcroft-Gault) = ${formatViNumber(result.crCl, 1)} mL/phút${form.onHemodialysis ? ' (Đang lọc máu chu kỳ HD)' : ''}`,
  ];

  if (result.activeDiagnosis && result.activeTier) {
    lines.push(
      `• Chẩn đoán: ${result.activeDiagnosis.name} — ${result.activeTier.label}`
    );
    lines.push(`• Phác đồ gợi ý BYT: ${result.activeTier.regimenSummary}`);
    lines.push(`• Thời gian & lưu ý: ${result.activeTier.durationAndNotes}`);
  }

  if (result.adjustedDrugs.length > 0) {
    lines.push('• Đơn kháng sinh đã hiệu chỉnh Gan–Thận (Liều nạp đầu tiên giữ 100%):');
    result.adjustedDrugs.forEach((rec) => {
      lines.push(
        `  - ${rec.drug.name} [${rec.renalBandLabel}]: ${rec.adjustedRenalDose}${rec.hepaticNote ? ` | Gan: ${rec.hepaticNote}` : ''}${rec.weightBasedCalcNote ? ` | ${rec.weightBasedCalcNote}` : ''}${rec.isBlocked && rec.blockReason ? ` | [${rec.blockReason}]` : ''}`
      );
    });
  }

  const critAndWarn = result.alerts.filter((a) => a.severity !== 'info');
  if (critAndWarn.length > 0) {
    lines.push('• CẢNH BÁO AN TOÀN:');
    critAndWarn.forEach((a) => {
      lines.push(`  ! ${a.title}: ${a.message}`);
    });
  }

  return lines.join('\n');
}
