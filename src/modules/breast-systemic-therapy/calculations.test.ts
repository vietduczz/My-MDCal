import { describe, expect, it } from 'vitest';
import {
  calculateAnthropometrics,
  classifyMolecularSubtype,
  computeDrugLine,
  evaluateBreastSystemicPlan,
} from './calculations';
import { INITIAL_BREAST_SYSTEMIC_FORM } from './constants';
import { REGIMEN_TEMPLATES } from './data/regimens';

describe('Breast Cancer Systemic Therapy Dosing & Decision Engine', () => {
  describe('BSA Mosteller, Cockcroft-Gault CrCl & Calvert Cap (125 mL/min)', () => {
    it('computes Mosteller BSA, CrCl (umol/L -> mg/dL), and uncapped Calvert Carboplatin accurately', () => {
      const m = calculateAnthropometrics({
        ...INITIAL_BREAST_SYSTEMIC_FORM,
        age: '50',
        sex: 'female',
        heightCm: '160',
        weightKg: '60',
        scrValue: '88.4', // exactly 1.0 mg/dL
        scrUnit: 'umol_L',
      });
      // BSA = sqrt(160 * 60 / 3600) = sqrt(2.6667) = 1.63299 m^2
      expect(m.bsaM2).toBeCloseTo(1.633, 2);
      // CrCl = ((140-50)*60)/(72*1.0)*0.85 = 75 * 0.85 = 63.75 mL/min
      expect(m.crclMlMin).toBeCloseTo(63.75, 2);
      expect(m.isCrclCappedAt125).toBe(false);
      // AUC 6 = 6 * (63.75 + 25) = 532.5 -> 533 mg
      expect(m.carboplatinAuc6Mg).toBe(533);
      // AUC 5 = 5 * 88.75 = 443.75 -> 444 mg
      expect(m.carboplatinAuc5Mg).toBe(444);
    });

    it('enforces the FDA CrCl cap at 125 mL/min (AUC 6 max 900 mg, AUC 5 max 750 mg, AUC 2 max 300 mg)', () => {
      const m = calculateAnthropometrics({
        ...INITIAL_BREAST_SYSTEMIC_FORM,
        age: '30',
        sex: 'male',
        heightCm: '175',
        weightKg: '85',
        scrValue: '0.6',
        scrUnit: 'mg_dL',
      });
      expect(m.crclMlMin!).toBeGreaterThan(125);
      expect(m.isCrclCappedAt125).toBe(true);
      expect(m.effectiveCrclForCalvert).toBe(125);
      expect(m.carboplatinAuc6Mg).toBe(900);
      expect(m.carboplatinAuc5Mg).toBe(750);
      expect(m.carboplatinAuc2Mg).toBe(300);
    });
  });

  describe('Individual Drug Dose Adjustments (CMF >60y & Selpercatinib 50 kg)', () => {
    it('automatically reduces CMF MTX (40->30) and 5-FU (600->400) for patients > 60 years old (BYT QD 3128)', () => {
      const elderMetrics = calculateAnthropometrics({
        ...INITIAL_BREAST_SYSTEMIC_FORM,
        age: '68',
        heightCm: '160',
        weightKg: '60',
      });
      const cmf = REGIMEN_TEMPLATES['cmf'];
      const mtxLine = computeDrugLine(cmf.drugs[1]!, elderMetrics);
      const fuLine = computeDrugLine(cmf.drugs[2]!, elderMetrics);
      expect(mtxLine.standardFormula).toContain('30 mg/m²');
      expect(fuLine.standardFormula).toContain('400 mg/m²');
      expect(mtxLine.highlightNote).toContain('tuổi > 60');
    });

    it('tiers Selpercatinib dosing at the 50 kg threshold (<50 kg -> 120 mg BID, >=50 kg -> 160 mg BID)', () => {
      const retDrug = REGIMEN_TEMPLATES['mbc-tissue-agnostic'].drugs[2]!;
      const light = calculateAnthropometrics({
        ...INITIAL_BREAST_SYSTEMIC_FORM,
        weightKg: '46',
      });
      const standard = calculateAnthropometrics({
        ...INITIAL_BREAST_SYSTEMIC_FORM,
        weightKg: '58',
      });
      expect(computeDrugLine(retDrug, light).calculatedDose).toContain('120 mg');
      expect(computeDrugLine(retDrug, standard).calculatedDose).toContain('160 mg');
    });
  });

  describe('Molecular Classification & Clinical Decision Trees (NCCN v2.2026 & BYT 3128)', () => {
    it('flags ER-low-positive (1-10%, PR-) and distinguishes HER2-ultralow/low', () => {
      const sub = classifyMolecularSubtype({
        ...INITIAL_BREAST_SYSTEMIC_FORM,
        erStatus: 'low_1_10',
        prStatus: 'negative',
        her2Status: 'ultralow_0plus',
      });
      expect(sub.id).toBe('hr_pos_her2_neg');
      expect(sub.isErLowPositive).toBe(true);
      expect(sub.her2SpectrumLabel).toContain('HER2-Ultralow');
    });

    it('recommends TCHP with calculated Docetaxel, Calvert Carboplatin, Trastuzumab & Pertuzumab doses for HER2+ neoadjuvant', () => {
      const plan = evaluateBreastSystemicPlan({
        ...INITIAL_BREAST_SYSTEMIC_FORM,
        setting: 'neoadjuvant',
        her2Status: 'positive',
        tStage: 'T2',
        nStage: 'N1',
      });
      expect(plan.preferredRegimens[0]?.templateId).toBe('tchp');
      expect(plan.preferredRegimens[0]?.drugs).toHaveLength(4);
      expect(plan.preferredRegimens[0]?.drugs[0]?.calculatedDose).toContain('mg');
      expect(plan.preferredRegimens[0]?.drugs[1]?.calculatedDose).toContain('mg');
      expect(plan.alerts.some((a) => a.id === 'her2-cardio')).toBe(true);
    });

    it('recommends KEYNOTE-522 for stage II-III TNBC neoadjuvant', () => {
      const plan = evaluateBreastSystemicPlan({
        ...INITIAL_BREAST_SYSTEMIC_FORM,
        setting: 'neoadjuvant',
        erStatus: 'negative',
        prStatus: 'negative',
        her2Status: 'null_0',
        tStage: 'T2',
        nStage: 'N1',
      });
      expect(plan.preferredRegimens[0]?.templateId).toBe('keynote-522');
      expect(plan.preferredRegimens[0]?.drugs[2]?.calculatedDose).toContain('AUC 5');
    });

    it('enforces Pregnancy PREG-1/2 hard blocks (Trimester 1 blocks chemo; Trimester 2-3 outputs AC/wP only)', () => {
      const t1 = evaluateBreastSystemicPlan({
        ...INITIAL_BREAST_SYSTEMIC_FORM,
        pregnancy: 'trimester_1',
      });
      expect(t1.preferredRegimens).toHaveLength(0);
      expect(t1.decisionSummary).toContain('CẤM HÓA TRỊ TRONG QUÝ 1');

      const t2 = evaluateBreastSystemicPlan({
        ...INITIAL_BREAST_SYSTEMIC_FORM,
        pregnancy: 'trimester_2_3_le35',
        her2Status: 'positive',
      });
      expect(t2.preferredRegimens).toHaveLength(1);
      expect(t2.preferredRegimens[0]?.templateId).toBe('preg-ac-wp');
      expect(t2.alerts[0]?.id).toBe('preg-hard-block');
    });

    it('prioritizes Tucatinib + Capecitabine + Trastuzumab #1 in HER2+ 2L with brain metastases and adds Step 0 bone-modifying agent', () => {
      const plan = evaluateBreastSystemicPlan({
        ...INITIAL_BREAST_SYSTEMIC_FORM,
        setting: 'metastatic_2l',
        her2Status: 'positive',
        hasBrainMets: true,
        hasBoneMets: true,
      });
      expect(plan.boneModifyingRegimen?.templateId).toBe('bone-modifying-mbc');
      expect(plan.preferredRegimens[0]?.templateId).toBe('mbc-tucatinib');
    });

    it('recommends Inavolisib + Palbociclib + Fulvestrant for PIK3CA+ HR+ 1L early relapse (<=12m) with hyperglycemia alert', () => {
      const plan = evaluateBreastSystemicPlan({
        ...INITIAL_BREAST_SYSTEMIC_FORM,
        setting: 'metastatic_1l',
        erStatus: 'positive_gt10',
        prStatus: 'high_ge20',
        her2Status: 'low_1_2ishneg',
        earlyRelapseLe12m: true,
        pik3caMutated: true,
      });
      expect(plan.preferredRegimens[0]?.templateId).toBe('mbc-inavo-palbo-fulv');
      expect(plan.alerts.some((a) => a.id === 'hyperglycemia-pam')).toBe(true);
    });

    it('activates Male BINV-J alert prohibiting AI monotherapy and selects adj-male-et', () => {
      const plan = evaluateBreastSystemicPlan({
        ...INITIAL_BREAST_SYSTEMIC_FORM,
        sex: 'male',
        setting: 'adjuvant_upfront',
        erStatus: 'positive_gt10',
        prStatus: 'high_ge20',
        her2Status: 'null_0',
        tStage: 'T2',
        nStage: 'N0',
        grade: 1,
      });
      expect(plan.alerts.some((a) => a.id === 'male-binv-j')).toBe(true);
      expect(plan.addonRegimens.some((r) => r.templateId === 'adj-male-et')).toBe(true);
    });

    it('recommends T-DXd x14 (2026 Cat 1) + T-DM1 x14 for high-risk HER2+ post-NAC residual disease', () => {
      const plan = evaluateBreastSystemicPlan({
        ...INITIAL_BREAST_SYSTEMIC_FORM,
        setting: 'adjuvant_post_nac_residual',
        her2Status: 'positive',
        postNacHighRiskDb05: true,
      });
      expect(plan.preferredRegimens.map((r) => r.templateId)).toContain('post-nac-tdxd');
      expect(plan.preferredRegimens.map((r) => r.templateId)).toContain('post-nac-tdm1');
    });
  });
});
