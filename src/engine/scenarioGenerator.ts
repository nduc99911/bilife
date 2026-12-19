import { TRACK_CAREER_SCENARIOS } from '../data/careerScenariosData';
import { CAREER_SCENARIOS_PACK_A } from '../data/careerScenariosPackA';
import { CAREER_SCENARIOS_PACK_B1 } from '../data/careerScenariosPackB1';
import { CAREER_SCENARIOS_PACK_B2 } from '../data/careerScenariosPackB2';
import {
  MEGABANK_CEO_BLUEPRINTS,
  MEGABANK_WORLD_SCENARIOS,
  NEW_TRACK_CAREER_SCENARIOS,
} from '../data/megabankScenariosData';
import {
  EXTRA_CEO_BLUEPRINTS,
  MAFIA_CASINO_EXTRA_SCENARIOS,
  MILITARY_EXTRA_SCENARIOS,
  POLITICS_EXTRA_SCENARIOS,
  PRO_ATHLETE_EXTRA_SCENARIOS,
  ROYALTY_EXTRA_SCENARIOS,
  SPECIAL_STAR_EXTRA_SCENARIOS,
  UNIVERSAL_WORKPLACE_SCENARIOS,
  UNIVERSITY_EXTRA_SCENARIOS,
} from '../data/specialRoleScenariosData';
import { CAREER_TRACKS, formatVND, generateVietnameseName, UNIVERSITY_MAJORS } from '../data/worldData';
import { DegreeMajorId, LifeEvent, LifeState, Person } from '../types/game';
import { generatePeersIfNeeded } from './omegaEngine';
import { buildButterflyArcSeedCandidates } from './v62Engine';

type RNG = () => number;

function randInt(min: number, max: number, rng: RNG): number {
  return Math.floor(rng() * (max - min + 1)) + min;
}

function pickFreshEvent(candidates: LifeEvent[], seenIds: string[], rng: RNG): LifeEvent | null {
  if (candidates.length === 0) return null;
  const unseen = candidates.filter((c) => !seenIds.includes(c.id));
  if (unseen.length > 0) {
    return unseen[randInt(0, unseen.length - 1, rng)];
  }
  const recent = seenIds.slice(-10);
  const cooled = candidates.filter((c) => !recent.includes(c.id));
  const pool = cooled.length > 0 ? cooled : candidates;
  return pool[randInt(0, pool.length - 1, rng)];
}

function hydratePlaceholders(
  raw: Omit<LifeEvent, 'minAge' | 'maxAge'>,
  bossName: string,
  coworkerName: string,
  jobTitle: string,
  age: number,
): LifeEvent {
  const rep = (s: string) =>
    s
      .replace(/\{BOSS\}/g, bossName)
      .replace(/\{COWORKER\}/g, coworkerName)
      .replace(/\{JOB_TITLE\}/g, jobTitle);

  return {
    ...raw,
    minAge: age,
    maxAge: age,
    title: rep(raw.title),
    prompt: rep(raw.prompt),
    choices: raw.choices.map((ch) => ({
      ...ch,
      label: rep(ch.label),
      outcomes: ch.outcomes.map((o) => ({
        ...o,
        text: rep(o.text),
      })),
    })),
  };
}

// ======================== 1. OCCUPATIONAL, CEO, EMPIRE & SCHOOL SITUATIONS ========================

export function buildOccupationalOrRoleCandidates(state: LifeState, rng: RNG): LifeEvent[] {
  const age = state.age;
  const peers = state.peers && state.peers.length > 0 ? state.peers : generatePeersIfNeeded(state, rng);
  const bossPeer = peers.find((p) => p.role === 'boss');
  const coworkerPeer = peers.find((p) => p.role === 'coworker' || p.role === 'classmate');
  const bossName = bossPeer?.name ?? generateVietnameseName('male', rng);
  const coworkerName = coworkerPeer?.name ?? generateVietnameseName('female', rng);

  const list: LifeEvent[] = [];

  // A. IN PRISON SITUATIONS
  if (state.inPrison) {
    list.push(
      {
        id: 'dyn_prison_guard_phone',
        title: 'Cai ngục gạ tuồn điện thoại lậu vào buồng giam',
        category: 'crime',
        contextBadge: '🔒 Tình huống Trại Giam',
        minAge: age,
        maxAge: age,
        prompt:
          'Một quản giáo biến chất nháy mắt ra hiệu lúc điểm danh tối: chi 25 triệu ₫ sẽ tuồn lén cho bạn chiếc smartphone mini giấu dưới đáy hộp sữa để điều hành công việc bên ngoài!',
        choices: [
          {
            id: 'refuse_good_behavior',
            label: 'Từ chối thẳng, chấp hành cải tạo tốt để xin giảm án sớm',
            outcomes: [
              {
                text: 'Đợt kiểm tra buồng giam bất ngờ tuần sau tóm gọn 3 phạm nhân giấu điện thoại, còn bạn được ghi nhận Cải tạo Tốt!',
                delta: { karma: 10, happiness: 6, smarts: 2 },
              },
            ],
          },
          {
            id: 'buy_ contraband_phone',
            label: 'Chi 25 triệu mua điện thoại lén điều hành đầu tư từ trong khám',
            costCash: 25_000_000,
            outcomes: [
              {
                weight: 2,
                text: 'Bạn lén chốt lời chứng khoán & chỉ đạo đàn em từ trong buồng giam thu về +85 triệu ₫!',
                delta: { cash: 85_000_000, happiness: 14, karma: -10 },
              },
              {
                weight: 1,
                text: 'Bị đội cơ động kiểm tra phát hiện! Tịch thu máy và cộng thêm 1 năm bóc lịch!',
                delta: { happiness: -18 },
                prisonYears: 1,
                prisonReason: 'Tàng trữ thiết bị liên lạc trái phép trong buồng giam',
              },
            ],
          },
        ],
      },
      {
        id: 'dyn_prison_yard_boss',
        title: 'Đại bàng sân trại đòi thu phế "chào buồng"',
        category: 'crime',
        contextBadge: '🔒 Tình huống Trại Giam',
        minAge: age,
        maxAge: age,
        prompt:
          'Tên đại bàng xăm trổ kín lưng chặn bạn ở góc sân phơi nắng, gằn giọng đòi nộp 15 triệu "tiền trà nước" mỗi tháng nếu muốn yên ổn!',
        choices: [
          {
            id: 'martial_arts_counter',
            label: 'Tung đòn khóa khớp quật ngã hắn ngay tại sân để lập uy danh!',
            outcomes: [
              {
                weight: 2,
                minHealth: 55,
                text: 'Cú quật chớp nhoáng khiến gã đại bàng ôm vai xin tha! Cả dãy buồng giam từ nay nể bạn một phép!',
                delta: { happiness: 12, health: -3 },
              },
              {
                weight: 1,
                text: 'Đàn em của hắn xúm vào ẩu đả khiến bạn bị bầm dập phải nằm trạm xá trại giam!',
                delta: { health: -16, happiness: -10 },
              },
            ],
          },
          {
            id: 'outsmart_chess_ally',
            label: 'Dùng mưu tư vấn luật kháng cáo miễn phí giúp hắn giảm án để biến thù thành bạn',
            outcomes: [
              {
                text: 'Tên đại bàng cảm kích nhận bạn làm quân sư số 1, không ai trong trại dám đụng tới một sợi tóc của bạn!',
                delta: { smarts: 4, happiness: 10 },
              },
            ],
          },
        ],
      },
    );
    return list;
  }

  // B. AGE 18 HIGH SCHOOL GRADUATION CROSSROADS (EXACT BITLIFE MILESTONE!)
  if (age === 18 && state.education === 'high_school') {
    const bestMajor: DegreeMajorId =
      state.smarts >= 78 ? 'medicine' : state.smarts >= 68 ? 'cs' : state.smarts >= 60 ? 'finance' : 'arts';
    list.push({
      id: 'milestone_age18_crossroads',
      title: '🎓 Ngã rẽ cuộc đời tuổi 18: Sau cánh cổng THPT',
      category: 'school',
      contextBadge: '🎓 Ngã Rẽ Tuổi 18',
      uniquePerLife: true,
      minAge: 18,
      maxAge: 18,
      prompt: `Lễ bế giảng lớp 12 khép lại với lưu bút trao tay! Giáo viên chủ nhiệm ${bossName} hỏi dự định tương lai ngay sau kỳ thi tốt nghiệp của bạn là gì?`,
      choices: [
        {
          id: 'celebrate_plan_carefully',
          label: 'Ăn mừng lễ trưởng thành cùng lớp & tự chọn ngành Đại học / Nghề nghiệp theo chiến lược riêng',
          outcomes: [
            {
              text: 'Đêm liên hoan tuổi 18 rực rỡ! Bạn tràn đầy năng lượng bước vào ngưỡng cửa trưởng thành!',
              delta: { happiness: 12, smarts: 5 },
            },
          ],
        },
        {
          id: 'fast_track_university',
          label: `Nộp hồ sơ nhập học thẳng Đại học ngành ${UNIVERSITY_MAJORS[bestMajor].name} ngay lập tức!`,
          outcomes: [
            {
              text: `Trúng tuyển thẳng vào khoa ${UNIVERSITY_MAJORS[bestMajor].name}! Tân sinh viên chính thức nhập trường!`,
              delta: { smarts: 7, happiness: 14 },
              enrollMajorId: bestMajor,
            },
          ],
        },
        {
          id: 'jump_into_realtor_job',
          label: 'Ra đời kiếm tiền sớm: Đầu quân ngay làm Chuyên viên Kinh doanh Bất động sản!',
          outcomes: [
            {
              text: 'Khoác vest lịch lãm bước vào sàn địa ốc, chính thức nhận lương cứng & hoa hồng ngay tuổi 18!',
              delta: { cash: 10_000_000, happiness: 10 },
              grantStarterJobTrackId: 'realtor',
            },
          ],
        },
        {
          id: 'jump_into_streamer_job',
          label: 'Bắt sóng kỷ nguyên số: Mở kênh làm Streamer / Content Creator chuyên nghiệp!',
          outcomes: [
            {
              text: 'Bộ góc máy livestream sáng đèn! Bạn chính thức bước chân vào con đường KOL sáng tạo nội dung!',
              delta: { fame: 10, happiness: 14 },
              grantStarterJobTrackId: 'streamer',
            },
          ],
        },
      ],
    });
  }

  // C. SCHOOL & UNIVERSITY SITUATIONS (AGES 6 - 23)
  if (age >= 6 && age <= 17) {
    list.push(
      {
        id: 'dyn_school_ leaked_exam',
        title: 'Đề kiểm tra 1 tiết bị chụp trộm trong nhóm chat kín',
        category: 'school',
        contextBadge: '🎒 Tình huống Học Đường',
        minAge: age,
        maxAge: age,
        prompt: `Đêm trước kỳ thi học kỳ, bạn cùng lớp ${coworkerName} lén gửi ảnh chụp đề thi bị lộ vào nhóm chat và rủ bạn góp 200k mua đáp án giải sẵn!`,
        choices: [
          {
            id: 'study_honest_ace',
            label: 'Rời nhóm chat, tự ôn đề cương thật chắc bằng chính thực lực của mình',
            outcomes: [
              {
                text: `Sáng hôm sau giáo viên ${bossName} đổi sang đề dự phòng! Cả đám mua đề lệch tủ khóc ròng, riêng bạn đạt điểm 10 tròn trĩnh!`,
                delta: { smarts: 7, karma: 12, happiness: 12 },
              },
            ],
          },
          {
            id: 'warn_teacher_anon',
            label: `Nhắn tin ẩn danh báo cô/thầy ${bossName} biết đề đã bị lộ để đổi đề công bằng`,
            outcomes: [
              {
                text: 'Nhà trường kịp thời thay đề thi mới giữ vững công bằng cho cả khối!',
                delta: { karma: 15, smarts: 4, happiness: 6 },
              },
            ],
          },
          {
            id: 'memorize_leaked_key',
            label: 'Học thuộc lòng tờ đáp án lộ cầu may ăn điểm 10 nhẹ tênh',
            outcomes: [
              {
                weight: 1,
                text: 'Trúng tủ thật! Bạn làm bài trong 10 phút nhưng lúc nhận điểm cứ nơm nớp sợ lộ.',
                delta: { happiness: 6, karma: -12 },
              },
              {
                weight: 2,
                text: `Nhóm chat bị bại lộ! Thầy/cô ${bossName} mời phụ huynh cả đám lên văn phòng uống trà kiểm điểm!`,
                delta: { happiness: -14, karma: -10 },
                relationshipTarget: 'parents',
                relationshipDelta: -12,
              },
            ],
          },
        ],
      },
      {
        id: 'dyn_school_class_monitor',
        title: 'Cuộc bầu cử Lớp trưởng đầy kịch tính',
        category: 'school',
        contextBadge: '🎒 Tình huống Học Đường',
        minAge: age,
        maxAge: age,
        prompt: `Giáo viên chủ nhiệm ${bossName} đề cử bạn và ${coworkerName} tranh cử chức Lớp trưởng năm học mới trước toàn thể 45 bạn trong lớp!`,
        choices: [
          {
            id: 'speech_fair_leader',
            label: 'Phát biểu hùng hồn cam kết lập nhóm đôi bạn cùng tiến & tổ chức giải bóng đá lớp',
            outcomes: [
              {
                text: 'Cả lớp vỗ tay rần rần bầu bạn đắc cử Lớp trưởng với số phiếu áp đảo!',
                delta: { smarts: 5, happiness: 12, fame: 4, karma: 6 },
              },
            ],
          },
          {
            id: 'bribe_milk_tea',
            label: 'Bao khao cả tổ trà sữa trân châu để vận động hành lang phiếu bầu (Chi 500k)',
            costCash: 500_000,
            outcomes: [
              {
                text: 'Chiến thuật "ngoại giao trà sữa" thắng vang dội, bạn lên chức Lớp trưởng sành điệu nhất khối!',
                delta: { happiness: 14, fame: 5, karma: -3 },
              },
            ],
          },
          {
            id: 'withdraw_chill',
            label: 'Nhường ghế Lớp trưởng cho {COWORKER} để khỏi phải ghi sổ đầu bài mất lòng bạn bè'.replace('{COWORKER}', coworkerName),
            outcomes: [
              {
                text: `${coworkerName} cảm kích vô cùng, đi đâu cũng bao che cho bạn mỗi lần đi học muộn!`,
                delta: { happiness: 8, stress: -5, karma: 5 },
              },
            ],
          },
        ],
      },
      {
        id: 'dyn_school_bully_standoff',
        title: 'Kẻ bắt nạt trấn lột tiền ăn sáng cổng trường',
        category: 'school',
        contextBadge: '🎒 Tình huống Học Đường',
        minAge: age,
        maxAge: age,
        prompt: `Một đàn anh lớp trên chặn ${coworkerName} ngay hẻm sau trường đòi trấn lột tiền ăn sáng. Bạn tình cờ đi ngang qua chứng kiến toàn bộ!`,
        choices: [
          {
            id: 'step_in_defend',
            label: 'Bước tới dõng dạc hô lớn gọi bảo vệ trường đồng thời kéo bạn mình thoát ra!',
            outcomes: [
              {
                text: `Tên bắt nạt hoảng vía bỏ chạy! ${coworkerName} cảm phục kết thân chiến hữu sống chết có nhau với bạn!`,
                delta: { karma: 16, happiness: 12 },
                addFriend: { name: coworkerName, occupation: 'Bạn thân thời đi học' },
              },
            ],
          },
          {
            id: 'martial_arts_flip',
            label: 'Tung thế võ tự vệ quật tên bắt nạt ngã chổng vó xuống vũng nước!',
            outcomes: [
              {
                weight: 2,
                text: 'Một đòn gọn lẹ khiến cả đám đầu gấu cổng trường xanh mặt chạy mất dép! Bạn thành huyền thoại khối!',
                delta: { happiness: 15, health: 3, fame: 6, karma: 8 },
              },
              {
                weight: 1,
                text: 'Hai bên xô xát sứt sát nhẹ và cùng bị giám thị viết bản kiểm điểm.',
                delta: { health: -6, happiness: -5 },
              },
            ],
          },
        ],
      },
    );
  }

  if (state.education === 'university_enrolled') {
    list.push(
      {
        id: 'dyn_uni_professor_startup',
        title: 'Giảng viên mời tham gia Đề tài Nghiên cứu cấp Quốc gia',
        category: 'school',
        contextBadge: '🎓 Tình huống Đại Học',
        minAge: age,
        maxAge: age,
        prompt: `Giảng viên hướng dẫn ${bossName} đánh giá cao tư duy của bạn và mời bạn làm Trợ lý Nghiên cứu dự án chuyển giao doanh nghiệp, nhưng khối lượng thức đêm cực nặng!`,
        choices: [
          {
            id: 'join_research_lab',
            label: 'Nhận lời ngay — cày xuyên đêm trong Lab để lấy công trình khoa học & học bổng!',
            outcomes: [
              {
                text: 'Đề tài đoạt Giải Nhất Sinh viên Nghiên cứu Khoa học! Bạn nhận thưởng 35 triệu ₫ và CV sáng rực!',
                delta: { cash: 35_000_000, smarts: 9, stress: 10, happiness: 12 },
              },
            ],
          },
          {
            id: 'ghostwrite_thesis_offer',
            label: `Nhận lời gạ của sinh viên khóa trên ${coworkerName}: viết thuê khóa luận tốt nghiệp kiếm 20 triệu nhanh gọn`,
            outcomes: [
              {
                weight: 2,
                text: 'Viết xong trong 1 tuần ẵm gọn 20 triệu ₫ tiền tiêu vặt rủng rỉnh!',
                delta: { cash: 20_000_000, smarts: 2, karma: -10 },
              },
              {
                weight: 1,
                text: 'Phần mềm quét đạo văn Turnitin phát hiện văn phong giống bài bạn — bị khoa nhắc nhở cảnh cáo!',
                delta: { happiness: -14, karma: -8 },
              },
            ],
          },
        ],
      },
    );
    for (const raw of UNIVERSITY_EXTRA_SCENARIOS) {
      list.push(hydratePlaceholders(raw, bossName, coworkerName, 'Sinh viên Đại học', age));
    }
  }

  // D. REGULAR 26 CAREER TRACKS (8+ TAILORED OCCUPATIONAL DILEMMAS PER TRACK + 19 UNIVERSAL OFFICE DRAMAS!)
  if (state.job) {
    const trackPool = [
      ...(TRACK_CAREER_SCENARIOS[state.job.trackId] ?? []),
      ...(NEW_TRACK_CAREER_SCENARIOS[state.job.trackId] ?? []),
      ...(CAREER_SCENARIOS_PACK_A[state.job.trackId] ?? []),
      ...(CAREER_SCENARIOS_PACK_B1[state.job.trackId] ?? []),
      ...(CAREER_SCENARIOS_PACK_B2[state.job.trackId] ?? []),
    ];
    for (const raw of trackPool) {
      list.push(hydratePlaceholders(raw, bossName, coworkerName, state.job.title, age));
    }

    // 18 Universal BitLife Workplace & Office Politics Dilemmas hydrated with real Boss & Coworker names
    for (const raw of UNIVERSAL_WORKPLACE_SCENARIOS) {
      list.push(hydratePlaceholders(raw, bossName, coworkerName, state.job.title, age));
    }

    // Classic workplace credit-theft dilemma with real Boss & Coworker names
    list.push({
      id: 'dyn_work_credit_thief',
      title: `Đồng nghiệp ${coworkerName} cướp trắng công lao dự án`,
      category: 'career',
      contextBadge: '💼 Đấu Trí Công Sở',
      minAge: age,
      maxAge: age,
      prompt: `Trong cuộc họp tổng kết quý, ${coworkerName} ngang nhiên xóa tên bạn khỏi slide thuyết trình và nhận vơ toàn bộ sáng kiến bạn thức trắng 2 tuần xây dựng trước mặt Sếp ${bossName}!`,
      choices: [
        {
          id: 'ask_deep_technical_trap',
          label: 'Mỉm cười đặt 3 câu hỏi chuyên môn hóc búa ngay tại phòng họp khiến kẻ cắp cứng họng rồi tung lịch sử file gốc!',
          outcomes: [
            {
              text: `${coworkerName} ú ớ đỏ mặt tía tai! Sếp ${bossName} lập tức trả lại vị trí chủ trì cho bạn và đề bạt tăng lương xứng đáng!`,
              delta: { smarts: 5, happiness: 16, karma: 8 },
              jobPerformanceDelta: 22,
              salaryRaisePct: 15,
            },
          ],
        },
        {
          id: 'private_evidence_boss',
          label: `Gửi riêng email lịch sử commit/bản nháp có dấu thời gian cho Sếp ${bossName} sau cuộc họp`,
          outcomes: [
            {
              text: `Sếp ${bossName} khen bạn cư xử bản lĩnh giữ hòa khí chung và cộng thẳng +18% KPI đánh giá cuối năm cho bạn!`,
              delta: { happiness: 10, karma: 10 },
              jobPerformanceDelta: 18,
            },
          ],
        },
        {
          id: 'flip_table_roast',
          label: 'Đập bàn chỉ thẳng mặt mắng xối xả giữa cuộc họp toàn công ty!',
          outcomes: [
            {
              text: 'Hả giận được 5 phút nhưng Sếp đánh giá bạn thiếu kiềm chế cảm xúc nơi công sở (-10% KPI).',
              delta: { happiness: 4, stress: -10 },
              jobPerformanceDelta: -10,
            },
          ],
        },
      ],
    });
  }

  // E. CEO BUSINESS EMPIRE DILEMMAS (TAILORED FOR HUỲNH TẬP ĐOÀN GROUP & ANY PLAYER COMPANY!)
  if (state.business) {
    const biz = state.business;
    const stakeAmt = Math.max(200_000_000, Math.round(biz.valuation * 0.08));
    list.push(
      {
        id: 'dyn_ceo_hostile_takeover',
        title: `Quỹ đầu tư Cá mập gạ thâu tóm "${biz.companyName}"`,
        category: 'money',
        contextBadge: '🏢 Quyết Định Chủ Tịch CEO',
        minAge: age,
        maxAge: age,
        prompt: `Một quỹ đầu tư ngoại tìm tới trụ sở ${biz.companyName} (${biz.branches} cơ sở), đặt đề nghị bơm nóng ${formatVND(stakeAmt * 2)} tiền mặt đổi lấy quyền cài người kiểm soát Hội đồng Quản trị — nếu từ chối họ dọa bơm tiền cho đối thủ cạnh tranh đè bẹp bạn!`,
        choices: [
          {
            id: 'counter_strategic_alliance',
            label: 'Từ chối bán quyền kiểm soát, tung chiến dịch cổ phần ưu đãi nhân sự giữ vững chủ quyền Tập đoàn!',
            outcomes: [
              {
                text: `Toàn thể đội ngũ ${biz.companyName} đồng lòng tăng tốc! Định giá tập đoàn tăng vọt +22% trên thị trường M&A!`,
                delta: { happiness: 15, fame: 10, smarts: 5 },
                businessValuationDeltaPct: 22,
              },
            ],
          },
          {
            id: 'sell_minority_nonvoting',
            label: `Đàm phán bán 10% cổ phần KHÔNG quyền biểu quyết, thu thẳng +${formatVND(stakeAmt)} tiền mặt về túi cá nhân!`,
            outcomes: [
              {
                text: `Thương vụ đàm phán bậc thầy! Bạn bỏ túi +${formatVND(stakeAmt)} tiền mặt mà vẫn nắm 100% quyền sinh sát tại ${biz.companyName}!`,
                delta: { cash: stakeAmt, happiness: 16, smarts: 6 },
                businessValuationDeltaPct: 10,
              },
            ],
          },
          {
            id: 'poach_their_analysts',
            label: `Chi ${formatVND(Math.round(stakeAmt * 0.25))} săn ngược Giám đốc Đầu tư của chính quỹ đó về làm Phó Tổng cho mình!`,
            costCash: Math.round(stakeAmt * 0.25),
            outcomes: [
              {
                text: 'Đòn phản công kinh điển trên bàn cờ tài chính! Quỹ ngoại ngỡ ngàng rút lui còn định giá công ty bạn phi mã +28%!',
                delta: { fame: 14, happiness: 18, smarts: 6 },
                businessValuationDeltaPct: 28,
              },
            ],
          },
        ],
      },
      {
        id: 'dyn_ceo_defective_batch',
        title: `Khủng hoảng lô hàng lỗi tại ${biz.companyName}`,
        category: 'career',
        contextBadge: '🏢 Quyết Định Chủ Tịch CEO',
        minAge: age,
        maxAge: age,
        prompt: `Giám đốc Chất lượng báo cáo khẩn lúc nửa đêm: 5% lô sản phẩm mới xuất xưởng của ${biz.companyName} có lỗi linh kiện/bao bì nhẹ. Thu hồi toàn bộ sẽ tốn ${formatVND(Math.round(stakeAmt * 0.4))}, còn im lặng bán tiếp thì chưa chắc khách phát hiện!`,
        choices: [
          {
            id: 'full_recall_compensation',
            label: `Ra lệnh thu hồi 100% minh bạch, đổi mới gấp đôi cho khách (Chi ${formatVND(Math.round(stakeAmt * 0.4))})`,
            costCash: Math.round(stakeAmt * 0.4),
            outcomes: [
              {
                text: `Khách hàng cảm phục chữ Tín vàng mười của CEO ${state.fullName}! Uy tín thương hiệu ${biz.companyName} tăng vọt +18% định giá!`,
                delta: { karma: 20, fame: 15, happiness: 12 },
                businessValuationDeltaPct: 18,
              },
            ],
          },
          {
            id: 'quiet_patch_warranty',
            label: 'Âm thầm cử đội kỹ thuật bảo hành tận nơi miễn phí cho những lô bị phản ánh',
            outcomes: [
              {
                text: 'Xử lý êm thấm tiết kiệm chi phí, giữ ổn định hoạt động kinh doanh của các chi nhánh.',
                delta: { smarts: 4, stress: 8 },
                businessValuationDeltaPct: 5,
              },
            ],
          },
          {
            id: 'cover_up_sell_all',
            label: 'Giấu nhẹm bán sạch ra thị trường thu hồi vốn, ai kêu thì đổ lỗi do người dùng bảo quản sai!',
            outcomes: [
              {
                weight: 1,
                text: 'Lô hàng tiêu thụ trót lọt giúp công ty tiết kiệm cả đống tiền mặt!',
                delta: { cash: Math.round(stakeAmt * 0.3), karma: -22 },
              },
              {
                weight: 2,
                text: `Hội Bảo vệ Người tiêu dùng phanh phui lỗi hàng loạt! Tẩy chay diện rộng cuốn bay -25% định giá ${biz.companyName}!`,
                delta: { fame: -20, happiness: -20, karma: -18 },
                businessValuationDeltaPct: -25,
              },
            ],
          },
        ],
      },
      {
        id: 'dyn_ceo_cfo_embezzle',
        title: `Phát hiện Kế toán trưởng lập hợp đồng khống rút ruột ${biz.companyName}`,
        category: 'money',
        contextBadge: '🏢 Quyết Định Chủ Tịch CEO',
        minAge: age,
        maxAge: age,
        prompt: `Kiểm toán nội bộ phát hiện Kế toán trưởng lén kê khống chi phí quảng cáo rút ruột ${formatVND(Math.round(stakeAmt * 0.5))}. Người này quỳ xuống khóc lóc xin nộp lại gấp rưỡi trong bí mật để khỏi đi tù!`,
        choices: [
          {
            id: 'recover_150pct_fire',
            label: 'Thu hồi đủ 150% tiền thất thoát nộp vào két, sa thải ngay lập tức và siết chặt hệ thống ERP kiểm soát',
            outcomes: [
              {
                text: `Thu hồi ròng +${formatVND(Math.round(stakeAmt * 0.75))} về két và vá kín lỗ hổng tài chính cho ${biz.companyName}!`,
                delta: { cash: Math.round(stakeAmt * 0.75), smarts: 5, happiness: 12 },
                businessValuationDeltaPct: 12,
              },
            ],
          },
          {
            id: 'hand_over_economic_police',
            label: 'Chuyển thẳng hồ sơ cho Cơ quan Cảnh sát Điều tra tội phạm Kinh tế xử lý nghiêm làm gương!',
            outcomes: [
              {
                text: 'Kỷ luật thép của Chủ tịch khiến toàn bộ bộ máy quản lý răm rắp minh bạch, nhà đầu tư cực kỳ tin tưởng!',
                delta: { karma: 18, fame: 10, happiness: 10 },
                businessValuationDeltaPct: 16,
              },
            ],
          },
        ],
      },
      {
        id: 'dyn_ceo_gov_megaproject',
        title: `Đấu thầu siêu dự án cung ứng độc quyền cho ${biz.companyName}`,
        category: 'money',
        contextBadge: '🏢 Quyết Định Chủ Tịch CEO',
        minAge: age,
        maxAge: age,
        prompt: `Một hợp đồng cung ứng quy mô toàn quốc vừa mở thầu. Một tay "cò dự án" gạ bạn chi 300 triệu tiền "bôi trơn thông cửa", hoặc bạn phải tự đấu thầu công khai bằng năng lực công nghệ vượt trội!`,
        choices: [
          {
            id: 'win_by_tech_proposal',
            label: 'Đích thân dẫn đội kỹ sư thuyết trình giải pháp tiết kiệm 20% chi phí, thắng thầu minh bạch!',
            outcomes: [
              {
                text: `Hồ sơ thầu của ${biz.companyName} đạt điểm tuyệt đối! Trúng gói thầu lớn đẩy định giá tập đoàn tăng +20% và chia cổ tức nóng +${formatVND(Math.round(stakeAmt * 0.6))}!`,
                delta: { cash: Math.round(stakeAmt * 0.6), fame: 12, karma: 14, happiness: 16 },
                businessValuationDeltaPct: 20,
              },
            ],
          },
          {
            id: 'pay_broker_shortcut',
            label: 'Đưa 300 triệu cho tay cò lo lót chạy cửa sau trúng thầu cho nhàn (Chi 300 tr)',
            costCash: 300_000_000,
            outcomes: [
              {
                weight: 1,
                text: `Trúng gói thầu ngầm mang về khoản lãi nhanh +${formatVND(stakeAmt)}!`,
                delta: { cash: stakeAmt, karma: -22 },
                businessValuationDeltaPct: 10,
              },
              {
                weight: 2,
                text: 'Tay cò hóa ra là kẻ lừa đảo chạy dự án ảo ôm 300 triệu biến mất tăm!',
                delta: { happiness: -18, stress: 14 },
              },
            ],
          },
        ],
      },
    );

    // Hydrate all 24+ Megabank + Extra Executive CEO corporate blueprints dynamically (28+ CEO scenarios total!)
    const allCeoBlueprints = [...MEGABANK_CEO_BLUEPRINTS, ...EXTRA_CEO_BLUEPRINTS];
    for (const bp of allCeoBlueprints) {
      const replaceCompany = (txt: string) => txt.replace(/\{COMPANY\}/g, biz.companyName);
      list.push({
        id: `dyn_${bp.id}`,
        title: replaceCompany(bp.title),
        category: 'money',
        contextBadge: '🏢 Quyết Định Chủ Tịch CEO',
        minAge: age,
        maxAge: age,
        prompt: replaceCompany(bp.prompt),
        choices: bp.choices.map((ch) => {
          const cost = ch.costMult ? Math.max(10_000_000, Math.round(stakeAmt * ch.costMult)) : undefined;
          const gain = ch.cashMult ? Math.max(25_000_000, Math.round(stakeAmt * ch.cashMult)) : 0;
          return {
            id: ch.id,
            label: replaceCompany(ch.label),
            costCash: cost,
            outcomes: [
              {
                text: replaceCompany(ch.outcomeText),
                delta: {
                  cash: gain > 0 ? gain : undefined,
                  happiness: ch.happiness ?? 10,
                  karma: ch.karma,
                  fame: ch.fame,
                },
                businessValuationDeltaPct: ch.valPct,
              },
            ],
          };
        }),
      });
    }
  }

  // F. ROYALTY, POLITICS, PRO ATHLETE, SHOWBIZ/ASTRONAUT, MILITARY, MAFIA, CASINO OWNER, VAMPIRE
  if (state.royalty) {
    list.push({
      id: 'dyn_royal_palace_intrigue',
      title: 'Mật tấu trong Hoàng Cung: Quý tộc lũng đoạn ngân khố',
      category: 'fame',
      contextBadge: `👑 Triều Chính (${state.royalty.title})`,
      minAge: age,
      maxAge: age,
      prompt: `Ngự sử Đài dâng mật tấu: một Bá tước trong Hoàng tộc đang lợi dụng danh nghĩa Hoàng cung thâu tóm đất công và gửi lễ vật 2 tỷ ₫ cầu xin bạn (${state.royalty.title}) nhắm mắt làm ngơ!`,
      choices: [
        {
          id: 'royal_decree_purge',
          label: 'Ban Sắc chỉ tước tước vị kẻ tham nhũng, tịch thu tài sản mở Quỹ An sinh cho thần dân!',
          outcomes: [
            {
              text: 'Thần dân cả nước tung hô bậc minh quân! Uy vọng Hoàng gia và danh tiếng của bạn vang dội khắp năm châu!',
              delta: { fame: 16, karma: 22, happiness: 16 },
            },
          ],
        },
        {
          id: 'royal_quiet_tribute',
          label: 'Thu nạp 2 tỷ ₫ vào kho riêng Hoàng thất rồi giáng chức nhẹ cảnh cáo trong nội bộ',
          outcomes: [
            {
              text: 'Ngân khố cá nhân tăng thêm +2 tỷ ₫ êm thấm sau bức rèm nhung cung điện.',
              delta: { cash: 2_000_000_000, karma: -16, happiness: 8 },
            },
          ],
        },
      ],
    });
    for (const raw of ROYALTY_EXTRA_SCENARIOS) {
      list.push(hydratePlaceholders(raw, bossName, coworkerName, state.royalty.title, age));
    }
  }

  if (state.politics) {
    list.push({
      id: 'dyn_pol_live_debate_trap',
      title: 'Bẫy chất vấn trực tiếp trên sóng Truyền hình Quốc gia',
      category: 'career',
      contextBadge: `🏛️ Chính Trường (${state.politics.title})`,
      minAge: age,
      maxAge: age,
      prompt: `Đang trả lời chất vấn trực tiếp trước hàng triệu cử tri, phe đối lập bất ngờ tung ra bộ câu hỏi xoáy về dự án hạ tầng đội vốn nhằm hạ bệ uy tín ghế ${state.politics.title} của bạn!`,
      choices: [
        {
          id: 'show_audit_data_live',
          label: 'Bình tĩnh giơ bảng số liệu kiểm toán độc lập công khai từng đồng ngân sách và cam kết tiến độ thép!',
          outcomes: [
            {
              text: 'Màn ứng biến sắc bén khiến cả nghị trường vỗ tay vang dội! Tỉ lệ cử tri ủng hộ bạn tăng vọt!',
              delta: { fame: 16, smarts: 5, karma: 14, happiness: 15 },
            },
          ],
        },
        {
          id: 'lobbyist_campaign_deal',
          label: 'Sau phiên họp, nhận 1,5 tỷ ₫ tài trợ ngầm từ tập đoàn xây dựng để ưu tiên gói thầu mới',
          outcomes: [
            {
              weight: 1,
              text: 'Khoản tài trợ ngầm 1,5 tỷ ₫ chảy êm vào quỹ riêng không để lại dấu vết.',
              delta: { cash: 1_500_000_000, karma: -25 },
            },
            {
              weight: 1,
              text: 'Báo chí điều tra phanh phui mối quan hệ sân sau khiến uy tín chính trị của bạn sứt mẻ nghiêm trọng!',
              delta: { fame: -22, happiness: -20, karma: -20 },
            },
          ],
        },
      ],
    });
    for (const raw of POLITICS_EXTRA_SCENARIOS) {
      list.push(hydratePlaceholders(raw, bossName, coworkerName, state.politics.title, age));
    }
  }

  if (state.proAthlete) {
    list.push({
      id: 'dyn_ath_match_fixing_offer',
      title: `Cám dỗ bán độ 3 tỷ ₫ trước trận Chung kết của ${state.proAthlete.clubName}`,
      category: 'fame',
      contextBadge: `${state.proAthlete.emoji} Sự Nghiệp Thể Thao`,
      minAge: age,
      maxAge: age,
      prompt: `Đêm trước trận Chung kết Cúp Quốc gia, một cuộc gọi nặc danh đề nghị chuyển 3 tỷ ₫ tiền mặt nếu ngày mai bạn giả vờ trượt chân phạm lỗi phạt đền ở phút 80!`,
      choices: [
        {
          id: 'report_score_hattrick',
          label: 'Báo ngay cho An ninh Liên đoàn rồi cháy hết mình ghi bàn quyết định nâng Cúp Vô Địch!',
          outcomes: [
            {
              text: `Siêu phẩm phút bù giờ đưa ${state.proAthlete.clubName} lên ngôi Vương! Bạn nhận thưởng Vô địch +450 triệu ₫ và trở thành Người hùng Thể thao!`,
              delta: { cash: 450_000_000, fame: 22, karma: 20, happiness: 20 },
            },
          ],
        },
        {
          id: 'throw_match_3b',
          label: 'Nhận 3 tỷ ₫ rồi cố tình đá phản lưới nhà/phạm lỗi kín đáo phút cuối',
          outcomes: [
            {
              weight: 1,
              text: 'Trọng tài tưởng tai nạn sân cỏ thật, bạn lặng lẽ nhận 3 tỷ ₫ trong bóng tối.',
              delta: { cash: 3_000_000_000, karma: -35, happiness: -6 },
            },
            {
              weight: 2,
              text: 'Cơ quan chống tiêu cực thể thao khui ra đường dây cá độ! Bạn bị treo giò và phạt tù vì dàn xếp tỉ số!',
              delta: { fame: -40, happiness: -35 },
              prisonYears: 3,
              prisonReason: 'Nhận hối lộ dàn xếp tỉ số trận đấu thể thao chuyên nghiệp',
            },
          ],
        },
      ],
    });
    for (const raw of PRO_ATHLETE_EXTRA_SCENARIOS) {
      list.push(hydratePlaceholders(raw, bossName, coworkerName, state.proAthlete.clubName, age));
    }
  }

  if (state.specialCareer) {
    const sc = state.specialCareer;
    list.push({
      id: `dyn_star_${sc.role}_crisis`,
      title:
        sc.role === 'astronaut'
          ? 'Báo động rò rỉ áp suất trên mô-đun Trạm Vũ Trụ!'
          : `Lời đề nghị đổi tình/tiền lấy hợp đồng bom tấn cho ${sc.title}`,
      category: 'fame',
      contextBadge: `${sc.emoji} Tình huống ${sc.title}`,
      minAge: age,
      maxAge: age,
      prompt:
        sc.role === 'astronaut'
          ? 'Mảnh thiên thạch siêu nhỏ quệt thủng van điều áp khoang nghiên cứu ngoài quỹ đạo! Trạm điều khiển mặt đất cho bạn 90 giây quyết định phương án EVA ngoài khoảng không!'
          : 'Một nhà đầu tư quyền lực quốc tế hứa bơm hợp đồng độc quyền trị giá 900 triệu ₫ và đưa bạn lên trang bìa toàn cầu, nhưng ép bạn ký điều khoản chèn ép đồng nghiệp cùng đoàn!',
      choices: [
        {
          id: 'heroic_mastery_win',
          label:
            sc.role === 'astronaut'
              ? 'Mặc đồ bảo hộ lao ra ngoài khoảng không hàn kín vết nứt bằng thiết bị laser cầm tay!'
              : 'Đàm phán sòng phẳng bằng thực lực ngôi sao, bảo vệ quyền lợi cả ekip và chốt cát-xê sạch!',
          outcomes: [
            {
              text:
                sc.role === 'astronaut'
                  ? 'Pha sửa chữa ngoài vũ trụ ngoạn mục cứu sống cả phi hành đoàn! Cơ quan Vũ trụ thưởng nóng 500 triệu ₫!'
                  : 'Nhà đầu tư nể phục khí chất ngôi sao hạng S của bạn và ký hợp đồng sòng phẳng +650 triệu ₫!',
              delta: { cash: 600_000_000, fame: 20, karma: 16, happiness: 18 },
            },
          ],
        },
        {
          id: 'ruthless_self_gain',
          label:
            sc.role === 'astronaut'
              ? 'Đóng sập cửa khoang cách ly bỏ mặc thiết bị thí nghiệm đắt tiền để an toàn tuyệt đối'
              : 'Ký luôn điều khoản độc quyền bất chấp đồng nghiệp bị cắt vai để ôm trọn 900 triệu ₫!',
          outcomes: [
            {
              text:
                sc.role === 'astronaut'
                  ? 'Bạn an toàn tuyệt đối nhưng thiệt hại thiết bị làm giảm điểm đánh giá nhiệm vụ.'
                  : 'Bạn thu về +900 triệu ₫ cát-xê khủng nhưng mang tiếng lạnh lùng tàn nhẫn trong giới.',
              delta: {
                cash: sc.role === 'astronaut' ? 0 : 900_000_000,
                karma: -14,
                happiness: 6,
              },
            },
          ],
        },
      ],
    });
    for (const raw of SPECIAL_STAR_EXTRA_SCENARIOS) {
      list.push(hydratePlaceholders(raw, bossName, coworkerName, sc.title, age));
    }
  }

  if (state.mafia || state.undergroundLab) {
    list.push({
      id: 'dyn_mafia_mole_hunt',
      title: 'Nghi vấn có nội gián cài trong Băng đảng đêm giao hàng',
      category: 'crime',
      contextBadge: '🐉 Tình huống Thế Giới Ngầm',
      minAge: age,
      maxAge: age,
      prompt:
        'Trước giờ xuất bến lô hàng lậu trị giá tiền tỷ ở cảng đêm, quân sư báo tin có 1 tên đàn em vừa lén gọi điện ở trạm xăng — nghi là chim mồi báo tin cho Cảnh sát Hình sự phục kích!',
      choices: [
        {
          id: 'decoy_truck_switch',
          label: 'Tương kế tựu kế: Cho xe tải rỗng chạy đường chính nhử chốt, chuyển hàng thật đi ca-nô đường sông!',
          outcomes: [
            {
              text: 'Mưu kế thần sầu! Chốt phục kích vồ hụt xe tải rỗng còn bạn thu trọn +680 triệu ₫ tiền hàng sạch bóng!',
              delta: { cash: 680_000_000, smarts: 5, happiness: 14, karma: -12 },
            },
          ],
        },
        {
          id: 'abort_burn_trace',
          label: 'Hủy chuyến hàng ngay lập tức, rút êm toàn bộ anh em bảo toàn lực lượng',
          outcomes: [
            {
              text: 'Đúng 10 phút sau 4 xe đặc nhiệm ập tới bến cảng trống không! Sự cẩn trọng đã cứu bạn khỏi cảnh bóc lịch!',
              delta: { smarts: 4, stress: -6, happiness: 8 },
            },
          ],
        },
      ],
    });
  }

  if (state.ownedCasino) {
    list.push({
      id: 'dyn_casino_card_counter',
      title: `Cao thủ đếm bài thắng thông 4 tỷ tại ${state.ownedCasino.casinoName}`,
      category: 'money',
      contextBadge: '🎰 Tình huống Chủ Sòng Bạc',
      minAge: age,
      maxAge: age,
      prompt: `Camera giám sát phát hiện một tay chơi mặc vest trắng thắng liền 16 ván Blackjack & Baccarat tại ${state.ownedCasino.casinoName} bằng kỹ thuật đếm bài siêu việt (hoặc chip từ ẩn dưới tay áo)!`,
      choices: [
        {
          id: 'hire_as_security_chief',
          label: 'Đích thân xuống bàn mời rượu và chiêu mộ hắn về làm Cố vấn Chống Gian lận cho Sòng bạc của bạn!',
          outcomes: [
            {
              text: 'Thu phục nhân tài! Từ ngày có cao thủ soi bàn, doanh thu Nhà cái tăng thêm +850 triệu ₫ tiền chặn gian lận!',
              delta: { cash: 850_000_000, smarts: 5, happiness: 14 },
            },
          ],
        },
        {
          id: 'blacklist_escort_out',
          label: 'Đổi bộ bài xáo máy tự động và lịch sự mời hắn vào danh sách đen cấm cửa vĩnh viễn',
          outcomes: [
            {
              text: 'Giữ vững uy tín sòng bạc quốc tế và chặn đứng mạch thua lỗ của bàn VIP!',
              delta: { happiness: 8, smarts: 3 },
            },
          ],
        },
      ],
    });
  }

  if (state.mafia || state.undergroundLab || state.ownedCasino) {
    for (const raw of MAFIA_CASINO_EXTRA_SCENARIOS) {
      list.push(hydratePlaceholders(raw, bossName, coworkerName, 'Ông Trùm Ngầm', age));
    }
  }

  if (state.military) {
    list.push({
      id: 'dyn_mil_night_exercise',
      title: `Tình huống khẩn cấp trên thao trường ${state.military.branchName}`,
      category: 'career',
      contextBadge: `${state.military.emoji} Tình huống Quân Ngũ`,
      minAge: age,
      maxAge: age,
      prompt: `Giữa buổi diễn tập ban đêm mưa bão, thiết bị thông tin liên lạc của tổ trinh sát bị chập sóng trong rừng sâu! Chỉ huy hỏi phương án xử lý của bạn (${state.military.rankTitle})!`,
      choices: [
        {
          id: 'navigate_compass_rescue',
          label: 'Dẫn tổ cơ động định vị bằng la bàn & sao trời tiếp cận ứng cứu đồng đội an toàn',
          outcomes: [
            {
              text: 'Hoàn thành xuất sắc nhiệm vụ trong điều kiện khắc nghiệt! Toàn đơn vị biểu dương và thưởng phép +30 triệu ₫!',
              delta: { cash: 30_000_000, karma: 16, health: 4, happiness: 14 },
            },
          ],
        },
        {
          id: 'hold_base_signal_flare',
          label: 'Giữ vững vị trí tập kết, bắn pháo hiệu dẫn đường đúng điều lệnh an toàn',
          outcomes: [
            {
              text: 'Tổ trinh sát nhìn thấy pháo hiệu rút về căn cứ an toàn tuyệt đối.',
              delta: { smarts: 4, karma: 10, happiness: 8 },
            },
          ],
        },
      ],
    });
    for (const raw of MILITARY_EXTRA_SCENARIOS) {
      list.push(hydratePlaceholders(raw, bossName, coworkerName, state.military.rankTitle, age));
    }
  }

  if (state.vampire?.isVampire) {
    list.push({
      id: 'dyn_vampire_hunter_inquisition',
      title: 'Hội Thợ Săn Ma Cà Rồng lần ra dấu vết dinh thự đêm',
      category: 'crime',
      contextBadge: '🦇 Biến Cố Huyết Tộc',
      minAge: age,
      maxAge: age,
      prompt:
        'Ba tay thợ săn đeo thánh giá bạc và nỏ tẩm tỏi đang rình rập ngoài cổng dinh thự của bạn vì nghi ngờ một công dân trẻ mãi không già suốt nhiều thập kỷ!',
      choices: [
        {
          id: 'hypnotize_memory_wipe',
          label: 'Dùng Huyết nhãn thôi miên xóa sạch ký ức của chúng rồi lấy luôn túi chiến lợi phẩm vàng bạc!',
          outcomes: [
            {
              text: 'Đám thợ săn ngơ ngác bỏ đi tay không, để lại rương cổ vật trị giá +180 triệu ₫ cho bạn!',
              delta: { cash: 180_000_000, happiness: 14, smarts: 4 },
            },
          ],
        },
        {
          id: 'host_daylight_decoy_party',
          label: 'Cho Quyến thuộc đóng giả bản thân mở tiệc trà ban ngày đánh tan mọi lời đồn đại',
          outcomes: [
            {
              text: 'Màn kịch hoàn hảo khiến Hội Thợ Săn tin rằng chúng đã nhầm địa chỉ và rút quân vĩnh viễn!',
              delta: { smarts: 5, stress: -10, happiness: 10 },
            },
          ],
        },
      ],
    });
  }

  // G. UNEMPLOYED ADULT — PROACTIVE BITLIFE HEADHUNTER / CAREER INVITATION POPUPS!
  if (
    age >= 19 &&
    !state.job &&
    !state.business &&
    !state.royalty &&
    !state.politics &&
    !state.proAthlete &&
    !state.specialCareer &&
    !state.military &&
    !state.isRetired &&
    state.education !== 'university_enrolled'
  ) {
    const qualifiedTrack =
      CAREER_TRACKS.find(
        (t) =>
          (!t.requiredDegrees || t.requiredDegrees.some((d) => state.degrees.includes(d))) &&
          (!t.minSmarts || state.smarts >= t.minSmarts),
      ) ?? CAREER_TRACKS.find((t) => t.id === 'realtor')!;

    list.push({
      id: `dyn_headhunter_offer_${qualifiedTrack.id}`,
      title: `🤝 Lời mời nhận việc nóng ngành ${qualifiedTrack.name}`,
      category: 'career',
      contextBadge: '💼 Cơ Hội Nghề Nghiệp',
      minAge: age,
      maxAge: age,
      prompt: `Một nhà tuyển dụng săn đầu người tình cờ ấn tượng với hồ sơ của bạn và ngỏ ý nhận thẳng bạn vào vị trí "${qualifiedTrack.tiers[0].title}" (Lương ${formatVND(qualifiedTrack.tiers[0].baseSalary)}/năm) không cần chờ đợi!`,
      choices: [
        {
          id: 'accept_instant_job',
          label: `${qualifiedTrack.emoji} Ký hợp đồng đi làm "${qualifiedTrack.tiers[0].title}" ngay lập tức!`,
          outcomes: [
            {
              text: `Chúc mừng! Bạn chính thức nhậm chức ${qualifiedTrack.tiers[0].title} với mức lương khởi điểm ${formatVND(qualifiedTrack.tiers[0].baseSalary)}/năm!`,
              delta: { happiness: 14, cash: 5_000_000 },
              grantStarterJobTrackId: qualifiedTrack.id,
            },
          ],
        },
        {
          id: 'stay_free_agent',
          label: 'Từ chối lịch sự để tự do đầu tư / khởi nghiệp theo con đường riêng',
          outcomes: [
            {
              text: 'Bạn giữ trọn sự tự do tự tại để ấp ủ những phi vụ lớn hơn của riêng mình.',
              delta: { happiness: 4 },
            },
          ],
        },
      ],
    });
  }

  return list;
}

// ======================== 2. NAMED-NPC FAMILY, LOVE, ENEMY, PET & STREET SCENARIOS ========================

export function buildPersonalAndWorldCandidates(state: LifeState, _rng: RNG): LifeEvent[] {
  const age = state.age;
  if (state.inPrison) return [];

  const list: LifeEvent[] = [];
  const partner: Person | undefined = state.relationships.find(
    (r) => (r.role === 'spouse' || r.role === 'partner') && r.alive,
  );
  const teenOrChild: Person | undefined = state.relationships.find(
    (r) => r.role === 'child' && r.alive && r.age >= 5,
  );
  const livingParent: Person | undefined = state.relationships.find(
    (r) => (r.role === 'father' || r.role === 'mother') && r.alive,
  );
  const bestFriend: Person | undefined = state.relationships.find(
    (r) => (r.role === 'best_friend' || r.role === 'friend' || r.role === 'sibling') && r.alive,
  );
  const enemy: Person | undefined = state.relationships.find(
    (r) => r.role === 'enemy' && r.alive,
  );
  const pet = state.pets[0];
  const rentedProp = state.properties.find((p) => p.isRentedOut);

  // 1. NAMED SPOUSE / PARTNER DILEMMAS
  if (partner) {
    const pLabel = partner.role === 'spouse' ? (partner.gender === 'male' ? 'Chồng' : 'Vợ') : 'Người yêu';
    list.push(
      {
        id: 'dyn_rel_partner_phone_check',
        title: `${pLabel} ${partner.name} đòi kiểm tra tin nhắn điện thoại lúc nửa đêm`,
        category: 'love',
        contextBadge: '❤️ Tình huống Tình Cảm',
        minAge: age,
        maxAge: age,
        prompt: `Vừa bước từ phòng tắm ra, bạn thấy ${pLabel.toLowerCase()} ${partner.name} cầm điện thoại của bạn hỏi thẳng mật khẩu mở khóa vì thấy thông báo tin nhắn lúc 11h30 đêm: "Anh/Em có gì giấu tôi không?"`,
        choices: [
          {
            id: 'unlock_transparent_hug',
            label: 'Mỉm cười mở khóa ngay lập tức — chỉ là tin nhắn tổng đài khuyến mãi — rồi ôm trấn an nửa kia',
            outcomes: [
              {
                text: `${partner.name} ngượng ngùng bật cười xin lỗi vì ghen bóng ghen gió, tình cảm hai người càng thêm khăng khít!`,
                delta: { happiness: 12, karma: 6 },
                targetPersonId: partner.id,
                relationshipDelta: 15,
              },
            ],
          },
          {
            id: 'refuse_privacy_principle',
            label: 'Kiên quyết giữ quyền riêng tư cá nhân và đề nghị đối thoại thẳng thắn về niềm tin',
            outcomes: [
              {
                text: `${partner.name} hơi hờn dỗi lúc đầu nhưng cũng tôn trọng ranh giới riêng tư của bạn.`,
                delta: { happiness: -2, smarts: 2 },
                targetPersonId: partner.id,
                relationshipDelta: -4,
              },
            ],
          },
          {
            id: 'flip_check_theirs_back',
            label: `"Được thôi, hai đứa cùng mở khóa đổi máy cho nhau kiểm tra ngay bây giờ!"`,
            outcomes: [
              {
                text: `${partner.name} chột dạ vì đang lén giấu giỏ hàng Shopee 15 triệu chưa thanh toán, lập tức đặt điện thoại xuống pha trà nịnh bạn!`,
                delta: { happiness: 14, smarts: 4 },
                targetPersonId: partner.id,
                relationshipDelta: 8,
              },
            ],
          },
        ],
      },
      {
        id: 'dyn_rel_partner_luxury_impulse',
        title: `${partner.name} năn nỉ mua chuyến nghỉ dưỡng / món đồ hiệu bất ngờ`,
        category: 'love',
        contextBadge: '❤️ Tình huống Gia Đình',
        minAge: age,
        maxAge: age,
        prompt: `${pLabel} ${partner.name} mắt long lanh gửi link cặp đồng hồ đôi & kỳ nghỉ kỷ niệm trị giá 35 triệu ₫, thủ thỉ: "Lâu rồi tụi mình chưa hâm nóng tình cảm!"`,
        choices: [
          {
            id: 'buy_surprise_gift',
            label: 'Chốt đơn tặng luôn không cần nghĩ cho nửa kia hạnh phúc rạng ngời (Chi 35 tr)',
            costCash: 35_000_000,
            outcomes: [
              {
                text: `${partner.name} vỡ òa sung sướng khoe khắp Facebook người bạn đời tâm lý số 1 thế giới!`,
                delta: { happiness: 16, karma: 8 },
                targetPersonId: partner.id,
                relationshipDelta: 20,
              },
            ],
          },
          {
            id: 'cook_homemade_dinner',
            label: 'Thuyết phục tiết kiệm tài chính và tự tay vào bếp nấu bữa tối nến hoa lãng mạn (Chi 1,5 tr)',
            costCash: 1_500_000,
            outcomes: [
              {
                text: `Bữa tối tự nấu ấm áp khiến ${partner.name} cảm động chẳng kém gì khách sạn 5 sao!`,
                delta: { happiness: 11, karma: 6 },
                targetPersonId: partner.id,
                relationshipDelta: 12,
              },
            ],
          },
          {
            id: 'scold_wasteful',
            label: 'Cằn nhằn tiêu xài hoang phí giữa thời buổi kinh tế khó khăn',
            outcomes: [
              {
                text: `${partner.name} giận dỗi chiến tranh lạnh suốt 1 tuần liền!`,
                delta: { happiness: -10 },
                targetPersonId: partner.id,
                relationshipDelta: -16,
              },
            ],
          },
        ],
      },
    );
  }

  // 2. NAMED CHILD PARENTING DILEMMAS (CLASSIC BITLIFE PARENTING!)
  if (teenOrChild) {
    list.push({
      id: 'dyn_child_dream_vs_grades',
      title: `Con bạn (${teenOrChild.name}) bị mời phụ huynh vì mê làm Game / Nhạc hơn học Toán`,
      category: 'family',
      contextBadge: '👨‍👩‍👧 Tình huống Nuôi Dạy Con',
      minAge: age,
      maxAge: age,
      prompt: `Giáo viên gọi điện báo bé ${teenOrChild.name} (${teenOrChild.age} tuổi) suốt ngày vẽ vời viết kịch bản game trong giờ học, nhưng sản phẩm con tự làm lại cực kỳ sáng tạo! Bạn dạy con thế nào?`,
      choices: [
        {
          id: 'balance_mentor_talent',
          label: 'Khen ngợi tài năng sáng tạo của con, thỏa thuận giữ điểm văn hóa khá giỏi sẽ đầu tư máy tính xịn cho con (Chi 18 tr)',
          costCash: 18_000_000,
          outcomes: [
            {
              text: `${teenOrChild.name} ôm chầm lấy bạn hứa giữ vững học lực và say mê phát triển tài năng vượt bậc!`,
              delta: { happiness: 15, karma: 12 },
              targetPersonId: teenOrChild.id,
              relationshipDelta: 20,
            },
          ],
        },
        {
          id: 'strict_discipline_talk',
          label: 'Nghiêm khắc thu thiết bị trong giờ học, quy định rõ giờ nào việc nấy',
          outcomes: [
            {
              text: `${teenOrChild.name} hơi xị mặt nhưng điểm số trên lớp cải thiện rõ rệt vào cuối kỳ.`,
              delta: { happiness: 4 },
              targetPersonId: teenOrChild.id,
              relationshipDelta: -5,
            },
          ],
        },
      ],
    });
  }

  // 3. NAMED FRIEND / SIBLING CRYPTO OR LOAN PITCH
  if (bestFriend && age >= 18) {
    list.push({
      id: 'dyn_friend_business_pitch',
      title: `${bestFriend.name} rủ góp vốn mở quán Lẩu nướng đêm`,
      category: 'money',
      contextBadge: '🤝 Tình huống Bạn Bè',
      minAge: age,
      maxAge: age,
      prompt: `${bestFriend.name} hào hứng mang bản kế hoạch mở quán Lẩu nướng vỉa hè khu đại học, rủ bạn hùn 50 triệu ₫ chia đôi lợi nhuận ngay mùa đông này!`,
      choices: [
        {
          id: 'invest_audit_menu',
          label: 'Góp 50 triệu nhưng trực tiếp kiểm soát thu chi & công thức nước lẩu (Chi 50 tr)',
          costCash: 50_000_000,
          outcomes: [
            {
              weight: 3,
              text: `Quán đông nghẹt sinh viên mỗi tối! Cuối năm ${bestFriend.name} chia cổ tức mang về cho bạn +145 triệu ₫!`,
              delta: { cash: 145_000_000, happiness: 14 },
              targetPersonId: bestFriend.id,
              relationshipDelta: 15,
            },
            {
              weight: 1,
              text: 'Mưa bão kéo dài làm quán chỉ hòa vốn, thu về lại 45 triệu ₫ nhưng thêm gắn kết anh em.',
              delta: { cash: 45_000_000, happiness: 4 },
              targetPersonId: bestFriend.id,
              relationshipDelta: 8,
            },
          ],
        },
        {
          id: 'decline_keep_friendship',
          label: 'Từ chối khéo nguyên tắc "bạn bè không hùn tiền" để giữ tình cảm bền lâu',
          outcomes: [
            {
              text: `${bestFriend.name} hiểu ý vui vẻ cụng ly chuyển sang bàn chuyện bóng đá.`,
              delta: { smarts: 2, happiness: 4 },
            },
          ],
        },
      ],
    });
  }

  // 4. NAMED ENEMY REVENGE ENCOUNTER
  if (enemy) {
    list.push({
      id: 'dyn_enemy_smear_ambush',
      title: `Kẻ thù ${enemy.name} tung tin đồn thất thiệt bôi nhọ bạn!`,
      category: 'crime',
      contextBadge: '⚔️ Đụng Độ Kẻ Thù',
      minAge: age,
      maxAge: age,
      prompt: `Kẻ thù không đội trời chung ${enemy.name} lập nick ảo tung tin bịa đặt nhằm hạ uy tín của bạn với đối tác và hàng xóm!`,
      choices: [
        {
          id: 'sue_defamation_win',
          label: 'Thuê luật sư lập vi bằng kiện thẳng tội Vu khống đòi bồi thường danh dự!',
          outcomes: [
            {
              text: `${enemy.name} tái mặt phải đăng bài xin lỗi công khai và đền bù cho bạn +65 triệu ₫!`,
              delta: { cash: 65_000_000, happiness: 16, karma: 8 },
            },
          ],
        },
        {
          id: 'ignore_flex_success',
          label: 'Chẳng thèm chấp — đăng ảnh thành tựu rực rỡ khiến kẻ đố kỵ tức nổ đom đóm mắt',
          outcomes: [
            {
              text: 'Mọi người đều rõ nhân cách bạn nên tin đồn tự tan biến như bọt xà phòng!',
              delta: { happiness: 10, karma: 6 },
            },
          ],
        },
      ],
    });
  }

  // 5. NAMED PET & LANDLORD TENANT DILEMMAS
  if (pet) {
    list.push({
      id: 'dyn_pet_garden_treasure',
      title: `Thú cưng ${pet.emoji} ${pet.name} đào được vật lạ ngoài sân!`,
      category: 'money',
      contextBadge: '🐾 Tình huống Thú Cưng',
      minAge: age,
      maxAge: age,
      prompt: `Sáng Chủ nhật, bé ${pet.name} (${pet.species}) sủa vang bới tung bụi hoa góc vườn, lôi lên một hộp thiếc cổ bọc vải điều đỏ chót!`,
      choices: [
        {
          id: 'open_tin_box_reward_pet',
          label: 'Mở hộp kiểm tra và thưởng ngay bữa pate thượng hạng cho bé cưng!',
          outcomes: [
            {
              text: `Bên trong là 3 đồng bạc Đông Dương & nhẫn vàng xưa bán cho nhà sưu tầm được +38 triệu ₫! ${pet.name} đúng là thần tài nhỏ!`,
              delta: { cash: 38_000_000, happiness: 16 },
            },
          ],
        },
        {
          id: 'donate_museum_honor',
          label: 'Mang giao nộp Bảo tàng Địa phương giám định di vật lịch sử',
          outcomes: [
            {
              text: 'Bảo tàng trao giấy khen Công dân Văn hóa kèm tiền thưởng phát hiện cổ vật +15 triệu ₫!',
              delta: { cash: 15_000_000, karma: 16, fame: 6, happiness: 12 },
            },
          ],
        },
      ],
    });
  }

  if (rentedProp) {
    list.push({
      id: 'dyn_landlord_sublet_studio',
      title: `Khách thuê "${rentedProp.name}" tự ý ngăn phòng cho thuê lại giá gấp đôi!`,
      category: 'money',
      contextBadge: '🏠 Tình huống Chủ Nhà',
      minAge: age,
      maxAge: age,
      prompt: `Ghé kiểm tra định kỳ căn ${rentedProp.name}, bạn phát hiện khách thuê đã tự ý lắp studio livestream & chia phòng phụ thu lời đậm mà không báo chủ nhà!`,
      choices: [
        {
          id: 'renegotiate_profit_share',
          label: 'Ký phụ lục hợp đồng thương mại hợp thức hóa và thu thêm +45 triệu ₫ phụ phí thuê năm nay!',
          outcomes: [
            {
              text: 'Khách thuê vui vẻ đồng ý trả thêm +45 triệu ₫ vì đang ăn nên làm ra, đôi bên cùng thắng!',
              delta: { cash: 45_000_000, smarts: 4, happiness: 12 },
            },
          ],
        },
        {
          id: 'forbid_restore_original',
          label: 'Yêu cầu tháo dỡ trả lại hiện trạng ban đầu để bảo vệ kết cấu căn nhà',
          outcomes: [
            {
              text: 'Khách thuê nghiêm túc khắc phục ngay, căn nhà giữ nguyên độ mới bền đẹp.',
              delta: { happiness: 6 },
            },
          ],
        },
      ],
    });
  }

  if (livingParent && age >= 20) {
    const pTitle = livingParent.role === 'father' ? 'Cha' : 'Mẹ';
    list.push({
      id: 'dyn_parent_fake_health_tour',
      title: `${pTitle} (${livingParent.name}) sắp bị lừa mua "Nệm Từ Trường Chữa Bách Bệnh" 40 triệu!`,
      category: 'family',
      contextBadge: '🏡 Tình huống Hiếu Đạo',
      minAge: age,
      maxAge: age,
      prompt: `Về thăm nhà, bạn thấy một nhóm hội thảo "tặng quà tri ân" đang dỗ ngọt ${pTitle.toLowerCase()} ${livingParent.name} rút sổ tiết kiệm mua chiếc nệm điện giá cắt cổ 40 triệu ₫!`,
      choices: [
        {
          id: 'expose_scammers_buy_real_checkup',
          label: 'Vạch mặt đám lừa đảo đuổi thẳng khỏi ngõ, rồi đưa cha mẹ đi khám tổng quát VIP thật sự (Chi 5 tr)',
          costCash: 5_000_000,
          outcomes: [
            {
              text: `Cả tổ dân phố cảm ơn bạn cứu các cụ khỏi bẫy lừa! ${pTitle} ${livingParent.name} vừa giữ được tiền vừa khỏe mạnh vui vẻ!`,
              delta: { karma: 18, happiness: 14, smarts: 3 },
              targetPersonId: livingParent.id,
              relationshipDelta: 18,
            },
          ],
        },
        {
          id: 'report_ward_police',
          label: 'Bí mật báo Công an phường tới kiểm tra giấy phép hội thảo chui',
          outcomes: [
            {
              text: 'Đám bán hàng đa cấp biến tướng bị lập biên bản giải tán ngay trong 15 phút!',
              delta: { karma: 15, happiness: 10 },
            },
          ],
        },
      ],
    });
  }

  // 6. CLASSIC BITLIFE EVERYDAY VIETNAMESE ABSURD & REALISTIC ENCOUNTERS (ALWAYS AVAILABLE FALLBACK POOL!)
  if (age >= 15) {
    list.push(
      {
        id: 'dyn_world_karaoke_2am',
        title: 'Tra tấn Loa Kẹo Kéo "Đắp Mộ Cuộc Tình" lúc 1 giờ sáng!',
        category: 'age',
        contextBadge: '🎲 Đời Thường BitLife',
        minAge: age,
        maxAge: age,
        prompt:
          'Đã 1 giờ 15 phút sáng thứ Hai mà bàn nhậu nhà hàng xóm vẫn kéo loa thùng công suất lớn ra vỉa hè gào rống lạc tông làm rung cả cửa kính phòng ngủ của bạn!',
        choices: [
          {
            id: 'call_ward_patrol',
            label: 'Gọi đường dây nóng Công an phường xử phạt tiếng ồn quá giờ quy định',
            outcomes: [
              {
                text: '10 phút sau xe tuần tra phường tới nhắc nhở tắt loa phẳng lặng như tờ — cả khu phố ngủ ngon tới sáng!',
                delta: { happiness: 12, stress: -10, karma: 6 },
              },
            ],
          },
          {
            id: 'sing_duet_outshine',
            label: 'Sang xin cầm mic hát luôn 1 bài Bolero giọng vàng làm cả bàn nhậu bái phục xin kết nghĩa huynh đệ!',
            outcomes: [
              {
                text: 'Ông hàng xóm mê tít giọng ca của bạn, tắt loa sớm mời bạn đĩa mồi ngon và kết tình láng giềng tối lửa tắt đèn!',
                delta: { happiness: 14, fame: 3, karma: 5 },
                addFriend: { occupation: 'Hàng xóm hào sảng' },
              },
            ],
          },
          {
            id: 'bluetooth_hijack_lullaby',
            label: 'Dò Bluetooth loa kẹo kéo không cài mật khẩu... phát thẳng nhạc Thiền Tịnh Tâm Ngủ Ngon!',
            outcomes: [
              {
                text: 'Cả bàn nhậu tưởng loa ma ám vội vàng thu dọn đi ngủ ngay lập tức! Pha xử lý 200 IQ!',
                delta: { smarts: 5, happiness: 16, stress: -12 },
              },
            ],
          },
        ],
      },
      {
        id: 'dyn_world_ex_wedding_card',
        title: 'Thiệp hồng bất ngờ từ Người yêu cũ',
        category: 'love',
        contextBadge: '🎲 Tình huống Duyên Nợ',
        minAge: age,
        maxAge: age,
        prompt:
          'Một buổi chiều đẹp trời, người cũ từng thề non hẹn biển bất ngờ nhắn tin gửi thiệp mời đám cưới tại trung tâm tiệc cưới sang trọng kèm câu: "Nhớ tới mừng cho mình nhé!"',
        choices: [
          {
            id: 'transfer_500k_stay_home',
            label: 'Chuyển khoản mừng lịch sự 500k kèm lời chúc phúc văn minh rồi ở nhà đi Spa tận hưởng (Chi 500k)',
            costCash: 500_000,
            outcomes: [
              {
                text: 'Ứng xử sang trọng nhẹ tênh, tâm hồn thanh thản chẳng vướng bận drama!',
                delta: { happiness: 10, stress: -8, karma: 8 },
              },
            ],
          },
          {
            id: 'dress_stunning_attend',
            label: 'Lên đồ bảnh bao lộng lẫy nhất đến dự tiệc, ăn hết tôm hùm cua hoàng đế rồi về! (Chi 2 tr)',
            costCash: 2_000_000,
            outcomes: [
              {
                text: 'Thần thái rạng ngời của bạn thu hút mọi ánh nhìn trong sảnh tiệc, còn vô tình làm quen được mấy đối tác xịn cùng bàn!',
                delta: { happiness: 14, looks: 3, fame: 4 },
              },
            ],
          },
          {
            id: 'block_delete_free',
            label: 'Seen không trả lời, tiết kiệm tiền mừng đi ăn lẩu bò cùng hội bạn thân!',
            outcomes: [
              {
                text: 'Bữa lẩu bò ngon tuyệt cú mèo, tiền còn nguyên trong ví!',
                delta: { happiness: 8 },
              },
            ],
          },
        ],
      },
      {
        id: 'dyn_world_tiktok_street_quiz',
        title: 'Bị TikToker chặn hỏi "Trong tài khoản bạn có bao nhiêu tiền?" giữa phố đi bộ',
        category: 'fame',
        contextBadge: '🎲 Phỏng Vấn Đường Phố',
        minAge: age,
        maxAge: age,
        prompt:
          'Đang dạo mát cuối tuần thì một ekip quay Vox-pop dí micro hỏi thử thách kiến thức tài chính & cuộc sống: trả lời hay sẽ lên xu hướng triệu view!',
        choices: [
          {
            id: 'witty_humble_answer',
            label: 'Trả lời dí dỏm, sâu sắc mà khiêm tốn khiến khán giả thả tim rần rần',
            outcomes: [
              {
                text: 'Clip đạt 2,5 triệu lượt xem sau 1 đêm! Ai cũng khen phong thái đĩnh đạc thông minh của bạn!',
                delta: { fame: 12, happiness: 12, smarts: 3 },
              },
            ],
          },
          {
            id: 'decline_privacy',
            label: 'Xua tay từ chối lên hình giữ kín thông tin tài sản cá nhân tránh kẻ gian nhòm ngó',
            outcomes: [
              {
                text: 'Bảo mật an toàn tuyệt đối đúng phong cách đại gia ngầm.',
                delta: { smarts: 3, stress: -4 },
              },
            ],
          },
        ],
      },
      {
        id: 'dyn_world_atm_cash_stack',
        title: 'Xấp tiền kẹt ở khe máy ATM vắng người lúc tối muộn',
        category: 'money',
        contextBadge: '🎲 Phép Thử Nhân Cách',
        minAge: age,
        maxAge: age,
        prompt:
          'Bước vào buồng ATM rút tiền lúc 10 giờ tối, bạn thấy người đi trước vội nghe điện thoại phóng xe đi mất mà quên rút xấp tiền 20 triệu ₫ vẫn đang thò ra ở khe nhả tiền kèm tiếng bíp bíp!',
        choices: [
          {
            id: 'press_wait_or_bank_guard',
            label: 'Gọi bảo vệ chi nhánh / đường dây nóng ngân hàng lập biên bản trả lại chủ thẻ',
            outcomes: [
              {
                text: 'Chủ thẻ là một giám đốc công ty gần đó quay lại mừng rơi nước mắt, biếu bạn 5 triệu ₫ cảm tạ tấm lòng vàng!',
                delta: { cash: 5_000_000, karma: 20, happiness: 14 },
              },
            ],
          },
          {
            id: 'pocket_20m_walk_fast',
            label: 'Kéo sụp mũ bảo hiểm đút nhanh 20 triệu vào túi áo khoác rồi đi thẳng',
            outcomes: [
              {
                weight: 2,
                text: 'Bạn cầm gọn 20 triệu ₫ tiền mặt nhưng mỗi lần đi ngang cây ATM đó lại hơi chột dạ.',
                delta: { cash: 20_000_000, karma: -18 },
              },
              {
                weight: 1,
                text: 'Camera nhận diện ngay buồng ATM chụp rõ biển số xe — bạn phải mang trả lại kèm nộp phạt hành chính 5 triệu!',
                delta: { cash: -5_000_000, happiness: -12, karma: -10 },
              },
            ],
          },
        ],
      },
    );

    // Inject Butterfly-Effect Multi-Year Story Arc Seeds (consequences hit 3-5 years later!)
    for (const seedEv of buildButterflyArcSeedCandidates(state, _rng)) {
      list.push(seedEv);
    }

    // Inject age- & wealth-eligible Megabank World, Senior (55+), Billionaire VIP, and BitLife Legends!
    for (const worldEv of MEGABANK_WORLD_SCENARIOS) {
      if (age < worldEv.minAge || age > worldEv.maxAge) continue;
      if (worldEv.requiresMinCash !== undefined && state.cash < worldEv.requiresMinCash) continue;
      if (worldEv.uniquePerLife && state.seenEventIds.includes(worldEv.id)) continue;
      list.push(worldEv);
    }
  }

  return list;
}

// ======================== 3. MASTER BITLIFE ANNUAL EVENT PLANNER (ZERO PREMATURE REPEATS!) ========================

export function buildAnnualBitLifeEvents(
  state: LifeState,
  staticFallback: LifeEvent | null,
  rng: RNG,
): { primary: LifeEvent | null; queued: LifeEvent[] } {
  const occPool = buildOccupationalOrRoleCandidates(state, rng);
  const rawPersonalPool = buildPersonalAndWorldCandidates(state, rng);
  const personalPool =
    staticFallback && !rawPersonalPool.some((p) => p.id === staticFallback.id)
      ? [...rawPersonalPool, staticFallback]
      : rawPersonalPool;

  const age18Milestone = occPool.find((e) => e.id === 'milestone_age18_crossroads');
  if (age18Milestone && !state.seenEventIds.includes(age18Milestone.id)) {
    return { primary: age18Milestone, queued: [] };
  }

  if (
    staticFallback &&
    staticFallback.uniquePerLife &&
    staticFallback.minAge === state.age &&
    staticFallback.maxAge === state.age
  ) {
    return { primary: staticFallback, queued: [] };
  }

  // STRICT ANTI-REPEAT PRIORITY: Always prefer truly UNSEEN events across BOTH pools before recycling ANY seen event!
  const unseenOcc = occPool.filter((c) => !state.seenEventIds.includes(c.id));
  const unseenPersonal = personalPool.filter((c) => !state.seenEventIds.includes(c.id));

  // Prefer profession-specific dilemmas first before universal office dilemmas so each career feels distinct!
  const pickBestOccupational = (pool: LifeEvent[]): LifeEvent => {
    const specialized = pool.filter((e) => !e.id.startsWith('work_uni_') && e.id !== 'dyn_work_credit_thief');
    const chosenPool = specialized.length > 0 && rng() < 0.72 ? specialized : pool;
    return chosenPool[randInt(0, chosenPool.length - 1, rng)];
  };

  if (state.age >= 19) {
    if (unseenOcc.length > 0 && unseenPersonal.length > 0) {
      const p1 = pickBestOccupational(unseenOcc);
      const p2Pool = unseenPersonal.filter((e) => e.id !== p1.id);
      if (p2Pool.length > 0 && rng() < 0.82) {
        const p2 = p2Pool[randInt(0, p2Pool.length - 1, rng)];
        return {
          primary: { ...p1, queueStepLabel: 'Tình huống 1/2' },
          queued: [{ ...p2, queueStepLabel: 'Tình huống 2/2' }],
        };
      }
      const single =
        rng() < 0.68
          ? p1
          : unseenPersonal[randInt(0, unseenPersonal.length - 1, rng)];
      return { primary: single, queued: [] };
    }

    if (unseenOcc.length > 0) {
      const p1 = pickBestOccupational(unseenOcc);
      const remOcc = unseenOcc.filter((e) => e.id !== p1.id);
      if (remOcc.length > 0 && rng() < 0.55) {
        const p2 = remOcc[randInt(0, remOcc.length - 1, rng)];
        return {
          primary: { ...p1, queueStepLabel: 'Tình huống 1/2' },
          queued: [{ ...p2, queueStepLabel: 'Tình huống 2/2' }],
        };
      }
      return { primary: p1, queued: [] };
    }

    if (unseenPersonal.length > 0) {
      const p1 = unseenPersonal[randInt(0, unseenPersonal.length - 1, rng)];
      const rem = unseenPersonal.filter((e) => e.id !== p1.id);
      if (rem.length > 0 && rng() < 0.5) {
        const p2 = rem[randInt(0, rem.length - 1, rng)];
        return {
          primary: { ...p1, queueStepLabel: 'Tình huống 1/2' },
          queued: [{ ...p2, queueStepLabel: 'Tình huống 2/2' }],
        };
      }
      return { primary: p1, queued: [] };
    }

    // Infinite procedural occupational fallback when a veteran player exhausts 30+ handcrafted events!
    const procBackup = buildProceduralCareerBackup(state, rng);
    if (procBackup) {
      return { primary: procBackup, queued: [] };
    }

    const recent25 = state.seenEventIds.slice(-25);
    const combinedAll = [...occPool, ...personalPool];
    const deepCooled = combinedAll.filter((c) => !recent25.includes(c.id));
    const pool = deepCooled.length > 0 ? deepCooled : combinedAll;
    const picked = pool.length > 0 ? pool[randInt(0, pool.length - 1, rng)] : staticFallback;
    return { primary: picked, queued: [] };
  }

  if (staticFallback && !state.seenEventIds.includes(staticFallback.id)) {
    return { primary: staticFallback, queued: [] };
  }
  const childUnseen = [...unseenOcc, ...unseenPersonal];
  if (childUnseen.length > 0) {
    return { primary: childUnseen[randInt(0, childUnseen.length - 1, rng)], queued: [] };
  }
  return {
    primary:
      pickFreshEvent(occPool, state.seenEventIds, rng) ??
      pickFreshEvent(personalPool, state.seenEventIds, rng) ??
      staticFallback,
    queued: [],
  };
}

// ======================== 3B. INFINITE PROCEDURAL CAREER GENERATOR (NEVER RUNS DRY!) ========================

function buildProceduralCareerBackup(state: LifeState, rng: RNG): LifeEvent | null {
  const age = state.age;
  const peers = state.peers && state.peers.length > 0 ? state.peers : generatePeersIfNeeded(state, rng);
  const bossName = peers.find((p) => p.role === 'boss')?.name ?? generateVietnameseName('male', rng);
  const coworkerName =
    peers.find((p) => p.role === 'coworker')?.name ?? generateVietnameseName('female', rng);
  const clientCities = ['Singapore', 'Tokyo', 'Seoul', 'TP.HCM', 'Hà Nội', 'Đà Nẵng', 'Sydney', 'London'];
  const city = clientCities[randInt(0, clientCities.length - 1, rng)];
  const seq = state.seenEventIds.length + 1;

  if (state.business) {
    const biz = state.business;
    const stake = Math.max(120_000_000, Math.round(biz.valuation * 0.06));
    const themes = [
      {
        title: `Đoàn đối tác từ ${city} đàm phán đơn hàng lớn tại "${biz.companyName}"`,
        prompt: `Phái đoàn doanh nghiệp lớn tại ${city} vừa ghé trụ sở ${biz.companyName} đề xuất hợp đồng phân phối độc quyền trị giá ${formatVND(stake * 2)} nhưng ép chiết khấu sâu 18% ngay trong hôm nay!`,
        aLabel: `Đàm phán cứng giữ giá trị thương hiệu, đổi lại cam kết bảo hành 5 sao VIP`,
        aText: `Đối tác ${city} nể phục bản lĩnh Chủ tịch và ký hợp đồng chính thức (+14% định giá & +${formatVND(Math.round(stake * 0.45))} tiền tươi)!`,
        bLabel: `Chấp nhận chiết khấu 18% đổi lấy thanh toán trước 100% tiền mặt (+${formatVND(Math.round(stake * 0.85))})`,
        bText: `Dòng tiền tươi +${formatVND(Math.round(stake * 0.85))} chảy thẳng vào quỹ ${biz.companyName}!`,
      },
      {
        title: `Cuộc đua công nghệ mới tại chi nhánh ${city} của "${biz.companyName}"`,
        prompt: `Đối thủ vừa tung sản phẩm cạnh tranh trực diện vào phân khúc chủ lực của ${biz.companyName}! Giám đốc R&D xin Chủ tịch duyệt ngân sách ${formatVND(Math.round(stake * 0.25))} để tung phiên bản đột phá phản công!`,
        aLabel: `Duyệt chi đầu tư mạnh vào chất lượng vượt trội đè bẹp đối thủ`,
        aText: `Phiên bản mới của ${biz.companyName} cháy hàng kỷ lục đẩy định giá tăng vọt +18%!`,
        bLabel: `Tối ưu hóa chi phí vận hành & chia cổ tức tiền mặt nóng cho Chủ tịch (+${formatVND(Math.round(stake * 0.5))})`,
        bText: `Giữ vững biên lợi nhuận và rút thêm +${formatVND(Math.round(stake * 0.5))} lợi nhuận ròng!`,
      },
    ];
    const t = themes[randInt(0, themes.length - 1, rng)];
    return {
      id: `proc_ceo_${age}_${seq}`,
      title: t.title,
      category: 'money',
      contextBadge: '🏢 Thương Trường Động (CEO)',
      minAge: age,
      maxAge: age,
      prompt: t.prompt,
      choices: [
        {
          id: 'proc_ceo_a',
          label: t.aLabel,
          outcomes: [
            {
              text: t.aText,
              delta: { cash: Math.round(stake * 0.45), smarts: 4, fame: 8, happiness: 14 },
              businessValuationDeltaPct: 16,
            },
          ],
        },
        {
          id: 'proc_ceo_b',
          label: t.bLabel,
          outcomes: [
            {
              text: t.bText,
              delta: { cash: Math.round(stake * 0.7), happiness: 12 },
              businessValuationDeltaPct: 6,
            },
          ],
        },
      ],
    };
  }

  if (state.job) {
    const bonus = Math.max(25_000_000, Math.round(state.job.salary * 0.18));
    const trackName =
      CAREER_TRACKS.find((t) => t.id === state.job?.trackId)?.name ?? state.job.title;
    const scenarios = [
      {
        title: `Dự án trọng điểm kết nối đối tác ${city} giao cho ${state.job.title}`,
        prompt: `Sếp ${bossName} tin tưởng giao bạn (${state.job.title}) và ${coworkerName} xử lý hồ sơ đối tác lớn từ ${city} trong 72 giờ — làm xuất sắc sẽ được thưởng nóng ${formatVND(bonus)} và cộng mạnh KPI!`,
        aLabel: `Chủ trì lập kế hoạch sắc bén, thức đêm hoàn thiện vượt kỳ vọng 150%!`,
        aText: `Đối tác ${city} khen nức nở! Sếp ${bossName} duyệt thưởng nóng +${formatVND(bonus)} và tăng lương +10%!`,
        bLabel: `Phối hợp nhịp nhàng cùng ${coworkerName} làm đúng tiến độ an toàn, giữ sức khỏe`,
        bText: `Hoàn thành êm đẹp đúng hạn chót, nhận thưởng dự án +${formatVND(Math.round(bonus * 0.5))}!`,
      },
      {
        title: `Tranh luận chuyên môn nảy lửa cùng ${coworkerName} trước mặt Sếp ${bossName}`,
        prompt: `Trong phiên đánh giá quý ngành ${trackName}, ${coworkerName} đề xuất phương án cắt giảm chất lượng để chạy kịp chỉ tiêu, trái ngược hoàn toàn với đề xuất bài bản của bạn!`,
        aLabel: `Trình bày số liệu thực tế thuyết phục Sếp ${bossName} chọn phương án chất lượng bền vững của bạn!`,
        aText: `Sếp ${bossName} duyệt 100% đề án của bạn, doanh thu tăng mạnh kèm thưởng nóng +${formatVND(bonus)}!`,
        bLabel: `Dung hòa ưu điểm của cả hai phương án để cả đội đồng lòng triển khai thần tốc`,
        bText: `Đội nhóm đoàn kết vượt chỉ tiêu quý, bạn được cộng +16% KPI và +${formatVND(Math.round(bonus * 0.55))}!`,
      },
    ];
    const picked = scenarios[randInt(0, scenarios.length - 1, rng)];
    return {
      id: `proc_job_${state.job.trackId}_${age}_${seq}`,
      title: picked.title,
      category: 'career',
      contextBadge: `💼 Tình Huống Nghề (${trackName})`,
      minAge: age,
      maxAge: age,
      prompt: picked.prompt,
      choices: [
        {
          id: 'proc_job_a',
          label: picked.aLabel,
          outcomes: [
            {
              text: picked.aText,
              delta: { cash: bonus, smarts: 4, happiness: 14 },
              salaryRaisePct: 10,
              jobPerformanceDelta: 20,
            },
          ],
        },
        {
          id: 'proc_job_b',
          label: picked.bLabel,
          outcomes: [
            {
              text: picked.bText,
              delta: { cash: Math.round(bonus * 0.55), karma: 8, happiness: 12 },
              jobPerformanceDelta: 16,
            },
          ],
        },
      ],
    };
  }

  return null;
}

// ======================== 4. ON-DEMAND "TÌNH HUỐNG NGHỀ NGHIỆP NÓNG" TRIGGER ========================

export function triggerCareerSituationNow(state: LifeState, rng: RNG = Math.random): LifeState {
  if (!state.alive || state.activeEvent || state.pendingPolice) return state;

  const takenCount = state.actionsTakenThisYear.filter((a) => a.startsWith('career_sit_')).length;
  if (takenCount >= 3) {
    return {
      ...state,
      lastOutcomeToast: {
        title: 'Đã xử lý đủ 3 tình huống nóng năm nay',
        text: 'Hãy bấm + TUỔI sang năm mới để tiếp tục đón thêm hàng trăm tình huống nghề nghiệp & thương trường mới!',
        tone: 'neutral',
      },
    };
  }

  const occPool = buildOccupationalOrRoleCandidates(state, rng);
  const unseenOcc = occPool.filter((c) => !state.seenEventIds.includes(c.id));
  let picked: LifeEvent | null = null;
  if (unseenOcc.length > 0) {
    const specialized = unseenOcc.filter(
      (e) => !e.id.startsWith('work_uni_') && e.id !== 'dyn_work_credit_thief',
    );
    const pool = specialized.length > 0 && rng() < 0.75 ? specialized : unseenOcc;
    picked = pool[randInt(0, pool.length - 1, rng)];
  } else {
    picked = buildProceduralCareerBackup(state, rng) ?? pickFreshEvent(occPool, state.seenEventIds, rng);
  }

  if (!picked) {
    return {
      ...state,
      lastOutcomeToast: {
        title: 'Chưa có tình huống phát sinh',
        text: 'Hãy đi học hoặc nhận một công việc / mở doanh nghiệp trong mục Sự nghiệp!',
        tone: 'neutral',
      },
    };
  }

  return {
    ...state,
    actionsTakenThisYear: [...state.actionsTakenThisYear, `career_sit_${takenCount + 1}`],
    activeEvent: picked,
    seenEventIds: state.seenEventIds.includes(picked.id)
      ? state.seenEventIds
      : [...state.seenEventIds, picked.id],
  };
}
