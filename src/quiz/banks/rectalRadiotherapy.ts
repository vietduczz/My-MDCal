import {
  calculateBedEqd2,
  calculateBsaMosteller,
  roundCapecitabine500Only,
} from '../../modules/rectal-radiotherapy/calculations';
import { formatViNumber } from '../../utils/format';
import { pickRandom } from '../engine';
import type { TopicQuizBank } from '../types';

export const RECTAL_RADIOTHERAPY_QUIZ_BANK: TopicQuizBank = {
  topicId: 'rectal-radiotherapy',
  curated: [
    {
      id: 'rectrt-c1',
      type: 'mcq',
      category: 'Quy tắc cốt lõi TNT',
      prompt:
        'Ở bệnh nhân ung thư trực tràng điều trị TNT nhánh PRODIGE 23 (hóa trị dẫn đầu 6 chu kỳ mFOLFIRINOX → LCRT CAP50), việc khoanh định thể tích bia GTV/CTV phải dựa trên hình ảnh nào?',
      options: [
        'BẮT BUỘC dựa trên thể tích khối u & hạch trên MRI TRƯỚC HÓA TRỊ (kể cả khi đã đáp ứng hoàn toàn trên MRI sau hóa trị)',
        'Chỉ vẽ phần khối u còn sót lại trên MRI sau hóa trị dẫn đầu',
        'Không cần vẽ vùng hạch mạc treo nếu hạch đã nhỏ lại',
        'Bỏ qua vùng u nguyên phát nếu đáp ứng hoàn toàn trên nội soi',
      ],
      correctOption:
        'BẮT BUỘC dựa trên thể tích khối u & hạch trên MRI TRƯỚC HÓA TRỊ (kể cả khi đã đáp ứng hoàn toàn trên MRI sau hóa trị)',
      explanation:
        'Quy tắc cốt lõi TNT (SFRO 2025): luôn vẽ GTV/CTV và vùng boost dựa trên thể tích tổn thương ban đầu TRƯỚC hóa trị dẫn đầu để tránh bỏ sót ổ tế bào ung thư vi thể.',
    },
    {
      id: 'rectrt-c2',
      type: 'fill_blank',
      category: 'Chuẩn bị CT mô phỏng (ESTRO 2026)',
      prompt:
        'Theo đồng thuận mạnh ESTRO 2026, trên phim CT mô phỏng, đường kính trực tràng KHÔNG được vượt quá ______ cm (nếu lớn hơn do hơi/phân phải cho BN đi đại tiện/xì hơi rồi chụp lại).',
      inputMode: 'numeric',
      expectedNumber: 4,
      tolerance: 0,
      displayAnswer: '4',
      unit: 'cm',
      placeholder: 'Nhập cm...',
      explanation:
        'Trực tràng rỗng trên CT mô phỏng có đường kính tối đa ≤ 4 cm và KHÔNG bơm gel trực tràng (tránh làm biến dạng và đẩy u lên cao).',
    },
    {
      id: 'rectrt-c3',
      type: 'mcq',
      category: 'Chuẩn bị Bàng quang (ESTRO 2026)',
      prompt:
        'Quy trình chuẩn bị bàng quang bắt buộc trước khi chụp CT mô phỏng và trước mỗi buổi xạ trị trực tràng theo ESTRO 2026 là:',
      options: [
        'Đi tiểu hết, sau đó uống 300–500 mL nước trước 30–45 phút để bàng quang đầy thoải mái đẩy ruột non ra khỏi khung chậu',
        'Nhịn uống nước hoàn toàn trong 12 giờ để bàng quang rỗng tuyệt đối',
        'Uống 2.000 mL nước ngay trước khi lên bàn máy 5 phút',
        'Đặt sonde tiểu lưu suốt 5 tuần xạ trị cho mọi bệnh nhân',
      ],
      correctOption:
        'Đi tiểu hết, sau đó uống 300–500 mL nước trước 30–45 phút để bàng quang đầy thoải mái đẩy ruột non ra khỏi khung chậu',
      explanation:
        'Bàng quang đầy thoải mái (uống 300–500 mL trước 30–45 phút, duy trì ổn định mỗi ngày) giúp đẩy quai ruột non ra khỏi trường chiếu vùng chậu và giảm độc tính ruột.',
    },
    {
      id: 'rectrt-c4',
      type: 'mcq',
      category: 'Hóa trị đồng thời & Thận',
      prompt:
        'Ngưỡng chức năng thận CrCl nào yêu cầu GIẢM 25% liều khởi đầu và ngưỡng nào CHỐNG CHỈ ĐỊNH TUYỆT ĐỐI Capecitabine đồng thời với xạ trị?',
      options: [
        'CrCl 30–50 mL/phút: giảm 25% liều; CrCl < 30 mL/phút: CHỐNG CHỈ ĐỊNH (chuyển sang 5-FU truyền TM liên tục)',
        'CrCl < 60 mL/phút: chống chỉ định tuyệt đối',
        'Không cần chỉnh liều Capecitabine theo chức năng thận',
        'CrCl < 15 mL/phút mới cần giảm 10% liều',
      ],
      correctOption:
        'CrCl 30–50 mL/phút: giảm 25% liều; CrCl < 30 mL/phút: CHỐNG CHỈ ĐỊNH (chuyển sang 5-FU truyền TM liên tục)',
      explanation:
        'Capecitabine thải trừ qua thận: CrCl 30–50 mL/phút phải giảm 25% liều khởi đầu (còn 75%); CrCl < 30 mL/phút bị CHỐNG CHỈ ĐỊNH và phải chuyển 5-FU truyền TM liên tục 225–250 mg/m²/ngày (5 ngày/tuần).',
    },
    {
      id: 'rectrt-c5',
      type: 'mcq',
      category: 'Phác đồ TNT · SFRO 2025',
      prompt:
        'So sánh giữa nhánh TNT PRODIGE 23 (mFOLFIRINOX → CAP50) và nhánh RAPIDO (SCRT 25 Gy/5 fx → CAPOX/FOLFOX4), lưu ý quan trọng từ dữ liệu theo dõi 5 năm của RAPIDO là gì?',
      options: [
        'Tỷ lệ tái phát tại chỗ 5 năm ở nhánh RAPIDO cao hơn nhóm LCRT chuẩn (10,2% vs 6,1%, p = 0,027), do đó SFRO 2025 ưu tiên nhánh PRODIGE 23',
        'RAPIDO hoàn toàn không có tái phát tại chỗ',
        'PRODIGE 23 không cải thiện sống còn toàn bộ 5 năm',
        'RAPIDO dùng hóa trị đồng thời với SCRT 5×5 Gy',
      ],
      correctOption:
        'Tỷ lệ tái phát tại chỗ 5 năm ở nhánh RAPIDO cao hơn nhóm LCRT chuẩn (10,2% vs 6,1%, p = 0,027), do đó SFRO 2025 ưu tiên nhánh PRODIGE 23',
      explanation:
        'PRODIGE 23 tăng pCR (~28% vs 12%) và cải thiện OS 5 năm (86,9% vs 80%), được SFRO 2025 ưu tiên hơn RAPIDO vì RAPIDO 5 năm ghi nhận tái phát tại chỗ cao hơn (10,2% vs 6,1%).',
    },
    {
      id: 'rectrt-c6',
      type: 'mcq',
      category: 'Xạ ngắn ngày SCRT',
      prompt:
        'Theo NACRE-PRODIGE 42 và Stockholm III, phác đồ Xạ trị ngắn ngày đơn thuần SCRT (25 Gy / 5 fx, không hóa trị đồng thời) đặc biệt phù hợp cho đối tượng nào và mốc phẫu thuật TME tối ưu là khi nào?',
      options: [
        'Bệnh nhân cao tuổi (> 75 tuổi) u T3–T4 mổ được hoặc không thể hóa xạ đồng thời; mổ TME trì hoãn sau 6–8 tuần (giảm biến chứng và tăng pCR hơn mổ ngay)',
        'Bệnh nhân trẻ tuổi muốn bảo tồn trực tràng không mổ',
        'Bắt buộc mổ cấp cứu trong vòng 24 giờ sau mũi xạ thứ 5',
        'Luôn phối hợp Capecitabine 1.000 mg/m² × 2/ngày trong 5 ngày xạ',
      ],
      correctOption:
        'Bệnh nhân cao tuổi (> 75 tuổi) u T3–T4 mổ được hoặc không thể hóa xạ đồng thời; mổ TME trì hoãn sau 6–8 tuần (giảm biến chứng và tăng pCR hơn mổ ngay)',
      explanation:
        'SCRT 25 Gy/5 fx (5 Gy/fx trong 5 ngày làm việc liên tiếp, không hóa trị đồng thời) là lựa chọn tối ưu cho BN > 75 tuổi (NACRE-PRODIGE 42), mổ trì hoãn sau 6–8 tuần theo Stockholm III.',
    },
    {
      id: 'rectrt-c7',
      type: 'mcq',
      category: 'Vùng hạch mở rộng',
      prompt:
        'Trong xạ trị ung thư trực tràng, khi nào BẮT BUỘC phải vẽ mở rộng bao phủ Hạch bẹn 2 bên & Hố ngồi–trực tràng?',
      options: [
        'Khi khối u xâm lấn ống hậu môn / cơ thắt ngoài hoặc có di căn hạch bẹn',
        'Vẽ thường quy cho mọi bệnh nhân cT3N0 trực tràng giữa',
        'Chỉ vẽ khi u nằm ở trực tràng cao > 12 cm',
        'Chỉ vẽ khi bệnh nhân đã có di căn gan',
      ],
      correctOption:
        'Khi khối u xâm lấn ống hậu môn / cơ thắt ngoài hoặc có di căn hạch bẹn',
      explanation:
        'Quy tắc mở rộng hạch: Hạch bịt & chậu ngoài vẽ khi T4 xâm lấn cơ quan trước hoặc có hạch vùng này (chậu ngoài cũng vẽ khi xâm lấn cơ thắt ngoài/hạch bẹn); Hạch bẹn & hố ngồi–trực tràng chỉ vẽ khi xâm lấn ống hậu môn/cơ thắt ngoài hoặc di căn hạch bẹn.',
    },
    {
      id: 'rectrt-c8',
      type: 'true_false',
      category: 'Vẽ thể tích hậu phẫu APR',
      prompt:
        'Ở bệnh nhân xạ trị hậu phẫu sau phẫu thuật cắt cụt trực tràng đường bụng–tầng sinh môn (APR), bắt buộc phải dán dây chì cản quang dọc sẹo tầng sinh môn khi chụp CT mô phỏng và bao phủ toàn bộ giường mổ xuống tận sẹo tầng sinh môn vào CTV-SR.',
      correctAnswer: true,
      explanation:
        'ĐÚNG. Sau mổ cắt cụt APR, vùng sẹo tầng sinh môn có nguy cơ tái phát tại chỗ nên bắt buộc dán dây chì đánh dấu và đưa vào CTV-SR.',
    },
    {
      id: 'rectrt-c9',
      type: 'mcq',
      category: 'Biên PTV & IGRT',
      prompt:
        'Theo SFRO 2025 và Stanford, biên mở rộng từ CTV sang PTV là 10 mm (có thể 15 mm phía trước), nhưng có thể thu gọn xuống còn bao nhiêu khi triển khai IGRT 3D (CBCT) hằng ngày?',
      options: ['5–7 mm', '1–2 mm', '20–25 mm', '0 mm'],
      correctOption: '5–7 mm',
      explanation:
        'Khi chụp CBCT 3D hằng ngày (IGRT 3D) để kiểm soát khớp xương & mô mềm (áp dụng giao thức Đèn Giao Thông — Traffic Light Protocol), biên CTV → PTV có thể giảm từ 10 mm xuống 5–7 mm.',
    },
    {
      id: 'rectrt-c10',
      type: 'mcq',
      category: 'Ràng buộc liều OAR (LCRT)',
      prompt:
        'Ràng buộc liều ưu tiên tối ưu hóa cho Khoang ruột (Spc_Bowel) trong phác đồ LCRT dài ngày (45–54 Gy) theo SFRO 2025 là:',
      options: [
        'V15Gy < 830 mL và V45Gy < 150 mL (QUANTEC < 195 mL)',
        'V45Gy < 500 mL và không giới hạn V15Gy',
        'V25Gy < 5 cm³ (ngưỡng này dành cho SCRT 25 Gy/5 fx)',
        'Dmean < 50 Gy',
      ],
      correctOption: 'V15Gy < 830 mL và V45Gy < 150 mL (QUANTEC < 195 mL)',
      explanation:
        'SFRO 2025 cho Spc_Bowel (LCRT): V15Gy < 830 mL và V45Gy < 150 mL (QUANTEC < 195 mL); RTOG 0822 chặt hơn (V35 < 180 mL, V40 < 100 mL, V45 < 65 mL, Dmax < 50 Gy). Còn V25Gy < 5 cm³ là ràng buộc cho SCRT 25 Gy/5 fx.',
    },
    {
      id: 'rectrt-c11',
      type: 'mcq',
      category: 'Mục tiêu độ phủ PTV & SIB',
      prompt:
        'Theo ESTRO 2026 & ICRU 83, mục tiêu độ phủ cho CTV/GTV và giới hạn tràn liều của cấu trúc đánh giá SIB (PTVe minus [PTVp&n + 5 mm]) lần lượt là:',
      options: [
        'GTV/CTV: V95% ≥ 99%; Cấu trúc đánh giá SIB: V107% < 15%',
        'GTV/CTV: V95% ≥ 80%; Cấu trúc đánh giá SIB: V107% < 50%',
        'PTV: D95% ≥ 70%; D2% ≤ 130%',
        'Không cần đánh giá điểm lạnh trong GTV/CTV',
      ],
      correctOption: 'GTV/CTV: V95% ≥ 99%; Cấu trúc đánh giá SIB: V107% < 15%',
      explanation:
        'ESTRO 2026: GTV/CTV cần V95% ≥ 99% (tránh điểm lạnh); PTV cần D99% ≥ 90%, D95% ≥ 95% (ICRU 83: D98% ≥ 95%), D50% = 100% ± 2%, D2% ≤ 105%; cấu trúc đánh giá SIB giới hạn V107% < 15%.',
    },
    {
      id: 'rectrt-c12',
      type: 'mcq',
      category: 'Ràng buộc Bàng quang & Chỏm đùi',
      prompt:
        'Ràng buộc liều Bàng quang (Bladder) và Chỏm xương đùi (Femur_Head) trong LCRT theo SFRO 2025 lần lượt là:',
      options: [
        'Bàng quang: V40Gy ≤ 35% (D2% ≤ liều kê toa); Chỏm xương đùi: Dmean < 30 Gy, V50Gy < 2%',
        'Bàng quang: V40Gy ≤ 90%; Chỏm xương đùi: Dmean < 50 Gy',
        'Bàng quang: V18,5Gy < 15 cm³ (đây là của SCRT); Chỏm đùi không cần giới hạn',
        'Bàng quang: Dmax < 20 Gy; Chỏm đùi: V50Gy < 40%',
      ],
      correctOption:
        'Bàng quang: V40Gy ≤ 35% (D2% ≤ liều kê toa); Chỏm xương đùi: Dmean < 30 Gy, V50Gy < 2%',
      explanation:
        'SFRO 2025 (LCRT): Bladder V40Gy ≤ 35% (ESTRO 2026 chú trọng hạn chế V30–35Gy giảm viêm bàng quang cấp); Femur_Head Dmean < 30 Gy và V50Gy < 2%.',
    },
    {
      id: 'rectrt-c13',
      type: 'true_false',
      category: 'Thời điểm mổ TME (GRECCAR 6)',
      prompt:
        'Theo thử nghiệm GRECCAR 6, trì hoãn phẫu thuật TME đến 11 tuần sau kết thúc LCRT giúp tăng gấp đôi tỷ lệ đáp ứng hoàn toàn pCR và giảm biến chứng phẫu thuật so với mốc 6–8 tuần.',
      correctAnswer: false,
      explanation:
        'SAI. GRECCAR 6 chứng minh chờ 11 tuần KHÔNG làm tăng tỷ lệ pCR nhưng lại LÀM TĂNG biến chứng phẫu thuật (xơ dính tiểu khung) → mốc phẫu thuật TME chuẩn là 6–8 tuần sau kết thúc xạ trị.',
    },
    {
      id: 'rectrt-c14',
      type: 'mcq',
      category: 'Tỷ số α/β trong xạ trị trực tràng',
      prompt:
        'Ba tỷ số α/β được app tự động hiển thị song song cho khối u chuẩn, ước tính bảo thủ/tái xạ trị (AIRO) và cơ quan lành đáp ứng muộn (OAR) lần lượt là:',
      options: [
        '10 Gy · 5 Gy · 3 Gy',
        '1,5 Gy · 10 Gy · 20 Gy',
        '3 Gy · 8 Gy · 15 Gy',
        '10 Gy · 10 Gy · 10 Gy',
      ],
      correctOption: '10 Gy · 5 Gy · 3 Gy',
      explanation:
        'App luôn hiển thị song song 3 tỷ số: α/β = 10 Gy (u chuẩn & phản ứng cấp), α/β = 5 Gy (ước tính bảo thủ / tái xạ trị theo AIRO), và α/β = 3 Gy (OAR đáp ứng muộn: ruột non, bàng quang, trực tràng, đám rối thần kinh).',
    },
    {
      id: 'rectrt-c15',
      type: 'fill_blank',
      category: 'An toàn Fluoropyrimidine',
      prompt:
        'Trước khi dùng Capecitabine hoặc 5-FU đồng thời xạ trị, cần nhắc sàng lọc thiếu hụt men ______ (nếu cơ sở triển khai) và ngừng thuốc ngay khi có đau thắt ngực hoặc tiêu chảy Độ ≥ 2.',
      inputMode: 'text',
      acceptedTexts: ['DPD', 'dpd', 'DPYD', 'dpyd'],
      displayAnswer: 'DPD',
      placeholder: 'Nhập tên men (3 chữ cái)...',
      explanation:
        'Thiếu hụt men DPD (Dihydropyrimidine dehydrogenase) gây độc tính tủy xương, niêm mạc và tiêu chảy đe dọa tính mạng khi dùng 5-FU/Capecitabine.',
    },
    {
      id: 'rectrt-c16',
      type: 'mcq',
      category: 'Kỹ thuật & Tư thế (ESTRO 2026)',
      prompt:
        'Kỹ thuật xạ trị và tư thế bệnh nhân ưu tiên số 1 theo ESTRO 2026 & SFRO 2025 là:',
      options: [
        'IMRT / VMAT (năng lượng 6 MV, thuật toán loại B/C báo cáo Dose-to-Medium Dm), tư thế nằm ngửa (Supine)',
        'Xạ trị 2D hộp 4 trường chiếu, bắt buộc nằm sấp mọi bệnh nhân',
        'Năng lượng 18 MV là bắt buộc cho mọi bệnh nhân gầy',
        'Không cần ghép ảnh (fusion) với MRI tiểu khung',
      ],
      correctOption:
        'IMRT / VMAT (năng lượng 6 MV, thuật toán loại B/C báo cáo Dose-to-Medium Dm), tư thế nằm ngửa (Supine)',
      explanation:
        'IMRT/VMAT (6 MV, VMAT 2 cung < 15 phút) với tư thế nằm ngửa (Supine) tái lập chính xác nhất, thoải mái (kể cả BN hậu phẫu/có HMNT) và dễ ghép ảnh với MRI T2 không xóa mỡ.',
    },
  ],
  generators: [
    // Dynamic 1: BED / EQD2 calculation for standard regimens
    (rng, seedTag) => {
      const schemes = [
        { name: 'LCRT chuẩn (SIB)', n: 25, d: 2.0 },
        { name: 'LCRT chuẩn (CD)', n: 28, d: 1.8 },
        { name: 'LCRT tăng liều T4/R1', n: 27, d: 2.0 },
        { name: 'SCRT ngắn ngày', n: 5, d: 5.0 },
        { name: 'Xạ trị triệu chứng', n: 10, d: 3.0 },
      ];
      const sc = pickRandom(schemes, rng);
      const ab = pickRandom([10, 5, 3] as const, rng);
      const { totalDoseGy, bedGy, eqd2Gy } = calculateBedEqd2(sc.n, sc.d, ab);
      const askEqd2 = rng() < 0.6;
      const targetVal = Math.round((askEqd2 ? eqd2Gy : bedGy) * 10) / 10;
      const metricName = askEqd2 ? `EQD2 (α/β = ${ab} Gy)` : `BED (α/β = ${ab} Gy)`;

      return {
        id: `rectrt-dyn-bio-${sc.n}-${ab}-${askEqd2 ? 'e' : 'b'}-${seedTag}`,
        type: 'fill_blank',
        category: 'Tính sinh học phóng xạ (BED/EQD2)',
        isDynamic: true,
        prompt: `Phác đồ ${sc.name} gồm ${sc.n} phân liều × ${formatViNumber(sc.d, 1)} Gy/fx (tổng liều D = ${formatViNumber(totalDoseGy, 1)} Gy). Giá trị ${metricName} bằng bao nhiêu Gy? (Làm tròn 1 chữ số thập phân)`,
        inputMode: 'numeric',
        expectedNumber: targetVal,
        tolerance: 0.2,
        displayAnswer: formatViNumber(targetVal, 1),
        unit: 'Gy',
        placeholder: 'VD: 31,3',
        explanation: `BED = ${formatViNumber(totalDoseGy, 1)} × (1 + ${formatViNumber(sc.d, 1)}/${ab}) = ${formatViNumber(bedGy, 1)} Gy → EQD2 = ${formatViNumber(bedGy, 1)} / (1 + 2/${ab}) = ${formatViNumber(eqd2Gy, 1)} Gy.`,
      };
    },

    // Dynamic 2: Mosteller BSA calculation
    (rng, seedTag) => {
      const h = pickRandom([155, 160, 165, 168, 172], rng);
      const w = pickRandom([50, 56, 60, 64, 70], rng);
      const bsa = calculateBsaMosteller(h, w)!;
      const roundedBsa = Math.round(bsa * 100) / 100;

      return {
        id: `rectrt-dyn-bsa-${h}-${w}-${seedTag}`,
        type: 'fill_blank',
        category: 'Tính BSA (Mosteller)',
        isDynamic: true,
        prompt: `Bệnh nhân chuẩn bị hóa xạ trị đồng thời cao ${h} cm, nặng ${w} kg. Diện tích da cơ thể BSA theo công thức Mosteller = √(H × W / 3600) bằng bao nhiêu m²? (Làm tròn 2 chữ số thập phân)`,
        inputMode: 'numeric',
        expectedNumber: roundedBsa,
        tolerance: 0.03,
        displayAnswer: formatViNumber(roundedBsa, 2),
        unit: 'm²',
        placeholder: 'VD: 1,73',
        explanation: `BSA = √(${h} × ${w} / 3600) = √(${formatViNumber((h * w) / 3600, 3)}) ≈ ${formatViNumber(roundedBsa, 2)} m².`,
      };
    },

    // Dynamic 3: Capecitabine dose + renal adjustment + 500 mg tablet rounding
    (rng, seedTag) => {
      const bsa = pickRandom([1.55, 1.65, 1.73, 1.85], rng);
      const isReduced = rng() < 0.5;
      const baseDose = pickRandom([825, 800], rng);
      const factor = isReduced ? 0.75 : 1.0;
      const rawPerDose = bsa * baseDose * factor;
      const rounded = roundCapecitabine500Only(rawPerDose);

      return {
        id: `rectrt-dyn-cape-${seedTag}`,
        type: 'mcq',
        category: 'Tính liều & Quy đổi viên Capecitabine',
        isDynamic: true,
        prompt: `Bệnh nhân có BSA = ${formatViNumber(bsa, 2)} m², ${isReduced ? 'CrCl = 42 mL/phút (suy thận trung bình 30–50)' : 'CrCl = 75 mL/phút (bình thường)'}, dự kiến uống Capecitabine nền ${baseDose} mg/m² × 2 lần/ngày. Nếu làm tròn theo viên 500 mg, liều MỖI LẦN uống (sáng / tối) phù hợp nhất là:`,
        options: [
          `${rounded.tabs500} viên 500 mg (${rounded.totalMg.toLocaleString('vi-VN')} mg/lần)`,
          `${rounded.tabs500 + 1} viên 500 mg (${((rounded.tabs500 + 1) * 500).toLocaleString('vi-VN')} mg/lần)`,
          `${Math.max(1, rounded.tabs500 - 1 === 0 ? 4 : rounded.tabs500 - 1)} viên 500 mg (${(Math.max(1, rounded.tabs500 - 1 === 0 ? 4 : rounded.tabs500 - 1) * 500).toLocaleString('vi-VN')} mg/lần)`,
          'CHỐNG CHỈ ĐỊNH hoàn toàn — chuyển sang 5-FU',
        ],
        correctOption: `${rounded.tabs500} viên 500 mg (${rounded.totalMg.toLocaleString('vi-VN')} mg/lần)`,
        explanation: `${isReduced ? 'Do CrCl 30–50 mL/phút → giảm 25% liều (× 0,75). ' : 'CrCl > 50 → dùng 100% liều chuẩn. '}Liều mỗi lần = ${formatViNumber(bsa, 2)} × ${baseDose}${isReduced ? ' × 0,75' : ''} ≈ ${formatViNumber(rawPerDose, 0)} mg → làm tròn viên 500 mg thành ${rounded.tabs500} viên 500 mg (${rounded.totalMg.toLocaleString('vi-VN')} mg/lần × 2 lần/ngày, 5 ngày/tuần vào ngày có xạ).`,
      };
    },

    // Dynamic 4: 5-FU continuous infusion daily dose (SFRO 2025: 250 mg/m²/day)
    (rng, seedTag) => {
      const bsa = pickRandom([1.5, 1.6, 1.7, 1.8, 1.9], rng);
      const daily250 = Math.round(bsa * 250);
      return {
        id: `rectrt-dyn-5fu-${seedTag}`,
        type: 'fill_blank',
        category: 'Tính liều 5-FU truyền liên tục',
        isDynamic: true,
        prompt: `Bệnh nhân có BSA = ${formatViNumber(bsa, 1)} m² bị chống chỉ định Capecitabine (CrCl < 30 mL/phút), chuyển sang 5-FU truyền tĩnh mạch liên tục mức chuẩn SFRO 2025 là 250 mg/m²/ngày (5 ngày/tuần). Liều 5-FU mỗi ngày bằng bao nhiêu mg?`,
        inputMode: 'numeric',
        expectedNumber: daily250,
        tolerance: 5,
        displayAnswer: String(daily250),
        unit: 'mg/ngày',
        placeholder: 'Nhập số mg...',
        explanation: `Liều 5-FU mức SFRO 2025 = 250 × ${formatViNumber(bsa, 1)} = ${daily250} mg/ngày truyền TM liên tục 5 ngày/tuần trong 5 tuần xạ trị (dải liều 225–250 mg/m²/ngày tương ứng ${Math.round(bsa * 225)}–${daily250} mg/ngày).`,
      };
    },
  ],
};
