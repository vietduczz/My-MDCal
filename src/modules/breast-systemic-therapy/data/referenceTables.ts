import type { Tone } from '../types';

export const MENOPAUSE_CRITERIA_BINVO = {
  criteria: [
    'Đã phẫu thuật cắt 2 buồng trứng trước đó.',
    'Tuổi ≥ 60.',
    'Tuổi < 60 và vô kinh ≥ 12 tháng (KHÔNG do hóa trị, Tamoxifen, Toremifene hoặc thuốc ức chế buồng trứng OFS) VÀ nồng độ FSH + Estradiol trong ngưỡng mãn kinh.',
    'Tuổi < 60, đang dùng Tamoxifen hoặc vô kinh ≥ 12 tháng sau hóa trị VÀ FSH + Estradiol trong ngưỡng mãn kinh trên các lần định lượng lặp lại.',
  ],
  warning:
    'KHÔNG thể xác định tình trạng mãn kinh khi đang dùng OFS. Vô kinh ≥ 12 tháng sau hóa trị đơn thuần KHÔNG đủ kết luận mãn kinh (đặc biệt ở BN < 40 tuổi) → không dùng AI đơn trị nếu chưa khẳng định bằng xét nghiệm FSH + Estradiol lặp lại!',
};

export const MOLECULAR_SUBTYPE_TABLE = [
  {
    subtype: 'HR+ / HER2−',
    tone: 'emerald' as Tone,
    nccnDef:
      'ER ≥ 1% và/hoặc PR ≥ 1% (Lưu ý ER 1–10% là ER-low-positive, hành xử gần giống TNBC); HER2 âm tính (IHC 0/Null, 0+/Ultralow, 1+, hoặc 2+/ISH−).',
    stGallenByt: [
      'Lòng ống A: ER+, HER2−, Ki-67 thấp (≤ 10–14%), PR cao (≥ 20%).',
      'Lòng ống B (HER2−): ER+, HER2−, Ki-67 cao (≥ 20–30%) hoặc PR thấp (< 20%).',
    ],
    meaning:
      'Nền tảng là Nội tiết ± Hóa trị / CDK4/6i / Đích (PIK3CA, AKT1/PTEN, ESR1, gBRCA). Ở GĐ IV: HER2-low (1+/2+ISH−) và HER2-ultralow (0+) đủ điều kiện dùng T-DXd.',
  },
  {
    subtype: 'HR+ / HER2+',
    tone: 'violet' as Tone,
    nccnDef:
      'ER/PR ≥ 1% VÀ HER2 IHC 3+ hoặc ISH+ (Nhóm 1; hoặc Nhóm 2–4 kèm IHC 3+ / Nhóm 3 kèm IHC 2+).',
    stGallenByt: ['Lòng ống B (HER2+): ER+, HER2+, Ki-67 & PR bất kỳ.'],
    meaning: 'Phối hợp 3 trụ cột: Hóa trị + Kháng HER2 + Nội tiết.',
  },
  {
    subtype: 'HR− / HER2+',
    tone: 'violet' as Tone,
    nccnDef: 'ER < 1%, PR < 1% VÀ HER2+ (IHC 3+ hoặc ISH+).',
    stGallenByt: ['HER2 dương tính (không lòng ống).'],
    meaning: 'Hóa trị + Kháng HER2 (Trastuzumab ± Pertuzumab / ADC).',
  },
  {
    subtype: 'HR− / HER2− (TNBC)',
    tone: 'rose' as Tone,
    nccnDef: 'ER < 1%, PR < 1%, HER2− (0/Null, 0+, 1+, 2+/ISH−).',
    stGallenByt: ['Bộ ba âm tính (TNBC).'],
    meaning:
      'Hóa trị ± Miễn dịch (Pembrolizumab) / ADC (SG, Dato-DXd, T-DXd nếu HER2-low) / PARPi (nếu gBRCA1/2+).',
  },
];

export const UPFRONT_ADJUVANT_ROWS = [
  {
    subtype: 'HR+ / HER2+',
    tone: 'violet' as Tone,
    stage: 'pT1a (≤ 0,5 cm), pN0',
    regimens: [
      'Cân nhắc Nội tiết bổ trợ đơn thuần',
      'HOẶC cân nhắc Hóa trị + Trastuzumab (Cat 2B) + Nội tiết (lợi ích kháng HER2 rất nhỏ ở T1mi < 1 mm)',
    ],
  },
  {
    subtype: 'HR+ / HER2+',
    tone: 'violet' as Tone,
    stage: 'pT1a pN1mi hoặc pT1b (0,6–1,0 cm) pN0/N1mi',
    regimens: [
      'Nội tiết bổ trợ',
      'HOẶC Hóa trị (ưu tiên Paclitaxel + Trastuzumab 12 tuần — APT) + Nội tiết',
    ],
  },
  {
    subtype: 'HR+ / HER2+',
    tone: 'violet' as Tone,
    stage: 'pT1c–pT3 (> 1 cm), pN0/N1mi',
    regimens: [
      'Hóa trị + Trastuzumab (Cat 1) (± Pertuzumab cho pT2–T3) + Nội tiết',
    ],
  },
  {
    subtype: 'HR+ / HER2+',
    tone: 'violet' as Tone,
    stage: 'pN+ (≥ 1 hạch > 2 mm)',
    regimens: [
      'Hóa trị + Pertuzumab + Trastuzumab (Cat 1 Preferred — APHINITY) + Nội tiết',
      'HOẶC Hóa trị + Trastuzumab (Cat 1) + Nội tiết',
      'Cân nhắc Neratinib 1 năm sau Trastuzumab ở HR+/HER2+ nguy cơ cao',
    ],
  },
  {
    subtype: 'HR+ / HER2− (Đã mãn kinh)',
    tone: 'emerald' as Tone,
    stage: 'pT1a, pN0',
    regimens: ['Cân nhắc Nội tiết bổ trợ (Cat 2B)'],
  },
  {
    subtype: 'HR+ / HER2− (Đã mãn kinh)',
    tone: 'emerald' as Tone,
    stage: 'pT1b–T3 (> 0,5 cm) hoặc pN1mi hoặc pN1 (1–3 hạch)',
    regimens: [
      'Khuyến cáo mạnh Oncotype DX 21 gen (Cat 1): RS < 26 → Nội tiết đơn thuần (TAILORx/RxPONDER)',
      'RS ≥ 26 → Hóa trị → Nội tiết (Cat 1)',
      'Nếu không làm XN gen (BYT QĐ 3128): Lòng ống A nguy cơ thấp → Nội tiết · Lòng ống B (Ki-67 cao, PR thấp, G3, LVI) → Hóa trị → Nội tiết',
      'Xem xét thêm Abemaciclib (2 năm) hoặc Ribociclib (3 năm) nếu đủ tiêu chí',
    ],
  },
  {
    subtype: 'HR+ / HER2− (Đã mãn kinh)',
    tone: 'emerald' as Tone,
    stage: 'pN2–pN3 (≥ 4 hạch)',
    regimens: [
      'Hóa trị → Nội tiết (Cat 1)',
      'Xem xét thêm Abemaciclib (2 năm) hoặc Ribociclib (3 năm)',
      'Xem xét Olaparib 1 năm nếu gBRCA1/2(+) (KHÔNG dùng đồng thời CDK4/6i)',
    ],
  },
  {
    subtype: 'HR+ / HER2− (Chưa mãn kinh)',
    tone: 'sky' as Tone,
    stage: 'pT1b–T3, pN0',
    regimens: [
      'Oncotype DX RS ≤ 15 → Nội tiết ± OFS',
      'RS 16–25 → Cân nhắc Hóa trị → Nội tiết ± OFS HOẶC OFS + Tamoxifen/AI',
      'RS ≥ 26 → Hóa trị → Nội tiết ± OFS (Cat 1)',
      'Xem xét Ribociclib (3 năm) nếu đạt tiêu chí NATALEE (N0 nguy cơ cao)',
    ],
  },
  {
    subtype: 'HR+ / HER2− (Chưa mãn kinh)',
    tone: 'sky' as Tone,
    stage: 'pN1mi hoặc pN1 (1–3 hạch) · pN2–pN3 (≥ 4 hạch)',
    regimens: [
      'pN1mi / pN1: Hóa trị → Nội tiết ± OFS HOẶC OFS + Nội tiết (nếu RS thấp) + xem xét Abemaciclib / Ribociclib',
      'pN2–pN3 (≥ 4 hạch): Hóa trị → Nội tiết ± OFS (Cat 1) + xem xét Abemaciclib / Ribociclib và/hoặc Olaparib (gBRCA1/2+)',
    ],
  },
  {
    subtype: 'HR− / HER2+',
    tone: 'violet' as Tone,
    stage: 'pT1a → pN+',
    regimens: [
      'pT1a pN0: Cân nhắc Hóa trị + Trastuzumab (Cat 2B)',
      'pT1a pN1mi hoặc pT1b pN0/N1mi: Cân nhắc APT (Paclitaxel + Trastuzumab) đủ 1 năm',
      'pT1c–pT3 pN0/N1mi: Hóa trị + Trastuzumab (Cat 1) (± Pertuzumab nếu pT2–T3)',
      'pN+ (≥ 1 hạch > 2 mm): Hóa trị + Pertuzumab + Trastuzumab (Cat 1 Preferred)',
    ],
  },
  {
    subtype: 'HR− / HER2− (TNBC)',
    tone: 'rose' as Tone,
    stage: 'pT1a → pT3 / pN+',
    regimens: [
      'pT1a pN0: KHÔNG điều trị bổ trợ (chỉ cân nhắc Cat 2B nếu rất trẻ/G3)',
      'pT1a pN1mi hoặc pT1b: Cân nhắc Hóa trị bổ trợ (+ Olaparib 1 năm nếu gBRCA1/2+ đạt OlympiA)',
      'pT1c–pT3 hoặc pN+: Hóa trị bổ trợ (Cat 1) + Olaparib 1 năm nếu gBRCA1/2(+) (dùng sau xạ trị)',
    ],
  },
  {
    subtype: 'Thể Mô học Tiên lượng Tốt (BINV-11)',
    tone: 'amber' as Tone,
    stage: 'Ống nhỏ, Nhầy, Mặt sàng (>90%, HR+/HER2−) · Tuyến nang, Chế tiết (TNBC)',
    regimens: [
      'HR+/HER2− pN0/N1mi: < 1 cm cân nhắc NT giảm nguy cơ · 1–2,9 cm cân nhắc NT · ≥ 3 cm Nội tiết bổ trợ (KHÔNG cần hóa trị); pN+ thì NT ± Hóa trị',
      'TNBC tiên lượng tốt (tuyến nang, chế tiết, dị sản độ thấp): Chủ yếu tại chỗ; chỉ cân nhắc toàn thân khi pN+',
    ],
  },
];

export const POST_NAC_ROWS = [
  {
    subtype: 'HR+ / HER2−',
    tone: 'emerald' as Tone,
    pcrLines: [
      'Nội tiết bổ trợ (Cat 1)',
      'Cân nhắc Ribociclib (NATALEE) nếu đủ tiêu chí ban đầu (BINV-K)',
    ],
    residualLines: [
      'Nội tiết bổ trợ (Cat 1)',
      'Olaparib 1 năm nếu gBRCA1/2(+) kèm CPS+EG ≥ 3 (Cat 1)',
      'Cân nhắc Abemaciclib (2 năm) hoặc Ribociclib (3 năm) — không dùng đồng thời Olaparib',
    ],
  },
  {
    subtype: 'HER2+ (HR+ hoặc HR−)',
    tone: 'violet' as Tone,
    pcrLines: [
      'Hoàn tất đủ 1 năm Trastuzumab (Cat 1) ± Pertuzumab',
      'Nếu ban đầu cN+ → bắt buộc duy trì Pertuzumab + Trastuzumab (Cat 1)',
      'Thêm Nội tiết (Cat 1) nếu HR+',
    ],
    residualLines: [
      'Ado-trastuzumab emtansine (T-DM1) × 14 chu kỳ (Cat 1 — KATHERINE)',
      'HOẶC T-DXd × 14 chu kỳ (Cat 1 — Mới NCCN v2.2026) cho nhóm NGUY CƠ TÁI PHÁT CAO: cT4 / cN2–3 ban đầu HOẶC còn ypN1–3 sau tân bổ trợ',
      'Thêm Nội tiết (Cat 1) nếu HR+ (nếu không dung nạp T-DM1 → hoàn tất 1 năm Trastuzumab ± Pertuzumab)',
    ],
  },
  {
    subtype: 'HR− / HER2− (TNBC)',
    tone: 'rose' as Tone,
    pcrLines: [
      'Nếu đã dùng Pembrolizumab tân bổ trợ (KEYNOTE-522): hoàn tất Pembrolizumab bổ trợ đủ 9 chu kỳ',
    ],
    residualLines: [
      'Pembrolizumab bổ trợ đủ 9 chu kỳ (Cat 1 — nếu đã dùng tân bổ trợ)',
      'VÀ/HOẶC Capecitabine 6–8 chu kỳ (CREATE-X — sau xạ trị)',
      'VÀ/HOẶC Olaparib 1 năm nếu gBRCA1/2(+) (Cat 1 — sau xạ trị)',
    ],
  },
];

export interface MetastaticMatrixRow {
  step: string;
  biomarker: string;
  tone: Tone;
  preferredLines: string[];
  alternativeLines: string[];
}

export const MBC_HR_POS_ROWS: MetastaticMatrixRow[] = [
  {
    step: 'Bước 1 (Không khủng hoảng tạng)',
    biomarker: 'Chưa dùng Nội tiết trong 12 tháng qua',
    tone: 'emerald',
    preferredLines: [
      'AI + Ribociclib 600 mg/ngày N1–21 (Cat 1 Preferred)',
      'AI + Abemaciclib 150 mg × 2/ngày liên tục',
      'AI + Palbociclib 125 mg/ngày N1–21',
    ],
    alternativeLines: [
      'Fulvestrant ± AI (Cat 1)',
      'AI đơn trị (BN yếu / nhiều bệnh nền)',
      'Tamoxifen đơn trị',
    ],
  },
  {
    step: 'Bước 1 (Không khủng hoảng tạng)',
    biomarker: 'Tái phát ≤ 12 tháng sau Nội tiết bổ trợ',
    tone: 'emerald',
    preferredLines: [
      'Fulvestrant + CDK4/6i (Ribociclib / Abemaciclib [Cat 1] / Palbociclib)',
      '🟣 Nếu PIK3CA(+): Fulvestrant + Inavolisib 9 mg + Palbociclib 125 mg (Cat 1 — Mới NCCN 2.2026)',
    ],
    alternativeLines: [
      'Hóa trị đơn chất tuần tự (nếu nghi ngờ kháng nội tiết sớm)',
    ],
  },
  {
    step: 'Bước 2+ (Còn nhạy nội tiết)',
    biomarker: 'Chưa dùng CDK4/6i trước đó',
    tone: 'sky',
    preferredLines: ['Fulvestrant + CDK4/6i (Cat 1)'],
    alternativeLines: ['Nội tiết đơn trị khác nhóm'],
  },
  {
    step: 'Bước 2+ (Còn nhạy nội tiết)',
    biomarker: 'Đột biến PIK3CA · hoặc AKT1 / mất PTEN',
    tone: 'violet',
    preferredLines: [
      'Đột biến PIK3CA: Alpelisib 300 mg + Fulvestrant (Cat 1)',
      'Đột biến PIK3CA / AKT1 / mất PTEN: Capivasertib 400 mg × 2 (4d uống / 3d nghỉ) + Fulvestrant (Cat 1)',
    ],
    alternativeLines: [
      'Everolimus 10 mg + Exemestane / Fulvestrant / Tamoxifen (BYT)',
    ],
  },
  {
    step: 'Bước 2+ (Còn nhạy nội tiết)',
    biomarker: 'Đột biến ESR1 (ưu tiên xét nghiệm ctDNA)',
    tone: 'violet',
    preferredLines: [
      'Elacestrant 345 mg PO/ngày',
      '🟣 Imlunestrant 400 mg PO/ngày (± Abemaciclib 150 mg × 2/ngày — Mới 2026)',
    ],
    alternativeLines: ['Fulvestrant + Everolimus / Đổi nội tiết'],
  },
  {
    step: 'Bước 2+ (Còn nhạy nội tiết)',
    biomarker: 'Không có đột biến đích',
    tone: 'slate',
    preferredLines: [
      'Everolimus 10 mg/ngày + Exemestane / Fulvestrant / Tamoxifen',
    ],
    alternativeLines: [
      'Abemaciclib đơn trị 200 mg × 2/ngày (sau NT & hóa trị)',
      'Megestrol / Estradiol',
    ],
  },
  {
    step: 'Khủng hoảng tạng / Kháng Nội tiết',
    biomarker: 'Bước 1',
    tone: 'rose',
    preferredLines: [
      'Không gBRCA1/2: Hóa trị toàn thân (Cat 1 — đơn chất tuần tự; đa hóa chất nếu khủng hoảng tạng cấp)',
      'Có gBRCA1/2(+): PARPi — Olaparib 300 mg × 2 hoặc Talazoparib 1 mg/ngày (Cat 1)',
    ],
    alternativeLines: [
      'T-DXd 5,4 mg/kg q21d (nếu HER2 0+/1+/2+ISH− và đã qua ≥ 1 bước NT)',
    ],
  },
  {
    step: 'Khủng hoảng tạng / Kháng Nội tiết',
    biomarker: 'Bước 2+',
    tone: 'rose',
    preferredLines: [
      'HER2-low (1+ hoặc 2+/ISH−): T-DXd 5,4 mg/kg q21d (Cat 1)',
      'HER2-ultralow (0+): T-DXd (Other recommended)',
      'Không dùng được T-DXd / HER2-null: Sacituzumab govitecan 10 mg/kg N1,8 (Cat 1) hoặc Hóa trị',
    ],
    alternativeLines: [
      'Datopotamab deruxtecan (Dato-DXd 6 mg/kg q21d)',
      'Đích theo biomarker chung (MSI-H, TMB-H ≥ 10, NTRK, RET)',
    ],
  },
];

export const MBC_TNBC_ROWS: MetastaticMatrixRow[] = [
  {
    step: 'Bước 1',
    biomarker: 'PD-L1 CPS ≥ 10 (22C3, bất kể BRCA)',
    tone: 'rose',
    preferredLines: [
      'Hóa trị (nab-Paclitaxel / Paclitaxel / Carboplatin + Gemcitabine) + Pembrolizumab 200 mg (Cat 1)',
      '🟣 Sacituzumab govitecan + Pembrolizumab (Cat 1 — Mới NCCN v2.2026)',
    ],
    alternativeLines: [
      'BYT QĐ 3128: Atezolizumab 840 mg N1,15 + nab-Paclitaxel 100 mg/m² N1,8,15 (nếu PD-L1 IC ≥ 1%)',
      'Hóa trị đơn / đa chất',
    ],
  },
  {
    step: 'Bước 1',
    biomarker: 'PD-L1 CPS < 10 & KHÔNG gBRCA1/2',
    tone: 'amber',
    preferredLines: [
      '🟣 Sacituzumab govitecan 10 mg/kg N1,8 q21d (Cat 1 Preferred — Mới v2.2026)',
      '🟣 Datopotamab deruxtecan 6 mg/kg N1 q21d (Preferred — Mới v2.2026)',
      'Hóa trị toàn thân (BINV-Q 5)',
    ],
    alternativeLines: [
      'BYT QĐ 3128: Đơn hóa chất tuần tự (Paclitaxel, Capecitabine, Eribulin, Gemcitabine, Vinorelbine, Anthracycline)',
    ],
  },
  {
    step: 'Bước 1',
    biomarker: 'PD-L1 CPS < 10 & CÓ gBRCA1/2(+)',
    tone: 'violet',
    preferredLines: [
      'PARPi: Olaparib 300 mg × 2 hoặc Talazoparib 1 mg/ngày (Cat 1)',
      'Platinum: Carboplatin AUC 6 hoặc Cisplatin 75 mg/m² (Cat 1)',
    ],
    alternativeLines: ['Trùng khớp BYT QĐ 3128 (ưu tiên PARPi hoặc Platinum)'],
  },
  {
    step: 'Bước 2+',
    biomarker: 'Chung / Theo đích phân tử',
    tone: 'sky',
    preferredLines: [
      'gBRCA1/2(+): PARPi (Cat 1)',
      'Chung: Sacituzumab govitecan (Cat 1) hoặc Hóa trị',
      'HER2-low (1+/2+ISH−): T-DXd 5,4 mg/kg q21d',
      'MSI-H/dMMR, TMB-H ≥ 10, NTRK, RET: Thuốc đích tương ứng',
    ],
    alternativeLines: [
      'Hóa trị chuyển bước tuần tự',
      'Hóa trị Metronomic (Vinorelbine / Capecitabine uống — BYT) nếu thể trạng kém',
    ],
  },
];

export const MBC_HER2_POS_ROWS: MetastaticMatrixRow[] = [
  {
    step: 'Bước 1',
    biomarker: 'Tiêu chuẩn (HR+ hoặc HR−)',
    tone: 'violet',
    preferredLines: [
      'Docetaxel (Cat 1) hoặc Paclitaxel + Pertuzumab + Trastuzumab → Duy trì Pertuzumab + Trastuzumab',
      '🟣 Nếu HR+/HER2+: thêm AI ± Palbociclib 125 mg vào giai đoạn duy trì HP (Cập nhật NCCN 2026 — PATINA)',
    ],
    alternativeLines: [
      '🟣 T-DXd + Pertuzumab (Other recommended — DESTINY-Breast09, Mới 2026)',
      'Nếu HR+ diễn tiến chậm/CCĐ hóa trị: AI / Fulvestrant / Tamoxifen ± Trastuzumab / Lapatinib',
      'Nếu tái phát nhanh (≤ 6m sau bổ trợ / ≤ 12m sau Pertuzumab): cân nhắc T-DXd ngay bước 1',
    ],
  },
  {
    step: 'Bước 2 / 3',
    biomarker: 'Không có hoặc Có di căn não',
    tone: 'rose',
    preferredLines: [
      'T-DXd 5,4 mg/kg q21d (Cat 1 Preferred — DESTINY-Breast03)',
      'Capecitabine + Tucatinib + Trastuzumab (Cat 1 Preferred — Ưu tiên #1 khi có DI CĂN NÃO / CNS tiến triển)',
    ],
    alternativeLines: [
      'T-DM1 3,6 mg/kg q21d (nếu không phải ứng viên T-DXd; BYT QĐ 3128 xếp T-DM1 ở bước 2)',
    ],
  },
  {
    step: 'Bước 4+',
    biomarker: 'Đã qua các bước chuẩn (KHÔNG dùng Anthracycline)',
    tone: 'amber',
    preferredLines: [
      'Lapatinib 1.250 mg/ngày + Capecitabine 1.000 mg/m² × 2 (N1–14)',
      'Lapatinib 1.000 mg/ngày + Trastuzumab',
      'Neratinib 240 mg/ngày + Capecitabine 750 mg/m² × 2 (N1–14)',
      'Hóa trị (Capecitabine, Eribulin, Gemcitabine, Vinorelbine, Taxane) + Trastuzumab hoặc + Margetuximab 15 mg/kg',
      'Abemaciclib + Fulvestrant + Trastuzumab (HR+, Cat 2B)',
    ],
    alternativeLines: [
      'Nếu không đủ điều kiện kháng HER2 (BYT): điều trị như hóa trị HER2 âm tính',
    ],
  },
];

export const HARD_SAFETY_RULES_7 = [
  {
    title: '1. Độc tính Tim mạch (Kháng HER2 + Anthracycline)',
    tone: 'rose' as Tone,
    detail:
      'CẢNH BÁO ĐỎ nếu phối hợp đồng thời Anthracycline + Trastuzumab/Pertuzumab. Bắt buộc đo LVEF trước điều trị và mỗi 3 tháng khi dùng thuốc kháng HER2.',
  },
  {
    title: '2. Viêm phổi kẽ — ILD / Pneumonitis (T-DXd · Dato-DXd · Everolimus)',
    tone: 'rose' as Tone,
    detail:
      'CẢNH BÁO ĐỎ khi chọn T-DXd (hoặc Dato-DXd / Everolimus) — theo dõi sát ho, khó thở, SpO₂; KHÔNG dùng T-DXd nếu có tiền sử ILD đang hoạt động.',
  },
  {
    title: '3. Trình tự Phối hợp với Xạ trị (NCCN BINV-I 2)',
    tone: 'amber' as Tone,
    detail:
      'Capecitabine & Olaparib: dùng SAU khi hoàn tất xạ trị. Abemaciclib / Ribociclib: dùng SAU khi hoàn tất phẫu thuật, hóa trị và xạ trị (song song nội tiết). Kháng HER2 và CMF là những phác đồ có thể dùng song song xạ trị.',
  },
  {
    title: '4. Tương tác Tamoxifen & SSRI (CYP2D6)',
    tone: 'amber' as Tone,
    detail:
      'TRÁNH kê Fluoxetine, Paroxetine (ức chế mạnh CYP2D6 làm giảm Endoxifen); ưu tiên Venlafaxine, Citalopram hoặc Escitalopram nếu cần điều trị bốc hỏa/trầm cảm.',
  },
  {
    title: '5. Tăng Đường huyết nặng (Alpelisib · Inavolisib · Capivasertib)',
    tone: 'orange' as Tone,
    detail:
      'Nhắc theo dõi chặt Glucose máu đói và HbA1c trước và trong suốt quá trình điều trị khi chọn Alpelisib, Inavolisib hoặc Capivasertib.',
  },
  {
    title: '6. Dự phòng G-CSF Nguyên phát (BYT Mục 4.4.3 & NCCN)',
    tone: 'sky' as Tone,
    detail:
      'BẮT BUỘC cho ddAC, ddP, TC, TAC, TCHP, TCH, KEYNOTE-522. Cân nhắc cho phác đồ nguy cơ 10–20% (Docetaxel, FEC→D, Paclitaxel q21d) nếu có ≥ 1 yếu tố: tuổi > 65, CrCl < 50 mL/phút, Bilirubin > 34,2 µmol/L, đã hóa/xạ trị trước đó, xâm lấn tủy xương.',
  },
  {
    title: '7. Phòng Bệnh thần kinh Ngoại biên do Taxane (NCCN v2.2026 — POLAR)',
    tone: 'emerald' as Tone,
    detail:
      'Gợi ý áp dụng làm lạnh bàn tay–bàn chân (cryotherapy) hoặc băng ép găng tay (POLAR trial) trong lúc truyền Taxane.',
  },
];
