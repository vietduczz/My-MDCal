import { describe, expect, it } from 'vitest';
import {
  buildHyperkalemiaSummaryText,
  calculateHyperkalemia,
  convertGlucoseToMmol,
} from './calculations';
import { INITIAL_HYPERKALEMIA_FORM, SAMPLE_HYPERKALEMIA_FORM } from './constants';
import type { HyperkalemiaFormState } from './types';

describe('Hyperkalemia Clinical Calculation Engine', () => {
  it('enforces strict input-gated locking on initial empty form', () => {
    const res = calculateHyperkalemia(INITIAL_HYPERKALEMIA_FORM);
    expect(res.isReady).toBe(false);
    expect(res.missingFields.length).toBe(5);
    expect(res.insulinGlucosePlan).toBeNull();
  });

  it('computes sample severe CKD case with reduced 5 UI insulin and D10% maintenance (< 7.0 mmol/L)', () => {
    const res = calculateHyperkalemia(SAMPLE_HYPERKALEMIA_FORM);
    expect(res.isReady).toBe(true);
    expect(res.severity).toBe('severe');
    expect(res.isEmergencyBannerActive).toBe(true);
    // Calcium Gluconate 10% indicated (hemodynamically stable + K >= 6.5 + peaked T)
    expect(res.calciumPlan?.isIndicated).toBe(true);
    expect(res.calciumPlan?.preferredAgent).toBe('calcium_gluconate_10');
    // CKD eGFR < 30 -> reduced Insulin 5 UI
    expect(res.insulinGlucosePlan?.insulinDoseUnits).toBe(5);
    expect(res.insulinGlucosePlan?.isReducedDose).toBe(true);
    // Glucose 6.2 < 7.0 -> 25g bolus + 25g D10% 50 mL/h x 5h
    expect(res.insulinGlucosePlan?.glucoseBand).toBe('low_lt_7');
    expect(res.insulinGlucosePlan?.needsMaintenanceInfusion).toBe(true);
    expect(res.alerts.map((a) => a.id)).toEqual(
      expect.arrayContaining([
        'emergency_3_pillars',
        'insulin_hypoglycemia',
        'kayexalate_sorbitol_warning',
        'monitoring_schedule',
      ])
    );
  });

  it('selects standard 10 UI insulin and no glucose when Glucose >= 14.0 mmol/L (>= 250 mg/dL)', () => {
    const form: HyperkalemiaFormState = {
      ...INITIAL_HYPERKALEMIA_FORM,
      currentK: '6,2',
      ecgChange: 'none',
      glucoseInput: '280',
      glucoseUnit: 'mg/dL', // 15.56 mmol/L >= 14.0
      weightKg: '65',
      renalStatus: 'normal',
    };
    const res = calculateHyperkalemia(form);
    expect(res.isReady).toBe(true);
    expect(res.glucoseMmol).toBeCloseTo(15.56, 1);
    expect(res.insulinGlucosePlan?.insulinDoseUnits).toBe(10);
    expect(res.insulinGlucosePlan?.isReducedDose).toBe(false);
    expect(res.insulinGlucosePlan?.glucoseBand).toBe('high_gte_14');
    expect(res.calciumPlan?.isIndicated).toBe(false);
  });

  it('selects Calcium Chloride 10% when hemodynamically unstable / cardiac arrest', () => {
    const form: HyperkalemiaFormState = {
      ...SAMPLE_HYPERKALEMIA_FORM,
      hemodynamicInstability: true,
      ecgChange: 'severe_conduction',
    };
    const res = calculateHyperkalemia(form);
    expect(res.calciumPlan?.preferredAgent).toBe('calcium_chloride_10');
    expect(res.eliminationPlan?.dialysisUrgent).toBe(true);
  });

  it('triggers TLS calcium pitfall and prioritizes CRRT dialysis', () => {
    const form: HyperkalemiaFormState = {
      ...SAMPLE_HYPERKALEMIA_FORM,
      ecgChange: 'none',
      tumorLysisSyndrome: true,
    };
    const res = calculateHyperkalemia(form);
    expect(res.calciumPlan?.tlsCautionHoldIfNoThreateningEcg).toBe(true);
    expect(res.alerts.some((a) => a.id === 'tls_calcium_pitfall')).toBe(true);
    expect(res.eliminationPlan?.dialysisUrgent).toBe(true);
    expect(res.eliminationPlan?.preferredDialysisModality).toContain('CRRT');
  });

  it('triggers pseudohyperkalemia alert (ALERT 4) when high WBC/PLT and normal ECG', () => {
    const form: HyperkalemiaFormState = {
      ...SAMPLE_HYPERKALEMIA_FORM,
      ecgChange: 'none',
      highWbcOrPlt: true,
    };
    const res = calculateHyperkalemia(form);
    expect(res.alerts.some((a) => a.id === 'pseudohyperkalemia')).toBe(true);

    // When ECG has peaked T, it is real hyperkalemia so Alert 4 should NOT distract from emergency
    const realCase = calculateHyperkalemia({ ...form, ecgChange: 'peaked_t' });
    expect(realCase.alerts.some((a) => a.id === 'pseudohyperkalemia')).toBe(false);
  });

  it('recommends NaHCO3 and fires Ca/NaHCO3 incompatibility alert when pH < 7.15', () => {
    const form: HyperkalemiaFormState = {
      ...SAMPLE_HYPERKALEMIA_FORM,
      arterialPh: '7,08',
    };
    const res = calculateHyperkalemia(form);
    expect(res.isSevereAcidosisForBicarb).toBe(true);
    expect(res.bicarbonateNote).toContain('45–50 mmol');
    expect(res.alerts.some((a) => a.id === 'drug_incompatibility_bicarb')).toBe(true);
    expect(res.eliminationPlan?.dialysisUrgent).toBe(true);
  });

  it('triggers Digoxin calcium caution (ALERT 5) and low-weight 5 UI insulin reduction (< 50 kg)', () => {
    const form: HyperkalemiaFormState = {
      ...INITIAL_HYPERKALEMIA_FORM,
      currentK: '6,1',
      ecgChange: 'peaked_t',
      glucoseInput: '9,0',
      glucoseUnit: 'mmol/L',
      weightKg: '44',
      renalStatus: 'normal',
      digoxinToxicityRisk: true,
    };
    const res = calculateHyperkalemia(form);
    expect(res.insulinGlucosePlan?.insulinDoseUnits).toBe(5);
    expect(res.insulinGlucosePlan?.weightBasedUnits).toBeCloseTo(4.4, 1);
    expect(res.insulinGlucosePlan?.glucoseBand).toBe('mid_7_to_13_9');
    expect(res.alerts.some((a) => a.id === 'drug_caution_digoxin')).toBe(true);
  });

  it('flags oliguria/anuria as Furosemide-nonviable and builds clean clinical summary', () => {
    expect(convertGlucoseToMmol(126, 'mg/dL')).toBeCloseTo(7.0, 2);
    const form: HyperkalemiaFormState = {
      ...SAMPLE_HYPERKALEMIA_FORM,
      renalStatus: 'oliguria_anuria',
    };
    const res = calculateHyperkalemia(form);
    expect(res.eliminationPlan?.furosemideViable).toBe(false);
    expect(res.eliminationPlan?.dialysisUrgent).toBe(true);
    const summary = buildHyperkalemiaSummaryText(form, res);
    expect(summary).toContain('5 UI');
    expect(summary).toContain('50 mL/giờ × 5 giờ');
    expect(summary).toContain('LỌC MÁU CẤP CỨU');
  });
});
