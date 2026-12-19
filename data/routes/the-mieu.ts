import type { QuizQuestion, Source, Stop } from "@/types/heritage";

import { altars, heritage } from "../dai-noi-sources";
import { buildStory, pair } from "../story";

const ceremony: Source = {
  publisher: "Báo Điện tử Chính phủ",
  title: "Báo Điện tử Chính phủ — Hoàng cung Huế dựng nêu báo hiệu Tết đến (28/01/2019)",
  url: "https://baochinhphu.vn/hoang-cung-hue-dung-neu-bao-hieu-tet-den-102251493.htm",
};

const { story, question } = buildStory("the-mieu", {
  purpose: pair(
    "Ở điện Kiến Trung, chúng ta vừa nghe chuyện về nơi ở của hai vị vua cuối triều Nguyễn. Còn tại điểm dừng này, câu chuyện bắt đầu từ một câu hỏi khác. Sau khi một vị vua qua đời, nhà vua có được lập án thờ ở đây hay không?",
    "At Kiến Trung Palace, we heard about the home of the last two Nguyễn emperors. Here, our story begins with a different question. When an emperor died, was an altar always set up for him in this temple?"
  ),
  temple: pair(
    "Nơi bạn đang dừng chân có tên đầy đủ là Thế Tổ Miếu, thường gọi tắt là Thế Miếu. Đây là nơi thờ các vị vua triều Nguyễn. Trong Hoàng thành Huế còn có những nơi thờ tự khác, như Triệu Miếu, Thái Miếu, Hưng Miếu và điện Phụng Tiên.",
    "The full name of this temple is Thế Tổ Miếu, usually shortened to Thế Miếu. It honours emperors of the Nguyễn dynasty. Other places of worship within the Imperial City include Triệu Miếu, Thái Miếu, Hưng Miếu and Phụng Tiên Hall."
  ),
  founding: pair(
    "Thế Miếu được khởi dựng năm 1821, năm thứ hai dưới triều vua Minh Mạng. Bạn còn nhớ kiểu kiến trúc trùng thiềm điệp ốc ở điện Thái Hòa không? Ở Thế Miếu, bạn cũng gặp cách kết hợp hai nếp nhà trước và sau như thế.",
    "Construction of Thế Miếu began in 1821, the second year of Minh Mạng’s reign. Do you remember the architectural arrangement called trùng thiềm điệp ốc at Thái Hòa Palace? Here at the temple you’ll find that same combination of a front and a rear building."
  ),
  bays: pair(
    "Nhìn theo chiều ngang của ngôi miếu, hãy thử để ý cách các hàng cột chia ngôi nhà thành từng gian. Nhà phía trước, gọi là tiền doanh, có mười một gian và hai chái. Nhà chính phía sau, gọi là chính doanh, có chín gian và hai chái kép.",
    "Look across the width of the temple and notice how the columns divide the building into bays. The front building, called the tiền doanh, has eleven bays and two side wings. The main building behind it, the chính doanh, has nine bays and two double wings."
  ),
  arrangement: pair(
    "Chữ gian còn giúp bạn hiểu cách sắp đặt các án thờ bên trong. Án thờ là bàn thờ. Ở Thế Miếu, mỗi vị vua được thờ trong một gian riêng. Muốn tìm hiểu cách bố trí ấy, bạn hãy bắt đầu từ gian chính giữa.",
    "The idea of a bay also helps explain the arrangement of the altars inside. The Vietnamese term for an altar is án thờ. At Thế Miếu, each emperor honoured here has a separate bay. To understand the arrangement, start with the one in the centre."
  ),
  centre: pair(
    "Ở gian giữa là án thờ vua Gia Long cùng hai hoàng hậu Thừa Thiên và Thuận Thiên. Trong tên hiệu đầy đủ của vua Gia Long là Thế Tổ Cao Hoàng Đế, bạn sẽ nhận ra hai chữ Thế Tổ mà chúng ta vừa nghe trong tên ngôi miếu.",
    "The central altar honours Gia Long and two empresses, Thừa Thiên and Thuận Thiên. Listen to Gia Long’s full imperial title: Thế Tổ Cao Hoàng Đế. You may recognize the words Thế Tổ from the name of the temple."
  ),
  neighbours: pair(
    "Từ gian giữa, chúng ta lần sang hai gian liền kề. Trong cách gọi ở đây, gian tả nhất là nơi thờ vua Minh Mạng và hoàng hậu. Gian hữu nhất là nơi thờ vua Thiệu Trị và hoàng hậu. Như vậy, chữ nhất trong tả nhất và hữu nhất cho bạn biết đó là gian đầu tiên tính từ giữa ra mỗi bên.",
    "From the centre, move out to the adjoining bay on either side. The bay known as tả nhất honours Minh Mạng and his empress. The one called hữu nhất honours Thiệu Trị and his empress. In both names, nhất means first. It tells you that this is the first bay out from the centre on that side."
  ),
  nextPair: pair(
    "Đi thêm một gian về mỗi phía, bạn sẽ gặp hai tên gọi tả nhị và hữu nhị. Tả nhị là nơi thờ vua Tự Đức và hoàng hậu. Hữu nhị là nơi thờ vua Kiến Phúc. Như vậy, chỉ cần biết vị trí gian giữa, bạn đã có một điểm mốc để hình dung các gian còn lại.",
    "Move one more bay out on each side and the names become tả nhị and hữu nhị. Tả nhị honours Tự Đức and his empress. Hữu nhị honours Kiến Phúc. Once you know where the centre is, you have a reference point for the rest of the temple."
  ),
  seven: pair(
    "Ở hai gian kế tiếp là án thờ vua Đồng Khánh và án thờ vua Khải Định. Nếu đếm từ nãy đến giờ, chúng ta có một án thờ ở giữa và ba án thờ về mỗi bên. Đó là bảy án thờ vua trong Thế Miếu trước năm 1958.",
    "The next two bays hold the altars of Đồng Khánh and Khải Định. If you’ve been counting, we now have one altar in the centre and three on each side. Those were the seven imperial altars in Thế Miếu before 1958."
  ),
  rule: pair(
    "Bây giờ, hãy trở lại câu hỏi lúc đầu. Có phải vị vua nào cũng được lập án thờ ở đây không? Theo gia pháp của dòng họ Nguyễn, những vị vua bị xếp vào diện gọi là xuất đế hoặc phế đế không được thờ trong Thế Miếu. Vì vậy, danh sách các vua từng trị vì và danh sách những người được thờ ở đây không hoàn toàn trùng nhau.",
    "Let’s return to our opening question. Did every emperor receive an altar here? Under Nguyễn family rules, rulers placed in the categories known as xuất đế or phế đế were excluded from worship at Thế Miếu. So the list of emperors who reigned and the list of those honoured here were not quite the same."
  ),
  change: pair(
    "Theo bài viết của Báo Lâm Đồng đăng trên Vietnam.vn, một thay đổi diễn ra vào tháng mười năm 1958. Hội đồng Nguyễn Phúc Tộc đã rước án thờ của ba vị vua Hàm Nghi, Thành Thái và Duy Tân vào Thế Miếu. Cả ba trước đó đều bị xếp vào diện xuất đế.",
    "According to an account by Báo Lâm Đồng published on Vietnam.vn, a change came in October 1958. The Nguyễn Phúc Family Council brought the altars of three emperors into Thế Miếu: Hàm Nghi, Thành Thái and Duy Tân. All three had previously been classed as xuất đế."
  ),
  additions: pair(
    "Bạn còn nhớ cách đếm các gian từ giữa ra hai bên chứ? Án thờ vua Hàm Nghi được đặt ở gian tả tứ, vua Thành Thái ở gian tả ngũ, còn vua Duy Tân ở gian hữu tứ. Cộng thêm ba án thờ này, số án thờ vua trong miếu tăng từ bảy lên mười.",
    "Remember how we counted the bays out from the centre? Hàm Nghi’s altar was placed in tả tứ, Thành Thái’s in tả ngũ and Duy Tân’s in hữu tứ. With these three additions, the number of imperial altars rose from seven to ten."
  ),
  companions: pair(
    "Ra ngoài ngôi miếu chính, bạn còn có thể tìm hiểu về Tả Tùng Tự và Hữu Tùng Tự. Hai công trình này là nơi thờ các công thần, tức những người có công lớn với triều đình.",
    "Beyond the main temple, two other shrines in this complex are called Tả Tùng Tự and Hữu Tùng Tự. They honour people who rendered distinguished service to the court."
  ),
  tet: pair(
    "Trước khi rời miếu, mời bạn hình dung một ngày giáp Tết ở khoảng sân này. Ngày hai mươi ba tháng Chạp, trước Tết Kỷ Hợi năm 2019, khu vực Hiển Lâm Các và Thế Miếu là một trong những nơi diễn ra lễ Thướng Tiêu. Đó là tên gọi của lễ dựng cây nêu báo hiệu Tết đến.",
    "Before we leave, picture the temple grounds in the days leading up to Lunar New Year. On the twenty-third day of the last lunar month before Tết in 2019, the area around Hiển Lâm Pavilion and Thế Miếu was one of the settings for Thướng Tiêu. That’s the name of the ceremony of raising a tall pole, the cây nêu, to announce the arrival of Tết."
  ),
  procession: pair(
    "Theo tường thuật của Báo Điện tử Chính phủ, đoàn rước nêu khởi hành từ cửa Hiển Nhơn trong tiếng tiểu nhạc. Tại Thế Miếu, hương án và lễ phẩm đã được bày sẵn. Sau phần nghi lễ trong tiếng đại nhạc, mười người lính cùng dựng cây nêu lên.",
    "Vietnamese Government News describes the procession leaving Hiển Nhơn Gate to the sound of the small court ensemble, tiểu nhạc. At Thế Miếu, an incense table and offerings were ready. After the rites, accompanied by the grand ensemble, đại nhạc, ten soldiers raised the pole together."
  ),
  wishes: pair(
    "Trong đời sống cung đình, lễ dựng nêu còn gửi gắm những lời cầu mong cho năm mới. Người ta cầu tổ tiên phù hộ cho con cháu, cầu mưa thuận gió hòa để dân chúng làm ăn thuận lợi. Từ nơi thờ các vị vua, chúng ta sẽ đi tiếp đến hai công trình cũng thuộc khu vực Thế Miếu, đó là Hiển Lâm Các và Cửu Đỉnh.",
    "At court, raising the pole also expressed hopes for the coming year. People asked their ancestors to look after their descendants and prayed for favourable weather so that people could earn a good living. Our next stop brings us to two more features of this temple complex: Hiển Lâm Pavilion and the Nine Dynastic Urns."
  ),
});

const quiz: QuizQuestion[] = [
  question("place", "temple",
    pair("Thế Miếu là tên gọi tắt của công trình nào?", "Which name is shortened to Thế Miếu?"),
    [pair("Thế Tổ Miếu", "Thế Tổ Miếu"), pair("Triệu Tổ Miếu", "Triệu Tổ Miếu"), pair("Thái Tổ Miếu", "Thái Tổ Miếu"), pair("Hưng Tổ Miếu", "Hưng Tổ Miếu")],
    pair("Tên đầy đủ của ngôi miếu là Thế Tổ Miếu.", "Thế Tổ Miếu is the temple’s full name.")),
  question("place", "bays",
    pair("Tiền doanh là phần nào của Thế Miếu?", "Which part of Thế Miếu is the tiền doanh?"),
    [pair("Nhà phía trước", "The front building"), pair("Nhà chính phía sau", "The main building at the rear"), pair("Riêng gian giữa", "Only the central bay"), pair("Khoảng sân", "The courtyard")],
    pair("Tiền doanh ở phía trước, chính doanh nằm phía sau.", "The tiền doanh stands in front of the chính doanh.")),
  question("place", "centre",
    pair("Án thờ ở gian chính giữa thờ vị vua nào cùng hai hoàng hậu?", "Which emperor is honoured with two empresses in the central bay?"),
    [pair("Gia Long", "Gia Long"), pair("Minh Mạng", "Minh Mạng"), pair("Thiệu Trị", "Thiệu Trị"), pair("Tự Đức", "Tự Đức")],
    pair("Gian giữa thờ vua Gia Long cùng hoàng hậu Thừa Thiên và Thuận Thiên.", "The central bay honours Gia Long, Thừa Thiên and Thuận Thiên.")),
  question("place", "nextPair",
    pair("Tính từ gian giữa ra, cặp gian thứ hai thờ hai vị vua nào?", "Which emperors are honoured in the second pair of bays out from the centre?"),
    [pair("Tự Đức và Kiến Phúc", "Tự Đức and Kiến Phúc"), pair("Minh Mạng và Thiệu Trị", "Minh Mạng and Thiệu Trị"), pair("Đồng Khánh và Khải Định", "Đồng Khánh and Khải Định"), pair("Hàm Nghi và Duy Tân", "Hàm Nghi and Duy Tân")],
    pair("Tả nhị thờ vua Tự Đức, hữu nhị thờ vua Kiến Phúc.", "Tả nhị honours Tự Đức and hữu nhị honours Kiến Phúc.")),
  question("place", "procession",
    pair("Đoàn rước nêu trong câu chuyện khởi hành từ cửa nào?", "At which gate did the procession in the story set out?"),
    [pair("Hiển Nhơn", "Hiển Nhơn"), pair("Ngọ Môn", "Ngọ Môn"), pair("Đại Cung Môn", "Đại Cung Môn"), pair("Chương Đức", "Chương Đức")],
    pair("Tiếng tiểu nhạc vang lên khi đoàn rước khởi hành từ cửa Hiển Nhơn.", "The small court ensemble accompanied the departure from Hiển Nhơn Gate.")),
  question("history", "founding",
    pair("Thế Miếu được khởi dựng dưới triều vua nào?", "During whose reign did construction of Thế Miếu begin?"),
    [pair("Minh Mạng", "Minh Mạng"), pair("Gia Long", "Gia Long"), pair("Thiệu Trị", "Thiệu Trị"), pair("Khải Định", "Khải Định")],
    pair("Năm 1821 là năm thứ hai dưới triều Minh Mạng.", "1821 was the second year of Minh Mạng’s reign.")),
  question("history", "seven",
    pair("Trước năm 1958, các án thờ vua được bố trí như thế nào?", "How were the imperial altars arranged before 1958?"),
    [pair("Một ở giữa, ba mỗi bên", "One in the centre, three on each side"), pair("Một ở giữa, hai mỗi bên", "One in the centre, two on each side"), pair("Tất cả cùng một gian", "All in one bay"), pair("Không có án thờ ở giữa", "None in the centre")],
    pair("Một án giữa và hai nhóm ba án tạo thành bảy án thờ.", "The central altar and two groups of three made seven.")),
  question("history", "change",
    pair("Ba vị vua nào được rước án thờ vào Thế Miếu theo quyết định của Hội đồng Nguyễn Phúc Tộc?", "Whose altars did the Nguyễn Phúc Family Council bring into Thế Miếu?"),
    [pair("Hàm Nghi, Thành Thái và Duy Tân", "Hàm Nghi, Thành Thái and Duy Tân"), pair("Gia Long, Minh Mạng và Thiệu Trị", "Gia Long, Minh Mạng and Thiệu Trị"), pair("Tự Đức, Kiến Phúc và Đồng Khánh", "Tự Đức, Kiến Phúc and Đồng Khánh"), pair("Thiệu Trị, Tự Đức và Khải Định", "Thiệu Trị, Tự Đức and Khải Định")],
    pair("Bài viết của Báo Lâm Đồng ghi nhận việc rước ba án thờ này vào tháng 10 năm 1958.", "Báo Lâm Đồng dates the addition of these three altars to October 1958.")),
  question("history", "additions",
    pair("Sau khi thêm ba án thờ, số án thờ vua thay đổi ra sao?", "How did the three additions change the number of imperial altars?"),
    [pair("Từ bảy lên mười", "From seven to ten"), pair("Từ năm lên tám", "From five to eight"), pair("Từ tám lên mười một", "From eight to eleven"), pair("Từ mười lên mười ba", "From ten to thirteen")],
    pair("Ba án thờ được thêm vào bảy án đã có.", "Three altars joined the existing seven.")),
  question("history", "tet",
    pair("Hoạt động nào diễn ra tại khu vực Hiển Lâm Các và Thế Miếu trước Tết Kỷ Hợi 2019?", "Which event took place around Hiển Lâm Pavilion and Thế Miếu before Tết in 2019?"),
    [pair("Lễ dựng nêu", "Raising the Tết pole"), pair("Lễ đăng quang", "A coronation"), pair("Lễ xướng danh", "Announcing examination results"), pair("Lễ khởi công xây miếu", "Breaking ground for the temple")],
    pair("Lễ Thướng Tiêu được tổ chức vào ngày hai mươi ba tháng Chạp.", "Thướng Tiêu took place on the twenty-third day of the final lunar month.")),
  question("meaning", "arrangement",
    pair("Vì sao câu chuyện dùng từng gian nhà để giới thiệu các án thờ?", "Why does the guide describe the altars bay by bay?"),
    [pair("Mỗi vua được thờ trong một gian riêng", "Each emperor honoured here has a separate bay"), pair("Mỗi gian thờ cả một triều đại", "Each bay honours a different dynasty"), pair("Chỉ gian giữa có án thờ", "Only the central bay has an altar"), pair("Mỗi vua có hai gian đối diện nhau", "Each emperor has two opposing bays")],
    pair("Các gian giúp xác định vị trí án thờ của từng vị vua.", "The bays identify the positions of the individual imperial altars.")),
  question("meaning", "neighbours",
    pair("Chữ nhất trong tả nhất và hữu nhất được tính từ đâu?", "From where do you count the first bay in tả nhất and hữu nhất?"),
    [pair("Gian chính giữa", "The central bay"), pair("Hai đầu ngoài cùng", "The outer ends"), pair("Cổng vào sân", "The courtyard gate"), pair("Phía sau miếu", "The back of the temple")],
    pair("Đó là hai gian sát gian giữa, mỗi bên một gian.", "These are the two bays immediately beside the centre, one on each side.")),
  question("meaning", "rule",
    pair("Vì sao từng trị vì chưa chắc đã được lập án thờ tại Thế Miếu?", "Why did reigning as emperor not automatically guarantee an altar here?"),
    [pair("Gia pháp loại trừ một số trường hợp", "Family rules excluded certain rulers"), pair("Chỉ người xây miếu mới được thờ", "Only the temple’s builder qualified"), pair("Chỉ vua sống ở điện Kiến Trung mới được thờ", "Only residents of Kiến Trung Palace qualified"), pair("Các án thờ được luân phiên mỗi năm", "Altars rotated every year")],
    pair("Gia pháp từng loại trừ những người bị xếp vào diện xuất đế hoặc phế đế.", "The family rules excluded rulers classed as xuất đế or phế đế.")),
  question("meaning", "companions",
    pair("Tả Tùng Tự và Hữu Tùng Tự có chức năng gì?", "What purpose did Tả Tùng Tự and Hữu Tùng Tự serve?"),
    [pair("Thờ các công thần", "Honouring those who served the court with distinction"), pair("Tổ chức đại triều", "Holding grand audiences"), pair("Làm nơi ở của nhà vua", "Housing the emperor"), pair("Làm nơi diễn tập nhạc", "Rehearsing court music")],
    pair("Hai nơi thờ này dành cho những người có công với triều đình.", "Both shrines commemorate distinguished service to the court.")),
  question("meaning", "wishes",
    pair("Ngoài việc báo Tết, người ta gửi gắm ước nguyện gì khi dựng nêu?", "Besides announcing Tết, what hopes did raising the pole express?"),
    [pair("Con cháu được phù hộ, mưa thuận gió hòa", "Protection for descendants and favourable weather"), pair("Xây thêm gian thờ", "Adding more temple bays"), pair("Thay đổi thứ tự án thờ", "Reordering the altars"), pair("Chọn người kế vị", "Choosing a successor")],
    pair("Lời cầu hướng đến cả con cháu trong gia đình và sinh kế của người dân.", "The prayers concerned both family welfare and people’s livelihoods.")),
];

export const theMieu: Stop = {
  id: "dai-noi-hue.the-mieu",
  order: 6,
  name: pair("Thế Miếu", "Thế Miếu (Dynastic Temple)"),
  summary: pair("Từ án thờ vua Gia Long ở gian giữa, tìm hiểu những vị vua nào được thờ ở Thế Miếu và vì sao danh sách ấy thay đổi.", "Start at Gia Long’s central altar and discover how the list of emperors honoured here changed."),
  story,
  facts: [
    {
      label: pair("Gian chính giữa", "The central bay"),
      value: pair("Án thờ vua Gia Long ở gian giữa cũng là nơi thờ hai hoàng hậu Thừa Thiên và Thuận Thiên.", "The central altar honours Gia Long and two empresses, Thừa Thiên and Thuận Thiên."),
      sources: [altars],
    },
    {
      label: pair("Từ bảy đến mười", "From seven to ten"),
      value: pair("Theo Báo Lâm Đồng, tháng 10 năm 1958, Hội đồng Nguyễn Phúc Tộc rước thêm án thờ các vua Hàm Nghi, Thành Thái và Duy Tân.", "Báo Lâm Đồng reports that the Nguyễn Phúc Family Council added the altars of Hàm Nghi, Thành Thái and Duy Tân in October 1958."),
      sources: [altars],
    },
    {
      label: pair("Tiếng nhạc ngày dựng nêu", "Music for the Tết pole"),
      value: pair("Trong lễ dựng nêu năm 2019, tiểu nhạc đi cùng đoàn rước, còn đại nhạc vang lên trong phần nghi lễ.", "In 2019, the small court ensemble accompanied the procession and the grand ensemble played during the rites."),
      sources: [ceremony],
    },
  ],
  suggestedQuestions: [
    pair("Vì sao không phải vua nào cũng có án thờ?", "Why didn’t every emperor have an altar?"),
    pair("Các gian thờ được gọi tên như thế nào?", "How are the altar bays named?"),
    pair("Lễ Thướng Tiêu có ý nghĩa gì?", "What does the Thướng Tiêu ceremony mean?"),
  ],
  quiz,
  coords: { latitude: 16.4671621, longitude: 107.5767333 },
  coordsVerified: false,
  triggerRadiusM: 30,
  sources: [heritage, altars, ceremony],
};
