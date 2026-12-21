import type { ScreeningProfileId, Tone } from '../types';

export const SCREENING_PROFILE_OPTIONS: { id: ScreeningProfileId; label: string }[] = [
  { id: 'average', label: 'Nguy cơ Trung bình (Không tiền sử đặc biệt)' },
  { id: 'brca1', label: 'Đột biến BRCA1 (UTV 55–72%, Buồng trứng 39–58%)' },
  { id: 'brca2', label: 'Đột biến BRCA2 (UTV 45–69%, Nam 6–8%, PSA 40t)' },
  { id: 'palb2', label: 'Đột biến PALB2 (UTV 33–58%)' },
  { id: 'tp53', label: 'Đột biến TP53 / Li-Fraumeni (TRÁNH xạ trị!)' },
  { id: 'pten_cdh1_stk11', label: 'Đột biến PTEN / CDH1 / STK11' },
  { id: 'atm_chek2', label: 'Thâm nhập Trung bình: ATM / CHEK2 / BARD1 / RAD51C-D' },
  { id: 'lifetime_20', label: 'Nguy cơ suốt đời ≥ 20% (IBIS / CanRisk / BRCAPRO)' },
  { id: 'chest_rt_10_30', label: 'Tiền sử Xạ trị thành ngực tuổi 10–30 (Hodgkin...)' },
  { id: 'lcis_adh_alh', label: 'Tiền sử LCIS / ADH / ALH' },
  { id: 'dense_c_d', label: 'Mô vú dày BI-RADS C–D (Nguy cơ chung < 20%)' },
  { id: 'trans_amab', label: 'Phụ nữ Chuyển giới (AMAB) dùng hormone ≥ 5 năm' },
];

export const BREAST_EPI_CARDS = [
  {
    region: 'Toàn cầu (GLOBOCAN 2022)',
    tone: 'sky' as Tone,
    headline: '~2,3 triệu ca mới/năm (23,8% nữ) · ~670.000 tử vong',
    detail: 'Đứng #1 về cả mắc mới và tử vong ung thư ở nữ tại đa số quốc gia; dự báo vượt 3 triệu ca/năm vào năm 2040.',
  },
  {
    region: 'Hoa Kỳ (ACS 2024 / 2026)',
    tone: 'purple' as Tone,
    headline: '~310.720–316.950 xâm nhập + ~59.080 DCIS · 5y OS 91%',
    detail: 'Tử vong giảm ~42–44% từ 1989. 5y OS: Tại chỗ 99%, Tại vùng 86–87%, Di căn xa 31–32%. Nam giới ~2.790–2.800 ca/năm.',
  },
  {
    region: '🇻🇳 Việt Nam (GLOBOCAN 2022 / BV K)',
    tone: 'rose' as Tone,
    headline: '~24.563 ca mới (#1 nữ: 28,9%; 13,6% 2 giới) · ~10.008 tử vong',
    detail: 'Tỷ lệ tử vong/mắc mới ~40% (vs ~15% Mỹ). Đỉnh tuổi mắc sớm hơn phương Tây (45–54t, ~45–50% <50t/tiền mãn kinh). BVUB TPHCM 2025 mổ >5.000 ca/năm.',
  },
  {
    region: 'Giải phẫu TDLU & 3 Chặng Hạch Nách',
    tone: 'emerald' as Tone,
    headline: 'Khởi phát từ TDLU (Luminal ER/GATA3 + Myoepithelial p63/SMA)',
    detail: 'Dựa bờ cơ ngực bé: Chặng I (ngoài), Chặng II (sau + hạch gian cơ ngực Rotter), Chặng III (trong/đỉnh nách). Hạch vú trong IMN dẫn ~20–25% (KLS I–III); hạch thượng đòn = cN3c.',
  },
];

export const BREAST_RISK_FACTOR_ROWS = [
  { group: 'Giới nữ & Tuổi cao', tone: 'rose' as Tone, rr: 'Nữ:Nam ≈ 100:1 · Đỉnh VN 45–54t (Âu-Mỹ 65–74t)', mechanism: 'Tích lũy tổn thương DNA soma và phơi nhiễm nội tiết kéo dài.' },
  { group: 'Mật độ tuyến vú dày (BI-RADS C–D)', tone: 'rose' as Tone, rr: 'RR 2,0–4,6 lần (C–D vs A) · Độ nhạy MMG tụt 30–48% (D)', mechanism: 'Mô đệm sợi–biểu mô giàu IGF-1 và hiệu ứng che lấp tổn thương.' },
  { group: 'Yếu tố sinh sản', tone: 'amber' as Tone, rr: 'RR 1,2–2,0 lần (có kinh <12t, mãn kinh >55t, sinh con đầu >30–35t)', mechanism: 'Kéo dài cửa sổ phơi nhiễm estrogen–progesterone trước khi tuyến vú biệt hóa hoàn toàn.' },
  { group: 'Xạ trị thành ngực tuổi 10–30', tone: 'rose' as Tone, rr: 'RR >5–10 lần · Nguy cơ tích lũy 13–20% sau 25–30 năm', mechanism: 'Tổn thương DNA trực tiếp trên mô vú trẻ đang tăng sinh nhạy bức xạ.' },
  { group: 'Tổn thương mô học nguy cơ cao', tone: 'rose' as Tone, rr: 'ADH/ALH: RR 4–5x (8–11x nếu có GĐ) · LCIS: RR 8–10x hai bên', mechanism: 'Chỉ dấu tăng sinh dòng tế bào tuyến vú toàn bộ hai bên.' },
  { group: 'Béo phì sau mãn kinh (BMI ≥30)', tone: 'orange' as Tone, rr: 'RR 1,2–2,0 lần (UTV HR+ sau mãn kinh)', mechanism: 'Tăng Aromatase mô mỡ chuyển Androgen → Estrogen; kháng insulin & viêm mạn.' },
  { group: 'Nội tiết mãn kinh phối hợp (E+P ≥3–5y)', tone: 'orange' as Tone, rr: 'RR 1,24–1,5+ lần (WHI tăng UTV xâm nhập & tử vong)', mechanism: 'Progestin tổng hợp hoạt hóa trục PR/RANKL (Estrogen đơn thuần sau cắt TC không làm tăng ở WHI dài hạn).' },
  { group: 'Rượu bia, Ít vận động, Cho con bú', tone: 'amber' as Tone, rr: 'Rượu +7–10% mỗi 10g/ngày · Vận động giảm 10–25% · Cho bú giảm 4,3% mỗi 12 tháng', mechanism: 'Rượu tăng estrogen lưu hành & acetaldehyde gây hại DNA.' },
];

export const GENETIC_PENETRANCE_ROWS = [
  { tier: 'Cao', tone: 'rose' as Tone, gene: 'BRCA1', breastRisk: '55–72% (hay TNBC, G3)', otherCancers: 'Buồng trứng 39–58%, tụy ~5%, TLT', management: 'MRI từ 25t, MMG từ 30t, thảo luận RRM (giảm 90–95%), RRSO 35–40t.' },
  { tier: 'Cao', tone: 'rose' as Tone, gene: 'BRCA2', breastRisk: '45–69% (nhiều ER+, nam 6–8%)', otherCancers: 'Buồng trứng 13–29%, tụy 5–10%, TLT (PSA 40t), hắc tố', management: 'MRI 25t, MMG 30t, RRM, RRSO 40–45t; nam khám từ 35t & cân nhắc MMG 50t.' },
  { tier: 'Cao', tone: 'rose' as Tone, gene: 'PALB2', breastRisk: '33–58% (ER+ & TNBC)', otherCancers: 'Buồng trứng 3–5%, tụy 2–3%, nam ~1%', management: 'MMG & MRI từ 30t; RRM; cân nhắc RRSO 45–50t; MRI/EUS tụy nếu có GĐ.' },
  { tier: 'Cao', tone: 'rose' as Tone, gene: 'TP53 (Li-Fraumeni)', breastRisk: '~50–85% (<35t, hay HER2+)', otherCancers: 'Sarcoma, não, vỏ thượng thận, bạch cầu', management: 'MRI từ 20t + MRI toàn thân; TRÁNH XẠ TRỊ & hạn chế MMG; ưu tiên đoạn nhũ.' },
  { tier: 'Cao', tone: 'purple' as Tone, gene: 'PTEN / CDH1 / STK11', breastRisk: '40–60% (PTEN/CDH1) · 32–54% (STK11)', otherCancers: 'CDH1: K dạ dày lan tỏa (nội soi 18t); PTEN: giáp/NMTC/thận', management: 'MMG ± MRI từ 30t (CDH1/STK11) hoặc 30–35t (PTEN); RRM từng ca.' },
  { tier: 'Trung bình', tone: 'amber' as Tone, gene: 'ATM / CHEK2', breastRisk: '20–40% (chủ yếu ER+/HER2−)', otherCancers: 'ATM: tụy, TLT · CHEK2: ĐTT, TLT, thận', management: 'MMG từ 40t, cân nhắc MRI từ 30–35t; không RRM thường quy.' },
  { tier: 'Trung bình', tone: 'amber' as Tone, gene: 'BARD1 / RAD51C-D / NF1 / BRIP1', breastRisk: '20–40% (TNBC); BRIP1 chủ yếu BT', otherCancers: 'RAD51C/D: BT 5–13% · BRIP1: BT 5–15%', management: 'MMG ± MRI từ 40t (NF1: 30–50t); RRSO 45–50t cho RAD51C/D & BRIP1.' },
];

export const RISK_MODELS_AND_CHEMOPREV = {
  models: [
    'Gail (BCRAT): Dự báo 5 năm & suốt đời (ngưỡng ≥1,67% / USPSTF ≥3% trong 5 năm để hóa dự phòng). Không tính thân nhân bậc 2, tuổi mắc hay BRCA.',
    'Tyrer-Cuzick (IBIS v8): Toàn diện nhất cho chỉ định MRI bổ sung (≥20% suốt đời) — gồm phả hệ bậc 1–3, BMI, mật độ vú BI-RADS, ADH/LCIS, BRCA.',
    'BRCAPRO & CanRisk (BOADICEA v6): Tính xác suất BRCA/PALB2/CHEK2/ATM + điểm đa gen PRS (NCCN mốc ≥5% BRCA1/2).',
    'BCSC v3.0: Tích hợp mật độ vú BI-RADS + sinh thiết lành tính + BMI + tiền sử GĐ bậc 1–2, hiệu chuẩn dân số xuất sắc.',
  ],
  chemoprev: [
    'Tamoxifen 20 mg × 5 năm (NSABP P-1 giảm 49% xâm nhập, 69% ER+; IBIS-I kéo dài 16–20 năm HR 0,71). Chú ý VTE & UT nội mạc ở ≥50t.',
    'BabyTam — Tamoxifen 5 mg/ngày × 3 năm (TAM-01, ADH/LCIS/DCIS sau mổ): Giảm 52% ở 5 năm & 42% ở 10 năm (HR 0,58), độc tính ngang giả dược!',
    'Raloxifene 60 mg × 5 năm (hậu mãn kinh — STAR): Giữ ~76% hiệu lực Tamoxifen nhưng giảm UT nội mạc −45% & VTE −25%.',
    'AI hậu mãn kinh × 5 năm: Exemestane 25 mg (MAP.3 giảm 65%, HR 0,35) · Anastrozole 1 mg (IBIS-II giảm 49% tại 12 năm, HR 0,51; theo dõi loãng xương).',
  ],
};

export const SCREENING_MODALITIES_6 = [
  { modality: 'Nhũ ảnh 2D (FFDM)', tone: 'emerald' as Tone, sensSpec: 'Nhạy 70–85% (vú D chỉ 30–48%) · ĐH 90–95%', pros: 'Chuẩn vàng duy nhất có RCT giảm tử vong; bắt vi vôi hóa xuất sắc (CC & MLO).', cons: 'Chồng ảnh ở vú dày BI-RADS C–D.' },
  { modality: 'Nhũ ảnh 3D (DBT)', tone: 'emerald' as Tone, sensSpec: 'Tăng phát hiện +1,2–2,7 ca/1.000 · Giảm recall 15–30%', pros: 'Cắt lớp 1 mm khắc phục chồng ảnh ở vú B–C, thấy rõ bờ tua gai/xáo trộn.', cons: 'Không thay hoàn toàn MRI ở vú cực dày D.' },
  { modality: 'Siêu âm HHUS & ABUS', tone: 'sky' as Tone, sensSpec: 'Thêm +2–4 ca/1.000 sau MMG · PPV thấp 6–10%', pros: 'Không tia xạ, rẻ, NPV nang đơn giản ~99,5%, hướng dẫn sinh thiết thời gian thực.', cons: 'Kém phát hiện vi vôi hóa DCIS; tăng sinh thiết dương giả → không tầm soát đơn độc nếu có MMG.' },
  { modality: 'Siêu âm Đàn hồi (Strain & SWE)', tone: 'sky' as Tone, sensSpec: 'Tăng ĐH 75% → 95–96% · Hạ bậc ~46% BI-RADS 4A→3', pros: 'Giảm sinh thiết không cần thiết ở BI-RADS 3–4A (kPa / thang Itoh 1–5).', cons: 'U sâu >4 cm hoặc ung thư nhầy/tủy mềm dễ âm tính giả.' },
  { modality: 'MRI Vú (Gadolinium)', tone: 'purple' as Tone, sensSpec: 'Nhạy cao nhất 90–99% · ĐH 70–89%', pros: 'DENSE trial (vú D): giảm UT khoảng 5,0 → 2,5/1.000. Chuẩn đánh giá đa ổ/NAC. Cho con bú KHÔNG cần vắt bỏ sữa (<0,04%).', cons: 'Đắt (~10× MMG), chống chỉ định tương đối thai kỳ, dương giả cao.' },
  { modality: 'Nhũ ảnh Cản quang (CEM) & MBI', tone: 'amber' as Tone, sensSpec: 'CEM nhạy 93–98%, ĐH ngang/nhỉnh hơn MRI', pros: 'Nhanh, rẻ hơn MRI, bắt được cả vi vôi hóa, ít sợ không gian hẹp.', cons: 'Dùng tia xạ & iod tĩnh mạch (tránh suy thận/dị ứng); thiếu dữ liệu OS dài hạn.' },
];

export const SCREENING_BIASES_HARMS = [
  { term: 'Overdiagnosis (Chẩn đoán quá mức)', detail: 'Phát hiện u (DCIS độ thấp / Tumor B) không bao giờ gây triệu chứng hay tử vong (~20–50% ca tầm soát theo SEER/Hà Lan).' },
  { term: 'Interval Cancer (Ung thư khoảng)', detail: 'Xuất hiện trong 12–24 tháng sau tầm soát âm tính (10–30% ca): đọc sót ~30%, che lấp (ILC/nhầy), hoặc u thật tăng sinh nhanh 3–17% (TNBC/G3).' },
  { term: 'Lead-Time Bias (Thời gian sớm)', detail: 'Phát hiện sớm hơn kéo dài giả tạo "thời gian sống từ lúc chẩn đoán" mà không đổi ngày tử vong → phải đánh giá bằng tỷ lệ tử vong đặc hiệu theo tuổi.' },
  { term: 'Length-Time Bias (Độ dài tiền lâm sàng)', detail: 'Tầm soát định kỳ dễ "tóm" u tiến triển chậm có pha tiền lâm sàng dài, bỏ lọt u nhanh giữa 2 kỳ chụp.' },
  { term: 'Dương tính giả & Tâm lý (USPSTF)', detail: 'Chụp hàng năm 10 năm từ 40t: ~61% bị ≥1 lần gọi lại dương giả (2 năm ~42%); sinh thiết không cần thiết ~7–9%. DBT & AI giúp giảm hẳn recall.' },
  { term: 'BSE vs CBE (Thượng Hải vs Mumbai RCT)', detail: 'BSE đơn thuần (Thượng Hải N=266.064) KHÔNG giảm tử vong mà gấp đôi sinh thiết lành. Mumbai RCT (BMJ 2021, N=151.538, 20y): CBE mỗi 2 năm giảm 30% tử vong ở ≥50 tuổi (RR 0,71)!' },
];

export const BENIGN_DUPONT_PAGE_ROWS = [
  { group: '1. Không tăng sinh (Non-proliferative)', tone: 'emerald' as Tone, lesions: 'Nang đơn giản, thay đổi sợi bọc nhẹ, dị sản đỉnh tiết, giãn ống tuyến', rr: 'RR ~1,0', action: 'Nang đơn giản: trấn an, không cần chọc hút trừ khi đau căng (dịch trong không máu đổ bỏ không cần TBH).' },
  { group: '2. Tăng sinh Không điển hình (−)', tone: 'sky' as Tone, lesions: 'UDH vừa–nặng, U xơ tuyến (Fibroadenoma), u nhú đơn độc, sclerosing adenosis, sẹo tỏa tia ≤5 mm', rr: 'RR 1,5–2,0x', action: 'U xơ <2 cm điển hình theo dõi; >2–3 cm/to nhanh: CNB hoặc cắt/VAE. U nhú/Sẹo tỏa tia: VAB/VAE hoặc cắt loại trừ nâng bậc ~10%.' },
  { group: '3. Tăng sinh Có không điển hình (ADH / ALH)', tone: 'orange' as Tone, lesions: 'ADH (ống không điển hình), ALH (tiểu thùy không điển hình)', rr: 'RR 4–5x (8–11x nếu có GĐ)', action: 'ADH trên CNB BẮT BUỘC phẫu thuật cắt bỏ chẩn đoán (tỷ lệ nâng bậc DCIS/IDC 15–30%)! ALH tương hợp hình ảnh có thể theo dõi/VAE; tư vấn hóa dự phòng.' },
  { group: '4. Classic LCIS vs Pleomorphic/Florid LCIS', tone: 'rose' as Tone, lesions: 'LCIS cổ điển (loại khỏi TNM AJCC 8th) vs Pleomorphic/Florid LCIS', rr: 'RR 8–10x cả 2 vú', action: 'Classic LCIS: theo dõi sát + hóa dự phòng (không cần cắt rộng/xạ). Pleomorphic/Florid LCIS: cắt rộng âm tính ≥2 mm như DCIS!' },
  { group: '5. Nang biến chứng vs Nang phức hợp', tone: 'amber' as Tone, lesions: 'Complicated cyst (hồi âm đặc, ko phần đặc) vs Complex cyst (vách dày ≥0,5 mm, chồi nhú/đặc)', rr: 'Complicated <2% · Complex 14–23%', action: 'Complicated: chọc hút hoặc US mỗi 6 tháng × 24 tháng. Complex: BẮT BUỘC CNB/VAB phần đặc + gắn marker clip!' },
];
