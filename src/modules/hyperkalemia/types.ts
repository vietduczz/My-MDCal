export type EcgChangeLevel = 'none' | 'peaked_t' | 'severe_conduction';
export type RenalUrineStatus = 'normal' | 'ckd_egfr_lt_30' | 'oliguria_anuria';
export type GlucoseUnit = 'mmol/L' | 'mg/dL';
export type HyperkalemiaSeverity = 'normal' | 'mild' | 'moderate' | 'severe';

export interface HyperkalemiaFormState {
  // 5 Required Inputs (all blank/unselected initially for bedside safety)
  currentK: string;
  ecgChange: EcgChangeLevel | null;
  glucoseInput: string;
  glucoseUnit: GlucoseUnit;
  weightKg: string;
  renalStatus: RenalUrineStatus | null;

  // Quick Clinical Options / Toggles
  hemodynamicInstability: boolean;
  arterialPh: string;
  tumorLysisSyndrome: boolean;
  highWbcOrPlt: boolean;
  digoxinToxicityRisk: boolean;
  cancerCachexia: boolean;
}

export type HyperKAlertSeverity = 'critical' | 'warning' | 'info';

export interface HyperKAlert {
  id:
    | 'emergency_3_pillars'
    | 'insulin_hypoglycemia'
    | 'tls_calcium_pitfall'
    | 'pseudohyperkalemia'
    | 'drug_incompatibility_bicarb'
    | 'drug_caution_digoxin'
    | 'kayexalate_sorbitol_warning'
    | 'monitoring_schedule'
    | 'not_hyperkalemic';
  severity: HyperKAlertSeverity;
  title: string;
  message: string;
  detail?: string;
}

export interface HyperKMissingField {
  fieldKey: string;
  label: string;
  reason?: string;
}

export interface CalciumOrderPlan {
  isIndicated: boolean;
  tlsCautionHoldIfNoThreateningEcg: boolean;
  preferredAgent: 'calcium_chloride_10' | 'calcium_gluconate_10';
  agentName: string;
  doseText: string;
  repeatText: string;
  routeNote: string;
}

export interface InsulinGlucosePlan {
  insulinDoseUnits: number; // 10 UI standard, 5 UI (or 0.1 UI/kg) reduced
  isReducedDose: boolean;
  reductionReasons: string[];
  weightBasedUnits: number; // 0.1 * weightKg capped at 10
  glucoseMmol: number;
  glucoseBand: 'low_lt_7' | 'mid_7_to_13_9' | 'high_gte_14';
  glucoseRegimenTitle: string;
  vietnamBottleOrder: string;
  needsMaintenanceInfusion: boolean;
  monitoringSchedule: string;
}

export interface EliminationPlan {
  furosemideViable: boolean;
  furosemideNote: string;
  binderRecommendation: string;
  dialysisUrgent: boolean;
  dialysisReasons: string[];
  preferredDialysisModality: string;
}

export interface HyperkalemiaCalculationResult {
  isReady: boolean;
  missingFields: HyperKMissingField[];

  // Parsed values
  currentK: number | null;
  glucoseMmol: number | null;
  weightKg: number | null;
  arterialPh: number | null;

  // Stratification
  severity: HyperkalemiaSeverity | null;
  severityLabel: string | null;
  isEmergencyBannerActive: boolean;
  isSevereAcidosisForBicarb: boolean; // pH < 7.15
  phShiftNote: string | null;

  // 3 Pillars
  calciumPlan: CalciumOrderPlan | null;
  insulinGlucosePlan: InsulinGlucosePlan | null;
  salbutamolNote: string | null;
  bicarbonateNote: string | null;
  eliminationPlan: EliminationPlan | null;

  // Safety Alerts (ALERT 1-6)
  alerts: HyperKAlert[];
}
