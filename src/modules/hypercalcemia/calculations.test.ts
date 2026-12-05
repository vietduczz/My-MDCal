import { describe, expect, it } from 'vitest';
import {
  buildHypercalcemiaSummaryText,
  calculateCorrectedCalciumMmol,
  calculateHypercalcemia,
  getZoledronicRecommendation,
} from './calculations';
import {
  INITIAL_HYPERCALCEMIA_FORM,
  SAMPLE_HYPERCALCEMIA_FORM,
} from './constants';
import type { HypercalcemiaFormState } from './types';

describe('Hypercalcemia Clinical Calculation Engine', () => {
  it('enforces strict input-gated locking on initial empty form', () => {
    const res = calculateHypercalcemia(INITIAL_HYPERCALCEMIA_FORM);
    expect(res.isReady).toBe(false);
    expect(res.missingFields.length).toBe(5);
    expect(res.zoledronicPlan).toBeNull();
  });

  it('computes Albumin-corrected calcium accurately in both SI and US units', () => {
    // 3.30 mmol/L, Albumin 25 g/L -> +0.02 * (40 - 25) = +0.30 -> 3.60 mmol/L (14.4 mg/dL)
    const c1 = calculateCorrectedCalciumMmol(3.3, 25);
    expect(c1.correctedMmol).toBe(3.6);
    expect(c1.deltaMmol).toBeCloseTo(0.3, 3);

    // Same case entered in US units: 13.2 mg/dL, Albumin 2.5 g/dL -> 14.4 mg/dL = 3.60 mmol/L
    const usRes = calculateHypercalcemia({
      ...SAMPLE_HYPERCALCEMIA_FORM,
      calciumInput: '13,2',
      calciumUnit: 'mg/dL',
      albuminInput: '2,5',
      albuminUnit: 'g/dL',
    });
    expect(usRes.effectiveCaMmol).toBe(3.6);
    expect(usRes.effectiveCaMgDl).toBe(14.4);
  });

  it('computes sample severe oncology case (Ca 3.30, Alb 25 -> 3.60, CrCl 45, 55 kg)', () => {
    const res = calculateHypercalcemia(SAMPLE_HYPERCALCEMIA_FORM);
    expect(res.isReady).toBe(true);
    expect(res.effectiveCaMmol).toBe(3.6);
    expect(res.severity).toBe('severe');
    expect(res.needsIvHydration).toBe(true);
    // Calcitonin: 4-8 IU/kg * 55 kg = 220-440 IU
    expect(res.calcitoninIndicated).toBe(true);
    expect(res.calcitoninDoseMinIu).toBe(220);
    expect(res.calcitoninDoseMaxIu).toBe(440);
    // Zoledronic acid at CrCl 45 -> 3.3 mg over 30-60 min
    expect(res.zoledronicPlan?.isContraindicated).toBe(false);
    expect(res.zoledronicPlan?.doseMg).toBe(3.3);
    expect(res.zoledronicPlan?.infusionDuration).toBe('30–60 phút');
    // Pamidronate: 55 - 82.5 mg
    expect(res.pamidronateMinMg).toBe(55);
    expect(res.pamidronateMaxMg).toBe(82.5);
    expect(res.alerts.map((a) => a.id)).toEqual(
      expect.arrayContaining([
        'no_routine_furosemide',
        'calcitonin_tachyphylaxis',
        'hypocalcemia_and_onj',
        'stop_offending_drugs',
      ])
    );
  });

  it('matches all 5 CrCl bands for Zoledronic acid dosing & locks < 30 mL/min to Denosumab (ALERT 2)', () => {
    expect(getZoledronicRecommendation(75).doseMg).toBe(4.0);
    expect(getZoledronicRecommendation(55).doseMg).toBe(3.5);
    expect(getZoledronicRecommendation(45).doseMg).toBe(3.3);
    expect(getZoledronicRecommendation(35).doseMg).toBe(3.0);
    expect(getZoledronicRecommendation(22).isContraindicated).toBe(true);

    const ckdRes = calculateHypercalcemia({
      ...SAMPLE_HYPERCALCEMIA_FORM,
      crClInput: '22',
    });
    expect(ckdRes.preferredAntiResorptive).toBe('denosumab');
    expect(
      ckdRes.alerts.some((a) => a.id === 'zoledronic_contraindicated_ckd')
    ).toBe(true);
  });

  it('triggers RED ALERT 1 when patient is on Digoxin', () => {
    const res = calculateHypercalcemia({
      ...SAMPLE_HYPERCALCEMIA_FORM,
      onDigoxin: true,
    });
    expect(res.alerts.some((a) => a.id === 'digoxin_contraindicated')).toBe(true);
  });

  it('handles Ionized Calcium without requiring Albumin input', () => {
    const form: HypercalcemiaFormState = {
      ...INITIAL_HYPERCALCEMIA_FORM,
      calciumType: 'ionized',
      calciumInput: '1,62',
      calciumUnit: 'mmol/L',
      crClInput: '65',
      weightKg: '60',
      symptomLevel: 'moderate',
    };
    const res = calculateHypercalcemia(form);
    expect(res.isReady).toBe(true);
    expect(res.requiredCountTotal).toBe(4);
    expect(res.severity).toBe('moderate');
    expect(res.calcitoninIndicated).toBe(false);
    expect(res.antiResorptiveIndicated).toBe(true);
  });

  it('activates Glucocorticoid for lymphoma/myeloma and Denosumab for bisphosphonate-refractory cases', () => {
    const res = calculateHypercalcemia({
      ...SAMPLE_HYPERCALCEMIA_FORM,
      crClInput: '70',
      steroidResponsiveCause: true,
      bisphosphonateRefractory: true,
    });
    expect(res.glucocorticoidIndicated).toBe(true);
    expect(res.preferredAntiResorptive).toBe('denosumab');
  });

  it('triggers emergency dialysis and life-threatening alert when Ca > 4.5 mmol/L or anuria toggled', () => {
    const res = calculateHypercalcemia({
      ...SAMPLE_HYPERCALCEMIA_FORM,
      calciumInput: '4,30', // +0.30 = 4.60 mmol/L
      anuriaOrRefractoryRenal: true,
    });
    expect(res.isLifeThreateningByt).toBe(true);
    expect(res.dialysisIndicated).toBe(true);
    expect(res.alerts.some((a) => a.id === 'life_threatening_calcium')).toBe(true);
  });

  it('builds clean copy-ready clinical summary text', () => {
    const res = calculateHypercalcemia(SAMPLE_HYPERCALCEMIA_FORM);
    const text = buildHypercalcemiaSummaryText(SAMPLE_HYPERCALCEMIA_FORM, res);
    expect(text).toContain('3,6 mmol/L');
    expect(text).toContain('220–440 IU');
    expect(text).toContain('Zoledronic acid 3,3 mg');
    expect(text).toContain('Không dùng Furosemide thường quy');
  });
});
