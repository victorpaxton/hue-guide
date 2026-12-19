import type { QuizQuestion, Stop } from "@/types/heritage";

import { buildStory, pair } from "../story";
import { austin, display, grounds } from "../thien-mu-sources";

const { story, question } = buildStory("xe-thich-quang-duc", {
  open: pair(
    "Ở điểm dừng này, câu chuyện có nhắc đến việc Hòa thượng Thích Quảng Đức tự thiêu và một bức ảnh ghi lại sự kiện ấy. Nếu bạn muốn, bạn có thể bỏ qua phần này và tiếp tục đến điện Đại Hùng. Bạn cũng có thể nghe câu chuyện từ xa mà không cần đến gần ảnh.",
    "This stop discusses the self-immolation of the Buddhist monk Thích Quảng Đức and a photograph of the event. If you prefer, you can skip this stop and continue to Đại Hùng Hall. You can also listen from a distance without approaching the photograph."
  ),
  shelter: pair(
    "Trong khuôn viên chùa, phía sau chính điện, có một gian nhà mái ngói dành để giữ một chiếc ô tô. Hãy thử bắt đầu từ một câu hỏi về nơi chiếc xe đang đứng. Vì sao một chiếc xe gắn với một sự kiện ở Sài Gòn lại được đưa ra tận Huế?",
    "In the pagoda grounds, behind the main hall, a tiled shelter houses a car. Let’s begin with a question about where it stands. Why was a car associated with an event in Saigon brought all the way to Huế?"
  ),
  model: pair(
    "Đây là chiếc Austin A95 Westminster màu xanh dương. Nếu nhìn từ phía trước, bạn có thể nhận ra biểu tượng Austin trên nắp xe. Những đường viền kim loại dọc thân xe và tay nắm cửa vẫn còn.",
    "It’s a blue Austin A95 Westminster. From the front you may be able to pick out the Austin emblem on the bonnet. The strips of metal trim along the body and the door handles are still there."
  ),
  plate: pair(
    "Trong bài giới thiệu về hiện vật, VietNamNet ghi lại biển số xe là DBA 599. Một dòng chữ ngắn ấy giúp phân biệt chiếc xe cụ thể này với những chiếc khác cùng dòng, cùng màu.",
    "In its account of the exhibit, VietNamNet records the registration as DBA 599. Those few letters and numbers distinguish this particular car from others of the same model and colour."
  ),
  owner: pair(
    "Người ta thường gọi tắt là xe của Hòa thượng Thích Quảng Đức. Cách gọi ấy dễ gây hiểu lầm. Hòa thượng là người đã đi trên xe. Còn theo VietNamNet, chiếc xe thuộc gia đình cư sĩ Trần Quang Thuận, được cho mượn để chở ngài.",
    "You may hear it called Thích Quảng Đức’s car. That shorthand can be misleading. The monk was a passenger. According to VietNamNet, the car belonged to the family of the lay Buddhist Trần Quang Thuận, who lent it for the journey."
  ),
  monk: pair(
    "Trước khi nói về chuyến đi, xin được kể đôi điều về người ngồi trên xe. Hòa thượng Thích Quảng Đức sinh năm 1897 tại huyện Vạn Ninh, tỉnh Khánh Hòa. Trong nhiều năm hoằng pháp, ngài tham gia dựng chùa và trùng tu các ngôi chùa.",
    "Before we talk about the journey, a little about the passenger. Thích Quảng Đức was born in 1897 in Vạn Ninh District, Khánh Hòa Province. Over many years of Buddhist teaching, he helped establish and restore temples."
  ),
  abbot: pair(
    "Ngôi chùa cuối cùng ngài làm trụ trì là chùa Quán Thế Âm ở thành phố Hồ Chí Minh ngày nay. Bạn hãy nhớ tên chùa này, vì lát nữa ta sẽ nghe một tên chùa khác cũng ở thành phố ấy.",
    "The last temple where he served as abbot was Quán Thế Âm in what is now Ho Chi Minh City. Keep that name in mind. We’re about to hear of a different temple in the same city."
  ),
  start: pair(
    "Ngày 11 tháng 6 năm 1963, chiếc Austin chở Hòa thượng đi từ chùa Ấn Quang ở Sài Gòn. Vậy điểm khởi hành của chuyến đi hôm ấy là Ấn Quang, còn Thiên Mụ là nơi giữ chiếc xe về sau.",
    "On 11 June 1963 the Austin carried the monk from Ấn Quang Pagoda in Saigon. So the journey that day began at Ấn Quang. Thiên Mụ is where the car was later preserved."
  ),
  end: pair(
    "Xe đến giao lộ Phan Đình Phùng và Lê Văn Duyệt. Hai tên đường ấy thuộc về bản đồ Sài Gòn thời bấy giờ. Theo VietNamNet, ngày nay đó là giao lộ Cách Mạng Tháng Tám và Nguyễn Đình Chiểu.",
    "The car reached the intersection of Phan Đình Phùng and Lê Văn Duyệt streets. Those names belong to the map of Saigon at the time. VietNamNet identifies the junction today as Cách Mạng Tháng Tám and Nguyễn Đình Chiểu."
  ),
  protest: pair(
    "Tại đó, Hòa thượng Thích Quảng Đức tự thiêu để phản đối chính sách kỳ thị và đàn áp Phật giáo của chính quyền Ngô Đình Diệm. Câu chuyện về chiếc xe gắn liền với cuộc đấu tranh đòi bình đẳng tôn giáo và tự do tín ngưỡng lúc bấy giờ.",
    "There, Thích Quảng Đức died by self-immolation in protest against the Ngô Đình Diệm government’s discrimination against and repression of Buddhists. The car’s history is bound up with the struggle for religious equality and freedom of belief at that time."
  ),
  photo: pair(
    "Trong bức ảnh ghi lại sự kiện, chiếc Austin xuất hiện ở phía sau với nắp xe mở lên. Hôm nay, trong gian trưng bày ở Huế, chính chiếc xe lại ở phía trước, còn bức ảnh được đặt phía sau. Bạn không cần nhìn vào ảnh để hiểu mối liên hệ ấy.",
    "In the photograph of the event, the Austin appears in the background with its bonnet raised. In the display here in Huế, the car is in front and the photograph behind it. You don’t need to look at the picture to understand that connection."
  ),
  evidence: pair(
    "Sau sự kiện, cảnh sát giữ chiếc xe làm vật chứng. Rồi ông Trần Quang Thuận nhận lại xe. Từ đây, câu chuyện trở về với câu hỏi lúc chúng ta mới đến. Vì sao ông lại chọn gửi xe cho chùa Thiên Mụ?",
    "After the event, police held the car as evidence. Trần Quang Thuận later recovered it. Now we can return to the question we began with. Why did he choose to send it to Thiên Mụ?"
  ),
  student: pair(
    "Trên báo Tuổi Trẻ, nhà nghiên cứu lịch sử Phật giáo Trần Đình Sơn kể rằng ông Thuận từng tu tập chính tại ngôi chùa này, với pháp danh Thích Trí Không. Sau đó ông sang Anh học, hoàn tục rồi trở về làm việc ở Sài Gòn.",
    "In Tuổi Trẻ, historian of Buddhism Trần Đình Sơn explains that Thuận had practised at this very pagoda under the Dharma name Thích Trí Không. He later studied in Britain, returned to lay life and went back to work in Saigon."
  ),
  teacher: pair(
    "Vị thầy của ông là Hòa thượng Thích Đôn Hậu, khi ấy đang trụ trì chùa Thiên Mụ. Mối quan hệ giữa người học trò với thầy và với ngôi chùa cũ giúp ta hiểu vì sao hành trình của chiếc xe lại tiếp tục đến Huế.",
    "His teacher was Thích Đôn Hậu, then abbot of Thiên Mụ. The connection between a former pupil, his teacher and the temple where he trained explains why the car’s journey continued to Huế."
  ),
  gift: pair(
    "Ông Thuận đã cúng dường chiếc Austin cho chùa Thiên Mụ. Sau khi được chuyển từ Sài Gòn ra Huế, chiếc xe ở lại đây. Các thầy lau chùi, bảo dưỡng xe để gìn giữ hiện vật.",
    "Thuận donated the Austin to Thiên Mụ. After its transfer from Saigon to Huế the car remained here. The monks clean and maintain it to preserve this physical record."
  ),
  record: pair(
    "Quanh nơi trưng bày có hình ảnh và bảng thuyết minh bằng tiếng Việt và tiếng Anh. Nếu muốn đọc thêm, bạn có thể dành chút thời gian ở đây. Còn nếu muốn đi tiếp, mời bạn cùng tôi trở về với không gian thờ tự ở điện Đại Hùng.",
    "Photographs and explanatory panels in Vietnamese and English accompany the car. Take a little time here if you’d like to read more. When you’re ready, we’ll return to the place of worship at Đại Hùng Hall."
  ),
});

const quiz: QuizQuestion[] = [
  question("place", "shelter",
    pair("Gian nhà giữ xe nằm ở đâu?", "Where is the car shelter?"),
    [pair("Sau chính điện", "Behind the main hall"), pair("Trong tháp", "Inside the tower"), pair("Ở bến sông", "At the landing"), pair("Trên tam quan", "Above the gate")],
    pair("Chiếc xe được giữ trong gian nhà mái ngói sau điện.", "A tiled shelter behind the hall houses the car.")),
  question("place", "model",
    pair("Dấu hiệu nào ở đầu xe cho biết hãng sản xuất?", "What identifies the maker at the front of the car?"),
    [pair("Biểu tượng Austin", "Austin emblem"), pair("Đường viền thân xe", "Body trim"), pair("Tay nắm cửa", "Door handles"), pair("Màu sơn", "Paint colour")],
    pair("Biểu tượng nằm trên nắp xe.", "The emblem is on the bonnet.")),
  question("place", "plate",
    pair("Biển số được ghi lại là gì?", "Which registration is recorded?"),
    [pair("DBA 599", "DBA 599"), pair("DBA 955", "DBA 955"), pair("DAB 599", "DAB 599"), pair("BAD 995", "BAD 995")],
    pair("DBA 599 là biển số, còn A95 là ký hiệu dòng xe.", "DBA 599 is the registration, while A95 identifies the model.")),
  question("meaning", "owner",
    pair("Vì sao nói chiếc xe từng chở Hòa thượng thay vì xe của ngài?", "Why describe it as the car that carried the monk?"),
    [pair("Ngài đi trên chiếc xe mượn", "He travelled in a borrowed car"), pair("Ngài chế tạo xe", "He built it"), pair("Ngài bán xe", "He sold it"), pair("Xe chưa từng chở ngài", "He never rode in it")],
    pair("Gia đình ông Thuận cho mượn xe.", "Trần Quang Thuận’s family lent the car.")),
  question("history", "monk",
    pair("Hòa thượng Thích Quảng Đức sinh ở tỉnh nào?", "In which province was Thích Quảng Đức born?"),
    [pair("Khánh Hòa", "Khánh Hòa"), pair("Quảng Trị", "Quảng Trị"), pair("Bình Định", "Bình Định"), pair("Quảng Nam", "Quảng Nam")],
    pair("Ngài sinh ở Vạn Ninh, Khánh Hòa.", "He was born in Vạn Ninh, Khánh Hòa.")),
  question("history", "abbot",
    pair("Ngài làm trụ trì lần cuối ở chùa nào?", "Where did he last serve as abbot?"),
    [pair("Quán Thế Âm", "Quán Thế Âm"), pair("Ấn Quang", "Ấn Quang"), pair("Thiên Mụ", "Thiên Mụ"), pair("Từ Hiếu", "Từ Hiếu")],
    pair("Quán Thế Âm là nơi ngài trụ trì sau cùng.", "His last abbacy was at Quán Thế Âm.")),
  question("place", "start",
    pair("Chuyến đi ngày 11 tháng 6 bắt đầu tại đâu?", "Where did the journey on 11 June begin?"),
    [pair("Chùa Ấn Quang", "Ấn Quang Pagoda"), pair("Chùa Thiên Mụ", "Thiên Mụ Pagoda"), pair("Chùa Từ Hiếu", "Từ Hiếu Pagoda"), pair("Chùa Tây Thiên", "Tây Thiên Pagoda")],
    pair("Xe khởi hành ở Sài Gòn, không phải ở Huế.", "The journey began in Saigon, not Huế.")),
  question("place", "end",
    pair("Hai tên đường nào gắn với điểm đến năm 1963?", "Which street names marked the destination in 1963?"),
    [pair("Phan Đình Phùng và Lê Văn Duyệt", "Phan Đình Phùng and Lê Văn Duyệt"), pair("Lê Lợi và Hùng Vương", "Lê Lợi and Hùng Vương"), pair("Hà Nội và Đống Đa", "Hà Nội and Đống Đa"), pair("Lê Duẩn và Hai Bà Trưng", "Lê Duẩn and Hai Bà Trưng")],
    pair("Đó là tên đường được dùng vào thời điểm ấy.", "These are the names used at the time.")),
  question("meaning", "protest",
    pair("Cuộc phản đối gắn với yêu cầu nào?", "What demand was central to the protest?"),
    [pair("Bình đẳng tôn giáo", "Religious equality"), pair("Thay đổi giao thông", "Traffic reform"), pair("Mở trường học", "Opening schools"), pair("Trùng tu di tích", "Restoring monuments")],
    pair("Ngài phản đối chính sách kỳ thị Phật giáo.", "He protested discrimination against Buddhists.")),
  question("meaning", "photo",
    pair("Chi tiết nào nối hiện vật với bức ảnh lịch sử?", "What connects the exhibit with the historical photograph?"),
    [pair("Chiếc Austin xuất hiện trong ảnh", "The Austin appears in the picture"), pair("Ảnh chụp tại Huế", "The picture was taken in Huế"), pair("Ảnh chụp lễ nhận xe", "It shows the donation"), pair("Ảnh do hãng xe chụp", "The maker took it")],
    pair("Trong ảnh, xe ở phía sau.", "In the photograph the car is in the background.")),
  question("history", "evidence",
    pair("Trước khi ông Thuận nhận lại, xe được giữ với tư cách gì?", "Why was the car held before its return?"),
    [pair("Vật chứng", "Evidence"), pair("Xe công vụ", "An official vehicle"), pair("Xe mẫu", "A demonstration car"), pair("Hàng xuất khẩu", "An export")],
    pair("Cảnh sát giữ xe làm vật chứng rồi xe được trả lại.", "Police held it as evidence before it was returned.")),
  question("history", "student",
    pair("Pháp danh của ông Thuận khi tu tập là gì?", "What was Thuận’s Dharma name?"),
    [pair("Thích Trí Không", "Thích Trí Không"), pair("Thích Đôn Hậu", "Thích Đôn Hậu"), pair("Thích Quảng Đức", "Thích Quảng Đức"), pair("Trừng Nguyên", "Trừng Nguyên")],
    pair("Ông từng tu ở Thiên Mụ với pháp danh Thích Trí Không.", "He practised here as Thích Trí Không.")),
  question("meaning", "teacher",
    pair("Điều gì giúp giải thích việc chọn Thiên Mụ?", "What helps explain the choice of Thiên Mụ?"),
    [pair("Thầy của ông Thuận trụ trì ở đây", "Thuận’s teacher was abbot here"), pair("Xe được chế tạo tại Huế", "The car was built in Huế"), pair("Chuyến đi bắt đầu tại đây", "The journey began here"), pair("Đây là nơi chụp ảnh", "The photo was taken here")],
    pair("Ông Thuận từng tu học với Hòa thượng Thích Đôn Hậu.", "Thuận had studied under Thích Đôn Hậu.")),
  question("history", "gift",
    pair("Ai đã cúng dường xe cho chùa?", "Who donated the car to the pagoda?"),
    [pair("Trần Quang Thuận", "Trần Quang Thuận"), pair("Trần Đình Sơn", "Trần Đình Sơn"), pair("Thích Đôn Hậu", "Thích Đôn Hậu"), pair("Thích Quảng Đức", "Thích Quảng Đức")],
    pair("Ông Thuận tặng xe sau khi nhận lại.", "Thuận made the donation after recovering the car.")),
  question("meaning", "record",
    pair("Những gì giúp người xem tìm hiểu bối cảnh của xe?", "What helps visitors understand the car’s history?"),
    [pair("Ảnh và thuyết minh song ngữ", "Photographs and bilingual panels"), pair("Một bản đồ sao", "A star chart"), pair("Một bộ nhạc cụ", "Musical instruments"), pair("Một mô hình động cơ", "An engine model")],
    pair("Các bảng dùng tiếng Việt và tiếng Anh.", "The panels use Vietnamese and English.")),
];

export const xeThichQuangDuc: Stop = {
  id: "thien-mu-hue.xe-thich-quang-duc",
  order: 3,
  name: pair("Chiếc xe từng chở Hòa thượng Thích Quảng Đức", "The car that carried Thích Quảng Đức"),
  summary: pair("Vì sao một chiếc Austin gắn với Sài Gòn năm 1963 lại được gìn giữ tại Thiên Mụ?", "How did an Austin associated with Saigon in 1963 come to be preserved at Thiên Mụ?"),
  story,
  facts: [
    {
      label: pair("Chiếc Austin", "The Austin"),
      value: pair("Xe Austin A95 Westminster màu xanh mang biển số DBA 599.", "The blue Austin A95 Westminster bears the registration DBA 599."),
      sources: [display],
    },
    {
      label: pair("Hai thành phố", "Two cities"),
      value: pair("Chuyến đi ngày 11 tháng 6 năm 1963 diễn ra ở Sài Gòn. Xe về sau được đưa ra Huế.", "The journey on 11 June 1963 took place in Saigon. The car was later brought to Huế."),
      sources: [austin, display],
    },
    {
      label: pair("Tình thầy trò", "Teacher and pupil"),
      value: pair("Người tặng xe, Trần Quang Thuận, từng là đệ tử của Hòa thượng Thích Đôn Hậu tại Thiên Mụ.", "The donor, Trần Quang Thuận, was a former pupil of Thích Đôn Hậu at Thiên Mụ."),
      sources: [austin],
    },
  ],
  suggestedQuestions: [
    pair("Vì sao xe được đưa ra Huế?", "Why did the car come to Huế?"),
    pair("Ông Thuận gắn với chùa thế nào?", "How was Thuận connected to the pagoda?"),
    pair("Bảng thuyết minh kể gì về năm 1963?", "What do the panels explain about 1963?"),
  ],
  quiz,
  coords: { latitude: 16.45325, longitude: 107.54458 },
  coordsVerified: false,
  triggerRadiusM: 25,
  sources: [austin, display, grounds],
};
