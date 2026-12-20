import { calculateReferenceAlbuminDeficitG } from '../../modules/hypoalbuminemia/calculations';
import { formatViNumber } from '../../utils/format';
import { pickRandom } from '../engine';
import type { TopicQuizBank } from '../types';

export const HYPOALBUMINEMIA_QUIZ_BANK: TopicQuizBank = {
  topicId: 'hypoalbuminemia',
  curated: [
    {
      id: 'hypoalb-c1',
      type: 'mcq',
      category: 'Chỉ định ICTMG 2024',
      prompt:
        'Theo khuyến cáo ICTMG 2024, nhóm bối cảnh lâm sàng nào sau đây có chỉ định truyền Albumin TM ĐÃ ĐƯỢC CHỨNG MINH MẠNH (chuẩn)?',
      options: [
        'Xơ gan chọc tháo dịch báng lượng lớn (> 5 L), Xơ gan kèm SBP, và Hội chứng gan–thận (HRS-AKI)',
        'Mọi bệnh nhân có Albumin 30 g/L do ăn uống kém',
        'Hồi sức dịch bước 1 thay thế hoàn toàn dịch tinh thể ở mọi bệnh nhân hậu phẫu',
        'Suy dinh dưỡng đơn thuần có Albumin = 29 g/L',
      ],
      correctOption:
        'Xơ gan chọc tháo dịch báng lượng lớn (> 5 L), Xơ gan kèm SBP, và Hội chứng gan–thận (HRS-AKI)',
      explanation:
        '3 chỉ định kinh điển mạnh nhất của Albumin TM theo ICTMG 2024 đều thuộc nhóm biến chứng xơ gan: chọc báng lượng lớn (> 5 L phòng PICD), SBP (giảm suy thận & tử vong) và HRS-AKI (kết hợp thuốc co mạch).',
    },
    {
      id: 'hypoalb-c2',
      type: 'mcq',
      category: 'Thực hành Ung bướu',
      prompt:
        'Trong thực hành lâm sàng tại app cho bệnh nhân Ung thư bị hạ Albumin đơn thuần, ngưỡng chỉ định truyền Albumin (dùng Công thức 2 tính lượng thiếu hụt đích 25 g/L) là bao nhiêu?',
      options: ['Albumin hiện tại < 25 g/L', 'Albumin < 35 g/L', 'Albumin < 32 g/L', 'Chỉ khi Albumin < 10 g/L'],
      correctOption: 'Albumin hiện tại < 25 g/L',
      explanation:
        'Theo quy ước lâm sàng bổ sung trong app: ở bệnh nhân Ung thư bị hạ Albumin đơn thuần có Albumin hiện tại < 25 g/L, có chỉ định truyền Albumin và tính liều thiếu hụt đích 25 g/L theo Công thức 2: ((25 − Albumin) × W × 0,8) / 10.',
    },
    {
      id: 'hypoalb-c3',
      type: 'mcq',
      category: 'Phác đồ SBP (Xơ gan)',
      prompt:
        'Phác đồ liều Albumin chuẩn trong Viêm phúc mạc nhiễm khuẩn nguyên phát (SBP) ở bệnh nhân xơ gan là:',
      options: [
        'Ngày 1: 1,5 g/kg trong 6 giờ đầu; Ngày 3: 1,0 g/kg',
        'Ngày 1: 0,5 g/kg; Ngày 2: 0,5 g/kg',
        '10 g cố định mỗi ngày trong 10 ngày',
        '5 g/kg truyền nhanh trong 30 phút',
      ],
      correctOption: 'Ngày 1: 1,5 g/kg trong 6 giờ đầu; Ngày 3: 1,0 g/kg',
      explanation:
        'Phác đồ SBP chuẩn (Sort et al. / ICTMG): 1,5 g/kg trong 6 giờ đầu ngày 1 và 1,0 g/kg vào ngày 3 giúp giảm rõ rệt suy thận cấp và tử vong nội viện.',
    },
    {
      id: 'hypoalb-c4',
      type: 'mcq',
      category: 'Chế phẩm tại Việt Nam',
      prompt:
        'Hàm lượng Albumin trong 1 chai Albumin 20% 50 mL, 1 chai Albumin 20% 100 mL và 1 chai Albumin 5% 250 mL lần lượt là:',
      options: [
        '10 g · 20 g · 12,5 g',
        '20 g · 40 g · 50 g',
        '5 g · 10 g · 25 g',
        '12,5 g · 25 g · 5 g',
      ],
      correctOption: '10 g · 20 g · 12,5 g',
      explanation:
        'Quy đổi chế phẩm chuẩn tại VN: Albumin 20% (50 mL = 10 g; 100 mL = 20 g); Albumin 25% (50 mL = 12,5 g; 100 mL = 25 g); Albumin 5% (250 mL = 12,5 g).',
    },
    {
      id: 'hypoalb-c5',
      type: 'fill_blank',
      category: 'Chọc tháo dịch báng (PICD)',
      prompt:
        'Ở bệnh nhân xơ gan, chọc tháo dịch báng lượng lớn trên ______ lít có chỉ định truyền Albumin 20% liều 6–8 g cho mỗi lít dịch báng rút ra để phòng rối loạn tuần hoàn sau chọc báng (PICD).',
      inputMode: 'numeric',
      expectedNumber: 5,
      tolerance: 0,
      displayAnswer: '5',
      unit: 'lít',
      placeholder: 'Nhập số lít...',
      explanation:
        'Khi chọc tháo dịch báng > 5 L ở bệnh nhân xơ gan, truyền 6–8 g Albumin cho mỗi lít dịch rút ra (tổng lượng dịch rút) để phòng PICD.',
    },
    {
      id: 'hypoalb-c6',
      type: 'mcq',
      category: 'Tốc độ truyền & Phòng TACO',
      prompt:
        'Tốc độ truyền an toàn cho chai Albumin 20% ưu trương keo để tránh quá tải tuần hoàn / phù phổi cấp (TACO) là:',
      options: [
        '1–2 mL/phút (60–120 mL/giờ: chai 50 mL trong 30–60 phút, chai 100 mL trong 1–2 giờ; truyền chậm 2–4 giờ nếu người già/suy tim)',
        '10 mL/phút (truyền hết chai 100 mL trong 10 phút)',
        'Tiêm tĩnh mạch trực tiếp trong 5 phút',
        '200–300 mL/giờ cho mọi đối tượng',
      ],
      correctOption:
        '1–2 mL/phút (60–120 mL/giờ: chai 50 mL trong 30–60 phút, chai 100 mL trong 1–2 giờ; truyền chậm 2–4 giờ nếu người già/suy tim)',
      explanation:
        'Albumin 20% kéo dịch từ khoảng kẽ vào lòng mạch gấp ~4 lần thể tích truyền (25% gấp ~5 lần). Truyền quá nhanh dễ gây phù phổi cấp do quá tải tuần hoàn (TACO).',
    },
    {
      id: 'hypoalb-c7',
      type: 'true_false',
      category: 'Sinh lý chế phẩm',
      prompt:
        'Albumin 5% là dung dịch đẳng áp keo (bù thể tích lòng mạch 1:1), còn Albumin 20% và 25% là dung dịch ưu trương keo kéo dịch từ khoảng kẽ vào lòng mạch gấp 4–5 lần thể tích truyền.',
      correctAnswer: true,
      explanation:
        'ĐÚNG. Albumin 5% dùng khi cần bù thể tích lòng mạch trực tiếp (sốc/sepsis, thay huyết tương); Albumin 20–25% dùng khi cần tăng áp lực keo và hạn chế dịch (xơ gan, phù nặng).',
    },
    {
      id: 'hypoalb-c8',
      type: 'mcq',
      category: 'Phân độ Albumin',
      prompt:
        'Ngưỡng Albumin huyết thanh nào được phân loại là "Hạ Albumin RẤT NẶNG — nguy cơ phù toàn thân / kháng lợi tiểu"?',
      options: ['< 20 g/L (< 2,0 g/dL)', '25–29,9 g/L', '30–34,9 g/L', '35–50 g/L'],
      correctOption: '< 20 g/L (< 2,0 g/dL)',
      explanation:
        'Phân độ trong app: Bình thường 35–50 g/L; Nhẹ 30–34,9; Trung bình 25–29,9; Nặng 20–24,9; Rất nặng < 20 g/L.',
    },
    {
      id: 'hypoalb-c9',
      type: 'mcq',
      category: 'Tương tác thuốc gắn Protein',
      prompt:
        'Ở bệnh nhân hạ Albumin máu nặng, nhóm thuốc nào bị tăng nồng độ dạng tự do có hoạt tính (nguy cơ ngộ độc dù nồng độ toàn phần bình thường)?',
      options: [
        'Phenytoin, Warfarin và một số thuốc đích gắn protein cao (cần hiệu chỉnh hoặc theo dõi INR/nồng độ tự do sát)',
        'Metformin và Paracetamol',
        'NaCl 0,9% và Glucose 5%',
        'Aminoglycoside không gắn protein',
      ],
      correctOption:
        'Phenytoin, Warfarin và một số thuốc đích gắn protein cao (cần hiệu chỉnh hoặc theo dõi INR/nồng độ tự do sát)',
      explanation:
        'Hạ Albumin làm giảm lượng thuốc gắn protein và tăng phân đoạn tự do (free fraction) của Phenytoin, Warfarin và nhiều thuốc ung thư/đích → tăng nguy cơ ngộ độc hoặc chảy máu.',
    },
    {
      id: 'hypoalb-c10',
      type: 'true_false',
      category: 'Chống chỉ định tương đối',
      prompt:
        'Ở bệnh nhân đang suy tim mất bù / phù phổi cấp (quá tải dịch), truyền Albumin 20% liều cao tốc độ nhanh giúp rút nước khỏi phổi một cách an toàn tuyệt đối.',
      correctAnswer: false,
      explanation:
        'SAI. Albumin 20% kéo dịch vào lòng mạch gấp ~4 lần thể tích truyền, nên ở bệnh nhân suy tim mất bù/quá tải tuần hoàn rất dễ làm nặng phù phổi cấp (TACO) — phải rất thận trọng, truyền cực chậm và phối hợp lợi tiểu nếu thực sự có chỉ định bắt buộc.',
    },
    {
      id: 'hypoalb-c11',
      type: 'mcq',
      category: 'Cơ chế Ung bướu',
      prompt:
        'Thuốc điều trị đích ung thư nhóm nào có thể gây tiểu đạm nặng / hội chứng thận hư làm mất Albumin qua thận?',
      options: [
        'Thuốc kháng VEGF / TKI (ví dụ Bevacizumab, Axitinib, Lenvatinib...)',
        'Ondansetron',
        'Dexamethasone đường uống liều thấp',
        'Vitamin B12',
      ],
      correctOption:
        'Thuốc kháng VEGF / TKI (ví dụ Bevacizumab, Axitinib, Lenvatinib...)',
      explanation:
        'Theo bảng nguyên nhân trong app, tổn thương cầu thận cận ung thư hoặc do thuốc kháng VEGF / TKI là nguyên nhân quan trọng gây tăng mất Albumin qua nước tiểu.',
    },
    {
      id: 'hypoalb-c12',
      type: 'fill_blank',
      category: 'Quy đổi đơn vị',
      prompt:
        'Albumin huyết thanh 2,2 g/dL tương đương chính xác ______ g/L.',
      inputMode: 'numeric',
      expectedNumber: 22,
      tolerance: 0,
      displayAnswer: '22',
      unit: 'g/L',
      placeholder: 'Nhập g/L...',
      explanation: 'Quy đổi đơn vị: Albumin (g/L) = Albumin (g/dL) × 10 → 2,2 g/dL = 22 g/L.',
    },
    {
      id: 'hypoalb-c13',
      type: 'mcq',
      category: 'Suy dinh dưỡng / Cổ trướng ác tính',
      prompt:
        'Với bệnh nhân hạ Albumin đơn thuần ở mức 28 g/L do suy dinh dưỡng / suy kiệt ung thư (không có xơ gan biến chứng), khuyến cáo theo ICTMG 2024 là:',
      options: [
        'KHÔNG khuyến cáo truyền Albumin TM để "nâng số xét nghiệm" — ưu tiên dinh dưỡng đường tiêu hóa giàu đạm & điều trị bệnh nền',
        'Truyền ngay 6 chai Albumin 20% 100 mL trong 24 giờ',
        'Truyền Albumin mỗi ngày cho đến khi đạt 45 g/L',
        'Bắt buộc lọc máu hấp phụ',
      ],
      correctOption:
        'KHÔNG khuyến cáo truyền Albumin TM để "nâng số xét nghiệm" — ưu tiên dinh dưỡng đường tiêu hóa giàu đạm & điều trị bệnh nền',
      explanation:
        'ICTMG 2024 không khuyến cáo truyền Albumin chỉ để sửa số xét nghiệm khi Albumin ≥ 25 g/L trong suy dinh dưỡng/cachexia; nền tảng là tối ưu dinh dưỡng và kiểm soát phản ứng viêm/u.',
    },
    {
      id: 'hypoalb-c14',
      type: 'mcq',
      category: 'Cảnh báo Alert 3 · Dung môi',
      prompt:
        'Khi cần pha loãng Albumin 20% hoặc 25%, dung môi nào TUYỆT ĐỐI BỊ CẤM do gây nhược trương dẫn đến tan máu cấp đe dọa tính mạng?',
      options: [
        'Nước cất pha tiêm (chỉ truyền trực tiếp hoặc pha qua NaCl 0,9% / Glucose 5%)',
        'NaCl 0,9%',
        'Glucose 5%',
        'Không cần lưu ý dung môi pha loãng',
      ],
      correctOption:
        'Nước cất pha tiêm (chỉ truyền trực tiếp hoặc pha qua NaCl 0,9% / Glucose 5%)',
      explanation:
        'ALERT 3 trong app: TUYỆT ĐỐI KHÔNG pha loãng Albumin bằng nước cất pha tiêm (nguy cơ tan máu cấp đe dọa tính mạng); chỉ truyền trực tiếp hoặc qua NaCl 0,9% / D5W, và tôn trọng trần liều ≤ 2 g/kg/ngày.',
    },
  ],
  generators: [
    // Dynamic 1: Formula 2 Oncology < 25 g/L deficit
    (rng, seedTag) => {
      const alb = pickRandom([16, 18, 20, 21, 22, 23], rng);
      const w = pickRandom([45, 50, 55, 60, 65], rng);
      const deficitG = calculateReferenceAlbuminDeficitG(alb, w);
      return {
        id: `hypoalb-dyn-f2-${seedTag}`,
        type: 'fill_blank',
        category: 'Công thức 2 (Ung thư < 25 g/L)',
        isDynamic: true,
        prompt: `Bệnh nhân ung thư nặng ${w} kg có hạ Albumin đơn thuần = ${alb} g/L (< 25 g/L). Theo Công thức 2 (đích 25 g/L): Lượng thiếu (g) = [(25 − Albumin) × Cân nặng × 0,8] / 10, tổng lượng Albumin thiếu hụt bằng bao nhiêu gam?`,
        inputMode: 'numeric',
        expectedNumber: deficitG,
        tolerance: 0.3,
        displayAnswer: formatViNumber(deficitG, 1),
        unit: 'g',
        placeholder: 'VD: 24,0',
        explanation: `Albumin thiếu = [(25 − ${alb}) × ${w} × 0,8] / 10 = ${formatViNumber(deficitG, 1)} g (tương đương ~${formatViNumber(deficitG / 10, 1)} chai Albumin 20% 50 mL hoặc ~${formatViNumber(deficitG / 20, 1)} chai Albumin 20% 100 mL).`,
      };
    },

    // Dynamic 2: Cirrhosis SBP Day 1 (1.5 g/kg) & bottles
    (rng, seedTag) => {
      const w = pickRandom([50, 56, 60, 64, 70], rng);
      const day1G = Math.round(w * 1.5);
      const vials100 = Math.round((day1G / 20) * 10) / 10;
      return {
        id: `hypoalb-dyn-sbp-${seedTag}`,
        type: 'fill_blank',
        category: 'Liều SBP Ngày 1',
        isDynamic: true,
        prompt: `Bệnh nhân xơ gan nặng ${w} kg bị viêm phúc mạc nhiễm khuẩn nguyên phát (SBP). Liều Albumin Ngày 1 chuẩn (1,5 g/kg trong 6 giờ đầu) là bao nhiêu gam?`,
        inputMode: 'numeric',
        expectedNumber: day1G,
        tolerance: 1,
        displayAnswer: String(day1G),
        unit: 'g',
        placeholder: 'Nhập số gam...',
        explanation: `Liều SBP Ngày 1 = 1,5 × ${w} = ${day1G} g (≈ ${formatViNumber(vials100, 1)} chai Albumin 20% 100 mL), tiếp theo Ngày 3 liều 1,0 g/kg = ${w} g.`,
      };
    },

    // Dynamic 3: Large Volume Paracentesis (6-8 g/L)
    (rng, seedTag) => {
      const liters = pickRandom([6, 7, 8, 9, 10], rng);
      const minG = liters * 6;
      const maxG = liters * 8;
      const correct = `${minG}–${maxG} g`;
      return {
        id: `hypoalb-dyn-lvp-${seedTag}`,
        type: 'mcq',
        category: 'Chọc tháo dịch báng (> 5 L)',
        isDynamic: true,
        prompt: `Bệnh nhân xơ gan vừa được chọc tháo ${liters} lít dịch báng (> 5 L). Tổng liều Albumin khuyến cáo để dự phòng PICD (6–8 g cho mỗi lít dịch rút) là:`,
        options: [
          correct,
          `${liters * 2}–${liters * 3} g`,
          `${liters * 12}–${liters * 15} g`,
          `Không cần truyền Albumin`,
        ],
        correctOption: correct,
        explanation: `Với ${liters} L dịch báng (> 5 L), liều Albumin 20% khuyến cáo = ${liters} × (6–8 g) = ${minG}–${maxG} g.`,
      };
    },
  ],
};
