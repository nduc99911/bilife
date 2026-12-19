import { LifeEvent } from '../types/game';

/**
 * Pack B2: +42 Deep Occupational Scenarios for Career Tracks 21-26
 * (flight_attendant, fitness_pt, fashion_designer, vet_doctor, firefighter, detective_private)
 * Completes ALL 26 Career Tracks at 8+ unique BitLife-style dilemmas!
 */
export const CAREER_SCENARIOS_PACK_B2: Record<string, Omit<LifeEvent, 'minAge' | 'maxAge'>[]> = {
  // ======================== 21. FLIGHT ATTENDANT (+7 -> 8 total) ========================
  flight_attendant: [
    {
      id: 'packB_fa_cardiac_midflight',
      title: 'Hành khách ngừng thở giữa chuyến bay 12 tiếng — trên tàu KHÔNG có bác sĩ!',
      category: 'career',
      contextBadge: '🛫 Tình huống Tiếp Viên Hàng Không',
      prompt:
        'Giữa bầu trời Ấn Độ Dương, một hành khách lớn tuổi bất ngờ ôm ngực ngất lịm! Loa phát thanh hỏi tìm bác sĩ nhưng không có ai lên tiếng — giờ chỉ còn kỹ năng sơ cứu của {JOB_TITLE}!',
      choices: [
        {
          id: 'cpr_aed_lifesave',
          label: 'Bình tĩnh lấy máy khử rung tim AED, thực hiện ép tim CPR chuẩn từng nhịp kết nối bác sĩ mặt đất!',
          outcomes: [
            {
              text: 'Nhịp tim cụ ông đập trở lại sau 4 phút căng thẳng tột độ! Cả khoang máy bay vỡ òa vỗ tay, hãng thưởng nóng +90 triệu ₫ và thăng Tiếp viên Trưởng!',
              delta: { cash: 90_000_000, karma: 28, fame: 18, smarts: 5, happiness: 22 },
              promoteJob: true,
              jobPerformanceDelta: 30,
            },
          ],
        },
        {
          id: 'oxygen_alert_captain',
          label: 'Thở oxy lưu lượng cao giữ ổn định đường thở đồng thời báo Cơ trưởng chuyển hướng hạ cánh khẩn cấp gần nhất',
          outcomes: [
            {
              text: 'Phối hợp phi hành đoàn hoàn hảo đưa hành khách đi cấp cứu kịp giờ vàng (+45 triệu ₫)!',
              delta: { cash: 45_000_000, karma: 20, happiness: 16 },
              jobPerformanceDelta: 22,
            },
          ],
        },
      ],
    },
    {
      id: 'packB_fa_dutyfree_smuggle',
      title: 'Đường dây xách tay hàng hiệu trốn thuế rủ gửi kèm 3 túi đồng hồ xa xỉ qua cửa phi hành đoàn!',
      category: 'career',
      contextBadge: '🛫 Tình huống Tiếp Viên Hàng Không',
      prompt:
        'Trước chuyến bay từ Paris về Việt Nam, một đồng nghiệp cũ {COWORKER} gạ bạn kẹp hộ 3 chiếc đồng hồ Thụy Sĩ không khai báo trong vali tổ bay, trả công tươi 80 triệu ₫/chuyến!',
      choices: [
        {
          id: 'refuse_report_customs',
          label: 'Từ chối thẳng thừng mọi hành vi buôn lậu, giữ sạch danh dự đồng phục hàng không!',
          outcomes: [
            {
              text: 'Chuyến bay đó bị Hải quan soi chiếu đột xuất 100%! Bạn bình an vô sự và được Đoàn Tiếp viên khen thưởng liêm chính!',
              delta: { karma: 22, smarts: 5, happiness: 16 },
              jobPerformanceDelta: 18,
            },
          ],
        },
        {
          id: 'smuggle_80m_risk',
          label: 'Liều mình kẹp gọn vào đáy vali kiếm nhanh 80 triệu ₫!',
          outcomes: [
            {
              weight: 1,
              text: 'Qua cổng êm ru đút túi +80 triệu ₫ nhưng tim đập chân run suốt chặng bay!',
              delta: { cash: 80_000_000, karma: -22, stress: 14 },
            },
            {
              weight: 2,
              text: 'Máy soi Hải quan phát hiện ngay tại cửa khẩu! Bạn bị tước thẻ bay vĩnh viễn và truy cứu tội buôn lậu!',
              delta: { happiness: -32, karma: -28 },
              fireJob: true,
              prisonYears: 2,
              prisonReason: 'Lợi dụng luồng ưu tiên tổ bay vận chuyển hàng hóa buôn lậu qua biên giới',
            },
          ],
        },
      ],
    },
    {
      id: 'packB_fa_business_celeb_key',
      title: 'Nam tài tử hạng A khoang Thương gia lén kẹp chìa khóa phòng khách sạn 5 sao vào khay rượu!',
      category: 'career',
      contextBadge: '🛫 Tình huống Tiếp Viên Hàng Không',
      prompt:
        'Trên chuyến bay đêm sang Seoul, một ngôi sao điện ảnh cực kỳ điển trai mỉm cười quyến rũ, dúi thẻ phòng Penthouse vào tay bạn kèm lời mời ăn tối riêng!',
      choices: [
        {
          id: 'graceful_professional_decline',
          label: 'Mỉm cười thanh lịch đặt lại thẻ phòng vào khay với phong thái chuyên nghiệp chuẩn 5 sao Skytrax!',
          outcomes: [
            {
              text: 'Ngôi sao cực kỳ nể phục sự đẳng cấp tự trọng của bạn, gửi thư khen ngợi tới Tổng Giám đốc hãng giúp bạn tăng lương +15%!',
              delta: { cash: 40_000_000, looks: 3, karma: 14, happiness: 16 },
              salaryRaisePct: 15,
              jobPerformanceDelta: 24,
            },
          ],
        },
        {
          id: 'coffee_public_lobby',
          label: 'Giữ khoảng cách văn minh, chỉ đồng ý chụp ảnh kỷ niệm & uống cà phê giao lưu tại sảnh khách sạn cùng đồng nghiệp',
          outcomes: [
            {
              text: 'Kết thêm được người bạn nổi tiếng cực kỳ thân thiện mà vẫn giữ trọn nguyên tắc nghề nghiệp!',
              delta: { fame: 10, happiness: 14 },
              jobPerformanceDelta: 12,
            },
          ],
        },
      ],
    },
    {
      id: 'packB_fa_clear_air_turbulence',
      title: 'Nhiễu động không khí đột ngột khiến xe đẩy đồ ăn hất tung lên trần khoang!',
      category: 'career',
      contextBadge: '🛫 Tình huống Tiếp Viên Hàng Không',
      prompt:
        'Máy bay bất ngờ rơi vào vùng nhiễu động không khí sạch dữ dội giữa lúc phục vụ bữa tối! Nhiều hành khách chưa thắt dây an toàn hoảng loạn la hét, đồ uống nóng văng tung tóe!',
      choices: [
        {
          id: 'lock_cart_protect_kids',
          label: 'Nhanh như cắt đạp phanh khóa xe đẩy, chụp tấm chăn chắn nước nóng cho em bé bên cạnh và trấn an cả khoang!',
          outcomes: [
            {
              text: 'Phản xạ xuất thần cứu em bé khỏi bỏng nặng! Phụ huynh cảm ơn rối rít, hãng thưởng nóng +65 triệu ₫!',
              delta: { cash: 65_000_000, karma: 24, fame: 12, health: -3, happiness: 20 },
              jobPerformanceDelta: 26,
            },
          ],
        },
        {
          id: 'buckle_first_calm_pa',
          label: 'Cố định xe đẩy và thắt dây an toàn ngay tại ghế trống gần nhất rồi trấn an hành khách bằng giọng điềm tĩnh',
          outcomes: [
            {
              text: 'Đúng chuẩn quy trình an toàn hàng không, cả khoang khách bình tĩnh vượt qua cơn rung lắc!',
              delta: { smarts: 4, karma: 12, happiness: 12 },
              jobPerformanceDelta: 18,
            },
          ],
        },
      ],
    },
    {
      id: 'packB_fa_evacuation_slide',
      title: 'Bánh đáp bốc khói sau khi chạm đường băng — Lệnh sơ tán khẩn cấp trong 90 giây!',
      category: 'career',
      contextBadge: '🛫 Tình huống Tiếp Viên Hàng Không',
      prompt:
        'Cơ trưởng phát lệnh "EVACUATE! EVACUATE!" khẩn cấp! Nhiều hành khách cuống cuồng cố mở ngăn hành lý lấy vali xách tay chặn kín lối ra cửa thoát hiểm!',
      choices: [
        {
          id: 'command_leave_bags_90s',
          label: 'Hô vang dứt khoát "BỎ HÀNH LÝ LẠI! NHẢY XUỐNG PHAO TRƯỢT!", đẩy nhanh từng dòng người thoát ra ngoài trong 68 giây!',
          outcomes: [
            {
              text: 'Toàn bộ 240 hành khách an toàn 100% không một ai thương tích! Bạn được trao Huân chương An toàn Hàng không (+120 triệu ₫)!',
              delta: { cash: 120_000_000, karma: 26, fame: 20, happiness: 22 },
              promoteJob: true,
              jobPerformanceDelta: 30,
            },
          ],
        },
        {
          id: 'assist_elderly_last_out',
          label: 'Chủ động cõng cụ bà đi xe lăn xuống cầu trượt thoát hiểm rồi kiểm tra sạch khoang là người rời tàu cuối cùng',
          outcomes: [
            {
              text: 'Hình ảnh người tiếp viên kiên cường rời tàu cuối cùng gây xúc động khắp châu Á (+95 triệu ₫)!',
              delta: { cash: 95_000_000, karma: 28, fame: 18, happiness: 22 },
              jobPerformanceDelta: 28,
            },
          ],
        },
      ],
    },
    {
      id: 'packB_fa_crying_twins_viral',
      title: 'Hai bé song sinh khóc ngặt nghẽo suốt chuyến bay đêm — hành khách xung quanh bực bội!',
      category: 'career',
      contextBadge: '🛫 Tình huống Tiếp Viên Hàng Không',
      prompt:
        'Bà mẹ trẻ đi một mình cùng cặp song sinh 1 tuổi đang mệt lả phát khóc vì 2 bé ù tai quấy khóc không ngừng! Mấy hành khách xung quanh bắt đầu gắt gỏng lớn tiếng!',
      choices: [
        {
          id: 'rock_baby_give_earplugs',
          label: 'Bế giúp một bé đi dạo nhẹ nhàng dỗ nín, pha sữa ấm cho mẹ và tặng nút bịt tai + trà nóng cho các ghế xung quanh!',
          outcomes: [
            {
              text: 'Cả hai bé ngủ ngoan như thiên thần! Một hành khách quay lại khoảnh khắc ấm áp đạt 6 triệu tim, hãng thưởng bạn +50 triệu ₫!',
              delta: { cash: 50_000_000, karma: 24, fame: 16, happiness: 20 },
              jobPerformanceDelta: 24,
            },
          ],
        },
        {
          id: 'upgrade_quiet_row',
          label: 'Khéo léo sắp xếp đổi chỗ sang hàng ghế cuối thoáng rộng giúp cả mẹ con lẫn khách xung quanh đều dễ chịu',
          outcomes: [
            {
              text: 'Khéo léo vẹn cả đôi bên, tất cả hành khách đều đánh giá dịch vụ 5 sao tuyệt đối!',
              delta: { smarts: 4, karma: 14, happiness: 14 },
              jobPerformanceDelta: 18,
            },
          ],
        },
      ],
    },
    {
      id: 'packB_fa_b787_purser_exam',
      title: 'Kỳ thi tuyển Tiếp viên Trưởng đội bay thân rộng Boeing 787 Dreamliner!',
      category: 'career',
      contextBadge: '🛫 Tình huống Tiếp Viên Hàng Không',
      prompt:
        'Đoàn tiếp viên mở đợt sát hạch khắc nghiệt gồm 3 ngoại ngữ, xử lý khủng hoảng cabin và lễ tân ngoại giao nguyên thủ để chọn 2 gương mặt ưu tú nhất cho đội bay siêu sang!',
      choices: [
        {
          id: 'ace_trilingual_simulation',
          label: 'Ôn luyện ngày đêm, vượt qua bài thi mô phỏng khẩn cấp & giao tiếp Anh-Pháp-Nhật đạt điểm Thủ khoa!',
          outcomes: [
            {
              text: 'Xuất sắc đỗ Thủ khoa Tiếp viên Trưởng Boeing 787! Tăng lương +22% kèm phụ cấp đường bay châu Âu cực khủng!',
              delta: { cash: 110_000_000, smarts: 7, looks: 3, fame: 10, happiness: 20 },
              promoteJob: true,
              salaryRaisePct: 22,
              jobPerformanceDelta: 28,
            },
          ],
        },
        {
          id: 'focus_vip_service',
          label: 'Chuyên sâu kỹ năng phục vụ ẩm thực rượu vang khoang Thương gia chinh phục ban giám khảo',
          outcomes: [
            {
              text: 'Đậu thẳng vào đội bay VIP chuyên cơ thương mại (+60 triệu ₫ thưởng)!',
              delta: { cash: 60_000_000, smarts: 5, happiness: 16 },
              jobPerformanceDelta: 22,
            },
          ],
        },
      ],
    },
  ],

  // ======================== 22. FITNESS PT (+7 -> 8 total) ========================
  fitness_pt: [
    {
      id: 'packB_pt_steroid_wedding',
      title: 'Thiếu gia chi 100 triệu đòi chích thuốc tăng cơ cấp tốc để kịp chụp ảnh cưới sau 2 tuần!',
      category: 'career',
      contextBadge: '🏋️ Tình huống HLV Thể Hình',
      prompt:
        'Một khách hàng giàu có đặt cọc nóng 100 triệu ₫ nài nỉ {JOB_TITLE} tìm mua hàng cấm Steroid & thuốc ép cân thần tốc giúp hắn lên 6 múi trong 14 ngày trước lễ cưới!',
      choices: [
        {
          id: 'natural_cut_nutrition',
          label: 'Từ chối thẳng hàng cấm độc hại, thiết kế thực đơn xả nước + HIIT khoa học an toàn giúp dáng gọn đẹp nhất có thể trong 14 ngày!',
          outcomes: [
            {
              text: 'Chú rể giảm gọn 4,5 kg mỡ thừa khỏe mạnh rạng rỡ ngày cưới, cảm phục cái tâm của bạn và đăng ký luôn gói tập 2 năm (+120 triệu ₫)!',
              delta: { cash: 120_000_000, karma: 22, smarts: 5, happiness: 18 },
              promoteJob: true,
              jobPerformanceDelta: 26,
            },
          ],
        },
        {
          id: 'sell_blackmarket_roids',
          label: 'Bán lén thuốc kích cơ chợ đen ôm nóng 100 triệu ₫!',
          outcomes: [
            {
              weight: 1,
              text: 'Bỏ túi +100 triệu ₫ nhưng khách nổi đầy mụn và nhịp tim rối loạn nhẹ.',
              delta: { cash: 100_000_000, karma: -24 },
            },
            {
              weight: 2,
              text: 'Khách phải nhập viện cấp cứu suy gan cấp! Phòng gym đuổi việc bạn và gia đình khách kiện đòi bồi thường!',
              delta: { cash: -120_000_000, happiness: -26, karma: -26 },
              fireJob: true,
            },
          ],
        },
      ],
    },
    {
      id: 'packB_pt_celeb_superhero',
      title: 'Diễn viên chính phim hành động bom tấn thuê bạn độ body Siêu Anh Hùng trong 90 ngày!',
      category: 'career',
      contextBadge: '🏋️ Tình huống HLV Thể Hình',
      prompt:
        'Đạo diễn phim hành động đình đám cần nam chính tăng 8 kg cơ nạc cắt nét chuẩn Hollywood chỉ trong 3 tháng! Nếu làm được, tên bạn sẽ lên credit phim và nổi khắp giới thể hình!',
      choices: [
        {
          id: 'precision_macro_training',
          label: 'Sát cánh 24/7 tính từng gram đạm, giấc ngủ và giáo án Hypertrophy khoa học đỉnh cao!',
          outcomes: [
            {
              text: 'Màn lột xác cơ bắp gây bão toàn cõi mạng! Bạn nhận trọn thù lao +250 triệu ₫ và danh hiệu HLV Của Các Ngôi Sao!',
              delta: { cash: 250_000_000, fame: 22, health: 4, smarts: 5, happiness: 22 },
              salaryRaisePct: 20,
              jobPerformanceDelta: 30,
            },
          ],
        },
        {
          id: 'steady_athletic_build',
          label: 'Tập trung thể lực thực chiến và độ dẻo dai tránh chấn thương trên phim trường',
          outcomes: [
            {
              text: 'Nam diễn viên tự đóng hết các cảnh hành động siêu mượt mà không chấn thương (+130 triệu ₫)!',
              delta: { cash: 130_000_000, fame: 12, karma: 12, happiness: 16 },
              jobPerformanceDelta: 20,
            },
          ],
        },
      ],
    },
    {
      id: 'packB_pt_predatory_upsell',
      title: 'Quản lý phòng Gym ép phải chèo kéo ép cụ bà 65 tuổi mua gói tập 120 triệu!',
      category: 'career',
      contextBadge: '🏋️ Tình huống HLV Thể Hình',
      prompt:
        'Sếp {BOSS} thúc chạy doanh số cuối tháng, chỉ thị bạn phải dùng chiêu hù dọa thoái hóa xương khớp để ép một bác lớn tuổi quẹt thẻ tín dụng mua gói 200 buổi tập!',
      choices: [
        {
          id: 'honest_senior_mobility',
          label: 'Từ chối ép giá vô lương tâm, chỉ tư vấn đúng gói giãn cơ vật lý trị liệu nhẹ nhàng 12 buổi vừa túi tiền!',
          outcomes: [
            {
              text: 'Bác tập hết đau lưng hoàn toàn, vui mừng rủ nguyên cả câu lạc bộ hưu trí 15 người tới đăng ký tập chỗ bạn (+110 triệu ₫)!',
              delta: { cash: 110_000_000, karma: 24, happiness: 20 },
              jobPerformanceDelta: 24,
            },
          ],
        },
        {
          id: 'hard_sell_120m',
          label: 'Chạy KPI bằng mọi giá, chốt nóng hợp đồng 120 triệu ₫ ăn hoa hồng ngay!',
          outcomes: [
            {
              text: 'Con cái bác phát hiện kéo lên phòng gym làm ầm ĩ đòi hoàn tiền và đánh giá 1 sao khắp Google Maps!',
              delta: { karma: -20, fame: -12, happiness: -14 },
              jobPerformanceDelta: -18,
            },
          ],
        },
      ],
    },
    {
      id: 'packB_pt_deadlift_collapse',
      title: 'Học viên cố nâng tạ 160kg rồi đột ngột choáng váng ngã gục giữa sàn tập!',
      category: 'career',
      contextBadge: '🏋️ Tình huống HLV Thể Hình',
      prompt:
        'Dù đã nhắc khởi động kỹ nhưng một học viên muốn thể hiện trước bạn gái đã tự lắp thêm tạ vượt sức rồi đột ngột tụt huyết áp ngất xỉu ngay lúc thanh đòn sắp đè xuống!',
      choices: [
        {
          id: 'spotter_catch_firstaid',
          label: 'Lao tới đỡ gọn thanh tạ 160kg bằng sức mạnh đỉnh cao rồi nâng chân, cho uống nước điện giải sơ cứu chuẩn y khoa!',
          outcomes: [
            {
              text: 'Pha đỡ tạ cứu người thần tốc khiến cả phòng gym nể phục vỗ tay! Bạn nhận thưởng an toàn +45 triệu ₫!',
              delta: { cash: 45_000_000, health: 4, karma: 20, fame: 10, happiness: 18 },
              jobPerformanceDelta: 24,
            },
          ],
        },
        {
          id: 'call_med_strict_safety',
          label: 'Gọi nhân viên y tế kiểm tra huyết áp ngay lập tức và siết chặt nội quy an toàn nâng tạ toàn câu lạc bộ',
          outcomes: [
            {
              text: 'Học viên hồi phục nhanh chóng và từ đó nghe răm rắp từng chỉ dẫn kỹ thuật của bạn!',
              delta: { karma: 14, smarts: 4, happiness: 12 },
              jobPerformanceDelta: 16,
            },
          ],
        },
      ],
    },
    {
      id: 'packB_pt_viral_myth_buster',
      title: 'Clip vạch trần "Trà giảm cân 7 ngày không cần tập" của bạn đạt 6 triệu lượt xem!',
      category: 'career',
      contextBadge: '🏋️ Tình huống HLV Thể Hình',
      prompt:
        'Video vui nhộn phân tích khoa học về Calo In - Calo Out của bạn bất ngờ viral khắp TikTok! Hàng loạt nhãn hàng thực phẩm lành mạnh & đồ tập thể thao đổ xô gửi lời mời hợp tác!',
      choices: [
        {
          id: 'launch_science_app_plan',
          label: 'Chỉ chọn hợp tác thương hiệu thực phẩm sạch uy tín và ra mắt bộ Ebook tập tại nhà giá bình dân!',
          outcomes: [
            {
              text: 'Hơn 5.000 người mua giáo trình và giảm cân thành công rực rỡ! Bạn thu về +180 triệu ₫ thu nhập sạch!',
              delta: { cash: 180_000_000, fame: 20, karma: 18, happiness: 20 },
              salaryRaisePct: 15,
              jobPerformanceDelta: 24,
            },
          ],
        },
        {
          id: 'free_community_bootcamp',
          label: 'Tổ chức buổi chạy bộ & tập thể dục miễn phí sáng Chủ nhật ngoài công viên cho 500 fan',
          outcomes: [
            {
              text: 'Cộng đồng sống khỏe lan tỏa năng lượng cực tích cực, khách đăng ký PT 1-1 đông kín lịch!',
              delta: { cash: 85_000_000, health: 5, karma: 22, fame: 16, happiness: 20 },
              jobPerformanceDelta: 22,
            },
          ],
        },
      ],
    },
    {
      id: 'packB_pt_client_crush',
      title: 'Khách hàng VIP si mê tặng đồng hồ hàng hiệu 80 triệu kèm lời rủ đi du lịch riêng',
      category: 'career',
      contextBadge: '🏋️ Tình huống HLV Thể Hình',
      prompt:
        'Sau 6 tháng tập cùng nhau giảm được 15kg, một khách hàng VIP giàu có mang hộp đồng hồ sang trọng tặng bạn và ngỏ ý mời đi nghỉ dưỡng 2 người!',
      choices: [
        {
          id: 'polite_boundary_pro',
          label: 'Cảm ơn chân thành nhưng từ chối món quà đắt đỏ để giữ ranh giới chuyên nghiệp giữa HLV và học viên',
          outcomes: [
            {
              text: 'Khách hàng càng tôn trọng nhân cách sạch sẽ của bạn, giới thiệu thêm 4 đối tác doanh nhân tới mua gói VIP (+130 triệu ₫)!',
              delta: { cash: 130_000_000, karma: 16, happiness: 14 },
              jobPerformanceDelta: 20,
            },
          ],
        },
        {
          id: 'accept_watch_awkward',
          label: 'Nhận luôn chiếc đồng hồ 80 triệu ₫ cho đỡ phụ lòng khách!',
          outcomes: [
            {
              text: 'Có đồng hồ xịn nhưng không khí buổi tập trở nên ngại ngùng và đồng nghiệp xì xào bàn tán.',
              delta: { cash: 80_000_000, karma: -8, stress: 8 },
              jobPerformanceDelta: -8,
            },
          ],
        },
      ],
    },
    {
      id: 'packB_pt_national_championship',
      title: 'Giải Thể Hình & CrossFit Quốc Gia: Dẫn học trò thi đấu hay tự mình lên sàn?',
      category: 'career',
      contextBadge: '🏋️ Tình huống HLV Thể Hình',
      prompt:
        'Giải vô địch thể hình lớn nhất năm khởi tranh! Thể hình bạn đang ở độ chín hoàn mỹ, đồng thời bạn cũng đang huấn luyện một học trò đầy triển vọng!',
      choices: [
        {
          id: 'compete_win_gold',
          label: 'Tự mình bước lên sàn thi đấu hạng cân đỉnh cao giành Huy Chương Vàng Quốc Gia!',
          outcomes: [
            {
              text: 'Cơ bụng sắc như tạc tượng chinh phục 100% ban giám khảo! Bạn ẵm HCV +160 triệu ₫ và lên chức Giám đốc Huấn luyện!',
              delta: { cash: 160_000_000, health: 6, looks: 8, fame: 18, happiness: 22 },
              promoteJob: true,
              jobPerformanceDelta: 28,
            },
          ],
        },
        {
          id: 'coach_student_champ',
          label: 'Đứng sau cánh gà dẫn dắt chiến thuật đưa học trò của mình lên bục vô địch',
          outcomes: [
            {
              text: 'Học trò đoạt Cúp Vàng và tri ân bạn là người thầy vĩ đại nhất (+95 triệu ₫ thưởng huấn luyện)!',
              delta: { cash: 95_000_000, karma: 18, fame: 14, happiness: 18 },
              jobPerformanceDelta: 24,
            },
          ],
        },
      ],
    },
  ],

  // ======================== 23. FASHION DESIGNER (+7 -> 8 total) ========================
  fashion_designer: [
    {
      id: 'packB_fsh_paris_customs_crisis',
      title: 'Thùng lụa tơ tằm bị kẹt hải quan chỉ còn 48 giờ trước giờ diễn Paris Fashion Week!',
      category: 'career',
      contextBadge: '👗 Tình huống Thời Trang',
      prompt:
        'Bạn ({JOB_TITLE}) vừa giành suất vàng trình diễn bộ sưu tập tại Paris, nhưng 12 bộ trang phục đinh lại bị kẹt chuyến bay trung chuyển không kịp tới trước giờ mở màn!',
      choices: [
        {
          id: '48h_atelier_miracle',
          label: 'Huy động toàn bộ xưởng cắt may tại Paris thức trắng 48 tiếng dựng 12 tuyệt tác mới tinh đậm hồn Việt ngay tại chỗ!',
          outcomes: [
            {
              text: 'Cả tuần lễ thời trang Paris bùng nổ đứng dậy vỗ tay! Tạp chí Vogue vinh danh bạn là "Phù thủy Lụa châu Á", đơn đặt hàng đổ về +420 triệu ₫!',
              delta: { cash: 420_000_000, fame: 26, smarts: 6, health: -5, happiness: 24 },
              promoteJob: true,
              salaryRaisePct: 22,
              jobPerformanceDelta: 30,
            },
          ],
        },
        {
          id: 'avant_garde_minimal_show',
          label: 'Tận dụng 6 bộ mang theo hành lý xách tay kết hợp trình diễn nghệ thuật sắp đặt ánh sáng tối giản cực chất',
          outcomes: [
            {
              text: 'Giới mộ điệu khen nức nở sự ứng biến tinh tế đậm chất nghệ sĩ (+180 triệu ₫)!',
              delta: { cash: 180_000_000, fame: 16, smarts: 5, happiness: 16 },
              jobPerformanceDelta: 22,
            },
          ],
        },
      ],
    },
    {
      id: 'packB_fsh_fast_fashion_theft',
      title: 'Hãng thời trang nhanh tỷ đô sao chép y hệt thiết kế Áo Dài cách tân của bạn bán giá 199k!',
      category: 'career',
      contextBadge: '👗 Tình huống Thời Trang',
      prompt:
        'Bộ sưu tập tâm huyết bạn mất 6 tháng thêu tay vừa ra mắt thì một sàn thương mại điện tử tràn ngập hàng nhái y chang họa tiết bán phá giá rẻ bèo!',
      choices: [
        {
          id: 'copyright_lawsuit_craft_story',
          label: 'Tung bằng chứng bản phác thảo đăng ký bản quyền kết hợp clip tôn vinh nghệ nhân thêu tay truyền thống để kiện đòi bồi thường!',
          outcomes: [
            {
              text: 'Cộng đồng tẩy chay hàng nhái, tòa buộc hãng lớn gỡ toàn bộ sản phẩm và đền bù cho bạn +240 triệu ₫! Đơn đặt may đo kín lịch cả năm!',
              delta: { cash: 240_000_000, fame: 20, karma: 18, happiness: 20 },
              jobPerformanceDelta: 26,
            },
          ],
        },
        {
          id: 'limited_numbered_nft_tag',
          label: 'Gắn chip xác thực chính hãng & chữ ký nghệ nhân đánh số giới hạn 100 chiếc trên mỗi tác phẩm gốc',
          outcomes: [
            {
              text: 'Giới sưu tầm xa xỉ tranh nhau đặt mua cháy hàng 100 bản gốc thu +190 triệu ₫!',
              delta: { cash: 190_000_000, smarts: 6, fame: 14, happiness: 16 },
              jobPerformanceDelta: 22,
            },
          ],
        },
      ],
    },
    {
      id: 'packB_fsh_diva_redcarpet',
      title: 'Nữ ca sĩ hàng đầu gọi gấp lúc nửa đêm đặt may đầm dự Thảm Đỏ Cannes trong 24 giờ!',
      category: 'career',
      contextBadge: '👗 Tình huống Thời Trang',
      prompt:
        'Chiếc váy của nữ diva bất ngờ gặp sự cố rách khóa kéo ngay trước ngày bay sang Liên hoan phim Cannes! Cô ấy đặt niềm tin cuối cùng vào bàn tay vàng của bạn!',
      choices: [
        {
          id: 'midnight_couture_phoenix',
          label: 'Thức trắng đêm cắt rập đính 3.000 viên pha lê thủ công hoàn thiện chiếc đầm Phượng Hoàng lộng lẫy đúng bình minh!',
          outcomes: [
            {
              text: 'Bộ đầm lọt Top 5 Trang phục Đẹp Nhất Thảm Đỏ Cannes! Thù lao +260 triệu ₫ và danh tiếng vang khắp quốc tế!',
              delta: { cash: 260_000_000, fame: 24, looks: 4, happiness: 22 },
              salaryRaisePct: 18,
              jobPerformanceDelta: 28,
            },
          ],
        },
        {
          id: 'adapt_archive_gown',
          label: 'Chỉnh sửa vừa khít một tuyệt tác lưu trữ trong kho bộ sưu tập cũ của bạn để đảm bảo độ tinh xảo 100%',
          outcomes: [
            {
              text: 'Nữ diva đẹp xuất thần không tỳ vết, trả thù lao nóng +120 triệu ₫!',
              delta: { cash: 120_000_000, fame: 14, happiness: 16 },
              jobPerformanceDelta: 20,
            },
          ],
        },
      ],
    },
    {
      id: 'packB_fsh_model_tantrum',
      title: 'Siêu mẫu Vedette đỏng đảnh đòi bỏ show 10 phút trước khi mở màn sàn diễn!',
      category: 'career',
      contextBadge: '👗 Tình huống Thời Trang',
      prompt:
        'Cả 500 khách VIP & nhà báo đã ổn định chỗ ngồi nhưng siêu mẫu diễn kết show đột ngột chê đôi giày hơi cao và dọa không bước ra sàn catwalk nếu không tăng thêm 100 triệu cát-xê!',
      choices: [
        {
          id: 'promote_rookie_model',
          label: 'Không nhân nhượng thói chảnh chọe! Trao ngay chiếc váy Vedette cho một người mẫu trẻ khao khát tỏa sáng đang chờ sau cánh gà!',
          outcomes: [
            {
              text: 'Cô người mẫu trẻ sải bước xuất thần làm bùng nổ cả khán phòng! Bạn vừa tạo nên ngôi sao mới vừa nhận cơn mưa lời khen!',
              delta: { cash: 110_000_000, karma: 20, fame: 18, happiness: 20 },
              jobPerformanceDelta: 26,
            },
          ],
        },
        {
          id: 'swap_flat_artistic',
          label: 'Tháo ngay giày cao gót, để người mẫu đi chân trần nghệ thuật đúng tinh thần tự do của bộ sưu tập',
          outcomes: [
            {
              text: 'Sáng tạo bất ngờ thành điểm nhấn đắt giá nhất đêm diễn, báo chí khen nức nở!',
              delta: { smarts: 6, fame: 14, happiness: 16 },
              jobPerformanceDelta: 20,
            },
          ],
        },
      ],
    },
    {
      id: 'packB_fsh_sweatshop_scandal',
      title: 'Phát hiện xưởng gia công đối tác trả lương bèo bọt & xả nước nhuộm bẩn ra sông!',
      category: 'career',
      contextBadge: '👗 Tình huống Thời Trang',
      prompt:
        'Đi thăm đột xuất xưởng may đối tác gia công dòng phổ thông của công ty, bạn bàng hoàng thấy điều kiện làm việc ngột ngạt và nước nhuộm chưa xử lý xả thẳng ra kênh!',
      choices: [
        {
          id: 'cut_contract_ethical_mill',
          label: 'Kiên quyết cắt hợp đồng với xưởng bẩn, chuyển sang làng nghề dệt nhuộm hữu cơ trả công xứng đáng cho thợ!',
          outcomes: [
            {
              text: 'Thương hiệu đạt chứng nhận Thời Trang Bền Vững Quốc Tế, khách hàng trẻ sẵn sàng mua ủng hộ tăng gấp đôi doanh số (+170 triệu ₫)!',
              delta: { cash: 170_000_000, karma: 26, fame: 16, happiness: 20 },
              jobPerformanceDelta: 24,
            },
          ],
        },
        {
          id: 'ignore_cheap_margin',
          label: 'Nhắm mắt bỏ qua để giữ giá vốn rẻ tối đa biên lợi nhuận',
          outcomes: [
            {
              text: 'Báo chí môi trường phanh phui xưởng nhuộm bẩn kéo theo làn sóng tẩy chay thương hiệu dữ dội!',
              delta: { fame: -22, karma: -22, happiness: -18 },
              jobPerformanceDelta: -24,
            },
          ],
        },
      ],
    },
    {
      id: 'packB_fsh_lotus_silk',
      title: 'Nghiên cứu thành công chất liệu Vải Tơ Sen & Sợi Bã Cà Phê thuần Việt 100%!',
      category: 'career',
      contextBadge: '👗 Tình huống Thời Trang',
      prompt:
        'Sau nhiều tháng hợp tác cùng nghệ nhân làng dệt, bạn tạo ra loại vải sinh học nhẹ như mây, khử mùi tự nhiên và phân hủy hoàn toàn không rác thải nhựa!',
      choices: [
        {
          id: 'global_eco_collection',
          label: 'Ra mắt bộ sưu tập Sinh Thái Thuần Việt gửi thẳng tới các nhà mua hàng châu Âu & Nhật Bản!',
          outcomes: [
            {
              text: 'Các chuỗi cửa hàng cao cấp ở Tokyo và London đặt đơn kỷ lục! Bạn nhận thưởng sáng tạo +290 triệu ₫ & lên chức Giám đốc Sáng tạo!',
              delta: { cash: 290_000_000, smarts: 8, karma: 20, fame: 20, happiness: 22 },
              promoteJob: true,
              jobPerformanceDelta: 30,
            },
          ],
        },
        {
          id: 'sell_fabric_tech',
          label: 'Mở xưởng cung cấp vải tơ sen cho các nhà thiết kế trẻ trong nước cùng phát triển',
          outcomes: [
            {
              text: 'Giúp cả làng nghề truyền thống hồi sinh giàu mạnh và mang về +140 triệu ₫ lợi nhuận!',
              delta: { cash: 140_000_000, karma: 24, happiness: 18 },
              jobPerformanceDelta: 22,
            },
          ],
        },
      ],
    },
    {
      id: 'packB_fsh_luxury_buyout',
      title: 'Tập đoàn Xa xỉ phẩm Châu Âu mời bạn về làm Giám đốc Sáng tạo dòng Á Đông!',
      category: 'career',
      contextBadge: '👗 Tình huống Thời Trang',
      prompt:
        'Nhà tuyển dụng của một đế chế thời trang xa xỉ Paris gửi lời mời hấp dẫn: gói thu nhập cực khủng nếu bạn đồng ý thiết kế bộ sưu tập Tết Nguyên Đán toàn cầu cho họ!',
      choices: [
        {
          id: 'collab_capsule_retain_brand',
          label: 'Nhận lời làm Nhà Thiết Kế Khách Mời cho bộ sưu tập đặc biệt nhưng vẫn giữ bản sắc thương hiệu Việt của mình!',
          outcomes: [
            {
              text: 'Bộ sưu tập bán sạch trên 40 quốc gia trong 48 giờ! Bạn bỏ túi +350 triệu ₫ tiền bản quyền!',
              delta: { cash: 350_000_000, fame: 24, smarts: 6, happiness: 22 },
              salaryRaisePct: 20,
              jobPerformanceDelta: 28,
            },
          ],
        },
        {
          id: 'stay_build_home_house',
          label: 'Dồn toàn tâm xây dựng nhà mốt Việt vươn tầm ngang hàng các thương hiệu xa xỉ châu Âu',
          outcomes: [
            {
              text: 'Sếp {BOSS} xúc động trước tầm nhìn lớn, thưởng nóng +120 triệu ₫ và trao toàn quyền sáng tạo!',
              delta: { cash: 120_000_000, karma: 14, happiness: 16 },
              jobPerformanceDelta: 22,
            },
          ],
        },
      ],
    },
  ],

  // ======================== 24. VET DOCTOR (+7 -> 8 total) ========================
  vet_doctor: [
    {
      id: 'packB_vet_mastiff_diamond',
      title: 'Chú Ngao Tạng giá 3 tỷ của đại gia nuốt chửng chiếc nhẫn kim cương 1 tỷ!',
      category: 'career',
      contextBadge: '🐾 Tình huống Bác Sĩ Thú Y',
      prompt:
        'Vị nữ đại gia hớt hải bế chú chó Ngao Tạng khổng lồ vào phòng khám của {JOB_TITLE}: vừa chụp X-quang thấy chiếc nhẫn kim cương mắc kẹt trong dạ dày chú cún cưng!',
      choices: [
        {
          id: 'endoscope_no_scar_rescue',
          label: 'Dùng kỹ thuật nội soi gắp dị vật không cần mổ phanh — lấy trọn nhẫn kim cương nguyên vẹn mà chú cún không đau một vết khâu!',
          outcomes: [
            {
              text: 'Chú Ngao Tạng vẫy đuôi liếm tay bạn ríu rít! Nữ đại gia sung sướng thưởng nóng +150 triệu ₫ và đăng ký thẻ chăm sóc trọn đời!',
              delta: { cash: 150_000_000, smarts: 6, karma: 18, fame: 12, happiness: 22 },
              promoteJob: true,
              jobPerformanceDelta: 28,
            },
          ],
        },
        {
          id: 'standard_safe_surgery',
          label: 'Tiến hành phẫu thuật dạ dày chuẩn quy trình an toàn lấy nhẫn và chăm sóc hậu phẫu 5 ngày',
          outcomes: [
            {
              text: 'Ca mổ thành công mỹ mãn! Chú cún khỏe mạnh bình thường, chủ nhân biếu thưởng +75 triệu ₫!',
              delta: { cash: 75_000_000, karma: 14, happiness: 16 },
              jobPerformanceDelta: 20,
            },
          ],
        },
      ],
    },
    {
      id: 'packB_vet_storm_stray_puppy',
      title: 'Chú cún hoang bị xe tông gãy chân nằm co ro trước cửa phòng khám trong đêm mưa bão!',
      category: 'career',
      contextBadge: '🐾 Tình huống Bác Sĩ Thú Y',
      prompt:
        'Đã 11 giờ đêm lúc bạn chuẩn bị khóa cửa về nhà thì nghe tiếng rên yếu ớt ngoài hiên: một chú chó cỏ nhỏ bị gãy chân đang run rẩy ướt sũng giữa cơn mưa tầm tã!',
      choices: [
        {
          id: 'free_surgery_adopt_home',
          label: 'Mở đèn phòng mổ ngay trong đêm, miễn phí nẹp xương cứu sống bé cún rồi tìm gia đình yêu thương nhận nuôi!',
          outcomes: [
            {
              text: 'Hành trình hồi phục kỳ diệu của bé cún chạm tới trái tim hàng triệu người yêu động vật! Phòng khám đông kín khách tới ủng hộ (+80 triệu ₫)!',
              delta: { cash: 80_000_000, karma: 30, fame: 16, happiness: 24 },
              jobPerformanceDelta: 26,
            },
          ],
        },
        {
          id: 'stabilize_rescue_shelter',
          label: 'Băng bó cầm máu giảm đau miễn phí trong đêm rồi kết nối trạm cứu hộ động vật uy tín tiếp nhận',
          outcomes: [
            {
              text: 'Bé cún qua cơn nguy kịch và tìm được mái ấm hạnh phúc ngay tuần sau!',
              delta: { karma: 22, happiness: 18 },
              jobPerformanceDelta: 16,
            },
          ],
        },
      ],
    },
    {
      id: 'packB_vet_smuggled_tiger_cub',
      title: 'Kẻ lạ mặt mang một chú Hổ Con quý hiếm bị thương tới gạ chữa chui lúc nửa đêm!',
      category: 'career',
      contextBadge: '🐾 Tình huống Bác Sĩ Thú Y',
      prompt:
        'Hai gã xăm trổ bế chiếc lồng phủ vải đen vào cửa sau — bên trong là một bé Hổ Đông Dương cực kỳ quý hiếm bị sốt cao! Chúng vứt 150 triệu ₫ lên bàn dặn chữa xong phải im miệng!',
      choices: [
        {
          id: 'treat_cub_secret_police_alert',
          label: 'Nhận lời cứu chữa cấp tốc cho bé hổ qua cơn nguy kịch đồng thời âm thầm nhắn Kiểm lâm & Công an Môi trường ập tới giải cứu!',
          outcomes: [
            {
              text: 'Bé hổ con được giải cứu an toàn đưa về Trung tâm Bảo tồn Động vật Hoang dã, bọn buôn lậu bị tóm gọn! Tổ chức Quốc tế vinh danh bạn (+120 triệu ₫)!',
              delta: { cash: 120_000_000, karma: 30, fame: 20, smarts: 6, happiness: 22 },
              salaryRaisePct: 16,
              jobPerformanceDelta: 30,
            },
          ],
        },
        {
          id: 'treat_silently_150m',
          label: 'Cứu bé hổ xong nhận 150 triệu ₫ trả lại chúng cho đỡ dính rắc rối giang hồ',
          outcomes: [
            {
              weight: 1,
              text: 'Bỏ túi +150 triệu ₫ nhưng lòng nặng trĩu lo cho số phận bé hổ quý hiếm.',
              delta: { cash: 150_000_000, karma: -22 },
            },
            {
              weight: 2,
              text: 'Cơ quan chức năng bắt đường dây buôn động vật hoang dã lần ra vết thuốc từ phòng khám bạn! Bạn bị phạt nặng và đình chỉ!',
              delta: { cash: -100_000_000, happiness: -24, karma: -24 },
              fireJob: true,
            },
          ],
        },
      ],
    },
    {
      id: 'packB_vet_parvo_outbreak',
      title: 'Dịch Parvo bùng phát dữ dội đe dọa hàng trăm bé cún trong khu phố!',
      category: 'career',
      contextBadge: '🐾 Tình huống Bác Sĩ Thú Y',
      prompt:
        'Chỉ trong 3 ngày đã có 25 bé cún nhập viện vì virus Parvo cực kỳ dễ lây lan! Nhiều chủ nuôi hoang mang không biết cách phòng tránh!',
      choices: [
        {
          id: 'isolation_ward_free_vaccine_day',
          label: 'Lập ngay khu cách ly áp suất âm, thức đêm truyền dịch cứu sống 95% ca bệnh và tổ chức ngày tiêm phòng trợ giá cho cả phường!',
          outcomes: [
            {
              text: 'Dập tắt hoàn toàn ổ dịch trong 2 tuần! Chủ nuôi cả quận tôn bạn làm "Vị cứu tinh của boss 4 chân" (+110 triệu ₫)!',
              delta: { cash: 110_000_000, karma: 26, smarts: 6, fame: 14, happiness: 22 },
              jobPerformanceDelta: 28,
            },
          ],
        },
        {
          id: 'strict_clinic_disinfect',
          label: 'Khử khuẩn toàn viện và nhận điều trị tập trung đúng công suất giường bệnh đảm bảo tỷ lệ sống cao nhất',
          outcomes: [
            {
              text: 'Tỷ lệ cứu sống tại phòng khám đạt kỷ lục 92%, uy tín tăng mạnh (+55 triệu ₫)!',
              delta: { cash: 55_000_000, smarts: 5, karma: 16, happiness: 15 },
              jobPerformanceDelta: 20,
            },
          ],
        },
      ],
    },
    {
      id: 'packB_vet_safari_white_tiger',
      title: 'Vườn thú Safari mời bạn thực hiện ca phẫu thuật nha khoa cho chú Hổ Trắng 220kg!',
      category: 'career',
      contextBadge: '🐾 Tình huống Bác Sĩ Thú Y',
      prompt:
        'Chú Hổ Trắng quý hiếm tại công viên bán hoang dã bị áp-xe răng nanh bỏ ăn 4 ngày liền! Ca gây mê dã thú 220kg đòi hỏi tính toán liều lượng chuẩn tới từng miligam!',
      choices: [
        {
          id: 'precision_wildlife_op',
          label: 'Nhận lời ngay! Phối hợp nhóm chuyên gia gây mê hoàn thiện ca điều trị tủy răng nanh thần tốc trong 45 phút!',
          outcomes: [
            {
              text: 'Chú Hổ Trắng tỉnh dậy khỏe mạnh ăn ngon trở lại ngay chiều hôm đó! Bạn nhận thù lao chuyên gia +170 triệu ₫ và lên sóng National Geographic Việt Nam!',
              delta: { cash: 170_000_000, smarts: 8, fame: 18, karma: 20, happiness: 22 },
              promoteJob: true,
              jobPerformanceDelta: 28,
            },
          ],
        },
        {
          id: 'remote_consult_team',
          label: 'Hỗ trợ cố vấn phác đồ kháng sinh & liều mê từ xa cho đội bác sĩ tại Safari',
          outcomes: [
            {
              text: 'Ca mổ thành công tốt đẹp, Safari gửi thù lao cố vấn +50 triệu ₫!',
              delta: { cash: 50_000_000, smarts: 4, happiness: 12 },
              jobPerformanceDelta: 16,
            },
          ],
        },
      ],
    },
    {
      id: 'packB_vet_untested_vaccine',
      title: 'Đại lý thuốc thú y gạ nhập lô vắc-xin trôi nổi giá rẻ bằng 1/3 thị trường',
      category: 'career',
      contextBadge: '🐾 Tình huống Bác Sĩ Thú Y',
      prompt:
        'Một tay chào hàng gạ bán lô vắc-xin 7 bệnh xách tay không bảo quản lạnh chuẩn, hứa nếu nhập về tiêm cho thú cưng sẽ giúp phòng khám lãi gấp 3 lần!',
      choices: [
        {
          id: 'reject_certified_coldchain',
          label: 'Đuổi thẳng tay chào hàng: kiên quyết chỉ nhập vắc-xin chính ngạch có tem truy xuất chuỗi lạnh 100%!',
          outcomes: [
            {
              text: 'Chủ nuôi kiểm tra mã vạch thấy 100% chính hãng nên cực kỳ an tâm, lượng khách tiêm định kỳ tăng vọt!',
              delta: { karma: 20, happiness: 14 },
              jobPerformanceDelta: 20,
            },
          ],
        },
        {
          id: 'buy_cheap_batch',
          label: 'Nhập thử 1 lô rẻ tiền tiêm đại tăng biên lợi nhuận tháng này',
          outcomes: [
            {
              text: 'Vắc-xin mất tác dụng khiến nhiều bé cún nhiễm bệnh sau khi tiêm! Chủ nuôi kéo tới bóc phốt làm sập uy tín phòng khám!',
              delta: { karma: -24, fame: -18, happiness: -20 },
              jobPerformanceDelta: -26,
            },
          ],
        },
      ],
    },
    {
      id: 'packB_vet_tv_animal_planet',
      title: 'Kênh truyền hình mời quay series thực tế "Nhật Ký Bác Sĩ Thú Y"',
      category: 'career',
      contextBadge: '🐾 Tình huống Bác Sĩ Thú Y',
      prompt:
        'Đạo diễn truyền hình ấn tượng với phong thái dịu dàng yêu động vật của bạn và muốn đặt máy quay ghi lại 10 tập chữa bệnh cảm động tại phòng khám!',
      choices: [
        {
          id: 'film_animal_welfare_show',
          label: 'Đồng ý ngay với điều kiện tôn trọng tuyệt đối an toàn thú cưng và lồng ghép kiến thức chống bạo hành động vật!',
          outcomes: [
            {
              text: 'Chương trình đạt rating cực khủng! Bạn nhận thù lao +190 triệu ₫ và phong trào nhận nuôi chó mèo hoang lan rộng khắp cả nước!',
              delta: { cash: 190_000_000, fame: 22, karma: 22, happiness: 22 },
              salaryRaisePct: 16,
              jobPerformanceDelta: 26,
            },
          ],
        },
        {
          id: 'stay_quiet_clinic',
          label: 'Từ chối lịch sự để các bé cún mèo nhút nhát không bị căng thẳng trước ánh đèn máy quay',
          outcomes: [
            {
              text: 'Chủ nuôi cực kỳ yêu quý sự tinh tế đặt cảm xúc của thú cưng lên hàng đầu của bạn!',
              delta: { karma: 16, stress: -6, happiness: 14 },
              jobPerformanceDelta: 14,
            },
          ],
        },
      ],
    },
  ],

  // ======================== 25. FIREFIGHTER (+7 -> 8 total) ========================
  firefighter: [
    {
      id: 'packB_ff_9th_floor_child',
      title: 'Cháy lớn chung cư mini lúc 2 giờ sáng — một bé gái mắc kẹt ngoài ban công tầng 9!',
      category: 'career',
      contextBadge: '🚒 Tình huống PCCC & Cứu Hộ',
      prompt:
        'Khói đen cuồn cuộn bốc lên từ tầng gửi xe, xe thang bị vướng dây điện chỉ vươn tới tầng 7! Từ tầng 9, một em bé đang khóc gọi cứu giữa biển lửa nóng rát!',
      choices: [
        {
          id: 'rope_climb_carry_child',
          label: 'Đeo mặt nạ dưỡng khí, tung dây leo từ tầng 7 vượt biển khói bế gọn em bé trùm khăn ướt trượt dây an toàn xuống đất!',
          outcomes: [
            {
              text: 'Cả khu phố vỡ òa rơi nước mắt! Bạn được Chủ tịch nước tặng Huân chương Dũng cảm, thưởng nóng +140 triệu ₫ và thăng hàm vượt cấp!',
              delta: { cash: 140_000_000, karma: 30, fame: 24, health: -4, happiness: 24 },
              promoteJob: true,
              jobPerformanceDelta: 30,
            },
          ],
        },
        {
          id: 'cut_power_ladder_breach',
          label: 'Yêu cầu điện lực ngắt lưới khẩn cấp trong 60 giây rồi phóng xe thang kết hợp vòi rồng dập lửa mở đường tiếp cận',
          outcomes: [
            {
              text: 'Hiệp đồng bài bản cứu sống toàn bộ 14 cư dân tầng trên an toàn tuyệt đối (+85 triệu ₫)!',
              delta: { cash: 85_000_000, smarts: 6, karma: 24, fame: 14, happiness: 20 },
              jobPerformanceDelta: 24,
            },
          ],
        },
      ],
    },
    {
      id: 'packB_ff_chemical_warehouse',
      title: 'Nổ kho hóa chất khu công nghiệp — đám mây khói độc đang bay về phía trường tiểu học!',
      category: 'career',
      contextBadge: '🚒 Tình huống PCCC & Cứu Hộ',
      prompt:
        'Ngọn lửa bùng lên dữ dội tại kho dung môi công nghiệp dễ nổ thứ cấp! Gió đang thổi khói độc thẳng hướng trường học cách đó 500 mét! Chỉ huy {BOSS} hỏi phương án khống chế!',
      choices: [
        {
          id: 'foam_curtain_evacuate',
          label: 'Triển khai màn phun bọt hóa học (Foam) + tường nước dập khói độc đồng thời báo trường sơ tán ngược chiều gió ngay lập tức!',
          outcomes: [
            {
              text: 'Chặn đứng vụ nổ thứ cấp cứu trọn 600 học sinh và khu công nghiệp nghìn tỷ! Thưởng chiến công +120 triệu ₫!',
              delta: { cash: 120_000_000, smarts: 7, karma: 28, fame: 18, happiness: 22 },
              salaryRaisePct: 16,
              jobPerformanceDelta: 28,
            },
          ],
        },
        {
          id: 'water_spray_direct',
          label: 'Phun vòi rồng nước áp lực cao trực tiếp vào tâm đám cháy hóa chất',
          outcomes: [
            {
              text: 'Nước làm dung môi nổi lan rộng thêm mất 2 giờ mới dập tắt được! Rút kinh nghiệm sâu sắc về cháy hóa chất!',
              delta: { health: -8, stress: 12, happiness: -10 },
              jobPerformanceDelta: -14,
            },
          ],
        },
      ],
    },
    {
      id: 'packB_ff_sprinkler_bribe',
      title: 'Chủ xưởng karaoke lớn nhét 150 triệu xin ký nghiệm thu PCCC dù chưa lắp vòi phun tự động!',
      category: 'career',
      contextBadge: '🚒 Tình huống PCCC & Cứu Hộ',
      prompt:
        'Đi kiểm tra định kỳ an toàn PCCC, bạn phát hiện quán karaoke 5 tầng bịt kín lối thoát hiểm tầng 2 và hỏng bơm cứu hỏa! Chủ quán dúi 150 triệu ₫ xin bỏ qua để kịp khai trương!',
      choices: [
        {
          id: 'suspend_until_100pct_safe',
          label: 'Kiên quyết lập biên bản tạm đình chỉ ngay: "Một cái gật đầu ẩu có thể đánh đổi bằng hàng chục mạng người!"',
          outcomes: [
            {
              text: 'Chủ quán buộc phải lắp đủ thang thoát hiểm và hệ thống báo cháy chuẩn! 6 tháng sau xảy ra chập điện nhưng nhờ hệ thống mới mà mọi người thoát nạn 100%!',
              delta: { cash: 40_000_000, karma: 28, fame: 12, happiness: 20 },
              jobPerformanceDelta: 26,
            },
          ],
        },
        {
          id: 'take_150m_pass_cert',
          label: 'Nhận 150 triệu ₫ ký giấy đạt chuẩn cho qua lần kiểm tra này!',
          outcomes: [
            {
              weight: 1,
              text: 'Cầm gọn +150 triệu ₫ nhưng mỗi lần nghe tiếng còi xe cứu hỏa lại giật bắn mình!',
              delta: { cash: 150_000_000, karma: -32, stress: 16 },
            },
            {
              weight: 2,
              text: 'Đoàn kiểm tra liên ngành phát hiện sai phạm nghiêm trọng và biên bản ký khống của bạn! Tước quân tịch và lãnh án tù!',
              delta: { happiness: -35, karma: -32 },
              fireJob: true,
              prisonYears: 4,
              prisonReason: 'Nhận hối lộ ký nghiệm thu PCCC sai quy định gây nguy cơ cháy nổ nghiêm trọng',
            },
          ],
        },
      ],
    },
    {
      id: 'packB_ff_flash_flood_bus',
      title: 'Lũ quét cuốn trôi chiếc xe khách 30 chỗ mắc kẹt giữa dòng sông chảy xiết!',
      category: 'career',
      contextBadge: '🚒 Tình huống PCCC & Cứu Hộ',
      prompt:
        'Nước lũ đục ngầu dâng lên tận kính xe khách, 30 hành khách đang trèo lên nóc xe kêu cứu! Ca-nô máy bị đá ngầm cản không thể áp sát trực tiếp!',
      choices: [
        {
          id: 'zip_line_harness_rescue',
          label: 'Bắn súng phóng dây neo cáp thép qua bờ bên kia, đích thân đu dây ra nóc xe buộc đai an toàn đưa từng người vào bờ!',
          outcomes: [
            {
              text: 'Toàn bộ 30 hành khách cập bờ bình an chỉ 5 phút trước khi lũ cuốn phăng chiếc xe! Cả nước kính phục gọi bạn là Siêu Anh Hùng đời thực (+130 triệu ₫)!',
              delta: { cash: 130_000_000, health: 4, karma: 30, fame: 22, happiness: 24 },
              promoteJob: true,
              jobPerformanceDelta: 30,
            },
          ],
        },
        {
          id: 'inflatable_tether_boat',
          label: 'Dùng xuồng cao su buộc dây tời từ xe chuyên dụng trên bờ thả trôi có kiểm soát áp sát đón từng đợt 5 người',
          outcomes: [
            {
              text: 'Chiến thuật an toàn mẫu mực giải cứu 100% hành khách không ai bị thương (+70 triệu ₫)!',
              delta: { cash: 70_000_000, smarts: 6, karma: 24, happiness: 18 },
              jobPerformanceDelta: 24,
            },
          ],
        },
      ],
    },
    {
      id: 'packB_ff_trapped_rookie',
      title: 'Mái gỗ nhà kho đổ sập đè kẹt chiến sĩ trẻ {COWORKER} trong biển lửa!',
      category: 'career',
      contextBadge: '🚒 Tình huống PCCC & Cứu Hộ',
      prompt:
        'Trong lúc rút lui khỏi nhà xưởng đang cháy lớn, một xà gỗ rơi trúng chân đồng đội trẻ {COWORKER} trong khi bình khí thở của anh ấy chỉ còn 3 phút!',
      choices: [
        {
          id: 'share_air_lift_beam',
          label: 'Không bỏ đồng đội! Chia sẻ mặt nạ khí phụ, dùng kích thủy lực nâng xà gỗ dìu {COWORKER} thoát ra ngay trước khi mái sập hẳn!',
          outcomes: [
            {
              text: 'Tình đồng đội sống chết có nhau làm rưng rưng cả đơn vị! Bạn và {COWORKER} trở thành anh em kết nghĩa trọn đời (+80 triệu ₫ thưởng)!',
              delta: { cash: 80_000_000, karma: 28, health: -3, happiness: 22 },
              jobPerformanceDelta: 28,
            },
          ],
        },
        {
          id: 'call_rapid_intervention',
          label: 'Phát mã MAYDAY gọi ngay tổ Cứu hộ Tốc chiến (RIT) phun sương hạ nhiệt đồng bộ mở lối đưa cả hai ra an toàn',
          outcomes: [
            {
              text: 'Cả hai thoát hiểm an toàn tuyệt đối đúng chiến thuật đồng đội chuyên nghiệp!',
              delta: { smarts: 5, karma: 20, happiness: 18 },
              jobPerformanceDelta: 22,
            },
          ],
        },
      ],
    },
    {
      id: 'packB_ff_forest_peat_72h',
      title: 'Chiến dịch 72 giờ bám rừng dập cháy rừng tràm mùa khô khốc liệt!',
      category: 'career',
      contextBadge: '🚒 Tình huống PCCC & Cứu Hộ',
      prompt:
        'Nắng hạn kỷ lục làm hàng trăm hecta rừng đặc dụng bốc cháy ngầm dưới lớp than bùn! Đường xe cứu hỏa không vào tới, toàn đội phải hành quân bộ mang bơm di động xuyên đêm!',
      choices: [
        {
          id: 'dig_firebreak_trench',
          label: 'Đề xuất đào hào cắt băng cản lửa kết hợp bơm nước từ kênh dẫn xa khóa chặt vòng lửa không cho lan sang vườn quốc gia!',
          outcomes: [
            {
              text: 'Bảo vệ nguyên vẹn 5.000 hecta rừng nguyên sinh! Tỉnh ủy tặng Bằng khen Đặc biệt +90 triệu ₫!',
              delta: { cash: 90_000_000, smarts: 6, karma: 24, health: 3, happiness: 20 },
              salaryRaisePct: 14,
              jobPerformanceDelta: 26,
            },
          ],
        },
        {
          id: 'night_patrol_embers',
          label: 'Xung phong trực ca đêm dập sạch từng tàn than âm ỉ tránh gió thổi bùng cháy lại',
          outcomes: [
            {
              text: 'Đám cháy được khống chế triệt để 100%, cả đơn vị ăn mừng bằng bữa cơm dã chiến tuyệt ngon!',
              delta: { cash: 40_000_000, karma: 18, happiness: 16 },
              jobPerformanceDelta: 20,
            },
          ],
        },
      ],
    },
    {
      id: 'packB_ff_viral_soot_photo',
      title: 'Bức ảnh bạn mặt lấm lem khói đen ăn vội ổ bánh mì sau ca chữa cháy gây bão mạng!',
      category: 'career',
      contextBadge: '🚒 Tình huống PCCC & Cứu Hộ',
      prompt:
        'Sau 8 giờ vật lộn dập lửa cứu khu chợ đêm, một người dân chụp khoảnh khắc bạn ngồi bệt lề đường ăn vội ổ bánh mì lót dạ — bức ảnh chạm 2 triệu lượt thích chỉ sau 1 đêm!',
      choices: [
        {
          id: 'use_fame_teach_escape',
          label: 'Tận dụng sức lan tỏa quay chuỗi clip ngắn hướng dẫn miễn phí kỹ năng thoát hiểm nhà ống cho hàng triệu gia đình!',
          outcomes: [
            {
              text: 'Hàng triệu hộ dân tự trang bị mặt nạ chống khói & thang dây nhờ video của bạn! Nhận giải Người Truyền Cảm Hứng +75 triệu ₫!',
              delta: { cash: 75_000_000, fame: 22, karma: 26, happiness: 22 },
              jobPerformanceDelta: 24,
            },
          ],
        },
        {
          id: 'humble_credit_team',
          label: 'Khiêm tốn chia sẻ vinh quang cho toàn thể anh em đồng đội lính cứu hỏa thầm lặng',
          outcomes: [
            {
              text: 'Cả đội cực kỳ cảm phục tấm lòng của bạn, không khí đơn vị đoàn kết vững mạnh!',
              delta: { karma: 20, fame: 12, happiness: 16 },
              jobPerformanceDelta: 18,
            },
          ],
        },
      ],
    },
  ],

  // ======================== 26. PRIVATE DETECTIVE (+7 -> 8 total) ========================
  detective_private: [
    {
      id: 'packB_det_spouse_espionage',
      title: 'Theo dõi nghi vấn ngoại tình — bất ngờ phát hiện vụ Gián Điệp Công Nghiệp 50 tỷ!',
      category: 'career',
      contextBadge: '🕵️ Tình huống Thám Tử Tư',
      prompt:
        'Một nữ giám đốc thuê {JOB_TITLE} theo dõi chồng vì nghi ngoại tình ở khách sạn 5 sao! Qua ống kính tele, bạn sốc nặng khi thấy gã chồng không hề cặp bồ — mà đang lén bán bản thiết kế bí mật của công ty vợ cho đối thủ cạnh tranh!',
      choices: [
        {
          id: 'capture_hd_evidence_save_corp',
          label: 'Chụp trọn bộ ảnh HD & ghi lại thời điểm trao đổi USB, bàn giao ngay cho nữ giám đốc kịp chặn đứng hợp đồng rò rỉ!',
          outcomes: [
            {
              text: 'Bạn cứu công ty khách hàng khỏi thiệt hại 50 tỷ! Nữ giám đốc trả thưởng vượt gấp 5 lần hợp đồng: +280 triệu ₫ và thuê bạn làm Cố vấn An ninh dài hạn!',
              delta: { cash: 280_000_000, smarts: 8, karma: 20, fame: 12, happiness: 22 },
              promoteJob: true,
              jobPerformanceDelta: 30,
            },
          ],
        },
        {
          id: 'double_cross_fee',
          label: 'Nhắn riêng cho gã chồng gạ bán lại bộ ảnh giá 400 triệu ₫ để đổi lấy sự im lặng!',
          outcomes: [
            {
              weight: 1,
              text: 'Gã chồng sợ xanh mặt chồng đủ +400 triệu ₫ tiền mặt!',
              delta: { cash: 400_000_000, karma: -32 },
            },
            {
              weight: 2,
              text: 'Gã chồng báo ngược Công an bẫy bắt bạn tội tống tiền cưỡng đoạt tài sản!',
              delta: { happiness: -32, karma: -30 },
              fireJob: true,
              prisonYears: 3,
              prisonReason: 'Cưỡng đoạt tài sản bằng hình ảnh điều tra riêng tư',
            },
          ],
        },
      ],
    },
    {
      id: 'packB_det_missing_heiress',
      title: 'Truy tìm tung tích tiểu thư nhà giàu mất tích bí ẩn trên chuyến tàu đêm đi Sapa!',
      category: 'career',
      contextBadge: '🕵️ Tình huống Thám Tử Tư',
      prompt:
        'Gia đình một đại gia treo thưởng 250 triệu ₫ tìm cô con gái 19 tuổi đột ngột cắt đứt liên lạc 5 ngày sau khi lên tàu du lịch miền núi! Cảnh sát chưa thấy dấu hiệu bắt cóc nhưng gia đình cực kỳ lo lắng!',
      choices: [
        {
          id: 'trace_digital_homestay',
          label: 'Phân tích phản chiếu trong bức ảnh Instagram cuối cùng lần đúng tới một homestay hẻo lánh — hóa ra cô bé chỉ bỏ nhà đi vẽ tranh vì áp lực ép cưới!',
          outcomes: [
            {
              text: 'Bạn khéo léo đóng vai cầu nối giúp hai cha con thấu hiểu nhau! Gia đình vỡ òa hạnh phúc trao trọn +250 triệu ₫ tiền thưởng!',
              delta: { cash: 250_000_000, smarts: 8, karma: 24, fame: 14, happiness: 22 },
              salaryRaisePct: 16,
              jobPerformanceDelta: 28,
            },
          ],
        },
        {
          id: 'network_local_drivers',
          label: 'Phối hợp mạng lưới tài xế bản địa rà soát từng bến xe tìm thấy cô bé an toàn trong 48 giờ',
          outcomes: [
            {
              text: 'Tìm thấy nhanh gọn không ồn ào, nhận đủ thù lao +140 triệu ₫!',
              delta: { cash: 140_000_000, smarts: 5, karma: 16, happiness: 16 },
              jobPerformanceDelta: 20,
            },
          ],
        },
      ],
    },
    {
      id: 'packB_det_target_bribe_car',
      title: 'Mục tiêu phát hiện xe theo dõi của bạn, bước thẳng tới gõ kính gạ trả gấp đôi!',
      category: 'career',
      contextBadge: '🕵️ Tình huống Thám Tử Tư',
      prompt:
        'Đang ngồi mật phục trong xe hơi chụp ảnh một tay đối tác gian lận bảo hiểm thì hắn bất ngờ đi vòng ra sau, gõ kính xe mỉm cười đặt cọc 180 triệu ₫ gạ bạn viết báo cáo giả!',
      choices: [
        {
          id: 'record_bribe_finish_case',
          label: 'Bật sẵn camera hành trình quay trọn cảnh hắn hối lộ rồi cười nhạt: "Tiếc quá, bằng chứng vừa đủ 100% rồi!"',
          outcomes: [
            {
              text: 'Công ty bảo hiểm thắng trắng vụ gian lận hàng chục tỷ, thưởng nóng bạn +220 triệu ₫ và danh tiếng thám tử bất khả mua chuộc!',
              delta: { cash: 220_000_000, smarts: 7, karma: 22, happiness: 20 },
              jobPerformanceDelta: 28,
            },
          ],
        },
        {
          id: 'pretend_lost_tourist',
          label: 'Diễn sâu giả làm tài xế đợi khách sành sỏi khiến hắn tưởng nhận nhầm người rồi tiếp tục bám đuôi từ xa',
          outcomes: [
            {
              text: 'Màn cải trang siêu đỉnh thu thập đủ chứng cứ bàn giao sạch sẽ (+110 triệu ₫)!',
              delta: { cash: 110_000_000, smarts: 6, happiness: 15 },
              jobPerformanceDelta: 20,
            },
          ],
        },
      ],
    },
    {
      id: 'packB_det_20yr_coldcase_heirloom',
      title: 'Lật lại vụ mất trộm gia bảo 20 năm trước bất ngờ xuất hiện tại sàn đấu giá cổ vật!',
      category: 'career',
      contextBadge: '🕵️ Tình huống Thám Tử Tư',
      prompt:
        'Một cụ ông 80 tuổi tìm tới văn phòng bạn với bức ảnh cũ kỹ chiếc ấn ngọc gia truyền bị trộm 20 năm trước — nay nó sắp bị gõ búa bán cho đại gia nước ngoài sau 3 ngày nữa!',
      choices: [
        {
          id: 'prove_provenance_stop_auction',
          label: 'Lần theo dấu vết người ký gửi, đối chiếu vết sứt vi mô độc nhất trên bức ảnh cũ và phối hợp Công an chặn sàn đấu giá đúng phút chót!',
          outcomes: [
            {
              text: 'Chiếc ấn ngọc trở về với dòng tộc sau 2 thập kỷ! Cụ ông xúc động trao thưởng +200 triệu ₫ và truyền thông ca ngợi như Sherlock Holmes Việt Nam!',
              delta: { cash: 200_000_000, smarts: 9, karma: 26, fame: 18, happiness: 22 },
              promoteJob: true,
              jobPerformanceDelta: 28,
            },
          ],
        },
        {
          id: 'trace_seller_negotiate',
          label: 'Bí mật gặp người mua lại cổ vật trung gian chứng minh nguồn gốc trộm cắp để họ tự nguyện hoàn trả đổi tiền chuộc nhẹ',
          outcomes: [
            {
              text: 'Thu hồi êm đẹp bảo vật trong 48 giờ (+110 triệu ₫ thù lao)!',
              delta: { cash: 110_000_000, smarts: 6, karma: 18, happiness: 16 },
              jobPerformanceDelta: 20,
            },
          ],
        },
      ],
    },
    {
      id: 'packB_det_actress_blackmail',
      title: 'Kẻ tống tiền ẩn danh dọa tung ảnh riêng tư của nữ diễn viên nếu không nộp 1 tỷ!',
      category: 'career',
      contextBadge: '🕵️ Tình huống Thám Tử Tư',
      prompt:
        'Một nữ diễn viên nổi tiếng suy sụp thuê bạn âm thầm truy tìm gã tin tặc đang tống tiền mình mà không làm lộ chuyện ra báo chí! Bạn chỉ có 24 giờ trước hạn chót của hắn!',
      choices: [
        {
          id: 'honeypot_tracking_pixel',
          label: 'Cài bẫy đường link chuyển tiền giả chứa mã định vị IP & nhận dạng thiết bị — tóm gọn kẻ tống tiền hóa ra là... trợ lý cũ của cô!',
          outcomes: [
            {
              text: 'Xóa sạch dữ liệu trong máy kẻ thủ ác và bàn giao Công an xử lý êm thấm! Nữ diễn viên biết ơn trả thù lao +240 triệu ₫!',
              delta: { cash: 240_000_000, smarts: 8, karma: 22, happiness: 20 },
              salaryRaisePct: 16,
              jobPerformanceDelta: 28,
            },
          ],
        },
        {
          id: 'physical_drop_ambush',
          label: 'Gài hẹn giao tiền mặt giả tại quán cà phê rồi phục kích ghi hình bắt quả tang tại trận',
          outcomes: [
            {
              text: 'Hắn sập bẫy ngay lập tức! Thu hồi toàn bộ USB dữ liệu an toàn (+150 triệu ₫)!',
              delta: { cash: 150_000_000, smarts: 6, karma: 18, happiness: 16 },
              jobPerformanceDelta: 22,
            },
          ],
        },
      ],
    },
    {
      id: 'packB_det_loanshark_kidnap',
      title: 'Băng tín dụng đen giam lỏng con trai khách hàng ở nhà nghỉ vùng ven đòi 500 triệu!',
      category: 'career',
      contextBadge: '🕵️ Tình huống Thám Tử Tư',
      prompt:
        'Cậu con trai ham cá độ của khách hàng bị nhóm đòi nợ thuê giữ trái phép tại một nhà nghỉ bí mật. Bằng kỹ năng lần dấu camera giao thông, bạn là người đầu tiên tìm ra địa chỉ chính xác!',
      choices: [
        {
          id: 'coordinate_criminal_police',
          label: 'Tuyệt đối không hành động liều lĩnh một mình — gửi tọa độ chính xác phối hợp Cảnh sát Hình sự giải cứu con tin an toàn 100%!',
          outcomes: [
            {
              text: 'Đặc nhiệm ập vào giải cứu cậu bé bình an vô sự và bắt sạch ổ tín dụng đen! Gia đình cảm tạ +180 triệu ₫!',
              delta: { cash: 180_000_000, karma: 26, smarts: 6, fame: 14, happiness: 22 },
              jobPerformanceDelta: 26,
            },
          ],
        },
        {
          id: 'sneak_in_solo_hero',
          label: 'Giả làm nhân viên giao đồ ăn đột nhập định tự mình dẫn cậu bé trốn ra cửa sau!',
          outcomes: [
            {
              weight: 2,
              text: 'Pha hành động nghẹt thở như phim Hollywood đưa cậu bé thoát ngoạn mục (+220 triệu ₫)!',
              delta: { cash: 220_000_000, fame: 16, health: -4, happiness: 20 },
              jobPerformanceDelta: 24,
            },
            {
              weight: 1,
              text: 'Bị 4 tên côn đồ phát hiện vây đánh bầm dập may mà công an tới kịp!',
              delta: { health: -18, stress: 14, happiness: -10 },
            },
          ],
        },
      ],
    },
    {
      id: 'packB_det_police_offbooks',
      title: 'Trinh sát hình sự quen biết nhờ bạn hỗ trợ mật phục vụ án mất tích không thể công khai!',
      category: 'career',
      contextBadge: '🕵️ Tình huống Thám Tử Tư',
      prompt:
        'Một người bạn bên lực lượng công an cần một gương mặt dân sự không nằm trong sổ sách để tiếp cận quán bar ngầm thu thập manh mối về kẻ lừa đảo liên tỉnh!',
      choices: [
        {
          id: 'undercover_bar_intel',
          label: 'Đóng vai tay chơi lắm tiền vào quán bar làm quen moi ra lịch trình di chuyển của đối tượng chỉ trong 2 tiếng!',
          outcomes: [
            {
              text: 'Chuyên án phá thành công rực rỡ nhờ tin tình báo sắc bén của bạn! Nhận thưởng hợp tác +130 triệu ₫ và mối quan hệ cực chất!',
              delta: { cash: 130_000_000, smarts: 7, karma: 20, happiness: 18 },
              jobPerformanceDelta: 24,
            },
          ],
        },
        {
          id: 'osint_data_support',
          label: 'Ở hậu phương phân tích dữ liệu mở (OSINT) & sơ đồ quan hệ của nghi phạm cung cấp cho trinh sát',
          outcomes: [
            {
              text: 'Bản đồ quan hệ sắc nét chỉ đúng nơi ẩn náu trong 1 đêm (+80 triệu ₫)!',
              delta: { cash: 80_000_000, smarts: 6, karma: 14, happiness: 14 },
              jobPerformanceDelta: 18,
            },
          ],
        },
      ],
    },
  ],
};
