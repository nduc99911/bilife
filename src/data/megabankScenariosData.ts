import { LifeEvent } from '../types/game';

/**
 * Tailored Occupational Dilemmas for all 14 Newly Added BitLife Career Tracks
 */
export const NEW_TRACK_CAREER_SCENARIOS: Record<string, Omit<LifeEvent, 'minAge' | 'maxAge'>[]> = {
  pilot_commercial: [
    {
      id: 'job_pilot_bird_strike',
      title: 'Đàn chim trời va phải động cơ số 2 ngay khi vừa cất cánh!',
      category: 'career',
      contextBadge: '✈️ Buồng Lái Phi Công',
      prompt:
        'Ở độ cao 1.200m với 210 hành khách phía sau, đèn cảnh báo rung động cơ nhấp nháy đỏ rực sau cú va chạm với đàn chim di cư! Cơ phó {COWORKER} tái mặt nhìn bạn ({JOB_TITLE}) chờ lệnh!',
      choices: [
        {
          id: 'mayday_single_engine_land',
          label: 'Bình tĩnh phát tín hiệu PAN-PAN, tắt động cơ hỏng và điều khiển hạ cánh khẩn cấp 1 động cơ chuẩn sách giáo khoa!',
          outcomes: [
            {
              text: 'Cú tiếp đất êm như nhung cứu an toàn 210 sinh mạng! Cả khoang hành khách vỗ tay rần rần, Hãng thưởng nóng & ĐẶC CÁCH THĂNG CẤP!',
              delta: { cash: 180_000_000, fame: 20, karma: 22, happiness: 18 },
              promoteJob: true,
            },
          ],
        },
        {
          id: 'push_through_schedule',
          label: 'Cố bay tiếp tới sân bay đích vì chỉ số rung mới ở ngưỡng vàng để kịp lịch bay',
          outcomes: [
            {
              weight: 1,
              text: 'Máy bay tới đích an toàn nhưng Cục Hàng không lập biên bản cảnh cáo vì chủ quan an toàn bay!',
              delta: { stress: 18, happiness: -10 },
              jobPerformanceDelta: -22,
            },
            {
              weight: 1,
              text: 'Phải hạ cánh dự bị giữa chừng tốn kém nhiên liệu, bị Sếp đoàn bay {BOSS} đình chỉ bay 1 tháng học lại quy trình!',
              delta: { happiness: -16 },
              jobPerformanceDelta: -28,
            },
          ],
        },
      ],
    },
    {
      id: 'job_pilot_vip_dutyfree',
      title: 'Lời gạ xách hộ đồng hồ Thụy Sĩ qua cửa phi hành đoàn',
      category: 'career',
      contextBadge: '✈️ Buồng Lái Phi Công',
      prompt:
        'Trước chuyến bay từ châu Âu về nước, một tay buôn hàng hiệu ngỏ ý trả 150 triệu ₫ nếu bạn kẹp hộ 3 chiếc đồng hồ xa xỉ vào vali tổ bay miễn kiểm tra thuế quan.',
      choices: [
        {
          id: 'refuse_report_customs',
          label: 'Từ chối thẳng thừng — danh dự đôi cầu vai Cơ trưởng không bán rẻ vì mấy đồng bạc lậu!',
          outcomes: [
            {
              text: 'Đúng hôm đó Hải quan soi chiếu đột xuất tóm gọn 1 tiếp viên nhận lời! Bạn giữ trọn sự nghiệp rực rỡ và tăng lương!',
              delta: { karma: 18, happiness: 12, smarts: 4 },
              salaryRaisePct: 14,
            },
          ],
        },
        {
          id: 'smuggle_watches_greedy',
          label: 'Nhét vào ngăn giày bay cầu may kiếm gọn 150 triệu ₫',
          outcomes: [
            {
              weight: 1,
              text: 'Đi lọt cổng nội bộ êm ru, bạn nhận 150 triệu nhưng tim đập thình thịch.',
              delta: { cash: 150_000_000, karma: -20, stress: 12 },
            },
            {
              weight: 2,
              text: 'Máy soi chiếu phát hiện tại chỗ! Bạn bị tước bằng lái máy bay, sa thải và truy tố buôn lậu!',
              delta: { happiness: -35, fame: -20 },
              fireJob: true,
              prisonYears: 3,
              prisonReason: 'Lợi dụng luồng ưu tiên tổ bay vận chuyển trái phép hàng hóa qua biên giới',
            },
          ],
        },
      ],
    },
  ],

  cyber_sec: [
    {
      id: 'job_cyber_zero_day_bounty',
      title: 'Phát hiện lỗ hổng Zero-Day trị giá nửa triệu đô!',
      category: 'career',
      contextBadge: '🛡️ An Ninh Không Gian Mạng',
      prompt:
        'Trong ca trực đêm, bạn ({JOB_TITLE}) dò ra lỗ hổng Zero-Day cho phép chiếm quyền điều khiển cổng thanh toán quốc tế. Chợ đen Dark Web trả giá 1,5 tỷ ₫, còn chương trình Bug Bounty chính thống thưởng 350 triệu ₫!',
      choices: [
        {
          id: 'whitehat_bug_bounty',
          label: 'Công bố có trách nhiệm qua Bug Bounty, nhận 350 triệu sạch sẽ và vinh danh Bảng Vàng White-Hat thế giới!',
          outcomes: [
            {
              text: 'Tên bạn xuất hiện trên Hall of Fame bảo mật toàn cầu! Nhận 350 triệu ₫ tiền thưởng hợp pháp và ĐẶC CÁCH THĂNG CHỨC!',
              delta: { cash: 350_000_000, fame: 16, karma: 20, smarts: 6, happiness: 16 },
              promoteJob: true,
            },
          ],
        },
        {
          id: 'sell_darkweb_exploit',
          label: 'Bán mã khai thác lên chợ ngầm thu Bitcoin quy đổi 1,5 tỷ ₫',
          outcomes: [
            {
              weight: 1,
              text: 'Ví lạnh ẩn danh nhảy số +1,5 tỷ ₫ không để lại dấu vết truy vết.',
              delta: { cash: 1_500_000_000, karma: -30, stress: 16 },
            },
            {
              weight: 2,
              text: 'Người mua trên chợ ngầm chính là đặc vụ Interpol giăng bẫy! Bạn bị còng tay vì phát tán vũ khí mạng!',
              delta: { happiness: -35 },
              fireJob: true,
              prisonYears: 4,
              prisonReason: 'Mua bán trái phép mã độc khai thác lỗ hổng an ninh mạng nghiêm trọng',
            },
          ],
        },
      ],
    },
  ],

  plastic_surgeon: [
    {
      id: 'job_plast_celebrity_nose',
      title: 'Ngôi sao hạng A đòi phẫu thuật gương mặt giống hệt thần tượng ngoại quốc',
      category: 'career',
      contextBadge: '💉 Thẩm Mỹ Quốc Tế',
      prompt:
        'Một minh tinh nổi tiếng đeo kính đen lẻn vào phòng VIP của bạn ({JOB_TITLE}), đặt cọc 500 triệu ₫ đòi gọt hàm quá đà bất chấp cấu trúc xương mỏng dễ biến chứng!',
      choices: [
        {
          id: 'sculpt_natural_golden_ratio',
          label: 'Thuyết phục bằng mô phỏng 3D tỉ lệ vàng tự nhiên, phẫu thuật an toàn tôn nét đẹp Á Đông độc bản!',
          outcomes: [
            {
              text: 'Ca thẩm mỹ đẹp xuất thần lên Top 1 nhan sắc! Giới thượng lưu xếp hàng kín lịch 6 tháng của bạn (+320 triệu thưởng)!',
              delta: { cash: 320_000_000, fame: 18, karma: 16, happiness: 16 },
              promoteJob: true,
            },
          ],
        },
        {
          id: 'overdo_for_extra_cash',
          label: 'Khách muốn sao gọt vậy để thu trọn gói 500 triệu ₫ tiền mặt',
          outcomes: [
            {
              weight: 1,
              text: 'Ca mổ may mắn lành lặn, bạn bỏ túi 500 triệu ₫.',
              delta: { cash: 500_000_000, karma: -15 },
            },
            {
              weight: 2,
              text: 'Biến chứng lệch cằm khiến cô minh tinh mở họp báo khóc lóc kiện thẩm mỹ viện — bạn bị đình chỉ hành nghề!',
              delta: { cash: -200_000_000, fame: -25, happiness: -25 },
              fireJob: true,
            },
          ],
        },
      ],
    },
  ],

  judge_prosecutor: [
    {
      id: 'job_judge_high_profile_case',
      title: 'Cuộc gọi nặc danh đêm trước ngày tuyên đại án kinh tế',
      category: 'career',
      contextBadge: '🔨 Công Lý Pháp Đình',
      prompt:
        'Đêm trước phiên tuyên án đại án tham nhũng, một kẻ lạ mặt gửi tới nhà bạn ({JOB_TITLE}) hộp trà cổ bên trong kèm chìa khóa căn hộ trị giá 4 tỷ ₫ xin hưởng án treo!',
      choices: [
        {
          id: 'seal_bribe_sentence_strict',
          label: 'Lập tức báo Cơ quan Điều tra niêm phong tang vật đưa hối lộ, sáng hôm sau tuyên bản án nghiêm minh đanh thép!',
          outcomes: [
            {
              text: 'Bản án công tâm làm nức lòng nhân dân cả nước! Bạn được vinh danh Thẩm phán Tiêu biểu và thăng ngạch vượt bậc!',
              delta: { fame: 18, karma: 25, happiness: 16 },
              promoteJob: true,
            },
          ],
        },
        {
          id: 'accept_apartment_key',
          label: 'Im lặng cất chìa khóa căn hộ 4 tỷ rồi lách tình tiết giảm nhẹ cho hưởng án treo',
          outcomes: [
            {
              weight: 1,
              text: 'Bản án bị dư luận xầm xì nhưng trót lọt qua kỳ kiểm sát, bạn sang tên ngầm 4 tỷ ₫.',
              delta: { cash: 4_000_000_000, karma: -38, stress: 22 },
            },
            {
              weight: 2,
              text: 'Viện Kiểm sát Tối cao kháng nghị khẩn cấp phanh phui vụ chạy án — bạn từ ghế chủ tọa bước thẳng xuống vành móng ngựa!',
              delta: { happiness: -40, fame: -30 },
              fireJob: true,
              prisonYears: 7,
              prisonReason: 'Nhận hối lộ ra bản án trái pháp luật',
            },
          ],
        },
      ],
    },
  ],

  architect: [
    {
      id: 'job_arch_steel_cut',
      title: 'Chủ đầu tư ép cắt giảm 25% thép chịu lực để ăn bớt chi phí',
      category: 'career',
      contextBadge: '📐 Kiến Trúc & Xây Dựng',
      prompt:
        'Chủ thầu rỉ tai dúi 200 triệu ₫ nhờ bạn ({JOB_TITLE}) ký nghiệm thu bản vẽ điều chỉnh rút bớt mác bê tông móng khu chung cư.',
      choices: [
        {
          id: 'refuse_redesign_smart',
          label: 'Kiên quyết bác bỏ, tối ưu lại kết cấu dầm dự ứng lực vừa tiết kiệm hợp pháp vừa an toàn 100 năm!',
          outcomes: [
            {
              text: 'Giải pháp kiến trúc thông minh đoạt Giải thưởng Kiến trúc Xanh Quốc gia! Lương & danh tiếng tăng vọt!',
              delta: { cash: 120_000_000, fame: 14, karma: 18, smarts: 5, happiness: 15 },
              promoteJob: true,
            },
          ],
        },
        {
          id: 'sign_substandard_200m',
          label: 'Nhắm mắt ký bừa lấy 200 triệu ₫ đút túi',
          outcomes: [
            {
              text: 'Thanh tra Xây dựng khoan kiểm định mẫu bê tông phát hiện sai phạm — bạn bị thu hồi chứng chỉ hành nghề!',
              delta: { happiness: -25, karma: -22 },
              fireJob: true,
            },
          ],
        },
      ],
    },
  ],

  psychologist: [
    {
      id: 'job_psych_tycoon_breakdown',
      title: 'Tỷ phú trầm cảm ngỏ ý trả 300 triệu xin bác sĩ trực tâm lý riêng 24/7',
      category: 'career',
      contextBadge: '🧠 Tâm Lý Trị Liệu',
      prompt:
        'Một doanh nhân kiệt quệ tinh thần sau thương trường khốc liệt tìm tới phòng tham vấn của bạn ({JOB_TITLE}), xin ký gói trị liệu VIP bảo mật tuyệt đối.',
      choices: [
        {
          id: 'holistic_mindfulness_cure',
          label: 'Thiết kế liệu trình CBT & Thiền chánh niệm khoa học giúp vị tỷ phú tìm lại cân bằng sống',
          outcomes: [
            {
              text: 'Vị doanh nhân hồi phục kỳ diệu, tài trợ 250 triệu ₫ nâng cấp phòng khám và giới thiệu giới tinh hoa tới bạn!',
              delta: { cash: 250_000_000, karma: 18, happiness: 15, smarts: 4 },
              promoteJob: true,
            },
          ],
        },
        {
          id: 'sell_gossip_memoir',
          label: 'Lén viết sách ẩn danh bóng gió đời tư vị tỷ phú để kiếm tiền nhuận bút',
          outcomes: [
            {
              text: 'Thân chủ nhận ra chi tiết riêng tư dọa kiện vi phạm bảo mật y đức làm bạn mất sạch uy tín!',
              delta: { karma: -20, happiness: -16 },
              jobPerformanceDelta: -25,
            },
          ],
        },
      ],
    },
  ],

  journalist: [
    {
      id: 'job_jour_pollution_expose',
      title: 'Phóng sự điều tra nhà máy xả thải trộm ra sông lúc nửa đêm',
      category: 'career',
      contextBadge: '📰 Phóng Viên Điều Tra',
      prompt:
        'Bạn ({JOB_TITLE}) mật phục quay được trọn vẹn đường ống ngầm xả thải đen ngòm ra sông. Giám đốc nhà máy cử người mang 400 triệu ₫ tới xin mua đứt thẻ nhớ máy quay!',
      choices: [
        {
          id: 'publish_front_page',
          label: 'Từ chối tiền bẩn, đăng loạt phóng sự 5 kỳ lên trang Nhất phanh phui ra ánh sáng!',
          outcomes: [
            {
              text: 'Loạt bài gây chấn động dư luận, đoạt Giải Báo chí Quốc gia! Bạn nhận thưởng lớn và ĐẶC CÁCH THĂNG CHỨC!',
              delta: { cash: 100_000_000, fame: 22, karma: 24, happiness: 18 },
              promoteJob: true,
            },
          ],
        },
        {
          id: 'sell_sd_card_400m',
          label: 'Bán thẻ nhớ lấy 400 triệu ₫ xóa sạch bản sao',
          outcomes: [
            {
              weight: 1,
              text: 'Bạn cầm 400 triệu tiền im lặng nhưng ngòi bút từ đó mất hết lửa nghề.',
              delta: { cash: 400_000_000, karma: -25, happiness: -6 },
            },
            {
              weight: 1,
              text: 'Gã giám đốc gài bẫy quay lén cảnh bạn nhận tiền tống tiền doanh nghiệp — bạn bị bắt ngay tại quán nước!',
              delta: { happiness: -32 },
              fireJob: true,
              prisonYears: 3,
              prisonReason: 'Cưỡng đoạt tài sản doanh nghiệp dưới danh nghĩa tác nghiệp báo chí',
            },
          ],
        },
      ],
    },
  ],

  pharmacist: [
    {
      id: 'job_pharm_counterfeit_batch',
      title: 'Lô thuốc đặc trị giá rẻ bất thường chào hàng vào hệ thống',
      category: 'career',
      contextBadge: '💊 Dược Phẩm & Y Tế',
      prompt:
        'Một đầu nậu chào lô thuốc ngoại giá rẻ hơn 45% bình thường không có hóa đơn đỏ. Kiểm tra cảm quan bao bì cực giống hàng thật nhưng tem chống giả hơi nhòe!',
      choices: [
        {
          id: 'lab_test_report_fda',
          label: 'Đem mẫu phân tích sắc ký lỏng tại phòng Lab rồi báo Cục Quản lý Dược triệt phá đường dây thuốc giả!',
          outcomes: [
            {
              text: 'Chặn đứng lô thuốc bột mì giả danh biệt dược cứu hàng ngàn bệnh nhân! Bạn được khen thưởng & thăng chức!',
              delta: { cash: 80_000_000, karma: 24, smarts: 5, happiness: 16 },
              promoteJob: true,
            },
          ],
        },
        {
          id: 'import_cheap_profit',
          label: 'Nhập chui bán lẻ kiếm lời gấp đôi',
          outcomes: [
            {
              text: 'Quản lý Thị trường kiểm tra đột xuất thu giữ toàn bộ lô thuốc không hóa đơn — bạn bị tước chứng chỉ Dược!',
              delta: { happiness: -28, karma: -22 },
              fireJob: true,
            },
          ],
        },
      ],
    },
  ],

  flight_attendant: [
    {
      id: 'job_fa_firstclass_medical',
      title: 'Tỷ phú lên cơn đau tim trên khoang Hạng Nhất ở độ cao 10.000m!',
      category: 'career',
      contextBadge: '🧳 Tiếp Viên Hàng Không',
      prompt:
        'Giữa đại dương đêm khuya, một vị khách VIP khoang Thương gia tím tái ngưng thở! Bạn ({JOB_TITLE}) là người đầu tiên phát hiện cùng máy sốc tim tự động AED trên tay!',
      choices: [
        {
          id: 'cpr_aed_lifesave',
          label: 'Thực hiện ép tim CPR & kích hoạt máy AED chuẩn xác từng giây cho tới khi máy bay hạ cánh khẩn cấp!',
          outcomes: [
            {
              text: 'Vị tỷ phú thoát cửa tử thần kỳ! Ông gửi tặng bạn séc cảm ơn 250 triệu ₫ và Hãng thăng chức bạn lên Tiếp viên Trưởng!',
              delta: { cash: 250_000_000, fame: 15, karma: 24, happiness: 18 },
              promoteJob: true,
            },
          ],
        },
        {
          id: 'panic_call_purser',
          label: 'Luống cuống chạy đi tìm Tiếp viên trưởng {BOSS} khiến chậm mất 2 phút vàng',
          outcomes: [
            {
              text: 'May có bác sĩ trên khoang kịp chạy lên cứu khách, bạn bị nhắc nhở cần rèn bản lĩnh bình tĩnh hơn.',
              delta: { stress: 10, happiness: -4 },
              jobPerformanceDelta: -8,
            },
          ],
        },
      ],
    },
  ],

  fitness_pt: [
    {
      id: 'job_pt_steroid_shortcut',
      title: 'Diễn viên điện ảnh đòi "độ cơ 6 múi trong 3 tuần" bằng thuốc cấm',
      category: 'career',
      contextBadge: '💪 Huấn Luyện Viên PT',
      prompt:
        'Một nam diễn viên sắp bấm máy phim hành động trả thêm 180 triệu ₫ năn nỉ bạn ({JOB_TITLE}) tiêm Steroid tăng cơ cấp tốc bất chấp hại gan thận!',
      choices: [
        {
          id: 'natural_hiit_macro_plan',
          label: 'Từ chối chất cấm, lên phác đồ siết cơ tự nhiên cường độ cao & thực đơn chuẩn Hollywood!',
          outcomes: [
            {
              text: 'Lên phim cơ bắp săn chắc khỏe khoắn! Anh chàng ca ngợi bạn trên mọi mặt báo giúp bạn thành PT săn đón nhất giới Showbiz!',
              delta: { cash: 150_000_000, fame: 16, health: 4, karma: 16, happiness: 15 },
              promoteJob: true,
            },
          ],
        },
        {
          id: 'supply_underground_gear',
          label: 'Chiều ý lén lấy thuốc tăng cơ chợ đen tiêm cho khách ôm 180 triệu',
          outcomes: [
            {
              text: 'Khách bị men gan tăng vọt nhập viện ngay tuần thứ 2 và tố thẳng tên bạn với chuỗi phòng Gym!',
              delta: { happiness: -22, fame: -15, karma: -18 },
              fireJob: true,
            },
          ],
        },
      ],
    },
  ],

  fashion_designer: [
    {
      id: 'job_fash_runway_sabotage',
      title: 'Váy Vedette bị rách toạc khóa kéo 5 phút trước giờ bước ra sàn Catwalk!',
      category: 'fame',
      contextBadge: '👗 Sàn Diễn Thời Trang',
      prompt:
        'Ngay trong hậu trường đêm diễn quyết định, bộ đầm Vedette tâm huyết của bạn ({JOB_TITLE}) bị ai đó cắt đứt đường khóa lưng khi nhạc mở màn đã nổi lên!',
      choices: [
        {
          id: 'drape_pin_live_couture',
          label: 'Rút ghim bạc & dải lụa tơ tằm tạo hình đan lưng bất đối xứng ngay trên người siêu mẫu trong 180 giây!',
          outcomes: [
            {
              text: 'Thiết kế ngẫu hứng tạo cơn địa chấn thời trang được tạp chí Vogue ca tụng là thiên tài! Đơn đặt hàng nổ tới tấp +320 triệu ₫!',
              delta: { cash: 320_000_000, fame: 22, smarts: 6, happiness: 18 },
              promoteJob: true,
            },
          ],
        },
        {
          id: 'swap_backup_dress',
          label: 'Cho siêu mẫu mặc bộ đầm dự phòng an toàn bước ra kết màn',
          outcomes: [
            {
              text: 'Đêm diễn kết thúc tròn vai suôn sẻ không ai phát hiện sự cố hậu trường.',
              delta: { happiness: 6, stress: -4 },
              jobPerformanceDelta: 10,
            },
          ],
        },
      ],
    },
  ],

  vet_doctor: [
    {
      id: 'job_vet_diamond_swallowed',
      title: 'Chú chó Corgi của Phu nhân Chủ tịch nuốt trọn chiếc nhẫn kim cương 2 tỷ!',
      category: 'career',
      contextBadge: '🐾 Bác Sĩ Thú Y',
      prompt:
        'Phu nhân đại gia bế chú Corgi hớt hải lao vào phòng khám của bạn ({JOB_TITLE}): phim X-quang hiện rõ chiếc nhẫn kim cương lấp lánh nằm trong dạ dày cún cưng!',
      choices: [
        {
          id: 'endoscopic_gentle_retrieval',
          label: 'Dùng nội soi mềm không phẫu thuật gắp trọn viên kim cương an toàn tuyệt đối và trao trả tận tay bà chủ!',
          outcomes: [
            {
              text: 'Cún khỏe re vẫy đuôi, nhẫn 2 tỷ nguyên vẹn! Phu nhân thưởng nóng 80 triệu ₫ và đầu tư cho bạn mở rộng bệnh viện thú y!',
              delta: { cash: 80_000_000, karma: 20, fame: 12, happiness: 16 },
              promoteJob: true,
            },
          ],
        },
        {
          id: 'swap_zirconia_steal',
          label: 'Nảy lòng tham tráo viên đá CZ giả rồi báo kim cương đã bị axit dạ dày... ăn mòn!',
          outcomes: [
            {
              text: 'Kiến thức hóa học lớp 8 cũng biết kim cương không tan trong dịch vị! Phu nhân báo Công an còng tay bạn ngay tại bàn khám!',
              delta: { happiness: -32, smarts: -5 },
              fireJob: true,
              prisonYears: 3,
              prisonReason: 'Trộm cắp tài sản đặc biệt giá trị của khách hàng gửi thú cưng',
            },
          ],
        },
      ],
    },
  ],

  firefighter: [
    {
      id: 'job_fire_penthouse_rescue',
      title: 'Tiếng kêu cứu ở ban công tầng 12 giữa biển lửa cuồn cuộn!',
      category: 'career',
      contextBadge: '🚒 Cảnh Sát Cứu Hỏa',
      prompt:
        'Xe thang chỉ vươn tới tầng 10 trong khi một em nhỏ và cụ già đang kẹt ở ban công tầng 12 khói bốc mù mịt! Bạn ({JOB_TITLE}) đang mang bình dưỡng khí đầy trên lưng!',
      choices: [
        {
          id: 'rope_climb_heroic_save',
          label: 'Móc dây đai an toàn leo thang dây từ tầng 10 tiếp cận tầng 12 nhường mặt nạ dưỡng khí cõng nạn nhân xuống!',
          outcomes: [
            {
              text: 'Pha cứu người nghẹt thở khiến hàng ngàn người dân dưới phố vỡ òa cảm phục! Bạn được trao Huân chương Dũng cảm & THĂNG CẤP!',
              delta: { cash: 60_000_000, fame: 24, karma: 28, happiness: 20 },
              promoteJob: true,
            },
          ],
        },
        {
          id: 'breach_stairwell_team',
          label: 'Phối hợp vòi rồng áp lực cao mở đường buồng thang bộ cùng đồng đội {COWORKER} tiếp cận từ bên trong',
          outcomes: [
            {
              text: 'Tác chiến đồng đội chuẩn xác đưa cả hai nạn nhân ra ngoài an toàn!',
              delta: { karma: 20, happiness: 14 },
              jobPerformanceDelta: 22,
            },
          ],
        },
      ],
    },
  ],

  detective_private: [
    {
      id: 'job_det_double_bribe',
      title: 'Đối tượng bị theo dõi ngoại tình phát hiện và trả gấp 3 để xóa ảnh!',
      category: 'career',
      contextBadge: '🕵️ Văn Phòng Thám Tử',
      prompt:
        'Bạn ({JOB_TITLE}) vừa chụp nét căng bộ ảnh vị giám đốc cặp bồ ở resort theo hợp đồng 60 triệu của bà vợ, thì ông chồng phát hiện ra và rút séc 300 triệu ₫ xin bạn báo về là "đi công tác một mình ngoan hiền"!',
      choices: [
        {
          id: 'loyal_to_client_contract',
          label: 'Giữ chữ Tín sắt đá của nghề thám tử: từ chối 300 triệu, bàn giao đầy đủ chứng cứ cho thân chủ hợp pháp!',
          outcomes: [
            {
              text: 'Bà vợ thắng kiện phân chia tài sản nghìn tỷ nên thưởng thêm cho văn phòng bạn +220 triệu ₫ và giới thiệu cả hội phu nhân!',
              delta: { cash: 220_000_000, karma: 16, fame: 10, happiness: 15 },
              promoteJob: true,
            },
          ],
        },
        {
          id: 'double_dip_both_sides',
          label: 'Ăn hai mang: nhận 300 triệu của ông chồng nhưng vẫn lén gửi ảnh nặc danh cho bà vợ!',
          outcomes: [
            {
              weight: 1,
              text: 'Mánh lới cáo già mang về 360 triệu ₫ cả hai đầu không ai dám tố!',
              delta: { cash: 360_000_000, karma: -24, smarts: 4 },
            },
            {
              weight: 1,
              text: 'Hai vợ chồng làm lành quay sang đối chất vạch mặt bạn ăn hai mang — văn phòng bị bóc phốt sập tiệm!',
              delta: { happiness: -22, fame: -16 },
              fireJob: true,
            },
          ],
        },
      ],
    },
  ],
};

/**
 * 14 Additional High-Stakes CEO & Corporate Empire Scenarios ({COMPANY} & {STAKE} hydrated dynamically!)
 */
export interface CeoScenarioBlueprint {
  id: string;
  title: string;
  prompt: string;
  choices: {
    id: string;
    label: string;
    costMult?: number;
    cashMult?: number;
    valPct: number;
    outcomeText: string;
    happiness?: number;
    karma?: number;
    fame?: number;
  }[];
}

export const MEGABANK_CEO_BLUEPRINTS: CeoScenarioBlueprint[] = [
  {
    id: 'ceo_ransomware_attack',
    title: 'Nhóm Hacker quốc tế khóa mã hóa máy chủ "{COMPANY}" đòi tiền chuộc!',
    prompt:
      'Màn hình hệ thống ERP của {COMPANY} đồng loạt hiện đầu lâu đỏ đòi chuyển 500 triệu ₫ tiền mã hóa trong 6 giờ, nếu không chúng sẽ tung dữ liệu khách hàng lên mạng!',
    choices: [
      {
        id: 'whitehat_counter_restore',
        label: 'Không thỏa hiệp với tội phạm! Thuê đội An ninh mạng Mũ Trắng khôi phục từ cụm Backup lạnh (Chi 180 tr)',
        costMult: 0.12,
        valPct: 16,
        outcomeText: 'Khôi phục 100% hệ thống sau 3 giờ và nâng cấp tường lửa chuẩn Quốc tế! Nhà đầu tư khen ngợi bản lĩnh của {COMPANY} (+16% định giá)!',
        happiness: 14,
        karma: 14,
        fame: 8,
      },
      {
        id: 'pay_hacker_quietly',
        label: 'Âm thầm chuyển tiền chuộc để lấy khóa giải mã nhanh gọn tránh ồn ào',
        costMult: 0.25,
        valPct: -8,
        outcomeText: 'Lấy lại được dữ liệu nhưng tin đồn rò rỉ làm giảm -8% niềm tin cổ đông.',
        happiness: -8,
        karma: -6,
      },
    ],
  },
  {
    id: 'ceo_singapore_ipo_roadshow',
    title: 'Lời mời Roadshow tiền IPO cho "{COMPANY}" tại Singapore',
    prompt:
      'Ngân hàng đầu tư Quốc tế mời bạn đưa {COMPANY} sang Singapore thuyết trình gọi vốn vòng Pre-IPO trước 50 định chế tài chính châu Á!',
    choices: [
      {
        id: 'pitch_english_vision',
        label: 'Đích thân bay sang thuyết trình tầm nhìn mở rộng khu vực Đông Nam Á đầy thuyết phục!',
        cashMult: 0.55,
        valPct: 26,
        outcomeText: 'Bài thuyết trình bùng nổ! Các quỹ ngoại rót vốn định giá {COMPANY} tăng vọt +26% kèm khoản thưởng phát hành riêng cho Chủ tịch!',
        happiness: 18,
        fame: 16,
      },
      {
        id: 'stay_domestic_focus',
        label: 'Từ chối lên sàn ngoại lúc này, tập trung củng cố thị phần nội địa vững chắc',
        valPct: 9,
        outcomeText: '{COMPANY} giữ cấu trúc cổ đông cô đặc và tăng trưởng bền vững +9% định giá.',
        happiness: 8,
      },
    ],
  },
  {
    id: 'ceo_ai_automation_wave',
    title: 'Bài toán Tự động hóa AI tại "{COMPANY}": Cắt giảm hay Đào tạo lại nhân sự?',
    prompt:
      'Hệ thống AI mới giúp tăng 40% năng suất vận hành của {COMPANY}, làm dôi dư hàng trăm nhân viên gắn bó lâu năm. Ban Giám đốc trình 2 phương án lên bàn Chủ tịch!',
    choices: [
      {
        id: 'reskill_expand_new_line',
        label: 'Giữ lại 100% nhân viên, mở khóa đào tạo dùng AI và điều chuyển sang dây chuyền mở rộng mới!',
        costMult: 0.15,
        valPct: 21,
        outcomeText: 'Nhân viên cảm kích cống hiến 200% sức lực! Báo chí tôn vinh {COMPANY} là Doanh nghiệp Đáng làm việc nhất năm (+21% định giá)!',
        happiness: 16,
        karma: 22,
        fame: 14,
      },
      {
        id: 'ruthless_layoff_margin',
        label: 'Cắt giảm thẳng tay 30% biên chế để tối đa hóa biên lợi nhuận tiền mặt ngay năm nay!',
        cashMult: 0.65,
        valPct: 8,
        outcomeText: 'Tiết kiệm chi phí đẩy tiền mặt về túi cực đậm, dù mạng xã hội bàn tán về đợt sa thải lạnh lùng.',
        happiness: 4,
        karma: -16,
      },
    ],
  },
  {
    id: 'ceo_ambassador_scandal',
    title: 'Ngôi sao Đại sứ thương hiệu của "{COMPANY}" nổ scandal tình ái đúng ngày ra mắt!',
    prompt:
      'Vừa treo biển quảng cáo khắp thành phố thì ngôi sao đại diện cho {COMPANY} bị khui bê bối đời tư chấn động khiến cư dân mạng đòi tẩy chay lây!',
    choices: [
      {
        id: 'terminate_sue_breach',
        label: 'Chấm dứt hợp đồng trong 2 giờ, kích hoạt điều khoản phạt vi phạm hình ảnh thu bồi thường ngược!',
        cashMult: 0.35,
        valPct: 14,
        outcomeText: 'Pha xử lý khủng hoảng truyền thông thần tốc! {COMPANY} vừa thu tiền bồi thường hợp đồng vừa được khen dứt khoát văn minh!',
        happiness: 14,
        fame: 10,
      },
      {
        id: 'pivot_mascot_meme',
        label: 'Thay toàn bộ hình đại sứ bằng chú Linh vật Mascot hài hước tự giễu trên TikTok!',
        valPct: 19,
        outcomeText: 'Con Mascot của {COMPANY} viral khắp cõi mạng khiến doanh số bán lẻ tăng vọt bất ngờ (+19% định giá)!',
        happiness: 16,
        fame: 14,
      },
    ],
  },
  {
    id: 'ceo_counterfeit_flood',
    title: 'Hàng nhái thương hiệu "{COMPANY}" bán phá giá tràn ngập sàn mạng!',
    prompt:
      'Hàng chục xưởng chui tung hàng giả nhái 95% mẫu mã của {COMPANY} với giá chỉ bằng 1/4 làm khách hàng nhầm lẫn khiếu nại!',
    choices: [
      {
        id: 'qr_blockchain_raid',
        label: 'Gắn chip NFC/QR chống giả từng sản phẩm & phối hợp Quản lý Thị trường truy quét tận ổ!',
        costMult: 0.1,
        valPct: 18,
        outcomeText: 'Triệt phá 6 kho hàng giả lớn! Khách hàng đổ xô mua hàng chính hãng làm định giá {COMPANY} tăng +18%!',
        happiness: 14,
        karma: 16,
      },
      {
        id: 'acquire_cheaper_subbrand',
        label: 'Tung luôn thương hiệu con giá bình dân chất lượng thật đè bẹp đất sống của hàng nhái!',
        cashMult: 0.45,
        valPct: 15,
        outcomeText: 'Nước cờ cao tay thâu tóm trọn cả phân khúc bình dân lẫn cao cấp!',
        happiness: 15,
      },
    ],
  },
  {
    id: 'ceo_viral_kid_review',
    title: 'Clip em bé khen sản phẩm "{COMPANY}" tự nhiên đạt 25 triệu lượt xem!',
    prompt:
      'Không tốn một đồng quảng cáo, một clip đời thường cực dễ thương quay cảnh khách hàng mê mẩn sản phẩm {COMPANY} bất ngờ nổ 25 triệu view làm cháy sạch kho hàng!',
    choices: [
      {
        id: 'gift_scholarship_ramp_prod',
        label: 'Tặng ngay học bổng trọn đời cho em bé trong clip và tăng ca nhà máy 3 kíp đón sóng đơn hàng!',
        cashMult: 0.7,
        valPct: 24,
        outcomeText: 'Cơn sốt mua sắm bùng nổ toàn quốc! {COMPANY} thu lãi đột biến và tăng +24% giá trị vốn hóa!',
        happiness: 20,
        karma: 18,
        fame: 15,
      },
      {
        id: 'hike_price_limited_edition',
        label: 'Ra mắt phiên bản Giới hạn (Limited Edition) tăng giá gấp đôi tranh thủ cơn khát hàng!',
        cashMult: 0.85,
        valPct: 12,
        outcomeText: 'Dân săn hàng xếp hàng từ 4h sáng giúp bạn hốt trọn dòng tiền mặt khổng lồ!',
        happiness: 14,
        karma: -4,
      },
    ],
  },
  {
    id: 'ceo_rival_poach_sales',
    title: 'Tập đoàn đối thủ rải thảm đỏ chèo kéo nguyên dàn Giám đốc Vùng của "{COMPANY}"',
    prompt:
      'Đối thủ trực tiếp gửi thư mời lương x2 cho 5 trụ cột kinh doanh nắm giữ tệp khách hàng lớn nhất của {COMPANY}!',
    choices: [
      {
        id: 'esop_golden_handcuffs',
        label: 'Ban hành gói thưởng Cổ phiếu ESOP gắn kết 5 năm biến nhân tài thành cổ đông giàu có cùng Tập đoàn!',
        valPct: 20,
        outcomeText: ' cả 5 trụ cột xé thư mời của đối thủ ở lại chiến đấu hết mình đưa {COMPANY} bứt tốc +20%!',
        happiness: 15,
        karma: 12,
      },
      {
        id: 'enforce_nda_promote_young',
        label: 'Kích hoạt điều khoản bảo mật khách hàng (NDA) và đôn dàn nhân sự trẻ Gen Z máu lửa lên thay thế!',
        cashMult: 0.25,
        valPct: 14,
        outcomeText: 'Luồng gió trẻ hóa mang lại ý tưởng đột phá tiết kiệm quỹ lương mà doanh số vẫn tăng vọt!',
        happiness: 12,
      },
    ],
  },
  {
    id: 'ceo_green_esg_fund',
    title: 'Quỹ Năng lượng Xanh Quốc tế tài trợ chuyển đổi sinh thái cho "{COMPANY}"',
    prompt:
      'Tổ chức Tài chính Xanh đề nghị đồng tài trợ nếu {COMPANY} lắp hệ thống điện mặt trời áp mái & bao bì sinh học cho toàn chuỗi!',
    choices: [
      {
        id: 'go_100_green_export',
        label: 'Chuyển đổi Xanh toàn diện để lấy Chứng chỉ Xuất khẩu sang thị trường Châu Âu & Bắc Mỹ!',
        costMult: 0.14,
        valPct: 25,
        outcomeText: 'Đạt chuẩn ESG Quốc tế! Cánh cửa xuất khẩu mở toang đẩy định giá {COMPANY} tăng +25%!',
        happiness: 16,
        karma: 20,
        fame: 12,
      },
      {
        id: 'take_grant_partial',
        label: 'Thử nghiệm trước ở 1 cơ sở trọng điểm để nhận gói hỗ trợ không hoàn lại',
        cashMult: 0.2,
        valPct: 8,
        outcomeText: 'Nhận nguồn vốn ưu đãi xanh gọn nhẹ và cải thiện hình ảnh thương hiệu.',
        happiness: 10,
        karma: 8,
      },
    ],
  },
  {
    id: 'ceo_cofounder_lawsuit',
    title: 'Người quen cũ thời khởi nghiệp bất ngờ đâm đơn đòi chia 15% cổ phần "{COMPANY}"!',
    prompt:
      'Một người bạn từng ngồi uống bia bàn ý tưởng 10 năm trước (nhưng không góp đồng vốn nào) nay thấy {COMPANY} lớn mạnh bèn thuê luật sư đòi chia phần dựa trên một tin nhắn cũ!',
    choices: [
      {
        id: 'crush_in_court_evidence',
        label: 'Tung toàn bộ sổ đăng ký cổ đông sáng lập & sao kê góp vốn 100% hợp pháp thắng trắng tại Tòa Kinh tế!',
        valPct: 12,
        outcomeText: 'Tòa bác đơn hoàn toàn và buộc nguyên đơn chịu mọi án phí! Pháp lý sở hữu {COMPANY} vững như bàn thạch!',
        happiness: 14,
        karma: 8,
      },
      {
        id: 'settle_small_nda',
        label: 'Hỗ trợ 50 triệu tình nghĩa cũ kèm biên bản cam kết chấm dứt mọi khiếu nại vĩnh viễn cho đỡ tốn thời gian',
        costMult: 0.03,
        valPct: 6,
        outcomeText: 'Giải quyết dứt điểm trong 1 buổi sáng để toàn tâm toàn ý cho đại cục nghìn tỷ.',
        happiness: 8,
        karma: 10,
      },
    ],
  },
  {
    id: 'ceo_supply_chain_crisis',
    title: 'Cước tàu biển tăng gấp 3 làm đứt gãy nguồn nguyên liệu của "{COMPANY}"',
    prompt:
      'Biến động hàng hải quốc tế khiến lô nguyên liệu nhập khẩu của {COMPANY} bị kẹt ngoài cảng 6 tuần lễ!',
    choices: [
      {
        id: 'localize_vn_suppliers',
        label: 'Hợp tác khẩn với các viện nghiên cứu & nhà cung ứng nội địa Việt Nam tự chủ 80% nguồn nguyên liệu!',
        valPct: 23,
        outcomeText: 'Trong nguy có cơ! Nội địa hóa thành công giúp biên lợi nhuận {COMPANY} tăng vĩnh viễn (+23% định giá)!',
        happiness: 16,
        karma: 16,
      },
      {
        id: 'charter_air_cargo',
        label: 'Thuê nguyên chuyến chuyên cơ vận tải hàng không đưa hàng về giữ đúng cam kết tiến độ với khách VIP!',
        costMult: 0.18,
        valPct: 15,
        outcomeText: 'Trong khi đối thủ đứt hàng sạch, riêng {COMPANY} giao đủ 100% đơn và thâu tóm toàn bộ thị phần!',
        happiness: 14,
        fame: 10,
      },
    ],
  },
  {
    id: 'ceo_charity_bridge_gala',
    title: 'Đêm Gala Doanh Nhân Dân Tộc: Lời kêu gọi xây 10 cây cầu bê tông vùng lũ',
    prompt:
      'Tại đêm hội quy tụ giới tinh hoa thương trường, MC xướng tên Chủ tịch "{COMPANY}" trên hàng ghế danh dự đầu tiên!',
    choices: [
      {
        id: 'donate_10_bridges',
        label: 'Đứng dậy cam kết tài trợ xây trọn 10 cây cầu dân sinh mang tên Tập đoàn giúp trẻ em vùng cao tới trường!',
        costMult: 0.16,
        valPct: 19,
        outcomeText: 'Cả khán phòng đứng dậy vỗ tay vang dội! Hình ảnh nhân văn giúp thương hiệu {COMPANY} đi sâu vào trái tim hàng triệu gia đình!',
        happiness: 22,
        karma: 28,
        fame: 20,
      },
      {
        id: 'network_billionaire_deals',
        label: 'Quyên góp vừa phải và tận dụng tiệc rượu chốt 2 hợp đồng cung ứng chéo với các tập đoàn bạn!',
        cashMult: 0.5,
        valPct: 14,
        outcomeText: 'Một buổi tối ngoại giao đắt giá mang về hợp đồng béo bở ngay trên bàn tiệc!',
        happiness: 14,
      },
    ],
  },
  {
    id: 'ceo_offshore_tax_scheme',
    title: 'Công ty luật quốc tế gạ lập cấu trúc "Thiên đường thuế" chuyển giá cho "{COMPANY}"',
    prompt:
      'Một cố vấn tài chính nước ngoài trình sơ đồ chuyển lợi nhuận qua quần đảo Virgin giúp lách hàng tỷ đồng tiền thuế mỗi năm nhưng nằm sát ranh giới đỏ thanh tra thuế!',
    choices: [
      {
        id: 'pay_full_tax_honor',
        label: 'Bác bỏ! Nộp thuế đầy đủ minh bạch tại quê hương để nhận Bằng khen Doanh nghiệp Nộp thuế Tiêu biểu!',
        valPct: 16,
        outcomeText: '{COMPANY} được ưu tiên thủ tục hải quan luồng xanh và vay vốn lãi suất ưu đãi! Định giá tăng bền vững +16%!',
        happiness: 12,
        karma: 20,
        fame: 12,
      },
      {
        id: 'setup_offshore_shell',
        label: 'Lập quỹ ủy thác hải ngoại rút tiền chênh lệch lách thuế về két riêng',
        cashMult: 0.6,
        valPct: -5,
        outcomeText: 'Rút được khoản tiền mặt lớn về ví cá nhân nhưng hồ sơ kiểm toán bị gắn cờ theo dõi rủi ro.',
        happiness: 6,
        karma: -22,
      },
    ],
  },
];

/**
 * 32+ Brand-New Diverse World, Senior (55+), Billionaire VIP, Absurd BitLife & Family/Street Scenarios!
 */
export const MEGABANK_WORLD_SCENARIOS: LifeEvent[] = [
  // 1. ICONIC BITLIFE LEGEND: LIGHTNING STRIKE!
  {
    id: 'world_lightning_strike_legend',
    title: '⚡ SÉT ĐÁNH TRÚNG NGƯỜI GIỮA TRỜI QUANG MÂY TẠNH!',
    category: 'health',
    contextBadge: '⚡ Thiên Lôi Giáng Thế (BitLife Classic)',
    minAge: 14,
    maxAge: 98,
    uniquePerLife: true,
    prompt:
      'Đang đi bộ qua quảng trường thì một tia sét cầu chói lòa bất ngờ giáng thẳng xuống đỉnh đầu bạn kèm tiếng nổ long trời lở đất! Trong tích tắc sinh tử, dòng điện hàng triệu Vôn chạy dọc cơ thể!',
    choices: [
      {
        id: 'absorb_cosmic_lightning',
        label: 'Dang hai tay đón nhận luồng chân khí thiên địa!',
        outcomes: [
          {
            weight: 3,
            text: 'KỲ TÍCH BITLIFE! Luồng điện đánh thông kỳ kinh bát mạch khiến Hạnh phúc, Sức khỏe, Trí tuệ & Nhan sắc của bạn TĂNG VỌT KỊCH TRẦN!',
            delta: { happiness: 100, health: 100, smarts: 100, looks: 100, fame: 15 },
          },
          {
            weight: 1,
            text: 'Tóc bạn dựng đứng đen nhẻm như tổ quạ cháy khét lẹt, may mắn thoát chết trong gang tấc ở phòng cấp cứu!',
            delta: { health: -32, looks: -12, happiness: -10 },
          },
        ],
      },
      {
        id: 'buy_lottery_right_after',
        label: 'Lồm cồm bò dậy chạy thẳng vào đại lý vé số mua tờ Vietlott lấy vía sống sót sau sét đánh! (Chi 50k)',
        costCash: 50_000,
        outcomes: [
          {
            text: 'Đúng là người trời độ! Tờ vé số mua lúc tóc còn bốc khói trúng ngay giải Nhất +250 triệu ₫!',
            delta: { cash: 250_000_000, happiness: 28, health: 10 },
          },
        ],
      },
    ],
  },

  // 2. STRANGE METEORITE / UFO ARTIFACT
  {
    id: 'world_meteorite_backyard',
    title: '☄️ Viên thiên thạch phát ánh sáng xanh lục rơi thủng mái hiên!',
    category: 'money',
    contextBadge: '🛸 Kỳ Ngộ Vũ Trụ',
    minAge: 16,
    maxAge: 95,
    uniquePerLife: true,
    prompt:
      'Đêm trăng thanh, một khối đá kim loại nặng 4kg nóng rực rơi xuống sân nhà bạn phát ra ánh huỳnh quang kỳ ảo chưa từng thấy trên Trái Đất!',
    choices: [
      {
        id: 'auction_collectors',
        label: 'Đem đấu giá cho giới tỷ phú sưu tầm thiên thạch quốc tế',
        outcomes: [
          {
            text: 'Đó là mảnh thiên thạch Pallasite cực hiếm! Nhà sưu tầm Thụy Sĩ trả ngay +480 triệu ₫!',
            delta: { cash: 480_000_000, happiness: 18, fame: 8 },
          },
        ],
      },
      {
        id: 'donate_space_institute',
        label: 'Hiến tặng Viện Hàn lâm Khoa học Vũ trụ nghiên cứu',
        outcomes: [
          {
            text: 'Các nhà khoa học đặt tên bạn cho mẫu khoáng vật mới phát hiện và trao thưởng vinh danh +80 triệu ₫!',
            delta: { cash: 80_000_000, fame: 18, karma: 22, smarts: 6, happiness: 16 },
          },
        ],
      },
    ],
  },

  // 3. AIRPORT DOPPELGÄNGER
  {
    id: 'world_airport_doppelganger',
    title: '👯 Đụng mặt người lạ giống hệt khuôn mặt bạn tới 99,9%!',
    category: 'age',
    contextBadge: '🎲 Chuyện Lạ BitLife',
    minAge: 20,
    maxAge: 85,
    uniquePerLife: true,
    prompt:
      'Đang xếp hàng ở quán cà phê sân bay, bạn sững người nhìn thấy một người có khuôn mặt, nốt ruồi và giọng nói giống bạn như đúc bước từ trong gương ra!',
    choices: [
      {
        id: 'selfie_viral_befriend',
        label: 'Rủ chụp bức ảnh "Song sinh khác cha khác mẹ" đăng mạng và kết giao tri kỷ!',
        outcomes: [
          {
            text: 'Bức ảnh gây bão mạng xã hội 1 triệu tim, hai người hợp cạ đến mức thành bạn thân chí cốt!',
            delta: { fame: 12, happiness: 16 },
            addFriend: { occupation: 'Bản sao song trùng kỳ diệu' },
          },
        ],
      },
      {
        id: 'hire_body_double',
        label: 'Thuê luôn người đó thỉnh thoảng đi dự mấy buổi họp xã giao nhàm chán thay mình (Chi 10 tr)',
        costCash: 10_000_000,
        outcomes: [
          {
            text: 'Không một ai nhận ra! Bạn có thêm cả đống thời gian rảnh ngủ nướng xả sạch Stress!',
            delta: { stress: -22, happiness: 15, smarts: 4 },
          },
        ],
      },
    ],
  },

  // 4. VIETNAMESE ANCESTRAL FEAST DRAMA (ĐÁM GIỖ HỌ)
  {
    id: 'world_ancestral_feast_uncle',
    title: '🍲 Đại chiến mâm cỗ Đám giỗ họ: Ông chú hỏi xoáy lương thưởng & đất cát!',
    category: 'family',
    contextBadge: '🏡 Chuyện Họ Hàng Việt Nam',
    minAge: 22,
    maxAge: 75,
    prompt:
      'Ngồi giữa mâm cỗ giỗ họ đông nghịt 12 bàn, ông chú họ xa ngà ngà hơi men vỗ vai bạn oang oang: "Trên phố nghe bảo oách lắm, năm nay kiếm mấy chục tỷ rồi, có góp tiền xây lại cổng từ đường họ không cháu?"',
    choices: [
      {
        id: 'sponsor_ancestral_gate',
        label: 'Cười tươi rút ví công đức nóng 50 triệu xây cổng nhà thờ họ khang trang cho cả họ nể phục! (Chi 50 tr)',
        costCash: 50_000_000,
        outcomes: [
          {
            text: 'Tên bạn được khắc chữ vàng đầu bảng Công đức dòng tộc! Ông chú rót rượu kính bạn hai tay răm rắp!',
            delta: { fame: 8, karma: 18, happiness: 16 },
            relationshipTarget: 'parents',
            relationshipDelta: 15,
          },
        ],
      },
      {
        id: 'humble_taichi_deflect',
        label: 'Dùng tuyệt kỹ Thái Cực Quyền khiêm tốn: "Cháu đủ ăn ngày ba bữa thôi chú ạ" rồi gắp miếng gà luộc mời chú khóa miệng!',
        outcomes: [
          {
            text: 'Pha đỡ đòn tinh tế vừa không lộ tài sản vừa giữ không khí bữa cỗ vui vẻ êm đềm!',
            delta: { smarts: 4, happiness: 8, stress: -5 },
          },
        ],
      },
      {
        id: 'roast_uncle_son_back',
        label: 'Hỏi ngược lại: "Thế cu Tý con chú thi lại 3 môn Đại học năm nay đã qua chưa ạ?"',
        outcomes: [
          {
            text: 'Ông chú nín bặt chuyển sang húp canh măng, cả mâm trẻ tuổi nén cười rung cả bàn!',
            delta: { happiness: 12, karma: -6 },
          },
        ],
      },
    ],
  },

  // 5. AI DEEPFAKE VIDEO CALL SCAM
  {
    id: 'world_ai_deepfake_scam',
    title: '📱 Cuộc gọi Video Deepfake AI giả mặt người thân vay nóng 150 triệu!',
    category: 'money',
    contextBadge: '🚨 Bẫy Lừa Công Nghệ Cao',
    minAge: 18,
    maxAge: 95,
    prompt:
      'Điện thoại đổ chuông video call hiện đúng mặt và giọng một người quen báo tin đang cấp cứu ở nước ngoài, gửi số tài khoản lạ giục chuyển gấp 150 triệu ₫ trong 5 phút rồi tắt máy vì "sóng yếu"!',
    choices: [
      {
        id: 'verify_secret_question',
        label: 'Tỉnh táo gọi lại bằng số SIM di động trực tiếp & hỏi câu hỏi mật chỉ người nhà mới biết!',
        outcomes: [
          {
            text: 'Lật tẩy ổ lừa đảo Deepfake xuyên biên giới! Bạn gửi dữ liệu tài khoản ma cho Cục An ninh mạng khóa kịp thời!',
            delta: { smarts: 6, karma: 14, happiness: 12 },
          },
        ],
      },
      {
        id: 'troll_send_1_dong',
        label: 'Chuyển khoản... 2.000 đồng kèm nội dung "Công an Hình sự đang định vị IP của mày đấy!"',
        outcomes: [
          {
            text: 'Tên lừa đảo hoảng hồn chặn nick xóa tài khoản trong 3 giây! Bạn cười sảng khoái cả buổi chiều!',
            delta: { happiness: 14, smarts: 4 },
          },
        ],
      },
    ],
  },

  // 6. SENIOR / GOLDEN AGE DILEMMAS (AGES 55 - 105 — PERFECT FOR ĐẠI CA TÚ'S AGE 68 CHARACTER!)
  {
    id: 'senior_memoir_bestseller',
    title: '📖 Nhà xuất bản lớn mời bạn viết Hồi ký "Bí Mật Một Đời Phong Ba"',
    category: 'fame',
    contextBadge: '👑 Tinh Hoa Tuổi Vàng',
    minAge: 52,
    maxAge: 105,
    uniquePerLife: true,
    prompt:
      'Nhìn lại chặng đường thăng trầm đáng nể của bạn, một nhà xuất bản danh tiếng đề nghị ký hợp đồng xuất bản cuốn tự truyện truyền cảm hứng cho thế hệ trẻ!',
    choices: [
      {
        id: 'write_raw_truth_memoir',
        label: 'Dốc hết tâm huyết kể trọn những bài học xương máu thương trường & cuộc đời không giấu giếm!',
        outcomes: [
          {
            text: 'Cuốn hồi ký cháy sạch 50.000 bản ngay tuần đầu ra mắt! Bạn thu +280 triệu ₫ nhuận bút và lưu danh hậu thế!',
            delta: { cash: 280_000_000, fame: 18, happiness: 18, smarts: 4 },
          },
        ],
      },
      {
        id: 'private_family_chronicle',
        label: 'Chỉ in ấn bản bìa da mạ vàng lưu hành nội bộ làm Gia huấn truyền đời cho con cháu',
        outcomes: [
          {
            text: 'Con cháu cả gia tộc trân quý cất giữ cuốn Gia huấn trên bàn thờ tổ tiên, tình cảm đại gia đình gắn kết bền chặt!',
            delta: { happiness: 16, karma: 14 },
            relationshipTarget: 'all',
            relationshipDelta: 12,
          },
        ],
      },
    ],
  },
  {
    id: 'senior_wellness_checkup_warning',
    title: '🩺 Bác sĩ chuyên khoa khuyên điều chỉnh nhịp độ làm việc tuổi xế chiều',
    category: 'health',
    contextBadge: '🌿 Sức Khỏe Tuổi Vàng',
    minAge: 55,
    maxAge: 105,
    prompt:
      'Sau buổi tầm soát tổng quát chuyên sâu, giáo sư đầu ngành nhắc nhở: ở độ tuổi này nếu tiếp tục ôm việc căng thẳng không nghỉ ngơi dưỡng sinh thì tim mạch sẽ quá tải, nhưng nghỉ ngơi khoa học sẽ kéo dài tuổi thọ thêm hàng chục năm!',
    choices: [
      {
        id: 'vip_alpine_retreat_cure',
        label: 'Đăng ký khóa nghỉ dưỡng Suối khoáng nóng & Thái cực quyền dưỡng sinh cao cấp (Chi 25 tr)',
        costCash: 25_000_000,
        outcomes: [
          {
            text: 'Khí huyết lưu thông hồng hào, giấc ngủ sâu sảng khoái giúp cơ thể trẻ khỏe ra cả chục tuổi!',
            delta: { health: 18, happiness: 15, stress: -25 },
          },
        ],
      },
      {
        id: 'morning_park_taichi',
        label: 'Dậy 5h30 sáng ra công viên tập dưỡng sinh, đánh cờ tướng và uống trà thảo mộc đều đặn mỗi ngày',
        outcomes: [
          {
            text: 'Lối sống điều độ giúp chỉ số huyết áp đẹp như thanh niên và kết thêm hội bạn cờ tri kỷ!',
            delta: { health: 12, happiness: 12, stress: -15 },
            addFriend: { occupation: 'Kỳ thủ Cờ tướng công viên' },
          },
        ],
      },
    ],
  },
  {
    id: 'senior_young_protege_mentor',
    title: '🌱 Chàng sinh viên nghèo xuất sắc viết thư tay xin làm Đệ tử truyền nghề',
    category: 'career',
    contextBadge: '👑 Truyền Lửa Thế Hệ Sau',
    minAge: 48,
    maxAge: 100,
    prompt:
      'Một thủ khoa đại học xuất thân nghèo khó đứng chờ trước cổng xin bạn nhận làm người dẫn dắt (Mentor) khởi nghiệp và hứa chia 15% cổ phần dự án đầu tay!',
    choices: [
      {
        id: 'mentor_seed_angel',
        label: 'Truyền dạy kinh nghiệm thực chiến & rót 100 triệu vốn thiên thần nâng đỡ nhân tài trẻ! (Chi 100 tr)',
        costCash: 100_000_000,
        outcomes: [
          {
            text: 'Mắt nhìn người chuẩn xác! Startup của học trò thành công vang dội, mang lễ vật tri ân và cổ tức +420 triệu ₫ biếu sư phụ!',
            delta: { cash: 420_000_000, karma: 22, happiness: 18, fame: 8 },
          },
        ],
      },
      {
        id: 'give_free_advice_only',
        label: 'Dành buổi chiều cà phê chỉ điểm chiến lược miễn phí mà không nhận cổ phần của người trẻ',
        outcomes: [
          {
            text: 'Lời khuyên vàng ngọc của bậc tiền bối giúp cậu trẻ tránh được bẫy phá sản, cả đời mang ơn bạn!',
            delta: { karma: 18, happiness: 12 },
          },
        ],
      },
    ],
  },
  {
    id: 'senior_class_reunion_decades',
    title: '🥂 Hội ngộ Họp lớp Kỷ niệm 30 năm ra trường đầy cảm xúc',
    category: 'age',
    contextBadge: '🎗️ Hoài Niệm Thanh Xuân',
    minAge: 46,
    maxAge: 95,
    prompt:
      'Ban liên lạc lớp cũ mời bạn về trường xưa dự lễ hội ngộ sau hàng chục năm xa cách — có cả mối tình đầu thuở học trò nay tóc đã điểm sương!',
    choices: [
      {
        id: 'sponsor_scholarship_reunion',
        label: 'Tài trợ toàn bộ tiệc hội ngộ & tặng Quỹ Khuyến học cho trường cũ (Chi 30 tr)',
        costCash: 30_000_000,
        outcomes: [
          {
            text: 'Thầy cô cũ rưng rưng tự hào, bạn bè vây quanh ôn chuyện thời áo trắng ấm áp suốt cả ngày!',
            delta: { happiness: 20, karma: 18, fame: 10, stress: -12 },
          },
        ],
      },
      {
        id: 'attend_simple_nostalgia',
        label: 'Ăn mặc giản dị về ngồi hàn huyên bình đẳng như thuở 17 cùng đám bạn nối khố',
        outcomes: [
          {
            text: 'Không khoảng cách giàu nghèo, những tiếng cười giòn tan làm tâm hồn bạn phơi phới trẻ lại!',
            delta: { happiness: 15, stress: -10 },
          },
        ],
      },
    ],
  },

  // 7. BILLIONAIRE / HIGH-NET-WORTH VIP LIFESTYLE DILEMMAS (CASH >= 5B VND!)
  {
    id: 'vip_forbes_cover_feature',
    title: '📸 Tạp chí Kinh doanh hàng đầu mời bạn lên Trang bìa "Chân Dung Quyền Lực"',
    category: 'fame',
    contextBadge: '💎 Đẳng Cấp Tỷ Phú',
    minAge: 25,
    maxAge: 100,
    requiresMinCash: 5_000_000_000,
    prompt:
      'Ban biên tập ấn phẩm Tài chính uy tín muốn chụp ảnh chân dung và đăng bài vinh danh khối tài sản đáng ngưỡng mộ của bạn — lên báo sẽ cực kỳ nổi tiếng nhưng cũng thu hút kẻ nhòm ngó!',
    choices: [
      {
        id: 'accept_cover_inspire',
        label: 'Nhận lời lên trang bìa với bộ suit may đo lịch lãm truyền cảm hứng làm giàu chân chính!',
        outcomes: [
          {
            text: 'Ấn phẩm bán chạy kỷ lục! Danh tiếng cá nhân và uy tín đối tác của bạn lên tầm cao mới!',
            delta: { fame: 22, happiness: 16, looks: 3 },
          },
        ],
      },
      {
        id: 'stay_lowkey_stealth_wealth',
        label: 'Từ chối khiêm nhường theo triết lý "Đại gia ngầm ẩn mình" (Stealth Wealth) an toàn tuyệt đối',
        outcomes: [
          {
            text: 'Giữ cuộc sống bình yên thư thái đi ăn phở vỉa hè không bị paparazzi bám đuôi!',
            delta: { smarts: 4, stress: -12, happiness: 10 },
          },
        ],
      },
    ],
  },
  {
    id: 'vip_distant_cousin_loan',
    title: '💸 Người họ hàng 12 năm không hỏi thăm bỗng kéo tới biệt thự xin vay 300 triệu!',
    category: 'money',
    contextBadge: '💎 Nỗi Khổ Nhà Giàu',
    minAge: 24,
    maxAge: 98,
    requiresMinCash: 2_000_000_000,
    prompt:
      'Nghe đồn bạn phát đạt, một người anh họ xa tít tắp mang theo túi cam sành ghé chơi rồi thở dài: "Chú giàu nứt đố đổ vách, cho anh mượn tạm 300 triệu đổi con ô tô chạy dịch vụ, khi nào trúng mánh anh trả!"',
    choices: [
      {
        id: 'gift_20m_no_loan',
        label: 'Tặng đứt 15 triệu tiền quà tình nghĩa họ hàng và nói rõ nguyên tắc tiền đang nằm hết trong dự án không cho vay! (Chi 15 tr)',
        costCash: 15_000_000,
        outcomes: [
          {
            text: 'Cách xử lý cao tay: vừa không mất trắng 300 triệu vừa không mang tiếng keo kiệt với họ hàng!',
            delta: { smarts: 5, karma: 10, happiness: 10 },
          },
        ],
      },
      {
        id: 'lend_300m_contract',
        label: 'Cho mượn đủ 300 triệu có giấy biên nhận đàng hoàng thử lòng người thân (Chi 300 tr)',
        costCash: 300_000_000,
        outcomes: [
          {
            weight: 1,
            text: 'Bất ngờ thay ông anh chí thú cày cuốc thật, cuối năm mang trả đủ gốc kèm biếu thêm đặc sản quê!',
            delta: { cash: 310_000_000, karma: 15, happiness: 14 },
          },
          {
            weight: 2,
            text: 'Đúng như dự đoán: nhận tiền xong ông anh đổi luôn số Zalo lặn không sủi tăm!',
            delta: { happiness: -12, karma: 6 },
          },
        ],
      },
    ],
  },
  {
    id: 'vip_sothebys_secret_auction',
    title: '🏺 Thư mời mật Đấu giá Cổ vật Hoàng cung lưu lạc ở nước ngoài',
    category: 'money',
    contextBadge: '💎 Sưu Tầm Thượng Lưu',
    minAge: 25,
    maxAge: 100,
    requiresMinCash: 3_000_000_000,
    prompt:
      'Một nhà môi giới nghệ thuật quốc tế báo tin có chiếc bình sứ men lam cổ triều Nguyễn sắp lên sàn đấu giá kín với mức khởi điểm 600 triệu ₫!',
    choices: [
      {
        id: 'bid_repatriate_artifact',
        label: 'Đấu giá mua đứt hồi hương cổ vật dân tộc rồi cho Bảo tàng mượn trưng bày vinh danh! (Chi 600 tr)',
        costCash: 600_000_000,
        outcomes: [
          {
            text: 'Chuyên gia giám định chiếc bình là bảo vật thật hiếm có, định giá tăng vọt và truyền thông ca ngợi tấm lòng yêu di sản của bạn!',
            delta: { cash: 950_000_000, fame: 18, karma: 22, happiness: 18 },
          },
        ],
      },
      {
        id: 'pass_avoid_forgery',
        label: 'Bỏ qua vì nghi ngờ thị trường đồ cổ hải ngoại trà trộn hàng phục chế tinh vi',
        outcomes: [
          {
            text: 'Giữ chặt két sắt an toàn không mạo hiểm vào lĩnh vực chưa nắm chắc.',
            delta: { smarts: 3 },
          },
        ],
      },
    ],
  },

  // 8. EVERYDAY HILARIOUS & DRAMATIC VIETNAMESE BITLIFE ENCOUNTERS
  {
    id: 'world_barber_mushroom_cut',
    title: '💈 Thảm họa tiệm cắt tóc mới: Bảo "tỉa gọn tí thôi" thành quả đầu Nấm Ngố Tàu!',
    category: 'age',
    contextBadge: '🎲 Dở Khóc Dở Cười',
    minAge: 12,
    maxAge: 75,
    prompt:
      'Nghe lời quảng cáo vào tiệm Barber mới mở đầu phố, anh thợ vừa nghe nhạc remix vừa lia tông-đơ một đường sắc lẹm... hớt bay nửa mái tóc của bạn thành kiểu úp bát huyền thoại!',
    choices: [
      {
        id: 'rock_trendy_buzzcut',
        label: 'Đằng nào cũng lỡ, bảo thợ cạo luôn kiểu Undercut / Đầu đinh cá tính lột xác phong cách mới!',
        outcomes: [
          {
            text: 'Không ngờ hợp khuôn mặt lạ lùng! Ai gặp cũng khen trông ngầu và trẻ trung hẳn ra!',
            delta: { looks: 6, happiness: 12 },
          },
        ],
      },
      {
        id: 'demand_refund_hat',
        label: 'Bắt tiệm miễn phí 100% rồi đội mũ lưỡi trai kín mít suốt 1 tháng chờ tóc mọc',
        outcomes: [
          {
            text: 'Đỡ tốn tiền cắt tóc nhưng mỗi lần soi gương lại thở dài ngao ngán.',
            delta: { looks: -4, happiness: -4 },
          },
        ],
      },
    ],
  },
  {
    id: 'world_lost_foreign_tourist',
    title: '🗺️ Du khách châu Âu bị rơi mất ví ngơ ngác giữa cơn mưa chiều',
    category: 'age',
    contextBadge: '🎲 Tình Người Phố Thị',
    minAge: 15,
    maxAge: 90,
    prompt:
      'Một vị khách nước ngoài ướt sũng đứng loay hoay trước bản đồ xe buýt vì rơi mất túi tiền, không có tiền bắt xe về Đại sứ quán làm lại giấy tờ!',
    choices: [
      {
        id: 'invite_pho_book_taxi',
        label: 'Mời vị khách bát Phở bò nóng hổi rồi đặt xe đưa tận cổng Đại sứ quán! (Chi 300k)',
        costCash: 300_000,
        outcomes: [
          {
            text: 'Hóa ra ông ấy là Giám đốc một hãng du lịch Bắc Âu! Về nước ông gửi thư cảm ơn kèm quà tặng trị giá +25 triệu ₫ và quảng bá vẻ đẹp hiếu khách Việt Nam!',
            delta: { cash: 25_000_000, karma: 22, happiness: 16, smarts: 3 },
          },
        ],
      },
      {
        id: 'guide_police_support',
        label: 'Dẫn vị khách vào trụ sở Công an Du lịch gần đó để được hỗ trợ liên hệ Đại sứ quán an toàn',
        outcomes: [
          {
            text: 'Vị khách bắt tay cảm ơn rối rít vì sự nhiệt tình lịch thiệp của bạn!',
            delta: { karma: 14, happiness: 10 },
          },
        ],
      },
    ],
  },
  {
    id: 'world_gas_leak_alley_fire',
    title: '🔥 Khói khét bốc ra từ bếp quán cơm bình dân sát vách!',
    category: 'health',
    contextBadge: '🚨 Phản Ứng Khẩn Cấp',
    minAge: 16,
    maxAge: 80,
    prompt:
      'Buổi trưa vắng người, bạn ngửi thấy mùi gas nồng nặc và lửa vừa bùng lên ở chảo dầu trong bếp quán ăn đầu hẻm khi chủ quán đang chạy ra ngoài giao cơm!',
    choices: [
      {
        id: 'foam_extinguisher_shut_valve',
        label: 'Chộp ngay bình chữa cháy bột CO2 (tuyệt đối không tạt nước vào chảo dầu!), khóa van bình gas và hô hoán 114!',
        outcomes: [
          {
            text: 'Kiến thức PCCC chuẩn xác dập tắt đám cháy trong 20 giây cứu cả dãy phố! UBND Phường trao Giấy khen & thưởng nóng +10 triệu ₫!',
            delta: { cash: 10_000_000, karma: 24, fame: 10, smarts: 5, happiness: 16 },
          },
        ],
      },
      {
        id: 'evacuate_call_114',
        label: 'Hô lớn cảnh báo hàng xóm sơ tán ra xa an toàn và gọi cứu hỏa 114 ngay lập tức',
        outcomes: [
          {
            text: 'Xe cứu hỏa tới dập lửa kịp thời không có thiệt hại nào về người!',
            delta: { karma: 14, happiness: 8 },
          },
        ],
      },
    ],
  },
  {
    id: 'world_fly_in_pho_bowl',
    title: '🍜 Ăn gần cạn bát Phở đặc biệt thì thấy... một chú ruồi nằm dưới đáy bát!',
    category: 'age',
    contextBadge: '🎲 Đời Thường BitLife',
    minAge: 10,
    maxAge: 95,
    prompt:
      'Quán phở đông nghịt buổi sáng, bạn vừa húp miếng nước béo ngậy cuối cùng thì phát hiện "sinh vật lạ có cánh" nằm im lìm dưới lớp hành hoa!',
    choices: [
      {
        id: 'whisper_owner_quietly',
        label: 'Gọi nhỏ chủ quán nói riêng tế nhị để họ kiểm tra lại nồi nước dùng mà không làm loạn khách trong quán',
        outcomes: [
          {
            text: 'Ông chủ quán cảm kích vì bạn giữ uy tín cho quán, miễn phí bữa ăn và tặng phiếu ăn Phở VIP cả tháng!',
            delta: { karma: 14, happiness: 10, cash: 1_500_000 },
          },
        ],
      },
      {
        id: 'scream_demand_compensation',
        label: 'Đứng phắt dậy la toáng lên đòi bồi thường tinh thần 5 triệu ngay tại chỗ!',
        outcomes: [
          {
            text: 'Cả quán buông đũa nhìn chằm chằm, chủ quán hoàn lại 80 nghìn tiền phở kèm ánh mắt hình viên đạn.',
            delta: { cash: 80_000, happiness: -4, karma: -6 },
          },
        ],
      },
    ],
  },
  {
    id: 'world_film_crew_cameo',
    title: '🎬 Đoàn phim truyền hình giờ vàng xin mời bạn đóng thế 1 cảnh thoại ngắn!',
    category: 'fame',
    contextBadge: '🎬 Cơ Hội Bất Ngờ',
    minAge: 16,
    maxAge: 88,
    prompt:
      'Đang ngồi uống cà phê vỉa hè thì đạo diễn đoàn phim đang quay gần đó chạy tới trầm trồ thần thái của bạn rất hợp vai "Vị khách bí ẩn chốt hạ câu thoại đắt giá" vì diễn viên phụ kẹt xe chưa tới kịp!',
    choices: [
      {
        id: 'nail_one_take_cameo',
        label: 'Gật đầu bước vào set quay, diễn xuất tự nhiên "một đúp ăn ngay"!',
        outcomes: [
          {
            text: 'Câu thoại 15 giây của bạn lên sóng truyền hình thành Meme triệu view khắp mạng xã hội, nhận phong bì cát-xê +8 triệu ₫!',
            delta: { cash: 8_000_000, fame: 14, happiness: 16, looks: 2 },
          },
        ],
      },
      {
        id: 'watch_behind_scenes',
        label: 'Cười xua tay nhường người khác, ngồi uống bạc xỉu xem hậu trường quay phim cho vui',
        outcomes: [
          {
            text: 'Một buổi sáng thư giãn thú vị ngắm hậu trường đoàn phim nhộn nhịp.',
            delta: { happiness: 6 },
          },
        ],
      },
    ],
  },
  {
    id: 'world_time_capsule_box',
    title: '⏳ Đào lại chiếc hộp sắt "Thư gửi tương lai" tự chôn từ 15 năm trước!',
    category: 'age',
    contextBadge: '🎗️ Dấu Ấn Thời Gian',
    minAge: 24,
    maxAge: 95,
    uniquePerLife: true,
    prompt:
      'Dọn lại góc vườn cũ, lưỡi xẻng chạm vào hộp bánh quy sắt đựng lá thư nét chữ nguệch ngoạc của chính bạn viết từ thuở thiếu thời... kèm 1 chỉ vàng nhẫn trơn quên khuấy suốt 15 năm!',
    choices: [
      {
        id: 'keep_gold_reflect_life',
        label: 'Đọc lại từng dòng ước mơ xưa và cất chỉ vàng kỷ niệm tăng giá gấp 5 lần theo năm tháng!',
        outcomes: [
          {
            text: 'Cảm xúc bồi hồi khó tả tiếp thêm ngọn lửa sống rực rỡ, kèm món lộc thời gian +9 triệu ₫!',
            delta: { cash: 9_000_000, happiness: 18, stress: -14, smarts: 3 },
          },
        ],
      },
      {
        id: 'bury_new_capsule_next_gen',
        label: 'Viết thêm bức thư mới gửi cho con cháu đời sau rồi chôn lại chiếc hộp xuống gốc cây cổ thụ',
        outcomes: [
          {
            text: 'Một nghi thức truyền đời đầy thi vị làm tâm hồn bạn bình yên sâu sắc!',
            delta: { happiness: 16, karma: 12, stress: -12 },
          },
        ],
      },
    ],
  },
  {
    id: 'world_zalo_scam_group',
    title: '📲 Bị add nhầm vào nhóm Zalo kín "Thầy Hoàng Hô Lệnh X10 Tài Khoản"!',
    category: 'money',
    contextBadge: '🎲 Bẫy Lùa Gà Online',
    minAge: 18,
    maxAge: 90,
    prompt:
      ' Sáng ngủ dậy thấy điện thoại nổ 99+ tin nhắn trong nhóm "Đầu Tư Tinh Hoa VIP": 40 nick chim mồi đang tung ảnh khoe vừa nạp 100 triệu rút ra 800 triệu trong 30 phút và giục bạn nạp vốn suất cuối!',
    choices: [
      {
        id: 'post_warning_report_exit',
        label: 'Gửi ảnh cảnh báo chiêu lừa đảo sàn ảo cho những người thật trong nhóm tỉnh ngộ rồi bấm Báo xấu & Rời nhóm!',
        outcomes: [
          {
            text: '3 nạn nhân thật kịp dừng tay trước khi bấm chuyển tiền nhắn tin cảm ơn bạn rối rít!',
            delta: { karma: 18, smarts: 4, happiness: 12 },
          },
        ],
      },
      {
        id: 'bait_scammer_coffee_bonus',
        label: 'Giả vờ làm "cá mập sắp nạp 5 tỷ" dụ chúng chuyển trước 500k tiền... quà tri ân mở tài khoản rồi block sạch!',
        outcomes: [
          {
            text: 'Kẻ cắp gặp bà già! Đám lừa đảo hớn hở chuyển mồi nhử 500k xong bị bạn chặn thẳng cổ, đủ chầu cà phê khao bạn bè!',
            delta: { cash: 500_000, smarts: 6, happiness: 16 },
          },
        ],
      },
    ],
  },
  {
    id: 'world_traffic_scratch_tattoo',
    title: '🚗 Kẹt xe ngã tư bị quệt xước cản sau — tài xế bước xuống kín hai tay hình xăm!',
    category: 'age',
    contextBadge: '🚦 Giao Thông Phố Thị',
    minAge: 18,
    maxAge: 88,
    prompt:
      'Giờ tan tầm nhích từng centimet, chiếc xe phía sau lỡ phanh chậm chạm nhẹ vào đuôi xe bạn. Cửa mở, một anh chàng cao 1m85 xăm trổ kín cánh tay bước xuống tiến lại gần...',
    choices: [
      {
        id: 'calm_smile_check',
        label: 'Hạ kính mỉm cười lịch sự hỏi thăm xem hai bên có sao không trên tinh thần dĩ hòa vi quý',
        outcomes: [
          {
            text: 'Bất ngờ chưa! Anh chàng cúi gập người 90 độ lễ phép xin lỗi, rút 2 triệu đền sơn xe và hóa ra là chủ chuỗi phòng tập cực kỳ đàng hoàng!',
            delta: { cash: 2_000_000, happiness: 14, karma: 10 },
            addFriend: { occupation: 'Anh bạn xăm trổ nghĩa khí' },
          },
        ],
      },
      {
        id: 'wave_off_minor_dust',
        label: 'Xua tay cười xòa "chỉ trầy tí bụi thôi anh em đi tiếp kẻo tắc đường!"',
        outcomes: [
          {
            text: 'Cả ngã tư bấm còi cảm ơn sự hào sảng văn minh của bạn, đi đường nhẹ nhõm vui vẻ cả ngày!',
            delta: { karma: 15, happiness: 12, stress: -8 },
          },
        ],
      },
    ],
  },
  {
    id: 'world_typhoon_flood_rescue',
    title: '⛈️ Mưa bão kỷ lục tràn ngập tầng hầm khu phố lúc nửa đêm!',
    category: 'age',
    contextBadge: '🌊 Tình Láng Giềng Bão Lũ',
    minAge: 18,
    maxAge: 82,
    prompt:
      'Cơn mưa lớn chưa từng có làm nước dâng tràn qua dốc hầm để xe khu dân cư lúc 11 giờ đêm, đe dọa nhấn chìm hàng trăm xe máy và ô tô của bà con!',
    choices: [
      {
        id: 'lead_sandbag_brigade',
        label: 'Xắn quần lội mưa huy động thanh niên cả khu xếp bao cát chắn hầm và phụ dắt xe cho người già, phụ nữ!',
        outcomes: [
          {
            text: 'Tấm chắn cát dựng kịp trong gang tấc bảo vệ tài sản toàn khu! Cả khu phố tôn bạn làm Tổ trưởng danh dự uy tín ngút trời!',
            delta: { karma: 24, fame: 10, happiness: 18, health: -2 },
          },
        ],
      },
      {
        id: 'move_own_car_high_ground',
        label: 'Nhanh chóng đánh xe của mình lên cầu vượt đỗ cao ráo an toàn trước tiên',
        outcomes: [
          {
            text: 'Tài sản cá nhân khô ráo nguyên vẹn vượt qua đêm mưa bão.',
            delta: { smarts: 4, happiness: 6 },
          },
        ],
      },
    ],
  },
];
