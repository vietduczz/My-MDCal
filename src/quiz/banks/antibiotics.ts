import {
  calculateCockcroftGaultCrCl,
  calculateIbwKg,
} from '../../modules/antibiotics/calculations';
import { DIAGNOSES_15 } from '../../modules/antibiotics/data/diagnoses15';
import { ANTIBIOTIC_DRUGS_24 } from '../../modules/antibiotics/data/drugs24';
import { formatViNumber } from '../../utils/format';
import { pickRandom, shuffleArray } from '../engine';
import type { TopicQuizBank } from '../types';

export const ANTIBIOTICS_QUIZ_BANK: TopicQuizBank = {
  topicId: 'antibiotics',
  curated: [
    {
      id: 'abx-c1',
      type: 'true_false',
      category: 'Nguyên tắc an toàn #1',
      prompt:
        'Ở bệnh nhân suy thận nặng (CrCl < 30 mL/phút) bị sốc nhiễm khuẩn, phải giảm ngay 50% LIỀU ĐẦU TIÊN (Loading dose) của kháng sinh ngay từ mũi khởi đầu.',
      correctAnswer: false,
      explanation:
        'SAI. Nguyên tắc vàng (BYT 708): LIỀU ĐẦU TIÊN (Loading dose) LUÔN GIỮ 100% LIỀU CHUẨN để đạt nhanh nồng độ diệt khuẩn trong máu; việc hiệu chỉnh theo chức năng thận chỉ áp dụng từ các liều duy trì tiếp theo.',
    },
    {
      id: 'abx-c2',
      type: 'mcq',
      category: 'Tương tác CẤM phối hợp',
      prompt:
        'Cặp phối hợp thuốc nào sau đây BỊ CẤM phối hợp do tương tác chí mạng / mất hoàn toàn hiệu quả điều trị?',
      options: [
        'Carbapenem (Meropenem / Imipenem) + Valproate (tụt sâu nồng độ Valproate gây động kinh tái phát)',
        'Ceftriaxone + NaCl 0,9%',
        'Vancomycin + NaCl 0,9% truyền 60 phút',
        'Metronidazole + Ceftriaxone',
      ],
      correctOption:
        'Carbapenem (Meropenem / Imipenem) + Valproate (tụt sâu nồng độ Valproate gây động kinh tái phát)',
      explanation:
        '3 cặp CẤM kinh điển trong app: (1) Carbapenem + Valproate (tụt > 60–90% Valproate → co giật), (2) Co-trimoxazole + Methotrexate (suy tủy chí mạng ở BN ung thư), (3) Ceftriaxone + dịch chứa Ca²⁺ (RL/Hartmann → kết tủa phổi/thận).',
    },
    {
      id: 'abx-c3',
      type: 'mcq',
      category: 'Tương tác Ung bướu',
      prompt:
        'Bệnh nhân ung thư đang điều trị Methotrexate liều cao/trung bình bị nhiễm khuẩn. Kháng sinh nào BỊ CHẶN CỨNG không được phối hợp cùng Methotrexate do gây suy tủy nặng chí mạng?',
      options: [
        'Co-trimoxazole (Trimethoprim–Sulfamethoxazole)',
        'Ceftriaxone',
        'Metronidazole',
        'Azithromycin',
      ],
      correctOption: 'Co-trimoxazole (Trimethoprim–Sulfamethoxazole)',
      explanation:
        'Co-trimoxazole hiệp đồng kháng acid folic và giảm thải trừ Methotrexate qua thận → gây giảm toàn bộ dòng tế bào máu / suy tủy đe dọa tính mạng.',
    },
    {
      id: 'abx-c4',
      type: 'mcq',
      category: 'An toàn pha truyền',
      prompt:
        'Ceftriaxone bị CẤM pha hoặc truyền chung đường dây tĩnh mạch với dung dịch nào sau đây do nguy cơ tạo tủa gây tắc mạch phổi và thận?',
      options: [
        'Dung dịch chứa Calci (Ringer Lactate, Hartmann, Calcium Gluconate/Chloride)',
        'NaCl 0,9%',
        'Glucose 5%',
        'Nước cất pha tiêm',
      ],
      correctOption:
        'Dung dịch chứa Calci (Ringer Lactate, Hartmann, Calcium Gluconate/Chloride)',
      explanation:
        'Ceftriaxone tạo tủa không tan với ion Ca²⁺; tuyệt đối không pha hay truyền cùng dây với Ringer Lactate / Hartmann hay chế phẩm Calci.',
    },
    {
      id: 'abx-c5',
      type: 'mcq',
      category: 'An toàn tốc độ truyền',
      prompt:
        'Tốc độ truyền tĩnh mạch tối đa của Vancomycin để tránh Hội chứng Người Đỏ (Red-man syndrome) và tụt huyết áp là bao nhiêu?',
      options: [
        '≤ 10 mg/phút (truyền ít nhất 60 phút cho liều 1 g; CẤM tiêm IV bolus)',
        '100 mg/phút (tiêm nhanh trong 10 phút)',
        'Tiêm tĩnh mạch trực tiếp trong 3 phút',
        'Truyền trong 15 phút là đủ cho mọi liều',
      ],
      correctOption:
        '≤ 10 mg/phút (truyền ít nhất 60 phút cho liều 1 g; CẤM tiêm IV bolus)',
      explanation:
        'CẤM tiêm IV bolus Vancomycin, Fluoroquinolone và Aminoglycoside (nguy cơ liệt cơ hô hấp). Vancomycin bắt buộc truyền chậm ≤ 10 mg/phút (tối thiểu 60 phút cho 1 g).',
    },
    {
      id: 'abx-c6',
      type: 'mcq',
      category: 'Độc tính thần kinh suy thận',
      prompt:
        'Hai kháng sinh Beta-lactam nào có cảnh báo ĐỘC TÍNH THẦN KINH (bệnh não, lú lẫn, giật cơ, co giật) rõ rệt khi tích lũy ở bệnh nhân suy thận (CrCl < 50 mL/phút)?',
      options: [
        'Cefepime và Imipenem-cilastatin',
        'Amoxicillin và Cefazolin',
        'Ceftriaxone và Metronidazole',
        'Cefoperazone và Erythromycin',
      ],
      correctOption: 'Cefepime và Imipenem-cilastatin',
      explanation:
        'Cefepime (gây bệnh não, lú lẫn, trạng thái động kinh không co giật) và Imipenem-cilastatin (giảm ngưỡng co giật) đều có nguy cơ độc thần kinh cao khi không giảm liều đúng theo CrCl.',
    },
    {
      id: 'abx-c7',
      type: 'fill_blank',
      category: 'Thang điểm MASCC',
      prompt:
        'Trong sốt giảm bạch cầu hạt do hóa trị, bệnh nhân đạt tổng điểm MASCC ≥ ______ điểm được xếp nhóm NGUY CƠ THẤP (có thể cân nhắc phác đồ đường uống / ngoại trú có kiểm soát).',
      inputMode: 'numeric',
      expectedNumber: 21,
      tolerance: 0,
      displayAnswer: '21',
      unit: 'điểm',
      placeholder: 'Nhập ngưỡng điểm...',
      explanation:
        'Thang điểm MASCC (tối đa 26 điểm): ≥ 21 điểm là nguy cơ thấp; < 21 điểm là nguy cơ cao cần nhập viện truyền ngay Beta-lactam phổ phủ P. aeruginosa (Cefepime, Piperacillin-tazobactam hoặc Meropenem/Imipenem).',
    },
    {
      id: 'abx-c8',
      type: 'mcq',
      category: 'Suy gan & Chỉnh liều',
      prompt:
        'Kháng sinh nào sau đây thải trừ chủ yếu qua mật/gan (lưu ý rối loạn đông máu do giảm tổng hợp Vitamin K & cần chỉnh liều khi tắc mật nặng / suy gan nặng)?',
      options: [
        'Cefoperazone (và cần giảm liều Metronidazole 50% khi xơ gan Child-Pugh C)',
        'Vancomycin',
        'Amikacin',
        'Fosfomycin',
      ],
      correctOption:
        'Cefoperazone (và cần giảm liều Metronidazole 50% khi xơ gan Child-Pugh C)',
      explanation:
        'Cefoperazone thải chủ yếu qua mật (dễ gây kéo dài PT/INR nếu thiếu Vitamin K và phải giảm liều khi tắc mật/suy gan nặng); Metronidazole chuyển hóa qua gan nên cần giảm 50% liều ở xơ gan Child-Pugh C.',
    },
    {
      id: 'abx-c9',
      type: 'mcq',
      category: 'Tải lượng Natri',
      prompt:
        'Kháng sinh tiêm tĩnh mạch nào chứa hàm lượng Natri rất cao (~14,4 mEq Na⁺ cho mỗi 1 g thuốc), cần đặc biệt thận trọng ở bệnh nhân suy tim, tăng huyết áp nặng hoặc xơ gan cổ trướng?',
      options: ['Fosfomycin', 'Vancomycin', 'Levofloxacin', 'Ciprofloxacin'],
      correctOption: 'Fosfomycin',
      explanation:
        'Fosfomycin dạng tiêm tĩnh mạch mang tải lượng Na⁺ rất cao (~14,4 mEq/g), dễ gây tăng Na⁺ máu, hạ K⁺ máu và quá tải dịch ở bệnh nhân suy tim/xơ gan.',
    },
    {
      id: 'abx-c10',
      type: 'mcq',
      category: 'Xuống thang kháng sinh',
      prompt:
        'Thời điểm vàng để đánh giá lại đáp ứng lâm sàng, kết quả cấy máu/kháng sinh đồ và thực hiện XUỐNG THANG kháng sinh (hoặc chuyển IV sang PO) là:',
      options: [
        'Sau 48–72 giờ điều trị',
        'Sau 14 ngày điều trị',
        'Chỉ đánh giá sau khi bệnh nhân ra viện',
        'Sau 2 giờ đầu tiên',
      ],
      correctOption: 'Sau 48–72 giờ điều trị',
      explanation:
        'Chương trình quản lý kháng sinh (AMS / BYT 708) yêu cầu rà soát lại phác đồ sau 48–72 giờ dựa trên diễn tiến lâm sàng và kết quả vi sinh để xuống thang phổ hẹp hoặc chuyển đường uống khi đạt tiêu chuẩn ổn định.',
    },
    {
      id: 'abx-c11',
      type: 'true_false',
      category: 'Độc tính thận · Ung bướu',
      prompt:
        'Phối hợp Aminoglycoside (Amikacin/Gentamicin) hoặc Vancomycin cùng lúc với hóa chất Cisplatin làm tăng mạnh nguy cơ tổn thương thận cấp và độc tính tai.',
      correctAnswer: true,
      explanation:
        'ĐÚNG. Cả Cisplatin, Aminoglycoside và Vancomycin đều có độc tính thận và độc tính tai (ototoxicity) cộng hưởng mạnh — cần tránh nếu có lựa chọn thay thế hoặc theo dõi SCr và nồng độ đáy (TDM) sát.',
    },
    {
      id: 'abx-c12',
      type: 'mcq',
      category: 'Độc tính Fluoroquinolone',
      prompt:
        'Cảnh báo độc tính đặc biệt nghiêm trọng (Black-box / ADR nổi bật) của nhóm Fluoroquinolone (Ciprofloxacin, Levofloxacin, Moxifloxacin) gồm:',
      options: [
        'Viêm/đứt gân Achilles (tăng mạnh khi dùng kèm Corticoid), kéo dài QTc (xoắn đỉnh khi phối hợp Ondansetron), rối loạn đường huyết, bệnh thần kinh ngoại biên & tránh ở phụ nữ có thai',
        'Hội chứng Người Đỏ (Red-man syndrome)',
        'Tạo tủa với dung dịch Ringer Lactate',
        'Suy tủy cấp do ức chế chuyển hóa Methotrexate',
      ],
      correctOption:
        'Viêm/đứt gân Achilles (tăng mạnh khi dùng kèm Corticoid), kéo dài QTc (xoắn đỉnh khi phối hợp Ondansetron), rối loạn đường huyết, bệnh thần kinh ngoại biên & tránh ở phụ nữ có thai',
      explanation:
        'Fluoroquinolone (đặc biệt Moxifloxacin kéo dài QTc mạnh) có nguy cơ kéo dài QTc khi dùng cùng thuốc chống nôn Ondansetron ở bệnh nhân ung thư, viêm/đứt gân khi phối hợp Corticoid và chống chỉ định ở thai kỳ.',
    },
    {
      id: 'abx-c13',
      type: 'fill_blank',
      category: 'Tính tốc độ giọt/phút',
      prompt:
        'Với dây truyền chuẩn 20 giọt/mL, công thức quy đổi nhanh từ tốc độ bơm tiêm điện (mL/giờ) sang số giọt/phút là: Số giọt/phút = Tốc độ (mL/giờ) chia cho ______.',
      inputMode: 'numeric',
      expectedNumber: 3,
      tolerance: 0,
      displayAnswer: '3',
      unit: '',
      placeholder: 'Nhập hệ số chia...',
      explanation:
        'Vì 1 giờ = 60 phút và dây truyền chuẩn = 20 giọt/mL nên Số giọt/phút = (mL/giờ × 20) / 60 = Tốc độ (mL/giờ) / 3.',
    },
    {
      id: 'abx-c14',
      type: 'mcq',
      category: 'Chọn cân nặng tính CrCl',
      prompt:
        'Khi tính CrCl (Cockcroft–Gault) trong app cho bệnh nhân BÉO PHÌ có cân nặng thực ABW > 1,25 × IBW, hệ thống tự động chọn cân nặng nào?',
      options: [
        'Cân nặng hiệu chỉnh AdjBW = IBW + 0,4 × (ABW − IBW)',
        'Cân nặng thực tế ABW',
        'Cân nặng lý tưởng IBW',
        'Luôn cố định 60 kg',
      ],
      correctOption: 'Cân nặng hiệu chỉnh AdjBW = IBW + 0,4 × (ABW − IBW)',
      explanation:
        'Quy tắc chọn cân nặng trong app: nếu ABW < IBW → dùng ABW; nếu IBW ≤ ABW ≤ 1,25 × IBW → dùng IBW; nếu ABW > 1,25 × IBW (béo phì) → dùng AdjBW = IBW + 0,4 × (ABW − IBW).',
    },
  ],
  generators: [
    // Dynamic 1: Drops/min calculation (V * 20 / t_min and mL/h / 3)
    (rng, seedTag) => {
      const vol = pickRandom([50, 100, 150, 200, 250], rng);
      const mins = pickRandom([30, 60, 120], rng);
      const mlPerHr = Math.round((vol / (mins / 60)) * 10) / 10;
      const dropsPerMin = Math.round((vol * 20) / mins);

      return {
        id: `abx-dyn-drops-${seedTag}`,
        type: 'fill_blank',
        category: 'Tính tốc độ truyền (giọt/phút)',
        isDynamic: true,
        prompt: `Pha kháng sinh trong ${vol} mL dung dịch và cần truyền tĩnh mạch hết trong ${mins} phút (tốc độ ${formatViNumber(mlPerHr, 0)} mL/giờ). Với dây truyền chuẩn 20 giọt/mL, cần chỉnh tốc độ truyền khoảng bao nhiêu giọt/phút?`,
        inputMode: 'numeric',
        expectedNumber: dropsPerMin,
        tolerance: 2,
        displayAnswer: String(dropsPerMin),
        unit: 'giọt/phút',
        placeholder: 'VD: 33',
        explanation: `Số giọt/phút = (Thể tích × 20) / Thời gian (phút) = (${vol} × 20) / ${mins} ≈ ${dropsPerMin} giọt/phút (hoặc Tốc độ ${formatViNumber(mlPerHr, 0)} mL/giờ ÷ 3 ≈ ${dropsPerMin} giọt/phút).`,
      };
    },

    // Dynamic 2: Data-driven Renal Dosing Question directly from ANTIBIOTIC_DRUGS_24
    (rng, seedTag) => {
      const candidates = ANTIBIOTIC_DRUGS_24.filter(
        (d) =>
          d.renalCrCl10To29 &&
          d.renalCrClGt50 &&
          d.renalCrCl10To29 !== d.renalCrClGt50 &&
          !d.renalCrCl10To29.toLowerCase().includes('giữ nguyên')
      );
      const drug = pickRandom(candidates, rng);
      const otherDrugs = shuffleArray(
        candidates.filter(
          (d) => d.id !== drug.id && d.renalCrCl10To29 !== drug.renalCrCl10To29
        ),
        rng
      ).slice(0, 3);
      if (otherDrugs.length < 3) return null;

      return {
        id: `abx-dyn-renal-${drug.id}-${seedTag}`,
        type: 'mcq',
        category: `Chỉnh liều thận · ${drug.name}`,
        isDynamic: true,
        prompt: `Theo bảng hiệu chỉnh chức năng thận trong app (BYT 708), liều duy trì khuyến cáo của ${drug.name} khi bệnh nhân có CrCl 10–29 mL/phút là:`,
        options: [
          drug.renalCrCl10To29,
          ...otherDrugs.map((o) => o.renalCrCl10To29),
        ],
        correctOption: drug.renalCrCl10To29,
        explanation: `Với ${drug.name} (${drug.groupLabel}): Liều chuẩn CrCl > 50 là "${drug.renalCrClGt50}"; khi CrCl 10–29 mL/phút hiệu chỉnh thành "${drug.renalCrCl10To29}". (Nhớ luôn giữ 100% liều đầu tiên!).`,
      };
    },

    // Dynamic 3: Data-driven Empiric Regimen Question directly from DIAGNOSES_15
    (rng, seedTag) => {
      const diag = pickRandom(DIAGNOSES_15, rng);
      const tier = pickRandom(diag.tiers, rng);
      const distractors = shuffleArray(
        DIAGNOSES_15.filter((d) => d.id !== diag.id)
          .flatMap((d) => d.tiers.map((t) => t.regimenSummary))
          .filter((r) => r !== tier.regimenSummary),
        rng
      );
      const uniqueDistractors = Array.from(new Set(distractors)).slice(0, 3);
      if (uniqueDistractors.length < 3) return null;

      return {
        id: `abx-dyn-diag-${diag.id}-${tier.id}-${seedTag}`,
        type: 'mcq',
        category: `Phác đồ BYT 708 · ${diag.shortName}`,
        isDynamic: true,
        prompt: `Theo QĐ 708/QĐ-BYT trong app, phác đồ kháng sinh kinh nghiệm gợi ý cho chẩn đoán "${diag.shortName} — ${tier.label}" là:`,
        options: [tier.regimenSummary, ...uniqueDistractors],
        correctOption: tier.regimenSummary,
        explanation: `${diag.shortName} (${tier.label}): ${tier.regimenSummary}. Liều tham khảo: ${tier.standardDosing}. Lưu ý: ${tier.durationAndNotes}`,
      };
    },

    // Dynamic 4: Cockcroft-Gault CrCl & IBW calculation
    (rng, seedTag) => {
      const isMale = rng() < 0.5;
      const height = pickRandom([158, 162, 168, 172], rng);
      const age = pickRandom([55, 62, 68, 74], rng);
      const ibw = calculateIbwKg(height, isMale ? 'male' : 'female');
      const scrMg = pickRandom([1.0, 1.5, 2.0], rng);
      const scrUmol = Math.round(scrMg * 88.4);
      const crcl = calculateCockcroftGaultCrCl(
        age,
        isMale ? 'male' : 'female',
        ibw,
        scrMg
      );

      return {
        id: `abx-dyn-crcl-${seedTag}`,
        type: 'fill_blank',
        category: 'Tính CrCl (Cockcroft–Gault)',
        isDynamic: true,
        prompt: `Bệnh nhân ${isMale ? 'Nam' : 'Nữ'} ${age} tuổi, cao ${height} cm (cân nặng tính toán IBW = ${formatViNumber(ibw, 1)} kg), Creatinin huyết thanh = ${scrUmol} µmol/L (${formatViNumber(scrMg, 1)} mg/dL). Giá trị CrCl theo Cockcroft–Gault là bao nhiêu mL/phút?`,
        inputMode: 'numeric',
        expectedNumber: crcl,
        tolerance: 1.5,
        displayAnswer: formatViNumber(crcl, 1),
        unit: 'mL/phút',
        placeholder: 'VD: 46,2',
        explanation: `CrCl = [(140 − ${age}) × ${formatViNumber(ibw, 1)}] / (72 × ${formatViNumber(scrMg, 1)})${isMale ? '' : ' × 0,85'} ≈ ${formatViNumber(crcl, 1)} mL/phút.`,
      };
    },
  ],
};
