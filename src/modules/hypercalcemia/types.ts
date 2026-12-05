export type CalciumTestType = 'total' | 'ionized';
export type CalciumUnit = 'mmol/L' | 'mg/dL';
export type AlbuminUnit = 'g/L' | 'g/dL';
export type ClinicalSymptomLevel = 'none_or_mild' | 'moderate' | 'severe';
export type HypercalcemiaSeverity = 'normal' | 'mild' | 'moderate' | 'severe';

export interface HypercalcemiaFormState {
  // Core required inputs (blank/unselected initially)
  calciumType: CalciumTestType;
  calciumInput: string;
  calciumUnit: CalciumUnit;
  albuminInput: string; // Required when calciumType === 'total'
  albuminUnit: AlbuminUnit;
  crClInput: string; // mL/min
  weightKg: string;
  symptomLevel: ClinicalSymptomLevel | null;

  // Quick clinical toggles
  heartFailureOrOverload: boolean;
  steroidResponsiveCause: boolean; // Lymphoma, Multiple Myeloma, Granulomatous, Vit D toxicity
  bisphosphonateRefractory: boolean;
  onDigoxin: boolean;
  anuriaOrRefractoryRenal: boolean;
}

export type HyperCaAlertSeverity = 'critical' | 'warning' | 'info';

export interface HyperCaAlert {
  id:
    | 'digoxin_contraindicated'
    | 'zoledronic_contraindicated_ckd'
    | 'no_routine_furosemide'
    | 'calcitonin_tachyphylaxis'
    | 'hypocalcemia_and_onj'
    | 'stop_offending_drugs'
    | 'life_threatening_calcium'
    | 'not_hypercalcemic';
  severity: HyperCaAlertSeverity;
  title: string;
  message: string;
  detail?: string;
}

export interface HyperCaMissingField {
  fieldKey: string;
  label: string;
  reason?: string;
}

export interface ZoledronicDoseRecommendation {
  isContraindicated: boolean;
  crClBandLabel: string;
  doseMg: number | null;
  infusionDuration: string | null;
  actionNote: string;
}

export interface HypercalcemiaCalculationResult {
  isReady: boolean;
  requiredCountTotal: number;
  missingFields: HyperCaMissingField[];

  // Calcium values (always normalized to both mmol/L and mg/dL)
  measuredCaMmol: number | null;
  measuredCaMgDl: number | null;
  albuminGL: number | null;
  effectiveCaMmol: number | null; // Corrected total Ca OR ionized Ca
  effectiveCaMgDl: number | null;
  albuminCorrectionDeltaMmol: number | null;

  crCl: number | null;
  weightKg: number | null;

  // Severity
  severity: HypercalcemiaSeverity | null;
  severityLabel: string | null;
  isLifeThreateningByt: boolean; // > 4.0 mmol/L total corrected

  // Step 1: IV Hydration
  needsIvHydration: boolean;
  hydrationRegimenTitle: string | null;
  hydrationRegimenDetail: string | null;

  // Step 2: Calcitonin bridging (auto when >= 3.5 or severe symptoms)
  calcitoninIndicated: boolean;
  calcitoninDoseMinIu: number | null; // 4 * kg
  calcitoninDoseMaxIu: number | null; // 8 * kg

  // Step 3: Anti-resorptive foundation
  antiResorptiveIndicated: boolean;
  preferredAntiResorptive: 'denosumab' | 'zoledronic_or_denosumab' | null;
  zoledronicPlan: ZoledronicDoseRecommendation | null;
  pamidronateMinMg: number | null; // min(90, 1.0 * kg)
  pamidronateMaxMg: number | null; // min(90, 1.5 * kg)

  // Step 4: Cause-specific & Rescue
  glucocorticoidIndicated: boolean;
  dialysisIndicated: boolean;

  // Alerts (ALERT 1-6)
  alerts: HyperCaAlert[];
}
