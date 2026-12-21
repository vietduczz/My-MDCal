export type BreastTabId =
  | 'overview'
  | 'molecular_staging'
  | 'treatment'
  | 'trials'
  | 'special_safety'
  | 'quiz';

export type Tone = 'rose' | 'emerald' | 'sky' | 'amber' | 'purple' | 'orange' | 'slate';

export type ScreeningProfileId =
  | 'average'
  | 'lifetime_20'
  | 'brca1'
  | 'brca2'
  | 'palb2'
  | 'tp53'
  | 'pten_cdh1_stk11'
  | 'atm_chek2'
  | 'chest_rt_10_30'
  | 'lcis_adh_alh'
  | 'dense_c_d'
  | 'trans_amab';

export interface ScreeningPlanResult {
  profileId: ScreeningProfileId;
  title: string;
  tone: Tone;
  lifetimeRiskLabel: string;
  mmgStart: string;
  mriStart: string;
  clinicalExamAndOther: string;
  preventionAction: string;
  redFlag?: string;
}

export type Her2IhcScore = '0_null' | '0_ultralow' | '1+' | '2+' | '3+';
export type Her2IshStatus = 'negative' | 'positive' | 'pending';

export interface Her2SpectrumResult {
  tier: 'HER2-Null' | 'HER2-Ultralow' | 'HER2-Low' | 'HER2-Positive' | 'Cần phản xạ ISH';
  tone: Tone;
  prevalence: string;
  criteria: string;
  treatmentImplication: string;
  preAnalyticalAlert: string;
}

export type BreastTMode =
  | 'invasive_mm'
  | 'Tis_DCIS'
  | 'Tis_Paget'
  | 'T4a'
  | 'T4b'
  | 'T4c'
  | 'T4d';

export type BreastNCategory =
  | 'pN0'
  | 'pN0(i+)'
  | 'pN1mi'
  | 'pN1a'
  | 'pN2a'
  | 'pN3a'
  | 'pN3c';

export type BreastGrade = 1 | 2 | 3;

export interface BreastAjcc8Input {
  tMode: BreastTMode;
  invasiveSizeMm: number;
  n: BreastNCategory;
  hasDistantMetastasis: boolean;
  grade: BreastGrade;
  erPositive: boolean;
  prPositive: boolean;
  her2Positive: boolean;
  oncotypeRs?: number | null;
}

export interface BreastAjcc8Result {
  pT: string;
  roundingApplied: boolean;
  roundingNote?: string;
  anatomicStage: string;
  prognosticNote: string;
  oncotypeDownstagedToIA: boolean;
  systemicImagingRequired: boolean;
  systemicImagingNote: string;
}

export interface AdjuvantCdk46Input {
  pT: 'T1' | 'T2' | 'T3' | 'T4';
  positiveNodes: number;
  grade: BreastGrade;
  ki67Pct: number;
  highGenomicRisk: boolean;
  gBrcaMutated: boolean;
  postNacNonPcrCpsEgGe3: boolean;
}

export interface AdjuvantCdk46Result {
  monarchEEligible: boolean;
  monarchECohort: string;
  nataleeEligible: boolean;
  nataleeReason: string;
  olympiaEligible: boolean;
  olympiaReason: string;
  conflictWarning?: string;
}

export type TdxdIldGrade = 'grade1' | 'grade2_plus';
export type TdxdRecoveryBucket = 'le_28d' | '29_49d' | 'gt_49d';

export interface TdxdIldInput {
  grade: TdxdIldGrade;
  onsetAfterDay22: boolean;
  recoveryBucket: TdxdRecoveryBucket;
}

export interface TdxdIldResult {
  tone: Tone;
  verdict: string;
  doseAction: string;
  steroidProtocol: string;
  monitoringNote: string;
}
