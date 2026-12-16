export const JEWELRY_CATALOG: {
  id: string;
  name: string;
  emoji: string;
  price: number;
  isFake: boolean;
  carats: number;
}[] = [
  {
    id: 'fake_glass_ring',
    name: 'Nhẫn Thủy Tinh Giả Kim Cương Lấp Lánh',
    emoji: '💍',
    price: 850_000,
    isFake: true,
    carats: 3,
  },
  {
    id: 'diamond_1ct',
    name: 'Nhẫn Cầu Hôn Kim Cương Tinh Khiết 1.5 Carat',
    emoji: '💎',
    price: 68_000_000,
    isFake: false,
    carats: 1.5,
  },
  {
    id: 'ruby_royal_necklace',
    name: 'Dây Chuyền Hồng Ngọc Hoàng Gia Miến Điện',
    emoji: '📿',
    price: 580_000_000,
    isFake: false,
    carats: 8,
  },
  {
    id: 'eternal_blue_diamond',
    name: 'Tuyệt Tác Kim Cương Xanh Vĩnh Cửu 18 Carat',
    emoji: '💠',
    price: 19_500_000_000,
    isFake: false,
    carats: 18,
  },
];

export const HAUNTED_PROPERTIES_CATALOG: {
  id: string;
  name: string;
  emoji: string;
  ghostName: string;
  discountedPrice: number;
  hauntLevel: number;
}[] = [
  {
    id: 'dalat_pine_villa',
    name: 'Biệt Thự Cổ Đồi Thông Đà Lạt Bỏ Hoang',
    emoji: '🏚️',
    ghostName: 'Hồn ma Tiểu thư Áo trắng thập niên 1930',
    discountedPrice: 1_900_000_000,
    hauntLevel: 72,
  },
  {
    id: 'colonial_mansion',
    name: 'Dinh Thự Kiến Trúc Pháp Cổ Cuối Phố Cũ',
    emoji: '🕯️',
    ghostName: 'Bóng đen Quan Thượng thư giữ ấn cổ',
    discountedPrice: 5_400_000_000,
    hauntLevel: 85,
  },
  {
    id: 'phantom_hotel',
    name: 'Khách Sạn Đỉnh Đèo Sương Mù Bí Ẩn',
    emoji: '🏰',
    ghostName: 'Đoàn lữ khách đêm trăng máu',
    discountedPrice: 12_800_000_000,
    hauntLevel: 94,
  },
];

export const PRIVATE_ISLANDS_CATALOG: {
  id: string;
  name: string;
  emoji: string;
  price: number;
  resortBuildCost: number;
  annualResortIncome: number;
}[] = [
  {
    id: 'phuquoc_coral_isle',
    name: 'Đảo San Hô Biệt Lập Nam Phú Quốc',
    emoji: '🏝️',
    price: 36_000_000_000,
    resortBuildCost: 14_000_000_000,
    annualResortIncome: 5_800_000_000,
  },
  {
    id: 'nha_trang_pearl_isle',
    name: 'Đảo Ngọc Yến Sào Vịnh Nha Trang',
    emoji: '🌴',
    price: 78_000_000_000,
    resortBuildCost: 28_000_000_000,
    annualResortIncome: 12_500_000_000,
  },
  {
    id: 'maldives_paradise_atoll',
    name: 'Quần Đảo Thiên Đường Tư Nhân Ấn Độ Dương',
    emoji: '🌊',
    price: 240_000_000_000,
    resortBuildCost: 80_000_000_000,
    annualResortIncome: 38_000_000_000,
  },
];

export const RACING_CIRCUITS: {
  id: string;
  name: string;
  emoji: string;
  entryFee: number;
  prizePool: number;
  minTuning: number;
}[] = [
  {
    id: 'dai_nam_track',
    name: 'Giải Đua Đường Trường Đại Nam Circuit',
    emoji: '🏁',
    entryFee: 25_000_000,
    prizePool: 160_000_000,
    minTuning: 1,
  },
  {
    id: 'asia_gt_cup',
    name: 'Chặng Đua Siêu Xe Châu Á GT Championship',
    emoji: '🏎️',
    entryFee: 120_000_000,
    prizePool: 850_000_000,
    minTuning: 3,
  },
  {
    id: 'f1_world_gp',
    name: 'Giải Đua Công Thức 1 World Grand Prix',
    emoji: '🏆',
    entryFee: 500_000_000,
    prizePool: 4_500_000_000,
    minTuning: 4,
  },
];

export const STREET_HUSTLES: {
  id: string;
  name: string;
  emoji: string;
  payRange: [number, number];
  policeRisk: number;
}[] = [
  {
    id: 'acoustic_busking',
    name: 'Ôm Đàn Guitar Hát Rong Phố Đi Bộ',
    emoji: '🎸',
    payRange: [1_200_000, 9_500_000],
    policeRisk: 0,
  },
  {
    id: 'silver_statue',
    name: 'Hóa Trang Tượng Đồng Sống Giữa Quảng Trường',
    emoji: '🗿',
    payRange: [2_000_000, 12_000_000],
    policeRisk: 0,
  },
  {
    id: 'three_cup_trick',
    name: 'Bày Sòng Tráo 3 Ly Đỏ Đen Vỉa Hè',
    emoji: '🥤',
    payRange: [8_000_000, 42_000_000],
    policeRisk: 0.24,
  },
];
