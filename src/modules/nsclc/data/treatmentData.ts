import type { BadgeTone } from '../types';

export interface Stage12Row {
  group: string;
  tone: BadgeTone;
  preferred: string;
  alternativesAndTech: string;
  contraindications: string;
}

export interface SabrOarRow {
  oar: string;
  fx1: string;
  fx3: string;
  fx4: string;
  fx5: string;
}

export interface Stage3CcrtRow {
  component: string;
  standardRec: string;
  pitfallsAndNotes: string;
}

export interface DriverRegimenRow {
  id: string;
  target: string;
  prevalence: string;
  tone: BadgeTone;
  firstLinePreferred: string;
  firstLineOther: string;
  subsequentLine: string;
  cnsToxicityNotes: string;
  vnStatus: string;
}

export interface NonDriverRow {
  stratum: string;
  tone: BadgeTone;
  preferredCat1: string;
  otherUseful: string;
  maintenanceAnd2L: string;
  safetyAlerts: string;
}

export interface SpecialSiteRow {
  scenario: string;
  tone: BadgeTone;
  evidence: string;
  strategy: string;
  safetyCare: string;
}

export const CORE_MULTIMODAL_PRINCIPLES = [
  'Hội chẩn Đa chuyên khoa (MDT) BẮT BUỘC trước khi khởi trị bất kỳ ca nào cân nhắc ≥2 mô thức (Phẫu thuật – Xạ trị – Nội khoa).',
  'Không phân biệt trạng thái HIV (NSCL-1, v1.2026) · Bắt buộc tư vấn cai thuốc lá theo khung 5 A’s và tích hợp Chăm sóc Giảm nhẹ sớm (Temel NEJM 2010 cải thiện cả QoL & OS).',
  'Biomarker Gatekeeping: GĐ IB–IIIB mổ được → EGFR, ALK, PD-L1 · GĐ III không mổ → EGFR (LAURA) + PD-L1 (PACIFIC) · GĐ IV → MGPT (DNA+RNA NGS) + PD-L1 (Cat 1). Cần trị cấp cứu khi chờ NGS: CHỈ truyền hóa chất chu kỳ 1, TẠM HOÃN ICI!',
  'CẢNH BÁO TỬ VONG: Dùng Osimertinib đồng thời hoặc trong vòng ≤ 3 tháng sau ICI làm tăng vọt nguy cơ viêm phổi kẽ (pneumonitis) nặng!',
];

export const STAGE_12_ROWS: Stage12Row[] = [
  {
    group: 'Phẫu thuật GĐ IA (T1, N0)',
    tone: 'emerald',
    preferred: 'Cắt thùy phổi (Lobectomy) qua VATS / RATS hoặc mổ mở + Vét/Lấy mẫu hạch hệ thống',
    alternativesAndTech:
      'Cắt dưới thùy (Segmentectomy ưu tiên hơn Wedge) khuyến cáo mạnh cho u ngoại vi T1ab N0 (≤2 cm) (CALGB 140503 / JCOG0802): C/T ≤0,25 (Segment/Wedge), 0,25–0,5 (Segment), >0,5 (Segment/Lobectomy). Bờ cắt nhu mô BẮT BUỘC ≥2 cm hoặc ≥ đường kính u.',
    contraindications:
      'KHÔNG cắt chêm (wedge) đơn thuần cho u đặc lớn hoặc bờ cắt <2 cm. Vẫn phải lấy mẫu ≥1 trạm N1 & ≥3 trạm N2 và hạch trung thất cao nhất âm tính mới đạt R0.',
  },
  {
    group: 'Phẫu thuật GĐ IB–II (T2a–b N0, T1–3 N1)',
    tone: 'emerald',
    preferred:
      'GĐ II N1 mổ được: Ưu tiên Tân bổ trợ Chemo-IO (nếu EGFR/ALK âm) → Cắt thùy (hoặc Sleeve lobectomy) + Vét hạch. Nếu không tân bổ trợ: Mổ trước → Hóa trị bổ trợ + Đích/IO.',
    alternativesAndTech:
      'Phác đồ Tân bổ trợ Chemo-IO (u ≥4 cm hoặc N+, EGFR/ALK−): Nivolumab + Platinum × 3 ck (CheckMate 816, Cat 1); Pembrolizumab + Cis-doublet × 4 → Pembro 1y (KEYNOTE-671, Cat 1); Durvalumab + Plat × 4 → Durva 12 ck (AEGEAN, Cat 1). MỚI v5.2026 (EGFR+): Tân bổ trợ Osimertinib ± Cis/Carbo-Pem.',
    contraindications:
      'KHÔNG bao giờ đổi loại ICI giữa pha tân bổ trợ và pha bổ trợ! KHÔNG tân bổ trợ Chemo-IO khi có EGFR/ALK+. KHÔNG hóa trị bổ trợ lặp lại nếu đã đủ chu kỳ tân bổ trợ!',
  },
  {
    group: 'Bổ trợ sau Phẫu thuật R0 (NSCL-4, NSCL-E)',
    tone: 'sky',
    preferred:
      'Hóa trị Platinum × 4 ck (IB/IIA nguy cơ cao; IIB–IIIA bắt buộc nếu chưa tân bổ trợ) · Osimertinib 80 mg × 3 năm (EGFR Ex19del/L858R IB–IIIA, Cat 1 ADAURA) · Alectinib 600 mg BID × 2 năm (ALK+ ≥4 cm hoặc N+, Cat 1 ALINA)',
    alternativesAndTech:
      'Bổ trợ IO (EGFR/ALK−, sau hóa trị): Atezolizumab × 1 năm (GĐ II–IIIA PD-L1 ≥1%, Cat 1 IMpower010); Pembrolizumab × 1 năm (IB ≥4 cm–IIIA, Cat 1 KN-091). Hóa chất bổ trợ: Không vảy → Cis+Pem (CHÚ Ý JIPANG: nếu EGFR+, Cis+Vinorelbine OS tốt hơn Cis+Pem, HR 1,93!); Vảy → Cis+Gem hoặc Cis+Docetaxel.',
    contraindications:
      'CHỐNG CHỈ ĐỊNH Xạ trị hậu phẫu (PORT) ở GĐ I–II R0 N0/N1 (PORT làm giảm sống còn!). Chỉ xạ bổ trợ nếu diện cắt R1/R2 không mổ lại được.',
  },
  {
    group: 'Không mổ được / Từ chối mổ (GĐ I–II N0)',
    tone: 'purple',
    preferred: 'Xạ trị Định vị Thân (SABR / SBRT): Liều hiệu dụng sinh học BED ≥ 100 Gy',
    alternativesAndTech:
      'Ngoại vi (<5 cm): 45–60 Gy/3 fx (RTOG 0236: 54 Gy/3 fx, 3y LC 97,6%), 48–55 Gy/4 fx (JCOG 0403), 50–60 Gy/5 fx hoặc 25–34 Gy/1 fx. Trung tâm (≤2 cm cây KPQ) & Siêu trung tâm: bắt buộc 4–10 fx (RTOG 0813: 50–60 Gy/5 fx; LungTech/SUNSET/LUSTRE: 60 Gy/8 fx). IGTA (RFA/MWA/Cryo) nếu u <3 cm không mổ & không SABR được. GĐ II T2b–3 N0 cân nhắc thêm hóa trị bổ trợ.',
    contraindications:
      'TUYỆT ĐỐI CẤM dùng 54–60 Gy / 3 fx cho u trung tâm / siêu trung tâm (nguy cơ ho ra máu/rò khí quản tử vong)! KHÔNG phối hợp ICI thường quy với SABR (KEYNOTE-867 & SWOG S1914 đều thất bại/dừng sớm!).',
  },
];

export const SABR_OAR_CONSTRAINTS: SabrOarRow[] = [
  { oar: 'Tủy sống (Spinal cord)', fx1: '14 Gy', fx3: '18 Gy (6 Gy/fx)', fx4: '26 Gy (6,5 Gy/fx)', fx5: '30 Gy (6 Gy/fx)' },
  { oar: 'Thực quản (Esophagus)', fx1: '15,4 Gy', fx3: '27 Gy (9 Gy/fx)', fx4: '30 Gy (7,5 Gy/fx)', fx5: '105% liều PTV (u trung tâm)' },
  { oar: 'Đám rối cánh tay', fx1: '17,5 Gy', fx3: '24 Gy (8 Gy/fx)', fx4: '27,2 Gy (6,8 Gy/fx)', fx5: '32 Gy (6,4 Gy/fx)' },
  { oar: 'Tim / Màng ngoài tim', fx1: '22 Gy', fx3: '30 Gy (10 Gy/fx)', fx4: '34 Gy (8,5 Gy/fx)', fx5: '105% liều PTV (u trung tâm)' },
  { oar: 'Mạch máu lớn', fx1: '37 Gy', fx3: 'Không quy định', fx4: '49 Gy (12,25 Gy/fx)', fx5: '105% liều PTV (u trung tâm)' },
  { oar: 'Khí quản & Phế quản gốc', fx1: '20,2 Gy', fx3: '30 Gy (10 Gy/fx)', fx4: '34,8 Gy (8,7 Gy/fx)', fx5: '105% liều PTV (u trung tâm)' },
  { oar: 'Xương sườn / Da / Dạ dày', fx1: 'Sườn 30 / Da 26 / Dạ dày 12,4 Gy', fx3: 'Sườn 30 / Da 24 Gy', fx4: 'Sườn 40 / Da 36 / Dạ dày 27,2 Gy', fx5: 'Da 32 Gy (6,4 Gy/fx)' },
];

export const STAGE_3_MDT_GROUPS = [
  {
    name: 'Nhóm Xanh — Phẫu thuật được (Resectable)',
    tone: 'emerald' as BadgeTone,
    criteria: 'T3N0–1, T4N0–1 cắt trọn en-bloc, hoặc N2a đơn trạm không cồng kềnh (<3 cm) chỉ cần cắt thùy (không cắt toàn bộ phổi). Khảo sát NCCN 2024: 100% đồng ý mổ N2 đơn trạm <3 cm, chỉ 27% nếu đa trạm ≥3 cm.',
    plan: 'EGFR/ALK−: Tân bổ trợ Chemo-IO 3–4 ck (Nivo/Pembro/Durva) → Mổ R0 → IO đủ 1 năm. EGFR+: Tân bổ trợ Osi ± Chemo HOẶC Mổ → Hóa trị + Osimertinib 3 năm (ADAURA). ALK+: Mổ → Alectinib 2 năm (ALINA).',
  },
  {
    name: 'Nhóm Đặc biệt — Đỉnh phổi / Pancoast (T3–4 N0–1)',
    tone: 'amber' as BadgeTone,
    criteria: 'U rãnh đỉnh phổi (Superior Sulcus) xâm lấn thành ngực/đám rối cánh tay (NSCL-6). Cần MRI cột sống/lỗ vào ngực.',
    plan: 'cCRT Tiền phẫu (45–54 Gy + Cisplatin/Etoposide × 2 ck) → Đánh giá lại → Phẫu thuật + 2 ck bổ trợ (OS 5 năm ~40%–62,6%; Osi nếu EGFR+). Nếu không mổ được: xạ đủ 60–70 Gy + Durvalumab / Osimertinib củng cố.',
  },
  {
    name: 'Nhóm Đen — Không phẫu thuật được (Unresectable)',
    tone: 'rose' as BadgeTone,
    criteria: 'N2 đa trạm cồng kềnh, T4N2 không đạt R0, mọi N3 (IIIB/IIIC), hoặc phải cắt toàn bộ phổi sau CRT cảm ứng (tử vong cao INT-0139).',
    plan: 'Đủ đk (PS 0–1, FEV1/DLCO ≥40%, CrCl ≥60): cCRT chuẩn 60–66 Gy IMRT/VMAT + Platinum (KHÔNG hóa trị củng cố) → ≤42 ngày không PD: Osimertinib đến PD (LAURA, Cat 1 nếu EGFR+) HOẶC Durvalumab 12 tháng (PACIFIC, Cat 1; ESMO yêu cầu PD-L1 ≥1%). Yếu → sCRT → cân nhắc Durva/Osi.',
  },
];

export const STAGE_3_CCRT_ROWS: Stage3CcrtRow[] = [
  {
    component: 'Kỹ thuật & Trường chiếu Xạ',
    standardRec:
      'IMRT / VMAT ưu tiên hơn 3D-CRT (RTOG 0617: giảm viêm phổi ≥G3 từ 7,9% → 3,5%, P=0,039; giảm tụt QoL 21% vs 46%). Involved-Field RT (IFRT) dựa PET-CT (bỏ ENI — PET-Plan giảm tiến triển tại chỗ 14% vs 29%). Quản lý di động hô hấp 4D-CT.',
    pitfallsAndNotes:
      'Kéo dài thời gian xạ làm giảm mOS 22,7 → 18,6 thg (p<0,0001); bỏ hóa trị giảm mOS 24,3 → 9,6 thg. Lưu ý EDIC (xạ tiết kiệm lympho bào để bảo toàn hiệu quả Durvalumab).',
  },
  {
    component: 'Liều Xạ Triệt căn, Tiền phẫu & PORT',
    standardRec:
      'Triệt căn cCRT: 60–70 Gy (chuẩn 60–66 Gy / 30–33 fx, hoàn tất ≤7 tuần). Tiền phẫu Pancoast: 45–54 Gy (>54–60 Gy tăng bục mỏm PQ!). PORT (chỉ R1/R2 hoặc N2 nguy cơ cao): 50–54 Gy (R0), 54–60 Gy (ECE/R1), 60–70 Gy (R2).',
    pitfallsAndNotes:
      'CẤM tăng liều thường quy lên 74 Gy (RTOG 0617: mOS tụt 28,7 → 20,3 thg, viêm thực quản nặng 21% vs 7%, độc tim!). KHÔNG dùng PORT thường quy cho pN2 R0 (Lung ART & PORT-C âm tính; 52% tử vong Lung ART do độc tim 3D-CRT).',
  },
  {
    component: 'Phác đồ Hóa chất Đồng thời (NSCL-F)',
    standardRec:
      'Không vảy (Preferred): Carbo AUC 5 + Pem 500 q21d × 4 ck HOẶC Cis 75 + Pem 500 q21d × 3 ck (PROCLAIM: hạ BC hạt ≥G3 24,4% vs 44,5%). Mọi mô học/Vảy: Carbo AUC 2 + Paclitaxel 45–50 mg/m² hàng tuần; Cis 50 N1,8,29,36 + Etoposide 50 N1–5,29–33.',
    pitfallsAndNotes:
      'TUYỆT ĐỐI KHÔNG hóa trị củng cố sau cCRT trước Durvalumab/Osimertinib (KCSG-LU05-04: không tăng OS, tăng viêm phổi). Tại VN có thể dùng Vinorelbine (uống/IV) + Cisplatin (SOCCAR/GILT).',
  },
  {
    component: 'Giới hạn Liều OAR Chuẩn (cCRT 30–35 fx)',
    standardRec:
      'Phổi: V20 ≤35–40% (bắt buộc <35%, lý tưởng <25% nếu ≥70t/taxane/FEV1-DLCO <50%), MLD ≤20 Gy (<18 Gy giảm RP ≥G2 19%→2,2%). Tim: V40 ≤20%, Mean ≤20 Gy (QUANTEC <26 Gy). Thực quản: Mean ≤34 Gy, Max ≤105%, V60 ≤17%. Tủy sống: Max ≤50 Gy. Đám rối cánh tay: Median ≤69 Gy.',
    pitfallsAndNotes:
      'Nếu ILD nền hoặc u quá lớn vượt ngưỡng OAR / xẹp phổi: cân nhắc 1–2 ck hóa trị cảm ứng thu nhỏ thể tích rồi tái lập kế hoạch; không an toàn → điều trị toàn thân.',
  },
];

export const STAGE_4_DRIVER_ROWS: DriverRegimenRow[] = [
  {
    id: 'egfr-classical',
    target: 'EGFR Ex19del / L858R',
    prevalence: '~85–90% EGFRm · ~32–39% LUAD VN',
    tone: 'emerald',
    firstLinePreferred:
      'Osimertinib 80 mg QD (Cat 1) · Osimertinib + Pem + Carbo/Cis (FLAURA2, Cat 1) · Amivantamab (IV/SC) + Lazertinib (MARIPOSA, Cat 1)',
    firstLineOther: 'Afatinib, Dacomitinib (chưa duyệt VN), Erlotinib (± Bev/Ram cho L858R), Gefitinib, Lazertinib đơn trị.',
    subsequentLine:
      'Sau 1G/2G: XN T790M (Cat 1) → T790M+: Osimertinib (Cat 1) · Sau Osi: Tái sinh thiết (loại SCLC ~6%) + NGS. Ít ổ/Não: SABR/SRS + tiếp TKI. Đa ổ: Amivantamab + Carbo + Pem (MARIPOSA-2, Preferred Cat 1), Dato-DXd, Sac-TMT; nếu MET amp CN ≥10: Osi + Capmatinib/Tepotinib.',
    cnsToxicityNotes:
      'L858R/di căn não-gan/TP53/ctDNA+: ưu tiên tăng cường FLAURA2 hoặc MARIPOSA. Dùng Ami+Laz BẮT BUỘC: kháng đông dự phòng VTE (37% vs 9%) + SKIPPirr + COCOON. Màng não mềm: Osi 160 mg/ngày (BLOOM).',
    vnStatus: 'VN duyệt: Gefitinib, Erlotinib, Afatinib, Osimertinib đơn trị (1L, 2L T790M+, ADAURA). Chưa duyệt 1L FLAURA2/MARIPOSA (dữ liệu 2025).',
  },
  {
    id: 'egfr-uncommon',
    target: 'EGFR Hiếm (G719X, S768I, L861Q)',
    prevalence: '~10% EGFRm',
    tone: 'sky',
    firstLinePreferred: 'Afatinib (mạnh ở G719X 77,8% & S768I 100%) HOẶC Osimertinib (mạnh ở L861Q 78%, mPFS 15,2 thg)',
    firstLineOther: 'Dacomitinib, Erlotinib, Gefitinib.',
    subsequentLine: 'Như nhánh cổ điển tương ứng + Dato-DXd bước sau (không vảy).',
    cnsToxicityNotes: 'Đột biến kép (vd G719X+S768I tại BVUB đạt mTTF 20,7 thg với Afatinib).',
    vnStatus: 'Afatinib & Osimertinib đều sẵn có tại Việt Nam (RWE 9 trung tâm VN N=343 rất tốt).',
  },
  {
    id: 'egfr-ex20ins',
    target: 'EGFR Exon 20 insertion',
    prevalence: '4–12% EGFRm · ~2% NSCLC',
    tone: 'purple',
    firstLinePreferred: 'Amivantamab (IV/SC) + Carboplatin + Pemetrexed (PAPILLON, Cat 1, không vảy)',
    firstLineOther: 'Phác đồ hóa trị toàn thân (thực tế VN khi chưa duyệt 1L Ami).',
    subsequentLine:
      'Sau 1L Ami+Chemo → Sunvozertinib hoặc hóa chất. Sau 1L Hóa trị → Amivantamab đơn trị (CHRYSALIS) hoặc Sunvozertinib (WU-KONG1B) → Dato-DXd.',
    cnsToxicityNotes:
      'TKI 1–3G kháng nguyên phát (ORR 6–9%), trừ biến thể p.A763_Y764insFQEA/LQEA! PCR bỏ sót 51,4% → bắt buộc NGS.',
    vnStatus: 'Amivantamab đơn trị Bước 2+ Ex20ins ĐÃ DUYỆT tại VN (QĐ 284/QĐ-QLD ngày 03/06/2025). 1L PAPILLON chưa duyệt.',
  },
  {
    id: 'alk',
    target: 'ALK Gene Fusion',
    prevalence: '~5% NSCLC · ~30% di căn não nền',
    tone: 'emerald',
    firstLinePreferred:
      'Tất cả Cat 1 Preferred (PS 0–4): Lorlatinib (CROWN 5y PFS 60%, icCR 71%) · Alectinib (ALEX mOS 81,1 thg) · Brigatinib · Ensartinib',
    firstLineOther: 'Cat 1 hữu ích: Ceritinib (ASCEND-4/8: 450 mg cùng ăn), Crizotinib (PROFILE 1014).',
    subsequentLine:
      'Sau Crizotinib → ALK-TKI 2G/3G. Sau 2G (Alec/Brig/Ceri) → Lorlatinib (đánh G1202R & L1196M; VÔ HIỆU đột biến kép L1196M+G1202R!). Đa ổ kháng tiếp → Hóa chất.',
    cnsToxicityNotes:
      'Lorlatinib: mỡ máu ≥G3 72% (dùng statin ít qua CYP3A4: pitavastatin/pravastatin/rosuvastatin), nhận thức 21%, thần kinh ngoại biên 34%. Brigatinib: EOPE (tăng liều 90→180 mg sau 7 ngày). Alectinib: tăng CK, chậm nhịp xoang.',
    vnStatus: 'VN chỉ lưu hành Ceritinib & Alectinib (100% tự chi trả, chưa BHYT). Crizotinib/Brigatinib/Ensartinib/Lorlatinib chưa lưu hành.',
  },
  {
    id: 'ros1',
    target: 'ROS1 Gene Fusion',
    prevalence: '~1–2% NSCLC (VN 2,9%)',
    tone: 'sky',
    firstLinePreferred:
      'Taletrectinib (TRUST: ORR 88,8%, mPFS 45,6 thg) · Repotrectinib (TRIDENT-1: ORR 79%, mPFS 35,7 thg) · Entrectinib · Crizotinib',
    firstLineOther: 'Hoàn tất hoặc chuyển ngay sang ROS1-TKI nếu phát hiện lúc đang hóa trị 1L.',
    subsequentLine:
      'Repotrectinib / Taletrectinib / Lorlatinib (Repotrectinib & Taletrectinib đánh được ROS1 G2032R với ORR 59%–61,5%!).',
    cnsToxicityNotes: 'Repotrectinib/Entrectinib: chóng mặt, loạn vị giác, dị cảm. Taletrectinib: tiêu chảy, men gan (ít độc CNS).',
    vnStatus: 'Các ROS1-TKI thế hệ mới chưa lưu hành rộng tại Việt Nam (2025).',
  },
  {
    id: 'ret',
    target: 'RET Gene Fusion',
    prevalence: '~1–2% NSCLC',
    tone: 'sky',
    firstLinePreferred: 'Selpercatinib (LIBRETTO-431, Cat 1: mPFS 24,8 vs 11,2 thg, icORR 82%) · Pralsetinib (ARROW, Cat 2A)',
    firstLineOther: 'Tiếp tục xong hóa trị hoặc chuyển ngay Selpercatinib/Pralsetinib.',
    subsequentLine: 'Hóa chất toàn thân hoặc Cabozantinib. CẤM đổi chéo Selpercatinib ↔ Pralsetinib khi kháng!',
    cnsToxicityNotes: 'Tăng HA, tăng AST/ALT, kéo dài QTc (Selpercatinib), giảm BC hạt/ILD (Pralsetinib), tràn dịch dưỡng chấp.',
    vnStatus: 'Selpercatinib / Pralsetinib chưa lưu hành tại Việt Nam (2025).',
  },
  {
    id: 'braf',
    target: 'BRAF V600E',
    prevalence: '~1–2% LUAD',
    tone: 'amber',
    firstLinePreferred: 'Dabrafenib + Trametinib (1L ORR 63,9%) · Encorafenib + Binimetinib (PHAROS: 1L ORR 75%, mOS 47,6 thg)',
    firstLineOther: 'Dabrafenib/Vemurafenib đơn trị (nếu không dung nạp phối hợp) hoặc Hóa chất ± IO.',
    subsequentLine: 'Hóa chất ± Miễn dịch (BRAF liên quan hút thuốc đáp ứng ICI khá hơn EGFR/ALK).',
    cnsToxicityNotes: 'Dab+Tram: Sốt cao (pyrexia) hay gặp nhất (tạm ngưng cả 2 + hạ sốt/steroid ngắn). Enco+Bini: buồn nôn, tiêu chảy, bệnh võng mạc thanh dịch.',
    vnStatus: 'Chưa sẵn có rộng/chưa BHYT tại Việt Nam (2025).',
  },
  {
    id: 'metex14',
    target: 'MET Exon 14 Skipping',
    prevalence: '3–4% LUAD (giàu thể Sarcomatoid)',
    tone: 'purple',
    firstLinePreferred: 'Capmatinib (GEOMETRY: 1L ORR 68%, mPFS 12,4 thg) · Tepotinib (VISION: 1L ORR 57,3%, mOS 21,3 thg)',
    firstLineOther: 'Crizotinib (hữu ích một số hoàn cảnh) hoặc Hóa chất ± IO.',
    subsequentLine: 'Hóa chất ± Miễn dịch. CẤM đổi chéo Capmatinib ↔ Tepotinib khi kháng!',
    cnsToxicityNotes: 'Phù ngoại biên rõ rệt, buồn nôn, TĂNG CREATININE GIẢ (ức chế bài tiết ống thận → kiểm tra Cystatin C trước khi chẩn đoán suy thận thật!).',
    vnStatus: 'Capmatinib / Tepotinib chưa lưu hành tại Việt Nam (2025).',
  },
  {
    id: 'ntrk',
    target: 'NTRK1/2/3 Gene Fusion',
    prevalence: '~0,2% NSCLC',
    tone: 'emerald',
    firstLinePreferred: 'Entrectinib (icORR 64,3%, mOS 41,5 thg) · Larotrectinib (mPFS 35,4 thg) · Repotrectinib',
    firstLineOther: 'Yêu cầu RNA-NGS để không bỏ sót NTRK1/3.',
    subsequentLine: 'Repotrectinib (dùng được sau Entrectinib/Larotrectinib nhờ vượt đột biến solvent-front!) hoặc Hóa chất ± IO.',
    cnsToxicityNotes: 'Chóng mặt, mất điều hòa, tăng cân, hội chứng cai đau (withdrawal pain) khi ngừng thuốc.',
    vnStatus: 'Chưa lưu hành rộng tại Việt Nam (2025).',
  },
  {
    id: 'her2-mut',
    target: 'ERBB2 (HER2) Đột biến TKD',
    prevalence: '~2–5% NSCLC (Ex20ins YVMA 68%)',
    tone: 'purple',
    firstLinePreferred: 'MỚI NCCN v5.2026: Zongertinib (Beamion LUNG-1: 1L ORR 77%) HOẶC Hóa trị ± IO',
    firstLineOther: 'Zongertinib & Sevabertinib duyệt riêng cho đột biến vùng kinase TKD.',
    subsequentLine:
      'Preferred Bước 2+: T-DXd (DESTINY-Lung01 ORR 55%), Zongertinib (ORR 71%, mPFS 12,4 thg), Sevabertinib (SOHO-01 TKD ORR 70%, sau ADC 38%). CẤM đổi chéo Zongertinib ↔ Sevabertinib!',
    cnsToxicityNotes: 'T-DXd gây ILD rất cao (~26% ở 6,4 mg/kg → chuẩn hóa 5,4 mg/kg hạ ILD ~5%). Sevabertinib: tiêu chảy 84–91%.',
    vnStatus: 'T-DXd/Zongertinib/Sevabertinib chưa lưu hành rộng cho NSCLC tại Việt Nam (2025).',
  },
  {
    id: 'kras-g12c',
    target: 'KRAS G12C',
    prevalence: '~13% Phương Tây · ~9–20% KRAS chung VN',
    tone: 'orange',
    firstLinePreferred: 'Bước 1 theo PD-L1 (IO ± Hóa trị) — CHƯA dùng KRAS TKI ở bước 1!',
    firstLineOther: 'Chống chỉ định IO → Bộ đôi Platinum.',
    subsequentLine:
      'Bước 2+: Sotorasib (CodeBreaK 200: mPFS 5,6 vs 4,5 thg) HOẶC Adagrasib (KRYSTAL-12: mPFS 5,5 vs 3,8 thg, icORR 24%). CẤM đổi chéo Sotorasib ↔ Adagrasib!',
    cnsToxicityNotes: 'CẢNH BÁO: Viêm gan độ 3–4 nặng nếu dùng Sotorasib quá gần ngay sau ICI! Chỉ nhắm đúng p.G12C (không dùng G12D/G12V).',
    vnStatus: 'Sotorasib / Adagrasib chưa lưu hành tại Việt Nam (2025).',
  },
  {
    id: 'nrg1-and-ihc',
    target: 'NRG1 Fusion & 2 Đích IHC mới (HER2 3+ / c-Met 3+)',
    prevalence: 'NRG1 <1% · IHC bước 2+ (NSCL-K 5)',
    tone: 'purple',
    firstLinePreferred: 'NRG1: Hóa trị ± IO bước 1 (bắt buộc RNA-NGS).',
    firstLineOther: 'HER2 IHC 3+ (tiêu chuẩn dạ dày, mọi mô học) · c-Met IHC 3+ ≥50% (clone SP44, EGFR WT, không vảy).',
    subsequentLine:
      'NRG1 2L+: Zenocutuzumab-zbco (ORR 29%, mDoR 12,7 thg, G3–4 chỉ 7%) · HER2 IHC 3+ 2L+: T-DXd · c-Met IHC 3+ ≥50% 2L+: Telisotuzumab vedotin-tllv (LUMINOSITY: ORR 34,6%, mOS 14,6 thg).',
    cnsToxicityNotes: 'Telisotuzumab vedotin: bệnh thần kinh ngoại biên cảm giác, phù ngoại biên, ILD 9,9–10,5%, bất thường giác mạc.',
    vnStatus: 'Các thuốc đích mới này chưa lưu hành tại Việt Nam (2025).',
  },
];

export const STAGE_4_NON_DRIVER_ROWS: NonDriverRow[] = [
  {
    stratum: 'PD-L1 ≥ 50% (PS 0–2)',
    tone: 'emerald',
    preferredCat1:
      'Đơn trị ICI (ít độc nhất; ưu tiên ≥75 tuổi): Pembrolizumab, Atezolizumab, Cemiplimab-rwlc (cả dạng SC). HOẶC Phối hợp Hóa-ICI (nếu u lớn/triệu chứng nặng/di căn gan-não): Platinum+Pem+Pembro/Cemi (Không vảy) · Carbo+Pac/nab-Pac+Pembro/Cemi (Vảy).',
    otherUseful: 'ABCP (IMpower150, không vảy) · Nivo+Ipi ± 2 ck (CM-227/9LA) · Durva+Treme+Chemo (POSEIDON, Cat 2B ở ≥50%).',
    maintenanceAnd2L: 'Duy trì IO tối đa 2 năm. Sau IO đơn → Bộ đôi Platinum. Sau Hóa-ICI → Docetaxel ± Ramucirumab (REVEL), Gemcitabine, Pemetrexed.',
    safetyAlerts: 'KHÔNG tái thử thách (re-challenge) bằng thuốc kháng PD-1/PD-L1 khác khi đã tiến triển ngay trên ICI trước đó!',
  },
  {
    stratum: 'PD-L1 1%–49% (PS 0–2)',
    tone: 'amber',
    preferredCat1:
      'Không vảy: Carbo/Cis + Pemetrexed + Pembrolizumab (KN-189) hoặc Cemiplimab (EMPOWER-Lung 3). Vảy: Carbo + Paclitaxel/nab-Pac + Pembrolizumab (KN-407) hoặc Cemiplimab.',
    otherUseful: 'ABCP (IMpower150), Atezo+Carbo+nab-Pac (IMpower130), Nivo+Ipi ± 2 ck (Cat 1), Durva+Treme+Chemo (Cat 1), Pembro đơn trị (Cat 2B khi chống chỉ định tuyệt đối hóa chất).',
    maintenanceAnd2L: 'Không vảy: duy trì Pem ± ICI (tối đa 2 năm IO). Vảy: duy trì ICI tối đa 2 năm (Gemcitabine Cat 2B).',
    safetyAlerts: 'CẤM Pemetrexed & Bevacizumab ở LUSC (Pemetrexed giảm OS; Bevacizumab gây ho ra máu tử vong ~1,2%)! Tránh Cisplatin ở PS ≥2.',
  },
  {
    stratum: 'PD-L1 < 1% Âm tính (PS 0–2)',
    tone: 'sky',
    preferredCat1:
      'Không vảy: Carbo/Cis + Pem + Pembrolizumab (KN-189 nhóm <1% HR OS 0,52!) hoặc Cemiplimab. Vảy: Carbo + Pac/nab-Pac + Pembrolizumab hoặc Cemiplimab.',
    otherUseful:
      'NỔI BẬT SINH HỌC (STK11 / KEAP1): Nivo + Ipi + 2 ck (CM-9LA: 5y OS <1% đạt 22% vs 8%) HOẶC Durva + Treme + Chemo (POSEIDON đảo ngược kháng STK11/KEAP1/KRAS!). CM-227 (<1% 5y OS 19% vs 7%).',
    maintenanceAnd2L: 'Hóa trị chuẩn chỉ 4 chu kỳ (tối đa 6 ck nếu đáp ứng tốt — kéo dài thêm chỉ tăng độc thần kinh, không tăng OS).',
    safetyAlerts: 'CẢNH BÁO TỬ VONG NIPPON/JCOG2007: Dual ICI + Hóa trị không đúng phác đồ gây tử vong liên quan điều trị 7,5% vs 2,1% (viêm phổi/viêm cơ tim/sốc NK)! Chỉ tuân thủ chuẩn CM-9LA (2 ck) hoặc POSEIDON.',
  },
  {
    stratum: 'PS 2–4 · Không dùng ICI · Đời thực Việt Nam',
    tone: 'orange',
    preferredCat1:
      'PS 2: Carboplatin + Pemetrexed (mOS 9,3 vs 5,3 thg) hoặc Paclitaxel hàng tuần + Carbo hàng tháng (10,3 vs 6,2 thg ở 70–89t). PS 3–4: BSC hoặc Atezolizumab đơn trị (PS 3, IPSOS: mOS 10,3 vs 9,2 thg, G3–4 AE 16,3% vs 33,3%).',
    otherUseful:
      'Chuẩn VN: Vinorelbine (IV/uống) + Cis/Carbo (GLOB 3/FRAME). BVUB Nội 2 Phác đồ 5.4 (yếu/PS ≥2): Vinorelbine uống Metronomic 50 mg cách ngày (3 lần/tuần × 12 tuần; DCR 58–69%, mOS 7–12 thg, rất ít độc).',
    maintenanceAnd2L: 'Bước 2 (chưa dùng IO): Nivo / Atezo / Pembro (PD-L1 ≥1%) — Cat 1, vượt Docetaxel & giảm G3–4 AE còn 10–15% vs 43–55%.',
    safetyAlerts: 'TUYỆT ĐỐI KHÔNG dùng Necitumumab (NCCN bỏ phiếu 100% loại bỏ). Bevacizumab KHÔNG dùng cho tuổi >75 (không tăng OS) hoặc mới ho ra máu!',
  },
];

export const SPECIAL_SITES_ROWS: SpecialSiteRow[] = [
  {
    scenario: 'Di căn Ít ổ (Oligometastasis, ≤3–5 ổ, PS 0–2)',
    tone: 'emerald',
    evidence:
      'Không đích: Gomez Ph II (mOS 41,2 vs 17,0 thg), Iyengar (mPFS 9,7 vs 3,5 thg), SABR-COMET (OS HR 0,50). EGFR+: SINDAS (25,5 vs 17,4), NROG-002 (34,4 vs 26,2), NorthStar ESMO 2025 (Osi±LCT: mPFS 25,3 vs 17,5 thg!).',
    strategy:
      'Ổ não đơn/ít: SRS đơn thuần hoặc Mổ + SRS hố mổ. Hệ thống không tiến triển → Điều trị triệt căn lồng ngực (PT/SABR/cCRT) + SABR/PT/IGTA tất cả ổ ngoài lồng ngực.',
    safetyCare: 'Oligoprogression (≤3–5 ổ khi đang kiểm soát trên TKI/ICI): GIỮ NGUYÊN thuốc toàn thân + SABR/SRS ổ tiến triển (CURB: mPFS 10,0 vs 2,2 thg).',
  },
  {
    scenario: 'Di căn Não (30%–50% NSCLC) & Màng não mềm',
    tone: 'purple',
    evidence:
      'RCT Brown (1–3 ổ): SRS+WBRT làm suy giảm nhận thức sau 3 tháng tới 91,7% vs 63,5% ở SRS đơn thuần (P<0,001) mà KHÔNG tăng OS! QUARTZ (PS kém): WBRT không hơn BSC+Dexa (HR 1,06).',
    strategy:
      '1–3 ổ não: SRS đơn thuần là chuẩn vàng! Đa ổ bắt buộc WBRT: dùng HA-WBRT (bảo vệ hồi hải mã) + Memantine. Đích xuyên não tốt (Osi, Alectinib, Lorlatinib, Repotrectinib, Selpercatinib): cân nhắc TKI trước nếu không triệu chứng + theo dõi MRI sát. Màng não mềm: Osimertinib 160 mg/ngày (BLOOM).',
    safetyCare: 'SRS ĐỒNG THỜI ICI tăng 1y OS 64,7% vs 51,6% (p=0,00027) mà không tăng độc thần kinh, cần theo dõi phù não/hoại tử tia xạ (radionecrosis).',
  },
  {
    scenario: 'Di căn Xương & Chèn ép Tủy',
    tone: 'amber',
    evidence: 'Denosumab vs Zoledronic acid: mOS NSCLC 9,5 vs 8 tháng; cả 2 đều giảm biến cố xương (SRE).',
    strategy:
      'Nguy cơ gãy xương chịu lực: cố định chỉnh hình trước + Xạ giảm đau (8 Gy/1 fx hoặc 20–30 Gy; NCCN lưu ý SBRT 12–16 Gy/1 fx xương ngoài cột sống giảm đau vượt 30 Gy/10 fx). Denosumab 120 mg SC q4w hoặc Zoledronic IV.',
    safetyCare: 'Bổ sung Canxi + Vitamin D và khám Răng miệng trước khởi trị để phòng ONJ & hạ canxi máu nặng.',
  },
  {
    scenario: 'Tràn dịch Màng phổi / Màng tim Ác tính (M1a) & Cấp cứu Ngực',
    tone: 'rose',
    evidence: '90%–95% dịch tiết/máu không rõ nguyên nhân ở BN K phổi là ác tính dù tế bào học lần đầu âm.',
    strategy:
      'Tràn dịch màng phổi tái lập: Gây dính màng phổi (bột talc) hoặc Catheter dẫn lưu ngoại trú + Điều trị hệ thống GĐ IV. Tràn dịch màng tim: chọc hút cấp cứu / mở cửa sổ màng tim. SVCO/tắc PQ/ho máu sét đánh: Stent SVC/PQ ± Xạ 30–45 Gy / laser / nút mạch phế quản.',
    safetyCare: 'Tuyệt đối KHÔNG chần chừ chờ phẫu thuật khi đã xác định M1a — chuyển ngay điều trị toàn thân GĐ IV!',
  },
];
