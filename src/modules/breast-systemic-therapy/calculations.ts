import { formatViNumber, parseClinicalNumber } from '../../utils/format';
import { REGIMEN_TEMPLATES } from './data/regimens';
import type {
  AnthropometricMetrics,
  BreastSystemicFormState,
  BreastSystemicPlanResult,
  ComputedDrugLine,
  DrugSpec,
  RecommendedRegimen,
  RegimenTemplate,
  RegimenTier,
  SafetyAlert,
  SubtypeClassification,
  Tone,
} from './types';

/**
 * Computes Mosteller BSA, Cockcroft-Gault CrCl (converting umol/L via /88.4),
 * FDA-capped Calvert Carboplatin doses (CrCl capped at 125 mL/min), and G-CSF risk factors.
 */
export function calculateAnthropometrics(
  form: BreastSystemicFormState
): AnthropometricMetrics {
  const age = parseClinicalNumber(form.age);
  const height = parseClinicalNumber(form.heightCm);
  const weight = parseClinicalNumber(form.weightKg);
  const scrRaw = parseClinicalNumber(form.scrValue);

  const validBsa =
    height !== null &&
    height >= 80 &&
    height <= 230 &&
    weight !== null &&
    weight >= 20 &&
    weight <= 250;

  const bsaM2 = validBsa
    ? Math.sqrt((height * weight) / 3600)
    : null;

  const scrMgDl =
    scrRaw !== null && scrRaw > 0
      ? form.scrUnit === 'umol_L'
        ? scrRaw / 88.4
        : scrRaw
      : null;

  const validCrcl =
    age !== null &&
    age >= 15 &&
    age <= 110 &&
    weight !== null &&
    weight >= 20 &&
    weight <= 250 &&
    scrMgDl !== null &&
    scrMgDl > 0;

  let crclMlMin: number | null = null;
  if (validCrcl) {
    const base = ((140 - age) * weight) / (72 * scrMgDl);
    crclMlMin = Math.max(5, form.sex === 'female' ? base * 0.85 : base);
  }

  const isCrclCappedAt125 = crclMlMin !== null && crclMlMin > 125;
  const effectiveCrclForCalvert =
    crclMlMin !== null ? Math.min(crclMlMin, 125) : null;

  const calcCalvert = (auc: number): number | null =>
    effectiveCrclForCalvert !== null
      ? Math.round(auc * (effectiveCrclForCalvert + 25))
      : null;

  const gcsfRiskReasons: string[] = [];
  if (age !== null && age > 65) {
    gcsfRiskReasons.push(`Tuổi > 65 (${formatViNumber(age, 0)} tuổi)`);
  }
  if (crclMlMin !== null && crclMlMin < 50) {
    gcsfRiskReasons.push(`CrCl < 50 mL/phút (${formatViNumber(crclMlMin, 1)} mL/phút)`);
  }
  if (form.highBilirubinOrPriorTx) {
    gcsfRiskReasons.push('Bilirubin > 34,2 µmol/L hoặc đã hóa/xạ trị trước đó / xâm lấn tủy');
  }

  return {
    validBsa,
    validCrcl,
    ageYears: age,
    heightCm: height,
    weightKg: weight,
    scrMgDl,
    bsaM2,
    crclMlMin,
    effectiveCrclForCalvert,
    isCrclCappedAt125,
    carboplatinAuc6Mg: calcCalvert(6),
    carboplatinAuc5Mg: calcCalvert(5),
    carboplatinAuc2Mg: calcCalvert(2),
    carboplatinAuc15Mg: calcCalvert(1.5),
    hasModerateGcsfRiskFactor: gcsfRiskReasons.length > 0,
    gcsfRiskReasons,
  };
}

/**
 * Classifies breast cancer subtype integrating NCCN v2.2026 BINV-A & BYT QĐ 3128 (St. Gallen 2015).
 */
export function classifyMolecularSubtype(
  form: BreastSystemicFormState
): SubtypeClassification {
  const hrPos = form.erStatus !== 'negative' || form.prStatus !== 'negative';
  const her2Pos = form.her2Status === 'positive';
  const isErLowPositive =
    form.erStatus === 'low_1_10' && form.prStatus === 'negative';
  const ki67 = parseClinicalNumber(form.ki67Pct);

  const her2SpectrumLabel =
    form.her2Status === 'positive'
      ? 'HER2 Dương tính (IHC 3+ / ISH+)'
      : form.her2Status === 'low_1_2ishneg'
        ? 'HER2-Low (IHC 1+ hoặc 2+/ISH−)'
        : form.her2Status === 'ultralow_0plus'
          ? 'HER2-Ultralow (IHC 0+)'
          : 'HER2-Null (IHC 0)';

  if (hrPos && !her2Pos) {
    const isLuminalA =
      form.erStatus === 'positive_gt10' &&
      form.prStatus === 'high_ge20' &&
      (ki67 === null ? form.grade === 1 : ki67 <= 14) &&
      form.grade !== 3;
    return {
      id: 'hr_pos_her2_neg',
      nccnLabel: 'HR(+) / HER2(−)',
      stGallenLabel: isLuminalA
        ? 'Lòng ống A (St. Gallen / BYT 3128)'
        : 'Lòng ống B — HER2 âm tính (St. Gallen / BYT 3128)',
      her2SpectrumLabel,
      isErLowPositive,
      tone: 'emerald',
      summary: isErLowPositive
        ? 'Lưu ý ER-low-positive (1–10%): hành xử sinh học gần giống TNBC; cân nhắc hóa trị/tân bổ trợ tương tự TNBC song song cân nhắc nội tiết.'
        : 'Nền tảng là Liệu pháp Nội tiết ± Hóa trị / CDK4/6i / Đích theo đột biến (PIK3CA, AKT1/PTEN, ESR1, gBRCA) / T-DXd nếu HER2-low hoặc ultralow ở GĐ IV.',
    };
  }

  if (hrPos && her2Pos) {
    return {
      id: 'hr_pos_her2_pos',
      nccnLabel: 'HR(+) / HER2(+)',
      stGallenLabel: 'Lòng ống B — HER2 dương tính (St. Gallen / BYT 3128)',
      her2SpectrumLabel,
      isErLowPositive,
      tone: 'violet',
      summary: 'Phối hợp 3 trụ cột: Hóa trị + Kháng HER2 (Trastuzumab ± Pertuzumab / ADC) + Nội tiết.',
    };
  }

  if (!hrPos && her2Pos) {
    return {
      id: 'hr_neg_her2_pos',
      nccnLabel: 'HR(−) / HER2(+)',
      stGallenLabel: 'HER2 dương tính không lòng ống (St. Gallen / BYT 3128)',
      her2SpectrumLabel,
      isErLowPositive: false,
      tone: 'violet',
      summary: 'Phác đồ nền tảng: Hóa trị + Kháng HER2 kép/đơn hoặc ADC kháng HER2 (T-DXd / T-DM1).',
    };
  }

  return {
    id: 'tnbc',
    nccnLabel: 'HR(−) / HER2(−) — Bộ ba âm tính (TNBC)',
    stGallenLabel: 'Bộ ba âm tính — TNBC (St. Gallen / BYT 3128)',
    her2SpectrumLabel,
    isErLowPositive: false,
    tone: 'rose',
    summary: 'Hóa trị ± Miễn dịch (Pembrolizumab) / ADC (SG, Dato-DXd, T-DXd nếu HER2-low) / PARPi (nếu gBRCA1/2+).',
  };
}

function formatCalculatedMg(val: number, decimals = 0): string {
  return `${formatViNumber(val, decimals)} mg`;
}

/**
 * Computes patient-specific dose for an individual DrugSpec.
 */
export function computeDrugLine(
  drug: DrugSpec,
  metrics: AnthropometricMetrics
): ComputedDrugLine {
  const suffix = drug.doseSuffix ? ` ${drug.doseSuffix}` : '';

  if (drug.kind === 'bsa' && drug.mgPerM2 !== undefined) {
    const isElderlyReduced =
      drug.elderlyOver60MgPerM2 !== undefined &&
      metrics.ageYears !== null &&
      metrics.ageYears > 60;
    const effectiveRate = isElderlyReduced
      ? drug.elderlyOver60MgPerM2!
      : drug.mgPerM2;
    const decimals = effectiveRate < 10 ? 2 : 0;

    const standardFormula =
      drug.mgPerM2Max && !isElderlyReduced
        ? `${formatViNumber(effectiveRate, decimals)}–${formatViNumber(drug.mgPerM2Max, decimals)} mg/m²${suffix}`
        : `${formatViNumber(effectiveRate, decimals)} mg/m²${suffix}`;

    let calculatedDose = 'Nhập chiều cao & cân nặng để tính BSA';
    if (metrics.bsaM2 !== null) {
      if (drug.mgPerM2Max && !isElderlyReduced) {
        const minMg = effectiveRate * metrics.bsaM2;
        const maxMg = drug.mgPerM2Max * metrics.bsaM2;
        calculatedDose = `${formatViNumber(minMg, decimals)}–${formatViNumber(maxMg, decimals)} mg${suffix}`;
      } else {
        const exactMg = effectiveRate * metrics.bsaM2;
        calculatedDose = `${formatCalculatedMg(exactMg, decimals)}${suffix}`;
      }
    }

    const highlightNote = isElderlyReduced
      ? `Đã tự động giảm liều BYT QĐ 3128 cho tuổi > 60 (${formatViNumber(drug.mgPerM2, 0)} → ${formatViNumber(effectiveRate, 0)} mg/m²).`
      : drug.note;

    return {
      id: drug.id,
      name: drug.name,
      phase: drug.phase,
      standardFormula,
      calculatedDose,
      route: drug.route,
      schedule: drug.schedule,
      highlightNote,
    };
  }

  if (drug.kind === 'weight' && drug.mgPerKg !== undefined) {
    const hasLoading = drug.loadingMgPerKg !== undefined;
    const standardFormula = hasLoading
      ? `Nạp ${formatViNumber(drug.loadingMgPerKg!, 1)} mg/kg (C1) → Duy trì ${formatViNumber(drug.mgPerKg, 1)} mg/kg`
      : `${formatViNumber(drug.mgPerKg, 1)} mg/kg`;

    let calculatedDose = 'Nhập cân nặng (kg) để tính liều';
    if (metrics.weightKg !== null) {
      const maintMg = Math.round(drug.mgPerKg * metrics.weightKg);
      if (hasLoading) {
        const loadMg = Math.round(drug.loadingMgPerKg! * metrics.weightKg);
        calculatedDose = `C1: ${formatCalculatedMg(loadMg)} → C2+: ${formatCalculatedMg(maintMg)}`;
      } else {
        calculatedDose = formatCalculatedMg(maintMg);
      }
    }

    return {
      id: drug.id,
      name: drug.name,
      phase: drug.phase,
      standardFormula,
      calculatedDose,
      route: drug.route,
      schedule: drug.schedule,
      highlightNote: drug.note,
    };
  }

  if (drug.kind === 'auc' && drug.auc !== undefined) {
    const standardFormula = drug.altAuc
      ? `Calvert AUC ${formatViNumber(drug.auc, 1)} (${drug.altAucScheduleNote ?? `hoặc AUC ${formatViNumber(drug.altAuc, 1)}`})`
      : `Calvert AUC ${formatViNumber(drug.auc, 1)}`;

    let calculatedDose = 'Nhập tuổi, cân nặng & Creatinin để tính Calvert';
    if (metrics.effectiveCrclForCalvert !== null) {
      const mainMg = Math.round(drug.auc * (metrics.effectiveCrclForCalvert + 25));
      const capTag = metrics.isCrclCappedAt125 ? ' (đã chặn trần CrCl 125)' : '';
      if (drug.altAuc) {
        const altMg = Math.round(
          drug.altAuc * (metrics.effectiveCrclForCalvert + 25)
        );
        calculatedDose = `${formatCalculatedMg(mainMg)} (AUC ${formatViNumber(drug.auc, 1)}) · hoặc ${formatCalculatedMg(altMg)}/tuần (AUC ${formatViNumber(drug.altAuc, 1)})${capTag}`;
      } else {
        calculatedDose = `${formatCalculatedMg(mainMg)}${capTag}`;
      }
    }

    return {
      id: drug.id,
      name: drug.name,
      phase: drug.phase,
      standardFormula,
      calculatedDose,
      route: drug.route,
      schedule: drug.schedule,
      highlightNote: drug.note,
    };
  }

  // Fixed dosing (including weight-tiered Selpercatinib <50 kg vs >=50 kg)
  let calculatedDose = drug.fixedLabel ?? 'Liều cố định';
  let highlightNote = drug.note;
  if (drug.weightTier50Kg && metrics.weightKg !== null) {
    calculatedDose =
      metrics.weightKg < 50
        ? drug.weightTier50Kg.under50Label
        : drug.weightTier50Kg.atLeast50Label;
    highlightNote = `Tự động chọn mức liều theo cân nặng ${formatViNumber(metrics.weightKg, 1)} kg (mốc 50 kg).`;
  }

  return {
    id: drug.id,
    name: drug.name,
    phase: drug.phase,
    standardFormula: drug.fixedLabel ?? 'Liều cố định',
    calculatedDose,
    route: drug.route,
    schedule: drug.schedule,
    highlightNote,
  };
}

export function buildComputedRegimen(
  template: RegimenTemplate,
  tier: RegimenTier,
  rationale: string,
  metrics: AnthropometricMetrics,
  cautionBanner?: string
): RecommendedRegimen {
  const tierLabel =
    tier === 'preferred_nccn'
      ? 'Ưu tiên · NCCN v2.2026'
      : tier === 'alternative_byt'
        ? 'Thay thế / BYT QĐ 3128'
        : 'Bổ trợ / Hỗ trợ đi kèm';

  let gcsfTone: Tone = 'slate';
  let gcsfBanner = template.gcsfNote;
  if (template.gcsfRequirement === 'mandatory') {
    gcsfTone = 'amber';
  } else if (template.gcsfRequirement === 'moderate_10_20') {
    if (metrics.hasModerateGcsfRiskFactor) {
      gcsfTone = 'amber';
      gcsfBanner = `KHUYẾN CÁO DỰ PHÒNG G-CSF (nguy cơ 10–20% + BN có yếu tố nguy cơ: ${metrics.gcsfRiskReasons.join('; ')}). ${template.gcsfNote}`;
    } else {
      gcsfTone = 'sky';
    }
  }

  return {
    templateId: template.id,
    name: template.name,
    shortTag: template.shortTag,
    tier,
    tierLabel,
    isNew2026: template.isNew2026,
    evidenceBadge: template.evidenceBadge,
    rationale,
    cycleSummary: template.cycleSummary,
    gcsfBanner,
    gcsfTone,
    drugs: template.drugs.map((d) => computeDrugLine(d, metrics)),
    clinicalNotes: template.clinicalNotes,
    cautionBanner,
  };
}

function getEffectiveMenopause(
  form: BreastSystemicFormState,
  age: number | null
): 'postmenopausal' | 'premenopausal' {
  if (form.menopause === 'postmenopausal') return 'postmenopausal';
  if (form.menopause === 'unknown' && age !== null && age >= 60) {
    return 'postmenopausal';
  }
  return 'premenopausal';
}

function isNodeMacroPositive(n: BreastSystemicFormState['nStage']): boolean {
  return n === 'N1' || n === 'N2' || n === 'N3';
}

function isNodeGe4(n: BreastSystemicFormState['nStage']): boolean {
  return n === 'N2' || n === 'N3';
}

function isTumorGeT2(t: BreastSystemicFormState['tStage']): boolean {
  return t === 'T2' || t === 'T3' || t === 'T4';
}

function isTumorGe5cm(t: BreastSystemicFormState['tStage']): boolean {
  return t === 'T3' || t === 'T4';
}

/**
 * Full clinical decision engine for Breast Cancer Systemic Therapy
 * (NCCN Breast Cancer v2.2026 + Vietnam MOH Decision 3128/QD-BYT).
 */
export function evaluateBreastSystemicPlan(
  form: BreastSystemicFormState
): BreastSystemicPlanResult {
  const metrics = calculateAnthropometrics(form);
  const subtype = classifyMolecularSubtype(form);
  const effectiveMenopause = getEffectiveMenopause(form, metrics.ageYears);
  const isMale = form.sex === 'male';
  const isPostMeno = !isMale && effectiveMenopause === 'postmenopausal';

  const alerts: SafetyAlert[] = [];
  const preferredRegimens: RecommendedRegimen[] = [];
  const alternativeRegimens: RecommendedRegimen[] = [];
  const addonRegimens: RecommendedRegimen[] = [];
  let boneModifyingRegimen: RecommendedRegimen | undefined;

  const addedIds = new Set<string>();
  const pushRegimen = (
    templateId: string,
    tier: RegimenTier,
    rationale: string,
    cautionBanner?: string
  ) => {
    const tpl = REGIMEN_TEMPLATES[templateId];
    if (!tpl || addedIds.has(templateId)) return;

    // Filter Anthracycline if contraindicated (unless pregnancy Q2-3 where AC is specifically preferred)
    if (
      form.contraindicationAnthracycline &&
      tpl.hasAnthracycline &&
      form.pregnancy === 'none'
    ) {
      return;
    }

    // Warn or suppress T-DXd / Dato-DXd if active/prior ILD
    let mergedCaution = cautionBanner;
    if (form.hasIldHistory && tpl.hasTdxdOrDatoIldRisk) {
      mergedCaution =
        '🔴 CẢNH BÁO ĐỎ ILD: Bệnh nhân có tiền sử/đang có Viêm phổi kẽ (ILD) — KHÔNG dùng T-DXd / Dato-DXd nếu ILD đang hoạt động! Ưu tiên phác đồ thay thế bên dưới.';
    }

    addedIds.add(templateId);
    const built = buildComputedRegimen(
      tpl,
      tier,
      rationale,
      metrics,
      mergedCaution
    );
    if (tier === 'preferred_nccn') preferredRegimens.push(built);
    else if (tier === 'alternative_byt') alternativeRegimens.push(built);
    else addonRegimens.push(built);
  };

  // === GLOBAL CONTEXTUAL ALERTS ===
  if (isMale) {
    alerts.push({
      id: 'male-binv-j',
      level: 'red',
      title: 'Nhánh Nam giới (NCCN BINV-J & BYT): CẤM dùng AI đơn trị!',
      detail:
        'Nội tiết bổ trợ ưu tiên Tamoxifen 5–10 năm. Nếu chống chỉ định Tamoxifen hoặc dùng AI ở GĐ IV → BẮT BUỘC phối hợp đồng vận GnRH (Goserelin/Leuprolide/Triptorelin). Đo mật độ xương mỗi 2 năm.',
    });
  }

  if (form.sex === 'female' && form.menopause === 'unknown' && (metrics.ageYears === null || metrics.ageYears < 60)) {
    alerts.push({
      id: 'menopause-unclear',
      level: 'amber',
      title: 'Tình trạng mãn kinh chưa rõ (< 60 tuổi — NCCN BINV-O)',
      detail:
        'KHÔNG dùng AI đơn trị nếu chưa khẳng định mãn kinh bằng định lượng FSH + Estradiol lặp lại (vô kinh ≥12 tháng sau hóa trị đơn thuần KHÔNG đủ kết luận mãn kinh). Hãy mở bộ kiểm tra NCCN BINV-O.',
    });
  }

  if (subtype.isErLowPositive) {
    alerts.push({
      id: 'er-low-pos',
      level: 'amber',
      title: 'ER-Low-Positive (ER 1–10%, PR âm tính)',
      detail:
        'U có đặc tính sinh học gần giống TNBC; cần cân nhắc hóa trị/tân bổ trợ tích cực tương tự TNBC song song đánh giá lợi ích nội tiết.',
    });
  }

  if (form.contraindicationAnthracycline) {
    alerts.push({
      id: 'no-anthracycline',
      level: 'sky',
      title: 'Đã lọc bỏ các phác đồ chứa Anthracycline (nguy cơ tim mạch / CCĐ)',
      detail:
        'Hệ thống ưu tiên tự động các phác đồ không chứa Anthracycline: TC (HER2−), TCHP/TCH/APT (HER2+), CMF hoặc hóa chất đơn chất.',
    });
  }

  if (form.hasIldHistory) {
    alerts.push({
      id: 'ild-block',
      level: 'red',
      title: 'Tiền sử / Đang có Viêm phổi kẽ (ILD/Pneumonitis)',
      detail:
        'KHÔNG dùng T-DXd khi có ILD đang hoạt động; thận trọng cực cao với Dato-DXd và Everolimus. Theo dõi sát ho, khó thở, SpO₂ và ưu tiên T-DM1 / Tucatinib / SG / hóa chất thay thế.',
    });
  }

  if (metrics.isCrclCappedAt125 && metrics.crclMlMin !== null) {
    alerts.push({
      id: 'calvert-cap',
      level: 'sky',
      title: `Đã áp dụng trần FDA CrCl = 125 mL/phút cho Carboplatin Calvert`,
      detail: `CrCl tính toán là ${formatViNumber(metrics.crclMlMin, 1)} mL/phút (> 125) → chặn trần 125 mL/phút tránh quá liều (AUC 6 tối đa 900 mg, AUC 5 tối đa 750 mg, AUC 2 tối đa 300 mg).`,
    });
  }

  // === PREGNANCY HARD OVERRIDE (PREG-1/2 & BYT) ===
  if (form.sex === 'female' && form.pregnancy !== 'none') {
    alerts.unshift({
      id: 'preg-hard-block',
      level: 'red',
      title: 'CHỐNG CHỈ ĐỊNH TUYỆT ĐỐI SUỐT THAI KỲ (NCCN PREG-1/2 & BYT)',
      detail:
        'CẤM tuyệt đối trong suốt thai kỳ: TẤT CẢ Kháng HER2 (Trastuzumab/Pertuzumab/T-DM1/T-DXd), Nội tiết (Tamoxifen/AI/GnRH), CDK4/6i, ADC, PARPi, Miễn dịch (Pembrolizumab/Atezolizumab), Xạ trị và chống nôn NK1i (ưu tiên Ondansetron, Metoclopramide, Methylprednisolone; tránh Dexamethasone).',
    });

    if (form.pregnancy === 'trimester_1') {
      return {
        metrics,
        subtype,
        settingHeadline: 'Thai kỳ Quý 1 (≤ 12 tuần) — NCCN PREG-1/2',
        decisionSummary:
          '🔴 CẤM HÓA TRỊ TRONG QUÝ 1 (tăng dị tật thai nhi). Phẫu thuật có thể tiến hành an toàn; trì hoãn hóa trị toàn thân sang Quý 2 và hoãn toàn bộ thuốc kháng HER2 / nội tiết / đích / miễn dịch / xạ trị đến sau sinh.',
        alerts,
        preferredRegimens: [],
        alternativeRegimens: [],
        addonRegimens: [],
      };
    }

    if (form.pregnancy === 'gt_35w') {
      return {
        metrics,
        subtype,
        settingHeadline: 'Thai kỳ > 35 tuần — NCCN PREG-1/2',
        decisionSummary:
          '🔴 NGỪNG HÓA TRỊ SAU TUẦN 35 (hoặc cách ngày sinh dự kiến ≥ 3 tuần) để tránh giảm bạch cầu hạt và chảy máu khi chuyển dạ/sinh nở. Lên kế hoạch hoàn tất hóa trị, kháng HER2, nội tiết và xạ trị ngay sau sinh.',
        alerts,
        preferredRegimens: [],
        alternativeRegimens: [],
        addonRegimens: [],
      };
    }

    // Trimester 2–3 (<= 35 weeks)
    pushRegimen(
      'preg-ac-wp',
      'preferred_nccn',
      'Quý 2 & đầu Quý 3 (≤ 35 tuần): An toàn dùng AC q21d (hoặc FAC) và Paclitaxel hàng tuần tính theo CÂN NẶNG THỰC. Ngừng sau tuần 35; hoãn toàn bộ kháng HER2/nội tiết/đích/miễn dịch đến sau sinh.'
    );
    return {
      metrics,
      subtype,
      settingHeadline: 'Thai kỳ Quý 2 & đầu Quý 3 (≤ 35 tuần) — NCCN PREG-1/2',
      decisionSummary:
        'An toàn dùng hóa trị chuẩn (AC q21d và/hoặc Paclitaxel hàng tuần) tính theo cân nặng thực; chặn tuyệt đối kháng HER2, nội tiết, CDK4/6i, ADC, PARPi, miễn dịch, xạ trị và NK1i cho đến sau sinh.',
      alerts,
      preferredRegimens,
      alternativeRegimens,
      addonRegimens,
    };
  }

  // === HELPER: ADD ADJUVANT ENDOCRINE / CDK4/6i / OLAPARIB / BISPHOSPHONATE ===
  const addAdjuvantEndocrineAndEscalation = (isHighRiskForOfs: boolean) => {
    if (subtype.id === 'hr_pos_her2_neg' || subtype.id === 'hr_pos_her2_pos') {
      if (isMale) {
        pushRegimen(
          'adj-male-et',
          'supportive_addon',
          'Nam giới HR(+) (BINV-J): Ưu tiên Tamoxifen 5–10 năm; nếu chống chỉ định Tamoxifen → GnRH agonist + AI (CẤM AI đơn trị!).'
        );
      } else if (isPostMeno) {
        if (form.contraindicationAi) {
          pushRegimen(
            'adj-et-tam',
            'supportive_addon',
            'Đã mãn kinh nhưng chống chỉ định/không dung nạp AI → dùng Tamoxifen 20 mg/ngày × 5–10 năm.'
          );
        } else {
          pushRegimen(
            'adj-et-ai',
            'supportive_addon',
            'Đã mãn kinh HR(+): AI (Anastrozole / Letrozole / Exemestane) × 5 năm (Cat 1), cân nhắc kéo dài 7,5–10 năm nếu hạch dương tính hoặc BCI cao.'
          );
        }
      } else {
        if (isHighRiskForOfs && !form.contraindicationAi) {
          pushRegimen(
            'adj-et-ofs-ai',
            'supportive_addon',
            'Chưa mãn kinh nguy cơ cao (tuổi <35, G3, N+, hoặc đã hóa trị): OFS + AI × 5 năm (Cat 1 — SOFT/TEXT 15 năm DFS 73,5%) hoặc OFS + Tamoxifen.'
          );
        } else {
          pushRegimen(
            'adj-et-tam',
            'supportive_addon',
            'Chưa mãn kinh nguy cơ thấp: Tamoxifen 20 mg/ngày × 5 năm (Cat 1), cân nhắc kéo dài đủ 10 năm (ATLAS/aTTom) hoặc chuyển AI nếu đã mãn kinh sau 5 năm.'
          );
        }
      }
    }

    // CDK4/6i & Olaparib escalation for HR+/HER2- early breast cancer
    if (subtype.id === 'hr_pos_her2_neg' && form.setting !== 'dcis') {
      const ki67 = parseClinicalNumber(form.ki67Pct) ?? 0;
      const monarchEEligible =
        isNodeGe4(form.nStage) ||
        (form.nStage === 'N1' && (form.grade === 3 || isTumorGe5cm(form.tStage)));

      const nataleeEligible =
        isNodeMacroPositive(form.nStage) ||
        (form.nStage === 'N0' &&
          (isTumorGe5cm(form.tStage) ||
            (form.tStage === 'T2' &&
              (form.grade === 3 ||
                (form.grade === 2 &&
                  (ki67 >= 20 || form.mammaPrint === 'high'))))));

      const olympiaHrEligible =
        form.gBrcaMutated &&
        ((form.setting === 'adjuvant_upfront' && isNodeGe4(form.nStage)) ||
          (form.setting === 'adjuvant_post_nac_residual' && form.postNacCpsEgGe3));

      if (monarchEEligible) {
        pushRegimen(
          'adj-abemaciclib',
          'supportive_addon',
          'Đạt tiêu chí monarchE (≥4 hạch +, HOẶC 1–3 hạch + kèm G3 hoặc u ≥5 cm) → Abemaciclib 150 mg × 2/ngày × 2 năm + Nội tiết (Cat 1 Preferred).'
        );
      }
      if (nataleeEligible && !form.contraindicationAi) {
        pushRegimen(
          'adj-ribociclib',
          'supportive_addon',
          'Đạt tiêu chí NATALEE (hạch đại thể + HOẶC N0 nguy cơ cao: >5 cm, hoặc 2–5 cm G3 / G2 + Ki-67 ≥20% / gen cao) → Ribociclib 400 mg × 3 năm + AI (± OFS).'
        );
      }
      if (olympiaHrEligible) {
        pushRegimen(
          'adj-olaparib',
          'supportive_addon',
          'Đạt tiêu chí OlympiA (gBRCA1/2+ kèm ≥4 hạch + nếu mổ trước HOẶC còn u tồn dư kèm CPS+EG ≥3 sau NAC) → Olaparib 300 mg × 2/ngày × 1 năm.'
        );
      }
      if (olympiaHrEligible && (monarchEEligible || nataleeEligible)) {
        alerts.push({
          id: 'no-concurrent-ola-cdk',
          level: 'red',
          title: 'KHÔNG phối hợp đồng thời Olaparib + CDK4/6i!',
          detail:
            'Bệnh nhân gBRCA1/2(+) đạt tiêu chí cả OlympiA lẫn CDK4/6i: KHÔNG dùng song song cùng lúc do chồng lấp suy tủy nặng — thảo luận MDT về ưu tiên/trình tự dùng (dùng Olaparib sau kết thúc xạ trị).',
        });
      }
    }

    // Adjuvant Bisphosphonate (postmenopausal or OFS high risk)
    if (
      form.setting !== 'dcis' &&
      (isPostMeno || isHighRiskForOfs) &&
      (isNodeMacroPositive(form.nStage) || isTumorGeT2(form.tStage))
    ) {
      pushRegimen(
        'adj-bisphosphonate',
        'supportive_addon',
        'Phụ nữ đã mãn kinh (hoặc OFS) có nguy cơ tái phát cao: cân nhắc Zoledronic acid 4 mg IV mỗi 6 tháng × 3–5 năm giảm di căn xương.'
      );
    }
  };

  // === SETTING 1: GĐ 0 (DCIS) ===
  let settingHeadline = '';
  let decisionSummary = '';

  if (form.setting === 'dcis') {
    settingHeadline = 'Giai đoạn 0 — Ung thư biểu mô thể ống tại chỗ (DCIS · TisN0M0)';
    const erPos = form.erStatus !== 'negative';
    if (!erPos) {
      decisionSummary =
        'DCIS ER(−): KHÔNG có chỉ định điều trị nội tiết hay hóa trị toàn thân (không cần xét nghiệm HER2); chỉ điều trị tại chỗ (phẫu thuật ± xạ trị).';
    } else if (isMale) {
      decisionSummary =
        'DCIS ER(+) ở Nam giới: Cân nhắc Tamoxifen 20 mg/ngày × 5 năm giảm tái phát (CẤM AI đơn trị).';
      pushRegimen(
        'dcis-tam',
        'preferred_nccn',
        'DCIS ER(+) ở nam giới: Tamoxifen 20 mg/ngày × 5 năm.'
      );
    } else if (isPostMeno) {
      decisionSummary =
        'DCIS ER(+) đã mãn kinh: Cân nhắc Nội tiết 5 năm (Tamoxifen hoặc AI — ưu tiên AI ở BN <60 tuổi hoặc có nguy cơ huyết khối; Cat 1 sau BCS + xạ trị).';
      if (!form.contraindicationAi) {
        pushRegimen(
          'dcis-ai',
          'preferred_nccn',
          'Đã mãn kinh: AI × 5 năm (ưu tiên ở BN <60t hoặc có nguy cơ huyết khối tĩnh mạch).'
        );
      }
      pushRegimen(
        'dcis-tam',
        form.contraindicationAi ? 'preferred_nccn' : 'alternative_byt',
        'Tamoxifen 20 mg/ngày × 5 năm (hoặc liều thấp 5 mg/ngày × 3–5 năm theo TAM-01 nếu không dung nạp).'
      );
    } else {
      decisionSummary =
        'DCIS ER(+) chưa mãn kinh: Tamoxifen 20 mg/ngày × 5 năm (Cat 1 sau BCS + xạ trị); có thể chọn liều thấp 5 mg/ngày (hoặc 10 mg cách ngày) × 3–5 năm theo TAM-01 nếu không dung nạp.';
      pushRegimen(
        'dcis-tam',
        'preferred_nccn',
        'Chưa mãn kinh DCIS ER(+): Tamoxifen 20 mg/ngày × 5 năm (hoặc BabyTam 5 mg/ngày nếu không dung nạp).'
      );
    }
  }

  // === SETTING 2: NEOADJUVANT (TÂN BỔ TRỢ) ===
  else if (form.setting === 'neoadjuvant') {
    const isIbc = form.histology === 'ibc_t4d' || form.tStage === 'T4';
    settingHeadline = isIbc
      ? 'Tân bổ trợ Bắt buộc — Thể viêm (IBC — T4d) / Không mổ được ban đầu'
      : 'Giai đoạn I–III — Điều trị Tân bổ trợ (Trước phẫu thuật · BINV-L)';

    if (subtype.id === 'hr_pos_her2_pos' || subtype.id === 'hr_neg_her2_pos') {
      decisionSummary =
        'HER2(+) Tân bổ trợ (chỉ định ưu tiên từ ≥cT2 / ≥cN1, cân nhắc từ cT1cN0; bắt buộc ở IBC/T4/N2–3): Ưu tiên TCHP × 6 chu kỳ (không Anthracycline) hoặc ddAC/AC → Taxane + Trastuzumab + Pertuzumab.';
      pushRegimen(
        'tchp',
        'preferred_nccn',
        'Phác đồ Tân bổ trợ ưu tiên hàng đầu NCCN v2.2026 & BYT cho HER2(+) ≥cT2 hoặc cN+ (pCR cao, tránh độc tính tim Anthracycline).'
      );
      pushRegimen(
        'ac-thp',
        'alternative_byt',
        'Phác đồ thay thế chứa Anthracycline (ddAC/AC × 4 → Taxane + H + P); TUYỆT ĐỐI không dùng Trastuzumab/Pertuzumab cùng pha AC.'
      );
      pushRegimen(
        'tch',
        'alternative_byt',
        'Thay thế theo BYT QĐ 3128 khi chưa tiếp cận Pertuzumab hoặc có nguy cơ tim mạch.'
      );
    } else if (subtype.id === 'tnbc') {
      const stageIIPlus =
        isTumorGeT2(form.tStage) || isNodeMacroPositive(form.nStage) || isIbc;
      if (stageIIPlus) {
        decisionSummary =
          'TNBC GĐ II–III Tân bổ trợ: CHUẨN VÀNG Cat 1 (NCCN v2.2026) là KEYNOTE-522 (Pembrolizumab + Carbo/Paclitaxel → Pembro + AC/EC → Phẫu thuật → Pembro bổ trợ 9 ck). Nếu không có Pembrolizumab (BYT 3128): ddAC → Paclitaxel ± Carboplatin hoặc TC.';
        pushRegimen(
          'keynote-522',
          'preferred_nccn',
          'Chuẩn vàng tuyệt đối Cat 1 cho TNBC GĐ II–III (≥cT2 hoặc cN+); lợi ích độc lập tình trạng PD-L1.'
        );
      } else {
        decisionSummary =
          'TNBC cT1c cN0: Cân nhắc hóa trị tân bổ trợ (ddAC → Paclitaxel hoặc TC) để đánh giá đáp ứng in-vivo trước mổ.';
      }
      pushRegimen(
        'ddac-wp',
        stageIIPlus ? 'alternative_byt' : 'preferred_nccn',
        'Phác đồ thay thế khi không có Pembrolizumab / BYT QĐ 3128 (ddAC × 4 → Paclitaxel hàng tuần × 12w).'
      );
      pushRegimen(
        'ddac-ddp',
        'alternative_byt',
        'Phác đồ dày liều ddAC × 4 → ddP × 4 (bắt buộc G-CSF).'
      );
      pushRegimen(
        'tc',
        form.contraindicationAnthracycline ? 'preferred_nccn' : 'alternative_byt',
        'Phác đồ không Anthracycline (TC × 4–6 ck) khi chống chỉ định Anthracycline hoặc u nhỏ.'
      );
      pushRegimen(
        'ac-taxane',
        'alternative_byt',
        'Phác đồ chuẩn phổ biến theo BYT QĐ 3128 (AC × 4 → Docetaxel × 4 hoặc wP × 12w).'
      );
    } else {
      // HR+ / HER2- neoadjuvant
      decisionSummary =
        'HR(+)/HER2(−) Tân bổ trợ: Ưu tiên hóa trị dày liều ddAC → Paclitaxel (hoặc TC nếu chống chỉ định Anthracycline). Nội tiết tân bổ trợ đơn thuần (AI 4–6 tháng ở đã mãn kinh) chỉ cân nhắc ở Lòng ống A nguy cơ thấp / nhiều bệnh nền không thể hóa trị.';
      pushRegimen(
        'ddac-wp',
        'preferred_nccn',
        'Phác đồ hóa trị tân bổ trợ chuẩn ưu tiên cho HR+/HER2− (ddAC × 4 → Paclitaxel hàng tuần × 12w).'
      );
      pushRegimen(
        'ddac-ddp',
        'preferred_nccn',
        'Phác đồ dày liều ddAC × 4 → ddP × 4 (hoàn tất trong 16 tuần, bắt buộc G-CSF).'
      );
      pushRegimen(
        'tc',
        form.contraindicationAnthracycline ? 'preferred_nccn' : 'alternative_byt',
        'Phác đồ không Anthracycline (Docetaxel + Cyclophosphamide × 4–6 ck).'
      );
      pushRegimen(
        'ac-taxane',
        'alternative_byt',
        'Phác đồ AC → Docetaxel / wP chuẩn BYT QĐ 3128.'
      );
      pushRegimen(
        'fec-d',
        'alternative_byt',
        'Phác đồ 3FEC → 3D theo BYT QĐ 3128.'
      );
      if (isPostMeno && !form.contraindicationAi && !isIbc) {
        pushRegimen(
          'adj-et-ai',
          'supportive_addon',
          'Tùy chọn Nội tiết tân bổ trợ (AI 4–6 tháng) nếu Lòng ống A nguy cơ thấp / lớn tuổi nhiều bệnh nền không đủ sức hóa trị.'
        );
      }
    }
  }

  // === SETTING 3: ADJUVANT UPFRONT SURGERY ===
  else if (form.setting === 'adjuvant_upfront') {
    settingHeadline = 'Giai đoạn I–III — Điều trị Bổ trợ sau Phẫu thuật ngay (BINV-5..11 & BYT)';

    // Favorable histologies (BINV-11)
    if (form.histology === 'favorable_hr_pos' && subtype.id === 'hr_pos_her2_neg') {
      const nodePos = isNodeMacroPositive(form.nStage);
      if (!nodePos) {
        decisionSummary =
          'Thể mô học tiên lượng tốt (Ống nhỏ, nhầy, mặt sàng đơn thuần >90%, HR+/HER2−, pN0/N1mi — BINV-11): KHÔNG cần hóa trị! < 1 cm cân nhắc NT giảm nguy cơ; 1–2,9 cm cân nhắc NT; ≥ 3 cm điều trị Nội tiết bổ trợ.';
        addAdjuvantEndocrineAndEscalation(false);
      } else {
        decisionSummary =
          'Thể tiên lượng tốt HR+/HER2− có di căn hạch đại thể (pN+): Nội tiết bổ trợ ± Hóa trị (TC hoặc ddAC → Paclitaxel nếu nguy cơ cao).';
        pushRegimen('tc', 'alternative_byt', 'Cân nhắc hóa trị không Anthracycline (TC × 4) nếu pN+ nguy cơ cao.');
        addAdjuvantEndocrineAndEscalation(true);
      }
    } else if (form.histology === 'favorable_tnbc' && subtype.id === 'tnbc') {
      const nodePos = isNodeMacroPositive(form.nStage);
      if (!nodePos) {
        decisionSummary =
          'Thể tiên lượng tốt bộ ba âm (Dạng tuyến nang, chế tiết, dị sản độ thấp — pN0/N1mi): Chủ yếu điều trị tại chỗ, KHÔNG cần hóa trị toàn thân thường quy.';
      } else {
        decisionSummary =
          'Thể tiên lượng tốt bộ ba âm có di căn hạch (pN+): Cân nhắc hóa trị bổ trợ (TC hoặc ddAC → Paclitaxel).';
        pushRegimen('tc', 'preferred_nccn', 'Cân nhắc hóa trị bổ trợ khi có di căn hạch pN+.');
      }
    } else if (subtype.id === 'hr_pos_her2_pos' || subtype.id === 'hr_neg_her2_pos') {
      const isT1aN0 = (form.tStage === 'T1a' || form.tStage === 'T1mi') && form.nStage === 'N0';
      const isSmallT1b =
        (form.tStage === 'T1a' && form.nStage === 'N1mi') ||
        (form.tStage === 'T1b' && (form.nStage === 'N0' || form.nStage === 'N1mi'));
      const nodeMacroPos = isNodeMacroPositive(form.nStage);

      if (isT1aN0) {
        decisionSummary =
          subtype.id === 'hr_pos_her2_pos'
            ? 'HR+/HER2+ pT1a (≤ 0,5 cm) pN0: Cân nhắc Nội tiết bổ trợ đơn thuần HOẶC cân nhắc Paclitaxel + Trastuzumab (Cat 2B; lợi ích kháng HER2 rất nhỏ ở T1mi <1 mm).'
            : 'HR−/HER2+ pT1a pN0: Cân nhắc Hóa trị (APT) + Trastuzumab (Cat 2B; lợi ích rất nhỏ ở T1mi <1 mm).';
        pushRegimen('apt', 'alternative_byt', 'Cân nhắc Cat 2B cho pT1a pN0 (độc tính tim cực thấp).');
        addAdjuvantEndocrineAndEscalation(false);
      } else if (isSmallT1b) {
        decisionSummary =
          'HER2+ pT1b (0,6–1,0 cm) pN0/N1mi hoặc pT1a pN1mi: Ưu tiên APT (Paclitaxel hàng tuần × 12 tuần + Trastuzumab đủ 1 năm) ± Nội tiết nếu HR+.';
        pushRegimen('apt', 'preferred_nccn', 'Chuẩn vàng xuống thang (APT) cho HER2+ u ≤1 cm hạch âm/vi di căn.');
        addAdjuvantEndocrineAndEscalation(false);
      } else if (!nodeMacroPos) {
        decisionSummary =
          'HER2+ pT1c–pT3 (> 1 cm) pN0/N1mi: Bắt buộc Hóa trị + Trastuzumab (Cat 1) (± Pertuzumab nếu pT2–T3) + Nội tiết nếu HR+.';
        if (form.tStage === 'T1c') {
          pushRegimen('apt', 'preferred_nccn', 'Lựa chọn chuẩn ít độc tính cho pT1c (1,1–2 cm) pN0.');
          pushRegimen('tch', 'preferred_nccn', 'Phác đồ TCH × 6 không Anthracycline (Cat 1).');
        } else {
          pushRegimen('tchp', 'preferred_nccn', 'Ưu tiên cho pT2–T3 (>2 cm) pN0: TCHP × 6 chu kỳ.');
          pushRegimen('tch', 'preferred_nccn', 'Phác đồ TCH × 6 (Cat 1) khi không dùng Pertuzumab.');
        }
        pushRegimen('ac-thp', 'alternative_byt', 'Thay thế ddAC/AC → Taxane + Trastuzumab (± Pertuzumab).');
        addAdjuvantEndocrineAndEscalation(true);
      } else {
        // pN+ (>= 1 macro node)
        decisionSummary =
          'HER2+ có hạch dương tính (pN+ ≥ 1 hạch > 2 mm): Ưu tiên Cat 1 Preferred Hóa trị + Pertuzumab + Trastuzumab (APHINITY) + Nội tiết nếu HR+. Cân nhắc Neratinib 1 năm sau Trastuzumab ở HR+/HER2+ nguy cơ cao.';
        pushRegimen('tchp', 'preferred_nccn', 'Cat 1 Preferred (APHINITY): TCHP × 6 → Duy trì Trastuzumab + Pertuzumab đủ 1 năm.');
        pushRegimen('ac-thp', 'preferred_nccn', 'Cat 1 thay thế: ddAC/AC × 4 → Taxane + Trastuzumab + Pertuzumab đủ 1 năm.');
        pushRegimen('tch', 'alternative_byt', 'Phù hợp BYT QĐ 3128 khi chưa tiếp cận Pertuzumab (Cat 1 Hóa trị + Trastuzumab).');
        if (subtype.id === 'hr_pos_her2_pos') {
          pushRegimen('adj-neratinib', 'supportive_addon', 'Cân nhắc tăng cường Neratinib 1 năm sau khi hoàn tất Trastuzumab ở HR+/HER2+ pN+ nguy cơ cao.');
        }
        addAdjuvantEndocrineAndEscalation(true);
      }
    } else if (subtype.id === 'tnbc') {
      const isT1aN0 = (form.tStage === 'T1a' || form.tStage === 'T1mi') && form.nStage === 'N0';
      const isT1b =
        (form.tStage === 'T1a' && form.nStage === 'N1mi') ||
        (form.tStage === 'T1b' && (form.nStage === 'N0' || form.nStage === 'N1mi'));

      if (isT1aN0) {
        decisionSummary =
          'TNBC pT1a pN0: KHÔNG điều trị hóa trị bổ trợ thường quy (chỉ cân nhắc Cat 2B nếu bệnh nhân rất trẻ / độ mô học cao).';
        pushRegimen('tc', 'alternative_byt', 'Chỉ cân nhắc Cat 2B trong trường hợp đặc biệt (rất trẻ, G3).');
      } else {
        decisionSummary = isT1b
          ? 'TNBC pT1b (0,6–1,0 cm) hoặc pT1a pN1mi: Cân nhắc Hóa trị bổ trợ (TC × 4 hoặc ddAC → Paclitaxel).'
          : 'TNBC pT1c–pT3 hoặc pN+: BẮT BUỘC Hóa trị bổ trợ (Cat 1: ddAC → Paclitaxel hoặc TC) + Olaparib 1 năm nếu gBRCA1/2(+) đạt tiêu chí OlympiA (≥pT2 hoặc ≥pN1).';
        pushRegimen('ddac-wp', 'preferred_nccn', 'Ưu tiên hàng đầu NCCN (ddAC × 4 → Paclitaxel hàng tuần × 12w).');
        pushRegimen('ddac-ddp', 'preferred_nccn', 'Ưu tiên NCCN (ddAC × 4 → ddP × 4).');
        pushRegimen('tc', form.contraindicationAnthracycline ? 'preferred_nccn' : 'preferred_nccn', 'Phác đồ không Anthracycline (TC × 4–6 ck).');
        pushRegimen('ac-taxane', 'alternative_byt', 'Phác đồ chuẩn BYT QĐ 3128 (AC → Docetaxel / wP).');
        pushRegimen('cmf', 'alternative_byt', 'Lựa chọn thay thế khi chống chỉ định cả Anthracycline và Taxane.');
        if (
          form.gBrcaMutated &&
          (isTumorGeT2(form.tStage) || isNodeMacroPositive(form.nStage))
        ) {
          pushRegimen(
            'adj-olaparib',
            'supportive_addon',
            'TNBC gBRCA1/2(+) đạt tiêu chí OlympiA (≥pT2 hoặc ≥pN1): Olaparib 300 mg × 2/ngày × 1 năm sau hoàn tất xạ trị (Cat 1).'
          );
        }
      }
    } else {
      // HR+ / HER2- upfront surgery
      const isT1aN0 = (form.tStage === 'T1a' || form.tStage === 'T1mi') && form.nStage === 'N0';
      const rs = parseClinicalNumber(form.oncotypeRs);
      const ki67 = parseClinicalNumber(form.ki67Pct);
      const stGallenHigh =
        form.grade === 3 ||
        form.prStatus !== 'high_ge20' ||
        (ki67 !== null && ki67 >= 20) ||
        form.mammaPrint === 'high';

      if (isT1aN0) {
        decisionSummary =
          'HR+/HER2− pT1a pN0: Chỉ cân nhắc Nội tiết bổ trợ (Cat 2B), không cần hóa trị.';
        addAdjuvantEndocrineAndEscalation(false);
      } else if (isNodeGe4(form.nStage)) {
        decisionSummary =
          'HR+/HER2− pN2–pN3 (≥ 4 hạch dương tính): BẮT BUỘC Hóa trị → Nội tiết (Cat 1) + xem xét CDK4/6i bổ trợ (Abemaciclib 2 năm / Ribociclib 3 năm) và Olaparib 1 năm nếu gBRCA1/2(+).';
        pushRegimen('ddac-wp', 'preferred_nccn', 'Cat 1 cho pN2–N3: ddAC → Paclitaxel hàng tuần.');
        pushRegimen('ddac-ddp', 'preferred_nccn', 'Cat 1 dày liều: ddAC → ddP.');
        pushRegimen('tc', form.contraindicationAnthracycline ? 'preferred_nccn' : 'alternative_byt', 'TC × 6 ck nếu chống chỉ định Anthracycline.');
        pushRegimen('ac-taxane', 'alternative_byt', 'AC → Docetaxel / wP (BYT QĐ 3128).');
        pushRegimen('fec-d', 'alternative_byt', '3FEC → 3D (BYT QĐ 3128).');
        addAdjuvantEndocrineAndEscalation(true);
      } else {
        // pT1b-T3 pN0 / pN1mi / pN1 (1-3 nodes)
        let recommendChemo = false;
        let chemoNote = '';

        if (isPostMeno) {
          if (rs !== null) {
            if (rs >= 26) {
              recommendChemo = true;
              chemoNote = `Đã mãn kinh, Oncotype DX RS = ${formatViNumber(rs, 0)} (≥ 26) → BẮT BUỘC Hóa trị → Nội tiết (Cat 1 — TAILORx/RxPONDER).`;
            } else {
              recommendChemo = false;
              chemoNote = `Đã mãn kinh, Oncotype DX RS = ${formatViNumber(rs, 0)} (< 26) → Nội tiết đơn thuần an toàn miễn hóa trị (Cat 1 — TAILORx/RxPONDER)!`;
            }
          } else if (stGallenHigh || subtype.isErLowPositive) {
            recommendChemo = true;
            chemoNote =
              'Chưa có Oncotype DX — theo St. Gallen 2015 / BYT QĐ 3128 xếp Lòng ống B nguy cơ cao (G3, Ki-67 ≥20%, PR thấp hoặc MammaPrint High) → Hóa trị → Nội tiết.';
          } else {
            recommendChemo = false;
            chemoNote =
              'Chưa có Oncotype DX — theo St. Gallen 2015 / BYT QĐ 3128 xếp Lòng ống A nguy cơ thấp → Nội tiết bổ trợ đơn thuần (khuyến cáo làm Oncotype DX Cat 1 nếu cân nhắc hóa trị).';
          }
        } else {
          // Premenopausal or Male
          if (form.nStage === 'N1' || form.nStage === 'N1mi') {
            recommendChemo = rs === null ? true : rs >= 16;
            chemoNote =
              rs !== null && rs < 16
                ? `Chưa mãn kinh pN1/N1mi với RS = ${formatViNumber(rs, 0)} thấp: cân nhắc OFS + Nội tiết hoặc Hóa trị → Nội tiết ± OFS (RxPONDER).`
                : 'Chưa mãn kinh pN1 (1–3 hạch) / pN1mi: Khuyến cáo Hóa trị → Nội tiết ± OFS (hoặc OFS + Nội tiết nếu nguy cơ thấp).';
          } else if (rs !== null) {
            if (rs >= 26) {
              recommendChemo = true;
              chemoNote = `Chưa mãn kinh pN0, RS = ${formatViNumber(rs, 0)} (≥ 26) → BẮT BUỘC Hóa trị → Nội tiết ± OFS (Cat 1).`;
            } else if (rs >= 16) {
              recommendChemo = true;
              chemoNote = `Chưa mãn kinh pN0, RS = ${formatViNumber(rs, 0)} (16–25) → Cân nhắc Hóa trị → Nội tiết ± OFS HOẶC OFS + Tamoxifen/AI (TAILORx).`;
            } else {
              recommendChemo = false;
              chemoNote = `Chưa mãn kinh pN0, RS = ${formatViNumber(rs, 0)} (≤ 15) → Miễn hóa trị, dùng Nội tiết ± OFS (TAILORx).`;
            }
          } else if (stGallenHigh || subtype.isErLowPositive) {
            recommendChemo = true;
            chemoNote =
              'Chưa mãn kinh (chưa có Oncotype DX), phân nhóm Lòng ống B nguy cơ cao → Hóa trị → Nội tiết ± OFS.';
          } else {
            recommendChemo = false;
            chemoNote =
              'Chưa mãn kinh pN0, phân nhóm Lòng ống A nguy cơ thấp → Nội tiết bổ trợ (cân nhắc Oncotype DX nếu muốn khẳng định bỏ hóa trị).';
          }
        }

        decisionSummary = chemoNote;
        if (recommendChemo) {
          pushRegimen('ddac-wp', 'preferred_nccn', 'Ưu tiên NCCN cho HR+/HER2− nguy cơ cao (ddAC → Paclitaxel hàng tuần).');
          pushRegimen('tc', 'preferred_nccn', 'Ưu tiên không Anthracycline (TC × 4–6 ck — tối ưu pN0/pN1 hoặc nguy cơ tim).');
          pushRegimen('ddac-ddp', 'alternative_byt', 'Lựa chọn dày liều ddAC → ddP.');
          pushRegimen('ac-taxane', 'alternative_byt', 'AC → Docetaxel / wP (BYT QĐ 3128).');
          pushRegimen('cmf', 'alternative_byt', 'CMF (nếu chống chỉ định Anthracycline & Taxane; dùng được song song xạ trị).');
        }
        const highRiskOfs =
          recommendChemo ||
          isNodeMacroPositive(form.nStage) ||
          form.grade === 3 ||
          (metrics.ageYears !== null && metrics.ageYears < 35);
        addAdjuvantEndocrineAndEscalation(highRiskOfs);
      }
    }
  }

  // === SETTING 4: POST-NAC pCR (ypT0/Tis ypN0) ===
  else if (form.setting === 'adjuvant_post_nac_pcr') {
    settingHeadline = 'Bổ trợ sau Tân bổ trợ — Đạt Đáp ứng Hoàn toàn (pCR · ypT0/Tis ypN0 · BINV-16)';

    if (subtype.id === 'hr_pos_her2_pos' || subtype.id === 'hr_neg_her2_pos') {
      decisionSummary = form.initialNodePositivePreNac
        ? 'HER2(+) đạt pCR nhưng ban đầu cN+: Hoàn tất đủ 1 năm Pertuzumab + Trastuzumab (Cat 1) + Nội tiết nếu HR+.'
        : 'HER2(+) đạt pCR (cN0 ban đầu): Hoàn tất đủ 1 năm Trastuzumab (Cat 1; ± Pertuzumab) + Nội tiết nếu HR+.';
      pushRegimen(
        'post-nac-hp',
        'preferred_nccn',
        'Hoàn tất tổng cộng 1 năm (18 ck) Trastuzumab ± Pertuzumab (bắt buộc kèm Pertuzumab nếu cN+ ban đầu).'
      );
      addAdjuvantEndocrineAndEscalation(true);
    } else if (subtype.id === 'tnbc') {
      if (form.priorNeoadjuvantPembro) {
        decisionSummary =
          'TNBC đạt pCR sau phác đồ KEYNOTE-522: Tiếp tục hoàn tất Pembrolizumab bổ trợ đủ 9 chu kỳ (Cat 1).';
        pushRegimen(
          'adj-pembro',
          'preferred_nccn',
          'Hoàn tất 9 chu kỳ Pembrolizumab bổ trợ (200 mg q21d hoặc 400 mg q6w) theo KEYNOTE-522.'
        );
      } else {
        decisionSummary =
          'TNBC đạt pCR sau hóa trị tân bổ trợ đơn thuần (không có Pembrolizumab trước mổ): Theo dõi định kỳ, không cần hóa trị bổ trợ thêm.';
      }
    } else {
      decisionSummary =
        'HR+/HER2− đạt pCR sau tân bổ trợ: Nội tiết bổ trợ (Cat 1); cân nhắc Ribociclib (NATALEE) nếu đạt tiêu chí ban đầu (BINV-K).';
      addAdjuvantEndocrineAndEscalation(true);
    }
  }

  // === SETTING 5: POST-NAC RESIDUAL DISEASE (ypT1-4 or ypN+) ===
  else if (form.setting === 'adjuvant_post_nac_residual') {
    settingHeadline = 'Bổ trợ sau Tân bổ trợ — Còn U Xâm nhập Tồn dư (ypT1–4 / ypN+ · BINV-16)';

    if (subtype.id === 'hr_pos_her2_pos' || subtype.id === 'hr_neg_her2_pos') {
      if (form.postNacHighRiskDb05) {
        decisionSummary =
          'HER2(+) còn u tồn dư NGUY CƠ TÁI PHÁT CAO (cT4/cN2–3 ban đầu HOẶC còn ypN1–3): Đột phá NCCN v2.2026 Cat 1 là T-DXd × 14 chu kỳ HOẶC T-DM1 × 14 chu kỳ (KATHERINE) + Nội tiết nếu HR+.';
        pushRegimen(
          'post-nac-tdxd',
          'preferred_nccn',
          'MỚI NCCN v2.2026 (Cat 1): Dành cho tồn dư nguy cơ tái phát cao (cT4 / cN2–3 ban đầu hoặc còn hạch ypN1–3 sau NAC).'
        );
        pushRegimen(
          'post-nac-tdm1',
          form.hasIldHistory ? 'preferred_nccn' : 'preferred_nccn',
          'Chuẩn KATHERINE Cat 1 (và ưu tiên thay thế nếu BN có nguy cơ/tiền sử ILD hoặc theo BYT QĐ 3128).'
        );
      } else {
        decisionSummary =
          'HER2(+) còn u tồn dư (cT1–3 N0–1 và ypN0): Chuẩn vàng Cat 1 là T-DM1 × 14 chu kỳ (KATHERINE) + Nội tiết nếu HR+.';
        pushRegimen(
          'post-nac-tdm1',
          'preferred_nccn',
          'Chuẩn KATHERINE Cat 1 (3,6 mg/kg q21d × 14 chu kỳ; nếu không dung nạp → hoàn tất 1 năm H ± P).'
        );
      }
      addAdjuvantEndocrineAndEscalation(true);
    } else if (subtype.id === 'tnbc') {
      decisionSummary =
        'TNBC còn u tồn dư sau tân bổ trợ: Tiếp tục Pembrolizumab bổ trợ (Cat 1, nếu đã dùng KN-522) VÀ/HOẶC Olaparib 1 năm (nếu gBRCA1/2+, Cat 1) VÀ/HOẶC Capecitabine 6–8 chu kỳ (CREATE-X — dùng sau xạ trị).';
      if (form.priorNeoadjuvantPembro) {
        pushRegimen(
          'adj-pembro',
          'preferred_nccn',
          'Tiếp tục đủ 9 chu kỳ Pembrolizumab bổ trợ (Cat 1 — KEYNOTE-522).'
        );
      }
      if (form.gBrcaMutated) {
        pushRegimen(
          'adj-olaparib',
          'preferred_nccn',
          'TNBC gBRCA1/2(+) còn bệnh tồn dư sau NAC: Olaparib 300 mg × 2/ngày × 1 năm sau xạ trị (Cat 1 — OlympiA).'
        );
      }
      pushRegimen(
        'adj-capecitabine',
        form.priorNeoadjuvantPembro || form.gBrcaMutated
          ? 'alternative_byt'
          : 'preferred_nccn',
        'Capecitabine 6–8 chu kỳ (CREATE-X — chuẩn BYT QĐ 3128 & NCCN sau khi hoàn tất xạ trị).'
      );
    } else {
      decisionSummary =
        'HR+/HER2− còn u tồn dư sau tân bổ trợ: Nội tiết bổ trợ (Cat 1) + cân nhắc Abemaciclib (2 năm) / Ribociclib (3 năm) + Olaparib 1 năm nếu gBRCA1/2(+) kèm CPS+EG ≥ 3 (KHÔNG dùng đồng thời Olaparib & CDK4/6i!).';
      addAdjuvantEndocrineAndEscalation(true);
    }
  }

  // === SETTINGS 6–8: METASTATIC STAGE IV (BƯỚC 1 / BƯỚC 2 / BƯỚC 3+) ===
  else {
    // Step 0: Bone-modifying agents for EVERY subtype with bone metastases
    if (form.hasBoneMets) {
      boneModifyingRegimen = buildComputedRegimen(
        REGIMEN_TEMPLATES['bone-modifying-mbc'],
        'supportive_addon',
        'Bước 0 bắt buộc (Cat 1) cho MỌI phân nhóm có di căn xương — kèm Calci + Vitamin D3 & khám nha khoa phòng ONJ.',
        metrics
      );
    }

    const lineLabel =
      form.setting === 'metastatic_1l'
        ? 'Bước 1'
        : form.setting === 'metastatic_2l'
          ? 'Bước 2'
          : 'Bước 3+ / Bước 4+';

    // --- 5.1 HR+ / HER2- METASTATIC ---
    if (subtype.id === 'hr_pos_her2_neg') {
      settingHeadline = `Giai đoạn IV / Tái phát không mổ được — HR(+) / HER2(−) · ${lineLabel}`;

      if (form.visceralCrisis || form.endocrineResistant) {
        if (form.setting === 'metastatic_1l') {
          decisionSummary = form.gBrcaMutated
            ? 'HR+/HER2− Khủng hoảng tạng / Kháng nội tiết (Bước 1) có gBRCA1/2(+): Ưu tiên PARPi (Olaparib/Talazoparib — Cat 1) hoặc Hóa trị toàn thân (đa hóa chất nếu khủng hoảng tạng cấp).'
            : 'HR+/HER2− Khủng hoảng tạng / Kháng nội tiết (Bước 1): Hóa trị toàn thân (Cat 1 — đa hóa chất nếu khủng hoảng tạng cấp cần thu nhỏ nhanh, đơn hóa chất tuần tự nếu không cấp).';
          if (form.gBrcaMutated || form.gPalb2Mutated) {
            pushRegimen('mbc-parpi', 'preferred_nccn', 'gBRCA1/2(+) (Cat 1) / gPALB2(+) (Cat 2A): PARPi đường uống hiệu lực cao.');
          }
          if (form.visceralCrisis) {
            pushRegimen('mbc-chemo-combo', 'preferred_nccn', 'Khủng hoảng tạng cấp cần đáp ứng thu nhỏ khối u nhanh.');
            pushRegimen('mbc-chemo-single', 'alternative_byt', 'Đơn hóa chất tuần tự khi có thể kiểm soát không cần đa chất.');
          } else {
            pushRegimen('mbc-chemo-single', 'preferred_nccn', 'Cat 1: Đơn hóa chất tuần tự tối ưu chất lượng sống.');
            pushRegimen('mbc-chemo-combo', 'alternative_byt', 'Đa hóa chất khi cần tốc độ đáp ứng nhanh.');
          }
          if (form.her2Status === 'low_1_2ishneg' || form.her2Status === 'ultralow_0plus') {
            pushRegimen(
              'mbc-tdxd',
              'alternative_byt',
              `Bệnh nhân có ${subtype.her2SpectrumLabel} (nếu đã qua ≥ 1 bước nội tiết): Cân nhắc T-DXd (DESTINY-Breast06).`
            );
          }
        } else {
          decisionSummary =
            'HR+/HER2− Kháng nội tiết / Sau hóa trị (Bước 2+): Dẫn hướng theo phổ HER2 (HER2-low/ultralow → T-DXd Cat 1) và ADC TROP-2 (Sacituzumab govitecan Cat 1 / Dato-DXd) hoặc Hóa trị tuần tự.';
          if (form.her2Status === 'low_1_2ishneg') {
            pushRegimen('mbc-tdxd', 'preferred_nccn', 'Cat 1 Preferred cho HER2-low (1+ hoặc 2+/ISH−) — DESTINY-Breast04/06.');
          } else if (form.her2Status === 'ultralow_0plus') {
            pushRegimen('mbc-tdxd', 'preferred_nccn', 'HER2-ultralow (0+): Chỉ định T-DXd (DESTINY-Breast06, Other recommended).');
          }
          pushRegimen('mbc-sg', 'preferred_nccn', 'Cat 1 Preferred cho HR+/HER2− kháng nội tiết / HER2-null hoặc không dùng được T-DXd.');
          pushRegimen('mbc-dato-dxd', 'alternative_byt', 'Datopotamab deruxtecan (Dato-DXd 6 mg/kg q21d) thay thế.');
          if (form.gBrcaMutated || form.gPalb2Mutated) {
            pushRegimen('mbc-parpi', 'preferred_nccn', 'PARPi cho đột biến dòng mầm gBRCA1/2(+) / gPALB2(+).');
          }
          pushRegimen('mbc-chemo-single', 'alternative_byt', 'Đơn hóa chất tuần tự (phù hợp BYT QĐ 3128).');
        }
      } else if (form.setting === 'metastatic_1l') {
        if (!isPostMeno && !isMale) {
          alerts.push({
            id: 'mbc-ofs-required',
            level: 'amber',
            title: 'Chưa mãn kinh GĐ IV HR+: Bắt buộc OFS / Cắt buồng trứng!',
            detail:
              'Phối hợp Goserelin / Leuprolide / Triptorelin hoặc cắt buồng trứng để áp dụng toàn bộ phác đồ nội tiết + CDK4/6i như đã mãn kinh.',
          });
        }
        if (form.earlyRelapseLe12m) {
          decisionSummary = form.pik3caMutated
            ? 'HR+/HER2− Bước 1 tái phát ≤ 12 tháng sau nội tiết bổ trợ + PIK3CA(+): Đột phá Cat 1 mới NCCN v2.2026 là Fulvestrant + Inavolisib + Palbociclib (INAVO120) HOẶC Fulvestrant + CDK4/6i.'
            : 'HR+/HER2− Bước 1 tái phát ≤ 12 tháng sau nội tiết bổ trợ: Ưu tiên Cat 1 Fulvestrant + CDK4/6i (Ribociclib / Abemaciclib / Palbociclib).';
          if (form.pik3caMutated) {
            pushRegimen('mbc-inavo-palbo-fulv', 'preferred_nccn', 'MỚI NCCN v2.2026 (Cat 1 Preferred — INAVO120): Dành riêng cho tái phát ≤12 tháng kèm đột biến PIK3CA.');
          }
          pushRegimen('mbc-fulv-cdk46', 'preferred_nccn', 'Cat 1 Preferred: Fulvestrant + Ribociclib / Abemaciclib / Palbociclib.');
          pushRegimen('mbc-chemo-single', 'alternative_byt', 'Thay thế BYT nếu nghi ngờ kháng nội tiết sớm.');
        } else {
          decisionSummary =
            'HR+/HER2− Bước 1 (chưa dùng nội tiết trong 12 tháng qua, không khủng hoảng tạng): Ưu tiên Cat 1 AI + CDK4/6i (Ribociclib 600 mg [Cat 1], Abemaciclib 150 mg × 2, hoặc Palbociclib 125 mg).';
          if (!form.contraindicationAi) {
            pushRegimen('mbc-ai-cdk46', 'preferred_nccn', 'Cat 1 Preferred Bước 1: AI + Ribociclib (600 mg/ngày N1–21) / Abemaciclib / Palbociclib.');
          } else {
            pushRegimen('mbc-fulv-cdk46', 'preferred_nccn', 'Chống chỉ định AI → dùng Fulvestrant + CDK4/6i (Cat 1).');
          }
          pushRegimen('mbc-et-alt', 'alternative_byt', 'Thay thế BYT QĐ 3128: Fulvestrant ± AI (Cat 1), AI đơn trị (BN yếu) hoặc Tamoxifen.');
        }
      } else {
        // Metastatic 2L / 3L+ HR+/HER2- endocrine sensitive / biomarker-guided
        decisionSummary =
          'HR+/HER2− Bước 2+: Dẫn hướng hoàn toàn theo dấu ấn phân tử (PIK3CA → Alpelisib/Capivasertib; AKT1/PTEN → Capivasertib; ESR1 → Elacestrant/Imlunestrant; HER2-low/ultralow → T-DXd; không đột biến → Everolimus + Nội tiết).';
        if (form.cdk46iNaiveIn2L) {
          pushRegimen('mbc-fulv-cdk46', 'preferred_nccn', 'Chưa dùng CDK4/6i trước đó → Fulvestrant + CDK4/6i (Cat 1 Preferred).');
        }
        if (form.pik3caMutated) {
          pushRegimen('mbc-capivasertib-fulv', 'preferred_nccn', 'Cat 1 cho đột biến PIK3CA (ít tăng đường huyết hơn Alpelisib).');
          pushRegimen('mbc-alpelisib-fulv', 'preferred_nccn', 'Cat 1 cho đột biến PIK3CA (SOLAR-1).');
        }
        if (form.akt1OrPtenAltered) {
          pushRegimen('mbc-capivasertib-fulv', 'preferred_nccn', 'Cat 1 Preferred duy nhất phủ AKT1 / mất PTEN (CAPItello-291).');
        }
        if (form.esr1Mutated) {
          pushRegimen('mbc-esr1-serd', 'preferred_nccn', 'Đột biến ESR1 (ưu tiên ctDNA): Elacestrant 345 mg/ngày hoặc Imlunestrant 400 mg/ngày (± Abemaciclib — mới 2026).');
        }
        if (form.gBrcaMutated || form.gPalb2Mutated) {
          pushRegimen('mbc-parpi', 'preferred_nccn', 'Đột biến dòng mầm gBRCA1/2(+) (Cat 1) hoặc gPALB2(+) (Cat 2A).');
        }
        if (form.her2Status === 'low_1_2ishneg' || form.her2Status === 'ultralow_0plus') {
          pushRegimen(
            'mbc-tdxd',
            form.setting === 'metastatic_3l_plus' ? 'preferred_nccn' : 'alternative_byt',
            `Phổ ${subtype.her2SpectrumLabel}: T-DXd 5,4 mg/kg q21d (DESTINY-Breast06 / 04).`
          );
        }
        pushRegimen(
          'mbc-everolimus-et',
          !form.pik3caMutated && !form.akt1OrPtenAltered && !form.esr1Mutated && !form.cdk46iNaiveIn2L
            ? 'preferred_nccn'
            : 'alternative_byt',
          'Không có đột biến đích hoặc sẵn có tại Việt Nam (BYT): Everolimus 10 mg/ngày + Exemestane / Fulvestrant / Tamoxifen.'
        );
        if (form.setting === 'metastatic_3l_plus') {
          pushRegimen('mbc-sg', 'alternative_byt', 'Sacituzumab govitecan (Cat 1 sau nội tiết & hóa trị).');
          pushRegimen('mbc-dato-dxd', 'alternative_byt', 'Datopotamab deruxtecan (Dato-DXd 6 mg/kg q21d).');
          pushRegimen('mbc-chemo-single', 'alternative_byt', 'Đơn hóa chất tuần tự (BYT QĐ 3128).');
        }
        pushRegimen('mbc-et-alt', 'alternative_byt', 'Lựa chọn thay thế khác: Abemaciclib đơn trị 200 mg × 2/ngày, Fulvestrant hoặc đổi nội tiết.');
      }
    }

    // --- 5.2 TNBC METASTATIC ---
    else if (subtype.id === 'tnbc') {
      settingHeadline = `Giai đoạn IV / Tái phát không mổ được — Bộ ba Âm tính (TNBC) · ${lineLabel}`;

      if (form.setting === 'metastatic_1l') {
        if (form.pdL1Status === 'cps_ge10') {
          decisionSummary =
            'mTNBC Bước 1 có PD-L1 CPS ≥ 10 (22C3, bất kể BRCA): Ưu tiên Cat 1 Sacituzumab govitecan + Pembrolizumab (Mới NCCN v2.2026) HOẶC Hóa trị (nab-Paclitaxel / Paclitaxel / Carbo+Gem) + Pembrolizumab (Cat 1).';
          pushRegimen('mbc-sg-pembro', 'preferred_nccn', 'MỚI NCCN v2.2026 (Cat 1 Preferred): Sacituzumab govitecan + Pembrolizumab cho CPS ≥ 10.');
          pushRegimen('mbc-pembro-chemo', 'preferred_nccn', 'Chuẩn Cat 1 (KEYNOTE-355): Pembrolizumab + nab-Paclitaxel / Paclitaxel / Carbo+Gem.');
          pushRegimen('mbc-atezo-nabpac', 'alternative_byt', 'Đối chiếu BYT QĐ 3128 (nếu PD-L1 IC ≥ 1%): Atezolizumab + nab-Paclitaxel.');
          pushRegimen('mbc-chemo-single', 'alternative_byt', 'Hóa trị đơn chất tuần tự nếu không tiếp cận miễn dịch/ADC.');
        } else if (form.gBrcaMutated || form.gPalb2Mutated) {
          decisionSummary =
            'mTNBC Bước 1 (PD-L1 CPS < 10) có đột biến gBRCA1/2(+) / gPALB2(+): Ưu tiên Cat 1 PARPi (Olaparib / Talazoparib) HOẶC Platinum (Carboplatin AUC 6 / Cisplatin 75 mg/m² — trùng khớp BYT QĐ 3128).';
          pushRegimen('mbc-parpi', 'preferred_nccn', 'Cat 1 Preferred cho gBRCA1/2(+) (Olaparib / Talazoparib); Cat 2A cho gPALB2(+) (Olaparib).');
          pushRegimen('mbc-platinum', 'preferred_nccn', 'Cat 1 Preferred & chuẩn BYT QĐ 3128: Carboplatin AUC 6 hoặc Cisplatin 75 mg/m².');
          if (form.pdL1Status === 'ic_ge1_byt') {
            pushRegimen('mbc-atezo-nabpac', 'alternative_byt', 'BYT QĐ 3128 (PD-L1 IC ≥ 1%): Atezolizumab + nab-Paclitaxel.');
          }
          pushRegimen('mbc-sg', 'alternative_byt', 'Sacituzumab govitecan (ADC TROP-2) lựa chọn bước sau/thay thế.');
        } else {
          decisionSummary =
            'mTNBC Bước 1 (PD-L1 CPS < 10, không gBRCA1/2): Đột phá NCCN v2.2026 Preferred là Sacituzumab govitecan (Cat 1) hoặc Datopotamab deruxtecan (Dato-DXd), hoặc Hóa trị toàn thân (BYT QĐ 3128 ưu tiên đơn hóa chất tuần tự).';
          pushRegimen('mbc-sg', 'preferred_nccn', 'MỚI NCCN v2.2026 (Cat 1 Preferred): Sacituzumab govitecan 10 mg/kg N1,8 q21d ngay Bước 1.');
          pushRegimen('mbc-dato-dxd', 'preferred_nccn', 'MỚI NCCN v2.2026 (Preferred): Datopotamab deruxtecan 6 mg/kg N1 q21d ngay Bước 1.');
          if (form.pdL1Status === 'ic_ge1_byt') {
            pushRegimen('mbc-atezo-nabpac', 'alternative_byt', 'BYT QĐ 3128 cho PD-L1 IC ≥ 1%: Atezolizumab + nab-Paclitaxel.');
          }
          if (form.visceralCrisis) {
            pushRegimen('mbc-chemo-combo', 'preferred_nccn', 'Khủng hoảng tạng cấp cần đáp ứng nhanh (nếu chưa tiếp cận ADC).');
          }
          pushRegimen('mbc-chemo-single', 'alternative_byt', 'Chuẩn BYT QĐ 3128: Đơn hóa chất tuần tự (Paclitaxel, Capecitabine, Eribulin, Gemcitabine, Vinorelbine, Anthracycline).');
        }
      } else {
        decisionSummary =
          'mTNBC Bước 2+: Ưu tiên Sacituzumab govitecan (Cat 1), PARPi (nếu gBRCA1/2+), T-DXd (nếu HER2-low 1+/2+ISH−), Dato-DXd hoặc Hóa trị chuyển bước tuần tự / Metronomic (BYT).';
        if (form.gBrcaMutated || form.gPalb2Mutated) {
          pushRegimen('mbc-parpi', 'preferred_nccn', 'Cat 1 cho gBRCA1/2(+) nếu chưa dùng PARPi ở bước 1.');
        }
        pushRegimen('mbc-sg', 'preferred_nccn', 'Cat 1 Preferred (ASCENT): Sacituzumab govitecan 10 mg/kg N1,8 q21d.');
        if (form.her2Status === 'low_1_2ishneg') {
          pushRegimen('mbc-tdxd', 'preferred_nccn', 'TNBC HER2-low (1+ hoặc 2+/ISH−): T-DXd 5,4 mg/kg q21d (DESTINY-Breast04).');
        }
        pushRegimen('mbc-dato-dxd', 'alternative_byt', 'Datopotamab deruxtecan (Dato-DXd 6 mg/kg q21d).');
        pushRegimen('mbc-platinum', 'alternative_byt', 'Platinum (Carboplatin AUC 6 / Cisplatin) nếu chưa dùng.');
        pushRegimen('mbc-chemo-single', 'alternative_byt', 'Hóa trị đơn chất tuần tự / Metronomic (BYT QĐ 3128).');
      }
    }

    // --- 5.3 HER2+ METASTATIC ---
    else {
      settingHeadline = `Giai đoạn IV / Tái phát không mổ được — ${subtype.nccnLabel} · ${lineLabel}`;

      if (form.setting === 'metastatic_1l') {
        if (form.earlyRelapseLe12m) {
          decisionSummary =
            'HER2(+) tái phát nhanh (≤ 6 tháng sau bổ trợ / ≤ 12 tháng sau Pertuzumab): Cân nhắc nhảy thẳng T-DXd ngay Bước 1 (hoặc Tucatinib + Capecitabine + Trastuzumab nếu di căn não hoạt động)!';
          if (form.hasBrainMets) {
            pushRegimen('mbc-tucatinib', 'preferred_nccn', 'Ưu tiên số 1 khi tái phát nhanh kèm DI CĂN NÃO tiến triển (HER2CLIMB).');
          }
          pushRegimen('mbc-tdxd', 'preferred_nccn', 'Tái phát nhanh sau kháng HER2 bổ trợ: cân nhắc T-DXd ngay Bước 1.');
          pushRegimen('mbc-thp', 'alternative_byt', 'THP → Duy trì HP (CLEOPATRA).');
        } else {
          decisionSummary =
            subtype.id === 'hr_pos_her2_pos'
              ? 'HER2(+)/HR(+) Bước 1: Chuẩn Cat 1 Docetaxel/Paclitaxel + Pertuzumab + Trastuzumab → Duy trì HP + AI ± Palbociclib (cập nhật NCCN 2026 — PATINA). Lựa chọn mới 2026: T-DXd + Pertuzumab (DESTINY-Breast09).'
              : 'HER2(+) Bước 1: Chuẩn Cat 1 Docetaxel/Paclitaxel + Pertuzumab + Trastuzumab → Duy trì HP. Lựa chọn mới 2026: T-DXd + Pertuzumab (DESTINY-Breast09).';
          pushRegimen('mbc-thp', 'preferred_nccn', 'Cat 1 Preferred Bước 1 (CLEOPATRA / PATINA): Taxane + Pertuzumab + Trastuzumab → Duy trì HP (+ AI ± Palbo nếu HR+).');
          pushRegimen('mbc-tdxd-p', 'alternative_byt', 'MỚI 2026 (Other recommended — DESTINY-Breast09): T-DXd + Pertuzumab.');
          if (subtype.id === 'hr_pos_her2_pos') {
            pushRegimen('mbc-et-alt', 'supportive_addon', 'Nếu HR+/HER2+ diễn tiến chậm hoặc chống chỉ định hóa trị: AI / Fulvestrant / Tamoxifen ± Trastuzumab / Lapatinib.');
          }
        }
      } else if (form.setting === 'metastatic_2l') {
        if (form.hasBrainMets) {
          decisionSummary =
            'HER2(+) Bước 2 có DI CĂN NÃO / CNS TIẾN TRIỂN: Ưu tiên số 1 là Tucatinib + Capecitabine + Trastuzumab (Cat 1 Preferred — HER2CLIMB) bên cạnh T-DXd (Cat 1 Preferred — DESTINY-Breast03/12).';
          pushRegimen('mbc-tucatinib', 'preferred_nccn', 'Ưu tiên SỐ 1 khi có di căn não / CNS tiến triển (Cat 1 Preferred — HER2CLIMB).');
          pushRegimen('mbc-tdxd', 'preferred_nccn', 'Cat 1 Preferred Bước 2 HER2+ (DESTINY-Breast03; hiệu quả nội sọ tốt nếu không có ILD).');
        } else {
          decisionSummary =
            'HER2(+) Bước 2: Ưu tiên hàng đầu Cat 1 Preferred là T-DXd (DESTINY-Breast03) hoặc Tucatinib + Capecitabine + Trastuzumab (Cat 1 Preferred). Thay thế / BYT QĐ 3128: T-DM1.';
          pushRegimen('mbc-tdxd', 'preferred_nccn', 'Cat 1 Preferred Bước 2 HER2+ (DESTINY-Breast03).');
          pushRegimen('mbc-tucatinib', 'preferred_nccn', 'Cat 1 Preferred (HER2CLIMB — đặc biệt tối ưu khi có di căn não hoặc tránh ILD).');
        }
        pushRegimen('mbc-tdm1', form.hasIldHistory ? 'preferred_nccn' : 'alternative_byt', 'T-DM1 3,6 mg/kg q21d: BYT QĐ 3128 Bước 2 / thay thế an toàn khi BN không dùng được T-DXd.');
      } else {
        decisionSummary =
          'HER2(+) Bước 3+ / 4+: Tiếp tục ức chế HER2 kết hợp hóa trị khác (KHÔNG dùng Anthracycline): Tucatinib + Cape + H, T-DXd (nếu chưa dùng), T-DM1, Lapatinib + Cape/H, Neratinib + Cape, Margetuximab + Hóa trị hoặc Hóa trị + Trastuzumab.';
        if (form.hasBrainMets) {
          pushRegimen('mbc-tucatinib', 'preferred_nccn', 'Ưu tiên hàng đầu nếu chưa dùng ở Bước 2 và có di căn não.');
        }
        pushRegimen('mbc-tdxd', 'preferred_nccn', 'T-DXd 5,4 mg/kg q21d nếu chưa sử dụng ở bước trước.');
        pushRegimen('mbc-tucatinib', 'preferred_nccn', 'Tucatinib + Capecitabine + Trastuzumab nếu chưa sử dụng.');
        pushRegimen('mbc-tdm1', 'alternative_byt', 'T-DM1 3,6 mg/kg q21d nếu chưa dùng.');
        pushRegimen('mbc-her2-late', 'alternative_byt', 'Các phác đồ kháng HER2 bước muộn (Lapatinib, Neratinib, Margetuximab, Hóa trị + Trastuzumab).');
      }
    }

    // Tissue-agnostic rare targets in Stage IV
    if (form.msiOrTmbHigh || form.ntrkFusion || form.retFusion) {
      const foundTargets: string[] = [];
      if (form.msiOrTmbHigh) foundTargets.push('MSI-H/dMMR hoặc TMB-H ≥ 10');
      if (form.ntrkFusion) foundTargets.push('Dung hợp NTRK1/2/3');
      if (form.retFusion) foundTargets.push('Dung hợp RET (Selpercatinib phân liều mốc 50 kg)');
      pushRegimen(
        'mbc-tissue-agnostic',
        'supportive_addon',
        `Bệnh nhân có dấu ấn đích hiếm: ${foundTargets.join(' · ')} → mở khóa liệu pháp đích Tissue-Agnostic (BINV-Q 14).`
      );
    }
  }

  // === AUTOMATIC SAFETY RULE SCAN ACROSS ALL RECOMMENDED REGIMENS ===
  const allRecommended = [
    ...(boneModifyingRegimen ? [boneModifyingRegimen] : []),
    ...preferredRegimens,
    ...alternativeRegimens,
    ...addonRegimens,
  ];
  const allTemplates = allRecommended
    .map((r) => REGIMEN_TEMPLATES[r.templateId])
    .filter((t): t is RegimenTemplate => Boolean(t));

  if (allTemplates.some((t) => t.hasHer2Blockade)) {
    alerts.push({
      id: 'her2-cardio',
      level: 'red',
      title: 'An toàn Tim mạch Kháng HER2 (LVEF mỗi 3 tháng)',
      detail:
        'CẤM phối hợp đồng thời Anthracycline + Trastuzumab/Pertuzumab. Bắt buộc đo LVEF trước điều trị và định kỳ mỗi 3 tháng trong suốt liệu trình kháng HER2.',
    });
  }

  if (allTemplates.some((t) => t.hasTdxdOrDatoIldRisk) && !form.hasIldHistory) {
    alerts.push({
      id: 'adc-ild-watch',
      level: 'red',
      title: 'Cảnh báo Đỏ Viêm phổi kẽ (ILD) với T-DXd / Dato-DXd',
      detail:
        'Theo dõi sát ho khan, khó thở, SpO₂ và chụp HRCT phổi định kỳ. Ngưng ngay T-DXd từ ILD Độ 1 (trên CT dù chưa có triệu chứng); Dato-DXd bắt buộc súc miệng Dexamethasone + nước mắt nhân tạo.',
    });
  }

  if (allTemplates.some((t) => t.hasHyperglycemiaRisk)) {
    alerts.push({
      id: 'hyperglycemia-pam',
      level: 'amber',
      title: 'Cảnh báo Tăng đường huyết nặng (Alpelisib / Inavolisib / Capivasertib)',
      detail:
        'Theo dõi chặt Glucose máu đói và HbA1c trước và trong quá trình điều trị (đặc biệt 2–4 tuần đầu); chuẩn bị sẵn kế hoạch kiểm soát đường huyết.',
    });
  }

  if (allTemplates.some((t) => t.hasTamoxifen)) {
    alerts.push({
      id: 'tamoxifen-ssri',
      level: 'amber',
      title: 'Tương tác Tamoxifen & Thuốc chống trầm cảm SSRI (CYP2D6)',
      detail:
        'TRÁNH kê Fluoxetine, Paroxetine (ức chế mạnh CYP2D6 làm giảm chuyển hóa Endoxifen). Ưu tiên Venlafaxine, Citalopram hoặc Escitalopram nếu cần trị bốc hỏa/trầm cảm.',
    });
  }

  if (allTemplates.some((t) => t.hasTaxane)) {
    alerts.push({
      id: 'taxane-cryo',
      level: 'sky',
      title: 'Phòng bệnh thần kinh ngoại biên do Taxane (NCCN v2.2026 — POLAR)',
      detail:
        'Gợi ý áp dụng làm lạnh bàn tay–bàn chân (cryotherapy) hoặc băng ép găng tay trong lúc truyền Paclitaxel / Docetaxel / nab-Paclitaxel.',
    });
  }

  if (
    allRecommended.some((r) =>
      ['adj-capecitabine', 'adj-olaparib', 'adj-abemaciclib', 'adj-ribociclib'].includes(
        r.templateId
      )
    )
  ) {
    alerts.push({
      id: 'rt-sequencing',
      level: 'amber',
      title: 'Trình tự phối hợp với Xạ trị (NCCN BINV-I 2)',
      detail:
        'Capecitabine & Olaparib: dùng SAU khi hoàn tất xạ trị. Abemaciclib / Ribociclib: dùng SAU khi hoàn tất phẫu thuật, hóa trị và xạ trị (song song nội tiết). Kháng HER2 và CMF dùng được song song xạ trị.',
    });
  }

  return {
    metrics,
    subtype,
    settingHeadline,
    decisionSummary,
    alerts,
    boneModifyingRegimen,
    preferredRegimens,
    alternativeRegimens,
    addonRegimens,
  };
}
