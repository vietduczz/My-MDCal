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
