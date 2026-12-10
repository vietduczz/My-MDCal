import { formatViNumber, parseClinicalNumber } from '../../utils/format';
import { REGIMEN_MAP } from './constants';
import type {
  BedEqd2Entry,
  CapecitabineDosingResult,
  ClinicalFlag,
  ContourRecommendation,
  FiveFuDosingResult,
  RectalRtCalculationResult,
  RectalRtFormState,
  SurgeryWindowResult,
  TabletCombination,
} from './types';

/**
 * Mosteller BSA (m²): sqrt((H_cm * W_kg) / 3600)
 */
export function calculateBsaMosteller(
  heightCm: number,
  weightKg: number
): number | null {
  if (
    !Number.isFinite(heightCm) ||
    !Number.isFinite(weightKg) ||
    heightCm <= 0 ||
    weightKg <= 0
  ) {
    return null;
  }
  return Math.sqrt((heightCm * weightKg) / 3600);
}

/**
 * Cockcroft–Gault CrCl (mL/min)
 * Converts µmol/L to mg/dL via / 88.4
 */
export function calculateCrClCockcroftGault(
  ageYears: number,
  weightKg: number,
  scrValue: number,
  scrUnit: 'umol_l' | 'mg_dl',
  sex: 'male' | 'female'
): number | null {
  if (
    !Number.isFinite(ageYears) ||
    !Number.isFinite(weightKg) ||
    !Number.isFinite(scrValue) ||
    ageYears <= 0 ||
    ageYears >= 140 ||
    weightKg <= 0 ||
    scrValue <= 0
  ) {
    return null;
  }
  const scrMgDl = scrUnit === 'umol_l' ? scrValue / 88.4 : scrValue;
  if (scrMgDl <= 0) return null;
  const base = ((140 - ageYears) * weightKg) / (72 * scrMgDl);
  return sex === 'female' ? base * 0.85 : base;
}

/**
 * Radiobiology: BED and EQD2 for a given alpha/beta ratio (Gy)
 * BED = n * d * (1 + d / (α/β))
 * EQD2 = BED / (1 + 2 / (α/β))
 */
export function calculateBedEqd2(
  fractions: number,
  dosePerFractionGy: number,
  alphaBeta: 10 | 5 | 3
): { totalDoseGy: number; bedGy: number; eqd2Gy: number } {
  const totalDoseGy = fractions * dosePerFractionGy;
  const bedGy = totalDoseGy * (1 + dosePerFractionGy / alphaBeta);
  const eqd2Gy = bedGy / (1 + 2 / alphaBeta);
  return { totalDoseGy, bedGy, eqd2Gy };
}

/**
 * Round single Capecitabine dose using 500 mg tablets only
 */
export function roundCapecitabine500Only(rawDoseMg: number): TabletCombination {
  const tabs500 = Math.max(1, Math.round(rawDoseMg / 500));
  const totalMg = tabs500 * 500;
  const deviationPercent =
    rawDoseMg > 0 ? ((totalMg - rawDoseMg) / rawDoseMg) * 100 : 0;
  return {
    totalMg,
    tabs500,
    tabs150: 0,
    deviationPercent,
    label: `${tabs500} viên 500 mg (${totalMg.toLocaleString('vi-VN')} mg/lần)`,
  };
}

/**
 * Round single Capecitabine dose using 500 mg + 150 mg tablets (minimizes error, prefers fewer 150 mg tabs on tie)
 */
export function roundCapecitabine500And150(
  rawDoseMg: number
): TabletCombination {
  let bestTabs500 = Math.max(1, Math.round(rawDoseMg / 500));
  let bestTabs150 = 0;
  let bestDiff = Number.POSITIVE_INFINITY;
  let bestTotalTabs = Number.POSITIVE_INFINITY;

  const max500 = Math.max(1, Math.ceil(rawDoseMg / 500) + 1);
  for (let n500 = 0; n500 <= max500; n500++) {
    for (let n150 = 0; n150 <= 3; n150++) {
      const total = n500 * 500 + n150 * 150;
      if (total <= 0) continue;
      const diff = Math.abs(total - rawDoseMg);
      const totalTabs = n500 + n150;
      if (
        diff < bestDiff - 1e-6 ||
        (Math.abs(diff - bestDiff) <= 1e-6 && totalTabs < bestTotalTabs)
      ) {
        bestDiff = diff;
        bestTabs500 = n500;
        bestTabs150 = n150;
        bestTotalTabs = totalTabs;
      }
    }
  }

  const totalMg = bestTabs500 * 500 + bestTabs150 * 150;
  const deviationPercent =
    rawDoseMg > 0 ? ((totalMg - rawDoseMg) / rawDoseMg) * 100 : 0;

  const parts: string[] = [];
  if (bestTabs500 > 0) parts.push(`${bestTabs500} viên 500 mg`);
  if (bestTabs150 > 0) parts.push(`${bestTabs150} viên 150 mg`);

  return {
    totalMg,
    tabs500: bestTabs500,
    tabs150: bestTabs150,
    deviationPercent,
    label: `${parts.join(' + ')} (${totalMg.toLocaleString('vi-VN')} mg/lần)`,
  };
}

function formatLocalDateVi(date: Date): string {
  const dd = String(date.getDate()).padStart(2, '0');
  const mm = String(date.getMonth() + 1).padStart(2, '0');
  const yyyy = date.getFullYear();
  return `${dd}/${mm}/${yyyy}`;
}

export function calculateSurgeryWindow(
  rtEndDateIso: string
): SurgeryWindowResult | null {
  const trimmed = rtEndDateIso.trim();
  if (!/^\d{4}-\d{2}-\d{2}$/.test(trimmed)) return null;
  const [yearStr, monthStr, dayStr] = trimmed.split('-');
  const year = Number(yearStr);
  const month = Number(monthStr);
  const day = Number(dayStr);
  const base = new Date(year, month - 1, day);
  if (
    Number.isNaN(base.getTime()) ||
    base.getFullYear() !== year ||
    base.getMonth() !== month - 1 ||
    base.getDate() !== day
  ) {
    return null;
  }

  const week6 = new Date(year, month - 1, day + 42);
  const week8 = new Date(year, month - 1, day + 56);

  return {
    endDateFormatted: formatLocalDateVi(base),
    week6DateFormatted: formatLocalDateVi(week6),
    week8DateFormatted: formatLocalDateVi(week8),
    note: 'Đánh giá MRI tiểu khung tái phân giai đoạn & phẫu thuật TME tối ưu ở mốc +6 đến +8 tuần (GRECCAR 6: chờ đến 11 tuần không tăng pCR nhưng tăng biến chứng phẫu thuật).',
  };
}

export function calculateRectalRadiotherapy(
  form: RectalRtFormState
): RectalRtCalculationResult {
  const regimen = REGIMEN_MAP[form.intent];

  // 1. Tumor location classification
  const distCm = parseClinicalNumber(form.distanceFromAnalVergeCm);
  let tumorLevel: 'low' | 'mid' | 'high' | 'unknown' = 'unknown';
  let tumorLevelLabel = 'Chưa nhập vị trí u';
  if (distCm !== null && distCm >= 0) {
    const distFormatted = formatViNumber(distCm, 1);
    if (distCm <= 5) {
      tumorLevel = 'low';
      tumorLevelLabel = `Trực tràng thấp (${distFormatted} cm)`;
    } else if (distCm <= 10) {
      tumorLevel = 'mid';
      tumorLevelLabel = `Trực tràng giữa (${distFormatted} cm)`;
    } else {
      tumorLevel = 'high';
      tumorLevelLabel = `Trực tràng cao (${distFormatted} cm)`;
    }
  }

  const isT4 = form.tStage === 'T4a' || form.tStage === 'T4b';
  const hasHighRiskMriFeatures =
    isT4 ||
    form.crmThreatened ||
    form.emviPositive ||
    form.nStage === 'N2' ||
    form.lateralOrExternalNodesPositive;

  // 2. Radiobiology (BED / EQD2)
  const fractionsRaw = parseClinicalNumber(form.fractions);
  const dosePerFxRaw = parseClinicalNumber(form.dosePerFractionGy);
  const fractions =
    fractionsRaw !== null && fractionsRaw > 0 ? fractionsRaw : null;
  const dosePerFractionGy =
    dosePerFxRaw !== null && dosePerFxRaw > 0 ? dosePerFxRaw : null;
  const totalDoseGy =
    fractions !== null && dosePerFractionGy !== null
      ? fractions * dosePerFractionGy
      : null;

  const radiobiology: BedEqd2Entry[] =
    fractions !== null && dosePerFractionGy !== null
      ? [
          {
            alphaBeta: 10,
            label: 'Khối u chuẩn & Phản ứng cấp (α/β = 10 Gy)',
            clinicalMeaning:
              'So sánh kiểm soát u giữa LCRT / SCRT / Triệu chứng & độc tính cấp niêm mạc.',
            ...calculateBedEqd2(fractions, dosePerFractionGy, 10),
          },
          {
            alphaBeta: 5,
            label: 'Ước tính bảo thủ / Tái xạ trị (α/β = 5 Gy)',
            clinicalMeaning:
              'Tham chiếu châu Âu (AIRO), đặc biệt hữu ích khi tính tổng liều tích lũy tái xạ trị.',
            ...calculateBedEqd2(fractions, dosePerFractionGy, 5),
          },
          {
            alphaBeta: 3,
            label: 'Cơ quan lành đáp ứng muộn — OAR (α/β = 3 Gy)',
            clinicalMeaning:
              'Đánh giá nguy cơ độc tính muộn (viêm trực tràng chảy máu, xơ hẹp, rò, tắc ruột, chỏm đùi).',
            ...calculateBedEqd2(fractions, dosePerFractionGy, 3),
          },
        ]
      : [];

  // 3. Anthropometry & Renal Function
  const ageYears = parseClinicalNumber(form.ageYears);
  const heightCm = parseClinicalNumber(form.heightCm);
  const weightKg = parseClinicalNumber(form.weightKg);
  const scrValue = parseClinicalNumber(form.scrValue);

  const bsaM2 =
    heightCm !== null && weightKg !== null
      ? calculateBsaMosteller(heightCm, weightKg)
      : null;
  const crclMlMin =
    ageYears !== null && weightKg !== null && scrValue !== null
      ? calculateCrClCockcroftGault(
          ageYears,
          weightKg,
          scrValue,
          form.scrUnit,
          form.sex
        )
      : null;

  let renalTier: 'normal' | 'moderate' | 'severe' | 'unknown' = 'unknown';
  if (crclMlMin !== null) {
    if (crclMlMin < 30) renalTier = 'severe';
    else if (crclMlMin <= 50) renalTier = 'moderate';
    else renalTier = 'normal';
  }

  // Missing inputs for chemotherapy calculator
  const missingChemoInputs: string[] = [];
  if (heightCm === null) missingChemoInputs.push('Chiều cao (cm)');
  if (weightKg === null) missingChemoInputs.push('Cân nặng (kg)');
  if (ageYears === null) missingChemoInputs.push('Tuổi (năm)');
  if (scrValue === null) missingChemoInputs.push('Creatinin huyết thanh (SCr)');

  // 4. Concurrent Chemotherapy Calculations
  let capecitabine: CapecitabineDosingResult | null = null;
  let fiveFu: FiveFuDosingResult | null = null;

  if (bsaM2 !== null) {
    const baseDosePerM2 = Number(form.capecitabineStandard);
    let status: CapecitabineDosingResult['status'] = 'missing_renal';
    let renalFactor = 1;
    let renalWarningTitle: string | undefined;
    let renalWarningDetail: string | undefined;

    if (renalTier === 'severe') {
      status = 'contraindicated';
      renalFactor = 0;
      renalWarningTitle = 'CHỐNG CHỈ ĐỊNH Capecitabine (CrCl < 30 mL/phút)';
      renalWarningDetail =
        'Bắt buộc khóa Capecitabine ở bệnh nhân suy thận nặng (CrCl < 30 mL/phút). Chuyển sang phác đồ 5-FU truyền tĩnh mạch liên tục 225–250 mg/m²/ngày (5 ngày/tuần).';
    } else if (renalTier === 'moderate') {
      status = 'reduced_25';
      renalFactor = 0.75;
      renalWarningTitle = 'Giảm 25% liều khởi đầu Capecitabine (CrCl 30–50 mL/phút)';
      renalWarningDetail =
        'App đã tự động áp dụng hệ số giảm 25% (còn 75% liều chuẩn). Theo dõi chặt độc tính tiêu chảy, giảm bạch cầu và chức năng thận hàng tuần.';
    } else if (renalTier === 'normal') {
      status = 'standard';
      renalFactor = 1;
    }

    const effectiveDosePerM2 = baseDosePerM2 * renalFactor;
    const rawSingleDoseMg = bsaM2 * effectiveDosePerM2;
    const rawDailyDoseMg = rawSingleDoseMg * 2;

    capecitabine = {
      status,
      baseDosePerM2,
      renalFactor,
      effectiveDosePerM2,
      rawSingleDoseMg,
      rawDailyDoseMg,
      rounded500Only:
        rawSingleDoseMg > 0
          ? roundCapecitabine500Only(rawSingleDoseMg)
          : {
              totalMg: 0,
              tabs500: 0,
              tabs150: 0,
              deviationPercent: 0,
              label: 'CHỐNG CHỈ ĐỊNH — Không dùng',
            },
      rounded500And150:
        rawSingleDoseMg > 0
          ? roundCapecitabine500And150(rawSingleDoseMg)
          : {
              totalMg: 0,
              tabs500: 0,
              tabs150: 0,
              deviationPercent: 0,
              label: 'CHỐNG CHỈ ĐỊNH — Không dùng',
            },
      scheduleNote:
        'Uống 2 lần/ngày (sáng – tối cách nhau 12 giờ, sau ăn 30 phút), 5 ngày/tuần vào các ngày có xạ trị trong suốt 5–5,5 tuần xạ.',
      renalWarningTitle,
      renalWarningDetail,
    };

    fiveFu = {
      daily225Mg: Math.round(bsaM2 * 225),
      daily250Mg: Math.round(bsaM2 * 250),
      scheduleNote:
        'Truyền tĩnh mạch liên tục qua buồng tiêm / bơm truyền 5 ngày/tuần trong 5 tuần xạ trị (SFRO 2025 khuyến cáo 250 mg/m²/ngày).',
    };
  }

  // 5. Surgery Window (+6 to +8 weeks)
  const surgeryWindow = calculateSurgeryWindow(form.rtEndDate);

  // 6. Personalized Contouring Recommendations (Section 5.1 & 5.2)
  const isPostop =
    form.intent === 'adjuvant_r0' || form.intent === 'adjuvant_r1_r2';
  const needObturator =
    form.t4AnteriorOrganInvasion || form.lateralOrExternalNodesPositive;
  const needExternalIliac =
    form.t4AnteriorOrganInvasion ||
    form.analCanalOrSphincterInvasion ||
    form.lateralOrExternalNodesPositive ||
    form.inguinalNodesPositive;
  const needInguinalAndIschiorectal =
    form.analCanalOrSphincterInvasion || form.inguinalNodesPositive;
  const needAnalCanal =
    form.nearAnorectalJunction || form.analCanalOrSphincterInvasion;
  const needBoneMarrowOar =
    form.intent === 'neoadjuvant_tnt_prodige23' ||
    form.intent === 'neoadjuvant_tnt_rapido' ||
    regimen.hasConcurrentChemo;
  const needSacralPlexOar =
    form.lateralOrExternalNodesPositive ||
    isT4 ||
    form.intent === 'adjuvant_r1_r2';
  const isReproductiveFemale =
    form.sex === 'female' && ageYears !== null && ageYears <= 50;

  const ptvMarginRecommendation = form.dailyIgrtCbct
    ? 'CTV + biên 5–7 mm (có IGRT 3D CBCT hằng ngày — SFRO 2025 & Stanford).'
    : isPostop
      ? 'CTV + biên 5–10 mm tùy tần suất IGRT.'
      : 'CTV + biên 10 mm (cân nhắc 15 mm về phía trước do di động mạc treo/trực tràng khi không có CBCT hằng ngày).';

  const contourRecommendations: ContourRecommendation[] = [
    {
      id: 'ctv-core',
      structure: isPostop
        ? form.intent === 'adjuvant_r1_r2'
          ? 'CTV-P (R1/R2) + CTV-HR + CTV-SR (Chậu trong & Trước xương cùng)'
          : 'CTV-HR + CTV-SR (Giường mạc treo, Chậu trong & Trước xương cùng)'
        : 'GTVp/GTVn + CTV-HR + CTV-SR (Mạc treo, Trước xương cùng & Chậu trong 2 bên)',
      required: true,
      category: 'target',
      rule: isPostop
        ? form.intent === 'adjuvant_r1_r2'
          ? 'CTV-P = diện cắt (+) / u tồn dư + biên 1–2 cm; CTV-SR: bờ trên ≥ 1 cm trên miệng nối (L5–S1), bờ dưới sàn chậu hoặc ≥ 1 cm dưới miệng nối/mỏm cụt.'
          : 'Bờ trên ≥ 1 cm trên miệng nối (tới L5–S1); bờ dưới sàn chậu hoặc ≥ 1 cm dưới miệng nối/mỏm cụt trực tràng.'
        : form.tStage === 'T3' && form.nStage === 'N0'
          ? 'GTVp + chu vi trực tràng + biên trên–dưới 1,5–2 cm; thêm biên 1–1,5 cm thành sau bàng quang. Lưu ý T3N0: bờ trên hạch chậu trong có thể dừng ngang khe S2–S3 / chỗ chia ĐM mạc treo tràng dưới.'
          : 'GTVp + chu vi trực tràng + biên trên–dưới 1,5–2 cm; GTVn + biên 10–15 mm; hạch chậu trong biên 7 mm (chỗ chia ĐM chậu chung → cơ nâng hậu môn); thêm biên 1–1,5 cm thành sau bàng quang.',
      reason:
        form.intent === 'neoadjuvant_tnt_prodige23'
          ? 'Bắt buộc (Lưu ý TNT: vẽ theo MRI TRƯỚC hóa trị dẫn đầu!)'
          : 'Thể tích bia nền tảng bắt buộc',
    },
    {
      id: 'node-obturator',
      structure: 'Hạch bịt (Ilio-obturator — rộng 1,8 cm giữa ĐM chậu trong–ngoài)',
      required: needObturator,
      category: 'nodal',
      rule: 'Bao phủ vùng rộng 1,8 cm nằm giữa mạch chậu trong và mạch chậu ngoài 2 bên.',
      reason: needObturator
        ? 'BẮT BUỘC VẼ do có T4 xâm lấn cơ quan trước hoặc hạch vùng thành bên/bịt (+).'
        : 'Không bắt buộc thường quy (chỉ vẽ khi T4 xâm lấn cơ quan trước hoặc có hạch vùng này).',
    },
    {
      id: 'node-external-iliac',
      structure: 'Hạch chậu ngoài (biên 7–10 mm trước–ngoài mạch)',
      required: needExternalIliac,
      category: 'nodal',
      rule: 'Biên 7–10 mm phía trước–ngoài bó mạch chậu ngoài 2 bên.',
      reason: needExternalIliac
        ? 'BẮT BUỘC VẼ do có T4 cơ quan trước / xâm lấn cơ thắt ngoài / hạch chậu ngoài–bịt–bẹn (+).'
        : 'Không bắt buộc thường quy (chỉ vẽ khi T4 cơ quan trước, xâm lấn cơ thắt ngoài, hoặc hạch chậu ngoài/bịt/bẹn).',
    },
    {
      id: 'node-inguinal',
      structure: 'Hạch bẹn 2 bên & Hố ngồi–trực tràng',
      required: needInguinalAndIschiorectal,
      category: 'nodal',
      rule: 'Bao phủ vùng hạch bẹn nông–sâu & hố ngồi–trực tràng; nếu hạch bẹn to không mổ xem xét boost 60 Gy/30 fx.',
      reason: needInguinalAndIschiorectal
        ? 'BẮT BUỘC VẼ do u xâm lấn ống hậu môn / cơ thắt ngoài hoặc có di căn hạch bẹn.'
        : 'Không vẽ thường quy (chỉ định khi xâm lấn ống hậu môn/cơ thắt ngoài hoặc hạch bẹn +).',
    },
    {
      id: 'anal-canal',
      structure: 'Ống hậu môn',
      required: needAnalCanal,
      category: 'target',
      rule: 'Đặt hạt cản quang rìa hậu môn khi CT mô phỏng và bao phủ toàn bộ ống hậu môn vào CTV.',
      reason: needAnalCanal
        ? 'BẮT BUỘC BAO PHỦ do u cách chỗ nối hậu môn–trực tràng < 1 cm hoặc xâm lấn ống hậu môn.'
        : 'Không bắt buộc bao phủ toàn bộ ống hậu môn nếu u nằm cao trên chỗ nối ≥ 1 cm.',
    },
  ];

  if (isPostop && form.postAprPerinealScar) {
    contourRecommendations.push({
      id: 'apr-scar',
      structure: 'Giường mổ & Sẹo tầng sinh môn (sau cắt cụt APR)',
      required: true,
      category: 'target',
      rule: 'Dán dây chì cản quang dọc sẹo tầng sinh môn khi chụp CT mô phỏng; CTV-SR bắt buộc bao phủ xuống tận sẹo tầng sinh môn.',
      reason: 'BẮT BUỘC sau phẫu thuật cắt cụt trực tràng (APR).',
    });
  }

  // Situational OARs
  contourRecommendations.push({
    id: 'oar-mandatory',
    structure: 'OAR Bắt buộc TG-263: Bladder · Spc_Bowel · Femur_Head_R/L',
    required: true,
    category: 'oar',
    rule: 'Spc_Bowel vẽ lên trên bờ trên PTV 2 cm (loại trừ trực tràng, cơ, xương, mạch lớn, bàng quang, tử cung).',
    reason: 'Đồng thuận bắt buộc ESTRO 2026 cho mọi kế hoạch xạ trị trực tràng.',
  });

  if (needBoneMarrowOar) {
    contourRecommendations.push({
      id: 'oar-bonemarrow',
      structure: 'OAR bổ sung: BoneMarrow (Tủy xương chậu)',
      required: true,
      category: 'oar',
      rule: 'Giới hạn SFRO 2025: V10Gy < 90%; V20Gy < 75%; V40Gy < 37%.',
      reason: 'Khuyến cáo vẽ khi làm TNT hoặc hóa xạ đồng thời để giảm suy tủy.',
    });
  }

  if (needSacralPlexOar) {
    contourRecommendations.push({
      id: 'oar-sacralplex',
      structure: 'OAR bổ sung: SacralPlex (Đám rối thắt lưng–cùng L4 → cổ xương đùi)',
      required: true,
      category: 'oar',
      rule: 'Đánh giá liều tích lũy/tối đa khi boost vùng hạch chậu hoặc khối u T4/R1–R2.',
      reason: 'Có boost liều cao / hạch chậu thành bên / T4.',
    });
  }

  if (form.ostomyNearPtv) {
    contourRecommendations.push({
      id: 'oar-ostomy',
      structure: 'OAR bổ sung: Bag_Ostomy (Hậu môn nhân tạo)',
      required: true,
      category: 'oar',
      rule: 'Vẽ hậu môn nhân tạo và tránh điểm nóng do nằm trong vòng 1 cm của PTV theo trục trên–dưới.',
      reason: 'Người bệnh có hậu môn nhân tạo sát trường chiếu.',
    });
  }

  if (form.intent === 'organ_preservation' || tumorLevel === 'low') {
    contourRecommendations.push({
      id: 'oar-sphincter',
      structure: 'OAR bổ sung: Sphincter_Anal (Cơ thắt hậu môn)',
      required: true,
      category: 'oar',
      rule: 'Hạn chế liều không cần thiết vào cơ thắt hậu môn khi lập kế hoạch bảo tồn trực tràng / boost.',
      reason: 'U trực tràng thấp hoặc mục tiêu bảo tồn chức năng cơ thắt.',
    });
  }

  if (isReproductiveFemale) {
    contourRecommendations.push({
      id: 'oar-adnexa',
      structure: 'OAR bổ sung: Adnexa_R/L (Buồng trứng 2 bên)',
      required: true,
      category: 'oar',
      rule: 'Khoanh định buồng trứng 2 bên; tư vấn bảo tồn sinh sản (treo buồng trứng / trữ trứng) trước xạ.',
      reason: `Bệnh nhân nữ còn tuổi sinh sản (${ageYears} tuổi).`,
    });
  }

  // 7. Dynamic Clinical Flags (Red / Yellow / Info — Section 7.2 & Clinical Logic)
  const flags: ClinicalFlag[] = [];

  // Renal flags for Capecitabine
  if (regimen.hasConcurrentChemo && renalTier === 'severe') {
    flags.push({
      id: 'capecitabine-ci',
      severity: 'danger',
      title: 'CẢNH BÁO ĐỎ: CHỐNG CHỈ ĐỊNH Capecitabine (CrCl < 30 mL/phút)',
      detail:
        'CrCl hiện tại < 30 mL/phút — tuyệt đối không kê Capecitabine. Chuyển sang phác đồ 5-FU truyền tĩnh mạch liên tục 225–250 mg/m²/ngày (5 ngày/tuần).',
    });
  } else if (regimen.hasConcurrentChemo && renalTier === 'moderate') {
    flags.push({
      id: 'capecitabine-reduce25',
      severity: 'warning',
      title: 'CẢNH BÁO VÀNG: Giảm 25% liều khởi đầu Capecitabine (CrCl 30–50 mL/phút)',
      detail:
        'Chức năng thận suy giảm mức trung bình (CrCl 30–50 mL/phút) — tự động giảm 25% liều khởi đầu Capecitabine và theo dõi sát độc tính tiêu hóa, tủy xương.',
    });
  }

  // TNT Pre-Chemo Rule
  if (form.intent === 'neoadjuvant_tnt_prodige23') {
    flags.push({
      id: 'tnt-prechemo-volume',
      severity: 'warning',
      title: 'QUY TẮC CỐT LÕI TNT: Vẽ GTV/CTV theo MRI TRƯỚC HÓA TRỊ',
      detail:
        'Khi bệnh nhân đã hóa trị dẫn đầu (mFOLFIRINOX theo PRODIGE 23), PHẢI khoanh định GTV/CTV và vùng boost dựa trên thể tích u & hạch TRƯỚC HÓA TRỊ — kể cả khi khối u đã đáp ứng hoàn toàn trên MRI sau hóa trị.',
    });
  }

  // RAPIDO 5-year local recurrence warning
  if (form.intent === 'neoadjuvant_tnt_rapido') {
    flags.push({
      id: 'rapido-lr-caution',
      severity: 'warning',
      title: 'Lưu ý dữ liệu 5 năm RAPIDO về tái phát tại chỗ',
      detail:
        'Theo dõi 5 năm thử nghiệm RAPIDO cho thấy tỷ lệ tái phát tại chỗ cao hơn nhóm LCRT chuẩn (10,2% vs 6,1%, p = 0,027). Với nguy cơ tại chỗ rất cao (CRM < 1 mm, T4b), SFRO 2025 ưu tiên nhánh PRODIGE 23 (mFOLFIRINOX → LCRT CAP50).',
    });
  }

  // Elderly / Frail suggestion (NACRE-PRODIGE 42)
  const ecogNum = Number(form.ecog);
  if (
    ((ageYears !== null && ageYears > 75) || ecogNum >= 2) &&
    (form.intent === 'neoadjuvant_lcrt' ||
      form.intent === 'neoadjuvant_tnt_prodige23')
  ) {
    flags.push({
      id: 'elderly-scrt-suggestion',
      severity: 'warning',
      title: 'Gợi ý SCRT 25 Gy / 5 fx cho BN cao tuổi (> 75 tuổi) hoặc ECOG ≥ 2',
      detail:
        'Theo thử nghiệm NACRE-PRODIGE 42, ở BN > 75 tuổi hoặc thể trạng yếu có u T3–T4 mổ được, xạ trị ngắn ngày SCRT 25 Gy/5 fx (không hóa trị đồng thời, mổ TME sau 6–8 tuần) dung nạp tốt hơn LCRT/TNT.',
    });
  }

  // High-risk MRI features suggest TNT when user chose standard LCRT or SCRT
  if (
    hasHighRiskMriFeatures &&
    (form.intent === 'neoadjuvant_lcrt' || form.intent === 'neoadjuvant_scrt') &&
    form.mStage === 'M0' &&
    !(ageYears !== null && ageYears > 75) &&
    ecogNum < 2
  ) {
    flags.push({
      id: 'suggest-tnt',
      severity: 'info',
      title: 'Phát hiện yếu tố nguy cơ cao trên MRI — Cân nhắc chiến lược TNT',
      detail:
        'Ca bệnh có yếu tố nguy cơ cao (cT4 / CRM < 1 mm / EMVI+ / cN2 / hạch thành bên). Cân nhắc chuyển sang TNT nhánh PRODIGE 23 (ưu tiên SFRO 2025: 6 chu kỳ mFOLFIRINOX → LCRT CAP50) để tăng pCR (~28%) và OS 5 năm (86,9%).',
    });
  }

  // M1 check
  if (
    form.mStage === 'M1' &&
    form.intent !== 'palliative' &&
    form.intent !== 'neoadjuvant_tnt_rapido' &&
    form.intent !== 'neoadjuvant_tnt_prodige23'
  ) {
    flags.push({
      id: 'm1-multidisciplinary',
      severity: 'info',
      title: 'Bệnh giai đoạn M1 (Di căn xa)',
      detail:
        'Hội chẩn đa chuyên khoa (MTB): nếu di căn không còn khả năng cắt triệt căn, cân nhắc chế độ Xạ trị triệu chứng (25 Gy/5 fx, 30 Gy/10 fx hoặc 8–10 Gy × 1 fx cầm máu cấp).',
    });
  }

  // Female reproductive age warning
  if (isReproductiveFemale) {
    flags.push({
      id: 'female-fertility-alert',
      severity: 'warning',
      title: 'Tư vấn bảo tồn sinh sản & nguy cơ mãn kinh sớm (BN nữ ≤ 50 tuổi)',
      detail:
        'Xạ trị tiểu khung gây nguy cơ cao vô sinh và suy buồng trứng / mãn kinh sớm. Bắt buộc tư vấn bệnh nhân trước xạ (cân nhắc phẫu thuật treo buồng trứng ra ngoài trường chiếu hoặc trữ trứng) và vẽ OAR Adnexa_R/L.',
    });
  }

  // DPD & 5-FU/Capecitabine Toxicity Reminder
  if (regimen.hasConcurrentChemo) {
    flags.push({
      id: 'dpd-toxicity-alert',
      severity: 'info',
      title: 'An toàn Fluoropyrimidine (Capecitabine / 5-FU) & Sàng lọc DPD',
      detail:
        'Nhắc sàng lọc thiếu hụt men DPD (nếu cơ sở triển khai). NGỪNG NGAY Capecitabine/5-FU nếu xuất hiện đau thắt ngực / thiếu máu cơ tim cấp (co thắt mạch vành), tiêu chảy Độ ≥ 2, hoặc hội chứng bàn tay–bàn chân nặng.',
    });
  }

  return {
    regimen,
    tumorLevel,
    tumorLevelLabel,
    hasHighRiskMriFeatures,
    fractions,
    dosePerFractionGy,
    totalDoseGy,
    radiobiology,
    bsaM2,
    crclMlMin,
    renalTier,
    capecitabine,
    fiveFu,
    surgeryWindow,
    ptvMarginRecommendation,
    contourRecommendations,
    flags,
    missingChemoInputs,
  };
}
