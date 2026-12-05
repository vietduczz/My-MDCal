import { lazy } from 'react';
import type { ClinicalTopic } from '../types/topic';

const HyponatremiaModule = lazy(() => import('../modules/hyponatremia'));
const HypernatremiaModule = lazy(() => import('../modules/hypernatremia'));
const HypokalemiaModule = lazy(() => import('../modules/hypokalemia'));
const HyperkalemiaModule = lazy(() => import('../modules/hyperkalemia'));
const HypercalcemiaModule = lazy(() => import('../modules/hypercalcemia'));

/**
 * DANH MỤC CHỦ ĐỀ NỘI KHOA LÂM SÀNG (Modular Topic Registry)
 * ------------------------------------------------------------
 * Để thêm chủ đề Nội khoa mới (ví dụ Tăng Kali máu, DKA/HHS, Suy thận cấp,
 * Toan chuyển hóa...):
 *   1. Tạo thư mục module độc lập tại `src/modules/<ten-chu-de>/index.tsx`
 *   2. Import component chính và thêm 1 mục mới vào mảng `CLINICAL_TOPICS` dưới đây.
 *   3. Menu tra cứu, thanh tìm kiếm và định tuyến sẽ tự động hiển thị mà không cần sửa lõi ứng dụng.
 */
export const CLINICAL_TOPICS: ClinicalTopic[] = [
  {
    id: 'hyponatremia',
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
    badge: '4 mục',
    status: 'active',
    iconName: 'droplets',
    component: HyponatremiaModule,
  },
  {
    id: 'hypernatremia',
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
    badge: '4 mục',
    status: 'active',
    iconName: 'flask',
    component: HypernatremiaModule,
  },
  {
    id: 'hypokalemia',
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
    badge: '4 mục',
    status: 'active',
    iconName: 'zap',
    component: HypokalemiaModule,
  },
  {
    id: 'hyperkalemia',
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
    badge: '4 mục',
    status: 'active',
    iconName: 'heart-pulse',
    component: HyperkalemiaModule,
  },
  {
    id: 'hypercalcemia',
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
    badge: '4 mục',
    status: 'active',
    iconName: 'activity',
    component: HypercalcemiaModule,
  },
];

export const PLANNED_TOPICS_PREVIEW = [
  'DKA / HHS',
  'Suy thận cấp (AKI)',
  'Toan chuyển hóa',
];
