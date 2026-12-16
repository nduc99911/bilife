import { LifeEvent } from '../types/game';

/**
 * 36 Deep Occupational Dilemmas covering ALL 12 Career Tracks (3 per track, 4 BitLife-style choices each)
 * Placeholders {BOSS}, {COWORKER}, {JOB_TITLE} are dynamically hydrated with real NPC names at runtime!
 */
export const TRACK_CAREER_SCENARIOS: Record<string, Omit<LifeEvent, 'minAge' | 'maxAge'>[]> = {
  // ======================== 1. SOFTWARE ENGINEER (KỸ SƯ PHẦN MỀM) ========================
  software_eng: [
    {
      id: 'job_it_prod_crash',
      title: 'Thảm họa sập Database lúc 2 giờ sáng',
      category: 'career',
      contextBadge: '💻 Tình huống Nghề IT',
      prompt:
        'Đúng đêm thứ Sáu trước đợt Flash Sale lớn nhất năm, đồng nghiệp {COWORKER} lỡ tay chạy nhầm lệnh xóa bảng dữ liệu thanh toán trên Production rồi hoảng loạn cầu cứu bạn (đang giữ vị trí {JOB_TITLE}) giấu nhẹm Sếp {BOSS}!',
      choices: [
        {
          id: 'restore_transparent',
          label: 'Thức trắng đêm khôi phục bản Backup rồi báo cáo minh bạch giải pháp chặn lỗi',
          outcomes: [
            {
              text: 'Hệ thống sống lại sau 22 phút! Sếp {BOSS} khen ngợi bản lĩnh cứu nguy xuất sắc và đề bạt tăng lương nóng!',
              delta: { smarts: 5, stress: 8, karma: 8, happiness: 6 },
              jobPerformanceDelta: 22,
              salaryRaisePct: 14,
            },
          ],
        },
        {
          id: 'hero_solo_promo',
          label: 'Tự tay viết script cứu 100% dữ liệu rồi gửi thẳng lên Tổng Giám đốc lấy công đầu',
          outcomes: [
            {
              weight: 3,
              minSmarts: 75,
              text: 'Màn cứu thua thần sầu làm Ban Giám đốc trầm trồ — bạn được ĐẶC CÁCH THĂNG CHỨC ngay giữa năm!',
              delta: { happiness: 14, smarts: 4, karma: -4 },
              promoteJob: true,
              jobPerformanceDelta: 25,
            },
            {
              weight: 1,
              text: 'Vội vàng chạy script chưa test kỹ làm lệch số dư ví khách hàng, bị Sếp {BOSS} khiển trách nặng!',
              delta: { happiness: -10, stress: 12 },
              jobPerformanceDelta: -18,
            },
          ],
        },
        {
          id: 'cover_for_bribe',
          label: 'Ra giá bắt {COWORKER} chuyển khoản 40 triệu "phí bịt miệng & sửa hộ"',
          outcomes: [
            {
              weight: 2,
              text: '{COWORKER} run rẩy chuyển đủ 40 triệu trong đêm, mọi dấu vết log được bạn dọn sạch bong!',
              delta: { cash: 40_000_000, karma: -14, happiness: 5 },
            },
            {
              weight: 1,
              text: '{COWORKER} ghi âm cuộc ngã giá nộp lên Phòng Nhân sự — cả hai cùng bị cảnh cáo trừ KPI!',
              delta: { happiness: -12, karma: -10 },
              jobPerformanceDelta: -25,
            },
          ],
        },
        {
          id: 'turn_off_phone',
          label: 'Bật chế độ máy bay trùm chăn ngủ tiếp: "Ngoài giờ hành chính miễn làm phiền!"',
          outcomes: [
            {
              text: 'Sáng thứ Bảy công ty thiệt hại tiền tỷ, Sếp {BOSS} gọi tên bạn đầu tiên trong cuộc họp khẩn!',
              delta: { stress: -8, happiness: 3 },
              jobPerformanceDelta: -20,
            },
          ],
        },
      ],
    },
    {
      id: 'job_it_poach_source',
      title: 'Lời gạ gẫm đánh cắp mã nguồn lõi',
      category: 'career',
      contextBadge: '💻 Tình huống Nghề IT',
      prompt:
        'Một quỹ đối thủ nước ngoài bí mật hẹn gặp bạn ở quán cà phê sang trọng, đặt lên bàn phong bì 600 triệu ₫ tiền mặt nếu bạn chép trộm thuật toán AI lõi của công ty mang sang đầu quân cho họ.',
      choices: [
        {
          id: 'reject_trap_rival',
          label: 'Từ chối thẳng thừng và cài bẫy ngược báo Ban An ninh Bảo mật công ty',
          outcomes: [
            {
              text: 'Công ty chặn đứng vụ gián điệp công nghệ! Bạn được tuyên dương trước toàn tập đoàn kèm thưởng nóng 120 triệu ₫!',
              delta: { cash: 120_000_000, karma: 15, happiness: 12 },
              promoteJob: true,
            },
          ],
        },
        {
          id: 'negotiate_counter_raise',
          label: 'Dùng thư mời hợp pháp của đối thủ ép Sếp {BOSS} tăng 25% lương để giữ người',
          outcomes: [
            {
              weight: 3,
              text: 'Sếp {BOSS} toát mồ hôi sợ mất trụ cột công nghệ nên ký duyệt tăng lương ngay lập tức!',
              delta: { happiness: 10, smarts: 3 },
              salaryRaisePct: 25,
            },
            {
              weight: 1,
              text: 'Sếp {BOSS} phật ý vì thấy bạn thiếu trung thành (-12% thiện cảm KPI).',
              delta: { happiness: -5 },
              jobPerformanceDelta: -12,
            },
          ],
        },
        {
          id: 'steal_usb_code',
          label: 'Cắm USB chép sạch mã nguồn lúc nửa đêm để ôm trọn 600 triệu ₫',
          outcomes: [
            {
              weight: 2,
              text: 'Phi vụ trót lọt trong bóng tối! Ví bạn phồng to thêm 600 triệu ₫ tiền tươi không ai hay biết.',
              delta: { cash: 600_000_000, karma: -25, stress: 14, happiness: 8 },
            },
            {
              weight: 2,
              text: 'Hệ thống DLP báo động đỏ ngay khi cắm USB! Công an Kinh tế ập tới còng tay bạn tại bàn làm việc!',
              delta: { happiness: -30, karma: -20 },
              fireJob: true,
              prisonYears: 3,
              prisonReason: 'Xâm phạm bí mật kinh doanh & đánh cắp mã nguồn doanh nghiệp',
            },
          ],
        },
        {
          id: 'sell_fake_buggy_code',
          label: 'Chép cho đối thủ bộ code rác đầy bug ngầm để vừa ăn 600 triệu vừa troll chúng',
          outcomes: [
            {
              text: 'Cao tay! Đối thủ ôm đống code lỗi sập hệ thống mà không dám kiện vì giao dịch chui, bạn ẵm gọn 600 triệu!',
              delta: { cash: 600_000_000, smarts: 6, happiness: 15, karma: -8 },
            },
          ],
        },
      ],
    },
    {
      id: 'job_it_ai_backdoor',
      title: 'Phát hiện lỗ hổng làm tròn tiền lẻ trong App',
      category: 'career',
      contextBadge: '💻 Tình huống Nghề IT',
      prompt:
        'Khi review code module ví điện tử, bạn phát hiện một đoạn mã lén trích 200 đồng tiền lẻ từ mỗi giao dịch chuyển vào tài khoản nặc danh — nghi vấn chính Sếp {BOSS} là người gài vào!',
      choices: [
        {
          id: 'audit_board_report',
          label: 'Thu thập log chữ ký số gửi thẳng lên Hội đồng Quản trị & Kiểm toán nội bộ',
          outcomes: [
            {
              text: 'Sếp {BOSS} bị cách chức ngay trong chiều! Bạn được bổ nhiệm lên thay ghế nóng trong tiếng vỗ tay!',
              delta: { karma: 16, happiness: 15, fame: 6 },
              promoteJob: true,
            },
          ],
        },
        {
          id: 'patch_quietly',
          label: 'Âm thầm vá sạch lỗ hổng như một bản cập nhật bảo mật bình thường',
          outcomes: [
            {
              text: 'Bạn chặn đứng thất thoát êm thấm mà không gây sóng gió chính trị công sở.',
              delta: { smarts: 4, karma: 6 },
              jobPerformanceDelta: 12,
            },
          ],
        },
        {
          id: 'hijack_wallet_address',
          label: 'Sửa địa chỉ nhận tiền lẻ sang ví ngầm của chính mình (kiểu Office Space)',
          outcomes: [
            {
              weight: 2,
              text: 'Tiền lẻ chảy rỉ rả suốt năm gom thành 320 triệu ₫ chảy êm vào túi bạn!',
              delta: { cash: 320_000_000, karma: -22, happiness: 9 },
            },
            {
              weight: 2,
              text: 'Sai một dấu chấm thập phân làm rút nhầm 3,2 tỷ trong 1 đêm — bị đuổi việc và truy tố ngay lập tức!',
              delta: { happiness: -28 },
              fireJob: true,
              prisonYears: 4,
              prisonReason: 'Sử dụng mạng máy tính chiếm đoạt tài sản tài chính',
            },
          ],
        },
      ],
    },
  ],

  // ======================== 2. DOCTOR (BÁC SĨ BỆNH VIỆN) ========================
  doctor: [
    {
      id: 'job_doc_vip_bribe',
      title: 'Chiếc phong bì 300 triệu trước phòng mổ',
      category: 'career',
      contextBadge: '🩺 Tình huống Y Khoa',
      prompt:
        'Người nhà một đại gia bất động sản nhét vào túi áo blouse của bạn ({JOB_TITLE}) chiếc phong bì dày 300 triệu ₫, yêu cầu đẩy ca mổ dịch vụ của ông ta chen ngang trước một bệnh nhân cấp cứu nghèo vừa nhập viện.',
      choices: [
        {
          id: 'triage_ethics',
          label: 'Trả lại phong bì ngay trước camera hành lang, ưu tiên mổ cứu bệnh nhân nguy kịch trước',
          outcomes: [
            {
              text: 'Ca cấp cứu thành công ngoạn mục! Video từ chối phong bì lan truyền khiến Ban Giám đốc đặc cách khen thưởng bạn!',
              delta: { karma: 18, happiness: 14, fame: 12 },
              jobPerformanceDelta: 22,
              promoteJob: true,
            },
          ],
        },
        {
          id: 'double_shift_both',
          label: 'Từ chối phong bì nhưng huy động thêm kíp trực đứng mổ thông 10 tiếng cứu trọn cả hai ca',
          outcomes: [
            {
              text: 'Cả hai bệnh nhân đều qua cơn nguy kịch! Đại gia cảm phục quyên tặng khoa bạn máy thở mới toanh!',
              delta: { health: -5, stress: 10, karma: 15, happiness: 12, cash: 50_000_000 },
              salaryRaisePct: 15,
            },
          ],
        },
        {
          id: 'take_envelope_swap',
          label: 'Lén đút túi 300 triệu rồi đổi lịch phòng mổ chiều lòng vị đại gia',
          outcomes: [
            {
              weight: 2,
              text: 'May mắn bệnh nhân kia vẫn kịp mổ ở phòng bên cạnh, bạn ẵm êm 300 triệu tiền cảm ơn ngầm.',
              delta: { cash: 300_000_000, karma: -22, stress: 10 },
            },
            {
              weight: 2,
              text: 'Người nhà bệnh nhân nghèo làm đơn tố cáo lên Thanh tra Sở Y tế — bạn bị đình chỉ và sa thải ngay lập tức!',
              delta: { happiness: -26, karma: -20, fame: -15 },
              fireJob: true,
            },
          ],
        },
      ],
    },
    {
      id: 'job_doc_chief_error',
      title: 'Chẩn đoán sai của Trưởng khoa',
      category: 'career',
      contextBadge: '🩺 Tình huống Y Khoa',
      prompt:
        'Trong buổi hội chẩn sáng, Sếp {BOSS} kết luận vội vàng và chỉ định phác đồ thuốc có nguy cơ sốc phản vệ cao cho bệnh nhân, trong khi đồng nghiệp {COWORKER} sợ uy Sếp nên cúi đầu im thin thít.',
      choices: [
        {
          id: 'evidence_speak_up',
          label: 'Đưa kết quả xét nghiệm sinh hóa phản biện khoa học nhưng khéo léo giữ thể diện cho Sếp',
          outcomes: [
            {
              text: 'Sếp {BOSS} giật mình nhận ra sơ suất, âm thầm đổi phác đồ cứu sống bệnh nhân và cực kỳ nể chuyên môn của bạn!',
              delta: { smarts: 6, karma: 14, happiness: 10 },
              jobPerformanceDelta: 20,
              salaryRaisePct: 12,
            },
          ],
        },
        {
          id: 'expose_in_front_all',
          label: 'Chỉ thẳng sai lầm của {BOSS} trước mặt Hội đồng Y khoa Bệnh viện',
          outcomes: [
            {
              weight: 2,
              minSmarts: 82,
              text: 'Viện trưởng gật gù thán phục trình độ sắc bén và cất nhắc bạn vượt cấp!',
              delta: { happiness: 12, fame: 8, karma: 10 },
              promoteJob: true,
            },
            {
              weight: 1,
              text: 'Bệnh nhân an toàn nhưng Sếp {BOSS} thù vặt xếp lịch trực đêm Tết dày đặc cho bạn!',
              delta: { stress: 15, happiness: -6 },
              jobPerformanceDelta: -10,
            },
          ],
        },
        {
          id: 'stay_silent_follow',
          label: 'Im lặng làm theo y lệnh cấp trên cho yên thân',
          outcomes: [
            {
              text: 'Bệnh nhân bị dị ứng phải cấp cứu suốt đêm, cả kíp trực bị cắt thưởng quý!',
              delta: { karma: -12, happiness: -8, stress: 9 },
              jobPerformanceDelta: -15,
            },
          ],
        },
      ],
    },
    {
      id: 'job_doc_pharma_kickback',
      title: 'Trình dược viên gạ kê thực phẩm chức năng',
      category: 'career',
      contextBadge: '🩺 Tình huống Y Khoa',
      prompt:
        'Một hãng dược tư nhân đề nghị chiết khấu 35% hoa hồng tiền mặt (ước tính 220 triệu/năm) nếu bạn chịu khó kê kèm lọ vitamin đắt đỏ vào mọi đơn thuốc ngoại trú.',
      choices: [
        {
          id: 'kick_out_rep',
          label: 'Đuổi thẳng cổ khỏi phòng khám và chỉ kê thuốc đúng phác đồ tối ưu chi phí cho dân',
          outcomes: [
            {
              text: 'Bệnh nhân truyền tai nhau vị bác sĩ có tâm nhất viện, phòng khám của bạn luôn kín lịch hẹn!',
              delta: { karma: 16, happiness: 10, fame: 8 },
              jobPerformanceDelta: 18,
            },
          ],
        },
        {
          id: 'accept_pharma_cut',
          label: 'Gật đầu nhận hoa hồng, kê thêm "thuốc bổ vô thưởng vô phạt" kiếm 220 triệu',
          outcomes: [
            {
              weight: 2,
              text: 'Tiền hoa hồng chảy về tài khoản phụ đều đặn 220 triệu ₫ mà chưa ai phát giác.',
              delta: { cash: 220_000_000, karma: -18 },
            },
            {
              weight: 1,
              text: 'Phóng viên giả làm bệnh nhân quay phóng sự điều tra đơn thuốc tiền triệu — bạn bị kỷ luật nặng!',
              delta: { happiness: -20, fame: -18 },
              jobPerformanceDelta: -30,
            },
          ],
        },
        {
          id: 'demand_free_charity_meds',
          label: 'Yêu cầu hãng dược tài trợ 500 suất thuốc miễn phí cho tủ thuốc từ thiện bệnh viện',
          outcomes: [
            {
              text: 'Hãng dược đồng ý tài trợ hợp pháp để lấy uy tín thương hiệu, còn bạn ghi điểm lớn với lãnh đạo viện!',
              delta: { karma: 15, smarts: 4, happiness: 11 },
              salaryRaisePct: 10,
            },
          ],
        },
      ],
    },
  ],

  // ======================== 3. BANKER (NGÂN HÀNG & ĐẦU TƯ) ========================
  banker: [
    {
      id: 'job_bank_insider_tip',
      title: 'Tin mật M&A trước giờ mở cửa sàn HOSE',
      category: 'career',
      contextBadge: '🏦 Tình huống Ngân Hàng',
      prompt:
        'Khi thẩm định hồ sơ vay vốn, bạn ({JOB_TITLE}) nắm được tin tuyệt mật một tập đoàn bán lẻ sắp được quỹ ngoại mua lại giá gấp đôi vào tuần sau. Đồng nghiệp {COWORKER} thì thầm rủ bạn mượn tài khoản người quen gom cổ phiếu lướt sóng!',
      choices: [
        {
          id: 'strict_compliance',
          label: 'Tuân thủ tuyệt đối tường lửa bảo mật (Chinese Wall) và hoàn tất thương vụ chuẩn chỉ',
          outcomes: [
            {
              text: 'Thương vụ M&A thành công vang dội mang phí tư vấn kỷ lục về cho ngân hàng — bạn được thưởng nóng 180 triệu & thăng tiến!',
              delta: { cash: 180_000_000, karma: 12, happiness: 10 },
              promoteJob: true,
            },
          ],
        },
        {
          id: 'secret_insider_buy',
          label: 'Lén gom cổ phiếu qua tài khoản đứng tên họ hàng xa hốt bạc nhanh',
          outcomes: [
            {
              weight: 2,
              text: 'Cổ phiếu tím trần 5 phiên liên tiếp! Bạn chốt lời gọn 750 triệu ₫ tiền mặt êm ru!',
              delta: { cash: 750_000_000, karma: -22, happiness: 12, stress: 10 },
            },
            {
              weight: 2,
              text: 'Ủy ban Chứng khoán quét giao dịch bất thường truy ra IP máy bạn — sa thải tại chỗ và hầu tòa giao dịch nội gián!',
              delta: { happiness: -30, karma: -20 },
              fireJob: true,
              prisonYears: 3,
              prisonReason: 'Giao dịch nội gián thao túng thị trường chứng khoán',
            },
          ],
        },
        {
          id: 'report_coworker_scheme',
          label: 'Ngăn {COWORKER} lại và báo Khối Quản trị Rủi ro khóa quyền truy cập rò rỉ',
          outcomes: [
            {
              text: 'Sếp {BOSS} đánh giá cực cao đạo đức nghề nghiệp của bạn, giao luôn danh mục khách hàng VIP cho bạn quản lý!',
              delta: { karma: 10, smarts: 3 },
              jobPerformanceDelta: 20,
              salaryRaisePct: 15,
            },
          ],
        },
      ],
    },
    {
      id: 'job_bank_shady_loan',
      title: 'Hồ sơ thế chấp đất ảo vay 50 tỷ',
      category: 'career',
      contextBadge: '🏦 Tình huống Ngân Hàng',
      prompt:
        'Một doanh nhân bóng bẩy mời bạn đi đánh Golf cuối tuần và ngỏ ý biếu "hoa hồng giải ngân 5%" (500 triệu ₫) nếu bạn nhắm mắt định giá khống lô đất đầm lầy để duyệt khoản vay 50 tỷ.',
      choices: [
        {
          id: 'reject_bad_debt',
          label: 'Bác hồ sơ thẳng tay kèm biên bản thẩm định thực địa ngăn nợ xấu cho ngân hàng',
          outcomes: [
            {
              text: '3 tháng sau gã doanh nhân vỡ nợ bỏ trốn ở ngân hàng khác! Hội đồng Tín dụng thở phào thưởng lớn cho con mắt tinh tường của bạn!',
              delta: { cash: 95_000_000, smarts: 5, karma: 14, happiness: 11 },
              jobPerformanceDelta: 24,
            },
          ],
        },
        {
          id: 'approve_for_kickback',
          label: 'Bút sa ký duyệt hồ sơ ôm ngay 500 triệu ₫ đút két',
          outcomes: [
            {
              weight: 1,
              text: 'Khách hàng may mắn trúng quy hoạch trả hết nợ đúng hạn, bạn nuốt trôi 500 triệu hú vía!',
              delta: { cash: 500_000_000, karma: -24, stress: 16 },
            },
            {
              weight: 2,
              text: 'Khoản vay thành nợ xấu nhóm 5 không thể thu hồi! Cơ quan điều tra khởi tố tội vi phạm quy định cho vay!',
              delta: { happiness: -32 },
              fireJob: true,
              prisonYears: 5,
              prisonReason: 'Vi phạm quy định về hoạt động cho vay gây thất thoát tín dụng',
            },
          ],
        },
        {
          id: 'restructure_collateral',
          label: 'Yêu cầu bổ sung tài sản thế chấp sổ đỏ nhà mặt phố thật 100% mới giải ngân',
          outcomes: [
            {
              text: 'Vừa giữ được khách hàng lớn vừa đảm bảo an toàn vốn tuyệt đối, KPI tín dụng của bạn dẫn đầu chi nhánh!',
              delta: { smarts: 4, happiness: 8 },
              salaryRaisePct: 12,
              jobPerformanceDelta: 16,
            },
          ],
        },
      ],
    },
    {
      id: 'job_bank_vip_bond_push',
      title: 'Chỉ tiêu ép bán bảo hiểm & trái phiếu',
      category: 'career',
      contextBadge: '🏦 Tình huống Ngân Hàng',
      prompt:
        'Sếp {BOSS} giao KPI khắt khe bắt cả phòng tư vấn các cụ già gửi tiết kiệm chuyển sang mua gói trái phiếu doanh nghiệp lãi cao nhưng rủi ro lớn.',
      choices: [
        {
          id: 'transparent_advisory',
          label: 'Chỉ tư vấn trái phiếu cho nhà đầu tư chuyên nghiệp, giữ nguyên sổ tiết kiệm an toàn cho các cụ',
          outcomes: [
            {
              text: 'Các cụ tin tưởng giới thiệu cả họ hàng mang thêm hàng chục tỷ tiền gửi về quầy của bạn!',
              delta: { karma: 16, happiness: 10 },
              jobPerformanceDelta: 15,
            },
          ],
        },
        {
          id: 'blind_push_kpi',
          label: 'Mập mờ chữ nhỏ để chốt doanh số đứng Top 1 toàn vùng nhận thưởng nóng',
          outcomes: [
            {
              weight: 2,
              text: 'Bạn nhận thưởng 80 triệu ₫ doanh số vượt chỉ tiêu nhưng tối ngủ cắn rứt lương tâm.',
              delta: { cash: 80_000_000, karma: -20, stress: 10 },
              jobPerformanceDelta: 14,
            },
            {
              weight: 2,
              text: 'Doanh nghiệp phát hành chậm trả lãi, khách hàng kéo băng-rôn vây kín chi nhánh réo tên bạn!',
              delta: { happiness: -22, stress: 18, fame: -10 },
              fireJob: true,
            },
          ],
        },
      ],
    },
  ],

  // ======================== 4. LAWYER (LUẬT SƯ TRANH TỤNG) ========================
  lawyer: [
    {
      id: 'job_law_guilty_tycoon',
      title: 'Lời thú tội chấn động trong giờ giải lao phiên tòa',
      category: 'career',
      contextBadge: '⚖️ Tình huống Luật Sư',
      prompt:
        'Thân chủ tỷ phú đang được bạn ({JOB_TITLE}) bào chữa bất ngờ ghé tai cười khẩy trong phòng chờ: chính lão đã dàn dựng vụ cháy kho hàng trục lợi bảo hiểm, và hứa thưởng thêm 800 triệu ₫ nếu bạn tung nhân chứng giả giúp lão trắng án!',
      choices: [
        {
          id: 'refuse_perjury_withdraw',
          label: 'Kiên quyết từ chối dùng chứng cứ giả, rút bào chữa đúng chuẩn đạo đức Đoàn Luật sư',
          outcomes: [
            {
              text: 'Giới pháp lý nể phục sự chính trực sắt đá của bạn! Nhiều tập đoàn đa quốc gia tìm tới ký hợp đồng tư vấn dài hạn!',
              delta: { karma: 18, happiness: 10, fame: 10 },
              jobPerformanceDelta: 20,
              salaryRaisePct: 16,
            },
          ],
        },
        {
          id: 'procedural_defense_only',
          label: 'Không dùng chứng cứ giả, chỉ xoáy sâu vào lỗ hổng tố tụng hợp pháp để giảm nhẹ khung hình phạt',
          outcomes: [
            {
              text: 'Màn tranh tụng sắc lẹm đúng luật giúp bạn thắng phí dịch vụ cao cấp 250 triệu ₫ và được Sếp {BOSS} đề bạt!',
              delta: { cash: 250_000_000, smarts: 6, happiness: 11 },
              promoteJob: true,
            },
          ],
        },
        {
          id: 'fake_witness_bribe',
          label: 'Nhận 800 triệu ₫ dàn dựng nhân chứng ngoại phạm giả ngay tại tòa',
          outcomes: [
            {
              weight: 2,
              text: 'Vở kịch trót lọt qua mắt bồi thẩm, bạn đút túi 800 triệu tiền thù lao ngầm!',
              delta: { cash: 800_000_000, karma: -28, stress: 12 },
            },
            {
              weight: 2,
              text: 'Viện Kiểm sát tung băng camera giao thông bóc trần nhân chứng giả ngay tại tòa — bạn bị tước thẻ luật sư và truy tố!',
              delta: { happiness: -32, fame: -20 },
              fireJob: true,
              prisonYears: 3,
              prisonReason: 'Làm sai lệch hồ sơ vụ án & mua chuộc nhân chứng giả',
            },
          ],
        },
      ],
    },
    {
      id: 'job_law_pro_bono_land',
      title: 'Vụ kiện đất đai của xóm lao động nghèo',
      category: 'career',
      contextBadge: '⚖️ Tình huống Luật Sư',
      prompt:
        '20 hộ dân nghèo tìm đến văn phòng cầu cứu bạn kiện đòi bồi thường giải tỏa trước một công ty sân sau lắm tiền nhiều của, trong khi Sếp {BOSS} khuyên bạn chỉ nên nhận án doanh nghiệp nghìn tỷ.',
      choices: [
        {
          id: 'take_pro_bono_win',
          label: 'Nhận bào chữa miễn phí (Pro-bono) ngoài giờ và tung đòn pháp lý chí mạng tại tòa phúc thẩm',
          outcomes: [
            {
              text: 'Thắng kiện lịch sử đòi lại hàng chục tỷ cho bà con! Báo chí ca ngợi bạn là "Luật sư của nhân dân"!',
              delta: { fame: 22, karma: 22, happiness: 18, smarts: 5 },
              promoteJob: true,
            },
          ],
        },
        {
          id: 'mediate_settlement',
          label: 'Đứng ra hòa giải thương lượng mức đền bù thỏa đáng êm đẹp cho cả hai bên',
          outcomes: [
            {
              text: 'Cả người dân lẫn doanh nghiệp đều hài lòng, bạn nhận phí tư vấn hòa giải 120 triệu ₫!',
              delta: { cash: 120_000_000, karma: 10, happiness: 10 },
              jobPerformanceDelta: 16,
            },
          ],
        },
        {
          id: 'switch_side_corp',
          label: 'Từ chối bà con rồi quay sang đầu quân làm cố vấn pháp lý cho phía tập đoàn kia',
          outcomes: [
            {
              text: 'Thu phí dịch vụ 300 triệu ₫ nhưng bị cộng đồng mạng ném đá không thương tiếc.',
              delta: { cash: 300_000_000, karma: -18, happiness: -6, fame: -8 },
            },
          ],
        },
      ],
    },
    {
      id: 'job_law_divorce_celebrity',
      title: 'Hồ sơ ly hôn nghìn tỷ của cặp đôi Showbiz',
      category: 'career',
      contextBadge: '⚖️ Tình huống Luật Sư',
      prompt:
        'Bạn thụ lý vụ phân chia tài sản ly hôn chấn động giới giải trí. Một tờ báo lá cải ngã giá 150 triệu ₫ chỉ để xin chụp trộm 1 trang bản kê tài sản mật trên bàn bạn.',
      choices: [
        {
          id: 'seal_protect_client',
          label: 'Bảo mật tuyệt đối hồ sơ và thắng áp đảo giành 70% tài sản cho thân chủ',
          outcomes: [
            {
              text: 'Thân chủ ngôi sao thưởng nóng 200 triệu ₫ và giới thiệu cả dàn đại gia showbiz cho bạn!',
              delta: { cash: 200_000_000, fame: 10, karma: 10, happiness: 12 },
              salaryRaisePct: 14,
            },
          ],
        },
        {
          id: 'leak_to_tabloid',
          label: 'Lén chụp gửi báo lá cải lấy 150 triệu ₫ tiền mặt',
          outcomes: [
            {
              weight: 1,
              text: 'Báo đăng giấu nguồn nên không ai truy ra bạn, bỏ túi êm 150 triệu.',
              delta: { cash: 150_000_000, karma: -16 },
            },
            {
              weight: 2,
              text: 'Dấu watermark tài liệu tố cáo chính máy in của bạn! Thân chủ hủy hợp đồng và hãng luật sa thải bạn!',
              delta: { happiness: -24, fame: -12 },
              fireJob: true,
            },
          ],
        },
      ],
    },
  ],

  // ======================== 5. STREAMER / KOL ========================
  streamer: [
    {
      id: 'job_stream_shady_sponsor',
      title: 'Hợp đồng quảng cáo Kem trộn & App Cờ bạc trá hình',
      category: 'fame',
      contextBadge: '🎙️ Tình huống Streamer/KOL',
      prompt:
        'Kênh của bạn ({JOB_TITLE}) đang lên xu hướng thì một nhãn hàng kem trắng da cấp tốc không rõ nguồn gốc và một cổng "game đổi thưởng" chào cát-xê 450 triệu ₫ chỉ cho 2 buổi livestream gắn link!',
      choices: [
        {
          id: 'expose_scam_live',
          label: 'Lên sóng bóc trần chiêu trò lừa đảo để cảnh báo fan hâm mộ tránh xa',
          outcomes: [
            {
              text: 'Clip cảnh báo đạt 8 triệu view! Các thương hiệu chính hãng lớn lập tức đổ xô booking quảng cáo sạch cho bạn!',
              delta: { cash: 190_000_000, fame: 18, karma: 16, happiness: 14 },
              promoteJob: true,
            },
          ],
        },
        {
          id: 'take_dirty_sponsor',
          label: 'Nhận luôn 450 triệu ₫, lên live hô hào "bất chấp trắng bật tông, nổ hũ đổi đời!"',
          outcomes: [
            {
              weight: 1,
              text: 'Ôm tiền xong xóa vội video trước khi bị sờ gáy, fan quay lưng chửi rủa nhưng ví dày thêm 450 triệu.',
              delta: { cash: 450_000_000, fame: -15, karma: -25, happiness: -5 },
            },
            {
              weight: 2,
              text: 'Đài truyền hình điểm tên bạn trên bản tin thời sự 19h, khóa kênh vĩnh viễn và phạt nặng!',
              delta: { cash: -120_000_000, fame: -35, happiness: -25 },
              fireJob: true,
            },
          ],
        },
        {
          id: 'charity_marathon_stream',
          label: 'Từ chối quảng cáo bẩn, mở phiên Megalive 24h gây quỹ xây trường vùng cao',
          outcomes: [
            {
              text: 'Cộng đồng mạng xúc động quyên góp kỷ lục, uy tín cá nhân của bạn lên hàng Quốc dân!',
              delta: { fame: 20, karma: 20, happiness: 16 },
              salaryRaisePct: 20,
            },
          ],
        },
      ],
    },
    {
      id: 'job_stream_hot_mic_drama',
      title: 'Sự cố quên tắt Mic sau buổi Livestream',
      category: 'fame',
      contextBadge: '🎙️ Tình huống Streamer/KOL',
      prompt:
        'Tưởng đã bấm End Stream, bạn vô tư ngồi nói xấu thói keo kiệt của Sếp quản lý MCN {BOSS} và đồng nghiệp {COWORKER} trước 15.000 mắt xem đang há hốc mồm quay màn hình!',
      choices: [
        {
          id: 'turn_into_roast_show',
          label: 'Nhanh trí cười lớn biến luôn thành tiểu phẩm "Roast vui công ty" rồi mời {COWORKER} lên đối chất hài hước',
          outcomes: [
            {
              text: 'Pha chữa cháy đỉnh cao! Khán giả tưởng kịch bản sitcom thật nên đẩy mắt xem vọt lên 60.000 người!',
              delta: { fame: 15, smarts: 5, happiness: 12, cash: 85_000_000 },
              jobPerformanceDelta: 18,
            },
          ],
        },
        {
          id: 'sincere_apology_video',
          label: 'Đăng tâm thư xin lỗi chân thành không vòng vo đổ lỗi',
          outcomes: [
            {
              text: 'Cộng đồng ghi nhận thái độ cầu thị nên drama lắng xuống sau 3 ngày.',
              delta: { karma: 8, happiness: -3 },
            },
          ],
        },
        {
          id: 'double_down_drama',
          label: 'Lên live bóc phốt tới bến tuyên chiến với cả showbiz để câu view bẩn',
          outcomes: [
            {
              text: 'View tăng điên loạn nhưng các nhãn hàng lớn hủy hợp đồng sạch sẽ vì sợ tai tiếng!',
              delta: { fame: 10, karma: -15, happiness: -8 },
              jobPerformanceDelta: -22,
            },
          ],
        },
      ],
    },
    {
      id: 'job_stream_rival_collab',
      title: 'Trận PK nảy lửa với Streamer đối thủ',
      category: 'fame',
      contextBadge: '🎙️ Tình huống Streamer/KOL',
      prompt:
        'Một Streamer đối thủ nổi tiếng ngông cuồng thách bạn đấu PK trực tiếp: ai thua phải cạo trọc đầu hoặc nhảy ếch giữa phố đi bộ Nguyễn Huệ!',
      choices: [
        {
          id: 'accept_creative_show',
          label: 'Nhận kèo ngay, chuẩn bị tiết mục rap diss văn minh cực cháy kêu gọi fan tiếp lửa',
          outcomes: [
            {
              text: 'Đại thắng áp đảo! Đại gia giấu mặt donate liên hoàn tên lửa mang về 160 triệu ₫ chỉ trong 30 phút!',
              delta: { cash: 160_000_000, fame: 16, happiness: 15 },
              promoteJob: true,
            },
          ],
        },
        {
          id: 'decline_focus_content',
          label: 'Từ chối kèo nhảm, tập trung ra chuỗi vlog chất lượng cao',
          outcomes: [
            {
              text: 'Kênh giữ vững tệp khán giả văn minh và tăng trưởng doanh thu bền vững.',
              delta: { smarts: 4, happiness: 6 },
              jobPerformanceDelta: 12,
            },
          ],
        },
      ],
    },
  ],

  // ======================== 6. SINGER (CA SĨ GIẢI TRÍ) ========================
  singer: [
    {
      id: 'job_singer_lipsync_storm',
      title: 'Hỏng nhạc nền giữa Đại nhạc hội 30.000 khán giả',
      category: 'fame',
      contextBadge: '🎤 Tình huống Ca Sĩ',
      prompt:
        'Đang lên nốt cao nhất dưới mưa pháo sáng thì bàn DJ chập điện tắt phụt toàn bộ nhạc beat! 30.000 đèn flash điện thoại đang chĩa thẳng lên sân khấu chờ phản ứng của bạn ({JOB_TITLE})!',
      choices: [
        {
          id: 'acapella_live_flex',
          label: 'Hát chay Acapella vang rền cả sân vận động và bắt nhịp cho 30.000 khán giả vỗ tay làm beat!',
          outcomes: [
            {
              text: 'Khoảnh khắc huyền thoại đi vào lịch sử V-Pop! Cát-xê show diễn của bạn tăng gấp rưỡi chỉ sau 1 đêm!',
              delta: { fame: 24, happiness: 18, cash: 220_000_000 },
              promoteJob: true,
            },
          ],
        },
        {
          id: 'acoustic_guitar_rescue',
          label: 'Mượn cây guitar gỗ của ban nhạc ngồi xuống mép sân khấu hát mộc giao lưu',
          outcomes: [
            {
              text: 'Không khí ấm cúng bất ngờ khiến fan phát cuồng vì sự duyên dáng của bạn!',
              delta: { fame: 14, happiness: 14, karma: 6 },
              salaryRaisePct: 18,
            },
          ],
        },
        {
          id: 'blame_sound_walk_off',
          label: 'Ném micro xuống sàn mắng đội âm thanh rồi bỏ vào cánh gà',
          outcomes: [
            {
              text: 'Báo chí giật tít "Bệnh ngôi sao", bầu show cắt một nửa lịch diễn cuối năm của bạn!',
              delta: { fame: -16, happiness: -14, karma: -12 },
              jobPerformanceDelta: -25,
            },
          ],
        },
      ],
    },
    {
      id: 'job_singer_plagiarism_hit',
      title: 'Bản Demo chắc chắn Top 1 nhưng nghi đạo nhạc ngoại',
      category: 'fame',
      contextBadge: '🎤 Tình huống Ca Sĩ',
      prompt:
        'Producer mang tới một bản phối bắt tai cực độ đảm bảo thành siêu Hit trăm triệu view, nhưng bạn nghe giai điệu điệp khúc giống tới 80% một bài Indie nước ngoài ít người biết.',
      choices: [
        {
          id: 'buy_official_copyright',
          label: 'Liên hệ tác giả gốc mua bản quyền hợp pháp & mời họ collab chính thức (Chi 60 tr)',
          costCash: 60_000_000,
          outcomes: [
            {
              text: 'Màn kết hợp quốc tế bùng nổ Top 1 Trending sạch bóng scandal, mang về 380 triệu tiền bản quyền số!',
              delta: { cash: 380_000_000, fame: 20, karma: 14, happiness: 15 },
              promoteJob: true,
            },
          ],
        },
        {
          id: 'rewrite_original_melody',
          label: 'Tự thức đêm viết lại toàn bộ vòng hòa thanh & giai điệu mới mang chất riêng',
          outcomes: [
            {
              text: 'Ca khúc tự sáng tác chạm tới trái tim khán giả và giành giải Bài hát của Năm!',
              delta: { fame: 16, smarts: 5, happiness: 12 },
              jobPerformanceDelta: 20,
            },
          ],
        },
        {
          id: 'steal_release_anyway',
          label: 'Cứ phát hành đại đi, nhạc Indie tận Bắc Âu ai mà biết!',
          outcomes: [
            {
              weight: 1,
              text: 'Bài hát nổi rần rần giúp bạn chạy show mỏi nghỉ kiếm 250 triệu trước khi dư luận kịp soi.',
              delta: { cash: 250_000_000, fame: 8, karma: -18 },
            },
            {
              weight: 2,
              text: 'Netizen bóc trần sau 4 giờ lên sóng! MV bị đánh gậy bản quyền gỡ khỏi YouTube và bồi thường sấp mặt!',
              delta: { cash: -180_000_000, fame: -24, happiness: -20 },
              jobPerformanceDelta: -25,
            },
          ],
        },
      ],
    },
    {
      id: 'job_singer_tycoon_dinner',
      title: 'Lời mời hát tiệc riêng tư 500 triệu ₫',
      category: 'fame',
      contextBadge: '🎤 Tình huống Ca Sĩ',
      prompt:
        'Một đại gia bí ẩn đặt cọc mời bạn hát 3 bài tại tiệc sinh nhật trên du thuyền riêng với cát-xê cao gấp 5 lần bình thường, kèm điều khoản "đi một mình, không mang quản lý".',
      choices: [
        {
          id: 'bring_team_contract',
          label: 'Chỉ nhận diễn nếu ký hợp đồng minh bạch và đi cùng đầy đủ ekip vệ sĩ, ban nhạc',
          outcomes: [
            {
              text: 'Vị đại gia hóa ra là fan chân chính, tôn trọng sự chuyên nghiệp của bạn và trả đủ 500 triệu ₫ cát-xê!',
              delta: { cash: 500_000_000, happiness: 12, karma: 8 },
            },
          ],
        },
        {
          id: 'decline_politely',
          label: 'Khéo léo từ chối để giữ hình ảnh an toàn tuyệt đối',
          outcomes: [
            {
              text: 'Bạn dành tối đó nghỉ ngơi dưỡng giọng khỏe khoắn cho liveshow chính thức.',
              delta: { health: 5, stress: -8, happiness: 4 },
            },
          ],
        },
        {
          id: 'go_alone_risky',
          label: 'Mờ mắt vì tiền lẻn đi một mình lên du thuyền',
          outcomes: [
            {
              weight: 1,
              text: 'Bữa tiệc xa hoa kết thúc suôn sẻ, bạn ôm vali 500 triệu về bờ an toàn.',
              delta: { cash: 500_000_000, happiness: 6 },
            },
            {
              weight: 2,
              text: 'Paparazzi phục sẵn chụp ảnh thêu dệt tin đồn cặp đại gia khiến fan thất vọng tràn trề!',
              delta: { cash: 200_000_000, fame: -18, happiness: -16, stress: 15 },
            },
          ],
        },
      ],
    },
  ],

  // ======================== 7. POLICE (CẢNH SÁT HÌNH SỰ) ========================
  police: [
    {
      id: 'job_cop_warehouse_gold',
      title: 'Chiếc vali vàng ròng giữa chuyên án đêm',
      category: 'career',
      contextBadge: '🚓 Chuyên Án Hình Sự',
      prompt:
        'Đột kích kho hàng lậu lúc 3 giờ sáng, bạn ({JOB_TITLE}) khống chế được tay trùm ngay cửa thoát hiểm. Hắn đẩy chiếc vali chứa 1,2 tỷ ₫ dưới chân bạn thì thào: "Cho tao 30 giây lọt qua cửa sau, chiếc vali này chưa từng tồn tại!"',
      choices: [
        {
          id: 'cuff_seize_evidence',
          label: 'Bẻ quặt tay khóa còng số 8, lập biên bản niêm phong toàn bộ 1,2 tỷ tang vật!',
          outcomes: [
            {
              text: 'Chuyên án đại thắng chấn động toàn ngành! Bạn được trao Bằng khen Chiến công và ĐẶC CÁCH THĂNG HÀM!',
              delta: { cash: 50_000_000, karma: 22, fame: 15, happiness: 16 },
              promoteJob: true,
            },
          ],
        },
        {
          id: 'pretend_undercover_bait',
          label: 'Giả vờ thương lượng câu giờ cho tổ trinh sát của {COWORKER} bọc hậu tóm sống cả ổ nhóm',
          outcomes: [
            {
              text: 'Mưu kế điệu hổ ly sơn tóm gọn toàn bộ đường dây không tốn một viên đạn! Sếp {BOSS} khen nức nở!',
              delta: { smarts: 6, karma: 18, happiness: 14, cash: 40_000_000 },
              jobPerformanceDelta: 25,
              salaryRaisePct: 15,
            },
          ],
        },
        {
          id: 'take_briefcase_let_go',
          label: 'Đá vali vào cốp xe riêng rồi thả hắn chuồn qua ngõ tối',
          outcomes: [
            {
              weight: 1,
              text: 'Đêm mưa xóa sạch dấu vết, bạn giấu nhẹm 1,2 tỷ dưới hầm nhà nhưng tim đập thình thịch mỗi khi thấy xe thanh tra.',
              delta: { cash: 1_200_000_000, karma: -35, stress: 22 },
            },
            {
              weight: 2,
              text: 'Camera nghiệp vụ gắn trên áo đồng đội {COWORKER} quay trọn cảnh nhận hối lộ! Bạn bị tước quân tịch và lĩnh án tù!',
              delta: { happiness: -38, karma: -30, fame: -25 },
              fireJob: true,
              prisonYears: 6,
              prisonReason: 'Nhận hối lộ bảo kê tội phạm bỏ trốn trong khi thi hành công vụ',
            },
          ],
        },
      ],
    },
    {
      id: 'job_cop_vip_drunk_son',
      title: 'Siêu xe vượt đèn đỏ ở chốt kiểm tra nồng độ cồn',
      category: 'career',
      contextBadge: '🚓 Tình huống Cảnh Sát',
      prompt:
        'Một chiếc siêu xe nẹt pô lạng lách bị tổ công tác của bạn chặn lại. Gã quý tử nồng nặc mùi rượu bước xuống rút điện thoại dọa: "Biết bố tao là ai không? Bỏ qua đi mai có 100 triệu uống nước!"',
      choices: [
        {
          id: 'ticket_impound_strict',
          label: 'Bật camera ghi hình công khai, lập biên bản kịch khung và niêm phong cẩu siêu xe về bãi!',
          outcomes: [
            {
              text: 'Người dân quanh chốt vỗ tay rần rần quay clip khen ngợi tinh thần thượng tôn pháp luật không vùng cấm!',
              delta: { karma: 18, fame: 12, happiness: 12 },
              jobPerformanceDelta: 20,
            },
          ],
        },
        {
          id: 'let_slide_fear',
          label: 'Ngại va chạm nên chỉ nhắc nhở nhẹ rồi cho tài xế riêng đến lái về',
          outcomes: [
            {
              text: 'Người dân livestream đặt dấu hỏi khiến tổ công tác của bạn bị Sếp {BOSS} phê bình nghiêm khắc!',
              delta: { karma: -12, happiness: -10 },
              jobPerformanceDelta: -18,
            },
          ],
        },
        {
          id: 'take_100m_bribe',
          label: 'Tắt máy đo cồn nhận 100 triệu tiền mặt cho xe đi',
          outcomes: [
            {
              weight: 1,
              text: 'Gã quý tử chuyển tiền rồi phóng mất dạng trong đêm.',
              delta: { cash: 100_000_000, karma: -22 },
            },
            {
              weight: 2,
              text: 'Đi thêm 2 ngã tư hắn tông đổ cột đèn, khai tuột ra vừa đút tiền ở chốt bạn — bị kỷ luật sa thải ngay lập tức!',
              delta: { happiness: -30 },
              fireJob: true,
              prisonYears: 2,
              prisonReason: 'Lợi dụng chức vụ bỏ lọt vi phạm giao thông nghiêm trọng',
            },
          ],
        },
      ],
    },
    {
      id: 'job_cop_hostage_standoff',
      title: 'Nghẹt thở giải cứu con tin trong tiệm vàng',
      category: 'career',
      contextBadge: '🚓 Chuyên Án Hình Sự',
      prompt:
        'Tên cướp manh động cố thủ trong tiệm vàng đòi xe tẩu thoát. Sếp {BOSS} hỏi ý kiến phương án tác chiến ngay tại hiện trường!',
      choices: [
        {
          id: 'disguise_negotiate',
          label: 'Cải trang thành tài xế giao nước tiếp cận đánh lạc hướng rồi quật ngã hắn trong tích tắc',
          outcomes: [
            {
              weight: 3,
              minHealth: 65,
              text: 'Đòn khóa tay Vovinam gọn gàng giải cứu con tin không một vết xước! Bạn được thăng cấp trước niên hạn!',
              delta: { fame: 18, karma: 20, happiness: 16 },
              promoteJob: true,
            },
            {
              weight: 1,
              text: 'Vật lộn khống chế thành công tên cướp nhưng bạn bị trầy xước nhẹ ở cánh tay.',
              delta: { health: -8, fame: 12, karma: 15, happiness: 8 },
              jobPerformanceDelta: 18,
            },
          ],
        },
        {
          id: 'coordinate_snipers',
          label: 'Đàm phán tâm lý kéo dài thời gian cho lực lượng đặc nhiệm ém quân bao vây chặt',
          outcomes: [
            {
              text: 'Sau 2 giờ thuyết phục, tên cướp buông vũ khí đầu hàng an toàn tuyệt đối!',
              delta: { smarts: 5, karma: 14, happiness: 10 },
              salaryRaisePct: 12,
            },
          ],
        },
      ],
    },
  ],

  // ======================== 8. TEACHER (GIÁO VIÊN / GIẢNG VIÊN) ========================
  teacher: [
    {
      id: 'job_teach_grade_bribe',
      title: 'Giỏ quà Tết hai tầng của Hội trưởng Phụ huynh',
      category: 'career',
      contextBadge: '🏫 Tình huống Sư Phạm',
      prompt:
        'Tối cuối học kỳ, một phụ huynh đi xe sang ghé nhà biếu bạn ({JOB_TITLE}) giỏ quà nhập khẩu dưới đáy giấu 60 triệu ₫, xin bạn nâng điểm tổng kết cho cậu quý tử khỏi rớt danh hiệu Học sinh Giỏi.',
      choices: [
        {
          id: 'return_gift_tutor',
          label: 'Khéo léo gửi trả phong bì, nhận lời phụ đạo miễn phí giúp em học sinh tiến bộ bằng thực lực',
          outcomes: [
            {
              text: 'Cậu học trò cảm động cày ngày đêm thi đỗ điểm cao thật sự! Phụ huynh kính trọng đề cử bạn danh hiệu Nhà giáo Ưu tú!',
              delta: { karma: 20, happiness: 15, fame: 8 },
              promoteJob: true,
            },
          ],
        },
        {
          id: 'strict_refuse_report',
          label: 'Từ chối dứt khoát và giữ nguyên điểm thi thực chất trên hệ thống sổ điểm điện tử',
          outcomes: [
            {
              text: 'Hiệu trưởng {BOSS} khen ngợi sự công tâm giữ vững kỷ cương thi cử của trường!',
              delta: { karma: 12, happiness: 7 },
              jobPerformanceDelta: 16,
            },
          ],
        },
        {
          id: 'edit_grade_secretly',
          label: 'Cầm 60 triệu ₫ rồi lén cộng thêm 2 điểm bài kiểm tra miệng cho êm chuyện',
          outcomes: [
            {
              weight: 2,
              text: 'Bảng điểm trót lọt qua kỳ xét duyệt, bạn bỏ túi 60 triệu tiền sắm Tết.',
              delta: { cash: 60_000_000, karma: -18 },
            },
            {
              weight: 2,
              text: 'Học sinh cả lớp phát hiện bất công chụp bảng điểm đăng lên confession trường — bạn bị kỷ luật cảnh cáo!',
              delta: { happiness: -20, fame: -12 },
              jobPerformanceDelta: -28,
            },
          ],
        },
      ],
    },
    {
      id: 'job_teach_poor_cheater',
      title: 'Tờ phao thi của học trò nghèo hiếu thảo',
      category: 'career',
      contextBadge: '🏫 Tình huống Sư Phạm',
      prompt:
        'Coi thi học kỳ, bạn bắt gặp cậu học trò ngoan nhất lớp — tối nào cũng phải đi phụ quán phở nuôi mẹ ốm — đang run rẩy nhìn lén tờ phao nhỏ trong lòng bàn tay vì đêm qua thức chăm mẹ cấp cứu.',
      choices: [
        {
          id: 'compassion_retest',
          label: 'Tịch thu phao không lập biên bản đình chỉ, báo Ban Giám hiệu xin cho em thi phụ đạo lại vào tuần sau',
          outcomes: [
            {
              text: 'Cậu học trò òa khóc biết ơn, tuần sau tự lực đạt 9.5 điểm và sau này thành tài luôn quay về tri ân bạn!',
              delta: { karma: 18, happiness: 16, smarts: 3 },
              jobPerformanceDelta: 15,
            },
          ],
        },
        {
          id: 'strict_zero_mark',
          label: 'Lập biên bản đánh dấu bài 0 điểm đúng quy chế phòng thi không ngoại lệ',
          outcomes: [
            {
              text: 'Kỷ luật phòng thi nghiêm túc nhưng nhìn ánh mắt thất thần của học trò làm bạn trăn trở suốt tuần.',
              delta: { happiness: -5, stress: 6 },
              jobPerformanceDelta: 10,
            },
          ],
        },
        {
          id: 'raise_scholarship_fund',
          label: 'Nhắc em cất phao tự làm bài trong khả năng, sau giờ thi đứng ra vận động quỹ học bổng hỗ trợ viện phí cho mẹ em',
          outcomes: [
            {
              text: 'Câu chuyện nhân văn trên bục giảng lan tỏa khắp ngành giáo dục thành phố!',
              delta: { karma: 22, happiness: 18, fame: 10 },
              salaryRaisePct: 14,
            },
          ],
        },
      ],
    },
    {
      id: 'job_teach_online_course',
      title: 'Cơn sốt khóa học luyện thi trực tuyến',
      category: 'career',
      contextBadge: '🏫 Tình huống Sư Phạm',
      prompt:
        'Bài giảng mẹo giải đề ngắn gọn của bạn bất ngờ viral trên TikTok. Một nền tảng EdTech mời bạn mở khóa luyện thi online chia sẻ doanh thu!',
      choices: [
        {
          id: 'launch_quality_course',
          label: 'Soạn giáo án tâm huyết ngoài giờ hành chính, vẫn đảm bảo chất lượng dạy trên trường 100%',
          outcomes: [
            {
              text: 'Hơn 2.000 học sinh đăng ký! Bạn thu thêm +145 triệu ₫ bản quyền bài giảng hợp pháp!',
              delta: { cash: 145_000_000, fame: 12, happiness: 14, smarts: 4 },
              jobPerformanceDelta: 14,
            },
          ],
        },
        {
          id: 'force_own_students',
          label: 'Gợi ý khéo ép học sinh lớp chính khóa phải mua gói VIP online của mình mới biết dạng đề',
          outcomes: [
            {
              text: 'Kiếm nhanh 90 triệu nhưng bị phụ huynh phản ánh dạy thêm trái quy định lên Hiệu trưởng {BOSS}!',
              delta: { cash: 90_000_000, karma: -16, happiness: -10 },
              jobPerformanceDelta: -22,
            },
          ],
        },
      ],
    },
  ],

  // ======================== 9. REALTOR (BẤT ĐỘNG SẢN) ========================
  realtor: [
    {
      id: 'job_real_ghost_planning',
      title: 'Cơn sốt đất nền "đón sân bay trên giấy"',
      category: 'career',
      contextBadge: '🏙️ Tình huống Bất Động Sản',
      prompt:
        'Sếp sàn {BOSS} phát loa hô hào cả đội dựng rạp thổi giá khu đất ruộng vùng ven bằng bản đồ quy hoạch cầu cao tốc... tự vẽ Photoshop, hoa hồng 180 triệu/lô chốt cọc!',
      choices: [
        {
          id: 'sell_clean_legal_only',
          label: 'Từ chối bán đất ma, chuyển hướng dẫn khách VIP sang dự án sổ đỏ trao tay pháp lý thật 100%',
          outcomes: [
            {
              text: 'Khi bong bóng đất ảo vỡ tung, khách hàng đại gia tin tưởng tuyệt đối ký liền 3 căn biệt thự thật qua tay bạn (+240 triệu hoa hồng)!',
              delta: { cash: 240_000_000, karma: 15, happiness: 14 },
              promoteJob: true,
            },
          ],
        },
        {
          id: 'hype_ghost_land',
          label: 'Thuê chim mồi giả tranh cướp đặt cọc để lùa khách chốt liền 2 lô ăn 360 triệu hoa hồng',
          outcomes: [
            {
              weight: 2,
              text: 'Chốt cọc thần tốc ẵm 360 triệu ₫ tiền tươi trước khi khách kịp lên xã hỏi quy hoạch!',
              delta: { cash: 360_000_000, karma: -24, stress: 12 },
            },
            {
              weight: 2,
              text: 'Công an điều tra chuyên án lừa đảo dự án ma — cả sàn bị niêm phong và bạn bị sa thải mất trắng uy tín!',
              delta: { cash: -80_000_000, happiness: -25, karma: -20 },
              fireJob: true,
            },
          ],
        },
        {
          id: 'buy_dip_yourself',
          label: 'Tự nghiên cứu bản đồ quy hoạch thật của Sở, rủ nhà đầu tư gom lô đất thật nằm sát trục đường chuẩn (Chi 50 tr cọc)',
          costCash: 50_000_000,
          outcomes: [
            {
              text: 'Đón đúng sóng hạ tầng thật! Pha lướt cọc hợp pháp mang về cho bạn 290 triệu ₫ tiền chênh!',
              delta: { cash: 290_000_000, smarts: 5, happiness: 14 },
              jobPerformanceDelta: 18,
            },
          ],
        },
      ],
    },
    {
      id: 'job_real_client_steal',
      title: 'Đồng nghiệp cướp khách VIP ngay tại sa bàn',
      category: 'career',
      contextBadge: '🏙️ Tình huống Bất Động Sản',
      prompt:
        'Vị khách mua Penthouse 25 tỷ bạn chăm sóc suốt 2 tháng trời vừa bước vào sảnh thì đồng nghiệp {COWORKER} chạy ra cắt mặt chào "chiết khấu ngầm cắt máu hoa hồng" để cướp cọc trắng trợn!',
      choices: [
        {
          id: 'win_by_fengshui_legal',
          label: 'Bình tĩnh tung bản phân tích dòng tiền cho thuê, phong thủy & gói nội thất độc quyền thuyết phục khách tại chỗ',
          outcomes: [
            {
              text: 'Khách VIP gật đầu ký cọc ngay với bạn vì đẳng cấp tư vấn vượt trội! Bạn thu 320 triệu ₫ hoa hồng!',
              delta: { cash: 320_000_000, smarts: 4, happiness: 15 },
              jobPerformanceDelta: 20,
            },
          ],
        },
        {
          id: 'split_deal_50_50',
          label: 'Kéo {COWORKER} ra góc thỏa thuận hợp lực chốt đơn chia đôi hoa hồng 50/50',
          outcomes: [
            {
              text: 'Đôi bên cùng có lợi, mỗi người bỏ túi 150 triệu ₫ nhẹ nhàng không sứt mẻ.',
              delta: { cash: 150_000_000, happiness: 7, karma: 4 },
            },
          ],
        },
        {
          id: 'brawl_at_showroom',
          label: 'Cãi vã ầm ĩ giật tập hồ sơ ngay trước mặt khách VIP tại sa bàn',
          outcomes: [
            {
              text: 'Khách VIP lắc đầu bỏ về luôn, Sếp {BOSS} phạt cả hai đứa trừ sạch thưởng quý!',
              delta: { happiness: -16, stress: 14 },
              jobPerformanceDelta: -22,
            },
          ],
        },
      ],
    },
    {
      id: 'job_real_haunted_penthouse',
      title: 'Bí mật căn biệt thự khách gửi bán gấp',
      category: 'career',
      contextBadge: '🏙️ Tình huống Bất Động Sản',
      prompt:
        'Chủ nhà gửi bạn bán độc quyền căn biệt thự giá rẻ hơn thị trường 30% kèm hoa hồng hậu hĩnh, nhưng hàng xóm rỉ tai căn nhà từng có tranh chấp ồn ào và dột ngầm tầng áp mái.',
      choices: [
        {
          id: 'disclose_to_investor',
          label: 'Nói thật tình trạng và chào bán cho đội chuyên mua nhà cũ cải tạo lướt sóng',
          outcomes: [
            {
              text: 'Đội đầu tư chốt mua trong 1 nốt nhạc vì đúng gu săn hàng giá hời! Bạn ăn 140 triệu hoa hồng sạch!',
              delta: { cash: 140_000_000, karma: 12, smarts: 4, happiness: 10 },
              salaryRaisePct: 12,
            },
          ],
        },
        {
          id: 'paint_over_hide',
          label: 'Sơn đè vết thấm dột lừa bán cho cặp vợ chồng trẻ mua nhà lần đầu',
          outcomes: [
            {
              text: 'Mùa mưa đầu tiên trần nhà dột sập, khách kiện lên công ty làm bạn phải đền tiền và bị trừ sạch KPI!',
              delta: { cash: -40_000_000, karma: -18, happiness: -14 },
              jobPerformanceDelta: -20,
            },
          ],
        },
      ],
    },
  ],

  // ======================== 10. CHEF (ĐẦU BẾP ẨM THỰC) ========================
  chef: [
    {
      id: 'job_chef_michelin_steak',
      title: 'Miếng bò Wagyu rơi xuống sàn khi Giám khảo Michelin đang chờ',
      category: 'career',
      contextBadge: '🍜 Tình huống Bếp Trưởng',
      prompt:
        'Giám khảo ẩn danh của Cẩm nang Michelin vừa gọi món bò Wagyu A5 đặc trưng cuối cùng trong kho lạnh thì phụ bếp {COWORKER} luống cuống trượt đĩa làm miếng thịt rơi bộp xuống sàn bếp!',
      choices: [
        {
          id: 'improvise_signature_pho',
          label: 'Hủy miếng thịt bẩn, đích thân ra bàn xin lỗi và sáng tạo món Phở Thăn Bò Chần Trứng Trần thượng hạng thay thế',
          outcomes: [
            {
              text: 'Vị giám khảo Michelin rưng rưng vì nước dùng thần sầu và sự trung thực tuyệt đối — Nhà hàng lên Sao, bạn ĐƯỢC THĂNG CHỨC!',
              delta: { fame: 18, karma: 16, happiness: 18, cash: 90_000_000 },
              promoteJob: true,
            },
          ],
        },
        {
          id: 'five_second_rule_wipe',
          label: 'Áp dụng "luật 5 giây": nhặt lên rửa rượu vang áp chảo lửa lớn bưng ra như chưa có gì',
          outcomes: [
            {
              weight: 1,
              text: 'Lửa khò thơm phức che lấp tất cả, vị khách ăn sạch đĩa gật gù khen ngon!',
              delta: { happiness: 6, karma: -15, stress: 12 },
              jobPerformanceDelta: 10,
            },
            {
              weight: 2,
              text: 'Vị giám khảo phát hiện sợi tóc dính cạnh đĩa và đau bụng ngay tối đó — nhà hàng lên báo đen vệ sinh thực phẩm!',
              delta: { happiness: -25, fame: -18, karma: -15 },
              fireJob: true,
            },
          ],
        },
        {
          id: 'emergency_source_hotel',
          label: 'Chi 15 triệu tiền túi cho shipper hỏa tốc mượn phần thăn A5 từ bếp trưởng khách sạn 5 sao bạn thân cạnh bên',
          costCash: 15_000_000,
          outcomes: [
            {
              text: 'Món ăn lên bàn nóng hổi đúng chuẩn sau 18 phút, Sếp {BOSS} hoàn lại gấp ba tiền thưởng cho pha xử lý nhanh trí!',
              delta: { cash: 45_000_000, smarts: 5, happiness: 12 },
              jobPerformanceDelta: 20,
            },
          ],
        },
      ],
    },
    {
      id: 'job_chef_secret_broth',
      title: 'Đối thủ cài gián điệp chôm công thức nước sốt gia truyền',
      category: 'career',
      contextBadge: '🍜 Tình huống Ẩm Thực',
      prompt:
        'Quán đối diện mới khai trương bất ngờ mời bạn 120 triệu ₫ chỉ để chép lại tỷ lệ 12 vị thảo mộc trong nồi nước sốt bí truyền của bếp bạn.',
      choices: [
        {
          id: 'loyal_upgrade_menu',
          label: 'Từ chối thẳng và trình làng thêm thực đơn mùa mới khiến quán đối diện vắng tanh',
          outcomes: [
            {
              text: 'Doanh thu nhà hàng lập đỉnh mới! Chủ nhà hàng {BOSS} tăng ngay 18% lương cứng cho bạn!',
              delta: { karma: 14, happiness: 12 },
              salaryRaisePct: 18,
              jobPerformanceDelta: 20,
            },
          ],
        },
        {
          id: 'give_decoy_spicy_recipe',
          label: 'Nhận 120 triệu rồi ghi cho họ công thức... thừa gấp 4 lần đại hồi & quế khâu hắc xì!',
          outcomes: [
            {
              text: 'Nồi nước dùng của đối thủ nồng như dầu gió không khách nào nuốt nổi, bạn bỏ túi 120 triệu cười thầm!',
              delta: { cash: 120_000_000, smarts: 5, happiness: 12, karma: -8 },
            },
          ],
        },
      ],
    },
    {
      id: 'job_chef_toxic_critic',
      title: 'TikToker ẩm thực đòi ăn chùa dọa đánh giá 1 sao',
      category: 'career',
      contextBadge: '🍜 Tình huống Ẩm Thực',
      prompt:
        'Một TikToker tự xưng "Chiến thần Review" gọi bàn tiệc hải sản 8 triệu rồi ngoắc tay đòi miễn phí 100% kèm phong bì 10 triệu, nếu không sẽ lên clip chê quán dở tệ!',
      choices: [
        {
          id: 'extract_cctv_expose',
          label: 'Yêu cầu thanh toán đủ từng đồng, trích xuất camera có ghi âm đăng công khai bảo vệ danh dự bếp',
          outcomes: [
            {
              text: 'Cộng đồng mạng đứng về phía quán bạn rần rần, khách xếp hàng dài cả cây số ủng hộ bếp chính trực!',
              delta: { fame: 16, karma: 15, happiness: 15, cash: 40_000_000 },
              promoteJob: true,
            },
          ],
        },
        {
          id: 'give_in_free_meal',
          label: 'Nín nhịn miễn phí bữa ăn cho êm chuyện',
          outcomes: [
            {
              text: 'Đỡ phiền phức trước mắt nhưng cả đội nhân viên bếp ấm ức mất tinh thần.',
              delta: { happiness: -8, stress: 8 },
              jobPerformanceDelta: -8,
            },
          ],
        },
      ],
    },
  ],

  // ======================== 11. DRIVER (TÀI XẾ CÔNG NGHỆ) ========================
  driver: [
    {
      id: 'job_drv_forgotten_gold_bag',
      title: 'Chiếc túi da bỏ quên ở ghế sau cuốc xe đêm',
      category: 'career',
      contextBadge: '🛵 Tình huống Tài Xế',
      prompt:
        'Trả khách ở sảnh khách sạn lúc 1 giờ sáng, bạn ({JOB_TITLE}) quay lại dọn xe thì phát hiện chiếc cặp da khóa số hé mở bên trong toàn cọc USD và sổ đỏ trị giá hơn 400 triệu ₫ tiền mặt!',
      choices: [
        {
          id: 'return_to_passenger',
          label: 'Quay đầu xe ngay lập tức bàn giao tận tay vị khách dưới sự chứng kiến của lễ tân khách sạn',
          outcomes: [
            {
              text: 'Vị khách Việt kiều cảm kích rút nóng 50 triệu ₫ hậu tạ, Hãng xe vinh danh bạn Tài xế Kim Cương và cất nhắc lên Quản lý đội xe!',
              delta: { cash: 50_000_000, karma: 24, fame: 10, happiness: 16 },
              promoteJob: true,
            },
          ],
        },
        {
          id: 'keep_bag_turn_off_app',
          label: 'Tắt App tháo SIM phóng thẳng về nhà cất gọn 400 triệu ₫',
          outcomes: [
            {
              weight: 1,
              text: 'Vị khách say xỉn không nhớ rơi ở quán bar hay trên xe, bạn ẵm trót lọt 400 triệu ₫!',
              delta: { cash: 400_000_000, karma: -28, stress: 15 },
            },
            {
              weight: 2,
              text: 'Bên trong cặp có gắn chip định vị AirTag! Công an tìm tới tận cửa khóa tài khoản vĩnh viễn và khởi tố tội chiếm giữ trái phép!',
              delta: { happiness: -28, karma: -20 },
              fireJob: true,
              prisonYears: 2,
              prisonReason: 'Chiếm giữ trái phép tài sản giá trị lớn của hành khách bỏ quên',
            },
          ],
        },
        {
          id: 'hand_to_police_station',
          label: 'Đem nộp thẳng Công an phường lập biên bản tìm chủ sở hữu đúng luật',
          outcomes: [
            {
              text: 'Chủ nhân nhận lại tài sản gửi tặng bạn 25 triệu ₫ cảm ơn cùng thư khen gửi thẳng về tổng đài hãng!',
              delta: { cash: 25_000_000, karma: 18, happiness: 12 },
              jobPerformanceDelta: 22,
            },
          ],
        },
      ],
    },
    {
      id: 'job_drv_suspicious_parcel',
      title: 'Đơn giao hàng hỏa tốc bọc kín 5 lớp băng keo đen',
      category: 'career',
      contextBadge: '🛵 Tình huống Tài Xế',
      prompt:
        'Một kẻ đeo khẩu trang kín mít dúi cho bạn hộp carton nhẹ tênh nhưng trả thêm 5 triệu tiền tip ngoài App, dặn: "Chạy đường hẻm né chốt giao thông, tuyệt đối không mở ra xem!"',
      choices: [
        {
          id: 'drive_straight_police',
          label: 'Nhận hộp rồi phóng thẳng xe vào sân đồn Công an trình báo nghi vấn hàng cấm!',
          outcomes: [
            {
              text: 'Quả nhiên bên trong là hàng lậu! Bạn giúp phá chuyên án lớn, nhận thưởng nóng Quần chúng Bảo vệ ANTQ +35 triệu ₫!',
              delta: { cash: 35_000_000, karma: 22, fame: 10, happiness: 14 },
              jobPerformanceDelta: 20,
            },
          ],
        },
        {
          id: 'cancel_order_refuse',
          label: 'Từ chối nhận đơn hủy chuyến tại chỗ tránh rước họa vào thân',
          outcomes: [
            {
              text: 'Quyết định tỉnh táo giúp bạn bình an vô sự chạy cuốc xe khác sạch sẽ.',
              delta: { smarts: 3, karma: 5 },
            },
          ],
        },
        {
          id: 'deliver_blind_for_5m',
          label: 'Ham 5 triệu tiền tươi nên nhắm mắt vít ga luồn hẻm giao luôn',
          outcomes: [
            {
              weight: 1,
              text: 'Giao xong nhận 5 triệu phóng biến không ngoái đầu lại.',
              delta: { cash: 5_000_000, karma: -12, stress: 10 },
            },
            {
              weight: 2,
              text: 'Tổ 141 chốt đầu hẻm kiểm tra hành chính phát hiện hàng cấm trong cốp — bạn bị tạm giam điều tra liên đới!',
              delta: { happiness: -30 },
              fireJob: true,
              prisonYears: 3,
              prisonReason: 'Vận chuyển trái phép hàng cấm do hám lợi bất chấp',
            },
          ],
        },
      ],
    },
    {
      id: 'job_drv_pregnant_emergency',
      title: 'Sản phụ chuyển dạ giữa kẹt xe giờ tan tầm',
      category: 'career',
      contextBadge: '🛵 Tình huống Tài Xế',
      prompt:
        'Trên cuốc xe chiều mưa tầm tã, một thai phụ bất ngờ vỡ ối đau đớn dữ dội trong khi ngã tư phía trước kẹt cứng hàng cây số!',
      choices: [
        {
          id: 'escort_csgt_hospital',
          label: 'Bật đèn khẩn cấp, nhờ chiến sĩ CSGT đứng chốt dẫn đường mở lối phóng thẳng vào sảnh Cấp cứu Từ Dũ / Phụ sản!',
          outcomes: [
            {
              text: 'Mẹ tròn con vuông ngay khi vừa tới viện! Gia đình nhận bạn làm cha/mẹ đỡ đầu và báo chí tôn vinh "Tài xế anh hùng"!',
              delta: { fame: 16, karma: 25, happiness: 20, cash: 20_000_000 },
              promoteJob: true,
            },
          ],
        },
        {
          id: 'call_115_first_aid',
          label: 'Tấp vào lề an toàn gọi 115 và trấn an hỗ trợ sơ cứu đúng hướng dẫn y tế',
          outcomes: [
            {
              text: 'Xe cấp cứu hú còi tiếp cận kịp thời, hãng xe thưởng nóng điểm 5 sao tuyệt đối cho bạn!',
              delta: { karma: 15, happiness: 12 },
              salaryRaisePct: 12,
            },
          ],
        },
      ],
    },
  ],

  // ======================== 12. BARISTA / F&B MANAGER (CHUỖI CÀ PHÊ) ========================
  barista: [
    {
      id: 'job_fb_cheap_syrup_supplier',
      title: 'Nhà cung cấp gạ tráo hạt cà phê tẩm hóa chất rẻ tiền',
      category: 'career',
      contextBadge: '☕ Tình huống Quản Lý F&B',
      prompt:
        'Một đầu mối nguyên liệu ngỏ ý chiết khấu riêng vào túi bạn ({JOB_TITLE}) 90 triệu/năm nếu bạn ký nhập lô bột cà phê độn bắp rang tẩm hương liệu thay cho hạt Arabica Cầu Đất chuẩn.',
      choices: [
        {
          id: 'roast_specialty_arabica',
          label: 'Từ chối thẳng, tự thiết kế thêm dòng Cold Brew Ủ Lạnh hạt Cầu Đất nguyên bản tăng biên lợi nhuận thật',
          outcomes: [
            {
              text: 'Món Cold Brew mới cháy hàng mỗi sáng! Chuỗi F&B cất nhắc bạn lên thẳng cấp Quản lý Vùng!',
              delta: { karma: 15, happiness: 14, smarts: 4 },
              promoteJob: true,
            },
          ],
        },
        {
          id: 'swap_cheap_beans',
          label: 'Nhận 90 triệu hoa hồng ngầm rồi trộn nửa hạt thật nửa bột rẻ tiền pha bán',
          outcomes: [
            {
              weight: 1,
              text: 'Khách uống đá sữa ngọt nên ít ai nhận ra, bạn đút túi 90 triệu tiền chênh.',
              delta: { cash: 90_000_000, karma: -18 },
            },
            {
              weight: 2,
              text: 'Đoàn kiểm tra ATTP lấy mẫu xét nghiệm đột xuất phát hiện phụ gia vượt ngưỡng — cửa hàng bị phạt, bạn bị đuổi việc!',
              delta: { happiness: -24, karma: -16 },
              fireJob: true,
            },
          ],
        },
      ],
    },
    {
      id: 'job_fb_karen_spill',
      title: 'Vị khách hống hách hất ly trà sữa vào nhân viên mới',
      category: 'career',
      contextBadge: '☕ Tình huống Quản Lý F&B',
      prompt:
        'Chỉ vì chờ order lâu hơn 3 phút giờ cao điểm, một vị khách ăn mặc sang chảnh hét ầm quán rồi hất nguyên ly trà đào vào mặt nhân viên mới {COWORKER} đang rưng rưng nước mắt!',
      choices: [
        {
          id: 'defend_staff_firmly',
          label: 'Bước ra che chắn bảo vệ {COWORKER}, hoàn tiền lịch sự và từ chối phục vụ kẻ hành xử thiếu văn hóa',
          outcomes: [
            {
              text: 'Khách cả quán vỗ tay ủng hộ cách xử lý đĩnh đạc! Toàn bộ nhân viên hết lòng cống hiến đưa doanh số quán lên Top 1 hệ thống!',
              delta: { karma: 18, happiness: 15, fame: 8 },
              jobPerformanceDelta: 22,
              salaryRaisePct: 14,
            },
          ],
        },
        {
          id: 'force_staff_apologize',
          label: 'Bắt {COWORKER} cúi đầu xin lỗi khách và tặng thêm voucher để giữ hòa khí bằng mọi giá',
          outcomes: [
            {
              text: '{COWORKER} tủi thân nộp đơn nghỉ việc ngay chiều đó, tinh thần cả ca làm việc tụt dốc thảm hại.',
              delta: { karma: -12, happiness: -10 },
              jobPerformanceDelta: -15,
            },
          ],
        },
      ],
    },
    {
      id: 'job_fb_secret_recipe_viral',
      title: 'Công thức Cà Phê Muối Kem Béo gây bão mạng',
      category: 'career',
      contextBadge: '☕ Tình huống Quản Lý F&B',
      prompt:
        'Ly cà phê muối kem phô mai bạn ngẫu hứng pha thử được khách check-in rần rần. Một thương hiệu trà sữa lớn ngỏ ý mua đứt công thức và kéo bạn sang làm Giám đốc R&D!',
      choices: [
        {
          id: 'register_signature_chain',
          label: 'Đàm phán với Sếp {BOSS} đưa món này thành Signature toàn chuỗi kèm chia % doanh thu cho bạn',
          outcomes: [
            {
              text: 'Sếp {BOSS} gật đầu chia thưởng 110 triệu ₫ và tăng lương kịch khung cho công thần sáng tạo!',
              delta: { cash: 110_000_000, happiness: 14, fame: 8 },
              promoteJob: true,
            },
          ],
        },
        {
          id: 'sell_recipe_side_cash',
          label: 'Bán đứt công thức lấy 130 triệu ₫ tiền mặt gọn lẹ',
          outcomes: [
            {
              text: 'Bạn cầm gọn 130 triệu ₫ tiền chuyển nhượng công thức đồ uống hot trend.',
              delta: { cash: 130_000_000, happiness: 10 },
            },
          ],
        },
      ],
    },
  ],
};
