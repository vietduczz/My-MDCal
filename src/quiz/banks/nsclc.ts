import {
  calculateAmivantamabPlan,
  calculatePreopPulmonaryFunction,
  calculateTnmStage,
  evaluateLdctScreening,
} from '../../modules/nsclc/calculations';
import type {
  MCategory,
  NCategory,
  ResectionType,
  StageGroup,
  TCategory,
} from '../../modules/nsclc/types';
import { formatViNumber } from '../../utils/format';
import { pickRandom } from '../engine';
import type { TopicQuizBank } from '../types';

export const NSCLC_QUIZ_BANK: TopicQuizBank = {
  topicId: 'nsclc',
  curated: [
    // === PHẦN 1: TỔNG QUAN, DỊCH TỄ, NGUY CƠ, TẦM SOÁT, MÔ BỆNH HỌC & LÂM SÀNG (c01–c09) ===
    {
      id: 'nsclc-c01',
      type: 'mcq',
      category: 'Dịch tễ Việt Nam (GLOBOCAN 2022)',
      prompt:
        'Theo GLOBOCAN 2022 đối chiếu biểu đồ ASR tại Việt Nam, ung thư phổi đứng thứ hạng nào về số ca mắc mới chung và tử vong chung ở cả hai giới?',
      options: [
        'Mắc mới đứng #3 (24.426 ca; sau Vú và Gan) và tử vong đứng #2 (22.597 ca; ASR 18,7 sau Ung thư Gan 19,3)',
        'Mắc mới đứng #1 và tử vong đứng #1 tuyệt đối tại Việt Nam',
        'Mắc mới đứng #5 và tử vong đứng #4 tại Việt Nam',
        'Mắc mới đứng #2 và tử vong đứng #3 sau Gan và Dạ dày',
      ],
      correctOption:
        'Mắc mới đứng #3 (24.426 ca; sau Vú và Gan) và tử vong đứng #2 (22.597 ca; ASR 18,7 sau Ung thư Gan 19,3)',
      explanation:
        'Tại Việt Nam (GLOBOCAN 2022, 180.480 ca ung thư mới): Phổi có 24.426 ca mắc mới (#3 sau Vú 24.563 và Gan 24.502) và 22.597 ca tử vong (#2 sau Ung thư Gan 23.333 ca; ASR Gan 19,3 > Phổi 18,7).',
    },
    {
      id: 'nsclc-c02',
      type: 'mcq',
      category: 'Nguy cơ & Dự phòng',
      prompt:
        'Biện pháp hoặc tác nhân nào sau đây được CHỐNG CHỈ ĐỊNH cho người hút thuốc lá vì các thử nghiệm ATBC và CARET chứng minh làm TĂNG tỷ lệ mắc ung thư phổi?',
      options: [
        'Uống viên thực phẩm chức năng bổ sung Beta-carotene liều cao',
        'Liệu pháp thay thế Nicotine (NRT) kết hợp Varenicline',
        'Chụp cắt lớp vi tính liều thấp (LDCT) hàng năm',
        'Ăn rau quả tươi giàu carotenoid tự nhiên trong chế độ ăn',
      ],
      correctOption:
        'Uống viên thực phẩm chức năng bổ sung Beta-carotene liều cao',
      explanation:
        'Các thử nghiệm ATBC và CARET chứng minh uống viên bổ sung β-carotene liều cao làm TĂNG tỷ lệ mắc ung thư phổi ở người hút thuốc; ngược lại rau quả tươi tự nhiên có lợi.',
    },
    {
      id: 'nsclc-c03',
      type: 'mcq',
      category: 'Tầm soát LDCT (NCCN v1.2026)',
      prompt:
        'Điểm khác biệt cốt lõi của tiêu chuẩn tầm soát LDCT theo NCCN Screening v1.2026 so với USPSTF 2021 và CMS 2022 là gì?',
      options: [
        'Bỏ giới hạn thời gian đã cai thuốc ≤15 năm, bỏ tuổi trần cứng (từ ≥50t) và thêm nhánh Category 2B (≥20 năm hút thuốc)',
        'Chỉ tầm soát bằng X-quang ngực thẳng phối hợp tế bào học đờm hàng năm',
        'Yêu cầu phải cai thuốc ≤10 năm và chỉ áp dụng cho người 55–74 tuổi',
        'Áp dụng cho mọi người phơi nhiễm khói thuốc thụ động đơn độc mà không cần hút thuốc',
      ],
      correctOption:
        'Bỏ giới hạn thời gian đã cai thuốc ≤15 năm, bỏ tuổi trần cứng (từ ≥50t) và thêm nhánh Category 2B (≥20 năm hút thuốc)',
      explanation:
        'NCCN v1.2026 bác bỏ ngưỡng cai ≤15 năm (vì >40% ca ở cựu người hút xảy ra sau >15 năm cai), không đặt tuổi trần cứng (miễn đủ sức điều trị triệt căn và không có bệnh cạnh tranh tử vong gần), và giữ nhánh Cat 2B ≥20 năm hút giúp giảm bất bình đẳng.',
    },
    {
      id: 'nsclc-c04',
      type: 'fill_blank',
      category: 'Tầm soát & Quản lý Nốt phổi',
      prompt:
        'Trong NCCN Screening v1.2026, ngưỡng kích thước phân tách theo dõi 12 tháng so với 6 tháng đối với nốt kính mờ thuần (GGO) nền đã được siết chặt xuống còn ______ mm (chặt hơn mức 30 mm của Lung-RADS 1.1).',
      inputMode: 'numeric',
      expectedNumber: 20,
      tolerance: 0,
      displayAnswer: '20',
      unit: 'mm',
      placeholder: 'Nhập số mm...',
      explanation:
        'NCCN Screening v1.2026 quy định nốt GGO nền <20 mm chụp lại LDCT mỗi 12 tháng, còn ≥20 mm chụp lại sau 6 tháng (chặt hơn mốc 30 mm của Lung-RADS 1.1).',
    },
    {
      id: 'nsclc-c05',
      type: 'true_false',
      category: 'Quản lý Nốt phổi',
      prompt:
        'Có thể áp dụng trực tiếp hướng dẫn Fleischner (nốt phát hiện tình cờ) để quản lý nốt phổi phát hiện qua chương trình tầm soát định kỳ bằng LDCT.',
      correctAnswer: false,
      explanation:
        'SAI. TUYỆT ĐỐI KHÔNG áp dụng hướng dẫn Fleischner (dành cho nốt tình cờ) vào quần thể tầm soát định kỳ LDCT — phải sử dụng Lung-RADS v2022 / NCCN Screening v1.2026.',
    },
    {
      id: 'nsclc-c06',
      type: 'fill_blank',
      category: 'Kỹ thuật LDCT chuẩn (LCS-A)',
      prompt:
        'Theo thông số kỹ thuật chuẩn LCS-A (NCCN v1.2026), chụp LDCT ngực tầm soát ung thư phổi KHÔNG tiêm cản quang phải có liều bức xạ CTDIvol ≤ ______ mGy (và bề dày lát cắt ≤ 1,5 mm).',
      inputMode: 'numeric',
      expectedNumber: 3,
      tolerance: 0,
      displayAnswer: '3',
      unit: 'mGy',
      placeholder: 'Nhập mGy...',
      explanation:
        'Chuẩn LCS-A quy định CTDIvol ≤ 3 mGy (liều hiệu dụng ≤ 3 mSv với BMI ≤30 và ≤ 5 mSv với BMI >30; thực tế trung bình ~1,5 mSv), lát cắt ≤ 1,5 mm, máy ≥16 dãy, không cản quang.',
    },
    {
      id: 'nsclc-c07',
      type: 'mcq',
      category: 'Mô bệnh học WHO 2021 & IHC',
      prompt:
        'Với mảnh sinh thiết nhỏ (~80% ca chẩn đoán K phổi), nguyên tắc tiết kiệm mô (Tissue Stewardship) khuyến cáo cặp dấu ấn hóa mô miễn dịch (IHC) tối giản ưu tiên nhất để phân biệt LUAD và LUSC là gì?',
      options: [
        'TTF-1 (dương ở LUAD) + p40 (đặc hiệu nhất cho LUSC)',
        'NSE + Chromogranin A + CK20 + CDX2',
        'EGFR IHC + METex14 IHC + PD-L1 SP142',
        'Calretinin + WT1 + SALL4 + CD34',
      ],
      correctOption: 'TTF-1 (dương ở LUAD) + p40 (đặc hiệu nhất cho LUSC)',
      explanation:
        'Dùng panel tối giản TTF-1 và p40 giúp bảo tồn tối đa mẫu mô cho xét nghiệm sinh học phân tử & PD-L1. Lưu ý KHÔNG dùng NSE (kém đặc hiệu) và KHÔNG dùng IHC để chẩn đoán EGFR/METex14.',
    },
    {
      id: 'nsclc-c08',
      type: 'true_false',
      category: 'Mô bệnh học WHO 2021',
      prompt:
        'Có thể chẩn đoán xác định Adenocarcinoma tại chỗ (AIS), Adenocarcinoma xâm lấn tối thiểu (MIA) hoặc Ung thư biểu mô tế bào lớn (LCC) ngay trên mẫu sinh thiết kim nhỏ hoặc tế bào học.',
      correctAnswer: false,
      explanation:
        'SAI. KHÔNG THỂ chẩn đoán AIS, MIA hay LCC trên mẫu sinh thiết nhỏ hoặc tế bào học — bắt buộc phải phẫu thuật cắt bỏ toàn bộ khối u để đánh giá toàn diện sự vắng mặt của xâm lấn hoặc biệt hóa.',
    },
    {
      id: 'nsclc-c09',
      type: 'mcq',
      category: 'Hội chứng Cận ung thư',
      prompt:
        'Đặc điểm lâm sàng giúp phân biệt chính xác Hội chứng Nhược cơ Lambert-Eaton (LEMS — kháng thể chống kênh Ca²⁺ P/Q tiền synap) với Nhược cơ Myasthenia Gravis là gì?',
      options: [
        'Cơ lực TĂNG DẦN khi gắng sức lặp lại (EMG kích thích 20 Hz thấy tăng biên độ) và mất phản xạ gân xương',
        'Yếu cơ nặng dần lên về chiều và giảm biên độ điện cơ khi kích thích lặp lại',
        'Chống chỉ định tuyệt đối phẫu thuật hoặc xạ trị triệt căn khối u phổi nền',
        'Chỉ gặp ở ung thư biểu mô tuyến chế nhầy có đột biến EGFR',
      ],
      correctOption:
        'Cơ lực TĂNG DẦN khi gắng sức lặp lại (EMG kích thích 20 Hz thấy tăng biên độ) và mất phản xạ gân xương',
      explanation:
        'Trong LEMS (~5% SCLC, hiếm NSCLC), cơ lực gốc chi dưới TĂNG dần khi gắng sức lặp lại (ngược Myasthenia Gravis), EMG 20 Hz tăng biên độ, điều trị 3,4-diaminopyridine/PLEX/IVIG. Hội chứng cận u KHÔNG chống chỉ định điều trị triệt căn.',
    },

    // === PHẦN 2: SINH HỌC PHÂN TỬ, MIỄN DỊCH, ĐỀ KHÁNG 4D & ctDNA/MRD (c10–c18) ===
    {
      id: 'nsclc-c10',
      type: 'mcq',
      category: 'Dịch tễ Đột biến Gen',
      prompt:
        'Về tỷ lệ đột biến gen dẫn đường (oncogenic drivers) trong LUAD tại Việt Nam (BVUB TP.HCM 2024–2025 & cohort n=350), phát biểu nào ĐÚNG?',
      options: [
        'EGFR là #1 (~32%–39% tại BVUB, >50% hậu phẫu), ALK khoảng 4,6%–6,0%, và KRAS khoảng 13,8%–20,1%',
        'KRAS chiếm >50% và EGFR chỉ dưới 10% tương tự dân số châu Âu',
        'ALK chiếm 40% còn EGFR chỉ chiếm 5% ở phụ nữ Việt Nam',
        'Tất cả bệnh nhân NSCLC tại Việt Nam đều mang đột biến STK11/KEAP1',
      ],
      correctOption:
        'EGFR là #1 (~32%–39% tại BVUB, >50% hậu phẫu), ALK khoảng 4,6%–6,0%, và KRAS khoảng 13,8%–20,1%',
      explanation:
        'Tại BVUB TP.HCM (2024–10T/2025), EGFR chiếm 39% (2024) và 36% (2025), ALK 6,0% và 4,6%; cohort n=350 ghi nhận EGFR 32,3%, KRAS 20,0%, ALK 5,4%, ROS1 2,9%, BRAF 1,1%.',
    },
    {
      id: 'nsclc-c11',
      type: 'fill_blank',
      category: 'Cấu trúc EGFR & Xét nghiệm',
      prompt:
        'Theo Viteri (Mol Oncol 2023), xét nghiệm PCR đơn gen có thể bỏ sót tới ______ % các ca đột biến chèn đoạn EGFR Exon 20 (Ex20ins) mà NGS phát hiện được.',
      inputMode: 'numeric',
      expectedNumber: 51.4,
      tolerance: 0.5,
      displayAnswer: '51,4',
      unit: '%',
      placeholder: 'Nhập tỷ lệ %...',
      explanation:
        'PCR đơn gen bỏ sót tới 51,4% các ca EGFR Ex20ins do tính đa dạng rất lớn ở vùng aa 761–775; vì vậy khuyến cáo dùng NGS để không bỏ lỡ chỉ định Amivantamab/Sunvozertinib.',
    },
    {
      id: 'nsclc-c12',
      type: 'mcq',
      category: 'Cấu trúc EGFR Exon 20 insertion',
      prompt:
        'Trong 3 vùng cấu trúc của đột biến chèn đoạn EGFR Exon 20 (Ex20ins), biến thể hiếm nào thuộc vùng Helical (762–766) vẫn CÒN NHẠY với EGFR-TKI kinh điển?',
      options: [
        'p.A763_Y764insFQEA (và A763_Y764insLQEA)',
        'Mọi biến thể vùng Near-loop (Asp770, Val769)',
        'Mọi biến thể vùng Far-loop (His773)',
        'Đột biến T790M + cis-C797S',
      ],
      correctOption: 'p.A763_Y764insFQEA (và A763_Y764insLQEA)',
      explanation:
        'Hầu hết EGFR Ex20ins (Near-loop 767–772, Far-loop 773–775) thu hẹp túi ATP nên kháng nguyên phát TKI 1–3G (ORR 6–9%), ngoại trừ biến thể vùng Helical p.A763_Y764insFQEA/LQEA vẫn nhạy với TKI kinh điển.',
    },
    {
      id: 'nsclc-c13',
      type: 'fill_blank',
      category: 'Đồng đột biến Tiên lượng Xấu',
      prompt:
        'Bệnh nhân NSCLC có đột biến EGFR kèm đồng đột biến TP53 + RB1 tăng nguy cơ chuyển dạng mô học thành ung thư phổi tế bào nhỏ (SCLC) dưới áp lực TKI lên gấp ______ lần.',
      inputMode: 'numeric',
      expectedNumber: 43,
      tolerance: 0,
      displayAnswer: '43',
      unit: 'lần',
      placeholder: 'Nhập số lần...',
      explanation:
        'Đồng đột biến TP53 + RB1 (+ PIK3CA / chữ ký APOBEC) trên nền EGFR+ làm tăng nguy cơ chuyển dạng SCLC gấp 43 lần; khi tiến triển BẮT BUỘC tái sinh thiết mô (ctDNA không thấy hình thái tế bào nhỏ).',
    },
    {
      id: 'nsclc-c14',
      type: 'mcq',
      category: 'Đồng đột biến STK11 / KEAP1',
      prompt:
        'Với khối u NSCLC "Lạnh Miễn dịch" mang đồng đột biến kháng anti-PD-1 như STK11 và/hoặc KEAP1 (± KRAS), phác đồ nào chứng minh khả năng ĐẢO NGƯỢC kháng trị rõ rệt nhất trong dữ liệu 5 năm (Skoulidis Nature 2024)?',
      options: [
        'Phong tỏa kép PD-L1 + CTLA-4 + Hóa trị (Durvalumab + Tremelimumab + Chemo — POSEIDON)',
        'Đơn trị Pembrolizumab bất kể PD-L1',
        'Đơn trị Osimertinib 80 mg/ngày',
        'Xạ trị hậu phẫu PORT 54 Gy',
      ],
      correctOption:
        'Phong tỏa kép PD-L1 + CTLA-4 + Hóa trị (Durvalumab + Tremelimumab + Chemo — POSEIDON)',
      explanation:
        'POSEIDON 5 năm chứng minh thêm anti-CTLA-4 (Tremelimumab) + Durvalumab + Hóa trị đảo ngược kháng trị do STK11 (HR 0,57; 5y OS 12,9% vs 0%), KEAP1 (HR 0,43) và KRAS (HR 0,55; mOS 25,7 vs 10,4 thg).',
    },
    {
      id: 'nsclc-c15',
      type: 'mcq',
      category: 'PD-L1 Blueprint & IMMUNOTARGET',
      prompt:
        'Theo nghiên cứu đồng thuận Blueprint (Hirsch / Tsao) và IMMUNOTARGET (n=551), nhận định nào sau đây là CHÍNH XÁC?',
      options: [
        '3 kháng thể 22C3, 28-8, SP263 tương đương cao (OPA >90%), SP142 bắt màu tế bào u yếu hơn; đơn trị ICI ở ALK+ cho ORR 0% và EGFR+ chỉ 12%',
        'SP142 bắt màu tế bào u mạnh nhất và có thể thay thế hoàn toàn 22C3 không cần hiệu chỉnh',
        'NSCLC sử dụng thang điểm CPS (tính cả tế bào miễn dịch vào tử số) cho Pembrolizumab 22C3',
        'Đơn trị ICI cho tỷ lệ đáp ứng >50% ở bệnh nhân có đột biến EGFR hoặc ALK miễn là PD-L1 ≥50%',
      ],
      correctOption:
        '3 kháng thể 22C3, 28-8, SP263 tương đương cao (OPA >90%), SP142 bắt màu tế bào u yếu hơn; đơn trị ICI ở ALK+ cho ORR 0% và EGFR+ chỉ 12%',
      explanation:
        'NSCLC dùng TPS/TC (không dùng CPS). 22C3, 28-8 và SP263 tương đương nhau (r = 0,925–0,954, OPA >90%), còn SP142 yếu hơn trên tế bào u. IMMUNOTARGET chứng minh ORR đơn trị ICI ở ALK là 0%, RET 6%, HER2 7%, EGFR 12%.',
    },
    {
      id: 'nsclc-c16',
      type: 'mcq',
      category: 'Cơ chế Đề kháng 4D',
      prompt:
        'Khi bệnh nhân EGFR+ kháng Osimertinib xuất hiện đột biến kép T790M + C797S ở cấu hình CIS (nằm trên cùng một alen), chiến lược nào phù hợp về mặt cơ chế sinh học?',
      options: [
        'Kháng toàn bộ TKI thế hệ 1–3 → Cân nhắc Brigatinib + Cetuximab, TKI thế hệ 4 hoặc MARIPOSA-2 (Ami + Carbo/Pem)',
        'Phối hợp đơn thuần TKI thế hệ 1 + thế hệ 3 (Gefitinib + Osimertinib) luôn có hiệu quả cao',
        'Tăng liều Gefitinib gấp đôi',
        'Chuyển sang đơn trị Pembrolizumab',
      ],
      correctOption:
        'Kháng toàn bộ TKI thế hệ 1–3 → Cân nhắc Brigatinib + Cetuximab, TKI thế hệ 4 hoặc MARIPOSA-2 (Ami + Carbo/Pem)',
      explanation:
        'Phối hợp TKI 1G + 3G chỉ có hiệu quả ở cấu hình TRANS (khác alen). Cấu hình CIS-T790M/C797S kháng toàn bộ TKI 1–3G → cần Brigatinib + Cetuximab, TKI thế hệ 4 hoặc phác đồ không phụ thuộc túi ATP như MARIPOSA-2 / ADC.',
    },
    {
      id: 'nsclc-c17',
      type: 'fill_blank',
      category: 'Quy trình Sinh thiết lỏng (ctDNA)',
      prompt:
        'Theo quy trình chuẩn tách huyết tương làm sinh thiết lỏng ctDNA tại Việt Nam, máu chứa trong ống K2EDTA cần được ly tâm trong vòng tối đa ≤ ______ giờ để thu lấy ≥ 2 mL huyết tương không vỡ hồng cầu.',
      inputMode: 'numeric',
      expectedNumber: 4,
      tolerance: 0,
      displayAnswer: '4',
      unit: 'giờ',
      placeholder: 'Nhập số giờ...',
      explanation:
        'Ống K2EDTA phải ly tâm trong vòng ≤ 4 giờ (tránh ly giải bạch cầu làm pha loãng ctDNA), lấy ≥ 2 mL huyết tương; bảo quản 2–8°C ≤72h hoặc ≤−70°C đến 12 tháng. Nhớ: âm tính giả ~30% → phải phản xạ sinh thiết mô!',
    },
    {
      id: 'nsclc-c18',
      type: 'true_false',
      category: 'Tồn dư Phân tử Tối thiểu (MRD)',
      prompt:
        'Hiện tại, nếu xét nghiệm MRD (ctDNA) hậu phẫu cho kết quả âm tính ở bệnh nhân NSCLC giai đoạn II–III đã mổ R0, bác sĩ đã có đủ bằng chứng để bỏ hoàn toàn điều trị bổ trợ (Osimertinib/Alectinib/Atezolizumab).',
      correctAnswer: false,
      explanation:
        'SAI. Dù MRD+ tiên lượng tái phát rất mạnh (TRACERx HR 6,8; VN MRD HR 71,3), dữ liệu IMpower010 cho thấy CẢ MRD+ và MRD− đều hưởng lợi từ Atezolizumab, và MRD− vẫn thiên về tái phát tại chỗ hoặc não → CHƯA ĐƯỢC cắt giảm điều trị bổ trợ chỉ vì MRD âm!',
    },

    // === PHẦN 3: CẬN LÂM SÀNG, 14 TRẠM HẠCH, HRCT ILD & TNM AJCC 8–9 (c19–c26) ===
    {
      id: 'nsclc-c19',
      type: 'mcq',
      category: 'Cận lâm sàng Trước Điều trị',
      prompt:
        'Về FDG-PET/CT trong phân giai đoạn NSCLC tại Việt Nam, cảnh báo thực hành nào là ĐÚNG và quan trọng nhất?',
      options: [
        'Không dùng PET/CT để đánh giá di căn não, 20% hạch trung thất FDG(+) là dương tính giả (lao/nấm/sarcoid), và BHYT VN chỉ trả PET/CT sau khi có GPB (+)',
        'PET/CT thay thế hoàn toàn MRI sọ não trong phát hiện di căn não nhỏ không triệu chứng',
        'Mọi hạch trung thất bắt FDG đều đồng nghĩa pN2 ác tính, có thể loại bỏ cơ hội mổ ngay không cần EBUS',
        'BHYT Việt Nam thanh toán PET/CT cho mọi nốt phổi tình cờ chưa cần sinh thiết',
      ],
      correctOption:
        'Không dùng PET/CT để đánh giá di căn não, 20% hạch trung thất FDG(+) là dương tính giả (lao/nấm/sarcoid), và BHYT VN chỉ trả PET/CT sau khi có GPB (+)',
      explanation:
        'Nhu mô não bắt FDG sinh lý mạnh nên BẮT BUỘC MRI não cho GĐ II–IV. Tại vùng lưu hành lao/nấm như VN, ~20% hạch FDG(+) là pN− → phải xác nhận GPB qua EBUS/EUS/VAM trước khi tước cơ hội mổ!',
    },
    {
      id: 'nsclc-c20',
      type: 'fill_blank',
      category: 'Đánh giá Hô hấp Tiền phẫu (CPET)',
      prompt:
        'Khi ppoFEV1 hoặc ppoDLCO < 40% cần làm nghiệm pháp gắng sức tim–phổi (CPET): ngưỡng VO₂max dưới ______ mL/kg/phút là CHỐNG CHỈ ĐỊNH phẫu thuật cắt phổi lớn.',
      inputMode: 'numeric',
      expectedNumber: 10,
      tolerance: 0,
      displayAnswer: '10',
      unit: 'mL/kg/phút',
      placeholder: 'Nhập ngưỡng VO2max...',
      explanation:
        'Phân tầng VO₂max: >20 mL/kg/phút (an toàn), 15–20 (trung bình), <15 (nguy cơ cao), và <10 mL/kg/phút là CHỐNG CHỈ ĐỊNH phẫu thuật cắt phổi lớn (chuyển SABR/IGTA).',
    },
    {
      id: 'nsclc-c21',
      type: 'mcq',
      category: 'Thăm dò Hạch Trung thất (14 Trạm IASLC)',
      prompt:
        'Phối hợp EBUS-TBNA + EUS-FNA đạt độ nhạy 91%–100% và bao phủ hầu hết các trạm hạch trung thất, NGOẠI TRỪ trạm hạch nào sau đây (cần Chamberlain hoặc VATS trái cho u thùy trên trái)?',
      options: [
        'Trạm #6 (cạnh động mạch chủ / cửa sổ chủ–phổi)',
        'Trạm #7 (dưới carina)',
        'Trạm #4R và #4L (cạnh khí quản dưới)',
        'Trạm #8 và #9 (cạnh thực quản và dây chằng phổi)',
      ],
      correctOption: 'Trạm #6 (cạnh động mạch chủ / cửa sổ chủ–phổi)',
      explanation:
        'EBUS tiếp cận 2R/2L/3p/4R/4L/7/10–13; EUS tiếp cận 4L/5 (một phần)/7/8/9. Phối hợp EBUS+EUS phủ mọi trạm TRỪ trạm #6 (phải dùng mở trung thất trước Chamberlain hoặc VATS trái).',
    },
    {
      id: 'nsclc-c22',
      type: 'mcq',
      category: 'Bẫy Hình ảnh học Sau Tân Bổ trợ',
      prompt:
        'Sau 3 chu kỳ hóa–miễn dịch tân bổ trợ, bệnh nhân có hạch trung thất to lên và tăng bắt FDG trên PET/CT nhưng u nguyên phát thu nhỏ tốt. Xử trí CHUẨN theo đồng thuận hiện nay là gì?',
      options: [
        'Không tự ý hủy phẫu thuật — bắt buộc sinh thiết EBUS khẳng định để loại trừ Bùng phát Hạch Miễn dịch (Nodal Immune Flare — u hạt không hoại tử lành tính)',
        'Kết luận ngay tiến triển bệnh (Nodal PD), hủy mổ và chuyển hóa trị GĐ IV',
        'Đổi ngay sang thuốc ICI khác dùng thêm 4 chu kỳ',
        'Xạ trị toàn bộ trung thất 74 Gy ngay lập tức',
      ],
      correctOption:
        'Không tự ý hủy phẫu thuật — bắt buộc sinh thiết EBUS khẳng định để loại trừ Bùng phát Hạch Miễn dịch (Nodal Immune Flare — u hạt không hoại tử lành tính)',
      explanation:
        'Hiện tượng Nodal Immune Flare (NIF) là phản ứng viêm u hạt không hoại tử lành tính do hoạt hóa miễn dịch; CT (AUC 0,62) và PET (AUC 0,65) tương quan kém với đáp ứng mô học thực sự → phải EBUS khẳng định trước khi hủy mổ!',
    },
    {
      id: 'nsclc-c23',
      type: 'fill_blank',
      category: 'Giải phẫu bệnh & Vét hạch Hệ thống',
      prompt:
        'Theo quy tắc vét hạch hệ thống IASLC, phẫu thuật đạt chuẩn R0 phải lấy bỏ/sinh thiết tối thiểu ______ hạch/trạm hạch (3 trạm N1 + 3 trạm N2 bắt buộc có trạm #7 dưới carina); nếu thiếu sẽ xếp diện cắt chưa chắc chắn R(un).',
      inputMode: 'numeric',
      expectedNumber: 6,
      tolerance: 0,
      displayAnswer: '6',
      unit: 'hạch/trạm',
      placeholder: 'Nhập số tối thiểu...',
      explanation:
        'Vét hạch hệ thống yêu cầu tối thiểu 6 hạch/trạm (3 N1 + 3 N2 bắt buộc có trạm #7). Ở nhóm pN2, diện cắt R(un) có tiên lượng DFS/OS tệ tương đương hoặc xấu hơn cả R1/R2.',
    },
    {
      id: 'nsclc-c24',
      type: 'mcq',
      category: 'HRCT Bệnh phổi kẽ nền (ILA / ILD)',
      prompt:
        'Theo Fleischner Society (Hatabu 2020), bất thường phổi kẽ phát hiện tình cờ (ILA) được định nghĩa là tổn thương không phụ thuộc trọng lực chiếm tối thiểu bao nhiêu phần trăm bất kỳ vùng phổi nào, và mẫu hình nào có nguy cơ DILD nặng cao nhất?',
      options: [
        '≥ 5% bất kỳ vùng phổi nào; mẫu hình UIP (tổ ong + xơ hóa đáy & dưới màng phổi) có nguy cơ DILD nặng/tử vong rất cao',
        '≥ 50% cả hai phổi; mẫu hình phù phổi tim có nguy cơ cao nhất',
        '≥ 1% vùng đỉnh phổi; mẫu hình nốt vôi hóa lành tính nguy hiểm nhất',
        '≥ 25% vùng rốn phổi; không ảnh hưởng gì khi dùng T-DXd hay Osimertinib',
      ],
      correctOption:
        '≥ 5% bất kỳ vùng phổi nào; mẫu hình UIP (tổ ong + xơ hóa đáy & dưới màng phổi) có nguy cơ DILD nặng/tử vong rất cao',
      explanation:
        'ILA = tổn thương không phụ thuộc trọng lực chiếm ≥5% bất kỳ vùng phổi nào. Nền UIP (tổ ong + xơ đáy/dưới màng phổi) làm tăng vọt nguy cơ DILD tử vong khi dùng TKI, ICI, ADC (T-DXd, Dato-DXd) hoặc xạ trị ngực.',
    },
    {
      id: 'nsclc-c25',
      type: 'mcq',
      category: 'Phân giai đoạn TNM AJCC 9th (NCCN v5.2026)',
      prompt:
        'Trong cập nhật phân giai đoạn AJCC Ấn bản 9 (áp dụng trong NCCN NSCLC v5.2026), tổ hợp T1b N2a M0 (di căn 1 trạm trung thất cùng bên) dịch chuyển giai đoạn như thế nào so với AJCC Ấn bản 8?',
      options: [
        'Hạ bậc từ Giai đoạn IIIA (AJCC 8th) xuống Giai đoạn IIB (AJCC 9th) — củng cố vai trò ưu tiên phẫu thuật',
        'Tăng bậc từ Giai đoạn IIIA lên Giai đoạn IIIB',
        'Giữ nguyên Giai đoạn IIIC ở cả hai ấn bản',
        'Hạ xuống Giai đoạn IA2',
      ],
      correctOption:
        'Hạ bậc từ Giai đoạn IIIA (AJCC 8th) xuống Giai đoạn IIB (AJCC 9th) — củng cố vai trò ưu tiên phẫu thuật',
      explanation:
        'AJCC 9th tách N2 thành N2a (1 trạm) và N2b (đa trạm): T1 N2a M0 hạ từ IIIA → IIB; T1 N1 M0 hạ IIB → IIA; T3 N2a M0 hạ IIIB → IIIA; ngược lại T2 N2b M0 tăng từ IIIA → IIIB!',
    },
    {
      id: 'nsclc-c26',
      type: 'fill_blank',
      category: 'Định nghĩa TNM (Tránh lỗi nguồn cũ)',
      prompt:
        'Trong cả AJCC 8th và AJCC 9th, khối u phổi xâm lấn trực tiếp CƠ HOÀNH được xếp loại chính xác là ______ (cảnh báo: một slide cũ ghi nhầm hạ xuống T2 là hoàn toàn sai!).',
      inputMode: 'text',
      acceptedTexts: ['T4', 't4'],
      displayAnswer: 'T4',
      placeholder: 'Nhập mã T (vd T3, T4)...',
      explanation:
        'Xâm lấn cơ hoành, trung thất, tim, mạch máu lớn, khí quản/carina, TK quặt ngược, thực quản, thân đốt sống, đám rối cánh tay ≥C8, hoặc nốt riêng biệt khác thùy cùng bên đều là T4.',
    },

    // === PHẦN 4: ĐIỀU TRỊ THEO TỪNG GIAI ĐOẠN I → IV (c27–c36) ===
    {
      id: 'nsclc-c27',
      type: 'fill_blank',
      category: 'Chốt An toàn Biomarker Gatekeeping',
      prompt:
        'Không dùng Osimertinib đồng thời hoặc trong vòng ≤ ______ tháng sau khi kết thúc liệu pháp miễn dịch ICI vì thời gian bán hủy kéo dài của ICI làm tăng vọt nguy cơ viêm phổi kẽ (pneumonitis) nặng.',
      inputMode: 'numeric',
      expectedNumber: 3,
      tolerance: 0,
      displayAnswer: '3',
      unit: 'tháng',
      placeholder: 'Nhập số tháng...',
      explanation:
        'Dùng Osimertinib trong vòng ≤ 3 tháng sau ICI gây cộng dồn độc tính viêm phổi kẽ nặng có thể tử vong; nếu cần trị cấp cứu khi chờ NGS GĐ IV, chỉ truyền hóa chất chu kỳ 1 và TẠM HOÃN ICI!',
    },
    {
      id: 'nsclc-c28',
      type: 'mcq',
      category: 'Điều trị GĐ I–II (Phẫu thuật & Bổ trợ)',
      prompt:
        'Theo CALGB 140503 / JCOG0802 và NCCN v5.2026, điều kiện kỹ thuật nào BẮT BUỘC khi thực hiện cắt dưới thùy (ưu tiên Segmentectomy) cho NSCLC ngoại vi T1a–b N0 (≤2 cm)?',
      options: [
        'Bờ cắt nhu mô ≥ 2 cm (hoặc ≥ đường kính u) VÀ vẫn lấy mẫu ≥1 trạm N1 & ≥3 trạm N2 (hạch cao nhất âm tính)',
        'Chỉ cần cắt sát rìa u 0,5 cm và không cần lấy mẫu hạch trung thất',
        'Bắt buộc xạ trị hậu phẫu PORT 54 Gy sau cắt phân thùy R0',
        'Áp dụng cắt chêm đơn thuần cho mọi u đặc 3–5 cm ở vùng trung tâm',
      ],
      correctOption:
        'Bờ cắt nhu mô ≥ 2 cm (hoặc ≥ đường kính u) VÀ vẫn lấy mẫu ≥1 trạm N1 & ≥3 trạm N2 (hạch cao nhất âm tính)',
      explanation:
        'Cắt dưới thùy (Segmentectomy ưu tiên Wedge) cho u ngoại vi ≤2 cm N0 bắt buộc bờ cắt ≥2 cm hoặc ≥ đường kính u, kèm lấy mẫu ≥1 trạm N1 và ≥3 trạm N2. CHỐNG CHỈ ĐỊNH PORT ở GĐ I–II R0 N0/N1.',
    },
    {
      id: 'nsclc-c29',
      type: 'true_false',
      category: 'Xạ trị Định vị Thân (SABR / SBRT)',
      prompt:
        'Phác đồ SABR 54–60 Gy trong 3 phân liều (3 fx) được khuyến cáo ưu tiên cho khối u NSCLC nằm ở vị trí trung tâm (≤2 cm cây khí phế quản) hoặc siêu trung tâm.',
      correctAnswer: false,
      explanation:
        'SAI. TUYỆT ĐỐI CẤM dùng 54–60 Gy / 3 phân liều cho u trung tâm / siêu trung tâm vì nguy cơ tử vong do ho ra máu, hẹp/rò khí phế quản! U trung tâm bắt buộc phân liều 4–10 fx (vd 50–60 Gy/5 fx hoặc 60 Gy/8 fx).',
    },
    {
      id: 'nsclc-c30',
      type: 'mcq',
      category: 'Xạ trị GĐ III Không mổ (RTOG 0617 & cCRT)',
      prompt:
        'Thử nghiệm bản lề RTOG 0617 (N=544) đã thiết lập hai nguyên tắc cốt lõi nào cho hóa xạ trị đồng thời (cCRT) GĐ III không phẫu thuật được?',
      options: [
        'CẤM tăng liều lên 74 Gy (mOS tụt 20,3 vs 28,7 tháng do độc tim/thực quản) VÀ ưu tiên IMRT/VMAT (giảm viêm phổi ≥G3 từ 7,9% → 3,5%)',
        'Ưu tiên tăng liều lên 74 Gy bằng kỹ thuật 3D-CRT kết hợp Cetuximab',
        'Bắt buộc hóa trị củng cố 4 chu kỳ sau cCRT trước khi dùng Durvalumab',
        'Chiếu xạ hạch dự phòng toàn bộ trung thất (ENI) thay cho Involved-Field RT',
      ],
      correctOption:
        'CẤM tăng liều lên 74 Gy (mOS tụt 20,3 vs 28,7 tháng do độc tim/thực quản) VÀ ưu tiên IMRT/VMAT (giảm viêm phổi ≥G3 từ 7,9% → 3,5%)',
      explanation:
        'RTOG 0617 chứng minh 74 Gy làm giảm sống còn rõ rệt (20,3 vs 28,7 thg, HR 1,38) và IMRT giảm viêm phổi ≥G3 gần 60% (3,5% vs 7,9%, P=0,039). Chuẩn cCRT là 60–66 Gy IMRT/VMAT, IFRT, KHÔNG hóa trị củng cố trước Durva/Osi.',
    },
    {
      id: 'nsclc-c31',
      type: 'true_false',
      category: 'Xạ trị Hậu phẫu (PORT) ở pN2 R0',
      prompt:
        'Hai thử nghiệm Pha III Lung ART và PORT-C đều chứng minh xạ trị hậu phẫu (PORT) không cải thiện DFS/OS và KHÔNG được khuyến cáo thường quy cho bệnh nhân pN2 đã phẫu thuật R0.',
      correctAnswer: true,
      explanation:
        'ĐÚNG. Lung ART (3y DFS 47% vs 44%, p=0,18; 52% tử vong do độc tính tim 3D-CRT) và PORT-C (p=0,20) đều âm tính → KHÔNG chỉ định PORT thường quy cho R0 pN2 (chỉ cân nhắc khi R1/R2 hoặc nguy cơ đặc biệt qua MDT).',
    },
    {
      id: 'nsclc-c32',
      type: 'fill_blank',
      category: 'Ràng buộc OAR trong cCRT GĐ III',
      prompt:
        'Trong lập kế hoạch hóa xạ trị đồng thời (cCRT 30–35 fx) GĐ III, giới hạn liều tối đa bắt buộc trên tủy sống là Max ≤ ______ Gy (còn phổi là V20 <35%, MLD ≤20 Gy; tim Mean ≤20 Gy).',
      inputMode: 'numeric',
      expectedNumber: 50,
      tolerance: 0,
      displayAnswer: '50',
      unit: 'Gy',
      placeholder: 'Nhập Gy...',
      explanation:
        'Ràng buộc OAR chuẩn cCRT 30–35 fx: Phổi V20 <35% (lý tưởng <25% ở ≥70t/taxane), MLD ≤20 Gy; Tim V40 ≤20%, Mean ≤20 Gy; Thực quản Mean ≤34 Gy, V60 ≤17%; Tủy sống Max ≤50 Gy.',
    },
    {
      id: 'nsclc-c33',
      type: 'mcq',
      category: 'GĐ IV Có đích (NCCN v5.2026)',
      prompt:
        'Khi sử dụng Capmatinib hoặc Tepotinib điều trị NSCLC mang đột biến MET exon 14 skipping, một hiện tượng xét nghiệm dễ gây chẩn đoán nhầm suy thận thật là gì và cần kiểm tra chỉ số nào để phân biệt?',
      options: [
        'Tăng creatinine máu giả (do ức chế bài tiết creatinine ở ống thận) → Kiểm tra thêm Cystatin C',
        'Hạ natri máu do ANP → Kiểm tra áp lực thẩm thấu niệu',
        'Tăng triglyceride >1.000 mg/dL → Chuyển ngay sang Rosuvastatin',
        'Giảm bạch cầu hạt nặng → Truyền G-CSF dự phòng',
      ],
      correctOption:
        'Tăng creatinine máu giả (do ức chế bài tiết creatinine ở ống thận) → Kiểm tra thêm Cystatin C',
      explanation:
        'Các thuốc ức chế MET (Capmatinib, Tepotinib) gây phù ngoại biên và tăng creatinine giả do ức chế vận chuyển bài tiết creatinine ở ống thận → nên đo thêm Cystatin C trước khi kết luận suy thận thật để tránh ngừng thuốc oan.',
    },
    {
      id: 'nsclc-c34',
      type: 'true_false',
      category: 'Quy tắc Đích Phân tử (NSCL-J 2)',
      prompt:
        'Khi bệnh nhân đã tiến triển do kháng thuốc trên Sotorasib (KRAS G12C), Capmatinib (METex14), Selpercatinib (RET) hoặc Zongertinib (HER2), được phép chuyển chéo sang thuốc cùng cơ chế tương ứng (Adagrasib, Tepotinib, Pralsetinib, Sevabertinib).',
      correctAnswer: false,
      explanation:
        'SAI. NCCN NSCL-J 2 CẤM chuyển chéo cùng cơ chế khi bệnh đã tiến triển (Sotorasib↔Adagrasib, Capmatinib↔Tepotinib, Selpercatinib↔Pralsetinib, Zongertinib↔Sevabertinib); chỉ cân nhắc đổi nếu không dung nạp độc tính khi bệnh chưa tiến triển.',
    },
    {
      id: 'nsclc-c35',
      type: 'mcq',
      category: 'GĐ IV Không đích — Chống chỉ định Mô học',
      prompt:
        'Hai thuốc nào sau đây BỊ CẤM sử dụng ở Ung thư biểu mô tế bào vảy (LUSC) vì làm giảm sống còn hoặc gây nguy cơ ho ra máu tử vong (~1,2%)?',
      options: [
        'Pemetrexed và Bevacizumab',
        'Carboplatin và Paclitaxel',
        'Pembrolizumab và Cemiplimab',
        'Docetaxel và Gemcitabine',
      ],
      correctOption: 'Pemetrexed và Bevacizumab',
      explanation:
        'Pemetrexed làm giảm sống còn ở LUSC, còn Bevacizumab gây ho ra máu tử vong (~1,2%) ở LUSC (và không dùng Bevacizumab ở người >75 tuổi hoặc mới ho ra máu). Phác đồ chuẩn LUSC là Carbo + Paclitaxel/nab-Pac + ICI.',
    },
    {
      id: 'nsclc-c36',
      type: 'mcq',
      category: 'Tình huống Đặc biệt — Di căn Não',
      prompt:
        'Theo thử nghiệm ngẫu nhiên của Brown (n=213) ở bệnh nhân có 1–3 ổ di căn não, lý do nào khiến SRS đơn thuần trở thành chuẩn vàng thay vì phối hợp SRS + Xạ trị toàn não (WBRT)?',
      options: [
        'SRS + WBRT làm suy giảm nhận thức sau 3 tháng lên tới 91,7% so với 63,5% ở SRS đơn thuần (P<0,001) mà KHÔNG làm tăng OS',
        'SRS + WBRT không kiểm soát được ổ não tại chỗ tốt hơn SRS đơn thuần',
        'SRS đơn thuần chỉ áp dụng cho bệnh nhân PS 4 không thể đi lại',
        'WBRT bị chống chỉ định tuyệt đối ở mọi bệnh nhân ung thư phổi kể cả di căn lan tỏa',
      ],
      correctOption:
        'SRS + WBRT làm suy giảm nhận thức sau 3 tháng lên tới 91,7% so với 63,5% ở SRS đơn thuần (P<0,001) mà KHÔNG làm tăng OS',
      explanation:
        'RCT Brown chứng minh thêm WBRT vào SRS gây suy giảm nhận thức sau 3 tháng tới 91,7% vs 63,5% (P<0,001) mà không cải thiện OS. Nếu đa ổ lan tỏa bắt buộc WBRT, dùng HA-WBRT (bảo vệ hồi hải mã) + Memantine.',
    },

    // === PHẦN 5: NGHIÊN CỨU BẢN LỀ (PIVOTAL TRIALS) (c37–c42) ===
    {
      id: 'nsclc-c37',
      type: 'mcq',
      category: 'Nghiên cứu Bản lề Bổ trợ (ADAURA & ALINA)',
      prompt:
        'Kết quả sống còn toàn bộ 5 năm cuối cùng (Final 5-Yr OS) của ADAURA (Osimertinib 3 năm cho IB–IIIA EGFR+) và DFS của ALINA (Alectinib 2 năm cho IB ≥4 cm–IIIA ALK+) lần lượt là:',
      options: [
        'ADAURA: 5-yr OS 88% vs 78% (HR 0,49; P<0,0001) · ALINA: II–IIIA DFS HR 0,24 (36m ITT DFS 88,7% vs 54,0%, CNS-DFS HR 0,22)',
        'ADAURA: HR OS 0,95 (không có ý nghĩa) · ALINA: DFS HR 0,88',
        'ADAURA chỉ dùng 1 năm thuốc · ALINA bắt buộc hóa trị 4 chu kỳ trước Alectinib',
        'Cả hai nghiên cứu đều âm tính về CNS-DFS',
      ],
      correctOption:
        'ADAURA: 5-yr OS 88% vs 78% (HR 0,49; P<0,0001) · ALINA: II–IIIA DFS HR 0,24 (36m ITT DFS 88,7% vs 54,0%, CNS-DFS HR 0,22)',
      explanation:
        'ADAURA đạt 5y OS IB–IIIA 88% vs 78% (HR 0,49, P<0,0001; II–IIIA 85% vs 73%) và CNS-DFS HR 0,24. ALINA đạt II–IIIA DFS HR 0,24 (không cần hóa trị) và CNS-DFS HR 0,22.',
    },
    {
      id: 'nsclc-c38',
      type: 'mcq',
      category: 'Nghiên cứu Bản lề GĐ III (PACIFIC & LAURA)',
      prompt:
        'So sánh kết quả chính giữa PACIFIC (Durvalumab 12 tháng sau cCRT) và LAURA (Osimertinib 80 mg/ngày đến khi tiến triển ở GĐ III không mổ EGFR+):',
      options: [
        'PACIFIC: mOS 47,5 vs 29,1 thg (HR 0,72; 5y OS 42,9% vs 33,4%; EGFR+ không lợi ích) · LAURA: BICR mPFS 39,1 vs 5,6 thg (HR 0,16; p<0,001)',
        'PACIFIC đạt hiệu quả vượt trội nhất ở nhóm EGFR+ (HR 0,16)',
        'LAURA chỉ kéo dài mPFS thêm 2 tháng (7,6 vs 5,6 tháng) và chỉ dùng 12 tháng',
        'Cả hai nghiên cứu đều cấm dùng ở bệnh nhân hoàn thành cCRT',
      ],
      correctOption:
        'PACIFIC: mOS 47,5 vs 29,1 thg (HR 0,72; 5y OS 42,9% vs 33,4%; EGFR+ không lợi ích) · LAURA: BICR mPFS 39,1 vs 5,6 thg (HR 0,16; p<0,001)',
      explanation:
        'Trong PACIFIC, phân nhóm EGFR+ không có lợi ích OS (HR 1,02); LAURA đã lấp đầy khoảng trống này với mPFS 39,1 vs 5,6 tháng (HR 0,16; p<0,001), làm sạch MRD 84% vs 0%, viêm phổi tia xạ ≥G3 chỉ 2%.',
    },
    {
      id: 'nsclc-c39',
      type: 'fill_blank',
      category: 'Nghiên cứu Bản lề ALK (CROWN 5-Yr)',
      prompt:
        'Trong cập nhật 5 năm của thử nghiệm Pha III CROWN (Lorlatinib 100 mg vs Crizotinib bước 1 ALK+), có tới ______ % bệnh nhân ở nhánh Lorlatinib KHÔNG tiến triển bệnh sau 5 năm (HR 0,19; icCR 71%).',
      inputMode: 'numeric',
      expectedNumber: 60,
      tolerance: 0,
      displayAnswer: '60',
      unit: '%',
      placeholder: 'Nhập tỷ lệ %...',
      explanation:
        'CROWN 5 năm (ASCO 2024): mPFS nhánh Lorlatinib chưa đạt (NR) so với 9,1 tháng ở Crizotinib (HR 0,19 [0,13–0,27]), với 60% bệnh nhân không tiến triển sau 5 năm (vs 8%) và icCR 71%.',
    },
    {
      id: 'nsclc-c40',
      type: 'mcq',
      category: 'Nghiên cứu Bản lề EGFR GĐ IV (FLAURA2 & MARIPOSA)',
      prompt:
        'Kết quả sống còn toàn bộ cuối cùng (Final OS) của FLAURA2 (Osi + Hóa trị vs Osi) và MARIPOSA (Amivantamab + Lazertinib vs Osi) ở bước 1 EGFR kinh điển là gì?',
      options: [
        'Cả hai đều đạt lợi ích OS có ý nghĩa: FLAURA2 mOS 47,5 vs 37,6 thg (HR 0,77; P=0,02) và MARIPOSA mOS NE vs 36,7 thg (HR 0,75; P=0,005)',
        'Cả hai chỉ cải thiện PFS mà hoàn toàn không đạt ý nghĩa thống kê về OS',
        'MARIPOSA không cần dự phòng huyết khối tĩnh mạch vì VTE chỉ 2%',
        'FLAURA2 chỉ có lợi ở nhóm không có di căn não',
      ],
      correctOption:
        'Cả hai đều đạt lợi ích OS có ý nghĩa: FLAURA2 mOS 47,5 vs 37,6 thg (HR 0,77; P=0,02) và MARIPOSA mOS NE vs 36,7 thg (HR 0,75; P=0,005)',
      explanation:
        'FLAURA2 (ESMO/NEJM 2025) tăng +10 tháng OS (47,5 vs 37,6 thg, HR 0,77; rất mạnh ở di căn não, gan, L858R, ctDNA+). MARIPOSA đạt HR OS 0,75 (P=0,005) nhưng bắt buộc kháng đông dự phòng VTE (37% vs 9%) + SKIPPirr/COCOON.',
    },
    {
      id: 'nsclc-c41',
      type: 'mcq',
      category: 'Nghiên cứu Bản lề Hậu TKI (OptiTROP-Lung04)',
      prompt:
        'Trong thử nghiệm Pha III OptiTROP-Lung04 (ESMO 2025 LBA5) ở bệnh nhân EGFRm không vảy kháng TKI, kháng thể liên hợp thuốc Trop-2 Sacituzumab tirumotecan (sac-TMT) so với Platinum+Pemetrexed cho kết quả nào?',
      options: [
        'BICR mPFS 8,3 vs 4,3 thg (HR 0,49; p<0,0001), mOS NR vs 17,4 thg (HR 0,60; p=0,001), ORR 60,6% vs 43,1% và ngừng thuốc do AE 0%',
        'Âm tính hoàn toàn về cả PFS lẫn OS với tỷ lệ tử vong do thuốc 7,5%',
        'Chỉ đạt ORR 12% và tỷ lệ ILD nặng tới 26%',
        'Chống chỉ định cho mọi bệnh nhân đã dùng Osimertinib',
      ],
      correctOption:
        'BICR mPFS 8,3 vs 4,3 thg (HR 0,49; p<0,0001), mOS NR vs 17,4 thg (HR 0,60; p=0,001), ORR 60,6% vs 43,1% và ngừng thuốc do AE 0%',
      explanation:
        'OptiTROP-Lung04 (N=376) chứng minh sac-TMT vượt trội hóa chất về cả mPFS (8,3 vs 4,3 thg, HR 0,49) lẫn mOS (HR 0,60, p=0,001), tỷ lệ ngừng do AE 0% và tử vong do thuốc 0%.',
    },
    {
      id: 'nsclc-c42',
      type: 'fill_blank',
      category: 'Thời khắc Trị liệu (Chronotherapy — NCT05549037)',
      prompt:
        'Theo thử nghiệm Pha III NCT05549037 (Zhang JCO 2025, N=210), sắp xếp truyền 4 chu kỳ đầu Hóa–Miễn dịch hoàn tất trước ______ giờ (15:00) giúp cải thiện vượt trội cả mPFS (11,3 vs 5,7 thg, HR 0,42) lẫn mOS (HR 0,45).',
      inputMode: 'numeric',
      expectedNumber: 15,
      tolerance: 0,
      displayAnswer: '15',
      unit: 'giờ',
      placeholder: 'Nhập mốc giờ (24h)...',
      explanation:
        'Mẹo lâm sàng chi phí 0 đồng: truyền 4 chu kỳ đầu Hóa–Miễn dịch vào buổi sáng / hoàn tất TRƯỚC 15:00 cải thiện mPFS (HR 0,42; P<0,0001) và mOS (NR vs 16,4 thg; HR 0,45) đồng nhất bất kể PD-L1.',
    },

    // === PHẦN 6: THEO DÕI, ĐỘC TÍNH DILD/irAE/AMIVANTAMAB, VN BHYT & ERRATA (c43–c50) ===
    {
      id: 'nsclc-c43',
      type: 'mcq',
      category: 'Tái phát Hậu ADAURA (ESMO 2022 & Dwyer 2024)',
      prompt:
        'Bệnh nhân NSCLC EGFR+ đã hoàn tất trọn vẹn 3 năm Osimertinib bổ trợ (ADAURA), 12 tháng sau khi ngừng thuốc xuất hiện tái phát. Chiến lược được khuyến cáo ưu tiên là gì?',
      options: [
        'Khuyến cáo TÁI THỬ THÁCH (Rechallenge) với Osimertinib (kết hợp tái sinh thiết kiểm tra C797S/MET/TP53 nếu lấy được mẫu)',
        'Chống chỉ định vĩnh viễn dùng lại Osimertinib vì chắc chắn đã kháng thuốc',
        'Chuyển ngay sang đơn trị Pembrolizumab không cần xét nghiệm gì thêm',
        'Chỉ chăm sóc giảm nhẹ tối ưu (BSC)',
      ],
      correctOption:
        'Khuyến cáo TÁI THỬ THÁCH (Rechallenge) với Osimertinib (kết hợp tái sinh thiết kiểm tra C797S/MET/TP53 nếu lấy được mẫu)',
      explanation:
        'Khác với tái phát TRONG KHI ĐANG uống Osi (coi là đề kháng → ngưng Osi + sinh thiết lại + chuyển MARIPOSA-2/hóa chất), tái phát SAU KHI HOÀN TẤT 3 năm thường vẫn còn nhạy (Dwyer 2024 báo cáo đạt CR trở lại 14,8–32 tháng khi tái thử thách!).',
    },
    {
      id: 'nsclc-c44',
      type: 'mcq',
      category: 'Quản lý DILD (Dai 2023 Table 6 & BAL)',
      prompt:
        'Khi xử trí viêm phổi kẽ do thuốc (DILD) và phân tích dịch rửa phế quản–phế nang (BAL), nhận định nào sau đây là ĐÚNG?',
      options: [
        'T-DXd bắt buộc TẠM NGƯNG ngay từ Độ 1; giảm liều steroid tối thiểu 4–6 tuần (CIP) và ≥8 tuần (TKI-ILD nặng); BAL Lympho >15% gợi ý ICI/NSIP/HP',
        'Có thể giảm liều steroid thật nhanh trong 5 ngày để tránh tác dụng phụ rồi dùng lại ngay TKI Độ 3',
        'T-DXd Độ 1 vẫn tiếp tục truyền bình thường không cần trì hoãn',
        'Khi CIP Độ 3 trơ steroid sau 48h, dùng ngay thuốc kháng giáp Thiamazole',
      ],
      correctOption:
        'T-DXd bắt buộc TẠM NGƯNG ngay từ Độ 1; giảm liều steroid tối thiểu 4–6 tuần (CIP) và ≥8 tuần (TKI-ILD nặng); BAL Lympho >15% gợi ý ICI/NSIP/HP',
      explanation:
        'Theo Dai 2023 Table 6: T-DXd tạm ngưng ngay từ Độ 1 (khác TKI thường theo dõi sát ở Độ 1); Độ ≥3 ngưng vĩnh viễn; CIP trơ sau 48h thêm Infliximab 5 mg/kg / MMF / IVIG. Giảm liều steroid chậm 4–6 tuần (CIP) hoặc ≥8 tuần (TKI-ILD) tránh flare.',
    },
    {
      id: 'nsclc-c45',
      type: 'true_false',
      category: 'Quản lý Độc tính Miễn dịch (irAEs — QĐ 10498e)',
      prompt:
        'Trong xử trí độc tính miễn dịch (irAEs), KHÔNG BAO GIỜ giảm liều thuốc ICI (chỉ Tiếp tục / Tạm ngưng / Ngưng vĩnh viễn); riêng Viêm cơ tim (Myocarditis) phải NGƯNG VĨNH VIỄN ngay từ Độ 2.',
      correctAnswer: true,
      explanation:
        'ĐÚNG. Quy tắc bất di bất dịch của ICI là không giảm liều. Viêm cơ tim (cảnh báo đặc biệt ở Cemiplimab & Durva+Treme) phải ngưng vĩnh viễn ngay từ Độ 2 và dùng Methylpred xung 500–1.000 mg/ngày × 3 ngày khi nặng.',
    },
    {
      id: 'nsclc-c46',
      type: 'true_false',
      category: 'Độc tính Nội tiết do ICI',
      prompt:
        'Bệnh nhân bị viêm tuyến giáp do ICI ở pha cường giáp thoáng qua nên được điều trị bằng thuốc kháng giáp tổng hợp (Thiamazole/Methimazole) liều cao ngay lập tức.',
      correctAnswer: false,
      explanation:
        'SAI. Viêm tuyến giáp phá hủy do ICI có pha cường giáp thoáng qua (sau đó 50%–90% chuyển sang suy giáp): KHÔNG DÙNG thuốc kháng giáp (Thiamazole)! Chỉ dùng chẹn beta (Propranolol 10–20 mg q4–6h) kiểm soát triệu chứng rồi bù Levothyroxine khi chuyển suy giáp.',
    },
    {
      id: 'nsclc-c47',
      type: 'mcq',
      category: 'Quy trình An toàn Amivantamab (SKIPPirr / COCOON)',
      prompt:
        'Phác đồ dự phòng phản ứng truyền dịch SKIPPirr (giảm IRR của Amivantamab từ 67,4% xuống 22,5%, 0% ≥ Độ 3) gồm chế độ Dexamethasone đường uống nào trước C1D1?',
      options: [
        'Dexamethasone uống 8 mg × 2 lần/ngày vào Ngày -2, Ngày -1 và 1 liều sáng C1D1 (tổng 5 liều) + Tiền mê IV chuẩn',
        'Dexamethasone uống 2 mg một liều duy nhất ngay sau khi truyền xong',
        'Không cần tiền mê Corticoid và truyền trực tiếp không qua màng lọc PES',
        'Chỉ uống Doxycycline mà không dùng Corticoid',
      ],
      correctOption:
        'Dexamethasone uống 8 mg × 2 lần/ngày vào Ngày -2, Ngày -1 và 1 liều sáng C1D1 (tổng 5 liều) + Tiền mê IV chuẩn',
      explanation:
        'SKIPPirr dùng 5 liều Dexamethasone uống 8 mg (D-2 BID, D-1 BID, sáng C1D1) + tiền mê chuẩn (Kháng Histamine + Paracetamol + Corticoid IV trước W1D1/W1D2). Truyền qua màng lọc PES 0,2/0,22 μm trong ≤10 giờ, không lắc lọ thuốc.',
    },
    {
      id: 'nsclc-c48',
      type: 'mcq',
      category: 'Độc tính Ceritinib & Hỗ trợ Hóa trị',
      prompt:
        'Khi bệnh nhân ALK+ dùng Ceritinib 450 mg cùng bữa ăn xuất hiện tình trạng nào sau đây thì BẮT BUỘC NGƯNG VĨNH VIỄN theo Luật Hy (Hy’s Law)?',
      options: [
        'ALT hoặc AST > 3× ULN kèm Bilirubin toàn phần > 2× ULN',
        'ALT tăng 2× ULN kèm Bilirubin bình thường',
        'Tiêu chảy Độ 1 đáp ứng tốt với Loperamide',
        'Nhịp tim 68 lần/phút không có triệu chứng',
      ],
      correctOption: 'ALT hoặc AST > 3× ULN kèm Bilirubin toàn phần > 2× ULN',
      explanation:
        'Với Ceritinib (450 → 300 → 150 mg): ALT/AST >5× ULN (Bili ≤2×) thì hoãn rồi giảm −150 mg; nhưng nếu thỏa Luật Hy (>3× ALT/AST + Bilirubin >2× ULN) hoặc QTc >500 ms kèm xoắn đỉnh thì NGƯNG VĨNH VIỄN.',
    },
    {
      id: 'nsclc-c49',
      type: 'mcq',
      category: 'Chính sách BHYT & Kinh tế Dược Việt Nam (2025–2026)',
      prompt:
        'Theo Thông tư 39/2024/TT-BYT và phân tích HTA Ceritinib bước 1 (ĐHY Hà Nội, 10/2025 — QĐ 1315/QĐ-BYT), nhận định nào sau đây là CHÍNH XÁC tại Việt Nam?',
      options: [
        'BHYT thanh toán xét nghiệm EGFR cho MỌI giai đoạn (kể cả IB–IIIA); Ceritinib 1L 450 mg là chiến lược DOMINANT (tiết kiệm −113,32 triệu VND & +0,69 QALY so với Pem+Plat) dù hiện BN ALK+ vẫn tự chi trả',
        'BHYT đã chi trả 100% cho NGS đa gen, ALK-TKI và Lorlatinib tại mọi tuyến',
        'Thông tư 39/2024 thu hẹp chỉ cho phép thanh toán xét nghiệm EGFR ở GĐ IV',
        'HTA kết luận Ceritinib đắt hơn và kém hiệu quả hơn Pemetrexed + Platinum',
      ],
      correctOption:
        'BHYT thanh toán xét nghiệm EGFR cho MỌI giai đoạn (kể cả IB–IIIA); Ceritinib 1L 450 mg là chiến lược DOMINANT (tiết kiệm −113,32 triệu VND & +0,69 QALY so với Pem+Plat) dù hiện BN ALK+ vẫn tự chi trả',
      explanation:
        'Thông tư 39/2024 bãi bỏ giới hạn GĐ III–IV cho xét nghiệm EGFR. Mô hình HTA 10 năm chứng minh 1L Ceritinib 450 mg DOMINANT (494,55 vs 607,87 tr VND; tiết kiệm −113,32 tr VND; +0,69 QALY), và nếu BHYT trả 50% sẽ tiết kiệm ròng −33,65 tỷ VND cho Quỹ trong 5 năm!',
    },
    {
      id: 'nsclc-c50',
      type: 'true_false',
      category: 'Phụ lục Đính chính Nguồn (Source Errata)',
      prompt:
        'Protein KRAS là một GTPase nhỏ gắn GTP/GDP (KHÔNG phải ATPase gắn ATP), và đột biến EGFR L858R nằm ở Exon 21 (KHÔNG phải Exon 20).',
      correctAnswer: true,
      explanation:
        'ĐÚNG. Phụ lục Đính chính Nguồn đã hiệu chỉnh nhiều lỗi in ấn từ tài liệu gốc: KRAS là GTPase gắn GTP/GDP (không phải ATPase), L858R nằm ở Exon 21 (Abeloff in nhầm exon 20), và S768I là tên đúng (slide cũ viết nhầm S678I).',
    },
  ],
  generators: [
    // Dynamic Generator 1: AJCC 8th -> 9th TNM Stage Shift Case
    (rng, seedTag) => {
      const cases: Array<{ t: TCategory; n: NCategory; m: MCategory; desc: string }> = [
        { t: 'T1c', n: 'N1', m: 'M0', desc: 'u 2,6 cm ngoại vi (T1c), di căn hạch rốn phổi cùng bên (N1), chưa di căn xa (M0)' },
        { t: 'T1b', n: 'N2a', m: 'M0', desc: 'u 1,8 cm (T1b), di căn ĐƠN TRẠM trung thất #4R (N2a), M0' },
        { t: 'T2a', n: 'N2b', m: 'M0', desc: 'u 3,6 cm (T2a), di căn ĐA TRẠM trung thất #4R và #7 (N2b), M0' },
        { t: 'T2b', n: 'N2b', m: 'M0', desc: 'u 4,5 cm (T2b), di căn ĐA TRẠM trung thất cùng bên (N2b), M0' },
        { t: 'T3', n: 'N2a', m: 'M0', desc: 'u 6,2 cm (T3), di căn ĐƠN TRẠM trung thất #7 (N2a), M0' },
        { t: 'T3', n: 'N2b', m: 'M0', desc: 'u xâm lấn thành ngực (T3), di căn ĐA TRẠM trung thất cùng bên (N2b), M0' },
        { t: 'T4', n: 'N2a', m: 'M0', desc: 'u xâm lấn cơ hoành (T4), di căn ĐƠN TRẠM trung thất (N2a), M0' },
        { t: 'T2a', n: 'N1', m: 'M1c1', desc: 'u 3,5 cm (T2a), hạch N1, kèm 4 ổ di căn xương (chỉ 1 hệ cơ quan — M1c1)' },
      ];
      const chosen = pickRandom(cases, rng);
      const res = calculateTnmStage(chosen.t, chosen.n, chosen.m);
      const allStages: StageGroup[] = ['IA3', 'IB', 'IIA', 'IIB', 'IIIA', 'IIIB', 'IIIC', 'IVA', 'IVB'];
      const distractors = allStages.filter((s) => s !== res.ajcc9Stage);
      const pickedDistractors: string[] = [];
      const pool = [...distractors];
      while (pickedDistractors.length < 3 && pool.length > 0) {
        const idx = Math.floor(rng() * pool.length);
        pickedDistractors.push(`Giai đoạn ${pool.splice(idx, 1)[0]}`);
      }
      const correctLabel = `Giai đoạn ${res.ajcc9Stage}`;
      return {
        id: `nsclc-dyn-tnm-${seedTag}`,
        type: 'mcq',
        category: 'Tình huống Phân giai đoạn AJCC 9th',
        isDynamic: true,
        prompt: `Bệnh nhân NSCLC mới chẩn đoán có ${chosen.desc}. Theo phân loại TNM AJCC Ấn bản 9 (NCCN NSCLC v5.2026 ST-5), bệnh nhân thuộc nhóm giai đoạn nào?`,
        options: [correctLabel, ...pickedDistractors],
        correctOption: correctLabel,
        explanation: `${chosen.t} ${chosen.n} ${chosen.m} → AJCC 9th là Giai đoạn ${res.ajcc9Stage} (so với AJCC 8th là Giai đoạn ${res.ajcc8Stage}). ${res.shiftExplanation} OS lâm sàng 2y/5y IASLC: ${res.clinicalSurvival2y5y}.`,
      };
    },

    // Dynamic Generator 2: Preop Pulmonary Function (ppoFEV1%) Numeric Case
    (rng, seedTag) => {
      const fev1Pool = [48, 52, 56, 60, 64, 70, 74, 80];
      const resections: Array<{ type: ResectionType; label: string; pct: number }> = [
        { type: 'lobectomy', label: 'cắt thùy phổi (−15%)', pct: 15 },
        { type: 'multisegment', label: 'cắt đa phân thùy (−12%)', pct: 12 },
        { type: 'single_segment', label: 'cắt 1 phân thùy (−5%)', pct: 5 },
        { type: 'wedge', label: 'cắt hình chêm (−4%)', pct: 4 },
      ];
      const preopFev1 = pickRandom(fev1Pool, rng);
      const r = pickRandom(resections, rng);
      const out = calculatePreopPulmonaryFunction({
        preopFev1Pct: preopFev1,
        preopDlcoPct: 62,
        resectionType: r.type,
        customSegmentsRemoved: 3,
      });
      return {
        id: `nsclc-dyn-ppo-${seedTag}`,
        type: 'fill_blank',
        category: 'Tính toán Hô hấp Tiền phẫu (ppoFEV1)',
        isDynamic: true,
        prompt: `Bệnh nhân NSCLC GĐ I có FEV1 tiền phẫu là ${preopFev1}% dự đoán, dự kiến ${r.label}. Tính giá trị FEV1 dự báo sau mổ (ppoFEV1, đơn vị %, làm tròn 1 chữ số thập phân)?`,
        inputMode: 'numeric',
        expectedNumber: out.ppoFev1Pct,
        tolerance: 0.5,
        displayAnswer: formatViNumber(out.ppoFev1Pct, 1),
        unit: '%',
        placeholder: 'VD: 51,0',
        explanation: `ppoFEV1 = ${preopFev1}% × (1 − ${r.pct / 100}) = ${formatViNumber(out.ppoFev1Pct, 1)}%. ${out.needsCpet ? 'Vì ppoFEV1 < 40%, BẮT BUỘC làm CPET (VO₂max).' : 'Đạt ngưỡng ≥ 40%.'}`,
      };
    },

    // Dynamic Generator 3: Amivantamab Weight-Based Split Dosing Case
    (rng, seedTag) => {
      const weights = [54, 62, 74, 78, 82, 88, 95];
      const w = pickRandom(weights, rng);
      const plan = calculateAmivantamabPlan(w, 'mono_ex20ins');
      const w1d2 = plan.schedule[1]!.doseMg;
      const askW1D2 = rng() > 0.5;
      if (askW1D2) {
        return {
          id: `nsclc-dyn-ami-${seedTag}`,
          type: 'fill_blank',
          category: 'Tính liều Amivantamab (QĐ 284 VN)',
          isDynamic: true,
          prompt: `Bệnh nhân NSCLC EGFR Ex20ins nặng ${w} kg khởi trị Amivantamab chia liều Tuần 1 (W1D1 dùng 350 mg). Liều Amivantamab truyền vào ngày W1D2 là bao nhiêu mg?`,
          inputMode: 'numeric',
          expectedNumber: w1d2,
          tolerance: 0,
          displayAnswer: String(w1d2),
          unit: 'mg',
          placeholder: 'Nhập số mg...',
          explanation: `Cân nặng ${w} kg (${w < 80 ? '< 80 kg' : '≥ 80 kg'}) → tổng liều đầy đủ ${formatViNumber(plan.fullDoseMg, 0)} mg (${plan.vialsPerFullDose} lọ 350 mg/7 mL). Chia liều Tuần 1: W1D1 = 350 mg và W1D2 = ${formatViNumber(w1d2, 0)} mg (rút bỏ ${plan.schedule[1]!.withdrawMl} mL từ túi 250 mL).`,
        };
      }
      return {
        id: `nsclc-dyn-ami-${seedTag}`,
        type: 'fill_blank',
        category: 'Pha chế Amivantamab (QĐ 284 VN)',
        isDynamic: true,
        prompt: `Bệnh nhân NSCLC EGFR Ex20ins nặng ${w} kg truyền liều đầy đủ Amivantamab ở Tuần 2 (mỗi lọ 350 mg / 7 mL). Cần hút bỏ đúng bao nhiêu mL dung dịch khỏi túi 250 mL D5W hoặc NaCl 0,9% trước khi bơm thuốc vào?`,
        inputMode: 'numeric',
        expectedNumber: plan.withdrawMlPerFullDose,
        tolerance: 0,
        displayAnswer: String(plan.withdrawMlPerFullDose),
        unit: 'mL',
        placeholder: 'Nhập số mL...',
        explanation: `Cân nặng ${w} kg (${w < 80 ? '< 80 kg' : '≥ 80 kg'}) → liều đầy đủ ${formatViNumber(plan.fullDoseMg, 0)} mg = ${plan.vialsPerFullDose} lọ × 7 mL/lọ = hút bỏ đúng ${plan.withdrawMlPerFullDose} mL khỏi túi 250 mL rồi đảo nhẹ (không lắc), truyền qua màng lọc PES 0,2/0,22 μm trong ≤10 giờ.`,
      };
    },

    // Dynamic Generator 4: LDCT Screening Eligibility NCCN v1.2026 vs USPSTF
    (rng, seedTag) => {
      const scenarios = [
        {
          ageYears: 67,
          packYears: 32,
          smokingYears: 25,
          quitYears: 18,
          isFitForCurative: true,
          hasSymptomsOrPriorLungCancer: false,
          hasCompetingMortality: false,
          desc: '67 tuổi, hút 32 gói-năm (25 năm), đã cai thuốc 18 năm, không triệu chứng, đủ sức phẫu thuật',
        },
        {
          ageYears: 56,
          packYears: 12,
          smokingYears: 24,
          quitYears: 0,
          isFitForCurative: true,
          hasSymptomsOrPriorLungCancer: false,
          hasCompetingMortality: false,
          desc: '56 tuổi, đang hút 0,5 gói/ngày trong 24 năm (12 gói-năm), không triệu chứng, khỏe mạnh',
        },
        {
          ageYears: 62,
          packYears: 40,
          smokingYears: 30,
          quitYears: 2,
          isFitForCurative: false,
          hasSymptomsOrPriorLungCancer: false,
          hasCompetingMortality: true,
          desc: '62 tuổi, hút 40 gói-năm nhưng suy tim giai đoạn cuối kỳ vọng sống <6 tháng, không thể mổ hay SABR',
        },
        {
          ageYears: 46,
          packYears: 25,
          smokingYears: 22,
          quitYears: 0,
          isFitForCurative: true,
          hasSymptomsOrPriorLungCancer: false,
          hasCompetingMortality: false,
          desc: '46 tuổi, đang hút 25 gói-năm (22 năm), không triệu chứng',
        },
      ];
      const sc = pickRandom(scenarios, rng);
      const res = evaluateLdctScreening(sc);
      const correctOpt =
        res.nccnCategory === 'Cat 1'
          ? 'Đủ tiêu chuẩn NCCN Category 1 (vẫn tầm soát LDCT bất kể đã cai >15 năm)'
          : res.nccnCategory === 'Cat 2B'
            ? 'Đủ tiêu chuẩn NCCN Category 2B (nhờ tiền sử hút thuốc ≥20 năm dù <20 gói-năm)'
            : 'KHÔNG đủ tiêu chuẩn tầm soát LDCT theo NCCN v1.2026';

      const options = [
        'Đủ tiêu chuẩn NCCN Category 1 (vẫn tầm soát LDCT bất kể đã cai >15 năm)',
        'Đủ tiêu chuẩn NCCN Category 2B (nhờ tiền sử hút thuốc ≥20 năm dù <20 gói-năm)',
        'KHÔNG đủ tiêu chuẩn tầm soát LDCT theo NCCN v1.2026',
        'Chỉ định tầm soát bằng X-quang phổi thẳng kết hợp tế bào học đờm',
      ];

      return {
        id: `nsclc-dyn-ldct-${seedTag}`,
        type: 'mcq',
        category: 'Tình huống Tầm soát LDCT (NCCN v1.2026)',
        isDynamic: true,
        prompt: `Một người ${sc.desc}. Phân loại chỉ định tầm soát ung thư phổi bằng LDCT theo NCCN Screening v1.2026 là gì?`,
        options,
        correctOption: correctOpt,
        explanation: `${res.nccnReason} (Đối chiếu: USPSTF 2021 = ${res.uspstfEligible ? 'Đạt' : 'Không đạt'}; CMS 2022 = ${res.cmsEligible ? 'Đạt' : 'Không đạt'}).`,
      };
    },
  ],
};
