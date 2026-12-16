import { LifeEvent } from '../types/game';

export const LIFE_EVENTS: LifeEvent[] = [
  // ======================== ẤU THƠ (1 - 5 TUỔI) ========================
  {
    id: 'thoi_noi_tray',
    title: 'Mâm bốc thôi nôi',
    category: 'family',
    minAge: 1,
    maxAge: 1,
    uniquePerLife: true,
    prompt:
      'Đầy năm tuổi, cả họ xúm quanh chiếu trải đầy đồ vật xem bạn bốc món gì đầu tiên để đoán hậu vận.',
    choices: [
      {
        id: 'pick_laptop',
        label: 'Bò tới chộp ngay con chuột máy tính',
        outcomes: [
          {
            text: 'Cả nhà vỗ tay rần rần: "Sau này đích thị làm kỹ sư công nghệ lương nghìn đô rồi!"',
            delta: { smarts: 8, happiness: 5 },
          },
        ],
      },
      {
        id: 'pick_money',
        label: 'Vồ chặt tờ 500 nghìn xanh lè không buông',
        outcomes: [
          {
            text: 'Ông nội cười khà khà thưởng nóng luôn tờ tiền bỏ heo đất đầu đời cho cháu!',
            delta: { cash: 500_000, happiness: 6, karma: -2 },
          },
        ],
      },
      {
        id: 'pick_stethoscope',
        label: 'Cầm ống nghe bác sĩ đeo lên cổ',
        outcomes: [
          {
            text: 'Mẹ rưng rưng xúc động chụp liền chục tấm ảnh khoe khắp xóm.',
            delta: { smarts: 6, health: 4, karma: 5 },
          },
        ],
      },
    ],
  },
  {
    id: 'preschool_toy',
    title: 'Đại chiến đồ chơi lớp Mầm',
    category: 'school',
    minAge: 3,
    maxAge: 5,
    prompt:
      'Ở lớp mẫu giáo, nhóc Tèo béo nhất lớp ngang nhiên giật mất con robot siêu nhân bạn đang lắp dở.',
    choices: [
      {
        id: 'share_negotiate',
        label: 'Rủ Tèo lắp chung hai đứa làm đồng đội',
        outcomes: [
          {
            text: 'Tèo khoái chí gật đầu cái rụp, hai đứa thành cạ cứng chia nhau hộp sữa chua.',
            delta: { happiness: 7, smarts: 3, karma: 6 },
            addFriend: { occupation: 'Bạn mẫu giáo' },
          },
        ],
      },
      {
        id: 'bite_back',
        label: 'Ngoạm một phát vào tay nó đòi lại hàng',
        outcomes: [
          {
            weight: 2,
            text: 'Tèo khóc ré lên trả robot, nhưng chiều về bạn bị cô giáo ghi sổ bé ngoan nhắc nhở.',
            delta: { happiness: 3, karma: -8 },
            relationshipTarget: 'parents',
            relationshipDelta: -5,
          },
          {
            weight: 1,
            text: 'Nó đẩy ngược làm bạn ngã sứt đầu gối đau điếng!',
            delta: { health: -5, happiness: -8, karma: -5 },
          },
        ],
      },
      {
        id: 'tell_teacher',
        label: 'Mách cô giáo phân xử công bằng',
        outcomes: [
          {
            text: 'Cô giáo bắt Tèo xin lỗi trả lại đồ chơi và tặng bạn một phiếu Bé Ngoan hồng rực.',
            delta: { happiness: 5, karma: 4 },
          },
        ],
      },
    ],
  },
  {
    id: 'tet_lucky_money',
    title: 'Lời hứa giữ hộ tiền lì xì',
    category: 'money',
    minAge: 4,
    maxAge: 10,
    prompt:
      'Mùng 3 Tết, phong bao lì xì của bạn dày cộp 2 triệu đồng. Mẹ mỉm cười dịu dàng: "Đưa mẹ cất hộ cho khỏi rơi, lớn mẹ trả!"',
    choices: [
      {
        id: 'hand_over',
        label: 'Ngoan ngoãn nộp hết cho mẹ lấy thảo',
        outcomes: [
          {
            text: 'Mẹ khen nức nở trước mặt khách, còn số tiền ấy đã chính thức đi vào truyền thuyết không ngày trở lại.',
            delta: { happiness: 3, karma: 7 },
            relationshipTarget: 'parents',
            relationshipDelta: 10,
          },
        ],
      },
      {
        id: 'split_piggy',
        label: 'Xin nộp một nửa, nửa kia đút lợn đất khóa kín',
        outcomes: [
          {
            text: 'Pha đàm phán khôn ngoan! Bạn giữ lại được 1 triệu tiền vốn đầu đời.',
            delta: { cash: 1_000_000, smarts: 4, happiness: 6 },
            relationshipTarget: 'parents',
            relationshipDelta: 3,
          },
        ],
      },
      {
        id: 'hide_under_pillow',
        label: 'Giấu biến dưới gầm giường bảo năm nay hẻo lắm',
        outcomes: [
          {
            weight: 2,
            text: 'Trót lọt! Tối nằm đếm tiền sột soạt sướng rơn người.',
            delta: { cash: 2_000_000, happiness: 8, karma: -6 },
          },
          {
            weight: 1,
            text: 'Mẹ quét gầm giường phát hiện ổ quỹ đen, tịch thu toàn bộ kèm 3 roi mây vào mông!',
            delta: { happiness: -10, health: -2, karma: -5 },
            relationshipTarget: 'parents',
            relationshipDelta: -8,
          },
        ],
      },
    ],
  },
  {
    id: 'vaccine_clinic',
    title: 'Buổi sáng ở trạm y tế phường',
    category: 'health',
    minAge: 2,
    maxAge: 6,
    uniquePerLife: true,
    prompt:
      'Mẹ bảo dắt đi công viên ăn kem nhưng thực ra lại rẽ thẳng vào cổng trạm y tế tiêm nhắc lại vắc-xin.',
    choices: [
      {
        id: 'brave_shot',
        label: 'Nín thở cắn răng chịu tiêm không khóc tiếng nào',
        outcomes: [
          {
            text: 'Bác sĩ khen dũng cảm nhất phòng tiêm, chiều về mẹ mua bù ly kem ốc quế thật!',
            delta: { health: 6, happiness: 6, karma: 3 },
          },
        ],
      },
      {
        id: 'scream_run',
        label: 'Gào khóc chạy vòng quanh bàn bác sĩ',
        outcomes: [
          {
            text: 'Cuối vẫn bị giữ chặt tiêm đủ mũi, khóc khản cả cổ suốt dọc đường về.',
            delta: { health: 5, happiness: -6 },
          },
        ],
      },
    ],
  },
  {
    id: 'first_tricycle',
    title: 'Chiếc xe đạp ba bánh đầu đời',
    category: 'age',
    minAge: 2,
    maxAge: 4,
    uniquePerLife: true,
    prompt:
      'Chiều mát bố dắt ra sân khu tập thể tập đạp chiếc xe ba bánh màu đỏ có gắn chuông kính coong.',
    choices: [
      {
        id: 'pedal_fast',
        label: 'Đạp hết tốc lực bấm chuông inh ỏi khắp sân',
        outcomes: [
          {
            text: 'Cua gấp hơi khét nhưng giữ thăng bằng cực đỉnh, các cụ đánh cờ vỗ tay khen nức nở!',
            delta: { health: 5, happiness: 8 },
          },
        ],
      },
      {
        id: 'pedal_careful',
        label: 'Đạp chậm rãi từng vòng quanh chân bố cho chắc ăn',
        outcomes: [
          {
            text: 'Buổi chiều êm đềm đầy ắp tiếng cười của hai bố con.',
            delta: { happiness: 7, smarts: 2 },
            relationshipTarget: 'parents',
            relationshipDelta: 6,
          },
        ],
      },
    ],
  },
  {
    id: 'afternoon_nap_escape',
    title: 'Phi vụ trốn ngủ trưa mùa hè',
    category: 'family',
    minAge: 3,
    maxAge: 7,
    uniquePerLife: true,
    prompt:
      'Trưa hè oi ả tiếng ve kêu râm ran, đợi bố mẹ vừa thiu thiu ngủ là đám trẻ hàng xóm í ới ngoài cổng rủ đi bắt dế.',
    choices: [
      {
        id: 'sneak_out_crickets',
        label: 'Rón rén mở chốt cổng lẻn ra bãi cỏ bắt dế mèn',
        outcomes: [
          {
            weight: 2,
            text: 'Bắt được chú dế than gáy vang lừng bỏ vào hộp diêm, oai nhất xóm!',
            delta: { happiness: 10, health: 3 },
          },
          {
            weight: 1,
            text: 'Chạy nắng về mặt đỏ phừng phừng bị mẹ phát hiện phạt úp mặt vào tường 15 phút!',
            delta: { happiness: -5, health: -2 },
          },
        ],
      },
      {
        id: 'sleep_ac',
        label: 'Nằm ôm gối ôm ngủ thẳng cẳng dưới quạt mát cho sướng',
        outcomes: [
          {
            text: 'Giấc ngủ trưa ngon lành giúp chiều dậy tỉnh táo khỏe re.',
            delta: { health: 4, happiness: 4 },
          },
        ],
      },
    ],
  },
  {
    id: 'milk_tooth_door',
    title: 'Chiếc răng sữa lung lay và sợi chỉ trắng',
    category: 'health',
    minAge: 5,
    maxAge: 8,
    uniquePerLife: true,
    prompt:
      'Chiếc răng cửa hàm dưới lung lay mãi chưa chịu rụng. Bố cười bí hiểm cầm cuộn chỉ khâu tiến lại gần cánh cửa gỗ...',
    choices: [
      {
        id: 'door_pull',
        label: 'Nhắm tịt mắt cho bố buộc chỉ giật cánh cửa cái "cạch"!',
        outcomes: [
          {
            text: 'Chưa kịp thấy đau thì chiếc răng đã bay gọn! Ném răng lên mái nhà mong răng mới mọc thẳng tắp!',
            delta: { looks: 4, happiness: 7, health: 2 },
          },
        ],
      },
      {
        id: 'wiggle_tongue',
        label: 'Từ chối sợi chỉ tử thần, tự lấy lưỡi đẩy ngày đêm cho tự rụng',
        outcomes: [
          {
            text: 'Mất ba hôm ăn cháo nhưng cuối cùng chiếc răng cũng rụng êm đẹp không tốn giọt nước mắt nào.',
            delta: { smarts: 3, happiness: 4 },
          },
        ],
      },
    ],
  },

  // ======================== HỌC ĐƯỜNG (6 - 17 TUỔI) ========================
  {
    id: 'exam_copycat',
    title: 'Ánh mắt cầu cứu giờ kiểm tra 15 phút',
    category: 'school',
    minAge: 7,
    maxAge: 16,
    prompt:
      'Đề Toán kiểm tra bất ngờ khó nhăn răng. Đứa bạn ngồi cạnh toát mồ hôi hột huých cùi chỏ xin liếc bài bạn.',
    choices: [
      {
        id: 'cover_paper',
        label: 'Lấy tay che kín bài, ai làm người nấy hưởng',
        outcomes: [
          {
            text: 'Bạn giữ an toàn tuyệt đối điểm cao, dù đứa bàn bên mặt xị ra giận dỗi suốt tuần.',
            delta: { smarts: 3, karma: 2 },
          },
        ],
      },
      {
        id: 'slide_paper',
        label: 'Lén đẩy nháp sang cứu bồ một phen',
        outcomes: [
          {
            weight: 2,
            text: 'Cả hai thoát nạn ngoạn mục! Tan học nó bao bạn chầu trà sữa trân châu full topping.',
            delta: { happiness: 8, karma: 2 },
            addFriend: { occupation: 'Bạn học cùng bàn' },
          },
          {
            weight: 1,
            text: 'Giáo viên đi tuần bắt sống tại trận, gạch bài chia đôi điểm cả hai đứa!',
            delta: { happiness: -9, smarts: -2, karma: -5 },
          },
        ],
      },
      {
        id: 'fake_answers',
        label: 'Viết nháp đáp án sai lè cho nó chép chừa tật lười',
        outcomes: [
          {
            text: 'Nó ăn con 2 tròn trĩnh, quay sang lườm bạn cháy mặt như kẻ thù truyền kiếp.',
            delta: { happiness: 2, karma: -12 },
          },
        ],
      },
    ],
  },
  {
    id: 'school_gate_bully',
    title: 'Đầu gấu trấn lột cổng trường',
    category: 'school',
    minAge: 9,
    maxAge: 15,
    prompt:
      'Tan học về ngõ vắng, một đàn anh lớp trên chặn đầu xe đạp đòi "mượn tạm" 50 nghìn tiền ăn sáng.',
    choices: [
      {
        id: 'fight_bully',
        label: 'Quăng cặp phản đòn khô máu luôn',
        outcomes: [
          {
            minHealth: 70,
            weight: 3,
            text: 'Không ngờ bạn ra đòn nhanh như chớp làm gã đàn anh tối tăm mặt mũi bỏ chạy mất dép!',
            delta: { happiness: 12, health: -3, looks: -1, karma: 3 },
          },
          {
            weight: 2,
            text: 'Nó to gấp rưỡi bạn nên bạn bị đấm bầm mắt, may có bác bảo vệ chạy ra giải vây kịp.',
            delta: { health: -10, happiness: -10, looks: -3 },
          },
        ],
      },
      {
        id: 'smart_escape',
        label: 'Chỉ tay ra sau lưng hô to: "Chú Công an phường kìa!"',
        outcomes: [
          {
            minSmarts: 60,
            weight: 3,
            text: 'Thằng đầu gấu giật bắn mình quay lại, bạn đạp xe vọt đi như tên bắn giữ nguyên ví tiền!',
            delta: { smarts: 5, happiness: 8 },
          },
          {
            weight: 1,
            text: 'Nó không mắc lừa, trấn mất tờ 50 nghìn rồi mới nghênh ngang bỏ đi.',
            delta: { cash: -50_000, happiness: -8 },
          },
        ],
      },
      {
        id: 'give_money',
        label: 'Đưa 50 nghìn cho yên chuyện rồi về báo thầy giám thị',
        outcomes: [
          {
            text: 'Mất tiền ăn sáng hôm ấy nhưng tuần sau gã đàn anh bị nhà trường mời phụ huynh xử lý triệt để.',
            delta: { cash: -50_000, happiness: 2, karma: 5 },
          },
        ],
      },
    ],
  },
  {
    id: 'net_cafe_truancy',
    title: 'Tiếng gọi từ quán Net cỏ',
    category: 'school',
    minAge: 11,
    maxAge: 17,
    prompt:
      'Chiều thứ Bảy có ca học phụ đạo, hội bạn thân rủ cúp học ra quán Net đầu ngõ leo rank đủ team 5 người.',
    choices: [
      {
        id: 'go_study',
        label: 'Từ chối thẳng, xách cặp vào lớp cày kiến thức',
        outcomes: [
          {
            text: 'Buổi học hôm đó thầy giảng trúng tủ đề thi học kỳ! Thành tích học tập tăng vọt.',
            delta: { smarts: 6, happiness: -2, karma: 4 },
          },
        ],
      },
      {
        id: 'go_net_cafe',
        label: 'Chiến luôn combo 3 tiếng mì tôm trứng + Sting dâu!',
        outcomes: [
          {
            weight: 2,
            text: 'Chuỗi thắng 6 trận liên tiếp phê quên lối về, tình anh em gắn kết keo sơn!',
            delta: { cash: -45_000, happiness: 12, smarts: -3, stress: -8 },
          },
          {
            weight: 1,
            text: 'Đang combat tổng thì thấy bóng mẹ cầm chổi lông gà đứng ngay sau ghế! Toang toàn tập!',
            delta: { cash: -45_000, happiness: -14, health: -4 },
            relationshipTarget: 'parents',
            relationshipDelta: -12,
          },
        ],
      },
    ],
  },
  {
    id: 'city_olympiad',
    title: 'Đội tuyển Học sinh Giỏi Thành phố',
    category: 'school',
    minAge: 14,
    maxAge: 17,
    uniquePerLife: true,
    prompt:
      'Nhà trường mở đợt tuyển chọn đội tuyển thi Học sinh Giỏi cấp Thành phố. Nếu đạt giải sẽ có tiền thưởng và điểm cộng lớn.',
    choices: [
      {
        id: 'grind_olympiad',
        label: 'Đăng ký thi và thức đêm ôn luyện hết công suất',
        outcomes: [
          {
            minSmarts: 75,
            weight: 3,
            text: 'Xuất sắc giành Giải Nhất Thành phố! Tên bạn được vinh danh dưới cờ kèm phong bì thưởng nóng.',
            delta: { cash: 5_000_000, smarts: 9, happiness: 14, stress: 6 },
            relationshipTarget: 'parents',
            relationshipDelta: 15,
          },
          {
            weight: 2,
            text: 'Đề năm nay quá khoai, bạn chỉ đạt giải Khuyến khích nhưng đầu óc sắc bén lên hẳn.',
            delta: { cash: 1_000_000, smarts: 5, stress: 6 },
          },
        ],
      },
      {
        id: 'skip_olympiad',
        label: 'Thôi nhường các bạn học bá, giữ sức tận hưởng tuổi thơ',
        outcomes: [
          {
            text: 'Đầu óc thảnh thơi nhẹ nhõm, cuối tuần ngủ nướng tới trưa.',
            delta: { happiness: 5, stress: -6 },
          },
        ],
      },
    ],
  },
  {
    id: 'high_school_confession',
    title: 'Lá thư dưới gốc phượng hồng',
    category: 'love',
    minAge: 15,
    maxAge: 18,
    uniquePerLife: true,
    prompt:
      'Cuối năm cấp 3, người bạn thầm thương trộm nhớ suốt hai năm đang đứng một mình ở hành lang tầng ba ngập nắng.',
    choices: [
      {
        id: 'confess_boldly',
        label: 'Tiến tới tỏ tình chân thành trước khi ra trường',
        outcomes: [
          {
            minLooks: 62,
            weight: 3,
            text: 'Đối phương đỏ mặt mỉm cười gật đầu! Kỷ niệm tình đầu tuổi học trò đẹp như phim điện ảnh.',
            delta: { happiness: 18, looks: 2 },
          },
          {
            weight: 2,
            text: 'Bạn nhận được tấm thẻ "Mình tập trung ôn thi Đại học trước nhé", buồn man mác nhưng không hối tiếc.',
            delta: { happiness: -6, smarts: 3 },
          },
        ],
      },
      {
        id: 'keep_secret',
        label: 'Giấu kín trong tim, chỉ xin chụp chung một tấm ảnh kỷ yếu',
        outcomes: [
          {
            text: 'Một tấm ảnh kỷ niệm cất kỹ trong ngăn bàn — thanh xuân nhẹ nhàng khép lại.',
            delta: { happiness: 3 },
          },
        ],
      },
    ],
  },
  {
    id: 'national_exam_18',
    title: 'Kỳ thi Tốt nghiệp THPT Quốc gia',
    category: 'school',
    minAge: 18,
    maxAge: 18,
    uniquePerLife: true,
    prompt:
      'Bước ngoặt tuổi 18 đã điểm! Hàng trăm nghìn sĩ tử bước vào kỳ thi quyết định cánh cửa Đại học hay rẽ hướng lập nghiệp.',
    choices: [
      {
        id: 'all_in_exam',
        label: 'Tập trung 200% trí lực giải sạch từng câu trắc nghiệm',
        outcomes: [
          {
            minSmarts: 78,
            weight: 3,
            text: 'Điểm thi lọt Top đầu cụm thi! Bố mẹ mở tiệc khao cả xóm, rộng đường vào các ngành danh giá nhất.',
            delta: { smarts: 8, happiness: 15, cash: 3_000_000 },
            relationshipTarget: 'parents',
            relationshipDelta: 14,
          },
          {
            weight: 2,
            text: 'Bạn hoàn thành kỳ thi an toàn, đỗ tốt nghiệp THPT thuận lợi sẵn sàng cho chặng đường mới.',
            delta: { smarts: 4, happiness: 6 },
          },
        ],
      },
      {
        id: 'chill_pass',
        label: 'Thi vừa đủ điểm xét tốt nghiệp, để đầu óc tính chuyện kiếm tiền',
        outcomes: [
          {
            text: 'Đậu tốt nghiệp nhẹ nhàng không chút áp lực thi cử.',
            delta: { happiness: 5, stress: -8 },
          },
        ],
      },
    ],
  },

  // ======================== THANH XUÂN & ĐỜI THƯỜNG (19 - 35 TUỔI) ========================
  {
    id: 'landlord_electricity',
    title: 'Hóa đơn tiền điện phòng trọ bất thường',
    category: 'money',
    minAge: 19,
    maxAge: 28,
    prompt:
      'Cuối tháng bà chủ trọ đưa giấy báo tiền điện nhảy vọt gấp ba lần bình thường dù bạn đi suốt ngày, tính giá 5.000đ/số.',
    choices: [
      {
        id: 'inspect_meter',
        label: 'Soi đồng hồ điện và trích luật Điện lực ra đối chất rõ ràng',
        outcomes: [
          {
            minSmarts: 62,
            weight: 3,
            text: 'Phát hiện hàng xóm câu trộm dây sau công tơ! Bà chủ muối mặt hoàn lại cho bạn 1,8 triệu đồng.',
            delta: { cash: 1_800_000, happiness: 10, smarts: 3 },
          },
          {
            weight: 1,
            text: 'Bà chủ cãi cùn dọa cắt hợp đồng làm bạn phải mất công chuyển trọ tốn 1 triệu.',
            delta: { cash: -1_000_000, happiness: -7, stress: 6 },
          },
        ],
      },
      {
        id: 'pay_silently',
        label: 'Ngậm bồ hòn trả cho êm chuyện',
        outcomes: [
          {
            text: 'Ví tiền xẹp lép 2 triệu đồng, cả tháng ăn mì gói cầm hơi.',
            delta: { cash: -2_000_000, happiness: -8 },
          },
        ],
      },
    ],
  },
  {
    id: 'mlm_coffee_pitch',
    title: 'Lời mời cà phê "Tự do tài chính tuổi 22"',
    category: 'money',
    minAge: 19,
    maxAge: 30,
    prompt:
      'Đứa bạn lâu năm không gặp bỗng mặc vest bóng lộn hẹn cà phê, khoe dự án "Đầu tư sinh lời 30%/tháng không cần làm gì".',
    choices: [
      {
        id: 'reject_mlm',
        label: 'Uống hết ly cà phê rồi xin phép té gấp, khóa thông báo',
        outcomes: [
          {
            text: 'Ba tháng sau nghe tin đường dây ấy vỡ trận, bạn thở phào nhẹ nhõm vì tỉnh táo!',
            delta: { smarts: 4, happiness: 6 },
          },
        ],
      },
      {
        id: 'expose_scam',
        label: 'Bóc phốt mô hình Ponzi ngay tại bàn cho những người xung quanh tỉnh ngộ',
        outcomes: [
          {
            text: 'Hai sinh viên bàn bên kịp thời giữ lại tiền học phí và rối rít cảm ơn bạn!',
            delta: { karma: 12, smarts: 4, happiness: 8 },
          },
        ],
      },
      {
        id: 'invest_greed',
        label: 'Thử liều bỏ vào 30 triệu ăn sóng đầu rồi rút nhanh',
        costCash: 30_000_000,
        outcomes: [
          {
            weight: 1,
            text: 'Ăn may rút kịp vòng đầu lãi 20 triệu trước khi app sập!',
            delta: { cash: 50_000_000, happiness: 10, karma: -8 },
          },
          {
            weight: 3,
            text: 'Vừa nạp tiền hôm trước thì hôm sau app bảo trì vĩnh viễn, trưởng nhóm bay màu khỏi Zalo!',
            delta: { happiness: -18, stress: 14, smarts: 2 },
          },
        ],
      },
    ],
  },
  {
    id: 'ex_wedding_invite',
    title: 'Thiệp hồng từ người cũ',
    category: 'love',
    minAge: 22,
    maxAge: 34,
    prompt:
      'Người yêu cũ bất ngờ gửi thiệp mời đám cưới tại nhà hàng sang trọng kèm tin nhắn: "Mong bạn tới chung vui với mình".',
    choices: [
      {
        id: 'dress_sharp_go',
        label: 'Lên đồ cực bảnh tới chúc phúc lịch thiệp, mừng phong bì 1 triệu',
        costCash: 1_000_000,
        outcomes: [
          {
            text: 'Phong thái đĩnh đạc của bạn khiến cả bàn tiệc trầm trồ, lại vô tình quen được một người bạn mới rất thú vị!',
            delta: { happiness: 9, looks: 2, karma: 5 },
            addFriend: { occupation: 'Khách dự tiệc cưới' },
          },
        ],
      },
      {
        id: 'transfer_skip',
        label: 'Chuyển khoản mừng 500k từ xa, tối ở nhà ngủ cho khỏe',
        costCash: 500_000,
        outcomes: [
          {
            text: 'Vừa lịch sự trọn tình vừa khỏi phải nghe nhạc đám cưới sầu bi.',
            delta: { happiness: 3, stress: -4 },
          },
        ],
      },
      {
        id: 'ignore_completely',
        label: 'Đã xem không trả lời, để tiền tự thưởng bữa lẩu bò',
        outcomes: [
          {
            text: 'Một nồi lẩu nóng hổi xua tan mọi ký ức xưa cũ!',
            delta: { happiness: 5 },
          },
        ],
      },
    ],
  },
  {
    id: 'rainy_night_rescue',
    title: 'Tai nạn giữa cơn mưa đêm',
    category: 'health',
    minAge: 18,
    maxAge: 60,
    prompt:
      'Đang trên đường về lúc 11h đêm mưa tầm tã, bạn thấy một bác lớn tuổi trượt ngã xe máy nằm bên vệ đường vắng.',
    choices: [
      {
        id: 'help_hospital',
        label: 'Dừng xe gọi cấp cứu, che ô và đưa bác vào viện gần nhất',
        outcomes: [
          {
            weight: 3,
            text: 'Nhờ cấp cứu kịp giờ vàng bác qua cơn nguy kịch! Gia đình bác là chủ doanh nghiệp tới tận nơi cảm tạ hậu hĩnh.',
            delta: { cash: 15_000_000, karma: 20, happiness: 15 },
          },
          {
            weight: 1,
            text: 'Bạn thức trắng nửa đêm giúp người dưng, hơi cảm lạnh chút nhưng lòng ấm áp vô cùng.',
            delta: { health: -3, karma: 18, happiness: 10 },
          },
        ],
      },
      {
        id: 'call_115_only',
        label: 'Gọi 115 báo vị trí chính xác rồi tiếp tục đi về',
        outcomes: [
          {
            text: 'Xe cứu thương tới sau 10 phút, bạn đã làm tròn trách nhiệm công dân.',
            delta: { karma: 6, happiness: 2 },
          },
        ],
      },
      {
        id: 'drive_past',
        label: 'Sợ rắc rối hiểu lầm nên phóng vọt qua luôn',
        outcomes: [
          {
            text: 'Cảm giác áy náy đeo bám trong lòng suốt mấy ngày liền.',
            delta: { karma: -14, happiness: -5 },
          },
        ],
      },
    ],
  },

  // ======================== CÔNG SỞ & SỰ NGHIỆP (CÓ VIỆC LÀM) ========================
  {
    id: 'office_credit_thief',
    title: 'Kẻ cắp công trạng phòng họp',
    category: 'career',
    minAge: 20,
    maxAge: 58,
    requiresJob: true,
    prompt:
      'Trong cuộc họp quý, gã trưởng nhóm khéo miệng ngang nhiên trình bày bản kế hoạch bạn thức trắng cả tuần như thể do một mình hắn nghĩ ra.',
    choices: [
      {
        id: 'prove_ownership',
        label: 'Đặt câu hỏi chuyên sâu mở thẳng lịch sử commit/file gốc trước mặt Sếp tổng',
        outcomes: [
          {
            minSmarts: 65,
            weight: 3,
            text: 'Gã kia ấp úng cứng họng! Sếp tổng gật gù ấn tượng mạnh và cộng thẳng điểm hiệu suất cho bạn.',
            delta: { happiness: 14, smarts: 3, cash: 10_000_000 },
            jobPerformanceDelta: 18,
          },
          {
            weight: 1,
            text: 'Không khí phòng họp căng thẳng, bạn giữ được công trạng nhưng bị tay trưởng nhóm ghim ngầm.',
            delta: { stress: 8, happiness: 3 },
            jobPerformanceDelta: 8,
          },
        ],
      },
      {
        id: 'private_email_boss',
        label: 'Gửi biên bản chi tiết kèm bản thảo gốc riêng cho Giám đốc sau buổi họp',
        outcomes: [
          {
            text: 'Nước đi tinh tế! Giám đốc nắm rõ thực lực của bạn mà không làm vỡ mặt ai giữa đám đông.',
            delta: { happiness: 8, smarts: 2 },
            jobPerformanceDelta: 14,
          },
        ],
      },
      {
        id: 'swallow_anger',
        label: 'Nhịn cho qua chuyện đỡ mất lòng cấp trên',
        outcomes: [
          {
            text: 'Hắn ẵm trọn tiền thưởng dự án còn bạn ôm cục tức nghẹn cổ.',
            delta: { happiness: -12, stress: 10 },
            jobPerformanceDelta: -5,
          },
        ],
      },
    ],
  },
  {
    id: 'vendor_envelope',
    title: 'Chiếc phong bì dưới gầm bàn',
    category: 'career',
    minAge: 23,
    maxAge: 60,
    requiresJob: true,
    prompt:
      'Đại diện nhà cung cấp khéo léo đẩy một hộp bánh trung thu nặng trịch chứa 120 triệu tiền mặt sang phía bạn, xin "duyệt nhanh lô hàng kém chuẩn một chút".',
    choices: [
      {
        id: 'refuse_report',
        label: 'Từ chối đanh thép và lập biên bản kiểm định đúng quy chuẩn',
        outcomes: [
          {
            text: 'Đợt thanh tra đột xuất tháng sau chứng minh quyết định của bạn cứu công ty khỏi bê bối lớn! Bạn được thưởng nóng vinh danh.',
            delta: { cash: 25_000_000, karma: 16, happiness: 10 },
            jobPerformanceDelta: 16,
          },
        ],
      },
      {
        id: 'take_bribe_secret',
        label: 'Lặng lẽ bỏ túi 120 triệu, nhắm mắt ký nháy cho qua',
        outcomes: [
          {
            weight: 2,
            text: 'Lô hàng trót lọt không ai phát hiện, tài khoản có thêm 120 triệu nhưng đêm ngủ hơi giật mình.',
            delta: { cash: 120_000_000, karma: -22, stress: 10 },
          },
          {
            weight: 1,
            text: 'Kiểm toán nội bộ phanh phui lô hàng lỗi! Bạn bị khởi tố tội nhận hối lộ thương mại!',
            delta: { karma: -25, happiness: -30, fame: -15 },
            prisonYears: 3,
            prisonReason: 'Nhận hối lộ duyệt hàng kém chất lượng',
          },
        ],
      },
    ],
  },
  {
    id: 'year_end_party',
    title: 'Tiệc Tất Niên công ty rực lửa',
    category: 'career',
    minAge: 20,
    maxAge: 58,
    requiresJob: true,
    prompt:
      'Đêm Gala cuối năm, MC gọi tên bốc thăm trúng thưởng và mời nhân viên lên sân khấu biểu diễn văn nghệ tự chọn.',
    choices: [
      {
        id: 'sing_stage',
        label: 'Xung phong cầm mic quẩy bài hit sôi động cháy hết mình',
        outcomes: [
          {
            text: 'Cả hội trường hò reo cổ vũ! Bạn ẵm luôn giải Tiết mục Ấn tượng nhất đêm tiệc trị giá 8 triệu!',
            delta: { cash: 8_000_000, happiness: 14, fame: 4, stress: -10 },
            jobPerformanceDelta: 10,
          },
        ],
      },
      {
        id: 'drink_network',
        label: 'Đi chúc rượu giao lưu khéo léo khắp các bàn lãnh đạo',
        outcomes: [
          {
            weight: 2,
            text: 'Mối quan hệ nội bộ lên hương, tạo đà thuận lợi cho kỳ xét tăng lương sắp tới.',
            delta: { happiness: 6, health: -3 },
            jobPerformanceDelta: 12,
          },
          {
            weight: 1,
            text: 'Uống quá chén say quắc cần câu, hôm sau đau dạ dày vật vã!',
            delta: { health: -8, happiness: -5 },
            addIllnessId: 'gastritis',
          },
        ],
      },
    ],
  },

  // ======================== TÌNH CẢM, HÔN NHÂN & CON CÁI ========================
  {
    id: 'partner_phone_check',
    title: 'Mật khẩu điện thoại lúc nửa đêm',
    category: 'love',
    minAge: 18,
    maxAge: 55,
    requiresPartner: true,
    prompt:
      'Đang ngồi xem phim, nửa kia bất ngờ quay sang nhìn thẳng vào mắt bạn: "Đưa điện thoại em/anh mở khóa xem tin nhắn 5 phút được không?"',
    choices: [
      {
        id: 'open_calmly',
        label: 'Đưa luôn không chần chừ — cây ngay không sợ chết đứng',
        outcomes: [
          {
            text: 'Lướt một vòng toàn thấy group công việc với app săn sale, nửa kia ôm bạn cười xòa tin tưởng tuyệt đối!',
            delta: { happiness: 8, stress: -4 },
            relationshipTarget: 'partner',
            relationshipDelta: 12,
          },
        ],
      },
      {
        id: 'set_boundary',
        label: 'Nói chuyện thẳng thắn về tôn trọng không gian riêng tư của nhau',
        outcomes: [
          {
            weight: 2,
            text: 'Cuộc trò chuyện chín chắn giúp hai người hiểu và tôn trọng ranh giới của nhau hơn.',
            delta: { happiness: 4, smarts: 2 },
            relationshipTarget: 'partner',
            relationshipDelta: 5,
          },
          {
            weight: 1,
            text: 'Đối phương nghi ngờ bạn có gì khuất tất nên chiến tranh lạnh mất cả tuần.',
            delta: { happiness: -8, stress: 7 },
            relationshipTarget: 'partner',
            relationshipDelta: -14,
          },
        ],
      },
    ],
  },
  {
    id: 'tet_inlaws_debate',
    title: 'Đón Giao thừa nhà Nội hay nhà Ngoại?',
    category: 'family',
    minAge: 22,
    maxAge: 55,
    requiresMarried: true,
    prompt:
      'Tết Nguyên Đán cận kề, cả hai bên gia đình đều mong vợ chồng bạn về sum họp tối 30 Tết làm không khí trong nhà hơi căng.',
    choices: [
      {
        id: 'split_fairly',
        label: 'Lên lịch công bằng: Giao thừa bên này, sáng Mùng 1 về bên kia + biếu quà chu đáo',
        costCash: 10_000_000,
        outcomes: [
          {
            text: 'Thu xếp êm đẹp vẹn cả đôi đường! Ông bà hai bên đều tấm tắc khen vợ chồng biết cư xử.',
            delta: { happiness: 14, karma: 8, stress: -5 },
            relationshipTarget: 'all',
            relationshipDelta: 12,
          },
        ],
      },
      {
        id: 'travel_tet',
        label: 'Đặt tour đưa cả đại gia đình đi du lịch nghỉ dưỡng đón Tết chung',
        costCash: 35_000_000,
        outcomes: [
          {
            text: 'Một cái Tết đáng nhớ nhất từ trước tới nay, khỏi ai phải rửa bát dọn cỗ mệt nhoài!',
            delta: { happiness: 20, stress: -15, health: 4 },
            relationshipTarget: 'all',
            relationshipDelta: 16,
          },
        ],
      },
      {
        id: 'argue_my_way',
        label: 'Khăng khăng bắt làm theo ý mình không bàn cãi',
        outcomes: [
          {
            text: 'Mấy ngày Tết trôi qua trong tiếng thở dài và mặt nặng mày nhẹ.',
            delta: { happiness: -12, stress: 10 },
            relationshipTarget: 'partner',
            relationshipDelta: -18,
          },
        ],
      },
    ],
  },
  {
    id: 'child_school_choice',
    title: 'Chuyện học hành của con cái',
    category: 'family',
    minAge: 25,
    maxAge: 60,
    requiresChild: true,
    prompt:
      'Con bạn bước vào năm học mới, thấy bạn bè đồng trang lứa đi học thêm kín tuần và đăng ký trại hè kỹ năng đắt đỏ.',
    choices: [
      {
        id: 'invest_camp',
        label: 'Đầu tư 25 triệu cho con tham gia trại hè Khoa học & Ngoại ngữ',
        costCash: 25_000_000,
        outcomes: [
          {
            text: 'Con tự tin hoạt bát hẳn lên, cuối khóa còn mang cúp thuyết trình về khoe bố mẹ!',
            delta: { happiness: 14, karma: 6 },
            relationshipTarget: 'all',
            relationshipDelta: 10,
          },
        ],
      },
      {
        id: 'teach_yourself',
        label: 'Dành mỗi tối 1 tiếng tự kèm con học và chơi thể thao cùng con',
        outcomes: [
          {
            text: 'Không tốn đồng học phí đắt đỏ nào mà tình cảm cha mẹ - con cái gắn bó khăng khít!',
            delta: { happiness: 12, health: 3, stress: 3 },
            relationshipTarget: 'all',
            relationshipDelta: 14,
          },
        ],
      },
      {
        id: 'force_cram',
        label: 'Ép con học thêm 3 ca mỗi ngày không nghỉ cuối tuần',
        outcomes: [
          {
            text: 'Điểm số con nhích lên nhưng con mệt mỏi lầm lì, bữa cơm gia đình mất hẳn tiếng cười.',
            delta: { happiness: -8, stress: 8 },
            relationshipTarget: 'all',
            relationshipDelta: -10,
          },
        ],
      },
    ],
  },

  // ======================== TÀI SẢN, ĐẠI GIA & NỢ NẦN ========================
  {
    id: 'suburb_land_fever',
    title: 'Cơn sốt đất ven đô nóng bỏng tay',
    category: 'money',
    minAge: 24,
    maxAge: 70,
    requiresMinCash: 300_000_000,
    prompt:
      'Tin đồn mở đường vành đai chạy ngang xã ngoại thành khiến hàng trăm ô tô đổ về xem đất. Một môi giới quen rỉ tai suất ngoại giao cọc nhanh 250 triệu để lướt sóng trong 2 tuần.',
    choices: [
      {
        id: 'flip_deposit',
        label: 'Xuống tiền 250 triệu lướt cọc ăn chênh lệch nhanh',
        costCash: 250_000_000,
        outcomes: [
          {
            weight: 2,
            text: 'Đúng đỉnh sóng! Chỉ 10 ngày sau bạn sang tay suất cọc thu về tổng cộng 450 triệu (lãi ròng 200 triệu)!',
            delta: { cash: 450_000_000, happiness: 16, stress: 5 },
          },
          {
            weight: 2,
            text: 'Chính quyền ra công văn cảnh báo sốt ảo làm đám đông giải tán sạch, bạn kẹt cọc đành cắt lỗ thu về 130 triệu!',
            delta: { cash: 130_000_000, happiness: -12, stress: 12 },
          },
        ],
      },
      {
        id: 'verify_planning',
        label: 'Lên phòng Tài nguyên kiểm tra bản đồ quy hoạch trước đã',
        outcomes: [
          {
            text: 'Phát hiện khu đất ấy nằm trọn trong hành lang thoát lũ! Bạn giữ chặt được túi tiền nhờ cái đầu lạnh.',
            delta: { smarts: 5, happiness: 8 },
          },
        ],
      },
    ],
  },
  {
    id: 'relative_borrow_money',
    title: 'Ông chú họ xa gõ cửa vay nóng',
    category: 'family',
    minAge: 24,
    maxAge: 75,
    requiresMinCash: 150_000_000,
    prompt:
      'Thấy bạn ăn nên làm ra, một ông chú họ xa cả năm không hỏi thăm bỗng mang giỏ hoa quả tới vay nóng 100 triệu hứa "tháng sau bán đàn lợn trả liền".',
    choices: [
      {
        id: 'lend_contract',
        label: 'Cho vay 100 triệu với giấy nhận nợ đàng hoàng vì tình nghĩa họ hàng',
        costCash: 100_000_000,
        outcomes: [
          {
            weight: 1,
            text: 'Ông chú giữ chữ tín thật! Cuối năm trả đủ 100 triệu kèm biếu thêm cân giò lụa quê cực ngon.',
            delta: { cash: 105_000_000, happiness: 10, karma: 10 },
          },
          {
            weight: 2,
            text: 'Đến hẹn gọi điện thì thuê bao quý khách vừa gọi hiện không liên lạc được. Coi như học phí nhìn người!',
            delta: { happiness: -12, smarts: 3 },
          },
        ],
      },
      {
        id: 'gift_small_refuse',
        label: 'Từ chối khéo bảo tiền đang kẹt sổ tiết kiệm, biếu chú 3 triệu đỡ đần',
        costCash: 3_000_000,
        outcomes: [
          {
            text: 'Vừa giữ được đại cục tài chính vừa không mang tiếng cạn tàu ráo máng.',
            delta: { happiness: 4, smarts: 3, karma: 4 },
          },
        ],
      },
    ],
  },
  {
    id: 'debt_collector_knock',
    title: 'Áp lực nợ nần bủa vây',
    category: 'money',
    minAge: 20,
    maxAge: 70,
    requiresMaxCash: -5_000_000,
    prompt:
      'Tài khoản âm nặng khiến điện thoại rung liên hồi bởi tin nhắn nhắc nợ từ sáng tới khuya, tinh thần căng như dây đàn.',
    choices: [
      {
        id: 'negotiate_work_ot',
        label: 'Chủ động khoanh nợ và nhận thêm ca làm đêm cày trả dần',
        outcomes: [
          {
            text: 'Một năm vắt kiệt mồ hôi cày cuốc giúp bạn trả bớt được 25 triệu tiền nợ và lấy lại uy tín!',
            delta: { cash: 25_000_000, health: -6, stress: 8, karma: 6 },
          },
        ],
      },
      {
        id: 'ask_family_bailout',
        label: 'Muối mặt về xin gia đình hỗ trợ qua cơn bĩ cực',
        outcomes: [
          {
            text: 'Cha mẹ thở dài vét tiền tiết kiệm đỡ cho bạn 20 triệu kèm bài ca răn dạy nhớ đời.',
            delta: { cash: 20_000_000, happiness: -6 },
            relationshipTarget: 'parents',
            relationshipDelta: -10,
          },
        ],
      },
    ],
  },
  {
    id: 'found_taxi_wallet',
    title: 'Chiếc cặp da bỏ quên trên ghế sau Taxi',
    category: 'money',
    minAge: 18,
    maxAge: 75,
    prompt:
      'Bước lên xe taxi, bạn chạm phải chiếc cặp da của vị khách trước để quên. Mở hé ra thấy xấp tiền mặt 60 triệu cùng giấy tờ hộ chiếu khẩn.',
    choices: [
      {
        id: 'return_owner',
        label: 'Liên hệ số điện thoại trên danh thiếp trả tận tay khổ chủ',
        outcomes: [
          {
            text: 'Vị doanh nhân kịp chuyến bay quốc tế mừng rơi nước mắt, nhất quyết gửi tặng bạn 15 triệu cảm ơn và lên báo biểu dương Người tốt việc tốt!',
            delta: { cash: 15_000_000, karma: 22, happiness: 14, fame: 5 },
          },
        ],
      },
      {
        id: 'pocket_cash',
        label: 'Rút êm xấp tiền 60 triệu nhét vào túi áo khoác rồi xuống xe sớm',
        outcomes: [
          {
            weight: 2,
            text: 'Không ai chú ý, bạn ẵm trọn 60 triệu tiêu xài nhưng lương tâm cắn rứt.',
            delta: { cash: 60_000_000, karma: -25, happiness: 6 },
          },
          {
            weight: 1,
            text: 'Camera hành trình trên taxi ghi rõ mồn một! Công an triệu tập bạn về tội chiếm giữ tài sản trái phép!',
            delta: { karma: -20, happiness: -25 },
            prisonYears: 1,
            prisonReason: 'Chiếm giữ trái phép tài sản người khác đánh rơi',
          },
        ],
      },
    ],
  },

  // ======================== NỔI TIẾNG & SHOWBIZ ========================
  {
    id: 'shady_brand_sponsor',
    title: 'Hợp đồng quảng cáo 500 triệu đầy mùi kem trộn',
    category: 'fame',
    minAge: 18,
    maxAge: 65,
    requiresMinFame: 35,
    prompt:
      'Một nhãn hàng mỹ phẩm lạ hoắc đề nghị trả ngay 500 triệu chỉ cần bạn lên clip khen "Bôi 3 ngày trắng bật tông chữa bách bệnh".',
    choices: [
      {
        id: 'decline_sponsor',
        label: 'Từ chối thẳng thừng để bảo vệ uy tín với người hâm mộ',
        outcomes: [
          {
            text: 'Tháng sau nhãn hàng đó bị quản lý thị trường thu giữ! Cư dân mạng khen ngợi bạn là ngôi sao có tâm nhất showbiz!',
            delta: { fame: 14, karma: 15, happiness: 12 },
          },
        ],
      },
      {
        id: 'take_500m',
        label: 'Nhận 500 triệu quay clip luôn, tiền tươi thóc thật tính trước',
        outcomes: [
          {
            weight: 1,
            text: 'Tiền về tài khoản 500 triệu êm xuôi, clip trôi qua không quá ồn ào.',
            delta: { cash: 500_000_000, karma: -18, fame: -6 },
          },
          {
            weight: 2,
            text: 'Khán giả bóc trần chất lượng sản phẩm dởm! Bạn bị tẩy chay diện rộng và phạt hành chính 140 triệu vì quảng cáo sai sự thật!',
            delta: { cash: 360_000_000, fame: -28, happiness: -20, karma: -20, stress: 18 },
          },
        ],
      },
    ],
  },
  {
    id: 'viral_charity_trip',
    title: 'Chuyến thiện nguyện vùng cao mùa lũ',
    category: 'fame',
    minAge: 18,
    maxAge: 70,
    requiresMinFame: 30,
    prompt:
      'Mưa lũ miền núi gây thiệt hại nặng. Cộng đồng mạng đang dõi theo xem những người có sức ảnh hưởng như bạn sẽ hành động ra sao.',
    choices: [
      {
        id: 'donate_and_go',
        label: 'Tự bỏ túi 100 triệu mua nhu yếu phẩm trực tiếp lên vùng lũ trao tận tay',
        costCash: 100_000_000,
        outcomes: [
          {
            text: 'Hình ảnh bạn lội bùn phát quà giản dị lan tỏa khắp mạng xã hội, nhận về sự yêu mến chân thành của hàng triệu người!',
            delta: { fame: 18, karma: 25, happiness: 20, health: -2 },
          },
        ],
      },
      {
        id: 'quiet_transfer',
        label: 'Chuyển khoản 10 triệu qua Mặt trận Tổ quốc không phô trương',
        costCash: 10_000_000,
        outcomes: [
          {
            text: 'Tấm lòng thiết thực minh bạch khiến tâm hồn nhẹ nhõm an vui.',
            delta: { karma: 12, happiness: 8, fame: 4 },
          },
        ],
      },
    ],
  },

  // ======================== TRONG TÙ (PRISON EVENTS) ========================
  {
    id: 'prison_cell_boss',
    title: 'Luật ngầm trong buồng giam số 4',
    category: 'crime',
    minAge: 18,
    maxAge: 80,
    requiresInPrison: true,
    prompt:
      'Tay "đại bàng" xăm trổ đầy mình bước tới khay cơm của bạn, hất hàm đòi cống nộp miếng thịt kho tàu ngon nhất bữa chiều.',
    choices: [
      {
        id: 'stand_ground',
        label: 'Giữ chặt khay cơm nhìn thẳng mắt hắn không lùi một bước',
        outcomes: [
          {
            minHealth: 65,
            weight: 3,
            text: 'Thấy ánh mắt lỳ lợm không ngán va chạm của bạn, gã đại bàng gật gù nể mặt rồi quay đi không làm khó nữa!',
            delta: { happiness: 10, health: -3 },
          },
          {
            weight: 2,
            text: 'Xô xát nổ ra làm bạn bầm dập mình mẩy và bị quản giáo kỷ luật cảnh cáo.',
            delta: { health: -16, happiness: -12 },
          },
        ],
      },
      {
        id: 'share_smartly',
        label: 'Chia đôi miếng thịt kèm câu chuyện hài làm quen kết giao',
        outcomes: [
          {
            text: 'Tài ăn nói khéo léo giúp bạn biến thù thành bạn, những tháng ngày bóc lịch dễ thở hơn hẳn.',
            delta: { smarts: 3, happiness: 5 },
          },
        ],
      },
    ],
  },
  {
    id: 'prison_good_behavior',
    title: 'Đợt bình xét phạm nhân cải tạo xuất sắc',
    category: 'crime',
    minAge: 18,
    maxAge: 85,
    requiresInPrison: true,
    prompt:
      'Trại giam mở hội thi tay nghề mộc và đọc sách hướng thiện để xét hồ sơ đề nghị giảm án dịp lễ lớn.',
    choices: [
      {
        id: 'work_hard_prison',
        label: 'Nỗ lực lao động gương mẫu và viết bài thu hoạch sâu sắc',
        outcomes: [
          {
            text: 'Ban giám thị ghi nhận thái độ ăn năn tiến bộ, tâm trí bạn cũng bình tâm sáng suốt hơn.',
            delta: { karma: 12, smarts: 4, happiness: 8, stress: -6 },
          },
        ],
      },
      {
        id: 'slacking_prison',
        label: 'Nằm khểnh góc sân trại đếm kiến qua ngày',
        outcomes: [
          {
            text: 'Một năm tù túng trôi qua chậm chạp nặng nề.',
            delta: { happiness: -5 },
          },
        ],
      },
    ],
  },

  // ======================== TRUNG NIÊN & TUỔI GIÀ (45 - 105 TUỔI) ========================
  {
    id: 'health_check_warning',
    title: 'Tờ kết quả khám sức khỏe định kỳ',
    category: 'health',
    minAge: 38,
    maxAge: 78,
    prompt:
      'Bác sĩ nhìn tờ xét nghiệm máu của bạn rồi nghiêm giọng khuyên nên thay đổi lối sống ngay kẻo huyết áp và mỡ máu vượt ngưỡng an toàn.',
    choices: [
      {
        id: 'morning_jog_diet',
        label: 'Dậy 5h30 sáng chạy bộ công viên, cắt hẳn rượu bia đồ chiên rán',
        outcomes: [
          {
            text: 'Sau vài tháng kiên trì, cơ thể nhẹ nhõm săn chắc, tinh thần sảng khoái như trẻ lại chục tuổi!',
            delta: { health: 14, looks: 4, happiness: 8, stress: -10 },
          },
        ],
      },
      {
        id: 'ignore_yolo',
        label: 'Sống được mấy nỗi mà kiêng, chiều vẫn làm vài vại bia hơi vỉa hè!',
        outcomes: [
          {
            weight: 2,
            text: 'Vui mồm sảng khoái trước mắt nhưng cơ thể bắt đầu ì ạch mệt mỏi.',
            delta: { happiness: 6, health: -9 },
          },
          {
            weight: 1,
            text: 'Đầu óc choáng váng, bác sĩ chẩn đoán bạn chính thức mắc chứng Cao huyết áp!',
            delta: { health: -12, happiness: -8 },
            addIllnessId: 'hypertension',
          },
        ],
      },
    ],
  },
  {
    id: 'elderly_miracle_pill',
    title: 'Hội thảo tặng quà miễn phí cho người cao tuổi',
    category: 'money',
    minAge: 55,
    maxAge: 98,
    prompt:
      'Một đoàn áo blouse trắng về nhà văn hóa phường tặng chai dầu ăn miễn phí, sau đó gạ các cụ mua "Đông trùng hạ thảo Hoàng gia" giá 18 triệu/hộp.',
    choices: [
      {
        id: 'take_free_oil_leave',
        label: 'Nhận chai dầu ăn khuyến mãi rồi xách về nấu cơm, không mua bán gì hết!',
        outcomes: [
          {
            text: 'Các bà hàng xóm phục sát đất độ tỉnh đòn của bạn! Lãi nguyên chai dầu ăn!',
            delta: { happiness: 10, smarts: 3 },
          },
        ],
      },
      {
        id: 'warn_neighbors',
        label: 'Đứng lên vạch trần chiêu trò thổi giá thực phẩm chức năng báo Công an phường',
        outcomes: [
          {
            text: 'Nhóm bán hàng dỏm cuốn gói tháo chạy, cả tổ dân phố vỗ tay tôn bạn làm anh hùng khu phố!',
            delta: { karma: 15, happiness: 14, fame: 4 },
          },
        ],
      },
      {
        id: 'buy_miracle_box',
        label: 'Nghe bùi tai rút 18 triệu mua về uống bồi bổ',
        costCash: 18_000_000,
        outcomes: [
          {
            text: 'Con cháu tra mã vạch phát hiện toàn bột sắn dây đóng viên giá 80 nghìn! Tiếc đứt ruột!',
            delta: { happiness: -14, health: -1 },
          },
        ],
      },
    ],
  },
  {
    id: 'neighborhood_leader',
    title: 'Ứng cử Tổ trưởng Tổ dân phố',
    category: 'family',
    minAge: 56,
    maxAge: 85,
    prompt:
      'Bác Tổ trưởng cũ xin nghỉ vì tuổi cao, bà con lối xóm đồng loạt đề cử bạn đứng ra gánh vác việc chung khu phố.',
    choices: [
      {
        id: 'accept_leader',
        label: 'Nhận lời vác tù và hàng tổng, tổ chức phong trào văn nghệ thể thao rôm rả',
        outcomes: [
          {
            text: 'Khu phố văn minh sạch đẹp, đi tới đầu ngõ ai gặp cũng chào hỏi kính trọng!',
            delta: { happiness: 12, karma: 12, health: 4, cash: 3_600_000 },
          },
        ],
      },
      {
        id: 'decline_chess',
        label: 'Xin nhường người khác để rảnh rang đánh cờ tướng uống trà mạn',
        outcomes: [
          {
            text: 'Tuổi già thanh nhàn tự tại, sáng chăm cây cảnh chiều bình cờ thế.',
            delta: { happiness: 8, stress: -10 },
          },
        ],
      },
    ],
  },
  {
    id: 'early_inheritance_talk',
    title: 'Bữa cơm gia đình và câu chuyện chia gia sản',
    category: 'family',
    minAge: 60,
    maxAge: 98,
    requiresChild: true,
    requiresMinCash: 200_000_000,
    prompt:
      'Trong bữa giỗ họ, mấy đứa con bắt đầu bóng gió hỏi bạn định khi nào sang tên tài sản tiết kiệm trước để chúng làm vốn làm ăn.',
    choices: [
      {
        id: 'support_partly',
        label: 'Trích hỗ trợ các con 100 triệu khởi nghiệp, phần gốc giữ dưỡng già tự chủ',
        costCash: 100_000_000,
        outcomes: [
          {
            text: 'Quyết định sáng suốt! Các con phấn khởi biết ơn mà bạn vẫn nắm đằng chuôi an tâm tuổi già.',
            delta: { happiness: 12, karma: 10, smarts: 2 },
            relationshipTarget: 'all',
            relationshipDelta: 14,
          },
        ],
      },
      {
        id: 'keep_until_will',
        label: 'Tuyên bố dõng dạc: "Khi nào khuất núi di chúc mới mở, tự thân vận động đi!"',
        outcomes: [
          {
            text: 'Các con hơi chưng hửng nhưng nhờ vậy không ai ỷ lại, tự lo làm ăn đứng vững.',
            delta: { happiness: 4, smarts: 3 },
            relationshipTarget: 'all',
            relationshipDelta: -4,
          },
        ],
      },
    ],
  },

  // ======================== SỰ KIỆN ĐỜI SỐNG ĐA ĐỘ TUỔI ========================
  {
    id: 'stray_dog_rain',
    title: 'Chú cún ướt sũng trước hiên nhà',
    category: 'family',
    minAge: 10,
    maxAge: 80,
    prompt:
      'Một chú chó cỏ lông vàng ướt nhẹp đứng run cầm cập trước hiên nhà bạn, đôi mắt tròn xoe ngước nhìn đầy hy vọng.',
    choices: [
      {
        id: 'adopt_dog',
        label: 'Lau khô sấy ấm, mua đồ ăn nhận nuôi đặt tên là Vàng (tốn 1,5 triệu tiêm phòng)',
        costCash: 1_500_000,
        outcomes: [
          {
            text: 'Cậu Vàng trung thành quấn quýt mỗi khi bạn đi làm về, ngôi nhà ấm cúng hẳn lên!',
            delta: { happiness: 15, karma: 14, stress: -10, health: 3 },
          },
        ],
      },
      {
        id: 'feed_find_home',
        label: 'Cho ăn bát cơm thịt ấm bụng rồi đăng bài tìm chủ nuôi mát tay',
        outcomes: [
          {
            text: 'Chỉ hai tiếng sau một gia đình yêu thú cưng gần đó đã nhận bé về chăm sóc chu đáo.',
            delta: { happiness: 7, karma: 9 },
          },
        ],
      },
    ],
  },
  {
    id: 'viral_street_interview',
    title: 'Mic phỏng vấn dạo phố đi bộ',
    category: 'fame',
    minAge: 16,
    maxAge: 65,
    prompt:
      'Đang dạo phố đi bộ cuối tuần, một ekip TikTok triệu follow bất ngờ dí mic hỏi bạn: "Theo bạn bao nhiêu tiền một tháng mới đủ hạnh phúc?"',
    choices: [
      {
        id: 'witty_answer',
        label: 'Trả lời hài hước sâu sắc đúng chất đời thực',
        outcomes: [
          {
            text: 'Câu nói viral 3 triệu lượt xem chỉ sau một đêm! Ra đường có cả người nhận ra xin chụp ảnh!',
            delta: { fame: 12, happiness: 12 },
          },
        ],
      },
      {
        id: 'flex_wild',
        label: 'Nổ banh nóc "Tháng tiêu sương sương dăm trăm triệu chưa đủ!"',
        outcomes: [
          {
            text: 'Clip lên xu hướng nhưng toàn bình luận cà khịa châm chọc dưới phần comment.',
            delta: { fame: 8, happiness: -4, karma: -3 },
          },
        ],
      },
      {
        id: 'wave_decline',
        label: 'Xua tay cười lịch sự từ chối lên hình',
        outcomes: [
          {
            text: 'Giữ trọn sự bình yên riêng tư cuối tuần.',
            delta: { happiness: 3, stress: -3 },
          },
        ],
      },
    ],
  },
  {
    id: 'food_poisoning_street',
    title: 'Sập bẫy ốc vỉa hè lạ',
    category: 'health',
    minAge: 14,
    maxAge: 75,
    prompt:
      'Đêm khuya đói bụng, bạn tạt vào một quán hải sản vỉa hè mới mở giá rẻ bất ngờ nhưng mùi nước chấm hơi là lạ.',
    choices: [
      {
        id: 'eat_anyway',
        label: 'Đã ngồi xuống rồi thì chiến sạch đĩa ốc xào me luôn!',
        outcomes: [
          {
            weight: 1,
            text: 'Ngon bất ngờ mà bụng dạ trộm vía vẫn êm ru!',
            delta: { cash: -120_000, happiness: 7 },
          },
          {
            weight: 2,
            text: 'Ôm bụng chạy vào nhà vệ sinh suốt cả đêm, sáng ra người lả đi mất nước!',
            delta: { cash: -600_000, health: -10, happiness: -10 },
          },
        ],
      },
      {
        id: 'switch_pho',
        label: 'Cẩn tắc vô áy náy, trả tiền trà đá rồi sang quán Phở bò quen ăn chắc bụng',
        outcomes: [
          {
            text: 'Bát phở tái lăn nóng hổi ngon lành giúp bạn ngủ ngon tới sáng.',
            delta: { cash: -65_000, happiness: 5, health: 2 },
          },
        ],
      },
    ],
  },
  {
    id: 'lottery_dream_number',
    title: 'Giấc mơ con số kỳ lạ',
    category: 'money',
    minAge: 18,
    maxAge: 85,
    prompt:
      'Đêm qua bạn mơ thấy cụ rùa vàng hiện lên đọc dõng dạc một dãy 6 chữ số rõ mồn một. Sáng bước ra cửa gặp ngay cô bán vé số dạo mời đúng tờ có đuôi số ấy!',
    choices: [
      {
        id: 'buy_pair_tickets',
        label: 'Mua ủng hộ cô bán vé số 5 tờ (50.000₫) thử vận may trời cho',
        costCash: 50_000,
        outcomes: [
          {
            weight: 1,
            text: 'KHÔNG THỂ TIN NỔI!! Trúng giải Nhì 5 tờ tổng cộng 75 triệu đồng!! Cả xóm kéo sang xin vía!',
            delta: { cash: 75_000_000, happiness: 25 },
          },
          {
            weight: 4,
            text: 'Chiều dò lệch đúng 1 con số cuối, trúng giải Khuyến khích an ủi 300 nghìn đồng!',
            delta: { cash: 300_000, happiness: 6 },
          },
          {
            weight: 5,
            text: 'Trật lất toàn tập — hóa ra mơ nhiều do tối qua ăn hơi no thôi.',
            delta: { happiness: -1, karma: 3 },
          },
        ],
      },
      {
        id: 'no_superstition',
        label: 'Cười xòa bỏ qua, chỉ tin vào bàn tay lao động',
        outcomes: [
          {
            text: 'Tâm bất biến giữa dòng đời vạn biến.',
            delta: { smarts: 2 },
          },
        ],
      },
    ],
  },
  {
    id: 'badminton_tournament',
    title: 'Giải Cầu lông Phong trào Mở rộng',
    category: 'health',
    minAge: 16,
    maxAge: 62,
    prompt:
      'Câu lạc bộ thể thao phường tổ chức giải cầu lông đôi nam nữ cuối tuần, giải Nhất nhận cúp và 5 triệu đồng.',
    choices: [
      {
        id: 'join_smash',
        label: 'Xách vợt đăng ký thi đấu cống hiến những pha đập cầu cháy sân',
        outcomes: [
          {
            minHealth: 68,
            weight: 3,
            text: 'Thể lực sung mãn giúp đôi của bạn lội ngược dòng giành chức Vô địch kèm 5 triệu tiền thưởng!',
            delta: { cash: 5_000_000, health: 6, happiness: 14, stress: -8 },
          },
          {
            weight: 2,
            text: 'Dừng chân ở bán kết nhưng mồ hôi vã ra sảng khoái và có thêm hội bạn đánh cầu hàng tuần.',
            delta: { health: 5, happiness: 8, stress: -6 },
            addFriend: { occupation: 'Bạn CLB Cầu lông' },
          },
        ],
      },
      {
        id: 'cheer_sideline',
        label: 'Ra sân cổ vũ tiếp nước cho anh em vui vẻ',
        outcomes: [
          {
            text: 'Không khí thể thao rộn ràng cuối tuần làm đầu óc thư thái.',
            delta: { happiness: 4, stress: -4 },
          },
        ],
      },
    ],
  },
];
