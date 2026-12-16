import { formatVND, generateVietnameseName } from '../data/worldData';
import { DateCandidate, Gender, LifeState, LogCategory, LogEntry, Person } from '../types/game';

type RNG = () => number;

let varSeq = 0;
function makeId(prefix: string, rng: RNG = Math.random): string {
  varSeq += 1;
  return `${prefix}_v5_${varSeq}_${Math.floor(rng() * 1_000_000).toString(36)}`;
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

// ======================== 1. WHEEL OF DESTINY (VÒNG QUAY ĐỊNH MỆNH BITLIFE) ========================

export function spinDestinyWheel(state: LifeState, rng: RNG = Math.random): LifeState {
  if (state.inPrison || !state.alive) return state;
  if (state.actionsTakenThisYear.includes('destiny_wheel')) {
    return {
      ...state,
      lastOutcomeToast: {
        title: 'Đã quay Định mệnh năm nay',
        text: 'Mỗi năm Vòng Quay Định Mệnh chỉ mở 1 lần — hãy bấm + TUỔI sang năm mới!',
        tone: 'neutral',
      },
    };
  }

  const nextBase: LifeState = {
    ...state,
    actionsTakenThisYear: [...state.actionsTakenThisYear, 'destiny_wheel'],
  };

  const roll = randInt(1, 8, rng);
  if (roll === 1) {
    return {
      ...nextBase,
      happiness: 100,
      health: 100,
      smarts: 100,
      looks: 100,
      stress: 0,
      logs: pushLog(
        state.logs,
        state.age,
        '🎡 Vòng Quay Định Mệnh nổ ô KIM CƯƠNG THIÊN ĐỊA: Hào quang rực sáng đẩy cả 4 chỉ số Hạnh phúc, Sức khỏe, Trí tuệ, Nhan sắc lên kịch trần 100%!',
        'fame',
        '🎡 Đại Cát 100%',
        rng,
      ),
      lastOutcomeToast: {
        title: '🎡 ĐẠI CÁT! Full 100% Toàn Bộ Chỉ Số!',
        text: 'Vận khí bùng nổ đỉnh cao như được tái sinh!',
        tone: 'good',
      },
    };
  }

  if (roll === 2) {
    const prize = 350_000_000;
    return {
      ...nextBase,
      cash: state.cash + prize,
      totalEarned: state.totalEarned + prize,
      happiness: clamp(state.happiness + 20),
      logs: pushLog(
        state.logs,
        state.age,
        `🎡 Vòng Quay Định Mệnh trúng ô Thần Tài Gõ Cửa: Bất ngờ trúng thưởng rút thăm may mắn +${formatVND(prize)}!`,
        'money',
        '🎡 Lộc Trời Cho',
        rng,
      ),
      lastOutcomeToast: {
        title: `🎡 Thần Tài Gõ Cửa +${formatVND(prize)}!`,
        text: 'Tiền tươi thóc thật chảy thẳng vào tài khoản!',
        tone: 'good',
      },
    };
  }

  if (roll === 3) {
    return {
      ...nextBase,
      fame: clamp(state.fame + 22),
      socialFollowers: (state.socialFollowers ?? 0) + 95_000,
      happiness: clamp(state.happiness + 15),
      logs: pushLog(
        state.logs,
        state.age,
        '🎡 Vòng Quay Định Mệnh: Khoảnh khắc đời thường của bạn bất ngờ thành Meme viral khắp cõi mạng (+22% Danh tiếng, +95.000 Follow)!',
        'fame',
        '🎡 Viral Bất Ngờ',
        rng,
      ),
      lastOutcomeToast: {
        title: '🎡 Nổi Tiếng Sau 1 Đêm!',
        text: '+22% Danh tiếng & +95.000 người theo dõi!',
        tone: 'good',
      },
    };
  }

  if (roll === 4) {
    const coin = 120_000_000;
    return {
      ...nextBase,
      cash: state.cash + coin,
      totalEarned: state.totalEarned + coin,
      karma: clamp(state.karma + 15),
      logs: pushLog(
        state.logs,
        state.age,
        `🎡 Vòng Quay Định Mệnh: Tình cờ giúp một cụ già qua đường, không ngờ cụ là chủ tiệm vàng lớn tặng ngay lộc tri ân +${formatVND(coin)}!`,
        'money',
        '🎡 Quý Nhân',
        rng,
      ),
      lastOutcomeToast: {
        title: '🎡 Gặp Quý Nhân Giữa Phố!',
        text: `Nhận lộc tri ân +${formatVND(coin)} & +15 Nghiệp lành!`,
        tone: 'good',
      },
    };
  }

  if (roll === 5) {
    return {
      ...nextBase,
      smarts: clamp(state.smarts + 14),
      health: clamp(state.health + 14),
      stress: 0,
      logs: pushLog(
        state.logs,
        state.age,
        '🎡 Vòng Quay Định Mệnh: Lĩnh ngộ triết lý sống thông suốt, trí lực minh mẫn (+14 Trí tuệ, +14 Sức khỏe, Xả sạch Stress)!',
        'health',
        '🎡 Khai Sáng',
        rng,
      ),
      lastOutcomeToast: {
        title: '🎡 Tâm Trí Khai Sáng!',
        text: '+14 Trí tuệ, +14 Sức khỏe, Stress về 0%!',
        tone: 'good',
      },
    };
  }

  if (roll === 6) {
    return {
      ...nextBase,
      looks: clamp(state.looks + 15),
      happiness: clamp(state.happiness + 16),
      logs: pushLog(
        state.logs,
        state.age,
        '🎡 Vòng Quay Định Mệnh: Thay đổi phong cách hợp vận mệnh khiến nhan sắc thăng hạng rực rỡ (+15 Nhan sắc)!',
        'age',
        '🎡 Nhan Sắc Lên Hương',
        rng,
      ),
      lastOutcomeToast: {
        title: '🎡 Dậy Thì / Lột Xác Thành Công!',
        text: 'Nhan sắc +15%, Hạnh phúc +16%!',
        tone: 'good',
      },
    };
  }

  if (roll === 7) {
    return {
      ...nextBase,
      health: clamp(state.health - 7),
      happiness: clamp(state.happiness - 5),
      logs: pushLog(
        state.logs,
        state.age,
        '🎡 Vòng Quay Định Mệnh rơi vào ô Xui Nhẹ: Đang đi dạo công viên bị đàn ong vò vẽ rượt chạy marathon sưng vù má (-7% Sức khỏe)!',
        'health',
        '🐝 Kiếp Nạn Hài Hước',
        rng,
      ),
      lastOutcomeToast: {
        title: '🐝 Bị Ong Rượt Chạy Té Khói!',
        text: 'Sưng vù má (-7% Sức khỏe) — năm sau phục thù!',
        tone: 'bad',
      },
    };
  }

  const drop = Math.min(state.cash, 3_500_000);
  return {
    ...nextBase,
    cash: state.cash - drop,
    karma: clamp(state.karma + 10),
    logs: pushLog(
      state.logs,
      state.age,
      drop > 0
        ? `🎡 Vòng Quay Định Mệnh: Của đi thay người — đánh rơi ${formatVND(drop)} nhưng tránh được một cú va quệt ngoài ngã tư (+10 Nghiệp lành).`
        : '🎡 Vòng Quay Định Mệnh: Một năm bình an vô sự, tâm hồn nhẹ tênh.',
      'age',
      undefined,
      rng,
    ),
    lastOutcomeToast: {
      title: '🎡 Của Đi Thay Người',
      text: 'Đổi chút tiền lẻ lấy bình an cả năm!',
      tone: 'neutral',
    },
  };
}

// ======================== 2. 10 WORLD & VIETNAM TRAVEL DESTINATIONS ========================

export const WORLD_DESTINATIONS: {
  id: string;
  name: string;
  emoji: string;
  cost: number;
  happinessGain: number;
  story: string;
  jackpotChance?: number;
  jackpotReward?: number;
}[] = [
  {
    id: 'hagiang_loop',
    name: 'Phượt Đèo Mã Pí Lèng & Sông Nho Quế (Hà Giang)',
    emoji: '⛰️',
    cost: 4_500_000,
    happinessGain: 14,
    story: 'Hít căng lồng ngực gió núi cao nguyên đá hùng vĩ, uống bát rượu ngô ấm nồng cùng đồng bào vùng cao!',
  },
  {
    id: 'hoian_lantern',
    name: 'Thả Đèn Hoa Đăng Phố Cổ Hội An',
    emoji: '🏮',
    cost: 8_500_000,
    happinessGain: 15,
    story: 'Ngồi thuyền gỗ trên sông Hoài lung linh nghìn ánh đèn lồng và thưởng thức Cao lầu, Bánh mì Phượng!',
  },
  {
    id: 'phuquoc_villa',
    name: 'Nghỉ Dưỡng Biệt Thự Ngọc Trai Phú Quốc',
    emoji: '🏝️',
    cost: 16_000_000,
    happinessGain: 18,
    story: 'Lặn ngắm rạn san hô rực rỡ và ngắm hoàng hôn tím biếc trên bãi Sao tuyệt đẹp!',
  },
  {
    id: 'bangkok_night',
    name: 'Ẩm Thực Phố Đêm & Chùa Vàng Bangkok',
    emoji: '🛕',
    cost: 15_000_000,
    happinessGain: 17,
    story: 'Dạo chợ đêm Jodd Fairs nhộn nhịp và cầu bình an tài lộc bên dòng sông Chao Phraya!',
  },
  {
    id: 'tokyo_onsen',
    name: 'Ngắm Hoa Anh Đào & Tắm Suối Nóng Núi Phú Sĩ',
    emoji: '🌸',
    cost: 45_000_000,
    happinessGain: 22,
    story: 'Ngâm mình trong làn nước khoáng nóng Onsen dưới mưa cánh hoa Sakura bay phấp phới!',
  },
  {
    id: 'paris_louvre',
    name: 'Dạo Đại Lộ Champs-Élysées & Tháp Eiffel (Paris)',
    emoji: '🗼',
    cost: 85_000_000,
    happinessGain: 25,
    story: 'Thưởng thức rượu vang Bordeaux dưới ánh đèn vàng lãng mạn của Kinh đô Ánh sáng!',
  },
  {
    id: 'egypt_pyramid',
    name: 'Thám Hiểm Bí Ẩn Kim Tự Tháp Giza (Ai Cập)',
    emoji: '🐪',
    cost: 110_000_000,
    happinessGain: 24,
    story: 'Cưỡi lạc đà qua sa mạc Sahara vàng rực chiêm ngưỡng kỳ quan 4.500 năm tuổi!',
    jackpotChance: 0.28,
    jackpotReward: 260_000_000,
  },
  {
    id: 'dubai_seven_star',
    name: 'Khách Sạn 7 Sao & Bay Trực Thăng Sa Mạc Dubai',
    emoji: '🕌',
    cost: 155_000_000,
    happinessGain: 28,
    story: 'Uống cà phê phủ bụi vàng 24K trên đỉnh Burj Khalifa và giao lưu cùng các tỷ phú dầu mỏ!',
  },
  {
    id: 'las_vegas_strip',
    name: 'Đêm Không Ngủ Kinh Đô Giải Trí Las Vegas (Mỹ)',
    emoji: '🎰',
    cost: 175_000_000,
    happinessGain: 28,
    story: 'Xem nhạc nước Bellagio tráng lệ và thử kéo nhẹ cần gạt máy Slot tại đại sảnh Vegas!',
    jackpotChance: 0.35,
    jackpotReward: 480_000_000,
  },
  {
    id: 'antarctica_icebreaker',
    name: 'Tàu Phá Băng Thám Hiểm Châu Nam Cực',
    emoji: '🐧',
    cost: 320_000_000,
    happinessGain: 35,
    story: 'Đặt chân lên lục địa băng trắng xóa tận cùng Trái Đất chụp ảnh cùng đàn chim cánh cụt Hoàng đế!',
  },
];

export function goOnWorldVacation(
  state: LifeState,
  destId: string,
  rng: RNG = Math.random,
): LifeState {
  if (state.inPrison || state.age < 16) return state;
  const dest = WORLD_DESTINATIONS.find((d) => d.id === destId);
  if (!dest) return state;
  if (state.cash < dest.cost) {
    return {
      ...state,
      lastOutcomeToast: {
        title: 'Chưa đủ kinh phí chuyến đi',
        text: `Cần ${formatVND(dest.cost)} cho hành trình ${dest.name}.`,
        tone: 'bad',
      },
    };
  }

  let bonusCash = 0;
  let extraLine = '';
  if (dest.jackpotChance && dest.jackpotReward && rng() < dest.jackpotChance) {
    bonusCash = dest.jackpotReward;
    extraLine = ` Bất ngờ gặp vận may lớn trong chuyến đi thu thêm +${formatVND(bonusCash)}!`;
  }

  return {
    ...state,
    cash: state.cash - dest.cost + bonusCash,
    totalEarned: state.totalEarned + bonusCash,
    happiness: clamp(state.happiness + dest.happinessGain),
    health: clamp(state.health + 5),
    stress: clamp(state.stress - 22),
    fame: dest.cost >= 150_000_000 ? clamp(state.fame + 6) : state.fame,
    relationships: state.relationships.map((r) =>
      (r.role === 'spouse' || r.role === 'partner' || r.role === 'child') && r.alive
        ? { ...r, relationship: clamp(r.relationship + 7) }
        : r,
    ),
    logs: pushLog(
      state.logs,
      state.age,
      `${dest.emoji} Du ngoạn "${dest.name}": ${dest.story}${extraLine}`,
      'age',
      '✈️ Du Lịch',
      rng,
    ),
    lastOutcomeToast: {
      title: `${dest.emoji} Chuyến đi tuyệt vời!`,
      text: `+${dest.happinessGain}% Hạnh phúc, Xả Stress${bonusCash > 0 ? `, Lộc chuyến đi +${formatVND(bonusCash)}` : ''}!`,
      tone: 'good',
    },
  };
}

// ======================== 3. DETAILED PLASTIC SURGERY & WELLNESS MENU ========================

export const PLASTIC_WELLNESS_MENU: {
  id: string;
  name: string;
  emoji: string;
  cost: number;
  looksGain: number;
  healthGain: number;
  karmaGain?: number;
  botchRisk: number;
}[] = [
  {
    id: 'blood_donation',
    name: 'Đi Hiến Máu Nhân Đạo Cứu Người',
    emoji: '🩸',
    cost: 0,
    looksGain: 0,
    healthGain: 2,
    karmaGain: 18,
    botchRisk: 0,
  },
  {
    id: 'acupuncture_herb',
    name: 'Châm Cứu Bấm Huyệt & Thang Thuốc Bắc Đại Bổ',
    emoji: '🌿',
    cost: 3_200_000,
    looksGain: 2,
    healthGain: 11,
    botchRisk: 0,
  },
  {
    id: 'veneers_smile',
    name: 'Bọc Răng Sứ Thẩm Mỹ Nụ Cười Tỏa Nắng',
    emoji: '😁',
    cost: 28_000_000,
    looksGain: 9,
    healthGain: 0,
    botchRisk: 0.06,
  },
  {
    id: 'korean_rhinoplasty',
    name: 'Nâng Mũi S-Line Cấu Trúc Chuẩn Hàn',
    emoji: '👃',
    cost: 45_000_000,
    looksGain: 14,
    healthGain: 0,
    botchRisk: 0.12,
  },
  {
    id: 'hair_transplant',
    name: 'Cấy Tóc Sinh Học Phục Hồi Tóc Dày Bồng Bềnh',
    emoji: '💇',
    cost: 55_000_000,
    looksGain: 13,
    healthGain: 2,
    botchRisk: 0.05,
  },
  {
    id: 'full_makeover_vip',
    name: 'Đại Phẫu Thẩm Mỹ Lột Xác Toàn Diện Hạng Sao',
    emoji: '💉',
    cost: 180_000_000,
    looksGain: 26,
    healthGain: -3,
    botchRisk: 0.18,
  },
];

export function performPlasticOrWellness(
  state: LifeState,
  itemId: string,
  rng: RNG = Math.random,
): LifeState {
  if (state.inPrison || state.age < 18) return state;
  const item = PLASTIC_WELLNESS_MENU.find((i) => i.id === itemId);
  if (!item) return state;
  if (state.cash < item.cost) {
    return {
      ...state,
      lastOutcomeToast: {
        title: 'Chưa đủ chi phí dịch vụ',
        text: `Cần ${formatVND(item.cost)} để thực hiện ${item.name}.`,
        tone: 'bad',
      },
    };
  }

  if (item.botchRisk > 0 && rng() < item.botchRisk) {
    return {
      ...state,
      cash: state.cash - item.cost,
      looks: clamp(state.looks - 14),
      health: clamp(state.health - 8),
      happiness: clamp(state.happiness - 16),
      logs: pushLog(
        state.logs,
        state.age,
        `😱 Tai nạn thẩm mỹ kiểu BitLife! Ca "${item.name}" gặp bác sĩ tay mơ làm mặt sưng lệch đơ như tượng sáp (-14% Nhan sắc)!`,
        'health',
        'Thẩm mỹ lỗi!',
        rng,
      ),
      lastOutcomeToast: {
        title: '😱 Ca Thẩm Mỹ Bị Lỗi!',
        text: 'Nhan sắc -14%! Bạn có thể kiện đòi bồi thường hoặc tới bác sĩ xịn sửa lại!',
        tone: 'bad',
      },
    };
  }

  return {
    ...state,
    cash: state.cash - item.cost,
    looks: clamp(state.looks + item.looksGain),
    health: clamp(state.health + item.healthGain),
    karma: clamp(state.karma + (item.karmaGain ?? 0)),
    happiness: clamp(state.happiness + 12),
    stress: clamp(state.stress - 10),
    logs: pushLog(
      state.logs,
      state.age,
      item.id === 'blood_donation'
        ? '🩸 Tham gia Ngày hội Hiến máu Nhân đạo cứu người, nhận giấy chứng nhận đỏ thắm kèm hộp sữa ngọt ngào (+18 Nghiệp lành)!'
        : `${item.emoji} Thực hiện "${item.name}" thành công mỹ mãn! Diện mạo & sinh lực thăng hạng rõ rệt!`,
      'health',
      undefined,
      rng,
    ),
    lastOutcomeToast: {
      title: `${item.emoji} Thành công mỹ mãn!`,
      text:
        item.id === 'blood_donation'
          ? '+18 Nghiệp lành, +12 Hạnh phúc!'
          : `+${item.looksGain}% Nhan sắc, +${Math.max(0, item.healthGain)}% Sức khỏe!`,
      tone: 'good',
    },
  };
}

// ======================== 4. BLIND DATE, ELITE MATCHMAKING & SOCIAL PARTIES ========================

export function performSocialVarietyAction(
  state: LifeState,
  action: 'blind_date' | 'elite_matchmaking' | 'family_banquet' | 'villa_pool_party',
  rng: RNG = Math.random,
): LifeState {
  if (state.inPrison || state.age < 18) return state;
  const targetGender: Gender = state.gender === 'male' ? 'female' : 'male';

  if (action === 'blind_date') {
    const hasPartner = state.relationships.some(
      (r) => (r.role === 'partner' || r.role === 'spouse') && r.alive,
    );
    if (hasPartner) {
      return {
        ...state,
        lastOutcomeToast: {
          title: 'Đang có nửa kia rồi!',
          text: 'Hãy chung thủy hoặc chia tay trước khi đi Hẹn hò Giấu mặt nhé!',
          tone: 'bad',
        },
      };
    }

    const roll = rng();
    const isSecretTycoon = roll < 0.32;
    const isHilariousCatfish = roll > 0.82;
    const blindName = generateVietnameseName(targetGender, rng);

    if (isHilariousCatfish) {
      return {
        ...state,
        happiness: clamp(state.happiness - 4),
        logs: pushLog(
          state.logs,
          state.age,
          `🎭 Đi Hẹn hò Giấu mặt (Blind Date) gặp ${blindName} — đối phương dùng app chỉnh ảnh quá đà khác xa đời thực và ăn hết 4 đĩa bít-tết rồi mượn cớ đi vệ sinh chuồn mất!`,
          'love',
          'Vỡ mộng Blind Date',
          rng,
        ),
        lastOutcomeToast: {
          title: '🎭 Vỡ mộng Hẹn hò mù!',
          text: 'Đối phương ăn sạch bàn tiệc rồi chuồn êm — đúng chuẩn hài BitLife!',
          tone: 'bad',
        },
      };
    }

    const newPartner: Person = {
      id: makeId('rel', rng),
      name: blindName,
      gender: targetGender,
      role: 'partner',
      age: Math.max(18, state.age + randInt(-4, 4, rng)),
      alive: true,
      relationship: 84,
      looks: isSecretTycoon ? randInt(82, 98, rng) : randInt(60, 88, rng),
      smarts: randInt(65, 95, rng),
      wealth: isSecretTycoon ? randInt(90, 100, rng) : randInt(45, 80, rng),
      craziness: randInt(10, 45, rng),
      occupation: isSecretTycoon ? 'Thiếu gia / Tiểu thư Tập đoàn Ngầm' : 'Kiến trúc sư Tinh tế',
      yearsKnown: 0,
    };

    return {
      ...state,
      happiness: clamp(state.happiness + 18),
      relationships: [newPartner, ...state.relationships],
      logs: pushLog(
        state.logs,
        state.age,
        isSecretTycoon
          ? `💘 Trúng số độc đắc tình trường! Buổi Hẹn hò Giấu mặt giúp bạn phải lòng ${blindName} — hóa ra là ${newPartner.occupation} cực phẩm!`
          : `💘 Buổi Hẹn hò Giấu mặt diễn ra cực kỳ ăn ý! Bạn và ${blindName} (${newPartner.occupation}) chính thức hẹn hò!`,
        'love',
        '💘 Duyên Trời Định',
        rng,
      ),
      lastOutcomeToast: {
        title: `💘 Hẹn hò cùng ${blindName}!`,
        text: isSecretTycoon ? 'Đối phương là Đại gia ngầm Tài Sắc Vẹn Toàn!' : 'Tâm đầu ý hợp ngay từ ánh nhìn đầu tiên!',
        tone: 'good',
      },
    };
  }

  if (action === 'elite_matchmaking') {
    const fee = 35_000_000;
    if (state.cash < fee) {
      return {
        ...state,
        lastOutcomeToast: { title: 'Thiếu phí Hội viên CLB VIP', text: `Cần ${formatVND(fee)}.`, tone: 'bad' },
      };
    }
    const eliteJobs = [
      'Thừa kế Tập đoàn Kim Cương',
      'Tổng Giám đốc Quỹ Đầu tư',
      'Hoa hậu / Nam vương Điện ảnh',
      'Bác sĩ Phẫu thuật Thẩm mỹ Quốc tế',
    ];
    const elitePool: DateCandidate[] = Array.from({ length: 4 }, (_, idx) => ({
      id: makeId('elite_date', rng),
      name: generateVietnameseName(targetGender, rng),
      gender: targetGender,
      age: Math.max(19, state.age + randInt(-5, 3, rng)),
      occupation: eliteJobs[idx % eliteJobs.length],
      looks: randInt(86, 99, rng),
      smarts: randInt(82, 98, rng),
      wealth: randInt(88, 100, rng),
      craziness: randInt(8, 32, rng),
      bio: 'Hồ sơ Thượng lưu đã xác thực tài sản & nhan sắc tại CLB Tinh Hoa VIP.',
    }));
    return {
      ...state,
      cash: state.cash - fee,
      dateCandidates: elitePool,
      logs: pushLog(
        state.logs,
        state.age,
        '💎 Tham gia Đêm tiệc Mai mối Thượng lưu VIP — danh sách ứng viên hẹn hò đã được làm mới bằng 4 cực phẩm Tài Sắc Hạng S!',
        'love',
        '💎 Mai Mối VIP',
        rng,
      ),
      lastOutcomeToast: {
        title: '💎 Đã lọc 4 Ứng viên Cực Phẩm!',
        text: 'Kéo lên danh sách Tìm người hẹn hò để tán tỉnh ngay!',
        tone: 'good',
      },
    };
  }

  if (action === 'family_banquet') {
    const cost = 15_000_000;
    if (state.cash < cost) {
      return {
        ...state,
        lastOutcomeToast: { title: 'Chưa đủ tiền mở tiệc', text: `Cần ${formatVND(cost)}.`, tone: 'bad' },
      };
    }
    return {
      ...state,
      cash: state.cash - cost,
      happiness: clamp(state.happiness + 15),
      karma: clamp(state.karma + 10),
      relationships: state.relationships.map((r) =>
        r.alive && r.role !== 'enemy'
          ? { ...r, relationship: clamp(r.relationship + 15) }
          : r,
      ),
      logs: pushLog(
        state.logs,
        state.age,
        '🥂 Mở Đại tiệc Sum họp Đại Gia Tộc ấm cúng — tất cả người thân nâng ly chúc tụng (+15% Tình cảm toàn gia đình)!',
        'family',
        '🥂 Sum Họp Gia Tộc',
        rng,
      ),
      lastOutcomeToast: {
        title: '🥂 Đại Gia Đình Hòa Thuận!',
        text: '+15% Độ thân thiết với toàn bộ người thân & bạn bè!',
        tone: 'good',
      },
    };
  }

  // villa_pool_party
  const cost = 45_000_000;
  if (state.cash < cost) {
    return {
      ...state,
      lastOutcomeToast: { title: 'Chưa đủ kinh phí Tiệc Bể Bơi', text: `Cần ${formatVND(cost)}.`, tone: 'bad' },
    };
  }
  const vipFriendGender: Gender = rng() < 0.5 ? 'male' : 'female';
  const vipFriend: Person = {
    id: makeId('rel', rng),
    name: generateVietnameseName(vipFriendGender, rng),
    gender: vipFriendGender,
    role: 'best_friend',
    age: Math.max(20, state.age + randInt(-5, 5, rng)),
    alive: true,
    relationship: 88,
    looks: randInt(75, 96, rng),
    smarts: randInt(75, 96, rng),
    wealth: randInt(82, 99, rng),
    craziness: randInt(20, 60, rng),
    occupation: 'Nhà Đầu tư Thiên thần',
    yearsKnown: 1,
  };

  return {
    ...state,
    cash: state.cash - cost,
    happiness: clamp(state.happiness + 20),
    fame: clamp(state.fame + 12),
    stress: clamp(state.stress - 25),
    relationships: [vipFriend, ...state.relationships],
    logs: pushLog(
      state.logs,
      state.age,
      `🎉 Tổ chức Đại tiệc Bể bơi Thượng lưu rực rỡ ánh đèn, kết thân tri kỷ với ${vipFriend.name} (${vipFriend.occupation})!`,
      'fame',
      '🎉 Tiệc Thượng Lưu',
      rng,
    ),
    lastOutcomeToast: {
      title: '🎉 Tiệc Bể Bơi Bùng Nổ!',
      text: `+12% Danh tiếng, Xả Stress & kết thân với ${vipFriend.name}!`,
      tone: 'good',
    },
  };
}

// ======================== 5. 6 DIVERSE BITLIFE CRIME CAPERS ========================

export const ADVANCED_CRIMES_CATALOG: {
  id: string;
  name: string;
  emoji: string;
  minLoot: number;
  maxLoot: number;
  baseSuccess: number;
  smartsBonus?: boolean;
  jailYears: number;
  bribe: number;
}[] = [
  {
    id: 'porch_pirate',
    name: 'Đua nóng kiện hàng Shipper để hớ hênh trước cổng biệt thự',
    emoji: '📦',
    minLoot: 1_500_000,
    maxLoot: 14_000_000,
    baseSuccess: 0.78,
    jailYears: 1,
    bribe: 8_000_000,
  },
  {
    id: 'fake_art_forgery',
    name: 'Vẽ nhái Tranh Sơn Dầu Danh họa lừa bán phòng tranh',
    emoji: '🎨',
    minLoot: 45_000_000,
    maxLoot: 165_000_000,
    baseSuccess: 0.58,
    smartsBonus: true,
    jailYears: 2,
    bribe: 45_000_000,
  },
  {
    id: 'ransom_rich_poodle',
    name: 'Dụ bắt Thú cưng quý tộc nhà Đại gia đòi tiền chuộc (BitLife Classic)',
    emoji: '🐩',
    minLoot: 60_000_000,
    maxLoot: 220_000_000,
    baseSuccess: 0.54,
    jailYears: 3,
    bribe: 65_000_000,
  },
  {
    id: 'mansion_burglary',
    name: 'Đột nhập Biệt thự ven sông lúc chủ đi nghỉ mát châu Âu',
    emoji: '🥷',
    minLoot: 110_000_000,
    maxLoot: 420_000_000,
    baseSuccess: 0.48,
    jailYears: 4,
    bribe: 110_000_000,
  },
  {
    id: 'hack_whale_wallet',
    name: 'Cài trojan rút trộm Ví Lạnh Crypto của Cá Voi ẩn danh',
    emoji: '💻',
    minLoot: 250_000_000,
    maxLoot: 1_400_000_000,
    baseSuccess: 0.36,
    smartsBonus: true,
    jailYears: 5,
    bribe: 260_000_000,
  },
  {
    id: 'smuggle_hypercar',
    name: 'Đánh đường dây nhập lậu Siêu xe trốn thuế qua cảng đêm',
    emoji: '🏎️',
    minLoot: 400_000_000,
    maxLoot: 1_850_000_000,
    baseSuccess: 0.4,
    jailYears: 6,
    bribe: 350_000_000,
  },
];

export function performAdvancedCrime(
  state: LifeState,
  crimeId: string,
  rng: RNG = Math.random,
): LifeState {
  if (state.inPrison || state.age < 15) return state;
  const crime = ADVANCED_CRIMES_CATALOG.find((c) => c.id === crimeId);
  if (!crime) return state;

  const chance =
    crime.baseSuccess + (crime.smartsBonus ? (state.smarts / 100) * 0.25 : 0);

  if (rng() < chance) {
    const loot = randInt(crime.minLoot, crime.maxLoot, rng);
    return {
      ...state,
      cash: state.cash + loot,
      totalEarned: state.totalEarned + loot,
      karma: clamp(state.karma - 16),
      happiness: clamp(state.happiness + 10),
      mafia: state.mafia
        ? { ...state.mafia, standing: clamp(state.mafia.standing + 8) }
        : null,
      logs: pushLog(
        state.logs,
        state.age,
        `${crime.emoji} Phi vụ "${crime.name}" trót lọt trong bóng đêm! Thu chiến lợi phẩm +${formatVND(loot)}!`,
        'crime',
        'Phi vụ thắng đậm',
        rng,
      ),
      lastOutcomeToast: {
        title: `${crime.emoji} Ẵm gọn +${formatVND(loot)}!`,
        text: 'Rút lui sạch bóng không để lại dấu vân tay!',
        tone: 'good',
      },
    };
  }

  return {
    ...state,
    karma: clamp(state.karma - 12),
    pendingPolice: {
      crimeName: crime.name,
      potentialYears: crime.jailYears,
      bribeAmount: crime.bribe,
    },
  };
}
