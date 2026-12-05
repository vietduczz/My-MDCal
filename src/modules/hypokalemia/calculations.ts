import { formatViNumber, parseClinicalNumber } from '../../utils/format';
import {
  KCL_10_PCT_AMPOULE_MMOL,
  KCL_500MG_MMOL,
  KCL_600MG_MMOL,
} from './constants';
import type {
  HypoKAlert,
  HypokalemiaCalculationResult,
  HypokalemiaFormState,
  HypokalemiaSeverity,
  HypoKMissingField,
  IvBatchPlan,
  OralConversionPlan,
  PhAdjustmentNote,
} from './types';

const EPSILON = 1e-9;

export function classifyHypokalemia(
  currentK: number,
  cardiacOrQtcRisk: boolean,
  severeEcgOrSymptoms: boolean
): { severity: HypokalemiaSeverity; label: string } {
  if (currentK >= 3.5) {
    return {
      severity: 'normal_or_high',
      label: currentK > 5.0 ? 'Tăng K⁺ máu (> 5,0)' : 'Không hạ K⁺ máu (≥ 3,5)',
    };
  }
  if (severeEcgOrSymptoms || currentK <= 2.5 || (cardiacOrQtcRisk && currentK < 3.0)) {
    if (severeEcgOrSymptoms) {
      return {
        severity: 'emergency',
        label: 'Cấp cứu — Kèm ECG nặng / Triệu chứng nặng',
      };
    }
    if (currentK <= 2.5) {
      return { severity: 'severe', label: 'Hạ K⁺ nặng (≤ 2,5 mmol/L)' };
    }
    return {
      severity: 'severe',
      label: 'Nguy cơ cao (< 3,0 mmol/L ở nhóm Tim mạch / Digoxin / QTc)',
    };
  }
  if (currentK < 3.0) {
    return { severity: 'moderate', label: 'Hạ K⁺ trung bình (2,5–2,9 mmol/L)' };
  }
  return { severity: 'mild', label: 'Hạ K⁺ nhẹ (3,0–3,4 mmol/L)' };
}

/**
 * BYT pH-to-K+ shift clinical rule:
 * - pH +0.1 -> K+ drops ~0.4 mmol/L (alkalosis shifts K+ into cells)
 * - pH -0.1 -> K+ rises ~0.4–0.6 mmol/L (acidosis shifts K+ out of cells; true stores are lower!)
 */
export function evaluatePhAdjustment(
  currentK: number,
  ph: number
): PhAdjustmentNote {
  const diff = ph - 7.4;
  if (Math.abs(diff) < 0.02) {
    return {
      ph,
      direction: 'normal',
      estimatedShiftMin: 0,
      estimatedShiftMax: 0,
      estimatedTrueKAt740Min: currentK,
      estimatedTrueKAt740Max: currentK,
      summary: 'pH máu gần bình thường (~7,40): ít ảnh hưởng dịch chuyển K⁺ qua màng tế bào.',
    };
  }

  const steps = Math.abs(diff) / 0.1;
  if (diff > 0) {
    // Alkalosis: K+ in serum is lower by ~0.4 per +0.1 pH
    const shift = Math.round(steps * 0.4 * 100) / 100;
    const trueK = Math.round((currentK + shift) * 100) / 100;
    return {
      ph,
      direction: 'alkalosis',
      estimatedShiftMin: shift,
      estimatedShiftMax: shift,
      estimatedTrueKAt740Min: trueK,
      estimatedTrueKAt740Max: trueK,
      summary: `Kiềm máu (pH ${formatViNumber(ph, 2)}): đẩy K⁺ vào tế bào làm giảm K⁺ huyết thanh khoảng ~${formatViNumber(shift, 2)} mmol/L (ước tính tương đương ~${formatViNumber(trueK, 2)} mmol/L ở pH 7,40).`,
    };
  }

  // Acidosis: K+ in serum is falsely elevated by ~0.4–0.6 per -0.1 pH
  const shiftMin = Math.round(steps * 0.4 * 100) / 100;
  const shiftMax = Math.round(steps * 0.6 * 100) / 100;
  const trueKMax = Math.round((currentK - shiftMin) * 100) / 100;
  const trueKMin = Math.round((currentK - shiftMax) * 100) / 100;
  return {
    ph,
    direction: 'acidosis',
    estimatedShiftMin: shiftMin,
    estimatedShiftMax: shiftMax,
    estimatedTrueKAt740Min: trueKMin,
    estimatedTrueKAt740Max: trueKMax,
    summary: `Toan máu (pH ${formatViNumber(ph, 2)}): đẩy K⁺ ra ngoài tế bào nên K⁺ đo được CAO GIẢ TẠO khoảng +${formatViNumber(shiftMin, 2)} đến +${formatViNumber(shiftMax, 2)} mmol/L. Dự trữ K⁺ thực tế thấp hơn (ước tính ~${formatViNumber(trueKMin, 2)}–${formatViNumber(trueKMax, 2)} mmol/L ở pH 7,40) — cẩn trọng tụt K⁺ đột ngột khi điều chỉnh toan!`,
  };
}

/**
 * Picks a practical standard NaCl 0.9% bag volume (mL) >= minSafeDiluentMl
 */
function pickPracticalBagVolumeMl(minSafeMl: number, isCentral: boolean): number {
  if (minSafeMl <= 0) return 500;
  if (isCentral) {
    if (minSafeMl <= 100) return 100;
    if (minSafeMl <= 250) return 250;
    if (minSafeMl <= 500) return 500;
    return 1000;
  }
  // Peripheral standard bags
  if (minSafeMl <= 500) return 500;
  return Math.ceil(minSafeMl / 1000) * 1000;
}

export function calculateHypokalemia(
  form: HypokalemiaFormState
): HypokalemiaCalculationResult {
  const missingFields: HypoKMissingField[] = [];

  const currentK = parseClinicalNumber(form.currentK);
  if (currentK === null || currentK < 0.8 || currentK > 9.0) {
    missingFields.push({
      fieldKey: 'currentK',
      label: 'K⁺ máu hiện tại (mmol/L)',
      reason: form.currentK.trim() ? 'Giá trị sinh lý hợp lệ: 0,8–9,0 mmol/L' : undefined,
    });
  }

  const targetK = parseClinicalNumber(form.targetK);
  if (targetK === null || targetK < 2.0 || targetK > 6.0) {
    missingFields.push({
      fieldKey: 'targetK',
      label: 'K⁺ máu mục tiêu (mmol/L)',
      reason: form.targetK.trim() ? 'Giá trị hợp lệ: 2,0–6,0 mmol/L' : undefined,
    });
  }

  const weightKg = parseClinicalNumber(form.weightKg);
  if (weightKg === null || weightKg <= 0 || weightKg > 300) {
    missingFields.push({
      fieldKey: 'weightKg',
      label: 'Cân nặng (kg)',
      reason: form.weightKg.trim() ? 'Nhập cân nặng hợp lệ (1–300 kg)' : undefined,
    });
  }

  if (!form.route) {
    missingFields.push({
      fieldKey: 'route',
      label: 'Đường dùng khả dụng (Uống được / Không uống được IV)',
    });
  }

  const recommendIvRoute =
    form.route === 'iv' ||
    form.severeEcgOrSymptoms ||
    (currentK !== null && currentK <= 2.5) ||
    (currentK !== null && form.cardiacOrQtcRisk && currentK < 3.0);

  // IV access is strictly required whenever IV route is selected or clinically mandated
  const ivAccessRequired = recommendIvRoute;
  const requiredCountTotal = ivAccessRequired ? 5 : 4;

  if (ivAccessRequired && !form.ivAccess) {
    missingFields.push({
      fieldKey: 'ivAccess',
      label: 'Đường truyền tĩnh mạch (Ngoại biên / TM Trung tâm)',
    });
  }

  const serumMg = parseClinicalNumber(form.serumMg);
  const parsedPh = parseClinicalNumber(form.arterialPh);
  const phNote =
    currentK !== null && parsedPh !== null && parsedPh >= 6.8 && parsedPh <= 7.8
      ? evaluatePhAdjustment(currentK, parsedPh)
      : null;

  const recommendedTargetK = form.cardiacOrQtcRisk ? 4.0 : 3.5;

  const severityInfo =
    currentK !== null
      ? classifyHypokalemia(currentK, form.cardiacOrQtcRisk, form.severeEcgOrSymptoms)
      : null;

  // Magnesium check reasons
  const magnesiumReasons: string[] = [];
  if (currentK !== null && currentK <= 2.9) {
    magnesiumReasons.push('K⁺ máu ≤ 2,9 mmol/L');
  }
  if (serumMg !== null && serumMg < 0.7) {
    magnesiumReasons.push(`Mg²⁺ máu thấp (${formatViNumber(serumMg, 2)} < 0,7 mmol/L)`);
  }
  if (form.nephrotoxicMgDrugs) {
    magnesiumReasons.push('Dùng thuốc gây mất Mg²⁺ (Cisplatin / Cetuximab / Amphotericin B)');
  }
  const isMagnesiumAlertTriggered = magnesiumReasons.length > 0;

  const deltaK =
    currentK !== null && targetK !== null
      ? Math.round((targetK - currentK) * 100) / 100
      : null;

  const batchCapMmol = form.renalImpairment ? 20 : 40;
  const wardMaxDailyMmol = 100;
  const icuMaxDailyMinMmol = weightKg !== null ? Math.round(weightKg * 2) : null;
  const icuMaxDailyMaxMmol = weightKg !== null ? Math.round(weightKg * 3) : null;

  // Always include Mandatory Alert 1 (NO DIRECT IV PUSH)
  const alertNoIvPush: HypoKAlert = {
    id: 'no_iv_push',
    severity: 'critical',
    title: 'CẤM TIÊM TĨNH MẠCH TRỰC TIẾP (ALERT 1)',
    message:
      'KCl đậm đặc là thuốc nguy cơ cao — TUYỆT ĐỐI KHÔNG tiêm tĩnh mạch trực tiếp (gây ngừng tim tức thì), bắt buộc pha loãng và kiểm soát tốc độ qua bơm tiêm điện / máy truyền dịch.',
  };

  if (
    missingFields.length > 0 ||
    currentK === null ||
    targetK === null ||
    weightKg === null ||
    !form.route
  ) {
    return {
      isReady: false,
      ivAccessRequired,
      requiredCountTotal,
      missingFields,
      currentK,
      targetK,
      deltaK,
      weightKg,
      serumMg,
      phNote,
      severity: severityInfo?.severity ?? null,
      severityLabel: severityInfo?.label ?? null,
      recommendedTargetK,
      recommendIvRoute,
      isMagnesiumAlertTriggered,
      magnesiumReasons,
      rawDeficitMmol: null,
      effectiveDeficitMmol: null,
      batchCapMmol,
      defaultBatchDoseMmol: null,
      estimatedBatches: null,
      wardMaxDailyMmol,
      icuMaxDailyMinMmol,
      icuMaxDailyMaxMmol,
      totalAmpoulesKcl10: null,
      oralPlan: null,
      ivPlan: null,
      alerts: [alertNoIvPush],
    };
  }

  const alerts: HypoKAlert[] = [alertNoIvPush];

  if (form.severeEcgOrSymptoms) {
    alerts.push({
      id: 'emergency_ecg_monitor',
      severity: 'critical',
      title: 'CẤP CỨU — Bắt buộc mắc Monitor ECG liên tục',
      message:
        'Có biến đổi ECG nặng (sóng U, QT kéo dài, loạn nhịp thất/xoắn đỉnh) hoặc yếu liệt cơ / tiêu cơ vân. Ưu tiên truyền TM trung tâm (CVC / Port-a-cath) tốc độ 13–20 mmol/giờ (1–1,5 ống KCl 10%/giờ) trong 3 giờ và xét nghiệm lại K⁺ sau 2–3 giờ.',
    });
  }

  const computedDelta = targetK - currentK;
  if (computedDelta <= EPSILON) {
    alerts.push({
      id: 'target_not_higher',
      severity: 'critical',
      title: 'K⁺ mục tiêu không cao hơn K⁺ hiện tại',
      message: `K⁺ mục tiêu (${formatViNumber(targetK, 1)} mmol/L) phải lớn hơn K⁺ hiện tại (${formatViNumber(currentK, 1)} mmol/L) để tính liều bù Kali.`,
    });
  }

  // Core formula (Section 3.1): K_need = (K_target - K_current) * 100
  const rawDeficitMmol = computedDelta > 0 ? Math.round(computedDelta * 100) : 0;
  // Renal impairment (Alert 5): reduce initial dose by 50%
  const effectiveDeficitMmol =
    rawDeficitMmol > 0
      ? form.renalImpairment
        ? Math.round(rawDeficitMmol * 0.5)
        : rawDeficitMmol
      : 0;

  // Safe batch splitting (<= 40 mmol standard; <= 20 mmol renal)
  const estimatedBatches =
    effectiveDeficitMmol > 0 ? Math.max(1, Math.ceil(effectiveDeficitMmol / batchCapMmol)) : 0;
  const defaultBatchDoseMmol =
    effectiveDeficitMmol > 0
      ? effectiveDeficitMmol <= batchCapMmol
        ? effectiveDeficitMmol
        : Math.round(effectiveDeficitMmol / estimatedBatches)
      : 0;

  const totalAmpoulesKcl10 =
    effectiveDeficitMmol > 0 ? effectiveDeficitMmol / KCL_10_PCT_AMPOULE_MMOL : 0;

  // Daily ceiling check (> 100 mmol ward ceiling or > 3 mmol/kg ICU ceiling)
  if (effectiveDeficitMmol > wardMaxDailyMmol) {
    alerts.push({
      id: 'daily_ceiling_exceeded',
      severity:
        icuMaxDailyMaxMmol !== null && effectiveDeficitMmol > icuMaxDailyMaxMmol
          ? 'critical'
          : 'warning',
      title: 'Tổng lượng K⁺ ước tính vượt trần khoa thường (> 100 mmol/ngày)',
      message: `Lượng bù ước tính (${formatViNumber(effectiveDeficitMmol, 0)} mmol) vượt giới hạn ≤ 100 mmol/ngày ở khoa thường (~7 ống KCl 10%).`,
      detail:
        icuMaxDailyMinMmol !== null && icuMaxDailyMaxMmol !== null
          ? `Không bù dồn 1 lần — bắt buộc chia nhiều đợt ≤ ${batchCapMmol} mmol và kiểm tra lại K⁺ sau mỗi đợt. Giới hạn tối đa tại ICU theo cân nặng (${formatViNumber(weightKg, 1)} kg): ${icuMaxDailyMinMmol}–${icuMaxDailyMaxMmol} mmol/24 giờ (2–3 mmol/kg/ngày).`
          : undefined,
    });
  }

  // Oral conversion plan
  let oralPlan: OralConversionPlan | null = null;
  if (effectiveDeficitMmol > 0) {
    const isMild = currentK >= 3.0 && currentK < 3.5;
    oralPlan = {
      totalTablets500mg: effectiveDeficitMmol / KCL_500MG_MMOL,
      totalTablets600mg: effectiveDeficitMmol / KCL_600MG_MMOL,
      batchTablets500mg: defaultBatchDoseMmol / KCL_500MG_MMOL,
      batchTablets600mg: defaultBatchDoseMmol / KCL_600MG_MMOL,
      suggestedRegimen: form.renalImpairment
        ? 'Suy thận/thiểu niệu: đã giảm 50% liều khởi đầu, uống tối đa 20 mmol/đợt và xét nghiệm lại K⁺ trước khi uống tiếp.'
        : isMild
          ? 'KCl uống 20–40 mmol/ngày chia 2–3 lần sau ăn (3–6 viên KCl 500 mg/ngày) với nhiều nước.'
          : 'KCl uống 40–80 mmol/ngày chia nhỏ 20 mmol mỗi 4–6 giờ sau ăn (nếu không có triệu chứng nặng & uống được).',
      recheckTiming: form.renalImpairment
        ? 'Sau mỗi 20 mmol (hoặc 4–6 giờ)'
        : isMild
          ? 'Sau 24 giờ'
          : 'Sau 4–6 giờ',
    };
  }

  // IV Batch Plan (computed whenever ivAccess is chosen and effectiveDeficit > 0)
  let ivPlan: IvBatchPlan | null = null;
  if (effectiveDeficitMmol > 0 && form.ivAccess) {
    const isCentral = form.ivAccess === 'central';

    const customBatchParsed = parseClinicalNumber(form.customBatchDoseMmol);
    const batchDoseMmol =
      customBatchParsed !== null && customBatchParsed > 0
        ? customBatchParsed
        : defaultBatchDoseMmol;

    const totalBatches = Math.max(1, Math.ceil(effectiveDeficitMmol / batchDoseMmol));
    const ampoulesKcl10 = batchDoseMmol / KCL_10_PCT_AMPOULE_MMOL;

    // Limits by access type & renal status (Section 4.2 & 4.3)
    const maxAllowedConcMmolPerL = isCentral ? 100 : 40;
    const standardMaxRateMmolPerH = form.renalImpairment
      ? 10
      : isCentral
        ? 20
        : 10;
    const hardMaxRateMmolPerH = form.renalImpairment
      ? 10
      : isCentral
        ? form.severeEcgOrSymptoms
          ? 26
          : 20
        : 10;

    // Formula 2 (Section 4.3): Min diluent volume for peripheral (<= 40 mmol/L) or central (<= 100 mmol/L)
    const minSafeDiluentMl = (batchDoseMmol / maxAllowedConcMmolPerL) * 1000;
    const defaultBagMl = pickPracticalBagVolumeMl(minSafeDiluentMl, isCentral);

    const customVolParsed = parseClinicalNumber(form.customDiluentVolumeMl);
    const usedDiluentMl =
      customVolParsed !== null && customVolParsed > 0 ? customVolParsed : defaultBagMl;

    const concentrationMmolPerL = (batchDoseMmol / usedDiluentMl) * 1000;

    // Formula 3 (Section 4.3): Min infusion duration
    const defaultRateCap =
      isCentral && form.severeEcgOrSymptoms && !form.renalImpairment
        ? 20
        : standardMaxRateMmolPerH;
    const minSafeHours = batchDoseMmol / defaultRateCap;
    // Round default hours neatly up to nearest 0.5h for clean bedside order
    const defaultUsedHours = Math.max(1, Math.ceil(minSafeHours * 2) / 2);

    const customHoursParsed = parseClinicalNumber(form.customInfusionHours);
    const usedHours =
      customHoursParsed !== null && customHoursParsed > 0
        ? customHoursParsed
        : defaultUsedHours;

    // Formula 4 (Section 4.3): Pump speed (mL/h) & actual mmol/h
    const actualRateMmolPerH = batchDoseMmol / usedHours;
    const pumpRateMlPerH = usedDiluentMl / usedHours;

    const exceedsConcentrationLimit =
      concentrationMmolPerL > maxAllowedConcMmolPerL + EPSILON;
    const exceedsRateLimit = actualRateMmolPerH > hardMaxRateMmolPerH + EPSILON;
    const needsContinuousEcgMonitor =
      form.severeEcgOrSymptoms || actualRateMmolPerH > 10 + EPSILON;

    const recheckCheckpointLabel = form.renalImpairment
      ? 'Kiểm tra lại K⁺ sau mỗi 20 mmol'
      : form.severeEcgOrSymptoms
        ? 'Kiểm tra lại K⁺ sau 2–3 giờ + Monitor ECG liên tục'
        : currentK <= 2.5
          ? 'Kiểm tra lại K⁺ sau 2–4 giờ (hoặc sau mỗi 40 mmol)'
          : 'Kiểm tra lại K⁺ sau mỗi 40 mmol hoặc 4–6 giờ';

    ivPlan = {
      batchDoseMmol,
      totalBatches,
      ampoulesKcl10,
      minSafeDiluentMl,
      usedDiluentMl,
      concentrationMmolPerL,
      maxAllowedConcMmolPerL,
      standardMaxRateMmolPerH,
      hardMaxRateMmolPerH,
      minSafeHours,
      usedHours,
      actualRateMmolPerH,
      pumpRateMlPerH,
      exceedsConcentrationLimit,
      exceedsRateLimit,
      needsContinuousEcgMonitor,
      recheckCheckpointLabel,
    };

    // ALERT 3 — Exceeds Peripheral or Central IV Hard Limits (RED)
    if (exceedsConcentrationLimit || exceedsRateLimit) {
      const violations: string[] = [];
      if (exceedsConcentrationLimit) {
        violations.push(
          `nồng độ pha ${formatViNumber(concentrationMmolPerL, 1)} mmol/L vượt trần ≤ ${maxAllowedConcMmolPerL} mmol/L`
        );
      }
      if (exceedsRateLimit) {
        violations.push(
          `tốc độ truyền ${formatViNumber(actualRateMmolPerH, 1)} mmol/giờ vượt trần ≤ ${hardMaxRateMmolPerH} mmol/giờ`
        );
      }
      alerts.push({
        id: 'iv_limit_exceeded',
        severity: 'critical',
        title: isCentral
          ? 'CẢNH BÁO ĐỎ — Vượt giới hạn pha / tốc độ đường TM trung tâm'
          : 'CẢNH BÁO ĐỎ — Vượt giới hạn đường truyền NGOẠI BIÊN (ALERT 3)',
        message: `Cài đặt truyền hiện tại có ${violations.join(' và ')}.`,
        detail: isCentral
          ? 'Đường trung tâm chuẩn: nồng độ 40–100 mmol/L, tốc độ 10–20 mmol/giờ (BYT cấp cứu ≤ 26 mmol/giờ, ICU cấp cứu ≤ 30–40 mmol/giờ bắt buộc monitor ECG liên tục). Hãy tăng thể tích dung môi hoặc kéo dài thời gian truyền.'
          : 'Đường ngoại biên BẮT BUỘC nồng độ ≤ 40 mmol/L (tối đa 3 ống KCl 10% / 1.000 mL hoặc 1,5 ống / 500 mL) và tốc độ ≤ 10 mmol/giờ (nguy cơ viêm tắc tĩnh mạch hoại tử & loạn nhịp). Hãy tăng thể tích NaCl 0,9%, kéo dài thời gian truyền hoặc chuyển sang CVC / Port-a-cath.',
      });
    }

    // ALERT 4 — Avoid Glucose 5% Diluent (AMBER)
    alerts.push({
      id: 'avoid_glucose_diluent',
      severity: 'warning',
      title: 'Tránh dung môi Glucose 5% khi pha KCl (ALERT 4)',
      message:
        'Luôn pha KCl trong NaCl 0,9%. Tránh dùng Glucose 5% làm dung môi pha vì Glucose kích thích tiết Insulin đẩy K⁺ vào nội bào, có thể làm tụt K⁺ máu nặng thêm.',
    });
  }

  // ALERT 5 — Renal Impairment / Oliguria (RED)
  if (form.renalImpairment) {
    alerts.push({
      id: 'renal_impairment',
      severity: 'critical',
      title: 'CẢNH BÁO ĐỎ — Suy thận nặng / Thiểu niệu (ALERT 5)',
      message:
        'Đã tự động GIẢM 50% liều khởi đầu, khóa tốc độ truyền ≤ 10 mmol/giờ và giới hạn mỗi đợt tối đa 20 mmol để phòng ngừa tăng Kali máu nguy hiểm.',
      detail:
        'Bắt buộc xác nhận bệnh nhân có nước tiểu (≥ 0,5 mL/kg/giờ) và định lượng lại K⁺ máu ngay sau mỗi 20 mmol bù vào.',
    });
  }

  // ALERT 2 — Mandatory Magnesium Check & Replacement (AMBER/RED)
  if (isMagnesiumAlertTriggered) {
    alerts.push({
      id: 'magnesium_required',
      severity: currentK <= 2.5 || (serumMg !== null && serumMg < 0.7) ? 'critical' : 'warning',
      title: 'Bắt buộc kiểm tra & bù Magie đi kèm (ALERT 2)',
      message: `Lý do kích hoạt: ${magnesiumReasons.join('; ')}. Thiếu Magie gây mất K⁺ liên tục qua ống thận làm hạ K⁺ kháng trị.`,
      detail:
        'Phác đồ gợi ý: MgSO₄ 1–2 g pha loãng truyền TM trong 30–60 phút trước hoặc song song với KCl (KHÔNG pha chung chai với KCl; thận trọng giảm liều nếu suy thận).',
    });
  }

  // ALERT 6 — Cross-link to Hyponatremia Module (INFO)
  alerts.push({
    id: 'hyponatremia_link',
    severity: 'info',
    title: 'Lưu ý nếu bệnh nhân có Hạ Natri máu đi kèm (ALERT 6)',
    message:
      'Bù KCl làm tăng Na⁺ máu tương đương bù NaCl! Nếu bệnh nhân đồng thời hạ Na⁺ máu, bắt buộc cộng nồng độ [K⁺] pha dịch vào công thức Adrogué–Madias để tránh Na⁺ tăng vọt vượt trần ODS.',
    actionLinkHref: '#/hyponatremia',
    actionLinkLabel: 'Mở Module Hạ Natri máu',
  });

  return {
    isReady: true,
    ivAccessRequired,
    requiredCountTotal,
    missingFields: [],
    currentK,
    targetK,
    deltaK: computedDelta,
    weightKg,
    serumMg,
    phNote,
    severity: severityInfo?.severity ?? null,
    severityLabel: severityInfo?.label ?? null,
    recommendedTargetK,
    recommendIvRoute,
    isMagnesiumAlertTriggered,
    magnesiumReasons,
    rawDeficitMmol,
    effectiveDeficitMmol,
    batchCapMmol,
    defaultBatchDoseMmol,
    estimatedBatches,
    wardMaxDailyMmol,
    icuMaxDailyMinMmol,
    icuMaxDailyMaxMmol,
    totalAmpoulesKcl10,
    oralPlan,
    ivPlan,
    alerts,
  };
}

export function buildHypokalemiaSummaryText(
  form: HypokalemiaFormState,
  result: HypokalemiaCalculationResult
): string {
  if (!result.isReady || result.currentK === null || result.targetK === null) {
    return '';
  }

  const lines: string[] = [
    '=== TÓM TẮT TÍNH BÙ KALI MÁU (LÂM SÀNG) ===',
    `• K⁺ hiện tại: ${formatViNumber(result.currentK, 1)} mmol/L (${result.severityLabel ?? ''})`,
    `• K⁺ mục tiêu: ${formatViNumber(result.targetK, 1)} mmol/L (ΔK⁺ = +${formatViNumber(result.deltaK ?? 0, 1)} mmol/L) | Cân nặng: ${formatViNumber(result.weightKg ?? 0, 1)} kg`,
  ];

  if (result.rawDeficitMmol !== null && result.effectiveDeficitMmol !== null) {
    lines.push(
      `• Lượng K⁺ ước tính cần bù: ${formatViNumber(result.effectiveDeficitMmol, 0)} mmol${
        form.renalImpairment
          ? ` (đã giảm 50% từ ${formatViNumber(result.rawDeficitMmol, 0)} mmol do suy thận/thiểu niệu)`
          : ''
      }`
    );
  }

  if (result.ivPlan && form.ivAccess) {
    const accessLabel =
      form.ivAccess === 'central' ? 'TM Trung tâm (CVC/Port-a-cath)' : 'TM Ngoại biên';
    lines.push(
      `• Phương án truyền TM (${accessLabel}) — chia ${result.ivPlan.totalBatches} đợt:`,
      `  - Đợt 1: ${formatViNumber(result.ivPlan.batchDoseMmol, 0)} mmol (~${formatViNumber(result.ivPlan.ampoulesKcl10, 1)} ống KCl 10% 10 mL)`,
      `  - Pha trong: ${formatViNumber(result.ivPlan.usedDiluentMl, 0)} mL NaCl 0,9% (nồng độ ${formatViNumber(result.ivPlan.concentrationMmolPerL, 1)} mmol/L)`,
      `  - Truyền trong ${formatViNumber(result.ivPlan.usedHours, 1)} giờ → Tốc độ máy: ${formatViNumber(result.ivPlan.pumpRateMlPerH, 0)} mL/giờ (${formatViNumber(result.ivPlan.actualRateMmolPerH, 1)} mmol/giờ)`,
      `  - Theo dõi: ${result.ivPlan.recheckCheckpointLabel}`
    );
  } else if (result.oralPlan) {
    lines.push(
      `• Phương án đường uống: ~${formatViNumber(result.oralPlan.totalTablets500mg, 1)} viên KCl 500 mg (hoặc ~${formatViNumber(result.oralPlan.totalTablets600mg, 1)} viên KCl 600 mg SR)`,
      `  - Cách dùng: ${result.oralPlan.suggestedRegimen}`,
      `  - Xét nghiệm lại K⁺: ${result.oralPlan.recheckTiming}`
    );
  }

  if (result.isMagnesiumAlertTriggered) {
    lines.push(
      '• CẢNH BÁO MAGIE: Kiểm tra & bù MgSO₄ 1–2 g pha loãng truyền TM 30–60 phút (không pha chung chai với KCl).'
    );
  }

  lines.push(
    '• AN TOÀN BẮT BUỘC: CẤM tiêm TM trực tiếp KCl đậm đặc; chỉ pha trong NaCl 0,9% (tránh Glucose 5%).'
  );
  return lines.join('\n');
}
