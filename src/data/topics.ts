import { lazy } from 'react';
import type {
  ClinicalModeConfig,
  ClinicalModeId,
  ClinicalTopic,
} from '../types/topic';

const HyponatremiaModule = lazy(() => import('../modules/hyponatremia'));
const HypernatremiaModule = lazy(() => import('../modules/hypernatremia'));
const HypokalemiaModule = lazy(() => import('../modules/hypokalemia'));
const HyperkalemiaModule = lazy(() => import('../modules/hyperkalemia'));
const HypercalcemiaModule = lazy(() => import('../modules/hypercalcemia'));
const HypoalbuminemiaModule = lazy(() => import('../modules/hypoalbuminemia'));
const CancerVteModule = lazy(() => import('../modules/cancer-vte'));
const AntibioticsModule = lazy(() => import('../modules/antibiotics'));
const RectalRadiotherapyModule = lazy(
  () => import('../modules/rectal-radiotherapy')
);

export const APP_BRAND = 'MyMDCal';
export const APP_NAME = 'Sổ tay Ung thư lâm sàng';

/**
 * 3 CHẾ ĐỘ CHUYÊN KHOA CHÍNH CỦA ỨNG DỤNG
 * - Nội khoa: toàn bộ các chuyên đề nội khoa – hỗ trợ điều trị ung thư
 * - Xạ trị: các công cụ tính toán sinh học tia xạ, OAR, xử trí độc tính & xạ cấp cứu
 * - Hóa trị: các công cụ tính liều BSA/AUC, CINV, thoát mạch & chỉnh liều gan – thận
 */
export const CLINICAL_MODES: ClinicalModeConfig[] = [
  {
    id: 'internal-medicine',
    slug: 'noi-khoa',
    label: 'Nội khoa',
    englishLabel: 'Internal Medicine',
    shortDescription:
      'Rối loạn điện giải, hồi sức, chống đông huyết khối và sử dụng kháng sinh lâm sàng ở bệnh nhân ung thư.',
    searchPlaceholder: 'Tìm chủ đề, SIADH, KCl, VTE, kháng sinh...',
    plannedTopics: ['DKA / HHS', 'Suy thận cấp (AKI)', 'Toan chuyển hóa'],
    plannedFeatures: [
      {
        title: 'Cấp cứu Nội tiết (DKA / HHS)',
        description:
          'Bù dịch, hiệu chỉnh Kali, bơm tiêm điện Insulin và tiêu chuẩn chuyển tiêm dưới da.',
      },
      {
        title: 'Suy thận cấp (AKI)',
        description:
          'Phân độ KDIGO, phân biệt trước thận – tại thận – sau thận và chỉ định lọc máu cấp cứu.',
      },
    ],
  },
  {
    id: 'radiotherapy',
    slug: 'xa-tri',
    label: 'Xạ trị',
    englishLabel: 'Radiation Oncology',
    shortDescription:
      'Công cụ sinh học bức xạ, quy đổi phân liều, xạ trị cấp cứu ung bướu và quản lý độc tính tia xạ.',
    searchPlaceholder: 'Tìm chuyên đề Xạ trị hoặc chủ đề khác...',
    plannedTopics: [
      'BED / EQD2',
      'Xạ trị cấp cứu',
      'Giới hạn OAR',
      'Độc tính tia xạ',
    ],
    plannedFeatures: [
      {
        title: 'Tính toán BED & EQD2',
        description:
          'Quy đổi liều sinh học hiệu dụng theo tỷ số α/β, bù gián đoạn xạ trị và so sánh phác đồ phân liều.',
      },
      {
        title: 'Xạ trị cấp cứu Ung bướu',
        description:
          'Chèn ép tủy sống (MSCC), hội chứng tĩnh mạch chủ trên (SVCS), xuất huyết khối u và di căn não.',
      },
      {
        title: 'Giới hạn liều cơ quan lành (OAR)',
        description:
          'Tra cứu nhanh ngưỡng dung nạp cơ quan nguy cấp (QUANTEC / HyTEC) theo xạ quy ước & SBRT.',
      },
      {
        title: 'Xử trí độc tính do tia xạ',
        description:
          'Đánh giá phân độ và chăm sóc viêm da tia xạ, viêm niêm mạc miệng – thực quản, viêm phổi do xạ.',
      },
    ],
  },
  {
    id: 'chemotherapy',
    slug: 'hoa-tri',
    label: 'Hóa trị',
    englishLabel: 'Medical Oncology · Chemotherapy',
    shortDescription:
      'Tính liều hóa chất toàn thân, dự phòng nôn (CINV), xử trí thoát mạch và hiệu chỉnh liều theo huyết học – gan – thận.',
    searchPlaceholder: 'Tìm chuyên đề Hóa trị hoặc chủ đề khác...',
    plannedTopics: [
      'BSA & AUC Calvert',
      'Dự phòng nôn (CINV)',
      'Thoát mạch hóa chất',
      'Chỉnh liều gan – thận',
    ],
    plannedFeatures: [
      {
        title: 'Tính diện tích da (BSA) & AUC Carboplatin',
        description:
          'Công thức Mosteller / Du Bois, tính liều Carboplatin theo Calvert và chuẩn hóa mức lọc cầu thận.',
      },
      {
        title: 'Dự phòng buồn nôn – nôn (CINV)',
        description:
          'Phân tầng nguy cơ gây nôn (HEC / MEC / LEC) và phác đồ chống nôn chuẩn theo NCCN / MASCC.',
      },
      {
        title: 'Xử trí thoát mạch & phản ứng truyền',
        description:
          'Nhận diện thuốc gây hoại tử (Vesicant), phác đồ chườm nóng/lạnh và thuốc giải độc tại chỗ.',
      },
      {
        title: 'Hiệu chỉnh liều theo huyết học & gan – thận',
        description:
          'Kiểm tra ngưỡng ANC / Tiểu cầu trước chu kỳ và quy tắc giảm liều theo Bilirubin, AST/ALT, CrCl.',
      },
    ],
  },
];

export const DEFAULT_MODE_ID: ClinicalModeId = 'internal-medicine';

export function getModeConfig(modeId: ClinicalModeId): ClinicalModeConfig {
  return (
    CLINICAL_MODES.find((m) => m.id === modeId) ?? CLINICAL_MODES[0]
  );
}

export function getModeBySlug(slug: string): ClinicalModeConfig | undefined {
  return CLINICAL_MODES.find((m) => m.slug === slug || m.id === slug);
}

/**
 * DANH MỤC CHỦ ĐỀ LÂM SÀNG (Modular Topic Registry)
 * ------------------------------------------------------------
 * Để thêm chủ đề mới vào bất kỳ chế độ nào ('internal-medicine' | 'radiotherapy' | 'chemotherapy'):
 *   1. Tạo thư mục module độc lập tại `src/modules/<ten-chu-de>/index.tsx` kèm tab `Ôn Tập (10 Câu)` dùng `<TopicQuizTab />`.
 *   2. Tạo ngân hàng đúng 50 câu hỏi cố định + ≥ 2 bộ tự sinh bài toán động tại `src/quiz/banks/<tenChuDe>.ts`
 *      và đăng ký lazy loader trong `TOPIC_QUIZ_LOADERS` (`src/quiz/banks/index.ts`).
 *   3. Import component chính và thêm 1 mục mới vào mảng `CLINICAL_TOPICS` kèm `mode`.
 *   4. Chạy `npm test` (tự động kiểm định đủ 50 câu/chủ đề) và `npm run build`.
 */
export const CLINICAL_TOPICS: ClinicalTopic[] = [
  {
    id: 'hyponatremia',
    mode: 'internal-medicine',
    title: 'Hạ Natri máu',
    englishTitle: 'Hyponatremia',
    shortTitle: 'Hạ Na⁺ máu',
    specialty: 'Điện giải',
    summary:
      'Tính bù dịch Adrogué–Madias, cảnh báo ODS, Bolus & pha NaCl 3%, phác đồ SIADH và cạm bẫy ung thư.',
    keywords: [
      'ha natri',
      'hyponatremia',
      'na',
      'natri',
      'siadh',
      'nacl 3%',
      'adrogue madias',
      'ods',
      'katz',
      'furst',
      'rsws',
      'cisplatin',
      'tolvaptan',
      'urea',
      'dien giai',
    ],
    badge: '5 mục',
    status: 'active',
    iconName: 'droplets',
    component: HyponatremiaModule,
  },
  {
    id: 'hypernatremia',
    mode: 'internal-medicine',
    title: 'Tăng Natri máu',
    englishTitle: 'Hypernatremia',
    shortTitle: 'Tăng Na⁺ máu',
    specialty: 'Điện giải',
    summary:
      'Tự đề xuất dịch truyền & thời gian giảm Na⁺ an toàn, nước tự do thiếu (BYT), Adrogué–Madias, cH₂Oe và đái tháo nhạt.',
    keywords: [
      'tang natri',
      'hypernatremia',
      'na',
      'natri',
      'nuoc tu do thieu',
      'free water deficit',
      'nacl 0.45',
      'd5w',
      'glucose 5%',
      'adrogue madias',
      'dai thao nhat',
      'avp-d',
      'avp-r',
      'ddavp',
      'ch2oe',
      'phu nao hoi ung',
      'dien giai',
    ],
    badge: '5 mục',
    status: 'active',
    iconName: 'flask',
    component: HypernatremiaModule,
  },
  {
    id: 'hypokalemia',
    mode: 'internal-medicine',
    title: 'Hạ Kali máu',
    englishTitle: 'Hypokalemia',
    shortTitle: 'Hạ K⁺ máu',
    specialty: 'Điện giải',
    summary:
      'Tính liều KCl uống/IV, quy đổi ống KCl 10% & viên 500/600 mg, giới hạn ngoại biên vs trung tâm, ECG và hạ Magie.',
    keywords: [
      'ha kali',
      'hypokalemia',
      'kali',
      'kcl',
      'kcl 10%',
      'kaleorid',
      'panangin',
      'magie',
      'mgso4',
      'ecg',
      'song u',
      'qtc',
      'digoxin',
      'cisplatin',
      'cetuximab',
      'refeeding',
      'dien giai',
    ],
    badge: '5 mục',
    status: 'active',
    iconName: 'zap',
    component: HypokalemiaModule,
  },
  {
    id: 'hyperkalemia',
    mode: 'internal-medicine',
    title: 'Tăng Kali máu',
    englishTitle: 'Hyperkalemia',
    shortTitle: 'Tăng K⁺ máu',
    specialty: 'Điện giải',
    summary:
      'Cấp cứu 3 trụ cột (Calci, Insulin–Glucose tự động, Salbutamol, SZC/Kayexalate/Lọc máu), TLS và giả tăng K⁺.',
    keywords: [
      'tang kali',
      'hyperkalemia',
      'kali',
      'calci',
      'calcium gluconate',
      'calcium chloride',
      'insulin',
      'glucose',
      'salbutamol',
      'nahco3',
      'lokelma',
      'szc',
      'kayexalate',
      'loc mau',
      'tls',
      'ly giai khoi u',
      'gia tang kali',
      'ecg',
      'song t nhon',
      'dien giai',
    ],
    badge: '5 mục',
    status: 'active',
    iconName: 'heart-pulse',
    component: HyperkalemiaModule,
  },
  {
    id: 'hypercalcemia',
    mode: 'internal-medicine',
    title: 'Tăng Calci máu',
    englishTitle: 'Hypercalcemia',
    shortTitle: 'Tăng Ca²⁺ máu',
    specialty: 'Điện giải',
    summary:
      'Tính Ca²⁺ hiệu chỉnh theo Albumin, liều Calcitonin/Pamidronate, bảng CrCl Zoledronic, Denosumab và 4 cơ chế ung thư (HCM).',
    keywords: [
      'tang calci',
      'tang canxi',
      'hypercalcemia',
      'calci',
      'canxi',
      'albumin',
      'zoledronic',
      'zometa',
      'denosumab',
      'pamidronate',
      'calcitonin',
      'hcm',
      'pthrp',
      'da u tuy xuong',
      'u lympho',
      'qt ngan',
      'digoxin',
      'onj',
      'dien giai',
    ],
    badge: '5 mục',
    status: 'active',
    iconName: 'activity',
    component: HypercalcemiaModule,
  },
  {
    id: 'hypoalbuminemia',
    mode: 'internal-medicine',
    title: 'Hạ Albumin máu',
    englishTitle: 'Hypoalbuminemia',
    shortTitle: 'Hạ Albumin',
    specialty: 'Hồi sức',
    summary:
      'Thẩm định chỉ định truyền Albumin TM (ICTMG 2024), liều xơ gan (SBP, HRS, chọc báng), bù BN Ung thư < 25 g/L (Công thức 2), quy đổi chai 5%/20%/25% & TACO.',
    keywords: [
      'ha albumin',
      'hypoalbuminemia',
      'albumin',
      'ictmg',
      'xo gan',
      'sbp',
      'hrs',
      'choc bang',
      'dich bang',
      'picd',
      'taco',
      'sepsis',
      'than hu',
      'suy kiet',
      'cachexia',
      'ung thu',
      'cong thuc 2',
      'phenytoin',
      'warfarin',
      'hoi suc',
    ],
    badge: '5 mục',
    status: 'active',
    iconName: 'stethoscope',
    component: HypoalbuminemiaModule,
  },
  {
    id: 'cancer-vte',
    mode: 'internal-medicine',
    title: 'Huyết khối TM Ung thư',
    englishTitle: 'Cancer-Associated VTE (CAT)',
    shortTitle: 'VTE Ung thư',
    specialty: 'Ung bướu',
    summary:
      'Điều trị & dự phòng VTE ở BN ung thư (NCCN 1.2026), chọn DOAC/LMWH/UFH, quy tắc PLT 50/25, 5 thang điểm (Khorana, Padua, IMPROVE, sPESI, 4T) & hóa giải chảy máu.',
    keywords: [
      'huyet khoi',
      'huyet khoi tinh mach',
      'vte',
      'cat',
      'dvt',
      'pe',
      'thuyen tac phoi',
      'chong dong',
      'enoxaparin',
      'lovenox',
      'lmwh',
      'ufh',
      'heparin',
      'apixaban',
      'eliquis',
      'rivaroxaban',
      'xarelto',
      'doac',
      'warfarin',
      'sintrom',
      'khorana',
      'padua',
      'improve',
      'spesi',
      '4t',
      'hit',
      'protamine',
      'pcc',
      'idarucizumab',
      'rt-pa',
      'alteplase',
      'ivc',
      'crt',
      'catheter',
      'tieu cau',
      'ung thu',
      'nccn',
    ],
    badge: '5 mục',
    status: 'active',
    iconName: 'ribbon',
    component: CancerVteModule,
  },
  {
    id: 'antibiotics',
    mode: 'internal-medicine',
    title: 'Sử dụng Kháng sinh',
    englishTitle: 'Antibiotics (BYT 708)',
    shortTitle: 'Kháng sinh',
    specialty: 'Truyền nhiễm',
    summary:
      '15 bệnh lý nhiễm khuẩn (QĐ 708/BYT), 24 kháng sinh tiêm/truyền (Phụ lục 4), tính CrCl Cockcroft–Gault, chỉnh liều gan–thận, MASCC, tốc độ truyền (mL/giờ & giọt/phút) & tương tác.',
    keywords: [
      'khang sinh',
      'antibiotic',
      'nhiem khuan',
      'byt 708',
      'crcl',
      'cockcroft gault',
      'ibw',
      'adjbw',
      'mascc',
      'giot phut',
      'copd',
      'cap',
      'hap',
      'viem phoi',
      'ap xe phoi',
      'nhiem khuan huyet',
      'soc nhiem khuan',
      'viem mo bao',
      'duong mat',
      'ap xe gan',
      'viem phuc mac',
      'viem mang nao',
      'viem xuong tuy',
      'viem than be than',
      'viem bang quang',
      'sot giam bach cau hat',
      'vancomycin',
      'meropenem',
      'imipenem',
      'cefepime',
      'ceftriaxone',
      'cefoperazone',
      'piperacillin',
      'pip-tazo',
      'amikacin',
      'gentamicin',
      'levofloxacin',
      'ciprofloxacin',
      'moxifloxacin',
      'metronidazole',
      'fosfomycin',
      'cotrimoxazole',
      'red-man',
      'valproate',
      'xuong thang',
    ],
    badge: '5 mục',
    status: 'active',
    iconName: 'pill',
    component: AntibioticsModule,
  },
  {
    id: 'rectal-radiotherapy',
    mode: 'radiotherapy',
    title: 'Xạ trị Ung thư trực tràng',
    englishTitle: 'Rectal Cancer RT (SFRO/ESTRO)',
    shortTitle: 'Xạ trị Trực tràng',
    specialty: 'Xạ trị',
    summary:
      'Kế hoạch xạ trị LCRT/TNT/SCRT/Hậu phẫu/Bảo tồn/Triệu chứng (SFRO 2025, ESTRO 2026 & Stanford Ch. 18), tự tính BED/EQD2 (α/β 10/5/3), BSA, CrCl, đơn Capecitabine/5-FU, thể tích GTV/CTV/PTV & ràng buộc OAR.',
    keywords: [
      'xa tri',
      'truc trang',
      'ung thu truc trang',
      'rectal',
      'radiotherapy',
      'sfro 2025',
      'estro 2026',
      'stanford',
      'lcrt',
      'scrt',
      'tnt',
      'prodige 23',
      'rapido',
      'cap50',
      'capecitabine',
      '5-fu',
      'bed',
      'eqd2',
      'bsa',
      'mosteller',
      'crcl',
      'gtv',
      'ctv',
      'ptv',
      'oar',
      'spc_bowel',
      'imrt',
      'vmat',
      'igrt',
      'cbct',
      'sib',
      'crm',
      'emvi',
      'tme',
      'papillon',
      'watch and wait',
      'apr',
      'dpd',
    ],
    badge: '5 mục',
    status: 'active',
    iconName: 'radiation',
    component: RectalRadiotherapyModule,
  },
];

export const PLANNED_TOPICS_PREVIEW = [
  'DKA / HHS',
  'Suy thận cấp (AKI)',
  'Toan chuyển hóa',
];
