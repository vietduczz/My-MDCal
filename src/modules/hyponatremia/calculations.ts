import { formatSignedViNumber, formatViNumber, parseClinicalNumber } from '../../utils/format';
import { IV_FLUIDS } from './constants';
import type {
  AgeGroup,
  ClinicalSafetyAlert,
  FurstRatioResult,
  GlucoseUnit,
  HyponatremiaCalculationResult,
  HyponatremiaFormState,
  IvFluidOption,
  KatzCorrectionResult,
  MissingFieldItem,
  PatientSex,
} from './types';

const EPSILON = 1e-9;

export function getTbwFactor(sex: PatientSex, ageGroup: AgeGroup): number {
  if (sex === 'male' && ageGroup === 'under65') return 0.6;
  if (sex === 'female' && ageGroup === '65plus') return 0.45;
  return 0.5;
}

export function getSerumNaSeverity(na: number): {
  label: string;
  tone: 'normal' | 'mild' | 'moderate' | 'severe' | 'critical';
} {
  if (na >= 135) {
    return { label: 'Không hạ Na⁺ (≥ 135)', tone: 'normal' };
  }
  if (na >= 130) {
    return { label: 'Hạ Na⁺ nhẹ (130–134)', tone: 'mild' };
  }
  if (na >= 125) {
    return { label: 'Hạ Na⁺ trung bình (125–129)', tone: 'moderate' };
  }
  if (na > 105) {
    return {
      label: na < 120 ? 'Hạ Na⁺ nặng (< 120 QT / < 125 BYT)' : 'Hạ Na⁺ nặng theo BYT (< 125)',
      tone: 'severe',
    };
  }
  return { label: 'Hạ Na⁺ rất nặng (≤ 105 — Nguy cơ ODS cao)', tone: 'critical' };
}

/**
 * Katz correction formula for hyperglycemia:
 * - mmol/L: Na_corr = Na_meas + ((Glucose - 5.6) / 5.6) * factor
 * - mg/dL:  Na_corr = Na_meas + ((Glucose - 100) / 100) * factor
 * Factor = 1.6 normally; 2.4 if Glucose > 22.2 mmol/L or > 400 mg/dL.
 */
export function calculateKatzCorrection(
  measuredNa: number,
  glucose: number,
  unit: GlucoseUnit
): KatzCorrectionResult {
  const baseline = unit === 'mmol/L' ? 5.6 : 100;
  const highThreshold = unit === 'mmol/L' ? 22.2 : 400;
  const factor: 1.6 | 2.4 = glucose > highThreshold ? 2.4 : 1.6;

  if (glucose <= baseline) {
    return {
      measuredNa,
      glucose,
      unit,
      factor: 1.6,
      isHyperglycemic: false,
      correctedNa: measuredNa,
      deltaAdded: 0,
    };
  }

  const deltaAdded = ((glucose - baseline) / baseline) * factor;
  const correctedNa = Math.round((measuredNa + deltaAdded) * 10) / 10;

  return {
    measuredNa,
    glucose,
    unit,
    factor,
    isHyperglycemic: true,
    correctedNa,
    deltaAdded: correctedNa - measuredNa,
  };
}

export function getFluidById(id: string | null): IvFluidOption | null {
  if (!id) return null;
  return IV_FLUIDS.find((f) => f.id === id) ?? null;
}

export function calculateHyponatremia(
  form: HyponatremiaFormState
): HyponatremiaCalculationResult {
  const missingFields: MissingFieldItem[] = [];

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
  if (measuredNa === null || measuredNa < 80 || measuredNa > 180) {
    missingFields.push({
      fieldKey: 'currentNa',
      label: 'Na⁺ máu hiện tại (mmol/L)',
      reason: form.currentNa.trim() ? 'Giá trị sinh lý hợp lệ: 80–180 mmol/L' : undefined,
    });
  }

  const targetNa = parseClinicalNumber(form.targetNa);
  if (targetNa === null || targetNa < 80 || targetNa > 180) {
    missingFields.push({
      fieldKey: 'targetNa',
      label: 'Na⁺ mục tiêu (mmol/L)',
      reason: form.targetNa.trim() ? 'Giá trị sinh lý hợp lệ: 80–180 mmol/L' : undefined,
    });
  }

  const serumK = parseClinicalNumber(form.currentK);
  if (serumK === null || serumK < 1 || serumK > 10) {
    missingFields.push({
      fieldKey: 'currentK',
      label: 'K⁺ máu hiện tại (mmol/L)',
      reason: form.currentK.trim() ? 'Giá trị sinh lý hợp lệ: 1,0–10,0 mmol/L' : undefined,
    });
  }

  const selectedFluid = getFluidById(form.fluidId);
  if (!selectedFluid) {
    missingFields.push({ fieldKey: 'fluidId', label: 'Loại dịch truyền lựa chọn' });
  }

  const durationHours = parseClinicalNumber(form.durationHours);
  if (durationHours === null || durationHours <= 0 || durationHours > 168) {
    missingFields.push({
      fieldKey: 'durationHours',
      label: 'Thời gian truyền (giờ)',
      reason: form.durationHours.trim() ? 'Nhập từ 0,5 đến 168 giờ' : undefined,
    });
  }

  // Optional Katz glucose correction (computed as soon as Na & Glucose exist)
  const parsedGlucose = parseClinicalNumber(form.glucoseInput);
  const katzCorrection =
    measuredNa !== null && parsedGlucose !== null && parsedGlucose > 0
      ? calculateKatzCorrection(measuredNa, parsedGlucose, form.glucoseUnit)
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

  // Auto-detect ODS high risk factors even before all fields are filled
  const autoHighOdsReasons: string[] = [];
  if (effectiveNa !== null && effectiveNa <= 105) {
    autoHighOdsReasons.push('Na⁺ máu ≤ 105 mmol/L');
  }
  if (serumK !== null && serumK < 3.5) {
    autoHighOdsReasons.push('Hạ K⁺ máu (< 3,5 mmol/L)');
  }

  const isHighOdsRisk =
    form.manualOdsOverride !== null
      ? form.manualOdsOverride
      : autoHighOdsReasons.length > 0;
  const odsCeiling24h = isHighOdsRisk ? 8 : 10;
  const odsRecommendedRange = isHighOdsRisk ? '+4 đến +6 mmol/L' : '+6 đến +8 mmol/L';

  const parsedAddedK = parseClinicalNumber(form.addedKPerLiter);
  const addedKPerLiter = parsedAddedK !== null && parsedAddedK >= 0 ? parsedAddedK : 0;

  const targetDeltaNa =
    effectiveNa !== null && targetNa !== null ? targetNa - effectiveNa : null;

  // Input-Gated Calculation: locked until EVERY required input is present & valid
  if (
    missingFields.length > 0 ||
    !form.ageGroup ||
    !form.sex ||
    weightKg === null ||
    effectiveNa === null ||
    targetNa === null ||
    serumK === null ||
    !selectedFluid ||
    durationHours === null
  ) {
    return {
      isReady: false,
      missingFields,
      tbwFactor: form.sex && form.ageGroup ? getTbwFactor(form.sex, form.ageGroup) : null,
      tbwLiters:
        form.sex && form.ageGroup && weightKg !== null
          ? weightKg * getTbwFactor(form.sex, form.ageGroup)
          : null,
      measuredNa,
      effectiveNa,
      usedCorrectedNa,
      katzCorrection,
      targetNa,
      targetDeltaNa,
      serumK,
      durationHours,
      autoHighOdsReasons,
      isHighOdsRisk,
      odsCeiling24h,
      odsRecommendedRange,
      selectedFluid,
      addedKPerLiter,
      fluidTotalCation: selectedFluid
        ? selectedFluid.naConc + selectedFluid.kConc + addedKPerLiter
        : null,
      naDeficitMmol: null,
      naclEquivalentGrams: null,
      deltaNaPer1L: null,
      isFluidIncompatible: false,
      cannotReachTargetWithFluid: false,
      volumeMl: null,
      exactMassBalanceVolumeMl: null,
      infusionRateMlPerHour: null,
      naRiseRatePerHour: null,
      projected24hDeltaNa: null,
      isExceedingOdsCeiling: false,
      alerts: [],
    };
  }

  // Step 1: Total Body Water (TBW)
  const tbwFactor = getTbwFactor(form.sex, form.ageGroup);
  const tbwLiters = weightKg * tbwFactor;

  // Step 2: Sodium Deficit (BYT reference)
  const deltaNa = targetNa - effectiveNa;
  const naDeficitMmol = tbwLiters * deltaNa;
  const naclEquivalentGrams = naDeficitMmol * 0.06;

  // Step 3: Adrogué–Madias Formula
  const fluidTotalKConc = selectedFluid.kConc + addedKPerLiter;
  const fluidTotalCation = selectedFluid.naConc + fluidTotalKConc;
  const deltaNaPer1L = (fluidTotalCation - effectiveNa) / (tbwLiters + 1);

  const isFluidIncompatible = fluidTotalCation <= effectiveNa + EPSILON;
  const cannotReachTargetWithFluid =
    !isFluidIncompatible && deltaNa > 0 && fluidTotalCation <= targetNa + EPSILON;

  let volumeMl: number | null = null;
  let exactMassBalanceVolumeMl: number | null = null;
  let infusionRateMlPerHour: number | null = null;
  let naRiseRatePerHour: number | null = null;
  let projected24hDeltaNa: number | null = null;

  if (deltaNa > 0) {
    naRiseRatePerHour = deltaNa / durationHours;
    projected24hDeltaNa = naRiseRatePerHour * 24;

    if (!isFluidIncompatible) {
      volumeMl = (deltaNa / deltaNaPer1L) * 1000;
      infusionRateMlPerHour = volumeMl / durationHours;

      if (!cannotReachTargetWithFluid) {
        exactMassBalanceVolumeMl =
          ((tbwLiters * deltaNa) / (fluidTotalCation - targetNa)) * 1000;
      }
    }
  }

  const isExceedingOdsCeiling =
    deltaNa > 0 &&
    ((projected24hDeltaNa !== null && projected24hDeltaNa > odsCeiling24h + EPSILON) ||
      (durationHours <= 24 && deltaNa > odsCeiling24h + EPSILON) ||
      (naRiseRatePerHour !== null && naRiseRatePerHour > 0.5 + EPSILON));

  // Build mandatory 4-tier Clinical Red-Flag Safety Alerts
  const alerts: ClinicalSafetyAlert[] = [];

  if (deltaNa <= 0) {
    alerts.push({
      id: 'target_not_higher',
      severity: 'critical',
      title: 'Na⁺ mục tiêu không cao hơn Na⁺ hiện tại',
      message: `Na⁺ mục tiêu (${formatViNumber(targetNa, 1)} mmol/L) phải lớn hơn Na⁺ tính toán (${formatViNumber(effectiveNa, 1)} mmol/L) để tính phác đồ bù nâng Na⁺.`,
      detail:
        'Nếu bạn cần HẠ Na⁺ máu do bù quá mức (Overcorrection Rescue), chuyển sang Tab "Cấp cứu & Pha 3%" (Glucose 5% 6 mL/kg trong 2 giờ ± DDAVP).',
    });
  }

  // Alert 1: Exceeds ODS Ceiling (RED)
  if (isExceedingOdsCeiling && projected24hDeltaNa !== null && naRiseRatePerHour !== null) {
    const reasons: string[] = [];
    if (projected24hDeltaNa > odsCeiling24h + EPSILON) {
      reasons.push(
        `ΔNa⁺ quy đổi 24h là +${formatViNumber(projected24hDeltaNa, 1)} mmol/L (vượt trần cứng ≤ ${odsCeiling24h} mmol/L/24h của nhóm ${isHighOdsRisk ? 'nguy cơ ODS CAO' : 'nguy cơ ODS thấp'})`
      );
    }
    if (naRiseRatePerHour > 0.5 + EPSILON) {
      reasons.push(
        `tốc độ tăng ${formatViNumber(naRiseRatePerHour, 2)} mmol/L/giờ (vượt ngưỡng an toàn ≤ 0,5 mmol/L/giờ)`
      );
    }

    const maxSafeTarget24h = effectiveNa + odsCeiling24h;
    alerts.push({
      id: 'ods_ceiling',
      severity: 'critical',
      title: 'CẢNH BÁO ĐỎ — Vượt trần an toàn phòng hủy myelin (ODS)',
      message: `Phác đồ hiện tại có ${reasons.join(' và ')}.`,
      detail: `Mục tiêu khuyến nghị (${isHighOdsRisk ? 'ODS CAO' : 'ODS thấp'}): ${odsRecommendedRange}/24h; trần tối đa ≤ ${formatViNumber(maxSafeTarget24h, 1)} mmol/L sau 24 giờ. Nếu đang bù cấp cứu 1–6 giờ đầu (+4 đến +6 mmol/L), cần NGỪNG NaCl 3% ngay khi đạt mục tiêu ngắn hạn để tổng mức tăng 24h không vượt trần.`,
    });
  }

  // Alert 2: Hypotonic / Incompatible Fluid (RED)
  if (isFluidIncompatible) {
    alerts.push({
      id: 'incompatible_fluid',
      severity: 'critical',
      title: 'CẢNH BÁO ĐỎ — Dịch truyền không phù hợp để nâng Na⁺ máu',
      message: `${selectedFluid.name} có tổng ([Na⁺] + [K⁺]) = ${formatViNumber(fluidTotalCation, 1)} mmol/L ≤ Na⁺ máu hiện tại (${formatViNumber(effectiveNa, 1)} mmol/L) nên KHÔNG THỂ nâng Na⁺ máu (thậm chí làm hạ Na⁺ thêm, dự kiến ${formatSignedViNumber(deltaNaPer1L, 2)} mmol/L mỗi 1 lít).`,
      detail:
        'Đề nghị đổi sang NaCl 0,9% (154 mmol/L) nếu giảm thể tích hoặc NaCl 3% (513 mmol/L) nếu hạ Na⁺ nặng / đẳng thể tích cần nâng kiểm soát chặt.',
    });
  } else if (cannotReachTargetWithFluid) {
    alerts.push({
      id: 'incompatible_fluid',
      severity: 'critical',
      title: 'CẢNH BÁO ĐỎ — Nồng độ cation dịch ≤ Na⁺ mục tiêu',
      message: `${selectedFluid.name} có ([Na⁺] + [K⁺]) = ${formatViNumber(fluidTotalCation, 1)} mmol/L không vượt qua Na⁺ mục tiêu (${formatViNumber(targetNa, 1)} mmol/L).`,
      detail:
        'Về mặt bảo toàn khối lượng, không thể đạt mức Na⁺ mục tiêu này bằng loại dịch đang chọn; cân nhắc chuyển sang dịch ưu trương hơn (NaCl 0,9% hoặc NaCl 3%).',
    });
  }

  // Alert 3: Potassium Synergy (AMBER / ORANGE)
  if (serumK < 3.5) {
    alerts.push({
      id: 'potassium_synergy',
      severity: 'warning',
      title: 'CẢNH BÁO CỘNG HƯỞNG KALI (K⁺ < 3,5 mmol/L)',
      message:
        addedKPerLiter > 0
          ? `Đã cộng ${formatViNumber(addedKPerLiter, 1)} mmol/L K⁺ pha thêm vào công thức Adrogué–Madias (tổng cation dịch = ${formatViNumber(fluidTotalCation, 1)} mmol/L). Bù Kali làm tăng Na⁺ máu tương đương bù Natri.`
          : 'Bệnh nhân có hạ K⁺ máu (< 3,5 mmol/L) — đồng thời là yếu tố nguy cơ ODS CAO. Bắt buộc nhập [K⁺] pha thêm vào dịch truyền nếu có kế hoạch bù Kali vì bù K⁺ làm tăng Na⁺ máu tương đương bù Na⁺!',
      detail:
        'Kiểm tra kỹ tổng lượng K⁺ bù cả đường tĩnh mạch lẫn đường uống để tránh Na⁺ máu tăng vọt bất ngờ vượt trần ODS.',
    });
  }

  // Alert 4: Mandatory Monitoring Reminder (BLUE — Always shown)
  alerts.push({
    id: 'monitoring_reminder',
    severity: 'info',
    title: 'Bắt buộc theo dõi Na⁺ máu mỗi 4–6 giờ & lượng nước tiểu',
    message:
      'Mọi công thức (Adrogué–Madias / BYT) chỉ mang tính ước lượng khởi đầu vì không tính được lượng nước tiểu thải ra thực tế.',
    detail:
      'Định lượng lại Na⁺ máu mỗi 4–6 giờ (hoặc mỗi 2–4 giờ nếu nguy cơ ODS cao / truyền NaCl 3%) và theo dõi sát lượng nước tiểu giờ để chỉnh tốc độ truyền kịp thời. Nếu đa niệu (> 100–150 mL/giờ nước tiểu loãng), cảnh giác thải nước tự do gây vượt trần ODS.',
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
    targetNa,
    targetDeltaNa: deltaNa,
    serumK,
    durationHours,
    autoHighOdsReasons,
    isHighOdsRisk,
    odsCeiling24h,
    odsRecommendedRange,
    selectedFluid,
    addedKPerLiter,
    fluidTotalCation,
    naDeficitMmol,
    naclEquivalentGrams,
    deltaNaPer1L,
    isFluidIncompatible,
    cannotReachTargetWithFluid,
    volumeMl,
    exactMassBalanceVolumeMl,
    infusionRateMlPerHour,
    naRiseRatePerHour,
    projected24hDeltaNa,
    isExceedingOdsCeiling,
    alerts,
  };
}

/**
 * Furst ratio for predicting response to fluid restriction in SIADH:
 * Furst = (UNa + UK) / SNa
 */
export function calculateFurstRatio(
  urineNa: number,
  urineK: number,
  serumNa: number,
  urineOsm: number | null = null
): FurstRatioResult | null {
  if (
    !Number.isFinite(urineNa) ||
    !Number.isFinite(urineK) ||
    !Number.isFinite(serumNa) ||
    urineNa < 0 ||
    urineK < 0 ||
    serumNa <= 0
  ) {
    return null;
  }

  const ratio = (urineNa + urineK) / serumNa;
  const highUosm = urineOsm !== null && Number.isFinite(urineOsm) && urineOsm > 500;

  if (ratio > 1.0 || highUosm) {
    return {
      ratio,
      urineOsm,
      category: 'likely_failure',
      title: 'Khả năng cao thất bại với hạn chế dịch',
      recommendation:
        highUosm && ratio <= 1.0
          ? 'Áp lực thẩm thấu niệu Uosm > 500 mOsm/kg dự báo thất bại với hạn chế dịch đơn thuần → Chuyển sớm sang Bước 2 (Urea / Tolvaptan / Empagliflozin / Lợi tiểu quai + NaCl uống).'
          : 'Tỷ số Furst > 1,0 (tổng điện giải niệu vượt Na⁺ máu — thải nước tự do âm) → Chuyển sớm sang Bước 2 điều trị thuốc đặc hiệu.',
    };
  }

  if (ratio >= 0.5) {
    return {
      ratio,
      urineOsm,
      category: 'strict_restriction',
      title: 'Đáp ứng hạn chế — Cần hạn chế dịch chặt',
      recommendation:
        'Hạn chế dịch chặt ≤ 500 mL/ngày. Đánh giá lại Na⁺ máu sau 24–48 giờ; nếu không tăng hoặc bệnh nhân không dung nạp, chuyển sang Bước 2.',
    };
  }

  return {
    ratio,
    urineOsm,
    category: 'good_response',
    title: 'Dự báo đáp ứng tốt với hạn chế dịch',
    recommendation:
      'Hạn chế dịch ≤ 1.000 mL/ngày (hoặc thấp hơn 500 mL so với lượng nước tiểu 24h). Theo dõi Na⁺ máu sau 24 giờ.',
  };
}

/**
 * Builds a concise, copy-ready Vietnamese clinical calculation summary.
 */
export function buildClinicalSummaryText(
  form: HyponatremiaFormState,
  result: HyponatremiaCalculationResult
): string {
  if (!result.isReady || !result.selectedFluid || result.tbwLiters === null) {
    return '';
  }

  const sexLabel = form.sex === 'male' ? 'Nam' : 'Nữ';
  const ageLabel =
    form.ageYearsInput.trim() !== ''
      ? `${form.ageYearsInput.trim()} tuổi (${form.ageGroup === 'under65' ? '< 65' : '≥ 65'})`
      : form.ageGroup === 'under65'
        ? '< 65 tuổi'
        : '≥ 65 tuổi';

  const lines: string[] = [
    '=== TÓM TẮT TÍNH BÙ NATRI MÁU (LÂM SÀNG) ===',
    `• Bệnh nhân: ${sexLabel}, ${ageLabel}, cân nặng ${form.weightKg.trim()} kg → TBW = ${formatViNumber(result.tbwLiters, 1)} L (k = ${formatViNumber(result.tbwFactor ?? 0, 2)})`,
  ];

  if (result.usedCorrectedNa && result.katzCorrection && result.measuredNa !== null) {
    lines.push(
      `• Na⁺ đo: ${formatViNumber(result.measuredNa, 1)} mmol/L | Glucose: ${form.glucoseInput.trim()} ${form.glucoseUnit} → Na⁺ hiệu chỉnh (Katz ×${formatViNumber(result.katzCorrection.factor, 1)}): ${formatViNumber(result.effectiveNa ?? 0, 1)} mmol/L`
    );
  } else {
    lines.push(`• Na⁺ hiện tại: ${formatViNumber(result.effectiveNa ?? 0, 1)} mmol/L`);
  }

  lines.push(
    `• Na⁺ mục tiêu: ${formatViNumber(result.targetNa ?? 0, 1)} mmol/L (ΔNa⁺ = ${formatSignedViNumber(result.targetDeltaNa ?? 0, 1)} mmol/L trong ${formatViNumber(result.durationHours ?? 24, 1)} giờ)`,
    `• K⁺ máu: ${formatViNumber(result.serumK ?? 0, 1)} mmol/L | Nguy cơ ODS: ${result.isHighOdsRisk ? 'CAO (trần ≤ 8 mmol/L/24h)' : 'THẤP (trần ≤ 10 mmol/L/24h)'}`,
    `• Dịch truyền: ${result.selectedFluid.name} ([Na⁺] = ${result.selectedFluid.naConc}, [K⁺] = ${result.selectedFluid.kConc}${result.addedKPerLiter > 0 ? ` + ${formatViNumber(result.addedKPerLiter, 1)} pha thêm` : ''} mmol/L)`
  );

  if (form.severeNeuroSymptoms) {
    lines.push(
      '• [CẤP CỨU THẦN KINH NẶNG]: Ưu tiên Bolus 100–150 mL NaCl 3% TM trong 20 phút, đánh giá lại sau 20–60 phút (lặp tối đa 2 lần, mục tiêu +4 đến +6 mmol/L trong 1–6h đầu).'
    );
  }

  if (result.deltaNaPer1L !== null) {
    lines.push(
      `• Adrogué–Madias: ${formatSignedViNumber(result.deltaNaPer1L, 2)} mmol/L mỗi 1 L dịch`
    );
  }

  if (
    result.volumeMl !== null &&
    result.infusionRateMlPerHour !== null &&
    result.naRiseRatePerHour !== null
  ) {
    lines.push(
      `• Thể tích cần truyền: ~${formatViNumber(Math.round(result.volumeMl), 0)} mL${result.exactMassBalanceVolumeMl !== null ? ` (bảo toàn khối lượng: ~${formatViNumber(Math.round(result.exactMassBalanceVolumeMl), 0)} mL)` : ''}`,
      `• Tốc độ bơm tiêm điện: ~${formatViNumber(result.infusionRateMlPerHour, 1)} mL/giờ (${formatViNumber(result.naRiseRatePerHour, 2)} mmol/L/giờ | quy đổi 24h: ${formatSignedViNumber(result.projected24hDeltaNa ?? 0, 1)} mmol/L)`,
      `• Tham khảo BYT — Na⁺ thiếu: ${formatViNumber(result.naDeficitMmol ?? 0, 0)} mmol (~${formatViNumber(result.naclEquivalentGrams ?? 0, 1)} g NaCl)`
    );
  }

  const criticalAndWarn = result.alerts.filter((a) => a.severity !== 'info');
  if (criticalAndWarn.length > 0) {
    lines.push('• CẢNH BÁO AN TOÀN:');
    for (const alert of criticalAndWarn) {
      lines.push(`  - ${alert.title}: ${alert.message}`);
    }
  }

  lines.push('• Theo dõi: Định lượng lại Na⁺ máu mỗi 4–6 giờ và theo dõi lượng nước tiểu.');
  return lines.join('\n');
}
