import type { BadgeTone } from '../types';

export interface DriverFrequencyRow {
  gene: string;
  tone: BadgeTone;
  westRate: string;
  eastAsiaRate: string;
  vietnamRate: string;
}

export interface EgfrClassRow {
  subgroup: string;
  tone: BadgeTone;
  globalFreq: string;
  structureAndPrognosis: string;
  vietnamData: string;
}

export interface OtherDriverRow {
  driver: string;
  tone: BadgeTone;
  mechanism: string;
  clinicalPhenotype: string;
}

export interface Pdl1AssayRow {
  drug: string;
  tone: BadgeTone;
  antibody: string;
  scoringCutoff: string;
  platform: string;
  regulatory: string;
}

export interface ResistanceRow {
  drugClass: string;
  tone: BadgeTone;
  mechanisms: string;
  overcomeStrategy: string;
}

export interface TestingPlatformRow {
  platform: string;
  tone: BadgeTone;
  bestTargets: string;
  tatCost: string;
  vnPracticeNotes: string;
}

export interface WorkupModalityRow {
  modality: string;
  tone: BadgeTone;
  indication: string;
  accuracyAndWarnings: string;
}

export interface MediastinalProcedureRow {
  procedure: string;
  tone: BadgeTone;
  accessibleStations: string;
  inaccessibleStations: string;
  accuracy: string;
}

export interface HrctPatternRow {
  entity: string;
  tone: BadgeTone;
  distributionFeatures: string;
  oncologyKeySign: string;
}

export interface TnmDefinitionRow {
  factor: 'T' | 'N' | 'M';
  code: string;
  definition: string;
}

export interface StageComparisonRow {
  stage: string;
  tone: BadgeTone;
  ajcc8: string;
  ajcc9Shift: string;
  clin2y5y: string;
  path2y5y: string;
}

export const DRIVER_FREQUENCY_ROWS: DriverFrequencyRow[] = [
  {
    gene: 'EGFR (Chung)',
    tone: 'emerald',
    westRate: '10%–15% (~17% di căn Mỹ)',
    eastAsiaRate: '40%–60% (Ex19del+L858R 46,3%, Ex20ins 2,9%, Khác 2,2%)',
    vietnamRate:
      'Phạm Hùng Vân 2013: 64,2% · BV K/HCM (n=350): 32,3% · BVUB 2024: 39% (483/1.232) & 10T/2025: 36% (352/984) · Hậu phẫu VN: >50%',
  },
  {
    gene: 'KRAS (Chung / G12C)',
    tone: 'orange',
    westRate: '~25%–30% (G12C 13%–15%)',
    eastAsiaRate: '~8%–11,2% (G12C 1,5%–4,3% / 2,8%)',
    vietnamRate:
      'Cohort n=350: 20,0% (70/350) · Nguyễn Hoàng Bắc 2023: 14,4% · Nguyễn Thị Thái Hòa 2021 (n=930): 20,1% · Nguyễn Kim Thông 2023: 13,8%',
  },
  {
    gene: 'ALK rearrangement',
    tone: 'sky',
    westRate: '~3%–5% (4,4% MSK)',
    eastAsiaRate: '~3,8%–4%',
    vietnamRate: 'Cohort n=350: 5,4% (19/350) · BVUB RWE 2024: 6% (69/1.137) & 2025: 4,6% (45/976)',
  },
  {
    gene: 'ROS1 fusion',
    tone: 'purple',
    westRate: '1%–2% (1,9% MSK)',
    eastAsiaRate: '~2,6%–3%',
    vietnamRate: 'Cohort n=350: 2,9% (10/350)',
  },
  {
    gene: 'BRAF (V600E + non-V600)',
    tone: 'amber',
    westRate: '~3%–5,5% (V600E 1–2%)',
    eastAsiaRate: '~1%–2,1%',
    vietnamRate: 'Cohort n=350: 1,1% (4/350)',
  },
  {
    gene: 'MET ex14 / amp',
    tone: 'purple',
    westRate: 'METex14 3%–4% · amp 1%–5%',
    eastAsiaRate: 'METex14 3,0%',
    vietnamRate: 'Cần NGS (chưa xét nghiệm thường quy đại trà)',
  },
  {
    gene: 'HER2 (ERBB2) mut',
    tone: 'amber',
    westRate: '1,5%–4%',
    eastAsiaRate: '2,3%–3%',
    vietnamRate: 'Chủ yếu exon 20 insertion (Y772_A775dupYVMA)',
  },
  {
    gene: 'RET / NTRK / NRG1',
    tone: 'purple',
    westRate: 'RET 1–2% · NTRK 0,2% · NRG1 0,14–0,4%',
    eastAsiaRate: 'RET 1,7% · NTRK 0,23%',
    vietnamRate: 'Phát hiện tốt nhất qua RNA-based NGS (K-4CARE nâng tỷ lệ bắt fusion 80% → 100%)',
  },
  {
    gene: 'Đồng đột biến STK11 / KEAP1',
    tone: 'rose',
    westRate: 'STK11 ~14% NSQ / 5% SQ · KEAP1 12%–17%',
    eastAsiaRate: 'STK11 4%–7% (TQ) · KEAP1 10,09% (Châu Á)',
    vietnamRate: 'Chưa có công bố tỷ lệ dịch tễ chính thức tại Việt Nam',
  },
];

export const EGFR_STRUCTURAL_ROWS: EgfrClassRow[] = [
  {
    subgroup: 'Kinh điển (Classical): Ex19del & Ex21 L858R',
    tone: 'emerald',
    globalFreq: '~85% ca nhạy thuốc (Ex19del 44–48%, L858R 32–45%; Robichaux 67,1% thuần+T790M)',
    structureAndPrognosis:
      'Túi gắn ATP mở vừa phải → nhạy cao TKI 1/2/3G (mTTF 16,0 vs Atypical 9,0 thg, HR 1,9, p<0,0001). L858R có IC50 cao hơn và gánh nặng đồng đột biến lớn hơn Ex19del.',
    vietnamData: 'Lý Khánh Vân (n=248): Ex19del 33,87% (ưu thế delE746_A750), L858R 15,32%.',
  },
  {
    subgroup: 'Hiếm Nhạy thuốc (Major Uncommon): G719X, L861Q, S768I',
    tone: 'amber',
    globalFreq: '~7%–15% (Zhang 2019: G719X 26%, L861Q 17%, S768I 9% nhóm hiếm)',
    structureAndPrognosis:
      'Nhóm PACC (P-loop & αC-helix compressing) → giảm ái lực TKI 1G nhưng nhạy Afatinib (gắn cộng hóa trị, trội ở G719X/S768I) & Osimertinib (trội ở L861Q).',
    vietnamData: 'Khánh Vân (n=248): S768I 6,85%, L861Q 4,84%, G719S/X/A/C ~4,8% (chú ý slide cũ viết nhầm S678I).',
  },
  {
    subgroup: 'Chèn đoạn Exon 20 (Ex20ins): aa 761–775',
    tone: 'rose',
    globalFreq: '4%–12% EGFRm (TB ~5%; 0,5%–2,6% toàn bộ mNSCLC)',
    structureAndPrognosis:
      '3 vùng: (1) Helical 762–766 (A763_Y764insLQEA/FQEA còn nhạy TKI!); (2) Near-loop 767–772 phổ biến nhất (Asp770 28,7%, Val769 20,5%, Pro772 17,2%); (3) Far-loop 773–775 (His773 14%). Thu hẹp túi ATP → kháng TKI 1–3G (ORR 6–9%), mOS 16,2 vs 25,5 thg. Đáp ứng Amivantamab & Sunvozertinib.',
    vietnamData: 'Trần Hữu Thiện 2022 (n=116 EGFR+): Ex20ins 7,8%; Khánh Vân: INS 6,85%. PCR bỏ sót 51,4%!',
  },
  {
    subgroup: 'Kháng tiên phát T790M / Dòng mầm (Germline)',
    tone: 'purple',
    globalFreq: '0,3%–5,6% trước TKI',
    structureAndPrognosis:
      'Phát hiện T790M ở người chưa từng dùng TKI (đặc biệt không hút thuốc) → nghi ngờ đột biến dòng mầm (germline) → BẮT BUỘC tư vấn di truyền!',
    vietnamData: 'Khánh Vân (n=248): T790M nền 5,65%.',
  },
];

export const OTHER_9_DRIVERS: OtherDriverRow[] = [
  {
    driver: 'ALK Fusion (2p23 · 3–8%)',
    tone: 'sky',
    mechanism:
      'EML4::ALK (V1, V2, V3a/b; ngoài ra KIF5B, TFG) hoạt hóa liên tục PI3K/AKT, RAS/ERK, JAK/STAT3. Biến thể V3 + đồng đột biến TP53 tiên lượng xấu nhất (mTTD 7,4 thg, HR 2,21, p=0,0137).',
    clinicalPhenotype: 'Trẻ (~52 tuổi), không/ít hút thuốc (74%), tế bào nhẫn/nhầy, di căn não nền ~30%.',
  },
  {
    driver: 'ROS1 Fusion (6q22.1 · 1–2%)',
    tone: 'sky',
    mechanism:
      'Tương đồng ~70% vùng kinase với ALK. Đối tác chính: CD74-ROS1, SDC4, EZR, SLC34A2 → SHP-1/2 → PI3K, ERK, STAT3, VAV3.',
    clinicalPhenotype: 'Trẻ (<50t), ~80% không hút thuốc, LUAD, nguy cơ huyết khối tĩnh mạch sâu (VTE) rất cao.',
  },
  {
    driver: 'KRAS Mut (15–30% LUAD)',
    tone: 'orange',
    mechanism:
      'GTPase nhỏ khóa ở trạng thái gắn GTP hoạt động (KHÔNG phải ATPase!). Codon 12 (~80%): G12C (40–45%, G>T do khói thuốc), G12V, G12D (người không hút). Tăng đường phân qua HIF-1α & c-MYC.',
    clinicalPhenotype: 'Hiếm hơn ở châu Á; đặc biệt dễ đồng đột biến với STK11 / KEAP1 / TP53.',
  },
  {
    driver: 'BRAF Mut (1–3%)',
    tone: 'amber',
    mechanism:
      'Class I (V600E monomer, ~50%) nhạy BRAFi + MEKi; Class II/III (non-V600 dimer/hoạt tính thấp như G469A, D594G) kháng thuốc ức chế monomer.',
    clinicalPhenotype: 'Class II/III liên quan chặt tiền sử hút thuốc lá.',
  },
  {
    driver: 'MET Alterations (3–4% ex14; 1–5% amp)',
    tone: 'purple',
    mechanism:
      'METex14 skipping mất vị trí gắn CBL E3 ubiquitin ligase → ngăn thoái hóa thụ thể MET (TP53 42%, MDM2 amp 34%). MET amp (GCN ≥10 hoặc MET/CEP7 ≥5) gây 15–20% kháng Osimertinib & ức chế STING.',
    clinicalPhenotype: 'Lớn tuổi hơn (TB 70t), thường hút thuốc, giàu đặc hiệu ở thể Sarcomatoid.',
  },
  {
    driver: 'RET Fusion (chr 10 · 1–2%)',
    tone: 'sky',
    mechanism: 'Đối tác KIF5B (~70%), CCDC6.',
    clinicalPhenotype: 'Trẻ (≤60t), biệt hóa kém, không hút thuốc, PD-L1 thấp & TMB thấp.',
  },
  {
    driver: 'HER2 / ERBB2 (1,5–4% mut)',
    tone: 'purple',
    mechanism:
      '3 cơ chế riêng: (1) Đột biến ex20ins TKD (Y772dupYVMA 68%); (2) Khuếch đại amp; (3) Quá biểu hiện IHC 3+ (T-DXd mở rộng v5.2026!).',
    clinicalPhenotype: 'Nữ không hút thuốc, LUAD, di căn não nền cao (22–30%).',
  },
  {
    driver: 'NTRK1/2/3 (0,1–0,2%) & NRG1 (0,14–0,4%)',
    tone: 'emerald',
    mechanism:
      'NTRK (vd ETV6-NTRK3, intron lớn bắt buộc RNA-NGS); NRG1 (CD74-NRG1 gắn ERBB3/ERBB2 → Zenocutuzumab).',
    clinicalPhenotype: 'NRG1 tập trung ở LUAD chế nhầy xâm lấn âm tính KRAS.',
  },
];

export const CO_MUTATION_CARDS = [
  {
    title: 'TP53 + RB1 (+ PIK3CA / APOBEC) trên nền EGFR+',
    tone: 'rose' as BadgeTone,
    impact: 'Tăng nguy cơ chuyển dạng mô học thành SCLC gấp 43 LẦN dưới áp lực TKI!',
    action:
      'Khi tiến triển, BẮT BUỘC sinh thiết mô lại (ctDNA không thấy hình thái tế bào nhỏ). Ngoài ra TP53 trong ALK+ (~25–50%) hoặc PIK3R2 rút ngắn mạnh mOS (11 vs 32 thg, p=0,004).',
  },
  {
    title: 'STK11 (LKB1) & KEAP1 (→ NRF2) ± KRAS / SMARCA4',
    tone: 'purple' as BadgeTone,
    impact:
      'Biến u thành "Lạnh Miễn dịch" (Immune-Cold): STK11 giảm ORR Chemo+ICI 40%→25% (HR OS 1,36; kèm KRAS HR 1,66); KEAP1 giảm ORR 41%→23% (HR OS 1,71); SMARCA4 HR 1,70.',
    action:
      'Giải pháp đột phá (Skoulidis Nature 2024 & POSEIDON 5 năm): Phong tỏa kép PD-(L)1 + CTLA-4 + Hóa trị (Durva + Treme + Chemo) đảo ngược kháng trị (STK11m HR 0,57, 5y OS 12,9% vs 0%; KEAP1m HR 0,43, mOS 13,7 vs 8,7 thg; KRASm HR 0,55, mOS 25,7 vs 10,4 thg).',
  },
];

export const PDL1_ASSAY_ROWS: Pdl1AssayRow[] = [
  {
    drug: 'Pembrolizumab',
    tone: 'purple',
    antibody: '22C3 (Dako)',
    scoringCutoff: 'TPS ≥1% (≥50% đơn trị 1L; ≥1% theo KN-042)',
    platform: 'EnVision Flex / Link 48',
    regulatory: 'Companion Dx (CDx) bắt buộc',
  },
  {
    drug: 'Nivolumab (± Ipilimumab)',
    tone: 'sky',
    antibody: '28-8 (Dako)',
    scoringCutoff: 'TC ≥1% (1L Nivo+Ipi; Complementary 2L)',
    platform: 'EnVision Flex / Link 48',
    regulatory: 'CDx (Nivo+Ipi) / Complementary (2L)',
  },
  {
    drug: 'Atezolizumab',
    tone: 'amber',
    antibody: 'SP142 / SP263',
    scoringCutoff: 'SP142: TC3 ≥50% hoặc IC3 ≥10% · SP263: TC ≥1% (bổ trợ IMpower010)',
    platform: 'OptiView / Ventana Benchmark ULTRA',
    regulatory: 'CDx (1L mono & adjuvant)',
  },
  {
    drug: 'Durvalumab',
    tone: 'emerald',
    antibody: 'SP263 (Ventana)',
    scoringCutoff: 'TC ≥1% (CE-IVD củng cố PACIFIC hậu cCRT; Mỹ dùng bất kể PD-L1)',
    platform: 'OptiView / Benchmark ULTRA',
    regulatory: 'CDx (Châu Âu) / Complementary',
  },
];

export const RESISTANCE_4D_ROWS: ResistanceRow[] = [
  {
    drugClass: 'EGFR TKI Thế hệ 1/2 (Gefitinib, Erlotinib, Afatinib)',
    tone: 'emerald',
    mechanisms: 'EGFR T790M (~50–60%; ~75% ở Ex19del) · MET amp (~3–20%) · HER2 amp (12% T790M−) · SCLC (~3–5%).',
    overcomeStrategy:
      'Thử ctDNA trước → Âm tính: Sinh thiết mô → T790M+: Osimertinib 80 mg/ngày (AURA3) · T790M−: Hóa chất platinum hoặc nhắm nhánh bypass.',
  },
  {
    drugClass: 'Osimertinib (Thế hệ 3)',
    tone: 'sky',
    mechanisms:
      'On-target (~6–10% 1L / ~20% 2L): C797S, L718Q, G724S, G796X, L792X, mất T790M · Off-target: MET amp (~15%), HER2 amp/mut, dung hợp ALK/RET/BRAF, CCND1/CDK4/6 (10%) · Chuyển dạng SCLC/Vảy (~14–15%) · Chưa rõ 40%–50%.',
    overcomeStrategy:
      'C797S đơn độc (T790M−): quay lại TKI 1/2G (G724S/L718Q nhạy Afatinib) · Trans-T790M/C797S: TKI 1G+3G · Cis-T790M/C797S: Brigatinib+Cetuximab / TKI 4G · MET amp: Osi+Savolitinib (SAVANNAH)/Tepotinib (INSIGHT 2)/Amivantamab · Bất kể cơ chế: MARIPOSA-2 (Ami+Chemo), Dato-DXd, Sac-TMT · SCLC chuyển dạng: Platinum+Etoposide ± ICI.',
  },
  {
    drugClass: 'ALK TKI (Crizotinib → 2G → Lorlatinib)',
    tone: 'sky',
    mechanisms:
      'Sau Crizotinib: 20–30% đột biến ALK (~90% non-G1202R như L1196M) · Sau 2G (Alec/Ceri/Brig): 50–70% đột biến ALK, G1202R chiếm 35–60% (kháng nặng Alec IC50 706,6 nM), I1171N/S (kháng Alec nhưng nhạy Ceritinib/Brigatinib) · Sau Lorlatinib: đột biến kép (>1/3), MET amp (10–20%), MAPK (5–10%).',
    overcomeStrategy:
      'Sau Crizotinib → ALK-TKI 2G · Sau 2G / G1202R → Lorlatinib (IC50 49,9 nM, ORR 39,6%, icORR 56,1%; vô hiệu nếu kép L1196M+G1202R) · Tái nhạy đặc biệt: C1156Y+L1198F nhạy lại Crizotinib; L1256F nhạy Alectinib.',
  },
  {
    drugClass: 'ROS1 / RET / KRAS G12C',
    tone: 'purple',
    mechanisms:
      'ROS1: G2032R (>30–50%, kháng Criz/Lor/Entrec) & L2086F · RET: V804M/L & G810S/R (kháng Selper/Pralsetinib) · KRAS: Y96D, SHP2 feedback.',
    overcomeStrategy:
      'ROS1 G2032R: Repotrectinib (TRIDENT-1, ORR 59%) / Taletrectinib (TRUST-I/II, ORR 61,5–67%) · RET G810S/R: TPX-0046 · KRAS bypass: Pan-RAS(ON) RMC-6236 hoặc SHP2i + Sotorasib.',
  },
];

export const TESTING_PLATFORM_ROWS: TestingPlatformRow[] = [
  {
    platform: 'PCR / ARMS-PCR',
    tone: 'sky',
    bestTargets: 'Hotspots kinh điển EGFR (Ex19del, L858R, T790M)',
    tatCost: 'Nhanh (1–3 ngày) · Rẻ',
    vnPracticeNotes: 'BVUB dùng từ 2014; TT 39/2024/TT-BYT BHYT trả mọi giai đoạn. CẢNH BÁO: Bỏ sót 51,4% ca EGFR Ex20ins!',
  },
  {
    platform: 'IHC & FISH',
    tone: 'amber',
    bestTargets: 'PD-L1 (IHC), ALK (IHC độc lập tương đương FISH >15%/50 TB), ROS1 (IHC sàng lọc → FISH), HER2 3+ & c-Met 3+, MET amp',
    tatCost: '1–3 ngày · Ít hao mô',
    vnPracticeNotes: 'KHÔNG dùng IHC để chẩn đoán EGFR hay METex14! Tại VN, ALK/ROS1 IHC/FISH chưa được BHYT thanh toán.',
  },
  {
    platform: 'NGS Mô (DNA + RNA)',
    tone: 'emerald',
    bestTargets: 'Tiêu chuẩn Vàng toàn diện 10 đích phân tử (RNA-NGS bắt fusion vùng intron lớn: ROS1, NTRK1/3, RET, NRG1, METex14)',
    tatCost: '10–14 ngày · Chi phí cao',
    vnPracticeNotes: 'Tại VN, K-4CARE (504 gen DNA + 19.435 gen RNA) nâng tỷ lệ bắt fusion từ 80% lên 100%. Chưa có BHYT.',
  },
  {
    platform: 'Sinh thiết lỏng (ctDNA / MRD)',
    tone: 'purple',
    bestTargets: 'T790M / C797S khi tiến triển, theo dõi MRD (Tumor-informed HR 14,1–145,4 >> Tumor-naïve), hoặc thiếu mô / BN yếu',
    tatCost: '5–8 ngày · Không xâm lấn',
    vnPracticeNotes:
      'KHÔNG dùng chẩn đoán K phổi lần đầu; âm tính giả ~30% (bắt buộc phản xạ sinh thiết mô!), dương giả CHIP (TP53, IDH1). Quy trình chuẩn: ống K2EDTA, ly tâm ≤4 giờ lấy ≥2 mL huyết tương không vỡ HC; 2–8°C ≤72h hoặc ≤−70°C đến 12 tháng. CHƯA được cắt giảm điều trị bổ trợ chỉ vì MRD âm!',
  },
];

export const PRETX_WORKUP_ROWS: WorkupModalityRow[] = [
  {
    modality: 'CT Ngực–Bụng trên có Cản quang',
    tone: 'sky',
    indication: 'Mở rộng hết gan & cả 2 tuyến thượng thận. Đo u trên cửa sổ phổi 3 mặt phẳng; đo hạch theo trục ngắn (>10 mm bất thường).',
    accuracyAndWarnings:
      'Hạch trung thất trên CT: nhạy chỉ 55% (40–65%), đặc hiệu 81%, PPV 58%, NPV 83%. N2 ẩn trên cN0: 10% u ngoại vi & 25% u trung tâm/cN1.',
  },
  {
    modality: 'FDG-PET/CT Toàn thân (Nền sọ → đùi/gối)',
    tone: 'purple',
    indication: 'Trước điều trị triệt căn (từ GĐ IB+ hoặc trước xạ trị; không bắt buộc cho GGO thuần hoặc cIA sạch). Phân biệt u tuyến thượng thận lành (3–9%) & di căn xương.',
    accuracyAndWarnings:
      'Hạch trung thất: nhạy 77–88%, đặc hiệu 80–90%, NPV 89–91%. BẪY VN: 20% hạch FDG(+) là pN− (lao/nấm/sarcoid) → bắt buộc xác nhận GPB! BHYT VN chỉ trả PET/CT SAU KHI có GPB(+).',
  },
  {
    modality: 'MRI Sọ não Có Cản quang',
    tone: 'rose',
    indication: 'BẮT BUỘC cho GĐ II, III, IV (tùy chọn IB, cân nhắc u >3–5 cm/trung tâm) kể cả không triệu chứng. U Pancoast cần thêm MRI cột sống/đám rối cánh tay.',
    accuracyAndWarnings: 'PET/CT KHÔNG phát hiện được di căn não vì nhu mô não bắt FDG sinh lý cực mạnh!',
  },
  {
    modality: 'Hô hấp (FEV1, DLCO) & CPET (VO₂max)',
    tone: 'emerald',
    indication: 'Trước phẫu thuật cắt phổi: tính ppoFEV1 & ppoDLCO; xạ hình tưới máu Tc-99m nếu khí phế thủng không đồng nhất.',
    accuracyAndWarnings:
      'Cắt thùy −15%, đa phân thùy −12%, 1 phân thùy −5%, chêm −4%. CPET nếu ppoFEV1/ppoDLCO <40%: VO₂max >20 (an toàn), 15–20 (TB), <15 (nguy cơ cao), <10 mL/kg/phút (CHỐNG CHỈ ĐỊNH mổ lớn). Truyền thống ppoFEV1 ≥0,8 L; DLCO <50% tăng biến chứng.',
  },
  {
    modality: 'Sinh thiết & Đủ mô Phân tử',
    tone: 'amber',
    indication: 'Luôn sinh thiết vị trí ấn định GIAI ĐOẠN CAO NHẤT. GĐ cIA ngoại vi xác suất K cao có thể sinh thiết tức thì trong mổ (BVUB: nhạy 88,8%, đặc hiệu 100%, chính xác 93,7%).',
    accuracyAndWarnings:
      'Nội soi PQ: nhạy 88% trung tâm / 78% ngoại vi (chải+rửa+TBNA 85–90%). TTNA xuyên thành ngực: nhạy 90%, đặc hiệu 97%. Dịch màng phổi lần 1 nhạy 72% → nội soi màng phổi (>80–100%).',
  },
];

export const MEDIASTINAL_PROCEDURE_ROWS: MediastinalProcedureRow[] = [
  {
    procedure: 'EBUS-TBNA',
    tone: 'sky',
    accessibleStations: '2R, 2L, 3p, 4R, 4L, 7, 10R, 10L, 11–13 (cho lượng RNA tốt nhất để làm NGS!)',
    inaccessibleStations: '#5, #6 (cửa sổ chủ–phổi) và #8, #9',
    accuracy: 'Nhạy gộp 89% (trung thất bình thường 38%), Đặc hiệu 100%, NPV 91%',
  },
  {
    procedure: 'EUS-FNA (qua thực quản)',
    tone: 'purple',
    accessibleStations: '4L, 5 (một phần), 7, 8, 9',
    inaccessibleStations: '2R, 4R (khí quản che), #6',
    accuracy: 'Nhạy 89%, Đặc hiệu 100% · EBUS + EUS gộp đạt nhạy 91%–100%, phủ mọi trạm TRỪ #6!',
  },
  {
    procedure: 'Nội soi Trung thất Cổ (Mediastinoscopy / VAM)',
    tone: 'amber',
    accessibleStations: '2R, 2L, 4R, 4L, 7 (chuẩn ESTS tối thiểu 4R, 4L, #7)',
    inaccessibleStations: '#5, #6, #8, #9, #10–14',
    accuracy: 'Cổ điển nhạy 78% / NPV 91% · VAM nhạy 81%–89%, Đặc hiệu 100%. Phối hợp EBUS/EUS + VAM đạt nhạy 94%!',
  },
  {
    procedure: 'Mở trung thất trước (Chamberlain) / VATS Trái',
    tone: 'rose',
    accessibleStations: 'Cửa sổ chủ–phổi #5 và #6 (cực kỳ quan trọng cho u thùy trên trái)',
    inaccessibleStations: 'Đối bên',
    accuracy: 'Chamberlain nhạy 71% / NPV 91% · VATS nhạy 99%, Đặc hiệu 100%, NPV 96%',
  },
];

export const LOBAR_DISSECTION_RULES = [
  { lobe: 'Thùy trên & giữa phải', stations: 'Bắt buộc #7 (dưới carina) + #2R, #4R (+ ≥3 trạm N1)' },
  { lobe: 'Thùy dưới phải', stations: 'Bắt buộc #7 + #4R + #8 hoặc #9 (+ ≥3 trạm N1)' },
  { lobe: 'Thùy trên trái', stations: 'Bắt buộc #7 + #5 + #6 (+ ≥3 trạm N1)' },
  { lobe: 'Thùy dưới trái', stations: 'Bắt buộc #7 + #8 + #9 (+ ≥3 trạm N1)' },
];

export const HRCT_DIFFERENTIAL_ROWS: HrctPatternRow[] = [
  {
    entity: 'UIP (IPF / RA-UIP)',
    tone: 'rose',
    distributionFeatures:
      'Definite: Tổ ong (nang vách dày 3–10 mm nhiều lớp dưới màng phổi) + xơ hóa ưu thế ĐÁY & DƯỚI MÀNG PHỔI. Probable: Xơ + giãn phế quản co kéo đáy/ngoại vi, không có tổ ong.',
    oncologyKeySign: 'Nguy cơ DILD nặng/tử vong rất cao khi khởi trị TKI / ICI / ADC / Xạ trị!',
  },
  {
    entity: 'NSIP (Tế bào / Xơ hóa / Hỗn hợp)',
    tone: 'purple',
    distributionFeatures: 'Kính mờ GGO vùng đáy chiếm ưu thế (lan vào trung tâm), ± co kéo, KHÔNG có tổ ong.',
    oncologyKeySign: 'Mẫu hình rất thường gặp trong DILD do thuốc đích/ICI và bệnh mô liên kết (Sjögren).',
  },
  {
    entity: 'HP mạn & Sarcoidosis',
    tone: 'amber',
    distributionFeatures:
      'Phân bố trục giữa / quanh phế quản–mạch máu (KHÔNG ưu thế đáy dưới màng phổi). Sarcoid: nốt quanh bạch mạch trên–giữa, "1-2-3 sign", Galaxy sign.',
    oncologyKeySign: 'Phân biệt phản ứng kiểu Sarcoid / NIF do ICI với tiến triển hạch ác tính (EBUS khẳng định!).',
  },
  {
    entity: 'Di căn Bạch mạch (Lymphangitic Carcinomatosis — LC)',
    tone: 'rose',
    distributionFeatures: 'Dày vách gian thùy trơn hoặc dạng hạt (quanh tiểu thùy), dày thành bó PQ (bronchial cuffing), dày rãnh liên thùy.',
    oncologyKeySign: 'Khu trú/một bên ở 50% ca, hạch rốn phổi 50%, tràn dịch màng phổi >50%; khó thở có thể đi trước hình ảnh HRCT.',
  },
  {
    entity: 'Lao phổi & Phù phổi tim',
    tone: 'sky',
    distributionFeatures:
      'Lao thứ phát: thùy đỉnh, hang vách dày, nụ cây (tree-in-bud); Lao kê: nốt 2–3 mm ngẫu nhiên. Phù phổi: GGO quanh rốn, phụ thuộc trọng lực, tim to.',
    oncologyKeySign: 'VN vùng lưu hành Lao cao → cảnh giác tái kích hoạt Lao phổi/hạch khi dùng ICI!',
  },
];

export const TNM_DEFINITIONS_ROWS: TnmDefinitionRow[] = [
  { factor: 'T', code: 'TX / T0', definition: 'TX: Tế bào ác tính trong đờm/dịch rửa nhưng không thấy u trên hình ảnh/nội soi. T0: Không có bằng chứng u nguyên phát.' },
  { factor: 'T', code: 'Tis / T1mi', definition: 'Tis: SCIS hoặc AIS đơn thuần lepidic ≤3 cm. T1mi: Tuyến xâm lấn tối thiểu (≤3 cm, phần xâm lấn ≤5 mm).' },
  { factor: 'T', code: 'T1a / T1b / T1c', definition: 'T1a ≤1 cm (hoặc lan nông thành PQ bất kỳ kích thước còn giới hạn thành PQ); T1b >1–≤2 cm; T1c >2–≤3 cm. Nốt bán đặc không nhầy: CHỈ đo phần đặc trên CT / phần xâm lấn trên GPB!' },
  { factor: 'T', code: 'T2a / T2b', definition: 'T2a >3–≤4 cm; T2b >4–≤5 cm; HOẶC xâm lấn phế quản chính (chưa tới carina), màng phổi tạng (PL1/PL2), thùy kế cận/mỡ rốn phổi, xẹp phổi/viêm phổi tắc nghẽn một phần hay toàn bộ phổi.' },
  { factor: 'T', code: 'T3', definition: '>5–≤7 cm; HOẶC xâm lấn màng phổi thành (PL3), thành ngực/xương sườn, dây TK hoành, màng ngoài tim thành (AJCC 9th thêm: tĩnh mạch đơn azygos, rễ TK ngực T1–T2/hạch sao); HOẶC nốt u riêng biệt CÙNG THÙY.' },
  { factor: 'T', code: 'T4', definition: '>7 cm; HOẶC xâm lấn CƠ HOÀNH (⚠️ slide cũ ghi nhầm T2 là SAI!), trung thất, tim/màng ngoài tim tạng, mạch máu lớn, khí quản/carina, TK quặt ngược, thực quản, thân đốt sống/ống sống, đám rối cánh tay (≥C8); HOẶC nốt u riêng biệt KHÁC THÙY CÙNG BÊN.' },
  { factor: 'N', code: 'N0 / N1', definition: 'N0: Không di căn hạch. N1: Hạch quanh phế quản, rốn phổi, trong phổi cùng bên (trạm #10–14).' },
  { factor: 'N', code: 'N2 → N2a / N2b (9th)', definition: 'Hạch trung thất cùng bên và/hoặc dưới carina (#2–9; gồm liệt TK quặt ngược/SVC do hạch). AJCC 9th tách: N2a = 1 trạm trung thất cùng bên/dưới carina; N2b = nhiều trạm trung thất cùng bên.' },
  { factor: 'N', code: 'N3', definition: 'Hạch trung thất/rốn phổi ĐỐI BÊN, hoặc hạch cơ bậc thang / thượng đòn (#1) cùng bên hay đối bên.' },
  { factor: 'M', code: 'M1a', definition: 'Nốt u riêng biệt ở thùy phổi ĐỐI BÊN; nốt màng phổi/màng ngoài tim; tràn dịch màng phổi/màng ngoài tim ác tính.' },
  { factor: 'M', code: 'M1b', definition: 'MỘT ổ di căn đơn độc ngoài lồng ngực tại MỘT cơ quan duy nhất (gồm 1 hạch ngoài vùng duy nhất).' },
  { factor: 'M', code: 'M1c → M1c1 / M1c2 (9th)', definition: 'Nhiều ổ di căn ngoài lồng ngực. AJCC 9th tách: M1c1 = nhiều ổ trong 1 hệ cơ quan duy nhất (mOS 7,0 thg); M1c2 = nhiều ổ ở nhiều hệ cơ quan (mOS 5,2 thg).' },
];

export const STAGE_COMPARISON_8_VS_9: StageComparisonRow[] = [
  { stage: 'IA1', tone: 'emerald', ajcc8: 'T1mi/T1a N0 M0', ajcc9Shift: 'Không đổi', clin2y5y: '97% / 92%', path2y5y: '97% / 90%' },
  { stage: 'IA2', tone: 'emerald', ajcc8: 'T1b N0 M0', ajcc9Shift: 'Không đổi', clin2y5y: '94% / 83%', path2y5y: '94% / 85%' },
  { stage: 'IA3', tone: 'emerald', ajcc8: 'T1c N0 M0', ajcc9Shift: 'Không đổi', clin2y5y: '90% / 77%', path2y5y: '92% / 80%' },
  { stage: 'IB', tone: 'emerald', ajcc8: 'T2a N0 M0', ajcc9Shift: 'Không đổi', clin2y5y: '87% / 68%', path2y5y: '89% / 73%' },
  { stage: 'IIA', tone: 'sky', ajcc8: 'T2b N0 M0', ajcc9Shift: 'Thêm T1 N1 M0 (hạ từ IIB 8th xuống IIA 9th!)', clin2y5y: '79% / 60%', path2y5y: '82% / 65%' },
  { stage: 'IIB', tone: 'sky', ajcc8: 'T1–2b N1 M0 · T3 N0 M0', ajcc9Shift: 'T2a–2b N1 M0, T3 N0 M0 + T1 N2a M0 (hạ từ IIIA 8th xuống IIB 9th!)', clin2y5y: '72% / 53%', path2y5y: '76% / 56%' },
  { stage: 'IIIA', tone: 'amber', ajcc8: 'T1–2 N2 M0 · T3 N1 · T4 N0–1', ajcc9Shift: 'T1 N2b M0, T2–T3 N2a M0 (T3 N2a hạ từ IIIB!), T3–T4 N1, T4 N0', clin2y5y: '55% / 36% (MST 29,3m)', path2y5y: '65% / 41% (MST 41,9m)' },
  { stage: 'IIIB', tone: 'orange', ajcc8: 'T1–2 N3 M0 · T3–4 N2 M0', ajcc9Shift: 'T2–T3 N2b M0 (T2 N2b tăng từ IIIA lên IIIB!), T4 N2a–2b, T1–2 N3', clin2y5y: '44% / 26% (MST 19,0m)', path2y5y: '47% / 24% (MST 22,0m)' },
  { stage: 'IIIC', tone: 'rose', ajcc8: 'T3–T4 N3 M0', ajcc9Shift: 'Không đổi (T3–T4 N3 M0)', clin2y5y: '24% / 13% (MST 12,6m)', path2y5y: '30% / 12% (MST 11,0m)' },
  { stage: 'IVA', tone: 'rose', ajcc8: 'Any T Any N M1a / M1b', ajcc9Shift: 'Không đổi (M1a mOS 11,5 thg · M1b 11,4 thg)', clin2y5y: '23% / 10% (MST 11,5m)', path2y5y: '—' },
  { stage: 'IVB', tone: 'rose', ajcc8: 'Any T Any N M1c', ajcc9Shift: 'Tách M1c1 (1 hệ CQ, mOS 7,0m) & M1c2 (đa hệ CQ, mOS 5,2m) — đều thuộc IVB', clin2y5y: '10% / 0% (MST 6,0m)', path2y5y: '—' },
];

export const MULTIFOCAL_4_RULES = [
  '1. U nguyên phát thứ hai (khác mô học / khác đột biến rõ): Xếp bộ cTNM/pTNM riêng cho từng khối u.',
  '2. Nốt vệ tinh đặc cùng mô học (di căn trong phổi): Cùng thùy → T3 · Khác thùy cùng bên → T4 · Phổi đối bên → M1a (dùng chung N & M).',
  '3. Đa ổ Kính mờ / Lepidic (GG/L): Lấy T cao nhất kèm (#) hoặc (m) trong ngoặc (vd T1b(3)); không tính GGN <5 mm hoặc AAH.',
  '4. Thể viêm phổi lan tỏa (Pneumonic-type / Miliary): 1 vùng → TNM chuẩn · Nhiều vùng cùng thùy/kê khu trú 1 thùy → T3 · Lan thùy khác cùng bên → T4 · Phổi đối bên → M1a.',
];
