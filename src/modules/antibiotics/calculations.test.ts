import { describe, expect, it } from 'vitest';
import {
  buildAntibioticsSummaryText,
  calculateAntibiotics,
  calculateCockcroftGaultCrCl,
  calculateCurb65,
  calculateInfusionSafety,
  calculateMascc,
  calculateWeightInfo,
} from './calculations';
import {
  DIAGNOSES_15,
  INITIAL_ANTIBIOTICS_FORM,
  SAMPLE_ANTIBIOTICS_FORM,
} from './data/diagnoses15';
import { ANTIBIOTIC_DRUGS_24, DRUG_BY_ID } from './data/drugs24';

describe('Clinical Antibiotics & Infections Engine (QĐ 708/QĐ-BYT)', () => {
  it('locks exact scope of 15 infectious diseases and 24 IV antibiotics', () => {
    expect(DIAGNOSES_15.length).toBe(15);
    expect(ANTIBIOTIC_DRUGS_24.length).toBe(24);
  });

  it('enforces strict input-gated locking on initial empty form', () => {
    const res = calculateAntibiotics(INITIAL_ANTIBIOTICS_FORM);
    expect(res.isReady).toBe(false);
    expect(res.missingFields.length).toBe(6);
    expect(res.crCl).toBeNull();
  });

  it('computes IBW, AdjBW, dosing weight rules and Cockcroft-Gault CrCl accurately', () => {
    // Underweight male (ABW < IBW -> ABW): 52 kg, 170 cm -> IBW = 50 + 0.9*(170-152.4) = 65.8 kg
    const under = calculateWeightInfo(52, 170, 'male');
    expect(under.ibwKg).toBeCloseTo(65.8, 1);
    expect(under.dosingWeightType).toBe('ABW');
    expect(under.dosingWeightKg).toBe(52);

    // Normal male (IBW <= ABW <= 1.25*IBW -> IBW): 65 kg, 168 cm -> IBW = 64.0 kg
    const normal = calculateWeightInfo(65, 168, 'male');
    expect(normal.ibwKg).toBeCloseTo(64.0, 1);
    expect(normal.dosingWeightType).toBe('IBW');
    expect(normal.dosingWeightKg).toBeCloseTo(64.0, 1);

    // Obese female (ABW > 1.25*IBW -> AdjBW): 95 kg, 160 cm -> IBW = 45.5 + 0.9*7.6 = 52.3 kg; AdjBW = 52.3 + 0.4*(95-52.3) = 69.4 kg
    const obese = calculateWeightInfo(95, 160, 'female');
    expect(obese.ibwKg).toBeCloseTo(52.3, 1);
    expect(obese.adjBwKg).toBeCloseTo(69.4, 1);
    expect(obese.dosingWeightType).toBe('AdjBW');
    expect(obese.isObeseForDosing).toBe(true);

    // CrCl male 62y, DW 64 kg, SCr 1.5 mg/dL -> ((140-62)*64)/(72*1.5) = 46.2 mL/min
    expect(calculateCockcroftGaultCrCl(62, 'male', 64, 1.5)).toBeCloseTo(46.2, 1);
    // Female factor 0.85
    expect(calculateCockcroftGaultCrCl(62, 'female', 64, 1.5)).toBeCloseTo(39.3, 1);
  });

  it('evaluates sample Febrile Neutropenia case (Cefepime + Vancomycin + Cisplatin at CrCl 46)', () => {
    const res = calculateAntibiotics(SAMPLE_ANTIBIOTICS_FORM);
    expect(res.isReady).toBe(true);
    expect(res.crCl).toBeCloseTo(46.2, 1);
    expect(res.adjustedDrugs.length).toBe(2);
    // Cefepime CrCl 30-60 band + neurotoxicity warning (< 50)
    const cef = res.adjustedDrugs.find((d) => d.drug.id === 'cefepime');
    expect(cef?.adjustedRenalDose).toContain('12–24 giờ');
    expect(res.alerts.some((a) => a.id === 'warn_neurotox_renal')).toBe(true);
    // Vancomycin ABW calculation + Cisplatin nephro/ototoxicity warning
    const vanc = res.adjustedDrugs.find((d) => d.drug.id === 'vancomycin');
    expect(vanc?.weightBasedCalcNote).toContain('ABW (65 kg)');
    expect(res.alerts.some((a) => a.id === 'warn_nephro_ototox')).toBe(true);
  });

  it('triggers all mandatory RED hard blocks (Valproate+Carbapenem, MTX+Co-tri, Beta-lactam allergy, CrCl<15, Ceftriaxone Ca2+)', () => {
    const res = calculateAntibiotics({
      ...SAMPLE_ANTIBIOTICS_FORM,
      scrInput: '700', // ~7.92 mg/dL -> CrCl < 10
      scrUnit: 'umol/L',
      selectedDrugIds: [
        'meropenem',
        'imipenem_cilastatin',
        'cotrimoxazole',
        'ceftriaxone',
      ],
      betaLactamAllergy: 'severe_anaphylaxis_sjs',
      onValproate: true,
      onMethotrexate: true,
    });

    expect(res.isReady).toBe(true);
    expect(res.crCl!).toBeLessThan(15);
    const ids = res.alerts.map((a) => a.id);
    expect(ids).toEqual(
      expect.arrayContaining([
        'red_betalactam_allergy',
        'red_carbapenem_valproate',
        'red_cotri_mtx',
        'red_cotri_crcl15',
        'red_ceftriaxone_calcium',
        'red_imipenem_crcl15',
      ])
    );
    expect(res.adjustedDrugs.every((d) => d.isBlocked)).toBe(true);
  });

  it('triggers pairwise & oncology YELLOW alerts (Pip-tazo+Vanco AKI, QTc, BL+AG, Fosfomycin Na+, Warfarin/Cholestasis INR)', () => {
    const res = calculateAntibiotics({
      ...SAMPLE_ANTIBIOTICS_FORM,
      scrInput: '80',
      scrUnit: 'umol/L',
      liverStatus: 'severe_cholestasis',
      onWarfarin: true,
      onQtDrugOndansetron: true,
      selectedDrugIds: [
        'piperacillin_tazobactam',
        'vancomycin',
        'amikacin',
        'levofloxacin',
        'fosfomycin',
        'cefoperazone',
      ],
    });
    const ids = res.alerts.map((a) => a.id);
    expect(ids).toEqual(
      expect.arrayContaining([
        'warn_vanco_piptazo',
        'warn_bl_ag_separate',
        'warn_qtc_torsades',
        'warn_fosfomycin_na_k',
        'warn_inr_bleed',
      ])
    );
    const fosfo = res.adjustedDrugs.find((d) => d.drug.id === 'fosfomycin');
    expect(fosfo?.fosfomycinSodiumMeqNote).toContain('172,8 mEq');
    const cefop = res.adjustedDrugs.find((d) => d.drug.id === 'cefoperazone');
    expect(cefop?.hepaticNote).toContain('2–4 g/ngày');
  });

  it('applies drug-specific renal cutoffs and hepatic dose reductions (Metronidazole Child-Pugh C)', () => {
    const res = calculateAntibiotics({
      ...SAMPLE_ANTIBIOTICS_FORM,
      scrInput: '240', // 2.71 mg/dL -> CrCl ~25.5 mL/min
      scrUnit: 'umol/L',
      liverStatus: 'child_c',
      selectedDrugIds: ['piperacillin_tazobactam', 'meropenem', 'metronidazole'],
    });
    expect(res.crCl).toBeGreaterThanOrEqual(20);
    expect(res.crCl).toBeLessThanOrEqual(30);
    expect(
      res.adjustedDrugs.find((d) => d.drug.id === 'piperacillin_tazobactam')
        ?.adjustedRenalDose
    ).toContain('2,25 g / 6 giờ');
    expect(
      res.adjustedDrugs.find((d) => d.drug.id === 'meropenem')?.adjustedRenalDose
    ).toContain('500 mg / 12 giờ');
    expect(
      res.adjustedDrugs.find((d) => d.drug.id === 'metronidazole')?.hepaticNote
    ).toContain('GIẢM 50%');
  });

  it('computes CURB-65 and MASCC Risk Index accurately', () => {
    const curbLow = calculateCurb65({
      confusion: false,
      ureaGt7: false,
      rrGe30: false,
      lowBp: false,
      ageGe65: true,
    });
    expect(curbLow.score).toBe(1);
    expect(curbLow.disposition).toBe('outpatient');

    const curbIcu = calculateCurb65({
      confusion: true,
      ureaGt7: true,
      rrGe30: true,
      lowBp: false,
      ageGe65: false,
    });
    expect(curbIcu.score).toBe(3);
    expect(curbIcu.disposition).toBe('icu');

    const masccHighRisk = calculateMascc({
      symptomBurden: 'moderate', // +3
      noHypotension: false, // 0
      noCopd: true, // +4
      solidOrNoFungalHeme: true, // +4
      noDehydration: false, // 0
      outpatientOnset: false, // 0
      ageLt60: true, // +2 -> 13 < 21
    });
    expect(masccHighRisk.score).toBe(13);
    expect(masccHighRisk.riskTier).toBe('high');

    const masccLowRisk = calculateMascc({
      symptomBurden: 'none_mild', // +5
      noHypotension: true, // +5
      noCopd: true, // +4
      solidOrNoFungalHeme: true, // +4
      noDehydration: true, // +3
      outpatientOnset: true, // +3
      ageLt60: false, // 0 -> 24 >= 21
    });
    expect(masccLowRisk.score).toBe(24);
    expect(masccLowRisk.riskTier).toBe('low');
  });

  it('validates infusion rate, concentration, Red-man, IV bolus prohibition and Ceftriaxone-Ca2+ rules', () => {
    // Vancomycin 1000 mg in 100 mL (10 mg/mL > 5!) over 60 min (16.7 mg/min > 10!)
    const vancUnsafe = calculateInfusionSafety(
      DRUG_BY_ID['vancomycin'],
      1000,
      100,
      60,
      'iv_infusion',
      'nacl09'
    );
    expect(vancUnsafe.rateMlPerHr).toBe(100);
    expect(vancUnsafe.concentrationMgPerMl).toBe(10);
    expect(vancUnsafe.redFlags.length).toBe(2);

    // Vancomycin 1000 mg in 250 mL (4 mg/mL) over 120 min (8.33 mg/min) -> safe!
    const vancSafe = calculateInfusionSafety(
      DRUG_BY_ID['vancomycin'],
      1000,
      250,
      120,
      'iv_infusion',
      'nacl09'
    );
    expect(vancSafe.rateMlPerHr).toBe(125);
    expect(vancSafe.redFlags.length).toBe(0);

    // Ceftriaxone + Ringer Lactat -> RED flag
    const ceftCa = calculateInfusionSafety(
      DRUG_BY_ID['ceftriaxone'],
      2000,
      100,
      30,
      'iv_infusion',
      'rl_hartmann'
    );
    expect(ceftCa.redFlags.some((f) => f.includes('Ca²⁺'))).toBe(true);

    // Amikacin IV bolus -> RED flag
    const amikBolus = calculateInfusionSafety(
      DRUG_BY_ID['amikacin'],
      1000,
      100,
      5,
      'iv_bolus',
      'nacl09'
    );
    expect(amikBolus.redFlags.length).toBeGreaterThan(0);

    // Fosfomycin 4000 mg -> 57.6 mEq Na+
    const fosfoInf = calculateInfusionSafety(
      DRUG_BY_ID['fosfomycin'],
      4000,
      250,
      60,
      'iv_infusion',
      'nacl09'
    );
    expect(fosfoInf.fosfomycinSodiumMeq).toBeCloseTo(57.6, 1);
  });

  it('builds copy-ready Vietnamese antimicrobial summary text cleanly', () => {
    const res = calculateAntibiotics(SAMPLE_ANTIBIOTICS_FORM);
    const summary = buildAntibioticsSummaryText(SAMPLE_ANTIBIOTICS_FORM, res);
    expect(summary).toContain('CrCl (Cockcroft-Gault)');
    expect(summary).toContain('Cefepime HCl');
    expect(summary).toContain('Vancomycin');
    expect(summary).toContain('46,2');
  });
});
