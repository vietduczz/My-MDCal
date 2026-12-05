import { formatViNumber, parseClinicalNumber } from '../../utils/format';
import { getHyperNaFluidById } from './constants';
import type {
  AgeGroup,
  GlucoseUnit,
  HyperNaAlert,
  HyperNaFluidId,
  HyperNaKatzResult,
  HyperNaMissingField,
  HypernatremiaCalculationResult,
  HypernatremiaFormState,
  OngoingLossesBreakdown,
  PatientSex,
} from './types';

const EPSILON = 1e-9;

export function getHyperNaTbwFactor(sex: PatientSex, ageGroup: AgeGroup): number {
  if (sex === 'male' && ageGroup === 'under65') return 0.6;
  if (sex === 'female' && ageGroup === '65plus') return 0.45;
  return 0.5;
}

export function getHyperNaSeverity(na: number): {
  label: string;
  tone: 'normal' | 'moderate' | 'severe';
} {
  if (na <= 145) {
    return { label: 'Không tăng Na⁺ (≤ 145 mmol/L)', tone: 'normal' };
  }
  if (na >= 158) {
    return {
      label: 'Tăng Na⁺ NẶNG (≥ 158–160 mmol/L — nguy cơ thần kinh cao)',
      tone: 'severe',
    };
  }
  return { label: 'Tăng Na⁺ máu (146–157 mmol/L)', tone: 'moderate' };
}

/**
 * Spec Section 2.1 Hyperglycemia correction:
 * - mmol/L: Na_corr = Na_meas + 0.4 * (Glucose - 5.6)
 * - If Glucose > 400 mg/dL (> 22.2 mmol/L): 2.4 per 100 mg/dL (= 0.432 per mmol/L)
 */
export function calculateHyperNaKatz(
  measuredNa: number,
  glucoseRaw: number,
  unit: GlucoseUnit
): HyperNaKatzResult {
  const glucoseMmol = unit === 'mmol/L' ? glucoseRaw : glucoseRaw / 18;
  const glucoseMg = unit === 'mg/dL' ? glucoseRaw : glucoseRaw * 18;

  if (glucoseMmol <= 5.6) {
    return {
      measuredNa,
      glucoseMmol: Math.round(glucoseMmol * 10) / 10,
      isHyperglycemic: false,
      isHighGlucoseForD5wSwitch: false,
      correctedNa: measuredNa,
      deltaAdded: 0,
      usedHighFactor24: false,
    };
  }

  const usedHighFactor24 = glucoseMg > 400;
  const deltaAdded = usedHighFactor24
    ? ((glucoseMg - 100) / 100) * 2.4
    : 0.4 * (glucoseMmol - 5.6);

  const correctedNa = Math.round((measuredNa + deltaAdded) * 10) / 10;

  return {
    measuredNa,
    glucoseMmol: Math.round(glucoseMmol * 10) / 10,
    isHyperglycemic: true,
    isHighGlucoseForD5wSwitch: glucoseMmol > 11.1, // > 200 mg/dL
    correctedNa,
    deltaAdded: Math.round((correctedNa - measuredNa) * 10) / 10,
    usedHighFactor24,
  };
}

/**
 * Electrolyte-free water clearance (mL/h):
 * cH2Oe = UV * (1 - (UNa + UK) / SNa)
 */
export function calculateElectrolyteFreeWaterClearance(
  uvMlPerH: number,
  urineNa: number,
  urineK: number,
  serumNa: number
): number | null {
  if (
    !Number.isFinite(uvMlPerH) ||
    !Number.isFinite(urineNa) ||
    !Number.isFinite(urineK) ||
    !Number.isFinite(serumNa) ||
    uvMlPerH < 0 ||
    urineNa < 0 ||
    urineK < 0 ||
    serumNa <= 0
  ) {
    return null;
  }
  return uvMlPerH * (1 - (urineNa + urineK) / serumNa);
}

export function calculateHypernatremia(
  form: HypernatremiaFormState
): HypernatremiaCalculationResult {
  const missingFields: HyperNaMissingField[] = [];

  if (!form.ageGroup) {
    missingFields.push({ fieldKey: 'ageGroup', label: 'Nhóm tuổi (< 65 hoặc ≥ 65)' });
  }
  if (!form.sex) {
    missingFields.push({ fieldKey: 'sex', label: 'Giới tính (Nam / Nữ)' });
  }

  const weightKg = parseClinicalNumber(form.weightKg);
  if (weightKg === null || weightKg <= 0 || weightKg > 300) {
    missingFields.push({
      fieldKey: 'weightKg',
      label: 'Cân nặng (kg)',
      reason: form.weightKg.trim() ? 'Nhập số dương hợp lệ (1–300 kg)' : undefined,
    });
  }

  const measuredNa = parseClinicalNumber(form.currentNa);
  if (measuredNa === null || measuredNa < 110 || measuredNa > 210) {
    missingFields.push({
      fieldKey: 'currentNa',
      label: 'Na⁺ máu hiện tại (mmol/L)',
      reason: form.currentNa.trim() ? 'Giá trị sinh lý hợp lệ: 110–210 mmol/L' : undefined,
    });
  }

  if (!form.volumeStatus) {
    missingFields.push({
      fieldKey: 'volumeStatus',
      label: 'Trạng thái thể tích (Giảm / Đẳng / Tăng thể tích)',
    });
  }

  if (!form.onset) {
    missingFields.push({
      fieldKey: 'onset',
      label: 'Thời gian khởi phát (Mạn > 48h / Cấp ≤ 24–48h)',
    });
  }

  if (!form.route) {
    missingFields.push({
      fieldKey: 'route',
      label: 'Đường dùng khả dụng (Uống/Sonde hoặc Truyền TM)',
    });
  }

  // Optional Katz correction
  const parsedGlucose = parseClinicalNumber(form.glucoseInput);
  const katzCorrection =
    measuredNa !== null && parsedGlucose !== null && parsedGlucose > 0
      ? calculateHyperNaKatz(measuredNa, parsedGlucose, form.glucoseUnit)
      : null;

  const usedCorrectedNa = Boolean(
    form.useCorrectedNa && katzCorrection && katzCorrection.isHyperglycemic
  );
  const effectiveNa =
    measuredNa !== null
      ? usedCorrectedNa && katzCorrection
        ? katzCorrection.correctedNa
        : measuredNa
      : null;

  const parsedAddedK = parseClinicalNumber(form.addedKPerLiter);
  const addedKPerLiter = parsedAddedK !== null && parsedAddedK >= 0 ? parsedAddedK : 0;

  // Input-Gated lock until all 7 required inputs are filled
  if (
    missingFields.length > 0 ||
    !form.ageGroup ||
    !form.sex ||
    weightKg === null ||
    effectiveNa === null ||
    !form.volumeStatus ||
    !form.onset ||
    !form.route
  ) {
    const partialFactor =
      form.sex && form.ageGroup ? getHyperNaTbwFactor(form.sex, form.ageGroup) : null;
    return {
      isReady: false,
      missingFields,
      tbwFactor: partialFactor,
      tbwLiters:
        partialFactor !== null && weightKg !== null ? weightKg * partialFactor : null,
      measuredNa,
      effectiveNa,
      usedCorrectedNa,
      katzCorrection,
      autoTargetNa: null,
      targetNa: null,
      isManualTarget: false,
      targetDropMmol: null,
      recommendedDurationHours: null,
      usedDurationHours: null,
      isManualDuration: false,
      estimatedFullCorrectionHours: null,
      freeWaterDeficitLiters: null,
      recommendedFluid: null,
      recommendedFluidReason: null,
      adjunctiveNote: null,
      activeFluid: null,
      addedKPerLiter,
      fluidTotalCation: null,
      deltaNaPer1L: null,
      fluidCannotLowerNa: false,
      correctionVolumeMl: null,
      baseCorrectionRateMlPerH: null,
      ongoingLosses: null,
      totalInfusionRateMlPerH: null,
      hourlyDropRate: null,
      projected24hDrop: null,
      isExceedingSafeDropLimit: false,
      alerts: [],
    };
  }

  // Step 1: TBW
  const tbwFactor = getHyperNaTbwFactor(form.sex, form.ageGroup);
  const tbwLiters = weightKg * tbwFactor;

  // Step 2: Free Water Deficit (BYT) to reach 140 mmol/L
  const freeWaterDeficitLiters =
    effectiveNa > 140 ? tbwLiters * (effectiveNa / 140 - 1) : 0;

  // Step 3A: Auto-Recommended Fluid Logic (Section 3.1 exact decision table)
  const isHighGlucose = Boolean(katzCorrection?.isHighGlucoseForD5wSwitch);
  let recommendedFluidId: HyperNaFluidId;
  let recommendedFluidReason: string;
  let adjunctiveNote: string | null = null;

  if (form.hemodynamicInstability) {
    recommendedFluidId = 'nacl_09';
    recommendedFluidReason =
      'Huyết động không ổn định / Sốc giảm thể tích → Bước 1 BẮT BUỘC hồi sức tuần hoàn bằng NaCl 0,9% trước khi hạ Na⁺ bằng dịch nhược trương.';
    adjunctiveNote =
      'Sau khi huyết áp & tưới máu ổn định, chuyển sang dịch nhược trương (NaCl 0,45% / D5W / Nước tự do) để hạ Na⁺ có kiểm soát.';
  } else if (form.route === 'oral_ng') {
    recommendedFluidId = 'free_water';
    recommendedFluidReason =
      'Bệnh nhân uống / bơm sonde dạ dày được & huyết động ổn định → Nước tự do (0 mmol/L) là đường sinh lý và an toàn nhất, tránh tăng đường huyết.';
    if (form.volumeStatus === 'hypervolemic') {
      adjunctiveNote =
        'Đang quá tải thể tích (tăng thể tích): kết hợp Furosemide TM để tạo bilan muối âm.';
    } else if (form.polyuriaOrDiabetesInsipidus) {
      adjunctiveNote =
        'Nếu Đái tháo nhạt trung ương (AVP-D): phối hợp Desmopressin (Minirin/DDAVP).';
    }
  } else if (form.volumeStatus === 'hypovolemic') {
    recommendedFluidId = 'nacl_045';
    recommendedFluidReason =
      'Truyền TM + Giảm thể tích (huyết động ổn định) → Tự động đề xuất NaCl 0,45% (77 mmol/L) để vừa bù dịch lòng mạch vừa hạ Na⁺ an toàn.';
    adjunctiveNote =
      'Nếu còn dấu thiếu dịch lòng mạch rõ, cân nhắc NaCl 0,9% trước; tránh D5W nếu tăng đường huyết.';
  } else if (form.volumeStatus === 'euvolemic') {
    if (isHighGlucose) {
      recommendedFluidId = 'nacl_045';
      recommendedFluidReason =
        'Truyền TM + Đẳng thể tích kèm tăng đường huyết (> 11,1 mmol/L) → Tự động chuyển từ Glucose 5% sang NaCl 0,45% (77 mmol/L) để tránh lợi niệu thẩm thấu.';
    } else {
      recommendedFluidId = 'd5w';
      recommendedFluidReason =
        'Truyền TM + Đẳng thể tích (mất nước tự do đơn thuần) → Tự động đề xuất Glucose 5% (D5W — 0 mmol/L).';
    }
    adjunctiveNote =
      'Nếu nghi Đái tháo nhạt trung ương (AVP-D): phối hợp Desmopressin (Minirin/DDAVP). Nếu đa niệu ở bệnh nhân ung thư: tầm soát AVP-R (tăng Calci máu, hạ K⁺).';
  } else {
    // IV + hypervolemic
    recommendedFluidId = isHighGlucose ? 'nacl_045' : 'd5w';
    recommendedFluidReason = isHighGlucose
      ? 'Truyền TM + Tăng thể tích kèm tăng đường huyết → Đề xuất NaCl 0,45% (hoặc D5W kèm kiểm soát đường huyết chặt) + Furosemide TM để tạo bilan muối âm.'
      : 'Truyền TM + Tăng thể tích (quá tải muối) → Tự động đề xuất Glucose 5% (D5W) + Furosemide TM để tạo bilan muối âm.';
    adjunctiveNote =
      'Bắt buộc phối hợp Furosemide TM tạo thải muối-nước; cân nhắc lọc máu nếu suy thận nặng / vô niệu.';
  }

  const recommendedFluid = getHyperNaFluidById(recommendedFluidId);
  // If hemodynamically unstable, keep active fluid locked to NaCl 0.9% unless clinician explicitly overrides for Step 2 planning
  const activeFluid = form.overrideFluidId
    ? getHyperNaFluidById(form.overrideFluidId)
    : recommendedFluid;

  // Step 3B: Auto Target Na+ & Safe Duration (Section 3.2)
  let autoTargetNa: number;
  if (effectiveNa <= 145) {
    autoTargetNa = effectiveNa;
  } else if (form.onset === 'chronic') {
    // Chronic (> 48h or unknown): safe 24h reduction = 9.6 mmol/L (0.4 mmol/L/h), floored at 140
    const safeDrop = Math.min(9.6, Math.max(0, effectiveNa - 140));
    autoTargetNa = Math.round((effectiveNa - safeDrop) * 10) / 10;
  } else {
    // Acute (<= 24-48h): target 145 mmol/L
    autoTargetNa = 145;
  }

  const parsedCustomTarget = parseClinicalNumber(form.customTargetNa);
  const isManualTarget =
    parsedCustomTarget !== null && parsedCustomTarget >= 120 && parsedCustomTarget <= 200;
  const targetNa = isManualTarget ? parsedCustomTarget : autoTargetNa;
  const targetDropMmol = Math.round((effectiveNa - targetNa) * 100) / 100;

  let recommendedDurationHours: number;
  if (targetDropMmol <= 0) {
    recommendedDurationHours = 24;
  } else if (form.onset === 'chronic') {
    // T_khuyen_nghi = (Na_current - Na_target) / 0.4
    recommendedDurationHours = Math.round((targetDropMmol / 0.4) * 10) / 10;
  } else {
    // Acute: 1 mmol/L/h for first 6-10h, then <= 0.5 mmol/L/h to finish within 24h
    if (targetDropMmol <= 10) {
      recommendedDurationHours = Math.max(1, Math.round(targetDropMmol * 10) / 10);
    } else {
      const phase2Hours = (targetDropMmol - 10) / 0.5;
      recommendedDurationHours = Math.min(24, Math.round((10 + phase2Hours) * 10) / 10);
    }
  }

  const parsedCustomHours = parseClinicalNumber(form.customDurationHours);
  const isManualDuration =
    parsedCustomHours !== null && parsedCustomHours > 0 && parsedCustomHours <= 168;
  const usedDurationHours = isManualDuration
    ? parsedCustomHours
    : recommendedDurationHours;

  const estimatedFullCorrectionHours =
    effectiveNa > 140
      ? form.onset === 'chronic'
        ? Math.round(((effectiveNa - 140) / 0.4) * 10) / 10
        : Math.min(24, Math.max(6, Math.round((effectiveNa - 140) * 10) / 10))
      : 0;

  // Step 4: Adrogué–Madias Formula (Section 4 Step 3)
  const fluidTotalCation = activeFluid.naConc + activeFluid.kConc + addedKPerLiter;
  const deltaNaPer1L = (fluidTotalCation - effectiveNa) / (tbwLiters + 1);
  const fluidCannotLowerNa = deltaNaPer1L >= -EPSILON;

  let correctionVolumeMl: number | null = null;
  let baseCorrectionRateMlPerH: number | null = null;
  let hourlyDropRate: number | null = null;
  let projected24hDrop: number | null = null;

  if (targetDropMmol > 0 && !fluidCannotLowerNa && usedDurationHours > 0) {
    correctionVolumeMl = (targetDropMmol / Math.abs(deltaNaPer1L)) * 1000;
    baseCorrectionRateMlPerH = correctionVolumeMl / usedDurationHours;
    hourlyDropRate = targetDropMmol / usedDurationHours;
    projected24hDrop = hourlyDropRate * 24;
  } else if (targetDropMmol > 0 && usedDurationHours > 0) {
    hourlyDropRate = targetDropMmol / usedDurationHours;
    projected24hDrop = hourlyDropRate * 24;
  }

  // Ongoing Losses (Section 4 Step 3.3)
  let ongoingLosses: OngoingLossesBreakdown | null = null;
  if (form.includeOngoingLosses) {
    const insensibleMlPerH = 30; // BYT baseline 30 mL/h
    const parsedTemp = parseClinicalNumber(form.feverTempC);
    const feverDegreesAbove37 =
      parsedTemp !== null && parsedTemp > 37 && parsedTemp <= 43
        ? parsedTemp - 37
        : 0;
    // +100-150 mL/day (avg 125 mL/day = 5.2 mL/h) per 1°C above 37°C
    const feverExtraMlPerH = Math.round(((feverDegreesAbove37 * 125) / 24) * 10) / 10;

    const uv = parseClinicalNumber(form.urineVolumeMlPerH);
    const uNa = parseClinicalNumber(form.urineNa);
    const uK = parseClinicalNumber(form.urineK);
    const urineClearance =
      uv !== null && uNa !== null && uK !== null
        ? calculateElectrolyteFreeWaterClearance(uv, uNa, uK, effectiveNa)
        : null;
    const addedUrineLossMlPerH =
      urineClearance !== null && urineClearance > 0
        ? Math.round(urineClearance * 10) / 10
        : 0;

    ongoingLosses = {
      insensibleMlPerH,
      feverExtraMlPerH,
      urineFreeWaterClearanceMlPerH:
        urineClearance !== null ? Math.round(urineClearance * 10) / 10 : null,
      addedUrineLossMlPerH,
      totalOngoingMlPerH:
        Math.round((insensibleMlPerH + feverExtraMlPerH + addedUrineLossMlPerH) * 10) / 10,
    };
  }

  const totalInfusionRateMlPerH =
    baseCorrectionRateMlPerH !== null
      ? baseCorrectionRateMlPerH + (ongoingLosses?.totalOngoingMlPerH ?? 0)
      : null;

  // Check Safe Reduction Ceilings (ALERT 1)
  const isExceedingSafeDropLimit =
    targetDropMmol > 0 &&
    ((form.onset === 'chronic' &&
      ((hourlyDropRate !== null && hourlyDropRate > 0.5 + EPSILON) ||
        (projected24hDrop !== null && projected24hDrop > 10 + EPSILON) ||
        (usedDurationHours <= 24 && targetDropMmol > 10 + EPSILON))) ||
      (form.onset === 'acute' &&
        hourlyDropRate !== null &&
        hourlyDropRate > 2.0 + EPSILON));

  // Build 5 Mandatory Red-Flag Alerts (Section 5)
  const alerts: HyperNaAlert[] = [];

  if (effectiveNa <= 145) {
    alerts.push({
      id: 'not_hypernatremic',
      severity: 'info',
      title: 'Na⁺ máu hiện tại ≤ 145 mmol/L',
      message: `Na⁺ tính toán (${formatViNumber(effectiveNa, 1)} mmol/L) chưa vượt ngưỡng chẩn đoán tăng Natri máu (> 145 mmol/L).`,
    });
  }

  if (effectiveNa > 145 && targetDropMmol <= 0) {
    alerts.push({
      id: 'target_not_lower',
      severity: 'critical',
      title: 'Na⁺ mục tiêu phải thấp hơn Na⁺ hiện tại',
      message: `Na⁺ mục tiêu (${formatViNumber(targetNa, 1)} mmol/L) đang không thấp hơn Na⁺ hiện tại (${formatViNumber(effectiveNa, 1)} mmol/L).`,
    });
  }

  // ALERT 2 — Hemodynamic Resuscitation First (RED)
  if (form.hemodynamicInstability) {
    alerts.push({
      id: 'hemodynamic_resuscitation_first',
      severity: 'critical',
      title: 'ƯU TIÊN HỒI SỨC TUẦN HOÀN BẰNG NaCl 0,9% TRƯỚC (ALERT 2)',
      message:
        'Bệnh nhân có tụt huyết áp / sốc giảm thể tích → BẮT BUỘC truyền NaCl 0,9% phục hồi thể tích lòng mạch và huyết áp ổn định TRƯỚC khi chuyển sang dịch nhược trương để hạ Na⁺ máu.',
    });
  }

  // ALERT 1 — Exceeds Safe Reduction Ceiling (RED — Cerebral Edema Risk)
  if (isExceedingSafeDropLimit && hourlyDropRate !== null && projected24hDrop !== null) {
    alerts.push({
      id: 'rate_exceeded_cerebral_edema',
      severity: 'critical',
      title: 'CẢNH BÁO ĐỎ — Vượt trần giảm Na⁺ an toàn (ALERT 1)',
      message:
        form.onset === 'chronic'
          ? `Tốc độ giảm hiện tại là ${formatViNumber(hourlyDropRate, 2)} mmol/L/giờ (quy đổi 24h: −${formatViNumber(projected24hDrop, 1)} mmol/L) — vượt giới hạn an toàn thể mạn (≤ 0,5 mmol/L/giờ và ≤ 10–12 mmol/L/24h)!`
          : `Tốc độ giảm hiện tại (${formatViNumber(hourlyDropRate, 2)} mmol/L/giờ) vượt giới hạn tối đa ngay cả ở thể cấp (≤ 1–2 mmol/L/giờ).`,
      detail:
        'Nguy cơ PHÙ NÃO HỒI ỨNG và CO GIẬT rất cao. Hãy kéo dài thời gian truyền hoặc đặt lại Na⁺ mục tiêu (xóa tùy chỉnh để App tự tính tốc độ chuẩn 0,4 mmol/L/giờ). Nếu xuất hiện co giật khi đang hạ Na⁺ → NGỪNG NGAY dịch nhược trương!',
    });
  }

  // Fluid cannot lower Na+ warning (e.g. NaCl 0.9% 154 mmol/L when Na+ <= 154)
  if (effectiveNa > 145 && fluidCannotLowerNa) {
    alerts.push({
      id: 'fluid_cannot_lower_na',
      severity: form.hemodynamicInstability ? 'warning' : 'critical',
      title: `${activeFluid.shortName} không thể hạ mức Na⁺ này (${formatViNumber(effectiveNa, 1)} mmol/L)`,
      message: `Tổng ([Na⁺] + [K⁺]) của ${activeFluid.name} là ${formatViNumber(fluidTotalCation, 0)} mmol/L ≥ Na⁺ máu hiện tại (${formatViNumber(effectiveNa, 1)} mmol/L).`,
      detail: form.hemodynamicInstability
        ? 'Đúng cho Bước 1 hồi sức tụt HA bằng NaCl 0,9%. Sau khi ổn định huyết động, tắt nút Sốc/Tụt HA hoặc đổi sang NaCl 0,45% / Glucose 5% để tính tốc độ hạ Na⁺.'
        : 'Đề nghị chọn dịch nhược trương hơn (NaCl 0,45%, Glucose 5% hoặc Nước tự do uống/sonde).',
    });
  }

  // ALERT 3 — Hyperglycemia Warning with Glucose 5% (D5W) (AMBER)
  if (
    activeFluid.id === 'd5w' &&
    ((totalInfusionRateMlPerH !== null && totalInfusionRateMlPerH > 150) ||
      form.steroidOrDiabetesRisk ||
      Boolean(katzCorrection?.isHyperglycemic))
  ) {
    alerts.push({
      id: 'd5w_hyperglycemia_risk',
      severity: 'warning',
      title: 'Cảnh báo tăng đường huyết khi truyền Glucose 5% (ALERT 3)',
      message:
        totalInfusionRateMlPerH !== null && totalInfusionRateMlPerH > 150
          ? `Tốc độ truyền Glucose 5% dự kiến cao (${formatViNumber(totalInfusionRateMlPerH, 0)} mL/giờ > 150 mL/giờ) có nguy cơ gây tăng đường huyết và lợi niệu thẩm thấu làm nặng thêm tăng Na⁺ máu.`
          : 'Bệnh nhân có nguy cơ tăng đường huyết (corticoid / đái tháo đường) khi truyền Glucose 5% (D5W).',
      detail:
        'Cân nhắc chuyển sang NaCl 0,45% (77 mmol/L), bổ sung nước tự do qua sonde/uống nếu được, hoặc theo dõi đường huyết mao mạch sát.',
    });
  }

  // ALERT 4 — Oncology Nephrogenic Diabetes Insipidus (AVP-R) Check (AMBER)
  if (
    form.polyuriaOrDiabetesInsipidus ||
    form.volumeStatus === 'euvolemic'
  ) {
    alerts.push({
      id: 'oncology_avpr_check',
      severity: 'warning',
      title: 'Tầm soát Đái tháo nhạt do thận (AVP-R) ở bệnh nhân Ung thư (ALERT 4)',
      message:
        'Nếu bệnh nhân có đa niệu loãng kèm tăng Na⁺ máu, bắt buộc kiểm tra và điều trị đồng thời TĂNG CALCI MÁU ÁC TÍNH và HẠ KALI MÁU NẶNG (cùng các thuốc Cisplatin, Ifosfamide, Amphotericin B, Foscarnet).',
      detail:
        'Nếu nghi Đái tháo nhạt trung ương (AVP-D do di căn tuyến yên, u não, xạ trị sọ, AML): cân nhắc phối hợp Desmopressin (Minirin/DDAVP).',
    });
  }

  // ALERT 5 — Mandatory Monitoring Schedule (BLUE — Always shown)
  alerts.push({
    id: 'monitoring_schedule',
    severity: 'info',
    title: 'Bắt buộc theo dõi Điện giải đồ, Glucose & Bilan dịch (ALERT 5)',
    message:
      form.onset === 'acute'
        ? 'Thể cấp tính: kiểm tra lại điện giải đồ (Na⁺, K⁺) và Glucose mỗi 2–4 giờ cùng bilan dịch vào–ra để điều chỉnh tốc độ truyền thực tế.'
        : 'Thể mạn tính: kiểm tra lại điện giải đồ (Na⁺, K⁺) và Glucose mỗi 4–6 giờ cùng bilan dịch vào–ra để đảm bảo tốc độ giảm không vượt 0,5 mmol/L/giờ.',
    detail:
      'Mọi công thức Adrogué–Madias chỉ là ước lượng khởi đầu — tốc độ giảm thực tế phụ thuộc lượng nước tự do mất qua nước tiểu và sốt.',
  });

  return {
    isReady: true,
    missingFields: [],
    tbwFactor,
    tbwLiters,
    measuredNa,
    effectiveNa,
    usedCorrectedNa,
    katzCorrection,
    autoTargetNa,
    targetNa,
    isManualTarget,
    targetDropMmol,
    recommendedDurationHours,
    usedDurationHours,
    isManualDuration,
    estimatedFullCorrectionHours,
    freeWaterDeficitLiters,
    recommendedFluid,
    recommendedFluidReason,
    adjunctiveNote,
    activeFluid,
    addedKPerLiter,
    fluidTotalCation,
    deltaNaPer1L,
    fluidCannotLowerNa,
    correctionVolumeMl,
    baseCorrectionRateMlPerH,
    ongoingLosses,
    totalInfusionRateMlPerH,
    hourlyDropRate,
    projected24hDrop,
    isExceedingSafeDropLimit,
    alerts,
  };
}

export function buildHypernatremiaSummaryText(
  form: HypernatremiaFormState,
  result: HypernatremiaCalculationResult
): string {
  if (!result.isReady || !result.activeFluid || result.tbwLiters === null) {
    return '';
  }

  const sexLabel = form.sex === 'male' ? 'Nam' : 'Nữ';
  const ageLabel =
    form.ageYearsInput.trim() !== ''
      ? `${form.ageYearsInput.trim()} tuổi`
      : form.ageGroup === 'under65'
        ? '< 65 tuổi'
        : '≥ 65 tuổi';
  const onsetLabel =
    form.onset === 'chronic' ? 'Mạn (> 48h / không rõ)' : 'Cấp thực sự (≤ 24–48h)';
  const ecvLabel =
    form.volumeStatus === 'hypovolemic'
      ? 'Giảm thể tích'
      : form.volumeStatus === 'euvolemic'
        ? 'Đẳng thể tích'
        : 'Tăng thể tích';

  const lines: string[] = [
    '=== TÓM TẮT TÍNH BÙ DỊCH TĂNG NATRI MÁU (LÂM SÀNG) ===',
    `• Bệnh nhân: ${sexLabel}, ${ageLabel}, ${form.weightKg.trim()} kg → TBW = ${formatViNumber(result.tbwLiters, 1)} L (k = ${formatViNumber(result.tbwFactor ?? 0, 2)})`,
    `• Phân loại: ${onsetLabel} | ${ecvLabel} | Na⁺ tính toán: ${formatViNumber(result.effectiveNa ?? 0, 1)} mmol/L${result.usedCorrectedNa ? ' (đã hiệu chỉnh theo Glucose)' : ''}`,
    `• Tổng lượng nước tự do thiếu (BYT về 140): ~${formatViNumber(result.freeWaterDeficitLiters ?? 0, 2)} L`,
    `• Dịch lựa chọn: ${result.activeFluid.name} ([Na⁺] = ${result.activeFluid.naConc}, [K⁺] = ${result.addedKPerLiter} mmol/L)`,
  ];

  if (form.hemodynamicInstability) {
    lines.push(
      '• [ƯU TIÊN BƯỚC 1 — SỐC / TỤT HA]: Hồi sức tuần hoàn bằng NaCl 0,9% trước khi hạ Na⁺ bằng dịch nhược trương.'
    );
  }

  if (
    result.correctionVolumeMl !== null &&
    result.totalInfusionRateMlPerH !== null &&
    result.usedDurationHours !== null &&
    result.deltaNaPer1L !== null
  ) {
    lines.push(
      `• Mục tiêu đợt này: ${formatViNumber(result.effectiveNa ?? 0, 1)} → ${formatViNumber(result.targetNa ?? 0, 1)} mmol/L (−${formatViNumber(result.targetDropMmol ?? 0, 1)} mmol/L trong ${formatViNumber(result.usedDurationHours, 1)} giờ | ${formatViNumber(result.hourlyDropRate ?? 0, 2)} mmol/L/giờ)`,
      `• Adrogué–Madias: ${formatViNumber(result.deltaNaPer1L, 2)} mmol/L mỗi 1 L dịch`,
      `• Thể tích hạ Na⁺: ~${formatViNumber(Math.round(result.correctionVolumeMl), 0)} mL (~${formatViNumber(result.baseCorrectionRateMlPerH ?? 0, 1)} mL/giờ)`
    );

    if (result.ongoingLosses) {
      lines.push(
        `• Cộng nước mất tiếp diễn: +${formatViNumber(result.ongoingLosses.totalOngoingMlPerH, 1)} mL/giờ (không nhận biết ${result.ongoingLosses.insensibleMlPerH}${result.ongoingLosses.feverExtraMlPerH > 0 ? ` + sốt ${formatViNumber(result.ongoingLosses.feverExtraMlPerH, 1)}` : ''}${result.ongoingLosses.addedUrineLossMlPerH > 0 ? ` + cH₂Oe ${formatViNumber(result.ongoingLosses.addedUrineLossMlPerH, 1)}` : ''})`
      );
    }

    lines.push(
      `• TỔNG TỐC ĐỘ TRUYỀN KHUYẾN NGHỊ: ~${formatViNumber(result.totalInfusionRateMlPerH, 1)} mL/giờ`
    );
  }

  lines.push(
    `• Theo dõi: XN lại điện giải đồ (Na⁺, K⁺) và Glucose mỗi ${form.onset === 'acute' ? '2–4' : '4–6'} giờ + bilan dịch vào–ra.`
  );

  return lines.join('\n');
}
