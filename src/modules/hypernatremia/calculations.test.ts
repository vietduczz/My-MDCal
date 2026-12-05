import { describe, expect, it } from 'vitest';
import {
  buildHypernatremiaSummaryText,
  calculateElectrolyteFreeWaterClearance,
  calculateHyperNaKatz,
  calculateHypernatremia,
} from './calculations';
import {
  INITIAL_HYPERNATREMIA_FORM,
  SAMPLE_HYPERNATREMIA_FORM,
} from './constants';
import type { HypernatremiaFormState } from './types';

describe('Hypernatremia Clinical Calculation Engine', () => {
  it('enforces strict input-gated locking on initial empty form', () => {
    const res = calculateHypernatremia(INITIAL_HYPERNATREMIA_FORM);
    expect(res.isReady).toBe(false);
    expect(res.missingFields.length).toBe(7);
    expect(res.totalInfusionRateMlPerH).toBeNull();
  });

  it('auto-recommends D5W, 24h safe duration, exact Adrogué–Madias & ongoing losses for chronic euvolemic IV case', () => {
    const res = calculateHypernatremia(SAMPLE_HYPERNATREMIA_FORM);
    expect(res.isReady).toBe(true);
    expect(res.tbwLiters).toBeCloseTo(36, 4);
    // Free water deficit = 36 * (158/140 - 1) = 4.6286 L
    expect(res.freeWaterDeficitLiters).toBeCloseTo(4.6286, 3);
    // Auto fluid: D5W (0 mmol/L)
    expect(res.recommendedFluid?.id).toBe('d5w');
    // Auto chronic 24h target: 158 - 9.6 = 148.4 mmol/L over 24h (0.4 mmol/L/h)
    expect(res.autoTargetNa).toBe(148.4);
    expect(res.usedDurationHours).toBe(24);
    expect(res.hourlyDropRate).toBeCloseTo(0.4, 4);
    // ΔNa/1L = (0 - 158) / 37 = -4.2703 mmol/L
    expect(res.deltaNaPer1L).toBeCloseTo(-158 / 37, 4);
    // V = (9.6 / 4.27027) * 1000 = 2248.1 mL -> base rate = 93.67 mL/h
    expect(Math.round(res.correctionVolumeMl ?? 0)).toBe(2248);
    expect(res.baseCorrectionRateMlPerH).toBeCloseTo(93.67, 1);
    // +30 mL/h ongoing losses -> ~123.7 mL/h
    expect(res.ongoingLosses?.totalOngoingMlPerH).toBe(30);
    expect(res.totalInfusionRateMlPerH).toBeCloseTo(123.67, 1);
    expect(res.isExceedingSafeDropLimit).toBe(false);
  });

  it('auto-recommends NaCl 0.45% for hypovolemic IV and switches D5W -> NaCl 0.45% when hyperglycemic', () => {
    const hypoForm: HypernatremiaFormState = {
      ...SAMPLE_HYPERNATREMIA_FORM,
      volumeStatus: 'hypovolemic',
      includeOngoingLosses: false,
    };
    const resHypo = calculateHypernatremia(hypoForm);
    expect(resHypo.recommendedFluid?.id).toBe('nacl_045');
    expect(resHypo.deltaNaPer1L).toBeCloseTo((77 - 158) / 37, 4);

    // Euvolemic IV + Glucose 18 mmol/L (> 11.1) -> auto-switches to NaCl 0.45%
    const hyperGlucForm: HypernatremiaFormState = {
      ...SAMPLE_HYPERNATREMIA_FORM,
      volumeStatus: 'euvolemic',
      glucoseInput: '18',
      glucoseUnit: 'mmol/L',
    };
    const resGluc = calculateHypernatremia(hyperGlucForm);
    expect(resGluc.recommendedFluid?.id).toBe('nacl_045');
    expect(resGluc.katzCorrection?.isHighGlucoseForD5wSwitch).toBe(true);
  });

  it('auto-recommends Free Water for oral/NG route and locks NaCl 0.9% first in hemodynamic shock (ALERT 2)', () => {
    const oralRes = calculateHypernatremia({
      ...SAMPLE_HYPERNATREMIA_FORM,
      route: 'oral_ng',
    });
    expect(oralRes.recommendedFluid?.id).toBe('free_water');

    const shockRes = calculateHypernatremia({
      ...SAMPLE_HYPERNATREMIA_FORM,
      hemodynamicInstability: true,
    });
    expect(shockRes.recommendedFluid?.id).toBe('nacl_09');
    expect(
      shockRes.alerts.some((a) => a.id === 'hemodynamic_resuscitation_first')
    ).toBe(true);
  });

  it('triggers RED ALERT 1 (cerebral edema risk) when chronic manual drop exceeds 0.5 mmol/L/h or 10 mmol/L/24h', () => {
    const unsafeForm: HypernatremiaFormState = {
      ...SAMPLE_HYPERNATREMIA_FORM,
      customTargetNa: '144', // -14 mmol/L
      customDurationHours: '24', // 0.583 mmol/L/h > 0.5 & 14 > 10
    };
    const res = calculateHypernatremia(unsafeForm);
    expect(res.isExceedingSafeDropLimit).toBe(true);
    expect(
      res.alerts.some((a) => a.id === 'rate_exceeded_cerebral_edema')
    ).toBe(true);
  });

  it('triggers ALERT 3 when D5W infusion rate > 150 mL/h (e.g. acute onset 1 mmol/L/h)', () => {
    const acuteForm: HypernatremiaFormState = {
      ...SAMPLE_HYPERNATREMIA_FORM,
      onset: 'acute', // 158 -> 145 (-13), T = 10 + 3/0.5 = 16h, D5W rate ~ 190 + 30 > 150
    };
    const res = calculateHypernatremia(acuteForm);
    expect(res.autoTargetNa).toBe(145);
    expect(res.totalInfusionRateMlPerH).toBeGreaterThan(150);
    expect(res.alerts.some((a) => a.id === 'd5w_hyperglycemia_risk')).toBe(true);
  });

  it('calculates electrolyte-free water clearance (cH2Oe) and fever ongoing losses accurately', () => {
    // UV = 150 mL/h, UNa = 30, UK = 20, SNa = 158 -> 150 * (1 - 50/158) = 102.53 mL/h
    const ch2oe = calculateElectrolyteFreeWaterClearance(150, 30, 20, 158);
    expect(ch2oe).toBeCloseTo(102.53, 1);

    const form: HypernatremiaFormState = {
      ...SAMPLE_HYPERNATREMIA_FORM,
      includeOngoingLosses: true,
      feverTempC: '39', // +2°C -> 250 mL/day = 10.4 mL/h
      urineVolumeMlPerH: '150',
      urineNa: '30',
      urineK: '20',
    };
    const res = calculateHypernatremia(form);
    expect(res.ongoingLosses?.insensibleMlPerH).toBe(30);
    expect(res.ongoingLosses?.feverExtraMlPerH).toBeCloseTo(10.4, 1);
    expect(res.ongoingLosses?.addedUrineLossMlPerH).toBeCloseTo(102.5, 1);
    expect(res.ongoingLosses?.totalOngoingMlPerH).toBeCloseTo(142.9, 1);
  });

  it('calculates Katz glucose correction with 0.4 per mmol/L and 2.4 per 100 mg/dL (> 400 mg/dL)', () => {
    const k1 = calculateHyperNaKatz(150, 15.6, 'mmol/L'); // 0.4 * 10 = +4.0
    expect(k1.correctedNa).toBe(154);
    expect(k1.usedHighFactor24).toBe(false);

    const k2 = calculateHyperNaKatz(150, 500, 'mg/dL'); // ((500-100)/100)*2.4 = +9.6
    expect(k2.correctedNa).toBe(159.6);
    expect(k2.usedHighFactor24).toBe(true);
  });

  it('builds copy-ready Vietnamese clinical summary text cleanly', () => {
    const res = calculateHypernatremia(SAMPLE_HYPERNATREMIA_FORM);
    const text = buildHypernatremiaSummaryText(SAMPLE_HYPERNATREMIA_FORM, res);
    expect(text).toContain('TBW = 36 L');
    expect(text).toContain('4,63 L');
    expect(text).toContain('Glucose 5%');
    expect(text).toContain('123,7 mL/giờ');
  });
});
