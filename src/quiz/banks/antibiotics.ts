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
    {
      id: 'abx-c15',
      type: 'fill_blank',
      category: 'Cấp cứu Sốt giảm bạch cầu hạt',
      prompt:
        'Ở bệnh nhân sốt giảm bạch cầu hạt nguy cơ cao (MASCC < 21 hoặc ANC < 500/µL kéo dài > 7 ngày, suy tạng), bắt buộc phải khởi trị truyền kháng sinh tĩnh mạch phủ P. aeruginosa trong vòng ______ phút đầu tiên.',
      inputMode: 'numeric',
      expectedNumber: 60,
      tolerance: 0,
      displayAnswer: '60',
      unit: 'phút',
      placeholder: 'Nhập số phút...',
      explanation:
        'Sốt giảm bạch cầu hạt nguy cơ cao là cấp cứu ung bướu: BẮT BUỘC truyền kháng sinh tĩnh mạch chống Pseudomonas trong vòng 60 phút đầu (Cefepime, Pip-tazo, Imipenem hoặc Meropenem).',
    },
    {
      id: 'abx-c16',
      type: 'mcq',
      category: 'Sốt giảm bạch cầu hạt · Đơn trị khởi đầu',
      prompt:
        'Theo QĐ 708/QĐ-BYT, 4 kháng sinh Beta-lactam chống P. aeruginosa được khuyến cáo ĐƠN TRỊ LIỆU khởi đầu cho Sốt giảm bạch cầu hạt nguy cơ cao gồm:',
      options: [
        'Cefepime (2 g/8h), Piperacillin-tazobactam (4,5 g/6h), Imipenem-cilastatin (500 mg/6h hoặc 1 g/8h), hoặc Meropenem (1 g/8h)',
        'Ceftriaxone, Cefazolin, Amoxicillin và Metronidazole',
        'Vancomycin đơn trị hoặc Erythromycin đơn trị',
        'Cefoxitin, Co-trimoxazole, Ofloxacin và Gentamicin đơn trị',
      ],
      correctOption:
        'Cefepime (2 g/8h), Piperacillin-tazobactam (4,5 g/6h), Imipenem-cilastatin (500 mg/6h hoặc 1 g/8h), hoặc Meropenem (1 g/8h)',
      explanation:
        '4 Beta-lactam chống Pseudomonas đơn trị chuẩn trong sốt giảm bạch cầu hạt nguy cơ cao gồm Cefepime 2 g/8h, Pip-tazo 4,5 g/6h, Imipenem-cilastatin 500 mg/6h (hoặc 1 g/8h) và Meropenem 1 g/8h. Phối hợp thêm Vancomycin khi nghi chân catheter, da mô mềm, viêm phổi hoặc NKH Gram+.',
    },
    {
      id: 'abx-c17',
      type: 'mcq',
      category: 'Sốt giảm bạch cầu hạt · Ngừng KS & Kháng nấm',
      prompt:
        'Ở bệnh nhân sốt giảm bạch cầu hạt không rõ ổ nhiễm khuẩn và cấy máu âm tính, điều kiện ngừng kháng sinh là gì và mốc thời gian nào cần đánh giá bổ sung thuốc kháng nấm?',
      options: [
        'Ngừng kháng sinh khi hết sốt ≥ 48 giờ VÀ ANC > 500/µL; nếu sốt kéo dài > 4–7 ngày không đáp ứng kháng sinh thì đánh giá bổ sung thuốc kháng nấm',
        'Ngừng kháng sinh ngay sau 24 giờ hết sốt dù ANC vẫn < 100/µL',
        'Bắt buộc dùng kháng nấm ngay từ giờ đầu cho mọi bệnh nhân',
        'Chỉ ngừng kháng sinh sau đủ 28 ngày bất kể diễn tiến lâm sàng',
      ],
      correctOption:
        'Ngừng kháng sinh khi hết sốt ≥ 48 giờ VÀ ANC > 500/µL; nếu sốt kéo dài > 4–7 ngày không đáp ứng kháng sinh thì đánh giá bổ sung thuốc kháng nấm',
      explanation:
        'Theo BYT 708: nếu không rõ ổ và cấy âm tính, duy trì kháng sinh đến khi hết sốt ≥ 48 giờ VÀ ANC > 500/µL (nếu rõ ổ/VK như NKH E. coli thì ≥ 14 ngày và ANC > 500/µL); sốt kéo dài > 4–7 ngày không đáp ứng cần đánh giá bổ sung kháng nấm.',
    },
    {
      id: 'abx-c18',
      type: 'mcq',
      category: 'Dị ứng nặng Beta-lactam & Nhược cơ nặng',
      prompt:
        'Bệnh nhân có tiền sử dị ứng nặng Beta-lactam (Sốc phản vệ / SJS–TEN) đồng thời mắc bệnh Nhược cơ nặng. Hai nhóm kháng sinh nào bị CHỐNG CHỈ ĐỊNH trong Nhược cơ nặng vì làm nặng thêm yếu cơ hô hấp?',
      options: [
        'Fluoroquinolon (Ciprofloxacin, Levofloxacin, Ofloxacin, Moxifloxacin) và Aminoglycosid (Amikacin, Gentamicin)',
        'Vancomycin và Metronidazole',
        'Fosfomycin và Co-trimoxazole',
        'Erythromycin và Metronidazole',
      ],
      correctOption:
        'Fluoroquinolon (Ciprofloxacin, Levofloxacin, Ofloxacin, Moxifloxacin) và Aminoglycosid (Amikacin, Gentamicin)',
      explanation:
        'Trong bảng ADR & chống chỉ định của app: cả Fluoroquinolon và Aminoglycosid đều có chống chỉ định ở bệnh nhân Nhược cơ nặng (nguy cơ chẹn thần kinh–cơ làm suy hô hấp). Còn tiền sử sốc phản vệ/SJS–TEN với Beta-lactam khóa toàn bộ nhóm Beta-lactam.',
    },
    {
      id: 'abx-c19',
      type: 'mcq',
      category: 'Trọng số thang điểm MASCC',
      prompt:
        'Trong thang điểm MASCC Risk Index (tối đa 26 điểm) phân tầng Sốt giảm bạch cầu hạt, hai tiêu chí nào mang điểm số CAO NHẤT (+5 điểm mỗi tiêu chí)?',
      options: [
        'Gánh nặng triệu chứng không có/nhẹ (+5) và Không tụt huyết áp HATT > 90 mmHg (+5)',
        'Tuổi < 60 (+2) và Khởi phát sốt ngoại trú (+3)',
        'Không mắc COPD (+4) và Không mất nước cần truyền dịch (+3)',
        'U đặc / U huyết học chưa nhiễm nấm (+4) và Triệu chứng trung bình (+3)',
      ],
      correctOption:
        'Gánh nặng triệu chứng không có/nhẹ (+5) và Không tụt huyết áp HATT > 90 mmHg (+5)',
      explanation:
        'Thang điểm MASCC: Triệu chứng không/nhẹ (+5) hoặc trung bình (+3); Không tụt HA (+5); Không COPD (+4); U đặc hoặc U huyết học chưa nhiễm nấm (+4); Không mất nước cần truyền dịch (+3); Khởi phát ngoại trú (+3); Tuổi < 60 (+2). Tổng ≥ 21 = nguy cơ thấp.',
    },
    {
      id: 'abx-c20',
      type: 'mcq',
      category: 'BYT 708 · Đợt cấp COPD',
      prompt:
        'Theo QĐ 708/QĐ-BYT cho Đợt cấp COPD, chỉ định dùng kháng sinh theo tiêu chuẩn Anthonisen và phác đồ cho mức độ NẶNG / NGUY KỊCH (phủ P. aeruginosa) là:',
      options: [
        'Dùng KS khi đủ 3 TC Anthonisen (tăng khó thở, tăng đờm, đờm mủ), 2/3 TC có đờm mủ hoặc cần thở máy; mức nặng dùng Imipenem-cilastatin + (Amikacin, Ciprofloxacin hoặc Levofloxacin) trong 5–10 ngày',
        'Chỉ dùng kháng sinh khi sốt > 39°C; mức nặng dùng Amoxicillin 500 mg uống đơn độc',
        'Mọi đợt cấp COPD nhẹ đều phải truyền Imipenem + Vancomycin 14 ngày',
        'Mức nặng dùng Erythromycin uống đơn trị 3 ngày',
      ],
      correctOption:
        'Dùng KS khi đủ 3 TC Anthonisen (tăng khó thở, tăng đờm, đờm mủ), 2/3 TC có đờm mủ hoặc cần thở máy; mức nặng dùng Imipenem-cilastatin + (Amikacin, Ciprofloxacin hoặc Levofloxacin) trong 5–10 ngày',
      explanation:
        'Đợt cấp COPD (BYT 708, 5–10 ngày): chỉ định KS theo Anthonisen hoặc cần thở máy; mức nhẹ dùng Amox-clav/Ampi-sulb/Moxi/Levo; mức trung bình dùng Cefotaxime/Ceftriaxone + Amikacin/Cipro/Levo; mức nặng dùng Imipenem-cilastatin + (Amikacin/Cipro/Levo).',
    },
    {
      id: 'abx-c21',
      type: 'fill_blank',
      category: 'BYT 708 · Viêm phổi cộng đồng (CAP)',
      prompt:
        'Theo QĐ 708/QĐ-BYT, thời gian điều trị kháng sinh cho Viêm phổi cộng đồng (CAP) do vi khuẩn điển hình là 7–10 ngày, còn do vi khuẩn không điển hình hoặc P. aeruginosa là ______ ngày.',
      inputMode: 'numeric',
      expectedNumber: 14,
      tolerance: 0,
      displayAnswer: '14',
      unit: 'ngày',
      placeholder: 'Nhập số ngày...',
      explanation:
        'Trong CAP (BYT 708): thời gian điều trị 7–10 ngày với vi khuẩn điển hình và 14 ngày với vi khuẩn không điển hình hoặc P. aeruginosa. Lưu ý bệnh nhân ung thư / suy giảm miễn dịch luôn được xếp vào nhóm có bệnh nền.',
    },
    {
      id: 'abx-c22',
      type: 'fill_blank',
      category: 'BYT 708 · Viêm phổi bệnh viện (HAP)',
      prompt:
        'Theo QĐ 708/QĐ-BYT, Viêm phổi bệnh viện (HAP) khởi phát từ ngày thứ ______ trở đi kể từ khi nhập viện (hoặc có yếu tố nguy cơ đa kháng MDR) được phân loại là HAP muộn.',
      inputMode: 'numeric',
      expectedNumber: 5,
      tolerance: 0,
      displayAnswer: '5',
      unit: 'ngày',
      placeholder: 'Nhập số ngày...',
      explanation:
        'HAP sớm (< 5 ngày, không YTNC MDR) khác HAP muộn (≥ 5 ngày hoặc có YTNC MDR như dùng KS trong 90 ngày, chăm sóc y tế dài hạn). Thời gian điều trị HAP thường 10–14 ngày và kéo dài 21 ngày nếu do P. aeruginosa, Acinetobacter hoặc MRSA.',
    },
    {
      id: 'abx-c23',
      type: 'mcq',
      category: 'BYT 708 · Áp xe phổi',
      prompt:
        'Theo QĐ 708/QĐ-BYT, phác đồ nền điều trị Áp xe phổi, thuốc bổ sung khi đờm hôi nghi kỵ khí và thời gian điều trị khuyến cáo là:',
      options: [
        '(Amoxicillin-clavulanate hoặc Ampicillin-sulbactam) + (Gentamicin hoặc Amikacin); thêm Metronidazole nếu đờm hôi nghi kỵ khí; thời gian ≥ 4–6 tuần đến khi hết hang/ổ áp xe',
        'Ceftriaxone đơn trị trong đúng 5 ngày',
        'Ciprofloxacin uống đơn độc trong 7 ngày',
        'Co-trimoxazole uống trong 3 ngày',
      ],
      correctOption:
        '(Amoxicillin-clavulanate hoặc Ampicillin-sulbactam) + (Gentamicin hoặc Amikacin); thêm Metronidazole nếu đờm hôi nghi kỵ khí; thời gian ≥ 4–6 tuần đến khi hết hang/ổ áp xe',
      explanation:
        'Áp xe phổi (BYT 708): phối hợp ≥ 2 kháng sinh IV/IM gồm Amox-clav hoặc Ampi-sulb (3–6 g/ngày) + Gentamicin/Amikacin; thêm Metronidazole 500 mg × 2–3/ngày nếu đờm hôi kỵ khí, Vancomycin nếu nghi tụ cầu kháng thuốc; kéo dài ≥ 4–6 tuần kèm dẫn lưu tư thế.',
    },
    {
      id: 'abx-c24',
      type: 'mcq',
      category: 'BYT 708 · Nhiễm khuẩn huyết & Sốc nhiễm khuẩn',
      prompt:
        'Trong xử trí Nhiễm khuẩn huyết và Sốc nhiễm khuẩn theo QĐ 708/QĐ-BYT, nguyên tắc thực hành nào sau đây ĐÚNG?',
      options: [
        'Khởi trị kháng sinh IV trong giờ đầu tiên; cấy máu 2 vị trí trước kháng sinh nhưng không trì hoãn > 45 phút; xem xét truyền kéo dài Beta-lactam (Imipenem/Meropenem/Pip-tazo 3–4 giờ) trong sốc nhiễm khuẩn',
        'Chờ có kết quả kháng sinh đồ sau 48 giờ mới truyền liều kháng sinh đầu tiên',
        'Bắt buộc giảm 50% liều đầu tiên nếu huyết áp tâm thu < 90 mmHg',
        'Không cần phối hợp kháng sinh phủ P. aeruginosa khi bệnh nhân giảm bạch cầu hạt < 0,5 G/L',
      ],
      correctOption:
        'Khởi trị kháng sinh IV trong giờ đầu tiên; cấy máu 2 vị trí trước kháng sinh nhưng không trì hoãn > 45 phút; xem xét truyền kéo dài Beta-lactam (Imipenem/Meropenem/Pip-tazo 3–4 giờ) trong sốc nhiễm khuẩn',
      explanation:
        'NKH & Sốc NK: dùng KS IV trong giờ đầu, cấy máu 2 vị trí (không trì hoãn > 45 phút), nghi MSSA + Cefazolin, nghi MRSA + Vancomycin, nghi kỵ khí + Metronidazole (nạp 15 mg/kg → 7,5 mg/kg/6h), xem xét truyền kéo dài Beta-lactam 3–4h.',
    },
    {
      id: 'abx-c25',
      type: 'mcq',
      category: 'BYT 708 · Tiêu chảy vi khuẩn & C. difficile',
      prompt:
        'Theo QĐ 708/QĐ-BYT cho Tiêu chảy do vi khuẩn, phác đồ điều trị viêm đại tràng do C. difficile và tiêu chảy do Tả (Vibrio cholerae) lần lượt là:',
      options: [
        'C. difficile: Metronidazole 250 mg/6h PO (ưu tiên) hoặc Vancomycin 250 mg/6h PO (nặng/thay thế) × 7–10 ngày; Tả: Ciprofloxacin 500 mg × 2/ngày PO (thay thế Erythromycin) × 3 ngày',
        'C. difficile: Ceftriaxone 2 g IV × 14 ngày; Tả: Vancomycin IV × 10 ngày',
        'C. difficile: Vancomycin tiêm tĩnh mạch; Tả: Meropenem IV × 7 ngày',
        'Cả hai đều dùng Amikacin tiêm bắp 14 ngày',
      ],
      correctOption:
        'C. difficile: Metronidazole 250 mg/6h PO (ưu tiên) hoặc Vancomycin 250 mg/6h PO (nặng/thay thế) × 7–10 ngày; Tả: Ciprofloxacin 500 mg × 2/ngày PO (thay thế Erythromycin) × 3 ngày',
      explanation:
        'Tiêu chảy vi khuẩn (BYT 708): C. difficile dùng đường UỐNG Metronidazole 250 mg/6h hoặc Vancomycin 250 mg/6h PO (7–10 ngày) & ngừng KS gây bệnh; Tả dùng Cipro hoặc Erythromycin 3 ngày; Shigella/E. coli/Salmonella 5 ngày (thương hàn 10–14 ngày).',
    },
    {
      id: 'abx-c26',
      type: 'mcq',
      category: 'BYT 708 · Đường mật & Áp xe gan vi khuẩn',
      prompt:
        'So sánh thời gian điều trị và nguyên tắc can thiệp giữa Nhiễm khuẩn đường mật (Độ II–III) và Áp xe gan do vi khuẩn theo QĐ 708/QĐ-BYT:',
      options: [
        'NK đường mật độ II–III: 7–14 ngày kết hợp dẫn lưu đường mật (ERCP/PTBD) khi tắc mật; Áp xe gan vi khuẩn: 2–4 tuần (IV tối thiểu 2 tuần rồi chuyển PO) và chọc hút/dẫn lưu nếu ổ > 5 cm hoặc dọa vỡ',
        'Cả hai đều chỉ cần kháng sinh uống 3 ngày, không cần dẫn lưu',
        'Áp xe gan vi khuẩn chỉ dùng kháng sinh tĩnh mạch 3 ngày rồi ngừng',
        'NK đường mật độ II–III chống chỉ định phối hợp Metronidazole khi nghi kỵ khí',
      ],
      correctOption:
        'NK đường mật độ II–III: 7–14 ngày kết hợp dẫn lưu đường mật (ERCP/PTBD) khi tắc mật; Áp xe gan vi khuẩn: 2–4 tuần (IV tối thiểu 2 tuần rồi chuyển PO) và chọc hút/dẫn lưu nếu ổ > 5 cm hoặc dọa vỡ',
      explanation:
        'NK đường mật độ I: 5–7 ngày; độ II–III: 7–14 ngày + ERCP/PTBD nếu tắc mật (giảm liều Cefoperazone nếu tắc mật nặng/suy gan). Áp xe gan vi khuẩn: phác đồ tương tự đường mật độ II–III (+ Metronidazole nếu nghi kỵ khí), kéo dài 2–4 tuần (IV ≥ 2 tuần) + chọc hút/dẫn lưu khi ổ > 5 cm hoặc dọa vỡ.',
    },
    {
      id: 'abx-c27',
      type: 'mcq',
      category: 'BYT 708 · Viêm phúc mạc tiên phát (SBP)',
      prompt:
        'Trong điều trị Viêm phúc mạc tiên phát (SBP) ở bệnh nhân xơ gan cổ trướng theo QĐ 708/QĐ-BYT, ngoài kháng sinh (Ceftriaxone/Cefotaxime/FQ trong 5–14 ngày), phác đồ truyền Albumin và dự phòng khi xuất huyết tiêu hóa là:',
      options: [
        'Truyền Albumin 1,5 g/kg trong 6 giờ đầu + 1 g/kg vào ngày thứ 3; dự phòng XHTH xơ gan bằng Ceftriaxone 1 g/ngày hoặc Ciprofloxacin 400 mg × 2 × 7 ngày',
        'Không truyền Albumin vì làm nặng cổ trướng; dự phòng bằng Vancomycin 14 ngày',
        'Truyền Albumin 0,2 g/kg ngày 1 duy nhất; không cần dự phòng KS khi XHTH xơ gan',
        'Bắt buộc mổ mở bụng cấp cứu cho mọi ca SBP',
      ],
      correctOption:
        'Truyền Albumin 1,5 g/kg trong 6 giờ đầu + 1 g/kg vào ngày thứ 3; dự phòng XHTH xơ gan bằng Ceftriaxone 1 g/ngày hoặc Ciprofloxacin 400 mg × 2 × 7 ngày',
      explanation:
        'SBP (BYT 708): kháng sinh Ceftriaxone/Cefotaxime/Levo/Moxi (kháng thuốc: Carbapenem/Cipro) 5–14 ngày + Albumin 1,5 g/kg trong 6h đầu & 1 g/kg ngày 3; dự phòng XHTH xơ gan bằng Ceftriaxone 1 g/ngày hoặc Cipro 400 mg × 2 × 7 ngày. (Viêm phúc mạc thứ phát: Pip-tazo hoặc Carbapenem + Metronidazole + phẫu thuật).',
    },
    {
      id: 'abx-c28',
      type: 'mcq',
      category: 'BYT 708 · Viêm màng não mủ (> 50 tuổi / SGMD)',
      prompt:
        'Ở bệnh nhân Viêm màng não mủ > 50 tuổi hoặc suy giảm miễn dịch/ung thư, kháng sinh nào ngoài danh mục 24 KS bắt buộc bổ sung để phủ Listeria monocytogenes, và phác đồ Dexamethasone theo BYT là:',
      options: [
        'Bổ sung Ampicillin (2 g mỗi 4 giờ IV); Dexamethasone 0,6 mg/kg/ngày × 4 ngày tiêm trước hoặc cùng kháng sinh 15 phút (và không trì hoãn KS khi chờ CT sọ não)',
        'Bổ sung Erythromycin uống; không bao giờ dùng Dexamethasone trong VMN mủ',
        'Bổ sung Cefazolin 1 g/8h; chờ chụp CT sọ não xong mới truyền kháng sinh',
        'Chỉ cần Ceftriaxone 1 g/ngày là đủ phủ Listeria monocytogenes',
      ],
      correctOption:
        'Bổ sung Ampicillin (2 g mỗi 4 giờ IV); Dexamethasone 0,6 mg/kg/ngày × 4 ngày tiêm trước hoặc cùng kháng sinh 15 phút (và không trì hoãn KS khi chờ CT sọ não)',
      explanation:
        'Viêm màng não mủ > 50 tuổi / SGMD: Ceftriaxone 4 g/ngày (hoặc Cefotaxime 8–12 g/ngày) ± Vancomycin (trough 15–20 µg/mL) + Ampicillin 2 g/4h IV (phủ Listeria). Dùng Dexamethasone 0,6 mg/kg/ngày × 4 ngày trước/cùng KS 15 phút; không trì hoãn KS chờ CT sọ não.',
    },
    {
      id: 'abx-c29',
      type: 'mcq',
      category: 'BYT 708 · VMN sau mổ sọ não & Viêm xương tủy',
      prompt:
        'Phác đồ kinh nghiệm cho Viêm màng não mủ sau phẫu thuật sọ não / dò dịch não tủy và thời gian điều trị tối thiểu Viêm xương tủy nhiễm khuẩn nghi MRSA lần lượt là:',
      options: [
        'VMN sau mổ sọ não: Vancomycin + (Cefepime 6 g/ngày hoặc Meropenem 6 g/ngày chia 8h); Viêm xương tủy nghi MRSA: Vancomycin 1 g/12h IV kéo dài ≥ 6 tuần',
        'VMN sau mổ sọ não: Amoxicillin đơn trị 7 ngày; Viêm xương tủy nghi MRSA: Cefazolin 10 ngày',
        'VMN sau mổ sọ não: Imipenem liều cao 6 g/ngày; Viêm xương tủy nghi MRSA: 7 ngày',
        'Cả hai đều chỉ cần Ciprofloxacin uống 14 ngày',
      ],
      correctOption:
        'VMN sau mổ sọ não: Vancomycin + (Cefepime 6 g/ngày hoặc Meropenem 6 g/ngày chia 8h); Viêm xương tủy nghi MRSA: Vancomycin 1 g/12h IV kéo dài ≥ 6 tuần',
      explanation:
        'VMN sau chấn thương/phẫu thuật sọ não/dò DNT: Vancomycin (30–45 mg/kg/ngày) + Cefepime 6 g/ngày hoặc Meropenem 6 g/ngày chia 8h (tránh Imipenem vì hạ ngưỡng co giật). Viêm xương tủy nghi MRSA: Vancomycin 1 g/12h IV ≥ 6 tuần (Gram âm 3–4 tuần; P. aeruginosa 6 tuần).',
    },
    {
      id: 'abx-c30',
      type: 'true_false',
      category: 'BYT 708 · Viêm bàng quang ở phụ nữ có thai',
      prompt:
        'Trong điều trị Viêm bàng quang cấp ở phụ nữ có thai theo QĐ 708/QĐ-BYT, Ciprofloxacin và Co-trimoxazole là hai lựa chọn hàng đầu an toàn nhất cho thai nhi.',
      correctAnswer: false,
      explanation:
        'SAI. Với Viêm bàng quang cấp ở phụ nữ có thai, BYT 708 khuyến cáo chọn Amoxicillin-clavulanate 5–7 ngày và TRÁNH Fluoroquinolon cũng như Co-trimoxazole (độc tính thai kỳ). Ngoài ra nữ không biến chứng cũng không ưu tiên FQ đầu tay.',
    },
    {
      id: 'abx-c31',
      type: 'fill_blank',
      category: 'Công thức Cockcroft–Gault',
      prompt:
        'Khi Creatinin huyết thanh (SCr) trả về theo đơn vị µmol/L, để quy đổi sang mg/dL trước khi tính CrCl theo Cockcroft–Gault cần chia giá trị µmol/L cho hệ số ______.',
      inputMode: 'numeric',
      expectedNumber: 88.4,
      tolerance: 0.1,
      displayAnswer: '88,4',
      unit: '',
      placeholder: 'VD: 88,4',
      explanation:
        'Quy đổi chuẩn trong app: SCr (mg/dL) = SCr (µmol/L) / 88,4. Sau đó tính CrCl = [(140 − Tuổi) × Cân nặng tính toán] / (72 × SCr_mg/dL) × (0,85 nếu Nữ).',
    },
    {
      id: 'abx-c32',
      type: 'fill_blank',
      category: 'Công thức Cockcroft–Gault',
      prompt:
        'Trong công thức Cockcroft–Gault tính độ thanh thải Creatinin (CrCl), kết quả tính cho bệnh nhân NỮ phải nhân thêm hệ số hiệu chỉnh giới tính là ______.',
      inputMode: 'numeric',
      expectedNumber: 0.85,
      tolerance: 0.01,
      displayAnswer: '0,85',
      unit: '',
      placeholder: 'VD: 0,85',
      explanation:
        'Do khối cơ trung bình ở nữ thấp hơn nam, công thức Cockcroft–Gault nhân thêm hệ số 0,85 cho giới tính Nữ (và dùng IBW nữ = 45,5 + 0,9 × (H_cm − 152,4)).',
    },
    {
      id: 'abx-c33',
      type: 'true_false',
      category: 'Tính liều theo cân nặng ở BN béo phì',
      prompt:
        'Ở bệnh nhân béo phì (ABW > 1,25 × IBW), liều Aminoglycosid (Amikacin, Gentamicin) được tính theo cân nặng hiệu chỉnh AdjBW, trong khi liều Vancomycin được tính theo cân nặng thực tế ABW (liều nạp tối đa 3 g, duy trì tối đa 2 g/liều kèm theo dõi TDM).',
      correctAnswer: true,
      explanation:
        'ĐÚNG. Theo mục 2.1 và thuật toán trong app: khi ABW > 1,25 × IBW, dùng AdjBW để tính CrCl và liều Amikacin/Gentamicin; riêng Vancomycin tính theo ABW (max nạp 3 g, duy trì 2 g/liều) và hiệu chỉnh theo TDM.',
    },
    {
      id: 'abx-c34',
      type: 'fill_blank',
      category: 'An toàn pha truyền · Vancomycin',
      prompt:
        'Khi truyền Vancomycin qua đường tĩnh mạch ngoại vi, nồng độ thuốc sau pha loãng không được vượt quá ______ mg/mL (tức pha mỗi 500 mg trong ít nhất 100 mL dịch).',
      inputMode: 'numeric',
      expectedNumber: 5,
      tolerance: 0,
      displayAnswer: '5',
      unit: 'mg/mL',
      placeholder: 'Nhập mg/mL...',
      explanation:
        'Phụ lục 4 BYT & bộ kiểm tra an toàn pha truyền: Vancomycin đường ngoại vi ≤ 5 mg/mL (mỗi 500 mg/100 mL), tốc độ ≤ 10 mg/phút (liều > 1 g truyền 90–120 phút). Còn Ciprofloxacin ≤ 2 mg/mL và Levofloxacin ≤ 5 mg/mL.',
    },
    {
      id: 'abx-c35',
      type: 'fill_blank',
      category: 'Phụ lục 4 · Thời gian truyền Levofloxacin',
      prompt:
        'Theo Phụ lục 4 BYT, để phòng tụt huyết áp khi truyền tĩnh mạch Levofloxacin liều 750 mg (nồng độ ≤ 5 mg/mL), thời gian truyền tối thiểu phải đạt ≥ ______ phút (so với ≥ 60 phút cho liều 500 mg).',
      inputMode: 'numeric',
      expectedNumber: 90,
      tolerance: 0,
      displayAnswer: '90',
      unit: 'phút',
      placeholder: 'Nhập số phút...',
      explanation:
        'Levofloxacin KHÔNG tiêm bắp, KHÔNG IV bolus; nồng độ ≤ 5 mg/mL, truyền tối thiểu ≥ 60 phút cho liều 500 mg và ≥ 90 phút cho liều 750 mg để tránh tụt huyết áp.',
    },
    {
      id: 'abx-c36',
      type: 'fill_blank',
      category: 'Phụ lục 4 · Pha loãng Fosfomycin IV',
      prompt:
        'Theo Phụ lục 4 BYT, Fosfomycin tiêm tĩnh mạch (không IV bolus) bắt buộc pha loãng trong thể tích tối thiểu ≥ ______ mL dung dịch tương hợp và truyền trong 30–60 phút.',
      inputMode: 'numeric',
      expectedNumber: 250,
      tolerance: 0,
      displayAnswer: '250',
      unit: 'mL',
      placeholder: 'Nhập mL...',
      explanation:
        'Fosfomycin IV cần pha loãng trong ≥ 250 mL (NaCl 0,9%, RL hoặc Glu 5%) truyền 30–60 phút do tính ưu trương và hàm lượng Na⁺ rất cao (~14,4 mEq/g).',
    },
    {
      id: 'abx-c37',
      type: 'mcq',
      category: 'Phụ lục 4 · Dung môi & Bảo quản đặc biệt',
      prompt:
        'Chọn phát biểu ĐÚNG về dung môi tương hợp và lưu ý bảo quản trong Phụ lục 4 BYT (24 kháng sinh):',
      options: [
        'Co-trimoxazole IV (pha mỗi 5 mL trong 125 mL, truyền 60–90 phút) và Piperacillin tương hợp chuẩn với Glucose 5%; Metronidazole chai truyền sẵn KHÔNG bảo quản lạnh để tránh kết tinh',
        'Co-trimoxazole IV pha được trong Ringer Lactat và để tủ mát 24 giờ',
        'Meropenem pha trong Glucose 5% ổn định 24 giờ ở nhiệt độ phòng',
        'Amoxicillin-clavulanate và Vancomycin dùng tốt đường tiêm bắp sâu',
      ],
      correctOption:
        'Co-trimoxazole IV (pha mỗi 5 mL trong 125 mL, truyền 60–90 phút) và Piperacillin tương hợp chuẩn với Glucose 5%; Metronidazole chai truyền sẵn KHÔNG bảo quản lạnh để tránh kết tinh',
      explanation:
        'Phụ lục 4: Co-trimoxazole IV & Piperacillin ưu tiên Glucose 5% (Co-trimoxazole dùng ngay sau pha tránh tủa); Meropenem dùng ngay nếu pha Glu 5% (ổn định 3h ở 25°C trong NaCl 0,9%); Metronidazole không bảo quản lạnh tránh kết tinh; Amox-clav và Vancomycin KHÔNG tiêm bắp.',
    },
    {
      id: 'abx-c38',
      type: 'true_false',
      category: 'Phụ lục 4 · Cấm IV bolus Aminoglycosid',
      prompt:
        'Amikacin và Gentamicin có thể tiêm tĩnh mạch chậm trực tiếp (IV bolus) trong 2–3 phút tương tự Ceftriaxone mà không gây biến chứng nguy hiểm.',
      correctAnswer: false,
      explanation:
        'SAI. Phần I & Phụ lục 4 BYT cảnh báo TRÁNH/CẤM tiêm IV bolus Amikacin và Gentamicin do nguy cơ chẹn thần kinh–cơ gây liệt cơ hô hấp; phải pha loãng trong 50–200 mL và truyền 30–60 phút (Gentamicin 30 phút – 2 giờ).',
    },
    {
      id: 'abx-c39',
      type: 'true_false',
      category: 'Tương kỵ pha truyền · Beta-lactam + Aminoglycosid',
      prompt:
        'Ở bệnh nhân sốc nhiễm khuẩn, có thể trộn chung Piperacillin-tazobactam (hoặc Meropenem) vào cùng một chai dịch truyền với Amikacin để truyền song song nhằm tiết kiệm đường truyền.',
      correctAnswer: false,
      explanation:
        'SAI. Beta-lactam làm bất hoạt hóa học Aminoglycosid khi trộn chung chai/dung dịch; bắt buộc truyền riêng đường truyền hoặc tráng dây kỹ bằng NaCl 0,9% giữa hai thuốc.',
    },
    {
      id: 'abx-c40',
      type: 'mcq',
      category: 'Hiệu chỉnh thận · Thuốc không cần chỉnh liều',
      prompt:
        'Ba kháng sinh tiêm tĩnh mạch nào trong danh mục 24 thuốc của app KHÔNG cần chỉnh liều theo độ thanh thải Creatinin (kể cả khi CrCl 10–29 mL/phút)?',
      options: [
        'Ceftriaxone, Cefoperazone và Moxifloxacin',
        'Cefepime, Meropenem và Levofloxacin',
        'Vancomycin, Amikacin và Imipenem-cilastatin',
        'Piperacillin-tazobactam, Cefazolin và Fosfomycin',
      ],
      correctOption: 'Ceftriaxone, Cefoperazone và Moxifloxacin',
      explanation:
        'Ceftriaxone, Cefoperazone và Moxifloxacin đều thải trừ ngoài thận đáng kể nên không cần chỉnh liều theo CrCl đơn độc (lưu ý nếu suy gan + suy thận nặng phối hợp thì Ceftriaxone tối đa 2 g/ngày và Cefoperazone tối đa 1–2 g/ngày).',
    },
    {
      id: 'abx-c41',
      type: 'mcq',
      category: 'Cảnh báo Đỏ · Suy thận CrCl < 15 mL/phút',
      prompt:
        'Hai kháng sinh nào trong app kích hoạt CẢNH BÁO ĐỎ / TRÁNH DÙNG khi bệnh nhân có CrCl < 15 mL/phút không lọc máu chu kỳ?',
      options: [
        'Imipenem-cilastatin (tích lũy cilastatin gây co giật nặng — chuyển Meropenem) và Co-trimoxazole (nguy cơ tăng K⁺ máu nặng & tích lũy độc tính)',
        'Ceftriaxone và Moxifloxacin',
        'Metronidazole và Erythromycin',
        'Cefoperazone và Ampicillin-sulbactam',
      ],
      correctOption:
        'Imipenem-cilastatin (tích lũy cilastatin gây co giật nặng — chuyển Meropenem) và Co-trimoxazole (nguy cơ tăng K⁺ máu nặng & tích lũy độc tính)',
      explanation:
        'Khi CrCl < 15 mL/phút không HD: khóa/tránh Imipenem-cilastatin (nguy cơ co giật cao, chuyển Meropenem 500 mg/24h) và tránh Co-trimoxazole (nguy cơ tăng K⁺ máu nặng & độc tính tích lũy; nếu suy gan Child-Pugh C cũng tránh Co-trimoxazole).',
    },
    {
      id: 'abx-c42',
      type: 'mcq',
      category: 'Theo dõi nồng độ đáy (TDM)',
      prompt:
        'Ngưỡng nồng độ đáy (trough) khuyến cáo khi theo dõi TDM cho Amikacin, Gentamicin và Vancomycin (nhiễm khuẩn nặng / viêm màng não) lần lượt là:',
      options: [
        'Amikacin đáy < 5 µg/mL; Gentamicin đáy < 1 µg/mL; Vancomycin đáy 15–20 µg/mL (độc thận tăng khi > 20 µg/mL)',
        'Amikacin đáy 20–30 µg/mL; Gentamicin đáy 10–15 µg/mL; Vancomycin đáy < 2 µg/mL',
        'Cả ba thuốc đều giữ nồng độ đáy > 25 µg/mL',
        'Không cần đo TDM cho Vancomycin và Aminoglycosid ở bệnh nhân suy thận',
      ],
      correctOption:
        'Amikacin đáy < 5 µg/mL; Gentamicin đáy < 1 µg/mL; Vancomycin đáy 15–20 µg/mL (độc thận tăng khi > 20 µg/mL)',
      explanation:
        'Mục tiêu TDM trong app: Amikacin đáy < 5 µg/mL; Gentamicin đáy < 1 µg/mL; Vancomycin đáy 10–15 µg/mL (nhiễm khuẩn thường) hoặc 15–20 µg/mL (nhiễm khuẩn nặng/viêm màng não; độc thận tăng rõ khi trough > 20 µg/mL).',
    },
    {
      id: 'abx-c43',
      type: 'mcq',
      category: 'BYT 708 · Viêm mô bào & Viêm thận bể thận cấp',
      prompt:
        'Theo QĐ 708/QĐ-BYT, phác đồ và thời gian điều trị chuẩn cho Viêm mô bào và Viêm thận bể thận cấp nặng (nội trú IV) lần lượt là:',
      options: [
        'Viêm mô bào: Amox-clav hoặc Ceftriaxone (nghi MSSA nặng cân nhắc Cefazolin) ≥ 10 ngày; Viêm thận bể thận cấp nặng: Ceph TH3 / Beta-lactam-BLI / Carbapenem / FQ (± AG) IV 10–14 ngày rồi chuyển PO tổng 14–21 ngày',
        'Viêm mô bào: chỉ dùng 3 ngày Co-trimoxazole; Viêm thận bể thận nặng: dùng 3 ngày uống là đủ',
        'Viêm mô bào: Metronidazole đơn trị 5 ngày; Viêm thận bể thận nặng: Vancomycin đơn trị 7 ngày',
        'Cả hai bệnh đều chống chỉ định Ceftriaxone đường tĩnh mạch',
      ],
      correctOption:
        'Viêm mô bào: Amox-clav hoặc Ceftriaxone (nghi MSSA nặng cân nhắc Cefazolin) ≥ 10 ngày; Viêm thận bể thận cấp nặng: Ceph TH3 / Beta-lactam-BLI / Carbapenem / FQ (± AG) IV 10–14 ngày rồi chuyển PO tổng 14–21 ngày',
      explanation:
        'BYT 708: Viêm mô bào điều trị ≥ 10 ngày (phối hợp chống đông nếu kèm huyết khối TM nông/sâu); Viêm thận bể thận cấp nhẹ uống 7–14 ngày, thể nặng IV 10–14 ngày rồi chuyển PO sau hết sốt để đạt tổng 14–21 ngày.',
    },
    {
      id: 'abx-c44',
      type: 'true_false',
      category: 'Tương tác AKI · Vancomycin + Pip-tazo',
      prompt:
        'Phối hợp đồng thời Vancomycin và Piperacillin-tazobactam làm tăng rõ rệt nguy cơ tổn thương thận cấp (AKI), cần theo dõi Creatinin huyết thanh hằng ngày và TDM Vancomycin (hoặc cân nhắc dùng Cefepime/Meropenem thay thế nếu phù hợp).',
      correctAnswer: true,
      explanation:
        'ĐÚNG. Cảnh báo vàng tự động trong app: Vancomycin + Piperacillin-tazobactam có hiệp đồng gây AKI rõ rệt; phải theo dõi SCr mỗi ngày + TDM Vancomycin hoặc cân nhắc chuyển sang Cefepime/Meropenem nếu phù hợp phổ.',
    },
    {
      id: 'abx-c45',
      type: 'mcq',
      category: 'Phản ứng Disulfiram & Tăng INR với Warfarin',
      prompt:
        'Hai kháng sinh nào có thể gây phản ứng kiểu Disulfiram (đỏ bừng, nôn, tụt huyết áp) khi bệnh nhân dùng rượu/ethanol VÀ làm tăng mạnh INR (kiểm tra INR sau 48–72 giờ)?',
      options: [
        'Metronidazole (ức chế CYP2C9) và Cefoperazone (vòng MTT gây giảm Prothrombin)',
        'Amoxicillin và Cefazolin',
        'Amikacin và Gentamicin',
        'Vancomycin và Meropenem',
      ],
      correctOption:
        'Metronidazole (ức chế CYP2C9) và Cefoperazone (vòng MTT gây giảm Prothrombin)',
      explanation:
        'Cả Metronidazole và Cefoperazone đều gây phản ứng kiểu Disulfiram với rượu và làm tăng mạnh INR khi phối hợp Warfarin (Cefoperazone & Cefoxitin chứa vòng MTT gây giảm Prothrombin; bổ sung Vitamin K nếu cần).',
    },
    {
      id: 'abx-c46',
      type: 'true_false',
      category: 'ADR đặc trưng · Co-trimoxazole',
      prompt:
        'Co-trimoxazole (TMP/SMX) có thể gây tăng Kali máu (do Trimethoprim ức chế kênh ENaC tương tự Amilorid, nặng hơn khi dùng cùng ACEi/ARB/Spironolacton) và làm tăng nhẹ Creatinin máu giả tạo do ức chế bài tiết ở ống thận.',
      correctAnswer: true,
      explanation:
        'ĐÚNG. Ngoài nguy cơ phát ban nặng SJS–TEN, suy tủy và tan máu ở người thiếu G6PD, Co-trimoxazole gây tăng K⁺ máu rõ rệt và tăng nhẹ SCr giả tạo do ức chế bài tiết Creatinin qua ống thận.',
    },
    {
      id: 'abx-c47',
      type: 'mcq',
      category: 'Tương tác CYP3A4 & Hóa trị ung thư',
      prompt:
        'Erythromycin ức chế mạnh enzym gan nào gây nguy cơ tiêu cơ vân với Statin / ngộ độc tử vong với Colchicin, và Metronidazole làm tăng độc tính của hai thuốc hóa trị ung thư nào?',
      options: [
        'Erythromycin ức chế mạnh CYP3A4; Metronidazole làm tăng độc tính của 5-FU và Busulfan (dùng > 4 tuần còn gây bệnh thần kinh ngoại biên)',
        'Erythromycin cảm ứng CYP2C9; Metronidazole làm giảm hiệu quả Cisplatin',
        'Erythromycin không có tương tác thuốc; Metronidazole chỉ tương tác với Methotrexate',
        'Erythromycin ức chế CYP1A2; Metronidazole tương tác đặc hiệu với Valproate',
      ],
      correctOption:
        'Erythromycin ức chế mạnh CYP3A4; Metronidazole làm tăng độc tính của 5-FU và Busulfan (dùng > 4 tuần còn gây bệnh thần kinh ngoại biên)',
      explanation:
        'Erythromycin ức chế mạnh CYP3A4 (tăng Warfarin, Simvastatin/Atorvastatin, Digoxin, Carbamazepin, Cyclosporin/Tacrolimus, Colchicin) và kéo dài QTc; Metronidazole tăng độc tính 5-FU/Busulfan và Lithium, gây bệnh thần kinh ngoại biên nếu dùng > 4 tuần. (Ciprofloxacin ức chế CYP1A2).',
    },
    {
      id: 'abx-c48',
      type: 'fill_blank',
      category: 'Tải lượng Natri · Fosfomycin IV',
      prompt:
        'Mỗi 1 g Fosfomycin tiêm tĩnh mạch chứa khoảng ______ mEq Natri (cần tính tổng tải lượng Na⁺/ngày và theo dõi hạ Kali máu, nhất là khi dùng kèm lợi tiểu hoặc Corticoid).',
      inputMode: 'numeric',
      expectedNumber: 14.4,
      tolerance: 0.2,
      displayAnswer: '14,4',
      unit: 'mEq Na⁺/g',
      placeholder: 'VD: 14,4',
      explanation:
        'Mỗi 1 g Fosfomycin IV chứa ~14,4 mEq Na⁺ (liều 12 g/ngày ≈ 172,8 mEq Na⁺; 16 g/ngày = 230,4 mEq Na⁺), dễ gây quá tải dịch ở BN suy tim mất bù và làm nặng hạ K⁺ máu.',
    },
    {
      id: 'abx-c49',
      type: 'true_false',
      category: 'Chuyển đổi IV → PO (Switch therapy)',
      prompt:
        'Khi bệnh nhân Viêm màng não mủ hoặc Viêm nội tâm mạc hết sốt được 48 giờ và ăn uống bình thường, cần chuyển sớm ngay từ kháng sinh đường tĩnh mạch sang đường uống (IV → PO switch therapy).',
      correctAnswer: false,
      explanation:
        'SAI. Một trong 4 điều kiện bắt buộc để chuyển IV → PO là bệnh lý KHÔNG thuộc nhóm cần duy trì IV kéo dài (viêm màng não mủ, viêm nội tâm mạc, áp xe sâu chưa dẫn lưu, sốc nhiễm khuẩn chưa ổn định).',
    },
    {
      id: 'abx-c50',
      type: 'mcq',
      category: 'Chiến lược chuyển IV → PO (48–72 giờ)',
      prompt:
        'Nhóm 5 kháng sinh có sinh khả dụng đường uống cao tương đương đường tĩnh mạch được ưu tiên hàng đầu khi bệnh nhân đủ tiêu chuẩn chuyển IV → PO sau 48–72 giờ gồm:',
      options: [
        'Levofloxacin, Moxifloxacin, Ciprofloxacin, Metronidazole và Co-trimoxazole',
        'Vancomycin, Amikacin, Gentamicin, Meropenem và Cefepime',
        'Ceftriaxone, Cefotaxime, Imipenem, Piperacillin-tazobactam và Cefazolin',
        'Fosfomycin, Cefoperazone, Cefoxitin, Amikacin và Vancomycin',
      ],
      correctOption:
        'Levofloxacin, Moxifloxacin, Ciprofloxacin, Metronidazole và Co-trimoxazole',
      explanation:
        'Khi đạt tiêu chuẩn chuyển IV → PO (hết sốt ≥ 24–48h, huyết động ổn, tiêu hóa hấp thu tốt, không phải ổ sâu bắt buộc IV), ưu tiên 5 thuốc sinh khả dụng PO cao tương đương IV: Levofloxacin, Moxifloxacin, Ciprofloxacin, Metronidazole, Co-trimoxazole (và ngừng Vancomycin nếu cấy âm tính MRSA sau 48–72h).',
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
