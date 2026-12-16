import { describe, expect, it } from 'vitest';
import { formatVND } from '../data/worldData';
import {
  adoptPet,
  applyGodModeEdit,
  attendRehabCenter,
  boostSocialMediaAction,
  completeDriverLicenseExam,
  completeMilitaryDeployment,
  dischargeMilitary,
  emigrateToCountry,
  enlistMilitary,
  expandBusinessBranch,
  interactWithPet,
  joinMafiaSyndicate,
  launchBusinessProduct,
  normalizeLifeState,
  performFameActivity,
  performMafiaOperation,
  searchAtticHeirloom,
  sellPlayerBusiness,
  setPlayerWillPlan,
  settleBlackjackHand,
  startPlayerBusiness,
  trainMartialArtsBelt,
} from './expansionEngine';
import {
  advanceOneYear,
  breakUpOrDivorce,
  buyProperty,
  buyVehicle,
  calculateNetWorth,
  completeJobInterview,
  continueAsChild,
  createNewLife,
  enrollUniversity,
  evaluateRibbon,
  proposeAndMarry,
  resolveEventChoice,
  resolvePrisonEscape,
  startDatingCandidate,
  tradeInvestment,
  tryForBaby,
} from './lifeEngine';
import {
  buyLuxuryCraft,
  changeDietOrTherapy,
  deepFamilyRomanceAction,
  earnLuxuryLicense,
  enrollGradSchool,
  interactBlackMarketOrMuseum,
  manageBankLoan,
  manageCultCommune,
  managePrivateZoo,
  manageSpyAgency,
  performAthleteAction,
  performLandlordAction,
  performPoliticalAction,
  performRoyalAction,
  performSpecialCareerAction,
  practiceMasterySkill,
  runForPoliticalOffice,
  signProAthleteCareer,
  startSpecialStarCareer,
} from './universeEngine';

function createSeededRng(seed = 42): () => number {
  let s = seed >>> 0;
  return () => {
    s = (s * 1664525 + 1013904223) >>> 0;
    return s / 4294967296;
  };
}

describe('BiLife Complete Simulation Engine (v2.0)', () => {
  it('creates a valid newborn life and normalizes legacy v1 saves safely', () => {
    const rng = createSeededRng(101);
    const life = createNewLife(
      {
        fullName: 'Nguyễn Minh Quân',
        gender: 'male',
        hometown: 'Hà Nội',
        talent: 'scholar',
        familyWealth: 'middle',
      },
      rng,
    );

    expect(life.age).toBe(0);
    expect(life.alive).toBe(true);
    expect(life.pets).toEqual([]);
    expect(life.heirlooms).toEqual([]);

    const legacyPartial = { ...life, pets: undefined, heirlooms: undefined } as unknown as typeof life;
    const hydrated = normalizeLifeState(legacyPartial);
    expect(hydrated.pets).toEqual([]);
    expect(hydrated.heirlooms).toEqual([]);
    expect(hydrated.currentCountryId).toBe('vn');
  });

  it('progresses through school milestones from age 0 to 18 without repeating consecutive events', () => {
    const rng = createSeededRng(2026);
    let life = createNewLife({ talent: 'scholar', familyWealth: 'rich' }, rng);
    let lastEventId: string | null = null;

    for (let targetAge = 1; targetAge <= 18; targetAge++) {
      life = advanceOneYear(life, rng);
      expect(life.age).toBe(targetAge);
      if (life.activeEvent) {
        expect(life.activeEvent.id).not.toBe(lastEventId);
        lastEventId = life.activeEvent.id;
        const affordableChoice =
          life.activeEvent.choices.find((c) => !c.costCash || life.cash >= c.costCash) ??
          life.activeEvent.choices[0];
        life = resolveEventChoice(life, affordableChoice.id, rng);
        expect(life.activeEvent).toBeNull();
      }
    }

    expect(life.education).toBe('high_school');
    expect(life.dateCandidates.length).toBeGreaterThan(0);
  });

  it('graduates university after 4 years and qualifies for software engineering career & promotions', () => {
    const rng = createSeededRng(777);
    let life = createNewLife({ talent: 'scholar', familyWealth: 'rich' }, rng);
    life = { ...life, age: 18, education: 'high_school', smarts: 92, schoolPerformance: 90 };

    life = enrollUniversity(life, 'cs', rng);
    expect(life.education).toBe('university_enrolled');

    for (let i = 0; i < 4; i++) {
      life = { ...life, activeEvent: null, pendingPolice: null };
      life = advanceOneYear(life, rng);
    }

    expect(life.education).toBe('university_grad');
    expect(life.degrees).toContain('cs');

    life = completeJobInterview(life, 'software_eng', true, rng);
    expect(life.job?.title).toBe('Lập trình viên Fresher');

    life = {
      ...life,
      activeEvent: null,
      job: life.job ? { ...life.job, performance: 90 } : null,
    };
    life = advanceOneYear(life, rng);
    life = { ...life, activeEvent: null };
    life = advanceOneYear(life, rng);
    expect(life.job?.tierIndex).toBe(1);
    expect(life.job?.title).toBe('Kỹ sư Phần mềm Senior');
  });

  it('handles CEO business startup, scaling branches, R&D, annual profit, and M&A unicorn exit', () => {
    const rng = () => 0.4;
    let life = createNewLife({ talent: 'tycoon' }, rng);
    life = { ...life, age: 28, cash: 25_000_000_000, smarts: 90 };

    life = startPlayerBusiness(life, 'pharma_cosmetics', 'KazeBio Corp', rng);
    expect(life.business).not.toBeNull();
    expect(life.business?.companyName).toBe('KazeBio Corp');

    life = expandBusinessBranch(life, rng);
    life = expandBusinessBranch(life, rng);
    expect(life.business?.branches).toBe(3);

    life = launchBusinessProduct(life, rng);
    life = { ...life, activeEvent: null };
    life = advanceOneYear(life, rng);
    expect(life.business?.yearsActive).toBe(1);
    expect(life.business?.lastYearRevenue).toBeGreaterThan(0);

    life = sellPlayerBusiness(life, rng);
    expect(life.business).toBeNull();
    expect(life.maxBusinessSaleProceeds).toBeGreaterThan(10_000_000_000);
    expect(life.completedChallengeIds).toContain('unicorn_founder');
  });

  it('supports Military enlistment, Minesweeper deployment promotion & medals, and veteran discharge', () => {
    const rng = createSeededRng(505);
    let life = createNewLife({}, rng);
    life = { ...life, age: 23, health: 85, degrees: ['cs'] };

    life = enlistMilitary(life, 'special_forces', rng);
    expect(life.military).not.toBeNull();
    expect(life.military?.rankIndex).toBe(2); // Officer start due to degree

    life = completeMilitaryDeployment(life, true, rng);
    expect(life.military?.medals).toBe(1);
    expect(life.military?.rankIndex).toBe(3);

    life = dischargeMilitary(life, rng);
    expect(life.military).toBeNull();
    expect(life.isVeteran).toBe(true);
  });

  it('supports Pets adoption & care, Attic Heirlooms, Custom Wills, and Generation 2 inheritance', () => {
    const rng = () => 0.1;
    let life = createNewLife(
      { fullName: 'Trần Quốc Bảo', gender: 'male', familyWealth: 'rich' },
      rng,
    );
    life = {
      ...life,
      age: 26,
      cash: 2_000_000_000,
      looks: 90,
      dateCandidates: [
        {
          id: 'cand_1',
          name: 'Lê Thảo Nguyên',
          gender: 'female',
          age: 25,
          occupation: 'Bác sĩ',
          looks: 88,
          smarts: 86,
          wealth: 70,
          craziness: 20,
          bio: 'Dịu dàng',
        },
      ],
    };

    life = adoptPet(life, 'corgi_dog', 'Bơ', rng);
    expect(life.pets).toHaveLength(1);
    life = interactWithPet(life, life.pets[0].uid, 'walk', rng);

    const { nextState, found } = searchAtticHeirloom(life, rng);
    life = nextState;
    expect(found).not.toBeNull();
    expect(life.heirlooms).toHaveLength(1);

    life = startDatingCandidate(life, 'cand_1', rng);
    life = proposeAndMarry(life, rng);
    life = tryForBaby(life, rng);
    life = { ...life, actionsTakenThisYear: [] };
    life = tryForBaby(life, rng);

    const children = life.relationships.filter((r) => r.role === 'child');
    expect(children).toHaveLength(2);

    // Set will exclusively to first child
    life = setPlayerWillPlan(life, { type: 'specific_child', childId: children[0].id }, rng);

    life = {
      ...life,
      alive: false,
      relationships: life.relationships.map((r) =>
        r.role === 'child' ? { ...r, age: 22 } : r,
      ),
    };

    const favoredHeir = continueAsChild(life, children[0].id, rng);
    const otherSibling = continueAsChild(life, children[1].id, rng);
    expect(favoredHeir?.cash).toBeGreaterThan(1_800_000_000);
    expect(favoredHeir?.heirlooms).toHaveLength(1);
    expect(favoredHeir?.heirlooms[0].generationsHeld).toBe(2);
    expect(otherSibling?.cash).toBe(0);
    expect(otherSibling?.heirlooms).toHaveLength(0);
  });

  it('enforces Driver License for cars, runs Mafia, Casino/Rehab, Fame, Emigration, and God Mode', () => {
    const rng = () => 0.05;
    let life = createNewLife({ talent: 'street' }, rng);
    life = { ...life, age: 25, cash: 5_000_000_000 };

    // Car blocked before license
    const blockedCar = buyVehicle(life, 'vf6_plus', rng);
    expect(blockedCar.vehicles).toHaveLength(0);

    life = completeDriverLicenseExam(life, true, rng);
    expect(life.hasDriverLicense).toBe(true);
    life = buyVehicle(life, 'vf6_plus', rng);
    expect(life.vehicles).toHaveLength(1);

    // Martial arts + Emigration
    life = trainMartialArtsBelt(life, rng);
    expect(life.martialArtsBeltIndex).toBe(1);
    life = emigrateToCountry(life, 'jp', rng);
    expect(life.currentCountryId).toBe('jp');

    // Casino Blackjack addiction + Rehab cure
    life = settleBlackjackHand(life, 50_000_000, 50_000_000, 'Thắng lớn', rng);
    expect(life.addictions).toContain('gambling');
    life = attendRehabCenter(life, rng);
    expect(life.addictions).toHaveLength(0);

    // Mafia Syndicate + Prison Escape Challenge
    life = joinMafiaSyndicate(life, rng);
    expect(life.mafia).not.toBeNull();
    for (let i = 0; i < 4; i++) {
      life = { ...life, actionsTakenThisYear: [] };
      life = performMafiaOperation(life, 'smuggle', rng);
    }
    expect(life.mafia?.rankIndex).toBe(3);

    life = { ...life, inPrison: true, prisonYearsLeft: 3 };
    life = resolvePrisonEscape(life, true, rng);
    expect(life.completedChallengeIds).toContain('crimson_dragon_boss');

    // God mode + Fame + National Idol Challenge
    life = applyGodModeEdit(
      life,
      {
        happiness: 100,
        health: 100,
        smarts: 100,
        looks: 100,
        fame: 95,
        karma: 90,
        stress: 0,
        bonusCash: 1_000_000_000,
        cureAll: true,
      },
      rng,
    );
    life = { ...life, socialFollowers: 1_200_000 };
    life = performFameActivity(life, 'write_book', rng);
    life = boostSocialMediaAction(life, 'viral_content', rng);
    expect(life.completedChallengeIds).toContain('national_idol');

    // Real estate & investment sanity check
    life = buyProperty(life, 'mini_studio', rng);
    life = tradeInvestment(life, 'gold', 'buy', 1, rng);
    expect(calculateNetWorth(life)).toBeGreaterThan(5_000_000_000);
    expect(evaluateRibbon(life)).toBeDefined();
    expect(formatVND(12_500_000)).toBe('12,5 tr ₫');
  });

  it('supports v3 Universe Job Packs: Royalty, President Politics, Pro Athlete, Musician & Astronaut', () => {
    const rng = () => 0.25;
    let royal = createNewLife(
      { fullName: 'Nguyễn Phúc Bảo Long', gender: 'male', isBornRoyal: true },
      rng,
    );
    expect(royal.royalty).not.toBeNull();
    expect(royal.royalty?.title).toBe('Hoàng Thái Tử');
    royal = performRoyalAction(royal, 'charity_tour', rng);
    expect(royal.royalty?.respect).toBe(92);

    // Politics: run for Mayor then President
    let pol = createNewLife({ talent: 'scholar' }, rng);
    pol = { ...pol, age: 38, smarts: 98, karma: 90, fame: 85, cash: 20_000_000_000, degrees: ['law'] };
    pol = enrollGradSchool(pol, 'law_school', rng);
    expect(pol.gradDegrees).toContain('law_school');

    pol = runForPoliticalOffice(pol, 3, 'economy', rng);
    expect(pol.politics?.title).toBe('Tổng Thống Quốc Gia');
    pol = performPoliticalAction(pol, 'pass_law', rng);
    expect(pol.politics?.approval).toBeGreaterThan(55);

    // Pro Athlete
    let ath = createNewLife({ talent: 'athlete' }, rng);
    ath = { ...ath, age: 20, health: 95 };
    ath = practiceMasterySkill(ath, 'athletics', rng);
    ath = signProAthleteCareer(ath, 'football', rng);
    expect(ath.proAthlete).not.toBeNull();
    ath = performAthleteAction(ath, 'train', rng);
    ath = performAthleteAction(ath, 'transfer', rng);
    expect(ath.proAthlete?.annualSalary).toBeGreaterThan(480_000_000);

    // Musician Album + Astronaut Space Mission
    let star = createNewLife({ talent: 'artist' }, rng);
    star = { ...star, age: 24, smarts: 92, degrees: ['cs'] };
    star = practiceMasterySkill(star, 'music', rng);
    star = startSpecialStarCareer(star, 'musician', rng);
    star = performSpecialCareerAction(star, 'Rap / Hip-Hop Đường Phố', rng);
    expect(star.specialCareer?.releases).toHaveLength(1);

    star = startSpecialStarCareer(star, 'astronaut', rng);
    expect(star.specialCareer?.role).toBe('astronaut');
    star = performSpecialCareerAction(star, 'mars_colony', () => 0.8); // safe landing roll
    expect(star.specialCareer?.missionsCompleted).toBe(1);
  });

  it('supports v3 Expansion Empires: Landlord, Spy Agency, Cult, Zoo, Museum, Jets & Prenup', () => {
    const rng = () => 0.35;
    let emp = createNewLife({ talent: 'tycoon' }, rng);
    emp = { ...emp, age: 32, cash: 300_000_000_000, smarts: 90 };

    // Bank Loan + Landlord Renovate
    emp = manageBankLoan(emp, 'borrow_3b', rng);
    expect(emp.bankLoanBalance).toBe(3_000_000_000);
    emp = buyProperty(emp, 'street_shophouse', rng);
    const propId = emp.properties[0].uid;
    emp = performLandlordAction(emp, propId, 'renovate', rng);
    expect(emp.properties[0].currentValue).toBeGreaterThan(11_500_000_000);
    emp = manageBankLoan(emp, 'repay_all', rng);
    expect(emp.bankLoanBalance).toBe(0);

    // Spy Agency, Cult, Zoo, Black Market & Museum
    emp = manageSpyAgency(emp, 'open', rng);
    emp = manageSpyAgency(emp, 'mission_heist', rng);
    expect(emp.spyAgency?.intelStolen).toBe(1);

    emp = manageCultCommune(emp, 'found', rng);
    emp = manageCultCommune(emp, 'preach', rng);
    expect(emp.cult?.followersCount).toBeGreaterThan(35);

    emp = managePrivateZoo(emp, 'open', rng);
    emp = managePrivateZoo(emp, 'giant_panda', rng);
    expect(emp.zoo?.exhibits.length).toBe(2);

    emp = interactBlackMarketOrMuseum(emp, 'imperial_sword', () => 0.9); // authentic roll
    expect(emp.heirlooms.length).toBeGreaterThanOrEqual(1);
    emp = interactBlackMarketOrMuseum(emp, 'open_museum', rng);
    expect(emp.museum).not.toBeNull();

    // Private Jet requires Pilot License
    const blockedJet = buyLuxuryCraft(emp, 'gulfstream_jet', rng);
    expect(blockedJet.luxuryCrafts).toHaveLength(0);
    emp = earnLuxuryLicense(emp, 'pilot', rng);
    emp = buyLuxuryCraft(emp, 'gulfstream_jet', rng);
    expect(emp.luxuryCrafts).toHaveLength(1);

    // Annual passive income tick across all empires
    emp = { ...emp, activeEvent: null };
    emp = advanceOneYear(emp, rng);
    expect(emp.zoo?.lastYearProfit).toBeGreaterThan(0);
    expect(emp.museum?.lastYearProfit).toBeGreaterThan(0);

    // Prenup protects 100% cash on divorce, Adoption & Lawsuit work
    emp = deepFamilyRomanceAction(emp, 'toggle_prenup', rng);
    expect(emp.hasPrenup).toBe(true);
    emp = deepFamilyRomanceAction(emp, 'adopt_child', rng);
    expect(emp.relationships.some((r) => r.role === 'child')).toBe(true);

    emp = {
      ...emp,
      relationships: [
        ...emp.relationships,
        {
          id: 'sp_1',
          name: 'Vợ Hoàng Gia',
          gender: 'female',
          role: 'spouse',
          age: 30,
          alive: true,
          relationship: 80,
          looks: 90,
          smarts: 85,
          wealth: 80,
          craziness: 20,
          occupation: 'Doanh nhân',
          yearsKnown: 3,
        },
      ],
    };
    const cashBeforeDivorce = emp.cash;
    emp = breakUpOrDivorce(emp, rng);
    expect(emp.cash).toBe(cashBeforeDivorce); // 0 lost thanks to Prenup!

    emp = changeDietOrTherapy(emp, 'mediterranean', rng);
    expect(emp.diet).toBe('mediterranean');
    emp = changeDietOrTherapy(emp, 'file_lawsuit', () => 0.2);
    expect(emp.cash).toBeGreaterThan(cashBeforeDivorce);
  });
});
