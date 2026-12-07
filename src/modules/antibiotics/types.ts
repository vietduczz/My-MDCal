export type PatientSex = 'male' | 'female';
export type ScrUnit = 'umol/L' | 'mg/dL';
export type LiverStatus = 'normal' | 'child_ab' | 'child_c' | 'severe_cholestasis';
export type BetaLactamAllergy = 'none' | 'mild_rash' | 'severe_anaphylaxis_sjs';

export type AntibioticGroupId =
  | 'penicillin_bli'
  | 'cephalosporin'
  | 'carbapenem'
  | 'fluoroquinolone'
  | 'aminoglycoside'
  | 'glycopeptide'
  | 'macrolide'
  | 'nitroimidazole'
  | 'fosfomycin'
  | 'sulfonamide';

export type AntibioticId =
  | 'ampicillin_sulbactam'
  | 'amoxicillin'
  | 'amoxicillin_clavulanate'
  | 'piperacillin'
  | 'piperacillin_tazobactam'
  | 'cefazolin'
  | 'cefoxitin'
  | 'ceftriaxone'
  | 'cefotaxime'
  | 'cefoperazone'
  | 'cefepime'
  | 'imipenem_cilastatin'
  | 'meropenem'
  | 'ciprofloxacin'
  | 'levofloxacin'
  | 'ofloxacin'
  | 'moxifloxacin'
  | 'amikacin'
  | 'gentamicin'
  | 'vancomycin'
  | 'erythromycin'
  | 'metronidazole'
  | 'fosfomycin'
  | 'cotrimoxazole';

export type DiagnosisChapterId =
  | 'respiratory'
  | 'sepsis'
  | 'skin_gi'
  | 'bone_cns_gu_fn';

export type DiagnosisId =
  | 'copd_exacerbation'
  | 'cap'
  | 'hap'
  | 'lung_abscess'
  | 'sepsis_shock'
  | 'cellulitis'
  | 'bacterial_diarrhea'
  | 'biliary_infection'
  | 'liver_abscess'
  | 'peritonitis'
  | 'osteomyelitis'
  | 'bacterial_meningitis'
  | 'pyelonephritis'
  | 'cystitis'
  | 'febrile_neutropenia';

export interface AntibioticDrugDef {
  index: number; // 1..24
  id: AntibioticId;
  name: string;
  strengths: string;
  group: AntibioticGroupId;
  groupLabel: string;

  // Flags for automated clinical safety rules (Section 6 & 7)
  isBetaLactam: boolean;
  isCarbapenem: boolean;
  isFluoroquinolone: boolean;
  isAminoglycoside: boolean;
  noIvBolus: boolean;
  noIm: boolean;
  avoidInPregnancy: boolean;
  qtProlonging: boolean;
  nephrotoxic: boolean;
  warfarinInrRisk: boolean;
  neurotoxicInRenal: boolean; // Cefepime, Imipenem when CrCl < 50
  calciumIncompatible: boolean; // Ceftriaxone
  sodiumMeqPerGram?: number; // Fosfomycin = 14.4 mEq/g

  // Phụ lục 4 Infusion & Prep (Section 4)
  imPrep: string;
  ivBolusPrep: string;
  ivInfusionPrep: string;
  compatibleSolvents: string;
  prepNote?: string;

  // Defaults & guardrails for Infusion Calculator (Section 2.3)
  defaultDoseMg: number;
  defaultVolumeMl: number;
  defaultDurationMin: number;
  maxConcMgPerMl?: number; // e.g., Vancomycin 5, Cipro 2, Levo 5
  minDurationMin?: number; // e.g., Vancomycin 60, Cipro 60, Levo 60, Moxi 60, Metro 60
  maxRateMgPerMin?: number; // e.g., Vancomycin 10 mg/min
  minVolumeMl?: number; // e.g., Fosfomycin 250 mL

  // Renal & Hepatic Dosing Table (Section 5)
  renalCrClGt50: string;
  renalCrCl30To50: string;
  renalCrCl10To29: string;
  renalCrClLt10OrHd: string;
  hepaticDosing: string;
}

export interface DiagnosisTier {
  id: string;
  label: string;
  recommendedDrugIds: AntibioticId[];
  regimenSummary: string;
  standardDosing: string;
  durationAndNotes: string;
  outsideListNote?: string;
}

export interface DiagnosisDef {
  index: number; // 1..15
  id: DiagnosisId;
  chapter: DiagnosisChapterId;
  chapterLabel: string;
  name: string;
  shortName: string;
  tiers: DiagnosisTier[];
}

export interface DrugClassSafetyRow {
  groupLabel: string;
  drugsList: string;
  keyAdr: string;
  contraindications: string;
  keyInteractions: string;
}

export interface AntibioticsFormState {
  diagnosisId: DiagnosisId | null;
  tierId: string | null;
  selectedDrugIds: AntibioticId[];

  // Patient anthropometrics & renal inputs (blank on load — Input-Gated)
  ageYears: string;
  sex: PatientSex | null;
  weightKg: string; // ABW
  heightCm: string;
  scrInput: string;
  scrUnit: ScrUnit;
  onHemodialysis: boolean;

  // Hepatic, allergy & special patient conditions
  liverStatus: LiverStatus;
  betaLactamAllergy: BetaLactamAllergy;
  isPregnantOrLactating: boolean;

  // High-risk co-medications & clinical risk flags (Section 7.1 + Section 1)
  onValproate: boolean;
  onMethotrexate: boolean;
  onCisplatin: boolean;
  onWarfarin: boolean;
  onQtDrugOndansetron: boolean;
  suspectMrsa: boolean;
  suspectPseudomonasMdr: boolean;
  suspectAnaerobes: boolean;
}

export type AntibioticAlertSeverity = 'critical' | 'warning' | 'info';

export interface AntibioticAlert {
  id: string;
  severity: AntibioticAlertSeverity;
  title: string;
  message: string;
  detail?: string;
}

export interface WeightCalculationInfo {
  abwKg: number;
  ibwKg: number;
  adjBwKg: number;
  dosingWeightKg: number;
  dosingWeightType: 'ABW' | 'IBW' | 'AdjBW';
  isObeseForDosing: boolean; // ABW > 1.25 * IBW
  bmi: number;
}

export interface DrugAdjustedRecommendation {
  drug: AntibioticDrugDef;
  renalBandLabel: string;
  adjustedRenalDose: string;
  hepaticNote: string | null;
  weightBasedCalcNote: string | null;
  fosfomycinSodiumMeqNote: string | null;
  isBlocked: boolean;
  blockReason: string | null;
}

export interface AntibioticMissingField {
  fieldKey: string;
  label: string;
  reason?: string;
}

export interface AntibioticsCalculationResult {
  isReady: boolean;
  requiredCountTotal: number;
  missingFields: AntibioticMissingField[];

  ageYears: number | null;
  scrMgDl: number | null;
  weightInfo: WeightCalculationInfo | null;
  crCl: number | null;
  crClBand: 'gt50' | '30to50' | '10to29' | 'lt10_hd' | null;

  activeDiagnosis: DiagnosisDef | null;
  activeTier: DiagnosisTier | null;
  adjustedDrugs: DrugAdjustedRecommendation[];
  alerts: AntibioticAlert[];
}

export interface Curb65Input {
  confusion: boolean;
  ureaGt7: boolean;
  rrGe30: boolean;
  lowBp: boolean;
  ageGe65: boolean;
}

export interface MasccInput {
  symptomBurden: 'none_mild' | 'moderate' | 'severe'; // +5 | +3 | 0
  noHypotension: boolean; // +5
  noCopd: boolean; // +4
  solidOrNoFungalHeme: boolean; // +4
  noDehydration: boolean; // +3
  outpatientOnset: boolean; // +3
  ageLt60: boolean; // +2
}

export type InfusionRoute = 'iv_infusion' | 'iv_bolus' | 'im';
export type DiluentChoice = 'nacl09' | 'glu5' | 'rl_hartmann' | 'ncpt';

export interface InfusionCalcResult {
  rateMlPerHr: number | null;
  concentrationMgPerMl: number | null;
  rateMgPerMin: number | null;
  fosfomycinSodiumMeq: number | null;
  redFlags: string[];
  warnings: string[];
}
