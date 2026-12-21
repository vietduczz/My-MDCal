import type { Tone } from '../types';

export const SIGNALING_OTHER_5_ROWS = [
  { axis: 'CDK4/6 – Cyclin D1 – Rb', tone: 'rose' as Tone, components: 'Cyclin D1–CDK4/6 phosphoryl hóa Rb → giải phóng E2F → chuyển pha G1→S. Mất RB1 (~2–5% mBC) hoặc tăng CCNE1/CDK2 gây kháng.', drugs: 'Palbociclib, Ribociclib, Abemaciclib (giữ Rb khử phosphoryl hóa, chặn phân bào tại G1).' },
  { axis: 'PI3K – AKT – mTOR (PAM)', tone: 'purple' as Tone, components: 'PIK3CA (~35–40% HR+/HER2−), AKT1 E17K (~5%), mất PTEN (~5–10%).', drugs: 'Inavolisib (ức chế + giáng hóa PI3Kα đột biến), Alpelisib, Capivasertib (pan-AKT), Everolimus (mTORC1), Gedatolisib (PI3K/mTOR kép).' },
  { axis: 'BRCA1/2 – HRD – PARP', tone: 'sky' as Tone, components: 'BRCA1/2 & PALB2 sửa đứt gãy sợi đôi (HRR); thiếu hụt gây HRD (>60% ở TNBC BRCA1+).', drugs: 'Olaparib, Talazoparib: ức chế PARP1/2 + bẫy PARP trên DNA → Tổng hợp gây chết (Synthetic Lethality).' },
  { axis: 'PD-1 / PD-L1 & Miễn dịch', tone: 'emerald' as Tone, components: 'TNBC giàu TILs & TMB nhất; đánh giá CPS ≥10 ở mTNBC (eTNBC KN-522 không cần CPS).', drugs: 'Pembrolizumab (anti-PD-1, 22C3 CPS ≥10), Atezolizumab (IC ≥1%). Hóa trị gây chết sinh miễn dịch hiệp đồng ICI.' },
  { axis: 'TROP-2 & ADC Thế hệ mới', tone: 'amber' as Tone, components: 'TROP-2 bộc lộ >85% TNBC & HR+; HER2-low/ultralow đủ nội hóa ADC.', drugs: 'T-DXd (DAR 8:1), Dato-DXd (DAR 4:1), Sacituzumab Govitecan (DAR 7,6:1) — payload DXd/SN-38 thấm qua màng tạo Hiệu ứng Bàng quan (Bystander Effect).' },
];

export const INTRINSIC_SUBTYPES_ROWS = [
  { subtype: 'Luminal A', tone: 'emerald' as Tone, ihc: 'ER(+), PR ≥ 20%, HER2(−), Ki-67 thấp (<14–20%), Grade 1–2', rate: '~40–50%', biology: 'Nhạy nội tiết cực cao, pCR hóa trị thấp (~5–10%); tiên lượng tốt nhất nhưng có thể tái phát muộn (>5–10 năm).' },
  { subtype: 'Luminal B (HER2−)', tone: 'sky' as Tone, ihc: 'ER(+), PR < 20%/(−) hoặc Ki-67 ≥ 20% hoặc Grade 3, HER2(−)', rate: '~15–20%', biology: 'Tăng sinh mạnh, đột biến TP53 (~30%)/PIK3CA; thường cần hóa trị / CDK4/6i nếu nguy cơ cao.' },
  { subtype: 'Luminal B (HER2+ / Triple-Positive)', tone: 'purple' as Tone, ihc: 'ER(+) và/hoặc PR(+), HER2(+) (IHC 3+ hoặc ISH+)', rate: '~10%', biology: 'Giao thoa kép ER–HER2 → cần đồng thời kháng HER2 + nội tiết (+ hóa trị nếu xâm nhập >0,5–1 cm).' },
  { subtype: 'HER2-Enriched (HR−/HER2+)', tone: 'purple' as Tone, ihc: 'ER(−), PR(−), HER2(+)', rate: '~10–15%', biology: 'Đạt pCR rất cao (~60–70%+) với TCHP; xu hướng di căn não cao (~30–50% ở gđ muộn).' },
  { subtype: 'Basal-like / TNBC', tone: 'rose' as Tone, ihc: 'ER(−), PR(−), HER2(−) (~75% TNBC là Basal-like CK5/6+, EGFR+)', rate: '~12–17%', biology: 'TP53 >80%, giàu BRCA1 (>70% ở BRCA1+); đỉnh tái phát sớm 1–3 năm, ưu thế phổi & não. 4 dưới nhóm FUSCC: IM (24%), LAR (23%), BLIS (39%), MES (14%).' },
  { subtype: 'Claudin-low & Normal-like', tone: 'slate' as Tone, ihc: 'Claudin-low: ER/PR/HER2(−), mất Claudin 3/4/7 & E-cadherin', rate: '~7–14% TNBC', biology: 'Claudin-low giàu EMT & tế bào gốc CD44+/CD24−; Normal-like phần lớn do mô vú lành lẫn mẫu.' },
];

export const MULTIGENE_ASSAYS_5 = [
  { assay: 'Oncotype DX (21 gen · RT-PCR)', tone: 'emerald' as Tone, role: 'Vừa Tiên lượng VỪA Tiên đoán Hóa trị (Cat 1 Ưu tiên pN0 & pN1 hậu mãn kinh)', evidence: 'TAILORx (pN0): >50t RS 0–25 bỏ HT; ≤50t RS ≤15 bỏ HT, 16–25 cân nhắc HT/OFS. RxPONDER (pN1 1–3 hạch, RS ≤25): Hậu mãn kinh bỏ HT; Tiền mãn kinh có lợi HT (+4,9% 5y iDFS). RS < 11 hạ xuống AJCC Stage IA!' },
  { assay: 'MammaPrint (70 gen · Microarray)', tone: 'emerald' as Tone, role: 'Tiên lượng tái phát xa (Cat 1 ở nguy cơ lâm sàng cao)', evidence: 'MINDACT (N=6.693, 8,7y): Nhóm LS cao / Gen thấp (N0–N1) bỏ HT giữ 8y DMFS 89,4% vs 92,0% (>50t chênh 0,2% → an toàn bỏ HT; ≤50t chênh 5%). Ultra-low risk: 20y BCSS >95%.' },
  { assay: 'Prosigna / PAM50 (50 gen)', tone: 'sky' as Tone, role: 'Tiên lượng tái phát xa 10 năm (ROR 0–100) + Intrinsic subtype', evidence: 'ABCSG-8 / TransATAC: Xếp tầng hậu mãn kinh pN0/pN1; bắt thêm Luminal B ẩn trong nhóm IHC Luminal A.' },
  { assay: 'EndoPredict / EPclin (12 gen + T/N)', tone: 'sky' as Tone, role: 'Tiên lượng tái phát sớm & muộn (năm 5–10)', evidence: 'ABCSG-6/8: EPclin low-risk có tái phát xa 10 năm <6%, hỗ trợ quyết định bỏ HT và kéo dài nội tiết sau 5 năm.' },
  { assay: 'Breast Cancer Index (BCI · H/I)', tone: 'purple' as Tone, role: 'DUY NHẤT tiên đoán lợi ích Nội tiết kéo dài năm 5–10 (NCCN Cat 2A)', evidence: 'MA.17 / IDEAL / Trans-aTTom: BCI (H/I)-High giảm 58–65% tái phát muộn khi dùng ET 10 năm; BCI (H/I)-Low ngưng an toàn ở năm 5!' },
];

export const BIOPSY_MODALITIES_5 = [
  { method: 'FNAC (Kim nhỏ 22–25G · C1–C5)', tone: 'slate' as Tone, pros: 'Nhanh, rẻ, ít xâm lấn.', cons: 'Âm giả 3–10%, KHÔNG phân biệt DCIS vs Xâm nhập. Vẫn là chuẩn tốt cho HẠCH NÁCH nghi ngờ (ĐH 98–100%).' },
  { method: 'CNB (Lõi kim lớn 14–16G · ≥4–6 lõi)', tone: 'emerald' as Tone, pros: 'Chuẩn vàng cho khối đặc trên siêu âm >5 mm; giữ cấu trúc mô & làm đủ IHC/ISH.', cons: 'Nâng bậc DCIS ~15–25%; âm giả 1–7%. Dùng kim đồng trục (coaxial) hạn chế seeding.' },
  { method: 'VAB (Hút chân không 7–11G · 1 lần đâm)', tone: 'emerald' as Tone, pros: 'Bắt buộc dưới Nhũ ảnh (Stereotactic/DBT) hoặc MRI; đồng thuận 100% ưu tiên dưới siêu âm cho tổn thương <5 mm & vi vôi hóa.', cons: 'Chi phí cao hơn, tụ máu nhiều hơn → băng ép kỹ.' },
  { method: 'EVAB / VAE (Mở rộng / Cắt trọn hút chân không)', tone: 'sky' as Tone, pros: 'Xử lý hiệu quả tổn thương B3 (u nhú, sẹo tỏa tia, ALH/LCIS chọn lọc); VAE cắt u lành triệu chứng <3 cm.', cons: 'KHÔNG thay phẫu thuật đối với ADH trên CNB (nâng bậc 15–30%) hay U Phyllodes!' },
  { method: 'Sinh thiết Phẫu thuật Mở (Excisional)', tone: 'amber' as Tone, pros: 'Chẩn đoán trọn vẹn 100% (bắt buộc ADH, Phyllodes ranh giới/ác).', cons: 'Sẹo, méo vú, có thể làm hỏng kế hoạch bảo tồn/SLNB nếu mổ chưa chẩn đoán trước.' },
];

export const SEEDING_EVIDENCE_5 = [
  { aspect: 'Dịch chuyển vi thể dọc đường kim', data: 'Hoorntje: 50% (11/22) đường kim 14G. Diaz (352 ca): súng 14G 37% vs VAB chỉ 23%.', practice: 'VAB hút áp lực âm 1 lần đâm giảm rõ dịch chuyển cơ học.' },
  { aspect: 'Khoảng thời gian chờ mổ (Diaz)', data: 'Tế bào u dọc đường kim giảm từ 42% (<15 ngày) → 31% (15–28 ngày) → 15% (>28 ngày, p=0,005)!', practice: 'Tế bào bật khỏi mô đệm gốc không sống độc lập được, tự chết dần theo thời gian.' },
  { aspect: 'Thể mô học & Kim đồng trục (Uematsu)', data: 'Nước rửa kim (+): IDC 69%, DCIS 74%, nhưng ILC chỉ 25% (p<0,001).', practice: 'Dùng kim dẫn đồng trục (coaxial) khi lấy nhiều lõi CNB.' },
  { aspect: 'Phát tán vào máu / Hạch cửa', data: 'Có thể dịch chuyển thụ động vào xoang dưới vỏ SLN nhưng KHÔNG tăng di căn hạch thực thụ hay giảm OS.', practice: 'Sinh thiết kim KHÔNG làm tăng nguy cơ di căn xa.' },
  { aspect: 'Tái phát lâm sàng & Vai trò Xạ trị', data: 'Thurfjell: 3 ca tái phát đường kim đều ở nhóm KHÔNG xạ trị (34% vs 3%). Knight (587 ca): tái phát tại chỗ 3,70% vs 3,96%.', practice: 'Cực kỳ hiếm (<0,1–0,4% khi có xạ bổ trợ). Chọn đường kim ngắn nhất nằm trong vạt da cắt bỏ hoặc trường xạ!' },
];

export const BIOMARKER_STANDARDS_6 = [
  { marker: 'ER & PR (IHC)', stage: 'Mọi DCIS & Xâm nhập (chẩn đoán & di căn)', cutoff: 'Dương tính ≥1% (≥10% lợi ích ET cao). ER Low-Positive (1–10%): báo cáo tách biệt, hành xử gần TNBC.' },
  { marker: 'HER2 (IHC ± ISH)', stage: 'Mọi xâm nhập (chẩn đoán, tồn dư & di căn)', cutoff: 'HER2+: IHC 3+ hoặc 2+/ISH+ (HER2/CEP17 ≥2,0 & copy ≥4,0). HER2-low: 1+ hoặc 2+/ISH−. HER2-ultralow: IHC 0+ (>0 đến ≤10%).' },
  { marker: 'Ki-67 (IHC hot spot)', stage: 'Cá thể hóa GĐ sớm ER+/HER2−', cutoff: 'Ngưỡng ≥20% hỗ trợ Luminal B, Cohort 2 monarchE & N0 NATALEE (FDA đã bỏ yêu cầu bắt buộc Ki-67 cho Abemaciclib).' },
  { marker: 'PD-L1 (22C3 pharmDx)', stage: 'mTNBC bước 1 (eTNBC KN-522 KHÔNG cần)', cutoff: 'CPS ≥ 10 → Pembrolizumab + SG (ASCENT-04) hoặc Pembro + Hóa trị (KN-355).' },
  { marker: 'gBRCA1/2 & gPALB2', stage: 'Máu/nước bọt (HER2− nguy cơ cao, TNBC mọi tuổi, nam giới)', cutoff: 'Mở chỉ định Olaparib bổ trợ (OlympiA), Olaparib/Talazoparib mBC (gPALB2 ORR 75% TBCRC-048!).' },
  { marker: 'PIK3CA / AKT1 / PTEN / ESR1', stage: 'mBC HR+/HER2− (ESR1 ưu tiên ctDNA khi kháng AI+CDK4/6i!)', cutoff: 'PIK3CA → Inavolisib/Alpelisib; PAM → Capivasertib; ESR1m → Elacestrant / Imlunestrant / Camizestrant (SERENA-6).' },
];

export const AJCC8_TNM_TABLE = [
  { code: 'Tis(DCIS) / Tis(Paget)', def: 'Ung thư tại chỗ (LCIS cổ điển đã BỊ XÓA hoàn toàn khỏi AJCC 8th!).' },
  { code: 'pT1mi / T1a / T1b / T1c', def: 'T1mi ≤1,0 mm · T1a >1–5 mm (làm tròn 1,1–1,9 mm → 2 mm!) · T1b >5–10 mm · T1c >10–20 mm. Chỉ đo ổ xâm nhập lớn nhất (không cộng dồn).' },
  { code: 'T2 / T3 / T4a–d', def: 'T2 >20–50 mm · T3 >50 mm · T4a thành ngực (không tính cơ ngực) · T4b loét da/nốt vệ tinh/phù <1/3 · T4c (4a+4b) · T4d Thể viêm IBC (lâm sàng ≥1/3 vú, <6 tháng).' },
  { code: 'pN0(i+) / pN1mi / pN1a', def: 'pN0(i+): ITC ≤0,2 mm hoặc ≤200 TB (vẫn thuộc N0, nhưng sau NAC không đạt pCR!) · pN1mi: >0,2–2,0 mm · pN1a: 1–3 hạch nách (≥1 hạch >2 mm).' },
  { code: 'pN2 / pN3a–c', def: 'pN2a: 4–9 hạch nách · pN2b: hạch vú trong đại thể khi nách âm · pN3a: ≥10 hạch nách hoặc đỉnh nách Level III · pN3b: IMN + nách (+) · pN3c: thượng đòn đồng bên.' },
  { code: 'pCR Chuẩn (ypT0/Tis ypN0)', def: 'Không còn tế bào xâm nhập trong vú (cho phép ypTis) VÀ sạch hoàn toàn hạch nách kể cả ITC (còn ypN0(i+) hoặc LVI có TB u = KHÔNG đạt pCR!).' },
];
