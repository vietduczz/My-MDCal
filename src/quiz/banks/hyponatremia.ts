import {
  calculateKatzCorrection,
  getTbwFactor,
} from '../../modules/hyponatremia/calculations';
import { formatViNumber } from '../../utils/format';
import { pickRandom } from '../engine';
import type { TopicQuizBank } from '../types';

export const HYPONATREMIA_QUIZ_BANK: TopicQuizBank = {
  topicId: 'hyponatremia',
  curated: [
    {
      id: 'hypona-c1',
      type: 'mcq',
      category: 'Dịch truyền',
      prompt: 'Nồng độ Natri (Na⁺) trong dung dịch ưu trương NaCl 3% là bao nhiêu mmol/L?',
      options: ['513 mmol/L', '154 mmol/L', '130 mmol/L', '308 mmol/L'],
      correctOption: '513 mmol/L',
      explanation:
        'NaCl 3% chứa 513 mmol/L Na⁺ (trong khi NaCl 0,9% chứa 154 mmol/L và Ringer Lactate chứa 130 mmol/L Na⁺ + 4 mmol/L K⁺).',
    },
    {
      id: 'hypona-c2',
      type: 'fill_blank',
      category: 'Dịch truyền',
      prompt: 'Dung dịch NaCl 0,9% đẳng trương có nồng độ Na⁺ là ______ mmol/L.',
      inputMode: 'numeric',
      expectedNumber: 154,
      tolerance: 0,
      displayAnswer: '154',
      unit: 'mmol/L',
      placeholder: 'Nhập nồng độ Na⁺...',
      explanation:
        'NaCl 0,9% chứa 154 mmol/L Na⁺, là dịch ưu tiên phục hồi thể tích tuần hoàn trong hạ Natri máu giảm thể tích.',
    },
    {
      id: 'hypona-c3',
      type: 'mcq',
      category: 'An toàn ODS',
      prompt:
        'Với bệnh nhân hạ Na⁺ mạn tính thuộc nhóm NGUY CƠ CAO hủy myelin cầu não (ODS: Na⁺ ≤ 105, nghiện rượu, suy dinh dưỡng, hạ K⁺, xơ gan), mục tiêu nâng Na⁺ tối đa an toàn trong 24 giờ là bao nhiêu?',
      options: [
        '4–6 mmol/L/24 giờ (tuyệt đối không vượt 8 mmol/L/24 giờ)',
        '10–12 mmol/L/24 giờ',
        '12–15 mmol/L/24 giờ',
        '2–3 mmol/L/24 giờ',
      ],
      correctOption: '4–6 mmol/L/24 giờ (tuyệt đối không vượt 8 mmol/L/24 giờ)',
      explanation:
        'Nhóm nguy cơ ODS cao (Na⁺ ≤ 105 mmol/L, suy dinh dưỡng/suy kiệt ung thư, nghiện rượu, xơ gan, hạ K⁺ máu) cần giới hạn chặt tốc độ nâng Na⁺ chỉ 4–6 mmol/L/24h (trần tuyệt đối ≤ 8 mmol/L/24h).',
    },
    {
      id: 'hypona-c4',
      type: 'true_false',
      category: 'SIADH & Ung bướu',
      prompt:
        'Trong hạ Na⁺ máu do SIADH, truyền NaCl 0,9% đơn thuần luôn an toàn và giúp nâng Na⁺ máu ổn định.',
      correctAnswer: false,
      explanation:
        'SAI. Trong SIADH, nước tiểu thường cô đặc hơn NaCl 0,9%; truyền NaCl 0,9% có thể gây hiện tượng "khử muối" (desalination) làm Na⁺ máu TỤT THẤP THÊM.',
    },
    {
      id: 'hypona-c5',
      type: 'mcq',
      category: 'Cạm bẫy ung thư',
      prompt:
        'Bệnh nhân ung thư đang hóa trị Cisplatin bị hạ Na⁺ máu giảm thể tích (hội chứng mất muối qua thận — RSWS). Xử trí nào sau đây là ĐÚNG?',
      options: [
        'Bù dịch NaCl 0,9% + bổ sung muối/điện giải, TUYỆT ĐỐI KHÔNG hạn chế dịch',
        'Hạn chế dịch nghiêm ngặt < 800 mL/ngày như SIADH',
        'Dùng Tolvaptan đường uống ngay lập tức',
        'Truyền Glucose 5% (D5W) để bù dịch',
      ],
      correctOption:
        'Bù dịch NaCl 0,9% + bổ sung muối/điện giải, TUYỆT ĐỐI KHÔNG hạn chế dịch',
      explanation:
        'RSWS (Renal Salt Wasting Syndrome) do Cisplatin là hạ Na⁺ GIẢM THỂ TÍCH. Hạn chế dịch (nhầm với SIADH) sẽ gây trụy mạch và suy thận cấp; phải bù NaCl 0,9% và bổ sung muối.',
    },
    {
      id: 'hypona-c6',
      type: 'mcq',
      category: 'Cấp cứu thần kinh',
      prompt:
        'Bệnh nhân hạ Na⁺ máu kèm triệu chứng thần kinh nặng (co giật, hôn mê, suy hô hấp). Biện pháp cấp cứu hàng đầu để nâng nhanh 4–6 mmol/L Na⁺ là:',
      options: [
        'Bolus NaCl 3% 100–150 mL tĩnh mạch trong 10–20 phút (có thể lặp lại nếu chưa cải thiện)',
        'Truyền nhanh 1.000 mL NaCl 0,9% trong 1 giờ',
        'Uống viên muối NaCl 4 g/ngày và theo dõi sau 24 giờ',
        'Truyền Ringer Lactate 500 mL trong 30 phút',
      ],
      correctOption:
        'Bolus NaCl 3% 100–150 mL tĩnh mạch trong 10–20 phút (có thể lặp lại nếu chưa cải thiện)',
      explanation:
        'Hạ Na⁺ máu có triệu chứng thần kinh nặng (phù não cấp) phải bolus ngay NaCl 3% 100–150 mL trong 10–20 phút để nâng nhanh 4–6 mmol/L Na⁺ nhằm giảm áp lực nội sọ.',
    },
    {
      id: 'hypona-c7',
      type: 'fill_blank',
      category: 'Cứu hộ quá tốc độ',
      prompt:
        'Khi bù Na⁺ quá tốc độ an toàn, truyền cứu hộ Glucose 5% (D5W) liều ______ mL/kg trong 2 giờ giúp hạ lại khoảng ~2 mmol/L Na⁺.',
      inputMode: 'numeric',
      expectedNumber: 6,
      tolerance: 0,
      displayAnswer: '6',
      unit: 'mL/kg',
      placeholder: 'Nhập mL/kg...',
      explanation:
        'Phác đồ cứu hộ hạ lại Na⁺ khi vượt trần an toàn: truyền D5W 6 mL/kg trong 2 giờ (giúp hạ ~2 mmol/L Na⁺), thường phối hợp Desmopressin (DDAVP) nếu đang đa niệu thải nước tự do.',
    },
    {
      id: 'hypona-c8',
      type: 'mcq',
      category: 'Công thức TBW',
      prompt:
        'Hệ số tính Tổng lượng nước cơ thể (TBW = cân nặng × hệ số) ở bệnh nhân NỮ ≥ 65 tuổi là bao nhiêu?',
      options: ['0,45', '0,50', '0,60', '0,55'],
      correctOption: '0,45',
      explanation:
        'Theo công thức TBW chuẩn trong app: Nam < 65 tuổi = 0,60; Nam ≥ 65 tuổi hoặc Nữ < 65 tuổi = 0,50; Nữ ≥ 65 tuổi = 0,45.',
    },
    {
      id: 'hypona-c9',
      type: 'mcq',
      category: 'Công thức Katz',
      prompt:
        'Trong công thức Katz hiệu chỉnh Na⁺ theo tăng đường huyết, hệ số hiệu chỉnh tăng từ 1,6 lên 2,4 khi đường huyết vượt ngưỡng nào?',
      options: [
        '> 22,2 mmol/L (> 400 mg/dL)',
        '> 11,1 mmol/L (> 200 mg/dL)',
        '> 15,0 mmol/L (> 270 mg/dL)',
        '> 33,3 mmol/L (> 600 mg/dL)',
      ],
      correctOption: '> 22,2 mmol/L (> 400 mg/dL)',
      explanation:
        'Công thức Katz cộng 1,6 mmol/L cho mỗi 5,6 mmol/L (100 mg/dL) glucose trên mức nền, và tăng hệ số lên 2,4 khi đường huyết > 22,2 mmol/L (> 400 mg/dL).',
    },
    {
      id: 'hypona-c10',
      type: 'true_false',
      category: 'Dịch truyền',
      prompt:
        'Ringer Lactate (Na⁺ = 130 mmol/L) có thể dùng để nâng Na⁺ máu hiệu quả ở bệnh nhân có Na⁺ máu hiện tại 134 mmol/L.',
      correctAnswer: false,
      explanation:
        'SAI. Ringer Lactate chỉ chứa 130 mmol/L Na⁺ (+ 4 mmol/L K⁺), nên không thể nâng được Na⁺ máu nếu Na⁺ huyết thanh hiện tại ≥ 134 mmol/L.',
    },
    {
      id: 'hypona-c11',
      type: 'mcq',
      category: 'SIADH & Ung bướu',
      prompt:
        'Tỷ số Furst = (Na⁺ niệu + K⁺ niệu) / Na⁺ máu có giá trị > 1 ở bệnh nhân SIADH mang ý nghĩa lâm sàng gì?',
      options: [
        'Hạn chế dịch đơn thuần rất dễ thất bại → cần cân nhắc phối hợp Urea, muối + lợi tiểu quai hoặc Tolvaptan',
        'Hạn chế dịch 1.500 mL/ngày chắc chắn thành công hoàn toàn',
        'Loại trừ hoàn toàn chẩn đoán SIADH',
        'Chỉ định truyền nhanh NaCl 0,9% 2.000 mL/ngày',
      ],
      correctOption:
        'Hạn chế dịch đơn thuần rất dễ thất bại → cần cân nhắc phối hợp Urea, muối + lợi tiểu quai hoặc Tolvaptan',
      explanation:
        'Tỷ số Furst > 1 phản ánh thận đang bài tiết điện giải cô đặc hơn huyết tương (nước tự do thải ra rất ít), nên hạn chế dịch đơn thuần thường không đủ để nâng Na⁺ máu.',
    },
    {
      id: 'hypona-c12',
      type: 'mcq',
      category: 'Ung bướu',
      prompt:
        'Loại ung thư và nhóm thuốc nào dưới đây kinh điển gây hạ Na⁺ máu đẳng thể tích do SIADH hoặc suy thượng thận thứ phát?',
      options: [
        'Ung thư phổi tế bào nhỏ (SCLC), Vincristine, Cyclophosphamide, thuốc miễn dịch (ICI)',
        'Ung thư tuyến giáp thể nhú và thuốc chẹn beta',
        'U mỡ dưới da và Paracetamol',
        'Ung thư da tế bào đáy và sắt đường uống',
      ],
      correctOption:
        'Ung thư phổi tế bào nhỏ (SCLC), Vincristine, Cyclophosphamide, thuốc miễn dịch (ICI)',
      explanation:
        'Trong ung bướu, SCLC, ung thư đầu cổ, u não, Vincristine và Cyclophosphamide hay gây SIADH; còn thuốc ức chế điểm kiểm soát miễn dịch (ICI) có thể gây viêm tuyến yên/suy thượng thận.',
    },
    {
      id: 'hypona-c13',
      type: 'true_false',
      category: 'Hạ Na⁺ giảm thể tích',
      prompt:
        'Khi bù NaCl 0,9% cho bệnh nhân hạ Na⁺ giảm thể tích, sự phục hồi thể tích tuần hoàn có thể làm giảm đột ngột ADH và gây thải nước tự do nhanh (nguy cơ tăng Na⁺ quá mức).',
      correctAnswer: true,
      explanation:
        'ĐÚNG. Khi hết kích thích giảm thể tích, ADH bị ức chế đột ngột dẫn tới đa niệu thải nước tự do (autocorrection), có thể đẩy Na⁺ tăng vọt vượt trần ODS → bắt buộc theo dõi Na⁺ máu và lượng nước tiểu sát.',
    },
    {
      id: 'hypona-c14',
      type: 'mcq',
      category: 'Phân độ',
      prompt: 'Ngưỡng Na⁺ máu nào được cảnh báo là "Hạ Na⁺ rất nặng — Nguy cơ ODS cao" ngay trên app?',
      options: ['≤ 105 mmol/L', '130–134 mmol/L', '125–129 mmol/L', '120–124 mmol/L'],
      correctOption: '≤ 105 mmol/L',
      explanation:
        'Hạ Na⁺ rất nặng ≤ 105 mmol/L là yếu tố nguy cơ rất cao gây hội chứng hủy myelin thẩm thấu (ODS) nếu nâng Na⁺ quá nhanh.',
    },
    {
      id: 'hypona-c15',
      type: 'mcq',
      category: 'Công thức Adrogué–Madias',
      prompt:
        'Khi pha thêm KCl vào chai dịch truyền bù Na⁺, yếu tố K⁺ thêm vào có ảnh hưởng đến công thức Adrogué–Madias dự đoán ΔNa⁺ hay không?',
      options: [
        'Có — phải cộng cả [K⁺] dịch truyền vào tử số ([Na⁺]dịch + [K⁺]dịch − [Na⁺]máu) vì K⁺ làm tăng áp lực thẩm thấu tương đương Na⁺',
        'Không — K⁺ chỉ nằm trong tế bào nên hoàn toàn không ảnh hưởng đến Na⁺ máu',
        'Có — nhưng phải trừ đi [K⁺] khỏi tử số',
        'Chỉ ảnh hưởng khi truyền Glucose 5%',
      ],
      correctOption:
        'Có — phải cộng cả [K⁺] dịch truyền vào tử số ([Na⁺]dịch + [K⁺]dịch − [Na⁺]máu) vì K⁺ làm tăng áp lực thẩm thấu tương đương Na⁺',
      explanation:
        'K⁺ đi vào tế bào làm dịch chuyển Na⁺ ra ngoài tế bào và tăng áp lực thẩm thấu toàn cơ thể tương đương Na⁺; quên tính KCl pha kèm là nguyên nhân kinh điển gây nâng Na⁺ quá mức dẫn tới ODS!',
    },
    {
      id: 'hypona-c16',
      type: 'fill_blank',
      category: 'Phân loại lâm sàng',
      prompt:
        'Ngưỡng Na⁺ huyết thanh bình thường tối thiểu là ______ mmol/L (dưới mức này được chẩn đoán hạ Natri máu).',
      inputMode: 'numeric',
      expectedNumber: 135,
      tolerance: 0,
      displayAnswer: '135',
      unit: 'mmol/L',
      placeholder: 'Nhập ngưỡng Na⁺...',
      explanation:
        'Hạ Na⁺ máu được định nghĩa khi Na⁺ huyết thanh < 135 mmol/L (nhẹ: 130–134; trung bình: 125–129; nặng: < 125 theo BYT / < 120 theo quốc tế).',
    },
    {
      id: 'hypona-c17',
      type: 'fill_blank',
      category: 'Pha NaCl 3%',
      prompt:
        'Để pha 100 mL NaCl 3% (dùng cho liều Bolus) từ 1 chai NaCl 0,9% 100 mL và ống NaCl 10%, cần rút bỏ ______ mL NaCl 0,9% rồi bơm thêm đúng từng đó mL NaCl 10% (2,3 ống).',
      inputMode: 'numeric',
      expectedNumber: 23,
      tolerance: 0,
      displayAnswer: '23',
      unit: 'mL',
      placeholder: 'Nhập thể tích (mL)...',
      explanation:
        'Công thức pha 100 mL NaCl 3% thực hành tại khoa: lấy chai NaCl 0,9% 100 mL, rút bỏ 23 mL rồi bơm thêm 23 mL NaCl 10% (2,3 ống 10 mL), lắc đều (thu được ~513 mmol/L Na⁺; tổng ~51,3 mmol Na⁺ / 3 g NaCl).',
    },
    {
      id: 'hypona-c18',
      type: 'mcq',
      category: 'Pha NaCl 3%',
      prompt:
        'Cách pha đúng 500 mL NaCl 3% (cho truyền duy trì) từ 1 chai NaCl 0,9% 500 mL và ống NaCl 10% (10 mL) là:',
      options: [
        'Rút bỏ 115 mL NaCl 0,9% khỏi chai, sau đó bơm thêm 115 mL NaCl 10% (11,5 ống 10 mL)',
        'Rút bỏ 50 mL NaCl 0,9% khỏi chai, sau đó bơm thêm 50 mL NaCl 10% (5 ống)',
        'Giữ nguyên 500 mL NaCl 0,9% và bơm thêm 3 ống NaCl 10%',
        'Rút bỏ 200 mL NaCl 0,9% khỏi chai, sau đó bơm thêm 200 mL NaCl 10% (20 ống)',
      ],
      correctOption:
        'Rút bỏ 115 mL NaCl 0,9% khỏi chai, sau đó bơm thêm 115 mL NaCl 10% (11,5 ống 10 mL)',
      explanation:
        'Pha 500 mL NaCl 3%: lấy chai NaCl 0,9% 500 mL, rút bỏ 115 mL và bơm thêm 115 mL NaCl 10% (11,5 ống), lắc đều → đạt ~513 mmol/L Na⁺ (tổng ~256,5 mmol Na⁺ / 15 g NaCl).',
    },
    {
      id: 'hypona-c19',
      type: 'fill_blank',
      category: 'Quy đổi muối',
      prompt:
        'Theo quy đổi chuẩn của Bộ Y tế, 1 gam muối NaCl tương đương khoảng ______ mmol Na⁺ (1 ống NaCl 10% 10 mL = 1 g NaCl = 17,1 mmol Na⁺).',
      inputMode: 'numeric',
      expectedNumber: 17,
      tolerance: 0.2,
      displayAnswer: '17',
      unit: 'mmol Na⁺',
      placeholder: 'VD: 17',
      explanation:
        'Quy đổi BYT: 1 g NaCl = 17 mmol Na⁺ (chính xác 17,1 mmol ở ống NaCl 10% 10 mL = 1 g) và 1 mmol Na⁺ = 0,06 g NaCl.',
    },
    {
      id: 'hypona-c20',
      type: 'mcq',
      category: 'Cấp cứu thần kinh',
      prompt:
        'Trong phác đồ Bolus ngắt quãng nhanh (RIB) bằng NaCl 3% cho triệu chứng thần kinh nặng, quy tắc đánh giá lại và lặp liều nào sau đây là ĐÚNG?',
      options: [
        'Đánh giá lại sau 20–60 phút; chỉ lặp lại tối đa 2 lần nếu triệu chứng nặng chưa cải thiện và Na⁺ tăng < 5 mmol/L; đạt +4 đến +6 mmol/L trong 1–6 giờ đầu thì ngừng NaCl 3%',
        'Lặp lại bolus mỗi 10 phút liên tục cho tới khi Na⁺ đạt 135 mmol/L',
        'Đánh giá lại sau 6 giờ; chỉ được truyền duy nhất 1 lần không lặp lại',
        'Truyền tiếp NaCl 3% tốc độ 100 mL/giờ trong 24 giờ sau khi hết co giật',
      ],
      correctOption:
        'Đánh giá lại sau 20–60 phút; chỉ lặp lại tối đa 2 lần nếu triệu chứng nặng chưa cải thiện và Na⁺ tăng < 5 mmol/L; đạt +4 đến +6 mmol/L trong 1–6 giờ đầu thì ngừng NaCl 3%',
      explanation:
        'Sau bolus đầu 100–150 mL NaCl 3% trong 20 phút, đánh giá lại lâm sàng và Na⁺ máu sau 20–60 phút; lặp tối đa 2 lần nếu triệu chứng nặng vẫn còn và Na⁺ tăng < 5 mmol/L. Khi đạt +4 đến +6 mmol/L (1–6h đầu) phải ngừng NaCl 3% để tổng tăng 24h không vượt trần ODS.',
    },
    {
      id: 'hypona-c21',
      type: 'true_false',
      category: 'Cấp cứu thần kinh',
      prompt:
        'Khi bệnh nhân hạ Na⁺ máu có phù não cấp (co giật, hôn mê), bắt buộc phải đặt xong catheter tĩnh mạch trung tâm (CVC) mới được truyền liều bolus 100–150 mL NaCl 3%.',
      correctAnswer: false,
      explanation:
        'SAI. Liều bolus cấp cứu 100–150 mL NaCl 3% trong 20 phút hoàn toàn DÙNG ĐƯỢC qua đường tĩnh mạch ngoại biên — tuyệt đối không trì hoãn cấp cứu để chờ đặt CVC.',
    },
    {
      id: 'hypona-c22',
      type: 'fill_blank',
      category: 'Cứu hộ quá tốc độ',
      prompt:
        'Trong phác đồ cứu hộ khi bù Na⁺ vượt trần an toàn ODS, bên cạnh ngừng dịch chứa muối và truyền D5W 6 mL/kg trong 2 giờ, thuốc tiêm TM liều 2 mcg mỗi 6–8 giờ để chặn thải nước tự do có tên viết tắt là ______ (hoặc tên hoạt chất).',
      inputMode: 'text',
      acceptedTexts: ['DDAVP', 'Desmopressin', 'Minirin'],
      displayAnswer: 'DDAVP (Desmopressin)',
      placeholder: 'Nhập tên thuốc (VD: DDAVP)...',
      explanation:
        'Desmopressin (DDAVP) tiêm TM 2 mcg mỗi 6–8 giờ giúp chặn tình trạng đa niệu thải nước tự do (aquaresis) khi bù Na⁺ quá tốc độ an toàn; cần đo lại Na⁺ máu mỗi 2–4 giờ.',
    },
    {
      id: 'hypona-c23',
      type: 'fill_blank',
      category: 'An toàn ODS',
      prompt:
        'Với bệnh nhân hạ Na⁺ mạn tính thuộc nhóm NGUY CƠ ODS THẤP, mục tiêu khuyến nghị là +6 đến +8 mmol/L/24 giờ và trần cứng tuyệt đối trong 24 giờ (theo khuyến cáo quốc tế trên app) là ≤ ______ mmol/L.',
      inputMode: 'numeric',
      expectedNumber: 10,
      tolerance: 0,
      displayAnswer: '10',
      unit: 'mmol/L/24h',
      placeholder: 'Nhập trần cứng...',
      explanation:
        'Nhóm nguy cơ ODS thấp có mục tiêu khuyến nghị +6 đến +8 mmol/L/24h và trần cứng ≤ 10 mmol/L/24h theo khuyến cáo quốc tế (BYT ghi tối đa 12 mmol/L/24h).',
    },
    {
      id: 'hypona-c24',
      type: 'fill_blank',
      category: 'An toàn ODS',
      prompt:
        'Giới hạn tốc độ nâng Na⁺ máu tối đa an toàn theo từng giờ ở bệnh nhân hạ Na⁺ mạn tính (nhóm nguy cơ ODS thấp) là ≤ ______ mmol/L/giờ.',
      inputMode: 'numeric',
      expectedNumber: 0.5,
      tolerance: 0.02,
      displayAnswer: '0,5',
      unit: 'mmol/L/giờ',
      placeholder: 'VD: 0,5',
      explanation:
        'App khóa cảnh báo đỏ nếu tốc độ tăng Na⁺ vượt ngưỡng > 0,5 mmol/L/giờ (nhóm nguy cơ ODS cao khuyến nghị chặt hơn: ≤ 0,3–0,5 mmol/L/giờ).',
    },
    {
      id: 'hypona-c25',
      type: 'mcq',
      category: 'Phân độ',
      prompt:
        'Ngưỡng nồng độ Na⁺ máu phân loại Hạ Natri máu mức độ NẶNG theo Phác đồ Bộ Y tế Việt Nam và theo Khuyến cáo Quốc tế lần lượt là:',
      options: [
        '< 125 mmol/L (Bộ Y tế VN) và < 120 mmol/L (Quốc tế)',
        '< 130 mmol/L (Bộ Y tế VN) và < 125 mmol/L (Quốc tế)',
        '< 120 mmol/L (Bộ Y tế VN) và < 115 mmol/L (Quốc tế)',
        '< 115 mmol/L (Bộ Y tế VN) và < 105 mmol/L (Quốc tế)',
      ],
      correctOption: '< 125 mmol/L (Bộ Y tế VN) và < 120 mmol/L (Quốc tế)',
      explanation:
        'Theo phân độ trong app: nhẹ 130–134 mmol/L; trung bình 125–129 mmol/L; nặng < 125 mmol/L theo BYT và < 120 mmol/L theo khuyến cáo quốc tế; rất nặng ≤ 105 mmol/L (nguy cơ ODS cao).',
    },
    {
      id: 'hypona-c26',
      type: 'mcq',
      category: 'Theo dõi xét nghiệm',
      prompt:
        'Vì mọi công thức (Adrogué–Madias / BYT) chỉ là ước lượng khởi đầu không tính được nước tiểu thải thực tế, lịch định lượng lại Na⁺ máu bắt buộc khi đang truyền bù hạ Na⁺ là:',
      options: [
        'Mỗi 4–6 giờ (hoặc mỗi 2–4 giờ nếu nguy cơ ODS cao / đang truyền NaCl 3%) kèm theo dõi lượng nước tiểu giờ',
        'Mỗi 24 giờ sau khi truyền hết toàn bộ dịch',
        'Chỉ cần định lượng lại khi bệnh nhân xuất hiện triệu chứng thần kinh',
        'Mỗi 12–18 giờ, không cần theo dõi nước tiểu',
      ],
      correctOption:
        'Mỗi 4–6 giờ (hoặc mỗi 2–4 giờ nếu nguy cơ ODS cao / đang truyền NaCl 3%) kèm theo dõi lượng nước tiểu giờ',
      explanation:
        'Alert theo dõi bắt buộc trong app nhắc định lượng lại Na⁺ máu mỗi 4–6 giờ (mỗi 2–4 giờ nếu ODS cao hoặc đang dùng NaCl 3%) và theo dõi lượng nước tiểu giờ để điều chỉnh tốc độ truyền kịp thời.',
    },
    {
      id: 'hypona-c27',
      type: 'mcq',
      category: 'Công thức TBW',
      prompt:
        'Trong công thức tính Tổng lượng nước cơ thể (TBW = cân nặng × k), đối tượng bệnh nhân nào sử dụng hệ số k = 0,50?',
      options: [
        'Nữ < 65 tuổi hoặc Nam ≥ 65 tuổi',
        'Nam < 65 tuổi',
        'Nữ ≥ 65 tuổi',
        'Mọi bệnh nhân trên 18 tuổi không phân biệt giới tính',
      ],
      correctOption: 'Nữ < 65 tuổi hoặc Nam ≥ 65 tuổi',
      explanation:
        'Hệ số TBW chuẩn: Nam < 65 tuổi = 0,60; Nữ < 65 tuổi hoặc Nam ≥ 65 tuổi = 0,50; Nữ ≥ 65 tuổi = 0,45.',
    },
    {
      id: 'hypona-c28',
      type: 'fill_blank',
      category: 'Công thức BYT',
      prompt:
        'Theo công thức tham khảo của Bộ Y tế, lượng muối NaCl tương đương (gam) được tính bằng: Na⁺ thiếu (mmol) × ______.',
      inputMode: 'numeric',
      expectedNumber: 0.06,
      tolerance: 0.002,
      displayAnswer: '0,06',
      unit: 'g/mmol',
      placeholder: 'VD: 0,06',
      explanation:
        'Vì 1 mmol Na⁺ = 0,06 g NaCl (khối lượng phân tử NaCl ≈ 58,5 g/mol), lượng muối NaCl tương đương (g) = Na⁺ thiếu (mmol) × 0,06.',
    },
    {
      id: 'hypona-c29',
      type: 'mcq',
      category: 'Công thức Adrogué–Madias',
      prompt:
        'So với công thức Adrogué–Madias đơn giản, công thức bảo toàn khối lượng (chính xác hơn ~1%) tính thể tích dịch cần truyền V (mL) sử dụng giá trị nào ở mẫu số?',
      options: [
        '([Na⁺]dịch + [K⁺]dịch) − Na⁺ mục tiêu',
        '([Na⁺]dịch + [K⁺]dịch) − Na⁺ hiện tại',
        'TBW + 1',
        'Na⁺ mục tiêu − Na⁺ hiện tại',
      ],
      correctOption: '([Na⁺]dịch + [K⁺]dịch) − Na⁺ mục tiêu',
      explanation:
        'Công thức bảo toàn khối lượng: V (mL) = [TBW × ΔNa⁺ / (([Na⁺]dịch + [K⁺]dịch) − Na⁺ mục tiêu)] × 1000. Do đó nếu tổng cation dịch ≤ Na⁺ mục tiêu thì không thể đạt đích đó.',
    },
    {
      id: 'hypona-c30',
      type: 'true_false',
      category: 'Cộng hưởng Kali',
      prompt:
        'Khi bệnh nhân hạ Na⁺ máu đồng thời có K⁺ máu < 3,5 mmol/L, tình trạng hạ Kali vừa là yếu tố tự động xếp nhóm nguy cơ ODS CAO vừa buộc phải cộng nồng độ [K⁺] pha dịch vào công thức Adrogué–Madias.',
      correctAnswer: true,
      explanation:
        'ĐÚNG. Hạ K⁺ < 3,5 mmol/L là yếu tố nguy cơ ODS cao (khóa trần ≤ 8 mmol/L/24h) và bù K⁺ làm tăng Na⁺ máu tương đương bù Na⁺ nên bắt buộc tính cả tổng K⁺ bù (truyền và uống) để tránh vượt trần ODS.',
    },
    {
      id: 'hypona-c31',
      type: 'mcq',
      category: 'An toàn ODS',
      prompt:
        'Trong quá trình truyền bù hạ Na⁺ máu, bệnh nhân đột ngột xuất hiện đa niệu (> 100–150 mL/giờ) với nước tiểu rất loãng. Tình trạng này báo hiệu nguy cơ gì?',
      options: [
        'Thải nước tự do ồ ạt (aquaresis) có thể làm Na⁺ máu tăng vọt vượt trần ODS → cần kiểm tra lại Na⁺ sớm và sẵn sàng D5W / DDAVP',
        'Bệnh nhân đang có hội chứng khử muối (desalination) làm Na⁺ tụt thấp thêm',
        'Thận đang đáp ứng rất an toàn, không cần đo lại Na⁺ máu',
        'Bệnh nhân bị quá tải thể tích nặng cần tăng tốc độ NaCl 3%',
      ],
      correctOption:
        'Thải nước tự do ồ ạt (aquaresis) có thể làm Na⁺ máu tăng vọt vượt trần ODS → cần kiểm tra lại Na⁺ sớm và sẵn sàng D5W / DDAVP',
      explanation:
        'Đa niệu loãng (> 100–150 mL/giờ) là dấu hiệu ADH đã bị ức chế dẫn đến thải nước tự do nhanh (aquaresis), dễ đẩy Na⁺ tăng vọt vượt trần an toàn ODS.',
    },
    {
      id: 'hypona-c32',
      type: 'mcq',
      category: 'SIADH & Ung bướu',
      prompt:
        'Ở Bước 0 trước khi xác nhận chẩn đoán SIADH (đặc biệt ở bệnh nhân ung thư đang hoặc từng điều trị thuốc miễn dịch ICI), xét nghiệm nội tiết nào BẮT BUỘC phải thực hiện?',
      options: [
        'Cortisol máu buổi sáng (8h) (± ACTH) và TSH / FT4 để loại trừ suy thượng thận & suy giáp nặng',
        'Insulin máu lúc đói và HbA1c',
        'Testosterone và LH / FSH',
        'Calcitonin và PTH máu',
      ],
      correctOption:
        'Cortisol máu buổi sáng (8h) (± ACTH) và TSH / FT4 để loại trừ suy thượng thận & suy giáp nặng',
      explanation:
        'Suy thượng thận thứ phát (rất hay gặp do ICI) và suy giáp nặng đều gây hạ Na⁺ đẳng thể tích giống SIADH; bắt buộc tầm soát bằng Cortisol sáng 8h (± ACTH) và TSH/FT4 trước khi chẩn đoán SIADH.',
    },
    {
      id: 'hypona-c33',
      type: 'mcq',
      category: 'SIADH & Ung bướu',
      prompt:
        'Trong điều trị Bước 1 SIADH không có triệu chứng nặng, mức hạn chế dịch (Fluid Restriction) khởi đầu chuẩn được khuyến cáo là:',
      options: [
        '≤ 1.000 mL/ngày (hoặc thấp hơn 500 mL so với lượng nước tiểu 24 giờ), bao gồm cả nước uống, canh/súp và dịch pha thuốc',
        '≤ 2.500 mL/ngày, chỉ tính nước lọc uống vào',
        '≤ 200 mL/ngày cho mọi bệnh nhân',
        'Truyền NaCl 0,9% 1.500 mL/ngày kèm uống nước tự do',
      ],
      correctOption:
        '≤ 1.000 mL/ngày (hoặc thấp hơn 500 mL so với lượng nước tiểu 24 giờ), bao gồm cả nước uống, canh/súp và dịch pha thuốc',
      explanation:
        'Hạn chế dịch khởi đầu chuẩn trong SIADH là ≤ 1.000 mL/ngày (hoặc ít hơn 500 mL so với thể tích nước tiểu 24h), phải tính tổng toàn bộ nước uống, canh/súp và dịch truyền pha thuốc.',
    },
    {
      id: 'hypona-c34',
      type: 'mcq',
      category: 'SIADH & Ung bướu',
      prompt:
        'Khi tính Tỷ số Furst = (UNa + UK) / SNa ở bệnh nhân SIADH cho kết quả nằm trong khoảng 0,5 – 1,0 (và Uosm ≤ 500 mOsm/kg), hướng xử trí phù hợp nhất là:',
      options: [
        'Hạn chế dịch chặt ≤ 500 mL/ngày, đánh giá lại Na⁺ máu sau 24–48 giờ; nếu không tăng hoặc không dung nạp thì chuyển Bước 2',
        'Hạn chế dịch nhẹ 1.500 mL/ngày và đánh giá lại sau 7 ngày',
        'Chắc chắn không thể hạn chế dịch, phải truyền ngay NaCl 3%',
        'Truyền tĩnh mạch NaCl 0,9% 1.000 mL/ngày',
      ],
      correctOption:
        'Hạn chế dịch chặt ≤ 500 mL/ngày, đánh giá lại Na⁺ máu sau 24–48 giờ; nếu không tăng hoặc không dung nạp thì chuyển Bước 2',
      explanation:
        'Ngưỡng Furst: < 0,5 → hạn chế dịch ≤ 1.000 mL/ngày; 0,5–1,0 → hạn chế dịch chặt ≤ 500 mL/ngày và kiểm tra lại sau 24–48h; > 1,0 (hoặc Uosm > 500) → khả năng cao thất bại, chuyển sớm Bước 2.',
    },
    {
      id: 'hypona-c35',
      type: 'fill_blank',
      category: 'SIADH & Ung bướu',
      prompt:
        'Bên cạnh tỷ số Furst > 1,0, giá trị áp lực thẩm thấu nước tiểu (Uosm) vượt trên ______ mOsm/kg là dấu hiệu dự báo khả năng cao thất bại với hạn chế dịch đơn thuần trong SIADH.',
      inputMode: 'numeric',
      expectedNumber: 500,
      tolerance: 0,
      displayAnswer: '500',
      unit: 'mOsm/kg',
      placeholder: 'Nhập ngưỡng Uosm...',
      explanation:
        'Uosm > 500 mOsm/kg phản ánh nước tiểu cô đặc cao dưới tác động mạnh của ADH, dự báo thất bại với hạn chế dịch đơn thuần → cần chuyển sớm sang Bước 2 (Urea / Tolvaptan / Empagliflozin / Lợi tiểu quai + muối uống).',
    },
    {
      id: 'hypona-c36',
      type: 'mcq',
      category: 'SIADH — Bước 2',
      prompt:
        'Thuốc đặc hiệu Bước 2 trong điều trị SIADH được hướng dẫn ESE/ERA ưu tiên hàng đầu nhờ tăng bài niệu thẩm thấu an toàn, rất ít nguy cơ ODS và dùng kéo dài được là:',
      options: [
        'Urea đường uống 15–30 g/ngày (tối đa 60 g/ngày), pha vào nước trái cây / nước có vị cho dễ uống',
        'Hydrochlorothiazide 50 mg/ngày',
        'Desmopressin 2 mcg TM mỗi 8 giờ',
        'Demeclocycline 1.200 mg tiêm tĩnh mạch',
      ],
      correctOption:
        'Urea đường uống 15–30 g/ngày (tối đa 60 g/ngày), pha vào nước trái cây / nước có vị cho dễ uống',
      explanation:
        'Urea đường uống (15–30 g/ngày, tối đa 60 g/ngày) là lựa chọn Bước 2 ưu tiên hàng đầu của ESE/ERA nhờ tạo bài niệu thẩm thấu êm dịu, rất ít nguy cơ vượt trần ODS.',
    },
    {
      id: 'hypona-c37',
      type: 'mcq',
      category: 'SIADH — Bước 2',
      prompt:
        'Khi sử dụng Tolvaptan (kháng thụ thể V2) trong Bước 2 điều trị SIADH, liều khởi đầu an toàn và thời điểm uống khuyến cáo là:',
      options: [
        'Khởi đầu 7,5 mg/ngày (hoặc 3,75 mg/ngày nếu nguy cơ ODS cao / Na⁺ < 120 mmol/L), uống vào buổi sáng',
        'Khởi đầu 60 mg/ngày uống trước khi đi ngủ',
        'Khởi đầu 30 mg × 2 lần/ngày sáng và tối',
        'Tiêm tĩnh mạch bolus 15 mg vào ban đêm',
      ],
      correctOption:
        'Khởi đầu 7,5 mg/ngày (hoặc 3,75 mg/ngày nếu nguy cơ ODS cao / Na⁺ < 120 mmol/L), uống vào buổi sáng',
      explanation:
        'Tolvaptan cần khởi đầu liều thấp 7,5 mg/ngày (thậm chí 3,75 mg/ngày nếu ODS cao hoặc Na⁺ < 120 mmol/L) và uống buổi sáng để tránh tiểu đêm cũng như dễ theo dõi Na⁺ ban ngày.',
    },
    {
      id: 'hypona-c38',
      type: 'true_false',
      category: 'SIADH — Bước 2',
      prompt:
        'Trong 24 giờ đầu tiên bắt đầu dùng Tolvaptan điều trị SIADH, cần kết hợp hạn chế dịch chặt ≤ 500 mL/ngày để tối ưu hóa tốc độ nâng Na⁺ máu.',
      correctAnswer: false,
      explanation:
        'SAI — CẢNH BÁO ĐỎ! TUYỆT ĐỐI KHÔNG hạn chế dịch đồng thời trong 24 giờ đầu dùng Tolvaptan; phải để bệnh nhân uống nước tự do theo cơn khát để tránh tăng Na⁺ quá nhanh gây ODS.',
    },
    {
      id: 'hypona-c39',
      type: 'mcq',
      category: 'SIADH — Bước 2',
      prompt:
        'Khi khởi trị Tolvaptan ở bệnh nhân SIADH, lịch kiểm tra lại Na⁺ máu bắt buộc và nhóm bệnh nền cần thận trọng/tránh dùng thuốc là:',
      options: [
        'Kiểm tra lại Na⁺ máu sau 6–8 giờ và 24 giờ; thận trọng / tránh dùng ở bệnh nhân có bệnh gan',
        'Kiểm tra lại Na⁺ máu sau 72 giờ; chống chỉ định ở bệnh nhân suy giáp',
        'Chỉ cần kiểm tra sau 48 giờ; tránh dùng ở bệnh nhân đái tháo đường',
        'Kiểm tra mỗi 1 giờ trong 12 giờ; an toàn tuyệt đối ở bệnh nhân suy gan nặng',
      ],
      correctOption:
        'Kiểm tra lại Na⁺ máu sau 6–8 giờ và 24 giờ; thận trọng / tránh dùng ở bệnh nhân có bệnh gan',
      explanation:
        'Tolvaptan dễ gây tăng Na⁺ nhanh và có độc tính gan, nên bắt buộc đo lại Na⁺ sau 6–8 giờ và 24 giờ, đồng thời thận trọng / tránh sử dụng ở bệnh nhân bệnh gan.',
    },
    {
      id: 'hypona-c40',
      type: 'mcq',
      category: 'SIADH — Bước 2',
      prompt:
        'Thuốc nhóm ức chế SGLT2 nào là cập nhật mới trong Bước 2 điều trị SIADH giúp thải nước tự do qua glucose niệu, ít gây tăng Na⁺ quá nhanh?',
      options: [
        'Empagliflozin 25 mg uống 1 lần/ngày (thường phối hợp hạn chế dịch nhẹ hơn 1,0–1,5 L/ngày)',
        'Spironolactone 100 mg uống 2 lần/ngày',
        'Metformin 1.000 mg uống 2 lần/ngày',
        'Acetazolamide 500 mg tiêm tĩnh mạch',
      ],
      correctOption:
        'Empagliflozin 25 mg uống 1 lần/ngày (thường phối hợp hạn chế dịch nhẹ hơn 1,0–1,5 L/ngày)',
      explanation:
        'Empagliflozin 25 mg uống 1 lần/ngày là cập nhật mới cho SIADH, thúc đẩy thải nước tự do qua lợi niệu glucose nhẹ nhàng, thường phối hợp hạn chế dịch nới lỏng 1,0–1,5 L/ngày.',
    },
    {
      id: 'hypona-c41',
      type: 'mcq',
      category: 'SIADH — Bước 2',
      prompt:
        'Khi không có sẵn Urea hoặc Tolvaptan trong điều trị Bước 2 SIADH, phác đồ thay thế bằng lợi tiểu quai phối hợp muối uống là gì và cần theo dõi sát điện giải nào?',
      options: [
        'Furosemide 20–40 mg mỗi 12–24 giờ + NaCl uống 3–5 g/ngày; theo dõi sát K⁺ máu để tránh hạ Kali',
        'Hydrochlorothiazide 25 mg/ngày + không cần bổ sung muối; theo dõi Calci máu',
        'Furosemide 80 mg × 3 lần/ngày đơn thuần; không cần theo dõi điện giải',
        'Spironolactone 25 mg/ngày + truyền D5W 1.000 mL/ngày; theo dõi Magie máu',
      ],
      correctOption:
        'Furosemide 20–40 mg mỗi 12–24 giờ + NaCl uống 3–5 g/ngày; theo dõi sát K⁺ máu để tránh hạ Kali',
      explanation:
        'Furosemide (20–40 mg mỗi 12–24h) làm giảm độ cô đặc vùng tủy thận, kết hợp NaCl uống 3–5 g/ngày giúp tăng thải nước tự do; bắt buộc theo dõi sát K⁺ máu để tránh hạ Kali (vừa gây loạn nhịp vừa tăng nguy cơ ODS).',
    },
    {
      id: 'hypona-c42',
      type: 'mcq',
      category: 'SIADH & Ung bướu',
      prompt:
        'Bệnh nhân ung thư bị SIADH (Na⁺ = 124 mmol/L) cần chuẩn bị truyền phác đồ hóa trị bắt buộc bù nước nhiều (Cisplatin hoặc Cyclophosphamide). Xử trí phù hợp nhất là:',
      options: [
        'Không thể hạn chế dịch → cân nhắc khởi trị sớm Tolvaptan liều thấp (7,5 mg/ngày) hoặc Urea uống để nâng ổn định Na⁺ mà không trì hoãn hóa trị',
        'Hạn chế dịch nghiêm ngặt ≤ 500 mL/ngày và cắt bỏ hoàn toàn dịch bù hóa trị',
        'Truyền thêm 2.000 mL Glucose 5% trước khi truyền Cisplatin',
        'Chuyển sang truyền Ringer Lactate để nâng Na⁺ nhanh',
      ],
      correctOption:
        'Không thể hạn chế dịch → cân nhắc khởi trị sớm Tolvaptan liều thấp (7,5 mg/ngày) hoặc Urea uống để nâng ổn định Na⁺ mà không trì hoãn hóa trị',
      explanation:
        'Ở bệnh nhân ung thư cần bù dịch bảo vệ thận/bàng quang khi hóa trị, không thể hạn chế dịch: nếu Na⁺ 120–129 mmol/L nên khởi trị sớm Tolvaptan liều thấp (7,5 mg/ngày) hoặc Urea uống.',
    },
    {
      id: 'hypona-c43',
      type: 'mcq',
      category: 'SIADH & Ung bướu',
      prompt:
        'Nếu bệnh nhân ung thư bị SIADH chuẩn bị truyền hóa chất cần bù dịch nhưng Na⁺ máu hiện tại < 120 mmol/L, khuyến cáo trong Tab SIADH là:',
      options: [
        'Xử trí ổn định bằng NaCl 3% trong 24–48 giờ trước khi bắt đầu truyền hóa chất',
        'Vẫn truyền hóa chất ngay hôm nay rồi mới điều chỉnh Na⁺ sau',
        'Chỉ cần uống thêm 2 g muối ăn rồi truyền hóa chất sau 2 giờ',
        'Hạn chế dịch ≤ 500 mL/ngày song song với truyền hóa chất',
      ],
      correctOption:
        'Xử trí ổn định bằng NaCl 3% trong 24–48 giờ trước khi bắt đầu truyền hóa chất',
      explanation:
        'Với Na⁺ < 120 mmol/L ở bệnh nhân sắp truyền hóa chất cần bù nước, cần xử trí ổn định Na⁺ bằng NaCl 3% trong 24–48 giờ trước khi bắt đầu truyền hóa chất để tránh phù não khi truyền lượng dịch lớn.',
    },
    {
      id: 'hypona-c44',
      type: 'true_false',
      category: 'Chăm sóc giảm nhẹ',
      prompt:
        'Ở bệnh nhân ung thư giai đoạn cuối đang chăm sóc giảm nhẹ (Palliative Care) bị SIADH, nên ưu tiên cải thiện triệu chứng và chất lượng sống, tránh hạn chế dịch khắt khe gây khát khó chịu kéo dài.',
      correctAnswer: true,
      explanation:
        'ĐÚNG. Trong chăm sóc giảm nhẹ, mục tiêu cần cá thể hóa theo triệu chứng thực tế (lú lẫn, buồn nôn, mệt mỏi), không áp đặt hạn chế dịch khắc nghiệt làm giảm chất lượng sống cuối đời.',
    },
    {
      id: 'hypona-c45',
      type: 'mcq',
      category: 'Cạm bẫy ung thư',
      prompt:
        'Điểm lâm sàng và cận lâm sàng then chốt giúp phân biệt Hội chứng mất muối qua thận do Cisplatin (RSWS) với SIADH (dù cả hai đều có Na⁺ niệu UNa cao và Uosm tăng) là:',
      options: [
        'RSWS là GIẢM thể tích (mất nước, đa niệu, tụt HA tư thế, Hct/Ure máu tăng), còn SIADH là ĐẲNG thể tích (không mất nước, Acid uric/Ure máu thường thấp)',
        'RSWS có phù ngoại biên và cổ chướng nặng, còn SIADH có tụt huyết áp tư thế',
        'RSWS có Na⁺ niệu < 10 mmol/L, còn SIADH có Na⁺ niệu cao',
        'RSWS chỉ xảy ra khi bệnh nhân dùng thuốc miễn dịch ICI',
      ],
      correctOption:
        'RSWS là GIẢM thể tích (mất nước, đa niệu, tụt HA tư thế, Hct/Ure máu tăng), còn SIADH là ĐẲNG thể tích (không mất nước, Acid uric/Ure máu thường thấp)',
      explanation:
        'Cả RSWS và SIADH đều có UNa cao và Uosm tăng nên rất dễ nhầm; điểm phân biệt cốt lõi là trạng thái thể tích dịch (RSWS giảm thể tích rõ với đa niệu, tụt HA tư thế, Hct/Ure tăng; SIADH đẳng thể tích với Ure/Acid uric thấp).',
    },
    {
      id: 'hypona-c46',
      type: 'mcq',
      category: 'Cạm bẫy ung thư',
      prompt:
        'Ở bệnh nhân ung thư bị suy thượng thận thứ phát do thuốc miễn dịch ICI (viêm tuyến yên — hypophysitis), biến cố nguy hiểm nào rất dễ xảy ra ngay sau khi bắt đầu bù Hydrocortisone?',
      options: [
        'ADH bị ức chế đột ngột gây thải nước tự do ồ ạt (aquaresis) đẩy Na⁺ máu tăng vọt vượt trần ODS → phải theo dõi nước tiểu giờ & Na⁺ mỗi 4–6h, sẵn sàng D5W/DDAVP',
        'Na⁺ máu tụt sâu thêm 10 mmol/L do hiện tượng khử muối',
        'Tăng Kali máu cấp tính gây ngừng tim trong 1 giờ',
        'Không ảnh hưởng tới Na⁺ máu trong 72 giờ đầu',
      ],
      correctOption:
        'ADH bị ức chế đột ngột gây thải nước tự do ồ ạt (aquaresis) đẩy Na⁺ máu tăng vọt vượt trần ODS → phải theo dõi nước tiểu giờ & Na⁺ mỗi 4–6h, sẵn sàng D5W/DDAVP',
      explanation:
        'Cạm bẫy 2 trong Ung thư học: ngay khi bù Hydrocortisone cho suy thượng thận do ICI, phản hồi âm ức chế đột ngột ADH gây thải nước tự do ồ ạt làm Na⁺ tăng vọt → bắt buộc theo dõi sát nước tiểu giờ và Na⁺ mỗi 4–6h, sẵn sàng D5W / DDAVP.',
    },
    {
      id: 'hypona-c47',
      type: 'true_false',
      category: 'Cạm bẫy ung thư',
      prompt:
        'Suy thượng thận thứ phát do thuốc miễn dịch ICI (như Ipilimumab gây viêm tuyến yên) luôn kèm tăng Kali máu nặng nên dễ dàng phân biệt ngay với SIADH chỉ qua K⁺ máu.',
      correctAnswer: false,
      explanation:
        'SAI. Suy thượng thận thứ phát do viêm tuyến yên không thiếu aldosterone rõ như suy thượng thận tiên phát nên thường KHÔNG tăng K⁺ máu, biểu hiện giống hệt SIADH (đẳng thể tích, UNa cao) — bắt buộc đo Cortisol sáng 8h!',
    },
    {
      id: 'hypona-c48',
      type: 'mcq',
      category: 'Thể tích dịch (ECV)',
      prompt:
        'Trong Hạ Natri máu TĂNG THỂ TÍCH (suy tim sung huyết, xơ gan cổ chướng, hội chứng thận hư, hoặc tràn dịch đa màng/giảm albumin máu nặng ở bệnh nhân ung thư), nguyên tắc xử trí phù hợp là:',
      options: [
        'Hạn chế muối–nước + lợi tiểu quai điều trị bệnh nền; tránh quá tải dịch với NaCl 0,9%, chỉ dùng NaCl 3% liều kiểm soát chặt (thường kèm lợi tiểu quai) nếu có triệu chứng thần kinh nặng',
        'Truyền nhanh 2.000 mL NaCl 0,9% để pha loãng dịch cổ chướng',
        'Truyền Glucose 5% (D5W) liều cao để lợi tiểu',
        'Dùng Hydrochlorothiazide liều cao kết hợp uống nhiều nước',
      ],
      correctOption:
        'Hạn chế muối–nước + lợi tiểu quai điều trị bệnh nền; tránh quá tải dịch với NaCl 0,9%, chỉ dùng NaCl 3% liều kiểm soát chặt (thường kèm lợi tiểu quai) nếu có triệu chứng thần kinh nặng',
      explanation:
        'Hạ Na⁺ tăng thể tích có tình trạng thừa cả muối lẫn nước (nước thừa nhiều hơn muối), nên nền tảng là hạn chế muối–nước và lợi tiểu quai; tránh NaCl 0,9% gây phù phổi/quá tải và chỉ dùng NaCl 3% khi cấp cứu thần kinh.',
    },
    {
      id: 'hypona-c49',
      type: 'true_false',
      category: 'Hạ Na⁺ giả',
      prompt:
        'Ở bệnh nhân Đa u tủy xương (Multiple Myeloma) tăng protein máu nặng hoặc tăng triglyceride máu nặng, kết quả Na⁺ đo thấp nhưng áp lực thẩm thấu máu đo trực tiếp bình thường là hiện tượng hạ Na⁺ giả (pseudohyponatremia).',
      correctAnswer: true,
      explanation:
        'ĐÚNG. Tăng protein máu nặng (đa u tủy xương) hoặc tăng lipid máu nặng gây sai số đo điện giải (hạ Na⁺ giả) trong khi áp lực thẩm thấu thực của huyết tương bình thường — không được truyền dịch ưu trương nâng Na⁺.',
    },
    {
      id: 'hypona-c50',
      type: 'fill_blank',
      category: 'An toàn ODS',
      prompt:
        'Viết tên viết tắt tiếng Anh (3 chữ cái) của Hội chứng hủy myelin thẩm thấu (Osmotic Demyelination Syndrome) — biến chứng thần kinh nghiêm trọng nhất khi nâng Na⁺ máu quá nhanh ở hạ Na⁺ mạn tính: ______.',
      inputMode: 'text',
      acceptedTexts: [
        'ODS',
        'Osmotic Demyelination Syndrome',
        'hủy myelin thẩm thấu',
        'hủy myelin cầu não',
      ],
      displayAnswer: 'ODS',
      placeholder: 'Nhập tên viết tắt (3 chữ cái)...',
      explanation:
        'ODS (Osmotic Demyelination Syndrome — Hội chứng hủy myelin thẩm thấu) xảy ra khi nâng Na⁺ quá nhanh ở hạ Na⁺ mạn tính, đặc biệt ở nhóm nguy cơ cao (Na⁺ ≤ 105, ung thư suy kiệt, hạ K⁺, nghiện rượu, bệnh gan).',
    },
  ],
  generators: [
    // Dynamic 1: TBW calculation
    (rng, seedTag) => {
      const combos: Array<{
        sex: 'male' | 'female';
        ageGroup: 'under65' | '65plus';
        label: string;
      }> = [
        { sex: 'male', ageGroup: 'under65', label: 'Nam 52 tuổi (< 65)' },
        { sex: 'male', ageGroup: '65plus', label: 'Nam 72 tuổi (≥ 65)' },
        { sex: 'female', ageGroup: 'under65', label: 'Nữ 48 tuổi (< 65)' },
        { sex: 'female', ageGroup: '65plus', label: 'Nữ 74 tuổi (≥ 65)' },
      ];
      const c = pickRandom(combos, rng);
      const w = pickRandom([50, 54, 56, 60, 64, 68, 70], rng);
      const factor = getTbwFactor(c.sex, c.ageGroup);
      const tbw = Math.round(w * factor * 10) / 10;

      return {
        id: `hypona-dyn-tbw-${seedTag}`,
        type: 'fill_blank',
        category: 'Tính TBW',
        isDynamic: true,
        prompt: `Bệnh nhân ${c.label}, cân nặng ${w} kg bị hạ Na⁺ máu. Tổng lượng nước cơ thể (TBW) ước tính là bao nhiêu lít?`,
        inputMode: 'numeric',
        expectedNumber: tbw,
        tolerance: 0.1,
        displayAnswer: formatViNumber(tbw, 1),
        unit: 'L',
        placeholder: 'VD: 36',
        explanation: `Với ${c.label}, hệ số TBW = ${formatViNumber(factor, 2)}. Do đó TBW = ${w} × ${formatViNumber(factor, 2)} = ${formatViNumber(tbw, 1)} L.`,
      };
    },

    // Dynamic 2: Katz corrected Na+
    (rng, seedTag) => {
      const na = pickRandom([124, 126, 128, 130], rng);
      const glucose = pickRandom([16.8, 22.4, 28.0, 33.6], rng);
      const res = calculateKatzCorrection(na, glucose, 'mmol/L');
      return {
        id: `hypona-dyn-katz-${seedTag}`,
        type: 'fill_blank',
        category: 'Công thức Katz',
        isDynamic: true,
        prompt: `Bệnh nhân có Na⁺ đo được = ${na} mmol/L và đường huyết = ${formatViNumber(glucose, 1)} mmol/L. Theo công thức Katz, Na⁺ hiệu chỉnh bằng bao nhiêu mmol/L? (Làm tròn 1 chữ số thập phân)`,
        inputMode: 'numeric',
        expectedNumber: res.correctedNa,
        tolerance: 0.2,
        displayAnswer: formatViNumber(res.correctedNa, 1),
        unit: 'mmol/L',
        placeholder: 'VD: 132,8',
        explanation: `Vì Glucose = ${formatViNumber(glucose, 1)} mmol/L (${glucose > 22.2 ? '> 22,2 → dùng hệ số 2,4' : '≤ 22,2 → dùng hệ số 1,6'}), Na⁺ hiệu chỉnh = ${na} + ((${formatViNumber(glucose, 1)} − 5,6) / 5,6) × ${formatViNumber(res.factor, 1)} = ${formatViNumber(res.correctedNa, 1)} mmol/L.`,
      };
    },

    // Dynamic 3: Adrogué-Madias ΔNa+ per 1L NaCl 3%
    (rng, seedTag) => {
      const w = pickRandom([50, 55, 60, 65, 70], rng);
      const na = pickRandom([114, 116, 118, 120, 122], rng);
      const tbw = w * 0.6;
      const delta = Math.round(((513 - na) / (tbw + 1)) * 10) / 10;
      const d1 = formatViNumber(delta, 1);
      const wrong1 = formatViNumber(Math.round((delta + 2.4) * 10) / 10, 1);
      const wrong2 = formatViNumber(Math.max(1, Math.round((delta - 2.2) * 10) / 10), 1);
      const wrong3 = formatViNumber(Math.round(((154 - na) / (tbw + 1)) * 10) / 10, 1);

      return {
        id: `hypona-dyn-am-${seedTag}`,
        type: 'mcq',
        category: 'Adrogué–Madias',
        isDynamic: true,
        prompt: `Bệnh nhân Nam 50 tuổi (< 65), nặng ${w} kg (TBW = ${formatViNumber(tbw, 1)} L), Na⁺ máu = ${na} mmol/L. Theo công thức Adrogué–Madias, truyền 1 lít NaCl 3% (513 mmol/L, không pha KCl) sẽ làm tăng Na⁺ máu thêm khoảng bao nhiêu mmol/L?`,
        options: [
          `+${d1} mmol/L`,
          `+${wrong1} mmol/L`,
          `+${wrong2} mmol/L`,
          `+${wrong3} mmol/L`,
        ],
        correctOption: `+${d1} mmol/L`,
        explanation: `ΔNa⁺/1L = ([Na⁺]dịch − [Na⁺]máu) / (TBW + 1) = (513 − ${na}) / (${formatViNumber(tbw, 1)} + 1) ≈ +${d1} mmol/L.`,
      };
    },

    // Dynamic 4: Na+ deficit (TBW * (target - current))
    (rng, seedTag) => {
      const w = pickRandom([50, 60, 70], rng);
      const currentNa = pickRandom([116, 118, 120], rng);
      const deltaTarget = pickRandom([4, 6], rng);
      const targetNa = currentNa + deltaTarget;
      const tbw = w * 0.6;
      const deficit = Math.round(tbw * deltaTarget);
      return {
        id: `hypona-dyn-def-${seedTag}`,
        type: 'fill_blank',
        category: 'Lượng Na⁺ thiếu',
        isDynamic: true,
        prompt: `Nam 55 tuổi (< 65), nặng ${w} kg (TBW = ${formatViNumber(tbw, 0)} L), Na⁺ hiện tại ${currentNa} mmol/L, mục tiêu nâng lên ${targetNa} mmol/L trong 24 giờ. Lượng Na⁺ thiếu ước tính = TBW × (Na đích − Na hiện tại) bằng bao nhiêu mmol?`,
        inputMode: 'numeric',
        expectedNumber: deficit,
        tolerance: 1,
        displayAnswer: String(deficit),
        unit: 'mmol',
        placeholder: 'Nhập số mmol...',
        explanation: `Na⁺ thiếu = TBW × (${targetNa} − ${currentNa}) = ${formatViNumber(tbw, 0)} × ${deltaTarget} = ${deficit} mmol.`,
      };
    },
  ],
};
