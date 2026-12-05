import { describe, expect, it } from 'vitest';
import {
  buildHypokalemiaSummaryText,
  calculateHypokalemia,
  evaluatePhAdjustment,
} from './calculations';
import { INITIAL_HYPOKALEMIA_FORM, SAMPLE_HYPOKALEMIA_FORM } from './constants';
import type { HypokalemiaFormState } from './types';

describe('Hypokalemia Clinical Calculation Engine', () => {
  it('enforces strict input-gated locking on initial empty form', () => {
    const res = calculateHypokalemia(INITIAL_HYPOKALEMIA_FORM);
    expect(res.isReady).toBe(false);
    expect(res.missingFields.length).toBe(4);
    // Alert 1 (NO IV PUSH) is always present
    expect(res.alerts.some((a) => a.id === 'no_iv_push')).toBe(true);
  });

  it('computes spec benchmark case (K 2.8 -> 3.5, 60 kg, IV, Peripheral)', () => {
    const res = calculateHypokalemia(SAMPLE_HYPOKALEMIA_FORM);
    expect(res.isReady).toBe(true);
    expect(res.deltaK).toBeCloseTo(0.7, 5);
    expect(res.rawDeficitMmol).toBe(70);
    expect(res.effectiveDeficitMmol).toBe(70);
    // Split 70 mmol safely into 2 batches of 35 mmol (<= 40 mmol cap)
    expect(res.estimatedBatches).toBe(2);
    expect(res.ivPlan).not.toBeNull();
    expect(res.ivPlan?.batchDoseMmol).toBe(35);
    expect(res.ivPlan?.ampoulesKcl10).toBeCloseTo(35 / 13.6, 3);
    // Min peripheral diluent: 35 / 40 * 1000 = 875 mL -> practical bag 1000 mL
    expect(res.ivPlan?.minSafeDiluentMl).toBeCloseTo(875, 2);
    expect(res.ivPlan?.usedDiluentMl).toBe(1000);
    expect(res.ivPlan?.concentrationMmolPerL).toBeCloseTo(35, 2);
    // Min duration at 10 mmol/h = 3.5h -> rate = 10 mmol/h, pump ~ 285.7 mL/h
    expect(res.ivPlan?.minSafeHours).toBeCloseTo(3.5, 3);
    expect(res.ivPlan?.usedHours).toBeCloseTo(3.5, 3);
    expect(res.ivPlan?.actualRateMmolPerH).toBeCloseTo(10, 3);
    expect(res.ivPlan?.pumpRateMlPerH).toBeCloseTo(1000 / 3.5, 1);
    expect(res.ivPlan?.exceedsConcentrationLimit).toBe(false);
    expect(res.ivPlan?.exceedsRateLimit).toBe(false);
    // K = 2.8 <= 2.9 triggers Magnesium alert + Avoid glucose + Hyponatremia link + No IV push
    expect(res.alerts.map((a) => a.id)).toEqual(
      expect.arrayContaining([
        'no_iv_push',
        'magnesium_required',
        'avoid_glucose_diluent',
        'hyponatremia_link',
      ])
    );
  });

  it('triggers RED Alert 3 when peripheral concentration > 40 mmol/L or rate > 10 mmol/h', () => {
    const form: HypokalemiaFormState = {
      ...SAMPLE_HYPOKALEMIA_FORM,
      customBatchDoseMmol: '40',
      customDiluentVolumeMl: '500', // 80 mmol/L > 40!
      customInfusionHours: '2', // 20 mmol/h > 10!
    };
    const res = calculateHypokalemia(form);
    expect(res.ivPlan?.exceedsConcentrationLimit).toBe(true);
    expect(res.ivPlan?.exceedsRateLimit).toBe(true);
    expect(res.alerts.some((a) => a.id === 'iv_limit_exceeded')).toBe(true);
  });

  it('allows higher concentration and 20 mmol/h rate on Central IV (CVC/Port-a-cath)', () => {
    const form: HypokalemiaFormState = {
      ...SAMPLE_HYPOKALEMIA_FORM,
      ivAccess: 'central',
      customBatchDoseMmol: '40',
      customDiluentVolumeMl: '500', // 80 mmol/L <= 100
      customInfusionHours: '2', // 20 mmol/h <= 20
    };
    const res = calculateHypokalemia(form);
    expect(res.ivPlan?.exceedsConcentrationLimit).toBe(false);
    expect(res.ivPlan?.exceedsRateLimit).toBe(false);
    expect(res.ivPlan?.needsContinuousEcgMonitor).toBe(true);
    expect(res.alerts.some((a) => a.id === 'iv_limit_exceeded')).toBe(false);
  });

  it('cuts initial dose by 50%, caps batch at 20 mmol and rate <= 10 mmol/h in renal impairment', () => {
    const form: HypokalemiaFormState = {
      ...SAMPLE_HYPOKALEMIA_FORM,
      currentK: '2,7',
      targetK: '3,5', // raw = 80 mmol -> reduced 50% = 40 mmol -> 2 batches of 20 mmol
      ivAccess: 'central',
      renalImpairment: true,
    };
    const res = calculateHypokalemia(form);
    expect(res.rawDeficitMmol).toBe(80);
    expect(res.effectiveDeficitMmol).toBe(40);
    expect(res.batchCapMmol).toBe(20);
    expect(res.ivPlan?.batchDoseMmol).toBe(20);
    expect(res.ivPlan?.standardMaxRateMmolPerH).toBe(10);
    expect(res.alerts.some((a) => a.id === 'renal_impairment')).toBe(true);
  });

  it('computes oral conversion accurately for mild hypokalemia without requiring IV access', () => {
    const form: HypokalemiaFormState = {
      ...INITIAL_HYPOKALEMIA_FORM,
      currentK: '3,2',
      targetK: '3,5',
      weightKg: '55',
      route: 'oral',
    };
    const res = calculateHypokalemia(form);
    expect(res.isReady).toBe(true);
    expect(res.ivAccessRequired).toBe(false);
    expect(res.effectiveDeficitMmol).toBe(30);
    expect(res.oralPlan?.totalTablets500mg).toBeCloseTo(30 / 6.8, 2);
    expect(res.oralPlan?.totalTablets600mg).toBeCloseTo(30 / 8.0, 2);
    expect(res.ivPlan).toBeNull();
  });

  it('elevates threshold to severe when cardiac/Digoxin/QTc risk is ON and K+ < 3.0', () => {
    const form: HypokalemiaFormState = {
      ...INITIAL_HYPOKALEMIA_FORM,
      currentK: '2,9',
      targetK: '4,0',
      weightKg: '60',
      route: 'oral',
      cardiacOrQtcRisk: true,
      ivAccess: 'peripheral',
    };
    const res = calculateHypokalemia(form);
    expect(res.severity).toBe('severe');
    expect(res.recommendedTargetK).toBe(4.0);
    expect(res.effectiveDeficitMmol).toBe(110);
    expect(res.alerts.some((a) => a.id === 'daily_ceiling_exceeded')).toBe(true);
  });

  it('calculates BYT pH-to-K+ shift note accurately for alkalosis and acidosis', () => {
    const alk = evaluatePhAdjustment(3.0, 7.5);
    expect(alk.direction).toBe('alkalosis');
    expect(alk.estimatedShiftMin).toBeCloseTo(0.4, 2);
    expect(alk.estimatedTrueKAt740Min).toBeCloseTo(3.4, 2);

    const acid = evaluatePhAdjustment(3.2, 7.2);
    expect(acid.direction).toBe('acidosis');
    expect(acid.estimatedShiftMin).toBeCloseTo(0.8, 2);
    expect(acid.estimatedShiftMax).toBeCloseTo(1.2, 2);
    expect(acid.estimatedTrueKAt740Max).toBeCloseTo(2.4, 2);
    expect(acid.estimatedTrueKAt740Min).toBeCloseTo(2.0, 2);
  });

  it('builds copy-ready Vietnamese clinical summary text cleanly', () => {
    const res = calculateHypokalemia(SAMPLE_HYPOKALEMIA_FORM);
    const summary = buildHypokalemiaSummaryText(SAMPLE_HYPOKALEMIA_FORM, res);
    expect(summary).toContain('70 mmol');
    expect(summary).toContain('1.000 mL NaCl 0,9%');
    expect(summary).toContain('CẤM tiêm TM trực tiếp');
  });
});
