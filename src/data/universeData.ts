import { DietId, GradDegreeId, ProSportId } from '../types/universe';

// ======================== 1. ROYALTY ========================

export const ROYAL_TIERS: {
  titleMale: string;
  titleFemale: string;
  annualStipend: number;
}[] = [
  { titleMale: 'Bá Tước Hoàng Gia', titleFemale: 'Nữ Bá Tước Hoàng Gia', annualStipend: 450_000_000 },
  { titleMale: 'Quận Vương Điện Hạ', titleFemale: 'Quận Chúa Điện Hạ', annualStipend: 1_200_000_000 },
  { titleMale: 'Hoàng Thái Tử', titleFemale: 'Hoàng Thái Nữ', annualStipend: 3_500_000_000 },
  { titleMale: 'Quốc Vương Bệ Hạ', titleFemale: 'Nữ Hoàng Bệ Hạ', annualStipend: 9_800_000_000 },
];

// ======================== 2. POLITICIAN OFFICES ========================

export const POLITICAL_OFFICES_CATALOG: {
  tierIndex: number;
  title: string;
  emoji: string;
  campaignCost: number;
  annualSalary: number;
  termLength: number;
  minAge: number;
  minSmarts: number;
}[] = [
  {
    tierIndex: 0,
    title: 'Thị Trưởng Thành Phố',
    emoji: '🏛️',
    campaignCost: 80_000_000,
    annualSalary: 260_000_000,
    termLength: 4,
    minAge: 23,
    minSmarts: 55,
  },
  {
    tierIndex: 1,
    title: 'Thống Đốc Vùng Đô Thị',
    emoji: '🏙️',
    campaignCost: 450_000_000,
    annualSalary: 580_000_000,
    termLength: 4,
    minAge: 28,
    minSmarts: 65,
  },
  {
    tierIndex: 2,
    title: 'Nghị Sĩ Quốc Hội',
    emoji: '⚖️',
    campaignCost: 1_800_000_000,
    annualSalary: 950_000_000,
    termLength: 5,
    minAge: 30,
    minSmarts: 74,
  },
  {
    tierIndex: 3,
    title: 'Tổng Thống Quốc Gia',
    emoji: '🦅',
    campaignCost: 8_500_000_000,
    annualSalary: 2_600_000_000,
    termLength: 5,
    minAge: 35,
    minSmarts: 82,
  },
];

// ======================== 3. PRO ATHLETE LEAGUES ========================

export const PRO_SPORTS_CATALOG: Record<
  ProSportId,
  {
    id: ProSportId;
    name: string;
    emoji: string;
    clubs: string[];
    baseSalary: number;
    peakSalary: number;
  }
> = {
  football: {
    id: 'football',
    name: 'Tuyển Thủ Bóng Đá Chuyên Nghiệp',
    emoji: '⚽',
    clubs: ['CLB Hà Nội T&T', 'Thể Công Viettel', 'Sài Gòn United', 'Real Madrid FC'],
    baseSalary: 480_000_000,
    peakSalary: 8_500_000_000,
  },
  basketball: {
    id: 'basketball',
    name: 'Ngôi Sao Bóng Rổ Nhà Nghề',
    emoji: '🏀',
    clubs: ['Saigon Heat', 'Hanoi Buffaloes', 'Danang Dragons', 'Golden State Warriors'],
    baseSalary: 420_000_000,
    peakSalary: 9_200_000_000,
  },
  mma: {
    id: 'mma',
    name: 'Võ Sĩ Lồng Bát Giác MMA',
    emoji: '🥊',
    clubs: ['Saigon Fight Club', 'ONE Championship Asia', 'UFC Apex'],
    baseSalary: 380_000_000,
    peakSalary: 7_400_000_000,
  },
  tennis: {
    id: 'tennis',
    name: 'Tay Vợt Quần Vợt ATP/WTA',
    emoji: '🎾',
    clubs: ['Đội Tuyển Quốc Gia', 'ATP Masters Tour', 'Grand Slam Elite'],
    baseSalary: 400_000_000,
    peakSalary: 8_000_000_000,
  },
};

// ======================== 4. MUSIC, ACTOR, MODEL & ASTRONAUT ========================

export const MUSIC_GENRES = [
  'Pop Ballad Chữa Lành',
  'Rap / Hip-Hop Đường Phố',
  'Vinahouse Sôi Động',
  'Indie R&B Đương Đại',
  'Rock Giao Hưởng',
];

export const FILM_ROLES = [
  { title: 'Phim Truyền Hình Giờ Vàng', basePay: 350_000_000, minSkill: 45 },
  { title: 'Phim Điện Ảnh Phòng Vé Trăm Tỷ', basePay: 1_450_000_000, minSkill: 68 },
  { title: 'Bom Tấn Hollywood Xuyên Quốc Gia', basePay: 6_800_000_000, minSkill: 86 },
];

export const SPACE_MISSIONS = [
  { id: 'iss_dock', name: 'Ghép nối Trạm Vũ Trụ Quốc Tế ISS', reward: 550_000_000, risk: 0.06 },
  { id: 'lunar_base', name: 'Thám hiểm Miệng Hố Cực Nam Mặt Trăng', reward: 1_800_000_000, risk: 0.12 },
  { id: 'mars_colony', name: 'Đổ bộ Sao Hỏa Thu Thập Khoáng Sản Hiếm', reward: 5_200_000_000, risk: 0.2 },
  { id: 'asteroid_deflect', name: 'Chệch Hướng Tiểu Hành Tinh Cứu Trái Đất', reward: 14_000_000_000, risk: 0.26 },
];

// ======================== 5. GRADUATE SCHOOLS ========================

export const GRAD_SCHOOLS_CATALOG: Record<
  GradDegreeId,
  { id: GradDegreeId; name: string; emoji: string; cost: number; minSmarts: number; salaryBoostPct: number }
> = {
  mba: {
    id: 'mba',
    name: 'Thạc Sĩ Quản Trị Kinh Doanh (MBA)',
    emoji: '📊',
    cost: 140_000_000,
    minSmarts: 70,
    salaryBoostPct: 45,
  },
  med_school: {
    id: 'med_school',
    name: 'Bác Sĩ Chuyên Khoa II / Tiến Sĩ Y Học',
    emoji: '🧬',
    cost: 180_000_000,
    minSmarts: 82,
    salaryBoostPct: 65,
  },
  law_school: {
    id: 'law_school',
    name: 'Học Viện Tư Pháp Cao Cấp (LL.M)',
    emoji: '⚖️',
    cost: 130_000_000,
    minSmarts: 75,
    salaryBoostPct: 50,
  },
};

// ======================== 6. ZOO ANIMALS, BLACK MARKET & LUXURY CRAFTS ========================

export const ZOO_EXHIBITS_CATALOG: {
  id: string;
  name: string;
  emoji: string;
  cost: number;
  rarityBoost: number;
}[] = [
  { id: 'peacock', name: 'Công Xanh Đông Dương Xòe Đuôi', emoji: '🦚', cost: 85_000_000, rarityBoost: 10 },
  { id: 'capybara', name: 'Bộ Trưởng Ngoại Giao Capybara', emoji: '🦫', cost: 220_000_000, rarityBoost: 22 },
  { id: 'bengal_tiger', name: 'Hổ Trắng Bengal Chúa Sơn Lâm', emoji: '🐅', cost: 950_000_000, rarityBoost: 45 },
  { id: 'giant_panda', name: 'Gấu Trúc Khổng Lồ Quốc Bảo', emoji: '🐼', cost: 3_800_000_000, rarityBoost: 85 },
  { id: 'komodo_dragon', name: 'Rồng Komodo Tiền Sử', emoji: '🦎', cost: 1_400_000_000, rarityBoost: 55 },
];

export const BLACK_MARKET_LOTS: {
  id: string;
  title: string;
  emoji: string;
  cost: number;
  realValueRange: [number, number];
  fakeProb: number;
  policeStingProb: number;
}[] = [
  {
    id: 'antique_chest',
    title: 'Rương Gỗ Trục Vớt Tàu Đắm Biển Đông',
    emoji: '🧰',
    cost: 90_000_000,
    realValueRange: [180_000_000, 650_000_000],
    fakeProb: 0.25,
    policeStingProb: 0.1,
  },
  {
    id: 'stolen_painting',
    title: 'Tranh Sơn Dầu Không Rõ Nguồn Gốc Từ Châu Âu',
    emoji: '🖼️',
    cost: 450_000_000,
    realValueRange: [950_000_000, 3_600_000_000],
    fakeProb: 0.22,
    policeStingProb: 0.16,
  },
  {
    id: 'imperial_sword',
    title: 'Bảo Kiếm Khảm Ngọc Hoàng Cung Thất Lạc',
    emoji: '⚔️',
    cost: 1_800_000_000,
    realValueRange: [4_200_000_000, 16_000_000_000],
    fakeProb: 0.18,
    policeStingProb: 0.2,
  },
];

export const LUXURY_CRAFTS_CATALOG: {
  id: string;
  name: string;
  kind: 'yacht' | 'aircraft';
  emoji: string;
  price: number;
  annualMaint: number;
  fameBoost: number;
}[] = [
  {
    id: 'halong_speedboat',
    name: 'Ca Nô Cao Tốc Du Ngoạn Vịnh',
    kind: 'yacht',
    emoji: '🚤',
    price: 2_400_000_000,
    annualMaint: 120_000_000,
    fameBoost: 5,
  },
  {
    id: 'azimut_superyacht',
    name: 'Siêu Du Thuyền 3 Tầng Azimut Grande',
    kind: 'yacht',
    emoji: '🛥️',
    price: 42_000_000_000,
    annualMaint: 1_800_000_000,
    fameBoost: 16,
  },
  {
    id: 'bell_helicopter',
    name: 'Trực Thăng Cá Nhân Đậu Sân Thượng',
    kind: 'aircraft',
    emoji: '🚁',
    price: 26_000_000_000,
    annualMaint: 1_100_000_000,
    fameBoost: 14,
  },
  {
    id: 'gulfstream_jet',
    name: 'Chuyên Cơ Phản Lực Gulfstream G650ER',
    kind: 'aircraft',
    emoji: '🛩️',
    price: 165_000_000_000,
    annualMaint: 6_500_000_000,
    fameBoost: 25,
  },
];

// ======================== 7. DIETS ========================

export const DIETS_CATALOG: Record<
  DietId,
  { id: DietId; name: string; emoji: string; annualCost: number; healthDelta: number; looksDelta: number; happyDelta: number }
> = {
  none: {
    id: 'none',
    name: 'Ăn uống bình thường (Cơm nhà)',
    emoji: '🍚',
    annualCost: 0,
    healthDelta: 0,
    looksDelta: 0,
    happyDelta: 0,
  },
  mediterranean: {
    id: 'mediterranean',
    name: 'Thực đơn Địa Trung Hải & Cá hồi Hữu cơ',
    emoji: '🥗',
    annualCost: 24_000_000,
    healthDelta: 5,
    looksDelta: 3,
    happyDelta: 1,
  },
  keto: {
    id: 'keto',
    name: 'Eat Clean Keto Siết Cơ Giảm Mỡ',
    emoji: '🥑',
    annualCost: 18_000_000,
    healthDelta: 3,
    looksDelta: 5,
    happyDelta: -2,
  },
  vegan: {
    id: 'vegan',
    name: 'Thuần Chay Thanh Tịnh Dưỡng Sinh',
    emoji: '🥬',
    annualCost: 10_000_000,
    healthDelta: 4,
    looksDelta: 1,
    happyDelta: 1,
  },
  fast_food: {
    id: 'fast_food',
    name: 'Trà Sữa Full Topping & Gà Rán Đêm',
    emoji: '🍔',
    annualCost: 12_000_000,
    healthDelta: -7,
    looksDelta: -4,
    happyDelta: 8,
  },
};
