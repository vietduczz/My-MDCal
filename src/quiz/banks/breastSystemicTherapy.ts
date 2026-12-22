import {
  calculateAnthropometrics,
  computeDrugLine,
  evaluateBreastSystemicPlan,
} from '../../modules/breast-systemic-therapy/calculations';
import { INITIAL_BREAST_SYSTEMIC_FORM } from '../../modules/breast-systemic-therapy/constants';
import { REGIMEN_TEMPLATES } from '../../modules/breast-systemic-therapy/data/regimens';
import type { BreastSystemicFormState } from '../../modules/breast-systemic-therapy/types';
import { formatViNumber } from '../../utils/format';
import { pickRandom } from '../engine';
import type { TopicQuizBank } from '../types';

export const BREAST_SYSTEMIC_THERAPY_QUIZ_BANK: TopicQuizBank = {
  topicId: 'breast-systemic-therapy',
  curated: [
    // === PHẦN 1: CÔNG THỨC TÍNH LIỀU, MÃN KINH BINV-O & SINH HỌC PHÂN TỬ (bst-c01..bst-c09) ===
    {
      id: 'bst-c01',
      type: 'fill_blank',
      category: 'Công thức Carboplatin (Calvert — Trần FDA)',
      prompt:
        'Trong công thức Calvert tính liều Carboplatin (AUC × [min(CrCl, trần) + 25]), khuyến cáo của FDA chặn trần độ thanh thải Creatinin (CrCl) tối đa ở mức ______ mL/phút để tránh quá liều.',
      inputMode: 'numeric',
      expectedNumber: 125,
      tolerance: 0,
      displayAnswer: '125',
      unit: 'mL/phút',
      placeholder: 'Nhập mL/phút...',
      explanation:
        'FDA quy định trần CrCl = 125 mL/phút trong công thức Calvert: AUC 6 tối đa 900 mg, AUC 5 tối đa 750 mg, AUC 2 tối đa 300 mg.',
    },
    {
      id: 'bst-c02',
      type: 'fill_blank',
      category: 'Công thức Carboplatin (Calvert — Liều tối đa)',
      prompt:
        'Khi áp dụng trần FDA CrCl = 125 mL/phút trong phác đồ TCHP/TCH (mục tiêu Carboplatin AUC 6), liều Carboplatin tối đa cho mỗi chu kỳ là ______ mg.',
      inputMode: 'numeric',
      expectedNumber: 900,
      tolerance: 0,
      displayAnswer: '900',
      unit: 'mg',
      placeholder: 'Nhập số mg...',
      explanation:
        'Carboplatin AUC 6 tối đa = 6 × (125 + 25) = 900 mg (tương tự AUC 5 tối đa 750 mg và AUC 2 tối đa 300 mg).',
    },
    {
      id: 'bst-c03',
      type: 'mcq',
      category: 'Công thức BSA Mosteller & CrCl Cockcroft–Gault',
      prompt:
        'Khi tính độ thanh thải Creatinin (CrCl) theo công thức Cockcroft–Gault cho bệnh nhân nữ có kết quả Creatinin huyết thanh đơn vị µmol/L, hệ số quy đổi và hệ số giới tính chính xác là gì?',
      options: [
        'Quy đổi SCr (mg/dL) = SCr (µmol/L) / 88,4 và nhân toàn bộ kết quả CrCl với 0,85 cho giới nữ',
        'Quy đổi SCr (mg/dL) = SCr (µmol/L) / 18 và nhân với 1,15 cho giới nữ',
        'Lấy trực tiếp SCr (µmol/L) chia 72 và không nhân hệ số giới tính',
        'Quy đổi SCr (mg/dL) = SCr (µmol/L) × 88,4 và nhân 0,70 cho giới nữ',
      ],
      correctOption:
        'Quy đổi SCr (mg/dL) = SCr (µmol/L) / 88,4 và nhân toàn bộ kết quả CrCl với 0,85 cho giới nữ',
      explanation:
        'Cockcroft–Gault: CrCl = [(140 − Tuổi) × Cân nặng (kg)] / [72 × SCr (mg/dL)] × (0,85 nếu Nữ), trong đó SCr (mg/dL) = SCr (µmol/L) / 88,4. BSA Mosteller = căn bậc hai của (Chiều cao cm × Cân nặng kg / 3600).',
    },
    {
      id: 'bst-c04',
      type: 'fill_blank',
      category: 'Tiêu chuẩn Mãn kinh (NCCN BINV-O)',
      prompt:
        'Theo tiêu chuẩn xác định mãn kinh của NCCN BINV-O, bệnh nhân nữ không cần làm thêm xét nghiệm nội tiết vẫn được xếp là Đã mãn kinh khi đã cắt 2 buồng trứng trước đó HOẶC có tuổi ≥ ______ tuổi.',
      inputMode: 'numeric',
      expectedNumber: 60,
      tolerance: 0,
      displayAnswer: '60',
      unit: 'tuổi',
      placeholder: 'Nhập số tuổi...',
      explanation:
        'NCCN BINV-O xếp Đã mãn kinh khi thỏa ≥1 tiêu chí: (1) Đã cắt 2 buồng trứng; (2) Tuổi ≥ 60; (3) Tuổi < 60, vô kinh ≥ 12 tháng tự nhiên + FSH & Estradiol trong ngưỡng mãn kinh; (4) Tuổi < 60 đang dùng Tamoxifen hoặc vô kinh ≥ 12 tháng sau hóa trị + FSH & Estradiol mãn kinh lặp lại.',
    },
    {
      id: 'bst-c05',
      type: 'true_false',
      category: 'Tiêu chuẩn Mãn kinh (NCCN BINV-O)',
      prompt:
        'Bệnh nhân nữ 38 tuổi vô kinh 14 tháng sau khi kết thúc hóa trị bổ trợ (chưa định lượng FSH và Estradiol lặp lại) đã đủ tiêu chuẩn kết luận Đã mãn kinh để kê thuốc ức chế Aromatase (AI) đơn trị.',
      correctAnswer: false,
      explanation:
        'SAI. Vô kinh ≥ 12 tháng sau hóa trị đơn thuần KHÔNG đủ kết luận mãn kinh (đặc biệt ở BN < 40 tuổi) vì buồng trứng có thể phục hồi khi dùng AI đơn trị → phải định lượng FSH + Estradiol lặp lại. Ngoài ra KHÔNG thể xác định mãn kinh khi đang dùng OFS.',
    },
    {
      id: 'bst-c06',
      type: 'mcq',
      category: 'Sinh học Phân tử (NCCN BINV-A)',
      prompt:
        'Bệnh nhân ung thư vú có kết quả hóa mô miễn dịch ER dương tính ở 5% tế bào u, PR âm tính (<1%) và HER2 âm tính. Phân loại và lưu ý lâm sàng cốt lõi theo NCCN v2.2026 là gì?',
      options: [
        'Thuộc nhóm ER-low-positive (ER 1–10%), có đặc tính sinh học và hành xử lâm sàng gần giống bộ ba âm tính (TNBC)',
        'Thuộc nhóm Lòng ống A điển hình, tuyệt đối không bao giờ cần hóa trị',
        'Xếp vào nhóm HER2 dương tính không lòng ống',
        'Chống chỉ định hoàn toàn với hóa trị toàn thân',
      ],
      correctOption:
        'Thuộc nhóm ER-low-positive (ER 1–10%), có đặc tính sinh học và hành xử lâm sàng gần giống bộ ba âm tính (TNBC)',
      explanation:
        'NCCN v2.2026 BINV-A quy định ER ≥ 1% xếp HR(+), nhưng tách riêng mức ER 1–10% là ER-low-positive vì hành xử sinh học và tiên lượng gần giống TNBC, cần cân nhắc hóa trị/tân bổ trợ tương tự TNBC.',
    },
    {
      id: 'bst-c07',
      type: 'mcq',
      category: 'Phân loại St. Gallen 2015 (BYT QĐ 3128)',
      prompt:
        'Theo phân loại St. Gallen 2015 áp dụng trong Hướng dẫn Bộ Y tế Việt Nam (QĐ 3128/QĐ-BYT), tiêu chí phân biệt Lòng ống A với Lòng ống B (HER2−) là gì?',
      options: [
        'Lòng ống A: ER+, HER2−, Ki-67 thấp (≤ 10–14%) và PR cao (≥ 20%) · Lòng ống B (HER2−): Ki-67 cao (≥ 20–30%) hoặc PR thấp (< 20%)',
        'Lòng ống A bắt buộc phải có HER2 IHC 3+, còn Lòng ống B là HER2 âm tính',
        'Lòng ống A có ER < 1% và PR < 1%, còn Lòng ống B có ER > 50%',
        'Lòng ống A và Lòng ống B chỉ phân biệt bằng kích thước u lớn hay nhỏ hơn 2 cm',
      ],
      correctOption:
        'Lòng ống A: ER+, HER2−, Ki-67 thấp (≤ 10–14%) và PR cao (≥ 20%) · Lòng ống B (HER2−): Ki-67 cao (≥ 20–30%) hoặc PR thấp (< 20%)',
      explanation:
        'Trong thực hành tại Việt Nam khi chưa có xét nghiệm đa gen (Oncotype DX/MammaPrint), QĐ 3128/QĐ-BYT dùng tiêu chuẩn St. Gallen 2015: Lòng ống A (Ki-67 ≤ 10–14% & PR ≥ 20%) ưu tiên nội tiết, còn Lòng ống B (HER2−: Ki-67 ≥ 20–30% hoặc PR < 20%) cân nhắc Hóa trị → Nội tiết.',
    },
    {
      id: 'bst-c08',
      type: 'mcq',
      category: 'Phổ HER2 Giai đoạn IV (NCCN v2.2026)',
      prompt:
        'Ở ung thư vú giai đoạn IV HR+/HER2−, hai mức bộc lộ HER2 nào vẫn đủ điều kiện chỉ định thuốc kháng thể liên hợp T-DXd theo NCCN v2.2026?',
      options: [
        'HER2-low (IHC 1+ hoặc 2+/ISH−, Cat 1) và HER2-ultralow (IHC 0+, Other recommended)',
        'Chỉ duy nhất nhóm HER2 IHC 0 hoàn toàn (HER2-Null)',
        'Chỉ duy nhất nhóm HER2 IHC 3+ mà không bao gồm IHC 1+',
        'Mọi bệnh nhân bất kể IHC 0 hoàn toàn chưa từng dùng nội tiết',
      ],
      correctOption:
        'HER2-low (IHC 1+ hoặc 2+/ISH−, Cat 1) và HER2-ultralow (IHC 0+, Other recommended)',
      explanation:
        'NCCN v2.2026 phân chia HER2 âm tính thành 3 tầng: IHC 0 (HER2-Null), IHC 0+ (HER2-Ultralow) và IHC 1+ / 2+ ISH− (HER2-Low), trong đó HER2-low (Cat 1) và HER2-ultralow mở khóa chỉ định T-DXd ở GĐ IV.',
    },
    {
      id: 'bst-c09',
      type: 'true_false',
      category: 'Giai đoạn 0 — DCIS (TisN0M0)',
      prompt:
        'Ở bệnh nhân ung thư biểu mô thể ống tại chỗ Giai đoạn 0 (DCIS — TisN0M0), bắt buộc phải xét nghiệm HER2 để quyết định điều trị Trastuzumab bổ trợ.',
      correctAnswer: false,
      explanation:
        'SAI. Với DCIS đơn thuần (TisN0M0), KHÔNG cần xét nghiệm HER2 và không có chỉ định kháng HER2; chỉ cần xét nghiệm ER để cân nhắc điều trị nội tiết bổ trợ 5 năm cho DCIS ER(+).',
    },

    // === PHẦN 2: GĐ 0, TÂN BỔ TRỢ, BỔ TRỢ SỚM, HẬU NAC, NỘI TIẾT & CDK4/6i (bst-c10..bst-c25) ===
    {
      id: 'bst-c10',
      type: 'mcq',
      category: 'Giai đoạn 0 — Nội tiết DCIS ER(+)',
      prompt:
        'Phác đồ nội tiết bổ trợ sau phẫu thuật bảo tồn + xạ trị cho DCIS ER(+) theo NCCN v2.2026 (gồm cả tùy chọn khi không dung nạp Tamoxifen 20 mg) là gì?',
      options: [
        'Chưa mãn kinh: Tamoxifen 20 mg/ngày × 5 năm (tùy chọn liều thấp 5 mg/ngày hoặc 10 mg cách ngày × 3–5 năm theo TAM-01) · Đã mãn kinh: Tamoxifen hoặc AI × 5 năm',
        'Bắt buộc hóa trị ddAC × 4 chu kỳ rồi mới dùng Tamoxifen',
        'Chưa mãn kinh bắt buộc dùng Letrozole đơn trị không cần OFS',
        'Chỉ dùng Tamoxifen trong 6 tháng rồi ngừng hẳn',
      ],
      correctOption:
        'Chưa mãn kinh: Tamoxifen 20 mg/ngày × 5 năm (tùy chọn liều thấp 5 mg/ngày hoặc 10 mg cách ngày × 3–5 năm theo TAM-01) · Đã mãn kinh: Tamoxifen hoặc AI × 5 năm',
      explanation:
        'Nội tiết bổ trợ 5 năm (Cat 1 sau BCS+RT) giảm tái phát cùng bên và UTV đối bên ở DCIS ER(+). Ở đã mãn kinh ưu tiên AI nếu <60 tuổi hoặc có nguy cơ huyết khối; ở chưa mãn kinh có tùy chọn liều thấp BabyTam (TAM-01) nếu không dung nạp 20 mg.',
    },
    {
      id: 'bst-c11',
      type: 'mcq',
      category: 'Chỉ định Tân bổ trợ Bắt buộc (BINV-L & BYT 4.3.2)',
      prompt:
        'Nhóm tình huống nào sau đây có chỉ định BẮT BUỘC điều trị toàn thân tân bổ trợ (không mổ được ban đầu)?',
      options: [
        'Ung thư vú thể viêm (IBC — T4d), cT4, hạch nách dính/lớn (cN2), hoặc cN3',
        'Mọi bệnh nhân pT1a pN0 thể ống nhỏ ER+ đã mãn kinh',
        'Mọi trường hợp DCIS (TisN0M0) phát hiện qua tầm soát',
        'Ung thư vú thể nhầy đơn thuần 1,5 cm hạch âm tính',
      ],
      correctOption:
        'Ung thư vú thể viêm (IBC — T4d), cT4, hạch nách dính/lớn (cN2), hoặc cN3',
      explanation:
        'Tân bổ trợ là BẮT BUỘC ở nhóm không mổ được ban đầu (IBC T4d, cT4, cN2, cN3) và ƯU TIÊN ở HER2(+) hoặc TNBC từ ≥cT2 / ≥cN1 (cân nhắc từ cT1cN0), u lớn muốn bảo tồn, hoặc cN+ muốn chuyển cN0 để sinh thiết hạch cửa.',
    },
    {
      id: 'bst-c12',
      type: 'mcq',
      category: 'Tân bổ trợ TNBC GĐ II–III (KEYNOTE-522)',
      prompt:
        'Cấu trúc liều và chu kỳ chuẩn của phác đồ ưu tiên Cat 1 KEYNOTE-522 cho TNBC giai đoạn II–III theo NCCN v2.2026 là gì?',
      options: [
        'Tân bổ trợ (8 ck q21d): Pembro 200 + Paclitaxel 80 N1,8,15 + Carbo AUC 5 N1 (hoặc AUC 1,5 N1,8,15) × 4 ck → Pembro 200 + AC/EC × 4 ck → Phẫu thuật → Pembro 200 bổ trợ × 9 ck',
        'Chỉ truyền Pembrolizumab đơn trị 4 chu kỳ trước mổ không cần hóa trị',
        'Dùng 6 chu kỳ TCHP rồi duy trì Trastuzumab 1 năm',
        'Chỉ dùng 2 chu kỳ Paclitaxel + Pembrolizumab rồi ngừng hẳn sau mổ',
      ],
      correctOption:
        'Tân bổ trợ (8 ck q21d): Pembro 200 + Paclitaxel 80 N1,8,15 + Carbo AUC 5 N1 (hoặc AUC 1,5 N1,8,15) × 4 ck → Pembro 200 + AC/EC × 4 ck → Phẫu thuật → Pembro 200 bổ trợ × 9 ck',
      explanation:
        'KEYNOTE-522 là phác đồ chuẩn vàng Cat 1 cho TNBC GĐ II–III (bắt buộc G-CSF, theo dõi irAEs tuyến giáp/thượng thận/phổi/gan; Pembro bổ trợ có thể dùng 200 mg q21d × 9 ck hoặc 400 mg q6w). Nếu không có Pembro (BYT QĐ 3128): ddAC → Paclitaxel ± Carboplatin hoặc TC.',
    },
    {
      id: 'bst-c13',
      type: 'mcq',
      category: 'Bổ trợ HER2(+) Giai đoạn rất sớm (APT)',
      prompt:
        'Bệnh nhân HER2(+) sau phẫu thuật ngay có kết quả pT1b (0,8 cm) pN0. Phác đồ hóa trị + kháng HER2 xuống thang được ưu tiên hàng đầu là gì?',
      options: [
        'APT: Paclitaxel 80 mg/m² IV hàng tuần × 12 tuần + Trastuzumab (4 → 2 mg/kg/tuần, sau đó chuyển 6 mg/kg q21d đủ 1 năm)',
        'TAC × 6 chu kỳ phối hợp đồng thời Trastuzumab từ chu kỳ 1',
        'Chỉ theo dõi không dùng bất kỳ thuốc toàn thân nào dù HR âm tính',
        'T-DXd 5,4 mg/kg × 14 chu kỳ ngay từ đầu',
      ],
      correctOption:
        'APT: Paclitaxel 80 mg/m² IV hàng tuần × 12 tuần + Trastuzumab (4 → 2 mg/kg/tuần, sau đó chuyển 6 mg/kg q21d đủ 1 năm)',
      explanation:
        'APT (Paclitaxel 80 mg/m²/tuần × 12 tuần + Trastuzumab đủ 1 năm) có độc tính tim rất thấp và không cần G-CSF thường quy, là lựa chọn ưu tiên cho HER2+ pT1b pN0/N1mi (hoặc pT1a pN1mi / pT1c pN0 chọn lọc).',
    },
    {
      id: 'bst-c14',
      type: 'fill_blank',
      category: 'Bổ trợ HR+/HER2− Đã mãn kinh (Oncotype DX)',
      prompt:
        'Ở phụ nữ ĐÃ MÃN KINH mắc ung thư vú HR+/HER2− (pT1b–T3 hoặc pN1 1–3 hạch) làm xét nghiệm Oncotype DX 21 gen, ngưỡng điểm tái phát RS từ ≥ ______ trở lên chỉ định Hóa trị → Nội tiết (Cat 1), còn dưới ngưỡng này dùng Nội tiết đơn thuần.',
      inputMode: 'numeric',
      expectedNumber: 26,
      tolerance: 0,
      displayAnswer: '26',
      unit: 'điểm RS',
      placeholder: 'Nhập ngưỡng RS...',
      explanation:
        'Theo TAILORx & RxPONDER (NCCN v2.2026): phụ nữ đã mãn kinh pN0 hoặc pN1 (1–3 hạch) có RS < 26 an toàn dùng Nội tiết đơn thuần; RS ≥ 26 bắt buộc Hóa trị → Nội tiết (Cat 1).',
    },
    {
      id: 'bst-c15',
      type: 'fill_blank',
      category: 'Bổ trợ HR+/HER2− Chưa mãn kinh (Oncotype DX)',
      prompt:
        'Ở phụ nữ CHƯA MÃN KINH mắc ung thư vú HR+/HER2− pT1b–T3 pN0, điểm Oncotype DX RS ≤ ______ cho phép miễn hóa trị và điều trị Nội tiết ± OFS (trong khi khoảng 16–25 cân nhắc Hóa trị hoặc OFS + Tamoxifen/AI).',
      inputMode: 'numeric',
      expectedNumber: 15,
      tolerance: 0,
      displayAnswer: '15',
      unit: 'điểm RS',
      placeholder: 'Nhập ngưỡng RS...',
      explanation:
        'Ở phụ nữ chưa mãn kinh pN0: RS ≤ 15 → Nội tiết ± OFS; RS 16–25 → cân nhắc Hóa trị → Nội tiết ± OFS HOẶC OFS + Tamoxifen/AI; RS ≥ 26 → Hóa trị → Nội tiết ± OFS (Cat 1).',
    },
    {
      id: 'bst-c16',
      type: 'mcq',
      category: 'Thể Mô học Tiên lượng Tốt (BINV-11)',
      prompt:
        'Bệnh nhân nữ 58 tuổi mổ ung thư vú thể nhầy đơn thuần (>90% nhầy), HR+, HER2−, pT2 (3,2 cm) pN0. Khuyến cáo điều trị toàn thân chuẩn theo NCCN BINV-11 là gì?',
      options: [
        'Nội tiết bổ trợ đơn thuần (KHÔNG cần hóa trị; chỉ cân nhắc hóa trị khi có di căn hạch pN+)',
        'Bắt buộc hóa trị ddAC → Paclitaxel như thể ống xâm nhập độ 3',
        'Dùng phác đồ KEYNOTE-522 kèm Pembrolizumab bổ trợ',
        'Dùng TCHP × 6 chu kỳ',
      ],
      correctOption:
        'Nội tiết bổ trợ đơn thuần (KHÔNG cần hóa trị; chỉ cân nhắc hóa trị khi có di căn hạch pN+)',
      explanation:
        'Với các thể tiên lượng tốt HR+/HER2− (ống nhỏ, nhầy, mặt sàng đơn thuần >90%) và pN0/N1mi: <1 cm cân nhắc NT giảm nguy cơ, 1–2,9 cm cân nhắc NT, ≥3 cm chỉ định Nội tiết bổ trợ mà KHÔNG cần hóa trị.',
    },
    {
      id: 'bst-c17',
      type: 'mcq',
      category: 'Bổ trợ sau Tân bổ trợ HER2(+) — Cập nhật mới NCCN v2.2026',
      prompt:
        'Ở bệnh nhân HER2(+) còn u xâm nhập tồn dư sau tân bổ trợ thuộc nhóm NGUY CƠ TÁI PHÁT CAO (cT4/cN2–3 ban đầu HOẶC còn hạch ypN1–3), lựa chọn Cat 1 mới được bổ sung trong NCCN v2.2026 bên cạnh T-DM1 × 14 chu kỳ là gì?',
      options: [
        'Fam-trastuzumab deruxtecan-nxki (T-DXd) 5,4 mg/kg IV q21d × 14 chu kỳ (Cat 1)',
        'Lapatinib 1.000 mg/ngày × 6 chu kỳ',
        'Tiếp tục truyền Trastuzumab đơn chất 6 chu kỳ',
        'Capecitabine 6–8 chu kỳ không kèm kháng HER2',
      ],
      correctOption:
        'Fam-trastuzumab deruxtecan-nxki (T-DXd) 5,4 mg/kg IV q21d × 14 chu kỳ (Cat 1)',
      explanation:
        'NCCN v2.2026 (BINV-16) bổ sung T-DXd 5,4 mg/kg IV N1 q21d × 14 chu kỳ (Cat 1) cho HER2+ tồn dư nguy cơ tái phát cao (không mổ được ban đầu cT4/cN2–3 hoặc mổ được nhưng còn hạch ypN1–3) bên cạnh T-DM1 3,6 mg/kg × 14 chu kỳ (KATHERINE).',
    },
    {
      id: 'bst-c18',
      type: 'true_false',
      category: 'Bổ trợ sau Tân bổ trợ (BINV-16)',
      prompt:
        'Bệnh nhân HER2(+) sau điều trị tân bổ trợ có giải phẫu bệnh chỉ còn tồn dư DCIS đơn thuần (ypTis ypN0, không còn tế bào xâm nhập) vẫn phải nâng thang sang T-DM1 hoặc T-DXd × 14 chu kỳ.',
      correctAnswer: false,
      explanation:
        'SAI. Mục 3.4 quy định tiêu chuẩn "còn u tồn dư" (ypT1–4 hoặc ypN≥1) KHÔNG áp dụng cho tồn dư DCIS đơn thuần (ypTis). Bệnh nhân ypTis ypN0 được xếp nhóm pCR và chỉ cần hoàn tất đủ 1 năm Trastuzumab ± Pertuzumab (+ Nội tiết nếu HR+).',
    },
    {
      id: 'bst-c19',
      type: 'mcq',
      category: 'Nội tiết Bổ trợ Chưa mãn kinh & OFS (SOFT/TEXT)',
      prompt:
        'Về thời gian sử dụng và hiệu quả của liệu pháp ức chế buồng trứng (OFS) kết hợp AI ở phụ nữ chưa mãn kinh nguy cơ cao (<35t, G3, N+, đã hóa trị), nhận định nào đúng?',
      options: [
        'OFS tối ưu 5 năm (tối thiểu 2 năm: Goserelin 3,6 mg SC/4w, Leuprolide hoặc Triptorelin); SOFT/TEXT 15 năm cho DFS 73,5% (OFS+AI) vs 70,5% (OFS+Tam) vs 67,0% (Tam đơn)',
        'Chỉ cần tiêm OFS trong 3 tháng đầu rồi chuyển sang AI đơn trị ngay dù còn kinh',
        'OFS + AI thua kém Tamoxifen đơn thuần ở mọi chỉ số sống còn',
        'Nếu ngừng OFS mà bệnh nhân vẫn còn kinh thì tiếp tục uống AI đơn trị bình thường',
      ],
      correctOption:
        'OFS tối ưu 5 năm (tối thiểu 2 năm: Goserelin 3,6 mg SC/4w, Leuprolide hoặc Triptorelin); SOFT/TEXT 15 năm cho DFS 73,5% (OFS+AI) vs 70,5% (OFS+Tam) vs 67,0% (Tam đơn)',
      explanation:
        'SOFT/TEXT 15 năm khẳng định ưu thế của OFS + AI (DFS 73,5%) ở nhóm nguy cơ cao. OFS dùng tối ưu 5 năm (tối thiểu 2 năm); lưu ý nếu ngừng OFS mà bệnh nhân vẫn còn kinh thì CHỈ được dùng Tamoxifen (không dùng AI đơn trị).',
    },
    {
      id: 'bst-c20',
      type: 'fill_blank',
      category: 'CDK4/6i Bổ trợ — Ribociclib (NATALEE)',
      prompt:
        'Trong điều trị bổ trợ HR+/HER2− theo phác đồ NATALEE (uống N1–21, chu kỳ 28 ngày × 3 năm phối hợp AI ± OFS), liều chuẩn của Ribociclib là ______ mg/ngày.',
      inputMode: 'numeric',
      expectedNumber: 400,
      tolerance: 0,
      displayAnswer: '400',
      unit: 'mg/ngày',
      placeholder: 'Nhập số mg...',
      explanation:
        'Ribociclib bổ trợ (NATALEE) dùng liều 400 mg PO × 1 lần/ngày (N1–21, q28d × 3 năm + AI ± OFS) — thấp hơn liều di căn 600 mg/ngày để tối ưu dung nạp dài hạn.',
    },
    {
      id: 'bst-c21',
      type: 'true_false',
      category: 'CDK4/6i — So sánh Liều Bổ trợ vs Di căn',
      prompt:
        'Liều uống chuẩn của Ribociclib trong điều trị bổ trợ ung thư vú sớm (NATALEE) giống hệt liều điều trị giai đoạn IV di căn là 600 mg/ngày.',
      correctAnswer: false,
      explanation:
        'SAI! Đây là bẫy lâm sàng rất dễ nhầm: Ribociclib giai đoạn IV di căn là 600 mg PO × 1 lần/ngày (N1–21, q28d), trong khi Ribociclib bổ trợ (NATALEE) chỉ dùng 400 mg PO × 1 lần/ngày (N1–21, q28d × 3 năm)!',
    },
    {
      id: 'bst-c22',
      type: 'mcq',
      category: 'CDK4/6i Bổ trợ — monarchE vs NATALEE (BINV-K)',
      prompt:
        'So sánh tiêu chí chỉ định giữa Abemaciclib bổ trợ (monarchE — 2 năm) và Ribociclib bổ trợ (NATALEE — 3 năm) theo NCCN v2.2026:',
      options: [
        'Abemaciclib cần ≥4 hạch (+) HOẶC 1–3 hạch (+) kèm G3 hoặc u ≥5 cm · Ribociclib phủ bất kỳ hạch đại thể (+) HOẶC N0 có u >5 cm hoặc u 2–5 cm kèm G3 / G2 + (nguy cơ gen cao hoặc Ki-67 ≥20%)',
        'Cả hai thuốc chỉ dùng cho bệnh nhân có ≥10 hạch dương tính',
        'Abemaciclib phủ cả pT1aN0 G1 còn Ribociclib chỉ phủ pN2–3',
        'Abemaciclib uống trong 3 năm còn Ribociclib uống trong 6 tháng',
      ],
      correctOption:
        'Abemaciclib cần ≥4 hạch (+) HOẶC 1–3 hạch (+) kèm G3 hoặc u ≥5 cm · Ribociclib phủ bất kỳ hạch đại thể (+) HOẶC N0 có u >5 cm hoặc u 2–5 cm kèm G3 / G2 + (nguy cơ gen cao hoặc Ki-67 ≥20%)',
      explanation:
        'monarchE (Abemaciclib 150 mg × 2/ngày × 2 năm + NT) yêu cầu hạch nách (+); NATALEE (Ribociclib 400 mg × 3 năm + AI ± OFS) mở rộng sang cả N0 nguy cơ cao (u >5 cm hoặc 2–5 cm kèm G3 / G2 + Ki-67 ≥20% / nguy cơ gen cao). Lưu ý thận trọng VTE khi phối hợp Abemaciclib + Tamoxifen.',
    },
    {
      id: 'bst-c23',
      type: 'mcq',
      category: 'Bisphosphonate Bổ trợ (NCCN & BYT)',
      prompt:
        'Đối tượng và phác đồ chuẩn cho chỉ định Bisphosphonate bổ trợ nhằm giảm nguy cơ di căn xương trong ung thư vú giai đoạn sớm là gì?',
      options: [
        'Phụ nữ ĐÃ MÃN KINH (tự nhiên hoặc nhân tạo do OFS) có nguy cơ tái phát cao: Zoledronic acid 4 mg IV mỗi 6 tháng hoặc Clodronate uống trong 3–5 năm',
        'Bắt buộc tiêm Denosumab 120 mg hàng tuần cho mọi phụ nữ chưa mãn kinh',
        'Zoledronic acid 4 mg IV mỗi 2 tuần suốt đời cho cả DCIS',
        'Không có bất kỳ vai trò nào của Bisphosphonate ở giai đoạn sớm',
      ],
      correctOption:
        'Phụ nữ ĐÃ MÃN KINH (tự nhiên hoặc nhân tạo do OFS) có nguy cơ tái phát cao: Zoledronic acid 4 mg IV mỗi 6 tháng hoặc Clodronate uống trong 3–5 năm',
      explanation:
        'Cân nhắc Zoledronic acid 4 mg IV mỗi 6 tháng hoặc Clodronate uống trong 3–5 năm cho phụ nữ đã mãn kinh (tự nhiên hoặc nhân tạo do OFS) có nguy cơ tái phát cao để giảm di căn xương.',
    },
    {
      id: 'bst-c24',
      type: 'mcq',
      category: 'Bổ trợ Tăng cường HER2+ — Neratinib',
      prompt:
        'Để giảm thiểu độc tính tiêu chảy khi bắt đầu dùng Neratinib bổ trợ tăng cường (1 năm sau Trastuzumab ở HR+/HER2+ nguy cơ cao), lịch tăng liều chu kỳ 1 chuẩn là gì?',
      options: [
        'Tăng liều bậc thang chu kỳ 1: 120 mg → 160 mg → 240 mg/ngày, sau đó duy trì 240 mg/ngày × 12 chu kỳ',
        'Khởi đầu ngay 480 mg/ngày rồi giảm xuống 120 mg/ngày',
        'Truyền tĩnh mạch 240 mg mỗi 3 tuần',
        'Chỉ uống 1 tuần mỗi tháng',
      ],
      correctOption:
        'Tăng liều bậc thang chu kỳ 1: 120 mg → 160 mg → 240 mg/ngày, sau đó duy trì 240 mg/ngày × 12 chu kỳ',
      explanation:
        'Lịch tăng liều chu kỳ 1 (120 → 160 → 240 mg/ngày) giúp bệnh nhân dung nạp tốt hơn rõ rệt trước khi duy trì 240 mg/ngày đủ 12 chu kỳ.',
    },
    {
      id: 'bst-c25',
      type: 'true_false',
      category: 'Dạng Bào chế Kháng HER2 (Mục 6.1)',
      prompt:
        'Trastuzumab tiêm dưới da liều cố định (600 mg SC mỗi 21 ngày) có thể dùng thay thế trực tiếp cho T-DM1 hoặc T-DXd trong điều trị bổ trợ tồn dư sau tân bổ trợ.',
      correctAnswer: false,
      explanation:
        'SAI. Trastuzumab 600 mg SC q21d chỉ thay thế cho Trastuzumab tĩnh mạch (8→6 mg/kg q21d), TUYỆT ĐỐI KHÔNG thay thế cho các thuốc kháng thể liên hợp ADC như T-DM1 hay T-DXd.',
    },

    // === PHẦN 3: GIAI ĐOẠN IV (DI CĂN) & THƯ VIỆN PHÁC ĐỒ / LIỀU THUỐC (bst-c26..bst-c40) ===
    {
      id: 'bst-c26',
      type: 'fill_blank',
      category: 'Bước 0 — Thuốc Biến đổi Xương Di căn Xương (Cat 1)',
      prompt:
        'Ở Bước 0 áp dụng cho MỌI phân nhóm ung thư vú giai đoạn IV có di căn xương (Cat 1), lịch truyền tối ưu theo NCCN của Zoledronic acid 4 mg IV là mỗi ______ tuần (hoặc mỗi 4 tuần; kèm Calci 1.200–1.500 mg, Vitamin D3 400–800 IU & khám răng phòng ONJ).',
      inputMode: 'numeric',
      expectedNumber: 12,
      tolerance: 0,
      displayAnswer: '12',
      unit: 'tuần',
      placeholder: 'Nhập số tuần...',
      explanation:
        'Bước 0 cho di căn xương (Cat 1): Zoledronic acid 4 mg IV mỗi 12 tuần (lịch tối ưu NCCN) hoặc mỗi 4 tuần; Pamidronate 90 mg IV mỗi 4–12 tuần; hoặc Denosumab 120 mg SC mỗi 4 tuần — kèm Calci, Vitamin D3 và khám nha khoa phòng ONJ.',
    },
    {
      id: 'bst-c27',
      type: 'mcq',
      category: 'HR+/HER2− Di căn Bước 1 — Đột phá Mới NCCN v2.2026',
      prompt:
        'Bệnh nhân HR+/HER2− tái phát di căn trong vòng ≤ 12 tháng sau nội tiết bổ trợ (không khủng hoảng tạng) và mang đột biến PIK3CA(+). Phác đồ Cat 1 mới trong NCCN v2.2026 là gì?',
      options: [
        'Fulvestrant 500 mg IM + Inavolisib 9 mg PO/ngày + Palbociclib 125 mg (N1–21, q28d)',
        'Tamoxifen 20 mg/ngày đơn trị',
        'Pembrolizumab 200 mg + Sacituzumab govitecan',
        'TCHP × 6 chu kỳ',
      ],
      correctOption:
        'Fulvestrant 500 mg IM + Inavolisib 9 mg PO/ngày + Palbociclib 125 mg (N1–21, q28d)',
      explanation:
        'Mục 5.1 & 6.3 (NCCN v2.2026): Với HR+/HER2− tái phát ≤ 12 tháng sau nội tiết bổ trợ có đột biến PIK3CA(+), phác đồ 3 thuốc Fulvestrant + Inavolisib 9 mg/ngày + Palbociclib 125 mg là lựa chọn Cat 1 Preferred mới (nhớ theo dõi chặt Glucose đói & HbA1c!).',
    },
    {
      id: 'bst-c28',
      type: 'mcq',
      category: 'HR+/HER2− Bước 2+ — Liều Capivasertib (PIK3CA/AKT1/PTEN)',
      prompt:
        'Liều dùng và lịch uống ngắt quãng đặc trưng của Capivasertib (phối hợp Fulvestrant cho đột biến PIK3CA, AKT1 hoặc mất PTEN — Cat 1) là gì?',
      options: [
        '400 mg PO × 2 lần/ngày theo lịch 4 ngày uống / 3 ngày nghỉ (Ngày 1–4, 8–11, 15–18, 22–25)',
        '300 mg PO × 1 lần/ngày liên tục không nghỉ',
        '10 mg PO × 1 lần/ngày liên tục',
        '400 mg IV mỗi 21 ngày',
      ],
      correctOption:
        '400 mg PO × 2 lần/ngày theo lịch 4 ngày uống / 3 ngày nghỉ (Ngày 1–4, 8–11, 15–18, 22–25)',
      explanation:
        'Capivasertib (pan-AKT inhibitor) uống 400 mg × 2 lần/ngày theo chu kỳ 4 ngày uống / 3 ngày nghỉ kết hợp Fulvestrant 500 mg IM, áp dụng cho cả 3 bất thường PIK3CA, AKT1 hoặc mất PTEN (còn Alpelisib 300 mg/ngày liên tục chỉ cho PIK3CA).',
    },
    {
      id: 'bst-c29',
      type: 'mcq',
      category: 'HR+/HER2− Bước 2+ — SERD Đường uống (Đột biến ESR1)',
      prompt:
        'Bệnh nhân HR+/HER2− di căn tiến triển sau AI ± CDK4/6i phát hiện đột biến ESR1 trên xét nghiệm ctDNA. Cặp thuốc SERD đường uống và liều chuẩn theo NCCN v2.2026 là gì?',
      options: [
        'Elacestrant 345 mg PO/ngày HOẶC Imlunestrant 400 mg PO/ngày (± Abemaciclib 150 mg × 2/ngày — mới 2026)',
        'Talazoparib 1 mg/ngày HOẶC Olaparib 300 mg × 2/ngày',
        'Lapatinib 1.250 mg/ngày HOẶC Neratinib 240 mg/ngày',
        'Exemestane 25 mg đơn trị',
      ],
      correctOption:
        'Elacestrant 345 mg PO/ngày HOẶC Imlunestrant 400 mg PO/ngày (± Abemaciclib 150 mg × 2/ngày — mới 2026)',
      explanation:
        'Với đột biến ESR1 (ưu tiên xét nghiệm ctDNA), NCCN v2.2026 khuyến cáo SERD đường uống: Elacestrant 345 mg/ngày hoặc Imlunestrant 400 mg/ngày (đơn trị hoặc phối hợp Abemaciclib 150 mg × 2/ngày).',
    },
    {
      id: 'bst-c30',
      type: 'mcq',
      category: 'Thư viện Liều — Fulvestrant (Mục 6.3)',
      prompt:
        'Lịch tiêm bắp chuẩn (kèm liều nạp chu kỳ đầu) của Fulvestrant trong điều trị ung thư vú HR(+) giai đoạn IV là gì?',
      options: [
        '500 mg IM vào Ngày 1 và Ngày 15 (chu kỳ 1), sau đó 500 mg IM vào Ngày 1 mỗi 28 ngày',
        '250 mg uống hàng ngày liên tục',
        '500 mg IV mỗi 14 ngày liên tục',
        '500 mg IM duy nhất 1 lần mỗi 12 tuần',
      ],
      correctOption:
        '500 mg IM vào Ngày 1 và Ngày 15 (chu kỳ 1), sau đó 500 mg IM vào Ngày 1 mỗi 28 ngày',
      explanation:
        'Fulvestrant cần mũi nạp 500 mg IM vào Ngày 1 và Ngày 15 của chu kỳ 1 để đạt nồng độ ổn định nhanh, sau đó duy trì 500 mg IM mỗi 28 ngày.',
    },
    {
      id: 'bst-c31',
      type: 'mcq',
      category: 'TNBC Di căn Bước 1 (PD-L1 CPS ≥ 10 & BYT QĐ 3128)',
      prompt:
        'Đối với mTNBC Bước 1 có PD-L1 dương tính, so sánh lựa chọn ưu tiên Cat 1 trong NCCN v2.2026 với Hướng dẫn BYT QĐ 3128:',
      options: [
        'NCCN (CPS ≥ 10): Hóa trị (nab-Pac/Pac/Carbo+Gem) + Pembrolizumab HOẶC Sacituzumab govitecan + Pembrolizumab (mới 2026) · BYT (IC ≥ 1%): Atezolizumab 840 mg N1,15 + nab-Paclitaxel 100 mg/m² N1,8,15',
        'NCCN cấm hoàn toàn miễn dịch ở mTNBC còn BYT bắt buộc dùng Pembrolizumab đơn trị',
        'Cả NCCN và BYT chỉ dùng Tamoxifen cho mTNBC PD-L1 dương tính',
        'Chỉ được dùng Pembrolizumab nếu bệnh nhân có đột biến PIK3CA',
      ],
      correctOption:
        'NCCN (CPS ≥ 10): Hóa trị (nab-Pac/Pac/Carbo+Gem) + Pembrolizumab HOẶC Sacituzumab govitecan + Pembrolizumab (mới 2026) · BYT (IC ≥ 1%): Atezolizumab 840 mg N1,15 + nab-Paclitaxel 100 mg/m² N1,8,15',
      explanation:
        'NCCN v2.2026 dùng mốc PD-L1 CPS ≥ 10 (22C3) cho Pembrolizumab + Hóa trị hoặc SG + Pembrolizumab (Cat 1 mới 2026); trong khi BYT QĐ 3128 ghi nhận Atezolizumab 840 mg N1,15 + nab-Paclitaxel 100 mg/m² N1,8,15 (q28d) cho PD-L1 IC ≥ 1%.',
    },
    {
      id: 'bst-c32',
      type: 'mcq',
      category: 'TNBC Di căn Bước 1 (PD-L1 CPS < 10, Không gBRCA)',
      prompt:
        'Ở mTNBC Bước 1 có PD-L1 CPS < 10 và KHÔNG có đột biến gBRCA1/2, hai thuốc kháng thể liên hợp (ADC) mới được NCCN v2.2026 đưa lên lựa chọn Preferred ngay Bước 1 là gì?',
      options: [
        'Sacituzumab govitecan (10 mg/kg N1,8 q21d — Cat 1 Preferred) và Datopotamab deruxtecan / Dato-DXd (6 mg/kg N1 q21d — Preferred)',
        'T-DM1 (3,6 mg/kg) và Pertuzumab (840→420 mg)',
        'Alpelisib (300 mg) và Elacestrant (345 mg)',
        'Everolimus (10 mg) và Neratinib (240 mg)',
      ],
      correctOption:
        'Sacituzumab govitecan (10 mg/kg N1,8 q21d — Cat 1 Preferred) và Datopotamab deruxtecan / Dato-DXd (6 mg/kg N1 q21d — Preferred)',
      explanation:
        'NCCN v2.2026 xếp Sacituzumab govitecan (Cat 1 Preferred) và Datopotamab deruxtecan (Preferred) lên Bước 1 mTNBC CPS < 10 không gBRCA1/2, bên cạnh hóa trị toàn thân (BYT ưu tiên đơn hóa chất tuần tự).',
    },
    {
      id: 'bst-c33',
      type: 'mcq',
      category: 'HER2(+) Di căn Bước 1 — Cập nhật NCCN v2.2026',
      prompt:
        'Trong điều trị Bước 1 HER2(+) di căn theo NCCN v2.2026, điểm cập nhật mới cho giai đoạn duy trì nhóm HR+/HER2+ và lựa chọn bước 1 mới (DESTINY-Breast09) là gì?',
      options: [
        'Sau Taxane + HP: nếu HR+/HER2+ bổ sung AI ± Palbociclib vào giai đoạn duy trì HP · Lựa chọn mới 2026 (Other recommended): T-DXd + Pertuzumab (DESTINY-Breast09)',
        'Ngừng hoàn toàn Pertuzumab và Trastuzumab sau 3 chu kỳ đầu tiên',
        'Phối hợp Doxorubicin + Trastuzumab + Pertuzumab làm bước 1 chuẩn',
        'Chỉ dùng Lapatinib đơn trị cho mọi bệnh nhân HER2+ bước 1',
      ],
      correctOption:
        'Sau Taxane + HP: nếu HR+/HER2+ bổ sung AI ± Palbociclib vào giai đoạn duy trì HP · Lựa chọn mới 2026 (Other recommended): T-DXd + Pertuzumab (DESTINY-Breast09)',
      explanation:
        'NCCN v2.2026 giữ Docetaxel (Cat 1) hoặc Paclitaxel + Pertuzumab + Trastuzumab → duy trì HP (bổ sung AI ± Palbociclib nếu HR+), thêm lựa chọn T-DXd + Pertuzumab (DESTINY-Breast09), và cân nhắc T-DXd ngay bước 1 nếu tái phát nhanh (≤6m sau bổ trợ / ≤12m sau Pertuzumab).',
    },
    {
      id: 'bst-c34',
      type: 'mcq',
      category: 'HER2(+) Di căn Bước 2/3 — Di căn Não/CNS Tiến triển',
      prompt:
        'Phác đồ nào được ưu tiên SỐ 1 (Cat 1 Preferred) ở bệnh nhân HER2(+) giai đoạn IV tiến triển có DI CĂN NÃO / CNS hoạt động, kèm đúng liều chuẩn của 3 thuốc?',
      options: [
        'Tucatinib 300 mg PO × 2/ngày (N1–21) + Capecitabine 1.000 mg/m² PO × 2/ngày (N1–14) + Trastuzumab 8 → 6 mg/kg IV q21d',
        'Lapatinib 1.000 mg/ngày đơn trị',
        'Eribulin 1,4 mg/m² đơn trị',
        'Docetaxel 100 mg/m² + Cyclophosphamide 600 mg/m²',
      ],
      correctOption:
        'Tucatinib 300 mg PO × 2/ngày (N1–21) + Capecitabine 1.000 mg/m² PO × 2/ngày (N1–14) + Trastuzumab 8 → 6 mg/kg IV q21d',
      explanation:
        'Tucatinib + Capecitabine + Trastuzumab là lựa chọn Cat 1 Preferred hàng đầu khi có di căn não/CNS tiến triển ở HER2(+) mBC (bên cạnh T-DXd Cat 1 Preferred ở Bước 2 nói chung và T-DM1 theo BYT QĐ 3128).',
    },
    {
      id: 'bst-c35',
      type: 'fill_blank',
      category: 'Hiệu chỉnh Liều theo Tuổi — CMF (BYT QĐ 3128)',
      prompt:
        'Trong phác đồ hóa trị CMF cổ điển (Cyclophosphamide PO + Methotrexate IV + 5-FU IV), Hướng dẫn BYT QĐ 3128 quy định giảm liều Methotrexate (40 → 30 mg/m²) và 5-FU (600 → 400 mg/m²) ở bệnh nhân có tuổi > ______ tuổi.',
      inputMode: 'numeric',
      expectedNumber: 60,
      tolerance: 0,
      displayAnswer: '60',
      unit: 'tuổi',
      placeholder: 'Nhập mốc tuổi...',
      explanation:
        'Mục 1 & Mục 6.1: Phác đồ CMF (Cyclo 100 mg/m² PO N1–14 + MTX 40 + 5-FU 600 IV N1,8 q28d × 6) giảm MTX xuống 30 mg/m² và 5-FU xuống 400 mg/m² khi tuổi > 60 theo BYT QĐ 3128.',
    },
    {
      id: 'bst-c36',
      type: 'fill_blank',
      category: 'Thư viện Liều ADC — T-DM1 (Mục 6.1 & 6.2)',
      prompt:
        'Liều chuẩn truyền tĩnh mạch mỗi 21 ngày của Ado-trastuzumab emtansine (T-DM1) là ______ mg/kg (khác với T-DXd là 5,4 mg/kg).',
      inputMode: 'numeric',
      expectedNumber: 3.6,
      tolerance: 0.05,
      displayAnswer: '3,6',
      unit: 'mg/kg',
      placeholder: 'VD: 3,6',
      explanation:
        'Cần phân biệt chính xác liều theo cân nặng của 4 ADC: T-DM1 = 3,6 mg/kg q21d · T-DXd = 5,4 mg/kg q21d · Dato-DXd = 6 mg/kg q21d · Sacituzumab govitecan = 10 mg/kg N1,8 q21d.',
    },
    {
      id: 'bst-c37',
      type: 'fill_blank',
      category: 'Thư viện Liều ADC — Sacituzumab govitecan',
      prompt:
        'Liều chuẩn của Sacituzumab govitecan (SG) truyền tĩnh mạch vào Ngày 1 và Ngày 8 của chu kỳ 21 ngày là ______ mg/kg.',
      inputMode: 'numeric',
      expectedNumber: 10,
      tolerance: 0,
      displayAnswer: '10',
      unit: 'mg/kg',
      placeholder: 'Nhập mg/kg...',
      explanation:
        'Sacituzumab govitecan dùng liều 10 mg/kg IV Ngày 1 và Ngày 8 mỗi 21 ngày (đơn trị hoặc kết hợp Pembrolizumab 200 mg N1 ở mTNBC Bước 1 CPS ≥ 10).',
    },
    {
      id: 'bst-c38',
      type: 'mcq',
      category: 'Đích Hiếm Tissue-Agnostic — Selpercatinib (RET)',
      prompt:
        'Ở bệnh nhân ung thư vú di căn có dung hợp gen hiếm RET, cách phân tầng liều Selpercatinib đường uống theo cân nặng chính xác là gì?',
      options: [
        '120 mg × 2 lần/ngày nếu cân nặng < 50 kg · 160 mg × 2 lần/ngày nếu cân nặng ≥ 50 kg',
        '100 mg × 2 lần/ngày cố định cho mọi cân nặng',
        '600 mg × 1 lần/ngày cố định cho mọi cân nặng',
        '5,4 mg/kg truyền tĩnh mạch mỗi 21 ngày',
      ],
      correctOption:
        '120 mg × 2 lần/ngày nếu cân nặng < 50 kg · 160 mg × 2 lần/ngày nếu cân nặng ≥ 50 kg',
      explanation:
        'Mục 6.3 (BINV-Q 14): Selpercatinib phân liều theo mốc 50 kg (< 50 kg dùng 120 mg × 2/ngày; ≥ 50 kg dùng 160 mg × 2/ngày). Trong khi đó dung hợp NTRK dùng Larotrectinib 100 mg × 2, Entrectinib 600 mg/ngày hoặc Repotrectinib 160 mg → 160 mg × 2.',
    },
    {
      id: 'bst-c39',
      type: 'mcq',
      category: 'Hóa trị Giai đoạn IV — Capecitabine Lịch Cố định (NCCN 2026)',
      prompt:
        'Bên cạnh lịch chuẩn 1.000–1.250 mg/m² × 2/ngày (N1–14, q21d), lịch uống cố định thay thế của Capecitabine được cập nhật trong NCCN 2026 (Mục 6.2) giúp giảm độc tính bàn tay–bàn chân là gì?',
      options: [
        'Liều cố định 1.500 mg × 2 lần/ngày theo lịch 7 ngày uống / 7 ngày nghỉ',
        'Liều cố định 3.000 mg × 2 lần/ngày liên tục 28 ngày không nghỉ',
        '500 mg × 1 lần/tuần duy nhất',
        'Truyền tĩnh mạch 1.500 mg mỗi 3 tuần',
      ],
      correctOption:
        'Liều cố định 1.500 mg × 2 lần/ngày theo lịch 7 ngày uống / 7 ngày nghỉ',
      explanation:
        'NCCN 2026 bổ sung lịch Capecitabine cố định 1.500 mg × 2 lần/ngày (7 ngày uống / 7 ngày nghỉ) bên cạnh lịch BSA cổ điển 1.000–1.250 mg/m² × 2 (N1–14, q21d).',
    },
    {
      id: 'bst-c40',
      type: 'mcq',
      category: 'Thư viện Liều — Kháng HER2 Chu kỳ 21 ngày',
      prompt:
        'Liều nạp (Chu kỳ 1) và liều duy trì (Chu kỳ 2+) chuẩn khi truyền tĩnh mạch mỗi 21 ngày của Pertuzumab và Trastuzumab lần lượt là:',
      options: [
        'Pertuzumab: 840 mg → 420 mg (liều cố định) · Trastuzumab: 8 mg/kg → 6 mg/kg (theo cân nặng)',
        'Pertuzumab: 8 mg/kg → 6 mg/kg · Trastuzumab: 840 mg → 420 mg',
        'Pertuzumab: 420 mg cố định từ C1 · Trastuzumab: 2 mg/kg mỗi 21 ngày',
        'Cả hai đều tính theo diện tích da BSA (mg/m²)',
      ],
      correctOption:
        'Pertuzumab: 840 mg → 420 mg (liều cố định) · Trastuzumab: 8 mg/kg → 6 mg/kg (theo cân nặng)',
      explanation:
        'Pertuzumab truyền liều cố định 840 mg (C1) → 420 mg (C2+) q21d; Trastuzumab tĩnh mạch tính theo cân nặng 8 mg/kg (C1) → 6 mg/kg (C2+) q21d (hoặc 4 → 2 mg/kg/tuần; dạng SC cố định 600 mg q21d).',
    },

    // === PHẦN 4: THAI KỲ PREG-1/2, NAM GIỚI BINV-J & 7 LUẬT AN TOÀN CỨNG (bst-c41..bst-c50) ===
    {
      id: 'bst-c41',
      type: 'fill_blank',
      category: 'Thai kỳ (PREG-1/2 & BYT) — Mốc Ngừng Hóa trị',
      prompt:
        'Ở phụ nữ mang thai mắc ung thư vú đang điều trị hóa trị an toàn trong Quý 2 và đầu Quý 3 (AC/FAC, Paclitaxel hàng tuần tính theo cân nặng thực), BẮT BUỘC ngừng hóa trị sau tuần thai thứ ______ (hoặc cách ngày sinh dự kiến ≥ 3 tuần) để tránh giảm bạch cầu và chảy máu khi sinh.',
      inputMode: 'numeric',
      expectedNumber: 35,
      tolerance: 0,
      displayAnswer: '35',
      unit: 'tuần',
      placeholder: 'Nhập số tuần thai...',
      explanation:
        'Nhánh PREG-1/2 & BYT: Quý 1 cấm hóa trị; Quý 2–3 (≤ 35 tuần) hóa trị chuẩn theo cân nặng thực; NGỪNG hóa trị sau tuần 35 (hoặc ≥ 3 tuần trước dự sinh).',
    },
    {
      id: 'bst-c42',
      type: 'mcq',
      category: 'Thai kỳ (PREG-1/2) — Dự phòng Chống nôn',
      prompt:
        'Khi kê thuốc chống nôn cho thai phụ đang hóa trị AC ở Quý 2, nhóm thuốc nào BỊ CHỐNG CHỈ ĐỊNH và các thuốc nào được ưu tiên an toàn hơn?',
      options: [
        'CHỐNG CHỈ ĐỊNH nhóm đối kháng NK1 (NK1i) và tránh Dexamethasone · Ưu tiên Ondansetron, Metoclopramide và Methylprednisolone / Prednisolone',
        'Ưu tiên Aprepitant (NK1i) + Dexamethasone liều cao',
        'Cấm tất cả thuốc chống nôn kể cả Ondansetron và Metoclopramide',
        'Dùng Tamoxifen phối hợp NK1i để chống nôn',
      ],
      correctOption:
        'CHỐNG CHỈ ĐỊNH nhóm đối kháng NK1 (NK1i) và tránh Dexamethasone · Ưu tiên Ondansetron, Metoclopramide và Methylprednisolone / Prednisolone',
      explanation:
        'Mục 7.1: Trong thai kỳ cấm chống nôn NK1i và tránh Dexamethasone (vì qua nhau thai mạnh hơn); ưu tiên Ondansetron, Metoclopramide và Methylprednisolone/Prednisolone.',
    },
    {
      id: 'bst-c43',
      type: 'true_false',
      category: 'Thai kỳ (PREG-1/2) — Chống chỉ định Tuyệt đối',
      prompt:
        'Thai phụ đang ở tuần thứ 22 (Quý 2) mắc ung thư vú HER2(+) có thể phối hợp truyền Trastuzumab cùng Paclitaxel hàng tuần một cách an toàn cho thai nhi.',
      correctAnswer: false,
      explanation:
        'SAI — CHỐNG CHỈ ĐỊNH TUYỆT ĐỐI SUỐT THAI KỲ! Tất cả thuốc kháng HER2, Nội tiết (Tamoxifen, AI, GnRH), CDK4/6i, ADC, PARPi, Miễn dịch và Xạ trị đều bị cấm hoàn toàn suốt thai kỳ — phải trì hoãn toàn bộ đến sau sinh.',
    },
    {
      id: 'bst-c44',
      type: 'true_false',
      category: 'Ung thư vú ở Nam giới (NCCN BINV-J & BYT)',
      prompt:
        'Trong ung thư vú ở nam giới (BINV-J), nội tiết bổ trợ ưu tiên Tamoxifen 5–10 năm; nếu chống chỉ định Tamoxifen thì phải dùng GnRH agonist phối hợp AI và CẤM tuyệt đối dùng AI đơn trị.',
      correctAnswer: true,
      explanation:
        'ĐÚNG. Nam giới dùng AI đơn trị không ức chế đủ estrogen từ tinh hoàn → BẮT BUỘC ưu tiên Tamoxifen 5–10 năm, hoặc GnRH agonist + AI nếu chống chỉ định Tamoxifen (ở GĐ IV khi dùng AI cũng ưu tiên kèm GnRH agonist; đo mật độ xương mỗi 2 năm).',
    },
    {
      id: 'bst-c45',
      type: 'true_false',
      category: 'An toàn Tim mạch — Kháng HER2 & Anthracycline',
      prompt:
        'Có thể truyền đồng thời Doxorubicin (Anthracycline) cùng lúc với Trastuzumab và Pertuzumab trong cùng một chu kỳ tân bổ trợ để tối đa hóa tỷ lệ pCR.',
      correctAnswer: false,
      explanation:
        'SAI — CẢNH BÁO ĐỎ ĐỘC TÍNH TIM MẠCH! Tuyệt đối KHÔNG dùng đồng thời Anthracycline với Trastuzumab/Pertuzumab (chỉ dùng tuần tự: hết pha AC mới bắt đầu pha Taxane + H ± P). Bắt buộc đo LVEF trước điều trị và mỗi 3 tháng khi dùng kháng HER2.',
    },
    {
      id: 'bst-c46',
      type: 'mcq',
      category: 'Trình tự Phối hợp với Xạ trị (NCCN BINV-I 2)',
      prompt:
        'Theo NCCN BINV-I 2 về trình tự phối hợp thuốc toàn thân với xạ trị bổ trợ, sắp xếp nào sau đây là CHÍNH XÁC?',
      options: [
        'Capecitabine & Olaparib dùng SAU xạ trị · Abemaciclib/Ribociclib dùng SAU phẫu thuật, hóa trị & xạ trị · Kháng HER2 & CMF dùng được song song xạ trị',
        'Capecitabine, Olaparib và Abemaciclib đều phải uống đồng thời trong lúc đang xạ trị vú',
        'Trastuzumab bị cấm tuyệt đối không được truyền trong lúc xạ trị',
        'ddAC và TAC là 2 phác đồ hóa trị an toàn nhất để truyền song song xạ trị thành ngực',
      ],
      correctOption:
        'Capecitabine & Olaparib dùng SAU xạ trị · Abemaciclib/Ribociclib dùng SAU phẫu thuật, hóa trị & xạ trị · Kháng HER2 & CMF dùng được song song xạ trị',
      explanation:
        'Mục 7.2 (BINV-I 2): Capecitabine và Olaparib dùng SAU khi hoàn tất xạ trị; Abemaciclib/Ribociclib dùng SAU hoàn tất phẫu thuật, hóa trị và xạ trị (song song nội tiết); Kháng HER2 và CMF có thể dùng song song xạ trị.',
    },
    {
      id: 'bst-c47',
      type: 'true_false',
      category: 'Trình tự Phối hợp với Xạ trị (BINV-I 2)',
      prompt:
        'CMF là phác đồ hóa trị chuẩn duy nhất trong ung thư vú có thể dùng song song cùng thời điểm với xạ trị.',
      correctAnswer: true,
      explanation:
        'ĐÚNG. Mục 7.2 nêu rõ: Kháng HER2 có thể dùng song song xạ trị, và CMF là phác đồ hóa trị chuẩn duy nhất có thể dùng song song xạ trị.',
    },
    {
      id: 'bst-c48',
      type: 'mcq',
      category: 'Tương tác Thuốc — Tamoxifen & SSRI (CYP2D6)',
      prompt:
        'Khi cần kê thuốc điều trị cơn bốc hỏa hoặc trầm cảm cho bệnh nhân đang uống Tamoxifen, cặp thuốc SSRI nào PHẢI TRÁNH và các lựa chọn ưu tiên an toàn hơn là gì?',
      options: [
        'TRÁNH Fluoxetine và Paroxetine (ức chế mạnh CYP2D6 làm giảm Endoxifen) · Ưu tiên Venlafaxine, Citalopram hoặc Escitalopram',
        'Ưu tiên Paroxetine và Fluoxetine liều cao vì không ảnh hưởng CYP2D6',
        'TRÁNH Venlafaxine và chỉ dùng Fluoxetine',
        'Tamoxifen không có bất kỳ tương tác nào với thuốc chống trầm cảm',
      ],
      correctOption:
        'TRÁNH Fluoxetine và Paroxetine (ức chế mạnh CYP2D6 làm giảm Endoxifen) · Ưu tiên Venlafaxine, Citalopram hoặc Escitalopram',
      explanation:
        'Fluoxetine và Paroxetine ức chế mạnh enzym CYP2D6 làm giảm chuyển hóa Tamoxifen thành chất hoạt tính Endoxifen → tránh kê chung; ưu tiên Venlafaxine, Citalopram hoặc Escitalopram.',
    },
    {
      id: 'bst-c49',
      type: 'mcq',
      category: 'Cảnh báo Tăng Đường huyết Nặng (Mục 7.2)',
      prompt:
        'Bộ ba thuốc đích điều trị ung thư vú HR+/HER2− di căn nào bắt buộc nhắc theo dõi chặt chẽ Glucose máu đói và HbA1c vì nguy cơ tăng đường huyết nặng?',
      options: [
        'Alpelisib, Inavolisib và Capivasertib (nhóm ức chế trục PI3K / AKT)',
        'Olaparib, Talazoparib và Elacestrant',
        'Trastuzumab, Pertuzumab và Tucatinib',
        'Goserelin, Leuprolide và Triptorelin',
      ],
      correctOption:
        'Alpelisib, Inavolisib và Capivasertib (nhóm ức chế trục PI3K / AKT)',
      explanation:
        'Ức chế PI3Kα (Alpelisib, Inavolisib) hoặc AKT (Capivasertib) gây kháng insulin và tăng đường huyết nặng → bắt buộc theo dõi chặt Glucose máu đói và HbA1c trước và trong điều trị.',
    },
    {
      id: 'bst-c50',
      type: 'mcq',
      category: 'Dự phòng G-CSF Nguyên phát (BYT Mục 4.4.3 & NCCN)',
      prompt:
        'Nhóm phác đồ nào BẮT BUỘC dự phòng G-CSF nguyên phát, và những yếu tố nguy cơ nào khiến phác đồ nguy cơ trung bình 10–20% (Docetaxel, FEC→D, Paclitaxel q21d) phải cân nhắc G-CSF?',
      options: [
        'Bắt buộc: ddAC, ddP, TC, TAC, TCHP, TCH, KEYNOTE-522 · Nhóm 10–20% cân nhắc khi có ≥1 yếu tố: tuổi > 65, CrCl < 50 mL/phút, Bilirubin > 34,2 µmol/L, đã hóa/xạ trị trước đó hoặc xâm lấn tủy xương',
        'Chỉ duy nhất phác đồ APT và Tamoxifen bắt buộc dự phòng G-CSF nguyên phát',
        'Không cần dự phòng G-CSF cho TCHP, TC hay ddAC vì nguy cơ sốt giảm BC hạt < 5%',
        'Chỉ cân nhắc G-CSF cho nhóm 10–20% khi bệnh nhân trên 90 tuổi',
      ],
      correctOption:
        'Bắt buộc: ddAC, ddP, TC, TAC, TCHP, TCH, KEYNOTE-522 · Nhóm 10–20% cân nhắc khi có ≥1 yếu tố: tuổi > 65, CrCl < 50 mL/phút, Bilirubin > 34,2 µmol/L, đã hóa/xạ trị trước đó hoặc xâm lấn tủy xương',
      explanation:
        'Mục 7.2 (BYT 4.4.3 & NCCN): Bắt buộc G-CSF nguyên phát cho ddAC, ddP, TC, TAC, TCHP, TCH, KEYNOTE-522; và cân nhắc ở phác đồ 10–20% (Docetaxel, FEC→D, Paclitaxel q21d) khi có ≥1 yếu tố: tuổi >65, CrCl <50 mL/phút, Bilirubin >34,2 µmol/L, đã hóa/xạ trị hoặc xâm lấn tủy. Kèm gợi ý làm lạnh/băng ép tay-chân (POLAR) phòng CIPN khi truyền Taxane.',
    },
  ],

  generators: [
    // Dynamic Generator 1: Exact Calvert Carboplatin Dose (including FDA CrCl 125 Cap!)
    (rng, seedTag) => {
      const cases = [
        { age: '52', sex: 'female' as const, w: '56', scr: '72', unit: 'umol_L' as const, auc: 6 as const },
        { age: '45', sex: 'female' as const, w: '60', scr: '88.4', unit: 'umol_L' as const, auc: 5 as const },
        { age: '64', sex: 'female' as const, w: '52', scr: '96', unit: 'umol_L' as const, auc: 6 as const },
        { age: '32', sex: 'female' as const, w: '78', scr: '0.55', unit: 'mg_dL' as const, auc: 6 as const }, // tests cap 125 -> 900 mg!
        { age: '36', sex: 'female' as const, w: '76', scr: '50', unit: 'umol_L' as const, auc: 5 as const }, // tests cap 125 -> 750 mg!
        { age: '58', sex: 'male' as const, w: '68', scr: '1.1', unit: 'mg_dL' as const, auc: 6 as const },
      ];
      const sc = pickRandom(cases, rng);
      const m = calculateAnthropometrics({
        ...INITIAL_BREAST_SYSTEMIC_FORM,
        age: sc.age,
        sex: sc.sex,
        weightKg: sc.w,
        scrValue: sc.scr,
        scrUnit: sc.unit,
      });
      const expectedMg =
        sc.auc === 6 ? m.carboplatinAuc6Mg! : m.carboplatinAuc5Mg!;
      const sexLabel = sc.sex === 'female' ? 'Nữ' : 'Nam';
      const unitLabel = sc.unit === 'umol_L' ? 'µmol/L' : 'mg/dL';

      return {
        id: `bst-dyn-calvert-${seedTag}`,
        type: 'fill_blank',
        category: 'Tính toán Liều Carboplatin (Calvert · Trần 125)',
        isDynamic: true,
        prompt: `Bệnh nhân ung thư vú (${sexLabel}, ${sc.age} tuổi, cân nặng ${sc.w} kg, Creatinin máu ${sc.scr.replace('.', ',')} ${unitLabel}) chuẩn bị truyền Carboplatin mục tiêu AUC ${sc.auc}. Tính liều Carboplatin (mg, làm tròn số nguyên, áp dụng trần FDA CrCl = 125 mL/phút)?`,
        inputMode: 'numeric',
        expectedNumber: expectedMg,
        tolerance: 10,
        displayAnswer: String(expectedMg),
        unit: 'mg',
        placeholder: 'Nhập số mg...',
        explanation: `SCr = ${formatViNumber(m.scrMgDl!, 2)} mg/dL → CrCl Cockcroft–Gault = ${formatViNumber(m.crclMlMin!, 1)} mL/phút${m.isCrclCappedAt125 ? ' (> 125 → chặn trần FDA 125 mL/phút!)' : ''}. Carboplatin AUC ${sc.auc} = ${sc.auc} × (${formatViNumber(m.effectiveCrclForCalvert!, 1)} + 25) ≈ ${expectedMg} mg.`,
      };
    },

    // Dynamic Generator 2: BSA or Weight-Based Exact Drug Dosing
    (rng, seedTag) => {
      const combos = [
        { h: '156', w: '52', drugName: 'Docetaxel 75 mg/m² (TCHP/TC)', mode: 'bsa' as const, rate: 75 },
        { h: '162', w: '58', drugName: 'Doxorubicin 60 mg/m² (ddAC)', mode: 'bsa' as const, rate: 60 },
        { h: '158', w: '62', drugName: 'Paclitaxel 80 mg/m² (APT / wP)', mode: 'bsa' as const, rate: 80 },
        { h: '160', w: '55', drugName: 'T-DXd 5,4 mg/kg (q21d)', mode: 'weight' as const, rate: 5.4 },
        { h: '155', w: '50', drugName: 'T-DM1 3,6 mg/kg (KATHERINE)', mode: 'weight' as const, rate: 3.6 },
        { h: '164', w: '60', drugName: 'Sacituzumab govitecan 10 mg/kg (N1,8)', mode: 'weight' as const, rate: 10 },
      ];
      const sc = pickRandom(combos, rng);
      const m = calculateAnthropometrics({
        ...INITIAL_BREAST_SYSTEMIC_FORM,
        heightCm: sc.h,
        weightKg: sc.w,
      });
      const expectedMg =
        sc.mode === 'bsa'
          ? Math.round(sc.rate * m.bsaM2!)
          : Math.round(sc.rate * m.weightKg!);

      return {
        id: `bst-dyn-dose-${seedTag}`,
        type: 'fill_blank',
        category: 'Tính toán Liều Thuốc Toàn thân (BSA Mosteller / Cân nặng)',
        isDynamic: true,
        prompt: `Bệnh nhân ung thư vú cao ${sc.h} cm, nặng ${sc.w} kg được chỉ định truyền ${sc.drugName}. Tính liều cụ thể 1 lần truyền cho bệnh nhân này (đơn vị mg, làm tròn số nguyên)?`,
        inputMode: 'numeric',
        expectedNumber: expectedMg,
        tolerance: 5,
        displayAnswer: String(expectedMg),
        unit: 'mg',
        placeholder: 'Nhập số mg...',
        explanation:
          sc.mode === 'bsa'
            ? `BSA Mosteller = √(${sc.h} × ${sc.w} / 3600) = ${formatViNumber(m.bsaM2!, 2)} m² → Liều = ${sc.rate} × ${formatViNumber(m.bsaM2!, 2)} ≈ ${expectedMg} mg.`
            : `Liều tính theo cân nặng = ${formatViNumber(sc.rate, 1)} mg/kg × ${sc.w} kg = ${expectedMg} mg.`,
      };
    },

    // Dynamic Generator 3: End-to-End Clinical Regimen Selection Engine
    (rng, seedTag) => {
      const scenarios: Array<{
        desc: string;
        form: BreastSystemicFormState;
        correctLabel: string;
      }> = [
        {
          desc: 'Nữ 50 tuổi, HER2(+) (IHC 3+), cT2 cN1 M0 chuẩn bị điều trị TÂN BỔ TRỢ',
          form: {
            ...INITIAL_BREAST_SYSTEMIC_FORM,
            setting: 'neoadjuvant',
            her2Status: 'positive',
            tStage: 'T2',
            nStage: 'N1',
          },
          correctLabel: 'TCHP (Docetaxel + Carboplatin AUC 6 + Trastuzumab + Pertuzumab × 6 ck)',
        },
        {
          desc: 'Nữ 42 tuổi, TNBC (ER−/PR−/HER2−), cT2 cN1 M0 chuẩn bị điều trị TÂN BỔ TRỢ',
          form: {
            ...INITIAL_BREAST_SYSTEMIC_FORM,
            setting: 'neoadjuvant',
            erStatus: 'negative',
            prStatus: 'negative',
            her2Status: 'null_0',
            tStage: 'T2',
            nStage: 'N1',
          },
          correctLabel: 'KEYNOTE-522 (Pembrolizumab + Carbo/Paclitaxel → Pembro + AC/EC → Pembro bổ trợ 9 ck)',
        },
        {
          desc: 'Nữ 58 tuổi đã mãn kinh, HR+/HER2− di căn Bước 1 tái phát sau 8 tháng uống AI bổ trợ, mang đột biến PIK3CA(+)',
          form: {
            ...INITIAL_BREAST_SYSTEMIC_FORM,
            setting: 'metastatic_1l',
            erStatus: 'positive_gt10',
            prStatus: 'high_ge20',
            her2Status: 'low_1_2ishneg',
            earlyRelapseLe12m: true,
            pik3caMutated: true,
          },
          correctLabel: 'Inavolisib 9 mg + Palbociclib 125 mg + Fulvestrant 500 mg (Cat 1 mới NCCN v2.2026)',
        },
        {
          desc: 'Nữ 48 tuổi, HER2(+) di căn Bước 2 tiến triển có DI CĂN NÃO / CNS hoạt động',
          form: {
            ...INITIAL_BREAST_SYSTEMIC_FORM,
            setting: 'metastatic_2l',
            her2Status: 'positive',
            hasBrainMets: true,
          },
          correctLabel: 'Tucatinib + Capecitabine + Trastuzumab (Cat 1 Preferred — ưu tiên #1 di căn não)',
        },
        {
          desc: 'Nữ 51 tuổi, mTNBC Bước 1 có PD-L1 CPS = 15 (22C3)',
          form: {
            ...INITIAL_BREAST_SYSTEMIC_FORM,
            setting: 'metastatic_1l',
            erStatus: 'negative',
            prStatus: 'negative',
            her2Status: 'null_0',
            pdL1Status: 'cps_ge10',
          },
          correctLabel: 'Sacituzumab govitecan + Pembrolizumab (Cat 1 mới 2026) hoặc Hóa trị + Pembrolizumab',
        },
      ];

      const sc = pickRandom(scenarios, rng);
      const plan = evaluateBreastSystemicPlan(sc.form);
      const allOpts = scenarios.map((s) => s.correctLabel);
      const distractors = allOpts
        .filter((o) => o !== sc.correctLabel)
        .slice(0, 3);

      return {
        id: `bst-dyn-regimen-${seedTag}`,
        type: 'mcq',
        category: 'Tình huống Chọn Phác đồ Ưu tiên (NCCN v2.2026)',
        isDynamic: true,
        prompt: `Bệnh nhân: ${sc.desc}. Phác đồ khuyến cáo ưu tiên hàng đầu theo cây quyết định NCCN v2.2026 là gì?`,
        options: [sc.correctLabel, ...distractors],
        correctOption: sc.correctLabel,
        explanation: `${plan.decisionSummary} (Phác đồ đứng đầu: ${plan.preferredRegimens[0]?.name ?? sc.correctLabel}).`,
      };
    },

    // Dynamic Generator 4: Special Populations & Weight/Age Tiered Rules
    (rng, seedTag) => {
      const mode = pickRandom(['preg_q1', 'preg_q2', 'male', 'ret_light', 'cmf_elder'] as const, rng);

      if (mode === 'preg_q1') {
        const plan = evaluateBreastSystemicPlan({
          ...INITIAL_BREAST_SYSTEMIC_FORM,
          pregnancy: 'trimester_1',
        });
        const correct = 'CẤM hóa trị trong Quý 1; có thể phẫu thuật và trì hoãn hóa trị sang Quý 2 (hoãn kháng HER2/nội tiết/xạ trị đến sau sinh)';
        return {
          id: `bst-dyn-special-${seedTag}`,
          type: 'mcq',
          category: 'Tình huống Đặc biệt — Thai kỳ (PREG-1/2)',
          isDynamic: true,
          prompt: 'Bệnh nhân nữ 31 tuổi đang mang thai tuần thứ 9 (Quý 1) mới chẩn đoán ung thư vú xâm nhập cT2N1 HER2(+). Quyết định xử trí toàn thân chuẩn theo PREG-1/2 là gì?',
          options: [
            correct,
            'Khởi trị ngay phác đồ TCHP (có Trastuzumab + Pertuzumab) từ tuần thai thứ 9',
            'Khởi trị ngay Tamoxifen 20 mg/ngày kèm xạ trị thành ngực',
            'Truyền ngay T-DXd 5,4 mg/kg phối hợp chống nôn NK1i',
          ],
          correctOption: correct,
          explanation: plan.decisionSummary,
        };
      }

      if (mode === 'preg_q2') {
        const plan = evaluateBreastSystemicPlan({
          ...INITIAL_BREAST_SYSTEMIC_FORM,
          pregnancy: 'trimester_2_3_le35',
          heightCm: '160',
          weightKg: '62',
        });
        const doxoDose = plan.preferredRegimens[0]?.drugs[0]?.calculatedDose ?? '99 mg';
        const correct = `An toàn dùng AC q21d (Doxorubicin ${doxoDose}) và/hoặc Paclitaxel hàng tuần theo cân nặng thực; NGỪNG sau tuần 35 và CẤM kháng HER2/nội tiết/đích/NK1i`;
        return {
          id: `bst-dyn-special-${seedTag}`,
          type: 'mcq',
          category: 'Tình huống Đặc biệt — Thai kỳ Quý 2 (PREG-1/2)',
          isDynamic: true,
          prompt: 'Thai phụ tuần 20 (cao 160 cm, cân nặng thực 62 kg) cần hóa trị tân bổ trợ ung thư vú. Phương án an toàn theo NCCN PREG-1/2 là gì?',
          options: [
            correct,
            'Cấm hoàn toàn mọi loại hóa trị cho đến khi sinh đủ 40 tuần',
            'Phối hợp AC + Trastuzumab + Pertuzumab cùng lúc',
            'Chỉ uống Abemaciclib 150 mg × 2/ngày + Letrozole',
          ],
          correctOption: correct,
          explanation: `${plan.decisionSummary} (Doxorubicin 60 mg/m² × BSA ${formatViNumber(plan.metrics.bsaM2!, 2)} m² = ${doxoDose}).`,
        };
      }

      if (mode === 'ret_light') {
        const m = calculateAnthropometrics({
          ...INITIAL_BREAST_SYSTEMIC_FORM,
          weightKg: '46',
        });
        const selp = computeDrugLine(
          REGIMEN_TEMPLATES['mbc-tissue-agnostic'].drugs[2]!,
          m
        );
        const correct = 'Selpercatinib 120 mg × 2 lần/ngày (do cân nặng < 50 kg)';
        return {
          id: `bst-dyn-special-${seedTag}`,
          type: 'mcq',
          category: 'Tình huống Chỉnh liều Đích hiếm (RET)',
          isDynamic: true,
          prompt: 'Bệnh nhân ung thư vú di căn cân nặng 46 kg phát hiện dung hợp gen RET. Liều khởi trị Selpercatinib đúng theo cân nặng là gì?',
          options: [
            correct,
            'Selpercatinib 160 mg × 2 lần/ngày',
            'Selpercatinib 300 mg × 2 lần/ngày',
            'Selpercatinib 600 mg × 1 lần/ngày',
          ],
          correctOption: correct,
          explanation: `Kết quả hệ thống tính liều: ${selp.calculatedDose}. ${selp.highlightNote ?? ''}`,
        };
      }

      if (mode === 'cmf_elder') {
        const m = calculateAnthropometrics({
          ...INITIAL_BREAST_SYSTEMIC_FORM,
          age: '67',
          heightCm: '155',
          weightKg: '54',
        });
        const mtx = computeDrugLine(REGIMEN_TEMPLATES['cmf'].drugs[1]!, m);
        const fu = computeDrugLine(REGIMEN_TEMPLATES['cmf'].drugs[2]!, m);
        const correct = `Giảm theo BYT (>60t): Methotrexate 30 mg/m² (${mtx.calculatedDose}) và 5-FU 400 mg/m² (${fu.calculatedDose})`;
        return {
          id: `bst-dyn-special-${seedTag}`,
          type: 'mcq',
          category: 'Tình huống Giảm liều CMF theo Tuổi (BYT 3128)',
          isDynamic: true,
          prompt: 'Bệnh nhân nữ 67 tuổi (cao 155 cm, nặng 54 kg) được chỉ định phác đồ CMF cổ điển. Liều Methotrexate và 5-FU điều chỉnh theo BYT QĐ 3128 cho bệnh nhân này là bao nhiêu?',
          options: [
            correct,
            'Giữ nguyên Methotrexate 40 mg/m² và 5-FU 600 mg/m² bất kể tuổi',
            'Tăng Methotrexate lên 60 mg/m² và 5-FU lên 800 mg/m²',
            'Bỏ hoàn toàn Methotrexate và chỉ uống Cyclophosphamide',
          ],
          correctOption: correct,
          explanation: `BSA = ${formatViNumber(m.bsaM2!, 2)} m². Vì tuổi 67 (> 60), BYT QĐ 3128 giảm MTX 40 → 30 mg/m² (${mtx.calculatedDose}) và 5-FU 600 → 400 mg/m² (${fu.calculatedDose}).`,
        };
      }

      // Male BINV-J
      const plan = evaluateBreastSystemicPlan({
        ...INITIAL_BREAST_SYSTEMIC_FORM,
        sex: 'male',
        setting: 'adjuvant_upfront',
        erStatus: 'positive_gt10',
        prStatus: 'high_ge20',
        her2Status: 'null_0',
      });
      const correct = 'Ưu tiên Tamoxifen 20 mg/ngày × 5–10 năm; nếu chống chỉ định Tamoxifen → GnRH agonist + AI (CẤM AI đơn trị!)';
      return {
        id: `bst-dyn-special-${seedTag}`,
        type: 'mcq',
        category: 'Tình huống Đặc biệt — Nam giới (BINV-J)',
        isDynamic: true,
        prompt: 'Bệnh nhân NAM 64 tuổi mắc ung thư vú HR(+)/HER2(−) giai đoạn sớm cần điều trị nội tiết bổ trợ. Phác đồ chuẩn theo NCCN BINV-J là gì?',
        options: [
          correct,
          'Letrozole 2,5 mg/ngày đơn trị × 5 năm',
          'Anastrozole 1 mg/ngày đơn trị × 5 năm',
          'Không điều trị nội tiết cho nam giới vì ER(+) ở nam không đáp ứng',
        ],
        correctOption: correct,
        explanation: `${plan.alerts.find((a) => a.id === 'male-binv-j')?.detail ?? correct}`,
      };
    },
  ],
};
