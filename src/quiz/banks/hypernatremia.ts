import {
  calculateElectrolyteFreeWaterClearance,
  getHyperNaTbwFactor,
} from '../../modules/hypernatremia/calculations';
import { formatViNumber } from '../../utils/format';
import { pickRandom } from '../engine';
import type { TopicQuizBank } from '../types';

export const HYPERNATREMIA_QUIZ_BANK: TopicQuizBank = {
  topicId: 'hypernatremia',
  curated: [
    {
      id: 'hyperna-c1',
      type: 'mcq',
      category: 'An toàn thần kinh',
      prompt:
        'Với tăng Natri máu mạn tính (> 48 giờ hoặc không rõ thời điểm), tốc độ hạ Na⁺ tối đa an toàn để tránh phù não hồi ứng là bao nhiêu?',
      options: [
        '≤ 0,5 mmol/L/giờ và không vượt quá 8–10 mmol/L trong 24 giờ',
        '≤ 2,0 mmol/L/giờ và tối đa 20 mmol/L trong 24 giờ',
        'Hạ ngay về 140 mmol/L trong 6 giờ đầu',
        '≤ 0,1 mmol/L/giờ và tối đa 2 mmol/L trong 24 giờ',
      ],
      correctOption:
        '≤ 0,5 mmol/L/giờ và không vượt quá 8–10 mmol/L trong 24 giờ',
      explanation:
        'Trong tăng Na⁺ mạn (> 48h), tế bào não đã thích nghi bằng chất thẩm thấu nội bào; hạ Na⁺ quá nhanh (> 10 mmol/L/24h) sẽ kéo nước ồ ạt vào não gây phù não hồi ứng, co giật và tụt kẹt não.',
    },
    {
      id: 'hyperna-c2',
      type: 'fill_blank',
      category: 'Dịch truyền',
      prompt:
        'Dung dịch nhược trương NaCl 0,45% chứa nồng độ Natri là ______ mmol/L.',
      inputMode: 'numeric',
      expectedNumber: 77,
      tolerance: 0,
      displayAnswer: '77',
      unit: 'mmol/L',
      placeholder: 'Nhập nồng độ Na⁺...',
      explanation:
        'NaCl 0,45% chứa 77 mmol/L Na⁺ (bằng một nửa NaCl 0,9% = 154 mmol/L), ưu tiên cho tăng Na⁺ giảm thể tích huyết động ổn định hoặc thay thế D5W khi tăng đường huyết.',
    },
    {
      id: 'hyperna-c3',
      type: 'mcq',
      category: 'Hồi sức ban đầu',
      prompt:
        'Bệnh nhân tăng Na⁺ máu 162 mmol/L kèm tụt huyết áp, mạch nhanh 125 lần/phút (sốc giảm thể tích). Bước 1 cần chọn loại dịch truyền nào trước tiên?',
      options: [
        'NaCl 0,9% (đẳng trương) để phục hồi huyết động, sau đó mới chuyển dịch nhược trương (NaCl 0,45% / D5W)',
        'Truyền nhanh Glucose 5% (D5W) ngay lập tức',
        'Bơm nước lọc qua sonde dạ dày 2 lít trong 1 giờ',
        'Dùng Furosemide tĩnh mạch ngay để thải muối',
      ],
      correctOption:
        'NaCl 0,9% (đẳng trương) để phục hồi huyết động, sau đó mới chuyển dịch nhược trương (NaCl 0,45% / D5W)',
      explanation:
        'Nguyên tắc hồi sức: khi tụt HA / sốc giảm thể tích, ưu tiên số 1 là ổn định tuần hoàn bằng NaCl 0,9% (dịch 154 mmol/L thực tế vẫn hơi nhược trương so với máu 162 mmol/L), sau đó mới chuyển dịch nhược trương hạ Na⁺.',
    },
    {
      id: 'hyperna-c4',
      type: 'true_false',
      category: 'Đường dùng dịch',
      prompt:
        'Ở bệnh nhân tăng Na⁺ máu đẳng thể tích còn tỉnh táo, uống được hoặc có sonde dạ dày, bổ sung nước tự do qua đường tiêu hóa là phương án sinh lý và an toàn nhất.',
      correctAnswer: true,
      explanation:
        'ĐÚNG. Nước tự do qua đường uống/sonde cung cấp 100% nước tự do mà không gây tăng đường huyết như truyền nhiều Glucose 5% (D5W).',
    },
    {
      id: 'hyperna-c5',
      type: 'mcq',
      category: 'Đường huyết & Dịch truyền',
      prompt:
        'Bệnh nhân ung thư đang dùng corticoid liều cao bị tăng Na⁺ máu cần truyền tĩnh mạch, đường huyết hiện tại > 11,1 mmol/L (> 200 mg/dL). Lựa chọn dịch nào hợp lý hơn Glucose 5% (D5W)?',
      options: [
        'Chuyển sang NaCl 0,45% (77 mmol/L) để tránh tăng đường huyết và lợi niệu thẩm thấu nặng hơn',
        'Tiếp tục truyền D5W tốc độ cao hơn',
        'Chuyển sang Glucose 10% (D10W)',
        'Truyền NaCl 3%',
      ],
      correctOption:
        'Chuyển sang NaCl 0,45% (77 mmol/L) để tránh tăng đường huyết và lợi niệu thẩm thấu nặng hơn',
      explanation:
        'Khi đường huyết > 11,1 mmol/L (> 200 mg/dL), truyền D5W sẽ làm nặng thêm tăng đường huyết và gây lợi niệu thẩm thấu mất thêm nước tự do → ưu tiên đổi sang NaCl 0,45%.',
    },
    {
      id: 'hyperna-c6',
      type: 'mcq',
      category: 'Tăng thể tích (ICU)',
      prompt:
        'Bệnh nhân ICU bị tăng Na⁺ máu TĂNG THỂ TÍCH (quá tải muối do truyền nhiều NaCl 0,9% / NaHCO₃, phù ngoại vi, còn nước tiểu). Hướng xử trí đúng là:',
      options: [
        'Truyền Glucose 5% (D5W) kết hợp lợi tiểu quai Furosemide TM để tạo bilan muối âm (lọc máu nếu vô niệu)',
        'Truyền thêm NaCl 0,9%',
        'Chỉ truyền NaCl 0,45% không dùng lợi tiểu',
        'Dùng Desmopressin (DDAVP)',
      ],
      correctOption:
        'Truyền Glucose 5% (D5W) kết hợp lợi tiểu quai Furosemide TM để tạo bilan muối âm (lọc máu nếu vô niệu)',
      explanation:
        'Tăng Na⁺ tăng thể tích là tình trạng dư thừa tổng lượng muối; cần phối hợp D5W (bù nước tự do) + Furosemide TM (thải bớt Na⁺ và dịch thừa), hoặc lọc máu nếu vô niệu.',
    },
    {
      id: 'hyperna-c7',
      type: 'mcq',
      category: 'Ung bướu & Đái tháo nhạt',
      prompt:
        'Nguyên nhân ung bướu nào sau đây gây Đái tháo nhạt do thận (AVP-R — kháng ADH tại thận)?',
      options: [
        'Tăng Calci máu ác tính, hạ Kali máu nặng, Cisplatin, Ifosfamide, Amphotericin B, Foscarnet',
        'Di căn tuyến yên và xạ trị vùng dưới đồi',
        'Truyền nhiều NaCl 3%',
        'Suy thượng thận do thuốc miễn dịch ICI',
      ],
      correctOption:
        'Tăng Calci máu ác tính, hạ Kali máu nặng, Cisplatin, Ifosfamide, Amphotericin B, Foscarnet',
      explanation:
        'AVP-R (do thận) gặp trong tăng Ca²⁺ ác tính, hạ K⁺ nặng và các thuốc độc ống thận (Cisplatin, Ifosfamide, Amphotericin B, Foscarnet). Di căn tuyến yên/xạ sọ gây AVP-D (trung ương).',
    },
    {
      id: 'hyperna-c8',
      type: 'mcq',
      category: 'Ung bướu & Đái tháo nhạt',
      prompt:
        'Đái tháo nhạt trung ương (AVP-D) ở bệnh nhân ung thư thường gặp trong bối cảnh nào và đáp ứng với thuốc đặc hiệu nào?',
      options: [
        'Di căn tuyến yên/vùng dưới đồi, u não, sau xạ trị sọ, AML — đáp ứng với Desmopressin (DDAVP)',
        'Hóa trị Cisplatin — đáp ứng với Tolvaptan',
        'Tăng Calci máu ác tính — đáp ứng với Furosemide',
        'Tràn dịch màng bụng — đáp ứng với Albumin 20%',
      ],
      correctOption:
        'Di căn tuyến yên/vùng dưới đồi, u não, sau xạ trị sọ, AML — đáp ứng với Desmopressin (DDAVP)',
      explanation:
        'AVP-D do thiếu tiết ADH từ tuyến yên/vùng dưới đồi (di căn tuyến yên, u não, sau xạ sọ, AML) nên đáp ứng rõ rệt với Desmopressin (DDAVP).',
    },
    {
      id: 'hyperna-c9',
      type: 'fill_blank',
      category: 'Ngưỡng chẩn đoán',
      prompt:
        'Tăng Natri máu được chẩn đoán khi nồng độ Na⁺ huyết thanh lớn hơn ______ mmol/L.',
      inputMode: 'numeric',
      expectedNumber: 145,
      tolerance: 0,
      displayAnswer: '145',
      unit: 'mmol/L',
      placeholder: 'Nhập ngưỡng Na⁺...',
      explanation:
        'Na⁺ máu bình thường 135–145 mmol/L; > 145 mmol/L là tăng Natri máu, và ≥ 158–160 mmol/L là tăng Na⁺ nặng nguy cơ thần kinh cao.',
    },
    {
      id: 'hyperna-c10',
      type: 'true_false',
      category: 'Dịch mất tiếp diễn',
      prompt:
        'Khi tính tốc độ truyền bù nước cho bệnh nhân tăng Na⁺ máu đang sốt cao hoặc đa niệu, chỉ cần tính lượng nước tự do thiếu ban đầu mà không cần cộng thêm lượng nước mất tiếp diễn.',
      correctAnswer: false,
      explanation:
        'SAI. Nếu không cộng thêm mất nước không nhận biết (sốt, hô hấp) và thanh thải nước tự do qua nước tiểu (cH₂Oe), Na⁺ máu sẽ không giảm đúng mục tiêu hoặc tiếp tục tăng.',
    },
    {
      id: 'hyperna-c11',
      type: 'mcq',
      category: 'Phân loại nguyên nhân',
      prompt:
        'Nguyên nhân phổ biến nhất gây tăng Na⁺ máu trên lâm sàng thuộc nhóm thể tích nào?',
      options: [
        'Giảm thể tích (mất nước nhiều hơn mất muối)',
        'Tăng thể tích (quá tải muối)',
        'Giả tăng Na⁺ máu do tăng lipid',
        'Đái tháo nhạt do thận bẩm sinh',
      ],
      correctOption: 'Giảm thể tích (mất nước nhiều hơn mất muối)',
      explanation:
        'Giảm thể tích (thiếu nước uống ở người già/mê sảng/viêm niêm mạc miệng, lợi niệu thẩm thấu, tiêu chảy) là nguyên nhân phổ biến nhất gây tăng Na⁺ máu.',
    },
    {
      id: 'hyperna-c12',
      type: 'mcq',
      category: 'Phân độ nặng',
      prompt:
        'Mức Na⁺ huyết thanh nào trong app được phân loại là "Tăng Na⁺ NẶNG — nguy cơ thần kinh cao"?',
      options: ['≥ 158–160 mmol/L', '≥ 146 mmol/L', '≥ 150 mmol/L', '≥ 152 mmol/L'],
      correctOption: '≥ 158–160 mmol/L',
      explanation:
        'Theo phân tầng trong app, Na⁺ từ 146–157 mmol/L là tăng Na⁺ máu trung bình, còn ≥ 158–160 mmol/L là tăng Na⁺ NẶNG với nguy cơ rối loạn ý thức, co giật và xuất huyết nội sọ cao.',
    },
    {
      id: 'hyperna-c13',
      type: 'true_false',
      category: 'Công thức cH₂Oe',
      prompt:
        'Nếu tổng (Na⁺ niệu + K⁺ niệu) nhỏ hơn Na⁺ huyết thanh, giá trị thanh thải nước tự do (cH₂Oe) sẽ dương, nghĩa là bệnh nhân đang mất nước tự do qua nước tiểu.',
      correctAnswer: true,
      explanation:
        'ĐÚNG. cH₂Oe = UV × [1 − (UNa + UK) / SNa]. Khi (UNa + UK) < SNa thì cH₂Oe > 0, bệnh nhân đang mất nước tự do qua thận và cần cộng bù lượng này.',
    },
    {
      id: 'hyperna-c14',
      type: 'mcq',
      category: 'Dịch truyền',
      prompt: 'Glucose 5% (D5W) cung cấp bao nhiêu phần trăm nước tự do khi truyền tĩnh mạch?',
      options: ['100% nước tự do (0 mmol/L Na⁺)', '50% nước tự do (77 mmol/L Na⁺)', '25% nước tự do', '0% nước tự do'],
      correctOption: '100% nước tự do (0 mmol/L Na⁺)',
      explanation:
        'Glucose trong D5W được chuyển hóa nhanh tạo nước và CO₂, nên D5W chứa 0 mmol/L Na⁺ và cung cấp 100% nước tự do đường tĩnh mạch.',
    },
    {
      id: 'hyperna-c15',
      type: 'fill_blank',
      category: 'Tốc độ & Thời gian',
      prompt:
        'Trong tăng Natri máu mạn tính (> 48h hoặc không rõ thời điểm), tốc độ giảm Na⁺ chuẩn mà app dùng để tính thời gian truyền khuyến nghị T = (Na hiện tại − Na mục tiêu) / tốc độ là ______ mmol/L/giờ.',
      inputMode: 'numeric',
      expectedNumber: 0.4,
      tolerance: 0.02,
      displayAnswer: '0,4',
      unit: 'mmol/L/giờ',
      placeholder: 'VD: 0,4',
      explanation:
        'App dùng tốc độ giảm chuẩn 0,4 mmol/L/giờ cho tăng Na⁺ mạn tính (tương đương giảm ~9,6 mmol/L trong 24 giờ, đảm bảo an toàn dưới trần cứng 0,5 mmol/L/giờ và 10–12 mmol/L/24h).',
    },
    {
      id: 'hyperna-c16',
      type: 'fill_blank',
      category: 'Tốc độ & Thời gian',
      prompt:
        'Với tốc độ giảm chuẩn 0,4 mmol/L/giờ ở tăng Na⁺ mạn tính, mức giảm Na⁺ dự kiến sau 24 giờ đầu tiên bằng ______ mmol/L.',
      inputMode: 'numeric',
      expectedNumber: 9.6,
      tolerance: 0.1,
      displayAnswer: '9,6',
      unit: 'mmol/L',
      placeholder: 'VD: 9,6',
      explanation:
        '0,4 mmol/L/giờ × 24 giờ = 9,6 mmol/L/24h — nằm chính giữa khoảng mục tiêu an toàn 8–10 mmol/L trong 24 giờ đầu ở thể mạn tính.',
    },
    {
      id: 'hyperna-c17',
      type: 'fill_blank',
      category: 'An toàn thần kinh',
      prompt:
        'Trong tăng Natri máu mạn tính, trần cứng tốc độ giảm Na⁺ tối đa theo giờ để phòng ngừa phù não hồi ứng là ≤ ______ mmol/L/giờ.',
      inputMode: 'numeric',
      expectedNumber: 0.5,
      tolerance: 0.02,
      displayAnswer: '0,5',
      unit: 'mmol/L/giờ',
      placeholder: 'VD: 0,5',
      explanation:
        'ALERT 1 (Đỏ) sẽ cảnh báo ngay nếu tốc độ hạ Na⁺ thể mạn vượt > 0,5 mmol/L/giờ hoặc > 10–12 mmol/L/24 giờ vì nguy cơ phù não hồi ứng và co giật.',
    },
    {
      id: 'hyperna-c18',
      type: 'fill_blank',
      category: 'Dịch mất tiếp diễn',
      prompt:
        'Theo Phác đồ Bộ Y tế trong app Tăng Natri máu, lượng nước mất không nhận biết cơ bản (qua da, hô hấp, phân) được cộng mặc định khi bật tùy chọn nước mất tiếp diễn là +______ mL/giờ.',
      inputMode: 'numeric',
      expectedNumber: 30,
      tolerance: 0,
      displayAnswer: '30',
      unit: 'mL/giờ',
      placeholder: 'Nhập mL/giờ...',
      explanation:
        'Mất nước không nhận biết nền theo BYT là +30 mL/giờ (~720 mL/ngày), cộng thêm khi sốt (+100–150 mL/ngày cho mỗi 1°C trên 37°C) và thanh thải nước tự do qua nước tiểu (cH₂Oe).',
    },
    {
      id: 'hyperna-c19',
      type: 'fill_blank',
      category: 'Nước tự do thiếu (BYT)',
      prompt:
        'Trong công thức BYT tính Tổng lượng nước tự do thiếu: Nước thiếu (L) = TBW × (Na⁺ hiện tại / ______ − 1), nồng độ Na⁺ đích ở mẫu số là bao nhiêu mmol/L?',
      inputMode: 'numeric',
      expectedNumber: 140,
      tolerance: 0,
      displayAnswer: '140',
      unit: 'mmol/L',
      placeholder: 'Nhập Na⁺ đích...',
      explanation:
        'Công thức Free Water Deficit theo BYT tính tổng lượng nước tự do cần để đưa Na⁺ máu về mức chuẩn 140 mmol/L: Nước thiếu (L) = TBW × (Na⁺ hiện tại / 140 − 1).',
    },
    {
      id: 'hyperna-c20',
      type: 'fill_blank',
      category: 'Tăng Na⁺ cấp tính',
      prompt:
        'Trong tăng Natri máu CẤP tính thực sự (khởi phát chắc chắn ≤ 24–48 giờ), tốc độ hạ Na⁺ chuẩn trong giai đoạn đầu (6–10 giờ đầu) là ______ mmol/L/giờ (tối đa 1–2 mmol/L/giờ) để chống co rút tế bào não cấp.',
      inputMode: 'numeric',
      expectedNumber: 1,
      tolerance: 0,
      displayAnswer: '1',
      unit: 'mmol/L/giờ',
      placeholder: 'VD: 1',
      explanation:
        'Với tăng Na⁺ cấp thực sự (≤ 24–48h), giai đoạn đầu 6–10h hạ 1 mmol/L/giờ (tối đa 1–2 mmol/L/giờ), sau đó giảm chậm xuống ≤ 0,5 mmol/L/giờ để đưa về < 145 mmol/L trong 24 giờ.',
    },
    {
      id: 'hyperna-c21',
      type: 'fill_blank',
      category: 'Đường huyết & Dịch truyền',
      prompt:
        'Trong thuật toán tự động của app Tăng Natri máu, khi đường huyết vượt trên ______ mmol/L (> 200 mg/dL), hệ thống tự động chuyển đề xuất dịch tĩnh mạch từ Glucose 5% (D5W) sang NaCl 0,45%.',
      inputMode: 'numeric',
      expectedNumber: 11.1,
      tolerance: 0.1,
      displayAnswer: '11,1',
      unit: 'mmol/L',
      placeholder: 'VD: 11,1',
      explanation:
        'Khi đường huyết > 11,1 mmol/L (> 200 mg/dL), truyền Glucose 5% dễ làm tăng đường huyết nặng hơn và gây lợi niệu thẩm thấu mất thêm nước tự do → app tự động chuyển sang NaCl 0,45% (77 mmol/L).',
    },
    {
      id: 'hyperna-c22',
      type: 'fill_blank',
      category: 'Đái tháo nhạt',
      prompt:
        'Tên viết tắt quốc tế mới (2024–2026) dùng trong app để chỉ Đái tháo nhạt do thận (thận kháng ADH — hay gặp do tăng Calci máu ác tính hoặc Cisplatin) là ______.',
      inputMode: 'text',
      acceptedTexts: ['AVP-R', 'AVPR', 'NDI', 'Arginine Vasopressin Resistance'],
      displayAnswer: 'AVP-R',
      placeholder: 'VD: AVP-R',
      explanation:
        'AVP-R (Arginine Vasopressin Resistance) là danh pháp mới cho Đái tháo nhạt do thận (thận kháng ADH), rất hay gặp ở bệnh nhân ung thư có tăng Ca²⁺ ác tính, hạ K⁺ nặng hoặc dùng Cisplatin, Ifosfamide, Amphotericin B, Foscarnet.',
    },
    {
      id: 'hyperna-c23',
      type: 'fill_blank',
      category: 'Đái tháo nhạt',
      prompt:
        'Tên viết tắt quốc tế mới (2024–2026) dùng trong app để chỉ Đái tháo nhạt trung ương (thiếu tiết ADH — do di căn tuyến yên, u não, xạ trị sọ, AML) là ______.',
      inputMode: 'text',
      acceptedTexts: ['AVP-D', 'AVPD', 'CDI', 'Arginine Vasopressin Deficiency'],
      displayAnswer: 'AVP-D',
      placeholder: 'VD: AVP-D',
      explanation:
        'AVP-D (Arginine Vasopressin Deficiency) là danh pháp mới cho Đái tháo nhạt trung ương do thiếu bài tiết ADH từ tuyến yên/vùng dưới đồi và đáp ứng với Desmopressin (Minirin/DDAVP).',
    },
    {
      id: 'hyperna-c24',
      type: 'true_false',
      category: 'Phân loại cấp / mạn',
      prompt:
        'Nếu bệnh nhân vào viện có tăng Na⁺ máu nhưng không xác định rõ thời điểm khởi phát, nên xử trí như tăng Na⁺ CẤP tính (hạ 1–2 mmol/L/giờ) để nhanh chóng bảo vệ tế bào não.',
      correctAnswer: false,
      explanation:
        'SAI. Mọi trường hợp không rõ thời điểm khởi phát BẮT BUỘC xử trí như tăng Na⁺ MẠN tính (> 48 giờ): hạ từ từ ≤ 0,5 mmol/L/giờ và ≤ 10–12 mmol/L/24h để phòng phù não hồi ứng.',
    },
    {
      id: 'hyperna-c25',
      type: 'true_false',
      category: 'An toàn thần kinh',
      prompt:
        'Nếu bệnh nhân đột ngột xuất hiện co giật hoặc tri giác xấu đi trong lúc đang truyền dịch hạ Na⁺ máu, hành động khẩn cấp đầu tiên là NGỪNG NGAY dịch nhược trương vì nghi ngờ phù não hồi ứng.',
      correctAnswer: true,
      explanation:
        'ĐÚNG. Co giật hoặc xấu đi về tri giác trong lúc đang hạ Na⁺ là dấu hiệu báo động đỏ của phù não hồi ứng: phải ngừng ngay dịch nhược trương, kiểm tra Na⁺ máu ngay và hội chẩn hồi sức / cân nhắc NaCl 3%.',
    },
    {
      id: 'hyperna-c26',
      type: 'true_false',
      category: 'Đái tháo nhạt',
      prompt:
        'Trong Đái tháo nhạt do thận (AVP-R) do tăng Calci máu ác tính hoặc Cisplatin, dùng Desmopressin (DDAVP) đơn thuần sẽ giúp kiểm soát hoàn toàn tình trạng đa niệu loãng.',
      correctAnswer: false,
      explanation:
        'SAI. Trong AVP-R, ống thận kháng lại ADH nên không đáp ứng với DDAVP chuẩn; bắt buộc điều trị nguyên nhân gốc (hạ Calci máu, bù Kali, ngừng thuốc độc thận) và bù đủ nước tự do mất tiếp diễn (cH₂Oe).',
    },
    {
      id: 'hyperna-c27',
      type: 'true_false',
      category: 'Công thức Adrogué–Madias',
      prompt:
        'Trong công thức Adrogué–Madias điều trị tăng Na⁺ máu, khi pha thêm KCl vào chai dịch truyền nhược trương thì mức hạ Na⁺ máu dự kiến của mỗi lít dịch sẽ giảm đi (ít âm hơn).',
      correctAnswer: true,
      explanation:
        'ĐÚNG. Vì ΔNa⁺/1L = ([Na⁺]dịch + [K⁺]dịch − Na⁺ máu) / (TBW + 1), cộng thêm [K⁺] vào tử số làm tăng tổng nồng độ cation của dịch truyền nên làm giảm độ hạ Na⁺ trên mỗi lít dịch.',
    },
    {
      id: 'hyperna-c28',
      type: 'true_false',
      category: 'Hiệu chỉnh đường huyết',
      prompt:
        'Ở bệnh nhân tăng đường huyết nặng, giá trị Na⁺ hiệu chỉnh theo Glucose sẽ THẤP hơn giá trị Na⁺ đo được trên xét nghiệm.',
      correctAnswer: false,
      explanation:
        'SAI. Tăng đường huyết kéo nước từ nội bào ra ngoại bào làm pha loãng Na⁺ đo được; do đó Na⁺ hiệu chỉnh = Na⁺ đo + 0,4 × (Glucose − 5,6) luôn CAO hơn Na⁺ đo được (và phản ánh mức thiếu nước tự do thực sự còn nặng hơn!).',
    },
    {
      id: 'hyperna-c29',
      type: 'true_false',
      category: 'Lựa chọn dịch truyền',
      prompt:
        'Mọi bệnh nhân tăng Na⁺ máu đẳng thể tích cần truyền tĩnh mạch đều phải dùng NaCl 0,9% làm dịch đầu tay ngay cả khi huyết động hoàn toàn ổn định.',
      correctAnswer: false,
      explanation:
        'SAI. Khi tăng Na⁺ đẳng thể tích có huyết động ổn định và cần truyền TM, dịch ưu tiên là Glucose 5% (D5W) — hoặc NaCl 0,45% nếu tăng đường huyết. NaCl 0,9% chỉ là Bước 1 khi có tụt HA / sốc giảm thể tích.',
    },
    {
      id: 'hyperna-c30',
      type: 'mcq',
      category: 'Sinh lý bệnh',
      prompt:
        'Cơ chế nào giải thích vì sao hạ Na⁺ quá nhanh (> 10–12 mmol/L/24h) trong tăng Na⁺ máu MẠN tính (> 48 giờ) gây phù não hồi ứng và co giật?',
      options: [
        'Tế bào não đã thích nghi bằng cách tích lũy các chất thẩm thấu nội bào; hạ Na⁺ ngoại bào quá nhanh sẽ kéo nước ồ ạt vào tế bào não',
        'Tế bào não bị co rút mạnh thêm do mất nước ra khoang kẽ',
        'Tủy thận tăng tiết đột ngột ADH gây hủy myelin cầu não',
        'Do tăng Kali máu thứ phát làm ngưng tim',
      ],
      correctOption:
        'Tế bào não đã thích nghi bằng cách tích lũy các chất thẩm thấu nội bào; hạ Na⁺ ngoại bào quá nhanh sẽ kéo nước ồ ạt vào tế bào não',
      explanation:
        'Sau > 48 giờ tăng Na⁺ máu, tế bào não tích lũy các chất thẩm thấu hữu cơ nội bào để giữ thể tích. Nếu hạ áp lực thẩm thấu máu quá nhanh, nước sẽ đi ồ ạt vào tế bào não gây phù não hồi ứng (rebound cerebral edema).',
    },
    {
      id: 'hyperna-c31',
      type: 'mcq',
      category: 'Sinh lý bệnh',
      prompt:
        'Về mặt áp lực thẩm thấu máu, mọi trường hợp tăng Natri máu (Na⁺ > 145 mmol/L) đều đi kèm tình trạng nào sau đây?',
      options: [
        'Luôn đi kèm tăng áp lực thẩm thấu máu (hyperosmolality) và mất nước nội bào',
        'Có thể gặp thể nhược trương hoặc đẳng trương giống hạ Na⁺ máu',
        'Luôn đi kèm giảm áp lực thẩm thấu máu',
        'Chỉ tăng áp lực thẩm thấu khi đường huyết > 20 mmol/L',
      ],
      correctOption:
        'Luôn đi kèm tăng áp lực thẩm thấu máu (hyperosmolality) và mất nước nội bào',
      explanation:
        'Khác với hạ Na⁺ máu, tăng Na⁺ máu (> 145 mmol/L) LUÔN đi kèm tăng áp lực thẩm thấu huyết tương, gây kéo nước từ tế bào ra ngoài (đặc biệt co rút tế bào não cấp nếu tăng nhanh).',
    },
    {
      id: 'hyperna-c32',
      type: 'mcq',
      category: 'Tăng Na⁺ cấp tính',
      prompt:
        'Phác đồ 2 giai đoạn được khuyến cáo trong app cho Tăng Na⁺ máu CẤP tính thực sự (xác định chắc chắn ≤ 24–48 giờ) là:',
      options: [
        'Hạ 1 mmol/L/giờ (tối đa 1–2 mmol/L/giờ) trong 6–10 giờ đầu, sau đó giảm chậm xuống ≤ 0,5 mmol/L/giờ để đưa về < 145 mmol/L trong 24 giờ',
        'Hạ đều 0,2 mmol/L/giờ liên tục trong 72 giờ',
        'Hạ 5 mmol/L/giờ trong 3 giờ đầu để đưa ngay về 138 mmol/L',
        'Hạ tối đa 6 mmol/L trong 24 giờ đầu bất kể thời gian khởi phát',
      ],
      correctOption:
        'Hạ 1 mmol/L/giờ (tối đa 1–2 mmol/L/giờ) trong 6–10 giờ đầu, sau đó giảm chậm xuống ≤ 0,5 mmol/L/giờ để đưa về < 145 mmol/L trong 24 giờ',
      explanation:
        'Ở thể cấp thực sự (≤ 24–48h), tế bào não chưa kịp tích lũy chất thẩm thấu nội bào nên cần hạ nhanh hơn (1 mmol/L/giờ, tối đa 1–2 mmol/L/giờ trong 6–10h đầu), sau đó hạ chậm ≤ 0,5 mmol/L/giờ về < 145 mmol/L trong 24h.',
    },
    {
      id: 'hyperna-c33',
      type: 'mcq',
      category: 'Tốc độ & Thời gian',
      prompt:
        'Trong tăng Na⁺ máu MẠN tính, ngoài mục tiêu giảm an toàn 8–10 mmol/L trong 24 giờ đầu, tổng thời gian dự kiến để bù hết lượng nước tự do thiếu đưa Na⁺ về 140 mmol/L thường kéo dài bao lâu?',
      options: ['48–72 giờ', '6–12 giờ', '12–18 giờ', '7–10 ngày'],
      correctOption: '48–72 giờ',
      explanation:
        'Do tốc độ giảm chuẩn ở thể mạn là 0,4 mmol/L/giờ (8–10 mmol/L/24h), việc bù đủ toàn bộ lượng nước tự do thiếu về 140 mmol/L thường cần tiến hành từ từ trong 48–72 giờ.',
    },
    {
      id: 'hyperna-c34',
      type: 'mcq',
      category: 'Cấp cứu biến chứng',
      prompt:
        'Bệnh nhân tăng Na⁺ mạn tính đang truyền D5W hạ Na⁺ máu thì đột ngột xuất hiện co giật và lơ mơ sâu hơn (nghi phù não hồi ứng). Chuỗi xử trí khẩn cấp ĐÚNG là:',
      options: [
        'Ngừng ngay dịch nhược trương, kiểm tra Na⁺ máu ngay và cân nhắc hội chẩn hồi sức / truyền NaCl 3% theo chỉ định chuyên khoa',
        'Tăng tốc độ truyền D5W gấp đôi để nhanh đưa Na⁺ về 140 mmol/L',
        'Tiêm ngay Desmopressin (DDAVP) 4 mcg tĩnh mạch',
        'Tiếp tục duy trì tốc độ D5W hiện tại và chờ xét nghiệm sáng hôm sau',
      ],
      correctOption:
        'Ngừng ngay dịch nhược trương, kiểm tra Na⁺ máu ngay và cân nhắc hội chẩn hồi sức / truyền NaCl 3% theo chỉ định chuyên khoa',
      explanation:
        'Khi xuất hiện co giật hoặc xấu tri giác trong lúc hạ Na⁺, phải NGỪNG NGAY dịch nhược trương, định lượng lại Na⁺ tức thì và hội chẩn hồi sức / cân nhắc truyền NaCl 3% để chống phù não hồi ứng.',
    },
    {
      id: 'hyperna-c35',
      type: 'mcq',
      category: 'Dịch mất tiếp diễn',
      prompt:
        'Khi tính nước mất tiếp diễn ở bệnh nhân tăng Na⁺ máu đang SỐT, mỗi 1°C thân nhiệt tăng trên 37°C làm tăng lượng nước mất không nhận biết thêm khoảng bao nhiêu?',
      options: [
        '+100–150 mL/ngày (trung bình ~5,2 mL/giờ cho mỗi 1°C trên 37°C)',
        '+1.000 mL/ngày cho mỗi 1°C trên 37°C',
        '+10 mL/ngày cho mỗi 1°C trên 37°C',
        'Sốt không làm thay đổi lượng nước mất không nhận biết',
      ],
      correctOption:
        '+100–150 mL/ngày (trung bình ~5,2 mL/giờ cho mỗi 1°C trên 37°C)',
      explanation:
        'Ngoài mức mất không nhận biết cơ bản +30 mL/giờ, mỗi 1°C sốt trên 37°C làm mất thêm +100–150 mL/ngày (app tính trung bình 125 mL/ngày ≈ 5,2 mL/giờ cho mỗi 1°C trên 37°C).',
    },
    {
      id: 'hyperna-c36',
      type: 'mcq',
      category: 'Theo dõi xét nghiệm',
      prompt:
        'Theo ALERT 5 trong app Tăng Natri máu, lịch kiểm tra lại điện giải đồ (Na⁺, K⁺), Glucose và bilan dịch vào–ra được khuyến cáo như thế nào?',
      options: [
        'Mỗi 4–6 giờ ở thể mạn tính và mỗi 2–4 giờ ở thể cấp tính',
        'Mỗi 24 giờ cho cả thể cấp và thể mạn',
        'Mỗi 12 giờ ở thể mạn tính và mỗi 8 giờ ở thể cấp tính',
        'Chỉ kiểm tra Na⁺, không cần theo dõi Glucose và bilan dịch',
      ],
      correctOption: 'Mỗi 4–6 giờ ở thể mạn tính và mỗi 2–4 giờ ở thể cấp tính',
      explanation:
        'ALERT 5 nhắc định lượng lại điện giải đồ (Na⁺, K⁺), Glucose và bilan dịch vào–ra mỗi 4–6 giờ ở thể mạn và mỗi 2–4 giờ ở thể cấp để điều chỉnh tốc độ truyền thực tế.',
    },
    {
      id: 'hyperna-c37',
      type: 'mcq',
      category: 'Hiệu chỉnh đường huyết',
      prompt:
        'Trong tài liệu Tăng Natri máu (Spec mục 2.1), công thức hiệu chỉnh Na⁺ máu khi tăng đường huyết (tính theo mmol/L, với Glucose ≤ 400 mg/dL) là:',
      options: [
        'Na⁺ hiệu chỉnh = Na⁺ đo + 0,4 × (Glucose [mmol/L] − 5,6) — và dùng hệ số 2,4 mỗi 100 mg/dL nếu Glucose > 400 mg/dL',
        'Na⁺ hiệu chỉnh = Na⁺ đo − 0,4 × (Glucose [mmol/L] − 5,6)',
        'Na⁺ hiệu chỉnh = Na⁺ đo + 1,6 × (Glucose [mmol/L] − 5,6)',
        'Na⁺ hiệu chỉnh = Na⁺ đo + 0,1 × Glucose [mmol/L]',
      ],
      correctOption:
        'Na⁺ hiệu chỉnh = Na⁺ đo + 0,4 × (Glucose [mmol/L] − 5,6) — và dùng hệ số 2,4 mỗi 100 mg/dL nếu Glucose > 400 mg/dL',
      explanation:
        'Theo Spec Tăng Natri máu mục 2.1: Na⁺ hiệu chỉnh = Na⁺ đo + 0,4 × (Glucose [mmol/L] − 5,6), và chuyển sang hệ số 2,4 cho mỗi 100 mg/dL khi Glucose > 400 mg/dL.',
    },
    {
      id: 'hyperna-c38',
      type: 'mcq',
      category: 'Cảnh báo an toàn',
      prompt:
        'Điều kiện nào kích hoạt ALERT 3 (Vàng — Cảnh báo tăng đường huyết khi truyền Glucose 5%) trong app Tăng Natri máu?',
      options: [
        'Tốc độ truyền Glucose 5% > 150–200 mL/giờ, hoặc bệnh nhân đang dùng corticoid / đái tháo đường / đang tăng đường huyết',
        'Bệnh nhân uống nước tự do qua sonde > 500 mL/ngày',
        'Truyền NaCl 0,9% tốc độ 100 mL/giờ',
        'Na⁺ máu từ 146–150 mmol/L ở người trẻ không có bệnh nền',
      ],
      correctOption:
        'Tốc độ truyền Glucose 5% > 150–200 mL/giờ, hoặc bệnh nhân đang dùng corticoid / đái tháo đường / đang tăng đường huyết',
      explanation:
        'ALERT 3 bật khi truyền D5W với tốc độ cao (> 150–200 mL/giờ) hoặc ở bệnh nhân dùng corticoid/đái tháo đường, khuyến nghị chuyển NaCl 0,45% hoặc theo dõi đường huyết mao mạch sát.',
    },
    {
      id: 'hyperna-c39',
      type: 'mcq',
      category: 'Đường huyết & Dịch truyền',
      prompt:
        'Tại sao truyền Glucose 5% (D5W) tốc độ cao cho bệnh nhân đang tăng đường huyết có thể phản tác dụng và làm tăng Na⁺ máu NẶNG THÊM?',
      options: [
        'Gây tăng đường huyết nặng hơn dẫn đến lợi niệu thẩm thấu (osmotic diuresis), kéo mất thêm nhiều nước tự do qua nước tiểu',
        'Vì dung dịch Glucose 5% chứa tới 154 mmol/L Na⁺',
        'Vì Glucose kích thích tăng tiết Aldosterone giữ muối cấp tính',
        'Vì Glucose kết tủa với Na⁺ trong lòng mạch',
      ],
      correctOption:
        'Gây tăng đường huyết nặng hơn dẫn đến lợi niệu thẩm thấu (osmotic diuresis), kéo mất thêm nhiều nước tự do qua nước tiểu',
      explanation:
        'Khi đường huyết vượt ngưỡng tái hấp thu thận, glucose niệu kéo theo lợi niệu thẩm thấu thải ra lượng lớn nước tự do, khiến tình trạng tăng Na⁺ máu xấu đi dù đang truyền D5W.',
    },
    {
      id: 'hyperna-c40',
      type: 'mcq',
      category: 'Lựa chọn dịch truyền',
      prompt:
        'Bệnh nhân tăng Na⁺ máu GIẢM THỂ TÍCH (mất nước nhiều hơn mất muối), huyết động hiện đã ỔN ĐỊNH nhưng không uống/sonde được (cần truyền TM). App tự động đề xuất loại dịch nào?',
      options: [
        'NaCl 0,45% (77 mmol/L — nhược trương) để vừa bù dịch lòng mạch vừa hạ Na⁺ an toàn',
        'NaCl 3% (513 mmol/L)',
        'Glucose 5% + Furosemide TM',
        'Albumin 20% đơn thuần',
      ],
      correctOption:
        'NaCl 0,45% (77 mmol/L — nhược trương) để vừa bù dịch lòng mạch vừa hạ Na⁺ an toàn',
      explanation:
        'Với Truyền TM + Giảm thể tích (huyết động ổn định), app tự động khuyến nghị NaCl 0,45% (77 mmol/L) — hoặc NaCl 0,9% nếu vẫn còn dấu thiếu dịch lòng mạch rõ.',
    },
    {
      id: 'hyperna-c41',
      type: 'mcq',
      category: 'Dịch truyền & Công thức',
      prompt:
        'Khi nào dung dịch NaCl 0,9% (154 mmol/L, không pha thêm KCl) KHÔNG THỂ làm hạ nồng độ Na⁺ máu theo công thức Adrogué–Madias?',
      options: [
        'Khi Na⁺ máu hiện tại ≤ 154 mmol/L (vì [Na⁺]dịch ≥ [Na⁺]máu nên ΔNa⁺/1L ≥ 0)',
        'Khi Na⁺ máu hiện tại > 160 mmol/L',
        'NaCl 0,9% không bao giờ hạ được Na⁺ máu ở bất kỳ mức Na⁺ nào',
        'Chỉ khi bệnh nhân có cân nặng > 70 kg',
      ],
      correctOption:
        'Khi Na⁺ máu hiện tại ≤ 154 mmol/L (vì [Na⁺]dịch ≥ [Na⁺]máu nên ΔNa⁺/1L ≥ 0)',
      explanation:
        'Theo Adrogué–Madias, một dịch chỉ hạ được Na⁺ khi ([Na⁺]dịch + [K⁺]dịch) < Na⁺ máu. Nếu Na⁺ máu ≤ 154 mmol/L, NaCl 0,9% (154 mmol/L) không thể hạ Na⁺ — chỉ dùng Bước 1 hồi sức tụt HA rồi chuyển NaCl 0,45% / D5W.',
    },
    {
      id: 'hyperna-c42',
      type: 'mcq',
      category: 'Ung bướu',
      prompt:
        'Tập hợp nào sau đây mô tả đúng các nguyên nhân đặc thù của bệnh nhân UNG THƯ gây tăng Na⁺ máu GIẢM THỂ TÍCH?',
      options: [
        'Viêm niêm mạc miệng/khó nuốt/mê sảng làm giảm uống nước, tăng đường huyết do corticoid liều cao, tiêu chảy/nôn do hóa xạ trị, giải áp tắc nghẽn niệu quản do u chậu',
        'Di căn tuyến yên và bạch cầu cấp AML',
        'Truyền NaCl 0,9% kéo dài tại ICU và hội chứng Conn',
        'SIADH do ung thư phổi tế bào nhỏ SCLC và Vincristine',
      ],
      correctOption:
        'Viêm niêm mạc miệng/khó nuốt/mê sảng làm giảm uống nước, tăng đường huyết do corticoid liều cao, tiêu chảy/nôn do hóa xạ trị, giải áp tắc nghẽn niệu quản do u chậu',
      explanation:
        'Ở bệnh nhân ung thư, giảm thể tích dẫn tới tăng Na⁺ rất hay gặp do không uống được nước (viêm niêm mạc, khó nuốt, mê sảng), corticoid liều cao gây tăng đường huyết, nôn/tiêu chảy hóa xạ trị và đa niệu sau giải áp tắc nghẽn niệu quản.',
    },
    {
      id: 'hyperna-c43',
      type: 'mcq',
      category: 'Nguyên nhân',
      prompt:
        'Nhóm tác nhân nào sau đây gây tăng Na⁺ máu giảm thể tích thông qua cơ chế LỢI NIỆU THẨM THẤU (osmotic diuresis)?',
      options: [
        'Tăng đường huyết, nuôi ăn giàu đạm/ure cao, truyền Mannitol',
        'Truyền Glucose 5% tốc độ chậm và uống nước lọc',
        'Di căn tuyến yên và xạ trị vùng dưới đồi',
        'Suy giáp nặng và hội chứng thận hư',
      ],
      correctOption: 'Tăng đường huyết, nuôi ăn giàu đạm/ure cao, truyền Mannitol',
      explanation:
        'Lợi niệu thẩm thấu (do tăng đường huyết, nuôi ăn giàu đạm tạo tải lượng ure lớn, hoặc truyền Mannitol) gây mất nước tự do nhiều hơn mất muối qua nước tiểu, dẫn đến tăng Na⁺ máu giảm thể tích.',
    },
    {
      id: 'hyperna-c44',
      type: 'mcq',
      category: 'Ung bướu & Đái tháo nhạt',
      prompt:
        'Theo ALERT 4 trong app Tăng Natri máu, khi bệnh nhân ung thư có đa niệu loãng kèm tăng Na⁺ máu (nghi AVP-R), 2 rối loạn điện giải nào BẮT BUỘC phải kiểm tra và điều trị đồng thời?',
      options: [
        'Tăng Calci máu ác tính (Calci hiệu chỉnh) và Hạ Kali máu nặng',
        'Hạ Calci máu và Tăng Kali máu',
        'Tăng Phospho máu và Tăng Acid uric máu',
        'Tăng Magie máu và Hạ Clo máu',
      ],
      correctOption: 'Tăng Calci máu ác tính (Calci hiệu chỉnh) và Hạ Kali máu nặng',
      explanation:
        'Tăng Calci máu ác tính và hạ Kali máu nặng đều làm ống thận kháng ADH (gây Đái tháo nhạt do thận AVP-R) — ALERT 4 nhắc bắt buộc tầm soát và xử trí đồng thời bên cạnh rà soát thuốc độc thận.',
    },
    {
      id: 'hyperna-c45',
      type: 'mcq',
      category: 'Ung bướu & Đái tháo nhạt',
      prompt:
        'Trong Đái tháo nhạt trung ương (AVP-D) ở bệnh nhân ung thư, di căn tuyến yên / vùng dưới đồi thường gặp nhất từ các ung thư nguyên phát nào và bệnh máu ác tính nào được nhắc trong app?',
      options: [
        'Ung thư vú, ung thư phổi (di căn tuyến yên/dưới đồi) và bạch cầu cấp dòng tủy (AML)',
        'Ung thư da tế bào đáy và đa hồng cầu nguyên phát',
        'Ung thư đại tràng giai đoạn I và thiếu máu thiếu sắt',
        'Ung thư tiền liệt tuyến khu trú và giảm tiểu cầu miễn dịch',
      ],
      correctOption:
        'Ung thư vú, ung thư phổi (di căn tuyến yên/dưới đồi) và bạch cầu cấp dòng tủy (AML)',
      explanation:
        'Tab Nguyên nhân & Ung bướu lưu ý AVP-D gặp trong di căn tuyến yên/vùng dưới đồi (ung thư vú, ung thư phổi), u não, sau xạ trị sọ não và bệnh bạch cầu cấp (AML).',
    },
    {
      id: 'hyperna-c46',
      type: 'mcq',
      category: 'Đái tháo nhạt',
      prompt:
        'Khi sử dụng Desmopressin (Minirin / DDAVP) phối hợp bù nước tự do để điều trị Đái tháo nhạt trung ương (AVP-D) có tăng Na⁺ máu, lưu ý an toàn quan trọng nhất là gì?',
      options: [
        'Theo dõi sát Na⁺ máu và lượng nước tiểu để tránh Na⁺ tụt quá nhanh vượt trần an toàn (nguy cơ phù não hồi ứng)',
        'Không cần đo lại Na⁺ máu vì DDAVP tự khóa Na⁺ ở đúng 140 mmol/L',
        'Luôn phối hợp truyền nhanh NaCl 3% song song với DDAVP',
        'Chỉ dùng DDAVP khi Na⁺ máu > 170 mmol/L',
      ],
      correctOption:
        'Theo dõi sát Na⁺ máu và lượng nước tiểu để tránh Na⁺ tụt quá nhanh vượt trần an toàn (nguy cơ phù não hồi ứng)',
      explanation:
        'DDAVP chặn đột ngột lượng nước tự do mất qua nước tiểu; nếu vẫn truyền dịch nhược trương tốc độ cao mà không theo dõi sát, Na⁺ máu có thể tụt quá nhanh gây phù não hồi ứng.',
    },
    {
      id: 'hyperna-c47',
      type: 'mcq',
      category: 'Tăng thể tích (ICU)',
      prompt:
        'Tình huống nào sau đây là nguyên nhân điển hình gây Tăng Na⁺ máu TĂNG THỂ TÍCH (quá tải muối — phù ngoại vi, tăng cân, tĩnh mạch cổ nổi) hay gặp tại ICU / khoa nội trú?',
      options: [
        'Truyền nhiều NaCl 0,9% kéo dài không kèm nước tự do, truyền NaCl 3%, NaHCO₃, bù KCl ưu trương trên nền suy thận, hoặc hội chứng Cushing/Conn',
        'Bệnh nhân ăn nhạt và uống nhiều nước lọc',
        'Nôn ói nhiều và tiêu chảy nặng không được bù dịch',
        'Đái tháo nhạt do thận thứ phát sau Amphotericin B',
      ],
      correctOption:
        'Truyền nhiều NaCl 0,9% kéo dài không kèm nước tự do, truyền NaCl 3%, NaHCO₃, bù KCl ưu trương trên nền suy thận, hoặc hội chứng Cushing/Conn',
      explanation:
        'Tăng Na⁺ tăng thể tích chủ yếu do nguyên nhân y khoa (iatrogenic) tại nội trú/ICU khi truyền lượng lớn NaCl 0,9%, NaCl 3%, NaHCO₃ hoặc KCl ưu trương trên nền suy thận mà thiếu bổ sung nước tự do.',
    },
    {
      id: 'hyperna-c48',
      type: 'mcq',
      category: 'Tăng thể tích (ICU)',
      prompt:
        'Ở bệnh nhân Tăng Na⁺ máu TĂNG THỂ TÍCH (quá tải muối) kèm suy thận nặng / VÔ NIỆU không đáp ứng với Furosemide tĩnh mạch, biện pháp xử trí cần cân nhắc là:',
      options: [
        'Lọc máu (thay thế thận) với kiểm soát chặt tốc độ hạ Na⁺ an toàn',
        'Truyền nhanh 3.000 mL Glucose 5% mà không thải dịch',
        'Truyền thêm NaCl 0,45% tốc độ 200 mL/giờ',
        'Dùng Desmopressin (DDAVP) đường xịt mũi',
      ],
      correctOption: 'Lọc máu (thay thế thận) với kiểm soát chặt tốc độ hạ Na⁺ an toàn',
      explanation:
        'Khi tăng Na⁺ tăng thể tích kèm suy thận nặng/vô niệu, lợi tiểu quai không tạo được bilan muối âm và truyền thêm nhiều dịch sẽ gây phù phổi cấp → cần cân nhắc lọc máu kiểm soát tốc độ hạ Na⁺.',
    },
    {
      id: 'hyperna-c49',
      type: 'mcq',
      category: 'Công thức TBW',
      prompt:
        'Bệnh nhân NAM 72 tuổi (≥ 65 tuổi), cân nặng 60 kg bị tăng Natri máu. Tổng lượng nước cơ thể (TBW) ước tính để đưa vào công thức tính nước thiếu bằng bao nhiêu lít?',
      options: ['30,0 L (hệ số k = 0,50)', '36,0 L (hệ số k = 0,60)', '27,0 L (hệ số k = 0,45)', '42,0 L (hệ số k = 0,70)'],
      correctOption: '30,0 L (hệ số k = 0,50)',
      explanation:
        'Theo bảng hệ số TBW chuẩn: Nam < 65 = 0,60; Nam ≥ 65 hoặc Nữ < 65 = 0,50; Nữ ≥ 65 = 0,45. Do đó Nam 72 tuổi nặng 60 kg có TBW = 60 × 0,50 = 30,0 L.',
    },
    {
      id: 'hyperna-c50',
      type: 'mcq',
      category: 'Công thức cH₂Oe',
      prompt:
        'Khi tính thanh thải nước tự do qua nước tiểu cH₂Oe = UV × [1 − (UNa + UK)/SNa] cho ra giá trị ÂM (< 0 mL/giờ, tức UNa + UK > SNa), điều này có ý nghĩa gì và app xử lý phần cộng nước tiểu ra sao?',
      options: [
        'Thận đang cô đặc điện giải và giữ lại nước tự do (không mất nước tự do qua thận) → app cộng 0 mL/giờ từ nước tiểu vào nước mất tiếp diễn',
        'Bệnh nhân đang mất nước tự do dữ dội qua thận → phải cộng trị tuyệt đối |cH₂Oe| vào tốc độ truyền',
        'Bệnh nhân chắc chắn mắc Đái tháo nhạt trung ương nặng',
        'Phải trừ giá trị cH₂Oe âm ra khỏi mức mất không nhận biết 30 mL/giờ',
      ],
      correctOption:
        'Thận đang cô đặc điện giải và giữ lại nước tự do (không mất nước tự do qua thận) → app cộng 0 mL/giờ từ nước tiểu vào nước mất tiếp diễn',
      explanation:
        'Khi UNa + UK > SNa, cH₂Oe < 0 nghĩa là thận đang đáp ứng tốt bằng cách bài tiết nước tiểu cô đặc điện giải (không mất nước tự do), nên phần mất thêm qua nước tiểu được tính bằng 0 mL/giờ.',
    },
  ],
  generators: [
    // Dynamic 1: Free Water Deficit (BYT)
    (rng, seedTag) => {
      const combos: Array<{
        sex: 'male' | 'female';
        ageGroup: 'under65' | '65plus';
        label: string;
      }> = [
        { sex: 'male', ageGroup: 'under65', label: 'Nam 58 tuổi (< 65)' },
        { sex: 'male', ageGroup: '65plus', label: 'Nam 70 tuổi (≥ 65)' },
        { sex: 'female', ageGroup: 'under65', label: 'Nữ 50 tuổi (< 65)' },
        { sex: 'female', ageGroup: '65plus', label: 'Nữ 75 tuổi (≥ 65)' },
      ];
      const c = pickRandom(combos, rng);
      const w = pickRandom([50, 56, 60, 64, 70], rng);
      const na = pickRandom([154, 158, 161, 168], rng);
      const factor = getHyperNaTbwFactor(c.sex, c.ageGroup);
      const tbw = w * factor;
      const deficitL = Math.round(tbw * (na / 140 - 1) * 100) / 100;

      return {
        id: `hyperna-dyn-fwd-${seedTag}`,
        type: 'fill_blank',
        category: 'Nước tự do thiếu (BYT)',
        isDynamic: true,
        prompt: `Bệnh nhân ${c.label}, cân nặng ${w} kg (TBW = ${formatViNumber(tbw, 1)} L), có Na⁺ máu = ${na} mmol/L. Theo công thức BYT: Nước thiếu = TBW × (Na/140 − 1), lượng nước tự do thiếu bằng bao nhiêu lít? (Làm tròn 1–2 chữ số thập phân)`,
        inputMode: 'numeric',
        expectedNumber: deficitL,
        tolerance: 0.15,
        displayAnswer: formatViNumber(deficitL, 2),
        unit: 'L',
        placeholder: 'VD: 4,63',
        explanation: `TBW = ${w} × ${formatViNumber(factor, 2)} = ${formatViNumber(tbw, 1)} L. Lượng nước tự do thiếu = ${formatViNumber(tbw, 1)} × (${na} / 140 − 1) ≈ ${formatViNumber(deficitL, 2)} L.`,
      };
    },

    // Dynamic 2: Adrogué-Madias ΔNa+ per 1L D5W or NaCl 0.45%
    (rng, seedTag) => {
      const w = pickRandom([50, 60, 70], rng);
      const na = pickRandom([156, 158, 162, 166], rng);
      const isD5w = rng() < 0.5;
      const fluidNa = isD5w ? 0 : 77;
      const fluidName = isD5w ? 'Glucose 5% (0 mmol/L Na⁺)' : 'NaCl 0,45% (77 mmol/L Na⁺)';
      const tbw = w * 0.6;
      const delta = Math.round(((fluidNa - na) / (tbw + 1)) * 100) / 100;
      const absDelta = Math.abs(delta);
      const ans = `−${formatViNumber(absDelta, 2)} mmol/L`;

      return {
        id: `hyperna-dyn-am-${seedTag}`,
        type: 'mcq',
        category: 'Adrogué–Madias',
        isDynamic: true,
        prompt: `Nam 55 tuổi (< 65), nặng ${w} kg (TBW = ${formatViNumber(tbw, 0)} L), Na⁺ máu = ${na} mmol/L. Truyền 1 lít ${fluidName} sẽ làm thay đổi Na⁺ máu khoảng bao nhiêu theo công thức Adrogué–Madias?`,
        options: [
          ans,
          `−${formatViNumber(Math.round((absDelta + 1.5) * 100) / 100, 2)} mmol/L`,
          `−${formatViNumber(Math.max(0.4, Math.round((absDelta - 1.3) * 100) / 100), 2)} mmol/L`,
          `+${formatViNumber(absDelta, 2)} mmol/L`,
        ],
        correctOption: ans,
        explanation: `ΔNa⁺/1L = (${fluidNa} − ${na}) / (${formatViNumber(tbw, 0)} + 1) ≈ ${ans}.`,
      };
    },

    // Dynamic 3: Electrolyte-free water clearance (cH2Oe)
    (rng, seedTag) => {
      const uv = pickRandom([150, 200, 250, 300], rng);
      const sNa = pickRandom([155, 160], rng);
      const uSum = pickRandom([31, 40, 48, 62], rng);
      const uNa = Math.round(uSum * 0.6);
      const uK = uSum - uNa;
      const ch2oe = Math.round(
        calculateElectrolyteFreeWaterClearance(uv, uNa, uK, sNa) ?? 0
      );

      return {
        id: `hyperna-dyn-ch2oe-${seedTag}`,
        type: 'fill_blank',
        category: 'Công thức cH₂Oe',
        isDynamic: true,
        prompt: `Bệnh nhân tăng Na⁺ = ${sNa} mmol/L đang đa niệu UV = ${uv} mL/giờ, với Na⁺ niệu = ${uNa} mmol/L và K⁺ niệu = ${uK} mmol/L. Lượng nước tự do mất qua nước tiểu mỗi giờ (cH₂Oe = UV × [1 − (UNa+UK)/SNa]) xấp xỉ bao nhiêu mL/giờ?`,
        inputMode: 'numeric',
        expectedNumber: ch2oe,
        tolerance: 3,
        displayAnswer: String(ch2oe),
        unit: 'mL/giờ',
        placeholder: 'Nhập mL/giờ...',
        explanation: `cH₂Oe = ${uv} × [1 − (${uNa} + ${uK}) / ${sNa}] = ${uv} × (1 − ${uSum}/${sNa}) ≈ ${ch2oe} mL/giờ.`,
      };
    },
  ],
};
