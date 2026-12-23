import {
  evaluateFullBreastAjcc8,
  type FullAjcc8Input,
} from '../../modules/breast-cancer/ajcc8Engine';
import {
  classifyHer2Spectrum,
  evaluateAdjuvantCdk46,
  evaluateBreastAjcc8,
  evaluateTdxdIldAction,
} from '../../modules/breast-cancer/calculations';
import type {
  AdjuvantCdk46Input,
  BreastAjcc8Input,
  Her2IhcScore,
  Her2IshStatus,
  TdxdIldInput,
} from '../../modules/breast-cancer/types';
import { formatViNumber } from '../../utils/format';
import { pickRandom } from '../engine';
import type { TopicQuizBank } from '../types';

export const BREAST_CANCER_QUIZ_BANK: TopicQuizBank = {
  topicId: 'breast-cancer',
  curated: [
    // === PHẦN 1: DỊCH TỄ, GIẢI PHẪU, NGUY CƠ, DI TRUYỀN, TẦM SOÁT & BỆNH LÀNH TÍNH (bc-c01..bc-c11) ===
    {
      id: 'bc-c01',
      type: 'mcq',
      category: 'Dịch tễ Việt Nam (GLOBOCAN 2022 / BV K)',
      prompt:
        'Theo số liệu GLOBOCAN 2022 và thực tế lâm sàng tại Việt Nam, đặc điểm dịch tễ nổi bật của ung thư vú là gì?',
      options: [
        'Khoảng 24.563 ca mới/năm (#1 ở nữ chiếm 28,9%), ~10.008 tử vong (tỷ lệ tử vong/mắc ~40%), đỉnh tuổi mắc sớm 45–54 tuổi',
        'Đứng thứ 4 ở nữ giới Việt Nam sau ung thư cổ tử cung, phổi và dạ dày, đỉnh tuổi 70–79 tuổi',
        'Tỷ lệ tử vong/mắc mới tại Việt Nam chỉ khoảng 10%, thấp hơn Hoa Kỳ',
        'Chỉ khoảng 5.000 ca mới mỗi năm và hiếm gặp ở phụ nữ dưới 50 tuổi (<10%)',
      ],
      correctOption:
        'Khoảng 24.563 ca mới/năm (#1 ở nữ chiếm 28,9%), ~10.008 tử vong (tỷ lệ tử vong/mắc ~40%), đỉnh tuổi mắc sớm 45–54 tuổi',
      explanation:
        'Tại Việt Nam (GLOBOCAN 2022), ung thư vú đứng #1 ở nữ giới (24.563 ca mới = 28,9%; 13,6% cả 2 giới), ~10.008 tử vong/năm (tỷ lệ tử vong/mắc ~40% vs ~15% ở Mỹ) và đỉnh tuổi mắc trẻ hơn phương Tây (45–54 tuổi, ~45–50% <50 tuổi/tiền mãn kinh).',
    },
    {
      id: 'bc-c02',
      type: 'mcq',
      category: 'Giải phẫu TDLU & Hạch vùng',
      prompt:
        'Trong giải phẫu bạch huyết tuyến vú dựa theo mốc cơ ngực bé (Pectoralis minor), phân chia 3 chặng hạch nách và vị trí hạch Rotter được mô tả chính xác như thế nào?',
      options: [
        'Chặng I ở bờ ngoài, Chặng II ở phía sau cơ ngực bé (gồm cả hạch gian cơ ngực Rotter), Chặng III ở bờ trong/đỉnh nách; hạch thượng đòn xếp cN3c',
        'Chặng I nằm ở hố thượng đòn, Chặng II ở dọc động mạch vú trong, Chặng III ở bờ ngoài cơ ngực bé',
        'Hạch Rotter thuộc nhóm hạch vú trong (IMN) dọc khoang liên sườn I–III',
        'Hạch Chặng III được xếp vào pN1a giống như Chặng I khi chỉ có 1 hạch dương tính',
      ],
      correctOption:
        'Chặng I ở bờ ngoài, Chặng II ở phía sau cơ ngực bé (gồm cả hạch gian cơ ngực Rotter), Chặng III ở bờ trong/đỉnh nách; hạch thượng đòn xếp cN3c',
      explanation:
        'Ba chặng hạch nách lấy bờ cơ ngực bé làm mốc: Chặng I (ngoài), Chặng II (sau cơ ngực bé + hạch gian cơ ngực Rotter), Chặng III (trong/đỉnh nách → pN3a). Hạch vú trong (IMN) dẫn ~20–25% bạch huyết (KLS I–III) và hạch thượng đòn đồng bên là cN3c/pN3c.',
    },
    {
      id: 'bc-c03',
      type: 'mcq',
      category: 'Di truyền — Hội chứng Li-Fraumeni (TP53)',
      prompt:
        'Đối với phụ nữ mang đột biến dòng mầm TP53 (Hội chứng Li-Fraumeni), nguyên tắc tầm soát và xử trí quan trọng bậc nhất là gì?',
      options: [
        'Chụp MRI vú hàng năm sớm từ 20 tuổi (+ MRI toàn thân), hạn chế tối đa nhũ ảnh và TRÁNH XẠ TRỊ (ưu tiên đoạn nhũ thay vì BCS+RT)',
        'Chụp nhũ ảnh 2D tăng liều mỗi 6 tháng từ 18 tuổi và ưu tiên phẫu thuật bảo tồn kèm xạ trị toàn vú',
        'Chỉ cần siêu âm vú từ 40 tuổi vì nguy cơ ung thư vú ở TP53 thấp (<15%)',
        'Chỉ định xạ trị dự phòng thành ngực hai bên từ năm 25 tuổi',
      ],
      correctOption:
        'Chụp MRI vú hàng năm sớm từ 20 tuổi (+ MRI toàn thân), hạn chế tối đa nhũ ảnh và TRÁNH XẠ TRỊ (ưu tiên đoạn nhũ thay vì BCS+RT)',
      explanation:
        'Người mang đột biến dòng mầm TP53 có nguy cơ ung thư vú rất cao (~50–85%, thường <35 tuổi, hay gặp HER2+) và nhạy cảm phóng xạ cực mạnh (dễ sinh ung thư thứ phát do tia xạ) → MRI vú hàng năm từ 20 tuổi, hạn chế bức xạ ion hóa và tránh xạ trị (ưu tiên đoạn nhũ).',
    },
    {
      id: 'bc-c04',
      type: 'mcq',
      category: 'Di truyền — BRCA1 vs BRCA2 (NCCN Genetics v3.2026)',
      prompt:
        'Độ tuổi khuyến cáo thảo luận phẫu thuật cắt phần phụ hai bên giảm nguy cơ (RRSO — sau khi đã sinh đủ con) khác nhau như thế nào giữa đột biến BRCA1 và BRCA2?',
      options: [
        'BRCA1: 35–40 tuổi · BRCA2: 40–45 tuổi (muộn hơn 5 năm do ung thư buồng trứng ở BRCA2 khởi phát muộn hơn)',
        'BRCA1: 50–55 tuổi · BRCA2: 25–30 tuổi',
        'Cả BRCA1 và BRCA2 đều chống chỉ định RRSO trước 60 tuổi',
        'Chỉ khuyến cáo RRSO cho BRCA2, không khuyến cáo cho BRCA1',
      ],
      correctOption:
        'BRCA1: 35–40 tuổi · BRCA2: 40–45 tuổi (muộn hơn 5 năm do ung thư buồng trứng ở BRCA2 khởi phát muộn hơn)',
      explanation:
        'BRCA1 có nguy cơ ung thư buồng trứng 39–58% và khởi phát sớm nên khuyến cáo RRSO ở tuổi 35–40 (giảm ~80% ung thư buồng trứng, HR 0,21). BRCA2 có nguy cơ buồng trứng 13–29% và khởi phát muộn hơn nên RRSO ở tuổi 40–45.',
    },
    {
      id: 'bc-c05',
      type: 'fill_blank',
      category: 'Hóa dự phòng — BabyTam (TAM-01)',
      prompt:
        'Theo thử nghiệm TAM-01 (BabyTam) ở phụ nữ có tổn thương ADH, LCIS hoặc DCIS sau mổ, sử dụng Tamoxifen liều thấp ______ mg/ngày trong 3 năm giúp giảm 42% nguy cơ tái phát/mắc mới ở mốc 10 năm với độc tính tương đương giả dược.',
      inputMode: 'numeric',
      expectedNumber: 5,
      tolerance: 0,
      displayAnswer: '5',
      unit: 'mg/ngày',
      placeholder: 'Nhập số mg...',
      explanation:
        'Phác đồ BabyTam (TAM-01) dùng Tamoxifen 5 mg/ngày × 3 năm giảm 52% nguy cơ ở 5 năm và 42% ở 10 năm (HR 0,58) ở nhóm ADH/LCIS/DCIS với tỷ lệ biến cố huyết khối và nội mạc tử cung tương đương giả dược.',
    },
    {
      id: 'bc-c06',
      type: 'fill_blank',
      category: 'Tầm soát Nguy cơ Cao — Tiền sử Xạ trị Thành ngực',
      prompt:
        'Phụ nữ có tiền sử xạ trị thành ngực lúc 10–30 tuổi (ví dụ điều trị U lympho Hodgkin) được khuyến cáo bắt đầu chụp Nhũ ảnh và MRI vú hàng năm (xen kẽ mỗi 6 tháng) sau 8 năm kể từ lúc xạ trị, nhưng KHÔNG sớm hơn ______ tuổi.',
      inputMode: 'numeric',
      expectedNumber: 25,
      tolerance: 0,
      displayAnswer: '25',
      unit: 'tuổi',
      placeholder: 'Nhập số tuổi...',
      explanation:
        'Tiền sử xạ trị thành ngực ở tuổi 10–30 làm tăng RR ung thư vú >5–10 lần (tích lũy 13–20% sau 25–30 năm). NCCN Screening v2.2025 khuyến cáo MMG + MRI hàng năm xen kẽ mỗi 6 tháng bắt đầu 8 năm sau xạ trị nhưng không sớm hơn 25 tuổi.',
    },
    {
      id: 'bc-c07',
      type: 'mcq',
      category: 'Bằng chứng Tầm soát — BSE vs CBE',
      prompt:
        'So sánh bằng chứng từ thử nghiệm tự khám vú (BSE) tại Thượng Hải (N=266.064) với thử nghiệm khám vú lâm sàng (CBE) 20 năm tại Mumbai (BMJ 2021, N=151.538), kết luận nào chính xác?',
      options: [
        'BSE đơn thuần KHÔNG làm giảm tử vong mà gấp đôi sinh thiết lành tính; CBE định kỳ mỗi 2 năm tại Mumbai giảm 30% tử vong ở phụ nữ ≥50 tuổi (RR 0,71)',
        'BSE đơn thuần giảm 45% tử vong ở mọi lứa tuổi và thay thế hoàn toàn nhũ ảnh',
        'Cả BSE và CBE đều làm tăng tỷ lệ tử vong do ung thư vú',
        'CBE tại Mumbai chỉ có lợi ở nhóm dưới 30 tuổi và vô hiệu ở nhóm ≥50 tuổi',
      ],
      correctOption:
        'BSE đơn thuần KHÔNG làm giảm tử vong mà gấp đôi sinh thiết lành tính; CBE định kỳ mỗi 2 năm tại Mumbai giảm 30% tử vong ở phụ nữ ≥50 tuổi (RR 0,71)',
      explanation:
        'Thử nghiệm Thượng Hải chứng minh hướng dẫn BSE cứng nhắc không giảm tử vong nhưng làm tăng gấp đôi sinh thiết lành (do đó chuyển sang "nhận thức tuyến vú"). Ngược lại, Mumbai RCT (20 năm) chứng minh CBE mỗi 2 năm giảm 30% tử vong ở nhóm ≥50 tuổi — cực kỳ ý nghĩa cho vùng nguồn lực hạn chế.',
    },
    {
      id: 'bc-c08',
      type: 'true_false',
      category: 'Chẩn đoán Hình ảnh — MRI Vú & Cho con bú',
      prompt:
        'Phụ nữ đang cho con bú sau khi chụp MRI vú có tiêm thuốc đối quang từ Gadolinium bắt buộc phải ngừng cho con bú và vắt bỏ sữa trong tối thiểu 48 giờ.',
      correctAnswer: false,
      explanation:
        'SAI. Lượng Gadolinium bài tiết vào sữa mẹ và hấp thu qua đường tiêu hóa trẻ là cực nhỏ (<0,04% liều tĩnh mạch của mẹ) nên KHÔNG cần ngừng cho con bú hay vắt bỏ sữa (khác với thai kỳ, nơi Gadolinium bị cấm vì qua nhau thai).',
    },
    {
      id: 'bc-c09',
      type: 'mcq',
      category: 'AI trong Tầm soát Nhũ ảnh (MASAI & Breast-Expert VN)',
      prompt:
        'Kết quả nổi bật từ thử nghiệm ngẫu nhiên MASAI (châu Âu) và nghiên cứu mô hình AI Breast-Expert tại Việt Nam (15.040 phim DICOM) về hỗ trợ đọc nhũ ảnh là gì?',
      options: [
        'MASAI tăng phát hiện ung thư +20–29% và giảm 44,3% khối lượng đọc phim; Breast-Expert đạt mAUC 0,9199 với độ nhạy ngoại kiểm 98,1%',
        'AI làm tăng tỷ lệ gọi lại dương tính giả lên 3 lần và không giảm được khối lượng công việc',
        'MASAI chứng minh AI có thể thay thế 100% bác sĩ chẩn đoán hình ảnh mà không cần đọc kiểm tra',
        'Breast-Expert chỉ đạt độ nhạy 45% nên không khả thi tại tuyến tỉnh Việt Nam',
      ],
      correctOption:
        'MASAI tăng phát hiện ung thư +20–29% và giảm 44,3% khối lượng đọc phim; Breast-Expert đạt mAUC 0,9199 với độ nhạy ngoại kiểm 98,1%',
      explanation:
        'MASAI chứng minh AI làm "người đọc thứ hai" tăng tỷ lệ phát hiện ung thư +20–29% mà không tăng gọi lại dương giả, đồng thời giảm 44,3% gánh nặng đọc phim. Mô hình Breast-Expert phát triển trên 15.040 phim DICOM tại Việt Nam đạt mAUC 0,9199 và độ nhạy ngoại kiểm 98,1%.',
    },
    {
      id: 'bc-c10',
      type: 'mcq',
      category: 'Tổn thương Lành tính & Nguy cơ cao (Dupont & Page)',
      prompt:
        'Nhận định nào sau đây là ĐÚNG về xử trí tăng sản ống không điển hình (ADH) trên sinh thiết lõi kim (CNB) và nang phức hợp (Complex cyst) tuyến vú?',
      options: [
        'ADH trên CNB bắt buộc phẫu thuật cắt bỏ chẩn đoán (tỷ lệ nâng bậc DCIS/IDC 15–30%); Complex cyst (vách dày ≥0,5 mm/chồi đặc) có nguy cơ ác tính 14–23% phải CNB/VAB + gắn clip',
        'ADH trên CNB chỉ cần siêu âm theo dõi mỗi năm vì nguy cơ nâng bậc <1%',
        'Complex cyst là nang hoàn toàn lành tính (nguy cơ <0,5%), chỉ cần chọc hút dịch bỏ đi',
        'Nang đơn giản (Simple cyst) không triệu chứng bắt buộc phẫu thuật cắt bỏ rộng',
      ],
      correctOption:
        'ADH trên CNB bắt buộc phẫu thuật cắt bỏ chẩn đoán (tỷ lệ nâng bậc DCIS/IDC 15–30%); Complex cyst (vách dày ≥0,5 mm/chồi đặc) có nguy cơ ác tính 14–23% phải CNB/VAB + gắn clip',
      explanation:
        'ADH trên CNB có tỷ lệ nâng bậc lên DCIS/IDC tới 15–30% nên bắt buộc cắt bỏ chẩn đoán (không thay bằng theo dõi đơn thuần). Nang phức hợp (vách dày ≥0,5 mm, chồi nhú/thành phần đặc) có nguy cơ ác tính 14–23% (so với nang biến chứng Complicated cyst <2%) → bắt buộc sinh thiết phần đặc + gắn marker clip.',
    },
    {
      id: 'bc-c11',
      type: 'mcq',
      category: 'Dịch tễ Tầm soát — Sai số (Bias) & Tác hại',
      prompt:
        'Hiện tượng tầm soát phát hiện khối u sớm hơn làm tăng giả tạo "thời gian sống tính từ lúc chẩn đoán" dù thực tế ngày tử vong của bệnh nhân không hề thay đổi được gọi là gì?',
      options: [
        'Lead-Time Bias (Sai số thời gian sớm)',
        'Length-Time Bias (Sai số độ dài tiền lâm sàng)',
        'Interval Cancer (Ung thư khoảng)',
        'Bystander Effect (Hiệu ứng bàng quan)',
      ],
      correctOption: 'Lead-Time Bias (Sai số thời gian sớm)',
      explanation:
        'Lead-Time Bias làm tăng ảo thời gian sống từ lúc chẩn đoán do dời mốc chẩn đoán về sớm hơn mà không trì hoãn tử vong; vì vậy hiệu quả tầm soát phải chứng minh bằng giảm tỷ lệ tử vong đặc hiệu theo tuổi. Length-Time Bias là hiện tượng dễ phát hiện u tiến triển chậm hơn u nhanh.',
    },

    // === PHẦN 2 & 3: SINH HỌC PHÂN TỬ, HER2, ĐA GEN, SINH THIẾT, SEEDING & AJCC 8TH (bc-c12..bc-c22) ===
    {
      id: 'bc-c12',
      type: 'mcq',
      category: 'Phổ HER2 Mới (CAP 06/2025 & DESTINY-Breast06)',
      prompt:
        'Theo cập nhật ASCO/CAP 2023 và CAP 06/2025, tiêu chuẩn mô bệnh học của phân nhóm mới "HER2-Ultralow" và ý nghĩa điều trị lâm sàng của nó là gì?',
      options: [
        'IHC 0+ với nhuộm màng mờ/không hoàn toàn ở >0% đến ≤10% tế bào u xâm nhập → Mở chỉ định T-DXd (DESTINY-Breast06, NCCN Cat 1) cho mBC HR+ kháng ET chưa hóa trị',
        'IHC 0 hoàn toàn (0% tế bào bắt màu) → Chỉ định T-DXd + Pertuzumab bước 1',
        'IHC 2+ kèm ISH dương tính → Bắt buộc dùng TCHP tân bổ trợ',
        'IHC 1+ ở >10% tế bào → Không có đáp ứng với bất kỳ ADC kháng HER2 nào',
      ],
      correctOption:
        'IHC 0+ với nhuộm màng mờ/không hoàn toàn ở >0% đến ≤10% tế bào u xâm nhập → Mở chỉ định T-DXd (DESTINY-Breast06, NCCN Cat 1) cho mBC HR+ kháng ET chưa hóa trị',
      explanation:
        'HER2-Ultralow (~15–20% UTV) được định nghĩa là IHC 0+ nhưng còn nhuộm màng mờ/không hoàn toàn ở >0% đến ≤10% tế bào u xâm nhập. DESTINY-Breast06 chứng minh T-DXd đạt mPFS 13,2 vs 8,1 tháng tương đương HER2-low ở mBC HR+ kháng ET chưa hóa trị.',
    },
    {
      id: 'bc-c13',
      type: 'fill_blank',
      category: 'Chuẩn Tiền phân tích ASCO/CAP (ER/PR/HER2)',
      prompt:
        'Để tránh âm tính giả ER/PR/HER2 do cố định quá mức hoặc thiếu cố định, chuẩn tiền phân tích ASCO/CAP quy định thời gian thiếu máu lạnh < 1 giờ và cố định mẫu trong Formalin đệm trung tính 10% từ tối thiểu 6 giờ đến tối đa ______ giờ.',
      inputMode: 'numeric',
      expectedNumber: 72,
      tolerance: 0,
      displayAnswer: '72',
      unit: 'giờ',
      placeholder: 'Nhập số giờ...',
      explanation:
        'Quy chuẩn tiền phân tích bắt buộc của ASCO/CAP: thời gian thiếu máu lạnh (cold ischemia) < 1 giờ và cố định trong Formalin đệm trung tính 10% đủ 6–72 giờ (đọc HER2 dưới vật kính 40x; AI MindPeak giảm bất đồng giữa các bác sĩ GPB từ 49,3% xuống 11,7%).',
    },
    {
      id: 'bc-c14',
      type: 'mcq',
      category: 'Xét nghiệm Đa gen (5 Nền tảng Chuẩn)',
      prompt:
        'Trong 5 xét nghiệm đa gen chính cho ung thư vú giai đoạn sớm HR+/HER2−, xét nghiệm nào DUY NHẤT được NCCN công nhận có giá trị TIÊN ĐOÁN lợi ích kéo dài liệu pháp nội tiết từ năm thứ 5 đến năm thứ 10?',
      options: [
        'Breast Cancer Index (BCI — tỷ số H/I)',
        'Oncotype DX (21 gen)',
        'MammaPrint (70 gen)',
        'Prosigna / PAM50 (50 gen)',
      ],
      correctOption: 'Breast Cancer Index (BCI — tỷ số H/I)',
      explanation:
        'Dựa trên MA.17, IDEAL và Trans-aTTom, Breast Cancer Index (BCI — H/I) là xét nghiệm duy nhất tiên đoán lợi ích kéo dài nội tiết năm 5–10 (NCCN Cat 2A): nhóm BCI(H/I)-High giảm 58–65% tái phát muộn khi dùng 10 năm, còn BCI(H/I)-Low có thể ngừng an toàn ở năm thứ 5.',
    },
    {
      id: 'bc-c15',
      type: 'mcq',
      category: 'Xét nghiệm Đa gen — RxPONDER (pN1 1–3 Hạch)',
      prompt:
        'Kết quả cốt lõi của thử nghiệm RxPONDER (N=5.083) sử dụng Oncotype DX cho bệnh nhân HR+/HER2− di căn 1–3 hạch nách (pN1) có điểm tái phát RS ≤ 25 là gì?',
      options: [
        'Phụ nữ HẬU mãn kinh an toàn miễn hóa trị (5y iDFS 91,3% vs 91,9%); phụ nữ TIỀN mãn kinh vẫn hưởng lợi từ hóa trị (+4,9% 5y iDFS)',
        'Cả tiền mãn kinh và hậu mãn kinh pN1 RS ≤ 25 đều bắt buộc hóa trị ddAC-T',
        'Chỉ phụ nữ tiền mãn kinh được miễn hóa trị còn hậu mãn kinh bắt buộc hóa trị',
        'Oncotype DX không áp dụng cho bất kỳ bệnh nhân nào có hạch dương tính',
      ],
      correctOption:
        'Phụ nữ HẬU mãn kinh an toàn miễn hóa trị (5y iDFS 91,3% vs 91,9%); phụ nữ TIỀN mãn kinh vẫn hưởng lợi từ hóa trị (+4,9% 5y iDFS)',
      explanation:
        'RxPONDER chứng minh phụ nữ hậu mãn kinh pN1 (1–3 hạch) với RS 0–25 không có lợi ích từ hóa trị bổ trợ (có thể dùng nội tiết đơn), trong khi phụ nữ tiền mãn kinh vẫn tăng +4,9% 5y iDFS (cân nhắc hóa trị hoặc ức chế buồng trứng OFS + AI).',
    },
    {
      id: 'bc-c16',
      type: 'mcq',
      category: 'Sinh thiết Chuẩn 2025 & Needle Track Seeding',
      prompt:
        'Về kỹ thuật sinh thiết và nỗi lo "gieo rắc tế bào u dọc đường kim" (Needle Track Seeding — Diaz 352 ca & Thurfjell), bằng chứng nào sau đây là CHÍNH XÁC?',
      options: [
        'VAB ưu tiên dưới siêu âm cho tổn thương <5 mm; tỷ lệ tế bào u dọc đường kim GIẢM từ 42% (<15 ngày) xuống 15% (>28 ngày) và tái phát lâm sàng đường kim cực hiếm (<0,1–0,4% khi có xạ trị)',
        'Chờ mổ càng lâu sau sinh thiết kim (>28 ngày) thì tế bào u dọc đường kim càng nhân lên tăng gấp 3 lần',
        'Sinh thiết lõi kim CNB làm tăng mạnh di căn xa và giảm sống còn toàn bộ nên nên mổ mở ngay không sinh thiết',
        'FNA kim nhỏ phân biệt chính xác tuyệt đối giữa DCIS và ung thư xâm nhập nên thay thế hoàn toàn CNB/VAB',
      ],
      correctOption:
        'VAB ưu tiên dưới siêu âm cho tổn thương <5 mm; tỷ lệ tế bào u dọc đường kim GIẢM từ 42% (<15 ngày) xuống 15% (>28 ngày) và tái phát lâm sàng đường kim cực hiếm (<0,1–0,4% khi có xạ trị)',
      explanation:
        'Diaz (352 ca) chứng minh tế bào dịch chuyển dọc đường kim tự chết dần theo thời gian (42% ở <15 ngày → 31% ở 15–28 ngày → 15% ở >28 ngày, p=0,005), VAB ít seeding hơn súng 14G (23% vs 37%), và tái phát lâm sàng gần như bằng 0 (<0,1–0,4%) khi có xạ trị bổ trợ. VAB được đồng thuận 100% ưu tiên cho u <5 mm & vi vôi hóa.',
    },
    {
      id: 'bc-c17',
      type: 'fill_blank',
      category: 'Phân giai đoạn AJCC 8th — Quy tắc Làm tròn pT',
      prompt:
        'Theo quy tắc làm tròn bắt buộc của AJCC Ấn bản 8, một ổ ung thư biểu mô xâm nhập đo được kích thước vi thể 1,4 mm (trong khoảng >1,0 đến 1,9 mm) PHẢI được làm tròn lên ______ mm để xếp pT1a (KHÔNG xếp vào vi xâm nhập pT1mi).',
      inputMode: 'numeric',
      expectedNumber: 2,
      tolerance: 0,
      displayAnswer: '2',
      unit: 'mm',
      placeholder: 'Nhập số mm...',
      explanation:
        'AJCC 8th quy định chỉ ổ xâm nhập ≤1,0 mm mới xếp pT1mi; mọi kích thước >1,0 đến 1,9 mm BẮT BUỘC làm tròn lên 2 mm để xếp pT1a (>1–5 mm) nhằm tránh xếp nhầm vào nhóm vi xâm nhập.',
    },
    {
      id: 'bc-c18',
      type: 'true_false',
      category: 'Phân giai đoạn AJCC 8th — Classic LCIS',
      prompt:
        'Trong bảng phân loại TNM AJCC Ấn bản 8, ung thư biểu mô tiểu thùy tại chỗ thể cổ điển (Classic LCIS) vẫn được xếp vào nhóm pTis(LCIS) – Giai đoạn 0 tương tự DCIS.',
      correctAnswer: false,
      explanation:
        'SAI. Classic LCIS đã bị LOẠI BỎ HOÀN TOÀN khỏi bảng phân loại TNM AJCC Ấn bản 8 và được xem là một tổn thương nguy cơ cao lành tính (RR 8–10x ở cả 2 vú), không xếp Giai đoạn 0. (Riêng Pleomorphic/Florid LCIS được xử trí cắt rộng ≥2 mm tương tự DCIS).',
    },
    {
      id: 'bc-c19',
      type: 'fill_blank',
      category: 'Phân giai đoạn Tiên lượng AJCC 8th — Đa gen',
      prompt:
        'Trong hệ thống Pathologic Prognostic Stage của AJCC Ấn bản 8, bệnh nhân pT1–T2 pN0 M0 có ER(+) và HER2(−) kèm chỉ số Oncotype DX Recurrence Score (RS) nhỏ hơn ______ (bất kể độ mô học Grade) được hạ bậc xuống Giai đoạn Tiên lượng IA.',
      inputMode: 'numeric',
      expectedNumber: 11,
      tolerance: 0,
      displayAnswer: '11',
      unit: 'điểm RS',
      placeholder: 'Nhập ngưỡng RS...',
      explanation:
        'Quy tắc hạ bậc đa gen AJCC 8th: pT1–T2 pN0 M0, ER(+), HER2(−) có Oncotype DX RS < 11 (bất kể Grade 1, 2 hay 3) đều được xếp Pathologic Prognostic Stage IA.',
    },
    {
      id: 'bc-c20',
      type: 'true_false',
      category: 'Đánh giá Đáp ứng Tân bổ trợ (pCR Chuẩn)',
      prompt:
        'Sau hóa trị tân bổ trợ, bệnh nhân có giải phẫu bệnh không còn u xâm nhập tại vú nhưng còn tế bào u đơn độc (ITC ≤0,2 mm) trong hạch nách — ypT0 ypN0(i+) — vẫn được tính là đạt đáp ứng hoàn toàn về mô bệnh học (pCR).',
      correctAnswer: false,
      explanation:
        'SAI. Tiêu chuẩn pCR nghiêm ngặt là ypT0/Tis ypN0: cho phép còn DCIS tại vú (ypTis) nhưng BẮT BUỘC sạch hoàn toàn hạch nách kể cả tế bào u đơn độc ITC — còn ypN0(i+) hoặc tế bào u trong mạch bạch huyết (LVI) đều KHÔNG đạt pCR!',
    },
    {
      id: 'bc-c21',
      type: 'true_false',
      category: 'Bilan Tầm soát Di căn xa (NCCN v2.2026)',
      prompt:
        'Đối với bệnh nhân ung thư vú Giai đoạn sớm I–II mới chẩn đoán KHÔNG có triệu chứng lâm sàng và xét nghiệm men gan/ALP bình thường, NCCN v2.2026 khuyến cáo chụp CT ngực–bụng, xạ hình xương hoặc FDG-PET/CT thường quy trước mổ.',
      correctAnswer: false,
      explanation:
        'SAI. Ở Giai đoạn I–II không triệu chứng, tỷ lệ phát hiện di căn thật chỉ <1–2% trong khi tỷ lệ dương tính giả rất cao gây lo âu và trì hoãn phẫu thuật. Bilan hình ảnh toàn thân chỉ định khi cT3–4, cN2–3, IBC (T4d), nghi ngờ lâm sàng hoặc bất thường sinh hóa.',
    },
    {
      id: 'bc-c22',
      type: 'mcq',
      category: 'Theo dõi ctDNA Động — SERENA-6 (ASCO 2025)',
      prompt:
        'Thử nghiệm đột phá SERENA-6 (ASCO 2025) ở bệnh nhân HR+/HER2− mBC đang dùng bước 1 AI + CDK4/6i đã chứng minh chiến lược lâm sàng mới nào?',
      options: [
        'Theo dõi ctDNA định kỳ phát hiện sớm đột biến ESR1 trước khi tiến triển trên phim CT → chuyển sớm sang Camizestrant + CDK4/6i kéo dài mPFS 16,0 vs 9,2 tháng (HR 0,44)',
        'Ngừng toàn bộ CDK4/6i ngay khi ctDNA âm tính sau 3 tháng',
        'Chuyển thẳng sang hóa trị đa tác nhân khi phát hiện ESR1 trên ctDNA',
        'Chứng minh xét nghiệm ctDNA ESR1 không có giá trị tiên đoán trong ung thư vú HR+',
      ],
      correctOption:
        'Theo dõi ctDNA định kỳ phát hiện sớm đột biến ESR1 trước khi tiến triển trên phim CT → chuyển sớm sang Camizestrant + CDK4/6i kéo dài mPFS 16,0 vs 9,2 tháng (HR 0,44)',
      explanation:
        'SERENA-6 mở ra kỷ nguyên "molecular progression": khi ctDNA phát hiện đột biến ESR1 mới nổi lúc phim hình ảnh chưa tiến triển, chuyển sớm từ AI sang uống SERD thế hệ mới Camizestrant (giữ nguyên CDK4/6i) kéo dài mPFS 16,0 vs 9,2 tháng (HR 0,44).',
    },

    // === PHẦN 4: ĐIỀU TRỊ TẠI CHỖ (PT, HẠCH, XẠ TRỊ) & TOÀN THÂN GĐ SỚM + DI CĂN (bc-c23..bc-c39) ===
    {
      id: 'bc-c23',
      type: 'fill_blank',
      category: 'Phẫu thuật Bảo tồn — Tiêu chuẩn Diện cắt DCIS',
      prompt:
        'Trong phẫu thuật bảo tồn vú (BCS) điều trị ung thư biểu mô ống tại chỗ (DCIS) kèm xạ trị toàn vú, khoảng cách bờ diện cắt mô bệnh học tối ưu được khuyến cáo là tối thiểu ______ mm (trong khi ung thư xâm nhập chỉ cần "No ink on tumor").',
      inputMode: 'numeric',
      expectedNumber: 2,
      tolerance: 0,
      displayAnswer: '2',
      unit: 'mm',
      placeholder: 'Nhập số mm...',
      explanation:
        'Diện cắt chuẩn cho ung thư xâm nhập khi BCS+RT là "No ink on tumor" (không tế bào u dính mực), còn đối với DCIS (và Pleomorphic/Florid LCIS) là tối thiểu ≥ 2 mm (để xạ APBI theo ASTRO 2024 yêu cầu DCIS ≥ 3 mm).',
    },
    {
      id: 'bc-c24',
      type: 'mcq',
      category: 'Xuống thang Hạch nách — SOUND & INSEMA (NEJM 2025)',
      prompt:
        'Dựa trên kết quả SOUND (2023) và INSEMA (NEJM 2025), NCCN v2.2026 cho phép BỎ HOÀN TOÀN sinh thiết hạch gác (SLNB) ở nhóm bệnh nhân nào sau đây?',
      options: [
        'Phụ nữ hậu mãn kinh >50 tuổi, cT1 (≤2 cm), siêu âm nách âm tính, HR+/HER2−, Grade 1–2, phẫu thuật bảo tồn + xạ trị + nội tiết (khi kết quả hạch không đổi chỉ định toàn thân)',
        'Bệnh nhân TNBC giai đoạn cT2N0 kích thước 3,5 cm sau hóa trị tân bổ trợ',
        'Bệnh nhân ung thư vú dạng viêm (T4d) đáp ứng hoàn toàn trên lâm sàng',
        'Mọi bệnh nhân HER2(+) cT2N1 không phân biệt tuổi',
      ],
      correctOption:
        'Phụ nữ hậu mãn kinh >50 tuổi, cT1 (≤2 cm), siêu âm nách âm tính, HR+/HER2−, Grade 1–2, phẫu thuật bảo tồn + xạ trị + nội tiết (khi kết quả hạch không đổi chỉ định toàn thân)',
      explanation:
        'SOUND (5y DDFS 98,0% vs 97,7%, tái phát nách 0,4%) và INSEMA (5y iDFS 91,9% vs 91,7%, HR 0,91) chứng minh miễn hoàn toàn SLNB an toàn ở nhóm hậu mãn kinh >50t, cT1N0 (US nách âm), HR+/HER2−, G1–2 làm BCS+WBI+ET, giúp giảm hẳn phù tay và đau khớp vai.',
    },
    {
      id: 'bc-c25',
      type: 'mcq',
      category: 'Quản lý Hạch nách sau NAC — TAD (Z1071 / Caudle)',
      prompt:
        'Bệnh nhân cN1 (đã sinh thiết hạch nách dương tính) chuyển thành ycN0 sau hóa trị tân bổ trợ. Để giảm tỷ lệ âm tính giả (FNR) từ 12,6–21% (SLNB đơn thuần) xuống chỉ còn 1,4%–2,0%, kỹ thuật chuẩn cần thực hiện là gì?',
      options: [
        'TAD (Targeted Axillary Dissection): Gắn clip đánh dấu hạch (+) trước NAC + SLNB chất đánh dấu kép + lấy trọn hạch gắn clip + tối thiểu ≥ 3 hạch',
        'Chỉ làm SLNB bằng 1 loại thuốc nhuộm xanh duy nhất và lấy đúng 1 hạch gác',
        'Bỏ hoàn toàn mọi phẫu thuật hạch nách chỉ cần siêu âm kiểm tra',
        'Bắt buộc vét toàn bộ hạch nách Chặng I–III (ALND) cho 100% ca dù đạt ycN0',
      ],
      correctOption:
        'TAD (Targeted Axillary Dissection): Gắn clip đánh dấu hạch (+) trước NAC + SLNB chất đánh dấu kép + lấy trọn hạch gắn clip + tối thiểu ≥ 3 hạch',
      explanation:
        'Ở 23% trường hợp, hạch gắn clip ban đầu KHÔNG trùng với hạch gác SLN sau NAC. Kết hợp SLNB chất đánh dấu kép + lấy chính xác hạch gắn clip (TAD) với ≥3 hạch kéo FNR xuống chỉ còn 1,4%–2,0%, giúp tránh nạo vét hạch nách oan khi đạt ypN0.',
    },
    {
      id: 'bc-c26',
      type: 'mcq',
      category: 'Xạ trị Nách thay ALND — AMAROS & SENOMAC (2024)',
      prompt:
        'Ở bệnh nhân cT1–3 cN0 có 1–2 hạch gác đại di căn (gồm cả bệnh nhân đoạn nhũ hoặc phá vỏ nhẹ trong SENOMAC 2024), lợi ích lâm sàng lớn nhất của việc chọn xạ trị hạch nách (ART) thay cho vét hạch nách (ALND) theo EORTC AMAROS là gì?',
      options: [
        'Kiểm soát nách 10 năm tương đương (tái phát nách 1,82% vs 0,93%) nhưng GIẢM PHÙ BẠCH HUYẾT CHI TRÊN GẦN MỘT NỬA (11,9% vs 24,5%)',
        'Giúp miễn hoàn toàn mọi liệu pháp nội tiết và hóa trị bổ trợ',
        'Tăng sống còn toàn bộ thêm 25% so với vét hạch nách',
        'Chỉ áp dụng cho bệnh nhân có ≥ 10 hạch dương tính (pN3a)',
      ],
      correctOption:
        'Kiểm soát nách 10 năm tương đương (tái phát nách 1,82% vs 0,93%) nhưng GIẢM PHÙ BẠCH HUYẾT CHI TRÊN GẦN MỘT NỬA (11,9% vs 24,5%)',
      explanation:
        'AMAROS 10 năm chứng minh xạ trị hạch nách đạt tỷ lệ kiểm soát tại vùng tương đương ALND trong khi giảm gần một nửa nguy cơ phù bạch huyết (11,9% vs 24,5%), và SENOMAC (NEJM 2024) xác nhận an toàn cho cả nhóm đoạn nhũ và phá vỏ nhẹ.',
    },
    {
      id: 'bc-c27',
      type: 'fill_blank',
      category: 'Xạ trị Siêu Giảm Phân Liều — FAST-Forward',
      prompt:
        'Trong phác đồ xạ trị toàn vú siêu ngắn FAST-Forward hoàn tất trong 1 tuần (5 phân liều, không xạ hạch vùng), mức tổng liều chuẩn duy nhất được phê duyệt là ______ Gy (vì nhánh 27 Gy gây xơ cứng vú cao hơn đáng kể).',
      inputMode: 'numeric',
      expectedNumber: 26,
      tolerance: 0,
      displayAnswer: '26',
      unit: 'Gy',
      placeholder: 'Nhập tổng liều Gy...',
      explanation:
        'FAST-Forward (Lancet 2020 & cập nhật 10 năm ESTRO 2025) xác lập 26 Gy / 5 phân liều (5,2 Gy/fx) là chuẩn không thua kém 40 Gy/15 fx (5y IBTR 1,4% vs 2,1%) và loại bỏ nhánh 27 Gy do độc tính mô bình thường/xơ cứng vú cao hơn.',
    },
    {
      id: 'bc-c28',
      type: 'fill_blank',
      category: 'Xạ trị Bán phần Vú — APBI Florence (ASTRO 2024)',
      prompt:
        'Phác đồ xạ trị bán phần vú (APBI) kiểu Florence sử dụng kỹ thuật IMRT/VMAT trong 5 phân liều cách nhật (trong 2 tuần) áp dụng mức tổng liều chuẩn là ______ Gy.',
      inputMode: 'numeric',
      expectedNumber: 30,
      tolerance: 0,
      displayAnswer: '30',
      unit: 'Gy',
      placeholder: 'Nhập tổng liều Gy...',
      explanation:
        'Phác đồ Florence APBI dùng 30 Gy / 5 fx cách nhật (6 Gy/fx) đạt 10y IBTR 3,7% vs 2,5% (p=0,40) với thẩm mỹ vượt trội. ASTRO 2024 mở rộng chỉ định APBI cho tuổi ≥40, pT1–2 ≤3 cm (hoặc DCIS G1–2 ≤2,5 cm cắt ≥3 mm), ER+, pN0, LVI−, không BRCA.',
    },
    {
      id: 'bc-c29',
      type: 'mcq',
      category: 'Xuống thang Xạ trị Hậu NAC — NSABP B-51 (NEJM 2025)',
      prompt:
        'Thử nghiệm NSABP B-51 / RTOG 1304 (NEJM 2025) cho phép bỏ xạ trị hạch vùng (RNI) và thành ngực (PMRT) khi cT1–3 cN1 chuyển ypN0 sau NAC. Tuy nhiên, phân nhóm bệnh nhân nào sau đây vẫn BẮT BUỘC GIỮ PMRT + RNI dù đạt ypN0?',
      options: [
        'Bệnh nhân có hạch ban đầu cN2–cN3 (hoặc T4/IBC) trước hóa trị tân bổ trợ',
        'Bệnh nhân cT1 cN1 đạt ypT0 ypN0 sau phẫu thuật bảo tồn',
        'Bệnh nhân cT2 cN1 đạt ypTis ypN0 sau đoạn nhũ',
        'Bệnh nhân trên 70 tuổi cT1N0 ER+ nguy cơ thấp',
      ],
      correctOption:
        'Bệnh nhân có hạch ban đầu cN2–cN3 (hoặc T4/IBC) trước hóa trị tân bổ trợ',
      explanation:
        'NSABP B-51 (N=1.641; 5y IBCRFI 91,8% vs 92,7%, HR 0,88, p=0,51) CHỈ tuyển cT1–3 cN1 chuyển ypN0. Mọi bệnh nhân cN2–3 hoặc T4/IBC ban đầu vẫn BẮT BUỘC giữ PMRT + RNI dù đạt pCR!',
    },
    {
      id: 'bc-c30',
      type: 'mcq',
      category: 'CDK4/6i Bổ trợ — monarchE vs NATALEE',
      prompt:
        'So sánh tiêu chuẩn chỉ định giữa Abemaciclib 2 năm (monarchE) và Ribociclib 400 mg × 3 năm (NATALEE) trong ung thư vú sớm HR+/HER2−, lợi thế bao phủ mở rộng nổi bật của NATALEE là gì?',
      options: [
        'Bao phủ cả nhóm HẠCH ÂM (pN0) nguy cơ cao: Stage IIA T2N0 (Grade 3 hoặc Grade 2 kèm Ki-67 ≥20%/nguy cơ đa gen cao) và Stage IIB T3N0',
        'Chỉ giới hạn cho bệnh nhân có ≥ 4 hạch nách dương tính',
        'Dùng đơn độc mà không cần phối hợp liệu pháp nội tiết AI',
        'Áp dụng cho cả ung thư vú Bộ ba âm tính (TNBC) giai đoạn I',
      ],
      correctOption:
        'Bao phủ cả nhóm HẠCH ÂM (pN0) nguy cơ cao: Stage IIA T2N0 (Grade 3 hoặc Grade 2 kèm Ki-67 ≥20%/nguy cơ đa gen cao) và Stage IIB T3N0',
      explanation:
        'monarchE yêu cầu tối thiểu ≥1 hạch nách dương tính (≥4 hạch hoặc 1–3 hạch kèm T≥5 cm/G3/Ki-67 ≥20%; 7y iDFS Δ +6,5% & đạt OS HR 0,842). NATALEE (Ribociclib 400 mg × 3 năm + AI, 5y iDFS HR 0,716, OS HR 0,800) mở rộng sang cả N0 nguy cơ cao (T2N0 G3 hoặc G2 + Ki-67 ≥20%/gen cao; T3N0).',
    },
    {
      id: 'bc-c31',
      type: 'true_false',
      category: 'An toàn Bổ trợ — Olaparib (OlympiA) & CDK4/6i',
      prompt:
        'Ở bệnh nhân ung thư vú sớm HR+/HER2− mang đột biến gBRCA1/2(+) có ≥4 hạch dương tính (đủ tiêu chuẩn cả OlympiA lẫn monarchE/NATALEE), khuyến cáo phối hợp uống ĐỒNG THỜI Olaparib và CDK4/6i để tối đa hóa hiệu quả.',
      correctAnswer: false,
      explanation:
        'SAI — CẢNH BÁO AN TOÀN ĐỎ! KHÔNG BAO GIỜ phối hợp đồng thời Olaparib và CDK4/6i vì chồng lấp độc tính suy tủy nặng. Khi đủ tiêu chuẩn cả hai ở BN gBRCA1/2(+), ưu tiên cân nhắc Olaparib (chứng minh giảm tử vong mạnh HR 0,68) hoặc thảo luận MDT về trình tự xử trí.',
    },
    {
      id: 'bc-c32',
      type: 'mcq',
      category: 'HER2(+) GĐ Sớm — TRAIN-2 & DESTINY-Breast05 (ESMO 2025)',
      prompt:
        'Trong điều trị ung thư vú sớm HER2(+) có cT ≥ 2 cm hoặc cN+, phác đồ tân bổ trợ không anthracycline và đột phá nâng thang mới (NCCN v2.2026) cho nhóm còn bệnh tồn dư (non-pCR) nguy cơ cao là gì?',
      options: [
        'Tân bổ trợ TCHP × 6 (TRAIN-2: pCR 68%, ít suy tim/bạch cầu cấp); nếu non-pCR nguy cơ cao nâng thang T-DXd × 14 chu kỳ (DESTINY-Breast05 Cat 1 Preferred mới, vượt trội T-DM1 × 14 của KATHERINE)',
        'Mổ trước rồi chỉ dùng Trastuzumab đơn chất trong 3 tháng bất kể kích thước u',
        'Dùng Tamoxifen đơn trị nếu không đạt pCR sau hóa trị tân bổ trợ',
        'Nếu đạt pCR hoàn toàn thì phải truyền T-DXd × 14 chu kỳ thay cho HP',
      ],
      correctOption:
        'Tân bổ trợ TCHP × 6 (TRAIN-2: pCR 68%, ít suy tim/bạch cầu cấp); nếu non-pCR nguy cơ cao nâng thang T-DXd × 14 chu kỳ (DESTINY-Breast05 Cat 1 Preferred mới, vượt trội T-DM1 × 14 của KATHERINE)',
      explanation:
        'TRAIN-2 chứng minh phác đồ không anthracycline (TCHP × 6) đạt pCR 68% ngang nhóm chứa anthracycline nhưng ít suy tim và bạch cầu cấp hơn hẳn. Với bệnh tồn dư non-pCR nguy cơ cao, DESTINY-Breast05 (ESMO 2025) đưa T-DXd × 14 ck lên Category 1 Preferred mới (bên cạnh T-DM1 × 14 ck của KATHERINE).',
    },
    {
      id: 'bc-c33',
      type: 'mcq',
      category: 'TNBC GĐ Sớm II–III — KEYNOTE-522',
      prompt:
        'Theo phác đồ chuẩn vàng KEYNOTE-522 cho TNBC Giai đoạn II–III (cT2 >2 cm hoặc cN+), nguyên tắc sử dụng Pembrolizumab ở giai đoạn bổ trợ sau mổ và vai trò của xét nghiệm PD-L1 là gì?',
      options: [
        'Tiếp tục Pembrolizumab bổ trợ đủ 9 chu kỳ (27 tuần) BẤT KỂ bệnh nhân đạt pCR hay non-pCR, và KHÔNG cần xét nghiệm PD-L1 (5y OS 86,6% vs 81,7%, HR 0,66 độc lập PD-L1)',
        'Chỉ được dùng Pembrolizumab nếu PD-L1 CPS ≥ 10 và ngừng ngay nếu đạt pCR',
        'Bắt buộc đổi sang Capecitabine và cấm dùng Pembrolizumab cho mọi ca đạt pCR',
        'Chỉ dùng 2 chu kỳ Pembrolizumab trước mổ và không dùng sau mổ',
      ],
      correctOption:
        'Tiếp tục Pembrolizumab bổ trợ đủ 9 chu kỳ (27 tuần) BẤT KỂ bệnh nhân đạt pCR hay non-pCR, và KHÔNG cần xét nghiệm PD-L1 (5y OS 86,6% vs 81,7%, HR 0,66 độc lập PD-L1)',
      explanation:
        'KEYNOTE-522 (5y NEJM 2024: pCR 64,8 vs 51,2%, 5y EFS 81,2 vs 72,2%, 5y OS 86,6 vs 81,7%, HR 0,66) mang lại lợi ích độc lập với tình trạng PD-L1; phác đồ tiếp tục Pembro bổ trợ 9 ck (27w) sau mổ bất kể pCR (và cân nhắc Olaparib nếu non-pCR có gBRCA+).',
    },
    {
      id: 'bc-c34',
      type: 'mcq',
      category: 'HR+/HER2− Di căn Bước 1 — INAVO120 (NCCN v2.2026)',
      prompt:
        'Bệnh nhân HR+/HER2− tái phát di căn sớm (trong hoặc ≤12 tháng sau kết thúc liệu pháp nội tiết bổ trợ) có đột biến PIK3CA. Phác đồ bước 1 đột phá Category 1 Preferred mới trong NCCN v2.2026 là gì?',
      options: [
        'Inavolisib + Palbociclib + Fulvestrant (INAVO120: mPFS 15–17,2 vs 7,3 tháng, mOS 34 vs 27 tháng, HR 0,67)',
        'Tamoxifen đơn trị đường uống',
        'Pembrolizumab + Sacituzumab Govitecan',
        'Trastuzumab + Pertuzumab + Docetaxel (CLEOPATRA)',
      ],
      correctOption:
        'Inavolisib + Palbociclib + Fulvestrant (INAVO120: mPFS 15–17,2 vs 7,3 tháng, mOS 34 vs 27 tháng, HR 0,67)',
      explanation:
        'INAVO120 chứng minh bộ ba Inavolisib (ức chế & giáng hóa đặc hiệu PI3Kα đột biến) + Palbociclib + Fulvestrant cải thiện mạnh cả mPFS (HR 0,43) lẫn mOS (34 vs 27 tháng, HR 0,67) ở nhóm HR+/HER2− PIK3CA-mutated kháng nội tiết sớm.',
    },
    {
      id: 'bc-c35',
      type: 'mcq',
      category: 'HER2(+) Di căn Bước 1 — DESTINY-Breast09 & PATINA',
      prompt:
        'Hai cập nhật bước 1 mang tính thay đổi thực hành lâm sàng cho HER2(+) mBC giai đoạn 2025–2026 (DESTINY-Breast09 và PATINA) là gì?',
      options: [
        'DESTINY-Breast09: T-DXd + Pertuzumab bước 1 đạt mPFS 40,7 vs 26,9 tháng (HR ~0,56) · PATINA (HR+/HER2+): thêm duy trì Palbociclib + ET đạt mPFS 44,3 vs 29,1 tháng',
        'DESTINY-Breast09 chứng minh T-DXd thua kém phác đồ THP kinh điển',
        'PATINA chứng minh bổ sung Palbociclib làm giảm PFS ở nhóm triple-positive',
        'Cả hai nghiên cứu chỉ áp dụng cho bệnh nhân HER2-Null',
      ],
      correctOption:
        'DESTINY-Breast09: T-DXd + Pertuzumab bước 1 đạt mPFS 40,7 vs 26,9 tháng (HR ~0,56) · PATINA (HR+/HER2+): thêm duy trì Palbociclib + ET đạt mPFS 44,3 vs 29,1 tháng',
      explanation:
        'DESTINY-Breast09 (ESMO 2025) lập cột mốc bước 1 mới cho HER2+ mBC với T-DXd + Pertuzumab (mPFS 40,7 vs 26,9 tháng). Với bệnh nhân HR+/HER2+ đi theo nhánh THP → duy trì HP, PATINA bổ sung Palbociclib + nội tiết nâng mPFS lên tới 44,3 vs 29,1 tháng (HR 0,74).',
    },
    {
      id: 'bc-c36',
      type: 'mcq',
      category: 'HER2(+) Di căn Não Hoạt động — HER2CLIMB',
      prompt:
        'Ở bệnh nhân HER2(+) mBC tiến triển có DI CĂN NÃO HOẠT ĐỘNG (đang tiến triển/chưa xử trí tại chỗ hoặc tái phát sau xạ), phác đồ toàn thân ưu tiên hàng đầu có bằng chứng cải thiện CNS-OS mạnh nhất là gì?',
      options: [
        'Tucatinib + Trastuzumab + Capecitabine (HER2CLIMB: CNS-OS 21,6 vs 12,5 tháng)',
        'Capivasertib + Fulvestrant (CAPItello-291)',
        'Letrozole đơn trị đường uống',
        'Lapatinib đơn trị không kèm hóa trị',
      ],
      correctOption:
        'Tucatinib + Trastuzumab + Capecitabine (HER2CLIMB: CNS-OS 21,6 vs 12,5 tháng)',
      explanation:
        'Tucatinib là TKI chọn lọc HER2 thấm hàng rào máu não xuất sắc. Thử nghiệm HER2CLIMB (tuyển cả di căn não hoạt động) chứng minh Tucatinib + Trastuzumab + Capecitabine kéo dài CNS-OS 21,6 vs 12,5 tháng (bên cạnh T-DXd cũng có hoạt tính nội sọ cao ở DB-12/DB-03).',
    },
    {
      id: 'bc-c37',
      type: 'mcq',
      category: 'TNBC Di căn Bước 1 — ASCENT-04 & TROPION-Breast02',
      prompt:
        'Theo bước ngoặt NCCN v2.2026 đưa ADC lên Bước 1 điều trị mTNBC, cặp chỉ định chuẩn theo trạng thái PD-L1 CPS là gì?',
      options: [
        'PD-L1 CPS ≥ 10: Sacituzumab Govitecan + Pembrolizumab (ASCENT-04: mPFS 11,2 vs 7,8m) · PD-L1 CPS < 10: Dato-DXd (TROPION-Breast02: mOS 23,7 vs 18,7m) hoặc SG (ASCENT-03)',
        'PD-L1 CPS ≥ 10: Elacestrant đơn trị · PD-L1 CPS < 10: Alpelisib + Fulvestrant',
        'Chỉ dùng ADC từ bước 4 trở đi sau khi thất bại toàn bộ hóa chất cổ điển',
        'PD-L1 CPS < 10 bắt buộc dùng Pembrolizumab đơn trị',
      ],
      correctOption:
        'PD-L1 CPS ≥ 10: Sacituzumab Govitecan + Pembrolizumab (ASCENT-04: mPFS 11,2 vs 7,8m) · PD-L1 CPS < 10: Dato-DXd (TROPION-Breast02: mOS 23,7 vs 18,7m) hoặc SG (ASCENT-03)',
      explanation:
        'NCCN v2.2026 đánh dấu cuộc cách mạng ADC bước 1 cho mTNBC: ASCENT-04 (CPS ≥10) chứng minh SG + Pembrolizumab vượt trội hóa trị + Pembro (mPFS 11,2 vs 7,8m, HR 0,65); còn với CPS <10, TROPION-Breast02 (Dato-DXd: mOS 23,7 vs 18,7m) và ASCENT-03 (SG: mPFS 9,7 vs 6,9m) vượt trội hóa trị chuẩn.',
    },
    {
      id: 'bc-c38',
      type: 'true_false',
      category: 'Oligometastases — NRG-BR002 vs SABR-COMET',
      prompt:
        'Thử nghiệm ngẫu nhiên riêng trên ung thư vú NRG-BR002 (N=125) chứng minh xạ trị định vị thân (SBRT) cho tất cả các ổ di căn ở bệnh nhân de novo oligometastatic làm tăng vượt trội sống còn toàn bộ (OS), do đó khuyến cáo làm SBRT đại trà.',
      correctAnswer: false,
      explanation:
        'SAI. Dù SABR-COMET đa u dương tính, thử nghiệm riêng ung thư vú NRG-BR002 (JCO 2022) HOÀN TOÀN ÂM TÍNH (3y PFS 19,5 vs 32,8 tháng, p=0,36; OS ngang nhau). Do đó KHÔNG làm SBRT đại trà cho de novo oligometastatic UTV; chỉ chọn lọc MDT cho oligoprogression/oligopersistence (nhất là HR+/HER2+). Tương tự, 3 RCT hiện đại (EA2108, Tata Mumbai, JCOG1017) đều âm tính OS với phẫu thuật u nguyên phát de novo GĐ IV.',
    },
    {
      id: 'bc-c39',
      type: 'true_false',
      category: 'Sức khỏe Xương & BINV-17 — Denosumab Rebound',
      prompt:
        'Bệnh nhân ung thư vú sau mãn kinh đang tiêm Denosumab 60 mg mỗi 6 tháng để bảo vệ xương khi dùng thuốc ức chế Aromatase (AI) có thể ngừng đột ngột Denosumab mà không cần thuốc chuyển tiếp vì thuốc giữ hiệu lực chống hủy xương nhiều năm.',
      correctAnswer: false,
      explanation:
        'SAI — CẢNH BÁO AN TOÀN ĐỎ! Ngừng đột ngột Denosumab gây hiện tượng tái hoạt hủy xương bật ngược dẫn đến nguy cơ GÃY LÚN NHIỀU ĐỐT SỐNG (rebound vertebral fractures) nghiêm trọng. Bắt buộc phải có phác đồ chuyển tiếp bằng Bisphosphonate (như Zoledronic acid) khi ngừng Denosumab!',
    },

    // === PHẦN 6 & 7: ĐỘC TÍNH ADC/ILD, HỖ TRỢ, NHÓM ĐẶC BIỆT, BCRL, BINV-17 & VN (bc-c40..bc-c50) ===
    {
      id: 'bc-c40',
      type: 'mcq',
      category: 'An toàn T-DXd — Phác đồ 5S xử trí Viêm phổi kẽ (ILD)',
      prompt:
        'Bệnh nhân đang điều trị T-DXd 5,4 mg/kg chụp HRCT phổi định kỳ phát hiện tổn thương kính mờ mới không có triệu chứng hô hấp (ILD Độ 1). Hành động BẮT BUỘC đầu tiên và quy tắc tái sử dụng theo FDA/NCCN v2.2026 là gì?',
      options: [
        'TẠM NGƯNG T-DXd NGAY (cân nhắc Prednisolone ~0,5 mg/kg/ngày); chỉ tái dùng khi hồi phục hoàn toàn về Độ 0 (≤28 ngày giữ 5,4 mg/kg; >28 ngày giảm xuống 4,4 mg/kg; từ Độ ≥2 NGỪNG VĨNH VIỄN)',
        'Tiếp tục truyền T-DXd đủ liều 5,4 mg/kg vì bệnh nhân chưa có triệu chứng khó thở',
        'Giảm ngay xuống 4,4 mg/kg và truyền tiếp chu kỳ hiện tại không cần chờ phim CT hồi phục',
        'Ngừng vĩnh viễn mọi liệu pháp ung thư vú ngay ở ILD Độ 1 dù hồi phục sau 14 ngày',
      ],
      correctOption:
        'TẠM NGƯNG T-DXd NGAY (cân nhắc Prednisolone ~0,5 mg/kg/ngày); chỉ tái dùng khi hồi phục hoàn toàn về Độ 0 (≤28 ngày giữ 5,4 mg/kg; >28 ngày giảm xuống 4,4 mg/kg; từ Độ ≥2 NGỪNG VĨNH VIỄN)',
      explanation:
        'Khác với nhiều thuốc khác, T-DXd BẮT BUỘC TẠM NGƯNG NGAY TỪ ILD ĐỘ 1 (không triệu chứng trên CT). Chỉ tái dùng khi về hoàn toàn Độ 0: ≤28 ngày giữ 5,4 mg/kg, >28 ngày giảm 4,4 mg/kg (nếu khởi phát sau Ngày 22 và >49 ngày chưa khỏi → ngừng vĩnh viễn!). Từ ILD Độ ≥2 → NGỪNG VĨNH VIỄN + Corticoid ≥1 mg/kg/ngày.',
    },
    {
      id: 'bc-c41',
      type: 'fill_blank',
      category: 'An toàn T-DXd — Tầm soát Chủ động HRCT',
      prompt:
        'Trong quy trình 5S giám sát an toàn viêm phổi kẽ khi điều trị T-DXd, khuyến cáo chụp cắt lớp vi tính ngực độ phân giải cao (HRCT) chủ động tối thiểu mỗi ≤ ______ tuần (rút ngắn còn 6–9 tuần nếu có bệnh phổi nền, suy thận hoặc người châu Á).',
      inputMode: 'numeric',
      expectedNumber: 12,
      tolerance: 0,
      displayAnswer: '12',
      unit: 'tuần',
      placeholder: 'Nhập số tuần...',
      explanation:
        'Giám sát chủ động bằng HRCT ngực mỗi ≤12 tuần (6–9 tuần ở nhóm nguy cơ cao) giúp phát hiện sớm ILD ở Độ 1 khi chưa có triệu chứng để tạm ngưng kịp thời, tránh tiến triển ILD tử vong (~1–2% nếu xử trí muộn). Đừng quên dự phòng chống nôn 3 thuốc từ chu kỳ 1!',
    },
    {
      id: 'bc-c42',
      type: 'mcq',
      category: 'Hồ sơ Độc tính ADC — Dato-DXd vs Sacituzumab Govitecan',
      prompt:
        'So với Sacituzumab Govitecan (nổi bật hạ bạch cầu hạt nặng, tiêu chảy, UGT1A1 *28/*28), cặp độc tính đặc trưng và biện pháp dự phòng BẮT BUỘC của Datopotamab deruxtecan (Dato-DXd) là gì?',
      options: [
        'Viêm niêm mạc miệng (Stomatitis) & độc tính bề mặt nhãn cầu/khô mắt → BẮT BUỘC nước súc miệng chứa Dexamethasone dự phòng + nhỏ nước mắt nhân tạo không chất bảo quản',
        'Suy tim cấp giảm LVEF >40% → Bắt buộc truyền Dexrazoxane trước mỗi liều',
        'Tăng đường huyết nặng độ 4 → Bắt buộc uống Metformin dự phòng từ ngày 1',
        'Hạ canxi máu nặng → Bắt buộc truyền Canxi clorua hàng ngày',
      ],
      correctOption:
        'Viêm niêm mạc miệng (Stomatitis) & độc tính bề mặt nhãn cầu/khô mắt → BẮT BUỘC nước súc miệng chứa Dexamethasone dự phòng + nhỏ nước mắt nhân tạo không chất bảo quản',
      explanation:
        'Dato-DXd (DAR 4:1) ít gây hạ bạch cầu hạt nặng và tiêu chảy hơn SG, nhưng nổi bật với viêm niêm mạc miệng (bắt buộc súc miệng Dexamethasone dự phòng) và khô mắt/tổn thương bề mặt giác mạc (nhỏ nước mắt nhân tạo không chất bảo quản và khám mắt định kỳ).',
    },
    {
      id: 'bc-c43',
      type: 'mcq',
      category: 'Chăm sóc Hỗ trợ — OASIS-4 & Tương tác Tamoxifen',
      prompt:
        'Để kiểm soát cơn bốc hỏa nặng ở phụ nữ đang dùng liệu pháp nội tiết (đặc biệt Tamoxifen), phát biểu nào sau đây là CHÍNH XÁC?',
      options: [
        'Elinzanetant (OASIS-4, đối vận kép NK1,3R không hormone) giảm >70% cơn bốc hỏa; có thể dùng Venlafaxine/Gabapentin và TRÁNH Paroxetine/Fluoxetine khi đang uống Tamoxifen',
        'Ưu tiên phối hợp Paroxetine hoặc Fluoxetine liều cao cùng Tamoxifen để tăng chuyển hóa Endoxifen',
        'Dùng liệu pháp hormone mãn kinh toàn thân (Estrogen + Progestin) là lựa chọn đầu tay',
        'Bắt buộc ngừng hẳn Tamoxifen vì không có thuốc không hormone nào cải thiện cơn bốc hỏa',
      ],
      correctOption:
        'Elinzanetant (OASIS-4, đối vận kép NK1,3R không hormone) giảm >70% cơn bốc hỏa; có thể dùng Venlafaxine/Gabapentin và TRÁNH Paroxetine/Fluoxetine khi đang uống Tamoxifen',
      explanation:
        'Paroxetine và Fluoxetine là chất ức chế mạnh CYP2D6 làm giảm chuyển hóa Tamoxifen thành chất hoạt tính Endoxifen → phải tránh khi đang uống Tamoxifen (ưu tiên Venlafaxine, Gabapentin, Oxybutynin, CBT hoặc thuốc mới không hormone Elinzanetant theo OASIS-4). Tránh MHT toàn thân ở người có tiền sử UTV.',
    },
    {
      id: 'bc-c44',
      type: 'true_false',
      category: 'Nhóm Đặc biệt — Ung thư vú ở Nam giới (BINV-J)',
      prompt:
        'Vì nam giới không có buồng trứng, bệnh nhân nam mắc ung thư vú ER(+) có thể điều trị nội tiết bổ trợ bằng thuốc ức chế Aromatase (AI) đơn trị mà không cần phối hợp đồng vận GnRH.',
      correctAnswer: false,
      explanation:
        'SAI — CẢNH BÁO AN TOÀN ĐỎ! Ở nam giới, ~20% estrogen sinh ra trực tiếp từ tinh hoàn (không qua aromatase) và AI đơn trị gây tăng phản hồi ngược LH/FSH làm tăng testosterone → CẤM TUYỆT ĐỐI AI đơn trị ở nam giới! Chuẩn vàng nội tiết ở nam là Tamoxifen 5–10 năm; nếu phải dùng AI bắt buộc phối hợp đồng vận GnRH. Đừng quên xét nghiệm di truyền BRCA2 cho mọi nam giới mắc UTV.',
    },
    {
      id: 'bc-c45',
      type: 'mcq',
      category: 'Nhóm Đặc biệt — Ung thư vú Thai kỳ (PABC) & POSITIVE',
      prompt:
        'Nguyên tắc an toàn trong xử trí ung thư vú ở phụ nữ mang thai (PABC) và kết quả thử nghiệm POSITIVE (NEJM 2023) nào sau đây là ĐÚNG?',
      options: [
        'Hóa trị (AC/EC, Paclitaxel) chỉ an toàn từ tuần 13–35 (CẤM quý 1, CẤM sau tuần 35, CẤM xạ trị/ET/kháng HER2/Gadolinium/thuốc nhuộm xanh); POSITIVE cho phép tạm ngưng ET sau 18–30 tháng để mang thai ≤2 năm rồi uống tiếp đủ phác đồ',
        'Có thể truyền Trastuzumab và uống Tamoxifen an toàn trong tam cá nguyệt thứ II và III',
        'Sinh thiết hạch gác (SLNB) ở thai phụ ưu tiên tiêm thuốc nhuộm xanh Isosulfan thay vì đồng vị Tc-99m',
        'Chụp MRI tiêm Gadolinium là xét nghiệm chẩn đoán hình ảnh đầu tay an toàn nhất cho thai nhi',
      ],
      correctOption:
        'Hóa trị (AC/EC, Paclitaxel) chỉ an toàn từ tuần 13–35 (CẤM quý 1, CẤM sau tuần 35, CẤM xạ trị/ET/kháng HER2/Gadolinium/thuốc nhuộm xanh); POSITIVE cho phép tạm ngưng ET sau 18–30 tháng để mang thai ≤2 năm rồi uống tiếp đủ phác đồ',
      explanation:
        'Trong thai kỳ: CẤM tuyệt đối hóa trị quý 1 (≤12w — dị tật 15–20%), hóa trị sau tuần 35, xạ trị, nội tiết, mọi kháng HER2 (gây thiểu/vô ối & tử vong thai!), Gadolinium và thuốc nhuộm xanh (SLNB chỉ dùng Tc-99m liều thấp). Washout trước thụ thai: Tamoxifen ≥2–3 tháng, Trastuzumab/Pertuzumab ≥6–7 tháng. POSITIVE xác nhận tạm ngưng ET sau 18–30m để sinh con ≤2 năm không làm tăng tái phát ngắn hạn.',
    },
    {
      id: 'bc-c46',
      type: 'fill_blank',
      category: 'Thể Hiếm gặp — U Diệp thể (Phyllodes — PHYLL-1)',
      prompt:
        'Nguyên tắc phẫu thuật then chốt nhất quyết định kiểm soát tái phát tại chỗ của U Diệp thể (Phyllodes) ranh giới/ác tính là cắt rộng đạt diện cắt âm tính tối thiểu ______ cm (KHÔNG làm SLNB/ALND thường quy và KHÔNG điều trị nội tiết).',
      inputMode: 'numeric',
      expectedNumber: 1,
      tolerance: 0,
      displayAnswer: '1',
      unit: 'cm',
      placeholder: 'Nhập số cm...',
      explanation:
        'U Diệp thể xuất phát từ mô đệm sợi–biểu mô nên KHÔNG đáp ứng nội tiết và di căn hạch cực hiếm (<1–2% → không SLNB/ALND). Chìa khóa sống còn là phẫu thuật cắt rộng đạt diện cắt âm tính ≥ 1 cm (± xạ trị 50 Gy nếu ác tính/ranh giới gần biên hoặc tái phát).',
    },
    {
      id: 'bc-c47',
      type: 'mcq',
      category: 'Thể Hiếm gặp — Ung thư vú Dạng Viêm (IBC — T4d)',
      prompt:
        'Chẩn đoán và chiến lược điều trị chuẩn bắt buộc đối với Ung thư vú Dạng Viêm (IBC — T4d) không di căn xa là gì?',
      options: [
        'Chẩn đoán LÂM SÀNG (hồng ban + phù da cam ≥1/3 vú, <6 tháng) → Phác đồ tam mô thức: (1) NAC trước → (2) MRM + ALND chặng I–II (CẤM BCS, CẤM SLNB, CẤM tái tạo tức thì) → (3) PMRT + RNI kèm bolus da',
        'Phẫu thuật bảo tồn vú (BCS) + sinh thiết hạch gác (SLNB) ngay từ đầu trước hóa trị',
        'Đoạn nhũ bảo tồn núm vú (NSM) + đặt túi độn tức thì 1 thì ngay sau chẩn đoán',
        'Chẩn đoán bắt buộc dựa vào sinh thiết da thấy tế bào u trong mạch bạch huyết mới được xếp T4d dù lâm sàng đã đỏ phù toàn bộ vú',
      ],
      correctOption:
        'Chẩn đoán LÂM SÀNG (hồng ban + phù da cam ≥1/3 vú, <6 tháng) → Phác đồ tam mô thức: (1) NAC trước → (2) MRM + ALND chặng I–II (CẤM BCS, CẤM SLNB, CẤM tái tạo tức thì) → (3) PMRT + RNI kèm bolus da',
      explanation:
        'IBC (T4d) là chẩn đoán LÂM SÀNG (phù da cam + đỏ nóng ≥1/3 vú trong <6 tháng) và bắt buộc tuân thủ tam mô thức nghiêm ngặt: NAC → MRM + ALND (CẤM BCS, CẤM SLNB và CẤM tái tạo tức thì để tránh trì hoãn xạ trị và bỏ sót tế bào u ở da) → PMRT + RNI kèm bolus da.',
    },
    {
      id: 'bc-c48',
      type: 'fill_blank',
      category: 'Phù Bạch huyết Chi trên (BCRL — Rockson)',
      prompt:
        'Tiêu chuẩn chẩn đoán lâm sàng sớm Phù bạch huyết chi trên liên quan điều trị ung thư vú (BCRL) là chênh lệch chu vi chi giữa hai tay tối thiểu ______ cm (tại mốc ±10 cm quanh mỏm khuỷu) hoặc chênh lệch thể tích ≥ 10% (>200 mL).',
      inputMode: 'numeric',
      expectedNumber: 2,
      tolerance: 0,
      displayAnswer: '2',
      unit: 'cm',
      placeholder: 'Nhập số cm...',
      explanation:
        'Chẩn đoán BCRL Độ 1 (hồi phục được, ấn lõm) dựa vào lệch chu vi ≥ 2 cm tại mốc ±10 cm quanh mỏm khuỷu hoặc lệch thể tích ≥ 10% (>200 mL); Độ 0 tiềm ẩn phát hiện sớm qua Bioimpedance (L-Dex) hoặc ICG lymphangiography.',
    },
    {
      id: 'bc-c49',
      type: 'mcq',
      category: 'Phẫu thuật Phù Bạch huyết (Kung 2017 — Brorson)',
      prompt:
        'Trong điều trị phẫu thuật phù bạch huyết chi trên (BCRL) giai đoạn 2 muộn/độ 3 đã tăng sinh mô mỡ–xơ hóa, phương pháp hút mỡ giảm thể tích của Brorson giúp giảm ~100% thể tích dư bền vững >5 năm nhưng đòi hỏi điều kiện tuân thủ BẮT BUỘC nào?',
      options: [
        'Bệnh nhân BẮT BUỘC đeo vớ/ống tay ép áp lực liên tục 24/24 giờ suốt đời',
        'Bệnh nhân hoàn toàn không bao giờ cần đeo vớ ép lại sau mổ',
        'Bắt buộc truyền hóa chất bổ trợ sau hút mỡ',
        'Chỉ cần tập vật lý trị liệu 1 tuần rồi ngưng hoàn toàn mọi biện pháp nén ép',
      ],
      correctOption:
        'Bệnh nhân BẮT BUỘC đeo vớ/ống tay ép áp lực liên tục 24/24 giờ suốt đời',
      explanation:
        'Theo phân tầng phẫu thuật Kung 2017: LVA siêu vi phẫu tối ưu Độ 1–2 sớm (còn dịch tự do); VLNT ghép vạt hạch tự do (bắt buộc Reverse Lymphatic Mapping) cho Độ 2; còn Hút mỡ giảm thể tích của Brorson (Độ 2 muộn/3 nhiều mô mỡ xơ) đòi hỏi cam kết đeo vớ ép 24/24 giờ suốt đời để ngăn tái tích dịch.',
    },
    {
      id: 'bc-c50',
      type: 'true_false',
      category: 'Theo dõi Sau điều trị (NCCN BINV-17 & Choosing Wisely)',
      prompt:
        'Ở phụ nữ đang uống Tamoxifen bổ trợ KHÔNG có triệu chứng xuất huyết âm đạo bất thường, NCCN BINV-17 khuyến cáo siêu âm đầu dò âm đạo đo bề dày nội mạc tử cung định kỳ mỗi 6 tháng để tầm soát sớm ung thư nội mạc tử cung.',
      correctAnswer: false,
      explanation:
        'SAI. NCCN BINV-17 khuyến cáo KHÔNG siêu âm đầu dò đo bề dày nội mạc tử cung thường quy ở người dùng Tamoxifen KHÔNG triệu chứng vì Tamoxifen gây phì đại mô đệm dưới nội mạc lành tính dẫn đến dương giả và nạo sinh thiết oan. Chỉ cần khám phụ khoa định kỳ và dặn bệnh nhân báo ngay để sinh thiết kịp thời nếu có xuất huyết âm đạo bất thường! (Tương tự, KHÔNG chụp CT/PET/xạ hình xương hay đo CA 15-3/CEA thường quy ở GĐ I–III không triệu chứng).',
    },
  ],

  generators: [
    // Dynamic Generator 1: AJCC 8th TNM, 1.1–1.9 mm Rounding Rule, Oncotype RS <11 & Workup
    (rng, seedTag) => {
      const scenarios: Array<{ input: BreastAjcc8Input; desc: string }> = [
        {
          input: {
            tMode: 'invasive_mm',
            invasiveSizeMm: 1.4,
            n: 'pN0',
            hasDistantMetastasis: false,
            grade: 2,
            erPositive: true,
            prPositive: true,
            her2Positive: false,
            oncotypeRs: null,
          },
          desc: 'ổ xâm nhập đo được 1,4 mm (không có ổ khác), hạch pN0, M0',
        },
        {
          input: {
            tMode: 'invasive_mm',
            invasiveSizeMm: 16,
            n: 'pN1mi',
            hasDistantMetastasis: false,
            grade: 2,
            erPositive: true,
            prPositive: true,
            her2Positive: false,
            oncotypeRs: null,
          },
          desc: 'u xâm nhập 16 mm (pT1c), có 1 hạch vi di căn 1,2 mm (pN1mi), M0',
        },
        {
          input: {
            tMode: 'invasive_mm',
            invasiveSizeMm: 32,
            n: 'pN1a',
            hasDistantMetastasis: false,
            grade: 2,
            erPositive: true,
            prPositive: true,
            her2Positive: false,
            oncotypeRs: null,
          },
          desc: 'u xâm nhập 32 mm (pT2), 2 hạch nách đại di căn (pN1a), M0',
        },
        {
          input: {
            tMode: 'invasive_mm',
            invasiveSizeMm: 58,
            n: 'pN1a',
            hasDistantMetastasis: false,
            grade: 3,
            erPositive: false,
            prPositive: false,
            her2Positive: true,
            oncotypeRs: null,
          },
          desc: 'u xâm nhập 58 mm (pT3), 2 hạch nách đại di căn (pN1a), M0',
        },
        {
          input: {
            tMode: 'invasive_mm',
            invasiveSizeMm: 28,
            n: 'pN2a',
            hasDistantMetastasis: false,
            grade: 3,
            erPositive: true,
            prPositive: false,
            her2Positive: false,
            oncotypeRs: null,
          },
          desc: 'u xâm nhập 28 mm (pT2), 6 hạch nách dương tính (pN2a), M0',
        },
        {
          input: {
            tMode: 'T4b',
            invasiveSizeMm: 45,
            n: 'pN1a',
            hasDistantMetastasis: false,
            grade: 3,
            erPositive: true,
            prPositive: true,
            her2Positive: false,
            oncotypeRs: null,
          },
          desc: 'u xâm nhập có loét da kèm nốt vệ tinh (T4b), 1 hạch nách dương tính (pN1a), M0',
        },
        {
          input: {
            tMode: 'invasive_mm',
            invasiveSizeMm: 22,
            n: 'pN3a',
            hasDistantMetastasis: false,
            grade: 3,
            erPositive: false,
            prPositive: false,
            her2Positive: false,
            oncotypeRs: null,
          },
          desc: 'u xâm nhập 22 mm (pT2), 11 hạch nách dương tính (pN3a), M0',
        },
      ];

      const chosen = pickRandom(scenarios, rng);
      const res = evaluateBreastAjcc8(chosen.input);
      const correctLabel = `${res.pT} · Giai đoạn Giải phẫu ${res.anatomicStage}`;

      const candidateStages = ['IA', 'IB', 'IIA', 'IIB', 'IIIA', 'IIIB', 'IIIC'];
      const distractors: string[] = [];
      if (res.roundingApplied) {
        distractors.push('pT1mi · Giai đoạn Giải phẫu IA');
      }
      const pool = candidateStages.filter((s) => s !== res.anatomicStage);
      while (distractors.length < 3 && pool.length > 0) {
        const idx = Math.floor(rng() * pool.length);
        const st = pool.splice(idx, 1)[0]!;
        const label = `${res.pT} · Giai đoạn Giải phẫu ${st}`;
        if (!distractors.includes(label) && label !== correctLabel) {
          distractors.push(label);
        }
      }

      return {
        id: `bc-dyn-ajcc8-${seedTag}`,
        type: 'mcq',
        category: 'Tình huống Phân giai đoạn AJCC 8th',
        isDynamic: true,
        prompt: `Bệnh nhân ung thư vú có ${chosen.desc}. Theo phân loại TNM AJCC Ấn bản 8, xếp loại pT và Giai đoạn Giải phẫu (Anatomic Stage) chính xác là gì?`,
        options: [correctLabel, ...distractors.slice(0, 3)],
        correctOption: correctLabel,
        explanation: `${res.pT} ${chosen.input.n} M0 → Giai đoạn Giải phẫu ${res.anatomicStage}.${res.roundingNote ? ` ${res.roundingNote}` : ''} ${res.systemicImagingNote}`,
      };
    },

    // Dynamic Generator 2: HER2 Spectrum Classifier (ASCO/CAP 2023 & CAP 06/2025)
    (rng, seedTag) => {
      const cases: Array<{
        ihc: Her2IhcScore;
        ish: Her2IshStatus;
        desc: string;
      }> = [
        {
          ihc: '0_null',
          ish: 'negative',
          desc: 'IHC 0 hoàn toàn (0% tế bào u xâm nhập bắt màu màng)',
        },
        {
          ihc: '0_ultralow',
          ish: 'negative',
          desc: 'IHC 0+ với nhuộm màng mờ, không hoàn toàn ở 5% tế bào u xâm nhập (>0% đến ≤10%)',
        },
        {
          ihc: '1+',
          ish: 'negative',
          desc: 'IHC 1+ (nhuộm màng mờ, không hoàn toàn ở 35% tế bào u xâm nhập)',
        },
        {
          ihc: '2+',
          ish: 'negative',
          desc: 'IHC 2+ kèm kết quả lai tại chỗ FISH âm tính (HER2/CEP17 = 1,3; copy trung bình 2,6)',
        },
        {
          ihc: '2+',
          ish: 'positive',
          desc: 'IHC 2+ kèm kết quả FISH dương tính (HER2/CEP17 = 2,8; copy trung bình 6,4)',
        },
        {
          ihc: '2+',
          ish: 'pending',
          desc: 'IHC 2+ (nhuộm màng yếu–trung bình hoàn toàn >10% TB) nhưng CHƯA làm xét nghiệm ISH',
        },
        {
          ihc: '3+',
          ish: 'positive',
          desc: 'IHC 3+ (nhuộm màng hoàn toàn, đậm ở 70% tế bào u xâm nhập)',
        },
      ];

      const chosen = pickRandom(cases, rng);
      const res = classifyHer2Spectrum(chosen.ihc, chosen.ish);
      const allTiers = [
        'HER2-Null',
        'HER2-Ultralow',
        'HER2-Low',
        'HER2-Positive',
        'Cần phản xạ ISH',
      ];
      const pool = allTiers.filter((t) => t !== res.tier);
      const distractors: string[] = [];
      while (distractors.length < 3 && pool.length > 0) {
        const idx = Math.floor(rng() * pool.length);
        distractors.push(pool.splice(idx, 1)[0]!);
      }

      return {
        id: `bc-dyn-her2-${seedTag}`,
        type: 'mcq',
        category: 'Tình huống Phân loại Phổ HER2 (CAP 06/2025)',
        isDynamic: true,
        prompt: `Kết quả hóa mô miễn dịch mẫu u vú xâm nhập ghi nhận: ${chosen.desc}. Theo cập nhật ASCO/CAP 2023 và CAP 06/2025, bệnh nhân thuộc phân tầng phổ HER2 nào?`,
        options: [res.tier, ...distractors],
        correctOption: res.tier,
        explanation: `${res.tier} (${res.prevalence}): ${res.criteria} Ý nghĩa điều trị: ${res.treatmentImplication}`,
      };
    },

    // Dynamic Generator 3: Adjuvant HR+/HER2- Escalation (monarchE vs NATALEE vs OlympiA)
    (rng, seedTag) => {
      const scenarios: Array<{ input: AdjuvantCdk46Input; desc: string }> = [
        {
          input: {
            pT: 'T2',
            positiveNodes: 0,
            grade: 3,
            ki67Pct: 18,
            highGenomicRisk: false,
            gBrcaMutated: false,
            postNacNonPcrCpsEgGe3: false,
          },
          desc: 'pT2 (3,2 cm) pN0, Grade 3, Ki-67 18%, gBRCA1/2 âm tính',
        },
        {
          input: {
            pT: 'T2',
            positiveNodes: 0,
            grade: 2,
            ki67Pct: 26,
            highGenomicRisk: false,
            gBrcaMutated: false,
            postNacNonPcrCpsEgGe3: false,
          },
          desc: 'pT2 (2,8 cm) pN0, Grade 2, Ki-67 26%, gBRCA1/2 âm tính',
        },
        {
          input: {
            pT: 'T1',
            positiveNodes: 2,
            grade: 2,
            ki67Pct: 24,
            highGenomicRisk: false,
            gBrcaMutated: false,
            postNacNonPcrCpsEgGe3: false,
          },
          desc: 'pT1c (1,7 cm), 2 hạch nách dương tính, Grade 2, Ki-67 24%, gBRCA1/2 âm tính',
        },
        {
          input: {
            pT: 'T2',
            positiveNodes: 5,
            grade: 3,
            ki67Pct: 35,
            highGenomicRisk: true,
            gBrcaMutated: true,
            postNacNonPcrCpsEgGe3: false,
          },
          desc: 'pT2 (3,5 cm), 5 hạch nách dương tính, Grade 3, Ki-67 35%, mang đột biến gBRCA2(+)',
        },
        {
          input: {
            pT: 'T1',
            positiveNodes: 0,
            grade: 1,
            ki67Pct: 8,
            highGenomicRisk: false,
            gBrcaMutated: false,
            postNacNonPcrCpsEgGe3: false,
          },
          desc: 'pT1b (0,9 cm) pN0, Grade 1, Ki-67 8%, nguy cơ đa gen thấp, gBRCA âm tính',
        },
        {
          input: {
            pT: 'T3',
            positiveNodes: 0,
            grade: 2,
            ki67Pct: 12,
            highGenomicRisk: false,
            gBrcaMutated: false,
            postNacNonPcrCpsEgGe3: false,
          },
          desc: 'pT3 (5,5 cm) pN0, Grade 2, Ki-67 12%, gBRCA1/2 âm tính',
        },
      ];

      const chosen = pickRandom(scenarios, rng);
      const res = evaluateAdjuvantCdk46(chosen.input);

      const optOnlyNatalee =
        'Chỉ đạt tiêu chuẩn NATALEE (Ribociclib 400 mg × 3 năm) — KHÔNG đạt monarchE và KHÔNG đạt OlympiA';
      const optBothCdk =
        'Đạt tiêu chuẩn cả monarchE (Abemaciclib 2 năm) lẫn NATALEE (Ribociclib 3 năm) — KHÔNG đạt OlympiA';
      const optAllThree =
        'Đạt cả OlympiA (Olaparib 1 năm) lẫn CDK4/6i (monarchE/NATALEE) — CẢNH BÁO CẤM dùng đồng thời!';
      const optNone =
        'Không đạt tiêu chuẩn nâng thang CDK4/6i hay Olaparib — chỉ cần liệu pháp nội tiết chuẩn';

      const correctOpt =
        res.olympiaEligible && (res.monarchEEligible || res.nataleeEligible)
          ? optAllThree
          : res.monarchEEligible && res.nataleeEligible
            ? optBothCdk
            : res.nataleeEligible && !res.monarchEEligible
              ? optOnlyNatalee
              : optNone;

      return {
        id: `bc-dyn-adj-${seedTag}`,
        type: 'mcq',
        category: 'Tình huống Nâng thang HR+/HER2− Sớm',
        isDynamic: true,
        prompt: `Bệnh nhân ung thư vú giai đoạn sớm HR+/HER2− sau mổ có kết quả: ${chosen.desc}. Đánh giá tiêu chuẩn chỉ định nâng thang bổ trợ (monarchE, NATALEE, OlympiA) chính xác là gì?`,
        options: [optOnlyNatalee, optBothCdk, optAllThree, optNone],
        correctOption: correctOpt,
        explanation: `monarchE: ${res.monarchECohort} | NATALEE: ${res.nataleeReason} | OlympiA: ${res.olympiaReason}${res.conflictWarning ? ` | ${res.conflictWarning}` : ''}`,
      };
    },

    // Dynamic Generator 4: T-DXd ILD 5S Protocol (FDA / NCCN v2.2026)
    (rng, seedTag) => {
      const scenarios: Array<{
        input: TdxdIldInput;
        desc: string;
        correctKey: 'keep_54' | 'reduce_44' | 'stop_49d' | 'stop_g2';
      }> = [
        {
          input: {
            grade: 'grade1',
            onsetAfterDay22: false,
            recoveryBucket: 'le_28d',
          },
          desc: 'ILD Độ 1 không triệu chứng (chỉ thấy kính mờ trên CT ở Ngày 18), đã tạm ngưng T-DXd và HRCT hồi phục hoàn toàn về Độ 0 sau 21 ngày',
          correctKey: 'keep_54',
        },
        {
          input: {
            grade: 'grade1',
            onsetAfterDay22: false,
            recoveryBucket: '29_49d',
          },
          desc: 'ILD Độ 1 không triệu chứng (phát hiện ở Ngày 16), đã tạm ngưng T-DXd và HRCT hồi phục hoàn toàn về Độ 0 sau 36 ngày',
          correctKey: 'reduce_44',
        },
        {
          input: {
            grade: 'grade1',
            onsetAfterDay22: true,
            recoveryBucket: 'gt_49d',
          },
          desc: 'ILD Độ 1 không triệu chứng khởi phát SAU Ngày 22 (Ngày 45) và sau 55 ngày tạm ngưng vẫn CHƯA hồi phục hoàn toàn về Độ 0',
          correctKey: 'stop_49d',
        },
        {
          input: {
            grade: 'grade2_plus',
            onsetAfterDay22: true,
            recoveryBucket: 'le_28d',
          },
          desc: 'ILD Độ 2 có triệu chứng (ho khan, khó thở nhẹ khi gắng sức kèm tổn thương kính mờ hai phổi trên HRCT)',
          correctKey: 'stop_g2',
        },
      ];

      const chosen = pickRandom(scenarios, rng);
      const res = evaluateTdxdIldAction(chosen.input);

      const optKeep = `Tái sử dụng T-DXd GIỮ NGUYÊN liều ${formatViNumber(5.4, 1)} mg/kg sau khi HRCT xác nhận về Độ 0`;
      const optReduce = `Tái sử dụng T-DXd GIẢM 1 BẬC liều xuống ${formatViNumber(4.4, 1)} mg/kg sau khi HRCT xác nhận về Độ 0`;
      const optStop49 =
        'BẮT BUỘC NGỪNG VĨNH VIỄN T-DXd theo quy tắc ILD Độ 1 sau Ngày 22 chưa hồi phục > 49 ngày';
      const optStopG2 =
        'BẮT BUỘC NGỪNG VĨNH VIỄN T-DXd ngay lập tức (không bao giờ tái dùng) + khởi trị Corticoid ≥ 1 mg/kg/ngày';

      const correctOpt =
        chosen.correctKey === 'keep_54'
          ? optKeep
          : chosen.correctKey === 'reduce_44'
            ? optReduce
            : chosen.correctKey === 'stop_49d'
              ? optStop49
              : optStopG2;

      return {
        id: `bc-dyn-ild-${seedTag}`,
        type: 'mcq',
        category: 'Tình huống Xử trí T-DXd ILD (Phác đồ 5S)',
        isDynamic: true,
        prompt: `Bệnh nhân đang điều trị T-DXd (5,4 mg/kg) xuất hiện tình huống sau: ${chosen.desc}. Quyết định xử trí chuẩn theo hướng dẫn FDA & NCCN v2.2026 là gì?`,
        options: [optKeep, optReduce, optStop49, optStopG2],
        correctOption: correctOpt,
        explanation: `${res.verdict} — ${res.doseAction} Steroid: ${res.steroidProtocol}`,
      };
    },

    // Dynamic Generator 5: Full AJCC 8th 3-System Prognostic Stage & 8 Red-Flag Traps
    (rng, seedTag) => {
      const base: FullAjcc8Input = {
        mode: 'pathological',
        histology: 'invasive',
        tumorSizeMm: 58,
        localExtension: 'none',
        isMultifocal: false,
        clinicalN: 'cN0',
        clinicalNSuffix: 'none',
        pathNMode: 'auto_axillary',
        positiveNodesGt02mm: 2,
        largestNodalMetMm: 8,
        hasItcNodes: false,
        totalNodesExamined: 12,
        hadAxillaryDissection: true,
        mStatus: 'cM0',
        postNacHasLvi: false,
        postNacInitialWasM1: false,
        postNacInitialWasIbcT4d: false,
        postNacBaselineT: 'T2',
        postNacBaselineN: 'N1',
        postNacResidualDcIsOnly: false,
        grade: 'G2',
        er: 'positive_gt10',
        pr: 'positive',
        her2: 'ihc_3_pos',
        oncotypeRs: null,
        isPregnant: false,
        hasLocalizedSymptoms: false,
      };

      const scenarios: Array<{
        desc: string;
        input: FullAjcc8Input;
        correct: string;
        distractors: string[];
      }> = [
        {
          desc: 'mổ ngay ban đầu: pT3 (58 mm) pN1a (2 hạch >2 mm) cM0, Grade 2, HER2+, ER+, PR+',
          input: base,
          correct:
            'Giải phẫu IIIA → Tiên lượng Mô bệnh học IB (KHÔNG được dùng mức hạ bậc để giảm điều trị toàn thân!)',
          distractors: [
            'Giải phẫu IIIA → Tiên lượng Mô bệnh học IIIA (không thay đổi)',
            'Giải phẫu IIIA → Tiên lượng Mô bệnh học IB và được phép miễn hóa trị/kháng HER2',
            'Giải phẫu IIB → Tiên lượng Mô bệnh học IIIC',
          ],
        },
        {
          desc: 'khám/sinh thiết trước mổ (lâm sàng): u 32 mm xâm lấn cơ ngực lớn đơn thuần (không xâm lấn xương sườn/cơ liên sườn/cơ răng trước), hạch nách di động FNA (+)',
          input: {
            ...base,
            mode: 'clinical',
            tumorSizeMm: 32,
            localExtension: 'pectoral_muscle_only',
            clinicalN: 'cN1',
            clinicalNSuffix: 'f',
            her2: 'ihc_0_null',
          },
          correct:
            'Xếp cT2 cN1(f) cM0 (xâm lấn cơ ngực lớn/bé đơn thuần KHÔNG xếp T4a!)',
          distractors: [
            'Xếp cT4a cN1(f) cM0 (mọi xâm lấn cơ ngực đều là T4a)',
            'Xếp cT2 cN1(f) pM0',
            'Xếp cT4d cN1(f) cM0',
          ],
        },
        {
          desc: 'sau hóa trị tân bổ trợ: hết ổ u xâm nhập trong vú (ypT0), không LVI, nhưng còn tế bào u đơn lẻ trong 1 hạch nách (ypN0(i+))',
          input: {
            ...base,
            mode: 'post_neoadjuvant',
            tumorSizeMm: 0,
            localExtension: 't0_no_primary',
            positiveNodesGt02mm: 0,
            hasItcNodes: true,
            totalNodesExamined: 4,
            hadAxillaryDissection: false,
          },
          correct:
            'KHÔNG đạt pCR (cảnh báo pCR giả do còn ypN0(i+)) và KHÔNG gán Giai đoạn Tiên lượng Mô bệnh học sau tân bổ trợ',
          distractors: [
            'Đạt pCR hoàn toàn và xếp Giai đoạn Tiên lượng Mô bệnh học 0',
            'Đạt pCR hoàn toàn và ghi chuỗi ypT0 ypN0(i+) pM0',
            'Tự động nâng lên Giai đoạn IV',
          ],
        },
        {
          desc: 'mổ ngay ban đầu: pT2 (34 mm) pN0 cM0, Grade 3, ER 5% (ER-low), PR−, HER2 IHC 1+, có Oncotype DX RS = 9',
          input: {
            ...base,
            tumorSizeMm: 34,
            positiveNodesGt02mm: 0,
            grade: 'G3',
            er: 'low_1_10',
            pr: 'negative',
            her2: 'ihc_1_low',
            oncotypeRs: 9,
          },
          correct:
            'Giải phẫu IIA → Ngoại lệ Oncotype DX RS < 11 hạ xuống Tiên lượng Mô bệnh học IA (vẫn bật cảnh báo ER-low 1–10% hành xử gần TNBC)',
          distractors: [
            'Vì ER 5% nên xếp ER− và nâng lên Tiên lượng Mô bệnh học IIIB',
            'Oncotype DX chỉ áp dụng cho bệnh nhân đã điều trị tân bổ trợ',
            'Ghi chuỗi phân loại pT2 pN0 pM0 và xếp Giai đoạn IIIA',
          ],
        },
      ];

      const sc = pickRandom(scenarios, rng);
      const res = evaluateFullBreastAjcc8(sc.input);
      return {
        id: `bc-dyn-progstage-${seedTag}`,
        type: 'mcq',
        category: 'Tình huống Phân giai đoạn AJCC 8th (3 Hệ thống & 8 Bẫy)',
        isDynamic: true,
        prompt: `Bệnh nhân ung thư vú ${sc.desc}. Kết luận phân giai đoạn chuẩn theo AJCC 8th (Chương 48) & NCCN v2.2026 là gì?`,
        options: [sc.correct, ...sc.distractors],
        correctOption: sc.correct,
        explanation: `Chuỗi chuẩn hóa: ${res.tnmString} | Giải phẫu: ${res.anatomicStage} | Tiên lượng LS: ${res.clinicalPrognosticStage ?? '—'} | Tiên lượng MBH: ${res.pathologicalPrognosticStage ?? 'Khóa sau NAC'} | Bioscore: ${res.bioscore !== null ? `${res.bioscore}/3` : '—'}. ${res.alerts[0]?.detail ?? ''}`,
      };
    },
  ],
};
