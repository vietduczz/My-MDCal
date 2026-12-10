import type {
  DosePresetId,
  RectalRtFormState,
  RegimenSummary,
  TreatmentIntentId,
} from './types';

export interface DosePreset {
  id: DosePresetId;
  label: string;
  shortLabel: string;
  fractions: number;
  dosePerFractionGy: number;
  totalDoseGy: number;
  context: string;
}

export const DOSE_PRESETS: DosePreset[] = [
  {
    id: 'lcrt_sib_50',
    label: 'LCRT chuẩn SIB — 50 Gy / 25 fx (2,0 Gy/fx)',
    shortLabel: '50 Gy / 25 fx (SIB)',
    fractions: 25,
    dosePerFractionGy: 2.0,
    totalDoseGy: 50.0,
    context: 'PTV-SR 45 Gy (1,8 Gy/fx) + PTV-HR 50 Gy (2,0 Gy/fx) · CAP50',
  },
  {
    id: 'lcrt_cd_50_4',
    label: 'LCRT tuần tự (CD) — 50,4 Gy / 28 fx (1,8 Gy/fx)',
    shortLabel: '50,4 Gy / 28 fx (CD)',
    fractions: 28,
    dosePerFractionGy: 1.8,
    totalDoseGy: 50.4,
    context: 'PTV-SR 45 Gy (25 fx) + Boost PTV-HR 5,4 Gy (3 fx)',
  },
  {
    id: 'lcrt_boost_54',
    label: 'Tăng liều T4 / Hậu phẫu R0–R1 — 54 Gy / 27 fx (2,0 Gy/fx)',
    shortLabel: '54 Gy / 27 fx (T4/R1)',
    fractions: 27,
    dosePerFractionGy: 2.0,
    totalDoseGy: 54.0,
    context: 'Boost PTV-HR cho cT4 hoặc hậu phẫu R0/R1 (hoặc 54–55,8 Gy/30–31 fx CD)',
  },
  {
    id: 'adjuvant_boost_59_4',
    label: 'Hậu phẫu R1/R2 tồn dư — 59,4 Gy / 33 fx (1,8 Gy/fx)',
    shortLabel: '59,4 Gy / 33 fx (R1/R2)',
    fractions: 33,
    dosePerFractionGy: 1.8,
    totalDoseGy: 59.4,
    context: 'Còn u vi thể/đại thể sau mổ (giảm boost nếu ruột non sát giường mổ)',
  },
  {
    id: 'scrt_25',
    label: 'SCRT ngắn ngày — 25 Gy / 5 fx (5,0 Gy/fx)',
    shortLabel: '25 Gy / 5 fx (SCRT)',
    fractions: 5,
    dosePerFractionGy: 5.0,
    totalDoseGy: 25.0,
    context: '5 ngày làm việc liên tiếp · Cao tuổi > 75 / RAPIDO / Triệu chứng',
  },
  {
    id: 'pall_30',
    label: 'Xạ trị triệu chứng — 30 Gy / 10 fx (3,0 Gy/fx)',
    shortLabel: '30 Gy / 10 fx',
    fractions: 10,
    dosePerFractionGy: 3.0,
    totalDoseGy: 30.0,
    context: 'Cầm máu, giảm đau chậu, mót rặn, bán tắc (không hóa trị đồng thời)',
  },
  {
    id: 'pall_20',
    label: 'Xạ trị triệu chứng — 20 Gy / 5 fx (4,0 Gy/fx)',
    shortLabel: '20 Gy / 5 fx',
    fractions: 5,
    dosePerFractionGy: 4.0,
    totalDoseGy: 20.0,
    context: 'Phác đồ ngắn ngày giảm triệu chứng tại chỗ',
  },
  {
    id: 'pall_8_single',
    label: 'Cầm máu cấp / Thể trạng rất yếu — 8 Gy × 1 fx',
    shortLabel: '8 Gy × 1 fx',
    fractions: 1,
    dosePerFractionGy: 8.0,
    totalDoseGy: 8.0,
    context: '8–10 Gy × 1 phân liều (có thể lặp lại nếu cần)',
  },
];

export const REGIMEN_MAP: Record<TreatmentIntentId, RegimenSummary> = {
  neoadjuvant_lcrt: {
    id: 'neoadjuvant_lcrt',
    title: 'Tân bổ trợ chuẩn (LCRT)',
    shortBadge: 'LCRT · 50 / 50,4 Gy',
    recommendedPtvDose:
      'SIB (IMRT/VMAT): PTV-SR 45 Gy (1,8 Gy/fx) + PTV-HR 50 Gy (2,0 Gy/fx) / 25 fx · Hoặc Tuần tự (CD): 45 Gy + Boost 5,4 Gy → 50,4 Gy / 28 fx. Nếu cT4: Boost 54–55,8 Gy (30–31 fx CD hoặc 54 Gy/27 fx SIB). Hạch to không mổ (VD: hạch bẹn): 60 Gy/30 fx.',
    defaultPresetId: 'lcrt_sib_50',
    defaultFractions: 25,
    defaultDosePerFx: 2.0,
    hasConcurrentChemo: true,
    chemoSummary:
      'Hóa xạ đồng thời với Capecitabine uống 825 mg/m² × 2 lần/ngày (5 ngày/tuần vào ngày có xạ) hoặc 5-FU truyền TM liên tục 225–250 mg/m²/ngày (5 ngày/tuần).',
    surgeryTimingSummary:
      'Phẫu thuật TME sau kết thúc xạ trị 6–8 tuần (GRECCAR 6: chờ 11 tuần không tăng pCR nhưng tăng biến chứng mổ).',
    constraintProfile: 'lcrt',
    evidenceHighlight:
      'Chỉ định chuẩn cho cT3–T4 và/hoặc cN+ (trực tràng giữa/thấp); cT2 thấp sát mạc trực tràng (CRM < 1 mm).',
  },
  neoadjuvant_tnt_prodige23: {
    id: 'neoadjuvant_tnt_prodige23',
    title: 'Tân bổ trợ toàn phần — TNT (PRODIGE 23 · Ưu tiên SFRO 2025)',
    shortBadge: 'TNT · PRODIGE 23',
    recommendedPtvDose:
      'Hóa trị dẫn đầu 6 chu kỳ mFOLFIRINOX → LCRT CAP50: PTV-SR 45 Gy (1,8 Gy/fx) + PTV-HR 50 Gy (2,0 Gy/fx) trong 25 fx (cT4 xem xét boost 54 Gy/27 fx). BẮT BUỘC vẽ GTV/CTV theo hình ảnh TRƯỚC HÓA TRỊ.',
    defaultPresetId: 'lcrt_sib_50',
    defaultFractions: 25,
    defaultDosePerFx: 2.0,
    hasConcurrentChemo: true,
    chemoSummary:
      'Trong pha xạ trị (CAP50): Capecitabine 800 mg/m² × 2 lần/ngày (tổng 1600 mg/m²/ngày, 5 ngày/tuần vào ngày có xạ). Sau TME hoàn tất hóa trị bổ trợ 3 tháng.',
    surgeryTimingSummary:
      'Đánh giá lại MRI & phẫu thuật TME sau kết thúc xạ trị 6–8 tuần → Bổ trợ 3 tháng.',
    constraintProfile: 'lcrt',
    evidenceHighlight:
      'Ưu tiên hàng đầu của SFRO 2025 cho nguy cơ cao (cT4, CRM < 1 mm, EMVI+, cN2, hạch thành bên): tăng pCR (~28% vs 12%) và OS 5 năm (86,9% vs 80%).',
  },
  neoadjuvant_tnt_rapido: {
    id: 'neoadjuvant_tnt_rapido',
    title: 'Tân bổ trợ toàn phần — TNT (Nhánh RAPIDO)',
    shortBadge: 'TNT · RAPIDO',
    recommendedPtvDose:
      'SCRT 25 Gy / 5 phân liều (5,0 Gy/fx trong 5 ngày làm việc liên tiếp) cho toàn bộ thể tích dự phòng + khối u → Hóa trị củng cố 6 chu kỳ CAPOX hoặc 9 chu kỳ FOLFOX4.',
    defaultPresetId: 'scrt_25',
    defaultFractions: 5,
    defaultDosePerFx: 5.0,
    hasConcurrentChemo: false,
    chemoSummary:
      'KHÔNG hóa trị đồng thời trong 5 ngày xạ SCRT. Chuyển hóa trị củng cố ngay sau xạ: 6 chu kỳ CAPOX hoặc 9 chu kỳ FOLFOX4 trước khi mổ TME.',
    surgeryTimingSummary:
      'Phẫu thuật TME sau khi hoàn tất phác đồ hóa trị củng cố (~18–24 tuần sau SCRT).',
    constraintProfile: 'scrt',
    evidenceHighlight:
      'Tăng pCR rõ rệt (~28%), nhưng lưu ý dữ liệu theo dõi 5 năm RAPIDO: tỷ lệ tái phát tại chỗ cao hơn LCRT (10,2% vs 6,1%, p = 0,027) — cân nhắc kỹ ở ca CRM đe dọa/T4 phức tạp.',
  },
  neoadjuvant_scrt: {
    id: 'neoadjuvant_scrt',
    title: 'Xạ trị ngắn ngày đơn thuần (SCRT)',
    shortBadge: 'SCRT · 25 Gy / 5 fx',
    recommendedPtvDose:
      '25 Gy / 5 phân liều (5,0 Gy/fx, 5 ngày làm việc liên tiếp) cho toàn bộ thể tích dự phòng + khối u nguyên phát.',
    defaultPresetId: 'scrt_25',
    defaultFractions: 5,
    defaultDosePerFx: 5.0,
    hasConcurrentChemo: false,
    chemoSummary:
      'KHÔNG hóa trị đồng thời. Phù hợp bệnh nhân cao tuổi (> 75 tuổi — NACRE-PRODIGE 42) hoặc nguy cơ trung bình không thể hóa xạ đồng thời.',
    surgeryTimingSummary:
      'Phẫu thuật TME trì hoãn sau 6–8 tuần (Stockholm III: giảm biến chứng hậu phẫu và tăng pCR hơn mổ ngay trong tuần đầu).',
    constraintProfile: 'scrt',
    evidenceHighlight:
      'Giảm đáng kể độc tính cấp và gánh nặng đi lại; bằng chứng mạnh từ NACRE-PRODIGE 42 (BN > 75 tuổi) và Stockholm III.',
  },
  adjuvant_r0: {
    id: 'adjuvant_r0',
    title: 'Xạ trị hậu phẫu — Diện cắt âm tính (R0)',
    shortBadge: 'Hậu phẫu · R0',
    recommendedPtvDose:
      'PTV-SR 45 Gy (1,8 Gy/fx) + PTV-HR 54–55,8 Gy (CD, 30–31 fx) hoặc 54 Gy / 27 fx (SIB). (Lưu ý: giảm liều boost nếu quai ruột non nằm sát giường mổ).',
    defaultPresetId: 'lcrt_boost_54',
    defaultFractions: 27,
    defaultDosePerFx: 2.0,
    hasConcurrentChemo: true,
    chemoSummary:
      'Hóa xạ đồng thời với Capecitabine 825 mg/m² × 2 lần/ngày (5 ngày/tuần) hoặc 5-FU truyền TM liên tục 225–250 mg/m²/ngày.',
    surgeryTimingSummary:
      'Đã phẫu thuật. Bắt đầu hóa xạ hậu phẫu khi vết mổ tầng sinh môn/bụng lành tốt; theo dõi sát độc tính ruột non (cao hơn tiền phẫu).',
    constraintProfile: 'lcrt',
    evidenceHighlight:
      'Chỉ định khi đánh giá ban đầu thiếu giai đoạn (pT3–T4, pN+) mà chưa được xạ trị tiền phẫu. Xạ tiền phẫu luôn ưu tiên hơn hậu phẫu.',
  },
  adjuvant_r1_r2: {
    id: 'adjuvant_r1_r2',
    title: 'Xạ trị hậu phẫu — Còn u vi thể/đại thể (R1 / R2)',
    shortBadge: 'Hậu phẫu · R1/R2',
    recommendedPtvDose:
      'PTV-SR 45 Gy (1,8 Gy/fx) + Boost PTV-HR (diện cắt dương tính / u tồn dư + biên 1–2 cm) đến 54–59,4 Gy (CD) hoặc 54–60 Gy (SIB/CD). Giảm liều boost nếu ruột non nằm sát giường mổ.',
    defaultPresetId: 'adjuvant_boost_59_4',
    defaultFractions: 33,
    defaultDosePerFx: 1.8,
    hasConcurrentChemo: true,
    chemoSummary:
      'Hóa xạ đồng thời với Capecitabine 825 mg/m² × 2 lần/ngày (5 ngày/tuần) hoặc 5-FU truyền TM liên tục 225–250 mg/m²/ngày.',
    surgeryTimingSummary:
      'Đã phẫu thuật R1/R2. Tối ưu IMRT/VMAT + IGRT CBCT hằng ngày để bảo vệ ruột non ở vùng liều boost 54–60 Gy.',
    constraintProfile: 'lcrt',
    evidenceHighlight:
      'Bắt buộc khoanh định CTV-P = diện cắt dương tính / u tồn dư + biên 1–2 cm; tuân thủ nghiêm ngặt giới hạn khoang ruột Spc_Bowel.',
  },
  organ_preservation: {
    id: 'organ_preservation',
    title: 'Chiến lược bảo tồn trực tràng (Watch & Wait / Nội khoang)',
    shortBadge: 'Bảo tồn trực tràng',
    recommendedPtvDose:
      'LCRT CAP50 (50 Gy / 25 fx) hoặc TNT kiểu OPRA / GRECCAR 12. Tăng liều nội khoang (nếu có máy): Xạ tiếp xúc Papillon 50 kVp (90–110 Gy / 3–4 fx — OPERA: bảo tồn 3 năm 81% vs 59%) hoặc áp sát HDR Ir-192 (30 Gy / 3 fx hàng tuần sau xạ ngoài).',
    defaultPresetId: 'lcrt_sib_50',
    defaultFractions: 25,
    defaultDosePerFx: 2.0,
    hasConcurrentChemo: true,
    chemoSummary:
      'Capecitabine 825 mg/m² (hoặc 800 mg/m² theo TNT) × 2 lần/ngày, 5 ngày/tuần trong pha xạ ngoài CAP50.',
    surgeryTimingSummary:
      'Đánh giá đáp ứng lâm sàng hoàn toàn (cCR) ở tuần 6–8 (hoặc tuần 8–12 theo giao thức bảo tồn). Watch & Wait: MRI + nội soi mỗi 3–4 tháng trong 2 năm đầu, hoặc cắt u qua đường hậu môn (GRECCAR 2).',
    constraintProfile: 'lcrt',
    evidenceHighlight:
      'Chọn lọc nghiêm ngặt: cT2–T3 < 4 cm, N0–N1 (< 3 hạch < 8 mm) đáp ứng tốt (u tồn dư ≤ 2 cm), hoặc BN từ chối/không mổ được.',
  },
  palliative: {
    id: 'palliative',
    title: 'Xạ trị triệu chứng (Palliative)',
    shortBadge: 'Triệu chứng',
    recommendedPtvDose:
      '30 Gy / 10 fx (3,0 Gy/fx) hoặc 25 Gy / 5 fx (5,0 Gy/fx) hoặc 20 Gy / 5 fx (4,0 Gy/fx). Cầm máu cấp / thể trạng rất yếu: 8–10 Gy × 1 fx (có thể lặp lại nếu cần).',
    defaultPresetId: 'pall_30',
    defaultFractions: 10,
    defaultDosePerFx: 3.0,
    hasConcurrentChemo: false,
    chemoSummary:
      'Thường KHÔNG hóa trị đồng thời. Mục tiêu giảm nhanh triệu chứng chảy máu, đau chậu, mót rặn, bán tắc.',
    surgeryTimingSummary:
      'Không chỉ định mổ triệt căn thường quy; đánh giá cải thiện triệu chứng sau 2–4 tuần (tỷ lệ cầm máu 85–100%, giảm đau 75–95%).',
    constraintProfile: 'scrt',
    evidenceHighlight:
      'Dành cho bệnh di căn xa không còn khả năng triệt căn hoặc BN suy kiệt không mổ được (RAPASH / East Midlands Protocol).',
  },
};

export const REGIMEN_TABLE_ROWS = [
  {
    id: 'neoadjuvant_lcrt' as TreatmentIntentId,
    presetId: 'lcrt_sib_50' as DosePresetId,
    index: '1',
    scenario: 'Tân bổ trợ chuẩn (LCRT)',
    candidates:
      'cT3–T4 và/hoặc cN+ (trực tràng giữa/thấp); cT2 thấp sát mạc trực tràng (CRM < 1 mm)',
    doseSchedule:
      'SIB (IMRT/VMAT): PTV-SR 45 Gy (1,8 Gy/fx) + PTV-HR 50 Gy (2,0 Gy/fx) / 25 fx · Tuần tự (CD): 45 Gy + Boost 5,4 Gy → 50,4 Gy / 28 fx · cT4: Boost 54–55,8 Gy (30–31 fx CD hoặc 54 Gy/27 fx SIB) · Hạch to không mổ (hạch bẹn): 60 Gy/30 fx',
    chemoAndSurgery:
      'Đồng thời: Capecitabine hoặc 5-FU truyền liên tục · Phẫu thuật TME sau kết thúc xạ 6–8 tuần (GRECCAR 6: chờ 11 tuần không tăng pCR nhưng tăng biến chứng mổ)',
    badgeColor: 'sky',
  },
  {
    id: 'neoadjuvant_tnt_prodige23' as TreatmentIntentId,
    presetId: 'lcrt_sib_50' as DosePresetId,
    index: '2A',
    scenario: 'Tân bổ trợ toàn phần — TNT (PRODIGE 23 · Ưu tiên SFRO 2025)',
    candidates:
      'Nguy cơ cao: cT4, CRM < 1 mm, EMVI (+), cN2, hoặc có hạch thành bên chậu',
    doseSchedule:
      'Hóa trị dẫn đầu 6 chu kỳ mFOLFIRINOX → LCRT CAP50 (50 Gy / 25 fx + Capecitabine 800 mg/m² × 2) → TME (6–8 tuần) → Bổ trợ 3 tháng',
    chemoAndSurgery:
      'Tăng pCR (~28% vs 12%) và cải thiện sống còn toàn bộ 5 năm (PRODIGE 23: 86,9% vs 80%). Vẽ GTV/CTV theo MRI TRƯỚC hóa trị!',
    badgeColor: 'amber',
  },
  {
    id: 'neoadjuvant_tnt_rapido' as TreatmentIntentId,
    presetId: 'scrt_25' as DosePresetId,
    index: '2B',
    scenario: 'Tân bổ trợ toàn phần — TNT (Nhánh RAPIDO)',
    candidates:
      'Nguy cơ cao (cT4, CRM < 1 mm, EMVI+, cN2, hạch thành bên) cần rút gọn thời gian xạ trị',
    doseSchedule:
      'SCRT 25 Gy / 5 fx (5 Gy/fx) → Hóa trị củng cố 6 chu kỳ CAPOX hoặc 9 chu kỳ FOLFOX4 → TME',
    chemoAndSurgery:
      'Không hóa trị đồng thời trong 5 ngày xạ. Lưu ý RAPIDO 5 năm: tái phát tại chỗ cao hơn 10,2% vs 6,1% (p = 0,027)',
    badgeColor: 'orange',
  },
  {
    id: 'neoadjuvant_scrt' as TreatmentIntentId,
    presetId: 'scrt_25' as DosePresetId,
    index: '3',
    scenario: 'Xạ trị ngắn ngày đơn thuần (SCRT)',
    candidates:
      'BN cao tuổi (> 75 tuổi) u T3–T4 mổ được (NACRE-PRODIGE 42); hoặc nguy cơ trung bình không thể hóa xạ đồng thời',
    doseSchedule:
      '25 Gy / 5 phân liều (5 Gy/fx, 5 ngày làm việc liên tiếp) cho toàn bộ thể tích dự phòng + khối u',
    chemoAndSurgery:
      'Không hóa trị đồng thời · Phẫu thuật TME sau 6–8 tuần (Stockholm III: giảm biến chứng và tăng pCR hơn mổ ngay)',
    badgeColor: 'teal',
  },
  {
    id: 'adjuvant_r0' as TreatmentIntentId,
    presetId: 'lcrt_boost_54' as DosePresetId,
    index: '4',
    scenario: 'Xạ trị hậu phẫu (Adjuvant R0 & R1/R2)',
    candidates:
      'Đánh giá ban đầu thiếu giai đoạn (pT3–T4, pN+) hoặc cắt u chưa triệt để (R1/R2) chưa xạ tiền phẫu',
    doseSchedule:
      'R0: PTV-SR 45 Gy + PTV-HR 54–55,8 Gy (CD) hoặc 54 Gy/27 fx (SIB) · R1/R2: PTV-HR 54–59,4 Gy (CD) hoặc 54–60 Gy (SIB/CD) · Giảm boost nếu ruột non sát giường mổ',
    chemoAndSurgery:
      'Hóa xạ trị đồng thời (Capecitabine hoặc 5-FU). Xạ tiền phẫu luôn ưu tiên hơn hậu phẫu (độc tính ruột thấp hơn, kiểm soát tại chỗ tốt hơn)',
    badgeColor: 'purple',
  },
  {
    id: 'organ_preservation' as TreatmentIntentId,
    presetId: 'lcrt_sib_50' as DosePresetId,
    index: '5',
    scenario: 'Chiến lược bảo tồn trực tràng (Watch & Wait)',
    candidates:
      'Chọn lọc nghiêm ngặt: cT2–T3 < 4 cm, N0–N1 (< 3 hạch < 8 mm) đáp ứng tốt (u tồn dư ≤ 2 cm), hoặc BN từ chối/không mổ được',
    doseSchedule:
      'LCRT CAP50 (hoặc TNT kiểu OPRA/GRECCAR 12) · Tăng liều nội khoang (nếu có máy): Papillon 50 kVp (90–110 Gy / 3–4 fx — OPERA bảo tồn 3 năm 81% vs 59%) hoặc áp sát HDR Ir-192 (30 Gy / 3 fx hàng tuần sau xạ ngoài)',
    chemoAndSurgery:
      'Theo dõi chặt Watch & Wait (MRI + nội soi mỗi 3–4 tháng trong 2 năm đầu) hoặc cắt u qua đường hậu môn (GRECCAR 2)',
    badgeColor: 'emerald',
  },
  {
    id: 'palliative' as TreatmentIntentId,
    presetId: 'pall_30' as DosePresetId,
    index: '6',
    scenario: 'Xạ trị triệu chứng (Palliative)',
    candidates:
      'Di căn xa không còn khả năng triệt căn hoặc BN suy kiệt không mổ được có chảy máu, đau chậu, mót rặn, bán tắc',
    doseSchedule:
      '25 Gy / 5 fx (5 Gy/fx) hoặc 30 Gy / 10 fx (3 Gy/fx) hoặc 20 Gy / 5 fx (4 Gy/fx) · Cầm máu cấp/rất yếu: 8–10 Gy × 1 fx (có thể lặp lại)',
    chemoAndSurgery:
      'Thường không hóa trị đồng thời · Tỷ lệ đáp ứng cầm máu 85–100%, giảm đau 75–95%',
    badgeColor: 'rose',
  },
];

export const BENCHMARK_BED_EQD2_ROWS = [
  {
    presetId: 'lcrt_cd_50_4' as DosePresetId,
    name: 'LCRT chuẩn (CD)',
    totalGy: 50.4,
    fractions: 28,
    dosePerFx: 1.8,
    bed10: 59.5,
    eqd2_10: 49.6,
    bed5: 68.5,
    eqd2_5: 49.0,
    bed3: 80.6,
    eqd2_3: 48.4,
  },
  {
    presetId: 'lcrt_sib_50' as DosePresetId,
    name: 'LCRT chuẩn (SIB)',
    totalGy: 50.0,
    fractions: 25,
    dosePerFx: 2.0,
    bed10: 60.0,
    eqd2_10: 50.0,
    bed5: 70.0,
    eqd2_5: 50.0,
    bed3: 83.3,
    eqd2_3: 50.0,
  },
  {
    presetId: 'lcrt_boost_54' as DosePresetId,
    name: 'LCRT tăng liều T4 / R1',
    totalGy: 54.0,
    fractions: 27,
    dosePerFx: 2.0,
    bed10: 64.8,
    eqd2_10: 54.0,
    bed5: 75.6,
    eqd2_5: 54.0,
    bed3: 90.0,
    eqd2_3: 54.0,
  },
  {
    presetId: 'scrt_25' as DosePresetId,
    name: 'SCRT ngắn ngày',
    totalGy: 25.0,
    fractions: 5,
    dosePerFx: 5.0,
    bed10: 37.5,
    eqd2_10: 31.3,
    bed5: 50.0,
    eqd2_5: 35.7,
    bed3: 66.7,
    eqd2_3: 40.0,
  },
  {
    presetId: 'pall_30' as DosePresetId,
    name: 'Xạ trị triệu chứng',
    totalGy: 30.0,
    fractions: 10,
    dosePerFx: 3.0,
    bed10: 39.0,
    eqd2_10: 32.5,
    bed5: 48.0,
    eqd2_5: 34.3,
    bed3: 60.0,
    eqd2_3: 36.0,
  },
];

export const ALPHA_BETA_GUIDE = [
  {
    value: '10 Gy',
    title: 'Ung thư biểu mô tuyến trực tràng (Chuẩn lâm sàng)',
    usage:
      'Chuẩn quốc tế để so sánh hiệu quả kiểm soát u giữa LCRT, SCRT và xạ trị triệu chứng (và đánh giá phản ứng cấp tính niêm mạc ruột/da).',
    color: 'amber',
  },
  {
    value: '5 Gy',
    title: 'Ung thư trực tràng (Ước tính bảo thủ / Tái xạ trị — AIRO)',
    usage:
      'Một số trung tâm châu Âu (AIRO) dùng α/β = 5 Gy cho ung thư biểu mô tuyến trực tràng, đặc biệt khi tính tổng liều tích lũy tái xạ trị. Hiển thị song song để tham chiếu.',
    color: 'indigo',
  },
  {
    value: '3 Gy',
    title: 'Cơ quan lành đáp ứng muộn (OAR: Ruột non, Bàng quang, Trực tràng, Đám rối TK)',
    usage:
      'Đánh giá nguy cơ độc tính muộn (viêm trực tràng chảy máu, xơ hẹp miệng nối, rò, tắc ruột, hoại tử chỏm xương đùi).',
    color: 'rose',
  },
];

export interface OarConstraintRow {
  oar: string;
  tg263: string;
  priority: 'critical' | 'high' | 'standard';
  lcrtConstraint: string;
  scrtConstraint: string;
  clinicalNote: string;
}

export const OAR_CONSTRAINTS_TABLE: OarConstraintRow[] = [
  {
    oar: 'Khoang ruột (ưu tiên tối ưu hóa)',
    tg263: 'Spc_Bowel',
    priority: 'critical',
    lcrtConstraint:
      'SFRO 2025: V15Gy < 830 mL; V45Gy < 150 mL (QUANTEC < 195 mL) · RTOG 0822: V35Gy < 180 mL; V40Gy < 100 mL; V45Gy < 65 mL; Dmax < 50 Gy',
    scrtConstraint: 'Ống tiêu hóa: V25Gy < 5 cm³',
    clinicalNote: 'Quan trọng nhất để giảm tiêu chảy cấp Độ ≥ 3 và tắc ruột muộn',
  },
  {
    oar: 'Quai ruột non riêng lẻ',
    tg263: 'Bowel_Small',
    priority: 'critical',
    lcrtConstraint:
      'QUANTEC: V15Gy < 120 mL · ESTRO 2026 (độc tính muộn): V30Gy < 200 mL (nguy cơ Độ 3+ là 5%) hoặc < 300 mL (10%)',
    scrtConstraint: 'Tối ưu hóa giảm tối đa vùng liều trung bình–cao',
    clinicalNote: 'Đặc biệt lưu ý ở BN xạ hậu phẫu (ruột non sa vào hố chậu)',
  },
  {
    oar: 'Đại tràng Sigma',
    tg263: 'Colon_Sigmoid',
    priority: 'standard',
    lcrtConstraint: 'D2% ≤ liều kê toa; V40Gy ≤ 90 mL',
    scrtConstraint: '— (tránh điểm nóng vượt liều kê toa)',
    clinicalNote: 'Hạn chế loét/xơ hẹp đại tràng sigma vùng bờ trên PTV',
  },
  {
    oar: 'Bàng quang',
    tg263: 'Bladder',
    priority: 'high',
    lcrtConstraint:
      'SFRO 2025: D2% ≤ liều kê toa; V40Gy ≤ 35% (RTOG 0822: < 40%, V45Gy < 15%); V60Gy < 50% · ESTRO 2026: hạn chế V30–35Gy giảm viêm bàng quang cấp',
    scrtConstraint: 'V18,5Gy < 15 cm³',
    clinicalNote: 'Yêu cầu BN uống 300–500 mL trước xạ 30–45 phút để ổn định thể tích',
  },
  {
    oar: 'Chỏm xương đùi 2 bên',
    tg263: 'Femur_Head_R/L',
    priority: 'high',
    lcrtConstraint:
      'SFRO 2025: Dmean < 30 Gy; V50Gy < 2% · RTOG 0822: V40Gy < 40%; V45Gy < 15%; Dmax < 50 Gy',
    scrtConstraint: 'Giữ liều thấp nhất có thể',
    clinicalNote: 'Phòng hoại tử vô khuẩn chỏm xương đùi và gãy cổ xương đùi',
  },
  {
    oar: 'Xương chậu / Tủy xương',
    tg263: 'BoneMarrow',
    priority: 'high',
    lcrtConstraint: 'SFRO 2025: V10Gy < 90%; V20Gy < 75%; V40Gy < 37%',
    scrtConstraint: 'Quan trọng nhất khi làm TNT (giảm suy tủy khi hóa trị)',
    clinicalNote: 'Bắt buộc quan tâm khi bệnh nhân trải qua TNT / hóa xạ mạnh',
  },
  {
    oar: 'Âm hộ / Sinh dục ngoài nam',
    tg263: 'Genitals / PenileBulb / Vagina',
    priority: 'standard',
    lcrtConstraint:
      'Âm hộ: D2% < 10 Gy · Sinh dục nam: V20Gy < 50%, V30Gy < 35%',
    scrtConstraint: 'Tránh chùm tia đi trực tiếp qua cơ quan sinh dục ngoài',
    clinicalNote: 'Bảo tồn chức năng tình dục và giảm viêm da tầng sinh môn nặng',
  },
];

export const SIMULATION_IGRT_STEPS = [
  {
    step: '1',
    title: 'Chuẩn bị Bàng quang (Bắt buộc — Đồng thuận mạnh ESTRO 2026)',
    badge: '300–500 mL · 30–45 phút',
    color: 'sky',
    points: [
      'Mục tiêu: Bàng quang đầy thoải mái để đẩy ruột non ra khỏi khung chậu.',
      'Quy trình: Cho BN đi tiểu hết, sau đó uống 300–500 mL nước trước khi chụp CT mô phỏng và trước mỗi buổi xạ 30–45 phút.',
      'Hướng dẫn BN duy trì lượng nước uống và thời gian chờ ổn định giống nhau mỗi ngày.',
    ],
  },
  {
    step: '2',
    title: 'Chuẩn bị Trực tràng (Bắt buộc — Đồng thuận mạnh ESTRO 2026)',
    badge: 'Đường kính ≤ 4 cm · Cấm bơm gel',
    color: 'amber',
    points: [
      'Mục tiêu: Trực tràng rỗng (giảm tối đa phân và hơi) trước chụp CT mô phỏng và trước mỗi buổi xạ.',
      'Ngưỡng kiểm tra trên CT mô phỏng: Đường kính trực tràng KHÔNG vượt quá 4 cm (nếu > 4 cm do hơi/phân → cho BN đi đại tiện/xì hơi rồi chụp lại scout/CT).',
      'KHÔNG bơm gel trực tràng khi chụp CT mô phỏng (làm biến dạng giải phẫu và đẩy khối u lên cao).',
    ],
  },
  {
    step: '3',
    title: 'Tư thế & Bất động',
    badge: 'Ưu tiên số 1: Nằm ngửa (Supine)',
    color: 'teal',
    points: [
      'Ưu tiên số 1 (IMRT/VMAT): Nằm ngửa (Supine), hai tay khoanh trước ngực hoặc giơ trên đầu, cố định gối và bàn chân (đệm gối/footrest hoặc túi chân không). Tái lập chính xác nhất, thoải mái (BN yếu, hậu phẫu, có HMNT) và dễ ghép ảnh MRI.',
      'Lựa chọn thay thế: Nằm sấp (Prone) trên tấm Bellyboard khi ưu tiên tuyệt đối là đẩy ruột non ra khỏi trường chiếu (đặc biệt nếu xạ 3D-CRT).',
    ],
  },
  {
    step: '4',
    title: 'Đánh dấu giải phẫu & Thông số CT mô phỏng',
    badge: 'L2–L3 → dưới mấu chuyển nhỏ 2 cm · ≤ 3 mm',
    color: 'indigo',
    points: [
      'Đặt hạt cản quang tại rìa hậu môn (anal verge); dán dây chì cản quang dọc sẹo mổ tầng sinh môn nếu xạ hậu phẫu sau cắt cụt trực tràng (APR).',
      'Giới hạn quét: Từ khe liên đốt L2–L3 đến dưới mấu chuyển nhỏ 2 cm.',
      'Độ dày lát cắt ≤ 3 mm (chuẩn 2–3 mm; tối đa 5 mm), tiêm thuốc cản quang TM; ghép ảnh (fusion) với MRI tiểu khung chẩn đoán (chuỗi T2 không xóa mỡ) để vẽ GTV chính xác.',
      'Lưu ý vật lý: Nếu có cản quang đường uống hoặc bóng khí lớn trong trực tràng, cần gán lại mật độ (density override) khi tối ưu kế hoạch.',
    ],
  },
  {
    step: '5',
    title: 'Hướng dẫn hình ảnh IGRT & Giao thức Đèn Giao Thông (ESTRO 2026)',
    badge: 'CBCT 3D hằng ngày · Traffic Light',
    color: 'rose',
    points: [
      'Khuyến cáo chụp 3D hằng ngày (CBCT / 3D-MV) để khớp cấu trúc xương đồng thời đánh giá vị trí mô mềm (trực tràng, bàng quang, ruột non).',
      'Giao thức đèn giao thông (Traffic Light Protocol): Nếu bàng quang tụt vào PTV, ruột non sa vào vùng liều cao, trực tràng giãn > 4 cm không cải thiện sau chuẩn bị lại, hoặc thay đổi đường viền cơ thể lớn → đánh giá chụp CT mô phỏng và lập kế hoạch lại (Rescan/Replan).',
    ],
  },
];

export const TARGET_VOLUME_TABLE = [
  {
    volume: 'GTVp / GTVn',
    subtitle: 'Thể tích u đại thể & hạch bệnh lý',
    preop:
      'Toàn bộ khối u nguyên phát trên khám lâm sàng, nội soi, MRI/CT (GTVp) + các hạch mạc treo/tiểu khung bệnh lý hoặc nghi ngờ (GTVn).',
    postop:
      'Không có u nguyên phát (trừ R2 còn u đại thể). Nếu R1/R2 → vẽ CTV-P = diện cắt dương tính / u tồn dư + biên 1–2 cm.',
  },
  {
    volume: 'CTV-HR',
    subtitle: 'Thể tích nguy cơ cao / Vùng Boost',
    preop:
      'GTVp + toàn bộ chu vi trực tràng tại mức u + biên trên–dưới 1,5–2 cm (kèm toàn bộ mạc treo trực tràng & khoang trước xương cùng ngang mức u); GTVn + biên 10–15 mm (trừ xương, cơ, khí không xâm lấn). Với T4: thêm biên 1–2 cm vào cơ quan lân cận bị xâm lấn.',
    postop:
      'Phần trực tràng còn lại (nếu có), giường mạc treo trực tràng và khoang trước xương cùng ngang mức tổn thương ban đầu.',
  },
  {
    volume: 'CTV-SR / CTVe',
    subtitle: 'Thể tích dự phòng vùng chậu',
    preop:
      'Gồm CTV-HR + toàn bộ mạc treo trực tràng (từ chỗ nối trực tràng–sigma / L5–S1 đến sàn chậu hoặc cách u ≥ 2 cm về phía dưới) + khoang trước xương cùng (bờ trước xương cùng ra trước 10 mm, đến hết xương cụt) + hạch chậu trong 2 bên (biên 7 mm quanh mạch chậu trong từ chỗ chia ĐM chậu chung đến cơ nâng hậu môn; T3N0 có thể dừng bờ trên ngang khe S2–S3 / chỗ chia ĐM mạc treo tràng dưới). Thêm biên 1–1,5 cm vào thành sau bàng quang để bù thay đổi thể tích.',
    postop:
      'Tương tự tiền phẫu. Bờ trên: ít nhất 1 cm trên miệng nối (thường tới L5–S1). Bờ dưới: sàn chậu hoặc ít nhất 1 cm dưới miệng nối/mỏm cụt trực tràng. Sau mổ cắt cụt APR: BẮT BUỘC bao phủ toàn bộ giường mổ xuống tận sẹo tầng sinh môn đã dán dây chì.',
  },
  {
    volume: 'Vùng hạch mở rộng theo T & N',
    subtitle: 'Quy tắc chọn lọc theo giai đoạn & giải phẫu',
    preop:
      '• Hạch bịt (Ilio-obturator, rộng 1,8 cm giữa mạch chậu trong–ngoài): Chỉ vẽ khi T4 xâm lấn cơ quan trước (âm đạo, cổ TC, TTL, bàng quang) hoặc có hạch vùng này.\n• Hạch chậu ngoài (biên 7–10 mm trước–ngoài mạch): Chỉ vẽ khi T4 xâm lấn cơ quan trước, xâm lấn cơ thắt ngoài hậu môn, hoặc có hạch chậu ngoài/bịt/bẹn.\n• Hạch bẹn & Hố ngồi–trực tràng: Chỉ vẽ khi xâm lấn ống hậu môn / cơ thắt ngoài hoặc có di căn hạch bẹn.\n• Ống hậu môn: Bao phủ khi u cách chỗ nối hậu môn–trực tràng < 1 cm hoặc có xâm lấn ống hậu môn.',
    postop: 'Áp dụng quy tắc tương tự theo giai đoạn pT/pN và vị trí u trước mổ.',
  },
  {
    volume: 'PTV',
    subtitle: 'Thể tích bia lập kế hoạch',
    preop:
      'CTV + biên 10 mm (có thể 15 mm về phía trước do di động mạc treo/trực tràng). Giảm xuống 5–7 mm khi có IGRT 3D (CBCT) hằng ngày (SFRO 2025 & Stanford).',
    postop: 'CTV + biên 5–10 mm tùy tần suất IGRT hằng ngày.',
  },
];

export const OAR_TG263_GROUPS = [
  {
    tier: 'Bắt buộc vẽ (Mandatory)',
    color: 'red',
    items: [
      {
        code: 'Bladder',
        detail: 'Toàn bộ bàng quang từ đáy đến đỉnh.',
      },
      {
        code: 'Spc_Bowel',
        detail:
          'Khoang phúc mạc chứa ruột non/ruột già (trừ trực tràng), vẽ lên trên bờ trên PTV 2 cm; loại trừ cơ, xương, mạch lớn, bàng quang, tử cung.',
      },
      {
        code: 'Femur_Head_R/L',
        detail: 'Chỏm, cổ, mấu chuyển lớn tới bờ dưới mấu chuyển nhỏ 2 bên.',
      },
    ],
  },
  {
    tier: 'Khuyến cáo vẽ (Recommended)',
    color: 'amber',
    items: [
      { code: 'Genitals', detail: 'Cơ quan sinh dục ngoài.' },
      { code: 'Vagina', detail: 'Âm đạo (ở bệnh nhân nữ).' },
      { code: 'PenileBulb', detail: 'Hành dương vật (ở bệnh nhân nam).' },
      {
        code: 'Sphincter_Anal',
        detail: 'Cơ thắt hậu môn — đặc biệt quan trọng khi bảo tồn trực tràng / boost u thấp.',
      },
      { code: 'Bone_Sacrum', detail: 'Xương cùng.' },
      {
        code: 'Bag_Ostomy',
        detail: 'Hậu môn nhân tạo nếu nằm trong vòng 1 cm của PTV theo trục trên–dưới.',
      },
    ],
  },
  {
    tier: 'Tùy chọn theo tình huống (Optional)',
    color: 'indigo',
    items: [
      {
        code: 'BoneMarrow',
        detail: 'Tủy xương chậu — quan trọng khi làm TNT hoặc hóa xạ đồng thời mạnh.',
      },
      {
        code: 'SacralPlex',
        detail: 'Đám rối thắt lưng–cùng (L4 đến cổ xương đùi) — khi boost hạch chậu.',
      },
      {
        code: 'Adnexa_R/L',
        detail:
          'Buồng trứng 2 bên — tư vấn nguy cơ vô sinh/mãn kinh sớm cho BN nữ trẻ còn tuổi sinh sản.',
      },
    ],
  },
];

export const INITIAL_RECTAL_RT_FORM: RectalRtFormState = {
  intent: 'neoadjuvant_lcrt',
  tStage: 'T3',
  nStage: 'N1',
  mStage: 'M0',
  distanceFromAnalVergeCm: '',
  nearAnorectalJunction: false,
  analCanalOrSphincterInvasion: false,
  crmThreatened: false,
  emviPositive: false,
  t4AnteriorOrganInvasion: false,
  lateralOrExternalNodesPositive: false,
  inguinalNodesPositive: false,
  postAprPerinealScar: false,
  ostomyNearPtv: false,
  dailyIgrtCbct: true,
  dosePresetId: 'lcrt_sib_50',
  fractions: '25',
  dosePerFractionGy: '2.0',
  rtEndDate: '',
  ageYears: '',
  sex: 'male',
  ecog: '0',
  heightCm: '',
  weightKg: '',
  scrValue: '',
  scrUnit: 'umol_l',
  capecitabineStandard: '825',
};

export const SAMPLE_RECTAL_RT_FORM: RectalRtFormState = {
  intent: 'neoadjuvant_tnt_prodige23',
  tStage: 'T4b',
  nStage: 'N2',
  mStage: 'M0',
  distanceFromAnalVergeCm: '4.5',
  nearAnorectalJunction: true,
  analCanalOrSphincterInvasion: false,
  crmThreatened: true,
  emviPositive: true,
  t4AnteriorOrganInvasion: true,
  lateralOrExternalNodesPositive: true,
  inguinalNodesPositive: false,
  postAprPerinealScar: false,
  ostomyNearPtv: false,
  dailyIgrtCbct: true,
  dosePresetId: 'lcrt_sib_50',
  fractions: '25',
  dosePerFractionGy: '2.0',
  rtEndDate: '2026-12-25',
  ageYears: '64',
  sex: 'male',
  ecog: '1',
  heightCm: '168',
  weightKg: '64',
  scrValue: '132',
  scrUnit: 'umol_l',
  capecitabineStandard: '800',
};
