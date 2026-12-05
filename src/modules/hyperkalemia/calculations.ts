import { formatViNumber, parseClinicalNumber } from '../../utils/format';
import type {
  CalciumOrderPlan,
  EcgChangeLevel,
  EliminationPlan,
  HyperKAlert,
  HyperkalemiaCalculationResult,
  HyperkalemiaFormState,
  HyperkalemiaSeverity,
  HyperKMissingField,
  InsulinGlucosePlan,
} from './types';

export function convertGlucoseToMmol(
  value: number,
  unit: 'mmol/L' | 'mg/dL'
): number {
  if (unit === 'mmol/L') return value;
  return Math.round((value / 18) * 100) / 100;
}

export function classifyHyperkalemia(
  currentK: number,
  ecgChange: EcgChangeLevel | null
): { severity: HyperkalemiaSeverity; label: string } {
  if (ecgChange === 'severe_conduction') {
    return {
      severity: 'severe',
      label: 'Nặng (Cấp cứu tối khẩn — Biến đổi ECG nặng)',
    };
  }
  if (currentK >= 6.5) {
    return {
      severity: 'severe',
      label: 'Tăng K⁺ NẶNG — Cấp cứu (≥ 6,5 mmol/L)',
    };
  }
  if (currentK >= 6.0) {
    return {
      severity: 'moderate',
      label:
        ecgChange === 'peaked_t'
          ? 'Tăng K⁺ trung bình (6,0–6,4) kèm sóng T nhọn'
          : 'Tăng K⁺ trung bình (6,0–6,4 mmol/L)',
    };
  }
  if (currentK > 5.0) {
    return {
      severity: 'mild',
      label:
        currentK >= 5.5
          ? 'Tăng K⁺ nhẹ (5,5–5,9 mmol/L)'
          : 'Tăng K⁺ nhẹ theo BYT (5,1–5,4 mmol/L)',
    };
  }
  return {
    severity: 'normal',
    label: 'Không tăng K⁺ máu (≤ 5,0 mmol/L)',
  };
}

export function calculateHyperkalemia(
  form: HyperkalemiaFormState
): HyperkalemiaCalculationResult {
  const missingFields: HyperKMissingField[] = [];

  const currentK = parseClinicalNumber(form.currentK);
  if (currentK === null || currentK < 2.0 || currentK > 12.0) {
    missingFields.push({
      fieldKey: 'currentK',
      label: 'K⁺ máu hiện tại (mmol/L)',
      reason: form.currentK.trim() ? 'Giá trị hợp lệ: 2,0–12,0 mmol/L' : undefined,
    });
  }

  if (!form.ecgChange) {
    missingFields.push({
      fieldKey: 'ecgChange',
      label: 'Biến đổi điện tâm đồ (ECG)',
    });
  }

  const parsedGlucose = parseClinicalNumber(form.glucoseInput);
  const glucoseMmol =
    parsedGlucose !== null && parsedGlucose > 0
      ? convertGlucoseToMmol(parsedGlucose, form.glucoseUnit)
      : null;

  if (glucoseMmol === null || glucoseMmol < 1.0 || glucoseMmol > 60.0) {
    missingFields.push({
      fieldKey: 'glucoseInput',
      label: 'Glucose máu hiện tại',
      reason: form.glucoseInput.trim()
        ? form.glucoseUnit === 'mmol/L'
          ? 'Nhập Glucose hợp lệ (1–60 mmol/L)'
          : 'Nhập Glucose hợp lệ (18–1.080 mg/dL)'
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

  if (!form.renalStatus) {
    missingFields.push({
      fieldKey: 'renalStatus',
      label: 'Chức năng thận / Nước tiểu',
    });
  }

  const parsedPh = parseClinicalNumber(form.arterialPh);
  const arterialPh =
    parsedPh !== null && parsedPh >= 6.7 && parsedPh <= 7.8 ? parsedPh : null;

  const isSevereAcidosisForBicarb = arterialPh !== null && arterialPh < 7.15;

  let phShiftNote: string | null = null;
  if (arterialPh !== null) {
    if (arterialPh < 7.35) {
      const steps = (7.4 - arterialPh) / 0.1;
      const estimatedRise = Math.round(steps * 0.5 * 100) / 100;
      phShiftNote = `Toan máu (pH ${formatViNumber(arterialPh, 2)}): theo quy tắc BYT (pH giảm 0,1 → K⁺ tăng ~0,5 mmol/L), toan hóa làm K⁺ tăng thêm ước tính ~+${formatViNumber(estimatedRise, 2)} mmol/L.${
        arterialPh < 7.15
          ? ' pH < 7,15 → Có chỉ định bổ sung NaHCO₃ 45–50 mmol.'
          : ''
      }${arterialPh < 7.1 ? ' pH < 7,10 → Cân nhắc chỉ định lọc máu cấp cứu.' : ''}`;
    } else if (arterialPh > 7.45) {
      phShiftNote = `Kiềm máu (pH ${formatViNumber(arterialPh, 2)}): không có chỉ định NaHCO₃.`;
    } else {
      phShiftNote = `pH máu bình thường (${formatViNumber(arterialPh, 2)}): không dùng NaHCO₃ đơn độc.`;
    }
  }

  const severityInfo =
    currentK !== null ? classifyHyperkalemia(currentK, form.ecgChange) : null;

  // ALERT 1 Emergency Banner condition: any ECG change OR K+ >= 6.5 OR hemodynamic instability
  const isEmergencyBannerActive = Boolean(
    form.hemodynamicInstability ||
      (form.ecgChange !== null && form.ecgChange !== 'none') ||
      (currentK !== null && currentK >= 6.5)
  );

  // Input-Gated lock until all 5 required inputs are valid
  if (
    missingFields.length > 0 ||
    currentK === null ||
    !form.ecgChange ||
    glucoseMmol === null ||
    weightKg === null ||
    !form.renalStatus
  ) {
    return {
      isReady: false,
      missingFields,
      currentK,
      glucoseMmol,
      weightKg,
      arterialPh,
      severity: severityInfo?.severity ?? null,
      severityLabel: severityInfo?.label ?? null,
      isEmergencyBannerActive,
      isSevereAcidosisForBicarb,
      phShiftNote,
      calciumPlan: null,
      insulinGlucosePlan: null,
      salbutamolNote: null,
      bicarbonateNote: null,
      eliminationPlan: null,
      alerts: [],
    };
  }

  const alerts: HyperKAlert[] = [];

  if (currentK <= 5.0 && form.ecgChange === 'none') {
    alerts.push({
      id: 'not_hyperkalemic',
      severity: 'info',
      title: 'K⁺ máu hiện tại ≤ 5,0 mmol/L & ECG bình thường',
      message: `K⁺ đo được (${formatViNumber(currentK, 1)} mmol/L) chưa vượt ngưỡng chẩn đoán tăng Kali máu (> 5,0 mmol/L). Không dùng phác đồ hạ K⁺ cấp cứu.`,
    });
  }

  // ALERT 1 — Emergency 3-pillar alert
  if (isEmergencyBannerActive) {
    alerts.push({
      id: 'emergency_3_pillars',
      severity: 'critical',
      title: 'CẤP CỨU TĂNG KALI MÁU — XỬ TRÍ 3 TRỤ CỘT + MONITOR ECG LIÊN TỤC (ALERT 1)',
      message:
        'Thứ tự ưu tiên bắt buộc: 1. Tiêm Calci bảo vệ màng cơ tim (1–3 phút) → 2. Insulin + Glucose + Khí dung Salbutamol (15–30 phút) → 3. Thải K⁺ / Hội chẩn lọc máu cấp cứu.',
    });
  }

  // ALERT 4 — Pseudohyperkalemia (when high WBC/PLT AND normal ECG)
  if (form.highWbcOrPlt && form.ecgChange === 'none') {
    alerts.push({
      id: 'pseudohyperkalemia',
      severity: 'warning',
      title: 'CẢNH BÁO GIẢ TĂNG KALI MÁU — UNG THƯ HUYẾT HỌC (ALERT 4)',
      message:
        'Bệnh nhân có WBC > 50 G/L hoặc PLT > 500–1.000 G/L nhưng ECG hoàn toàn bình thường → Rất dễ gặp giả tăng K⁺ máu do vỡ tế bào trong ống nghiệm!',
      detail:
        'Lấy máu nhẹ không garo chặt, làm khí máu toàn phần (bơm tiêm tráng heparin) và MANG TAY TRỰC TIẾP xuống phòng xét nghiệm (không gửi ống khí nén) để xác nhận trước khi dùng phác đồ hạ K⁺ mạnh gây hạ K⁺ nặng.',
    });
  }

  // PILLAR 1: CALCIUM STABILIZATION
  const hasAnyEcgChange = form.ecgChange !== 'none';
  const hasLifeThreateningEcg = form.ecgChange === 'severe_conduction';
  const calciumIndicated =
    hasAnyEcgChange || currentK >= 6.5 || form.hemodynamicInstability;
  const tlsCautionHoldIfNoThreateningEcg =
    form.tumorLysisSyndrome && !hasLifeThreateningEcg && !form.hemodynamicInstability;

  const preferChloride = form.hemodynamicInstability;
  const calciumPlan: CalciumOrderPlan = preferChloride
    ? {
        isIndicated: calciumIndicated,
        tlsCautionHoldIfNoThreateningEcg,
        preferredAgent: 'calcium_chloride_10',
        agentName: 'Calcium Chloride 10%',
        doseText: 'Tiêm TM chậm 5–10 mL (0,5–1 g) trong 2–3 phút',
        repeatText:
          'Lặp lại sau 5 phút nếu QRS chưa hẹp lại (tổng liều 0,5–3 g). Hàm lượng Ca²⁺ nguyên tố gấp 3 lần Ca Gluconate.',
        routeNote:
          'Ưu tiên đường TM trung tâm (nguy cơ hoại tử mô nặng nếu thoát mạch ngoại biên). Tác dụng sau 1–3 phút, kéo dài 30–60 phút — KHÔNG làm giảm K⁺ máu.',
      }
    : {
        isIndicated: calciumIndicated,
        tlsCautionHoldIfNoThreateningEcg,
        preferredAgent: 'calcium_gluconate_10',
        agentName: 'Calcium Gluconate 10%',
        doseText: hasLifeThreateningEcg
          ? 'Tiêm TM chậm 10 mL (1 g) trong 3–5 phút — hoặc 20–30 mL (2–3 g) truyền chậm 5–10 phút theo cập nhật 2024–2026 do ECG nặng'
          : 'Tiêm TM chậm 10 mL (1 g) trong 3–5 phút',
        repeatText:
          'Lặp lại sau 5–10 phút nếu biến đổi ECG chưa cải thiện. Theo dõi Monitor ECG liên tục.',
        routeNote:
          'An toàn cho đường TM ngoại biên, ưu tiên khi huyết động ổn định. Tác dụng sau 1–3 phút, kéo dài 30–60 phút — KHÔNG làm giảm K⁺ máu.',
      };

  // ALERT 3 — TLS Calcium Pitfall
  if (form.tumorLysisSyndrome) {
    alerts.push({
      id: 'tls_calcium_pitfall',
      severity: hasLifeThreateningEcg ? 'warning' : 'critical',
      title: 'CẠM BẪY CALCI TRONG HỘI CHỨNG LY GIẢI KHỐI U — TLS (ALERT 3)',
      message: hasLifeThreateningEcg
        ? 'TLS kèm biến đổi ECG nặng đe dọa tính mạng: vẫn phải tiêm Calci bảo vệ cơ tim ngay, đồng thời HỘI CHẨN LỌC MÁU SỚM (ưu tiên CRRT).'
        : 'Bệnh nhân TLS (tăng phospho máu nặng) chưa có ECG đe dọa tính mạng / loạn nhịp → HẠN CHẾ / TRÁNH tiêm Calci (nguy cơ lắng đọng calci–phosphat tại thận & mô mềm). Ưu tiên Insulin–Glucose, Salbutamol và hội chẩn lọc máu sớm (CRRT).',
    });
  }

  // ALERT 5 — Digoxin caution
  if (form.digoxinToxicityRisk) {
    alerts.push({
      id: 'drug_caution_digoxin',
      severity: 'critical',
      title: 'THẬN TRỌNG TỐI ĐA VỚI CALCI — NGHI NGỘ ĐỘC DIGOXIN (ALERT 5)',
      message:
        'Tránh tiêm Calci tĩnh mạch nhanh ở bệnh nhân đang dùng / nghi ngộ độc Digitalis (nguy cơ loạn nhịp / cứng tâm thu). Nếu bắt buộc vì đe dọa tính mạng, chỉ truyền chậm pha loãng kèm monitor ECG liên tục và hội chẩn giải độc (Digoxin Fab).',
    });
  }

  // PILLAR 2: INSULIN + GLUCOSE AUTO-CALCULATION (Section 3.2A)
  const reductionReasons: string[] = [];
  if (form.renalStatus !== 'normal') {
    reductionReasons.push(
      form.renalStatus === 'oliguria_anuria'
        ? 'Thiểu niệu / vô niệu'
        : 'Suy thận nặng (eGFR < 30)'
    );
  }
  if (weightKg < 50) {
    reductionReasons.push(`Cân nặng thấp (${formatViNumber(weightKg, 1)} kg < 50 kg)`);
  }
  if (form.cancerCachexia) {
    reductionReasons.push('Ung thư suy kiệt');
  }

  const isReducedDose = reductionReasons.length > 0;
  const weightBasedUnits = Math.min(10, Math.round(weightKg * 0.1 * 10) / 10);
  const insulinDoseUnits = isReducedDose ? 5 : 10;

  let glucoseBand: InsulinGlucosePlan['glucoseBand'];
  let glucoseRegimenTitle: string;
  let vietnamBottleOrder: string;
  let needsMaintenanceInfusion = false;

  if (glucoseMmol < 7.0) {
    glucoseBand = 'low_lt_7';
    needsMaintenanceInfusion = true;
    glucoseRegimenTitle =
      'Bolus 25 g Glucose + Truyền duy trì thêm 25 g trong 5 giờ (Tổng 50 g)';
    vietnamBottleOrder =
      '125 mL Glucose 20% (truyền 15–30 phút) + 250 mL Glucose 10% truyền 50 mL/giờ × 5 giờ';
  } else if (glucoseMmol < 14.0) {
    glucoseBand = 'mid_7_to_13_9';
    glucoseRegimenTitle = 'Truyền 25 g Glucose trong 15–30 phút (BYT: 50–100 mL Glucose 20%)';
    vietnamBottleOrder =
      '125 mL Glucose 20% (hoặc 50 mL Glucose 50%, hoặc 250 mL Glucose 10%) truyền 15–30 phút';
  } else {
    glucoseBand = 'high_gte_14';
    glucoseRegimenTitle = 'KHÔNG cần truyền thêm Glucose (dùng Insulin đơn độc)';
    vietnamBottleOrder =
      'Đường huyết ≥ 14,0 mmol/L (≥ 250 mg/dL) — tiêm/truyền Insulin đơn độc và theo dõi đường huyết mao mạch sát.';
  }

  const insulinGlucosePlan: InsulinGlucosePlan = {
    insulinDoseUnits,
    isReducedDose,
    reductionReasons,
    weightBasedUnits,
    glucoseMmol,
    glucoseBand,
    glucoseRegimenTitle,
    vietnamBottleOrder,
    needsMaintenanceInfusion,
    monitoringSchedule:
      'Đo đường huyết mao mạch mỗi 30 phút trong 2 giờ đầu, sau đó mỗi 1 giờ trong ít nhất 6 giờ (đỉnh hạ đường huyết thường xuất hiện sau ~2 giờ).',
  };

  // ALERT 2 — Hypoglycemia prevention (always trigger warning when reduced dose or low glucose < 7.0)
  if (isReducedDose || needsMaintenanceInfusion) {
    const parts: string[] = [];
    if (isReducedDose) {
      parts.push(
        `Đã tự động GIẢM liều Regular Insulin còn 5 UI (hoặc 0,1 UI/kg ≈ ${formatViNumber(weightBasedUnits, 1)} UI) do: ${reductionReasons.join(', ')} — giảm ~50% nguy cơ hạ đường huyết muộn`
      );
    }
    if (needsMaintenanceInfusion) {
      parts.push(
        `Glucose ban đầu thấp (${formatViNumber(glucoseMmol, 1)} mmol/L < 7,0) → BẮT BUỘC truyền duy trì thêm 250 mL Glucose 10% (50 mL/giờ × 5 giờ)`
      );
    }
    alerts.push({
      id: 'insulin_hypoglycemia',
      severity: needsMaintenanceInfusion && isReducedDose ? 'critical' : 'warning',
      title: 'PHÒNG HẠ ĐƯỜNG HUYẾT SAU INSULIN (ALERT 2)',
      message: `${parts.join('. ')}.`,
      detail: insulinGlucosePlan.monitoringSchedule,
    });
  }

  // Adjunctive Pillar 2: Salbutamol & NaHCO3
  const salbutamolNote =
    'Khí dung Salbutamol 10–20 mg trong 15 phút (giảm thêm 0,5–1,0 mmol/L, hiệp đồng với Insulin; thận trọng nhịp nhanh / bệnh mạch vành; không dùng đơn độc).';

  const bicarbonateNote = isSevereAcidosisForBicarb
    ? `pH = ${formatViNumber(arterialPh ?? 0, 2)} (< 7,15 — toan chuyển hóa nặng): Truyền NaHCO₃ 45–50 mmol (~50 mL NaHCO₃ 8,4% hoặc ~300 mL NaHCO₃ 1,4%).`
    : null;

  // ALERT 5 — Calcium + NaHCO3 incompatibility when both indicated
  if (isSevereAcidosisForBicarb) {
    alerts.push({
      id: 'drug_incompatibility_bicarb',
      severity: 'critical',
      title: 'TƯƠNG KỴ THUỐC — KHÔNG TRUYỀN CHUNG DÂY CALCI & NaHCO₃ (ALERT 5)',
      message:
        'Tuyệt đối KHÔNG pha chung hoặc truyền cùng 1 đường truyền giữa Calci và Natri Bicarbonate (gây kết tủa CaCO₃ ngay trong dây truyền). Dùng 2 đường truyền riêng hoặc tráng sạch dây bằng NaCl 0,9%.',
    });
  }

  // PILLAR 3: ELIMINATION & DIALYSIS
  const furosemideViable = form.renalStatus !== 'oliguria_anuria';
  const dialysisReasons: string[] = [];
  if (form.renalStatus === 'oliguria_anuria') {
    dialysisReasons.push('Thiểu niệu / Vô niệu (không đáp ứng lợi tiểu)');
  }
  if (currentK >= 6.5 && hasLifeThreateningEcg) {
    dialysisReasons.push('K⁺ ≥ 6,5 mmol/L kèm biến đổi ECG nặng');
  }
  if (arterialPh !== null && arterialPh < 7.1) {
    dialysisReasons.push(`Toan chuyển hóa rất nặng (pH ${formatViNumber(arterialPh, 2)} < 7,10)`);
  }
  if (form.tumorLysisSyndrome) {
    dialysisReasons.push('Hội chứng ly giải khối u (TLS) tiến triển');
  }

  const dialysisUrgent = dialysisReasons.length > 0;
  const eliminationPlan: EliminationPlan = {
    furosemideViable,
    furosemideNote:
      form.renalStatus === 'oliguria_anuria'
        ? 'Bệnh nhân thiểu niệu/vô niệu: Lợi tiểu quai (Furosemide) thường KHÔNG hiệu quả → không trì hoãn lọc máu.'
        : form.renalStatus === 'ckd_egfr_lt_30'
          ? 'Furosemide 40–60 mg tiêm TM (thường cần liều cao hơn trên nền suy thận mạn; chỉ hiệu quả nếu còn nước tiểu, cân nhắc bù NaCl 0,9% nếu không quá tải dịch).'
          : 'Furosemide 40–60 mg tiêm TM (khởi phát 15–30 phút; cân nhắc bù NaCl 0,9% song song nếu đẳng/giảm thể tích).',
    binderRecommendation:
      'Ưu tiên mới: SZC (Lokelma) 10 g uống × 3 lần/ngày (khởi phát ~1 giờ). Nếu dùng Kayexalate (SPS) 15–30 g pha nước: TUYỆT ĐỐI tránh pha với Sorbitol (nguy cơ hoại tử đại tràng).',
    dialysisUrgent,
    dialysisReasons,
    preferredDialysisModality: form.tumorLysisSyndrome
      ? 'Ưu tiên CRRT trong TLS tăng phospho nặng để chống tăng K⁺ hồi ứng (hoặc IHD nếu cần hạ K⁺ khẩn cấp nhất).'
      : 'Thẩm tách máu ngắt quãng (IHD) hạ K⁺ nhanh nhất (-1 mmol/L sau 1h, -2 mmol/L sau 3h); chọn CRRT nếu huyết động không ổn định.',
  };

  // ALERT 5 (Kayexalate + Sorbitol warning — concise reminder)
  alerts.push({
    id: 'kayexalate_sorbitol_warning',
    severity: 'warning',
    title: 'Lưu ý thuốc gắn Kali: Tránh phối hợp Kayexalate với Sorbitol (ALERT 5)',
    message:
      'Nếu dùng Kayexalate / Resonium (SPS) 15–30 g uống, chỉ pha với nước — KHÔNG pha cùng Sorbitol vì nguy cơ hoại tử đại tràng (đặc biệt ở bệnh nhân ung thư suy kiệt, táo bón, sau mổ bụng). Ưu tiên SZC (Lokelma) nếu có sẵn.',
  });

  // ALERT 6 — Mandatory Lab & ECG Recheck Schedule (BLUE)
  alerts.push({
    id: 'monitoring_schedule',
    severity: 'info',
    title: 'Lịch xét nghiệm lại K⁺ máu & Đường huyết bắt buộc (ALERT 6)',
    message:
      'Định lượng lại K⁺ máu sau 1–2 giờ (và lặp lại mỗi 2 giờ cho đến khi K⁺ < 5,5 mmol/L); kiểm tra ngay lập tức nếu có biến đổi mới trên ECG.',
    detail:
      'Đồng thời theo dõi đường huyết mao mạch mỗi 30 phút × 2 giờ đầu, sau đó mỗi 1 giờ trong ít nhất 6 giờ sau tiêm Insulin.',
  });

  return {
    isReady: true,
    missingFields: [],
    currentK,
    glucoseMmol,
    weightKg,
    arterialPh,
    severity: severityInfo?.severity ?? null,
    severityLabel: severityInfo?.label ?? null,
    isEmergencyBannerActive,
    isSevereAcidosisForBicarb,
    phShiftNote,
    calciumPlan,
    insulinGlucosePlan,
    salbutamolNote,
    bicarbonateNote,
    eliminationPlan,
    alerts,
  };
}

export function buildHyperkalemiaSummaryText(
  form: HyperkalemiaFormState,
  result: HyperkalemiaCalculationResult
): string {
  if (
    !result.isReady ||
    result.currentK === null ||
    !result.calciumPlan ||
    !result.insulinGlucosePlan ||
    !result.eliminationPlan
  ) {
    return '';
  }

  const ecgLabel =
    form.ecgChange === 'severe_conduction'
      ? 'ECG nặng (PR dài / P dẹt / QRS rộng / Loạn nhịp)'
      : form.ecgChange === 'peaked_t'
        ? 'Sóng T cao nhọn'
        : 'ECG bình thường';

  const renalLabel =
    form.renalStatus === 'oliguria_anuria'
      ? 'Thiểu niệu / Vô niệu'
      : form.renalStatus === 'ckd_egfr_lt_30'
        ? 'Suy thận (eGFR < 30)'
        : 'Chức năng thận bình thường';

  const lines: string[] = [
    '=== Y LỆNH XỬ TRÍ TĂNG KALI MÁU (3 TRỤ CỘT) ===',
    `• K⁺ hiện tại: ${formatViNumber(result.currentK, 1)} mmol/L (${result.severityLabel ?? ''}) | ${ecgLabel}`,
    `• Glucose: ${formatViNumber(result.glucoseMmol ?? 0, 1)} mmol/L | Cân nặng: ${formatViNumber(result.weightKg ?? 0, 1)} kg | Thận: ${renalLabel}`,
    '',
    `1. ỔN ĐỊNH MÀNG CƠ TIM: ${
      result.calciumPlan.isIndicated
        ? result.calciumPlan.tlsCautionHoldIfNoThreateningEcg
          ? '[CẢNH BÁO TLS] Hạn chế tiêm Calci khi chưa có ECG đe dọa tính mạng.'
          : `${result.calciumPlan.agentName} — ${result.calciumPlan.doseText}.`
        : 'Chưa có chỉ định bắt buộc (K⁺ < 6,5 và ECG bình thường).'
    }`,
    `2. ĐẨY K⁺ VÀO TẾ BÀO:`,
    `   - Regular Insulin TM: ${result.insulinGlucosePlan.insulinDoseUnits} UI${
      result.insulinGlucosePlan.isReducedDose
        ? ` (đã giảm liều do: ${result.insulinGlucosePlan.reductionReasons.join(', ')})`
        : ''
    }`,
    `   - Glucose đi kèm: ${result.insulinGlucosePlan.glucoseRegimenTitle}`,
    `     (${result.insulinGlucosePlan.vietnamBottleOrder})`,
    `   - Bổ trợ: ${result.salbutamolNote}`,
  ];

  if (result.bicarbonateNote) {
    lines.push(`   - Toan nặng: ${result.bicarbonateNote} (KHÔNG truyền cùng dây với Calci!)`);
  }

  lines.push(
    `3. ĐÀO THẢI K⁺:`,
    `   - ${result.eliminationPlan.furosemideNote}`,
    `   - ${result.eliminationPlan.binderRecommendation}`
  );

  if (result.eliminationPlan.dialysisUrgent) {
    lines.push(
      `   - LỌC MÁU CẤP CỨU: ${result.eliminationPlan.dialysisReasons.join('; ')} → ${result.eliminationPlan.preferredDialysisModality}`
    );
  }

  lines.push(
    '• THEO DÕI: XN lại K⁺ sau 1–2 giờ (mỗi 2h đến < 5,5 mmol/L); đường huyết mao mạch mỗi 30p × 2h đầu, sau đó mỗi 1h trong ít nhất 6 giờ.'
  );

  return lines.join('\n');
}
