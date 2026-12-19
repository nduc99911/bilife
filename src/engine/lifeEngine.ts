import { COUNTRIES_CATALOG, SCHOOL_CLUBS } from '../data/expansionData';
import { LIFE_EVENTS } from '../data/eventsData';
import { ROYAL_TIERS } from '../data/universeData';
import {
  computeFullNetWorth,
  evaluateChallenges,
  tickBusinessAnnual,
  tickHeirloomsAnnual,
  tickMilitaryAnnual,
  tickPetsAnnual,
} from './expansionEngine';
import { createDefaultUniverseSlice, tickUniverseAnnual } from './universeEngine';
import {
  createDefaultOmegaSlice,
  pushTimeMachineSnapshot,
  tickOmegaAnnual,
} from './omegaEngine';
import { buildAnnualBitLifeEvents } from './scenarioGenerator';
import {
  buildCurrentDynastyNode,
  createDefaultV62Slice,
  popDueStoryArcEvent,
  tickMacroEconomyCycle,
} from './v62Engine';
import {
  CAREER_TRACKS,
  extractSurname,
  FAMILY_WEALTH_CATALOG,
  formatVND,
  generateVietnameseName,
  ILLNESS_CATALOG,
  INITIAL_MARKETS,
  PART_TIME_GIGS,
  PROPERTY_CATALOG,
  TALENT_CATALOG,
  UNIVERSITY_MAJORS,
  VEHICLE_CATALOG,
  VIETNAM_CITIES,
} from '../data/worldData';
import {
  CareerTrack,
  DateCandidate,
  DegreeMajorId,
  EventChoiceOutcome,
  Gender,
  InvestmentAssetId,
  LifeEvent,
  LifeState,
  LogCategory,
  LogEntry,
  NewLifeConfig,
  Person,
  RibbonId,
  StatsDelta,
  TombstoneRecord,
} from '../types/game';

export type RNG = () => number;

export function clamp(val: number, min = 0, max = 100): number {
  return Math.max(min, Math.min(max, Math.round(val)));
}

export function randInt(min: number, max: number, rng: RNG = Math.random): number {
  return Math.floor(rng() * (max - min + 1)) + min;
}

let engineIdCounter = 0;

function makeId(prefix: string, rng: RNG = Math.random): string {
  engineIdCounter += 1;
  return `${prefix}_${engineIdCounter}_${Math.floor(rng() * 1_000_000).toString(36)}`;
}

function addLog(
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

export function calculateNetWorth(state: LifeState): number {
  return computeFullNetWorth(state);
}

export function getLifeStatusSubtitle(state: LifeState): string {
  if (!state.alive) return 'Đã khuất núi';
  if (state.inPrison) return `Đang thụ án (${state.prisonYearsLeft} năm nữa)`;
  const vampTag = state.vampire?.isVampire ? `🦇 ${state.vampire.vampireRank} • ` : '';
  if (state.royalty && state.age >= 18) return `${vampTag}👑 ${state.royalty.title}`;
  if (state.age < 3) return state.royalty ? `👑 Hoàng nhi (${state.royalty.title})` : 'Em bé bi bô';
  if (state.education === 'preschool' && state.age < 6) return 'Mầm non Mẫu giáo';
  if (state.education === 'primary' && state.age < 11) return 'Học sinh Tiểu học';
  if (state.education === 'middle_school' && state.age < 15) return 'Học sinh THCS';
  if (state.education === 'high_school' && state.age < 18) return 'Học sinh THPT';
  if (state.education === 'university_enrolled' && state.enrolledMajor) {
    return `${vampTag}Sinh viên ${UNIVERSITY_MAJORS[state.enrolledMajor].name} (Năm ${state.universityYearsCompleted + 1})`;
  }
  if (state.politics) return `${vampTag}🏛️ ${state.politics.title}`;
  if (state.proAthlete) return `${vampTag}${state.proAthlete.emoji} ${state.proAthlete.clubName}`;
  if (state.specialCareer) return `${vampTag}${state.specialCareer.emoji} ${state.specialCareer.title}`;
  if (state.business) return `${vampTag}${state.business.emoji} CEO ${state.business.companyName}`;
  if (state.military) return `${vampTag}${state.military.emoji} ${state.military.rankTitle}`;
  if (state.mafia) return `${vampTag}🐉 ${state.mafia.rankTitle}`;
  if (state.ownedCasino) return `${vampTag}🎰 Ông trùm ${state.ownedCasino.casinoName}`;
  if (state.job) return `${vampTag}${state.job.title}`;
  if (state.vampire?.isVampire) return `🦇 ${state.vampire.vampireRank}`;
  if (state.isRetired) return state.isVeteran ? '🎖️ Cựu chiến binh Hưu trí' : 'Hưu trí an nhàn';
  if (state.degrees.length > 0) {
    return `Cử nhân ${UNIVERSITY_MAJORS[state.degrees[0]].name} • Tự do`;
  }
  return 'Lao động tự do';
}

const PARENT_JOBS_BY_WEALTH: Record<LifeState['familyWealth'], string[]> = {
  poor: ['Phụ hồ công trình', 'Bán rau chợ sớm', 'Thu mua phế liệu', 'Làm ruộng thời vụ'],
  working: ['Công nhân khu công nghiệp', 'Tài xế xe tải', 'Thợ may gia công', 'Nhân viên bảo vệ'],
  middle: ['Kế toán trưởng', 'Giáo viên cấp 3', 'Kỹ sư xây dựng', 'Chủ tiệm tạp hóa lớn'],
  rich: ['Chủ doanh nghiệp xuất nhập khẩu', 'Giám đốc sàn Địa ốc', 'Chủ chuỗi thẩm mỹ viện', 'Đại gia bất động sản'],
};

export function generateRandomNewLifeConfig(rng: RNG = Math.random): NewLifeConfig {
  const gender: Gender = rng() < 0.5 ? 'male' : 'female';
  const hometown = VIETNAM_CITIES[randInt(0, VIETNAM_CITIES.length - 1, rng)];
  const talents: NewLifeConfig['talent'][] = ['scholar', 'athlete', 'artist', 'street', 'tycoon'];
  const talent = talents[randInt(0, talents.length - 1, rng)];
  const roll = rng();
  const familyWealth: NewLifeConfig['familyWealth'] =
    roll < 0.2 ? 'poor' : roll < 0.62 ? 'working' : roll < 0.9 ? 'middle' : 'rich';
  return {
    fullName: generateVietnameseName(gender, rng),
    gender,
    hometown,
    talent,
    familyWealth,
  };
}

export function generateDateCandidates(
  playerAge: number,
  playerGender: Gender,
  rng: RNG = Math.random,
): DateCandidate[] {
  const targetGender: Gender = playerGender === 'male' ? 'female' : 'male';
  const jobs = [
    'Chuyên viên Marketing',
    'Kỹ sư Phần mềm',
    'Bác sĩ Nha khoa',
    'Giáo viên Tiếng Anh',
    'Chủ shop Thời trang',
    'Kiến trúc sư Nội thất',
    'Chuyên viên Ngân hàng',
    'Nhiếp ảnh gia Tự do',
    'Tiktoker Ẩm thực',
    'Dược sĩ',
  ];
  const bios = [
    'Thích uống bạc xỉu ít ngọt, cuối tuần dạo hồ hóng gió.',
    'Sống thực tế, thích người có chí tiến thủ và biết nấu ăn.',
    'Đam mê du lịch bụi Đà Lạt, ghét sự giả dối mập mờ.',
    'Hướng nội ban ngày, hướng ngoại khi có lương về.',
    'Tìm người đồng hành nghiêm túc tính chuyện đường dài.',
    'Vui tính hoạt ngôn, mê mèo Anh lông ngắn và lẩu Tứ Xuyên.',
  ];

  const minA = Math.max(18, playerAge - 6);
  const maxA = Math.max(20, playerAge + 6);

  return Array.from({ length: 4 }, () => ({
    id: makeId('date', rng),
    name: generateVietnameseName(targetGender, rng),
    gender: targetGender,
    age: randInt(minA, maxA, rng),
    occupation: jobs[randInt(0, jobs.length - 1, rng)],
    looks: randInt(42, 96, rng),
    smarts: randInt(45, 95, rng),
    wealth: randInt(20, 95, rng),
    craziness: randInt(10, 78, rng),
    bio: bios[randInt(0, bios.length - 1, rng)],
  }));
}

export function createNewLife(
  config?: Partial<NewLifeConfig>,
  rng: RNG = Math.random,
): LifeState {
  const base = generateRandomNewLifeConfig(rng);
  const finalConfig: NewLifeConfig = {
    fullName: config?.fullName?.trim() || base.fullName,
    gender: config?.gender ?? base.gender,
    hometown: config?.hometown ?? base.hometown,
    talent: config?.talent ?? base.talent,
    familyWealth: config?.familyWealth ?? base.familyWealth,
  };

  const surname = extractSurname(finalConfig.fullName);
  const wealthMeta = FAMILY_WEALTH_CATALOG[finalConfig.familyWealth];
  const parentJobs = PARENT_JOBS_BY_WEALTH[finalConfig.familyWealth];

  const fatherAge = randInt(24, 38, rng);
  const motherAge = randInt(22, Math.min(36, fatherAge + 2), rng);
  const pWealth = randInt(wealthMeta.parentWealthRange[0], wealthMeta.parentWealthRange[1], rng);

  const father: Person = {
    id: makeId('rel', rng),
    name: generateVietnameseName('male', rng, surname),
    gender: 'male',
    role: 'father',
    age: fatherAge,
    alive: true,
    relationship: randInt(75, 96, rng),
    looks: randInt(40, 88, rng),
    smarts: randInt(45, 90, rng),
    wealth: pWealth,
    craziness: randInt(10, 50, rng),
    occupation: parentJobs[randInt(0, parentJobs.length - 1, rng)],
    yearsKnown: 0,
  };

  const mother: Person = {
    id: makeId('rel', rng),
    name: generateVietnameseName('female', rng),
    gender: 'female',
    role: 'mother',
    age: motherAge,
    alive: true,
    relationship: randInt(82, 99, rng),
    looks: randInt(45, 92, rng),
    smarts: randInt(45, 90, rng),
    wealth: pWealth,
    craziness: randInt(10, 48, rng),
    occupation: parentJobs[randInt(0, parentJobs.length - 1, rng)],
    yearsKnown: 0,
  };

  const relationships: Person[] = [father, mother];
  let siblingSentence = 'Bạn là con đầu lòng trong nhà.';

  if (rng() < 0.55) {
    const sibGender: Gender = rng() < 0.5 ? 'male' : 'female';
    const sibAge = randInt(2, 7, rng);
    const sibling: Person = {
      id: makeId('rel', rng),
      name: generateVietnameseName(sibGender, rng, surname),
      gender: sibGender,
      role: 'sibling',
      age: sibAge,
      alive: true,
      relationship: randInt(60, 90, rng),
      looks: randInt(40, 90, rng),
      smarts: randInt(40, 90, rng),
      wealth: 10,
      craziness: randInt(15, 60, rng),
      occupation: sibAge >= 6 ? 'Học sinh Tiểu học' : 'Mẫu giáo',
      yearsKnown: 0,
    };
    relationships.push(sibling);
    siblingSentence = `Trong nhà đã có ${sibGender === 'male' ? 'anh trai' : 'chị gái'} là ${sibling.name} (${sibAge} tuổi).`;
  }

  let health = randInt(68, 92, rng);
  let smarts = randInt(45, 84, rng);
  let looks = randInt(42, 86, rng);
  const happiness = randInt(78, 98, rng);

  if (finalConfig.talent === 'scholar') smarts = clamp(smarts + 16);
  if (finalConfig.talent === 'athlete') health = clamp(health + 15);
  if (finalConfig.talent === 'artist') looks = clamp(looks + 14);

  const isRoyal = Boolean(config?.isBornRoyal);
  const uniSlice = createDefaultUniverseSlice(isRoyal, finalConfig.gender);
  const starterCash = isRoyal
    ? 250_000_000
    : finalConfig.familyWealth === 'rich'
      ? 5_000_000
      : finalConfig.familyWealth === 'middle'
        ? 1_000_000
        : 0;

  const talentInfo = TALENT_CATALOG[finalConfig.talent];
  const birthText = `${isRoyal ? '👑 Đản sinh trong Hoàng Cung Danh Giá! ' : ''}Chào đời tại ${finalConfig.hometown} trong một ${isRoyal ? 'vương triều hiển hách' : wealthMeta.name.toLowerCase()}. Cha là ${father.name} (${father.age} tuổi, ${father.occupation.toLowerCase()}), mẹ là ${mother.name} (${mother.age} tuổi, ${mother.occupation.toLowerCase()}). ${siblingSentence} Thiên phú bẩm sinh: ${talentInfo.emoji} ${talentInfo.name}.`;

  return {
    ...uniSlice,
    ...createDefaultOmegaSlice(),
    ...createDefaultV62Slice(),
    originBlueprint: {
      fullName: finalConfig.fullName,
      gender: finalConfig.gender,
      hometown: finalConfig.hometown,
      familyWealth: finalConfig.familyWealth,
      talent: finalConfig.talent,
      isBornRoyal: isRoyal,
    },
    id: makeId('life', rng),
    generation: 1,
    dynastyName: `Gia tộc họ ${surname}`,
    fullName: finalConfig.fullName,
    gender: finalConfig.gender,
    hometown: finalConfig.hometown,
    currentCountryId: 'vn',
    talent: finalConfig.talent,
    familyWealth: finalConfig.familyWealth,
    age: 0,
    alive: true,

    happiness,
    health,
    smarts,
    looks,
    karma: 55,
    fame: isRoyal ? 80 : 0,
    stress: 0,

    cash: starterCash,
    totalEarned: starterCash,
    totalGambled: 0,

    education: 'none',
    schoolPerformance: clamp(smarts + randInt(-6, 10, rng)),
    universityYearsCompleted: 0,
    degrees: [],
    hasDriverLicense: false,
    martialArtsBeltIndex: 0,
    job: null,
    isRetired: false,
    pensionAnnual: 0,
    highestTitle: uniSlice.royalty ? uniSlice.royalty.title : 'Công dân tự do',
    yearsWorkedTotal: 0,

    business: null,
    maxBusinessSaleProceeds: 0,
    military: null,
    isVeteran: false,
    mafia: null,
    escapedPrisonCount: 0,
    socialFollowers: 0,
    booksWritten: 0,
    pets: [],
    heirlooms: [],
    atticSearchedThisYear: false,
    willPlan: { type: 'equal_children' },
    addictions: [],
    completedChallengeIds: [],

    criminalRecord: 0,
    prisonYearsServed: 0,
    inPrison: false,
    prisonYearsLeft: 0,
    escapeAttemptedThisYear: false,

    illnesses: [],
    actionsTakenThisYear: [],

    relationships,
    dateCandidates: [],
    properties: [],
    vehicles: [],
    markets: INITIAL_MARKETS.map((m) => ({ ...m })),
    holdings: [],

    seenEventIds: [],
    activeEvent: null,
    pendingPolice: null,
    lastOutcomeToast: null,
    logs: [
      {
        id: makeId('log', rng),
        age: 0,
        text: birthText,
        category: 'birth',
        badge: 'Khai sinh',
      },
    ],
  };
}

export function replaySameLifeFromBirth(
  state: LifeState,
  rng: RNG = Math.random,
): LifeState {
  const bp = state.originBlueprint ?? {
    fullName: state.fullName,
    gender: state.gender,
    hometown: state.hometown,
    familyWealth: state.familyWealth,
    talent: state.talent,
    isBornRoyal: Boolean(state.isBornRoyal),
  };
  return createNewLife(
    {
      fullName: bp.fullName,
      gender: bp.gender,
      hometown: bp.hometown,
      familyWealth: bp.familyWealth,
      talent: bp.talent,
      isBornRoyal: bp.isBornRoyal,
    },
    rng,
  );
}

export function continueAsChild(
  parentState: LifeState,
  childId: string,
  rng: RNG = Math.random,
): LifeState | null {
  const child = parentState.relationships.find(
    (r) => r.id === childId && r.role === 'child' && r.alive,
  );
  if (!child) return null;

  const survivingChildren = parentState.relationships.filter(
    (r) => r.role === 'child' && r.alive,
  );
  const totalEstate = calculateNetWorth(parentState);
  const netAfterCosts =
    totalEstate > 0 ? Math.round(totalEstate * 0.94) : Math.round(totalEstate * 0.5);

  const will = parentState.willPlan ?? { type: 'equal_children' };
  let shareCash = 0;
  let inheritedHeirlooms = (parentState.heirlooms ?? []).map((h) => ({
    ...h,
    generationsHeld: h.generationsHeld + 1,
  }));

  if (will.type === 'charity') {
    shareCash = 0;
    inheritedHeirlooms = [];
  } else if (will.type === 'spouse') {
    shareCash = Math.round((netAfterCosts * 0.25) / Math.max(1, survivingChildren.length));
  } else if (will.type === 'specific_child') {
    if (will.childId === child.id) {
      shareCash = netAfterCosts;
    } else {
      shareCash = 0;
      inheritedHeirlooms = [];
    }
  } else {
    shareCash = Math.round(netAfterCosts / Math.max(1, survivingChildren.length));
  }

  const talents: NewLifeConfig['talent'][] = ['scholar', 'athlete', 'artist', 'street', 'tycoon'];
  const talent = talents[randInt(0, talents.length - 1, rng)];

  let education: LifeState['education'] = 'none';
  if (child.age >= 22 && child.smarts >= 62) education = 'university_grad';
  else if (child.age >= 18) education = 'high_school';
  else if (child.age >= 15) education = 'high_school';
  else if (child.age >= 11) education = 'middle_school';
  else if (child.age >= 6) education = 'primary';
  else if (child.age >= 3) education = 'preschool';

  const degrees: DegreeMajorId[] =
    education === 'university_grad' ? ['finance'] : [];

  const inheritedRelations: Person[] = [];
  const otherParent = parentState.relationships.find(
    (r) => (r.role === 'spouse' || r.role === 'partner') && r.alive,
  );
  if (otherParent) {
    inheritedRelations.push({
      ...otherParent,
      role: otherParent.gender === 'male' ? 'father' : 'mother',
      relationship: 82,
    });
  }
  for (const sib of survivingChildren) {
    if (sib.id !== child.id) {
      inheritedRelations.push({
        ...sib,
        role: 'sibling',
        relationship: clamp(sib.relationship + 5),
      });
    }
  }

  const inheritedRoyal = Boolean(parentState.royalty);
  const childUniSlice = createDefaultUniverseSlice(inheritedRoyal, child.gender);
  if (inheritedRoyal && parentState.royalty) {
    const crownDef = ROYAL_TIERS[3];
    childUniSlice.royalty = {
      tierIndex: 3,
      title: child.gender === 'male' ? crownDef.titleMale : crownDef.titleFemale,
      respect: parentState.royalty.respect,
      annualStipend: crownDef.annualStipend,
      reignYears: 0,
    };
  }

  return {
    ...childUniSlice,
    ...createDefaultOmegaSlice(),
    id: makeId('life', rng),
    generation: parentState.generation + 1,
    dynastyName: parentState.dynastyName,
    fullName: child.name,
    gender: child.gender,
    hometown: parentState.hometown,
    currentCountryId: parentState.currentCountryId ?? 'vn',
    talent,
    familyWealth: shareCash >= 2_000_000_000 ? 'rich' : shareCash >= 200_000_000 ? 'middle' : 'working',
    age: child.age,
    alive: true,

    happiness: 72,
    health: randInt(72, 95, rng),
    smarts: child.smarts,
    looks: child.looks,
    karma: will.type === 'charity' ? 75 : 55,
    fame: Math.round(parentState.fame * 0.2),
    stress: 12,

    cash: shareCash,
    totalEarned: Math.max(0, shareCash),
    totalGambled: 0,

    education,
    schoolPerformance: clamp(child.smarts),
    universityYearsCompleted: education === 'university_grad' ? 4 : 0,
    degrees,
    hasDriverLicense: child.age >= 18,
    martialArtsBeltIndex: 0,
    job: null,
    isRetired: false,
    pensionAnnual: 0,
    highestTitle: child.occupation || 'Người thừa kế gia tộc',
    yearsWorkedTotal: 0,

    business: null,
    maxBusinessSaleProceeds: parentState.maxBusinessSaleProceeds ?? 0,
    military: null,
    isVeteran: false,
    mafia: null,
    escapedPrisonCount: 0,
    socialFollowers: 0,
    booksWritten: 0,
    pets: [],
    heirlooms: inheritedHeirlooms,
    atticSearchedThisYear: false,
    willPlan: { type: 'equal_children' },
    addictions: [],
    completedChallengeIds: [...(parentState.completedChallengeIds ?? [])],

    criminalRecord: 0,
    prisonYearsServed: 0,
    inPrison: false,
    prisonYearsLeft: 0,
    escapeAttemptedThisYear: false,

    illnesses: [],
    actionsTakenThisYear: [],

    relationships: inheritedRelations,
    dateCandidates:
      child.age >= 18 ? generateDateCandidates(child.age, child.gender, rng) : [],
    properties: [],
    vehicles: [],
    markets: parentState.markets.map((m) => ({ ...m })),
    holdings: [],
    ...createDefaultV62Slice(),
    macroCycle: parentState.macroCycle ?? createDefaultV62Slice().macroCycle,
    survivedCrashCount: parentState.survivedCrashCount ?? 0,
    dynastyHistory: [
      ...(parentState.dynastyHistory ?? []),
      buildCurrentDynastyNode(parentState),
    ],
    auctionVault: (parentState.auctionVault ?? []).map((a) => ({ ...a })),
    auctionsWonCount: parentState.auctionsWonCount ?? 0,
    originBlueprint: {
      fullName: child.name,
      gender: child.gender,
      hometown: parentState.hometown,
      familyWealth: shareCash >= 2_000_000_000 ? 'rich' : shareCash >= 200_000_000 ? 'middle' : 'working',
      talent,
      isBornRoyal: false,
    },

    seenEventIds: [],
    activeEvent: null,
    pendingPolice: null,
    lastOutcomeToast: {
      title: `Đời thứ ${parentState.generation + 1} kế vị`,
      text: `${child.name} tiếp nối ${parentState.dynastyName}, nhận phần thừa kế ${formatVND(shareCash)}.`,
      tone: 'good',
    },
    logs: [
      {
        id: makeId('log', rng),
        age: child.age,
        text: `Tiếp nhận di sản đời thứ ${parentState.generation + 1} của ${parentState.dynastyName} sau khi ${parentState.fullName} qua đời. Phần gia sản thừa kế: ${formatVND(shareCash)}.`,
        category: 'family',
        badge: `Đời thứ ${parentState.generation + 1}`,
      },
    ],
  };
}

function applyStatsDelta(state: LifeState, delta?: StatsDelta): LifeState {
  if (!delta) return state;
  const cashDelta = delta.cash ?? 0;
  return {
    ...state,
    happiness: clamp(state.happiness + (delta.happiness ?? 0)),
    health: clamp(state.health + (delta.health ?? 0)),
    smarts: clamp(state.smarts + (delta.smarts ?? 0)),
    looks: clamp(state.looks + (delta.looks ?? 0)),
    karma: clamp(state.karma + (delta.karma ?? 0)),
    fame: clamp(
      state.fame +
        Math.round(
          (delta.fame ?? 0) * (state.talent === 'artist' && (delta.fame ?? 0) > 0 ? 1.4 : 1),
        ),
    ),
    stress: clamp(state.stress + (delta.stress ?? 0)),
    cash: state.cash + cashDelta,
    totalEarned: cashDelta > 0 ? state.totalEarned + cashDelta : state.totalEarned,
  };
}

function selectAnnualEvent(state: LifeState, rng: RNG): LifeEvent | null {
  const hasPartner = state.relationships.some(
    (r) => (r.role === 'partner' || r.role === 'spouse') && r.alive,
  );
  const isMarried = state.relationships.some((r) => r.role === 'spouse' && r.alive);
  const hasChild = state.relationships.some((r) => r.role === 'child' && r.alive);

  const eligible = LIFE_EVENTS.filter((ev) => {
    if (state.age < ev.minAge || state.age > ev.maxAge) return false;
    if (ev.requiresInPrison && !state.inPrison) return false;
    if (!ev.requiresInPrison && state.inPrison) return false;
    if (ev.requiresJob && !state.job) return false;
    if (ev.requiresPartner && !hasPartner) return false;
    if (ev.requiresMarried && !isMarried) return false;
    if (ev.requiresChild && !hasChild) return false;
    if (ev.requiresMinCash !== undefined && state.cash < ev.requiresMinCash) return false;
    if (ev.requiresMaxCash !== undefined && state.cash > ev.requiresMaxCash) return false;
    if (ev.requiresMinFame !== undefined && state.fame < ev.requiresMinFame) return false;
    if (ev.uniquePerLife && state.seenEventIds.includes(ev.id)) return false;
    return true;
  });

  if (eligible.length === 0) return null;

  const mandatoryMilestone = eligible.find(
    (e) => e.uniquePerLife && e.minAge === state.age && e.maxAge === state.age,
  );
  if (mandatoryMilestone) return mandatoryMilestone;

  // Prefer unseen events; avoid repeating any recently seen event back-to-back
  const unseen = eligible.filter((e) => !state.seenEventIds.includes(e.id));
  if (unseen.length > 0) {
    return unseen[randInt(0, unseen.length - 1, rng)];
  }

  const recentIds = state.seenEventIds.slice(-6);
  const cooledDown = eligible.filter((e) => !recentIds.includes(e.id));
  if (cooledDown.length === 0) return eligible[randInt(0, eligible.length - 1, rng)];
  return cooledDown[randInt(0, cooledDown.length - 1, rng)];
}

export function advanceOneYear(prevState: LifeState, rng: RNG = Math.random): LifeState {
  if (!prevState.alive || prevState.activeEvent || prevState.pendingPolice) {
    return prevState;
  }

  const updatedSnapshots = pushTimeMachineSnapshot(prevState);

  let next: LifeState = {
    ...prevState,
    age: prevState.age + 1,
    historySnapshots: updatedSnapshots,
    queuedEvents: [],
    actionsTakenThisYear: [],
    escapeAttemptedThisYear: false,
    atticSearchedThisYear: false,
    lastOutcomeToast: null,
    logs: [...prevState.logs],
    relationships: prevState.relationships.map((r) =>
      r.alive ? { ...r, age: r.age + 1, yearsKnown: r.yearsKnown + 1 } : r,
    ),
    properties: prevState.properties.map((p) => ({ ...p })),
    vehicles: prevState.vehicles.map((v) => ({ ...v })),
    markets: prevState.markets.map((m) => ({ ...m })),
    holdings: prevState.holdings.map((h) => ({ ...h })),
    illnesses: [...prevState.illnesses],
    seenEventIds: [...prevState.seenEventIds],
  };

  const age = next.age;

  // 1. Prison handling
  if (next.inPrison) {
    next.prisonYearsLeft = Math.max(0, next.prisonYearsLeft - 1);
    next.prisonYearsServed += 1;
    next.happiness = clamp(next.happiness - 4);
    next.health = clamp(next.health - 2);
    if (next.prisonYearsLeft === 0) {
      next.inPrison = false;
      next.prisonReason = undefined;
      next.happiness = clamp(next.happiness + 16);
      next.logs = addLog(
        next.logs,
        age,
        'Chấp hành xong án phạt tù, bước qua cổng trại giam hít thở bầu không khí tự do!',
        'crime',
        'Tự do',
        rng,
      );
    } else {
      next.logs = addLog(
        next.logs,
        age,
        `Thụ án trong trại giam. Còn lại ${next.prisonYearsLeft} năm cải tạo.`,
        'crime',
        undefined,
        rng,
      );
    }
  }

  // 2. School & University progression
  if (!next.inPrison) {
    if (age === 3 && next.education === 'none') {
      next.education = 'preschool';
      next.logs = addLog(
        next.logs,
        age,
        'Ngày đầu đeo balo con vịt đi học Mẫu giáo, vừa vào cổng đã ngoái lại nhìn mẹ.',
        'school',
        'Mẫu giáo',
        rng,
      );
    } else if (age === 6) {
      next.education = 'primary';
      next.logs = addLog(
        next.logs,
        age,
        'Khai giảng vào lớp 1 Trường Tiểu học, bắt đầu tập viết nét chữ đầu tiên.',
        'school',
        'Cấp 1',
        rng,
      );
    } else if (age === 11) {
      next.education = 'middle_school';
      next.logs = addLog(
        next.logs,
        age,
        'Chuyển cấp lên Trường Trung học Cơ sở (Cấp 2), đeo khăn quàng đỏ trên vai.',
        'school',
        'Cấp 2',
        rng,
      );
    } else if (age === 15) {
      next.education = 'high_school';
      next.logs = addLog(
        next.logs,
        age,
        'Đỗ vào Trường Trung học Phổ thông (Cấp 3), bước vào tuổi thanh xuân rực rỡ.',
        'school',
        'Cấp 3',
        rng,
      );
    } else if (age === 18 && next.education === 'high_school') {
      const rank =
        next.schoolPerformance >= 82
          ? 'Loại Giỏi'
          : next.schoolPerformance >= 62
            ? 'Loại Khá'
            : 'Loại Trung bình';
      next.logs = addLog(
        next.logs,
        age,
        `Hoàn thành chương trình THPT (${rank}). Bạn có thể đăng ký Đại học hoặc đi làm lập nghiệp ngay trong mục Sự nghiệp!`,
        'school',
        'Tốt nghiệp THPT',
        rng,
      );
      next.dateCandidates = generateDateCandidates(age, next.gender, rng);
    }

    // School club annual passive boost
    if (
      next.schoolClubId &&
      (age <= 18 || next.education === 'university_enrolled')
    ) {
      const club = SCHOOL_CLUBS.find((c) => c.id === next.schoolClubId);
      if (club) {
        if (club.statKey === 'smarts') next.smarts = clamp(next.smarts + 3);
        if (club.statKey === 'health') next.health = clamp(next.health + 3);
        if (club.statKey === 'fame') {
          next.looks = clamp(next.looks + 2);
          next.fame = clamp(next.fame + 2);
        }
      }
    }

    // Teen pocket money (12 - 17)
    if (age >= 12 && age <= 17) {
      const baseAllowance = FAMILY_WEALTH_CATALOG[next.familyWealth].teenAllowance;
      const mult = next.talent === 'tycoon' ? 1.25 : 1;
      const allowance = Math.round(baseAllowance * mult);
      next.cash += allowance;
      next.totalEarned += allowance;
    }

    // University progression
    if (next.education === 'university_enrolled' && next.enrolledMajor) {
      const majorInfo = UNIVERSITY_MAJORS[next.enrolledMajor];
      next.universityYearsCompleted += 1;
      const hasScholarship = next.smarts >= 84 && next.schoolPerformance >= 80;
      const parentsPay =
        next.familyWealth === 'rich' ||
        (next.familyWealth === 'middle' &&
          next.relationships.some((r) => (r.role === 'father' || r.role === 'mother') && r.alive));

      if (!hasScholarship && !parentsPay) {
        next.cash -= majorInfo.annualTuition;
      }

      if (next.universityYearsCompleted >= 4) {
        const majorId = next.enrolledMajor;
        next.education = 'university_grad';
        if (!next.degrees.includes(majorId)) {
          next.degrees = [...next.degrees, majorId];
        }
        next.enrolledMajor = undefined;
        next.smarts = clamp(next.smarts + 7);
        next.happiness = clamp(next.happiness + 12);
        next.highestTitle = `Cử nhân ${majorInfo.name}`;
        next.logs = addLog(
          next.logs,
          age,
          `Bảo vệ đồ án thành công, chính thức nhận bằng Đại học ngành ${majorInfo.name}!`,
          'school',
          'Tốt nghiệp ĐH',
          rng,
        );
      } else {
        next.logs = addLog(
          next.logs,
          age,
          `Hoàn thành năm thứ ${next.universityYearsCompleted}/4 chuyên ngành ${majorInfo.name}${hasScholarship ? ' (Học bổng toàn phần)' : parentsPay ? ' (Gia đình tài trợ học phí)' : ` (-${formatVND(majorInfo.annualTuition)} học phí)`}.`,
          'school',
          undefined,
          rng,
        );
      }
    }
  }

  // 3. Full-time Job Income, Promotions & Stress
  const activeCountry =
    COUNTRIES_CATALOG.find((c) => c.id === next.currentCountryId) ?? COUNTRIES_CATALOG[0];
  if (activeCountry.livingCostAnnual > 0 && !next.inPrison && age >= 18) {
    next.cash -= activeCountry.livingCostAnnual;
  }

  if (next.job && !next.inPrison) {
    const track = CAREER_TRACKS.find((t) => t.id === next.job?.trackId);
    const gross = Math.round(next.job.salary * activeCountry.salaryMultiplier);
    const taxRate = gross < 180_000_000 ? 0.05 : gross < 600_000_000 ? 0.12 : 0.2;
    const tycoonBonus = next.talent === 'tycoon' ? 1.08 : 1;
    const netPay = Math.round(gross * (1 - taxRate) * tycoonBonus);

    next.cash += netPay;
    next.totalEarned += netPay;
    next.yearsWorkedTotal += 1;

    const updatedJob = {
      ...next.job,
      yearsInTrack: next.job.yearsInTrack + 1,
      yearsInTier: next.job.yearsInTier + 1,
      performance: clamp(next.job.performance + randInt(-3, 5, rng) + (next.smarts >= 75 ? 2 : 0)),
    };

    if (track) {
      next.stress = clamp(next.stress + track.stressPerYear - 5);
      if (track.fameGainPerYear) {
        const fameBoost = Math.round(
          track.fameGainPerYear * (next.talent === 'artist' ? 1.4 : 1),
        );
        next.fame = clamp(next.fame + fameBoost);
      }

      const currentTier = track.tiers[updatedJob.tierIndex];
      const nextTier = track.tiers[updatedJob.tierIndex + 1];

      if (
        nextTier &&
        updatedJob.yearsInTier >= currentTier.minYearsInTier &&
        updatedJob.performance >= 72
      ) {
        updatedJob.tierIndex += 1;
        updatedJob.yearsInTier = 0;
        updatedJob.title = nextTier.title;
        updatedJob.salary = nextTier.baseSalary;
        next.highestTitle = nextTier.title;
        next.happiness = clamp(next.happiness + 12);
        next.logs = addLog(
          next.logs,
          age,
          `Thăng chức xuất sắc lên vị trí ${nextTier.title} với mức lương mới ${formatVND(nextTier.baseSalary)}/năm! (Thu nhập năm qua: +${formatVND(netPay)})`,
          'career',
          'Thăng chức',
          rng,
        );
      } else {
        const annualRaise = 1 + (updatedJob.performance >= 80 ? 0.06 : 0.035);
        updatedJob.salary = Math.round(updatedJob.salary * annualRaise);
        next.logs = addLog(
          next.logs,
          age,
          `Làm việc ở vị trí ${updatedJob.title}, thực lĩnh sau thuế +${formatVND(netPay)}.`,
          'career',
          undefined,
          rng,
        );
      }
    }

    if (updatedJob.performance < 18 && rng() < 0.45) {
      next.logs = addLog(
        next.logs,
        age,
        `Bị sa thải khỏi vị trí ${updatedJob.title} do hiệu suất công việc quá bết bát!`,
        'career',
        'Mất việc',
        rng,
      );
      next.job = null;
      next.happiness = clamp(next.happiness - 18);
    } else {
      next.job = updatedJob;
    }
  } else if (next.isRetired && next.pensionAnnual > 0 && !next.inPrison) {
    next.cash += next.pensionAnnual;
    next.totalEarned += next.pensionAnnual;
    next.stress = clamp(next.stress - 8);
    next.logs = addLog(
      next.logs,
      age,
      `Nhận lương hưu an dưỡng tuổi già +${formatVND(next.pensionAnnual)}.`,
      'money',
      undefined,
      rng,
    );
  } else {
    next.stress = clamp(next.stress - 6);
  }

  // 3b. Military, Business, Pets, Heirlooms, Universe Packs & Social Media passive ticks
  next = tickMilitaryAnnual(next, rng);
  next = tickBusinessAnnual(next, rng);
  next = tickPetsAnnual(next, rng);
  next = tickHeirloomsAnnual(next);
  next = tickUniverseAnnual(next, rng);
  next = tickOmegaAnnual(next, rng);

  if (next.mafia && !next.inPrison) {
    next.mafia = {
      ...next.mafia,
      yearsInSyndicate: next.mafia.yearsInSyndicate + 1,
    };
  }

  if (next.socialFollowers >= 40_000 && !next.inPrison) {
    const creatorRev = Math.round(next.socialFollowers * 95);
    next.cash += creatorRev;
    next.totalEarned += creatorRev;
  }

  if (next.addictions.includes('alcohol')) {
    next.health = clamp(next.health - 5);
    next.looks = clamp(next.looks - 2);
  }
  if (next.addictions.includes('gambling') && !next.inPrison) {
    const leakLoss = randInt(3_000_000, 22_000_000, rng);
    next.cash -= leakLoss;
    next.happiness = clamp(next.happiness - 4);
  }

  // 4. Fame endorsement passive income
  if (next.fame >= 45 && !next.inPrison) {
    const endorsePay = Math.round(next.fame * 1_400_000);
    next.cash += endorsePay;
    next.totalEarned += endorsePay;
    next.fame = clamp(next.fame - 2);
    next.logs = addLog(
      next.logs,
      age,
      `Thu nhập bản quyền hình ảnh & quảng cáo nhờ danh tiếng: +${formatVND(endorsePay)}.`,
      'fame',
      undefined,
      rng,
    );
  }

  // 5. Global Macro-Economy Cycle, Real Estate, Vehicles, Auction Collectibles & Markets
  next.dnaDramaTestedThisYear = false;
  const macroTick = tickMacroEconomyCycle(next, rng);
  next.macroCycle = macroTick.cycle;
  if (macroTick.survivedCrashDelta > 0) {
    next.survivedCrashCount = (next.survivedCrashCount ?? 0) + macroTick.survivedCrashDelta;
  }
  if (macroTick.headlineLog) {
    next.logs = addLog(next.logs, age, macroTick.headlineLog, 'money', 'Kinh tế Vĩ mô', rng);
  }
  const activeMacro = macroTick.cycle;

  if ((next.auctionVault?.length ?? 0) > 0) {
    next.auctionVault = (next.auctionVault ?? []).map((a) => ({
      ...a,
      currentValue: Math.round(a.currentValue * (1 + randInt(9, 19, rng) / 100)),
    }));
  }

  let totalNetRent = 0;
  next.properties = next.properties.map((prop) => {
    const catalog = PROPERTY_CATALOG.find((c) => c.id === prop.catalogId);
    const vol = catalog?.volatility ?? 0.08;
    const growth = (rng() * 2 - 0.55) * vol + activeMacro.realEstateBonusPct / 100;
    const newValue = Math.max(200_000_000, Math.round(prop.currentValue * (1 + growth)));
    const newRent = Math.round(newValue * (catalog?.annualRentYield ?? 0.05));
    const maint = Math.round(newValue * (catalog?.maintenanceRate ?? 0.01));

    if (prop.isRentedOut && !next.inPrison) {
      totalNetRent += newRent - maint;
    } else {
      totalNetRent -= maint;
    }

    return {
      ...prop,
      currentValue: newValue,
      annualRent: newRent,
      maintenanceCost: maint,
      condition: clamp(prop.condition - randInt(1, 3, rng)),
    };
  });

  if (next.properties.length > 0 && totalNetRent !== 0) {
    next.cash += totalNetRent;
    if (totalNetRent > 0) next.totalEarned += totalNetRent;
    next.logs = addLog(
      next.logs,
      age,
      totalNetRent >= 0
        ? `Dòng tiền ròng từ cho thuê bất động sản (đã trừ phí bảo trì): +${formatVND(totalNetRent)}.`
        : `Chi phí bảo trì bất động sản chưa khai thác: ${formatVND(totalNetRent)}.`,
      'money',
      undefined,
      rng,
    );
  }

  next.vehicles = next.vehicles.map((v) => ({
    ...v,
    currentValue: Math.max(
      Math.round(v.purchasePrice * 0.18),
      Math.round(v.currentValue * 0.91),
    ),
  }));

  next.markets = next.markets.map((m) => {
    let pct = 0;
    if (m.id === 'gold') pct = randInt(-5, 14, rng) + activeMacro.goldBonusPct;
    else if (m.id === 'vn30') pct = randInt(-18, 28, rng) + activeMacro.stockBonusPct;
    else pct = randInt(-55, 125, rng) + activeMacro.cryptoBonusPct;
    pct = Math.max(-75, pct);
    const updatedPrice = Math.max(500_000, Math.round(m.unitPrice * (1 + pct / 100)));
    return {
      ...m,
      unitPrice: updatedPrice,
      lastChangePct: pct,
    };
  });

  // 6. Family & NPC mortality + Parent inheritance
  next.relationships = next.relationships.map((person) => {
    if (!person.alive) return person;

    // Update child occupation labels as they grow
    let occ = person.occupation;
    if (person.role === 'child' || person.role === 'sibling') {
      if (person.age < 3) occ = 'Em bé';
      else if (person.age < 6) occ = 'Mẫu giáo';
      else if (person.age < 11) occ = 'Học sinh Tiểu học';
      else if (person.age < 15) occ = 'Học sinh THCS';
      else if (person.age < 18) occ = 'Học sinh THPT';
      else if (person.age === 18 || occ.startsWith('Học sinh')) {
        const adultJobs = [
          'Chuyên viên Kinh doanh',
          'Lập trình viên',
          'Kế toán doanh nghiệp',
          'Thiết kế đồ họa',
          'Giáo viên',
          'Kiến trúc sư',
        ];
        occ = adultJobs[randInt(0, adultJobs.length - 1, rng)];
      }
    }

    let died = false;
    if (person.age >= 68) {
      const deathProb = (person.age - 65) * 0.024;
      if (rng() < deathProb) died = true;
    }

    if (died) {
      next.happiness = clamp(next.happiness - 18);
      if (person.role === 'father' || person.role === 'mother') {
        const label = person.role === 'father' ? 'Cha' : 'Mẹ';
        const survivingOtherParent = next.relationships.some(
          (other) =>
            other.id !== person.id &&
            (other.role === 'father' || other.role === 'mother') &&
            other.alive,
        );
        if (!survivingOtherParent && person.relationship >= 40) {
          const bequest = Math.round(person.wealth * 9_500_000);
          next.cash += bequest;
          next.totalEarned += bequest;
          next.logs = addLog(
            next.logs,
            age,
            `${label} bạn (${person.name}) qua đời ở tuổi ${person.age}. Gia đình để lại cho bạn phần di sản ${formatVND(bequest)}.`,
            'family',
            'Tang sự',
            rng,
          );
        } else {
          next.logs = addLog(
            next.logs,
            age,
            `${label} bạn (${person.name}) đã trút hơi thở cuối cùng ở tuổi ${person.age}.`,
            'family',
            'Tang sự',
            rng,
          );
        }
      } else {
        next.logs = addLog(
          next.logs,
          age,
          `${person.name} (${person.age} tuổi) đã qua đời vì tuổi cao sức yếu.`,
          'family',
          'Tang sự',
          rng,
        );
      }
      return { ...person, occupation: occ, alive: false };
    }

    return { ...person, occupation: occ };
  });

  // 7. Health, Stress, Illnesses & Player Survival
  if (next.stress >= 85) {
    next.health = clamp(next.health - 7);
    next.happiness = clamp(next.happiness - 6);
    if (
      rng() < 0.35 &&
      !next.illnesses.some((il) => il.id === 'burnout' || il.id === 'hypertension')
    ) {
      const stressIll = ILLNESS_CATALOG.find(
        (i) => i.id === (age >= 40 ? 'hypertension' : 'burnout'),
      );
      if (stressIll) {
        next.illnesses.push(stressIll);
        next.logs = addLog(
          next.logs,
          age,
          `Làm việc căng thẳng quá độ khiến bạn phát bệnh: ${stressIll.name}! Hãy đi khám bác sĩ sớm.`,
          'health',
          'Báo động sức khỏe',
          rng,
        );
      }
    }
  }

  // Random age-appropriate illness contraction
  const sickResist = next.talent === 'athlete' ? 0.035 : 0.075;
  if (age >= 4 && next.illnesses.length < 2 && rng() < sickResist) {
    const candidates = ILLNESS_CATALOG.filter((il) => {
      if (next.illnesses.some((cur) => cur.id === il.id)) return false;
      if (il.id === 'gastritis' || il.id === 'burnout') return age >= 16;
      if (il.id === 'hypertension' || il.id === 'disc_hernia') return age >= 32;
      if (il.id === 'severe_tumor') return age >= 48 && rng() < 0.22;
      return true;
    });
    if (candidates.length > 0) {
      const picked = candidates[randInt(0, candidates.length - 1, rng)];
      next.illnesses.push(picked);
      next.logs = addLog(
        next.logs,
        age,
        `Cơ thể xuất hiện triệu chứng bất thường — bạn mắc chứng ${picked.name}.`,
        'health',
        'Đổ bệnh',
        rng,
      );
    }
  }

  // Parents care for sick minors (< 18) automatically
  const hasLivingParent = next.relationships.some(
    (r) => (r.role === 'father' || r.role === 'mother') && r.alive,
  );
  if (age < 18 && hasLivingParent && next.illnesses.length > 0) {
    const remaining: typeof next.illnesses = [];
    for (const il of next.illnesses) {
      if (il.severity !== 'severe' && rng() < 0.65) {
        next.health = clamp(next.health + 6);
        next.logs = addLog(
          next.logs,
          age,
          `Cha mẹ đưa bạn đi khám và chăm sóc tận tình giúp khỏi hẳn chứng ${il.name}.`,
          'health',
          'Khỏi bệnh',
          rng,
        );
      } else {
        remaining.push(il);
      }
    }
    next.illnesses = remaining;
  }

  for (const il of next.illnesses) {
    next.health = clamp(next.health - il.annualHealthDrain);
  }

  if (age >= 55 && !next.vampire?.isVampire) {
    const agingDrain = age >= 85 ? randInt(3, 7, rng) : age >= 70 ? randInt(2, 4, rng) : randInt(0, 2, rng);
    next.health = clamp(next.health - agingDrain);
  }

  // Mortality Check (Vampires are immortal against old age and only perish when health <= 0!)
  let diedReason: string | null = null;
  if (next.health <= 0) {
    diedReason =
      next.vampire?.isVampire && next.vampire.bloodThirst >= 85
        ? 'Hóa thành tro bụi do cơn khát máu Huyết Tộc cạn kiệt sinh lực'
        : next.illnesses.length > 0
          ? `Qua đời do biến chứng nặng của bệnh ${next.illnesses[0].name}`
          : 'Qua đời do suy kiệt sức khỏe trầm trọng';
  } else if (age >= 74 && !next.vampire?.isVampire) {
    const ageFactor = (age - 72) * 0.018 + (100 - next.health) * 0.0025;
    if (age >= 108 || rng() < ageFactor) {
      diedReason = 'An nhiên nhắm mắt xuôi tay vì tuổi cao sức yếu giữa vòng tay gia đình';
    }
  }

  if (diedReason) {
    next.alive = false;
    next.causeOfDeath = diedReason;
    next.activeEvent = null;
    next.logs = addLog(
      next.logs,
      age,
      `Hành trình nhân sinh khép lại ở tuổi ${age}: ${diedReason}. Tổng gia sản để lại: ${formatVND(calculateNetWorth(next))}.`,
      'death',
      'Hưởng thọ',
      rng,
    );
    return next;
  }

  // Refresh dating pool periodically for adults
  if (age >= 18 && next.dateCandidates.length === 0) {
    next.dateCandidates = generateDateCandidates(age, next.gender, rng);
  }

  // 8. Pick Yearly Branching Events (Butterfly-Effect Multi-Year Payoffs + Chained Adult Situations!)
  const dueArc = popDueStoryArcEvent(next, rng);
  next.pendingStoryArcs = dueArc.remainingArcs;
  if (dueArc.completedKey) {
    next.completedStoryArcKeys = [
      ...(next.completedStoryArcKeys ?? []),
      dueArc.completedKey,
    ];
  }

  const staticEvent = selectAnnualEvent(next, rng);
  const { primary: plannedPrimary, queued: plannedQueued } = buildAnnualBitLifeEvents(
    next,
    staticEvent,
    rng,
  );
  const pickedEvent = dueArc.event ?? plannedPrimary;
  const queued = dueArc.event
    ? plannedPrimary
      ? [{ ...plannedPrimary, queueStepLabel: 'Tình huống 2/2' }]
      : plannedQueued
    : plannedQueued;
  if (pickedEvent) {
    next.activeEvent =
      dueArc.event && queued.length > 0
        ? { ...pickedEvent, queueStepLabel: 'Tình huống 1/2' }
        : pickedEvent;
    next.queuedEvents = queued;
    for (const evItem of [pickedEvent, ...queued]) {
      if (!next.seenEventIds.includes(evItem.id)) {
        next.seenEventIds.push(evItem.id);
      }
    }
  } else if (
    next.logs.filter((l) => l.age === age).length === 0
  ) {
    const quietLines = [
      'Một năm bình lặng trôi qua với những buổi sáng cà phê vỉa hè quen thuộc.',
      'Năm nay sóng yên biển lặng, sức khỏe và nhịp sống duy trì ổn định.',
      'Thời gian thấm thoắt thoi đưa, bốn mùa xuân hạ thu đông nhẹ nhàng khép lại.',
    ];
    next.logs = addLog(
      next.logs,
      age,
      quietLines[randInt(0, quietLines.length - 1, rng)],
      'age',
      undefined,
      rng,
    );
  }

  return evaluateChallenges(next, rng);
}

function pickWeightedOutcome(
  state: LifeState,
  outcomes: EventChoiceOutcome[],
  rng: RNG,
): EventChoiceOutcome {
  const qualified = outcomes.filter((o) => {
    if (o.minSmarts !== undefined && state.smarts < o.minSmarts) return false;
    if (o.minLooks !== undefined && state.looks < o.minLooks) return false;
    if (o.minHealth !== undefined && state.health < o.minHealth) return false;
    return true;
  });

  const pool = qualified.length > 0 ? qualified : outcomes;
  const totalWeight = pool.reduce((sum, o) => sum + (o.weight ?? 1), 0);
  let roll = rng() * totalWeight;
  for (const outcome of pool) {
    roll -= outcome.weight ?? 1;
    if (roll <= 0) return outcome;
  }
  return pool[pool.length - 1];
}

export function resolveEventChoice(
  state: LifeState,
  choiceId: string,
  rng: RNG = Math.random,
): LifeState {
  const ev = state.activeEvent;
  if (!ev) return state;
  const choice = ev.choices.find((c) => c.id === choiceId);
  if (!choice) return state;

  if (choice.costCash && state.cash < choice.costCash) {
    return {
      ...state,
      lastOutcomeToast: {
        title: 'Không đủ tiền mặt',
        text: `Bạn cần ít nhất ${formatVND(choice.costCash)} để chọn phương án này!`,
        tone: 'bad',
      },
    };
  }

  let next: LifeState = {
    ...state,
    cash: state.cash - (choice.costCash ?? 0),
    activeEvent: null,
  };

  const outcome = pickWeightedOutcome(next, choice.outcomes, rng);
  next = applyStatsDelta(next, outcome.delta);

  if (outcome.addIllnessId && !next.illnesses.some((i) => i.id === outcome.addIllnessId)) {
    const ill = ILLNESS_CATALOG.find((i) => i.id === outcome.addIllnessId);
    if (ill) next.illnesses = [...next.illnesses, ill];
  }

  if (outcome.jobPerformanceDelta && next.job) {
    next.job = {
      ...next.job,
      performance: clamp(next.job.performance + outcome.jobPerformanceDelta),
    };
  }

  if (outcome.salaryRaisePct && next.job) {
    next.job = {
      ...next.job,
      salary: Math.max(48_000_000, Math.round(next.job.salary * (1 + outcome.salaryRaisePct / 100))),
    };
  }

  if (outcome.promoteJob && next.job) {
    const track = CAREER_TRACKS.find((t) => t.id === next.job!.trackId);
    if (track && next.job.tierIndex < track.tiers.length - 1) {
      const nextTierIdx = next.job.tierIndex + 1;
      const nextTier = track.tiers[nextTierIdx];
      const newSal = Math.max(nextTier.baseSalary, Math.round(next.job.salary * 1.22));
      next.job = {
        ...next.job,
        tierIndex: nextTierIdx,
        title: nextTier.title,
        salary: newSal,
        yearsInTier: 0,
        performance: clamp(next.job.performance + 12),
      };
      next.highestTitle = nextTier.title;
      next.logs = addLog(
        next.logs,
        next.age,
        `🎖️ ĐẶC CÁCH THĂNG CHỨC lên "${nextTier.title}" (Lương mới: ${formatVND(newSal)}/năm)!`,
        'career',
        'Thăng chức nóng',
        rng,
      );
    } else {
      const bonusSal = Math.round(next.job.salary * 1.2);
      next.job = { ...next.job, salary: bonusSal };
    }
  }

  if (outcome.fireJob && next.job) {
    const lostTitle = next.job.title;
    next.job = null;
    next.logs = addLog(
      next.logs,
      next.age,
      `🚫 Bị buộc thôi việc khỏi vị trí "${lostTitle}" sau biến cố nghề nghiệp nghiêm trọng!`,
      'career',
      'Sa thải',
      rng,
    );
  }

  if (outcome.businessValuationDeltaPct && next.business) {
    next.business = {
      ...next.business,
      valuation: Math.max(
        150_000_000,
        Math.round(next.business.valuation * (1 + outcome.businessValuationDeltaPct / 100)),
      ),
      productQuality: clamp(
        next.business.productQuality + (outcome.businessValuationDeltaPct > 0 ? 5 : -8),
      ),
    };
  }

  if (outcome.targetPersonId && outcome.relationshipDelta) {
    next.relationships = next.relationships.map((r) =>
      r.id === outcome.targetPersonId
        ? { ...r, relationship: clamp(r.relationship + (outcome.relationshipDelta ?? 0)) }
        : r,
    );
  }

  if (outcome.enrollMajorId && next.education === 'high_school') {
    next.education = 'university_enrolled';
    next.enrolledMajor = outcome.enrollMajorId;
    next.universityYearsCompleted = 0;
  }

  if (outcome.grantStarterJobTrackId && !next.job && !next.inPrison) {
    const track = CAREER_TRACKS.find((t) => t.id === outcome.grantStarterJobTrackId);
    if (track) {
      const tier0 = track.tiers[0];
      next.job = {
        trackId: track.id,
        tierIndex: 0,
        title: tier0.title,
        salary: tier0.baseSalary,
        yearsInTrack: 0,
        yearsInTier: 0,
        performance: 76,
      };
      next.highestTitle = tier0.title;
    }
  }

  if (outcome.relationshipTarget && outcome.relationshipDelta) {
    next.relationships = next.relationships.map((r) => {
      if (!r.alive) return r;
      const matches =
        outcome.relationshipTarget === 'all' ||
        (outcome.relationshipTarget === 'parents' &&
          (r.role === 'father' || r.role === 'mother')) ||
        (outcome.relationshipTarget === 'partner' &&
          (r.role === 'partner' || r.role === 'spouse'));
      return matches
        ? { ...r, relationship: clamp(r.relationship + (outcome.relationshipDelta ?? 0)) }
        : r;
    });
  }

  if (outcome.addFriend) {
    const fGender: Gender = rng() < 0.5 ? 'male' : 'female';
    next.relationships = [
      ...next.relationships,
      {
        id: makeId('rel', rng),
        name: outcome.addFriend.name ?? generateVietnameseName(fGender, rng),
        gender: fGender,
        role: 'friend',
        age: Math.max(3, next.age + randInt(-2, 2, rng)),
        alive: true,
        relationship: randInt(68, 88, rng),
        looks: randInt(40, 90, rng),
        smarts: randInt(45, 92, rng),
        wealth: randInt(25, 85, rng),
        craziness: randInt(15, 65, rng),
        occupation: outcome.addFriend.occupation ?? 'Bạn đồng niên',
        yearsKnown: 1,
      },
    ];
  }

  if (outcome.scheduleStoryArc) {
    next.pendingStoryArcs = [...(next.pendingStoryArcs ?? []), outcome.scheduleStoryArc];
  }

  if (outcome.prisonYears && outcome.prisonYears > 0) {
    next.inPrison = true;
    next.prisonYearsLeft += outcome.prisonYears;
    next.prisonReason = outcome.prisonReason ?? 'Vi phạm pháp luật';
    next.criminalRecord += 1;
    if (next.job) {
      next.job = null;
    }
  }

  if (outcome.deathReason || next.health <= 0) {
    next.alive = false;
    next.causeOfDeath = outcome.deathReason ?? 'Qua đời do suy kiệt sức khỏe đột ngột';
  }

  const netHappiness = outcome.delta?.happiness ?? 0;
  const netCash = (outcome.delta?.cash ?? 0) - (choice.costCash ?? 0);
  const tone: 'good' | 'bad' | 'neutral' =
    outcome.prisonYears || outcome.fireJob || !next.alive || netHappiness < -3 || netCash < -5_000_000
      ? 'bad'
      : outcome.promoteJob ||
          (outcome.businessValuationDeltaPct ?? 0) > 0 ||
          netHappiness > 3 ||
          netCash > 0 ||
          (outcome.delta?.smarts ?? 0) > 2
        ? 'good'
        : 'neutral';

  next.logs = addLog(
    next.logs,
    next.age,
    `${ev.title}: ${outcome.text}`,
    ev.category,
    ev.contextBadge,
    rng,
  );
  next.lastOutcomeToast = {
    title: ev.title,
    text: outcome.text,
    tone,
  };

  if (next.alive && !next.pendingPolice && (next.queuedEvents?.length ?? 0) > 0) {
    const [nextQueued, ...restQueue] = next.queuedEvents!;
    next.activeEvent = nextQueued;
    next.queuedEvents = restQueue;
  } else {
    next.queuedEvents = [];
  }

  return next;
}

// ======================== CAREER & EDUCATION ACTIONS ========================

export function studyHarder(state: LifeState, rng: RNG = Math.random): LifeState {
  if (state.actionsTakenThisYear.includes('study')) {
    return {
      ...state,
      lastOutcomeToast: {
        title: 'Đã ôn luyện năm nay',
        text: 'Bạn đã dồn sức học tập trong năm nay rồi, hãy tăng tuổi tiếp tục nhé!',
        tone: 'neutral',
      },
    };
  }
  const smartGain = randInt(3, 6, rng);
  const perfGain = randInt(5, 10, rng);
  return {
    ...state,
    smarts: clamp(state.smarts + smartGain),
    schoolPerformance: clamp(state.schoolPerformance + perfGain),
    stress: clamp(state.stress + 5),
    actionsTakenThisYear: [...state.actionsTakenThisYear, 'study'],
    logs: addLog(
      state.logs,
      state.age,
      `Chăm chỉ cày đề suốt mùa thi, Trí tuệ +${smartGain} và kết quả học tập tăng lên ${clamp(state.schoolPerformance + perfGain)}%.`,
      'school',
      undefined,
      rng,
    ),
    lastOutcomeToast: {
      title: 'Học tập bứt phá',
      text: `Trí tuệ +${smartGain}, Thành tích trường lớp tăng lên ${clamp(state.schoolPerformance + perfGain)}%!`,
      tone: 'good',
    },
  };
}

export function enrollUniversity(
  state: LifeState,
  majorId: DegreeMajorId,
  rng: RNG = Math.random,
): LifeState {
  const major = UNIVERSITY_MAJORS[majorId];
  if (state.age < 18 || state.inPrison) return state;
  if (state.degrees.includes(majorId)) {
    return {
      ...state,
      lastOutcomeToast: {
        title: 'Đã có bằng ngành này',
        text: `Bạn đã tốt nghiệp ngành ${major.name} rồi!`,
        tone: 'neutral',
      },
    };
  }
  if (state.smarts < major.minSmarts) {
    return {
      ...state,
      lastOutcomeToast: {
        title: 'Chưa đủ điểm chuẩn đầu vào',
        text: `Ngành ${major.name} yêu cầu Trí tuệ tối thiểu ${major.minSmarts}% (hiện tại ${state.smarts}%). Hãy đọc sách tự học thêm!`,
        tone: 'bad',
      },
    };
  }

  const scholarship = state.smarts >= 84 && state.schoolPerformance >= 80;
  return {
    ...state,
    education: 'university_enrolled',
    enrolledMajor: majorId,
    universityYearsCompleted: 0,
    job: null,
    happiness: clamp(state.happiness + 10),
    logs: addLog(
      state.logs,
      state.age,
      `Trúng tuyển Đại học chuyên ngành ${major.name}${scholarship ? ' kèm Học bổng Tài năng 100%!' : '!'}`,
      'school',
      'Tân Sinh Viên',
      rng,
    ),
    lastOutcomeToast: {
      title: 'Trúng tuyển Đại học!',
      text: `Chính thức nhập học ngành ${major.name}${scholarship ? ' với Học bổng toàn phần 100%!' : '.'}`,
      tone: 'good',
    },
  };
}

export function checkJobEligibility(
  state: LifeState,
  track: CareerTrack,
): { eligible: boolean; reason?: string } {
  if (state.age < 18) return { eligible: false, reason: 'Chưa đủ 18 tuổi lao động chính thức' };
  if (state.inPrison) return { eligible: false, reason: 'Đang thụ án trong trại giam' };
  if (state.education === 'university_enrolled') {
    return { eligible: false, reason: 'Đang theo học Đại học chính quy (hãy làm việc bán thời gian)' };
  }
  if (track.cleanRecordRequired && state.criminalRecord > 0) {
    return { eligible: false, reason: 'Lý lịch tư pháp có án tích, hồ sơ bị loại ngay vòng gửi xe' };
  }
  if (track.requiredDegrees && track.requiredDegrees.length > 0) {
    const hasDeg = track.requiredDegrees.some((d) => state.degrees.includes(d));
    const geniusBypass = track.id === 'software_eng' && state.smarts >= 88;
    if (!hasDeg && !geniusBypass) {
      const names = track.requiredDegrees.map((d) => UNIVERSITY_MAJORS[d].name).join(' hoặc ');
      return { eligible: false, reason: `Yêu cầu bằng Đại học: ${names}` };
    }
  }
  if (track.minSmarts && state.smarts < track.minSmarts) {
    return { eligible: false, reason: `Yêu cầu Trí tuệ >= ${track.minSmarts}%` };
  }
  if (track.minLooks && state.looks < track.minLooks) {
    return { eligible: false, reason: `Yêu cầu Ngoại hình >= ${track.minLooks}%` };
  }
  if (track.minHealth && state.health < track.minHealth) {
    return { eligible: false, reason: `Yêu cầu Sức khỏe >= ${track.minHealth}%` };
  }
  return { eligible: true };
}

export function completeJobInterview(
  state: LifeState,
  trackId: string,
  passedQuiz: boolean,
  rng: RNG = Math.random,
): LifeState {
  const track = CAREER_TRACKS.find((t) => t.id === trackId);
  if (!track) return state;

  if (!passedQuiz) {
    return {
      ...state,
      happiness: clamp(state.happiness - 6),
      logs: addLog(
        state.logs,
        state.age,
        `Trượt vòng phỏng vấn vị trí ${track.tiers[0].title} vì trả lời câu hỏi tình huống đi vào lòng đất.`,
        'career',
        undefined,
        rng,
      ),
      lastOutcomeToast: {
        title: 'Trượt phỏng vấn',
        text: 'Nhà tuyển dụng lắc đầu ngao ngán và hẹn bạn dịp khác!',
        tone: 'bad',
      },
    };
  }

  const tier0 = track.tiers[0];
  return {
    ...state,
    isRetired: false,
    job: {
      trackId: track.id,
      tierIndex: 0,
      title: tier0.title,
      salary: tier0.baseSalary,
      yearsInTrack: 0,
      yearsInTier: 0,
      performance: randInt(62, 78, rng),
    },
    highestTitle:
      state.highestTitle === 'Công dân tự do' ? tier0.title : state.highestTitle,
    happiness: clamp(state.happiness + 10),
    logs: addLog(
      state.logs,
      state.age,
      `Vượt qua phỏng vấn xuất sắc! Chính thức nhận việc ${tier0.title} với mức lương ${formatVND(tier0.baseSalary)}/năm.`,
      'career',
      'Nhận việc mới',
      rng,
    ),
    lastOutcomeToast: {
      title: 'Trúng tuyển!',
      text: `Chúc mừng tân ${tier0.title} (${formatVND(tier0.baseSalary)}/năm)!`,
      tone: 'good',
    },
  };
}

export function workHarder(state: LifeState, rng: RNG = Math.random): LifeState {
  if (!state.job) return state;
  if (state.actionsTakenThisYear.includes('work_hard')) {
    return {
      ...state,
      lastOutcomeToast: {
        title: 'Đã cày hết công suất',
        text: 'Năm nay bạn đã tăng ca hết mình rồi, coi chừng kiệt sức!',
        tone: 'neutral',
      },
    };
  }
  const perfBoost = randInt(8, 15, rng);
  return {
    ...state,
    job: {
      ...state.job,
      performance: clamp(state.job.performance + perfBoost),
    },
    stress: clamp(state.stress + 9),
    happiness: clamp(state.happiness - 2),
    actionsTakenThisYear: [...state.actionsTakenThisYear, 'work_hard'],
    logs: addLog(
      state.logs,
      state.age,
      `Xung phong ôm việc khó và tăng ca tối mặt tại công ty (Hiệu suất +${perfBoost}%, Áp lực +9).`,
      'career',
      undefined,
      rng,
    ),
    lastOutcomeToast: {
      title: 'Ghi điểm với cấp trên',
      text: `Hiệu suất công việc tăng lên ${clamp(state.job.performance + perfBoost)}%!`,
      tone: 'good',
    },
  };
}

export function askForRaise(state: LifeState, rng: RNG = Math.random): LifeState {
  if (!state.job) return state;
  if (state.actionsTakenThisYear.includes('ask_raise')) {
    return {
      ...state,
      lastOutcomeToast: {
        title: 'Đã đề xuất năm nay',
        text: 'Mỗi năm chỉ nên đàm phán lương với sếp một lần thôi!',
        tone: 'neutral',
      },
    };
  }

  const success = state.job.performance >= 76 && rng() < 0.78;
  if (success) {
    const newSalary = Math.round(state.job.salary * 1.12);
    return {
      ...state,
      job: { ...state.job, salary: newSalary },
      happiness: clamp(state.happiness + 8),
      actionsTakenThisYear: [...state.actionsTakenThisYear, 'ask_raise'],
      logs: addLog(
        state.logs,
        state.age,
        `Đàm phán lương thành công! Mức lương mới tăng 12% lên ${formatVND(newSalary)}/năm.`,
        'career',
        'Tăng lương',
        rng,
      ),
      lastOutcomeToast: {
        title: 'Tăng lương 12%!',
        text: `Sếp gật đầu duyệt mức lương mới ${formatVND(newSalary)}/năm.`,
        tone: 'good',
      },
    };
  }

  return {
    ...state,
    happiness: clamp(state.happiness - 4),
    actionsTakenThisYear: [...state.actionsTakenThisYear, 'ask_raise'],
    logs: addLog(
      state.logs,
      state.age,
      'Đề xuất tăng lương bị sếp từ chối khéo với lý do "kinh tế năm nay đang khó khăn chung".',
      'career',
      undefined,
      rng,
    ),
    lastOutcomeToast: {
      title: 'Bị từ chối tăng lương',
      text: 'Hãy nâng hiệu suất công việc trên 76% rồi thử lại năm sau!',
      tone: 'bad',
    },
  };
}

export function retireOrQuitJob(state: LifeState, rng: RNG = Math.random): LifeState {
  if (!state.job) return state;
  const oldJob = state.job;
  if (state.age >= 55 && state.yearsWorkedTotal >= 10) {
    const pension = Math.round(oldJob.salary * 0.45);
    return {
      ...state,
      job: null,
      isRetired: true,
      pensionAnnual: pension,
      stress: clamp(state.stress - 25),
      happiness: clamp(state.happiness + 12),
      logs: addLog(
        state.logs,
        state.age,
        `Chính thức nghỉ hưu sau chặng đường dài cống hiến ở vị trí ${oldJob.title}, hưởng lương hưu ${formatVND(pension)}/năm.`,
        'career',
        'Nghỉ hưu',
        rng,
      ),
      lastOutcomeToast: {
        title: 'Nghỉ hưu an nhàn',
        text: `Chế độ lương hưu trọn đời: ${formatVND(pension)}/năm.`,
        tone: 'good',
      },
    };
  }

  return {
    ...state,
    job: null,
    stress: clamp(state.stress - 15),
    logs: addLog(
      state.logs,
      state.age,
      `Nộp đơn xin nghỉ việc vị trí ${oldJob.title} để tìm hướng đi mới.`,
      'career',
      undefined,
      rng,
    ),
    lastOutcomeToast: {
      title: 'Đã nghỉ việc',
      text: `Bạn đã rời khỏi vị trí ${oldJob.title}.`,
      tone: 'neutral',
    },
  };
}

export function doPartTimeGig(
  state: LifeState,
  gigId: string,
  rng: RNG = Math.random,
): LifeState {
  if (state.age < 15 || state.inPrison) return state;
  const key = `gig_${gigId}`;
  if (state.actionsTakenThisYear.includes(key)) {
    return {
      ...state,
      lastOutcomeToast: {
        title: 'Đã cày job này năm nay',
        text: 'Hãy chọn việc làm thêm khác hoặc qua năm mới để tiếp tục!',
        tone: 'neutral',
      },
    };
  }
  const gig = PART_TIME_GIGS.find((g) => g.id === gigId);
  if (!gig) return state;

  const earn = Math.round(gig.pay * (state.talent === 'tycoon' ? 1.15 : 1));
  return {
    ...state,
    cash: state.cash + earn,
    totalEarned: state.totalEarned + earn,
    stress: clamp(state.stress + gig.stressCost),
    health: clamp(state.health - gig.healthCost),
    actionsTakenThisYear: [...state.actionsTakenThisYear, key],
    logs: addLog(
      state.logs,
      state.age,
      `Làm thêm "${gig.name}" kiếm được +${formatVND(earn)}.`,
      'money',
      undefined,
      rng,
    ),
    lastOutcomeToast: {
      title: gig.name,
      text: `Bỏ túi +${formatVND(earn)} tiền công mồ hôi nước mắt!`,
      tone: 'good',
    },
  };
}

// ======================== RELATIONSHIPS & LOVE ========================

export function interactWithPerson(
  state: LifeState,
  personId: string,
  action: 'chat' | 'compliment' | 'gift' | 'give_money' | 'ask_money' | 'argue',
  rng: RNG = Math.random,
): LifeState {
  const person = state.relationships.find((r) => r.id === personId && r.alive);
  if (!person) return state;

  const actionKey = `rel_${personId}_${action}`;
  if (state.actionsTakenThisYear.includes(actionKey)) {
    return {
      ...state,
      lastOutcomeToast: {
        title: 'Đã tương tác năm nay',
        text: `Bạn đã thực hiện hành động này với ${person.name} trong năm nay rồi.`,
        tone: 'neutral',
      },
    };
  }

  let relDelta = 0;
  let cashDelta = 0;
  let happyDelta = 0;
  let karmaDelta = 0;
  let logText = '';
  let tone: 'good' | 'bad' | 'neutral' = 'good';

  if (action === 'chat') {
    relDelta = randInt(5, 11, rng);
    happyDelta = 4;
    logText = `Dành buổi tối ngồi tâm sự chuyện đời cùng ${person.name}, hai người hiểu nhau hơn hẳn.`;
  } else if (action === 'compliment') {
    relDelta = randInt(4, 9, rng);
    happyDelta = 3;
    logText = `Dành lời khen chân thành khiến ${person.name} cười tươi suốt cả ngày.`;
  } else if (action === 'gift') {
    const giftCost = 2_000_000;
    if (state.cash < giftCost) {
      return {
        ...state,
        lastOutcomeToast: {
          title: 'Chưa đủ tiền mua quà',
          text: `Cần ${formatVND(giftCost)} để mua món quà tươm tất tặng ${person.name}.`,
          tone: 'bad',
        },
      };
    }
    cashDelta = -giftCost;
    relDelta = randInt(10, 18, rng);
    happyDelta = 6;
    karmaDelta = 4;
    logText = `Mua hộp quà tinh tế trị giá ${formatVND(giftCost)} tặng ${person.name} nhân dịp đặc biệt.`;
  } else if (action === 'give_money') {
    const amount = 20_000_000;
    if (state.cash < amount) {
      return {
        ...state,
        lastOutcomeToast: {
          title: 'Không đủ 20 triệu',
          text: 'Túi tiền chưa cho phép hào phóng lúc này!',
          tone: 'bad',
        },
      };
    }
    cashDelta = -amount;
    relDelta = randInt(15, 25, rng);
    happyDelta = 9;
    karmaDelta = 10;
    logText = `Biếu tặng ${person.name} ${formatVND(amount)} tiêu xài rủng rỉnh!`;
  } else if (action === 'ask_money') {
    const canGive =
      (person.role === 'father' || person.role === 'mother' || person.role === 'spouse') &&
      person.relationship >= 60 &&
      person.wealth >= 30 &&
      rng() < 0.72;
    if (canGive) {
      const support = Math.round(person.wealth * 350_000);
      cashDelta = support;
      relDelta = -4;
      happyDelta = 6;
      logText = `${person.name} thương tình dúi cho bạn ${formatVND(support)} trang trải cuộc sống.`;
    } else {
      relDelta = -8;
      happyDelta = -4;
      tone = 'bad';
      logText = `Ngỏ lời xin tiền ${person.name} nhưng bị từ chối thẳng thừng kèm ánh mắt thất vọng.`;
    }
  } else if (action === 'argue') {
    relDelta = -randInt(14, 26, rng);
    happyDelta = -6;
    karmaDelta = -5;
    tone = 'bad';
    logText = `Cãi vã nảy lửa với ${person.name} làm tình cảm sứt mẻ nghiêm trọng.`;
  }

  return {
    ...state,
    cash: state.cash + cashDelta,
    totalEarned: cashDelta > 0 ? state.totalEarned + cashDelta : state.totalEarned,
    happiness: clamp(state.happiness + happyDelta),
    karma: clamp(state.karma + karmaDelta),
    actionsTakenThisYear: [...state.actionsTakenThisYear, actionKey],
    relationships: state.relationships.map((r) =>
      r.id === personId ? { ...r, relationship: clamp(r.relationship + relDelta) } : r,
    ),
    logs: addLog(state.logs, state.age, logText, 'family', undefined, rng),
    lastOutcomeToast: {
      title: person.name,
      text: logText,
      tone,
    },
  };
}

export function refreshDateCandidates(state: LifeState, rng: RNG = Math.random): LifeState {
  if (state.age < 18) return state;
  return {
    ...state,
    dateCandidates: generateDateCandidates(state.age, state.gender, rng),
  };
}

export function startDatingCandidate(
  state: LifeState,
  candidateId: string,
  rng: RNG = Math.random,
): LifeState {
  const hasPartner = state.relationships.some(
    (r) => (r.role === 'partner' || r.role === 'spouse') && r.alive,
  );
  if (hasPartner) {
    return {
      ...state,
      lastOutcomeToast: {
        title: 'Đã có nửa kia rồi!',
        text: 'Hãy chung thủy hoặc kết thúc mối quan hệ hiện tại trước khi hẹn hò người mới!',
        tone: 'bad',
      },
    };
  }

  const cand = state.dateCandidates.find((c) => c.id === candidateId);
  if (!cand) return state;

  const acceptChance = 0.45 + (state.looks / 100) * 0.35 + (state.fame / 100) * 0.25;
  if (rng() > acceptChance) {
    return {
      ...state,
      happiness: clamp(state.happiness - 5),
      dateCandidates: state.dateCandidates.filter((c) => c.id !== candidateId),
      lastOutcomeToast: {
        title: 'Bị từ chối khéo',
        text: `${cand.name} bảo hai người chưa cùng tần số sau buổi cà phê đầu tiên.`,
        tone: 'bad',
      },
    };
  }

  const partner: Person = {
    id: makeId('rel', rng),
    name: cand.name,
    gender: cand.gender,
    role: 'partner',
    age: cand.age,
    alive: true,
    relationship: randInt(72, 88, rng),
    looks: cand.looks,
    smarts: cand.smarts,
    wealth: cand.wealth,
    craziness: cand.craziness,
    occupation: cand.occupation,
    yearsKnown: 1,
  };

  return {
    ...state,
    happiness: clamp(state.happiness + 16),
    relationships: [partner, ...state.relationships],
    dateCandidates: state.dateCandidates.filter((c) => c.id !== candidateId),
    logs: addLog(
      state.logs,
      state.age,
      `Chính thức hẹn hò với ${cand.name} (${cand.age} tuổi, ${cand.occupation})!`,
      'love',
      'Tình yêu mới',
      rng,
    ),
    lastOutcomeToast: {
      title: 'Hẹn hò thành công!',
      text: `${cand.name} đã nhận lời làm người yêu của bạn!`,
      tone: 'good',
    },
  };
}

export function proposeAndMarry(state: LifeState, rng: RNG = Math.random): LifeState {
  const partner = state.relationships.find((r) => r.role === 'partner' && r.alive);
  if (!partner) return state;

  const weddingCost = 45_000_000;
  if (state.cash < weddingCost) {
    return {
      ...state,
      lastOutcomeToast: {
        title: 'Chưa đủ chi phí cưới',
        text: `Cần ít nhất ${formatVND(weddingCost)} mua nhẫn cầu hôn và tổ chức lễ cưới ấm cúng!`,
        tone: 'bad',
      },
    };
  }

  if (partner.relationship < 70) {
    return {
      ...state,
      happiness: clamp(state.happiness - 10),
      relationships: state.relationships.map((r) =>
        r.id === partner.id ? { ...r, relationship: clamp(r.relationship - 10) } : r,
      ),
      lastOutcomeToast: {
        title: 'Chưa sẵn sàng kết hôn',
        text: `${partner.name} cho rằng tình cảm hai người chưa đủ chín muồi (cần Độ thân thiết >= 70%).`,
        tone: 'bad',
      },
    };
  }

  const weddingGifts = randInt(35_000_000, 75_000_000, rng);
  const netDelta = weddingGifts - weddingCost;

  return {
    ...state,
    cash: state.cash + netDelta,
    happiness: clamp(state.happiness + 24),
    relationships: state.relationships.map((r) =>
      r.id === partner.id
        ? { ...r, role: 'spouse', relationship: clamp(r.relationship + 15) }
        : r,
    ),
    logs: addLog(
      state.logs,
      state.age,
      `Tổ chức đám cưới rộn ràng cùng ${partner.name}! Chi phí cỗ bàn ${formatVND(weddingCost)}, thu phong bì mừng cưới ${formatVND(weddingGifts)}.`,
      'love',
      'Kết hôn',
      rng,
    ),
    lastOutcomeToast: {
      title: 'Trăm năm hạnh phúc!',
      text: `Bạn và ${partner.name} đã chính thức nên duyên vợ chồng (Tiền mừng cưới thu về ${formatVND(weddingGifts)})!`,
      tone: 'good',
    },
  };
}

export function tryForBaby(state: LifeState, rng: RNG = Math.random): LifeState {
  const partner = state.relationships.find(
    (r) => (r.role === 'spouse' || r.role === 'partner') && r.alive,
  );
  if (!partner) return state;

  if (state.actionsTakenThisYear.includes('baby')) {
    return {
      ...state,
      lastOutcomeToast: {
        title: 'Chờ năm tới nhé',
        text: 'Hai bạn đã đón tin vui hoặc thử vận con cái trong năm nay rồi!',
        tone: 'neutral',
      },
    };
  }

  const motherAge = state.gender === 'female' ? state.age : partner.age;
  if (motherAge > 49 || state.age < 18) {
    return {
      ...state,
      lastOutcomeToast: {
        title: 'Khó đậu thai tự nhiên',
        text: 'Độ tuổi sinh nở tự nhiên hiện không còn phù hợp.',
        tone: 'bad',
      },
    };
  }

  const babyGender: Gender = rng() < 0.5 ? 'male' : 'female';
  const surname =
    state.gender === 'male' ? extractSurname(state.fullName) : extractSurname(partner.name);
  const babyName = generateVietnameseName(babyGender, rng, surname);

  const child: Person = {
    id: makeId('rel', rng),
    name: babyName,
    gender: babyGender,
    role: 'child',
    age: 0,
    alive: true,
    relationship: 95,
    looks: clamp(Math.round((state.looks + partner.looks) / 2 + randInt(-10, 12, rng))),
    smarts: clamp(Math.round((state.smarts + partner.smarts) / 2 + randInt(-10, 14, rng))),
    wealth: 10,
    craziness: randInt(10, 50, rng),
    occupation: 'Em bé sơ sinh',
    yearsKnown: 0,
  };

  return {
    ...state,
    happiness: clamp(state.happiness + 22),
    actionsTakenThisYear: [...state.actionsTakenThisYear, 'baby'],
    relationships: [...state.relationships, child],
    logs: addLog(
      state.logs,
      state.age,
      `Gia đình đón thiên thần nhỏ chào đời! Bé ${babyGender === 'male' ? 'trai' : 'gái'} kháu khỉnh được đặt tên là ${babyName}.`,
      'family',
      'Đón con đầu lòng',
      rng,
    ),
    lastOutcomeToast: {
      title: 'Đón thiên thần nhỏ!',
      text: `Chào mừng bé ${babyName} gia nhập ${state.dynastyName}!`,
      tone: 'good',
    },
  };
}

export function breakUpOrDivorce(state: LifeState, rng: RNG = Math.random): LifeState {
  const partner = state.relationships.find(
    (r) => (r.role === 'spouse' || r.role === 'partner') && r.alive,
  );
  if (!partner) return state;

  const isSpouse = partner.role === 'spouse';
  const settlement =
    isSpouse && !state.hasPrenup && state.cash > 20_000_000
      ? Math.round(state.cash * 0.35)
      : 0;

  return {
    ...state,
    cash: state.cash - settlement,
    happiness: clamp(state.happiness - 16),
    stress: clamp(state.stress + 12),
    relationships: state.relationships.filter((r) => r.id !== partner.id),
    logs: addLog(
      state.logs,
      state.age,
      isSpouse
        ? `Ra tòa hoàn tất thủ tục ly hôn với ${partner.name}${settlement > 0 ? `, chia tài sản mất ${formatVND(settlement)}` : ''}.`
        : `Chính thức nói lời chia tay với ${partner.name}, đường ai nấy đi.`,
      'love',
      isSpouse ? 'Ly hôn' : 'Chia tay',
      rng,
    ),
    lastOutcomeToast: {
      title: isSpouse ? 'Đã ly hôn' : 'Đã chia tay',
      text: isSpouse
        ? `Kết thúc hôn nhân với ${partner.name}${settlement > 0 ? ` (-${formatVND(settlement)} chia tài sản)` : ''}.`
        : `Bạn và ${partner.name} đã đường ai nấy bước.`,
      tone: 'bad',
    },
  };
}

// ======================== ASSETS & INVESTMENTS ========================

export function buyProperty(
  state: LifeState,
  catalogId: string,
  rng: RNG = Math.random,
): LifeState {
  const item = PROPERTY_CATALOG.find((p) => p.id === catalogId);
  if (!item || state.age < 18 || state.inPrison) return state;
  if (state.cash < item.basePrice) {
    return {
      ...state,
      lastOutcomeToast: {
        title: 'Chưa đủ vốn mua BĐS',
        text: `Cần ${formatVND(item.basePrice)} để công chứng sang tên ${item.name}.`,
        tone: 'bad',
      },
    };
  }

  const owned = {
    uid: makeId('prop', rng),
    catalogId: item.id,
    name: item.name,
    emoji: item.emoji,
    purchasePrice: item.basePrice,
    currentValue: item.basePrice,
    annualRent: Math.round(item.basePrice * item.annualRentYield),
    maintenanceCost: Math.round(item.basePrice * item.maintenanceRate),
    isRentedOut: true,
    condition: randInt(88, 100, rng),
  };

  return {
    ...state,
    cash: state.cash - item.basePrice,
    happiness: clamp(state.happiness + 12),
    properties: [...state.properties, owned],
    logs: addLog(
      state.logs,
      state.age,
      `Ký công chứng tậu ${item.name} trị giá ${formatVND(item.basePrice)} và đưa vào khai thác cho thuê ngay!`,
      'money',
      'Sổ đỏ mới',
      rng,
    ),
    lastOutcomeToast: {
      title: 'Cầm sổ đỏ trên tay!',
      text: `Đã mua ${item.name} và bật chế độ cho thuê thu dòng tiền mỗi năm!`,
      tone: 'good',
    },
  };
}

export function togglePropertyRent(state: LifeState, uid: string): LifeState {
  return {
    ...state,
    properties: state.properties.map((p) =>
      p.uid === uid ? { ...p, isRentedOut: !p.isRentedOut } : p,
    ),
  };
}

export function sellProperty(
  state: LifeState,
  uid: string,
  rng: RNG = Math.random,
): LifeState {
  const prop = state.properties.find((p) => p.uid === uid);
  if (!prop) return state;
  const bonusMult = state.talent === 'tycoon' ? 1.04 : 0.98; // 2% brokerage fee unless tycoon
  const proceeds = Math.round(prop.currentValue * bonusMult);
  const profit = proceeds - prop.purchasePrice;

  return {
    ...state,
    cash: state.cash + proceeds,
    totalEarned: profit > 0 ? state.totalEarned + profit : state.totalEarned,
    properties: state.properties.filter((p) => p.uid !== uid),
    logs: addLog(
      state.logs,
      state.age,
      `Chốt bán ${prop.name} thu về ${formatVND(proceeds)} (${profit >= 0 ? `Lãi +${formatVND(profit)}` : `Lỗ ${formatVND(profit)}`}).`,
      'money',
      'Chốt BĐS',
      rng,
    ),
    lastOutcomeToast: {
      title: 'Thanh khoản Bất động sản',
      text: `Thu về ${formatVND(proceeds)} (${profit >= 0 ? `Lãi +${formatVND(profit)}` : `Lỗ ${formatVND(profit)}`}).`,
      tone: profit >= 0 ? 'good' : 'neutral',
    },
  };
}

export function buyVehicle(
  state: LifeState,
  catalogId: string,
  rng: RNG = Math.random,
): LifeState {
  const item = VEHICLE_CATALOG.find((v) => v.id === catalogId);
  if (!item || state.age < 18 || state.inPrison) return state;
  if (item.price >= 500_000_000 && !state.hasDriverLicense) {
    return {
      ...state,
      lastOutcomeToast: {
        title: 'Chưa có Bằng lái Ô tô!',
        text: 'Hãy vào mục Hoạt động → Thi Sát hạch Bằng lái xe trước khi mua Ô tô!',
        tone: 'bad',
      },
    };
  }
  if (state.cash < item.price) {
    return {
      ...state,
      lastOutcomeToast: {
        title: 'Chưa đủ tiền tậu xe',
        text: `Cần ${formatVND(item.price)} để lăn bánh ${item.name}.`,
        tone: 'bad',
      },
    };
  }

  return {
    ...state,
    cash: state.cash - item.price,
    looks: clamp(state.looks + item.looksBoost),
    happiness: clamp(state.happiness + item.happinessBoost),
    vehicles: [
      ...state.vehicles,
      {
        uid: makeId('veh', rng),
        catalogId: item.id,
        name: item.name,
        emoji: item.emoji,
        purchasePrice: item.price,
        currentValue: item.price,
      },
    ],
    logs: addLog(
      state.logs,
      state.age,
      `Bấm biển số rước ${item.name} về dinh với giá ${formatVND(item.price)}!`,
      'money',
      'Xe mới',
      rng,
    ),
    lastOutcomeToast: {
      title: 'Rước xế cưng mới!',
      text: `${item.name} giúp Nhan sắc +${item.looksBoost}, Hạnh phúc +${item.happinessBoost}!`,
      tone: 'good',
    },
  };
}

export function sellVehicle(
  state: LifeState,
  uid: string,
  rng: RNG = Math.random,
): LifeState {
  const veh = state.vehicles.find((v) => v.uid === uid);
  if (!veh) return state;
  return {
    ...state,
    cash: state.cash + veh.currentValue,
    vehicles: state.vehicles.filter((v) => v.uid !== uid),
    logs: addLog(
      state.logs,
      state.age,
      `Sang nhượng ${veh.name} thu hồi ${formatVND(veh.currentValue)}.`,
      'money',
      undefined,
      rng,
    ),
    lastOutcomeToast: {
      title: 'Đã bán xe',
      text: `Thu về ${formatVND(veh.currentValue)}.`,
      tone: 'neutral',
    },
  };
}

export function tradeInvestment(
  state: LifeState,
  assetId: InvestmentAssetId,
  action: 'buy' | 'sell_all',
  units = 1,
  rng: RNG = Math.random,
): LifeState {
  const market = state.markets.find((m) => m.id === assetId);
  if (!market || state.age < 18 || state.inPrison) return state;

  const existing = state.holdings.find((h) => h.assetId === assetId);

  if (action === 'buy') {
    const cost = market.unitPrice * units;
    if (state.cash < cost) {
      return {
        ...state,
        lastOutcomeToast: {
          title: 'Số dư không đủ',
          text: `Cần ${formatVND(cost)} để khớp lệnh ${units} đơn vị ${market.ticker}.`,
          tone: 'bad',
        },
      };
    }

    const updatedHoldings = existing
      ? state.holdings.map((h) =>
          h.assetId === assetId
            ? { ...h, units: h.units + units, totalCost: h.totalCost + cost }
            : h,
        )
      : [...state.holdings, { assetId, units, totalCost: cost }];

    return {
      ...state,
      cash: state.cash - cost,
      totalGambled: assetId === 'crypto' ? state.totalGambled + cost : state.totalGambled,
      holdings: updatedHoldings,
      logs: addLog(
        state.logs,
        state.age,
        `Khớp lệnh mua ${units} đơn vị ${market.name} tổng giá trị ${formatVND(cost)}.`,
        'money',
        undefined,
        rng,
      ),
      lastOutcomeToast: {
        title: `Đã mua ${market.ticker}`,
        text: `Khớp lệnh +${units} đơn vị (${formatVND(cost)}).`,
        tone: 'good',
      },
    };
  }

  // sell_all
  if (!existing || existing.units <= 0) return state;
  const proceeds = existing.units * market.unitPrice;
  const pnl = proceeds - existing.totalCost;

  return {
    ...state,
    cash: state.cash + proceeds,
    totalEarned: pnl > 0 ? state.totalEarned + pnl : state.totalEarned,
    holdings: state.holdings.filter((h) => h.assetId !== assetId),
    logs: addLog(
      state.logs,
      state.age,
      `Tất toán toàn bộ ${existing.units} đơn vị ${market.name} thu về ${formatVND(proceeds)} (${pnl >= 0 ? `Lãi +${formatVND(pnl)}` : `Lỗ ${formatVND(pnl)}`}).`,
      'money',
      undefined,
      rng,
    ),
    lastOutcomeToast: {
      title: `Chốt sổ ${market.ticker}`,
      text: `Thu về ${formatVND(proceeds)} (${pnl >= 0 ? `Lãi +${formatVND(pnl)}` : `Lỗ ${formatVND(pnl)}`}).`,
      tone: pnl >= 0 ? 'good' : 'bad',
    },
  };
}

// ======================== ACTIVITIES, HEALTH & CRIME ========================

export function treatIllness(
  state: LifeState,
  illnessId: string,
  method: 'west' | 'east',
  rng: RNG = Math.random,
): LifeState {
  const ill = state.illnesses.find((i) => i.id === illnessId);
  if (!ill) return state;
  const parentsCover =
    state.age < 18 &&
    state.relationships.some((r) => (r.role === 'father' || r.role === 'mother') && r.alive);
  const cost = parentsCover ? 0 : method === 'west' ? ill.treatCostWest : ill.treatCostEast;
  if (state.cash < cost) {
    return {
      ...state,
      lastOutcomeToast: {
        title: 'Không đủ viện phí',
        text: `Cần ${formatVND(cost)} để thanh toán phác đồ điều trị này!`,
        tone: 'bad',
      },
    };
  }

  const chance = method === 'west' ? ill.cureChanceWest : ill.cureChanceEast;
  const cured = rng() < chance;

  if (cured) {
    return {
      ...state,
      cash: state.cash - cost,
      health: clamp(state.health + 14),
      happiness: clamp(state.happiness + 10),
      illnesses: state.illnesses.filter((i) => i.id !== illnessId),
      logs: addLog(
        state.logs,
        state.age,
        `Điều trị ${method === 'west' ? 'Tây y chuyên khoa' : 'Đông y châm cứu'} khỏi dứt điểm bệnh ${ill.name} (-${formatVND(cost)}).`,
        'health',
        'Khỏi bệnh',
        rng,
      ),
      lastOutcomeToast: {
        title: 'Khỏi bệnh hoàn toàn!',
        text: `Chứng ${ill.name} đã được chữa dứt điểm! Sức khỏe hồi phục mạnh mẽ.`,
        tone: 'good',
      },
    };
  }

  return {
    ...state,
    cash: state.cash - cost,
    health: clamp(state.health + 3),
    logs: addLog(
      state.logs,
      state.age,
      `Đợt điều trị ${ill.name} (-${formatVND(cost)}) mới giúp thuyên giảm triệu chứng chứ chưa dứt hẳn.`,
      'health',
      undefined,
      rng,
    ),
    lastOutcomeToast: {
      title: 'Bệnh chưa dứt hẳn',
      text: 'Cơ thể mới đỡ một phần, hãy kiên trì tái khám tiếp!',
      tone: 'neutral',
    },
  };
}

export function performActivity(
  state: LifeState,
  activityId:
    | 'child_play'
    | 'gym'
    | 'meditate'
    | 'library'
    | 'vacation_dalat'
    | 'vacation_europe'
    | 'plastic_surgery'
    | 'social_media'
    | 'vietlott',
  rng: RNG = Math.random,
): LifeState {
  if (state.inPrison) return state;
  const cooldownKey = `act_${activityId}`;
  if (activityId !== 'vietlott' && state.actionsTakenThisYear.includes(cooldownKey)) {
    return {
      ...state,
      lastOutcomeToast: {
        title: 'Đã thực hiện năm nay',
        text: 'Bạn đã làm hoạt động này trong năm nay rồi, hãy thử hoạt động khác!',
        tone: 'neutral',
      },
    };
  }

  if (activityId === 'child_play') {
    const smartBoost = randInt(2, 5, rng);
    return {
      ...state,
      happiness: clamp(state.happiness + 8),
      smarts: clamp(state.smarts + smartBoost),
      health: clamp(state.health + 3),
      actionsTakenThisYear: [...state.actionsTakenThisYear, cooldownKey],
      logs: addLog(
        state.logs,
        state.age,
        `Say sưa lắp ghép đồ chơi sáng tạo và chạy nhảy quanh sân nhà (Hạnh phúc +8, Trí tuệ +${smartBoost}).`,
        'age',
        undefined,
        rng,
      ),
      lastOutcomeToast: {
        title: 'Tuổi thơ vui nhộn',
        text: `Hạnh phúc +8, Trí tuệ +${smartBoost}, Sức khỏe +3!`,
        tone: 'good',
      },
    };
  }

  if (activityId === 'gym') {
    const cost = state.age >= 18 ? 3_600_000 : 0;
    if (state.cash < cost) {
      return {
        ...state,
        lastOutcomeToast: { title: 'Thiếu phí thẻ Gym', text: `Cần ${formatVND(cost)}.`, tone: 'bad' },
      };
    }
    return {
      ...state,
      cash: state.cash - cost,
      health: clamp(state.health + 6),
      looks: clamp(state.looks + 4),
      happiness: clamp(state.happiness + 5),
      stress: clamp(state.stress - 8),
      actionsTakenThisYear: [...state.actionsTakenThisYear, cooldownKey],
      logs: addLog(state.logs, state.age, 'Đều đặn ra phòng tập đổ mồ hôi, vóc dáng săn chắc khỏe khoắn (Sức khỏe +6, Nhan sắc +4).', 'health', undefined, rng),
      lastOutcomeToast: { title: 'Tập thể hình sung mãn', text: 'Sức khỏe +6, Nhan sắc +4, Giảm áp lực!', tone: 'good' },
    };
  }

  if (activityId === 'meditate') {
    return {
      ...state,
      happiness: clamp(state.happiness + 6),
      health: clamp(state.health + 3),
      karma: clamp(state.karma + 4),
      stress: clamp(state.stress - 14),
      actionsTakenThisYear: [...state.actionsTakenThisYear, cooldownKey],
      logs: addLog(state.logs, state.age, 'Thực hành thiền định hít thở tĩnh tâm mỗi sáng, buông bỏ phiền muộn.', 'health', undefined, rng),
      lastOutcomeToast: { title: 'Tâm an vạn sự an', text: 'Áp lực giảm sâu -14, Tinh thần thư thái!', tone: 'good' },
    };
  }

  if (activityId === 'library') {
    const gain = randInt(4, 7, rng);
    return {
      ...state,
      smarts: clamp(state.smarts + gain),
      schoolPerformance: clamp(state.schoolPerformance + 5),
      actionsTakenThisYear: [...state.actionsTakenThisYear, cooldownKey],
      logs: addLog(state.logs, state.age, `Nghiền ngẫm sách chuyên ngành tại thư viện thành phố (Trí tuệ +${gain}).`, 'school', undefined, rng),
      lastOutcomeToast: { title: 'Mở mang tri thức', text: `Trí tuệ +${gain}!`, tone: 'good' },
    };
  }

  if (activityId === 'vacation_dalat') {
    const cost = 9_500_000;
    if (state.cash < cost) {
      return {
        ...state,
        lastOutcomeToast: { title: 'Chưa đủ kinh phí', text: `Cần ${formatVND(cost)} đi Đà Lạt săn mây.`, tone: 'bad' },
      };
    }
    return {
      ...state,
      cash: state.cash - cost,
      happiness: clamp(state.happiness + 16),
      stress: clamp(state.stress - 22),
      actionsTakenThisYear: [...state.actionsTakenThisYear, cooldownKey],
      logs: addLog(state.logs, state.age, 'Làm chuyến Đà Lạt săn mây ăn lẩu gà lá é nạp lại năng lượng tích cực!', 'age', undefined, rng),
      lastOutcomeToast: { title: 'Vi vu Đà Lạt!', text: 'Hạnh phúc +16, Xả sạch áp lực -22!', tone: 'good' },
    };
  }

  if (activityId === 'vacation_europe') {
    const cost = 95_000_000;
    if (state.cash < cost) {
      return {
        ...state,
        lastOutcomeToast: { title: 'Chưa đủ kinh phí', text: `Cần ${formatVND(cost)} đi du lịch Châu Âu.`, tone: 'bad' },
      };
    }
    return {
      ...state,
      cash: state.cash - cost,
      happiness: clamp(state.happiness + 28),
      smarts: clamp(state.smarts + 4),
      stress: 0,
      actionsTakenThisYear: [...state.actionsTakenThisYear, cooldownKey],
      logs: addLog(state.logs, state.age, 'Du ngoạn 5 nước Châu Âu hạng thương gia, mở rộng tầm mắt và tận hưởng cuộc sống đỉnh cao!', 'age', 'Du lịch sang chảnh', rng),
      lastOutcomeToast: { title: 'Kỳ nghỉ Châu Âu trong mơ!', text: 'Hạnh phúc +28, Áp lực về 0!', tone: 'good' },
    };
  }

  if (activityId === 'plastic_surgery') {
    const cost = 45_000_000;
    if (state.age < 18 || state.cash < cost) {
      return {
        ...state,
        lastOutcomeToast: { title: 'Không thể thẩm mỹ', text: `Cần đủ 18 tuổi và ${formatVND(cost)}.`, tone: 'bad' },
      };
    }
    const botched = rng() < 0.14;
    if (botched) {
      return {
        ...state,
        cash: state.cash - cost,
        looks: clamp(state.looks - 18),
        health: clamp(state.health - 10),
        happiness: clamp(state.happiness - 20),
        actionsTakenThisYear: [...state.actionsTakenThisYear, cooldownKey],
        logs: addLog(state.logs, state.age, 'Ca thẩm mỹ gặp biến chứng lệch sóng mũi! Tiền mất tật mang!', 'health', 'Biến chứng', rng),
        lastOutcomeToast: { title: 'Thẩm mỹ lỗi!', text: 'Nhan sắc -18, Sức khỏe -10!', tone: 'bad' },
      };
    }
    return {
      ...state,
      cash: state.cash - cost,
      looks: clamp(state.looks + 22),
      happiness: clamp(state.happiness + 14),
      actionsTakenThisYear: [...state.actionsTakenThisYear, cooldownKey],
      logs: addLog(state.logs, state.age, 'Trùng tu nhan sắc thành công mỹ mãn tại viện thẩm mỹ uy tín (Nhan sắc +22)!', 'health', 'Lột xác', rng),
      lastOutcomeToast: { title: 'Nhan sắc thăng hạng!', text: 'Giao diện mới đẹp xuất sắc (+22 Nhan sắc)!', tone: 'good' },
    };
  }

  if (activityId === 'social_media') {
    const viral = rng() < 0.3 + (state.looks / 100) * 0.2;
    const fameGain = viral ? randInt(9, 18, rng) : randInt(2, 5, rng);
    const adMoney = state.fame >= 25 ? Math.round((state.fame + fameGain) * 450_000) : 0;
    return {
      ...state,
      fame: clamp(state.fame + fameGain),
      cash: state.cash + adMoney,
      totalEarned: state.totalEarned + adMoney,
      happiness: clamp(state.happiness + (viral ? 10 : 3)),
      actionsTakenThisYear: [...state.actionsTakenThisYear, cooldownKey],
      logs: addLog(
        state.logs,
        state.age,
        viral
          ? `Video bạn đăng bất ngờ lên xu hướng rần rần! Danh tiếng +${fameGain}${adMoney > 0 ? `, tiền quảng cáo +${formatVND(adMoney)}` : ''}.`
          : `Chăm chỉ đăng vlog đời sống lên mạng xã hội (Danh tiếng +${fameGain}).`,
        'fame',
        viral ? 'Viral' : undefined,
        rng,
      ),
      lastOutcomeToast: {
        title: viral ? 'Clip lên xu hướng!' : 'Đăng bài mạng xã hội',
        text: `Danh tiếng +${fameGain}${adMoney > 0 ? `, nhận +${formatVND(adMoney)}` : ''}!`,
        tone: 'good',
      },
    };
  }

  // Vietlott lottery (10 cards = 100,000 VND)
  const ticketCost = 100_000;
  if (state.cash < ticketCost) {
    return {
      ...state,
      lastOutcomeToast: { title: 'Hết sạch tiền lẻ', text: 'Không đủ 100k mua bao vé số!', tone: 'bad' },
    };
  }
  const roll = rng();
  let prize = 0;
  let msg = 'Dò toét mắt 10 tờ vé số không trúng lấy một giải an ủi.';
  if (roll < 0.008) {
    prize = 12_000_000_000;
    msg = 'NỔ JACKPOT ĐỘC ĐẮC 12 TỶ ĐỒNG!! Đổi đời chỉ sau một tiếng chuông quay số!!';
  } else if (roll < 0.045) {
    prize = 25_000_000;
    msg = 'Trúng giải Nhất phụ 25 triệu đồng tiền tươi thóc thật!';
  } else if (roll < 0.18) {
    prize = 500_000;
    msg = 'Trúng giải nhỏ 500 nghìn đồng, đủ chầu cà phê khao bạn bè!';
  }

  return {
    ...state,
    cash: state.cash - ticketCost + prize,
    totalEarned: state.totalEarned + prize,
    totalGambled: state.totalGambled + ticketCost,
    happiness: clamp(state.happiness + (prize >= 25_000_000 ? 35 : prize > 0 ? 5 : -1)),
    logs:
      prize >= 25_000_000
        ? addLog(state.logs, state.age, msg, 'money', 'Trúng số!', rng)
        : state.logs,
    lastOutcomeToast: {
      title: prize > 0 ? 'Trúng thưởng Vietlott!' : 'Chúc may mắn lần sau',
      text: msg,
      tone: prize > 0 ? 'good' : 'neutral',
    },
  };
}

export function commitQuickCrime(
  state: LifeState,
  crimeType: 'pickpocket' | 'street_race',
  rng: RNG = Math.random,
): LifeState {
  if (state.age < 14 || state.inPrison) return state;
  const streetBonus = state.talent === 'street' ? 0.18 : 0;

  if (crimeType === 'pickpocket') {
    const winChance = 0.58 + streetBonus;
    if (rng() < winChance) {
      const loot = randInt(1_500_000, 12_000_000, rng);
      return {
        ...state,
        cash: state.cash + loot,
        totalEarned: state.totalEarned + loot,
        karma: clamp(state.karma - 14),
        logs: addLog(state.logs, state.age, `Thó êm một chiếc ví ở bến xe đông đúc, cuỗm được ${formatVND(loot)}.`, 'crime', undefined, rng),
        lastOutcomeToast: { title: 'Phi vụ trót lọt', text: `Cuỗm gọn +${formatVND(loot)}!`, tone: 'good' },
      };
    }
    return {
      ...state,
      karma: clamp(state.karma - 12),
      pendingPolice: {
        crimeName: 'Móc túi nơi công cộng',
        potentialYears: 2,
        bribeAmount: 15_000_000,
      },
    };
  }

  // street_race (bet 15,000,000)
  const stake = 15_000_000;
  if (state.cash < stake) {
    return {
      ...state,
      lastOutcomeToast: { title: 'Chưa đủ tiền độ xe', text: `Cần ${formatVND(stake)} đặt cược kèo đua đêm.`, tone: 'bad' },
    };
  }
  const roll = rng();
  if (roll < 0.48 + streetBonus) {
    const win = 45_000_000;
    return {
      ...state,
      cash: state.cash - stake + win,
      totalEarned: state.totalEarned + (win - stake),
      totalGambled: state.totalGambled + stake,
      happiness: clamp(state.happiness + 14),
      karma: clamp(state.karma - 10),
      logs: addLog(state.logs, state.age, `Về nhất kèo đua xe đại lộ đêm, ẵm trọn giải thưởng ròng +${formatVND(win - stake)}!`, 'crime', 'Quái xế', rng),
      lastOutcomeToast: { title: 'Về đích số 1!', text: `Ẵm giải đua đêm lãi ròng +${formatVND(win - stake)}!`, tone: 'good' },
    };
  }
  if (roll < 0.78) {
    return {
      ...state,
      cash: state.cash - stake,
      totalGambled: state.totalGambled + stake,
      health: clamp(state.health - 12),
      logs: addLog(state.logs, state.age, `Trượt cua xòe xe rách quần áo, mất đứt ${formatVND(stake)} tiền độ!`, 'crime', undefined, rng),
      lastOutcomeToast: { title: 'Bại trận trầy trật', text: `Mất ${formatVND(stake)} và trầy xước khắp người!`, tone: 'bad' },
    };
  }
  return {
    ...state,
    cash: state.cash - stake,
    karma: clamp(state.karma - 12),
    pendingPolice: {
      crimeName: 'Tổ chức đua xe trái phép gây rối trật tự',
      potentialYears: 3,
      bribeAmount: 35_000_000,
    },
  };
}

export function resolveSafeCrackCrime(
  state: LifeState,
  cracked: boolean,
  rng: RNG = Math.random,
): LifeState {
  if (cracked) {
    const loot = randInt(120_000_000, 380_000_000, rng);
    return {
      ...state,
      cash: state.cash + loot,
      totalEarned: state.totalEarned + loot,
      karma: clamp(state.karma - 24),
      happiness: clamp(state.happiness + 18),
      logs: addLog(
        state.logs,
        state.age,
        `Phá khóa két sắt biệt thự thành công trong đêm tối, tẩu thoát êm ru với ${formatVND(loot)}!`,
        'crime',
        'Siêu trộm',
        rng,
      ),
      lastOutcomeToast: {
        title: 'Két sắt bật mở!',
        text: `Phi vụ thế kỷ mang về +${formatVND(loot)}!`,
        tone: 'good',
      },
    };
  }

  return {
    ...state,
    karma: clamp(state.karma - 18),
    pendingPolice: {
      crimeName: 'Đột nhập phá két sắt trộm cắp tài sản lớn',
      potentialYears: 5,
      bribeAmount: 90_000_000,
    },
  };
}

export function resolvePoliceEncounter(
  state: LifeState,
  strategy: 'public_defender' | 'elite_lawyer' | 'bribe' | 'plead_guilty',
  rng: RNG = Math.random,
): LifeState {
  const enc = state.pendingPolice;
  if (!enc) return state;

  let cost = 0;
  let acquitChance = 0;
  let years = enc.potentialYears;

  if (strategy === 'elite_lawyer') {
    cost = 60_000_000;
    if (state.cash < cost) {
      return {
        ...state,
        lastOutcomeToast: {
          title: 'Không đủ phí Luật sư',
          text: `Đoàn Luật sư Danh tiếng yêu cầu ${formatVND(cost)} trả trước!`,
          tone: 'bad',
        },
      };
    }
    acquitChance = 0.72;
  } else if (strategy === 'public_defender') {
    acquitChance = 0.22;
  } else if (strategy === 'bribe') {
    cost = enc.bribeAmount;
    if (state.cash < cost) {
      return {
        ...state,
        lastOutcomeToast: {
          title: 'Không đủ tiền mặt',
          text: `Không có nổi ${formatVND(cost)} trong người!`,
          tone: 'bad',
        },
      };
    }
    acquitChance = state.talent === 'street' ? 0.52 : 0.35;
    if (rng() >= acquitChance) {
      years += 2; // Added bribery charge!
    }
  } else {
    // plead_guilty: reduced sentence
    acquitChance = 0;
    years = Math.max(1, enc.potentialYears - 1);
  }

  if (rng() < acquitChance) {
    return {
      ...state,
      cash: state.cash - cost,
      pendingPolice: null,
      happiness: clamp(state.happiness + 12),
      logs: addLog(
        state.logs,
        state.age,
        `Thoát án ngoạn mục trong vụ "${enc.crimeName}" và được trả tự do ngay tại tòa!`,
        'crime',
        'Trắng án',
        rng,
      ),
      lastOutcomeToast: {
        title: 'Thoát án thành công!',
        text: 'Bạn bước ra khỏi đồn bình an vô sự!',
        tone: 'good',
      },
    };
  }

  return {
    ...state,
    cash: state.cash - cost,
    pendingPolice: null,
    inPrison: true,
    prisonYearsLeft: state.prisonYearsLeft + years,
    prisonReason: enc.crimeName,
    criminalRecord: state.criminalRecord + 1,
    job: null,
    happiness: clamp(state.happiness - 28),
    fame: clamp(state.fame - 15),
    logs: addLog(
      state.logs,
      state.age,
      `Tòa tuyên phạt ${years} năm tù giam về tội "${enc.crimeName}". Mất việc làm hiện tại.`,
      'crime',
      `Án tù ${years} năm`,
      rng,
    ),
    lastOutcomeToast: {
      title: `Nhận án ${years} năm tù!`,
      text: `Cánh cửa sắt trại giam khép lại sau lưng bạn vì tội ${enc.crimeName}.`,
      tone: 'bad',
    },
  };
}

export function performPrisonAction(
  state: LifeState,
  action: 'workout' | 'read' | 'appeal',
  rng: RNG = Math.random,
): LifeState {
  if (!state.inPrison) return state;
  const key = `prison_${action}`;
  if (state.actionsTakenThisYear.includes(key)) {
    return {
      ...state,
      lastOutcomeToast: {
        title: 'Đã thực hiện năm nay',
        text: 'Hãy chờ sang năm tiếp theo trong trại!',
        tone: 'neutral',
      },
    };
  }

  if (action === 'workout') {
    return {
      ...state,
      health: clamp(state.health + 7),
      happiness: clamp(state.happiness + 4),
      actionsTakenThisYear: [...state.actionsTakenThisYear, key],
      logs: addLog(state.logs, state.age, 'Chống đẩy hít xà đơn trong sân trại mỗi chiều, cơ bắp cuồn cuộn.', 'health', undefined, rng),
      lastOutcomeToast: { title: 'Rèn thể lực trong trại', text: 'Sức khỏe +7!', tone: 'good' },
    };
  }

  if (action === 'read') {
    return {
      ...state,
      smarts: clamp(state.smarts + 5),
      karma: clamp(state.karma + 6),
      actionsTakenThisYear: [...state.actionsTakenThisYear, key],
      logs: addLog(state.logs, state.age, 'Đọc sách pháp luật và kỹ năng sống trong thư viện trại giam (Trí tuệ +5).', 'school', undefined, rng),
      lastOutcomeToast: { title: 'Đọc sách hướng thiện', text: 'Trí tuệ +5, Nghiệp lành +6!', tone: 'good' },
    };
  }

  // appeal (costs 25,000,000)
  const appealCost = 25_000_000;
  if (state.cash < appealCost) {
    return {
      ...state,
      lastOutcomeToast: { title: 'Thiếu án phí kháng cáo', text: `Cần ${formatVND(appealCost)}.`, tone: 'bad' },
    };
  }
  if (rng() < 0.35) {
    const newLeft = Math.max(0, state.prisonYearsLeft - 2);
    return {
      ...state,
      cash: state.cash - appealCost,
      inPrison: newLeft > 0,
      prisonYearsLeft: newLeft,
      happiness: clamp(state.happiness + 20),
      actionsTakenThisYear: [...state.actionsTakenThisYear, key],
      logs: addLog(
        state.logs,
        state.age,
        newLeft === 0
          ? 'Đơn xin ân xá được chấp thuận! Bạn được trả tự do trước thời hạn!'
          : `Được giảm án 2 năm cải tạo tốt (còn lại ${newLeft} năm)!`,
        'crime',
        'Giảm án',
        rng,
      ),
      lastOutcomeToast: {
        title: newLeft === 0 ? 'Được trả tự do!' : 'Giảm 2 năm án tù!',
        text: 'Hồ sơ kháng cáo / giảm án của bạn đã thành công!',
        tone: 'good',
      },
    };
  }

  return {
    ...state,
    cash: state.cash - appealCost,
    actionsTakenThisYear: [...state.actionsTakenThisYear, key],
    logs: addLog(state.logs, state.age, 'Đơn kháng cáo bị Tòa phúc thẩm bác bỏ, giữ nguyên mức án cũ.', 'crime', undefined, rng),
    lastOutcomeToast: { title: 'Bác đơn kháng cáo', text: 'Tòa giữ nguyên hình phạt ban đầu.', tone: 'bad' },
  };
}

export function resolvePrisonEscape(
  state: LifeState,
  escaped: boolean,
  rng: RNG = Math.random,
): LifeState {
  if (!state.inPrison) return state;
  if (escaped) {
    const updated: LifeState = {
      ...state,
      inPrison: false,
      prisonYearsLeft: 0,
      prisonReason: undefined,
      escapedPrisonCount: (state.escapedPrisonCount ?? 0) + 1,
      happiness: clamp(state.happiness + 25),
      karma: clamp(state.karma - 12),
      escapeAttemptedThisYear: true,
      logs: addLog(
        state.logs,
        state.age,
        'Lách qua mắt quản giáo vượt ngục thành công trong màn sương đêm như phim hành động!',
        'crime',
        'Vượt ngục!',
        rng,
      ),
      lastOutcomeToast: {
        title: 'Vượt ngục thành công!',
        text: 'Bạn đã thoát khỏi song sắt trại giam!',
        tone: 'good',
      },
    };
    return evaluateChallenges(updated, rng);
  }

  return {
    ...state,
    prisonYearsLeft: state.prisonYearsLeft + 2,
    health: clamp(state.health - 14),
    happiness: clamp(state.happiness - 15),
    escapeAttemptedThisYear: true,
    logs: addLog(
      state.logs,
      state.age,
      'Kế hoạch vượt ngục bại lộ dưới ánh đèn pha! Bị biệt giam và cộng thêm 2 năm án tù!',
      'crime',
      '+2 năm tù',
      rng,
    ),
    lastOutcomeToast: {
      title: 'Vượt ngục thất bại!',
      text: 'Quản giáo tóm gọn tại hàng rào thép gai — cộng thêm 2 năm tù!',
      tone: 'bad',
    },
  };
}

// ======================== RIBBON & TOMBSTONE EVALUATION ========================

export function evaluateRibbon(state: LifeState): RibbonId {
  const netWorth = calculateNetWorth(state);
  const childrenCount = state.relationships.filter((r) => r.role === 'child').length;

  if (state.age >= 100) return 'centenarian';
  if (netWorth >= 12_000_000_000) return 'tycoon';
  if (state.fame >= 75) return 'superstar';
  if (state.criminalRecord >= 3 || state.prisonYearsServed >= 5) return 'godfather';
  if (netWorth < -50_000_000) return 'spendthrift';
  if (state.age <= 35) return 'unlucky';
  if (state.totalGambled >= 300_000_000) return 'gambler';
  if (childrenCount >= 4) return 'romantic';
  if (state.degrees.length >= 1 && state.smarts >= 88) return 'scholar';
  if (state.yearsWorkedTotal >= 35) return 'workaholic';
  if (state.criminalRecord === 0 && state.karma >= 70 && state.happiness >= 65) {
    return 'model_citizen';
  }
  return 'peaceful';
}

export function buildTombstoneRecord(state: LifeState): TombstoneRecord {
  return {
    id: state.id,
    fullName: state.fullName,
    gender: state.gender,
    hometown: state.hometown,
    generation: state.generation,
    ageAtDeath: state.age,
    causeOfDeath: state.causeOfDeath ?? 'Tuổi cao sức yếu',
    netWorth: calculateNetWorth(state),
    highestTitle: state.highestTitle,
    childrenCount: state.relationships.filter((r) => r.role === 'child').length,
    crimesCommitted: state.criminalRecord,
    ribbonId: evaluateRibbon(state),
    timestamp: Date.now(),
  };
}
