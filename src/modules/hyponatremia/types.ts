export type AgeGroup = 'under65' | '65plus';
export type PatientSex = 'male' | 'female';
export type VolumeStatus = 'hypovolemic' | 'euvolemic' | 'hypervolemic';
export type GlucoseUnit = 'mmol/L' | 'mg/dL';

export type FluidId = 'nacl_3' | 'nacl_09' | 'ringer_lactate' | 'd5w';

export interface IvFluidOption {
  id: FluidId;
  name: string;
  shortName: string;
  tonicityLabel: string;
  naConc: number; // mmol/L
  kConc: number; // mmol/L
  clinicalIndication: string;
  cautionNote?: string;
}

export interface HyponatremiaFormState {
  // Required inputs (all blank on initial load except duration = '24')
  ageGroup: AgeGroup | null;
  ageYearsInput: string;
  sex: PatientSex | null;
  weightKg: string;
  currentNa: string;
  targetNa: string;
  currentK: string;
  fluidId: FluidId | null;
  durationHours: string;

  // Quick clinical options
  severeNeuroSymptoms: boolean;
  volumeStatus: VolumeStatus | null;
  manualOdsOverride: boolean | null; // null = auto detect from Na <= 105 or K < 3.5
  glucoseInput: string;
  glucoseUnit: GlucoseUnit;
  useCorrectedNa: boolean;
  addedKPerLiter: string;
}

export interface KatzCorrectionResult {
  measuredNa: number;
  glucose: number;
  unit: GlucoseUnit;
  factor: 1.6 | 2.4;
  isHyperglycemic: boolean;
  correctedNa: number;
  deltaAdded: number;
}

export type AlertSeverity = 'critical' | 'warning' | 'info';

export interface ClinicalSafetyAlert {
  id: 'ods_ceiling' | 'incompatible_fluid' | 'potassium_synergy' | 'monitoring_reminder' | 'target_not_higher';
  severity: AlertSeverity;
  title: string;
  message: string;
  detail?: string;
}

export interface MissingFieldItem {
  fieldKey: string;
  label: string;
  reason?: string;
}

export interface HyponatremiaCalculationResult {
  isReady: boolean;
  missingFields: MissingFieldItem[];

  // Patient derived values
  tbwFactor: number | null;
  tbwLiters: number | null;
  measuredNa: number | null;
  effectiveNa: number | null;
  usedCorrectedNa: boolean;
  katzCorrection: KatzCorrectionResult | null;

  targetNa: number | null;
  targetDeltaNa: number | null;
  serumK: number | null;
  durationHours: number | null;

  // ODS risk assessment
  autoHighOdsReasons: string[];
  isHighOdsRisk: boolean;
  odsCeiling24h: number;
  odsRecommendedRange: string;

  // Fluid & infusion metrics
  selectedFluid: IvFluidOption | null;
  addedKPerLiter: number;
  fluidTotalCation: number | null; // [Na+]_dich + [K+]_dich

  // BYT reference
  naDeficitMmol: number | null;
  naclEquivalentGrams: number | null;

  // Adrogué–Madias & Mass Balance
  deltaNaPer1L: number | null;
  isFluidIncompatible: boolean;
  cannotReachTargetWithFluid: boolean;
  volumeMl: number | null;
  exactMassBalanceVolumeMl: number | null;
  infusionRateMlPerHour: number | null;
  naRiseRatePerHour: number | null;
  projected24hDeltaNa: number | null;
  isExceedingOdsCeiling: boolean;

  // Safety alerts
  alerts: ClinicalSafetyAlert[];
}

export interface FurstRatioResult {
  ratio: number;
  urineOsm: number | null;
  category: 'good_response' | 'strict_restriction' | 'likely_failure';
  title: string;
  recommendation: string;
}
