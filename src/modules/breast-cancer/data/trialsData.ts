export type BreastTrialCategoryId =
  | 'all'
  | 'screen_gen'
  | 'surgery_axilla'
  | 'rt'
  | 'early_sys'
  | 'mbc_sys'
  | 'mbc_local';

export interface BreastTrialItem {
  id: string;
  category: Exclude<BreastTrialCategoryId, 'all'>;
  categoryLabel: string;
  name: string;
  population: string;
  comparison: string;
  primaryResult: string;
  clinicalMeaning: string;
  isBreakthrough2025?: boolean;
}

export const BREAST_TRIAL_CATEGORIES: { id: BreastTrialCategoryId; label: string; shortLabel: string }[] = [
  { id: 'all', label: 'Tất cả 6 Nhóm', shortLabel: 'Tất cả' },
  { id: 'screen_gen', label: '5.1 Tầm soát & Đa gen', shortLabel: 'Tầm soát/Gen' },
  { id: 'surgery_axilla', label: '5.2 Phẫu thuật & Hạch', shortLabel: 'PT/Hạch' },
  { id: 'rt', label: '5.3 Xạ trị', shortLabel: 'Xạ trị' },
  { id: 'early_sys', label: '5.4 Toàn thân GĐ Sớm', shortLabel: 'GĐ Sớm' },
  { id: 'mbc_sys', label: '5.5 Di căn (mBC)', shortLabel: 'Di căn' },
  { id: 'mbc_local', label: '5.6 Tại chỗ GĐ IV', shortLabel: 'Tại chỗ IV' },
];

export const BREAST_LANDMARK_TRIALS: BreastTrialItem[] = [
  // 5.1 Tầm soát, Hóa dự phòng & Đa gen
  {
    id: 'two-county-ukage',
    category: 'screen_gen',
    categoryLabel: '5.1 Tầm soát & Đa gen',
    name: 'HIP / Two-County / UK Age / MASAI / Breast-Expert VN',
    population: 'Phụ nữ 40–74t tầm soát MMG & AI hỗ trợ đọc phim',
    comparison: 'MMG định kỳ vs Chứng · AI Second Reader vs Đọc đôi chuẩn',
    primaryResult: 'Two-County giảm ~30% tử vong; MASAI AI tăng phát hiện +20–29% & giảm 44,3% khối lượng đọc; Breast-Expert VN (15.040 DICOM) mAUC 0,9199, ngoại kiểm nhạy 98,1%',
    clinicalMeaning: 'Nền móng tầm soát hàng năm từ 40t (NCCN) & triển vọng ứng dụng AI tại tuyến tỉnh VN.',
  },
  {
    id: 'p1-star-tam01-map3-ibis2',
    category: 'screen_gen',
    categoryLabel: '5.1 Tầm soát & Đa gen',
    name: 'NSABP P-1 · STAR (P-2) · TAM-01 (BabyTam) · MAP.3 · IBIS-II',
    population: 'Phụ nữ nguy cơ cao (Gail ≥1,67% / ADH / LCIS / DCIS)',
    comparison: 'Tamoxifen 20 mg / 5 mg, Raloxifene 60 mg, Exemestane, Anastrozole',
    primaryResult: 'P-1 giảm 49% xâm nhập (69% ER+); TAM-01 BabyTam 5 mg × 3y giảm 42% ở 10y (HR 0,58); STAR Raloxifene 76% hiệu lực nhưng −45% UT NMTC & −25% VTE; MAP.3 giảm 65%; IBIS-II giảm 49% ở 12y',
    clinicalMeaning: 'Đa dạng lựa chọn hóa dự phòng theo tình trạng mãn kinh & dung nạp.',
  },
  {
    id: 'tailorx-rxponder-mindact',
    category: 'screen_gen',
    categoryLabel: '5.1 Tầm soát & Đa gen',
    name: 'TAILORx · RxPONDER · MINDACT · BCI',
    population: 'HR+/HER2− pN0 & pN1 (1–3 hạch) (TAILORx N=10.273; RxPONDER N=5.083; MINDACT N=6.693)',
    comparison: 'Hóa-Nội tiết vs Nội tiết đơn theo Oncotype DX / MammaPrint / BCI',
    primaryResult: 'TAILORx: >50t RS ≤25 bỏ HT (9y iDFS 83,3 vs 84,3%). RxPONDER: Hậu mãn kinh pN1 RS ≤25 bỏ HT (5y iDFS 91,3 vs 91,9%); Tiền mãn kinh +4,9% iDFS. MINDACT: >50t C-High/G-Low bỏ HT chênh 0,2%. BCI-High giảm 58–65% tái phát muộn',
    clinicalMeaning: 'Miễn hóa trị an toàn cho đại đa số hậu mãn kinh pN0–pN1 RS ≤25 hoặc MammaPrint Low; RS <11 hạ xuống AJCC Stage IA!',
  },

  // 5.2 Phẫu thuật & Hạch nách
  {
    id: 'b06-milan',
    category: 'surgery_axilla',
    categoryLabel: '5.2 Phẫu thuật & Hạch',
    name: 'NSABP B-06 & Milan I',
    population: 'UTV GĐ sớm (B-06 N=1.851; Milan N=701)',
    comparison: 'BCS ± WBI vs Đoạn nhũ triệt căn',
    primaryResult: '≥20 năm: OS & DFS hoàn toàn tương đương giữa BCS+RT và Đoạn nhũ (bỏ RT làm tái phát vú vọt ~14% → ~39%)',
    clinicalMeaning: 'Chuẩn hóa phẫu thuật bảo tồn vú kèm xạ trị bổ trợ ("No ink on tumor").',
  },
  {
    id: 'z0011-2301-amaros-senomac',
    category: 'surgery_axilla',
    categoryLabel: '5.2 Phẫu thuật & Hạch',
    name: 'ACOSOG Z0011 · IBCSG 23-01 · AMAROS · SENOMAC (2024)',
    population: 'cT1–3 cN0 có 1–2 SLN(+) hoặc vi di căn pN1mi',
    comparison: 'Bỏ ALND / Xạ trị nách (ART) vs Vét hạch nách (ALND)',
    primaryResult: 'Z0011 10y OS 86,3 vs 83,6% (tái phát nách 1,5%). IBCSG 23-01 10y DFS ngang nhau. AMAROS 10y tái phát nách 1,82 vs 0,93%, giảm phù bạch huyết gần nửa (11,9 vs 24,5%). SENOMAC 5y RFS 89,7 vs 88,7%',
    clinicalMeaning: 'Chấm dứt vét hạch nách thường quy ở 1–2 SLN(+) hoặc vi di căn/ITC.',
  },
  {
    id: 'sound-insema',
    category: 'surgery_axilla',
    categoryLabel: '5.2 Phẫu thuật & Hạch',
    name: 'SOUND (JAMA Oncol 2023) & INSEMA (NEJM 2025)',
    population: 'cT1–2 cN0 siêu âm nách âm tính, BCS+WBI (SOUND N=1.405; INSEMA N=5.502)',
    comparison: 'BỎ HOÀN TOÀN SLNB vs SLNB chuẩn',
    primaryResult: 'SOUND 5y DDFS 98,0 vs 97,7% (tái phát nách 0,4%). INSEMA 5y iDFS 91,9 vs 91,7% (HR 0,91), giảm hẳn phù tay/đau khớp vai',
    clinicalMeaning: 'NCCN v2.2026 cho phép miễn SLNB ở hậu mãn kinh >50t cT1N0 HR+/HER2− G1–2 BCS+WBI+ET.',
    isBreakthrough2025: true,
  },
  {
    id: 'z1071-sentina-tad',
    category: 'surgery_axilla',
    categoryLabel: '5.2 Phẫu thuật & Hạch',
    name: 'ACOSOG Z1071 · SENTINA · Caudle TAD',
    population: 'cN1 gắn clip trước NAC → ycN0 sau NAC',
    comparison: 'SLNB đơn thuần vs TAD (SLNB kép + lấy hạch gắn clip + ≥3 hạch)',
    primaryResult: 'SLNB đơn thuần FNR 12,6–21% → TAD kéo FNR xuống chỉ còn 1,4%–2,0% (hạch clip khác SLN ở 23% ca)',
    clinicalMeaning: 'Bắt buộc gắn clip hạch (+) từ đầu để thực hiện TAD tránh ALND oan sau NAC.',
  },

  // 5.3 Xạ trị
  {
    id: 'start-fastforward',
    category: 'rt',
    categoryLabel: '5.3 Xạ trị',
    name: 'START A/B · OCOG · FAST-Forward (Lancet 2020 / ESTRO 2025)',
    population: 'UTV sớm sau BCS/đoạn nhũ (FAST-Forward N=4.096)',
    comparison: '40 Gy/15 fx (3w) & 26 Gy/5 fx (1w) vs 50 Gy/25 fx',
    primaryResult: 'START/OCOG 10y ngang 50 Gy nhưng ít độc da/xơ vú. FAST-Forward 26 Gy/5 fx: 5y IBTR 1,4 vs 2,1%, 10y giữ không thua kém (loại bỏ nhánh 27 Gy do xơ cứng vú)',
    clinicalMeaning: 'Thiết lập 3 tuần (40 Gy/15 fx) & 1 tuần (26 Gy/5 fx khi không xạ hạch vùng) làm chuẩn toàn cầu.',
  },
  {
    id: 'florence-prime2-europa',
    category: 'rt',
    categoryLabel: '5.3 Xạ trị',
    name: 'Florence APBI · IMPORT LOW · CALGB 9343 · PRIME II · EUROPA',
    population: 'Nguy cơ thấp ER+ pN0 (PRIME II ≥65t N=1.326; Florence N=520)',
    comparison: 'APBI 30 Gy/5 fx QOD hoặc Bỏ RT + ET vs WBI',
    primaryResult: 'Florence 10y IBTR 3,7 vs 2,5% (p=0,40), thẩm mỹ vượt trội. PRIME II 10y IBTR 9,5 vs 0,9% nhưng OS giống hệt (80,8 vs 80,7%). EUROPA (≥70t): APBI đơn giữ QoL tốt hơn ET đơn',
    clinicalMeaning: 'ASTRO 2024 mở rộng APBI từ tuổi ≥40 (≤3 cm ER+ pN0); bỏ RT an toàn ở ≥65–70t tuân thủ ET.',
  },
  {
    id: 'ma20-b51',
    category: 'rt',
    categoryLabel: '5.3 Xạ trị',
    name: 'MA.20 · EORTC 22922 · NSABP B-51 / RTOG 1304 (NEJM 2025)',
    population: 'pN+ (MA.20/22922) và cT1–3 cN1 chuyển ypN0 sau NAC (B-51 N=1.641)',
    comparison: 'Xạ hạch vùng RNI/PMRT vs Bỏ RNI/PMRT',
    primaryResult: 'MA.20/EORTC giảm tử vong UTV ở pN+. NSABP B-51 5y IBCRFI: 91,8% (Bỏ) vs 92,7% (Có), HR 0,88 (p=0,51), tái phát vùng 1,1 vs 1,6%',
    clinicalMeaning: 'Miễn RNI/PMRT an toàn khi cN1 chuyển ypN0 sau NAC (vẫn bắt buộc giữ PMRT/RNI nếu ban đầu cN2–3!).',
    isBreakthrough2025: true,
  },

  // 5.4 Toàn thân GĐ Sớm
  {
    id: 'soft-text-monarche-natalee',
    category: 'early_sys',
    categoryLabel: '5.4 Toàn thân GĐ Sớm',
    name: 'SOFT/TEXT · monarchE (7y ESMO 2025) · NATALEE (5y ESMO 2025)',
    population: 'HR+/HER2− sớm (monarchE N+ cao; NATALEE Stage II–III gồm cả N0 nguy cơ cao)',
    comparison: 'OFS+AI/Tam · Abemaciclib 2y + ET · Ribociclib 400 mg 3y + AI',
    primaryResult: 'monarchE 7y: iDFS 77,4 vs 70,9% (Δ +6,5%) & ĐẠT OS (HR 0,842)! NATALEE 5y (55,7m): iDFS 85,5 vs 81,0% (HR 0,716), DRFS HR 0,699, OS 94,1 vs 92,5% (HR 0,800, p=0,026)',
    clinicalMeaning: 'CDK4/6i bổ trợ kéo dài sống còn (Abemaciclib 2y) & mở rộng bảo vệ sang cả nhóm N0 nguy cơ cao (Ribociclib 3y).',
    isBreakthrough2025: true,
  },
  {
    id: 'olympia',
    category: 'early_sys',
    categoryLabel: '5.4 Toàn thân GĐ Sớm',
    name: 'OlympiA (NEJM 2021 / Update)',
    population: 'gBRCA1/2(+) HER2− nguy cơ cao (HR+: ≥4 ALNs / CPS+EG ≥3; TNBC: ≥T2/N+ hoặc non-pCR)',
    comparison: 'Olaparib 300 mg BID × 1 năm vs Giả dược',
    primaryResult: 'Cải thiện iDFS (~+8,8% ở 3–4y) và OS có ý nghĩa (HR 0,68) trên cả TNBC & HR+',
    clinicalMeaning: 'Chuẩn vàng bổ trợ cho gBRCA1/2(+) nguy cơ cao (không dùng đồng thời với CDK4/6i).',
  },
  {
    id: 'apt-train2-katherine-db05',
    category: 'early_sys',
    categoryLabel: '5.4 Toàn thân GĐ Sớm',
    name: 'APT (10y) · TRAIN-2 · KATHERINE (8,4y) · DESTINY-Breast05 (ESMO 2025)',
    population: 'HER2+ GĐ sớm (T1N0 → Stage II–III NAC → non-pCR)',
    comparison: 'APT (Pacli+H) · TCHP không anthracycline · T-DXd × 14 vs T-DM1 × 14 ở non-pCR',
    primaryResult: 'APT 10y iDFS 91,3%, OS 94,3%. TRAIN-2 pCR 68 vs 67% ít suy tim. KATHERINE 8,4y iDFS 80,8 vs 67,1%, 7y OS 89,1 vs 84,4%. DB-05: T-DXd vượt trội có ý nghĩa iDFS trước T-DM1 ở non-pCR nguy cơ cao!',
    clinicalMeaning: 'DESTINY-Breast05 đưa T-DXd × 14 ck thành Category 1 Preferred mới cho HER2+ non-pCR nguy cơ cao (NCCN v2.2026).',
    isBreakthrough2025: true,
  },
  {
    id: 'kn522-createx',
    category: 'early_sys',
    categoryLabel: '5.4 Toàn thân GĐ Sớm',
    name: 'KEYNOTE-522 (5y NEJM 2024) & CREATE-X',
    population: 'TNBC GĐ II–III (KN-522 N=1.174) & non-pCR chưa dùng ICI (CREATE-X)',
    comparison: 'Pembro + Carbo/Pacli → AC → Pembro × 9 ck · Capecitabine 6–8 ck',
    primaryResult: 'KN-522: pCR 64,8 vs 51,2%, 5y EFS 81,2 vs 72,2% (HR 0,63), 5y OS 86,6 vs 81,7% (HR 0,66, p=0,0015) độc lập PD-L1! CREATE-X TNBC: 5y OS 78,8 vs 70,3%',
    clinicalMeaning: 'KEYNOTE-522 là chuẩn vàng tuyệt đối cho eTNBC cT2/cN+ (bổ trợ Pembro × 9 ck bất kể pCR).',
  },

  // 5.5 Di căn mBC
  {
    id: 'monaleesa-monarch3-inavo120-serena6',
    category: 'mbc_sys',
    categoryLabel: '5.5 Di căn (mBC)',
    name: 'MONALEESA / MONARCH 3 · INAVO120 · SERENA-6 (ASCO 2025)',
    population: 'HR+/HER2− mBC Bước 1 & Theo dõi ctDNA ESR1',
    comparison: 'CDK4/6i + ET · Inavolisib+Palbo+Ful · Camizestrant+CDK4/6i khi nổi ESR1m ctDNA',
    primaryResult: 'MONALEESA-2 mOS 63,9m; MONARCH 3 mOS 66,8m. INAVO120 (kháng ET ≤12m + PIK3CAm): mPFS 15–17,2 vs 7,3m (HR 0,43), mOS 34 vs 27m (HR 0,67). SERENA-6: mPFS 16,0 vs 9,2m (HR 0,44)!',
    clinicalMeaning: 'INAVO120 là Cat 1 Preferred mới; SERENA-6 mở kỷ nguyên chuyển sớm SERD dựa vào ctDNA trước tiến triển hình ảnh.',
    isBreakthrough2025: true,
  },
  {
    id: 'capitello-ember3-viktoria1',
    category: 'mbc_sys',
    categoryLabel: '5.5 Di căn (mBC)',
    name: 'CAPItello-291 · EMERALD · EMBER-3 · VIKTORIA-1',
    population: 'HR+/HER2− mBC tiến triển sau CDK4/6i',
    comparison: 'Capivasertib+Ful · Elacestrant · Imlunestrant ± Abema · Gedatolisib+Palbo+Ful',
    primaryResult: 'CAPItello-291 (PIK3CA/AKT1/PTEN): mPFS 7,3 vs 3,1m (HR 0,50). EMBER-3: Imlunestrant+Abema mPFS 9,4m bất kể ESR1! VIKTORIA-1 (PIK3CA WT): mPFS 9,3 vs 2,0m',
    clinicalMeaning: 'Điều trị bước 2 HR+ mBC dẫn hướng toàn diện theo NGS/ctDNA (PAMi & SERD đường uống).',
    isBreakthrough2025: true,
  },
  {
    id: 'db04-db06-tb01-tropics02',
    category: 'mbc_sys',
    categoryLabel: '5.5 Di căn (mBC)',
    name: 'DESTINY-Breast04 · DESTINY-Breast06 · TROPION-Breast01 · TROPiCS-02',
    population: 'mBC HER2-low, HER2-ultralow & HR+/HER2− kháng ET',
    comparison: 'T-DXd, Dato-DXd, Sacituzumab Govitecan vs Hóa trị chọn lọc (TPC)',
    primaryResult: 'DB-04: mOS 23,4 vs 16,8m (HR+ 23,9 vs 17,5m). DB-06 (HER2-low & ultralow chưa HT): mPFS 13,2 vs 8,1m (HR 0,62), ORR 56,5–61,8%. TB-01: mPFS 6,9 vs 4,9m. TROPiCS-02: mOS 14,4 vs 11,2m',
    clinicalMeaning: 'Phá bỏ ranh giới nhị phân HER2; T-DXd là Cat 1 Preferred cho HER2-low & HER2-ultralow (DB-06).',
  },
  {
    id: 'cleopatra-patina-db09-db03-her2climb',
    category: 'mbc_sys',
    categoryLabel: '5.5 Di căn (mBC)',
    name: 'CLEOPATRA · PATINA · DESTINY-Breast09 (ESMO 2025) · DB-03 · HER2CLIMB',
    population: 'HER2(+) mBC Bước 1 → Bước 2/3 & Di căn não',
    comparison: 'THP→HP (+Palbo/ET PATINA) · T-DXd+P (DB-09) · T-DXd (DB-03) · Tucatinib+T+Cape',
    primaryResult: 'CLEOPATRA mOS 57,1m. PATINA (HR+/HER2+) mPFS 44,3 vs 29,1m (HR 0,74). DB-09 1L: mPFS 40,7 vs 26,9m (HR ~0,56)! DB-03 2L: mPFS 28,8–29m, mOS 52,6 vs 42,7m. HER2CLIMB: CNS-OS 21,6 vs 12,5m',
    clinicalMeaning: 'DB-09 lập chuẩn 1L mới (T-DXd+P); PATINA nâng mạnh PFS triple-positive; HER2CLIMB tối ưu di căn não hoạt động.',
    isBreakthrough2025: true,
  },
  {
    id: 'ascent04-tb02-ascent03-kn355-ascent',
    category: 'mbc_sys',
    categoryLabel: '5.5 Di căn (mBC)',
    name: 'ASCENT-04 (ASCO 2025) · TROPION-Breast02 · ASCENT-03 (ESMO 2025) · KN-355 · ASCENT',
    population: 'mTNBC Bước 1 (CPS ≥10 vs <10) & Bước 2+',
    comparison: 'SG+Pembro vs Chemo+Pembro · Dato-DXd / SG 1L vs Hóa trị · SG 2L',
    primaryResult: 'ASCENT-04 (CPS ≥10): SG+Pembro mPFS 11,2 vs 7,8m (HR 0,65)! KN-355: mOS 23,0 vs 16,1m. TB-02 (CPS <10): Dato-DXd mPFS 10,8 vs 5,6m & mOS 23,7 vs 18,7m! ASCENT-03: SG mPFS 9,7 vs 6,9m. ASCENT 2L: mOS 12,1 vs 6,7m',
    clinicalMeaning: 'ADC bước lên Bước 1 mTNBC trong NCCN v2.2026 cho cả CPS ≥10 (SG+Pembro) lẫn CPS <10 (Dato-DXd / SG)!',
    isBreakthrough2025: true,
  },

  // 5.6 Tại chỗ GĐ IV
  {
    id: 'sabrcomet-nrgbr002',
    category: 'mbc_local',
    categoryLabel: '5.6 Tại chỗ GĐ IV',
    name: 'SABR-COMET vs NRG-BR002 (JCO 2022)',
    population: 'Di căn ít ổ (SABR-COMET đa u N=99 vs NRG-BR002 riêng UTV ≤4 ổ N=125)',
    comparison: 'SBRT tất cả ổ di căn + Toàn thân vs Toàn thân đơn thuần',
    primaryResult: 'SABR-COMET đa u: 5y OS 42,3 vs 17,7% (p=0,006). NHƯNG NRG-BR002 riêng UTV HOÀN TOÀN ÂM TÍNH (3y PFS 19,5 vs 32,8m, p=0,36; OS ngang nhau)',
    clinicalMeaning: 'KHÔNG làm SBRT đại trà ở de novo oligometastatic UTV; chỉ chọn lọc oligoprogression/oligopersistence.',
  },
  {
    id: 'ea2108-mumbai-jcog1017',
    category: 'mbc_local',
    categoryLabel: '5.6 Tại chỗ GĐ IV',
    name: 'ECOG-ACRIN EA2108 · Tata Mumbai · JCOG1017 (ASCO 2023)',
    population: 'UTV de novo Stage IV (EA2108 N=256; Mumbai N=350; JCOG1017 N=407)',
    comparison: 'Phẫu thuật cắt u nguyên phát (± RT) vs Toàn thân đơn thuần',
    primaryResult: 'EA2108 3y OS 67,9 vs 68,4% (p=0,57) · Mumbai mOS 19,2 vs 20,5m (p=0,79) · JCOG1017 mOS 75 vs 74m (p=0,27)',
    clinicalMeaning: '3 RCT hiện đại nhất quán tuyệt đối: KHÔNG mổ u nguyên phát thường quy để tăng OS (chỉ mổ giảm nhẹ/vệ sinh).',
  },
];
