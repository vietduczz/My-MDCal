import type { Tone } from './types';

export type Ajcc8StageLabel =
  | '0'
  | 'IA'
  | 'IB'
  | 'IIA'
  | 'IIB'
  | 'IIIA'
  | 'IIIB'
  | 'IIIC'
  | 'IV';

export type TnmGroupKey = 'A' | 'B' | 'C' | 'D' | 'E';
export type AjccGradeNum = 1 | 2 | 3;

export const RECEPTOR_COLUMNS = [
  { key: 'H+E+P+', label: 'H+ E+ P+', her2: true, er: true, pr: true },
  { key: 'H+E+P-', label: 'H+ E+ P−', her2: true, er: true, pr: false },
  { key: 'H+E-P+', label: 'H+ E− P+', her2: true, er: false, pr: true },
  { key: 'H+E-P-', label: 'H+ E− P−', her2: true, er: false, pr: false },
  { key: 'H-E+P+', label: 'H− E+ P+', her2: false, er: true, pr: true },
  { key: 'H-E+P-', label: 'H− E+ P−', her2: false, er: true, pr: false },
  { key: 'H-E-P+', label: 'H− E− P+', her2: false, er: false, pr: true },
  { key: 'H-E-P-', label: 'H− E− P−', her2: false, er: false, pr: false },
] as const;

export const TNM_GROUP_META: Record<
  TnmGroupKey,
  { title: string; combos: string }
> = {
  A: {
    title: 'Nhóm A',
    combos: 'T1* N0 M0 · T0 N1mi M0 · T1* N1mi M0',
  },
  B: {
    title: 'Nhóm B',
    combos: 'T0 N1** M0 · T1* N1** M0 · T2 N0 M0',
  },
  C: {
    title: 'Nhóm C',
    combos: 'T2 N1*** M0 · T3 N0 M0',
  },
  D: {
    title: 'Nhóm D',
    combos: 'T0 N2 M0 · T1* N2 M0 · T2 N2 M0 · T3 N1*** M0 · T3 N2 M0',
  },
  E: {
    title: 'Nhóm E',
    combos: 'T4 N0 M0 · T4 N1*** M0 · T4 N2 M0 · Any T N3 M0',
  },
};

/**
 * Official AJCC 8th Clinical Prognostic Stage Matrix (Section 5.2 — 120 combinations).
 * Column order matches RECEPTOR_COLUMNS:
 * [H+E+P+, H+E+P-, H+E-P+, H+E-P-, H-E+P+, H-E+P-, H-E-P+, H-E-P-]
 */
export const CLINICAL_PROGNOSTIC_MATRIX: Record<
  TnmGroupKey,
  Record<AjccGradeNum, readonly Ajcc8StageLabel[]>
> = {
  A: {
    1: ['IA', 'IA', 'IA', 'IA', 'IA', 'IA', 'IA', 'IB'],
    2: ['IA', 'IA', 'IA', 'IA', 'IA', 'IA', 'IA', 'IB'],
    3: ['IA', 'IA', 'IA', 'IA', 'IA', 'IB', 'IB', 'IB'],
  },
  B: {
    1: ['IB', 'IIA', 'IIA', 'IIA', 'IB', 'IIA', 'IIA', 'IIA'],
    2: ['IB', 'IIA', 'IIA', 'IIA', 'IB', 'IIA', 'IIA', 'IIB'],
    3: ['IB', 'IIA', 'IIA', 'IIA', 'IIA', 'IIB', 'IIB', 'IIB'],
  },
  C: {
    1: ['IB', 'IIA', 'IIA', 'IIB', 'IIA', 'IIB', 'IIB', 'IIB'],
    2: ['IB', 'IIA', 'IIA', 'IIB', 'IIA', 'IIB', 'IIB', 'IIIB'],
    3: ['IB', 'IIB', 'IIB', 'IIB', 'IIB', 'IIIA', 'IIIA', 'IIIB'],
  },
  D: {
    1: ['IIA', 'IIIA', 'IIIA', 'IIIA', 'IIA', 'IIIA', 'IIIA', 'IIIB'],
    2: ['IIA', 'IIIA', 'IIIA', 'IIIA', 'IIA', 'IIIA', 'IIIA', 'IIIB'],
    3: ['IIB', 'IIIA', 'IIIA', 'IIIA', 'IIIA', 'IIIB', 'IIIB', 'IIIC'],
  },
  E: {
    1: ['IIIA', 'IIIB', 'IIIB', 'IIIB', 'IIIB', 'IIIB', 'IIIB', 'IIIC'],
    2: ['IIIA', 'IIIB', 'IIIB', 'IIIB', 'IIIB', 'IIIB', 'IIIB', 'IIIC'],
    3: ['IIIB', 'IIIB', 'IIIB', 'IIIB', 'IIIB', 'IIIC', 'IIIC', 'IIIC'],
  },
};

/**
 * Official AJCC 8th Pathological Prognostic Stage Matrix (Section 5.3 — 120 combinations).
 * Applies ONLY when surgery is the initial treatment (NOT after neoadjuvant therapy).
 */
export const PATHOLOGICAL_PROGNOSTIC_MATRIX: Record<
  TnmGroupKey,
  Record<AjccGradeNum, readonly Ajcc8StageLabel[]>
> = {
  A: {
    1: ['IA', 'IA', 'IA', 'IA', 'IA', 'IA', 'IA', 'IA'],
    2: ['IA', 'IA', 'IA', 'IA', 'IA', 'IA', 'IA', 'IB'],
    3: ['IA', 'IA', 'IA', 'IA', 'IA', 'IA', 'IA', 'IB'],
  },
  B: {
    1: ['IA', 'IB', 'IB', 'IIA', 'IA', 'IB', 'IB', 'IIA'],
    2: ['IA', 'IB', 'IB', 'IIA', 'IA', 'IIA', 'IIA', 'IIA'],
    3: ['IA', 'IIA', 'IIA', 'IIA', 'IB', 'IIA', 'IIA', 'IIA'],
  },
  C: {
    1: ['IA', 'IIB', 'IIB', 'IIB', 'IA', 'IIB', 'IIB', 'IIB'],
    2: ['IB', 'IIB', 'IIB', 'IIB', 'IB', 'IIB', 'IIB', 'IIB'],
    3: ['IB', 'IIB', 'IIB', 'IIB', 'IIA', 'IIB', 'IIB', 'IIIA'],
  },
  D: {
    1: ['IB', 'IIIA', 'IIIA', 'IIIA', 'IB', 'IIIA', 'IIIA', 'IIIA'],
    2: ['IB', 'IIIA', 'IIIA', 'IIIA', 'IB', 'IIIA', 'IIIA', 'IIIB'],
    3: ['IIA', 'IIIA', 'IIIA', 'IIIA', 'IIB', 'IIIA', 'IIIA', 'IIIC'],
  },
  E: {
    1: ['IIIA', 'IIIB', 'IIIB', 'IIIB', 'IIIA', 'IIIB', 'IIIB', 'IIIB'],
    2: ['IIIA', 'IIIB', 'IIIB', 'IIIB', 'IIIA', 'IIIB', 'IIIB', 'IIIC'],
    3: ['IIIB', 'IIIB', 'IIIB', 'IIIB', 'IIIB', 'IIIC', 'IIIC', 'IIIC'],
  },
};

export const STAGE_RANK: Record<Ajcc8StageLabel, number> = {
  '0': 0,
  IA: 1,
  IB: 2,
  IIA: 3,
  IIB: 4,
  IIIA: 5,
  IIIB: 6,
  IIIC: 7,
  IV: 8,
};

export const ANATOMIC_STAGE_TABLE_5_1: Array<{
  stage: Ajcc8StageLabel;
  combos: string;
  tone: Tone;
}> = [
  { stage: '0', combos: 'Tis N0 M0', tone: 'emerald' },
  { stage: 'IA', combos: 'T1* N0 M0', tone: 'emerald' },
  { stage: 'IB', combos: 'T0 N1mi M0  |  T1* N1mi M0', tone: 'sky' },
  { stage: 'IIA', combos: 'T0 N1** M0  |  T1* N1** M0  |  T2 N0 M0', tone: 'sky' },
  { stage: 'IIB', combos: 'T2 N1*** M0  |  T3 N0 M0', tone: 'amber' },
  { stage: 'IIIA', combos: 'T0 N2 M0  |  T1* N2 M0  |  T2 N2 M0  |  T3 N1*** M0  |  T3 N2 M0', tone: 'orange' },
  { stage: 'IIIB', combos: 'T4 N0 M0  |  T4 N1*** M0  |  T4 N2 M0', tone: 'rose' },
  { stage: 'IIIC', combos: 'Any T N3 M0', tone: 'rose' },
  { stage: 'IV', combos: 'Any T Any N M1', tone: 'purple' },
];

export const AJCC8_EXCLUSIONS = [
  {
    entity: 'LCIS (Ung thư biểu mô tiểu thùy tại chỗ)',
    detail:
      'ĐÃ BỊ LOẠI BỎ HOÀN TOÀN khỏi pTis từ AJCC 8th (kể cả biến thể đa hình/độ cao) vì được xem là tổn thương lành tính / yếu tố nguy cơ.',
  },
  {
    entity: 'Sarcoma tuyến vú',
    detail: 'KHÔNG dùng TNM ung thư vú → xếp giai đoạn theo Sarcoma mô mềm (AJCC Chương 41).',
  },
  {
    entity: 'U diệp thể (Phyllodes tumor)',
    detail: 'KHÔNG dùng TNM ung thư vú → tham khảo NCCN PHYLL-1 / AJCC Chương 45.',
  },
  {
    entity: 'Lymphoma tuyến vú',
    detail: 'KHÔNG dùng TNM ung thư vú → xếp giai đoạn theo Lymphoma (AJCC Chương 79–81).',
  },
];

export const ICD_O_3_SITES = [
  { code: 'C50.0', site: 'Núm vú' },
  { code: 'C50.1', site: 'Trung tâm' },
  { code: 'C50.2', site: '1/4 trên trong' },
  { code: 'C50.3', site: '1/4 dưới trong' },
  { code: 'C50.4', site: '1/4 trên ngoài (~50% ca bệnh)' },
  { code: 'C50.5', site: '1/4 dưới ngoài' },
  { code: 'C50.6', site: 'Đuôi nách' },
  { code: 'C50.8', site: 'Chồng lấn' },
  { code: 'C50.9', site: 'Vú không đặc hiệu (NOS)' },
];

export const WHO_2019_HISTOLOGY_GROUPS = [
  {
    title: 'Thể tại chỗ (In situ)',
    tone: 'emerald' as Tone,
    detail:
      'DCIS (độ nhân thấp/trung bình/cao); Tân sinh nhú tại chỗ (DCIS nhú, Ung thư biểu mô nhú có vỏ bọc không thành phần xâm nhập điển hình → xếp pTis, biểu mô nhú đặc tại chỗ).',
  },
  {
    title: 'Thể xâm nhập chính (WHO 5th Ed 2019)',
    tone: 'sky' as Tone,
    detail:
      'IBC-NST (thể ống xâm nhập), vi xâm nhập, thể tiểu thùy xâm nhập (ILC), ống nhỏ (tubular), sàng (cribriform), nhầy (mucinous), u nang tuyến nhầy, vi nhú xâm nhập, nhú xâm nhập, nhú đặc xâm nhập, biệt hóa apocrine, thể dị sản (metaplastic), NET/NEC, thể giống tuyến nước bọt (acinic, adenoid cystic, chế tiết, biểu bì nhầy, đa hình), tế bào cao đảo cực.',
  },
  {
    title: '6 Thể mô bệnh học Tiên lượng Thuận lợi (Favorable Histologies)',
    tone: 'purple' as Tone,
    detail:
      'Thể ống nhỏ (tubular) · Thể sàng (cribriform) · Thể nhầy (mucinous) · Thể nang tuyến (adenoid cystic) · Thể dị sản tuyến-vảy độ thấp (low-grade adenosquamous metaplastic) · Thể dị sản giống u xơ độ thấp (low-grade fibromatosis-like metaplastic).',
  },
];

export const AJCC8_T_DEFS = [
  { code: 'TX', criteria: 'Không đánh giá được u nguyên phát', note: 'Chỉ dùng khi không có dữ liệu (VD mổ nơi khác không rõ kích thước).' },
  { code: 'T0', criteria: 'Không có bằng chứng u nguyên phát', note: 'Dùng cho ung thư vú ẩn (chỉ có hạch nách dương tính) hoặc ypT0.' },
  { code: 'Tis (DCIS)', criteria: 'Ung thư biểu mô ống tại chỗ (không thành phần xâm nhập)', note: 'LCIS đã bị loại bỏ hoàn toàn.' },
  { code: 'Tis (Paget)', criteria: 'Bệnh Paget núm vú KHÔNG kèm u xâm nhập hay DCIS trong nhu mô', note: 'Nếu có DCIS hoặc u xâm nhập bên dưới → xếp T theo tổn thương nhu mô + ghi chú Paget.' },
  { code: 'T1mi', criteria: 'Vi xâm nhập ≤ 1 mm', note: 'Nhiều ổ vi xâm nhập KHÔNG cộng dồn; chỉ lấy ổ lớn nhất.' },
  { code: 'T1a', criteria: '> 1 mm đến ≤ 5 mm', note: 'NGOẠI LỆ BẮT BUỘC: > 1,0 đến 1,4 mm (1,1–1,9 mm) PHẢI làm tròn LÊN 2 mm (T1a), KHÔNG làm tròn xuống 1 mm (T1mi)!' },
  { code: 'T1b', criteria: '> 5 mm đến ≤ 10 mm', note: 'Ngưỡng khác làm tròn đến mm gần nhất: 4,9 → 5 mm (T1a); 10,4 → 10 mm (T1b).' },
  { code: 'T1c', criteria: '> 10 mm đến ≤ 20 mm', note: '20,4 mm → 20 mm (T1c); 20,5 mm → 21 mm (T2).' },
  { code: 'T2', criteria: '> 20 mm đến ≤ 50 mm', note: 'Đa ổ đại thể cùng bên lấy đường kính ổ lớn nhất + thêm hậu tố (m).' },
  { code: 'T3', criteria: '> 50 mm', note: 'Ung thư 2 bên đồng thời phân giai đoạn độc lập từng bên.' },
  { code: 'T4a', criteria: 'Xâm lấn thành ngực (xương sườn, cơ liên sườn, cơ răng trước)', note: 'Xâm lấn cơ ngực lớn / cơ ngực bé đơn thuần KHÔNG xếp T4a!' },
  { code: 'T4b', criteria: 'Loét da vú và/hoặc nốt vệ tinh đại thể trên da cùng bên và/hoặc phù da (gồm da cam) chưa đủ tiêu chuẩn IBC', note: 'Chỉ xâm lấn trung bì vi thể, nốt vệ tinh vi thể hoặc co kéo da/tụt núm vú đơn thuần KHÔNG xếp T4b!' },
  { code: 'T4c', criteria: 'Có đồng thời cả T4a và T4b', note: '—' },
  { code: 'T4d', criteria: 'Ung thư vú thể viêm (IBC)', note: 'CHẨN ĐOÁN LÂM SÀNG: Hồng ban + phù da cam khởi phát nhanh ≤ 6 tháng chiếm ≥ 1/3 diện tích da vú + MBH xâm nhập. Chỉ có huyết khối bạch huyết bì không triệu chứng da KHÔNG xếp T4d.' },
];

export const AJCC8_CN_DEFS = [
  { code: 'cNX', criteria: 'Không đánh giá được hạch vùng (đã vét trước đó / không ghi nhận). Khám nách âm tính lâm sàng đủ xếp cN0.' },
  { code: 'cN0', criteria: 'Không di căn hạch vùng trên lâm sàng & hình ảnh học (nếu có).' },
  { code: 'cN1', criteria: 'Di căn hạch nách cùng bên chặng I–II, còn di động. Hậu tố (f) nếu xác nhận FNA/Core (mặc định đại di căn).' },
  { code: 'cN1mi', criteria: 'Vi di căn (> 0,2 đến ≤ 2,0 mm, ~200 TB) — chỉ dùng khi SLNB trước cắt u hoặc trước NAC (hậu tố (sn)).' },
  { code: 'cN2a', criteria: 'Di căn hạch nách cùng bên chặng I–II dính nhau (matted) hoặc dính cấu trúc lân cận.' },
  { code: 'cN2b', criteria: 'Di căn hạch vú trong cùng bên trên lâm sàng/hình ảnh học (trừ xạ hình bạch huyết) và KHÔNG có hạch nách (+).' },
  { code: 'cN3a', criteria: 'Di căn hạch hạ đòn cùng bên (chặng III) có hoặc không kèm hạch nách chặng I–II.' },
  { code: 'cN3b', criteria: 'Di căn hạch vú trong cùng bên (LS/CĐHA) KÈM di căn hạch nách chặng I–II.' },
  { code: 'cN3c', criteria: 'Di căn hạch thượng đòn cùng bên (có hoặc không kèm hạch nách/vú trong).' },
];

export const AJCC8_PN_DEFS = [
  { code: 'pNX', criteria: 'Không đánh giá được hạch vùng (không lấy hạch hoặc đã lấy trước đó).' },
  { code: 'pN0 / pN0(i+) / pN0(mol+)', criteria: 'Không di căn mô học hoặc chỉ có ITC (≤ 0,2 mm hoặc < 200 TB trên 1 mặt cắt ngang → pN0(i+)); RT-PCR (+) không thấy ITC trên H&E/IHC → pN0(mol+).' },
  { code: 'pN1mi', criteria: 'Vi di căn > 0,2 đến ≤ 2,0 mm (hoặc > 200 TB trên 1 mặt cắt ngang), KHÔNG có ổ nào > 2,0 mm.' },
  { code: 'pN1a', criteria: '1–3 hạch nách dương tính (> 0,2 mm), trong đó có ÍT NHẤT 1 ổ > 2,0 mm (không đếm hạch chỉ có ITC).' },
  { code: 'pN1b', criteria: 'Di căn hạch gác vú trong cùng bên (> 0,2 mm), âm tính trên lâm sàng/hình ảnh học.' },
  { code: 'pN1c', criteria: 'Kết hợp pN1a + pN1b.' },
  { code: 'pN2a', criteria: '4–9 hạch nách dương tính, có ít nhất 1 ổ > 2,0 mm.' },
  { code: 'pN2b', criteria: 'Di căn hạch vú trong cùng bên phát hiện LS/CĐHA kèm hạch nách âm tính mô bệnh học.' },
  { code: 'pN3a', criteria: '≥ 10 hạch nách dương tính (≥ 1 ổ > 2,0 mm) HOẶC di căn hạch hạ đòn (chặng III).' },
  { code: 'pN3b', criteria: 'pN1a/pN2a + cN2b (vú trong dương tính hình ảnh) HOẶC pN2a + pN1b (hạch gác vú trong dương tính).' },
  { code: 'pN3c', criteria: 'Di căn hạch thượng đòn cùng bên.' },
];

export const AJCC8_M_DEFS = [
  { code: 'cM0', criteria: 'Không có bằng chứng lâm sàng hoặc hình ảnh học di căn xa. KHÔNG TỒN TẠI pM0!' },
  { code: 'cM0(i+)', criteria: 'Không di căn xa LS/CĐHA nhưng có CTC máu/tủy xương hoặc mô ngoài hạch vùng ≤ 0,2 mm → vẫn xếp giai đoạn như M0.' },
  { code: 'cM1', criteria: 'Có di căn xa trên lâm sàng và/hoặc hình ảnh học → tự động Giai đoạn IV.' },
  { code: 'pM1', criteria: 'Di căn xa xác nhận mô bệnh học (tạng xa hoặc hạch ngoài vùng > 0,2 mm, gồm hạch nách/vú trong/thượng đòn đối bên, hạch cổ thấp ngoài hố thượng đòn) → tự động Giai đoạn IV.' },
];

export const STAGING_WORKUP_4_GROUPS = [
  {
    group: 'Giai đoạn sớm (GĐ I–IIB, không triệu chứng gợi ý di căn)',
    tone: 'emerald' as Tone,
    items: [
      'Bắt buộc: Chụp nhũ ảnh chẩn đoán 2 bên (± siêu âm vú/nách), sinh thiết lõi xác định MBH + ER/PR/HER2, công thức máu (CBC), sinh hóa gan–thận + ALP. Tư vấn di truyền nếu đủ tiêu chuẩn.',
      'KHÔNG làm thường quy: CT ngực/bụng/chậu, xạ hình xương, FDG PET/CT nếu không có triệu chứng lâm sàng hoặc bất thường men gan/ALP.',
    ],
  },
  {
    group: 'Giai đoạn tiến triển tại chỗ (cT3 N1, GĐ IIIA–IIIC) hoặc Thể viêm (T4d)',
    tone: 'amber' as Tone,
    items: [
      'Khuyến cáo làm đầy đủ: CT ngực có cản quang + CT bụng/chậu có cản quang (hoặc MRI bụng) + Xạ hình xương (hoặc NaF PET/CT).',
      'FDG PET/CT có thể thay thế hoặc bổ sung khi CT/xạ hình xương không rõ ràng (đặc biệt hữu ích ở GĐ III và IBC).',
    ],
  },
  {
    group: 'Có triệu chứng khu trú ở bất kỳ giai đoạn nào',
    tone: 'sky' as Tone,
    items: [
      'Đau xương / tăng ALP → Xạ hình xương hoặc PET/CT.',
      'Triệu chứng bụng / tăng men gan → CT hoặc MRI bụng.',
      'Triệu chứng hô hấp → CT ngực.',
      'Triệu chứng thần kinh → MRI não có cản từ.',
    ],
  },
  {
    group: 'Thai kỳ (NCCN PREG-1)',
    tone: 'rose' as Tone,
    items: [
      'An toàn: X-quang ngực (che chắn bụng), siêu âm gan, MRI KHÔNG tiêm gadolinium nếu cần đánh giá xương/não.',
      'CHỐNG CHỈ ĐỊNH: CT / PET / xạ hình xương thường quy và thuốc cản từ gadolinium.',
    ],
  },
];

export const AJCC8_EIGHT_RED_FLAGS = [
  {
    num: 1,
    title: 'Hạ giai đoạn tiên lượng ≠ Giảm điều trị!',
    detail:
      'VD pT3 pN1a G2 HER2+ ER+ PR+ có GĐ Giải phẫu IIIA nhưng GĐ Tiên lượng Mô bệnh học chỉ là IB — phản ánh sống còn KHI đã được điều trị đa mô thức chuẩn đầy đủ; TUYỆT ĐỐI KHÔNG dùng mức hạ giai đoạn để cắt giảm điều trị toàn thân.',
  },
  {
    num: 2,
    title: 'Chặn lỗi pM0 (KHÔNG tồn tại pM0 trong AJCC)',
    detail:
      'Chỉ có thể chứng minh M0 về mặt lâm sàng → pTNM và ypTNM luôn ghép với cM0 (hoặc cM0(i+), cM1, pM1). Quy tắc cửa sổ 4 tháng: phát hiện M1 trong 4 tháng sau mổ (chưa tiến triển) chuyển thành GĐ IV.',
  },
  {
    num: 3,
    title: 'Chặn lỗi làm tròn T1mi vs T1a (> 1,0–1,4 mm → 2 mm)',
    detail:
      'Kích thước > 1,0 đến 1,4 mm (và 1,1–1,9 mm) PHẢI làm tròn LÊN 2 mm (T1a), tuyệt đối không làm tròn xuống 1 mm (T1mi). Các ngưỡng khác làm tròn đến mm gần nhất (4,9→5 T1a; 10,4→10 T1b; 20,4→20 T1c; 20,5→21 T2).',
  },
  {
    num: 4,
    title: 'Chặn lỗi LCIS (đã bị xóa khỏi Tis)',
    detail:
      'LCIS cổ điển và biến thể đa hình/độ cao đều không còn xếp Tis trong AJCC 8th; quản lý như tổn thương nguy cơ cao (Sarcoma: Chương 41; Phyllodes: PHYLL-1/Chương 45; Lymphoma: Chương 79–81).',
  },
  {
    num: 5,
    title: 'Chặn lỗi T4a với cơ ngực lớn/bé',
    detail:
      'Thành ngực chỉ gồm xương sườn, cơ liên sườn và cơ răng trước (serratus anterior). Xâm lấn cơ ngực lớn/bé đơn thuần KHÔNG xếp T4a mà xếp T theo kích thước u.',
  },
  {
    num: 6,
    title: 'Cảnh báo pCR giả sau tân bổ trợ',
    detail:
      'ypT0 hoặc ypTis kèm ypN0 mới đạt pCR. Nếu còn LVI (+) đơn thuần dù hết ổ u nhu mô, hoặc còn tế bào u đơn lẻ trong hạch ypN0(i+) → KHÔNG ĐẠT pCR!',
  },
  {
    num: 7,
    title: 'Cảnh báo ER-low-positive (1%–10%)',
    detail:
      'Trong bảng AJCC 8th vẫn tra cột ER(+), nhưng NCCN v2.2026 (BINV-A) tách riêng ER 1–10% vì hành vi sinh học gần TNBC → cần cân nhắc điều trị tương tự TNBC + hội chẩn MDT.',
  },
  {
    num: 8,
    title: 'Chặn lỗi T0 N+ / Tis N+ thiếu dấu ấn sinh học',
    detail:
      'Khi u nguyên phát là T0 (ung thư vú ẩn) hoặc Tis kèm N+ → bắt buộc lấy Grade, ER, PR, HER2 từ khối u trong HẠCH để tra Giai đoạn Tiên lượng.',
  },
];
