import type { Tone } from '../types';

export const ADC_3_PROFILES = [
  {
    drug: 'T-DXd (Trastuzumab deruxtecan · DAR 8:1)',
    tone: 'rose' as Tone,
    keyToxicities: 'Viêm phổi kẽ ILD (~12–15%, tử vong ~1–2% nếu xử trí muộn!) · Buồn nôn/nôn trung bình–cao · Giảm BC hạt · LVEF.',
    prophylaxis: 'BẮT BUỘC dự phòng 3 thuốc chống nôn (5-HT3 + NK1 + Dexamethasone) từ C1! HRCT phổi mỗi ≤12 tuần (6–9 tuần nếu nguy cơ cao). Ngưng ngay từ ILD Độ 1!',
  },
  {
    drug: 'Sacituzumab Govitecan (SG · DAR 7,6:1)',
    tone: 'amber' as Tone,
    keyToxicities: 'Giảm bạch cầu hạt nặng · Tiêu chảy cấp/muộn · Rụng tóc nhiều · Nguy cơ độc tính cao ở đồng hợp tử UGT1A1 *28/*28.',
    prophylaxis: 'Dự phòng G-CSF chủ động khi cần; kiểm tra UGT1A1 nếu nghi ngờ/độc tính nặng; sẵn sàng Loperamide + bù nước điện giải sớm.',
  },
  {
    drug: 'Datopotamab deruxtecan (Dato-DXd · DAR 4:1)',
    tone: 'purple' as Tone,
    keyToxicities: 'Viêm niêm mạc miệng (Stomatitis) nổi bật · Độc tính bề mặt nhãn cầu / Khô mắt · Buồn nôn (rất ít hạ BC hạt & tiêu chảy hơn SG).',
    prophylaxis: 'BẮT BUỘC nước súc miệng chứa Dexamethasone dự phòng! Nhỏ nước mắt nhân tạo không chất bảo quản & khám mắt định kỳ.',
  },
];

export const SUPPORTIVE_CARE_CARDS = [
  {
    title: 'Cơn bốc hỏa (OASIS-4) & Tương tác Tamoxifen',
    tone: 'rose' as Tone,
    text: 'Elinzanetant (đối vận kép NK1,3R không hormone — OASIS-4) giảm >70% cơn bốc hỏa nặng/TB! Thuốc sẵn có: Venlafaxine (SNRI), Gabapentin, Oxybutynin, CBT. 🔴 TRÁNH Paroxetine / Fluoxetine (ức chế mạnh CYP2D6) ở người đang uống Tamoxifen!',
  },
  {
    title: 'Đau khớp do AI (~40–50%) & Hội chứng Niệu-Sinh dục (GSM)',
    tone: 'amber' as Tone,
    text: 'Đau khớp AI: vận động đều, châm cứu, Duloxetine, hoặc đổi AI khác/Tamoxifen. GSM: ưu tiên chất giữ ẩm/bôi trơn không hormone (Hyaluronic acid) + tập sàn chậu; kháng trị cân nhắc laser hoặc hội chẩn kỹ Estriol đặt tại chỗ liều cực thấp.',
  },
  {
    title: 'SCALP Cooling & Phòng CIPN (CECILIA Trial)',
    tone: 'sky' as Tone,
    text: 'Làm lạnh da đầu 18–22°C giảm >50% rụng tóc ở ~60,6% BN (mạnh nhất với Taxane đơn). CECILIA: Găng tay/vớ lạnh −15°C hoặc băng ép trong lúc truyền Paclitaxel/Nab-paclitaxel giảm CIPN ≥Độ 2 xuống còn 29,3%!',
  },
  {
    title: 'Tâm lý & Điều hướng BrightPink (BV K — Harold Freeman)',
    tone: 'emerald' as Tone,
    text: 'Stress ~50%, lo âu 41,9%, trầm cảm 28%, rối loạn giấc ngủ 60%. Mô hình BrightPink BV K (3 khoa: 6 ĐD điều hướng, 4 CTXH, 3 dinh dưỡng, 2 tâm lý, 1 BS tâm thần) đạt 96,1% phản hồi tích cực! Nhu cầu lớn nhất: Thông tin bệnh & lộ trình (19,3%), Tâm lý (8,6%), Vận động (6,9%), Dinh dưỡng (5,7%).',
  },
];

export const PREGNANCY_PABC_ROWS = [
  { area: 'Chẩn đoán Hình ảnh', safe: 'Siêu âm vú đầu tay · MMG che chắn bụng an toàn (liều thai <0,03 mGy vs ngưỡng hại >50–100 mGy) · MRI không thuốc cân nhắc.', contraindicated: '🔴 CẤM MRI có tiêm Gadolinium (qua nhau thai, tồn lưu lâu & độc thai!).' },
  { area: 'Phẫu thuật & SLNB', safe: 'An toàn mọi tam cá nguyệt · SLNB CHỈ dùng đồng vị Tc-99m liều thấp trong ngày mổ.', contraindicated: '🔴 CẤM thuốc nhuộm xanh (Isosulfan/Methylene/Patent blue) do nguy cơ sốc phản vệ & teo ruột thai nhi!' },
  { area: 'Hóa trị Toàn thân', safe: 'An toàn Tam cá nguyệt II–III (tuần 13 đến 34–35): AC/EC & Paclitaxel hàng tuần. NGỪNG sau tuần 35 hoặc ≥3 tuần trước dự sinh!', contraindicated: '🔴 CẤM TUYỆT ĐỐI Tam cá nguyệt I (≤12 tuần — dị tật 15–20%!) · CẤM Methotrexate mọi thời điểm!' },
  { area: 'Xạ trị, Nội tiết & Đích', safe: 'Trì hoãn TẤT CẢ đến SAU SINH!', contraindicated: '🔴 CẤM SUỐT THAI KỲ: Xạ trị, Tamoxifen/AI (quái thai), TẤT CẢ Kháng HER2 (Trastuzumab/Pertuzumab/T-DM1/T-DXd gây thiểu ối/vô ối, suy thận & tử vong thai!), CDK4/6i, PARPi, Pembrolizumab, Bisphosphonate!' },
  { area: 'Bảo tồn Sinh sản & POSITIVE', safe: 'Trữ noãn/phôi trước HT; GnRHa bảo vệ buồng trứng. Washout trước thụ thai: Tamoxifen ≥2–3 tháng; Trastuzumab/Pertuzumab ≥6–7 tháng! POSITIVE (NEJM 2023): tạm ngưng ET sau 18–30m để mang thai ≤2 năm KHÔNG tăng tái phát ngắn hạn (quay lại uống đủ ET sau sinh!).', contraindicated: '🔴 CẤM tránh thai nội tiết (bất kể HR+ hay HR−) → dùng Copper IUD / bao cao su! Không cho bú khi đang dùng HT/ET hoặc trong vòng 6 tháng sau Trastuzumab/Pertuzumab.' },
];

export const RARE_CLINICAL_ENTITIES_5 = [
  { entity: 'Bệnh Paget Núm vú (PAGET-1..2)', tone: 'amber' as Tone, diagnosis: 'Đỏ tróc vảy/trợt loét quầng–núm vú (~85–90% có DCIS/IDC nền!). Sinh thiết toàn bề dày da; nếu MMG/US âm → BẮT BUỘC MRI VÚ.', treatment: 'Cắt trọn phức hợp quầng–núm + dải mô trung tâm kèm WBI HOẶC Đoạn nhũ (± tái tạo); SLNB nếu có xâm nhập hoặc đoạn nhũ DCIS rộng.' },
  { entity: 'UT Vú Nguyên phát Ẩn di căn Hạch nách (Occult)', tone: 'sky' as Tone, diagnosis: 'Hạch nách (+) GATA3+/ER/PR/HER2 nhưng khám/MMG/US âm → BẮT BUỘC MRI VÚ (tìm thấy ổ u ẩn ở 50–70% ca!).', treatment: 'Nếu MRI vẫn âm (T0 N1–2 M0): ALND + WBI 50 Gy (±10 Gy boost) + RNI cho OS tương đương Đoạn nhũ + ALND! Hệ thống như GĐ II–III.' },
  { entity: 'U Diệp thể (Phyllodes — PHYLL-1)', tone: 'purple' as Tone, diagnosis: 'Mô sợi–biểu mô lớn nhanh (>3–5 cm): Lành / Ranh giới / Ác tính. Dễ nhầm Fibroadenoma trên FNA → bắt buộc CNB hoặc cắt trọn.', treatment: '🔴 Cắt rộng Diện cắt Âm tính ≥ 1 cm là then chốt nhất! KHÔNG SLNB/ALND (hạch <1–2%). 🔴 KHÔNG điều trị nội tiết (u từ mô đệm!). RT 50 Gy nếu ác/ranh giới gần biên hoặc tái phát.' },
  { entity: 'UT Vú Dạng Viêm (IBC — T4d)', tone: 'rose' as Tone, diagnosis: 'Chẩn đoán LÂM SÀNG: phù da cam + đỏ nóng ≥1/3 vú, <6 tháng (giàu HER2+ & TNBC). Bắt buộc PET/CT (hoặc CT+xạ hình xương) + MRI vú loại trừ M1.', treatment: '🔴 PHÁC ĐỒ TAM MÔ THỨC NGHIÊM NGẶT: (1) NAC trước → (2) Đoạn nhũ triệt căn cải tiến MRM + ALND chặng I–II (CẤM BCS, CẤM SLNB, CẤM tái tạo tức thì!) → (3) PMRT + RNI kèm bolus da.' },
  { entity: 'Sarcoma Thứ phát Sau Xạ (RASB / Angiosarcoma)', tone: 'rose' as Tone, diagnosis: 'Xuất hiện muộn 5–10 năm sau xạ BCS: mảng bầm đỏ/tím lan tỏa trên da vú, tái phát nhanh.', treatment: 'Phẫu thuật cắt rộng R0 biên rất rộng (cắt toàn bộ da trường chiếu + vạt LD/TRAM); xem xét tái xạ tăng tốc 1,5 Gy × 2/ngày đến 60 Gy.' },
];

export const BCRL_STAGING_ROCKSON = [
  { stage: 'Độ 0 (Tiềm ẩn)', tone: 'slate' as Tone, clinical: 'Chưa phù rõ lâm sàng (nặng tức thoáng qua) dù dẫn lưu đã suy giảm.', workup: 'Phát hiện sớm bằng Bioimpedance (L-Dex) hoặc ICG lymphangiography.' },
  { stage: 'Độ 1 (Hồi phục được)', tone: 'sky' as Tone, clinical: 'Ấn lõm rõ (pitting), xẹp rõ khi kê cao tay hoặc ngủ dậy; chưa xơ hóa mô.', workup: 'Lệch chu vi ≥ 2 cm tại mốc ±10 cm quanh mỏm khuỷu hoặc lệch thể tích ≥ 10% (>200 mL).' },
  { stage: 'Độ 2 (Không hồi phục tự nhiên)', tone: 'amber' as Tone, clinical: 'KHÔNG giảm khi kê cao chi; tiến triển chắc cứng do xơ hóa và tăng sinh mô mỡ.', workup: 'Lymphoscintigraphy: chậm hiện hạch và dấu hiệu trào ngược da (dermal backflow).' },
  { stage: 'Độ 3 (Phù voi — Elephantiasis)', tone: 'rose' as Tone, clinical: 'Chi biến dạng nặng, không còn ấn lõm, dày sừng, u nhú, viêm mô bào & nấm tái diễn.', workup: 'MRL (MRI bạch huyết tiêm Ferumoxytol) phân định tỷ lệ dịch tự do vs mô mỡ xơ hóa (chọn phẫu thuật Kung 2017).' },
];

export const BCRL_SURGERY_KUNG_4 = [
  { method: 'LVA Siêu vi phẫu (Furukawa · Độ 1–2 sớm)', tone: 'emerald' as Tone, detail: 'Tiêm ICG (0,5–1 mL) dò mạch bạch huyết 0,3–0,8 mm nối tiểu tĩnh mạch dưới da → ít xâm lấn, tối ưu khi còn dịch tự do.' },
  { method: 'VLNT Ghép Vạt Hạch Tự do (Độ 2 trung bình)', tone: 'sky' as Tone, detail: 'Lấy vạt hạch thượng đòn / bẹn nông (BẮT BUỘC Reverse Lymphatic Mapping tránh phù chi cho!) nối cổ tay/nách → tiết VEGF-C tân sinh cầu nối bạch huyết.' },
  { method: 'Hút mỡ Giảm thể tích (Brorson · Độ 2 muộn/Độ 3)', tone: 'amber' as Tone, detail: 'Loại mô mỡ-xơ giúp giảm ~100% thể tích dư bền vững >5 năm, NHƯNG 🔴 BẮT BUỘC ĐEO VỚ ÉP 24/24 GIỜ SUỐT ĐỜI!' },
  { method: 'Phẫu thuật Charles (Độ 3 cực nặng)', tone: 'rose' as Tone, detail: 'Cắt toàn bộ da–mô dưới da xơ sùi + ghép da mỏng tự thân (chỉ định cực kỳ chọn lọc khi loét nhiễm trùng kháng trị).' },
];

export const SURVEILLANCE_BINV17_ROWS = [
  { item: 'Khám Lâm sàng & Hỏi bệnh', schedule: '1–4 lần/năm trong 5 năm đầu, sau đó hàng năm suốt đời.', avoid: 'Gắn kết Survivorship Care Plan với bác sĩ gia đình/tuyến cơ sở.' },
  { item: 'Chẩn đoán Hình ảnh Vú', schedule: 'MMG hàng năm cho vú còn lại & vú bảo tồn (bắt đầu ≥6–12 tháng sau xạ BCS). MRI hàng năm ở BRCA1/2 còn mô vú.', avoid: '🔴 KHÔNG chụp nhũ ảnh thường quy bên vú đã đoạn nhũ (có hoặc không tái tạo) nếu không sờ thấy khối!' },
  { item: 'Tầm soát Di căn xa', schedule: 'CHỈ chụp CT/PET/xạ hình xương/MRI não hoặc CA 15-3/CEA khi CÓ TRIỆU CHỨNG hoặc bất thường men gan/ALP!', avoid: '🔴 KHÔNG chụp CT/PET/xạ hình xương hay làm CA 15-3/CEA định kỳ ở GĐ I–III không triệu chứng (Choosing Wisely)!' },
  { item: 'Tim mạch (Cardio-Oncology)', schedule: 'Siêu âm tim / LVEF mỗi 3 tháng lúc dùng Trastuzumab/Pertuzumab/T-DM1/T-DXd, Anthracycline hoặc sau xạ vú trái.', avoid: 'Theo dõi sớm chỉ số sức căng dọc toàn thể (GLS).' },
  { item: 'Phụ khoa (Khi dùng Tamoxifen)', schedule: 'Khám phụ khoa định kỳ; dặn báo NGAY nếu xuất huyết âm đạo bất thường → sinh thiết NMTC kịp thời.', avoid: '🔴 KHÔNG siêu âm đầu dò đo bề dày nội mạc thường quy ở người dùng Tamoxifen KHÔNG triệu chứng (dễ nạo oan do phì đại mô đệm lành)!' },
  { item: 'Sức khỏe Xương (AI / OFS)', schedule: 'Đo DEXA nền & mỗi 2 năm; Canxi + Vit D + tập kháng lực; Zoledronic 4 mg IV q6m hoặc Denosumab 60 mg SC q6m (khám răng trước!).', avoid: '🔴 CẢNH BÁO REBOUND DENOSUMAB: Ngưng đột ngột gây gãy lún nhiều đốt sống bật ngược → phải chuyển tiếp bằng bisphosphonate!' },
  { item: 'Lối sống & Sống chung mBC (BINV-28)', schedule: 'BMI 20–25, vận động 150–300 phút/tuần, giảm rượu, bỏ thuốc lá. mBC (BINV-28): chăm sóc giảm nhẹ sớm, sàng lọc PTSD/tài chính/AYA/irAEs muộn.', avoid: '🔴 TRÁNH liệu pháp hormone mãn kinh toàn thân (MHT) ở người có tiền sử ung thư vú!' },
];

export const VIETNAM_BVK_QUALITY_PILLARS = [
  { pillar: 'Trụ cột I — Nguồn lực & Hạ tầng (TC 1–3)', detail: 'Đào tạo nhân lực đa chuyên khoa, chuẩn hóa CĐHA/GPB–HMMD (ER, PR, HER2, ISH) và hệ thống phẫu thuật–xạ trị–hóa chất đồng bộ.' },
  { pillar: 'Trụ cột II — Quy trình Chuyên môn Cốt lõi (TC 4–9)', detail: 'Chẩn đoán CNB trước mổ, hội chẩn MDT, tân bổ trợ đúng chỉ định, bảo tồn vú/SLNB chuẩn, xạ trị đúng thời điểm–liều (40 Gy/15 fx, 26 Gy/5 fx, Fp-FiF) & tiếp cận thuốc hệ thống chuẩn.' },
  { pillar: 'Trụ cột III — Hỗ trợ, Theo dõi & An toàn (TC 10–13)', detail: 'Tâm lý/dinh dưỡng/phòng BCRL (BrightPink), quản lý độc tính (ILD/irAE), ghi nhận ung thư (registry) và theo dõi survivorship dài hạn.' },
  { pillar: 'NCCN Thích ứng VN v3.2025 & Hub-and-Spoke', detail: 'Đạt 219.054 lượt tải năm 2025 với >15.000 NVYT VN đăng ký (#2 toàn cầu sau K phổi!). Phân tầng 4 mức Basic → Core → Enhanced → Maximal, kết nối Hub (BV K/đầu ngành: NGS, tele-MDT, TAD, Oncoplasty, DIBH, LVA) với Spokes (tuyến tỉnh: tầm soát, PT chuẩn, duy trì & BINV-17).' },
];
