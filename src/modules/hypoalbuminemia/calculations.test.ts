import { describe, expect, it } from 'vitest';
import {
  buildHypoalbuminemiaSummaryText,
  calculateHypoalbuminemia,
  calculateReferenceAlbuminDeficitG,
} from './calculations';
import {
  INITIAL_HYPOALBUMINEMIA_FORM,
  SAMPLE_HYPOALBUMINEMIA_FORM,
} from './constants';
import type { HypoalbuminemiaFormState } from './types';

describe('Hypoalbuminemia Clinical Calculation Engine (ICTMG 2024)', () => {
  it('enforces strict input-gated locking on initial empty form', () => {
    const res = calculateHypoalbuminemia(INITIAL_HYPOALBUMINEMIA_FORM);
    expect(res.isReady).toBe(false);
    expect(res.missingFields.length).toBe(3);
    expect(res.verdict).toBeNull();
  });

  it('computes Cirrhosis SBP doses (1.5 g/kg Day 1, 1.0 g/kg Day 3, max 100 g) and reference deficit', () => {
    const res = calculateHypoalbuminemia(SAMPLE_HYPOALBUMINEMIA_FORM);
    expect(res.isReady).toBe(true);
    expect(res.albuminGL).toBe(22);
    expect(res.severity).toBe('severe');
    expect(res.verdict).toBe('indicated');
    // 60 kg -> Day 1 = 90 g, Day 3 = 60 g
    expect(res.primaryDoseMinG).toBe(90);
    expect(res.secondaryScheduleText).toContain('60 g');
    // Reference Formula 2: (25 - 22) * 60 * 0.8 / 10 = 14.4 g
    expect(res.referenceDeficitG).toBeCloseTo(14.4, 2);
    expect(res.maxDailyDoseG).toBe(120);
    // Alerts include TACO warning (20-25%), Sterile Water prohibition, Drug toxicity (<30), and Max dose
    expect(res.alerts.map((a) => a.id)).toEqual(
      expect.arrayContaining([
        'taco_pulmonary_edema',
        'no_sterile_water_dilution',
        'protein_bound_drug_toxicity',
        'max_dose_and_anaphylaxis',
      ])
    );

    // Cap at 100 g for heavier patient (80 kg -> 1.5 * 80 = 120 -> capped at 100 g)
    const heavyRes = calculateHypoalbuminemia({
      ...SAMPLE_HYPOALBUMINEMIA_FORM,
      weightKg: '80',
    });
    expect(heavyRes.primaryDoseMinG).toBe(100);
  });

  it('computes Large-Volume Paracentesis (> 5 L -> 6-8 g/L) and blocks <= 5 L routine use', () => {
    const lvpRes = calculateHypoalbuminemia({
      ...SAMPLE_HYPOALBUMINEMIA_FORM,
      clinicalContext: 'cirrhosis_paracentesis',
      ascitesVolumeL: '6',
    });
    expect(lvpRes.isReady).toBe(true);
    expect(lvpRes.verdict).toBe('indicated');
    expect(lvpRes.primaryDoseMinG).toBe(36);
    expect(lvpRes.primaryDoseMaxG).toBe(48);

    const smallRes = calculateHypoalbuminemia({
      ...SAMPLE_HYPOALBUMINEMIA_FORM,
      clinicalContext: 'cirrhosis_paracentesis',
      ascitesVolumeL: '4',
    });
    expect(smallRes.verdict).toBe('not_recommended');
    expect(smallRes.alerts.some((a) => a.id === 'stewardship_not_indicated')).toBe(
      true
    );
  });

  it('computes HRS-AKI dosing (1.0 g/kg/day max 100 g + 20-40 g maintenance)', () => {
    const res = calculateHypoalbuminemia({
      ...SAMPLE_HYPOALBUMINEMIA_FORM,
      clinicalContext: 'cirrhosis_hrs',
      weightKg: '110',
    });
    expect(res.verdict).toBe('indicated');
    expect(res.primaryDoseMinG).toBe(100); // capped at 100 g/day
    expect(res.secondaryScheduleText).toContain('20 – 40 g/ngày');
  });

  it('blocks isolated hypoalbuminemia / cancer cachexia with ICTMG 2024 stewardship ALERT 1 & nutrition targets', () => {
    const form: HypoalbuminemiaFormState = {
      ...INITIAL_HYPOALBUMINEMIA_FORM,
      albuminInput: '2,4',
      albuminUnit: 'g/dL', // 24 g/L
      weightKg: '50',
      clinicalContext: 'isolated_malnutrition_cancer',
      isOncologyPatient: true,
    };
    const res = calculateHypoalbuminemia(form);
    expect(res.isReady).toBe(true);
    expect(res.albuminGL).toBe(24);
    expect(res.verdict).toBe('not_recommended');
    expect(res.nutritionProteinMinG).toBe(60); // 1.2 * 50
    expect(res.nutritionProteinMaxG).toBe(75); // 1.5 * 50
    expect(res.nutritionKcalMin).toBe(1250); // 25 * 50
    expect(res.nutritionKcalMax).toBe(1500); // 30 * 50
    expect(res.alerts.some((a) => a.id === 'stewardship_not_indicated')).toBe(true);
    expect(res.alerts.some((a) => a.id === 'protein_bound_drug_toxicity')).toBe(
      true
    );
  });

  it('handles Septic Shock (5% preferred) and Nephrotic Syndrome (< 20 g/L threshold)', () => {
    const sepsisRes = calculateHypoalbuminemia({
      ...SAMPLE_HYPOALBUMINEMIA_FORM,
      clinicalContext: 'septic_shock',
    });
    expect(sepsisRes.verdict).toBe('consider');
    expect(sepsisRes.preferredPreparation).toContain('Albumin 5%');

    const nephOk = calculateHypoalbuminemia({
      ...SAMPLE_HYPOALBUMINEMIA_FORM,
      albuminInput: '18',
      clinicalContext: 'nephrotic_refractory',
    });
    expect(nephOk.verdict).toBe('consider');

    const nephTooHigh = calculateHypoalbuminemia({
      ...SAMPLE_HYPOALBUMINEMIA_FORM,
      albuminInput: '24',
      clinicalContext: 'nephrotic_refractory',
    });
    expect(nephTooHigh.verdict).toBe('not_recommended');
  });

  it('escalates TACO alert to critical and forces <= 1 mL/min when Heart Failure / Overload is toggled', () => {
    const res = calculateHypoalbuminemia({
      ...SAMPLE_HYPOALBUMINEMIA_FORM,
      heartFailureOrOverload: true,
    });
    const taco = res.alerts.find((a) => a.id === 'taco_pulmonary_edema');
    expect(taco?.severity).toBe('critical');
    expect(res.safeInfusionRateText).toContain('≤ 1 mL/phút');
  });

  it('returns 0 reference deficit when Albumin >= 25 g/L', () => {
    expect(calculateReferenceAlbuminDeficitG(26, 60)).toBe(0);
    expect(calculateReferenceAlbuminDeficitG(15, 50)).toBe(40);
  });

  it('indicates IV Albumin for isolated Oncology hypoalbuminemia < 25 g/L using Formula 2 with full treatment plan', () => {
    // 18 g/L, 60 kg -> ((25 - 18) * 60 * 0.8) / 10 = 33.6 g
    const res = calculateHypoalbuminemia({
      ...INITIAL_HYPOALBUMINEMIA_FORM,
      albuminInput: '18',
      albuminUnit: 'g/L',
      weightKg: '60',
      clinicalContext: 'oncology_isolated_severe',
      isOncologyPatient: true,
    });
    expect(res.isReady).toBe(true);
    expect(res.verdict).toBe('indicated');
    expect(res.primaryDoseMinG).toBeCloseTo(33.6, 2);
    expect(res.primaryDoseMaxG).toBeCloseTo(33.6, 2);
    expect(res.preferredPreparation).toBe('Albumin 20% hoặc 25%');
    expect(res.bottleBreakdown?.vials20Pct100mL).toBe('~1,7 chai');
    expect(res.bottleBreakdown?.vials20Pct50mL).toBe('~3,4 chai');
    expect(res.treatmentPlanSteps.length).toBe(4);
    expect(res.secondaryScheduleText).toContain('33,6 g');
    expect(res.alerts.map((a) => a.id)).toEqual(
      expect.arrayContaining([
        'taco_pulmonary_edema',
        'no_sterile_water_dilution',
        'protein_bound_drug_toxicity',
        'max_dose_and_anaphylaxis',
      ])
    );

    const summary = buildHypoalbuminemiaSummaryText(
      {
        ...INITIAL_HYPOALBUMINEMIA_FORM,
        albuminInput: '18',
        albuminUnit: 'g/L',
        weightKg: '60',
        clinicalContext: 'oncology_isolated_severe',
        isOncologyPatient: true,
      },
      res
    );
    expect(summary).toContain('33,6 g');
    expect(summary).toContain('Kế hoạch điều trị đầy đủ');
    expect(summary).toContain('Lưu ý Ung thư');
  });

  it('blocks oncology_isolated_severe when Albumin >= 25 g/L and enforces slow TACO split when overload toggled', () => {
    const tooHigh = calculateHypoalbuminemia({
      ...INITIAL_HYPOALBUMINEMIA_FORM,
      albuminInput: '25',
      albuminUnit: 'g/L',
      weightKg: '60',
      clinicalContext: 'oncology_isolated_severe',
      isOncologyPatient: true,
    });
    expect(tooHigh.verdict).toBe('not_recommended');
    expect(tooHigh.bottleBreakdown).toBeNull();
    expect(tooHigh.treatmentPlanSteps.length).toBe(0);
    expect(
      tooHigh.alerts.some((a) => a.id === 'stewardship_not_indicated')
    ).toBe(true);

    // 15 g/L, 60 kg -> 48 g + Heart Failure -> TACO critical + <= 1 mL/min + cautious 10-20 g/day split
    const overloadRes = calculateHypoalbuminemia({
      ...INITIAL_HYPOALBUMINEMIA_FORM,
      albuminInput: '1,5',
      albuminUnit: 'g/dL', // 15 g/L
      weightKg: '60',
      clinicalContext: 'oncology_isolated_severe',
      heartFailureOrOverload: true,
      isOncologyPatient: true,
    });
    expect(overloadRes.verdict).toBe('indicated');
    expect(overloadRes.primaryDoseMinG).toBeCloseTo(48, 2);
    expect(overloadRes.safeInfusionRateText).toContain('≤ 1 mL/phút');
    expect(overloadRes.secondaryScheduleText).toContain('10–20 g/ngày');
    expect(
      overloadRes.alerts.find((a) => a.id === 'taco_pulmonary_edema')?.severity
    ).toBe('critical');
  });

  it('builds copy-ready Vietnamese clinical summary text cleanly', () => {
    const res = calculateHypoalbuminemia(SAMPLE_HYPOALBUMINEMIA_FORM);
    const text = buildHypoalbuminemiaSummaryText(SAMPLE_HYPOALBUMINEMIA_FORM, res);
    expect(text).toContain('90 g');
    expect(text).toContain('60 g');
    expect(text).toContain('CẤM pha loãng Albumin bằng nước cất');
  });
});
