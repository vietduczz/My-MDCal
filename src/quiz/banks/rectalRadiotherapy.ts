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
    {
      id: 'rectrt-c17',
      type: 'mcq',
      category: 'Phân tầng vị trí u & Nguy cơ cao MRI',
      prompt:
        'Cách phân loại vị trí u trực tràng (khoảng cách từ rìa hậu môn) và bộ 5 yếu tố nguy cơ cao trên MRI chỉ định chiến lược TNT trong app gồm:',
      options: [
        'Thấp ≤ 5 cm · Giữa 5–10 cm · Cao > 10 cm; nguy cơ cao MRI: cT4, CRM < 1 mm, EMVI (+), cN2, hoặc hạch thành bên chậu',
        'Thấp ≤ 2 cm · Giữa 2–15 cm · Cao > 15 cm; chỉ có cT2N0 mới làm TNT',
        'Chỉ dựa vào tuổi bệnh nhân mà không cần đánh giá CRM hay EMVI trên MRI',
        'Thấp ≤ 8 cm · Cao > 8 cm; chỉ làm TNT khi đã có di căn gan đa ổ',
      ],
      correctOption:
        'Thấp ≤ 5 cm · Giữa 5–10 cm · Cao > 10 cm; nguy cơ cao MRI: cT4, CRM < 1 mm, EMVI (+), cN2, hoặc hạch thành bên chậu',
      explanation:
        'App phân loại vị trí u trực tràng: ≤ 5 cm (thấp), 5–10 cm (giữa), > 10 cm (cao). Các yếu tố nguy cơ cao trên MRI gồm cT4, CRM < 1 mm, EMVI (+), cN2 và hạch thành bên chậu → gợi ý chiến lược TNT (ưu tiên PRODIGE 23 theo SFRO 2025).',
    },
    {
      id: 'rectrt-c18',
      type: 'mcq',
      category: 'Phác đồ liều LCRT chuẩn & Boost',
      prompt:
        'Trong phác đồ Tân bổ trợ chuẩn LCRT, mức liều khuyến cáo cho SIB, tuần tự (CD), khối u cT4 và hạch to không mổ (VD: hạch bẹn) lần lượt là:',
      options: [
        'SIB: PTV-SR 45 Gy (1,8 Gy/fx) + PTV-HR 50 Gy (2,0 Gy/fx) / 25 fx; CD: 50,4 Gy / 28 fx; cT4 boost 54–55,8 Gy (hoặc 54 Gy/27 fx SIB); hạch to không mổ: 60 Gy / 30 fx',
        'SIB: 25 Gy / 5 fx cho mọi bệnh nhân; cT4 không bao giờ vượt 45 Gy',
        'CD: 30 Gy / 10 fx; hạch bẹn không mổ chỉ chiếu 20 Gy / 5 fx',
        'SIB: PTV-SR 60 Gy + PTV-HR 70 Gy / 35 fx cho mọi ca cT3N0',
      ],
      correctOption:
        'SIB: PTV-SR 45 Gy (1,8 Gy/fx) + PTV-HR 50 Gy (2,0 Gy/fx) / 25 fx; CD: 50,4 Gy / 28 fx; cT4 boost 54–55,8 Gy (hoặc 54 Gy/27 fx SIB); hạch to không mổ: 60 Gy / 30 fx',
      explanation:
        'LCRT chuẩn: SIB 45/50 Gy trong 25 fx hoặc CD 45 + 5,4 = 50,4 Gy trong 28 fx; cT4 xem xét boost PTV-HR 54–55,8 Gy (30–31 fx CD hoặc 54 Gy/27 fx SIB); hạch to không phẫu thuật (như hạch bẹn) có thể tăng liều đến 60 Gy/30 fx.',
    },
    {
      id: 'rectrt-c19',
      type: 'mcq',
      category: 'Chuỗi hóa trị TNT · PRODIGE 23 vs RAPIDO',
      prompt:
        'So sánh trình tự hóa trị kết hợp trong hai nhánh TNT kinh điển PRODIGE 23 và RAPIDO:',
      options: [
        'PRODIGE 23: dẫn đầu 6 chu kỳ mFOLFIRINOX → LCRT CAP50 (Capecitabine 800 mg/m² × 2) → TME → bổ trợ 3 tháng; RAPIDO: SCRT 25 Gy/5 fx → củng cố 6 chu kỳ CAPOX hoặc 9 chu kỳ FOLFOX4 → TME',
        'PRODIGE 23: SCRT 25 Gy/5 fx trước rồi hóa trị 3 chu kỳ CAPOX; RAPIDO: mFOLFIRINOX đồng thời 5 ngày xạ',
        'Cả hai nhánh đều không dùng hóa trị toàn thân trước phẫu thuật TME',
        'PRODIGE 23 dùng 12 chu kỳ FOLFOX4 sau mổ mà không xạ trị',
      ],
      correctOption:
        'PRODIGE 23: dẫn đầu 6 chu kỳ mFOLFIRINOX → LCRT CAP50 (Capecitabine 800 mg/m² × 2) → TME → bổ trợ 3 tháng; RAPIDO: SCRT 25 Gy/5 fx → củng cố 6 chu kỳ CAPOX hoặc 9 chu kỳ FOLFOX4 → TME',
      explanation:
        'PRODIGE 23 (ưu tiên SFRO 2025): 6 chu kỳ mFOLFIRINOX dẫn đầu → LCRT CAP50 (50 Gy/25 fx + Capecitabine 800 mg/m² × 2) → TME (6–8 tuần) → bổ trợ 3 tháng. RAPIDO: SCRT 25 Gy/5 fx → 6 chu kỳ CAPOX hoặc 9 chu kỳ FOLFOX4 củng cố → TME (~18–24 tuần sau SCRT).',
    },
    {
      id: 'rectrt-c20',
      type: 'mcq',
      category: 'Xạ trị hậu phẫu (Adjuvant R0 vs R1/R2)',
      prompt:
        'Khi bệnh nhân có chỉ định xạ trị hậu phẫu (pT3–T4, pN+ hoặc R1/R2 chưa xạ tiền phẫu), mức liều PTV-HR khuyến cáo cho diện cắt âm tính (R0) và còn u vi thể/đại thể (R1/R2) lần lượt là:',
      options: [
        'R0: PTV-SR 45 Gy + PTV-HR 54–55,8 Gy (CD) hoặc 54 Gy/27 fx (SIB); R1/R2: PTV-HR 54–59,4 Gy (CD) hoặc 54–60 Gy (SIB/CD) — giảm boost nếu ruột non sát giường mổ',
        'R0: 25 Gy/5 fx; R1/R2: 30 Gy/10 fx không hóa trị đồng thời',
        'R0: 70 Gy/35 fx; R1/R2: 80 Gy/40 fx bất kể vị trí ruột non',
        'Không có sự khác biệt liều giữa R0 và R1/R2 và luôn chỉ chiếu 36 Gy',
      ],
      correctOption:
        'R0: PTV-SR 45 Gy + PTV-HR 54–55,8 Gy (CD) hoặc 54 Gy/27 fx (SIB); R1/R2: PTV-HR 54–59,4 Gy (CD) hoặc 54–60 Gy (SIB/CD) — giảm boost nếu ruột non sát giường mổ',
      explanation:
        'Xạ trị hậu phẫu (kèm Capecitabine hoặc 5-FU đồng thời): R0 chiếu PTV-SR 45 Gy + PTV-HR 54–55,8 Gy (CD) hoặc 54 Gy/27 fx (SIB); R1/R2 tăng PTV-HR lên 54–59,4 Gy (CD) hoặc 54–60 Gy (SIB/CD), nhưng phải giảm liều boost nếu quai ruột non nằm sát giường mổ.',
    },
    {
      id: 'rectrt-c21',
      type: 'mcq',
      category: 'Bảo tồn trực tràng · Chọn lọc & Watch & Wait',
      prompt:
        'Tiêu chuẩn chọn lọc bệnh nhân và lịch theo dõi Watch & Wait chuẩn trong chiến lược bảo tồn trực tràng (OPRA / GRECCAR 2 / GRECCAR 12) là:',
      options: [
        'cT2–T3 < 4 cm, N0–N1 (< 3 hạch < 8 mm) đáp ứng tốt (u tồn dư ≤ 2 cm) hoặc từ chối/không mổ được; theo dõi Watch & Wait bằng MRI + nội soi mỗi 3–4 tháng trong 2 năm đầu (hoặc cắt u qua đường hậu môn GRECCAR 2)',
        'Áp dụng cho mọi khối u cT4b xâm lấn bàng quang có N2',
        'Chỉ cần chụp X-quang phổi mỗi 12 tháng mà không cần MRI hay nội soi trực tràng',
        'Chỉ theo dõi 1 lần duy nhất sau 2 năm',
      ],
      correctOption:
        'cT2–T3 < 4 cm, N0–N1 (< 3 hạch < 8 mm) đáp ứng tốt (u tồn dư ≤ 2 cm) hoặc từ chối/không mổ được; theo dõi Watch & Wait bằng MRI + nội soi mỗi 3–4 tháng trong 2 năm đầu (hoặc cắt u qua đường hậu môn GRECCAR 2)',
      explanation:
        'Bảo tồn trực tràng đòi hỏi chọn lọc nghiêm ngặt (cT2–T3 < 4 cm, N0–N1 với < 3 hạch < 8 mm, đáp ứng tốt tồn dư ≤ 2 cm) và giám sát Watch & Wait chặt chẽ bằng MRI tiểu khung + nội soi mỗi 3–4 tháng trong 2 năm đầu (hoặc cắt u qua đường hậu môn theo GRECCAR 2).',
    },
    {
      id: 'rectrt-c22',
      type: 'mcq',
      category: 'Bảo tồn trực tràng · Tăng liều nội khoang',
      prompt:
        'Hai phương pháp tăng liều nội khoang sau xạ ngoài CAP50 để tối đa hóa tỷ lệ bảo tồn trực tràng (OPERA & áp sát HDR) có thông số chuẩn là:',
      options: [
        'Xạ tiếp xúc Papillon 50 kVp: 90–110 Gy / 3–4 fx (OPERA nâng tỷ lệ bảo tồn 3 năm lên 81% vs 59%); hoặc áp sát suất liều cao HDR Ir-192: 30 Gy / 3 fx hàng tuần',
        'Xạ tiếp xúc Papillon 15 MV: 20 Gy / 10 fx; hoặc HDR Ir-192: 5 Gy × 1 fx duy nhất',
        'Chỉ tăng liều bằng 2D hộp 4 trường chiếu thêm 40 Gy',
        'Xạ áp sát liều thấp 10 Gy trong 10 tuần liên tục',
      ],
      correctOption:
        'Xạ tiếp xúc Papillon 50 kVp: 90–110 Gy / 3–4 fx (OPERA nâng tỷ lệ bảo tồn 3 năm lên 81% vs 59%); hoặc áp sát suất liều cao HDR Ir-192: 30 Gy / 3 fx hàng tuần',
      explanation:
        'Thử nghiệm OPERA chứng minh tăng liều nội khoang bằng xạ tiếp xúc Papillon 50 kVp (90–110 Gy / 3–4 fx) nâng tỷ lệ bảo tồn trực tràng 3 năm lên 81% so với 59%; lựa chọn khác là áp sát HDR Ir-192 (30 Gy / 3 fx hàng tuần sau xạ ngoài).',
    },
    {
      id: 'rectrt-c23',
      type: 'mcq',
      category: 'Xạ trị triệu chứng (Palliative / RAPASH)',
      prompt:
        'Các phác đồ liều chuẩn trong Xạ trị triệu chứng ung thư trực tràng (chảy máu, đau chậu, mót rặn, bán tắc) và hiệu quả đáp ứng là:',
      options: [
        '25 Gy / 5 fx, 30 Gy / 10 fx, 20 Gy / 5 fx, hoặc 8–10 Gy × 1 fx cầm máu cấp (thường không hóa trị đồng thời); tỷ lệ cầm máu đạt 85–100% và giảm đau 75–95%',
        '50,4 Gy / 28 fx kết hợp 6 chu kỳ mFOLFIRINOX cho bệnh nhân suy kiệt nặng',
        'Chỉ có duy nhất phác đồ 45 Gy / 25 fx kèm 5-FU liên tục',
        'Xạ trị triệu chứng hầu như không có tác dụng cầm máu (< 20%)',
      ],
      correctOption:
        '25 Gy / 5 fx, 30 Gy / 10 fx, 20 Gy / 5 fx, hoặc 8–10 Gy × 1 fx cầm máu cấp (thường không hóa trị đồng thời); tỷ lệ cầm máu đạt 85–100% và giảm đau 75–95%',
      explanation:
        'Xạ trị triệu chứng (RAPASH / East Midlands): dùng 25 Gy/5 fx, 30 Gy/10 fx, 20 Gy/5 fx hoặc 8–10 Gy × 1 fx (có thể lặp lại nếu cần) cho bệnh di căn xa không triệt căn hoặc BN suy kiệt; thường không hóa trị đồng thời; cầm máu 85–100%, giảm đau 75–95%.',
    },
    {
      id: 'rectrt-c24',
      type: 'fill_blank',
      category: 'Phác đồ TNT · PRODIGE 23',
      prompt:
        'Trong phác đồ Tân bổ trợ toàn phần TNT nhánh PRODIGE 23 (ưu tiên SFRO 2025), bệnh nhân được hóa trị dẫn đầu ______ chu kỳ mFOLFIRINOX trước khi bước vào hóa xạ trị đồng thời LCRT CAP50.',
      inputMode: 'numeric',
      expectedNumber: 6,
      tolerance: 0,
      displayAnswer: '6',
      unit: 'chu kỳ',
      placeholder: 'Nhập số chu kỳ...',
      explanation:
        'PRODIGE 23 gồm 6 chu kỳ mFOLFIRINOX dẫn đầu → LCRT CAP50 (50 Gy/25 fx + Capecitabine 800 mg/m² × 2) → TME sau 6–8 tuần → hóa trị bổ trợ 3 tháng, giúp tăng pCR (~28% vs 12%) và OS 5 năm (86,9% vs 80%).',
    },
    {
      id: 'rectrt-c25',
      type: 'fill_blank',
      category: 'Khoanh định OAR · Khoang ruột (Spc_Bowel)',
      prompt:
        'Theo chuẩn AAPM TG-263 (ESTRO 2026), thể tích Khoang ruột (Spc_Bowel) bắt buộc được khoanh định mở rộng lên phía trên bờ trên của PTV tối thiểu ______ cm (loại trừ trực tràng, cơ, xương, mạch lớn, bàng quang và tử cung).',
      inputMode: 'numeric',
      expectedNumber: 2,
      tolerance: 0,
      displayAnswer: '2',
      unit: 'cm',
      placeholder: 'Nhập cm...',
      explanation:
        'Khoang phúc mạc chứa ruột non/ruột già (Spc_Bowel) được vẽ lên trên bờ trên PTV 2 cm, trừ trực tràng, cơ, xương, mạch lớn, bàng quang và tử cung — đây là OAR ưu tiên #1 khi tối ưu hóa kế hoạch.',
    },
    {
      id: 'rectrt-c26',
      type: 'true_false',
      category: 'Chuẩn bị Trực tràng trên CT mô phỏng',
      prompt:
        'Khi chụp CT mô phỏng xạ trị ung thư trực tràng, nên bơm gel cản quang vào lòng trực tràng thường quy để phân định rõ ranh giới khối u.',
      correctAnswer: false,
      explanation:
        'SAI. Theo đồng thuận mạnh ESTRO 2026: KHÔNG bơm gel trực tràng khi chụp CT mô phỏng vì gel làm giãn, biến dạng giải phẫu và đẩy khối u lên cao (trực tràng phải rỗng với đường kính ≤ 4 cm).',
    },
    {
      id: 'rectrt-c27',
      type: 'mcq',
      category: 'Thông số CT mô phỏng & Ghép ảnh MRI',
      prompt:
        'Giới hạn quét, độ dày lát cắt và chuỗi xung MRI ghép ảnh chuẩn khi chụp CT mô phỏng ung thư trực tràng (ESTRO 2026 & SFRO 2025) là:',
      options: [
        'Quét từ khe liên đốt L2–L3 đến dưới mấu chuyển nhỏ 2 cm; độ dày lát cắt ≤ 3 mm (chuẩn 2–3 mm, tối đa 5 mm), tiêm cản quang TM, đặt hạt cản quang rìa hậu môn và ghép ảnh với MRI chuỗi T2 không xóa mỡ',
        'Quét từ đốt sống ngực T4 đến khớp gối; lát cắt 10 mm và không cần tiêm cản quang hay ghép ảnh MRI',
        'Chỉ quét khu trú 5 cm quanh khối u với lát cắt 8 mm',
        'Ghép ảnh bắt buộc với phim chụp X-quang khung chậu thường quy thay cho MRI',
      ],
      correctOption:
        'Quét từ khe liên đốt L2–L3 đến dưới mấu chuyển nhỏ 2 cm; độ dày lát cắt ≤ 3 mm (chuẩn 2–3 mm, tối đa 5 mm), tiêm cản quang TM, đặt hạt cản quang rìa hậu môn và ghép ảnh với MRI chuỗi T2 không xóa mỡ',
      explanation:
        'Thông số CT mô phỏng chuẩn: giới hạn L2–L3 → dưới mấu chuyển nhỏ 2 cm; lát cắt ≤ 3 mm (2–3 mm; max 5 mm); tiêm cản quang TM; đặt hạt cản quang tại rìa hậu môn (dây chì sẹo tầng sinh môn nếu sau APR); ghép ảnh với MRI tiểu khung chuỗi T2 không xóa mỡ.',
    },
    {
      id: 'rectrt-c28',
      type: 'true_false',
      category: 'Vật lý CT mô phỏng & Tư thế Bellyboard',
      prompt:
        'Nếu trên phim CT mô phỏng có cản quang đường uống hoặc bóng khí lớn trong trực tràng, cần gán lại mật độ (density override) khi tối ưu hóa kế hoạch; còn tư thế nằm sấp (Prone) trên tấm Bellyboard là lựa chọn thay thế khi ưu tiên đẩy ruột non (đặc biệt với 3D-CRT).',
      correctAnswer: true,
      explanation:
        'ĐÚNG. Density override giúp tránh sai lệch tính toán phân bố liều do cản quang đậm đặc hoặc bóng khí lớn; tư thế nằm sấp trên tấm Bellyboard là phương án thay thế cho tư thế nằm ngửa chuẩn khi cần tối đa hóa việc đẩy quai ruột non (đặc biệt khi xạ 3D-CRT).',
    },
    {
      id: 'rectrt-c29',
      type: 'mcq',
      category: 'IGRT & Giao thức Đèn Giao Thông (ESTRO 2026)',
      prompt:
        'Khi triển khai CBCT 3D hằng ngày theo Giao thức Đèn Giao Thông (Traffic Light Protocol — ESTRO 2026), dấu hiệu nào yêu cầu đánh giá chụp CT mô phỏng và lập kế hoạch lại (Rescan/Replan)?',
      options: [
        'Bàng quang tụt vào PTV, ruột non sa vào vùng liều cao, trực tràng giãn > 4 cm không cải thiện sau chuẩn bị lại, hoặc thay đổi đường viền cơ thể lớn',
        'Bệnh nhân giảm nhẹ 0,3 kg cân nặng nhưng bàng quang và trực tràng khớp hoàn toàn',
        'Trực tràng rỗng có đường kính 2,5 cm ổn định mọi buổi chiếu',
        'Chênh lệch vị trí xương chậu 1 mm đã được bàn máy tự động chỉnh sửa',
      ],
      correctOption:
        'Bàng quang tụt vào PTV, ruột non sa vào vùng liều cao, trực tràng giãn > 4 cm không cải thiện sau chuẩn bị lại, hoặc thay đổi đường viền cơ thể lớn',
      explanation:
        'Giao thức Đèn Giao Thông (Traffic Light Protocol — ESTRO 2026) đánh giá cả khớp xương lẫn mô mềm trên CBCT hằng ngày: nếu bàng quang tụt vào PTV, ruột non sa vào vùng liều cao, trực tràng giãn > 4 cm dai dẳng hoặc đường viền cơ thể thay đổi lớn → xét Rescan/Replan.',
    },
    {
      id: 'rectrt-c30',
      type: 'mcq',
      category: 'Khoanh định CTV-HR tiền phẫu (SFRO / RTOG)',
      prompt:
        'Trong xạ trị tiền phẫu ung thư trực tràng, quy tắc biên mở rộng chuẩn cho CTV-HR (nguy cơ cao / vùng Boost) quanh GTVp, quanh GTVn và ở giai đoạn T4 lần lượt là:',
      options: [
        'GTVp + toàn bộ chu vi trực tràng + biên trên–dưới 1,5–2 cm (kèm mạc treo & khoang trước xương cùng ngang mức u); GTVn + biên 10–15 mm (trừ xương, cơ, khí không xâm lấn); T4 thêm biên 1–2 cm vào cơ quan lân cận bị xâm lấn',
        'GTVp + biên 2 mm đều các hướng, không cần bao phủ chu vi trực tràng và mạc treo',
        'GTVn + biên 30 mm bao trùm toàn bộ xương chậu',
        'Khối u T4 không được mở rộng biên vào cơ quan bị xâm lấn',
      ],
      correctOption:
        'GTVp + toàn bộ chu vi trực tràng + biên trên–dưới 1,5–2 cm (kèm mạc treo & khoang trước xương cùng ngang mức u); GTVn + biên 10–15 mm (trừ xương, cơ, khí không xâm lấn); T4 thêm biên 1–2 cm vào cơ quan lân cận bị xâm lấn',
      explanation:
        'CTV-HR tiền phẫu bao gồm GTVp + chu vi trực tràng + biên trên–dưới 1,5–2 cm + mạc treo trực tràng & khoang trước xương cùng ngang mức u; GTVn + 10–15 mm (cắt bỏ xương/cơ/khí không xâm lấn); T4 mở rộng 1–2 cm vào cơ quan xâm lấn.',
    },
    {
      id: 'rectrt-c31',
      type: 'mcq',
      category: 'Khoanh định CTV-SR tiền phẫu (Mạc treo & Chậu trong)',
      prompt:
        'Trong khoanh định thể tích dự phòng CTV-SR (CTVe) tiền phẫu, các thông số giải phẫu ĐÚNG cho khoang trước xương cùng, hạch chậu trong 2 bên và thành sau bàng quang là:',
      options: [
        'Khoang trước xương cùng ra trước 10 mm đến hết xương cụt; hạch chậu trong biên 7 mm quanh mạch (T3N0 có thể dừng bờ trên ngang S2–S3 / chỗ chia ĐM mạc treo tràng dưới); thêm biên 1–1,5 cm vào thành sau bàng quang',
        'Khoang trước xương cùng không cần vẽ nếu u ở trực tràng thấp',
        'Hạch chậu trong biên 25 mm lên tận đốt sống L1 cho mọi ca T3N0',
        'Tuyệt đối không mở rộng biên vào thành sau bàng quang',
      ],
      correctOption:
        'Khoang trước xương cùng ra trước 10 mm đến hết xương cụt; hạch chậu trong biên 7 mm quanh mạch (T3N0 có thể dừng bờ trên ngang S2–S3 / chỗ chia ĐM mạc treo tràng dưới); thêm biên 1–1,5 cm vào thành sau bàng quang',
      explanation:
        'CTV-SR tiền phẫu: CTV-HR + toàn bộ mạc treo trực tràng (L5–S1 đến sàn chậu hoặc cách u ≥ 2 cm xuống dưới) + khoang trước xương cùng (ra trước 10 mm, hết xương cụt) + hạch chậu trong (biên 7 mm, từ chia ĐM chậu chung đến cơ nâng hậu môn; T3N0 có thể dừng bờ trên ngang S2–S3) + biên 1–1,5 cm vào thành sau bàng quang.',
    },
    {
      id: 'rectrt-c32',
      type: 'fill_blank',
      category: 'Vùng hạch mở rộng · Hạch bịt',
      prompt:
        'Khi khối u trực tràng giai đoạn T4 xâm lấn cơ quan phía trước (bàng quang, TTL, âm đạo, cổ tử cung) hoặc có hạch vùng thành bên/bịt, nhóm Hạch bịt (Ilio-obturator) được vẽ với chiều rộng ______ cm nằm giữa bó mạch chậu trong và bó mạch chậu ngoài 2 bên.',
      inputMode: 'numeric',
      expectedNumber: 1.8,
      tolerance: 0.05,
      displayAnswer: '1,8',
      unit: 'cm',
      placeholder: 'VD: 1,8',
      explanation:
        'Hạch bịt (Ilio-obturator) là dải mô rộng 1,8 cm nằm giữa mạch chậu trong và mạch chậu ngoài; không vẽ thường quy mà chỉ định khi T4 xâm lấn cơ quan trước hoặc có di căn hạch vùng này.',
    },
    {
      id: 'rectrt-c33',
      type: 'true_false',
      category: 'Vùng hạch mở rộng · Hạch chậu ngoài',
      prompt:
        'Khi khối u trực tràng xâm lấn cơ quan phía trước (T4), xâm lấn cơ thắt ngoài hậu môn, hoặc có hạch chậu ngoài/bịt/bẹn dương tính, bắt buộc phải vẽ mở rộng nhóm Hạch chậu ngoài (biên 7–10 mm phía trước–ngoài bó mạch chậu ngoài).',
      correctAnswer: true,
      explanation:
        'ĐÚNG. Hạch chậu ngoài (biên 7–10 mm trước–ngoài mạch) chỉ vẽ chọn lọc khi T4 xâm lấn cơ quan trước, xâm lấn cơ thắt ngoài hậu môn, hoặc có hạch chậu ngoài / hạch bịt / hạch bẹn (+).',
    },
    {
      id: 'rectrt-c34',
      type: 'fill_blank',
      category: 'Quy tắc bao phủ Ống hậu môn',
      prompt:
        'Bắt buộc bao phủ toàn bộ Ống hậu môn vào thể tích CTV khi khối u xâm lấn ống hậu môn hoặc nằm cách chỗ nối hậu môn–trực tràng dưới ______ cm.',
      inputMode: 'numeric',
      expectedNumber: 1,
      tolerance: 0,
      displayAnswer: '1',
      unit: 'cm',
      placeholder: 'Nhập cm...',
      explanation:
        'Ống hậu môn phải được bao phủ vào CTV (và đặt hạt cản quang tại rìa hậu môn trên CT mô phỏng) khi u cách chỗ nối hậu môn–trực tràng < 1 cm hoặc có xâm lấn ống hậu môn.',
    },
    {
      id: 'rectrt-c35',
      type: 'mcq',
      category: 'Khoanh định CTV hậu phẫu (R1/R2 & Miệng nối)',
      prompt:
        'Trong xạ trị hậu phẫu ung thư trực tràng (sau cắt đoạn có miệng nối), quy tắc vẽ CTV-P khi còn diện cắt dương tính/u tồn dư (R1/R2) và ranh giới trên–dưới của CTV-SR quanh miệng nối là:',
      options: [
        'R1/R2: vẽ CTV-P = diện cắt dương tính / u tồn dư + biên 1–2 cm; CTV-SR: bờ trên ít nhất 1 cm trên miệng nối (thường tới L5–S1), bờ dưới sàn chậu hoặc ít nhất 1 cm dưới miệng nối/mỏm cụt trực tràng',
        'Không cần bao phủ miệng nối trong CTV-SR hậu phẫu',
        'CTV-P chỉ cần vẽ đúng 2 mm quanh diện cắt dương tính',
        'Bờ trên CTV-SR luôn dừng dưới miệng nối 2 cm',
      ],
      correctOption:
        'R1/R2: vẽ CTV-P = diện cắt dương tính / u tồn dư + biên 1–2 cm; CTV-SR: bờ trên ít nhất 1 cm trên miệng nối (thường tới L5–S1), bờ dưới sàn chậu hoặc ít nhất 1 cm dưới miệng nối/mỏm cụt trực tràng',
      explanation:
        'Hậu phẫu: nếu R1/R2 khoanh định CTV-P = diện cắt (+)/u tồn dư + biên 1–2 cm; CTV-SR cần bờ trên ≥ 1 cm trên miệng nối (tới L5–S1) và bờ dưới tới sàn chậu hoặc ≥ 1 cm dưới miệng nối/mỏm cụt (sau APR bao phủ xuống tận sẹo tầng sinh môn đã dán dây chì).',
    },
    {
      id: 'rectrt-c36',
      type: 'mcq',
      category: 'Danh mục OAR bắt buộc (AAPM TG-263)',
      prompt:
        'Ba cơ quan lành (OAR) BẮT BUỘC VẼ (Mandatory) theo danh mục chuẩn AAPM TG-263 trong ESTRO 2026 cho mọi kế hoạch xạ trị ung thư trực tràng là:',
      options: [
        'Bladder (toàn bộ bàng quang), Spc_Bowel (khoang ruột vẽ lên trên PTV 2 cm) và Femur_Head_R/L (chỏm, cổ, mấu chuyển lớn tới bờ dưới mấu chuyển nhỏ)',
        'SpinalCord, Brainstem và Parotid_L/R',
        'Chỉ cần vẽ Bladder; không bắt buộc vẽ khoang ruột và chỏm đùi',
        'Lung_L/R, Heart và Esophagus',
      ],
      correctOption:
        'Bladder (toàn bộ bàng quang), Spc_Bowel (khoang ruột vẽ lên trên PTV 2 cm) và Femur_Head_R/L (chỏm, cổ, mấu chuyển lớn tới bờ dưới mấu chuyển nhỏ)',
      explanation:
        'AAPM TG-263 (ESTRO 2026) chia 3 mức: Bắt buộc (Mandatory) = Bladder, Spc_Bowel, Femur_Head_R/L; Khuyến cáo (Recommended) = Genitals, Vagina, PenileBulb, Sphincter_Anal, Bone_Sacrum, Bag_Ostomy; Tùy chọn (Optional) = BoneMarrow, SacralPlex, Adnexa_R/L.',
    },
    {
      id: 'rectrt-c37',
      type: 'fill_blank',
      category: 'Danh pháp AAPM TG-263 · OAR Khuyến cáo',
      prompt:
        'Theo danh mục chuẩn AAPM TG-263 (ESTRO 2026), cấu trúc OAR khuyến cáo vẽ khi hậu môn nhân tạo nằm trong vòng 1 cm của PTV theo trục trên–dưới có tên mã chuẩn là ______.',
      inputMode: 'text',
      acceptedTexts: ['Bag_Ostomy', 'Bag Ostomy', 'bag_ostomy', 'bagostomy'],
      displayAnswer: 'Bag_Ostomy',
      placeholder: 'Nhập mã TG-263...',
      explanation:
        'Mã chuẩn AAPM TG-263 cho hậu môn nhân tạo là Bag_Ostomy — khuyến cáo khoanh định và tránh điểm nóng khi nằm trong vòng 1 cm của PTV theo trục trên–dưới.',
    },
    {
      id: 'rectrt-c38',
      type: 'mcq',
      category: 'OAR Tùy chọn theo tình huống (AAPM TG-263)',
      prompt:
        'Ba cấu trúc OAR tùy chọn theo tình huống gồm BoneMarrow, SacralPlex và Adnexa_R/L lần lượt cần được khoanh định trong bối cảnh nào?',
      options: [
        'BoneMarrow khi làm TNT hoặc hóa xạ đồng thời mạnh; SacralPlex (L4 → cổ xương đùi) khi boost hạch chậu/T4/R1–R2; Adnexa_R/L ở bệnh nhân nữ trẻ còn tuổi sinh sản',
        'BoneMarrow chỉ vẽ cho xạ trị triệu chứng 8 Gy × 1 fx; Adnexa_R/L vẽ ở nam giới',
        'SacralPlex chỉ vẽ cho u trực tràng cT1N0 không boost',
        'Cả ba cấu trúc này bị cấm vẽ theo ESTRO 2026',
      ],
      correctOption:
        'BoneMarrow khi làm TNT hoặc hóa xạ đồng thời mạnh; SacralPlex (L4 → cổ xương đùi) khi boost hạch chậu/T4/R1–R2; Adnexa_R/L ở bệnh nhân nữ trẻ còn tuổi sinh sản',
      explanation:
        'OAR tùy chọn TG-263: BoneMarrow (tủy xương chậu) quan trọng khi TNT/hóa xạ mạnh; SacralPlex (đám rối thắt lưng–cùng L4 đến cổ xương đùi) khi boost hạch chậu/T4; Adnexa_R/L (buồng trứng 2 bên) ở BN nữ còn tuổi sinh sản để tư vấn bảo tồn sinh sản.',
    },
    {
      id: 'rectrt-c39',
      type: 'mcq',
      category: 'Kỹ thuật VMAT vs IMRT cố định & Năng lượng',
      prompt:
        'Về bố trí chùm tia và năng lượng photon trong xạ trị điều biến liều ung thư trực tràng (ESTRO 2026 & SFRO 2025), phát biểu nào ĐÚNG?',
      options: [
        'Năng lượng 6 MV đủ cho đa số BN (10–15 MV khi béo phì/u sâu lớn); VMAT 2 cung giảm thời gian chiếu (< 15 phút) hạn chế di động nội phân liều; IMRT cố định 7 trường chiếu tránh chiếu thẳng từ phía trước',
        'VMAT 2 cung kéo dài thời gian chiếu trên 45 phút mỗi buổi',
        'IMRT cố định nên chiếu 1 trường thẳng trực diện từ phía trước qua toàn bộ ruột non',
        'Năng lượng 6 MV không thể thực hiện tăng liều tích hợp đồng thời (SIB)',
      ],
      correctOption:
        'Năng lượng 6 MV đủ cho đa số BN (10–15 MV khi béo phì/u sâu lớn); VMAT 2 cung giảm thời gian chiếu (< 15 phút) hạn chế di động nội phân liều; IMRT cố định 7 trường chiếu tránh chiếu thẳng từ phía trước',
      explanation:
        'IMRT/VMAT (6 MV, hoặc 10–15 MV ở BN béo phì/u sâu lớn) cho phép làm SIB và giảm rõ độc tính ruột–bàng quang so với 3D-CRT; VMAT 2 cung rút gọn thời gian chiếu (< 15 phút); IMRT cố định 7 trường chiếu tránh chùm tia đi thẳng từ phía trước.',
    },
    {
      id: 'rectrt-c40',
      type: 'fill_blank',
      category: 'Mục tiêu độ phủ PTV (ESTRO 2026)',
      prompt:
        'Theo mục tiêu độ phủ PTV của ESTRO 2026, liều gần cực đại D₂% của PTV cần giới hạn ≤ ______% liều kê toa (chấp nhận ≤ 107–110% theo ICRU 83).',
      inputMode: 'numeric',
      expectedNumber: 105,
      tolerance: 0,
      displayAnswer: '105',
      unit: '%',
      placeholder: 'Nhập %...',
      explanation:
        'Mục tiêu PTV ESTRO 2026: D99% ≥ 90%, D95% ≥ 95% (ICRU 83: D98% ≥ 95%), D50% = 100% ± 2%, và D2% ≤ 105% (chấp nhận ≤ 107–110% theo ICRU 83).',
    },
    {
      id: 'rectrt-c41',
      type: 'mcq',
      category: 'Ràng buộc Quai ruột non riêng lẻ (LCRT)',
      prompt:
        'Theo QUANTEC và ESTRO 2026, ràng buộc liều LCRT cho Quai ruột non riêng lẻ (Bowel_Small) nhằm hạn chế độc tính muộn Độ 3+ là:',
      options: [
        'QUANTEC: V15Gy < 120 mL; ESTRO 2026: V30Gy < 200 mL (nguy cơ độc tính muộn Độ 3+ là 5%) hoặc < 300 mL (nguy cơ 10%)',
        'V15Gy < 1.500 mL và không cần giới hạn V30Gy',
        'V45Gy < 500 mL và Dmax < 70 Gy',
        'Quai ruột non chịu được 60 Gy cho toàn bộ thể tích mà không gây biến chứng',
      ],
      correctOption:
        'QUANTEC: V15Gy < 120 mL; ESTRO 2026: V30Gy < 200 mL (nguy cơ độc tính muộn Độ 3+ là 5%) hoặc < 300 mL (nguy cơ 10%)',
      explanation:
        'Bên cạnh Spc_Bowel (SFRO V15 < 830 mL, V45 < 150 mL; RTOG 0822 V35 < 180, V40 < 100, V45 < 65 mL, Dmax < 50 Gy), quai ruột non riêng lẻ cần đạt QUANTEC V15Gy < 120 mL và ESTRO 2026 V30Gy < 200 mL (5% Độ 3+) hoặc < 300 mL (10%).',
    },
    {
      id: 'rectrt-c42',
      type: 'mcq',
      category: 'Ràng buộc OAR · Phác đồ ngắn ngày SCRT',
      prompt:
        'Theo RecoRad / SFRO 2025, ràng buộc liều đặc thù cho Ống tiêu hóa và Bàng quang trong phác đồ Xạ trị ngắn ngày SCRT (25 Gy / 5 fx) lần lượt là:',
      options: [
        'Ống tiêu hóa: V25Gy < 5 cm³; Bàng quang: V18,5Gy < 15 cm³',
        'Ống tiêu hóa: V45Gy < 150 mL; Bàng quang: V40Gy ≤ 35%',
        'Ống tiêu hóa: V15Gy < 830 mL; Bàng quang: V60Gy < 50%',
        'Phác đồ SCRT không cần bất kỳ ràng buộc liều OAR nào',
      ],
      correctOption: 'Ống tiêu hóa: V25Gy < 5 cm³; Bàng quang: V18,5Gy < 15 cm³',
      explanation:
        'Trong SCRT 25 Gy / 5 fx (5 Gy/fx), tổng liều vật lý thấp hơn LCRT nhưng phân liều lớn nên áp dụng ràng buộc riêng theo RecoRad/SFRO 2025: Ống tiêu hóa V25Gy < 5 cm³ và Bàng quang V18,5Gy < 15 cm³.',
    },
    {
      id: 'rectrt-c43',
      type: 'mcq',
      category: 'Ràng buộc Tủy xương chậu, Sigma & Sinh dục ngoài',
      prompt:
        'Theo SFRO 2025 trong LCRT, các giới hạn liều cho Xương chậu / Tủy xương (BoneMarrow), Đại tràng Sigma và Âm hộ lần lượt là:',
      options: [
        'Tủy xương chậu: V10Gy < 90%, V20Gy < 75%, V40Gy < 37%; Đại tràng Sigma: V40Gy ≤ 90 mL (D2% ≤ liều kê toa); Âm hộ: D2% < 10 Gy',
        'Tủy xương chậu: V40Gy < 95%; Đại tràng Sigma: V40Gy ≤ 400 mL; Âm hộ: D2% < 45 Gy',
        'Tủy xương chậu không cần giới hạn khi làm TNT; Âm hộ: Dmean < 50 Gy',
        'Sinh dục ngoài nam: V30Gy < 90%; Âm hộ: V50Gy < 50%',
      ],
      correctOption:
        'Tủy xương chậu: V10Gy < 90%, V20Gy < 75%, V40Gy < 37%; Đại tràng Sigma: V40Gy ≤ 90 mL (D2% ≤ liều kê toa); Âm hộ: D2% < 10 Gy',
      explanation:
        'Ràng buộc SFRO 2025 (LCRT): BoneMarrow V10Gy < 90%, V20Gy < 75%, V40Gy < 37% (rất quan trọng khi TNT); Colon_Sigmoid V40Gy ≤ 90 mL & D2% ≤ liều kê toa; Âm hộ D2% < 10 Gy; Sinh dục nam V20Gy < 50%, V30Gy < 35%.',
    },
    {
      id: 'rectrt-c44',
      type: 'fill_blank',
      category: 'Hóa trị đồng thời · Capecitabine',
      prompt:
        'Trong hóa xạ trị đồng thời dài ngày (LCRT — 5 tuần), liều chuẩn quốc tế của Capecitabine uống là ______ mg/m² mỗi lần × 2 lần/ngày (hoặc 800 mg/m²/lần theo PRODIGE 23), uống 5 ngày/tuần vào ngày có xạ trị.',
      inputMode: 'numeric',
      expectedNumber: 825,
      tolerance: 0,
      displayAnswer: '825',
      unit: 'mg/m²/lần',
      placeholder: 'Nhập mg/m²...',
      explanation:
        'Capecitabine đồng thời LCRT dùng liều chuẩn 825 mg/m²/lần × 2 lần/ngày (tổng 1.650 mg/m²/ngày; riêng PRODIGE 23 dùng 800 mg/m²/lần × 2 = 1.600 mg/m²/ngày), uống 5 ngày/tuần vào các ngày chiếu xạ và làm tròn theo viên 500 mg (và 150 mg nếu có).',
    },
    {
      id: 'rectrt-c45',
      type: 'fill_blank',
      category: 'Hướng dẫn uống Capecitabine',
      prompt:
        'Capecitabine đồng thời xạ trị uống 2 lần/ngày (sáng – tối cách nhau 12 giờ, 5 ngày/tuần vào ngày có xạ) cần uống sau bữa ăn ______ phút.',
      inputMode: 'numeric',
      expectedNumber: 30,
      tolerance: 0,
      displayAnswer: '30',
      unit: 'phút',
      placeholder: 'Nhập số phút...',
      explanation:
        'Capecitabine được uống trong vòng / sau bữa ăn 30 phút (sáng – tối cách nhau 12 giờ), 5 ngày/tuần vào các ngày có xạ trị trong suốt 5–5,5 tuần xạ.',
    },
    {
      id: 'rectrt-c46',
      type: 'fill_blank',
      category: 'Hóa trị đồng thời · 5-FU truyền liên tục',
      prompt:
        'Khi chống chỉ định Capecitabine (CrCl < 30 mL/phút), phác đồ thay thế 5-FU truyền tĩnh mạch liên tục (225–250 mg/m²/ngày) được truyền ______ ngày/tuần trong 5 tuần xạ trị.',
      inputMode: 'numeric',
      expectedNumber: 5,
      tolerance: 0,
      displayAnswer: '5',
      unit: 'ngày/tuần',
      placeholder: 'Nhập số ngày...',
      explanation:
        '5-FU truyền tĩnh mạch liên tục (225–250 mg/m²/ngày; SFRO 2025: 250 mg/m²/ngày) qua buồng tiêm/bơm truyền 5 ngày/tuần trong 5 tuần xạ trị là phác đồ thay thế bắt buộc khi CrCl < 30 mL/phút.',
    },
    {
      id: 'rectrt-c47',
      type: 'true_false',
      category: 'Cảnh báo độc tính Fluoropyrimidine',
      prompt:
        'Bắt buộc NGỪNG NGAY Capecitabine hoặc 5-FU nếu bệnh nhân xuất hiện đau thắt ngực / thiếu máu cơ tim cấp (co thắt mạch vành), tiêu chảy Độ ≥ 2, hoặc hội chứng bàn tay–bàn chân nặng.',
      correctAnswer: true,
      explanation:
        'ĐÚNG. Đây là chốt an toàn bắt buộc của nhóm Fluoropyrimidine: co thắt mạch vành do 5-FU/Capecitabine có thể gây nhồi máu cơ tim hoặc rối loạn nhịp đe dọa tính mạng; tiêu chảy Độ ≥ 2 và hội chứng bàn tay–bàn chân nặng đòi hỏi ngừng thuốc kịp thời.',
    },
    {
      id: 'rectrt-c48',
      type: 'true_false',
      category: 'Bảo tồn sinh sản · Bệnh nhân nữ trẻ',
      prompt:
        'Với bệnh nhân nữ còn tuổi sinh sản (≤ 50 tuổi) chuẩn bị xạ trị tiểu khung ung thư trực tràng, bắt buộc tư vấn nguy cơ vô sinh và mãn kinh sớm trước xạ (cân nhắc treo buồng trứng hoặc trữ trứng) và vẽ OAR Adnexa_R/L.',
      correctAnswer: true,
      explanation:
        'ĐÚNG. Xạ trị vùng chậu gây nguy cơ rất cao suy buồng trứng, mãn kinh sớm và vô sinh → App tự động bật cảnh báo ở bệnh nhân nữ ≤ 50 tuổi để tư vấn bảo tồn sinh sản (treo buồng trứng ra khỏi trường chiếu / trữ trứng) và khoanh định Adnexa_R/L.',
    },
    {
      id: 'rectrt-c49',
      type: 'true_false',
      category: 'So sánh Xạ trị tiền phẫu vs Hậu phẫu',
      prompt:
        'Xạ trị hậu phẫu (Adjuvant) được ưu tiên hơn xạ trị tiền phẫu cho ung thư trực tràng cT3–T4 vì độc tính ruột non thấp hơn và tỷ lệ kiểm soát tại chỗ cao hơn.',
      correctAnswer: false,
      explanation:
        'SAI. Xạ trị TIỀN PHẪU luôn được ưu tiên hơn xạ trị hậu phẫu vì kiểm soát tại chỗ tốt hơn và độc tính ruột non thấp hơn rõ rệt (sau mổ, các quai ruột non sa xuống lấp đầy hố chậu vào vùng liều cao).',
    },
    {
      id: 'rectrt-c50',
      type: 'true_false',
      category: 'Xạ trị ngắn ngày SCRT · Hóa trị đồng thời',
      prompt:
        'Phác đồ Xạ trị ngắn ngày SCRT (25 Gy / 5 phân liều, 5 Gy/fx) luôn bắt buộc uống Capecitabine đồng thời trong cả 5 ngày chiếu xạ.',
      correctAnswer: false,
      explanation:
        'SAI. Phác đồ SCRT 25 Gy / 5 fx KHÔNG dùng hóa trị đồng thời trong 5 ngày chiếu xạ (cả ở nhánh SCRT đơn thuần cho BN > 75 tuổi lẫn nhánh TNT RAPIDO — trong RAPIDO, CAPOX/FOLFOX4 là hóa trị củng cố dùng SAU khi kết thúc xạ trị).',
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
