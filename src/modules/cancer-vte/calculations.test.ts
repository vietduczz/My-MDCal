import { describe, expect, it } from 'vitest';
import {
  buildCancerVteSummaryText,
  calculate4TScore,
  calculateBmi,
  calculateCancerVte,
  calculateImproveBleeding,
  calculateKhorana,
  calculatePadua,
  calculateProtamineForEnoxaparin,
  calculateProtamineForUfh,
  calculateSpesiRisk,
  calculateWarfarinPcc,
  roundEnoxaparinSyringeMg,
} from './calculations';
import { INITIAL_CANCER_VTE_FORM, SAMPLE_CANCER_VTE_FORM } from './constants';
import type { CancerVteFormState } from './types';

describe('Cancer-Associated VTE (CAT) Clinical Engine (NCCN 1.2026)', () => {
  it('enforces strict input-gated locking on initial empty form', () => {
    const res = calculateCancerVte(INITIAL_CANCER_VTE_FORM);
    expect(res.isReady).toBe(false);
    expect(res.missingFields.length).toBe(6);
    expect(res.primaryRecommendation).toBeNull();
  });

  it('prefers DOAC (Apixaban Cat 1 / Rivaroxaban Cat 2A) for eligible solid tumor CAT', () => {
    const form: CancerVteFormState = {
      ...SAMPLE_CANCER_VTE_FORM,
      cancerSite: 'lung',
      weightKg: '60',
      heightCm: '165',
      crClMlMin: '75',
      plateletsGL: '220',
      liverFunction: 'normal',
    };
    const res = calculateCancerVte(form);
    expect(res.isReady).toBe(true);
    expect(res.bmi).toBeCloseTo(22.0, 1);
    expect(res.isDoacBlocked).toBe(false);
    expect(res.primaryRecommendation).toContain('Apixaban');
    expect(res.durationText).toContain('API-CAT');
    expect(res.alerts.some((a) => a.id === 'ddimer_trap')).toBe(true);
  });

  it('blocks DOAC for unresected gastric/esophageal cancer (ALERT 1) and calculates Enoxaparin 1 mg/kg q12h', () => {
    const res = calculateCancerVte(SAMPLE_CANCER_VTE_FORM);
    expect(res.isReady).toBe(true);
    expect(res.isDoacBlocked).toBe(true);
    expect(res.enoxaparinDoseMg).toBe(60);
    expect(res.enoxaparinRoundedMg).toBe(60);
    expect(res.enoxaparinIntervalLabel).toBe('mỗi 12 giờ');
    expect(res.alerts.some((a) => a.id === 'doac_locked_gi_renal_liver')).toBe(
      true
    );
  });

  it('adjusts therapeutic Enoxaparin to 0.8 mg/kg q12h when BMI >= 40', () => {
    // 120 kg, 165 cm -> BMI 44.1 -> 0.8 * 120 = 96 mg -> rounds to 100 mg syringe
    const res = calculateCancerVte({
      ...SAMPLE_CANCER_VTE_FORM,
      weightKg: '120',
      heightCm: '165',
    });
    expect(res.bmi).toBeGreaterThanOrEqual(40);
    expect(res.enoxaparinDoseMg).toBeCloseTo(96, 1);
    expect(res.enoxaparinRoundedMg).toBe(100);
    expect(roundEnoxaparinSyringeMg(96)).toBe(100);
    expect(calculateBmi(120, 165)).toBeCloseTo(44.1, 1);
  });

  it('locks DOAC and prefers UFH IV (80 IU/kg max 10,000; 18 IU/kg/h) when CrCl < 30 mL/min', () => {
    const res = calculateCancerVte({
      ...SAMPLE_CANCER_VTE_FORM,
      cancerSite: 'lung',
      weightKg: '65',
      crClMlMin: '22',
    });
    expect(res.isDoacBlocked).toBe(true);
    expect(res.ufhBolusIu).toBe(5200);
    expect(res.ufhInfusionIuPerHr).toBe(1170);
    expect(res.enoxaparinIntervalLabel).toBe('mỗi 24 giờ');

    // Heavy patient UFH bolus cap at 10,000 IU (140 * 80 = 11,200 -> 10,000)
    const heavyRes = calculateCancerVte({
      ...SAMPLE_CANCER_VTE_FORM,
      cancerSite: 'lung',
      weightKg: '140',
      heightCm: '175',
      crClMlMin: '12',
    });
    expect(heavyRes.ufhBolusIu).toBe(10000);
    expect(heavyRes.primaryRegimenDetails.join(' ')).toContain('TRÁNH dùng Enoxaparin');
  });

  it('enforces chemotherapy thrombocytopenia 50 / 25 G/L rule (ALERT 3)', () => {
    // PLT 35 + Low risk -> 0.5 mg/kg q12h (30 mg for 60 kg)
    const lowRisk = calculateCancerVte({
      ...SAMPLE_CANCER_VTE_FORM,
      cancerSite: 'lung',
      plateletsGL: '35',
      recurrenceRisk: 'low',
    });
    expect(lowRisk.isDoacBlocked).toBe(true);
    expect(lowRisk.enoxaparinDoseMg).toBe(30);
    expect(lowRisk.enoxaparinRoundedMg).toBe(30);
    expect(lowRisk.alerts.some((a) => a.id === 'thrombocytopenia_50_25')).toBe(true);

    // PLT 35 + High risk -> Full dose (60 mg) + Platelet transfusion >= 50 G/L
    const highRisk = calculateCancerVte({
      ...SAMPLE_CANCER_VTE_FORM,
      cancerSite: 'lung',
      plateletsGL: '35',
      recurrenceRisk: 'high',
    });
    expect(highRisk.enoxaparinDoseMg).toBe(60);
    expect(highRisk.primaryRecommendation).toContain('Truyền tiểu cầu');

    // PLT 18 (< 25) -> Hold all anticoagulation
    const holdRes = calculateCancerVte({
      ...SAMPLE_CANCER_VTE_FORM,
      cancerSite: 'lung',
      plateletsGL: '18',
    });
    expect(holdRes.verdictTone).toBe('red');
    expect(holdRes.primaryRecommendation).toContain('TẠM NGỪNG');
  });

  it('activates High-Risk PE emergency UFH + rt-PA, Absolute Contraindication IPC/IVC, and HIT Heparin lock', () => {
    const peRes = calculateCancerVte({
      ...SAMPLE_CANCER_VTE_FORM,
      hemodynamicInstability: true,
    });
    expect(peRes.verdictTone).toBe('red');
    expect(peRes.ufhBolusIu).toBe(4800);
    expect(peRes.ufhInfusionIuPerHr).toBe(1080);
    expect(peRes.rtPaWeightDoseMg).toBeCloseTo(36, 1);

    const contraRes = calculateCancerVte({
      ...SAMPLE_CANCER_VTE_FORM,
      absoluteContraindication: true,
    });
    expect(contraRes.primaryRecommendation).toContain('Lưới lọc IVC');

    const hitRes = calculateCancerVte({
      ...SAMPLE_CANCER_VTE_FORM,
      cancerSite: 'lung',
      suspectedHit: true,
    });
    expect(hitRes.isHeparinBlocked).toBe(true);
    expect(hitRes.primaryRecommendation).toContain('KHÔNG Heparin');
    expect(hitRes.alerts.find((a) => a.id === 'hit_and_ivc_filter')?.severity).toBe(
      'critical'
    );
  });

  it('computes Mode B Prophylaxis dosing across weight/BMI/CrCl/surgery/Khorana thresholds', () => {
    // Low weight 45 kg inpatient -> Enoxaparin 30 mg/day
    const lowWt = calculateCancerVte({
      ...SAMPLE_CANCER_VTE_FORM,
      mode: 'prophylaxis',
      prophylaxisSubtype: 'inpatient_medical',
      weightKg: '45',
      heightCm: '155',
    });
    expect(lowWt.enoxaparinDoseMg).toBe(30);

    // BMI >= 40 inpatient -> Enoxaparin 40 mg q12h
    const obese = calculateCancerVte({
      ...SAMPLE_CANCER_VTE_FORM,
      mode: 'prophylaxis',
      prophylaxisSubtype: 'inpatient_medical',
      weightKg: '120',
      heightCm: '165',
    });
    expect(obese.enoxaparinDoseMg).toBe(40);
    expect(obese.enoxaparinIntervalLabel).toBe('mỗi 12 giờ');

    // CrCl < 15 -> UFH 5000 IU q8-12h
    const esrd = calculateCancerVte({
      ...SAMPLE_CANCER_VTE_FORM,
      mode: 'prophylaxis',
      prophylaxisSubtype: 'inpatient_medical',
      crClMlMin: '10',
    });
    expect(esrd.primaryRecommendation).toContain('UFH 5.000 IU');

    // Abdominal-pelvic cancer surgery -> 4 weeks (28 days)
    const surg = calculateCancerVte({
      ...SAMPLE_CANCER_VTE_FORM,
      mode: 'prophylaxis',
      prophylaxisSubtype: 'major_surgery',
      abdominalPelvicSurgery: true,
    });
    expect(surg.durationText).toContain('4 TUẦN (28 ngày)');

    // Outpatient chemo Pancreas (+2) + PLT 380 (+1) = Khorana 3 -> Prophylaxis indicated
    const outp = calculateCancerVte({
      ...SAMPLE_CANCER_VTE_FORM,
      mode: 'prophylaxis',
      prophylaxisSubtype: 'outpatient_chemo',
      cancerSite: 'pancreas',
      plateletsGL: '380',
    });
    expect(outp.khoranaQuickScore).toBe(3);
    expect(outp.primaryRecommendation).toContain('Apixaban');
  });

  it('computes all 5 interactive scores accurately (Khorana, Padua, IMPROVE, sPESI, 4T)', () => {
    expect(
      calculateKhorana({
        siteRisk: 'very_high',
        plateletsGe350: true,
        wbcGt11: false,
        hbLt10OrEsa: false,
        bmiGe35: false,
      }).score
    ).toBe(3);

    expect(
      calculatePadua({
        activeCancer: true,
        previousVte: false,
        reducedMobility3Days: true,
        thrombophilia: false,
        recentTraumaSurgery1Mo: false,
        ageGt70: false,
        heartOrRespFailure: false,
        acuteMiOrStroke: false,
        acuteInfectionOrRheum: false,
        bmiGe30: false,
        ongoingHormone: false,
      }).highRisk
    ).toBe(true);

    const imp = calculateImproveBleeding({
      activeGdu: true, // +4.5
      bleedWithin3Mo: false,
      plateletsLt50: false,
      ageGe85: false,
      hepaticFailureInrGt15: false,
      crClLt30: true, // +2.5
      icuAdmission: false,
      cvad: false,
      rheumaticDisease: false,
      activeCancer: true, // +2
      age40To84: false,
      maleSex: false,
      crCl30To59: false,
    });
    expect(imp.score).toBe(9);
    expect(imp.highBleedRisk).toBe(true);

    const spesi = calculateSpesiRisk({
      ageGt80: false,
      cancer: true,
      cardiopulmonaryDisease: false,
      heartRateGe110: true,
      sbpLt100: false,
      spo2Lt90: false,
      hemodynamicInstability: false,
      rvDysfunction: true,
      elevatedTroponinOrBnp: true,
    });
    expect(spesi.score).toBe(2);
    expect(spesi.tier).toBe('intermediate_high');

    const hit4t = calculate4TScore({
      thrombocytopenia: 2,
      timing: 2,
      thrombosis: 1,
      otherCauses: 0,
    });
    expect(hit4t.score).toBe(5);
    expect(hit4t.probability).toBe('intermediate');
  });

  it('computes reversal doses with mandatory safety caps and generates Vietnamese copy summary', () => {
    expect(calculateProtamineForUfh(4000)).toEqual({
      protamineMg: 40,
      cappedAt50: false,
    });
    expect(calculateProtamineForUfh(8000)).toEqual({
      protamineMg: 50,
      cappedAt50: true,
    });
    expect(calculateProtamineForEnoxaparin(80, 'under8')).toEqual({
      protamineMg: 50,
      cappedAt50: true,
      needed: true,
    });
    expect(calculateProtamineForEnoxaparin(60, '8to12')).toEqual({
      protamineMg: 30,
      cappedAt50: false,
      needed: true,
    });
    expect(calculateProtamineForEnoxaparin(60, 'over12').needed).toBe(false);

    expect(calculateWarfarinPcc(60, '4to6').pccIu).toBe(2100);
    expect(calculateWarfarinPcc(120, 'over6').pccIu).toBe(5000);

    const res = calculateCancerVte(SAMPLE_CANCER_VTE_FORM);
    const summary = buildCancerVteSummaryText(SAMPLE_CANCER_VTE_FORM, res);
    expect(summary).toContain('Enoxaparin');
    expect(summary).toContain('60 mg');
    expect(summary).toContain('D-dimer');
  });
});
