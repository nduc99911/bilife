import {
  BUSINESS_INDUSTRIES,
  COUNTRIES_CATALOG,
  DEFAULT_PET_NAMES,
  HEIRLOOM_CATALOG,
  LIFE_CHALLENGES,
  MAFIA_RANKS,
  MARTIAL_ARTS_BELTS,
  MILITARY_BRANCHES,
  MILITARY_RANKS,
  PET_CATALOG,
  SCHOOL_CLUBS,
} from '../data/expansionData';
import { formatVND, generateVietnameseName } from '../data/worldData';
import {
  Gender,
  HeirloomItem,
  LifeState,
  LogCategory,
  LogEntry,
  MilitaryBranchId,
  PetItem,
  PricingStrategy,
  WillPlan,
} from '../types/game';

import { createDefaultUniverseSlice } from './universeEngine';
import { createDefaultOmegaSlice } from './omegaEngine';
import { createDefaultV62Slice, getActiveMacroCycle } from './v62Engine';

function clamp(val: number, min = 0, max = 100): number {
  return Math.max(min, Math.min(max, Math.round(val)));
}

function randInt(min: number, max: number, rng: RNG = Math.random): number {
  return Math.floor(rng() * (max - min + 1)) + min;
}

type RNG = () => number;

let expIdCounter = 0;

function makeId(prefix: string, rng: RNG = Math.random): string {
  expIdCounter += 1;
  return `${prefix}_${expIdCounter}_${Math.floor(rng() * 1_000_000).toString(36)}`;
}

function pushLog(
  logs: LogEntry[],
  age: number,
  text: string,
  category: LogCategory,
  badge?: string,
  rng: RNG = Math.random,
): LogEntry[] {
  return [
    ...logs,
    {
      id: makeId('log', rng),
      age,
      text,
      category,
      badge,
    },
  ];
}

export function computeFullNetWorth(state: LifeState): number {
  const propVal = (state.properties ?? []).reduce((s, p) => s + p.currentValue, 0);
  const vehVal = (state.vehicles ?? []).reduce((s, v) => s + v.currentValue, 0);
  const craftVal = (state.luxuryCrafts ?? []).reduce((s, c) => s + c.currentValue, 0);
  const invVal = (state.holdings ?? []).reduce((s, h) => {
    const m = state.markets.find((mk) => mk.id === h.assetId);
    return s + (m ? h.units * m.unitPrice : 0);
  }, 0);
  const heirloomVal = (state.heirlooms ?? []).reduce((s, h) => s + h.currentValue, 0);
  const auctionVal = (state.auctionVault ?? []).reduce((s, a) => s + a.currentValue, 0);
  const hauntedVal = (state.hauntedProperties ?? []).reduce((s, p) => s + p.currentValue, 0);
  const jewelryVal = (state.jewelry ?? []).reduce((s, j) => s + j.trueValue, 0);
  const islandVal = (state.privateIslands ?? []).reduce((s, i) => s + i.currentValue, 0);
  const casinoVal = state.ownedCasino
    ? 12_000_000_000 + state.ownedCasino.tablesLevel * 1_500_000_000
    : 0;
  const bizVal = state.business ? state.business.valuation : 0;
  const loanDebt = state.bankLoanBalance ?? 0;
  return Math.round(
    state.cash +
      propVal +
      vehVal +
      craftVal +
      invVal +
      heirloomVal +
      auctionVal +
      hauntedVal +
      jewelryVal +
      islandVal +
      casinoVal +
      bizVal -
      loanDebt,
  );
}

export function normalizeLifeState(raw: Partial<LifeState> & LifeState): LifeState {
  const uniDefaults = createDefaultUniverseSlice(raw.isBornRoyal ?? false, raw.gender ?? 'male');
  const omegaDefaults = createDefaultOmegaSlice();
  const v62Defaults = createDefaultV62Slice();
  return {
    ...uniDefaults,
    ...omegaDefaults,
    ...v62Defaults,
    ...raw,
    currentCountryId: raw.currentCountryId ?? 'vn',
    schoolClubId: raw.schoolClubId,
    martialArtsBeltIndex: raw.martialArtsBeltIndex ?? 0,
    business: raw.business ?? null,
    maxBusinessSaleProceeds: raw.maxBusinessSaleProceeds ?? 0,
    military: raw.military ?? null,
    isVeteran: raw.isVeteran ?? false,
    mafia: raw.mafia ?? null,
    escapedPrisonCount: raw.escapedPrisonCount ?? 0,
    socialFollowers: raw.socialFollowers ?? 0,
    booksWritten: raw.booksWritten ?? 0,
    pets: raw.pets ?? [],
    heirlooms: raw.heirlooms ?? [],
    atticSearchedThisYear: raw.atticSearchedThisYear ?? false,
    willPlan: raw.willPlan ?? { type: 'equal_children' },
    addictions: raw.addictions ?? [],
    completedChallengeIds: raw.completedChallengeIds ?? [],
    royalty: raw.royalty ?? uniDefaults.royalty,
    politics: raw.politics ?? null,
    proAthlete: raw.proAthlete ?? null,
    specialCareer: raw.specialCareer ?? null,
    spyAgency: raw.spyAgency ?? null,
    cult: raw.cult ?? null,
    zoo: raw.zoo ?? null,
    museum: raw.museum ?? null,
    luxuryCrafts: raw.luxuryCrafts ?? [],
    hasPilotLicense: raw.hasPilotLicense ?? false,
    hasBoatingLicense: raw.hasBoatingLicense ?? false,
    gradDegrees: raw.gradDegrees ?? [],
    skills: raw.skills ?? uniDefaults.skills,
    diet: raw.diet ?? 'none',
    hasPrenup: raw.hasPrenup ?? false,
    bankLoanBalance: raw.bankLoanBalance ?? 0,
    pendingLawsuit: raw.pendingLawsuit ?? null,
    vampire: raw.vampire ?? null,
    hauntedProperties: raw.hauntedProperties ?? [],
    ownedCasino: raw.ownedCasino ?? null,
    racingGarage: raw.racingGarage ?? null,
    jewelry: raw.jewelry ?? [],
    privateIslands: raw.privateIslands ?? [],
    peers: raw.peers ?? [],
    undergroundLab: raw.undergroundLab ?? null,
    tattoosCount: raw.tattoosCount ?? 0,
    historySnapshots: raw.historySnapshots ?? [],
    queuedEvents: raw.queuedEvents ?? [],
    macroCycle: raw.macroCycle ?? v62Defaults.macroCycle,
    survivedCrashCount: raw.survivedCrashCount ?? 0,
    pendingStoryArcs: raw.pendingStoryArcs ?? [],
    completedStoryArcKeys: raw.completedStoryArcKeys ?? [],
    dynastyHistory: raw.dynastyHistory ?? [],
    auctionVault: raw.auctionVault ?? [],
    auctionsWonCount: raw.auctionsWonCount ?? 0,
    completedQuestIds: raw.completedQuestIds ?? [],
    originBlueprint: raw.originBlueprint ?? {
      fullName: raw.fullName,
      gender: raw.gender ?? 'male',
      hometown: raw.hometown ?? 'Hà Nội',
      familyWealth: raw.familyWealth ?? 'middle',
      talent: raw.talent ?? 'scholar',
      isBornRoyal: Boolean(raw.isBornRoyal),
    },
  };
}

export function evaluateChallenges(state: LifeState, rng: RNG = Math.random): LifeState {
  const netWorth = computeFullNetWorth(state);
  const done = new Set<string>(state.completedChallengeIds);
  const newlyUnlocked: string[] = [];

  if (
    !done.has('rags_to_riches') &&
    state.familyWealth === 'poor' &&
    state.criminalRecord === 0 &&
    netWorth >= 20_000_000_000
  ) {
    done.add('rags_to_riches');
    newlyUnlocked.push('rags_to_riches');
  }

  if (
    !done.has('crimson_dragon_boss') &&
    state.mafia?.rankIndex === 3 &&
    state.escapedPrisonCount >= 1
  ) {
    done.add('crimson_dragon_boss');
    newlyUnlocked.push('crimson_dragon_boss');
  }

  if (
    !done.has('unicorn_founder') &&
    state.maxBusinessSaleProceeds >= 10_000_000_000
  ) {
    done.add('unicorn_founder');
    newlyUnlocked.push('unicorn_founder');
  }

  if (
    !done.has('national_idol') &&
    state.fame >= 90 &&
    state.socialFollowers >= 1_000_000 &&
    state.booksWritten >= 1
  ) {
    done.add('national_idol');
    newlyUnlocked.push('national_idol');
  }

  if (
    !done.has('dynasty_collector') &&
    (state.generation >= 2 || state.age >= 90) &&
    state.heirlooms.length >= 2
  ) {
    done.add('dynasty_collector');
    newlyUnlocked.push('dynasty_collector');
  }

  if (newlyUnlocked.length === 0) return state;

  let logs = state.logs;
  for (const cid of newlyUnlocked) {
    const ch = LIFE_CHALLENGES.find((c) => c.id === cid);
    if (ch) {
      logs = pushLog(
        logs,
        state.age,
        `🏆 HOÀN THÀNH THỬ THÁCH HUYỀN THOẠI: "${ch.title}" — ${ch.description}`,
        'fame',
        'Cúp Thử Thách',
        rng,
      );
    }
  }

  const firstCh = LIFE_CHALLENGES.find((c) => c.id === newlyUnlocked[0]);
  return {
    ...state,
    completedChallengeIds: Array.from(done),
    logs,
    lastOutcomeToast: firstCh
      ? {
          title: `🏆 Đạt Cúp: ${firstCh.title}!`,
          text: firstCh.description,
          tone: 'good',
        }
      : state.lastOutcomeToast,
  };
}

// ======================== 1. PETS & EXOTIC ANIMALS ========================

export function adoptPet(
  state: LifeState,
  catalogId: string,
  customName?: string,
  rng: RNG = Math.random,
): LifeState {
  if (state.age < 10 || state.inPrison) return state;
  const livingPets = state.pets.filter((p) => p.alive);
  if (livingPets.length >= 5) {
    return {
      ...state,
      lastOutcomeToast: {
        title: 'Nhà đã kín thú cưng',
        text: 'Bạn chỉ có thể nuôi tối đa 5 bé thú cưng cùng lúc để đảm bảo chăm sóc chu đáo!',
        tone: 'neutral',
      },
    };
  }

  const item = PET_CATALOG.find((p) => p.id === catalogId);
  if (!item) return state;
  if (state.cash < item.price) {
    return {
      ...state,
      lastOutcomeToast: {
        title: 'Chưa đủ chi phí đón bé',
        text: `Cần ${formatVND(item.price)} để nhận nuôi ${item.species}.`,
        tone: 'bad',
      },
    };
  }

  if (item.illegalRisk && rng() < item.illegalRisk) {
    const fine = 35_000_000;
    return {
      ...state,
      cash: state.cash - fine,
      karma: clamp(state.karma - 12),
      logs: pushLog(
        state.logs,
        state.age,
        `Mua thú quý hiếm (${item.species}) ở chợ đen bị Kiểm lâm bắt quả tang, tịch thu tang vật và phạt hành chính ${formatVND(fine)}!`,
        'crime',
        'Bị phạt',
        rng,
      ),
      lastOutcomeToast: {
        title: 'Kiểm lâm ập vào!',
        text: `Giao dịch thú hoang dã bất hợp pháp bị phạt ${formatVND(fine)}!`,
        tone: 'bad',
      },
    };
  }

  const petName =
    customName?.trim() ||
    DEFAULT_PET_NAMES[randInt(0, DEFAULT_PET_NAMES.length - 1, rng)];

  const newPet: PetItem = {
    uid: makeId('pet', rng),
    catalogId: item.id,
    name: petName,
    species: item.species,
    emoji: item.emoji,
    source: item.source,
    age: randInt(0, 2, rng),
    maxLifespan: item.maxLifespan,
    health: randInt(78, 98, rng),
    happiness: randInt(75, 95, rng),
    relationship: randInt(68, 90, rng),
    craziness: randInt(item.crazinessRange[0], item.crazinessRange[1], rng),
    annualUpkeep: item.annualUpkeep,
    alive: true,
  };

  return {
    ...state,
    cash: state.cash - item.price,
    happiness: clamp(state.happiness + 12),
    karma: clamp(state.karma + (item.source === 'shelter' ? 10 : 2)),
    pets: [...state.pets, newPet],
    logs: pushLog(
      state.logs,
      state.age,
      `Đón bé ${item.emoji} ${petName} (${item.species}) về nhà nuôi dưỡng (-${formatVND(item.price)}).`,
      'family',
      'Thú cưng mới',
      rng,
    ),
    lastOutcomeToast: {
      title: `Chào đón bé ${petName}!`,
      text: `${item.species} đã trở thành thành viên mới của gia đình!`,
      tone: 'good',
    },
  };
}

export function interactWithPet(
  state: LifeState,
  petUid: string,
  action: 'feed' | 'walk' | 'vet' | 'release',
  rng: RNG = Math.random,
): LifeState {
  const pet = state.pets.find((p) => p.uid === petUid && p.alive);
  if (!pet || state.inPrison) return state;

  if (action === 'release') {
    return {
      ...state,
      happiness: clamp(state.happiness - 8),
      pets: state.pets.filter((p) => p.uid !== petUid),
      logs: pushLog(
        state.logs,
        state.age,
        `Gửi tặng lại bé ${pet.name} (${pet.species}) cho trung tâm bảo tồn chăm sóc.`,
        'family',
        undefined,
        rng,
      ),
      lastOutcomeToast: {
        title: `Tạm biệt ${pet.name}`,
        text: 'Đã bàn giao thú cưng cho người nuôi mới.',
        tone: 'neutral',
      },
    };
  }

  const key = `pet_${petUid}_${action}`;
  if (state.actionsTakenThisYear.includes(key)) {
    return {
      ...state,
      lastOutcomeToast: {
        title: 'Đã chăm sóc năm nay',
        text: `Bạn đã thực hiện hoạt động này với bé ${pet.name} trong năm nay rồi!`,
        tone: 'neutral',
      },
    };
  }

  if (action === 'vet') {
    const vetFee = 3_500_000;
    if (state.cash < vetFee) {
      return {
        ...state,
        lastOutcomeToast: {
          title: 'Không đủ tiền khám Thú y',
          text: `Cần ${formatVND(vetFee)} đưa ${pet.name} đi tiêm phòng tổng quát.`,
          tone: 'bad',
        },
      };
    }
    return {
      ...state,
      cash: state.cash - vetFee,
      actionsTakenThisYear: [...state.actionsTakenThisYear, key],
      pets: state.pets.map((p) =>
        p.uid === petUid
          ? { ...p, health: clamp(p.health + 26), happiness: clamp(p.happiness + 8) }
          : p,
      ),
      logs: pushLog(
        state.logs,
        state.age,
        `Đưa ${pet.emoji} ${pet.name} đi phòng khám Thú y tiêm dưỡng chất khỏe khoắn (-${formatVND(vetFee)}).`,
        'family',
        undefined,
        rng,
      ),
      lastOutcomeToast: {
        title: `${pet.name} khỏe re!`,
        text: 'Sức khỏe thú cưng hồi phục +26%!',
        tone: 'good',
      },
    };
  }

  if (action === 'walk') {
    if (pet.craziness >= 78 && rng() < 0.22) {
      return {
        ...state,
        health: clamp(state.health - 7),
        happiness: clamp(state.happiness - 6),
        actionsTakenThisYear: [...state.actionsTakenThisYear, key],
        logs: pushLog(
          state.logs,
          state.age,
          `Đang chơi đùa thì ${pet.emoji} ${pet.name} nổi tính hoang dã cào xước tay bạn chảy máu!`,
          'health',
          undefined,
          rng,
        ),
        lastOutcomeToast: {
          title: 'Thú dữ nổi quạu!',
          text: `${pet.name} cào trúng tay bạn (-7% Sức khỏe)!`,
          tone: 'bad',
        },
      };
    }

    return {
      ...state,
      happiness: clamp(state.happiness + 7),
      health: clamp(state.health + 3),
      stress: clamp(state.stress - 6),
      actionsTakenThisYear: [...state.actionsTakenThisYear, key],
      pets: state.pets.map((p) =>
        p.uid === petUid
          ? {
              ...p,
              happiness: clamp(p.happiness + 14),
              relationship: clamp(p.relationship + 10),
            }
          : p,
      ),
      logs: pushLog(
        state.logs,
        state.age,
        `Dắt ${pet.emoji} ${pet.name} đi dạo công viên hóng mát, cả chủ lẫn thú đều vui phơi phới!`,
        'family',
        undefined,
        rng,
      ),
      lastOutcomeToast: {
        title: `Đi dạo cùng ${pet.name}`,
        text: 'Hạnh phúc +7, giảm Stress, tình cảm gắn kết!',
        tone: 'good',
      },
    };
  }

  // feed & bathe
  const treatCost = 500_000;
  return {
    ...state,
    cash: state.cash - (state.cash >= treatCost ? treatCost : 0),
    happiness: clamp(state.happiness + 5),
    actionsTakenThisYear: [...state.actionsTakenThisYear, key],
    pets: state.pets.map((p) =>
      p.uid === petUid
        ? {
            ...p,
            health: clamp(p.health + 8),
            happiness: clamp(p.happiness + 12),
            relationship: clamp(p.relationship + 9),
          }
        : p,
    ),
    logs: pushLog(
      state.logs,
      state.age,
      `Tắm gội thơm phức và thưởng pate thượng hạng cho ${pet.emoji} ${pet.name}.`,
      'family',
      undefined,
      rng,
    ),
    lastOutcomeToast: {
      title: `${pet.name} quấn quýt!`,
      text: 'Độ thân thiết thú cưng +9%, Hạnh phúc +5!',
      tone: 'good',
    },
  };
}

export function tickPetsAnnual(state: LifeState, rng: RNG): LifeState {
  if (state.pets.length === 0) return state;
  let logs = state.logs;
  let cash = state.cash;
  let happiness = state.happiness;

  const updatedPets = state.pets.map((pet) => {
    if (!pet.alive) return pet;
    const nextAge = pet.age + 1;
    cash -= pet.annualUpkeep;
    happiness = clamp(happiness + 2);

    const nextHealth = clamp(pet.health - (nextAge > pet.maxLifespan * 0.7 ? randInt(8, 16, rng) : randInt(1, 5, rng)));
    if (nextAge >= pet.maxLifespan + randInt(-2, 2, rng) || nextHealth <= 0) {
      happiness = clamp(happiness - 14);
      logs = pushLog(
        logs,
        state.age,
        `Bé thú cưng ${pet.emoji} ${pet.name} (${pet.species}) đã qua đời vì tuổi già ở mốc ${nextAge} năm gắn bó cùng gia đình.`,
        'family',
        'Tạm biệt thú cưng',
        rng,
      );
      return { ...pet, age: nextAge, health: 0, alive: false };
    }

    return {
      ...pet,
      age: nextAge,
      health: nextHealth,
      happiness: clamp(pet.happiness - 3),
    };
  });

  return {
    ...state,
    cash,
    happiness,
    pets: updatedPets.filter((p) => p.alive),
    logs,
  };
}

// ======================== 2. BUSINESS / CEO EXPANSION ========================

export function startPlayerBusiness(
  state: LifeState,
  industryId: string,
  customCompanyName?: string,
  rng: RNG = Math.random,
): LifeState {
  if (state.age < 18 || state.inPrison) return state;
  if (state.business) {
    return {
      ...state,
      lastOutcomeToast: {
        title: 'Đang điều hành doanh nghiệp',
        text: 'Hãy bán hoặc giải thể công ty hiện tại trước khi mở tập đoàn mới!',
        tone: 'bad',
      },
    };
  }

  const ind = BUSINESS_INDUSTRIES.find((b) => b.id === industryId);
  if (!ind) return state;
  if (state.cash < ind.startupCapital) {
    return {
      ...state,
      lastOutcomeToast: {
        title: 'Thiếu vốn điều lệ',
        text: `Cần ${formatVND(ind.startupCapital)} để khai trương ${ind.name}.`,
        tone: 'bad',
      },
    };
  }

  const companyName =
    customCompanyName?.trim() ||
    `${state.dynastyName.replace('Gia tộc họ ', '')} ${ind.name.split(' ').slice(0, 2).join(' ')} Group`;

  return {
    ...state,
    cash: state.cash - ind.startupCapital,
    job: null,
    military: null,
    isRetired: false,
    highestTitle: `Nhà sáng lập & CEO ${companyName}`,
    business: {
      uid: makeId('biz', rng),
      industryId: ind.id,
      companyName,
      emoji: ind.emoji,
      branches: 1,
      pricing: 'balanced',
      marketingLevel: 2,
      productQuality: randInt(68, 85, rng),
      brandReputation: 65,
      yearsActive: 0,
      lastYearRevenue: 0,
      lastYearProfit: 0,
      valuation: ind.startupCapital,
      totalInvested: ind.startupCapital,
      supplierTier: 'standard',
      productionMode: 'normal',
      automationLevel: 0,
      employeeMorale: 78,
      isPublicIPO: false,
      globalExportOpen: false,
      big4Audited: false,
    },
    logs: pushLog(
      state.logs,
      state.age,
      `Cắt băng khánh thành doanh nghiệp riêng "${companyName}" (${ind.name}) với số vốn ${formatVND(ind.startupCapital)}!`,
      'career',
      'Khởi nghiệp CEO',
      rng,
    ),
    lastOutcomeToast: {
      title: 'Lên chức Chủ tịch / CEO!',
      text: `Đã sáng lập ${companyName}! Hãy điều chỉnh chiến lược và mở rộng chuỗi chi nhánh!`,
      tone: 'good',
    },
  };
}

export function setBusinessPricing(state: LifeState, pricing: PricingStrategy): LifeState {
  if (!state.business) return state;
  return {
    ...state,
    business: { ...state.business, pricing },
  };
}

export function cycleBusinessMarketing(state: LifeState): LifeState {
  if (!state.business) return state;
  const nextLvl = state.business.marketingLevel >= 3 ? 1 : state.business.marketingLevel + 1;
  return {
    ...state,
    business: { ...state.business, marketingLevel: nextLvl },
  };
}

export function expandBusinessBranch(state: LifeState, rng: RNG = Math.random): LifeState {
  const biz = state.business;
  if (!biz || state.inPrison) return state;
  const ind = BUSINESS_INDUSTRIES.find((i) => i.id === biz.industryId);
  if (!ind) return state;

  if (state.cash < ind.branchCost) {
    return {
      ...state,
      lastOutcomeToast: {
        title: 'Thiếu vốn mở cơ sở mới',
        text: `Cần ${formatVND(ind.branchCost)} để khai trương chi nhánh thứ ${biz.branches + 1}.`,
        tone: 'bad',
      },
    };
  }

  const updatedBranches = biz.branches + 1;
  return {
    ...state,
    cash: state.cash - ind.branchCost,
    business: {
      ...biz,
      branches: updatedBranches,
      totalInvested: biz.totalInvested + ind.branchCost,
      valuation: biz.valuation + Math.round(ind.branchCost * 0.95),
    },
    logs: pushLog(
      state.logs,
      state.age,
      `Khai trương cơ sở thứ ${updatedBranches} của ${biz.companyName} (-${formatVND(ind.branchCost)}).`,
      'career',
      'Mở rộng chuỗi',
      rng,
    ),
    lastOutcomeToast: {
      title: `Cơ sở #${updatedBranches} đi vào hoạt động!`,
      text: `Quy mô ${biz.companyName} tăng lên ${updatedBranches} chi nhánh!`,
      tone: 'good',
    },
  };
}

export function launchBusinessProduct(state: LifeState, rng: RNG = Math.random): LifeState {
  const biz = state.business;
  if (!biz || state.inPrison) return state;
  if (state.actionsTakenThisYear.includes('biz_rnd')) {
    return {
      ...state,
      lastOutcomeToast: {
        title: 'Đang chạy chiến dịch R&D',
        text: 'Mỗi năm chỉ nên ra mắt một dòng sản phẩm chủ lực mới!',
        tone: 'neutral',
      },
    };
  }

  const ind = BUSINESS_INDUSTRIES.find((i) => i.id === biz.industryId);
  const rndCost = Math.round((ind?.branchCost ?? 200_000_000) * 0.4);
  if (state.cash < rndCost) {
    return {
      ...state,
      lastOutcomeToast: {
        title: 'Thiếu ngân sách R&D',
        text: `Cần ${formatVND(rndCost)} để nghiên cứu tung sản phẩm mới.`,
        tone: 'bad',
      },
    };
  }

  const hit = rng() < 0.65 + (state.smarts / 100) * 0.22;
  const qualDelta = hit ? randInt(8, 16, rng) : -4;
  const repDelta = hit ? randInt(7, 14, rng) : -5;

  return {
    ...state,
    cash: state.cash - rndCost,
    actionsTakenThisYear: [...state.actionsTakenThisYear, 'biz_rnd'],
    business: {
      ...biz,
      productQuality: clamp(biz.productQuality + qualDelta),
      brandReputation: clamp(biz.brandReputation + repDelta),
      valuation: Math.max(50_000_000, Math.round(biz.valuation * (hit ? 1.18 : 0.95))),
    },
    logs: pushLog(
      state.logs,
      state.age,
      hit
        ? `Dòng sản phẩm mới của ${biz.companyName} cháy hàng trên toàn hệ thống! Định giá công ty tăng vọt!`
        : `Sản phẩm thử nghiệm của ${biz.companyName} bị khách chê nhạt nhòa, lỗ phí R&D ${formatVND(rndCost)}.`,
      'career',
      hit ? 'Sản phẩm Hit' : undefined,
      rng,
    ),
    lastOutcomeToast: {
      title: hit ? 'Sản phẩm cháy hàng!' : 'Sản phẩm kém nhiệt',
      text: hit
        ? 'Chất lượng & Uy tín thương hiệu bứt phá mạnh (+18% Định giá)!'
        : 'Thị trường phản ứng lạnh nhạt với mẫu mới.',
      tone: hit ? 'good' : 'bad',
    },
  };
}

export function sellPlayerBusiness(state: LifeState, rng: RNG = Math.random): LifeState {
  const biz = state.business;
  if (!biz) return state;

  const mult = state.talent === 'tycoon' ? 1.1 : 1.0;
  const saleProceeds = Math.round(biz.valuation * mult);
  const netGain = saleProceeds - biz.totalInvested;

  const updated: LifeState = {
    ...state,
    cash: state.cash + saleProceeds,
    totalEarned: netGain > 0 ? state.totalEarned + netGain : state.totalEarned,
    maxBusinessSaleProceeds: Math.max(state.maxBusinessSaleProceeds, saleProceeds),
    business: null,
    happiness: clamp(state.happiness + 18),
    fame: clamp(state.fame + (saleProceeds >= 5_000_000_000 ? 15 : 5)),
    logs: pushLog(
      state.logs,
      state.age,
      `Thương vụ M&A chấn động: Chuyển nhượng toàn bộ cổ phần ${biz.companyName} thu về ${formatVND(saleProceeds)} (${netGain >= 0 ? `Lãi ròng +${formatVND(netGain)}` : `Lỗ ${formatVND(netGain)}`})!`,
      'money',
      'M&A Exit',
      rng,
    ),
    lastOutcomeToast: {
      title: 'Chốt thương vụ M&A!',
      text: `Bán ${biz.companyName} thu về tiền tươi ${formatVND(saleProceeds)}!`,
      tone: 'good',
    },
  };

  return evaluateChallenges(updated, rng);
}

export function tickBusinessAnnual(state: LifeState, rng: RNG): LifeState {
  const biz = state.business;
  if (!biz || state.inPrison) return state;

  const ind = BUSINESS_INDUSTRIES.find((i) => i.id === biz.industryId);
  if (!ind) return state;

  const supplier = biz.supplierTier ?? 'standard';
  const prodMode = biz.productionMode ?? 'normal';
  const autoLvl = biz.automationLevel ?? 0;
  const morale = biz.employeeMorale ?? 75;
  const isIPO = biz.isPublicIPO ?? false;
  const hasExport = biz.globalExportOpen ?? false;
  const hasBig4 = biz.big4Audited ?? false;

  const pricingRevMult =
    biz.pricing === 'premium'
      ? biz.productQuality >= 75
        ? 1.24
        : 0.82
      : biz.pricing === 'budget'
        ? 0.92
        : 1.06;

  const supplierCostMult = supplier === 'cheap' ? 0.86 : supplier === 'imported' ? 1.14 : 1.0;
  const prodRevMult = prodMode === 'overdrive' ? 1.26 : prodMode === 'conservative' ? 0.85 : 1.0;
  const prodCostMult = prodMode === 'overdrive' ? 1.18 : prodMode === 'conservative' ? 0.82 : 1.0;
  const autoCostMult = 1 - autoLvl * 0.05; // Up to -25% operating cost!
  const moraleRevMult = 0.82 + (morale / 100) * 0.34;
  const exportRevMult = hasExport ? 1.24 : 1.0;

  const mktRevMult = 0.88 + biz.marketingLevel * 0.12;
  const mktExtraCost = ind.operatingCostPerBranch * (biz.marketingLevel - 1) * 0.14;
  const qualityMult = 0.72 + (biz.productQuality / 100) * 0.55;
  const smartsBonus = 0.92 + (state.smarts / 100) * 0.22;
  const macroCycleMult = getActiveMacroCycle(state).businessRevMult;
  const macroSwing = (1 + (rng() * 2 - 0.88) * ind.volatility) * macroCycleMult;

  const revenue = Math.round(
    biz.branches *
      ind.baseRevenuePerBranch *
      pricingRevMult *
      prodRevMult *
      moraleRevMult *
      exportRevMult *
      mktRevMult *
      qualityMult *
      smartsBonus *
      macroSwing,
  );
  const totalCost = Math.round(
    biz.branches *
      (ind.operatingCostPerBranch * supplierCostMult * prodCostMult * autoCostMult + mktExtraCost),
  );
  const profit = revenue - totalCost;
  const taxKeepRate = hasBig4 ? 0.87 : 0.8;
  const afterTaxProfit = profit > 0 ? Math.round(profit * taxKeepRate) : profit;

  const peMultiple = isIPO ? 5.8 : 4.3;
  const fundamentalValuation = Math.max(
    Math.round(ind.startupCapital * 0.35),
    Math.round(
      biz.branches * ind.branchCost * (isIPO ? 1.25 : 0.95) +
        Math.max(0, afterTaxProfit) * peMultiple,
    ),
  );
  // Preserve strategic M&A / IPO / CEO decision valuation gains when business is healthy!
  const newValuation =
    afterTaxProfit >= 0
      ? Math.max(fundamentalValuation, Math.round(biz.valuation * 1.03))
      : Math.max(Math.round(ind.startupCapital * 0.35), Math.round((fundamentalValuation + biz.valuation * 0.82) / 2));

  const nextMorale = clamp(
    morale + (prodMode === 'overdrive' ? -6 : 1) + (afterTaxProfit > 0 ? 2 : -5),
  );
  const nextQuality = clamp(
    biz.productQuality + (supplier === 'cheap' ? -2 : supplier === 'imported' ? 2 : 0),
  );

  return {
    ...state,
    cash: state.cash + afterTaxProfit,
    totalEarned: afterTaxProfit > 0 ? state.totalEarned + afterTaxProfit : state.totalEarned,
    stress: clamp(state.stress + 8),
    yearsWorkedTotal: state.yearsWorkedTotal + 1,
    business: {
      ...biz,
      yearsActive: biz.yearsActive + 1,
      lastYearRevenue: revenue,
      lastYearProfit: afterTaxProfit,
      valuation: newValuation,
      productQuality: nextQuality,
      employeeMorale: nextMorale,
      brandReputation: clamp(biz.brandReputation + (afterTaxProfit > 0 ? 3 : -4)),
    },
    logs: pushLog(
      state.logs,
      state.age,
      `Báo cáo tài chính ${biz.companyName} (${biz.branches} cơ sở): Doanh thu ${formatVND(revenue)}, ${afterTaxProfit >= 0 ? `Lợi nhuận sau thuế +${formatVND(afterTaxProfit)}` : `Lỗ ròng ${formatVND(afterTaxProfit)}`}.`,
      'career',
      afterTaxProfit > 0 ? 'Lãi doanh nghiệp' : 'Kinh doanh lỗ',
      rng,
    ),
  };
}

// ======================== 3. MILITARY & MINESWEEPER DEPLOYMENT ========================

export function enlistMilitary(
  state: LifeState,
  branchId: MilitaryBranchId,
  rng: RNG = Math.random,
): LifeState {
  if (state.age < 18 || state.age > 36 || state.inPrison) {
    return {
      ...state,
      lastOutcomeToast: {
        title: 'Ngoài độ tuổi nhập ngũ',
        text: 'Quân đội tuyển quân chuyên nghiệp trong độ tuổi 18 – 36.',
        tone: 'bad',
      },
    };
  }
  if (state.criminalRecord > 0) {
    return {
      ...state,
      lastOutcomeToast: {
        title: 'Lý lịch không đạt chuẩn',
        text: 'Hồ sơ có án tích hình sự không thể tuyển vào lực lượng vũ trang!',
        tone: 'bad',
      },
    };
  }
  if (state.health < 60) {
    return {
      ...state,
      lastOutcomeToast: {
        title: 'Chưa đạt sức khỏe loại 1-2',
        text: 'Cần Sức khỏe tối thiểu 60% để vượt qua vòng khám tuyển nghĩa vụ!',
        tone: 'bad',
      },
    };
  }

  const branch = MILITARY_BRANCHES[branchId];
  const hasOfficerDegree = state.degrees.length > 0;
  const startRankIdx = hasOfficerDegree ? 2 : 0; // Officer Thiếu úy if university grad!
  const rank = MILITARY_RANKS[startRankIdx];
  const salary = Math.round(rank.baseSalary * branch.bonusPay);

  return {
    ...state,
    job: null,
    isRetired: false,
    education:
      state.education === 'university_enrolled' ? 'high_school' : state.education,
    highestTitle: `${rank.title} (${branch.name})`,
    military: {
      branchId,
      branchName: branch.name,
      emoji: branch.emoji,
      rankIndex: startRankIdx,
      rankTitle: rank.title,
      salary,
      yearsServed: 0,
      medals: 0,
      deploymentsCompleted: 0,
      deployedThisYear: false,
    },
    logs: pushLog(
      state.logs,
      state.age,
      `Khoác quân phục tuyên thệ gia nhập ${branch.emoji} ${branch.name} với quân hàm ${rank.title} (${formatVND(salary)}/năm)!`,
      'career',
      'Nhập ngũ',
      rng,
    ),
    lastOutcomeToast: {
      title: `Gia nhập ${branch.name}!`,
      text: `Quân hàm khởi đầu: ${rank.title}. Sẵn sàng làm nhiệm vụ rà phá bom mìn lập công!`,
      tone: 'good',
    },
  };
}

export function completeMilitaryDeployment(
  state: LifeState,
  succeeded: boolean,
  rng: RNG = Math.random,
): LifeState {
  const mil = state.military;
  if (!mil) return state;

  if (succeeded) {
    const branch = MILITARY_BRANCHES[mil.branchId];
    const nextRankIdx = Math.min(MILITARY_RANKS.length - 1, mil.rankIndex + 1);
    const nextRank = MILITARY_RANKS[nextRankIdx];
    const bonusCash = 85_000_000;
    const newSalary = Math.round(nextRank.baseSalary * branch.bonusPay);

    return {
      ...state,
      cash: state.cash + bonusCash,
      totalEarned: state.totalEarned + bonusCash,
      fame: clamp(state.fame + 10),
      karma: clamp(state.karma + 15),
      happiness: clamp(state.happiness + 18),
      highestTitle: `${nextRank.title} (${mil.branchName})`,
      military: {
        ...mil,
        rankIndex: nextRankIdx,
        rankTitle: nextRank.title,
        salary: newSalary,
        medals: mil.medals + 1,
        deploymentsCompleted: mil.deploymentsCompleted + 1,
        deployedThisYear: true,
      },
      logs: pushLog(
        state.logs,
        state.age,
        `🎖️ Hoàn thành xuất sắc chiến dịch gỡ mìn! Được trao Huân chương Chiến công, thưởng nóng +${formatVND(bonusCash)} và thăng hàm vượt cấp lên ${nextRank.title}!`,
        'career',
        'Huân chương',
        rng,
      ),
      lastOutcomeToast: {
        title: 'Chiến công vang dội!',
        text: `Nhận Huân chương, +${formatVND(bonusCash)} và thăng quân hàm ${nextRank.title}!`,
        tone: 'good',
      },
    };
  }

  // Stepped on mine!
  const newHealth = state.health - 48;
  if (newHealth <= 0) {
    return {
      ...state,
      health: 0,
      alive: false,
      isVeteran: true,
      causeOfDeath: 'Anh dũng hy sinh khi làm nhiệm vụ rà phá bom mìn tại biên giới',
      logs: pushLog(
        state.logs,
        state.age,
        'Mìn phát nổ bất ngờ trong lúc làm nhiệm vụ! Bạn đã anh dũng hy sinh vì Tổ quốc.',
        'death',
        'Tổ quốc ghi công',
        rng,
      ),
    };
  }

  const allowance = 50_000_000;
  return {
    ...state,
    health: clamp(newHealth),
    happiness: clamp(state.happiness - 14),
    cash: state.cash + allowance,
    military: {
      ...mil,
      deployedThisYear: true,
    },
    logs: pushLog(
      state.logs,
      state.age,
      `Vướng mìn sát thương trên bãi tập! Bị thương nặng (-48% Sức khỏe), nhận trợ cấp thương binh ${formatVND(allowance)}.`,
      'health',
      'Thương tích',
      rng,
    ),
    lastOutcomeToast: {
      title: 'Trúng mìn chiến trường!',
      text: 'May mắn giữ được tính mạng (-48% Sức khỏe)! Hãy bồi bổ ngay!',
      tone: 'bad',
    },
  };
}

export function dischargeMilitary(state: LifeState, rng: RNG = Math.random): LifeState {
  const mil = state.military;
  if (!mil) return state;
  const veteran = mil.yearsServed >= 3 || mil.medals > 0;
  const pension = mil.yearsServed >= 12 ? Math.round(mil.salary * 0.55) : 0;

  return {
    ...state,
    military: null,
    isVeteran: state.isVeteran || veteran,
    isRetired: pension > 0 ? true : state.isRetired,
    pensionAnnual: state.pensionAnnual + pension,
    logs: pushLog(
      state.logs,
      state.age,
      `Xuất ngũ vinh quang sau ${mil.yearsServed} năm phục vụ tại ${mil.branchName} (${mil.medals} Huân chương)${pension > 0 ? `, hưởng chế độ hưu trí quân đội ${formatVND(pension)}/năm` : ''}.`,
      'career',
      'Xuất ngũ',
      rng,
    ),
    lastOutcomeToast: {
      title: 'Hoàn thành quân ngũ',
      text: veteran ? 'Bạn nhận danh hiệu Cựu chiến binh danh dự!' : 'Đã xuất ngũ trở về đời thường.',
      tone: 'good',
    },
  };
}

export function tickMilitaryAnnual(state: LifeState, rng: RNG): LifeState {
  const mil = state.military;
  if (!mil || state.inPrison) return state;

  const branch = MILITARY_BRANCHES[mil.branchId];
  const yearsServed = mil.yearsServed + 1;
  let rankIdx = mil.rankIndex;
  let rankTitle = mil.rankTitle;
  let salary = mil.salary;

  const curRankDef = MILITARY_RANKS[rankIdx];
  const nextRankDef = MILITARY_RANKS[rankIdx + 1];

  let promoted = false;
  if (nextRankDef && yearsServed >= (rankIdx + 1) * curRankDef.minYears) {
    rankIdx += 1;
    rankTitle = nextRankDef.title;
    salary = Math.round(nextRankDef.baseSalary * branch.bonusPay);
    promoted = true;
  }

  return {
    ...state,
    cash: state.cash + mil.salary,
    totalEarned: state.totalEarned + mil.salary,
    health: clamp(state.health + 2),
    yearsWorkedTotal: state.yearsWorkedTotal + 1,
    isVeteran: yearsServed >= 3 ? true : state.isVeteran,
    highestTitle: promoted ? `${rankTitle} (${mil.branchName})` : state.highestTitle,
    military: {
      ...mil,
      rankIndex: rankIdx,
      rankTitle,
      salary,
      yearsServed,
      deployedThisYear: false,
    },
    logs: pushLog(
      state.logs,
      state.age,
      promoted
        ? `Quân đội quyết định thăng quân hàm lên ${rankTitle}! Nhận phụ cấp & lương quân ngũ +${formatVND(mil.salary)}.`
        : `Phục vụ tại ${mil.branchName} (${rankTitle}), nhận lương quân ngũ +${formatVND(mil.salary)}.`,
      'career',
      promoted ? 'Thăng quân hàm' : undefined,
      rng,
    ),
  };
}

// ======================== 4. ATTIC HEIRLOOMS & WILLS ========================

export function searchAtticHeirloom(
  state: LifeState,
  rng: RNG = Math.random,
): { nextState: LifeState; found: HeirloomItem | null } {
  if (state.atticSearchedThisYear || state.inPrison) {
    return { nextState: state, found: null };
  }

  const roll = rng();
  const targetRarity =
    roll < 0.045 ? 'mythic' : roll < 0.19 ? 'epic' : roll < 0.5 ? 'rare' : 'common';

  const pool = HEIRLOOM_CATALOG.filter((h) => h.rarity === targetRarity);
  const picked = pool[randInt(0, pool.length - 1, rng)];

  const heirloom: HeirloomItem = {
    uid: makeId('hl', rng),
    catalogId: picked.id,
    name: picked.name,
    emoji: picked.emoji,
    rarity: picked.rarity,
    currentValue: picked.baseValue,
    condition: randInt(62, 98, rng),
    acquiredAge: state.age,
    generationsHeld: 1,
    lore: picked.lore,
  };

  const nextState = evaluateChallenges(
    {
      ...state,
      atticSearchedThisYear: true,
      happiness: clamp(state.happiness + (targetRarity === 'mythic' ? 30 : targetRarity === 'epic' ? 16 : 6)),
      heirlooms: [heirloom, ...state.heirlooms],
      logs: pushLog(
        state.logs,
        state.age,
        `Soi đèn pin lục gác xép bụi bặm, bất ngờ phát hiện kỷ vật [${targetRarity.toUpperCase()}]: ${picked.emoji} ${picked.name} (Định giá ${formatVND(picked.baseValue)})!`,
        'money',
        'Kỷ vật gia bảo',
        rng,
      ),
    },
    rng,
  );

  return { nextState, found: heirloom };
}

export function refurbishHeirloom(
  state: LifeState,
  uid: string,
  rng: RNG = Math.random,
): LifeState {
  const item = state.heirlooms.find((h) => h.uid === uid);
  if (!item || item.condition >= 98) return state;
  const cost = Math.max(200_000, Math.round(item.currentValue * 0.04));
  if (state.cash < cost) {
    return {
      ...state,
      lastOutcomeToast: {
        title: 'Thiếu phí phục chế',
        text: `Cần ${formatVND(cost)} thuê nghệ nhân phục chế bảo vật.`,
        tone: 'bad',
      },
    };
  }

  const boostedVal = Math.round(item.currentValue * 1.12);
  return {
    ...state,
    cash: state.cash - cost,
    heirlooms: state.heirlooms.map((h) =>
      h.uid === uid ? { ...h, condition: 100, currentValue: boostedVal } : h,
    ),
    logs: pushLog(
      state.logs,
      state.age,
      `Thuê nghệ nhân phục chế ${item.emoji} ${item.name} sáng bóng hoàn hảo, định giá tăng lên ${formatVND(boostedVal)}!`,
      'money',
      undefined,
      rng,
    ),
    lastOutcomeToast: {
      title: 'Phục chế hoàn mỹ!',
      text: `${item.name} tăng giá trị lên ${formatVND(boostedVal)}!`,
      tone: 'good',
    },
  };
}

export function sellHeirloom(
  state: LifeState,
  uid: string,
  rng: RNG = Math.random,
): LifeState {
  const item = state.heirlooms.find((h) => h.uid === uid);
  if (!item) return state;

  return {
    ...state,
    cash: state.cash + item.currentValue,
    totalEarned: state.totalEarned + item.currentValue,
    heirlooms: state.heirlooms.filter((h) => h.uid !== uid),
    logs: pushLog(
      state.logs,
      state.age,
      `Đưa ${item.emoji} ${item.name} lên sàn đấu giá cổ vật thu về ${formatVND(item.currentValue)}!`,
      'money',
      'Đấu giá kỷ vật',
      rng,
    ),
    lastOutcomeToast: {
      title: 'Đấu giá thành công!',
      text: `Thu về +${formatVND(item.currentValue)} từ ${item.name}!`,
      tone: 'good',
    },
  };
}

export function setPlayerWillPlan(
  state: LifeState,
  willPlan: WillPlan,
  rng: RNG = Math.random,
): LifeState {
  const karmaGain = willPlan.type === 'charity' ? 15 : 0;
  return {
    ...state,
    willPlan,
    karma: clamp(state.karma + karmaGain),
    logs: pushLog(
      state.logs,
      state.age,
      `Lập bản Di chúc công chứng mới xác định phương thức phân chia gia sản thừa kế.`,
      'family',
      'Lập di chúc',
      rng,
    ),
    lastOutcomeToast: {
      title: 'Đã công chứng Di chúc',
      text: 'Ý nguyện thừa kế của bạn đã được văn phòng luật sư niêm phong bảo mật!',
      tone: 'good',
    },
  };
}

export function tickHeirloomsAnnual(state: LifeState): LifeState {
  if (state.heirlooms.length === 0) return state;
  return {
    ...state,
    heirlooms: state.heirlooms.map((h) => {
      const cat = HEIRLOOM_CATALOG.find((c) => c.id === h.catalogId);
      const rate = cat?.appreciationRate ?? 0.04;
      return {
        ...h,
        currentValue: Math.round(h.currentValue * (1 + rate)),
        condition: clamp(h.condition - 1, 25, 100),
      };
    }),
  };
}

// ======================== 5. CASINO, HORSE RACING, NIGHTCLUB & REHAB ========================

export function settleBlackjackHand(
  state: LifeState,
  betAmount: number,
  netProfitDelta: number,
  summary: string,
  rng: RNG = Math.random,
): LifeState {
  const gotAddicted =
    !state.addictions.includes('gambling') && betAmount >= 10_000_000 && rng() < 0.1;

  const addictions = gotAddicted
    ? [...state.addictions, 'gambling' as const]
    : state.addictions;

  let logs = pushLog(
    state.logs,
    state.age,
    `Sòng bạc Xì Dách (Blackjack): ${summary} (${netProfitDelta >= 0 ? `+${formatVND(netProfitDelta)}` : formatVND(netProfitDelta)}).`,
    'money',
    netProfitDelta >= 50_000_000 ? 'Thần bài' : undefined,
    rng,
  );

  if (gotAddicted) {
    logs = pushLog(
      logs,
      state.age,
      '⚠️ Máu đỏ đen ngấm vào người — bạn đã mắc chứng Nghiện Cờ Bạc! Hãy đi Cai nghiện sớm kẻo tán gia bại sản.',
      'health',
      'Nghiện cờ bạc',
      rng,
    );
  }

  return {
    ...state,
    cash: state.cash + netProfitDelta,
    totalEarned: netProfitDelta > 0 ? state.totalEarned + netProfitDelta : state.totalEarned,
    totalGambled: state.totalGambled + betAmount,
    happiness: clamp(state.happiness + (netProfitDelta > 0 ? 10 : netProfitDelta < 0 ? -8 : 0)),
    addictions,
    logs,
    lastOutcomeToast: {
      title: netProfitDelta > 0 ? 'Thắng bàn Xì Dách!' : netProfitDelta < 0 ? 'Nhà cái hốt bạc' : 'Hòa tiền cược',
      text: `${summary} (${netProfitDelta >= 0 ? `+${formatVND(netProfitDelta)}` : formatVND(netProfitDelta)})`,
      tone: netProfitDelta > 0 ? 'good' : netProfitDelta < 0 ? 'bad' : 'neutral',
    },
  };
}

export function betHorseRace(
  state: LifeState,
  betAmount: number,
  horseIdx: number,
  rng: RNG = Math.random,
): LifeState {
  if (state.age < 18 || state.inPrison) return state;
  if (state.cash < betAmount) {
    return {
      ...state,
      lastOutcomeToast: {
        title: 'Không đủ tiền đặt cược',
        text: `Cần ${formatVND(betAmount)} vào cửa trường đua!`,
        tone: 'bad',
      },
    };
  }

  const horses = [
    { name: 'Xích Thố Tia Chớp', mult: 2, weight: 0.44 },
    { name: 'Phi Vân Chiến Mã', mult: 3, weight: 0.3 },
    { name: 'Bão Đêm Thảo Nguyên', mult: 5, weight: 0.18 },
    { name: 'Chú Ngựa Ô Kỳ Diệu', mult: 10, weight: 0.08 },
  ];

  let roll = rng();
  let winnerIdx = 0;
  for (let i = 0; i < horses.length; i++) {
    roll -= horses[i].weight;
    if (roll <= 0) {
      winnerIdx = i;
      break;
    }
  }

  const won = winnerIdx === horseIdx;
  const chosen = horses[horseIdx] ?? horses[0];
  const winner = horses[winnerIdx];
  const netDelta = won ? betAmount * (chosen.mult - 1) : -betAmount;

  return {
    ...state,
    cash: state.cash + netDelta,
    totalEarned: netDelta > 0 ? state.totalEarned + netDelta : state.totalEarned,
    totalGambled: state.totalGambled + betAmount,
    happiness: clamp(state.happiness + (won ? 16 : -6)),
    logs: pushLog(
      state.logs,
      state.age,
      won
        ? `🐎 Trường đua dậy sóng! "${chosen.name}" bứt tốc cán đích số 1 (x${chosen.mult}), bạn thắng ròng +${formatVND(netDelta)}!`
        : `Trường đua ngựa: "${winner.name}" về nhất, ngựa bạn chọn hụt hơi phút cuối (${formatVND(netDelta)}).`,
      'money',
      won ? `Thắng x${chosen.mult}` : undefined,
      rng,
    ),
    lastOutcomeToast: {
      title: won ? `Ngựa về nhất x${chosen.mult}!` : 'Trật kèo đua ngựa',
      text: won
        ? `"${chosen.name}" mang về cho bạn +${formatVND(netDelta)}!`
        : `"${winner.name}" đã về đích đầu tiên.`,
      tone: won ? 'good' : 'bad',
    },
  };
}

export function visitNightclub(state: LifeState, rng: RNG = Math.random): LifeState {
  if (state.age < 18 || state.inPrison) return state;
  const cost = 2_500_000;
  if (state.cash < cost) {
    return {
      ...state,
      lastOutcomeToast: { title: 'Thiếu tiền mở bàn Bar', text: `Cần ${formatVND(cost)}.`, tone: 'bad' },
    };
  }

  const roll = rng();
  const gotAlcohol = !state.addictions.includes('alcohol') && rng() < 0.09;
  const addictions = gotAlcohol
    ? [...state.addictions, 'alcohol' as const]
    : state.addictions;

  if (roll < 0.35) {
    const fGender: Gender = state.gender === 'male' ? 'female' : 'male';
    const newFriendName = generateVietnameseName(fGender, rng);
    return {
      ...state,
      cash: state.cash - cost,
      happiness: clamp(state.happiness + 14),
      stress: clamp(state.stress - 12),
      addictions,
      relationships: [
        ...state.relationships,
        {
          id: makeId('rel', rng),
          name: newFriendName,
          gender: fGender,
          role: 'friend',
          age: Math.max(18, state.age + randInt(-4, 4, rng)),
          alive: true,
          relationship: randInt(72, 92, rng),
          looks: randInt(68, 98, rng),
          smarts: randInt(50, 90, rng),
          wealth: randInt(50, 96, rng),
          craziness: randInt(30, 80, rng),
          occupation: 'Dân chơi Phố Đêm',
          yearsKnown: 1,
        },
      ],
      logs: pushLog(
        state.logs,
        state.age,
        `Quẩy hết mình tại Lounge nhạc sống, kết giao tâm đầu ý hợp với ${newFriendName}!`,
        'love',
        undefined,
        rng,
      ),
      lastOutcomeToast: {
        title: 'Đêm nhạc bùng nổ!',
        text: `Vừa xả sạch Stress vừa quen thêm bạn mới ${newFriendName}!`,
        tone: 'good',
      },
    };
  }

  return {
    ...state,
    cash: state.cash - cost,
    happiness: clamp(state.happiness + 9),
    health: clamp(state.health - 3),
    stress: clamp(state.stress - 10),
    addictions,
    logs: pushLog(
      state.logs,
      state.age,
      gotAlcohol
        ? 'Quẩy Bar thâu đêm suốt sáng quá đà — bạn bắt đầu mắc chứng Nghiện Rượu Bia!'
        : 'Đêm nhạc sôi động tại Club giúp xả bớt căng thẳng thường nhật.',
      gotAlcohol ? 'health' : 'age',
      gotAlcohol ? 'Nghiện rượu' : undefined,
      rng,
    ),
    lastOutcomeToast: {
      title: gotAlcohol ? 'Mắc chứng Nghiện Rượu Bia!' : 'Xả hơi phố đêm',
      text: gotAlcohol
        ? 'Hãy tới Trung tâm Cai nghiện để phục hồi sức khỏe!'
        : 'Hạnh phúc +9, Áp lực -10!',
      tone: gotAlcohol ? 'bad' : 'good',
    },
  };
}

export function attendRehabCenter(state: LifeState, rng: RNG = Math.random): LifeState {
  if (state.addictions.length === 0) return state;
  const cost = 18_000_000;
  if (state.cash < cost) {
    return {
      ...state,
      lastOutcomeToast: {
        title: 'Không đủ viện phí Cai nghiện',
        text: `Cần ${formatVND(cost)} đăng ký khóa trị liệu phục hồi toàn diện.`,
        tone: 'bad',
      },
    };
  }

  return {
    ...state,
    cash: state.cash - cost,
    addictions: [],
    health: clamp(state.health + 12),
    happiness: clamp(state.happiness + 10),
    stress: clamp(state.stress - 15),
    logs: pushLog(
      state.logs,
      state.age,
      `Hoàn thành khóa trị liệu tại Trung tâm Phục hồi Tâm lý (-${formatVND(cost)}), cắt đứt hoàn toàn mọi cơn nghiện!`,
      'health',
      'Cai nghiện thành công',
      rng,
    ),
    lastOutcomeToast: {
      title: 'Làm lại cuộc đời!',
      text: 'Bạn đã cai nghiện thành công 100%, tinh thần và thể chất sảng khoái!',
      tone: 'good',
    },
  };
}

// ======================== 6. CLUBS, MARTIAL ARTS, LICENSE & EMIGRATION ========================

export function joinSchoolClub(
  state: LifeState,
  clubId: string,
  rng: RNG = Math.random,
): LifeState {
  const club = SCHOOL_CLUBS.find((c) => c.id === clubId);
  if (!club) return state;
  return {
    ...state,
    schoolClubId: club.id,
    happiness: clamp(state.happiness + 8),
    logs: pushLog(
      state.logs,
      state.age,
      `Đăng ký sinh hoạt ngoại khóa tại ${club.emoji} ${club.name}!`,
      'school',
      'CLB Ngoại khóa',
      rng,
    ),
    lastOutcomeToast: {
      title: `Gia nhập ${club.name}`,
      text: club.desc,
      tone: 'good',
    },
  };
}

export function trainMartialArtsBelt(state: LifeState, rng: RNG = Math.random): LifeState {
  if (state.age < 8 || state.inPrison) return state;
  if (state.martialArtsBeltIndex >= MARTIAL_ARTS_BELTS.length) {
    return {
      ...state,
      lastOutcomeToast: {
        title: 'Đã đạt cảnh giới Chưởng môn',
        text: 'Bạn đã lĩnh hội đỉnh cao Bạch Đai Vovinam rồi!',
        tone: 'neutral',
      },
    };
  }
  if (state.actionsTakenThisYear.includes('martial_belt')) {
    return {
      ...state,
      lastOutcomeToast: {
        title: 'Đang rèn luyện năm nay',
        text: 'Mỗi năm chỉ thi thăng đai võ thuật một lần!',
        tone: 'neutral',
      },
    };
  }

  const nextBelt = MARTIAL_ARTS_BELTS[state.martialArtsBeltIndex];
  if (state.cash < nextBelt.cost && state.age >= 18) {
    return {
      ...state,
      lastOutcomeToast: {
        title: 'Thiếu học phí võ đường',
        text: `Cần ${formatVND(nextBelt.cost)} đóng lệ phí thi lên ${nextBelt.name}.`,
        tone: 'bad',
      },
    };
  }

  const fee = state.age >= 18 ? nextBelt.cost : 0;
  return {
    ...state,
    cash: state.cash - fee,
    martialArtsBeltIndex: nextBelt.level,
    health: clamp(state.health + 8),
    looks: clamp(state.looks + 3),
    happiness: clamp(state.happiness + 7),
    actionsTakenThisYear: [...state.actionsTakenThisYear, 'martial_belt'],
    logs: pushLog(
      state.logs,
      state.age,
      `🥋 Đổ mồ hôi trên sàn tập võ đường, thi đỗ cấp bậc "${nextBelt.name}"!`,
      'health',
      nextBelt.name,
      rng,
    ),
    lastOutcomeToast: {
      title: `Thăng cấp: ${nextBelt.name}!`,
      text: 'Sức khỏe +8, phản xạ tự vệ cận chiến tăng vượt bậc!',
      tone: 'good',
    },
  };
}

export function completeDriverLicenseExam(
  state: LifeState,
  passed: boolean,
  rng: RNG = Math.random,
): LifeState {
  const fee = 1_500_000;
  if (state.cash < fee) {
    return {
      ...state,
      lastOutcomeToast: {
        title: 'Thiếu lệ phí sát hạch',
        text: `Cần ${formatVND(fee)} nộp hồ sơ thi Bằng lái xe.`,
        tone: 'bad',
      },
    };
  }

  if (!passed) {
    return {
      ...state,
      cash: state.cash - fee,
      happiness: clamp(state.happiness - 5),
      logs: pushLog(
        state.logs,
        state.age,
        `Trượt bài thi lý thuyết Sát hạch Lái xe do chọn sai câu điểm liệt (-${formatVND(fee)}).`,
        'school',
        undefined,
        rng,
      ),
      lastOutcomeToast: {
        title: 'Trượt sát hạch lái xe!',
        text: 'Đánh rơi mất 1,5 triệu lệ phí vì sai câu điểm liệt!',
        tone: 'bad',
      },
    };
  }

  return {
    ...state,
    cash: state.cash - fee,
    hasDriverLicense: true,
    happiness: clamp(state.happiness + 10),
    logs: pushLog(
      state.logs,
      state.age,
      '🚗 Thi đỗ Sát hạch Lái xe đạt điểm tuyệt đối! Chính thức được cấp Bằng lái mở khóa mua xe hơi!',
      'school',
      'Có Bằng Lái',
      rng,
    ),
    lastOutcomeToast: {
      title: 'Cầm Bằng Lái Xe trên tay!',
      text: 'Bạn đã đủ điều kiện pháp lý sắm Ô tô & Siêu xe!',
      tone: 'good',
    },
  };
}

export function emigrateToCountry(
  state: LifeState,
  countryId: string,
  rng: RNG = Math.random,
): LifeState {
  if (state.age < 18 || state.inPrison || state.currentCountryId === countryId) return state;
  const target = COUNTRIES_CATALOG.find((c) => c.id === countryId);
  if (!target) return state;

  if (state.cash < target.visaFee) {
    return {
      ...state,
      lastOutcomeToast: {
        title: 'Không đủ phí hồ sơ & vé bay',
        text: `Cần ${formatVND(target.visaFee)} để làm thủ tục định cư ${target.name}.`,
        tone: 'bad',
      },
    };
  }

  if (target.cleanRecordRequired && state.criminalRecord > 0) {
    return {
      ...state,
      lastOutcomeToast: {
        title: 'Đại sứ quán từ chối Visa!',
        text: `Lý lịch tư pháp của bạn có án tích nên bị ${target.name} bác hồ sơ định cư.`,
        tone: 'bad',
      },
    };
  }

  const nw = computeFullNetWorth(state);
  if (nw < target.minNetWorth && state.degrees.length === 0) {
    return {
      ...state,
      lastOutcomeToast: {
        title: 'Chưa đủ chứng minh tài chính',
        text: `Cần tài sản ròng >= ${formatVND(target.minNetWorth)} (hoặc Bằng Đại học) để duyệt Visa ${target.name}!`,
        tone: 'bad',
      },
    };
  }

  return {
    ...state,
    cash: state.cash - target.visaFee,
    currentCountryId: target.id,
    military: null,
    happiness: clamp(state.happiness + 14),
    logs: pushLog(
      state.logs,
      state.age,
      `${target.flag} Hoàn tất thủ tục Visa định cư tại ${target.name}! Hệ số thu nhập làm việc tại đây đạt x${target.salaryMultiplier}.`,
      'age',
      `Định cư ${target.flag}`,
      rng,
    ),
    lastOutcomeToast: {
      title: `${target.flag} Chuyển tới ${target.name}!`,
      text: `Thu nhập nghề nghiệp nhân hệ số x${target.salaryMultiplier}!`,
      tone: 'good',
    },
  };
}

// ======================== 7. FAME PERKS & SOCIAL MEDIA ========================

export function performFameActivity(
  state: LifeState,
  perk: 'write_book' | 'photoshoot' | 'tv_show' | 'global_commercial',
  rng: RNG = Math.random,
): LifeState {
  if (state.fame < 35 || state.inPrison) {
    return {
      ...state,
      lastOutcomeToast: {
        title: 'Chưa đủ độ nổi tiếng',
        text: 'Cần Danh tiếng tối thiểu 35% để các nhà xuất bản và đài truyền hình săn đón!',
        tone: 'bad',
      },
    };
  }

  const key = `fame_${perk}`;
  if (state.actionsTakenThisYear.includes(key)) {
    return {
      ...state,
      lastOutcomeToast: {
        title: 'Đã thực hiện năm nay',
        text: 'Hãy giữ hình ảnh, sang năm mới tiếp tục phủ sóng!',
        tone: 'neutral',
      },
    };
  }

  let pay = 0;
  let fameDelta = 0;
  let booksAdd = 0;
  let followersAdd = 0;
  let text = '';

  if (perk === 'write_book') {
    pay = Math.round((state.fame + state.smarts) * 1_400_000);
    fameDelta = 8;
    booksAdd = 1;
    followersAdd = 35_000;
    text = `📚 Xuất bản cuốn Hồi ký đời mình lọt Top Best-seller toàn quốc, thu nhuận bút +${formatVND(pay)}!`;
  } else if (perk === 'photoshoot') {
    pay = Math.round((state.fame + state.looks) * 1_100_000);
    fameDelta = 10;
    followersAdd = 55_000;
    text = `📸 Lên trang bìa Tạp chí Thời trang số đặc biệt, cát-xê +${formatVND(pay)} và tăng 55k người theo dõi!`;
  } else if (perk === 'tv_show') {
    pay = Math.round(state.fame * 1_800_000);
    fameDelta = 12;
    followersAdd = 80_000;
    text = `📺 Ngồi ghế khách mời Talkshow Giờ vàng Đài truyền hình, nhận thù lao +${formatVND(pay)}!`;
  } else {
    pay = Math.round(state.fame * 6_500_000);
    fameDelta = -3;
    followersAdd = 40_000;
    text = `💎 Ký hợp đồng Đại sứ Quảng cáo Thương hiệu Toàn cầu, bỏ túi cát-xê khủng +${formatVND(pay)}!`;
  }

  const updated: LifeState = {
    ...state,
    cash: state.cash + pay,
    totalEarned: state.totalEarned + pay,
    fame: clamp(state.fame + fameDelta),
    booksWritten: state.booksWritten + booksAdd,
    socialFollowers: state.socialFollowers + followersAdd,
    happiness: clamp(state.happiness + 12),
    actionsTakenThisYear: [...state.actionsTakenThisYear, key],
    logs: pushLog(state.logs, state.age, text, 'fame', 'Ngôi sao', rng),
    lastOutcomeToast: {
      title: 'Hào quang Ngôi sao!',
      text: `Thu nhập +${formatVND(pay)}!`,
      tone: 'good',
    },
  };

  return evaluateChallenges(updated, rng);
}

export function boostSocialMediaAction(
  state: LifeState,
  mode: 'viral_content' | 'buy_bots',
  rng: RNG = Math.random,
): LifeState {
  if (state.age < 13 || state.inPrison) return state;
  const key = `soc_${mode}`;
  if (state.actionsTakenThisYear.includes(key)) {
    return {
      ...state,
      lastOutcomeToast: {
        title: 'Đã thực hiện năm nay',
        text: 'Hãy chờ sang năm tiếp theo để đẩy sóng kênh tiếp!',
        tone: 'neutral',
      },
    };
  }

  if (mode === 'buy_bots') {
    const cost = 12_000_000;
    if (state.cash < cost) {
      return {
        ...state,
        lastOutcomeToast: { title: 'Thiếu 12 triệu', text: 'Không đủ tiền thuê buff sub!', tone: 'bad' },
      };
    }
    const caught = rng() < 0.28;
    if (caught) {
      return {
        ...state,
        cash: state.cash - cost,
        fame: clamp(state.fame - 10),
        socialFollowers: Math.round(state.socialFollowers * 0.7),
        actionsTakenThisYear: [...state.actionsTakenThisYear, key],
        logs: pushLog(
          state.logs,
          state.age,
          'Mua follow ảo bị nền tảng quét sạch tài khoản bot và bóp tương tác thê thảm!',
          'fame',
          'Quét sub ảo',
          rng,
        ),
        lastOutcomeToast: {
          title: 'Bị quét Sub ảo!',
          text: 'Bay màu 30% lượng người theo dõi và mất 10% Danh tiếng!',
          tone: 'bad',
        },
      };
    }

    const updated = {
      ...state,
      cash: state.cash - cost,
      socialFollowers: state.socialFollowers + 120_000,
      fame: clamp(state.fame + 5),
      actionsTakenThisYear: [...state.actionsTakenThisYear, key],
      logs: pushLog(
        state.logs,
        state.age,
        'Bơm 12 triệu chạy chiến dịch đẩy kênh tăng vọt +120.000 người theo dõi!',
        'fame',
        undefined,
        rng,
      ),
      lastOutcomeToast: {
        title: '+120.000 Followers!',
        text: 'Kênh mạng xã hội nhìn uy tín hẳn lên!',
        tone: 'good' as const,
      },
    };
    return evaluateChallenges(updated, rng);
  }

  // viral_content
  const isMegaViral = rng() < 0.35 + (state.fame / 100) * 0.25;
  const baseGain = isMegaViral
    ? Math.max(45_000, Math.round(state.socialFollowers * 0.45 + randInt(60_000, 260_000, rng)))
    : Math.max(4_500, Math.round(state.socialFollowers * 0.14 + randInt(3_000, 22_000, rng)));
  const newFollowers = state.socialFollowers + baseGain;
  const adIncome = newFollowers >= 25_000 ? Math.round(newFollowers * 180) : 0;

  const updated: LifeState = {
    ...state,
    socialFollowers: newFollowers,
    fame: clamp(state.fame + (isMegaViral ? 11 : 4)),
    cash: state.cash + adIncome,
    totalEarned: state.totalEarned + adIncome,
    happiness: clamp(state.happiness + (isMegaViral ? 12 : 4)),
    actionsTakenThisYear: [...state.actionsTakenThisYear, key],
    logs: pushLog(
      state.logs,
      state.age,
      isMegaViral
        ? `🔥 Chuỗi video bạn sản xuất nổ xu hướng toàn quốc! Tăng +${baseGain.toLocaleString('vi-VN')} Follow${adIncome > 0 ? `, doanh thu quảng cáo +${formatVND(adIncome)}` : ''}!`
        : `Đăng tải nội dung đều đặn thu hút thêm +${baseGain.toLocaleString('vi-VN')} người theo dõi${adIncome > 0 ? ` (+${formatVND(adIncome)})` : ''}.`,
      'fame',
      isMegaViral ? 'Top Trending' : undefined,
      rng,
    ),
    lastOutcomeToast: {
      title: isMegaViral ? 'Nổ Top Trending!' : 'Kênh tăng trưởng tốt',
      text: `+${baseGain.toLocaleString('vi-VN')} Follow${adIncome > 0 ? ` • +${formatVND(adIncome)}` : ''}!`,
      tone: 'good',
    },
  };

  return evaluateChallenges(updated, rng);
}

// ======================== 8. MAFIA SYNDICATE & PRISON RIOT ========================

export function joinMafiaSyndicate(state: LifeState, rng: RNG = Math.random): LifeState {
  if (state.age < 18 || state.inPrison || state.mafia) return state;
  if (state.criminalRecord < 1 && state.talent !== 'street' && state.karma > 48) {
    return {
      ...state,
      lastOutcomeToast: {
        title: 'Chưa có số má giang hồ',
        text: 'Băng Hắc Long chỉ thu nạp người có thiên phú Đường phố hoặc từng nhúng chàm thực hiện ít nhất 1 phi vụ (Karma <= 48)!',
        tone: 'bad',
      },
    };
  }

  return {
    ...state,
    job: null,
    military: null,
    highestTitle: 'Thành viên Băng Hắc Long',
    mafia: {
      syndicateName: 'Băng Hắc Long',
      rankIndex: 0,
      rankTitle: MAFIA_RANKS[0].title,
      notoriety: 35,
      standing: 25,
      yearsInSyndicate: 0,
      tributeContributed: 0,
    },
    logs: pushLog(
      state.logs,
      state.age,
      '🐉 Uống chén rượu thề gia nhập tổ chức ngầm "Băng Hắc Long" ở vị trí Đàn em Chạy việc!',
      'crime',
      'Gia nhập Hắc Long',
      rng,
    ),
    lastOutcomeToast: {
      title: 'Gia nhập Băng Hắc Long!',
      text: 'Lập chiến công cống nộp bang hội để leo lên ghế Ông Trùm!',
      tone: 'good',
    },
  };
}

export function performMafiaOperation(
  state: LifeState,
  op: 'extort' | 'smuggle',
  rng: RNG = Math.random,
): LifeState {
  const maf = state.mafia;
  if (!maf || state.inPrison) return state;

  const key = `maf_${op}`;
  if (state.actionsTakenThisYear.includes(key)) {
    return {
      ...state,
      lastOutcomeToast: {
        title: 'Đã hành động năm nay',
        text: 'Đang bị chuyên án theo dõi, chờ năm sau tiếp tục ra tay!',
        tone: 'neutral',
      },
    };
  }

  const martialBonus = state.martialArtsBeltIndex * 0.05;
  const streetBonus = state.talent === 'street' ? 0.12 : 0;
  const successProb = (op === 'extort' ? 0.72 : 0.56) + martialBonus + streetBonus;

  if (rng() > successProb) {
    return {
      ...state,
      actionsTakenThisYear: [...state.actionsTakenThisYear, key],
      pendingPolice: {
        crimeName:
          op === 'extort'
            ? 'Cưỡng đoạt tài sản bảo kê theo băng nhóm'
            : 'Buôn lậu hàng cấm xuyên biên giới quy mô lớn',
        potentialYears: op === 'extort' ? 3 : 6,
        bribeAmount: op === 'extort' ? 50_000_000 : 140_000_000,
      },
    };
  }

  const rawLoot =
    op === 'extort'
      ? randInt(60_000_000, 160_000_000, rng)
      : randInt(220_000_000, 650_000_000, rng);
  const rankDef = MAFIA_RANKS[maf.rankIndex];
  const playerCut = Math.round(rawLoot * rankDef.sharePct);
  const tribute = rawLoot - playerCut;

  const newStanding = clamp(maf.standing + (op === 'extort' ? 12 : 22));
  let newRankIdx = maf.rankIndex;
  while (
    newRankIdx + 1 < MAFIA_RANKS.length &&
    newStanding >= MAFIA_RANKS[newRankIdx + 1].minStanding
  ) {
    newRankIdx += 1;
  }
  const promoted = newRankIdx > maf.rankIndex;
  const newRankTitle = MAFIA_RANKS[newRankIdx].title;

  const updated: LifeState = {
    ...state,
    cash: state.cash + playerCut,
    totalEarned: state.totalEarned + playerCut,
    karma: clamp(state.karma - 16),
    actionsTakenThisYear: [...state.actionsTakenThisYear, key],
    highestTitle: promoted ? newRankTitle : state.highestTitle,
    mafia: {
      ...maf,
      rankIndex: newRankIdx,
      rankTitle: newRankTitle,
      notoriety: clamp(maf.notoriety + 10),
      standing: newStanding,
      tributeContributed: maf.tributeContributed + tribute,
    },
    logs: pushLog(
      state.logs,
      state.age,
      promoted
        ? `🐉 Phi vụ đại thắng (+${formatVND(playerCut)})! Toàn bang suy tôn bạn lên vị trí "${newRankTitle}"!`
        : `Thực hiện phi vụ cho ${maf.syndicateName}, chia phần thu về +${formatVND(playerCut)} (cống nộp bang ${formatVND(tribute)}).`,
      'crime',
      promoted ? newRankTitle : undefined,
      rng,
    ),
    lastOutcomeToast: {
      title: promoted ? `Thăng cấp: ${newRankTitle}!` : 'Phi vụ Hắc Long trót lọt!',
      text: `Bỏ túi riêng +${formatVND(playerCut)}!`,
      tone: 'good',
    },
  };

  return evaluateChallenges(updated, rng);
}

export function becomePoliceInformant(state: LifeState, rng: RNG = Math.random): LifeState {
  if (!state.mafia) return state;
  const caughtByMob = rng() < 0.25;
  if (caughtByMob) {
    const survivable = state.martialArtsBeltIndex >= 3 || state.health > 75;
    if (!survivable) {
      return {
        ...state,
        alive: false,
        health: 0,
        mafia: null,
        causeOfDeath: 'Bị sát thủ Băng Hắc Long thanh trừng vì phản bội làm mật thám',
        logs: pushLog(
          state.logs,
          state.age,
          'Kế hoạch làm mật thám chỉ điểm bị lộ! Băng Hắc Long ra lệnh thanh trừng bạn trong đêm.',
          'death',
          'Thanh trừng',
          rng,
        ),
      };
    }
    return {
      ...state,
      mafia: null,
      health: clamp(state.health - 45),
      logs: pushLog(
        state.logs,
        state.age,
        'Bị sát thủ Băng Hắc Long phục kích trả thù nhưng nhờ võ nghệ cao cường bạn thoát chết trong gang tấc!',
        'crime',
        'Thoát chết',
        rng,
      ),
      lastOutcomeToast: {
        title: 'Thoát chết ngoạn mục!',
        text: 'Nhờ võ công hộ thân bạn sống sót rời khỏi băng đảng (-45% Sức khỏe)!',
        tone: 'bad',
      },
    };
  }

  const reward = 150_000_000;
  return {
    ...state,
    mafia: null,
    criminalRecord: 0,
    inPrison: false,
    prisonYearsLeft: 0,
    cash: state.cash + reward,
    karma: clamp(state.karma + 25),
    logs: pushLog(
      state.logs,
      state.age,
      `Cung cấp hồ sơ mật giúp Cảnh sát triệt phá đầu sỏ Băng Hắc Long! Bạn được xóa sạch án tích và thưởng bảo vệ nhân chứng +${formatVND(reward)}!`,
      'crime',
      'Xóa án tích',
      rng,
    ),
    lastOutcomeToast: {
      title: 'Chuyên án đại thắng!',
      text: `Được xóa trắng án tích hình sự và thưởng +${formatVND(reward)}!`,
      tone: 'good',
    },
  };
}

export function startPrisonRiot(state: LifeState, rng: RNG = Math.random): LifeState {
  if (!state.inPrison) return state;
  if (state.actionsTakenThisYear.includes('prison_riot')) {
    return {
      ...state,
      lastOutcomeToast: {
        title: 'Trại đang thiết quân luật',
        text: 'Cảnh vệ vũ trang đang phong tỏa kín sau vụ náo loạn vừa rồi!',
        tone: 'neutral',
      },
    };
  }

  const power = state.health + state.martialArtsBeltIndex * 18;
  if (power >= 105 && rng() < 0.28) {
    const updated: LifeState = {
      ...state,
      inPrison: false,
      prisonYearsLeft: 0,
      escapedPrisonCount: state.escapedPrisonCount + 1,
      happiness: clamp(state.happiness + 24),
      actionsTakenThisYear: [...state.actionsTakenThisYear, 'prison_riot'],
      logs: pushLog(
        state.logs,
        state.age,
        '🔥 Nhân lúc bạo động hỗn loạn toàn khu giam, bạn tung cước Vovinam phá vòng vây tẩu thoát ra rừng!',
        'crime',
        'Đào tẩu!',
        rng,
      ),
      lastOutcomeToast: {
        title: 'Thừa nước đục đào tẩu!',
        text: 'Bạn đã thoát khỏi nhà tù giữa cơn hỗn loạn!',
        tone: 'good',
      },
    };
    return evaluateChallenges(updated, rng);
  }

  return {
    ...state,
    health: clamp(state.health - 15),
    prisonYearsLeft: state.prisonYearsLeft + 1,
    happiness: clamp(state.happiness + 6),
    actionsTakenThisYear: [...state.actionsTakenThisYear, 'prison_riot'],
    logs: pushLog(
      state.logs,
      state.age,
      'Cầm đầu đám đông phạm nhân đập khay cơm gây bạo động trại giam! Bị trấn áp và cộng thêm 1 năm án.',
      'crime',
      '+1 năm tù',
      rng,
    ),
    lastOutcomeToast: {
      title: 'Bạo động bị dập tắt',
      text: 'Sức khỏe -15%, bị kỷ luật cộng thêm 1 năm cải tạo!',
      tone: 'bad',
    },
  };
}

export function workPrisonCarpentry(state: LifeState, rng: RNG = Math.random): LifeState {
  if (!state.inPrison) return state;
  if (state.actionsTakenThisYear.includes('prison_job')) {
    return {
      ...state,
      lastOutcomeToast: {
        title: 'Đã hoàn thành định mức',
        text: 'Bạn đã làm đủ công xưởng trại giam năm nay rồi!',
        tone: 'neutral',
      },
    };
  }
  const wage = 5_500_000;
  return {
    ...state,
    cash: state.cash + wage,
    totalEarned: state.totalEarned + wage,
    karma: clamp(state.karma + 6),
    actionsTakenThisYear: [...state.actionsTakenThisYear, 'prison_job'],
    logs: pushLog(
      state.logs,
      state.age,
      `Chăm chỉ đóng bàn ghế tại xưởng mộc trại giam, tích lũy tiền lưu ký +${formatVND(wage)}.`,
      'money',
      undefined,
      rng,
    ),
    lastOutcomeToast: {
      title: 'Lao động xưởng mộc',
      text: `Tích lũy +${formatVND(wage)} tiền lưu ký tái hòa nhập!`,
      tone: 'good',
    },
  };
}

// ======================== 9. GOD MODE (CHẾ ĐỘ THẦN THÁNH) ========================

export interface GodModePatch {
  happiness: number;
  health: number;
  smarts: number;
  looks: number;
  fame: number;
  karma: number;
  stress: number;
  bonusCash: number;
  cureAll: boolean;
}

export function applyGodModeEdit(
  state: LifeState,
  patch: GodModePatch,
  rng: RNG = Math.random,
): LifeState {
  const updated: LifeState = {
    ...state,
    happiness: clamp(patch.happiness),
    health: clamp(patch.health),
    smarts: clamp(patch.smarts),
    looks: clamp(patch.looks),
    fame: clamp(patch.fame),
    karma: clamp(patch.karma),
    stress: clamp(patch.stress),
    cash: state.cash + patch.bonusCash,
    totalEarned: patch.bonusCash > 0 ? state.totalEarned + patch.bonusCash : state.totalEarned,
    illnesses: patch.cureAll ? [] : state.illnesses,
    addictions: patch.cureAll ? [] : state.addictions,
    logs: pushLog(
      state.logs,
      state.age,
      `⚡ Quyền năng Chế Độ Thần Thánh (God Mode) giáng lâm xoay chuyển vận mệnh${patch.bonusCash > 0 ? ` (+${formatVND(patch.bonusCash)})` : ''}!`,
      'fame',
      'God Mode',
      rng,
    ),
    lastOutcomeToast: {
      title: '⚡ Đã áp dụng God Mode!',
      text: 'Toàn bộ chỉ số vận mệnh đã được viết lại theo ý muốn của bạn!',
      tone: 'good',
    },
  };

  return evaluateChallenges(updated, rng);
}
