// data.js

export const competencies = [
  { id: 'strategy', name: 'Tư duy chiến lược', icon: 'compass', color: 'from-blue-500 to-blue-700', progress: 0 },
  { id: 'team', name: 'Quản trị đội ngũ', icon: 'users', color: 'from-cyan-500 to-cyan-700', progress: 0 },
  { id: 'coaching', name: 'Coaching & Phát triển', icon: 'heart', color: 'from-indigo-500 to-indigo-700', progress: 0 },
  { id: 'risk', name: 'Quản trị rủi ro', icon: 'shield', color: 'from-emerald-600 to-emerald-800', progress: 0 },
  { id: 'change', name: 'Quản lý thay đổi', icon: 'refresh-cw', color: 'from-sky-500 to-sky-700', progress: 0 },
  { id: 'service', name: 'Dịch vụ khách hàng', icon: 'smile', color: 'from-teal-500 to-teal-700', progress: 0 },
  { id: 'ethics', name: 'Đạo đức & Tuân thủ', icon: 'scale', color: 'from-blue-700 to-indigo-900', progress: 0 }
];

export const badges = [
  { id: 'strategy_master', name: 'Nhà Chiến Lược', desc: 'Hoàn thành 10 tình huống Tư duy chiến lược', icon: 'compass', unlocked: false, requirement: { type: 'category', cat: 'strategy', count: 10 } },
  { id: 'team_master', name: 'Thống Lĩnh Đội Ngũ', desc: 'Hoàn thành 10 tình huống Quản trị đội ngũ', icon: 'users', unlocked: false, requirement: { type: 'category', cat: 'team', count: 10 } },
  { id: 'coaching_master', name: 'Người Truyền Lửa', desc: 'Hoàn thành 10 tình huống Coaching & Phát triển', icon: 'heart', unlocked: false, requirement: { type: 'category', cat: 'coaching', count: 10 } },
  { id: 'risk_master', name: 'Lá Chắn Rủi Ro', desc: 'Hoàn thành 10 tình huống Quản trị rủi ro', icon: 'shield', unlocked: false, requirement: { type: 'category', cat: 'risk', count: 10 } },
  { id: 'change_master', name: 'Thuyền Trưởng Đổi Mới', desc: 'Hoàn thành 10 tình huống Quản lý thay đổi', icon: 'refresh-cw', unlocked: false, requirement: { type: 'category', cat: 'change', count: 10 } },
  { id: 'service_master', name: 'Đại Sứ Dịch Vụ', desc: 'Hoàn thành 10 tình huống Dịch vụ khách hàng', icon: 'smile', unlocked: false, requirement: { type: 'category', cat: 'service', count: 10 } },
  { id: 'ethics_master', name: 'Biểu Tượng Tuân Thủ', desc: 'Hoàn thành 10 tình huống Đạo đức & Tuân thủ', icon: 'scale', unlocked: false, requirement: { type: 'category', cat: 'ethics', count: 10 } },
  { id: 'streak_7', name: 'Chuỗi 7 Ngày', desc: 'Học liên tục 7 ngày', icon: 'flame', unlocked: false, requirement: { type: 'streak', days: 7 } },
  { id: 'streak_15', name: 'Kỷ Luật Vàng', desc: 'Học liên tục 15 ngày', icon: 'flame', unlocked: false, requirement: { type: 'streak', days: 15 } },
  { id: 'xp_5000', name: 'Lãnh Đạo Tinh Hoa', desc: 'Tích lũy đạt 5,000 XP', icon: 'zap', unlocked: false, requirement: { type: 'xp', value: 5000 } },
  { id: 'perfect_10', name: 'Bách Phát Bách Trúng', desc: 'Trả lời đúng điểm tối đa 10 câu liên tiếp', icon: 'award', unlocked: false, requirement: { type: 'perfect_streak', count: 10 } },
  { id: 'double_master', name: 'Chiến Thần Nhân Đôi', desc: 'Sử dụng thành công Nhân đôi điểm 5 lần', icon: 'trending-up', unlocked: false, requirement: { type: 'double_count', count: 5 } },
  { id: 'lifeline_user', name: 'Tối Ưu Nguồn Lực', desc: 'Sử dụng trợ giúp 50:50 lần đầu tiên', icon: 'help-circle', unlocked: false, requirement: { type: 'lifeline_use', count: 1 } },
  { id: 'top_3', name: 'Vinh Quang Chi Nhánh', desc: 'Lọt vào Top 3 bảng xếp hạng tháng', icon: 'trophy', unlocked: false, requirement: { type: 'rank', maxRank: 3 } },
  { id: 'completion_all', name: 'Lãnh Đạo Toàn Diện', desc: 'Giải quyết toàn bộ 70 tình huống', icon: 'crown', unlocked: false, requirement: { type: 'complete_all', count: 70 } }
];

export const initialLeaderboard = [
  { name: 'Trần Minh Đức', title: 'GĐ Chi nhánh Hoàn Kiếm', xp: 4200, level: 'Senior Leader' },
  { name: 'Lê Thị Hương', title: 'TP Tín dụng - CN Đống Đa', xp: 3800, level: 'Senior Leader' },
  { name: 'Phạm Văn Hải', title: 'GĐ Chi nhánh Cầu Giấy', xp: 3500, level: 'Leader Lv.4' },
  { name: 'Hoàng Thị Mai', title: 'TP Dịch vụ - CN Ba Đình', xp: 2900, level: 'Leader Lv.3' },
  { name: 'Nguyễn Thành', title: 'TP Kinh doanh - CN Thanh Xuân', xp: 2450, level: 'Leader Lv.3', isUser: true },
  { name: 'Vũ Đức Anh', title: 'PGĐ Chi nhánh Hai Bà Trưng', xp: 2300, level: 'Leader Lv.3' },
  { name: 'Đỗ Thị Lan', title: 'TP QHKH - CN Tây Hồ', xp: 2100, level: 'Leader Lv.2' },
  { name: 'Bùi Quang Huy', title: 'TP Vận hành - CN Long Biên', xp: 1950, level: 'Leader Lv.2' }
];

export const scenarios = {
  strategy: [
    {
      title: "Chuyển đổi số chi nhánh lớn tuổi",
      desc: "Hội sở giao chỉ tiêu giảm 30% giao dịch quầy trong 6 tháng bằng cách hướng dẫn khách hàng sang App. Tuy nhiên, 60% khách hàng tại chi nhánh bạn là người lớn tuổi, rất ngại dùng công nghệ và chỉ thích đến quầy đổi sổ hay gửi tiết kiệm.",
      options: [
        { text: "Cương quyết từ chối giao dịch tại quầy đối với các dịch vụ đã có trên App để ép khách dùng.", score: 0, feedback: "Cách làm cực đoan này sẽ khiến khách hàng lớn tuổi tức giận, rời bỏ ngân hàng và làm giảm uy tín chi nhánh nghiêm trọng." },
        { text: "Đăng ký hoãn triển khai chỉ tiêu lên Hội sở, nêu lý do chi nhánh có đặc thù khách hàng lớn tuổi.", score: 30, feedback: "Mặc dù phản ánh thực tế, nhưng việc từ chối thay đổi thể hiện sự thụ động, không đóng góp vào chiến lược chung của ngân hàng." },
        { text: "Bố trí khu trải nghiệm số tại sảnh, đào tạo GDV kiêm nhiệm hướng dẫn từng bước và tặng quà khuyến khích.", score: 100, feedback: "Lãnh đạo xuất sắc! Vừa đảm bảo lộ trình số hóa của Hội sở vừa tôn trọng và đồng hành hỗ trợ phân khúc khách hàng đặc thù." },
        { text: "Chỉ tập trung lôi kéo khách hàng trẻ tuổi để bù chỉ tiêu, bỏ mặc nhóm khách hàng lớn tuổi.", score: 50, feedback: "Đáp ứng chỉ số nhanh nhưng gây lãng phí và bỏ quên 60% lượng khách hàng hiện hữu của chi nhánh." }
      ]
    },
    {
      title: "Cạnh tranh lãi suất huy động",
      desc: "Một ngân hàng đối thủ đối diện chi nhánh tung chương trình lãi suất huy động cao hơn 0.5% kèm quà tặng lớn. Nhiều khách hàng lớn có sổ tiết kiệm chuẩn bị đáo hạn tại chi nhánh bạn đang phân vân muốn rút tiền chuyển sang đó.",
      options: [
        { text: "Tự ý duyệt chi lãi suất ngoài vượt trần quy định của chi nhánh để giữ chân khách bằng mọi giá.", score: 0, feedback: "Vi phạm quy định trần lãi suất của Ngân hàng Nhà nước và chính sách tài chính của ngân hàng, gây rủi ro pháp lý cao." },
        { text: "Thuyết phục khách bằng chất lượng dịch vụ chuyên biệt, cung cấp gói combo gia đình và tư vấn đầu tư an toàn.", score: 100, feedback: "Rất giỏi! Cạnh tranh bằng giá trị dịch vụ gia tăng và sự tin cậy bền vững thay vì chạy đua lãi suất gây tổn hại biên lợi nhuận." },
        { text: "Đành chấp nhận cho khách rút vì ngân hàng mình không có cơ chế tăng lãi suất linh hoạt.", score: 30, feedback: "Thiếu chủ động và kỹ năng đàm phán, dễ dàng đầu hàng trước áp lực cạnh tranh của đối thủ." },
        { text: "Đề xuất Hội sở cấp cơ chế đặc thù tăng lãi suất cho riêng chi nhánh của mình.", score: 60, feedback: "Đề xuất hợp lý nhưng tốn thời gian phê duyệt và không giải quyết được vấn đề tức thời trước mắt." }
      ]
    },
    {
      title: "Mở rộng phân khúc tín dụng SME",
      desc: "Hội sở định hướng chi nhánh mở rộng cho vay doanh nghiệp vừa và nhỏ (SME) trong lĩnh vực nông nghiệp công nghệ cao. Đây là mảng mới, chi nhánh chưa có kinh nghiệm thẩm định và lo ngại nợ xấu phát sinh.",
      options: [
        { text: "Từ chối tiếp nhận hồ sơ phân khúc này để bảo vệ chỉ tiêu nợ xấu của chi nhánh.", score: 20, feedback: "An toàn nhưng đi ngược lại định hướng chiến lược mở rộng thị phần của ngân hàng." },
        { text: "Thành lập tổ chuyên trách, hợp tác với chuyên gia nông nghiệp và xây dựng cẩm nang thẩm định riêng.", score: 100, feedback: "Tuyệt vời! Chủ động nghiên cứu thị trường, quản trị rủi ro bằng kiến thức chuyên sâu và chuẩn bị năng lực cho đội ngũ." },
        { text: "Chỉ duyệt vay cho các doanh nghiệp có tài sản thế chấp là bất động sản nội đô trị giá gấp 3 lần khoản vay.", score: 60, feedback: "Giảm thiểu rủi ro tài sản nhưng làm hạn chế khả năng tiếp cận vốn của các dự án thực sự hiệu quả." },
        { text: "Cho vay ồ ạt để nhanh chóng đạt chỉ tiêu doanh số giải ngân mà không cần thẩm định kỹ.", score: 0, feedback: "Gây nguy hiểm lớn cho hệ thống tín dụng của chi nhánh khi giải ngân vào lĩnh vực chưa am hiểu mà thiếu kiểm soát." }
      ]
    },
    {
      title: "Tối ưu hóa mạng lưới phòng giao dịch",
      desc: "Một phòng giao dịch (PGD) trực thuộc chi nhánh hoạt động thua lỗ liên tiếp 2 năm do vị trí không còn thuận lợi. Bạn cần đưa ra quyết định chiến lược cho PGD này.",
      options: [
        { text: "Tiếp tục duy trì hoạt động và bù lỗ từ các PGD khác để giữ nguyên quy mô chi nhánh.", score: 40, feedback: "Gây lãng phí tài nguyên và kéo giảm hiệu quả hoạt động chung của toàn chi nhánh." },
        { text: "Đóng cửa lập tức PGD mà không cần truyền thông trước để tiết kiệm chi phí vận hành ngay.", score: 20, feedback: "Gây sốc cho khách hàng hiện tại và nhân viên, tạo dư luận tiêu cực tại địa bàn." },
        { text: "Đề xuất di dời sang địa bàn mới tiềm năng hơn, kết hợp số hóa tối giản nhân sự và chuyển đổi mô hình PGD tinh gọn.", score: 100, feedback: "Tư duy chiến lược sắc bén! Tái cơ cấu để tăng hiệu quả đầu tư thay vì cắt giảm tiêu cực hoặc chịu đựng thua lỗ." },
        { text: "Yêu cầu Giám đốc PGD đó tự chịu trách nhiệm cắt giảm lương nhân viên để tự cân đối thu chi.", score: 0, feedback: "Thiếu trách nhiệm lãnh đạo, đẩy khó khăn cho cấp dưới và dễ làm tan rã đội ngũ." }
      ]
    },
    {
      title: "Phát triển gói sản phẩm liên kết",
      desc: "Bộ phận sản phẩm đề xuất gói vay mua ô tô lãi suất cực thấp nhưng yêu cầu khách hàng phải cam kết mua kèm gói bảo hiểm nhân thọ giá trị lớn. Nhân viên phản ánh khách hàng phản đối mạnh mẽ chính sách ép mua kèm này.",
      options: [
        { text: "Yêu cầu nhân viên ép buộc bằng cách trì hoãn giải ngân nếu khách hàng không mua bảo hiểm.", score: 0, feedback: "Vi phạm nghiêm trọng quy định của Ngân hàng Nhà nước và hủy hoại trải nghiệm khách hàng." },
        { text: "Thiết kế cơ chế ưu đãi bậc thang: Khách mua bảo hiểm được giảm thêm lãi suất, khách không mua vẫn được vay lãi suất chuẩn.", score: 100, feedback: "Xuất sắc! Mang lại quyền lựa chọn minh bạch cho khách hàng, tối ưu lợi ích chéo thông qua khuyến khích thay vì ép buộc." },
        { text: "Bỏ hoàn toàn việc bán bảo hiểm kèm theo để chiều lòng khách hàng và nhân viên.", score: 40, feedback: "Không đạt mục tiêu tăng doanh thu phí dịch vụ phi tín dụng - một chỉ tiêu chiến lược quan trọng của ngân hàng hiện đại." },
        { text: "Yêu cầu nhân viên âm thầm cộng phí bảo hiểm vào tổng khoản vay mà không giải thích rõ với khách.", score: 10, feedback: "Thiếu minh bạch, vi phạm đạo đức kinh doanh nghiêm trọng và có rủi ro khiếu kiện pháp lý cao." }
      ]
    },
    {
      title: "Chiến dịch huy động vốn cuối năm",
      desc: "Cuối năm, chi nhánh còn thiếu 15% chỉ tiêu huy động vốn. Các chi nhánh khác đang cạnh tranh khốc liệt. Nguồn ngân sách chi nhánh còn rất hạn chế.",
      options: [
        { text: "Vượt thẩm quyền tự duyệt tặng thêm tiền mặt trực tiếp cho khách hàng gửi tiền lớn mà không hoạch định ngân sách.", score: 20, feedback: "Rủi ro kiểm toán nội bộ và làm tăng chi phí huy động vốn của chi nhánh vượt mức cho phép." },
        { text: "Liên kết với các doanh nghiệp trả lương qua thẻ tại chi nhánh, tung gói ưu đãi gửi tiết kiệm tích lũy tự động từ lương.", score: 100, feedback: "Tầm nhìn chiến lược tốt! Khai thác tối đa tệp khách hàng bán lẻ sẵn có từ nguồn tiền gửi giá rẻ (CASA) có tính ổn định cao." },
        { text: "Tuyên bố với Hội sở chi nhánh không thể hoàn thành chỉ tiêu vì thị trường bão hòa.", score: 30, feedback: "Thể hiện thái độ đầu hàng, thiếu nỗ lực tìm kiếm giải pháp sáng tạo trong giai đoạn nước rút." },
        { text: "Yêu cầu toàn bộ nhân viên chi nhánh, kể cả bộ phận hỗ trợ, tự bỏ tiền túi gửi tiết kiệm để chạy chỉ tiêu.", score: 0, feedback: "Tạo áp lực phi lý, gây ức chế cực độ cho nhân sự và dẫn đến chỉ số ảo vô giá trị." }
      ]
    },
    {
      title: "Ứng phó khủng hoảng truyền thông ngành",
      desc: "Một ngân hàng khác trong hệ thống gặp tin đồn thất thiệt dẫn đến việc người dân xếp hàng rút tiền hàng loạt. Tại chi nhánh bạn, một số khách hàng hoang mang cũng bắt đầu đến rút tiền gửi trước hạn.",
      options: [
        { text: "Đóng cửa chi nhánh tạm thời hoặc hạn chế số lượng khách vào sảnh để tránh cảnh ùn tắc.", score: 10, feedback: "Cách xử lý tệ nhất. Sẽ làm tăng sự hoảng loạn và nghi ngờ của khách hàng đối với ngân hàng của bạn." },
        { text: "Chỉ đạo GDV chi trả đầy đủ, nhanh chóng, đồng thời chuẩn bị nguồn tiền mặt dồi dào và chủ động thông tin về tính thanh khoản an toàn.", score: 100, feedback: "Rất bản lĩnh! Khủng hoảng niềm tin cần được dập tắt bằng sự minh bạch, chuyên nghiệp và chuẩn bị thanh khoản vững chắc." },
        { text: "Giải thích dài dòng về tình hình tài chính của ngân hàng khác để chứng minh mình vô can.", score: 50, feedback: "Ít hiệu quả vì khách hàng lúc này chỉ quan tâm đến sự an toàn đối với đồng tiền xương máu của họ." },
        { text: "Thuyết phục khách hàng ký cam kết không rút tiền trước hạn nếu không sẽ bị phạt nặng.", score: 20, feedback: "Tạo tâm lý bị ép buộc và làm trầm trọng thêm sự thiếu tin tưởng của khách hàng vào hệ thống." }
      ]
    },
    {
      title: "Tối ưu hóa danh mục cho vay",
      desc: "Thị trường bất động sản đóng băng, nguy cơ nợ xấu từ các khoản vay mua nhà tăng cao. Chi nhánh cần điều chỉnh danh mục cho vay để bảo đảm tăng trưởng an toàn.",
      options: [
        { text: "Dừng toàn bộ mọi hoạt động cho vay tín dụng để bảo đảm nợ xấu bằng không.", score: 30, feedback: "Đóng băng hoạt động kinh doanh, làm suy giảm doanh thu nghiêm trọng và không đạt các chỉ tiêu tăng trưởng." },
        { text: "Dịch chuyển trọng tâm sang cho vay sản xuất tiêu dùng nhỏ lẻ và các doanh nghiệp xuất khẩu có dòng tiền ngoại tệ ổn định.", score: 100, feedback: "Chính xác! Đa dạng hóa danh mục vay, dịch chuyển dòng vốn vào các lĩnh vực sản xuất thực tế có rủi ro thấp hơn." },
        { text: "Tiếp tục đẩy mạnh cho vay bất động sản vì biên lợi nhuận mảng này vẫn là cao nhất.", score: 40, feedback: "Chạy theo lợi nhuận ngắn hạn bất chấp rủi ro hệ thống đang hiển hiện có thể dẫn đến hậu quả nghiêm trọng." },
        { text: "Hạ chuẩn điều kiện cho vay bất động sản để giúp các chủ đầu tư giải phóng hàng và trả nợ ngân hàng.", score: 0, feedback: "Cực kỳ nguy hiểm. Sử dụng tín dụng xấu để cứu nợ xấu sẽ dẫn đến nguy cơ đổ vỡ dây chuyền." }
      ]
    },
    {
      title: "Định hướng dịch vụ số doanh nghiệp",
      desc: "Tỷ lệ sử dụng Internet Banking của khách hàng doanh nghiệp tại chi nhánh chỉ đạt 20%. Doanh nghiệp vẫn mang chứng từ giấy đến quầy đóng dấu xác nhận, gây quá tải cho GDV và kiểm soát viên.",
      options: [
        { text: "Thu phí thật cao đối với giao dịch tại quầy để ép doanh nghiệp chuyển sang kênh số.", score: 30, feedback: "Gây bất mãn lớn cho khách hàng tổ chức, họ có thể dễ dàng chuyển tài khoản sang ngân hàng khác phục vụ tốt hơn." },
        { text: "Tổ chức hội thảo khách hàng doanh nghiệp, hỗ trợ cài đặt tận nơi, miễn phí chuyển tiền 1 năm trên kênh số và hướng dẫn tính năng phê duyệt đa tầng.", score: 100, feedback: "Tuyệt vời! Giải quyết gốc rễ vấn đề bằng cách tháo gỡ rào cản kỹ thuật, gia tăng lợi ích tài chính và hướng dẫn tận tình." },
        { text: "Kêu ca với Hội sở rằng hệ thống App quá khó dùng nên khách hàng không muốn chuyển đổi.", score: 50, feedback: "Nêu vấn đề nhưng thiếu sự chủ động thúc đẩy các giải pháp thuộc thẩm quyền chi nhánh." },
        { text: "Yêu cầu GDV tự điền và ký thay chứng từ của khách hàng trên hệ thống số để nâng chỉ tiêu ảo.", score: 0, feedback: "Hành vi gian lận hồ sơ và chữ ký, vi phạm quy định tuân thủ nghiêm ngặt của ngành ngân hàng." }
      ]
    },
    {
      title: "Quản lý ngân sách Marketing chi nhánh",
      desc: "Hội sở cắt giảm 50% ngân sách marketing của chi nhánh cho năm tới. Bạn cần phân bổ nguồn ngân sách ít ỏi còn lại thế nào để đảm bảo hiệu quả thu hút khách hàng mới.",
      options: [
        { text: "Cắt bỏ toàn bộ hoạt động chăm sóc các khách hàng VIP hiện tại để dồn tiền chạy quảng cáo tờ rơi tìm khách mới.", score: 30, feedback: "Sai lầm. Chi phí giữ chân khách hàng cũ luôn thấp hơn thu hút khách mới, đặc biệt là tệp khách hàng VIP mang lại 80% lợi nhuận." },
        { text: "Đầu tư vào Digital Marketing định hướng khu vực, kết hợp với các chương trình Referral (khách hàng giới thiệu khách hàng) tặng quà thiết thực.", score: 100, feedback: "Tư duy tối ưu hóa xuất sắc! Sử dụng ngân sách thông minh thông qua các kênh hiệu quả cao, chi phí thấp và tận dụng tệp khách hàng trung thành." },
        { text: "Yêu cầu nhân viên tự bỏ tiền túi làm các chương trình khuyến mại thu hút khách.", score: 0, feedback: "Đẩy chi phí kinh doanh lên vai nhân sự, phá hủy động lực làm việc và lòng trung thành của nhân viên." },
        { text: "Duy trì các biển hiệu quảng cáo tấm lớn ngoài trời đắt đỏ và cắt giảm ngân sách đào tạo dịch vụ của nhân viên.", score: 40, feedback: "Tập trung vào hình thức bên ngoài thay vì cốt lõi chất lượng dịch vụ bên trong - yếu tố quyết định sự gắn bó của khách hàng." }
      ]
    }
  ],
  team: [
    {
      title: "Xung đột phân chia KPI",
      desc: "Hai trưởng nhóm bán hàng tại chi nhánh mâu thuẫn gay gắt vì tranh chấp một khách hàng lớn mới chuyển địa bàn. Cả hai đều đe dọa sẽ xin nghỉ việc nếu không được giao trọn quyền chăm sóc khách hàng này.",
      options: [
        { text: "Giao khách hàng cho người có thâm niên lâu hơn để tránh tranh cãi.", score: 40, feedback: "Cảm tính và thiếu công bằng đối với năng lực thực tế, dễ gây ức chế cho nhân sự trẻ năng động." },
        { text: "Tự mình đứng ra trực tiếp xử lý tài khoản khách hàng đó và không chia hoa hồng cho ai.", score: 30, feedback: "Lãnh đạo ôm việc và triệt tiêu động lực làm việc của cấp dưới thay vì giải quyết xung đột." },
        { text: "Tổ chức họp thảo luận minh bạch, phân chia quyền lợi theo cơ chế đồng quản lý (Co-management) và chia tỷ lệ KPI đóng góp rõ ràng.", score: 100, feedback: "Hòa giải tuyệt vời! Xây dựng cơ chế hợp tác chia sẻ lợi ích rõ ràng, chuyển thế đối đầu thành đồng hành cùng phát triển." },
        { text: "Kỷ luật cảnh cáo cả hai trưởng nhóm vì gây mất đoàn kết nội bộ ảnh hưởng hiệu suất.", score: 20, feedback: "Phương pháp hành chính cứng nhắc, không giải quyết được gốc rễ xung đột và có nguy cơ mất cả hai nhân sự giỏi." }
      ]
    },
    {
      title: "Ngôi sao có thái độ tiêu cực",
      desc: "Một chuyên viên RM (Quan hệ khách hàng) đóng góp tới 30% doanh số cho vay của phòng. Tuy nhiên, nhân sự này thường xuyên đi muộn, không tham gia các cuộc họp chung và có thái độ coi thường các đồng nghiệp khác.",
      options: [
        { text: "Bỏ qua mọi hành vi lệch chuẩn vì đóng góp doanh số quá lớn của nhân sự này.", score: 20, feedback: "Tạo tiền lệ xấu, dung túng cho thái độ vô kỷ luật và phá hỏng văn hóa làm việc nhóm của chi nhánh." },
        { text: "Họp riêng, ghi nhận đóng góp nhưng khẳng định tính tôn nghiêm của nội quy, giao vai trò kèm cặp nhân sự mới để hướng họ vào hoạt động tập thể.", score: 100, feedback: "Lãnh đạo khéo léo! Vừa giữ chân được nhân tài vừa thiết lập giới hạn hành vi rõ ràng, chuyển năng lượng tiêu cực thành trách nhiệm dẫn dắt." },
        { text: "Kỷ luật công khai trước toàn chi nhánh để làm gương ngay lập tức.", score: 50, feedback: "Có thể giải quyết vấn đề kỷ luật trước mắt nhưng dễ khiến nhân sự cốt cán tự ái và chuyển sang ngân hàng đối thủ." },
        { text: "Âm thầm chuyển dần tệp khách hàng của nhân sự này sang cho người khác rồi sa thải.", score: 30, feedback: "Cách làm thiếu minh bạch, gây hoang mang trong nội bộ chi nhánh và có thể làm mất tệp khách hàng lớn." }
      ]
    },
    {
      title: "Khủng hoảng quá tải KPIs cuối năm",
      desc: "Thời điểm nước rút cuối năm, áp lực chỉ tiêu đè nặng khiến nhân viên chi nhánh căng thẳng tột độ. Không khí làm việc ngột ngạt, hiệu suất giảm sút và đã có 3 nhân sự nộp đơn xin nghỉ việc.",
      options: [
        { text: "Yêu cầu rút đơn và đe dọa sẽ ghi nhận đánh giá xấu trong hồ sơ nhân sự nếu tự ý nghỉ việc lúc này.", score: 10, feedback: "Gây áp lực tiêu cực, làm gia tăng sự phẫn nộ và đẩy nhân sự vào thế đối đầu." },
        { text: "Tổ chức đối thoại mở, rà soát phân bổ lại chỉ tiêu hợp lý, hỗ trợ gỡ khó các hồ sơ tắc nghẽn và tổ chức hoạt động giải tỏa stress ngắn.", score: 100, feedback: "Thấu hiểu và đồng hành! Lãnh đạo xuất sắc biết đứng ra chia sẻ áp lực, giải quyết điểm nghẽn công việc và sốc lại tinh thần đồng đội." },
        { text: "Chấp nhận cho nghỉ việc ngay và tuyển nhân sự thay thế để chạy chỉ tiêu tiếp.", score: 40, feedback: "Tuyển dụng mới cuối năm cực kỳ khó khăn và nhân sự mới không thể hòa nhập chạy KPIs ngay được." },
        { text: "Tổ chức các buổi nhậu nhẹt thâu đêm để nhân viên quên đi áp lực công việc.", score: 20, feedback: "Giải pháp tạm thời không giải quyết được khối lượng công việc quá tải và còn ảnh hưởng sức khỏe nhân viên." }
      ]
    },
    {
      title: "Đội ngũ chia rẽ khi có Sếp mới",
      desc: "Bạn vừa được bổ nhiệm làm Giám đốc chi nhánh từ nơi khác chuyển về. Đội ngũ nhân sự cũ có tâm lý đề phòng, chia bè phái và ngấm ngầm chống đối các quyết định của bạn.",
      options: [
        { text: "Đưa ngay ê-kíp thân cận từ chi nhánh cũ về thay thế các vị trí chủ chốt tại chi nhánh mới.", score: 20, feedback: "Làm gia tăng xung đột bè phái và khiến toàn bộ nhân sự cũ mất niềm tin, chống đối mạnh mẽ hơn." },
        { text: "Lắng nghe qua các buổi gặp riêng, tôn trọng thành quả lịch sử, cải tiến dần quy trình dựa trên phản hồi của họ và công bằng trong đánh giá.", score: 100, feedback: "Chính xác! Lãnh đạo mới cần khiêm tốn học hỏi, xây dựng lòng tin bằng sự công tâm và thấu hiểu trước khi tiến hành cải tổ." },
        { text: "Tổ chức cuộc họp tuyên bố quyền lực tối cao của bạn và đe dọa sa thải những ai không phục tùng.", score: 10, feedback: "Tạo bầu không khí sợ hãi, phá vỡ mọi cơ hội xây dựng lòng tin và sự đồng thuận lâu dài." },
        { text: "Không làm gì cả, chờ thời gian trôi qua để mọi người tự quen với sự hiện diện của bạn.", score: 40, feedback: "Thiếu chủ động, kéo dài tình trạng trì trệ và làm mất đi thời gian vàng để tối ưu hóa chi nhánh." }
      ]
    },
    {
      title: "Nhân viên cũ đùn đẩy việc cho lính mới",
      desc: "Nhiều chuyên viên tín dụng lâu năm có xu hướng đẩy các hồ sơ vay nhỏ lẻ, thủ tục phức tạp hoặc các khách hàng khó tính cho các nhân sự mới vào thử việc, giữ lại những mối dễ làm cho mình.",
      options: [
        { text: "Mặc kệ vì coi đó là 'luật bất thành văn' để thử thách lính mới thích nghi.", score: 30, feedback: "Dung túng cho sự bất công, dễ khiến nhân sự mới nản lòng và nghỉ việc sớm." },
        { text: "Thiết lập quy chế phân bổ hồ sơ tự động hoặc xoay vòng, kèm theo cơ chế thưởng KPI theo độ khó của hồ sơ.", score: 100, feedback: "Rất công bằng và khoa học! Quản trị đội ngũ hiệu quả bằng hệ thống chính sách rõ ràng thay vì để tự phát cảm tính." },
        { text: "Phê bình gay gắt các nhân sự cũ trong cuộc họp giao ban tuần.", score: 50, feedback: "Tạo không khí căng thẳng nhưng không giải quyết triệt để nếu không có quy chế phân công cụ thể." },
        { text: "Yêu cầu lính mới tự thỏa thuận và thương lượng với các anh chị đi trước.", score: 20, feedback: "Trốn tránh trách nhiệm quản lý, đẩy nhân sự yếu thế vào tình cảnh khó khăn." }
      ]
    },
    {
      title: "Bán chéo Bancassurance bị phản đối",
      desc: "Hội sở giao chỉ tiêu doanh số bảo hiểm nhân thọ (Bancassurance) rất cao cho phòng giao dịch của bạn. Nhân sự phản ứng dữ dội vì cho rằng chuyên môn của họ là nghiệp vụ ngân hàng chứ không phải bán bảo hiểm.",
      options: [
        { text: "Áp chỉ tiêu bảo hiểm vào đánh giá hoàn thành nhiệm vụ bắt buộc, ai không đạt sẽ bị cắt thưởng lương.", score: 40, feedback: "Tạo áp lực cứng nhắc gây ức chế và đối phó, nhân viên có thể ép khách mua làm ảnh hưởng uy tín." },
        { text: "Mời chuyên gia bảo hiểm đào tạo kỹ năng tư vấn khéo léo, chia sẻ câu chuyện thành công và xây dựng cơ chế thưởng nóng trực tiếp hấp dẫn.", score: 100, feedback: "Động viên tuyệt vời! Giải quyết nút thắt về năng lực bán hàng đồng thời kích thích động lực bằng phần thưởng xứng đáng." },
        { text: "Báo cáo Hội sở xin miễn chỉ tiêu bảo hiểm cho phòng giao dịch của mình.", score: 20, feedback: "Thiếu nhạy bén với mục tiêu chiến lược phi tín dụng chung của toàn hệ thống ngân hàng." },
        { text: "Yêu cầu nhân viên tự bỏ tiền túi mua bảo hiểm cho người nhà để đối phó tạm thời.", score: 0, feedback: "Hành vi sai trái nghiêm trọng, gây kiệt quệ tài chính và niềm tin của nhân sự đối với tổ chức." }
      ]
    },
    {
      title: "Lựa chọn nhân sự thăng chức",
      desc: "Bạn cần bổ nhiệm một vị trí Trưởng nhóm Kiểm soát sau khi Trưởng nhóm cũ chuyển đi. Có hai ứng viên: A giỏi nghiệp vụ chuyên môn hàng đầu nhưng tính cách cô độc; B nghiệp vụ khá nhưng cực kỳ khéo léo, kết nối đội ngũ tốt.",
      options: [
        { text: "Chọn ứng viên A vì kiểm soát viên chỉ cần chuyên môn giỏi, không cần quản lý con người.", score: 50, feedback: "Chưa toàn diện. Vị trí trưởng nhóm đòi hỏi năng lực dẫn dắt và điều phối công việc của cả đội ngũ." },
        { text: "Chọn ứng viên B vì khả năng gắn kết đội ngũ là quan trọng nhất đối với một lãnh đạo cấp trung.", score: 100, feedback: "Sáng suốt! Lãnh đạo cần năng lực EQ và quản trị con người. Nghiệp vụ chuyên môn của B có thể tiếp tục bồi dưỡng." },
        { text: "Không chọn ai, tuyển dụng một nhân sự hoàn toàn mới từ bên ngoài về.", score: 40, feedback: "Lãng phí cơ hội thăng tiến nội bộ và có thể làm giảm động lực phấn đấu của nhân sự hiện tại." },
        { text: "Tổ chức bỏ phiếu kín toàn chi nhánh để số đông tự quyết định người lên làm sếp.", score: 30, feedback: "Trốn tránh trách nhiệm đánh giá của người đứng đầu, dễ biến việc bổ nhiệm thành cuộc chạy đua lấy lòng." }
      ]
    },
    {
      title: "Xử lý tin đồn thất thiệt",
      desc: "Trong chi nhánh xuất hiện tin đồn ác ý rằng một nữ nhân viên thăng tiến nhanh là do có quan hệ bất chính với Giám đốc vùng. Tin đồn lan truyền âm ỉ gây mất đoàn kết nội bộ nghiêm trọng.",
      options: [
        { text: "Bỏ qua tin đồn vì cho rằng 'thanh giả tự thanh', không cần quan tâm chuyện tầm phào.", score: 30, feedback: "Sự im lặng của quản lý có thể được hiểu là ngầm thừa nhận, làm xói mòn môi trường làm việc lành mạnh." },
        { text: "Gặp riêng người bị đồn để động viên, xác minh nguồn tin đồn trong chi nhánh và xử lý nghiêm khắc đối tượng tung tin ác ý vô căn cứ.", score: 100, feedback: "Xử lý quyết liệt! Bảo vệ nhân viên bị vu khống, ngăn chặn văn hóa toxic và răn đe các hành vi phá hoại đoàn kết." },
        { text: "Yêu cầu cô gái giải trình chi tiết về các mối quan hệ cá nhân trước toàn thể phòng.", score: 10, feedback: "Làm tổn thương lòng tự trọng của nhân sự và vi phạm nghiêm trọng quyền riêng tư cá nhân." },
        { text: "Chuyển công tác cô gái sang chi nhánh khác để dẹp yên dư luận nhanh chóng.", score: 20, feedback: "Giải quyết bất công bằng cách trừng phạt nạn nhân thay vì xử lý kẻ tung tin đồn nhảm." }
      ]
    },
    {
      title: "Sốc lại tinh thần sau thanh tra",
      desc: "Chi nhánh vừa trải qua đợt thanh tra tín dụng căng thẳng và bị chỉ ra nhiều sai sót quy trình. Ban Giám đốc bị Hội sở phê bình nặng nề. Tinh thần của toàn bộ nhân viên rệu rã, lo sợ bị kỷ luật và mất thưởng.",
      options: [
        { text: "Chuyển tiếp nguyên văn văn bản phê bình gay gắt của Hội sở vào nhóm chat chung để nhân viên tự suy ngẫm.", score: 20, feedback: "Làm tăng sự hoang mang, sợ hãi và đẩy tinh thần đội ngũ xuống mức thấp hơn." },
        { text: "Đứng ra nhận trách nhiệm người đứng đầu, họp phân tích cụ thể lỗi sai, lập kế hoạch khắc phục và cam kết đồng hành vượt khó.", score: 100, feedback: "Bản lĩnh người dẫn đầu! Biến thất bại thành bài học kinh nghiệm, giải tỏa tâm lý lo sợ và định hướng hành động rõ ràng." },
        { text: "Đẩy toàn bộ lỗi sai quy trình cho các chuyên viên trực tiếp thực hiện hồ sơ để làm báo cáo giải trình sạch sẽ.", score: 0, feedback: "Đổ lỗi cho cấp dưới để giữ ghế là biểu hiện của một quản lý tồi, phá hủy hoàn toàn lòng trung thành của nhân sự." },
        { text: "Tổ chức một buổi liên hoan lớn để mọi người quên đi biên bản thanh tra.", score: 40, feedback: "Chỉ giải quyết phần ngọn tâm lý nhất thời, không giải quyết được các sai sót quy trình cần khắc phục thực tế." }
      ]
    },
    {
      title: "Nhân viên đề xuất ý tưởng số độc đáo",
      desc: "Một nhân sự trẻ đề xuất thử nghiệm mô hình tiếp cận khách hàng qua kênh TikTok và tổ chức livestream tư vấn tài chính cá nhân. Ý tưởng này chưa từng có tiền lệ và đi ngược lại phong cách truyền thống của ngân hàng.",
      options: [
        { text: "Bác bỏ ngay lập tức vì cho rằng ngân hàng cần sự nghiêm túc, không thể làm trò trên mạng xã hội.", score: 30, feedback: "Kìm hãm sự sáng tạo của thế hệ trẻ và bỏ lỡ cơ hội tiếp cận tệp khách hàng số năng động." },
        { text: "Cho phép thử nghiệm quy mô nhỏ với ngân sách tối thiểu, kiểm duyệt chặt chẽ nội dung tuân thủ và đánh giá hiệu quả sau 1 tháng.", score: 100, feedback: "Tầm nhìn đổi mới! Khuyến khích sáng tạo có kiểm soát rủi ro, tạo sân chơi cho nhân sự trẻ khẳng định bản thân." },
        { text: "Yêu cầu nhân sự viết đề án chi tiết dài 100 trang và xin phê duyệt qua 5 tầng ban bệ Hội sở.", score: 50, feedback: "Thủ tục hóa rườm rà sẽ triệt tiêu động lực và sự hào hứng ban đầu của nhân viên." },
        { text: "Giao cho nhân sự tự làm cá nhân, nếu có sự cố xảy ra thì tự chịu trách nhiệm trước pháp luật.", score: 10, feedback: "Thiếu trách nhiệm định hướng và bảo vệ của người quản lý đối với các sáng kiến mới của cấp dưới." }
      ]
    }
  ],
  coaching: [
    {
      title: "Nhân viên mới thiếu tự tin",
      desc: "Một nhân viên thử việc có kiến thức chuyên môn rất tốt nhưng cực kỳ rụt rè, giao tiếp ấp úng khi đối thoại trực tiếp với khách hàng lớn, dẫn đến doanh số huy động sau 2 tháng vẫn bằng không.",
      options: [
        { text: "Giao thêm nhiều chỉ tiêu gặp khách hàng VIP hơn để ép nhân viên tự vượt qua nỗi sợ.", score: 30, feedback: "Áp lực quá tải không đi kèm kỹ năng sẽ khiến nhân sự hoảng loạn và thất bại nặng nề hơn." },
        { text: "Áp dụng lộ trình: Cho quan sát sếp tư vấn mẫu, cùng đi gặp khách hàng (sếp nói, nhân viên nghe), rồi nâng dần lên để nhân viên tự nói dưới sự giám sát.", score: 100, feedback: "Phương pháp coaching chuẩn mực! Đồng hành, làm mẫu và chuyển giao năng lực theo từng nấc thang phù hợp." },
        { text: "Chuyển nhân viên sang vị trí Back-office nhập liệu vì cho rằng họ không hợp làm Sales.", score: 40, feedback: "Quá vội vàng từ bỏ tiềm năng chuyên môn tốt của nhân sự mà chưa qua đào tạo kỹ năng thực tế." },
        { text: "Để nhân viên tự học hỏi qua sách vở và các video đào tạo trực tuyến của ngân hàng.", score: 20, feedback: "Thiếu sự kèm cặp trực tiếp (On-the-job training) - yếu tố sống còn cho sự trưởng thành của nhân sự mới." }
      ]
    },
    {
      title: "Nhân sự kỳ cựu ngại công nghệ mới",
      desc: "Một kiểm soát viên lớn tuổi có 20 năm cống hiến, rất cẩn thận nhưng thao tác trên hệ thống phê duyệt số mới cực kỳ chậm chạp. Cô thường xuyên phàn nàn và yêu cầu được ký chứng từ giấy như cũ.",
      options: [
        { text: "Cương quyết yêu cầu cô tự học, nếu không đạt tốc độ phê duyệt KPI sẽ tiến hành tinh giản nhân sự.", score: 30, feedback: "Thiếu nhân văn và dễ gây phản ứng tiêu cực từ tập thể nhân sự kỳ cựu đối với sự lạnh lùng của sếp." },
        { text: "Bố trí một nhân sự trẻ kèm cặp 1-1 hỗ trợ thao tác, tạo cẩm nang phím tắt trực quan và động viên sự tiến bộ nhỏ nhất của cô.", score: 100, feedback: "Quản trị nhân sự nhân văn! Kết hợp thế mạnh giữa hai thế hệ để cùng hỗ trợ nhau thích nghi với sự thay đổi của tổ chức." },
        { text: "Chấp nhận phê duyệt bằng chứng từ giấy riêng cho cô để tránh xung đột.", score: 20, feedback: "Vi phạm quy trình số hóa bắt buộc của hệ thống và tạo tiền lệ không tuân thủ quy định chung." },
        { text: "Tự mình làm thay việc phê duyệt trên hệ thống của cô để đẩy nhanh tiến độ.", score: 40, feedback: "Người quản lý ôm việc của cấp dưới sẽ làm tê liệt hệ thống kiểm soát nội bộ của chi nhánh." }
      ]
    },
    {
      title: "Phát triển nhân sự kế cận (Successor)",
      desc: "Bạn muốn bồi dưỡng một chuyên viên RM xuất sắc lên làm Phó phòng Kinh doanh. Tuy nhiên, nhân sự này chỉ tập trung làm tốt việc cá nhân, chưa biết cách tổ chức công việc và hướng dẫn cho người khác.",
      options: [
        { text: "Bổ nhiệm ngay lập tức rồi để nhân sự tự bơi ở vai trò mới.", score: 40, feedback: "Rủi ro mất đi một chuyên viên giỏi để nhận về một quản lý tồi do thiếu bước chuẩn bị năng lực quản trị." },
        { text: "Giao làm Trưởng nhóm dự án nhỏ bán chéo, yêu cầu lập kế hoạch công việc và phân công nhiệm vụ cho các thành viên dưới sự cố vấn của bạn.", score: 100, feedback: "Coaching phát triển tuyệt vời! Tạo môi trường thực hành kỹ năng quản lý thực tế với sự hỗ trợ, định hướng từ sếp." },
        { text: "Yêu cầu nhân sự đi học một khóa MBA buổi tối trước khi xem xét bổ nhiệm.", score: 50, feedback: "Lý thuyết học thuật không thay thế được trải nghiệm quản trị thực tế tại môi trường làm việc." },
        { text: "Nói thẳng với nhân sự rằng họ còn yếu kém năng lực quản lý để họ tự đi tìm lớp học kỹ năng.", score: 30, feedback: "Phản hồi tiêu cực thiếu tính xây dựng và hướng dẫn cụ thể từ người quản lý." }
      ]
    },
    {
      title: "Đánh giá hiệu suất bất đồng",
      desc: "Trong kỳ đánh giá hiệu suất cuối năm, bạn xếp loại nhân viên ở mức 'Hoàn thành nhiệm vụ' (C) do thái độ hợp tác kém. Nhân viên phản ứng dữ dội, cho rằng doanh số của mình vượt chỉ tiêu nên phải được xếp loại 'Xuất sắc' (A).",
      options: [
        { text: "Thay đổi đánh giá lên mức A để tránh tranh chấp và giữ hòa khí trong phòng.", score: 20, feedback: "Nhượng bộ vô nguyên tắc làm mất uy tín của quy trình đánh giá và bất công với những người tuân thủ tốt." },
        { text: "Trưng ra bảng tiêu chí đánh giá năng lực toàn diện (gồm cả KPIs cứng và hành vi thái độ), đối thoại dựa trên minh chứng cụ thể và thống nhất mục tiêu cải thiện.", score: 100, feedback: "Đánh giá chuyên nghiệp! Sử dụng hệ thống tiêu chuẩn rõ ràng để đối thoại khách quan, hướng nhân viên vào việc nhận thức điểm cần sửa đổi." },
        { text: "Tuyên bố quyền quyết định thuộc về sếp và từ chối giải thích thêm.", score: 30, feedback: "Cách hành xử độc đoán gây ức chế sâu sắc và triệt tiêu động lực cống hiến của nhân viên." },
        { text: "Đẩy hồ sơ lên phòng Nhân sự để họ tự giải quyết tranh chấp với nhân viên.", score: 40, feedback: "Thiếu năng lực giải quyết xung đột trực tiếp đối với nhân sự thuộc quyền quản lý của mình." }
      ]
    },
    {
      title: "Coaching kỹ năng xử lý từ chối",
      desc: "Một nhóm nhân sự mới thường xuyên nản lòng và bỏ cuộc ngay sau khi khách hàng từ chối cuộc gọi tư vấn vay vốn đầu tiên. Họ cho rằng thị trường quá khó khăn.",
      options: [
        { text: "Yêu cầu tăng gấp đôi số lượng cuộc gọi mỗi ngày để bù đắp tỷ lệ thất bại.", score: 30, feedback: "Chỉ tập trung vào số lượng mà không cải thiện chất lượng cuộc gọi sẽ làm tăng sự chán nản của nhân sự." },
        { text: "Tổ chức buổi Role-play (đóng vai), bạn đóng vai khách hàng khó tính để nhân viên thực hành xử lý các kịch bản từ chối, sau đó phân tích điểm tốt/chưa tốt.", score: 100, feedback: "Thực hành trực quan hiệu quả! Giúp nhân viên xây dựng kịch bản phản xạ thực tế, tăng sự tự tin thông qua các tình huống giả định sinh động." },
        { text: "Yêu cầu nhân viên tự viết báo cáo phân tích lý do khách hàng từ chối gửi sếp duyệt.", score: 50, feedback: "Tạo thêm thủ tục giấy tờ hành chính thay vì rèn luyện kỹ năng tương tác thực tế." },
        { text: "Cho nhân viên nghỉ việc vì cho rằng họ thiếu tố chất làm nhân viên kinh doanh.", score: 20, feedback: "Thiếu trách nhiệm đào tạo của người quản lý, dễ dẫn đến tỷ lệ hao hụt nhân sự cao." }
      ]
    },
    {
      title: "Lộ trình chuyển đổi GDV sang RM",
      desc: "Một Giao dịch viên xuất sắc tại quầy bày tỏ nguyện vọng muốn chuyển sang làm Chuyên viên Quan hệ khách hàng (RM) để có cơ hội thăng tiến tốt hơn. Tuy nhiên cô chưa từng đi tìm kiếm khách hàng bên ngoài.",
      options: [
        { text: "Từ chối vì quầy giao dịch đang thiếu người và cô đang làm rất tốt công việc hiện tại.", score: 40, feedback: "Kìm hãm sự phát triển của nhân sự giỏi vì sự tiện lợi ngắn hạn của quản lý, dễ làm họ chán nản tìm nơi khác." },
        { text: "Thiết lập lộ trình 3 tháng: Đào tạo nghiệp vụ tín dụng, giao chỉ tiêu bán chéo tại quầy trước, sau đó cho đi cùng RM kinh nghiệm tiếp cận địa bàn.", score: 100, feedback: "Lộ trình chuyển đổi xuất sắc! Vừa giữ chân nhân tài vừa chuẩn bị năng lực một cách bài bản trước khi giao vai trò mới." },
        { text: "Chuyển ngay cô sang làm RM độc lập và giao chỉ tiêu doanh số cho vay đầy đủ từ tháng đầu tiên.", score: 30, feedback: "Đẩy nhân sự vào tình thế rủi ro thất bại cao do thiếu sự chuyển giao năng lực và đào tạo thực tế." },
        { text: "Khuyên cô nên tiếp tục làm GDV vì công việc đó ổn định và an toàn hơn cho phụ nữ.", score: 20, feedback: "Lời khuyên mang tính định kiến cá nhân, kìm hãm khát vọng phát triển nghề nghiệp chính đáng của nhân viên." }
      ]
    },
    {
      title: "Nhân viên nản lòng sau khi thi trượt",
      desc: "Một nhân sự triển vọng vừa trượt kỳ thi nâng bậc kiểm soát viên nội bộ của ngân hàng. Nhân sự này tỏ ra chán nản, đi làm đối phó và không còn chủ động đóng góp ý kiến như trước.",
      options: [
        { text: "Yêu cầu nhân sự chấn chỉnh thái độ làm việc ngay lập tức, nếu không sẽ bị hạ bậc lương.", score: 30, feedback: "Tạo thêm áp lực tiêu cực khi nhân viên đang ở giai đoạn thất vọng tâm lý, dễ làm họ đứt gãy động lực." },
        { text: "Gặp riêng chia sẻ sự đồng cảm, cùng rà soát các phần điểm thi bị yếu để lập kế hoạch ôn tập tập trung và cam kết hỗ trợ cho kỳ thi tới.", score: 100, feedback: "Lãnh đạo truyền cảm hứng! Đồng cảm với thất bại tạm thời, chỉ ra điểm cần hoàn thiện và tiếp thêm niềm tin cho cấp dưới." },
        { text: "Nói với nhân viên rằng kết quả thi phản ánh đúng năng lực yếu kém của họ nên không có gì phải buồn.", score: 10, feedback: "Lời nói gây tổn thương sâu sắc lòng tự trọng, phá hủy hoàn toàn mối quan hệ sếp - nhân viên." },
        { text: "Đề xuất Hội sở đặc cách nâng bậc cho nhân sự này mà không cần thi lại.", score: 40, feedback: "Yêu cầu phi thực tế, vi phạm tính công bằng của quy chế thi cử chung của hệ thống ngân hàng." }
      ]
    },
    {
      title: "Quản lý thời gian của nhân viên chậm trễ",
      desc: "Một nhân sự thẩm định tín dụng rất giỏi chuyên môn nhưng thường xuyên trễ hạn nộp báo cáo thẩm định, làm ảnh hưởng đến tiến độ giải ngân cho khách hàng của toàn chi nhánh.",
      options: [
        { text: "Tự mình nhảy vào viết báo cáo thay nhân viên để kịp tiến độ giải ngân của khách.", score: 30, feedback: "Người quản lý làm thay việc của nhân viên không giải quyết được thói quen xấu và làm quá tải bản thân." },
        { text: "Coaching phương pháp quản lý thời gian (như Eisenhower matrix), yêu cầu chia nhỏ tiến độ hồ sơ báo cáo hàng ngày và cùng rà soát vào cuối buổi.", score: 100, feedback: "Giải quyết gốc rễ! Hướng dẫn công cụ quản trị thời gian cụ thể và thiết lập cơ chế giám sát chặt chẽ giúp nhân viên hình thành thói quen tốt." },
        { text: "Phạt trừ tiền thưởng KPI của nhân sự mỗi lần trễ hạn mà không tìm hiểu nguyên nhân.", score: 50, feedback: "Có tính răn đe nhưng cần đi kèm giáo dục nhận thức về rủi ro bảo mật thông tin để nhân viên tự giác tuân thủ." },
        { text: "Giao bớt hồ sơ của nhân sự này sang cho các chuyên viên khác làm thay.", score: 20, feedback: "Bất công với các nhân sự khác, dung túng cho sự chậm trễ của nhân sự yếu kỹ năng quản lý thời gian." }
      ]
    },
    {
      title: "Coaching kỹ năng đàm phán phí",
      desc: "Nhiều RM tại chi nhánh thường xuyên tự đề xuất giảm phí dịch vụ hoặc lãi suất cho vay xuống mức kịch khung để dễ chốt hợp đồng với khách hàng, làm suy giảm biên lợi nhuận của chi nhánh.",
      options: [
        { text: "Khóa chức năng tự đề xuất giảm phí lãi suất trên hệ thống của toàn bộ RM.", score: 40, feedback: "Triệt tiêu tính chủ động linh hoạt của nhân viên kinh doanh trước các diễn biến nhanh của thị trường." },
        { text: "Tổ chức đào tạo kỹ năng bán hàng dựa trên giá trị (Value-based selling), hướng dẫn cách đóng gói combo sản phẩm để tăng lợi ích tổng thể thay vì giảm giá.", score: 100, feedback: "Đào tạo tư duy kinh doanh đúng đắn! Nâng cao năng lực đàm phán của đội ngũ để bảo vệ hiệu quả tài chính cho chi nhánh." },
        { text: "Yêu cầu RM tự chịu trách nhiệm bù đắp phần biên lợi nhuận bị mất bằng doanh số huy động.", score: 30, feedback: "Đưa ra yêu cầu phi thực tế và thiếu công cụ hướng dẫn thực hành cụ thể." },
        { text: "Phê duyệt mọi đề xuất giảm giá để đảm bảo đạt chỉ tiêu tăng trưởng quy mô trước.", score: 50, feedback: "Chạy theo số lượng quy mô ngắn hạn bất chấp hiệu quả kinh doanh thực tế của đơn vị." }
      ]
    },
    {
      title: "Nhân viên tự mãn với thành tích cũ",
      desc: "Một trưởng nhóm kinh doanh liên tục đạt danh hiệu xuất sắc trong các năm trước bắt đầu có biểu hiện tự mãn, lười biếng đi thị trường và chỉ dựa vào tệp khách hàng cũ để duy trì chỉ tiêu tối thiểu.",
      options: [
        { text: "Bỏ qua vì dù sao họ vẫn đạt chỉ tiêu tối thiểu để duy trì vận hành.", score: 40, feedback: "Chấp nhận sự trung bình hóa làm lãng phí tiềm năng lớn của nhân sự và tạo tấm gương xấu cho lính mới." },
        { text: "Thử thách nhân sự bằng việc giao chỉ tiêu phát triển phân khúc thị trường hoàn toàn mới, kích thích lòng kiêu hãnh và đồng hành thiết lập mục tiêu đột phá.", score: 100, feedback: "Lãnh đạo xuất sắc! Biết cách kích hoạt lại ngọn lửa chiến đấu của ngôi sao bằng những thử thách mới xứng tầm." },
        { text: "Phê bình công khai sự lười biếng của họ trong các cuộc họp giao ban chi nhánh.", score: 30, feedback: "Dễ gây tự ái sâu sắc cho nhân sự có lòng tự tôn cao, dẫn đến sự bất hợp tác ngầm." },
        { text: "Cắt bớt tệp khách hàng cũ của họ chia cho nhân viên mới để ép họ phải đi tìm khách mới.", score: 20, feedback: "Gây xung đột lợi ích gay gắt và có rủi ro làm mất tệp khách hàng cũ nếu chuyển giao không khéo." }
      ]
    }
  ],
  risk: [
    {
      title: "Phát hiện giao dịch đáng ngờ (AML)",
      desc: "Một khách hàng cá nhân đến chi nhánh thực hiện giao dịch nộp tiền mặt 2 tỷ đồng vào tài khoản rồi chuyển ngay đi nhiều tài khoản khác nhau trong ngày. Kiểm soát viên nghi ngờ có dấu hiệu rửa tiền, nhưng Giám đốc Khách hàng yêu cầu duyệt nhanh vì đây là người nhà của một VIP.",
      options: [
        { text: "Đồng ý phê duyệt ngay để giữ quan hệ với khách hàng VIP của chi nhánh.", score: 0, feedback: "Vi phạm nghiêm trọng luật Phòng chống rửa tiền (AML), có thể dẫn đến việc chi nhánh bị phạt nặng và cá nhân bị truy cứu hình sự." },
        { text: "Tạm dừng giao dịch, yêu cầu khách hàng cung cấp chứng từ chứng minh nguồn gốc tiền hợp pháp và báo cáo STR lên hệ thống.", score: 100, feedback: "Xuất sắc! Tuân thủ quy định pháp luật và quy trình AML là nguyên tắc tối cao không thể thương lượng trong hoạt động ngân hàng." },
        { text: "Duyệt giao dịch nhưng âm thầm ghi chép lại sổ tay cá nhân để phòng thân.", score: 30, feedback: "Hành vi đối phó không có giá trị pháp lý và không ngăn chặn được rủi ro tuân thủ cho ngân hàng." },
        { text: "Yêu cầu khách hàng ký cam kết tự chịu mọi trách nhiệm pháp lý đối với nguồn tiền này.", score: 10, feedback: "Bản cam kết này hoàn toàn vô hiệu trước pháp luật khi ngân hàng cố tình bỏ qua quy trình kiểm soát AML." }
      ]
    },
    {
      title: "Thẩm định tài sản thế chấp thiếu minh bạch",
      desc: "Một hồ sơ vay vốn doanh nghiệp trị giá 20 tỷ đồng có tài sản thế chấp là đất nông nghiệp được định giá sát nút hạn mức tối đa. Bạn phát hiện định giá viên có mối quan hệ họ hàng với Giám đốc doanh nghiệp đi vay.",
      options: [
        { text: "Lờ đi mối quan hệ này để đẩy nhanh tiến độ phê duyệt giải ngân cuối năm.", score: 0, feedback: "Vi phạm nguyên tắc độc lập trong định giá tài sản thế chấp, tiềm ẩn rủi ro nợ xấu không có khả năng thu hồi." },
        { text: "Yêu cầu dừng hồ sơ, chỉ định đơn vị định giá độc lập bên ngoài thẩm định lại tài sản và báo cáo trung thực với Hội đồng tín dụng.", score: 100, feedback: "Rất bản lĩnh! Quản trị rủi ro tín dụng chặt chẽ bằng cách đảm bảo tính khách quan tối đa của hồ sơ thẩm định." },
        { text: "Yêu cầu định giá viên viết cam kết chịu trách nhiệm nếu tài sản bị sụt giá sau này.", score: 40, feedback: "Biện pháp đẩy trách nhiệm không giải quyết được rủi ro thất thoát vốn thực tế của ngân hàng." },
        { text: "Giảm hạn mức cho vay xuống còn 15 tỷ mà không cần thẩm định lại tài sản.", score: 60, feedback: "Có ý thức giảm thiểu rủi ro nhưng thiếu tính khoa học và không giải quyết được sự thiếu minh bạch của hồ sơ gốc." }
      ]
    },
    {
      title: "Giải ngân thiếu chứng từ sử dụng vốn",
      desc: "Một khách hàng doanh nghiệp xây dựng đề xuất giải ngân đợt cuối 5 tỷ đồng để thanh toán tiền mua vật liệu. Tuy nhiên, họ chưa cung cấp được hóa đơn VAT đầu vào theo quy định, cam kết sẽ nộp bổ sung sau 15 ngày.",
      options: [
        { text: "Đồng ý giải ngân trước để khách kịp thanh toán cho nhà thầu đúng hạn hợp đồng.", score: 30, feedback: "Vi phạm quy trình kiểm soát dòng tiền giải ngân, dễ dẫn đến việc sử dụng vốn sai mục đích." },
        { text: "Từ chối giải ngân cho đến khi cung cấp đủ hóa đơn hợp lệ; hoặc thực hiện giải ngân thanh toán trực tiếp cho nhà cung cấp vật liệu dựa trên hợp đồng và phiếu giao hàng thực tế.", score: 100, feedback: "Quản trị dòng tiền xuất sắc! Vừa bảo đảm kiểm soát rủi ro mục đích sử dụng vốn vừa linh hoạt hỗ trợ tiến độ kinh doanh của khách hàng." },
        { text: "Đồng ý giải ngân bằng tiền mặt để khách tự đi thanh toán trực tiếp.", score: 10, feedback: "Rủi ro cực cao khi giải ngân tiền mặt lớn cho doanh nghiệp mà không có chứng từ chứng minh mục đích sử dụng." },
        { text: "Yêu cầu khách hàng thế chấp thêm tài sản khác để được nợ hóa đơn VAT.", score: 50, feedback: "Không giải quyết được yêu cầu bắt buộc về kiểm soát mục đích sử dụng vốn vay theo quy định của Ngân hàng Nhà nước." }
      ]
    },
    {
      title: "Nhân viên thỏa thuận lãi suất vượt trần",
      desc: "Để lôi kêu một tập đoàn nhà nước gửi tiền 500 tỷ đồng, trưởng phòng giao dịch đề xuất chi thêm khoản chăm sóc khách hàng ngoài hợp đồng tương đương 0.8%/năm bằng cách trích từ quỹ chi nhánh.",
      options: [
        { text: "Đồng ý vì số dư 500 tỷ sẽ giúp chi nhánh đạt vị trí dẫn đầu toàn hệ thống.", score: 0, feedback: "Vi phạm nghiêm trọng quy định trần lãi suất huy động và luật phòng chống tham nhũng, có thể bị xử lý hình sự." },
        { text: "Từ chối đề xuất, hướng dẫn thiết kế gói giải pháp quản lý dòng tiền toàn diện và các dịch vụ ưu đãi phi tài chính hợp pháp khác.", score: 100, feedback: "Lãnh đạo chuẩn mực! Cạnh tranh bằng sản phẩm dịch vụ giá trị gia tăng thay vì dùng các biện pháp chi ngoài bất hợp pháp." },
        { text: "Im lặng để phòng giao dịch tự thực hiện và tự chịu trách nhiệm nếu bị thanh tra phát hiện.", score: 10, feedback: "Dung túng cho sai phạm của cấp dưới là vi phạm trách nhiệm quản lý giám sát của người đứng đầu chi nhánh." },
        { text: "Báo cáo đề xuất lên Ban Tổng giám đốc để xin cơ chế chi ngoài đặc biệt.", score: 40, feedback: "Ban Tổng giám đốc cũng không thể phê duyệt các cơ chế chi ngoài vi phạm quy định pháp luật hiện hành." }
      ]
    },
    {
      title: "Kiểm soát rủi ro hoạt động tại quầy",
      desc: "Vào giờ cao điểm cuối ngày, một khách hàng quen đến rút 500 triệu đồng từ sổ tiết kiệm. Do hệ thống bị treo, giao dịch viên đề xuất cho khách nhận tiền trước ký chứng từ sau khi hệ thống hoạt động lại để tránh khách phải đợi.",
      options: [
        { text: "Đồng ý cho khách nhận tiền trước vì đây là khách quen uy tín lâu năm tại địa bàn.", score: 10, feedback: "Sai lầm nghiêm trọng về quy trình vận hành quỹ. Nếu khách gặp sự cố hoặc thay đổi ý định, chi nhánh sẽ mất tiền." },
        { text: "Từ chối rõ ràng, xin lỗi khách hàng, mời khách dùng nước và hoàn thiện đầy đủ chứng từ ký tá ngay khi hệ thống hoạt động lại.", score: 100, feedback: "Nguyên tắc vận hành chuẩn mực! Quy trình kiểm soát quỹ phải được tuân thủ nghiêm ngặt trong mọi tình huống để bảo toàn tài sản." },
        { text: "Yêu cầu giao dịch viên tự bỏ tiền túi ra tạm ứng cho khách mượn tạm.", score: 30, feedback: "Đẩy rủi ro cá nhân cho nhân viên và vi phạm các quy tắc đạo đức nghề nghiệp ngân hàng." },
        { text: "Nhờ một nhân viên khác ký thay chứng từ của khách trên hệ thống dự phòng để giải quyết nhanh.", score: 0, feedback: "Hành vi giả mạo chữ ký khách hàng trên chứng từ kế toán là vi phạm pháp luật nghiêm trọng." }
      ]
    },
    {
      title: "Rò rỉ thông tin nợ xấu khách hàng",
      desc: "Một doanh nghiệp lớn tại chi nhánh đang gặp khó khăn dòng tiền và có nguy cơ chuyển nhóm nợ xấu. Một phóng viên liên hệ với bạn hỏi về tình hình tài chính của doanh nghiệp này để viết bài.",
      options: [
        { text: "Cung cấp chi tiết số liệu nợ của doanh nghiệp để chứng minh chi nhánh quản lý nợ rất chặt chẽ.", score: 10, feedback: "Vi phạm nghiêm trọng quy định bảo mật thông tin khách hàng của Luật các Tổ chức tín dụng." },
        { text: "Từ chối cung cấp thông tin, viện dẫn quy định bảo mật thông tin khách hàng và hướng dẫn liên hệ bộ phận truyền thông Hội sở.", score: 100, feedback: "Xử lý chuẩn mực! Bảo vệ thông tin khách hàng là nghĩa vụ pháp lý tối cao của ngân hàng, đồng thời tuân thủ phát ngôn truyền thông." },
        { text: "Bán thông tin này cho phóng viên để lấy tiền gây quỹ cho chi nhánh.", score: 0, feedback: "Hành vi vi phạm pháp luật nghiêm trọng, hủy hoại uy tín nghề nghiệp và có thể bị truy tố hình sự." },
        { text: "Xác nhận tin đồn doanh nghiệp sắp phá sản nhưng yêu cầu phóng viên không trích dẫn tên bạn.", score: 20, feedback: "Hành vi phát ngôn thiếu trách nhiệm, có thể đẩy doanh nghiệp vào đường cùng và gây thiệt hại cho chính khoản vay của ngân hàng." }
      ]
    },
    {
      title: "Hồ sơ vay của người thân sếp lớn",
      desc: "Phó Tổng giám đốc phụ trách tín dụng gửi xuống một hồ sơ vay tiêu dùng 5 tỷ đồng của người em họ. Bạn phát hiện hồ sơ này có nguồn thu nhập chứng minh khá mơ hồ và không đủ điều kiện phê duyệt thông thường.",
      options: [
        { text: "Phê duyệt ngay lập tức để lấy lòng sếp lớn tạo cơ hội thăng tiến.", score: 0, feedback: "Ký phê duyệt hồ sơ không đủ điều kiện là hành vi cố ý làm trái quy định, chịu trách nhiệm hoàn toàn khi nợ xấu phát sinh." },
        { text: "Báo cáo trung thực bằng văn bản về các điểm thiếu sót của hồ sơ, đề xuất bổ sung tài sản bảo đảm hoặc nguồn thu rõ ràng hơn.", score: 100, feedback: "Rất chính trực và chuyên nghiệp! Giữ vững nguyên tắc an toàn tín dụng, phản hồi khách quan dựa trên quy chế bất kể mối quan hệ." },
        { text: "Từ chối thẳng thừng hồ sơ và viết thư phê bình gửi lên Ban kiểm soát nội bộ Hội sở.", score: 50, feedback: "Thái độ đối đầu cứng nhắc không cần thiết, cần hướng dẫn hoàn thiện hồ sơ theo đúng quy định trước." },
        { text: "Chuyển hồ sơ cho một nhân viên dưới quyền phê duyệt để tránh liên đới trách nhiệm trực tiếp.", score: 20, feedback: "Hành vi đùn đẩy trách nhiệm và đẩy nhân viên dưới quyền vào rủi ro sai phạm." }
      ]
    },
    {
      title: "Xử lý nợ quá hạn của khách hàng thân thiết",
      desc: "Doanh nghiệp của một người bạn thân thiết bị chậm thanh toán hợp đồng xuất khẩu dẫn đến khoản vay tại chi nhánh bị quá hạn 10 ngày. Họ xin bạn hỗ trợ không chuyển nhóm nợ trên hệ thống CIC.",
      options: [
        { text: "Can thiệp kỹ thuật vào hệ thống để trì hoãn cập nhật trạng thái nợ của khách hàng lên CIC.", score: 0, feedback: "Can thiệp dữ liệu hệ thống báo cáo quốc gia là hành vi gian lận thông tin nghiêm trọng, vi phạm pháp luật." },
        { text: "Giải thích quy trình tự động của hệ thống CIC, hướng dẫn khách hàng làm đơn trình bày lý do khách quan và cơ cấu lại thời hạn trả nợ hợp lệ.", score: 100, feedback: "Thấu tình đạt lý! Tuân thủ quy định báo cáo tín dụng đồng thời tận dụng các cơ chế hỗ trợ cơ cấu nợ hợp pháp của ngân hàng." },
        { text: "Cắt đứt liên lạc với người bạn đó để tránh bị nghi ngờ có mối quan hệ lợi ích nhóm.", score: 40, feedback: "Thiếu kỹ năng giải quyết vấn đề của khách hàng và thiếu tính hỗ trợ đối tác trong lúc khó khăn." },
        { text: "Tự bỏ tiền túi cho bạn mượn tạm 5 tỷ đóng vào ngân hàng để xóa nợ tạm thời.", score: 30, feedback: "Giải pháp cá nhân không bền vững và làm lẫn lộn giữa mối quan hệ tài chính cá nhân và công việc." }
      ]
    },
    {
      title: "Phát hiện nhân sự lưu trữ mật khẩu khách hàng",
      desc: "Trong đợt tự kiểm tra rủi ro hoạt động tại chi nhánh, bạn phát hiện một số GDV lưu trữ danh sách mật khẩu Smart Banking của các khách hàng lớn tuổi trong ngăn kéo để 'tiện hỗ trợ chuyển tiền hộ khách'.",
      options: [
        { text: "Cho phép tiếp tục duy trì vì mục đích hỗ trợ khách hàng lớn tuổi giao dịch nhanh hơn.", score: 10, feedback: "Rủi ro bảo mật cực cao. Nếu tài khoản khách hàng bị mất tiền, ngân hàng và GDV sẽ phải chịu trách nhiệm bồi thường hoàn toàn." },
        { text: "Yêu cầu thu hồi ngay lập tức, tổ chức đào tạo lại quy định bảo mật, và quán triệt tuyệt đối không giao dịch thay khách.", score: 100, feedback: "Ngăn chặn rủi ro kịp thời! Bảo vệ an toàn tài sản của khách hàng và ngăn ngừa nguy cơ gian lận nội bộ cho nhân viên." },
        { text: "Tịch thu danh sách mật khẩu và chuyển cho Giám đốc chi nhánh khác để họ học tập mô hình chăm sóc khách hàng.", score: 0, feedback: "Phát tán thông tin bảo mật của khách hàng là hành vi vi phạm pháp luật nghiêm trọng." },
        { text: "Phạt cảnh cáo trừ lương toàn bộ GDV vi phạm ngay lập tức mà không giải thích nguyên nhân.", score: 50, feedback: "Có tính răn đe nhưng cần đi kèm giáo dục nhận thức về rủi ro bảo mật thông tin để nhân viên tự giác tuân thủ." }
      ]
    },
    {
      title: "Đánh giá rủi ro đối tác liên kết",
      desc: "Một công ty bất động sản mới thành lập đề xuất chi nhánh tài trợ độc quyền cho dự án chung cư của họ với cam kết mang lại lượng khách hàng vay mua nhà khổng lồ. Tuy nhiên, tính pháp lý của dự án vẫn chưa hoàn thiện 100%.",
      options: [
        { text: "Đồng ý liên kết ngay để đón đầu cơ hội chiếm lĩnh thị phần cho vay mua nhà tại địa bàn.", score: 30, feedback: "Tài trợ cho dự án chưa đủ điều kiện pháp lý tiềm ẩn rủi ro tranh chấp, đóng băng dòng vốn cực lớn." },
        { text: "Yêu cầu chủ đầu tư hoàn thiện 100% thủ tục pháp lý (giấy phép xây dựng, bảo lãnh ngân hàng) trước khi ký thỏa thuận liên kết.", score: 100, feedback: "Rất cẩn trọng! Quản trị rủi ro pháp lý chặt chẽ đối với các dự án liên kết bất động sản là nguyên tắc cốt lõi để phòng ngừa nợ xấu." },
        { text: "Nhận tiền hoa hồng cá nhân từ chủ đầu tư để hỗ trợ lách quy trình phê duyệt liên kết.", score: 0, feedback: "Hành vi nhận hối lộ, cố ý làm trái quy định gây hậu quả nghiêm trọng, chắc chắn bị truy cứu trách nhiệm hình sự." },
        { text: "Chỉ cho vay đối với các khách hàng cá nhân có tiềm lực tài chính rất mạnh mua nhà tại dự án này.", score: 50, feedback: "Không giải quyết được rủi ro cốt lõi của dự án gốc nếu chủ đầu tư không thể hoàn thành công trình do vướng pháp lý." }
      ]
    }
  ],
  change: [
    {
      title: "Triển khai hệ thống Core Banking mới",
      desc: "Ngân hàng chuẩn bị nâng cấp hệ thống Core Banking mới. Nhân viên phòng giao dịch phản đối dữ dội vì lo ngại hệ thống mới thao tác chậm, dễ phát sinh lỗi cuối ngày và ảnh hưởng đến chỉ tiêu năng suất giao dịch của họ.",
      options: [
        { text: "Yêu cầu nhân viên tuân thủ tuyệt đối theo timeline Hội sở, ai kêu ca sẽ bị trừ điểm thi đua.", score: 30, feedback: "Áp đặt mệnh lệnh hành chính mà không giải tỏa tâm lý lo ngại sẽ gây ra sự phản kháng ngầm và tăng sai sót vận hành." },
        { text: "Tổ chức truyền thông rõ lợi ích lâu dài của Core mới, thành lập nhóm 'Change Champions' hỗ trợ tại chỗ, chia nhỏ lớp đào tạo thực hành trực quan.", score: 100, feedback: "Quản lý thay đổi xuất sắc! Kết hợp truyền thông ý nghĩa, đào tạo kỹ năng và xây dựng mạng lưới hỗ trợ trực tiếp để giảm thiểu lo âu." },
        { text: "Đề xuất Hội sở cho phép chi nhánh của bạn sử dụng song song cả hệ thống cũ và mới trong 1 năm.", score: 20, feedback: "Không khả thi về mặt kỹ thuật hệ thống và làm kéo dài thời gian thích ứng của nhân viên." },
        { text: "Để nhân viên tự mày mò nghiên cứu tài liệu hướng dẫn dày 500 trang của Hội sở.", score: 40, feedback: "Thiếu định hướng đào tạo thực tế, nhân viên sẽ gặp khó khăn và dễ gây lỗi giao dịch trên hệ thống mới." }
      ]
    },
    {
      title: "Sáp nhập hai phòng giao dịch thua lỗ",
      desc: "Theo kế hoạch tái cơ cấu mạng lưới, chi nhánh tiến hành sáp nhập hai PGD nhỏ hoạt động kém hiệu quả trên cùng địa bàn. Nhân viên hoang mang vì lo ngại bị cắt giảm biên chế và xáo trộn môi trường làm việc cũ.",
      options: [
        { text: "Giữ kín thông tin sáp nhập cho đến ngày công bố chính thức để tránh nhân viên bàn tán.", score: 20, feedback: "Thiếu minh bạch làm gia tăng sự hoang mang, tin đồn thất thiệt và có thể dẫn đến việc nhân viên nghỉ việc hàng loạt." },
        { text: "Chủ động họp truyền thông lộ trình sáp nhập, cam kết không cắt giảm nhân sự năng lực tốt, sắp xếp vị trí phù hợp năng lực từng người.", score: 100, feedback: "Lãnh đạo nhân văn và minh bạch! Giải tỏa nỗi sợ hãi lớn nhất của nhân viên (mất việc) bằng sự cam kết rõ ràng và lộ trình phân công công tâm." },
        { text: "Yêu cầu Giám đốc hai PGD tự thỏa thuận xem ai sẽ làm trưởng và ai sẽ làm phó PGD mới sáp nhập.", score: 40, feedback: "Đẩy xung đột lợi ích cá nhân cho cấp dưới tự giải quyết, thể hiện sự thiếu trách nhiệm quyết định của lãnh đạo chi nhánh." },
        { text: "Cho thôi việc toàn bộ nhân viên cũ của cả hai PGD để tuyển mới hoàn toàn cho PGD sau sáp nhập.", score: 10, feedback: "Gây lãng phí tài nguyên nhân lực kinh nghiệm, tạo cú sốc văn hóa và hủy hoại uy tín tuyển dụng của chi nhánh." }
      ]
    },
    {
      title: "Thay đổi cơ chế lương kinh doanh mới",
      desc: "Ngân hàng áp dụng cơ chế tính lương kinh doanh mới (KPIs động) gắn liền hiệu quả thực tế thay vì cào bằng như trước. Nhóm nhân sự cũ phản đối vì thu nhập ổn định trước đây của họ bị giảm sút.",
      options: [
        { text: "Hủy bỏ áp dụng cơ chế mới tại chi nhánh để chiều lòng nhóm nhân sự lâu năm.", score: 20, feedback: "Đi ngược lại chính sách đổi mới động lực của ngân hàng, giữ lại tư duy bao cấp trì trệ." },
        { text: "Tổ chức họp giải thích cơ chế, làm ví dụ minh họa cách tăng thu nhập đột phá nếu đạt KPIs cao, và hỗ trợ công cụ đi thị trường tìm khách.", score: 100, feedback: "Tư duy đổi mới tích cực! Định hướng nhân viên vào cơ hội gia tăng thu nhập, đồng hành gỡ khó thay vì chỉ áp đặt công thức tính lương mới." },
        { text: "Yêu cầu những ai không đồng ý ký cam kết chấp nhận cơ chế mới tự nộp đơn nghỉ việc.", score: 30, feedback: "Cách hành xử cứng nhắc dễ dẫn đến khủng hoảng thiếu hụt nhân sự quy mô lớn tại chi nhánh." },
        { text: "Âm thầm trích quỹ phúc lợi chi nhánh bù đắp phần lương thiếu hụt của nhóm nhân sự cũ.", score: 10, feedback: "Vi phạm quy định quản lý tài chính và làm mất đi mục tiêu khuyến khích hiệu suất của cơ chế lương mới." }
      ]
    },
    {
      title: "Chuyển đổi sang mô hình làm việc Agile",
      desc: "Ban Giám đốc quyết định chuyển đổi quy trình phê duyệt tín dụng sang mô hình phối hợp liên phòng ban (Agile team) để rút ngắn thời gian xử lý hồ sơ. Các phòng ban ngại phối hợp vì sợ chồng chéo trách nhiệm.",
      options: [
        { text: "Ra quyết định hành chính ép buộc đại diện các phòng phải ngồi chung phòng làm việc không cần quy trình.", score: 40, feedback: "Chỉ thay đổi hình thức vật lý mà không thay đổi quy trình phối hợp sẽ làm tăng xung đột nội bộ." },
        { text: "Xác định rõ vai trò (Roles) trong nhóm phối hợp, thiết lập SLA (cam kết tiến độ) giữa các bộ phận và đo lường hiệu quả định kỳ.", score: 100, feedback: "Tổ chức khoa học! Thiết lập luật chơi rõ ràng (SLA) và phân định vai trò cụ thể là chìa khóa để vận hành mô hình Agile thành công." },
        { text: "Để các phòng ban tự thỏa thuận quy trình làm việc với nhau khi có hồ sơ phát sinh.", score: 30, feedback: "Thiếu sự dẫn dắt quy trình của lãnh đạo dẫn đến tình trạng đùn đẩy trách nhiệm khi hồ sơ gặp sự cố." },
        { text: "Duy trì quy trình phê duyệt tuần tự cũ vì cho rằng mô hình Agile không phù hợp với ngành ngân hàng bảo thủ.", score: 20, feedback: "Tư duy đóng, cản trở sự đổi mới nâng cao năng lực cạnh tranh dịch vụ của chi nhánh." }
      ]
    },
    {
      title: "Áp dụng công nghệ chấm công khuôn mặt",
      desc: "Chi nhánh triển khai lắp đặt hệ thống chấm công nhận diện khuôn mặt thay cho quét vân tay cũ. Nhân viên phàn nàn hệ thống bảo mật kém, lo ngại rò rỉ dữ liệu sinh trắc học cá nhân.",
      options: [
        { text: "Bỏ qua các lời phàn nàn và trừ lương những ai không chấm công bằng hệ thống mới.", score: 40, feedback: "Tạo sự ức chế không đáng có đối với các vấn đề liên quan đến quyền lợi cá nhân của nhân sự." },
        { text: "Cung cấp văn bản cam kết bảo mật thông tin của nhà cung cấp hệ thống, giải thích quy chuẩn mã hóa dữ liệu và tổ chức kiểm thử mẫu.", score: 100, feedback: "Lãnh đạo thấu đáo! Giải quyết nỗi lo an ninh thông tin của nhân sự bằng bằng chứng khoa học và sự minh bạch quy trình bảo mật." },
        { text: "Cho phép nhân viên tự chọn chấm công bằng giấy nếu họ cảm thấy không an tâm.", score: 30, feedback: "Lâm mất tính đồng bộ và kiểm soát tự động của hệ thống quản lý nhân sự mới." },
        { text: "Tuyên bố hệ thống mới là lệnh của Tổng giám đốc, nhân viên không có quyền thắc mắc.", score: 20, feedback: "Cách giao tiếp độc đoán làm xói mòn lòng tin của nhân viên vào sự lắng nghe của ban quản lý." }
      ]
    },
    {
      title: "Triển khai tiêu chuẩn dịch vụ khách hàng 5S",
      desc: "Hội sở yêu cầu áp dụng quy chuẩn 5S (Sàng lọc, Sắp xếp, Sạch sẽ, Săn sóc, Sẵn sàng) tại khu vực quầy giao dịch. Giao dịch viên phản đối vì cho rằng công việc bận rộn cuối ngày không còn thời gian sắp xếp tài liệu giấy tờ.",
      options: [
        { text: "Yêu cầu GDV ở lại sau giờ làm việc 1 tiếng mỗi ngày để dọn dẹp sảnh giao dịch.", score: 30, feedback: "Gia tăng áp lực thời gian làm việc của nhân sự, dễ dẫn đến tình trạng kiệt sức và bất mãn kéo dài." },
        { text: "Chuẩn hóa khay kệ tài liệu thông minh, tích hợp việc sàng lọc vào quy trình nghiệp vụ hàng ngày và tổ chức bình chọn góc làm việc đẹp.", score: 100, feedback: "Cách làm sáng tạo! Đơn giản hóa công cụ 5S và tích hợp vào quy trình tự động, biến việc tuân thủ thành thói quen tự giác vui vẻ." },
        { text: "Thuê lao công dọn dẹp toàn bộ bàn làm việc của GDV để họ tập trung chuyên môn.", score: 50, feedback: "Không giải quyết được tính tự giác bảo mật tài liệu và sắp xếp hồ sơ nghiệp vụ của riêng cá nhân GDV." },
        { text: "Báo cáo Hội sở chi nhánh không phù hợp triển khai 5S do diện tích sảnh giao dịch quá nhỏ.", score: 20, feedback: "Thiếu tính chủ động cải tiến môi trường làm việc chuyên nghiệp phục vụ khách hàng." }
      ]
    },
    {
      title: "Thay đổi Ban Giám đốc đột ngột",
      desc: "Giám đốc chi nhánh cũ đột ngột chuyển công tác sang ngân hàng khác. Bạn được chỉ định tạm thời điều hành chi nhánh. Nhân viên dao động tâm lý, giảm sút hiệu suất làm việc vì lo ngại định hướng thay đổi.",
      options: [
        { text: "Tập trung ngồi phòng làm việc duyệt hồ sơ và chờ quyết định bổ nhiệm chính thức từ Hội sở.", score: 30, feedback: "Thụ động. Sự vắng bóng dẫn dắt của lãnh đạo trong giai đoạn chuyển giao sẽ làm tăng sự bất ổn nội bộ." },
        { text: "Họp toàn chi nhánh ổn định tư tưởng, cam kết giữ vững các chính sách phúc lợi hiện hành, tập trung hoàn thành các KPIs dở dang.", score: 100, feedback: "Bản lĩnh chèo lái! Trấn an tâm lý đám đông bằng sự hiện diện vững vàng, cam kết ổn định và hướng đội ngũ vào công việc thực tế." },
        { text: "Tuyên bố sẽ thay đổi toàn bộ kế hoạch kinh doanh của Giám đốc cũ để khẳng định dấu ấn cá nhân của bạn.", score: 20, feedback: "Tạo cú sốc định hướng không cần thiết trong giai đoạn nhạy cảm, làm tăng sự bất ổn định của chi nhánh." },
        { text: "Tìm cách liên hệ với Giám đốc cũ để nhờ họ tiếp tục chỉ đạo từ xa qua điện thoại.", score: 10, feedback: "Thiếu bản lĩnh độc lập quản lý và vi phạm các quy tắc bảo mật thông tin nội bộ của ngân hàng." }
      ]
    },
    {
      title: "Triển khai dự án 'Chi nhánh không giấy tờ'",
      desc: "Ngân hàng triển khai ký số hồ sơ tín dụng trên máy tính bảng để giảm thiểu in ấn giấy tờ. Chuyên viên tín dụng ngại dùng vì sợ lỗi hệ thống ký số gây chậm thời gian phê duyệt của khách hàng.",
      options: [
        { text: "Cho phép in ấn giấy tờ như cũ nếu nhân viên cảm thấy hệ thống ký số quá chậm.", score: 30, feedback: "Làm chậm tiến độ chuyển đổi số xanh của ngân hàng và gây lãng phí chi phí in ấn văn phòng phẩm." },
        { text: "Bố trí bộ phận hỗ trợ kỹ thuật trực ban, tổ chức cuộc thi đua 'Green RM' khen thưởng các cá nhân có tỷ lệ ký số hồ sơ đạt 100%.", score: 100, feedback: "Rất nhạy bén! Đảm bảo an toàn vận hành bằng hỗ trợ kỹ thuật kịp thời, kết hợp thi đua tích cực để thúc đẩy thói quen mới." },
        { text: "Tịch thu toàn bộ máy in của phòng kinh doanh để ép buộc nhân viên phải ký số.", score: 10, feedback: "Cách làm cực đoan làm gián đoạn các công việc bắt buộc phải dùng giấy tờ vật lý của khách hàng." },
        { text: "Yêu cầu nhân viên tự chịu trách nhiệm nếu in ấn vượt định mức giấy cho phép của chi nhánh.", score: 50, feedback: "Chỉ quản lý bằng biện pháp hành chính cắt giảm chi phí mà không hỗ trợ kỹ năng sử dụng công nghệ mới." }
      ]
    },
    {
      title: "Dịch chuyển định hướng tệp khách hàng",
      desc: "Chi nhánh chuyển dịch cơ cấu từ cho vay tiêu dùng tín chấp (rủi ro cao) sang cho vay sản xuất kinh doanh có tài sản bảo đảm. RM phản ứng vì tìm kiếm khách hàng sản xuất khó hơn và yêu cầu thẩm định phức tạp hơn nhiều.",
      options: [
        { text: "Ép buộc RM phải tự đi tìm khách hàng mới, ai không đạt chỉ tiêu vay sản xuất sẽ bị đánh giá yếu kém.", score: 40, feedback: "Gây áp lực nhưng không cung cấp giải pháp hoặc hướng dẫn kỹ năng nghiệp vụ mới cho nhân sự." },
        { text: "Tổ chức đào tạo chuyên sâu về thẩm định phương án kinh doanh, liên kết với các hiệp hội doanh nghiệp địa phương để chia sẻ nguồn khách hàng tiềm năng.", score: 100, feedback: "Lãnh đạo định hướng giải pháp! Cung cấp đầy đủ công cụ năng lực nghiệp vụ và hỗ trợ nguồn khách hàng để nhân viên tự tin chuyển đổi." },
        { text: "Tiếp tục âm thầm phê duyệt các khoản vay tiêu dùng dưới danh nghĩa vay sản xuất để hoàn thành chỉ tiêu nhanh.", score: 0, feedback: "Hành vi cố ý làm sai lệch mục đích vay vốn, vi phạm quy định pháp luật và chính sách kiểm soát rủi ro tín dụng của ngân hàng." },
        { text: "Đề xuất Hội sở cho phép chi nhánh tiếp tục duy trì 100% tỷ trọng vay tiêu dùng như cũ.", score: 20, feedback: "Thiếu nhạy bén và không đồng hành cùng chiến lược tái cơ cấu danh mục tài sản an toàn của ngân hàng." }
      ]
    },
    {
      title: "Thay đổi quy định đồng phục làm việc",
      desc: "Ngân hàng ban hành quy định đồng phục mới sang trọng hơn nhưng chất liệu vải khá dày và bí, gây nóng bức khó chịu cho nhân viên giao dịch làm việc cả ngày.",
      options: [
        { text: "Yêu cầu GDV nghiêm túc chấp hành mặc đúng quy chuẩn, không được phép phàn nàn.", score: 40, feedback: "Thiếu sự quan tâm đến trải nghiệm thể chất và môi trường làm việc thực tế của nhân viên trực tiếp." },
        { text: "Thu thập ý kiến phản hồi về chất liệu vải gửi phòng Nhân sự Hội sở đề xuất điều chỉnh cho đợt may tới, đồng thời nâng cấp hệ thống điều hòa sảnh sảnh giao dịch.", score: 100, feedback: "Chăm sóc nhân sự tinh tế! Vừa tuân thủ quy chuẩn hình ảnh thương hiệu vừa chủ động cải thiện điều kiện làm việc thực tế của nhân viên." },
        { text: "Cho phép nhân viên tự may đồng phục bằng chất liệu vải tự chọn miễn là giống màu sắc.", score: 30, feedback: "Dễ dẫn đến tình trạng lệch chuẩn màu sắc thương hiệu và không đồng phục nhất quán tại sảnh giao dịch." },
        { text: "Tuyên bố nhân viên có thể mặc thường phục nếu cảm thấy đồng phục mới quá nóng.", score: 10, feedback: "Hủy hoại hình ảnh chuyên nghiệp và tính đồng bộ nhận diện thương hiệu của ngân hàng trước khách hàng." }
      ]
    }
  ],
  service: [
    {
      title: "Khiếu nại sập hệ thống thanh toán",
      desc: "Một doanh nghiệp lớn chiếm 5% doanh số chi nhánh đe dọa rút toàn bộ tiền gửi vì lỗi hệ thống chuyển tiền của ngân hàng làm chậm thanh toán hợp đồng xuất khẩu của họ 2 ngày, gây nguy cơ bị phạt hợp đồng.",
      options: [
        { text: "Giải thích đây là lỗi hệ thống chung của toàn ngân hàng, chi nhánh không có thẩm quyền xử lý.", score: 20, feedback: "Thái độ đổ lỗi và trốn tránh trách nhiệm làm tăng sự giận dữ của khách hàng lớn đối với ngân hàng." },
        { text: "Gặp trực tiếp nhận lỗi, phối hợp với ban CNTT xử lý khẩn cấp, cung cấp thư xác nhận lỗi hệ thống chính thức gửi đối tác của khách và miễn phí dịch vụ 6 tháng.", score: 100, feedback: "Xử lý khủng hoảng khách hàng xuất sắc! Nhận trách nhiệm, đồng cảm sâu sắc và đưa ra giải pháp thiết thực hỗ trợ uy tín cho đối tác." },
        { text: "Yêu cầu nhân viên chăm sóc khách hàng tự đi giải quyết khiếu nại này.", score: 30, feedback: "Với khách hàng chiến lược lớn, sự hiện diện trực tiếp của lãnh đạo chi nhánh thể hiện sự tôn trọng tối đa đối với họ." },
        { text: "Đồng ý bồi thường tiền mặt cá nhân cho khách hàng mà không qua quy trình phê duyệt tài chính.", score: 40, feedback: "Vi phạm quy định quản lý tài chính và không giải quyết được tính pháp lý chính thống của sự việc." }
      ]
    },
    {
      title: "Khách hàng xếp hàng quá lâu nổi giận",
      desc: "Sảnh giao dịch chi nhánh quá tải vào ngày đầu tháng. Một khách hàng đứng tuổi chờ hơn 1 tiếng chưa được gọi số đã đập bàn nổi giận, lớn tiếng quát tháo GDV gây mất trật tự sảnh sảnh.",
      options: [
        { text: "Yêu cầu bảo vệ chi nhánh cưỡng chế đưa khách hàng ra khỏi sảnh giao dịch.", score: 10, feedback: "Gây sốc cho các khách hàng khác có mặt tại sảnh và có rủi ro tạo hình ảnh bạo lực xấu trên mạng xã hội." },
        { text: "Mời khách vào phòng ưu tiên, trực tiếp lắng nghe xoa dịu, giải thích lý do quá tải và cử GDV xử lý hồ sơ của khách ngay lập tức.", score: 100, feedback: "Xử lý tình huống tại quầy khéo léo! Tách biệt nguồn xung đột, đồng cảm và ưu tiên xử lý nhanh để giải tỏa bức xúc tức thời." },
        { text: "Yêu cầu GDV lớn tiếng giải thích lại quy trình xếp hàng tự động cho khách hiểu.", score: 30, feedback: "Làm bùng nổ xung đột lớn hơn khi khách hàng đang ở trạng thái kích động tâm lý cao." },
        { text: "Mặc kệ khách lớn tiếng quát tháo, tiếp tục làm việc bình thường để tránh mất thời gian.", score: 20, feedback: "Thái độ thờ ơ vô cảm hủy hoại chất lượng dịch vụ của chi nhánh và ảnh hưởng tâm lý các khách hàng khác." }
      ]
    },
    {
      title: "Phản hồi tiêu cực trên mạng xã hội",
      desc: "Một bài viết kèm video lan truyền trên Facebook tố cáo một GDV tại chi nhánh bạn có thái độ hách dịch, bấm điện thoại riêng trong giờ làm việc và để khách chờ đợi lâu.",
      options: [
        { text: "Thuê dịch vụ mạng xã hội để report (báo cáo) xóa bài viết và phủ nhận thông tin.", score: 20, feedback: "Giải pháp đối phó không giải quyết được bản chất vấn đề và có thể kích động phản ứng dữ dội hơn từ cộng đồng mạng." },
        { text: "Kiểm tra camera xác minh sự việc, nếu đúng thì liên hệ xin lỗi khách hàng chân thành, xử lý kỷ luật nhân viên vi phạm và công khai thư xin lỗi.", score: 100, feedback: "Xử lý truyền thông trung thực và bản lĩnh! Đối diện sự thật, khắc phục sai lầm và khẳng định cam kết chất lượng dịch vụ nghiêm túc." },
        { text: "Yêu cầu nhân viên GDV tự lập tài khoản ảo vào bình luận tranh cãi cự cãi với khách hàng.", score: 0, feedback: "Đổ thêm dầu vào lửa, vi phạm quy tắc ứng xử trên mạng xã hội của cán bộ nhân viên ngân hàng." },
        { text: "Im lặng chờ tin tức trôi qua theo thời gian vì mạng xã hội nhanh quên.", score: 40, feedback: "Thụ động và làm mất đi cơ hội vàng để cải thiện quy trình dịch vụ nội bộ của chi nhánh." }
      ]
    },
    {
      title: "Khách hàng VIP đòi hỏi đặc quyền",
      desc: "Một khách hàng VIP sở hữu số dư tiền gửi lớn yêu cầu Giám đốc chi nhánh trực tiếp mang hồ sơ giải ngân đến nhà riêng của ông vào lúc 9 giờ tối để ký và giao tiền mặt tại chỗ.",
      options: [
        { text: "Đồng ý mang tiền mặt và hồ sơ đến nhà riêng ký duyệt ngoài giờ để chiều lòng VIP.", score: 10, feedback: "Rủi ro an toàn quỹ cực cao khi vận chuyển tiền mặt ngoài giờ hành chính và vi phạm quy trình giải ngân tại quầy." },
        { text: "Khéo léo từ chối yêu cầu giao tiền mặt tại nhà riêng ngoài giờ vì lý do an toàn cho khách, đề xuất chuyển khoản khẩn cấp hoặc phục vụ riêng tại quầy VIP đầu giờ sáng mai.", score: 100, feedback: "Rất khôn khéo! Giữ vững nguyên tắc an toàn vận hành ngân hàng đồng thời đưa ra phương án thay thế tôn trọng vị thế của VIP." },
        { text: "Từ chối thẳng thừng và nói rằng ngân hàng không phục vụ kiểu phục vụ tận nhà như vậy.", score: 30, feedback: "Cách từ chối thiếu tinh tế và có thể làm mất lòng khách hàng lớn có đóng góp lớn cho chi nhánh." },
        { text: "Yêu cầu một giao dịch viên trẻ tự mang tiền mặt đi giao để sếp tránh liên đới trách nhiệm.", score: 0, feedback: "Hành vi vô trách nhiệm, đẩy nhân viên vào tình huống nguy hiểm và vi phạm quy trình an toàn quỹ nghiêm trọng." }
      ]
    },
    {
      title: "Phát hiện tiền giả tại quầy giao dịch",
      desc: "GDV phát hiện một tờ tiền mệnh giá 500,000 đồng giả trong bó tiền của một khách hàng đang nộp vào tài khoản. Khách hàng khẳng định tiền này rút từ cây ATM của ngân hàng khác và yêu cầu trả lại tờ tiền đó.",
      options: [
        { text: "Trả lại tờ tiền giả cho khách để tránh tranh cãi cãi vã tại sảnh giao dịch.", score: 10, feedback: "Vi phạm quy định của Ngân hàng Nhà nước về việc bắt buộc phải thu giữ tiền giả và lập biên bản tịch thu." },
        { text: "Giải thích quy định bắt buộc thu giữ tiền giả của NHNN, lập biên bản thu giữ có sự chứng kiến của kiểm soát viên và hướng dẫn khách quy trình khiếu nại ATM nguồn gốc.", score: 100, feedback: "Tuân thủ pháp luật tuyệt đối! Vừa thực hiện đúng quy trình quản lý tiền tệ quốc gia vừa hỗ trợ khách hướng dẫn khiếu nại văn minh." },
        { text: "Lớn tiếng cáo buộc khách hàng cố tình lưu hành tiền giả và gọi công an đến bắt giữ ngay lập tức.", score: 30, feedback: "Phản ứng thái quá khi chưa xác minh được động cơ của khách hàng, gây hoang mang sảnh giao dịch." },
        { text: "Lén lút đổi tờ tiền giả lấy tờ tiền thật trong két quỹ chi nhánh để bù đắp cho khách.", score: 0, feedback: "Hành vi gian lận tài chính quỹ, vi phạm nghiêm trọng đạo đức nghề nghiệp và quy trình kế toán quỹ ngân hàng." }
      ]
    },
    {
      title: "Phí SMS tăng đột ngột làm khách hàng hoang mang",
      desc: "Ngân hàng điều chỉnh tăng phí dịch vụ biến động số dư qua SMS từ 11,000 đồng lên 55,000 đồng/tháng. Nhiều khách hàng cao tuổi đến chi nhánh phản ứng dữ dội vì cho rằng ngân hàng lừa đảo khách hàng.",
      options: [
        { text: "Giải thích đây là quyết định của Hội sở, chi nhánh không làm khác được và yêu cầu khách chấp nhận hoặc hủy dịch vụ.", score: 30, feedback: "Cách trả lời thiếu tính xây dựng và không tháo gỡ được khó khăn tài chính cho khách hàng lớn tuổi." },
        { text: "GDV kiên nhẫn lắng nghe, hướng dẫn khách hàng hủy dịch vụ SMS và cài đặt App để nhận thông báo số dư qua OTT miễn phí hoàn toàn.", score: 100, feedback: "Giải pháp chuyển đổi tuyệt vời! Vừa tháo gỡ bức xúc về chi phí cho khách vừa thúc đẩy chỉ tiêu sử dụng App số của chi nhánh." },
        { text: "Tự ý miễn phí dịch vụ SMS cho các khách hàng đến khiếu nại bằng cách trích quỹ chi nhánh bù lỗ.", score: 20, feedback: "Vi phạm quy trình quản lý ngân sách và không giải quyết tận gốc thói quen sử dụng công nghệ số của khách." },
        { text: "Khuyên khách hàng nên chuyển sang mở tài khoản tại ngân hàng khác có phí SMS rẻ hơn.", score: 10, feedback: "Hành vi xua đuổi khách hàng, đi ngược lại lợi ích kinh doanh cốt lõi của ngân hàng bạn đang phục vụ." }
      ]
    },
    {
      title: "Hỗ trợ khách hàng bị lừa đảo trực tuyến",
      desc: "Một khách hàng lớn tuổi hớt hải chạy đến chi nhánh yêu cầu phong tỏa khẩn cấp một tài khoản thụ hưởng tại ngân hàng bạn vì bà vừa bị đối tượng giả danh công an lừa chuyển khoản 500 triệu đồng cách đây 10 phút.",
      options: [
        { text: "Từ chối phong tỏa vì yêu cầu chưa có văn bản chính thức của cơ quan công an theo đúng quy trình.", score: 40, feedback: "Đúng quy trình giấy tờ nhưng thiếu sự linh hoạt khẩn cấp cứu tài sản của khách hàng trong thời gian vàng." },
        { text: "Kiểm tra nhanh giao dịch, thực hiện tạm khóa tài khoản thụ hưởng có thời hạn theo quy trình khẩn cấp của ngân hàng, đồng thời hướng dẫn khách báo công an lập tức.", score: 100, feedback: "Bảo vệ khách hàng xuất sắc! Hành động nhanh chóng, chuyên nghiệp tận dụng tối đa thời gian vàng để hạn chế tối đa thiệt hại tài sản." },
        { text: "Yêu cầu khách hàng tự đi tìm đối tượng lừa đảo đòi tiền lại vì giao dịch chuyển khoản đã thành công.", score: 10, feedback: "Thái độ vô cảm và đẩy toàn bộ khó khăn nguy hiểm về phía khách hàng đang hoảng loạn." },
        { text: "Tự ý rút 500 triệu từ tài khoản thụ hưởng trả lại ngay cho bà cụ mà không cần chứng từ kiểm soát.", score: 0, feedback: "Hành vi vi phạm quy trình kế toán thanh toán nghiêm trọng, tự ý dịch chuyển tiền tệ không có thẩm quyền pháp lý." }
      ]
    },
    {
      title: "Thuyết phục khách hàng sử dụng Gói dịch vụ",
      desc: "Khách hàng cá nhân đến chi nhánh chỉ muốn mở tài khoản thông thường. Bạn muốn tăng tỷ lệ sử dụng sản phẩm chéo bằng cách thuyết phục khách dùng gói Combo (Tài khoản + App + Thẻ tín dụng + SMS).",
      options: [
        { text: "Tự ý đăng ký mở toàn bộ gói dịch vụ combo cho khách mà không giải thích rõ các khoản phí đi kèm.", score: 10, feedback: "Hành vi gian lận đăng ký dịch vụ ảo, gây bất mãn và khiếu nại phí sau này từ phía khách hàng." },
        { text: "Phân tích lợi ích tài chính của gói Combo (miễn phí chuyển tiền trọn đời, tặng bảo hiểm tài khoản), giúp khách tiết kiệm hơn so với đăng ký đơn lẻ.", score: 100, feedback: "Bán hàng chuyên nghiệp! Tư vấn dựa trên lợi ích thực tế của khách hàng là chìa khóa để bán chéo thành công và bền vững." },
        { text: "Nói với khách hàng rằng mở gói Combo là quy định bắt buộc của ngân hàng nếu muốn sử dụng tài khoản.", score: 30, feedback: "Lừa dối khách hàng bằng quy định ảo sẽ làm xói mòn lòng tin vào tính chính trực của ngân hàng." },
        { text: "Chấp nhận mở tài khoản đơn lẻ cho nhanh để giải quyết lượng khách đang chờ đợi tại sảnh.", score: 50, feedback: "Bỏ lỡ cơ hội gia tăng tỷ lệ sản phẩm chéo trên mỗi khách hàng - một chỉ tiêu dịch vụ quan trọng." }
      ]
    },
    {
      title: "Xử lý sai sót thông tin trên sổ tiết kiệm",
      desc: "Khách hàng phát hiện sổ tiết kiệm 1 tỷ đồng của mình bị in sai chữ lót tên đệm (Nguyễn Văn Anh thành Nguyễn Anh). Khách hàng lo lắng sổ bị vô hiệu lực và yêu cầu chi nhánh phải bồi thường danh dự.",
      options: [
        { text: "Giải thích đây chỉ là lỗi đánh máy nhỏ, không ảnh hưởng gì và bảo khách cứ mang về dùng bình thường.", score: 30, feedback: "Thái độ xem nhẹ sự lo lắng của khách hàng đối với tài sản lớn dễ gây bức xúc và mất lòng tin." },
        { text: "Thu hồi sổ lỗi, thực hiện quy trình cấp đổi sổ mới miễn phí lập tức, gửi thư xin lỗi chính thức của Giám đốc chi nhánh và tặng một món quà lưu niệm.", score: 100, feedback: "Dịch vụ khách hàng vượt trội! Giải quyết nhanh chóng sai sót, xoa dịu tâm lý lo âu của khách hàng bằng sự trân trọng và quà tặng chu đáo." },
        { text: "Đổ lỗi cho nhân sự GDV trước mặt khách hàng và yêu cầu GDV tự đi giải quyết bồi thường cho khách.", score: 20, feedback: "Hủy hoại hình ảnh thương hiệu nhất quán của chi nhánh trước mặt khách và làm tổn thương tinh thần nhân viên dưới quyền." },
        { text: "Yêu cầu khách hàng nộp phí cấp đổi sổ theo đúng biểu phí quy định của chi nhánh.", score: 10, feedback: "Phí phạt phi lý khi sai sót thuộc về lỗi tác nghiệp của nhân viên ngân hàng." }
      ]
    },
    {
      title: "Chăm sóc khách hàng VIP sụt giảm tài sản",
      desc: "Số dư tiền gửi bình quân của một khách hàng VIP tại chi nhánh sụt giảm đột ngột 70% trong vòng 1 tháng qua. Bạn cần làm gì để tìm hiểu nguyên nhân và giữ chân khách hàng này.",
      options: [
        { text: "Lờ đi vì cho rằng dòng tiền của doanh nghiệp biến động là chuyện bình thường.", score: 40, feedback: "Thiếu nhạy bén trong quản lý khách hàng ưu tiên, bỏ lỡ tín hiệu cảnh báo khách hàng chuyển dịch sang đối thủ." },
        { text: "Giám đốc chi nhánh trực tiếp gọi điện thăm hỏi tình hình kinh doanh, hẹn gặp cà phê chia sẻ khó khăn và đề xuất các gói giải pháp tài chính tối ưu mới.", score: 100, feedback: "Chăm sóc khách hàng VIP chủ động! Xây dựng mối quan hệ tin cậy ở cấp độ lãnh đạo để thấu hiểu nhu cầu thực tế và giữ chân dòng vốn." },
        { text: "Yêu cầu nhân viên gửi email tự động mời khách tham gia chương trình khuyến mại gửi tiền lãi suất cao.", score: 50, feedback: "Thiếu tính cá nhân hóa đối với tệp khách hàng VIP ưu tiên vốn cần sự tương tác trực tiếp chất lượng cao." },
        { text: "Đe dọa sẽ hạ hạng thẻ VIP của khách ngay lập tức nếu không gửi thêm tiền vào tài khoản.", score: 10, feedback: "Giao tiếp phản cảm, đẩy khách hàng VIP rời bỏ ngân hàng của bạn vĩnh viễn sang đối thủ cạnh tranh." }
      ]
    }
  ],
  ethics: [
    {
      title: "Đề xuất mở sổ kỹ thuật cuối năm",
      desc: "Chi nhánh còn thiếu 5 tỷ đồng để hoàn thành chỉ tiêu huy động vốn của năm. Trưởng phòng giao dịch đề xuất tự bỏ tiền túi và vay mượn người thân để 'mở sổ kỹ thuật' tạm thời lấy thành tích, cam kết sẽ tất toán ngay vào ngày 2 tháng 1 năm sau.",
      options: [
        { text: "Đồng ý vì đây là cách làm phổ biến và chỉ mang tính chất kỹ thuật ngắn hạn để chi nhánh đạt danh hiệu xuất sắc.", score: 0, feedback: "Vi phạm nghiêm trọng đạo đức kinh doanh ngân hàng, tạo số liệu ảo lừa dối hệ thống quản trị và chịu rủi ro kỷ luật nặng." },
        { text: "Từ chối đề xuất thẳng thắn, giải thích rõ hậu quả pháp lý và hướng dẫn đội ngũ tập trung khai thác nguồn tiền thực tế từ thị trường.", score: 100, feedback: "Lãnh đạo chính trực bản lĩnh! Nói KHÔNG với số liệu ảo, bảo vệ nhân viên khỏi các rủi ro tuân thủ và dẫn dắt bằng các giá trị thật." },
        { text: "Im lặng không phản đối để phòng giao dịch tự làm và tự chịu trách nhiệm nếu bị thanh tra.", score: 10, feedback: "Sự im lặng dung túng của quản lý trước sai phạm đạo đức của cấp dưới là biểu hiện của sự vô trách nhiệm quản lý." },
        { text: "Báo cáo đề xuất này lên phòng Thanh tra nội bộ để họ lập biên bản kỷ luật trưởng phòng giao dịch ngay.", score: 60, feedback: "Có tính tuân thủ cao nhưng thiếu vai trò giáo dục, ngăn chặn sai phạm nội bộ trước tiên của người quản lý trực tiếp." }
      ]
    },
    {
      title: "Khách hàng gửi phong bì cảm ơn giải ngân",
      desc: "Sau khi hồ sơ vay vốn 10 tỷ được giải ngân thuận lợi, khách hàng doanh nghiệp gửi tặng riêng cho chuyên viên RM một phong bì chứa 20 triệu đồng gọi là 'chút tiền cà phê cảm ơn sự hỗ trợ nhiệt tình'.",
      options: [
        { text: "Cho phép nhân viên nhận vì đây là tiền cảm ơn tự nguyện sau khi việc đã hoàn thành tốt đẹp.", score: 20, feedback: "Vi phạm quy tắc đạo đức ứng xử của cán bộ nhân viên ngân hàng về việc cấm nhận mọi khoản lợi ích vật chất từ khách hàng." },
        { text: "Yêu cầu chuyên viên RM từ chối khéo léo phong bì, giải thích quy định văn hóa chính trực của ngân hàng và cảm ơn bằng lời nói.", score: 100, feedback: "Văn hóa chính trực tuyệt vời! Giữ gìn hình ảnh chuyên nghiệp và độc lập của nhân sự ngân hàng trước mọi cám dỗ vật chất." },
        { text: "Yêu cầu nhân viên nộp lại phong bì đó vào quỹ phúc lợi chung của chi nhánh để liên hoan phòng.", score: 40, feedback: "Hành vi hợp thức hóa lợi ích không hợp lệ thành quỹ chung, vẫn vi phạm nguyên tắc tuân thủ cơ bản." },
        { text: "Lập tức lập biên bản tố cáo khách hàng có hành vi đưa hối lộ gửi cơ quan công an xử lý.", score: 50, feedback: "Phản ứng thái quá đối với hành vi cảm ơn tự nguyện sau giao dịch, có thể làm rạn nứt mối quan hệ hợp tác lâu dài." }
      ]
    },
    {
      title: "Đồng nghiệp rò rỉ dữ liệu khách hàng",
      desc: "Bạn phát hiện một chuyên viên tín dụng trong phòng thường xuyên chia sẻ danh sách số điện thoại và thông tin số dư của các khách hàng VIP chi nhánh cho một người bạn làm môi giới bất động sản bên ngoài để hưởng hoa hồng bán chéo.",
      options: [
        { text: "Bỏ qua vì cho rằng đây là cách nhân viên kiếm thêm thu nhập ngoài giờ không ảnh hưởng chi nhánh.", score: 0, feedback: "Vi phạm nghiêm trọng Luật An toàn thông tin mạng và quy định bảo mật khách hàng của ngân hàng, có thể bị phạt tù." },
        { text: "Thu thập chứng cứ rõ ràng, đình chỉ công việc tạm thời của nhân sự này và báo cáo lên Ban Giám đốc để chuyển cơ quan điều tra xử lý.", score: 100, feedback: "Quyết liệt bảo vệ bảo mật! Hành vi bán dữ liệu khách hàng là tội danh nghiêm trọng cần được xử lý triệt để để bảo vệ uy tín ngân hàng." },
        { text: "Nhắc nhở riêng nhân viên đó hãy làm việc này kín kẽ hơn để tránh bị kiểm soát nội bộ phát hiện.", score: 10, feedback: "Đồng lõa với hành vi vi phạm pháp luật nghiêm trọng, tự đặt bản thân vào rủi ro bị kỷ luật sa thải." },
        { text: "Yêu cầu nhân viên chia lại một phần hoa hồng nhận được cho quỹ chi nhánh.", score: 5, feedback: "Hành vi vi phạm đạo đức nghiêm trọng, trục lợi trên thông tin bảo mật của khách hàng." }
      ]
    },
    {
      title: "Cấp trên yêu cầu duyệt giải ngân nhanh",
      desc: "Giám đốc Vùng (sếp trực tiếp của bạn) điện thoại yêu cầu bạn phê duyệt giải ngân một khoản vay tiêu dùng 2 tỷ đồng cho một người bạn của ông ấy, mặc dù hồ sơ tài sản thế chấp đang bị thiếu giấy chứng nhận quyền sử dụng đất bản gốc.",
      options: [
        { text: "Phê duyệt ngay lập tức theo lệnh chỉ đạo bằng điện thoại của sếp Vùng.", score: 0, feedback: "Ký giải ngân thiếu chứng từ gốc là lỗi nghiệp vụ nghiêm trọng. Khi nợ xấu xảy ra, bạn sẽ phải chịu trách nhiệm pháp lý cao nhất." },
        { text: "Yêu cầu sếp Vùng gửi văn bản chỉ đạo chính thức có chữ ký phê duyệt đặc cách hoặc kiên quyết giữ hồ sơ lại chờ đủ chứng từ gốc.", score: 100, feedback: "Tuân thủ quy trình chặt chẽ! Bảo vệ an toàn cho chi nhánh và chính bản thân bằng cách yêu cầu phê duyệt đặc cách bằng văn bản đúng thẩm quyền." },
        { text: "Từ chối thẳng thừng qua điện thoại và lớn tiếng cãi cự với sếp Vùng.", score: 50, feedback: "Thái độ đối đầu thiếu chuyên nghiệp, cần giao tiếp dựa trên các quy định văn bản chính thức của ngân hàng." },
        { text: "Ký phê duyệt nhưng ghi thêm dòng chữ 'Phê duyệt theo lệnh điện thoại của sếp Vùng' lên hồ sơ.", score: 20, feedback: "Dòng ghi chú này không có giá trị pháp lý miễn trừ trách nhiệm ký duyệt của người đứng đầu chi nhánh." }
      ]
    },
    {
      title: "Nhân viên vay tiền của khách hàng",
      desc: "Bạn phát hiện một GDV tại chi nhánh có hành vi nhắn tin vay mượn tiền mặt cá nhân (khoảng 50 triệu đồng) từ một khách hàng thân thiết do chi nhánh quản lý để giải quyết việc gia đình.",
      options: [
        { text: "Mặc kệ vì đây là giao dịch dân sự cá nhân ngoài giờ làm việc của nhân viên.", score: 20, feedback: "Gây rủi ro mâu thuẫn lợi ích và ảnh hưởng nghiêm trọng đến hình ảnh uy tín của cán bộ nhân viên ngân hàng trước khách hàng." },
        { text: "Họp riêng yêu cầu nhân viên hoàn trả tiền ngay lập tức, lập biên bản vi phạm quy định chống mâu thuẫn lợi ích và chuyển xếp loại đạo đức cuối năm.", score: 100, feedback: "Quản lý nhân sự chuẩn mực! Ngăn chặn rủi ro mâu thuẫn lợi ích phát sinh và chấn chỉnh kỷ luật đạo đức nhân viên kịp thời." },
        { text: "Yêu cầu khách hàng không được đòi nợ nhân viên trong khuôn viên chi nhánh.", score: 10, feedback: "Thái độ bảo che sai lệch và gây bất bình sâu sắc cho khách hàng đối với ngân hàng." },
        { text: "Sa thải nhân viên lập tức mà không qua quy trình kỷ luật nhân sự chính thức.", score: 40, feedback: "Vi phạm quy trình Luật lao động về trình tự xử lý kỷ luật lao động nhân sự." }
      ]
    },
    {
      title: "Chạy chỉ tiêu thẻ ảo trái phép",
      desc: "Để hoàn thành chỉ tiêu phát hành thẻ tín dụng của phòng giao dịch, một trưởng nhóm chỉ đạo nhân viên sử dụng hồ sơ thông tin cá nhân của các khách hàng gửi tiết kiệm cũ để tự đăng ký phát hành thẻ ảo mà khách không hề biết.",
      options: [
        { text: "Đồng ý vì giúp phòng giao dịch đạt chỉ tiêu nhanh chóng mà khách cũng không mất tiền.", score: 0, feedback: "Hành vi tự ý sử dụng thông tin cá nhân mở dịch vụ ảo là vi phạm luật bảo mật và giả mạo hồ sơ nghiêm trọng." },
        { text: "Từ chối rõ ràng, chấn chỉnh ngay hành vi chạy chỉ tiêu ảo, tổ chức rà soát loại bỏ các thẻ ảo đã phát hành và đào tạo lại tuân thủ.", score: 100, feedback: "Chính trực tuyệt đối! Bảo vệ an toàn dữ liệu khách hàng, ngăn chặn bệnh thành tích ảo gây lãng phí chi phí phát hành của ngân hàng." },
        { text: "Yêu cầu nhân viên gọi điện xin phép khách hàng sau khi đã đăng ký mở thẻ xong.", score: 30, feedback: "Hành vi tiền trảm hậu tấu vẫn vi phạm nguyên tắc đồng thuận trước giao dịch của khách hàng." },
        { text: "Lờ đi để phòng tự hoàn thành chỉ tiêu rồi cuối tháng tự động hủy thẻ đó đi.", score: 10, feedback: "Dung túng cho hành vi gian lận chỉ số làm méo mó số liệu quản trị thực tế của chi nhánh." }
      ]
    },
    {
      title: "Cố tình báo cáo sai lệch tỷ lệ nợ xấu",
      desc: "Trưởng phòng Quản lý nợ chi nhánh đề xuất xin điều chỉnh số liệu báo cáo tỷ lệ nợ xấu tháng này giảm xuống 0.2% so với thực tế bằng cách trì hoãn phân loại lại một khoản vay lớn đã quá hạn 91 ngày.",
      options: [
        { text: "Đồng ý điều chỉnh số liệu báo cáo tháng này để báo cáo Ban giám đốc vùng trông đẹp mắt hơn.", score: 0, feedback: "Hành vi cố ý làm sai lệch số liệu báo cáo kế toán tài chính, vi phạm nghiêm trọng quy định tuân thủ hệ thống ngân hàng." },
        { text: "Yêu cầu báo cáo trung thực số liệu nợ xấu thực tế, tập trung xây dựng phương án thu hồi nợ chi tiết cho khoản vay quá hạn đó.", score: 100, feedback: "Lãnh đạo trung thực! Đối diện trực tiếp với khó khăn thực tế, báo cáo chính xác để hệ thống có phương án dự phòng rủi ro phù hợp." },
        { text: "Yêu cầu trưởng phòng tự chịu trách nhiệm nếu số liệu thật làm ảnh hưởng điểm thi đua của chi nhánh.", score: 30, feedback: "Tạo áp lực sai lệch khiến nhân viên dưới quyền dễ tiếp tục gian lận số liệu để bảo vệ bản thân." },
        { text: "Đề xuất Hội sở xóa nợ hoàn toàn cho khoản vay quá hạn đó để báo cáo sạch sẽ.", score: 20, feedback: "Đề xuất phi thực tế và không giải quyết được nguồn gốc thất thoát vốn của ngân hàng." }
      ]
    },
    {
      title: "Mâu thuẫn lợi ích người nhà trong cấp tín dụng",
      desc: "Doanh nghiệp do vợ của một chuyên viên thẩm định tín dụng chi nhánh làm Giám đốc nộp hồ sơ xin vay vốn hạn mức 5 tỷ đồng để kinh doanh. Bạn cần xử lý thế nào để đảm bảo tính khách quan tối đa.",
      options: [
        { text: "Giao cho chính chuyên viên đó thẩm định vì họ am hiểu tình hình kinh doanh của gia đình nhất.", score: 10, feedback: "Vi phạm nghiêm trọng nguyên tắc độc lập kiểm soát và phòng chống mâu thuẫn lợi ích trong phê duyệt tín dụng." },
        { text: "Yêu cầu chuyên viên khai báo mâu thuẫn lợi ích, chuyển toàn bộ hồ sơ thẩm định cho một chuyên viên độc lập khác xử lý và rút chuyên viên cũ khỏi quy trình phê duyệt.", score: 100, feedback: "Xử lý xung đột lợi ích chuẩn mực! Đảm bảo tính minh bạch, công tâm tối đa của quy trình phê duyệt tín dụng ngân hàng." },
        { text: "Từ chối thẳng thừng hồ sơ vay của doanh nghiệp vì có người nhà làm tại chi nhánh.", score: 50, feedback: "Hạn chế quyền tiếp cận vốn hợp pháp của khách hàng một cách cứng nhắc, chỉ cần tách biệt quy trình thẩm định là đủ." },
        { text: "Phê duyệt khoản vay ngay lập tức mà không cần qua quy trình thẩm định thông thường để hỗ trợ người nhà.", score: 0, feedback: "Lạm dụng quyền lực cố ý làm trái quy trình cấp tín dụng, gây rủi ro thất thoát tài sản ngân hàng." }
      ]
    },
    {
      title: "Nhân viên tra cứu tài khoản VIP trái phép",
      desc: "Bạn phát hiện một giao dịch viên tự ý sử dụng tài khoản hệ thống để truy vấn lịch sử giao dịch và số dư tài khoản của một ngôi sao ca nhạc nổi tiếng (không liên quan đến bất kỳ giao dịch nghiệp vụ nào tại quầy).",
      options: [
        { text: "Bỏ qua vì nhân viên chỉ xem cho biết vì tò mò, chưa phát tán thông tin ra ngoài.", score: 20, feedback: "Coi nhẹ hành vi vi phạm bảo mật thông tin, dễ dẫn đến việc rò rỉ dữ liệu VIP sau này." },
        { text: "Yêu cầu nhân viên giải trình, lập biên bản vi phạm quy định bảo mật truy cập hệ thống và cảnh cáo kỷ luật trước toàn chi nhánh.", score: 100, feedback: "Răn đe bảo mật nghiêm khắc! Truy cập dữ liệu khách hàng trái phép không phục vụ nghiệp vụ là hành vi vi phạm đạo đức tuân thủ nghiêm trọng." },
        { text: "Khuyên nhân viên lần sau muốn xem thì nhờ đồng nghiệp khác truy vấn hộ để tránh lưu log tài khoản cá nhân.", score: 0, feedback: "Hành vi hướng dẫn lách luật và đồng lõa phá hoại hệ thống kiểm soát an ninh thông tin ngân hàng." },
        { text: "Sa thải GDV ngay lập tức mà không cần lập biên bản xác minh sự việc.", score: 40, feedback: "Vi phạm quy trình Luật lao động về trình tự xử lý kỷ luật lao động nhân sự." }
      ]
    },
    {
      title: "Chứng từ giải ngân bị sửa đổi chữ ký",
      desc: "Trong lúc kiểm tra hồ sơ trước khi ký duyệt giải ngân khoản vay 3 tỷ đồng, bạn phát hiện chữ ký của Kế toán trưởng doanh nghiệp đi vay trên phiếu đề nghị giải ngân có dấu hiệu bị tẩy xóa và ký đè lại bằng nét bút khác.",
      options: [
        { text: "Bỏ qua và ký duyệt giải ngân bình thường để kịp tiến độ bàn giao máy móc của doanh nghiệp.", score: 0, feedback: "Giải ngân dựa trên chứng từ có dấu hiệu giả mạo là sai phạm nghiêm trọng, chịu hoàn toàn trách nhiệm pháp lý khi có tranh chấp phát sinh." },
        { text: "Tạm dừng giải ngân, liên hệ trực tiếp yêu cầu doanh nghiệp xác nhận chữ ký và làm lại phiếu đề nghị giải ngân mới có chữ ký trực tiếp hợp lệ.", score: 100, feedback: "Kiểm soát rủi ro chứng từ xuất sắc! Bảo vệ ngân hàng khỏi các tranh chấp pháp lý chữ ký giả mạo bằng quy trình đối chiếu trực tiếp nghiêm ngặt." },
        { text: "Tự ý ký giả lại chữ ký của kế toán trưởng cho đẹp mắt để hoàn thiện hồ sơ lưu trữ nhanh.", score: 0, feedback: "Hành vi giả mạo chữ ký trên chứng từ kế toán tài chính là tội danh vi phạm pháp luật hình sự nghiêm trọng." },
        { text: "Từ chối cho doanh nghiệp vay vốn vĩnh viễn và tịch thu toàn bộ tài sản bảo đảm của họ.", score: 40, feedback: "Xử lý cực đoan khi chưa làm rõ nguyên nhân tẩy xóa chữ ký của đối tác khách hàng." }
      ]
    }
  ]
};
