import { extractSurname, formatVND, generateVietnameseName } from '../data/worldData';
import { LifeEvent, LifeState, LogCategory, LogEntry, Person } from '../types/game';
import {
  AuctionCatalogItem,
  DynastyTreeNode,
  MacroCycleId,
  MacroEconomyCycle,
  OwnedAuctionCollectible,
  PendingStoryArc,
  V62LifeSlice,
} from '../types/v62';

function computeQuickNetWorth(state: LifeState): number {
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
      (state.bankLoanBalance ?? 0),
  );
}

type RNG = () => number;

function clamp(v: number, min = 0, max = 100): number {
  return Math.max(min, Math.min(max, Math.round(v)));
}

function randInt(min: number, max: number, rng: RNG): number {
  return Math.floor(rng() * (max - min + 1)) + min;
}

let v62Counter = 0;
function makeId(prefix: string, rng: RNG): string {
  v62Counter += 1;
  return `${prefix}_${v62Counter}_${Math.floor(rng() * 1_000_000).toString(36)}`;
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
    { id: makeId('log', rng), age, text, category, badge },
  ];
}

// ======================== 1. GLOBAL MACRO-ECONOMY CYCLES ========================

export const MACRO_CYCLES: Record<MacroCycleId, Omit<MacroEconomyCycle, 'yearsLeft'>> = {
  steady_growth: {
    id: 'steady_growth',
    name: 'Kinh Tế Tăng Trưởng Ổn Định',
    emoji: '🌤️',
    shortTag: 'Kinh tế Ổn định',
    description: 'Thị trường vận hành hài hòa, lãi suất ôn hòa, thích hợp tích lũy đều.',
    realEstateBonusPct: 2,
    stockBonusPct: 3,
    goldBonusPct: 1,
    cryptoBonusPct: 2,
    businessRevMult: 1.0,
    tone: 'neutral',
  },
  boom_ai: {
    id: 'boom_ai',
    name: 'Siêu Chu Kỳ Công Nghệ & AI Toàn Cầu',
    emoji: '🚀',
    shortTag: 'Sóng AI Bùng nổ',
    description: 'Cổ phiếu công nghệ & Crypto tăng dựng đứng, Tập đoàn ăn nên làm ra!',
    realEstateBonusPct: 6,
    stockBonusPct: 20,
    goldBonusPct: 0,
    cryptoBonusPct: 30,
    businessRevMult: 1.26,
    tone: 'boom',
  },
  real_estate_fever: {
    id: 'real_estate_fever',
    name: 'Sốt Đất Quy Hoạch Cao Tốc & Metro',
    emoji: '🏗️',
    shortTag: 'Sốt Đất Toàn Quốc',
    description: 'Bất động sản tăng giá phi mã từng quý! Ai ôm nhiều Sổ đỏ giàu không kịp đếm!',
    realEstateBonusPct: 24,
    stockBonusPct: 8,
    goldBonusPct: 5,
    cryptoBonusPct: 6,
    businessRevMult: 1.12,
    tone: 'boom',
  },
  financial_crash: {
    id: 'financial_crash',
    name: 'Khủng Hoảng Tài Chính Toàn Cầu',
    emoji: '📉',
    shortTag: 'Khủng Hoảng (-40%)',
    description: 'Chứng khoán, Crypto & BĐS lao dốc mạnh — thời cơ vàng cho Cá Mập cầm tiền mặt bắt đáy, Vàng SJC trú ẩn tăng vọt!',
    realEstateBonusPct: -15,
    stockBonusPct: -26,
    goldBonusPct: 18,
    cryptoBonusPct: -34,
    businessRevMult: 0.78,
    tone: 'crisis',
  },
  high_inflation: {
    id: 'high_inflation',
    name: 'Bão Lạm Phát & Thắt Chặt Tiền Tệ',
    emoji: '🔥',
    shortTag: 'Lạm Phát Nóng',
    description: 'Chi phí nguyên liệu leo thang, Vàng SJC tăng mạnh để phòng thủ mất giá tiền tệ.',
    realEstateBonusPct: 4,
    stockBonusPct: -8,
    goldBonusPct: 20,
    cryptoBonusPct: -12,
    businessRevMult: 0.9,
    tone: 'crisis',
  },
  gold_rush: {
    id: 'gold_rush',
    name: 'Cơn Sốt Vàng SJC Lập Đỉnh Lịch Sử',
    emoji: '🪙',
    shortTag: 'Sốt Vàng SJC',
    description: 'Dân tình xếp hàng mua Vàng miếng, giá vàng phá hết đỉnh cũ này sang đỉnh mới!',
    realEstateBonusPct: 1,
    stockBonusPct: -4,
    goldBonusPct: 26,
    cryptoBonusPct: 4,
    businessRevMult: 0.98,
    tone: 'neutral',
  },
  vietnam_export_boom: {
    id: 'vietnam_export_boom',
    name: 'Việt Nam Hóa Rồng Xuất Khẩu & FDI',
    emoji: '🇻🇳',
    shortTag: 'Việt Nam Hóa Rồng',
    description: 'Dòng vốn FDI đổ bộ kỷ lục! Doanh nghiệp Việt bứt phá doanh thu, BĐS & Chứng khoán xanh rực!',
    realEstateBonusPct: 14,
    stockBonusPct: 18,
    goldBonusPct: 4,
    cryptoBonusPct: 12,
    businessRevMult: 1.32,
    tone: 'boom',
  },
  pandemic_lockdown: {
    id: 'pandemic_lockdown',
    name: 'Biến Động Dịch Bệnh Toàn Cầu',
    emoji: '😷',
    shortTag: 'Giãn Cách Toàn Cầu',
    description: 'Chuỗi cung ứng đứt gãy, kinh doanh truyền thống gặp khó nhưng Vàng & Cổ phiếu công nghệ giữ nhịp.',
    realEstateBonusPct: -6,
    stockBonusPct: -10,
    goldBonusPct: 15,
    cryptoBonusPct: 14,
    businessRevMult: 0.82,
    tone: 'crisis',
  },
};

export function createDefaultV62Slice(): V62LifeSlice {
  return {
    macroCycle: { ...MACRO_CYCLES.steady_growth, yearsLeft: 3 },
    survivedCrashCount: 0,
    pendingStoryArcs: [],
    completedStoryArcKeys: [],
    dynastyHistory: [],
    auctionVault: [],
    auctionsWonCount: 0,
    completedQuestIds: [],
    dnaDramaTestedThisYear: false,
  };
}

export function getActiveMacroCycle(state: LifeState): MacroEconomyCycle {
  return state.macroCycle ?? { ...MACRO_CYCLES.steady_growth, yearsLeft: 3 };
}

export function tickMacroEconomyCycle(
  state: LifeState,
  rng: RNG = Math.random,
): { cycle: MacroEconomyCycle; headlineLog?: string; survivedCrashDelta: number } {
  const cur = getActiveMacroCycle(state);
  if (cur.yearsLeft > 1) {
    return {
      cycle: { ...cur, yearsLeft: cur.yearsLeft - 1 },
      survivedCrashDelta: 0,
    };
  }

  const survivedCrashDelta =
    cur.id === 'financial_crash' || cur.id === 'pandemic_lockdown' ? 1 : 0;

  const keys = Object.keys(MACRO_CYCLES).filter((k) => k !== cur.id) as MacroCycleId[];
  const nextKey = keys[randInt(0, keys.length - 1, rng)];
  const nextCycle: MacroEconomyCycle = {
    ...MACRO_CYCLES[nextKey],
    yearsLeft: randInt(3, 5, rng),
  };

  return {
    cycle: nextCycle,
    headlineLog: `${nextCycle.emoji} BẢN TIN KINH TẾ VĨ MÔ: Thế giới bước vào chu kỳ "${nextCycle.name}" (${nextCycle.yearsLeft} năm) — ${nextCycle.description}`,
    survivedCrashDelta,
  };
}

// ======================== 2. BUTTERFLY-EFFECT MULTI-YEAR STORY ARCS ========================

export function buildButterflyArcSeedCandidates(state: LifeState, rng: RNG): LifeEvent[] {
  const age = state.age;
  if (age < 19 || state.inPrison) return [];

  const completed = state.completedStoryArcKeys ?? [];
  const pending = state.pendingStoryArcs ?? [];
  const hasArc = (k: PendingStoryArc['arcKey']) =>
    completed.includes(k) || pending.some((p) => p.arcKey === k);

  const events: LifeEvent[] = [];
  const friendName = generateVietnameseName('male', rng);
  const elderName = generateVietnameseName('male', rng);
  const rookieName = generateVietnameseName('female', rng);
  const singerName = generateVietnameseName('female', rng);

  if (!hasArc('friend_startup_loan') && age <= 68) {
    events.push({
      id: 'arc_seed_friend_startup_loan',
      title: `🦋 Hiệu ứng Cánh Bướm: Người bạn cũ ${friendName} cầu cứu vay 50 triệu khởi nghiệp`,
      category: 'money',
      contextBadge: '🦋 Mầm Nhân Quả (Hồi 1)',
      minAge: age,
      maxAge: age,
      prompt: `Bạn học cũ ${friendName} áo sơ mi ướt mưa tới tìm bạn với bản kế hoạch mở xưởng công nghệ đầy tâm huyết, nhưng đang thiếu đúng 50 triệu ₫ tiền cọc thuê xưởng! Quyết định hôm nay sẽ thay đổi tương lai sau 4 năm nữa!`,
      choices: [
        {
          id: 'lend_50m_believe',
          label: `Rút 50 triệu ₫ đầu tư tin tưởng ${friendName} kèm giao ước chia cổ phần nếu thành công (Chi 50 tr)`,
          costCash: 50_000_000,
          outcomes: [
            {
              text: `${friendName} rưng rưng nắm chặt tay bạn thề sẽ không bao giờ phụ ân tình này! (Hãy chờ xem kết quả sau 4 năm nữa!)`,
              delta: { karma: 14, happiness: 10 },
              scheduleStoryArc: {
                id: makeId('arc', rng),
                arcKey: 'friend_startup_loan',
                triggerAge: age + 4,
                seededAge: age,
                actorName: friendName,
                branchKey: 'kind',
                seedAmount: 50_000_000,
              },
            },
          ],
        },
        {
          id: 'refuse_mock_cold',
          label: 'Từ chối thẳng thừng và khuyên người bạn bỏ mộng hão huyền đi làm thuê cho lành',
          outcomes: [
            {
              text: `${friendName} lặng lẽ gấp tập hồ sơ bước ra khỏi quán với ánh mắt đầy quyết tâm chứng minh bạn đã sai...`,
              delta: { karma: -6, happiness: 2 },
              scheduleStoryArc: {
                id: makeId('arc', rng),
                arcKey: 'friend_startup_loan',
                triggerAge: age + 4,
                seededAge: age,
                actorName: friendName,
                branchKey: 'harsh',
              },
            },
          ],
        },
      ],
    });
  }

  if (!hasArc('elderly_rain_rescue') && age <= 72) {
    events.push({
      id: 'arc_seed_elderly_rain_rescue',
      title: '🦋 Hiệu ứng Cánh Bướm: Cụ ông ăn mặc giản dị ngất xỉu bên vệ đường đêm mưa!',
      category: 'family',
      contextBadge: '🦋 Mầm Nhân Quả (Hồi 1)',
      minAge: age,
      maxAge: age,
      prompt: `Đang lái xe về nhà lúc 10 giờ tối trời mưa như trút, bạn thấy cụ ông ${elderName} trượt ngã đau chân bên vỉa hè vắng tanh không ai để ý!`,
      choices: [
        {
          id: 'hospital_pay_care',
          label: 'Dừng xe bế cụ lên thẳng bệnh viện, trả giúp 8 triệu ₫ viện phí và chăm tới khi cụ tỉnh táo (Chi 8 tr)',
          costCash: 8_000_000,
          outcomes: [
            {
              text: `Cụ ông ${elderName} mỉm cười hiền hậu xin lại đúng tên họ và địa chỉ của bạn trước khi rời viện... (Hiệu ứng Cánh Bướm đã gieo!)`,
              delta: { karma: 22, happiness: 16 },
              scheduleStoryArc: {
                id: makeId('arc', rng),
                arcKey: 'elderly_rain_rescue',
                triggerAge: age + 5,
                seededAge: age,
                actorName: elderName,
                branchKey: 'kind',
              },
            },
          ],
        },
        {
          id: 'call_ambulance_leave',
          label: 'Gọi 115 báo vị trí rồi tiếp tục về nhà sớm kẻo cảm lạnh',
          outcomes: [
            {
              text: 'Xe cứu thương tới kịp sau 10 phút, bạn về nhà tắm nước ấm đi ngủ.',
              delta: { karma: 5, health: 2 },
            },
          ],
        },
      ],
    });
  }

  if (!hasArc('forgive_rookie_mistake') && age <= 68) {
    events.push({
      id: 'arc_seed_forgive_rookie',
      title: `🦋 Hiệu ứng Cánh Bướm: Thực tập sinh ${rookieName} làm hỏng hợp đồng lớn cầu xin tha thứ!`,
      category: 'career',
      contextBadge: '🦋 Mầm Nhân Quả (Hồi 1)',
      minAge: age,
      maxAge: age,
      prompt: `Một nhân viên trẻ đầy tiềm năng tên ${rookieName} vô tình gửi nhầm báo giá gây rối tung bộ phận! Bạn là người duy nhất giữ bằng chứng gốc — bao che dạy lại hay đẩy cô ấy vào danh sách đuổi việc?`,
      choices: [
        {
          id: 'shield_mentor_rookie',
          label: `Đứng ra sửa sai giúp ${rookieName} và tận tâm kèm cặp cô ấy trưởng thành vượt bậc!`,
          outcomes: [
            {
              text: `${rookieName} ghi khắc ơn tri ngộ này suốt đời! (Hãy chờ màn tái ngộ sau 4 năm!)`,
              delta: { karma: 18, happiness: 12, stress: 6 },
              scheduleStoryArc: {
                id: makeId('arc', rng),
                arcKey: 'forgive_rookie_mistake',
                triggerAge: age + 4,
                seededAge: age,
                actorName: rookieName,
                branchKey: 'kind',
              },
            },
          ],
        },
        {
          id: 'expose_get_fired',
          label: 'Gửi thẳng email báo cáo kỷ luật sa thải ngay để thị uy',
          outcomes: [
            {
              text: `${rookieName} xách thùng đồ rời công ty với lời thề sẽ quay lại ở vị thế cao hơn bạn...`,
              delta: { karma: -12, happiness: 2 },
              scheduleStoryArc: {
                id: makeId('arc', rng),
                arcKey: 'forgive_rookie_mistake',
                triggerAge: age + 4,
                seededAge: age,
                actorName: rookieName,
                branchKey: 'harsh',
              },
            },
          ],
        },
      ],
    });
  }

  if (!hasArc('plant_agarwood_forest') && age <= 66) {
    events.push({
      id: 'arc_seed_agarwood_forest',
      title: '🦋 Hiệu ứng Cánh Bướm: Lão nông Tây Nguyên rủ đầu tư trồng 500 gốc Dó Bầu tạo Trầm Hương!',
      category: 'money',
      contextBadge: '🦋 Mầm Nhân Quả (Hồi 1)',
      minAge: age,
      maxAge: age,
      prompt: 'Một nghệ nhân tạo trầm kỳ cựu tìm người góp 80 triệu ₫ trồng vườn Dó Bầu giống quý — phải mất tới 5 năm cấy vi sinh mới biết cây có kết tinh được Trầm Kỳ Nam siêu hiếm hay không!',
      choices: [
        {
          id: 'invest_80m_agarwood',
          label: 'Chơi dài hạn! Góp ngay 80 triệu ₫ ươm mầm vườn Trầm Hương chờ ngày hái quả ngọt (Chi 80 tr)',
          costCash: 80_000_000,
          outcomes: [
            {
              text: '500 gốc Dó Bầu bén rễ xanh tốt trên đồi đất đỏ! Hẹn 5 năm nữa quay lại thu hoạch trầm quý!',
              delta: { smarts: 4, happiness: 10 },
              scheduleStoryArc: {
                id: makeId('arc', rng),
                arcKey: 'plant_agarwood_forest',
                triggerAge: age + 5,
                seededAge: age,
                actorName: 'Lão nông Tây Nguyên',
                branchKey: 'risky',
                seedAmount: 80_000_000,
              },
            },
          ],
        },
        {
          id: 'skip_too_slow',
          label: 'Lâu quá, giữ tiền mặt quay vòng việc khác nhanh hơn',
          outcomes: [
            {
              text: 'Bạn giữ chặt tiền mặt cho các thương vụ ngắn hạn.',
              delta: { happiness: 2 },
            },
          ],
        },
      ],
    });
  }

  if (!hasArc('sponsor_orphan_singer') && age <= 68) {
    events.push({
      id: 'arc_seed_orphan_singer',
      title: `🦋 Hiệu ứng Cánh Bướm: Cô bé hát rong ${singerName} có giọng ca thiên phú như họa mi!`,
      category: 'fame',
      contextBadge: '🦋 Mầm Nhân Quả (Hồi 1)',
      minAge: age,
      maxAge: age,
      prompt: `Đi dạo phố đi bộ cuối tuần, bạn sững sờ trước giọng hát nội lực hiếm có của cô bé mồ côi ${singerName} đang ôm cây đàn cũ kỹ mơ ước thi vào Nhạc viện nhưng thiếu 30 triệu ₫ học phí!`,
      choices: [
        {
          id: 'sponsor_30m_music',
          label: `Tài trợ 30 triệu ₫ học thanh nhạc & mua đàn mới chắp cánh ước mơ cho ${singerName} (Chi 30 tr)`,
          costCash: 30_000_000,
          outcomes: [
            {
              text: `${singerName} cúi gập người cảm ơn vị ân nhân giấu mặt và lao vào tập luyện ngày đêm! (Hẹn 5 năm sau!)`,
              delta: { karma: 22, happiness: 16 },
              scheduleStoryArc: {
                id: makeId('arc', rng),
                arcKey: 'sponsor_orphan_singer',
                triggerAge: age + 5,
                seededAge: age,
                actorName: singerName,
                branchKey: 'kind',
              },
            },
          ],
        },
        {
          id: 'tip_500k_smile',
          label: 'Ủng hộ 500k vào hộp đàn rồi vỗ tay khen ngợi',
          costCash: 500_000,
          outcomes: [
            {
              text: 'Cô bé mỉm cười rạng rỡ cảm ơn tấm lòng của bạn.',
              delta: { karma: 6, happiness: 6 },
            },
          ],
        },
      ],
    });
  }

  if (!hasArc('mystery_flea_trunk') && age <= 75) {
    events.push({
      id: 'arc_seed_mystery_trunk',
      title: '🦋 Hiệu ứng Cánh Bướm: Chiếc rương đồng khóa mật mã 3 lớp ở Chợ Đồ Cổ!',
      category: 'money',
      contextBadge: '🦋 Mầm Nhân Quả (Hồi 1)',
      minAge: age,
      maxAge: age,
      prompt: 'Chủ sạp đồ cổ bán rẻ chiếc rương đồng khắc hoa văn Đông Dương bị khóa cứng giá 25 triệu ₫ — thợ khóa bậc thầy hẹn cần 3 năm nghiên cứu cơ chế khóa cổ không làm hư báu vật bên trong!',
      choices: [
        {
          id: 'buy_mystery_trunk',
          label: 'Mua ngay chiếc rương bí ẩn gửi nghệ nhân giải mã (Chi 25 tr)',
          costCash: 25_000_000,
          outcomes: [
            {
              text: 'Bạn rước chiếc rương bí ẩn về gửi xưởng giải mã cổ vật — 3 năm sau bí mật sẽ được vén màn!',
              delta: { happiness: 10, smarts: 3 },
              scheduleStoryArc: {
                id: makeId('arc', rng),
                arcKey: 'mystery_flea_trunk',
                triggerAge: age + 3,
                seededAge: age,
                actorName: 'Nghệ nhân Khóa Cổ',
                branchKey: 'risky',
              },
            },
          ],
        },
        {
          id: 'pass_trunk',
          label: 'Nghi đồ dựng câu khách nên bỏ đi',
          outcomes: [
            {
              text: 'Tiết kiệm được 25 triệu ₫ chắc ăn.',
              delta: { smarts: 2 },
            },
          ],
        },
      ],
    });
  }

  return events;
}

export function popDueStoryArcEvent(
  state: LifeState,
  rng: RNG = Math.random,
): { event: LifeEvent | null; remainingArcs: PendingStoryArc[]; completedKey?: string } {
  const pending = state.pendingStoryArcs ?? [];
  const idx = pending.findIndex((a) => state.age >= a.triggerAge);
  if (idx === -1) return { event: null, remainingArcs: pending };

  const arc = pending[idx];
  const remainingArcs = pending.filter((_, i) => i !== idx);
  const yearsGap = Math.max(1, state.age - arc.seededAge);
  const age = state.age;

  let event: LifeEvent;

  if (arc.arcKey === 'friend_startup_loan') {
    if (arc.branchKey === 'kind') {
      event = {
        id: `arc_payoff_friend_${arc.id}`,
        title: `🦋 Quả Báo Sau ${yearsGap} Năm: ${arc.actorName} thành Kỳ Lân Công Nghệ tìm lại ân nhân!`,
        category: 'money',
        contextBadge: `🦋 Hiệu Ứng Cánh Bướm (+${yearsGap} năm)`,
        minAge: age,
        maxAge: age,
        prompt: `Nhớ khoản 50 triệu ₫ bạn tin tưởng cho ${arc.actorName} vay lúc ${arc.seededAge} tuổi không? Công ty của anh ấy vừa gọi vốn thành công 20 triệu USD! ${arc.actorName} đích thân lái siêu xe tới trả ơn bạn!`,
        choices: [
          {
            id: 'cash_out_950m',
            label: 'Nhận trọn phần cổ phần quy đổi tiền mặt +950 triệu ₫ & ôm chặt người bạn chí cốt!',
            outcomes: [
              {
                text: `Khoản 50 triệu ngày xưa hóa thành +950 triệu ₫ rực rỡ! ${arc.actorName} trở thành tri kỷ đồng hành cùng bạn!`,
                delta: { cash: 950_000_000, happiness: 24, karma: 10 },
                addFriend: { name: arc.actorName, occupation: 'CEO Startup Kỳ Lân' },
              },
            ],
          },
          {
            id: 'reinvest_board_boost',
            label: 'Chỉ nhận 450 triệu ₫ tiền mặt, giữ lại cổ phần cố vấn để nâng tầm danh tiếng & định giá công ty mình!',
            outcomes: [
              {
                text: 'Báo chí doanh nhân ca ngợi tầm nhìn "Nhà đầu tư Thiên thần" của bạn (+450 triệu ₫ & +16% định giá tập đoàn)!',
                delta: { cash: 450_000_000, fame: 16, smarts: 6, happiness: 22 },
                businessValuationDeltaPct: 16,
              },
            ],
          },
        ],
      };
    } else {
      event = {
        id: `arc_payoff_friend_harsh_${arc.id}`,
        title: `🦋 Tái Ngộ Sau ${yearsGap} Năm: ${arc.actorName} nay là Nhà Đầu Tư lớn gặp lại bạn!`,
        category: 'career',
        contextBadge: `🦋 Hiệu Ứng Cánh Bướm (+${yearsGap} năm)`,
        minAge: age,
        maxAge: age,
        prompt: `Sau khi bị bạn từ chối năm ${arc.seededAge} tuổi, ${arc.actorName} vẫn kiên trì vượt khó và nay trở thành Giám đốc Quỹ Đầu Tư cực kỳ thành đạt — anh ta bất ngờ xuất hiện tại buổi tiệc đối tác của bạn!`,
        choices: [
          {
            id: 'apologize_respect_ally',
            label: 'Chân thành chúc mừng thành công của anh ấy và thừa nhận ngày xưa mình quá thận trọng',
            outcomes: [
              {
                text: `${arc.actorName} cười xòa khâm phục sự quân tử của bạn, hai người bắt tay hợp tác mang về +120 triệu ₫!`,
                delta: { cash: 120_000_000, karma: 10, happiness: 14 },
              },
            ],
          },
          {
            id: 'act_cold_ego',
            label: 'Giữ cái tôi cao ngạo giả vờ không quen biết quay mặt bỏ đi',
            outcomes: [
              {
                text: 'Bỏ lỡ một cơ hội kết nối quý giá, trong lòng hơi chạnh lòng.',
                delta: { happiness: -8 },
              },
            ],
          },
        ],
      };
    }
  } else if (arc.arcKey === 'elderly_rain_rescue') {
    event = {
      id: `arc_payoff_elder_${arc.id}`,
      title: `🦋 Quả Báo Sau ${yearsGap} Năm: Luật sư gõ cửa đọc Di Chúc của cụ ông ${arc.actorName}!`,
      category: 'money',
      contextBadge: `🦋 Hiệu Ứng Cánh Bướm (+${yearsGap} năm)`,
      minAge: age,
      maxAge: age,
      prompt: `Bạn còn nhớ cụ ông giản dị bạn từng cứu trong đêm mưa năm ${arc.seededAge} tuổi? Hóa ra cụ là nhà sưu tầm cổ vật danh tiếng không con cái! Trước khi ra đi thanh thản, cụ để lại trong di chúc khoản tri ân 1,8 tỷ ₫ cho vị ân nhân duy nhất đã dừng xe đêm đó!`,
      choices: [
        {
          id: 'accept_honor_charity',
          label: 'Nhận 1,5 tỷ ₫ và trích 300 triệu ₫ lập Quỹ Cấp Cứu Người Vô Gia Cư mang tên cụ ông!',
          outcomes: [
            {
              text: 'Ở hiền gặp lành! Bạn nhận +1,5 tỷ ₫ gia sản sạch cùng phước đức rực sáng cả một đời!',
              delta: { cash: 1_500_000_000, karma: 26, fame: 14, happiness: 24 },
            },
          ],
        },
        {
          id: 'accept_full_1800m',
          label: 'Chắp tay bái tạ tấm lòng của cụ và nhận trọn vẹn 1,8 tỷ ₫ để phát triển sự nghiệp gia tộc',
          outcomes: [
            {
              text: 'Khoản di sản bất ngờ +1,8 tỷ ₫ đổi đời từ một hành động tử tế giản dị năm xưa!',
              delta: { cash: 1_800_000_000, karma: 10, happiness: 22 },
            },
          ],
        },
      ],
    };
  } else if (arc.arcKey === 'forgive_rookie_mistake') {
    if (arc.branchKey === 'kind') {
      event = {
        id: `arc_payoff_rookie_kind_${arc.id}`,
        title: `🦋 Quả Báo Sau ${yearsGap} Năm: Thực tập sinh ${arc.actorName} nay là Phó Tổng Giám Đốc báo ân!`,
        category: 'career',
        contextBadge: `🦋 Hiệu Ứng Cánh Bướm (+${yearsGap} năm)`,
        minAge: age,
        maxAge: age,
        prompt: `${arc.actorName} — người bạn từng đứng ra che chở chỉ dạy lúc ${arc.seededAge} tuổi — nay đã thăng tiến thần tốc trở thành Phó Tổng Giám đốc Tập đoàn đối tác và đề xuất hợp đồng siêu lớn dành riêng cho bạn!`,
        choices: [
          {
            id: 'accept_vip_partnership',
            label: 'Bắt tay hợp tác chiến lược nhận thưởng dự án +350 triệu ₫ & thăng tiến vượt bậc!',
            outcomes: [
              {
                text: 'Quả ngọt của lòng bao dung! Bạn nhận +350 triệu ₫, tăng vọt KPI & định giá doanh nghiệp!',
                delta: { cash: 350_000_000, happiness: 22, karma: 10 },
                promoteJob: true,
                businessValuationDeltaPct: 18,
              },
            ],
          },
        ],
      };
    } else {
      event = {
        id: `arc_payoff_rookie_harsh_${arc.id}`,
        title: `🦋 Quả Báo Sau ${yearsGap} Năm: ${arc.actorName} trở thành Đối Thủ Cạnh Tranh quyết trả đũa!`,
        category: 'career',
        contextBadge: `🦋 Hiệu Ứng Cánh Bướm (+${yearsGap} năm)`,
        minAge: age,
        maxAge: age,
        prompt: `Nhân viên cũ ${arc.actorName} mà bạn từng đẩy vào đường sa thải năm ${arc.seededAge} tuổi nay trở thành Giám đốc bên đối thủ và đang tìm cách kéo sạch khách hàng quan trọng của bạn!`,
        choices: [
          {
            id: 'bury_hatchet_offer_peace',
            label: 'Chủ động mời cà phê xin lỗi chuyện cũ và đề nghị cạnh tranh văn minh đôi bên cùng thắng',
            outcomes: [
              {
                text: 'Gỡ bỏ hoàn toàn hiềm khích năm xưa, bảo vệ an toàn toàn bộ tệp khách hàng!',
                delta: { karma: 12, smarts: 5, happiness: 12 },
              },
            ],
          },
          {
            id: 'all_out_market_duel',
            label: 'Chi 80 triệu tung chiến dịch phản công đè bẹp đối thủ ngay trên thị trường! (Chi 80 tr)',
            costCash: 80_000_000,
            outcomes: [
              {
                text: 'Chiến thắng áp đảo giữ vững vị thế số 1, khẳng định bản lĩnh thương trường!',
                delta: { fame: 10, happiness: 14 },
                jobPerformanceDelta: 18,
                businessValuationDeltaPct: 12,
              },
            ],
          },
        ],
      };
    }
  } else if (arc.arcKey === 'plant_agarwood_forest') {
    event = {
      id: `arc_payoff_agarwood_${arc.id}`,
      title: `🦋 Mùa Thu Hoạch Sau ${yearsGap} Năm: Vườn Dó Bầu Kết Tinh Trầm Kỳ Nam Cực Quý!`,
      category: 'money',
      contextBadge: `🦋 Hiệu Ứng Cánh Bướm (+${yearsGap} năm)`,
      minAge: age,
      maxAge: age,
      prompt: `Sau ${yearsGap} năm ròng rã chăm sóc từ khoản đầu tư 80 triệu lúc ${arc.seededAge} tuổi, lão nông Tây Nguyên gọi điện báo tin chấn động: 3 cây cổ thụ trong vườn đã kết tinh lõi Trầm Hương Kỳ Nam thơm ngào ngạt!`,
      choices: [
        {
          id: 'sell_collector_1400m',
          label: 'Bán đấu giá cho nhà sưu tầm Trung Đông & Đài Loan thu về nóng +1,4 tỷ ₫!',
          outcomes: [
            {
              text: 'Khoản đầu tư 80 triệu nhân gấp 17 lần thành +1,4 tỷ ₫ tiền mặt rực rỡ! Đúng là tầm nhìn đại gia!',
              delta: { cash: 1_400_000_000, smarts: 6, happiness: 24 },
            },
          ],
        },
        {
          id: 'keep_half_sell_half',
          label: 'Bán một nửa thu +700 triệu ₫, giữ lại nửa lõi Kỳ Nam làm báu vật trấn trạch tăng vận khí!',
          outcomes: [
            {
              text: 'Vừa bỏ túi +700 triệu ₫ vừa có bảo vật thơm nức giúp tinh thần luôn thư thái khỏe mạnh!',
              delta: { cash: 700_000_000, health: 8, karma: 14, happiness: 22 },
            },
          ],
        },
      ],
    };
  } else if (arc.arcKey === 'sponsor_orphan_singer') {
    event = {
      id: `arc_payoff_singer_${arc.id}`,
      title: `🦋 Quả Báo Sau ${yearsGap} Năm: ${arc.actorName} Đăng Quang Quán Quân Giọng Hát Châu Á & Gọi Tên Bạn Trên Sóng Trực Tiếp!`,
      category: 'fame',
      contextBadge: `🦋 Hiệu Ứng Cánh Bướm (+${yearsGap} năm)`,
      minAge: age,
      maxAge: age,
      prompt: `Cô bé hát rong bạn từng tài trợ 30 triệu học nhạc lúc ${arc.seededAge} tuổi vừa bước lên bục Quán Quân Châu Á! Giữa hàng triệu khán giả, ${arc.actorName} bật khóc gửi lời tri ân tới vị ân nhân là bạn và tặng món quà báo hiếu 600 triệu ₫!`,
      choices: [
        {
          id: 'accept_bond_fame',
          label: 'Lên sân khấu ôm chúc mừng ngôi sao mới, nhận quà tri ân +600 triệu ₫ & trở thành tri kỷ!',
          outcomes: [
            {
              text: 'Câu chuyện cổ tích giữa đời thực khiến cả nước ngưỡng mộ bạn (+600 triệu ₫ & +25 Danh tiếng)!',
              delta: { cash: 600_000_000, fame: 25, karma: 20, happiness: 25 },
              addFriend: { name: arc.actorName, occupation: 'Siêu sao Âm nhạc Châu Á' },
            },
          ],
        },
      ],
    };
  } else {
    // mystery_flea_trunk
    const lucky = rng() < 0.78;
    event = {
      id: `arc_payoff_trunk_${arc.id}`,
      title: `🦋 Giải Mã Sau ${yearsGap} Năm: Chiếc Rương Đồng Cổ Đã Bật Nắp!`,
      category: 'money',
      contextBadge: `🦋 Hiệu Ứng Cánh Bướm (+${yearsGap} năm)`,
      minAge: age,
      maxAge: age,
      prompt: `Nghệ nhân khóa cổ cuối cùng đã giải mã thành công 3 tầng khóa mật mã của chiếc rương bạn mua năm ${arc.seededAge} tuổi mà không làm trầy một vết! Nắp đồng từ từ mở ra...`,
      choices: [
        {
          id: 'open_reveal_trunk',
          label: 'Hồi hộp mở lớp nhung đỏ bên trong kiểm tra kho báu!',
          outcomes: lucky
            ? [
                {
                  text: 'TRÚNG ĐỘC ĐẮC CỔ VẬT! Bên trong là 18 thỏi vàng nén Đông Dương & chiếc đồng hồ bỏ túi Pháp thế kỷ 19 bán được +820 triệu ₫!',
                  delta: { cash: 820_000_000, happiness: 24, fame: 10 },
                },
              ]
            : [
                {
                  text: 'Bên trong là tập thư tình hài hước 100 năm trước cùng 2 đồng bạc xưa bán kỷ niệm được +45 triệu ₫ — vẫn lời gần gấp đôi!',
                  delta: { cash: 45_000_000, happiness: 14, smarts: 4 },
                },
              ],
        },
      ],
    };
  }

  return { event, remainingArcs, completedKey: arc.arcKey };
}

// ======================== 3. LIVE NPC ANTIQUE & LUXURY AUCTION HOUSE ========================

export const AUCTION_CATALOG: AuctionCatalogItem[] = [
  {
    id: 'auc_richard_mille',
    name: 'Đồng hồ Richard Mille RM-056 Sapphire',
    emoji: '⌚',
    era: 'Thụy Sĩ • Bản giới hạn 5 chiếc',
    startingBid: 4_500_000_000,
    trueValue: 9_200_000_000,
    rarity: 'Cực phẩm',
    description: 'Vỏ cắt nguyên khối từ tinh thể Sapphire trong suốt, ước mơ của mọi Chủ tịch.',
  },
  {
    id: 'auc_nguyen_gold_seal',
    name: 'Ấn Vàng Hoàng Đế Triều Nguyễn',
    emoji: '👑',
    era: 'Thế kỷ 19 • Cổ vật Cung đình',
    startingBid: 12_000_000_000,
    trueValue: 26_000_000_000,
    rarity: 'Quốc bảo',
    description: 'Chạm khắc rồng năm móng bằng vàng ròng 9999, giá trị tăng phi mã mỗi năm.',
  },
  {
    id: 'auc_lacquer_painting',
    name: 'Tranh Sơn Mài "Mùa Thu Phố Cổ" (Bản Gốc)',
    emoji: '🖼️',
    era: '1942 • Trường Mỹ Thuật Đông Dương',
    startingBid: 2_200_000_000,
    trueValue: 4_800_000_000,
    rarity: 'Quý hiếm',
    description: 'Tuyệt tác thếp vàng bạc của danh họa tiền chiến, giới sưu tầm săn lùng gắt gao.',
  },
  {
    id: 'auc_pink_diamond',
    name: 'Viên Kim Cương Hồng "Ánh Bình Minh" 28 Carat',
    emoji: '💎',
    era: 'Hàng độc bản quốc tế',
    startingBid: 18_000_000_000,
    trueValue: 38_000_000_000,
    rarity: 'Quốc bảo',
    description: 'Độ tinh khiết Flawless tuyệt đối, tỏa ánh hồng rực rỡ dưới mọi góc sáng.',
  },
  {
    id: 'auc_ky_nam_500y',
    name: 'Khối Trầm Hương Kỳ Nam Rừng Già 500 Năm',
    emoji: '🪵',
    era: 'Khánh Hòa • Bảo vật phong thủy',
    startingBid: 3_500_000_000,
    trueValue: 7_500_000_000,
    rarity: 'Cực phẩm',
    description: 'Dầu trầm đặc quánh chìm nước, hương thơm ngọt sâu lắng trấn trạch vượng gia.',
  },
  {
    id: 'auc_stradivarius',
    name: 'Đàn Violon Stradivarius 1715',
    emoji: '🎻',
    era: 'Ý • Thời Kỳ Hoàng Kim Cremona',
    startingBid: 9_000_000_000,
    trueValue: 19_500_000_000,
    rarity: 'Quốc bảo',
    description: 'Âm sắc huyền thoại chỉ còn chưa đầy vài trăm cây nguyên vẹn trên toàn thế giới.',
  },
  {
    id: 'auc_dong_son_drum',
    name: 'Trống Đồng Ngọc Lũ Phiên Bản Cổ Đại',
    emoji: '🥁',
    era: 'Văn hóa Đông Sơn 2.500 năm',
    startingBid: 6_500_000_000,
    trueValue: 14_000_000_000,
    rarity: 'Quốc bảo',
    description: 'Hoa văn chim Lạc & mặt trời sắc nét tuyệt mỹ, niềm tự hào di sản Việt.',
  },
  {
    id: 'auc_ferrari_250gto',
    name: 'Siêu Xe Cổ Ferrari 250 GTO 1962',
    emoji: '🏎️',
    era: 'Ý • Chỉ sản xuất 36 chiếc',
    startingBid: 28_000_000_000,
    trueValue: 62_000_000_000,
    rarity: 'Quốc bảo',
    description: 'Chén Thánh của giới sưu tầm siêu xe toàn cầu, tăng giá nhanh hơn cả bất động sản!',
  },
  {
    id: 'auc_ming_vase',
    name: 'Bình Gốm Hoa Lam Men Rạn Cổ',
    emoji: '🏺',
    era: 'Thế kỷ 16 • Trục vớt tàu cổ Biển Đông',
    startingBid: 850_000_000,
    trueValue: 2_100_000_000,
    rarity: 'Quý hiếm',
    description: 'Nước men xanh coban tinh xảo vẹn nguyên qua hàng thế kỷ dưới đáy đại dương.',
  },
  {
    id: 'auc_patek_grandmaster',
    name: 'Patek Philippe Grandmaster Chime 2 Mặt',
    emoji: '🕰️',
    era: 'Geneva • 20 chức năng cơ khí phức tạp',
    startingBid: 15_000_000_000,
    trueValue: 32_000_000_000,
    rarity: 'Quốc bảo',
    description: 'Đỉnh cao nghệ thuật chế tác đồng hồ cơ khí Thụy Sĩ.',
  },
  {
    id: 'auc_meteorite_sword',
    name: 'Thanh Bảo Kiếm Rèn Từ Thép Thiên Thạch',
    emoji: '⚔️',
    era: 'Độc bản nghệ nhân Nhật - Việt',
    startingBid: 1_500_000_000,
    trueValue: 3_400_000_000,
    rarity: 'Quý hiếm',
    description: 'Vân thép thiên thạch Damascus lấp lánh huyền bí, tượng trưng cho uy quyền tối thượng.',
  },
  {
    id: 'auc_jade_dragon_statue',
    name: 'Tượng Rồng Ngọc Phỉ Thúy Hoàng Gia',
    emoji: '🐉',
    era: 'Ngọc Hoàng Long nguyên khối 18kg',
    startingBid: 5_200_000_000,
    trueValue: 11_800_000_000,
    rarity: 'Cực phẩm',
    description: 'Xanh lục bảo trong vắt chiếu đèn xuyên thấu, món trấn kho của giới tài phiệt.',
  },
];

export function settleAuctionWin(
  state: LifeState,
  item: AuctionCatalogItem,
  winningBid: number,
  rng: RNG = Math.random,
): LifeState {
  if (state.cash < winningBid) {
    return {
      ...state,
      lastOutcomeToast: {
        title: 'Không đủ tiền thanh toán phiên đấu giá',
        text: `Cần ${formatVND(winningBid)} tiền mặt để chốt búa món "${item.name}".`,
        tone: 'bad',
      },
    };
  }

  const owned: OwnedAuctionCollectible = {
    uid: makeId('auc', rng),
    itemId: item.id,
    name: item.name,
    emoji: item.emoji,
    era: item.era,
    rarity: item.rarity,
    purchasePrice: winningBid,
    currentValue: item.trueValue,
    acquiredAge: state.age,
  };

  const profitNote =
    item.trueValue > winningBid
      ? `Hời đậm +${formatVND(item.trueValue - winningBid)} so với giá thẩm định thật (${formatVND(item.trueValue)})!`
      : `Sưu tầm đẳng cấp trị giá ${formatVND(item.trueValue)}!`;

  return {
    ...state,
    cash: state.cash - winningBid,
    happiness: clamp(state.happiness + 14),
    fame: clamp(state.fame + 8),
    auctionVault: [...(state.auctionVault ?? []), owned],
    auctionsWonCount: (state.auctionsWonCount ?? 0) + 1,
    logs: addLog(
      state.logs,
      state.age,
      `🔨 Gõ búa thắng Sàn Đấu Giá sở hữu ${item.emoji} "${item.name}" với giá ${formatVND(winningBid)}! ${profitNote}`,
      'money',
      'Đấu giá VIP',
      rng,
    ),
    lastOutcomeToast: {
      title: `🔨 Chốt búa thành công: ${item.emoji} ${item.name}!`,
      text: profitNote,
      tone: 'good',
    },
  };
}

export function sellAuctionCollectible(
  state: LifeState,
  uid: string,
  rng: RNG = Math.random,
): LifeState {
  const vault = state.auctionVault ?? [];
  const item = vault.find((i) => i.uid === uid);
  if (!item) return state;

  const profit = item.currentValue - item.purchasePrice;
  return {
    ...state,
    cash: state.cash + item.currentValue,
    totalEarned: state.totalEarned + Math.max(0, profit),
    happiness: clamp(state.happiness + 8),
    auctionVault: vault.filter((i) => i.uid !== uid),
    logs: addLog(
      state.logs,
      state.age,
      `💰 Chuyển nhượng bảo vật ${item.emoji} "${item.name}" thu về ${formatVND(item.currentValue)} (${profit >= 0 ? `Lãi +${formatVND(profit)}` : `Lỗ ${formatVND(profit)}`}).`,
      'money',
      'Bán Cổ vật',
      rng,
    ),
    lastOutcomeToast: {
      title: `Đã bán ${item.emoji} ${item.name}`,
      text: `Thu về +${formatVND(item.currentValue)} vào tài khoản ngân hàng!`,
      tone: 'good',
    },
  };
}

// ======================== 4. FAMILY TREE, DNA GENETICS & BLOODLINE DRAMA ========================

export function buildCurrentDynastyNode(state: LifeState): DynastyTreeNode {
  const spouse = state.relationships.find((r) => r.role === 'spouse' || r.role === 'partner');
  const children = state.relationships.filter((r) => r.role === 'child');
  return {
    id: state.id,
    generation: state.generation,
    fullName: state.fullName,
    gender: state.gender,
    age: state.age,
    alive: state.alive,
    highestTitle: state.business
      ? `Chủ tịch ${state.business.companyName}`
      : state.job?.title ?? state.highestTitle,
    netWorth: computeQuickNetWorth(state),
    spouseName: spouse?.name,
    childrenNames: children.map((c) => `${c.name} (${c.age}t)`),
    hometown: state.hometown,
  };
}

export function performBloodlineDramaAction(
  state: LifeState,
  action: 'adopt_child' | 'dna_test' | 'clan_reunion',
  rng: RNG = Math.random,
): LifeState {
  if (!state.alive || state.inPrison) return state;

  if (action === 'adopt_child') {
    if (state.age < 22) {
      return {
        ...state,
        lastOutcomeToast: {
          title: 'Chưa đủ tuổi nhận con nuôi',
          text: 'Bạn cần đủ 22 tuổi trở lên và có tối thiểu 25 triệu ₫ chi phí thủ tục.',
          tone: 'bad',
        },
      };
    }
    const cost = 25_000_000;
    if (state.cash < cost) {
      return {
        ...state,
        lastOutcomeToast: {
          title: 'Không đủ chi phí làm hồ sơ nhận con nuôi',
          text: `Cần ${formatVND(cost)} để hoàn tất thủ tục pháp lý & chuẩn bị phòng cho bé.`,
          tone: 'bad',
        },
      };
    }
    const g = rng() < 0.5 ? 'male' : 'female';
    const surname = extractSurname(state.fullName);
    const childName = generateVietnameseName(g, rng, surname);
    const childAge = randInt(1, 6, rng);
    const adopted: Person = {
      id: makeId('rel', rng),
      name: childName,
      gender: g,
      role: 'child',
      age: childAge,
      alive: true,
      relationship: 92,
      looks: randInt(58, 94, rng),
      smarts: randInt(60, 96, rng),
      wealth: 10,
      craziness: randInt(10, 40, rng),
      occupation: childAge >= 6 ? 'Học sinh Tiểu học' : 'Bé mầm non đáng yêu',
      yearsKnown: 0,
    };
    return {
      ...state,
      cash: state.cash - cost,
      happiness: clamp(state.happiness + 18),
      karma: clamp(state.karma + 16),
      relationships: [...state.relationships, adopted],
      logs: addLog(
        state.logs,
        state.age,
        `👶 Hoàn tất thủ tục nhận con nuôi hợp pháp đón bé ${childName} (${childAge} tuổi) về làm thành viên chính thức của ${state.dynastyName}!`,
        'family',
        'Nhận Con Nuôi',
        rng,
      ),
      lastOutcomeToast: {
        title: `👶 Chào đón bé ${childName}!`,
        text: `Bé chính thức mang họ ${surname} và đủ quyền thừa kế truyền đời ${state.dynastyName}!`,
        tone: 'good',
      },
    };
  }

  if (action === 'dna_test') {
    if (state.dnaDramaTestedThisYear) {
      return {
        ...state,
        lastOutcomeToast: {
          title: 'Đã xét nghiệm ADN năm nay',
          text: 'Mỗi năm chỉ thực hiện giám định ADN Huyết thống 1 lần.',
          tone: 'neutral',
        },
      };
    }
    const cost = 8_000_000;
    if (state.cash < cost) {
      return {
        ...state,
        lastOutcomeToast: {
          title: 'Thiếu phí xét nghiệm ADN',
          text: `Cần ${formatVND(cost)} tại Viện Công nghệ Sinh học.`,
          tone: 'bad',
        },
      };
    }

    const roll = rng();
    if (roll < 0.35) {
      // Plot twist: discover long-lost wealthy half-sibling!
      const g = rng() < 0.5 ? 'male' : 'female';
      const sibName = generateVietnameseName(g, rng, extractSurname(state.fullName));
      const newSib: Person = {
        id: makeId('rel', rng),
        name: sibName,
        gender: g,
        role: 'sibling',
        age: Math.max(16, state.age + randInt(-6, 6, rng)),
        alive: true,
        relationship: 78,
        looks: randInt(60, 92, rng),
        smarts: randInt(65, 94, rng),
        wealth: 85,
        craziness: randInt(15, 45, rng),
        occupation: 'Doanh nhân Việt kiều thành đạt',
        yearsKnown: 0,
      };
      return {
        ...state,
        cash: state.cash - cost + 120_000_000,
        happiness: clamp(state.happiness + 16),
        dnaDramaTestedThisYear: true,
        relationships: [...state.relationships, newSib],
        logs: addLog(
          state.logs,
          state.age,
          `🧬 CHẤN ĐỘNG XÉT NGHIỆM ADN: Hệ thống đối chiếu gen toàn cầu phát hiện bạn có người anh/chị em thất lạc lâu năm tên ${sibName} đang sống ở nước ngoài! Cuộc hội ngộ xúc động kèm quà mừng +120 triệu ₫!`,
          'family',
          'Hội Ngộ ADN',
          rng,
        ),
        lastOutcomeToast: {
          title: `🧬 Tìm thấy người thân thất lạc: ${sibName}!`,
          text: 'Cuộc đoàn tụ đầy nước mắt kèm quà mừng +120 triệu ₫!',
          tone: 'good',
        },
      };
    }

    return {
      ...state,
      cash: state.cash - cost,
      happiness: clamp(state.happiness + 10),
      smarts: clamp(state.smarts + 2),
      dnaDramaTestedThisYear: true,
      logs: addLog(
        state.logs,
        state.age,
        `🧬 Kết quả giám định ADN xác nhận 99,99% huyết thống thuần chuẩn dòng dõi ${state.dynastyName} — không có bất kỳ drama "đổ vỏ" nào! Cả nhà thở phào nhẹ nhõm!`,
        'family',
        'ADN 99,99%',
        rng,
      ),
      lastOutcomeToast: {
        title: '🧬 Kết quả ADN: 99,99% Chính Chủ!',
        text: `Huyết thống ${state.dynastyName} trong sạch tuyệt đối, an tâm 100%!`,
        tone: 'good',
      },
    };
  }

  // clan_reunion
  const cost = 20_000_000;
  if (state.cash < cost) {
    return {
      ...state,
      lastOutcomeToast: {
        title: 'Chưa đủ chi phí tổ chức Đại Hội Gia Tộc',
        text: `Cần ${formatVND(cost)} để đặt tiệc 10 mâm gắn kết cả dòng họ.`,
        tone: 'bad',
      },
    };
  }
  const boosted = state.relationships.map((r) =>
    r.alive ? { ...r, relationship: clamp(r.relationship + 16) } : r,
  );
  return {
    ...state,
    cash: state.cash - cost,
    happiness: clamp(state.happiness + 15),
    karma: clamp(state.karma + 12),
    relationships: boosted,
    logs: addLog(
      state.logs,
      state.age,
      `🌳 Tổ chức Đại Hội Dòng Họ ${state.dynastyName} rình rang! Tình cảm với toàn bộ cha mẹ, vợ/chồng, con cái & anh em tăng vọt +16%!`,
      'family',
      'Họp Gia Tộc',
      rng,
    ),
    lastOutcomeToast: {
      title: `🌳 Đại Hội ${state.dynastyName} Thành Công!`,
      text: 'Toàn bộ thành viên gia đình đều tăng +16% độ gắn kết!',
      tone: 'good',
    },
  };
}

// ======================== 5. THEMATIC MULTI-STEP BITLIFE QUESTS ========================

export interface ThematicQuestStep {
  label: string;
  done: boolean;
}

export interface ThematicQuestProgress {
  id: string;
  title: string;
  emoji: string;
  difficulty: 'Khó' | 'Huyền Thoại' | 'Siêu Cấp';
  steps: ThematicQuestStep[];
  completedCount: number;
  isComplete: boolean;
}

export function evaluateThematicQuests(state: LifeState): ThematicQuestProgress[] {
  const nw = computeQuickNetWorth(state);
  const childrenCount = state.relationships.filter((r) => r.role === 'child').length;

  const defs: {
    id: string;
    title: string;
    emoji: string;
    difficulty: 'Khó' | 'Huyền Thoại' | 'Siêu Cấp';
    steps: { label: string; check: () => boolean }[];
  }[] = [
    {
      id: 'quest_global_chairman',
      title: 'Chủ Tịch Toàn Cầu',
      emoji: '🏢',
      difficulty: 'Huyền Thoại',
      steps: [
        { label: 'Thành lập Tập đoàn riêng (CEO)', check: () => !!state.business },
        {
          label: 'Nâng cấp Tự động hóa AI ≥ Cấp 3',
          check: () => (state.business?.automationLevel ?? 0) >= 3,
        },
        {
          label: 'Mở Văn phòng Xuất khẩu Quốc tế',
          check: () => Boolean(state.business?.globalExportOpen),
        },
        {
          label: 'Rung chuông Niêm yết Sàn Chứng Khoán (IPO)',
          check: () => Boolean(state.business?.isPublicIPO),
        },
      ],
    },
    {
      id: 'quest_auction_tycoon',
      title: 'Thần Tài Sàn Đấu Giá',
      emoji: '🔨',
      difficulty: 'Khó',
      steps: [
        {
          label: 'Thắng ít nhất 2 phiên Đấu giá Đồ cổ VIP',
          check: () => (state.auctionsWonCount ?? 0) >= 2,
        },
        {
          label: 'Sưu tầm ít nhất 1 Cổ vật Gác Xép',
          check: () => (state.heirlooms?.length ?? 0) >= 1,
        },
        {
          label: 'Sở hữu Tổng tài sản ròng ≥ 100 tỷ ₫',
          check: () => nw >= 100_000_000_000,
        },
      ],
    },
    {
      id: 'quest_crash_shark',
      title: 'Cá Mập Lướt Sóng Khủng Hoảng',
      emoji: '🦈',
      difficulty: 'Khó',
      steps: [
        {
          label: 'Sống sót qua ít nhất 1 Chu kỳ Khủng hoảng Kinh tế',
          check: () => (state.survivedCrashCount ?? 0) >= 1,
        },
        {
          label: 'Sở hữu tối thiểu 3 Bất động sản (Sổ đỏ)',
          check: () => state.properties.length >= 3,
        },
        {
          label: 'Đạt Tổng tài sản ròng ≥ 250 tỷ ₫',
          check: () => nw >= 250_000_000_000,
        },
      ],
    },
    {
      id: 'quest_dynasty_3gen',
      title: 'Đế Chế Gia Tộc Ba Đời',
      emoji: '🌳',
      difficulty: 'Huyền Thoại',
      steps: [
        { label: 'Truyền đời đạt ít nhất Đời thứ 3', check: () => state.generation >= 3 },
        { label: 'Có ít nhất 2 người con kế nghiệp', check: () => childrenCount >= 2 },
        { label: 'Tài sản gia tộc ≥ 500 tỷ ₫', check: () => nw >= 500_000_000_000 },
      ],
    },
    {
      id: 'quest_redeemed_godfather',
      title: 'Bố Già Hoàn Lương',
      emoji: '🐉',
      difficulty: 'Siêu Cấp',
      steps: [
        {
          label: 'Từng mang án tích hoặc vào trại giam',
          check: () => state.criminalRecord > 0 || state.prisonYearsServed > 0,
        },
        {
          label: 'Vượt ngục thành công hoặc rửa tay gác kiếm',
          check: () => state.escapedPrisonCount > 0 || !state.inPrison,
        },
        {
          label: 'Tích đức đạt Nghiệp quả (Karma) ≥ 85%',
          check: () => state.karma >= 85,
        },
        {
          label: 'Sở hữu Tập đoàn CEO hoặc Tài sản ≥ 150 tỷ ₫',
          check: () => !!state.business || nw >= 150_000_000_000,
        },
      ],
    },
    {
      id: 'quest_immortal_knight',
      title: 'Kỵ Sĩ Bất Tử',
      emoji: '🦇',
      difficulty: 'Siêu Cấp',
      steps: [
        { label: 'Hóa thân thành Ma Cà Rồng Bất Tử', check: () => Boolean(state.vampire?.isVampire) },
        { label: 'Sống thọ vượt mốc 110 tuổi', check: () => state.age >= 110 },
        {
          label: 'Sở hữu ít nhất 1 Biệt thự Ma ám hoặc Đảo tư nhân',
          check: () =>
            (state.hauntedProperties?.length ?? 0) > 0 || (state.privateIslands?.length ?? 0) > 0,
        },
      ],
    },
    {
      id: 'quest_polymath_scholar',
      title: 'Siêu Trí Tuệ Đa Bằng Cấp',
      emoji: '🎓',
      difficulty: 'Khó',
      steps: [
        { label: 'Trí tuệ đạt tối thiểu 95%', check: () => state.smarts >= 95 },
        { label: 'Tốt nghiệp ít nhất 1 Bằng Đại học', check: () => state.degrees.length >= 1 },
        {
          label: 'Hoàn thành Bằng Cao học / Tiến sĩ / Luật / Y',
          check: () => (state.gradDegrees?.length ?? 0) >= 1,
        },
      ],
    },
    {
      id: 'quest_butterfly_master',
      title: 'Bậc Thầy Hiệu Ứng Cánh Bướm',
      emoji: '🦋',
      difficulty: 'Khó',
      steps: [
        {
          label: 'Gieo ít nhất 1 mầm Nhân quả nhiều năm',
          check: () =>
            (state.pendingStoryArcs?.length ?? 0) + (state.completedStoryArcKeys?.length ?? 0) >= 1,
        },
        {
          label: 'Đón nhận quả báo hồi kết của ít nhất 1 Chuỗi Cánh Bướm',
          check: () => (state.completedStoryArcKeys?.length ?? 0) >= 1,
        },
        { label: 'Hạnh phúc bản thân đạt ≥ 90%', check: () => state.happiness >= 90 },
      ],
    },
  ];

  return defs.map((d) => {
    const steps = d.steps.map((s) => ({ label: s.label, done: s.check() }));
    const completedCount = steps.filter((s) => s.done).length;
    return {
      id: d.id,
      title: d.title,
      emoji: d.emoji,
      difficulty: d.difficulty,
      steps,
      completedCount,
      isComplete: completedCount === steps.length,
    };
  });
}
