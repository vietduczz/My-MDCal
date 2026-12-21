import { formatViNumber } from '../../utils/format';
import type {
  AdjuvantCdk46Input,
  AdjuvantCdk46Result,
  BreastAjcc8Input,
  BreastAjcc8Result,
  Her2IhcScore,
  Her2IshStatus,
  Her2SpectrumResult,
  ScreeningPlanResult,
  ScreeningProfileId,
  TdxdIldInput,
  TdxdIldResult,
} from './types';

const SCREENING_PLANS: Record<ScreeningProfileId, ScreeningPlanResult> = {
  average: {
    profileId: 'average',
    title: 'Nguy cơ Trung bình (Không tiền sử đặc biệt)',
    tone: 'emerald',
    lifetimeRiskLabel: 'Nguy cơ nền dân số',
    mmgStart: 'NCCN v2.2025: Bắt đầu từ 40 tuổi — Nhũ ảnh (MMG/DBT) hàng năm · USPSTF 2024: 40–74 tuổi mỗi 2 năm',
    mriStart: 'Không chỉ định MRI thường quy (xem nhóm vú dày BI-RADS C–D nếu cần bổ sung)',
    clinicalExamAndOther: 'Khám vú lâm sàng (CBE) mỗi 1–3 năm từ 25–39 tuổi, hàng năm từ ≥40 tuổi; nhận thức tuyến vú thay BSE cứng nhắc.',
    preventionAction: 'Duy trì BMI 20–25, vận động đều (giảm 10–25% nguy cơ), hạn chế rượu bia, cho con bú.',
  },
  lifetime_20: {
    profileId: 'lifetime_20',
    title: 'Nguy cơ Suốt đời ≥ 20% (Mô hình IBIS / CanRisk / BRCAPRO)',
    tone: 'amber',
    lifetimeRiskLabel: '≥ 20% suốt đời theo mô hình phả hệ + mật độ vú',
    mmgStart: 'MMG hàng năm bắt đầu từ 30 tuổi (hoặc sớm hơn 10 năm trước ca sớm nhất GĐ, không sớm hơn 30t)',
    mriStart: 'MRI vú có thuốc hàng năm bắt đầu từ 25–30 tuổi',
    clinicalExamAndOther: 'Khám lâm sàng mỗi 6–12 tháng; đánh giá xét nghiệm di truyền đa gen nếu xác suất BRCA ≥5%.',
    preventionAction: 'Tư vấn hóa dự phòng (Tamoxifen 20 mg, BabyTam 5 mg, Raloxifene hoặc AI sau mãn kinh nếu Gail 5y ≥1,67% / USPSTF ≥3%).',
  },
  brca1: {
    profileId: 'brca1',
    title: 'Đột biến dòng mầm BRCA1 (Thâm nhập cao)',
    tone: 'rose',
    lifetimeRiskLabel: 'UT vú 55–72% (hay gặp TNBC, Grade cao) · UT buồng trứng 39–58% · Tụy ~5%',
    mmgStart: 'MMG hàng năm từ 30 tuổi (xen kẽ với MRI)',
    mriStart: 'MRI vú có thuốc hàng năm từ 25 tuổi (khám LS mỗi 6–12 tháng từ 25t; nhận thức từ 18t)',
    clinicalExamAndOther: 'Nam giới mang gen: nhận thức & khám vú từ 35 tuổi; cân nhắc PSA từ 40 tuổi.',
    preventionAction: 'Thảo luận đoạn nhũ giảm nguy cơ 2 bên (RRM — giảm 90–95% UTV) · BẮT BUỘC thảo luận cắt phần phụ giảm nguy cơ (RRSO) ở tuổi 35–40 sau đủ con (giảm ~80% UT buồng trứng, HR 0,21).',
  },
  brca2: {
    profileId: 'brca2',
    title: 'Đột biến dòng mầm BRCA2 (Thâm nhập cao)',
    tone: 'rose',
    lifetimeRiskLabel: 'UT vú 45–69% (nhiều ER+; nam 6–8%) · Buồng trứng 13–29% · Tụy 5–10% · Tiền liệt tuyến',
    mmgStart: 'MMG hàng năm từ 30 tuổi (nam giới cân nhắc MMG hàng năm từ 50t hoặc sớm hơn 10 năm trước ca nam sớm nhất GĐ)',
    mriStart: 'MRI vú có thuốc hàng năm từ 25 tuổi (khám LS mỗi 6–12 tháng từ 25t)',
    clinicalExamAndOther: 'Nam giới: Khuyến cáo xét nghiệm PSA từ 40 tuổi; chú ý tầm soát tụy/hắc tố nếu có tiền sử GĐ.',
    preventionAction: 'Thảo luận RRM (giảm 90–95% UTV) · RRSO ở tuổi 40–45 (muộn hơn BRCA1 5 năm vì UT buồng trứng khởi phát muộn hơn).',
  },
  palb2: {
    profileId: 'palb2',
    title: 'Đột biến dòng mầm PALB2 (Thâm nhập cao)',
    tone: 'rose',
    lifetimeRiskLabel: 'UT vú 33–58% (cả ER+ & TNBC) · Buồng trứng 3–5% · Tụy 2–3%',
    mmgStart: 'MMG hàng năm bắt đầu từ 30 tuổi',
    mriStart: 'MRI vú có thuốc hàng năm bắt đầu từ 30 tuổi',
    clinicalExamAndOther: 'MRI / EUS tụy nếu có tiền sử gia đình ung thư tụy.',
    preventionAction: 'Thảo luận RRM (giảm nguy cơ); cân nhắc RRSO từ 45–50 tuổi.',
  },
  tp53: {
    profileId: 'tp53',
    title: 'Đột biến dòng mầm TP53 (Hội chứng Li-Fraumeni)',
    tone: 'rose',
    lifetimeRiskLabel: 'UT vú ~50–85% (thường <35 tuổi, hay gặp HER2+) · Sarcoma, não, vỏ thượng thận, bạch cầu',
    mmgStart: 'HẠN CHẾ tối đa MMG khi không thật cần thiết (ưu tiên MRI!)',
    mriStart: 'MRI vú hàng năm bắt đầu sớm từ 20 tuổi + MRI toàn thân theo dõi đa u',
    clinicalExamAndOther: 'Thảo luận RRM (đoạn nhũ giảm nguy cơ). Khi mắc UT vú, ưu tiên ĐOẠN NHŨ hơn bảo tồn có xạ trị.',
    preventionAction: 'Theo dõi đa chuyên khoa di truyền định kỳ.',
    redFlag: 'CẢNH BÁO ĐỎ TP53: Nhạy cảm phóng xạ cực cao → TRÁNH XẠ TRỊ (chống chỉ định BCS+RT) và hạn chế chụp bức xạ ion hóa!',
  },
  pten_cdh1_stk11: {
    profileId: 'pten_cdh1_stk11',
    title: 'Đột biến PTEN (Cowden) · CDH1 · STK11 (Peutz-Jeghers)',
    tone: 'purple',
    lifetimeRiskLabel: 'PTEN & CDH1: 40–60% · STK11: 32–54%',
    mmgStart: 'MMG hàng năm từ 30 tuổi (CDH1, STK11) hoặc 30–35 tuổi (PTEN)',
    mriStart: 'MRI vú hàng năm từ 30 tuổi (CDH1, STK11) hoặc 30–35 tuổi (PTEN)',
    clinicalExamAndOther: 'CDH1: nội soi dạ dày từ 18t / cân nhắc cắt dạ dày dự phòng (UT dạ dày lan tỏa & tiểu thùy vú). PTEN: tầm soát giáp, nội mạc tử cung, thận.',
    preventionAction: 'Thảo luận RRM từng trường hợp cụ thể.',
  },
  atm_chek2: {
    profileId: 'atm_chek2',
    title: 'Đột biến Thâm nhập Trung bình (ATM, CHEK2, BARD1, RAD51C/D, NF1)',
    tone: 'amber',
    lifetimeRiskLabel: 'UT vú 20–40% (ATM/CHEK2 chủ yếu ER+/HER2-; BARD1/RAD51C/D thiên TNBC)',
    mmgStart: 'MMG hàng năm từ 40 tuổi (NF1 từ 30–50 tuổi)',
    mriStart: 'Cân nhắc MRI vú từ 30–35 tuổi (ATM / CHEK2) hoặc từ 40 tuổi (BARD1 / RAD51C/D)',
    clinicalExamAndOther: 'ATM: PSA từ 40t & tầm soát tụy; CHEK2: đại trực tràng, tiền liệt tuyến, thận; RAD51C/D & BRIP1: cân nhắc RRSO từ 45–50t (nguy cơ buồng trứng 5–15%).',
    preventionAction: 'RRM KHÔNG chỉ định thường quy (tùy tiền sử gia đình cụ thể).',
  },
  chest_rt_10_30: {
    profileId: 'chest_rt_10_30',
    title: 'Tiền sử Xạ trị Thành ngực tuổi 10–30 (VD: U lympho Hodgkin)',
    tone: 'rose',
    lifetimeRiskLabel: 'RR >5–10 lần · Nguy cơ tích lũy 13–20% sau 25–30 năm',
    mmgStart: 'Bắt đầu 8 năm sau xạ trị nhưng KHÔNG sớm hơn 25 tuổi (MMG hàng năm)',
    mriStart: 'Bắt đầu 8 năm sau xạ trị nhưng KHÔNG sớm hơn 25 tuổi (MRI hàng năm — XEN KẼ mỗi 6 tháng với MMG!)',
    clinicalExamAndOther: 'Khám lâm sàng mỗi 6–12 tháng bắt đầu 8 năm sau xạ trị.',
    preventionAction: 'Tư vấn dự phòng & lưu ý tiền sử xạ thành ngực là chống chỉ định tương đối/tuyệt đối tái xạ BCS nếu mắc UTV.',
  },
  lcis_adh_alh: {
    profileId: 'lcis_adh_alh',
    title: 'Tiền sử Tổn thương Nguy cơ Cao (LCIS / ADH / ALH)',
    tone: 'orange',
    lifetimeRiskLabel: 'ADH/ALH: RR 4–5x (8–11x nếu có GĐ) · LCIS: RR 8–10x ở CẢ HAI VÚ',
    mmgStart: 'MMG hàng năm từ lúc chẩn đoán (nhưng không sớm hơn 30 tuổi)',
    mriStart: 'Cân nhắc MRI hàng năm từ lúc chẩn đoán (nhưng không sớm hơn 25 tuổi)',
    clinicalExamAndOther: 'Khám vú lâm sàng mỗi 6–12 tháng. Lưu ý: ADH trên CNB BẮT BUỘC phẫu thuật cắt bỏ chẩn đoán (tỷ lệ nâng bậc 15–30%).',
    preventionAction: 'Tư vấn hóa dự phòng 5 năm: Tamoxifen 20 mg, BabyTam 5 mg × 3 năm (TAM-01 giảm 42% ở 10 năm!), Raloxifene hoặc AI (sau mãn kinh).',
  },
  dense_c_d: {
    profileId: 'dense_c_d',
    title: 'Mô vú dày BI-RADS C–D (Nguy cơ chung < 20%)',
    tone: 'sky',
    lifetimeRiskLabel: 'RR 2,0–4,6 lần (C–D vs A) · Độ nhạy MMG 2D giảm còn 30–48% ở nhóm D',
    mmgStart: 'Ưu tiên Nhũ ảnh 3D (DBT) hàng năm từ 40 tuổi (tăng phát hiện +1,2–2,7 ca/1.000 & giảm gọi lại 15–30%)',
    mriStart: 'Cân nhắc bổ sung MRI rút gọn (DENSE trial ở BI-RADS D giảm ung thư khoảng từ 5,0 xuống 2,5/1.000), CEM hoặc siêu âm ABUS/HHUS',
    clinicalExamAndOther: 'Tư vấn rõ giới hạn của nhũ ảnh 2D và tăng dương tính giả khi bổ sung siêu âm (PPV chỉ ~6–10%).',
    preventionAction: 'Không dùng siêu âm đơn độc thay thế nhũ ảnh (bỏ sót vi vôi hóa DCIS).',
  },
  trans_amab: {
    profileId: 'trans_amab',
    title: 'Phụ nữ Chuyển giới (AMAB) dùng Hormone Nữ hóa ≥ 5 năm',
    tone: 'purple',
    lifetimeRiskLabel: 'Tăng nguy cơ theo thời gian phơi nhiễm estrogen',
    mmgStart: 'Bắt đầu tầm soát MMG như nữ giới từ 50 tuổi (từ 40 tuổi nếu có yếu tố nguy cơ cao)',
    mriStart: 'Theo tầng nguy cơ tương ứng nếu có đột biến gen / mô vú dày',
    clinicalExamAndOther: 'Nếu có đặt túi độn nhám (textured) xuất hiện tụ dịch muộn >1 năm → chọc dịch tế bào dòng chảy + CD30(+) / ALK(−) loại trừ BIA-ALCL.',
    preventionAction: 'Đánh giá phả hệ gia đình và tầm soát định kỳ chuẩn hóa.',
  },
};

export function evaluateBreastScreening(
  profileId: ScreeningProfileId
): ScreeningPlanResult {
  return SCREENING_PLANS[profileId];
}

/**
 * Classifies HER2 spectrum per ASCO/CAP 2023 & CAP June 2025 updates
 * (HER2-Null, HER2-Ultralow, HER2-Low, HER2-Positive).
 */
export function classifyHer2Spectrum(
  ihc: Her2IhcScore,
  ish: Her2IshStatus
): Her2SpectrumResult {
  const preAnalyticalAlert =
    'Bắt buộc tiền phân tích chuẩn ASCO/CAP: thời gian thiếu máu lạnh < 1 giờ, cố định Formalin đệm trung tính 10% đủ 6–72 giờ, đọc dưới vật kính 40x (AI MindPeak giảm bất đồng GPB từ 49,3% xuống 11,7%).';

  if (ihc === '3+') {
    return {
      tier: 'HER2-Positive',
      tone: 'emerald',
      prevalence: '~15% tổng số UT vú',
      criteria: 'IHC 3+ (nhuộm màng hoàn toàn, đậm >10% tế bào u xâm nhập).',
      treatmentImplication:
        'Phác đồ kháng HER2 chuẩn mọi giai đoạn: GĐ sớm T1b–c N0 → APT; ≥2 cm/N+ → TCHP×6 → đạt pCR tiếp HP 1 năm, non-pCR nâng thang T-DXd×14 (DB-05) / T-DM1×14 (KATHERINE). Di căn: 1L T-DXd+P (DB-09) hoặc THP→HP (+Palbo/ET PATINA); 2L T-DXd (DB-03) / Tucatinib+T+Cape (HER2CLIMB nếu não).',
      preAnalyticalAlert,
    };
  }

  if (ihc === '2+') {
    if (ish === 'positive') {
      return {
        tier: 'HER2-Positive',
        tone: 'emerald',
        prevalence: '~15% tổng số UT vú (nhóm 2+/ISH+)',
        criteria: 'IHC 2+ kèm ISH dương tính (HER2/CEP17 ≥ 2,0 & copy ≥ 4,0 hoặc đếm bổ sung ASCO/CAP nhóm 2/3/4).',
        treatmentImplication:
          'Xếp nhóm HER2(+) chính thức — áp dụng toàn bộ phác đồ kháng HER2 chuẩn (TCHP, DB-05, KATHERINE, CLEOPATRA, DB-09, DB-03, HER2CLIMB).',
        preAnalyticalAlert,
      };
    }
    if (ish === 'negative') {
      return {
        tier: 'HER2-Low',
        tone: 'sky',
        prevalence: '~45%–55% tổng số UT vú (gồm IHC 1+ & 2+/ISH−)',
        criteria: 'IHC 2+ (nhuộm màng yếu–trung bình hoàn toàn >10% TB) kèm ISH âm tính.',
        treatmentImplication:
          'NCCN v2.2026 Category 1 Preferred: Ở mBC HR+ hoặc TNBC HER2-low sau ≥1 hóa trị (hoặc tái phát ≤6 tháng sau HT bổ trợ) → T-DXd (DESTINY-Breast04: mOS 23,4 vs 16,8 thg). Ở mBC HR+ kháng ET chưa hóa trị → T-DXd (DESTINY-Breast06: mPFS 13,2 vs 8,1 thg)!',
        preAnalyticalAlert,
      };
    }
    return {
      tier: 'Cần phản xạ ISH',
      tone: 'amber',
      prevalence: 'IHC 2+ bắt buộc phản xạ ISH',
      criteria: 'IHC 2+ chưa có kết quả ISH → không được quyết định điều trị trước khi hoàn tất ISH.',
      treatmentImplication:
        'Bắt buộc làm xét nghiệm lai tại chỗ (FISH/DISH): nếu ISH(+) → HER2-Positive; nếu ISH(−) → HER2-Low (mở chỉ định T-DXd ở mBC).',
      preAnalyticalAlert,
    };
  }

  if (ihc === '1+') {
    return {
      tier: 'HER2-Low',
      tone: 'sky',
      prevalence: '~45%–55% tổng số UT vú',
      criteria: 'IHC 1+ (nhuộm màng mờ, không hoàn toàn ở >10% tế bào u xâm nhập).',
      treatmentImplication:
        'Thuộc phổ HER2-Low: Mở chỉ định T-DXd (DESTINY-Breast04 sau ≥1 hóa trị: mOS 23,4 vs 16,8 thg; DESTINY-Breast06 ở HR+ sau ≥1–2 bước ET chưa hóa trị: mPFS 13,2 vs 8,1 thg).',
      preAnalyticalAlert,
    };
  }

  if (ihc === '0_ultralow') {
    return {
      tier: 'HER2-Ultralow',
      tone: 'purple',
      prevalence: '~15%–20% tổng số UT vú (Mới trong CAP 06/2025 & DB-06)',
      criteria: 'IHC 0+ với nhuộm màng mờ/không hoàn toàn ở >0% đến ≤10% tế bào u xâm nhập.',
      treatmentImplication:
        'Mở đường chỉ định T-DXd (DESTINY-Breast06 — NCCN v2.2026 Cat 1 Preferred) cho mBC HR+/HER2− kháng nội tiết (sau ≥1–2 bước ET, chưa hóa trị): mPFS 13,2 vs 8,1 tháng tương đương HER2-low!',
      preAnalyticalAlert,
    };
  }

  return {
    tier: 'HER2-Null',
    tone: 'slate',
    prevalence: '~15%–20% tổng số UT vú',
    criteria: 'IHC 0 hoàn toàn (0% tế bào u xâm nhập bắt màu màng).',
    treatmentImplication:
      'Không thuộc phổ HER2-ultralow/low → ở mBC không chỉ định T-DXd dựa trên HER2; điều trị theo HR+ (CDK4/6i, PAMi, SERD, Dato-DXd/SG) hoặc TNBC (ASCENT-04, TROPION-Breast02, ASCENT).',
    preAnalyticalAlert,
  };
}

/**
 * Evaluates AJCC 8th Edition TNM staging with the mandatory 1.1–1.9 mm -> 2 mm (pT1a)
 * rounding rule, Oncotype DX RS < 11 downstage rule, and NCCN v2.2026 distant workup criteria.
 */
export function evaluateBreastAjcc8(
  input: BreastAjcc8Input
): BreastAjcc8Result {
  let pT = 'pT1c';
  let tGroup: 'Tis' | 'T1' | 'T2' | 'T3' | 'T4' = 'T1';
  let roundingApplied = false;
  let roundingNote: string | undefined;

  if (input.tMode === 'Tis_DCIS') {
    pT = 'pTis(DCIS)';
    tGroup = 'Tis';
  } else if (input.tMode === 'Tis_Paget') {
    pT = 'pTis(Paget)';
    tGroup = 'Tis';
  } else if (input.tMode === 'T4a' || input.tMode === 'T4b' || input.tMode === 'T4c' || input.tMode === 'T4d') {
    pT = input.tMode;
    tGroup = 'T4';
  } else {
    const mm = Math.max(0.1, input.invasiveSizeMm);
    if (mm <= 1.0) {
      pT = 'pT1mi';
      tGroup = 'T1';
    } else if (mm > 1.0 && mm < 2.0) {
      pT = 'pT1a';
      tGroup = 'T1';
      roundingApplied = true;
      roundingNote = `Quy tắc làm tròn AJCC 8th: Kích thước ${formatViNumber(mm, 1)} mm (>1,0 đến 1,9 mm) BẮT BUỘC làm tròn lên 2 mm → xếp pT1a (KHÔNG xếp vào vi xâm nhập pT1mi ≤ 1,0 mm)!`;
    } else if (mm <= 5.0) {
      pT = 'pT1a';
      tGroup = 'T1';
    } else if (mm <= 10.0) {
      pT = 'pT1b';
      tGroup = 'T1';
    } else if (mm <= 20.0) {
      pT = 'pT1c';
      tGroup = 'T1';
    } else if (mm <= 50.0) {
      pT = 'pT2';
      tGroup = 'T2';
    } else {
      pT = 'pT3';
      tGroup = 'T3';
    }
  }

  let anatomicStage = 'IA';
  if (input.hasDistantMetastasis) {
    anatomicStage = 'IV';
  } else if (input.n === 'pN3a' || input.n === 'pN3c') {
    anatomicStage = 'IIIC';
  } else if (tGroup === 'T4') {
    anatomicStage = 'IIIB';
  } else if (input.n === 'pN2a' || (tGroup === 'T3' && (input.n === 'pN1mi' || input.n === 'pN1a'))) {
    anatomicStage = 'IIIA';
  } else if ((tGroup === 'T3' && (input.n === 'pN0' || input.n === 'pN0(i+)')) || (tGroup === 'T2' && (input.n === 'pN1mi' || input.n === 'pN1a'))) {
    anatomicStage = 'IIB';
  } else if ((tGroup === 'T2' && (input.n === 'pN0' || input.n === 'pN0(i+)')) || (tGroup === 'T1' && input.n === 'pN1a')) {
    anatomicStage = 'IIA';
  } else if (tGroup === 'T1' && input.n === 'pN1mi') {
    anatomicStage = 'IB';
  } else if (tGroup === 'Tis' && (input.n === 'pN0' || input.n === 'pN0(i+)')) {
    anatomicStage = '0';
  } else {
    anatomicStage = 'IA';
  }

  const isNodeNegative = input.n === 'pN0' || input.n === 'pN0(i+)';
  const oncotypeDownstagedToIA =
    !input.hasDistantMetastasis &&
    (tGroup === 'T1' || tGroup === 'T2') &&
    isNodeNegative &&
    input.erPositive &&
    !input.her2Positive &&
    typeof input.oncotypeRs === 'number' &&
    Number.isFinite(input.oncotypeRs) &&
    input.oncotypeRs >= 0 &&
    input.oncotypeRs < 11;

  let prognosticNote = '';
  if (input.hasDistantMetastasis) {
    prognosticNote = 'Giai đoạn IV (M1): Không phân tầng lại bằng điểm tiên lượng sớm; bắt buộc sinh thiết lại ổ di căn + NGS/ctDNA + gBRCA + PD-L1 (nếu TNBC).';
  } else if (oncotypeDownstagedToIA) {
    prognosticNote = `🟢 QUY TẮC HẠ BẬC ĐA GEN AJCC 8th: pT1–T2 pN0 M0 ER(+) HER2(−) kèm Oncotype DX RS < 11 (bất kể Grade ${input.grade}) → HẠ XUỐNG Pathologic Prognostic Stage IA!`;
  } else if (tGroup === 'T2' && isNodeNegative && input.grade === 1 && input.erPositive && input.prPositive && !input.her2Positive) {
    prognosticNote = '🟢 Ví dụ điển hình AJCC 8th: T2N0M0 (Giải phẫu IIA) nhưng Grade 1, ER+, PR+, HER2(−) → HẠ XUỐNG Pathologic Prognostic Stage IA!';
  } else if (tGroup === 'T1' && isNodeNegative && input.grade === 3 && !input.erPositive && !input.prPositive && !input.her2Positive) {
    prognosticNote = '🔴 Ví dụ điển hình AJCC 8th: T1N0M0 (Giải phẫu IA) nhưng Grade 3, Triple-Negative (ER−/PR−/HER2−) → NÂNG LÊN Pathologic Prognostic Stage IIA!';
  } else if (input.n === 'pN0(i+)') {
    prognosticNote = 'Lưu ý pN0(i+) (ITC ≤0,2 mm hoặc ≤200 tế bào): KHÔNG xếp vào N1 (vẫn thuộc N0 giải phẫu), nhưng nếu còn ITC sau hóa trị tân bổ trợ thì KHÔNG được tính đạt pCR chuẩn (ypT0/Tis ypN0)!';
  } else if (input.tMode === 'T4d') {
    prognosticNote = '🔴 T4d (Ung thư vú Dạng Viêm — IBC): Chẩn đoán LÂM SÀNG (hồng ban + da cam ≥1/3 vú, <6 tháng) → BẮT BUỘC phác đồ tam mô thức NAC → MRM+ALND (CẤM BCS/SLNB/tái tạo tức thì) → PMRT+RNI!';
  } else {
    prognosticNote = `AJCC 8th bắt buộc báo cáo song hành Anatomic Stage (${anatomicStage}) và Prognostic Stage (tích hợp T + N + M + Grade ${input.grade} + ER${input.erPositive ? '+' : '−'} / PR${input.prPositive ? '+' : '−'} / HER2${input.her2Positive ? '+' : '−'}). Lưu ý LCIS cổ điển đã bị loại hoàn toàn khỏi TNM AJCC 8th.`;
  }

  const systemicImagingRequired =
    input.hasDistantMetastasis ||
    tGroup === 'T3' ||
    tGroup === 'T4' ||
    input.n === 'pN2a' ||
    input.n === 'pN3a' ||
    input.n === 'pN3c';

  const systemicImagingNote = systemicImagingRequired
    ? '🟡 CHỈ ĐỊNH BILAN TẦM SOÁT DI CĂN XA (NCCN v2.2026): CT Ngực + CT/MRI Bụng–Chậu có cản quang + Xạ hình xương hoặc FDG-PET/CT (do cT3–4 / cN2–3 / IBC / M1). MRI não chỉ chụp khi có triệu chứng thần kinh.'
    : '🟢 GIAI ĐOẠN SỚM I–II KHÔNG TRIỆU CHỨNG: KHÔNG chỉ định chụp CT ngực–bụng, Xạ hình xương hay PET-CT thường quy (dương thật <1–2%, dễ dương giả trì hoãn mổ!). Chỉ làm xét nghiệm máu cơ bản (CTM, gan, ALP, thận).';

  return {
    pT,
    roundingApplied,
    roundingNote,
    anatomicStage,
    prognosticNote,
    oncotypeDownstagedToIA,
    systemicImagingRequired,
    systemicImagingNote,
  };
}

/**
 * Evaluates HR+/HER2- Early Breast Cancer adjuvant escalation eligibility:
 * monarchE (Abemaciclib 2y), NATALEE (Ribociclib 3y), and OlympiA (Olaparib 1y).
 */
export function evaluateAdjuvantCdk46(
  input: AdjuvantCdk46Input
): AdjuvantCdk46Result {
  const n = Math.max(0, Math.floor(input.positiveNodes));

  // monarchE (Abemaciclib 150 mg BID x 2y)
  let monarchEEligible = false;
  let monarchECohort = 'Không đạt tiêu chuẩn monarchE (yêu cầu có ít nhất 1 hạch nách dương tính kèm nguy cơ cao).';
  if (n >= 4) {
    monarchEEligible = true;
    monarchECohort = 'Đạt Cohort 1 monarchE (≥ 4 hạch nách dương tính) → Abemaciclib 150 mg × 2 lần/ngày × 2 năm + ET (7y iDFS Δ +6,5%, đạt OS HR 0,842!).';
  } else if (n >= 1 && (input.pT === 'T3' || input.pT === 'T4' || input.grade === 3)) {
    monarchEEligible = true;
    monarchECohort = 'Đạt Cohort 1 monarchE (1–3 hạch dương tính kèm T ≥ 5 cm hoặc Grade 3) → Abemaciclib 150 mg × 2 lần/ngày × 2 năm + ET.';
  } else if (n >= 1 && input.ki67Pct >= 20) {
    monarchEEligible = true;
    monarchECohort = 'Đạt Cohort 2 monarchE (1–3 hạch dương tính kèm Ki-67 ≥ 20%) → Abemaciclib 150 mg × 2 lần/ngày × 2 năm + ET.';
  }

  // NATALEE (Ribociclib 400 mg 3w-on/1w-off x 3y)
  let nataleeEligible = false;
  let nataleeReason = 'Không đạt tiêu chuẩn NATALEE (VD: T1N0 hoặc T2N0 Grade 1 / Grade 2 không có Ki-67 ≥20% hay nguy cơ đa gen cao).';

  if (n >= 4 || input.pT === 'T4' || (input.pT === 'T3' && n >= 1)) {
    nataleeEligible = true;
    nataleeReason = 'Đạt chuẩn NATALEE (Giai đoạn III) → Ribociclib 400 mg/ngày (3 tuần uống / 1 tuần nghỉ) × 3 năm + AI (± OFS) (5y iDFS Δ +4,5%, HR 0,716; OS HR 0,800).';
  } else if (input.pT === 'T3' || (input.pT === 'T2' && n >= 1) || (input.pT === 'T1' && n >= 1)) {
    nataleeEligible = true;
    nataleeReason = 'Đạt chuẩn NATALEE (Giai đoạn IIA có N1 hoặc Giai đoạn IIB: T2N1 / T3N0) → Ribociclib 400 mg × 3 năm + AI (± OFS).';
  } else if (
    input.pT === 'T2' &&
    n === 0 &&
    (input.grade === 3 || (input.grade === 2 && (input.ki67Pct >= 20 || input.highGenomicRisk)))
  ) {
    nataleeEligible = true;
    nataleeReason = '🟢 Đạt chuẩn NATALEE NHÓM N0 NGUY CƠ CAO (Stage IIA T2N0 kèm Grade 3 HOẶC Grade 2 + Ki-67 ≥20% / nguy cơ đa gen cao) → Lợi thế bao phủ rộng hơn monarchE!';
  }

  // OlympiA (Olaparib 300 mg BID x 1y for gBRCA1/2+)
  const olympiaEligible =
    input.gBrcaMutated && (n >= 4 || input.postNacNonPcrCpsEgGe3);
  const olympiaReason = olympiaEligible
    ? 'Đạt chuẩn OlympiA (gBRCA1/2+ kèm ≥4 hạch dương tính nếu mổ trước HOẶC non-pCR với CPS+EG ≥3 sau NAC) → Olaparib 300 mg × 2 lần/ngày × 1 năm (cải thiện OS HR 0,68!).'
    : input.gBrcaMutated
      ? 'Có đột biến gBRCA1/2(+) nhưng ở phân nhóm HR+/HER2− chưa đạt ngưỡng OlympiA (yêu cầu ≥4 hạch dương tính hoặc non-pCR kèm CPS+EG ≥3).'
      : 'Không mang đột biến dòng mầm gBRCA1/2 → không chỉ định Olaparib bổ trợ.';

  const conflictWarning =
    olympiaEligible && (monarchEEligible || nataleeEligible)
      ? '🔴 CẢNH BÁO AN TOÀN: KHÔNG BAO GIỜ phối hợp đồng thời Olaparib + CDK4/6i! Khi đủ tiêu chuẩn cả hai ở BN gBRCA1/2(+), ưu tiên cân nhắc Olaparib (đã chứng minh giảm tử vong mạnh HR 0,68) hoặc thảo luận MDT về trình tự xử trí.'
      : undefined;

  return {
    monarchEEligible,
    monarchECohort,
    nataleeEligible,
    nataleeReason,
    olympiaEligible,
    olympiaReason,
    conflictWarning,
  };
}

/**
 * Mandatory FDA & NCCN v2.2026 T-DXd Interstitial Lung Disease (ILD) management calculator
 * (5S Protocol — Section 7.2.2).
 */
export function evaluateTdxdIldAction(input: TdxdIldInput): TdxdIldResult {
  const monitoringNote =
    'Tầm soát chủ động HRCT phổi mỗi ≤ 12 tuần (rút ngắn còn 6–9 tuần nếu nguy cơ cao: bệnh phổi nền, suy thận, người châu Á, ho/khó thở nhẹ). Dự phòng chống nôn 3 thuốc (5-HT3 + NK1 + Dexamethasone) ngay chu kỳ 1!';

  if (input.grade === 'grade2_plus') {
    return {
      tone: 'rose',
      verdict: '🔴 NGỪNG VĨNH VIỄN T-DXd NGAY LẬP TỨC (KHÔNG BAO GIỜ TÁI SỬ DỤNG LẠI!)',
      doseAction: 'Cấm tuyệt đối tái thử thách T-DXd ở mọi trường hợp ILD có triệu chứng (Độ ≥ 2).',
      steroidProtocol:
        'Khởi trị ngay Corticoid liều cao ≥ 1 mg/kg/ngày (Prednisolone uống hoặc Methylprednisolone IV nếu Độ 3–4), giảm liều chậm trong ≥ 4 tuần + Hội chẩn Hô hấp tích cực & oxy/thông khí hỗ trợ.',
      monitoringNote,
    };
  }

  // Grade 1 asymptomatic (CT only)
  if (input.onsetAfterDay22 && input.recoveryBucket === 'gt_49d') {
    return {
      tone: 'rose',
      verdict: '🔴 NGỪNG VĨNH VIỄN T-DXd (Quy tắc dừng kéo dài > 49 ngày)',
      doseAction:
        'ILD Độ 1 xảy ra SAU Ngày 22 điều trị và chưa hồi phục về Độ 0 sau > 49 ngày kể từ liều cuối → BẮT BUỘC NGỪNG VĨNH VIỄN T-DXd!',
      steroidProtocol:
        'Tạm ngưng T-DXd từ khi phát hiện; cân nhắc Prednisolone ~0,5 mg/kg/ngày và hội chẩn CĐHA + Hô hấp loại trừ nhiễm trùng cơ hội.',
      monitoringNote,
    };
  }

  if (input.recoveryBucket === 'le_28d') {
    return {
      tone: 'amber',
      verdict: '🟡 TẠM NGƯNG T-DXd NGAY → Tái dùng GIỮ NGUYÊN LIỀU 5,4 mg/kg khi hồi phục hoàn toàn về Độ 0',
      doseAction:
        'Hồi phục hoàn toàn về Độ 0 trong ≤ 28 ngày kể từ ngày khởi phát → Được phép tái sử dụng T-DXd cùng liều 5,4 mg/kg (KHÔNG truyền tiếp khi chưa về Độ 0!).',
      steroidProtocol:
        'Cân nhắc khởi trị Prednisolone ~0,5 mg/kg/ngày ngay khi phát hiện Độ 1 trên CT; hội chẩn CĐHA + Hô hấp loại trừ nhiễm trùng.',
      monitoringNote,
    };
  }

  return {
    tone: 'orange',
    verdict: '🟠 TẠM NGƯNG T-DXd NGAY → Tái dùng GIẢM 1 BẬC LIỀU XUỐNG 4,4 mg/kg khi về Độ 0',
    doseAction:
      'Hồi phục hoàn toàn về Độ 0 sau > 28 ngày (và không vi phạm mốc >49 ngày sau Ngày 22) → Tái sử dụng T-DXd bắt buộc GIẢM 1 BẬC LIỀU xuống 4,4 mg/kg.',
    steroidProtocol:
      'Cân nhắc khởi trị Prednisolone ~0,5 mg/kg/ngày; chỉ tái dùng sau khi phim HRCT xác nhận hồi phục hoàn toàn về Độ 0.',
    monitoringNote,
  };
}
