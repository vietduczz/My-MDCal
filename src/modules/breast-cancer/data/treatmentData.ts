import type { Tone } from '../types';

export const STAGE0_DCIS_LCIS_ROWS = [
  {
    entity: 'DCIS (Tis N0 M0)',
    tone: 'emerald' as Tone,
    surgeryNodes: 'BCS đạt diện cắt tối ưu ≥ 2 mm (đoạn nhũ nếu lan tỏa/chống chỉ định RT). KHÔNG SLNB thường quy sau BCS! Chỉ SLNB nếu đoạn nhũ hoặc nghi xâm nhập.',
    radiotherapy: 'WBI 40–42,5 Gy/15–16 fx hoặc APBI (ASTRO 2024: G1–2 ≤2,5 cm tầm soát, cắt ≥3 mm) giảm ~50% tái phát. Cân nhắc bỏ RT ở nguy cơ rất thấp (>50–60t, G1–2, ≤2–2,5 cm, ER+).',
    endocrine: 'Nếu ER(+): Tamoxifen 20 mg × 5 năm (NSABP B-24) hoặc AI hậu mãn kinh (NSABP B-35/IBIS-II) HOẶC BabyTam 5 mg × 3 năm (TAM-01 giảm 42% ở 10 năm!).',
  },
  {
    entity: 'Classic LCIS vs Pleomorphic/Florid LCIS',
    tone: 'sky' as Tone,
    surgeryNodes: 'Classic LCIS: yếu tố nguy cơ 2 bên → không cần cắt diện cắt âm tính, không SLNB. Pleomorphic / Florid LCIS: cắt rộng âm tính ≥ 2 mm như DCIS!',
    radiotherapy: 'Classic LCIS: không xạ trị. Pleomorphic LCIS: hội chẩn MDT (dữ liệu RT hạn chế).',
    endocrine: 'Tư vấn hóa dự phòng 5 năm (Tamoxifen / BabyTam 5 mg / Raloxifene / AI hậu mãn kinh) giảm nguy cơ xâm nhập cả 2 vú.',
  },
];

export const SURGERY_ONCOPLASTY_ROWS = [
  {
    group: 'Oncoplasty (Clough KB 2010)',
    tone: 'emerald' as Tone,
    tech: 'Level 1 (<20% thể tích): sắp xếp nhu mô, Crescent/Doughnut. Level 2 (20–50% — Volume Displacement): Round-block, B/J/L/V/T ngược. Thay thế mô (>50%): vạt LICAP, AICAP, TDAP, LD.',
    vnPractice: 'BV K (>4.000 ca/năm) & BVUB TPHCM (>5.000 ca/năm): thẩm mỹ tốt–rất tốt 82–97%, theo dõi 45m đạt OS 98,3%, DFS 95,3%. Margin xâm nhập chuẩn: "No ink on tumor"!',
  },
  {
    group: 'Đoạn nhũ Tiết kiệm Da (SSM) & Bảo tồn Núm vú (NSM)',
    tone: 'sky' as Tone,
    tech: 'SSM (Carlson I–IV) bỏ phức hợp quầng-núm. NSM (Colwell: IMF/quanh quầng/tỏa tia) an toàn khi u cách núm ≥1–2 cm, không Paget/tiết dịch máu, sinh thiết nền núm âm tính.',
    vnPractice: 'HER2+ tại BVUB TPHCM đạt pCR 71% với TCHP giúp tăng tỷ lệ bảo tồn da/núm. Huỳnh quang ICG đánh giá tưới máu vạt da phòng hoại tử.',
  },
  {
    group: 'Tái tạo Túi độn (DTI / 2 Thì)',
    tone: 'purple' as Tone,
    tech: 'Prepectoral bọc ADM/lưới (TiLOOP/Prolene) loại bỏ biến dạng động (animation deformity; lưu ý Red Breast Syndrome vô trùng với ADM). Submuscular Dual-plane khi vạt mỏng/PMRT. Túi B-Lite nhẹ hơn 30%.',
    vnPractice: 'BV K: DTI + nâng ngực đối bên thẩm mỹ tốt–rất tốt 80%, biến chứng ~10%. Đài Loan >90% đặt túi 1 thì <2 giờ.',
  },
  {
    group: 'Vạt Tự thân, Nội soi/Robot & Going Flat',
    tone: 'amber' as Tone,
    tech: 'DIEP là chuẩn vàng toàn cầu (bảo tồn cơ thẳng bụng, ít thoát vị hơn TRAM). Vạt lưng rộng (LD ± túi) phổ biến nhất VN (BVUB ~450 ca/năm). Robot da Vinci SP/Xi RNSM giấu sẹo nách.',
    vnPractice: 'Ghép mỡ tự thân (Fat Grafting) an toàn ung thư học. "Going Flat" (đóng phẳng thẩm mỹ) được tôn trọng khi BN từ chối tái tạo.',
  },
];

export const AXILLA_DEESCALATION_ROWS = [
  { trial: 'SOUND & INSEMA (2023–2025)', tone: 'emerald' as Tone, criteria: 'Hậu mãn kinh >50t, cT1 (≤2 cm), siêu âm nách (−), HR+/HER2−, G1–2, BCS + WBI + ET (khi hạch không đổi chỉ định HT/CDK4/6i)', outcome: 'SOUND 5y DDFS 97,7% vs 98,0% (tái phát nách 0,4%). INSEMA (NEJM 2025) 5y iDFS 91,9% vs 91,7% → NCCN v2.2026 cho phép BỎ HOÀN TOÀN SLNB!' },
  { trial: 'ACOSOG Z0011 & IBCSG 23-01', tone: 'emerald' as Tone, criteria: 'Z0011: cT1–2 cN0, BCS+WBI, 1–2 SLN (+). IBCSG 23-01: pN1mi (≤2 mm) cả BCS & Đoạn nhũ', outcome: '10y OS Z0011 86,3% vs 83,6%; tái phát nách <1,5% → KHÔNG nạo hạch nách (ALND) khi 1–2 SLN(+) hoặc vi di căn/ITC!' },
  { trial: 'EORTC AMAROS & SENOMAC (2024)', tone: 'sky' as Tone, criteria: 'cT1–3 cN0, 1–2 SLN đại di căn (gồm cả đoạn nhũ & phá vỏ nhẹ trong SENOMAC)', outcome: 'Xạ trị hạch nách thay ALND: 10y tái phát nách 1,82% vs 0,93%, giảm phù bạch huyết gần một nửa (11,9% vs 24,5%)!' },
  { trial: 'TAD Sau NAC (Z1071 / SENTINA / Caudle)', tone: 'purple' as Tone, criteria: 'cN1 sinh thiết (+) được gắn clip trước NAC → chuyển ycN0 sau NAC', outcome: 'SLNB đơn thuần FNR 12,6–21% (quá cao!) → TAD (SLNB kép + lấy hạch gắn clip + ≥3 hạch) kéo FNR xuống chỉ còn 1,4%–2,0%!' },
];

export const RADIOTHERAPY_7_ROWS = [
  { regimen: 'WBI Giảm phân liều Trung bình (Chuẩn vàng)', tone: 'emerald' as Tone, dose: '40 Gy / 15 fx (UK) hoặc 42,56 Gy / 16 fx (Canada) trong 3 tuần (± Boost 10–16 Gy / SIB)', evidence: 'START A/B & OCOG 10y: kiểm soát tại chỗ ngang 50 Gy/25 fx (~3–6%), ít độc da, ít co rút/xơ vú hơn.' },
  { regimen: 'Ultra-Hypofractionation (FAST-Forward)', tone: 'emerald' as Tone, dose: '26 Gy / 5 fx trong 1 tuần (5,2 Gy/fx) · Phổi V8Gy ≤15%, Tim V7Gy ≤5%, V1,5Gy ≤30%, Dmax ≤110%', evidence: 'Lancet 2020 & ESTRO 2025 10y: 5y IBTR 1,4% vs 2,1% (40 Gy). CHỈ chọn 26 Gy (nhánh 27 Gy gây xơ cứng vú cao hơn!). Không áp dụng khi xạ hạch vùng.' },
  { regimen: 'APBI — Xạ Bán phần Vú (ASTRO 2024)', tone: 'sky' as Tone, dose: 'Florence IMRT/VMAT: 30 Gy / 5 fx cách nhật (2 tuần) hoặc IMPORT LOW 40 Gy/15 fx (tránh 38,5 Gy/10 fx BID)', evidence: 'ASTRO 2024 mở rộng: tuổi ≥40, pT1–2 ≤3 cm (hoặc DCIS G1–2 ≤2,5 cm cắt ≥3 mm), ER+, pN0, LVI−, không BRCA. Florence 10y IBTR 3,7% vs 2,5%, thẩm mỹ vượt trội!' },
  { regimen: 'Bỏ Xạ trị ở Cao tuổi Nguy cơ thấp', tone: 'sky' as Tone, dose: 'Miễn WBI nếu dùng đủ ET ≥5 năm (hoặc chọn APBI đơn thuần theo EUROPA)', evidence: 'PRIME II 10y (≥65t, ≤3 cm, ER+, pN0): IBTR 9,5% vs 0,9% nhưng OS giống hệt (80,8% vs 80,7%). EUROPA (≥70t): APBI đơn giữ QoL tốt hơn ET đơn ở 24m.' },
  { regimen: 'PMRT & Xạ Hạch Vùng (RNI + IMN)', tone: 'amber' as Tone, dose: '50 Gy/25 fx hoặc 40–42,5 Gy/15–16 fx (thành ngực, thượng đòn, đỉnh nách & IMN)', evidence: 'Bắt buộc pN ≥4 (N2–3), pT3N1, T4, R+; khuyến cáo mạnh pN1 có yếu tố nguy cơ (MA.20 & EORTC 22922 giảm tử vong UTV).' },
  { regimen: 'Xuống thang Sau NAC (NSABP B-51)', tone: 'purple' as Tone, dose: 'cT1–3 cN1 chuyển ypN0 sau NAC → BỎ RNI & BỎ PMRT thành ngực!', evidence: 'NEJM 2025 (N=1.641): 5y IBCRFI 91,8% (Bỏ) vs 92,7% (Có), HR 0,88 (p=0,51). CẢNH BÁO: cN2–3 ban đầu vẫn BẮT BUỘC giữ PMRT/RNI dù ypN0!' },
  { regimen: 'Tái Xạ trị Bảo tồn Lần 2 (RTOG 1014)', tone: 'orange' as Tone, dose: '45 Gy / 30 fx tăng tốc (1,5 Gy × 2 lần/ngày × 15 ngày) hoặc HDR Brachytherapy 22–36 Gy', evidence: 'Tái phát đơn ổ ≤3 cm cắt rộng âm tính muốn bảo tồn lần 2: kiểm soát tại chỗ ~95%, độc tính G3 <7%.' },
];

export const EARLY_SYSTEMIC_SUMMARY_3 = [
  {
    subtype: 'HR(+) / HER2(−)',
    tone: 'emerald' as Tone,
    lowRisk: 'Mổ trước → ET (AI hậu mãn kinh hoặc Tam ± OFS tiền mãn kinh 5–10y; dùng BCI quyết định năm 5–10). Hóa trị (TC×4 USOR 9735 > AC×4) khi RS ≥26 hoặc nguy cơ gen/hạch cao.',
    highRiskNac: 'NAC (ddAC-T / TC) khi cần downstage u lớn/N+, hoặc NET với AI 4–6 tháng ở hậu mãn kinh ER mạnh muốn bảo tồn.',
    adjuvantEscalation: 'Abemaciclib 150 mg BID × 2y (monarchE: 7y OS HR 0,842) HOẶC Ribociclib 400 mg × 3y (NATALEE: phủ cả N0 nguy cơ cao, 5y iDFS HR 0,716) · Olaparib 1y nếu gBRCA+ & ≥4 ALNs / CPS+EG ≥3 (CẤM dùng đồng thời CDK4/6i!) · Zoledronic acid 4 mg q6m × 3y hậu mãn kinh giảm 18% tử vong UTV.',
  },
  {
    subtype: 'HER2(+)',
    tone: 'purple' as Tone,
    lowRisk: 'pT1a (<0,5 cm) pN0: không hệ thống thường quy. pT1b–c (>0,5–2 cm) pN0: Mổ → APT (Paclitaxel hàng tuần × 12 + Trastuzumab 1y — 10y iDFS 91,3%, OS 94,3%).',
    highRiskNac: 'BẮT BUỘC NAC cho cT ≥2 cm hoặc cN+: TCHP × 6 (TRAIN-2: pCR 68% không anthracycline, ít suy tim/bạch cầu cấp) hoặc ddAC → THP.',
    adjuvantEscalation: 'Đạt pCR (ypT0/Tis ypN0): Trastuzumab ± Pertuzumab (Phesgo SC) đủ 1 năm (18 ck; APHINITY +P rõ ở N+). Non-pCR (14 ck): 🟣 T-DXd × 14 (DESTINY-Breast05 Cat 1 Preferred mới cho nguy cơ cao!) hoặc T-DM1 × 14 (KATHERINE 7y OS 89,1% vs 84,4%).',
  },
  {
    subtype: 'Bộ ba Âm tính (TNBC)',
    tone: 'rose' as Tone,
    lowRisk: 'pT1a pN0: không hóa trị. pT1b–c pN0: cân nhắc TC / ddAC-T (± Carboplatin).',
    highRiskNac: 'CHUẨN VÀNG TUYỆT ĐỐI cho cT2 (>2 cm) hoặc cN+: KEYNOTE-522 (Pembro 200 mg Q3W + Carbo/Paclitaxel × 12w → Pembro + AC/EC × 4 ck → Mổ).',
    adjuvantEscalation: 'Đã theo KN-522: Tiếp Pembro × 9 ck (27w) BẤT KỂ đạt pCR hay không (5y OS 86,6% vs 81,7%, HR 0,66, độc lập PD-L1!) + Olaparib nếu non-pCR có gBRCA+. Chưa theo KN-522 & non-pCR: Capecitabine 6–8 ck (CREATE-X 5y OS 78,8% vs 70,3%) hoặc Olaparib 1y (OlympiA).',
  },
];

export const MBC_SUBTYPE_MATRIX = [
  {
    subtype: 'HR(+) / HER2(−) Di căn',
    tone: 'emerald' as Tone,
    firstLine: 'AI/Ful + Ribociclib (MONALEESA-2 mOS 63,9m) hoặc Abemaciclib (MONARCH 3 mOS 66,8m). Kháng ET sớm (≤12m) + PIK3CAm: 🟣 Inavolisib + Palbo + Ful (INAVO120 Cat 1: mOS 34 vs 27m). Phát hiện ESR1m trên ctDNA trước CT: 🟣 Camizestrant + CDK4/6i (SERENA-6: mPFS 16 vs 9,2m)!',
    secondLine: 'Dẫn hướng NGS/ctDNA: PIK3CA/AKT1/PTEN → Capivasertib + Ful (CAPItello-291 mPFS 7,3 vs 3,1m; ít tăng đường huyết hơn Alpelisib) · PIK3CA WT → Gedatolisib + Palbo + Ful (VIKTORIA-1) · ESR1m → Elacestrant hoặc Imlunestrant ± Abema (EMBER-3 Cat 1: 9,4m bất kể ESR1) · gBRCA/PALB2 → Olaparib/Talazoparib · HER2-low/ultralow: T-DXd (DB-06 mPFS 13,2 vs 8,1m).',
    thirdLine: 'Dato-DXd (TROPION-Breast01: 6,9 vs 4,9m), Sacituzumab Govitecan (TROPiCS-02: mOS 14,4 vs 11,2m), Everolimus + ET, Hóa chất đơn chất (tránh nối tiếp 2 ADC cùng payload DXd khi còn cơ chế khác!).',
  },
  {
    subtype: 'HER2(+) Di căn',
    tone: 'purple' as Tone,
    firstLine: '🟣 Đột phá NCCN v2.2026: T-DXd + Pertuzumab (DESTINY-Breast09: mPFS 40,7 vs 26,9m, HR ~0,56) HOẶC THP → Duy trì HP (CLEOPATRA mOS 57,1m). Nếu HR+/HER2+: bổ sung Palbociclib + ET duy trì (PATINA: mPFS 44,3 vs 29,1m)!',
    secondLine: 'T-DXd đơn trị (DESTINY-Breast03: mPFS 28,8–29 vs 6,8–7,2m, mOS 52,6 vs 42,7m). Nếu DI CĂN NÃO HOẠT ĐỘNG ưu tiên hàng đầu: Tucatinib + Trastuzumab + Capecitabine (HER2CLIMB: CNS-OS 21,6 vs 12,5m)!',
    thirdLine: 'T-DM1, Tucatinib+T+Cape, Pyrotinib+Cape (PHOEBE), Margetuximab+Chemo, Lapatinib.',
  },
  {
    subtype: 'TNBC Di căn',
    tone: 'rose' as Tone,
    firstLine: 'PD-L1 CPS ≥ 10: 🟣 Sacituzumab Govitecan + Pembrolizumab (ASCENT-04 Cat 1 mới: mPFS 11,2 vs 7,8m, HR 0,65) hoặc Pembro + Hóa trị (KN-355 mOS 23 vs 16,1m). PD-L1 CPS < 10: 🟣 Dato-DXd (TROPION-Breast02: mOS 23,7 vs 18,7m) hoặc SG (ASCENT-03: mPFS 9,7 vs 6,9m). gBRCA+: Olaparib / Talazoparib.',
    secondLine: 'Sacituzumab Govitecan (ASCENT: mOS 12,1 vs 6,7m) nếu chưa dùng 1L · T-DXd (DB-04: mOS 18,2 vs 8,3m) nếu HER2-low · Hóa trị đơn/kép (Eribulin, Carbo/Gem, Capecitabine).',
    thirdLine: 'Thử nghiệm mới: ADC hai đích EGFR×HER3 (Iza-bren), Sac-TMT, kháng thể kép PD-1/VEGF (Ivonescimab, Pumitamig).',
  },
];

export const MBC_LOCAL_SPECIAL_CARDS = [
  {
    title: 'Di căn Não (3y OS: HER2+ 48% · HR+ 25% · TNBC 8%)',
    tone: 'purple' as Tone,
    text: 'Ưu tiên SRS/SRT cho ≤4 ổ (hoặc 5–10 ổ <3 cm ít phù não). Nếu bắt buộc WBRT → HA-WBRT (né hồi hải mã) + Memantine. Toàn thân thấm não tốt: Tucatinib+T+Cape (HER2CLIMB) / T-DXd. 🔴 CẢNH BÁO: Nguy cơ hoại tử não do xạ (radionecrosis) tăng khi dùng đồng thời/sát SRS với T-DM1 / T-DXd → hội chẩn giãn cách kỹ!',
  },
  {
    title: 'Oligometastases (SABR-COMET vs NRG-BR002)',
    tone: 'amber' as Tone,
    text: 'SABR-COMET đa u dương tính (5y OS 42,3% vs 17,7%) NHƯNG thử nghiệm riêng UTV NRG-BR002 HOÀN TOÀN ÂM TÍNH! → KHÔNG SBRT đại trà de novo oligometastatic UTV; chỉ chọn lọc MDT cho oligoprogression / oligopersistence (HR+ hoặc HER2+, tránh đại trà ở TNBC).',
  },
  {
    title: 'Phẫu thuật U Nguyên phát de novo GĐ IV',
    tone: 'rose' as Tone,
    text: 'Cả 3 RCT hiện đại (EA2108: 3y OS 67,9% vs 68,4%; Tata Mumbai: mOS 19,2 vs 20,5m; JCOG1017: 75 vs 74m) đều ÂM TÍNH về OS → KHÔNG mổ/xạ u nguyên phát thường quy để kéo dài OS; chỉ can thiệp vệ sinh/giảm triệu chứng (loét, chảy máu, nhiễm trùng).',
  },
];
