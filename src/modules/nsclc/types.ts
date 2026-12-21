export type NsclcTabId =
  | 'overview'
  | 'molecular_staging'
  | 'treatment'
  | 'trials'
  | 'safety_vn'
  | 'quiz';

export type BadgeTone = 'emerald' | 'sky' | 'amber' | 'rose' | 'purple' | 'orange' | 'slate';

export type TCategory =
  | 'TX'
  | 'T0'
  | 'Tis'
  | 'T1mi'
  | 'T1a'
  | 'T1b'
  | 'T1c'
  | 'T2a'
  | 'T2b'
  | 'T3'
  | 'T4';

export type NCategory = 'N0' | 'N1' | 'N2a' | 'N2b' | 'N3';

export type MCategory = 'M0' | 'M1a' | 'M1b' | 'M1c1' | 'M1c2';

export type StageGroup =
  | 'Occult'
  | '0'
  | 'IA1'
  | 'IA2'
  | 'IA3'
  | 'IB'
  | 'IIA'
  | 'IIB'
  | 'IIIA'
  | 'IIIB'
  | 'IIIC'
  | 'IVA'
  | 'IVB';

export interface TnmStageResult {
  t: TCategory;
  n: NCategory;
  m: MCategory;
  ajcc8Stage: StageGroup;
  ajcc9Stage: StageGroup;
  shiftDirection: 'unchanged' | 'downstaged' | 'upstaged' | 'subclassified';
  shiftExplanation: string;
  clinicalSurvival2y5y: string;
  pathologicSurvival2y5y: string;
  medianSurvivalNote?: string;
  treatmentImplications: string;
}

export interface LdctScreeningInput {
  ageYears: number;
  packYears: number;
  smokingYears: number;
  quitYears: number;
  isFitForCurative: boolean;
  hasSymptomsOrPriorLungCancer: boolean;
  hasCompetingMortality: boolean;
}

export interface LdctScreeningResult {
  nccnEligible: boolean;
  nccnCategory: 'Cat 1' | 'Cat 2B' | 'Không đủ tiêu chuẩn';
  nccnReason: string;
  uspstfEligible: boolean;
  uspstfReason: string;
  cmsEligible: boolean;
  cmsReason: string;
  warnings: string[];
}

export type NoduleContext = 'screening' | 'incidental';
export type NoduleDensity = 'solid' | 'part_solid' | 'ggo' | 'endobronchial' | 'infectious';
export type ScreeningNoduleStatus = 'baseline' | 'new' | 'growing';
export type IncidentalRiskLevel = 'low' | 'high';

export interface PulmonaryNoduleInput {
  context: NoduleContext;
  density: NoduleDensity;
  status: ScreeningNoduleStatus;
  incidentalRisk: IncidentalRiskLevel;
  totalSizeMm: number;
  solidSizeMm: number;
}

export interface PulmonaryNoduleResult {
  urgency: 'green' | 'amber' | 'orange' | 'red';
  headline: string;
  action: string;
  rationale: string;
  alerts: string[];
}

export type ResectionType =
  | 'lobectomy'
  | 'multisegment'
  | 'single_segment'
  | 'wedge'
  | 'custom_segments';

export interface PreopPulmonaryInput {
  preopFev1Pct: number;
  preopDlcoPct: number;
  resectionType: ResectionType;
  customSegmentsRemoved: number;
  vo2Max?: number | null;
}

export interface PreopPulmonaryResult {
  reductionPct: number;
  ppoFev1Pct: number;
  ppoDlcoPct: number;
  needsCpet: boolean;
  dlcoRiskFlag: boolean;
  vo2RiskTier: 'safe' | 'intermediate' | 'high' | 'contraindicated' | null;
  vo2Label: string | null;
  summary: string;
}

export type AmivantamabRegimenMode =
  | 'mono_ex20ins'
  | 'ami_laz_mariposa'
  | 'ami_chemo_papillon_m2';

export interface AmivantamabScheduleRow {
  timepoint: string;
  doseMg: number;
  vials: number;
  withdrawMl: number;
  infusionRate: string;
  routeNote: string;
}

export interface AmivantamabPlanResult {
  weightTier: '<80kg' | '>=80kg';
  fullDoseMg: number;
  vialsPerFullDose: number;
  withdrawMlPerFullDose: number;
  doseReductionStepsMg: number[];
  schedule: AmivantamabScheduleRow[];
  requiresAnticoagulation: boolean;
  vnApprovalNote: string;
  skippirrProtocol: string[];
  cocoonProtocol: string[];
  preparationRules: string[];
}
