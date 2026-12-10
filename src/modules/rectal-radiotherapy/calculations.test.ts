import { describe, expect, it } from 'vitest';
import {
  calculateBedEqd2,
  calculateBsaMosteller,
  calculateCrClCockcroftGault,
  calculateRectalRadiotherapy,
  calculateSurgeryWindow,
  roundCapecitabine500And150,
  roundCapecitabine500Only,
} from './calculations';
import {
  BENCHMARK_BED_EQD2_ROWS,
  INITIAL_RECTAL_RT_FORM,
  SAMPLE_RECTAL_RT_FORM,
} from './constants';

describe('Rectal Cancer Radiotherapy calculations', () => {
  it('matches all 5 benchmark BED / EQD2 rows in Section 2.4 to 0.1 Gy', () => {
    const round1 = (v: number) => Math.round((v + Number.EPSILON) * 10) / 10;

    for (const row of BENCHMARK_BED_EQD2_ROWS) {
      const r10 = calculateBedEqd2(row.fractions, row.dosePerFx, 10);
      const r5 = calculateBedEqd2(row.fractions, row.dosePerFx, 5);
      const r3 = calculateBedEqd2(row.fractions, row.dosePerFx, 3);

      expect(round1(r10.totalDoseGy)).toBe(row.totalGy);
      expect(round1(r10.bedGy)).toBe(row.bed10);
      expect(round1(r10.eqd2Gy)).toBe(row.eqd2_10);

      expect(round1(r5.bedGy)).toBe(row.bed5);
      expect(round1(r5.eqd2Gy)).toBe(row.eqd2_5);

      expect(round1(r3.bedGy)).toBe(row.bed3);
      expect(round1(r3.eqd2Gy)).toBe(row.eqd2_3);
    }
  });

  it('calculates Mosteller BSA accurately', () => {
    const bsa = calculateBsaMosteller(168, 64);
    expect(bsa).not.toBeNull();
    expect(bsa!).toBeCloseTo(1.7282, 3);
    expect(calculateBsaMosteller(0, 64)).toBeNull();
  });

  it('calculates Cockcroft-Gault CrCl accurately in µmol/L and mg/dL for Male and Female', () => {
    // 64y, 64kg, SCr 132 µmol/L (~1.493 mg/dL), Male => (76 * 64) / (72 * 1.4932) = 45.24 mL/min
    const crclMale = calculateCrClCockcroftGault(64, 64, 132, 'umol_l', 'male');
    expect(crclMale).not.toBeNull();
    expect(crclMale!).toBeCloseTo(45.24, 1);

    // Same in mg/dL for Female (x 0.85)
    const crclFemale = calculateCrClCockcroftGault(
      64,
      64,
      132 / 88.4,
      'mg_dl',
      'female'
    );
    expect(crclFemale!).toBeCloseTo(crclMale! * 0.85, 2);
  });

  it('applies 25% Capecitabine reduction for CrCl 30-50 mL/min and rounds tablets cleanly', () => {
    const res = calculateRectalRadiotherapy(SAMPLE_RECTAL_RT_FORM);
    // SAMPLE: 64y male, 168cm, 64kg, SCr 132 µmol/L => CrCl ~45.2 mL/min (moderate)
    expect(res.renalTier).toBe('moderate');
    expect(res.capecitabine?.status).toBe('reduced_25');
    expect(res.capecitabine?.renalFactor).toBe(0.75);
    expect(res.capecitabine?.baseDosePerM2).toBe(800);
    expect(res.capecitabine?.effectiveDosePerM2).toBe(600);
    // BSA ~1.7282 * 600 = 1036.9 mg/dose
    expect(res.capecitabine?.rawSingleDoseMg).toBeCloseTo(1036.9, 0);
    expect(res.capecitabine?.rounded500Only.totalMg).toBe(1000);
    expect(res.capecitabine?.rounded500Only.tabs500).toBe(2);
    expect(res.flags.some((f) => f.id === 'capecitabine-reduce25')).toBe(true);
  });

  it('hard-blocks Capecitabine when CrCl < 30 mL/min and still provides 5-FU alternative', () => {
    const res = calculateRectalRadiotherapy({
      ...SAMPLE_RECTAL_RT_FORM,
      scrValue: '260', // CrCl ~23 mL/min
      scrUnit: 'umol_l',
    });
    expect(res.renalTier).toBe('severe');
    expect(res.capecitabine?.status).toBe('contraindicated');
    expect(res.capecitabine?.rounded500Only.totalMg).toBe(0);
    expect(res.fiveFu?.daily250Mg).toBeGreaterThan(400);
    expect(res.flags.some((f) => f.id === 'capecitabine-ci' && f.severity === 'danger')).toBe(true);
  });

  it('rounds Capecitabine accurately for both 500 mg only and 500 mg + 150 mg tablets', () => {
    const only500 = roundCapecitabine500Only(1425);
    expect(only500.tabs500).toBe(3);
    expect(only500.totalMg).toBe(1500);

    const mixed = roundCapecitabine500And150(1425);
    // 2*500 + 3*150 = 1450 (diff 25 mg)
    expect(mixed.totalMg).toBe(1450);
    expect(mixed.tabs500).toBe(2);
    expect(mixed.tabs150).toBe(3);
  });

  it('computes +6 to +8 weeks TME surgery window accurately without timezone drift', () => {
    const win = calculateSurgeryWindow('2026-12-25');
    expect(win).not.toBeNull();
    expect(win?.endDateFormatted).toBe('25/12/2026');
    expect(win?.week6DateFormatted).toBe('05/02/2027');
    expect(win?.week8DateFormatted).toBe('19/02/2027');
  });

  it('triggers elderly > 75 SCRT suggestion and female <= 50 fertility alert', () => {
    const elderly = calculateRectalRadiotherapy({
      ...INITIAL_RECTAL_RT_FORM,
      intent: 'neoadjuvant_lcrt',
      ageYears: '79',
    });
    expect(elderly.flags.some((f) => f.id === 'elderly-scrt-suggestion')).toBe(
      true
    );

    const youngFemale = calculateRectalRadiotherapy({
      ...INITIAL_RECTAL_RT_FORM,
      sex: 'female',
      ageYears: '38',
    });
    expect(
      youngFemale.flags.some((f) => f.id === 'female-fertility-alert')
    ).toBe(true);
    expect(
      youngFemale.contourRecommendations.some(
        (c) => c.id === 'oar-adnexa' && c.required
      )
    ).toBe(true);
  });

  it('activates extended nodal volumes and perineal scar based on staging and anatomy', () => {
    const analInvasionRes = calculateRectalRadiotherapy({
      ...INITIAL_RECTAL_RT_FORM,
      tStage: 'T4b',
      t4AnteriorOrganInvasion: true,
      analCanalOrSphincterInvasion: true,
      intent: 'adjuvant_r1_r2',
      postAprPerinealScar: true,
    });

    const byId = Object.fromEntries(
      analInvasionRes.contourRecommendations.map((c) => [c.id, c])
    );
    expect(byId['node-obturator']?.required).toBe(true);
    expect(byId['node-external-iliac']?.required).toBe(true);
    expect(byId['node-inguinal']?.required).toBe(true);
    expect(byId['anal-canal']?.required).toBe(true);
    expect(byId['apr-scar']?.required).toBe(true);
  });

  it('does not require extended nodal volumes for uncomplicated mid-rectal T3N0', () => {
    const simpleRes = calculateRectalRadiotherapy({
      ...INITIAL_RECTAL_RT_FORM,
      tStage: 'T3',
      nStage: 'N0',
      distanceFromAnalVergeCm: '8',
    });
    const byId = Object.fromEntries(
      simpleRes.contourRecommendations.map((c) => [c.id, c])
    );
    expect(simpleRes.tumorLevel).toBe('mid');
    expect(byId['node-obturator']?.required).toBe(false);
    expect(byId['node-external-iliac']?.required).toBe(false);
    expect(byId['node-inguinal']?.required).toBe(false);
    expect(byId['anal-canal']?.required).toBe(false);
  });
});
