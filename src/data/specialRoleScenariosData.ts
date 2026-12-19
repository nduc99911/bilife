import { LifeEvent } from '../types/game';
import { CeoScenarioBlueprint } from './megabankScenariosData';

/**
 * 18 Universal BitLife Workplace & Office Politics Dilemmas ({BOSS}, {COWORKER}, {JOB_TITLE})
 * Gives EVERY regular career 27+ unique handcrafted occupational scenarios!
 */
export const UNIVERSAL_WORKPLACE_SCENARIOS: Omit<LifeEvent, 'minAge' | 'maxAge'>[] = [
  {
    id: 'work_uni_yep_drunk_boss',
    title: 'Tiệc Tất Niên (YEP): Sếp {BOSS} quá chén cầm micro hứa thưởng tháng 14 trước cả công ty!',
    category: 'career',
    contextBadge: '💼 Đấu Trí Công Sở',
    prompt:
      'Trên sân khấu tiệc cuối năm sôi động, Sếp {BOSS} đã ngà ngà say, ôm vai bạn ({JOB_TITLE}) cười lớn hỏi: "Năm nay anh em vất vả quá, giờ tôi thưởng thêm tháng lương thứ 14 hay đi du lịch Bali nào?"',
    choices: [
      {
        id: 'cheer_lock_bonus_video',
        label: 'Nhanh trí giơ cao ly hô vang "TIỀN MẶT THÁNG 14 MUÔN NĂM!" cùng 100 đồng nghiệp quay clip làm bằng chứng!',
        outcomes: [
          {
            text: 'Sáng hôm sau Sếp {BOSS} cười trừ giữ đúng lời hứa quân tử, cả công ty tung hô bạn là vị cứu tinh của anh em (+40 triệu ₫ thưởng)!',
            delta: { cash: 40_000_000, happiness: 18, fame: 4 },
            jobPerformanceDelta: 12,
          },
        ],
      },
      {
        id: 'escort_boss_home_safe',
        label: 'Khéo léo dìu Sếp {BOSS} xuống sân khấu uống trà gừng giải rượu và đặt xe đưa Sếp về nhà an toàn',
        outcomes: [
          {
            text: 'Sáng thứ Hai Sếp {BOSS} cảm kích sự tinh tế giữ thể diện cho Sếp, âm thầm đề xuất tăng lương +12% cho bạn!',
            delta: { happiness: 14, karma: 10 },
            salaryRaisePct: 12,
            jobPerformanceDelta: 18,
          },
        ],
      },
      {
        id: 'roast_boss_mic',
        label: 'Tranh thủ mượn men rượu giật micro kể xấu hết tật xấu của Sếp {BOSS} giữa hội trường!',
        outcomes: [
          {
            text: 'Đồng nghiệp cười nghiêng ngả tối hôm đó, nhưng sáng thứ Hai bàn làm việc của bạn nhận ngay giấy nhắc nhở kỷ luật!',
            delta: { happiness: 4, stress: 10 },
            jobPerformanceDelta: -24,
          },
        ],
      },
    ],
  },
  {
    id: 'work_uni_salary_leak',
    title: 'Bàng hoàng phát hiện lính mới {COWORKER} lương cao hơn mình 25%!',
    category: 'career',
    contextBadge: '💼 Đấu Trí Công Sở',
    prompt:
      'Máy in văn phòng kẹt giấy làm lộ bảng lương tháng này — bạn choáng váng khi thấy nhân viên mới {COWORKER} (vốn đang do chính bạn đào tạo!) lại hưởng mức lương cao hơn bạn tận 25%!',
    choices: [
      {
        id: 'data_driven_raise_talk',
        label: 'Không nhắc tới bảng lương lộ, mà mang bảng thành tích vượt KPI 200% lên gặp Sếp {BOSS} đàm phán điều chỉnh lương theo giá thị trường!',
        outcomes: [
          {
            text: 'Lập luận sắc bén không thể chối cãi! Sếp {BOSS} lập tức duyệt tăng lương +24% cho bạn ngay kỳ tới!',
            delta: { smarts: 5, happiness: 18 },
            salaryRaisePct: 24,
            jobPerformanceDelta: 14,
          },
        ],
      },
      {
        id: 'quiet_quit_bare_minimum',
        label: 'Chuyển sang chế độ "làm đúng giờ về đúng phút", dành thời gian rảnh học kỹ năng & cày thu nhập ngoài',
        outcomes: [
          {
            text: 'Tinh thần nhẹ nhõm hết stress, lại kiếm thêm được khoản phụ +35 triệu ₫ từ dự án ngoài!',
            delta: { cash: 35_000_000, stress: -14, happiness: 12 },
            jobPerformanceDelta: -4,
          },
        ],
      },
      {
        id: 'storm_hr_confront',
        label: 'Cầm tờ bảng lương xông thẳng vào phòng Nhân sự làm ầm ĩ đòi công bằng ngay lập tức!',
        outcomes: [
          {
            text: 'Phòng Nhân sự lập biên bản ngược tội "xem trộm tài liệu bảo mật lương" khiến bạn mất sạch thiện cảm!',
            delta: { happiness: -16, stress: 14 },
            jobPerformanceDelta: -20,
          },
        ],
      },
    ],
  },
  {
    id: 'work_uni_layoff_wave',
    title: 'Cơn bão cắt giảm 30% nhân sự — Sếp {BOSS} hỏi ý kiến giữ hay bỏ nhóm của bạn!',
    category: 'career',
    contextBadge: '💼 Đấu Trí Công Sở',
    prompt:
      'Kinh tế khó khăn khiến Ban Giám đốc quyết định cắt giảm mạnh chi phí! Sếp {BOSS} gọi riêng bạn vào phòng họp kín hỏi kế hoạch tái cơ cấu bộ phận!',
    choices: [
      {
        id: 'automate_save_team',
        label: 'Trình bày phương án tối ưu quy trình tăng doanh thu +35% để giữ lại toàn bộ anh em không phải đuổi ai!',
        outcomes: [
          {
            text: 'Kế hoạch xuất sắc thuyết phục 100% Hội đồng! Cả phòng giữ được việc làm và bạn được thăng chức Quản lý!',
            delta: { cash: 65_000_000, smarts: 6, karma: 20, happiness: 20 },
            promoteJob: true,
            jobPerformanceDelta: 26,
          },
        ],
      },
      {
        id: 'take_golden_severance',
        label: 'Chủ động đề nghị nhận gói trợ cấp nghỉ việc VIP 6 tháng lương nếu công ty cần tinh gọn',
        outcomes: [
          {
            text: 'Sếp {BOSS} giữ bạn ở lại vì quá quý sự thẳng thắn và thưởng thêm gói giữ chân +45 triệu ₫!',
            delta: { cash: 45_000_000, happiness: 14 },
            jobPerformanceDelta: 14,
          },
        ],
      },
      {
        id: 'throw_coworker_under_bus',
        label: 'Nhân cơ hội viết báo cáo chê bai {COWORKER} làm việc kém để đẩy họ vào danh sách sa thải thay mình',
        outcomes: [
          {
            text: 'Bạn an toàn giữ ghế nhưng cả văn phòng biết chuyện đều xa lánh ánh mắt lạnh nhạt!',
            delta: { karma: -18, happiness: -8 },
            jobPerformanceDelta: 4,
          },
        ],
      },
    ],
  },
  {
    id: 'work_uni_hr_360_boss',
    title: 'Khảo sát 360° "ẩn danh" đánh giá Sếp {BOSS} — có thực sự ẩn danh không?',
    category: 'career',
    contextBadge: '💼 Đấu Trí Công Sở',
    prompt:
      'Phòng Nhân sự gửi đường link đánh giá năng lực lãnh đạo của Sếp {BOSS} kèm cam kết "ẩn danh 100%" — nhưng link lại yêu cầu đăng nhập email công ty!',
    choices: [
      {
        id: 'constructive_diplomatic',
        label: 'Góp ý tinh tế, khách quan theo công thức "khen 2 điểm mạnh + đề xuất 1 giải pháp cải thiện quy trình"',
        outcomes: [
          {
            text: 'Sếp {BOSS} đọc góp ý thấy quá xác đáng liền áp dụng ngay và khen ngợi văn hóa góp ý chuyên nghiệp của đội!',
            delta: { smarts: 5, karma: 10, happiness: 12 },
            jobPerformanceDelta: 16,
          },
        ],
      },
      {
        id: 'flatter_5_stars',
        label: 'Chấm toàn bộ 5/5 sao kèm lời khen "Sếp là ngọn hải đăng soi đường cho sự nghiệp của em"',
        outcomes: [
          {
            text: 'Quả nhiên không ẩn danh thật! Sếp {BOSS} cười tít mắt cực kỳ ưu ái bạn trong đợt xét thưởng cuối năm!',
            delta: { cash: 25_000_000, happiness: 10, karma: -3 },
            jobPerformanceDelta: 14,
          },
        ],
      },
      {
        id: 'brutal_honest_rant',
        label: 'Xả hết 10 trang bức xúc bấy lâu chê Sếp vi mô bảo thủ!',
        outcomes: [
          {
            text: '2 ngày sau Sếp {BOSS} gọi bạn lên "trao đổi định hướng nghề nghiệp" với gương mặt lạnh như tiền!',
            delta: { stress: 14, happiness: -12 },
            jobPerformanceDelta: -18,
          },
        ],
      },
    ],
  },
  {
    id: 'work_uni_headhunter_35pct',
    title: 'Đối thủ truyền kiếp gửi thư mời sang làm việc lương cao hơn +35%!',
    category: 'career',
    contextBadge: '💼 Đấu Trí Công Sở',
    prompt:
      'Giám đốc Tuyển dụng của công ty đối thủ số 1 nhắn LinkedIn mời bạn sang giữ vị trí tương đương với mức lương cao hơn 35% và thưởng gia nhập 80 triệu ₫!',
    choices: [
      {
        id: 'counter_offer_stay',
        label: 'Gặp riêng Sếp {BOSS} chia sẻ trung thực lời mời để đàm phán tăng lương giữ chân ngay tại công ty cũ!',
        outcomes: [
          {
            text: 'Sếp {BOSS} lập tức duyệt tăng lương +26% và trao thêm quyền phụ trách mảng mới cực ngon!',
            delta: { cash: 50_000_000, happiness: 16, smarts: 4 },
            salaryRaisePct: 26,
            jobPerformanceDelta: 16,
          },
        ],
      },
      {
        id: 'ask_promo_title_now',
        label: 'Yêu cầu Sếp {BOSS} chốt luôn chức danh cấp cao hơn ngay quý này nếu muốn bạn gắn bó lâu dài',
        outcomes: [
          {
            weight: 2,
            text: 'Sếp {BOSS} gật đầu thăng chức đặc cách cho bạn ngay trong tuần!',
            delta: { happiness: 18, smarts: 4 },
            promoteJob: true,
            jobPerformanceDelta: 20,
          },
          {
            weight: 1,
            text: 'Sếp {BOSS} tạm từ chối thăng chức ngay nhưng vẫn cộng thêm +12% lương khuyến khích!',
            delta: { happiness: 8 },
            salaryRaisePct: 12,
          },
        ],
      },
      {
        id: 'decline_focus_network',
        label: 'Từ chối khéo và giữ mối quan hệ tốt với nhà tuyển dụng phòng khi cần trong tương lai',
        outcomes: [
          {
            text: 'Thêm một mối quan hệ cực chất trong ngành, tinh thần vững vàng tự tin!',
            delta: { smarts: 4, happiness: 8 },
          },
        ],
      },
    ],
  },
  {
    id: 'work_uni_pantry_lunch_thief',
    title: 'Bí ẩn "Kẻ trộm hộp cơm trưa" trong tủ lạnh văn phòng!',
    category: 'career',
    contextBadge: '💼 Đời Sống Công Sở',
    prompt:
      'Suốt 3 tuần nay, hộp cơm sườn bì chả thơm ngon của bạn và đồng nghiệp cứ đến 11h30 là không cánh mà bay khỏi tủ lạnh Pantry! Hôm nay bạn tình cờ bắt quả tang chính {COWORKER} đang lén mở hộp của bạn!',
    choices: [
      {
        id: 'buy_lunch_kind_check',
        label: 'Nhẹ nhàng mời {COWORKER} ăn chung rồi hỏi thăm — hóa ra gia đình họ vừa gặp biến cố cạn sạch tiền cuối tháng!',
        outcomes: [
          {
            text: '{COWORKER} bật khóc cảm kích tấm lòng bao dung của bạn và trở thành chiến hữu tận tụy nhất công ty!',
            delta: { karma: 22, happiness: 16 },
            jobPerformanceDelta: 12,
          },
        ],
      },
      {
        id: 'super_spicy_decoy_trap',
        label: 'Gài sẵn hộp cơm bẫy tẩm ớt siêu cay Ghost Pepper cho kẻ ăn trộm nhớ đời một trận cười ra nước mắt!',
        outcomes: [
          {
            text: '11h45 cả tầng nghe tiếng ho sặc sụa phun lửa trong nhà vệ sinh! Từ hôm đó tủ lạnh văn phòng an toàn tuyệt đối 100%!',
            delta: { happiness: 16, smarts: 4, stress: -10 },
          },
        ],
      },
      {
        id: 'report_hr_public',
        label: 'Báo ngay hành chính gắn biển cảnh cáo công khai trên cửa tủ lạnh',
        outcomes: [
          {
            text: 'Nạn trộm cơm chấm dứt ngay lập tức, trật tự văn phòng được lập lại.',
            delta: { happiness: 8 },
          },
        ],
      },
    ],
  },
  {
    id: 'work_uni_wfh_beach_zoom',
    title: 'Lén ra biển Phú Quốc "Làm việc từ xa" thì Sếp {BOSS} bất ngờ gọi bật Camera!',
    category: 'career',
    contextBadge: '💼 Đời Sống Công Sở',
    prompt:
      'Đang ngồi ghế tắm nắng bên bờ biển cầm ly dừa tươi gõ báo cáo ngày WFH thì Sếp {BOSS} bất ngờ gọi họp Video gấp đòi bật cam trình bày tiến độ dự án!',
    choices: [
      {
        id: 'virtual_bg_ace_pitch',
        label: 'Bật ngay phông nền ảo văn phòng, cắm tai nghe chống ồn rồi thuyết trình số liệu mượt mà hơn cả lúc ngồi bàn giấy!',
        outcomes: [
          {
            text: 'Sếp {BOSS} tấm tắc khen bạn làm việc từ xa hiệu suất đỉnh cao, thưởng nóng +25 triệu ₫!',
            delta: { cash: 25_000_000, smarts: 5, stress: -10, happiness: 18 },
            jobPerformanceDelta: 18,
          },
        ],
      },
      {
        id: 'honest_workation_pro',
        label: 'Thẳng thắn khoe đang đi Workation nạp năng lượng nhưng vẫn hoàn thành 120% tiến độ trước hạn!',
        outcomes: [
          {
            text: 'Sếp {BOSS} cười phá lên ngưỡng mộ tinh thần hiện đại của bạn và duyệt luôn chế độ Workation cho cả phòng!',
            delta: { happiness: 16, stress: -12, fame: 4 },
            jobPerformanceDelta: 14,
          },
        ],
      },
      {
        id: 'fake_broken_webcam',
        label: 'Giả vờ mạng lag đứng hình rồi tắt vội máy nhưng quên tắt mic để lộ tiếng sóng biển rì rào!',
        outcomes: [
          {
            text: 'Cả phòng họp nghe rõ tiếng người bán mực nướng đi ngang qua! Sếp {BOSS} gọi về văn phòng kiểm điểm!',
            delta: { happiness: -10, stress: 10 },
            jobPerformanceDelta: -14,
          },
        ],
      },
    ],
  },
  {
    id: 'work_uni_wrong_chat_group',
    title: 'Ác mộng công sở: {COWORKER} gửi nhầm tin nhắn nói xấu Sếp {BOSS} vào nhóm Chat Toàn Công Ty!',
    category: 'career',
    contextBadge: '💼 Đấu Trí Công Sở',
    prompt:
      'Trong tích tắc kinh hoàng, {COWORKER} gửi nhầm đoạn chê Sếp {BOSS} "keo kiệt hay họp dài dòng" vào nhóm Zalo 300 người — mà bạn lại là Quản trị viên nhóm đó!',
    choices: [
      {
        id: 'admin_delete_5_seconds',
        label: 'Phản xạ tia chớp xóa tin nhắn cho mọi người trong vòng 3 giây trước khi Sếp kịp mở xem!',
        outcomes: [
          {
            text: 'Cú cứu cánh thần sầu cứu {COWORKER} thoát án tử! Họ cảm ơn rối rít, sau đó hết lòng hỗ trợ bạn vượt mọi KPI năm nay!',
            delta: { karma: 16, happiness: 16, smarts: 3 },
            jobPerformanceDelta: 14,
          },
        ],
      },
      {
        id: 'screenshot_report_boss',
        label: 'Chụp màn hình gửi riêng cho Sếp {BOSS} lập công trung thành',
        outcomes: [
          {
            text: 'Sếp {BOSS} ghi nhận bạn trung thành nhưng đồng nghiệp cả công ty đề phòng bạn như mật thám!',
            delta: { karma: -14, happiness: -6 },
            jobPerformanceDelta: 6,
          },
        ],
      },
    ],
  },
  {
    id: 'work_uni_ceo_elevator_pitch',
    title: 'Đi chung thang máy riêng 45 giây cùng Chủ tịch Tập đoàn!',
    category: 'career',
    contextBadge: '💼 Đấu Trí Công Sở',
    prompt:
      'Sáng thứ Hai bước vào thang máy lên tầng 28, bạn bất ngờ đứng cạnh đúng Chủ tịch Tập đoàn! Ngài mỉm cười hỏi bạn ({JOB_TITLE}): "Theo cháu, điểm nghẽn lớn nhất cần cải thiện ngay của công ty mình là gì?"',
    choices: [
      {
        id: 'sharp_30s_insight',
        label: 'Trình bày cực kỳ sắc gọn trong 30 giây 1 nút thắt thực tế kèm giải pháp cắt giảm 20% chi phí đã tính sẵn!',
        outcomes: [
          {
            text: 'Chủ tịch gật gù cực kỳ ấn tượng, nhắn thẳng xuống Nhân sự đặc cách thăng chức & tăng lương nóng cho bạn!',
            delta: { cash: 60_000_000, smarts: 6, fame: 8, happiness: 20 },
            promoteJob: true,
            salaryRaisePct: 16,
            jobPerformanceDelta: 26,
          },
        ],
      },
      {
        id: 'praise_team_culture',
        label: 'Khen ngợi tinh thần đoàn kết của đội nhóm dưới sự dẫn dắt của Sếp {BOSS} và hứa sẽ nỗ lực hết mình',
        outcomes: [
          {
            text: 'Chủ tịch khen bạn khiêm tốn biết nghĩ cho tập thể, Sếp {BOSS} nghe tin cũng vui lây cộng điểm KPI!',
            delta: { karma: 10, happiness: 12 },
            jobPerformanceDelta: 16,
          },
        ],
      },
    ],
  },
  {
    id: 'work_uni_crm_spy_150m',
    title: 'Gián điệp thương mại gạ mua danh sách 50.000 khách hàng VIP công ty giá 150 triệu!',
    category: 'career',
    contextBadge: '💼 Đấu Trí Công Sở',
    prompt:
      'Một tài khoản lạ trên Telegram nhắn tin đề nghị chuyển thẳng 150 triệu ₫ tiền mặt nếu bạn xuất file Excel thông tin tệp khách hàng VIP của công ty gửi cho họ!',
    choices: [
      {
        id: 'report_security_trap',
        label: 'Từ chối thẳng thừng và báo ngay bộ phận Pháp chế + Bảo mật công ty rà soát khóa lỗ hổng rò rỉ!',
        outcomes: [
          {
            text: 'Công ty kịp thời phát hiện và vá lỗ hổng phân quyền dữ liệu! Chủ tịch thưởng nóng +80 triệu ₫ cho lòng trung thành!',
            delta: { cash: 80_000_000, karma: 22, smarts: 4, happiness: 18 },
            jobPerformanceDelta: 24,
          },
        ],
      },
      {
        id: 'sell_crm_150m',
        label: 'Lén tải file gửi bán nhanh kiếm 150 triệu ₫ tiêu xài!',
        outcomes: [
          {
            weight: 1,
            text: 'Bỏ túi +150 triệu ₫ nhưng sống trong lo âu mỗi lần bộ phận IT kiểm tra nhật ký truy cập!',
            delta: { cash: 150_000_000, karma: -28 },
          },
          {
            weight: 2,
            text: 'Hệ thống DLP ghi lại chính xác mã nhân viên tải file! Bạn bị đuổi việc lập tức và kiện bồi thường!',
            delta: { cash: -100_000_000, happiness: -26, karma: -26 },
            fireJob: true,
          },
        ],
      },
    ],
  },
  {
    id: 'work_uni_intern_disaster',
    title: 'Thực tập sinh dưới quyền lỡ tay xóa sạch tài liệu thuyết trình khách hàng 1 giờ trước giờ G!',
    category: 'career',
    contextBadge: '💼 Đấu Trí Công Sở',
    prompt:
      'Cậu thực tập sinh trẻ mặt cắt không còn giọt máu chạy tới báo vừa ghi đè hỏng bản đề xuất quan trọng nhất quý — trong khi khách hàng lớn đã bước vào sảnh tầng 1!',
    choices: [
      {
        id: 'rebuild_calm_shield_intern',
        label: 'Trấn an cậu bé, vận dụng trí nhớ + bản nháp email cũ dựng lại khung slide sắc nét trong 45 phút và đứng ra bảo vệ thực tập sinh!',
        outcomes: [
          {
            text: 'Buổi thuyết trình thắng lớn chốt hợp đồng trăm triệu! Khách hàng mê tít bản lĩnh của bạn, Sếp {BOSS} thưởng +55 triệu ₫!',
            delta: { cash: 55_000_000, karma: 18, smarts: 6, happiness: 18 },
            jobPerformanceDelta: 24,
          },
        ],
      },
      {
        id: 'blame_intern_publicly',
        label: 'Đẩy hết trách nhiệm cho thực tập sinh trước mặt Sếp {BOSS} để giữ sạch hồ sơ cá nhân',
        outcomes: [
          {
            text: 'Sếp {BOSS} chê bạn thiếu trách nhiệm quản lý người hướng dẫn và trừ điểm năng lực lãnh đạo!',
            delta: { karma: -12, happiness: -8 },
            jobPerformanceDelta: -12,
          },
        ],
      },
    ],
  },
  {
    id: 'work_uni_fake_expense_boss',
    title: 'Sếp {BOSS} nhờ ký xác nhận khống hóa đơn tiếp khách 45 triệu ₫',
    category: 'career',
    contextBadge: '💼 Đấu Trí Công Sở',
    prompt:
      'Sếp {BOSS} đưa tập hóa đơn nhà hàng sang trọng từ buổi tiệc cá nhân cuối tuần của Sếp, nháy mắt nhờ bạn ký mục "Người đề xuất chi phí tiếp khách đối tác" để thanh toán công quỹ!',
    choices: [
      {
        id: 'politely_refuse_audit_risk',
        label: 'Khéo léo nhắc Sếp sắp có đợt kiểm toán độc lập cuối quý nên tuyệt đối không nên ký lệch chứng từ gây hại cả hai!',
        outcomes: [
          {
            text: 'Sếp {BOSS} giật mình cảm ơn bạn đã cảnh báo kịp thời tránh đại họa kiểm toán!',
            delta: { smarts: 6, karma: 16, happiness: 14 },
            jobPerformanceDelta: 18,
          },
        ],
      },
      {
        id: 'sign_blindly_please_boss',
        label: 'Ký ngay không hỏi nhiều để lấy lòng Sếp {BOSS}',
        outcomes: [
          {
            weight: 1,
            text: 'Sếp vui vẻ cho bạn nghỉ sớm mấy buổi chiều.',
            delta: { karma: -10, happiness: 6 },
          },
          {
            weight: 2,
            text: 'Kiểm toán nội bộ soi ra chữ ký của bạn trên hóa đơn khống! Sếp phủi tay đẩy hết lỗi sang bạn!',
            delta: { happiness: -20, karma: -14 },
            jobPerformanceDelta: -24,
          },
        ],
      },
    ],
  },
  {
    id: 'work_uni_weekend_teambuilding',
    title: 'Thông báo "Team Building Tự Nguyện (Bắt Buộc)" vào đúng 2 ngày cuối tuần!',
    category: 'career',
    contextBadge: '💼 Đời Sống Công Sở',
    prompt:
      'Công ty tổ chức trò chơi vận động vượt chướng ngại vật ngoài trời giữa trời nắng 39 độ vào thứ Bảy - Chủ nhật, bắt mỗi người tự góp thêm 1 triệu ₫!',
    choices: [
      {
        id: 'lead_fun_connect_execs',
        label: 'Xông pha nhiệt tình làm đội trưởng dẫn dắt trò chơi cực duyên, kết nối thân thiết với toàn bộ Ban Giám đốc!',
        outcomes: [
          {
            text: 'Đội bạn vô địch giải nhất ẵm thưởng +20 triệu ₫, tên bạn lọt thẳng tầm ngắm quy hoạch lãnh đạo!',
            delta: { cash: 20_000_000, health: 3, happiness: 14, fame: 4 },
            jobPerformanceDelta: 18,
          },
        ],
      },
      {
        id: 'polite_family_excuse',
        label: 'Xin phép khéo léo có việc gia đình quan trọng để ở nhà ngủ nướng nạp đầy pin',
        outcomes: [
          {
            text: 'Hai ngày cuối tuần yên tĩnh tuyệt vời giúp tinh thần hồi phục 100%!',
            delta: { stress: -15, health: 4, happiness: 12 },
          },
        ],
      },
    ],
  },
  {
    id: 'work_uni_client_poach_side',
    title: 'Khách hàng lớn rỉ tai thuê bạn làm riêng ngoài giờ giá chỉ bằng nửa giá công ty!',
    category: 'career',
    contextBadge: '💼 Đấu Trí Công Sở',
    prompt:
      'Một đối tác thân quen rất ưng năng lực của bạn ({JOB_TITLE}), liền rủ ký riêng hợp đồng cá nhân trị giá 120 triệu ₫ để đỡ phải trả phí công ty gấp đôi!',
    choices: [
      {
        id: 'upsell_official_company',
        label: 'Từ chối đánh lẻ, đề xuất gói ưu đãi chính thức của công ty kèm cam kết bạn trực tiếp phụ trách 100%!',
        outcomes: [
          {
            text: 'Khách hàng ký luôn gói hợp đồng năm lớn gấp 3 lần! Sếp {BOSS} trích thưởng nóng cho bạn +75 triệu ₫ & tăng lương!',
            delta: { cash: 75_000_000, karma: 16, happiness: 18 },
            salaryRaisePct: 14,
            jobPerformanceDelta: 24,
          },
        ],
      },
      {
        id: 'secret_side_120m',
        label: 'Nhận làm kín cuối tuần đút túi trọn vẹn +120 triệu ₫!',
        outcomes: [
          {
            weight: 2,
            text: 'Xong việc gọn ghẽ tiền tươi về tài khoản +120 triệu ₫ không một ai hay biết!',
            delta: { cash: 120_000_000, karma: -14, stress: 8, happiness: 12 },
          },
          {
            weight: 1,
            text: 'Khách hàng lỡ miệng khen bạn trước mặt Sếp {BOSS}! Bạn bị đuổi việc vì vi phạm điều khoản cạnh tranh!',
            delta: { happiness: -24, karma: -16 },
            fireJob: true,
          },
        ],
      },
    ],
  },
  {
    id: 'work_uni_office_romance',
    title: 'Đồng nghiệp {COWORKER} bất ngờ tỏ tình lãng mạn ngay ở cầu thang bộ công ty!',
    category: 'love',
    contextBadge: '💼 Chuyện Tình Công Sở',
    prompt:
      'Sau nhiều tháng kề vai sát cánh chạy dự án thâu đêm, {COWORKER} đỏ mặt trao bạn ly trà sữa kèm lời tỏ tình ngọt ngào — nhưng công ty có quy định khá khắt khe về tình cảm nội bộ!',
    choices: [
      {
        id: 'keep_professional_warm',
        label: 'Trò chuyện chân thành giữ tình đồng nghiệp tuyệt đẹp, ưu tiên sự nghiệp chung không gây xung đột lợi ích',
        outcomes: [
          {
            text: 'Cả hai vẫn là cặp cộng sự ăn ý số 1 văn phòng, cùng nhau đạt danh hiệu Nhân viên Xuất sắc!',
            delta: { karma: 10, happiness: 12 },
            jobPerformanceDelta: 16,
          },
        ],
      },
      {
        id: 'secret_workplace_spark',
        label: 'Mỉm cười gật đầu hẹn hò kín đáo ngoài giờ làm việc, trong công ty vẫn giữ phong thái chuyên nghiệp tuyệt đối!',
        outcomes: [
          {
            text: 'Mỗi ngày đi làm tràn ngập năng lượng tích cực, hiệu suất công việc tăng vọt!',
            delta: { happiness: 18, stress: -10 },
            jobPerformanceDelta: 12,
          },
        ],
      },
    ],
  },
  {
    id: 'work_uni_singapore_trip',
    title: 'Chuyến công tác khẩn cấp sang Tokyo / Singapore ký kết đối tác chiến lược!',
    category: 'career',
    contextBadge: '💼 Đấu Trí Công Sở',
    prompt:
      'Chuyên gia phụ trách đối tác Nhật Bản bất ngờ bị ốm sát giờ bay! Sếp {BOSS} hỏi bạn có dám cầm hộ chiếu bay ngay tối nay thay mặt công ty thuyết trình không?',
    choices: [
      {
        id: 'fly_tonight_close_deal',
        label: 'Xách vali lên đường ngay trong đêm, học thuộc kịch bản trên máy bay rồi chốt đẹp hợp đồng triệu đô!',
        outcomes: [
          {
            text: 'Đối tác Nhật cực kỳ nể trọng tác phong thần tốc chuẩn xác của bạn! Thưởng nóng +110 triệu ₫ & thăng chức!',
            delta: { cash: 110_000_000, smarts: 7, fame: 8, happiness: 20 },
            promoteJob: true,
            jobPerformanceDelta: 28,
          },
        ],
      },
      {
        id: 'propose_zoom_pitch',
        label: 'Đề xuất tổ chức buổi đàm phán trực tuyến 4K chất lượng cao ngay sáng mai tiết kiệm vé máy bay',
        outcomes: [
          {
            text: 'Buổi họp trực tuyến thành công tốt đẹp, đối tác đồng ý tiếp tục đàm phán giai đoạn 2 (+35 triệu ₫)!',
            delta: { cash: 35_000_000, smarts: 4, happiness: 12 },
            jobPerformanceDelta: 16,
          },
        ],
      },
    ],
  },
  {
    id: 'work_uni_mentor_rookie',
    title: 'Nhân viên trẻ tài năng bạn đào tạo sắp tỏa sáng vượt mặt chính bạn!',
    category: 'career',
    contextBadge: '💼 Đấu Trí Công Sở',
    prompt:
      'Cậu nhân viên mới do chính bạn cầm tay chỉ việc có tốc độ học hỏi phi thường và vừa nghĩ ra sáng kiến cực hay — một vài đồng nghiệp khuyên bạn nên "giấu nghề" bớt kẻo bị cướp ghế!',
    choices: [
      {
        id: 'mentor_generously_lead',
        label: 'Hết lòng nâng đỡ và đưa cậu ấy đồng thuyết trình trước Ban Giám đốc đúng tầm vóc của một nhà lãnh đạo lớn!',
        outcomes: [
          {
            text: 'Ban Giám đốc nhìn ra tố chất Giám đốc đào tạo nhân tài của bạn — đặc cách thăng chức bạn lên cấp cao hơn và giao cậu ấy làm phó tướng trung thành!',
            delta: { cash: 60_000_000, karma: 20, smarts: 5, happiness: 20 },
            promoteJob: true,
            jobPerformanceDelta: 26,
          },
        ],
      },
      {
        id: 'gatekeep_secrets',
        label: 'Giữ lại các bí kíp quan trọng nhất cho riêng mình, chỉ giao việc vặt cho cậu ấy',
        outcomes: [
          {
            text: 'Cậu nhân viên giỏi nhanh chóng nghỉ sang công ty đối thủ, còn bạn phải tự gánh việc mệt bở hơi tai!',
            delta: { stress: 10, karma: -10, happiness: -6 },
            jobPerformanceDelta: -6,
          },
        ],
      },
    ],
  },
  {
    id: 'work_uni_tet_bonus_petition',
    title: 'Cả công ty bàn nhau gửi tâm thư đề nghị tăng thưởng Tết Nguyên Đán!',
    category: 'career',
    contextBadge: '💼 Đời Sống Công Sở',
    prompt:
      'Năm nay doanh thu công ty tăng trưởng 40% nhưng tin đồn thưởng Tết chỉ bằng năm ngoái! Hàng chục đồng nghiệp đề cử bạn ({JOB_TITLE}) đứng tên đại diện gửi kiến nghị lên Ban Giám đốc!',
    choices: [
      {
        id: 'win_win_kpi_bonus_proposal',
        label: 'Soạn bản đề xuất lịch sự kèm bảng số liệu năng suất tăng trưởng thuyết phục Ban Giám đốc chia sẻ lợi nhuận hợp lý!',
        outcomes: [
          {
            text: 'Ban Giám đốc đồng ý nâng thưởng Tết lên 2,5 tháng lương cho toàn thể anh em! Bạn nhận thêm +55 triệu ₫ và uy tín ngập trời!',
            delta: { cash: 55_000_000, karma: 20, fame: 6, happiness: 20 },
            jobPerformanceDelta: 18,
          },
        ],
      },
      {
        id: 'stay_neutral_quiet',
        label: 'Từ chối đứng mũi chịu sào để tránh lọt tầm ngắm của phòng Nhân sự',
        outcomes: [
          {
            text: 'An toàn tuyệt đối cho bản thân, nhận mức thưởng Tết tiêu chuẩn yên bình.',
            delta: { happiness: 4 },
          },
        ],
      },
    ],
  },
];

/**
 * 12 Additional Real-World CEO Executive Dilemmas (Total CEO dilemmas: 16 + 12 = 28!)
 */
export const EXTRA_CEO_BLUEPRINTS: CeoScenarioBlueprint[] = [
  {
    id: 'ceo_suez_supply_shock',
    title: 'Đứt gãy chuỗi cung ứng biển quốc tế — nguyên liệu của "{COMPANY}" tăng giá gấp đôi!',
    prompt:
      'Tuyến vận tải biển quốc tế bị tắc nghẽn kéo dài 3 tuần khiến kho nguyên liệu của {COMPANY} chỉ còn đủ chạy thêm 10 ngày nữa! Giám đốc Vận hành báo cáo khẩn lên Chủ tịch!',
    choices: [
      {
        id: 'local_dual_source',
        label: 'Kích hoạt chuỗi cung ứng nội địa dự phòng & ký hợp đồng bao tiêu trực tiếp tại nhà máy trong nước',
        costMult: 0.14,
        valPct: 20,
        outcomeText: '{COMPANY} là doanh nghiệp duy nhất trong ngành không đứt hàng! Thị phần mở rộng vọt đẩy định giá tăng +20%!',
        happiness: 16,
        karma: 12,
        fame: 10,
      },
      {
        id: 'air_freight_express',
        label: 'Chi đậm thuê chuyên cơ vận tải hàng không nhập gấp linh kiện giữ đúng 100% lời hứa giao hàng cho đối tác lớn',
        costMult: 0.22,
        valPct: 14,
        outcomeText: 'Khách hàng quốc tế nể phục chữ Tín thép của {COMPANY}, ký gia hạn hợp đồng 5 năm (+14% định giá)!',
        happiness: 12,
        fame: 8,
      },
    ],
  },
  {
    id: 'ceo_glassdoor_viral_expose',
    title: 'Bài bóc phốt văn hóa tăng ca tại "{COMPANY}" bất ngờ lên Top tìm kiếm mạng xã hội!',
    prompt:
      'Một cựu quản lý bất mãn đăng bài ẩn danh tố bộ phận kinh doanh của {COMPANY} bị ép tăng ca không lương khiến ứng viên giỏi bắt đầu hủy lịch phỏng vấn!',
    choices: [
      {
        id: 'transparent_townhall_overtime',
        label: 'Mở cuộc họp toàn tập đoàn công khai, trả đủ 150% lương tăng ca và áp dụng chính sách nghỉ thứ Sáu cách tuần!',
        costMult: 0.12,
        valPct: 18,
        outcomeText: 'Làn sóng chỉ trích lập tức biến thành cơn mưa khen ngợi! {COMPANY} lọt Top 10 Nơi Làm Việc Tốt Nhất (+18% định giá)!',
        happiness: 18,
        karma: 20,
        fame: 14,
      },
      {
        id: 'legal_defamation_counter',
        label: 'Gửi công văn pháp lý đính chính kèm bằng chứng bảng chấm công minh bạch bác bỏ thông tin sai lệch',
        valPct: 8,
        outcomeText: 'Dư luận ổn định trở lại nhanh chóng, bảo vệ được uy tín thương hiệu của {COMPANY}.',
        happiness: 10,
      },
    ],
  },
  {
    id: 'ceo_ai_copilot_pivot',
    title: 'Làn sóng AI Tạo Sinh: Tái đào tạo 1.000 nhân sự hay sa thải thay bằng Bot?',
    prompt:
      'Hội đồng Tư vấn trình Chủ tịch bản kế hoạch đưa AI tự động hóa vào toàn bộ quy trình của {COMPANY}: hoặc cắt giảm 40% nhân viên ngay lập tức, hoặc chi vốn đào tạo họ làm chủ công cụ AI tăng gấp 3 sản lượng!',
    choices: [
      {
        id: 'upskill_human_plus_ai',
        label: 'Đầu tư Học viện AI nội bộ đào tạo lại 100% nhân sự — biến mỗi nhân viên thành "siêu chiến binh 300% năng suất"!',
        costMult: 0.15,
        valPct: 26,
        outcomeText: 'Năng suất {COMPANY} bùng nổ gấp 3 lần mà không ai mất việc! Báo chí quốc tế viết bài ca ngợi mô hình nhân văn (+26% định giá)!',
        happiness: 20,
        karma: 22,
        fame: 16,
      },
      {
        id: 'slash_headcount_margin',
        label: 'Cắt giảm nhanh 35% nhân sự dư thừa để tối ưu hóa lợi nhuận tiền mặt ngay trong quý này',
        cashMult: 0.45,
        valPct: 6,
        outcomeText: 'Thu về dòng tiền mặt tiết kiệm lớn nhưng sĩ khí nội bộ hơi trầm lắng trong ngắn hạn.',
        happiness: 4,
        karma: -14,
      },
    ],
  },
  {
    id: 'ceo_sovereign_fund_coinvest',
    title: 'Quỹ Đầu tư Chính phủ Singapore (Temasek/GIC) muốn rót vốn chiến lược vào "{COMPANY}"!',
    prompt:
      'Đại diện quỹ đầu tư quốc gia hàng đầu châu Á trực tiếp bay sang gặp Chủ tịch đề nghị rót vốn đồng hành đưa {COMPANY} mở rộng ra toàn khối ASEAN!',
    choices: [
      {
        id: 'strategic_asean_alliance',
        label: 'Chốt thỏa thuận đồng đầu tư mở trụ sở khu vực tại Singapore, giữ nguyên ghế Chủ tịch kiểm soát!',
        cashMult: 0.65,
        valPct: 30,
        outcomeText: 'Cú bắt tay lịch sử đưa {COMPANY} trở thành Kỳ Lân khu vực Đông Nam Á (+30% định giá & cổ tức tiền mặt khủng)!',
        happiness: 22,
        fame: 20,
      },
      {
        id: 'stay_100pct_private',
        label: 'Từ chối pha loãng cổ phần, giữ 100% quyền tự chủ gia tộc và tự phát triển bằng dòng tiền nội lực',
        valPct: 12,
        outcomeText: 'Giữ trọn 100% quyền sinh sát tại {COMPANY}, tăng trưởng chắc chắn từng bước!',
        happiness: 14,
      },
    ],
  },
  {
    id: 'ceo_patent_lawsuit_rival',
    title: 'Đối thủ số 1 đệ đơn kiện "{COMPANY}" vi phạm bằng sáng chế ngay trước mùa bán hàng!',
    prompt:
      'Tập đoàn đối thủ bất ngờ tung đơn kiện đòi tòa cấm lưu hành dòng sản phẩm chủ lực của {COMPANY} nhằm kìm hãm đà tăng trưởng thần tốc của bạn!',
    choices: [
      {
        id: 'counter_sue_prior_art',
        label: 'Thuê đội luật sư sở hữu trí tuệ hạng S tung bằng chứng phát minh trước đó và kiện ngược đòi bồi thường tổn hại!',
        costMult: 0.14,
        cashMult: 0.55,
        valPct: 22,
        outcomeText: 'Tòa tuyên {COMPANY} thắng kiện toàn diện! Đối thủ phải bồi thường tiền mặt và xin lỗi công khai (+22% định giá)!',
        happiness: 20,
        fame: 14,
      },
      {
        id: 'cross_license_peace',
        label: 'Đàm phán thỏa thuận chia sẻ chéo bằng sáng chế cùng nâng chuẩn toàn thị trường',
        valPct: 12,
        outcomeText: 'Biến thù thành bạn, hai bên cùng tiết kiệm hàng chục tỷ phí kiện tụng!',
        happiness: 14,
        karma: 10,
      },
    ],
  },
  {
    id: 'ceo_green_esg_bond',
    title: 'Phát hành Trái Phiếu Xanh Quốc Tế lãi suất siêu rẻ cho nhà máy Năng lượng Mặt trời của "{COMPANY}"',
    prompt:
      'Ngân hàng Châu Âu đề xuất bảo lãnh phát hành gói Trái Phiếu Xanh ESG lãi suất chỉ 3%/năm nếu {COMPANY} cam kết chuyển 80% nhà máy sang điện sạch trong 2 năm!',
    choices: [
      {
        id: 'go_netzero_leader',
        label: 'Ký cam kết Net-Zero ngay! Lắp điện mặt trời mái nhà toàn bộ hệ thống chi nhánh {COMPANY}!',
        costMult: 0.12,
        valPct: 24,
        outcomeText: 'Tiết kiệm 35% hóa đơn điện hàng năm lại nhận chứng nhận Doanh nghiệp Xanh dẫn đầu (+24% định giá)!',
        happiness: 18,
        karma: 20,
        fame: 16,
      },
      {
        id: 'defer_esg_focus_cash',
        label: 'Tạm hoãn đầu tư xanh để giữ tiền mặt tối đa chờ cơ hội thâu tóm thị trường',
        cashMult: 0.25,
        valPct: 5,
        outcomeText: 'Dự trữ tiền mặt dày dặn giúp {COMPANY} linh hoạt ứng phó biến động thị trường.',
        happiness: 10,
      },
    ],
  },
  {
    id: 'ceo_factory_strike',
    title: 'Công nhân nhà máy chính của "{COMPANY}" ngừng việc tập thể đòi cải thiện bữa ăn & phụ cấp!',
    prompt:
      'Sáng thứ Hai, 800 công nhân tại nhà máy lớn nhất của {COMPANY} tập trung ngoài cổng kiến nghị nâng chất lượng suất ăn ca và phụ cấp chuyên cần! Dây chuyền sản xuất đang tạm dừng!',
    choices: [
      {
        id: 'eat_canteen_raise_welfare',
        label: 'Đích thân Chủ tịch xuống nhà ăn thử suất cơm công nhân, sa thải đơn vị bếp ăn gian dối và tăng ngay 15% phụ cấp!',
        costMult: 0.1,
        valPct: 18,
        outcomeText: '800 công nhân reo hò trở lại dây chuyền tăng năng suất kỷ lục +30%! Hình ảnh Chủ tịch gần dân lan tỏa khắp cả nước (+18% định giá)!',
        happiness: 20,
        karma: 24,
        fame: 14,
      },
      {
        id: 'negotiate_union_bonus',
        label: 'Đối thoại trực tiếp với Công đoàn cam kết chia thưởng năng suất theo sản lượng thực tế từng tháng',
        valPct: 10,
        outcomeText: 'Nhà máy hoạt động lại ngay chiều hôm đó, hai bên đạt đồng thuận bền vững!',
        happiness: 12,
        karma: 12,
      },
    ],
  },
  {
    id: 'ceo_brand_ambassador_scandal',
    title: 'Đại sứ thương hiệu hạng A của "{COMPANY}" bất ngờ vướng bê bối đời tư chấn động!',
    prompt:
      'Chỉ 24 giờ sau khi {COMPANY} treo 500 biển quảng cáo lớn khắp cả nước, ngôi sao đại diện bỗng nổ ra scandal rúng động mạng xã hội! Khách hàng đòi gỡ hình ngay lập tức!',
    choices: [
      {
        id: 'swift_replace_everyday_heroes',
        label: 'Chấm dứt hợp đồng trong 2 tiếng theo điều khoản đạo đức, thay toàn bộ biển quảng cáo bằng gương mặt chính nhân viên & khách hàng thật của {COMPANY}!',
        costMult: 0.08,
        valPct: 22,
        outcomeText: 'Chiến dịch xử lý khủng hoảng xuất sắc nhất năm! Cộng đồng thả tim rần rần, doanh số tăng vọt (+22% định giá)!',
        happiness: 18,
        karma: 16,
        fame: 18,
      },
      {
        id: 'collect_breach_penalty',
        label: 'Kích hoạt điều khoản phạt vi phạm hình ảnh thu hồi trọn tiền bồi thường hợp đồng về két công ty',
        cashMult: 0.35,
        valPct: 8,
        outcomeText: 'Thu hồi sạch thiệt hại tài chính và giữ vững hình ảnh sạch của {COMPANY}!',
        happiness: 12,
      },
    ],
  },
  {
    id: 'ceo_board_coup_attempt',
    title: 'Âm mưu lật ghế Chủ tịch trong cuộc họp Đại hội Cổ đông bất thường của "{COMPANY}"!',
    prompt:
      'Một nhóm cổ đông thiểu số bí mật gom phiếu ủy quyền âm mưu bỏ phiếu bất tín nhiệm nhằm thâu tóm ghế điều hành {COMPANY} ngay tại Đại hội chiều nay!',
    choices: [
      {
        id: 'buyback_golden_share_crush',
        label: 'Tung đòn mua lại cổ phiếu quỹ kết hợp công bố báo cáo lãi kỷ lục khiến cổ đông nhỏ lẻ đồng loạt quay sang bầu cho bạn 92%!',
        costMult: 0.16,
        valPct: 26,
        outcomeText: 'Đập tan âm mưu đảo chính ngoạn mục! Quyền lực Chủ tịch của bạn tại {COMPANY} vững như bàn thạch (+26% định giá)!',
        happiness: 22,
        fame: 14,
      },
      {
        id: 'negotiate_seat_compromise',
        label: 'Khéo léo chia 1 ghế Cố vấn không quyền phủ quyết để hóa giải mâu thuẫn biến phe đối lập thành đồng minh',
        valPct: 12,
        outcomeText: 'Hội đồng Quản trị đoàn kết trở lại, cổ phiếu tăng điểm xanh mượt!',
        happiness: 14,
      },
    ],
  },
  {
    id: 'ceo_bigtech_buyout_bid',
    title: 'Gã khổng lồ Công nghệ Toàn cầu đề nghị hợp tác chiến lược độc quyền với "{COMPANY}"!',
    prompt:
      'Một tập đoàn nằm trong Top 10 Thế giới đánh giá rất cao mạng lưới chi nhánh của {COMPANY} và muốn tích hợp nền tảng của bạn vào hệ sinh thái 500 triệu người dùng của họ!',
    choices: [
      {
        id: 'revenue_share_global_api',
        label: 'Ký hợp tác chia sẻ doanh thu 70/30 giữ nguyên thương hiệu độc lập của {COMPANY} vươn ra toàn cầu!',
        cashMult: 0.5,
        valPct: 28,
        outcomeText: 'Thương hiệu {COMPANY} xuất hiện trên hàng trăm triệu thiết bị toàn thế giới (+28% định giá & dòng tiền khủng)!',
        happiness: 22,
        fame: 22,
      },
      {
        id: 'pilot_vietnam_first',
        label: 'Thử nghiệm hợp tác giai đoạn 1 tại thị trường Đông Nam Á trước để kiểm soát chặt chất lượng',
        valPct: 15,
        outcomeText: 'Giai đoạn thử nghiệm đạt tỷ lệ chuyển đổi siêu cao, mở đường cho hợp đồng tỷ đô tiếp theo!',
        happiness: 14,
      },
    ],
  },
  {
    id: 'ceo_tax_audit_surprise',
    title: 'Đoàn Thanh tra Thuế Liên ngành kiểm tra sổ sách 5 năm gần nhất của "{COMPANY}"!',
    prompt:
      'Đoàn thanh tra tới làm việc đột xuất rà soát toàn bộ hóa đơn đầu vào, khấu trừ VAT và thuế thu nhập doanh nghiệp của {COMPANY}!',
    choices: [
      {
        id: 'open_digital_erp_100pct',
        label: 'Mở toang hệ thống sổ sách ERP minh bạch 100% kèm chứng từ kiểm toán sạch bóng không tỳ vết!',
        valPct: 16,
        outcomeText: 'Đoàn thanh tra chấm {COMPANY} đạt chuẩn "Doanh nghiệp Tuân thủ Thuế Hạng A", được ưu tiên hoàn thuế siêu tốc (+16% định giá)!',
        happiness: 16,
        karma: 18,
      },
      {
        id: 'hire_tax_lawyers_settle',
        label: 'Cử đội luật sư thuế rà soát lại các khoản khấu trừ ưu đãi đầu tư công nghệ để tối ưu số thuế hợp pháp',
        cashMult: 0.28,
        valPct: 10,
        outcomeText: 'Không những vượt qua thanh tra êm đẹp mà còn được hoàn lại một khoản thuế ưu đãi R&D đáng kể!',
        happiness: 14,
      },
    ],
  },
  {
    id: 'ceo_global_franchise_boom',
    title: 'Hàng trăm nhà đầu tư tại Nhật Bản, Úc và Mỹ xin mở nhượng quyền thương hiệu "{COMPANY}"!',
    prompt:
      'Sau khi thương hiệu {COMPANY} gây sốt trên truyền thông quốc tế, bộ phận phát triển kinh doanh nhận được 150 hồ sơ xin mua quyền nhượng quyền thương hiệu ở nước ngoài!',
    choices: [
      {
        id: 'strict_master_franchise',
        label: 'Chọn lọc 5 đối tác Master Franchise mạnh nhất thu phí nhượng quyền trả trước khổng lồ + 6% doanh thu hàng năm!',
        cashMult: 0.7,
        valPct: 26,
        outcomeText: 'Biển hiệu {COMPANY} rực sáng tại Tokyo, Sydney và California! Dòng tiền phí bản quyền đổ về như thác (+26% định giá)!',
        happiness: 22,
        fame: 20,
      },
      {
        id: 'direct_flagship_first',
        label: 'Tự mở 1 cửa hàng Flagship chuẩn mực tại nước ngoài trước rồi mới mở nhượng quyền quy mô lớn',
        costMult: 0.14,
        valPct: 18,
        outcomeText: 'Flagship quốc tế đầu tiên cháy vé ngay tuần khai trương, nâng tầm giá trị thương hiệu {COMPANY} lên gấp bội!',
        happiness: 16,
        fame: 14,
      },
    ],
  },
];

/**
 * 6 Additional Military Career Dilemmas (Total: 7!)
 */
export const MILITARY_EXTRA_SCENARIOS: Omit<LifeEvent, 'minAge' | 'maxAge'>[] = [
  {
    id: 'role_mil_un_peacekeeping',
    title: 'Lệnh tuyển chọn Sĩ quan Mũ Nồi Xanh tham gia Gìn giữ Hòa bình Liên Hợp Quốc!',
    category: 'career',
    contextBadge: '🎖️ Tình huống Quân Ngũ',
    prompt:
      'Bộ Quốc phòng tuyển chọn những sĩ quan tinh nhuệ nhất sang Nam Sudan thực hiện nhiệm vụ xây dựng bệnh viện dã chiến & bảo vệ dân thường dưới lá cờ Liên Hợp Quốc!',
    choices: [
      {
        id: 'volunteer_blue_helmet',
        label: 'Xung phong lên đường làm rạng danh Quân đội Nhân dân Việt Nam trên trường quốc tế!',
        outcomes: [
          {
            text: 'Hoàn thành xuất sắc nhiệm kỳ được Liên Hợp Quốc trao Huy chương Vì Sự Nghiệp Hòa Bình & thưởng phụ cấp +180 triệu ₫!',
            delta: { cash: 180_000_000, karma: 26, fame: 18, smarts: 6, happiness: 22 },
          },
        ],
      },
      {
        id: 'train_home_unit',
        label: 'Ở lại chỉ huy huấn luyện lực lượng dự bị sẵn sàng chiến đấu bảo vệ biên cương Tổ quốc',
        outcomes: [
          {
            text: 'Đơn vị đạt danh hiệu Quyết Thắng toàn quân, nhận thưởng +45 triệu ₫!',
            delta: { cash: 45_000_000, health: 4, karma: 14, happiness: 14 },
          },
        ],
      },
    ],
  },
  {
    id: 'role_mil_typhoon_island_heli',
    title: 'Trực thăng cứu hộ ngư dân gặp nạn trên vùng biển bão cấp 12!',
    category: 'career',
    contextBadge: '🎖️ Tình huống Quân Ngũ',
    prompt:
      'Một tàu cá 12 ngư dân bị vỡ máy trôi dạt gần bãi đá ngầm giữa tâm bão! Thời tiết mù mịt nhưng nếu chờ thêm 2 tiếng con tàu sẽ chìm!',
    choices: [
      {
        id: 'launch_rescue_now',
        label: 'Vượt sóng gió thả dây tời cứu hộ đưa đủ 12 ngư dân lên bờ an toàn tuyệt đối!',
        outcomes: [
          {
            text: 'Cứu sống toàn bộ 12 ngư dân trở về trong vòng tay gia đình! Được phong tặng Bằng khen Dũng cảm +110 triệu ₫!',
            delta: { cash: 110_000_000, karma: 30, fame: 20, happiness: 24 },
          },
        ],
      },
      {
        id: 'navy_ship_escort',
        label: 'Điều tàu kiểm ngư công suất lớn phá sóng lai dắt cả người lẫn tàu cá về âu tàu tránh bão',
        outcomes: [
          {
            text: 'Bảo toàn trọn vẹn cả tính mạng lẫn con tàu mưu sinh của bà con ngư dân (+70 triệu ₫)!',
            delta: { cash: 70_000_000, karma: 24, smarts: 5, happiness: 18 },
          },
        ],
      },
    ],
  },
  {
    id: 'role_mil_fuel_skimming',
    title: 'Phát hiện kho hậu cần có dấu hiệu khai khống định mức nhiên liệu huấn luyện!',
    category: 'career',
    contextBadge: '🎖️ Tình huống Quân Ngũ',
    prompt:
      'Khi kiểm kê đột xuất sổ xuất kho, bạn phát hiện lượng dầu diesel hụt 15% bất thường so với giờ chạy xe cơ giới! Tay quản lý kho lén đưa phong bì 100 triệu xin bạn bỏ qua!',
    choices: [
      {
        id: 'report_military_inspector',
        label: 'Từ chối thẳng thừng và lập biên bản chuyển Thanh tra Quân đội xử lý nghiêm minh kỷ luật thép!',
        outcomes: [
          {
            text: 'Giữ sạch kỷ luật quân đội! Cấp trên tin tưởng giao bạn phụ trách ban thanh tra đơn vị (+60 triệu ₫ thưởng)!',
            delta: { cash: 60_000_000, karma: 24, happiness: 16 },
          },
        ],
      },
      {
        id: 'take_100m_ignore',
        label: 'Nhắm mắt ký xác nhận kiểm kê để đút túi 100 triệu ₫!',
        outcomes: [
          {
            weight: 1,
            text: 'Bỏ túi +100 triệu ₫ nhưng lòng đầy bất an trước kỷ luật quân đội.',
            delta: { cash: 100_000_000, karma: -26 },
          },
          {
            weight: 2,
            text: 'Tòa án Quân sự vào cuộc phát hiện đường dây rút ruột kho xăng! Bạn bị kỷ luật nghiêm và lãnh án!',
            delta: { happiness: -32, karma: -28 },
            prisonYears: 3,
            prisonReason: 'Nhận hối lộ bao che thất thoát tài sản hậu cần quân đội',
          },
        ],
      },
    ],
  },
  {
    id: 'role_mil_cyber_wargame',
    title: 'Diễn tập Tác chiến Không gian mạng & Drone cấp Toàn quân!',
    category: 'career',
    contextBadge: '🎖️ Tình huống Quân Ngũ',
    prompt:
      'Quân khu tổ chức hội thao tác chiến hiện đại sử dụng UAV trinh sát và tác chiến điện tử đối kháng trực tiếp giữa 2 sư đoàn!',
    choices: [
      {
        id: 'swarm_drone_tactics',
        label: 'Áp dụng chiến thuật bầy đàn UAV mồi nhử kết hợp chế áp sóng vô tuyến đánh bại đội bạn trong 18 phút!',
        outcomes: [
          {
            text: 'Đoạt Giải Nhất Toàn quân! Sáng kiến chiến thuật được đưa vào giáo trình Học viện Quân sự (+90 triệu ₫)!',
            delta: { cash: 90_000_000, smarts: 8, fame: 12, happiness: 20 },
          },
        ],
      },
      {
        id: 'fortress_electronic_shield',
        label: 'Xây dựng lưới phòng không điện tử nhiều tầng đánh chặn 100% mục tiêu bay thấp',
        outcomes: [
          {
            text: 'Giữ nguyên vẹn 100% căn cứ mô phỏng, nhận khen thưởng xuất sắc (+55 triệu ₫)!',
            delta: { cash: 55_000_000, smarts: 6, happiness: 15 },
          },
        ],
      },
    ],
  },
  {
    id: 'role_mil_border_smuggle_ambush',
    title: 'Mật phục giữa đêm sương mù chặn đoàn xe buôn lậu hàng cấm qua đường mòn biên giới!',
    category: 'career',
    contextBadge: '🎖️ Tình huống Quân Ngũ',
    prompt:
      'Lúc 1 giờ sáng nhiệt độ 8°C trên đỉnh núi biên giới, ống nhòm hồng ngoại phát hiện nhóm 10 đối tượng gùi hàng trắng chuẩn bị vượt suối vào nội địa!',
    choices: [
      {
        id: 'silent_encirclement_capture',
        label: 'Chỉ huy tổ tuần tra khép vòng vây im lặng, nổ pháo sáng khống chế tóm gọn 100% đối tượng cùng tang vật!',
        outcomes: [
          {
            text: 'Chặt đứt tuyến vận chuyển hàng cấm lớn nhất năm! Bộ Tư lệnh thưởng nóng +120 triệu ₫!',
            delta: { cash: 120_000_000, karma: 26, health: 3, fame: 14, happiness: 20 },
          },
        ],
      },
      {
        id: 'track_to_warehouse',
        label: 'Bám theo dấu vết từ xa phối hợp Công an tỉnh đánh sập luôn kho tập kết sâu trong nội địa',
        outcomes: [
          {
            text: 'Tóm trọn cả kẻ chủ mưu lẫn chân rết, lập chiến công vang dội (+95 triệu ₫)!',
            delta: { cash: 95_000_000, smarts: 7, karma: 22, happiness: 18 },
          },
        ],
      },
    ],
  },
  {
    id: 'role_mil_academy_lecturer',
    title: 'Học viện Lục quân mời bạn về thỉnh giảng môn Chiến thuật & Lãnh đạo Chỉ huy',
    category: 'career',
    contextBadge: '🎖️ Tình huống Quân Ngũ',
    prompt:
      'Sau nhiều chiến công xuất sắc, Ban Giám đốc Học viện mời bạn truyền thụ kinh nghiệm thực chiến cho khóa sĩ quan trẻ sắp tốt nghiệp!',
    choices: [
      {
        id: 'teach_modern_leadership',
        label: 'Nhận lời soạn bộ bài giảng thực chiến sống động truyền lửa yêu nước cho thế hệ sĩ quan mới!',
        outcomes: [
          {
            text: 'Bài giảng được bình chọn hay nhất năm, bạn nhận thêm phụ cấp nghiên cứu +60 triệu ₫ và uy tín lan rộng toàn quân!',
            delta: { cash: 60_000_000, smarts: 7, karma: 18, happiness: 18 },
          },
        ],
      },
      {
        id: 'field_demo_command',
        label: 'Dẫn học viên thẳng ra thao trường thực hành tình huống thực tế sinh tử',
        outcomes: [
          {
            text: 'Khóa học viên trưởng thành vượt bậc, ai cũng kính trọng gọi bạn là Vị Tướng Tài!',
            delta: { health: 4, karma: 16, happiness: 16 },
          },
        ],
      },
    ],
  },
];

/**
 * 6 Additional Politics Scenarios (Total: 7!)
 */
export const POLITICS_EXTRA_SCENARIOS: Omit<LifeEvent, 'minAge' | 'maxAge'>[] = [
  {
    id: 'role_pol_budget_deadlock',
    title: 'Phiên bỏ phiếu Ngân sách Giáo dục & Y tế căng thẳng đến phút chót!',
    category: 'career',
    contextBadge: '🏛️ Chính Trường',
    prompt:
      'Nghị trường chia rẽ gay gắt giữa đề xuất cắt ngân sách công xây tượng đài hay dồn 100% vốn xây 500 trường học & bệnh viện vùng sâu!',
    choices: [
      {
        id: 'pass_education_health_bill',
        label: 'Đăng đàn phát biểu đanh thép thuyết phục đa số phiếu thông qua gói đầu tư 100% cho Giáo dục & Y tế!',
        outcomes: [
          {
            text: 'Cử tri cả nước vỗ tay rần rần! Tỷ lệ tín nhiệm của bạn chạm đỉnh lịch sử và uy tín vang dội!',
            delta: { fame: 20, karma: 26, smarts: 5, happiness: 22 },
          },
        ],
      },
      {
        id: 'balanced_infra_bill',
        label: 'Điều phối dung hòa phân bổ 70% Giáo dục - Y tế và 30% hạ tầng giao thông kết nối vùng kinh tế',
        outcomes: [
          {
            text: 'Dự luật thông qua với 91% phiếu thuận — thể hiện tài năng điều phối chính trường bậc thầy!',
            delta: { fame: 14, smarts: 6, karma: 16, happiness: 16 },
          },
        ],
      },
    ],
  },
  {
    id: 'role_pol_foreign_summit',
    title: 'Đàm phán Hiệp định Thương mại & Miễn Thị Thực song phương tại Hội nghị Thượng đỉnh!',
    category: 'career',
    contextBadge: '🏛️ Chính Trường',
    prompt:
      'Đoàn đàm phán đối tác lớn đòi áp thuế cao lên nông sản và chip bán dẫn Việt Nam trước thềm lễ ký kết hiệp định!',
    choices: [
      {
        id: 'win_zero_tariff_deal',
        label: 'Đưa ra gói hợp tác chuỗi cung ứng đôi bên cùng thắng, đàm phán thành công thuế suất 0% cho hàng Việt!',
        outcomes: [
          {
            text: 'Hiệp định lịch sử mang lại hàng tỷ USD xuất khẩu cho đất nước! Bạn trở thành nhà ngoại giao xuất chúng!',
            delta: { cash: 150_000_000, fame: 24, smarts: 8, karma: 20, happiness: 22 },
          },
        ],
      },
      {
        id: 'cultural_diplomacy_tea',
        label: 'Mời nguyên thủ nước bạn thưởng trà sen cổ thụ bên hồ tạo không khí tin cậy tháo gỡ bế tắc',
        outcomes: [
          {
            text: 'Màn ngoại giao văn hóa mềm dẻo hóa giải căng thẳng, hiệp định ký kết thành công tốt đẹp!',
            delta: { fame: 16, smarts: 6, happiness: 16 },
          },
        ],
      },
    ],
  },
  {
    id: 'role_pol_typhoon_relief',
    title: 'Siêu bão đổ bộ miền Trung — đích thân chỉ đạo cứu trợ khẩn cấp tại hiện trường!',
    category: 'career',
    contextBadge: '🏛️ Chính Trường',
    prompt:
      'Nước lũ dâng cao chia cắt 12 xã miền núi! Ban cố vấn lo ngại an toàn khuyên bạn họp chỉ đạo từ văn phòng, nhưng bà con đang rất cần sự có mặt động viên trực tiếp!',
    choices: [
      {
        id: 'wade_flood_coordinate',
        label: 'Xắn quần lội nước trực tiếp tới tâm lũ chỉ đạo mở kho dự trữ quốc gia & điều xuồng cứu hộ từng hộ dân!',
        outcomes: [
          {
            text: 'Không một người dân nào bị bỏ lại phía sau! Tấm lòng vì dân của bạn làm nức lòng cử tri toàn quốc!',
            delta: { karma: 30, fame: 24, health: -3, happiness: 22 },
          },
        ],
      },
      {
        id: 'command_center_logistics',
        label: 'Lập Sở chỉ huy dã chiến ngay trung tâm tỉnh điều phối chính xác từng chuyến hàng cứu trợ không chồng chéo',
        outcomes: [
          {
            text: '100% nhu yếu phẩm đến tay người dân trong 12 giờ đầu, vận hành cực kỳ khoa học!',
            delta: { smarts: 6, karma: 22, fame: 14, happiness: 16 },
          },
        ],
      },
    ],
  },
  {
    id: 'role_pol_expressway_land',
    title: 'Dự án Đường Cao Tốc Bắc - Nam vướng giải phóng mặt bằng 200 hộ dân!',
    category: 'career',
    contextBadge: '🏛️ Chính Trường',
    prompt:
      '200 hộ dân lo ngại giá đền bù chưa sát thị trường và nơi tái định cư thiếu trường học nên chưa chịu bàn giao đất cho dự án cao tốc trọng điểm!',
    choices: [
      {
        id: 'build_modern_resettlement_first',
        label: 'Đối thoại trực tiếp với dân: xây xong khu tái định cư đẹp hơn nơi ở cũ có đủ trường học, công viên rồi mới di dời!',
        outcomes: [
          {
            text: '100% bà con vui vẻ bàn giao mặt bằng sớm hơn kế hoạch 3 tháng! Dự án cao tốc về đích kỷ lục!',
            delta: { karma: 28, fame: 20, smarts: 6, happiness: 22 },
          },
        ],
      },
      {
        id: 'market_price_audit',
        label: 'Thuê đơn vị định giá độc lập đảm bảo mức bồi thường công bằng sát giá thị trường nhất',
        outcomes: [
          {
            text: 'Tháo gỡ hoàn toàn điểm nghẽn minh bạch không một đơn thư khiếu kiện nào!',
            delta: { karma: 20, smarts: 5, happiness: 16 },
          },
        ],
      },
    ],
  },
  {
    id: 'role_pol_press_gaffe',
    title: 'Người phát ngôn của bạn lỡ lời gây bão tranh cãi trên mạng xã hội!',
    category: 'career',
    contextBadge: '🏛️ Chính Trường',
    prompt:
      'Trợ lý truyền thông của bạn trả lời phỏng vấn thiếu tế nhị về giá điện khiến mạng xã hội dậy sóng chỉ trích hướng thẳng về phía văn phòng bạn!',
    choices: [
      {
        id: 'own_apology_policy_action',
        label: 'Đích thân đăng đàn xin lỗi cầu thị, nhận trách nhiệm người đứng đầu và công bố ngay gói hỗ trợ hóa đơn điện cho hộ nghèo!',
        outcomes: [
          {
            text: 'Phong thái dám làm dám chịu hiếm có khiến dư luận xoay chiều ủng hộ bạn mạnh mẽ hơn bao giờ hết!',
            delta: { karma: 20, fame: 16, smarts: 5, happiness: 16 },
          },
        ],
      },
      {
        id: 'fire_aide_distance',
        label: 'Sa thải ngay trợ lý truyền thông và ra thông cáo phủ nhận liên quan',
        outcomes: [
          {
            text: 'Cơn bão dịu xuống sau vài ngày nhưng báo chí nhận xét bạn xử lý hơi lạnh lùng.',
            delta: { fame: -4, happiness: 2 },
          },
        ],
      },
    ],
  },
  {
    id: 'role_pol_citizen_petition',
    title: 'Buổi tiếp công dân định kỳ: Cụ bà 75 tuổi mang lá đơn kêu oan kéo dài 12 năm!',
    category: 'career',
    contextBadge: '🏛️ Chính Trường',
    prompt:
      'Một cụ bà mái tóc bạc phơ run run trao bạn xấp hồ sơ sờn rách 12 năm đi gõ cửa nhiều nơi đòi lại quyền lợi đất đai bị thu hồi sai quy trình!',
    choices: [
      {
        id: 'personal_taskforce_resolve',
        label: 'Lập tổ công tác đặc biệt đích thân bạn giám sát, giải quyết dứt điểm trả lại công bằng cho cụ bà trong 30 ngày!',
        outcomes: [
          {
            text: 'Cụ bà cầm cuốn sổ đỏ mới khóc nức nở cảm ơn! Câu chuyện truyền cảm hứng giúp niềm tin cử tri dành cho bạn đạt 99%!',
            delta: { karma: 30, fame: 22, happiness: 24 },
          },
        ],
      },
      {
        id: 'formal_referral_track',
        label: 'Ký phiếu chuyển đơn kèm thời hạn bắt buộc báo cáo kết quả cho cơ quan thanh tra địa phương',
        outcomes: [
          {
            text: 'Hồ sơ được rà soát lại nghiêm túc và giải quyết thỏa đáng sau 3 tháng.',
            delta: { karma: 16, happiness: 12 },
          },
        ],
      },
    ],
  },
];

/**
 * 6 Additional Royalty Scenarios (Total: 7!)
 */
export const ROYALTY_EXTRA_SCENARIOS: Omit<LifeEvent, 'minAge' | 'maxAge'>[] = [
  {
    id: 'role_roy_incognito_street',
    title: 'Vi hành cải trang thường dân dạo chợ đêm khám phá đời sống thực của thần dân!',
    category: 'fame',
    contextBadge: '👑 Hoàng Gia',
    prompt:
      'Mệt mỏi với lễ nghi cung đình gò bó, bạn muốn lẻn ra khỏi Hoàng cung mặc áo phông bình dị ăn phở vỉa hè nghe dân chúng nói thật về triều đình!',
    choices: [
      {
        id: 'incognito_listen_reform',
        label: 'Cải trang đi ăn phở, trò chuyện cùng bác xe ôm & tiểu thương rồi về ban sắc lệnh giảm thuế chợ cho dân nghèo!',
        outcomes: [
          {
            text: 'Dân chúng phát hiện vị quý tộc vi hành nhân hậu liền tung hô vang trời! Uy vọng Hoàng tộc tăng vọt!',
            delta: { karma: 26, fame: 20, happiness: 22 },
          },
        ],
      },
      {
        id: 'pay_royal_tip_street',
        label: 'Ăn xong tô phở ngon tuyệt liền thưởng nóng 50 triệu ₫ giúp quán nhỏ sửa sang khang trang!',
        outcomes: [
          {
            text: 'Quán phở nổi tiếng khắp thành phố, lòng bạn ngập tràn niềm vui giản dị!',
            delta: { cash: -50_000_000, karma: 22, happiness: 20 },
          },
        ],
      },
    ],
  },
  {
    id: 'role_roy_missing_crown_jewel',
    title: 'Viên Hồng Ngọc trên Vương Miện cổ bất ngờ biến mất 2 giờ trước Đại Lễ Hoàng Gia!',
    category: 'fame',
    contextBadge: '👑 Hoàng Gia',
    prompt:
      'Đội thị vệ Hoàng cung tá hỏa báo cáo viên hồng ngọc 80 carat biểu tượng vương quyền không thấy trong tủ kính! 50 nguyên thủ quốc tế đã yên vị ngoài Đại sảnh!',
    choices: [
      {
        id: 'deduce_palace_thief',
        label: 'Bình tĩnh phong tỏa nội cung kiểm tra camera ẩn — tóm gọn tên quản gia gian manh giấu ngọc trong lọ hoa cẩm tú cầu!',
        outcomes: [
          {
            text: 'Đại lễ diễn ra huy hoàng rực rỡ đúng phút giây thiêng liêng! Cả Hoàng tộc bái phục sự sắc sảo của bạn!',
            delta: { smarts: 8, fame: 18, happiness: 22 },
          },
        ],
      },
      {
        id: 'wear_humble_silver_crown',
        label: 'Hiên ngang đội chiếc vòng nguyệt quế giản dị tuyên bố "Vương quyền nằm ở lòng dân chứ không ở viên đá quý!"',
        outcomes: [
          {
            text: 'Bài phát biểu đi vào lịch sử! Nhân dân và truyền thông quốc tế cảm phục tầm vóc bậc minh quân!',
            delta: { karma: 24, fame: 24, happiness: 20 },
          },
        ],
      },
    ],
  },
  {
    id: 'role_roy_charity_gala_record',
    title: 'Đêm Tiệc Đấu Giá Từ Thiện Hoàng Cung gây quỹ xây Bệnh viện Nhi!',
    category: 'fame',
    contextBadge: '👑 Hoàng Gia',
    prompt:
      'Hàng trăm tỷ phú và quý tộc châu Âu quy tụ tại cung điện của bạn trong đêm dạ tiệc đấu giá bảo vật gây quỹ mổ tim miễn phí cho trẻ em!',
    choices: [
      {
        id: 'donate_royal_painting',
        label: 'Hiến tặng bức tranh sơn dầu do chính tay bạn vẽ để khuấy động phiên đấu giá đạt mức kỷ lục!',
        outcomes: [
          {
            text: 'Bức tranh được chốt giá 15 tỷ ₫ cứu sống hàng nghìn em nhỏ! Hoàng tộc vinh danh bạn là Biểu Tượng Nhân Ái!',
            delta: { karma: 30, fame: 24, happiness: 24 },
          },
        ],
      },
      {
        id: 'host_diplomatic_ball',
        label: 'Trực tiếp khiêu vũ mở màn & kết nối các tỷ phú đồng tài trợ Quỹ Học Bổng Hoàng Gia',
        outcomes: [
          {
            text: 'Đêm tiệc lộng lẫy thành công mỹ mãn, gây quỹ vượt 200% mục tiêu!',
            delta: { karma: 22, fame: 18, looks: 3, happiness: 18 },
          },
        ],
      },
    ],
  },
  {
    id: 'role_roy_tabloid_paparazzi',
    title: 'Báo lá cải chầu chực săn tin đời tư Hoàng gia bằng ống kính siêu xa!',
    category: 'fame',
    contextBadge: '👑 Hoàng Gia',
    prompt:
      'Một tờ báo lá cải tung tin đồn thổi về những bữa tiệc xa hoa của Hoàng gia nhằm kích động sự bất mãn trong dân chúng!',
    choices: [
      {
        id: 'open_palace_public_tour',
        label: 'Mở cửa khuôn viên vườn Hoàng cung miễn phí cho người dân vào tham quan & công khai minh bạch quỹ từ thiện!',
        outcomes: [
          {
            text: 'Tờ báo lá cải mất sạch uy tín còn người dân yêu mến sự gần gũi minh bạch của Hoàng gia gấp bội!',
            delta: { karma: 22, fame: 20, happiness: 18 },
          },
        ],
      },
      {
        id: 'royal_pr_lawsuit',
        label: 'Để Ban Pháp chế Hoàng gia khởi kiện buộc tờ báo đăng cải chính và quyên tiền bồi thường cho quỹ từ thiện',
        outcomes: [
          {
            text: 'Thắng kiện giòn giã thu về +500 triệu ₫ sung công quỹ thiện nguyện!',
            delta: { cash: 500_000_000, karma: 14, fame: 12, happiness: 14 },
          },
        ],
      },
    ],
  },
  {
    id: 'role_roy_constitution_petition',
    title: 'Đoàn trí thức trẻ dâng kiến nghị hiện đại hóa Hoàng gia & chuyển đổi số quốc gia!',
    category: 'fame',
    contextBadge: '👑 Hoàng Gia',
    prompt:
      'Một nhóm nhà khoa học & sinh viên trẻ gửi thỉnh nguyện thư mong Hoàng gia bảo trợ sáng kiến Chính phủ Điện tử & Năng lượng Xanh nhưng phe quý tộc bảo thủ lại phản đối gay gắt!',
    choices: [
      {
        id: 'champion_modernization',
        label: 'Đứng về phía tương lai! Ban Sắc lệnh Hoàng gia bảo trợ Quỹ Khởi nghiệp Khoa học & Chuyển đổi Xanh!',
        outcomes: [
          {
            text: 'Thế hệ trẻ tôn bạn là Vị Hoàng Thân Khai Sáng! Đất nước chuyển mình rực rỡ!',
            delta: { smarts: 7, karma: 24, fame: 22, happiness: 22 },
          },
        ],
      },
      {
        id: 'honor_tradition_gradual',
        label: 'Dung hòa giữ gìn nghi lễ truyền thống ngàn năm đồng thời mở phòng nghiên cứu đổi mới từng bước',
        outcomes: [
          {
            text: 'Cả phe bảo thủ lẫn giới trẻ đều tâm phục khẩu phục tài trị quốc ôn hòa của bạn!',
            delta: { smarts: 5, karma: 16, happiness: 16 },
          },
        ],
      },
    ],
  },
  {
    id: 'role_roy_rival_monarch_banquet',
    title: 'Quốc yến đón tiếp Quốc vương nước láng giềng — cuộc đấu trí ngoại giao trên bàn tiệc!',
    category: 'fame',
    contextBadge: '👑 Hoàng Gia',
    prompt:
      'Trong bữa quốc yến long trọng, vị Quốc vương nước bạn khéo léo thách bạn một ván cờ và bài phát biểu ứng khẩu về quan hệ hữu nghị hai vương quốc!',
    choices: [
      {
        id: 'brilliant_speech_chess_draw',
        label: 'Ứng khẩu bài diễn văn hùng tráng đầy trí tuệ và khéo léo đánh ván cờ hòa cực đẹp giữ thể diện đôi bên!',
        outcomes: [
          {
            text: 'Hai vương quốc ký kết hiệp ước hòa bình & thương mại trăm năm! Bạn nhận lễ vật hoàng gia trị giá +1 tỷ ₫!',
            delta: { cash: 1_000_000_000, smarts: 7, fame: 20, happiness: 20 },
          },
        ],
      },
      {
        id: 'checkmate_show_strength',
        label: 'Chiếu hết ván cờ trong 18 nước thể hiện bản lĩnh trí tuệ tuyệt đỉnh của vương triều bạn!',
        outcomes: [
          {
            text: 'Vị Quốc vương bật cười sảng khoái bái phục khí phách của bạn và tặng thanh bảo kiếm quý!',
            delta: { smarts: 6, fame: 18, happiness: 18 },
          },
        ],
      },
    ],
  },
];

/**
 * 6 Additional Pro Athlete Scenarios (Total: 7!)
 */
export const PRO_ATHLETE_EXTRA_SCENARIOS: Omit<LifeEvent, 'minAge' | 'maxAge'>[] = [
  {
    id: 'role_ath_europe_transfer_war',
    title: 'Kỳ chuyển nhượng bùng nổ: Hai CLB khổng lồ châu Âu tranh nhau mua đứt bạn!',
    category: 'fame',
    contextBadge: '⚽ Siêu Sao Thể Thao',
    prompt:
      'Phong độ hủy diệt mùa này khiến người đại diện báo tin 2 câu lạc bộ hàng đầu châu Âu đều đặt lên bàn phí lót tay 1,5 tỷ ₫ giành chữ ký của bạn!',
    choices: [
      {
        id: 'loyalty_supermax_bonus',
        label: 'Tận dụng sức nóng ký gia hạn hợp đồng "Siêu Hợp Đồng" ở lại cống hiến cho người hâm mộ câu lạc bộ hiện tại!',
        outcomes: [
          {
            text: 'Cổ động viên dựng tượng tri ân lòng trung thành của bạn kèm thưởng ký mới +1,2 tỷ ₫!',
            delta: { cash: 1_200_000_000, fame: 22, karma: 18, happiness: 22 },
          },
        ],
      },
      {
        id: 'global_brand_clause',
        label: 'Đàm phán giữ 100% bản quyền hình ảnh cá nhân khi gia hạn để bùng nổ hợp đồng quảng cáo quốc tế!',
        outcomes: [
          {
            text: 'Hàng loạt thương hiệu toàn cầu đổ tiền ký tài trợ giúp bạn thu về +1,6 tỷ ₫!',
            delta: { cash: 1_600_000_000, smarts: 5, fame: 20, happiness: 20 },
          },
        ],
      },
    ],
  },
  {
    id: 'role_ath_acl_scare',
    title: 'Đau nhói dây chằng đầu gối ngay trước trận Bán kết giải Quốc tế!',
    category: 'health',
    contextBadge: '⚽ Siêu Sao Thể Thao',
    prompt:
      'Trong buổi tập chiến thuật cuối cùng, đầu gối bạn khựng nhẹ gây đau nhói! Bác sĩ khuyên nghỉ ngơi 1 trận để tránh đứt dây chằng ACL, nhưng HLV muốn bạn tiêm giảm đau ra sân!',
    choices: [
      {
        id: 'trust_medical_recover_finals',
        label: 'Lắng nghe bác sĩ nghỉ Bán kết phục hồi chuyên sâu rồi bung hết 100% sức mạnh ở trận Chung kết!',
        outcomes: [
          {
            text: 'Đội bạn vượt qua Bán kết và bạn trở lại khỏe như hổ ghi cú đúp vô địch Chung kết (+600 triệu ₫)!',
            delta: { cash: 600_000_000, health: 6, smarts: 5, fame: 18, happiness: 20 },
          },
        ],
      },
      {
        id: 'painkiller_play_hero',
        label: 'Tiêm giảm đau cắn răng ra sân chiến đấu ngay trận Bán kết!',
        outcomes: [
          {
            weight: 1,
            text: 'Chiến thắng nghẹt thở đầy quả cảm khiến khán giả rơi nước mắt vì ý chí sắt đá (+450 triệu ₫)!',
            delta: { cash: 450_000_000, fame: 22, health: -12, happiness: 14 },
          },
          {
            weight: 1,
            text: 'Chấn thương nặng hơn phải bó bột phục hồi 3 tháng trời!',
            delta: { health: -20, happiness: -14, stress: 12 },
          },
        ],
      },
    ],
  },
  {
    id: 'role_ath_rival_trashtalk',
    title: 'Đội trưởng đối thủ chế nhạo khiêu khích cực gắt ngay giữa sân đấu!',
    category: 'fame',
    contextBadge: '⚽ Siêu Sao Thể Thao',
    prompt:
      'Phút 75 khi tỉ số đang hòa căng như dây đàn, cầu thủ đội bạn liên tục tiểu xảo thúc cùi chỏ và buông lời xúc phạm hòng dụ bạn ăn thẻ đỏ đuổi khỏi sân!',
    choices: [
      {
        id: 'smile_score_winner',
        label: 'Giữ cái đầu lạnh băng, mỉm cười bỏ qua rồi tung pha độc diễn ghi bàn ấn định chiến thắng ngay trước mặt hắn!',
        outcomes: [
          {
            text: 'Khoảnh khắc ăn mừng lạnh lùng trở thành biểu tượng thể thao của năm! Nhận thưởng Cầu thủ Xuất sắc nhất trận (+380 triệu ₫)!',
            delta: { cash: 380_000_000, fame: 20, smarts: 5, karma: 14, happiness: 22 },
          },
        ],
      },
      {
        id: 'headbutt_red_card',
        label: 'Nóng máu húc đầu trả đũa thẳng vào mặt gã đối thủ xấu chơi!',
        outcomes: [
          {
            text: 'Trọng tài rút thẻ đỏ trực tiếp! Đội thua ngược và bạn bị phạt treo giò 4 trận!',
            delta: { cash: -120_000_000, fame: -10, happiness: -18, karma: -10 },
          },
        ],
      },
    ],
  },
  {
    id: 'role_ath_sneaker_war',
    title: 'Hai gã khổng lồ giày thể thao Nike & Adidas đấu thầu chữ ký của bạn!',
    category: 'money',
    contextBadge: '⚽ Siêu Sao Thể Thao',
    prompt:
      'Sức hút của bạn đang cháy rực khắp châu Á! Hai hãng đồ thể thao lớn nhất hành tinh tranh nhau mời bạn làm gương mặt đại diện dòng giày Chữ Ký riêng!',
    choices: [
      {
        id: 'royalty_pct_deal',
        label: 'Chọn hãng chịu chia 5% doanh thu bán từng đôi giày chữ ký mang tên bạn thay vì chỉ nhận cục tiền cứng!',
        outcomes: [
          {
            text: 'Đôi giày chữ ký của bạn cháy hàng 200.000 đôi ngay tuần đầu ra mắt! Tiền bản quyền đổ về +1,4 tỷ ₫!',
            delta: { cash: 1_400_000_000, fame: 24, smarts: 6, happiness: 22 },
          },
        ],
      },
      {
        id: 'charity_youth_cleats',
        label: 'Ký hợp đồng kèm điều kiện hãng tặng 5.000 đôi giày thi đấu miễn phí cho trẻ em nghèo yêu thể thao',
        outcomes: [
          {
            text: 'Hành động đẹp lay động triệu trái tim! Bạn nhận +850 triệu ₫ và danh tiếng siêu sạch!',
            delta: { cash: 850_000_000, karma: 26, fame: 20, happiness: 22 },
          },
        ],
      },
    ],
  },
  {
    id: 'role_ath_false_doping',
    title: 'Sốc: Mẫu thử doping bất ngờ báo dương tính giả do uống nhầm thuốc cảm!',
    category: 'career',
    contextBadge: '⚽ Siêu Sao Thể Thao',
    prompt:
      'Ủy ban Chống Doping gửi thông báo khẩn vì phát hiện vết hoạt chất nhẹ trong mẫu thử — hóa ra do loại siro ho bạn mua ngoài tiệm tuần trước!',
    choices: [
      {
        id: 'independent_lab_clear',
        label: 'Yêu cầu xét nghiệm ngay Mẫu B độc lập kèm hóa đơn thuốc ho và báo cáo minh bạch toàn bộ lên Liên đoàn!',
        outcomes: [
          {
            text: 'Mẫu B chứng minh 100% trong sạch vô tình! Bạn được xóa án oan ngay lập tức và tiếp tục tỏa sáng!',
            delta: { karma: 14, smarts: 5, happiness: 16 },
          },
        ],
      },
      {
        id: 'hire_sports_lawyer',
        label: 'Thuê luật sư thể thao quốc tế kháng cáo chứng minh nồng độ vi lượng không mang tính kích thích',
        outcomes: [
          {
            text: 'Kháng cáo thắng lợi hoàn toàn, danh dự sự nghiệp được bảo toàn nguyên vẹn!',
            delta: { cash: -80_000_000, smarts: 4, happiness: 14 },
          },
        ],
      },
    ],
  },
  {
    id: 'role_ath_locker_room_rift',
    title: 'Phòng thay đồ chia rẽ giữa nhóm cầu thủ ngoại binh và cầu thủ nội trước trận Derby!',
    category: 'career',
    contextBadge: '⚽ Siêu Sao Thể Thao',
    prompt:
      'Sau 2 trận thua liên tiếp, phòng thay đồ căng thẳng cực độ khi hai nhóm cầu thủ đổ lỗi cho nhau không chịu chuyền bóng!',
    choices: [
      {
        id: 'captain_bbq_unity',
        label: 'Tự bỏ tiền bao cả đội bữa tiệc BBQ ngoài trời, đứng ra gắn kết mọi người thành một khối thép trước trận Derby!',
        costCash: 30_000_000,
        outcomes: [
          {
            text: 'Cả đội ra sân phối hợp như thêu hoa dệt gấm thắng hủy diệt 4-0! Ban lãnh đạo thưởng toàn đội +500 triệu ₫!',
            delta: { cash: 500_000_000, karma: 20, fame: 16, happiness: 22 },
          },
        ],
      },
      {
        id: 'tactical_film_session',
        label: 'Kéo cả đội xem lại băng hình phân tích sòng phẳng không thiên vị để cùng sửa sai chiến thuật',
        outcomes: [
          {
            text: 'Mâu thuẫn tan biến, đội bóng bước vào chuỗi 8 trận bất bại liên tiếp (+250 triệu ₫)!',
            delta: { cash: 250_000_000, smarts: 6, happiness: 16 },
          },
        ],
      },
    ],
  },
];

/**
 * 6 Additional Showbiz Star & Astronaut Scenarios (Total: 7!)
 */
export const SPECIAL_STAR_EXTRA_SCENARIOS: Omit<LifeEvent, 'minAge' | 'maxAge'>[] = [
  {
    id: 'role_star_oscar_speech',
    title: 'Giây phút vỡ òa: Tên bạn được xướng lên tại Đêm Trao Giải Danh Giá Nhất Năm!',
    category: 'fame',
    contextBadge: '🌟 Đỉnh Cao Ngôi Sao',
    prompt:
      'Ánh đèn chiếu rọi khắp khán phòng trước 50 triệu khán giả truyền hình trực tiếp khi bạn bước lên sân khấu cầm chiếc Cúp Vàng danh giá phát biểu!',
    choices: [
      {
        id: 'inspire_youth_vietnam',
        label: 'Phát biểu đầy cảm xúc tri ân cha mẹ, quê hương Việt Nam và tiếp lửa cho hàng triệu bạn trẻ dám ước mơ lớn!',
        outcomes: [
          {
            text: 'Bài phát biểu gây sốt toàn cầu! Hợp đồng tầm cỡ quốc tế ồ ạt đổ về mang lại +950 triệu ₫!',
            delta: { cash: 950_000_000, fame: 28, karma: 22, happiness: 24 },
          },
        ],
      },
      {
        id: 'witty_memorable_joke',
        label: 'Mở màn bằng câu đùa duyên dáng khiến cả khán phòng cười ồ thích thú rồi gửi lời cảm ơn sâu sắc tới ekip hậu trường',
        outcomes: [
          {
            text: 'Báo chí quốc tế ca ngợi sức hút duyên dáng đẳng cấp ngôi sao toàn cầu (+650 triệu ₫)!',
            delta: { cash: 650_000_000, fame: 22, looks: 3, happiness: 20 },
          },
        ],
      },
    ],
  },
  {
    id: 'role_star_paparazzi_ambush',
    title: 'Đám tay săn ảnh (Paparazzi) vây kín cổng nhà lúc nửa đêm làm phiền gia đình bạn!',
    category: 'fame',
    contextBadge: '🌟 Đỉnh Cao Ngôi Sao',
    prompt:
      'Hơn chục ống kính máy ảnh chớp đèn flash liên hồi ngay trước cửa nhà bạn cố chọc giận để chụp khoảnh khắc bạn nổi nóng giật tít câu view!',
    choices: [
      {
        id: 'bring_hot_coffee_classy',
        label: 'Mỉm cười mang mấy ly trà nóng ra mời phóng viên, tạo dáng chụp đẹp 2 phút rồi lịch sự xin họ giữ bình yên cho gia đình!',
        outcomes: [
          {
            text: 'Đám phóng viên ngỡ ngàng tâm phục khẩu phục, đồng loạt viết bài ca ngợi nhân cách vàng của bạn!',
            delta: { fame: 18, karma: 18, happiness: 18 },
          },
        ],
      },
      {
        id: 'legal_privacy_notice',
        label: 'Bình tĩnh kéo rèm gọi bảo vệ khu đô thị và luật sư xử lý đúng quyền riêng tư',
        outcomes: [
          {
            text: 'Đám đông giải tán êm thấm trong 10 phút, gia đình ngủ ngon trọn giấc!',
            delta: { smarts: 4, stress: -6, happiness: 12 },
          },
        ],
      },
    ],
  },
  {
    id: 'role_star_costar_diva',
    title: 'Đồng nghiệp hạng A đột ngột mắc "bệnh ngôi sao" đòi sửa toàn bộ kịch bản quay!',
    category: 'fame',
    contextBadge: '🌟 Đỉnh Cao Ngôi Sao',
    prompt:
      'Cả đoàn phim/dự án 150 con người đang chờ bấm máy cảnh cao trào nhưng bạn diễn nổi tiếng khóa cửa phòng chờ đòi tăng thêm đất diễn cho mình!',
    choices: [
      {
        id: 'improv_win_win_scene',
        label: 'Gõ cửa trò chuyện chân thành, cùng đạo diễn viết lại cảnh đối diễn đôi xuất thần để cả hai cùng tỏa sáng!',
        outcomes: [
          {
            text: 'Cảnh quay trở thành phân đoạn kinh điển nhất năm! Bạn nhận thưởng doanh thu phòng vé +720 triệu ₫!',
            delta: { cash: 720_000_000, fame: 20, karma: 16, smarts: 5, happiness: 20 },
          },
        ],
      },
      {
        id: 'stand_firm_director',
        label: 'Ủng hộ đạo diễn giữ nguyên kịch bản nghệ thuật gốc để bảo vệ chất lượng tác phẩm',
        outcomes: [
          {
            text: 'Tác phẩm đạt điểm đánh giá phê bình 9.4/10 tuyệt đối (+420 triệu ₫)!',
            delta: { cash: 420_000_000, fame: 14, happiness: 16 },
          },
        ],
      },
    ],
  },
  {
    id: 'role_star_deepfake_scandal',
    title: 'Kẻ xấu dùng AI ghép mặt bạn quảng cáo thuốc giả & tiền ảo lừa đảo!',
    category: 'fame',
    contextBadge: '🌟 Đỉnh Cao Ngôi Sao',
    prompt:
      'Hàng trăm quảng cáo chạy tràn lan trên Facebook dùng gương mặt và giọng nói AI giống bạn như đúc kêu gọi người hâm mộ nạp tiền đầu tư lừa đảo!',
    choices: [
      {
        id: 'live_warning_sue_scammers',
        label: 'Lập tức mở livestream cảnh báo fan, phối hợp Công an & nền tảng gỡ sạch 100% clip giả mạo!',
        outcomes: [
          {
            text: 'Ngăn chặn kịp thời hàng chục nghìn fan bị lừa! Cộng đồng càng tin yêu và bảo vệ bạn hết mình!',
            delta: { karma: 24, fame: 18, smarts: 4, happiness: 18 },
          },
        ],
      },
      {
        id: 'hire_cyber_takedown',
        label: 'Thuê đội bảo vệ thương hiệu quốc tế quét bản quyền tự động xóa sạch mọi video giả trong 24 giờ',
        costCash: 40_000_000,
        outcomes: [
          {
            text: 'Sạch bóng quảng cáo giả trong 1 ngày, uy tín thương hiệu cá nhân an toàn tuyệt đối!',
            delta: { fame: 10, stress: -8, happiness: 14 },
          },
        ],
      },
    ],
  },
  {
    id: 'role_star_charity_concert',
    title: 'Tổ chức Đêm Nhạc / Sự Kiện Cộng Đồng quy tụ 50 nghệ sĩ cứu trợ vùng bão lũ!',
    category: 'fame',
    contextBadge: '🌟 Đỉnh Cao Ngôi Sao',
    prompt:
      'Thiên tai gây thiệt hại nặng nề, bạn có tầm ảnh hưởng cực lớn có thể đứng ra kêu gọi cả giới giải trí chung tay tổ chức đêm thiện nguyện không cát-xê!',
    choices: [
      {
        id: 'headline_mega_charity',
        label: 'Tự bỏ tiền túi 100 triệu lo sân khấu âm thanh để 100% tiền bán vé & quyên góp đi thẳng xây nhà chống lũ cho bà con!',
        costCash: 100_000_000,
        outcomes: [
          {
            text: 'Đêm diễn quyên góp kỷ lục 35 tỷ ₫ xây 400 ngôi nhà mới! Tên tuổi bạn đi vào lòng công chúng như một huyền thoại!',
            delta: { karma: 35, fame: 28, happiness: 25 },
          },
        ],
      },
      {
        id: 'donate_auction_item',
        label: 'Đem bộ trang phục biểu diễn kỷ niệm lên đấu giá ủng hộ toàn bộ cho Quỹ Cứu Trợ',
        outcomes: [
          {
            text: 'Góp phần mang lại hàng trăm triệu đồng ấm áp nghĩa đồng bào!',
            delta: { karma: 22, fame: 16, happiness: 18 },
          },
        ],
      },
    ],
  },
  {
    id: 'role_star_hollywood_mars_call',
    title: 'Cơ hội thế kỷ: Lời mời tham gia siêu dự án Toàn cầu (Hollywood / Sứ mệnh Sao Hỏa)!',
    category: 'fame',
    contextBadge: '🌟 Đỉnh Cao Ngôi Sao',
    prompt:
      'Một dự án tầm cỡ nhân loại trị giá hàng trăm triệu USD vừa gửi thư mời đích danh bạn góp mặt đại diện châu Á — nhưng đòi hỏi 6 tháng huấn luyện khắc nghiệt không ngừng nghỉ!',
    choices: [
      {
        id: 'accept_historic_leap',
        label: 'Chấp nhận thử thách thế kỷ! Dốc 200% sức lực ghi danh tên tuổi người Việt vào lịch sử toàn cầu!',
        outcomes: [
          {
            text: 'Siêu dự án bùng nổ khắp 180 quốc gia! Bạn nhận thù lao khủng +1,8 tỷ ₫ và vị thế Biểu Tượng Quốc Tế!',
            delta: { cash: 1_800_000_000, fame: 30, smarts: 6, health: -4, happiness: 25 },
          },
        ],
      },
      {
        id: 'negotiate_creative_producer',
        label: 'Đàm phán tham gia với vai trò Đồng Sản Xuất & Cố Vấn để vừa nắm bản quyền vừa giữ sức khỏe bền bỉ',
        outcomes: [
          {
            text: 'Thương vụ thông minh mang về +1,1 tỷ ₫ dòng tiền bản quyền lâu dài!',
            delta: { cash: 1_100_000_000, smarts: 7, fame: 20, happiness: 20 },
          },
        ],
      },
    ],
  },
];

/**
 * 6 Additional Mafia & Owned Casino Scenarios (Total: 7!)
 */
export const MAFIA_CASINO_EXTRA_SCENARIOS: Omit<LifeEvent, 'minAge' | 'maxAge'>[] = [
  {
    id: 'role_maf_rival_port_turf',
    title: 'Băng nhóm đối thủ kéo quân định chiếm bến cảng làm ăn của anh em ta!',
    category: 'crime',
    contextBadge: '🐉 Thế Giới Ngầm',
    prompt:
      'Đàn em hớt hải báo tin băng Sói Đen vừa cử 20 tay anh chị sang dằn mặt chủ kho hàng ở địa bàn của bạn để tranh mối bảo kê!',
    choices: [
      {
        id: 'diplomatic_boss_summit',
        label: 'Đích thân hẹn đại ca bên kia uống trà đàm phán phân chia lợi nhuận & tuyến vận tải sòng phẳng khỏi đổ máu!',
        outcomes: [
          {
            text: 'Khí chất Bố Già khiến đối thủ nể phục bắt tay liên minh chia cổ phần hàng tháng (+750 triệu ₫)!',
            delta: { cash: 750_000_000, smarts: 6, happiness: 16, karma: -8 },
          },
        ],
      },
      {
        id: 'economic_squeeze_out',
        label: 'Thu mua luôn cổ phần công ty vận tải biển cắt sạch đường làm ăn của chúng bằng tiền hợp pháp!',
        outcomes: [
          {
            text: 'Đòn đánh tài chính không tốn một viên đạn khiến băng đối thủ tự tan rã, bạn thu lợi +900 triệu ₫!',
            delta: { cash: 900_000_000, smarts: 8, happiness: 18, karma: -6 },
          },
        ],
      },
    ],
  },
  {
    id: 'role_maf_whale_50b_shoe',
    title: 'Tỷ phú "Cá Voi" nước ngoài đặt cược 1 ván Baccarat duy nhất 5 tỷ tại sảnh VIP!',
    category: 'money',
    contextBadge: '🎰 Đế Chế Sòng Bạc',
    prompt:
      'Một vị khách siêu VIP đáp chuyên cơ riêng tới sảnh VIP đặt 1 tay bài khổng lồ — nếu thắng nhà cái phải chi nóng hàng tỷ đồng, còn nếu thua bạn thắng lớn nhất năm!',
    choices: [
      {
        id: 'accept_high_limit_vip',
        label: 'Chơi đúng đẳng cấp Sòng bạc Hoàng gia: nhận thẳng tay cược lớn bằng bộ bài mới khui minh bạch 100%!',
        outcomes: [
          {
            weight: 3,
            text: 'Nhà cái thắng đẹp 9 điểm tự nhiên! Bạn thu gọn +1,4 tỷ ₫ lợi nhuận, vị tỷ phú cười hào sảng hẹn tháng sau quay lại!',
            delta: { cash: 1_400_000_000, fame: 10, happiness: 20 },
          },
          {
            weight: 1,
            text: 'Vị tỷ phú rút đúng 9 nút thắng mất 400 triệu ₫, nhưng uy tín trả tiền sòng phẳng giúp hàng chục khách VIP mới kéo tới!',
            delta: { cash: -400_000_000, fame: 14, happiness: 4 },
          },
        ],
      },
      {
        id: 'cap_table_limit_safe',
        label: 'Áp trần giới hạn cược an toàn quản trị rủi ro dòng tiền cho sòng bạc',
        outcomes: [
          {
            text: 'Kiểm soát rủi ro chuẩn mực, vẫn thu gọn +350 triệu ₫ lợi nhuận đều đặn trong đêm!',
            delta: { cash: 350_000_000, smarts: 4, happiness: 12 },
          },
        ],
      },
    ],
  },
  {
    id: 'role_maf_lieutenant_coup',
    title: 'Phát hiện tay chân thân tín lén cấu kết lập quỹ đen hòng soán ngôi!',
    category: 'crime',
    contextBadge: '🐉 Thế Giới Ngầm',
    prompt:
      'Quân sư báo cáo gã phó tướng bạn tin tưởng đang bí mật cắt xén 20% tiền thu về và lôi kéo vài đàn em trẻ lập băng riêng!',
    choices: [
      {
        id: 'confront_audit_exile',
        label: 'Triệu tập họp kín tung đủ sổ sách đối chất trước toàn băng, buộc hắn hoàn trả đủ tiền rồi trục xuất vĩnh viễn!',
        outcomes: [
          {
            text: 'Thu hồi sạch +620 triệu ₫ và toàn bộ anh em phục tùng tuyệt đối uy quyền sắt đá của bạn!',
            delta: { cash: 620_000_000, smarts: 6, happiness: 16 },
          },
        ],
      },
      {
        id: 'assign_far_branch',
        label: 'Điệu hổ ly sơn: phong chức hữu danh vô thực điều hắn ra quản lý kho bãi xa để thu hồi quyền lực trong êm đẹp',
        outcomes: [
          {
            text: 'Hóa giải nguy cơ nội loạn gọn ghẽ không gây tiếng động cho cảnh sát chú ý!',
            delta: { smarts: 7, stress: -6, happiness: 12 },
          },
        ],
      },
    ],
  },
  {
    id: 'role_maf_charity_cover',
    title: 'Xây dựng vỏ bọc "Nhà Hảo Tâm Doanh Nhân Thành Đạt" tài trợ bệnh viện & cầu dân sinh!',
    category: 'money',
    contextBadge: '🐉 Thế Giới Ngầm',
    prompt:
      'Quân sư hiến kế: muốn đế chế ngầm tồn tại vững bền hàng chục năm thì cần tẩy trắng hình ảnh bằng các dự án từ thiện thật sự giúp ích cho người nghèo địa phương!',
    choices: [
      {
        id: 'build_bridges_schools',
        label: 'Chi 150 triệu xây cầu bê tông và trao học bổng thật tâm cho trẻ em nghèo vùng ven (Chi 150 tr)',
        costCash: 150_000_000,
        outcomes: [
          {
            text: 'Bà con địa phương cực kỳ yêu quý kính nể bạn, uy tín xã hội lẫn vận khí nhân quả đều khởi sắc rực rỡ!',
            delta: { karma: 28, fame: 16, happiness: 18 },
          },
        ],
      },
      {
        id: 'open_clean_restaurant_chain',
        label: 'Đầu tư mở chuỗi nhà hàng ẩm thực hợp pháp 100% tạo công ăn việc làm cho anh em hoàn lương',
        outcomes: [
          {
            text: 'Dòng tiền sạch sinh lời đều đặn +480 triệu ₫/năm, nhiều đàn em rửa tay gác kiếm làm ăn lương thiện!',
            delta: { cash: 480_000_000, karma: 18, happiness: 18 },
          },
        ],
      },
    ],
  },
  {
    id: 'role_maf_interpol_tip',
    title: 'Mật báo nóng: Đường dây tài chính ngầm sắp bị thanh tra liên ngành rà soát!',
    category: 'crime',
    contextBadge: '🐉 Thế Giới Ngầm',
    prompt:
      'Nguồn tin mật báo động đêm nay cơ quan chức năng sẽ mở đợt tổng kiểm tra các tụ điểm giải trí & dòng tiền bất thường quanh khu vực!',
    choices: [
      {
        id: 'full_clean_shutdown_week',
        label: 'Lập tức đóng cửa tạm dừng mọi hoạt động mạo hiểm, dọn sạch sổ sách chuyển toàn bộ sang kinh doanh hợp pháp đúng thuế!',
        outcomes: [
          {
            text: 'Đợt kiểm tra đi qua không tìm thấy bất kỳ vi phạm nào! Bạn bình an vô sự 100%!',
            delta: { smarts: 7, karma: 10, stress: -10, happiness: 14 },
          },
        ],
      },
      {
        id: 'ignore_keep_running',
        label: 'Chủ quan cứ tiếp tục mở sới thu tiền mặt như bình thường',
        outcomes: [
          {
            weight: 1,
            text: 'May mắn đợt kiểm tra bỏ sót khu phố của bạn, thu thêm +400 triệu ₫!',
            delta: { cash: 400_000_000, karma: -14 },
          },
          {
            weight: 2,
            text: 'Lực lượng chức năng ập vào kiểm tra bất ngờ! Bị phạt nặng và truy cứu trách nhiệm!',
            delta: { cash: -300_000_000, happiness: -28 },
            prisonYears: 3,
            prisonReason: 'Tổ chức hoạt động kinh doanh phi pháp không giấy phép',
          },
        ],
      },
    ],
  },
  {
    id: 'role_maf_corrupt_official_raise',
    title: 'Kẻ môi giới đòi tăng gấp đôi "tiền bôi trơn" hàng quý!',
    category: 'crime',
    contextBadge: '🐉 Thế Giới Ngầm',
    prompt:
      'Gã trung gian tham lam bất ngờ đòi nâng mức phí bảo kê gấp đôi dù doanh thu tháng này không tăng!',
    choices: [
      {
        id: 'cut_ties_go_legit',
        label: 'Cắt đứt thẳng tay với kẻ tham lam, chuẩn hóa giấy phép kinh doanh hợp pháp 100% khỏi lệ thuộc bố con thằng nào!',
        outcomes: [
          {
            text: 'Giấy phép đầy đủ hợp pháp khiến kẻ tham lam cứng họng rút lui, bạn tiết kiệm hàng trăm triệu mỗi năm (+350 triệu ₫)!',
            delta: { cash: 350_000_000, smarts: 6, karma: 14, happiness: 18 },
          },
        ],
      },
      {
        id: 'counter_intel_leverage',
        label: 'Dùng đầu óc mưu lược đàm phán cứng giữ nguyên mức cũ và mở rộng thêm nguồn khách VIP',
        outcomes: [
          {
            text: 'Giữ vững biên lợi nhuận sòng bạc ổn định (+260 triệu ₫)!',
            delta: { cash: 260_000_000, smarts: 5, happiness: 12 },
          },
        ],
      },
    ],
  },
];

/**
 * 6 Additional University & Student Career-Prep Scenarios
 */
export const UNIVERSITY_EXTRA_SCENARIOS: Omit<LifeEvent, 'minAge' | 'maxAge'>[] = [
  {
    id: 'role_uni_startup_hackathon',
    title: 'Cuộc thi Khởi Nghiệp Sinh Viên Toàn Quốc — giải thưởng 100 triệu ₫!',
    category: 'school',
    contextBadge: '🎓 Tình huống Đại Học',
    prompt:
      'Trường Đại học tổ chức cuộc thi Khởi nghiệp Đổi mới Sáng tạo với các nhà đầu tư thật ngồi ghế giám khảo! Nhóm bạn của {COWORKER} đang thiếu trưởng nhóm thuyết trình gọi vốn!',
    choices: [
      {
        id: 'lead_pitch_win_100m',
        label: 'Nhận vai Trưởng nhóm hoàn thiện mô hình kinh doanh và thuyết trình bùng nổ trước hội đồng Shark!',
        outcomes: [
          {
            text: 'Giành Quán quân toàn quốc ẵm trọn giải thưởng +80 triệu ₫ cùng lời mời thực tập lương cao từ tập đoàn lớn!',
            delta: { cash: 80_000_000, smarts: 8, fame: 10, happiness: 20 },
          },
        ],
      },
      {
        id: 'build_prototype_tech',
        label: 'Tập trung hoàn thiện sản phẩm mẫu chạy mượt không lỗi để ghi điểm tuyệt đối phần kỹ thuật',
        outcomes: [
          {
            text: 'Đạt Giải Nhì kèm học bổng doanh nghiệp +35 triệu ₫!',
            delta: { cash: 35_000_000, smarts: 6, happiness: 14 },
          },
        ],
      },
    ],
  },
  {
    id: 'role_uni_exchange_japan',
    title: 'Cơ hội săn Học bổng Trao đổi 1 học kỳ tại Nhật Bản / Châu Âu!',
    category: 'school',
    contextBadge: '🎓 Tình huống Đại Học',
    prompt:
      'Khoa chỉ có duy nhất 2 suất trao đổi sinh viên quốc tế tài trợ 100% học phí! Vòng phỏng vấn tiếng Anh & kiến thức chuyên ngành diễn ra cuối tuần này!',
    choices: [
      {
        id: 'ace_exchange_interview',
        label: 'Ôn tập ngày đêm, thể hiện tư duy toàn cầu sắc bén xuất sắc giành suất học bổng danh giá!',
        outcomes: [
          {
            text: 'Trúng tuyển Học bổng Quốc tế (+45 triệu ₫ sinh hoạt phí)! Tầm nhìn & ngoại ngữ của bạn nâng lên tầm cao mới!',
            delta: { cash: 45_000_000, smarts: 10, happiness: 20 },
          },
        ],
      },
      {
        id: 'stay_paid_internship',
        label: 'Ở lại nhận suất thực tập sinh có lương tại công ty đầu ngành để sớm có kinh nghiệm thực chiến',
        outcomes: [
          {
            text: 'Tích lũy kinh nghiệm dày dặn kèm thu nhập thực tập +30 triệu ₫!',
            delta: { cash: 30_000_000, smarts: 6, happiness: 14 },
          },
        ],
      },
    ],
  },
  {
    id: 'role_uni_group_freerider',
    title: 'Đồ án kết thúc môn: 3 thành viên nhóm "lặn mất tăm" sát hạn nộp 12 tiếng!',
    category: 'school',
    contextBadge: '🎓 Tình huống Đại Học',
    prompt:
      'Chỉ còn 12 tiếng nữa phải nộp bài tập lớn chiếm 50% điểm môn học nhưng trong nhóm 4 người, chỉ có mình bạn làm — còn lại đều nhắn "tối nay tao bận đi sinh nhật người yêu"!',
    choices: [
      {
        id: 'carry_and_log_contribution',
        label: 'Tự hoàn thiện đồ án điểm A+ xuất sắc rồi đính kèm bảng phân công minh bạch % đóng góp nộp giảng viên {BOSS}!',
        outcomes: [
          {
            text: 'Giảng viên {BOSS} chấm riêng bạn điểm 10 tròn trĩnh và khen ngợi sự công bằng bản lĩnh!',
            delta: { smarts: 7, karma: 10, happiness: 16 },
          },
        ],
      },
      {
        id: 'rally_all_night_coffee',
        label: 'Gọi điện thẳng thắn kéo bằng được cả nhóm ra quán cà phê 24h cùng nhau cày xuyên đêm tới sáng!',
        outcomes: [
          {
            text: 'Cả nhóm hoàn thành bài cực chất, từ lười biếng biến thành hội bạn thân cực kỳ gắn kết!',
            delta: { smarts: 5, karma: 14, happiness: 16 },
          },
        ],
      },
    ],
  },
  {
    id: 'role_uni_dorm_noodle_alarm',
    title: 'Nấu lẩu mì tôm chui lúc 1 giờ sáng làm kích hoạt chuông báo cháy Ký túc xá!',
    category: 'school',
    contextBadge: '🎓 Đời Sống Sinh Viên',
    prompt:
      'Cả phòng ký túc xá đang đói cồn cào rủ nhau cắm nồi lẩu mini lậu — khói bốc nghi ngút đúng lúc cảm biến báo cháy trên trần nhà hú còi inh ỏi đánh thức 500 sinh viên!',
    choices: [
      {
        id: 'admit_pay_fine_clean',
        label: 'Chủ động đứng ra nhận lỗi nghiêm túc với bác bảo vệ, cam kết không tái phạm để phòng không bị đuổi khỏi KTX!',
        outcomes: [
          {
            text: 'Bác bảo vệ thấy bạn trung thực dễ thương nên chỉ nhắc nhở nhẹ kèm phạt lau hành lang 1 buổi!',
            delta: { karma: 12, happiness: 10 },
          },
        ],
      },
      {
        id: 'hide_pot_act_sleep',
        label: 'Nhanh như cắt giấu nồi lẩu vào tủ quần áo rồi trùm chăn giả vờ đang ngủ say!',
        outcomes: [
          {
            text: 'Mùi sa tế tôm bốc nồng nặc cả phòng làm bác bảo vệ bật cười lắc đầu lập biên bản cả đám!',
            delta: { happiness: 6, stress: 4 },
          },
        ],
      },
    ],
  },
  {
    id: 'role_uni_internship_offer',
    title: 'Buổi Ngày Hội Việc Làm (Career Fair): Tập đoàn Đa quốc gia phỏng vấn trực tiếp tại chỗ!',
    category: 'school',
    contextBadge: '🎓 Tình huống Đại Học',
    prompt:
      'Gian hàng của tập đoàn công nghệ & tài chính hàng đầu đang tổ chức thử thách Giải Case Study 15 phút để chọn thẳng Management Trainee lương khởi điểm siêu cao!',
    choices: [
      {
        id: 'crush_case_study_english',
        label: 'Xung phong bước lên bảng trắng giải gọn bài toán kinh doanh bằng tiếng Anh lưu loát!',
        outcomes: [
          {
            text: 'Giám đốc Nhân sự ấn tượng tuyệt đối, trao ngay học bổng tài năng +40 triệu ₫ và thư mời làm việc chờ sẵn khi tốt nghiệp!',
            delta: { cash: 40_000_000, smarts: 8, fame: 8, happiness: 20 },
          },
        ],
      },
      {
        id: 'network_collect_contacts',
        label: 'Trò chuyện sâu với 10 anh chị cựu sinh viên để hiểu rõ lộ trình thăng tiến thực tế của ngành',
        outcomes: [
          {
            text: 'Thu hoạch bộ bí kíp nghề nghiệp cực quý giá và mở rộng mạng lưới cố vấn chất lượng!',
            delta: { smarts: 6, happiness: 14 },
          },
        ],
      },
    ],
  },
  {
    id: 'role_uni_plagiarism_frame',
    title: 'Bạn cùng lớp {COWORKER} mượn bài luận tham khảo rồi nộp nguyên xi khiến cả hai bị nghi đạo văn!',
    category: 'school',
    contextBadge: '🎓 Tình huống Đại Học',
    prompt:
      'Bạn tốt bụng cho {COWORKER} mượn bài tiểu luận để xem bố cục, nào ngờ họ nộp nguyên bản trước bạn 10 phút! Giảng viên {BOSS} gọi cả hai lên đối chất!',
    choices: [
      {
        id: 'show_google_docs_history',
        label: 'Bình tĩnh mở lịch sử chỉnh sửa Google Docs từng phút một chứng minh 100% bài viết là chất xám của bạn!',
        outcomes: [
          {
            text: 'Sự thật rõ ràng 100%! Bạn được điểm A+ xứng đáng và rút ra bài học quý giá về bảo vệ thành quả lao động!',
            delta: { smarts: 6, karma: 12, happiness: 16 },
          },
        ],
      },
      {
        id: 'forgive_ask_retest',
        label: 'Chứng minh mình viết gốc nhưng xin giảng viên cho {COWORKER} cơ hội làm bài bổ sung thay vì đình chỉ học',
        outcomes: [
          {
            text: 'Thầy {BOSS} khen tấm lòng nhân hậu sắc bén của bạn, còn {COWORKER} hối hận sửa sai hoàn toàn!',
            delta: { karma: 20, happiness: 16 },
          },
        ],
      },
    ],
  },
];
