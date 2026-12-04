import { HyponatremiaModule } from '../modules/hyponatremia';
import type { ClinicalTopic } from '../types/topic';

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
];

export const PLANNED_TOPICS_PREVIEW = [
  'Tăng Kali máu',
  'DKA / HHS',
  'Suy thận cấp (AKI)',
  'Toan chuyển hóa',
];
