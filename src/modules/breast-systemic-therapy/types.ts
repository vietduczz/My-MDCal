export type BreastSystemicTabId =
  | 'calculator'
  | 'early_decision'
  | 'metastatic_decision'
  | 'regimen_library'
  | 'quiz';

export type Tone =
  | 'violet'
  | 'rose'
  | 'emerald'
  | 'sky'
  | 'amber'
  | 'orange'
  | 'slate';

export type PatientSex = 'female' | 'male';
export type MenopauseStatus = 'premenopausal' | 'postmenopausal' | 'unknown';
export type PregnancyStatus = 'none' | 'trimester_1' | 'trimester_2_3_le35' | 'gt_35w';
export type ScrUnit = 'umol_L' | 'mg_dL';

export type TreatmentSetting =
  | 'dcis'
  | 'neoadjuvant'
  | 'adjuvant_upfront'
  | 'adjuvant_post_nac_pcr'
  | 'adjuvant_post_nac_residual'
  | 'metastatic_1l'
  | 'metastatic_2l'
  | 'metastatic_3l_plus';

export type HistologyType =
  | 'common_nst'
  | 'favorable_hr_pos'
  | 'favorable_tnbc'
  | 'ibc_t4d';

export type TStage = 'Tis' | 'T1mi' | 'T1a' | 'T1b' | 'T1c' | 'T2' | 'T3' | 'T4';
export type NStage = 'N0' | 'N1mi' | 'N1' | 'N2' | 'N3';
export type HistologicGrade = 1 | 2 | 3;

export type ErStatus = 'negative' | 'low_1_10' | 'positive_gt10';
export type PrStatus = 'negative' | 'low_1_19' | 'high_ge20';
export type Her2Status = 'null_0' | 'ultralow_0plus' | 'low_1_2ishneg' | 'positive';
export type MammaPrintResult = 'not_done' | 'low' | 'high';
export type PdL1Status = 'none_or_lt10' | 'cps_ge10' | 'ic_ge1_byt';

export type MolecularSubtypeId =
  | 'hr_pos_her2_neg'
  | 'hr_pos_her2_pos'
  | 'hr_neg_her2_pos'
  | 'tnbc';

export interface BreastSystemicFormState {
  // 1. Patient demographics & anthropometrics
  age: string;
  sex: PatientSex;
  menopause: MenopauseStatus;
  pregnancy: PregnancyStatus;
  heightCm: string;
  weightKg: string;
  scrValue: string;
  scrUnit: ScrUnit;

  // 2. Diagnosis & Stage
  setting: TreatmentSetting;
  histology: HistologyType;
  tStage: TStage;
  nStage: NStage;
  grade: HistologicGrade;
  postNacHighRiskDb05: boolean; // cT4 / cN2-3 ban đầu hoặc còn ypN1-3
  postNacCpsEgGe3: boolean; // CPS+EG >= 3 (OlympiA HR+)
  priorNeoadjuvantPembro: boolean; // Đã dùng Pembro tân bổ trợ KN-522
  initialNodePositivePreNac: boolean; // cN+ ban đầu trước NAC (duy trì H+P nếu pCR)

  // 3. Molecular biology & biomarkers
  erStatus: ErStatus;
  prStatus: PrStatus;
  her2Status: Her2Status;
  ki67Pct: string;
  oncotypeRs: string; // empty = not done
  mammaPrint: MammaPrintResult;
  gBrcaMutated: boolean;
  gPalb2Mutated: boolean;
  pik3caMutated: boolean;
  akt1OrPtenAltered: boolean;
  esr1Mutated: boolean;
  pdL1Status: PdL1Status;
  msiOrTmbHigh: boolean;
  ntrkFusion: boolean;
  retFusion: boolean;
  cdk46iNaiveIn2L: boolean;

  // 4. Clinical & safety flags
  visceralCrisis: boolean;
  endocrineResistant: boolean;
  earlyRelapseLe12m: boolean; // Tái phát <=12m sau NT bổ trợ (hoặc <=6m sau kháng HER2)
  hasBoneMets: boolean;
  hasBrainMets: boolean;
  contraindicationAnthracycline: boolean;
  contraindicationAi: boolean;
  hasIldHistory: boolean;
  highBilirubinOrPriorTx: boolean; // Bilirubin >34.2 umol/L hoặc đã hóa/xạ trị / xâm lấn tủy (G-CSF)
}

export type DrugDoseKind = 'bsa' | 'weight' | 'auc' | 'fixed';

export interface DrugSpec {
  id: string;
  name: string;
  phase?: string;
  kind: DrugDoseKind;
  /** mg/m² for BSA dosing */
  mgPerM2?: number;
  mgPerM2Max?: number;
  /** BYT >60y reduction (CMF: MTX 40->30, 5-FU 600->400) */
  elderlyOver60MgPerM2?: number;
  /** mg/kg for weight-based dosing */
  mgPerKg?: number;
  loadingMgPerKg?: number;
  /** Calvert AUC target */
  auc?: number;
  altAuc?: number;
  altAucScheduleNote?: string;
  /** Fixed dose text */
  fixedLabel?: string;
  /** Weight-tiered fixed dosing (Selpercatinib <50 kg vs >=50 kg) */
  weightTier50Kg?: {
    under50Label: string;
    atLeast50Label: string;
  };
  route: string;
  schedule: string;
  doseSuffix?: string; // e.g. '× 2 lần/ngày'
  note?: string;
}

export type RegimenTier =
  | 'preferred_nccn'
  | 'alternative_byt'
  | 'supportive_addon';

export type RegimenLibraryCategory =
  | 'all'
  | 'early_chemo'
  | 'early_addon_et'
  | 'mbc_chemo_her2'
  | 'mbc_targeted_adc';

export interface RegimenTemplate {
  id: string;
  name: string;
  shortTag?: string;
  libraryCategory: Exclude<RegimenLibraryCategory, 'all'>;
  isNew2026?: boolean;
  evidenceBadge: string;
  cycleSummary: string;
  gcsfRequirement: 'mandatory' | 'moderate_10_20' | 'not_routine';
  gcsfNote: string;
  hasAnthracycline?: boolean;
  hasTaxane?: boolean;
  hasHer2Blockade?: boolean;
  hasTdxdOrDatoIldRisk?: boolean;
  hasHyperglycemiaRisk?: boolean;
  hasTamoxifen?: boolean;
  hasAi?: boolean;
  drugs: DrugSpec[];
  clinicalNotes: string[];
}

export interface ComputedDrugLine {
  id: string;
  name: string;
  phase?: string;
  standardFormula: string;
  calculatedDose: string;
  route: string;
  schedule: string;
  highlightNote?: string;
}

export interface RecommendedRegimen {
  templateId: string;
  name: string;
  shortTag?: string;
  tier: RegimenTier;
  tierLabel: string;
  isNew2026?: boolean;
  evidenceBadge: string;
  rationale: string;
  cycleSummary: string;
  gcsfBanner: string;
  gcsfTone: Tone;
  drugs: ComputedDrugLine[];
  clinicalNotes: string[];
  cautionBanner?: string;
}

export interface SafetyAlert {
  id: string;
  level: 'red' | 'amber' | 'sky';
  title: string;
  detail: string;
}

export interface AnthropometricMetrics {
  validBsa: boolean;
  validCrcl: boolean;
  ageYears: number | null;
  heightCm: number | null;
  weightKg: number | null;
  scrMgDl: number | null;
  bsaM2: number | null;
  crclMlMin: number | null;
  effectiveCrclForCalvert: number | null;
  isCrclCappedAt125: boolean;
  carboplatinAuc6Mg: number | null;
  carboplatinAuc5Mg: number | null;
  carboplatinAuc2Mg: number | null;
  carboplatinAuc15Mg: number | null;
  hasModerateGcsfRiskFactor: boolean;
  gcsfRiskReasons: string[];
}

export interface SubtypeClassification {
  id: MolecularSubtypeId;
  nccnLabel: string;
  stGallenLabel: string;
  her2SpectrumLabel: string;
  isErLowPositive: boolean;
  tone: Tone;
  summary: string;
}

export interface BreastSystemicPlanResult {
  metrics: AnthropometricMetrics;
  subtype: SubtypeClassification;
  settingHeadline: string;
  decisionSummary: string;
  alerts: SafetyAlert[];
  boneModifyingRegimen?: RecommendedRegimen;
  preferredRegimens: RecommendedRegimen[];
  alternativeRegimens: RecommendedRegimen[];
  addonRegimens: RecommendedRegimen[];
}
