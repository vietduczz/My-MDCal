import { describe, expect, it } from 'vitest';
import {
  buildClinicalSummaryText,
  calculateFurstRatio,
  calculateHyponatremia,
  calculateKatzCorrection,
  getTbwFactor,
} from './calculations';
import { INITIAL_HYPONATREMIA_FORM, SAMPLE_CASE_FORM } from './constants';
import type { HyponatremiaFormState } from './types';

describe('Hyponatremia Clinical Calculation Engine', () => {
  it('enforces strict input-gated locking when initial form is empty', () => {
    const res = calculateHyponatremia(INITIAL_HYPONATREMIA_FORM);
    expect(res.isReady).toBe(false);
    expect(res.volumeMl).toBeNull();
    expect(res.infusionRateMlPerHour).toBeNull();
    // 7 required fields missing (durationHours defaults to '24')
    expect(res.missingFields.length).toBe(7);
  });

  it('computes exact benchmark case (Nam <65, 60 kg, Na 118 -> 124, K 4.0, NaCl 3%, 24h)', () => {
    const res = calculateHyponatremia(SAMPLE_CASE_FORM);
    expect(res.isReady).toBe(true);
    expect(res.tbwFactor).toBe(0.6);
    expect(res.tbwLiters).toBeCloseTo(36, 5);
    expect(res.naDeficitMmol).toBeCloseTo(216, 5);
    expect(res.naclEquivalentGrams).toBeCloseTo(12.96, 2);
    expect(res.deltaNaPer1L).toBeCloseTo(10.6757, 3);
    expect(Math.round(res.volumeMl ?? 0)).toBe(562);
    expect(res.infusionRateMlPerHour).toBeCloseTo(23.42, 1);
    expect(res.naRiseRatePerHour).toBeCloseTo(0.25, 4);
    expect(res.projected24hDeltaNa).toBeCloseTo(6.0, 4);
    expect(res.exactMassBalanceVolumeMl).toBeCloseTo(555.27, 1);
    expect(res.isHighOdsRisk).toBe(false);
    expect(res.isExceedingOdsCeiling).toBe(false);
    expect(res.isFluidIncompatible).toBe(false);
    // Only mandatory monitoring reminder info alert
    expect(res.alerts.map((a) => a.id)).toEqual(['monitoring_reminder']);
  });

  it('computes correct TBW factors for all 4 demographic groups', () => {
    expect(getTbwFactor('male', 'under65')).toBe(0.6);
    expect(getTbwFactor('female', 'under65')).toBe(0.5);
    expect(getTbwFactor('male', '65plus')).toBe(0.5);
    expect(getTbwFactor('female', '65plus')).toBe(0.45);
  });

  it('triggers ODS high risk automatically when K+ < 3.5 and adds potassium synergy alert', () => {
    const form: HyponatremiaFormState = {
      ...SAMPLE_CASE_FORM,
      currentK: '3,1',
      targetNa: '127', // +9 mmol/L in 24h -> breaches 8 mmol/L high-ODS ceiling
      addedKPerLiter: '20',
    };
    const res = calculateHyponatremia(form);
    expect(res.isReady).toBe(true);
    expect(res.isHighOdsRisk).toBe(true);
    expect(res.odsCeiling24h).toBe(8);
    expect(res.isExceedingOdsCeiling).toBe(true);
    expect(res.fluidTotalCation).toBe(533); // 513 + 20
    expect(res.deltaNaPer1L).toBeCloseTo((533 - 118) / 37, 4);
    expect(res.alerts.some((a) => a.id === 'ods_ceiling')).toBe(true);
    expect(res.alerts.some((a) => a.id === 'potassium_synergy')).toBe(true);
  });

  it('triggers ODS alert when hourly rate > 0.5 mmol/L/h even if target delta <= 8', () => {
    const form: HyponatremiaFormState = {
      ...SAMPLE_CASE_FORM,
      targetNa: '122', // +4 mmol/L
      durationHours: '6', // 0.67 mmol/L/h, projected 24h = 16 mmol/L
    };
    const res = calculateHyponatremia(form);
    expect(res.isExceedingOdsCeiling).toBe(true);
    expect(res.naRiseRatePerHour).toBeCloseTo(4 / 6, 4);
    expect(res.alerts.some((a) => a.id === 'ods_ceiling')).toBe(true);
  });

  it('flags incompatible hypotonic fluid (D5W or Ringer Lactate with Na+ 134)', () => {
    const d5wForm: HyponatremiaFormState = {
      ...SAMPLE_CASE_FORM,
      fluidId: 'd5w',
    };
    const resD5w = calculateHyponatremia(d5wForm);
    expect(resD5w.isFluidIncompatible).toBe(true);
    expect(resD5w.volumeMl).toBeNull();
    expect(resD5w.alerts.some((a) => a.id === 'incompatible_fluid')).toBe(true);

    const rlForm: HyponatremiaFormState = {
      ...SAMPLE_CASE_FORM,
      currentNa: '134',
      targetNa: '138',
      fluidId: 'ringer_lactate', // 130 + 4 = 134 <= 134
    };
    const resRl = calculateHyponatremia(rlForm);
    expect(resRl.isFluidIncompatible).toBe(true);
    expect(resRl.alerts.some((a) => a.id === 'incompatible_fluid')).toBe(true);
  });

  it('calculates Katz glucose correction with 1.6 and 2.4 thresholds in both units', () => {
    // 16.8 mmol/L -> (16.8 - 5.6)/5.6 = 2 * 1.6 = +3.2
    const k1 = calculateKatzCorrection(120, 16.8, 'mmol/L');
    expect(k1.isHyperglycemic).toBe(true);
    expect(k1.factor).toBe(1.6);
    expect(k1.correctedNa).toBe(123.2);

    // 28.0 mmol/L (> 22.2) -> (28 - 5.6)/5.6 = 4 * 2.4 = +9.6
    const k2 = calculateKatzCorrection(120, 28.0, 'mmol/L');
    expect(k2.factor).toBe(2.4);
    expect(k2.correctedNa).toBe(129.6);

    // 500 mg/dL (> 400) -> (500 - 100)/100 = 4 * 2.4 = +9.6
    const k3 = calculateKatzCorrection(120, 500, 'mg/dL');
    expect(k3.factor).toBe(2.4);
    expect(k3.correctedNa).toBe(129.6);

    // Normal glucose 5.0 mmol/L -> no correction
    const k4 = calculateKatzCorrection(120, 5.0, 'mmol/L');
    expect(k4.isHyperglycemic).toBe(false);
    expect(k4.correctedNa).toBe(120);
  });

  it('classifies Furst ratio accurately for SIADH fluid restriction', () => {
    expect(calculateFurstRatio(30, 20, 125)?.category).toBe('good_response'); // 0.4 < 0.5
    expect(calculateFurstRatio(60, 30, 120)?.category).toBe('strict_restriction'); // 0.75
    expect(calculateFurstRatio(90, 40, 120)?.category).toBe('likely_failure'); // 1.08 > 1.0
    // Uosm > 500 overrides to likely_failure even when ratio < 0.5
    expect(calculateFurstRatio(30, 20, 125, 550)?.category).toBe('likely_failure');
  });

  it('formats clinical summary text cleanly for copy-to-clipboard', () => {
    const res = calculateHyponatremia(SAMPLE_CASE_FORM);
    const text = buildClinicalSummaryText(SAMPLE_CASE_FORM, res);
    expect(text).toContain('TBW = 36 L');
    expect(text).toContain('562 mL');
    expect(text).toContain('23,4 mL/giờ');
    expect(text).toContain('4–6 giờ');
  });
});
