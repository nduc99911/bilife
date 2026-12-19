import { LifeEvent } from '../types/game';

/**
 * Pack A: +66 Deep Occupational Scenarios for Career Tracks 1-13
 * Upgrades every single track from 1-3 scenarios up to 8+ unique BitLife-style dilemmas!
 */
export const CAREER_SCENARIOS_PACK_A: Record<string, Omit<LifeEvent, 'minAge' | 'maxAge'>[]> = {
  // ======================== 1. SOFTWARE ENGINEER (+5 -> 8 total) ========================
  software_eng: [
    {
      id: 'packA_it_ai_cofounder',
      title: 'Lời mời làm CTO đồng sáng lập Startup AI ngoài giờ',
      category: 'career',
      contextBadge: '💻 Tình huống Nghề IT',
      prompt:
        'Một cựu du học sinh Thung lũng Silicon ấn tượng với hồ sơ GitHub của bạn và mời bạn đứng tên CTO kiêm kiến trúc sư AI cho startup gọi vốn vòng Seed — đổi lại phải code đêm 4 tiếng mỗi ngày trong khi vẫn đang giữ chức {JOB_TITLE} dưới quyền Sếp {BOSS}!',
      choices: [
        {
          id: 'build_mvp_weekend',
          label: 'Nhận làm cố vấn kỹ thuật cuối tuần minh bạch ngoài giờ để giữ cả 2 nguồn thu nhập!',
          outcomes: [
            {
              weight: 3,
              text: 'Bản mẫu AI chạy mượt như mơ! Startup gọi vốn thành công và thưởng ngay cổ phần quy đổi +180 triệu ₫!',
              delta: { cash: 180_000_000, smarts: 6, stress: 10, happiness: 14 },
              jobPerformanceDelta: 6,
            },
            {
              weight: 1,
              text: 'Startup đốt sạch tiền vốn sau 6 tháng nhưng kinh nghiệm kiến trúc AI giúp bạn nổi như cồn trong công ty!',
              delta: { smarts: 7, stress: 8, happiness: 4 },
              jobPerformanceDelta: 12,
            },
          ],
        },
        {
          id: 'pitch_internal_ai',
          label: 'Mang ý tưởng AI đó đề xuất trực tiếp với Sếp {BOSS} lập dự án nội bộ để xin thăng chức!',
          outcomes: [
            {
              text: 'Sếp {BOSS} mê tít ý tưởng tiết kiệm 40% chi phí vận hành và đặc cách thăng chức cho bạn ngay trong quý!',
              delta: { smarts: 5, happiness: 16, karma: 6 },
              promoteJob: true,
              jobPerformanceDelta: 24,
            },
          ],
        },
        {
          id: 'reuse_company_code',
          label: 'Lén copy thư viện lõi của công ty sang ráp cho startup cho nhanh ăn thưởng nóng!',
          outcomes: [
            {
              weight: 1,
              text: 'Sản phẩm ra lò thần tốc mang về +260 triệu ₫ tiền mặt, tạm thời chưa ai soi ra!',
              delta: { cash: 260_000_000, karma: -22, happiness: 8 },
            },
            {
              weight: 2,
              text: 'Bộ phận Pháp chế quét mã nguồn phát hiện vi phạm bản quyền! Bạn bị sa thải ngay lập tức và đền hợp đồng!',
              delta: { cash: -80_000_000, happiness: -25, karma: -18 },
              fireJob: true,
            },
          ],
        },
      ],
    },
    {
      id: 'packA_it_overemployed',
      title: 'Cơ hội "2 tay 2 súng" làm Remote song song cho công ty Mỹ',
      category: 'career',
      contextBadge: '💻 Tình huống Nghề IT',
      prompt:
        'Công ty hiện tại cho làm việc từ xa 4 ngày/tuần. Một doanh nghiệp ở Texas ngỏ ý thuê bạn làm lập trình viên Remote theo múi giờ Mỹ trả lương quy đổi 95 triệu/tháng — nhưng lịch họp Daily Standup có thể bị đè nhau!',
      choices: [
        {
          id: 'juggle_two_laptops',
          label: 'Chơi lớn sắm 2 laptop tách biệt, tối ưu quy trình bằng AI để cân mượt cả 2 đầu lương!',
          outcomes: [
            {
              weight: 3,
              text: 'Kỹ năng quản lý thời gian cấp thần! Bạn gom trọn thu nhập kép +320 triệu ₫ trong năm mà cả hai bên đều khen làm nhanh!',
              delta: { cash: 320_000_000, smarts: 5, stress: 14, happiness: 15 },
            },
            {
              weight: 1,
              text: 'Quên tắt mic trong cuộc họp trùng giờ! Sếp {BOSS} nghe rõ mồn một giọng bạn báo cáo cho sếp Mỹ và đuổi việc thẳng cổ!',
              delta: { happiness: -20, stress: 12 },
              fireJob: true,
            },
          ],
        },
        {
          id: 'leverage_raise',
          label: 'Cầm thư mời lương đô la Mỹ lên bàn đàm phán thẳng thắn xin Sếp {BOSS} tăng lương giữ chân!',
          outcomes: [
            {
              text: 'Sếp {BOSS} sợ mất trụ cột nên ký duyệt tăng ngay +22% lương kèm thưởng giữ chân!',
              delta: { cash: 40_000_000, happiness: 14, smarts: 3 },
              salaryRaisePct: 22,
              jobPerformanceDelta: 10,
            },
          ],
        },
        {
          id: 'focus_one_mastery',
          label: 'Từ chối làm chui để giữ sức khỏe, dồn tâm sức thi chứng chỉ Cloud Architect quốc tế',
          outcomes: [
            {
              text: 'Đậu chứng chỉ điểm gần tuyệt đối, sức khỏe và cân bằng cuộc sống đều cực tốt!',
              delta: { smarts: 6, health: 4, stress: -8, happiness: 10 },
              jobPerformanceDelta: 14,
            },
          ],
        },
      ],
    },
    {
      id: 'packA_it_legacy_spaghetti',
      title: 'Khối mã nguồn "Mì Tôm" 10 năm tuổi không ai dám đụng vào',
      category: 'career',
      contextBadge: '💻 Tình huống Nghề IT',
      prompt:
        'Hệ thống tính cước lõi 50.000 dòng code cổ đại không có tài liệu vừa phát sinh lỗi làm chậm gấp 10 lần. {COWORKER} lắc đầu bỏ chạy còn Sếp {BOSS} giao thẳng cục than hồng này cho {JOB_TITLE} là bạn!',
      choices: [
        {
          id: 'refactor_modular',
          label: 'Viết bộ kiểm thử bao bọc rồi đập đi tái cấu trúc sạch bóng theo kiến trúc hiện đại!',
          outcomes: [
            {
              text: 'Tốc độ xử lý nhanh gấp 18 lần, tiết kiệm 2 tỷ tiền server mỗi năm! Bạn trở thành huyền thoại kỹ thuật của công ty!',
              delta: { cash: 75_000_000, smarts: 8, happiness: 16, stress: 8 },
              jobPerformanceDelta: 26,
              salaryRaisePct: 16,
            },
          ],
        },
        {
          id: 'duct_tape_cache',
          label: 'Bọc thêm lớp Redis Cache tạm bợ che lỗi cho qua hạn bàn giao cuối tuần',
          outcomes: [
            {
              text: 'Chạy tạm ổn kịp hạn chót, nhưng ai trong đội cũng biết quả bom hẹn giờ vẫn còn đó.',
              delta: { stress: -4, happiness: 4 },
              jobPerformanceDelta: 5,
            },
          ],
        },
        {
          id: 'auto_restart_cron',
          label: 'Cài script tự động khởi động lại server lúc 3h sáng mỗi ngày rồi báo "đã sửa triệt để"!',
          outcomes: [
            {
              weight: 2,
              text: 'Trò mẹo lươn lẹo chạy trót lọt nửa năm không ai hay, bạn nhàn tênh rung đùi uống cà phê!',
              delta: { happiness: 10, stress: -10, karma: -6 },
            },
            {
              weight: 1,
              text: 'Khách hàng VIP ở múi giờ châu Âu dính sập đúng 3h sáng! Sếp {BOSS} soi log phát hiện trừ nặng KPI!',
              delta: { happiness: -14, karma: -8 },
              jobPerformanceDelta: -22,
            },
          ],
        },
      ],
    },
    {
      id: 'packA_it_zero_day_bank',
      title: 'Phát hiện lỗ hổng chuyển tiền âm trong cổng thanh toán trước giờ ra mắt',
      category: 'career',
      contextBadge: '💻 Tình huống Nghề IT',
      prompt:
        'Lúc 11 giờ đêm trước ngày phát hành ứng dụng triệu người dùng, bạn vô tình phát hiện chỉ cần gửi số tiền âm là ví điện tử tự cộng thêm tiền vô hạn! Sếp {BOSS} đang ép chốt phát hành đúng sáng mai để ăn tiệc!',
      choices: [
        {
          id: 'halt_release_patch',
          label: 'Kiên quyết kéo phanh khẩn cấp hoãn ra mắt 4 tiếng để vá kín lỗ hổng bảo mật!',
          outcomes: [
            {
              text: 'Ban Tổng Giám đốc rùng mình khi xem bản demo lỗi! Bạn cứu công ty khỏi nguy cơ phá sản và được thăng chức đặc cách!',
              delta: { cash: 120_000_000, smarts: 6, karma: 16, happiness: 18 },
              promoteJob: true,
              jobPerformanceDelta: 28,
            },
          ],
        },
        {
          id: 'hotfix_silent_night',
          label: 'Tự thức trắng tới 5h sáng vá nóng và chạy kiểm thử tự động để kịp giờ G không làm vỡ kế hoạch',
          outcomes: [
            {
              text: 'App lên sóng đúng giờ hoàn hảo không một lỗi nhỏ! Sếp {BOSS} thưởng nóng 60 triệu ₫!',
              delta: { cash: 60_000_000, smarts: 5, health: -4, happiness: 12 },
              jobPerformanceDelta: 20,
            },
          ],
        },
        {
          id: 'ignore_not_my_ticket',
          label: 'Kệ, không nằm trong đầu việc được giao — đóng máy đi ngủ đúng giờ!',
          outcomes: [
            {
              text: 'Sáng hôm sau hacker khai thác rút sạch 12 tỷ ₫! Cả phòng kỹ thuật bị cắt toàn bộ thưởng Tết!',
              delta: { happiness: -16, karma: -12 },
              jobPerformanceDelta: -25,
            },
          ],
        },
      ],
    },
    {
      id: 'packA_it_hackathon_global',
      title: 'Cử đại diện đi thi Hackathon Khu vực Đông Nam Á tại Singapore',
      category: 'career',
      contextBadge: '💻 Tình huống Nghề IT',
      prompt:
        'Công ty được mời cử 1 đại diện {JOB_TITLE} sang Singapore thi đấu 48 giờ lập trình liên tục với giải thưởng 500 triệu ₫. Đồng nghiệp {COWORKER} gạ chia đôi giải nếu bạn chịu làm chung đội nhưng {COWORKER} chỉ giỏi... làm slide!',
      choices: [
        {
          id: 'solo_carry_win',
          label: 'Tự tin đăng ký đội tinh gọn 2 người: bạn code full-stack, để {COWORKER} lo thuyết trình tiếng Anh!',
          outcomes: [
            {
              text: 'Cặp bài trùng hoàn hảo giành Giải Nhất toàn Đông Nam Á! Phần thưởng của bạn lên tới +250 triệu ₫ và danh tiếng vang xa!',
              delta: { cash: 250_000_000, smarts: 7, fame: 10, happiness: 18 },
              salaryRaisePct: 14,
              jobPerformanceDelta: 22,
            },
          ],
        },
        {
          id: 'mentor_junior_team',
          label: 'Dẫn dắt nhóm thực tập sinh trẻ đi thi để truyền lửa công nghệ cho thế hệ sau',
          outcomes: [
            {
              text: 'Đội giành Giải Sáng tạo Xuất sắc (+80 triệu ₫), cả phòng kỹ thuật kính nể phong thái thủ lĩnh của bạn!',
              delta: { cash: 80_000_000, karma: 14, smarts: 4, happiness: 14 },
              jobPerformanceDelta: 18,
            },
          ],
        },
        {
          id: 'skip_stay_chill',
          label: 'Nhường suất đi công tác mệt mỏi đó cho người khác để ở nhà nghỉ cuối tuần',
          outcomes: [
            {
              text: 'Cuối tuần thư thái nạp lại năng lượng, tinh thần sảng khoái hẳn lên.',
              delta: { stress: -12, health: 4, happiness: 6 },
            },
          ],
        },
      ],
    },
  ],

  // ======================== 2. DOCTOR (+5 -> 8 total) ========================
  doctor: [
    {
      id: 'packA_doc_vip_queue',
      title: 'Đại gia nghìn tỷ quát tháo đòi chen ngang phòng Cấp cứu',
      category: 'career',
      contextBadge: '🩺 Tình huống Y Khoa',
      prompt:
        'Phòng trực cấp cứu đang quá tải vì tai nạn giao thông. Một vị đại gia chỉ bị xước tay nhẹ nhưng vung xấp tiền 50 triệu ₫ trước mặt {JOB_TITLE} đòi bạn bỏ bệnh nhân công nhân đang nguy kịch để khâu tay cho ông ta trước!',
      choices: [
        {
          id: 'save_critical_first',
          label: 'Dõng dạc từ chối tiền, kiên quyết cứu người công nhân nguy kịch đúng y đức phân loại cấp cứu!',
          outcomes: [
            {
              text: 'Ca mổ thành công cứu sống trụ cột một gia đình! Clip camera hành lang lan truyền khiến cả nước ngợi ca vị lương y bản lĩnh!',
              delta: { karma: 22, fame: 14, happiness: 18 },
              promoteJob: true,
              jobPerformanceDelta: 24,
            },
          ],
        },
        {
          id: 'delegate_calmly',
          label: 'Bình tĩnh điều y tá sát trùng băng ép cho đại gia ngay tại ghế chờ, còn mình tập trung mổ ca nặng',
          outcomes: [
            {
              text: 'Xử lý vẹn cả đôi đường! Vị đại gia nguôi giận thấy bạn quá chuyên nghiệp nên tài trợ hẳn 2 máy thở cho khoa!',
              delta: { cash: 45_000_000, smarts: 5, karma: 14, happiness: 15 },
              jobPerformanceDelta: 20,
            },
          ],
        },
        {
          id: 'pocket_50m_vip',
          label: 'Nhận nhanh 50 triệu ₫ khâu thẩm mỹ VIP cho đại gia trước trong 10 phút',
          outcomes: [
            {
              weight: 1,
              text: 'Bạn bỏ túi 50 triệu ₫ tiền bồi dưỡng, may mắn ca nặng vẫn kịp bác sĩ khác tiếp ứng.',
              delta: { cash: 50_000_000, karma: -22 },
            },
            {
              weight: 2,
              text: 'Người nhà bệnh nhân quay clip tố cáo lên Bộ Y tế! Bạn bị kỷ luật cảnh cáo toàn viện và cắt thi đua!',
              delta: { fame: -18, happiness: -20, karma: -20 },
              jobPerformanceDelta: -30,
            },
          ],
        },
      ],
    },
    {
      id: 'packA_doc_pharma_kickback',
      title: 'Trình dược viên gạ kê toa thuốc ngoại giá đắt gấp 4 lần',
      category: 'career',
      contextBadge: '🩺 Tình huống Y Khoa',
      prompt:
        'Đại diện hãng dược ngoại mời bạn đi ăn tối sang trọng, đề nghị chiết khấu nóng 120 triệu ₫ nếu bạn ưu tiên kê dòng thuốc kháng sinh đắt đỏ của họ thay vì thuốc nội tương đương hoạt chất cho bệnh nhân!',
      choices: [
        {
          id: 'prescribe_best_value',
          label: 'Từ chối thẳng thừng: chỉ kê đúng thuốc tốt nhất và hợp túi tiền nhất cho người bệnh!',
          outcomes: [
            {
              text: 'Bệnh nhân khỏi nhanh ít tốn kém truyền tai nhau xếp hàng khám đúng tên bạn! Uy tín chuyên môn tăng vọt!',
              delta: { karma: 18, happiness: 14, fame: 6 },
              jobPerformanceDelta: 18,
              salaryRaisePct: 10,
            },
          ],
        },
        {
          id: 'ask_clinical_study',
          label: 'Yêu cầu hãng tài trợ công khai cho Hội thảo Nghiên cứu Khoa học của Bệnh viện thay vì đút lót cá nhân',
          outcomes: [
            {
              text: 'Trưởng khoa {BOSS} đánh giá rất cao sự minh bạch và cử bạn làm chủ tọa hội thảo y khoa toàn quốc!',
              delta: { smarts: 6, karma: 14, fame: 8, happiness: 12 },
              jobPerformanceDelta: 22,
            },
          ],
        },
        {
          id: 'take_120m_kickback',
          label: 'Gật đầu nhận gói hoa hồng 120 triệu ₫ dưới vỏ bọc "phí diễn giả tư vấn"',
          outcomes: [
            {
              weight: 2,
              text: 'Tiền hoa hồng chảy gọn +120 triệu ₫ nhưng lương tâm bác sĩ thấy hơi cắn rứt.',
              delta: { cash: 120_000_000, karma: -24, happiness: 2 },
            },
            {
              weight: 1,
              text: 'Thanh tra Bảo hiểm Y tế soi đơn thuốc bất thường! Bạn bị đình chỉ công tác và phạt hành chính nặng!',
              delta: { cash: -150_000_000, happiness: -25, karma: -20 },
              fireJob: true,
            },
          ],
        },
      ],
    },
    {
      id: 'packA_doc_helicopter_organ',
      title: 'Chuyến bay vận chuyển tim hiến tạng xuyên đêm trong bão lớn',
      category: 'career',
      contextBadge: '🩺 Tình huống Y Khoa',
      prompt:
        'Trái tim hiến tặng từ miền Trung chỉ còn khung giờ vàng 4 tiếng để ghép cho một em bé 8 tuổi tại bệnh viện của bạn, nhưng trời đang mưa bão mù mịt! Trưởng khoa {BOSS} hỏi ai dám xung phong vào kíp mổ trắng đêm?',
      choices: [
        {
          id: 'lead_transplant_team',
          label: 'Xung phong cầm dao mổ chính thực hiện ca ghép tim lịch sử suốt 7 giờ căng thẳng!',
          outcomes: [
            {
              text: 'Trái tim đập trở lại nhịp đầu tiên trong lồng ngực em bé! Cả nước vỡ òa, bạn được trao Bằng khen Thầy thuốc Ưu tú & thăng chức!',
              delta: { cash: 100_000_000, smarts: 7, karma: 26, fame: 18, health: -4, happiness: 22 },
              promoteJob: true,
              jobPerformanceDelta: 30,
            },
          ],
        },
        {
          id: 'coordinate_logistics',
          label: 'Đảm nhận điều phối xe dẫn đường CSGT và phòng mổ dự phòng đảm bảo không trễ dù chỉ 1 phút',
          outcomes: [
            {
              text: 'Hậu cần chính xác từng giây giúp ca ghép thành công rực rỡ! Bệnh viện thưởng nóng +35 triệu ₫!',
              delta: { cash: 35_000_000, karma: 18, smarts: 4, happiness: 15 },
              jobPerformanceDelta: 18,
            },
          ],
        },
        {
          id: 'step_back_rest',
          label: 'Nhường cho ê-kíp khác vì vừa kết thúc ca trực 24 giờ để tránh rủi ro mệt mỏi',
          outcomes: [
            {
              text: 'Lựa chọn thận trọng đảm bảo an toàn y khoa, bạn ngủ bù lấy lại thể lực tốt.',
              delta: { health: 6, stress: -8, happiness: 4 },
            },
          ],
        },
      ],
    },
    {
      id: 'packA_doc_fake_tiktok_healer',
      title: 'TikToker triệu view bán "Nước lá chữa ung thư" khiến bệnh nhân bỏ phác đồ',
      category: 'career',
      contextBadge: '🩺 Tình huống Y Khoa',
      prompt:
        'Nhiều bệnh nhân tại khoa bạn nghe lời một "Thần y mạng" bỏ thuốc điều trị để uống nước lá không rõ nguồn gốc rồi nhập viện nguy kịch! Gã TikToker còn thách bạn lên livestream tranh luận trực tiếp!',
      choices: [
        {
          id: 'science_livestream_debunk',
          label: 'Nhận lời lên sóng đối chất bằng dữ liệu xét nghiệm lâm sàng vạch trần trò lừa đảo!',
          outcomes: [
            {
              text: 'Màn phản biện sắc bén đạt 8 triệu lượt xem! Hàng nghìn bệnh nhân quay lại điều trị đúng phác đồ, kênh y học của bạn nổi tiếng khắp nước!',
              delta: { cash: 65_000_000, fame: 20, smarts: 6, karma: 22, happiness: 18 },
              jobPerformanceDelta: 22,
            },
          ],
        },
        {
          id: 'report_health_ministry',
          label: 'Lập hồ sơ bệnh án các ca biến chứng gửi thẳng Sở Y tế & Công an xử lý hình sự',
          outcomes: [
            {
              text: 'Cơ sở bán thuốc giả bị triệt phá chỉ sau 48 giờ! Bạn cứu sống hàng trăm người khỏi cảnh tiền mất tật mang!',
              delta: { karma: 20, happiness: 14, smarts: 4 },
              jobPerformanceDelta: 16,
            },
          ],
        },
        {
          id: 'ignore_social_drama',
          label: 'Tập trung cứu chữa tận tâm từng ca bệnh tại phòng khám, không đôi co trên mạng xã hội',
          outcomes: [
            {
              text: 'Giữ tâm thế bình tĩnh an yên, bệnh nhân tin tưởng tuyệt đối vào tay nghề của bạn.',
              delta: { stress: -6, karma: 8, happiness: 8 },
            },
          ],
        },
      ],
    },
    {
      id: 'packA_doc_exhausted_shift',
      title: 'Ca trực thứ 36 liên tiếp — tay bắt đầu run nhẹ trước ca mổ ruột thừa',
      category: 'career',
      contextBadge: '🩺 Tình huống Y Khoa',
      prompt:
        'Bác sĩ {COWORKER} đột ngột sốt xuất huyết xin nghỉ nên bạn phải gánh 2 ca trực liền. Lúc 4 giờ sáng lại có ca viêm ruột thừa cấp cần mổ gấp trong khi mắt bạn đã hoa lên vì thiếu ngủ!',
      choices: [
        {
          id: 'call_backup_assist',
          label: 'Gọi bác sĩ trực lãnh đạo hỗ trợ đứng phụ kiểm tra chéo từng đường khâu đảm bảo an toàn tuyệt đối',
          outcomes: [
            {
              text: 'Ca mổ hoàn hảo không biến chứng! Trưởng khoa {BOSS} khen bạn giữ đúng kỷ luật an toàn người bệnh!',
              delta: { karma: 14, smarts: 4, happiness: 12 },
              jobPerformanceDelta: 18,
            },
          ],
        },
        {
          id: 'espresso_solo_surgery',
          label: 'Uống 2 ly cà phê đen đặc, hít sâu tự tay mổ một mình cho xong sớm',
          outcomes: [
            {
              weight: 2,
              text: 'Bản lĩnh thép! Ca mổ nội soi xong gọn trong 40 phút, bệnh nhân hồi phục thần tốc!',
              delta: { health: -6, stress: 10, happiness: 12, smarts: 3 },
              jobPerformanceDelta: 20,
              salaryRaisePct: 10,
            },
            {
              weight: 1,
              text: 'Quá mệt khiến vết khâu bị chảy máu phải mổ lại! Bạn bị Hội đồng Chuyên môn nhắc nhở nghiêm khắc.',
              delta: { health: -8, happiness: -16, stress: 14 },
              jobPerformanceDelta: -18,
            },
          ],
        },
        {
          id: 'transfer_neighbor_hospital',
          label: 'Hội chẩn nhanh và chuyển tuyến an toàn sang viện đối diện cách 5 phút xe cấp cứu',
          outcomes: [
            {
              text: 'Bệnh nhân được mổ kịp thời an toàn, còn bạn kịp chợp mắt giữ sức cho ca sáng.',
              delta: { health: 4, karma: 6, happiness: 6 },
            },
          ],
        },
      ],
    },
  ],

  // ======================== 3. BANKER (+5 -> 8 total) ========================
  banker: [
    {
      id: 'packA_bank_aml_50b',
      title: 'Khách VIP mang vali 50 tỷ tiền mặt đòi chuyển ra nước ngoài không hóa đơn',
      category: 'career',
      contextBadge: '🏦 Tình huống Ngân Hàng',
      prompt:
        'Một khách hàng đeo đồng hồ Patek Philippe ghé phòng VIP của bạn ({JOB_TITLE}), đề nghị chia nhỏ 50 tỷ ₫ sang 20 tài khoản chuyển ra nước ngoài và hứa biếu riêng bạn 350 triệu ₫ "phí cà phê" nếu bỏ qua bước xác minh nguồn tiền (AML)!',
      choices: [
        {
          id: 'file_str_report',
          label: 'Lịch sự từ chối và lập ngay Báo cáo Giao dịch Đáng ngờ (STR) gửi khối Kiểm soát Tuân thủ!',
          outcomes: [
            {
              text: 'Đường dây rửa tiền xuyên quốc gia bị chặn đứng! Ngân hàng Nhà nước khen thưởng và Sếp {BOSS} thăng chức ngay cho bạn!',
              delta: { cash: 90_000_000, karma: 22, smarts: 5, happiness: 16 },
              promoteJob: true,
              jobPerformanceDelta: 26,
            },
          ],
        },
        {
          id: 'demand_full_kyc',
          label: 'Yêu cầu bổ sung đủ hồ sơ thuế & chứng từ hợp pháp rồi tư vấn gói gửi tiết kiệm VIP chính ngạch',
          outcomes: [
            {
              text: 'Vị khách nể nguyên tắc chắc chắn của bạn nên gửi hợp pháp 15 tỷ vào kỳ hạn 12 tháng, bạn vượt xa KPI huy động năm!',
              delta: { cash: 55_000_000, smarts: 4, happiness: 14 },
              jobPerformanceDelta: 22,
              salaryRaisePct: 12,
            },
          ],
        },
        {
          id: 'split_smurfing_350m',
          label: 'Nhắm mắt tách lệnh chuyển chui để đút túi nóng 350 triệu ₫!',
          outcomes: [
            {
              weight: 1,
              text: 'Phi vụ trót lọt giúp bạn cầm gọn +350 triệu ₫ tiền mặt ngoài luồng!',
              delta: { cash: 350_000_000, karma: -30, happiness: 6 },
            },
            {
              weight: 2,
              text: 'Hệ thống AI chống rửa tiền phát hiện chuỗi giao dịch bất thường! Bạn bị sa thải và dính án tiếp tay rửa tiền!',
              delta: { happiness: -30, karma: -25 },
              fireJob: true,
              prisonYears: 2,
              prisonReason: 'Vi phạm quy định phòng chống rửa tiền tại tổ chức tín dụng',
            },
          ],
        },
      ],
    },
    {
      id: 'packA_bank_insider_golf',
      title: 'Nghe lỏm tin mật thâu tóm M&A trên sân Golf VIP',
      category: 'career',
      contextBadge: '🏦 Tình huống Ngân Hàng',
      prompt:
        'Trong lúc tiếp khách cùng Sếp {BOSS}, bạn vô tình nghe hai Chủ tịch tập đoàn niêm yết xác nhận tuần sau sẽ công bố thương vụ sáp nhập đẩy cổ phiếu tăng trần 5 phiên liên tiếp!',
      choices: [
        {
          id: 'pitch_advisory_bank',
          label: 'Tuyệt đối không đánh chui cổ phiếu, mà chào gói dịch vụ Tư vấn Bảo lãnh Phát hành của Ngân hàng mình!',
          outcomes: [
            {
              text: 'Ngân hàng trúng hợp đồng tư vấn phí hàng chục tỷ! Bạn nhận thưởng thương vụ +160 triệu ₫ và tăng lương nóng!',
              delta: { cash: 160_000_000, smarts: 6, karma: 14, happiness: 18 },
              salaryRaisePct: 18,
              jobPerformanceDelta: 26,
            },
          ],
        },
        {
          id: 'secret_relative_buy',
          label: 'Nhờ người thân mượn tài khoản gom mạnh cổ phiếu đón sóng trước ngày công bố!',
          outcomes: [
            {
              weight: 2,
              text: 'Cổ phiếu tăng trần 6 phiên liên tiếp! Bạn chốt lời bí mật bỏ túi +420 triệu ₫!',
              delta: { cash: 420_000_000, karma: -20, happiness: 14 },
            },
            {
              weight: 1,
              text: 'Ủy ban Chứng khoán truy vết giao dịch nội gián! Bạn bị phạt nặng 500 triệu ₫ và mất việc!',
              delta: { cash: -500_000_000, happiness: -25, karma: -20 },
              fireJob: true,
            },
          ],
        },
        {
          id: 'keep_silent_ethics',
          label: 'Giữ kín như bưng đúng đạo đức nghề Tài chính, không trục lợi tin mật',
          outcomes: [
            {
              text: 'Đêm ngủ ngon không lo thanh tra gõ cửa, uy tín nghề nghiệp sạch bóng!',
              delta: { karma: 14, stress: -6, happiness: 8 },
            },
          ],
        },
      ],
    },
    {
      id: 'packA_bank_bad_debt_tycoon',
      title: 'Chủ đầu tư bất động sản xin đảo nợ khoản vay 200 tỷ trước kỳ chốt sổ',
      category: 'career',
      contextBadge: '🏦 Tình huống Ngân Hàng',
      prompt:
        'Khách hàng doanh nghiệp lớn nhất chi nhánh đang cạn dòng tiền, sắp nhảy nhóm nợ xấu khiến KPI cả chi nhánh sụp đổ. Giám đốc công ty đó cầu xin bạn nâng khống giá trị tài sản đảm bảo thêm 30% để giải ngân gói mới!',
      choices: [
        {
          id: 'restructure_real_assets',
          label: 'Từ chối nâng khống nhưng thiết kế phương án cơ cấu nợ + bán bớt 1 dự án nhỏ để thu hồi dòng tiền thật!',
          outcomes: [
            {
              text: 'Doanh nghiệp thoát cảnh vỡ nợ và trả đủ lãi gốc! Hội sở khen bạn là bậc thầy tái cơ cấu tín dụng!',
              delta: { cash: 95_000_000, smarts: 7, karma: 12, happiness: 16 },
              promoteJob: true,
              jobPerformanceDelta: 25,
            },
          ],
        },
        {
          id: 'freeze_collateral_strict',
          label: 'Thực hiện nghiêm quy trình siết tài sản đảm bảo theo đúng hợp đồng tín dụng',
          outcomes: [
            {
              text: 'Bảo toàn 100% vốn cho ngân hàng không thất thoát một xu, Sếp {BOSS} ghi nhận bản lĩnh thép.',
              delta: { smarts: 4, karma: 8, happiness: 8 },
              jobPerformanceDelta: 14,
            },
          ],
        },
        {
          id: 'inflate_appraisal_bribe',
          label: 'Thông đồng bên thẩm định đẩy khống giá đất lên 30% ăn phong bì 200 triệu ₫!',
          outcomes: [
            {
              weight: 1,
              text: 'Hồ sơ qua trót lọt cuối quý, bạn cầm 200 triệu ₫ và tạm đạt chỉ tiêu năm nay.',
              delta: { cash: 200_000_000, karma: -22 },
            },
            {
              weight: 2,
              text: '6 tháng sau doanh nghiệp tuyên bố phá sản! Kiểm toán lôi ra hồ sơ nâng khống giá khiến bạn bị sa thải và truy cứu!',
              delta: { happiness: -28, karma: -24 },
              fireJob: true,
              prisonYears: 2,
              prisonReason: 'Vi phạm quy định về cho vay trong hoạt động tổ chức tín dụng',
            },
          ],
        },
      ],
    },
    {
      id: 'packA_bank_run_rumor',
      title: 'Tin đồn thất thiệt khiến hàng trăm người kéo tới chi nhánh rút tiền ồ ạt!',
      category: 'career',
      contextBadge: '🏦 Tình huống Ngân Hàng',
      prompt:
        'Một bài đăng giả mạo trên mạng xã hội tung tin đồn ngân hàng mất thanh khoản khiến sáng thứ Hai sảnh giao dịch đông nghẹt khách đòi rút sổ tiết kiệm trước hạn! Sếp {BOSS} cuống cuồng giao bạn xử lý đám đông!',
      choices: [
        {
          id: 'calm_open_counters',
          label: 'Mở hết 100% quầy giao dịch, mời trà mát, công bố trực tiếp tỷ lệ dự trữ an toàn và sẵn sàng chi trả ngay!',
          outcomes: [
            {
              text: 'Thấy ngân hàng dồi dào tiền mặt và phong thái đĩnh đạc của bạn, 80% khách hàng yên tâm gửi lại ngay tại quầy! Bạn được thưởng lớn!',
              delta: { cash: 85_000_000, fame: 10, smarts: 6, happiness: 18 },
              jobPerformanceDelta: 26,
              salaryRaisePct: 15,
            },
          ],
        },
        {
          id: 'vip_personal_calls',
          label: 'Gọi điện trấn an từng khách hàng lớn nắm giữ 70% tiền gửi chi nhánh suốt trưa không nghỉ',
          outcomes: [
            {
              text: 'Giữ chân thành công 95% lượng tiền gửi VIP! Chi nhánh vượt bão an toàn ngoạn mục!',
              delta: { cash: 50_000_000, stress: 10, happiness: 14 },
              jobPerformanceDelta: 20,
            },
          ],
        },
        {
          id: 'stall_system_maintenance',
          label: 'Giả vờ báo "hệ thống bảo trì" đóng cửa quầy để câu giờ tới chiều',
          outcomes: [
            {
              text: 'Khách càng hoảng loạn quay clip tung lên mạng khiến khủng hoảng trầm trọng hơn! Bạn bị kiểm điểm nặng!',
              delta: { happiness: -16, stress: 14 },
              jobPerformanceDelta: -22,
            },
          ],
        },
      ],
    },
    {
      id: 'packA_bank_fx_flash_crash',
      title: 'Biến động tỷ giá Ngoại hối chớp nhoáng trong 5 phút phiên Á',
      category: 'career',
      contextBadge: '🏦 Tình huống Ngân Hàng',
      prompt:
        'Ngân hàng Trung ương nước lớn bất ngờ điều chỉnh lãi suất khiến tỷ giá USD/JPY và Vàng lao dốc dựng đứng trong 3 phút! Danh mục phòng vệ rủi ro của khách hàng xuất nhập khẩu đang đứng trước nguy cơ lỗ 15 tỷ!',
      choices: [
        {
          id: 'execute_hedge_lightning',
          label: 'Kích hoạt ngay lệnh phòng hộ quyền chọn (FX Option Hedge) khóa chặt tỷ giá an toàn cho khách!',
          outcomes: [
            {
              text: 'Cú bấm lệnh thần tốc cứu khách hàng thoát lỗ 15 tỷ và mang về lãi chênh lệch +110 triệu ₫ thưởng phòng kinh doanh!',
              delta: { cash: 110_000_000, smarts: 7, happiness: 16 },
              jobPerformanceDelta: 24,
            },
          ],
        },
        {
          id: 'call_client_confirm',
          label: 'Gọi điện khẩn cho Giám đốc Tài chính khách hàng xác nhận khẩu vị rủi ro trước khi vào lệnh',
          outcomes: [
            {
              text: 'Đúng quy trình tuân thủ 100%, khách hàng rất hài lòng và ký gia hạn hạn mức tín dụng thêm 3 năm!',
              delta: { smarts: 4, karma: 8, happiness: 10 },
              jobPerformanceDelta: 15,
            },
          ],
        },
        {
          id: 'bet_prop_reversal',
          label: 'Đánh ngược sóng bắt đáy gấp đôi khối lượng hòng ăn cú hồi chữ V lịch sử!',
          outcomes: [
            {
              weight: 1,
              text: 'Cú bắt đáy thế kỷ! Thị trường bật ngược giúp bàn giao dịch lãi đậm, bạn ôm thưởng +280 triệu ₫!',
              delta: { cash: 280_000_000, happiness: 20, stress: 12 },
              jobPerformanceDelta: 22,
            },
            {
              weight: 2,
              text: 'Tỷ giá rơi thủng đáy thứ 2! Vượt hạn mức cắt lỗ khiến bạn bị Sếp {BOSS} đình chỉ quyền giao dịch!',
              delta: { happiness: -20, stress: 16 },
              jobPerformanceDelta: -26,
            },
          ],
        },
      ],
    },
  ],

  // ======================== 4. LAWYER (+5 -> 8 total) ========================
  lawyer: [
    {
      id: 'packA_law_heir_dashcam',
      title: 'Thiếu gia gây tai nạn bỏ trốn đưa 800 triệu thuê bạn chạy trắng án',
      category: 'career',
      contextBadge: '⚖️ Tình huống Luật Sư',
      prompt:
        'Gia đình một thiếu gia giàu có mang hồ sơ và 800 triệu ₫ đặt cọc mời bạn ({JOB_TITLE}) bào chữa cho con trai họ — nhưng khi xem kỹ video camera hành trình gốc, bạn thấy rõ hắn say rượu vượt đèn đỏ tông nạn nhân rồi bỏ chạy!',
      choices: [
        {
          id: 'advise_surrender_compensate',
          label: 'Chỉ nhận vụ án nếu bị cáo ra đầu thú thành khẩn và bồi thường thỏa đáng 100% cho gia đình nạn nhân!',
          outcomes: [
            {
              text: 'Gia đình bị cáo nghe theo kế sách nhân văn giúp nạn nhân qua cơn nguy kịch và bị cáo được hưởng khoan hồng đúng pháp luật! Bạn nhận thù lao sạch +220 triệu ₫!',
              delta: { cash: 220_000_000, karma: 20, fame: 12, happiness: 18 },
              jobPerformanceDelta: 24,
            },
          ],
        },
        {
          id: 'refuse_case_principle',
          label: 'Từ chối thẳng thừng không tiếp tay bóp méo sự thật để giữ sạch lương tâm nghề Luật',
          outcomes: [
            {
              text: 'Đồng nghiệp và Đoàn Luật sư vô cùng nể trọng khí chất chính trực của bạn!',
              delta: { karma: 18, happiness: 12, smarts: 3 },
              jobPerformanceDelta: 12,
            },
          ],
        },
        {
          id: 'hide_dashcam_800m',
          label: 'Dùng thủ thuật hủy chứng cứ camera hành trình để lật trắng án ôm trọn 800 triệu ₫!',
          outcomes: [
            {
              weight: 1,
              text: 'Bạn thắng kiện gây chấn động và bỏ túi +800 triệu ₫, nhưng dư luận phẫn nộ gọi bạn là "Luật sư của quỷ"!',
              delta: { cash: 800_000_000, fame: 12, karma: -35, happiness: -2 },
            },
            {
              weight: 2,
              text: 'Viện Kiểm sát thu được bản sao camera từ đám mây! Bạn bị tước thẻ luật sư và truy tố tội che giấu chứng cứ!',
              delta: { happiness: -32, karma: -30 },
              fireJob: true,
              prisonYears: 2,
              prisonReason: 'Che giấu, tiêu hủy chứng cứ vụ án hình sự',
            },
          ],
        },
      ],
    },
    {
      id: 'packA_law_pro_bono_village',
      title: 'Bà con vùng quê nghèo cầu cứu vụ tranh chấp đất nông nghiệp bị lấn chiếm',
      category: 'career',
      contextBadge: '⚖️ Tình huống Luật Sư',
      prompt:
        '30 hộ nông dân lặn lội lên văn phòng luật tìm bạn cầu cứu vì một doanh nghiệp địa ốc dựng hàng rào lấn chiếm đất canh tác lâu năm. Họ không có tiền trả phí luật sư, trong khi Sếp {BOSS} đang thúc chạy chỉ tiêu doanh thu!',
      choices: [
        {
          id: 'take_pro_bono_win',
          label: 'Nhận bào chữa miễn phí (Pro Bono) ngoài giờ, lật từng tờ bản đồ địa chính cổ thắng kiện cho bà con!',
          outcomes: [
            {
              text: 'Tòa tuyên trả lại 100% đất cho 30 hộ dân! Báo chí ca ngợi rầm rộ khiến hàng loạt doanh nghiệp lớn tự tìm tới ký hợp đồng cố vấn với bạn (+150 triệu ₫)!',
              delta: { cash: 150_000_000, karma: 26, fame: 18, happiness: 22 },
              promoteJob: true,
              jobPerformanceDelta: 26,
            },
          ],
        },
        {
          id: 'mediate_fair_payout',
          label: 'Đứng ra hòa giải ép doanh nghiệp địa ốc đền bù theo giá thị trường gấp 3 lần cho dân',
          outcomes: [
            {
              text: 'Cả hai bên cùng bắt tay vui vẻ! Doanh nghiệp còn trả phí hòa giải cho văn phòng luật giúp bạn tăng lương +14%!',
              delta: { cash: 70_000_000, karma: 18, smarts: 5, happiness: 15 },
              salaryRaisePct: 14,
              jobPerformanceDelta: 20,
            },
          ],
        },
        {
          id: 'decline_no_budget',
          label: 'Hướng dẫn bà con sang Trung tâm Trợ giúp Pháp lý Nhà nước để tập trung vụ thương mại lớn',
          outcomes: [
            {
              text: 'Bạn giữ trọn thời gian xử lý 3 hợp đồng thương mại lớn, hoàn thành gọn KPI quý.',
              delta: { cash: 40_000_000, smarts: 2, happiness: 5 },
              jobPerformanceDelta: 10,
            },
          ],
        },
      ],
    },
    {
      id: 'packA_law_lying_witness',
      title: 'Nhân chứng chủ chốt bất ngờ lật lời ngay giữa phiên tòa xét xử!',
      category: 'career',
      contextBadge: '⚖️ Tình huống Luật Sư',
      prompt:
        'Giữa phiên tòa tranh chấp hợp đồng 40 tỷ ₫, nhân chứng bên đối thủ đột nhiên khai man hoàn toàn sai sự thật khiến Hội đồng Xét xử bắt đầu nghiêng về phía họ! Bạn chỉ có 3 phút xét hỏi phản công!',
      choices: [
        {
          id: 'cross_exam_trap',
          label: 'Tung chuỗi 5 câu hỏi xoáy gài bẫy thời gian & hóa đơn sân bay khiến nhân chứng tự lộ lời nói dối trước tòa!',
          outcomes: [
            {
              text: 'Pha lật kèo kinh điển như phim điện ảnh! Nhân chứng cứng họng thừa nhận khai man, bạn thắng tuyệt đối nhận thưởng thắng kiện +240 triệu ₫!',
              delta: { cash: 240_000_000, smarts: 8, fame: 14, happiness: 20 },
              salaryRaisePct: 16,
              jobPerformanceDelta: 28,
            },
          ],
        },
        {
          id: 'request_subpoena_delay',
          label: 'Đề nghị Tòa tạm hoãn phiên xử 7 ngày để triệu tập sao kê viễn thông đối chứng',
          outcomes: [
            {
              text: 'Chứng cứ viễn thông đập tan lời khai giả! Thân chủ thắng kiện an toàn, tin tưởng giao thêm vụ mới!',
              delta: { cash: 110_000_000, smarts: 5, happiness: 12 },
              jobPerformanceDelta: 18,
            },
          ],
        },
        {
          id: 'settle_half_now',
          label: 'Xin nghỉ giải lao đàm phán hòa giải chia đôi thiệt hại cho xong nhanh',
          outcomes: [
            {
              text: 'Thân chủ miễn cưỡng đồng ý thu hồi 50%, không quá hài lòng với kết quả.',
              delta: { happiness: -4 },
              jobPerformanceDelta: -6,
            },
          ],
        },
      ],
    },
    {
      id: 'packA_law_whistleblower_usb',
      title: 'Người tố giác bí mật gửi chiếc USB chứa chứng cứ trốn thuế 100 tỷ',
      category: 'career',
      contextBadge: '⚖️ Tình huống Luật Sư',
      prompt:
        'Một cựu kế toán của đối thủ lén nhét vào cặp tài liệu của bạn chiếc USB chứa bảng tính hai sổ sách trốn thuế 100 tỷ — nhưng nếu sử dụng chứng cứ thu thập không hợp lệ tại tòa, chính bạn có thể bị khiếu nại!',
      choices: [
        {
          id: 'legal_discovery_route',
          label: 'Không dùng trực tiếp USB lậu, mà dùng thông tin để yêu cầu Tòa ra lệnh thu thập chứng từ thuế hợp pháp!',
          outcomes: [
            {
              text: 'Nước cờ pháp lý 200 IQ! Chứng cứ hợp pháp 100% khiến đối thủ thua trắng không kịp trở tay!',
              delta: { cash: 190_000_000, smarts: 8, karma: 14, happiness: 18 },
              promoteJob: true,
              jobPerformanceDelta: 26,
            },
          ],
        },
        {
          id: 'hand_to_tax_authority',
          label: 'Niêm phong bàn giao nguyên trạng cho Cơ quan Thuế và giữ an toàn danh tính người tố giác',
          outcomes: [
            {
              text: 'Hành động chuẩn mực bảo vệ nguồn thu ngân sách, bạn được giới luật học đánh giá cực cao!',
              delta: { karma: 20, smarts: 4, happiness: 12 },
              jobPerformanceDelta: 15,
            },
          ],
        },
        {
          id: 'blackmail_rival_corp',
          label: 'Lén hẹn đại diện công ty đối thủ ra quán kín gạ bán lại chiếc USB giá 500 triệu ₫!',
          outcomes: [
            {
              weight: 1,
              text: 'Đối thủ run rẩy chồng đủ +500 triệu ₫ tiền mặt mua lại sự im lặng của bạn!',
              delta: { cash: 500_000_000, karma: -32 },
            },
            {
              weight: 2,
              text: 'Họ ghi âm cuộc gặp báo Công an bắt quả tang tội Cưỡng đoạt tài sản! Tiêu tan sự nghiệp!',
              delta: { happiness: -35, karma: -30 },
              fireJob: true,
              prisonYears: 3,
              prisonReason: 'Cưỡng đoạt tài sản bằng tài liệu mật doanh nghiệp',
            },
          ],
        },
      ],
    },
    {
      id: 'packA_law_dirty_settlement',
      title: 'Luật sư đối phương cài điều khoản "bẫy chữ nhỏ" trong hợp đồng 300 trang',
      category: 'career',
      contextBadge: '⚖️ Tình huống Luật Sư',
      prompt:
        'Chỉ còn 15 phút trước lễ ký kết hợp đồng M&A trị giá 60 tỷ ₫, luật sư đối phương đưa bản in cuối cùng nói "chỉ sửa lỗi chính tả" — nhưng trực giác nghề nghiệp mách bảo bạn có điều gì bất thường ở Phụ lục 14!',
      choices: [
        {
          id: 'diff_check_catch_trap',
          label: 'Dừng ngay lễ ký, đối chiếu từng dòng phát hiện điều khoản cài bẫy chuyển quyền sở hữu trí tuệ!',
          outcomes: [
            {
              text: 'Đối phương tái mặt xin lỗi rối rít! Thân chủ suýt mất cả thương hiệu, lập tức thưởng nóng cho bạn +180 triệu ₫!',
              delta: { cash: 180_000_000, smarts: 7, happiness: 18, karma: 10 },
              salaryRaisePct: 16,
              jobPerformanceDelta: 26,
            },
          ],
        },
        {
          id: 'counter_trap_clause',
          label: 'Lặng lẽ sửa lại điều khoản phạt vi phạm gấp 5 lần có lợi cho thân chủ rồi đưa ngược họ ký!',
          outcomes: [
            {
              text: 'Gậy ông đập lưng ông! Thân chủ cực kỳ phấn khích trước độ sắc sảo của bạn (+130 triệu ₫)!',
              delta: { cash: 130_000_000, smarts: 6, happiness: 15 },
              jobPerformanceDelta: 22,
            },
          ],
        },
        {
          id: 'trust_sign_fast',
          label: 'Tin lời đồng nghiệp đối phương, ký nhanh cho kịp tiệc sâm-panh chúc mừng',
          outcomes: [
            {
              text: '3 tháng sau đối phương kiện đòi thương hiệu theo Phụ lục 14! Sếp {BOSS} giận tím mặt cắt sạch thưởng năm!',
              delta: { happiness: -18, stress: 15 },
              jobPerformanceDelta: -25,
            },
          ],
        },
      ],
    },
  ],

  // ======================== 5. STREAMER / KOL (+5 -> 8 total) ========================
  streamer: [
    {
      id: 'packA_str_gambling_600m',
      title: 'Nhà cái cờ bạc trực tuyến gạ gắn banner 600 triệu/tháng',
      category: 'career',
      contextBadge: '🎮 Tình huống Streamer / KOL',
      prompt:
        'Kênh của bạn đang đạt đỉnh 45.000 người xem cùng lúc! Một đại lý web cá độ ẩn danh gửi email mời gắn logo nhỏ góc màn hình trả trước 600 triệu ₫ tiền mã hóa mỗi tháng!',
      choices: [
        {
          id: 'expose_scam_on_stream',
          label: 'Từ chối thẳng và làm luôn clip bóc trần mánh khóe lừa đảo của web cờ bạc cảnh báo fan trẻ!',
          outcomes: [
            {
              text: 'Video đạt 12 triệu lượt xem, nhãn hàng công nghệ lớn lập tức ký hợp đồng đại sứ sạch trị giá +320 triệu ₫!',
              delta: { cash: 320_000_000, fame: 22, karma: 22, happiness: 20 },
              promoteJob: true,
              jobPerformanceDelta: 28,
            },
          ],
        },
        {
          id: 'quiet_block_clean',
          label: 'Chặn email ngay lập tức, giữ kênh sạch 100% tập trung nội dung giải trí chất lượng',
          outcomes: [
            {
              text: 'Cộng đồng fan trung thành cực kỳ yêu quý sự sạch sẽ uy tín của bạn!',
              delta: { fame: 8, karma: 12, happiness: 10 },
              jobPerformanceDelta: 14,
            },
          ],
        },
        {
          id: 'take_600m_banner',
          label: 'Chấp nhận gắn logo nhỏ xíu góc màn hình 1 tháng kiếm nóng 600 triệu ₫ rồi tháo!',
          outcomes: [
            {
              weight: 1,
              text: 'Bạn gom gọn +600 triệu ₫ nhưng bị một bộ phận fan lâu năm quay lưng chỉ trích gay gắt!',
              delta: { cash: 600_000_000, fame: -15, karma: -28 },
            },
            {
              weight: 2,
              text: 'An ninh mạng & Nền tảng khóa vĩnh viễn kênh đồng thời phạt hành chính vì quảng bá cờ bạc trái phép!',
              delta: { cash: -120_000_000, fame: -35, happiness: -28, karma: -25 },
              fireJob: true,
            },
          ],
        },
      ],
    },
    {
      id: 'packA_str_screen_leak',
      title: 'Sự cố quên tắt chia sẻ màn hình lộ tin nhắn nhạy cảm giữa sóng trực tiếp!',
      category: 'career',
      contextBadge: '🎮 Tình huống Streamer / KOL',
      prompt:
        'Đang livestream 30.000 mắt xem, bạn lỡ Alt-Tab để lộ cửa sổ chat nhóm đang chê đồ ăn tài trợ hơi nhạt! Khung chat lập tức nổ tung spam meme chóng mặt!',
      choices: [
        {
          id: 'honest_funny_own_it',
          label: 'Cười xòa nhận lỗi siêu duyên ngay trên sóng và đề xuất nhãn hàng cải tiến công thức cùng fan!',
          outcomes: [
            {
              text: 'Nhãn hàng lại thích tính chân thật hài hước của bạn, tung luôn phiên bản "Công thức theo góp ý của bạn" bán cháy hàng (+140 triệu ₫)!',
              delta: { cash: 140_000_000, fame: 16, happiness: 16, karma: 8 },
              jobPerformanceDelta: 22,
            },
          ],
        },
        {
          id: 'cut_stream_apologize',
          label: 'Tắt livestream khẩn cấp, xóa VOD rồi viết tâm thư xin lỗi chân thành gửi đối tác',
          outcomes: [
            {
              text: 'Đối tác chấp nhận lời xin lỗi giữ hợp đồng, cơn bão mạng lắng xuống sau 2 ngày.',
              delta: { stress: 8, happiness: 2 },
              jobPerformanceDelta: -4,
            },
          ],
        },
        {
          id: 'blame_hacker_excuse',
          label: 'Chối bay chối biến đổ lỗi cho "máy bị hack ghép ảnh"!',
          outcomes: [
            {
              text: 'Cư dân mạng đào lại clip quay màn hình chế meme cười rần rần suốt 1 tháng, tụt mạnh lượng đăng ký!',
              delta: { fame: -14, happiness: -16 },
              jobPerformanceDelta: -20,
            },
          ],
        },
      ],
    },
    {
      id: 'packA_str_rival_drama',
      title: 'Streamer đối thủ tung clip công kích bạn "hết thời, diễn giả tạo"',
      category: 'career',
      contextBadge: '🎮 Tình huống Streamer / KOL',
      prompt:
        'Một Streamer ồn ào ({COWORKER}) bất ngờ làm clip dài 20 phút cà khịa bạn câu view, kéo cả đội quân fan toxic sang thả phẫn nộ khắp kênh của bạn!',
      choices: [
        {
          id: 'charity_showmatch_challenge',
          label: 'Đáp trả đẳng cấp: Thách đấu giao hữu 1v1 trực tiếp — ai thua góp 100 triệu xây trường vùng cao!',
          outcomes: [
            {
              text: 'Trận đấu phá kỷ lục 250.000 người xem! Bạn thắng áp đảo 3-0, tiền donate và tài trợ mang về +210 triệu ₫ cùng tiếng thơm vang dội!',
              delta: { cash: 210_000_000, fame: 24, karma: 18, happiness: 20 },
              salaryRaisePct: 18,
              jobPerformanceDelta: 26,
            },
          ],
        },
        {
          id: 'roast_rap_parody',
          label: 'Làm hẳn 1 bài nhạc chế hài hước phản dame cực gắt không dùng một từ tục nào!',
          outcomes: [
            {
              text: 'Clip lên Top 1 Trending 5 ngày liền! Khán giả cười ngả nghiêng quay sang đăng ký kênh bạn ầm ầm!',
              delta: { cash: 120_000_000, fame: 20, smarts: 4, happiness: 16 },
              jobPerformanceDelta: 20,
            },
          ],
        },
        {
          id: 'live_screaming_match',
          label: 'Bật livestream chửi tay đôi 3 tiếng đồng hồ cho bõ tức!',
          outcomes: [
            {
              text: 'Lượt xem tăng vọt nhưng nhãn hàng lớn e ngại hình ảnh ồn ào nên hủy 2 hợp đồng quảng cáo!',
              delta: { fame: 6, happiness: -12, stress: 14, karma: -10 },
              jobPerformanceDelta: -16,
            },
          ],
        },
      ],
    },
    {
      id: 'packA_str_exclusive_bid',
      title: 'Nền tảng livestream ngoại gạ ký hợp đồng độc quyền 1,2 tỷ ₫',
      category: 'career',
      contextBadge: '🎮 Tình huống Streamer / KOL',
      prompt:
        'Một nền tảng livestream mới nổi tung gói ký độc quyền 1,2 tỷ ₫/năm nhưng yêu cầu bạn phải bỏ toàn bộ YouTube/TikTok cũ và livestream đủ 260 giờ mỗi tháng!',
      choices: [
        {
          id: 'negotiate_hybrid_deal',
          label: 'Đàm phán hợp đồng bán độc quyền: chỉ độc quyền livestream (600 triệu) nhưng vẫn giữ quyền đăng clip ngắn YouTube/TikTok!',
          outcomes: [
            {
              text: 'Thương vụ khôn ngoan bậc nhất! Bạn vừa nhận +600 triệu ₫ tiền tươi vừa giữ nguyên tệp fan khổng lồ đa nền tảng!',
              delta: { cash: 600_000_000, smarts: 6, fame: 14, happiness: 18 },
              promoteJob: true,
              jobPerformanceDelta: 24,
            },
          ],
        },
        {
          id: 'all_in_1200m',
          label: 'Ký luôn độc quyền 100% cày 260 giờ/tháng gom trọn 1,2 tỷ ₫!',
          outcomes: [
            {
              text: 'Tài khoản ting ting +1,2 tỷ ₫ cực đã, nhưng mắt thâm quầng và lượng fan đại chúng giảm nhẹ do đổi nền tảng.',
              delta: { cash: 1_200_000_000, health: -10, stress: 16, fame: -6, happiness: 10 },
            },
          ],
        },
        {
          id: 'stay_independent',
          label: 'Từ chối ràng buộc để làm chủ hoàn toàn thương hiệu cá nhân và xây dựng công ty Media riêng',
          outcomes: [
            {
              text: 'Kênh tăng trưởng tự nhiên cực bền vững, bạn làm chủ 100% lịch trình và doanh thu!',
              delta: { fame: 12, happiness: 12, stress: -6 },
              salaryRaisePct: 12,
            },
          ],
        },
      ],
    },
    {
      id: 'packA_str_charity_audit',
      title: 'Chiến dịch livestream từ thiện gọi được 2 tỷ — mạng xã hội đòi sao kê từng đồng',
      category: 'career',
      contextBadge: '🎮 Tình huống Streamer / KOL',
      prompt:
        'Buổi livestream gây quỹ cứu trợ bão lũ của bạn bất ngờ thu về 2 tỷ ₫ chỉ sau 4 tiếng! Ngay lập tức nhiều tài khoản mạng bắt đầu soi mói nghi ngờ minh bạch giải ngân!',
      choices: [
        {
          id: 'live_bank_statement_trip',
          label: 'Công khai sao kê ngân hàng theo thời gian thực + livestream trực tiếp từng chuyến xe trao tận tay bà con!',
          outcomes: [
            {
              text: 'Chuẩn mực vàng về minh bạch thiện nguyện! Bạn trở thành thần tượng quốc dân được cả cộng đồng kính phục!',
              delta: { fame: 25, karma: 30, happiness: 22 },
              jobPerformanceDelta: 26,
            },
          ],
        },
        {
          id: 'transfer_red_cross',
          label: 'Chuyển thẳng toàn bộ 2 tỷ ₫ sang Mặt trận Tổ quốc & Hội Chữ thập đỏ kèm biên lai công khai',
          outcomes: [
            {
              text: 'Nhanh gọn, chuẩn pháp lý, không ai có thể bắt bẻ dù chỉ nửa lời!',
              delta: { fame: 14, karma: 22, stress: -6, happiness: 16 },
              jobPerformanceDelta: 18,
            },
          ],
        },
        {
          id: 'delay_accounting',
          label: 'Tự chi mua hàng theo cảm tính không giữ đủ hóa đơn đỏ để tính sau',
          outcomes: [
            {
              text: 'Dù bạn không ăn chặn một xu nhưng thiếu hóa đơn chứng từ khiến lùm xùm bủa vây mất uy tín nặng!',
              delta: { fame: -22, stress: 18, happiness: -18 },
              jobPerformanceDelta: -22,
            },
          ],
        },
      ],
    },
  ],

  // ======================== 6. SINGER (+5 -> 8 total) ========================
  singer: [
    {
      id: 'packA_sng_backing_dies',
      title: 'Dàn âm thanh tắt phụt giữa điệp khúc trước 20.000 khán giả Sân vận động!',
      category: 'career',
      contextBadge: '🎤 Tình huống Ca Sĩ',
      prompt:
        'Đúng cao trào bản hit đỉnh nhất đêm nhạc, hệ thống nhạc nền đột ngột chập điện im bặt! 20.000 khán giả đang đồng loạt hướng mắt lên sân khấu nhìn {JOB_TITLE} xử lý!',
      choices: [
        {
          id: 'acapella_crowd_singalong',
          label: 'Bình tĩnh vỗ nhịp, hát mộc (Acapella) nội lực rồi đưa micro bắt nhịp 20.000 khán giả hòa giọng vang trời!',
          outcomes: [
            {
              text: 'Khoảnh khắc để đời nổi da gà! Video hát mộc đạt 25 triệu lượt xem giúp cát-xê show của bạn tăng gấp đôi!',
              delta: { cash: 240_000_000, fame: 26, happiness: 22, smarts: 3 },
              promoteJob: true,
              salaryRaisePct: 24,
              jobPerformanceDelta: 30,
            },
          ],
        },
        {
          id: 'acoustic_guitar_improv',
          label: 'Mượn ngay cây đàn guitar thùng của ban nhạc ngồi xuống bậc sân khấu hát bản Acoustic đầy cảm xúc',
          outcomes: [
            {
              text: 'Khán giả bật đèn flash điện thoại lung linh như biển sao! Đêm diễn thành công vang dội!',
              delta: { cash: 130_000_000, fame: 18, happiness: 18 },
              jobPerformanceDelta: 22,
            },
          ],
        },
        {
          id: 'walk_off_angry',
          label: 'Ném micro tức giận bỏ thẳng vào cánh gà mắng ê-kíp âm thanh!',
          outcomes: [
            {
              text: 'Khán giả la ó, báo chí gắn mác "bệnh ngôi sao" làm hủy mất 3 lịch diễn lớn!',
              delta: { fame: -18, happiness: -16, karma: -10 },
              jobPerformanceDelta: -24,
            },
          ],
        },
      ],
    },
    {
      id: 'packA_sng_plagiarism_claim',
      title: 'Bài hát Top 1 Bảng xếp hạng bị tố đạo hòa âm của nhạc sĩ ngoại',
      category: 'career',
      contextBadge: '🎤 Tình huống Ca Sĩ',
      prompt:
        'MV mới của bạn vừa cán mốc 30 triệu view thì một tài khoản âm nhạc so sánh 4 khuông nhạc phần điệp khúc giống một bản indie Hàn Quốc 5 năm trước! Sếp {BOSS} lo sốt vó hỏi hướng xử lý!',
      choices: [
        {
          id: 'credit_collab_remix',
          label: 'Chủ động liên hệ nhạc sĩ gốc mua bản quyền đồng sáng tác và mời họ kết hợp ra bản Remix song ngữ!',
          outcomes: [
            {
              text: 'Nước đi ngoại giao quá đỉnh! Nhạc sĩ Hàn khen ngợi thái độ chuyên nghiệp và bản Remix bùng nổ cả thị trường châu Á (+300 triệu ₫)!',
              delta: { cash: 300_000_000, fame: 22, karma: 14, smarts: 5, happiness: 18 },
              jobPerformanceDelta: 24,
            },
          ],
        },
        {
          id: 'release_raw_daw_project',
          label: 'Công khai file dự án gốc có dấu thời gian sáng tác & phân tích vòng hòa âm phổ thông chứng minh trong sạch',
          outcomes: [
            {
              text: 'Giới chuyên môn nhạc lý đồng loạt đứng về phía bạn! Lượt nghe bài hát tăng thêm 50% nhờ hiệu ứng tò mò!',
              delta: { cash: 110_000_000, fame: 14, smarts: 4, happiness: 14 },
              jobPerformanceDelta: 18,
            },
          ],
        },
        {
          id: 'hire_bots_silence',
          label: 'Thuê đội seeding ẩn bình luận và báo cáo bản quyền xóa bài bóc phốt',
          outcomes: [
            {
              text: 'Hiệu ứng ngược (Streisand Effect) nổ tung! Khán giả càng phẫn nộ tẩy chay MV!',
              delta: { fame: -20, happiness: -18, karma: -14 },
              jobPerformanceDelta: -20,
            },
          ],
        },
      ],
    },
    {
      id: 'packA_sng_yacht_private',
      title: 'Đại gia mời hát tiệc riêng trên du thuyền trả 500 triệu nhưng kèm điều kiện mập mờ',
      category: 'career',
      contextBadge: '🎤 Tình huống Ca Sĩ',
      prompt:
        'Bầu show nhắn riêng: một vị đại gia bí ẩn sẵn sàng trả nóng 500 triệu ₫ chỉ để bạn hát 3 bài trong tiệc sinh nhật trên du thuyền riêng — nhưng yêu cầu bạn đi một mình không mang quản lý hay vệ sĩ!',
      choices: [
        {
          id: 'insist_full_crew_contract',
          label: 'Kiên quyết chỉ nhận show nếu có hợp đồng rõ ràng và mang đủ ban nhạc + quản lý + vệ sĩ đi cùng!',
          outcomes: [
            {
              text: 'Hóa ra ông ta chỉ muốn kiểm tra độ chuyên nghiệp — tiệc diễn ra sang trọng văn minh và bạn nhận trọn +350 triệu ₫ cát-xê sạch!',
              delta: { cash: 350_000_000, smarts: 5, karma: 10, happiness: 16 },
              jobPerformanceDelta: 18,
            },
          ],
        },
        {
          id: 'decline_protect_reputation',
          label: 'Từ chối thẳng thừng mọi lời mời thiếu minh bạch để bảo vệ an toàn và hình ảnh nghệ sĩ',
          outcomes: [
            {
              text: 'Vài tháng sau vị đại gia kia vướng vòng lao lý! Bạn thở phào nhẹ nhõm vì đã tỉnh táo!',
              delta: { karma: 12, smarts: 4, happiness: 10 },
            },
          ],
        },
        {
          id: 'go_alone_500m',
          label: 'Liều mình đi một mình kiếm nhanh 500 triệu ₫ tiền mặt!',
          outcomes: [
            {
              weight: 1,
              text: 'Buổi tiệc diễn ra ồn ào khó chịu nhưng bạn vẫn cầm được +500 triệu ₫ ra về.',
              delta: { cash: 500_000_000, stress: 16, happiness: -4 },
            },
            {
              weight: 2,
              text: 'Tay săn ảnh chụp trộm lúc bạn bước lên du thuyền rồi giật tít giật gân khiến fan thất vọng dữ dội!',
              delta: { cash: 200_000_000, fame: -24, happiness: -20, stress: 18 },
              jobPerformanceDelta: -18,
            },
          ],
        },
      ],
    },
    {
      id: 'packA_sng_asia_festival',
      title: 'Suất đại diện Việt Nam diễn tại Đại nhạc hội Châu Á ở Tokyo',
      category: 'career',
      contextBadge: '🎤 Tình huống Ca Sĩ',
      prompt:
        'Ban tổ chức lễ hội âm nhạc lớn nhất Tokyo gửi thư mời gấp thay thế một ngôi sao quốc tế bị ốm — bạn chỉ có 5 ngày để phối lại tiết mục kết hợp đàn bầu & EDM hiện đại!',
      choices: [
        {
          id: 'folk_edm_fusion',
          label: 'Luyện tập 16 tiếng/ngày kết hợp Áo dài cách tân + Đàn bầu + EDM bùng nổ sân khấu quốc tế!',
          outcomes: [
            {
              text: 'Khán giả Nhật Bản đứng dậy vỗ tay không ngớt! Bạn lên sóng truyền hình quốc tế, nhận thù lao +420 triệu ₫ và vươn tầm sao khu vực!',
              delta: { cash: 420_000_000, fame: 28, smarts: 5, health: -4, happiness: 22 },
              promoteJob: true,
              jobPerformanceDelta: 30,
            },
          ],
        },
        {
          id: 'safe_ballad_set',
          label: 'Chọn bản Ballad sở trường quen thuộc để đảm bảo hát chuẩn 100% không sai nốt nào',
          outcomes: [
            {
              text: 'Giọng hát ngọt ngào chinh phục trọn vẹn khán phòng! Bạn thu về +180 triệu ₫ và thêm hàng chục nghìn fan quốc tế!',
              delta: { cash: 180_000_000, fame: 16, happiness: 15 },
              jobPerformanceDelta: 20,
            },
          ],
        },
        {
          id: 'decline_short_notice',
          label: 'Từ chối vì thời gian chuẩn bị quá gấp sợ không đủ chỉn chu',
          outcomes: [
            {
              text: 'Bạn giữ sức khỏe tốt nhưng hơi tiếc khi thấy đồng nghiệp nhận suất thay thế nổi như cồn.',
              delta: { health: 4, happiness: -4 },
            },
          ],
        },
      ],
    },
    {
      id: 'packA_sng_autotune_challenge',
      title: 'Antifan chế giễu giọng hát "chỉ biết dùng Auto-Tune phòng thu"',
      category: 'career',
      contextBadge: '🎤 Tình huống Ca Sĩ',
      prompt:
        'Một đoạn clip quay bằng điện thoại chất lượng kém từ show ngoài trời bị cắt ghép khiến antifan tràn vào chê bạn hát yếu, chỉ dựa vào chỉnh âm phòng thu!',
      choices: [
        {
          id: 'one_take_piano_live',
          label: 'Mở buổi phát trực tiếp One-Take hát sống cùng đàn Piano không chỉnh sửa, lên nốt cao vút đập tan nghi ngờ!',
          outcomes: [
            {
              text: 'Thực lực nói thay tất cả! Antifan im bặt, hàng loạt fan mới đổ xô đặt vé live concert của bạn!',
              delta: { cash: 120_000_000, fame: 18, happiness: 18 },
              salaryRaisePct: 14,
              jobPerformanceDelta: 22,
            },
          ],
        },
        {
          id: 'vocal_coach_upgrade',
          label: 'Âm thầm thuê giảng viên thanh nhạc Nhạc viện luyện lại hơi thở & kỹ thuật suốt 3 tháng (Chi 25 tr)',
          costCash: 25_000_000,
          outcomes: [
            {
              text: 'Lần trở lại tiếp theo giọng hát nội lực dày dặn hơn hẳn! Giới phê bình dành mưa lời khen!',
              delta: { smarts: 5, fame: 14, happiness: 15 },
              jobPerformanceDelta: 20,
            },
          ],
        },
        {
          id: 'argue_comments',
          label: 'Thức tới 3h sáng cãi tay đôi với từng bình luận chê bai dưới bài đăng',
          outcomes: [
            {
              text: 'Càng cãi càng mất ngủ và tạo thêm drama vô bổ, giọng nói khàn đặc!',
              delta: { health: -4, stress: 14, happiness: -12 },
              jobPerformanceDelta: -10,
            },
          ],
        },
      ],
    },
  ],

  // ======================== 7. POLICE (+5 -> 8 total) ========================
  police: [
    {
      id: 'packA_pol_karaoke_raid',
      title: 'Đột kích tụ điểm bay lắc trá hình lúc 2 giờ sáng',
      category: 'career',
      contextBadge: '🚓 Tình huống Cảnh Sát',
      prompt:
        'Đội điều tra của bạn ({JOB_TITLE}) nhận tin báo mật có nhóm đối tượng tổ chức tàng trữ chất cấm tại tầng hầm quán Karaoke VIP có cửa thép khóa từ bên trong. Thủ trưởng {BOSS} hỏi phương án đánh úp!',
      choices: [
        {
          id: 'undercover_vip_entry',
          label: 'Cải trang khách VIP đi vào chốt cửa từ bên trong rồi phát tín hiệu cho lực lượng đặc nhiệm ập vào!',
          outcomes: [
            {
              text: 'Cất lưới gọn ghẽ tóm sống 18 đối tượng cùng tang vật không một phát súng nổ! Bạn được thưởng nóng +80 triệu ₫ và thăng hàm vượt cấp!',
              delta: { cash: 80_000_000, karma: 22, fame: 14, smarts: 5, happiness: 18 },
              promoteJob: true,
              jobPerformanceDelta: 28,
            },
          ],
        },
        {
          id: 'full_perimeter_breach',
          label: 'Bao vây kín mọi lối thoát hiểm, dùng kìm cộng lực phá khóa đồng bộ đúng quy trình tác chiến',
          outcomes: [
            {
              text: 'Chuyên án thành công an toàn tuyệt đối cho toàn bộ chiến sĩ tham gia!',
              delta: { cash: 40_000_000, karma: 16, happiness: 14 },
              jobPerformanceDelta: 20,
            },
          ],
        },
        {
          id: 'tip_off_owner_bribe',
          label: 'Lén báo tin cho chủ quán giải tán trước để đổi lấy phong bì 250 triệu ₫!',
          outcomes: [
            {
              weight: 1,
              text: 'Quán sạch bóng khi đội kiểm tra tới, bạn nhận lén +250 triệu ₫ nhưng sống trong nơm nớp lo âu!',
              delta: { cash: 250_000_000, karma: -32 },
            },
            {
              weight: 2,
              text: 'Thanh tra Công an theo dõi cuộc gọi nội bộ bắt quả tang làm lộ bí mật công tác! Bạn bị tước quân tịch và lãnh án tù!',
              delta: { happiness: -35, karma: -30 },
              fireJob: true,
              prisonYears: 4,
              prisonReason: 'Nhận hối lộ và cố ý làm lộ bí mật chuyên án công tác',
            },
          ],
        },
      ],
    },
    {
      id: 'packA_pol_gold_hostage',
      title: 'Cướp tiệm vàng có vũ khí khống chế con tin giữa phố đông!',
      category: 'career',
      contextBadge: '🚓 Tình huống Cảnh Sát',
      prompt:
        'Một tên cướp đường cùng cầm dao khống chế chủ tiệm vàng ngay gần khu vực bạn đang tuần tra! Xe đặc nhiệm còn cách 8 phút, còn tên cướp đang cực kỳ kích động!',
      choices: [
        {
          id: 'calm_negotiation_disarm',
          label: 'Bỏ súng xuống đất giữ khoảng cách an toàn, thuyết phục tâm lý đánh lạc hướng rồi chớp thời cơ khóa tay tước vũ khí!',
          outcomes: [
            {
              weight: 3,
              text: 'Pha giải cứu anh hùng giải thoát con tin bình an vô sự! Bạn được trao Huân chương Chiến công và cả thành phố ngưỡng mộ!',
              delta: { cash: 100_000_000, karma: 26, fame: 20, health: 3, happiness: 22 },
              promoteJob: true,
              jobPerformanceDelta: 30,
            },
            {
              weight: 1,
              text: 'Con tin được cứu an toàn tuyệt đối, còn bạn bị sượt nhẹ cánh tay phải khâu vài mũi nhưng được biểu dương toàn ngành!',
              delta: { cash: 60_000_000, health: -10, karma: 24, fame: 16, happiness: 14 },
              jobPerformanceDelta: 24,
            },
          ],
        },
        {
          id: 'stall_until_swat',
          label: 'Phong tỏa hiện trường, đưa nước uống nói chuyện câu giờ kéo dài đúng 8 phút cho đội Đặc nhiệm tiếp cận',
          outcomes: [
            {
              text: 'Hiệp đồng tác chiến chuẩn sách giáo khoa! Đội đặc nhiệm khống chế gọn tên cướp không ai thương tích!',
              delta: { cash: 40_000_000, smarts: 5, karma: 18, happiness: 14 },
              jobPerformanceDelta: 20,
            },
          ],
        },
        {
          id: 'rush_in_reckless',
          label: 'Lao thẳng vào tấn công trực diện bất chấp nguy hiểm!',
          outcomes: [
            {
              text: 'Khống chế được hung thủ nhưng bị thương khá nặng ở vai và bị Thủ trưởng {BOSS} nhắc nhở quy tắc đảm bảo an toàn con tin.',
              delta: { health: -18, karma: 10, happiness: -4 },
              jobPerformanceDelta: -6,
            },
          ],
        },
      ],
    },
    {
      id: 'packA_pol_cyber_scam_ring',
      title: 'Truy vết đường dây lừa đảo cuộc gọi giả danh chiếm đoạt 80 tỷ của người già',
      category: 'career',
      contextBadge: '🚓 Tình huống Cảnh Sát',
      prompt:
        'Hàng chục cụ già khóc ngất trình báo bị lừa sạch tiền dưỡng già qua ứng dụng giả mạo. Lần theo dòng tiền ảo phức tạp, đội bạn phát hiện nhóm cầm đầu chuẩn bị rút tiền tẩu thoát qua biên giới tối nay!',
      choices: [
        {
          id: 'freeze_accounts_raid',
          label: 'Phối hợp khẩn Ngân hàng phong tỏa ngay 40 tài khoản trung gian và đón lõng tóm gọn ổ nhóm tại cửa khẩu!',
          outcomes: [
            {
              text: 'Thu hồi nguyên vẹn 80 tỷ ₫ trả lại cho các cụ già! Nước mắt hạnh phúc của người dân là phần thưởng vô giá kèm bằng khen Bộ trưởng!',
              delta: { cash: 90_000_000, smarts: 7, karma: 28, fame: 18, happiness: 22 },
              salaryRaisePct: 16,
              jobPerformanceDelta: 28,
            },
          ],
        },
        {
          id: 'trace_mastermind_wait',
          label: 'Bí mật cài trinh sát bám thêm 2 tuần để bắt luôn kẻ trùm sò giấu mặt phía sau',
          outcomes: [
            {
              text: 'Triệt phá tận gốc toàn bộ đường dây xuyên quốc gia, lập chiến công vang dội toàn ngành!',
              delta: { cash: 70_000_000, smarts: 6, karma: 22, happiness: 16 },
              jobPerformanceDelta: 24,
            },
          ],
        },
        {
          id: 'pass_to_other_unit',
          label: 'Chuyển hồ sơ lên đơn vị khác xử lý vì liên quan nhiều địa bàn phức tạp',
          outcomes: [
            {
              text: 'Đúng thẩm quyền hành chính, công việc thường ngày nhẹ gánh nhưng mất cơ hội lập chiến công lớn.',
              delta: { stress: -6, happiness: 2 },
            },
          ],
        },
      ],
    },
    {
      id: 'packA_pol_relative_plea',
      title: 'Người họ hàng xa gọi điện cầu xin "gỡ hộ" biên bản lái xe có nồng độ cồn',
      category: 'career',
      contextBadge: '🚓 Tình huống Cảnh Sát',
      prompt:
        'Một người họ hàng giàu có lái siêu xe vi phạm nồng độ cồn kịch khung bị chốt giữ xe, liền gọi thẳng cho bạn nhờ tác động đồng đội {COWORKER} xóa biên bản kèm quà biếu đắt tiền!',
      choices: [
        {
          id: 'strict_law_no_exception',
          label: 'Từ chối thẳng: "Pháp luật không có vùng cấm — uống rượu lái xe là đe dọa tính mạng người đi đường!"',
          outcomes: [
            {
              text: 'Đồng đội {COWORKER} và Thủ trưởng {BOSS} cực kỳ kính trọng bản lĩnh liêm chính của bạn!',
              delta: { karma: 20, happiness: 12 },
              jobPerformanceDelta: 18,
              salaryRaisePct: 10,
            },
          ],
        },
        {
          id: 'advise_pay_fine_fast',
          label: 'Khuyên họ hàng nộp phạt đầy đủ đúng luật và gọi tài xế hộ tống về nhà an toàn',
          outcomes: [
            {
              text: 'Người họ hàng tỉnh rượu nhận ra cái sai, cảm ơn bạn đã giúp họ tỉnh ngộ khỏi thói quen nguy hiểm.',
              delta: { karma: 14, happiness: 10 },
              jobPerformanceDelta: 10,
            },
          ],
        },
        {
          id: 'pull_strings_favor',
          label: 'Nhắn tin nhờ đồng đội {COWORKER} xé biên bản bỏ qua cho giữ tình họ hàng',
          outcomes: [
            {
              weight: 1,
              text: 'Người họ hàng tặng bạn hộp quà trị giá 30 triệu ₫ nhưng đồng đội nhìn bạn với ánh mắt khác.',
              delta: { cash: 30_000_000, karma: -18 },
              jobPerformanceDelta: -8,
            },
            {
              weight: 2,
              text: 'Camera gắn ngực tại chốt ghi lại toàn bộ! Bạn bị kỷ luật hạ bậc thi đua!',
              delta: { happiness: -18, karma: -16 },
              jobPerformanceDelta: -26,
            },
          ],
        },
      ],
    },
    {
      id: 'packA_pol_dirty_colleague',
      title: 'Phát hiện đồng đội thân thiết lén thu tiền bảo kê quán đêm trong địa bàn',
      category: 'career',
      contextBadge: '🚓 Tình huống Cảnh Sát',
      prompt:
        'Bạn vô tình bắt gặp {COWORKER} — người từng sát cánh cùng bạn nhiều năm — đang nhận phong bì dày cộm từ một tụ điểm game bắn cá trá hình và cầu xin bạn giữ kín vì "gia đình đang nợ nần"!',
      choices: [
        {
          id: 'report_internal_affairs',
          label: 'Gạt tình riêng báo cáo ngay Thanh tra Nội bộ để giữ sạch danh dự sắc phục!',
          outcomes: [
            {
              text: 'Tụ điểm phạm pháp bị xóa sổ triệt để! Thủ trưởng {BOSS} tin tưởng giao bạn phụ trách toàn bộ địa bàn trọng điểm!',
              delta: { karma: 22, happiness: 10, smarts: 4 },
              promoteJob: true,
              jobPerformanceDelta: 24,
            },
          ],
        },
        {
          id: 'force_return_confess',
          label: 'Yêu cầu {COWORKER} trả lại tiền, tự viết đơn nhận khuyết điểm và hỗ trợ bạn mình vay ngân hàng chính ngạch',
          outcomes: [
            {
              text: '{COWORKER} bật khóc tỉnh ngộ quay đầu trước khi trượt quá sâu vào vòng lao lý!',
              delta: { karma: 20, happiness: 14 },
              jobPerformanceDelta: 14,
            },
          ],
        },
        {
          id: 'pretend_blind',
          label: 'Quay mặt bước đi coi như chưa từng nhìn thấy chuyện gì',
          outcomes: [
            {
              text: 'Nửa năm sau vụ việc vỡ lở, bạn bị liên đới trách nhiệm thiếu giám sát địa bàn!',
              delta: { happiness: -14, karma: -12 },
              jobPerformanceDelta: -18,
            },
          ],
        },
      ],
    },
  ],

  // ======================== 8. TEACHER (+5 -> 8 total) ========================
  teacher: [
    {
      id: 'packA_tch_rich_envelope',
      title: 'Phụ huynh đại gia nhét phong bì 30 triệu xin nâng điểm học sinh yếu lên Giỏi',
      category: 'career',
      contextBadge: '📚 Tình huống Giáo Dục',
      prompt:
        'Cuối học kỳ, một phụ huynh đi xe sang ghé phòng giáo viên dúi vào cặp bạn ({JOB_TITLE}) chiếc phong bì 30 triệu ₫ năn nỉ nâng điểm môn chính từ 4.5 lên 8.5 để con kịp nộp hồ sơ du học!',
      choices: [
        {
          id: 'refuse_offer_tutoring',
          label: 'Trả lại nguyên vẹn phong bì, đề xuất phụ huynh cho em học phụ đạo nghiêm túc để tự thi lại bằng thực lực!',
          outcomes: [
            {
              text: 'Phụ huynh hổ thẹn cảm phục y đức nhà giáo! Em học sinh tiến bộ vượt bậc thi lại đạt 8.2 bằng chính trí tuệ của mình!',
              delta: { karma: 22, smarts: 4, happiness: 18 },
              promoteJob: true,
              jobPerformanceDelta: 24,
            },
          ],
        },
        {
          id: 'report_principal_clean',
          label: 'Kiên quyết từ chối và báo cáo Ban Giám hiệu về quy trình chấm thi rọc phách kín tránh tiêu cực',
          outcomes: [
            {
              text: 'Hiệu trưởng {BOSS} biểu dương bạn là tấm gương nhà giáo mẫu mực toàn trường!',
              delta: { karma: 18, happiness: 12 },
              salaryRaisePct: 12,
              jobPerformanceDelta: 20,
            },
          ],
        },
        {
          id: 'accept_30m_bump',
          label: 'Lén nhận 30 triệu ₫ rồi sửa điểm bài kiểm tra trên sổ điện tử',
          outcomes: [
            {
              weight: 1,
              text: 'Cầm gọn 30 triệu ₫ tiêu Tết nhưng mỗi lần lên lớp lại thấy ngại ánh mắt học trò.',
              delta: { cash: 30_000_000, karma: -22 },
            },
            {
              weight: 2,
              text: 'Phụ huynh khác phát hiện bất thường gửi đơn lên Sở Giáo dục! Bạn bị kỷ luật đuổi khỏi ngành!',
              delta: { happiness: -28, karma: -22 },
              fireJob: true,
            },
          ],
        },
      ],
    },
    {
      id: 'packA_tch_poor_genius',
      title: 'Học trò thiên tài định bỏ học đi làm công nhân vì hoàn cảnh quá nghèo',
      category: 'career',
      contextBadge: '📚 Tình huống Giáo Dục',
      prompt:
        'Cậu học trò xuất sắc nhất lớp bất ngờ nộp đơn xin nghỉ học để đi phụ hồ nuôi mẹ bệnh. Đôi mắt em vẫn sáng rực niềm đam mê tri thức khiến bạn không đành lòng!',
      choices: [
        {
          id: 'sponsor_and_fundraise',
          label: 'Trích 15 triệu ₫ tiền túi đóng học phí và kêu gọi quỹ cựu học sinh bảo trợ trọn gói tới Đại học (Chi 15 tr)',
          costCash: 15_000_000,
          outcomes: [
            {
              text: 'Em ở lại trường, đoạt Giải Nhất Học sinh Giỏi Quốc gia và sau này tri ân bạn như người cha/mẹ thứ hai! Cả nước biết tới câu chuyện đầy nhân văn!',
              delta: { karma: 30, fame: 16, happiness: 24 },
              jobPerformanceDelta: 26,
            },
          ],
        },
        {
          id: 'connect_scholarship',
          label: 'Thức đêm viết thư tiến cử xin học bổng toàn phần của Sở Giáo dục & doanh nghiệp địa phương cho em',
          outcomes: [
            {
              text: 'Học bổng được duyệt 100%! Em tiếp tục đến trường với nụ cười rạng rỡ!',
              delta: { karma: 22, smarts: 4, happiness: 18 },
              jobPerformanceDelta: 20,
            },
          ],
        },
        {
          id: 'wish_well_let_go',
          label: 'Động viên em cố gắng và tôn trọng quyết định của gia đình',
          outcomes: [
            {
              text: 'Bạn hơi chạnh lòng nhìn chiếc bàn trống mỗi sáng bước vào lớp.',
              delta: { happiness: -6 },
            },
          ],
        },
      ],
    },
    {
      id: 'packA_tch_viral_clip',
      title: 'Clip cắt ghép 15 giây trong lớp học bị tung lên mạng gây hiểu lầm!',
      category: 'career',
      contextBadge: '📚 Tình huống Giáo Dục',
      prompt:
        'Một học sinh cá biệt quay lén đúng đoạn bạn nghiêm giọng nhắc nhở rồi cắt bỏ toàn bộ phần đầu tung lên mạng xã hội khiến cư dân mạng tràn vào bình luận gay gắt!',
      choices: [
        {
          id: 'publish_full_context_calm',
          label: 'Bình tĩnh trích xuất camera lớp học đầy đủ bối cảnh cùng ban phụ huynh minh oan rõ ràng',
          outcomes: [
            {
              text: 'Sự thật sáng tỏ 100%! Cộng đồng mạng quay xe xin lỗi và khen bạn vừa nghiêm khắc vừa tận tâm!',
              delta: { fame: 12, karma: 14, happiness: 16 },
              jobPerformanceDelta: 18,
            },
          ],
        },
        {
          id: 'heart_to_heart_student',
          label: 'Mời riêng em học sinh & phụ huynh trò chuyện chân thành thay vì vội trừng phạt',
          outcomes: [
            {
              text: 'Em học sinh bật khóc tự đăng bài đính chính xin lỗi công khai và thay đổi hoàn toàn thành trò ngoan!',
              delta: { karma: 22, happiness: 18 },
              jobPerformanceDelta: 22,
            },
          ],
        },
        {
          id: 'demand_expulsion',
          label: 'Kiên quyết yêu cầu kỷ luật đuổi học ngay lập tức để răn đe',
          outcomes: [
            {
              text: 'Tranh cãi giữa phụ huynh và nhà trường kéo dài khiến không khí lớp học căng thẳng suốt kỳ.',
              delta: { stress: 12, happiness: -8 },
              jobPerformanceDelta: -8,
            },
          ],
        },
      ],
    },
    {
      id: 'packA_tch_olympiad_coach',
      title: 'Được giao dẫn đội tuyển Học sinh Giỏi thi Quốc gia trong 60 ngày',
      category: 'career',
      contextBadge: '📚 Tình huống Giáo Dục',
      prompt:
        'Giáo viên bồi dưỡng chính đột ngột chuyển công tác. Hiệu trưởng {BOSS} tin tưởng giao bạn dẫn dắt 6 học sinh xuất sắc chinh chiến kỳ thi Học sinh Giỏi Quốc gia sắp tới!',
      choices: [
        {
          id: 'innovative_bootcamp',
          label: 'Thiết kế giáo trình tư duy mở, thức khuya giải đề cùng học trò suốt 2 tháng ròng!',
          outcomes: [
            {
              text: 'Đội tuyển giành 2 Giải Nhất & 4 Giải Nhì Quốc gia! Bạn nhận thưởng bồi dưỡng +95 triệu ₫ và danh hiệu Giáo viên Giỏi cấp Thành phố!',
              delta: { cash: 95_000_000, smarts: 8, fame: 12, stress: 10, happiness: 22 },
              promoteJob: true,
              salaryRaisePct: 16,
              jobPerformanceDelta: 30,
            },
          ],
        },
        {
          id: 'steady_classic_drill',
          label: 'Ôn chắc kiến thức nền tảng kết hợp rèn tâm lý phòng thi vững vàng',
          outcomes: [
            {
              text: '4/6 học sinh đạt giải Quốc gia, trường mở tiệc tuyên dương công lao của bạn (+40 triệu ₫)!',
              delta: { cash: 40_000_000, smarts: 5, happiness: 14 },
              jobPerformanceDelta: 20,
            },
          ],
        },
        {
          id: 'decline_overload',
          label: 'Xin từ chối vì lịch dạy chính khóa đã kín mít sợ quá tải',
          outcomes: [
            {
              text: 'Bạn giữ được nhịp sống nhẹ nhàng nhưng mất cơ hội ghi dấu ấn sự nghiệp lớn.',
              delta: { stress: -6, happiness: 4 },
            },
          ],
        },
      ],
    },
    {
      id: 'packA_tch_surprise_inspection',
      title: 'Đoàn Thanh tra Sở Giáo dục bất ngờ dự giờ tiết dạy sáng nay!',
      category: 'career',
      contextBadge: '📚 Tình huống Giáo Dục',
      prompt:
        'Vừa bước vào lớp thì Hiệu trưởng {BOSS} dẫn 5 chuyên viên Sở Giáo dục vào ngồi cuối lớp dự giờ đột xuất mà không báo trước! Máy chiếu phòng học đúng lúc đó lại mất tín hiệu!',
      choices: [
        {
          id: 'chalk_interactive_masterclass',
          label: 'Bỏ slide sang một bên, dùng phấn trắng bảng đen kết hợp diễn kịch tương tác cuốn hút cả lớp!',
          outcomes: [
            {
              text: 'Đoàn Thanh tra chấm 10/10 điểm tuyệt đối và chọn tiết dạy của bạn làm bài giảng mẫu toàn Sở!',
              delta: { cash: 35_000_000, smarts: 6, fame: 10, happiness: 18 },
              salaryRaisePct: 12,
              jobPerformanceDelta: 26,
            },
          ],
        },
        {
          id: 'group_debate_class',
          label: 'Chia lớp thành 4 đội tranh biện chủ đề bài học để học sinh chủ động tỏa sáng',
          outcomes: [
            {
              text: 'Không khí lớp học sôi nổi đầy sáng tạo, đoàn dự giờ gật gù khen ngợi phương pháp đổi mới!',
              delta: { smarts: 4, happiness: 14 },
              jobPerformanceDelta: 18,
            },
          ],
        },
        {
          id: 'panic_fix_projector',
          label: 'Lúng túng loay hoay cắm rút dây máy chiếu mất 15 phút đầu giờ',
          outcomes: [
            {
              text: 'Tiết học bị hụt thời gian phải dạy gấp rút, nhận đánh giá trung bình.',
              delta: { stress: 10, happiness: -8 },
              jobPerformanceDelta: -10,
            },
          ],
        },
      ],
    },
  ],

  // ======================== 9. REALTOR (+5 -> 8 total) ========================
  realtor: [
    {
      id: 'packA_real_metro_rumor',
      title: 'Tin đồn quy hoạch nhà ga Metro mới làm đất vùng ven sốt điên cuồng',
      category: 'career',
      contextBadge: '🏘️ Tình huống Bất Động Sản',
      prompt:
        'Cả sàn giao dịch xôn xao bản đồ vẽ tay đồn đoán tuyến Metro mới sẽ đặt ga ngay khu đất ven đô. Sếp {BOSS} thúc {JOB_TITLE} gọi ngay cho 50 khách VIP chốt cọc trong đêm để ăn hoa hồng đậm!',
      choices: [
        {
          id: 'verify_official_plan',
          label: 'Kiểm tra kỹ cổng quy hoạch chính thức của Thành phố trước rồi tư vấn trung thực lô đất có pháp lý thật!',
          outcomes: [
            {
              text: 'Tin đồn hóa ra là chiêu thổi giá ảo! Khách hàng thoát cú sập bẫy biết ơn bạn vô cùng, ký mua ngay 3 căn sổ đỏ chuẩn mang về +260 triệu ₫ hoa hồng!',
              delta: { cash: 260_000_000, karma: 18, smarts: 6, happiness: 18 },
              promoteJob: true,
              jobPerformanceDelta: 26,
            },
          ],
        },
        {
          id: 'sell_with_disclaimer',
          label: 'Cung cấp đủ thông tin 2 chiều rủi ro lẫn tiềm năng để khách tự quyết định ký cọc',
          outcomes: [
            {
              text: 'Chốt gọn 2 giao dịch minh bạch bỏ túi +110 triệu ₫ hoa hồng không hề mang tiếng!',
              delta: { cash: 110_000_000, karma: 10, happiness: 12 },
              jobPerformanceDelta: 16,
            },
          ],
        },
        {
          id: 'hype_fake_metro',
          label: 'Thổi phồng "chắc chắn 100% có ga Metro tháng sau" để chốt nóng 6 lô ăn hoa hồng 400 triệu ₫!',
          outcomes: [
            {
              weight: 1,
              text: 'Hoa hồng về tài khoản +400 triệu ₫ nhưng 6 tháng sau giá đất lao dốc khiến khách gọi chửi cháy máy!',
              delta: { cash: 400_000_000, karma: -28, stress: 16 },
            },
            {
              weight: 2,
              text: 'Khách hàng ghi âm lời hứa gian dối kéo lên sàn kiện! Bạn bị sa thải và phải bồi hoàn hoa hồng!',
              delta: { cash: -120_000_000, happiness: -24, karma: -24 },
              fireJob: true,
            },
          ],
        },
      ],
    },
    {
      id: 'packA_real_tycoon_bidding',
      title: 'Hai đại gia tranh nhau mua cùng một căn Biệt thự View Sông 65 tỷ!',
      category: 'career',
      contextBadge: '🏘️ Tình huống Bất Động Sản',
      prompt:
        'Căn biệt thự độc bản bạn độc quyền chào bán bất ngờ có 2 vị đại gia cùng trả đủ giá 65 tỷ trong cùng buổi chiều! Một vị hứa lót tay riêng 300 triệu nếu bạn đẩy người kia ra ngoài!',
      choices: [
        {
          id: 'transparent_sealed_bid',
          label: 'Tổ chức phiên đấu giá kín công bằng giữa 2 vị đại gia — đẩy giá chốt lên 72 tỷ giúp chủ nhà!',
          outcomes: [
            {
              text: 'Chủ nhà sướng rơn thưởng vượt khung +380 triệu ₫ hoa hồng, còn vị đại gia thua cuộc vẫn nể bạn và nhờ tìm căn thứ 2!',
              delta: { cash: 380_000_000, smarts: 6, karma: 14, fame: 10, happiness: 20 },
              salaryRaisePct: 18,
              jobPerformanceDelta: 28,
            },
          ],
        },
        {
          id: 'first_come_fair',
          label: 'Ưu tiên đúng vị khách đặt cọc trước theo nguyên tắc chữ Tín của nghề môi giới',
          outcomes: [
            {
              text: 'Giao dịch suôn sẻ gọn gàng thu về +180 triệu ₫ hoa hồng và tiếng thơm uy tín khắp giới địa ốc!',
              delta: { cash: 180_000_000, karma: 16, happiness: 14 },
              jobPerformanceDelta: 18,
            },
          ],
        },
        {
          id: 'take_300m_side_deal',
          label: 'Lén nhận 300 triệu lót tay để ém hồ sơ của vị khách đến trước!',
          outcomes: [
            {
              weight: 2,
              text: 'Bạn ôm tổng cộng +450 triệu ₫ nhưng mất mối khách cũ mãi mãi.',
              delta: { cash: 450_000_000, karma: -22 },
            },
            {
              weight: 1,
              text: 'Hai vị đại gia hóa ra quen nhau trên sân golf! Sự việc vỡ lở khiến Sếp {BOSS} đuổi việc bạn ngay lập tức!',
              delta: { happiness: -22, karma: -20 },
              fireJob: true,
            },
          ],
        },
      ],
    },
    {
      id: 'packA_real_hidden_dispute',
      title: 'Phát hiện căn nhà phố giá hời đang bị tranh chấp thừa kế ngầm',
      category: 'career',
      contextBadge: '🏘️ Tình huống Bất Động Sản',
      prompt:
        'Chủ nhà rao bán rẻ hơn thị trường 2 tỷ căn nhà mặt phố để thoát hàng nhanh. Khi đi xác minh hàng xóm, bạn phát hiện người em ruột của chủ nhà đang chuẩn bị nộp đơn kiện ngăn chặn sang tên!',
      choices: [
        {
          id: 'warn_buyer_resolve_first',
          label: 'Báo ngay cho khách mua dừng cọc, đồng thời tư vấn chủ nhà giải quyết êm thấm thủ tục thừa kế trước khi bán!',
          outcomes: [
            {
              text: 'Khách mua cảm kích tặng thêm tiền cảm ơn và giới thiệu cả hội bạn giàu mua 4 căn qua tay bạn (+240 triệu ₫)!',
              delta: { cash: 240_000_000, karma: 22, happiness: 18, smarts: 5 },
              jobPerformanceDelta: 24,
            },
          ],
        },
        {
          id: 'notary_escrow_safeguard',
          label: 'Đề xuất ký công chứng có văn bản cam kết đồng thuận của toàn bộ hàng thừa kế mới giải ngân',
          outcomes: [
            {
              text: 'Giao dịch hợp pháp 100%, đôi bên hài lòng tuyệt đối, bạn thu gọn +140 triệu ₫ hoa hồng!',
              delta: { cash: 140_000_000, smarts: 6, karma: 14, happiness: 14 },
              jobPerformanceDelta: 18,
            },
          ],
        },
        {
          id: 'rush_deposit_hide_it',
          label: 'Im lặng giục khách cọc nhanh 1 tỷ trước khi tòa ra lệnh phong tỏa để ăn hoa hồng sớm!',
          outcomes: [
            {
              text: 'Hôm sau công chứng bị chặn đứng! Khách hàng đòi bồi thường kiện lên công ty khiến bạn mất uy tín nghiêm trọng!',
              delta: { cash: -70_000_000, happiness: -20, karma: -24 },
              jobPerformanceDelta: -26,
            },
          ],
        },
      ],
    },
    {
      id: 'packA_real_foreign_fund_block',
      title: 'Quỹ đầu tư Singapore muốn gom trọn dãy 12 căn Shophouse trong 48 giờ',
      category: 'career',
      contextBadge: '🏘️ Tình huống Bất Động Sản',
      prompt:
        'Một đại diện quỹ ngoại bay gấp sang Việt Nam muốn mua sỉ trọn dãy 12 căn Shophouse mặt tiền biển, nhưng đòi bản phân tích tỷ suất cho thuê bằng tiếng Anh chuyên sâu ngay sáng mai!',
      choices: [
        {
          id: 'all_nighter_english_deck',
          label: 'Thức trắng đêm làm bảng dòng tiền DCF + khảo sát flycam thực tế trình bày lưu loát bằng tiếng Anh!',
          outcomes: [
            {
              text: 'Quỹ ngoại chốt mua trọn 12 căn ngay tại bàn! Hoa hồng khổng lồ +520 triệu ₫ đổ về ví và bạn lên chức Giám đốc Kinh doanh!',
              delta: { cash: 520_000_000, smarts: 8, fame: 14, happiness: 22, stress: 10 },
              promoteJob: true,
              jobPerformanceDelta: 30,
            },
          ],
        },
        {
          id: 'team_up_split_comm',
          label: 'Bắt tay cùng đồng nghiệp {COWORKER} chia nhau xử lý pháp lý & tài chính rồi chia đôi hoa hồng',
          outcomes: [
            {
              text: 'Chốt thành công 8 căn an toàn! Bạn bỏ túi +220 triệu ₫ mà không bị kiệt sức!',
              delta: { cash: 220_000_000, happiness: 16, karma: 8 },
              jobPerformanceDelta: 20,
            },
          ],
        },
        {
          id: 'pass_to_boss',
          label: 'Chuyển lại kèo khó cho Sếp {BOSS} đứng mũi chịu sào để hưởng phần giới thiệu nhỏ',
          outcomes: [
            {
              text: 'Sếp chốt xong chia bạn +50 triệu ₫ tiền giới thiệu nhẹ nhàng.',
              delta: { cash: 50_000_000, happiness: 8 },
              jobPerformanceDelta: 8,
            },
          ],
        },
      ],
    },
    {
      id: 'packA_real_ghost_project',
      title: 'Chủ đầu tư dự án "ma" mời hoa hồng siêu khủng 10% giá trị lô đất',
      category: 'career',
      contextBadge: '🏘️ Tình huống Bất Động Sản',
      prompt:
        'Một công ty địa ốc tai tiếng mời bạn sang phân phối dự án phân lô trên đất trồng cây lâu năm chưa có sổ đỏ, trả hoa hồng nóng tới 10% (gấp 4 lần thị trường)!',
      choices: [
        {
          id: 'refuse_warn_clients',
          label: 'Từ chối dứt khoát và cảnh báo tệp khách hàng của mình tránh xa dự án chưa đủ pháp lý!',
          outcomes: [
            {
              text: 'Nửa năm sau chủ dự án bị khởi tố! Khách hàng biết ơn bạn cứu họ thoát cảnh trắng tay, tín nhiệm tuyệt đối!',
              delta: { karma: 24, fame: 10, happiness: 16 },
              jobPerformanceDelta: 18,
            },
          ],
        },
        {
          id: 'sell_few_lots_10pct',
          label: 'Tranh thủ bán lướt 3 lô kiếm nóng 450 triệu ₫ hoa hồng rồi rút lui sớm!',
          outcomes: [
            {
              weight: 1,
              text: 'Ôm gọn +450 triệu ₫ tiền mặt nhưng lương tâm áy náy khi thấy khách mắc kẹt.',
              delta: { cash: 450_000_000, karma: -30 },
            },
            {
              weight: 2,
              text: 'Công an điều tra chuỗi phân phối lừa đảo triệu tập bạn làm việc, buộc nộp lại toàn bộ hoa hồng và bị đuổi việc!',
              delta: { cash: -150_000_000, happiness: -28, karma: -26 },
              fireJob: true,
              prisonYears: 2,
              prisonReason: 'Tiếp tay môi giới dự án bất động sản trái phép lừa đảo khách hàng',
            },
          ],
        },
      ],
    },
  ],

  // ======================== 10. CHEF (+5 -> 8 total) ========================
  chef: [
    {
      id: 'packA_chef_michelin_inspector',
      title: 'Phát hiện Giám khảo Michelin ẩn danh đang ngồi tại Bàn Số 7!',
      category: 'career',
      contextBadge: '👨‍🍳 Tình huống Bếp Trưởng',
      prompt:
        'Nhân viên phục vụ thì thầm khẩn cấp: vị khách ăn mặc giản dị ngồi một mình ở Bàn 7 ghi chép cực kỹ từng món ăn và soi nhiệt độ đĩa — đích thị là Thẩm định viên Michelin bí mật!',
      choices: [
        {
          id: 'craft_signature_perfection',
          label: 'Đích thân đứng chảo chế biến thực đơn Đặc sản Việt nâng tầm tinh tế từng giọt sốt đạt độ chín hoàn hảo!',
          outcomes: [
            {
              text: 'Vị giám khảo mỉm cười gật gù thưởng thức hết không chừa một giọt! Nhà hàng lọt danh sách Michelin Selected, bạn được thưởng +150 triệu ₫ và thăng chức!',
              delta: { cash: 150_000_000, fame: 22, smarts: 5, happiness: 22 },
              promoteJob: true,
              salaryRaisePct: 20,
              jobPerformanceDelta: 30,
            },
          ],
        },
        {
          id: 'treat_all_tables_equal',
          label: 'Giữ kỷ luật thép: phục vụ Bàn 7 chuẩn chỉnh hệt như mọi bàn khác trong nhà hàng không thiên vị',
          outcomes: [
            {
              text: 'Chất lượng đồng đều toàn sảnh gây ấn tượng mạnh mẽ! Nhà hàng đông kín khách đặt chỗ trước cả tháng!',
              delta: { cash: 75_000_000, karma: 14, fame: 12, happiness: 16 },
              jobPerformanceDelta: 22,
            },
          ],
        },
        {
          id: 'overcomplicate_molecular',
          label: 'Ngẫu hứng thêm khói nitơ lỏng và vàng lá trang trí cầu kỳ chưa từng thử nghiệm trước đó',
          outcomes: [
            {
              text: 'Khói nitơ làm món chính bị nguội ngắt! Vị giám khảo lắc đầu bỏ dở đĩa ăn khiến Sếp {BOSS} tiếc hùi hụi!',
              delta: { happiness: -12, stress: 10 },
              jobPerformanceDelta: -14,
            },
          ],
        },
      ],
    },
    {
      id: 'packA_chef_wilted_seafood',
      title: 'Nhà cung cấp giao lô hải sản kém tươi ngay trước tiệc cưới 300 khách!',
      category: 'career',
      contextBadge: '👨‍🍳 Tình huống Bếp Trưởng',
      prompt:
        'Chỉ còn 2 tiếng là khai tiệc 30 bàn VIP nhưng lô tôm hùm & hàu mới chở tới có mùi hơi kém tươi! Sếp {BOSS} tiết kiệm đòi bạn dùng sốt cay nồng át mùi cho đỡ lỗ 80 triệu ₫!',
      choices: [
        {
          id: 'reject_fresh_market_run',
          label: 'Kiên quyết đổ bỏ hàng kém chuẩn, đích thân phóng ra cảng hải sản nhập ngay lô tươi sống thay thế!',
          outcomes: [
            {
              text: 'Tiệc cưới ngon xuất sắc không một khách nào đau bụng! Gia chủ hài lòng tặng thêm 50 triệu ₫ tiền tip cho đội bếp!',
              delta: { cash: 50_000_000, karma: 22, fame: 10, happiness: 18 },
              jobPerformanceDelta: 24,
            },
          ],
        },
        {
          id: 'swap_premium_menu',
          label: 'Báo thẳng chủ tiệc đổi sang món Bò Wagyu & Cá tầm tươi đang có sẵn trong kho lạnh kèm quà tặng tráng miệng',
          outcomes: [
            {
              text: 'Chủ tiệc cảm phục sự trung thực và món thay thế còn ngon hơn thực đơn gốc!',
              delta: { karma: 16, smarts: 5, happiness: 14 },
              jobPerformanceDelta: 18,
            },
          ],
        },
        {
          id: 'heavy_garlic_mask',
          label: 'Nghe lời Sếp {BOSS} ướp đậm tỏi ớt phô mai nướng át mùi phục vụ đại!',
          outcomes: [
            {
              text: 'Đêm đó 40 khách nhập viện ngộ độc thực phẩm! Nhà hàng bị phạt đình chỉ và bạn mang tiếng suốt đời!',
              delta: { fame: -25, karma: -28, happiness: -24 },
              fireJob: true,
            },
          ],
        },
      ],
    },
    {
      id: 'packA_chef_sous_walkout',
      title: 'Phó bếp cãi nhau rồi cởi tạp dề bỏ về ngay giữa giờ cao điểm tối thứ Bảy!',
      category: 'career',
      contextBadge: '👨‍🍳 Tình huống Bếp Trưởng',
      prompt:
        'Đúng 7 giờ tối kín 100% bàn đặt, 45 phiếu gọi món treo kín dây thì Phó bếp {COWORKER} nổi nóng cãi vã rồi đập chảo bỏ về ngang hông!',
      choices: [
        {
          id: 'rally_kitchen_brigade',
          label: 'Hô vang khích lệ tinh thần toàn đội bếp, đích thân cân cả 2 bếp chảo & bếp nướng chạy xuyên bão!',
          outcomes: [
            {
              text: 'Cả 45 bàn lên món nóng hổi không trễ một nhịp! Sếp {BOSS} thưởng nóng +45 triệu ₫ và đề bạt tăng lương +15%!',
              delta: { cash: 45_000_000, health: -4, smarts: 4, happiness: 18 },
              salaryRaisePct: 15,
              jobPerformanceDelta: 26,
            },
          ],
        },
        {
          id: 'streamline_specials',
          label: 'Tạm rút gọn thực đơn còn 8 món chủ lực nấu nhanh nhất và mời khách khai vị miễn phí trong lúc chờ',
          outcomes: [
            {
              text: 'Khách hàng vui vẻ thưởng thức khai vị miễn phí, đội bếp vượt qua đêm bão êm ru!',
              delta: { smarts: 5, happiness: 12 },
              jobPerformanceDelta: 16,
            },
          ],
        },
        {
          id: 'scream_at_rookies',
          label: 'Quát mắng ầm ĩ đổ giận lên đầu các phụ bếp trẻ khiến cả bếp rối tung',
          outcomes: [
            {
              text: 'Lên nhầm bàn, cháy mất 6 phần bít-tết và thêm 2 phụ bếp xin nghỉ việc!',
              delta: { stress: 15, happiness: -14 },
              jobPerformanceDelta: -20,
            },
          ],
        },
      ],
    },
    {
      id: 'packA_chef_iron_chef_tv',
      title: 'Lời mời tham gia chương trình truyền hình "Siêu Đầu Bếp Việt Nam"',
      category: 'career',
      contextBadge: '👨‍🍳 Tình huống Bếp Trưởng',
      prompt:
        'Đạo diễn show ẩm thực hot nhất khung giờ vàng mời bạn thi đấu trực tiếp với nguyên liệu bí mật giải thưởng 300 triệu ₫ — nhưng thua vòng đầu có thể bị chế meme!',
      choices: [
        {
          id: 'compete_viet_fusion',
          label: 'Nhận lời ngay! Trình diễn kỹ thuật dao điêu luyện kết hợp Phở & Ẩm thực Pháp đỉnh cao!',
          outcomes: [
            {
              text: 'Ban giám khảo chấm điểm tuyệt đối trao Cúp Quán Quân +300 triệu ₫! Bạn trở thành Đầu bếp Ngôi sao nổi tiếng toàn quốc!',
              delta: { cash: 300_000_000, fame: 24, smarts: 5, happiness: 22 },
              promoteJob: true,
              jobPerformanceDelta: 28,
            },
          ],
        },
        {
          id: 'classic_homestyle_heart',
          label: 'Nấu mâm cơm quê hương giản dị mà chạm tới ký ức tuổi thơ của mọi giám khảo',
          outcomes: [
            {
              text: 'Nữ giám khảo rưng rưng nước mắt trao Giải Món Ăn Ấn Tượng Nhất (+120 triệu ₫)!',
              delta: { cash: 120_000_000, fame: 16, karma: 10, happiness: 18 },
              jobPerformanceDelta: 20,
            },
          ],
        },
        {
          id: 'decline_focus_kitchen',
          label: 'Từ chối lên truyền hình để tập trung chăm chút từng bữa ăn cho thực khách tại quán',
          outcomes: [
            {
              text: 'Thực khách ruột cực kỳ yêu mến sự điềm đạm không màu mè của bạn.',
              delta: { stress: -6, happiness: 8 },
            },
          ],
        },
      ],
    },
    {
      id: 'packA_chef_entitled_reviewer',
      title: 'Food Reviewer nổi tiếng đòi ăn miễn phí bàn 15 triệu nếu không sẽ đánh giá 1 sao!',
      category: 'career',
      contextBadge: '👨‍🍳 Tình huống Bếp Trưởng',
      prompt:
        'Một reviewer ẩm thực có 800.000 người theo dõi gọi bàn tiệc 15 triệu ₫ rồi gọi bạn ra bàn bóng gió: "Miễn phí hóa đơn nhé bếp trưởng, không là tối nay có bài chê quán đấy!"',
      choices: [
        {
          id: 'refuse_record_dignity',
          label: 'Lịch sự từ chối và giữ nguyên hóa đơn công bằng như mọi thực khách — hương vị ngon tự chứng minh!',
          outcomes: [
            {
              text: 'Khách bàn bên quay lại sự trịch thượng của tay reviewer đăng mạng khiến hắn bị tẩy chay, còn quán bạn tăng gấp 3 lượng khách ủng hộ!',
              delta: { cash: 60_000_000, fame: 18, karma: 16, happiness: 18 },
              jobPerformanceDelta: 22,
            },
          ],
        },
        {
          id: 'offer_tasting_dessert',
          label: 'Tính đúng tiền món chính nhưng tặng riêng 1 đĩa tráng miệng nhỏ giữ hòa khí kinh doanh',
          outcomes: [
            {
              text: 'Tay reviewer thấy bạn khéo léo mềm mỏng nên thanh toán đủ và chấm quán 4.5 sao!',
              delta: { smarts: 4, happiness: 10 },
              jobPerformanceDelta: 12,
            },
          ],
        },
        {
          id: 'extra_chili_revenge',
          label: 'Nhân tiện bỏ thêm thìa ớt siêu cay Carolina Reaper vào bát súp trả đũa!',
          outcomes: [
            {
              text: 'Hắn ăn xong phun lửa phải gọi cấp cứu và kiện nhà hàng tội cố ý gây hại khách!',
              delta: { cash: -40_000_000, fame: -16, karma: -18, happiness: -12 },
              jobPerformanceDelta: -24,
            },
          ],
        },
      ],
    },
  ],

  // ======================== 11. DRIVER (+5 -> 8 total) ========================
  driver: [
    {
      id: 'packA_drv_500m_briefcase',
      title: 'Vị CEO say rượu bỏ quên chiếc cặp chứa 500 triệu tiền mặt & hộ chiếu ở ghế sau!',
      category: 'career',
      contextBadge: '🚗 Tình huống Tài Xế Công Nghệ',
      prompt:
        'Kết thúc cuốc xe đêm lúc 1 giờ sáng, bạn quay lại dọn ghế sau thì giật mình thấy chiếc cặp da hàng hiệu của vị khách doanh nhân còn mở hé — bên trong là 500 triệu tiền mặt và xấp hợp đồng mật!',
      choices: [
        {
          id: 'return_immediately_hero',
          label: 'Lập tức quay xe chạy thẳng tới khách sạn của khách bàn giao nguyên vẹn từng đồng không thiếu một xu!',
          outcomes: [
            {
              text: 'Vị CEO mừng rơi nước mắt tặng nóng +60 triệu ₫ cảm tạ và nhận bạn làm tài xế riêng lương gấp đôi!',
              delta: { cash: 60_000_000, karma: 26, fame: 14, happiness: 22 },
              promoteJob: true,
              salaryRaisePct: 22,
              jobPerformanceDelta: 30,
            },
          ],
        },
        {
          id: 'hand_to_police_hub',
          label: 'Mang thẳng ra Công an phường gần nhất lập biên bản bàn giao minh bạch',
          outcomes: [
            {
              text: 'Hành động nhặt được của rơi trả người đánh mất được báo chí biểu dương, hãng thưởng +25 triệu ₫!',
              delta: { cash: 25_000_000, karma: 22, fame: 10, happiness: 16 },
              jobPerformanceDelta: 20,
            },
          ],
        },
        {
          id: 'keep_briefcase_500m',
          label: 'Tắt app, đem giấu chiếc cặp 500 triệu ₫ rồi giả vờ không thấy gì!',
          outcomes: [
            {
              weight: 1,
              text: 'Bạn ôm được 500 triệu ₫ nhưng sống trong lo sợ mỗi khi thấy xe công an đi ngang.',
              delta: { cash: 500_000_000, karma: -32, stress: 18 },
            },
            {
              weight: 2,
              text: 'Trong cặp có gắn thiết bị định vị AirTag! Công an tìm tới tận nhà thu hồi tang vật và bạn dính án chiếm giữ tài sản!',
              delta: { happiness: -32, karma: -28 },
              fireJob: true,
              prisonYears: 2,
              prisonReason: 'Chiếm giữ trái phép tài sản có giá trị lớn khách để quên trên xe',
            },
          ],
        },
      ],
    },
    {
      id: 'packA_drv_pregnant_rush',
      title: 'Sản phụ chuyển dạ giữa giờ cao điểm tắc đường cứng ngắc!',
      category: 'career',
      contextBadge: '🚗 Tình huống Tài Xế Công Nghệ',
      prompt:
        'Vừa đón hai vợ chồng trẻ lên xe được 5 phút thì người vợ vỡ ối đau dữ dội, còn phía trước ngã tư đang kẹt xe kéo dài 2 cây số! Người chồng hoảng loạn cầu cứu bạn!',
      choices: [
        {
          id: 'hazard_lights_shortcut',
          label: 'Bật đèn ưu tiên, nhờ CSGT ngã tư mở đường và luồn lách siêu lụa đưa sản phụ tới Bệnh viện Phụ sản kịp giờ vàng!',
          outcomes: [
            {
              text: 'Mẹ tròn con vuông ngay sau 10 phút nhập viện! Gia đình sản phụ nhận bạn làm cha/mẹ đỡ đầu và biếu 20 triệu ₫ cùng đánh giá 5 sao vàng!',
              delta: { cash: 20_000_000, karma: 26, fame: 14, happiness: 22 },
              jobPerformanceDelta: 26,
            },
          ],
        },
        {
          id: 'call_115_rendezvous',
          label: 'Gọi 115 hẹn điểm đón xe cứu thương ở đầu đường thoáng nhất rồi bật điều hòa trấn an sản phụ',
          outcomes: [
            {
              text: 'Chuyển giao nhịp nhàng an toàn tuyệt đối, em bé chào đời khỏe mạnh!',
              delta: { karma: 20, smarts: 4, happiness: 16 },
              jobPerformanceDelta: 18,
            },
          ],
        },
        {
          id: 'cancel_trip_panic',
          label: 'Sợ rắc rối bẩn ghế xe nên dừng sát lề mời họ tự bắt xe khác',
          outcomes: [
            {
              text: 'Người đi đường chứng kiến quay clip phẫn nộ khiến hãng khóa điểm uy tín của bạn thê thảm!',
              delta: { karma: -22, fame: -14, happiness: -14 },
              jobPerformanceDelta: -24,
            },
          ],
        },
      ],
    },
    {
      id: 'packA_drv_2am_mystery_box',
      title: 'Gã lạ mặt trả 15 triệu thuê giao thùng hàng niêm phong lúc 2 giờ sáng không qua App',
      category: 'career',
      contextBadge: '🚗 Tình huống Tài Xế Công Nghệ',
      prompt:
        'Đứng chờ khách ở góc phố vắng, một gã đội mũ lưỡi trai kín mặt gõ kính xe trả tươi 15 triệu ₫ chỉ để chở một thùng carton dán băng keo kín đi 20km ra vùng ven, dặn "tuyệt đối không hỏi bên trong là gì"!',
      choices: [
        {
          id: 'refuse_report_suspicious',
          label: 'Tỉnh táo từ chối thẳng thừng và ghi lại biển số xe máy của gã báo cho Công an khu vực!',
          outcomes: [
            {
              text: 'Cơ quan chức năng triệt phá lô hàng cấm ngay trong đêm và thưởng công dân tố giác tội phạm +15 triệu ₫!',
              delta: { cash: 15_000_000, karma: 22, smarts: 5, happiness: 14 },
              jobPerformanceDelta: 14,
            },
          ],
        },
        {
          id: 'insist_open_check_app',
          label: 'Yêu cầu mở thùng kiểm tra đúng quy định vận chuyển và đặt đơn qua ứng dụng chính thức',
          outcomes: [
            {
              text: 'Gã kia giật mình bỏ đi mất hút — sự cẩn trọng đã cứu bạn khỏi cảnh oan gia bóc lịch!',
              delta: { smarts: 6, karma: 10, happiness: 10 },
            },
          ],
        },
        {
          id: 'deliver_blind_15m',
          label: 'Ham 15 triệu ₫ tiền tươi nhắm mắt chở đại cho xong nhanh!',
          outcomes: [
            {
              weight: 1,
              text: 'Giao xong cầm gọn 15 triệu ₫ nhưng mồ hôi lạnh chảy ướt lưng suốt quãng đường về.',
              delta: { cash: 15_000_000, karma: -18, stress: 14 },
            },
            {
              weight: 2,
              text: 'Chốt 141 dừng kiểm tra phát hiện hàng cấm trong cốp xe! Bạn bị tạm giam điều tra vì vận chuyển hàng trái phép!',
              delta: { happiness: -30, karma: -22 },
              fireJob: true,
              prisonYears: 3,
              prisonReason: 'Vận chuyển trái phép hàng cấm không rõ nguồn gốc',
            },
          ],
        },
      ],
    },
    {
      id: 'packA_drv_flood_rescue',
      title: 'Cơn mưa lịch sử ngập nửa bánh xe — hàng chục sinh viên mắc kẹt trong đêm',
      category: 'career',
      contextBadge: '🚗 Tình huống Tài Xế Công Nghệ',
      prompt:
        'Trận mưa giông lớn làm nhiều tuyến phố biến thành sông, giá cước ứng dụng nhân gấp 4 lần! Trên đường về nhà bạn thấy 1 nhóm sinh viên & cụ già đứng co ro run cầm cập chờ xe mãi không có ai nhận!',
      choices: [
        {
          id: 'free_rescue_shuttle',
          label: 'Tắt app nhận chuyến miễn phí, chạy 3 lượt đưa hết các cụ già và sinh viên về tận nhà an toàn!',
          outcomes: [
            {
              text: 'Bức ảnh chiếc xe của bạn rẽ sóng cứu người lên trang nhất báo mạng! Hãng xe tặng gói bảo dưỡng miễn phí cả năm + thưởng nóng 40 triệu ₫!',
              delta: { cash: 40_000_000, karma: 28, fame: 18, happiness: 22 },
              jobPerformanceDelta: 26,
            },
          ],
        },
        {
          id: 'drive_surge_careful',
          label: 'Nhận các cuốc xe giá tăng cao đúng tuyến khô ráo để kiếm thu nhập gấp 3 ngày thường',
          outcomes: [
            {
              text: 'Một đêm mưa cày cuốc chuẩn xác mang về +18 triệu ₫ tiền cước rủng rỉnh!',
              delta: { cash: 18_000_000, happiness: 10 },
              jobPerformanceDelta: 14,
            },
          ],
        },
        {
          id: 'go_home_protect_car',
          label: 'Về nhà cất xe trên chỗ cao tránh thủy kích tốn tiền sửa động cơ',
          outcomes: [
            {
              text: 'Chiếc xe nguyên vẹn khô ráo, tiết kiệm được mấy chục triệu tiền sửa chữa.',
              delta: { smarts: 3, stress: -6, happiness: 6 },
            },
          ],
        },
      ],
    },
    {
      id: 'packA_drv_guild_strike',
      title: 'Hội tài xế kêu gọi tắt App đình công phản đối tăng chiết khấu',
      category: 'career',
      contextBadge: '🚗 Tình huống Tài Xế Công Nghệ',
      prompt:
        'Ứng dụng đột ngột tăng phí chiết khấu thêm 5%, hàng nghìn đồng nghiệp kêu gọi cùng tắt app 1 ngày để gửi kiến nghị — trong khi khách đặt xe đang tăng giá cước gấp 3!',
      choices: [
        {
          id: 'represent_dialogue_hq',
          label: 'Đứng ra làm đại diện đối thoại ôn hòa, lập bảng tính chi phí xăng xe thuyết phục Ban Giám đốc hãng điều chỉnh!',
          outcomes: [
            {
              text: 'Hãng xe đồng ý giảm phí giờ cao điểm và mời bạn làm Đội trưởng Điều phối đối tác tài xế (+35 triệu ₫ & thăng chức)!',
              delta: { cash: 35_000_000, smarts: 6, karma: 18, fame: 10, happiness: 18 },
              promoteJob: true,
              jobPerformanceDelta: 24,
            },
          ],
        },
        {
          id: 'solidarity_day_off',
          label: 'Tắt app nghỉ 1 ngày cùng anh em đồng nghiệp đi uống cà phê bàn chuyện nghề',
          outcomes: [
            {
              text: 'Anh em tài xế gắn kết như người một nhà, tinh thần cực kỳ thoải mái!',
              delta: { karma: 10, stress: -8, happiness: 10 },
            },
          ],
        },
        {
          id: 'drive_all_surge_trips',
          label: 'Tranh thủ lúc ít xe bật app cày hết cuốc giá gấp 3 kiếm đậm một hôm!',
          outcomes: [
            {
              text: 'Kiếm đậm +22 triệu ₫ chỉ trong 1 ngày nhưng hơi ngại mặt khi gặp anh em trong hội.',
              delta: { cash: 22_000_000, karma: -8, happiness: 6 },
              jobPerformanceDelta: 10,
            },
          ],
        },
      ],
    },
  ],

  // ======================== 12. BARISTA (+5 -> 8 total) ========================
  barista: [
    {
      id: 'packA_bar_secret_recipe',
      title: 'Công thức "Cà Phê Muối Kem Trứng" độc quyền bị đối thủ đối diện sao chép!',
      category: 'career',
      contextBadge: '☕ Tình huống Chuỗi Cà Phê',
      prompt:
        'Thực tập sinh cũ nghỉ việc sang quán đối diện và bê nguyên công thức món bán chạy nhất của bạn ({JOB_TITLE}) sang bán rẻ hơn 10.000₫/ly để kéo khách!',
      choices: [
        {
          id: 'innovate_seasonal_v2',
          label: 'Tự tin nâng cấp phiên bản 2.0 dùng hạt Cầu Đất rang mộc thủ công + lớp kem lá dứa nướng thơm nức!',
          outcomes: [
            {
              text: 'Phiên bản mới ngon out trình hoàn toàn! Khách xếp hàng dài 2 dãy phố, Sếp {BOSS} thưởng nóng +70 triệu ₫ và thăng chức!',
              delta: { cash: 70_000_000, smarts: 6, fame: 12, happiness: 18 },
              promoteJob: true,
              salaryRaisePct: 16,
              jobPerformanceDelta: 28,
            },
          ],
        },
        {
          id: 'loyalty_tasting_event',
          label: 'Tổ chức buổi Workshop thử cà phê miễn phí cuối tuần gắn kết cộng đồng khách ruột',
          outcomes: [
            {
              text: 'Khách hàng hiểu rõ giá trị chất lượng thật của quán bạn, doanh số tăng vọt +35%!',
              delta: { cash: 35_000_000, karma: 12, happiness: 14 },
              jobPerformanceDelta: 20,
            },
          ],
        },
        {
          id: 'price_war_cheap_beans',
          label: 'Hạ giá bán ngang đối thủ bằng cách đổi sang mua hạt cà phê trộn giá rẻ hơn',
          outcomes: [
            {
              text: 'Khách sành cà phê nhận ra ngay mùi vị giảm chất lượng và bỏ đi cả hai quán!',
              delta: { happiness: -12 },
              jobPerformanceDelta: -18,
            },
          ],
        },
      ],
    },
    {
      id: 'packA_bar_latte_world',
      title: 'Giải Vô Địch Nghệ Thuật Pha Chế Latte Art Quốc Gia khai mạc!',
      category: 'career',
      contextBadge: '☕ Tình huống Chuỗi Cà Phê',
      prompt:
        'Ban tổ chức giải Barista toàn quốc mở đăng ký vòng chung kết trực tiếp — người vô địch nhận 120 triệu ₫, máy pha Ý xịn và cơ hội trở thành Giám đốc Đào tạo Chuỗi!',
      choices: [
        {
          id: 'train_phoenix_pour',
          label: 'Luyện đổ tạo hình Phượng Hoàng 3 tầng suốt 1 tháng và mang lên sân khấu biểu diễn xuất thần!',
          outcomes: [
            {
              text: 'Cả hội trường vỡ òa! Bạn ẵm trọn Cúp Vô Địch Quốc Gia +120 triệu ₫ và được tăng lương ngay lập tức!',
              delta: { cash: 120_000_000, fame: 18, smarts: 5, happiness: 22 },
              salaryRaisePct: 18,
              jobPerformanceDelta: 28,
            },
          ],
        },
        {
          id: 'focus_espresso_flavor',
          label: 'Chơi chắc bài chiết xuất hương vị cà phê cân bằng hoàn hảo nhất để chinh phục vị giác giám khảo',
          outcomes: [
            {
              text: 'Đạt Giải Nhì kèm giải "Hương vị Espresso Xuất sắc nhất" (+55 triệu ₫)!',
              delta: { cash: 55_000_000, fame: 10, happiness: 15 },
              jobPerformanceDelta: 18,
            },
          ],
        },
        {
          id: 'skip_focus_store',
          label: 'Ở lại trông coi cửa hàng giúp Sếp {BOSS} tối ưu doanh thu tháng cao điểm',
          outcomes: [
            {
              text: 'Cửa hàng đạt kỷ lục doanh số tháng, bạn nhận thưởng quản lý +20 triệu ₫.',
              delta: { cash: 20_000_000, happiness: 10 },
              jobPerformanceDelta: 14,
            },
          ],
        },
      ],
    },
    {
      id: 'packA_bar_demanding_kol',
      title: 'Khách "chảnh" yêu cầu pha lại ly Matcha tới lần thứ 5 rồi rút máy quay phốt!',
      category: 'career',
      contextBadge: '☕ Tình huống Chuỗi Cà Phê',
      prompt:
        'Giữa giờ trưa đông nghịt khách văn phòng, một vị khách ăn mặc sang chảnh liên tục chê bọt sữa chưa đủ mịn, bắt pha lại lần thứ 5 và giơ điện thoại quay livestream hăm dọa tẩy chay quán!',
      choices: [
        {
          id: 'calm_smile_master_pour',
          label: 'Mỉm cười siêu chuyên nghiệp, mời khách chứng kiến quy trình cân đo chuẩn từng gram rồi tặng bánh quy đi kèm!',
          outcomes: [
            {
              text: 'Khách xung quanh lẫn người xem livestream đều khen thái độ chuẩn 5 sao của bạn! Quán bất ngờ nổi rần rần tăng doanh thu gấp đôi!',
              delta: { cash: 40_000_000, fame: 14, karma: 14, happiness: 16 },
              jobPerformanceDelta: 24,
            },
          ],
        },
        {
          id: 'polite_refund_firm',
          label: 'Hoàn tiền 100% lịch sự và mời khách chọn hương vị khác để không làm chậm 20 đơn hàng phía sau',
          outcomes: [
            {
              text: 'Khách văn phòng phía sau vỗ tay ủng hộ cách xử lý văn minh gọn lẹ của bạn!',
              delta: { smarts: 4, karma: 10, happiness: 10 },
              jobPerformanceDelta: 14,
            },
          ],
        },
        {
          id: 'argue_loudly_counter',
          label: 'Bực mình tranh cãi gay gắt ngay trước quầy pha chế!',
          outcomes: [
            {
              text: 'Đoạn cãi vã lên mạng khiến Sếp {BOSS} phải xin lỗi và trừ điểm KPI quản lý của bạn!',
              delta: { stress: 12, happiness: -12 },
              jobPerformanceDelta: -16,
            },
          ],
        },
      ],
    },
    {
      id: 'packA_bar_bean_price_spike',
      title: 'Giá hạt Arabica thế giới tăng vọt 45% chỉ sau 1 đêm vì mất mùa!',
      category: 'career',
      contextBadge: '☕ Tình huống Chuỗi Cà Phê',
      prompt:
        'Nhà cung cấp báo tăng giá nguyên liệu đột ngột 45% khiến biên lợi nhuận của toàn chuỗi cửa hàng bạn quản lý sắp âm! Sếp {BOSS} hỏi bạn kế hoạch ứng phó!',
      choices: [
        {
          id: 'direct_farm_tay_nguyen',
          label: 'Đích thân lên Tây Nguyên ký hợp đồng bao tiêu trực tiếp tại nông trại cắt sạch khâu trung gian!',
          outcomes: [
            {
              text: 'Hạt vừa tươi ngon hơn lại rẻ hơn 20%! Sếp {BOSS} tâm phục khẩu phục thưởng lớn +90 triệu ₫ và tăng lương nóng!',
              delta: { cash: 90_000_000, smarts: 7, karma: 12, happiness: 18 },
              salaryRaisePct: 16,
              jobPerformanceDelta: 26,
            },
          ],
        },
        {
          id: 'combo_pastry_upsell',
          label: 'Giữ nguyên giá ly cà phê quen thuộc nhưng đẩy mạnh bán Combo bánh ngọt biên lãi cao bù chi phí',
          outcomes: [
            {
              text: 'Khách vui vì không bị tăng giá, còn lợi nhuận cửa hàng vẫn tăng đều 15%!',
              delta: { cash: 40_000_000, smarts: 5, happiness: 14 },
              jobPerformanceDelta: 18,
            },
          ],
        },
        {
          id: 'shrink_cup_size',
          label: 'Giữ giá bán nhưng lén đổ nhiều đá hơn và giảm lượng cà phê trong mỗi ly',
          outcomes: [
            {
              text: 'Khách uống một ngụm biết ngay vị nhạt toẹt, doanh thu tháng sau tụt 30%!',
              delta: { karma: -10, happiness: -12 },
              jobPerformanceDelta: -20,
            },
          ],
        },
      ],
    },
    {
      id: 'packA_bar_franchise_offer',
      title: 'Nhà đầu tư gạ bạn sang lập thương hiệu Nhượng quyền cạnh tranh với chủ cũ',
      category: 'career',
      contextBadge: '☕ Tình huống Chuỗi Cà Phê',
      prompt:
        'Một nhà đầu tư bất động sản có sẵn 10 mặt bằng đẹp cực mê tài vận hành của bạn, ngỏ ý bơm vốn mời bạn nắm 20% cổ phần mở chuỗi cà phê đối thủ ngay cạnh chuỗi của Sếp {BOSS}!',
      choices: [
        {
          id: 'propose_franchise_boss',
          label: 'Kết nối nhà đầu tư đó ký hợp đồng nhượng quyền CHÍNH THỨC cho chính chuỗi của Sếp {BOSS} để bạn ăn hoa hồng môi giới!',
          outcomes: [
            {
              text: 'Nước cờ vừa có tình vừa có nghĩa! 10 cửa hàng mới khai trương rực rỡ, bạn nhận thưởng +180 triệu ₫ và lên chức Giám đốc Vận hành!',
              delta: { cash: 180_000_000, karma: 18, smarts: 6, happiness: 20 },
              promoteJob: true,
              jobPerformanceDelta: 28,
            },
          ],
        },
        {
          id: 'decline_stay_loyal',
          label: 'Từ chối lịch sự giữ chữ tín với người từng dìu dắt mình từ những ngày đầu',
          outcomes: [
            {
              text: 'Sếp {BOSS} nghe tin xúc động thưởng thêm cổ phiếu thưởng cuối năm +60 triệu ₫!',
              delta: { cash: 60_000_000, karma: 16, happiness: 14 },
              jobPerformanceDelta: 18,
            },
          ],
        },
        {
          id: 'secret_consult_rival',
          label: 'Lén nhận tư vấn thiết kế menu & vận hành cho đối thủ kiếm 150 triệu ₫ tiền mặt!',
          outcomes: [
            {
              weight: 1,
              text: 'Cầm gọn +150 triệu ₫ nhưng lúc nào cũng nơm nớp sợ lộ.',
              delta: { cash: 150_000_000, karma: -18 },
            },
            {
              weight: 2,
              text: 'Sếp {BOSS} phát hiện vi phạm cam kết bảo mật và chấm dứt hợp đồng lao động ngay lập tức!',
              delta: { happiness: -20, karma: -16 },
              fireJob: true,
            },
          ],
        },
      ],
    },
  ],

  // ======================== 13. COMMERCIAL PILOT (+6 -> 8 total) ========================
  pilot_commercial: [
    {
      id: 'packA_plt_bird_strike',
      title: 'Đàn chim va trúng động cơ phải ngay sau khi cất cánh 90 giây!',
      category: 'career',
      contextBadge: '✈️ Tình huống Phi Công',
      prompt:
        'Chiếc Airbus chở 210 hành khách vừa rời đường băng đạt độ cao 1.500 feet thì một đàn chim lao thẳng vào động cơ số 2 gây rung lắc dữ dội và báo cháy đỏ rực buồng lái!',
      choices: [
        {
          id: 'single_engine_checklist',
          label: 'Bình tĩnh kích hoạt bình cứu hỏa động cơ, phát lệnh MAYDAY và hạ cánh bằng 1 động cơ cực êm về sân bay!',
          outcomes: [
            {
              text: 'Cú hạ cánh hoàn hảo như sách giáo khoa cứu sống 210 sinh mạng! Hãng hàng không trao Huy chương Phi công Quả cảm +180 triệu ₫ và thăng Cơ trưởng!',
              delta: { cash: 180_000_000, fame: 22, karma: 24, smarts: 6, happiness: 22 },
              promoteJob: true,
              jobPerformanceDelta: 30,
            },
          ],
        },
        {
          id: 'dump_fuel_orbit_safe',
          label: 'Bay vòng giữ độ cao an toàn cho lực lượng cứu hỏa mặt đất trải bọt sẵn rồi đáp chuẩn xác',
          outcomes: [
            {
              text: 'Toàn bộ hành khách vỗ tay vang dội khi bánh chạm đường băng an toàn tuyệt đối!',
              delta: { cash: 95_000_000, karma: 18, smarts: 5, happiness: 18 },
              jobPerformanceDelta: 24,
            },
          ],
        },
        {
          id: 'push_continue_flight',
          label: 'Thấy động cơ còn lực đẩy nên cố bay tiếp tới điểm đến cho đỡ trễ giờ',
          outcomes: [
            {
              text: 'Vi phạm nghiêm trọng quy tắc an toàn bay! Cục Hàng không đình chỉ giấy phép bay của bạn!',
              delta: { happiness: -28, karma: -20 },
              fireJob: true,
            },
          ],
        },
      ],
    },
    {
      id: 'packA_plt_typhoon_crosswind',
      title: 'Gió giật ngang 45 hải lý khi tiếp cận hạ cánh sân bay miền Trung!',
      category: 'career',
      contextBadge: '✈️ Tình huống Phi Công',
      prompt:
        'Cơn bão bất ngờ đổi hướng sớm hơn dự báo khiến gió cắt mạnh lắc nghiêng cánh máy bay ngay ở độ cao 400 feet! Sếp điều độ {BOSS} nhắn qua bộ đàm hỏi quyết định cuối cùng của buồng lái!',
      choices: [
        {
          id: 'go_around_divert_safe',
          label: 'Kiên quyết kéo ga bay vòng lại (Go-Around) và chuyển hướng hạ cánh sân bay dự bị an toàn 100%!',
          outcomes: [
            {
              text: '5 phút sau lốc xoáy quét ngang đường băng! Quyết định không đánh cược tính mạng hành khách được cả ngành hàng không ca ngợi!',
              delta: { cash: 65_000_000, smarts: 6, karma: 20, happiness: 16 },
              jobPerformanceDelta: 24,
            },
          ],
        },
        {
          id: 'crab_landing_master',
          label: 'Thể hiện kỹ thuật hạ cánh trượt ngang (Crab Landing) đỉnh cao đặt bánh chính xác tâm đường băng!',
          outcomes: [
            {
              weight: 2,
              text: 'Cú hạ cánh huyền thoại được quay từ nhà ga đạt triệu view! Bạn nhận thưởng kỹ năng bay xuất sắc +120 triệu ₫!',
              delta: { cash: 120_000_000, fame: 18, smarts: 6, happiness: 20 },
              salaryRaisePct: 14,
              jobPerformanceDelta: 26,
            },
            {
              weight: 1,
              text: 'Gió giật mạnh làm cú chạm đất hơi xóc gây nổ 1 lốp chính — may không ai bị thương nhưng phải viết giải trình!',
              delta: { stress: 14, happiness: -10 },
              jobPerformanceDelta: -14,
            },
          ],
        },
      ],
    },
    {
      id: 'packA_plt_drunk_copilot',
      title: 'Phát hiện Cơ phó có mùi rượu nhẹ ngay trước giờ cất cánh 20 phút!',
      category: 'career',
      contextBadge: '✈️ Tình huống Phi Công',
      prompt:
        'Bước vào buồng lái kiểm tra bảng điều khiển, bạn ngửi thấy mùi cồn thoang thoảng từ Cơ phó {COWORKER}! Anh ta năn nỉ tối qua chỉ uống 2 ly mừng sinh nhật vợ, xin bạn cho bay nốt chặng ngắn 1 tiếng!',
      choices: [
        {
          id: 'ground_copilot_zero_tolerance',
          label: 'Áp dụng nguyên tắc "0% nồng độ cồn" thép: yêu cầu thay phi công dự bị ngay lập tức!',
          outcomes: [
            {
              text: 'Chuyến bay trễ 25 phút nhưng an toàn tuyệt đối 100%! Đoàn bay đánh giá cao tinh thần kỷ luật thép của bạn!',
              delta: { karma: 22, smarts: 4, happiness: 14 },
              jobPerformanceDelta: 24,
              salaryRaisePct: 12,
            },
          ],
        },
        {
          id: 'let_call_sick_swap',
          label: 'Yêu cầu {COWORKER} tự báo ốm xin nghỉ để đổi phi công dự bị, vừa bảo toàn an toàn vừa cho bạn mình cơ hội sửa sai',
          outcomes: [
            {
              text: 'Chuyến bay cất cánh an toàn còn {COWORKER} tỉnh ngộ cai hẳn rượu bia trước lịch bay mãi mãi!',
              delta: { karma: 18, happiness: 14 },
              jobPerformanceDelta: 18,
            },
          ],
        },
        {
          id: 'cover_and_fly',
          label: 'Đưa kẹo bạc hà cho {COWORKER} nhai rồi mình tự lái chính cho qua chuyện',
          outcomes: [
            {
              text: 'Đội kiểm tra ngẫu nhiên bất ngờ đo nồng độ cồn ngay cửa ống lồng! Cả hai bị đình chỉ bay nghiêm khắc!',
              delta: { happiness: -26, karma: -22 },
              fireJob: true,
            },
          ],
        },
      ],
    },
    {
      id: 'packA_plt_medical_pacific',
      title: 'Hành khách đột quỵ giữa Thái Bình Dương — cách đất liền 3 giờ bay!',
      category: 'career',
      contextBadge: '✈️ Tình huống Phi Công',
      prompt:
        'Đang bay xuyên đêm chặng dài quốc tế thì tiếp viên trưởng báo khẩn một hành khách lên cơn đột quỵ nguy kịch! Chuyển hướng đáp đảo quân sự giữa biển sẽ tốn của hãng hàng tỷ đồng nhiên liệu!',
      choices: [
        {
          id: 'divert_save_life_now',
          label: 'Tính mạng con người là trên hết! Xin không lưu mở đường bay thẳng tốc độ cao hạ cánh khẩn cứu người!',
          outcomes: [
            {
              text: 'Hành khách được cấp cứu đúng phút vàng giữ lại mạng sống! Hãng tuyên dương giá trị nhân văn và tặng thưởng +110 triệu ₫!',
              delta: { cash: 110_000_000, karma: 26, fame: 16, happiness: 22 },
              jobPerformanceDelta: 26,
            },
          ],
        },
        {
          id: 'medlink_consult_speed',
          label: 'Kết nối vệ tinh hội chẩn trực tiếp bác sĩ mặt đất MedLink đồng thời xin bay tắt rút ngắn 40 phút tới sân bay lớn',
          outcomes: [
            {
              text: 'Nhờ bác sĩ hướng dẫn sơ cứu chuẩn và đường bay tối ưu, hành khách ổn định hoàn toàn khi hạ cánh!',
              delta: { cash: 70_000_000, smarts: 6, karma: 20, happiness: 16 },
              jobPerformanceDelta: 20,
            },
          ],
        },
      ],
    },
    {
      id: 'packA_plt_unruly_vip',
      title: 'Khách hạng Thương gia say xỉn dọa mở cửa thoát hiểm ở độ cao 10.000m!',
      category: 'career',
      contextBadge: '✈️ Tình huống Phi Công',
      prompt:
        'Giữa chuyến bay, một hành khách uống quá chén gào thét lao tới chốt cửa thoát hiểm đe dọa phi hành đoàn khiến khoang khách hoảng loạn!',
      choices: [
        {
          id: 'coordinate_restraint_police',
          label: 'Chỉ đạo tiếp viên + hành khách khỏe mạnh khống chế đúng quy trình, thông báo mặt đất điều An ninh sân bay đón sẵn!',
          outcomes: [
            {
              text: 'Kẻ gây rối bị còng tay ngay khi máy bay chạm đất! Phi hành đoàn và hành khách tán dương bản lĩnh chỉ huy của bạn!',
              delta: { cash: 45_000_000, karma: 16, fame: 8, happiness: 16 },
              jobPerformanceDelta: 20,
            },
          ],
        },
        {
          id: 'pa_calming_command',
          label: 'Phát thông báo giọng trầm ấm đầy uy lực từ buồng lái trấn an 200 hành khách và cảnh cáo chế tài hình sự hàng không',
          outcomes: [
            {
              text: 'Khí chất Cơ trưởng làm gã say tỉnh hẳn ngồi im về ghế tới cuối chuyến bay!',
              delta: { smarts: 5, karma: 12, happiness: 14 },
              jobPerformanceDelta: 18,
            },
          ],
        },
      ],
    },
    {
      id: 'packA_plt_middle_east_poach',
      title: 'Hãng Hàng không 5 Sao Trung Đông mời ký lương miễn thuế gấp 2,5 lần!',
      category: 'career',
      contextBadge: '✈️ Tình huống Phi Công',
      prompt:
        'Chứng kiến hồ sơ giờ bay an toàn tuyệt đối của bạn, Giám đốc Tuyển dụng hãng hàng không 5 sao tại Dubai gửi thư mời bay Boeing 777 kèm nhà biệt thự miễn phí và lương cao chót vót!',
      choices: [
        {
          id: 'renegotiate_captain_package',
          label: 'Mang lời mời sang đàm phán ở lại cống hiến cho hãng nhà với điều kiện tăng lương +28% & thưởng giờ bay!',
          outcomes: [
            {
              text: 'Hãng lập tức duyệt gói đãi ngộ Phi công Hạng Nhất (+150 triệu ₫ thưởng giữ chân & +28% lương)!',
              delta: { cash: 150_000_000, happiness: 18, smarts: 4 },
              salaryRaisePct: 28,
              jobPerformanceDelta: 20,
            },
          ],
        },
        {
          id: 'train_new_pilots_bonus',
          label: 'Ở lại nhận thêm vai trò Giáo viên Huấn luyện Buồng lái Mô phỏng (SIM Instructor) kiếm thêm thu nhập khủng!',
          outcomes: [
            {
              text: 'Đào tạo ra thế hệ phi công trẻ xuất sắc, bạn vừa có thêm +220 triệu ₫ phụ cấp vừa được kính trọng khắp đoàn bay!',
              delta: { cash: 220_000_000, smarts: 6, karma: 14, happiness: 18 },
              promoteJob: true,
              jobPerformanceDelta: 26,
            },
          ],
        },
      ],
    },
  ],
};
