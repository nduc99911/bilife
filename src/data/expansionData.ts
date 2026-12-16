import {
  BusinessIndustryItem,
  ChallengeDef,
  CountryCatalogItem,
  HeirloomCatalogItem,
  MilitaryBranchId,
  PetCatalogItem,
} from '../types/game';

// ======================== 1. PETS & EXOTIC ANIMALS ========================

export const PET_CATALOG: PetCatalogItem[] = [
  {
    id: 'vn_yellow_dog',
    species: 'Chó Cỏ Vàng Trung Thành',
    emoji: '🐕',
    source: 'shelter',
    price: 500_000,
    annualUpkeep: 2_400_000,
    maxLifespan: 15,
    crazinessRange: [8, 35],
  },
  {
    id: 'tabby_cat',
    species: 'Mèo Mướp Bắt Chuột',
    emoji: '🐈',
    source: 'shelter',
    price: 400_000,
    annualUpkeep: 1_800_000,
    maxLifespan: 16,
    crazinessRange: [12, 45],
  },
  {
    id: 'white_bunny',
    species: 'Thỏ Trắng Mắt Hồng',
    emoji: '🐇',
    source: 'shelter',
    price: 350_000,
    annualUpkeep: 1_200_000,
    maxLifespan: 9,
    crazinessRange: [5, 22],
  },
  {
    id: 'corgi_dog',
    species: 'Corgi Chân Ngắn Mông To',
    emoji: '🐶',
    source: 'breeder',
    price: 16_000_000,
    annualUpkeep: 7_500_000,
    maxLifespan: 14,
    crazinessRange: [15, 42],
  },
  {
    id: 'british_shorthair',
    species: 'Mèo Anh Lông Ngắn Xám Xanh',
    emoji: '🐱',
    source: 'breeder',
    price: 14_000_000,
    annualUpkeep: 6_800_000,
    maxLifespan: 16,
    crazinessRange: [10, 38],
  },
  {
    id: 'macaw_parrot',
    species: 'Vẹt Đuôi Dài Nam Mỹ Biết Nói',
    emoji: '🦜',
    source: 'breeder',
    price: 28_000_000,
    annualUpkeep: 5_500_000,
    maxLifespan: 38,
    crazinessRange: [20, 58],
  },
  {
    id: 'arowana_dragonfish',
    species: 'Cá Rồng Huyết Long Phong Thủy',
    emoji: '🐉',
    source: 'exotic',
    price: 95_000_000,
    annualUpkeep: 12_000_000,
    maxLifespan: 22,
    crazinessRange: [5, 20],
  },
  {
    id: 'albino_python',
    species: 'Trăn Gấm Bạch Tạng Khổng Lồ',
    emoji: '🐍',
    source: 'exotic',
    price: 75_000_000,
    annualUpkeep: 15_000_000,
    maxLifespan: 24,
    crazinessRange: [45, 88],
    illegalRisk: 0.16,
  },
  {
    id: 'savannah_lynx',
    species: 'Linh Miêu Thảo Nguyên Hoang Dã',
    emoji: '🐆',
    source: 'exotic',
    price: 240_000_000,
    annualUpkeep: 28_000_000,
    maxLifespan: 18,
    crazinessRange: [55, 95],
    illegalRisk: 0.25,
  },
  {
    id: 'husky_derp',
    species: 'Chó Husky Ngáo Tuyết Biết Hú Cãi Chủ',
    emoji: '🐺',
    source: 'breeder',
    price: 18_500_000,
    annualUpkeep: 8_200_000,
    maxLifespan: 14,
    crazinessRange: [40, 82],
  },
  {
    id: 'koi_kohaku',
    species: 'Cá Koi Kohaku Nhật Bản Phẩm Chất Vô Địch',
    emoji: '🎏',
    source: 'breeder',
    price: 145_000_000,
    annualUpkeep: 14_000_000,
    maxLifespan: 35,
    crazinessRange: [2, 15],
  },
  {
    id: 'capuchin_monkey',
    species: 'Khỉ Mũ Nam Mỹ Tinh Nghịch Biết Pha Trò',
    emoji: '🐒',
    source: 'exotic',
    price: 110_000_000,
    annualUpkeep: 16_000_000,
    maxLifespan: 26,
    crazinessRange: [35, 78],
  },
  {
    id: 'arabian_stallion',
    species: 'Tuấn Mã Đua Thuần Chủng Ả Rập',
    emoji: '🐎',
    source: 'breeder',
    price: 680_000_000,
    annualUpkeep: 65_000_000,
    maxLifespan: 28,
    crazinessRange: [20, 55],
  },
  {
    id: 'golden_eagle',
    species: 'Đại Bàng Hoàng Kim Săn Mồi Thảo Nguyên',
    emoji: '🦅',
    source: 'exotic',
    price: 390_000_000,
    annualUpkeep: 32_000_000,
    maxLifespan: 30,
    crazinessRange: [45, 85],
    illegalRisk: 0.2,
  },
  {
    id: 'white_lion',
    species: 'Sư Tử Trắng Hoàng Gia Nam Phi',
    emoji: '🦁',
    source: 'exotic',
    price: 1_850_000_000,
    annualUpkeep: 140_000_000,
    maxLifespan: 20,
    crazinessRange: [65, 98],
    illegalRisk: 0.3,
  },
];

export const DEFAULT_PET_NAMES: string[] = [
  'Vàng',
  'Mực',
  'Miu',
  'Bông',
  'Lu',
  'Đậu Đậu',
  'Bơ',
  'Mochi',
  'Sấm',
  'Đại Vương',
  'Cà Phê',
  'Phú Quý',
];

// ======================== 2. BUSINESS / CEO EXPANSION ========================

export const BUSINESS_INDUSTRIES: BusinessIndustryItem[] = [
  {
    id: 'boba_coffee',
    name: 'Chuỗi Trà Sữa & Cà Phê Đặc Sản',
    emoji: '🧋',
    startupCapital: 250_000_000,
    branchCost: 160_000_000,
    baseRevenuePerBranch: 420_000_000,
    operatingCostPerBranch: 270_000_000,
    volatility: 0.18,
  },
  {
    id: 'local_fashion',
    name: 'Thương Hiệu Thời Trang Local Brand',
    emoji: '👕',
    startupCapital: 600_000_000,
    branchCost: 350_000_000,
    baseRevenuePerBranch: 920_000_000,
    operatingCostPerBranch: 580_000_000,
    volatility: 0.24,
  },
  {
    id: 'ai_game_studio',
    name: 'Studio Phần Mềm & Trò Chơi AI',
    emoji: '🕹️',
    startupCapital: 1_500_000_000,
    branchCost: 900_000_000,
    baseRevenuePerBranch: 2_350_000_000,
    operatingCostPerBranch: 1_350_000_000,
    volatility: 0.3,
  },
  {
    id: 'pharma_cosmetics',
    name: 'Nhà Máy Dược Mỹ Phẩm Sinh Học',
    emoji: '🧪',
    startupCapital: 4_500_000_000,
    branchCost: 2_400_000_000,
    baseRevenuePerBranch: 6_200_000_000,
    operatingCostPerBranch: 3_750_000_000,
    volatility: 0.2,
  },
  {
    id: 'ev_semiconductor',
    name: 'Tập Đoàn Xe Điện & Chip Bán Dẫn',
    emoji: '⚡',
    startupCapital: 18_000_000_000,
    branchCost: 9_500_000_000,
    baseRevenuePerBranch: 24_000_000_000,
    operatingCostPerBranch: 14_200_000_000,
    volatility: 0.32,
  },
  {
    id: 'retail_supermarket',
    name: 'Chuỗi Đại Siêu Thị & Logistics Toàn Quốc',
    emoji: '🛒',
    startupCapital: 8_500_000_000,
    branchCost: 4_200_000_000,
    baseRevenuePerBranch: 11_400_000_000,
    operatingCostPerBranch: 7_100_000_000,
    volatility: 0.16,
  },
  {
    id: 'private_hospital_chain',
    name: 'Hệ Thống Bệnh Viện Đa Khoa & Thẩm Mỹ Quốc Tế',
    emoji: '🏥',
    startupCapital: 14_000_000_000,
    branchCost: 7_500_000_000,
    baseRevenuePerBranch: 18_800_000_000,
    operatingCostPerBranch: 10_900_000_000,
    volatility: 0.15,
  },
  {
    id: 'private_airline',
    name: 'Hãng Hàng Không Tư Nhân Xuyên Á',
    emoji: '✈️',
    startupCapital: 48_000_000_000,
    branchCost: 22_000_000_000,
    baseRevenuePerBranch: 62_000_000_000,
    operatingCostPerBranch: 39_000_000_000,
    volatility: 0.34,
  },
  {
    id: 'megacity_developer',
    name: 'Tập Đoàn Đại Đô Thị & Tổ Hợp Nghỉ Dưỡng Tỷ Đô',
    emoji: '🏙️',
    startupCapital: 85_000_000_000,
    branchCost: 40_000_000_000,
    baseRevenuePerBranch: 115_000_000_000,
    operatingCostPerBranch: 66_000_000_000,
    volatility: 0.28,
  },
];

// ======================== 3. ATTIC HEIRLOOMS (KỶ VẬT GIA BẢO) ========================

export const HEIRLOOM_CATALOG: HeirloomCatalogItem[] = [
  {
    id: 'honeycomb_sandals',
    name: 'Đôi Dép Tổ Ong Huyền Thoại 100 Lỗ',
    emoji: '🩴',
    rarity: 'common',
    baseValue: 45_000,
    appreciationRate: 0.01,
    lore: 'Vũ khí tối thượng của các bà mẹ Việt Nam thập niên 90.',
  },
  {
    id: 'rang_dong_thermos',
    name: 'Phích Nước Rạng Đông Vỏ Thiếc 1988',
    emoji: '🫖',
    rarity: 'common',
    baseValue: 550_000,
    appreciationRate: 0.03,
    lore: 'Giữ nước sôi pha trà mạn qua ba thế hệ vẫn chưa hỏng gioăng.',
  },
  {
    id: 'cassette_sony',
    name: 'Đài Cassette Sony Hai Hộc Băng Cổ',
    emoji: '📻',
    rarity: 'common',
    baseValue: 2_200_000,
    appreciationRate: 0.04,
    lore: 'Từng phát vang những bản nhạc Làn Sóng Xanh đời đầu khắp xóm.',
  },
  {
    id: 'soviet_frog_fan',
    name: 'Quạt Con Cóc Liên Xô Cánh Đồng',
    emoji: '🪭',
    rarity: 'rare',
    baseValue: 6_800_000,
    appreciationRate: 0.06,
    lore: 'Chạy êm ru suốt 40 mùa hè, giới sưu tầm đồ bao cấp săn lùng ráo riết.',
  },
  {
    id: 'poljot_gold_watch',
    name: 'Đồng Hồ Cơ Poljot Mạ Vàng 23 Chân Kính',
    emoji: '⌚',
    rarity: 'rare',
    baseValue: 32_000_000,
    appreciationRate: 0.07,
    lore: 'Kỷ vật danh giá thời ông nội đi chuyên gia nước ngoài mang về.',
  },
  {
    id: 'honda_cub_81',
    name: 'Xe Honda Super Cub 81 Kim Vàng Giọt Lệ Zin',
    emoji: '🛵',
    rarity: 'rare',
    baseValue: 95_000_000,
    appreciationRate: 0.08,
    lore: 'Ngày xưa giá trị ngang cả căn nhà mặt phố, máy nổ thì thầm.',
  },
  {
    id: 'chu_dau_ceramic',
    name: 'Bình Gốm Hoa Lam Chu Đậu Thế Kỷ XV',
    emoji: '🏺',
    rarity: 'epic',
    baseValue: 420_000_000,
    appreciationRate: 0.1,
    lore: 'Cổ vật men ngọc tinh xảo từng theo thương thuyền trên Con đường Tơ lụa.',
  },
  {
    id: 'indochine_lacquer',
    name: 'Bức Sơn Mài Mỹ Thuật Đông Dương Thất Truyền',
    emoji: '🖼️',
    rarity: 'epic',
    baseValue: 2_600_000_000,
    appreciationRate: 0.12,
    lore: 'Chữ ký danh họa khóa đầu nằm ẩn dưới lớp bụi gác mái suốt gần thế kỷ!',
  },
  {
    id: 'nguyen_dynasty_jade_seal',
    name: 'Ngọc Tỷ Hoàng Kim Truyền Quốc Bảo Vật',
    emoji: '👑',
    rarity: 'mythic',
    baseValue: 38_000_000_000,
    appreciationRate: 0.15,
    lore: 'Quốc bảo vô giá ngàn năm có một — chấn động giới khảo cổ toàn cầu!',
  },
];

// ======================== 4. MILITARY & MAFIA ========================

export const MILITARY_BRANCHES: Record<
  MilitaryBranchId,
  { id: MilitaryBranchId; name: string; emoji: string; bonusPay: number }
> = {
  army: { id: 'army', name: 'Lục Quân Bộ Binh', emoji: '🪖', bonusPay: 1.0 },
  navy: { id: 'navy', name: 'Hải Quân Vùng Biển Đảo', emoji: '⚓', bonusPay: 1.12 },
  airforce: { id: 'airforce', name: 'Phòng Không - Không Quân', emoji: '✈️', bonusPay: 1.18 },
  special_forces: { id: 'special_forces', name: 'Đặc Công Tinh Nhuệ', emoji: '🎖️', bonusPay: 1.25 },
};

export const MILITARY_RANKS: { title: string; baseSalary: number; minYears: number }[] = [
  { title: 'Binh nhất Chiến sĩ', baseSalary: 96_000_000, minYears: 2 },
  { title: 'Trung sĩ Tiểu đội trưởng', baseSalary: 156_000_000, minYears: 2 },
  { title: 'Thiếu úy Trung đội trưởng', baseSalary: 240_000_000, minYears: 3 },
  { title: 'Thiếu tá Tiểu đoàn trưởng', baseSalary: 390_000_000, minYears: 4 },
  { title: 'Đại tá Tư lệnh Lữ đoàn', baseSalary: 640_000_000, minYears: 5 },
  { title: 'Thượng tướng Tư lệnh Quân khu', baseSalary: 1_150_000_000, minYears: 99 },
];

export const MAFIA_RANKS: { title: string; minStanding: number; sharePct: number }[] = [
  { title: 'Đàn em Chạy việc', minStanding: 0, sharePct: 0.35 },
  { title: 'Đao phủ Thu họ', minStanding: 45, sharePct: 0.5 },
  { title: 'Phó Bang chủ Đường phố', minStanding: 75, sharePct: 0.72 },
  { title: 'Ông Trùm Hắc Long (Bố Già)', minStanding: 94, sharePct: 1.0 },
];

// ======================== 5. SCHOOL CLUBS, MARTIAL ARTS & COUNTRIES ========================

export const SCHOOL_CLUBS: {
  id: string;
  name: string;
  emoji: string;
  statKey: 'smarts' | 'health' | 'looks' | 'fame';
  desc: string;
}[] = [
  {
    id: 'robotics',
    name: 'CLB Lập trình & Robotics',
    emoji: '🤖',
    statKey: 'smarts',
    desc: '+Trí tuệ mỗi năm, lợi thế vào ngành CNTT',
  },
  {
    id: 'football',
    name: 'Đội Tuyển Bóng đá Trường',
    emoji: '⚽',
    statKey: 'health',
    desc: '+Sức khỏe & Nhan sắc, nổi bật toàn trường',
  },
  {
    id: 'music_drama',
    name: 'Đội Văn nghệ & Kịch nói',
    emoji: '🎭',
    statKey: 'fame',
    desc: '+Nhan sắc & mầm mống Danh tiếng nghệ thuật',
  },
  {
    id: 'debate',
    name: 'CLB Tranh biện & Hùng biện',
    emoji: '🎙️',
    statKey: 'smarts',
    desc: '+Trí tuệ & Khả năng phỏng vấn xin việc',
  },
];

export const MARTIAL_ARTS_BELTS: {
  level: number;
  name: string;
  cost: number;
  powerBonus: number;
}[] = [
  { level: 1, name: 'Vovinam Lam Đai Tự Vệ', cost: 2_500_000, powerBonus: 15 },
  { level: 2, name: 'Vovinam Hoàng Đai Công Phá', cost: 6_000_000, powerBonus: 35 },
  { level: 3, name: 'Hồng Đai Cao Thủ Song Đấu', cost: 14_000_000, powerBonus: 60 },
  { level: 4, name: 'Bạch Đai Chưởng Môn Tuyệt Kỹ', cost: 30_000_000, powerBonus: 90 },
];

export const COUNTRIES_CATALOG: CountryCatalogItem[] = [
  {
    id: 'vn',
    name: 'Việt Nam',
    flag: '🇻🇳',
    salaryMultiplier: 1.0,
    livingCostAnnual: 0,
    visaFee: 5_000_000,
    minNetWorth: 0,
    cleanRecordRequired: false,
  },
  {
    id: 'jp',
    name: 'Nhật Bản (Tokyo)',
    flag: '🇯🇵',
    salaryMultiplier: 2.1,
    livingCostAnnual: 95_000_000,
    visaFee: 45_000_000,
    minNetWorth: 200_000_000,
    cleanRecordRequired: true,
  },
  {
    id: 'kr',
    name: 'Hàn Quốc (Seoul)',
    flag: '🇰🇷',
    salaryMultiplier: 1.95,
    livingCostAnnual: 85_000_000,
    visaFee: 40_000_000,
    minNetWorth: 180_000_000,
    cleanRecordRequired: true,
  },
  {
    id: 'au',
    name: 'Úc (Melbourne)',
    flag: '🇦🇺',
    salaryMultiplier: 2.45,
    livingCostAnnual: 135_000_000,
    visaFee: 85_000_000,
    minNetWorth: 500_000_000,
    cleanRecordRequired: true,
  },
  {
    id: 'us',
    name: 'Hoa Kỳ (California)',
    flag: '🇺🇸',
    salaryMultiplier: 2.85,
    livingCostAnnual: 185_000_000,
    visaFee: 140_000_000,
    minNetWorth: 1_200_000_000,
    cleanRecordRequired: true,
  },
  {
    id: 'ch',
    name: 'Thụy Sĩ (Zurich)',
    flag: '🇨🇭',
    salaryMultiplier: 3.3,
    livingCostAnnual: 240_000_000,
    visaFee: 220_000_000,
    minNetWorth: 3_000_000_000,
    cleanRecordRequired: true,
  },
];

export const DRIVER_TEST_QUESTIONS: {
  prompt: string;
  options: string[];
  correctIndex: number;
}[] = [
  {
    prompt: 'Khi đến giao lộ có đèn vàng nhấp nháy liên tục, người lái xe phải làm gì?',
    options: [
      'Đạp lút ga vượt thật nhanh qua ngã tư',
      'Giảm tốc độ, chú ý quan sát và nhường đường cho người đi bộ',
      'Dừng hẳn xe tắt máy đứng chờ tới sáng',
    ],
    correctIndex: 1,
  },
  {
    prompt: 'Nồng độ cồn cho phép trong hơi thở khi điều khiển xe máy / ô tô tại Việt Nam là bao nhiêu?',
    options: [
      'Tuyệt đối bằng 0 (Đã uống rượu bia — Không lái xe)',
      'Uống dưới 2 lon bia vẫn được lái bình thường',
      'Chỉ phạt ban ngày, sau 10h tối miễn kiểm tra',
    ],
    correctIndex: 0,
  },
  {
    prompt: 'Trong vòng xuyến có báo hiệu đi theo vòng xuyến, bạn phải nhường đường cho xe từ hướng nào?',
    options: [
      'Nhường đường cho xe đến từ bên trái (đang ở trong vòng xuyến)',
      'Xe nào bấm còi to hơn thì được đi trước',
      'Luôn lao thẳng cắt ngang tâm vòng xuyến',
    ],
    correctIndex: 0,
  },
];

// ======================== 6. BITLIFE TROPHY CHALLENGES ========================

export const LIFE_CHALLENGES: ChallengeDef[] = [
  {
    id: 'rags_to_riches',
    title: 'Tay Trắng Thành Đại Gia',
    emoji: '💎',
    description: 'Đi lên từ Hộ nghèo vượt khó thành tỷ phú trong sạch.',
    steps: [
      'Xuất thân Hộ nghèo vượt khó',
      'Không có bất kỳ án tích hình sự nào (Án tích = 0)',
      'Tổng tài sản ròng cán mốc >= 20 tỷ ₫',
    ],
  },
  {
    id: 'crimson_dragon_boss',
    title: 'Ông Trùm Hắc Long',
    emoji: '🐉',
    description: 'Thống lĩnh thế giới ngầm và không song sắt nào giữ nổi chân bạn.',
    steps: [
      'Gia nhập Băng Hắc Long',
      'Leo lên vị trí cao nhất: Ông Trùm Hắc Long (Bố Già)',
      'Vượt ngục thành công ít nhất 1 lần',
    ],
  },
  {
    id: 'unicorn_founder',
    title: 'Bàn Tay Vàng Khởi Nghiệp',
    emoji: '🦄',
    description: 'Xây dựng chuỗi doanh nghiệp hùng mạnh và thương vụ M&A bạc tỷ.',
    steps: [
      'Sáng lập công ty riêng và mở rộng >= 4 chi nhánh (hoặc thương vụ bán > 10 tỷ ₫)',
      'Chốt thương vụ bán công ty (M&A Exit) thu về >= 10 tỷ ₫',
    ],
  },
  {
    id: 'national_idol',
    title: 'Huyền Thoại Hào Quang',
    emoji: '🌟',
    description: 'Phủ sóng toàn cõi mạng xã hội và xuất bản hồi ký để đời.',
    steps: [
      'Đạt Danh tiếng >= 90%',
      'Sở hữu >= 1.000.000 người theo dõi Mạng xã hội',
      'Xuất bản ít nhất 1 cuốn sách Hồi ký',
    ],
  },
  {
    id: 'dynasty_collector',
    title: 'Danh Gia Vọng Tộc',
    emoji: '🏺',
    description: 'Gia tộc trường tồn nhiều đời cùng bộ sưu tập gia bảo quý hiếm.',
    steps: [
      'Truyền đời gia tộc tới Đời thứ 2 trở lên (hoặc thọ >= 90 tuổi)',
      'Sưu tầm trong kho ít nhất 2 Kỷ vật Gia bảo từ gác xép',
    ],
  },
];
