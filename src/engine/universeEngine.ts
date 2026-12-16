import {
  BLACK_MARKET_LOTS,
  DIETS_CATALOG,
  FILM_ROLES,
  GRAD_SCHOOLS_CATALOG,
  LUXURY_CRAFTS_CATALOG,
  MUSIC_GENRES,
  POLITICAL_OFFICES_CATALOG,
  PRO_SPORTS_CATALOG,
  ROYAL_TIERS,
  SPACE_MISSIONS,
  ZOO_EXHIBITS_CATALOG,
} from '../data/universeData';
import { extractSurname, formatVND, generateVietnameseName } from '../data/worldData';
import { Gender, HeirloomItem, LifeState, LogCategory, LogEntry, Person } from '../types/game';
import {
  DietId,
  GradDegreeId,
  ProSportId,
  RoyalTierIndex,
  SkillMastery,
  SpecialStarRole,
  UniverseExpansionSlice,
} from '../types/universe';

type RNG = () => number;

let uniSeq = 0;
function makeId(prefix: string, rng: RNG = Math.random): string {
  uniSeq += 1;
  return `${prefix}_${uniSeq}_${Math.floor(rng() * 1_000_000).toString(36)}`;
}

function clamp(v: number, min = 0, max = 100): number {
  return Math.max(min, Math.min(max, Math.round(v)));
}

function randInt(min: number, max: number, rng: RNG = Math.random): number {
  return Math.floor(rng() * (max - min + 1)) + min;
}

function pushLog(
  logs: LogEntry[],
  age: number,
  text: string,
  category: LogCategory,
  badge?: string,
  rng: RNG = Math.random,
): LogEntry[] {
  return [...logs, { id: makeId('log', rng), age, text, category, badge }];
}

export function createDefaultUniverseSlice(
  isBornRoyal = false,
  gender: Gender = 'male',
): UniverseExpansionSlice {
  const tier0 = ROYAL_TIERS[2]; // Hoàng thái tử / Hoàng thái nữ when born royal!
  return {
    isBornRoyal,
    royalty: isBornRoyal
      ? {
          tierIndex: 2,
          title: gender === 'male' ? tier0.titleMale : tier0.titleFemale,
          respect: 82,
          annualStipend: tier0.annualStipend,
          reignYears: 0,
        }
      : null,
    politics: null,
    proAthlete: null,
    specialCareer: null,
    spyAgency: null,
    cult: null,
    zoo: null,
    museum: null,
    luxuryCrafts: [],
    hasPilotLicense: false,
    hasBoatingLicense: false,
    gradDegrees: [],
    skills: {
      music: 15,
      acting: 15,
      athletics: 20,
      spaceTech: 12,
    },
    diet: 'none',
    hasPrenup: false,
    bankLoanBalance: 0,
    pendingLawsuit: null,
  };
}

// ======================== 1. ROYALTY (VƯƠNG QUYỀN HOÀNG TỘC) ========================

export function marryIntoRoyalty(state: LifeState, rng: RNG = Math.random): LifeState {
  if (state.age < 18 || state.inPrison || state.royalty) return state;
  const hasSpouse = state.relationships.some((r) => r.role === 'spouse' && r.alive);
  if (hasSpouse) {
    return {
      ...state,
      lastOutcomeToast: {
        title: 'Đã có gia thất',
        text: 'Bạn đang có Vợ/Chồng nên không thể dự tuyển Dâu/Rể Hoàng gia!',
        tone: 'bad',
      },
    };
  }

  const fee = 50_000_000;
  if (state.cash < fee) {
    return {
      ...state,
      lastOutcomeToast: {
        title: 'Thiếu lễ phục dự Yến tiệc Hoàng cung',
        text: `Cần ${formatVND(fee)} sắm lễ phục quý tộc vào dự Dạ tiệc Hoàng gia!`,
        tone: 'bad',
      },
    };
  }

  const charmChance = 0.18 + (state.looks / 100) * 0.35 + (state.fame / 100) * 0.3;
  if (rng() > charmChance) {
    return {
      ...state,
      cash: state.cash - fee,
      happiness: clamp(state.happiness - 4),
      logs: pushLog(
        state.logs,
        state.age,
        'Tham dự Dạ tiệc Hoàng gia nhưng chưa lọt vào mắt xanh của vị Quận chúa / Quận vương nào.',
        'love',
        undefined,
        rng,
      ),
      lastOutcomeToast: {
        title: 'Chưa bén duyên Hoàng tộc',
        text: 'Hãy nâng cao Nhan sắc hoặc Danh tiếng rồi dự Yến tiệc lần sau!',
        tone: 'neutral',
      },
    };
  }

  const targetGender: Gender = state.gender === 'male' ? 'female' : 'male';
  const royalSpouseName = generateVietnameseName(targetGender, rng, 'Nguyễn Phúc');
  const tierDef = ROYAL_TIERS[1];
  const myTitle = state.gender === 'male' ? tierDef.titleMale : tierDef.titleFemale;

  const spouse: Person = {
    id: makeId('rel', rng),
    name: `${targetGender === 'male' ? 'Quận Vương' : 'Quận Chúa'} ${royalSpouseName}`,
    gender: targetGender,
    role: 'spouse',
    age: Math.max(19, state.age + randInt(-3, 3, rng)),
    alive: true,
    relationship: 88,
    looks: randInt(82, 99, rng),
    smarts: randInt(75, 96, rng),
    wealth: 100,
    craziness: randInt(10, 45, rng),
    occupation: 'Hoàng thân Quốc thích',
    yearsKnown: 1,
  };

  return {
    ...state,
    cash: state.cash - fee + 500_000_000,
    fame: clamp(Math.max(state.fame, 82)),
    happiness: clamp(state.happiness + 28),
    highestTitle: myTitle,
    royalty: {
      tierIndex: 1,
      title: myTitle,
      respect: 78,
      annualStipend: tierDef.annualStipend,
      reignYears: 0,
    },
    relationships: [spouse, ...state.relationships],
    logs: pushLog(
      state.logs,
      state.age,
      `👑 Đám cưới cổ tích chấn động cả nước! Kết duyên cùng ${spouse.name}, chính thức sắc phong tước vị "${myTitle}" (Bổng lộc ${formatVND(tierDef.annualStipend)}/năm)!`,
      'fame',
      'Gia nhập Hoàng Tộc',
      rng,
    ),
    lastOutcomeToast: {
      title: `👑 Sắc phong ${myTitle}!`,
      text: `Bạn đã bước chân vào Hoàng gia, hưởng bổng lộc ${formatVND(tierDef.annualStipend)}/năm!`,
      tone: 'good',
    },
  };
}

export function performRoyalAction(
  state: LifeState,
  act: 'charity_tour' | 'royal_decree' | 'confiscate_rival' | 'abdicate',
  rng: RNG = Math.random,
): LifeState {
  const roy = state.royalty;
  if (!roy || state.inPrison) return state;

  if (act === 'abdicate') {
    return {
      ...state,
      royalty: null,
      stress: clamp(state.stress - 20),
      logs: pushLog(
        state.logs,
        state.age,
        `Thoái vị từ bỏ tước hiệu "${roy.title}", trở về làm công dân tự do thanh thản.`,
        'fame',
        'Thoái vị',
        rng,
      ),
      lastOutcomeToast: {
        title: 'Đã thoái vị Hoàng gia',
        text: 'Bạn rời cung điện để sống cuộc đời tự do tự tại.',
        tone: 'neutral',
      },
    };
  }

  const key = `roy_${act}`;
  if (state.actionsTakenThisYear.includes(key)) {
    return {
      ...state,
      lastOutcomeToast: {
        title: 'Đã cử hành năm nay',
        text: 'Nghi thức Hoàng cung này mỗi năm chỉ tổ chức một lần!',
        tone: 'neutral',
      },
    };
  }

  if (act === 'charity_tour') {
    const newRespect = clamp(roy.respect + 10);
    return {
      ...state,
      karma: clamp(state.karma + 12),
      fame: clamp(state.fame + 6),
      actionsTakenThisYear: [...state.actionsTakenThisYear, key],
      royalty: { ...roy, respect: newRespect },
      logs: pushLog(
        state.logs,
        state.age,
        `👑 ${roy.title} vi hành cứu trợ dân nghèo, lòng tôn kính của bá tánh tăng lên ${newRespect}%!`,
        'fame',
        undefined,
        rng,
      ),
      lastOutcomeToast: {
        title: 'Bá tánh ca tụng!',
        text: `Uy vọng Hoàng gia +10% (Hiện tại ${newRespect}%)!`,
        tone: 'good',
      },
    };
  }

  if (act === 'royal_decree') {
    const good = rng() < 0.72;
    const newRespect = clamp(roy.respect + (good ? 8 : -12));
    return {
      ...state,
      smarts: clamp(state.smarts + 3),
      actionsTakenThisYear: [...state.actionsTakenThisYear, key],
      royalty: { ...roy, respect: newRespect },
      logs: pushLog(
        state.logs,
        state.age,
        good
          ? `Ban hành Chiếu chỉ giảm thuế khuyến học được thần dân ủng hộ nhiệt liệt!`
          : `Sắc lệnh mới gây tranh cãi dữ dội trên nghị trường, Uy vọng giảm còn ${newRespect}%.`,
        'fame',
        'Sắc lệnh',
        rng,
      ),
      lastOutcomeToast: {
        title: good ? 'Chiếu chỉ hợp lòng dân!' : 'Sắc lệnh gây tranh cãi',
        text: `Uy vọng Hoàng gia hiện tại: ${newRespect}%.`,
        tone: good ? 'good' : 'bad',
      },
    };
  }

  // confiscate_rival
  const seized = 650_000_000 * (roy.tierIndex + 1);
  const nextRespect = clamp(roy.respect - 28);
  if (nextRespect <= 12) {
    return {
      ...state,
      royalty: null,
      cash: Math.round(state.cash * 0.2),
      fame: clamp(state.fame - 40),
      happiness: clamp(state.happiness - 35),
      logs: pushLog(
        state.logs,
        state.age,
        '🔥 Lạm quyền bạo ngược khiến toàn dân nổi dậy bãi bỏ chế độ Hoàng quyền! Bạn bị phế truất tước hiệu và tịch biên 80% ngân khố!',
        'crime',
        'Phế truất!',
        rng,
      ),
      lastOutcomeToast: {
        title: 'Bị lật đổ phế truất!',
        text: 'Lòng dân phẫn nộ tột cùng — Vương triều của bạn đã sụp đổ!',
        tone: 'bad',
      },
    };
  }

  return {
    ...state,
    cash: state.cash + seized,
    totalEarned: state.totalEarned + seized,
    karma: clamp(state.karma - 22),
    actionsTakenThisYear: [...state.actionsTakenThisYear, key],
    royalty: { ...roy, respect: nextRespect },
    logs: pushLog(
      state.logs,
      state.age,
      `Tịch biên dinh thự quý tộc đối lập sung vào ngân khố riêng +${formatVND(seized)} (Uy vọng tụt xuống ${nextRespect}%).`,
      'money',
      'Tịch biên',
      rng,
    ),
    lastOutcomeToast: {
      title: `Thu nạp +${formatVND(seized)}!`,
      text: `Coi chừng: Uy vọng Hoàng gia tụt còn ${nextRespect}% (dưới 12% sẽ bị lật đổ)!`,
      tone: 'neutral',
    },
  };
}

// ======================== 2. POLITICIAN (CHÍNH TRỊ GIA TRANH CỬ) ========================

export function runForPoliticalOffice(
  state: LifeState,
  tierIndex: number,
  platform: 'economy' | 'education' | 'security' | 'welfare',
  rng: RNG = Math.random,
): LifeState {
  const office = POLITICAL_OFFICES_CATALOG.find((o) => o.tierIndex === tierIndex);
  if (!office || state.inPrison) return state;

  if (state.age < office.minAge) {
    return {
      ...state,
      lastOutcomeToast: {
        title: 'Chưa đủ tuổi ứng cử theo Hiến pháp',
        text: `Chức vụ ${office.title} yêu cầu tối thiểu ${office.minAge} tuổi!`,
        tone: 'bad',
      },
    };
  }
  if (state.criminalRecord > 0) {
    return {
      ...state,
      lastOutcomeToast: {
        title: 'Bị Ủy ban Bầu cử loại hồ sơ',
        text: 'Người có án tích hình sự không đủ tư cách tranh cử công chức nhà nước!',
        tone: 'bad',
      },
    };
  }
  if (state.cash < office.campaignCost) {
    return {
      ...state,
      lastOutcomeToast: {
        title: 'Thiếu quỹ vận động tranh cử',
        text: `Cần ${formatVND(office.campaignCost)} chạy truyền thông tranh cử ${office.title}.`,
        tone: 'bad',
      },
    };
  }

  const lawBonus =
    state.degrees.includes('law') || state.gradDegrees.includes('law_school') ? 0.16 : 0;
  const expBonus = state.politics ? 0.14 : 0;
  const winProb =
    0.22 +
    (state.smarts / 100) * 0.28 +
    (state.karma / 100) * 0.15 +
    (state.fame / 100) * 0.15 +
    lawBonus +
    expBonus -
    tierIndex * 0.09;

  if (rng() > winProb) {
    return {
      ...state,
      cash: state.cash - office.campaignCost,
      fame: clamp(state.fame + 5),
      happiness: clamp(state.happiness - 10),
      logs: pushLog(
        state.logs,
        state.age,
        `Tranh cử chức ${office.title} thất bại với tỉ lệ phiếu 44% (-${formatVND(office.campaignCost)} quỹ tranh cử).`,
        'career',
        'Thất cử',
        rng,
      ),
      lastOutcomeToast: {
        title: 'Thất bại trên hòm phiếu',
        text: 'Đối thủ giành đa số phiếu sít sao! Hãy trau dồi Trí tuệ, Bằng Luật hoặc Danh tiếng!',
        tone: 'bad',
      },
    };
  }

  return {
    ...state,
    cash: state.cash - office.campaignCost,
    job: null,
    military: null,
    proAthlete: null,
    specialCareer: null,
    fame: clamp(state.fame + 20 + tierIndex * 10),
    happiness: clamp(state.happiness + 22),
    highestTitle: office.title,
    politics: {
      tierIndex: office.tierIndex,
      title: office.title,
      salary: office.annualSalary,
      approval: randInt(58, 76, rng),
      termYearsLeft: office.termLength,
      termsServed: (state.politics?.termsServed ?? 0) + 1,
      platform,
    },
    logs: pushLog(
      state.logs,
      state.age,
      `${office.emoji} ĐẮC CỬ VANG DỘI! Tuyên thệ nhậm chức "${office.title}" nhiệm kỳ ${office.termLength} năm với lương ${formatVND(office.annualSalary)}/năm!`,
      'career',
      `Đắc cử ${office.title}`,
      rng,
    ),
    lastOutcomeToast: {
      title: `🏛️ Đắc cử ${office.title}!`,
      text: `Nhiệm kỳ ${office.termLength} năm chính thức bắt đầu!`,
      tone: 'good',
    },
  };
}

export function performPoliticalAction(
  state: LifeState,
  act: 'speech' | 'pass_law' | 'lobby_bribe',
  rng: RNG = Math.random,
): LifeState {
  const pol = state.politics;
  if (!pol || state.inPrison) return state;

  const key = `pol_${act}`;
  if (state.actionsTakenThisYear.includes(key)) {
    return {
      ...state,
      lastOutcomeToast: {
        title: 'Đã thực hiện kỳ họp này',
        text: 'Chờ kỳ họp Quốc hội / Hội đồng năm sau tiếp tục nhé!',
        tone: 'neutral',
      },
    };
  }

  if (act === 'speech') {
    const newApp = clamp(pol.approval + randInt(6, 12, rng));
    return {
      ...state,
      fame: clamp(state.fame + 6),
      actionsTakenThisYear: [...state.actionsTakenThisYear, key],
      politics: { ...pol, approval: newApp },
      logs: pushLog(
        state.logs,
        state.age,
        `Bài diễn văn truyền hình trực tiếp chạm tới trái tim cử tri (Tín nhiệm tăng lên ${newApp}%).`,
        'career',
        undefined,
        rng,
      ),
      lastOutcomeToast: {
        title: 'Cử tri vỗ tay vang dội!',
        text: `Tỉ lệ tín nhiệm tăng lên ${newApp}%!`,
        tone: 'good',
      },
    };
  }

  if (act === 'pass_law') {
    const passed = rng() < 0.7;
    const newApp = clamp(pol.approval + (passed ? 10 : -7));
    return {
      ...state,
      karma: clamp(state.karma + (passed ? 10 : 0)),
      actionsTakenThisYear: [...state.actionsTakenThisYear, key],
      politics: { ...pol, approval: newApp },
      logs: pushLog(
        state.logs,
        state.age,
        passed
          ? `Thông qua Đạo luật Cải cách Dân sinh lịch sử, tỉ lệ ủng hộ đạt ${newApp}%!`
          : 'Dự luật của bạn bị phe đối lập phủ quyết tại nghị trường.',
        'career',
        passed ? 'Thông qua Luật' : undefined,
        rng,
      ),
      lastOutcomeToast: {
        title: passed ? 'Dự luật được thông qua!' : 'Dự luật bị bác bỏ',
        text: `Tỉ lệ tín nhiệm hiện tại: ${newApp}%.`,
        tone: passed ? 'good' : 'bad',
      },
    };
  }

  // lobby_bribe
  const exposed = rng() < 0.28;
  if (exposed) {
    return {
      ...state,
      politics: null,
      inPrison: true,
      prisonYearsLeft: 5,
      prisonReason: 'Tham nhũng nhận hối lộ lợi ích nhóm khi đương chức',
      criminalRecord: state.criminalRecord + 1,
      fame: clamp(state.fame - 30),
      karma: clamp(state.karma - 30),
      logs: pushLog(
        state.logs,
        state.age,
        `🚨 Bê bối chính trường rúng động! Phóng viên điều tra phanh phui vụ nhận lại quả ngầm — bạn bị bãi nhiệm và lĩnh án 5 năm tù!`,
        'crime',
        'Bãi nhiệm & Bắt giam',
        rng,
      ),
      lastOutcomeToast: {
        title: 'Bị luận tội & bắt giam!',
        text: 'Sự nghiệp chính trị sụp đổ kèm bản án 5 năm tù giam!',
        tone: 'bad',
      },
    };
  }

  const bribeGain = (pol.tierIndex + 1) * 550_000_000;
  return {
    ...state,
    cash: state.cash + bribeGain,
    totalEarned: state.totalEarned + bribeGain,
    karma: clamp(state.karma - 24),
    actionsTakenThisYear: [...state.actionsTakenThisYear, key],
    logs: pushLog(
      state.logs,
      state.age,
      `Ký duyệt dự án ngầm cho tập đoàn sân sau, nhận phong bì vận động hành lang +${formatVND(bribeGain)}.`,
      'money',
      undefined,
      rng,
    ),
    lastOutcomeToast: {
      title: `Bỏ túi ngầm +${formatVND(bribeGain)}`,
      text: 'Tiền chảy vào két mật êm xuôi nhưng Nghiệp quả giảm sâu!',
      tone: 'neutral',
    },
  };
}

// ======================== 3. PRO ATHLETE (TUYỂN THỦ THỂ THAO) ========================

export function signProAthleteCareer(
  state: LifeState,
  sportId: ProSportId,
  rng: RNG = Math.random,
): LifeState {
  if (state.age < 18 || state.age > 34 || state.inPrison) {
    return {
      ...state,
      lastOutcomeToast: {
        title: 'Ngoài độ tuổi tuyển trạch',
        text: 'Giải đấu chuyên nghiệp chỉ ký hợp đồng tân binh từ 18 – 34 tuổi!',
        tone: 'bad',
      },
    };
  }

  if (state.health < 70 && state.skills.athletics < 45 && state.talent !== 'athlete') {
    return {
      ...state,
      lastOutcomeToast: {
        title: 'Trượt kiểm tra thể lực chuyên nghiệp',
        text: 'Cần Sức khỏe >= 70% hoặc rèn Kỹ năng Thể thao >= 45% để vượt qua trại tuyển trạch!',
        tone: 'bad',
      },
    };
  }

  const sp = PRO_SPORTS_CATALOG[sportId];
  const initSkill = clamp(
    Math.max(55, state.skills.athletics + (state.talent === 'athlete' ? 22 : 8)),
  );
  const club = sp.clubs[0];

  return {
    ...state,
    job: null,
    military: null,
    politics: null,
    specialCareer: null,
    fame: clamp(Math.max(state.fame, 42)),
    highestTitle: `${sp.name} (${club})`,
    proAthlete: {
      sportId,
      sportName: sp.name,
      emoji: sp.emoji,
      clubName: club,
      annualSalary: sp.baseSalary,
      contractYearsLeft: 4,
      skill: initSkill,
      fitness: state.health,
      championships: 0,
      mvpAwards: 0,
      usedSteroidsThisYear: false,
    },
    logs: pushLog(
      state.logs,
      state.age,
      `${sp.emoji} Ký hợp đồng thi đấu chuyên nghiệp 4 năm với ${club} (Lương ${formatVND(sp.baseSalary)}/năm)!`,
      'career',
      'Tuyển thủ Pro',
      rng,
    ),
    lastOutcomeToast: {
      title: `Gia nhập ${club}!`,
      text: `Chính thức bước lên đấu trường ${sp.name} chuyên nghiệp!`,
      tone: 'good',
    },
  };
}

export function performAthleteAction(
  state: LifeState,
  act: 'train' | 'doping' | 'transfer',
  rng: RNG = Math.random,
): LifeState {
  const ath = state.proAthlete;
  if (!ath || state.inPrison) return state;

  const key = `ath_${act}`;
  if (state.actionsTakenThisYear.includes(key)) {
    return {
      ...state,
      lastOutcomeToast: {
        title: 'Đã thực hiện mùa giải này',
        text: 'Hãy bấm +1 Tuổi thi đấu hết mùa giải hiện tại!',
        tone: 'neutral',
      },
    };
  }

  if (act === 'train') {
    const newSkill = clamp(ath.skill + randInt(6, 11, rng));
    const newFit = clamp(ath.fitness + randInt(5, 9, rng));
    return {
      ...state,
      health: clamp(state.health + 4),
      actionsTakenThisYear: [...state.actionsTakenThisYear, key],
      proAthlete: { ...ath, skill: newSkill, fitness: newFit },
      logs: pushLog(
        state.logs,
        state.age,
        `Tập huấn cường độ cao suốt mùa hè: Kỹ năng thi đấu đạt ${newSkill}%, Thể lực ${newFit}%!`,
        'career',
        undefined,
        rng,
      ),
      lastOutcomeToast: {
        title: 'Phong độ đỉnh cao!',
        text: `Kỹ năng ${newSkill}% • Thể lực ${newFit}%!`,
        tone: 'good',
      },
    };
  }

  if (act === 'doping') {
    if (rng() < 0.32) {
      return {
        ...state,
        proAthlete: null,
        fame: clamp(state.fame - 35),
        health: clamp(state.health - 15),
        logs: pushLog(
          state.logs,
          state.age,
          '🧪 Dương tính với mẫu thử Doping WADA sau trận chung kết! Bạn bị tước hợp đồng và cấm thi đấu vĩnh viễn!',
          'crime',
          'Án phạt Doping',
          rng,
        ),
        lastOutcomeToast: {
          title: 'Bị phát hiện Doping!',
          text: 'Liên đoàn ra án cấm thi đấu và chấm dứt hợp đồng ngay lập tức!',
          tone: 'bad',
        },
      };
    }

    return {
      ...state,
      health: clamp(state.health - 8),
      actionsTakenThisYear: [...state.actionsTakenThisYear, key],
      proAthlete: {
        ...ath,
        skill: clamp(ath.skill + 20),
        fitness: clamp(ath.fitness + 18),
        usedSteroidsThisYear: true,
      },
      logs: pushLog(
        state.logs,
        state.age,
        'Tiêm chất kích thích cơ bắp lách qua đợt kiểm tra ngẫu nhiên, phong độ tăng vọt bất thường!',
        'health',
        undefined,
        rng,
      ),
      lastOutcomeToast: {
        title: 'Sức mạnh bùng nổ (+20 Kỹ năng)!',
        text: 'Qua mặt trót lọt ban kiểm tra Doping nhưng hại Sức khỏe -8%!',
        tone: 'neutral',
      },
    };
  }

  // transfer to bigger international club
  const sp = PRO_SPORTS_CATALOG[ath.sportId];
  const nextClubIdx = Math.min(sp.clubs.length - 1, sp.clubs.indexOf(ath.clubName) + 1);
  const newClub = sp.clubs[nextClubIdx];
  const newSal = Math.min(
    sp.peakSalary,
    Math.round(sp.baseSalary + (ath.skill / 100) * (sp.peakSalary - sp.baseSalary)),
  );

  return {
    ...state,
    fame: clamp(state.fame + 14),
    highestTitle: `Siêu sao ${newClub}`,
    actionsTakenThisYear: [...state.actionsTakenThisYear, key],
    proAthlete: {
      ...ath,
      clubName: newClub,
      annualSalary: newSal,
      contractYearsLeft: 4,
    },
    logs: pushLog(
      state.logs,
      state.age,
      `Bom tấn chuyển nhượng! Ký hợp đồng mới khoác áo ${newClub} với mức đãi ngộ kỷ lục ${formatVND(newSal)}/năm!`,
      'career',
      'Chuyển nhượng Bom tấn',
      rng,
    ),
    lastOutcomeToast: {
      title: `Chuyển tới ${newClub}!`,
      text: `Lương mới tăng vọt lên ${formatVND(newSal)}/năm!`,
      tone: 'good',
    },
  };
}

// ======================== 4. MUSICIAN, ACTOR, MODEL & ASTRONAUT ========================

export function practiceMasterySkill(
  state: LifeState,
  skillKey: keyof SkillMastery,
  rng: RNG = Math.random,
): LifeState {
  if (state.age < 6 || state.inPrison) return state;
  const key = `prac_${skillKey}`;
  if (state.actionsTakenThisYear.includes(key)) {
    return {
      ...state,
      lastOutcomeToast: {
        title: 'Đã khổ luyện năm nay',
        text: 'Mỗi năm tập trung một khóa huấn luyện kỹ năng này là tối ưu nhất!',
        tone: 'neutral',
      },
    };
  }

  const names: Record<keyof SkillMastery, string> = {
    music: 'Thanh nhạc & Nhạc cụ',
    acting: 'Diễn xuất Điện ảnh',
    athletics: 'Thể thao Chuyên sâu',
    spaceTech: 'Khoa học Hàng không Vũ trụ',
  };

  const gain = randInt(9, 16, rng);
  const updatedVal = clamp(state.skills[skillKey] + gain);

  return {
    ...state,
    skills: { ...state.skills, [skillKey]: updatedVal },
    smarts: skillKey === 'spaceTech' ? clamp(state.smarts + 3) : state.smarts,
    health: skillKey === 'athletics' ? clamp(state.health + 3) : state.health,
    actionsTakenThisYear: [...state.actionsTakenThisYear, key],
    logs: pushLog(
      state.logs,
      state.age,
      `Rèn luyện lớp năng khiếu ${names[skillKey]} đạt trình độ ${updatedVal}/100.`,
      'school',
      undefined,
      rng,
    ),
    lastOutcomeToast: {
      title: `Năng khiếu ${names[skillKey]}`,
      text: `Trình độ tăng lên ${updatedVal}/100!`,
      tone: 'good',
    },
  };
}

export function startSpecialStarCareer(
  state: LifeState,
  role: SpecialStarRole,
  rng: RNG = Math.random,
): LifeState {
  if (state.age < 18 || state.inPrison) return state;

  if (role === 'astronaut') {
    if (state.smarts < 78 || (state.skills.spaceTech < 45 && !state.degrees.includes('cs'))) {
      return {
        ...state,
        lastOutcomeToast: {
          title: 'Trượt sát hạch Cơ quan Vũ trụ',
          text: 'Cần Trí tuệ >= 78% và Bằng Khoa học Máy tính (hoặc Kỹ năng Vũ trụ >= 45%)!',
          tone: 'bad',
        },
      };
    }
    return {
      ...state,
      job: null,
      military: null,
      politics: null,
      proAthlete: null,
      fame: clamp(Math.max(state.fame, 45)),
      highestTitle: 'Phi Hành Gia Vũ Trụ',
      specialCareer: {
        role: 'astronaut',
        title: 'Phi Hành Gia Khám Phá Không Gian',
        agencyOrOrgName: 'Trung tâm Vũ trụ Quốc tế',
        emoji: '🚀',
        baseSalary: 680_000_000,
        reputation: 70,
        awardsWon: 0,
        releases: [],
        missionsCompleted: 0,
      },
      logs: pushLog(
        state.logs,
        state.age,
        '🚀 Vượt qua khóa huấn luyện không trọng lực khắc nghiệt, chính thức trở thành Phi Hành Gia Vũ Trụ!',
        'career',
        'Phi hành gia',
        rng,
      ),
      lastOutcomeToast: {
        title: '🚀 Gia nhập Phi đoàn Vũ trụ!',
        text: 'Sẵn sàng phóng tàu thám hiểm Mặt Trăng và Sao Hỏa!',
        tone: 'good',
      },
    };
  }

  if (role === 'musician') {
    if (state.skills.music < 35 && state.talent !== 'artist') {
      return {
        ...state,
        lastOutcomeToast: {
          title: 'Hãng đĩa từ chối bản Demo',
          text: 'Hãy rèn luyện Kỹ năng Thanh nhạc & Nhạc cụ >= 35/100 trước khi ký hợp đồng Hãng đĩa!',
          tone: 'bad',
        },
      };
    }
    return {
      ...state,
      job: null,
      politics: null,
      proAthlete: null,
      fame: clamp(Math.max(state.fame, 38)),
      highestTitle: 'Nghệ Sĩ Độc Quyền Hãng Đĩa',
      specialCareer: {
        role: 'musician',
        title: 'Nghệ Sĩ Âm Nhạc Chuyên Nghiệp',
        agencyOrOrgName: 'Saigon Star Records',
        emoji: '🎸',
        baseSalary: 240_000_000,
        reputation: 65,
        awardsWon: 0,
        releases: [],
        missionsCompleted: 0,
      },
      logs: pushLog(
        state.logs,
        state.age,
        '🎸 Ký hợp đồng nghệ sĩ độc quyền với Hãng thu âm Saigon Star Records!',
        'fame',
        'Hãng đĩa ký độc quyền',
        rng,
      ),
      lastOutcomeToast: {
        title: '🎸 Nghệ sĩ Hãng đĩa!',
        text: 'Hãy sản xuất Album phòng thu để săn Đĩa Bạch Kim & Mở Tour lưu diễn!',
        tone: 'good',
      },
    };
  }

  if (role === 'actor') {
    if (state.skills.acting < 35 && state.looks < 65) {
      return {
        ...state,
        lastOutcomeToast: {
          title: 'Trượt vòng Casting Hãng phim',
          text: 'Cần Kỹ năng Diễn xuất >= 35 hoặc Nhan sắc >= 65% để ký hợp đồng Diễn viên!',
          tone: 'bad',
        },
      };
    }
    return {
      ...state,
      job: null,
      politics: null,
      proAthlete: null,
      fame: clamp(Math.max(state.fame, 38)),
      highestTitle: 'Diễn Viên Điện Ảnh',
      specialCareer: {
        role: 'actor',
        title: 'Diễn Viên Màn Ảnh Rộng',
        agencyOrOrgName: 'Hãng Phim Thiên Ngân Studio',
        emoji: '🎬',
        baseSalary: 280_000_000,
        reputation: 65,
        awardsWon: 0,
        releases: [],
        missionsCompleted: 0,
      },
      logs: pushLog(
        state.logs,
        state.age,
        '🎬 Đầu quân cho Hãng Phim Thiên Ngân Studio, bắt đầu sự nghiệp diễn xuất điện ảnh!',
        'fame',
        'Diễn viên Điện ảnh',
        rng,
      ),
      lastOutcomeToast: {
        title: '🎬 Bước lên màn ảnh rộng!',
        text: 'Hãy nhận vai diễn phim chiếu rạp để tranh giải Cánh Diều Vàng & Oscar!',
        tone: 'good',
      },
    };
  }

  // Supermodel
  if (state.looks < 76) {
    return {
      ...state,
      lastOutcomeToast: {
        title: 'Chưa đạt chuẩn Sàn Catwalk Quốc tế',
        text: 'Công ty Quản lý Người mẫu yêu cầu Nhan sắc >= 76%!',
        tone: 'bad',
      },
    };
  }
  return {
    ...state,
    job: null,
    politics: null,
    proAthlete: null,
    fame: clamp(Math.max(state.fame, 45)),
    highestTitle: 'Siêu Mẫu Thời Trang Quốc Tế',
    specialCareer: {
      role: 'model',
      title: 'Siêu Mẫu Sàn Runway Quốc Tế',
      agencyOrOrgName: 'Elite Milan & Saigon Model',
      emoji: '👠',
      baseSalary: 390_000_000,
      reputation: 72,
      awardsWon: 0,
      releases: [],
      missionsCompleted: 0,
    },
    logs: pushLog(
      state.logs,
      state.age,
      '👠 Ký hợp đồng Siêu mẫu độc quyền với Elite Model, sẵn sàng sải bước tại Milan & Paris!',
      'fame',
      'Siêu mẫu Quốc tế',
      rng,
    ),
    lastOutcomeToast: {
      title: '👠 Siêu mẫu Sàn Runway!',
      text: 'Sẵn sàng trình diễn tại Tuần lễ Thời trang Quốc tế!',
      tone: 'good',
    },
  };
}

export function performSpecialCareerAction(
  state: LifeState,
  payload: string,
  rng: RNG = Math.random,
): LifeState {
  const sc = state.specialCareer;
  if (!sc || state.inPrison) return state;

  const key = `sc_${payload}`;
  if (state.actionsTakenThisYear.includes(key)) {
    return {
      ...state,
      lastOutcomeToast: {
        title: 'Đã hoàn thành lịch trình năm nay',
        text: 'Hãy sang năm mới để ra mắt tác phẩm / sứ mệnh tiếp theo!',
        tone: 'neutral',
      },
    };
  }

  if (sc.role === 'musician') {
    if (payload === 'world_tour') {
      const tourEarn = Math.round((state.fame + sc.releases.length * 18) * 12_500_000);
      return {
        ...state,
        cash: state.cash + tourEarn,
        totalEarned: state.totalEarned + tourEarn,
        fame: clamp(state.fame + 10),
        socialFollowers: state.socialFollowers + 180_000,
        stress: clamp(state.stress + 10),
        actionsTakenThisYear: [...state.actionsTakenThisYear, key],
        logs: pushLog(
          state.logs,
          state.age,
          `🎤 Cháy vé đêm Concert Lưu diễn Quốc tế trước 40.000 khán giả, doanh thu thực nhận +${formatVND(tourEarn)}!`,
          'fame',
          'World Tour',
          rng,
        ),
        lastOutcomeToast: {
          title: 'Concert cháy sạch vé!',
          text: `Doanh thu lưu diễn +${formatVND(tourEarn)} & +180k Followers!`,
          tone: 'good',
        },
      };
    }

    // Release Album
    const genre = MUSIC_GENRES.includes(payload) ? payload : MUSIC_GENRES[0];
    const score = state.skills.music * 0.55 + state.fame * 0.35 + randInt(0, 35, rng);
    const cert =
      score >= 95
        ? '💎 Đĩa Kim Cương'
        : score >= 76
          ? '💿 Đĩa Bạch Kim'
          : score >= 55
            ? '🥇 Đĩa Vàng'
            : '🎵 Đĩa Bạc';
    const upfront =
      score >= 95
        ? 2_800_000_000
        : score >= 76
          ? 1_100_000_000
          : score >= 55
            ? 420_000_000
            : 140_000_000;
    const annualRoyalty = Math.round(upfront * 0.18);

    const newRel = {
      uid: makeId('alb', rng),
      title: `Album "${genre.split(' ')[0]} Tuổi ${state.age}"`,
      kind: 'album' as const,
      genre,
      certification: cert,
      annualRoyalty,
      yearReleased: state.age,
    };

    return {
      ...state,
      cash: state.cash + upfront,
      totalEarned: state.totalEarned + upfront,
      fame: clamp(state.fame + (score >= 76 ? 14 : 7)),
      socialFollowers: state.socialFollowers + (score >= 76 ? 250_000 : 65_000),
      actionsTakenThisYear: [...state.actionsTakenThisYear, key],
      specialCareer: {
        ...sc,
        awardsWon: sc.awardsWon + (score >= 90 ? 1 : 0),
        releases: [newRel, ...sc.releases],
      },
      logs: pushLog(
        state.logs,
        state.age,
        `${cert}! Phát hành ${newRel.title} (${genre}) thu về +${formatVND(upfront)} và bản quyền trọn đời ${formatVND(annualRoyalty)}/năm!`,
        'fame',
        cert,
        rng,
      ),
      lastOutcomeToast: {
        title: `Đạt chứng nhận ${cert}!`,
        text: `Thu ngay +${formatVND(upfront)} + Bản quyền hàng năm!`,
        tone: 'good',
      },
    };
  }

  if (sc.role === 'actor') {
    const idx = Math.min(FILM_ROLES.length - 1, Math.max(0, Number(payload) || 0));
    const roleDef = FILM_ROLES[idx];
    const wonAward = state.skills.acting + randInt(0, 30, rng) >= 92;
    const pay = Math.round(roleDef.basePay * (wonAward ? 1.5 : 1));

    return {
      ...state,
      cash: state.cash + pay,
      totalEarned: state.totalEarned + pay,
      fame: clamp(state.fame + 12 + idx * 5),
      skills: { ...state.skills, acting: clamp(state.skills.acting + 6) },
      actionsTakenThisYear: [...state.actionsTakenThisYear, key],
      specialCareer: {
        ...sc,
        awardsWon: sc.awardsWon + (wonAward ? 1 : 0),
      },
      logs: pushLog(
        state.logs,
        state.age,
        `🎬 Đóng vai chính trong "${roleDef.title}" nhận cát-xê +${formatVND(pay)}${wonAward ? ' và đoạt Cúp Nam/Nữ Chính Xuất Sắc Nhất (Oscar / Cánh Diều Vàng)!' : '!'}`,
        'fame',
        wonAward ? '🏆 Đoạt Giải Điện Ảnh' : 'Phim mới',
        rng,
      ),
      lastOutcomeToast: {
        title: wonAward ? '🏆 Đoạt Cúp Diễn Viên Xuất Sắc!' : 'Phim công chiếu thắng lớn!',
        text: `Cát-xê +${formatVND(pay)}!`,
        tone: 'good',
      },
    };
  }

  if (sc.role === 'model') {
    const pay = Math.round((state.looks + state.fame) * 6_200_000);
    return {
      ...state,
      cash: state.cash + pay,
      totalEarned: state.totalEarned + pay,
      fame: clamp(state.fame + 12),
      socialFollowers: state.socialFollowers + 140_000,
      actionsTakenThisYear: [...state.actionsTakenThisYear, key],
      logs: pushLog(
        state.logs,
        state.age,
        `👠 Đảm nhận vị trí Vedette tại Tuần lễ Thời trang Milan & Paris, nhận thù lao +${formatVND(pay)}!`,
        'fame',
        'Vedette Quốc tế',
        rng,
      ),
      lastOutcomeToast: {
        title: 'Vedette Tuần lễ Thời trang!',
        text: `Thù lao +${formatVND(pay)} & +140k Followers!`,
        tone: 'good',
      },
    };
  }

  // Astronaut space mission
  const mission = SPACE_MISSIONS.find((m) => m.id === payload) ?? SPACE_MISSIONS[0];
  const accident = rng() < mission.risk * (1 - state.smarts / 220);
  if (accident) {
    const hpLeft = state.health - 42;
    if (hpLeft <= 0) {
      return {
        ...state,
        alive: false,
        health: 0,
        causeOfDeath: `Hy sinh ngoài không gian trong sứ mệnh "${mission.name}"`,
        logs: pushLog(
          state.logs,
          state.age,
          `Sự cố rò rỉ áp suất tàu vũ trụ trong sứ mệnh "${mission.name}" — tên bạn được đặt cho một hố va chạm trên Mặt Trăng.`,
          'death',
          'Anh hùng Vũ trụ',
          rng,
        ),
      };
    }
    return {
      ...state,
      health: clamp(hpLeft),
      actionsTakenThisYear: [...state.actionsTakenThisYear, key],
      logs: pushLog(
        state.logs,
        state.age,
        `Tàu vũ trụ gặp bão từ trong sứ mệnh "${mission.name}", hạ cánh khẩn cấp an toàn (-42% Sức khỏe).`,
        'health',
        'Sự cố Vũ trụ',
        rng,
      ),
      lastOutcomeToast: {
        title: 'Hạ cánh khẩn cấp!',
        text: 'Thoát nạn ngoài không gian nhưng Sức khỏe -42%!',
        tone: 'bad',
      },
    };
  }

  return {
    ...state,
    cash: state.cash + mission.reward,
    totalEarned: state.totalEarned + mission.reward,
    fame: clamp(state.fame + 22),
    karma: clamp(state.karma + 15),
    actionsTakenThisYear: [...state.actionsTakenThisYear, key],
    specialCareer: {
      ...sc,
      missionsCompleted: sc.missionsCompleted + 1,
      awardsWon: sc.awardsWon + 1,
    },
    logs: pushLog(
      state.logs,
      state.age,
      `🚀 Hoàn thành sứ mệnh lịch sử "${mission.name}", nhận thưởng nghiên cứu vũ trụ +${formatVND(mission.reward)}!`,
      'fame',
      'Kỳ tích Vũ trụ',
      rng,
    ),
    lastOutcomeToast: {
      title: '🚀 Sứ mệnh Vũ trụ đại thắng!',
      text: `Thưởng +${formatVND(mission.reward)} & Danh tiếng vang dội toàn cầu!`,
      tone: 'good',
    },
  };
}

// ======================== 5. LANDLORD, BANK LOANS, LUXURY JETS & YACHTS ========================

export function performLandlordAction(
  state: LifeState,
  propUid: string,
  action: 'renovate' | 'hike_rent' | 'evict_refresh',
  rng: RNG = Math.random,
): LifeState {
  const prop = state.properties.find((p) => p.uid === propUid);
  if (!prop || state.inPrison) return state;

  if (action === 'renovate') {
    const cost = Math.round(prop.currentValue * 0.08);
    if (state.cash < cost) {
      return {
        ...state,
        lastOutcomeToast: {
          title: 'Thiếu vốn cải tạo nội thất',
          text: `Cần ${formatVND(cost)} nâng cấp căn ${prop.name}.`,
          tone: 'bad',
        },
      };
    }
    const newVal = Math.round(prop.currentValue * 1.15);
    const newRent = Math.round(prop.annualRent * 1.16);
    return {
      ...state,
      cash: state.cash - cost,
      properties: state.properties.map((p) =>
        p.uid === propUid
          ? {
              ...p,
              currentValue: newVal,
              annualRent: newRent,
              condition: 100,
              renovatedCount: (p.renovatedCount ?? 0) + 1,
            }
          : p,
      ),
      logs: pushLog(
        state.logs,
        state.age,
        `🏠 Đập thông cải tạo nội thất cao cấp cho ${prop.name} (-${formatVND(cost)}), định giá vọt lên ${formatVND(newVal)} và tiền thuê đạt ${formatVND(newRent)}/năm!`,
        'money',
        'Cải tạo BĐS',
        rng,
      ),
      lastOutcomeToast: {
        title: 'Nâng cấp BĐS hoàn hảo!',
        text: `Giá trị +15%, Tiền thuê tăng lên ${formatVND(newRent)}/năm!`,
        tone: 'good',
      },
    };
  }

  if (action === 'hike_rent') {
    if (rng() < 0.28) {
      return {
        ...state,
        properties: state.properties.map((p) =>
          p.uid === propUid
            ? { ...p, isRentedOut: false, condition: clamp(p.condition - 18) }
            : p,
        ),
        logs: pushLog(
          state.logs,
          state.age,
          `Tăng giá thuê đột ngột khiến khách thuê ${prop.name} nổi đóa đập hỏng nội thất rồi dọn đi luôn!`,
          'money',
          'Khách bỏ thuê',
          rng,
        ),
        lastOutcomeToast: {
          title: 'Khách thuê nổi loạn bỏ đi!',
          text: 'BĐS tạm trống khách và hư hại 18% độ mới!',
          tone: 'bad',
        },
      };
    }

    const hiked = Math.round(prop.annualRent * 1.15);
    return {
      ...state,
      properties: state.properties.map((p) =>
        p.uid === propUid ? { ...p, annualRent: hiked, isRentedOut: true } : p,
      ),
      logs: pushLog(
        state.logs,
        state.age,
        `Đàm phán tăng giá thuê ${prop.name} thêm 15% lên mức ${formatVND(hiked)}/năm thành công!`,
        'money',
        undefined,
        rng,
      ),
      lastOutcomeToast: {
        title: 'Tăng giá thuê +15%!',
        text: `Khách đồng ý ký tiếp mức ${formatVND(hiked)}/năm!`,
        tone: 'good',
      },
    };
  }

  // evict_refresh
  return {
    ...state,
    properties: state.properties.map((p) =>
      p.uid === propUid ? { ...p, isRentedOut: true, tenantHappiness: 90 } : p,
    ),
    logs: pushLog(
      state.logs,
      state.age,
      `Thanh lý hợp đồng khách thuê cũ bầy hầy tại ${prop.name} và tuyển khách thuê chuyên gia mới cọc đủ 3 tháng!`,
      'money',
      undefined,
      rng,
    ),
    lastOutcomeToast: {
      title: 'Đã thay khách thuê mới!',
      text: `${prop.name} tiếp tục khai thác dòng tiền ổn định.`,
      tone: 'good',
    },
  };
}

export function manageBankLoan(
  state: LifeState,
  mode: 'borrow_500m' | 'borrow_3b' | 'repay_all',
  rng: RNG = Math.random,
): LifeState {
  if (state.age < 18 || state.inPrison) return state;

  if (mode === 'repay_all') {
    if (state.bankLoanBalance <= 0) return state;
    const payAmt = Math.min(state.cash, state.bankLoanBalance);
    if (payAmt <= 0) {
      return {
        ...state,
        lastOutcomeToast: { title: 'Số dư không đủ', text: 'Chưa có tiền mặt tất toán nợ vay!', tone: 'bad' },
      };
    }
    const left = state.bankLoanBalance - payAmt;
    return {
      ...state,
      cash: state.cash - payAmt,
      bankLoanBalance: left,
      logs: pushLog(
        state.logs,
        state.age,
        `Thanh toán nợ vay ngân hàng ${formatVND(payAmt)} (Dư nợ còn lại: ${formatVND(left)}).`,
        'money',
        left === 0 ? 'Sạch nợ vay' : undefined,
        rng,
      ),
      lastOutcomeToast: {
        title: left === 0 ? 'Đã tất toán sạch nợ Ngân hàng!' : 'Đã trả bớt gốc vay',
        text: `Dư nợ còn lại: ${formatVND(left)}.`,
        tone: 'good',
      },
    };
  }

  const borrowAmt = mode === 'borrow_3b' ? 3_000_000_000 : 500_000_000;
  const maxCredit =
    state.criminalRecord > 0
      ? 1_000_000_000
      : 6_000_000_000 + state.properties.length * 2_000_000_000;

  if (state.bankLoanBalance + borrowAmt > maxCredit) {
    return {
      ...state,
      lastOutcomeToast: {
        title: 'Vượt hạn mức Tín dụng Ngân hàng',
        text: `Hạn mức tín dụng tối đa hiện tại của bạn là ${formatVND(maxCredit)}!`,
        tone: 'bad',
      },
    };
  }

  return {
    ...state,
    cash: state.cash + borrowAmt,
    bankLoanBalance: state.bankLoanBalance + borrowAmt,
    logs: pushLog(
      state.logs,
      state.age,
      `🏦 Giải ngân gói vay đòn bẩy Ngân hàng +${formatVND(borrowAmt)} (Lãi suất 8%/năm).`,
      'money',
      'Giải ngân Vay',
      rng,
    ),
    lastOutcomeToast: {
      title: `Giải ngân +${formatVND(borrowAmt)}!`,
      text: `Tổng dư nợ vay hiện tại: ${formatVND(state.bankLoanBalance + borrowAmt)}.`,
      tone: 'good',
    },
  };
}

export function earnLuxuryLicense(
  state: LifeState,
  kind: 'pilot' | 'boating',
  rng: RNG = Math.random,
): LifeState {
  if (state.age < 18 || state.inPrison) return state;
  const fee = kind === 'pilot' ? 85_000_000 : 25_000_000;
  if (state.cash < fee) {
    return {
      ...state,
      lastOutcomeToast: {
        title: 'Thiếu học phí đào tạo',
        text: `Cần ${formatVND(fee)} hoàn thành khóa bay / lái du thuyền!`,
        tone: 'bad',
      },
    };
  }

  return {
    ...state,
    cash: state.cash - fee,
    hasPilotLicense: kind === 'pilot' ? true : state.hasPilotLicense,
    hasBoatingLicense: kind === 'boating' ? true : state.hasBoatingLicense,
    smarts: clamp(state.smarts + 4),
    logs: pushLog(
      state.logs,
      state.age,
      kind === 'pilot'
        ? '✈️ Hoàn thành 40 giờ bay thực hành, chính thức nhận Bằng Phi Công Cá Nhân (PPL)!'
        : '🛥️ Đỗ kỳ sát hạch hàng hải, nhận Bằng Thuyền Trưởng Du Thuyền Hạng Nhất!',
      'school',
      kind === 'pilot' ? 'Bằng Phi Công' : 'Bằng Thuyền Trưởng',
      rng,
    ),
    lastOutcomeToast: {
      title: kind === 'pilot' ? '✈️ Đã có Bằng Phi Công!' : '🛥️ Đã có Bằng Thuyền Trưởng!',
      text: 'Đã mở khóa mua & tự lái Chuyên cơ / Siêu du thuyền!',
      tone: 'good',
    },
  };
}

export function buyLuxuryCraft(
  state: LifeState,
  catalogId: string,
  rng: RNG = Math.random,
): LifeState {
  const item = LUXURY_CRAFTS_CATALOG.find((c) => c.id === catalogId);
  if (!item || state.age < 18 || state.inPrison) return state;

  if (item.kind === 'aircraft' && !state.hasPilotLicense) {
    return {
      ...state,
      lastOutcomeToast: {
        title: 'Chưa có Bằng Phi Công!',
        text: 'Hãy học Bằng Phi Công Cá Nhân trước khi tậu Trực thăng / Chuyên cơ!',
        tone: 'bad',
      },
    };
  }
  if (item.kind === 'yacht' && !state.hasBoatingLicense) {
    return {
      ...state,
      lastOutcomeToast: {
        title: 'Chưa có Bằng Thuyền Trưởng!',
        text: 'Hãy thi Bằng Thuyền Trưởng trước khi tậu Du thuyền!',
        tone: 'bad',
      },
    };
  }
  if (state.cash < item.price) {
    return {
      ...state,
      lastOutcomeToast: {
        title: 'Chưa đủ ngân sách xa xỉ',
        text: `Cần ${formatVND(item.price)} để sở hữu ${item.name}.`,
        tone: 'bad',
      },
    };
  }

  return {
    ...state,
    cash: state.cash - item.price,
    fame: clamp(state.fame + item.fameBoost),
    happiness: clamp(state.happiness + 24),
    luxuryCrafts: [
      ...state.luxuryCrafts,
      {
        uid: makeId('craft', rng),
        catalogId: item.id,
        name: item.name,
        kind: item.kind,
        emoji: item.emoji,
        purchasePrice: item.price,
        currentValue: item.price,
        annualMaintenance: item.annualMaint,
      },
    ],
    logs: pushLog(
      state.logs,
      state.age,
      `${item.emoji} Đẳng cấp thượng lưu: Tậu "${item.name}" trị giá ${formatVND(item.price)}!`,
      'money',
      'Siêu Xa Xỉ Phẩm',
      rng,
    ),
    lastOutcomeToast: {
      title: `${item.emoji} Tậu ${item.name}!`,
      text: `Danh tiếng +${item.fameBoost}%, Hạnh phúc +24%!`,
      tone: 'good',
    },
  };
}

// ======================== 6. EXPANSION EMPIRES: SPY AGENCY, CULT, ZOO, BLACK MARKET & MUSEUM ========================

export function manageSpyAgency(
  state: LifeState,
  action: 'open' | 'recruit' | 'mission_hack' | 'mission_heist',
  rng: RNG = Math.random,
): LifeState {
  if (state.age < 18 || state.inPrison) return state;

  if (action === 'open') {
    const cost = 1_800_000_000;
    if (state.spyAgency || state.cash < cost) {
      return {
        ...state,
        lastOutcomeToast: {
          title: 'Không thể lập Cục Điệp Viên',
          text: `Cần ${formatVND(cost)} dựng căn cứ ngầm dưới vỏ bọc tiệm may vest!`,
          tone: 'bad',
        },
      };
    }
    return {
      ...state,
      cash: state.cash - cost,
      spyAgency: {
        agencyName: 'Tổ Chức Tình Báo Bóng Đêm',
        operativesCount: 3,
        techLevel: 1,
        securityRating: 75,
        intelStolen: 0,
        annualUpkeep: 180_000_000,
      },
      logs: pushLog(
        state.logs,
        state.age,
        '🕵️ Khai trương căn cứ Cơ quan Điệp viên Tư nhân ẩn dưới tầng hầm tiệm may đo cao cấp!',
        'crime',
        'Trùm Tình Báo',
        rng,
      ),
      lastOutcomeToast: {
        title: '🕵️ Cục Tình báo đi vào hoạt động!',
        text: 'Đã có 3 Đặc vụ tinh nhuệ sẵn sàng nhận hợp đồng mật!',
        tone: 'good',
      },
    };
  }

  const spy = state.spyAgency;
  if (!spy) return state;

  if (action === 'recruit') {
    const cost = 250_000_000;
    if (state.cash < cost) {
      return {
        ...state,
        lastOutcomeToast: { title: 'Thiếu kinh phí tuyển Đặc vụ', text: `Cần ${formatVND(cost)}.`, tone: 'bad' },
      };
    }
    return {
      ...state,
      cash: state.cash - cost,
      spyAgency: {
        ...spy,
        operativesCount: spy.operativesCount + 2,
        techLevel: Math.min(5, spy.techLevel + 1),
      },
      lastOutcomeToast: {
        title: 'Chiêu mộ +2 Đặc vụ & Nâng cấp Vũ khí!',
        text: `Quân số: ${spy.operativesCount + 2} Đặc vụ • Công nghệ Cấp ${Math.min(5, spy.techLevel + 1)}`,
        tone: 'good',
      },
    };
  }

  // Spy Missions
  const key = `spy_${action}`;
  if (state.actionsTakenThisYear.includes(key)) {
    return {
      ...state,
      lastOutcomeToast: {
        title: 'Đặc vụ đang ẩn mình',
        text: 'Đã thực hiện chiến dịch này năm nay, chờ năm sau tiếp tục xuất kích!',
        tone: 'neutral',
      },
    };
  }

  const winChance = 0.55 + spy.operativesCount * 0.04 + spy.techLevel * 0.06;
  if (rng() > winChance) {
    return {
      ...state,
      actionsTakenThisYear: [...state.actionsTakenThisYear, key],
      spyAgency: {
        ...spy,
        operativesCount: Math.max(1, spy.operativesCount - 1),
      },
      logs: pushLog(
        state.logs,
        state.age,
        'Điệp vụ xâm nhập bị lộ lưới laser! Một đặc vụ bị bắt giữ, tổ chức phải xóa dấu vết rút lui.',
        'crime',
        undefined,
        rng,
      ),
      lastOutcomeToast: {
        title: 'Điệp vụ thất bại!',
        text: 'Tổn thất 1 Đặc vụ trong lúc rút lui!',
        tone: 'bad',
      },
    };
  }

  const payout =
    action === 'mission_heist'
      ? randInt(1_100_000_000, 2_800_000_000, rng)
      : randInt(450_000_000, 1_100_000_000, rng);

  return {
    ...state,
    cash: state.cash + payout,
    totalEarned: state.totalEarned + payout,
    actionsTakenThisYear: [...state.actionsTakenThisYear, key],
    spyAgency: { ...spy, intelStolen: spy.intelStolen + 1 },
    logs: pushLog(
      state.logs,
      state.age,
      `🕵️ Chiến dịch tình báo mật thành công mỹ mãn, thu về hợp đồng ngầm +${formatVND(payout)}!`,
      'money',
      'Điệp vụ Hoàn hảo',
      rng,
    ),
    lastOutcomeToast: {
      title: 'Điệp vụ thành công!',
      text: `Thu nhập tình báo mật +${formatVND(payout)}!`,
      tone: 'good',
    },
  };
}

export function manageCultCommune(
  state: LifeState,
  action: 'found' | 'preach' | 'upgrade',
  rng: RNG = Math.random,
): LifeState {
  if (state.age < 18 || state.inPrison) return state;

  if (action === 'found') {
    const cost = 600_000_000;
    if (state.cult || state.cash < cost) {
      return {
        ...state,
        lastOutcomeToast: {
          title: 'Thiếu vốn xây Thánh địa',
          text: `Cần ${formatVND(cost)} mua đất đồi lập Khu Ẩn Cư Tâm Linh!`,
          tone: 'bad',
        },
      };
    }
    return {
      ...state,
      cash: state.cash - cost,
      cult: {
        cultName: `Hội Ánh Sáng ${extractSurname(state.fullName)} Gia`,
        doctrine: 'Thức tỉnh Năng lượng Vũ trụ',
        followersCount: 35,
        devotion: 75,
        compoundLevel: 1,
        tithePerFollower: 4_500_000,
      },
      logs: pushLog(
        state.logs,
        state.age,
        '🕯️ Khai sơn lập phái! Dựng Khu Ẩn Cư Tâm Linh quy tụ 35 tín đồ đầu tiên nguyện dâng hiến hàng năm!',
        'fame',
        'Giáo Chủ',
        rng,
      ),
      lastOutcomeToast: {
        title: '🕯️ Lên ngôi Giáo Chủ!',
        text: 'Tín đồ sẽ tự động dâng tiền công đức cho bạn mỗi năm!',
        tone: 'good',
      },
    };
  }

  const cult = state.cult;
  if (!cult) return state;

  if (action === 'upgrade') {
    const cost = 800_000_000;
    if (state.cash < cost) {
      return {
        ...state,
        lastOutcomeToast: { title: 'Thiếu kinh phí mở rộng Thánh địa', text: `Cần ${formatVND(cost)}.`, tone: 'bad' },
      };
    }
    return {
      ...state,
      cash: state.cash - cost,
      cult: {
        ...cult,
        compoundLevel: cult.compoundLevel + 1,
        tithePerFollower: Math.round(cult.tithePerFollower * 1.25),
        followersCount: cult.followersCount + 80,
      },
      lastOutcomeToast: {
        title: 'Mở rộng Thánh địa nguy nga!',
        text: '+80 Tín đồ mới & Mức dâng hiến tăng +25%!',
        tone: 'good',
      },
    };
  }

  // preach
  if (state.actionsTakenThisYear.includes('cult_preach')) {
    return {
      ...state,
      lastOutcomeToast: { title: 'Đã thuyết giảng đại lễ năm nay', text: 'Chờ năm tới mở đại hội tiếp!', tone: 'neutral' },
    };
  }
  const gained = randInt(40, 180, rng) * cult.compoundLevel;
  return {
    ...state,
    fame: clamp(state.fame + 5),
    karma: clamp(state.karma - 5),
    actionsTakenThisYear: [...state.actionsTakenThisYear, 'cult_preach'],
    cult: {
      ...cult,
      followersCount: cult.followersCount + gained,
      devotion: clamp(cult.devotion + 6),
    },
    logs: pushLog(
      state.logs,
      state.age,
      `🕯️ Buổi thuyết giảng huyền bí thu hút thêm +${gained} tín đồ gia nhập ${cult.cultName} (Tổng: ${cult.followersCount + gained} tín đồ)!`,
      'fame',
      undefined,
      rng,
    ),
    lastOutcomeToast: {
      title: `Thu nạp +${gained} Tín đồ!`,
      text: `Tổng cộng ${cult.followersCount + gained} tín đồ đang dâng hiến mỗi năm!`,
      tone: 'good',
    },
  };
}

export function managePrivateZoo(
  state: LifeState,
  action: 'open' | string, // 'open' or exhibitId
  rng: RNG = Math.random,
): LifeState {
  if (state.age < 18 || state.inPrison) return state;

  if (action === 'open') {
    const cost = 3_200_000_000;
    if (state.zoo || state.cash < cost) {
      return {
        ...state,
        lastOutcomeToast: {
          title: 'Thiếu vốn mở Công viên Sở Thú',
          text: `Cần ${formatVND(cost)} xây khu bảo tồn sinh thái bán vé!`,
          tone: 'bad',
        },
      };
    }
    return {
      ...state,
      cash: state.cash - cost,
      zoo: {
        zooName: `Sở Thú Sinh Thái ${extractSurname(state.fullName)} Safari`,
        ticketPrice: 250_000,
        exhibits: [{ id: 'peacock', name: 'Công Xanh Đông Dương', emoji: '🦚', rarityBoost: 10, health: 95 }],
        facilityLevel: 1,
        lastYearProfit: 0,
      },
      logs: pushLog(
        state.logs,
        state.age,
        '🦁 Cắt băng mở cửa Khu Công viên Sở Thú Safari tư nhân đón khách du lịch mua vé hàng năm!',
        'career',
        'Chủ Sở Thú',
        rng,
      ),
      lastOutcomeToast: {
        title: '🦁 Đã mở Sở Thú Safari!',
        text: 'Hãy bổ sung thú quý hiếm (Capybara, Hổ trắng, Gấu trúc) để nổ doanh thu bán vé!',
        tone: 'good',
      },
    };
  }

  const zoo = state.zoo;
  if (!zoo) return state;
  const ex = ZOO_EXHIBITS_CATALOG.find((e) => e.id === action);
  if (!ex) return state;

  if (state.cash < ex.cost) {
    return {
      ...state,
      lastOutcomeToast: { title: 'Chưa đủ kinh phí nhập thú', text: `Cần ${formatVND(ex.cost)}.`, tone: 'bad' },
    };
  }

  return {
    ...state,
    cash: state.cash - ex.cost,
    zoo: {
      ...zoo,
      exhibits: [
        ...zoo.exhibits,
        { id: ex.id, name: ex.name, emoji: ex.emoji, rarityBoost: ex.rarityBoost, health: 96 },
      ],
    },
    logs: pushLog(
      state.logs,
      state.age,
      `Đưa "${ex.emoji} ${ex.name}" về khu trưng bày trung tâm của ${zoo.zooName}, khách tham quan kéo tới nườm nượp!`,
      'money',
      'Thú quý Safari',
      rng,
    ),
    lastOutcomeToast: {
      title: `Đón ${ex.emoji} ${ex.name}!`,
      text: `Độ hút khách Sở Thú tăng +${ex.rarityBoost} điểm!`,
      tone: 'good',
    },
  };
}

export function interactBlackMarketOrMuseum(
  state: LifeState,
  action: 'open_museum' | string, // lotId
  rng: RNG = Math.random,
): LifeState {
  if (state.age < 18 || state.inPrison) return state;

  if (action === 'open_museum') {
    const cost = 2_200_000_000;
    if (state.museum || state.cash < cost) {
      return {
        ...state,
        lastOutcomeToast: {
          title: 'Thiếu vốn xây Bảo Tàng Tư Nhân',
          text: `Cần ${formatVND(cost)} xây Bảo tàng trưng bày Cổ vật Gia bảo bán vé!`,
          tone: 'bad',
        },
      };
    }
    return {
      ...state,
      cash: state.cash - cost,
      museum: {
        museumName: `Bảo Tàng Cổ Vật ${extractSurname(state.fullName)} Gia`,
        ticketPrice: 200_000,
        prestige: clamp(40 + state.heirlooms.length * 12),
        lastYearProfit: 0,
      },
      logs: pushLog(
        state.logs,
        state.age,
        '🏛️ Khánh thành Bảo Tàng Cổ Vật Tư Nhân trưng bày kho Gia bảo gia tộc thu tiền vé khách thưởng lãm mỗi năm!',
        'money',
        'Chủ Bảo Tàng',
        rng,
      ),
      lastOutcomeToast: {
        title: '🏛️ Đã mở Bảo Tàng Tư Nhân!',
        text: 'Càng sưu tầm nhiều Cổ vật Gia bảo & Chợ đen, lợi nhuận vé hàng năm càng khủng!',
        tone: 'good',
      },
    };
  }

  const lot = BLACK_MARKET_LOTS.find((l) => l.id === action);
  if (!lot) return state;
  if (state.cash < lot.cost) {
    return {
      ...state,
      lastOutcomeToast: { title: 'Không đủ tiền mặt giao dịch ngầm', text: `Cần ${formatVND(lot.cost)}.`, tone: 'bad' },
    };
  }

  const roll = rng();
  if (roll < lot.policeStingProb) {
    return {
      ...state,
      cash: state.cash - lot.cost,
      pendingPolice: {
        crimeName: 'Mua bán tiêu thụ cổ vật trôi nổi tại Chợ Đen',
        potentialYears: 3,
        bribeAmount: 80_000_000,
      },
    };
  }

  if (roll < lot.policeStingProb + lot.fakeProb) {
    return {
      ...state,
      cash: state.cash - lot.cost,
      happiness: clamp(state.happiness - 12),
      logs: pushLog(
        state.logs,
        state.age,
        `Đấu giá mù "${lot.title}" tại Chợ Đen (-${formatVND(lot.cost)}), mang về giám định hóa ra hàng nhái đổ nhựa!`,
        'crime',
        'Đồ giả!',
        rng,
      ),
      lastOutcomeToast: {
        title: 'Vớ phải đồ giả Chợ Đen!',
        text: `Mất trắng ${formatVND(lot.cost)} cho món hàng nhái tinh vi!`,
        tone: 'bad',
      },
    };
  }

  const realVal = randInt(lot.realValueRange[0], lot.realValueRange[1], rng);
  const newHeirloom: HeirloomItem = {
    uid: makeId('hl', rng),
    catalogId: lot.id,
    name: lot.title,
    emoji: lot.emoji,
    rarity: realVal >= 3_000_000_000 ? 'mythic' : 'epic',
    currentValue: realVal,
    condition: 92,
    acquiredAge: state.age,
    generationsHeld: 1,
    lore: 'Săn được từ phiên đấu giá mù bí mật tại Chợ Đen.',
  };

  return {
    ...state,
    cash: state.cash - lot.cost,
    happiness: clamp(state.happiness + 18),
    heirlooms: [newHeirloom, ...state.heirlooms],
    logs: pushLog(
      state.logs,
      state.age,
      `🕶️ Thắng đậm phiên Chợ Đen! Mua "${lot.title}" giá ${formatVND(lot.cost)}, chuyên gia giám định hàng thật trị giá tới ${formatVND(realVal)}!`,
      'money',
      'Trúng cổ vật!',
      rng,
    ),
    lastOutcomeToast: {
      title: 'Săn trúng Bảo vật thật!',
      text: `Định giá thực tế ${formatVND(realVal)} — Đã đưa vào Kho Gia Bảo!`,
      tone: 'good',
    },
  };
}

// ======================== 7. GRAD SCHOOL, SCHOOL PRANKS, FAMILY (ADOPT/IVF/PRENUP/HOOKUP), DIETS, LAWSUIT & HITMAN ========================

export function enrollGradSchool(
  state: LifeState,
  gradId: GradDegreeId,
  rng: RNG = Math.random,
): LifeState {
  if (state.age < 21 || state.inPrison) return state;
  if (state.degrees.length === 0) {
    return {
      ...state,
      lastOutcomeToast: {
        title: 'Cần Bằng Cử nhân Đại học trước',
        text: 'Bạn phải tốt nghiệp Đại học trước khi học lên Thạc sĩ / Chuyên khoa!',
        tone: 'bad',
      },
    };
  }
  if (state.gradDegrees.includes(gradId)) {
    return {
      ...state,
      lastOutcomeToast: { title: 'Đã sở hữu học vị này', text: 'Bạn đã có bằng Cao học này rồi!', tone: 'neutral' },
    };
  }

  const grad = GRAD_SCHOOLS_CATALOG[gradId];
  if (state.smarts < grad.minSmarts || state.cash < grad.cost) {
    return {
      ...state,
      lastOutcomeToast: {
        title: 'Chưa đủ điều kiện Cao học',
        text: `Cần Trí tuệ >= ${grad.minSmarts}% và học phí ${formatVND(grad.cost)}!`,
        tone: 'bad',
      },
    };
  }

  const boostedJob = state.job
    ? {
        ...state.job,
        salary: Math.round(state.job.salary * (1 + grad.salaryBoostPct / 100)),
      }
    : null;

  return {
    ...state,
    cash: state.cash - grad.cost,
    smarts: clamp(state.smarts + 9),
    gradDegrees: [...state.gradDegrees, gradId],
    job: boostedJob,
    logs: pushLog(
      state.logs,
      state.age,
      `${grad.emoji} Bảo vệ xuất sắc luận văn Cao học, nhận bằng "${grad.name}"${boostedJob ? ` (Lương hiện tại tăng vọt +${grad.salaryBoostPct}%)` : ''}!`,
      'school',
      'Học vị Cao học',
      rng,
    ),
    lastOutcomeToast: {
      title: `Đạt học vị ${grad.name}!`,
      text: boostedJob
        ? `Lương công việc tăng nóng +${grad.salaryBoostPct}%!`
        : 'Trí tuệ +9, uy tín học thuật tăng mạnh!',
      tone: 'good',
    },
  };
}

export function schoolInteractionAction(
  state: LifeState,
  act: 'compliment_teacher' | 'prank_principal' | 'drop_out',
  rng: RNG = Math.random,
): LifeState {
  if (state.inPrison) return state;

  if (act === 'drop_out') {
    if (state.age < 15) {
      return {
        ...state,
        lastOutcomeToast: { title: 'Chưa đủ tuổi nghỉ học', text: 'Phải học hết tối thiểu 15 tuổi!', tone: 'bad' },
      };
    }
    return {
      ...state,
      education: 'middle_school',
      enrolledMajor: undefined,
      happiness: clamp(state.happiness + 5),
      karma: clamp(state.karma - 6),
      logs: pushLog(state.logs, state.age, 'Quyết định nộp đơn thôi học sớm để tự bươn chải trường đời!', 'school', 'Thôi học', rng),
      lastOutcomeToast: { title: 'Đã nghỉ học ra đời sớm', text: 'Giờ bạn có thể tự do lăn lộn kiếm tiền!', tone: 'neutral' },
    };
  }

  if (act === 'compliment_teacher') {
    return {
      ...state,
      schoolPerformance: clamp(state.schoolPerformance + 8),
      karma: clamp(state.karma + 4),
      logs: pushLog(state.logs, state.age, 'Lễ phép tặng hoa chúc mừng thầy cô giáo, điểm chuyên cần tăng đẹp (+8% Học lực).', 'school', undefined, rng),
      lastOutcomeToast: { title: 'Thầy cô quý mến!', text: 'Học lực +8%!', tone: 'good' },
    };
  }

  // prank_principal
  if (rng() < 0.4) {
    return {
      ...state,
      schoolPerformance: clamp(state.schoolPerformance - 20),
      happiness: clamp(state.happiness - 10),
      logs: pushLog(state.logs, state.age, 'Bỏ loa phóng thanh nhạc chế vào phòng Hiệu trưởng bị camera tóm sống, nhận kỷ luật cảnh cáo toàn trường!', 'school', 'Kỷ luật', rng),
      lastOutcomeToast: { title: 'Bị Giám thị tóm sống!', text: 'Học lực -20%, mời phụ huynh lên uống trà!', tone: 'bad' },
    };
  }
  return {
    ...state,
    happiness: clamp(state.happiness + 16),
    fame: clamp(state.fame + 4),
    logs: pushLog(state.logs, state.age, 'Trò đùa giấu phấn và bật nhạc hài toàn trường thành huyền thoại học đường không ai bắt được!', 'school', 'Trùm nghịch ngợm', rng),
    lastOutcomeToast: { title: 'Trò đùa huyền thoại!', text: 'Cả trường cười nghiêng ngả (+16% Hạnh phúc)!', tone: 'good' },
  };
}

export function deepFamilyRomanceAction(
  state: LifeState,
  act: 'toggle_prenup' | 'adopt_child' | 'ivf_baby' | 'hookup',
  rng: RNG = Math.random,
): LifeState {
  if (state.age < 18 || state.inPrison) return state;

  if (act === 'toggle_prenup') {
    return {
      ...state,
      hasPrenup: !state.hasPrenup,
      lastOutcomeToast: {
        title: !state.hasPrenup ? 'Đã bật Hợp đồng Tiền hôn nhân' : 'Đã tắt Hợp đồng Tiền hôn nhân',
        text: !state.hasPrenup
          ? 'Tài sản riêng của bạn sẽ được bảo vệ không bị cưa đôi nếu ly hôn!'
          : 'Kết hôn không ràng buộc hợp đồng tài sản.',
        tone: 'good',
      },
    };
  }

  if (act === 'adopt_child') {
    const fee = 15_000_000;
    if (state.cash < fee || state.criminalRecord > 0) {
      return {
        ...state,
        lastOutcomeToast: {
          title: 'Hồ sơ nhận nuôi chưa đạt',
          text: 'Cần lý lịch tư pháp sạch (0 án tích) và 15 triệu chi phí thủ tục mái ấm!',
          tone: 'bad',
        },
      };
    }
    const cGender: Gender = rng() < 0.5 ? 'male' : 'female';
    const childName = generateVietnameseName(cGender, rng, extractSurname(state.fullName));
    const adopted: Person = {
      id: makeId('rel', rng),
      name: childName,
      gender: cGender,
      role: 'child',
      age: randInt(1, 6, rng),
      alive: true,
      relationship: 90,
      looks: randInt(50, 92, rng),
      smarts: randInt(55, 95, rng),
      wealth: 10,
      craziness: randInt(10, 40, rng),
      occupation: 'Con nuôi yêu quý',
      yearsKnown: 1,
    };
    return {
      ...state,
      cash: state.cash - fee,
      karma: clamp(state.karma + 20),
      happiness: clamp(state.happiness + 20),
      relationships: [...state.relationships, adopted],
      logs: pushLog(
        state.logs,
        state.age,
        `🍼 Mở rộng vòng tay nhận nuôi bé ${childName} (${adopted.age} tuổi) từ mái ấm từ thiện về làm con hợp pháp!`,
        'family',
        'Nhận con nuôi',
        rng,
      ),
      lastOutcomeToast: {
        title: `Chào đón bé ${childName}!`,
        text: 'Nghiệp lành +20, Hạnh phúc +20, gia tộc có thêm người nối dõi!',
        tone: 'good',
      },
    };
  }

  if (act === 'ivf_baby') {
    const cost = 85_000_000;
    if (state.cash < cost) {
      return {
        ...state,
        lastOutcomeToast: { title: 'Thiếu chi phí Y học IVF', text: `Cần ${formatVND(cost)} thực hiện Thụ tinh ống nghiệm.`, tone: 'bad' },
      };
    }
    const cGender: Gender = rng() < 0.5 ? 'male' : 'female';
    const babyName = generateVietnameseName(cGender, rng, extractSurname(state.fullName));
    const child: Person = {
      id: makeId('rel', rng),
      name: babyName,
      gender: cGender,
      role: 'child',
      age: 0,
      alive: true,
      relationship: 96,
      looks: clamp(state.looks + 8),
      smarts: clamp(state.smarts + 8),
      wealth: 10,
      craziness: 18,
      occupation: 'Em bé sơ sinh',
      yearsKnown: 0,
    };
    return {
      ...state,
      cash: state.cash - cost,
      happiness: clamp(state.happiness + 24),
      relationships: [...state.relationships, child],
      logs: pushLog(
        state.logs,
        state.age,
        `🧬 Ca Thụ tinh nhân tạo (IVF) thành công viên mãn (-${formatVND(cost)}), đón bé ${babyName} chào đời khỏe mạnh!`,
        'family',
        'Em bé IVF',
        rng,
      ),
      lastOutcomeToast: {
        title: 'Đón thiên thần IVF!',
        text: `Bé ${babyName} đã chào đời khỏe mạnh!`,
        tone: 'good',
      },
    };
  }

  // hookup / affair
  const spouse = state.relationships.find((r) => r.role === 'spouse' && r.alive);
  if (spouse && rng() < 0.42) {
    const loss = state.hasPrenup ? 0 : Math.max(0, Math.round(state.cash * 0.45));
    return {
      ...state,
      cash: state.cash - loss,
      happiness: clamp(state.happiness - 25),
      karma: clamp(state.karma - 20),
      pendingLawsuit:
        loss > 0
          ? { available: true, reason: 'Tranh chấp hậu ly hôn đòi hoàn tài sản', claimAmount: Math.round(loss * 0.6) }
          : state.pendingLawsuit,
      relationships: state.relationships.filter((r) => r.id !== spouse.id),
      logs: pushLog(
        state.logs,
        state.age,
        `💔 Vụng trộm bên ngoài bị ${spouse.name} bắt sống tại trận! Đệ đơn ly hôn ngay lập tức${state.hasPrenup ? ' (May nhờ Hợp đồng Tiền hôn nhân giữ nguyên 100% tài sản!)' : `, mất đứt ${formatVND(loss)} chia tài sản!`}`,
        'love',
        'Bắt quả tang!',
        rng,
      ),
      lastOutcomeToast: {
        title: 'Vỡ lở ngoại tình — Ly hôn!',
        text: state.hasPrenup
          ? 'Hợp đồng Tiền hôn nhân đã cứu 100% khối tài sản của bạn!'
          : `Mất ${formatVND(loss)} chia tài sản khi ra tòa!`,
        tone: 'bad',
      },
    };
  }

  return {
    ...state,
    happiness: clamp(state.happiness + 14),
    stress: clamp(state.stress - 12),
    karma: clamp(state.karma - (spouse ? 14 : 2)),
    logs: pushLog(
      state.logs,
      state.age,
      'Cuộc hẹn hò chớp nhoáng lãng mạn đêm cuối tuần mang lại cảm giác phiêu lưu mới mẻ.',
      'love',
      undefined,
      rng,
    ),
    lastOutcomeToast: {
      title: 'Đêm lãng mạn nồng cháy!',
      text: 'Hạnh phúc +14, Xả sạch Stress -12!',
      tone: 'good',
    },
  };
}

export function changeDietOrTherapy(
  state: LifeState,
  action: DietId | 'therapist' | 'file_lawsuit' | 'hire_hitman',
  rng: RNG = Math.random,
): LifeState {
  if (state.inPrison) return state;

  if (action in DIETS_CATALOG) {
    const d = DIETS_CATALOG[action as DietId];
    return {
      ...state,
      diet: d.id,
      lastOutcomeToast: {
        title: `${d.emoji} Áp dụng: ${d.name}`,
        text: `Chi phí ${formatVND(d.annualCost)}/năm • Tác động Sức khỏe ${d.healthDelta >= 0 ? `+${d.healthDelta}` : d.healthDelta}/năm.`,
        tone: 'good',
      },
    };
  }

  if (action === 'therapist') {
    const fee = 8_000_000;
    if (state.cash < fee) {
      return {
        ...state,
        lastOutcomeToast: { title: 'Thiếu phí Trị liệu tâm lý', text: `Cần ${formatVND(fee)}.`, tone: 'bad' },
      };
    }
    return {
      ...state,
      cash: state.cash - fee,
      happiness: clamp(state.happiness + 16),
      stress: clamp(state.stress - 28),
      illnesses: state.illnesses.filter((i) => i.id !== 'burnout'),
      logs: pushLog(
        state.logs,
        state.age,
        '🛋️ Trò chuyện chuyên sâu cùng Bác sĩ Tâm lý tháo gỡ mọi nút thắt tinh thần (Hạnh phúc +16, hết sạch suy nhược).',
        'health',
        'Chữa lành',
        rng,
      ),
      lastOutcomeToast: {
        title: 'Tinh thần nhẹ nhõm!',
        text: 'Hạnh phúc +16, Áp lực -28!',
        tone: 'good',
      },
    };
  }

  if (action === 'file_lawsuit') {
    const legalFee = 35_000_000;
    if (state.cash < legalFee) {
      return {
        ...state,
        lastOutcomeToast: { title: 'Thiếu tạm ứng án phí khởi kiện', text: `Cần ${formatVND(legalFee)} thuê luật sư đâm đơn kiện!`, tone: 'bad' },
      };
    }
    const reason =
      state.pendingLawsuit?.reason ?? 'Kiện đối tác vi phạm hợp đồng & bồi thường danh dự';
    const claim = state.pendingLawsuit?.claimAmount ?? 380_000_000;
    const win = rng() < 0.58 + (state.smarts / 100) * 0.2;

    if (win) {
      return {
        ...state,
        cash: state.cash - legalFee + claim,
        totalEarned: state.totalEarned + (claim - legalFee),
        pendingLawsuit: null,
        happiness: clamp(state.happiness + 16),
        logs: pushLog(
          state.logs,
          state.age,
          `⚖️ Thắng kiện vang dội tại Tòa dân sự ("${reason}"), buộc bị đơn bồi thường +${formatVND(claim)}!`,
          'money',
          'Thắng kiện!',
          rng,
        ),
        lastOutcomeToast: {
          title: '⚖️ Tòa tuyên bạn Thắng kiện!',
          text: `Nhận tiền bồi thường +${formatVND(claim)}!`,
          tone: 'good',
        },
      };
    }
    return {
      ...state,
      cash: state.cash - legalFee,
      pendingLawsuit: null,
      happiness: clamp(state.happiness - 8),
      logs: pushLog(
        state.logs,
        state.age,
        `Thua kiện dân sự vụ "${reason}", mất phí luật sư ${formatVND(legalFee)}.`,
        'money',
        undefined,
        rng,
      ),
      lastOutcomeToast: {
        title: 'Tòa bác đơn khởi kiện',
        text: `Thua kiện, mất án phí ${formatVND(legalFee)}.`,
        tone: 'bad',
      },
    };
  }

  // hire_hitman (Classic dark BitLife crime!)
  const hitFee = 120_000_000;
  if (state.cash < hitFee) {
    return {
      ...state,
      lastOutcomeToast: {
        title: 'Sát thủ chê ít tiền',
        text: `Cần ${formatVND(hitFee)} đặt cọc hợp đồng đen trên web ngầm!`,
        tone: 'bad',
      },
    };
  }

  if (rng() < 0.38) {
    return {
      ...state,
      cash: state.cash - hitFee,
      karma: 0,
      pendingPolice: {
        crimeName: 'Thuê sát thủ ngầm (Gặp đúng Cảnh sát hình sự hóa trang!)',
        potentialYears: 12,
        bribeAmount: 450_000_000,
      },
    };
  }

  const loot = randInt(300_000_000, 1_200_000_000, rng);
  return {
    ...state,
    cash: state.cash - hitFee + loot,
    totalEarned: state.totalEarned + (loot - hitFee),
    karma: clamp(state.karma - 40),
    mafia: state.mafia
      ? { ...state.mafia, notoriety: 100, standing: clamp(state.mafia.standing + 25) }
      : state.mafia,
    logs: pushLog(
      state.logs,
      state.age,
      `🗡️ Phi vụ thanh trừng đối thủ ngầm trong bóng tối hoàn tất không dấu vết, thu chiến lợi phẩm két mật +${formatVND(loot)}!`,
      'crime',
      'Sát thủ Bóng đêm',
      rng,
    ),
    lastOutcomeToast: {
      title: 'Hợp đồng đen hoàn tất!',
      text: `Thu chiến lợi phẩm +${formatVND(loot)} (Nghiệp quả tụt mạnh)!`,
      tone: 'good',
    },
  };
}

// ======================== 8. ANNUAL UNIVERSE TICK ========================

export function tickUniverseAnnual(prevState: LifeState, rng: RNG): LifeState {
  let next = { ...prevState };
  const age = next.age;

  if (next.inPrison) return next;

  // 1. Royalty stipend & succession to King/Queen
  if (next.royalty) {
    const roy = next.royalty;
    next.cash += roy.annualStipend;
    next.totalEarned += roy.annualStipend;
    next.fame = clamp(Math.max(next.fame, 75));

    let nextTier = roy.tierIndex;
    let nextTitle = roy.title;
    let nextStipend = roy.annualStipend;

    if (roy.tierIndex < 3 && roy.reignYears >= 10 && roy.respect >= 70) {
      nextTier = (roy.tierIndex + 1) as RoyalTierIndex;
      const tDef = ROYAL_TIERS[nextTier];
      nextTitle = next.gender === 'male' ? tDef.titleMale : tDef.titleFemale;
      nextStipend = tDef.annualStipend;
      next.highestTitle = nextTitle;
      next.logs = pushLog(
        next.logs,
        age,
        `👑 Lễ Đăng Quang trọng đại! Bạn chính thức kế vị tước hiệu "${nextTitle}" (Bổng lộc ${formatVND(nextStipend)}/năm)!`,
        'fame',
        'Đăng Quang',
        rng,
      );
    }

    next.royalty = {
      ...roy,
      tierIndex: nextTier,
      title: nextTitle,
      annualStipend: nextStipend,
      reignYears: roy.reignYears + 1,
    };
  }

  // 2. Political Office Term & Salary
  if (next.politics) {
    const pol = next.politics;
    next.cash += pol.salary;
    next.totalEarned += pol.salary;
    next.yearsWorkedTotal += 1;
    const left = pol.termYearsLeft - 1;
    if (left <= 0) {
      next.politics = null;
      next.logs = pushLog(
        next.logs,
        age,
        `Kết thúc trọn vẹn nhiệm kỳ ${pol.title} (Tín nhiệm cuối kỳ ${pol.approval}%). Bạn có thể tái tranh cử hoặc tranh cử cấp cao hơn!`,
        'career',
        'Hết nhiệm kỳ',
        rng,
      );
    } else {
      next.politics = {
        ...pol,
        termYearsLeft: left,
        approval: clamp(pol.approval + randInt(-4, 4, rng)),
      };
      next.logs = pushLog(
        next.logs,
        age,
        `Đương nhiệm ${pol.title} (Còn ${left} năm nhiệm kỳ, Tín nhiệm ${next.politics.approval}%), nhận lương +${formatVND(pol.salary)}.`,
        'career',
        undefined,
        rng,
      );
    }
  }

  // 3. Pro Athlete Season
  if (next.proAthlete) {
    const ath = next.proAthlete;
    next.cash += ath.annualSalary;
    next.totalEarned += ath.annualSalary;
    next.yearsWorkedTotal += 1;
    next.fame = clamp(next.fame + 7);

    const wonChamp = ath.skill + ath.fitness + randInt(0, 35, rng) >= 165;
    const ageDecay = age >= 33 ? randInt(3, 7, rng) : 1;

    if (age >= 41 || ath.contractYearsLeft - 1 <= 0 && age >= 38) {
      next.proAthlete = null;
      next.logs = pushLog(
        next.logs,
        age,
        `${ath.emoji} Giải nghệ huyền thoại sau sự nghiệp thi đấu lẫy lừng với ${ath.championships} Cúp Vô Địch!`,
        'career',
        'Giải nghệ',
        rng,
      );
    } else {
      next.proAthlete = {
        ...ath,
        contractYearsLeft: ath.contractYearsLeft <= 1 ? 3 : ath.contractYearsLeft - 1,
        fitness: clamp(ath.fitness - ageDecay),
        championships: ath.championships + (wonChamp ? 1 : 0),
        usedSteroidsThisYear: false,
      };
      next.logs = pushLog(
        next.logs,
        age,
        wonChamp
          ? `🏆 Mùa giải rực sáng cùng ${ath.clubName}! Giành Cúp Vô Địch & nhận lương thưởng +${formatVND(ath.annualSalary)}!`
          : `Thi đấu mùa giải chuyên nghiệp cho ${ath.clubName}, nhận lương +${formatVND(ath.annualSalary)}.`,
        'career',
        wonChamp ? '🏆 Vô Địch' : undefined,
        rng,
      );
    }
  }

  // 4. Special Career (Musician Royalties / Actor / Model / Astronaut)
  if (next.specialCareer) {
    const sc = next.specialCareer;
    const royalties = sc.releases.reduce((s, r) => s + r.annualRoyalty, 0);
    const totalPay = sc.baseSalary + royalties;
    next.cash += totalPay;
    next.totalEarned += totalPay;
    next.yearsWorkedTotal += 1;
    next.fame = clamp(next.fame + 5);
    next.logs = pushLog(
      next.logs,
      age,
      `${sc.emoji} Hoạt động với tư cách ${sc.title}, thu nhập & bản quyền năm qua đạt +${formatVND(totalPay)}.`,
      'fame',
      undefined,
      rng,
    );
  }

  // 5. Cult Tithes, Zoo Tickets, Museum Tickets & Spy Upkeep
  if (next.cult) {
    const tithes = Math.round(
      next.cult.followersCount * next.cult.tithePerFollower * (next.cult.devotion / 100),
    );
    next.cash += tithes;
    next.totalEarned += tithes;
    next.logs = pushLog(
      next.logs,
      age,
      `🕯️ ${next.cult.followersCount} tín đồ của ${next.cult.cultName} thành kính dâng tiền công đức +${formatVND(tithes)}.`,
      'money',
      undefined,
      rng,
    );
  }

  if (next.zoo) {
    const totalAttraction = next.zoo.exhibits.reduce((s, e) => s + e.rarityBoost, 15);
    const zooProfit = Math.round(totalAttraction * 18_500_000);
    next.cash += zooProfit;
    next.totalEarned += zooProfit;
    next.zoo = { ...next.zoo, lastYearProfit: zooProfit };
    next.logs = pushLog(
      next.logs,
      age,
      `🦁 Doanh thu bán vé tham quan ${next.zoo.zooName} (${next.zoo.exhibits.length} loài thú): Lãi ròng +${formatVND(zooProfit)}.`,
      'money',
      undefined,
      rng,
    );
  }

  if (next.museum) {
    const heirloomWorth = next.heirlooms.reduce((s, h) => s + h.currentValue, 0);
    const museumProfit = Math.round(120_000_000 + heirloomWorth * 0.045);
    next.cash += museumProfit;
    next.totalEarned += museumProfit;
    next.museum = { ...next.museum, lastYearProfit: museumProfit };
    next.logs = pushLog(
      next.logs,
      age,
      `🏛️ Khách mua vé thưởng lãm ${next.museum.museumName} mang về lợi nhuận +${formatVND(museumProfit)}.`,
      'money',
      undefined,
      rng,
    );
  }

  if (next.spyAgency) {
    next.cash -= next.spyAgency.annualUpkeep;
  }

  // 6. Luxury Jets & Yachts depreciation + maintenance
  if (next.luxuryCrafts.length > 0) {
    let craftMaint = 0;
    next.luxuryCrafts = next.luxuryCrafts.map((c) => {
      craftMaint += c.annualMaintenance;
      return {
        ...c,
        currentValue: Math.max(Math.round(c.purchasePrice * 0.35), Math.round(c.currentValue * 0.94)),
      };
    });
    next.cash -= craftMaint;
  }

  // 7. Bank Loan Annual Interest & Principal Amortization
  if (next.bankLoanBalance > 0) {
    const interest = Math.round(next.bankLoanBalance * 0.08);
    next.cash -= interest;
  }

  // 8. Active Diet effect
  if (next.diet && next.diet !== 'none') {
    const d = DIETS_CATALOG[next.diet];
    next.cash -= d.annualCost;
    next.health = clamp(next.health + d.healthDelta);
    next.looks = clamp(next.looks + d.looksDelta);
    next.happiness = clamp(next.happiness + d.happyDelta);
  }

  return next;
}
