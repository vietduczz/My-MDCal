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
