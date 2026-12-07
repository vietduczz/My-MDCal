import type {
  AntibioticsFormState,
  DiagnosisDef,
  DrugClassSafetyRow,
} from '../types';

export const INITIAL_ANTIBIOTICS_FORM: AntibioticsFormState = {
  diagnosisId: null,
  tierId: null,
  selectedDrugIds: [],

  ageYears: '',
  sex: null,
  weightKg: '',
  heightCm: '',
  scrInput: '',
  scrUnit: 'umol/L',
  onHemodialysis: false,

  liverStatus: 'normal',
  betaLactamAllergy: 'none',
  isPregnantOrLactating: false,

  onValproate: false,
  onMethotrexate: false,
  onCisplatin: false,
  onWarfarin: false,
  onQtDrugOndansetron: false,
  suspectMrsa: false,
  suspectPseudomonasMdr: false,
  suspectAnaerobes: false,
};

/**
 * Representative Febrile Neutropenia / Oncology Sepsis benchmark case:
 * Male, 62y, 65 kg, 168 cm (IBW = 64.0 kg -> uses IBW; SCr 132.6 umol/L = 1.5 mg/dL -> CrCl = 46.2 mL/min)
 * Diagnosis: Sốt giảm bạch cầu hạt (Nguy cơ cao), Selected: Cefepime + Vancomycin
 */
export const SAMPLE_ANTIBIOTICS_FORM: AntibioticsFormState = {
  diagnosisId: 'febrile_neutropenia',
  tierId: 'fn_high_risk',
  selectedDrugIds: ['cefepime', 'vancomycin'],

  ageYears: '62',
  sex: 'male',
  weightKg: '65',
  heightCm: '168',
  scrInput: '132,6',
  scrUnit: 'umol/L',
  onHemodialysis: false,

  liverStatus: 'normal',
  betaLactamAllergy: 'none',
  isPregnantOrLactating: false,

  onValproate: false,
  onMethotrexate: false,
  onCisplatin: true,
  onWarfarin: false,
  onQtDrugOndansetron: false,
  suspectMrsa: true,
  suspectPseudomonasMdr: false,
  suspectAnaerobes: false,
};

export const DIAGNOSES_15: DiagnosisDef[] = [
  // === CHƯƠNG I — NHIỄM KHUẨN HÔ HẤP (4 chẩn đoán) ===
  {
    index: 1,
    id: 'copd_exacerbation',
    chapter: 'respiratory',
    chapterLabel: 'Chương I · Hô hấp',
    name: '1. Đợt cấp COPD',
    shortName: 'Đợt cấp COPD',
    tiers: [
      {
        id: 'copd_mild',
        label: 'Nhẹ (Anthonisen Type I–II, ngoại trú / nhập viện nhẹ)',
        recommendedDrugIds: [
          'amoxicillin_clavulanate',
          'ampicillin_sulbactam',
          'moxifloxacin',
          'levofloxacin',
        ],
        regimenSummary:
          'Amoxicillin-clavulanate hoặc Ampicillin-sulbactam; hoặc Moxifloxacin; hoặc Levofloxacin',
        standardDosing:
          'Amox-clav / Ampi-sulb: 3 g/ngày (PO/IV); Moxifloxacin: 400 mg/24h; Levofloxacin: 750 mg/24h',
        durationAndNotes:
          '5–10 ngày. Chỉ định KS khi đủ 3 TC Anthonisen (tăng khó thở, tăng đờm, đờm mủ), 2/3 TC có đờm mủ, hoặc cần thở máy.',
      },
      {
        id: 'copd_mod',
        label: 'Trung bình',
        recommendedDrugIds: [
          'cefotaxime',
          'ceftriaxone',
          'amikacin',
          'ciprofloxacin',
          'levofloxacin',
        ],
        regimenSummary:
          '(Cefotaxime hoặc Ceftriaxone) + (Amikacin, Ciprofloxacin hoặc Levofloxacin)',
        standardDosing:
          'Cefotaxime 1 g × 3/ngày hoặc Ceftriaxone 1 g × 3/ngày IV + Amikacin 15 mg/kg/24h hoặc Cipro 1 g/ngày (PO) / Levo 500 mg/24h',
        durationAndNotes: '5–10 ngày. Đánh giá lại đáp ứng lâm sàng sau 48–72 giờ.',
      },
      {
        id: 'copd_severe',
        label: 'Nặng / Nguy kịch (phủ P. aeruginosa)',
        recommendedDrugIds: [
          'imipenem_cilastatin',
          'amikacin',
          'ciprofloxacin',
          'levofloxacin',
        ],
        regimenSummary:
          'Imipenem-cilastatin + (Amikacin, Ciprofloxacin hoặc Levofloxacin)',
        standardDosing:
          'Imipenem 50 mg/kg/ngày chia 3–4 IV + Amikacin 15 mg/kg/24h hoặc Cipro 400 mg × 2/ngày IV hoặc Levo 750 mg/24h IV',
        durationAndNotes: '5–10 ngày. Phủ P. aeruginosa ở BN nặng / thở máy.',
      },
    ],
  },
  {
    index: 2,
    id: 'cap',
    chapter: 'respiratory',
    chapterLabel: 'Chương I · Hô hấp',
    name: '2. Viêm phổi cộng đồng (CAP)',
    shortName: 'Viêm phổi cộng đồng (CAP)',
    tiers: [
      {
        id: 'cap_curb01_healthy',
        label: 'CURB-65 = 0–1 (Khỏe mạnh, không dùng KS 3 tháng)',
        recommendedDrugIds: ['amoxicillin', 'erythromycin'],
        regimenSummary: 'Amoxicillin hoặc Erythromycin',
        standardDosing:
          'Amoxicillin 500 mg × 3/ngày (PO/IV) hoặc Erythromycin 2 g/ngày chia 4',
        durationAndNotes:
          '7–10 ngày (vi khuẩn điển hình); 14 ngày (không điển hình / P. aeruginosa).',
      },
      {
        id: 'cap_curb01_comorbid',
        label: 'CURB-65 = 0–1 (Có bệnh nền / Ung thư / Dùng KS 3 tháng)',
        recommendedDrugIds: [
          'moxifloxacin',
          'levofloxacin',
          'amoxicillin_clavulanate',
          'amoxicillin',
          'erythromycin',
        ],
        regimenSummary:
          'Moxifloxacin hoặc Levofloxacin; HOẶC Amoxicillin liều cao / Amox-clav + Macrolid',
        standardDosing:
          'Moxi 400 mg/24h hoặc Levo 500–750 mg/24h; Amox / Amox-clav 1 g × 3/ngày + Erythromycin',
        durationAndNotes: 'Bệnh nhân ung thư / suy giảm miễn dịch luôn xếp nhóm có bệnh nền.',
      },
      {
        id: 'cap_curb2',
        label: 'CURB-65 = 2 (Nội trú khoa nội)',
        recommendedDrugIds: [
          'ceftriaxone',
          'cefotaxime',
          'ampicillin_sulbactam',
          'amoxicillin',
          'erythromycin',
          'levofloxacin',
          'moxifloxacin',
        ],
        regimenSummary:
          '(Amoxicillin, Cefotaxime, Ceftriaxone hoặc Ampicillin-sulbactam) + Macrolid / FQ hô hấp',
        standardDosing:
          'Amox 1 g × 3; Cefotaxime 1 g × 3; Ceftriaxone 1 g × 2; Ampi-sulb 1,5 g × 3 IV + Erythromycin / FQ',
        durationAndNotes: 'Chuyển đường uống (PO) khi hết sốt ≥ 24–48h, huyết động ổn định.',
      },
      {
        id: 'cap_curb35',
        label: 'CURB-65 = 3–5 (Nặng / ICU)',
        recommendedDrugIds: [
          'ceftriaxone',
          'cefotaxime',
          'amoxicillin_clavulanate',
          'levofloxacin',
          'ciprofloxacin',
          'piperacillin_tazobactam',
          'cefepime',
          'meropenem',
          'vancomycin',
          'cotrimoxazole',
        ],
        regimenSummary:
          '(Amox-clav, Cefotaxime hoặc Ceftriaxone) + (Macrolid hoặc Levofloxacin / Ciprofloxacin)',
        standardDosing:
          'Amox-clav 1–2 g × 3 IV; Cefotaxime 1 g × 3 IV; Ceftriaxone 2 g/24h IV + Levo 500 mg × 2 IV hoặc Cipro 400 mg × 2 IV',
        durationAndNotes:
          'Nghi P. aeruginosa: Pip-tazo 4,5 g × 3, Cefepime 1–2 g × 3, Imipenem/Meropenem 1 g × 3 + Cipro/Levo/AG. Nghi MRSA: + Vancomycin 1 g/12h IV. Nghi PCP: Co-trimoxazole.',
      },
    ],
  },
  {
    index: 3,
    id: 'hap',
    chapter: 'respiratory',
    chapterLabel: 'Chương I · Hô hấp',
    name: '3. Viêm phổi bệnh viện (HAP)',
    shortName: 'Viêm phổi bệnh viện (HAP)',
    tiers: [
      {
        id: 'hap_early',
        label: 'Sớm (< 5 ngày, không YTNC đa kháng MDR)',
        recommendedDrugIds: [
          'ceftriaxone',
          'cefotaxime',
          'cefepime',
          'piperacillin_tazobactam',
          'levofloxacin',
          'moxifloxacin',
        ],
        regimenSummary:
          'Ceftriaxone; Cefotaxime; Cefepime; Piperacillin-tazobactam; Levofloxacin hoặc Moxifloxacin',
        standardDosing:
          'Ceftriaxone 1–2 g/24h; Cefotaxime 1–2 g/8h; Cefepime 1–2 g/12h; Pip-tazo 4,5 g/8h; Levo 750 mg/24h; Moxi 400 mg/24h (IV)',
        durationAndNotes: '10–14 ngày (kéo dài 21 ngày nếu P. aeruginosa, Acinetobacter, MRSA).',
      },
      {
        id: 'hap_late_mod',
        label: 'Muộn nhẹ–vừa (≥ 5 ngày hoặc có YTNC MDR)',
        recommendedDrugIds: [
          'cefepime',
          'piperacillin_tazobactam',
          'imipenem_cilastatin',
          'meropenem',
          'levofloxacin',
          'moxifloxacin',
          'vancomycin',
        ],
        regimenSummary:
          'Cefepime, Pip-tazo, Imipenem-cilastatin, Meropenem hoặc Levo/Moxi ± Vancomycin',
        standardDosing:
          'Cefepime 1–2 g/8–12h; Pip-tazo 4,5 g/6h; Imipenem 500 mg/8h; Meropenem 500 mg/8h ± Vancomycin 1 g/12h IV',
        durationAndNotes:
          'YTNC MDR: dùng KS trong 90 ngày, nằm viện ≥ 5 ngày, chăm sóc y tế dài hạn.',
      },
      {
        id: 'hap_late_icu',
        label: 'Muộn nặng (ICU / Thở máy)',
        recommendedDrugIds: [
          'meropenem',
          'imipenem_cilastatin',
          'cefepime',
          'piperacillin_tazobactam',
          'ciprofloxacin',
          'levofloxacin',
          'amikacin',
          'gentamicin',
          'vancomycin',
        ],
        regimenSummary:
          '(Cefepime, Pip-tazo, Imipenem hoặc Meropenem) + (Cipro, Levo, Gentamicin hoặc Amikacin) ± Vancomycin',
        standardDosing:
          'Cefepime 1–2 g/8–12h; Pip-tazo 4,5 g/6h; Imipenem 0,5–1 g/6h; Meropenem 1 g/8h + Cipro 400 mg/8h / Levo 750 mg/24h / Genta 5–7 mg/kg/24h / Amikacin 15–20 mg/kg/24h ± Vanco 1 g/12h',
        durationAndNotes:
          'ESBL: Carbapenem ± AG (thay thế Pip-tazo). MDR P. aeruginosa: Carbapenem / Pip-tazo + AG / Cipro. 14–21 ngày.',
      },
    ],
  },
  {
    index: 4,
    id: 'lung_abscess',
    chapter: 'respiratory',
    chapterLabel: 'Chương I · Hô hấp',
    name: '4. Áp xe phổi',
    shortName: 'Áp xe phổi',
    tiers: [
      {
        id: 'abscess_base',
        label: 'Phác đồ nền (phối hợp ≥ 2 KS IV/IM)',
        recommendedDrugIds: [
          'amoxicillin_clavulanate',
          'ampicillin_sulbactam',
          'gentamicin',
          'amikacin',
        ],
        regimenSummary:
          '(Amoxicillin-clavulanate hoặc Ampicillin-sulbactam) + (Gentamicin hoặc Amikacin)',
        standardDosing:
          'Amox-clav / Ampi-sulb 3–6 g/ngày IV + Gentamicin 3–5 mg/kg/24h IM hoặc Amikacin 15 mg/kg/24h IV/IM',
        durationAndNotes: '≥ 4–6 tuần (đến khi hết hình ảnh hang / ổ áp xe trên X-quang / CT).',
      },
      {
        id: 'abscess_special',
        label: 'Nghi Gram âm / Kỵ khí (đờm hôi) / Tụ cầu kháng thuốc',
        recommendedDrugIds: [
          'cefotaxime',
          'metronidazole',
          'vancomycin',
          'amikacin',
        ],
        regimenSummary:
          'Gram(-): Cefotaxime + AG; Kỵ khí (đờm hôi): + Metronidazole; Tụ cầu kháng thuốc: Vancomycin (± Amikacin)',
        standardDosing:
          'Cefotaxime 3–6 g/ngày IV; Metronidazole 500 mg × 2–3/ngày IV; Vancomycin 1–2 g/ngày IV',
        durationAndNotes:
          'Phối hợp dẫn lưu tư thế, nội soi phế quản hút mủ nếu cần. Thời gian ≥ 4–6 tuần.',
      },
    ],
  },

  // === CHƯƠNG II — NHIỄM KHUẨN HUYẾT & SỐC NHIỄM KHUẨN (1 chẩn đoán) ===
  {
    index: 5,
    id: 'sepsis_shock',
    chapter: 'sepsis',
    chapterLabel: 'Chương II · Nhiễm khuẩn huyết',
    name: '5. Nhiễm khuẩn huyết & Sốc nhiễm khuẩn',
    shortName: 'NKH & Sốc nhiễm khuẩn',
    tiers: [
      {
        id: 'sepsis_comm',
        label: 'Chưa rõ ổ, miễn dịch bình thường, không nguy cơ NKBV',
        recommendedDrugIds: [
          'piperacillin_tazobactam',
          'ceftriaxone',
          'cefotaxime',
          'cefoperazone',
          'cefepime',
          'ciprofloxacin',
          'levofloxacin',
          'moxifloxacin',
          'amikacin',
          'cefazolin',
          'vancomycin',
          'metronidazole',
        ],
        regimenSummary:
          '(Pip-tazo, Ceftriaxone, Cefotaxime, Cefoperazone hoặc Cefepime) + (Cipro, Levo, Moxi hoặc Amikacin)',
        standardDosing:
          'Pip-tazo 4,5 g/6–8h; Ceftriaxone 1–2 g/24h (max 4 g); Cefepime 1–2 g/12h (nặng 2 g/8h); Cipro 400 mg/8–12h; Levo 500–750 mg/24h; Moxi 400 mg/24h; Amikacin 16–24 mg/kg/24h',
        durationAndNotes:
          'Dùng KS IV trong giờ đầu! Cấy máu 2 vị trí trước KS (không trì hoãn > 45 phút). Nghi MSSA: + Cefazolin; nghi MRSA: + Vancomycin 1 g/12h; nghi kỵ khí: + Metronidazole (nạp 15 mg/kg, duy trì 7,5 mg/kg/6h).',
      },
      {
        id: 'sepsis_neutropenic',
        label: 'Giảm bạch cầu hạt (< 0,5 G/L)',
        recommendedDrugIds: [
          'imipenem_cilastatin',
          'meropenem',
          'piperacillin_tazobactam',
          'ciprofloxacin',
          'levofloxacin',
          'moxifloxacin',
          'amikacin',
        ],
        regimenSummary:
          '(Imipenem-cilastatin, Meropenem hoặc Piperacillin-tazobactam) + (FQ hoặc Amikacin)',
        standardDosing:
          'Imipenem 0,5–1 g/6h (max 4 g/ngày); Meropenem 1 g/8h (max 2 g/8h); Pip-tazo 4,5 g/6h + FQ hoặc Amikacin',
        durationAndNotes:
          'Thông thường 7–14 ngày (kéo dài hơn nếu ổ sâu / tụ cầu / nấm hoặc chưa hồi phục ANC).',
      },
      {
        id: 'sepsis_mdr',
        label: 'Có nguy cơ NKBV / Đa kháng (MDR)',
        recommendedDrugIds: [
          'meropenem',
          'imipenem_cilastatin',
          'piperacillin_tazobactam',
          'amikacin',
          'ciprofloxacin',
          'fosfomycin',
          'vancomycin',
        ],
        regimenSummary:
          '(Imipenem, Meropenem hoặc Pip-tazo) + (FQ, Amikacin hoặc Fosfomycin) ± Vancomycin',
        standardDosing:
          'Như trên; Fosfomycin 4 g/8h hoặc 4–8 g/12h IV (tối đa 16 g/ngày); Vancomycin 1 g/12h IV',
        durationAndNotes:
          'Xem xét truyền kéo dài Beta-lactam (Imipenem / Meropenem / Pip-tazo 3–4h) trong sốc nhiễm khuẩn.',
      },
    ],
  },

  // === CHƯƠNG IV & V — DA MÔ MỀM & TIÊU HÓA (5 chẩn đoán) ===
  {
    index: 6,
    id: 'cellulitis',
    chapter: 'skin_gi',
    chapterLabel: 'Chương IV & V · Da & Tiêu hóa',
    name: '6. Viêm mô bào',
    shortName: 'Viêm mô bào',
    tiers: [
      {
        id: 'cellulitis_std',
        label: 'Nhẹ – Trung bình / Nặng',
        recommendedDrugIds: [
          'amoxicillin_clavulanate',
          'ceftriaxone',
          'cefazolin',
        ],
        regimenSummary:
          'Amoxicillin-clavulanate hoặc Ceftriaxone (nếu nghi MSSA nặng cân nhắc Cefazolin)',
        standardDosing:
          'Amox-clav 1,5–2 g (tính theo amoxicillin)/ngày chia 3 (PO nhẹ, IV nặng); Ceftriaxone 1–2 g/24h IV (nặng đến 4 g/ngày)',
        durationAndNotes:
          '≥ 10 ngày. Nếu kèm huyết khối tĩnh mạch nông / sâu phối hợp chống đông.',
      },
    ],
  },
  {
    index: 7,
    id: 'bacterial_diarrhea',
    chapter: 'skin_gi',
    chapterLabel: 'Chương IV & V · Da & Tiêu hóa',
    name: '7. Tiêu chảy do vi khuẩn',
    shortName: 'Tiêu chảy do vi khuẩn',
    tiers: [
      {
        id: 'diarrhea_enteric',
        label: 'E. coli, Campylobacter, Salmonella, Shigella, Yersinia',
        recommendedDrugIds: ['ciprofloxacin', 'ceftriaxone', 'cotrimoxazole'],
        regimenSummary:
          'Ưu tiên: Ciprofloxacin; Thay thế: Ceftriaxone IV hoặc Co-trimoxazole',
        standardDosing:
          'Cipro 500 mg × 2/ngày PO; Ceftriaxone 50–100 mg/kg/ngày IV; Co-trimoxazole 960 mg × 2/ngày PO',
        durationAndNotes:
          '5 ngày (Shigella / E. coli / Salmonella); 10–14 ngày (S. typhi / paratyphi — thương hàn).',
      },
      {
        id: 'diarrhea_cholera',
        label: 'Tả (Vibrio cholerae)',
        recommendedDrugIds: ['ciprofloxacin', 'erythromycin'],
        regimenSummary: 'Ciprofloxacin; Thay thế: Erythromycin',
        standardDosing:
          'Cipro 500 mg × 2/ngày PO; Erythromycin 1 g/ngày chia 4 PO',
        durationAndNotes: '3 ngày. Bù nước – điện giải là nền tảng.',
      },
      {
        id: 'diarrhea_cdiff',
        label: 'Viêm đại tràng do C. difficile',
        recommendedDrugIds: ['metronidazole', 'vancomycin'],
        regimenSummary: 'Ưu tiên: Metronidazole PO; Thay thế / nặng: Vancomycin PO',
        standardDosing:
          'Metronidazole 250 mg / 6h PO; Vancomycin 250 mg / 6h PO (dạng uống / pha ống tiêm uống)',
        durationAndNotes: '7–10 ngày. Ngừng ngay kháng sinh gây bệnh nếu có thể.',
      },
    ],
  },
  {
    index: 8,
    id: 'biliary_infection',
    chapter: 'skin_gi',
    chapterLabel: 'Chương IV & V · Da & Tiêu hóa',
    name: '8. Nhiễm khuẩn đường mật',
    shortName: 'Nhiễm khuẩn đường mật',
    tiers: [
      {
        id: 'biliary_grade1',
        label: 'Độ I (Nhẹ)',
        recommendedDrugIds: [
          'ampicillin_sulbactam',
          'cefazolin',
          'cefoxitin',
          'ceftriaxone',
        ],
        regimenSummary:
          'Ampicillin-sulbactam; hoặc Cefazolin / Cefoxitin / Ceftriaxone',
        standardDosing:
          'Ampi-sulb 1,5–3 g / 6h IV; Ceftriaxone 2 g / 24h IV',
        durationAndNotes: '5–7 ngày. Dẫn lưu đường mật (ERCP / PTBD) khi có tắc mật.',
      },
      {
        id: 'biliary_grade23',
        label: 'Độ II–III (Trung bình – Nặng)',
        recommendedDrugIds: [
          'piperacillin_tazobactam',
          'ceftriaxone',
          'cefepime',
          'cefoperazone',
          'ampicillin_sulbactam',
          'meropenem',
          'imipenem_cilastatin',
          'ciprofloxacin',
          'levofloxacin',
          'moxifloxacin',
          'metronidazole',
          'gentamicin',
          'amikacin',
        ],
        regimenSummary:
          'LC1: Ampi-sulb, Pip-tazo, Ceftriaxone, Cefepime, Cefoperazone, Genta/Amikacin (+ Metronidazole nếu nặng) | LC2: FQ (+ Metro) hoặc Carbapenem',
        standardDosing:
          'Pip-tazo 4,5 g/6h; Ceftriaxone 2–4 g/24h; Cefepime 1–2 g/12h; Cefoperazone 2 g/12h; Genta 80 mg/8h; Amikacin 5 mg/kg/8h; Cipro 500 mg/12h; Levo 500 mg/24h; Moxi 400 mg/24h; Meropenem 1 g/8h; Imipenem 1–2 g/12h; Metronidazole 500 mg/8h IV',
        durationAndNotes:
          '7–14 ngày. Lưu ý GIẢM LIỀU Cefoperazone nếu tắc mật nặng / suy gan (tối đa 2–4 g/ngày).',
      },
    ],
  },
  {
    index: 9,
    id: 'liver_abscess',
    chapter: 'skin_gi',
    chapterLabel: 'Chương IV & V · Da & Tiêu hóa',
    name: '9. Áp xe gan do vi khuẩn',
    shortName: 'Áp xe gan vi khuẩn',
    tiers: [
      {
        id: 'liver_abscess_all',
        label: 'Tất cả mức độ (Bảng II.16 BYT)',
        recommendedDrugIds: [
          'piperacillin_tazobactam',
          'ceftriaxone',
          'cefepime',
          'cefoperazone',
          'ampicillin_sulbactam',
          'meropenem',
          'imipenem_cilastatin',
          'ciprofloxacin',
          'levofloxacin',
          'metronidazole',
          'amikacin',
          'gentamicin',
        ],
        regimenSummary:
          'Tương tự NK đường mật độ II–III (Ampi-sulb, Pip-tazo, Ceftriaxone, Cefepime, Cefoperazone, FQ, AG, Carbapenem) + Metronidazole nếu nghi kỵ khí',
        standardDosing:
          'Liều IV tương tự bảng Nhiễm khuẩn đường mật; Metronidazole 500 mg/8h IV',
        durationAndNotes:
          '2–4 tuần (IV tối thiểu 2 tuần rồi chuyển PO). Chọc hút / dẫn lưu ổ áp xe nếu > 5 cm hoặc dọa vỡ.',
      },
    ],
  },
  {
    index: 10,
    id: 'peritonitis',
    chapter: 'skin_gi',
    chapterLabel: 'Chương IV & V · Da & Tiêu hóa',
    name: '10. Viêm phúc mạc',
    shortName: 'Viêm phúc mạc',
    tiers: [
      {
        id: 'peritonitis_sbp',
        label: 'Tiên phát (SBP — Xơ gan cổ trướng)',
        recommendedDrugIds: [
          'ceftriaxone',
          'cefotaxime',
          'levofloxacin',
          'moxifloxacin',
          'meropenem',
          'imipenem_cilastatin',
          'ciprofloxacin',
        ],
        regimenSummary:
          'Ceftriaxone hoặc Cefotaxime; Levofloxacin hoặc Moxifloxacin; Kháng thuốc: Imipenem / Meropenem / Ciprofloxacin',
        standardDosing:
          'Ceftriaxone 1–2 g/12–24h IV; Cefotaxime 1–2 g/6–8h IV; Levo 750 mg/24h IV; Moxi 400 mg/12–24h IV; Imipenem 500 mg/6h (1 g/8h); Meropenem 1 g/8h; Cipro 400 mg/12h IV',
        durationAndNotes:
          '5–14 ngày. Truyền Albumin 1,5 g/kg trong 6h đầu + 1 g/kg ngày 3. Dự phòng XHTH xơ gan: Ceftriaxone 1 g/ngày hoặc Cipro 400 mg × 2 × 7 ngày.',
      },
      {
        id: 'peritonitis_secondary',
        label: 'Thứ phát (Thủng tạng rỗng, ổ bụng)',
        recommendedDrugIds: [
          'piperacillin_tazobactam',
          'meropenem',
          'imipenem_cilastatin',
          'metronidazole',
        ],
        regimenSummary:
          'Piperacillin-tazobactam + Metronidazole; Nặng: (Imipenem-cilastatin hoặc Meropenem) + Metronidazole',
        standardDosing:
          'Pip-tazo 4,5 g/8h IV; Imipenem 500 mg/6h hoặc 1 g/8h; Meropenem 1 g/8h + Metronidazole 500 mg/8–12h IV',
        durationAndNotes: 'Kết hợp phẫu thuật xử trí ổ nhiễm nguyên phát.',
      },
    ],
  },

  // === CHƯƠNG VI, IX, X & XI — XƯƠNG KHỚP, THẦN KINH, TIẾT NIỆU & SGMD (5 chẩn đoán) ===
  {
    index: 11,
    id: 'osteomyelitis',
    chapter: 'bone_cns_gu_fn',
    chapterLabel: 'Chương VI–XI · Xương, TKTW, Tiết niệu & SGMD',
    name: '11. Viêm xương tủy nhiễm khuẩn',
    shortName: 'Viêm xương tủy',
    tiers: [
      {
        id: 'osteo_mrsa',
        label: 'Nghi MRSA',
        recommendedDrugIds: ['vancomycin', 'levofloxacin'],
        regimenSummary:
          'Vancomycin (thay thế / dị ứng: Levofloxacin PO ± Rifampicin [Ngoài DM 24 KS])',
        standardDosing: 'Vancomycin 1 g/12h IV; Levofloxacin 750 mg/24h PO',
        durationAndNotes: '≥ 6 tuần (IV liều cao kéo dài).',
        outsideListNote: 'Rifampicin [Ngoài danh mục 24 KS] nếu phối hợp đường uống diệt biofilm.',
      },
      {
        id: 'osteo_gram_neg',
        label: 'Nghi P. aeruginosa / Gram âm đường ruột',
        recommendedDrugIds: [
          'cefepime',
          'piperacillin_tazobactam',
          'gentamicin',
          'amikacin',
          'ciprofloxacin',
          'levofloxacin',
          'ceftriaxone',
        ],
        regimenSummary:
          'P. aeruginosa: (Cefepime hoặc Pip-tazo) + (Genta/Amikacin) → sau đó Ciprofloxacin PO | Gram âm ruột: Ceph TH3/4 IV hoặc Levofloxacin',
        standardDosing:
          'Gentamicin 5 mg/kg/24h hoặc Amikacin 15 mg/kg/24h (~2 tuần) → Cipro 500 mg × 2/ngày PO; Levo 500 mg/24h IV/PO',
        durationAndNotes: '3–4 tuần (Gram âm đường ruột) đến 6 tuần (P. aeruginosa).',
      },
    ],
  },
  {
    index: 12,
    id: 'bacterial_meningitis',
    chapter: 'bone_cns_gu_fn',
    chapterLabel: 'Chương VI–XI · Xương, TKTW, Tiết niệu & SGMD',
    name: '12. Viêm màng não mủ',
    shortName: 'Viêm màng não mủ',
    tiers: [
      {
        id: 'meningitis_adult_18_50',
        label: 'Người lớn 18–50 tuổi',
        recommendedDrugIds: ['ceftriaxone', 'cefotaxime', 'vancomycin'],
        regimenSummary:
          'Ceftriaxone hoặc Cefotaxime (± Vancomycin nếu nghi phế cầu kháng thuốc)',
        standardDosing:
          'Ceftriaxone 4 g/ngày (chia 12–24h) IV; Cefotaxime 8–12 g/ngày (chia 4–6h) IV; Vancomycin 30–45 mg/kg/ngày chia 8–12h (trough 15–20 µg/mL)',
        durationAndNotes:
          '10–14 ngày & hết sốt ≥ 3 ngày (Não mô cầu 7d; Hib 10d; Phế cầu 14d; Gram âm/tụ cầu 21d). Dexamethasone 0,6 mg/kg/ngày × 4 ngày trước/cùng KS 15 phút.',
      },
      {
        id: 'meningitis_over50_ic',
        label: '> 50 tuổi hoặc Suy giảm miễn dịch / Ung thư',
        recommendedDrugIds: ['ceftriaxone', 'cefotaxime', 'vancomycin'],
        regimenSummary:
          'Ceftriaxone / Cefotaxime + Ampicillin [Ngoài DM — phủ Listeria] ± Vancomycin',
        standardDosing:
          'Liều VMN cao như trên + bổ sung Ampicillin (phủ Listeria monocytogenes)',
        durationAndNotes: 'Không trì hoãn KS khi chờ chụp CT sọ não.',
        outsideListNote:
          'Ampicillin 2 g mỗi 4 giờ IV [Ngoài danh mục 24 KS] bắt buộc để phủ Listeria ở BN > 50 tuổi / SGMD.',
      },
      {
        id: 'meningitis_postop',
        label: 'Sau chấn thương / Phẫu thuật sọ não / Dò dịch não tủy',
        recommendedDrugIds: [
          'vancomycin',
          'cefepime',
          'meropenem',
          'ciprofloxacin',
          'amikacin',
          'gentamicin',
        ],
        regimenSummary: 'Vancomycin + (Cefepime hoặc Meropenem)',
        standardDosing:
          'Vancomycin 30–45 mg/kg/ngày + Cefepime 6 g/ngày (chia 8h) hoặc Meropenem 6 g/ngày (chia 8h) IV',
        durationAndNotes:
          'Bảng II.20 BYT cũng nêu Cipro 800–1200 mg/ngày chia 8–12h, Amikacin 15 mg/kg/ngày chia 8h, Genta 5 mg/kg/ngày chia 8h.',
      },
    ],
  },
  {
    index: 13,
    id: 'pyelonephritis',
    chapter: 'bone_cns_gu_fn',
    chapterLabel: 'Chương VI–XI · Xương, TKTW, Tiết niệu & SGMD',
    name: '13. Viêm thận bể thận cấp',
    shortName: 'Viêm thận bể thận cấp',
    tiers: [
      {
        id: 'pyelo_mild',
        label: 'Nhẹ (Ngoại trú — đường uống PO)',
        recommendedDrugIds: [
          'amoxicillin',
          'amoxicillin_clavulanate',
          'cotrimoxazole',
          'ciprofloxacin',
          'ofloxacin',
        ],
        regimenSummary:
          'Amoxicillin, Amoxicillin-clavulanate, Co-trimoxazole, Ciprofloxacin hoặc Ofloxacin',
        standardDosing:
          'Amox 500 mg × 3; Amox-clav 500/62,5 mg × 3; Co-tri 80/400 mg × 2 viên/12h; Cipro 250–500 mg × 2; Oflo 200 mg × 2',
        durationAndNotes: '7–14 ngày (không biến chứng).',
      },
      {
        id: 'pyelo_severe',
        label: 'Nặng / Nội trú (Đường tĩnh mạch IV)',
        recommendedDrugIds: [
          'ceftriaxone',
          'cefotaxime',
          'cefoperazone',
          'amoxicillin_clavulanate',
          'ampicillin_sulbactam',
          'imipenem_cilastatin',
          'meropenem',
          'ciprofloxacin',
          'levofloxacin',
          'gentamicin',
          'amikacin',
        ],
        regimenSummary:
          'Ceph TH3 (Ceftriaxone/Cefotaxime/Cefoperazone), Amox-clav, Ampi-sulb, Carbapenem hoặc FQ (± Gentamicin / Amikacin)',
        standardDosing:
          'Amox 1 g × 4; Amox-clav 1,2 g × 2–3; Ampi-sulb 1,5 g × 4; Cefotaxime 1 g × 3; Ceftriaxone 1–2 g/24h; Cefoperazone 1–2 g × 2; Imipenem 250–500 mg × 3–4; Meropenem 500 mg × 3; Cipro 200–400 mg × 2; Levo 250–750 mg × 1; Genta 3–5 mg/kg/24h; Amikacin 15 mg/kg/24h',
        durationAndNotes:
          '10–14 ngày IV (chuyển PO sau khi hết sốt, duy trì tổng 14–21 ngày).',
      },
    ],
  },
  {
    index: 14,
    id: 'cystitis',
    chapter: 'bone_cns_gu_fn',
    chapterLabel: 'Chương VI–XI · Xương, TKTW, Tiết niệu & SGMD',
    name: '14. Viêm bàng quang cấp',
    shortName: 'Viêm bàng quang cấp',
    tiers: [
      {
        id: 'cystitis_female',
        label: 'Nữ giới không biến chứng',
        recommendedDrugIds: ['cotrimoxazole', 'amoxicillin_clavulanate'],
        regimenSummary: 'Co-trimoxazole hoặc Amoxicillin-clavulanate',
        standardDosing:
          'Co-tri 80/400 mg × 1 viên × 2/ngày (× 3–5 ngày); Amox-clav 500/125 mg × 2/ngày (× 5 ngày)',
        durationAndNotes:
          'Không ưu tiên Fluoroquinolon đầu tay. Phụ nữ có thai: chọn Amox-clav 5–7 ngày (TRÁNH FQ & Co-trimoxazole).',
      },
      {
        id: 'cystitis_male',
        label: 'Nam giới hoặc có yếu tố thuận lợi',
        recommendedDrugIds: ['cotrimoxazole', 'amoxicillin_clavulanate'],
        regimenSummary: 'Co-trimoxazole hoặc Amoxicillin-clavulanate',
        standardDosing: 'Liều tương tự trên',
        durationAndNotes: 'Nam giới: 14 ngày; có yếu tố thuận lợi: 7–10 ngày.',
      },
    ],
  },
  {
    index: 15,
    id: 'febrile_neutropenia',
    chapter: 'bone_cns_gu_fn',
    chapterLabel: 'Chương VI–XI · Xương, TKTW, Tiết niệu & SGMD',
    name: '15. Sốt giảm bạch cầu hạt trung tính & Sau ghép tủy',
    shortName: 'Sốt giảm bạch cầu hạt',
    tiers: [
      {
        id: 'fn_high_risk',
        label: 'Nguy cơ cao (MASCC < 21, ANC < 500 kéo dài > 7 ngày, suy tạng) — Đơn trị khởi đầu',
        recommendedDrugIds: [
          'cefepime',
          'piperacillin_tazobactam',
          'imipenem_cilastatin',
          'meropenem',
        ],
        regimenSummary:
          'Cefepime (đơn trị); Piperacillin-tazobactam (đơn trị); Imipenem-cilastatin (đơn trị); Meropenem (đơn trị)',
        standardDosing:
          'Cefepime 2 g/8h IV; Pip-tazo 4,5 g/6h IV; Imipenem 500 mg/6h hoặc 1 g/8h IV; Meropenem 1 g/8h IV',
        durationAndNotes:
          'BẮT BUỘC dùng KS IV trong vòng 60 phút! Nếu rõ ổ/VK: theo phác đồ VK đó (VD: NKH E. coli ≥ 14 ngày) và đến khi ANC > 500/µL. Nếu không rõ ổ, cấy (-): đến khi hết sốt ≥ 48h VÀ ANC > 500/µL.',
      },
      {
        id: 'fn_combo',
        label: 'Phối hợp bổ sung (Sốc, nghi đa kháng, chân catheter, viêm phổi, nghi Gram+)',
        recommendedDrugIds: [
          'meropenem',
          'cefepime',
          'piperacillin_tazobactam',
          'amikacin',
          'gentamicin',
          'ciprofloxacin',
          'levofloxacin',
          'moxifloxacin',
          'vancomycin',
        ],
        regimenSummary:
          'Beta-lactam chống Pseudomonas + Amikacin/Gentamicin (sốc/MDR) hoặc FQ + Vancomycin (chân catheter, da mô mềm, viêm phổi, NKH Gram+)',
        standardDosing:
          'Cipro 400 mg/8h; Levo 750 mg/24h; Moxi 400 mg/24h; Vancomycin 1 g/12h IV; Amikacin 15–20 mg/kg/24h',
        durationAndNotes:
          'Nếu sốt kéo dài > 4–7 ngày không đáp ứng KS → đánh giá bổ sung thuốc kháng nấm.',
      },
    ],
  },
];

export const DRUG_CLASS_SAFETY_TABLE: DrugClassSafetyRow[] = [
  {
    groupLabel: 'Penicillin & Ức chế Beta-lactamase',
    drugsList: 'Ampicillin-sulbactam, Amoxicillin, Amox-clav, Piperacillin, Pip-tazo',
    keyAdr:
      'Quá mẫn / sốc phản vệ; tiêu chảy, viêm đại tràng C. difficile; viêm gan ứ mật (Amox-clav); hạ K⁺, quá tải Na⁺, giảm tiểu cầu (Pip-tazo liều cao).',
    contraindications:
      'Dị ứng Penicillin nặng (phản vệ, SJS/TEN); tiền sử vàng da ứ mật do Amox-clav.',
    keyInteractions:
      'Pip-tazo + Vancomycin: tăng mạnh nguy cơ AKI. Beta-lactam + Aminoglycosid: bất hoạt nhau nếu trộn chung chai. Methotrexate: giảm thải trừ MTX (độc tính tủy xương). Allopurinol + Amox/Ampi: tăng phát ban da.',
  },
  {
    groupLabel: 'Cephalosporin',
    drugsList: 'Cefazolin, Cefoxitin, Ceftriaxone, Cefotaxime, Cefoperazone, Cefepime',
    keyAdr:
      'Quá mẫn; tiêu chảy; bùn mật / sỏi giả đường mật (Ceftriaxone); rối loạn đông máu / giảm Prothrombin (Cefoperazone, Cefoxitin — vòng MTT); độc thần kinh / bệnh não / co giật (Cefepime khi suy thận).',
    contraindications:
      'Dị ứng Cephalosporin hoặc phản vệ nặng với Beta-lactam (đặc biệt cùng chuỗi bên R1); trẻ sơ sinh tăng bilirubin (Ceftriaxone).',
    keyInteractions:
      'Ceftriaxone + Dịch chứa Ca²⁺ (RL/Hartmann): kết tủa phổi–thận. Cefoperazone + Rượu: phản ứng kiểu Disulfiram; + Warfarin: tăng INR mạnh (bổ sung Vitamin K nếu cần).',
  },
  {
    groupLabel: 'Carbapenem',
    drugsList: 'Imipenem-cilastatin, Meropenem',
    keyAdr:
      'Hạ ngưỡng co giật (Imipenem cao hơn rõ so với Meropenem, nhất là khi suy thận / bệnh lý TKTW); tiêu chảy C. difficile; tăng men gan thoáng qua.',
    contraindications: 'Quá mẫn Carbapenem hoặc phản vệ nặng Beta-lactam.',
    keyInteractions:
      'Carbapenem + Valproic acid / Natri valproat: giảm nồng độ Valproate 60–90% trong 24–48h → CHỐNG CHỈ ĐỊNH PHỐI HỢP (co giật không kiểm soát). Imipenem + Ganciclovir: tăng nguy cơ co giật toàn thể.',
  },
  {
    groupLabel: 'Fluoroquinolon',
    drugsList: 'Ciprofloxacin, Levofloxacin, Ofloxacin, Moxifloxacin',
    keyAdr:
      'Kéo dài khoảng QTc / xoắn đỉnh (Moxifloxacin > Levofloxacin); viêm / đứt gân Achilles (cao tuổi, Corticoid); hạ/tăng đường huyết; lú lẫn / co giật; phình tách động mạch chủ.',
    contraindications:
      'Tiền sử đứt gân do FQ; nhược cơ nặng (làm nặng yếu cơ hô hấp); phụ nữ có thai / cho con bú; kéo dài QTc bẩm sinh (Moxifloxacin).',
    keyInteractions:
      '+ Thuốc kéo dài QTc (Amiodarone, Ondansetron, Erythromycin, Haloperidol): nguy cơ xoắn đỉnh. + Corticoid: tăng đứt gân. Cipro + Theophyllin / Warfarin / Tizanidin: ức chế CYP1A2. Đường uống + Cation (Ca²⁺, Mg²⁺, Al³⁺, Fe²⁺): uống cách 2–4h.',
  },
  {
    groupLabel: 'Aminoglycosid',
    drugsList: 'Amikacin, Gentamicin',
    keyAdr:
      'Độc thận (hoại tử ống thận cấp, hồi phục nếu phát hiện sớm); độc tai (tiền đình & ốc tai, thường không hồi phục); chẹn thần kinh–cơ (liệt cơ hô hấp nếu tiêm IV bolus).',
    contraindications:
      'Nhược cơ nặng; tiền sử độc tai / dị ứng AG; thận trọng tối đa ở phụ nữ có thai.',
    keyInteractions:
      '+ Vancomycin / Amphotericin B / Cisplatin / NSAID / Furosemid: cộng hưởng độc thận & độc tai nghiêm trọng (đặc biệt ở BN Ung thư truyền Cisplatin). + Thuốc giãn cơ: kéo dài liệt cơ.',
  },
  {
    groupLabel: 'Vancomycin',
    drugsList: 'Vancomycin IV / PO',
    keyAdr:
      'Hội chứng Red-man (truyền nhanh); độc thận (tăng khi trough > 20 µg/mL); độc tai; giảm bạch cầu hạt khi dùng kéo dài.',
    contraindications: 'Quá mẫn với Vancomycin.',
    keyInteractions:
      '+ Piperacillin-tazobactam hoặc Aminoglycosid hoặc Cisplatin: tăng nguy cơ AKI rõ rệt → theo dõi SCr mỗi ngày & định lượng TDM.',
  },
  {
    groupLabel: 'Erythromycin',
    drugsList: 'Erythromycin',
    keyAdr:
      'Rối loạn tiêu hóa (co thắt ruột); kéo dài QTc / xoắn đỉnh; viêm tĩnh mạch tại chỗ (IV); viêm gan ứ mật; điếc thoáng qua liều cao.',
    contraindications:
      'Tiền sử kéo dài QTc; suy gan nặng; đang dùng thuốc chuyển hóa mạnh qua CYP3A4 gây loạn nhịp.',
    keyInteractions:
      'Ức chế mạnh CYP3A4: tăng nồng độ Warfarin (chảy máu), Simvastatin/Atorvastatin (tiêu cơ vân), Digoxin, Carbamazepin, Cyclosporin/Tacrolimus, Colchicin (ngộ độc tử vong). + FQ / Ondansetron: kéo dài QTc.',
  },
  {
    groupLabel: 'Metronidazole',
    drugsList: 'Metronidazole',
    keyAdr:
      'Vị kim loại, buồn nôn; bệnh thần kinh ngoại biên (tê bì tay chân khi dùng > 4 tuần); giảm bạch cầu; nước tiểu sẫm màu.',
    contraindications: 'Quá mẫn Nitroimidazol; 3 tháng đầu thai kỳ (thận trọng).',
    keyInteractions:
      '+ Rượu / Ethanol: phản ứng Disulfiram (đỏ bừng, nôn, tụt HA). + Warfarin: ức chế CYP2C9, tăng INR mạnh. + Lithium: tăng độc tính. + 5-FU / Busulfan (hóa trị ung thư): tăng độc tính thuốc hóa chất.',
  },
  {
    groupLabel: 'Fosfomycin IV',
    drugsList: 'Fosfomycin IV',
    keyAdr:
      'Quá tải Natri & Hạ Kali máu (mỗi 1 g chứa ~14,4 mEq Na⁺); tiêu chảy; tăng men gan nhẹ.',
    contraindications:
      'Suy tim mất bù / phù nặng không kiểm soát (dạng IV liều cao); quá mẫn.',
    keyInteractions:
      '+ Lợi tiểu thải Kali / Corticoid: làm nặng thêm hạ Kali máu → theo dõi K⁺ máu.',
  },
  {
    groupLabel: 'Co-trimoxazole',
    drugsList: 'Co-trimoxazole (TMP/SMX)',
    keyAdr:
      'Phát ban nặng / SJS–TEN; tăng Kali máu (Trimethoprim ức chế ENaC giống Amilorid); tăng nhẹ SCr giả tạo; ức chế tủy xương (giảm tiểu cầu/BCH); tan máu (thiếu G6PD).',
    contraindications:
      'Dị ứng Sulfonamid; suy gan nặng; CrCl < 15 mL/phút; thiếu máu hồng cầu to do thiếu folat; 3 tháng cuối thai kỳ.',
    keyInteractions:
      '+ Methotrexate (hóa trị): CHỐNG CHỈ ĐỊNH (ức chế tủy xương chí mạng do hiệp đồng kháng folat). + Warfarin: tăng INR mạnh. + ACEi/ARB/Spironolacton: tăng K⁺ máu nặng. + Sulfonylurea: hạ đường huyết nặng.',
  },
];
