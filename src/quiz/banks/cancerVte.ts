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
    {
      id: 'vte-c14',
      type: 'mcq',
      category: 'Chẩn đoán hình ảnh hàng 1',
      prompt:
        'Theo ESMO 2023 [I, A] và NCCN 1.2026, phương tiện chẩn đoán hình ảnh LỰA CHỌN HÀNG 1 khi bệnh nhân ung thư nghi ngờ DVT chi dưới và khi nghi ngờ PE cấp lần lượt là:',
      options: [
        'Siêu âm Duplex tĩnh mạch có nghiệm pháp ấn (CUS) cho DVT và chụp CT động mạch phổi có cản quang (CTPA) cho PE',
        'Xét nghiệm D-dimer định lượng cho DVT và chụp X-quang ngực thẳng cho PE',
        'Thang điểm Wells cho DVT và điện tâm đồ 12 chuyển đạo cho PE',
        'Chụp cộng hưởng từ sọ não cho DVT và đo khí máu động mạch cho PE',
      ],
      correctOption:
        'Siêu âm Duplex tĩnh mạch có nghiệm pháp ấn (CUS) cho DVT và chụp CT động mạch phổi có cản quang (CTPA) cho PE',
      explanation:
        'Ở BN ung thư cần đi thẳng vào chẩn đoán hình ảnh xác định: CUS là lựa chọn hàng 1 cho DVT (CTV/MRV nếu nghi tầng chậu–IVC), CTPA là lựa chọn hàng 1 cho PE (xạ hình V/Q nếu chống chỉ định cản quang; siêu âm tim tại giường nếu rối loạn huyết động).',
    },
    {
      id: 'vte-c15',
      type: 'true_false',
      category: 'Huyết khối tình cờ (Incidental VTE)',
      prompt:
        'Huyết khối tĩnh mạch sâu hoặc thuyên tắc phổi phát hiện tình cờ trên phim CT đánh giá giai đoạn ung thư (Incidental DVT/PE) được khuyến cáo điều trị chống đông giống hệt huyết khối có triệu chứng (trừ một số trường hợp PE dưới phân thùy đơn độc không kèm DVT và nguy cơ chảy máu cao).',
      correctAnswer: true,
      explanation:
        'ĐÚNG. Huyết khối tình cờ (Incidental DVT/PE) ở bệnh nhân ung thư có nguy cơ tái phát và tử vong tương đương huyết khối có triệu chứng nên được điều trị chống đông đầy đủ như nhau (ngoại trừ cân nhắc theo dõi ở PE dưới phân thùy đơn độc không kèm DVT khi nguy cơ chảy máu cao).',
    },
    {
      id: 'vte-c16',
      type: 'mcq',
      category: 'Yếu tố nguy cơ CAT',
      prompt:
        'Theo phân loại 4 nhóm nguyên nhân / yếu tố nguy cơ CAT (BYT & NCCN), nhóm yếu tố ĐIỀU TRỊ UNG THƯ làm tăng mạnh nguy cơ huyết khối tĩnh mạch bao gồm:',
      options: [
        'Đại phẫu ung thư (tăng ~22 lần), hóa trị (Cisplatin, 5-FU, IMiD + Dexamethasone), thuốc kháng sinh mạch, Tamoxifen, ESA và catheter trung tâm (CVAD)',
        'Chỉ có xạ trị ngoài đơn thuần vùng da nông',
        'Chỉ có tiểu cầu ≥ 350 G/L và bạch cầu > 11 G/L',
        'Chỉ có tiền sử VTE cũ và tuổi > 70',
      ],
      correctOption:
        'Đại phẫu ung thư (tăng ~22 lần), hóa trị (Cisplatin, 5-FU, IMiD + Dexamethasone), thuốc kháng sinh mạch, Tamoxifen, ESA và catheter trung tâm (CVAD)',
      explanation:
        '4 nhóm YTNC CAT: (1) Khối u (tụy, dạ dày, não, phổi, phụ khoa, thận, u lympho, đa u tủy; di căn xa OR ≈ 19,8); (2) Điều trị (đại phẫu ~22 lần, Cisplatin, 5-FU, IMiD + Dexa, kháng sinh mạch, Tamoxifen, ESA, CVAD); (3) Bệnh nhân; (4) Sinh học (PLT ≥ 350, WBC > 11, Hb < 10).',
    },
    {
      id: 'vte-c17',
      type: 'fill_blank',
      category: 'Thang điểm Khorana',
      prompt:
        'Theo NCCN 1.2026 / ASCO / ESMO, bệnh nhân ung thư ngoại trú bắt đầu hóa trị có tổng điểm Khorana ≥ ______ điểm được xếp nhóm nguy cơ trung bình–cao để cân nhắc dự phòng VTE tối đa 6 tháng.',
      inputMode: 'numeric',
      expectedNumber: 2,
      tolerance: 0,
      displayAnswer: '2',
      unit: 'điểm',
      placeholder: 'Nhập ngưỡng điểm...',
      explanation:
        'Thang điểm Khorana: 0–1 điểm = nguy cơ thấp (không dự phòng thường quy); ≥ 2 điểm = nguy cơ trung bình–cao, cân nhắc dự phòng bằng Apixaban 2,5 mg × 2, Rivaroxaban 10 mg/ngày hoặc LMWH trong 6 tháng (lưu ý BYT cũ lấy mốc ≥ 3 hoặc ung thư tụy tiến triển).',
    },
    {
      id: 'vte-c18',
      type: 'mcq',
      category: 'Giới hạn thang điểm Khorana',
      prompt:
        'Nhóm bệnh lý ác tính nào sau đây KHÔNG áp dụng thang điểm Khorana để phân tầng dự phòng VTE ngoại trú?',
      options: [
        'Đa u tủy xương (dùng SAVED / IMPEDE-VTE), Bạch cầu cấp và U não nguyên phát',
        'Ung thư Dạ dày và Ung thư Tụy',
        'Ung thư Phổi và U lympho (Lymphoma)',
        'Ung thư Bàng quang và Ung thư Phụ khoa',
      ],
      correctOption:
        'Đa u tủy xương (dùng SAVED / IMPEDE-VTE), Bạch cầu cấp và U não nguyên phát',
      explanation:
        'Thang điểm Khorana không áp dụng cho Đa u tủy xương (phải dùng SAVED hoặc IMPEDE-VTE), Bạch cầu cấp và U não nguyên phát.',
    },
    {
      id: 'vte-c19',
      type: 'mcq',
      category: 'SPVT & U não / Di căn não',
      prompt:
        'Phát biểu nào sau đây ĐÚNG về xử trí Huyết khối tĩnh mạch tạng (SPVT) và Bệnh nhân có u não nguyên phát / di căn não cần chống đông?',
      options: [
        'SPVT cần đánh giá nguy cơ giãn tĩnh mạch thực quản/XH tiêu hóa và ưu tiên LMWH nếu u GI; u não/di căn não (kể cả u giàu mạch như melanoma, thận, tuyến giáp, choriocarcinoma) không chống chỉ định tuyệt đối nhưng ưu tiên LMWH (ESMO) và cần hội chẩn theo dõi sát',
        'Mọi trường hợp di căn não đều chống chỉ định tuyệt đối mọi thuốc chống đông suốt đời',
        'SPVT bắt buộc dùng Rivaroxaban liều gấp đôi ngay cả khi đang giãn vỡ tĩnh mạch thực quản',
        'U não nguyên phát luôn ưu tiên dùng Dabigatran hơn LMWH',
      ],
      correctOption:
        'SPVT cần đánh giá nguy cơ giãn tĩnh mạch thực quản/XH tiêu hóa và ưu tiên LMWH nếu u GI; u não/di căn não (kể cả u giàu mạch như melanoma, thận, tuyến giáp, choriocarcinoma) không chống chỉ định tuyệt đối nhưng ưu tiên LMWH (ESMO) và cần hội chẩn theo dõi sát',
      explanation:
        'U não nguyên phát/di căn não (đặc biệt u giàu mạch: melanoma, thận, tuyến giáp, choriocarcinoma) thuộc chống chỉ định tương đối/thận trọng và ESMO ưu tiên LMWH; SPVT cần tầm soát nguy cơ giãn TMTQ/XH tiêu hóa và ưu tiên LMWH giai đoạn cấp nếu có u GI.',
    },
    {
      id: 'vte-c20',
      type: 'fill_blank',
      category: 'Thang điểm Padua (Nội trú)',
      prompt:
        'Trong thang điểm Padua đánh giá nguy cơ VTE ở bệnh nhân nội khoa nhập viện, tổng điểm ≥ ______ điểm được xếp loại nguy cơ VTE cao cần dự phòng.',
      inputMode: 'numeric',
      expectedNumber: 4,
      tolerance: 0,
      displayAnswer: '4',
      unit: 'điểm',
      placeholder: 'Nhập ngưỡng điểm...',
      explanation:
        'Padua ≥ 4 điểm = nguy cơ VTE cao (các tiêu chí +3 gồm: ung thư tiến triển, tiền sử VTE, bất động ≥ 3 ngày, bệnh tăng đông; chấn thương/phẫu thuật ≤ 1 tháng +2; các yếu tố khác +1).',
    },
    {
      id: 'vte-c21',
      type: 'true_false',
      category: 'Dự phòng nội trú · NCCN 2026',
      prompt:
        'Theo NCCN 1.2026, bệnh nhân ung thư nhập viện điều trị nội khoa cấp tính chỉ được chỉ định dự phòng VTE khi tổng điểm Padua đạt ≥ 4 điểm.',
      correctAnswer: false,
      explanation:
        'SAI. NCCN 1.2026 khuyến cáo dự phòng VTE cho hầu hết mọi bệnh nhân ung thư nhập viện cấp tính hoặc giảm vận động (trừ ung thư da tế bào đáy/vảy) mà không cần chờ đủ 4 điểm Padua nếu không có chống chỉ định chảy máu.',
    },
    {
      id: 'vte-c22',
      type: 'fill_blank',
      category: 'Thang điểm IMPROVE-Bleeding',
      prompt:
        'Trong thang điểm IMPROVE-Bleeding đánh giá nguy cơ chảy máu nội trú, tổng điểm ≥ ______ điểm xác định nguy cơ chảy máu cao và khuyến cáo ưu tiên dự phòng cơ học (IPC).',
      inputMode: 'numeric',
      expectedNumber: 7,
      tolerance: 0,
      displayAnswer: '7',
      unit: 'điểm',
      placeholder: 'Nhập ngưỡng điểm...',
      explanation:
        'IMPROVE-Bleeding ≥ 7 điểm cảnh báo nguy cơ chảy máu cao ở bệnh nhân nội trú → ưu tiên thiết bị ép hơi ngắt quãng (IPC) thay cho chống đông dược lý.',
    },
    {
      id: 'vte-c23',
      type: 'mcq',
      category: 'Trọng số IMPROVE-Bleeding',
      prompt:
        'Tiêu chí nào mang số điểm CAO NHẤT (+4,5 điểm) trong thang điểm đánh giá nguy cơ chảy máu nội trú IMPROVE-Bleeding?',
      options: [
        'Loét dạ dày–tá tràng tiến triển (+4,5 điểm)',
        'Tiểu cầu < 50 G/L (+4 điểm)',
        'Tuổi ≥ 85 (+3,5 điểm)',
        'Đang bị ung thư (+2 điểm)',
      ],
      correctOption: 'Loét dạ dày–tá tràng tiến triển (+4,5 điểm)',
      explanation:
        'Trọng số IMPROVE-Bleeding: Loét dạ dày–tá tràng tiến triển (+4,5), chảy máu trong 3 tháng (+4), PLT < 50 G/L (+4), tuổi ≥ 85 (+3,5), suy gan INR > 1,5 / CrCl < 30 / nằm ICU (+2,5), CVAD / bệnh thấp khớp / đang bị ung thư (+2), tuổi 40–84 (+1,5), nam / CrCl 30–59 (+1).',
    },
    {
      id: 'vte-c24',
      type: 'mcq',
      category: 'Phân tầng PE · Thang điểm sPESI',
      prompt:
        'Bệnh nhân thuyên tắc phổi (PE) cấp có huyết động ổn định, tổng điểm sPESI ≥ 1. Khi nào bệnh nhân được phân tầng vào nhóm PE NGUY CƠ TRUNG BÌNH–CAO?',
      options: [
        'Khi có CẢ HAI dấu hiệu: giãn/rối loạn chức năng thất phải (SA tim hoặc CTPA) VÀ tăng dấu ấn tim (Troponin hoặc NT-proBNP) → theo dõi sát, sẵn sàng tiêu sợi huyết cứu vãn',
        'Chỉ cần có tiền sử ung thư (+1 điểm sPESI) mà không cần siêu âm tim hay Troponin',
        'Khi có huyết áp tâm thu < 90 mmHg kéo dài ≥ 15 phút (đây là nhóm Nguy cơ Cao)',
        'Khi không có rối loạn thất phải và dấu ấn tim hoàn toàn bình thường',
      ],
      correctOption:
        'Khi có CẢ HAI dấu hiệu: giãn/rối loạn chức năng thất phải (SA tim hoặc CTPA) VÀ tăng dấu ấn tim (Troponin hoặc NT-proBNP) → theo dõi sát, sẵn sàng tiêu sợi huyết cứu vãn',
      explanation:
        'Phân tầng PE (sPESI): Nguy cơ Cao = rối loạn huyết động; Trung bình–Cao = huyết động ổn + sPESI ≥ 1 + CẢ 2 dấu hiệu (RL thất phải VÀ tăng Troponin/NT-proBNP); Trung bình–Thấp = sPESI ≥ 1 + chỉ 0–1 dấu hiệu tim. Lưu ý: BN ung thư luôn ≥ 1 điểm sPESI nên dùng thêm tiêu chí Hestia nếu xét ngoại trú PE tình cờ nguy cơ thấp.',
    },
    {
      id: 'vte-c25',
      type: 'true_false',
      category: 'Chăm sóc giảm nhẹ cuối đời (ALERT 6)',
      prompt:
        'Ở bệnh nhân ung thư giai đoạn cuối đời / chăm sóc giảm nhẹ, NCCN 1.2026 (ALERT 6) khuyến cáo cân nhắc ngừng thuốc chống đông khi gánh nặng tiêm hoặc nguy cơ chảy máu vượt quá lợi ích lâm sàng.',
      correctAnswer: true,
      explanation:
        'ĐÚNG. ALERT 6 (NCCN 1.2026) nhấn mạnh việc cá thể hóa và cân nhắc ngừng chống đông ở giai đoạn cuối đời / chăm sóc giảm nhẹ khi gánh nặng tiêm hàng ngày hoặc nguy cơ xuất huyết lớn hơn lợi ích kiểm soát triệu chứng.',
    },
    {
      id: 'vte-c26',
      type: 'fill_blank',
      category: 'Thang điểm 4T (Sàng lọc HIT)',
      prompt:
        'Trong thang điểm 4T đánh giá Giảm tiểu cầu do Heparin (HIT), khi tổng điểm đạt ≥ ______ điểm (xác suất trung bình–cao), bắt buộc ngừng ngay mọi nguồn Heparin và gửi xét nghiệm kháng thể PF4-ELISA.',
      inputMode: 'numeric',
      expectedNumber: 4,
      tolerance: 0,
      displayAnswer: '4',
      unit: 'điểm',
      placeholder: 'Nhập ngưỡng điểm...',
      explanation:
        'Thang điểm 4T (tối đa 8 điểm): 0–3 điểm = xác suất thấp (có thể tiếp tục Heparin); 4–5 điểm = trung bình và 6–8 điểm = cao → cả hai nhóm ≥ 4 điểm đều phải NGỪNG NGAY mọi nguồn Heparin và chuyển chống đông không Heparin.',
    },
    {
      id: 'vte-c27',
      type: 'mcq',
      category: 'Tiêu chí Timing trong 4T Score',
      prompt:
        'Trong thang điểm 4T đánh giá HIT, tiêu chí Thời điểm giảm tiểu cầu (Timing) được cộng tối đa +2 điểm khi tiểu cầu bắt đầu giảm vào lúc nào?',
      options: [
        'Ngày 5–10 sau khi dùng Heparin, hoặc ≤ 1 ngày nếu bệnh nhân từng phơi nhiễm Heparin trong vòng 30 ngày qua',
        'Trong vòng 4 ngày đầu ở bệnh nhân chưa từng phơi nhiễm Heparin trước đó (0 điểm)',
        'Sau ngày thứ 10 ở mọi bệnh nhân (+1 điểm)',
        'Ngay trước khi bắt đầu dùng Heparin',
      ],
      correctOption:
        'Ngày 5–10 sau khi dùng Heparin, hoặc ≤ 1 ngày nếu bệnh nhân từng phơi nhiễm Heparin trong vòng 30 ngày qua',
      explanation:
        'Timing trong 4T: +2 điểm khi ngày 5–10 sau Heparin hoặc ≤ 1 ngày nếu từng dùng trong 30 ngày qua; +1 điểm khi > 10 ngày hoặc ≤ 1 ngày nếu dùng cách đó 30–100 ngày; 0 điểm khi ≤ 4 ngày không tiền sử gần đây.',
    },
    {
      id: 'vte-c28',
      type: 'mcq',
      category: 'Phác đồ Apixaban & API-CAT (NCCN 2026)',
      prompt:
        'Phác đồ liều Apixaban (Cat 1) điều trị VTE cấp ở bệnh nhân ung thư đủ điều kiện an toàn DOAC và khuyến cáo giảm liều sau 6 tháng (API-CAT, NCCN 1.2026) là:',
      options: [
        '10 mg × 2 lần/ngày × 7 ngày → 5 mg × 2 lần/ngày; sau 6 tháng cân nhắc giảm 2,5 mg × 2 lần/ngày (giữ nguyên 5 mg × 2 nếu BMI > 30 kèm ung thư tụy hoặc glioma)',
        '15 mg × 2 lần/ngày × 21 ngày → 20 mg × 1 lần/ngày',
        '2,5 mg × 2 lần/ngày ngay từ ngày đầu điều trị VTE cấp',
        '5 mg × 1 lần/ngày trong 3 tháng rồi ngừng bắt buộc dù ung thư còn tiến triển',
      ],
      correctOption:
        '10 mg × 2 lần/ngày × 7 ngày → 5 mg × 2 lần/ngày; sau 6 tháng cân nhắc giảm 2,5 mg × 2 lần/ngày (giữ nguyên 5 mg × 2 nếu BMI > 30 kèm ung thư tụy hoặc glioma)',
      explanation:
        'Apixaban điều trị CAT: 10 mg × 2/ngày trong 7 ngày → 5 mg × 2/ngày, kéo dài tối thiểu 3–6 tháng và vô thời hạn khi ung thư còn hoạt động; sau 6 tháng có thể giảm 2,5 mg × 2 (Cat 1 — API-CAT, trừ BMI > 30 kèm u tụy/glioma giữ 5 mg × 2).',
    },
    {
      id: 'vte-c29',
      type: 'fill_blank',
      category: 'Phác đồ Rivaroxaban điều trị VTE cấp',
      prompt:
        'Trong phác đồ Rivaroxaban (Cat 2A) điều trị VTE cấp ở bệnh nhân ung thư, bệnh nhân uống liều khởi đầu 15 mg × 2 lần/ngày (bắt buộc cùng bữa ăn) trong ______ ngày đầu trước khi chuyển sang 20 mg × 1 lần/ngày.',
      inputMode: 'numeric',
      expectedNumber: 21,
      tolerance: 0,
      displayAnswer: '21',
      unit: 'ngày',
      placeholder: 'Nhập số ngày...',
      explanation:
        'Rivaroxaban điều trị VTE cấp: 15 mg × 2 lần/ngày trong 21 ngày đầu (uống cùng bữa ăn để đảm bảo sinh khả dụng) → sau đó duy trì 20 mg × 1 lần/ngày.',
    },
    {
      id: 'vte-c30',
      type: 'fill_blank',
      category: 'Chỉnh liều Enoxaparin · Béo phì BMI ≥ 40',
      prompt:
        'Ở bệnh nhân ung thư béo phì độ III (BMI ≥ 40 kg/m², CrCl ≥ 30 mL/phút, PLT ≥ 50 G/L) điều trị VTE cấp bằng Enoxaparin tiêm dưới da mỗi 12 giờ, hệ số liều giảm từ 1,0 xuống còn ______ mg/kg mỗi 12 giờ.',
      inputMode: 'numeric',
      expectedNumber: 0.8,
      tolerance: 0.02,
      displayAnswer: '0,8',
      unit: 'mg/kg',
      placeholder: 'VD: 0,8',
      explanation:
        'Công thức Enoxaparin điều trị trong app: BMI < 40 dùng 1,0 mg/kg mỗi 12 giờ; khi BMI ≥ 40 (và CrCl ≥ 30) chỉnh xuống 0,8 mg/kg mỗi 12 giờ để tránh quá liều chống đông.',
    },
    {
      id: 'vte-c31',
      type: 'mcq',
      category: 'Phác đồ Dalteparin điều trị CAT',
      prompt:
        'Phác đồ liều chuẩn của Dalteparin (Cat 1) trong điều trị VTE cấp ở bệnh nhân ung thư và lưu ý chức năng thận là:',
      options: [
        '200 IU/kg/ngày trong 30 ngày đầu → 150 IU/kg/ngày từ tháng thứ 2; tránh dùng khi CrCl < 30 mL/phút',
        '100 IU/kg mỗi 12 giờ kéo dài suốt 12 tháng, an toàn không cần chỉnh khi CrCl < 30',
        '5.000 IU mỗi 24 giờ cho mọi cân nặng',
        '80 IU/kg tiêm TM bolus rồi truyền 18 IU/kg/giờ',
      ],
      correctOption:
        '200 IU/kg/ngày trong 30 ngày đầu → 150 IU/kg/ngày từ tháng thứ 2; tránh dùng khi CrCl < 30 mL/phút',
      explanation:
        'Dalteparin (phác đồ CLOT / NCCN Cat 1): 200 IU/kg TDD × 1 lần/ngày trong 30 ngày đầu, sau đó giảm còn 150 IU/kg/ngày; tránh sử dụng khi suy thận nặng CrCl < 30 mL/phút.',
    },
    {
      id: 'vte-c32',
      type: 'mcq',
      category: 'Quy tắc 50/25 G/L · Nguy cơ tái phát CAO',
      prompt:
        'Bệnh nhân ung thư bị PE cấp mới chẩn đoán 12 ngày (< 1 tháng — nguy cơ tái phát CAO), nay hóa trị làm tiểu cầu tụt xuống 34 G/L (khoảng 25–50 G/L). Xử trí ĐÚNG theo quy tắc 50/25 G/L (NCCN VTE-F) là:',
      options: [
        'Khóa DOAC; dùng Enoxaparin liều điều trị đầy đủ kèm truyền khối tiểu cầu duy trì PLT ≥ 50 G/L (hoặc đặt lưới lọc IVC tạm thời nếu không nâng được tiểu cầu)',
        'Tiếp tục Apixaban 5 mg × 2/ngày mà không cần truyền tiểu cầu',
        'Ngừng hoàn toàn mọi thuốc chống đông và không cần hội chẩn lưới lọc IVC',
        'Chuyển sang Warfarin đích INR 2–3',
      ],
      correctOption:
        'Khóa DOAC; dùng Enoxaparin liều điều trị đầy đủ kèm truyền khối tiểu cầu duy trì PLT ≥ 50 G/L (hoặc đặt lưới lọc IVC tạm thời nếu không nâng được tiểu cầu)',
      explanation:
        'Khi PLT 25–50 G/L ở huyết khối cấp nguy cơ tái phát CAO (DVT gần/PE < 1 tháng): khóa DOAC, duy trì Enoxaparin liều điều trị đầy đủ kết hợp truyền tiểu cầu giữ PLT ≥ 50 G/L (hoặc đặt lưới lọc IVC tạm nếu kháng truyền tiểu cầu).',
    },
    {
      id: 'vte-c33',
      type: 'mcq',
      category: 'Quy tắc 50/25 G/L · Nguy cơ tái phát THẤP',
      prompt:
        'Bệnh nhân ung thư bị DVT đoạn xa (hoặc huyết khối đã điều trị ổn > 1 tháng — nguy cơ tái phát THẤP), hiện PLT = 36 G/L (25–50 G/L), CrCl = 75 mL/phút. Phác đồ chống đông khuyến nghị theo NCCN VTE-F là:',
      options: [
        'Khóa DOAC; giảm nửa liều Enoxaparin còn 0,5 mg/kg TDD mỗi 12 giờ và quay lại liều đủ ngay khi PLT ≥ 50 G/L',
        'Giữ nguyên Rivaroxaban 20 mg/ngày',
        'Bắt buộc truyền 6 đơn vị tiểu cầu mỗi ngày dù không chảy máu',
        'Đặt lưới lọc IVC vĩnh viễn và ngừng chống đông suốt đời',
      ],
      correctOption:
        'Khóa DOAC; giảm nửa liều Enoxaparin còn 0,5 mg/kg TDD mỗi 12 giờ và quay lại liều đủ ngay khi PLT ≥ 50 G/L',
      explanation:
        'Khi PLT 25–50 G/L kèm nguy cơ tái phát thấp (> 1 tháng, DVT xa hoặc CRT ổn định): khóa DOAC và giảm 50% liều Enoxaparin xuống 0,5 mg/kg TDD mỗi 12 giờ; khởi động lại liều đầy đủ khi PLT ≥ 50 G/L.',
    },
    {
      id: 'vte-c34',
      type: 'mcq',
      category: 'Chỉnh liều dự phòng nội trú',
      prompt:
        'Chọn quy tắc chỉnh liều DỰ PHÒNG VTE nội trú (Enoxaparin / UFH) ĐÚNG theo bảng chỉnh liều tự động của app:',
      options: [
        'Chuẩn: Enoxaparin 40 mg/ngày; CrCl 15–29: 30 mg/ngày; CrCl < 15: UFH 5.000 IU mỗi 8–12h; BMI ≥ 40: 40 mg mỗi 12h (hoặc 0,5 mg/kg/ngày); Cân nặng 41–50 kg: 30 mg/ngày; 25–40 kg: 20 mg/ngày',
        'Giữ cố định Enoxaparin 40 mg/ngày cho mọi mức CrCl, BMI và cân nặng',
        'Khi CrCl < 15 mL/phút tăng liều Enoxaparin lên 60 mg/ngày',
        'Khi cân nặng 38 kg vẫn giữ 40 mg mỗi 12 giờ',
      ],
      correctOption:
        'Chuẩn: Enoxaparin 40 mg/ngày; CrCl 15–29: 30 mg/ngày; CrCl < 15: UFH 5.000 IU mỗi 8–12h; BMI ≥ 40: 40 mg mỗi 12h (hoặc 0,5 mg/kg/ngày); Cân nặng 41–50 kg: 30 mg/ngày; 25–40 kg: 20 mg/ngày',
      explanation:
        'Dự phòng nội trú chỉnh liều tự động theo thận và nhân trắc: CrCl 15–29 → Enoxaparin 30 mg/ngày; CrCl < 15 → UFH 5.000 IU mỗi 8–12h; BMI ≥ 40 → 40 mg q12h hoặc 0,5 mg/kg/ngày; 41–50 kg → 30 mg/ngày; 25–40 kg → 20 mg/ngày (tránh nếu CrCl < 30).',
    },
    {
      id: 'vte-c35',
      type: 'mcq',
      category: 'Dự phòng ngoại trú · Đa u tủy & Tụy',
      prompt:
        'Phác đồ dự phòng VTE ngoại trú đặc thù cho bệnh nhân Đa u tủy xương điều trị IMiD (Thalidomide/Lenalidomide + Dexamethasone) và bệnh nhân Ung thư tụy tiến triển (CONKO-004 / BYT) là:',
      options: [
        'Đa u tủy dùng IMiD: Aspirin 100 mg/ngày (nguy cơ thấp) hoặc LMWH (nguy cơ cao); Ung thư tụy tiến triển: cân nhắc Enoxaparin 1 mg/kg/ngày trong 3 tháng đầu',
        'Cả hai nhóm đều không bao giờ cần dự phòng ngoại trú',
        'Đa u tủy dùng IMiD luôn bắt buộc truyền UFH tĩnh mạch liên tục tại nhà',
        'Ung thư tụy tiến triển chỉ cần uống Aspirin 81 mg/ngày',
      ],
      correctOption:
        'Đa u tủy dùng IMiD: Aspirin 100 mg/ngày (nguy cơ thấp) hoặc LMWH (nguy cơ cao); Ung thư tụy tiến triển: cân nhắc Enoxaparin 1 mg/kg/ngày trong 3 tháng đầu',
      explanation:
        'Đa u tủy xương điều trị phác đồ IMiD phân tầng bằng SAVED/IMPEDE-VTE → Aspirin 100 mg/ngày (nguy cơ thấp) hoặc LMWH dự phòng (nguy cơ cao); ung thư tụy tiến triển có thể cân nhắc Enoxaparin 1 mg/kg/ngày × 3 tháng (CONKO-004 / BYT).',
    },
    {
      id: 'vte-c36',
      type: 'true_false',
      category: 'Dự phòng ngoại trú · CVAD',
      prompt:
        'Bệnh nhân ung thư ngoại trú có đặt buồng tiêm hoặc catheter tĩnh mạch trung tâm (CVAD) cần được kê thuốc chống đông dự phòng thường quy ngay cả khi điểm Khorana < 2.',
      correctAnswer: false,
      explanation:
        'SAI. Theo NCCN 1.2026, ASCO và BYT: KHÔNG khuyến cáo dùng chống đông dự phòng thường quy chỉ vì bệnh nhân có đặt buồng tiêm hay catheter tĩnh mạch trung tâm (CVAD).',
    },
    {
      id: 'vte-c37',
      type: 'mcq',
      category: 'Dự phòng chu phẫu · Thời điểm tiêm trước mổ',
      prompt:
        'Trong dự phòng VTE cho phẫu thuật ung thư lớn (> 45 phút), thời điểm tiêm liều dự phòng trước mổ cho Enoxaparin 40 mg TDD và UFH 5.000 IU TDD lần lượt là:',
      options: [
        'Enoxaparin 40 mg TDD 12 giờ trước mổ, hoặc UFH 5.000 IU TDD 2 giờ trước mổ',
        'Enoxaparin 40 mg TDD 30 phút trước rạch da, hoặc UFH 5.000 IU 48 giờ trước mổ',
        'Không được tiêm bất kỳ liều nào trước phẫu thuật ung thư lớn',
        'Cả hai thuốc đều tiêm 72 giờ trước mổ',
      ],
      correctOption:
        'Enoxaparin 40 mg TDD 12 giờ trước mổ, hoặc UFH 5.000 IU TDD 2 giờ trước mổ',
      explanation:
        'Phẫu thuật ung thư lớn (> 45 phút): tiêm Enoxaparin 40 mg TDD 12 giờ trước mổ (hoặc UFH 5.000 IU TDD 2 giờ trước mổ), duy trì sau mổ tối thiểu 7–10 ngày và kéo dài 4 tuần với phẫu thuật vùng bụng–chậu.',
    },
    {
      id: 'vte-c38',
      type: 'mcq',
      category: 'Dự phòng kéo dài 4 tuần · Bụng–Chậu',
      prompt:
        'Trong phác đồ dự phòng kéo dài 4 tuần (28 ngày) sau phẫu thuật ung thư vùng bụng–chậu, ngoài LMWH ưu tiên, hai lựa chọn DOAC có thể chuyển sau tuần đầu (nếu không chống chỉ định) là:',
      options: [
        'Apixaban 2,5 mg × 2 lần/ngày (phẫu thuật phụ khoa) hoặc Rivaroxaban 10 mg/ngày (phẫu thuật nội soi đại trực tràng)',
        'Apixaban 10 mg × 2 lần/ngày hoặc Rivaroxaban 15 mg × 2 lần/ngày',
        'Dabigatran 150 mg × 2 lần/ngày qua sonde dạ dày',
        'Warfarin đích INR 3–4',
      ],
      correctOption:
        'Apixaban 2,5 mg × 2 lần/ngày (phẫu thuật phụ khoa) hoặc Rivaroxaban 10 mg/ngày (phẫu thuật nội soi đại trực tràng)',
      explanation:
        'Dự phòng kéo dài 4 tuần sau phẫu thuật bụng–chậu ưu tiên LMWH; sau tuần đầu có thể chuyển sang Apixaban 2,5 mg × 2 (phẫu thuật phụ khoa) hoặc Rivaroxaban 10 mg/ngày (phẫu thuật nội soi đại trực tràng) nếu đủ điều kiện an toàn DOAC.',
    },
    {
      id: 'vte-c39',
      type: 'mcq',
      category: 'Chống chỉ định · Thai kỳ, Fondaparinux & Warfarin',
      prompt:
        'Chọn phát biểu ĐÚNG về chống chỉ định tuyệt đối theo nhóm thuốc chống đông (Fondaparinux, Warfarin, DOAC và phụ nữ có thai):',
      options: [
        'Phụ nữ có thai khóa cả DOAC và Warfarin (gây quái thai) → ưu tiên LMWH/UFH; Fondaparinux chống chỉ định tuyệt đối khi CrCl < 30 mL/phút hoặc đang lưu catheter trục thần kinh',
        'Warfarin là thuốc an toàn nhất trong 3 tháng đầu thai kỳ',
        'Fondaparinux là lựa chọn hàng 1 khi CrCl < 30 mL/phút',
        'DOAC an toàn cho phụ nữ đang cho con bú',
      ],
      correctOption:
        'Phụ nữ có thai khóa cả DOAC và Warfarin (gây quái thai) → ưu tiên LMWH/UFH; Fondaparinux chống chỉ định tuyệt đối khi CrCl < 30 mL/phút hoặc đang lưu catheter trục thần kinh',
      explanation:
        'Phụ nữ có thai/cho con bú chống chỉ định tuyệt đối DOAC; thai kỳ chống chỉ định tuyệt đối Warfarin (gây quái thai). Fondaparinux bị khóa tuyệt đối khi CrCl < 30 mL/phút hoặc lưu catheter trục thần kinh (và thận trọng khi CrCl 30–50, < 50 kg, > 75 tuổi).',
    },
    {
      id: 'vte-c40',
      type: 'true_false',
      category: 'Chống chỉ định Dự phòng cơ học (IPC / GCS)',
      prompt:
        'Khi bệnh nhân có DVT cấp chi dưới nhưng đang bị chống chỉ định tuyệt đối với thuốc chống đông do chảy máu nặng, cần áp dụng ngay thiết bị ép hơi ngắt quãng (IPC) hoặc tất áp lực (GCS) lên chi đang có huyết khối.',
      correctAnswer: false,
      explanation:
        'SAI. Theo NCCN VTE-A, DVT cấp chưa được dùng chống đông là chống chỉ định TUYỆT ĐỐI của cả IPC và GCS (nguy cơ bong huyết khối gây PE); ngoài ra suy động mạch chi dưới nặng là CCĐ tuyệt đối của GCS.',
    },
    {
      id: 'vte-c41',
      type: 'mcq',
      category: 'Ngưỡng Suy gan khóa DOAC',
      prompt:
        'Ngưỡng bệnh gan có ý nghĩa lâm sàng là CHỐNG CHỈ ĐỊNH TUYỆT ĐỐI đối với nhóm ức chế Xa (Apixaban, Rivaroxaban, Edoxaban) và đối với Dabigatran lần lượt là:',
      options: [
        'Apixaban/Rivaroxaban/Edoxaban: Child-Pugh B/C hoặc AST/ALT > 3× ULN, Bilirubin > 2× ULN; Dabigatran: Child-Pugh C hoặc AST/ALT > 2× ULN',
        'Chỉ chống chỉ định khi AST/ALT > 10× ULN cho mọi DOAC',
        'DOAC không chuyển hóa qua gan nên dùng an toàn ở xơ gan Child-Pugh C',
        'Chỉ chống chỉ định khi Bilirubin > 5× ULN',
      ],
      correctOption:
        'Apixaban/Rivaroxaban/Edoxaban: Child-Pugh B/C hoặc AST/ALT > 3× ULN, Bilirubin > 2× ULN; Dabigatran: Child-Pugh C hoặc AST/ALT > 2× ULN',
      explanation:
        'Bảng chống chỉ định theo nhóm thuốc: Apixaban/Rivaroxaban/Edoxaban khóa khi Child-Pugh B/C hoặc AST/ALT > 3× ULN, Bilirubin > 2× ULN; Dabigatran khóa khi Child-Pugh C hoặc AST/ALT > 2× ULN (ngoài ra không dùng Dabigatran qua sonde dạ dày).',
    },
    {
      id: 'vte-c42',
      type: 'fill_blank',
      category: 'Gây tê trục thần kinh (ALERT 4)',
      prompt:
        'Theo ALERT 4 (An toàn gây tê trục thần kinh / chọc dò tủy sống), phải trì hoãn chọc hoặc rút catheter ngoài màng cứng tối thiểu ______ giờ sau liều ĐIỀU TRỊ LMWH (và ≥ 12 giờ sau liều dự phòng LMWH).',
      inputMode: 'numeric',
      expectedNumber: 24,
      tolerance: 0,
      displayAnswer: '24',
      unit: 'giờ',
      placeholder: 'Nhập số giờ...',
      explanation:
        'ALERT 4: Trì hoãn chọc hoặc rút catheter trục thần kinh ≥ 12 giờ sau liều dự phòng LMWH và ≥ 24 giờ sau liều điều trị LMWH; khóa tuyệt đối DOAC, Fondaparinux và Enoxaparin > 40 mg/ngày khi đang lưu catheter.',
    },
    {
      id: 'vte-c43',
      type: 'fill_blank',
      category: 'Gây tê trục thần kinh (ALERT 4)',
      prompt:
        'Sau khi rút catheter ngoài màng cứng / tủy sống, thời điểm sớm nhất được phép tiêm lại LMWH là sau ______ giờ.',
      inputMode: 'numeric',
      expectedNumber: 4,
      tolerance: 0,
      displayAnswer: '4',
      unit: 'giờ',
      placeholder: 'Nhập số giờ...',
      explanation:
        'Theo ALERT 4 (NCCN VTE-A), chỉ tiêm lại LMWH sớm nhất 4 giờ sau khi rút catheter trục thần kinh để phòng tụ máu ngoài màng cứng.',
    },
    {
      id: 'vte-c44',
      type: 'mcq',
      category: 'Ngừng chống đông trước phẫu thuật',
      prompt:
        'Theo NCCN 1.2026, thời gian ngừng Apixaban/Rivaroxaban (khi CrCl ≥ 30) và Enoxaparin điều trị (khi CrCl > 50) trước phẫu thuật nguy cơ chảy máu TRUNG BÌNH–CAO lần lượt là:',
      options: [
        'Apixaban/Rivaroxaban: ngừng 48–72 giờ (6 liều Apixaban / 3 liều Rivaroxaban); Enoxaparin điều trị: ngừng 24 giờ (2 liều)',
        'Cả DOAC và Enoxaparin chỉ cần ngừng 6 giờ trước mổ',
        'Apixaban/Rivaroxaban ngừng 7 ngày; Enoxaparin ngừng 5 ngày',
        'Không cần ngừng DOAC trước phẫu thuật bụng–chậu lớn',
      ],
      correctOption:
        'Apixaban/Rivaroxaban: ngừng 48–72 giờ (6 liều Apixaban / 3 liều Rivaroxaban); Enoxaparin điều trị: ngừng 24 giờ (2 liều)',
      explanation:
        'NCCN 1.2026: DOAC (CrCl ≥ 30) ngừng 24–48h cho nguy cơ thấp (2 liều Riva / 4 liều Apix) và 48–72h cho nguy cơ TB–cao (3 liều Riva / 6 liều Apix). Enoxaparin điều trị ngừng 24h (CrCl > 50), 24–36h (CrCl 30–50), 24–48h (CrCl < 30).',
    },
    {
      id: 'vte-c45',
      type: 'mcq',
      category: 'Hóa giải DOAC ức chế Xa · NCCN 2026',
      prompt:
        'Khi chảy máu đe dọa tính mạng do Apixaban hoặc Rivaroxaban, phác đồ hóa giải chính theo cập nhật NCCN 1.2026 là:',
      options: [
        '4-factor PCC (25–50 IU/kg hoặc liều cố định 2.000 IU) + Than hoạt nếu uống trong vòng 2 giờ (NCCN 1.2026 đã loại bỏ Andexanet alfa khỏi khuyến cáo)',
        'Protamine sulfate 50 mg tiêm tĩnh mạch nhanh trong 1 phút',
        'Idarucizumab 5 g tiêm tĩnh mạch liên tiếp',
        'Vitamin K₁ 10 mg uống đơn độc',
      ],
      correctOption:
        '4-factor PCC (25–50 IU/kg hoặc liều cố định 2.000 IU) + Than hoạt nếu uống trong vòng 2 giờ (NCCN 1.2026 đã loại bỏ Andexanet alfa khỏi khuyến cáo)',
      explanation:
        'Cập nhật quan trọng NCCN 1.2026: đã loại bỏ Andexanet alfa khỏi khuyến cáo; 4-factor PCC (25–50 IU/kg hoặc cố định 2.000 IU) là lựa chọn chính (kèm than hoạt nếu mới uống ≤ 2 giờ; lưu ý nguy cơ huyết khối sau dùng PCC).',
    },
    {
      id: 'vte-c46',
      type: 'fill_blank',
      category: 'Hóa giải Dabigatran (Idarucizumab)',
      prompt:
        'Khi bệnh nhân xuất huyết đe dọa tính mạng do Dabigatran, chất đối kháng đặc hiệu Idarucizumab (Praxbind) được tiêm tĩnh mạch liên tiếp 2 lọ × 2,5 g với tổng liều là ______ g.',
      inputMode: 'numeric',
      expectedNumber: 5,
      tolerance: 0,
      displayAnswer: '5',
      unit: 'g',
      placeholder: 'Nhập số g...',
      explanation:
        'Idarucizumab đặc hiệu hóa giải Dabigatran với tổng liều 5 g (2 × 2,5 g tiêm TM liên tiếp); có thể kết hợp lọc máu nếu suy thận nặng và than hoạt nếu uống trong vòng 2 giờ.',
    },
    {
      id: 'vte-c47',
      type: 'mcq',
      category: 'Hóa giải Warfarin theo mức INR',
      prompt:
        'Bệnh nhân đang dùng Warfarin bị xuất huyết nội sọ đe dọa tính mạng, kết quả INR = 5,4 (mức INR 4–6). Phác đồ hóa giải chuẩn bằng Vitamin K₁ và 4-factor PCC là:',
      options: [
        'Vitamin K₁ 10 mg TM chậm (≤ 1 mg/phút) + 4F-PCC 35 IU/kg (tối đa 3.500 IU); nếu không có PCC truyền FFP 10–15 mL/kg',
        'Vitamin K₁ 1 mg uống + theo dõi INR sau 72 giờ',
        'Chỉ truyền 4F-PCC 10 IU/kg mà không cần Vitamin K₁',
        'Tiêm Protamine sulfate 1 mg/100 IU',
      ],
      correctOption:
        'Vitamin K₁ 10 mg TM chậm (≤ 1 mg/phút) + 4F-PCC 35 IU/kg (tối đa 3.500 IU); nếu không có PCC truyền FFP 10–15 mL/kg',
      explanation:
        'Hóa giải Warfarin: Vitamin K₁ 10 mg TM chậm (≤ 1 mg/phút) + 4F-PCC theo INR: INR 2–<4 → 25 IU/kg (max 2.500), INR 4–6 → 35 IU/kg (max 3.500), INR > 6 → 50 IU/kg (max 5.000); nếu không có PCC dùng FFP 10–15 mL/kg.',
    },
    {
      id: 'vte-c48',
      type: 'mcq',
      category: 'Hóa giải Enoxaparin bằng Protamine',
      prompt:
        'Bệnh nhân tiêm Enoxaparin 60 mg cách đây 5 giờ (≤ 8 giờ) nay xuất huyết nặng đe dọa tính mạng. Liều Protamine sulfate và tốc độ truyền tĩnh mạch an toàn tối đa là:',
      options: [
        '50 mg (chạm trần tối đa 50 mg dù tỷ lệ 1 mg/1 mg tính ra 60 mg), truyền TM chậm ≤ 5 mg/phút (trung hòa một phần ~60–75% anti-Xa)',
        '60 mg tiêm tĩnh mạch bolus nhanh trong 1 phút',
        '120 mg truyền tĩnh mạch nhanh trong 5 phút',
        'Không dùng Protamine khi mới tiêm Enoxaparin dưới 8 giờ',
      ],
      correctOption:
        '50 mg (chạm trần tối đa 50 mg dù tỷ lệ 1 mg/1 mg tính ra 60 mg), truyền TM chậm ≤ 5 mg/phút (trung hòa một phần ~60–75% anti-Xa)',
      explanation:
        'Protamine cho Enoxaparin: ≤ 8 giờ dùng 1 mg/1 mg Enoxaparin; 8–12 giờ dùng 0,5 mg/1 mg; > 12 giờ thường không cần; TRẦN TỐI ĐA 50 mg và bắt buộc truyền TM chậm ≤ 5 mg/phút (tránh phản vệ/tụt HA; quá liều > 1,3 mg/100 IU UFH gây chảy máu ngược).',
    },
    {
      id: 'vte-c49',
      type: 'true_false',
      category: 'Hiệu chỉnh UFH theo aPTT',
      prompt:
        'Khi đang truyền UFH điều trị VTE cấp mà kết quả aPTT > 90 giây (> 3,0× chứng), cần tạm ngừng truyền UFH trong 2 giờ rồi giảm tốc độ truyền đi 3 IU/kg/giờ.',
      correctAnswer: true,
      explanation:
        'ĐÚNG. Theo phác đồ chỉnh UFH theo aPTT (BYT): < 35s → bolus 80 IU/kg & +4 IU/kg/h; 35–45s → bolus 40 IU/kg & +2 IU/kg/h; 46–70s → giữ nguyên; 71–90s → −2 IU/kg/h; > 90s → ngừng truyền 2 giờ rồi −3 IU/kg/h.',
    },
    {
      id: 'vte-c50',
      type: 'true_false',
      category: 'Sàng lọc HIT & Rút lưới lọc IVC (ALERT 5)',
      prompt:
        'Khi bệnh nhân ung thư dùng Heparin (UFH/LMWH), cần kiểm tra tiểu cầu mỗi 2–3 ngày trong 14 ngày đầu để sàng lọc HIT, và nếu đã đặt lưới lọc IVC tạm thời thì bắt buộc đánh giá rút lưới lọc ngay khi hết chống chỉ định chống đông.',
      correctAnswer: true,
      explanation:
        'ĐÚNG. ALERT 5 nhắc kiểm tra công thức máu (PLT) mỗi 2–3 ngày trong 14 ngày đầu khi dùng UFH/LMWH để phát hiện sớm HIT, đồng thời lên lịch đánh giá rút lưới lọc IVC tạm thời ngay khi bệnh nhân có thể dùng lại chống đông an toàn.',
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
