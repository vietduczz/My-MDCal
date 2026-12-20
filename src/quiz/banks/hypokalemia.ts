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
