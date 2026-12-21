import type { BadgeTone } from '../types';

export interface SurveillanceRow {
  group: string;
  tone: BadgeTone;
  ctSchedule: string;
  goldenRules: string;
}

export interface IraeManagementRow {
  organ: string;
  tone: BadgeTone;
  grade1: string;
  grade2: string;
  grade34AndStop: string;
}

export interface TargetedSupportToxicityRow {
  drugOrSupport: string;
  tone: BadgeTone;
  mechanismProfile: string;
  managementAndReduction: string;
}

export interface SpecialPopulationRow {
  population: string;
  tone: BadgeTone;
  evidence: string;
  recommendation: string;
}

export interface VnBhytAccessRow {
  item: string;
  tone: BadgeTone;
  approvalStatus: string;
  bhytAndClinicalNotes: string;
  source: string;
}

export interface SourceErratumRow {
  sourceRef: string;
  errorFound: string;
  verifiedTruth: string;
}

export const SURVEILLANCE_ROWS: SurveillanceRow[] = [
  {
    group: 'GĐ I–II sau Phẫu thuật (± Hệ thống)',
    tone: 'emerald',
    ctSchedule: '2–3 năm đầu: Khám + CT ngực (± cản quang) mỗi 6 tháng · Từ năm 4 trở đi: Khám + LDCT ngực không cản quang hàng năm.',
    goldenRules:
      'KHÔNG chụp FDG-PET/CT hay MRI não định kỳ ở người không triệu chứng (chỉ chụp MRI chọn lọc ở EGFR+, ALK+, N+ hoặc khi nghi tái phát). Vùng phổi sau xạ trị/SABR có thể tăng bắt FDG tới 2 năm do viêm/xơ lành → bắt buộc sinh thiết xác nhận!',
  },
  {
    group: 'GĐ I–II sau SABR · GĐ III · GĐ IV Ít ổ đã trị Triệt căn',
    tone: 'amber',
    ctSchedule: '3 năm đầu: Khám + CT ngực (± cản quang) mỗi 3–6 tháng · Năm 4–5: mỗi 6 tháng · Sau năm 5: LDCT ngực không cản quang hàng năm.',
    goldenRules:
      'Chăm sóc sống sót (NSCL-G): Cai thuốc lá, tiêm phòng (Cúm hàng năm, Zona, Phế cầu, COVID-19, Viêm gan), vận động ≥30 phút/ngày, tầm soát K thứ hai. Tâm lý xã hội (ASCO/BVUB): sàng lọc HADS ≥8, PHQ-9 ≥10 → can thiệp sớm giảm 30% nhập viện, giảm 50% lo âu & kéo dài mOS thêm 6 tháng!',
  },
  {
    group: 'GĐ IV đang Điều trị Toàn thân (NSCL-J/K)',
    tone: 'purple',
    ctSchedule: 'Khởi trị bước đầu: CT ngực–bụng–chậu sau 2 chu kỳ, sau đó mỗi 2–4 chu kỳ · Duy trì / Bước 2+: CT mỗi 6–12 tuần.',
    goldenRules:
      'Theo dõi ctDNA/MRD (Tumor-informed HR 14,1–145,4) đi trước tiến triển X-quang 5,1–12 tháng (LAURA MRD & VN MRD), nhưng hiện CHƯA dùng để cắt giảm điều trị bổ trợ khi MRD âm tính.',
  },
];

export const POST_ADAURA_RELAPSE_RULES = [
  {
    timing: 'Tái phát TRONG KHI ĐANG uống Osimertinib bổ trợ',
    tone: 'rose' as BadgeTone,
    biology: 'Coi là ĐỀ KHÁNG Osimertinib nguyên phát/mắc phải.',
    management:
      'Ngưng Osimertinib + BẮT BUỘC tái sinh thiết mô tìm chuyển dạng SCLC hoặc khuếch đại MET. Ít ổ không triệu chứng: cân nhắc SABR/PT. Lan tỏa: SCLC → Etoposide+Platinum; không phải SCLC → Amivantamab+Carbo+Pem (MARIPOSA-2) hoặc Bộ đôi Platinum.',
  },
  {
    timing: 'Tái phát SAU KHI ĐÃ HOÀN TẤT 3 năm Osimertinib bổ trợ',
    tone: 'emerald' as BadgeTone,
    biology: 'U nhiều khả năng vẫn còn nhạy (tái hoạt tế bào ngủ đông).',
    management:
      'KHUYẾN CÁO TÁI THỬ THÁCH (Rechallenge) với Osimertinib (+ tái sinh thiết kiểm tra C797S/MET/TP53 nếu lấy được). Dwyer JTO 2024: ca tái phát sau ngừng thuốc 6 thg & 26 thg đều đạt CR trở lại lâu dài (14,8–32 thg) khi dùng lại Osimertinib!',
  },
];

export const DILD_KEY_STATS = [
  { label: 'Tần suất DILD theo nhóm', value: 'Hóa chất 1–40% · mTORi 3–54% · ADCs 1,9–15,8% (T-DXd 6,4 mg/kg 26%, Teliso-V 10%) · TKIs 0,4–5,3% · ICIs 0,9–3,6%. Nhật Bản cao gấp 3–4× Âu–Mỹ (8–12% vs 2,1–4,2%).' },
  { label: 'Phân độ ASCO (diện tích CT)', value: 'Độ 1: 1 thùy hoặc ≤25% · Độ 2: >1 thùy hoặc 25–50% · Độ 3: tất cả thùy hoặc >50% (nhập viện/O₂) · Độ 4: đe dọa tính mạng/NKQ.' },
  { label: 'Phiên giải Nội soi BAL', value: 'Lympho >15% (ICI / NSIP / HP) · Eosinophil >1% (Thuốc / EP) · Neutrophil >3% (DAD / Nhiễm trùng).' },
  { label: 'Nguyên tắc Giảm liều Steroid', value: 'KHÔNG giảm liều quá nhanh (tránh bùng phát ngược flare)! Chuẩn giảm liều CIP (ICI): 4–6 tuần · TKI-ILD nặng: ≥ 8 tuần.' },
];

export const DILD_AGENT_MANAGEMENT = [
  {
    agent: 'Đang dùng TKI / ADC (Osimertinib, T-DXd, Teliso-V) — Dai 2023 Table 6',
    tone: 'amber' as BadgeTone,
    steps: [
      'Độ 1: Theo dõi sát (RIÊNG T-DXd BẮT BUỘC TẠM NGƯNG ngay từ Độ 1!).',
      'Độ 2: Ngưng TKI + Prednisolone 0,5–1 mg/kg/ngày (giảm dần trong 6 tuần).',
      'Độ ≥ 3: NGƯNG VĨNH VIỄN + Độ 4 Pulse Methylprednisolone 500–1.000 mg/ngày × 3 ngày (tổng liệu trình giảm liều ≥ 8 tuần).',
    ],
  },
  {
    agent: 'Đang dùng ICI (Pembro, Durva, Atezo, Nivo) — CIP',
    tone: 'purple' as BadgeTone,
    steps: [
      'Độ 1: Hoãn/theo dõi cực sát, chụp HRCT lại sau 3–4 tuần.',
      'Độ 2: Ngưng ICI + Methylprednisolone 1–2 mg/kg/ngày IV (+ kháng sinh kinh nghiệm nếu chưa loại nhiễm trùng), giảm dần 4–6 tuần.',
      'Độ ≥ 3: NGƯNG VĨNH VIỄN + Methylprednisolone 2 mg/kg/ngày IV → Trơ sau 48 giờ: THÊM Infliximab 5 mg/kg (nhắc lại D14) / MMF / IVIG!',
    ],
  },
];

export const IRAE_MANAGEMENT_ROWS: IraeManagementRow[] = [
  {
    organ: 'Phổi (Pneumonitis · TV khởi phát 30,3 tuần — muộn nhất)',
    tone: 'rose',
    grade1: 'Hoãn hoặc theo dõi cực sát, HRCT lại sau 3–4 tuần.',
    grade2: 'Hoãn ICI + Methylpred 1–2 mg/kg/d + kháng sinh kinh nghiệm nếu chưa loại nhiễm trùng.',
    grade34AndStop: 'NGƯNG VĨNH VIỄN. Methylpred 2 mg/kg/d IV; trơ sau 48h → Infliximab 5 mg/kg (nhắc D14) / MMF / IVIG.',
  },
  {
    organ: 'Tim (Myocarditis)',
    tone: 'rose',
    grade1: 'Hiếm; đo Troponin/ECG/BNP khẩn nếu nghi ngờ.',
    grade2: 'NGƯNG VĨNH VIỄN NGAY TỪ ĐỘ 2 (cảnh báo đặc biệt ở Cemiplimab & Durva+Treme)!',
    grade34AndStop: 'Methylpred xung liều cao 500–1.000 mg/ngày IV × 3 ngày, chuyển Hồi sức Tim mạch ngay.',
  },
  {
    organ: 'Gan (Hepatitis · TV 8,7 tuần)',
    tone: 'amber',
    grade1: 'AST/ALT <3× ULN: Tiếp tục, theo dõi sát.',
    grade2: 'AST/ALT 3–8× ULN hoặc Bili 1,5–5× ULN: Hoãn ICI + Prednisone 0,5–2 mg/kg/d.',
    grade34AndStop: 'NGƯNG VĨNH VIỄN nếu AST/ALT >8× (>10× nếu di căn gan nền) hoặc Bili >3–5×. Trơ steroid dùng MMF — TRÁNH Infliximab (độc gan)!',
  },
  {
    organ: 'Nội tiết (Giáp / ĐTĐ Type 1 / Tuyến yên · TV 12,2 tuần)',
    tone: 'purple',
    grade1: 'Tiếp tục ICI; theo dõi TSH/FT4 mỗi 4–6 tuần.',
    grade2: 'Tạm ngưng đến khi ổn + bù hormon. CẢNH BÁO: Viêm giáp pha cường giáp thoáng qua KHÔNG DÙNG kháng giáp (Thiamazole)! Chỉ dùng Propranolol 10–20 mg q4–6h rồi Levothyroxine khi chuyển suy giáp (50–90% ca).',
    grade34AndStop: 'Cơn suy thượng thận cấp/viêm tuyến yên: Bù Methylpred 1–2 mg/kg/d TRƯỚC khi chỉnh giáp! ĐTĐ T1/DKA (Ca 8 BVUB glucose 43 mmol/L): Insulin IV + bù dịch.',
  },
  {
    organ: 'Tái hoạt Lao phổi / Hạch Lao (Đặc thù VN)',
    tone: 'orange',
    grade1: 'Sàng lọc triệu chứng lao & hạch mới xuất hiện khi u đang đáp ứng.',
    grade2: 'Phân biệt Hạch Lao hoại tử / NIF với tiến triển u bằng siêu âm + sinh thiết FNA.',
    grade34AndStop: 'Ca 8 BVUB: Đang đáp ứng gan/phổi mọc 4 hạch cổ đối bên (3–6 cm) → sinh thiết lao hoại tử → thu nhỏ >80% sau 2 tháng thuốc kháng lao!',
  },
  {
    organ: 'Tiêu chuẩn Ngưng Vĩnh viễn Chung (BYT VN QĐ 10498e)',
    tone: 'rose',
    grade1: 'Quy tắc bất di bất dịch: KHÔNG BAO GIỜ giảm liều ICI (chỉ Tiếp tục / Tạm ngưng / Ngưng vĩnh viễn).',
    grade2: 'Trung vị khởi phát Nivolumab: Truyền dịch 0,2w → Tiêu hóa 4,9w → Da 6,1w → Gan 8,7w → Thận 8,9w → Nội tiết 12,2w → Phổi 30,3w.',
    grade34AndStop: 'Bất kỳ Độ 4 (trừ nội tiết đã bù); Độ 3 tái phát; Không giảm Prednisone xuống ≤10 mg/ngày trong 12 tuần; SJS/TEN/DRESS; Viêm phổi/thần kinh/IRR Độ 3–4.',
  },
];

export const TARGETED_SUPPORT_TOXICITY_ROWS: TargetedSupportToxicityRow[] = [
  {
    drugOrSupport: 'EGFR-TKI (Tiêu chảy, Da, Móng, Tim QTc)',
    tone: 'sky',
    mechanismProfile:
      'Mức độ ức chế EGFR hoang dã: Osimertinib < Gefitinib < Erlotinib < Afatinib. Tại VN, khởi đầu Afatinib <40 mg hạ tiêu chảy ≥G3 từ 6,6% → 1,5% (p=0,016) mà giữ nguyên mTTF (16,9 vs 16,7 thg). Osimertinib gây kéo dài QTc 10% & giảm LVEF.',
    managementAndReduction:
      'Tiêu chảy: Ngưng sữa/nhuận tràng, Oresol, Loperamide 4 mg đầu → 2 mg mỗi 2h (max 16–20 mg/d) đến khi hết >12h; >48h hoặc ≥G3 ngưng TKI & giảm liều. Da/Móng: dưỡng ẩm/Vit K1, SPF ≥25; G2 kháng sinh+corticoid bôi; G3 giảm liều + Doxycycline uống. Xác nhận ILD → NGƯNG VĨNH VIỄN.',
  },
  {
    drugOrSupport: 'Ceritinib (450 mg cùng ăn → 300 → 150 mg)',
    tone: 'amber',
    mechanismProfile: 'Tiêu hóa, tăng men gan (ALT ≥G3 15,7%, GGT 19,1%), tăng đường huyết (6,7%), chậm nhịp tim, kéo dài QTc.',
    managementAndReduction:
      'ALT/AST >5× ULN (Bili ≤2×): hoãn → giảm −150 mg. LUẬT HY (>3× ALT/AST + Bili >2× ULN) → NGƯNG VĨNH VIỄN! QTc >500 ms (≥2 ECG): hoãn đến <481 ms → −150 mg (xoắn đỉnh → ngưng vĩnh viễn). Đường huyết >250 mg/dL / Lipase ≥G3 / Nhịp <60 có triệu chứng → kiểm soát & −150 mg.',
  },
  {
    drugOrSupport: 'Dự phòng Chống nôn Hóa trị (ASCO / MASCC / NCCN)',
    tone: 'purple',
    mechanismProfile: 'Cisplatin: Nguy cơ nôn cao (HEC) · Carboplatin AUC ≥ 4: Nguy cơ trung bình đặc biệt (MEC-Carbo).',
    managementAndReduction:
      'HEC (Cisplatin): 4 thuốc (NK1RA + 5-HT3RA + Dex + Olanzapine 5–10 mg) D1 → Olanzapine + Dex D2–4. Carboplatin AUC ≥ 4: 3 thuốc (NK1RA + 5-HT3RA + Dex). Không chứa Carbo/Cis: 5-HT3RA + Dex 8 mg hoặc Olan/Palo/Dex.',
  },
  {
    drugOrSupport: 'Dự phòng Sốt Giảm Bạch cầu hạt (G-CSF)',
    tone: 'emerald',
    mechanismProfile: 'Đánh giá bắt buộc trước chu kỳ 1 hóa trị.',
    managementAndReduction:
      'Nguy cơ phác đồ ≥20%: G-CSF dự phòng bắt buộc · 10%–20%: dự phòng nếu có ≥1 yếu tố nguy cơ BN (tuổi ≥65, bệnh tiến xa, tiền sử FN, không KS dự phòng, PS kém) · <10%: không chỉ định thường quy.',
  },
];

export const SPECIAL_POPULATION_ROWS: SpecialPopulationRow[] = [
  {
    population: 'Người Cao tuổi (≥ 70–75 tuổi)',
    tone: 'orange',
    evidence:
      'Ksienski 2020 (N=527): Tuổi KHÔNG làm tăng độc tính imAE (28,6% vs 27,4%, p=0,98) & KHÔNG dự báo xấu OS (HR 1,12) — chính PS 2–3 (HR 2,60) & CCI ≥3 (HR 1,68) quyết định! MILES-3/4: thêm Cisplatin ở ≥70t không tăng OS nhưng tăng FN (6,7% vs 0,8%). CM-9LA ≥75t HR 1,21.',
    recommendation:
      'Tránh kháng sinh, PPI, corticoid kéo dài không cần thiết (làm giảm hiệu quả ICI). Khỏe (PS 0–1): PD-L1 ≥50% ưu tiên IO đơn trị, tránh Dual ICI ở ≥75t. Yếu: Carbo+Pem/Weekly Pac hoặc Vinorelbine uống đơn chất (80 mg/m²/tuần hay metronomic 50 mg cách ngày).',
  },
  {
    population: 'Toàn trạng kém (ECOG PS 2–3) / Không hợp Platinum',
    tone: 'amber',
    evidence:
      'IPSOS: Atezo 1.200 mg q3w thắng Gem/VNR (mOS 10,3 vs 9,2, HR 0,78; G3–4 AE 16,3% vs 33,3%). e.Ner.Gy (PS 2): Nivo+Ipi TỆ HƠN hóa trị (mOS 2,9 vs 6,1 thg)! PePS2: Pembro PS 2 PD-L1 ≥50% mOS 14,6 thg.',
    recommendation:
      'TẤT CẢ đích phân tử uống (TKI) dùng được cho PS 0–4 ("Hiệu ứng Lazarus"). Không đích PS 2: Carbo+Pem, Pembro (≥50%), hoặc Atezo (IPSOS). CẤM Cisplatin & tránh Dual ICI ở PS 2! PS 3: cân nhắc Atezo hoặc BSC / Metronomic VNR.',
  },
  {
    population: 'Di căn Não & Xạ phẫu SRS + ICI Đồng thời',
    tone: 'purple',
    evidence:
      'KN-189 BMs mOS 19,2 vs 7,5 (HR 0,41); CM-9LA HR 0,43. Meta 17 NC (Radiother Oncol 2019, N=534): SRS ĐỒNG THỜI ICI tăng 1y OS 64,7% vs 51,6% (p=0,00027), giảm ≥3 ổ não mới (OR 0,337) mà KHÔNG tăng độc thần kinh hay irAE (30% vs 32%)!',
    recommendation:
      'Có 1–3 ổ não: SRS ĐỒNG THỜI ICI tốt hơn tách rời; tránh WBRT bảo vệ nhận thức. Đột biến EGFR/ALK/ROS1/RET không triệu chứng: cân nhắc TKI xuyên não trước + theo dõi MRI sát.',
  },
  {
    population: 'Di căn Gan & Bệnh Tự miễn (AID)',
    tone: 'rose',
    evidence:
      'Gan ức chế miễn dịch (IO đơn tụt ORR 56,7%→28,6%). SUCRA Di căn gan: OS = Pembro+CT (0,794) > ABCP (0,765); PFS = ABCP (0,875) > Pembro+CT (0,767). AID đang dùng ức chế miễn dịch (Tison 2019): 71% bùng phát/irAE; nếu AID nhẹ ổn định (Khozin): OS tương đương.',
    recommendation:
      'Di căn gan: KHÔNG dùng IO đơn trị dù PD-L1 cao — ưu tiên Hóa trị + Pembrolizumab hoặc ABCP (IMpower150)! AID nặng/ghép tạng: chống chỉ định ICI; AID nhẹ không dùng ức chế miễn dịch hệ thống có thể cân nhắc theo dõi sát.',
  },
  {
    population: 'Thời khắc Trị liệu (Chronotherapy < 15:00) & Giả Tiến triển',
    tone: 'emerald',
    evidence:
      'Ph III NCT05549037 (Zhang JCO 2025, N=210): 4 ck đầu Hóa-ICI truyền TRƯỚC 15:00 vs SAU 15:00 → mPFS 11,3 vs 5,7 thg (HR 0,42; P<0,0001), mOS NR vs 16,4 thg (HR 0,45; P<0,0001), đồng nhất mọi PD-L1!',
    recommendation:
      'MẸO CHI PHÍ 0 ĐỒNG: Ưu tiên truyền Hóa-Miễn dịch vào BUỔI SÁNG / HOÀN TẤT TRƯỚC 15:00 ở 4 chu kỳ đầu! Nếu u to sớm (<12w) nhưng lâm sàng khỏe hẳn → CT xác nhận sau 4–8 tuần loại trừ Giả tiến triển (Pseudoprogression) trước khi đổi thuốc.',
  },
];

export const VN_BHYT_ACCESS_ROWS: VnBhytAccessRow[] = [
  {
    item: 'Xét nghiệm EGFR (PCR / NGS)',
    tone: 'emerald',
    approvalStatus: 'Triển khai rộng (BVUB từ 2014)',
    bhytAndClinicalNotes: 'Thông tư 39/2024/TT-BYT bãi bỏ giới hạn GĐ III–IV → BHYT chi trả cho TẤT CẢ giai đoạn (mở đường bổ trợ ADAURA!).',
    source: 'PHOI_11.11.25 (p.50)',
  },
  {
    item: 'Xét nghiệm ALK, ROS1 & NGS Đa gen',
    tone: 'amber',
    approvalStatus: 'Có tại trung tâm lớn (IHC, FISH, NGS)',
    bhytAndClinicalNotes: 'ALK IHC/FISH & NGS đa gen CHƯA được BHYT thanh toán → thực tế ưu tiên PCR EGFR + ALK IHC/FISH + PD-L1 trước, NGS chọn lọc.',
    source: 'PHOI_07.10.25 · PHOI_22.7.25',
  },
  {
    item: 'Chụp FDG-PET/CT',
    tone: 'amber',
    approvalStatus: 'Có tại bệnh viện tuyến cuối',
    bhytAndClinicalNotes: 'BHYT chỉ thanh toán SAU KHI đã có kết quả GPB (+) ung thư phổi → cN tiền phẫu tại BVUB chủ yếu dựa vào CT ngực cản quang.',
    source: 'PHOI_11.11.25 · PHOI_24.6.25',
  },
  {
    item: 'EGFR-TKI (Osi, Afatinib, Erlotinib, Gefitinib)',
    tone: 'emerald',
    approvalStatus: 'Phê duyệt tại VN (Dacomitinib CHƯA duyệt)',
    bhytAndClinicalNotes: 'Osimertinib duyệt đơn trị 1L di căn, 2L T790M+, bổ trợ IB–IIIA (ADAURA); chưa duyệt 1L phối hợp FLAURA2/LAURA tại thời điểm 7/2025.',
    source: 'PHOI_22.7.25 · PHOI_24.6.25',
  },
  {
    item: 'ALK-TKI (Ceritinib, Alectinib)',
    tone: 'amber',
    approvalStatus: 'Chỉ Ceritinib & Alectinib lưu hành (Crizotinib/Brigatinib/Ensartinib/Lorlatinib CHƯA lưu hành)',
    bhytAndClinicalNotes:
      '100% chi phí ALK-TKI hiện BN tự trả (chưa BHYT) → 11,9% BN BVUB bỏ Ceritinib vì tài chính, dù HTA 10/2025 (QĐ 1315) chứng minh 1L Ceritinib 450 mg DOMINANT (tiết kiệm −113,32 tr VND, +0,69 QALY; BHYT trả 50% tiết kiệm quỹ −33,65 tỷ VND trong 5 năm!).',
    source: 'PHOI_07.10.25 · HTA ĐHY HN 10/2025',
  },
  {
    item: 'Amivantamab (EGFR-MET Bispecific)',
    tone: 'amber',
    approvalStatus: 'QĐ 284/QĐ-QLD (03/06/2025) duyệt đơn trị 2L+ EGFR Ex20ins',
    bhytAndClinicalNotes: '1L phối hợp hóa chất (PAPILLON) và Lazertinib (MARIPOSA) CHƯA được duyệt tại VN (2025).',
    source: 'PHOI_16.12.25 · PHOI_01.7.25',
  },
  {
    item: 'Miễn dịch ICI (Pembro, Atezo, Durva)',
    tone: 'emerald',
    approvalStatus: 'Pembro (QĐ 10498e 05/2024), Atezo (gồm IMpower010), Durva (PACIFIC & AEGEAN 2026)',
    bhytAndClinicalNotes: 'Nivo, Ipi, Cemiplimab, Bổ trợ Pembro (KN-091) & Tân bổ trợ ICI chưa duyệt/sẵn có rộng (CM-816 chi phí cao).',
    source: 'Hội thảo BVUB / BVCR 2025',
  },
  {
    item: 'Thuốc Đích Hiếm & ADC mới',
    tone: 'rose',
    approvalStatus: 'Capmatinib, Tepotinib, Selpercatinib, Pralsetinib, Sotorasib, Entrectinib, T-DXd, Dato-DXd, Sac-TMT CHƯA lưu hành tại VN',
    bhytAndClinicalNotes: 'Thực tế vẫn dựa vào hóa chất bộ đôi platinum ± ICI / Docetaxel ± Ramucirumab. Chi phí K phổi muộn nền VN: TB 101,4 tr VND (GĐ IV 117,5 tr; thuốc chiếm 63,55%).',
    source: 'PHOI_22.7.25 · HTA 10/2025',
  },
];

export const SOURCE_ERRATA_ROWS: SourceErratumRow[] = [
  {
    sourceRef: 'Advances STTT 2025 (p.12 Fig. 4)',
    errorFound: 'Hai hộp chú thích màu dưới cùng ghi nhầm thứ tự "% LUSC" rồi "% LUAD".',
    verifiedTruth: 'Số THỨ NHẤT là LUAD, số THỨ HAI là LUSC (vd EGFR 27%, <9%; KRAS 29%, <1%; p53 46%, 90%).',
  },
  {
    sourceRef: 'Giới thiệu UTP (p.35 Table 2 vs p.31, 37)',
    errorFound: 'Bảng slide gõ nhầm "Xâm lấn cơ hoành: 7th T3 → 8th T2↓".',
    verifiedTruth: 'Xâm lấn cơ hoành trong CẢ AJCC 8th và AJCC 9th đều là T4!',
  },
  {
    sourceRef: 'Những rối loạn SHPT (pp.11, 12, 41) & Điều trị SHPT (p.30)',
    errorFound: 'Gõ nhầm "S678I", "G719A/C 0.004%", gọi KRAS là "ATPase" gắn "ATP", viết "L858A".',
    verifiedTruth: 'Chuẩn: S768I, 0,40% (1/248), KRAS là GTPase gắn GTP/GDP, đột biến L858R.',
  },
  {
    sourceRef: 'AJCC 8th Tiếng Việt (p.16 Fig 36.10)',
    errorFound: 'Nhãn đường cong sống còn lâm sàng in nhầm hai chữ "IIB" ở cụm giai đoạn I.',
    verifiedTruth: 'Đường cong phía trên (5-yr OS 68%) là IB, không phải IIB (53%).',
  },
  {
    sourceRef: 'DeVita NSCLC 2022 (pp.19, 29–31) & Abeloff (pp.12, 37)',
    errorFound: 'DeVita ghi nhầm KN-671="atezolizumab", FLAURA CI 0.37–0.47, CROWN CI 0.19–9.41, KN-042 ≥51%. Abeloff ghi L858R="exon 20", AVAiL OS "131 mo".',
    verifiedTruth: 'Chuẩn: KN-671 = Pembrolizumab; FLAURA 0,37–0,57; CROWN 0,19–0,41; KN-042 ≥1%; L858R = Exon 21; AVAiL 13,1 mo.',
  },
  {
    sourceRef: 'Roadmap IJMS 2025 (p.5) & NCCN Screening v1.2026 (p.33 vs p.50)',
    errorFound: 'Roadmap ghi nhầm SCLC "mepolizumab". NCCN MS-21 ghi NELSON −26%/−39% (bản 2018).',
    verifiedTruth: 'Phải là Atezolizumab; NELSON chính thức (NEJM 2020) là −24% nam / −33% nữ; NCCN v1.2026 siết GGO còn <20 mm (Lung-RADS 1.1 là 30 mm).',
  },
  {
    sourceRef: 'Cui et al. PLOS ONE 2024 (pp.1, 5, 9–13)',
    errorFound: 'Tóm tắt ghi GĐ III 1-yr OS 82,6% (thực ra là gộp III+IV); tráo Fig 3A/3B; nhét nhầm TKI Akamatsu vào gộp ICI.',
    verifiedTruth: 'Số liệu rừng chuẩn cho GĐ III: 1-yr OS 86,2% & 1-yr PFS 68,2%.',
  },
  {
    sourceRef: 'Miao et al. Cancer Commun 2024 (pp.4, 12, 15–16)',
    errorFound: 'Text nói "REVEL" (hình đúng là RECEL); CTONG1103 in nhầm N=272; GEMSTONE-301 text HR 0,55.',
    verifiedTruth: 'Chuẩn: RECEL (erlotinib+RT), EMERGING-CTONG1103 N = 72, GEMSTONE-301 final PFS HR = 0,65.',
  },
  {
    sourceRef: 'PHOI_22.7.25 vs 25.3.25 & CTONG-0901 / Dwyer 2024',
    errorFound: 'Che hộp trắng 3.4.3 FLAURA2; CTONG-0901 ghi N=256 nhưng ô nhánh 280/279 & sai tên "Jang".',
    verifiedTruth: 'CTONG-0901 đúng là 128 vs 128, Yang et al.; Dwyer 2024 tái phát là SAU KHI KẾT THÚC 3 năm bổ trợ.',
  },
  {
    sourceRef: 'Xung đột Phê duyệt Bổ trợ Alectinib VN (PHOI_24.6.25)',
    errorFound: 'BVCR ghi bổ trợ Alectinib (ALINA) & Pembro (KN-091) chưa duyệt tại VN, trong khi slide BVUB liệt kê ALK+ → Alectinib × 2 năm.',
    verifiedTruth: 'Phản ánh khác biệt giữa chỉ định nhãn Bộ Y tế (6/2025) và ứng dụng khuyến cáo quốc tế / BN tự trả tại BVUB.',
  },
  {
    sourceRef: 'Sai lệch Slide Hội thảo 2025 (Batch 5A/5B/6A/6B)',
    errorFound: 'NIPPON copy nhầm ngày 0; KN-189 KRAS G12C tráo nhãn trục X; Dai Table 6 ghi nhầm Pred 0,5 mg/kg cho Độ 1; bảng BVUB ghi tiêu đề mOS nhưng số là mTTF; ECOG 4599 ghi nhầm thể vảy & đưa Pemetrexed vào K vảy.',
    verifiedTruth: 'Toàn bộ con số trong ứng dụng đã hiệu chỉnh theo bài báo gốc: ECOG 4599 là KHÔNG VẢY; CẤM Pemetrexed & Bevacizumab ở K vảy!',
  },
];
