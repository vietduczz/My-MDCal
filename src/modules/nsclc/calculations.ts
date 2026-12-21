import type {
  AmivantamabPlanResult,
  AmivantamabRegimenMode,
  LdctScreeningInput,
  LdctScreeningResult,
  MCategory,
  NCategory,
  PreopPulmonaryInput,
  PreopPulmonaryResult,
  PulmonaryNoduleInput,
  PulmonaryNoduleResult,
  StageGroup,
  TCategory,
  TnmStageResult,
} from './types';

const STAGE_ORDER: Record<StageGroup, number> = {
  Occult: 0,
  '0': 1,
  IA1: 2,
  IA2: 3,
  IA3: 4,
  IB: 5,
  IIA: 6,
  IIB: 7,
  IIIA: 8,
  IIIB: 9,
  IIIC: 10,
  IVA: 11,
  IVB: 12,
};

const IASLC_SURVIVAL: Record<
  StageGroup,
  { clinical: string; pathologic: string; mst?: string }
> = {
  Occult: { clinical: '—', pathologic: '—' },
  '0': { clinical: '~100% (Tis/AIS)', pathologic: '~100% (DFS 5 năm)' },
  IA1: { clinical: '97% / 92%', pathologic: '97% / 90%' },
  IA2: { clinical: '94% / 83%', pathologic: '94% / 85%' },
  IA3: { clinical: '90% / 77%', pathologic: '92% / 80%' },
  IB: { clinical: '87% / 68%', pathologic: '89% / 73%' },
  IIA: { clinical: '79% / 60%', pathologic: '82% / 65%' },
  IIB: { clinical: '72% / 53%', pathologic: '76% / 56%' },
  IIIA: {
    clinical: '55% / 36%',
    pathologic: '65% / 41%',
    mst: 'MST lâm sàng 29,3 tháng · bệnh học 41,9 tháng',
  },
  IIIB: {
    clinical: '44% / 26%',
    pathologic: '47% / 24%',
    mst: 'MST lâm sàng 19,0 tháng · bệnh học 22,0 tháng',
  },
  IIIC: {
    clinical: '24% / 13%',
    pathologic: '30% / 12%',
    mst: 'MST lâm sàng 12,6 tháng · bệnh học 11,0 tháng',
  },
  IVA: {
    clinical: '23% / 10%',
    pathologic: '—',
    mst: 'MST 11,5 tháng (M1a: 11,5 thg; M1b: 11,4 thg)',
  },
  IVB: {
    clinical: '10% / 0%',
    pathologic: '—',
    mst: 'MST chung 6,0 tháng (AJCC 9th: M1c1 7,0 thg vs M1c2 5,2 thg)',
  },
};

function isT1Family(t: TCategory): boolean {
  return t === 'T1mi' || t === 'T1a' || t === 'T1b' || t === 'T1c';
}

function isT2Family(t: TCategory): boolean {
  return t === 'T2a' || t === 'T2b';
}

function resolveAjcc8(t: TCategory, n: NCategory, m: MCategory): StageGroup {
  if (m === 'M1a' || m === 'M1b') return 'IVA';
  if (m === 'M1c1' || m === 'M1c2') return 'IVB';

  if (n === 'N0') {
    if (t === 'TX') return 'Occult';
    if (t === 'Tis' || t === 'T0') return '0';
    if (t === 'T1mi' || t === 'T1a') return 'IA1';
    if (t === 'T1b') return 'IA2';
    if (t === 'T1c') return 'IA3';
    if (t === 'T2a') return 'IB';
    if (t === 'T2b') return 'IIA';
    if (t === 'T3') return 'IIB';
    return 'IIIA'; // T4 N0
  }

  if (n === 'N1') {
    if (t === 'T3' || t === 'T4') return 'IIIA';
    return 'IIB'; // T0/TX/Tis/T1-2b N1
  }

  if (n === 'N2a' || n === 'N2b') {
    if (t === 'T3' || t === 'T4') return 'IIIB';
    return 'IIIA'; // T1-T2b N2
  }

  // N3
  if (t === 'T3' || t === 'T4') return 'IIIC';
  return 'IIIB';
}

function resolveAjcc9(t: TCategory, n: NCategory, m: MCategory): StageGroup {
  if (m === 'M1a' || m === 'M1b') return 'IVA';
  if (m === 'M1c1' || m === 'M1c2') return 'IVB';

  if (n === 'N0') {
    if (t === 'TX') return 'Occult';
    if (t === 'Tis' || t === 'T0') return '0';
    if (t === 'T1mi' || t === 'T1a') return 'IA1';
    if (t === 'T1b') return 'IA2';
    if (t === 'T1c') return 'IA3';
    if (t === 'T2a') return 'IB';
    if (t === 'T2b') return 'IIA';
    if (t === 'T3') return 'IIB';
    return 'IIIA';
  }

  if (n === 'N1') {
    if (isT1Family(t) || t === 'T0' || t === 'TX' || t === 'Tis') return 'IIA';
    if (isT2Family(t)) return 'IIB';
    return 'IIIA'; // T3-T4 N1
  }

  if (n === 'N2a') {
    if (isT1Family(t) || t === 'T0' || t === 'TX' || t === 'Tis') return 'IIB';
    if (isT2Family(t) || t === 'T3') return 'IIIA';
    return 'IIIB'; // T4 N2a
  }

  if (n === 'N2b') {
    if (isT1Family(t) || t === 'T0' || t === 'TX' || t === 'Tis') return 'IIIA';
    return 'IIIB'; // T2-T4 N2b
  }

  // N3
  if (t === 'T3' || t === 'T4') return 'IIIC';
  return 'IIIB';
}

function getStageImplication(stage: StageGroup, n: NCategory, m: MCategory): string {
  if (stage === 'IVA' || stage === 'IVB') {
    if (m === 'M1a') {
      return 'GĐ IVA (M1a): Bắt buộc MGPT (DNA+RNA NGS) + PD-L1 (Cat 1). Chuyển điều trị hệ thống GĐ IV; xử trí tràn dịch màng phổi bằng gây dính talc hoặc catheter dẫn lưu ngoại trú.';
    }
    if (m === 'M1b') {
      return 'GĐ IVA (M1b — 1 ổ di căn đơn độc ngoài lồng ngực): Đánh giá phác đồ Oligometastasis (điều trị hệ thống theo gen/PD-L1 + cân nhắc điều trị tại chỗ triệt căn SABR/SRS/PT cho cả lồng ngực và ổ di căn).';
    }
    return 'GĐ IVB (đa ổ ngoài lồng ngực): Bắt buộc MGPT (DNA+RNA NGS) + PD-L1 (Cat 1). Ưu tiên thuốc đích nếu có 1 trong 10 đích hành động (ngay cả khi PD-L1 ≥50%); không có đích phân tầng theo PD-L1 × Mô học × ECOG PS.';
  }
  if (stage === 'IIIC' || (stage === 'IIIB' && (n === 'N3' || n === 'N2b'))) {
    return 'GĐ IIIB/IIIC (thường Nhóm Đen không phẫu thuật được): Hóa xạ trị đồng thời cCRT (60–66 Gy IMRT/VMAT + Platinum, KHÔNG hóa trị củng cố) → Củng cố Osimertinib (LAURA nếu EGFR+) hoặc Durvalumab 12 tháng (PACIFIC nếu EGFR−).';
  }
  if (stage === 'IIIA' || stage === 'IIIB') {
    return 'GĐ III cần Hội chẩn Đa chuyên khoa (MDT) + PET/CT + MRI não + EBUS/EUS + xét nghiệm EGFR/ALK/PD-L1 trước điều trị. Nếu N2a đơn trạm <3 cm/T3-4 N0-1 mổ được: ưu tiên tân bổ trợ Chemo-IO (EGFR/ALK−) hoặc lộ trình Osimertinib/Alectinib.';
  }
  if (stage === 'IIA' || stage === 'IIB') {
    return 'GĐ II: Bắt buộc MRI não + xét nghiệm EGFR/ALK/PD-L1. Nếu N1 hoặc N2a mổ được (EGFR/ALK−): NCCN v5.2026 ưu tiên tân bổ trợ Chemo-IO → Phẫu thuật; nếu mổ trước: hóa trị bổ trợ + Osimertinib 3 năm (EGFR+) / Alectinib 2 năm (ALK+) / IO 1 năm.';
  }
  if (stage === 'IB') {
    return 'GĐ IB (T2a N0): Phẫu thuật cắt thùy + vét hạch hệ thống (cân nhắc tân bổ trợ nếu u ≥4 cm & EGFR/ALK−). Hậu phẫu R0 nguy cơ cao/≥4 cm: cân nhắc hóa trị + Osimertinib 3 năm (EGFR+, ADAURA) hoặc Alectinib 2 năm (ALK+, ALINA).';
  }
  if (stage === 'IA1' || stage === 'IA2' || stage === 'IA3') {
    return 'GĐ IA (T1 N0): Phẫu thuật cắt thùy hoặc cắt phân thùy (Segmentectomy cho u ngoại vi ≤2 cm, bờ cắt ≥2 cm, vét ≥1 trạm N1 & ≥3 trạm N2) → R0 theo dõi NSCL-17. Nếu không mổ được: SABR (BED ≥100 Gy).';
  }
  return 'Tổn thương tại chỗ / Ẩn (Tis/TX): Đánh giá nội soi phế quản, CT độ phân giải cao và hội chẩn phẫu thuật bảo tồn nhu mô.';
}

/**
 * Computes both AJCC 8th and AJCC 9th (NCCN v5.2026 ST-1..5) NSCLC stage groups
 * and explicitly highlights AJCC 8th -> 9th stage shifts (N2a/N2b & M1c1/M1c2).
 */
export function calculateTnmStage(
  t: TCategory,
  n: NCategory,
  m: MCategory
): TnmStageResult {
  const ajcc8Stage = resolveAjcc8(t, n, m);
  const ajcc9Stage = resolveAjcc9(t, n, m);

  let shiftDirection: TnmStageResult['shiftDirection'] = 'unchanged';
  let shiftExplanation =
    'Không thay đổi nhóm giai đoạn giữa AJCC Ấn bản 8 và AJCC Ấn bản 9.';

  if (STAGE_ORDER[ajcc9Stage] < STAGE_ORDER[ajcc8Stage]) {
    shiftDirection = 'downstaged';
    if (n === 'N1') {
      shiftExplanation = `HẠ BẬC (AJCC 8th ${ajcc8Stage} → AJCC 9th ${ajcc9Stage}): T1 N1 M0 được chuyển từ IIB xuống IIA trong AJCC 9th nhờ tiên lượng tốt hơn.`;
    } else if (n === 'N2a' && isT1Family(t)) {
      shiftExplanation = `HẠ BẬC ĐỘT PHÁ (AJCC 8th ${ajcc8Stage} → AJCC 9th ${ajcc9Stage}): T1 N2a (1 trạm trung thất) hạ từ IIIA xuống IIB → củng cố vai trò ưu tiên phẫu thuật trong MDT!`;
    } else {
      shiftExplanation = `HẠ BẬC (AJCC 8th ${ajcc8Stage} → AJCC 9th ${ajcc9Stage}): T3 N2a (1 trạm trung thất) hạ từ IIIB xuống IIIA trong AJCC 9th.`;
    }
  } else if (STAGE_ORDER[ajcc9Stage] > STAGE_ORDER[ajcc8Stage]) {
    shiftDirection = 'upstaged';
    shiftExplanation = `TĂNG BẬC (AJCC 8th ${ajcc8Stage} → AJCC 9th ${ajcc9Stage}): ${t} N2b (di căn đa trạm trung thất) tăng từ IIIA lên IIIB → phản ánh tiên lượng nặng hơn, thường thiên về phác đồ cCRT + củng cố.`;
  } else if (m === 'M1c1' || m === 'M1c2') {
    shiftDirection = 'subclassified';
    shiftExplanation =
      m === 'M1c1'
        ? 'PHÂN TÁCH MỚI AJCC 9th (Vẫn là IVB): M1c1 (nhiều ổ trong 1 hệ cơ quan duy nhất) có mOS 7,0 tháng — tốt hơn M1c2 (5,2 tháng).'
        : 'PHÂN TÁCH MỚI AJCC 9th (Vẫn là IVB): M1c2 (nhiều ổ ở nhiều hệ cơ quan) có mOS 5,2 tháng — nặng hơn M1c1 (7,0 tháng).';
  } else if (n === 'N2a' || n === 'N2b') {
    shiftDirection = 'subclassified';
    shiftExplanation =
      n === 'N2a'
        ? 'AJCC 9th tách N2 thành N2a (1 trạm trung thất cùng bên/dưới carina) vs N2b (đa trạm); tổ hợp này giữ nguyên nhóm giai đoạn.'
        : 'AJCC 9th tách N2 thành N2b (di căn nhiều trạm trung thất cùng bên); tổ hợp này giữ nguyên nhóm giai đoạn.';
  }

  const survival = IASLC_SURVIVAL[ajcc9Stage];

  return {
    t,
    n,
    m,
    ajcc8Stage,
    ajcc9Stage,
    shiftDirection,
    shiftExplanation,
    clinicalSurvival2y5y: survival.clinical,
    pathologicSurvival2y5y: survival.pathologic,
    medianSurvivalNote: survival.mst,
    treatmentImplications: getStageImplication(ajcc9Stage, n, m),
  };
}

/**
 * Evaluates LDCT lung cancer screening eligibility across NCCN v1.2026,
 * USPSTF 2021, and CMS 2022 criteria.
 */
export function evaluateLdctScreening(
  input: LdctScreeningInput
): LdctScreeningResult {
  const warnings: string[] = [];

  if (input.hasSymptomsOrPriorLungCancer) {
    warnings.push(
      'Người bệnh có triệu chứng nghi ngờ hoặc tiền sử ung thư phổi → KHÔNG áp dụng tầm soát LDCT thường quy (chuyển sang quy trình chẩn đoán CT cản quang / theo dõi NSCL-17).'
    );
  }
  if (!input.isFitForCurative || input.hasCompetingMortality) {
    warnings.push(
      'Không đủ điều kiện chịu đựng điều trị triệt căn (PT/SABR/IGTA) hoặc có bệnh lý cạnh tranh gây tử vong gần (cập nhật NCCN v1.2026) → KHÔNG chỉ định tầm soát LDCT.'
    );
  }
  if (input.ageYears > 77 && input.isFitForCurative && !input.hasCompetingMortality) {
    warnings.push(
      'Tuổi >77: NCCN v1.2026 KHÔNG đặt tuổi trần cứng (cân nhắc tiếp tục nếu thể trạng tốt, đủ sức điều trị triệt căn), nhưng CMS 2022 dừng ở 77 và USPSTF 2021 dừng ở 80.'
    );
  }
  if (input.quitYears > 15 && input.ageYears >= 50 && (input.packYears >= 20 || input.smokingYears >= 20)) {
    warnings.push(
      'Đã cai thuốc >15 năm: NCCN v1.2026 BÁC BỎ mốc cai ≤15 năm (vì >40% ca ở cựu người hút xảy ra sau >15 năm cai), trong khi USPSTF/CMS vẫn loại trừ.'
    );
  }

  const baseEligible =
    !input.hasSymptomsOrPriorLungCancer &&
    input.isFitForCurative &&
    !input.hasCompetingMortality;

  let nccnEligible = false;
  let nccnCategory: LdctScreeningResult['nccnCategory'] = 'Không đủ tiêu chuẩn';
  let nccnReason = '';

  if (!baseEligible) {
    nccnReason =
      'Không đủ điều kiện cơ bản (có triệu chứng/tiền sử K phổi, không đủ sức trị triệt căn, hoặc có bệnh cạnh tranh tử vong gần).';
  } else if (input.ageYears >= 50 && input.packYears >= 20) {
    nccnEligible = true;
    nccnCategory = 'Cat 1';
    nccnReason =
      'Đạt chuẩn Category 1 (≥50 tuổi và ≥20 gói-năm, không giới hạn tuổi trần cứng hay số năm đã cai). Thực hiện Shared Decision-Making + LDCT ≤3 mGy, lát ≤1,5 mm, không cản quang.';
  } else if (input.ageYears >= 50 && input.smokingYears >= 20) {
    nccnEligible = true;
    nccnCategory = 'Cat 2B';
    nccnReason =
      'Đạt chuẩn mở rộng Category 2B (≥50 tuổi và tiền sử hút thuốc ≥20 năm — giúp giảm bất bình đẳng ở người hút ít điếu/ngày). Tư vấn Shared Decision-Making trước LDCT.';
  } else {
    nccnReason =
      'Chưa đạt ngưỡng tuổi ≥50 hoặc chưa đạt ≥20 gói-năm / ≥20 năm hút thuốc. Không tầm soát LDCT; không khuyến cáo X-quang ngực hay tế bào học đờm.';
  }

  const uspstfEligible =
    baseEligible &&
    input.ageYears >= 50 &&
    input.ageYears <= 80 &&
    input.packYears >= 20 &&
    input.quitYears <= 15;
  const uspstfReason = uspstfEligible
    ? 'Đủ tiêu chuẩn USPSTF 2021 Grade B (50–80 tuổi, ≥20 gói-năm, đang hút hoặc cai ≤15 năm).'
    : 'Không đạt USPSTF 2021 (yêu cầu 50–80 tuổi, ≥20 gói-năm, cai ≤15 năm và đủ kỳ vọng sống).';

  const cmsEligible =
    baseEligible &&
    input.ageYears >= 50 &&
    input.ageYears <= 77 &&
    input.packYears >= 20 &&
    input.quitYears <= 15;
  const cmsReason = cmsEligible
    ? 'Đủ tiêu chuẩn CMS 2022 (50–77 tuổi, ≥20 gói-năm, cai ≤15 năm, bắt buộc có buổi Shared Decision-Making).'
    : 'Không đạt CMS 2022 (yêu cầu 50–77 tuổi, ≥20 gói-năm, cai ≤15 năm).';

  return {
    nccnEligible,
    nccnCategory,
    nccnReason,
    uspstfEligible,
    uspstfReason,
    cmsEligible,
    cmsReason,
    warnings,
  };
}

/**
 * Evaluates pulmonary nodule management per NCCN Screening v1.2026 (LCS-2..11)
 * OR NCCN Incidental v3.2024 (separate rules — never mix!).
 */
export function evaluatePulmonaryNodule(
  input: PulmonaryNoduleInput
): PulmonaryNoduleResult {
  const alerts: string[] = [
    'Đo đường kính trung bình trên cửa sổ nhu mô phổi (cửa sổ trung thất bỏ sót GGO).',
  ];

  if (input.context === 'screening') {
    alerts.push(
      'KHÔNG áp dụng hướng dẫn Fleischner (nốt tình cờ) cho quần thể tầm soát LDCT! Tăng trưởng (Growth) = tăng >1,5 mm.'
    );

    if (input.density === 'infectious') {
      return {
        urgency: 'amber',
        headline: 'Nghi ngờ tổn thương viêm / nhiễm trùng nhiều ổ',
        action: 'Chụp lại LDCT sau 1–3 tháng',
        rationale:
          'NCCN v1.2026 (LCS): Không dùng kháng sinh kinh nghiệm mù thường quy; theo dõi thoái lui tổn thương bằng LDCT sau 1–3 tháng.',
        alerts,
      };
    }

    if (input.density === 'endobronchial') {
      return {
        urgency: 'orange',
        headline: 'Nốt nội khí–phế quản (Endobronchial — Lung-RADS v2022)',
        action: 'Cho bệnh nhân ho mạnh rồi chụp lại LDCT ≤ 1 tháng → Còn tồn tại: Nội soi phế quản',
        rationale:
          'Loại trừ nút nhầy đường thở trước khi làm nội soi phế quản chẩn đoán.',
        alerts,
      };
    }

    if (input.density === 'solid') {
      const s = input.totalSizeMm;
      if (input.status === 'baseline') {
        if (s < 6) {
          return {
            urgency: 'green',
            headline: `Nốt đặc nền < 6 mm (${s} mm)`,
            action: 'LDCT định kỳ hàng năm (mỗi 12 tháng)',
            rationale: 'Nguy cơ ác tính rất thấp ở nốt đặc nền <6 mm theo NCCN Screening v1.2026.',
            alerts,
          };
        }
        if (s < 8) {
          return {
            urgency: 'amber',
            headline: `Nốt đặc nền 6 đến < 8 mm (${s} mm)`,
            action: 'LDCT sau 6 tháng',
            rationale: 'Theo dõi ổn định hình thái/kích thước trước khi giáng bậc theo Lung-RADS v2022.',
            alerts,
          };
        }
        if (s < 15) {
          alerts.push(
            'Lưu ý: PET/CT độ nhạy thấp nếu phần đặc <8 mm và dương tính giả cao ở vùng lưu hành lao/nấm như Việt Nam.'
          );
          return {
            urgency: 'orange',
            headline: `Nốt đặc nền 8 đến < 15 mm (${s} mm)`,
            action: 'LDCT sau 3 tháng HOẶC cân nhắc FDG-PET/CT',
            rationale: 'Nếu ổn định sau 3 tháng → giáng bậc (stepped-down Lung-RADS v2022) về 6 tháng rồi hàng năm.',
            alerts,
          };
        }
        alerts.push(
          'Cảnh giác dương tính giả PET/CT do lao/nấm tại Việt Nam — cần xác nhận mô bệnh học khi nghi ngờ cao.'
        );
        return {
          urgency: 'red',
          headline: `Nốt đặc nền ≥ 15 mm (${s} mm)`,
          action: 'CT ngực có cản quang và/hoặc FDG-PET/CT và/hoặc Sinh thiết / Phẫu thuật',
          rationale: 'Ngưỡng nguy cơ cao cần đánh giá chẩn đoán tích cực ngay.',
          alerts,
        };
      }

      // Screening Solid: New (>=4mm) or Growing (>1.5mm)
      if (input.status === 'new' && s < 4) {
        return {
          urgency: 'green',
          headline: `Nốt đặc mới < 4 mm (${s} mm)`,
          action: 'LDCT định kỳ 12 tháng',
          rationale: 'NCCN Screening tính nốt mới đáng kể từ ngưỡng ≥ 4 mm.',
          alerts,
        };
      }
      if (input.status === 'new' && s < 6) {
        return {
          urgency: 'amber',
          headline: `Nốt đặc mới 4 đến < 6 mm (${s} mm)`,
          action: 'LDCT sau 6 tháng',
          rationale: 'Nốt đặc mới có xác suất ác tính cao hơn nốt nền cùng kích thước (NELSON: 10% vs 3%).',
          alerts,
        };
      }
      if (s < 8) {
        return {
          urgency: 'orange',
          headline: `Nốt đặc ${input.status === 'new' ? 'mới 6–<8 mm' : 'tăng trưởng <8 mm'} (${s} mm)`,
          action: 'LDCT sau 3 tháng',
          rationale: 'Theo dõi ngắn hạn 3 tháng do độ nhạy PET/CT còn thấp ở nốt <8 mm.',
          alerts,
        };
      }
      return {
        urgency: 'red',
        headline: `Nốt đặc ${input.status === 'new' ? 'mới' : 'tăng trưởng'} ≥ 8 mm (${s} mm)`,
        action: 'CT ngực có cản quang ± FDG-PET/CT → Nghi ngờ cao: Sinh thiết / Phẫu thuật',
        rationale: 'Nốt đặc mới hoặc tăng >1,5 mm đạt ≥8 mm có nguy cơ ác tính cao.',
        alerts,
      };
    }

    if (input.density === 'part_solid') {
      const total = input.totalSizeMm;
      const solid = Math.min(input.solidSizeMm, total);

      if (input.status === 'baseline') {
        if (total < 6) {
          return {
            urgency: 'green',
            headline: `Nốt bán đặc nền < 6 mm (tổng ${total} mm)`,
            action: 'LDCT hàng năm (mỗi 12 tháng)',
            rationale: 'Nốt bán đặc nền tổng đường kính <6 mm theo dõi định kỳ 12 tháng.',
            alerts,
          };
        }
        if (solid < 6) {
          return {
            urgency: 'amber',
            headline: `Nốt bán đặc nền ≥ 6 mm, phần đặc < 6 mm (${total} mm / đặc ${solid} mm)`,
            action: 'LDCT sau 6 tháng',
            rationale: 'Phần đặc <6 mm theo dõi sau 6 tháng để đánh giá tiến triển thành phần xâm lấn.',
            alerts,
          };
        }
        if (solid < 8) {
          return {
            urgency: 'orange',
            headline: `Nốt bán đặc nền có phần đặc 6 đến < 8 mm`,
            action: 'LDCT sau 3 tháng HOẶC cân nhắc FDG-PET/CT',
            rationale: 'Thành phần đặc 6–<8 mm gợi ý khả năng adenocarcinoma xâm lấn tối thiểu/xâm lấn.',
            alerts,
          };
        }
        return {
          urgency: 'red',
          headline: `Nốt bán đặc nền có phần đặc ≥ 8 mm (${solid} mm)`,
          action: 'CT ngực có cản quang và/hoặc FDG-PET/CT và/hoặc Sinh thiết / Phẫu thuật',
          rationale: 'Phần đặc ≥8 mm đạt ngưỡng chỉ định đánh giá chẩn đoán xác định (nguy cơ IAC cao).',
          alerts,
        };
      }

      // New or Growing part-solid
      if (solid >= 4) {
        return {
          urgency: 'red',
          headline: `Nốt bán đặc mới/tăng với phần đặc ≥ 4 mm (đặc ${solid} mm)`,
          action: 'CT ngực có cản quang ± FDG-PET/CT → Nghi ngờ cao: Sinh thiết / Phẫu thuật',
          rationale: 'Xuất hiện mới hoặc tăng thành phần đặc ≥4 mm trong tầm soát là dấu hiệu nguy cơ cao.',
          alerts,
        };
      }
      if (input.status === 'new' && total < 6) {
        return {
          urgency: 'amber',
          headline: `Nốt bán đặc mới < 6 mm`,
          action: 'LDCT sau 6 tháng',
          rationale: 'Theo dõi sớm sau 6 tháng để loại trừ viêm hoặc tiến triển nhanh.',
          alerts,
        };
      }
      return {
        urgency: 'orange',
        headline: `Nốt bán đặc có phần đặc mới/tăng < 4 mm (${solid} mm)`,
        action: 'LDCT sau 3 tháng',
        rationale: 'Đánh giá lại sau 3 tháng trước khi can thiệp xâm lấn.',
        alerts,
      };
    }

    // Screening GGO (<20 vs >=20 mm per NCCN v1.2026)
    const g = input.totalSizeMm;
    alerts.push(
      'NCCN v1.2026 siết ngưỡng GGO ở mốc 20 mm (chặt hơn Lung-RADS 1.1 là 30 mm). PET/CT có độ nhạy rất thấp với GGO/lepidic.'
    );
    if (input.status === 'growing' && g >= 20) {
      return {
        urgency: 'orange',
        headline: `Nốt kính mờ (GGO) tăng >1,5 mm và đạt ≥ 20 mm (${g} mm)`,
        action: 'LDCT sau 6 tháng HOẶC cân nhắc Sinh thiết / Phẫu thuật',
        rationale: 'GGO lớn ≥20 mm đang tăng trưởng cần hội chẩn đánh giá phẫu thuật bảo tồn nhu mô.',
        alerts,
      };
    }
    if (g >= 20 || input.status === 'growing') {
      return {
        urgency: 'amber',
        headline: `Nốt kính mờ (GGO) ${g >= 20 ? '≥ 20 mm' : 'tăng < 20 mm'} (${g} mm)`,
        action: 'LDCT sau 6 tháng',
        rationale: 'Theo dõi mỗi 6 tháng để phát hiện sớm xuất hiện thành phần đặc.',
        alerts,
      };
    }
    return {
      urgency: 'green',
      headline: `Nốt kính mờ (GGO) < 20 mm (${g} mm)`,
      action: 'LDCT định kỳ hàng năm (mỗi 12 tháng)',
      rationale: 'GGO thuần <20 mm tiến triển rất chậm (thường AAH/AIS).',
      alerts,
    };
  }

  // INCIDENTAL NODULE (NCCN v3.2024 / Fleischner)
  alerts.push(
    'Áp dụng cho nốt phát hiện TÌNH CỜ (Incidental NCCN v3.2024). Nốt GGO/bán đặc hay gặp ở nữ không hút thuốc, LUAD, EGFR+; nốt đặc hay gặp ở người hút thuốc, KRAS.'
  );
  const s = input.totalSizeMm;

  if (input.density === 'solid') {
    if (s < 6) {
      return {
        urgency: 'green',
        headline: `Nốt đặc tình cờ < 6 mm (${input.incidentalRisk === 'high' ? 'Nguy cơ cao' : 'Nguy cơ thấp'})`,
        action:
          input.incidentalRisk === 'high'
            ? 'Tùy chọn chụp CT kiểm tra sau 12 tháng'
            : 'Không cần theo dõi định kỳ',
        rationale: 'Nguy cơ ác tính <1% ở người nguy cơ thấp.',
        alerts,
      };
    }
    if (s <= 8) {
      return {
        urgency: 'amber',
        headline: `Nốt đặc tình cờ 6–8 mm (${s} mm)`,
        action:
          input.incidentalRisk === 'high'
            ? 'CT sau 6–12 tháng VÀ chụp nhắc lại lúc 18–24 tháng'
            : 'CT sau 6–12 tháng, cân nhắc chụp lại lúc 18–24 tháng',
        rationale: 'Theo dõi ổn định 2 năm giúp khẳng định lành tính cho nốt đặc.',
        alerts,
      };
    }
    return {
      urgency: 'red',
      headline: `Nốt đặc tình cờ > 8 mm (${s} mm)`,
      action: 'CT sau 3 tháng, FDG-PET/CT hoặc Sinh thiết mô',
      rationale: 'Cân nhắc xác suất ác tính lâm sàng và nguy cơ dương giả lao/nấm tại Việt Nam khi chỉ định PET/CT.',
      alerts,
    };
  }

  if (input.density === 'part_solid') {
    const solid = Math.min(input.solidSizeMm, s);
    if (s < 6) {
      return {
        urgency: 'green',
        headline: `Nốt bán đặc tình cờ đơn độc < 6 mm`,
        action: 'Không cần theo dõi định kỳ',
        rationale: 'Nốt bán đặc đơn độc <6 mm chưa cần theo dõi (nếu đa nốt dưới đặc <6 mm: CT 3–6 tháng → năm 2 & 4).',
        alerts,
      };
    }
    if (solid >= 6) {
      return {
        urgency: 'red',
        headline: `Nốt bán đặc tình cờ ≥ 6 mm với phần đặc ≥ 6 mm (${solid} mm)`,
        action: 'Cân nhắc FDG-PET/CT hoặc Sinh thiết / Phẫu thuật',
        rationale: 'Phần đặc ≥6 mm ở nốt bán đặc tồn tại dai dẳng có nguy cơ cao là adenocarcinoma xâm lấn.',
        alerts,
      };
    }
    return {
      urgency: 'amber',
      headline: `Nốt bán đặc tình cờ ≥ 6 mm (phần đặc < 6 mm)`,
      action: 'CT sau 3–6 tháng để xác nhận tồn tại → Nếu ổn định: CT hàng năm trong 5 năm',
      rationale: 'Cần theo dõi kéo dài đủ 5 năm vì tốc độ nhân đôi của LUAD bán đặc chậm hơn nốt đặc.',
      alerts,
    };
  }

  // Incidental Pure GGN
  if (s < 6) {
    return {
      urgency: 'green',
      headline: `Nốt kính mờ thuần (Pure GGN) tình cờ < 6 mm`,
      action: 'Không cần theo dõi định kỳ',
      rationale: 'Pure GGN đơn độc <6 mm không cần theo dõi thường quy (đa nốt <6 mm: CT 3–6 thg → năm 2 & 4).',
      alerts,
    };
  }
  return {
    urgency: 'amber',
    headline: `Nốt kính mờ thuần (Pure GGN) tình cờ ≥ 6 mm (${s} mm)`,
    action: 'CT sau 6–12 tháng → Nếu ổn định: CT mỗi 2 năm cho đến đủ 5 năm',
    rationale: 'Theo dõi đủ 5 năm để phát hiện sớm chuyển dạng thành phần đặc.',
    alerts,
  };
}

/**
 * Calculates predicted postoperative FEV1% and DLCO% (ppoFEV1 / ppoDLCO)
 * and stratifies CPET VO2max per Section 3.1 of NSCLC_All_In_One.md.
 */
export function calculatePreopPulmonaryFunction(
  input: PreopPulmonaryInput
): PreopPulmonaryResult {
  let reductionFraction = 0.15;
  switch (input.resectionType) {
    case 'lobectomy':
      reductionFraction = 0.15;
      break;
    case 'multisegment':
      reductionFraction = 0.12;
      break;
    case 'single_segment':
      reductionFraction = 0.05;
      break;
    case 'wedge':
      reductionFraction = 0.04;
      break;
    case 'custom_segments': {
      const segs = Math.max(1, Math.min(18, input.customSegmentsRemoved));
      reductionFraction = segs / 19;
      break;
    }
  }

  const ppoFev1Pct = Math.round(input.preopFev1Pct * (1 - reductionFraction) * 10) / 10;
  const ppoDlcoPct = Math.round(input.preopDlcoPct * (1 - reductionFraction) * 10) / 10;
  const needsCpet = ppoFev1Pct < 40 || ppoDlcoPct < 40;
  const dlcoRiskFlag = input.preopDlcoPct < 50;

  let vo2RiskTier: PreopPulmonaryResult['vo2RiskTier'] = null;
  let vo2Label: string | null = null;

  if (typeof input.vo2Max === 'number' && Number.isFinite(input.vo2Max) && input.vo2Max > 0) {
    if (input.vo2Max > 20) {
      vo2RiskTier = 'safe';
      vo2Label = 'VO₂max > 20 mL/kg/phút: Nguy cơ thấp — An toàn phẫu thuật cắt phổi.';
    } else if (input.vo2Max >= 15) {
      vo2RiskTier = 'intermediate';
      vo2Label = 'VO₂max 15–20 mL/kg/phút: Nguy cơ trung bình — Cân nhắc phẫu thuật với tối ưu hóa hô hấp/ERAS.';
    } else if (input.vo2Max >= 10) {
      vo2RiskTier = 'high';
      vo2Label = 'VO₂max 10–<15 mL/kg/phút: Nguy cơ cao — Cân nhắc cắt dưới thùy hạn chế hoặc SABR.';
    } else {
      vo2RiskTier = 'contraindicated';
      vo2Label = 'VO₂max < 10 mL/kg/phút: CHỐNG CHỈ ĐỊNH phẫu thuật cắt phổi lớn → Chuyển SABR / IGTA!';
    }
  }

  let summary = '';
  if (vo2RiskTier === 'contraindicated') {
    summary = 'Chống chỉ định phẫu thuật lớn do VO₂max < 10 mL/kg/phút → Chuyển phương án SABR (BED ≥100 Gy) hoặc IGTA.';
  } else if (needsCpet) {
    summary = 'ppoFEV1 hoặc ppoDLCO < 40% → BẮT BUỘC làm nghiệm pháp gắng sức tim–phổi CPET (đo VO₂max) và xạ hình tưới máu định lượng Tc-99m nếu khí phế thủng không đồng nhất.';
  } else if (dlcoRiskFlag) {
    summary = 'ppoFEV1 & ppoDLCO ≥ 40% nhưng DLCO nền < 50% làm tăng biến chứng hậu phẫu — cần tối ưu hóa hô hấp và cai thuốc lá ≥2 tuần (lý tưởng 4–8 tuần) trước mổ.';
  } else {
    summary = 'Dự báo hô hấp hậu phẫu đạt ngưỡng an toàn (ppoFEV1 ≥ 40% & ppoDLCO ≥ 40%). Vẫn cần đảm bảo truyền thống ppoFEV1 ≥ 0,8 L và cai thuốc lá trước mổ.';
  }

  return {
    reductionPct: Math.round(reductionFraction * 1000) / 10,
    ppoFev1Pct,
    ppoDlcoPct,
    needsCpet,
    dlcoRiskFlag,
    vo2RiskTier,
    vo2Label,
    summary,
  };
}

/**
 * Computes exact Amivantamab weight-based split dosing (<80 kg vs >=80 kg),
 * bag preparation, infusion rates, and SKIPPirr/COCOON/VTE safety bundle
 * per Section 6.3 (284/QĐ-QLD VN & NCCN v5.2026).
 */
export function calculateAmivantamabPlan(
  weightKg: number,
  regimen: AmivantamabRegimenMode
): AmivantamabPlanResult {
  const isHeavy = weightKg >= 80;
  const fullDoseMg = isHeavy ? 1400 : 1050;
  const vialsPerFullDose = isHeavy ? 4 : 3;
  const withdrawMlPerFullDose = vialsPerFullDose * 7;

  const schedule: AmivantamabPlanResult['schedule'] = isHeavy
    ? [
        {
          timepoint: 'Tuần 1 · Ngày 1 (W1D1)',
          doseMg: 350,
          vials: 1,
          withdrawMl: 7,
          infusionRate: '50 → 75 mL/giờ',
          routeNote: 'Tĩnh mạch ngoại biên (bắt buộc tiền mê Corticoid IV)',
        },
        {
          timepoint: 'Tuần 1 · Ngày 2 (W1D2)',
          doseMg: 1050,
          vials: 3,
          withdrawMl: 21,
          infusionRate: '35 → 50 mL/giờ',
          routeNote: 'Tĩnh mạch ngoại biên (bắt buộc tiền mê Corticoid IV)',
        },
        {
          timepoint: 'Tuần 2 (W2)',
          doseMg: 1400,
          vials: 4,
          withdrawMl: 28,
          infusionRate: '65 mL/giờ',
          routeNote: 'Tĩnh mạch ngoại biên',
        },
        {
          timepoint: 'Tuần 3 (W3)',
          doseMg: 1400,
          vials: 4,
          withdrawMl: 28,
          infusionRate: '85 mL/giờ',
          routeNote: 'Đường truyền riêng biệt, màng lọc PES 0,2/0,22 μm',
        },
        {
          timepoint: 'Tuần 4 & từ Tuần 5 (Q2W)',
          doseMg: 1400,
          vials: 4,
          withdrawMl: 28,
          infusionRate: '125 mL/giờ',
          routeNote: 'Lặp mỗi 2 tuần (Q2W) từ Tuần 5 (không chỉnh lại liều nếu cân nặng thay đổi về sau)',
        },
      ]
    : [
        {
          timepoint: 'Tuần 1 · Ngày 1 (W1D1)',
          doseMg: 350,
          vials: 1,
          withdrawMl: 7,
          infusionRate: '50 → 75 mL/giờ',
          routeNote: 'Tĩnh mạch ngoại biên (bắt buộc tiền mê Corticoid IV)',
        },
        {
          timepoint: 'Tuần 1 · Ngày 2 (W1D2)',
          doseMg: 700,
          vials: 2,
          withdrawMl: 14,
          infusionRate: '50 → 75 mL/giờ',
          routeNote: 'Tĩnh mạch ngoại biên (bắt buộc tiền mê Corticoid IV)',
        },
        {
          timepoint: 'Tuần 2 (W2)',
          doseMg: 1050,
          vials: 3,
          withdrawMl: 21,
          infusionRate: '85 mL/giờ',
          routeNote: 'Tĩnh mạch ngoại biên',
        },
        {
          timepoint: 'Tuần 3–4 (hàng tuần) & từ Tuần 5 (Q2W)',
          doseMg: 1050,
          vials: 3,
          withdrawMl: 21,
          infusionRate: '125 mL/giờ',
          routeNote: 'Lặp mỗi 2 tuần (Q2W) từ Tuần 5 (không chỉnh lại liều nếu cân nặng thay đổi về sau)',
        },
      ];

  const vnApprovalNote =
    regimen === 'mono_ex20ins'
      ? 'ĐÃ PHÊ DUYỆT tại Việt Nam theo QĐ 284/QĐ-QLD (03/06/2025) cho chỉ định đơn trị Bước 2+ EGFR Exon 20 insertion sau thất bại hóa chất platinum.'
      : regimen === 'ami_laz_mariposa'
        ? 'NCCN v5.2026 Cat 1 (MARIPOSA) — Tại Việt Nam (dữ liệu 2025) phối hợp Amivantamab + Lazertinib CHƯA được phê duyệt. BẮT BUỘC kháng đông dự phòng VTE (tỷ lệ VTE 37% vs 9%)!'
        : 'NCCN v5.2026 Cat 1 (PAPILLON 1L Ex20ins / MARIPOSA-2 2L sau Osimertinib) — Tại Việt Nam (dữ liệu 2025) phối hợp bước 1 với hóa chất CHƯA được phê duyệt.';

  return {
    weightTier: isHeavy ? '>=80kg' : '<80kg',
    fullDoseMg,
    vialsPerFullDose,
    withdrawMlPerFullDose,
    doseReductionStepsMg: isHeavy ? [1050, 700] : [700, 350],
    schedule,
    requiresAnticoagulation: regimen === 'ami_laz_mariposa',
    vnApprovalNote,
    skippirrProtocol: [
      'Dexamethasone uống 8 mg × 2 lần/ngày vào Ngày -2 và Ngày -1, cộng thêm 1 liều sáng C1D1 (tổng 5 liều → giảm IRR từ 67,4% xuống 22,5%, 0% ≥ Độ 3).',
      'Tiền mê chuẩn trước mỗi lần truyền: Kháng Histamine (Chlorphenamine 10 mg IV hoặc Diphenhydramine 25–50 mg) + Paracetamol 650–1.000 mg + Glucocorticoid IV (Dexamethasone 10 mg IV hoặc Methylprednisolone 40 mg IV bắt buộc trước W1D1 & W1D2).',
      'Nếu xảy ra IRR Độ 1–3: Ngưng truyền → Xử trí triệu chứng → Truyền lại ở tốc độ 50%. Tái phát Độ 3 hoặc bất kỳ Độ 4 → NGƯNG VĨNH VIỄN.',
    ],
    cocoonProtocol: [
      'Kháng sinh uống dự phòng: Doxycycline hoặc Minocycline.',
      'Lotion Clindamycin thoa da đầu (phòng viêm da đầu/rụng tóc).',
      'Dung dịch sát khuẩn Chlorhexidine ngâm/bôi quanh móng (phòng viêm quanh móng).',
      'Kem dưỡng ẩm không nhân mụn chứa Ceramide bôi hàng ngày.',
    ],
    preparationRules: [
      `Mỗi lọ Amivantamab chứa 350 mg / 7 mL. Hút bỏ đúng 7 mL/lọ (${withdrawMlPerFullDose} mL cho liều đầy đủ ${fullDoseMg} mg) từ túi 250 mL D5W hoặc NaCl 0,9%, sau đó bơm đúng thể tích thuốc vào túi, đảo nhẹ (KHÔNG LẮC).`,
      'Truyền qua màng lọc PES gắn dây 0,2 hoặc 0,22 μm ít gắn protein, trên đường truyền tĩnh mạch riêng biệt, hoàn tất trong vòng ≤ 10 giờ ở nhiệt độ phòng.',
      'Hoặc cân nhắc chế phẩm tiêm dưới da SC (amivantamab + hyaluronidase-lpuj) nếu khả dụng.',
    ],
  };
}
