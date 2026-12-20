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
