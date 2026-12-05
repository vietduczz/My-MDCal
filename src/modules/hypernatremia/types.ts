export type AgeGroup = 'under65' | '65plus';
export type PatientSex = 'male' | 'female';
export type VolumeStatus = 'hypovolemic' | 'euvolemic' | 'hypervolemic';
export type OnsetType = 'chronic' | 'acute';
export type RouteAvailability = 'oral_ng' | 'iv';
export type GlucoseUnit = 'mmol/L' | 'mg/dL';

export type HyperNaFluidId = 'free_water' | 'd5w' | 'nacl_045' | 'nacl_09';

export interface HyperNaFluidOption {
  id: HyperNaFluidId;
  name: string;
  shortName: string;
  naConc: number; // mmol/L
  kConc: number; // mmol/L
  description: string;
}

export interface HypernatremiaFormState {
  // 7 Required Inputs (all blank/unselected on load)
  ageGroup: AgeGroup | null;
  ageYearsInput: string;
  sex: PatientSex | null;
  weightKg: string;
  currentNa: string;
  volumeStatus: VolumeStatus | null;
  onset: OnsetType | null;
  route: RouteAvailability | null;

  // Quick Clinical Options / Toggles
  hemodynamicInstability: boolean;
  customTargetNa: string; // Optional override (blank = App auto-sets safe initial target)
  customDurationHours: string; // Optional override (blank = App auto-sets safe duration)
  overrideFluidId: HyperNaFluidId | null; // Optional manual fluid switch

  glucoseInput: string;
  glucoseUnit: GlucoseUnit;
  useCorrectedNa: boolean;
  steroidOrDiabetesRisk: boolean;
  polyuriaOrDiabetesInsipidus: boolean;

  addedKPerLiter: string; // Default '0'

  // Ongoing Losses (optional)
  includeOngoingLosses: boolean;
  feverTempC: string; // Optional temperature > 37°C
  urineVolumeMlPerH: string; // UV (mL/h)
  urineNa: string; // UNa (mmol/L)
  urineK: string; // UK (mmol/L)
}

export interface HyperNaKatzResult {
  measuredNa: number;
  glucoseMmol: number;
  isHyperglycemic: boolean;
  isHighGlucoseForD5wSwitch: boolean; // > 11.1 mmol/L (> 200 mg/dL)
  correctedNa: number;
  deltaAdded: number;
  usedHighFactor24: boolean;
}

export type HyperNaAlertSeverity = 'critical' | 'warning' | 'info';

export interface HyperNaAlert {
  id:
    | 'rate_exceeded_cerebral_edema'
    | 'hemodynamic_resuscitation_first'
    | 'd5w_hyperglycemia_risk'
    | 'oncology_avpr_check'
    | 'monitoring_schedule'
    | 'not_hypernatremic'
    | 'fluid_cannot_lower_na'
    | 'target_not_lower';
  severity: HyperNaAlertSeverity;
  title: string;
  message: string;
  detail?: string;
}

export interface HyperNaMissingField {
  fieldKey: string;
  label: string;
  reason?: string;
}

export interface OngoingLossesBreakdown {
  insensibleMlPerH: number; // 30 mL/h baseline
  feverExtraMlPerH: number;
  urineFreeWaterClearanceMlPerH: number | null; // cH2Oe (can be positive or negative)
  addedUrineLossMlPerH: number; // max(0, cH2Oe)
  totalOngoingMlPerH: number;
}

export interface HypernatremiaCalculationResult {
  isReady: boolean;
  missingFields: HyperNaMissingField[];

  // Patient derived values
  tbwFactor: number | null;
  tbwLiters: number | null;
  measuredNa: number | null;
  effectiveNa: number | null;
  usedCorrectedNa: boolean;
  katzCorrection: HyperNaKatzResult | null;

  // Targets & Timing
  autoTargetNa: number | null;
  targetNa: number | null;
  isManualTarget: boolean;
  targetDropMmol: number | null; // positive number = Na_current - Na_target
  recommendedDurationHours: number | null;
  usedDurationHours: number | null;
  isManualDuration: boolean;
  estimatedFullCorrectionHours: number | null; // Time to reach 140 mmol/L at safe chronic rate

  // Free Water Deficit (BYT)
  freeWaterDeficitLiters: number | null;

  // Auto Recommended & Active Fluid
  recommendedFluid: HyperNaFluidOption | null;
  recommendedFluidReason: string | null;
  adjunctiveNote: string | null; // e.g., Furosemide for hypervolemic, DDAVP for AVP-D
  activeFluid: HyperNaFluidOption | null;
  addedKPerLiter: number;
  fluidTotalCation: number | null;

  // Adrogué–Madias & Rates
  deltaNaPer1L: number | null; // Negative value when lowering Na+
  fluidCannotLowerNa: boolean;
  correctionVolumeMl: number | null;
  baseCorrectionRateMlPerH: number | null;
  ongoingLosses: OngoingLossesBreakdown | null;
  totalInfusionRateMlPerH: number | null;
  hourlyDropRate: number | null; // positive mmol/L/h
  projected24hDrop: number | null; // positive mmol/L/24h
  isExceedingSafeDropLimit: boolean;

  // Safety Alerts (ALERT 1-5)
  alerts: HyperNaAlert[];
}
