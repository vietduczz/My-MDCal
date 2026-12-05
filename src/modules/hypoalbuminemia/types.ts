export type AlbuminInputUnit = 'g/L' | 'g/dL';

export type AlbuminClinicalContext =
  | 'cirrhosis_paracentesis'
  | 'cirrhosis_sbp'
  | 'cirrhosis_hrs'
  | 'septic_shock'
  | 'nephrotic_refractory'
  | 'oncology_isolated_severe'
  | 'isolated_malnutrition_cancer';

export type HypoalbuminemiaSeverity =
  | 'normal'
  | 'mild'
  | 'moderate'
  | 'severe'
  | 'very_severe';

export type AlbuminVerdict = 'indicated' | 'consider' | 'not_recommended';

export interface HypoalbuminemiaFormState {
  // Core required inputs (blank/unselected on initial load)
  albuminInput: string;
  albuminUnit: AlbuminInputUnit;
  weightKg: string;
  clinicalContext: AlbuminClinicalContext | null;
  ascitesVolumeL: string; // Required when clinicalContext === 'cirrhosis_paracentesis'

  // Quick clinical toggles
  heartFailureOrOverload: boolean;
  isOncologyPatient: boolean;
}

export type HypoAlbAlertSeverity = 'critical' | 'warning' | 'info';

export interface HypoAlbAlert {
  id:
    | 'stewardship_not_indicated'
    | 'taco_pulmonary_edema'
    | 'no_sterile_water_dilution'
    | 'protein_bound_drug_toxicity'
    | 'max_dose_and_anaphylaxis';
  severity: HypoAlbAlertSeverity;
  title: string;
  message: string;
  detail?: string;
}

export interface HypoAlbMissingField {
  fieldKey: string;
  label: string;
  reason?: string;
}

export interface AlbuminBottleBreakdown {
  doseLabel: string;
  vials20Pct50mL: string; // 10 g / bottle
  vials20Pct100mL: string; // 20 g / bottle
  vials25Pct50mL: string; // 12.5 g / bottle
  vials5Pct250mL?: string; // 12.5 g / bottle (Sepsis)
}

export interface HypoalbuminemiaCalculationResult {
  isReady: boolean;
  requiredCountTotal: number;
  missingFields: HypoAlbMissingField[];

  // Normalized values
  albuminGL: number | null;
  albuminGdL: number | null;
  weightKg: number | null;
  ascitesVolumeL: number | null;

  // Stratification
  severity: HypoalbuminemiaSeverity | null;
  severityLabel: string | null;

  // Clinical decision (ICTMG 2024 + AASLD/EASL + SSC 2021)
  verdict: AlbuminVerdict | null;
  verdictLabel: string | null;
  preferredPreparation: string | null;
  regimenTitle: string | null;
  regimenDetail: string | null;
  safeInfusionRateText: string | null;

  // Evidence-based specific calculated doses
  primaryDoseMinG: number | null;
  primaryDoseMaxG: number | null;
  secondaryScheduleText: string | null; // e.g., Day 3 SBP or Maintenance HRS
  treatmentPlanSteps: string[]; // Detailed step-by-step bedside plan (e.g., Formula 2 multi-day infusion & monitoring)
  bottleBreakdown: AlbuminBottleBreakdown | null;

  // Formula 2: VN clinical pharmacy reference deficit (target 25 g/L)
  referenceDeficitG: number | null;
  referenceDeficitVials20Pct50mL: number | null;
  referenceDeficitVials20Pct100mL: number | null;

  // Hard daily max safety cap (<= 2 g/kg/day)
  maxDailyDoseG: number | null;
  exceedsDailyMaxCap: boolean;

  // Oncology / Nutrition calculated daily targets
  nutritionProteinMinG: number | null; // 1.2 * kg
  nutritionProteinMaxG: number | null; // 1.5 * kg
  nutritionKcalMin: number | null; // 25 * kg
  nutritionKcalMax: number | null; // 30 * kg

  // Alerts (ALERT 1-5)
  alerts: HypoAlbAlert[];
}
