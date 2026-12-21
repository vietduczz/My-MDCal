import { describe, expect, it } from 'vitest';
import {
  calculateAmivantamabPlan,
  calculatePreopPulmonaryFunction,
  calculateTnmStage,
  evaluateLdctScreening,
  evaluatePulmonaryNodule,
} from './calculations';

describe('NSCLC Clinical Calculation & Decision Engines', () => {
  describe('TNM AJCC 8th vs AJCC 9th Stage Calculator', () => {
    it('accurately detects T1 N1 M0 downstage from IIB (8th) to IIA (9th)', () => {
      const res = calculateTnmStage('T1c', 'N1', 'M0');
      expect(res.ajcc8Stage).toBe('IIB');
      expect(res.ajcc9Stage).toBe('IIA');
      expect(res.shiftDirection).toBe('downstaged');
    });

    it('accurately detects T1 N2a M0 downstage from IIIA (8th) to IIB (9th)', () => {
      const res = calculateTnmStage('T1b', 'N2a', 'M0');
      expect(res.ajcc8Stage).toBe('IIIA');
      expect(res.ajcc9Stage).toBe('IIB');
      expect(res.shiftDirection).toBe('downstaged');
    });

    it('accurately detects T2a/T2b N2b M0 upstage from IIIA (8th) to IIIB (9th)', () => {
      const res = calculateTnmStage('T2a', 'N2b', 'M0');
      expect(res.ajcc8Stage).toBe('IIIA');
      expect(res.ajcc9Stage).toBe('IIIB');
      expect(res.shiftDirection).toBe('upstaged');
    });

    it('accurately detects T3 N2a M0 downstage from IIIB (8th) to IIIA (9th) while T3 N2b stays IIIB', () => {
      const n2a = calculateTnmStage('T3', 'N2a', 'M0');
      expect(n2a.ajcc8Stage).toBe('IIIB');
      expect(n2a.ajcc9Stage).toBe('IIIA');
      expect(n2a.shiftDirection).toBe('downstaged');

      const n2b = calculateTnmStage('T3', 'N2b', 'M0');
      expect(n2b.ajcc8Stage).toBe('IIIB');
      expect(n2b.ajcc9Stage).toBe('IIIB');
    });

    it('keeps M1a/M1b as IVA and classifies M1c1/M1c2 as IVB with subclassification note', () => {
      expect(calculateTnmStage('T2a', 'N0', 'M1a').ajcc9Stage).toBe('IVA');
      expect(calculateTnmStage('T1a', 'N0', 'M1b').ajcc9Stage).toBe('IVA');

      const m1c1 = calculateTnmStage('T4', 'N2b', 'M1c1');
      expect(m1c1.ajcc8Stage).toBe('IVB');
      expect(m1c1.ajcc9Stage).toBe('IVB');
      expect(m1c1.shiftDirection).toBe('subclassified');
      expect(m1c1.shiftExplanation).toContain('7,0 tháng');
    });
  });

  describe('LDCT Screening Eligibility (NCCN v1.2026 vs USPSTF vs CMS)', () => {
    it('qualifies NCCN Cat 1 even after >15 years quit while disqualifying USPSTF/CMS', () => {
      const res = evaluateLdctScreening({
        ageYears: 68,
        packYears: 30,
        smokingYears: 25,
        quitYears: 18,
        isFitForCurative: true,
        hasSymptomsOrPriorLungCancer: false,
        hasCompetingMortality: false,
      });
      expect(res.nccnEligible).toBe(true);
      expect(res.nccnCategory).toBe('Cat 1');
      expect(res.uspstfEligible).toBe(false);
      expect(res.cmsEligible).toBe(false);
    });

    it('qualifies NCCN Cat 2B via >=20 smoking years even when <20 pack-years', () => {
      const res = evaluateLdctScreening({
        ageYears: 58,
        packYears: 12,
        smokingYears: 24,
        quitYears: 0,
        isFitForCurative: true,
        hasSymptomsOrPriorLungCancer: false,
        hasCompetingMortality: false,
      });
      expect(res.nccnEligible).toBe(true);
      expect(res.nccnCategory).toBe('Cat 2B');
      expect(res.uspstfEligible).toBe(false);
    });

    it('blocks screening if competing mortality or symptoms exist', () => {
      const res = evaluateLdctScreening({
        ageYears: 65,
        packYears: 40,
        smokingYears: 35,
        quitYears: 0,
        isFitForCurative: true,
        hasSymptomsOrPriorLungCancer: false,
        hasCompetingMortality: true,
      });
      expect(res.nccnEligible).toBe(false);
    });
  });

  describe('Pulmonary Nodule Management (NCCN Screening v1.2026 vs Incidental v3.2024)', () => {
    it('flags baseline solid >=15 mm and growing solid >=8 mm as red urgent workup', () => {
      const base16 = evaluatePulmonaryNodule({
        context: 'screening',
        density: 'solid',
        status: 'baseline',
        incidentalRisk: 'high',
        totalSizeMm: 16,
        solidSizeMm: 16,
      });
      expect(base16.urgency).toBe('red');

      const new9 = evaluatePulmonaryNodule({
        context: 'screening',
        density: 'solid',
        status: 'new',
        incidentalRisk: 'high',
        totalSizeMm: 9,
        solidSizeMm: 9,
      });
      expect(new9.urgency).toBe('red');
    });

    it('uses NCCN v1.2026 20 mm cutoff for screening GGO', () => {
      const ggo18 = evaluatePulmonaryNodule({
        context: 'screening',
        density: 'ggo',
        status: 'baseline',
        incidentalRisk: 'low',
        totalSizeMm: 18,
        solidSizeMm: 0,
      });
      expect(ggo18.urgency).toBe('green');

      const ggo22 = evaluatePulmonaryNodule({
        context: 'screening',
        density: 'ggo',
        status: 'baseline',
        incidentalRisk: 'low',
        totalSizeMm: 22,
        solidSizeMm: 0,
      });
      expect(ggo22.urgency).toBe('amber');
    });
  });

  describe('Preop Pulmonary Function & CPET Calculator', () => {
    it('calculates lobectomy -15% reduction and triggers CPET below 40%', () => {
      const res = calculatePreopPulmonaryFunction({
        preopFev1Pct: 45,
        preopDlcoPct: 55,
        resectionType: 'lobectomy',
        customSegmentsRemoved: 4,
        vo2Max: 9.5,
      });
      expect(res.ppoFev1Pct).toBeCloseTo(38.3, 1);
      expect(res.needsCpet).toBe(true);
      expect(res.vo2RiskTier).toBe('contraindicated');
    });
  });

  describe('Amivantamab Weight-Based Split-Dosing Calculator', () => {
    it('calculates <80 kg (1.050 mg = 3 vials, 21 mL withdraw) correctly', () => {
      const plan = calculateAmivantamabPlan(62, 'mono_ex20ins');
      expect(plan.weightTier).toBe('<80kg');
      expect(plan.fullDoseMg).toBe(1050);
      expect(plan.vialsPerFullDose).toBe(3);
      expect(plan.withdrawMlPerFullDose).toBe(21);
      expect(plan.schedule[0]?.doseMg).toBe(350);
      expect(plan.schedule[1]?.doseMg).toBe(700);
      expect(plan.requiresAnticoagulation).toBe(false);
    });

    it('calculates >=80 kg (1.400 mg = 4 vials, 28 mL withdraw) and flags VTE prophylaxis for MARIPOSA', () => {
      const plan = calculateAmivantamabPlan(84, 'ami_laz_mariposa');
      expect(plan.weightTier).toBe('>=80kg');
      expect(plan.fullDoseMg).toBe(1400);
      expect(plan.vialsPerFullDose).toBe(4);
      expect(plan.withdrawMlPerFullDose).toBe(28);
      expect(plan.schedule[0]?.doseMg).toBe(350);
      expect(plan.schedule[1]?.doseMg).toBe(1050);
      expect(plan.requiresAnticoagulation).toBe(true);
    });
  });
});
