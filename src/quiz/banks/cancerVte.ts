import {
  calculateBmi,
  calculateUfhDosing,
  roundEnoxaparinSyringeMg,
} from '../../modules/cancer-vte/calculations';
import { formatViNumber } from '../../utils/format';
import { pickRandom } from '../engine';
import type { TopicQuizBank } from '../types';

export const CANCER_VTE_QUIZ_BANK: TopicQuizBank = {
  topicId: 'cancer-vte',
  curated: [
    {
      id: 'vte-c1',
      type: 'true_false',
      category: 'Chẩn đoán · Chốt an toàn #1',
      prompt:
        'Ở bệnh nhân ung thư nghi ngờ huyết khối tĩnh mạch sâu (DVT) hoặc thuyên tắc phổi (PE), có thể dùng xét nghiệm D-dimer âm tính để loại trừ hoàn toàn VTE trước khi làm siêu âm Doppler hoặc CTPA.',
      correctAnswer: false,
      explanation:
        'SAI. Theo NCCN 1.2026: KHÔNG dùng D-dimer đơn độc để loại trừ VTE ở bệnh nhân ung thư vì độ đặc hiệu rất thấp; khi nghi ngờ lâm sàng phải đi thẳng tới siêu âm Doppler tĩnh mạch (CUS) hoặc CTPA.',
    },
    {
      id: 'vte-c2',
      type: 'mcq',
      category: 'Chọn thuốc · Chốt an toàn #2',
      prompt:
        'Bệnh nhân ung thư dạ dày/thực quản CHƯA CẮT bị DVT đoạn gần (CrCl = 68 mL/phút, PLT = 180 G/L, gan bình thường). Nhóm chống đông nào được ƯU TIÊN HÀNG ĐẦU và nhóm nào cần khóa/tránh?',
      options: [
        'Ưu tiên LMWH (Enoxaparin 1 mg/kg TDD mỗi 12 giờ) — tránh/khóa DOAC do nguy cơ xuất huyết tiêu hóa cao',
        'Ưu tiên Rivaroxaban 15 mg × 2/ngày vì tiện đường uống',
        'Ưu tiên Warfarin đơn độc không cần bắc cầu',
        'Chỉ dùng Aspirin 81 mg/ngày',
      ],
      correctOption:
        'Ưu tiên LMWH (Enoxaparin 1 mg/kg TDD mỗi 12 giờ) — tránh/khóa DOAC do nguy cơ xuất huyết tiêu hóa cao',
      explanation:
        'U đường tiêu hóa trên (dạ dày/thực quản) chưa cắt có nguy cơ xuất huyết tiêu hóa rất cao với DOAC (đặc biệt Rivaroxaban/Edoxaban) → NCCN 1.2026 ưu tiên LMWH (Enoxaparin).',
    },
    {
      id: 'vte-c3',
      type: 'mcq',
      category: 'Quy tắc tiểu cầu 50 / 25 G/L',
      prompt:
        'Theo quy tắc tiểu cầu 50 / 25 G/L trong điều trị VTE ở bệnh nhân ung thư, khi tiểu cầu (PLT) giảm xuống < 25 G/L thì xử trí chung là gì?',
      options: [
        'Tạm ngừng thuốc chống đông (cân nhắc truyền tiểu cầu nâng ≥ 40–50 G/L nếu huyết khối cấp nguy cơ tái phát cực cao)',
        'Tiếp tục DOAC đủ liều như bình thường',
        'Chuyển sang Warfarin đích INR 2–3',
        'Tiêm tiêu sợi huyết Alteplase',
      ],
      correctOption:
        'Tạm ngừng thuốc chống đông (cân nhắc truyền tiểu cầu nâng ≥ 40–50 G/L nếu huyết khối cấp nguy cơ tái phát cực cao)',
      explanation:
        'Quy tắc PLT 50 / 25 G/L: PLT ≥ 50 → đủ liều; PLT 25–50 → khóa DOAC, chuyển LMWH giảm 50% liều (hoặc truyền tiểu cầu nâng ≥ 40–50 nếu nguy cơ tái phát cao); PLT < 25 G/L → tạm ngừng chống đông.',
    },
    {
      id: 'vte-c4',
      type: 'mcq',
      category: 'Chống chỉ định tuyệt đối DOAC',
      prompt:
        'Tình huống nào sau đây là CHỐNG CHỈ ĐỊNH TUYỆT ĐỐI của nhóm DOAC (Apixaban, Rivaroxaban, Edoxaban, Dabigatran)?',
      options: [
        'Hội chứng kháng phospholipid (APS), CrCl < 30 mL/phút, Child-Pugh B/C, phụ nữ có thai/cho con bú, PLT < 50 G/L hoặc dùng thuốc ức chế/cảm ứng mạnh kép CYP3A4+P-gp',
        'Ung thư phổi giai đoạn III có CrCl = 75 mL/phút và PLT = 220 G/L',
        'Bệnh nhân 65 tuổi cân nặng 62 kg',
        'Sau phẫu thuật cắt u vú đã ổn định',
      ],
      correctOption:
        'Hội chứng kháng phospholipid (APS), CrCl < 30 mL/phút, Child-Pugh B/C, phụ nữ có thai/cho con bú, PLT < 50 G/L hoặc dùng thuốc ức chế/cảm ứng mạnh kép CYP3A4+P-gp',
      explanation:
        'Khóa DOAC tuyệt đối khi APS (ưu tiên Warfarin), CrCl < 30, bệnh gan Child-Pugh B/C (hoặc AST/ALT > 3× ULN, Bilirubin > 2× ULN), thai kỳ, PLT < 50 G/L, đang lưu catheter trục thần kinh hoặc tương tác CYP3A4/P-gp mạnh.',
    },
    {
      id: 'vte-c5',
      type: 'mcq',
      category: 'Cảnh báo HIT (Alert 5)',
      prompt:
        'Bệnh nhân đang dùng Heparin (UFH/LMWH) đột ngột giảm tiểu cầu > 50% và xuất hiện huyết khối mới (nghi ngờ HIT). Xử trí NGUY HIỂM và BỊ CẤM TUYỆT ĐỐI là gì?',
      options: [
        'Kê Warfarin khi tiểu cầu chưa hồi phục ≥ 150 G/L (nguy cơ hoại tử chi tĩnh mạch) hoặc tiếp tục tráng catheter bằng Heparin',
        'Ngừng ngay mọi nguồn Heparin và tính thang điểm 4T + xét nghiệm PF4-ELISA',
        'Chuyển sang thuốc chống đông không chứa Heparin (Argatroban / Bivalirudin / Fondaparinux / DOAC nếu ổn định)',
        'Theo dõi sát tiểu cầu và lâm sàng',
      ],
      correctOption:
        'Kê Warfarin khi tiểu cầu chưa hồi phục ≥ 150 G/L (nguy cơ hoại tử chi tĩnh mạch) hoặc tiếp tục tráng catheter bằng Heparin',
      explanation:
        'Trong HIT cấp: phải ngừng ngay MỌI nguồn Heparin (kể cả tráng catheter), chuyển thuốc không chứa Heparin, và TUYỆT ĐỐI CẤM dùng Warfarin khi PLT < 150 G/L do gây cạn kiệt Protein C dẫn tới hoại tử chi tĩnh mạch.',
    },
    {
      id: 'vte-c6',
      type: 'mcq',
      category: 'Thang điểm Khorana',
      prompt:
        'Trong thang điểm Khorana đánh giá nguy cơ VTE ở bệnh nhân ung thư ngoại trú hóa trị, nhóm vị trí ung thư nào được cộng +2 điểm (nguy cơ rất cao)?',
      options: [
        'Ung thư Dạ dày, Thực quản và Ung thư Tụy',
        'Ung thư Phổi, U lympho và Ung thư Phụ khoa (+1 điểm)',
        'Ung thư Vú và Ung thư Đại trực tràng (0 điểm)',
        'U não và Đa u tủy xương (không áp dụng Khorana)',
      ],
      correctOption: 'Ung thư Dạ dày, Thực quản và Ung thư Tụy',
      explanation:
        'Thang điểm Khorana: Dạ dày / Thực quản / Tụy (+2 điểm); Phổi / Lymphoma / Phụ khoa / Bàng quang / Tinh hoàn (+1 điểm); Dự phòng ngoại trú cân nhắc khi Khorana ≥ 2 điểm (tối đa 6 tháng). Lưu ý: Đa u tủy xương dùng SAVED/IMPEDE.',
    },
    {
      id: 'vte-c7',
      type: 'mcq',
      category: 'Cấp cứu PE nguy cơ cao',
      prompt:
        'Bệnh nhân thuyên tắc phổi (PE) nguy cơ cao kèm rối loạn huyết động / sốc tắc nghẽn (không có chống chỉ định tiêu sợi huyết). Phác đồ cấp cứu chuẩn là:',
      options: [
        'UFH TM ngay (Bolus 80 IU/kg → 18 IU/kg/h) + Tiêu sợi huyết Alteplase (rt-PA) 100 mg TM trong 2 giờ (ngừng UFH trong lúc truyền rt-PA)',
        'Uống Apixaban 5 mg × 2 lần/ngày',
        'Chỉ đeo tất áp lực và theo dõi 24 giờ',
        'Tiêm Enoxaparin 40 mg dự phòng mỗi 24 giờ',
      ],
      correctOption:
        'UFH TM ngay (Bolus 80 IU/kg → 18 IU/kg/h) + Tiêu sợi huyết Alteplase (rt-PA) 100 mg TM trong 2 giờ (ngừng UFH trong lúc truyền rt-PA)',
      explanation:
        'PE nguy cơ cao rối loạn huyết động cần UFH TM + rt-PA 100 mg trong 2 giờ (ngừng UFH trong lúc truyền rt-PA, truyền lại không bolus sau 15–30 phút hoặc khi aPTT < 2×). Nếu chống chỉ định rt-PA → hút huyết khối/phẫu thuật/VA-ECMO.',
    },
    {
      id: 'vte-c8',
      type: 'fill_blank',
      category: 'Dự phòng sau phẫu thuật',
      prompt:
        'Bệnh nhân phẫu thuật lớn ung thư vùng bụng – chậu (thời gian mổ > 45 phút) cần kéo dài dự phòng huyết khối tĩnh mạch sau mổ tối thiểu ______ tuần.',
      inputMode: 'numeric',
      expectedNumber: 4,
      tolerance: 0,
      displayAnswer: '4',
      unit: 'tuần',
      placeholder: 'Nhập số tuần...',
      explanation:
        'Dự phòng VTE sau phẫu thuật ung thư (> 45 phút): chuẩn 7–10 ngày, và BẮT BUỘC kéo dài 4 tuần (28 ngày) nếu phẫu thuật ung thư vùng bụng – chậu.',
    },
    {
      id: 'vte-c9',
      type: 'mcq',
      category: 'Huyết khối Catheter (CRT)',
      prompt:
        'Bệnh nhân ung thư có huyết khối tĩnh mạch liên quan catheter trung tâm (CRT), nhưng catheter vẫn hoạt động tốt, đúng vị trí, không nhiễm trùng và vẫn cần để hóa trị. Xử trí với catheter là:',
      options: [
        'Giữ lại catheter và điều trị chống đông đầy đủ (kéo dài ≥ 3 tháng và duy trì trong suốt thời gian còn lưu catheter)',
        'Bắt buộc rút bỏ catheter ngay lập tức trước khi dùng chống đông',
        'Rút catheter mà không cần điều trị chống đông',
        'Bơm tiêu sợi huyết liều toàn thân vào tĩnh mạch ngoại biên',
      ],
      correctOption:
        'Giữ lại catheter và điều trị chống đông đầy đủ (kéo dài ≥ 3 tháng và duy trì trong suốt thời gian còn lưu catheter)',
      explanation:
        'Với CRT, chỉ rút catheter khi không còn cần dùng, tắc hoàn toàn/sai vị trí, nhiễm trùng hoặc triệu chứng tiến triển dù đã chống đông; nếu catheter còn tốt thì giữ lại và chống đông ≥ 3 tháng.',
    },
    {
      id: 'vte-c10',
      type: 'mcq',
      category: 'Hiệu chỉnh UFH theo aPTT',
      prompt:
        'Khi đang truyền UFH điều trị VTE, kết quả aPTT đạt đích điều trị (không bolus, giữ nguyên tốc độ truyền) nằm trong khoảng nào theo bảng chuẩn trong app?',
      options: [
        '46 – 70 giây (1,5 – 2,3× chứng)',
        '< 35 giây (< 1,2× chứng)',
        '71 – 90 giây (2,3 – 3,0× chứng)',
        '> 90 giây (> 3,0× chứng)',
      ],
      correctOption: '46 – 70 giây (1,5 – 2,3× chứng)',
      explanation:
        'Bảng chỉnh liều UFH theo aPTT: đích điều trị là 46–70 giây (1,5–2,3× chứng) → giữ nguyên tốc độ, kiểm tra lại sau 6h rồi mỗi 24h. Nếu > 90 giây → ngừng truyền 2 giờ rồi giảm −3 IU/kg/h.',
    },
    {
      id: 'vte-c11',
      type: 'mcq',
      category: 'Hóa giải chảy máu',
      prompt:
        'Thuốc hóa giải đặc hiệu khi xuất huyết nặng đe dọa tính mạng do quá liều UFH / LMWH (hóa giải hoàn toàn UFH, một phần ~60% LMWH) là:',
      options: [
        'Protamine sulfate tiêm tĩnh mạch chậm',
        'Idarucizumab (chỉ hóa giải Dabigatran)',
        'Vitamin K uống đơn độc',
        'Tranexamic acid đơn độc',
      ],
      correctOption: 'Protamine sulfate tiêm tĩnh mạch chậm',
      explanation:
        'Protamine sulfate trung hòa hoàn toàn UFH (1 mg cho mỗi 100 IU UFH trong 2–3h gần nhất, tối đa 50 mg/lần tiêm chậm) và trung hòa một phần (~60%) LMWH; Idarucizumab đặc hiệu cho Dabigatran; 4F-PCC cho Warfarin/DOAC ức chế Xa.',
    },
    {
      id: 'vte-c12',
      type: 'true_false',
      category: 'Suy thận nặng · LMWH',
      prompt:
        'Ở bệnh nhân suy thận nặng (CrCl < 30 mL/phút), vẫn có thể dùng Enoxaparin liều điều trị chuẩn 1 mg/kg mỗi 12 giờ mà không cần giảm liều.',
      correctAnswer: false,
      explanation:
        'SAI. Khi CrCl < 30 mL/phút, Enoxaparin tích lũy mạnh gây chảy máu → phải giảm liều điều trị còn 1 mg/kg mỗi 24 giờ (dự phòng còn 30 mg/ngày) hoặc chuyển UFH, và tránh Dalteparin.',
    },
    {
      id: 'vte-c13',
      type: 'fill_blank',
      category: 'Cảnh báo cân nặng NCCN 2026',
      prompt:
        'Theo cảnh báo mới NCCN 1.2026, cần thận trọng (chống chỉ định tương đối) khi dùng DOAC ở bệnh nhân có cân nặng thấp dưới ______ kg (và tránh Apixaban dự phòng nếu < 40 kg).',
      inputMode: 'numeric',
      expectedNumber: 50,
      tolerance: 0,
      displayAnswer: '50',
      unit: 'kg',
      placeholder: 'Nhập kg...',
      explanation:
        'NCCN 1.2026 lưu ý thận trọng với DOAC ở bệnh nhân cân nặng < 50 kg (nguy cơ phơi nhiễm thuốc cao hơn) và tránh dùng Apixaban dự phòng nếu < 40 kg.',
    },
  ],
  generators: [
    // Dynamic 1: UFH Bolus (80 IU/kg, max 10,000) & Infusion (18 IU/kg/h)
    (rng, seedTag) => {
      const w = pickRandom([50, 55, 60, 65, 70, 75, 80], rng);
      const { bolusIu, infusionIuPerHr } = calculateUfhDosing(w);
      const askBolus = rng() < 0.5;
      if (askBolus) {
        return {
          id: `vte-dyn-ufh-b-${seedTag}`,
          type: 'fill_blank',
          category: 'Tính liều UFH (Bolus)',
          isDynamic: true,
          prompt: `Bệnh nhân ung thư nặng ${w} kg cần khởi trị UFH tĩnh mạch điều trị VTE cấp (liều Bolus 80 IU/kg, tối đa 10.000 IU). Liều Bolus ban đầu bằng bao nhiêu IU?`,
          inputMode: 'numeric',
          expectedNumber: bolusIu,
          tolerance: 20,
          displayAnswer: bolusIu.toLocaleString('vi-VN'),
          unit: 'IU',
          placeholder: 'Nhập số IU...',
          explanation: `UFH Bolus = 80 × ${w} = ${bolusIu.toLocaleString('vi-VN')} IU tiêm tĩnh mạch (sau đó truyền duy trì 18 IU/kg/h = ${infusionIuPerHr.toLocaleString('vi-VN')} IU/giờ).`,
        };
      }
      return {
        id: `vte-dyn-ufh-inf-${seedTag}`,
        type: 'fill_blank',
        category: 'Tính liều UFH (Truyền duy trì)',
        isDynamic: true,
        prompt: `Sau liều bolus, bệnh nhân nặng ${w} kg được truyền tĩnh mạch liên tục UFH liều khởi đầu 18 IU/kg/giờ. Tốc độ truyền ban đầu bằng bao nhiêu IU/giờ?`,
        inputMode: 'numeric',
        expectedNumber: infusionIuPerHr,
        tolerance: 15,
        displayAnswer: infusionIuPerHr.toLocaleString('vi-VN'),
        unit: 'IU/giờ',
        placeholder: 'Nhập IU/giờ...',
        explanation: `UFH truyền duy trì khởi đầu = 18 × ${w} = ${infusionIuPerHr.toLocaleString('vi-VN')} IU/giờ (chỉnh tiếp theo aPTT đích 46–70 giây).`,
      };
    },

    // Dynamic 2: Enoxaparin therapeutic dose + VN syringe rounding
    (rng, seedTag) => {
      const w = pickRandom([42, 58, 63, 76, 82, 95], rng);
      const rounded = roundEnoxaparinSyringeMg(w);
      const opts = Array.from(
        new Set([
          `${rounded} mg TDD mỗi 12 giờ`,
          `${roundEnoxaparinSyringeMg(w * 0.5)} mg TDD mỗi 24 giờ`,
          `${rounded === 40 ? 60 : 40} mg TDD mỗi 12 giờ`,
          `${rounded === 80 ? 100 : 80} mg TDD mỗi 12 giờ`,
        ])
      ).slice(0, 4);

      return {
        id: `vte-dyn-enox-${seedTag}`,
        type: 'mcq',
        category: 'Quy đổi bơm tiêm Enoxaparin',
        isDynamic: true,
        prompt: `Bệnh nhân ung thư dạ dày chưa cắt nặng ${w} kg, CrCl = 72 mL/phút, PLT = 160 G/L bị DVT đoạn gần. Chọn liều Enoxaparin điều trị (1 mg/kg q12h) làm tròn theo cỡ bơm tiêm sẵn có tại Việt Nam (20/30/40/60/80/100 mg):`,
        options: opts,
        correctOption: `${rounded} mg TDD mỗi 12 giờ`,
        explanation: `Liều lý thuyết = 1 mg/kg × ${w} kg = ${w} mg mỗi 12 giờ → làm tròn về cỡ bơm tiêm chuẩn gần nhất tại VN là ${rounded} mg TDD mỗi 12 giờ.`,
      };
    },

    // Dynamic 3: Khorana score calculation
    (rng, seedTag) => {
      const w = pickRandom([98, 102, 108], rng);
      const h = 165;
      const bmi = calculateBmi(w, h); // >= 35 -> +1
      const isGastric = rng() < 0.5;
      const siteName = isGastric ? 'Ung thư Dạ dày (+2)' : 'Ung thư Phổi (+1)';
      const sitePts = isGastric ? 2 : 1;
      const hasWbc = rng() < 0.5;
      const hasHb = rng() < 0.5;
      const total = sitePts + (hasWbc ? 1 : 0) + (hasHb ? 1 : 0) + (bmi >= 35 ? 1 : 0);

      return {
        id: `vte-dyn-khorana-${seedTag}`,
        type: 'fill_blank',
        category: 'Tính thang điểm Khorana',
        isDynamic: true,
        prompt: `Bệnh nhân ngoại trú chuẩn bị hóa trị: ${siteName.replace(/ \(\+\d\)/, '')}, ${hasWbc ? 'WBC = 13 G/L (> 11)' : 'WBC = 7 G/L'}, ${hasHb ? 'Hb = 9,2 g/dL (< 10)' : 'Hb = 12,5 g/dL'}, Tiểu cầu = 240 G/L (< 350), BMI = ${formatViNumber(bmi, 1)} kg/m² (≥ 35). Tổng điểm Khorana của bệnh nhân là bao nhiêu?`,
        inputMode: 'numeric',
        expectedNumber: total,
        tolerance: 0,
        displayAnswer: String(total),
        unit: 'điểm',
        placeholder: 'Nhập tổng điểm...',
        explanation: `Cộng điểm Khorana: Vị trí u (${siteName}) + ${hasWbc ? 'WBC > 11 (+1)' : 'WBC bình thường (0)'} + ${hasHb ? 'Hb < 10 (+1)' : 'Hb bình thường (0)'} + BMI ≥ 35 (+1) = ${total} điểm (${total >= 2 ? '≥ 2: cân nhắc dự phòng VTE ngoại trú' : '< 2: nguy cơ thấp'}).`,
      };
    },
  ],
};
