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
    {
      id: 'hypoalb-c15',
      type: 'mcq',
      category: 'Sinh lý Albumin',
      prompt:
        'Các thông số sinh lý cơ bản của Albumin huyết tương (tỷ lệ tạo áp lực keo, thời gian bán thải và phân bố trong/ngoài lòng mạch) là:',
      options: [
        'Tạo ~80% áp lực keo huyết tương, thời gian bán thải ~20 ngày, phân bố 40% trong lòng mạch và 60% ngoài lòng mạch',
        'Tạo ~20% áp lực keo huyết tương, thời gian bán thải ~2 ngày, phân bố 90% trong lòng mạch',
        'Tạo ~50% áp lực keo huyết tương, thời gian bán thải ~90 ngày, phân bố 100% trong lòng mạch',
        'Không tham gia tạo áp lực keo huyết tương và có thời gian bán thải 6 giờ',
      ],
      correctOption:
        'Tạo ~80% áp lực keo huyết tương, thời gian bán thải ~20 ngày, phân bố 40% trong lòng mạch và 60% ngoài lòng mạch',
      explanation:
        'Albumin (bình thường 35–50 g/L) tạo ~80% áp lực keo huyết tương, có thời gian bán thải ~20 ngày, phân bố 40% trong lòng mạch và 60% ở khoang ngoài lòng mạch.',
    },
    {
      id: 'hypoalb-c16',
      type: 'mcq',
      category: 'Protein pha cấp âm tính',
      prompt:
        'Vì sao Albumin huyết thanh giảm nhanh trong viêm cấp, nhiễm khuẩn nặng hoặc ung thư tiến xa mà KHÔNG đơn thuần phản ánh tình trạng suy dinh dưỡng?',
      options: [
        'Albumin là protein pha cấp âm tính — giảm nhanh chủ yếu do tăng tính thấm mao mạch (rò mao mạch) và ức chế tổng hợp tại gan bởi cytokine (IL-6, TNF-α)',
        'Albumin bị chuyển hóa toàn bộ thành Glucose trong vòng 1 giờ khi sốt',
        'Albumin chỉ giảm do bệnh nhân nhịn ăn 1 bữa tối',
        'Viêm cấp luôn làm tăng tổng hợp Albumin mạnh gấp 3 lần nên thực tế không gây hạ Albumin',
      ],
      correctOption:
        'Albumin là protein pha cấp âm tính — giảm nhanh chủ yếu do tăng tính thấm mao mạch (rò mao mạch) và ức chế tổng hợp tại gan bởi cytokine (IL-6, TNF-α)',
      explanation:
        'Nguyên tắc cốt lõi: Albumin là protein pha cấp âm tính (negative acute-phase reactant) — giảm nhanh trong viêm/nhiễm khuẩn/ung thư chủ yếu do tăng tính thấm mao mạch và ức chế tổng hợp bởi IL-6, TNF-α.',
    },
    {
      id: 'hypoalb-c17',
      type: 'mcq',
      category: 'Phân độ lâm sàng',
      prompt:
        'Trong bảng phân độ Hạ Albumin máu của app, mức Albumin 20–24,9 g/L tương ứng mức độ nào và có đặc điểm lâm sàng nào nổi bật?',
      options: [
        'Hạ Albumin NẶNG — bắt đầu xuất hiện phù ngoại vi, tăng biến chứng hậu phẫu / nhiễm khuẩn và tăng phần thuốc tự do',
        'Hạ Albumin NHẸ — hoàn toàn không bao giờ ảnh hưởng đến dược động học thuốc',
        'Hạ Albumin TRUNG BÌNH — luôn là chỉ định truyền Albumin 5% liều 2 lít/ngày',
        'Giá trị bình thường ở người trưởng thành',
      ],
      correctOption:
        'Hạ Albumin NẶNG — bắt đầu xuất hiện phù ngoại vi, tăng biến chứng hậu phẫu / nhiễm khuẩn và tăng phần thuốc tự do',
      explanation:
        'Phân độ trong app: Nhẹ 30–34,9 g/L; Trung bình 25–29,9 g/L; Nặng 20–24,9 g/L (bắt đầu phù ngoại vi, tăng biến chứng hậu phẫu/nhiễm khuẩn & tăng phần thuốc tự do); Rất nặng < 20 g/L.',
    },
    {
      id: 'hypoalb-c18',
      type: 'mcq',
      category: '4 cơ chế · Ung thư',
      prompt:
        'Ở bệnh nhân ung thư, sốc nhiễm khuẩn giảm bạch cầu hạt và hội chứng giải phóng cytokine (CRS) gây hạ Albumin máu chủ yếu thông qua nhóm cơ chế nào?',
      options: [
        'Thoát mạch / Phân bố lại (hội chứng rò mao mạch)',
        'Tăng mất Albumin đơn thuần qua đường tiêu hóa',
        'Hòa loãng máu do SIADH',
        'Thiếu hụt tổng hợp bẩm sinh tại tủy xương',
      ],
      correctOption: 'Thoát mạch / Phân bố lại (hội chứng rò mao mạch)',
      explanation:
        'Theo bảng 4 nhóm cơ chế nguyên nhân trong app: sốc nhiễm khuẩn giảm bạch cầu hạt, hội chứng giải phóng cytokine (CRS) và viêm mạnh sau phẫu thuật ung thư lớn thuộc nhóm Thoát mạch / Phân bố lại (rò mao mạch).',
    },
    {
      id: 'hypoalb-c19',
      type: 'mcq',
      category: '4 cơ chế · Giảm tổng hợp',
      prompt:
        'Tổ hợp nguyên nhân ung thư học nào sau đây gây hạ Albumin máu thuộc nhóm cơ chế "1. Giảm tổng hợp"?',
      options: [
        'Suy kiệt ung thư (cancer cachexia), viêm hệ thống mạn tính do u, di căn gan lan tỏa, và viêm niêm mạc / chán ăn do hóa xạ trị',
        'Chọc tháo dịch màng phổi ác tính nhiều lần và rò dưỡng chấp',
        'Truyền dịch tinh thể kéo dài trong hóa trị',
        'Tổn thương cầu thận do thuốc kháng VEGF / TKI',
      ],
      correctOption:
        'Suy kiệt ung thư (cancer cachexia), viêm hệ thống mạn tính do u, di căn gan lan tỏa, và viêm niêm mạc / chán ăn do hóa xạ trị',
      explanation:
        'Nhóm cơ chế 1 (Giảm tổng hợp) ở bệnh nhân ung thư gồm cancer cachexia, viêm hệ thống mạn tính do u, di căn gan lan tỏa và viêm niêm mạc / chán ăn do hóa xạ trị.',
    },
    {
      id: 'hypoalb-c20',
      type: 'mcq',
      category: '4 cơ chế · Tăng mất',
      prompt:
        'Ngoài tổn thương cầu thận cận ung thư hoặc do thuốc kháng VEGF/TKI, nguyên nhân ung thư học nào sau đây thuộc nhóm cơ chế "2. Tăng mất Albumin"?',
      options: [
        'Tràn dịch màng bụng / màng phổi ác tính chọc tháo nhiều lần và rò tiêu hóa / rò dưỡng chấp',
        'Di căn gan lan tỏa gây suy tế bào gan',
        'Suy tim ứ huyết kèm quá tải dịch truyền tinh thể',
        'Hội chứng giải phóng cytokine (CRS) sau liệu pháp tế bào',
      ],
      correctOption:
        'Tràn dịch màng bụng / màng phổi ác tính chọc tháo nhiều lần và rò tiêu hóa / rò dưỡng chấp',
      explanation:
        'Nhóm cơ chế 2 (Tăng mất Albumin) ở bệnh nhân ung thư gồm tràn dịch màng bụng/màng phổi ác tính chọc tháo lặp lại, rò tiêu hóa/dưỡng chấp và tổn thương cầu thận cận ung thư hoặc do thuốc kháng VEGF/TKI.',
    },
    {
      id: 'hypoalb-c21',
      type: 'mcq',
      category: 'Phác đồ HRS-AKI (Xơ gan)',
      prompt:
        'Phác đồ truyền Albumin chuẩn trong Hội chứng gan–thận (HRS-AKI) ở bệnh nhân xơ gan theo app là:',
      options: [
        'Ngày 1–2: 1,0 g/kg/ngày (tối đa 100 g/ngày); Duy trì: 20–40 g/ngày phối hợp bắt buộc thuốc co mạch (Terlipressin hoặc Noradrenaline), tối đa 14 ngày',
        'Ngày 1: 0,2 g/kg đơn độc không dùng thuốc co mạch',
        'Truyền Albumin 5% 100 mL mỗi tuần 1 lần trong 3 tháng',
        'Không có chỉ định truyền Albumin trong HRS-AKI',
      ],
      correctOption:
        'Ngày 1–2: 1,0 g/kg/ngày (tối đa 100 g/ngày); Duy trì: 20–40 g/ngày phối hợp bắt buộc thuốc co mạch (Terlipressin hoặc Noradrenaline), tối đa 14 ngày',
      explanation:
        'HRS-AKI là 1 trong 3 chỉ định chuẩn mạnh nhất của Albumin 20%–25%: nạp Ngày 1–2 liều 1,0 g/kg/ngày (tối đa 100 g/ngày), sau đó duy trì 20–40 g/ngày (1–2 chai 20% 100 mL/ngày) cùng Terlipressin/Noradrenaline tối đa 14 ngày.',
    },
    {
      id: 'hypoalb-c22',
      type: 'mcq',
      category: 'Chọc tháo dịch báng ≤ 5 L',
      prompt:
        'Bệnh nhân xơ gan vừa được chọc tháo 3,5 lít dịch báng (≤ 5 L), huyết áp ổn định và chức năng thận bình thường. Khuyến nghị của app là:',
      options: [
        'Không bắt buộc truyền Albumin thường quy (chỉ định phòng PICD áp dụng khi tháo > 5 L; nếu ≤ 5 L chỉ cân nhắc khi tụt huyết áp hoặc suy thận cấp)',
        'Bắt buộc truyền 100 g Albumin 20% trong 6 giờ đầu',
        'Truyền 20 g Albumin cho mỗi lít dịch báng rút ra',
        'Truyền 1.000 mL Albumin 5% tốc độ tối đa',
      ],
      correctOption:
        'Không bắt buộc truyền Albumin thường quy (chỉ định phòng PICD áp dụng khi tháo > 5 L; nếu ≤ 5 L chỉ cân nhắc khi tụt huyết áp hoặc suy thận cấp)',
      explanation:
        'Theo logic tính toán trong app: chọc tháo dịch báng xơ gan ≤ 5 L không bắt buộc bù Albumin thường quy; chỉ định truyền 6–8 g/L phòng PICD áp dụng khi thể tích dịch tháo > 5 L (hoặc cá thể hóa nếu tụt HA/suy thận cấp).',
    },
    {
      id: 'hypoalb-c23',
      type: 'mcq',
      category: 'Sốc nhiễm khuẩn / Sepsis',
      prompt:
        'Theo Surviving Sepsis Campaign 2021 và ICTMG 2024 tích hợp trong app, chỉ định và phác đồ Albumin trong Sốc nhiễm khuẩn là:',
      options: [
        'Không dùng làm dịch hàng 1; cân nhắc bổ sung sau khi đã bù lượng lớn dịch tinh thể (Albumin 5%: 250–500 mL trong 30–60 phút, hoặc 20% nếu hạn chế dịch; mục tiêu MAP ≥ 65 mmHg)',
        'Bắt buộc dùng Albumin 25% thay thế hoàn toàn dịch tinh thể ngay từ giờ đầu tiên',
        'Chống chỉ định tuyệt đối mọi loại Albumin trong sốc nhiễm khuẩn',
        'Truyền Albumin 5% 3.000 mL trong 1 giờ cho mọi bệnh nhân sốt',
      ],
      correctOption:
        'Không dùng làm dịch hàng 1; cân nhắc bổ sung sau khi đã bù lượng lớn dịch tinh thể (Albumin 5%: 250–500 mL trong 30–60 phút, hoặc 20% nếu hạn chế dịch; mục tiêu MAP ≥ 65 mmHg)',
      explanation:
        'Trong sốc nhiễm khuẩn, dịch tinh thể cân bằng luôn là hàng 1; chỉ cân nhắc bổ sung Albumin (ưu tiên 5% 250–500 mL trong 30–60 phút, hoặc 20% nếu cần hạn chế dịch) sau khi đã bù lượng lớn dịch tinh thể mà huyết động chưa đạt MAP ≥ 65 mmHg.',
    },
    {
      id: 'hypoalb-c24',
      type: 'mcq',
      category: 'Hội chứng thận hư nặng',
      prompt:
        'Điều kiện và phác đồ phối hợp thuốc khi cân nhắc truyền Albumin ngắn hạn ở bệnh nhân Hội chứng thận hư nặng trong app là gì?',
      options: [
        'Chỉ cân nhắc khi Albumin < 20 g/L kèm phù toàn thân kháng lợi tiểu / giảm thể tích lòng mạch: Albumin 20%–25% liều 10–25 g/lần truyền chậm 2–4 giờ + tiêm Furosemide TM ngay giữa hoặc cuối chai',
        'Truyền thường quy cho mọi bệnh nhân Hội chứng thận hư có Albumin < 34 g/L',
        'Truyền Albumin 5% 1.000 mL nhanh trong 30 phút và ngừng toàn bộ lợi tiểu',
        'Truyền Albumin 20% liều 100 g/ngày liên tục 14 ngày không cần Furosemide',
      ],
      correctOption:
        'Chỉ cân nhắc khi Albumin < 20 g/L kèm phù toàn thân kháng lợi tiểu / giảm thể tích lòng mạch: Albumin 20%–25% liều 10–25 g/lần truyền chậm 2–4 giờ + tiêm Furosemide TM ngay giữa hoặc cuối chai',
      explanation:
        'Khi HCTH có Albumin ≥ 20 g/L chưa đủ ngưỡng chỉ định; chỉ cân nhắc ngắn hạn khi < 20 g/L + phù kháng lợi tiểu với 10–25 g/lần truyền chậm 2–4 giờ kết hợp Furosemide TM ngay giữa/cuối chai.',
    },
    {
      id: 'hypoalb-c25',
      type: 'mcq',
      category: 'Cổ trướng ác tính',
      prompt:
        'Khác với xơ gan có tăng áp lực tĩnh mạch cửa, chiến lược truyền Albumin sau chọc tháo dịch báng lượng lớn ở bệnh nhân cổ trướng ác tính thuần túy (không tăng áp lực cửa) là:',
      options: [
        'Chưa có bằng chứng lợi ích bù Albumin thường quy — chỉ cân nhắc cá thể hóa nếu tụt huyết áp, suy thận cấp hoặc có tăng áp lực cửa kèm theo (di căn gan lan tỏa)',
        'Bắt buộc áp dụng y hệt phác đồ SBP Ngày 1: 1,5 g/kg và Ngày 3: 1,0 g/kg',
        'Bắt buộc truyền 15 g Albumin cho mỗi lít dịch cổ trướng ác tính rút ra',
        'Cấm tuyệt đối chọc tháo dịch cổ trướng ác tính nếu Albumin < 30 g/L',
      ],
      correctOption:
        'Chưa có bằng chứng lợi ích bù Albumin thường quy — chỉ cân nhắc cá thể hóa nếu tụt huyết áp, suy thận cấp hoặc có tăng áp lực cửa kèm theo (di căn gan lan tỏa)',
      explanation:
        'Cổ trướng ác tính thuần túy không tăng áp lực tĩnh mạch cửa khác với xơ gan: chưa có bằng chứng lợi ích truyền Albumin thường quy sau chọc tháo, chỉ cân nhắc cá thể hóa khi tụt HA, suy thận cấp hoặc kèm tăng áp lực cửa.',
    },
    {
      id: 'hypoalb-c26',
      type: 'mcq',
      category: 'Thực hành Ung bướu · < 25 g/L',
      prompt:
        'Ở bệnh nhân Ung thư có hạ Albumin đơn thuần < 25 g/L được chỉ định bù theo Công thức 2 (đích 25 g/L), kế hoạch chia liều và đánh giá lại chuẩn trong app là:',
      options: [
        'Chia truyền Albumin 20%–25% mức 20–40 g/ngày (tối đa 10–20 g/ngày nếu nguy cơ TACO), xét nghiệm lại Albumin sau 24–48 giờ và ngừng khi đạt ≥ 25 g/L',
        'Truyền toàn bộ lượng thiếu hụt trong 1 giờ duy nhất bằng Albumin 25%',
        'Kê truyền tự động lặp lại mỗi ngày suốt 30 ngày không cần xét nghiệm lại',
        'Đặt mục tiêu nâng Albumin máu lên bằng 45 g/L bằng truyền tĩnh mạch đơn thuần',
      ],
      correctOption:
        'Chia truyền Albumin 20%–25% mức 20–40 g/ngày (tối đa 10–20 g/ngày nếu nguy cơ TACO), xét nghiệm lại Albumin sau 24–48 giờ và ngừng khi đạt ≥ 25 g/L',
      explanation:
        'Với BN Ung thư hạ Albumin < 25 g/L: tính tổng thiếu hụt đích 25 g/L theo Công thức 2, chia truyền 20–40 g/ngày (10–20 g/ngày nếu nguy cơ suy tim/TACO), định lượng lại Albumin sau 24–48 giờ và ngừng khi đạt ≥ 25 g/L, phối hợp dinh dưỡng ung thư.',
    },
    {
      id: 'hypoalb-c27',
      type: 'mcq',
      category: 'Chế phẩm · Albumin 25%',
      prompt:
        'Quy cách chai phổ biến tại Việt Nam và tốc độ truyền tối đa khuyến nghị của Albumin 25% (ưu trương keo mạnh, kéo dịch gấp ~5 lần) là:',
      options: [
        'Chai 50 mL = 12,5 g và chai 100 mL = 25 g; tốc độ tối đa ≤ 1–2 mL/phút (ưu tiên truyền chậm 2–4 giờ để tránh phù phổi cấp)',
        'Chai 250 mL = 12,5 g; tốc độ tối đa 5–10 mL/phút',
        'Chai 50 mL = 25 g và chai 100 mL = 50 g; truyền trong 15 phút',
        'Chai 100 mL = 10 g; tiêm tĩnh mạch trực tiếp 5 phút',
      ],
      correctOption:
        'Chai 50 mL = 12,5 g và chai 100 mL = 25 g; tốc độ tối đa ≤ 1–2 mL/phút (ưu tiên truyền chậm 2–4 giờ để tránh phù phổi cấp)',
      explanation:
        'Albumin 25% tại VN có chai 50 mL (12,5 g) và chai 100 mL (25 g); do kéo dịch vào lòng mạch gấp ~5 lần thể tích truyền, tốc độ tối đa ≤ 1–2 mL/phút và ưu tiên truyền chậm 2–4 giờ.',
    },
    {
      id: 'hypoalb-c28',
      type: 'mcq',
      category: 'Chế phẩm · Albumin 5%',
      prompt:
        'Tốc độ truyền tối đa của Albumin 5% (đẳng áp keo) ở bệnh nhân bình thường / sốc không quá tải dịch và khi có nguy cơ quá tải dịch lần lượt là:',
      options: [
        '2–5 mL/phút (120–300 mL/giờ); giảm xuống còn 1–2 mL/phút nếu có nguy cơ quá tải dịch',
        '0,2–0,5 mL/phút cho mọi bệnh nhân sốc nhiễm khuẩn',
        '20–30 mL/phút (hết chai 250 mL trong 10 phút)',
        'Không có giới hạn tốc độ truyền vì Albumin 5% đẳng áp keo',
      ],
      correctOption:
        '2–5 mL/phút (120–300 mL/giờ); giảm xuống còn 1–2 mL/phút nếu có nguy cơ quá tải dịch',
      explanation:
        'Albumin 5% (chai 250 mL = 12,5 g) có tốc độ truyền tối đa 2–5 mL/phút (120–300 mL/giờ, tức 250–500 mL trong 30–60 phút), giảm còn 1–2 mL/phút nếu bệnh nhân có nguy cơ quá tải dịch.',
    },
    {
      id: 'hypoalb-c29',
      type: 'mcq',
      category: 'Cảnh báo Alert 2 · TACO',
      prompt:
        'Khi phải truyền Albumin 20%–25% ở bệnh nhân có suy tim, quá tải thể tích hoặc thiếu máu nặng, quy tắc an toàn bắt buộc theo ALERT 2 là:',
      options: [
        'Bắt buộc truyền rất chậm ≤ 1 mL/phút (2–4 giờ/chai), đồng thời theo dõi sát SpO₂, nhịp thở, mạch, huyết áp và nghe ran ẩm đáy phổi',
        'Truyền tốc độ 5 mL/phút để kết thúc sớm tránh mệt cho bệnh nhân',
        'Pha loãng thêm với 500 mL nước cất pha tiêm để giảm độ nhớt',
        'Chỉ cần đo nhiệt độ trước truyền, không cần theo dõi SpO₂ hay nghe phổi',
      ],
      correctOption:
        'Bắt buộc truyền rất chậm ≤ 1 mL/phút (2–4 giờ/chai), đồng thời theo dõi sát SpO₂, nhịp thở, mạch, huyết áp và nghe ran ẩm đáy phổi',
      explanation:
        'ALERT 2: Bệnh nhân suy tim / quá tải thể tích / thiếu máu nặng có nguy cơ rất cao phù phổi cấp (TACO) khi dùng Albumin 20%–25% → bắt buộc truyền ≤ 1 mL/phút (2–4 giờ/chai) và theo dõi SpO₂, nhịp thở, mạch, HA, ran ẩm đáy phổi.',
    },
    {
      id: 'hypoalb-c30',
      type: 'mcq',
      category: 'Cảnh báo Alert 4 · Ung thư',
      prompt:
        'Ngoài Phenytoin và Warfarin, nhóm thuốc ung thư gắn Albumin cao nào được ALERT 4 trong app cảnh báo tăng độc tính khi Albumin < 30 g/L?',
      options: [
        'Cisplatin, Taxanes và các thuốc đích nhóm ức chế tyrosine kinase (TKI)',
        'Vitamin B1, Vitamin B6 và Acid Folic',
        'NaCl 0,9%, Ringer Lactate và Glucose 10%',
        'Lactulose và Men vi sinh đường uống',
      ],
      correctOption:
        'Cisplatin, Taxanes và các thuốc đích nhóm ức chế tyrosine kinase (TKI)',
      explanation:
        'ALERT 4 cảnh báo khi Albumin < 30 g/L sẽ tăng phần thuốc tự do có hoạt tính của Phenytoin, Warfarin và các thuốc hóa trị / đích gắn protein cao như Cisplatin, Taxanes, TKI.',
    },
    {
      id: 'hypoalb-c31',
      type: 'mcq',
      category: 'Mẹo dược lâm sàng · Phenytoin',
      prompt:
        'Bệnh nhân ung thư có Albumin = 20 g/L đang điều trị Phenytoin xuất hiện rung giật nhãn cầu, thất điều và lơ mơ nhưng nồng độ Phenytoin toàn phần lại "trong ngưỡng điều trị". Giải thích và xử trí đúng nhất là:',
      options: [
        'Hạ Albumin nặng làm tăng mạnh phần Phenytoin tự do đạt ngưỡng gây độc thần kinh dù nồng độ toàn phần trông bình thường → cần hiệu chỉnh theo Albumin (Sheiner–Tozer) hoặc đo nồng độ tự do',
        'Chắc chắn không phải ngộ độc Phenytoin vì nồng độ toàn phần nằm trong giới hạn chuẩn',
        'Tăng gấp đôi liều Phenytoin ngay lập tức',
        'Truyền 100 g Albumin 25% trong 30 phút để giải độc Phenytoin',
      ],
      correctOption:
        'Hạ Albumin nặng làm tăng mạnh phần Phenytoin tự do đạt ngưỡng gây độc thần kinh dù nồng độ toàn phần trông bình thường → cần hiệu chỉnh theo Albumin (Sheiner–Tozer) hoặc đo nồng độ tự do',
      explanation:
        'Mẹo dược lâm sàng trong tab An toàn: khi Albumin thấp (VD: 20 g/L), Phenytoin toàn phần có thể trông "trong ngưỡng điều trị" nhưng phần tự do đã gây độc thần kinh (rung giật nhãn cầu, thất điều, lơ mơ) — cần đo nồng độ tự do hoặc hiệu chỉnh Sheiner–Tozer.',
    },
    {
      id: 'hypoalb-c32',
      type: 'mcq',
      category: 'Cảnh báo Alert 5 · Phản vệ',
      prompt:
        'Theo ALERT 5 trong app, thời điểm cần theo dõi sát dấu hiệu phản vệ, sốt, rét run, nổi mề đay khi bắt đầu truyền Albumin là:',
      options: [
        'Trong 15–30 phút đầu khi bắt đầu truyền, và phải đánh giá lại đáp ứng lâm sàng sau mỗi đợt truyền thay vì kê lặp lại tự động',
        'Chỉ cần theo dõi sau khi truyền xong 12 giờ',
        'Albumin là protein người nên tuyệt đối không bao giờ gây phản vệ hay sốt rét run',
        'Chỉ theo dõi nếu truyền Albumin 5%, không cần theo dõi khi truyền Albumin 20%',
      ],
      correctOption:
        'Trong 15–30 phút đầu khi bắt đầu truyền, và phải đánh giá lại đáp ứng lâm sàng sau mỗi đợt truyền thay vì kê lặp lại tự động',
      explanation:
        'ALERT 5 nhắc: tôn trọng trần liều ≤ 2 g/kg/ngày, theo dõi sát dấu hiệu phản vệ, sốt, rét run, nổi mề đay trong 15–30 phút đầu và đánh giá lại lâm sàng sau mỗi đợt truyền thay vì lặp lại tự động.',
    },
    {
      id: 'hypoalb-c33',
      type: 'mcq',
      category: 'Dinh dưỡng Ung thư',
      prompt:
        'Mục tiêu dinh dưỡng tích cực bắt buộc phối hợp ở bệnh nhân ung thư suy kiệt / hạ Albumin máu được tính tự động trong app là:',
      options: [
        'Đạm 1,2–1,5 g/kg/ngày và năng lượng 25–30 kcal/kg/ngày',
        'Đạm 0,4–0,5 g/kg/ngày và năng lượng 10–12 kcal/kg/ngày',
        'Đạm 3,5–4,0 g/kg/ngày và năng lượng 60–70 kcal/kg/ngày',
        'Nhịn ăn hoàn toàn và chỉ truyền Albumin 20% thay thế',
      ],
      correctOption: 'Đạm 1,2–1,5 g/kg/ngày và năng lượng 25–30 kcal/kg/ngày',
      explanation:
        'Mục tiêu dinh dưỡng ung thư tích cực trong app: đạm 1,2–1,5 g/kg/ngày và năng lượng 25–30 kcal/kg/ngày, là nền tảng điều trị song song kiểm soát khối u.',
    },
    {
      id: 'hypoalb-c34',
      type: 'mcq',
      category: 'Công thức 1 · Trần liều SBP & HRS',
      prompt:
        'Trong Công thức 1 của app cho bệnh nhân Xơ gan bị SBP (Ngày 1: 1,5 g/kg; Ngày 3: 1,0 g/kg) và HRS-AKI (Ngày 1–2: 1,0 g/kg/ngày), mức trần tối đa cho mỗi liều/ngày (kể cả khi bệnh nhân cân nặng lớn) là:',
      options: ['Tối đa 100 g', 'Tối đa 25 g', 'Tối đa 40 g', 'Không có mức trần tối đa'],
      correctOption: 'Tối đa 100 g',
      explanation:
        'Công thức 1 áp dụng trần 100 g cho mỗi liều nạp ở SBP và HRS-AKI: SBP Ngày 1 = min(1,5 × kg, 100) g, Ngày 3 = min(1,0 × kg, 100) g; HRS-AKI Ngày 1–2 = min(1,0 × kg, 100) g/ngày.',
    },
    {
      id: 'hypoalb-c35',
      type: 'fill_blank',
      category: 'Cảnh báo Alert 5 · Trần liều ngày',
      prompt:
        'Theo ALERT 5 trong app, tổng liều Albumin truyền tĩnh mạch an toàn tuyệt đối KHÔNG được vượt quá ______ g/kg/ngày.',
      inputMode: 'numeric',
      expectedNumber: 2,
      tolerance: 0,
      displayAnswer: '2',
      unit: 'g/kg/ngày',
      placeholder: 'VD: 2',
      explanation:
        'Trần liều an toàn tuyệt đối của Albumin tĩnh mạch là ≤ 2 g/kg/ngày (VD: bệnh nhân 60 kg tối đa ≤ 120 g/ngày) để tránh quá tải tuần hoàn và biến chứng.',
    },
    {
      id: 'hypoalb-c36',
      type: 'fill_blank',
      category: 'Cảnh báo Alert 4 · Ngưỡng kích hoạt',
      prompt:
        'Cảnh báo tăng độc tính các thuốc gắn Albumin cao (ALERT 4 — Phenytoin, Warfarin, Cisplatin, Taxanes, TKI) được kích hoạt khi Albumin máu < ______ g/L.',
      inputMode: 'numeric',
      expectedNumber: 30,
      tolerance: 0,
      displayAnswer: '30',
      unit: 'g/L',
      placeholder: 'VD: 30',
      explanation:
        'Khi Albumin < 30 g/L (đặc biệt ở bệnh nhân ung thư), ALERT 4 tự động nhắc rà soát độc tính do tăng phân đoạn tự do của các thuốc gắn Albumin cao.',
    },
    {
      id: 'hypoalb-c37',
      type: 'fill_blank',
      category: 'Chế phẩm tại Việt Nam',
      prompt:
        'Một chai Albumin 25% thể tích 100 mL chứa chính xác ______ gam Albumin nguyên chất.',
      inputMode: 'numeric',
      expectedNumber: 25,
      tolerance: 0,
      displayAnswer: '25',
      unit: 'g',
      placeholder: 'VD: 25',
      explanation:
        'Dung dịch Albumin 25% chứa 25 g Albumin trong mỗi 100 mL (chai 50 mL = 12,5 g; chai 100 mL = 25 g).',
    },
    {
      id: 'hypoalb-c38',
      type: 'fill_blank',
      category: 'Nguyên nhân · Hội chứng thận hư',
      prompt:
        'Trong bảng 4 cơ chế nguyên nhân hạ Albumin máu, Hội chứng thận hư đặc trưng bởi tình trạng tiểu đạm nặng > ______ g/24 giờ.',
      inputMode: 'numeric',
      expectedNumber: 3.5,
      tolerance: 0.1,
      displayAnswer: '3,5',
      unit: 'g/24h',
      placeholder: 'VD: 3,5',
      explanation:
        'Hội chứng thận hư gây mất Albumin trực tiếp qua nước tiểu với ngưỡng tiểu đạm > 3,5 g/24 giờ.',
    },
    {
      id: 'hypoalb-c39',
      type: 'fill_blank',
      category: 'Phác đồ SBP · Thời gian truyền',
      prompt:
        'Trong phác đồ Viêm phúc mạc nhiễm khuẩn nguyên phát (SBP) ở bệnh nhân xơ gan, liều Albumin Ngày 1 (1,5 g/kg, tối đa 100 g) cần được truyền trong vòng ______ giờ đầu.',
      inputMode: 'numeric',
      expectedNumber: 6,
      tolerance: 0,
      displayAnswer: '6',
      unit: 'giờ',
      placeholder: 'VD: 6',
      explanation:
        'Phác đồ SBP chuẩn: truyền 1,5 g/kg (tối đa 100 g) trong vòng 6 giờ đầu Ngày 1 cùng kháng sinh, tiếp theo 1,0 g/kg (tối đa 100 g) vào Ngày 3.',
    },
    {
      id: 'hypoalb-c40',
      type: 'fill_blank',
      category: 'Công thức 2 · Đích Albumin',
      prompt:
        'Trong Công thức 2 (Dược lâm sàng VN dùng tính liều bù cho BN Ung thư có Albumin < 25 g/L): Tổng liều (g) = [(______ − Albumin hiện tại [g/L]) × Cân nặng × 0,8] / 10.',
      inputMode: 'numeric',
      expectedNumber: 25,
      tolerance: 0,
      displayAnswer: '25',
      unit: 'g/L',
      placeholder: 'VD: 25',
      explanation:
        'Công thức 2 lấy mục tiêu đích thực tế là 25 g/L: Tổng liều (g) = ((25 − Albumin [g/L]) × Cân nặng [kg] × 0,8) / 10.',
    },
    {
      id: 'hypoalb-c41',
      type: 'fill_blank',
      category: 'Tốc độ truyền · Nguy cơ TACO',
      prompt:
        'Theo ALERT 2, ở bệnh nhân suy tim, quá tải thể tích hoặc thiếu máu nặng, tốc độ truyền Albumin 20%–25% bắt buộc phải giới hạn ở mức ≤ ______ mL/phút (tương đương 2–4 giờ/chai).',
      inputMode: 'numeric',
      expectedNumber: 1,
      tolerance: 0,
      displayAnswer: '1',
      unit: 'mL/phút',
      placeholder: 'VD: 1',
      explanation:
        'Khi bệnh nhân có suy tim / quá tải thể tích / thiếu máu nặng, bắt buộc giảm tốc độ truyền Albumin 20%–25% xuống ≤ 1 mL/phút (2–4 giờ/chai) để phòng phù phổi cấp (TACO).',
    },
    {
      id: 'hypoalb-c42',
      type: 'fill_blank',
      category: 'Chẩn đoán Hạ Albumin',
      prompt:
        'Nồng độ Albumin huyết thanh bình thường là 35–50 g/L; bệnh nhân được xác định có Hạ Albumin máu khi Albumin < ______ g/L.',
      inputMode: 'numeric',
      expectedNumber: 35,
      tolerance: 0,
      displayAnswer: '35',
      unit: 'g/L',
      placeholder: 'VD: 35',
      explanation:
        'Ngưỡng chẩn đoán hạ Albumin máu là < 35 g/L (< 3,5 g/dL): nhẹ 30–34,9; trung bình 25–29,9; nặng 20–24,9; rất nặng < 20 g/L.',
    },
    {
      id: 'hypoalb-c43',
      type: 'fill_blank',
      category: 'An toàn · Biến chứng quá tải',
      prompt:
        'Từ viết tắt tiếng Anh gồm 4 chữ cái trong ALERT 2 chỉ biến chứng quá tải tuần hoàn / phù phổi cấp liên quan truyền chế phẩm máu hoặc Albumin ưu trương quá nhanh là ______.',
      inputMode: 'text',
      acceptedTexts: ['TACO', 'Transfusion-associated circulatory overload'],
      displayAnswer: 'TACO',
      placeholder: 'VD: TACO',
      explanation:
        'TACO (Transfusion-Associated Circulatory Overload) là biến chứng quá tải tuần hoàn / phù phổi cấp rất dễ xảy ra khi truyền nhanh Albumin 20%–25% ở người già, suy tim hoặc thiếu máu nặng.',
    },
    {
      id: 'hypoalb-c44',
      type: 'true_false',
      category: 'Hội chứng thận hư',
      prompt:
        'Trong Hội chứng thận hư nặng (< 20 g/L) có phù kháng lợi tiểu, ngay cả khi bệnh nhân không cải thiện đáp ứng lợi tiểu sau truyền Albumin + Furosemide, vẫn nên duy trì truyền Albumin kéo dài nhiều tuần.',
      correctAnswer: false,
      explanation:
        'SAI. Không truyền Albumin kéo dài nếu không có cải thiện lợi tiểu rõ rệt vì Albumin truyền vào sẽ nhanh chóng bị đào thải qua nước tiểu trong Hội chứng thận hư.',
    },
    {
      id: 'hypoalb-c45',
      type: 'true_false',
      category: 'Thực hành Ung bướu · < 25 g/L',
      prompt:
        'Theo quy ước thực hành lâm sàng tích hợp trong app, bệnh nhân Ung thư bị hạ Albumin đơn thuần ở mức 22 g/L (< 25 g/L) có chỉ định truyền bù Albumin theo Công thức 2 (đích 25 g/L), đồng thời bắt buộc kết hợp dinh dưỡng tích cực và kiểm soát bệnh nền.',
      correctAnswer: true,
      explanation:
        'ĐÚNG. Trong app, mục "Hạ Albumin đơn thuần ở BN Ung thư (< 25 g/L)" có chỉ định truyền Albumin 20%–25% tính theo Công thức 2 đích 25 g/L, chia liều hợp lý và bắt buộc phối hợp dinh dưỡng ung thư + điều trị bệnh nền.',
    },
    {
      id: 'hypoalb-c46',
      type: 'true_false',
      category: 'Chỉ định ICTMG 2024',
      prompt:
        'Theo khuyến cáo ICTMG 2024, mọi bệnh nhân xơ gan nhập viện (dù không có SBP, không có HRS-AKI và không chọc tháo dịch báng > 5 L) vẫn được khuyến cáo truyền Albumin thường quy để duy trì Albumin huyết thanh > 30 g/L.',
      correctAnswer: false,
      explanation:
        'SAI. ICTMG 2024 KHÔNG khuyến cáo truyền Albumin cho bệnh nhân xơ gan nhập viện chỉ với mục tiêu nâng nồng độ Albumin máu > 30 g/L khi không có các chỉ định chuẩn (LVP > 5 L, SBP, HRS-AKI).',
    },
    {
      id: 'hypoalb-c47',
      type: 'true_false',
      category: 'HRS-AKI & Thuốc co mạch',
      prompt:
        'Trong điều trị Hội chứng gan–thận (HRS-AKI) ở bệnh nhân xơ gan, truyền Albumin 20%–25% phải được phối hợp bắt buộc với thuốc co mạch (Terlipressin hoặc Noradrenaline) và cần cảnh giác cao nguy cơ phù phổi cấp khi dùng kèm Terlipressin.',
      correctAnswer: true,
      explanation:
        'ĐÚNG. HRS-AKI cần kết hợp Albumin với thuốc co mạch (Terlipressin hoặc Noradrenaline), đồng thời chia truyền chậm để phòng quá tải tuần hoàn / phù phổi cấp khi phối hợp Terlipressin.',
    },
    {
      id: 'hypoalb-c48',
      type: 'true_false',
      category: '4 cơ chế · Hòa loãng máu',
      prompt:
        'Truyền dịch tinh thể kéo dài trong hóa trị hoặc hồi sức nội trú, suy tim ứ huyết và SIADH có thể gây hạ Albumin máu thông qua cơ chế hòa loãng máu.',
      correctAnswer: true,
      explanation:
        'ĐÚNG. Nhóm cơ chế thứ 4 trong bảng nguyên nhân là Hòa loãng máu (quá tải dịch truyền tinh thể, suy tim ứ huyết, SIADH, truyền dịch kéo dài trong hóa trị/hồi sức).',
    },
    {
      id: 'hypoalb-c49',
      type: 'true_false',
      category: 'Dinh dưỡng & Albumin',
      prompt:
        'Truyền Albumin tĩnh mạch định kỳ có thể thay thế hoàn toàn can thiệp dinh dưỡng giàu đạm (1,2–1,5 g/kg/ngày) cho bệnh nhân suy kiệt ung thư.',
      correctAnswer: false,
      explanation:
        'SAI. Truyền Albumin tĩnh mạch KHÔNG thay thế được dinh dưỡng; trọng tâm nền tảng ở bệnh nhân suy kiệt ung thư vẫn là kiểm soát khối u và can thiệp dinh dưỡng sớm (đạm 1,2–1,5 g/kg/ngày, 25–30 kcal/kg/ngày).',
    },
    {
      id: 'hypoalb-c50',
      type: 'true_false',
      category: 'Liên hệ Calci ở BN Ung thư',
      prompt:
        'Ở bệnh nhân ung thư bị hạ Albumin máu nặng, cần luôn nhớ hiệu chỉnh nồng độ Calci toàn phần theo Albumin vì hạ Albumin máu có thể làm che giấu tình trạng tăng Calci máu thực sự.',
      correctAnswer: true,
      explanation:
        'ĐÚNG. Trong kế hoạch chăm sóc song song cho BN ung thư hạ Albumin nặng (tab Tính toán), app nhắc bắt buộc hiệu chỉnh Calci theo Albumin và theo dõi độc tính thuốc gắn protein cao.',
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
