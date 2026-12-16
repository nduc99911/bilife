import {
  HAUNTED_PROPERTIES_CATALOG,
  JEWELRY_CATALOG,
  PRIVATE_ISLANDS_CATALOG,
  RACING_CIRCUITS,
  STREET_HUSTLES,
} from '../data/omegaData';
import { extractSurname, formatVND, generateVietnameseName } from '../data/worldData';
import { Gender, LifeState, LogCategory, LogEntry, Person } from '../types/game';
import { OmegaExpansionSlice, WorkplacePeer } from '../types/omega';

type RNG = () => number;

let omegaSeq = 0;
function makeId(prefix: string, rng: RNG = Math.random): string {
  omegaSeq += 1;
  return `${prefix}_${omegaSeq}_${Math.floor(rng() * 1_000_000).toString(36)}`;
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

export function createDefaultOmegaSlice(): OmegaExpansionSlice {
  return {
    vampire: null,
    hauntedProperties: [],
    ownedCasino: null,
    racingGarage: null,
    jewelry: [],
    privateIslands: [],
    peers: [],
    undergroundLab: null,
    tattoosCount: 0,
    historySnapshots: [],
    queuedEvents: [],
  };
}

// ======================== 1. TIME MACHINE (CỖ MÁY THỜI GIAN) ========================

export function pushTimeMachineSnapshot(state: LifeState): string[] {
  const cleanCopy: LifeState = {
    ...state,
    historySnapshots: [],
    queuedEvents: [],
    activeEvent: null,
    pendingPolice: null,
    lastOutcomeToast: null,
  };
  const serialized = JSON.stringify(cleanCopy);
  const existing = state.historySnapshots ?? [];
  return [...existing.slice(-7), serialized]; // Keep last 8 years compactly
}

export function rewindTimeMachine(
  currentState: LifeState,
  yearsBack: number,
  rng: RNG = Math.random,
): LifeState {
  const snaps = currentState.historySnapshots ?? [];
  if (snaps.length === 0) {
    return {
      ...currentState,
      lastOutcomeToast: {
        title: 'Chưa có mốc thời gian cũ',
        text: 'Bạn cần sống thêm ít nhất 1 năm để Cỗ Máy Thời Gian lưu mốc quay ngược!',
        tone: 'bad',
      },
    };
  }

  const targetIdx = Math.max(0, snaps.length - yearsBack);
  try {
    const parsed = JSON.parse(snaps[targetIdx]) as LifeState;
    const remainingSnaps = snaps.slice(0, targetIdx);
    return {
      ...parsed,
      alive: true,
      causeOfDeath: undefined,
      historySnapshots: remainingSnaps,
      logs: pushLog(
        parsed.logs,
        parsed.age,
        `⏳ Cỗ Máy Thời Gian bẻ cong không-thời gian, đưa bạn quay ngược từ tuổi ${currentState.age} trở về năm ${parsed.age} tuổi!`,
        'fame',
        '⏳ Tua Thời Gian',
        rng,
      ),
      lastOutcomeToast: {
        title: `⏳ Đã quay về tuổi ${parsed.age}!`,
        text: 'Dòng thời gian đã được viết lại — hãy tận dụng ký ức tương lai của bạn!',
        tone: 'good',
      },
    };
  } catch {
    return currentState;
  }
}

// ======================== 2. SAVE SLOTS MANAGER (5 Ô LƯU ĐA VŨ TRỤ) ========================

export interface SaveSlotRecord {
  slotId: string;
  label: string;
  fullName: string;
  age: number;
  generation: number;
  netWorth: number;
  savedAt: number;
  stateJson: string;
}

const SAVE_SLOTS_KEY = 'bilife_save_slots_v4';

export function readSaveSlots(): SaveSlotRecord[] {
  if (typeof window === 'undefined') return [];
  try {
    const raw = window.localStorage.getItem(SAVE_SLOTS_KEY);
    return raw ? (JSON.parse(raw) as SaveSlotRecord[]) : [];
  } catch {
    return [];
  }
}

export function writeLifeToSaveSlot(
  state: LifeState,
  netWorth: number,
  slotIndex: number,
): SaveSlotRecord[] {
  const slots = readSaveSlots();
  const slotId = `slot_${slotIndex}`;
  const cleanState: LifeState = { ...state, historySnapshots: [] };
  const record: SaveSlotRecord = {
    slotId,
    label: `Ô Lưu #${slotIndex + 1}`,
    fullName: state.fullName,
    age: state.age,
    generation: state.generation,
    netWorth,
    savedAt: Date.now(),
    stateJson: JSON.stringify(cleanState),
  };

  const filtered = slots.filter((s) => s.slotId !== slotId);
  const next = [...filtered, record].sort((a, b) => a.slotId.localeCompare(b.slotId));
  if (typeof window !== 'undefined') {
    try {
      window.localStorage.setItem(SAVE_SLOTS_KEY, JSON.stringify(next));
    } catch {
      // Ignore quota
    }
  }
  return next;
}

// ======================== 3. CUSTOM FREE-TEXT EVENT CHOICE (VƯỢT BITLIFE GỐC) ========================

export function resolveCustomFreeTextChoice(
  state: LifeState,
  customActionText: string,
  rng: RNG = Math.random,
): LifeState {
  const ev = state.activeEvent;
  const trimmed = customActionText.trim();
  if (!ev || !trimmed) return state;

  const lower = trimmed.toLowerCase();
  const isAggressiveOrIllegal =
    /(?<![\p{L}])(đánh|đấm|chém|cướp|trộm|giết|lừa|bùng|chửi|đập phá|phá hoại|hối lộ|đút lót|bỏ trốn)(?![\p{L}])/u.test(
      lower,
    );
  const isKindOrNoble =
    /(?<![\p{L}])(giúp|tặng|cứu giúp|cứu người|xin lỗi|tử tế|từ thiện|chia sẻ|nhường|báo công an|trả lại|chăm sóc)(?![\p{L}])/u.test(
      lower,
    );
  const isMoneyHustle =
    /(?<![\p{L}])(bán|kinh doanh|đầu tư|đòi tiền|thương lượng|đàm phán|kiếm tiền|cược)(?![\p{L}])/u.test(
      lower,
    );

  let next: LifeState = { ...state, activeEvent: null };
  let outcomeMsg = '';
  let tone: 'good' | 'bad' | 'neutral' = 'good';

  if (isAggressiveOrIllegal) {
    if (rng() < 0.32) {
      outcomeMsg = `Bạn chọn cách hành xử liều lĩnh ("${trimmed}") nhưng gặp phản kháng dữ dội, bị thương tích và mang tiếng xấu!`;
      next.health = clamp(next.health - 10);
      next.karma = clamp(next.karma - 15);
      next.happiness = clamp(next.happiness - 6);
      tone = 'bad';
    } else {
      const gain = state.age >= 18 ? randInt(5_000_000, 35_000_000, rng) : 0;
      outcomeMsg = `Pha ra tay táo bạo ("${trimmed}") khiến đối phương bất ngờ chùn bước!${gain > 0 ? ` Bạn thu lợi +${formatVND(gain)}.` : ''}`;
      next.cash += gain;
      next.karma = clamp(next.karma - 12);
      next.happiness = clamp(next.happiness + 10);
    }
  } else if (isKindOrNoble) {
    outcomeMsg = `Cách ứng xử nhân văn ("${trimmed}") hóa giải trọn vẹn tình huống và nhận được sự nể trọng của mọi người xung quanh!`;
    next.karma = clamp(next.karma + 14);
    next.happiness = clamp(next.happiness + 12);
    next.smarts = clamp(next.smarts + 3);
  } else if (isMoneyHustle) {
    const bonus = state.age >= 16 ? randInt(3_000_000, 45_000_000, rng) : 500_000;
    outcomeMsg = `Đầu óc nhạy bén xoay chuyển tình thế ("${trimmed}") giúp bạn chốt kèo mang về +${formatVND(bonus)}!`;
    next.cash += bonus;
    next.totalEarned += bonus;
    next.smarts = clamp(next.smarts + 4);
    next.happiness = clamp(next.happiness + 10);
  } else {
    outcomeMsg = `Bạn tự quyết định theo phong cách riêng ("${trimmed}"), tạo ra bước ngoặt bất ngờ khiến mọi người vừa ngạc nhiên vừa thích thú!`;
    next.happiness = clamp(next.happiness + 8);
    next.smarts = clamp(next.smarts + 3);
    next.stress = clamp(next.stress - 6);
  }

  next.logs = pushLog(
    next.logs,
    next.age,
    `${ev.title} [Tự quyết]: ${outcomeMsg}`,
    ev.category,
    '✍️ Tự biên kịch',
    rng,
  );
  next.lastOutcomeToast = {
    title: '✍️ Hành động tự do!',
    text: outcomeMsg,
    tone,
  };
  if (next.alive && !next.pendingPolice && (next.queuedEvents?.length ?? 0) > 0) {
    const [nextEv, ...restQueue] = next.queuedEvents!;
    next.activeEvent = nextEv;
    next.queuedEvents = restQueue;
  }
  return next;
}

// ======================== 4. VAMPIRE MODE & HAUNTED REAL ESTATE ========================

export function manageVampireMode(
  state: LifeState,
  action: 'awaken' | 'hunt' | 'turn_familiar' | 'cure',
  rng: RNG = Math.random,
): LifeState {
  if (state.age < 18 || state.inPrison) return state;

  if (action === 'awaken') {
    const fee = 66_000_000;
    if (state.vampire || state.cash < fee) {
      return {
        ...state,
        lastOutcomeToast: {
          title: 'Chưa thể cử hành Nghi lễ Huyết Tộc',
          text: `Cần ${formatVND(fee)} mở hầm mộ cổ đánh thức dòng máu bất tử!`,
          tone: 'bad',
        },
      };
    }
    return {
      ...state,
      cash: state.cash - fee,
      health: 100,
      looks: clamp(state.looks + 18),
      karma: clamp(state.karma - 25),
      highestTitle: 'Huyết Tộc Bất Tử',
      vampire: {
        isVampire: true,
        bloodThirst: 25,
        familiarsCount: 1,
        vampireRank: 'Tân Huyết Quỷ Bóng Đêm',
        centuriesLived: 0,
      },
      logs: pushLog(
        state.logs,
        state.age,
        '🦇 Đêm Trăng Máu định mệnh! Bạn uống Chén Huyết Tổ hóa thành Ma Cà Rồng Bất Tử — miễn nhiễm cái chết tuổi già!',
        'health',
        '🦇 Ma Cà Rồng',
        rng,
      ),
      lastOutcomeToast: {
        title: '🦇 Thức tỉnh Huyết Tộc Bất Tử!',
        text: 'Bạn không còn chết vì tuổi già! Hãy đi săn đêm để kìm hãm Cơn khát máu!',
        tone: 'good',
      },
    };
  }

  const vamp = state.vampire;
  if (!vamp) return state;

  if (action === 'cure') {
    const elixirCost = 250_000_000;
    if (state.cash < elixirCost) {
      return {
        ...state,
        lastOutcomeToast: { title: 'Thiếu lễ kim Thánh Thủy', text: `Cần ${formatVND(elixirCost)}.`, tone: 'bad' },
      };
    }
    return {
      ...state,
      cash: state.cash - elixirCost,
      vampire: null,
      karma: clamp(state.karma + 15),
      logs: pushLog(
        state.logs,
        state.age,
        '☀️ Uống Thánh Thủy Thái Dương thanh tẩy lời nguyền Ma Cà Rồng, trở lại làm con người dưới ánh mặt trời!',
        'health',
        'Trở lại làm người',
        rng,
      ),
      lastOutcomeToast: {
        title: 'Đã giải lời nguyền Huyết Tộc!',
        text: 'Trái tim bạn đập ấm nóng trở lại như người phàm.',
        tone: 'good',
      },
    };
  }

  if (action === 'hunt') {
    if (rng() < 0.16) {
      const winFight = state.martialArtsBeltIndex >= 2 || state.health >= 70;
      if (!winFight) {
        return {
          ...state,
          health: clamp(state.health - 38),
          vampire: { ...vamp, bloodThirst: clamp(vamp.bloodThirst - 15) },
          logs: pushLog(
            state.logs,
            state.age,
            'Đang săn đêm thì bị Hội Thợ Săn Ma Cà Rồng bắn nỏ bạc trúng vai (-38% Sức khỏe)!',
            'crime',
            'Thợ săn phục kích',
            rng,
          ),
          lastOutcomeToast: {
            title: 'Trúng tên bạc Thợ Săn!',
            text: 'Sức khỏe -38%! Hãy luyện thêm Võ thuật Vovinam để hộ thân!',
            tone: 'bad',
          },
        };
      }
    }

    const darkLoot = randInt(35_000_000, 160_000_000, rng);
    return {
      ...state,
      cash: state.cash + darkLoot,
      totalEarned: state.totalEarned + darkLoot,
      health: 100,
      looks: clamp(state.looks + 3),
      karma: clamp(state.karma - 12),
      vampire: { ...vamp, bloodThirst: 0 },
      logs: pushLog(
        state.logs,
        state.age,
        `🦇 Lướt trong sương đêm giải tỏa hoàn toàn cơn khát máu, hồi phục 100% sinh lực và thu chiến lợi phẩm +${formatVND(darkLoot)}!`,
        'crime',
        undefined,
        rng,
      ),
      lastOutcomeToast: {
        title: 'Đã giải tỏa Cơn khát máu!',
        text: `Sinh lực 100%, thu +${formatVND(darkLoot)}!`,
        tone: 'good',
      },
    };
  }

  // turn_familiar
  if (state.actionsTakenThisYear.includes('vamp_turn')) {
    return {
      ...state,
      lastOutcomeToast: { title: 'Đã thu nạp năm nay', text: 'Mỗi năm chỉ truyền huyết ấn cho 1 quyến thuộc!', tone: 'neutral' },
    };
  }
  const count = vamp.familiarsCount + 1;
  const newRank =
    count >= 8
      ? 'Chúa Tể Huyết Tộc Vĩnh Hằng'
      : count >= 4
        ? 'Bá Tước Lâu Đài Đêm'
        : vamp.vampireRank;
  return {
    ...state,
    actionsTakenThisYear: [...state.actionsTakenThisYear, 'vamp_turn'],
    highestTitle: newRank,
    vampire: { ...vamp, familiarsCount: count, vampireRank: newRank },
    logs: pushLog(
      state.logs,
      state.age,
      `🦇 Ban huyết ấn thu phục quyến thuộc thứ ${count} gia nhập Quân đoàn Bóng Đêm (${newRank})!`,
      'fame',
      newRank,
      rng,
    ),
    lastOutcomeToast: {
      title: `Quyến thuộc #${count} quy thuận!`,
      text: `Cấp bậc Huyết tộc: ${newRank} (Cống nộp tự động mỗi năm)!`,
      tone: 'good',
    },
  };
}

export function manageHauntedEstate(
  state: LifeState,
  action: 'buy' | 'summon' | 'exorcise' | 'sell',
  targetId: string,
  rng: RNG = Math.random,
): LifeState {
  if (state.age < 18 || state.inPrison) return state;

  if (action === 'buy') {
    const cat = HAUNTED_PROPERTIES_CATALOG.find((c) => c.id === targetId);
    if (!cat || state.cash < cat.discountedPrice) {
      return {
        ...state,
        lastOutcomeToast: {
          title: 'Không đủ vốn mua Biệt thự Ma Ám',
          text: cat ? `Cần ${formatVND(cat.discountedPrice)}.` : 'Không tìm thấy căn này.',
          tone: 'bad',
        },
      };
    }
    return {
      ...state,
      cash: state.cash - cat.discountedPrice,
      hauntedProperties: [
        ...state.hauntedProperties,
        {
          uid: makeId('haunt', rng),
          catalogId: cat.id,
          name: cat.name,
          emoji: cat.emoji,
          ghostName: cat.ghostName,
          hauntLevel: cat.hauntLevel,
          purchasePrice: cat.discountedPrice,
          currentValue: cat.discountedPrice,
        },
      ],
      logs: pushLog(
        state.logs,
        state.age,
        `👻 Xuống tiền mua giá rẻ "${cat.name}" (${formatVND(cat.discountedPrice)}) — nơi "${cat.ghostName}" đang trú ngụ!`,
        'money',
        'Nhà Ma Ám',
        rng,
      ),
      lastOutcomeToast: {
        title: 'Đã mua Biệt thự Ma Ám!',
        text: 'Trừ tà sạch bóng ma sẽ giúp giá bán tăng vọt +85%!',
        tone: 'good',
      },
    };
  }

  const item = state.hauntedProperties.find((h) => h.uid === targetId);
  if (!item) return state;

  if (action === 'sell') {
    const profit = item.currentValue - item.purchasePrice;
    return {
      ...state,
      cash: state.cash + item.currentValue,
      totalEarned: profit > 0 ? state.totalEarned + profit : state.totalEarned,
      hauntedProperties: state.hauntedProperties.filter((h) => h.uid !== targetId),
      logs: pushLog(
        state.logs,
        state.age,
        `Sang tay "${item.name}" thu về ${formatVND(item.currentValue)} (${profit >= 0 ? `Lãi +${formatVND(profit)}` : `Lỗ ${formatVND(profit)}`})!`,
        'money',
        'Chốt lời Nhà cổ',
        rng,
      ),
      lastOutcomeToast: {
        title: 'Đã bán Biệt thự cổ!',
        text: `Thu về ${formatVND(item.currentValue)} (Lãi +${formatVND(profit)})!`,
        tone: 'good',
      },
    };
  }

  if (action === 'summon') {
    if (item.hauntLevel <= 0) return state;
    const friendly = rng() < 0.55;
    if (friendly) {
      const treasure = randInt(25_000_000, 180_000_000, rng);
      return {
        ...state,
        cash: state.cash + treasure,
        fame: clamp(state.fame + 6),
        logs: pushLog(
          state.logs,
          state.age,
          `👻 Trò chuyện tâm linh với "${item.ghostName}", hồn ma chỉ chỗ giấu hũ vàng cổ dưới nền gạch (+${formatVND(treasure)})!`,
          'money',
          'Kho báu Hồn ma',
          rng,
        ),
        lastOutcomeToast: {
          title: 'Hồn ma chỉ kho báu!',
          text: `Đào được hũ vàng cổ trị giá +${formatVND(treasure)}!`,
          tone: 'good',
        },
      };
    }
    return {
      ...state,
      health: clamp(state.health - 12),
      happiness: clamp(state.happiness - 10),
      logs: pushLog(
        state.logs,
        state.age,
        `👻 "${item.ghostName}" nổi giận hù dọa giữa đêm làm bạn ngã cầu thang thất thần (-12% Sức khỏe)!`,
        'health',
        undefined,
        rng,
      ),
      lastOutcomeToast: {
        title: 'Bị hồn ma hù xanh mặt!',
        text: 'Sức khỏe -12%, Hạnh phúc -10%!',
        tone: 'bad',
      },
    };
  }

  // exorcise
  if (item.hauntLevel <= 0) return state;
  const exorcistFee = 45_000_000;
  if (state.cash < exorcistFee) {
    return {
      ...state,
      lastOutcomeToast: { title: 'Thiếu phí lập đàn Trừ tà', text: `Cần ${formatVND(exorcistFee)}.`, tone: 'bad' },
    };
  }

  if (rng() < 0.72) {
    const cleanVal = Math.round(item.purchasePrice * 1.85);
    return {
      ...state,
      cash: state.cash - exorcistFee,
      karma: clamp(state.karma + 8),
      hauntedProperties: state.hauntedProperties.map((h) =>
        h.uid === targetId ? { ...h, hauntLevel: 0, currentValue: cleanVal } : h,
      ),
      logs: pushLog(
        state.logs,
        state.age,
        `☯️ Đại Pháp sư siêu độ thành công "${item.ghostName}"! "${item.name}" sạch bóng âm khí, giá thị trường tăng vọt lên ${formatVND(cleanVal)} (+85%)!`,
        'money',
        'Trừ tà Đại thắng',
        rng,
      ),
      lastOutcomeToast: {
        title: '☯️ Trừ tà thành công (+85% Giá trị)!',
        text: `Biệt thự tăng giá vọt lên ${formatVND(cleanVal)} — Bán chốt lời ngay!`,
        tone: 'good',
      },
    };
  }

  return {
    ...state,
    cash: state.cash - exorcistFee,
    health: clamp(state.health - 6),
    logs: pushLog(
      state.logs,
      state.age,
      `Thầy pháp rởm bị "${item.ghostName}" thổi tắt nến chạy mất dép (-${formatVND(exorcistFee)})!`,
      'health',
      undefined,
      rng,
    ),
    lastOutcomeToast: {
      title: 'Trừ tà thất bại!',
      text: 'Thầy pháp bỏ chạy mất dép, hồn ma vẫn còn nguyên!',
      tone: 'bad',
    },
  };
}

// ======================== 5. CASINO OWNER & PRO RACING EXPANSIONS ========================

export function manageOwnedCasino(
  state: LifeState,
  action: 'open' | 'upgrade' | 'vip' | 'edge_fair' | 'edge_high' | 'edge_rigged',
  rng: RNG = Math.random,
): LifeState {
  if (state.age < 18 || state.inPrison) return state;

  if (action === 'open') {
    const cost = 12_000_000_000;
    if (state.ownedCasino || state.cash < cost) {
      return {
        ...state,
        lastOutcomeToast: {
          title: 'Chưa đủ vốn mở Sòng Bạc Hoàng Gia',
          text: `Cần ${formatVND(cost)} xin giấy phép & xây Tổ hợp Casino!`,
          tone: 'bad',
        },
      };
    }
    return {
      ...state,
      cash: state.cash - cost,
      fame: clamp(state.fame + 14),
      ownedCasino: {
        casinoName: `Grand ${extractSurname(state.fullName)} Palace Casino`,
        tablesLevel: 1,
        houseEdge: 'high',
        securityLevel: 2,
        vipLoungeOpen: false,
        lastYearProfit: 0,
      },
      logs: pushLog(
        state.logs,
        state.age,
        `🎰 Khai trương Tổ hợp Sòng Bạc "${extractSurname(state.fullName)} Palace Casino" trị giá ${formatVND(cost)} — từ nay bạn là Nhà Cái thu phế!`,
        'money',
        'Ông Chủ Sòng Bạc',
        rng,
      ),
      lastOutcomeToast: {
        title: '🎰 Lên ngôi Ông Chủ Casino!',
        text: 'Từ kẻ đánh bài thành Nhà Cái hốt bạc tỷ mỗi năm!',
        tone: 'good',
      },
    };
  }

  const cas = state.ownedCasino;
  if (!cas) return state;

  if (action === 'edge_fair' || action === 'edge_high' || action === 'edge_rigged') {
    const edge =
      action === 'edge_fair' ? 'fair' : action === 'edge_high' ? 'high' : 'rigged';
    return {
      ...state,
      ownedCasino: { ...cas, houseEdge: edge },
      lastOutcomeToast: {
        title: 'Đã chỉnh thuật toán Máy Slot & Bàn Bài',
        text:
          edge === 'rigged'
            ? 'Chế độ Bịp: Hốt siêu lợi nhuận nhưng coi chừng Thanh tra ập vào!'
            : 'Đã cập nhật tỉ lệ thắng của Nhà Cái.',
        tone: 'good',
      },
    };
  }

  if (action === 'vip') {
    const cost = 4_500_000_000;
    if (cas.vipLoungeOpen || state.cash < cost) {
      return {
        ...state,
        lastOutcomeToast: { title: 'Không thể mở Sảnh Cá Voi VIP', text: `Cần ${formatVND(cost)}.`, tone: 'bad' },
      };
    }
    return {
      ...state,
      cash: state.cash - cost,
      ownedCasino: { ...cas, vipLoungeOpen: true },
      lastOutcomeToast: {
        title: 'Đã mở Sảnh VIP Cá Voi Tỷ Phú!',
        text: 'Doanh thu Sòng bạc hàng năm tăng gấp rưỡi!',
        tone: 'good',
      },
    };
  }

  // upgrade tables & security
  const upCost = 2_500_000_000;
  if (cas.tablesLevel >= 5 || state.cash < upCost) {
    return {
      ...state,
      lastOutcomeToast: { title: 'Không thể nâng cấp thêm', text: cas.tablesLevel >= 5 ? 'Đã đạt Cấp 5 Tối đa!' : `Cần ${formatVND(upCost)}.`, tone: 'bad' },
    };
  }
  return {
    ...state,
    cash: state.cash - upCost,
    ownedCasino: {
      ...cas,
      tablesLevel: cas.tablesLevel + 1,
      securityLevel: Math.min(5, cas.securityLevel + 1),
    },
    lastOutcomeToast: {
      title: `Sòng bạc lên Cấp ${cas.tablesLevel + 1}/5!`,
      text: 'Tăng gấp bội số bàn Baccarat, Blackjack & Camera chống gian lận!',
      tone: 'good',
    },
  };
}

export function manageProRacing(
  state: LifeState,
  action: 'buy_car' | 'tune' | string, // circuitId
  rng: RNG = Math.random,
): LifeState {
  if (state.age < 18 || state.inPrison) return state;

  if (action === 'buy_car') {
    const cost = 950_000_000;
    if (state.racingGarage || state.cash < cost) {
      return {
        ...state,
        lastOutcomeToast: { title: 'Thiếu vốn lập Đội đua', text: `Cần ${formatVND(cost)} mua Xe đua Chuyên nghiệp!`, tone: 'bad' },
      };
    }
    return {
      ...state,
      cash: state.cash - cost,
      racingGarage: {
        carName: ' Nissan GT-R Nismo Độ Đường Đua',
        tuningLevel: 1,
        trophiesWon: 0,
        careerEarnings: 0,
        racedThisYear: false,
      },
      logs: pushLog(state.logs, state.age, '🏎️ Thành lập Garage Đua Xe Chuyên Nghiệp, sẵn sàng độ Turbo chinh phục đường đua F1!', 'career', 'Tay Đua Pro', rng),
      lastOutcomeToast: { title: '🏎️ Đã sắm Chiến mã Đường đua!', text: 'Hãy Độ máy Turbo để mở khóa giải Châu Á GT & F1 Grand Prix!', tone: 'good' },
    };
  }

  const gar = state.racingGarage;
  if (!gar) return state;

  if (action === 'tune') {
    const tuneCost = gar.tuningLevel * 350_000_000;
    if (gar.tuningLevel >= 5 || state.cash < tuneCost) {
      return {
        ...state,
        lastOutcomeToast: { title: 'Không thể độ thêm', text: gar.tuningLevel >= 5 ? 'Động cơ đã Full Cấp 5!' : `Cần ${formatVND(tuneCost)}.`, tone: 'bad' },
      };
    }
    return {
      ...state,
      cash: state.cash - tuneCost,
      racingGarage: { ...gar, tuningLevel: gar.tuningLevel + 1 },
      lastOutcomeToast: {
        title: `🔧 Độ Turbo & Khí động học Cấp ${gar.tuningLevel + 1}/5!`,
        text: 'Tốc độ đề-pa và ôm cua tăng vọt!',
        tone: 'good',
      },
    };
  }

  const circuit = RACING_CIRCUITS.find((c) => c.id === action);
  if (!circuit) return state;
  if (gar.tuningLevel < circuit.minTuning) {
    return {
      ...state,
      lastOutcomeToast: {
        title: 'Xe chưa đủ chuẩn Kỹ thuật FIA',
        text: `${circuit.name} yêu cầu Xe Độ tối thiểu Cấp ${circuit.minTuning}/5!`,
        tone: 'bad',
      },
    };
  }
  if (state.cash < circuit.entryFee) {
    return {
      ...state,
      lastOutcomeToast: { title: 'Thiếu lệ phí trường đua', text: `Cần ${formatVND(circuit.entryFee)}.`, tone: 'bad' },
    };
  }

  const winProb = 0.35 + gar.tuningLevel * 0.1 + (state.health / 100) * 0.12;
  if (rng() < winProb) {
    const net = circuit.prizePool - circuit.entryFee;
    return {
      ...state,
      cash: state.cash + net,
      totalEarned: state.totalEarned + net,
      fame: clamp(state.fame + 14),
      happiness: clamp(state.happiness + 18),
      racingGarage: {
        ...gar,
        trophiesWon: gar.trophiesWon + 1,
        careerEarnings: gar.careerEarnings + circuit.prizePool,
        racedThisYear: true,
      },
      logs: pushLog(
        state.logs,
        state.age,
        `🏆 Cán đích ĐẦU TIÊN tại "${circuit.name}", khui sâm-panh trên bục Podium và ẵm thưởng ròng +${formatVND(net)}!`,
        'fame',
        '🏆 Vô Địch Đua Xe',
        rng,
      ),
      lastOutcomeToast: {
        title: `🏆 Vô Địch ${circuit.name}!`,
        text: `Tiền thưởng ròng +${formatVND(net)}!`,
        tone: 'good',
      },
    };
  }

  return {
    ...state,
    cash: state.cash - circuit.entryFee,
    health: clamp(state.health - 6),
    logs: pushLog(
      state.logs,
      state.age,
      `Trượt lốp ở khúc cua cuối tại "${circuit.name}", lỡ hẹn bục Podium (-${formatVND(circuit.entryFee)}).`,
      'career',
      undefined,
      rng,
    ),
    lastOutcomeToast: {
      title: 'Trượt bục Podium sít sao!',
      text: 'Hãy nâng cấp thêm Cấp Độ Turbo để thống trị đường đua!',
      tone: 'bad',
    },
  };
}

// ======================== 6. JEWELRY, FAKE RINGS & PRIVATE ISLANDS ========================

export function buyOrUseJewelry(
  state: LifeState,
  action: 'buy' | 'propose_ring' | 'sell',
  targetId: string,
  rng: RNG = Math.random,
): LifeState {
  if (state.age < 18 || state.inPrison) return state;

  if (action === 'buy') {
    const cat = JEWELRY_CATALOG.find((j) => j.id === targetId);
    if (!cat || state.cash < cat.price) {
      return {
        ...state,
        lastOutcomeToast: { title: 'Chưa đủ tiền sắm Trang sức', text: cat ? `Cần ${formatVND(cat.price)}.` : '', tone: 'bad' },
      };
    }
    return {
      ...state,
      cash: state.cash - cat.price,
      looks: clamp(state.looks + (cat.isFake ? 1 : 5)),
      jewelry: [
        ...state.jewelry,
        {
          uid: makeId('jwl', rng),
          catalogId: cat.id,
          name: cat.name,
          emoji: cat.emoji,
          isFake: cat.isFake,
          purchasePrice: cat.price,
          trueValue: cat.isFake ? 100_000 : cat.price,
          carats: cat.carats,
        },
      ],
      logs: pushLog(state.logs, state.age, `Sắm "${cat.emoji} ${cat.name}" tại tiệm kim hoàn (-${formatVND(cat.price)}).`, 'money', undefined, rng),
      lastOutcomeToast: { title: `Đã mua ${cat.name}!`, text: 'Có thể dùng để Cầu hôn người yêu hoặc cất két!', tone: 'good' },
    };
  }

  const jwl = state.jewelry.find((j) => j.uid === targetId);
  if (!jwl) return state;

  if (action === 'sell') {
    return {
      ...state,
      cash: state.cash + jwl.trueValue,
      jewelry: state.jewelry.filter((j) => j.uid !== targetId),
      lastOutcomeToast: {
        title: jwl.isFake ? 'Thợ kim hoàn bóc mẽ hàng thủy tinh!' : 'Đã bán Kim cương',
        text: `Thu về ${formatVND(jwl.trueValue)}.`,
        tone: jwl.isFake ? 'bad' : 'good',
      },
    };
  }

  // propose_ring
  const partner = state.relationships.find((r) => r.role === 'partner' && r.alive);
  if (!partner) {
    return {
      ...state,
      lastOutcomeToast: { title: 'Chưa có Người yêu!', text: 'Hãy hẹn hò có Người yêu trước khi quỳ gối trao nhẫn cầu hôn!', tone: 'bad' },
    };
  }

  if (jwl.isFake && partner.smarts >= 58) {
    return {
      ...state,
      happiness: clamp(state.happiness - 22),
      health: clamp(state.health - 4),
      jewelry: state.jewelry.filter((j) => j.uid !== targetId),
      relationships: state.relationships.filter((r) => r.id !== partner.id),
      logs: pushLog(
        state.logs,
        state.age,
        `💔 Muối mặt để đời! Bạn rút "${jwl.name}" ra cầu hôn bị ${partner.name} soi ra hàng giả rẻ tiền, tát cho nổ đom đóm mắt rồi chia tay ngay tại nhà hàng!`,
        'love',
        'Nhẫn giả bể mánh!',
        rng,
      ),
      lastOutcomeToast: {
        title: 'Bị phát hiện Nhẫn Giả — Ăn tát chia tay!',
        text: `${partner.name} ném thẳng chiếc nhẫn thủy tinh vào mặt bạn rồi bỏ đi!`,
        tone: 'bad',
      },
    };
  }

  return {
    ...state,
    happiness: clamp(state.happiness + 30),
    jewelry: state.jewelry.filter((j) => j.uid !== targetId),
    relationships: state.relationships.map((r) =>
      r.id === partner.id ? { ...r, role: 'spouse', relationship: 100 } : r,
    ),
    logs: pushLog(
      state.logs,
      state.age,
      `💍 Quỳ gối trao "${jwl.name}" cầu hôn lãng mạn khiến ${partner.name} bật khóc hạnh phúc gật đầu kết hôn ngay lập tức!`,
      'love',
      'Cầu hôn Kim cương',
      rng,
    ),
    lastOutcomeToast: {
      title: '💍 Cầu hôn thành công mỹ mãn!',
      text: `${partner.name} đã chính thức trở thành bạn đời trăm năm của bạn!`,
      tone: 'good',
    },
  };
}

export function managePrivateIslands(
  state: LifeState,
  action: 'buy' | 'build_resort' | 'vacation' | 'sell',
  targetId: string,
  rng: RNG = Math.random,
): LifeState {
  if (state.age < 18 || state.inPrison) return state;

  if (action === 'buy') {
    const cat = PRIVATE_ISLANDS_CATALOG.find((i) => i.id === targetId);
    if (!cat || state.cash < cat.price) {
      return {
        ...state,
        lastOutcomeToast: { title: 'Chưa đủ ngân khố mua Đảo', text: cat ? `Cần ${formatVND(cat.price)}.` : '', tone: 'bad' },
      };
    }
    return {
      ...state,
      cash: state.cash - cat.price,
      fame: clamp(state.fame + 20),
      happiness: clamp(state.happiness + 28),
      privateIslands: [
        ...state.privateIslands,
        {
          uid: makeId('isle', rng),
          catalogId: cat.id,
          name: cat.name,
          emoji: cat.emoji,
          purchasePrice: cat.price,
          currentValue: cat.price,
          hasResortBuilt: false,
          annualResortIncome: cat.annualResortIncome,
        },
      ],
      logs: pushLog(state.logs, state.age, `🏝️ Đỉnh cao giới siêu giàu: Mua đứt chủ quyền "${cat.name}" với giá ${formatVND(cat.price)}!`, 'money', 'Chúa Đảo', rng),
      lastOutcomeToast: { title: `🏝️ Lên ngôi Chúa Đảo ${cat.name}!`, text: 'Có thể xây Khu Resort 6 Sao trên đảo để in tiền tỷ mỗi năm!', tone: 'good' },
    };
  }

  const isle = state.privateIslands.find((i) => i.uid === targetId);
  if (!isle) return state;
  const cat = PRIVATE_ISLANDS_CATALOG.find((c) => c.id === isle.catalogId);

  if (action === 'build_resort') {
    const buildCost = cat?.resortBuildCost ?? 15_000_000_000;
    if (isle.hasResortBuilt || state.cash < buildCost) {
      return {
        ...state,
        lastOutcomeToast: { title: 'Chưa thể xây Resort', text: `Cần ${formatVND(buildCost)}.`, tone: 'bad' },
      };
    }
    return {
      ...state,
      cash: state.cash - buildCost,
      privateIslands: state.privateIslands.map((i) =>
        i.uid === targetId
          ? { ...i, hasResortBuilt: true, currentValue: i.currentValue + buildCost }
          : i,
      ),
      logs: pushLog(state.logs, state.age, `🏝️ Khánh thành Tổ hợp Resort 6 Sao trên "${isle.name}", thu dòng tiền nghỉ dưỡng +${formatVND(isle.annualResortIncome)}/năm!`, 'money', 'Resort 6 Sao', rng),
      lastOutcomeToast: { title: 'Resort 6 Sao đi vào vận hành!', text: `Thu lợi nhuận +${formatVND(isle.annualResortIncome)}/năm!`, tone: 'good' },
    };
  }

  if (action === 'vacation') {
    return {
      ...state,
      happiness: 100,
      stress: 0,
      health: clamp(state.health + 8),
      logs: pushLog(state.logs, state.age, `Bay ra hòn đảo riêng "${isle.name}" tắm nắng biển xanh cát trắng, Hạnh phúc đạt 100%!`, 'age', undefined, rng),
      lastOutcomeToast: { title: 'Kỳ nghỉ Chúa Đảo!', text: 'Hạnh phúc 100%, Áp lực về 0%!', tone: 'good' },
    };
  }

  // sell
  const proceeds = Math.round(isle.currentValue * 1.06);
  return {
    ...state,
    cash: state.cash + proceeds,
    privateIslands: state.privateIslands.filter((i) => i.uid !== targetId),
    logs: pushLog(state.logs, state.age, `Chuyển nhượng "${isle.name}" cho tỷ phú ngoại quốc thu về ${formatVND(proceeds)}!`, 'money', undefined, rng),
    lastOutcomeToast: { title: 'Đã bán Đảo Tư Nhân', text: `Thu về ${formatVND(proceeds)}!`, tone: 'good' },
  };
}

// ======================== 7. COWORKERS, BOSS, CLASSMATES, STREET HUSTLER, LAB & SALON ========================

export function generatePeersIfNeeded(state: LifeState, rng: RNG = Math.random): WorkplacePeer[] {
  const isSchool = state.age >= 6 && (state.age < 18 || state.education === 'university_enrolled');
  const hasWorkplace = Boolean(state.job || state.military || state.politics);
  if (!isSchool && !hasWorkplace) return [];
  if (state.peers && state.peers.length >= 3) return state.peers;

  const bossRole: WorkplacePeer = {
    id: makeId('peer', rng),
    name: generateVietnameseName(rng() < 0.5 ? 'male' : 'female', rng),
    role: isSchool ? 'boss' : 'boss',
    title: isSchool ? 'Giáo viên Chủ nhiệm / Giảng viên' : 'Sếp Trực Tiếp (Quản lý)',
    relationship: randInt(45, 75, rng),
    strictness: randInt(35, 85, rng),
  };

  const others: WorkplacePeer[] = Array.from({ length: 3 }, () => {
    const g: Gender = rng() < 0.5 ? 'male' : 'female';
    return {
      id: makeId('peer', rng),
      name: generateVietnameseName(g, rng),
      role: isSchool ? 'classmate' : 'coworker',
      title: isSchool ? 'Bạn học cùng lớp' : 'Đồng nghiệp cùng phòng',
      relationship: randInt(40, 80, rng),
      strictness: randInt(20, 70, rng),
    };
  });

  return [bossRole, ...others];
}

export function interactWithWorkplacePeer(
  state: LifeState,
  peerId: string,
  action: 'flatter' | 'befriend' | 'sabotage_hr',
  rng: RNG = Math.random,
): LifeState {
  const peers = generatePeersIfNeeded(state, rng);
  const peer = peers.find((p) => p.id === peerId);
  if (!peer) return { ...state, peers };

  if (action === 'flatter') {
    const liked = rng() < 0.75;
    const perfAdd = liked ? 12 : -5;
    return {
      ...state,
      peers: peers.map((p) =>
        p.id === peerId ? { ...p, relationship: clamp(p.relationship + (liked ? 15 : -8)) } : p,
      ),
      job: state.job
        ? { ...state.job, performance: clamp(state.job.performance + perfAdd) }
        : state.job,
      schoolPerformance: clamp(state.schoolPerformance + (liked ? 7 : 0)),
      logs: pushLog(
        state.logs,
        state.age,
        liked
          ? `Mua cà phê đặc sản biếu và khéo léo khen ngợi ${peer.name} (${peer.title}), ghi điểm cực mạnh!`
          : `Nịnh ${peer.name} hơi lộ liễu làm đối phương nhíu mày khó chịu.`,
        'career',
        undefined,
        rng,
      ),
      lastOutcomeToast: {
        title: liked ? 'Lấy lòng thành công!' : 'Nịnh hố hàng!',
        text: liked ? 'Hiệu suất công việc / học tập tăng mạnh!' : 'Đối phương không mấy ấn tượng.',
        tone: liked ? 'good' : 'bad',
      },
    };
  }

  if (action === 'befriend') {
    const newFriend: Person = {
      id: makeId('rel', rng),
      name: peer.name,
      gender: rng() < 0.5 ? 'male' : 'female',
      role: 'best_friend',
      age: Math.max(6, state.age + randInt(-3, 5, rng)),
      alive: true,
      relationship: 88,
      looks: randInt(50, 92, rng),
      smarts: randInt(55, 94, rng),
      wealth: randInt(40, 88, rng),
      craziness: randInt(15, 55, rng),
      occupation: peer.title,
      yearsKnown: 1,
    };
    return {
      ...state,
      peers: peers.filter((p) => p.id !== peerId),
      relationships: [newFriend, ...state.relationships],
      happiness: clamp(state.happiness + 10),
      logs: pushLog(state.logs, state.age, `Kết thân tri kỷ với ${peer.name} (${peer.title}), chính thức trở thành Bạn Thân!`, 'family', 'Bạn Thân', rng),
      lastOutcomeToast: { title: 'Có thêm Bạn Thân Tri Kỷ!', text: `${peer.name} đã vào danh sách Gia đình & Bạn thân!`, tone: 'good' },
    };
  }

  // sabotage_hr
  const backfired = rng() < 0.3;
  if (backfired) {
    return {
      ...state,
      happiness: clamp(state.happiness - 10),
      job: state.job ? { ...state.job, performance: clamp(state.job.performance - 15) } : null,
      lastOutcomeToast: { title: 'Phòng Nhân sự bác đơn!', text: 'Bạn bị đánh giá hay soi mói nội bộ (-15% KPI)!', tone: 'bad' },
    };
  }
  return {
    ...state,
    peers: peers.filter((p) => p.id !== peerId),
    happiness: clamp(state.happiness + 8),
    karma: clamp(state.karma - 8),
    logs: pushLog(state.logs, state.age, `Gửi bằng chứng vi phạm của ${peer.name} lên Ban Giám đốc / Phòng Nhân sự khiến đối thủ bị điều chuyển ngay lập tức!`, 'career', undefined, rng),
    lastOutcomeToast: { title: 'Loại bỏ đối thủ ngáng đường!', text: `${peer.name} đã bị điều chuyển khỏi phòng ban!`, tone: 'good' },
  };
}

export function setPersonBondStatus(
  state: LifeState,
  personId: string,
  newRole: 'best_friend' | 'enemy',
): LifeState {
  return {
    ...state,
    relationships: state.relationships.map((r) =>
      r.id === personId
        ? {
            ...r,
            role: newRole,
            relationship: newRole === 'enemy' ? 5 : Math.max(90, r.relationship),
          }
        : r,
    ),
    lastOutcomeToast: {
      title: newRole === 'best_friend' ? '🌟 Đã kết nghĩa Bạn Thân!' : '⚔️ Đã tuyên bố Kẻ Thù!',
      text:
        newRole === 'best_friend'
          ? 'Tình bạn tri kỷ gắn bó keo sơn!'
          : 'Hai người chính thức trở thành kẻ thù không đội trời chung!',
      tone: newRole === 'best_friend' ? 'good' : 'bad',
    },
  };
}

export function performStreetOrLabOrSalon(
  state: LifeState,
  action: 'tattoo_spa' | 'open_lab' | 'run_lab_batch' | string, // street hustle id
  rng: RNG = Math.random,
): LifeState {
  if (state.inPrison) return state;

  if (action === 'tattoo_spa') {
    const cost = 4_500_000;
    if (state.age < 16 || state.cash < cost) {
      return {
        ...state,
        lastOutcomeToast: { title: 'Chưa thể đi Spa & Xăm nghệ thuật', text: `Cần đủ 16 tuổi và ${formatVND(cost)}.`, tone: 'bad' },
      };
    }
    return {
      ...state,
      cash: state.cash - cost,
      looks: clamp(state.looks + 7),
      happiness: clamp(state.happiness + 9),
      stress: clamp(state.stress - 12),
      tattoosCount: (state.tattoosCount ?? 0) + 1,
      logs: pushLog(state.logs, state.age, '💇 Đi Salon tạo kiểu tóc mới, tắm Spa thảo dược và xăm một hình nghệ thuật cực chất (+7 Nhan sắc)!', 'health', undefined, rng),
      lastOutcomeToast: { title: 'Diện mạo bảnh bao!', text: 'Nhan sắc +7, Hạnh phúc +9, Xả Stress!', tone: 'good' },
    };
  }

  if (action === 'open_lab') {
    const cost = 350_000_000;
    if (state.age < 18 || state.undergroundLab || state.cash < cost) {
      return {
        ...state,
        lastOutcomeToast: { title: 'Chưa thể mở Xưởng Pha Chế Ngầm', text: `Cần ${formatVND(cost)}.`, tone: 'bad' },
      };
    }
    return {
      ...state,
      cash: state.cash - cost,
      karma: clamp(state.karma - 20),
      undergroundLab: {
        labName: 'Xưởng Hóa Chất Ngầm Vùng Ven',
        purityLevel: 2,
        territoryCount: 1,
        heatLevel: 20,
      },
      logs: pushLog(state.logs, state.age, '🧪 Lén dựng Xưởng Điều Chế & Phân Phối Hàng Cấm Ngầm (Dealer Pack) — lợi nhuận cực khủng nhưng nguy hiểm tột độ!', 'crime', 'Trùm Xưởng Ngầm', rng),
      lastOutcomeToast: { title: '🧪 Đã dựng Xưởng Ngầm!', text: 'Cẩn thận chỉ số Truy nã (Heat) của Cảnh sát Đặc nhiệm!', tone: 'good' },
    };
  }

  if (action === 'run_lab_batch') {
    const lab = state.undergroundLab;
    if (!lab) return state;
    if (rng() < lab.heatLevel / 150) {
      return {
        ...state,
        undergroundLab: null,
        pendingPolice: {
          crimeName: 'Điều hành xưởng sản xuất & phân phối hàng cấm trái phép',
          potentialYears: 8,
          bribeAmount: 280_000_000,
        },
      };
    }
    const profit = randInt(280_000_000, 950_000_000, rng) * lab.territoryCount;
    return {
      ...state,
      cash: state.cash + profit,
      totalEarned: state.totalEarned + profit,
      karma: clamp(state.karma - 18),
      undergroundLab: {
        ...lab,
        territoryCount: Math.min(5, lab.territoryCount + 1),
        heatLevel: clamp(lab.heatLevel + 18),
      },
      logs: pushLog(state.logs, state.age, `🧪 Xuất xưởng lô hàng ngầm trót lọt qua mạng lưới phân phối, thu tiền mặt +${formatVND(profit)}!`, 'crime', undefined, rng),
      lastOutcomeToast: { title: `Thu tiền mặt +${formatVND(profit)}!`, text: `Độ nóng Cảnh sát theo dõi tăng lên ${clamp(lab.heatLevel + 18)}%!`, tone: 'good' },
    };
  }

  // Street Hustler
  const hustle = STREET_HUSTLES.find((h) => h.id === action);
  if (!hustle || state.age < 14) return state;

  if (hustle.policeRisk > 0 && rng() < hustle.policeRisk) {
    return {
      ...state,
      pendingPolice: {
        crimeName: 'Bày trò cờ bạc bịp lừa đảo khách bộ hành vỉa hè',
        potentialYears: 1,
        bribeAmount: 10_000_000,
      },
    };
  }

  const earn = randInt(hustle.payRange[0], hustle.payRange[1], rng);
  return {
    ...state,
    cash: state.cash + earn,
    totalEarned: state.totalEarned + earn,
    skills:
      hustle.id === 'acoustic_busking'
        ? { ...state.skills, music: clamp(state.skills.music + 5) }
        : state.skills,
    logs: pushLog(state.logs, state.age, `${hustle.emoji} ${hustle.name} kiếm được +${formatVND(earn)} tiền bo từ người qua đường.`, 'money', undefined, rng),
    lastOutcomeToast: { title: hustle.name, text: `Kiếm ngon +${formatVND(earn)}!`, tone: 'good' },
  };
}

// ======================== 8. ANNUAL OMEGA TICK ========================

export function tickOmegaAnnual(prevState: LifeState, rng: RNG): LifeState {
  let next = { ...prevState };
  const age = next.age;

  next.peers = generatePeersIfNeeded(next, rng);

  if (next.inPrison) return next;

  // 1. Vampire immortality & blood thirst + familiar tribute
  if (next.vampire?.isVampire) {
    const vamp = next.vampire;
    const newThirst = clamp(vamp.bloodThirst + 18);
    const tribute = vamp.familiarsCount * 35_000_000;
    next.cash += tribute;
    next.totalEarned += tribute;

    if (newThirst >= 85) {
      next.health = clamp(next.health - 15);
      next.logs = pushLog(
        next.logs,
        age,
        '🦇 Cơn khát máu cào xé dữ dội (85%+)! Hãy đi săn đêm ngay kẻo khô cạn sinh lực!',
        'health',
        'Khát máu!',
        rng,
      );
    } else {
      // Vampires regenerate youthful vitality!
      next.health = clamp(Math.max(next.health, 88));
    }

    next.vampire = {
      ...vamp,
      bloodThirst: newThirst,
      centuriesLived: Math.floor(age / 100),
    };
  }

  // 2. Owned Casino Annual Profit
  if (next.ownedCasino) {
    const cas = next.ownedCasino;
    if (cas.houseEdge === 'rigged' && rng() < 0.2) {
      const fine = 3_500_000_000;
      next.cash -= fine;
      next.ownedCasino = { ...cas, houseEdge: 'fair', lastYearProfit: -fine };
      next.logs = pushLog(
        next.logs,
        age,
        `🚨 Đoàn liên ngành phát hiện máy đánh bạc chỉnh chip bịp tại ${cas.casinoName}! Bị phạt nóng ${formatVND(fine)}!`,
        'crime',
        'Phạt Casino',
        rng,
      );
    } else {
      const edgeMult = cas.houseEdge === 'rigged' ? 1.75 : cas.houseEdge === 'high' ? 1.25 : 0.95;
      const vipMult = cas.vipLoungeOpen ? 1.55 : 1.0;
      const profit = Math.round(cas.tablesLevel * 1_850_000_000 * edgeMult * vipMult * (0.85 + rng() * 0.4));
      next.cash += profit;
      next.totalEarned += profit;
      next.ownedCasino = { ...cas, lastYearProfit: profit };
      next.logs = pushLog(
        next.logs,
        age,
        `🎰 Báo cáo Sòng bạc ${cas.casinoName}: Khách đổ về nườm nượp, Nhà Cái thu lãi ròng +${formatVND(profit)}!`,
        'money',
        undefined,
        rng,
      );
    }
  }

  // 3. Private Islands Resort Income & Appreciation
  if (next.privateIslands.length > 0) {
    let resortTotal = 0;
    next.privateIslands = next.privateIslands.map((isle) => {
      if (isle.hasResortBuilt) resortTotal += isle.annualResortIncome;
      return {
        ...isle,
        currentValue: Math.round(isle.currentValue * 1.05),
      };
    });
    if (resortTotal > 0) {
      next.cash += resortTotal;
      next.totalEarned += resortTotal;
      next.logs = pushLog(
        next.logs,
        age,
        `🏝️ Doanh thu nghỉ dưỡng thượng lưu từ quần đảo Resort tư nhân: +${formatVND(resortTotal)}.`,
        'money',
        undefined,
        rng,
      );
    }
  }

  // 4. Reset racing annual flag
  if (next.racingGarage) {
    next.racingGarage = { ...next.racingGarage, racedThisYear: false };
  }

  return next;
}
