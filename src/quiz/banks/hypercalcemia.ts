import {
  calculateCorrectedCalciumMmol,
  getZoledronicRecommendation,
} from '../../modules/hypercalcemia/calculations';
import { formatViNumber } from '../../utils/format';
import { pickRandom } from '../engine';
import type { TopicQuizBank } from '../types';

export const HYPERCALCEMIA_QUIZ_BANK: TopicQuizBank = {
  topicId: 'hypercalcemia',
  curated: [
    {
      id: 'hyperca-c1',
      type: 'mcq',
      category: 'Cơ chế ung thư (HCM)',
      prompt:
        'Cơ chế phổ biến nhất (chiếm ~80% các ca tăng Calci máu ác tính — HCM), hay gặp ở ung thư tế bào vảy (phổi, đầu cổ, thực quản, cổ tử cung) và ung thư thận/vú là:',
      options: [
        'Tăng Calci thể dịch (Humoral HCM) do khối u tiết PTHrP',
        'Tăng tổng hợp Calcitriol 1,25(OH)₂D tại u lympho (~1%)',
        'Tiết PTH lạc chỗ (< 1%)',
        'Tiêu xương tại chỗ đơn thuần (~20%)',
      ],
      correctOption: 'Tăng Calci thể dịch (Humoral HCM) do khối u tiết PTHrP',
      explanation:
        'Humoral HCM (tiết PTHrP) chiếm ~80% ca tăng Calci máu ác tính, đặc trưng bởi PTH thấp, PTHrP tăng và Phospho máu thấp.',
    },
    {
      id: 'hyperca-c2',
      type: 'mcq',
      category: 'Cơ chế & Corticoid',
      prompt:
        'Loại ung thư nào gây tăng Calci máu thông qua cơ chế tăng tổng hợp Calcitriol (1,25(OH)₂D) và ĐÁP ỨNG TỐT với bổ sung Glucocorticoid?',
      options: [
        'U lympho (Hodgkin & Không Hodgkin) và u tế bào mầm buồng trứng',
        'Ung thư phổi tế bào vảy tiết PTHrP',
        'Ung thư biểu mô tuyến cận giáp',
        'Ung thư biểu mô tế bào đáy',
      ],
      correctOption:
        'U lympho (Hodgkin & Không Hodgkin) và u tế bào mầm buồng trứng',
      explanation:
        'Cơ chế tăng Calcitriol (chiếm ~1% HCM) gặp ở u lympho (Hodgkin/NHL) và u tế bào mầm buồng trứng (ngoài ung thư có lao, sarcoidosis); Corticoid ức chế men 1α-hydroxylase nên đáp ứng rất tốt.',
    },
    {
      id: 'hyperca-c3',
      type: 'mcq',
      category: 'Chỉnh liều thận · Zoledronic',
      prompt:
        'Bệnh nhân tăng Calci máu ác tính có CrCl < 30 mL/phút. Thuốc chống hủy xương nào được khuyến cáo thay thế do Zoledronic acid bị CHỐNG CHỈ ĐỊNH?',
      options: [
        'Denosumab 120 mg tiêm dưới da (SC)',
        'Tăng liều Zoledronic acid lên 8 mg',
        'Furosemide tĩnh mạch đơn độc liều cao',
        'Bổ sung Vitamin D3 liều cao',
      ],
      correctOption: 'Denosumab 120 mg tiêm dưới da (SC)',
      explanation:
        'Khi CrCl < 30 mL/phút, Zoledronic acid bị CHỐNG CHỈ ĐỊNH do nguy cơ hoại tử ống thận cấp; tự động chuyển sang Denosumab 120 mg tiêm dưới da (SC) — không thải trừ qua thận (theo dõi hạ Ca²⁺ sau tiêm).',
    },
    {
      id: 'hyperca-c4',
      type: 'fill_blank',
      category: 'Quy đổi đơn vị',
      prompt:
        'Trong xét nghiệm Calci máu, 1 mmol/L tương đương chính xác ______ mg/dL.',
      inputMode: 'numeric',
      expectedNumber: 4,
      tolerance: 0,
      displayAnswer: '4',
      unit: 'mg/dL',
      placeholder: 'Nhập hệ số...',
      explanation:
        'Công thức quy đổi chuẩn: Ca²⁺ (mg/dL) = Ca²⁺ (mmol/L) × 4,0 (VD: 3,50 mmol/L = 14,0 mg/dL).',
    },
    {
      id: 'hyperca-c5',
      type: 'true_false',
      category: 'Bù dịch & Lợi tiểu',
      prompt:
        'Trong điều trị tăng Calci máu cấp cứu, nên tiêm ngay Furosemide thường quy trước khi bù dịch NaCl 0,9% cho mọi bệnh nhân.',
      correctAnswer: false,
      explanation:
        'SAI. Bệnh nhân tăng Calci máu thường mất nước nặng (lợi niệu thẩm thấu/đái tháo nhạt do thận). Nền tảng bước 1 là bù dịch NaCl 0,9%; CHỈ dùng lợi tiểu quai khi có quá tải dịch / suy tim sau khi đã bù đủ dịch.',
    },
    {
      id: 'hyperca-c6',
      type: 'mcq',
      category: 'An toàn tim mạch',
      prompt:
        'Biến đổi điện tâm đồ (ECG) kinh điển của tăng Calci máu và tương tác thuốc tim mạch nguy hiểm cần chú ý là gì?',
      options: [
        'Khoảng QT ngắn lại; tăng mạnh nguy cơ ngộ độc Digoxin (loạn nhịp nặng)',
        'Khoảng QT kéo dài và sóng U nổi rõ',
        'Sóng T cao nhọn đối xứng và QRS giãn rộng',
        'Không ảnh hưởng tới ECG hay Digoxin',
      ],
      correctOption:
        'Khoảng QT ngắn lại; tăng mạnh nguy cơ ngộ độc Digoxin (loạn nhịp nặng)',
      explanation:
        'Tăng Calci máu rút ngắn đoạn ST/khoảng QT và hiệp đồng làm tăng mạnh độc tính của Digoxin (nhịp chậm, block nhĩ thất, loạn nhịp thất).',
    },
    {
      id: 'hyperca-c7',
      type: 'mcq',
      category: 'Calcitonin',
      prompt:
        'Vai trò lâm sàng của Calcitonin (4–8 IU/kg tiêm SC/IM mỗi 12 giờ) trong tăng Calci máu nặng là gì?',
      options: [
        'Khởi phát hạ Ca²⁺ rất nhanh (4–6 giờ) để làm cầu nối trong 48 giờ đầu trước khi Bisphosphonate/Denosumab phát huy tác dụng (sau 48h thường nhờn thuốc — tachyphylaxis)',
        'Là thuốc điều trị duy trì kéo dài nhiều tháng',
        'Chỉ khởi phát tác dụng sau 5–7 ngày',
        'Chống chỉ định khi CrCl < 60 mL/phút',
      ],
      correctOption:
        'Khởi phát hạ Ca²⁺ rất nhanh (4–6 giờ) để làm cầu nối trong 48 giờ đầu trước khi Bisphosphonate/Denosumab phát huy tác dụng (sau 48h thường nhờn thuốc — tachyphylaxis)',
      explanation:
        'Bisphosphonate (Zoledronic/Pamidronate) mất 2–4 ngày mới đạt hiệu quả tối đa; Calcitonin giúp hạ nhanh Ca²⁺ trong 4–6 giờ đầu nhưng thường xuất hiện hiện tượng nhờn thuốc sau 48 giờ.',
    },
    {
      id: 'hyperca-c8',
      type: 'mcq',
      category: 'Cơ chế Đa u tủy xương',
      prompt:
        'Trong Đa u tủy xương (Multiple Myeloma) và ung thư vú di căn xương, cơ chế tăng Calci máu đặc trưng là gì?',
      options: [
        'Tiêu xương tại chỗ (Osteolytic — qua MIP-1α, RANKL, IL-6), chiếm ~20% HCM; Đa u tủy xương có thể đáp ứng thêm Corticoid',
        'Tiết PTH lạc chỗ từ tuyến cận giáp',
        'Chỉ do uống thừa sữa giàu Calci',
        'Do tăng hấp thu Calci đơn thuần không hủy xương',
      ],
      correctOption:
        'Tiêu xương tại chỗ (Osteolytic — qua MIP-1α, RANKL, IL-6), chiếm ~20% HCM; Đa u tủy xương có thể đáp ứng thêm Corticoid',
      explanation:
        'Cơ chế tiêu xương tại chỗ (Osteolytic) chiếm ~20% HCM, đặc trưng bởi PTH thấp, PTHrP thấp và Phospho bình thường/tăng.',
    },
    {
      id: 'hyperca-c9',
      type: 'mcq',
      category: 'Zoledronic Acid',
      prompt: 'Liều chuẩn và thời gian truyền Zoledronic acid ở bệnh nhân có CrCl > 60 mL/phút là:',
      options: [
        '4,0 mg truyền tĩnh mạch trong 15–30 phút (pha trong 50–100 mL NaCl 0,9% hoặc D5W)',
        '3,0 mg tiêm tĩnh mạch trực tiếp trong 1 phút',
        '8,0 mg truyền trong 5 phút',
        '1,0 mg uống hằng ngày',
      ],
      correctOption:
        '4,0 mg truyền tĩnh mạch trong 15–30 phút (pha trong 50–100 mL NaCl 0,9% hoặc D5W)',
      explanation:
        'Ở CrCl > 60 mL/phút, liều chuẩn là 4,0 mg truyền 15–30 phút. Khi CrCl 30–60 mL/phút cần giảm liều (3,5 / 3,3 / 3,0 mg) VÀ kéo dài truyền 30–60 phút để bảo vệ thận.',
    },
    {
      id: 'hyperca-c10',
      type: 'true_false',
      category: 'Tác dụng phụ thuốc hủy xương',
      prompt:
        'Trước khi điều trị duy trì bằng Bisphosphonate đường TM (Zoledronic acid) hoặc Denosumab, cần lưu ý nguy cơ hoại tử xương hàm (ONJ) và kiểm tra răng miệng cho bệnh nhân.',
      correctAnswer: true,
      explanation:
        'ĐÚNG. Cả Bisphosphonate tĩnh mạch và Denosumab đều có nguy cơ gây hoại tử xương hàm (ONJ) và hạ Calci máu sau điều trị (đặc biệt với Denosumab ở bệnh nhân suy thận).',
    },
    {
      id: 'hyperca-c11',
      type: 'mcq',
      category: 'Chỉ định lọc máu',
      prompt:
        'Trường hợp nào sau đây có chỉ định hội chẩn lọc máu cấp cứu (dịch lọc không/ít Calci) trong tăng Calci máu?',
      options: [
        'Tăng Calci đe dọa tính mạng (> 4,5–5,0 mmol/L, hôn mê, loạn nhịp nặng) kháng trị nội khoa hoặc vô niệu / suy tim không thể bù dịch',
        'Ca²⁺ hiệu chỉnh = 2,8 mmol/L không triệu chứng',
        'CrCl = 55 mL/phút đáp ứng tốt với NaCl 0,9%',
        'Tất cả bệnh nhân có Ca²⁺ > 3,0 mmol/L',
      ],
      correctOption:
        'Tăng Calci đe dọa tính mạng (> 4,5–5,0 mmol/L, hôn mê, loạn nhịp nặng) kháng trị nội khoa hoặc vô niệu / suy tim không thể bù dịch',
      explanation:
        'Lọc máu cấp cứu với dịch lọc không/ít Calci được chỉ định khi tăng Ca²⁺ đe dọa tính mạng kháng trị nội khoa hoặc vô niệu/suy tim nặng không thể bù dịch.',
    },
    {
      id: 'hyperca-c12',
      type: 'mcq',
      category: 'Ung thư cận giáp',
      prompt:
        'Thuốc điều trị nhắm đích thụ thể cảm nhận Calci (calcimimetic) đặc hiệu cho tăng Calci máu trong ung thư biểu mô tuyến cận giáp (PTH tăng) là:',
      options: ['Cinacalcet', 'Tolvaptan', 'Protamine', 'Colchicine'],
      correctOption: 'Cinacalcet',
      explanation:
        'Theo bảng 4 cơ chế HCM trong app, cơ chế 4 (tiết PTH từ ung thư biểu mô tuyến cận giáp, < 1%) điều trị phẫu thuật nếu có chỉ định và Cinacalcet.',
    },
    {
      id: 'hyperca-c13',
      type: 'fill_blank',
      category: 'Phân độ Ca²⁺ ion hóa',
      prompt:
        'Ngưỡng Calci ion hóa (iCa²⁺) bình thường tối đa trong app là ______ mmol/L (từ ≥ 1,76 mmol/L là mức độ NẶNG — cấp cứu).',
      inputMode: 'numeric',
      expectedNumber: 1.3,
      tolerance: 0.05,
      displayAnswer: '1,30',
      unit: 'mmol/L',
      placeholder: 'VD: 1,30',
      explanation:
        'Ca²⁺ ion hóa bình thường ≤ 1,30 mmol/L; nhẹ 1,31–1,50; trung bình 1,51–1,75; nặng ≥ 1,76 mmol/L.',
    },
    {
      id: 'hyperca-c14',
      type: 'mcq',
      category: 'Dịch tễ & Tiên lượng HCM',
      prompt:
        'Tăng Calci máu ác tính (HCM) xuất hiện ở tỷ lệ khoảng bao nhiêu bệnh nhân ung thư giai đoạn tiến xa và tỷ lệ tử vong trong 30 ngày khoảng bao nhiêu?',
      options: [
        'Gặp ở 20–30% bệnh nhân ung thư tiến xa, tỷ lệ tử vong trong 30 ngày khoảng ~50%',
        'Chỉ gặp ở < 1% bệnh nhân ung thư tiến xa, tỷ lệ tử vong trong 30 ngày < 2%',
        'Gặp ở 80–90% mọi bệnh nhân ung thư giai đoạn sớm, hầu như không ảnh hưởng tiên lượng',
        'Chỉ gặp ở bệnh nhân ung thư da lành tính, tử vong 30 ngày ~5%',
      ],
      correctOption:
        'Gặp ở 20–30% bệnh nhân ung thư tiến xa, tỷ lệ tử vong trong 30 ngày khoảng ~50%',
      explanation:
        'HCM gặp ở 20–30% bệnh nhân ung thư giai đoạn tiến xa và mang tiên lượng rất nặng với tỷ lệ tử vong trong 30 ngày ~50%; hay gặp nhất ở Đa u tủy xương, Phổi, Vú, Thận, ung thư tế bào vảy và U lympho.',
    },
    {
      id: 'hyperca-c15',
      type: 'mcq',
      category: 'Chẩn đoán phân biệt',
      prompt:
        'Xét nghiệm định hướng quan trọng nhất để phân biệt hai nguyên nhân hàng đầu gây tăng Calci máu là Cường cận giáp nguyên phát (PHPT) và Bệnh lý ác tính (HCM) là gì?',
      options: [
        'PTH huyết thanh: PHPT có PTH tăng hoặc bình thường không phù hợp, trong khi đa số HCM (~99%) có PTH bị ức chế / thấp',
        'Nồng độ Albumin huyết thanh đơn độc',
        'Xét nghiệm Natri máu',
        'Tổng phân tích tế bào máu ngoại vi',
      ],
      correctOption:
        'PTH huyết thanh: PHPT có PTH tăng hoặc bình thường không phù hợp, trong khi đa số HCM (~99%) có PTH bị ức chế / thấp',
      explanation:
        'PHPT đặc trưng bởi PTH tăng hoặc bình thường không phù hợp (không bị ức chế), còn tăng Calci máu ác tính (HCM) có PTH bị ức chế/thấp (trừ < 1% do ung thư biểu mô tuyến cận giáp hoặc tiết PTH lạc chỗ).',
    },
    {
      id: 'hyperca-c16',
      type: 'mcq',
      category: 'Cạm bẫy Đa u tủy xương',
      prompt:
        'Vì sao ở bệnh nhân Đa u tủy xương (Multiple Myeloma) được khuyến cáo ưu tiên đo Calci ion hóa (iCa²⁺) trước khi quyết định điều trị hạ Calci tích cực?',
      options: [
        'Paraprotein (protein đơn dòng) tăng cao có thể gắn Calci gây tăng Calci toàn phần giả tạo (pseudohypercalcemia) dù bệnh nhân không triệu chứng',
        'Đa u tủy xương không bao giờ gây tăng Calci máu thật sự',
        'Xét nghiệm Calci toàn phần luôn cho kết quả thấp giả tạo trong Đa u tủy xương',
        'Máy xét nghiệm không đo được Albumin ở bệnh nhân Đa u tủy xương',
      ],
      correctOption:
        'Paraprotein (protein đơn dòng) tăng cao có thể gắn Calci gây tăng Calci toàn phần giả tạo (pseudohypercalcemia) dù bệnh nhân không triệu chứng',
      explanation:
        'Trong Đa u tủy xương, paraprotein tăng cao có thể gắn Calci làm tăng Calci toàn phần giả tạo trong khi Ca²⁺ ion hóa có hoạt tính sinh học hoàn toàn bình thường → luôn đối chiếu Ca²⁺ ion hóa.',
    },
    {
      id: 'hyperca-c17',
      type: 'mcq',
      category: 'Sinh lý Toan máu & AVP-R',
      prompt:
        'Mối liên hệ đúng giữa tình trạng toan máu với Calci ion hóa và biến chứng rối loạn Natri thường gặp trong tăng Calci máu nặng là:',
      options: [
        'Toan máu làm tăng tỷ lệ Ca²⁺ ion hóa; tăng Calci máu nặng gây đái tháo nhạt do thận (AVP-R) dẫn tới mất nước tự do và tăng Natri máu đi kèm',
        'Toan máu làm giảm tỷ lệ Ca²⁺ ion hóa; tăng Calci máu nặng luôn gây hạ Natri máu nặng do SIADH',
        'pH máu không ảnh hưởng tới gắn kết Calci–Albumin',
        'Tăng Calci máu làm giảm bài niệu gây ứ nước tự do',
      ],
      correctOption:
        'Toan máu làm tăng tỷ lệ Ca²⁺ ion hóa; tăng Calci máu nặng gây đái tháo nhạt do thận (AVP-R) dẫn tới mất nước tự do và tăng Natri máu đi kèm',
      explanation:
        'Toan máu làm giảm gắn Calci vào Albumin → tăng tỷ lệ Ca²⁺ ion hóa tự do; đồng thời tăng Calci máu nặng gây đái tháo nhạt do thận (AVP-R) làm mất nước tự do mạnh dẫn tới tăng Natri máu đi kèm.',
    },
    {
      id: 'hyperca-c18',
      type: 'mcq',
      category: 'Phân độ lâm sàng',
      prompt:
        'Tổ hợp biểu hiện lâm sàng nào sau đây xếp bệnh nhân vào nhóm Tăng Calci máu NẶNG (cấp cứu), ngay cả khi nồng độ Ca²⁺ hiệu chỉnh chưa tới 3,50 mmol/L?',
      options: [
        'Lơ mơ, lú lẫn, hôn mê, co giật (PRES), suy thận cấp hoặc rối loạn nhịp / QT ngắn',
        'Chỉ táo bón nhẹ và ăn kém không rối loạn tri giác',
        'Đau khớp gối mạn tính không sốt',
        'Chỉ tiểu đêm 1 lần không mất nước',
      ],
      correctOption:
        'Lơ mơ, lú lẫn, hôn mê, co giật (PRES), suy thận cấp hoặc rối loạn nhịp / QT ngắn',
      explanation:
        'Tăng Calci máu được phân loại NẶNG (cấp cứu) khi Ca²⁺ hiệu chỉnh ≥ 3,50 mmol/L (≥ 14,0 mg/dL) HOẶC ở bất kỳ mức nào có triệu chứng nặng (lơ mơ, lú lẫn, hôn mê, co giật PRES, suy thận cấp, rối loạn nhịp / QT ngắn).',
    },
    {
      id: 'hyperca-c19',
      type: 'mcq',
      category: 'Biến đổi ECG',
      prompt:
        'Ngoài dấu hiệu khoảng QT ngắn kinh điển, những biến đổi điện tâm đồ (ECG) đặc trưng nào khác có thể gặp trong tăng Calci máu nặng?',
      options: [
        'ST chênh xuống, kéo dài PR và QRS, nhịp chậm / block nhĩ–thất, hình ảnh giả nhồi máu cơ tim ST chênh lên (STEMI-mimic) hoặc sóng Osborn',
        'Sóng P phế nhọn cao và trục điện tim xoay phải đơn thuần',
        'Sóng U cao khổng lồ và xoắn đỉnh kiểu QT dài',
        'Điện tâm đồ luôn hoàn toàn bình thường kể cả khi Ca²⁺ > 5,0 mmol/L',
      ],
      correctOption:
        'ST chênh xuống, kéo dài PR và QRS, nhịp chậm / block nhĩ–thất, hình ảnh giả nhồi máu cơ tim ST chênh lên (STEMI-mimic) hoặc sóng Osborn',
      explanation:
        'ECG trong tăng Calci máu gồm: khoảng QT ngắn (sớm và đặc trưng nhất do rút ngắn đoạn ST), ST chênh xuống, giả STEMI (STEMI-mimic) hoặc sóng Osborn, kéo dài PR và QRS, nhịp chậm, block nhĩ–thất, loạn nhịp nhĩ/thất và ngừng tim.',
    },
    {
      id: 'hyperca-c20',
      type: 'mcq',
      category: 'Bước 1 · Bù dịch NaCl 0,9%',
      prompt:
        'Phác đồ bù dịch NaCl 0,9% chuẩn và mục tiêu lưu lượng nước tiểu cho bệnh nhân tăng Calci máu trung bình–nặng KHÔNG suy tim / quá tải dịch là:',
      options: [
        'Bolus 1–2 L NaCl 0,9%, sau đó duy trì 200–300 mL/giờ (tối đa 500 mL/giờ nếu mất nước nặng và tim–thận tốt); mục tiêu nước tiểu 100–150 mL/giờ',
        'Truyền Ringer Lactate 50 mL/giờ duy trì, mục tiêu nước tiểu < 20 mL/giờ',
        'Bolus 500 mL Glucose 5% rồi hạn chế dịch tuyệt đối dưới 500 mL/ngày',
        'Chỉ uống nước lọc 1 lít/ngày mà không cần truyền tĩnh mạch',
      ],
      correctOption:
        'Bolus 1–2 L NaCl 0,9%, sau đó duy trì 200–300 mL/giờ (tối đa 500 mL/giờ nếu mất nước nặng và tim–thận tốt); mục tiêu nước tiểu 100–150 mL/giờ',
      explanation:
        'Bước 1 (không suy tim/quá tải dịch): NaCl 0,9% bolus 1–2 L rồi duy trì 200–300 mL/giờ (tối đa 500 mL/giờ nếu mất nước nặng & tim–thận tốt), mục tiêu nước tiểu 100–150 mL/giờ; tránh Ringer Lactate vì chứa Calci.',
    },
    {
      id: 'hyperca-c21',
      type: 'mcq',
      category: 'Bước 1 · Bổ sung điện giải',
      prompt:
        'Theo phác đồ Bộ Y tế Việt Nam, trong quá trình bù dịch tích cực bằng NaCl 0,9% để hạ Calci máu, cần cân nhắc bổ sung điện giải nào vào mỗi lít dịch nếu bệnh nhân bị hạ K⁺ / Mg²⁺?',
      options: [
        'KCl 0,5 g và MgSO₄ 1 g mỗi lít dịch',
        'Calcium Chloride 1 g và Natri Bicarbonate 50 mmol mỗi lít',
        'Phospho tĩnh mạch liều cao 60 mmol mỗi lít',
        'Tuyệt đối không được bổ sung Kali hay Magie khi bù dịch',
      ],
      correctOption: 'KCl 0,5 g và MgSO₄ 1 g mỗi lít dịch',
      explanation:
        'Theo phác đồ BYT được tích hợp trong app: khi truyền NaCl 0,9% lượng lớn để hạ Calci máu, cân nhắc bổ sung KCl 0,5 g và MgSO₄ 1 g mỗi lít dịch nếu có hạ K⁺ / Mg²⁺.',
    },
    {
      id: 'hyperca-c22',
      type: 'mcq',
      category: 'Bước 1 · Furosemide thận trọng',
      prompt:
        'Khi bệnh nhân tăng Calci máu xuất hiện dấu hiệu quá tải dịch hoặc có suy tim trong quá trình truyền NaCl 0,9%, cách phối hợp lợi tiểu quai đúng khuyến nghị là:',
      options: [
        'Giảm tốc độ truyền NaCl 0,9% theo huyết động / bilan dịch và tiêm tĩnh mạch thận trọng Furosemide 20–40 mg',
        'Tiêm Furosemide 200 mg bolus ngay từ đầu khi bệnh nhân vẫn đang mất nước nặng',
        'Chuyển sang lợi tiểu Thiazide 50 mg uống hằng ngày để tăng thải Calci',
        'Ngừng toàn bộ thuốc chống hủy xương và chỉ dùng Furosemide đơn độc',
      ],
      correctOption:
        'Giảm tốc độ truyền NaCl 0,9% theo huyết động / bilan dịch và tiêm tĩnh mạch thận trọng Furosemide 20–40 mg',
      explanation:
        'Furosemide 20–40 mg TM chỉ được giới hạn chặt cho trường hợp thực sự có quá tải thể tích / suy tim / suy thận trong lúc truyền NaCl 0,9%; lưu ý Thiazide ngược lại gây GIỮ Calci nên phải ngừng ngay.',
    },
    {
      id: 'hyperca-c23',
      type: 'mcq',
      category: 'Bước 2 · Calcitonin',
      prompt:
        'Ngoài liều tiêm dưới da (SC) hoặc tiêm bắp (IM) 4–8 IU/kg mỗi 6–12 giờ, phác đồ Bộ Y tế còn đề cập cách dùng và hiệu lực hạ Calci nhanh của Calcitonin như thế nào?',
      options: [
        'Truyền tĩnh mạch 250–400 IU trong 6–8 giờ; khởi phát nhanh trong 2–6 giờ giúp giảm 0,25–0,5 mmol/L',
        'Uống 1.000 IU mỗi sáng; khởi phát sau 5 ngày giúp giảm 2,0 mmol/L',
        'Tiêm tĩnh mạch nhanh 1.000 IU trong 1 phút; duy trì hiệu quả suốt 3 tháng',
        'Bôi ngoài da; chỉ dùng khi Ca²⁺ nhẹ < 2,9 mmol/L',
      ],
      correctOption:
        'Truyền tĩnh mạch 250–400 IU trong 6–8 giờ; khởi phát nhanh trong 2–6 giờ giúp giảm 0,25–0,5 mmol/L',
      explanation:
        'Calcitonin khởi phát nhanh trong 2–6 giờ (hạ 0,25–0,5 mmol/L), liều 4–8 IU/kg SC/IM mỗi 6–12 giờ (BYT cũng nêu truyền TM 250–400 IU trong 6–8 giờ), dùng tối đa 48–72 giờ và luôn phối hợp Bước 3.',
    },
    {
      id: 'hyperca-c24',
      type: 'mcq',
      category: 'Bước 3 · Zoledronic vs Pamidronate',
      prompt:
        'Theo dữ liệu đối chiếu trong tab Thuốc & Liều của app, Zoledronic acid vượt trội hơn Pamidronate ở các chỉ số lâm sàng nào?',
      options: [
        'Tỷ lệ đáp ứng cao hơn (83–90% vs. 64%), thời gian tái phát lâu hơn (30 ngày vs. 17 ngày) và thời gian truyền ngắn hơn nhiều',
        'Không cần chỉnh liều khi CrCl < 30 mL/phút và không bao giờ gây ONJ',
        'Khởi phát hạ Calci ngay sau 30 phút nhanh hơn Calcitonin',
        'Có thể dùng đường uống thay thế hoàn toàn truyền tĩnh mạch',
      ],
      correctOption:
        'Tỷ lệ đáp ứng cao hơn (83–90% vs. 64%), thời gian tái phát lâu hơn (30 ngày vs. 17 ngày) và thời gian truyền ngắn hơn nhiều',
      explanation:
        'Zoledronic acid là Bisphosphonate TM hàng 1 nhờ vượt trội Pamidronate: tỷ lệ đáp ứng 83–90% vs. 64%, thời gian tới tái phát 30 vs. 17 ngày, và chỉ cần truyền 15–30 phút (so với 2–4 giờ ở Pamidronate).',
    },
    {
      id: 'hyperca-c25',
      type: 'mcq',
      category: 'Bước 3 · Động học Zoledronic',
      prompt:
        'Thời gian khởi phát tác dụng, thời điểm đạt đáy hạ Calci máu và lịch lặp lại liều Zoledronic acid chuẩn trong app là:',
      options: [
        'Khởi phát sau 24–48 giờ, đạt đáy sau 7–10 ngày; lặp lại sau ≥ 7 ngày nếu cần, sau đó mỗi 3–4 tuần',
        'Khởi phát sau 2 giờ, đạt đáy sau 12 giờ; lặp lại mỗi ngày trong 5 ngày liên tiếp',
        'Khởi phát sau 14 ngày; chỉ được truyền duy nhất 1 lần trong đời',
        'Khởi phát ngay sau khi kết thúc truyền 15 phút; lặp lại sau 48 giờ nếu Ca²⁺ chưa về 2,0 mmol/L',
      ],
      correctOption:
        'Khởi phát sau 24–48 giờ, đạt đáy sau 7–10 ngày; lặp lại sau ≥ 7 ngày nếu cần, sau đó mỗi 3–4 tuần',
      explanation:
        'Zoledronic acid khởi phát sau 24–48 giờ, đạt đáy sau 7–10 ngày; chỉ cân nhắc lặp lại sau tối thiểu ≥ 7 ngày nếu tăng Calci còn tồn tại, sau đó duy trì mỗi 3–4 tuần (tránh lặp quá sớm gây hạ Ca²⁺ nặng và độc thận).',
    },
    {
      id: 'hyperca-c26',
      type: 'mcq',
      category: 'Chỉnh liều thận · Zoledronic',
      prompt:
        'Bệnh nhân tăng Calci máu ác tính có CrCl = 35 mL/phút. Liều và thời gian truyền Zoledronic acid chính xác theo bảng hiệu chỉnh chức năng thận là:',
      options: [
        '3,0 mg truyền tĩnh mạch kéo dài 30–60 phút và theo dõi Creatinine sát',
        '4,0 mg truyền nhanh trong 15 phút',
        '3,5 mg truyền trong 15 phút',
        '3,3 mg tiêm tĩnh mạch trực tiếp trong 5 phút',
      ],
      correctOption:
        '3,0 mg truyền tĩnh mạch kéo dài 30–60 phút và theo dõi Creatinine sát',
      explanation:
        'Bảng chỉnh liều Zoledronic acid theo CrCl: > 60 → 4,0 mg (15–30p); 50–60 → 3,5 mg (30–60p); 40–49 → 3,3 mg (30–60p); 30–39 → 3,0 mg (30–60p + theo dõi Creatinine sát); < 30 → CHỐNG CHỈ ĐỊNH.',
    },
    {
      id: 'hyperca-c27',
      type: 'mcq',
      category: 'Bước 3 · Pamidronate',
      prompt:
        'Khi cơ sở không có Zoledronic acid, liều dùng và thời gian truyền chuẩn của Pamidronate thay thế là:',
      options: [
        '60–90 mg (1,0–1,5 mg/kg, tối đa 90 mg) truyền TM 2–4 giờ (tối đa 60 mg/giờ theo BYT; kéo dài tới 24 giờ nếu suy thận)',
        '4 mg truyền TM trong 15 phút',
        '120 mg tiêm dưới da mỗi tuần',
        '180 mg truyền nhanh trong 30 phút',
      ],
      correctOption:
        '60–90 mg (1,0–1,5 mg/kg, tối đa 90 mg) truyền TM 2–4 giờ (tối đa 60 mg/giờ theo BYT; kéo dài tới 24 giờ nếu suy thận)',
      explanation:
        'Pamidronate liều 60–90 mg (1–1,5 mg/kg, tối đa 90 mg) truyền TM chậm 2–4 giờ (không quá 60 mg/giờ theo BYT; kéo dài tới 24 giờ nếu có suy thận).',
    },
    {
      id: 'hyperca-c28',
      type: 'mcq',
      category: 'Bước 3 · Denosumab',
      prompt:
        'Lịch tiêm chuẩn, thời gian khởi phát và thời gian duy trì hiệu quả trung vị của Denosumab trong tăng Calci máu ác tính là:',
      options: [
        '120 mg tiêm dưới da (SC) vào các ngày 1, 8, 15, 29, sau đó mỗi 4 tuần; khởi phát 3–10 ngày và duy trì trung vị 104 ngày',
        '60 mg tiêm bắp 1 lần duy nhất mỗi 6 tháng; khởi phát sau 2 giờ',
        '120 mg truyền tĩnh mạch trong 15 phút mỗi ngày trong 7 ngày',
        '30 mg uống 2 lần/ngày; duy trì trung vị 10 ngày',
      ],
      correctOption:
        '120 mg tiêm dưới da (SC) vào các ngày 1, 8, 15, 29, sau đó mỗi 4 tuần; khởi phát 3–10 ngày và duy trì trung vị 104 ngày',
      explanation:
        'Denosumab 120 mg SC theo lịch nạp ngày 1, 8, 15, 29 rồi duy trì mỗi 4 tuần — không cần chỉnh liều theo thận, khởi phát 3–10 ngày và duy trì đáp ứng kéo dài trung vị 104 ngày.',
    },
    {
      id: 'hyperca-c29',
      type: 'mcq',
      category: 'Bước 3 · Chỉ định Denosumab',
      prompt:
        'Ngoài trường hợp suy thận nặng CrCl < 30 mL/phút, bối cảnh lâm sàng nào sau đây là chỉ định ưu tiên bắt buộc chuyển sang Denosumab 120 mg SC trong app?',
      options: [
        'Tăng Calci máu kháng trị hoặc tái phát sau điều trị Bisphosphonate',
        'Tăng Calci máu nhẹ (2,65 mmol/L) không triệu chứng do uống thừa Vitamin D',
        'Bệnh nhân có hạ Calci máu nặng < 1,8 mmol/L',
        'Bệnh nhân đang có hoại tử xương hàm tiến triển nặng cần phẫu thuật hàm',
      ],
      correctOption:
        'Tăng Calci máu kháng trị hoặc tái phát sau điều trị Bisphosphonate',
      explanation:
        'App tự động ưu tiên bắt buộc Denosumab 120 mg SC khi CrCl < 30 mL/phút HOẶC bệnh nhân kháng trị / tái phát sau Bisphosphonate (Endocrine Society cũng gợi ý ưu tiên Denosumab).',
    },
    {
      id: 'hyperca-c30',
      type: 'mcq',
      category: 'Bước 4 · Phác đồ Glucocorticoid',
      prompt:
        'Phác đồ Glucocorticoid điều trị tăng Calci máu do tăng Calcitriol (U lympho, bệnh u hạt, ngộ độc Vitamin D) hoặc Đa u tủy xương theo app là:',
      options: [
        'Hydrocortisone 200–300 mg/ngày TM × 3–5 ngày (hoặc Methylprednisolone 40–80 mg/ngày TM BYT) → chuyển Prednisone/Prednisolone 20–40 mg/ngày uống; ngừng nếu không đáp ứng sau 10 ngày',
        'Dexamethasone 0,5 mg uống 1 lần duy nhất mỗi tháng',
        'Hydrocortisone 20 mg uống trong 24 giờ rồi ngừng ngay',
        'Truyền Methylprednisolone 1.000 mg/ngày liên tục 30 ngày cho mọi bệnh nhân',
      ],
      correctOption:
        'Hydrocortisone 200–300 mg/ngày TM × 3–5 ngày (hoặc Methylprednisolone 40–80 mg/ngày TM BYT) → chuyển Prednisone/Prednisolone 20–40 mg/ngày uống; ngừng nếu không đáp ứng sau 10 ngày',
      explanation:
        'Glucocorticoid khởi phát sau 2–5 ngày: Hydrocortisone 200–300 mg/ngày TM × 3–5 ngày (hoặc Methylprednisolone 40–80 mg/ngày theo BYT), sau đó Prednisone/Prednisolone 20–40 mg/ngày uống; ngừng nếu không đáp ứng sau 10 ngày.',
    },
    {
      id: 'hyperca-c31',
      type: 'mcq',
      category: 'Bước 4 · Cinacalcet',
      prompt:
        'Liều khởi đầu và liều tối đa của Cinacalcet trong tăng Calci máu do Ung thư biểu mô tuyến cận giáp hoặc tăng Calci phụ thuộc PTH là:',
      options: [
        'Khởi đầu 30 mg × 2 lần/ngày, tăng dần tối đa 90 mg × 3–4 lần/ngày',
        'Khởi đầu 4 mg tiêm tĩnh mạch 1 lần mỗi tháng',
        'Khởi đầu 120 mg tiêm dưới da mỗi 4 tuần',
        'Khởi đầu 5 mg uống 1 lần/ngày, tối đa 10 mg/ngày',
      ],
      correctOption:
        'Khởi đầu 30 mg × 2 lần/ngày, tăng dần tối đa 90 mg × 3–4 lần/ngày',
      explanation:
        'Trong tăng Calci phụ thuộc PTH (đặc biệt ung thư biểu mô tuyến cận giáp), Cinacalcet khởi đầu 30 mg × 2 lần/ngày và chỉnh tăng dần tới tối đa 90 mg × 3–4 lần/ngày.',
    },
    {
      id: 'hyperca-c32',
      type: 'mcq',
      category: 'An toàn · Alert 6 Ngừng thuốc',
      prompt:
        'Theo checklist ALERT 6 trong app, nhóm thuốc nào sau đây cần NGỪNG NGAY khi phát hiện tăng Calci máu?',
      options: [
        'Chế phẩm Calci, Vitamin D, lợi tiểu Thiazide và Lithium',
        'Zoledronic acid, Denosumab và Calcitonin',
        'NaCl 0,9% và KCl',
        'Paracetamol và Omeprazole',
      ],
      correctOption: 'Chế phẩm Calci, Vitamin D, lợi tiểu Thiazide và Lithium',
      explanation:
        'ALERT 6 nhắc checklist ngừng ngay các yếu tố làm nặng tăng Calci máu: chế phẩm Calci, Vitamin D, lợi tiểu Thiazide (giảm thải Ca²⁺ niệu) và Lithium (kích thích tiết PTH).',
    },
    {
      id: 'hyperca-c33',
      type: 'mcq',
      category: 'An toàn · Thuốc lỗi thời',
      prompt:
        'Hai thuốc hạ Calci máu lỗi thời có độc tính cao được ALERT 6 khuyến cáo TRÁNH sử dụng trong thực hành hiện đại là:',
      options: [
        'Gallium nitrate và EDTA',
        'Zoledronic acid và Denosumab',
        'Calcitonin và Hydrocortisone',
        'Pamidronate và Cinacalcet',
      ],
      correctOption: 'Gallium nitrate và EDTA',
      explanation:
        'ALERT 6 nêu rõ: tránh sử dụng các thuốc hạ Calci lỗi thời / độc tính cao như Gallium nitrate và EDTA.',
    },
    {
      id: 'hyperca-c34',
      type: 'mcq',
      category: '4 cơ chế HCM · Sinh hóa',
      prompt:
        'Điểm khác biệt xét nghiệm đặc trưng giúp phân biệt cơ chế Tiêu xương tại chỗ (Osteolytic) với cơ chế Thể dịch (Humoral HCM — tiết PTHrP) là:',
      options: [
        'Cả hai đều có PTH thấp, nhưng Osteolytic có PTHrP thấp và Phospho bình thường/tăng (còn Humoral HCM có PTHrP tăng và Phospho thấp)',
        'Osteolytic luôn có PTH tăng rất cao trên 500 pg/mL',
        'Humoral HCM luôn có 1,25(OH)₂D tăng rất cao và Phospho tăng',
        'Cả hai cơ chế đều có xét nghiệm sinh hóa giống hệt nhau nên không thể phân biệt',
      ],
      correctOption:
        'Cả hai đều có PTH thấp, nhưng Osteolytic có PTHrP thấp và Phospho bình thường/tăng (còn Humoral HCM có PTHrP tăng và Phospho thấp)',
      explanation:
        'Trong bảng 4 cơ chế HCM: Humoral HCM (~80%) có PTH thấp, PTHrP tăng, Phospho thấp, 1,25(OH)₂D thấp/BT; còn Osteolytic (~20%) có PTH thấp, PTHrP thấp và Phospho bình thường hoặc tăng.',
    },
    {
      id: 'hyperca-c35',
      type: 'fill_blank',
      category: 'Phân độ · Mốc BYT',
      prompt:
        'Theo phác đồ Bộ Y tế, mốc nồng độ Ca²⁺ toàn phần hiệu chỉnh bắt đầu chỉ định điều trị tích cực (bù dịch TM + thuốc chống hủy xương — phân độ Trung bình) là > ______ mmol/L (tương đương ≥ 12,0 mg/dL).',
      inputMode: 'numeric',
      expectedNumber: 3,
      tolerance: 0.05,
      displayAnswer: '3,0',
      unit: 'mmol/L',
      placeholder: 'VD: 3,0',
      explanation:
        'Phân độ trong app: Nhẹ 2,60–2,99 mmol/L; Trung bình 3,00–3,49 mmol/L (mốc BYT > 3,0 mmol/L bắt đầu điều trị tích cực); Nặng ≥ 3,50 mmol/L.',
    },
    {
      id: 'hyperca-c36',
      type: 'fill_blank',
      category: 'Phân độ · Ngưỡng nặng',
      prompt:
        'Tăng Calci máu được phân loại mức độ NẶNG — cấp cứu (tự động kích hoạt bước bắc cầu bằng Calcitonin) khi Ca²⁺ toàn phần hiệu chỉnh ≥ ______ mmol/L (≥ 14,0 mg/dL).',
      inputMode: 'numeric',
      expectedNumber: 3.5,
      tolerance: 0.05,
      displayAnswer: '3,50',
      unit: 'mmol/L',
      placeholder: 'VD: 3,50',
      explanation:
        'Ca²⁺ hiệu chỉnh ≥ 3,50 mmol/L (≥ 14,0 mg/dL) hoặc bất kỳ mức nào có triệu chứng nặng là mức độ NẶNG — cấp cứu cần bù dịch TM + Calcitonin bắc cầu + thuốc chống hủy xương ngay.',
    },
    {
      id: 'hyperca-c37',
      type: 'fill_blank',
      category: 'Mốc BYT · Nguy cơ ngừng tim',
      prompt:
        'Theo phác đồ Bộ Y tế Việt Nam, tăng Calci máu > 4,0–5,0 mmol/L là đe dọa tính mạng, và khi vượt quá ______ mmol/L bệnh nhân có nguy cơ ngừng tim cực cao.',
      inputMode: 'numeric',
      expectedNumber: 7.5,
      tolerance: 0.1,
      displayAnswer: '7,5',
      unit: 'mmol/L',
      placeholder: 'VD: 7,5',
      explanation:
        'Phác đồ BYT cảnh báo hai mốc sinh tử: đe dọa tính mạng khi Ca²⁺ > 4,0–5,0 mmol/L và nguy cơ ngừng tim cực cao khi Ca²⁺ > 7,5 mmol/L.',
    },
    {
      id: 'hyperca-c38',
      type: 'fill_blank',
      category: 'Công thức hiệu chỉnh (mg/dL)',
      prompt:
        'Trong hệ đơn vị Mỹ (mg/dL, Albumin tính bằng g/dL), công thức hiệu chỉnh Calci theo Albumin là: Ca_hiệu_chỉnh (mg/dL) = Ca_đo (mg/dL) + ______ × (4,0 − Albumin [g/dL]).',
      inputMode: 'numeric',
      expectedNumber: 0.8,
      tolerance: 0.02,
      displayAnswer: '0,8',
      placeholder: 'VD: 0,8',
      explanation:
        'Công thức 2 hệ Mỹ: Ca_corr (mg/dL) = Ca_đo + 0,8 × (4,0 − Albumin [g/dL]), tương đương toán học với hệ quốc tế Ca_corr (mmol/L) = Ca_đo + 0,02 × (40 − Albumin [g/L]).',
    },
    {
      id: 'hyperca-c39',
      type: 'fill_blank',
      category: 'Bước 2 · Giới hạn Calcitonin',
      prompt:
        'Do hiện tượng quen thuốc nhanh (tachyphylaxis), Calcitonin chỉ được sử dụng bắc cầu tối đa trong khoảng 48 đến ______ giờ rồi ngừng.',
      inputMode: 'numeric',
      expectedNumber: 72,
      tolerance: 0,
      displayAnswer: '72',
      unit: 'giờ',
      placeholder: 'VD: 72',
      explanation:
        'ALERT 4: Calcitonin hạ Ca²⁺ nhanh sau 2–6 giờ nhưng quen thuốc nhanh nên chỉ dùng tối đa 48–72 giờ và bắt buộc phối hợp thuốc chống hủy xương nền tảng.',
    },
    {
      id: 'hyperca-c40',
      type: 'fill_blank',
      category: 'Chỉnh liều Zoledronic · CrCl 50–60',
      prompt:
        'Ở bệnh nhân tăng Calci máu có CrCl nằm trong khoảng 50–60 mL/phút, liều Zoledronic acid hiệu chỉnh khuyến nghị (truyền kéo dài 30–60 phút) là ______ mg.',
      inputMode: 'numeric',
      expectedNumber: 3.5,
      tolerance: 0.05,
      displayAnswer: '3,5',
      unit: 'mg',
      placeholder: 'VD: 3,5',
      explanation:
        'Bảng chỉnh liều Zoledronic acid: CrCl > 60 → 4,0 mg; CrCl 50–60 → 3,5 mg; CrCl 40–49 → 3,3 mg; CrCl 30–39 → 3,0 mg (tất cả nhóm CrCl 30–60 đều truyền 30–60 phút).',
    },
    {
      id: 'hyperca-c41',
      type: 'fill_blank',
      category: 'Chỉnh liều Zoledronic · CrCl 40–49',
      prompt:
        'Ở bệnh nhân tăng Calci máu có CrCl nằm trong khoảng 40–49 mL/phút, liều Zoledronic acid hiệu chỉnh khuyến nghị (truyền kéo dài 30–60 phút) là ______ mg.',
      inputMode: 'numeric',
      expectedNumber: 3.3,
      tolerance: 0.05,
      displayAnswer: '3,3',
      unit: 'mg',
      placeholder: 'VD: 3,3',
      explanation:
        'Khi CrCl 40–49 mL/phút, giảm liều Zoledronic acid còn 3,3 mg và kéo dài thời gian truyền 30–60 phút để bảo vệ thận.',
    },
    {
      id: 'hyperca-c42',
      type: 'fill_blank',
      category: 'Bước 3 · Pamidronate',
      prompt:
        'Liều Pamidronate thay thế Zoledronic acid được tính theo 1,0–1,5 mg/kg truyền TM 2–4 giờ, với mức liều tối đa thực hành chuẩn là ______ mg.',
      inputMode: 'numeric',
      expectedNumber: 90,
      tolerance: 0,
      displayAnswer: '90',
      unit: 'mg',
      placeholder: 'VD: 90',
      explanation:
        'Công thức 3 cho Pamidronate: (1,0–1,5) × Cân nặng (kg), thực hành chuẩn 60–90 mg, tối đa 90 mg (không truyền nhanh quá 60 mg/giờ theo BYT).',
    },
    {
      id: 'hyperca-c43',
      type: 'fill_blank',
      category: 'Bước 3 · Cơ chế Denosumab',
      prompt:
        'Denosumab 120 mg tiêm dưới da (SC) là kháng thể đơn dòng ức chế trực tiếp phối tử ______ (viết tắt tiếng Anh gồm 5 chữ cái) nhằm chặn hoạt hóa hủy cốt bào.',
      inputMode: 'text',
      acceptedTexts: ['RANKL', 'RANK-L', 'RANK ligand'],
      displayAnswer: 'RANKL',
      placeholder: 'VD: RANKL',
      explanation:
        'Denosumab là kháng thể đơn dòng kháng RANKL, ức chế sự trưởng thành và hoạt hóa của hủy cốt bào, không thải trừ qua thận nên dùng an toàn ở CrCl < 30 mL/phút.',
    },
    {
      id: 'hyperca-c44',
      type: 'true_false',
      category: 'An toàn · Alert 1 Digoxin',
      prompt:
        'Theo phác đồ Bộ Y tế (ALERT 1), Digoxin bị CHỐNG CHỈ ĐỊNH TUYỆT ĐỐI khi bệnh nhân đang tăng Calci máu vì nguy cơ gây loạn nhịp nặng và ngừng tim đột ngột.',
      correctAnswer: true,
      explanation:
        'ĐÚNG. ALERT 1 bật cảnh báo đỏ: tuyệt đối không dùng Digoxin khi đang tăng Calci máu do nguy cơ ngừng tim đột ngột — cần ngừng ngay Digoxin và theo dõi Monitor ECG liên tục.',
    },
    {
      id: 'hyperca-c45',
      type: 'true_false',
      category: 'Bước 4 · Corticoid & TLS',
      prompt:
        'Sử dụng Glucocorticoid để hạ Calci máu ở bệnh nhân U lympho hoàn toàn không làm tăng nguy cơ khởi phát Hội chứng ly giải khối u (TLS).',
      correctAnswer: false,
      explanation:
        'SAI. Ở bệnh nhân U lympho nhạy cảm với steroid, dùng Glucocorticoid có thể gây ly giải khối u hàng loạt dẫn tới Hội chứng ly giải khối u (TLS) → cần theo dõi sát K⁺, acid uric, phospho và chức năng thận.',
    },
    {
      id: 'hyperca-c46',
      type: 'true_false',
      category: 'Bước 4 · Chỉ định Corticoid',
      prompt:
        'Glucocorticoid là thuốc điều trị hàng 1 cho tất cả các ca tăng Calci máu ác tính do tiết PTHrP (như ung thư phổi tế bào vảy hoặc ung thư thận).',
      correctAnswer: false,
      explanation:
        'SAI. Glucocorticoid CHỈ bật chỉ định trong tăng Calci máu do tăng Calcitriol (U lympho, bệnh u hạt, ngộ độc Vitamin D) hoặc Đa u tủy xương; không hiệu quả với Humoral HCM tiết PTHrP.',
    },
    {
      id: 'hyperca-c47',
      type: 'true_false',
      category: 'An toàn · Alert 5 Denosumab',
      prompt:
        'Mặc dù Denosumab không cần chỉnh liều khi CrCl < 30 mL/phút, thuốc lại có nguy cơ cao gây hạ Calci máu nặng kéo dài (đặc biệt trên nền CKD hoặc thiếu Vitamin D), nên bắt buộc theo dõi sát Ca²⁺, Phospho, Mg²⁺ sau tiêm.',
      correctAnswer: true,
      explanation:
        'ĐÚNG. ALERT 5 cảnh báo nguy cơ hạ Calci máu nặng kéo dài sau Denosumab trên nền suy thận CKD hoặc thiếu Vitamin D — cần theo dõi Ca²⁺, Phospho, Mg²⁺ và bổ sung Vitamin D / Calci khi hết tăng Calci và có xu hướng tụt sâu.',
    },
    {
      id: 'hyperca-c48',
      type: 'true_false',
      category: 'Bước 1 · Hiệu lực bù dịch',
      prompt:
        'Bù dịch NaCl 0,9% tích cực trong Bước 1 giúp hạ Calci máu khoảng 0,5 mmol/L trong vài giờ đầu nhưng chỉ có tác dụng ngắn hạn, nên ca trung bình–nặng vẫn bắt buộc phối hợp thuốc chống hủy xương.',
      correctAnswer: true,
      explanation:
        'ĐÚNG. Bù dịch NaCl 0,9% giúp khôi phục thể tích tuần hoàn và hạ Ca²⁺ ~0,5 mmol/L trong vài giờ đầu, nhưng không chặn được quá trình tiêu xương nên cần khởi trị Bisphosphonate hoặc Denosumab trong 48 giờ đầu.',
    },
    {
      id: 'hyperca-c49',
      type: 'true_false',
      category: 'Điều trị bệnh nền · Alert 6',
      prompt:
        'Trong tăng Calci máu ác tính (HCM), kiểm soát bệnh ung thư nền là biện pháp duy nhất ngăn ngừa tăng Calci máu tái phát lâu dài.',
      correctAnswer: true,
      explanation:
        'ĐÚNG. Các thuốc hạ Calci chỉ giúp kiểm soát cơn cấp và duy trì tạm thời; kiểm soát khối u nền mới là biện pháp triệt để duy nhất ngăn tái phát lâu dài.',
    },
    {
      id: 'hyperca-c50',
      type: 'true_false',
      category: 'Chăm sóc · Bất động',
      prompt:
        'Cho bệnh nhân ung thư nằm bất động kéo dài trên giường giúp hạn chế hủy xương và làm giảm nhanh nồng độ Calci máu.',
      correctAnswer: false,
      explanation:
        'SAI. Bất động kéo dài làm tăng quá trình hủy xương giải phóng Calci vào máu và làm nặng thêm tình trạng tăng Calci máu (ALERT 6 khuyến cáo tránh bất động kéo dài).',
    },
  ],
  generators: [
    // Dynamic 1: Payne Corrected Calcium (mmol/L)
    (rng, seedTag) => {
      const caMeas = pickRandom([2.9, 3.1, 3.2, 3.3, 3.4], rng);
      const alb = pickRandom([20, 22, 25, 28, 30], rng);
      const { correctedMmol, deltaMmol } = calculateCorrectedCalciumMmol(
        caMeas,
        alb
      );
      return {
        id: `hyperca-dyn-payne-${seedTag}`,
        type: 'fill_blank',
        category: 'Calci hiệu chỉnh theo Albumin',
        isDynamic: true,
        prompt: `Bệnh nhân ung thư có Ca²⁺ toàn phần đo được = ${formatViNumber(caMeas, 2)} mmol/L và Albumin = ${alb} g/L. Theo công thức hiệu chỉnh Ca_corr = Ca_đo + 0,02 × (40 − Albumin), Ca²⁺ hiệu chỉnh bằng bao nhiêu mmol/L?`,
        inputMode: 'numeric',
        expectedNumber: correctedMmol,
        tolerance: 0.05,
        displayAnswer: formatViNumber(correctedMmol, 2),
        unit: 'mmol/L',
        placeholder: 'VD: 3,60',
        explanation: `Ca²⁺ hiệu chỉnh = ${formatViNumber(caMeas, 2)} + 0,02 × (40 − ${alb}) = ${formatViNumber(caMeas, 2)} + ${formatViNumber(deltaMmol, 2)} = ${formatViNumber(correctedMmol, 2)} mmol/L (tương đương ${formatViNumber(correctedMmol * 4, 1)} mg/dL).`,
      };
    },

    // Dynamic 2: Zoledronic Acid CrCl Tiering
    (rng, seedTag) => {
      const crcl = pickRandom([22, 35, 45, 54, 72], rng);
      const rec = getZoledronicRecommendation(crcl);
      const correct = rec.isContraindicated
        ? 'CHỐNG CHỈ ĐỊNH → chuyển sang Denosumab 120 mg SC'
        : `${formatViNumber(rec.doseMg!, 1)} mg (truyền ${rec.infusionDuration})`;
      const allOpts = [
        '4,0 mg (truyền 15–30 phút)',
        '3,5 mg (truyền 30–60 phút)',
        '3,3 mg (truyền 30–60 phút)',
        '3,0 mg (truyền 30–60 phút)',
        'CHỐNG CHỈ ĐỊNH → chuyển sang Denosumab 120 mg SC',
      ];
      const distractors = allOpts.filter((o) => o !== correct).slice(0, 3);
      return {
        id: `hyperca-dyn-zol-${seedTag}`,
        type: 'mcq',
        category: 'Chỉnh liều Zoledronic theo CrCl',
        isDynamic: true,
        prompt: `Bệnh nhân tăng Calci máu ác tính có CrCl = ${crcl} mL/phút. Liều Zoledronic acid phù hợp theo bảng hiệu chỉnh chức năng thận là:`,
        options: [correct, ...distractors],
        correctOption: correct,
        explanation: `Ở mức CrCl ${rec.crClBandLabel}: ${rec.actionNote}`,
      };
    },

    // Dynamic 3: Calcitonin 4 IU/kg dose
    (rng, seedTag) => {
      const w = pickRandom([45, 50, 55, 60, 65, 70], rng);
      const low = w * 4;
      const high = w * 8;
      return {
        id: `hyperca-dyn-calc-${seedTag}`,
        type: 'fill_blank',
        category: 'Tính liều Calcitonin',
        isDynamic: true,
        prompt: `Bệnh nhân tăng Ca²⁺ máu nặng cân nặng ${w} kg được chỉ định Calcitonin khởi đầu liều 4 IU/kg tiêm SC/IM mỗi 12 giờ. Liều mỗi lần tiêm (ở mức 4 IU/kg) là bao nhiêu IU?`,
        inputMode: 'numeric',
        expectedNumber: low,
        tolerance: 1,
        displayAnswer: String(low),
        unit: 'IU',
        placeholder: 'Nhập số IU...',
        explanation: `Liều Calcitonin khởi đầu 4 IU/kg = 4 × ${w} = ${low} IU tiêm SC/IM mỗi 12 giờ (dải liều 4–8 IU/kg tương ứng ${low}–${high} IU/lần trong 48 giờ đầu).`,
      };
    },
  ],
};
