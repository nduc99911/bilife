import { describe, expect, it } from 'vitest';
import { CAREER_TRACKS, formatVND } from '../data/worldData';
import { LifeState } from '../types/game';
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
  replaySameLifeFromBirth,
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
import {
  buyOrUseJewelry,
  generatePeersIfNeeded,
  interactWithWorkplacePeer,
  manageHauntedEstate,
  manageOwnedCasino,
  managePrivateIslands,
  manageProRacing,
  manageVampireMode,
  performStreetOrLabOrSalon,
  resolveCustomFreeTextChoice,
  rewindTimeMachine,
} from './omegaEngine';
import {
  buildOccupationalOrRoleCandidates,
  triggerCareerSituationNow,
} from './scenarioGenerator';
import {
  goOnWorldVacation,
  performAdvancedCrime,
  performPlasticOrWellness,
  performSocialVarietyAction,
  spinDestinyWheel,
} from './varietyEngine';
import {
  getProfessionSpecificActions,
  performCeoExecutiveAction,
  performExpandedSpecialRoleAction,
  performProfessionSpecificAction,
  performWorkplaceRealLifeAction,
} from './careerMasteryEngine';
import {
  AUCTION_CATALOG,
  buildButterflyArcSeedCandidates,
  evaluateThematicQuests,
  performBloodlineDramaAction,
  sellAuctionCollectible,
  settleAuctionWin,
  tickMacroEconomyCycle,
} from './v62Engine';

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

  it('supports v4 Omega Time Machine resurrection & Vampire immortality past age 110', () => {
    const rng = () => 0.2;
    let life = createNewLife({ fullName: 'Đặng Huyết Long', gender: 'male' }, rng);
    life = { ...life, age: 25, cash: 500_000_000, health: 95 };

    // Advance 3 years to build Time Machine snapshots
    for (let i = 0; i < 3; i++) {
      life = { ...life, activeEvent: null, pendingPolice: null };
      life = advanceOneYear(life, rng);
    }
    expect(life.age).toBe(28);
    expect(life.historySnapshots.length).toBe(3);

    // Simulate sudden death and resurrect with Time Machine (-1 year)
    const deadLife = { ...life, alive: false, causeOfDeath: 'Tai nạn bất ngờ' };
    const resurrected = rewindTimeMachine(deadLife, 1, rng);
    expect(resurrected.alive).toBe(true);
    expect(resurrected.age).toBe(27);

    // Awaken Vampire Mode and verify immortality past age 110 (where mortals always die at >=108)
    let vamp = manageVampireMode(resurrected, 'awaken', rng);
    expect(vamp.vampire?.isVampire).toBe(true);
    vamp = manageVampireMode(vamp, 'turn_familiar', rng);
    expect(vamp.vampire?.familiarsCount).toBe(2);

    vamp = { ...vamp, age: 107, activeEvent: null, pendingPolice: null };
    for (let i = 0; i < 5; i++) {
      vamp = manageVampireMode(vamp, 'hunt', () => 0.5);
      vamp = { ...vamp, activeEvent: null, pendingPolice: null };
      vamp = advanceOneYear(vamp, rng);
    }
    expect(vamp.age).toBe(112);
    expect(vamp.alive).toBe(true);
    expect(vamp.vampire?.centuriesLived).toBe(1);
  });

  it('supports v4 Omega Haunted Flipping, Owned Casino, F1 Racing, Islands, Diamond Proposal, Peers & Free-Text Choice', () => {
    const rng = () => 0.15;
    let tycoon = createNewLife({ talent: 'tycoon' }, rng);
    tycoon = {
      ...tycoon,
      age: 30,
      cash: 200_000_000_000,
      health: 95,
      job: {
        trackId: 'software_eng',
        tierIndex: 2,
        title: 'Tech Lead',
        salary: 480_000_000,
        yearsInTrack: 4,
        yearsInTier: 2,
        performance: 85,
      },
      relationships: [
        ...tycoon.relationships,
        {
          id: 'partner_1',
          name: 'Phạm Ngọc Hân',
          gender: 'female',
          role: 'partner',
          age: 27,
          alive: true,
          relationship: 92,
          looks: 94,
          smarts: 88,
          wealth: 75,
          craziness: 20,
          occupation: 'Người mẫu',
          yearsKnown: 2,
        },
      ],
    };

    // 1. Haunted Villa buy + exorcise (+85% value flip)
    tycoon = manageHauntedEstate(tycoon, 'buy', 'dalat_pine_villa', rng);
    expect(tycoon.hauntedProperties).toHaveLength(1);
    const hauntedUid = tycoon.hauntedProperties[0].uid;
    const baseVal = tycoon.hauntedProperties[0].currentValue;
    tycoon = manageHauntedEstate(tycoon, 'exorcise', hauntedUid, () => 0.1);
    expect(tycoon.hauntedProperties[0].hauntLevel).toBe(0);
    expect(tycoon.hauntedProperties[0].currentValue).toBeGreaterThan(baseVal * 1.7);

    // 2. Owned Casino + VIP Whale Lounge
    tycoon = manageOwnedCasino(tycoon, 'open', rng);
    tycoon = manageOwnedCasino(tycoon, 'vip', rng);
    expect(tycoon.ownedCasino?.vipLoungeOpen).toBe(true);

    // 3. Pro F1 Racing Garage
    tycoon = manageProRacing(tycoon, 'buy_car', rng);
    tycoon = manageProRacing(tycoon, 'tune', rng);
    tycoon = manageProRacing(tycoon, 'tune', rng);
    tycoon = manageProRacing(tycoon, 'tune', rng); // Level 4
    tycoon = manageProRacing(tycoon, 'f1_world_gp', () => 0.1);
    expect(tycoon.racingGarage?.trophiesWon).toBe(1);

    // 4. Real Diamond Ring Proposal -> promotes partner to spouse
    tycoon = buyOrUseJewelry(tycoon, 'buy', 'diamond_1ct', rng);
    expect(tycoon.jewelry).toHaveLength(1);
    tycoon = buyOrUseJewelry(tycoon, 'propose_ring', tycoon.jewelry[0].uid, rng);
    expect(tycoon.relationships.find((r) => r.id === 'partner_1')?.role).toBe('spouse');

    // 5. Private Island + 6-Star Resort + Annual Tick
    tycoon = managePrivateIslands(tycoon, 'buy', 'phuquoc_coral_isle', rng);
    expect(tycoon.privateIslands).toHaveLength(1);
    tycoon = managePrivateIslands(tycoon, 'build_resort', tycoon.privateIslands[0].uid, rng);
    expect(tycoon.privateIslands[0].hasResortBuilt).toBe(true);

    tycoon = { ...tycoon, activeEvent: null, pendingPolice: null };
    tycoon = advanceOneYear(tycoon, () => 0.5);
    expect(tycoon.ownedCasino?.lastYearProfit).toBeGreaterThan(0);

    // 6. Workplace Peers + Salon Tattoo + Custom Free-Text Event Resolution
    const peers = generatePeersIfNeeded(tycoon, rng);
    expect(peers.length).toBeGreaterThanOrEqual(4);
    tycoon = interactWithWorkplacePeer({ ...tycoon, peers }, peers[1].id, 'befriend', rng);
    expect(tycoon.relationships.some((r) => r.role === 'best_friend')).toBe(true);

    tycoon = performStreetOrLabOrSalon(tycoon, 'tattoo_spa', rng);
    expect(tycoon.tattoosCount).toBe(1);

    tycoon = {
      ...tycoon,
      queuedEvents: [],
      activeEvent: {
        id: 'test_ev',
        title: 'Thương vụ bất ngờ',
        prompt: 'Một đối tác đề nghị hợp tác mở chuỗi quán cà phê.',
        category: 'money',
        minAge: 18,
        maxAge: 80,
        choices: [{ id: 'c1', label: 'Đồng ý', outcomes: [{ weight: 1, text: 'OK' }] }],
      },
    };
    const cashBeforeCustom = tycoon.cash;
    tycoon = resolveCustomFreeTextChoice(tycoon, 'Đàm phán kinh doanh chia lợi nhuận lớn', rng);
    expect(tycoon.activeEvent).toBeNull();
    expect(tycoon.cash).toBeGreaterThan(cashBeforeCustom);
  });

  it('delivers 100% annual BitLife popups, 2-event adult chains, track-specific career promotions, and CEO dilemmas', () => {
    const rng = createSeededRng(8888);
    let dev = createNewLife({ fullName: 'Lê Hoàng Bách', gender: 'male', talent: 'scholar' }, rng);
    dev = {
      ...dev,
      age: 23,
      smarts: 92,
      cash: 200_000_000,
      degrees: ['cs'],
    };
    dev = completeJobInterview(dev, 'software_eng', true, rng);
    expect(dev.job?.title).toBe('Lập trình viên Fresher');

    // On-demand career situation pops an IT dilemma hydrated with real Boss/Coworker names and can promote mid-year!
    dev = triggerCareerSituationNow(dev, () => 0.05);
    expect(dev.activeEvent).not.toBeNull();
    expect(dev.activeEvent?.contextBadge).toContain('Nghề IT');
    expect(dev.activeEvent?.prompt).not.toContain('{BOSS}');
    expect(dev.activeEvent?.prompt).not.toContain('{COWORKER}');

    // Resolve hero_solo_promo choice on job_it_prod_crash to earn instant promotion!
    dev = resolveEventChoice(dev, 'hero_solo_promo', () => 0.1);
    expect(dev.job?.tierIndex).toBe(1);
    expect(dev.job?.title).toBe('Kỹ sư Phần mềm Senior');

    // Verify 100% annual popup frequency across 12 consecutive adult years + multi-event chaining!
    let multiPopupYears = 0;
    for (let y = 0; y < 12; y++) {
      dev = advanceOneYear(dev, rng);
      expect(dev.activeEvent).not.toBeNull();
      if ((dev.queuedEvents?.length ?? 0) > 0) {
        multiPopupYears += 1;
        expect(dev.activeEvent?.queueStepLabel).toBe('Tình huống 1/2');
        const c1 = dev.activeEvent!.choices[0];
        dev = resolveEventChoice(dev, c1.id, rng);
        expect(dev.activeEvent).not.toBeNull();
        expect(dev.activeEvent?.queueStepLabel).toBe('Tình huống 2/2');
      }
      if (dev.activeEvent) {
        const c2 =
          dev.activeEvent.choices.find((c) => !c.costCash || dev.cash >= c.costCash) ??
          dev.activeEvent.choices[0];
        dev = resolveEventChoice(dev, c2.id, rng);
      }
      expect(dev.activeEvent).toBeNull();
    }
    expect(multiPopupYears).toBeGreaterThanOrEqual(4);

    // Verify CEO Business dilemmas reference the exact player Company Name and boost valuation!
    let ceo = startPlayerBusiness(
      { ...dev, job: null, cash: 25_000_000_000 },
      'pharma_cosmetics',
      'Huỳnh Tập Đoàn Group',
      rng,
    );
    const valBefore = ceo.business!.valuation;
    ceo = triggerCareerSituationNow(ceo, () => 0.01);
    expect(ceo.activeEvent?.contextBadge).toContain('CEO');
    expect(ceo.activeEvent?.title).toContain('Huỳnh Tập Đoàn Group');
    ceo = resolveEventChoice(ceo, ceo.activeEvent!.choices[0].id, rng);
    expect(ceo.business!.valuation).toBeGreaterThan(valBefore);
  });

  it('guarantees zero scenario repeats over 18 consecutive CEO years and supports 26 careers + v5 Variety systems', () => {
    expect(CAREER_TRACKS.length).toBeGreaterThanOrEqual(26);
    const rng = createSeededRng(2027);

    // Test new career track (Commercial Pilot) occupational dilemma
    let pilot = createNewLife({ fullName: 'Trần Thiên Vũ', gender: 'male' }, rng);
    pilot = { ...pilot, age: 25, smarts: 88, health: 90, education: 'high_school', cash: 900_000_000 };
    pilot = completeJobInterview(pilot, 'pilot_commercial', true, rng);
    expect(pilot.job?.title).toBe('Học viên Cơ phó Tập sự');
    pilot = triggerCareerSituationNow(pilot, () => 0.1);
    expect(pilot.activeEvent?.contextBadge).toContain('Phi Công');
    pilot = resolveEventChoice(pilot, pilot.activeEvent!.choices[0].id, rng);

    // Test v5 Variety: Destiny Wheel, World Vacation, Plastic Surgery, Blind Date & Advanced Crime
    pilot = spinDestinyWheel(pilot, () => 0.01); // Roll 1 -> 100% all stats!
    expect(pilot.happiness).toBe(100);
    expect(pilot.smarts).toBe(100);
    pilot = goOnWorldVacation(pilot, 'tokyo_onsen', rng);
    pilot = performPlasticOrWellness(pilot, 'veneers_smile', () => 0.9);
    pilot = performSocialVarietyAction(pilot, 'blind_date', () => 0.1);
    expect(pilot.relationships.some((r) => r.role === 'partner')).toBe(true);
    pilot = performAdvancedCrime(pilot, 'hack_whale_wallet', () => 0.1);

    // Test 18 consecutive years as a CEO: every primary event ID must be 100% unique (0 premature repeats!)
    let tycoon = startPlayerBusiness(
      { ...pilot, job: null, cash: 50_000_000_000, activeEvent: null, pendingPolice: null, queuedEvents: [] },
      'retail_supermarket',
      'Kaze Mart Group',
      rng,
    );
    const primaryEventIds: string[] = [];
    for (let yr = 0; yr < 18; yr++) {
      tycoon = { ...tycoon, activeEvent: null, pendingPolice: null, queuedEvents: [], health: 95 };
      tycoon = advanceOneYear(tycoon, rng);
      expect(tycoon.activeEvent).not.toBeNull();
      primaryEventIds.push(tycoon.activeEvent!.id);
    }
    expect(new Set(primaryEventIds).size).toBe(18);
  });

  it('supports v5.5 18-function CEO Executive Cockpit (IPO, M&A Rival Acquisition, AI Automation, Export, ESOP) & 26-Career Mastery', () => {
    const rng = createSeededRng(5555);
    for (const tr of CAREER_TRACKS) {
      expect(getProfessionSpecificActions(tr.id)).toHaveLength(4);
    }

    // 1. Test Regular Career Mastery (Profession-specific actions, Ask for Promotion & Job Hopping +Salary!)
    let surgeon = createNewLife({ fullName: 'Đỗ Hoàng Phúc', gender: 'male' }, rng);
    surgeon = { ...surgeon, age: 27, smarts: 95, cash: 500_000_000, degrees: ['medicine'] };
    surgeon = completeJobInterview(surgeon, 'plastic_surgeon', true, rng);
    surgeon = performProfessionSpecificAction(surgeon, 0, rng); // +KPI
    surgeon = performProfessionSpecificAction(surgeon, 1, () => 0.1); // VIP Surgery bonus
    surgeon = performWorkplaceRealLifeAction(surgeon, 'cert_training', rng);
    surgeon = performWorkplaceRealLifeAction(surgeon, 'team_drinks', rng);
    surgeon = performWorkplaceRealLifeAction(surgeon, 'ask_promotion', rng);
    expect(surgeon.job?.tierIndex).toBe(1);
    const salBeforeHop = surgeon.job!.salary;
    surgeon = performWorkplaceRealLifeAction(surgeon, 'job_hop_rival', () => 0.1);
    expect(surgeon.job!.salary).toBeGreaterThan(salBeforeHop * 1.15);

    // 2. Test Full CEO Executive Cockpit (AI Automation, Rival M&A +3 branches, Global Export, IPO Stock Exchange & Dividend!)
    let ceo = startPlayerBusiness(
      { ...surgeon, job: null, cash: 350_000_000_000 },
      'megacity_developer',
      'Huỳnh Tập Đoàn Group',
      rng,
    );
    ceo = performCeoExecutiveAction(ceo, { type: 'set_supplier', tier: 'imported' }, rng);
    ceo = performCeoExecutiveAction(ceo, { type: 'set_production', mode: 'overdrive' }, rng);
    ceo = performCeoExecutiveAction(ceo, { type: 'upgrade_automation' }, rng);
    ceo = performCeoExecutiveAction(ceo, { type: 'esop_bonus' }, rng);
    ceo = performCeoExecutiveAction(ceo, { type: 'headhunt_csuite' }, rng);
    ceo = performCeoExecutiveAction(ceo, { type: 'acquire_rival' }, rng);
    expect(ceo.business?.branches).toBe(4);
    ceo = performCeoExecutiveAction(ceo, { type: 'open_global_export' }, rng);
    expect(ceo.business?.globalExportOpen).toBe(true);
    ceo = performCeoExecutiveAction(ceo, { type: 'big4_audit_tax' }, rng);

    const cashBeforeIpo = ceo.cash;
    const valBeforeIpo = ceo.business!.valuation;
    ceo = performCeoExecutiveAction(ceo, { type: 'launch_ipo' }, rng);
    expect(ceo.business?.isPublicIPO).toBe(true);
    expect(ceo.cash).toBeGreaterThan(cashBeforeIpo);
    expect(ceo.business!.valuation).toBeGreaterThan(valBeforeIpo * 1.35);

    const cashBeforeDiv = ceo.cash;
    ceo = performCeoExecutiveAction(ceo, { type: 'draw_dividend' }, rng);
    expect(ceo.cash).toBeGreaterThan(cashBeforeDiv);

    // 3. Test Expanded Special Role Action (Military Command Academy)
    let soldier = enlistMilitary({ ...ceo, business: null, age: 22, health: 90 }, 'special_forces', rng);
    soldier = performExpandedSpecialRoleAction(soldier, 'mil_command_academy', () => 0.1);
    expect(soldier.military?.rankIndex).toBeGreaterThanOrEqual(3);
  });

  it('guarantees v6.1 Grand Career Scenario Expansion: 27+ unique scenarios per all 26 tracks, 28+ CEO, 7+ per Special Role & infinite procedural fallback', () => {
    const rng = createSeededRng(6100);
    const base = createNewLife({ fullName: 'Trần Quang Minh', gender: 'male' }, rng);

    // 1. Every single one of all 26 career tracks must yield >= 27 unique scenarios (8+ track-specific + 19 universal workplace), 0 unhydrated placeholders
    for (const track of CAREER_TRACKS) {
      const worker: LifeState = {
        ...base,
        age: 26,
        job: {
          trackId: track.id,
          title: track.tiers[0].title,
          tierIndex: 0,
          salary: track.tiers[0].baseSalary,
          performance: 60,
          yearsInTrack: 1,
          yearsInTier: 1,
        },
      };
      const pool = buildOccupationalOrRoleCandidates(worker, rng);
      const uniqueIds = new Set(pool.map((e) => e.id));
      expect(uniqueIds.size).toBe(pool.length);
      expect(pool.length).toBeGreaterThanOrEqual(27);
      const specializedCount = pool.filter(
        (e) => !e.id.startsWith('work_uni_') && e.id !== 'dyn_work_credit_thief',
      ).length;
      expect(specializedCount).toBeGreaterThanOrEqual(8);
      for (const ev of pool) {
        expect(ev.title).not.toMatch(/\{(BOSS|COWORKER|JOB_TITLE|COMPANY)\}/);
        expect(ev.prompt).not.toMatch(/\{(BOSS|COWORKER|JOB_TITLE|COMPANY)\}/);
      }
    }

    // 2. CEO Business Empire must yield >= 28 unique CEO scenarios (0 unhydrated {COMPANY})
    const ceo = startPlayerBusiness(
      { ...base, age: 35, cash: 200_000_000_000 },
      'megacity_developer',
      'Kaze AI Holdings',
      rng,
    );
    expect(ceo.business).not.toBeNull();
    const ceoPool = buildOccupationalOrRoleCandidates(ceo, rng);
    expect(new Set(ceoPool.map((e) => e.id)).size).toBe(ceoPool.length);
    expect(ceoPool.length).toBeGreaterThanOrEqual(28);
    for (const ev of ceoPool) {
      expect(ev.title).not.toContain('{COMPANY}');
      expect(ev.prompt).not.toContain('{COMPANY}');
    }

    // 3. Special Roles (Military, Politics, Royalty, Pro Athlete, Star, Mafia, University) must each have >= 7 unique scenarios
    const mil = enlistMilitary({ ...base, age: 23, health: 90 }, 'navy', rng);
    expect(buildOccupationalOrRoleCandidates(mil, rng).length).toBeGreaterThanOrEqual(7);

    let pol = { ...base, age: 40, smarts: 96, karma: 90, fame: 80, cash: 20_000_000_000 };
    pol = runForPoliticalOffice(pol, 2, 'economy', rng);
    expect(buildOccupationalOrRoleCandidates(pol, rng).length).toBeGreaterThanOrEqual(7);

    const royal = createNewLife({ fullName: 'Nguyễn Phúc Minh', gender: 'male', isBornRoyal: true }, rng);
    expect(buildOccupationalOrRoleCandidates({ ...royal, age: 25 }, rng).length).toBeGreaterThanOrEqual(7);

    let ath = { ...base, age: 22, health: 95 };
    ath = practiceMasterySkill(ath, 'athletics', rng);
    ath = signProAthleteCareer(ath, 'football', rng);
    expect(buildOccupationalOrRoleCandidates(ath, rng).length).toBeGreaterThanOrEqual(7);

    let star = { ...base, age: 24, smarts: 92 };
    star = practiceMasterySkill(star, 'music', rng);
    star = startSpecialStarCareer(star, 'musician', rng);
    expect(buildOccupationalOrRoleCandidates(star, rng).length).toBeGreaterThanOrEqual(7);

    const maf = joinMafiaSyndicate({ ...base, age: 26, karma: 25 }, rng);
    expect(maf.mafia).not.toBeNull();
    expect(buildOccupationalOrRoleCandidates(maf, rng).length).toBeGreaterThanOrEqual(7);

    const uni = enrollUniversity({ ...base, age: 19, smarts: 90, cash: 200_000_000 }, 'cs', rng);
    expect(buildOccupationalOrRoleCandidates(uni, rng).length).toBeGreaterThanOrEqual(7);

    // 4. On-demand trigger supports 3 situations/year & seamlessly generates procedural backup after all handcrafted events are seen!
    let exhaustedCeo: LifeState = {
      ...ceo,
      seenEventIds: ceoPool.map((e) => e.id),
      actionsTakenThisYear: [],
      activeEvent: null,
    };
    for (let i = 0; i < 3; i++) {
      exhaustedCeo = triggerCareerSituationNow(exhaustedCeo, rng);
      expect(exhaustedCeo.activeEvent).not.toBeNull();
      expect(exhaustedCeo.activeEvent!.id).toContain('proc_ceo_');
      exhaustedCeo = resolveEventChoice(exhaustedCeo, exhaustedCeo.activeEvent!.choices[0].id, rng);
    }
    // 4th attempt in same year should politely toast cap reached
    const capped = triggerCareerSituationNow(exhaustedCeo, rng);
    expect(capped.activeEvent).toBeNull();
    expect(capped.lastOutcomeToast?.title).toContain('3 tình huống');
  });

  it('supports v6.2 Masterwork: Butterfly Multi-Year Arcs, Macro Economy Cycles, Live Auction Vault, Family Tree/DNA Drama, Replay Same Life & 8 Quests', () => {
    const rng = createSeededRng(6200);
    let hero = createNewLife(
      {
        fullName: 'Lê Hoàng Bách',
        gender: 'male',
        hometown: 'Hà Nội',
        familyWealth: 'rich',
        talent: 'tycoon',
      },
      rng,
    );
    hero = { ...hero, age: 28, cash: 80_000_000_000, health: 95 };

    // 1. Butterfly-Effect Multi-Year Story Arc: Seed -> Schedule -> Trigger 4 years later!
    const seeds = buildButterflyArcSeedCandidates(hero, rng);
    expect(seeds.length).toBeGreaterThanOrEqual(5);
    const friendSeed = seeds.find((s) => s.id === 'arc_seed_friend_startup_loan')!;
    hero = { ...hero, activeEvent: friendSeed };
    hero = resolveEventChoice(hero, 'lend_50m_believe', rng);
    expect(hero.pendingStoryArcs?.length).toBe(1);
    const dueAge = hero.pendingStoryArcs![0].triggerAge;

    let payoffHit = false;
    while (hero.age < dueAge) {
      hero = { ...hero, activeEvent: null, queuedEvents: [], pendingPolice: null, health: 95 };
      hero = advanceOneYear(hero, rng);
      if (hero.activeEvent?.id.startsWith('arc_payoff_friend_')) {
        payoffHit = true;
      }
    }
    expect(payoffHit).toBe(true);
    expect(hero.completedStoryArcKeys).toContain('friend_startup_loan');

    // 2. Macro Economy Cycle rotation
    const curCycle = hero.macroCycle!;
    const forcedRotate = tickMacroEconomyCycle(
      { ...hero, macroCycle: { ...curCycle, yearsLeft: 1 } },
      rng,
    );
    expect(forcedRotate.cycle.id).not.toBe(curCycle.id);
    expect(forcedRotate.headlineLog).toContain('BẢN TIN KINH TẾ VĨ MÔ');

    // 3. Live Auction House Win -> Appreciate -> Sell
    const item = AUCTION_CATALOG[0];
    hero = settleAuctionWin(hero, item, item.startingBid, rng);
    expect(hero.auctionVault?.length).toBe(1);
    expect(hero.auctionsWonCount).toBe(1);
    const valBefore = hero.auctionVault![0].currentValue;
    hero = advanceOneYear({ ...hero, activeEvent: null, queuedEvents: [], pendingPolice: null }, rng);
    expect(hero.auctionVault![0].currentValue).toBeGreaterThan(valBefore);
    const cashBeforeSell = hero.cash;
    hero = sellAuctionCollectible(hero, hero.auctionVault![0].uid, rng);
    expect(hero.auctionVault?.length).toBe(0);
    expect(hero.cash).toBeGreaterThan(cashBeforeSell);

    // 4. Family Tree Bloodline Actions (Adopt Child, DNA Test, Clan Reunion) + Generation Archive
    hero = performBloodlineDramaAction(hero, 'adopt_child', rng);
    const adoptedChild = hero.relationships.find((r) => r.role === 'child')!;
    expect(adoptedChild).toBeDefined();
    hero = performBloodlineDramaAction(hero, 'dna_test', () => 0.1);
    expect(hero.dnaDramaTestedThisYear).toBe(true);
    hero = performBloodlineDramaAction(hero, 'clan_reunion', rng);

    const nextGen = continueAsChild({ ...hero, alive: false }, adoptedChild.id, rng);
    expect(nextGen).not.toBeNull();
    expect(nextGen!.dynastyHistory?.length).toBe(1);
    expect(nextGen!.dynastyHistory![0].fullName).toBe('Lê Hoàng Bách');

    // 5. Replay Same Life from Birth (0 years old, same identity blueprint)
    const replayed = replaySameLifeFromBirth(hero, rng);
    expect(replayed.age).toBe(0);
    expect(replayed.fullName).toBe('Lê Hoàng Bách');
    expect(replayed.hometown).toBe('Hà Nội');
    expect(replayed.talent).toBe('tycoon');

    // 6. Thematic Multi-Step Quests Evaluation
    const quests = evaluateThematicQuests(hero);
    expect(quests).toHaveLength(8);
    expect(quests.find((q) => q.id === 'quest_butterfly_master')?.completedCount).toBeGreaterThanOrEqual(2);
  });
});
