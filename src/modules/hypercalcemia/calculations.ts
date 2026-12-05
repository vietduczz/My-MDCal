import { formatViNumber, parseClinicalNumber } from '../../utils/format';
import type {
  AlbuminUnit,
  CalciumTestType,
  CalciumUnit,
  ClinicalSymptomLevel,
  HyperCaAlert,
  HypercalcemiaCalculationResult,
  HypercalcemiaFormState,
  HypercalcemiaSeverity,
  HyperCaMissingField,
  ZoledronicDoseRecommendation,
} from './types';

/**
 * Formula 1: 1 mmol/L = 4.0 mg/dL
 */
export function toCalciumMmol(value: number, unit: CalciumUnit): number {
  return unit === 'mmol/L' ? value : value / 4.0;
}

export function toCalciumMgDl(valueMmol: number): number {
  return valueMmol * 4.0;
}

export function toAlbuminGL(value: number, unit: AlbuminUnit): number {
  return unit === 'g/L' ? value : value * 10;
}

/**
 * Formula 2: Corrected Total Calcium (mmol/L)
 * Ca_corr (mmol/L) = Ca_meas (mmol/L) + 0.02 * (40 - Albumin_gL)
 * (Mathematically equivalent to Ca_mg + 0.8 * (4.0 - Albumin_gdL))
 */
export function calculateCorrectedCalciumMmol(
  measuredCaMmol: number,
  albuminGL: number
): { correctedMmol: number; deltaMmol: number } {
  const deltaMmol = Math.round(0.02 * (40 - albuminGL) * 1000) / 1000;
  const correctedMmol = Math.round((measuredCaMmol + deltaMmol) * 100) / 100;
  return { correctedMmol, deltaMmol };
}

/**
 * Formula 4: Zoledronic Acid Dose Adjustment Table by CrCl (mL/min)
 */
export function getZoledronicRecommendation(
  crCl: number
): ZoledronicDoseRecommendation {
  if (crCl < 30) {
    return {
      isContraindicated: true,
      crClBandLabel: '< 30 mL/phút',
      doseMg: null,
      infusionDuration: null,
      actionNote:
        'CHỐNG CHỈ ĐỊNH Zoledronic acid (nguy cơ hoại tử ống thận cấp) → Tự động chuyển khuyến nghị sang Denosumab 120 mg SC.',
    };
  }
  if (crCl < 40) {
    return {
      isContraindicated: false,
      crClBandLabel: '30 – 39 mL/phút',
      doseMg: 3.0,
      infusionDuration: '30–60 phút',
      actionNote: 'Giảm liều còn 3,0 mg + kéo dài truyền 30–60 phút + theo dõi Creatinine sát.',
    };
  }
  if (crCl < 50) {
    return {
      isContraindicated: false,
      crClBandLabel: '40 – 49 mL/phút',
      doseMg: 3.3,
      infusionDuration: '30–60 phút',
      actionNote: 'Giảm liều còn 3,3 mg + kéo dài thời gian truyền 30–60 phút.',
    };
  }
  if (crCl <= 60) {
    return {
      isContraindicated: false,
      crClBandLabel: '50 – 60 mL/phút',
      doseMg: 3.5,
      infusionDuration: '30–60 phút',
      actionNote: 'Giảm liều còn 3,5 mg + kéo dài thời gian truyền 30–60 phút.',
    };
  }
  return {
    isContraindicated: false,
    crClBandLabel: '> 60 mL/phút',
    doseMg: 4.0,
    infusionDuration: '15–30 phút',
    actionNote: 'Dùng liều chuẩn 4,0 mg pha trong 50–100 mL NaCl 0,9% hoặc D5W.',
  };
}

export function classifyHypercalcemia(
  effectiveCaMmol: number,
  calciumType: CalciumTestType,
  symptomLevel: ClinicalSymptomLevel | null
): { severity: HypercalcemiaSeverity; label: string } {
  if (calciumType === 'ionized') {
    if (effectiveCaMmol <= 1.3) {
      return { severity: 'normal', label: 'Ca²⁺ ion hóa bình thường (≤ 1,30 mmol/L)' };
    }
    if (symptomLevel === 'severe' || effectiveCaMmol >= 1.76) {
      return {
        severity: 'severe',
        label: 'Tăng Ca²⁺ ion hóa NẶNG — Cấp cứu (≥ 1,76 mmol/L hoặc triệu chứng nặng)',
      };
    }
    if (symptomLevel === 'moderate' || effectiveCaMmol >= 1.51) {
      return {
        severity: 'moderate',
        label: 'Tăng Ca²⁺ ion hóa trung bình (1,51–1,75 mmol/L)',
      };
    }
    return {
      severity: 'mild',
      label: 'Tăng Ca²⁺ ion hóa nhẹ (1,31–1,50 mmol/L)',
    };
  }

  // Total corrected calcium (mmol/L)
  if (effectiveCaMmol < 2.6) {
    return {
      severity: 'normal',
      label: 'Không tăng Calci máu (< 2,60 mmol/L / < 10,5 mg/dL)',
    };
  }
  if (symptomLevel === 'severe' || effectiveCaMmol >= 3.5) {
    return {
      severity: 'severe',
      label:
        effectiveCaMmol > 4.0
          ? 'Tăng Calci NẶNG — ĐE DỌA TÍNH MẠNG (> 4,0 mmol/L BYT)'
          : 'Tăng Calci NẶNG — Cấp cứu (≥ 3,50 mmol/L hoặc triệu chứng nặng)',
    };
  }
  if (symptomLevel === 'moderate' || effectiveCaMmol >= 3.0) {
    return {
      severity: 'moderate',
      label: 'Tăng Calci TRUNG BÌNH (3,00–3,49 mmol/L — mốc BYT điều trị tích cực)',
    };
  }
  return {
    severity: 'mild',
    label: 'Tăng Calci NHẸ (2,60–2,99 mmol/L)',
  };
}

export function calculateHypercalcemia(
  form: HypercalcemiaFormState
): HypercalcemiaCalculationResult {
  const missingFields: HyperCaMissingField[] = [];
  const needsAlbumin = form.calciumType === 'total';
  const requiredCountTotal = needsAlbumin ? 5 : 4;

  const parsedCa = parseClinicalNumber(form.calciumInput);
  const measuredCaMmol =
    parsedCa !== null && parsedCa > 0
      ? Math.round(toCalciumMmol(parsedCa, form.calciumUnit) * 100) / 100
      : null;

  const caMin = form.calciumType === 'ionized' ? 0.5 : 1.0;
  const caMax = form.calciumType === 'ionized' ? 4.5 : 10.0;
  if (measuredCaMmol === null || measuredCaMmol < caMin || measuredCaMmol > caMax) {
    missingFields.push({
      fieldKey: 'calciumInput',
      label:
        form.calciumType === 'total'
          ? 'Ca²⁺ toàn phần máu'
          : 'Ca²⁺ ion hóa máu',
      reason: form.calciumInput.trim()
        ? form.calciumType === 'ionized'
          ? 'Giá trị hợp lệ: 0,5–4,5 mmol/L (2–18 mg/dL)'
          : 'Giá trị hợp lệ: 1,0–10,0 mmol/L (4–40 mg/dL)'
        : undefined,
    });
  }

  const parsedAlbumin = parseClinicalNumber(form.albuminInput);
  const albuminGL =
    parsedAlbumin !== null && parsedAlbumin > 0
      ? Math.round(toAlbuminGL(parsedAlbumin, form.albuminUnit) * 10) / 10
      : null;

  if (needsAlbumin && (albuminGL === null || albuminGL < 5 || albuminGL > 70)) {
    missingFields.push({
      fieldKey: 'albuminInput',
      label: 'Albumin máu (bắt buộc để hiệu chỉnh Ca²⁺ toàn phần)',
      reason: form.albuminInput.trim()
        ? form.albuminUnit === 'g/L'
          ? 'Giá trị hợp lệ: 5–70 g/L'
          : 'Giá trị hợp lệ: 0,5–7,0 g/dL'
        : undefined,
    });
  }

  const crCl = parseClinicalNumber(form.crClInput);
  if (crCl === null || crCl < 0 || crCl > 250) {
    missingFields.push({
      fieldKey: 'crClInput',
      label: 'Chức năng thận eGFR / CrCl (mL/phút)',
      reason: form.crClInput.trim() ? 'Nhập giá trị 0–250 mL/phút' : undefined,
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

  if (!form.symptomLevel) {
    missingFields.push({
      fieldKey: 'symptomLevel',
      label: 'Mức độ triệu chứng lâm sàng / ECG',
    });
  }

  // Compute effective calcium as soon as Ca (+ Albumin if total) is entered
  let effectiveCaMmol: number | null = null;
  let albuminCorrectionDeltaMmol: number | null = null;
  if (measuredCaMmol !== null) {
    if (form.calciumType === 'ionized') {
      effectiveCaMmol = measuredCaMmol;
    } else if (albuminGL !== null) {
      const corr = calculateCorrectedCalciumMmol(measuredCaMmol, albuminGL);
      effectiveCaMmol = corr.correctedMmol;
      albuminCorrectionDeltaMmol = corr.deltaMmol;
    }
  }

  const measuredCaMgDl =
    measuredCaMmol !== null ? Math.round(toCalciumMgDl(measuredCaMmol) * 10) / 10 : null;
  const effectiveCaMgDl =
    effectiveCaMmol !== null ? Math.round(toCalciumMgDl(effectiveCaMmol) * 10) / 10 : null;

  const severityInfo =
    effectiveCaMmol !== null
      ? classifyHypercalcemia(effectiveCaMmol, form.calciumType, form.symptomLevel)
      : null;

  if (
    missingFields.length > 0 ||
    effectiveCaMmol === null ||
    crCl === null ||
    weightKg === null ||
    !form.symptomLevel
  ) {
    return {
      isReady: false,
      requiredCountTotal,
      missingFields,
      measuredCaMmol,
      measuredCaMgDl,
      albuminGL,
      effectiveCaMmol,
      effectiveCaMgDl,
      albuminCorrectionDeltaMmol,
      crCl,
      weightKg,
      severity: severityInfo?.severity ?? null,
      severityLabel: severityInfo?.label ?? null,
      isLifeThreateningByt: false,
      needsIvHydration: false,
      hydrationRegimenTitle: null,
      hydrationRegimenDetail: null,
      calcitoninIndicated: false,
      calcitoninDoseMinIu: null,
      calcitoninDoseMaxIu: null,
      antiResorptiveIndicated: false,
      preferredAntiResorptive: null,
      zoledronicPlan: null,
      pamidronateMinMg: null,
      pamidronateMaxMg: null,
      glucocorticoidIndicated: false,
      dialysisIndicated: false,
      alerts: [],
    };
  }

  const severity = severityInfo!.severity;
  const isHypercalcemic = severity !== 'normal';
  const isLifeThreateningByt =
    (form.calciumType === 'total' && effectiveCaMmol > 4.0) ||
    (form.calciumType === 'ionized' && effectiveCaMmol > 2.0);

  // Step 1: IV Hydration
  const needsIvHydration =
    severity === 'moderate' ||
    severity === 'severe' ||
    (severity === 'mild' && form.symptomLevel !== 'none_or_mild');

  const cautionFluidOverload = form.heartFailureOrOverload || crCl < 30;
  const hydrationRegimenTitle = !isHypercalcemic
    ? 'Không có chỉ định bù dịch hạ Calci'
    : !needsIvHydration
      ? 'Bù dịch đường uống & điều trị bệnh nền'
      : cautionFluidOverload
        ? 'NaCl 0,9% thận trọng theo huyết động / bilan dịch + Furosemide 20–40 mg TM nếu quá tải dịch'
        : 'NaCl 0,9%: Bolus 1–2 L → duy trì 200–300 mL/giờ (mục tiêu nước tiểu 100–150 mL/giờ)';

  const hydrationRegimenDetail = !isHypercalcemic
    ? 'Nồng độ Calci hiệu chỉnh hiện chưa vượt ngưỡng chẩn đoán tăng Calci máu.'
    : !needsIvHydration
      ? 'Tăng Calci nhẹ không triệu chứng: tăng cường uống nước, ngừng thuốc gây tăng Calci và tìm nguyên nhân nền.'
      : cautionFluidOverload
        ? 'Giảm tốc độ truyền NaCl 0,9% theo áp lực tĩnh mạch trung tâm / ran phổi / bilan dịch. Chỉ phối hợp Furosemide 20–40 mg TM khi thực sự có dấu hiệu quá tải thể tích.'
        : 'Có thể tăng tối đa 500 mL/giờ nếu mất nước nặng và tim–thận tốt (giúp hạ Ca²⁺ ~0,5 mmol/L trong vài giờ đầu). Theo BYT, cân nhắc bổ sung KCl 0,5 g và MgSO₄ 1 g mỗi lít nếu hạ K⁺ / Mg²⁺.';

  // Step 2: Calcitonin bridging (Severe >= 3.5 or severe symptoms)
  const calcitoninIndicated = severity === 'severe';
  const calcitoninDoseMinIu = Math.round(weightKg * 4);
  const calcitoninDoseMaxIu = Math.round(weightKg * 8);

  // Step 3: Anti-resorptive foundation (Moderate & Severe)
  const antiResorptiveIndicated = severity === 'moderate' || severity === 'severe';
  const zoledronicPlan = getZoledronicRecommendation(crCl);
  const mustUseDenosumab =
    zoledronicPlan.isContraindicated || form.bisphosphonateRefractory;
  const preferredAntiResorptive = !antiResorptiveIndicated
    ? null
    : mustUseDenosumab
      ? 'denosumab'
      : 'zoledronic_or_denosumab';

  const pamidronateMinMg = Math.min(90, Math.round(weightKg * 1.0 * 10) / 10);
  const pamidronateMaxMg = Math.min(90, Math.round(weightKg * 1.5 * 10) / 10);

  // Step 4: Glucocorticoid & Emergency Dialysis
  const glucocorticoidIndicated = isHypercalcemic && form.steroidResponsiveCause;
  const dialysisIndicated =
    isHypercalcemic &&
    (form.anuriaOrRefractoryRenal ||
      (form.calciumType === 'total' && effectiveCaMmol >= 4.5));

  // Build Mandatory Alerts (ALERT 1-6)
  const alerts: HyperCaAlert[] = [];

  if (!isHypercalcemic) {
    alerts.push({
      id: 'not_hypercalcemic',
      severity: 'info',
      title: 'Nồng độ Calci hiện tại chưa vượt ngưỡng Tăng Calci máu',
      message:
        form.calciumType === 'total'
          ? `Ca²⁺ hiệu chỉnh = ${formatViNumber(effectiveCaMmol, 2)} mmol/L (${formatViNumber(effectiveCaMgDl ?? 0, 1)} mg/dL) < 2,60 mmol/L.`
          : `Ca²⁺ ion hóa = ${formatViNumber(effectiveCaMmol, 2)} mmol/L ≤ 1,30 mmol/L.`,
    });
  }

  // ALERT 1 — Digoxin ABSOLUTELY CONTRAINDICATED (RED)
  if (form.onDigoxin && isHypercalcemic) {
    alerts.push({
      id: 'digoxin_contraindicated',
      severity: 'critical',
      title: 'CHỐNG CHỈ ĐỊNH TUYỆT ĐỐI DIGOXIN (ALERT 1)',
      message:
        'Tuyệt đối KHÔNG dùng Digoxin khi đang tăng Calci máu vì nguy cơ gây loạn nhịp nguy hiểm và NGỪNG TIM ĐỘT NGỘT (BYT).',
      detail: 'Ngừng ngay Digoxin và mắc Monitor ECG theo dõi liên tục.',
    });
  }

  // Life-threatening BYT threshold (> 4.0-5.0 mmol/L)
  if (isLifeThreateningByt) {
    alerts.push({
      id: 'life_threatening_calcium',
      severity: 'critical',
      title: 'TĂNG CALCI MÁU ĐE DỌA TÍNH MẠNG (> 4,0 mmol/L)',
      message:
        effectiveCaMmol > 7.5
          ? 'Mức Ca²⁺ > 7,5 mmol/L có nguy cơ NGỪNG TIM CỰC CAO — hồi sức tích cực và hội chẩn lọc máu cấp cứu ngay lập tức!'
          : 'Mức Ca²⁺ > 4,0–5,0 mmol/L đe dọa tính mạng — cần bù dịch TM tích cực + Calcitonin ngay + thuốc chống hủy xương + sẵn sàng lọc máu cấp cứu nếu đáp ứng kém.',
    });
  }

  // ALERT 2 — Zoledronic acid contraindicated if CrCl < 30 (RED)
  if (antiResorptiveIndicated && zoledronicPlan.isContraindicated) {
    alerts.push({
      id: 'zoledronic_contraindicated_ckd',
      severity: 'critical',
      title: 'CHỐNG CHỈ ĐỊNH ZOLEDRONIC ACID KHI CrCl < 30 mL/phút (ALERT 2)',
      message: `eGFR / CrCl = ${formatViNumber(crCl, 0)} mL/phút (< 30) → Đã KHÓA đề xuất Zoledronic acid (nguy cơ hoại tử ống thận cấp) và tự động chuyển khuyến nghị sang Denosumab 120 mg tiêm dưới da (SC).`,
      detail:
        'Denosumab không cần chỉnh liều theo chức năng thận, nhưng cần theo dõi sát nguy cơ hạ Calci máu nặng kéo dài ở bệnh nhân suy thận.',
    });
  }

  // ALERT 3 — No Routine Furosemide (RED)
  if (needsIvHydration) {
    alerts.push({
      id: 'no_routine_furosemide',
      severity: 'critical',
      title: 'KHÔNG DÙNG FUROSEMIDE THƯỜNG QUY (ALERT 3)',
      message:
        'Endocrine Society 2022/2023 & Cells 2024 khuyến cáo TRÁNH dùng Furosemide để "ép thải Calci" ở bệnh nhân còn thiếu dịch vì làm nặng thêm mất nước, suy thận và hạ K⁺ / Mg²⁺.',
      detail:
        'Chỉ định Furosemide 20–40 mg TM GIỚI HẠN CHẶT cho ca có dấu hiệu quá tải dịch / suy tim / suy thận trong quá trình truyền NaCl 0,9%.',
    });
  }

  // ALERT 4 — Calcitonin Tachyphylaxis (AMBER)
  if (calcitoninIndicated) {
    alerts.push({
      id: 'calcitonin_tachyphylaxis',
      severity: 'warning',
      title: 'QUEN THUỐC NHANH VỚI CALCITONIN — NGỪNG SAU 48–72 GIỜ (ALERT 4)',
      message:
        'Calcitonin hạ Calci nhanh trong 2–6 giờ nhưng mất tác dụng sau 48–72 giờ do hiện tượng quen thuốc nhanh (tachyphylaxis).',
      detail:
        'Chỉ dùng Calcitonin để bắc cầu cấp cứu và BẮT BUỘC khởi trị đồng thời thuốc chống hủy xương nền tảng (Zoledronic acid hoặc Denosumab) trong 48 giờ đầu.',
    });
  }

  // ALERT 5 — Severe Hypocalcemia & ONJ (AMBER)
  if (antiResorptiveIndicated) {
    alerts.push({
      id: 'hypocalcemia_and_onj',
      severity: 'warning',
      title: 'THEO DÕI HẠ CALCI MÁU NẶNG & HOẠI TỬ XƯƠNG HÀM — ONJ (ALERT 5)',
      message:
        mustUseDenosumab
          ? 'Denosumab có nguy cơ cao gây HẠ CALCI MÁU NẶNG KÉO DÀI (đặc biệt trên nền suy thận CKD hoặc thiếu Vitamin D).'
          : 'Theo dõi sát Ca²⁺, Phospho, Mg²⁺ và Creatinine sau truyền Bisphosphonate / tiêm Denosumab.',
      detail:
        'Bổ sung Vitamin D / Calci kịp thời khi hết tăng Calci và có dấu hiệu tụt sâu; đánh giá vệ sinh & bệnh lý răng miệng để phòng hoại tử xương hàm (ONJ).',
    });
  }

  // ALERT 6 — Stop Offending Drugs & Treat Underlying Cancer (BLUE — Always shown)
  alerts.push({
    id: 'stop_offending_drugs',
    severity: 'info',
    title: 'Checklist ngừng thuốc gây tăng Calci & Điều trị bệnh nền (ALERT 6)',
    message:
      'Ngừng ngay: chế phẩm Calci, Vitamin D, lợi tiểu Thiazide, Lithium; tránh bất động kéo dài; tránh thuốc lỗi thời/độc tính cao (Gallium nitrate, EDTA).',
    detail:
      'Kiểm soát bệnh ung thư nền là biện pháp duy nhất ngăn tăng Calci máu tái phát lâu dài. Ở bệnh nhân Đa u tủy xương, ưu tiên đối chiếu Ca²⁺ ion hóa (tránh tăng Ca²⁺ toàn phần giả do paraprotein).',
  });

  return {
    isReady: true,
    requiredCountTotal,
    missingFields: [],
    measuredCaMmol,
    measuredCaMgDl,
    albuminGL,
    effectiveCaMmol,
    effectiveCaMgDl,
    albuminCorrectionDeltaMmol,
    crCl,
    weightKg,
    severity,
    severityLabel: severityInfo!.label,
    isLifeThreateningByt,
    needsIvHydration,
    hydrationRegimenTitle,
    hydrationRegimenDetail,
    calcitoninIndicated,
    calcitoninDoseMinIu,
    calcitoninDoseMaxIu,
    antiResorptiveIndicated,
    preferredAntiResorptive,
    zoledronicPlan,
    pamidronateMinMg,
    pamidronateMaxMg,
    glucocorticoidIndicated,
    dialysisIndicated,
    alerts,
  };
}

export function buildHypercalcemiaSummaryText(
  form: HypercalcemiaFormState,
  result: HypercalcemiaCalculationResult
): string {
  if (!result.isReady || result.effectiveCaMmol === null) return '';

  const lines: string[] = [
    '=== Y LỆNH XỬ TRÍ TĂNG CALCI MÁU (LÂM SÀNG) ===',
    form.calciumType === 'total'
      ? `• Ca²⁺ đo: ${formatViNumber(result.measuredCaMmol ?? 0, 2)} mmol/L | Albumin: ${formatViNumber(result.albuminGL ?? 0, 1)} g/L → Ca²⁺ hiệu chỉnh: ${formatViNumber(result.effectiveCaMmol, 2)} mmol/L (${formatViNumber(result.effectiveCaMgDl ?? 0, 1)} mg/dL)`
      : `• Ca²⁺ ion hóa: ${formatViNumber(result.effectiveCaMmol, 2)} mmol/L (${formatViNumber(result.effectiveCaMgDl ?? 0, 1)} mg/dL)`,
    `• Phân độ: ${result.severityLabel ?? ''} | CrCl: ${formatViNumber(result.crCl ?? 0, 0)} mL/phút | Cân nặng: ${formatViNumber(result.weightKg ?? 0, 1)} kg`,
    '',
    `1. BÙ DỊCH: ${result.hydrationRegimenTitle}`,
  ];

  if (result.calcitoninIndicated && result.calcitoninDoseMinIu && result.calcitoninDoseMaxIu) {
    lines.push(
      `2. BẮC CẦU NHANH (CALCITONIN): ${result.calcitoninDoseMinIu}–${result.calcitoninDoseMaxIu} IU (4–8 IU/kg) SC/IM mỗi 6–12h — NGỪNG sau tối đa 48–72h.`
    );
  }

  if (result.antiResorptiveIndicated) {
    if (result.preferredAntiResorptive === 'denosumab') {
      lines.push(
        `3. CHỐNG HỦY XƯƠNG: Denosumab 120 mg SC (ngày 1, 8, 15, 29, sau đó mỗi 4 tuần) — ${
          result.zoledronicPlan?.isContraindicated
            ? 'Zoledronic acid CHỐNG CHỈ ĐỊNH vì CrCl < 30 mL/phút'
            : 'ưu tiên do kháng trị/tái phát sau Bisphosphonate'
        }.`
      );
    } else if (result.zoledronicPlan?.doseMg) {
      lines.push(
        `3. CHỐNG HỦY XƯƠNG: Zoledronic acid ${formatViNumber(result.zoledronicPlan.doseMg, 1)} mg pha 50–100 mL NaCl 0,9%/D5W truyền TM ${result.zoledronicPlan.infusionDuration} (hoặc Denosumab 120 mg SC). Thay thế: Pamidronate ${formatViNumber(result.pamidronateMinMg ?? 60, 0)}–${formatViNumber(result.pamidronateMaxMg ?? 90, 0)} mg truyền 2–4h.`
      );
    }
  }

  if (result.glucocorticoidIndicated) {
    lines.push(
      '4. GLUCOCORTICOID: Hydrocortisone 200–300 mg/ngày TM × 3–5 ngày (hoặc Methylprednisolone 40–80 mg/ngày), sau đó Prednisone 20–40 mg/ngày (ngừng nếu không đáp ứng sau 10 ngày).'
    );
  }

  if (result.dialysisIndicated) {
    lines.push(
      '• LỌC MÁU CẤP CỨU: Chỉ định lọc máu dịch lọc không/ít Calci do vô niệu/suy thận nặng không đáp ứng nội khoa hoặc tăng Calci đe dọa tính mạng.'
    );
  }

  if (form.onDigoxin) {
    lines.push(
      '• [CẢNH BÁO ĐỎ]: CHỐNG CHỈ ĐỊNH TUYỆT ĐỐI DIGOXIN khi đang tăng Calci máu (nguy cơ ngừng tim đột ngột)!'
    );
  }

  lines.push(
    '• AN TOÀN: Không dùng Furosemide thường quy; ngừng ngay Calci, Vitamin D, Thiazide, Lithium; theo dõi Ca²⁺, Phospho, Mg²⁺, Creatinine.'
  );
  return lines.join('\n');
}
