export type RectalRtTabId =
  | 'planner'
  | 'regimens'
  | 'volumes'
  | 'constraints'
  | 'quiz';

export type TreatmentIntentId =
  | 'neoadjuvant_lcrt'
  | 'neoadjuvant_tnt_prodige23'
  | 'neoadjuvant_tnt_rapido'
  | 'neoadjuvant_scrt'
  | 'adjuvant_r0'
  | 'adjuvant_r1_r2'
  | 'organ_preservation'
  | 'palliative';

export type TStage = 'T1' | 'T2' | 'T3' | 'T4a' | 'T4b';
export type NStage = 'N0' | 'N1' | 'N2';
export type MStage = 'M0' | 'M1';
export type Sex = 'male' | 'female';
export type ScrUnit = 'umol_l' | 'mg_dl';
export type CapecitabineStandard = '825' | '800';
export type DosePresetId =
  | 'lcrt_sib_50'
  | 'lcrt_cd_50_4'
  | 'lcrt_boost_54'
  | 'adjuvant_boost_59_4'
  | 'scrt_25'
  | 'pall_30'
  | 'pall_20'
  | 'pall_8_single'
  | 'custom';

export interface RectalRtFormState {
  intent: TreatmentIntentId;
  tStage: TStage;
  nStage: NStage;
  mStage: MStage;
  distanceFromAnalVergeCm: string;
  nearAnorectalJunction: boolean; // < 1 cm from anorectal junction
  analCanalOrSphincterInvasion: boolean;
  crmThreatened: boolean; // CRM < 1 mm
  emviPositive: boolean; // EMVI (+)
  t4AnteriorOrganInvasion: boolean; // T4 invading bladder, prostate, vagina/uterus
  lateralOrExternalNodesPositive: boolean; // lateral pelvic / external iliac / obturator nodes
  inguinalNodesPositive: boolean;
  postAprPerinealScar: boolean;
  ostomyNearPtv: boolean;
  dailyIgrtCbct: boolean;
  // Radiobiology inputs
  dosePresetId: DosePresetId;
  fractions: string;
  dosePerFractionGy: string;
  rtEndDate: string; // YYYY-MM-DD optional for TME +6-8 weeks calculation
  // Patient anthropometry & renal safety
  ageYears: string;
  sex: Sex;
  ecog: '0' | '1' | '2' | '3' | '4';
  heightCm: string;
  weightKg: string;
  scrValue: string;
  scrUnit: ScrUnit;
  capecitabineStandard: CapecitabineStandard;
}

export interface BedEqd2Entry {
  alphaBeta: 10 | 5 | 3;
  label: string;
  clinicalMeaning: string;
  bedGy: number;
  eqd2Gy: number;
}

export interface TabletCombination {
  totalMg: number;
  tabs500: number;
  tabs150: number;
  deviationPercent: number;
  label: string;
}

export interface CapecitabineDosingResult {
  status: 'standard' | 'reduced_25' | 'contraindicated' | 'missing_renal';
  baseDosePerM2: number;
  renalFactor: number;
  effectiveDosePerM2: number;
  rawSingleDoseMg: number;
  rawDailyDoseMg: number;
  rounded500Only: TabletCombination;
  rounded500And150: TabletCombination;
  scheduleNote: string;
  renalWarningTitle?: string;
  renalWarningDetail?: string;
}

export interface FiveFuDosingResult {
  daily225Mg: number;
  daily250Mg: number;
  scheduleNote: string;
}

export interface ClinicalFlag {
  id: string;
  severity: 'danger' | 'warning' | 'info';
  title: string;
  detail: string;
}

export interface ContourRecommendation {
  id: string;
  structure: string;
  required: boolean;
  category: 'target' | 'nodal' | 'oar';
  rule: string;
  reason: string;
}

export interface SurgeryWindowResult {
  endDateFormatted: string;
  week6DateFormatted: string;
  week8DateFormatted: string;
  note: string;
}

export interface RegimenSummary {
  id: TreatmentIntentId;
  title: string;
  shortBadge: string;
  recommendedPtvDose: string;
  defaultPresetId: DosePresetId;
  defaultFractions: number;
  defaultDosePerFx: number;
  hasConcurrentChemo: boolean;
  chemoSummary: string;
  surgeryTimingSummary: string;
  constraintProfile: 'lcrt' | 'scrt';
  evidenceHighlight: string;
}

export interface RectalRtCalculationResult {
  regimen: RegimenSummary;
  tumorLevel: 'low' | 'mid' | 'high' | 'unknown';
  tumorLevelLabel: string;
  hasHighRiskMriFeatures: boolean;
  // Radiobiology
  fractions: number | null;
  dosePerFractionGy: number | null;
  totalDoseGy: number | null;
  radiobiology: BedEqd2Entry[];
  // Anthropometry & Renal
  bsaM2: number | null;
  crclMlMin: number | null;
  renalTier: 'normal' | 'moderate' | 'severe' | 'unknown';
  // Concurrent Chemo
  capecitabine: CapecitabineDosingResult | null;
  fiveFu: FiveFuDosingResult | null;
  // Surgery timeline
  surgeryWindow: SurgeryWindowResult | null;
  // Contouring checklist
  ptvMarginRecommendation: string;
  contourRecommendations: ContourRecommendation[];
  // Dynamic clinical alerts
  flags: ClinicalFlag[];
  missingChemoInputs: string[];
}
