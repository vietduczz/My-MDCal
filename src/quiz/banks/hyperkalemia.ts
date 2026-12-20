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
    {
      id: 'hyperk-c15',
      type: 'mcq',
      category: 'Diễn tiến ECG',
      prompt:
        'Trình tự diễn tiến biến đổi điện tâm đồ (ECG) kinh điển từ sớm đến nguy kịch trong tăng Kali máu là:',
      options: [
        'Sóng T cao nhọn đối xứng → PR kéo dài → Sóng P dẹt/mất → QRS giãn rộng → Sóng hình sin → Rung thất / Vô tâm thu',
        'Khoảng QT ngắn → Sóng U cao → ST chênh lên → Rung nhĩ đáp ứng thất chậm',
        'Sóng P cao nhọn → QRS hẹp lại → Sóng T đảo ngược → Block nhánh phải không hoàn toàn',
        'PR ngắn lại → Sóng Delta → Sóng T dẹt → Nhịp nhanh trên thất',
      ],
      correctOption:
        'Sóng T cao nhọn đối xứng → PR kéo dài → Sóng P dẹt/mất → QRS giãn rộng → Sóng hình sin → Rung thất / Vô tâm thu',
      explanation:
        'Tăng K⁺ máu gây diễn tiến ECG điển hình: bắt đầu bằng sóng T cao nhọn đối xứng, sau đó PR kéo dài, sóng P dẹt/mất, QRS giãn rộng, hòa nhập thành sóng hình sin rồi rung thất hoặc vô tâm thu.',
    },
    {
      id: 'hyperk-c16',
      type: 'mcq',
      category: 'ECG · Tăng K⁺ trung bình',
      prompt:
        'Dấu hiệu sóng T cao nhọn đặc trưng trên ECG trong tăng Kali máu mức độ trung bình (6,0–6,4 mmol/L) theo app là gì?',
      options: [
        'Sóng T cao nhọn đối xứng có biên độ ≥ 2/3 sóng R ở các chuyển đạo V2–V3',
        'Sóng T dẹt < 1 mm kèm sóng U nổi rõ ở V5–V6',
        'Sóng T âm sâu không đối xứng kèm ST chênh xuống ở DII, DIII, aVF',
        'Sóng T hai pha kèm kéo dài khoảng QT > 500 ms',
      ],
      correctOption:
        'Sóng T cao nhọn đối xứng có biên độ ≥ 2/3 sóng R ở các chuyển đạo V2–V3',
      explanation:
        'Trong tăng K⁺ máu trung bình (6,0–6,4 mmol/L), ECG đặc trưng bởi sóng T cao nhọn đối xứng (≥ 2/3 sóng R ở V2–V3) — cần đẩy K⁺ vào tế bào, thải K⁺, tiêm Calci và theo dõi ECG sát.',
    },
    {
      id: 'hyperk-c17',
      type: 'mcq',
      category: 'Trụ cột 1 · Calci Gluconate',
      prompt:
        'Liều Calcium Gluconate 10% chuẩn (đường TM ngoại biên, huyết động ổn định) và liều mở rộng theo cập nhật quốc tế 2024–2026 khi có ECG nặng là:',
      options: [
        'Chuẩn 10 mL (1 g) tiêm TM chậm 3–5 phút; khi ECG nặng có thể dùng tới 20–30 mL (2–3 g) truyền chậm 5–10 phút, lặp lại sau 5–10 phút nếu ECG chưa cải thiện',
        '5 mL (0,5 g) tiêm TM nhanh trong 10 giây, không được phép lặp lại trong 24 giờ',
        '50 mL (5 g) tiêm TM trực tiếp trong 1 phút cho mọi bệnh nhân K⁺ > 5,1 mmol/L',
        '10 mL (1 g) uống 1 lần duy nhất sau ăn',
      ],
      correctOption:
        'Chuẩn 10 mL (1 g) tiêm TM chậm 3–5 phút; khi ECG nặng có thể dùng tới 20–30 mL (2–3 g) truyền chậm 5–10 phút, lặp lại sau 5–10 phút nếu ECG chưa cải thiện',
      explanation:
        'Calcium Gluconate 10% an toàn cho đường TM ngoại biên: liều chuẩn 10 mL (1 g) TM chậm 3–5 phút; cập nhật quốc tế 2024–2026 cho phép tới 20–30 mL (2–3 g) truyền chậm 5–10 phút nếu ECG nặng, lặp lại sau 5–10 phút nếu ECG chưa cải thiện.',
    },
    {
      id: 'hyperk-c18',
      type: 'mcq',
      category: 'Trụ cột 1 · Chỉ định Calci',
      prompt:
        'Yếu tố ưu tiên số 1 bắt buộc kích hoạt tiêm Calci cấp cứu bảo vệ màng cơ tim (kể cả khi K⁺ chưa đạt 6,5 mmol/L) là gì?',
      options: [
        'Có bất kỳ biến đổi điện tâm đồ (ECG) nào do tăng Kali máu',
        'Bệnh nhân có tiền sử tăng huyết áp đang dùng thuốc ức chế men chuyển',
        'Kết quả Creatinine máu tăng nhẹ 130 µmol/L nhưng ECG bình thường',
        'Bệnh nhân có đường huyết nền > 14,0 mmol/L',
      ],
      correctOption:
        'Có bất kỳ biến đổi điện tâm đồ (ECG) nào do tăng Kali máu',
      explanation:
        'Chỉ định bắt buộc Trụ cột 1 (Calci TM): có BẤT KỲ biến đổi ECG nào do tăng K⁺ HOẶC K⁺ ≥ 6,5 mmol/L. Không chờ xét nghiệm K⁺ lặp lại nếu ECG đã có biến đổi nguy hiểm.',
    },
    {
      id: 'hyperk-c19',
      type: 'mcq',
      category: 'Trụ cột 1 · Calci Chloride',
      prompt:
        'Theo phác đồ Bộ Y tế Việt Nam, liều dùng và tổng liều tối đa của Calcium Chloride 10% khi bệnh nhân tăng K⁺ máu có huyết động không ổn định / ngừng tim là:',
      options: [
        'Tiêm TM chậm 0,5–1 g (5–10 mL) trong 2–3 phút, lặp lại sau 5 phút nếu QRS chưa hẹp lại (tổng liều 0,5–3 g)',
        'Tiêm TM chậm 30 mL (3 g) một lần duy nhất qua tĩnh mạch bàn tay',
        'Truyền tĩnh mạch 100 mL trong 4 giờ',
        'Khí dung 5 mL kết hợp Salbutamol',
      ],
      correctOption:
        'Tiêm TM chậm 0,5–1 g (5–10 mL) trong 2–3 phút, lặp lại sau 5 phút nếu QRS chưa hẹp lại (tổng liều 0,5–3 g)',
      explanation:
        'Theo phác đồ BYT: Calcium Chloride 10% (Ca²⁺ nguyên tố gấp 3 lần Ca Gluconate) dùng 0,5–1 g (5–10 mL) tiêm TM chậm trong 2–3 phút (ưu tiên đường TM trung tâm), lặp lại sau 5 phút nếu QRS chưa hẹp lại, tổng liều 0,5–3 g.',
    },
    {
      id: 'hyperk-c20',
      type: 'mcq',
      category: 'Trụ cột 2 · Insulin–Glucose',
      prompt:
        'Bệnh nhân tăng K⁺ máu có đường huyết nền < 7,0 mmol/L (< 126 mg/dL). Quy đổi chai truyền Glucose thực hành tại Việt Nam đi kèm Insulin để phòng hạ đường huyết muộn là:',
      options: [
        '125 mL Glucose 20% (truyền 15–30 phút) + truyền duy trì 250 mL Glucose 10% tốc độ 50 mL/giờ trong 5 giờ (tổng 50 g Glucose)',
        'Chỉ truyền duy nhất 50 mL Glucose 10% trong 10 phút rồi ngừng',
        'Không cần truyền Glucose vì Insulin 5–10 UI hiếm khi gây hạ đường huyết',
        'Truyền 500 mL NaCl 0,9% không pha Glucose',
      ],
      correctOption:
        '125 mL Glucose 20% (truyền 15–30 phút) + truyền duy trì 250 mL Glucose 10% tốc độ 50 mL/giờ trong 5 giờ (tổng 50 g Glucose)',
      explanation:
        'Khi đường huyết ban đầu < 7,0 mmol/L, nguy cơ hạ đường huyết sau Insulin rất cao → bắt buộc bolus 25 g Glucose (125 mL D20% trong 15–30 phút) + truyền duy trì thêm 25 g trong 5 giờ (250 mL D10%, 50 mL/giờ × 5h).',
    },
    {
      id: 'hyperk-c21',
      type: 'mcq',
      category: 'Trụ cột 2 · Quy đổi Glucose',
      prompt:
        'Khi đường huyết nền nằm trong khoảng 7,0–13,9 mmol/L (126–250 mg/dL), phác đồ cần truyền 25 g Glucose trong 15–30 phút. Lượng Glucose này tương đương với lựa chọn nào sau đây?',
      options: [
        '125 mL Glucose 20%, hoặc 50 mL Glucose 50%, hoặc 250 mL Glucose 10%',
        '50 mL Glucose 5% hoặc 100 mL Glucose 5%',
        '500 mL Glucose 20% hoặc 250 mL Glucose 50%',
        '25 mL Glucose 10% tiêm bắp',
      ],
      correctOption:
        '125 mL Glucose 20%, hoặc 50 mL Glucose 50%, hoặc 250 mL Glucose 10%',
      explanation:
        '25 g Glucose tương đương 125 mL dung dịch Glucose 20% (= 50 mL Glucose 50% = 250 mL Glucose 10%), truyền trong 15–30 phút (BYT cũng nêu 50–100 mL Glucose 20%).',
    },
    {
      id: 'hyperk-c22',
      type: 'mcq',
      category: 'Theo dõi đường huyết · Alert 2',
      prompt:
        'Lịch theo dõi đường huyết mao mạch bắt buộc sau tiêm Regular Insulin hạ K⁺ máu và thời điểm đỉnh hạ đường huyết thường xuất hiện là:',
      options: [
        'Đo mỗi 30 phút trong 2 giờ đầu, sau đó mỗi 1 giờ trong ít nhất 6 giờ (đỉnh hạ đường huyết thường sau ~2 giờ)',
        'Chỉ đo 1 lần duy nhất sau tiêm 30 phút rồi dừng theo dõi',
        'Đo mỗi 4 giờ trong 24 giờ vì hạ đường huyết chỉ xảy ra sau 12 giờ',
        'Không cần đo đường huyết nếu đã truyền 25 g Glucose',
      ],
      correctOption:
        'Đo mỗi 30 phút trong 2 giờ đầu, sau đó mỗi 1 giờ trong ít nhất 6 giờ (đỉnh hạ đường huyết thường sau ~2 giờ)',
      explanation:
        'Insulin có tác dụng kéo dài hơn Glucose (đặc biệt ở bệnh nhân suy thận), đỉnh hạ đường huyết thường xuất hiện sau ~2 giờ nên phải đo đường huyết mao mạch mỗi 30 phút × 2 giờ đầu và mỗi 1 giờ trong ít nhất 6 giờ.',
    },
    {
      id: 'hyperk-c23',
      type: 'mcq',
      category: 'Trụ cột 2 · Salbutamol',
      prompt:
        'Liều khí dung Salbutamol (chủ vận β2) bổ trợ đẩy K⁺ vào tế bào và lưu ý lâm sàng đúng nhất là:',
      options: [
        'Khí dung 10–20 mg trong 15 phút (giảm thêm 0,5–1,0 mmol/L, hiệp đồng với Insulin); thận trọng nhịp nhanh / bệnh mạch vành và không dùng đơn độc',
        'Khí dung 2,5 mg một lần duy nhất là đủ hạ 2,0 mmol/L K⁺ máu',
        'Tiêm tĩnh mạch nhanh 20 mg trong 1 phút cho mọi bệnh nhân suy vành',
        'Dùng đơn độc thay thế Insulin ở tất cả bệnh nhân vì không gây tác dụng phụ tim mạch',
      ],
      correctOption:
        'Khí dung 10–20 mg trong 15 phút (giảm thêm 0,5–1,0 mmol/L, hiệp đồng với Insulin); thận trọng nhịp nhanh / bệnh mạch vành và không dùng đơn độc',
      explanation:
        'Liều hạ K⁺ của Salbutamol cao hơn nhiều liều giãn phế quản thông thường: khí dung 10–20 mg trong 15 phút, giúp giảm thêm 0,5–1,0 mmol/L hiệp đồng với Insulin; cần thận trọng nhịp nhanh/bệnh mạch vành và không dùng đơn độc.',
    },
    {
      id: 'hyperk-c24',
      type: 'mcq',
      category: 'Trụ cột 2 · Natri Bicarbonate',
      prompt:
        'Vai trò, chỉ định và liều truyền Natri Bicarbonate (NaHCO₃) theo phác đồ BYT trong cấp cứu tăng Kali máu là gì?',
      options: [
        'Chỉ dùng khi kèm toan chuyển hóa nặng (pH < 7,15 hoặc HCO₃⁻ < 18 mmol/L): truyền 45–50 mmol (~50 mL NaHCO₃ 8,4% hoặc ~300 mL NaHCO₃ 1,4%)',
        'Truyền thường quy 250 mL NaHCO₃ 8,4% cho mọi ca tăng K⁺ bất kể pH máu',
        'Chỉ dùng khi bệnh nhân có kiềm chuyển hóa (pH > 7,45)',
        'Có thể dùng đơn độc thay thế hoàn toàn Insulin–Glucose khi pH = 7,38',
      ],
      correctOption:
        'Chỉ dùng khi kèm toan chuyển hóa nặng (pH < 7,15 hoặc HCO₃⁻ < 18 mmol/L): truyền 45–50 mmol (~50 mL NaHCO₃ 8,4% hoặc ~300 mL NaHCO₃ 1,4%)',
      explanation:
        'NaHCO₃ chỉ có chỉ định khi tăng K⁺ đi kèm toan chuyển hóa nặng (pH < 7,15 hoặc HCO₃⁻ < 18 mmol/L) với liều 45–50 mmol (~50 mL 8,4% hoặc ~300 mL 1,4%); không dùng đơn độc nếu không toan.',
    },
    {
      id: 'hyperk-c25',
      type: 'mcq',
      category: 'Tương kỵ thuốc · Alert 5',
      prompt:
        'Trong cấp cứu tăng K⁺ máu có kèm toan chuyển hóa nặng cần dùng cả Calci TM và NaHCO₃, quy tắc an toàn đường truyền bắt buộc (ALERT 5) là gì?',
      options: [
        'TUYỆT ĐỐI không pha chung hoặc truyền cùng 1 dây truyền (gây kết tủa CaCO₃); phải dùng 2 đường truyền riêng hoặc tráng sạch dây bằng NaCl 0,9%',
        'Pha chung Calci Gluconate vào chai NaHCO₃ 1,4% để giảm số đường truyền ngoại biên',
        'Tiêm Calci trực tiếp vào chạc ba đang chảy NaHCO₃ 8,4%',
        'Chỉ cần lắc mạnh chai trước khi truyền chung',
      ],
      correctOption:
        'TUYỆT ĐỐI không pha chung hoặc truyền cùng 1 dây truyền (gây kết tủa CaCO₃); phải dùng 2 đường truyền riêng hoặc tráng sạch dây bằng NaCl 0,9%',
      explanation:
        'ALERT 5: Calci và Natri Bicarbonate tương kỵ hóa học tạo kết tủa CaCO₃ làm tắc đường truyền và bất hoạt thuốc; bắt buộc dùng 2 đường truyền riêng biệt hoặc tráng sạch dây bằng NaCl 0,9%.',
    },
    {
      id: 'hyperk-c26',
      type: 'mcq',
      category: 'Trụ cột 3 · Patiromer',
      prompt:
        'So với Sodium Zirconium Cyclosilicate (SZC), đặc điểm liều dùng, thời gian khởi phát và ứng dụng lâm sàng phù hợp nhất của Patiromer là:',
      options: [
        'Liều 8,4 g uống 1 lần/ngày, khởi phát sau 4–7 giờ — phù hợp kiểm soát tăng K⁺ mạn tính / duy trì thuốc tim mạch (RAASi)',
        'Liều 10 g tiêm tĩnh mạch, khởi phát trong 5 phút',
        'Liều 30 g pha Sorbitol thụt tháo đại tràng, khởi phát sau 15 phút',
        'Chỉ dùng trong ngừng tim do tăng K⁺',
      ],
      correctOption:
        'Liều 8,4 g uống 1 lần/ngày, khởi phát sau 4–7 giờ — phù hợp kiểm soát tăng K⁺ mạn tính / duy trì thuốc tim mạch (RAASi)',
      explanation:
        'Patiromer (8,4 g uống 1 lần/ngày) có khởi phát chậm hơn SZC (4–7 giờ so với ~1 giờ), thích hợp để kiểm soát tăng K⁺ mạn tính và giúp duy trì thuốc ức chế hệ RAAS.',
    },
    {
      id: 'hyperk-c27',
      type: 'mcq',
      category: 'Trụ cột 3 · Kayexalate (SPS)',
      prompt:
        'Theo bảng biện pháp thải K⁺ (Trụ cột 3) trong app, liều uống, khởi phát và thời gian đạt đỉnh tác dụng của Kayexalate / Resonium (SPS) là:',
      options: [
        'Uống 15–30 g pha với nước; khởi phát 1–2 giờ và đạt đỉnh sau 6 giờ',
        'Uống 5 g pha sữa; khởi phát 10 phút và đạt đỉnh sau 30 phút',
        'Tiêm tĩnh mạch 15 g; đạt đỉnh sau 15 phút',
        'Uống 60 g pha Sorbitol; đạt đỉnh sau 24 giờ',
      ],
      correctOption:
        'Uống 15–30 g pha với nước; khởi phát 1–2 giờ và đạt đỉnh sau 6 giờ',
      explanation:
        'Kayexalate / Resonium (SPS) phổ biến tại VN (BYT): uống 15–30 g pha nước (TUYỆT ĐỐI tránh Sorbitol), khởi phát 1–2 giờ và đạt đỉnh sau 6 giờ.',
    },
    {
      id: 'hyperk-c28',
      type: 'mcq',
      category: 'Lọc máu · IHD vs CRRT',
      prompt:
        'Trong lựa chọn phương thức lọc máu cấp cứu cho bệnh nhân tăng Kali máu, câu nào sau đây phản ánh ĐÚNG sự khác biệt giữa IHD và CRRT trong app?',
      options: [
        'IHD hạ K⁺ nhanh nhất (-1 mmol/L sau 1h, -2 mmol/L sau 3h); ưu tiên CRRT trong TLS tăng phospho nặng để chống hồi ứng hoặc khi huyết động không ổn định',
        'CRRT hạ K⁺ nhanh gấp 5 lần IHD trong 1 giờ đầu',
        'IHD chống chỉ định hoàn toàn trong mọi trường hợp tăng K⁺ máu nặng',
        'Lọc màng bụng cấp là phương pháp hạ K⁺ nhanh nhất (30 phút)',
      ],
      correctOption:
        'IHD hạ K⁺ nhanh nhất (-1 mmol/L sau 1h, -2 mmol/L sau 3h); ưu tiên CRRT trong TLS tăng phospho nặng để chống hồi ứng hoặc khi huyết động không ổn định',
      explanation:
        'Thẩm tách máu ngắt quãng (IHD) hạ K⁺ nhanh nhất (-1 mmol/L sau 1h, -2 mmol/L sau 3h, khởi phát ~30 phút). CRRT được ưu tiên trong TLS tăng phospho nặng để lọc liên tục chống tăng K⁺/phospho hồi ứng và khi huyết động yếu.',
    },
    {
      id: 'hyperk-c29',
      type: 'mcq',
      category: 'Theo dõi K⁺ · Alert 6',
      prompt:
        'Sau khi xử trí cấp cứu tăng Kali máu, lịch xét nghiệm kiểm tra lại K⁺ huyết thanh bắt buộc theo ALERT 6 là:',
      options: [
        'Định lượng lại K⁺ máu sau 1–2 giờ và lặp lại mỗi 2 giờ cho đến khi K⁺ < 5,5 mmol/L (làm ngay lập tức nếu có biến đổi mới trên ECG)',
        'Chỉ cần kiểm tra lại K⁺ máu vào sáng hôm sau (sau 24 giờ)',
        'Kiểm tra 1 lần duy nhất sau 6 giờ nếu bệnh nhân tỉnh táo',
        'Không cần kiểm tra lại K⁺ nếu đã tiêm Calcium Gluconate',
      ],
      correctOption:
        'Định lượng lại K⁺ máu sau 1–2 giờ và lặp lại mỗi 2 giờ cho đến khi K⁺ < 5,5 mmol/L (làm ngay lập tức nếu có biến đổi mới trên ECG)',
      explanation:
        'ALERT 6 quy định theo dõi kép: định lượng lại K⁺ máu sau 1–2 giờ và mỗi 2 giờ cho đến khi < 5,5 mmol/L (hoặc ngay lập tức nếu ECG biến đổi mới), song song theo dõi đường huyết mao mạch ít nhất 6 giờ.',
    },
    {
      id: 'hyperk-c30',
      type: 'mcq',
      category: 'Nguyên nhân ung bướu · Thượng thận',
      prompt:
        'Ở bệnh nhân ung thư bị tăng Kali máu do cơ chế suy thượng thận (giảm bài tiết K⁺ qua thận), hai nguyên nhân ung thư học đặc thù cần nghĩ tới theo bảng tra trong app là:',
      options: [
        'Di căn tuyến thượng thận 2 bên hoặc viêm thượng thận do thuốc ức chế điểm kiểm soát miễn dịch (ICI)',
        'Ung thư da tế bào đáy hoặc u mỡ dưới da',
        'Suy giảm miễn dịch do thiếu Vitamin C',
        'Tác dụng phụ của thuốc chống nôn Ondansetron',
      ],
      correctOption:
        'Di căn tuyến thượng thận 2 bên hoặc viêm thượng thận do thuốc ức chế điểm kiểm soát miễn dịch (ICI)',
      explanation:
        'Trong bảng nguyên nhân ung bướu (cơ chế giảm bài tiết K⁺ qua thận), suy thượng thận do di căn thượng thận 2 bên hoặc viêm tuyến thượng thận do liệu pháp miễn dịch (ICI) là nguyên nhân dễ bị bỏ sót.',
    },
    {
      id: 'hyperk-c31',
      type: 'mcq',
      category: 'Nguyên nhân ung bướu · Thận & Tiết niệu',
      prompt:
        'Hai nguyên nhân tổn thương thận / đường niệu đặc thù trong ung thư học làm giảm bài tiết K⁺ qua thận được nhấn mạnh trong bảng tra nguyên nhân là:',
      options: [
        'Tổn thương thận cấp do hóa chất (Cisplatin) và tắc nghẽn niệu quản do khối u vùng chậu',
        'Viêm bàng quang do uống nhiều nước và sỏi mật',
        'Thiếu sắt do hóa trị và rụng tóc',
        'Tác dụng phụ của thuốc chống dị ứng Diphenhydramine',
      ],
      correctOption:
        'Tổn thương thận cấp do hóa chất (Cisplatin) và tắc nghẽn niệu quản do khối u vùng chậu',
      explanation:
        'Song song xử trí 3 trụ cột, luôn rà soát tổn thương thận cấp do hóa chất (như Cisplatin) và tắc nghẽn niệu quản do khối u vùng chậu gây giảm bài tiết K⁺.',
    },
    {
      id: 'hyperk-c32',
      type: 'mcq',
      category: 'Cạm bẫy ung thư · TLS',
      prompt:
        'Hội chứng ly giải khối u (TLS) thường xảy ra trong vòng mấy ngày sau hóa trị/xạ trị/corticoid và có tam chứng tăng chất điện giải/chuyển hóa nào?',
      options: [
        'Trong vòng 7 ngày; tam chứng tăng K⁺ + tăng acid uric + tăng phospho máu (kèm hạ calci thứ phát; tăng K⁺ gây tử vong nhanh nhất)',
        'Sau 6 tháng; tam chứng hạ K⁺ + hạ acid uric + tăng calci máu',
        'Trong vòng 30 ngày; tam chứng tăng Natri + tăng Albumin + hạ phospho máu',
        'Chỉ xảy ra ở u lành tính; đặc trưng bởi tăng đường huyết đơn thuần',
      ],
      correctOption:
        'Trong vòng 7 ngày; tam chứng tăng K⁺ + tăng acid uric + tăng phospho máu (kèm hạ calci thứ phát; tăng K⁺ gây tử vong nhanh nhất)',
      explanation:
        'TLS xuất hiện trong vòng 7 ngày sau hóa trị, xạ trị hoặc corticoid (đặc biệt u lympho độ ác cao, bạch cầu cấp) với tam chứng tăng K⁺ + tăng acid uric + tăng phospho (hạ calci thứ phát), trong đó tăng K⁺ gây tử vong nhanh nhất.',
    },
    {
      id: 'hyperk-c33',
      type: 'mcq',
      category: 'Nguyên nhân · Thuốc giữ K⁺',
      prompt:
        'Nhóm thuốc nào sau đây đều gây giảm bài tiết K⁺ qua thận cần rà soát và ngừng ngay khi phát hiện tăng Kali máu?',
      options: [
        'ACEi, ARB, lợi tiểu giữ K⁺ (Spironolactone), NSAIDs, Heparin và Trimethoprim–SMX',
        'Furosemide, Hydrochlorothiazide và Salbutamol',
        'Insulin nhanh, Calcium Gluconate và Glucose 10%',
        'Paracetamol, Omeprazole và Metoclopramide',
      ],
      correctOption:
        'ACEi, ARB, lợi tiểu giữ K⁺ (Spironolactone), NSAIDs, Heparin và Trimethoprim–SMX',
      explanation:
        'Các thuốc giảm bài tiết K⁺ qua thận kinh điển gồm ACEi, ARB, lợi tiểu giữ K⁺, NSAIDs, Heparin và Trimethoprim–SMX — cần ngừng ngay cùng các dịch truyền có Kali.',
    },
    {
      id: 'hyperk-c34',
      type: 'mcq',
      category: 'Nguyên nhân · Tăng đưa vào',
      prompt:
        'Trong cơ chế "Tăng đưa Kali vào" ở bệnh nhân ung thư bị suy tủy hoặc xuất huyết kèm suy thận, nguồn Kali ngoại sinh nguy hiểm thường bị bỏ qua là:',
      options: [
        'Truyền nhiều đơn vị khối hồng cầu (đặc biệt máu lưu trữ lâu) hoặc bù KCl quá mức',
        'Truyền Glucose 5% tốc độ chậm',
        'Khí dung nước muối sinh lý',
        'Dùng thuốc kháng sinh đường uống không chứa Kali',
      ],
      correctOption:
        'Truyền nhiều đơn vị khối hồng cầu (đặc biệt máu lưu trữ lâu) hoặc bù KCl quá mức',
      explanation:
        'Máu lưu trữ lâu giải phóng nhiều K⁺ từ hồng cầu vào huyết tương; truyền nhiều khối hồng cầu hoặc bù KCl quá mức ở bệnh nhân suy thận dễ gây tăng K⁺ máu nặng.',
    },
    {
      id: 'hyperk-c35',
      type: 'mcq',
      category: 'Giả tăng Kali máu',
      prompt:
        'Vì sao quy trình xác nhận giả tăng Kali máu ở bệnh nhân ung thư huyết học (AML/CLL/CML có WBC rất cao) yêu cầu MANG TAY mẫu máu và KHÔNG gửi qua ống khí nén?',
      options: [
        'Rung lắc mạnh trong ống khí nén làm vỡ các tế bào bạch cầu mỏng manh, giải phóng K⁺ nội bào gây tăng K⁺ giả tạo',
        'Ống khí nén làm đông đặc hoàn toàn khí máu động mạch trong 30 giây',
        'Hệ thống ống khí nén hấp thụ mất toàn bộ Kali làm giảm K⁺ giả tạo',
        'Chỉ để tránh thất lạc mẫu giấy xét nghiệm',
      ],
      correctOption:
        'Rung lắc mạnh trong ống khí nén làm vỡ các tế bào bạch cầu mỏng manh, giải phóng K⁺ nội bào gây tăng K⁺ giả tạo',
      explanation:
        'Ở bệnh nhân WBC > 50–100 G/L hoặc PLT > 500–1.000 G/L, tế bào rất dễ vỡ cơ học khi rung lắc trong ống khí nén → phải lấy máu nhẹ không garo chặt bằng bơm tiêm tráng heparin và mang tay trực tiếp xuống phòng xét nghiệm.',
    },
    {
      id: 'hyperk-c36',
      type: 'fill_blank',
      category: 'Toan máu & Quy tắc BYT',
      prompt:
        'Theo quy tắc Bộ Y tế tích hợp trong app, khi pH máu động mạch giảm 0,1 đơn vị (toan máu), nồng độ K⁺ huyết thanh ước tính tăng thêm khoảng ______ mmol/L.',
      inputMode: 'numeric',
      expectedNumber: 0.5,
      tolerance: 0.05,
      displayAnswer: '0,5',
      unit: 'mmol/L',
      placeholder: 'VD: 0,5',
      explanation:
        'Quy tắc BYT trong app: mỗi khi pH máu động mạch giảm 0,1 đơn vị, dịch chuyển K⁺ ra ngoại bào làm K⁺ máu tăng thêm ước tính ~0,5 mmol/L.',
    },
    {
      id: 'hyperk-c37',
      type: 'fill_blank',
      category: 'Trụ cột 2 · Chỉ định NaHCO₃',
      prompt:
        'Trong app, gợi ý bổ sung Natri Bicarbonate (NaHCO₃ 45–50 mmol) trong tăng K⁺ máu chỉ được kích hoạt khi pH máu động mạch < ______ (toan chuyển hóa nặng).',
      inputMode: 'numeric',
      expectedNumber: 7.15,
      tolerance: 0.02,
      displayAnswer: '7,15',
      placeholder: 'VD: 7,15',
      explanation:
        'Chỉ định NaHCO₃ bổ trợ trong tăng K⁺ máu: pH máu động mạch < 7,15 (hoặc HCO₃⁻ < 18 mmol/L), liều 45–50 mmol.',
    },
    {
      id: 'hyperk-c38',
      type: 'fill_blank',
      category: 'Trụ cột 2 · Giảm liều Insulin',
      prompt:
        'Ngoài suy thận nặng (eGFR < 30) và ung thư suy kiệt, bệnh nhân có cân nặng dưới ______ kg sẽ được app tự động giảm liều Regular Insulin từ 10 UI xuống còn 5 UI.',
      inputMode: 'numeric',
      expectedNumber: 50,
      tolerance: 0,
      displayAnswer: '50',
      unit: 'kg',
      placeholder: 'Nhập số kg...',
      explanation:
        'Ba điều kiện tự động giảm liều Insulin còn 5 UI (hoặc 0,1 UI/kg, tối đa 10 UI): suy thận nặng (eGFR < 30 / thiểu–vô niệu), cân nặng < 50 kg, hoặc ung thư suy kiệt.',
    },
    {
      id: 'hyperk-c39',
      type: 'fill_blank',
      category: 'Trụ cột 2 · Phòng hạ đường huyết',
      prompt:
        'Giảm liều Regular Insulin từ 10 UI xuống 5 UI ở bệnh nhân suy thận nặng / cân nặng < 50 kg / suy kiệt giữ nguyên hiệu quả hạ K⁺ nhưng giảm khoảng ______ % nguy cơ hạ đường huyết muộn.',
      inputMode: 'numeric',
      expectedNumber: 50,
      tolerance: 2,
      displayAnswer: '50',
      unit: '%',
      placeholder: 'VD: 50',
      explanation:
        'Theo cập nhật phác đồ trong app, giảm liều Regular Insulin còn 5 UI ở nhóm nguy cơ cao giữ nguyên hiệu quả đẩy K⁺ vào tế bào nhưng giảm ~50% nguy cơ hạ đường huyết muộn.',
    },
    {
      id: 'hyperk-c40',
      type: 'fill_blank',
      category: 'Trụ cột 2 · Truyền duy trì D10%',
      prompt:
        'Khi đường huyết nền < 7,0 mmol/L, sau bolus 25 g Glucose (125 mL D20%), bệnh nhân phải được truyền duy trì 250 mL Glucose 10% với tốc độ ______ mL/giờ trong 5 giờ.',
      inputMode: 'numeric',
      expectedNumber: 50,
      tolerance: 1,
      displayAnswer: '50',
      unit: 'mL/giờ',
      placeholder: 'VD: 50',
      explanation:
        '250 mL Glucose 10% (= 25 g Glucose) truyền duy trì trong 5 giờ tương đương tốc độ 50 mL/giờ, giúp nâng tổng lượng Glucose lên 50 g để ngăn hạ đường huyết muộn.',
    },
    {
      id: 'hyperk-c41',
      type: 'fill_blank',
      category: 'Giả tăng Kali máu',
      prompt:
        'Giả tăng Kali máu (pseudohyperkalemia) chiếm tới khoảng ______ % các mẫu xét nghiệm có K⁺ tăng bất ngờ trong khi điện tâm đồ hoàn toàn bình thường.',
      inputMode: 'numeric',
      expectedNumber: 20,
      tolerance: 1,
      displayAnswer: '20',
      unit: '%',
      placeholder: 'VD: 20',
      explanation:
        'Khoảng ~20% các kết quả tăng K⁺ bất ngờ khi ECG bình thường là giả tăng Kali máu (do tán huyết, garo chặt, hoặc vỡ bạch cầu/tiểu cầu trong ống nghiệm).',
    },
    {
      id: 'hyperk-c42',
      type: 'fill_blank',
      category: 'Ngưỡng WBC · Alert 4',
      prompt:
        'Cảnh báo loại trừ giả tăng Kali máu (ALERT 4) ở bệnh nhân ung thư huyết học có ECG bình thường được kích hoạt khi số lượng bạch cầu WBC > ______ G/L (hoặc tiểu cầu > 500–1.000 G/L).',
      inputMode: 'numeric',
      expectedNumber: 50,
      tolerance: 0,
      displayAnswer: '50',
      unit: 'G/L',
      placeholder: 'VD: 50',
      explanation:
        'Khi bệnh nhân ung thư huyết học (AML/CLL/CML) có WBC > 50 G/L (đặc biệt > 50–100 G/L) hoặc PLT > 500–1.000 G/L mà ECG bình thường, phải loại trừ giả tăng K⁺ bằng khí máu toàn phần gửi tay.',
    },
    {
      id: 'hyperk-c43',
      type: 'fill_blank',
      category: 'Chỉ định lọc máu · Toan nặng',
      prompt:
        'Trong tăng Kali máu, toan chuyển hóa rất nặng là một trong các tiêu chí chỉ định lọc máu cấp cứu ngay khi pH máu động mạch < ______.',
      inputMode: 'numeric',
      expectedNumber: 7.1,
      tolerance: 0.02,
      displayAnswer: '7,10',
      placeholder: 'VD: 7,10',
      explanation:
        'Ngưỡng pH < 7,15 gợi ý bổ sung NaHCO₃, còn ngưỡng pH < 7,10 (toan chuyển hóa rất nặng) là một tiêu chí cân nhắc chỉ định lọc máu cấp cứu ngay.',
    },
    {
      id: 'hyperk-c44',
      type: 'fill_blank',
      category: 'Trụ cột 3 · Chất gắn K⁺',
      prompt:
        'Tên viết tắt 3 chữ cái của thuốc gắn Kali mới (biệt dược Lokelma — liều 10 g × 3 lần/ngày, khởi phát ~1 giờ) được ưu tiên 2024–2026 thay thế Kayexalate là ______.',
      inputMode: 'text',
      acceptedTexts: ['SZC', 'Sodium Zirconium Cyclosilicate', 'Lokelma'],
      displayAnswer: 'SZC',
      placeholder: 'Nhập tên viết tắt (VD: SZC)...',
      explanation:
        'SZC (Sodium Zirconium Cyclosilicate — Lokelma) khởi phát nhanh ~1 giờ, liều 10 g × 3 lần/ngày (tối đa 48h), duy trì 5–10 g/ngày, an toàn và ưu tiên thay thế Kayexalate.',
    },
    {
      id: 'hyperk-c45',
      type: 'true_false',
      category: 'Trụ cột 1 · Thời gian tác dụng',
      prompt:
        'Calci tĩnh mạch bảo vệ màng tế bào cơ tim sau 1–3 phút nhưng chỉ kéo dài 30–60 phút, nên bắt buộc phải phối hợp ngay Trụ cột 2 (đẩy K⁺ vào tế bào) và Trụ cột 3 (thải K⁺).',
      correctAnswer: true,
      explanation:
        'ĐÚNG. Tác dụng ổn định màng cơ tim của Calci chỉ kéo dài 30–60 phút và không làm giảm K⁺ máu, nên phải triển khai đồng thời Trụ cột 2 và Trụ cột 3 ngay lập tức.',
    },
    {
      id: 'hyperk-c46',
      type: 'true_false',
      category: 'Trụ cột 2 · Salbutamol',
      prompt:
        'Khí dung Salbutamol 10–20 mg có thể sử dụng đơn độc thay thế hoàn toàn phác đồ Insulin–Glucose trong cấp cứu tăng Kali máu nặng.',
      correctAnswer: false,
      explanation:
        'SAI. Salbutamol chỉ đóng vai trò biện pháp bổ trợ hiệp đồng với Insulin (giảm thêm 0,5–1,0 mmol/L), tuyệt đối không dùng đơn độc và cần thận trọng khi có nhịp nhanh/bệnh mạch vành.',
    },
    {
      id: 'hyperk-c47',
      type: 'true_false',
      category: 'Trụ cột 2 · NaHCO₃',
      prompt:
        'Ở bệnh nhân tăng Kali máu nặng có pH máu động mạch bình thường (7,40), truyền Natri Bicarbonate đơn độc vẫn là biện pháp hạ K⁺ hàng đầu được khuyến cáo thường quy.',
      correctAnswer: false,
      explanation:
        'SAI. Natri Bicarbonate chỉ có chỉ định bổ trợ khi kèm toan chuyển hóa nặng (pH < 7,15 hoặc HCO₃⁻ < 18 mmol/L) và không dùng đơn độc khi pH bình thường.',
    },
    {
      id: 'hyperk-c48',
      type: 'true_false',
      category: 'Cạm bẫy TLS · ECG nặng',
      prompt:
        'Bệnh nhân Hội chứng ly giải khối u (TLS) có tăng phospho máu nặng NHƯNG đã xuất hiện biến đổi ECG nặng đe dọa tính mạng (QRS giãn rộng / sóng hình sin) thì vẫn phải tiêm Calci bảo vệ cơ tim ngay đồng thời hội chẩn lọc máu sớm (CRRT).',
      correctAnswer: true,
      explanation:
        'ĐÚNG. Trong TLS chỉ hạn chế tiêm Calci khi CHƯA có biến đổi ECG đe dọa tính mạng/loạn nhịp; một khi đã có ECG nặng đe dọa tính mạng thì vẫn phải tiêm Calci cứu tim ngay và triển khai lọc máu sớm (ưu tiên CRRT).',
    },
    {
      id: 'hyperk-c49',
      type: 'true_false',
      category: 'Phân độ nặng',
      prompt:
        'Theo phân độ trong app, bất kỳ mức K⁺ máu nào đi kèm biến đổi dẫn truyền ECG nặng (PR kéo dài, sóng P dẹt/mất, QRS giãn rộng, loạn nhịp) đều được xếp loại tăng Kali máu NẶNG — cấp cứu tối khẩn.',
      correctAnswer: true,
      explanation:
        'ĐÚNG. Phân độ tăng K⁺ NẶNG (cấp cứu tối khẩn) bao gồm K⁺ ≥ 6,5 mmol/L HOẶC bất kỳ mức K⁺ nào có biến đổi dẫn truyền ECG nặng.',
    },
    {
      id: 'hyperk-c50',
      type: 'true_false',
      category: 'Trụ cột 2 · Hồi ứng K⁺',
      prompt:
        'Phác đồ Insulin–Glucose đẩy K⁺ vào tế bào (giảm 0,5–1,2 mmol/L sau 15–30 phút, kéo dài 2–6 giờ) giúp loại bỏ vĩnh viễn lượng K⁺ dư thừa ra khỏi cơ thể nên không cần các biện pháp thải K⁺ ở Trụ cột 3.',
      correctAnswer: false,
      explanation:
        'SAI. Trụ cột 2 chỉ tạm thời dịch chuyển K⁺ vào nội bào trong 2–6 giờ chứ không đào thải K⁺ ra khỏi cơ thể; nếu không phối hợp Trụ cột 3 (lợi tiểu, thuốc gắn K⁺ hoặc lọc máu) sẽ xảy ra tăng K⁺ hồi ứng.',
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
