export type VteMode = 'treatment' | 'prophylaxis';

export type VteTreatmentSubtype =
  | 'dvt_proximal_pe'
  | 'dvt_distal'
  | 'crt'
  | 'spvt';

export type VteProphylaxisSubtype =
  | 'inpatient_medical'
  | 'major_surgery'
  | 'outpatient_chemo';

export type CancerSiteCategory =
  | 'gastric_esophageal'
  | 'pancreas'
  | 'gi_other_unresected'
  | 'genitourinary'
  | 'lung'
  | 'gynecologic'
  | 'lymphoma'
  | 'brain'
  | 'myeloma'
  | 'other';

export type LiverFunctionStatus = 'normal' | 'impaired';

export type RecurrenceRiskLevel = 'high' | 'low';

export interface CancerVteFormState {
  mode: VteMode;
  treatmentSubtype: VteTreatmentSubtype;
  prophylaxisSubtype: VteProphylaxisSubtype;

  // Required bedside inputs (blank/unselected on initial load — Input-Gated)
  weightKg: string;
  heightCm: string;
  crClMlMin: string;
  plateletsGL: string;
  cancerSite: CancerSiteCategory | null;
  liverFunction: LiverFunctionStatus | null;

  // Contextual modifiers
  recurrenceRisk: RecurrenceRiskLevel; // Used when Mode A & PLT 25–49 G/L
  wbcOver11: boolean; // Khorana +1 (Mode B outpatient)
  hbUnder10OrEsa: boolean; // Khorana +1 (Mode B outpatient)
  abdominalPelvicSurgery: boolean; // Mode B surgery -> 4 weeks extended prophylaxis
  gastricResectionOrVomiting: boolean; // Impaired oral GI absorption -> prefer LMWH

  // 5 Mandatory Quick Clinical Toggles (Spec Section 1)
  hemodynamicInstability: boolean; // High-risk PE (SBP < 90 >= 15 min / shock)
  absoluteContraindication: boolean; // Active major bleed, ICH, neuraxial catheter
  strongCypPgpOrAps: boolean; // Strong CYP3A4/P-gp interaction or APS
  suspectedHit: boolean; // History or suspected HIT -> lock UFH/LMWH
  hasCentralCatheter: boolean; // CVAD / Port-a-cath -> CRT rule
}

export type VteAlertSeverity = 'critical' | 'warning' | 'info';

export interface VteAlert {
  id:
    | 'doac_locked_gi_renal_liver'
    | 'ddimer_trap'
    | 'thrombocytopenia_50_25'
    | 'neuraxial_anesthesia'
    | 'hit_and_ivc_filter'
    | 'extreme_weight_palliative';
  severity: VteAlertSeverity;
  title: string;
  message: string;
  detail?: string;
}

export interface VteMissingField {
  fieldKey: string;
  label: string;
  reason?: string;
}

export type VteVerdictTone = 'emerald' | 'teal' | 'amber' | 'rose' | 'red';

export interface CancerVteCalculationResult {
  isReady: boolean;
  requiredCountTotal: number;
  missingFields: VteMissingField[];

  // Normalized clinical parameters
  weightKg: number | null;
  heightCm: number | null;
  bmi: number | null;
  crCl: number | null;
  platelets: number | null;

  // Computed flags
  isDoacBlocked: boolean;
  doacBlockReasons: string[];
  isHeparinBlocked: boolean;
  khoranaQuickScore: number | null; // Auto-calculated from inputs when applicable
  khoranaNotApplicableReason: string | null;

  // Main clinical decision & exact dosing
  verdictTone: VteVerdictTone | null;
  verdictBadge: string | null;
  primaryRecommendation: string | null;
  primaryRegimenTitle: string | null;
  primaryRegimenDetails: string[];
  alternativeRegimenText: string | null;
  durationText: string | null;

  // Specific weight-calculated doses (for display & verification)
  enoxaparinDoseMg: number | null;
  enoxaparinRoundedMg: number | null;
  enoxaparinIntervalLabel: string | null; // e.g., "mỗi 12 giờ" | "mỗi 24 giờ" | "1 lần/ngày"
  ufhBolusIu: number | null;
  ufhInfusionIuPerHr: number | null;
  rtPaWeightDoseMg: number | null; // 0.6 mg/kg (BYT option)

  // Alerts (ALERT 1–6)
  alerts: VteAlert[];
}

// --- INTERACTIVE SCORES TYPES ---

export interface KhoranaInput {
  siteRisk: 'very_high' | 'high' | 'other'; // +2 | +1 | 0
  plateletsGe350: boolean; // +1
  wbcGt11: boolean; // +1
  hbLt10OrEsa: boolean; // +1
  bmiGe35: boolean; // +1
}

export interface PaduaInput {
  activeCancer: boolean; // +3
  previousVte: boolean; // +3
  reducedMobility3Days: boolean; // +3
  thrombophilia: boolean; // +3
  recentTraumaSurgery1Mo: boolean; // +2
  ageGt70: boolean; // +1
  heartOrRespFailure: boolean; // +1
  acuteMiOrStroke: boolean; // +1
  acuteInfectionOrRheum: boolean; // +1
  bmiGe30: boolean; // +1
  ongoingHormone: boolean; // +1
}

export interface ImproveBleedingInput {
  activeGdu: boolean; // +4.5
  bleedWithin3Mo: boolean; // +4
  plateletsLt50: boolean; // +4
  ageGe85: boolean; // +3.5
  hepaticFailureInrGt15: boolean; // +2.5
  crClLt30: boolean; // +2.5
  icuAdmission: boolean; // +2.5
  cvad: boolean; // +2
  rheumaticDisease: boolean; // +2
  activeCancer: boolean; // +2
  age40To84: boolean; // +1.5
  maleSex: boolean; // +1
  crCl30To59: boolean; // +1
}

export interface SpesiInput {
  ageGt80: boolean; // +1
  cancer: boolean; // +1
  cardiopulmonaryDisease: boolean; // +1
  heartRateGe110: boolean; // +1
  sbpLt100: boolean; // +1
  spo2Lt90: boolean; // +1
  hemodynamicInstability: boolean;
  rvDysfunction: boolean;
  elevatedTroponinOrBnp: boolean;
}

export interface FourTInput {
  thrombocytopenia: 0 | 1 | 2;
  timing: 0 | 1 | 2;
  thrombosis: 0 | 1 | 2;
  otherCauses: 0 | 1 | 2;
}

export type ReversalDrugType =
  | 'ufh'
  | 'enoxaparin'
  | 'apixaban_rivaroxaban'
  | 'dabigatran'
  | 'warfarin';
