import {
  CareerTrack,
  DegreeMajorId,
  FamilyWealthId,
  Gender,
  Illness,
  InvestmentMarket,
  PartTimeGig,
  PropertyCatalogItem,
  RibbonId,
  RibbonInfo,
  TalentId,
  VehicleCatalogItem,
} from '../types/game';

export const VIETNAM_CITIES: string[] = [
  'Hà Nội',
  'TP. Hồ Chí Minh',
  'Đà Nẵng',
  'Hải Phòng',
  'Cần Thơ',
  'Đà Lạt',
  'Huế',
  'Quảng Ninh',
];

export const SURNAMES: string[] = [
  'Nguyễn',
  'Trần',
  'Lê',
  'Phạm',
  'Hoàng',
  'Huỳnh',
  'Phan',
  'Vũ',
  'Đặng',
  'Bùi',
  'Đỗ',
  'Hồ',
  'Ngô',
  'Dương',
];

export const MALE_NAMES: string[] = [
  'Minh Quân',
  'Gia Huy',
  'Đức Anh',
  'Hoàng Nam',
  'Tuấn Kiệt',
  'Quốc Bảo',
  'Thành Đạt',
  'Hải Đăng',
  'Khánh Duy',
  'Văn Hùng',
  'Trọng Nghĩa',
  'Bảo Long',
  'Nhật Minh',
  'Đăng Khoa',
  'Anh Tuấn',
  'Quang Hải',
  'Đình Phong',
  'Mạnh Cường',
];

export const FEMALE_NAMES: string[] = [
  'Khánh Linh',
  'Bảo Ngọc',
  'Thảo Nguyên',
  'Minh Châu',
  'Hà My',
  'Phương Anh',
  'Thanh Trúc',
  'Ngọc Hân',
  'Quỳnh Hương',
  'Mai Phương',
  'Lan Anh',
  'Diệu Nhi',
  'Thùy Tiên',
  'Ánh Tuyết',
  ' Thu Hà',
  'Yến Nhi',
  'Ngọc Ánh',
  'Tường Vy',
];

export function generateVietnameseName(
  gender: Gender,
  rng: () => number = Math.random,
  fixedSurname?: string,
): string {
  const surname =
    fixedSurname ?? SURNAMES[Math.floor(rng() * SURNAMES.length)];
  const pool = gender === 'male' ? MALE_NAMES : FEMALE_NAMES;
  const given = pool[Math.floor(rng() * pool.length)].trim();
  return `${surname} ${given}`;
}

export function extractSurname(fullName: string): string {
  const trimmed = fullName.trim();
  const firstSpace = trimmed.indexOf(' ');
  return firstSpace > 0 ? trimmed.slice(0, firstSpace) : trimmed || 'Nguyễn';
}

export function formatVND(amount: number): string {
  const sign = amount < 0 ? '-' : '';
  const abs = Math.round(Math.abs(amount));
  if (abs >= 1_000_000_000) {
    const ty = abs / 1_000_000_000;
    const formatted = ty >= 100 ? ty.toFixed(0) : ty.toFixed(2).replace(/\.?0+$/, '');
    return `${sign}${formatted.replace('.', ',')} tỷ ₫`;
  }
  if (abs >= 1_000_000) {
    const trieu = abs / 1_000_000;
    const formatted =
      trieu >= 100 ? trieu.toFixed(0) : trieu.toFixed(1).replace(/\.0$/, '');
    return `${sign}${formatted.replace('.', ',')} tr ₫`;
  }
  if (abs >= 1_000) {
    return `${sign}${Math.round(abs / 1_000)}k ₫`;
  }
  return `${sign}${abs} ₫`;
}

export const TALENT_CATALOG: Record<
  TalentId,
  { name: string; emoji: string; desc: string }
> = {
  scholar: {
    name: 'Học bá bẩm sinh',
    emoji: '🎓',
    desc: '+15 Trí tuệ đầu đời, dễ săn học bổng Đại học',
  },
  athlete: {
    name: 'Thể lực trâu bò',
    emoji: '⚡',
    desc: '+15 Sức khỏe, đề kháng bệnh tật cao vượt trội',
  },
  artist: {
    name: 'Hào quang nghệ sĩ',
    emoji: '🌟',
    desc: '+12 Nhan sắc, tốc độ lên Danh tiếng nhanh x1.5',
  },
  street: {
    name: 'Máu mặt đường phố',
    emoji: '🕶️',
    desc: 'Tỉ lệ trót lọt phi vụ ngầm & sinh tồn cao hơn 25%',
  },
  tycoon: {
    name: 'Mũi thính mùi tiền',
    emoji: '💼',
    desc: 'Thưởng tiền tiêu vặt, lương & chốt lời tài sản tốt hơn',
  },
};

export const FAMILY_WEALTH_CATALOG: Record<
  FamilyWealthId,
  { name: string; desc: string; parentWealthRange: [number, number]; teenAllowance: number }
> = {
  poor: {
    name: 'Hộ nghèo vượt khó',
    desc: 'Khởi đầu chật vật, tự thân bươn chải từ đôi bàn tay trắng',
    parentWealthRange: [8, 25],
    teenAllowance: 500_000,
  },
  working: {
    name: 'Gia đình bình dân',
    desc: 'Cha mẹ công nhân viên chức đủ ăn đủ mặc',
    parentWealthRange: [30, 55],
    teenAllowance: 2_000_000,
  },
  middle: {
    name: 'Gia đình khá giả',
    desc: 'Nhà phố ổn định, được hỗ trợ học phí đại học',
    parentWealthRange: [60, 82],
    teenAllowance: 6_000_000,
  },
  rich: {
    name: 'Thiếu gia / Tiểu thư',
    desc: 'Ngậm thìa vàng từ trong trứng, tiền tiêu vặt rủng rỉnh',
    parentWealthRange: [86, 100],
    teenAllowance: 25_000_000,
  },
};

export const UNIVERSITY_MAJORS: Record<
  DegreeMajorId,
  { id: DegreeMajorId; name: string; emoji: string; annualTuition: number; minSmarts: number }
> = {
  cs: {
    id: 'cs',
    name: 'Khoa học Máy tính & AI',
    emoji: '💻',
    annualTuition: 32_000_000,
    minSmarts: 65,
  },
  medicine: {
    id: 'medicine',
    name: 'Y Đa khoa',
    emoji: '🩺',
    annualTuition: 45_000_000,
    minSmarts: 78,
  },
  finance: {
    id: 'finance',
    name: 'Tài chính - Ngân hàng',
    emoji: '📈',
    annualTuition: 28_000_000,
    minSmarts: 60,
  },
  law: {
    id: 'law',
    name: 'Luật Kinh tế & Hình sự',
    emoji: '⚖️',
    annualTuition: 26_000_000,
    minSmarts: 68,
  },
  arts: {
    id: 'arts',
    name: 'Truyền thông & Nghệ thuật',
    emoji: '🎬',
    annualTuition: 30_000_000,
    minSmarts: 45,
  },
  education: {
    id: 'education',
    name: 'Sư phạm & Xã hội học',
    emoji: '📚',
    annualTuition: 12_000_000,
    minSmarts: 55,
  },
};

export const CAREER_TRACKS: CareerTrack[] = [
  {
    id: 'software_eng',
    category: 'tech',
    name: 'Kỹ sư Phần mềm',
    emoji: '💻',
    requiredDegrees: ['cs'],
    minSmarts: 68,
    stressPerYear: 9,
    tiers: [
      { title: 'Lập trình viên Fresher', baseSalary: 144_000_000, minYearsInTier: 2 },
      { title: 'Kỹ sư Phần mềm Senior', baseSalary: 360_000_000, minYearsInTier: 3 },
      { title: 'Kiến trúc sư Hệ thống', baseSalary: 720_000_000, minYearsInTier: 4 },
      { title: 'Giám đốc Công nghệ (CTO)', baseSalary: 1_560_000_000, minYearsInTier: 99 },
    ],
    interviewQuestion: {
      prompt: 'Server công ty sập lúc 2h sáng thứ Bảy, bạn xử lý sao?',
      options: [
        'Tắt thông báo đi ngủ tiếp, thứ Hai tính',
        'Rollback bản build ổn định gần nhất rồi khoanh vùng log',
        'Xóa luôn database dựng lại cho sạch',
      ],
      correctIndex: 1,
    },
  },
  {
    id: 'doctor',
    category: 'medical',
    name: 'Bác sĩ Bệnh viện',
    emoji: '🩺',
    requiredDegrees: ['medicine'],
    minSmarts: 78,
    cleanRecordRequired: true,
    stressPerYear: 12,
    tiers: [
      { title: 'Bác sĩ Nội trú', baseSalary: 180_000_000, minYearsInTier: 3 },
      { title: 'Bác sĩ Chuyên khoa I', baseSalary: 420_000_000, minYearsInTier: 4 },
      { title: 'Trưởng khoa Phẫu thuật', baseSalary: 920_000_000, minYearsInTier: 5 },
      { title: 'Giám đốc Bệnh viện Đa khoa', baseSalary: 1_900_000_000, minYearsInTier: 99 },
    ],
    interviewQuestion: {
      prompt: 'Nguyên tắc ưu tiên số một tại phòng cấp cứu đa chấn thương là gì?',
      options: [
        'Phân loại mức độ nguy kịch sinh tồn (Triage) trước tiên',
        'Ưu tiên người quen của viện trưởng trước',
        'Ai xếp hàng nộp viện phí trước thì khám trước',
      ],
      correctIndex: 0,
    },
  },
  {
    id: 'banker',
    category: 'business',
    name: 'Ngân hàng & Đầu tư',
    emoji: '🏦',
    requiredDegrees: ['finance'],
    minSmarts: 62,
    cleanRecordRequired: true,
    stressPerYear: 10,
    tiers: [
      { title: 'Chuyên viên Tín dụng', baseSalary: 156_000_000, minYearsInTier: 2 },
      { title: 'Trưởng nhóm Phân tích Đầu tư', baseSalary: 380_000_000, minYearsInTier: 3 },
      { title: 'Giám đốc Khối Nguồn vốn', baseSalary: 880_000_000, minYearsInTier: 4 },
      { title: 'Tổng Giám đốc Ngân hàng (CEO)', baseSalary: 2_200_000_000, minYearsInTier: 99 },
    ],
    interviewQuestion: {
      prompt: 'Khi lãi suất cơ bản tăng mạnh, điều gì thường xảy ra trên thị trường?',
      options: [
        'Chi phí vay vốn tăng, dòng tiền đầu cơ hạ nhiệt',
        'Tất cả cổ phiếu bất động sản tự động tăng trần',
        'Tiền gửi tiết kiệm mất sạch lãi',
      ],
      correctIndex: 0,
    },
  },
  {
    id: 'lawyer',
    category: 'public',
    name: 'Luật sư Tranh tụng',
    emoji: '⚖️',
    requiredDegrees: ['law'],
    minSmarts: 70,
    cleanRecordRequired: true,
    stressPerYear: 10,
    tiers: [
      { title: 'Trợ lý Luật sư', baseSalary: 150_000_000, minYearsInTier: 2 },
      { title: 'Luật sư Tranh tụng', baseSalary: 390_000_000, minYearsInTier: 4 },
      { title: 'Luật sư Điều hành (Partner)', baseSalary: 960_000_000, minYearsInTier: 5 },
      { title: 'Chủ tịch Hãng Luật Quốc tế', baseSalary: 2_050_000_000, minYearsInTier: 99 },
    ],
    interviewQuestion: {
      prompt: 'Vũ khí mạnh nhất của luật sư trước tòa án là gì?',
      options: [
        'Cãi to tiếng nhất khán phòng để áp đảo',
        'Chứng cứ hợp pháp và lập luận chặt chẽ theo điều khoản luật',
        'Năn nỉ thẩm phán thương tình bỏ qua',
      ],
      correctIndex: 1,
    },
  },
  {
    id: 'streamer',
    category: 'creative',
    name: 'Streamer / KOL Mạng xã hội',
    emoji: '🎙️',
    fameGainPerYear: 11,
    stressPerYear: 7,
    tiers: [
      { title: 'Tập sự Livestream Đêm', baseSalary: 84_000_000, minYearsInTier: 2 },
      { title: 'Hot TikToker Trăm Nghìn Tym', baseSalary: 280_000_000, minYearsInTier: 2 },
      { title: 'Streamer Triệu Sub', baseSalary: 840_000_000, minYearsInTier: 3 },
      { title: 'Ông Hoàng Truyền Thông Số', baseSalary: 2_400_000_000, minYearsInTier: 99 },
    ],
    interviewQuestion: {
      prompt: 'Để giữ chân khán giả xem kênh lâu dài, yếu tố nào sống còn nhất?',
      options: [
        'Spam clickbait lừa đảo bất chấp',
        'Cá tính duyên dáng riêng biệt và lịch lên sóng đều đặn',
        'Mua tool buff mắt ảo cho đẹp số',
      ],
      correctIndex: 1,
    },
  },
  {
    id: 'singer',
    category: 'creative',
    name: 'Ca sĩ Giải trí',
    emoji: '🎤',
    minLooks: 62,
    fameGainPerYear: 14,
    stressPerYear: 8,
    tiers: [
      { title: 'Ca sĩ Phòng trà Acoustic', baseSalary: 108_000_000, minYearsInTier: 2 },
      { title: 'Ca sĩ Indie Bản Hit Triệu View', baseSalary: 390_000_000, minYearsInTier: 3 },
      { title: 'Ngôi sao Giải trí Hạng A', baseSalary: 1_250_000_000, minYearsInTier: 4 },
      { title: 'Huyền Thoại Âm Nhạc Quốc Dân', baseSalary: 2_900_000_000, minYearsInTier: 99 },
    ],
    interviewQuestion: {
      prompt: 'Trước giờ diễn live sân khấu 10.000 khán giả bị khàn giọng nhẹ, bạn chọn gì?',
      options: [
        'Khởi động thanh quản đúng kỹ thuật, điều tiết bản phối vừa sức',
        'Bỏ trốn khỏi hậu trường tắt máy điện thoại',
        'Uống 3 ly trà đá lạnh buốt cho mát cổ',
      ],
      correctIndex: 0,
    },
  },
  {
    id: 'police',
    category: 'public',
    name: 'Cảnh sát Hình sự',
    emoji: '🚓',
    requiresHighSchool: true,
    minHealth: 62,
    cleanRecordRequired: true,
    stressPerYear: 11,
    tiers: [
      { title: 'Trung sĩ Tuần tra', baseSalary: 138_000_000, minYearsInTier: 3 },
      { title: 'Đại úy Trinh sát Hình sự', baseSalary: 245_000_000, minYearsInTier: 4 },
      { title: 'Thượng tá Đội trưởng Trọng án', baseSalary: 430_000_000, minYearsInTier: 5 },
      { title: 'Thiếu tướng Cục trưởng', baseSalary: 720_000_000, minYearsInTier: 99 },
    ],
    interviewQuestion: {
      prompt: 'Khi phát hiện nghi phạm có vũ khí trong ngõ đông dân cư, bạn hành động thế nào?',
      options: [
        'Đảm bảo an toàn cho người dân, gọi chi viện và phong tỏa lối thoát',
        'Một mình lao bừa vào tay không như phim chưởng',
        'Đứng quay TikTok đăng lên mạng trước',
      ],
      correctIndex: 0,
    },
  },
  {
    id: 'teacher',
    category: 'public',
    name: 'Giảng viên / Giáo viên',
    emoji: '🏫',
    requiredDegrees: ['education', 'cs', 'finance', 'arts'],
    minSmarts: 58,
    cleanRecordRequired: true,
    stressPerYear: 6,
    tiers: [
      { title: 'Giáo viên Tập sự', baseSalary: 112_000_000, minYearsInTier: 2 },
      { title: 'Giáo viên Chủ nhiệm Giỏi', baseSalary: 192_000_000, minYearsInTier: 4 },
      { title: 'Tổ trưởng Chuyên môn', baseSalary: 295_000_000, minYearsInTier: 4 },
      { title: 'Hiệu trưởng Trường Điểm', baseSalary: 490_000_000, minYearsInTier: 99 },
    ],
    interviewQuestion: {
      prompt: 'Một học sinh cá biệt hay ngủ gật cuối lớp nhưng rất thông minh, bạn làm gì?',
      options: [
        'Bêu tên trước toàn trường cho chừa',
        'Trò chuyện riêng tìm hiểu hoàn cảnh và khơi gợi hứng thú học tập',
        'Mặc kệ miễn không ảnh hưởng thi đua',
      ],
      correctIndex: 1,
    },
  },
  {
    id: 'realtor',
    category: 'business',
    name: 'Kinh doanh Bất động sản',
    emoji: '🏙️',
    requiresHighSchool: true,
    stressPerYear: 9,
    tiers: [
      { title: 'Nhân viên Sale BĐS', baseSalary: 105_000_000, minYearsInTier: 2 },
      { title: 'Chuyên gia Chốt Đất Nền', baseSalary: 310_000_000, minYearsInTier: 3 },
      { title: 'Giám đốc Sàn Giao dịch', baseSalary: 780_000_000, minYearsInTier: 4 },
      { title: 'Chủ tịch Tập đoàn Địa Ốc', baseSalary: 1_850_000_000, minYearsInTier: 99 },
    ],
    interviewQuestion: {
      prompt: 'Khách hàng hỏi pháp lý lô đất trước khi xuống cọc 2 tỷ, bạn tư vấn sao?',
      options: [
        'Show đầy đủ sổ đỏ, quy hoạch 1/500 và hợp đồng công chứng minh bạch',
        'Hứa miệng "anh cứ yên tâm em bảo kê hết"',
        'Giục cọc ngay trong 5 phút kẻo mất lô đẹp mà giấu giấy tờ',
      ],
      correctIndex: 0,
    },
  },
  {
    id: 'chef',
    category: 'service',
    name: 'Đầu bếp Ẩm thực',
    emoji: '🍜',
    stressPerYear: 8,
    tiers: [
      { title: 'Phụ bếp Sơ chế', baseSalary: 96_000_000, minYearsInTier: 2 },
      { title: 'Bếp chính Nhà hàng Việt', baseSalary: 216_000_000, minYearsInTier: 3 },
      { title: 'Bếp trưởng Điều hành Resort 5 Sao', baseSalary: 540_000_000, minYearsInTier: 4 },
      { title: 'Nghệ nhân Ẩm thực Sao Michelin', baseSalary: 1_180_000_000, minYearsInTier: 99 },
    ],
    interviewQuestion: {
      prompt: 'Linh hồn của một nồi nước dùng Phở Việt chuẩn vị nằm ở đâu?',
      options: [
        'Đổ thật nhiều bột ngọt cho nhanh',
        'Ninh xương đúng lửa, hớt bọt kỹ cùng thảo mộc nướng thơm tự nhiên',
        'Pha gói gia vị mì ăn liền vào nước sôi',
      ],
      correctIndex: 1,
    },
  },
  {
    id: 'driver',
    category: 'service',
    name: 'Tài xế Công nghệ',
    emoji: '🛵',
    stressPerYear: 6,
    tiers: [
      { title: 'Tài xế Xe hai bánh Áo Xanh', baseSalary: 108_000_000, minYearsInTier: 2 },
      { title: 'Tài xế Taxi Công nghệ 5 Sao', baseSalary: 186_000_000, minYearsInTier: 3 },
      { title: 'Chủ Đội Xe Dịch vụ Du lịch', baseSalary: 340_000_000, minYearsInTier: 99 },
    ],
    interviewQuestion: {
      prompt: 'Trời mưa ngập đường giờ cao điểm, khách giục chạy ẩu vượt đèn đỏ, bạn làm sao?',
      options: [
        'Giữ bình tĩnh giải thích và chọn lộ trình khô ráo an toàn nhất',
        'Phóng lên vỉa hè bạt mạng chiều lòng khách',
        'Hủy chuyến đuổi khách xuống giữa vũng nước',
      ],
      correctIndex: 0,
    },
  },
  {
    id: 'barista',
    category: 'service',
    name: 'Quản lý Chuỗi Cà Phê',
    emoji: '☕',
    stressPerYear: 5,
    tiers: [
      { title: 'Nhân viên Pha chế (Barista)', baseSalary: 90_000_000, minYearsInTier: 2 },
      { title: 'Cửa hàng trưởng Quán Cafe', baseSalary: 180_000_000, minYearsInTier: 3 },
      { title: 'Giám đốc Vận hành Chuỗi F&B', baseSalary: 420_000_000, minYearsInTier: 99 },
    ],
    interviewQuestion: {
      prompt: 'Khách phản ánh ly cà phê sữa đá hơi ngọt quá so với yêu cầu, bạn xử lý sao?',
      options: [
        'Mỉm cười xin lỗi và pha lại ly mới chuẩn gu cho khách ngay',
        'Cãi tay đôi với khách rằng công thức quán nó thế',
        'Đổ thêm nước lọc vào ly cũ cho loãng ra',
      ],
      correctIndex: 0,
    },
  },
];

export const PART_TIME_GIGS: PartTimeGig[] = [
  {
    id: 'tutor',
    name: 'Gia sư Toán / Tiếng Anh buổi tối',
    emoji: '📝',
    pay: 14_000_000,
    stressCost: 6,
    healthCost: 2,
    description: 'Dạy kèm học sinh ôn thi, thu nhập khá mà đỡ hại sức.',
  },
  {
    id: 'night_shipper',
    name: 'Ship đồ ăn khuya xuyên màn đêm',
    emoji: '🥡',
    pay: 18_000_000,
    stressCost: 8,
    healthCost: 5,
    description: 'Cày đơn trà sữa, mì cay đêm mưa kiếm tiền tươi thóc thật.',
  },
  {
    id: 'video_editor',
    name: 'Dựng clip TikTok / Reels dạo',
    emoji: '🎞️',
    pay: 22_000_000,
    stressCost: 9,
    healthCost: 3,
    description: 'Cắt ghép video cho các shop online, mỏi mắt nhưng hậu hĩnh.',
  },
  {
    id: 'hotpot_waiter',
    name: 'Phục vụ quán Lẩu nướng cuối tuần',
    emoji: '🍲',
    pay: 10_000_000,
    stressCost: 5,
    healthCost: 3,
    description: 'Bưng bê chạy bàn rộn ràng, được bao ăn tối no bụng.',
  },
];

export const PROPERTY_CATALOG: PropertyCatalogItem[] = [
  {
    id: 'mini_studio',
    name: 'Căn hộ Studio Ngoại ô 35m²',
    type: 'apartment',
    basePrice: 1_150_000_000,
    annualRentYield: 0.058,
    maintenanceRate: 0.009,
    volatility: 0.06,
    emoji: '🏢',
  },
  {
    id: 'land_suburb',
    name: 'Lô đất nền Vùng ven Đón quy hoạch',
    type: 'land',
    basePrice: 1_850_000_000,
    annualRentYield: 0.015,
    maintenanceRate: 0.002,
    volatility: 0.18,
    emoji: '🗺️',
  },
  {
    id: 'luxury_condo',
    name: 'Chung cư Cao cấp View Sông 95m²',
    type: 'apartment',
    basePrice: 4_600_000_000,
    annualRentYield: 0.052,
    maintenanceRate: 0.011,
    volatility: 0.08,
    emoji: '🌆',
  },
  {
    id: 'street_shophouse',
    name: 'Nhà Mặt phố Kinh doanh Sầm uất',
    type: 'house',
    basePrice: 11_500_000_000,
    annualRentYield: 0.062,
    maintenanceRate: 0.01,
    volatility: 0.1,
    emoji: '🏪',
  },
  {
    id: 'riverside_villa',
    name: 'Biệt thự Đơn lập Khu Đô thị Sinh thái',
    type: 'villa',
    basePrice: 28_000_000_000,
    annualRentYield: 0.045,
    maintenanceRate: 0.012,
    volatility: 0.11,
    emoji: '🏰',
  },
];

export const VEHICLE_CATALOG: VehicleCatalogItem[] = [
  {
    id: 'wave_alpha',
    name: 'Honda Wave Alpha Huyền Thoại',
    price: 21_000_000,
    looksBoost: 2,
    happinessBoost: 5,
    emoji: '🛵',
  },
  {
    id: 'sh_160',
    name: 'Honda SH 160i Sang Chảnh',
    price: 105_000_000,
    looksBoost: 6,
    happinessBoost: 8,
    emoji: '🛵',
  },
  {
    id: 'vf6_plus',
    name: 'Ô tô Điện Đô thị VF6 Plus',
    price: 765_000_000,
    looksBoost: 8,
    happinessBoost: 12,
    emoji: '🚗',
  },
  {
    id: 'merc_glc',
    name: 'Mercedes-Benz GLC 300 AMG',
    price: 2_850_000_000,
    looksBoost: 14,
    happinessBoost: 16,
    emoji: '🚙',
  },
  {
    id: 'porsche_911',
    name: 'Siêu xe Porsche 911 Carrera',
    price: 8_900_000_000,
    looksBoost: 20,
    happinessBoost: 22,
    emoji: '🏎️',
  },
];

export const INITIAL_MARKETS: InvestmentMarket[] = [
  {
    id: 'gold',
    name: 'Vàng Miếng SJC (Lượng)',
    ticker: 'SJC',
    unitPrice: 88_000_000,
    lastChangePct: 0,
    riskLabel: 'An toàn • Trú ẩn lạm phát',
    emoji: '🪙',
  },
  {
    id: 'vn30',
    name: 'Chứng chỉ Quỹ Cổ phiếu VN30 (Lô)',
    ticker: 'VN30',
    unitPrice: 25_000_000,
    lastChangePct: 0,
    riskLabel: 'Trung bình • Tăng trưởng bền',
    emoji: '📊',
  },
  {
    id: 'crypto',
    name: 'Rổ Coin Hệ Tâm Linh',
    ticker: 'COIN',
    unitPrice: 15_000_000,
    lastChangePct: 0,
    riskLabel: 'Rủi ro cực cao • X3 hoặc Chia 5',
    emoji: '🚀',
  },
];

export const ILLNESS_CATALOG: Illness[] = [
  {
    id: 'flu',
    name: 'Cảm cúm mùa kéo dài',
    severity: 'mild',
    annualHealthDrain: 4,
    treatCostWest: 800_000,
    treatCostEast: 450_000,
    cureChanceWest: 0.92,
    cureChanceEast: 0.8,
  },
  {
    id: 'gastritis',
    name: 'Đau dạ dày trào ngược do thức khuya',
    severity: 'mild',
    annualHealthDrain: 6,
    treatCostWest: 3_500_000,
    treatCostEast: 2_200_000,
    cureChanceWest: 0.85,
    cureChanceEast: 0.78,
  },
  {
    id: 'burnout',
    name: 'Suy nhược thần kinh & Trầm cảm nhẹ',
    severity: 'moderate',
    annualHealthDrain: 9,
    treatCostWest: 12_000_000,
    treatCostEast: 6_500_000,
    cureChanceWest: 0.78,
    cureChanceEast: 0.68,
  },
  {
    id: 'hypertension',
    name: 'Cao huyết áp & Mỡ máu',
    severity: 'moderate',
    annualHealthDrain: 11,
    treatCostWest: 18_000_000,
    treatCostEast: 9_000_000,
    cureChanceWest: 0.74,
    cureChanceEast: 0.62,
  },
  {
    id: 'disc_hernia',
    name: 'Thoát vị đĩa đệm cột sống',
    severity: 'moderate',
    annualHealthDrain: 10,
    treatCostWest: 35_000_000,
    treatCostEast: 16_000_000,
    cureChanceWest: 0.76,
    cureChanceEast: 0.7,
  },
  {
    id: 'severe_tumor',
    name: 'U ác tính giai đoạn nguy hiểm',
    severity: 'severe',
    annualHealthDrain: 24,
    treatCostWest: 220_000_000,
    treatCostEast: 65_000_000,
    cureChanceWest: 0.52,
    cureChanceEast: 0.2,
  },
];

export const RIBBON_CATALOG: Record<RibbonId, RibbonInfo> = {
  centenarian: {
    id: 'centenarian',
    name: 'Đại Thọ Bách Niên',
    emoji: '🐢',
    description: 'Sống thọ chạm mốc 100 tuổi — chứng nhân lịch sử qua cả một thế kỷ!',
    color: '#0D8A6A',
  },
  tycoon: {
    id: 'tycoon',
    name: 'Đại Gia Nghìn Tỷ',
    emoji: '💎',
    description: 'Gây dựng khối gia sản khổng lồ khiến cả dòng họ ngả mũ kính nể.',
    color: '#C88719',
  },
  superstar: {
    id: 'superstar',
    name: 'Huyền Thoại Hạng A',
    emoji: '🌟',
    description: 'Tên tuổi phủ sóng khắp mặt báo và màn ảnh cả nước.',
    color: '#D83B66',
  },
  godfather: {
    id: 'godfather',
    name: 'Bố Già Thế Giới Ngầm',
    emoji: '🕶️',
    description: 'Một đời vào sinh ra tử nơi ranh giới pháp luật và những phi vụ táo tợn.',
    color: '#C9382B',
  },
  scholar: {
    id: 'scholar',
    name: 'Học Bá Quốc Gia',
    emoji: '🎓',
    description: 'Trí tuệ uyên bác, bằng cấp sáng chói, cống hiến trọn đời bằng chất xám.',
    color: '#2463B5',
  },
  gambler: {
    id: 'gambler',
    name: 'Thần Bài Đỏ Đen',
    emoji: '🎰',
    description: 'Coi cuộc đời là một canh bạc lớn với những pha tất tay nghẹt thở.',
    color: '#B45309',
  },
  romantic: {
    id: 'romantic',
    name: 'Con Tim Đa Tình',
    emoji: '💘',
    description: 'Yêu hết mình, con đàn cháu đống, gia phả xum xuê rộn rã.',
    color: '#D83B66',
  },
  workaholic: {
    id: 'workaholic',
    name: 'Chiến Thần Cày Cuốc',
    emoji: '⚒️',
    description: 'Hơn 35 năm miệt mài lao động không biết mệt mỏi vì sự nghiệp.',
    color: '#1D4ED8',
  },
  spendthrift: {
    id: 'spendthrift',
    name: 'Phá Gia Chi Tử',
    emoji: '💸',
    description: 'Ra đi để lại một sớ nợ nần khiến chủ nợ khóc ròng trước mộ.',
    color: '#DC2626',
  },
  unlucky: {
    id: 'unlucky',
    name: 'Kiếp Nạn Thứ 82',
    emoji: '⛈️',
    description: 'Cuộc đời ngắn ngủi đầy giông bão ngang trái — hẹn kiếp sau phục thù!',
    color: '#64748B',
  },
  model_citizen: {
    id: 'model_citizen',
    name: 'Công Dân Gương Mẫu',
    emoji: '🏅',
    description: 'Sống tử tế, không tì vết pháp luật, gia đình êm ấm hạnh phúc.',
    color: '#0D8A6A',
  },
  peaceful: {
    id: 'peaceful',
    name: 'Kiếp Người Bình Yên',
    emoji: '🍃',
    description: 'Một đời giản dị, thăng trầm vừa đủ, nhẹ nhàng như mây trôi.',
    color: '#475569',
  },
};
