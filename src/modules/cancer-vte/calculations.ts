import { formatViNumber, parseClinicalNumber } from '../../utils/format';
import { CANCER_SITE_OPTIONS } from './constants';
import type {
  CancerVteCalculationResult,
  CancerVteFormState,
  FourTInput,
  ImproveBleedingInput,
  KhoranaInput,
  PaduaInput,
  SpesiInput,
  VteAlert,
  VteMissingField,
  VteVerdictTone,
} from './types';

/**
 * Rounds calculated Enoxaparin mg dose to nearest standard VN syringe
 * (20 / 30 / 40 / 60 / 80 / 100 mg, or nearest 10 mg above 100 mg).
 */
export function roundEnoxaparinSyringeMg(rawMg: number): number {
  if (rawMg <= 0) return 0;
  if (rawMg > 100) {
    return Math.round(rawMg / 10) * 10;
  }
  const standards = [20, 30, 40, 60, 80, 100];
  let best = standards[0];
  let bestDiff = Math.abs(rawMg - best);
  for (const s of standards) {
    const diff = Math.abs(rawMg - s);
    if (diff < bestDiff) {
      best = s;
      bestDiff = diff;
    }
  }
  return best;
}

export function calculateBmi(weightKg: number, heightCm: number): number {
  const heightM = heightCm / 100;
  return Math.round((weightKg / (heightM * heightM)) * 10) / 10;
}

export function calculateUfhDosing(weightKg: number): {
  bolusIu: number;
  infusionIuPerHr: number;
} {
  return {
    bolusIu: Math.min(10000, Math.round(weightKg * 80)),
    infusionIuPerHr: Math.round(weightKg * 18),
  };
}

export function calculateCancerVte(
  form: CancerVteFormState
): CancerVteCalculationResult {
  const missingFields: VteMissingField[] = [];
  const requiredCountTotal = 6;

  const weightKg = parseClinicalNumber(form.weightKg);
  if (weightKg === null || weightKg < 20 || weightKg > 250) {
    missingFields.push({
      fieldKey: 'weightKg',
      label: 'Cân nặng (kg)',
      reason: form.weightKg.trim() ? 'Nhập cân nặng hợp lệ (20–250 kg)' : undefined,
    });
  }

  const heightCm = parseClinicalNumber(form.heightCm);
  if (heightCm === null || heightCm < 100 || heightCm > 230) {
    missingFields.push({
      fieldKey: 'heightCm',
      label: 'Chiều cao (cm)',
      reason: form.heightCm.trim() ? 'Nhập chiều cao hợp lệ (100–230 cm)' : undefined,
    });
  }

  const crCl = parseClinicalNumber(form.crClMlMin);
  if (crCl === null || crCl < 1 || crCl > 250) {
    missingFields.push({
      fieldKey: 'crClMlMin',
      label: 'Chức năng thận CrCl (mL/phút)',
      reason: form.crClMlMin.trim() ? 'Nhập CrCl hợp lệ (1–250 mL/phút)' : undefined,
    });
  }

  const platelets = parseClinicalNumber(form.plateletsGL);
  if (platelets === null || platelets < 1 || platelets > 1500) {
    missingFields.push({
      fieldKey: 'plateletsGL',
      label: 'Tiểu cầu PLT (G/L)',
      reason: form.plateletsGL.trim() ? 'Nhập tiểu cầu hợp lệ (1–1500 G/L)' : undefined,
    });
  }

  if (!form.cancerSite) {
    missingFields.push({
      fieldKey: 'cancerSite',
      label: 'Vị trí & Bối cảnh Ung thư',
    });
  }

  if (!form.liverFunction) {
    missingFields.push({
      fieldKey: 'liverFunction',
      label: 'Chức năng gan',
    });
  }

  const bmi =
    weightKg !== null && heightCm !== null
      ? calculateBmi(weightKg, heightCm)
      : null;

  const siteMeta = form.cancerSite
    ? CANCER_SITE_OPTIONS.find((s) => s.id === form.cancerSite) ?? null
    : null;

  // Quick Khorana calculation (available whenever site + PLT + BMI are known)
  let khoranaQuickScore: number | null = null;
  let khoranaNotApplicableReason: string | null = null;
  if (siteMeta) {
    if (siteMeta.khoranaPoints === null) {
      khoranaNotApplicableReason =
        form.cancerSite === 'myeloma'
          ? 'Không áp dụng Khorana cho Đa u tủy xương (dùng SAVED / IMPEDE-VTE).'
          : 'Không áp dụng Khorana cho u não nguyên phát / bạch cầu cấp.';
    } else if (platelets !== null && bmi !== null) {
      khoranaQuickScore =
        siteMeta.khoranaPoints +
        (platelets >= 350 ? 1 : 0) +
        (form.wbcOver11 ? 1 : 0) +
        (form.hbUnder10OrEsa ? 1 : 0) +
        (bmi >= 35 ? 1 : 0);
    }
  }

  if (
    missingFields.length > 0 ||
    weightKg === null ||
    heightCm === null ||
    bmi === null ||
    crCl === null ||
    platelets === null ||
    !form.cancerSite ||
    !form.liverFunction
  ) {
    return {
      isReady: false,
      requiredCountTotal,
      missingFields,
      weightKg,
      heightCm,
      bmi,
      crCl,
      platelets,
      isDoacBlocked: false,
      doacBlockReasons: [],
      isHeparinBlocked: form.suspectedHit,
      khoranaQuickScore,
      khoranaNotApplicableReason,
      verdictTone: null,
      verdictBadge: null,
      primaryRecommendation: null,
      primaryRegimenTitle: null,
      primaryRegimenDetails: [],
      alternativeRegimenText: null,
      durationText: null,
      enoxaparinDoseMg: null,
      enoxaparinRoundedMg: null,
      enoxaparinIntervalLabel: null,
      ufhBolusIu: null,
      ufhInfusionIuPerHr: null,
      rtPaWeightDoseMg: null,
      alerts: [],
    };
  }

  // Evaluate DOAC contraindications / avoidance triggers (Spec Section 3.3B & ALERT 1)
  const doacBlockReasons: string[] = [];
  if (crCl < 30) {
    doacBlockReasons.push(
      `Suy thận nặng (CrCl ${formatViNumber(crCl, 0)} < 30 mL/phút)`
    );
  }
  if (platelets < 50) {
    doacBlockReasons.push(
      `Giảm tiểu cầu nặng (PLT ${formatViNumber(platelets, 0)} < 50 G/L)`
    );
  }
  if (form.liverFunction === 'impaired') {
    doacBlockReasons.push(
      'Suy gan trung bình–nặng (Child-Pugh B/C hoặc AST/ALT > 3× ULN)'
    );
  }
  if (form.strongCypPgpOrAps) {
    doacBlockReasons.push(
      'Tương tác thuốc mạnh CYP3A4/P-gp hoặc Hội chứng kháng phospholipid (APS)'
    );
  }
  if (
    form.cancerSite === 'gastric_esophageal' ||
    form.cancerSite === 'gi_other_unresected'
  ) {
    doacBlockReasons.push(
      'U dạ dày–thực quản / đường tiêu hóa chưa cắt (nguy cơ xuất huyết tiêu hóa cao)'
    );
  }
  if (form.cancerSite === 'genitourinary') {
    doacBlockReasons.push(
      'U đường tiết niệu nguy cơ xuất huyết cao (ưu tiên LMWH)'
    );
  }
  if (form.cancerSite === 'brain') {
    doacBlockReasons.push(
      'U não nguyên phát / di căn não (ESMO ưu tiên LMWH)'
    );
  }
  if (form.gastricResectionOrVomiting) {
    doacBlockReasons.push(
      'Sau cắt dạ dày / nôn nhiều (nguy cơ giảm hấp thu thuốc đường uống)'
    );
  }

  const isDoacBlocked = doacBlockReasons.length > 0;
  const isHeparinBlocked = form.suspectedHit;
  const ufh = calculateUfhDosing(weightKg);
  const rtPaWeightDoseMg = Math.round(weightKg * 0.6 * 10) / 10;

  let verdictTone: VteVerdictTone;
  let verdictBadge: string;
  let primaryRecommendation: string;
  let primaryRegimenTitle: string;
  const primaryRegimenDetails: string[] = [];
  let alternativeRegimenText: string | null = null;
  let durationText: string;

  let enoxaparinDoseMg: number | null = null;
  let enoxaparinRoundedMg: number | null = null;
  let enoxaparinIntervalLabel: string | null = null;
  let ufhBolusIu: number | null = null;
  let ufhInfusionIuPerHr: number | null = null;
  let usesHeparinOrLmwh = false;
  let ivcFilterConsidered = false;

  // --- DECISION ENGINE ---
  if (form.absoluteContraindication) {
    // ABSOLUTE CONTRAINDICATION -> LOCK ALL ANTICOAGULANTS
    verdictTone = 'red';
    verdictBadge = 'KHÓA THUỐC CHỐNG ĐÔNG — CHỐNG CHỈ ĐỊNH TUYỆT ĐỐI';
    if (form.mode === 'treatment') {
      ivcFilterConsidered = true;
      primaryRecommendation = 'Ngừng / Không dùng chống đông — Xét Lưới lọc IVC tạm thời';
      primaryRegimenTitle =
        'Chống chỉ định tuyệt đối (Chảy máu nặng đang hoạt động / XH nội sọ / Catheter trục thần kinh)';
      primaryRegimenDetails.push(
        'Với DVT đoạn gần hoặc PE cấp mới (< 1 tháng) không thể dùng chống đông: hội chẩn đặt Lưới lọc tĩnh mạch chủ dưới (IVC filter) loại có thể rút.'
      );
      primaryRegimenDetails.push(
        'KHÔNG dùng tất áp lực (GCS) / bơm hơi ngắt quãng (IPC) ở chi có DVT cấp chưa chống đông.'
      );
      durationText =
        'Đánh giá hàng ngày để khởi động lại chống đông và RÚT lưới lọc IVC ngay khi hết chống chỉ định chảy máu.';
    } else {
      primaryRecommendation = 'Khóa thuốc dự phòng — Chuyển Dự phòng cơ học (IPC)';
      primaryRegimenTitle =
        'Dùng thiết bị ép hơi ngắt quãng chi dưới (IPC) liên tục khi nằm giường';
      primaryRegimenDetails.push(
        'Chống chỉ định tuyệt đối của IPC/GCS: DVT cấp chưa dùng chống đông, suy động mạch chi dưới nặng (GCS).'
      );
      primaryRegimenDetails.push(
        'Thận trọng: khối máu tụ lớn, loét/vết thương da vùng chi dưới, bệnh thần kinh ngoại biên.'
      );
      durationText =
        'Duy trì IPC suốt thời gian nằm viện và chuyển sang chống đông dược lý ngay khi hết chống chỉ định.';
    }
  } else if (form.mode === 'treatment' && form.hemodynamicInstability) {
    // HIGH-RISK PE (HEMODYNAMIC INSTABILITY)
    verdictTone = 'red';
    verdictBadge = 'CẤP CỨU PE NGUY CƠ CAO — RỐI LOẠN HUYẾT ĐỘNG';
    if (isHeparinBlocked) {
      primaryRecommendation = 'Tiêu sợi huyết (rt-PA) + Chống đông KHÔNG Heparin (nghi HIT)';
      primaryRegimenTitle = `Alteplase (rt-PA) 100 mg TM / 2 giờ + Argatroban / Bivalirudin (KHÓA UFH/LMWH)`;
      primaryRegimenDetails.push(
        `Alteplase (rt-PA): 100 mg TM trong 2 giờ (BYT có thể dùng 0,6 mg/kg = ${formatViNumber(rtPaWeightDoseMg, 1)} mg trong 15 phút; giảm 50 mg nếu tuổi > 75, mới mổ < 1 tháng hoặc nguy cơ chảy máu cao).`
      );
      primaryRegimenDetails.push(
        'Bệnh nhân nghi ngờ/tiền sử HIT → TUYỆT ĐỐI KHÔNG dùng UFH/LMWH; hội chẩn Hồi sức–Huyết học dùng Argatroban hoặc Bivalirudin và xét nghiệm PF4-ELISA.'
      );
    } else {
      usesHeparinOrLmwh = true;
      ufhBolusIu = ufh.bolusIu;
      ufhInfusionIuPerHr = ufh.infusionIuPerHr;
      primaryRecommendation = 'UFH truyền TM ngay + Tiêu sợi huyết toàn thân (Alteplase rt-PA)';
      primaryRegimenTitle = `UFH Bolus ${formatViNumber(ufh.bolusIu, 0)} IU → Truyền ${formatViNumber(ufh.infusionIuPerHr, 0)} IU/giờ + rt-PA 100 mg / 2 giờ`;
      primaryRegimenDetails.push(
        `UFH khởi đầu: Bolus ${formatViNumber(ufh.bolusIu, 0)} IU (80 IU/kg, max 10.000 IU) → Bơm tiêm điện ${formatViNumber(ufh.infusionIuPerHr, 0)} IU/giờ (18 IU/kg/giờ), chỉnh theo aPTT 1,5–2,5× chứng.`
      );
      primaryRegimenDetails.push(
        `Alteplase (rt-PA): 100 mg TM trong 2 giờ (hoặc phác đồ BYT 0,6 mg/kg = ${formatViNumber(rtPaWeightDoseMg, 1)} mg trong 15 phút; cân nhắc 50 mg nếu > 75 tuổi, mới mổ < 1 tháng, nguy cơ chảy máu cao).`
      );
      primaryRegimenDetails.push(
        'Ngừng truyền UFH trong lúc truyền rt-PA; truyền lại UFH (KHÔNG bolus) sau 15–30 phút hoặc khi aPTT < 2× chứng.'
      );
    }
    alternativeRegimenText =
      'Nếu chống chỉ định tiêu sợi huyết: can thiệp hút huyết khối qua ống thông (CDT), lấy huyết khối phẫu thuật hoặc hỗ trợ VA-ECMO (hội chẩn đội PERT).';
    durationText =
      'Sau ổn định huyết động 24–48 giờ: chuyển sang LMWH hoặc DOAC điều trị duy trì tối thiểu 3–6 tháng và kéo dài khi ung thư còn hoạt động.';
  } else if (isHeparinBlocked) {
    // SUSPECTED / HISTORY OF HIT -> LOCK ALL UFH & LMWH
    verdictTone = 'red';
    verdictBadge = 'KHÓA TOÀN BỘ UFH & LMWH — NGHI NGỜ / TIỀN SỬ HIT';
    if (form.mode === 'treatment' && platelets < 25) {
      ivcFilterConsidered = true;
      primaryRecommendation = 'NGỪNG mọi Heparin & Tạm ngừng chống đông (PLT < 25 G/L)';
      primaryRegimenTitle =
        'Khóa UFH/LMWH (kể cả tráng catheter) · Tính 4T Score & PF4-ELISA ngay';
      primaryRegimenDetails.push(
        'Tiểu cầu < 25 G/L kết hợp nghi HIT: hội chẩn Huyết học tối khẩn trước khi khởi trị chống đông không Heparin (Argatroban / Bivalirudin).'
      );
      primaryRegimenDetails.push(
        'TUYỆT ĐỐI KHÔNG dùng Warfarin khi tiểu cầu chưa hồi phục ≥ 150 G/L (nguy cơ hoại tử chi tĩnh mạch).'
      );
    } else if (!isDoacBlocked && platelets >= 50) {
      primaryRecommendation =
        form.mode === 'treatment'
          ? 'Chống đông KHÔNG Heparin: Apixaban hoặc Rivaroxaban (nếu ổn định)'
          : 'Dự phòng KHÔNG Heparin: Apixaban 2,5 mg × 2 hoặc Fondaparinux 2,5 mg/ngày';
      primaryRegimenTitle =
        form.mode === 'treatment'
          ? 'Apixaban 10 mg × 2 × 7 ngày → 5 mg × 2 | Hoặc Rivaroxaban 15 mg × 2 × 21 ngày → 20 mg × 1'
          : 'Apixaban 2,5 mg × 2/ngày hoặc Rivaroxaban 10 mg/ngày (hoặc Fondaparinux 2,5 mg TDD/ngày nếu CrCl ≥ 30)';
      primaryRegimenDetails.push(
        'NGỪNG NGAY mọi nguồn Heparin/LMWH (kể cả Heparin tráng buồng tiêm/catheter) và đánh giá ngay Thang điểm 4T + kháng thể PF4-ELISA.'
      );
      primaryRegimenDetails.push(
        'Nếu bệnh nhân nặng / không ổn định huyết động / nguy cơ phẫu thuật sớm: dùng Argatroban hoặc Bivalirudin đường tĩnh mạch.'
      );
      primaryRegimenDetails.push(
        'TUYỆT ĐỐI KHÔNG khởi trị Warfarin khi tiểu cầu chưa hồi phục ≥ 150 G/L.'
      );
    } else {
      primaryRecommendation =
        'Chống đông KHÔNG Heparin đường TM: Argatroban / Bivalirudin (Hội chẩn Huyết học)';
      primaryRegimenTitle =
        'DOAC cũng bị khóa — Khóa UFH/LMWH, dùng Argatroban (chuyển hóa gan) hoặc Bivalirudin';
      primaryRegimenDetails.push(
        'NGỪNG NGAY mọi nguồn Heparin/LMWH (kể cả tráng catheter), tính ngay Thang điểm 4T & xét nghiệm PF4-ELISA.'
      );
      if (crCl >= 30 && platelets >= 50) {
        primaryRegimenDetails.push(
          `Nếu lâm sàng ổn định và không có catheter trục thần kinh: có thể cân nhắc Fondaparinux (${weightKg < 50 ? '5 mg' : weightKg <= 100 ? '7,5 mg' : '10 mg'} TDD/ngày điều trị; thận trọng nếu < 50 kg / > 75 tuổi).`
        );
      }
      primaryRegimenDetails.push(
        'TUYỆT ĐỐI KHÔNG dùng Warfarin khi tiểu cầu chưa hồi phục ≥ 150 G/L.'
      );
    }
    durationText =
      form.mode === 'treatment'
        ? 'Nếu xác định HIT kèm huyết khối: duy trì chống đông không Heparin tối thiểu 3 tháng (và kéo dài khi ung thư còn hoạt động).'
        : 'Đánh giá lại sau khi có kết quả 4T / PF4-ELISA; ghi cảnh báo dị ứng Heparin vĩnh viễn vào hồ sơ bệnh án nếu HIT dương tính.';
  } else if (form.mode === 'treatment') {
    // =========================================================================
    // MODE A: ACUTE CANCER-ASSOCIATED VTE TREATMENT (NCCN 1.2026 / ESMO / ASCO)
    // =========================================================================
    if (platelets < 25) {
      // PLT < 25 G/L -> HOLD ANTICOAGULATION
      verdictTone = 'red';
      verdictBadge = 'TẠM NGỪNG CHỐNG ĐÔNG (PLT < 25 G/L — QUY TẮC 50/25)';
      ivcFilterConsidered = form.treatmentSubtype === 'dvt_proximal_pe';
      primaryRecommendation = 'TẠM NGỪNG toàn bộ thuốc chống đông';
      primaryRegimenTitle = `Tiểu cầu ${formatViNumber(platelets, 0)} G/L (< 25 G/L) — Nguy cơ xuất huyết tự phát rất cao`;
      primaryRegimenDetails.push(
        'Ngừng tạm thời mọi thuốc chống đông (DOAC, LMWH, UFH, Warfarin) và theo dõi công thức máu hàng ngày.'
      );
      if (form.treatmentSubtype === 'dvt_proximal_pe') {
        primaryRegimenDetails.push(
          'Nếu DVT đoạn gần hoặc PE cấp mới (< 1 tháng) đe dọa tính mạng: hội chẩn đặt Lưới lọc IVC tạm thời hoặc truyền tiểu cầu duy trì ≥ 50 G/L để dùng Enoxaparin liều điều trị.'
        );
      }
      durationText =
        'Khởi động lại Enoxaparin 50% liều khi PLT lên 25–50 G/L (nếu nguy cơ thấp) và về liều ĐẦY ĐỦ ngay khi PLT ≥ 50 G/L.';
    } else if (platelets < 50) {
      // PLT 25–49 G/L -> NCCN VTE-F 50/25 RULE (NO DOAC)
      usesHeparinOrLmwh = true;
      verdictTone = 'amber';
      const isLowRisk =
        form.recurrenceRisk === 'low' || form.treatmentSubtype === 'dvt_distal';

      if (isLowRisk) {
        enoxaparinDoseMg = Math.round(weightKg * 0.5 * 10) / 10;
        enoxaparinRoundedMg = roundEnoxaparinSyringeMg(enoxaparinDoseMg);
        enoxaparinIntervalLabel = crCl < 30 ? 'mỗi 24 giờ (CrCl < 30)' : 'mỗi 12 giờ';
        verdictBadge = 'GIẢM 50% LIỀU ENOXAPARIN (PLT 25–50 G/L · NGUY CƠ THẤP)';
        primaryRecommendation = `Enoxaparin giảm nửa liều: ${formatViNumber(enoxaparinDoseMg, 1)} mg (≈ ${enoxaparinRoundedMg} mg) TDD ${enoxaparinIntervalLabel}`;
        primaryRegimenTitle = `Quy tắc 50/25 G/L (NCCN VTE-F) — KHÓA DOAC · Giảm 50% liều LMWH`;
        primaryRegimenDetails.push(
          `Công thức: 0,5 mg/kg × ${formatViNumber(weightKg, 1)} kg = ${formatViNumber(enoxaparinDoseMg, 1)} mg → làm tròn thực tế ${enoxaparinRoundedMg} mg TDD ${enoxaparinIntervalLabel}.`
        );
        primaryRegimenDetails.push(
          'Áp dụng cho nguy cơ tái phát thấp (> 1 tháng sau chẩn đoán VTE, DVT đoạn xa hoặc huyết khối catheter ổn định).'
        );
        if (crCl < 30) {
          primaryRegimenDetails.push(
            'Lưu ý kèm suy thận nặng (CrCl < 30): cân nhắc đo anti-Xa hoặc chuyển UFH nếu nguy cơ chảy máu rất cao.'
          );
        }
      } else {
        const factor = bmi >= 40 ? 0.8 : 1.0;
        enoxaparinDoseMg = Math.round(weightKg * factor * 10) / 10;
        enoxaparinRoundedMg = roundEnoxaparinSyringeMg(enoxaparinDoseMg);
        enoxaparinIntervalLabel = crCl < 30 ? 'mỗi 24 giờ (CrCl < 30)' : 'mỗi 12 giờ';
        ivcFilterConsidered = true;
        verdictBadge = 'LIỀU ĐỦ + TRUYỀN TIỂU CẦU ≥ 50 G/L (PLT 25–50 · NGUY CƠ CAO)';
        primaryRecommendation = `Enoxaparin liều đủ ${formatViNumber(enoxaparinDoseMg, 1)} mg (≈ ${enoxaparinRoundedMg} mg) ${enoxaparinIntervalLabel} + Truyền tiểu cầu`;
        primaryRegimenTitle =
          'Nguy cơ tái phát CAO (DVT gần / PE < 1 tháng) — Giữ PLT ≥ 50 G/L hoặc đặt IVC filter tạm';
        primaryRegimenDetails.push(
          `Liều đủ Enoxaparin (${formatViNumber(factor, 1)} mg/kg${bmi >= 40 ? ' do BMI ≥ 40' : ''}): ${formatViNumber(enoxaparinDoseMg, 1)} mg → ống ${enoxaparinRoundedMg} mg TDD ${enoxaparinIntervalLabel}.`
        );
        primaryRegimenDetails.push(
          'Truyền khối tiểu cầu duy trì PLT ≥ 50 G/L (hoặc 40–50 G/L) trong suốt giai đoạn cấp; nếu kháng truyền tiểu cầu / không nâng được → xem xét đặt Lưới lọc IVC tạm thời.'
        );
      }
      durationText =
        'Theo dõi công thức máu mỗi 24–48 giờ; chuyển về liều chuẩn đầy đủ (không cần truyền TC) ngay khi PLT hồi phục ≥ 50 G/L.';
    } else if (crCl < 30) {
      // SEVERE RENAL IMPAIRMENT CrCl < 30 mL/min (PLT >= 50)
      usesHeparinOrLmwh = true;
      ufhBolusIu = ufh.bolusIu;
      ufhInfusionIuPerHr = ufh.infusionIuPerHr;
      enoxaparinDoseMg = Math.round(weightKg * 1.0 * 10) / 10;
      enoxaparinRoundedMg = roundEnoxaparinSyringeMg(enoxaparinDoseMg);
      enoxaparinIntervalLabel = 'mỗi 24 giờ';

      verdictTone = 'amber';
      verdictBadge = `ƯU TIÊN UFH (SUY THẬN NẶNG CrCl ${formatViNumber(crCl, 0)} < 30 mL/phút)`;
      primaryRecommendation = `UFH TM: Bolus ${formatViNumber(ufh.bolusIu, 0)} IU → Truyền ${formatViNumber(ufh.infusionIuPerHr, 0)} IU/giờ`;
      primaryRegimenTitle =
        'Khóa DOAC, Dalteparin & Fondaparinux — UFH là lựa chọn hàng 1 ở CrCl < 30';
      primaryRegimenDetails.push(
        `UFH bơm tiêm điện: Bolus ${formatViNumber(ufh.bolusIu, 0)} IU (80 IU/kg, tối đa 10.000 IU) → Truyền ${formatViNumber(ufh.infusionIuPerHr, 0)} IU/giờ (18 IU/kg/giờ), chỉnh theo aPTT mỗi 6h (đích 46–70 giây / 1,5–2,5× chứng).`
      );
      if (crCl >= 15) {
        primaryRegimenDetails.push(
          `Thay thế (CrCl 15–29 mL/phút): Enoxaparin chỉnh liều 1 mg/kg mỗi 24 giờ = ${formatViNumber(enoxaparinDoseMg, 1)} mg (ống ${enoxaparinRoundedMg} mg TDD mỗi 24 giờ); cân nhắc định lượng hoạt tính anti-Xa.`
        );
      } else {
        primaryRegimenDetails.push(
          'CrCl < 15 mL/phút: TRÁNH dùng Enoxaparin (tích lũy gây chảy máu nặng) — dùng UFH.'
        );
      }
      alternativeRegimenText =
        'Sau giai đoạn cấp: chuyển Warfarin (bắc cầu UFH, đích INR 2–3) hoặc cân nhắc Apixaban thận trọng nếu chạy thận nhân tạo chu kỳ (NCCN 2026).';
      durationText =
        'Tối thiểu 3–6 tháng và kéo dài chừng nào ung thư còn hoạt động / đang điều trị.';
    } else if (isDoacBlocked) {
      // LMWH PREFERRED (GI/GU unresected, impaired liver, strong CYP/APS, brain, vomiting)
      usesHeparinOrLmwh = true;
      const factor = bmi >= 40 ? 0.8 : 1.0;
      enoxaparinDoseMg = Math.round(weightKg * factor * 10) / 10;
      enoxaparinRoundedMg = roundEnoxaparinSyringeMg(enoxaparinDoseMg);
      enoxaparinIntervalLabel = 'mỗi 12 giờ';

      verdictTone = 'teal';
      verdictBadge = 'ƯU TIÊN LMWH (ENOXAPARIN) — KHÓA / TRÁNH DOAC';
      primaryRecommendation = `Enoxaparin ${formatViNumber(enoxaparinDoseMg, 1)} mg (ống ${enoxaparinRoundedMg} mg) TDD mỗi 12 giờ`;
      primaryRegimenTitle =
        bmi >= 40
          ? `Chỉnh liều béo phì (BMI ${formatViNumber(bmi, 1)} ≥ 40): 0,8 mg/kg mỗi 12 giờ`
          : `Liều chuẩn điều trị: 1,0 mg/kg mỗi 12 giờ (làm tròn ống 40/60/80/100 mg)`;
      primaryRegimenDetails.push(
        `Enoxaparin TDD: ${formatViNumber(factor, 1)} mg/kg × ${formatViNumber(weightKg, 1)} kg = ${formatViNumber(enoxaparinDoseMg, 1)} mg → dùng ống ${enoxaparinRoundedMg} mg mỗi 12 giờ (sau tháng 1 có thể cân nhắc 1,5 mg/kg ≈ ${roundEnoxaparinSyringeMg(weightKg * 1.5)} mg × 1 lần/ngày).`
      );
      primaryRegimenDetails.push(
        `Dalteparin (Cat 1 nếu sẵn có): 200 IU/kg/ngày (${formatViNumber(Math.round(weightKg * 200), 0)} IU/ngày) × 30 ngày → 150 IU/kg/ngày (${formatViNumber(Math.round(weightKg * 150), 0)} IU/ngày).`
      );
      if (form.strongCypPgpOrAps) {
        alternativeRegimenText =
          'Lưu ý APS (Hội chứng kháng phospholipid): Ưu tiên Warfarin (INR 2–3, bắc cầu LMWH ≥ 5 ngày) thay vì DOAC.';
      } else if (
        form.liverFunction === 'normal' &&
        (form.cancerSite === 'gastric_esophageal' ||
          form.cancerSite === 'gi_other_unresected' ||
          form.cancerSite === 'genitourinary')
      ) {
        alternativeRegimenText =
          'Nếu bệnh nhân tuyệt đối từ chối tiêm hàng ngày: Apixaban (ít XH tiêu hóa nhất nhóm DOAC — Cat 2B NCCN 2026) có thể cân nhắc sau tư vấn kỹ nguy cơ chảy máu.';
      }
      durationText =
        'Tối thiểu 3–6 tháng và kéo dài vô thời hạn chừng nào ung thư còn hoạt động; có thể xem xét chuyển DOAC khi tổn thương đường tiêu hóa đã cắt/ổn định.';
    } else {
      // DOAC PREFERRED (Standard Cancer-Associated VTE)
      const factor = bmi >= 40 ? 0.8 : 1.0;
      enoxaparinDoseMg = Math.round(weightKg * factor * 10) / 10;
      enoxaparinRoundedMg = roundEnoxaparinSyringeMg(enoxaparinDoseMg);
      enoxaparinIntervalLabel = 'mỗi 12 giờ';

      verdictTone = 'emerald';
      verdictBadge = 'ƯU TIÊN DOAC (APIXABAN CAT 1 / RIVAROXABAN CAT 2A)';
      primaryRecommendation = 'Apixaban (Cat 1) hoặc Rivaroxaban (Cat 2A) đường uống';
      primaryRegimenTitle =
        'Đủ điều kiện an toàn DOAC (không u GI chưa cắt, CrCl ≥ 30, PLT ≥ 50, gan BT)';
      primaryRegimenDetails.push(
        'Apixaban (Ưu tiên số 1 — Cat 1): 10 mg × 2 lần/ngày trong 7 ngày đầu → 5 mg × 2 lần/ngày.'
      );
      primaryRegimenDetails.push(
        'Rivaroxaban (Cat 2A — sẵn có tại VN): 15 mg × 2 lần/ngày trong 21 ngày đầu (bắt buộc uống cùng bữa ăn) → 20 mg × 1 lần/ngày.'
      );
      alternativeRegimenText = `Nếu cần dùng đường tiêm (LMWH): Enoxaparin ${formatViNumber(enoxaparinDoseMg, 1)} mg (ống ${enoxaparinRoundedMg} mg) TDD mỗi 12 giờ (${formatViNumber(factor, 1)} mg/kg).`;
      const keepFullAfter6Mo =
        bmi > 30 &&
        (form.cancerSite === 'pancreas' || form.cancerSite === 'brain');
      durationText = keepFullAfter6Mo
        ? 'Tối thiểu 3–6 tháng và kéo dài khi ung thư còn hoạt động. Lưu ý API-CAT (NCCN 2026): BN BMI > 30 kèm ung thư tụy / glioma nên GIỮ NGUYÊN Apixaban 5 mg × 2 sau 6 tháng.'
        : 'Tối thiểu 3–6 tháng; kéo dài vô thời hạn chừng nào ung thư còn hoạt động/đang điều trị. Sau 6 tháng: cân nhắc giảm liều Apixaban 2,5 mg × 2 (Cat 1 — API-CAT, NCCN 2026).';
    }

    // Add CRT / SPVT specific clinical management notes
    if (form.treatmentSubtype === 'crt' || form.hasCentralCatheter) {
      primaryRegimenDetails.push(
        'Quy tắc Huyết khối Catheter (CRT): GIỮ catheter nếu vẫn cần dùng, hoạt động tốt và không nhiễm trùng. Chỉ rút nếu nhiễm trùng, tắc/hỏng, không còn cần hoặc chống chỉ định chống đông. Điều trị ≥ 3 tháng hoặc suốt thời gian còn lưu catheter.'
      );
    }
    if (form.treatmentSubtype === 'spvt') {
      primaryRegimenDetails.push(
        'Huyết khối tĩnh mạch tạng (SPVT): Đánh giá nguy cơ giãn tĩnh mạch thực quản / xuất huyết tiêu hóa; cân nhắc LMWH trong giai đoạn cấp nếu có u đường tiêu hóa.'
      );
    }
  } else {
    // =========================================================================
    // MODE B: VTE PROPHYLAXIS IN CANCER (NCCN 1.2026 / ASCO / BYT)
    // =========================================================================
    if (platelets < 50) {
      verdictTone = 'rose';
      verdictBadge = `KHÓA DỰ PHÒNG THUỐC (PLT ${formatViNumber(platelets, 0)} < 50 G/L)`;
      primaryRecommendation = 'Tránh chống đông dự phòng thường quy → Dùng dự phòng cơ học (IPC)';
      primaryRegimenTitle =
        'Quy tắc giảm tiểu cầu: tránh dự phòng dược lý khi PLT < 50 G/L';
      primaryRegimenDetails.push(
        'Sử dụng thiết bị ép hơi ngắt quãng (IPC) nếu không có chống chỉ định chi dưới.'
      );
      if (platelets >= 25) {
        primaryRegimenDetails.push(
          'NCCN VTE-A: Chỉ cân nhắc cá thể hóa LMWH dự phòng ở mức PLT 25–49 G/L khi nguy cơ VTE cực cao và không có dấu hiệu xuất huyết.'
        );
      }
      durationText =
        'Bắt đầu lại dự phòng dược lý (Enoxaparin / UFH) khi tiểu cầu hồi phục ≥ 50 G/L.';
    } else if (form.prophylaxisSubtype === 'outpatient_chemo') {
      // OUTPATIENT CHEMOTHERAPY PROPHYLAXIS
      if (form.cancerSite === 'myeloma') {
        verdictTone = 'teal';
        verdictBadge = 'ĐA U TỦY XƯƠNG (IMiD) — DÙNG SAVED / IMPEDE-VTE';
        primaryRecommendation =
          'Aspirin 100 mg/ngày (nguy cơ thấp) hoặc Enoxaparin 40 mg/ngày (nguy cơ cao)';
        primaryRegimenTitle =
          'Không dùng Khorana cho Đa u tủy xương — phân tầng theo SAVED / IMPEDE-VTE';
        primaryRegimenDetails.push(
          'Phác đồ IMiD (Thalidomide / Lenalidomide + Dexamethasone): Nguy cơ thấp → Aspirin 100 mg/ngày; Nguy cơ cao → Enoxaparin dự phòng (hoặc Apixaban 2,5 mg × 2 nếu đủ điều kiện an toàn).'
        );
        if (crCl < 30) {
          primaryRegimenDetails.push(
            'Do CrCl < 30 mL/phút: giảm Enoxaparin còn 30 mg/ngày (CrCl 15–29) hoặc dùng UFH 5.000 IU mỗi 8–12h (CrCl < 15).'
          );
        }
        durationText = 'Duy trì suốt các chu kỳ điều trị IMiD có nguy cơ huyết khối cao.';
      } else if (form.cancerSite === 'brain') {
        verdictTone = 'amber';
        verdictBadge = 'U NÃO — KHÔNG ÁP DỤNG KHORANA THƯỜNG QUY';
        primaryRecommendation =
          'Không dự phòng chống đông ngoại trú thường quy ở u não nguyên phát';
        primaryRegimenTitle =
          'Cân nhắc cá thể hóa sau phẫu thuật u não hoặc khi nằm viện cấp tính';
        primaryRegimenDetails.push(
          'Thang điểm Khorana không áp dụng cho u não nguyên phát; cân bằng chặt nguy cơ xuất huyết nội sọ.'
        );
        durationText = 'Chỉ dự phòng dược lý trong giai đoạn nằm viện / chu phẫu theo hội chẩn ngoại thần kinh.';
      } else if (khoranaQuickScore !== null && khoranaQuickScore >= 2) {
        verdictTone = 'emerald';
        verdictBadge = `CÂN NHẮC DỰ PHÒNG NGOẠI TRÚ (KHORANA = ${khoranaQuickScore} ≥ 2)`;
        if (!isDoacBlocked) {
          const avoidApixLowWeight = weightKg < 40;
          primaryRecommendation = avoidApixLowWeight
            ? 'Rivaroxaban 10 mg/ngày hoặc Enoxaparin dự phòng (tránh Apixaban vì < 40 kg)'
            : 'Apixaban 2,5 mg × 2/ngày hoặc Rivaroxaban 10 mg/ngày (hoặc Enoxaparin 40 mg/ngày)';
          primaryRegimenTitle = `Khorana = ${khoranaQuickScore} điểm (Nguy cơ trung bình–cao · NCCN 1.2026 / ASCO / ESMO)`;
          if (!avoidApixLowWeight) {
            primaryRegimenDetails.push(
              'Apixaban dự phòng: 2,5 mg × 2 lần/ngày (ưu tiên thuận tiện đường uống).'
            );
          } else {
            primaryRegimenDetails.push(
              `Cân nặng ${formatViNumber(weightKg, 1)} kg (< 40 kg): TRÁNH dùng Apixaban dự phòng theo NCCN 1.2026.`
            );
          }
          primaryRegimenDetails.push('Rivaroxaban dự phòng: 10 mg × 1 lần/ngày.');
          primaryRegimenDetails.push(
            `Hoặc Enoxaparin dự phòng: ${weightKg <= 40 ? '20 mg' : weightKg <= 50 ? '30 mg' : bmi >= 40 ? '40 mg × 2' : '40 mg'} TDD/ngày.`
          );
        } else {
          usesHeparinOrLmwh = true;
          const prophDose =
            crCl < 15
              ? null
              : crCl < 30
                ? 30
                : bmi >= 40
                  ? 40
                  : weightKg <= 40
                    ? 20
                    : weightKg <= 50
                      ? 30
                      : 40;
          enoxaparinDoseMg = prophDose;
          enoxaparinRoundedMg = prophDose;
          enoxaparinIntervalLabel =
            prophDose === null ? null : bmi >= 40 && crCl >= 30 ? 'mỗi 12 giờ' : '1 lần/ngày';
          primaryRecommendation =
            prophDose === null
              ? 'UFH 5.000 IU TDD mỗi 8–12 giờ (CrCl < 15 · Khóa DOAC)'
              : `Enoxaparin ${prophDose} mg TDD ${enoxaparinIntervalLabel} (Khóa DOAC)`;
          primaryRegimenTitle = `Khorana = ${khoranaQuickScore} điểm — DOAC không phù hợp, chuyển LMWH / UFH`;
          primaryRegimenDetails.push(
            prophDose === null
              ? 'Suy thận giai đoạn cuối (CrCl < 15 mL/phút): tránh DOAC và Enoxaparin; cân nhắc UFH 5.000 IU TDD mỗi 8–12h hoặc cá thể hóa không dự phòng ngoại trú.'
              : `Enoxaparin dự phòng: ${prophDose} mg TDD ${enoxaparinIntervalLabel} (đã chỉnh theo cân nặng/BMI/CrCl).`
          );
        }

        if (form.cancerSite === 'pancreas' && crCl >= 30) {
          primaryRegimenDetails.push(
            `Đặc thù Ung thư Tụy tiến triển: cân nhắc phác đồ Enoxaparin 1 mg/kg/ngày (≈ ${roundEnoxaparinSyringeMg(weightKg)} mg/ngày) trong 3 tháng đầu (CONKO-004 / BYT).`
          );
        }
        primaryRegimenDetails.push(
          'Lưu ý BYT cũ lấy mốc Khorana ≥ 3 (hoặc ung thư tụy tiến triển); NCCN 2026 / ASCO / ESMO áp dụng mốc ≥ 2.'
        );
        durationText =
          'Tối đa 6 tháng (hoặc lâu hơn nếu nguy cơ vẫn tồn tại). KHÔNG dự phòng thường quy chỉ vì có catheter CVAD.';
      } else {
        verdictTone = 'teal';
        verdictBadge = `KHÔNG DỰ PHÒNG THƯỜNG QUY (KHORANA = ${khoranaQuickScore ?? 0} — NGUY CƠ THẤP)`;
        primaryRecommendation = 'Chưa có chỉ định chống đông dự phòng ngoại trú';
        primaryRegimenTitle = `Khorana ${khoranaQuickScore ?? 0} điểm (0–1 điểm = Nguy cơ thấp)`;
        primaryRegimenDetails.push(
          'Không khuyến cáo dùng chống đông dự phòng thường quy cho bệnh nhân ngoại trú Khorana 0–1 điểm hoặc chỉ vì có đặt buồng tiêm / CVAD.'
        );
        primaryRegimenDetails.push(
          'Tư vấn bệnh nhân nhận biết sớm dấu hiệu sưng đau một bên chân, khó thở, đau ngực và tái đánh giá khi nhập viện hoặc phẫu thuật.'
        );
        durationText = 'Đánh giá lại điểm Khorana nếu thay đổi phác đồ hóa trị hoặc diễn tiến bệnh.';
      }
    } else {
      // INPATIENT MEDICAL OR MAJOR CANCER SURGERY PROPHYLAXIS
      usesHeparinOrLmwh = true;
      const isSurgery = form.prophylaxisSubtype === 'major_surgery';
      verdictTone = 'emerald';
      verdictBadge = isSurgery
        ? 'CÓ CHỈ ĐỊNH DỰ PHÒNG CHU PHẪU UNG THƯ'
        : 'CÓ CHỈ ĐỊNH DỰ PHÒNG VTE NỘI TRÚ (NCCN 2026)';

      if (crCl < 15 || (crCl < 30 && weightKg <= 40)) {
        primaryRecommendation = 'UFH 5.000 IU TDD mỗi 8–12 giờ';
        primaryRegimenTitle =
          crCl < 15
            ? `Suy thận CrCl ${formatViNumber(crCl, 0)} < 15 mL/phút — Tránh Enoxaparin, dùng UFH`
            : `Thấp cân (${formatViNumber(weightKg, 1)} kg) kèm CrCl < 30 — Ưu tiên UFH 5.000 IU mỗi 8–12h`;
        primaryRegimenDetails.push(
          isSurgery
            ? 'UFH 5.000 IU tiêm dưới da 2 giờ trước mổ, sau đó 5.000 IU mỗi 8–12 giờ (kết hợp IPC nếu nguy cơ rất cao).'
            : 'UFH 5.000 IU tiêm dưới da mỗi 8–12 giờ (ưu tiên mỗi 8 giờ nếu nguy cơ huyết khối cao).'
        );
      } else if (crCl < 30) {
        enoxaparinDoseMg = 30;
        enoxaparinRoundedMg = 30;
        enoxaparinIntervalLabel = '1 lần/ngày';
        primaryRecommendation = 'Enoxaparin 30 mg TDD × 1 lần/ngày (Chỉnh liều CrCl 15–29)';
        primaryRegimenTitle = `Suy thận nặng (CrCl ${formatViNumber(crCl, 0)} mL/phút) — Giảm liều dự phòng còn 30 mg/ngày`;
        primaryRegimenDetails.push(
          isSurgery
            ? 'Tiêm Enoxaparin 30 mg TDD 12 giờ trước mổ (hoặc UFH 5.000 IU 2 giờ trước mổ), duy trì 30 mg/ngày sau mổ.'
            : 'Tiêm Enoxaparin 30 mg TDD × 1 lần/ngày (hoặc thay bằng UFH 5.000 IU mỗi 8–12 giờ).'
        );
      } else if (bmi >= 40) {
        enoxaparinDoseMg = 40;
        enoxaparinRoundedMg = 40;
        enoxaparinIntervalLabel = 'mỗi 12 giờ';
        const altHalfMgKg = Math.round(weightKg * 0.5);
        primaryRecommendation = `Enoxaparin 40 mg TDD mỗi 12 giờ (Chỉnh liều BMI ${formatViNumber(bmi, 1)} ≥ 40)`;
        primaryRegimenTitle = `Béo phì độ III (BMI ≥ 40) — Tăng liều dự phòng lên 40 mg mỗi 12 giờ`;
        primaryRegimenDetails.push(
          `Enoxaparin 40 mg TDD mỗi 12 giờ (hoặc phác đồ thay thế 0,5 mg/kg/ngày ≈ ${altHalfMgKg} mg/ngày).`
        );
      } else if (weightKg <= 40) {
        enoxaparinDoseMg = 20;
        enoxaparinRoundedMg = 20;
        enoxaparinIntervalLabel = '1 lần/ngày';
        primaryRecommendation = `Enoxaparin 20 mg TDD × 1 lần/ngày (Thấp cân ${formatViNumber(weightKg, 1)} kg)`;
        primaryRegimenTitle = 'Cân nặng 25–40 kg (CrCl ≥ 30) — Giảm liều dự phòng xuống 20 mg/ngày';
        primaryRegimenDetails.push(
          isSurgery
            ? 'Tiêm Enoxaparin 20 mg TDD 12 giờ trước mổ, sau đó 20 mg × 1 lần/ngày (phối hợp IPC).'
            : 'Tiêm Enoxaparin 20 mg TDD × 1 lần/ngày suốt thời gian nằm viện.'
        );
      } else if (weightKg <= 50) {
        enoxaparinDoseMg = 30;
        enoxaparinRoundedMg = 30;
        enoxaparinIntervalLabel = '1 lần/ngày';
        primaryRecommendation = `Enoxaparin 30 mg TDD × 1 lần/ngày (Thấp cân ${formatViNumber(weightKg, 1)} kg)`;
        primaryRegimenTitle = 'Cân nặng 41–50 kg — Giảm liều dự phòng xuống 30 mg/ngày';
        primaryRegimenDetails.push(
          isSurgery
            ? 'Tiêm Enoxaparin 30 mg TDD 12 giờ trước mổ, sau đó 30 mg × 1 lần/ngày (phối hợp IPC).'
            : 'Tiêm Enoxaparin 30 mg TDD × 1 lần/ngày suốt thời gian nằm viện.'
        );
      } else {
        enoxaparinDoseMg = 40;
        enoxaparinRoundedMg = 40;
        enoxaparinIntervalLabel = '1 lần/ngày';
        primaryRecommendation = 'Enoxaparin 40 mg TDD × 1 lần/ngày (Liều chuẩn)';
        primaryRegimenTitle = isSurgery
          ? 'Tiêm Enoxaparin 40 mg TDD 12 giờ trước mổ (hoặc UFH 5.000 IU 2 giờ trước mổ)'
          : 'Mọi BN ung thư nằm viện cấp tính / giảm vận động không chống chỉ định';
        primaryRegimenDetails.push(
          isSurgery
            ? 'Enoxaparin 40 mg TDD 12 giờ trước mổ, sau đó 40 mg × 1 lần/ngày; phối hợp IPC nếu nguy cơ VTE rất cao.'
            : 'Enoxaparin 40 mg TDD × 1 lần/ngày (NCCN 2026: dự phòng hầu hết BN ung thư nằm viện trừ ung thư da TB đáy/vảy, không cần chờ điểm Padua).'
        );
      }

      if (isSurgery) {
        durationText = form.abdominalPelvicSurgery
          ? 'KÉO DÀI 4 TUẦN (28 ngày) sau phẫu thuật ung thư vùng bụng–chậu nguy cơ cao (LMWH ưu tiên; có thể chuyển Apixaban 2,5 mg × 2 [phụ khoa] hoặc Rivaroxaban 10 mg/ngày [nội soi đại trực tràng] sau tuần đầu nếu không có CCĐ DOAC).'
          : 'Tối thiểu 7–10 ngày sau phẫu thuật ung thư lớn (> 45 phút). Nếu phẫu thuật vùng bụng–chậu nguy cơ cao → kéo dài 4 tuần (28 ngày).';
      } else {
        durationText =
          'Duy trì suốt thời gian nằm viện (thường 6–14 ngày) hoặc cho đến khi bệnh nhân đi lại hoàn toàn.';
      }
    }
  }

  // =========================================================================
  // BUILD MANDATORY 6 RED-FLAG ALERTS (Spec Section 5)
  // =========================================================================
  const alerts: VteAlert[] = [];

  // ALERT 1 — DOAC locked / avoided (GI/GU, CrCl < 30, Liver, APS/CYP, PLT < 50)
  if (isDoacBlocked) {
    alerts.push({
      id: 'doac_locked_gi_renal_liver',
      severity: 'critical',
      title: 'KHÓA / TRÁNH DOAC — CHUYỂN LMWH HOẶC UFH (ALERT 1)',
      message: `Lý do khóa DOAC ở ca này: ${doacBlockReasons.join(' · ')}.`,
      detail:
        'Không dùng Rivaroxaban / Edoxaban / Dabigatran (và thận trọng tối đa với Apixaban). Ưu tiên Enoxaparin hoặc UFH (hoặc Warfarin cho APS).',
    });
  }

  // ALERT 3 — Thrombocytopenia 50 / 25 G/L Rule (RED when PLT < 50; AMBER caution 50–99)
  if (platelets < 50) {
    alerts.push({
      id: 'thrombocytopenia_50_25',
      severity: 'critical',
      title: `GIẢM TIỂU CẦU DO HÓA TRỊ — QUY TẮC 50 / 25 G/L (PLT = ${formatViNumber(platelets, 0)} G/L · ALERT 3)`,
      message:
        platelets < 25
          ? 'PLT < 25 G/L → TẠM NGỪNG toàn bộ chống đông! Cân nhắc lưới lọc IVC tạm thời nếu DVT gần/PE cấp < 1 tháng.'
          : 'PLT 25–49 G/L → KHÓA DOAC & dự phòng thường quy. Điều trị cấp: giảm 50% Enoxaparin (0,5 mg/kg × 2) nếu nguy cơ thấp, hoặc liều đủ + truyền TC giữ ≥ 50 G/L nếu nguy cơ cao.',
      detail: 'Khởi động lại liều đầy đủ ngay khi PLT hồi phục ≥ 50 G/L.',
    });
  } else if (platelets < 100) {
    alerts.push({
      id: 'thrombocytopenia_50_25',
      severity: 'warning',
      title: `Thận trọng giảm tiểu cầu mức nhẹ (PLT = ${formatViNumber(platelets, 0)} G/L · BYT)`,
      message:
        'Tiểu cầu 50–99 G/L vẫn đủ ngưỡng chống đông đầy đủ nhưng cần theo dõi sát công thức máu mỗi 2–3 ngày, đặc biệt khi đang ở đáy tủy sau hóa trị.',
    });
  }

  // ALERT 2 — D-dimer Trap in Cancer (AMBER — Shown in Treatment mode)
  if (form.mode === 'treatment') {
    alerts.push({
      id: 'ddimer_trap',
      severity: 'warning',
      title: 'BẪY D-DIMER Ở BỆNH NHÂN UNG THƯ (ALERT 2 · ESMO 2023 [I, A])',
      message:
        'KHÔNG dùng D-dimer hay Wells/Geneva để loại trừ DVT/PE ở bệnh nhân ung thư vì tỷ lệ dương tính giả rất cao.',
      detail:
        'Đi thẳng vào chẩn đoán hình ảnh xác định: Siêu âm Duplex có nghiệm pháp ấn (CUS) cho DVT, hoặc CT động mạch phổi có cản quang (CTPA) cho PE. Huyết khối tình cờ (Incidental VTE) điều trị giống có triệu chứng.',
    });
  }

  // ALERT 4 — Neuraxial Anesthesia / Lumbar Puncture Timing (RED when contraindicated or surgery, else WARNING when on LMWH)
  if (form.absoluteContraindication || form.prophylaxisSubtype === 'major_surgery') {
    alerts.push({
      id: 'neuraxial_anesthesia',
      severity: form.absoluteContraindication ? 'critical' : 'warning',
      title: 'AN TOÀN GÂY TÊ TRỤC THẦN KINH / CHỌC DÒ TỦY SỐNG (ALERT 4)',
      message:
        'Đang lưu catheter ngoài màng cứng/tủy sống: KHÓA tuyệt đối DOAC, Fondaparinux và Enoxaparin > 40 mg/ngày.',
      detail:
        'Trì hoãn chọc/rút catheter ≥ 12 giờ sau liều dự phòng LMWH và ≥ 24 giờ sau liều điều trị LMWH; chỉ tiêm lại LMWH sớm nhất 4 giờ sau rút catheter.',
    });
  }

  // ALERT 5 — HIT Monitoring & IVC Filter Retrieval (AMBER / CRITICAL)
  if (isHeparinBlocked || usesHeparinOrLmwh || ivcFilterConsidered) {
    alerts.push({
      id: 'hit_and_ivc_filter',
      severity: isHeparinBlocked ? 'critical' : 'warning',
      title: isHeparinBlocked
        ? 'CẤP CỨU NGHI NGỜ HIT — NGỪNG MỌI NGUỒN HEPARIN NGAY (ALERT 5)'
        : 'Theo dõi tiểu cầu sàng lọc HIT & Quy tắc rút lưới lọc IVC (ALERT 5)',
      message: isHeparinBlocked
        ? 'Ngừng ngay UFH/LMWH (kể cả tráng catheter), tính điểm 4T (Tab Thang điểm) & gửi PF4-ELISA. CẤM dùng Warfarin khi tiểu cầu chưa hồi phục ≥ 150 G/L!'
        : 'Khi dùng UFH/LMWH: kiểm tra tiểu cầu mỗi 2–3 ngày trong 14 ngày đầu; nếu nghi HIT (4T ≥ 4) → ngừng mọi Heparin ngay.',
      detail: ivcFilterConsidered
        ? 'Nếu đặt Lưới lọc IVC tạm thời: bắt buộc ghi lịch đánh giá RÚT lưới lọc ngay khi hết chống chỉ định chống đông.'
        : undefined,
    });
  }

  // ALERT 6 — Extreme Weight (< 50 kg / BMI >= 40) & End-of-life Palliative Review (INFO BLUE)
  alerts.push({
    id: 'extreme_weight_palliative',
    severity: weightKg < 50 && !isDoacBlocked ? 'warning' : 'info',
    title:
      weightKg < 50
        ? `Thận trọng thấp cân (${formatViNumber(weightKg, 1)} < 50 kg) & Đánh giá cuối đời (ALERT 6 · NCCN 1.2026)`
        : 'Rà soát tương tác thuốc ung thư & Đánh giá chăm sóc giảm nhẹ (ALERT 6 · NCCN 1.2026)',
    message:
      weightKg < 50
        ? `NCCN 1.2026 cảnh báo thận trọng dùng DOAC ở BN < 50 kg (tránh Apixaban dự phòng nếu < 40 kg). Luôn kiểm tra tương tác thuốc ung thư (CYP3A4 / P-gp: Enzalutamide, Ibrutinib, Azole...).`
        : 'Kiểm tra kỹ tương tác thuốc hóa trị / đích (CYP3A4 / P-gp) trước khi kê DOAC. Ở giai đoạn cuối đời / chăm sóc giảm nhẹ, cân nhắc ngừng chống đông khi gánh nặng tiêm hoặc nguy cơ chảy máu vượt quá lợi ích.',
  });

  return {
    isReady: true,
    requiredCountTotal,
    missingFields: [],
    weightKg,
    heightCm,
    bmi,
    crCl,
    platelets,
    isDoacBlocked,
    doacBlockReasons,
    isHeparinBlocked,
    khoranaQuickScore,
    khoranaNotApplicableReason,
    verdictTone,
    verdictBadge,
    primaryRecommendation,
    primaryRegimenTitle,
    primaryRegimenDetails,
    alternativeRegimenText,
    durationText,
    enoxaparinDoseMg,
    enoxaparinRoundedMg,
    enoxaparinIntervalLabel,
    ufhBolusIu,
    ufhInfusionIuPerHr,
    rtPaWeightDoseMg,
    alerts,
  };
}

// =========================================================================
// 5 INTERACTIVE CLINICAL SCORE CALCULATORS (Spec Section 2.2)
// =========================================================================

export function calculateKhorana(input: KhoranaInput): {
  score: number;
  riskTier: 'low' | 'intermediate_high';
  label: string;
  recommendation: string;
} {
  const sitePts =
    input.siteRisk === 'very_high' ? 2 : input.siteRisk === 'high' ? 1 : 0;
  const score =
    sitePts +
    (input.plateletsGe350 ? 1 : 0) +
    (input.wbcGt11 ? 1 : 0) +
    (input.hbLt10OrEsa ? 1 : 0) +
    (input.bmiGe35 ? 1 : 0);

  if (score >= 2) {
    return {
      score,
      riskTier: 'intermediate_high',
      label: `Nguy cơ Trung bình–Cao (${score} điểm ≥ 2)`,
      recommendation:
        'Cân nhắc dự phòng ngoại trú 6 tháng bằng Apixaban 2,5 mg × 2, Rivaroxaban 10 mg/ngày hoặc LMWH (nếu không có nguy cơ chảy máu cao, PLT ≥ 50, CrCl ≥ 30). Lưu ý: BYT cũ lấy mốc ≥ 3 hoặc ung thư tụy tiến triển.',
    };
  }
  return {
    score,
    riskTier: 'low',
    label: `Nguy cơ Thấp (${score} điểm)`,
    recommendation:
      'Không khuyến cáo dự phòng chống đông ngoại trú thường quy. Tư vấn nhận biết sớm triệu chứng DVT/PE.',
  };
}

export function calculatePadua(input: PaduaInput): {
  score: number;
  highRisk: boolean;
  label: string;
  recommendation: string;
} {
  const score =
    (input.activeCancer ? 3 : 0) +
    (input.previousVte ? 3 : 0) +
    (input.reducedMobility3Days ? 3 : 0) +
    (input.thrombophilia ? 3 : 0) +
    (input.recentTraumaSurgery1Mo ? 2 : 0) +
    (input.ageGt70 ? 1 : 0) +
    (input.heartOrRespFailure ? 1 : 0) +
    (input.acuteMiOrStroke ? 1 : 0) +
    (input.acuteInfectionOrRheum ? 1 : 0) +
    (input.bmiGe30 ? 1 : 0) +
    (input.ongoingHormone ? 1 : 0);

  const highRisk = score >= 4;
  return {
    score,
    highRisk,
    label: highRisk
      ? `Nguy cơ VTE CAO (${score} điểm ≥ 4)`
      : `Nguy cơ VTE thấp theo Padua (${score} điểm < 4)`,
    recommendation: highRisk
      ? 'Có chỉ định dự phòng VTE nội trú (Enoxaparin 40 mg/ngày chỉnh theo thận/cân nặng, hoặc IPC nếu IMPROVE ≥ 7 / có CCĐ chảy máu).'
      : 'Lưu ý NCCN 1.2026: Khuyến cáo dự phòng cho hầu hết mọi BN ung thư nhập viện cấp tính (trừ ung thư da TB đáy/vảy) mà không chờ đủ 4 điểm Padua.',
  };
}

export function calculateImproveBleeding(input: ImproveBleedingInput): {
  score: number;
  highBleedRisk: boolean;
  label: string;
  recommendation: string;
} {
  const raw =
    (input.activeGdu ? 4.5 : 0) +
    (input.bleedWithin3Mo ? 4 : 0) +
    (input.plateletsLt50 ? 4 : 0) +
    (input.ageGe85 ? 3.5 : 0) +
    (input.hepaticFailureInrGt15 ? 2.5 : 0) +
    (input.crClLt30 ? 2.5 : 0) +
    (input.icuAdmission ? 2.5 : 0) +
    (input.cvad ? 2 : 0) +
    (input.rheumaticDisease ? 2 : 0) +
    (input.activeCancer ? 2 : 0) +
    (input.age40To84 && !input.ageGe85 ? 1.5 : 0) +
    (input.maleSex ? 1 : 0) +
    (input.crCl30To59 && !input.crClLt30 ? 1 : 0);

  const score = Math.round(raw * 10) / 10;
  const highBleedRisk = score >= 7;

  return {
    score,
    highBleedRisk,
    label: highBleedRisk
      ? `Nguy cơ CHẢY MÁU CAO (${formatViNumber(score, 1)} điểm ≥ 7)`
      : `Nguy cơ chảy máu thấp–TB (${formatViNumber(score, 1)} điểm < 7)`,
    recommendation: highBleedRisk
      ? 'Ưu tiên dự phòng cơ học (IPC) thay vì chống đông dược lý; cân nhắc cực kỳ thận trọng lợi ích–nguy cơ nếu bắt buộc dùng thuốc.'
      : 'Có thể tiến hành dự phòng chống đông dược lý (LMWH / UFH) nếu không có chống chỉ định tuyệt đối khác.',
  };
}

export function calculateSpesiRisk(input: SpesiInput): {
  score: number;
  tier: 'high' | 'intermediate_high' | 'intermediate_low' | 'low';
  label: string;
  action: string;
} {
  const score =
    (input.ageGt80 ? 1 : 0) +
    (input.cancer ? 1 : 0) +
    (input.cardiopulmonaryDisease ? 1 : 0) +
    (input.heartRateGe110 ? 1 : 0) +
    (input.sbpLt100 ? 1 : 0) +
    (input.spo2Lt90 ? 1 : 0);

  if (input.hemodynamicInstability) {
    return {
      score,
      tier: 'high',
      label: 'PE NGUY CƠ CAO (Rối loạn huyết động)',
      action:
        'CẤP CỨU: UFH TM ngay + Tiêu sợi huyết toàn thân (Alteplase rt-PA 100 mg/2h) nếu không chống chỉ định; hoặc hút huyết khối qua ống thông / phẫu thuật / VA-ECMO.',
    };
  }

  if (score >= 1 && input.rvDysfunction && input.elevatedTroponinOrBnp) {
    return {
      score,
      tier: 'intermediate_high',
      label: `PE Nguy cơ TRUNG BÌNH–CAO (sPESI = ${score}, có cả rối loạn thất phải & tăng dấu ấn tim)`,
      action:
        'Nhập viện theo dõi huyết động sát (ICU / Hồi sức), khởi trị UFH hoặc LMWH và sẵn sàng tiêu sợi huyết cứu vãn nếu huyết động xấu đi.',
    };
  }

  if (score >= 1) {
    return {
      score,
      tier: 'intermediate_low',
      label: `PE Nguy cơ TRUNG BÌNH–THẤP (sPESI = ${score})`,
      action:
        'Nhập viện khởi trị chống đông chuẩn (DOAC hoặc LMWH theo đặc thù ung thư). Lưu ý: BN ung thư luôn ≥ 1 điểm sPESI nên dùng thêm tiêu chí Hestia nếu xét điều trị ngoại trú với PE tình cờ nguy cơ thấp.',
    };
  }

  return {
    score,
    tier: 'low',
    label: 'PE Nguy cơ THẤP (sPESI = 0)',
    action:
      'Khởi trị chống đông chuẩn; có thể cân nhắc xuất viện sớm / điều trị ngoại trú nếu đáp ứng tiêu chí Hestia và theo dõi sát được.',
  };
}

export function calculate4TScore(input: FourTInput): {
  score: number;
  probability: 'low' | 'intermediate' | 'high';
  label: string;
  action: string;
} {
  const score =
    input.thrombocytopenia +
    input.timing +
    input.thrombosis +
    input.otherCauses;

  if (score >= 6) {
    return {
      score,
      probability: 'high',
      label: `Xác suất HIT CAO (${score}/8 điểm)`,
      action:
        'NGỪNG NGAY mọi nguồn Heparin/LMWH (kể cả tráng catheter)! Gửi xét nghiệm kháng thể PF4-ELISA và chuyển ngay chống đông KHÔNG Heparin (Apixaban/Rivaroxaban nếu ổn định; Argatroban/Bivalirudin/Fondaparinux nếu nặng). CẤM Warfarin khi PLT < 150 G/L.',
    };
  }
  if (score >= 4) {
    return {
      score,
      probability: 'intermediate',
      label: `Xác suất HIT TRUNG BÌNH (${score}/8 điểm)`,
      action:
        'NGỪNG NGAY mọi nguồn Heparin/LMWH! Xét nghiệm PF4-ELISA và chuyển chống đông không Heparin trong lúc chờ kết quả. KHÔNG dùng Warfarin khi PLT < 150 G/L.',
    };
  }
  return {
    score,
    probability: 'low',
    label: `Xác suất HIT THẤP (${score}/8 điểm)`,
    action:
      'Giá trị tiên đoán âm rất cao — có thể tiếp tục Heparin/LMWH và tìm nguyên nhân giảm tiểu cầu khác (hóa trị, nhiễm khuẩn, DIC...), vẫn theo dõi tiểu cầu sát.',
  };
}

// =========================================================================
// REVERSAL DOSE CALCULATORS (Spec Section 4.2)
// =========================================================================

export function calculateProtamineForUfh(ufhUnitsLast4h: number): {
  protamineMg: number;
  cappedAt50: boolean;
} {
  if (ufhUnitsLast4h <= 0) return { protamineMg: 0, cappedAt50: false };
  const raw = Math.round((ufhUnitsLast4h / 100) * 10) / 10;
  return {
    protamineMg: Math.min(50, raw),
    cappedAt50: raw > 50,
  };
}

export function calculateProtamineForEnoxaparin(
  enoxaparinMg: number,
  hoursSinceDose: 'under8' | '8to12' | 'over12'
): {
  protamineMg: number;
  cappedAt50: boolean;
  needed: boolean;
} {
  if (enoxaparinMg <= 0 || hoursSinceDose === 'over12') {
    return { protamineMg: 0, cappedAt50: false, needed: false };
  }
  const factor = hoursSinceDose === 'under8' ? 1.0 : 0.5;
  const raw = Math.round(enoxaparinMg * factor * 10) / 10;
  return {
    protamineMg: Math.min(50, raw),
    cappedAt50: raw > 50,
    needed: true,
  };
}

export function calculateWarfarinPcc(
  weightKg: number,
  inrTier: '2to4' | '4to6' | 'over6'
): {
  pccIu: number;
  dosePerKg: number;
  maxCapIu: number;
  ffpMinMl: number;
  ffpMaxMl: number;
} {
  const dosePerKg = inrTier === '2to4' ? 25 : inrTier === '4to6' ? 35 : 50;
  const maxCapIu = inrTier === '2to4' ? 2500 : inrTier === '4to6' ? 3500 : 5000;
  return {
    pccIu: Math.min(maxCapIu, Math.round(weightKg * dosePerKg)),
    dosePerKg,
    maxCapIu,
    ffpMinMl: Math.round(weightKg * 10),
    ffpMaxMl: Math.round(weightKg * 15),
  };
}

export function buildCancerVteSummaryText(
  form: CancerVteFormState,
  result: CancerVteCalculationResult
): string {
  if (!result.isReady || result.weightKg === null || result.bmi === null) {
    return '';
  }

  const siteLabel =
    CANCER_SITE_OPTIONS.find((s) => s.id === form.cancerSite)?.label ?? '';

  const lines: string[] = [
    `=== TÓM TẮT XỬ TRÍ HUYẾT KHỐI TĨNH MẠCH UNG THƯ — ${form.mode === 'treatment' ? 'ĐIỀU TRỊ CẤP (CAT)' : 'DỰ PHÒNG VTE'} (NCCN 1.2026) ===`,
    `• Thông số: ${formatViNumber(result.weightKg, 1)} kg · ${formatViNumber(result.heightCm ?? 0, 0)} cm (BMI ${formatViNumber(result.bmi, 1)}) · CrCl ${formatViNumber(result.crCl ?? 0, 0)} mL/phút · PLT ${formatViNumber(result.platelets ?? 0, 0)} G/L`,
    `• Bối cảnh ung thư: ${siteLabel} · Chức năng gan: ${form.liverFunction === 'impaired' ? 'Child-Pugh B/C hoặc AST/ALT > 3× ULN' : 'Bình thường'}`,
    `• Kết luận: ${result.verdictBadge ?? ''}`,
    `• Khuyến nghị chính: ${result.primaryRecommendation ?? ''}`,
  ];

  result.primaryRegimenDetails.forEach((d) => {
    lines.push(`  - ${d}`);
  });

  if (result.alternativeRegimenText) {
    lines.push(`• Phương án thay thế: ${result.alternativeRegimenText}`);
  }
  if (result.durationText) {
    lines.push(`• Thời gian điều trị / dự phòng: ${result.durationText}`);
  }
  if (result.isDoacBlocked && result.doacBlockReasons.length > 0) {
    lines.push(`• Lý do khóa DOAC: ${result.doacBlockReasons.join('; ')}`);
  }
  lines.push(
    '• AN TOÀN: Không dùng D-dimer để loại trừ VTE ở BN ung thư; theo dõi PLT mỗi 2–3 ngày trong 14 ngày đầu nếu dùng Heparin/LMWH.'
  );

  return lines.join('\n');
}
