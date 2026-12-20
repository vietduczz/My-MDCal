import {
  KCL_10_PCT_AMPOULE_MMOL,
  KCL_500MG_MMOL,
  KCL_600MG_MMOL,
} from '../../modules/hypokalemia/constants';
import { formatViNumber } from '../../utils/format';
import { pickRandom } from '../engine';
import type { TopicQuizBank } from '../types';

export const HYPOKALEMIA_QUIZ_BANK: TopicQuizBank = {
  topicId: 'hypokalemia',
  curated: [
    {
      id: 'hypok-c1',
      type: 'fill_blank',
      category: 'Quy đổi chế phẩm',
      prompt:
        'Theo BYT, 1 ống KCl 10% (10 mL = 1 g KCl) cung cấp chính xác ______ mmol K⁺.',
      inputMode: 'numeric',
      expectedNumber: 13.6,
      tolerance: 0.2,
      displayAnswer: '13,6',
      unit: 'mmol K⁺',
      placeholder: 'VD: 13,6',
      explanation:
        '1 ống KCl 10% 10 mL chứa 1 g KCl = 13,6 mmol K⁺ (phải pha loãng truyền tĩnh mạch, CẤM tiêm trực tiếp).',
    },
    {
      id: 'hypok-c2',
      type: 'mcq',
      category: 'Quy đổi chế phẩm',
      prompt: 'Hàm lượng K⁺ trong 1 viên KCl 500 mg và 1 viên KCl 600 mg (phóng thích chậm) lần lượt là:',
      options: [
        '6,8 mmol và 8,0 mmol K⁺',
        '13,6 mmol và 20,0 mmol K⁺',
        '0,9 mmol và 2,6 mmol K⁺',
        '5,0 mmol và 6,0 mmol K⁺',
      ],
      correctOption: '6,8 mmol và 8,0 mmol K⁺',
      explanation:
        'Viên KCl 500 mg cung cấp 6,8 mmol K⁺/viên; viên KCl 600 mg phóng thích chậm (như Kaleorid) cung cấp 8,0 mmol K⁺/viên (không bẻ/nghiền viên).',
    },
    {
      id: 'hypok-c3',
      type: 'true_false',
      category: 'Chế phẩm hỗ trợ',
      prompt:
        'Có thể dùng Panangin (viên ~0,9 mmol K⁺; ống ~2,6 mmol K⁺) làm nguồn chính để bù Kali cho bệnh nhân hạ K⁺ máu mức độ vừa–nặng.',
      correctAnswer: false,
      explanation:
        'SAI. Hàm lượng K⁺ trong Panangin rất thấp (viên ~0,9 mmol, ống ~2,6 mmol), chỉ dùng hỗ trợ nhẹ/dự phòng — KHÔNG dùng làm nguồn chính điều trị hạ K⁺ vừa–nặng.',
    },
    {
      id: 'hypok-c4',
      type: 'mcq',
      category: 'An toàn truyền TM',
      prompt:
        'Giới hạn an toàn chuẩn về nồng độ và tốc độ truyền KCl qua đường tĩnh mạch NGOẠI BIÊN là bao nhiêu?',
      options: [
        'Nồng độ ≤ 40 mmol/L và tốc độ chuẩn ≤ 10 mmol/giờ (pha trong NaCl 0,9%)',
        'Nồng độ ≤ 100 mmol/L và tốc độ ≤ 40 mmol/giờ',
        'Pha trong Glucose 5% và tiêm tĩnh mạch chậm trong 5 phút',
        'Nồng độ ≤ 80 mmol/L và tốc độ ≤ 25 mmol/giờ không cần monitor',
      ],
      correctOption:
        'Nồng độ ≤ 40 mmol/L và tốc độ chuẩn ≤ 10 mmol/giờ (pha trong NaCl 0,9%)',
      explanation:
        'Truyền KCl đường ngoại biên nồng độ > 40 mmol/L gây đau rát và viêm tắc tĩnh mạch; tốc độ > 10 mmol/giờ (13–20 mmol/giờ trong cấp cứu) cần đường trung tâm (CVC/Port-a-cath) và theo dõi monitor ECG liên tục.',
    },
    {
      id: 'hypok-c5',
      type: 'mcq',
      category: 'Hạ Magie & Ung bướu',
      prompt:
        'Bệnh nhân ung thư đại trực tràng đang điều trị Cetuximab (hoặc Cisplatin) bị hạ K⁺ máu kháng trị dù đã bù KCl tích cực. Cần kiểm tra và bù ngay điện giải nào song song?',
      options: [
        'Magie máu (Mg²⁺) — vì hạ Mg²⁺ làm mở kênh ROMK gây thải K⁺ liên tục qua thận',
        'Calci máu (Ca²⁺)',
        'Clo máu (Cl⁻)',
        'Bicarbonate (HCO₃⁻)',
      ],
      correctOption:
        'Magie máu (Mg²⁺) — vì hạ Mg²⁺ làm mở kênh ROMK gây thải K⁺ liên tục qua thận',
      explanation:
        'Cisplatin, Ifosfamide, Cetuximab/Panitumumab và Amphotericin B gây mất Mg²⁺ qua thận; hạ Mg²⁺ dẫn đến hạ K⁺ máu kháng trị trừ khi bù song song MgSO₄.',
    },
    {
      id: 'hypok-c6',
      type: 'mcq',
      category: 'Cấp cứu ECG',
      prompt:
        'Bệnh nhân hạ K⁺ máu cấp cứu (≤ 2,5 mmol/L hoặc < 3,0 dùng Digoxin) KÈM liệt cơ / biến đổi ECG nặng. Phác đồ truyền TM khuyến cáo là:',
      options: [
        'Truyền TM KCl 13–20 mmol/giờ (1–1,5 g/giờ ≈ 1–1,5 ống KCl 10%/giờ) qua CVC/Port + Monitor ECG liên tục, kiểm tra lại K⁺ sau 2–3 giờ',
        'Uống 3 viên KCl 500 mg và kiểm tra lại sau 24 giờ',
        'Tiêm tĩnh mạch trực tiếp 1 ống KCl 10% trong 2 phút',
        'Truyền 2 ống Panangin pha Glucose 5%',
      ],
      correctOption:
        'Truyền TM KCl 13–20 mmol/giờ (1–1,5 g/giờ ≈ 1–1,5 ống KCl 10%/giờ) qua CVC/Port + Monitor ECG liên tục, kiểm tra lại K⁺ sau 2–3 giờ',
      explanation:
        'Hạ K⁺ cấp cứu cần truyền 13–20 mmol/giờ (1–1,5 ống KCl 10%/giờ) qua đường trung tâm kèm monitor ECG liên tục, và tuyệt đối CẤM tiêm trực tiếp KCl.',
    },
    {
      id: 'hypok-c7',
      type: 'true_false',
      category: 'Dịch pha truyền',
      prompt:
        'Khi pha truyền KCl tĩnh mạch cho bệnh nhân hạ K⁺ nặng, nên ưu tiên dung môi NaCl 0,9% thay vì Glucose 5% (tránh kích thích tiết Insulin đẩy K⁺ vào tế bào làm tụt K⁺ thêm).',
      correctAnswer: true,
      explanation:
        'ĐÚNG. Truyền dung dịch chứa Glucose kích thích tiết Insulin nội sinh, kéo K⁺ từ huyết tương vào trong tế bào và có thể làm K⁺ máu hạ sâu hơn ban đầu.',
    },
    {
      id: 'hypok-c8',
      type: 'mcq',
      category: 'Dịch chuyển pH–K⁺',
      prompt:
        'Theo quy tắc dịch chuyển pH–K⁺ (BYT), khi pH máu tăng thêm +0,1 (kiềm máu), nồng độ K⁺ huyết thanh có xu hướng thay đổi như thế nào?',
      options: [
        'Giảm khoảng ~0,4 mmol/L (do K⁺ dịch chuyển vào tế bào)',
        'Tăng khoảng ~0,4 mmol/L',
        'Giảm khoảng ~1,5 mmol/L',
        'Không thay đổi',
      ],
      correctOption: 'Giảm khoảng ~0,4 mmol/L (do K⁺ dịch chuyển vào tế bào)',
      explanation:
        'Kiềm máu (+0,1 pH) đẩy K⁺ vào tế bào làm giảm K⁺ huyết thanh ~0,4 mmol/L; ngược lại toan máu (−0,1 pH) đẩy K⁺ ra ngoài tế bào làm tăng giả K⁺ huyết thanh ~0,4–0,6 mmol/L.',
    },
    {
      id: 'hypok-c9',
      type: 'mcq',
      category: 'Cạm bẫy ung thư',
      prompt:
        'Bệnh nhân bạch cầu cấp/mạn có bạch cầu rất cao (WBC > 50–100 G/L), xét nghiệm K⁺ = 2,4 mmol/L nhưng không có triệu chứng và ECG hoàn toàn bình thường do ống máu để lâu ở nhiệt độ phòng. Hiện tượng này là gì?',
      options: [
        'Giả hạ Kali máu (Pseudohypokalemia — bạch cầu tăng sinh hấp thu K⁺ trong ống nghiệm)',
        'Hội chứng ly giải khối u (TLS)',
        'Hội chứng mất muối qua thận (RSWS)',
        'Toan ống thận typ IV',
      ],
      correctOption:
        'Giả hạ Kali máu (Pseudohypokalemia — bạch cầu tăng sinh hấp thu K⁺ trong ống nghiệm)',
      explanation:
        'Bạch cầu tăng rất cao (> 50–100 G/L) tiếp tục chuyển hóa và hấp thu K⁺ ngay trong ống máu để lâu ở nhiệt độ phòng → gây giả hạ K⁺ máu. Cần lấy máu làm khí máu động mạch đo ngay hoặc đặt ống trên đá.',
    },
    {
      id: 'hypok-c10',
      type: 'mcq',
      category: 'Phân tầng nguy cơ',
      prompt:
        'Ở bệnh nhân có bệnh tim mạch nặng, đang dùng Digoxin hoặc QTc kéo dài, ngưỡng K⁺ máu nào đã được xếp nhóm nguy cơ cao cần bù tích cực?',
      options: ['< 3,0 mmol/L (đích an toàn ≥ 4,0 mmol/L)', '< 2,0 mmol/L', '< 3,8 mmol/L', '< 2,2 mmol/L'],
      correctOption: '< 3,0 mmol/L (đích an toàn ≥ 4,0 mmol/L)',
      explanation:
        'Hạ K⁺ máu làm tăng mạnh độc tính Digoxin và nguy cơ xoắn đỉnh trên nền QTc kéo dài; do đó K⁺ < 3,0 mmol/L ở nhóm này là nguy cơ cao và cần giữ đích K⁺ ≥ 4,0 mmol/L.',
    },
    {
      id: 'hypok-c11',
      type: 'fill_blank',
      category: 'Phân độ hạ K⁺',
      prompt:
        'Hạ Kali máu mức độ NẶNG được xác định khi K⁺ huyết thanh ≤ ______ mmol/L.',
      inputMode: 'numeric',
      expectedNumber: 2.5,
      tolerance: 0.05,
      displayAnswer: '2,5',
      unit: 'mmol/L',
      placeholder: 'VD: 2,5',
      explanation:
        'Phân độ hạ K⁺: Nhẹ (3,0–3,4 mmol/L), Trung bình (2,5–2,9 mmol/L), Nặng (≤ 2,5 mmol/L).',
    },
    {
      id: 'hypok-c12',
      type: 'true_false',
      category: 'Cạm bẫy ung thư',
      prompt:
        'Hội chứng nuôi ăn lại (Refeeding syndrome) ở bệnh nhân ung thư suy kiệt có thể gây hạ K⁺ máu cấp tính do dịch chuyển K⁺ vào tế bào cùng với Insulin và hạ Phospho, hạ Magie.',
      correctAnswer: true,
      explanation:
        'ĐÚNG. Nuôi ăn đột ngột làm tăng tiết Insulin mạnh, kéo ồ ạt K⁺, Phospho và Magie vào trong tế bào (Refeeding syndrome).',
    },
    {
      id: 'hypok-c13',
      type: 'mcq',
      category: 'Theo dõi xét nghiệm',
      prompt:
        'Ở bệnh nhân hạ K⁺ nhẹ–trung bình (2,5–3,4 mmol/L) không uống được và đang truyền TM KCl 20–40 mmol pha trong 1.000 mL NaCl 0,9% tốc độ 10 mmol/giờ, thời điểm xét nghiệm lại K⁺ máu khuyến cáo là:',
      options: [
        'Sau mỗi 40 mmol hoặc sau 4–6 giờ',
        'Sau 48 giờ',
        'Chỉ cần xét nghiệm lại sau 3 ngày',
        'Mỗi 15 phút',
      ],
      correctOption: 'Sau mỗi 40 mmol hoặc sau 4–6 giờ',
      explanation:
        'Theo phác đồ trong app: hạ K⁺ nhẹ uống được kiểm tra lại sau 24h; truyền TM kiểm tra lại sau mỗi 40 mmol hoặc 4–6h; nặng/cấp cứu kiểm tra sau 2–3h.',
    },
    {
      id: 'hypok-c14',
      type: 'true_false',
      category: 'Hướng dẫn dùng thuốc',
      prompt:
        'Có thể bẻ nhỏ hoặc nghiền viên KCl 600 mg phóng thích chậm để dễ nuốt hơn cho bệnh nhân khó nuốt.',
      correctAnswer: false,
      explanation:
        'SAI. Tuyệt đối KHÔNG bẻ hoặc nghiền viên KCl 600 mg phóng thích chậm vì sẽ làm giải phóng ồ ạt KCl gây kích ứng/loét niêm mạc thực quản–dạ dày và tăng K⁺ đột ngột.',
    },
    {
      id: 'hypok-c15',
      type: 'fill_blank',
      category: 'Phân độ hạ K⁺',
      prompt:
        'Hạ Kali máu được chẩn đoán khi nồng độ K⁺ huyết thanh thấp hơn ______ mmol/L.',
      inputMode: 'numeric',
      expectedNumber: 3.5,
      tolerance: 0.05,
      displayAnswer: '3,5',
      unit: 'mmol/L',
      placeholder: 'VD: 3,5',
      explanation:
        'Hạ K⁺ máu được xác định khi K⁺ < 3,5 mmol/L: Nhẹ (3,0–3,4 mmol/L), Trung bình (2,5–2,9 mmol/L), Nặng (≤ 2,5 mmol/L).',
    },
    {
      id: 'hypok-c16',
      type: 'fill_blank',
      category: 'Công thức ước tính',
      prompt:
        'Theo quy tắc ước tính lâm sàng trong app, mỗi ______ mmol KCl bù vào giúp nâng nồng độ K⁺ huyết thanh trung bình khoảng +0,1 mmol/L.',
      inputMode: 'numeric',
      expectedNumber: 10,
      tolerance: 0,
      displayAnswer: '10',
      unit: 'mmol',
      placeholder: 'Nhập số mmol...',
      explanation:
        'Mỗi 10 mmol KCl bù vào nâng K⁺ huyết thanh trung bình +0,1 mmol/L, tương đương công thức: K⁺ cần bù (mmol) = (K⁺ mục tiêu − K⁺ hiện tại) × 100.',
    },
    {
      id: 'hypok-c17',
      type: 'fill_blank',
      category: 'An toàn truyền TM',
      prompt:
        'Khi truyền KCl qua đường tĩnh mạch NGOẠI BIÊN (giới hạn nồng độ ≤ 40 mmol/L), số ống KCl 10% (13,6 mmol/ống) tối đa được pha trong 1 chai 1.000 mL NaCl 0,9% là khoảng ______ ống.',
      inputMode: 'numeric',
      expectedNumber: 3,
      tolerance: 0,
      displayAnswer: '3',
      unit: 'ống',
      placeholder: 'Nhập số ống...',
      explanation:
        'Đường ngoại biên yêu cầu nồng độ pha ≤ 40 mmol/L, tương đương tối đa 3 ống KCl 10% (≈ 40,8 mmol) trong 1.000 mL NaCl 0,9%, hoặc tối đa 1,5 ống trong 500 mL NaCl 0,9%.',
    },
    {
      id: 'hypok-c18',
      type: 'fill_blank',
      category: 'An toàn truyền TM',
      prompt:
        'Nồng độ pha KCl tĩnh mạch tối đa chuẩn khi truyền qua đường tĩnh mạch TRUNG TÂM (CVC / Port-a-cath) là ______ mmol/L (dải chuẩn 40–100 mmol/L).',
      inputMode: 'numeric',
      expectedNumber: 100,
      tolerance: 0,
      displayAnswer: '100',
      unit: 'mmol/L',
      placeholder: 'Nhập nồng độ tối đa...',
      explanation:
        'Đường trung tâm (CVC / Port-a-cath) cho phép nồng độ chuẩn 40–100 mmol/L (tại ICU có monitor ECG có thể pha đậm đặc hơn qua bơm tiêm điện).',
    },
    {
      id: 'hypok-c19',
      type: 'fill_blank',
      category: 'Giới hạn liều 24h',
      prompt:
        'Tổng liều K⁺ bù tối đa trong 24 giờ tại KHOA THƯỜNG (không phải ICU) là ≤ ______ mmol/ngày (tương đương ~7 ống KCl 10%).',
      inputMode: 'numeric',
      expectedNumber: 100,
      tolerance: 0,
      displayAnswer: '100',
      unit: 'mmol/ngày',
      placeholder: 'Nhập trần ngày...',
      explanation:
        'Giới hạn liều tối đa trong 24h tại khoa thường là ≤ 100 mmol/ngày (~7 ống KCl 10%); tại ICU hồi sức có thể lên tới 2–3 mmol/kg/24 giờ kèm chia đợt và kiểm tra K⁺ liên tục.',
    },
    {
      id: 'hypok-c20',
      type: 'fill_blank',
      category: 'An toàn truyền TM',
      prompt:
        'Theo Phác đồ Bộ Y tế Việt Nam, tốc độ truyền KCl cấp cứu tối đa qua đường tĩnh mạch trung tâm (kèm monitor ECG liên tục) là ≤ ______ mmol/giờ (tương đương 2 g KCl/giờ).',
      inputMode: 'numeric',
      expectedNumber: 26,
      tolerance: 1,
      displayAnswer: '26',
      unit: 'mmol/giờ',
      placeholder: 'Nhập tốc độ BYT...',
      explanation:
        'Giới hạn tốc độ cấp cứu đường trung tâm theo BYT là ≤ 26 mmol/giờ (2 g/giờ); tại ICU cấp cứu đặc biệt tối đa 30–40 mmol/giờ bắt buộc monitor ECG liên tục.',
    },
    {
      id: 'hypok-c21',
      type: 'fill_blank',
      category: 'Hạ Magie & Ung bướu',
      prompt:
        'Trong app Hạ Kali máu, ngưỡng nồng độ Magie máu (Mg²⁺) dưới ______ mmol/L sẽ tự động kích hoạt ALERT 2 bắt buộc bù MgSO₄ song song.',
      inputMode: 'numeric',
      expectedNumber: 0.7,
      tolerance: 0.02,
      displayAnswer: '0,7',
      unit: 'mmol/L',
      placeholder: 'VD: 0,7',
      explanation:
        'ALERT 2 kích hoạt bắt buộc kiểm tra & bù Magie khi Mg²⁺ < 0,7 mmol/L, hoặc K⁺ ≤ 2,9 mmol/L, hoặc bệnh nhân đang dùng thuốc mất Mg²⁺ (Cisplatin, Cetuximab, Panitumumab, Ifosfamide, Amphotericin B).',
    },
    {
      id: 'hypok-c22',
      type: 'fill_blank',
      category: 'Suy thận / Thiểu niệu',
      prompt:
        'Ở bệnh nhân hạ K⁺ máu có suy thận nặng / thiểu niệu (eGFR < 30 hoặc nước tiểu < 0,5 mL/kg/giờ), app tự động giảm ______% liều K⁺ khởi đầu để phòng tăng Kali máu nguy hiểm.',
      inputMode: 'numeric',
      expectedNumber: 50,
      tolerance: 0,
      displayAnswer: '50',
      unit: '%',
      placeholder: 'Nhập % giảm liều...',
      explanation:
        'ALERT 5 (Suy thận / Thiểu niệu): giảm 50% liều khởi đầu, khóa tốc độ ≤ 10 mmol/giờ, giới hạn mỗi đợt ≤ 20 mmol và xét nghiệm lại K⁺ ngay sau mỗi 20 mmol.',
    },
    {
      id: 'hypok-c23',
      type: 'fill_blank',
      category: 'Hạ Magie & Ung bướu',
      prompt:
        'Hạ Magie máu làm mất ức chế kênh vận chuyển Kali nào ở ống thận khiến thận thải K⁺ liên tục gây hạ K⁺ máu kháng trị? (Nhập tên viết tắt 4 chữ cái của kênh): ______.',
      inputMode: 'text',
      acceptedTexts: ['ROMK', 'kenh ROMK', 'kênh ROMK'],
      displayAnswer: 'ROMK',
      placeholder: 'Nhập tên kênh (4 chữ cái)...',
      explanation:
        'Magie nội bào bình thường ức chế kênh ROMK ở tế bào ống thận; khi hạ Mg²⁺, kênh ROMK mở liên tục gây mất K⁺ không kiểm soát qua nước tiểu cho tới khi bù đủ MgSO₄.',
    },
    {
      id: 'hypok-c24',
      type: 'true_false',
      category: 'Hạ Magie & Ung bướu',
      prompt:
        'Ở bệnh nhân hạ K⁺ kèm hạ Mg²⁺ máu, nên pha chung ống MgSO₄ vào cùng 1 chai NaCl 0,9% đang pha KCl để truyền đồng thời cho thuận tiện.',
      correctAnswer: false,
      explanation:
        'SAI. Phác đồ trong app nhấn mạnh KHÔNG pha chung chai MgSO₄ với KCl; phải pha loãng riêng MgSO₄ 1–2 g truyền TM trong 30–60 phút trước hoặc song song qua đường truyền thích hợp.',
    },
    {
      id: 'hypok-c25',
      type: 'true_false',
      category: 'An toàn truyền TM',
      prompt:
        'Trong trường hợp hạ K⁺ máu cấp cứu đe dọa tính mạng có xoắn đỉnh, có thể tiêm tĩnh mạch trực tiếp thật chậm 1 ống KCl 10% đậm đặc trong 3 phút để cứu mạng bệnh nhân.',
      correctAnswer: false,
      explanation:
        'SAI — CẢNH BÁO ĐỎ TUYỆT ĐỐI (ALERT 1)! KCl đậm đặc là thuốc nguy cơ cao — TUYỆT ĐỐI CẤM tiêm tĩnh mạch trực tiếp trong mọi tình huống vì gây ngừng tim tức thì; bắt buộc pha loãng và kiểm soát qua bơm tiêm điện / máy truyền dịch.',
    },
    {
      id: 'hypok-c26',
      type: 'true_false',
      category: 'Dịch chuyển pH–K⁺',
      prompt:
        'Ở bệnh nhân toan chuyển hóa nặng (như DKA hoặc tiêu chảy mất bicarbonate), K⁺ máu đo được có thể trông bình thường hoặc chỉ hạ nhẹ, nhưng dự trữ K⁺ toàn cơ thể đã cạn kiệt và sẽ tụt sâu rất nhanh khi điều chỉnh toan hoặc truyền Insulin.',
      correctAnswer: true,
      explanation:
        'ĐÚNG. Toan máu (−0,1 pH) đẩy K⁺ từ tế bào ra ngoài làm tăng giả K⁺ huyết thanh ~0,4–0,6 mmol/L; khi kiềm hóa / truyền Insulin, K⁺ ùa ngược vào tế bào gây hạ K⁺ nặng đột ngột.',
    },
    {
      id: 'hypok-c27',
      type: 'true_false',
      category: 'Chia đợt an toàn',
      prompt:
        'Khi tính tổng lượng K⁺ cần bù ước tính là 70 mmol ở bệnh nhân chức năng thận bình thường, nên pha và truyền liền một đợt 70 mmol liên tục rồi mới kiểm tra lại K⁺ máu.',
      correctAnswer: false,
      explanation:
        'SAI. Quy tắc chia đợt an toàn: nếu K⁺ cần bù > 40 mmol, bắt buộc chia thành nhiều đợt 20–40 mmol/đợt và xét nghiệm lại K⁺ máu sau mỗi đợt 40 mmol trước khi quyết định bù tiếp.',
    },
    {
      id: 'hypok-c28',
      type: 'true_false',
      category: 'Liên kết Hạ Natri máu',
      prompt:
        'Nếu bệnh nhân đồng thời bị hạ Kali máu và hạ Natri máu, việc bù KCl sẽ làm tăng Na⁺ máu tương đương bù NaCl, do đó bắt buộc cộng [K⁺] pha dịch vào công thức Adrogué–Madias để tránh vượt trần ODS.',
      correctAnswer: true,
      explanation:
        'ĐÚNG (ALERT 6). Bù K⁺ làm tăng áp lực thẩm thấu tương đương bù Na⁺; quên tính lượng KCl bù vào công thức hạ Na⁺ máu rất dễ đẩy Na⁺ tăng vọt vượt trần ODS.',
    },
    {
      id: 'hypok-c29',
      type: 'mcq',
      category: 'Lâm sàng & ECG',
      prompt:
        'Biểu hiện lâm sàng và biến đổi điện tâm đồ (ECG) đặc trưng của Hạ Kali máu mức độ TRUNG BÌNH (2,5–2,9 mmol/L) là:',
      options: [
        'Mệt mỏi, chuột rút, táo bón/chướng bụng; ECG có sóng T dẹt và đoạn ST chênh xuống',
        'Sóng T cao nhọn đối xứng và phức bộ QRS giãn rộng hình sin',
        'Thường hoàn toàn không có biến đổi ECG và không cần kiểm tra Mg²⁺',
        'Khoảng QT ngắn lại kèm đoạn ST chênh lên hình vòm',
      ],
      correctOption:
        'Mệt mỏi, chuột rút, táo bón/chướng bụng; ECG có sóng T dẹt và đoạn ST chênh xuống',
      explanation:
        'Hạ K⁺ trung bình (2,5–2,9 mmol/L) thường gây mệt mỏi, chuột rút, táo bón/chướng bụng với hình ảnh ECG kinh điển là sóng T dẹt, ST chênh xuống (và bắt đầu chỉ định kiểm tra Mg²⁺ máu).',
    },
    {
      id: 'hypok-c30',
      type: 'mcq',
      category: 'Lâm sàng & ECG',
      prompt:
        'Các biến đổi ECG và biểu hiện lâm sàng đe dọa tính mạng đặc trưng của Hạ Kali máu mức độ NẶNG (≤ 2,5 mmol/L) bao gồm:',
      options: [
        'Sóng U rõ, QT kéo dài, nhịp nhanh thất, xoắn đỉnh; yếu/liệt cơ (kể cả cơ hô hấp), tiêu cơ vân',
        'Sóng T cao nhọn, mất sóng P và nhịp chậm xoang nhẹ',
        'Chỉ tăng nhẹ huyết áp tâm thu, ECG luôn bình thường',
        'Sóng delta và khoảng PR ngắn',
      ],
      correctOption:
        'Sóng U rõ, QT kéo dài, nhịp nhanh thất, xoắn đỉnh; yếu/liệt cơ (kể cả cơ hô hấp), tiêu cơ vân',
      explanation:
        'Hạ K⁺ nặng ≤ 2,5 mmol/L (hoặc < 3,0 dùng Digoxin) có nguy cơ liệt cơ hô hấp, tiêu cơ vân và biến đổi ECG nặng: sóng U nổi rõ, kéo dài QT, nhịp nhanh thất và xoắn đỉnh.',
    },
    {
      id: 'hypok-c31',
      type: 'mcq',
      category: 'Hạ Magie & Ung bướu',
      prompt:
        'Phác đồ thực hành bù Magie (MgSO₄) khuyến cáo trong app cho bệnh nhân hạ K⁺ kèm hạ Mg²⁺ máu là:',
      options: [
        'MgSO₄ 1–2 g pha loãng truyền TM trong 30–60 phút trước hoặc song song KCl (không pha chung chai; giảm 50% liều và theo dõi phản xạ gân xương nếu suy thận)',
        'Tiêm tĩnh mạch nhanh MgSO₄ 10 g trong 2 phút chung dây với KCl',
        'Chỉ uống 1 viên Panangin/ngày là đủ bù Magie nặng',
        'Truyền MgSO₄ 4 g/giờ liên tục không cần chỉnh liều ở bệnh nhân suy thận',
      ],
      correctOption:
        'MgSO₄ 1–2 g pha loãng truyền TM trong 30–60 phút trước hoặc song song KCl (không pha chung chai; giảm 50% liều và theo dõi phản xạ gân xương nếu suy thận)',
      explanation:
        'Phác đồ bù MgSO₄ thực hành: 1–2 g pha loãng truyền TM trong 30–60 phút trước hoặc song song với KCl (không pha chung chai với KCl); giảm 50% liều và theo dõi phản xạ gân xương nếu có suy thận.',
    },
    {
      id: 'hypok-c32',
      type: 'mcq',
      category: 'Cấp cứu ECG',
      prompt:
        'Khi bệnh nhân hạ K⁺ nặng có biến đổi ECG kéo dài QTc hoặc xuất hiện XOẮN ĐỈNH (Torsades de Pointes), thuốc nào cần truyền tĩnh mạch chậm song song với bù KCl cấp cứu và monitor ECG?',
      options: [
        'MgSO₄ 2 g truyền tĩnh mạch chậm',
        'Calci Gluconate 10% 1 ống tiêm nhanh để làm ngắn QTc ngay',
        'Glucose 5% + 10 đơn vị Insulin nhanh',
        'Furosemide 40 mg tiêm tĩnh mạch',
      ],
      correctOption: 'MgSO₄ 2 g truyền tĩnh mạch chậm',
      explanation:
        'Trong hạ K⁺ nặng kèm QTc kéo dài / xoắn đỉnh, bắt buộc bổ sung MgSO₄ 2 g TM chậm song song với truyền KCl cấp cứu 13–20 mmol/giờ và theo dõi monitor ECG liên tục.',
    },
    {
      id: 'hypok-c33',
      type: 'mcq',
      category: 'Hạ Magie & Ung bướu',
      prompt:
        'Nhóm trường hợp nào sau đây ĐỀU kích hoạt chỉ định bắt buộc kiểm tra và bù Magie máu (ALERT 2) trong app Hạ Kali máu?',
      options: [
        'Mọi ca K⁺ ≤ 2,9 mmol/L, HOẶC Mg²⁺ < 0,7 mmol/L, HOẶC bệnh nhân ung thư dùng Cisplatin / Cetuximab / Panitumumab / Ifosfamide / Amphotericin B, HOẶC có kéo dài QTc / xoắn đỉnh',
        'Chỉ khi K⁺ < 2,0 mmol/L và có liệt tứ chi',
        'Chỉ khi bệnh nhân đang dùng thuốc lợi tiểu giữ Kali',
        'Chỉ khi bệnh nhân bị tăng Kali máu kèm suy thận',
      ],
      correctOption:
        'Mọi ca K⁺ ≤ 2,9 mmol/L, HOẶC Mg²⁺ < 0,7 mmol/L, HOẶC bệnh nhân ung thư dùng Cisplatin / Cetuximab / Panitumumab / Ifosfamide / Amphotericin B, HOẶC có kéo dài QTc / xoắn đỉnh',
      explanation:
        'Tab ECG & Magie nêu rõ 4 nhóm bắt buộc kiểm tra/bù Mg²⁺: K⁺ ≤ 2,9 mmol/L, Mg²⁺ < 0,7 mmol/L, dùng thuốc độc ống thận gây mất Mg²⁺, hoặc có kéo dài QTc / loạn nhịp thất / xoắn đỉnh.',
    },
    {
      id: 'hypok-c34',
      type: 'mcq',
      category: 'Phác đồ đường uống',
      prompt:
        'Phác đồ ưu tiên và thời điểm xét nghiệm lại cho bệnh nhân Hạ K⁺ mức độ NHẸ (3,0–3,4 mmol/L), không triệu chứng và uống được là:',
      options: [
        'KCl đường uống 20–40 mmol/ngày chia 2–3 lần sau ăn (3–6 viên KCl 500 mg/ngày); xét nghiệm lại K⁺ sau 24 giờ',
        'Truyền tĩnh mạch KCl 20 mmol/giờ qua CVC; xét nghiệm lại sau 1 giờ',
        'Uống 100 mmol KCl một lần duy nhất lúc đói; xét nghiệm lại sau 7 ngày',
        'Truyền 2 ống Panangin pha Glucose 5%; không cần xét nghiệm lại',
      ],
      correctOption:
        'KCl đường uống 20–40 mmol/ngày chia 2–3 lần sau ăn (3–6 viên KCl 500 mg/ngày); xét nghiệm lại K⁺ sau 24 giờ',
      explanation:
        'Hạ K⁺ nhẹ (3,0–3,4 mmol/L) uống được ưu tiên KCl uống 20–40 mmol/ngày chia 2–3 lần (3–6 viên KCl 500 mg/ngày) và kiểm tra lại K⁺ sau 24 giờ.',
    },
    {
      id: 'hypok-c35',
      type: 'mcq',
      category: 'Phác đồ đường uống',
      prompt:
        'Phác đồ ưu tiên cho bệnh nhân Hạ K⁺ mức độ TRUNG BÌNH (2,5–2,9 mmol/L), không có triệu chứng nặng và vẫn uống được là:',
      options: [
        'KCl đường uống 40–80 mmol/ngày chia nhỏ (20 mmol mỗi 4–6 giờ) sau ăn (hoặc IV nếu mất nhiều); xét nghiệm lại K⁺ sau 4–6 giờ',
        'KCl uống 10 mmol/ngày; xét nghiệm lại sau 72 giờ',
        'Bắt buộc đặt catheter trung tâm truyền 26 mmol/giờ ngay lập tức',
        'Chỉ điều chỉnh chế độ ăn giàu chuối, không cần dùng KCl',
      ],
      correctOption:
        'KCl đường uống 40–80 mmol/ngày chia nhỏ (20 mmol mỗi 4–6 giờ) sau ăn (hoặc IV nếu mất nhiều); xét nghiệm lại K⁺ sau 4–6 giờ',
      explanation:
        'Hạ K⁺ trung bình (2,5–2,9 mmol/L) uống được không triệu chứng nặng dùng KCl uống 40–80 mmol/ngày chia nhỏ 20 mmol mỗi 4–6 giờ (hoặc IV nếu đang mất nhiều) và kiểm tra lại sau 4–6 giờ.',
    },
    {
      id: 'hypok-c36',
      type: 'mcq',
      category: 'Phác đồ nặng',
      prompt:
        'Ở bệnh nhân Hạ K⁺ mức độ NẶNG (≤ 2,5 mmol/L) nhưng CHƯA có liệt cơ hay biến đổi ECG nặng, phác đồ khuyến cáo và thời điểm xét nghiệm lại K⁺ là:',
      options: [
        'Truyền TM KCl 10 mmol/giờ (và/hoặc uống KCl 10–20 mmol mỗi 2–3 giờ nếu uống được; không cộng dồn quá liều); xét nghiệm lại K⁺ sau 2–4 giờ',
        'Chỉ uống 2 viên KCl 500 mg/ngày và kiểm tra lại sau 24 giờ',
        'Tiêm TM chậm 1 ống KCl 10% mỗi 30 phút',
        'Truyền KCl 40 mmol/giờ qua đường tĩnh mạch ngoại biên nhỏ',
      ],
      correctOption:
        'Truyền TM KCl 10 mmol/giờ (và/hoặc uống KCl 10–20 mmol mỗi 2–3 giờ nếu uống được; không cộng dồn quá liều); xét nghiệm lại K⁺ sau 2–4 giờ',
      explanation:
        'Hạ K⁺ ≤ 2,5 mmol/L chưa có liệt cơ/loạn nhịp nặng: truyền TM KCl 10 mmol/giờ (có thể phối hợp uống 10–20 mmol mỗi 2–3h nếu uống được nhưng tránh cộng dồn quá liều) và kiểm tra lại K⁺ sau 2–4 giờ.',
    },
    {
      id: 'hypok-c37',
      type: 'mcq',
      category: 'Cấp cứu ECG',
      prompt:
        'Trong phác đồ cấp cứu Hạ K⁺ nặng kèm liệt cơ hoặc ECG nặng (truyền TM KCl 13–20 mmol/giờ qua CVC/Port + monitor ECG), đợt truyền cấp cứu kéo dài bao lâu và mục tiêu K⁺ cấp cứu ban đầu là gì?',
      options: [
        'Truyền liên tục trong 3 giờ, xét nghiệm lại sau 2–3 giờ; mục tiêu nâng nhanh qua ngưỡng nguy hiểm > 3,0 mmol/L rồi duy trì 3,5–4,5 mmol/L',
        'Truyền liên tục 24 giờ không nghỉ cho tới khi K⁺ đạt 5,0 mmol/L',
        'Truyền trong 30 phút rồi dừng hoàn toàn không cần kiểm tra K⁺',
        'Truyền trong 12 giờ với mục tiêu duy nhất là ≥ 2,8 mmol/L',
      ],
      correctOption:
        'Truyền liên tục trong 3 giờ, xét nghiệm lại sau 2–3 giờ; mục tiêu nâng nhanh qua ngưỡng nguy hiểm > 3,0 mmol/L rồi duy trì 3,5–4,5 mmol/L',
      explanation:
        'Phác đồ cấp cứu: truyền TM 13–20 mmol/giờ (~1–1,5 ống KCl 10%/giờ) liên tục trong 3 giờ, xét nghiệm lại K⁺ sau 2–3 giờ; đích cấp cứu là vượt nhanh ngưỡng nguy hiểm > 3,0 mmol/L rồi hạ tốc độ duy trì 3,5–4,5 mmol/L.',
    },
    {
      id: 'hypok-c38',
      type: 'mcq',
      category: 'Giới hạn ICU & CVC',
      prompt:
        'Tại khoa Hồi sức (ICU) khi có đường truyền trung tâm (CVC/Port-a-cath) và monitor ECG liên tục, tốc độ truyền cấp cứu tối đa và tổng liều K⁺ tối đa trong 24 giờ theo cân nặng lần lượt là:',
      options: [
        'Tốc độ cấp cứu ICU tối đa 30–40 mmol/giờ (BYT ≤ 26 mmol/giờ); tổng liều 24h tối đa 2–3 mmol/kg/24 giờ',
        'Tốc độ tối đa 10 mmol/giờ; tổng liều 24h tối đa 40 mmol/ngày',
        'Tốc độ tối đa 80 mmol/giờ; không có giới hạn tổng liều 24 giờ',
        'Tốc độ tối đa 5 mmol/giờ; tổng liều 24h tối đa 0,5 mmol/kg/24 giờ',
      ],
      correctOption:
        'Tốc độ cấp cứu ICU tối đa 30–40 mmol/giờ (BYT ≤ 26 mmol/giờ); tổng liều 24h tối đa 2–3 mmol/kg/24 giờ',
      explanation:
        'Theo bảng giới hạn an toàn: CVC chuẩn 10–20 mmol/giờ, cấp cứu BYT ≤ 26 mmol/giờ (2 g/giờ), ICU cấp cứu tối đa 30–40 mmol/giờ kèm monitor ECG liên tục; tổng liều 24h tại ICU tối đa 2–3 mmol/kg/ngày (chia đợt kiểm tra K⁺ liên tục).',
    },
    {
      id: 'hypok-c39',
      type: 'mcq',
      category: 'An toàn truyền TM',
      prompt:
        'Yêu cầu bắt buộc khi tốc độ truyền KCl tĩnh mạch vượt quá > 10 mmol/giờ là gì?',
      options: [
        'Bắt buộc mắc Monitor ECG liên tục; ưu tiên CVC/Port (nếu bắt buộc truyền ngoại biên cấp cứu 10–20 mmol/giờ phải dùng tĩnh mạch lớn và theo dõi sát dấu viêm tắc/hoại tử)',
        'Chỉ cần đo mạch ngoại biên mỗi 4 giờ một lần',
        'Pha KCl trong Glucose 5% để giảm đau tĩnh mạch',
        'Cho phép truyền nhanh qua kim luồn nhỏ ở mu bàn tay không cần monitor',
      ],
      correctOption:
        'Bắt buộc mắc Monitor ECG liên tục; ưu tiên CVC/Port (nếu bắt buộc truyền ngoại biên cấp cứu 10–20 mmol/giờ phải dùng tĩnh mạch lớn và theo dõi sát dấu viêm tắc/hoại tử)',
      explanation:
        'Mọi tốc độ truyền KCl > 10 mmol/giờ đều kích hoạt yêu cầu mắc Monitor ECG liên tục; ưu tiên tuyệt đối đường trung tâm (hoặc tĩnh mạch lớn nếu cấp cứu ngoại biên 10–20 mmol/giờ).',
    },
    {
      id: 'hypok-c40',
      type: 'mcq',
      category: 'An toàn truyền TM',
      prompt:
        'Nếu chỉ dùng chai NaCl 0,9% thể tích 500 mL để truyền KCl qua đường tĩnh mạch NGOẠI BIÊN (giới hạn nồng độ ≤ 40 mmol/L), số ống KCl 10% (13,6 mmol/ống) tối đa được pha vào chai này là:',
      options: [
        'Tối đa 1,5 ống KCl 10% (≈ 20 mmol trong 500 mL = 40 mmol/L)',
        'Tối đa 3 ống KCl 10% (≈ 40,8 mmol trong 500 mL)',
        'Tối đa 5 ống KCl 10% (≈ 68 mmol trong 500 mL)',
        'Tối đa 4 ống KCl 10% (≈ 54,4 mmol trong 500 mL)',
      ],
      correctOption: 'Tối đa 1,5 ống KCl 10% (≈ 20 mmol trong 500 mL = 40 mmol/L)',
      explanation:
        'Với chai 500 mL, nồng độ ≤ 40 mmol/L tương ứng tối đa 20 mmol K⁺ ≈ 1,5 ống KCl 10%. Nếu pha 3 ống (40,8 mmol) trong 500 mL thì nồng độ lên tới ~81,6 mmol/L, vượt xa trần ngoại biên!',
    },
    {
      id: 'hypok-c41',
      type: 'mcq',
      category: 'Suy thận / Thiểu niệu',
      prompt:
        'Theo ALERT 5 trong app Hạ Kali máu, bộ quy tắc điều chỉnh đầy đủ cho bệnh nhân có Suy thận nặng / Thiểu niệu (eGFR < 30 hoặc nước tiểu < 0,5 mL/kg/giờ) là:',
      options: [
        'Giảm 50% liều khởi đầu, khóa tốc độ ≤ 10 mmol/giờ, giới hạn mỗi đợt ≤ 20 mmol, xác nhận có nước tiểu (≥ 0,5 mL/kg/giờ) và XN lại K⁺ ngay sau mỗi 20 mmol',
        'Giữ nguyên liều chuẩn nhưng kéo dài thời gian xét nghiệm lại lên 24 giờ',
        'Tăng gấp đôi liều KCl vì bệnh nhân suy thận kém hấp thu Kali',
        'Truyền tốc độ 20 mmol/giờ qua đường trung tâm để nhanh hoàn tất trước lọc máu',
      ],
      correctOption:
        'Giảm 50% liều khởi đầu, khóa tốc độ ≤ 10 mmol/giờ, giới hạn mỗi đợt ≤ 20 mmol, xác nhận có nước tiểu (≥ 0,5 mL/kg/giờ) và XN lại K⁺ ngay sau mỗi 20 mmol',
      explanation:
        'Suy thận nặng / thiểu niệu có nguy cơ cao vọt sang tăng K⁺ máu đe dọa ngừng tim; app tự động giảm 50% liều, khóa tốc độ ≤ 10 mmol/giờ, giới hạn đợt ≤ 20 mmol và nhắc kiểm tra K⁺ sau mỗi 20 mmol.',
    },
    {
      id: 'hypok-c42',
      type: 'mcq',
      category: 'Cạm bẫy ung thư',
      prompt:
        'Thuốc điều trị ung thư tuyến tiền liệt Abiraterone gây hạ Kali máu (thường kèm tăng huyết áp và giữ muối nước) thông qua cơ chế đặc trưng nào?',
      options: [
        'Gây dư thừa mineralocorticoid (tương tự cường aldosterone) làm tăng thải K⁺ qua thận',
        'Gây tiêu chảy nặng làm mất K⁺ qua đường tiêu hóa',
        'Kích thích tăng tiết Insulin mạnh đẩy K⁺ vào trong tế bào',
        'Gây giả hạ K⁺ máu trong ống nghiệm giống bệnh bạch cầu',
      ],
      correctOption:
        'Gây dư thừa mineralocorticoid (tương tự cường aldosterone) làm tăng thải K⁺ qua thận',
      explanation:
        'Abiraterone ức chế CYP17 gây tăng phản ứng mineralocorticoid, dẫn đến mất K⁺ qua thận kèm tăng huyết áp — là một nguyên nhân ung thư học kinh điển trong nhóm mất K⁺ qua thận.',
    },
    {
      id: 'hypok-c43',
      type: 'mcq',
      category: 'Thuốc kéo dài QTc',
      prompt:
        'Nhóm thuốc ung thư và hỗ trợ nào sau đây được liệt kê trong app là thuốc kéo dài khoảng QTc (làm tăng mạnh nguy cơ xoắn đỉnh khi hạ K⁺, buộc nâng mục tiêu K⁺ ≥ 4,0 mmol/L)?',
      options: [
        'Ribociclib, Arsenic trioxide, các thuốc TKI, Ondansetron liều cao',
        'Paracetamol, Vitamin B12 và Acid folic',
        'Spironolactone, Amiloride và Enalapril',
        'Albumin 20%, NaCl 0,9% và Ringer Lactate',
      ],
      correctOption: 'Ribociclib, Arsenic trioxide, các thuốc TKI, Ondansetron liều cao',
      explanation:
        'Ribociclib, Arsenic trioxide, các thuốc đích TKI và thuốc chống nôn Ondansetron liều cao đều kéo dài QTc — khi dùng các thuốc này phải giữ đích K⁺ ≥ 4,0 mmol/L và Mg²⁺ bình thường.',
    },
    {
      id: 'hypok-c44',
      type: 'mcq',
      category: 'Cạm bẫy ung thư',
      prompt:
        'Khi nghi ngờ Giả hạ Kali máu (Pseudohypokalemia) ở bệnh nhân bạch cầu cấp/mạn có bạch cầu rất cao (WBC > 50–100 G/L) và ECG hoàn toàn bình thường, hành động ĐÚNG trước khi bù KCl là:',
      options: [
        'Đối chiếu ECG và kiểm tra lại ngay bằng khí máu động mạch hoặc mẫu máu tách huyết tương tức thì (tránh truyền KCl ồ ạt gây tăng K⁺ nguy hiểm)',
        'Truyền ngay 40 mmol KCl trong 2 giờ rồi mới xét nghiệm lại',
        'Để ống máu tĩnh mạch ở nhiệt độ phòng thêm 2 giờ để đối chứng',
        'Tiêm ngay MgSO₄ 4 g và Furosemide 40 mg',
      ],
      correctOption:
        'Đối chiếu ECG và kiểm tra lại ngay bằng khí máu động mạch hoặc mẫu máu tách huyết tương tức thì (tránh truyền KCl ồ ạt gây tăng K⁺ nguy hiểm)',
      explanation:
        'Vì K⁺ thật trong cơ thể bệnh nhân vẫn bình thường, truyền KCl ồ ạt do tin vào kết quả giả hạ K⁺ có thể gây tăng K⁺ máu đe dọa tính mạng; phải đo ngay bằng khí máu động mạch hoặc tách huyết tương tức thì.',
    },
    {
      id: 'hypok-c45',
      type: 'mcq',
      category: 'Dịch chuyển pH–K⁺',
      prompt:
        'Theo quy tắc hiệu chỉnh tham khảo theo pH máu động mạch (BYT), khi bệnh nhân bị TOAN MÁU (mỗi khi pH giảm −0,1 đơn vị), nồng độ K⁺ huyết thanh đo được có xu hướng thay đổi như thế nào?',
      options: [
        'Tăng giả tạo khoảng +0,4 đến +0,6 mmol/L (do K⁺ dịch chuyển từ trong tế bào ra ngoại bào)',
        'Giảm khoảng −0,4 mmol/L',
        'Tăng khoảng +2,0 mmol/L',
        'Hoàn toàn không chịu ảnh hưởng bởi pH máu',
      ],
      correctOption:
        'Tăng giả tạo khoảng +0,4 đến +0,6 mmol/L (do K⁺ dịch chuyển từ trong tế bào ra ngoại bào)',
      explanation:
        'Quy tắc BYT: kiềm máu (+0,1 pH) → K⁺ giảm ~0,4 mmol/L; toan máu (−0,1 pH) → K⁺ tăng giả tạo ~0,4–0,6 mmol/L (dự trữ K⁺ thật trong cơ thể thấp hơn con số đo được).',
    },
    {
      id: 'hypok-c46',
      type: 'mcq',
      category: 'Nguyên nhân',
      prompt:
        '4 nhóm nguyên nhân chính gây Hạ Kali máu được hệ thống hóa trong Tab Nguyên nhân & Ung bướu của app gồm:',
      options: [
        'Mất qua thận, Mất qua tiêu hóa, Dịch chuyển vào tế bào và Nhập không đủ',
        'Giảm thể tích, Đẳng thể tích, Tăng thể tích và Giả hạ Kali',
        'Tăng sinh tủy, Ly giải khối u, Suy thận cấp và Suy gan',
        'Cấp tính, Bán cấp, Mạn tính và Tái phát',
      ],
      correctOption:
        'Mất qua thận, Mất qua tiêu hóa, Dịch chuyển vào tế bào và Nhập không đủ',
      explanation:
        'Bốn nhóm cơ chế bệnh sinh kinh điển của hạ K⁺ máu là: mất qua thận, mất qua đường tiêu hóa, dịch chuyển K⁺ vào tế bào và nhập không đủ.',
    },
    {
      id: 'hypok-c47',
      type: 'mcq',
      category: 'Nguyên nhân',
      prompt:
        'Tập hợp nào sau đây GỒM TOÀN BỘ các nguyên nhân gây hạ Kali máu theo cơ chế DỊCH CHUYỂN VÀO TẾ BÀO?',
      options: [
        'Insulin, truyền Glucose, kiềm máu, chủ vận β2 (salbutamol), hạ thân nhiệt, liệt chu kỳ Westphal, Refeeding syndrome, điều trị thiếu B12/acid folic',
        'Furosemide, Thiazide, Cisplatin và Amphotericin B',
        'Nôn ói, dẫn lưu dạ dày, tiêu chảy nặng và mở thông hồi tràng',
        'Toan ống thận typ I/II, hội chứng Cushing và cường aldosterone',
      ],
      correctOption:
        'Insulin, truyền Glucose, kiềm máu, chủ vận β2 (salbutamol), hạ thân nhiệt, liệt chu kỳ Westphal, Refeeding syndrome, điều trị thiếu B12/acid folic',
      explanation:
        'Nhóm dịch chuyển K⁺ vào tế bào gồm Insulin, truyền Glucose, kiềm máu, chủ vận β2 (salbutamol), hạ thân nhiệt, liệt chu kỳ Westphal, hội chứng nuôi ăn lại (Refeeding) và điều trị thiếu vitamin B12 / acid folic.',
    },
    {
      id: 'hypok-c48',
      type: 'mcq',
      category: 'Hướng dẫn dùng thuốc',
      prompt:
        'Cách uống đúng đối với viên KCl 500 mg (6,8 mmol/viên) để đảm bảo an toàn và giảm tối đa kích ứng niêm mạc dạ dày–thực quản là:',
      options: [
        'Uống nguyên viên sau ăn với nhiều nước, chia nhỏ thành 2–3 lần/ngày (hoặc tối đa 20 mmol mỗi 4–6 giờ)',
        'Nhai nát viên thuốc uống lúc bụng đói trước bữa sáng với ít nước',
        'Uống dồn toàn bộ 10 viên cùng lúc trước khi đi ngủ',
        'Hòa tan viên uống rồi tiêm tĩnh mạch chậm',
      ],
      correctOption:
        'Uống nguyên viên sau ăn với nhiều nước, chia nhỏ thành 2–3 lần/ngày (hoặc tối đa 20 mmol mỗi 4–6 giờ)',
      explanation:
        'KCl đường uống dễ gây kích ứng/loét niêm mạc tiêu hóa nên phải uống nguyên viên sau ăn với nhiều nước và chia nhỏ liều trong ngày.',
    },
    {
      id: 'hypok-c49',
      type: 'mcq',
      category: 'Ung bướu',
      prompt:
        'Ngoài các thuốc độc ống thận gây hạ Magie (Cisplatin, Ifosfamide, Cetuximab, Amphotericin B), những nguyên nhân ung thư học nào sau đây cũng gây MẤT KALI QUA THẬN?',
      options: [
        'Abiraterone, u thận và hội chứng tiết ACTH lạc chỗ (Cushing cận ung thư)',
        'Viêm niêm mạc miệng và tắc nghẽn thực quản do u',
        'Xạ trị vùng bụng–chậu gây viêm niêm mạc ruột tiêu chảy',
        'Bệnh bạch cầu mạn có WBC > 100 G/L để mẫu máu lâu',
      ],
      correctOption:
        'Abiraterone, u thận và hội chứng tiết ACTH lạc chỗ (Cushing cận ung thư)',
      explanation:
        'Bảng nguyên nhân ung thư học xếp Abiraterone, u thận và hội chứng ACTH lạc chỗ (Cushing cận ung thư) vào nhóm mất K⁺ qua thận bên cạnh các thuốc độc ống thận gây mất Mg²⁺.',
    },
    {
      id: 'hypok-c50',
      type: 'mcq',
      category: 'Tính pha & tốc độ IV',
      prompt:
        'Bệnh nhân cần truyền 1 đợt 30 mmol KCl qua đường tĩnh mạch NGOẠI BIÊN (giới hạn ≤ 40 mmol/L và ≤ 10 mmol/giờ). Thể tích NaCl 0,9% tối thiểu theo công thức và thời gian truyền tối thiểu lần lượt là:',
      options: [
        'Thể tích tối thiểu = (30 / 40) × 1.000 = 750 mL (thực hành pha chai 1.000 mL NaCl 0,9%); thời gian truyền tối thiểu = 30 / 10 = 3 giờ',
        'Thể tích tối thiểu = 250 mL NaCl 0,9%; thời gian truyền tối thiểu = 1 giờ',
        'Thể tích tối thiểu = 500 mL NaCl 0,9%; thời gian truyền tối thiểu = 1,5 giờ',
        'Thể tích tối thiểu = 100 mL Glucose 5%; thời gian truyền tối thiểu = 30 phút',
      ],
      correctOption:
        'Thể tích tối thiểu = (30 / 40) × 1.000 = 750 mL (thực hành pha chai 1.000 mL NaCl 0,9%); thời gian truyền tối thiểu = 30 / 10 = 3 giờ',
      explanation:
        'Áp dụng công thức mục 4.3: V tối thiểu ngoại biên = (Liều đợt / 40) × 1.000 = 750 mL (chọn chai chuẩn 1.000 mL NaCl 0,9%); T tối thiểu = Liều đợt / 10 = 3 giờ (tốc độ máy ≈ 333 mL/giờ).',
    },
  ],
  generators: [
    // Dynamic 1: KCl 10% ampoule conversion
    (rng, seedTag) => {
      const targetMmol = pickRandom([27, 40, 54, 68, 82], rng);
      const ampoules = Math.round((targetMmol / KCL_10_PCT_AMPOULE_MMOL) * 10) / 10;
      return {
        id: `hypok-dyn-amp-${seedTag}`,
        type: 'fill_blank',
        category: 'Quy đổi ống KCl 10%',
        isDynamic: true,
        prompt: `Bệnh nhân cần bù ${targetMmol} mmol K⁺ qua đường tĩnh mạch. Biết 1 ống KCl 10% (10 mL) = 13,6 mmol K⁺, lượng này tương đương khoảng bao nhiêu ống KCl 10%? (Làm tròn 1 chữ số thập phân)`,
        inputMode: 'numeric',
        expectedNumber: ampoules,
        tolerance: 0.2,
        displayAnswer: formatViNumber(ampoules, 1),
        unit: 'ống',
        placeholder: 'VD: 3,0',
        explanation: `Số ống KCl 10% = ${targetMmol} / 13,6 ≈ ${formatViNumber(ampoules, 1)} ống (nhớ pha loãng trong NaCl 0,9%, không vượt 40 mmol/L ở đường ngoại biên).`,
      };
    },

    // Dynamic 2: Oral KCl 500 mg / 600 mg tablet conversion
    (rng, seedTag) => {
      const is600 = rng() < 0.5;
      const unitMmol = is600 ? KCL_600MG_MMOL : KCL_500MG_MMOL;
      const tabName = is600 ? 'KCl 600 mg (8,0 mmol/viên)' : 'KCl 500 mg (6,8 mmol/viên)';
      const tabs = pickRandom([3, 4, 5, 6, 8], rng);
      const mmol = Math.round(tabs * unitMmol);
      const exactTabs = Math.round((mmol / unitMmol) * 10) / 10;

      return {
        id: `hypok-dyn-tab-${seedTag}`,
        type: 'fill_blank',
        category: 'Quy đổi viên KCl uống',
        isDynamic: true,
        prompt: `Bác sĩ chỉ định bù khoảng ${mmol} mmol K⁺ đường uống bằng viên ${tabName}. Liều này tương đương bao nhiêu viên?`,
        inputMode: 'numeric',
        expectedNumber: exactTabs,
        tolerance: 0.3,
        displayAnswer: formatViNumber(exactTabs, 1),
        unit: 'viên',
        placeholder: 'Nhập số viên...',
        explanation: `Số viên = ${mmol} / ${formatViNumber(unitMmol, 1)} ≈ ${formatViNumber(exactTabs, 1)} viên (chia nhỏ uống sau ăn với nhiều nước).`,
      };
    },

    // Dynamic 3: Deficit estimation (ΔK * 100 mmol)
    (rng, seedTag) => {
      const currentK = pickRandom([2.6, 2.7, 2.8, 2.9, 3.0], rng);
      const targetK = pickRandom([3.5, 3.8, 4.0], rng);
      const delta = Math.round((targetK - currentK) * 10) / 10;
      const deficit = Math.round(delta * 100);
      return {
        id: `hypok-dyn-def-${seedTag}`,
        type: 'mcq',
        category: 'Ước tính K⁺ thiếu',
        isDynamic: true,
        prompt: `Bệnh nhân 60 kg có K⁺ máu = ${formatViNumber(currentK, 1)} mmol/L, mục tiêu nâng lên ${formatViNumber(targetK, 1)} mmol/L (ΔK⁺ = ${formatViNumber(delta, 1)} mmol/L). Theo ước tính lâm sàng (~10 mmol K⁺ cho mỗi 0,1 mmol/L cần tăng), tổng lượng K⁺ cần bù xấp xỉ là:`,
        options: [
          `${deficit} mmol`,
          `${Math.round(deficit * 0.5)} mmol`,
          `${Math.round(deficit * 1.5)} mmol`,
          `${deficit + 100} mmol`,
        ],
        correctOption: `${deficit} mmol`,
        explanation: `Với ΔK⁺ = ${formatViNumber(delta, 1)} mmol/L, lượng K⁺ thiếu ước tính ≈ ${formatViNumber(delta, 1)} × 100 = ${deficit} mmol (chia thành các đợt an toàn và kiểm tra lại K⁺ huyết thanh).`,
      };
    },
  ],
};
