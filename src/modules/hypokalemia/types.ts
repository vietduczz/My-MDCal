export type PotassiumRoute = 'oral' | 'iv';
export type IvAccessType = 'peripheral' | 'central';
export type HypokalemiaSeverity =
  | 'normal_or_high'
  | 'mild'
  | 'moderate'
  | 'severe'
  | 'emergency';

export interface HypokalemiaFormState {
  // Core required inputs (blank on load for bedside safety)
  currentK: string;
  targetK: string;
  weightKg: string;
  route: PotassiumRoute | null;
  ivAccess: IvAccessType | null;

  // Quick clinical toggles & optional labs
  severeEcgOrSymptoms: boolean;
  cardiacOrQtcRisk: boolean;
  renalImpairment: boolean;
  nephrotoxicMgDrugs: boolean; // Cisplatin, Cetuximab, Amphotericin B
  serumMg: string;
  arterialPh: string;

  // Optional overrides for IV batch mixing simulation (empty = auto safe defaults)
  customBatchDoseMmol: string;
  customDiluentVolumeMl: string;
  customInfusionHours: string;
}

export type HypoKAlertSeverity = 'critical' | 'warning' | 'info';

export interface HypoKAlert {
  id:
    | 'no_iv_push'
    | 'magnesium_required'
    | 'iv_limit_exceeded'
    | 'avoid_glucose_diluent'
    | 'renal_impairment'
    | 'hyponatremia_link'
    | 'emergency_ecg_monitor'
    | 'target_not_higher'
    | 'daily_ceiling_exceeded';
  severity: HypoKAlertSeverity;
  title: string;
  message: string;
  detail?: string;
  actionLinkHref?: string;
  actionLinkLabel?: string;
}

export interface HypoKMissingField {
  fieldKey: string;
  label: string;
  reason?: string;
}

export interface PhAdjustmentNote {
  ph: number;
  direction: 'alkalosis' | 'acidosis' | 'normal';
  estimatedShiftMin: number;
  estimatedShiftMax: number;
  estimatedTrueKAt740Min: number;
  estimatedTrueKAt740Max: number;
  summary: string;
}

export interface IvBatchPlan {
  batchDoseMmol: number;
  totalBatches: number;
  ampoulesKcl10: number; // 13.6 mmol / ampoule (10 mL = 1 g)
  minSafeDiluentMl: number; // peripheral <= 40 mmol/L; central <= 100 mmol/L
  usedDiluentMl: number;
  concentrationMmolPerL: number;
  maxAllowedConcMmolPerL: number;
  standardMaxRateMmolPerH: number; // 10 peripheral, 20 central (10 if renal)
  hardMaxRateMmolPerH: number; // 10 peripheral (20 large vein+ECG), 26 BYT / 40 ICU central
  minSafeHours: number;
  usedHours: number;
  actualRateMmolPerH: number;
  pumpRateMlPerH: number;
  exceedsConcentrationLimit: boolean;
  exceedsRateLimit: boolean;
  needsContinuousEcgMonitor: boolean;
  recheckCheckpointLabel: string;
}

export interface OralConversionPlan {
  totalTablets500mg: number; // 6.8 mmol/tablet
  totalTablets600mg: number; // 8.0 mmol/tablet
  batchTablets500mg: number;
  batchTablets600mg: number;
  suggestedRegimen: string;
  recheckTiming: string;
}

export interface HypokalemiaCalculationResult {
  isReady: boolean;
  ivAccessRequired: boolean;
  requiredCountTotal: number;
  missingFields: HypoKMissingField[];

  // Parsed values
  currentK: number | null;
  targetK: number | null;
  deltaK: number | null;
  weightKg: number | null;
  serumMg: number | null;
  phNote: PhAdjustmentNote | null;

  // Clinical stratification
  severity: HypokalemiaSeverity | null;
  severityLabel: string | null;
  recommendedTargetK: number;
  recommendIvRoute: boolean;
  isMagnesiumAlertTriggered: boolean;
  magnesiumReasons: string[];

  // Dose calculations
  rawDeficitMmol: number | null;
  effectiveDeficitMmol: number | null; // Reduced 50% if renal impairment
  batchCapMmol: number; // 40 standard, 20 renal
  defaultBatchDoseMmol: number | null;
  estimatedBatches: number | null;
  wardMaxDailyMmol: number; // 100 mmol/day
  icuMaxDailyMinMmol: number | null; // 2 * weight
  icuMaxDailyMaxMmol: number | null; // 3 * weight
  totalAmpoulesKcl10: number | null;

  // Route plans
  oralPlan: OralConversionPlan | null;
  ivPlan: IvBatchPlan | null;

  // Mandatory safety alerts (Alert 1 always included)
  alerts: HypoKAlert[];
}
