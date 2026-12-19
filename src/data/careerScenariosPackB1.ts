import { LifeEvent } from '../types/game';

/**
 * Pack B1: +49 Deep Occupational Scenarios for Career Tracks 14-20
 * (cyber_sec, plastic_surgeon, judge_prosecutor, architect, psychologist, journalist, pharmacist)
 * Elevates every track from 1 scenario -> 8 unique BitLife-style dilemmas!
 */
export const CAREER_SCENARIOS_PACK_B1: Record<string, Omit<LifeEvent, 'minAge' | 'maxAge'>[]> = {
  // ======================== 14. CYBERSECURITY (+7 -> 8 total) ========================
  cyber_sec: [
    {
      id: 'packB_cyb_hospital_ransom',
      title: 'Băng nhóm Ransomware mã hóa máy chủ Bệnh viện Trung ương đòi 50 BTC!',
      category: 'career',
      contextBadge: '🛡️ Tình huống An Ninh Mạng',
      prompt:
        'Lúc 3 giờ sáng, toàn bộ hệ thống bệnh án điện tử của bệnh viện tuyến đầu bị khóa sạch màn hình đỏ! Đội ứng cứu khẩn cấp mời {JOB_TITLE} giải mã ngược mã độc trong vòng 4 tiếng trước giờ mổ sáng!',
      choices: [
        {
          id: 'reverse_engineer_decryptor',
          label: 'Phân tích ngược thuật toán sinh khóa lỗi của mã độc trong Assembly để viết tool giải mã miễn phí!',
          outcomes: [
            {
              text: 'Bạn tìm ra lỗi sinh số ngẫu nhiên của hacker và cứu sống 100% hồ sơ bệnh nhân! Bộ Thông tin trao Bằng khen +160 triệu ₫ & thăng chức!',
              delta: { cash: 160_000_000, smarts: 8, karma: 26, fame: 16, happiness: 22 },
              promoteJob: true,
              jobPerformanceDelta: 30,
            },
          ],
        },
        {
          id: 'isolate_rebuild_clean',
          label: 'Cô lập sạch phân vùng mạng bị nhiễm, dựng cụm máy chủ dự phòng tạm thời cho kíp mổ kịp giờ',
          outcomes: [
            {
              text: 'Hệ thống cấp cứu hoạt động trở lại kịp lúc 6h sáng, không một bệnh nhân nào bị ảnh hưởng!',
              delta: { cash: 75_000_000, smarts: 5, karma: 18, happiness: 15 },
              jobPerformanceDelta: 22,
            },
          ],
        },
        {
          id: 'decline_sleep_first',
          label: 'Từ chối nhận ca khẩn vì không phải khách hàng trực tiếp của công ty mình',
          outcomes: [
            {
              text: 'Bạn ngủ ngon tới sáng nhưng hơi tiếc cơ hội ghi danh lịch sử giới bảo mật.',
              delta: { health: 4, stress: -6 },
            },
          ],
        },
      ],
    },
    {
      id: 'packB_cyb_2b_zeroday_broker',
      title: 'Tay môi giới Chợ Đen trả giá 2 tỷ ₫ mua lỗ hổng Zero-Day bạn vừa phát hiện!',
      category: 'career',
      contextBadge: '🛡️ Tình huống An Ninh Mạng',
      prompt:
        'Trong lúc nghiên cứu nhân hệ điều hành điện thoại, bạn tìm ra lỗ hổng chiếm quyền điều khiển từ xa cực hiếm! Một tay buôn vũ khí mạng nhắn tin mã hóa trả 2 tỷ ₫, trong khi hãng công nghệ trả Bug Bounty hợp pháp 450 triệu ₫!',
      choices: [
        {
          id: 'responsible_disclosure_450m',
          label: 'Báo cáo có trách nhiệm (Responsible Disclosure) cho hãng vá lỗi bảo vệ hàng tỷ người dùng, nhận +450 triệu ₫ tiền sạch!',
          outcomes: [
            {
              text: 'Tên bạn được vinh danh trên Đại sảnh Danh vọng Bảo mật toàn cầu! Tiền thưởng sạch +450 triệu ₫ về ví và Sếp {BOSS} tăng lương +20%!',
              delta: { cash: 450_000_000, smarts: 8, karma: 24, fame: 20, happiness: 22 },
              salaryRaisePct: 20,
              jobPerformanceDelta: 28,
            },
          ],
        },
        {
          id: 'publish_paper_blackhat',
          label: 'Chờ hãng vá xong rồi mang sang Hội nghị BlackHat Mỹ thuyết trình gây tiếng vang quốc tế',
          outcomes: [
            {
              text: 'Bài báo khoa học được trích dẫn toàn cầu, các tập đoàn lớn mời bạn làm cố vấn (+280 triệu ₫)!',
              delta: { cash: 280_000_000, smarts: 9, fame: 22, happiness: 18 },
              jobPerformanceDelta: 24,
            },
          ],
        },
        {
          id: 'sell_darkweb_2b',
          label: 'Bán lỗ hổng cho tay môi giới Chợ Đen qua ví ẩn danh ôm gọn 2 tỷ ₫!',
          outcomes: [
            {
              weight: 1,
              text: 'Ví nhận nóng +2 tỷ ₫ tiền mã hóa nhưng tháng sau báo đưa tin hàng triệu tài khoản bị tấn công bằng đúng lỗ hổng của bạn!',
              delta: { cash: 2_000_000_000, karma: -38, happiness: -6 },
            },
            {
              weight: 2,
              text: 'Tay môi giới hóa ra là bẫy truy quét tội phạm mạng quốc tế! Bạn bị bắt giữ và mất sạch sự nghiệp!',
              delta: { happiness: -35, karma: -32 },
              fireJob: true,
              prisonYears: 4,
              prisonReason: 'Mua bán công cụ khai thác lỗ hổng xâm nhập hệ thống trái phép',
            },
          ],
        },
      ],
    },
    {
      id: 'packB_cyb_physical_pentest',
      title: 'Diễn tập đột nhập vật lý (Red-Team) bị bảo vệ ngân hàng quật ngã khóa tay!',
      category: 'career',
      contextBadge: '🛡️ Tình huống An Ninh Mạng',
      prompt:
        'Bạn được ngân hàng thuê đóng giả thợ sửa điều hòa đột nhập phòng Server kiểm tra lỗ hổng an ninh vật lý. Đang cắm thiết bị kiểm thử thì 3 anh bảo vệ cao to ập vào quật ngã nghi là trộm!',
      choices: [
        {
          id: 'show_get_out_of_jail_letter',
          label: 'Giơ hai tay bình tĩnh đọc mã xác thực & xuất trình Thư Ủy Quyền Red-Team có chữ ký Tổng Giám đốc!',
          outcomes: [
            {
              text: 'Tổng Giám đốc xuống khen nức nở cả bạn lẫn đội bảo vệ! Bản báo cáo lỗ hổng giúp bạn nhận thưởng +95 triệu ₫!',
              delta: { cash: 95_000_000, smarts: 5, happiness: 16 },
              jobPerformanceDelta: 22,
            },
          ],
        },
        {
          id: 'social_engineer_escape',
          label: 'Dùng kỹ năng diễn xuất thuyết phục mượt mà như thợ thật xin đi gọi tổ trưởng rồi rút êm hoàn thành báo cáo!',
          outcomes: [
            {
              text: 'Màn nghệ thuật Social Engineering cấp độ phim điệp viên! Khách hàng tâm phục khẩu phục ký gia hạn hợp đồng 3 năm (+140 triệu ₫)!',
              delta: { cash: 140_000_000, smarts: 7, fame: 10, happiness: 18 },
              salaryRaisePct: 14,
              jobPerformanceDelta: 26,
            },
          ],
        },
        {
          id: 'wrestle_back_guards',
          label: 'Giằng co vùng chạy ra cửa thoát hiểm khiến còi báo động hú inh ỏi cả khu phố!',
          outcomes: [
            {
              text: 'Cảnh sát 113 kéo tới làm ầm ĩ cả buổi chiều, khách hàng chê quy trình thiếu chuyên nghiệp!',
              delta: { health: -6, stress: 12, happiness: -12 },
              jobPerformanceDelta: -16,
            },
          ],
        },
      ],
    },
    {
      id: 'packB_cyb_defi_bridge_120s',
      title: 'Cảnh báo Hacker đang rút ruột cầu nối sàn giao dịch số — chỉ còn 120 giây!',
      category: 'career',
      contextBadge: '🛡️ Tình huống An Ninh Mạng',
      prompt:
        'Hệ thống giám sát chuỗi khối reo còi báo động đỏ: một hợp đồng thông minh đối tác vừa bị khai thác rút mất 10 tỷ và kẻ tấn công sắp gửi giao dịch thứ 2 vét sạch 80 tỷ còn lại!',
      choices: [
        {
          id: 'front_run_whitehat_rescue',
          label: 'Chạy lệnh "Bắt trước Mũ Trắng" (White-hat Front-run) gom toàn bộ 80 tỷ vào ví an toàn rồi hoàn trả chủ sàn!',
          outcomes: [
            {
              text: 'Pha giải cứu 120 giây đi vào sách giáo khoa Web3! Sàn giao dịch trích thưởng 10% cứu hộ sạch +350 triệu ₫!',
              delta: { cash: 350_000_000, smarts: 8, karma: 22, fame: 20, happiness: 22 },
              promoteJob: true,
              jobPerformanceDelta: 30,
            },
          ],
        },
        {
          id: 'trigger_pause_multisig',
          label: 'Gọi điện khẩn đánh thức 3 quản trị viên kích hoạt nút Tạm Dừng khẩn cấp đóng băng cầu nối kịp giây thứ 115',
          outcomes: [
            {
              text: 'Chặn đứng giao dịch thứ 2 thành công! Đối tác cảm ơn rối rít thưởng nóng +120 triệu ₫!',
              delta: { cash: 120_000_000, smarts: 5, karma: 16, happiness: 16 },
              jobPerformanceDelta: 22,
            },
          ],
        },
      ],
    },
    {
      id: 'packB_cyb_cto_ignores_sqli',
      title: 'Giám đốc Công nghệ khách hàng phớt lờ báo cáo lỗ hổng nghiêm trọng để kịp lên sàn IPO!',
      category: 'career',
      contextBadge: '🛡️ Tình huống An Ninh Mạng',
      prompt:
        'Bạn kiểm toán bảo mật cho một ứng dụng tài chính chuẩn bị IPO và phát hiện lỗi SQL Injection làm lộ 5 triệu CCCD khách hàng — nhưng CTO bên họ năn nỉ bạn sửa báo cáo thành "An toàn" để khỏi hoãn ngày lên sàn!',
      choices: [
        {
          id: 'refuse_falsify_fix_together',
          label: 'Kiên quyết không ký giấy chứng nhận giả, đồng thời ở lại xuyên đêm giúp đội lập trình của họ vá triệt để 100%!',
          outcomes: [
            {
              text: 'Hệ thống sạch bóng lỗ hổng kịp ngày IPO! Chủ tịch tập đoàn kia biết chuyện liền thưởng đậm +180 triệu ₫ vì chữ Tín vàng của bạn!',
              delta: { cash: 180_000_000, karma: 22, smarts: 6, happiness: 18 },
              jobPerformanceDelta: 26,
            },
          ],
        },
        {
          id: 'sign_off_ignore_risk',
          label: 'Nhắm mắt ký nghiệm thu an toàn cho xong hợp đồng sớm lấy phí dịch vụ',
          outcomes: [
            {
              text: '2 tuần sau lên sàn, dữ liệu bị rao bán tràn lan! Công ty bạn bị kiện liên đới và bạn mất việc!',
              delta: { happiness: -24, karma: -22 },
              fireJob: true,
            },
          ],
        },
      ],
    },
    {
      id: 'packB_cyb_defcon_finals',
      title: 'Đội tuyển Việt Nam lọt Chung kết Thế giới cuộc thi CTF tại Las Vegas!',
      category: 'career',
      contextBadge: '🛡️ Tình huống An Ninh Mạng',
      prompt:
        'Đội bảo mật của bạn vượt qua 1.500 đội toàn cầu giành vé dự Chung kết CTF danh giá nhất hành tinh! Vòng cuối Attack-Defense căng thẳng suốt 48 giờ đối đầu các siêu hacker Mỹ, Nga, Hàn!',
      choices: [
        {
          id: 'lead_exploit_automation',
          label: 'Viết bộ script tự động vá dịch vụ & phản công trong 15 giây giúp đội bứt phá phút chót!',
          outcomes: [
            {
              text: 'Đội Việt Nam lọt Top 3 Thế giới gây chấn động giới an ninh mạng quốc tế! Bạn nhận thưởng +260 triệu ₫ và lương tăng vọt!',
              delta: { cash: 260_000_000, smarts: 9, fame: 20, happiness: 22 },
              salaryRaisePct: 22,
              jobPerformanceDelta: 28,
            },
          ],
        },
        {
          id: 'solid_defense_anchor',
          label: 'Đảm nhiệm chốt chặn phòng thủ giữ nguyên vẹn 100% cờ hệ thống suốt 48 tiếng',
          outcomes: [
            {
              text: 'Hệ thống của bạn là máy chủ duy nhất không bị xuyên thủng lần nào! Giải Phòng Thủ Xuất Sắc Nhất (+110 triệu ₫)!',
              delta: { cash: 110_000_000, smarts: 6, fame: 12, happiness: 16 },
              jobPerformanceDelta: 20,
            },
          ],
        },
      ],
    },
    {
      id: 'packB_cyb_apt_spearphish',
      title: 'Sếp {BOSS} suýt bấm vào file PDF giả mạo "Bảng Lương Thưởng Tết" chứa mã độc APT!',
      category: 'career',
      contextBadge: '🛡️ Tình huống An Ninh Mạng',
      prompt:
        'Hệ thống tường lửa báo động một email giả mạo cực tinh vi gửi riêng tới hộp thư của Sếp {BOSS} kèm tệp đính kèm chứa mã độc gián điệp công nghiệp tinh vi!',
      choices: [
        {
          id: 'quarantine_trace_c2',
          label: 'Chặn gỡ email từ xa trong tích tắc, thả file vào hộp cát (Sandbox) bóc tách toàn bộ máy chủ điều khiển kẻ tấn công!',
          outcomes: [
            {
              text: 'Sếp {BOSS} toát mồ hôi hột cảm ơn bạn cứu sạch bí mật kinh doanh công ty! Thưởng nóng +85 triệu ₫!',
              delta: { cash: 85_000_000, smarts: 6, happiness: 16 },
              jobPerformanceDelta: 24,
            },
          ],
        },
        {
          id: 'company_phishing_drill',
          label: 'Chặn mã độc rồi tổ chức buổi diễn tập chống lừa đảo cho toàn bộ nhân viên công ty',
          outcomes: [
            {
              text: 'Tỷ lệ nhân viên bấm link lạ giảm từ 35% xuống còn 1%! Ban Giám đốc khen ngợi nức nở!',
              delta: { cash: 45_000_000, karma: 12, smarts: 5, happiness: 14 },
              jobPerformanceDelta: 18,
            },
          ],
        },
      ],
    },
  ],

  // ======================== 15. PLASTIC SURGEON (+7 -> 8 total) ========================
  plastic_surgeon: [
    {
      id: 'packB_pls_secret_diva',
      title: 'Ngôi sao Hạng A cải trang tới gõ cửa xin chỉnh sửa nhan sắc lúc nửa đêm!',
      category: 'career',
      contextBadge: '✨ Tình huống Thẩm Mỹ',
      prompt:
        'Một nữ minh tinh hàng đầu đeo kính râm kín mít bí mật tìm gặp riêng {JOB_TITLE}, đề nghị trả gấp 3 lần giá niêm yết (+300 triệu ₫) với điều kiện giữ bí mật tuyệt đối 100% không ghi hồ sơ công khai!',
      choices: [
        {
          id: 'vip_nda_perfection',
          label: 'Ký thỏa thuận bảo mật chuẩn y khoa (NDA), thực hiện ca tinh chỉnh tự nhiên không tỳ vết!',
          outcomes: [
            {
              text: 'Nữ minh tinh đẹp rạng ngời tự nhiên như trời ban, âm thầm giới thiệu cả dàn nghệ sĩ hạng A sang đặt lịch chỗ bạn (+320 triệu ₫)!',
              delta: { cash: 320_000_000, fame: 12, smarts: 5, happiness: 20 },
              promoteJob: true,
              jobPerformanceDelta: 28,
            },
          ],
        },
        {
          id: 'advise_non_invasive',
          label: 'Tư vấn chân thành gương mặt cô đã quá hoàn hảo, chỉ cần chăm sóc trẻ hóa nhẹ nhàng không cần dao kéo',
          outcomes: [
            {
              text: 'Cô ấy cực kỳ cảm kích cái tâm không vẽ bệnh móc túi của bạn, mời bạn làm cố vấn sắc đẹp riêng (+140 triệu ₫)!',
              delta: { cash: 140_000_000, karma: 18, happiness: 16 },
              jobPerformanceDelta: 20,
            },
          ],
        },
        {
          id: 'leak_photo_tabloid',
          label: 'Lén bán ảnh camera hành lang cho trang tin lá cải kiếm thêm 100 triệu ₫!',
          outcomes: [
            {
              text: 'Vi phạm nghiêm trọng bảo mật bệnh nhân! Bị kiện bồi thường danh dự 400 triệu ₫ và mất sạch uy tín nghề!',
              delta: { cash: -400_000_000, fame: -30, karma: -30, happiness: -28 },
              fireJob: true,
            },
          ],
        },
      ],
    },
    {
      id: 'packB_pls_botched_rescue',
      title: 'Cô gái trẻ bị biến chứng hoại tử mũi do làm đẹp giá rẻ tại Spa chui cầu cứu!',
      category: 'career',
      contextBadge: '✨ Tình huống Thẩm Mỹ',
      prompt:
        'Một cô gái làm công nhân khóc nức nở bước vào phòng khám với chiếc mũi sưng tím hoại tử nặng vì tin quảng cáo tiêm filler 999k. Em chỉ còn đúng 5 triệu ₫ trong túi nhưng ca mổ tái tạo rất phức tạp!',
      choices: [
        {
          id: 'free_reconstructive_surgery',
          label: 'Miễn phí 100% chi phí ca mổ tái tạo bằng sụn tự thân suốt 5 tiếng để trả lại gương mặt & tương lai cho em!',
          outcomes: [
            {
              text: 'Ca mổ tái tạo đẹp như kỳ tích! Đài truyền hình làm phóng sự tôn vinh "Bàn tay vàng nhân ái", khách đặt lịch kín cả năm!',
              delta: { cash: 180_000_000, karma: 30, fame: 22, happiness: 24 },
              salaryRaisePct: 18,
              jobPerformanceDelta: 30,
            },
          ],
        },
        {
          id: 'installment_care_plan',
          label: 'Hỗ trợ giảm 70% viện phí và cho trả góp dần khi khỏi hẳn để em giữ lòng tự trọng',
          outcomes: [
            {
              text: 'Em hồi phục ngoạn mục và gửi lá thư cảm ơn khiến cả phòng khám rưng rưng xúc động!',
              delta: { karma: 22, happiness: 18 },
              jobPerformanceDelta: 20,
            },
          ],
        },
        {
          id: 'turn_away_too_risky',
          label: 'Từ chối nhận ca biến chứng khó vì sợ lỡ xấu sẽ ảnh hưởng đánh giá 5 sao của viện',
          outcomes: [
            {
              text: 'Tránh được rủi ro chuyên môn nhưng hình ảnh cô gái bật khóc ám ảnh bạn nhiều ngày.',
              delta: { karma: -12, happiness: -10 },
            },
          ],
        },
      ],
    },
    {
      id: 'packB_pls_ghost_license',
      title: 'Thẩm mỹ viện chui gạ thuê tên bằng bác sĩ của bạn giá 400 triệu/tháng ngồi chơi!',
      category: 'career',
      contextBadge: '✨ Tình huống Thẩm Mỹ',
      prompt:
        'Một chuỗi spa không phép tìm gặp bạn đề nghị trả 400 triệu/tháng chỉ để mượn chứng chỉ hành nghề của bạn treo ngoài sảnh, còn nhân viên tay ngang của họ sẽ tự cầm dao mổ!',
      choices: [
        {
          id: 'refuse_report_illegal_spa',
          label: 'Từ chối thẳng thừng và báo ngay Thanh tra Sở Y tế chặn đứng mối họa cho người tiêu dùng!',
          outcomes: [
            {
              text: 'Chuỗi spa chui bị đình chỉ kịp thời trước khi gây tai biến! Sở Y tế tuyên dương tinh thần bảo vệ y đức của bạn!',
              delta: { karma: 24, fame: 10, happiness: 16 },
              jobPerformanceDelta: 18,
            },
          ],
        },
        {
          id: 'rent_license_400m',
          label: 'Cho mượn tên bằng vài tháng kiếm nhanh 400 triệu ₫ rồi rút!',
          outcomes: [
            {
              weight: 1,
              text: 'Ngồi không thu 400 triệu ₫ nhưng tim đập chân run mỗi lần điện thoại đổ chuông!',
              delta: { cash: 400_000_000, karma: -32, stress: 18 },
            },
            {
              weight: 2,
              text: 'Khách hàng bên đó bị sốc phản vệ nguy kịch! Bạn bị tước chứng chỉ hành nghề vĩnh viễn và truy tố liên đới!',
              delta: { happiness: -35, karma: -30 },
              fireJob: true,
              prisonYears: 3,
              prisonReason: 'Cho thuê chứng chỉ hành nghề y gây hậu quả nghiêm trọng',
            },
          ],
        },
      ],
    },
    {
      id: 'packB_pls_anesthesia_shock',
      title: 'Khách hàng đột ngột sốc phản vệ thuốc gây mê ngay giữa ca phẫu thuật!',
      category: 'career',
      contextBadge: '✨ Tình huống Thẩm Mỹ',
      prompt:
        'Đang thực hiện ca phẫu thuật tạo hình thì máy monitor réo còi liên hồi: huyết áp khách tụt dốc không phanh, nhịp tim rối loạn do dị ứng cơ địa cực hiếm!',
      choices: [
        {
          id: 'adrenaline_protocol_save',
          label: 'Dừng dao mổ ngay tức khắc, tiêm Adrenaline chuẩn phác đồ hồi sức cấp cứu giữ vững sinh hiệu!',
          outcomes: [
            {
              text: 'Phản xạ y khoa mẫu mực kéo bệnh nhân thoát cửa tử trong 90 giây! Gia đình khách quỳ xuống cảm tạ và tin tưởng tuyệt đối!',
              delta: { cash: 90_000_000, smarts: 7, karma: 22, happiness: 18 },
              jobPerformanceDelta: 26,
            },
          ],
        },
        {
          id: 'call_icu_ambulance',
          label: 'Vừa cấp cứu tại chỗ vừa kích hoạt xe cấp cứu liên viện chuyển thẳng hồi sức trung ương đúng quy trình vàng',
          outcomes: [
            {
              text: 'Khách hàng qua cơn nguy kịch an toàn, cơ quan quản lý đánh giá cao quy trình xử lý sự cố chuẩn chỉ!',
              delta: { smarts: 5, karma: 16, happiness: 12 },
              jobPerformanceDelta: 18,
            },
          ],
        },
      ],
    },
    {
      id: 'packB_pls_korean_summit',
      title: 'Hội nghị Thẩm mỹ Quốc tế Gangnam (Hàn Quốc) mời trình diễn kỹ thuật mới!',
      category: 'career',
      contextBadge: '✨ Tình huống Thẩm Mỹ',
      prompt:
        'Hiệp hội Phẫu thuật Tạo hình Hàn Quốc ấn tượng với kỹ thuật khâu vi phẫu không để lại sẹo của bạn và mời sang Seoul báo cáo trực tiếp trước 1.000 bác sĩ châu Á!',
      choices: [
        {
          id: 'present_scarless_tech',
          label: 'Nhận lời mang kỹ thuật vi phẫu Việt Nam tỏa sáng tại kinh đô làm đẹp Gangnam!',
          outcomes: [
            {
              text: 'Cả hội trường Seoul đứng dậy vỗ tay! Bạn ký hợp đồng chuyển giao kỹ thuật thu +280 triệu ₫ và danh tiếng vươn tầm quốc tế!',
              delta: { cash: 280_000_000, smarts: 8, fame: 22, happiness: 22 },
              promoteJob: true,
              salaryRaisePct: 20,
              jobPerformanceDelta: 28,
            },
          ],
        },
        {
          id: 'publish_video_paper',
          label: 'Gửi bài nghiên cứu kèm video phân tích giải phẫu chi tiết tham dự trực tuyến để không gián đoạn lịch bệnh nhân trong nước',
          outcomes: [
            {
              text: 'Bài báo được đăng trên tạp chí thẩm mỹ uy tín, thêm nhiều khách quốc tế bay sang Việt Nam tìm bạn (+120 triệu ₫)!',
              delta: { cash: 120_000_000, smarts: 6, fame: 12, happiness: 14 },
              jobPerformanceDelta: 18,
            },
          ],
        },
      ],
    },
    {
      id: 'packB_pls_extreme_addict',
      title: 'Khách hàng nghiện dao kéo đòi sửa mũi lần thứ 8 dù mô da đã mỏng như tờ giấy!',
      category: 'career',
      contextBadge: '✨ Tình huống Thẩm Mỹ',
      prompt:
        'Một vị khách giàu có đặt thẳng 200 triệu ₫ lên bàn đòi nâng sống mũi cao vút kiểu búp bê dù đã trải qua 7 lần phẫu thuật trước đó ở nơi khác và mô sụn đã kiệt quệ!',
      choices: [
        {
          id: 'refuse_recommend_therapy',
          label: 'Kiên quyết từ chối mổ thêm, phân tích nguy cơ thủng da và nhẹ nhàng khuyên khách tìm chuyên gia tâm lý tự tin hơn!',
          outcomes: [
            {
              text: 'Một năm sau vị khách quay lại tặng bó hoa lớn cảm ơn bạn đã cứu gương mặt họ khỏi biến dạng!',
              delta: { karma: 22, smarts: 4, happiness: 16 },
              jobPerformanceDelta: 18,
            },
          ],
        },
        {
          id: 'do_8th_surgery_200m',
          label: 'Khách chịu ký giấy miễn trừ trách nhiệm là mổ luôn thu 200 triệu ₫!',
          outcomes: [
            {
              text: '2 tuần sau mũi khách bị lộ sụn biến dạng, họ đăng bài khóc lóc khắp mạng xã hội kéo tụt uy tín bệnh viện!',
              delta: { cash: 200_000_000, fame: -22, karma: -22, happiness: -16 },
              jobPerformanceDelta: -24,
            },
          ],
        },
      ],
    },
    {
      id: 'packB_pls_viral_glowup',
      title: 'Ca phẫu thuật hàm móm bẩm sinh lột xác ngoạn mục lên xu hướng 15 triệu view!',
      category: 'career',
      contextBadge: '✨ Tình huống Thẩm Mỹ',
      prompt:
        'Chàng trai từng tự ti suốt 25 năm vì dị tật hàm mặt nay đẹp trai như tài tử sau ca đại phẫu của bạn! Anh ấy xin phép đăng hành trình lột xác gắn tên bạn lên TikTok!',
      choices: [
        {
          id: 'co_create_educational',
          label: 'Đồng ý và quay thêm clip giải thích khoa học về phục hồi chức năng ăn nhai chuẩn y khoa!',
          outcomes: [
            {
              text: 'Hàng nghìn người có hoàn cảnh tương tự tìm thấy hy vọng mới! Lịch khám của bạn kín đặc suốt 6 tháng, thu nhập tăng vọt (+210 triệu ₫)!',
              delta: { cash: 210_000_000, fame: 20, karma: 18, happiness: 20 },
              salaryRaisePct: 16,
              jobPerformanceDelta: 26,
            },
          ],
        },
        {
          id: 'keep_low_profile',
          label: 'Chúc mừng anh ấy nhưng xin giữ kín tên bác sĩ để tập trung làm chuyên môn yên tĩnh',
          outcomes: [
            {
              text: 'Sự khiêm tốn càng khiến giới y khoa nể phục bàn tay tài hoa của bạn!',
              delta: { karma: 14, stress: -6, happiness: 12 },
              jobPerformanceDelta: 14,
            },
          ],
        },
      ],
    },
  ],

  // ======================== 16. JUDGE / PROSECUTOR (+7 -> 8 total) ========================
  judge_prosecutor: [
    {
      id: 'packB_jdg_5b_bribe_key',
      title: 'Luật sư của trùm đại án kinh tế lén gửi chiếc chìa khóa biệt thự 5 tỷ trước ngày tuyên án!',
      category: 'career',
      contextBadge: '🏛️ Tình huống Tòa Án',
      prompt:
        'Đêm trước phiên nghị án vụ tham ô trăm tỷ, một hộp trà quý được gửi tới cổng nhà bạn ({JOB_TITLE}) — bên dưới lớp trà là sổ đỏ biệt thự biển trị giá 5 tỷ ₫ kèm mẩu giấy xin giảm án cho bị cáo đầu vụ!',
      choices: [
        {
          id: 'seize_bribe_add_charge',
          label: 'Lập tức niêm phong tang vật bàn giao Cơ quan Điều tra và khởi tố bổ sung tội Đưa hối lộ ngay tại phiên tòa!',
          outcomes: [
            {
              text: 'Bản án nghiêm minh làm nức lòng nhân dân cả nước! Chánh án Tối cao biểu dương tấm gương "Phụng công thủ pháp" và thăng chức đặc cách cho bạn!',
              delta: { cash: 120_000_000, karma: 30, fame: 22, happiness: 22 },
              promoteJob: true,
              jobPerformanceDelta: 30,
            },
          ],
        },
        {
          id: 'return_recuse_strict',
          label: 'Trả thẳng hộp quà qua đường công văn cảnh cáo và vẫn tuyên đúng khung hình phạt nghiêm khắc nhất',
          outcomes: [
            {
              text: 'Công lý được thực thi trọn vẹn không một vết gợn!',
              delta: { karma: 22, happiness: 16 },
              jobPerformanceDelta: 22,
            },
          ],
        },
        {
          id: 'pocket_villa_reduce',
          label: 'Nhận căn biệt thự 5 tỷ rồi vận dụng tình tiết giảm nhẹ cho bị cáo hưởng án treo!',
          outcomes: [
            {
              weight: 1,
              text: 'Bạn giàu lên thêm +5 tỷ ₫ nhưng dư luận phẫn nộ tột độ với bản án khó hiểu!',
              delta: { cash: 5_000_000_000, fame: -22, karma: -40 },
            },
            {
              weight: 2,
              text: 'Cơ quan Điều tra VKSND Tối cao bắt quả tang hành vi nhận hối lộ! Mất sạch sự nghiệp và lãnh án tù nghiêm khắc!',
              delta: { happiness: -40, karma: -35 },
              fireJob: true,
              prisonYears: 6,
              prisonReason: 'Nhận hối lộ làm sai lệch bản án khi thi hành công vụ',
            },
          ],
        },
      ],
    },
    {
      id: 'packB_jdg_mob_outrage_weak_proof',
      title: 'Dư luận mạng sôi sục đòi tử hình bị cáo dù chứng cứ pháp y còn điểm mâu thuẫn!',
      category: 'career',
      contextBadge: '🏛️ Tình huống Tòa Án',
      prompt:
        'Vụ án gây rúng động mạng xã hội khiến hàng trăm nghìn người đòi tuyên án kịch khung ngay hôm nay — nhưng soi kỹ hồ sơ bút lục, bạn phát hiện mẫu ADN hiện trường chưa khớp hoàn toàn với bị cáo!',
      choices: [
        {
          id: 'return_reinvestigate_truth',
          label: 'Dũng cảm trả hồ sơ yêu cầu điều tra bổ sung làm rõ bằng được mẫu ADN bất chấp áp lực dư luận!',
          outcomes: [
            {
              text: 'Điều tra bổ sung tóm đúng hung thủ thật sự và giải oan cho một người vô tội! Bạn được tôn vinh là Bao Công thời hiện đại!',
              delta: { cash: 95_000_000, smarts: 8, karma: 30, fame: 22, happiness: 24 },
              salaryRaisePct: 18,
              jobPerformanceDelta: 30,
            },
          ],
        },
        {
          id: 'summon_forensic_experts',
          label: 'Triệu tập hội đồng giám định pháp y độc lập đối chất công khai ngay tại tòa',
          outcomes: [
            {
              text: 'Sự thật khách quan sáng tỏ trước ống kính báo chí, củng cố niềm tin tuyệt đối vào nền tư pháp!',
              delta: { smarts: 6, karma: 22, happiness: 18 },
              jobPerformanceDelta: 24,
            },
          ],
        },
        {
          id: 'bow_to_crowd_convict',
          label: 'Tuyên án nặng ngay cho chiều lòng mạng xã hội đỡ rắc rối kéo dài',
          outcomes: [
            {
              text: '2 năm sau hung thủ thật ra đầu thú! Án oan bị hủy và bạn chịu kỷ luật nặng nề!',
              delta: { karma: -30, happiness: -26 },
              jobPerformanceDelta: -30,
            },
          ],
        },
      ],
    },
    {
      id: 'packB_jdg_mafia_threat',
      title: 'Băng nhóm giang hồ gửi vòng hoa đe dọa trước phiên xử trùm ma túy!',
      category: 'career',
      contextBadge: '🏛️ Tình huống Tòa Án',
      prompt:
        'Trước ngày xét xử đại án ma túy xuyên biên giới, một chiếc xe lạ ném bức thư đe dọa vào sân nhà bạn nhằm ép bạn xin rút khỏi Hội đồng Xét xử!',
      choices: [
        {
          id: 'police_protection_preside',
          label: 'Đề nghị Công an bảo vệ an toàn gia đình rồi hiên ngang bước vào phòng xử tuyên án nghiêm minh nhất!',
          outcomes: [
            {
              text: 'Cả ổ nhóm đe dọa bị tóm gọn trong đêm và bản án thép giáng xuống trùm ma túy! Bạn được trao Huân chương Dũng cảm!',
              delta: { cash: 110_000_000, karma: 26, fame: 18, happiness: 20 },
              promoteJob: true,
              jobPerformanceDelta: 28,
            },
          ],
        },
        {
          id: 'coordinate_secure_court',
          label: 'Đề xuất chuyển địa điểm xét xử sang phòng xử án an ninh cấp độ đặc biệt để bảo vệ toàn bộ nhân chứng',
          outcomes: [
            {
              text: 'Phiên tòa diễn ra an toàn tuyệt đối 100%, bản án có hiệu lực răn đe cực mạnh!',
              delta: { smarts: 5, karma: 18, happiness: 14 },
              jobPerformanceDelta: 20,
            },
          ],
        },
      ],
    },
    {
      id: 'packB_jdg_ai_copyright_precedent',
      title: 'Vụ kiện lịch sử đầu tiên về Bản quyền Trí tuệ nhân tạo (AI) tại Việt Nam!',
      category: 'career',
      contextBadge: '🏛️ Tình huống Tòa Án',
      prompt:
        'Một họa sĩ kiện công ty công nghệ dùng 10.000 bức tranh của mình huấn luyện mô hình AI thương mại — luật hiện hành chưa có tiền lệ rõ ràng, cả giới công nghệ lẫn nghệ thuật đang nín thở chờ phán quyết của bạn!',
      choices: [
        {
          id: 'landmark_balanced_ruling',
          label: 'Nghiên cứu luật quốc tế, viết bản án mẫu cân bằng bảo vệ quyền tác giả gốc đồng thời mở hành lang sáng tạo AI hợp pháp!',
          outcomes: [
            {
              text: 'Phán quyết của bạn được chọn làm Án lệ Quốc gia và được giảng dạy tại mọi trường Đại học Luật!',
              delta: { cash: 90_000_000, smarts: 10, fame: 20, karma: 18, happiness: 22 },
              salaryRaisePct: 16,
              jobPerformanceDelta: 28,
            },
          ],
        },
        {
          id: 'mediate_licensing_pool',
          label: 'Thuyết phục hai bên hòa giải thành công lập Quỹ Chia Sẻ Doanh Thu Bản Quyền AI đầu tiên',
          outcomes: [
            {
              text: 'Hòa giải thành công vang dội khiến cả giới họa sĩ lẫn startup AI đều khen ngợi!',
              delta: { smarts: 7, karma: 16, happiness: 16 },
              jobPerformanceDelta: 22,
            },
          ],
        },
      ],
    },
    {
      id: 'packB_jdg_mega_fraud_trial',
      title: 'Chủ tọa phiên tòa Đại án Tài chính với 40.000 bị hại và 6 tấn hồ sơ!',
      category: 'career',
      contextBadge: '🏛️ Tình huống Tòa Án',
      prompt:
        'Bạn được tín nhiệm phân công xử lý siêu đại án trái phiếu với hàng chục nghìn nhà đầu tư mất trắng đang trông chờ thu hồi tài sản! Áp lực công việc khổng lồ kéo dài nhiều tháng liền!',
      choices: [
        {
          id: 'digitize_asset_recovery',
          label: 'Số hóa toàn bộ hồ sơ, tập trung truy vết thu hồi tối đa tài sản chìm giúp chi trả lại 85% tiền cho người dân!',
          outcomes: [
            {
              text: 'Kỳ tích thu hồi tài sản lớn nhất lịch sử tố tụng! Hàng vạn gia đình giữ lại được mái ấm và bạn nhận thưởng đặc biệt (+140 triệu ₫)!',
              delta: { cash: 140_000_000, smarts: 8, karma: 28, fame: 20, stress: 12, happiness: 22 },
              promoteJob: true,
              jobPerformanceDelta: 30,
            },
          ],
        },
        {
          id: 'split_phases_orderly',
          label: 'Chia rõ từng giai đoạn xét xử chặt chẽ đảm bảo quyền bào chữa của 120 luật sư đúng từng phút',
          outcomes: [
            {
              text: 'Phiên tòa lớn nhất thập kỷ diễn ra trật tự, thuyết phục và không một sai sót tố tụng nào!',
              delta: { cash: 65_000_000, smarts: 6, karma: 18, happiness: 16 },
              jobPerformanceDelta: 22,
            },
          ],
        },
      ],
    },
    {
      id: 'packB_jdg_colleague_delay',
      title: 'Đồng nghiệp nhờ "ngâm" hồ sơ kháng cáo thêm 6 tháng để doanh nghiệp quen kịp tẩu tán tài sản',
      category: 'career',
      contextBadge: '🏛️ Tình huống Tòa Án',
      prompt:
        'Đồng nghiệp {COWORKER} ghé phòng trà rỉ tai nhờ bạn cố tình trì hoãn lịch mở phiên phúc thẩm một vụ tranh chấp thương mại để bên thua kiện kịp chuyển nhượng đất!',
      choices: [
        {
          id: 'expedite_freeze_assets',
          label: 'Từ chối thẳng thừng và ký ngay quyết định áp dụng biện pháp khẩn cấp phong tỏa tài sản đúng hạn luật định!',
          outcomes: [
            {
              text: 'Chặn đứng âm mưu tẩu tán tài sản 30 tỷ! Chánh án {BOSS} ghi nhận bản lĩnh liêm chính tuyệt đối của bạn!',
              delta: { karma: 24, happiness: 16, smarts: 4 },
              jobPerformanceDelta: 24,
            },
          ],
        },
        {
          id: 'delay_for_favor',
          label: 'Nể tình đồng nghiệp đẩy lùi lịch xử lại nửa năm',
          outcomes: [
            {
              text: 'Đương sự khiếu nại lên Tòa án Cấp cao vì quá hạn xét xử! Bạn bị kiểm điểm hạ bậc thi đua!',
              delta: { karma: -18, happiness: -16 },
              jobPerformanceDelta: -22,
            },
          ],
        },
      ],
    },
    {
      id: 'packB_jdg_witness_recants',
      title: 'Nhân chứng run rẩy bất ngờ phản cung giữa phòng xử án!',
      category: 'career',
      contextBadge: '🏛️ Tình huống Tòa Án',
      prompt:
        'Đang thẩm vấn công khai thì nhân chứng quan trọng nhìn về phía hàng ghế khán giả rồi đột ngột run giọng phủ nhận toàn bộ lời khai trước đó tại cơ quan điều tra!',
      choices: [
        {
          id: 'clear_gallery_protect_witness',
          label: 'Tinh mắt phát hiện kẻ lạ mặt đang ra dấu đe dọa ở hàng ghế sau — lập tức ra lệnh cảnh sát tư pháp cách ly bảo vệ nhân chứng!',
          outcomes: [
            {
              text: 'Được đảm bảo an toàn, nhân chứng bật khóc khai toàn bộ sự thật giúp khép kín hồ sơ vụ án xuất sắc!',
              delta: { smarts: 7, karma: 22, fame: 12, happiness: 18 },
              jobPerformanceDelta: 26,
            },
          ],
        },
        {
          id: 'cross_check_physical_docs',
          label: 'Đọc đối chiếu từng biên bản ghi âm, ghi hình có kiểm sát viên chứng kiến để giữ vững tính khách quan',
          outcomes: [
            {
              text: 'Lập luận sắc bén không thể bác bỏ giúp Hội đồng Xét xử ra phán quyết cực kỳ thuyết phục!',
              delta: { smarts: 5, karma: 14, happiness: 14 },
              jobPerformanceDelta: 18,
            },
          ],
        },
      ],
    },
  ],

  // ======================== 17. ARCHITECT (+7 -> 8 total) ========================
  architect: [
    {
      id: 'packB_arc_cheap_rebar',
      title: 'Bắt quả tang nhà thầu lén tráo thép chịu lực loại 2 để rút ruột 2 tỷ công trình!',
      category: 'career',
      contextBadge: '📐 Tình huống Kiến Trúc Sư',
      prompt:
        'Đi giám sát tác giả đột xuất tại công trình tòa nhà 25 tầng bạn thiết kế, bạn phát hiện nhà thầu tự ý giảm đường kính thép cột trụ! Tên chỉ huy trưởng dúi ngay 250 triệu ₫ xin bạn ký nghiệm thu bỏ qua!',
      choices: [
        {
          id: 'halt_pour_force_replace',
          label: 'Tuýt còi đình chỉ đổ bê tông ngay lập tức, báo Chủ đầu tư buộc tháo dỡ thay đủ 100% thép chuẩn thiết kế!',
          outcomes: [
            {
              text: 'Chủ đầu tư kinh hãi trước trò rút ruột, sa thải nhà thầu gian dối và thưởng nóng cho bạn +180 triệu ₫ cùng hợp đồng thiết kế dự án kế tiếp!',
              delta: { cash: 180_000_000, karma: 26, fame: 14, happiness: 20 },
              promoteJob: true,
              jobPerformanceDelta: 28,
            },
          ],
        },
        {
          id: 'sign_take_250m',
          label: 'Tặc lưỡi hệ số an toàn vẫn còn dư, nhận 250 triệu ₫ ký nháy cho xong nhanh!',
          outcomes: [
            {
              weight: 1,
              text: 'Bỏ túi +250 triệu ₫ nhưng mỗi mùa mưa bão lại thấp thỏm nhìn về phía tòa nhà đó!',
              delta: { cash: 250_000_000, karma: -32, stress: 16 },
            },
            {
              weight: 2,
              text: 'Thanh tra Xây dựng khoan lõi kiểm định phát hiện thiếu thép! Bạn bị thu hồi chứng chỉ hành nghề và truy cứu!',
              delta: { happiness: -32, karma: -28 },
              fireJob: true,
              prisonYears: 3,
              prisonReason: 'Thông đồng nghiệm thu công trình sai tiêu chuẩn an toàn kết cấu',
            },
          ],
        },
      ],
    },
    {
      id: 'packB_arc_cliff_glass_villa',
      title: 'Tỷ phú đặt thiết kế Biệt thự Kính vươn ra vách đá biển dài 15 mét "bất chấp vật lý"!',
      category: 'career',
      contextBadge: '📐 Tình huống Kiến Trúc Sư',
      prompt:
        'Một đại gia muốn xây ngôi biệt thự siêu tưởng treo lơ lửng trên vách núi hướng biển tuyệt đẹp, ngân sách không giới hạn — nhưng gió bão cấp 14 ở vùng biển đó cực kỳ khắc nghiệt!',
      choices: [
        {
          id: 'aerodynamic_cantilever_masterpiece',
          label: 'Phối hợp kỹ sư kết cấu tạo hệ dầm dự ứng lực khí động học neo sâu vào đá gốc vừa đẹp ngoạn mục vừa chịu bão cấp 15!',
          outcomes: [
            {
              text: 'Công trình lên trang bìa tạp chí Kiến trúc Thế giới ArchDaily! Bạn nhận thù lao thiết kế khủng +360 triệu ₫!',
              delta: { cash: 360_000_000, smarts: 8, fame: 22, happiness: 22 },
              salaryRaisePct: 20,
              jobPerformanceDelta: 30,
            },
          ],
        },
        {
          id: 'terraced_organic_blend',
          label: 'Thuyết phục tỷ phú điều chỉnh thành biệt thự giật cấp ôm sát đường cong vách đá hòa quyện thiên nhiên',
          outcomes: [
            {
              text: 'Tỷ phú mê mẩn bản phối cảnh 3D vừa sang trọng vừa bền vững ngàn năm (+190 triệu ₫)!',
              delta: { cash: 190_000_000, smarts: 6, karma: 12, happiness: 16 },
              jobPerformanceDelta: 22,
            },
          ],
        },
      ],
    },
    {
      id: 'packB_arc_green_skyscraper_award',
      title: 'Đồ án "Tòa Tháp Rừng Xanh Nhiệt Đới" lọt Chung kết Giải Kiến Trúc Xanh Quốc Tế!',
      category: 'career',
      contextBadge: '📐 Tình huống Kiến Trúc Sư',
      prompt:
        'Đồ án tòa nhà phủ cây xanh giảm 45% điện điều hòa của bạn vượt qua 800 hồ sơ quốc tế vào vòng thuyết trình cuối cùng! Đồng nghiệp {COWORKER} ghen tỵ chê bản vẽ quá đắt đỏ không thực tế!',
      choices: [
        {
          id: 'prove_lifecycle_roi',
          label: 'Trình bày mô phỏng năng lượng chứng minh tòa nhà hoàn vốn chi phí xanh chỉ sau 4 năm vận hành!',
          outcomes: [
            {
              text: 'Đoạt Giải Vàng Kiến Trúc Xanh Châu Á! Tiền thưởng +240 triệu ₫ và 3 tập đoàn lớn mời ký hợp đồng thiết kế ngay tại sảnh!',
              delta: { cash: 240_000_000, smarts: 8, fame: 20, karma: 16, happiness: 22 },
              promoteJob: true,
              jobPerformanceDelta: 28,
            },
          ],
        },
        {
          id: 'open_source_green_module',
          label: 'Chia sẻ miễn phí mô-đun lam chắn nắng chống nóng cho nhà ở xã hội Việt Nam',
          outcomes: [
            {
              text: 'Cộng đồng kiến trúc sư tôn vinh tầm vóc nhân văn của bạn, nhận giải cống hiến +110 triệu ₫!',
              delta: { cash: 110_000_000, karma: 24, fame: 16, happiness: 18 },
              jobPerformanceDelta: 22,
            },
          ],
        },
      ],
    },
    {
      id: 'packB_arc_heritage_clash',
      title: 'Tranh cãi nảy lửa: Dự án Cao ốc Kính sát cạnh Di sản Phố Cổ 100 năm tuổi',
      category: 'career',
      contextBadge: '📐 Tình huống Kiến Trúc Sư',
      prompt:
        'Chủ đầu tư muốn bạn vẽ khối tháp kính hiện đại bóng loáng ngay cạnh khu phố cổ di sản, khiến Hội đồng Kiến trúc & người dân phản đối gay gắt!',
      choices: [
        {
          id: 'indochine_adaptive_harmony',
          label: 'Thiết kế khối đế ngói vòm Đông Dương hài hòa phố cổ kết hợp lõi công năng hiện đại lùi sâu thanh lịch!',
          outcomes: [
            {
              text: 'Hội đồng Di sản lẫn Chủ đầu tư đều gật đầu phê duyệt 100%! Công trình trở thành biểu tượng giao thoa lịch sử mới (+170 triệu ₫)!',
              delta: { cash: 170_000_000, smarts: 7, karma: 18, fame: 14, happiness: 18 },
              jobPerformanceDelta: 26,
            },
          ],
        },
        {
          id: 'push_full_glass_tower',
          label: 'Chiều ý chủ đầu tư giữ nguyên khối hộp kính vuông chằn chặn tối đa diện tích sàn bán',
          outcomes: [
            {
              text: 'Dự án bị Sở Quy hoạch bác bỏ bắt vẽ lại từ đầu làm chậm tiến độ 6 tháng!',
              delta: { stress: 12, happiness: -12 },
              jobPerformanceDelta: -16,
            },
          ],
        },
      ],
    },
    {
      id: 'packB_arc_last_minute_change',
      title: 'Khách hàng đòi "đập đổi toàn bộ cầu thang & phòng khách" theo thầy phong thủy sát ngày đổ sàn!',
      category: 'career',
      contextBadge: '📐 Tình huống Kiến Trúc Sư',
      prompt:
        'Bản vẽ thi công đã hoàn thiện 100% nhưng 3 ngày trước khi đổ móng, chủ nhà dẫn "thầy phong thủy" tới đòi xoay lệch 30 độ trục nhà khiến kết cấu dầm cột đảo lộn hoàn toàn!',
      choices: [
        {
          id: 'smart_fengshui_engineering',
          label: 'Vận dụng hiểu biết sâu về hướng nắng gió tự nhiên, giữ nguyên kết cấu an toàn mà xoay hướng cửa chính & hồ nước hợp phong thủy!',
          outcomes: [
            {
              text: 'Cả chủ nhà lẫn thầy phong thủy đều vỗ đùi khen "Đại sư kiến trúc"! Thưởng thêm +80 triệu ₫ phí điều chỉnh!',
              delta: { cash: 80_000_000, smarts: 6, happiness: 16 },
              jobPerformanceDelta: 22,
            },
          ],
        },
        {
          id: 'charge_redesign_fee',
          label: 'Báo giá minh bạch gói thiết kế lại kết cấu mới để đảm bảo chất lượng bản vẽ chuẩn xác 100%',
          outcomes: [
            {
              text: 'Chủ nhà thấy chi phí hợp lý và càng tôn trọng tác phong chuyên nghiệp của bạn (+55 triệu ₫)!',
              delta: { cash: 55_000_000, smarts: 4, happiness: 12 },
              jobPerformanceDelta: 16,
            },
          ],
        },
      ],
    },
    {
      id: 'packB_arc_sponge_city',
      title: 'Đấu thầu quy hoạch "Đô Thị Bọt Biển" chống ngập lịch sử cho thành phố!',
      category: 'career',
      contextBadge: '📐 Tình huống Kiến Trúc Sư',
      prompt:
        'Thành phố tổ chức thi tuyển quốc tế phương án quy hoạch công viên hồ điều hòa chống ngập cho 2 triệu dân — đội của bạn đối đầu trực tiếp 4 văn phòng kiến trúc lớn từ Nhật Bản và Hà Lan!',
      choices: [
        {
          id: 'local_canal_sponge_win',
          label: 'Kết hợp hệ thống kênh rạch bản địa Việt Nam với mặt đường thấm nước sinh học chi phí chỉ bằng nửa phương án ngoại!',
          outcomes: [
            {
              text: 'Giành Giải Nhất Thi Tuyển Quốc Tế! Công ty trúng hợp đồng trăm tỷ còn bạn nhận thưởng nóng +260 triệu ₫ & lên chức Chủ trì!',
              delta: { cash: 260_000_000, smarts: 9, karma: 22, fame: 18, happiness: 22 },
              promoteJob: true,
              jobPerformanceDelta: 30,
            },
          ],
        },
        {
          id: 'joint_venture_dutch',
          label: 'Đề xuất liên danh cùng chuyên gia thủy lợi Hà Lan tối ưu kỹ thuật đê mềm',
          outcomes: [
            {
              text: 'Phương án liên danh đạt Giải Nhì và mở ra mối quan hệ hợp tác châu Âu cực xịn (+120 triệu ₫)!',
              delta: { cash: 120_000_000, smarts: 6, happiness: 15 },
              jobPerformanceDelta: 20,
            },
          ],
        },
      ],
    },
    {
      id: 'packB_arc_structural_crack',
      title: 'Phát hiện vết nứt chân chim lạ ở dầm tầng hầm tòa chung cư sắp bàn giao!',
      category: 'career',
      contextBadge: '📐 Tình huống Kiến Trúc Sư',
      prompt:
        'Tuần sau là lễ bàn giao chìa khóa 500 căn hộ nhưng khi rà soát tầng hầm bạn phát hiện vết nứt cắt ngang dầm chính có dấu hiệu lún cục bộ!',
      choices: [
        {
          id: 'ultrasonic_reinforce_now',
          label: 'Yêu cầu siêu âm kết cấu ngay và gia cường sợi carbon CFRP triệt để trước khi cho cư dân vào ở!',
          outcomes: [
            {
              text: 'Bàn giao chậm 5 ngày nhưng chung cư đạt chứng nhận an toàn tuyệt đối 100 năm! Chủ đầu tư cảm kích thưởng +90 triệu ₫!',
              delta: { cash: 90_000_000, karma: 22, smarts: 5, happiness: 16 },
              jobPerformanceDelta: 24,
            },
          ],
        },
        {
          id: 'plaster_paint_cover',
          label: 'Gọi thợ trét xi măng sơn phủ kín vết nứt để lễ bàn giao diễn ra đúng ngày đẹp',
          outcomes: [
            {
              text: 'Mùa mưa tới hầm thấm nứt toác khiến cư dân căng băng rôn khắp nơi! Bạn bị kỷ luật nặng!',
              delta: { karma: -22, happiness: -20 },
              jobPerformanceDelta: -26,
            },
          ],
        },
      ],
    },
  ],

  // ======================== 18. PSYCHOLOGIST (+7 -> 8 total) ========================
  psychologist: [
    {
      id: 'packB_psy_billionaire_burnout',
      title: 'Tỷ phú công nghệ lặng lẽ tìm tới phòng trị liệu trong cơn suy sụp tuyệt vọng!',
      category: 'career',
      contextBadge: '🧠 Tình huống Tâm Lý Học',
      prompt:
        'Một doanh nhân cực kỳ nổi tiếng luôn xuất hiện cười rạng rỡ trên tivi bất ngờ bước vào phòng khám của {JOB_TITLE}, bật khóc vì áp lực cô độc tột cùng và ý định buông xuôi tất cả!',
      choices: [
        {
          id: 'deep_cbt_compassion',
          label: 'Áp dụng liệu trình trị liệu nhận thức (CBT) chuyên sâu, lắng nghe không phán xét và đồng hành vực dậy ý nghĩa sống cho ông ấy!',
          outcomes: [
            {
              text: 'Sau 6 tháng trị liệu, vị tỷ phú tìm lại được bình an và tài trợ hẳn +280 triệu ₫ mở Quỹ Sức Khỏe Tâm Thần Miễn Phí mang tên phòng khám của bạn!',
              delta: { cash: 280_000_000, karma: 28, smarts: 7, happiness: 22 },
              promoteJob: true,
              jobPerformanceDelta: 30,
            },
          ],
        },
        {
          id: 'family_reconnection_plan',
          label: 'Thiết kế lộ trình cai nghiện công việc 30 ngày & buổi trị liệu kết nối lại với gia đình thân yêu',
          outcomes: [
            {
              text: 'Vị doanh nhân hồi phục ngoạn mục và gửi thù lao tư vấn VIP +140 triệu ₫!',
              delta: { cash: 140_000_000, karma: 20, happiness: 18 },
              jobPerformanceDelta: 22,
            },
          ],
        },
      ],
    },
    {
      id: 'packB_psy_duty_to_warn',
      title: 'Tiến thoái lưỡng nan đạo đức: Thân chủ tiết lộ kế hoạch gây hại người khác!',
      category: 'career',
      contextBadge: '🧠 Tình huống Tâm Lý Học',
      prompt:
        'Trong phiên trị liệu kín vốn được cam kết bảo mật tuyệt đối, một thân chủ bị trầm cảm kích động bất ngờ tiết lộ kế hoạch mang hung khí tới tấn công sếp cũ vào sáng mai!',
      choices: [
        {
          id: 'duty_to_warn_save_lives',
          label: 'Áp dụng quy tắc "Nghĩa vụ Cảnh báo" (Duty to Warn): giữ thân chủ bình tĩnh đồng thời phối hợp gia đình & y tế ngăn chặn thảm kịch!',
          outcomes: [
            {
              text: 'Ngăn chặn kịp thời vụ án mạng và đưa thân chủ vào viện điều trị an toàn! Hội Tâm lý Học biểu dương bản lĩnh chuẩn mực của bạn!',
              delta: { cash: 55_000_000, karma: 28, smarts: 6, happiness: 18 },
              jobPerformanceDelta: 26,
            },
          ],
        },
        {
          id: 'deescalate_emergency_session',
          label: 'Kéo dài phiên trị liệu khẩn cấp suốt 4 tiếng gỡ nút thắt phẫn uất cho tới khi thân chủ tự nguyện từ bỏ ý định',
          outcomes: [
            {
              text: 'Thân chủ bật khóc nhận ra sai lầm và tự nguyện nhập viện điều trị! Bạn cứu trọn cả hai cuộc đời!',
              delta: { karma: 26, smarts: 7, stress: 10, happiness: 20 },
              salaryRaisePct: 14,
              jobPerformanceDelta: 24,
            },
          ],
        },
      ],
    },
    {
      id: 'packB_psy_celeb_couple',
      title: 'Cặp đôi Sao hạng A sắp ly hôn ầm ĩ tìm bạn hàn gắn trong 7 ngày!',
      category: 'career',
      contextBadge: '🧠 Tình huống Tâm Lý Học',
      prompt:
        'Hai ngôi sao đình đám đang chiến tranh lạnh chuẩn bị họp báo ly hôn khiến báo chí vây kín — họ thuê riêng bạn tư vấn hôn nhân khẩn cấp với thù lao 180 triệu ₫!',
      choices: [
        {
          id: 'empathy_role_reversal',
          label: 'Tổ chức buổi đối thoại "Đổi vai lắng nghe" không điện thoại giúp họ chạm lại lý do yêu nhau thuở ban đầu!',
          outcomes: [
            {
              text: 'Cặp đôi ôm nhau khóc nức nở hủy đơn ly hôn! Bạn nhận trọn +180 triệu ₫ và kín lịch tư vấn hôn nhân cả năm!',
              delta: { cash: 180_000_000, karma: 20, fame: 12, happiness: 18 },
              jobPerformanceDelta: 24,
            },
          ],
        },
        {
          id: 'civilized_co_parenting',
          label: 'Giúp hai người đối diện trung thực xem có thực sự hợp nhau không để dù ở lại hay chia tay đều văn minh vì con cái',
          outcomes: [
            {
              text: 'Họ chọn chia tay trong hòa bình tôn trọng nhau, gửi tặng bạn +120 triệu ₫ vì sự sâu sắc không ép buộc!',
              delta: { cash: 120_000_000, smarts: 5, karma: 16, happiness: 14 },
              jobPerformanceDelta: 18,
            },
          ],
        },
      ],
    },
    {
      id: 'packB_psy_viral_podcast',
      title: 'Podcast Chữa Lành Top 1 Spotify mời bạn làm Chuyên gia khách mời cố định!',
      category: 'career',
      contextBadge: '🧠 Tình huống Tâm Lý Học',
      prompt:
        'Tập chia sẻ ngắn của bạn về cách vượt qua áp lực "đồng trang lứa" (Peer Pressure) bất ngờ đạt 3 triệu lượt nghe! Kênh Podcast lớn nhất Việt Nam mời bạn dẫn chuyên mục hàng tuần!',
      choices: [
        {
          id: 'accept_science_podcast',
          label: 'Nhận lời ngay! Lan tỏa kiến thức tâm lý khoa học chính thống dễ hiểu tới hàng triệu bạn trẻ!',
          outcomes: [
            {
              text: 'Chuyên mục đứng Top 1 suốt 12 tuần liên tiếp! Sách của bạn bán chạy kỷ lục mang về +210 triệu ₫ tiền bản quyền!',
              delta: { cash: 210_000_000, fame: 22, karma: 20, smarts: 5, happiness: 20 },
              salaryRaisePct: 16,
              jobPerformanceDelta: 26,
            },
          ],
        },
        {
          id: 'occasional_guest_only',
          label: 'Chỉ tham gia thỉnh thoảng mỗi tháng 1 số để dành 90% tâm sức trị liệu trực tiếp cho bệnh nhân',
          outcomes: [
            {
              text: 'Vừa tăng độ nhận diện uy tín vừa không bị kiệt sức cảm xúc (+65 triệu ₫)!',
              delta: { cash: 65_000_000, fame: 10, stress: -4, happiness: 14 },
              jobPerformanceDelta: 16,
            },
          ],
        },
      ],
    },
    {
      id: 'packB_psy_disaster_trauma',
      title: 'Đoàn tình nguyện hỗ trợ tâm lý cho trẻ em vùng vừa trải qua thiên tai sạt lở',
      category: 'career',
      contextBadge: '🧠 Tình huống Tâm Lý Học',
      prompt:
        'Sau trận bão lũ kinh hoàng ở vùng núi, nhiều em nhỏ bị sang chấn tâm lý nặng (PTSD) sợ hãi mỗi khi nghe tiếng mưa rơi! Hội Chữ thập đỏ kêu gọi chuyên gia tâm lý lên đường tình nguyện 2 tuần!',
      choices: [
        {
          id: 'lead_art_play_therapy',
          label: 'Xung phong lên vùng cao ngay lập tức, dùng liệu pháp vẽ tranh & kể chuyện giúp các em tìm lại nụ cười!',
          outcomes: [
            {
              text: 'Nhìn lũ trẻ ngủ ngon trở lại là khoảnh khắc đẹp nhất cuộc đời bạn! Nhà nước trao Bằng khen và bệnh viện thưởng +60 triệu ₫!',
              delta: { cash: 60_000_000, karma: 30, fame: 16, happiness: 24 },
              promoteJob: true,
              jobPerformanceDelta: 26,
            },
          ],
        },
        {
          id: 'train_local_teachers',
          label: 'Biên soạn cẩm nang sơ cứu tâm lý và tập huấn trực tuyến cho 200 giáo viên địa phương hỗ trợ lâu dài',
          outcomes: [
            {
              text: 'Mô hình nhân rộng giúp ích cho hàng nghìn học sinh vùng cao suốt nhiều năm!',
              delta: { karma: 22, smarts: 6, happiness: 16 },
              jobPerformanceDelta: 18,
            },
          ],
        },
      ],
    },
    {
      id: 'packB_psy_boundary_stalker',
      title: 'Thân chủ nảy sinh tình cảm ám ảnh, đứng chờ ngoài cổng nhà bạn mỗi tối!',
      category: 'career',
      contextBadge: '🧠 Tình huống Tâm Lý Học',
      prompt:
        'Một thân chủ bị hiện tượng "chuyển di cảm xúc" (Transference) hiểu nhầm sự lắng nghe chuyên môn thành tình yêu, liên tục gửi quà đắt tiền và đứng đợi trước cửa nhà bạn!',
      choices: [
        {
          id: 'ethical_transfer_boundaries',
          label: 'Thiết lập ranh giới chuyên môn rõ ràng nhưng nhân ái, hoàn trả quà và chuyển giao êm đẹp sang đồng nghiệp phù hợp!',
          outcomes: [
            {
              text: 'Xử lý chuẩn đạo đức tâm lý học lâm sàng 100%, thân chủ dần hiểu ra và hồi phục lành mạnh!',
              delta: { smarts: 6, karma: 16, stress: -8, happiness: 12 },
              jobPerformanceDelta: 20,
            },
          ],
        },
        {
          id: 'keep_gifts_date_client',
          label: 'Thấy thân chủ giàu có chiều chuộng nên nhận quà đi ăn tối riêng luôn!',
          outcomes: [
            {
              text: 'Vi phạm điều cấm kỵ lớn nhất của nghề trị liệu tâm lý! Bạn bị Hội đồng Đạo đức kỷ luật sa thải!',
              delta: { karma: -24, happiness: -22 },
              fireJob: true,
            },
          ],
        },
      ],
    },
    {
      id: 'packB_psy_genz_study',
      title: 'Công trình nghiên cứu về "Hội chứng Kiệt sức Mạng xã hội" được tạp chí Lancet chú ý!',
      category: 'career',
      contextBadge: '🧠 Tình huống Tâm Lý Học',
      prompt:
        'Dữ liệu lâm sàng 3 năm bạn thu thập trên 5.000 người trẻ về tác động của video ngắn tới khả năng tập trung vừa được một tạp chí khoa học quốc tế mời hoàn thiện đăng tải!',
      choices: [
        {
          id: 'publish_landmark_paper',
          label: 'Dồn toàn lực phân tích thống kê công bố bài nghiên cứu chuẩn quốc tế!',
          outcomes: [
            {
              text: 'Công trình gây tiếng vang toàn cầu! Bạn nhận tài trợ nghiên cứu +190 triệu ₫ và danh hiệu Chuyên gia Đầu ngành!',
              delta: { cash: 190_000_000, smarts: 9, fame: 16, happiness: 20 },
              salaryRaisePct: 16,
              jobPerformanceDelta: 26,
            },
          ],
        },
        {
          id: 'turn_into_workshop_app',
          label: 'Chuyển hóa nghiên cứu thành khóa tập huấn "Cai nghiện Dopamine 14 ngày" cho doanh nghiệp',
          outcomes: [
            {
              text: 'Hàng chục tập đoàn đặt mua chương trình giúp bạn thu về +150 triệu ₫!',
              delta: { cash: 150_000_000, smarts: 6, happiness: 16 },
              jobPerformanceDelta: 20,
            },
          ],
        },
      ],
    },
  ],

  // ======================== 19. JOURNALIST (+7 -> 8 total) ========================
  journalist: [
    {
      id: 'packB_jrn_tainted_food_scoop',
      title: 'Loạt bài điều tra nhà máy thực phẩm bẩn bị đại gia gây sức ép đòi gỡ bỏ!',
      category: 'career',
      contextBadge: '📰 Tình huống Nhà Báo',
      prompt:
        'Bạn ({JOB_TITLE}) đã nằm vùng 3 tháng quay đủ bằng chứng một hãng thực phẩm lớn trộn hóa chất công nghiệp! Trước giờ lên trang nhất, đại diện hãng gọi thẳng gạ mua gói "quảng cáo 1 tỷ ₫" nếu bạn đốt hết băng ghi hình!',
      choices: [
        {
          id: 'publish_front_page_boom',
          label: 'Không khuất phục trước đồng tiền bẩn! Tung trọn loạt bài điều tra 5 kỳ kèm bằng chứng video chấn động cả nước!',
          outcomes: [
            {
              text: 'Nhà máy gian dối bị đóng cửa ngay sáng hôm sau bảo vệ hàng triệu bữa cơm gia đình! Bạn đoạt Giải Báo Chí Quốc Gia (+220 triệu ₫) và thăng chức!',
              delta: { cash: 220_000_000, karma: 30, fame: 24, smarts: 6, happiness: 22 },
              promoteJob: true,
              jobPerformanceDelta: 30,
            },
          ],
        },
        {
          id: 'hand_evidence_police_joint',
          label: 'Chuyển đồng thời hồ sơ cho Cục Cảnh sát Môi trường để vừa lên báo vừa bắt quả tang không kịp tẩu tán!',
          outcomes: [
            {
              text: 'Cú phối hợp sắc bén tóm gọn tang vật tại xưởng! Tòa soạn thưởng nóng +140 triệu ₫!',
              delta: { cash: 140_000_000, karma: 24, fame: 16, happiness: 18 },
              salaryRaisePct: 16,
              jobPerformanceDelta: 26,
            },
          ],
        },
        {
          id: 'bury_story_1b',
          label: 'Nhận 1 tỷ ₫ lót tay rồi xóa sạch dữ liệu điều tra coi như chưa từng có!',
          outcomes: [
            {
              weight: 1,
              text: 'Túi nặng thêm +1 tỷ ₫ nhưng mỗi lần ra siêu thị thấy nhãn hàng kia lại thấy lương tâm nhói đau!',
              delta: { cash: 1_000_000_000, karma: -36 },
            },
            {
              weight: 2,
              text: 'Cuộc trao đổi bị ghi âm tống tiền ngược! Bạn bị thu hồi thẻ nhà báo và khởi tố tội nhận hối lộ/cưỡng đoạt!',
              delta: { happiness: -35, karma: -32 },
              fireJob: true,
              prisonYears: 3,
              prisonReason: 'Lợi dụng danh nghĩa báo chí nhận tiền để che giấu sai phạm',
            },
          ],
        },
      ],
    },
    {
      id: 'packB_jrn_deepfake_leak',
      title: 'Kẻ ẩn danh gửi file ghi âm "chấn động" có dấu hiệu cắt ghép AI Deepfake!',
      category: 'career',
      contextBadge: '📰 Tình huống Nhà Báo',
      prompt:
        '15 phút trước giờ bản tin nóng lên sóng, hộp thư bạn nhận được đoạn ghi âm một doanh nhân nổi tiếng phát ngôn gây sốc! Nếu đăng sớm sẽ giật độc quyền triệu view, nhưng giọng nói nghe hơi lạ!',
      choices: [
        {
          id: 'forensic_audio_check_first',
          label: 'Kiên quyết hoãn đăng, gửi file cho chuyên gia âm thanh phân tích phổ tần kiểm chứng 100%!',
          outcomes: [
            {
              text: 'Đúng là sản phẩm giả mạo AI Deepfake tinh vi! Ba tờ báo vội đăng trước bị kiện sấp mặt, còn bạn viết bài bóc trần công nghệ lừa đảo cực đỉnh!',
              delta: { cash: 85_000_000, smarts: 8, karma: 20, fame: 14, happiness: 18 },
              jobPerformanceDelta: 26,
            },
          ],
        },
        {
          id: 'rush_publish_exclusive',
          label: 'Đăng nóng giật tít ngay lập tức để tranh độc quyền trước các báo khác!',
          outcomes: [
            {
              text: 'Tin giả Deepfake vỡ lở sau 4 tiếng! Tòa soạn phải đính chính xin lỗi và kỷ luật bạn nặng nề!',
              delta: { fame: -22, happiness: -20, karma: -16 },
              jobPerformanceDelta: -26,
            },
          ],
        },
      ],
    },
    {
      id: 'packB_jrn_hurricane_live',
      title: 'Tác nghiệp tường thuật trực tiếp giữa tâm siêu bão cấp 15 ngoài bờ biển!',
      category: 'career',
      contextBadge: '📰 Tình huống Nhà Báo',
      prompt:
        'Sóng đánh cao 6 mét, gió rít như xé toạc mái tôn khi bạn đứng đưa tin cảnh báo sơ tán cho hàng vạn ngư dân! Sếp {BOSS} nhắn hỏi liệu có rút vào hầm trú ẩn hay tiếp tục phát sóng?',
      choices: [
        {
          id: 'safe_balcony_real_alert',
          label: 'Chuyển vào tầng 2 trạm khí tượng an toàn nhưng giữ đường truyền trực tiếp sắc nét hướng dẫn bà con tránh bão!',
          outcomes: [
            {
              text: 'Bản tin kịp thời cứu hàng trăm hộ dân sơ tán trước khi đê tràn! Bạn nhận thưởng phóng viên dũng cảm +90 triệu ₫!',
              delta: { cash: 90_000_000, karma: 22, fame: 18, smarts: 5, happiness: 18 },
              jobPerformanceDelta: 26,
            },
          ],
        },
        {
          id: 'stand_pier_dramatic',
          label: 'Buộc dây bảo hiểm lao thẳng ra cầu cảng đứng giữa gió giật quay thước phim kịch tính nhất!',
          outcomes: [
            {
              weight: 2,
              text: 'Thước phim chấn động đạt giải Ảnh Báo Chí của Năm (+130 triệu ₫) dù bạn lạnh cóng mất mấy ngày!',
              delta: { cash: 130_000_000, fame: 22, health: -8, happiness: 16 },
              jobPerformanceDelta: 24,
            },
            {
              weight: 1,
              text: 'Cành cây gãy văng trúng vai khiến bạn bị thương phải nhập viện khâu 6 mũi!',
              delta: { health: -16, fame: 10, happiness: -6 },
            },
          ],
        },
      ],
    },
    {
      id: 'packB_jrn_protect_source',
      title: 'Áp lực đòi tiết lộ danh tính nguồn tin mật trong loạt bài chống tiêu cực!',
      category: 'career',
      contextBadge: '📰 Tình huống Nhà Báo',
      prompt:
        'Sau bài phóng sự phanh phui sai phạm đất đai chấn động, nhóm lợi ích gây áp lực kiện đòi bạn công khai danh tính người cán bộ đã cung cấp tài liệu mật cho bạn!',
      choices: [
        {
          id: 'shield_source_at_all_costs',
          label: 'Kiên quyết giữ bí mật tuyệt đối danh tính nguồn tin đúng Luật Báo chí & đạo đức nghề nghiệp!',
          outcomes: [
            {
              text: 'Giới báo chí cả nước đứng ra ủng hộ bạn! Nguồn tin an toàn và tiếp tục cung cấp thêm tư liệu vàng cho loạt bài đoạt giải lớn!',
              delta: { cash: 80_000_000, karma: 26, fame: 16, happiness: 18 },
              salaryRaisePct: 14,
              jobPerformanceDelta: 24,
            },
          ],
        },
        {
          id: 'reveal_source_avoid_hassle',
          label: 'Khai tên nguồn tin để tránh rắc rối kiện tụng phiền phức cho bản thân',
          outcomes: [
            {
              text: 'Không còn một ai dám tin tưởng chia sẻ thông tin với bạn nữa — sự nghiệp báo điều tra tụt dốc thảm hại!',
              delta: { fame: -20, karma: -28, happiness: -18 },
              jobPerformanceDelta: -26,
            },
          ],
        },
      ],
    },
    {
      id: 'packB_jrn_troll_farm_smear',
      title: 'Bị đội quân 10.000 nick ảo bôi nhọ đời tư nhằm bịt miệng ngòi bút!',
      category: 'career',
      contextBadge: '📰 Tình huống Nhà Báo',
      prompt:
        'Ngay sau khi bạn viết bài phản ánh nạn cho vay nặng lãi núp bóng app, hàng loạt fanpage rác đồng loạt tung ảnh ghép vu khống đời tư cá nhân bạn!',
      choices: [
        {
          id: 'investigate_the_troll_farm',
          label: 'Lật ngược thế cờ: điều tra luôn đường dây thuê nick ảo đó rồi đăng bài "Đằng sau cỗ máy bẩn bôi nhọ dư luận"!',
          outcomes: [
            {
              text: 'Độc giả thích thú reo hò! Đám nick ảo bị sập sạch còn lượng theo dõi trang cá nhân của bạn tăng vọt gấp 4 lần!',
              delta: { cash: 95_000_000, smarts: 7, fame: 20, karma: 18, happiness: 20 },
              jobPerformanceDelta: 26,
            },
          ],
        },
        {
          id: 'legal_libel_action',
          label: 'Lập vi bằng gửi thẳng Cục An ninh mạng truy vết chủ mưu xử lý đúng pháp luật',
          outcomes: [
            {
              text: 'Kẻ cầm đầu bị triệu tập phạt hành chính và buộc đăng cải chính công khai!',
              delta: { karma: 16, happiness: 14 },
              jobPerformanceDelta: 16,
            },
          ],
        },
      ],
    },
    {
      id: 'packB_jrn_human_interest_doc',
      title: 'Phim tài liệu về người thầy giáo 30 năm bám bản vùng cao gây bão cảm động!',
      category: 'career',
      contextBadge: '📰 Tình huống Nhà Báo',
      prompt:
        'Trong chuyến công tác Tây Bắc, bạn tình cờ gặp một cụ giáo già 30 năm cõng chữ vượt suối cho trẻ em nghèo. Lịch công tác chỉ có 2 ngày nhưng bạn muốn ở lại 1 tuần quay trọn câu chuyện!',
      choices: [
        {
          id: 'stay_craft_masterpiece',
          label: 'Tự bỏ thêm kinh phí ở lại 1 tuần quay phóng sự chân thực không kịch bản chạm tới trái tim hàng triệu người!',
          outcomes: [
            {
              text: 'Phóng sự phát sóng làm hàng triệu khán giả rơi nước mắt, quyên góp xây ngay ngôi trường mới khang trang cho bản! Bạn đoạt giải Phóng Sự Xuất Sắc (+130 triệu ₫)!',
              delta: { cash: 130_000_000, karma: 30, fame: 20, happiness: 24 },
              promoteJob: true,
              jobPerformanceDelta: 28,
            },
          ],
        },
        {
          id: 'quick_article_return',
          label: 'Viết bài báo ngắn 1.000 chữ nộp đúng hạn để kịp quay về làm tuyến bài khác',
          outcomes: [
            {
              text: 'Bài viết dễ thương nhận nhiều lời khen từ bạn đọc, hoàn thành tốt KPI tháng.',
              delta: { karma: 10, happiness: 10 },
              jobPerformanceDelta: 12,
            },
          ],
        },
      ],
    },
    {
      id: 'packB_jrn_global_summit_qa',
      title: 'Cơ hội đặt câu hỏi trực tiếp duy nhất tại Họp báo Thượng đỉnh Quốc tế!',
      category: 'career',
      contextBadge: '📰 Tình huống Nhà Báo',
      prompt:
        'Giữa 200 phóng viên quốc tế từ CNN, BBC, Reuters, người điều phối bất ngờ gọi đúng tên bạn đặt câu hỏi cuối cùng về tương lai kinh tế bán dẫn & năng lượng xanh!',
      choices: [
        {
          id: 'sharp_bilingual_question',
          label: 'Đặt câu hỏi tiếng Anh sắc bén, trúng trọng tâm khiến nhà lãnh đạo quốc tế phải mỉm cười khen ngợi!',
          outcomes: [
            {
              text: 'Đoạn trích câu hỏi của bạn được phát sóng toàn cầu! Tòa soạn thưởng nóng +110 triệu ₫ và tăng lương ngay!',
              delta: { cash: 110_000_000, smarts: 7, fame: 18, happiness: 20 },
              salaryRaisePct: 16,
              jobPerformanceDelta: 26,
            },
          ],
        },
        {
          id: 'safe_prepared_question',
          label: 'Đọc chắc chắn câu hỏi tiêu chuẩn đã chuẩn bị sẵn trên giấy để tránh sai sót',
          outcomes: [
            {
              text: 'Tròn vai chuẩn mực, mang về bài tường thuật chi tiết đăng ngay sáng hôm sau.',
              delta: { smarts: 3, happiness: 10 },
              jobPerformanceDelta: 14,
            },
          ],
        },
      ],
    },
  ],

  // ======================== 20. PHARMACIST (+7 -> 8 total) ========================
  pharmacist: [
    {
      id: 'packB_phr_fatal_interaction',
      title: 'Phát hiện đơn thuốc kê 2 hoạt chất tương tác gây xuất huyết chết người!',
      category: 'career',
      contextBadge: '💊 Tình huống Dược Sĩ',
      prompt:
        'Một cụ ông cao tuổi cầm 2 đơn thuốc từ 2 phòng khám khác nhau tới quầy của {JOB_TITLE} mua cùng lúc! Nhìn lướt qua, bạn rùng mình nhận ra hai loại thuốc chống đông và giảm đau này uống chung sẽ gây xuất huyết nội nguy kịch!',
      choices: [
        {
          id: 'block_consult_doctor',
          label: 'Dừng bán ngay lập tức, gọi trực tiếp cho bác sĩ điều chỉnh đơn thuốc an toàn và dặn dò cặn kẽ cho cụ ông!',
          outcomes: [
            {
              text: 'Bạn vừa cứu sống một mạng người bằng đôi mắt tinh tường của Dược sĩ Lâm sàng! Gia đình cụ ông biết ơn vô hạn và bệnh viện thưởng nóng +75 triệu ₫!',
              delta: { cash: 75_000_000, karma: 26, smarts: 6, fame: 10, happiness: 22 },
              promoteJob: true,
              jobPerformanceDelta: 28,
            },
          ],
        },
        {
          id: 'sell_as_written',
          label: 'Bán đúng theo toa bác sĩ ghi cho khỏi rắc rối vượt quyền',
          outcomes: [
            {
              text: '2 hôm sau cụ ông phải nhập viện cấp cứu! Lương tâm bạn day dứt khôn nguôi và bị kiểm điểm chuyên môn!',
              delta: { karma: -22, happiness: -20 },
              jobPerformanceDelta: -22,
            },
          ],
        },
      ],
    },
    {
      id: 'packB_phr_fake_antibiotic',
      title: 'Soi ra lô kháng sinh nhập khẩu có mã vạch giả mạo tinh vi trong kho tổng!',
      category: 'career',
      contextBadge: '💊 Tình huống Dược Sĩ',
      prompt:
        'Khi kiểm định lô 50.000 hộp kháng sinh trị giá 3 tỷ chuẩn bị phân phối, bạn phát hiện độ hòa tan viên thuốc chỉ đạt 15% — đây là thuốc giả! Nhà cung cấp năn nỉ biếu 200 triệu xin đổi lén lô khác đừng báo công an!',
      choices: [
        {
          id: 'seal_report_drug_admin',
          label: 'Niêm phong kho ngay lập tức và báo Cục Quản lý Dược + Công an Kinh tế triệt phá tận gốc đường dây thuốc giả!',
          outcomes: [
            {
              text: 'Phá tan đường dây thuốc giả quy mô 20 tỷ cứu hàng vạn bệnh nhân! Bạn được trao Bằng khen Bộ Y tế +130 triệu ₫!',
              delta: { cash: 130_000_000, karma: 28, fame: 16, smarts: 6, happiness: 22 },
              salaryRaisePct: 16,
              jobPerformanceDelta: 30,
            },
          ],
        },
        {
          id: 'quiet_swap_200m',
          label: 'Nhận 200 triệu ₫ cho họ tự thu hồi âm thầm đổi hàng thật khỏi làm to chuyện',
          outcomes: [
            {
              weight: 1,
              text: 'Bỏ túi +200 triệu ₫ nhưng bọn thuốc giả lại mang lô hàng đó sang bán cho tỉnh khác!',
              delta: { cash: 200_000_000, karma: -30 },
            },
            {
              weight: 2,
              text: 'Cơ quan chức năng truy ngược sổ nhập kho phát hiện bạn che giấu hàng giả! Bị tước bằng Dược sĩ!',
              delta: { happiness: -30, karma: -26 },
              fireJob: true,
              prisonYears: 2,
              prisonReason: 'Che giấu, không báo cáo tiêu thụ thuốc giả gây nguy hiểm sức khỏe cộng đồng',
            },
          ],
        },
      ],
    },
    {
      id: 'packB_phr_herbal_breakthrough',
      title: 'Chiết xuất thảo dược bản địa trong phòng Lab cho kết quả chống viêm vượt trội!',
      category: 'career',
      contextBadge: '💊 Tình huống Dược Sĩ',
      prompt:
        'Sau nhiều tháng mày mò tối ưu dung môi chiết xuất từ sâm & thảo dược vùng núi Việt Nam, công thức thử nghiệm của bạn cho hoạt tính sinh học cao gấp 3 lần chuẩn cũ!',
      choices: [
        {
          id: 'patent_and_scale_rd',
          label: 'Đăng ký Bằng Sáng Chế độc quyền cùng công ty và hoàn thiện hồ sơ thử nghiệm lâm sàng bài bản!',
          outcomes: [
            {
              text: 'Sản phẩm Dược phẩm Việt ra mắt thắng lớn! Bạn nhận tiền thưởng sáng chế +260 triệu ₫ và lên chức Trưởng phòng R&D!',
              delta: { cash: 260_000_000, smarts: 9, fame: 16, happiness: 22 },
              promoteJob: true,
              jobPerformanceDelta: 30,
            },
          ],
        },
        {
          id: 'license_formula_partner',
          label: 'Chuyển giao công thức cho nhà máy đạt chuẩn EU-GMP để nhanh chóng đưa thuốc giá rẻ tới tay người dân',
          outcomes: [
            {
              text: 'Thuốc chất lượng cao giá bình dân bán chạy khắp toàn quốc, bạn nhận phí tác quyền +150 triệu ₫!',
              delta: { cash: 150_000_000, karma: 18, smarts: 6, happiness: 18 },
              jobPerformanceDelta: 22,
            },
          ],
        },
      ],
    },
    {
      id: 'packB_phr_flu_hoarding',
      title: 'Dịch cúm mùa bùng phát — dân đổ xô gom tích trữ thuốc đẩy giá chợ đen gấp 5 lần!',
      category: 'career',
      contextBadge: '💊 Tình huống Dược Sĩ',
      prompt:
        'Người dân ùn ùn kéo tới đòi mua mỗi người 20 hộp thuốc kháng virus để tích trữ! Sếp {BOSS} bóng gió nâng giá bán gấp đôi để ăn siêu lợi nhuận mùa dịch!',
      choices: [
        {
          id: 'fair_ration_original_price',
          label: 'Thuyết phục giữ nguyên giá niêm yết, giới hạn mỗi bệnh nhân có đơn mua đúng 1 liệu trình để ai cũng có thuốc chữa!',
          outcomes: [
            {
              text: 'Hành động nhân văn lan tỏa mạnh mẽ! Nhà thuốc của bạn được người dân tin yêu tuyệt đối, doanh số cả năm tăng vọt +80%!',
              delta: { cash: 85_000_000, karma: 26, fame: 14, happiness: 20 },
              jobPerformanceDelta: 24,
            },
          ],
        },
        {
          id: 'double_price_profit',
          label: 'Nâng giá gấp đôi bán sỉ cho dân buôn ôm hàng chốt lời nhanh!',
          outcomes: [
            {
              text: 'Quản lý thị trường tới kiểm tra phạt nặng tội găm hàng nâng giá mùa dịch, mất sạch uy tín!',
              delta: { cash: -60_000_000, karma: -24, fame: -16, happiness: -16 },
              jobPerformanceDelta: -22,
            },
          ],
        },
      ],
    },
    {
      id: 'packB_phr_gmp_impurity',
      title: 'Kiểm nghiệm phát hiện vi tạp chất vượt 0,05% trong lô 100.000 viên thuốc sắp xuất xưởng!',
      category: 'career',
      contextBadge: '💊 Tình huống Dược Sĩ',
      prompt:
        'Máy sắc ký lỏng HPLC báo hàm lượng tạp chất ở lô hàng lớn nhích nhẹ vượt ngưỡng chuẩn 0,05%. Hủy lô này sẽ thiệt hại 1,5 tỷ của nhà máy đúng dịp tổng kết quý!',
      choices: [
        {
          id: 'quarantine_fix_root_cause',
          label: 'Kiên quyết chặn xuất xưởng, truy tìm nguyên nhân ở khâu sấy nguyên liệu và tái sản xuất đạt chuẩn 100% EU-GMP!',
          outcomes: [
            {
              text: 'Đoàn đánh giá EU-GMP kiểm tra đột xuất tuần sau cực kỳ ấn tượng với hệ thống kiểm soát chất lượng thép của bạn — cấp chứng nhận xuất khẩu châu Âu!',
              delta: { cash: 140_000_000, smarts: 7, karma: 22, happiness: 20 },
              salaryRaisePct: 18,
              jobPerformanceDelta: 28,
            },
          ],
        },
        {
          id: 'fudge_qc_chart',
          label: 'Chỉnh nhẹ biểu đồ kiểm nghiệm cho lọt qua ngưỡng chuẩn rồi xuất bán luôn',
          outcomes: [
            {
              text: 'Kiểm nghiệm hậu kiểm của Bộ Y tế phát hiện thu hồi toàn quốc! Bạn bị sa thải vì gian lận hồ sơ QC!',
              delta: { karma: -24, happiness: -24 },
              fireJob: true,
            },
          ],
        },
      ],
    },
    {
      id: 'packB_phr_resort_junket',
      title: 'Hãng thực phẩm chức năng mời đi "Hội nghị Resort 5 sao Phú Quốc" để đẩy hàng tồn',
      category: 'career',
      contextBadge: '💊 Tình huống Dược Sĩ',
      prompt:
        'Một nhãn hàng thực phẩm chức năng ít bằng chứng lâm sàng tài trợ chuyến nghỉ dưỡng hạng sang miễn phí cho cả gia đình bạn, đổi lại nhờ bạn tư vấn gắn thêm sản phẩm của họ vào mọi đơn hàng!',
      choices: [
        {
          id: 'decline_evidence_based',
          label: 'Từ chối lịch sự: chỉ giới thiệu sản phẩm có kiểm chứng khoa học rõ ràng và đúng nhu cầu người bệnh!',
          outcomes: [
            {
              text: 'Khách hàng tin tưởng quay lại mua đều đặn suốt nhiều năm, doanh thu sạch tăng bền vững!',
              delta: { karma: 18, happiness: 14 },
              jobPerformanceDelta: 18,
            },
          ],
        },
        {
          id: 'take_free_vacation_push',
          label: 'Đi resort miễn phí xả hơi rồi tư vấn khéo bán thêm cho khách kiếm hoa hồng!',
          outcomes: [
            {
              text: 'Kỳ nghỉ sang chảnh kèm +35 triệu ₫ hoa hồng, nhưng vài khách hàng than phiền bị chào mua nhiều quá.',
              delta: { cash: 35_000_000, stress: -10, karma: -12, happiness: 8 },
              jobPerformanceDelta: -6,
            },
          ],
        },
      ],
    },
    {
      id: 'packB_phr_national_audit',
      title: 'Đoàn Kiểm tra Chuẩn GPP/GMP bất ngờ thanh tra toàn bộ quy trình bảo quản lạnh!',
      category: 'career',
      contextBadge: '💊 Tình huống Dược Sĩ',
      prompt:
        'Hệ thống cảm biến tủ lạnh bảo quản vắc-xin & insulin vừa có trục trặc mất điện 10 phút đêm qua đúng lúc đoàn thanh tra sáng nay tới kiểm tra nhật ký nhiệt độ!',
      choices: [
        {
          id: 'show_backup_generator_logs',
          label: 'Xuất trình ngay biểu đồ máy phát điện dự phòng tự kích hoạt trong 8 giây giữ nhiệt độ chuẩn 2-8°C không dao động!',
          outcomes: [
            {
              text: 'Đoàn thanh tra chấm điểm xuất sắc tuyệt đối! Sếp {BOSS} thưởng nóng +55 triệu ₫ vì sự chuẩn bị bài bản của bạn!',
              delta: { cash: 55_000_000, smarts: 5, happiness: 16 },
              jobPerformanceDelta: 22,
            },
          ],
        },
        {
          id: 'admit_check_potency',
          label: 'Báo cáo trung thực sự cố 10 phút và xuất trình kết quả kiểm tra độ ổn định lô thuốc đầy đủ',
          outcomes: [
            {
              text: 'Tính minh bạch được đánh giá rất cao, vượt qua đợt thanh tra gọn gàng!',
              delta: { karma: 14, happiness: 12 },
              jobPerformanceDelta: 16,
            },
          ],
        },
      ],
    },
  ],
};
