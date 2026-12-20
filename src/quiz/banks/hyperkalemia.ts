import { formatViNumber } from '../../utils/format';
import { pickRandom } from '../engine';
import type { TopicQuizBank } from '../types';

export const HYPERKALEMIA_QUIZ_BANK: TopicQuizBank = {
  topicId: 'hyperkalemia',
  curated: [
    {
      id: 'hyperk-c1',
      type: 'mcq',
      category: 'Cấp cứu 3 trụ cột',
      prompt:
        'Trong cấp cứu tăng Kali máu nặng kèm biến đổi ECG, thứ tự 3 trụ cột xử trí bắt buộc là:',
      options: [
        '1. Tiêm Calci bảo vệ màng cơ tim (1–3 phút) → 2. Insulin–Glucose + Salbutamol đẩy K⁺ vào tế bào (15–30 phút) → 3. Thải K⁺ ra khỏi cơ thể / Lọc máu',
        '1. Uống Kayexalate → 2. Truyền NaCl 0,9% → 3. Tiêm Calci nếu K⁺ không giảm',
        '1. Furosemide tĩnh mạch → 2. Insulin đơn độc → 3. Calci đường uống',
        '1. Bắt đầu lọc máu ngay mà không cần tiêm Calci',
      ],
      correctOption:
        '1. Tiêm Calci bảo vệ màng cơ tim (1–3 phút) → 2. Insulin–Glucose + Salbutamol đẩy K⁺ vào tế bào (15–30 phút) → 3. Thải K⁺ ra khỏi cơ thể / Lọc máu',
      explanation:
        'Calci đối kháng tức thì độc tính cơ tim trong 1–3 phút (nhưng không giảm K⁺ máu), Insulin–Glucose & Salbutamol hạ K⁺ nhanh sau 15–30 phút, và nhóm thuốc thải K⁺/lọc máu loại bỏ thực sự K⁺ ra khỏi cơ thể.',
    },
    {
      id: 'hyperk-c2',
      type: 'true_false',
      category: 'Trụ cột 1 · Calci',
      prompt:
        'Tiêm Calcium Gluconate 10% tĩnh mạch làm hạ nhanh nồng độ K⁺ huyết thanh xuống khoảng 1,0 mmol/L trong vòng 5 phút.',
      correctAnswer: false,
      explanation:
        'SAI. Calci tĩnh mạch chỉ ổn định điện thế màng tế bào cơ tim trong 1–3 phút (kéo dài 30–60 phút) và HOÀN TOÀN KHÔNG làm giảm nồng độ K⁺ máu.',
    },
    {
      id: 'hyperk-c3',
      type: 'mcq',
      category: 'Trụ cột 1 · Calci',
      prompt:
        'So với Calcium Gluconate 10%, Calcium Chloride 10% có đặc điểm nào sau đây?',
      options: [
        'Hàm lượng Ca²⁺ nguyên tố gấp 3 lần, ưu tiên khi sốc/ngừng tuần hoàn, nên tiêm đường TM trung tâm do nguy cơ hoại tử mô nặng nếu thoát mạch',
        'Hàm lượng Ca²⁺ bằng 1/3 và an toàn hơn cho tĩnh mạch ngoại biên nhỏ',
        'Chỉ dùng đường uống',
        'Không có tác dụng bảo vệ màng cơ tim',
      ],
      correctOption:
        'Hàm lượng Ca²⁺ nguyên tố gấp 3 lần, ưu tiên khi sốc/ngừng tuần hoàn, nên tiêm đường TM trung tâm do nguy cơ hoại tử mô nặng nếu thoát mạch',
      explanation:
        'Calcium Chloride 10% (5–10 mL TM chậm 2–3 phút) chứa lượng Ca²⁺ nguyên tố gấp 3 lần Ca Gluconate 10%, nhưng gây hoại tử mô nặng khi thoát mạch ngoại biên.',
    },
    {
      id: 'hyperk-c4',
      type: 'mcq',
      category: 'Trụ cột 2 · Insulin–Glucose',
      prompt:
        'Bệnh nhân tăng K⁺ máu thuộc nhóm nào sau đây CẦN GIẢM LIỀU Insulin từ 10 UI xuống còn 5 UI (hoặc 0,1 UI/kg) để tránh hạ đường huyết nặng?',
      options: [
        'Suy thận nặng (eGFR < 30 / thiểu–vô niệu), cân nặng thấp (< 50 kg), hoặc ung thư suy kiệt',
        'Bệnh nhân tiểu đường typ 2 đường huyết 18 mmol/L',
        'Tất cả bệnh nhân nam dưới 50 tuổi',
        'Bệnh nhân có huyết áp 150/90 mmHg',
      ],
      correctOption:
        'Suy thận nặng (eGFR < 30 / thiểu–vô niệu), cân nặng thấp (< 50 kg), hoặc ung thư suy kiệt',
      explanation:
        'Thận chịu trách nhiệm thoái giáng Insulin ngoại sinh; suy thận nặng (eGFR < 30), cân nặng < 50 kg và suy kiệt ung thư làm tăng mạnh nguy cơ hạ đường huyết muộn → giảm còn 5 UI Insulin.',
    },
    {
      id: 'hyperk-c5',
      type: 'fill_blank',
      category: 'Trụ cột 2 · Insulin–Glucose',
      prompt:
        'Khi đường huyết nền ≥ ______ mmol/L (≥ 250 mg/dL), phác đồ hạ K⁺ cấp cứu dùng Insulin đơn độc mà KHÔNG cần truyền thêm Glucose.',
      inputMode: 'numeric',
      expectedNumber: 14,
      tolerance: 0.2,
      displayAnswer: '14',
      unit: 'mmol/L',
      placeholder: 'VD: 14',
      explanation:
        'Ngưỡng đường huyết trong phác đồ Insulin–Glucose: < 7,0 mmol/L → Bolus 25 g + truyền duy trì thêm 25 g/5h; 7,0–13,9 mmol/L → truyền 25 g Glucose; ≥ 14,0 mmol/L → dùng Insulin đơn độc và theo dõi đường huyết mao mạch.',
    },
    {
      id: 'hyperk-c6',
      type: 'mcq',
      category: 'Cạm bẫy TLS',
      prompt:
        'Bệnh nhân hội chứng ly giải khối u (TLS, tăng phospho máu nặng) có K⁺ = 6,2 mmol/L nhưng ECG CHƯA có biến đổi đe dọa tính mạng. Lưu ý đặc biệt về tiêm Calci là gì?',
      options: [
        'HẠN CHẾ / TRÁNH tiêm Calci (nguy cơ lắng đọng calci–phosphat tại thận & mô mềm); ưu tiên Insulin–Glucose, Salbutamol và hội chẩn lọc máu sớm (CRRT)',
        'Bắt buộc tiêm ngay 30 mL Calcium Chloride 10% dự phòng',
        'Truyền Calci liên tục 24 giờ',
        'Dùng Calci đường uống liều cao',
      ],
      correctOption:
        'HẠN CHẾ / TRÁNH tiêm Calci (nguy cơ lắng đọng calci–phosphat tại thận & mô mềm); ưu tiên Insulin–Glucose, Salbutamol và hội chẩn lọc máu sớm (CRRT)',
      explanation:
        'Trong TLS có tăng phospho máu nặng, tiêm Calci khi chưa có loạn nhịp/ECG đe dọa tính mạng sẽ gây kết tủa Ca×P làm tổn thương thận nặng thêm. Nếu đã có ECG nặng đe dọa tính mạng thì vẫn phải tiêm Calci cứu tim ngay + CRRT.',
    },
    {
      id: 'hyperk-c7',
      type: 'mcq',
      category: 'Giả tăng Kali máu',
      prompt:
        'Bệnh nhân bạch cầu mạn có WBC = 120 G/L (hoặc tiểu cầu > 1.000 G/L), kết quả sinh hóa K⁺ = 6,8 mmol/L nhưng lâm sàng hoàn toàn ổn định và ECG bình thường. Bước xử trí đúng nhất trước khi hạ K⁺ mạnh là:',
      options: [
        'Nghi ngờ GIẢ TĂNG KALI MÁU → lấy máu nhẹ không garo chặt, làm khí máu toàn phần (bơm tiêm tráng heparin) và MANG TAY TRỰC TIẾP xuống phòng xét nghiệm (không gửi ống khí nén)',
        'Đưa bệnh nhân đi lọc máu cấp cứu ngay lập tức',
        'Tiêm ngay 20 UI Insulin tĩnh mạch không cần kiểm tra lại',
        'Uống 60 g Kayexalate pha Sorbitol',
      ],
      correctOption:
        'Nghi ngờ GIẢ TĂNG KALI MÁU → lấy máu nhẹ không garo chặt, làm khí máu toàn phần (bơm tiêm tráng heparin) và MANG TAY TRỰC TIẾP xuống phòng xét nghiệm (không gửi ống khí nén)',
      explanation:
        'Bạch cầu/tiểu cầu quá cao rất dễ vỡ trong ống đông máu hoặc khi vận chuyển bằng ống khí nén → giải phóng K⁺ giả tạo. Điều trị hạ K⁺ mạnh khi thực chất là giả tăng K⁺ có thể gây hạ K⁺ nặng đe dọa tính mạng.',
    },
    {
      id: 'hyperk-c8',
      type: 'mcq',
      category: 'Trụ cột 3 · Thải K⁺',
      prompt:
        'Chất gắn Kali mới ưu tiên 2024–2026 có khởi phát tác dụng nhanh (~1 giờ), an toàn nhất thay thế Kayexalate là thuốc nào?',
      options: [
        'Sodium Zirconium Cyclosilicate (SZC — Lokelma) 10 g uống × 3 lần/ngày (tối đa 48h)',
        'Patiromer 8,4 g (khởi phát 4–7 giờ)',
        'Kayexalate pha Sorbitol',
        'Spironolactone 100 mg',
      ],
      correctOption:
        'Sodium Zirconium Cyclosilicate (SZC — Lokelma) 10 g uống × 3 lần/ngày (tối đa 48h)',
      explanation:
        'SZC (Lokelma) 10 g × 3 lần/ngày (tối đa 48h), duy trì 5–10 g/ngày, khởi phát nhanh ~1 giờ và không gây nguy cơ hoại tử đại tràng như Kayexalate + Sorbitol.',
    },
    {
      id: 'hyperk-c9',
      type: 'true_false',
      category: 'An toàn Kayexalate',
      prompt:
        'Khi sử dụng Kayexalate / Resonium (SPS) cho bệnh nhân ung thư suy kiệt, táo bón hoặc sau mổ bụng, nên pha kèm Sorbitol để tăng hiệu quả thải K⁺.',
      correctAnswer: false,
      explanation:
        'SAI. TUYỆT ĐỐI tránh pha Kayexalate với Sorbitol do nguy cơ hoại tử đại tràng đe dọa tính mạng, đặc biệt ở bệnh nhân ung thư suy kiệt, táo bón hoặc sau phẫu thuật bụng.',
    },
    {
      id: 'hyperk-c10',
      type: 'mcq',
      category: 'Lọc máu cấp cứu',
      prompt:
        'Biện pháp hạ K⁺ nhanh nhất và triệt để nhất (IHD giảm ~1 mmol/L sau 1h, ~2 mmol/L sau 3h) được chỉ định ngay khi có yếu tố nào sau đây?',
      options: [
        'K⁺ ≥ 6,5 kèm ECG nặng kém đáp ứng nội khoa, vô niệu/thiểu niệu, quá tải dịch, toan nặng (pH < 7,10), hoặc TLS tiến triển (ưu tiên CRRT)',
        'K⁺ = 5,3 mmol/L, ECG bình thường, nước tiểu 2 L/ngày',
        'Giả tăng K⁺ máu do tăng tiểu cầu',
        'K⁺ = 5,6 mmol/L ở bệnh nhân uống được SZC',
      ],
      correctOption:
        'K⁺ ≥ 6,5 kèm ECG nặng kém đáp ứng nội khoa, vô niệu/thiểu niệu, quá tải dịch, toan nặng (pH < 7,10), hoặc TLS tiến triển (ưu tiên CRRT)',
      explanation:
        'Lọc máu cấp cứu (IHD/CRRT) là lựa chọn quyết định khi K⁺ ≥ 6,5 kháng trị/ECG nặng, vô niệu, quá tải dịch, pH < 7,10 hoặc TLS tiến triển (CRRT giúp chống hồi ứng K⁺ & phospho).',
    },
    {
      id: 'hyperk-c11',
      type: 'mcq',
      category: 'Thận trọng Digoxin',
      prompt:
        'Ở bệnh nhân đang dùng / nghi ngộ độc Digoxin bị tăng K⁺ máu, cảnh báo quan trọng liên quan đến tiêm Calci tĩnh mạch là gì?',
      options: [
        'Tránh tiêm Calci tĩnh mạch nhanh (nguy cơ loạn nhịp / cứng tâm thu); nếu bắt buộc cứu mạng thì truyền chậm pha loãng kèm monitor ECG và hội chẩn Digoxin Fab',
        'Tăng gấp đôi liều Calcium Chloride tiêm nhanh',
        'Không có bất kỳ tương tác nào giữa Calci và Digoxin',
        'Ngừng Insulin và chỉ tiêm Calci',
      ],
      correctOption:
        'Tránh tiêm Calci tĩnh mạch nhanh (nguy cơ loạn nhịp / cứng tâm thu); nếu bắt buộc cứu mạng thì truyền chậm pha loãng kèm monitor ECG và hội chẩn Digoxin Fab',
      explanation:
        'Cảnh báo Alert 5: tiêm nhanh Calci trên nền ngộ độc Digitalis làm tăng mạnh độc tính tim (loạn nhịp ác tính / cứng tâm thu).',
    },
    {
      id: 'hyperk-c12',
      type: 'fill_blank',
      category: 'Phân độ nặng',
      prompt:
        'Tăng Kali máu được phân loại mức độ NẶNG (cấp cứu) khi K⁺ máu ≥ ______ mmol/L (hoặc bất kỳ mức K⁺ nào có biến đổi dẫn truyền ECG nặng).',
      inputMode: 'numeric',
      expectedNumber: 6.5,
      tolerance: 0.05,
      displayAnswer: '6,5',
      unit: 'mmol/L',
      placeholder: 'VD: 6,5',
      explanation:
        'Phân độ tăng K⁺: Nhẹ (5,1–5,9), Trung bình (6,0–6,4), Nặng — Cấp cứu (≥ 6,5 mmol/L hoặc có biến đổi dẫn truyền ECG nặng).',
    },
    {
      id: 'hyperk-c13',
      type: 'mcq',
      category: 'Nguyên nhân ung bướu',
      prompt:
        'Thuốc dự phòng viêm phổi PJP thường dùng ở bệnh nhân ung thư có thể gây tăng K⁺ máu do ức chế kênh Na⁺ (ENaC) ở ống góp thận là:',
      options: [
        'Trimethoprim–Sulfamethoxazole (Co-trimoxazole)',
        'Acyclovir',
        'Fluconazole',
        'Ondansetron',
      ],
      correctOption: 'Trimethoprim–Sulfamethoxazole (Co-trimoxazole)',
      explanation:
        'Trimethoprim trong Co-trimoxazole có cơ chế tương tự Amiloride gây giảm bài tiết K⁺ qua thận, rất hay gặp khi dự phòng PJP ở bệnh nhân ung thư suy giảm miễn dịch.',
    },
    {
      id: 'hyperk-c14',
      type: 'true_false',
      category: 'Lợi tiểu quai',
      prompt:
        'Furosemide 40–60 mg tiêm TM luôn hạ K⁺ hiệu quả ở mọi bệnh nhân tăng K⁺ máu kể cả khi đang vô niệu hoàn toàn.',
      correctAnswer: false,
      explanation:
        'SAI. Furosemide chỉ có hiệu quả thải K⁺ qua thận khi bệnh nhân còn nước tiểu và không thiếu dịch tuần hoàn.',
    },
  ],
  generators: [
    // Dynamic 1: Insulin-Glucose protocol by baseline glucose + renal/weight status
    (rng, seedTag) => {
      const scenarios = [
        {
          glucose: 5.8,
          weight: 55,
          renal: 'eGFR < 30 mL/phút',
          ans: '5 UI Insulin + Bolus 25 g Glucose + Truyền duy trì thêm 25 g Glucose trong 5 giờ (tổng 50 g)',
          why: 'eGFR < 30 → giảm Insulin còn 5 UI; đường huyết nền 5,8 < 7,0 mmol/L → bắt buộc bolus 25 g + truyền duy trì thêm 25 g/5h (250 mL D10% tốc độ 50 mL/h) để tránh hạ đường huyết.',
        },
        {
          glucose: 9.5,
          weight: 66,
          renal: 'chức năng thận bình thường',
          ans: '10 UI Insulin + Truyền 25 g Glucose trong 15–30 phút (VD: 125 mL Glucose 20%)',
          why: 'Thận bình thường & cân nặng ≥ 50 kg → 10 UI Insulin; đường huyết nền 9,5 mmol/L (7,0–13,9) → truyền 25 g Glucose (125 mL D20% hoặc 250 mL D10%).',
        },
        {
          glucose: 16.4,
          weight: 46,
          renal: 'chức năng thận bình thường (suy kiệt)',
          ans: '5 UI Insulin đơn độc (KHÔNG cần truyền thêm Glucose vì đường huyết ≥ 14 mmol/L)',
          why: 'Cân nặng 46 kg (< 50 kg) & suy kiệt → giảm Insulin còn 5 UI; đường huyết nền 16,4 ≥ 14,0 mmol/L → không cần truyền thêm Glucose, theo dõi đường huyết mao mạch sát.',
        },
      ];
      const sc = pickRandom(scenarios, rng);
      const allOptions = [
        '5 UI Insulin + Bolus 25 g Glucose + Truyền duy trì thêm 25 g Glucose trong 5 giờ (tổng 50 g)',
        '10 UI Insulin + Truyền 25 g Glucose trong 15–30 phút (VD: 125 mL Glucose 20%)',
        '5 UI Insulin đơn độc (KHÔNG cần truyền thêm Glucose vì đường huyết ≥ 14 mmol/L)',
        '20 UI Insulin + 500 mL NaCl 0,9% không cần theo dõi đường huyết',
      ];

      return {
        id: `hyperk-dyn-ins-${seedTag}`,
        type: 'mcq',
        category: 'Phác đồ Insulin–Glucose',
        isDynamic: true,
        prompt: `Bệnh nhân tăng K⁺ máu 6,6 mmol/L (nặng ${sc.weight} kg, ${sc.renal}) có đường huyết nền = ${formatViNumber(sc.glucose, 1)} mmol/L. Phác đồ Insulin–Glucose tự động phù hợp nhất theo app là:`,
        options: allOptions,
        correctOption: sc.ans,
        explanation: sc.why,
      };
    },

    // Dynamic 2: Glucose mg/dL to mmol/L threshold check
    (rng, seedTag) => {
      const mgdl = pickRandom([108, 126, 180, 252, 288], rng);
      const mmol = Math.round((mgdl / 18) * 10) / 10;
      const expected =
        mmol < 7.0
          ? 'Bolus 25 g Glucose + Truyền duy trì thêm 25 g trong 5 giờ'
          : mmol < 14.0
            ? 'Truyền 25 g Glucose trong 15–30 phút'
            : 'Không cần truyền thêm Glucose (Insulin đơn độc)';
      return {
        id: `hyperk-dyn-glu-${seedTag}`,
        type: 'mcq',
        category: 'Phân tầng đường huyết',
        isDynamic: true,
        prompt: `Bệnh nhân tăng K⁺ máu có đường huyết nền ${mgdl} mg/dL (≈ ${formatViNumber(mmol, 1)} mmol/L). Khi dùng phác đồ Insulin hạ K⁺, chiến lược truyền Glucose đi kèm đúng là:`,
        options: [
          'Bolus 25 g Glucose + Truyền duy trì thêm 25 g trong 5 giờ',
          'Truyền 25 g Glucose trong 15–30 phút',
          'Không cần truyền thêm Glucose (Insulin đơn độc)',
          'Truyền 100 g Glucose tĩnh mạch trong 10 phút',
        ],
        correctOption: expected,
        explanation: `${mgdl} mg/dL ÷ 18 = ${formatViNumber(mmol, 1)} mmol/L. Ngưỡng phân tầng: < 7,0 → Bolus 25 g + duy trì 25 g/5h; 7,0–13,9 → 25 g trong 15–30 phút; ≥ 14,0 → Insulin đơn độc.`,
      };
    },
  ],
};
