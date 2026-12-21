import type { BadgeTone } from '../types';

export interface EpiMetricRow {
  indicator: string;
  statistic: string;
  clinicalNote: string;
  source: string;
}

export interface RiskFactorRow {
  group: string;
  tone: BadgeTone;
  riskMagnitude: string;
  mechanism: string;
  screeningPolicy: string;
}

export interface ScreeningTrialRow {
  trial: string;
  population: string;
  mortalityAndStage: string;
  falsePositiveAndNotes: string;
}

export interface IhcDifferentialRow {
  histology: string;
  tone: BadgeTone;
  positiveMarkers: string;
  negativeMarkers: string;
  differentialNotes: string;
}

export interface ParaneoplasticRow {
  syndrome: string;
  tone: BadgeTone;
  frequencyHistology: string;
  mechanism: string;
  managementAlert: string;
}

export const GLOBAL_US_EPI_CARDS = [
  {
    region: 'Toàn cầu (GLOBOCAN 2020–2022)',
    headline: '~2,5 triệu ca mới · >1,8 triệu tử vong/năm',
    detail:
      'Nguyên nhân tử vong #1 do ung thư (18% tổng ca tử vong; ASMR 18,0/100.000 — Nam 25,9 vs Nữ 11,2). Đông Á mắc cao nhất (Trung Quốc ~1/3 toàn cầu: 1.060.584 ca mới, 733.291 tử vong năm 2022).',
    tone: 'sky' as BadgeTone,
  },
  {
    region: 'Hoa Kỳ (ACS 2024–2025)',
    headline: '226.650 ca mới · 124.730 tử vong (~20%)',
    detail:
      'Nam 110.680; Nữ 115.970. Đảo ngược giới ở người trẻ (đến nhóm 50–54 tuổi, nữ mắc cao hơn nam). Sống còn 5 năm: 25% chung (NSCLC 30% vs SCLC 8%; Localized 72%, Regional 45%, Distant 9,5%).',
    tone: 'purple' as BadgeTone,
  },
  {
    region: 'Tỷ trọng Mô học (CDC 2024)',
    headline: 'NSCLC 80%–85% · LUAD 45% > LUSC 21%',
    detail:
      'SCLC chiếm 12%–15%, chưa phân loại/khác 23%. Từ giữa thập niên 1990, Adenocarcinoma (LUAD) đã vượt Squamous (LUSC) thành thể giải phẫu bệnh phổ biến nhất ở cả hai giới.',
    tone: 'emerald' as BadgeTone,
  },
  {
    region: 'Việt Nam (GLOBOCAN 2022 & BVUB 2024)',
    headline: '24.426 ca mới (#3) · 22.597 tử vong (#2)',
    detail:
      'ASR mắc mới 20,3/100.000 (Nam 31,5 vs Nữ 11,0). Khoa Nội Phụ khoa–Phổi BVUB TP.HCM 2024: Phổi đứng #1 (3.159/10.406 ca, 30,4%). ~50%–60% chẩn đoán ở GĐ IV; tầm soát LDCT phát hiện 65%–85% GĐ I.',
    tone: 'orange' as BadgeTone,
  },
];

export const VIETNAM_EPI_ROWS: EpiMetricRow[] = [
  {
    indicator: 'Tổng ca ung thư mới ở VN (2022)',
    statistic: '180.480 ca (Nam 95.358 · Nữ 85.122)',
    clinicalNote:
      'Top 5: Vú 24.563 (13,6%), Gan 24.502 (13,6%), Phổi 24.426 (13,5%), Đại trực tràng 16.835 (9,3%), Dạ dày 16.277 (9,0%).',
    source: 'GLOBOCAN 2022',
  },
  {
    indicator: 'Mắc mới Ung thư Phổi VN (2022)',
    statistic: '24.426 ca (13,5%) — ASR 20,3/100.000',
    clinicalNote:
      'Nam 17.007 (17,8%, #2; ASR 31,5) · Nữ 7.419 (8,7%, #2; ASR 11,0). Đứng #3 chung 2 giới về số ca tuyệt đối.',
    source: 'GLOBOCAN 2022',
  },
  {
    indicator: 'Tử vong Ung thư Phổi VN (2022)',
    statistic: '22.597 ca tử vong (18,8%) · Nguy cơ tích lũy 2,3%',
    clinicalNote:
      'Đứng #2 sau Ung thư Gan (23.333 ca; ASR Gan 19,3 > Phổi 18,7 — lưu ý một số slide nói Phổi #1 nhưng biểu đồ ASR Gan cao hơn).',
    source: 'GLOBOCAN 2022',
  },
  {
    indicator: 'Mô hình bệnh tật BVUB TP.HCM (2024)',
    statistic: 'Toàn viện 3.798 ca (3,4%, #4) · Khoa Phổi 3.159 ca (30,4%, #1)',
    clinicalNote: 'Ung thư phổi (C34) là bệnh lý số 1 tại Khoa Nội Phụ khoa–Phổi BV Ung Bướu TP.HCM.',
    source: 'PHOI_15.10.25 (p.17)',
  },
  {
    indicator: 'Phân bố giai đoạn lúc chẩn đoán',
    statistic: '~50%–60% GĐ IV · 25%–40% GĐ III · ~15% GĐ I',
    clinicalNote:
      'Trong GĐ III tại VN (25%), có 30%–50% đến 85%–90% không mổ được. Ngược lại tầm soát LDCT phát hiện tới 65%–85% ở GĐ I.',
    source: 'Abeloff · Hội thảo VN 2025',
  },
  {
    indicator: 'Tỷ lệ sống còn 5 năm (Tất cả giai đoạn)',
    statistic: 'Mỹ 25% chung (Nữ 30% vs Nam 21%; NSCLC 30% vs SCLC 8%)',
    clinicalNote:
      'Localized 72%, Regional 45%, Distant 9,5%. Chênh lệch khổng lồ giữa GĐ IA1 (~90%–92%) và GĐ IV (0%–10%).',
    source: 'ACS 2024 · AJCC 8th',
  },
];

export const NCCN_11_OCCUPATIONAL_CARCINOGENS = [
  'Arsenic',
  'Asbestos (Amiăng — amphibole > serpentine)',
  'Beryllium',
  'Cadmium',
  'Chromium hóa trị 6',
  'Khói than (Coal smoke)',
  'Khí thải Diesel',
  'Tinh luyện Nickel',
  'Bụi Silica tinh thể',
  'Muội than (Soot)',
  'Uranium (+ Abeloff: bischloromethyl ether, khí mù tạt)',
];

export const RISK_FACTOR_ROWS: RiskFactorRow[] = [
  {
    group: 'Hút thuốc lá chủ động',
    tone: 'rose',
    riskMagnitude: 'RR ~20 lần (đang hút) · RR 9 lần (đã cai; vẫn >3 lần sau >25 năm cai)',
    mechanism:
      'Gây 80%–90% ca K phổi (81% tử vong Mỹ); >7.000 hóa chất, ≥69 chất gây ung thư (93 FDA HPHCs: PAHs, nitrosamines). Hút 1 gói/ngày × 1 năm gây TB 150 đột biến/tế bào phổi bình thường. Nguy cơ tử vong suốt đời: 16% nam, 10% nữ. Không có ngưỡng an toàn.',
    screeningPolicy: 'Tiêu chuẩn chính NCCN v1.2026 (≥20 gói-năm Cat 1 HOẶC ≥20 năm hút Cat 2B).',
  },
  {
    group: 'Khói thuốc thụ động (ETS)',
    tone: 'orange',
    riskMagnitude: 'Sống cùng người hút RR 1,24 · Nơi làm việc RR 1,22 · Thơ ấu Châu Á RR 1,59',
    mechanism:
      '10%–25% bệnh nhân K phổi toàn cầu chưa từng hút thuốc; tại Trung Quốc, 17,9% ca ở phụ nữ không hút thuốc liên quan ETS gia đình.',
    screeningPolicy: 'KHÔNG đủ tiêu chuẩn độc lập cho LDCT (khó định lượng phơi nhiễm).',
  },
  {
    group: 'Khí Radon-222 & Bức xạ Ion hóa',
    tone: 'rose',
    riskMagnitude: 'Nguyên nhân #1 ở người không hút thuốc (EPA) · #2 chung (~10%–15% ca)',
    mechanism:
      'Khí phóng xạ phát tia alpha phân rã từ Uranium-238 & Radium-226 trong đất đá; hiệp đồng mạnh với thuốc lá.',
    screeningPolicy: 'Không dùng đơn độc cho LDCT; tư vấn trong Shared Decision-Making.',
  },
  {
    group: '11 Tác nhân Nghề nghiệp (NCCN) & Amiăng',
    tone: 'rose',
    riskMagnitude: 'Công nhân phơi nhiễm TB RR 1,59 · Amiăng đơn độc kéo dài tăng ~5 lần',
    mechanism:
      '11 chất NCCN (Arsenic, Asbestos, Beryllium, Cadmium, Cr-VI, khói than, Diesel, Nickel, Silica, Soot, Uranium). Amiăng + thuốc lá tương tác hiệp đồng cực mạnh.',
    screeningPolicy: 'Yếu tố đánh giá nguy cơ hỗ trợ (adjunct), không đủ độc lập nếu không hút thuốc.',
  },
  {
    group: 'Ô nhiễm Không khí, Khói bếp & Nước nhiễm Arsenic',
    tone: 'orange',
    riskMagnitude: 'PM2.5/NO2/NOx tương tác nhân lên với polygenic risk · Arsenic mức "Convincing"',
    mechanism:
      'Đốt than/củi trong nhà và khói chiên xào kiểu Á tăng rõ K phổi ở phụ nữ châu Á (kích hoạt viêm mạn & đột biến EGFR).',
    screeningPolicy: 'Cảnh giác lâm sàng cao ở phụ nữ châu Á có triệu chứng hô hấp dai dẳng.',
  },
  {
    group: 'Bệnh Phổi Mạn nền (COPD, Xơ phổi, Lao, ILA)',
    tone: 'rose',
    riskMagnitude: 'COPD tăng 4–6 lần (Bergen HR 5,0) · Xơ phổi RR 8,25 (4,7–11,48)',
    mechanism:
      'Chiếm 12% ca ở người hút nặng & 10% người không hút. Sẹo lao cũ, khí phế thủng và ILA (≥5% vùng phổi) tạo vi môi trường viêm mạn.',
    screeningPolicy: 'Đưa vào PLCOm2012; chống chỉ định LDCT nếu bệnh nền quá nặng không trị triệt căn được.',
  },
  {
    group: 'Tiền sử Xạ trị Ngực, Hóa chất & Ung thư trước đó',
    tone: 'rose',
    riskMagnitude: 'Xạ ngực tăng 13 lần · Alkylating RR 9,4 · Cựu SCLC tăng 3,5 lần',
    mechanism:
      'Hodgkin: RR 4,2 (alkylator), RR 5,9 (xạ ≥5 Gy). Ung thư đầu-cổ họng–thanh quản: phổi là K thứ hai #1 (field cancerization 1%–4%/năm).',
    screeningPolicy: 'Nguy cơ cực mạnh cần theo dõi sát định kỳ.',
  },
  {
    group: 'Tiền sử Gia đình & Di truyền (GWAS / Germline)',
    tone: 'purple',
    riskMagnitude: '1 người thân bậc 1 RR 1,8 · 2 người thân ~2,5 lần',
    mechanism:
      'Germline hiếm: EGFR exon 20 T790M (trội ở người không hút thuốc), TP53 (Li-Fraumeni), RB1, ATM L2307F. 3 locus GWAS: 15q24–25 (CHRNA5/3/B4), 5p15 (TERT-CLPM1L → LUAD), 6p21 (BAT3-MSH5 → LUSC), 6q23–25.',
    screeningPolicy: 'Tư vấn di truyền và công cụ tính nguy cơ PLCOm2012.',
  },
  {
    group: 'Dinh dưỡng & CẢNH BÁO Beta-Carotene / HRT',
    tone: 'amber',
    riskMagnitude: 'Viên β-carotene liều cao (ATBC & CARET) LÀM TĂNG K phổi! Estrogen+Progestin (WHI) tăng tử vong',
    mechanism:
      'Rau quả tươi & carotenoid thực phẩm có lợi; thịt đỏ chế biến, rượu, béo phì tăng nguy cơ. Estrogen đơn thuần không tăng tử vong K phổi.',
    screeningPolicy: 'CHỐNG CHỈ ĐỊNH thực phẩm chức năng β-carotene liều cao cho người hút thuốc.',
  },
];

export const SCREENING_TRIALS_4: ScreeningTrialRow[] = [
  {
    trial: 'NLST (Mỹ, NCI)',
    population: 'n = 53.454 · 55–74t, ≥30 PY, cai ≤15 năm · 3 vòng LDCT vs X-quang ngực (ngưỡng ≥4 mm)',
    mortalityAndStage:
      'Giảm 20% tử vong K phổi (P = 0,004; NNS = 323 ở 6,5 năm; dài hạn 16%, NNS = 303). GĐ IA: 40% vs 21%; GĐ IV: 22% vs 36%.',
    falsePositiveAndNotes:
      'Dương tính 24,2%; FPR 23,5% (tích lũy 33% qua 3 vòng), FDR 96,4%; biến chứng nặng 0,06%; overdiagnosis 13%–25% (~18%).',
  },
  {
    trial: 'NELSON (Hà Lan–Bỉ)',
    population: 'n = 15.789 (13.195 nam, 2.594 nữ) · 50–74t, cai ≤10 năm · 4 vòng LDCT đo thể tích (mm³) vs Không tầm soát',
    mortalityAndStage:
      'Giảm tử vong K phổi 10 năm: Nam 24% (RR 0,76; P = 0,01) · Nữ 33% (RR 0,67) · NNS = 130 qua 10 năm.',
    falsePositiveAndNotes:
      'Nhờ đo thể tích + nhóm "Indeterminate", FPR chỉ còn 1,2%! Nốt đặc mới 50–500 mm³: 44% tồn tại và 10% là ung thư (vs 3% nốt nền).',
  },
  {
    trial: 'MILD (Ý)',
    population: 'n = 4.099 · 49–75t, ≥20 PY · LDCT hàng năm/2 năm vs Không tầm soát',
    mortalityAndStage:
      'Giảm 39% tử vong K phổi 10 năm (HR 0,61 [0,39–0,95]); sau năm thứ 5 giảm 58% (HR 0,42 [0,22–0,79]).',
    falsePositiveAndNotes:
      'Liều tia tích lũy 10 năm thấp: 13,0 mSv (nữ) vs 9,3 mSv (nam); nguy cơ K do tia chỉ 0,05%.',
  },
  {
    trial: 'I-ELCAP (Quan sát)',
    population: 'n = 31.567 người nguy cơ cao · LDCT nền & hàng năm',
    mortalityAndStage:
      'Phát hiện 85% ở Giai đoạn I; sống còn 10 năm đạt 92% (88%–95%) nếu mổ trong 1–2 tháng (GĐ I không mổ: 100% tử vong trong 5 năm).',
    falsePositiveAndNotes: 'Tử vong phẫu thuật tại trung tâm chuyên sâu chỉ 0,5%.',
  },
];

export const LDCT_TECHNICAL_SPECS = [
  { label: 'Liều bức xạ chuẩn', value: 'CTDIvol ≤ 3 mGy · Liều hiệu dụng ≤ 3 mSv (BMI ≤30) hoặc ≤ 5 mSv (BMI >30) — TB ~1,5 mSv' },
  { label: 'Máy & lát cắt', value: '≥ 16 dãy đầu dò, quay ≤ 0,5 giây, bề dày lát ≤ 1,5 mm (≤ 1 mm nếu đo thể tích), ưu tiên chồng lát 50%' },
  { label: 'Kỹ thuật chụp', value: 'Một lần nín thở hít sâu tối đa (≤ 10 giây) · KHÔNG tiêm thuốc cản quang IV hay uống' },
  { label: 'Đo lường & Lung-RADS v2022', value: 'Đo đường kính trung bình trên cửa sổ nhu mô phổi · So phim cũ · Ghi nhận vôi hóa ĐMV (CAC 11,6%) · Lộ trình giáng bậc 4A (3 thg) → 3 (6 thg) → 2 (12 thg) hạ FPR vòng sau xuống 5,3%' },
];

export const WHO_HISTOLOGY_HIGHLIGHTS = [
  {
    title: 'Tiến trình LUAD (5 bước)',
    text: 'AAH (<5 mm, GGO, BRAF 23%/KRAS 18%) → AIS (≤30 mm, lepidic thuần, TisN0M0, DFS 5y ~100%, EGFR chủ yếu) → MIA (≤30 mm, xâm lấn ≤5 mm, T1a(mi), DFS ~100%) → Invasive Adenocarcinoma (>5 mm; MYC/TERT amp, TP53/CDKN2A, SMARCA4). CẤM chẩn đoán AIS/MIA/LCC trên mảnh sinh thiết nhỏ!',
  },
  {
    title: 'Phân độ & Biến thể LUAD',
    text: 'Nonmucinous phân kiểu hình từng bước 5–10%: Lepidic (tốt 70–90%) > Acinar/Papillary (TB) > Micropapillary/Solid/Cribriform (xấu nhất). Invasive Mucinous (IMA): đông đặc đa thùy giống viêm phổi, ít EGFR, giàu KRAS & ALK/NRG1, TTF-1 âm.',
  },
  {
    title: 'LUSC, ASC, Sarcomatoid & U hiếm',
    text: 'LUSC: LOH 3p → 9p/p16 → 17p/TP53 → CIS → xâm lấn (54% loạn sản độ cao tiến K phổi trong 2 năm). Adenosquamous (ASC): ≥10% mỗi thành phần. Sarcomatoid: giàu METex14 skipping (bắt buộc làm NGS!). WHO 2021 hiếm: NUT carcinoma (NUTM1) & Thoracic SMARCA4-deficient undifferentiated tumor (CD34+, SOX2+, SALL4+).',
  },
];

export const IHC_DIFFERENTIAL_ROWS: IhcDifferentialRow[] = [
  {
    histology: 'LUAD Không nhầy (Nonmucinous)',
    tone: 'sky',
    positiveMarkers: 'TTF-1+ (>70%, nhân), Napsin A+ (bào tương), CK7+',
    negativeMarkers: 'p40−, CK20−',
    differentialNotes:
      'Tổ hợp chuẩn vàng (tiết kiệm mô: chỉ làm TTF-1 + p40 trên mảnh nhỏ!). Phân biệt Mesothelioma: dương ≥2 (Calretinin, WT1, CK5/6) + âm (BerEP4, MOC31, CEA, TTF-1).',
  },
  {
    histology: 'LUAD Chế nhầy / Ruột (Mucinous / Enteric)',
    tone: 'sky',
    positiveMarkers: 'CK7+, khu trú CK20+, CDX2+, HNF4α+ (Enteric)',
    negativeMarkers: 'TTF-1 thường âm',
    differentialNotes: 'CK7+/CK20− giúp phân biệt với K Đại tràng di căn phổi (CK20+/CK7−).',
  },
  {
    histology: 'Squamous Cell Carcinoma (LUSC)',
    tone: 'amber',
    positiveMarkers: 'p40+ (đặc hiệu nhất), p63+, CK5/6+, 34βE12+',
    negativeMarkers: 'TTF-1− (CK7 có thể + tới 30%)',
    differentialNotes: 'Thể sừng hóa có cầu sừng/cầu nối gian bào; thể Lymphoepithelial liên quan EBV.',
  },
  {
    histology: 'U Thần kinh Nội tiết Phổi (TC/AC/LCNEC/SCLC)',
    tone: 'purple',
    positiveMarkers: 'CD56+, Synaptophysin+, Chromogranin A+ (TTF-1+ phổ biến ở SCLC/LCNEC — mất đặc hiệu phổi!)',
    negativeMarkers: 'p40− · KHÔNG dùng NSE (độ đặc hiệu kém)',
    differentialNotes:
      'TC: <2 nhân chia/2 mm², ko hoại tử, Ki-67 <2%. AC: 2–10 nhân chia, hoại tử ổ, Ki-67 <20%. LCNEC: >10 nhân chia, hoại tử rộng, tế bào đa giác lớn. SCLC: >10 (thường >50), nhân muối tiêu, khuôn đúc nhân.',
  },
];

export const PARANEOPLASTIC_ROWS: ParaneoplasticRow[] = [
  {
    syndrome: 'Tăng Canxi máu Ác tính (HCM)',
    tone: 'rose',
    frequencyHistology: '10%–25% K phổi tiến xa · Phổ biến nhất ở LUSC',
    mechanism: 'Tiết PTHrP (thể dịch) hoặc tiêu xương đa ổ',
    managementAlert:
      'Bù dịch tích cực + Bisphosphonate/Denosumab + trị u nền. PTHrP cao báo hiệu di căn xương & tiên lượng xấu.',
  },
  {
    syndrome: 'SIADH (Hạ Natri máu)',
    tone: 'amber',
    frequencyHistology: '11%–15% SCLC · Ít ở NSCLC (loại trừ Cisplatin/viêm phổi)',
    mechanism: 'Tiết lạc chỗ AVP/ADH (~2/3) HOẶC ANP (~1/3)',
    managementAlert:
      'CẢNH BÁO: Hạn chế dịch (giữ Na >128 mEq/L) hoặc Tolvaptan/Demeclocycline. Nếu do ANP, hạn chế dịch LÀM NẶNG thêm hạ Na → đo AVP & ANP nếu Na tụt sau 3–4 ngày!',
  },
  {
    syndrome: 'Hội chứng Cushing Lạc chỗ',
    tone: 'amber',
    frequencyHistology: '2%–5% lâm sàng SCLC (tăng cortisol ≤50%)',
    mechanism: 'Tiết ACTH lạc chỗ',
    managementAlert:
      'Khởi phát cấp: kiềm chuyển hóa hạ Kali máu, tăng HA, tăng đường huyết (hiếm mặt tròn/rạn da). Khó đáp ứng Metyrapone.',
  },
  {
    syndrome: 'Nhược cơ Lambert-Eaton (LEMS)',
    tone: 'purple',
    frequencyHistology: '~5% SCLC · Hiếm NSCLC',
    mechanism: 'Kháng thể IgG chống kênh Canxi P/Q tiền synap',
    managementAlert:
      'Yếu gốc chi dưới, mất phản xạ, khô miệng; CƠ LỰC TĂNG DẦN KHI GẮNG SỨC LẶP LẠI (ngược Myasthenia Gravis!). EMG 20 Hz tăng biên độ → 3,4-diaminopyridine, PLEX/IVIG.',
  },
  {
    syndrome: 'Khớp phì đại Phổi (HPOA) & Ngón dùi trống',
    tone: 'orange',
    frequencyHistology: 'Dùi trống 29% chung (35% NSCLC vs 4% SCLC) · HPOA hay gặp LUAD',
    mechanism: 'Viêm màng xương đầu xa xương dài',
    managementAlert: 'Đau khớp lớn đối xứng + X-quang phản ứng màng xương → Điều trị u nền / NSAIDs.',
  },
  {
    syndrome: 'Viêm não rìa / Thoái hóa tiểu não / Huyết học',
    tone: 'sky',
    frequencyHistology: 'Kháng thể neuron 25% SCLC (Anti-Hu, CRMP5, Anti-Yo) · Tăng BC 32%, TC 17%, VTE 3%',
    mechanism: 'Tự miễn dịch hoặc yếu tố tiền đông khối u (VTE hay gặp LUAD chế nhầy)',
    managementAlert:
      'Hội chứng cận u KHÔNG chống chỉ định điều trị triệt căn! LEMS có thể hồi phục, nhưng thoái hóa tiểu não/viêm não tủy hiếm khi hồi phục dù u khỏi.',
  },
];

export const CLINICAL_INVASION_RECURRENCE = [
  {
    title: 'Xâm lấn vùng ngực đặc thù',
    bullets: [
      'Khàn tiếng: Xâm lấn dây TK thanh quản quặt ngược trái (vòng dưới quai ĐMC). Nâng vòm hoành: Liệt dây TK hoành.',
      'Hội chứng Tĩnh mạch Chủ trên (SVCO, 0–4%): Phù mặt–cổ–chi trên, tuần hoàn bàng hệ.',
      'Hội chứng Đỉnh phổi / Pancoast (~3% NSCLC): Đau vai lan bờ trụ cánh tay–ngón 4–5 (đám rối C8–T1), tiêu xương sườn 1–3 + Hội chứng Horner cùng bên.',
    ],
  },
  {
    title: 'Di căn xa lúc chẩn đoán & Nguy cơ tái phát hậu phẫu',
    bullets: [
      'Tràn dịch màng phổi ác tính ~16%; di căn não cao gấp 1,6–2,4 lần ở EGFR+ (OR 1,99) và đạt ~30% ở ALK+ ngay lúc chẩn đoán. Thượng thận lưu ý 3–9% u tuyến lành tính ngẫu nhiên.',
      'Sau phẫu thuật R0 ± hóa trị: 50%–60% tái phát trong 5 năm (LACE: IB 45%, II 62%, III 76%), 83% có di căn xa (não 17–31%). Riêng EGFR+, 97% (31/32) tái phát là di căn xa (vs 72% WT, p=0,007). OS 5 năm sau tái phát chỉ 13% (mOS tái phát xa 10,8 vs tại chỗ 16,9 thg).',
    ],
  },
  {
    title: 'Khác biệt chủng tộc & Bằng chứng Bình đẳng Sinh học (IJMS 2025)',
    bullets: [
      'Đông Á / VN: EGFR cao (40–60% Đông Á; 32–39% VN), đặc biệt phụ nữ không hút thuốc; KRAS thấp hơn (~9–20% VN vs 30% Phương Tây).',
      'Gốc Âu: KRAS ~30% (G12C 13–15%) là #1; cao hơn STK11, KEAP1, BRAF, NF1, MET, TP53.',
      'Gốc Phi: Mắc sớm hơn, nhiều STK11/PTPRT/JAK2; LUSC nhiều HRD/PTEN del → NCCN v1.2026 thêm mốc ≥20 năm hút & bỏ giới hạn cai ≤15 năm. Khi đối chứng cùng giai đoạn và điều trị ngang nhau, sống còn BN gốc Phi & gốc Á NGANG BẰNG HOẶC TỐT HƠN gốc Âu!',
    ],
  },
];
