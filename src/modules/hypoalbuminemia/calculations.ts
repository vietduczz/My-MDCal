import { formatViNumber, parseClinicalNumber } from '../../utils/format';
import type {
  AlbuminBottleBreakdown,
  AlbuminInputUnit,
  AlbuminVerdict,
  HypoAlbAlert,
  HypoalbuminemiaCalculationResult,
  HypoalbuminemiaFormState,
  HypoalbuminemiaSeverity,
  HypoAlbMissingField,
} from './types';

export function toAlbuminGL(value: number, unit: AlbuminInputUnit): number {
  return unit === 'g/L' ? value : value * 10;
}

export function classifyHypoalbuminemia(
  albuminGL: number
): { severity: HypoalbuminemiaSeverity; label: string } {
  if (albuminGL >= 35) {
    return { severity: 'normal', label: 'Bình thường (35–50 g/L)' };
  }
  if (albuminGL >= 30) {
    return { severity: 'mild', label: 'Hạ Albumin NHẸ (30–34,9 g/L)' };
  }
  if (albuminGL >= 25) {
    return { severity: 'moderate', label: 'Hạ Albumin TRUNG BÌNH (25–29,9 g/L)' };
  }
  if (albuminGL >= 20) {
    return { severity: 'severe', label: 'Hạ Albumin NẶNG (20–24,9 g/L)' };
  }
  return {
    severity: 'very_severe',
    label: 'Hạ Albumin RẤT NẶNG (< 20 g/L — nguy cơ phù toàn thân / kháng lợi tiểu)',
  };
}

/**
 * Formula 2 (VN Clinical Pharmacy Reference — target 25 g/L):
 * Total (g) = ((25 - Albumin_gL) * Weight_kg * 0.8) / 10
 */
export function calculateReferenceAlbuminDeficitG(
  albuminGL: number,
  weightKg: number
): number {
  if (albuminGL >= 25) return 0;
  return Math.round((((25 - albuminGL) * weightKg * 0.8) / 10) * 10) / 10;
}

function formatVialRange(minG: number, maxG: number, gramsPerVial: number): string {
  const minVials = Math.round((minG / gramsPerVial) * 10) / 10;
  const maxVials = Math.round((maxG / gramsPerVial) * 10) / 10;
  if (Math.abs(minVials - maxVials) < 0.05) {
    return `~${formatViNumber(minVials, 1)} chai`;
  }
  return `${formatViNumber(minVials, 1)}–${formatViNumber(maxVials, 1)} chai`;
}

function buildBottleBreakdown(
  doseLabel: string,
  minG: number,
  maxG: number,
  include5Pct = false
): AlbuminBottleBreakdown {
  return {
    doseLabel,
    vials20Pct50mL: formatVialRange(minG, maxG, 10),
    vials20Pct100mL: formatVialRange(minG, maxG, 20),
    vials25Pct50mL: formatVialRange(minG, maxG, 12.5),
    vials5Pct250mL: include5Pct ? formatVialRange(minG, maxG, 12.5) : undefined,
  };
}

export function calculateHypoalbuminemia(
  form: HypoalbuminemiaFormState
): HypoalbuminemiaCalculationResult {
  const missingFields: HypoAlbMissingField[] = [];
  const needsAscitesVol = form.clinicalContext === 'cirrhosis_paracentesis';
  const requiredCountTotal = needsAscitesVol ? 4 : 3;

  const parsedAlb = parseClinicalNumber(form.albuminInput);
  const albuminGL =
    parsedAlb !== null && parsedAlb > 0
      ? Math.round(toAlbuminGL(parsedAlb, form.albuminUnit) * 10) / 10
      : null;

  if (albuminGL === null || albuminGL < 5 || albuminGL > 70) {
    missingFields.push({
      fieldKey: 'albuminInput',
      label: 'Albumin máu hiện tại',
      reason: form.albuminInput.trim()
        ? form.albuminUnit === 'g/L'
          ? 'Giá trị hợp lệ: 5–70 g/L'
          : 'Giá trị hợp lệ: 0,5–7,0 g/dL'
        : undefined,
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

  if (!form.clinicalContext) {
    missingFields.push({
      fieldKey: 'clinicalContext',
      label: 'Bối cảnh lâm sàng chính (1 trong 7 nhóm)',
    });
  }

  const ascitesVolumeL = parseClinicalNumber(form.ascitesVolumeL);
  if (
    needsAscitesVol &&
    (ascitesVolumeL === null || ascitesVolumeL <= 0 || ascitesVolumeL > 25)
  ) {
    missingFields.push({
      fieldKey: 'ascitesVolumeL',
      label: 'Thể tích dịch báng tháo ra (L)',
      reason: form.ascitesVolumeL.trim() ? 'Nhập thể tích hợp lệ (0,5–25 L)' : undefined,
    });
  }

  const albuminGdL =
    albuminGL !== null ? Math.round((albuminGL / 10) * 100) / 100 : null;
  const severityInfo =
    albuminGL !== null ? classifyHypoalbuminemia(albuminGL) : null;
  const maxDailyDoseG = weightKg !== null ? Math.round(weightKg * 2) : null;
  const nutritionProteinMinG =
    weightKg !== null ? Math.round(weightKg * 1.2) : null;
  const nutritionProteinMaxG =
    weightKg !== null ? Math.round(weightKg * 1.5) : null;
  const nutritionKcalMin = weightKg !== null ? Math.round(weightKg * 25) : null;
  const nutritionKcalMax = weightKg !== null ? Math.round(weightKg * 30) : null;

  if (
    missingFields.length > 0 ||
    albuminGL === null ||
    weightKg === null ||
    !form.clinicalContext
  ) {
    return {
      isReady: false,
      requiredCountTotal,
      missingFields,
      albuminGL,
      albuminGdL,
      weightKg,
      ascitesVolumeL,
      severity: severityInfo?.severity ?? null,
      severityLabel: severityInfo?.label ?? null,
      verdict: null,
      verdictLabel: null,
      preferredPreparation: null,
      regimenTitle: null,
      regimenDetail: null,
      safeInfusionRateText: null,
      primaryDoseMinG: null,
      primaryDoseMaxG: null,
      secondaryScheduleText: null,
      treatmentPlanSteps: [],
      bottleBreakdown: null,
      referenceDeficitG: null,
      referenceDeficitVials20Pct50mL: null,
      referenceDeficitVials20Pct100mL: null,
      maxDailyDoseG,
      exceedsDailyMaxCap: false,
      nutritionProteinMinG,
      nutritionProteinMaxG,
      nutritionKcalMin,
      nutritionKcalMax,
      alerts: [],
    };
  }

  // Formula 2: Reference deficit (target 25 g/L)
  const referenceDeficitG = calculateReferenceAlbuminDeficitG(albuminGL, weightKg);
  const referenceDeficitVials20Pct50mL =
    referenceDeficitG > 0 ? Math.max(1, Math.round(referenceDeficitG / 10)) : 0;
  const referenceDeficitVials20Pct100mL =
    referenceDeficitG > 0 ? Math.max(1, Math.round((referenceDeficitG / 20) * 2) / 2) : 0;

  let verdict: AlbuminVerdict;
  let verdictLabel: string;
  let preferredPreparation: string | null = null;
  let regimenTitle: string;
  let regimenDetail: string;
  let safeInfusionRateText: string | null = null;
  let primaryDoseMinG: number | null = null;
  let primaryDoseMaxG: number | null = null;
  let secondaryScheduleText: string | null = null;
  const treatmentPlanSteps: string[] = [];
  let bottleBreakdown: AlbuminBottleBreakdown | null = null;
  let usesHyperoncotic = false;

  const isOverloadRisk = form.heartFailureOrOverload;

  switch (form.clinicalContext) {
    case 'cirrhosis_paracentesis': {
      const vol = ascitesVolumeL!;
      if (vol <= 5) {
        verdict = 'not_recommended';
        verdictLabel = 'KHÔNG BẮT BUỘC TRUYỀN THƯỜNG QUY (Tháo ≤ 5 L)';
        regimenTitle = 'Chọc tháo dịch báng ≤ 5 L không có chỉ định bù Albumin thường quy';
        regimenDetail =
          'Chỉ định phòng rối loạn tuần hoàn sau chọc dịch (PICD) áp dụng khi tháo lượng lớn > 5 L. Với ≤ 5 L, chỉ cân nhắc truyền Albumin nếu bệnh nhân có tụt huyết áp hoặc suy thận cấp đi kèm.';
      } else {
        verdict = 'indicated';
        verdictLabel = 'CÓ CHỈ ĐỊNH TRUYỀN ALBUMIN (Phòng PICD)';
        preferredPreparation = 'Albumin 20% hoặc 25%';
        usesHyperoncotic = true;
        primaryDoseMinG = Math.round(vol * 6);
        primaryDoseMaxG = Math.round(vol * 8);
        regimenTitle = `${primaryDoseMinG} – ${primaryDoseMaxG} g Albumin (6–8 g / mỗi lít dịch báng tháo ra)`;
        regimenDetail = `Tháo ${formatViNumber(vol, 1)} L dịch báng → Truyền cuối thủ thuật hoặc ngay sau chọc tháo để phòng rối loạn tuần hoàn sau chọc dịch (PICD) và suy thận cấp.`;
        bottleBreakdown = buildBottleBreakdown(
          `${primaryDoseMinG}–${primaryDoseMaxG} g`,
          primaryDoseMinG,
          primaryDoseMaxG
        );
        safeInfusionRateText = isOverloadRisk
          ? 'Nguy cơ quá tải/suy tim → Truyền chậm ≤ 1 mL/phút (2–4 giờ / chai 100 mL), theo dõi SpO₂ & ran phổi.'
          : '1–2 mL/phút (60–120 mL/giờ: chai 20% 50 mL trong 30–60 phút; chai 100 mL trong 1–2 giờ; ưu tiên chậm 2–4 giờ nếu Albumin 25% hoặc người cao tuổi).';
      }
      break;
    }

    case 'cirrhosis_sbp': {
      verdict = 'indicated';
      verdictLabel = 'CÓ CHỈ ĐỊNH TRUYỀN ALBUMIN (SBP — Giảm suy thận & tử vong)';
      preferredPreparation = 'Albumin 20% hoặc 25%';
      usesHyperoncotic = true;
      const day1G = Math.min(100, Math.round(weightKg * 1.5));
      const day3G = Math.min(100, Math.round(weightKg * 1.0));
      primaryDoseMinG = day1G;
      primaryDoseMaxG = day1G;
      regimenTitle = `Ngày 1: ${day1G} g (1,5 g/kg, tối đa 100 g) truyền trong 6 giờ đầu`;
      regimenDetail =
        'Truyền sớm cùng kháng sinh điều trị SBP để giảm nguy cơ suy thận cấp (HRS) và giảm tỷ lệ tử vong rõ rệt (AASLD / EASL).';
      secondaryScheduleText = `Ngày 3: ${day3G} g (1,0 g/kg, tối đa 100 g) — quy đổi ${formatVialRange(day3G, day3G, 20)} Albumin 20% 100 mL (${formatVialRange(day3G, day3G, 10)} chai 50 mL).`;
      bottleBreakdown = buildBottleBreakdown(`Ngày 1 (${day1G} g)`, day1G, day1G);
      safeInfusionRateText = isOverloadRisk
        ? 'Nguy cơ quá tải/suy tim → Truyền rất chậm ≤ 1 mL/phút (2–4 giờ / chai), chia nhỏ và theo dõi sát SpO₂, mạch, ran đáy phổi.'
        : '1–2 mL/phút (60–120 mL/giờ), hoàn tất liều Ngày 1 trong vòng 6 giờ đầu; chậm hơn nếu người già hoặc bệnh tim mạch.';
      break;
    }

    case 'cirrhosis_hrs': {
      verdict = 'indicated';
      verdictLabel = 'CÓ CHỈ ĐỊNH TRUYỀN ALBUMIN (HRS-AKI — Phối hợp thuốc co mạch)';
      preferredPreparation = 'Albumin 20% hoặc 25%';
      usesHyperoncotic = true;
      const loadingG = Math.min(100, Math.round(weightKg * 1.0));
      primaryDoseMinG = loadingG;
      primaryDoseMaxG = loadingG;
      regimenTitle = `Ngày 1–2: ${loadingG} g/ngày (1,0 g/kg/ngày, tối đa 100 g/ngày)`;
      regimenDetail =
        'Bắt buộc phối hợp thuốc co mạch (Terlipressin hoặc Noradrenaline) và đánh giá đáp ứng Creatinine hàng ngày.';
      secondaryScheduleText =
        'Duy trì: 20 – 40 g/ngày (1–2 chai Albumin 20% 100 mL/ngày) cùng thuốc co mạch, tối đa 14 ngày.';
      bottleBreakdown = buildBottleBreakdown(
        `Ngày 1–2 (${loadingG} g/ngày)`,
        loadingG,
        loadingG
      );
      safeInfusionRateText = isOverloadRisk
        ? 'Nguy cơ quá tải/suy tim → Truyền chậm ≤ 1 mL/phút (2–4 giờ / chai) — cảnh giác cao phù phổi cấp khi phối hợp Terlipressin!'
        : '1–2 mL/phút (60–120 mL/giờ), chia chậm trong ngày để tránh quá tải tuần hoàn khi dùng kèm thuốc co mạch.';
      break;
    }

    case 'septic_shock': {
      verdict = 'consider';
      verdictLabel = 'CÂN NHẮC BỔ SUNG (Không dùng làm dịch hồi sức hàng 1)';
      preferredPreparation = isOverloadRisk
        ? 'Albumin 20% (nếu cần hạn chế dịch) hoặc Albumin 5% thận trọng'
        : 'Albumin 5% (hoặc 20% nếu hạn chế dịch)';
      usesHyperoncotic = isOverloadRisk;
      primaryDoseMinG = 12.5;
      primaryDoseMaxG = 25;
      regimenTitle = isOverloadRisk
        ? 'Albumin 20%: 50–100 mL (10–20 g) truyền chậm — hoặc Albumin 5% 250 mL thận trọng'
        : 'Albumin 5%: 250 – 500 mL (12,5 – 25 g) truyền trong 30–60 phút';
      regimenDetail =
        'Theo Surviving Sepsis Campaign 2021 & ICTMG 2024: ưu tiên dịch tinh thể cân bằng trước; chỉ cân nhắc bổ sung Albumin khi bệnh nhân đã nhận lượng lớn dịch tinh thể mà huyết áp chưa ổn định (mục tiêu MAP ≥ 65 mmHg).';
      bottleBreakdown = buildBottleBreakdown('12,5–25 g', 12.5, 25, true);
      safeInfusionRateText = isOverloadRisk
        ? 'Nguy cơ quá tải dịch / suy tim → Giảm tốc độ xuống 1–2 mL/phút (60–120 mL/giờ; với Albumin 20% ≤ 1 mL/phút, 2–4 giờ/chai).'
        : 'Albumin 5%: 2–5 mL/phút (120–300 mL/giờ, tức 250–500 mL trong 30–60 phút). Đánh giá đáp ứng huyết động ngay sau chai.';
      break;
    }

    case 'nephrotic_refractory': {
      if (albuminGL >= 20) {
        verdict = 'not_recommended';
        verdictLabel = 'CHƯA ĐỦ NGƯỠNG CHỈ ĐỊNH (Albumin ≥ 20 g/L)';
        regimenTitle = 'Ưu tiên tối ưu lợi tiểu & điều trị Hội chứng thận hư nền';
        regimenDetail = `Albumin hiện tại (${formatViNumber(albuminGL, 1)} g/L) chưa dưới ngưỡng < 20 g/L. Chỉ cân nhắc truyền Albumin ngắn hạn khi Albumin < 20 g/L kèm phù toàn thân kháng lợi tiểu hoặc dấu hiệu giảm thể tích lòng mạch hiệu dụng.`;
      } else {
        verdict = 'consider';
        verdictLabel = 'CÂN NHẮC NGẮN HẠN (HCTH nặng < 20 g/L + Phù kháng lợi tiểu)';
        preferredPreparation = 'Albumin 20% hoặc 25%';
        usesHyperoncotic = true;
        primaryDoseMinG = 10;
        primaryDoseMaxG = 25;
        regimenTitle = 'Albumin 20%–25%: 10 – 25 g/lần truyền chậm 2–4 giờ + Furosemide TM';
        regimenDetail =
          'Tiêm Furosemide tĩnh mạch ngay giữa hoặc cuối chai Albumin để tăng đáp ứng lợi tiểu. Không truyền kéo dài nếu không có cải thiện lợi tiểu rõ rệt vì Albumin truyền vào sẽ bị thải nhanh qua nước tiểu.';
        bottleBreakdown = buildBottleBreakdown('10–25 g/lần', 10, 25);
        safeInfusionRateText =
          'Truyền chậm ≤ 1 mL/phút (2–4 giờ / chai) để kéo dịch từ từ vào lòng mạch và phòng phù phổi cấp.';
      }
      break;
    }

    case 'oncology_isolated_severe': {
      if (albuminGL >= 25) {
        verdict = 'not_recommended';
        verdictLabel = 'CHƯA ĐỦ NGƯỠNG CHỈ ĐỊNH (Albumin ≥ 25 g/L)';
        regimenTitle =
          'Albumin hiện tại ≥ 25 g/L — Không có chỉ định truyền Albumin TM';
        regimenDetail = `Albumin hiện tại (${formatViNumber(albuminGL, 1)} g/L) đã đạt ≥ 25 g/L. Chỉ định bù Albumin đơn thuần theo Công thức 2 ở bệnh nhân Ung thư chỉ áp dụng khi Albumin < 25 g/L. Hiện ưu tiên kiểm soát bệnh nền ung thư và can thiệp dinh dưỡng tích cực.`;
        secondaryScheduleText = `Mục tiêu dinh dưỡng tích cực theo cân nặng (${formatViNumber(weightKg, 1)} kg): Đạm ${nutritionProteinMinG}–${nutritionProteinMaxG} g/ngày (1,2–1,5 g/kg/ngày) · Năng lượng ${nutritionKcalMin}–${nutritionKcalMax} kcal/ngày (25–30 kcal/kg/ngày).`;
      } else {
        verdict = 'indicated';
        verdictLabel =
          'CÓ CHỈ ĐỊNH TRUYỀN ALBUMIN (BN Ung thư · Albumin < 25 g/L — Công thức 2)';
        preferredPreparation = 'Albumin 20% hoặc 25%';
        usesHyperoncotic = true;
        primaryDoseMinG = referenceDeficitG;
        primaryDoseMaxG = referenceDeficitG;

        const rounded20Pct50 = Math.max(1, Math.round(referenceDeficitG / 10));
        const rounded20Pct100 = Math.max(1, Math.round(referenceDeficitG / 20));

        let practicalPlanText: string;
        if (referenceDeficitG < 10) {
          practicalPlanText = `Tổng liều thiếu hụt ${formatViNumber(referenceDeficitG, 1)} g (< 10 g): nếu quyết định truyền, dùng 1 chai Albumin 20% 50 mL (10 g) trong 1 ngày — hoặc ưu tiên tối ưu dinh dưỡng nếu không có phù / triệu chứng lâm sàng.`;
        } else if (referenceDeficitG <= 20) {
          practicalPlanText = isOverloadRisk
            ? `Tổng thiếu hụt ${formatViNumber(referenceDeficitG, 1)} g (làm tròn: ${rounded20Pct50} chai 20% 50 mL = ${rounded20Pct50 * 10} g) → Chia truyền trong 1–2 ngày (tối đa 10 g/ngày = 1 chai 50 mL/ngày do nguy cơ TACO).`
            : `Tổng thiếu hụt ${formatViNumber(referenceDeficitG, 1)} g → Truyền trong 1 ngày: ${rounded20Pct50} chai Albumin 20% 50 mL (${rounded20Pct50 * 10} g)${referenceDeficitG >= 15 ? ' hoặc 1 chai Albumin 20% 100 mL (20 g)' : ''}.`;
        } else if (referenceDeficitG <= 40) {
          const splitNote = isOverloadRisk
            ? '2–3 ngày (tối đa 10–20 g/ngày do nguy cơ suy tim / TACO)'
            : '1–2 ngày (mỗi ngày 20 g = 1 chai 20% 100 mL hoặc 2 chai 20% 50 mL)';
          practicalPlanText = `Tổng thiếu hụt ${formatViNumber(referenceDeficitG, 1)} g (làm tròn thực hành: ${rounded20Pct50} chai 20% 50 mL = ${rounded20Pct50 * 10} g, hoặc ${rounded20Pct100} chai 20% 100 mL = ${rounded20Pct100 * 20} g) → Chia truyền trong ${splitNote}.`;
        } else {
          const daysLow = isOverloadRisk
            ? Math.max(3, Math.ceil(referenceDeficitG / 20))
            : Math.max(2, Math.ceil(referenceDeficitG / 40));
          const daysHigh = isOverloadRisk
            ? Math.max(daysLow + 1, Math.ceil(referenceDeficitG / 10))
            : Math.max(daysLow + 1, Math.ceil(referenceDeficitG / 20));
          practicalPlanText = `Tổng thiếu hụt ${formatViNumber(referenceDeficitG, 1)} g (làm tròn thực hành: ${rounded20Pct100} chai 20% 100 mL = ${rounded20Pct100 * 20} g, hoặc ${rounded20Pct50} chai 20% 50 mL = ${rounded20Pct50 * 10} g) → Chia truyền chậm trong ${daysLow}–${daysHigh} ngày (${isOverloadRisk ? 'tối đa 10–20 g/ngày do nguy cơ suy tim / TACO' : `20–40 g/ngày = 1–2 chai 20% 100 mL/ngày; không vượt trần ${maxDailyDoseG} g/ngày`}).`;
        }

        regimenTitle = `Tổng liều thiếu hụt (Công thức 2, đích 25 g/L): ${formatViNumber(referenceDeficitG, 1)} g`;
        regimenDetail = `Tính theo Công thức 2 (Dược lâm sàng VN): ((25 − ${formatViNumber(albuminGL, 1)}) × ${formatViNumber(weightKg, 1)} × 0,8) / 10 = ${formatViNumber(referenceDeficitG, 1)} g (trần an toàn ngày ≤ ${maxDailyDoseG} g). Truyền Albumin 20%–25% chia liều hợp lý, bắt buộc phối hợp dinh dưỡng ung thư và kiểm soát bệnh nền.`;
        bottleBreakdown = buildBottleBreakdown(
          `Thiếu hụt ${formatViNumber(referenceDeficitG, 1)} g`,
          referenceDeficitG,
          referenceDeficitG
        );
        safeInfusionRateText = isOverloadRisk
          ? 'Nguy cơ quá tải / suy tim → Truyền rất chậm ≤ 1 mL/phút (2–4 giờ / chai 20%–25%), chia tối đa 10–20 g/ngày và theo dõi sát SpO₂, nhịp thở, ran ẩm đáy phổi.'
          : '1–2 mL/phút (60–120 mL/giờ: chai 20% 50 mL trong 30–60 phút; chai 20% 100 mL trong 1–2 giờ; ưu tiên truyền chậm 2–4 giờ với Albumin 25%, người cao tuổi hoặc suy kiệt nặng).';
        secondaryScheduleText = practicalPlanText;

        treatmentPlanSteps.push(
          `1. Chia liều & đường truyền: ${practicalPlanText} Truyền trực tiếp từ chai Albumin hoặc qua dây NaCl 0,9% / Glucose 5% (tuyệt đối không pha nước cất pha tiêm).`,
          `2. Tốc độ & theo dõi an toàn: ${isOverloadRisk ? 'Bắt buộc truyền chậm ≤ 1 mL/phút (2–4 giờ/chai).' : 'Truyền 1–2 mL/phút (chậm 2–4 giờ nếu người cao tuổi / Albumin 25%).'} Theo dõi sát phản vệ, sốt, rét run 15–30 phút đầu và nghe ran phổi, SpO₂ phòng phù phổi cấp (TACO).`,
          '3. Xét nghiệm & đánh giá lại: Định lượng lại Albumin máu sau khi hoàn tất đợt truyền (24–48 giờ) cùng đánh giá phù / huyết động; ngừng truyền khi Albumin đạt ≥ 25 g/L (không kê lặp lại tự động).',
          `4. Dinh dưỡng ung thư & rà soát thuốc song song: Đạm ${nutritionProteinMinG}–${nutritionProteinMaxG} g/ngày (1,2–1,5 g/kg) · Năng lượng ${nutritionKcalMin}–${nutritionKcalMax} kcal/ngày (25–30 kcal/kg); hiệu chỉnh Canxi theo Albumin và theo dõi độc tính thuốc gắn protein cao (Phenytoin, Warfarin, Cisplatin, Taxanes, TKI).`
        );
      }
      break;
    }

    case 'isolated_malnutrition_cancer':
    default: {
      verdict = 'not_recommended';
      verdictLabel = 'KHÔNG KHUYẾN CÁO TRUYỀN ALBUMIN TM (ICTMG 2024)';
      regimenTitle = 'Điều trị bệnh nền + Dinh dưỡng tích cực (KHÔNG truyền Albumin đơn thuần)';
      regimenDetail =
        'Theo khuyến cáo ICTMG 2024 (CHEST 2024): không truyền Albumin đơn thuần khi Albumin ≥ 25 g/L, suy dinh dưỡng thuần túy hay cổ trướng ác tính không tăng áp lực tĩnh mạch cửa — không giảm tử vong mà làm tăng chi phí & nguy cơ quá tải tuần hoàn. (Nếu là BN Ung thư có Albumin < 25 g/L cần bù theo thực hành lâm sàng, hãy chọn mục "Hạ Albumin đơn thuần ở BN Ung thư (< 25 g/L)").';
      secondaryScheduleText = `Mục tiêu dinh dưỡng tích cực theo cân nặng (${formatViNumber(weightKg, 1)} kg): Đạm ${nutritionProteinMinG}–${nutritionProteinMaxG} g/ngày (1,2–1,5 g/kg/ngày) · Năng lượng ${nutritionKcalMin}–${nutritionKcalMax} kcal/ngày (25–30 kcal/kg/ngày).`;
      break;
    }
  }

  const exceedsDailyMaxCap = Boolean(
    primaryDoseMaxG !== null && maxDailyDoseG !== null && primaryDoseMaxG > maxDailyDoseG
  );

  // Build Mandatory 5 Red-Flag Alerts (Section 5)
  const alerts: HypoAlbAlert[] = [];

  // ALERT 1 — Anti-Overuse Stewardship Banner (RED / AMBER)
  if (verdict === 'not_recommended') {
    alerts.push({
      id: 'stewardship_not_indicated',
      severity: 'critical',
      title: 'CHẶN LẠM DỤNG — KHÔNG KHUYẾN CÁO TRUYỀN ALBUMIN TM (ALERT 1 · ICTMG 2024)',
      message:
        'Bối cảnh hiện tại KHÔNG thuộc chỉ định truyền Albumin chuẩn chứng cứ. Truyền Albumin không cải thiện tử vong hay tình trạng dinh dưỡng, tốn kém và làm tăng nguy cơ phù phổi cấp / quá tải tuần hoàn.',
      detail:
        'Tập trung kiểm soát viêm/bệnh nền và tối ưu dinh dưỡng đường tiêu hóa/tĩnh mạch. Với cổ trướng ác tính không tăng áp lực cửa, chỉ cân nhắc cá thể hóa nếu tụt huyết áp hoặc suy thận cấp.',
    });
  } else if (albuminGL >= 25 && form.clinicalContext === 'septic_shock') {
    alerts.push({
      id: 'stewardship_not_indicated',
      severity: 'warning',
      title: 'Lưu ý chỉ định chọn lọc trong Sepsis (ALERT 1 · ICTMG 2024)',
      message: `Albumin máu hiện tại (${formatViNumber(albuminGL, 1)} g/L) chưa giảm nặng. Không dùng Albumin làm dịch hàng 1; chỉ cân nhắc bổ sung sau khi đã bù lượng lớn dịch tinh thể cân bằng.`,
    });
  }

  // ALERT 2 — TACO / Acute Pulmonary Edema (RED)
  if (isOverloadRisk || usesHyperoncotic) {
    alerts.push({
      id: 'taco_pulmonary_edema',
      severity: isOverloadRisk ? 'critical' : 'warning',
      title: isOverloadRisk
        ? 'NGUY CƠ CAO PHÙ PHỔI CẤP / QUÁ TẢI TUẦN HOÀN — TACO (ALERT 2)'
        : 'Cảnh giác quá tải tuần hoàn (TACO) khi dùng Albumin 20%–25% (ALERT 2)',
      message: isOverloadRisk
        ? 'Bệnh nhân có suy tim / quá tải thể tích / thiếu máu nặng → BẮT BUỘC truyền chậm ≤ 1 mL/phút (2–4 giờ / chai) vì Albumin 20%–25% kéo dịch vào lòng mạch gấp 4–5 lần thể tích truyền!'
        : 'Albumin 20%–25% là dung dịch ưu trương keo mạnh (kéo dịch gấp 4–5 lần thể tích chai). Truyền tốc độ kiểm soát 1–2 mL/phút (chậm 2–4 giờ ở người cao tuổi).',
      detail:
        'Theo dõi sát SpO₂, nhịp thở, mạch, huyết áp và nghe ran ẩm đáy phổi trong và sau khi truyền.',
    });
  }

  // ALERT 3 — Sterile Water Dilution Contraindication (RED — Always included when infusion considered/indicated)
  if (verdict !== 'not_recommended') {
    alerts.push({
      id: 'no_sterile_water_dilution',
      severity: 'critical',
      title: 'CẤM PHA LOÃNG ALBUMIN BẰNG NƯỚC CẤT PHA TIÊM (ALERT 3)',
      message:
        'TUYỆT ĐỐI KHÔNG pha loãng dung dịch Albumin bằng nước cất pha tiêm vì tạo dung dịch nhược trương gây TAN MÁU CẤP ĐE DỌA TÍNH MẠNG.',
      detail:
        'Chỉ truyền trực tiếp từ chai Albumin hoặc dùng dây truyền / pha loãng (nếu cần) bằng NaCl 0,9% hoặc Glucose 5%.',
    });
  }

  // ALERT 4 — High Protein-Bound Drug Toxicity (AMBER — when Albumin < 30 g/L)
  if (albuminGL < 30) {
    alerts.push({
      id: 'protein_bound_drug_toxicity',
      severity: 'warning',
      title: `CẢNH BÁO TĂNG ĐỘC TÍNH THUỐC GẮN ALBUMIN CAO (Albumin ${formatViNumber(albuminGL, 1)} < 30 g/L · ALERT 4)`,
      message:
        'Hạ Albumin máu làm TĂNG PHẦN THUỐC TỰ DO CÓ HOẠT TÍNH gây độc tính nghiêm trọng dù tổng nồng độ thuốc đo được trong máu bình thường!',
      detail:
        'Rà soát chặt liều và theo dõi độc tính của: Phenytoin (cần hiệu chỉnh theo Albumin hoặc đo nồng độ tự do), Warfarin (dễ tăng INR vọt), và các thuốc ung thư gắn protein cao (Cisplatin, Taxanes, TKI).',
    });
  }

  // ALERT 5 — Daily Dose Cap & Anaphylaxis Monitoring (BLUE — Always shown)
  alerts.push({
    id: 'max_dose_and_anaphylaxis',
    severity: 'info',
    title: `Giới hạn liều ≤ 2 g/kg/ngày (≤ ${maxDailyDoseG} g/ngày) & Theo dõi phản vệ (ALERT 5)`,
    message:
      'Tổng liều Albumin tuyệt đối không vượt quá 2 g/kg/ngày. Theo dõi sát dấu hiệu phản vệ, sốt, rét run, nổi mề đay trong 15–30 phút đầu khi bắt đầu truyền.',
    detail:
      'Đánh giá lại đáp ứng lâm sàng (huyết áp, nước tiểu, Creatinine) sau mỗi đợt truyền thay vì kê lặp lại tự động nhiều ngày.',
  });

  return {
    isReady: true,
    requiredCountTotal,
    missingFields: [],
    albuminGL,
    albuminGdL,
    weightKg,
    ascitesVolumeL,
    severity: severityInfo!.severity,
    severityLabel: severityInfo!.label,
    verdict,
    verdictLabel,
    preferredPreparation,
    regimenTitle,
    regimenDetail,
    safeInfusionRateText,
    primaryDoseMinG,
    primaryDoseMaxG,
    secondaryScheduleText,
    treatmentPlanSteps,
    bottleBreakdown,
    referenceDeficitG,
    referenceDeficitVials20Pct50mL,
    referenceDeficitVials20Pct100mL,
    maxDailyDoseG,
    exceedsDailyMaxCap,
    nutritionProteinMinG,
    nutritionProteinMaxG,
    nutritionKcalMin,
    nutritionKcalMax,
    alerts,
  };
}

export function buildHypoalbuminemiaSummaryText(
  form: HypoalbuminemiaFormState,
  result: HypoalbuminemiaCalculationResult
): string {
  if (!result.isReady || result.albuminGL === null || result.weightKg === null) {
    return '';
  }

  const lines: string[] = [
    '=== TÓM TẮT ĐÁNH GIÁ & XỬ TRÍ HẠ ALBUMIN MÁU (ICTMG 2024) ===',
    `• Albumin hiện tại: ${formatViNumber(result.albuminGL, 1)} g/L (${formatViNumber(result.albuminGdL ?? 0, 2)} g/dL) — ${result.severityLabel ?? ''}`,
    `• Cân nặng: ${formatViNumber(result.weightKg, 1)} kg (trần liều tối đa ≤ ${result.maxDailyDoseG} g/ngày)`,
    `• Kết luận chỉ định: ${result.verdictLabel ?? ''}`,
    `• Khuyến nghị: ${result.regimenTitle ?? ''}`,
  ];

  if (result.preferredPreparation) {
    lines.push(`• Chế phẩm ưu tiên: ${result.preferredPreparation}`);
  }
  if (result.bottleBreakdown) {
    lines.push(
      `• Quy đổi chai (${result.bottleBreakdown.doseLabel}): Albumin 20% 100 mL (${result.bottleBreakdown.vials20Pct100mL}) hoặc 20% 50 mL (${result.bottleBreakdown.vials20Pct50mL}) hoặc 25% 50 mL (${result.bottleBreakdown.vials25Pct50mL})`
    );
  }
  if (result.secondaryScheduleText) {
    lines.push(`• Kế hoạch chia liều / Duy trì: ${result.secondaryScheduleText}`);
  }
  if (result.treatmentPlanSteps.length > 0) {
    lines.push('• Kế hoạch điều trị đầy đủ:');
    result.treatmentPlanSteps.forEach((step) => {
      lines.push(`  - ${step}`);
    });
  }
  if (result.safeInfusionRateText) {
    lines.push(`• Tốc độ truyền an toàn: ${result.safeInfusionRateText}`);
  }
  if (
    form.isOncologyPatient ||
    form.clinicalContext === 'oncology_isolated_severe'
  ) {
    lines.push(
      `• Lưu ý Ung thư: Mục tiêu dinh dưỡng ${result.nutritionProteinMinG}–${result.nutritionProteinMaxG} g đạm/ngày & ${result.nutritionKcalMin}–${result.nutritionKcalMax} kcal/ngày; cảnh giác độc tính thuốc gắn protein cao (Phenytoin, Warfarin, Cisplatin, Taxanes, TKI).`
    );
  }
  lines.push(
    '• AN TOÀN: CẤM pha loãng Albumin bằng nước cất pha tiêm (nguy cơ tan máu cấp); theo dõi phản vệ 15–30 phút đầu & nguy cơ TACO.'
  );

  return lines.join('\n');
}
