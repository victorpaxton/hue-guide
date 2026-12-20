import type { QuizQuestion, Stop } from "@/types/heritage";

import { buildStory, pair } from "../story";
import { altars } from "../dai-noi-sources";

const { story, question } = buildStory("the-mieu", {
  temple: pair(
    "Nơi bạn đang dừng chân có tên đầy đủ là Thế Tổ Miếu, thường gọi tắt là Thế Miếu. Đây là nơi thờ các vị vua triều Nguyễn. Trong Hoàng thành Huế còn có những nơi thờ tự khác, như Triệu Miếu, Thái Miếu, Hưng Miếu và điện Phụng Tiên.",
    "The full name of this temple is Thế Tổ Miếu, usually shortened to Thế Miếu. It honours emperors of the Nguyễn dynasty. Other places of worship within the Imperial City include Triệu Miếu, Thái Miếu, Hưng Miếu and Phụng Tiên Hall."
  ),
  build: pair(
    "Từ năm 1821 đến 1823, vua Minh Mạng cho dựng miếu để thờ vua Gia Long. Về sau, những án thờ khác được đặt thêm vào. Liệu cả mười ba vị vua triều Nguyễn đều có án thờ ở đây không? Mời bạn bắt đầu từ những hàng cột chia ngôi miếu thành từng gian.",
    "Minh Mạng had the temple built between 1821 and 1823 to honour Gia Long. Other altars followed. Did all thirteen Nguyễn emperors receive an altar here? Start with the rows of columns dividing the building into bays."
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
  added: pair(
    "Tháng mười năm 1958, Hội đồng Nguyễn Phúc Tộc đưa thêm ba vị vua vào thờ trong miếu. Đó là Hàm Nghi, Thành Thái và Duy Tân. Nếu lần theo các gian từ giữa ra, bạn sẽ thấy lần này hai bên không thêm số án thờ bằng nhau.",
    "In October 1958 the Nguyễn Phúc family council added three emperors to those honoured here: Hàm Nghi, Thành Thái and Duy Tân. Count outwards from the centre again. This time the two sides didn’t gain equal numbers of altars."
  ),
  additions: pair(
    "Bạn còn nhớ cách đếm các gian từ giữa ra hai bên chứ? Án thờ vua Hàm Nghi được đặt ở gian tả tứ, vua Thành Thái ở gian tả ngũ, còn vua Duy Tân ở gian hữu tứ. Cộng thêm ba án thờ này, số án thờ vua trong miếu tăng từ bảy lên mười.",
    "Remember how we counted the bays out from the centre? Hàm Nghi’s altar was placed in tả tứ, Thành Thái’s in tả ngũ and Duy Tân’s in hữu tứ. With these three additions, the number of imperial altars rose from seven to ten."
  ),
});

const quiz: QuizQuestion[] = [
  question("place", "temple",
    pair("Thế Miếu là tên gọi tắt của công trình nào?", "Which name is shortened to Thế Miếu?"),
    [pair("Thế Tổ Miếu", "Thế Tổ Miếu"), pair("Triệu Tổ Miếu", "Triệu Tổ Miếu"), pair("Thái Tổ Miếu", "Thái Tổ Miếu"), pair("Hưng Tổ Miếu", "Hưng Tổ Miếu")],
    pair("Tên đầy đủ của ngôi miếu là Thế Tổ Miếu.", "Thế Tổ Miếu is the temple’s full name.")),
  question("meaning", "arrangement",
    pair("Vì sao câu chuyện dùng từng gian nhà để giới thiệu các án thờ?", "Why does the guide describe the altars bay by bay?"),
    [pair("Mỗi vua được thờ trong một gian riêng", "Each emperor honoured here has a separate bay"), pair("Mỗi gian thờ cả một triều đại", "Each bay honours a different dynasty"), pair("Chỉ gian giữa có án thờ", "Only the central bay has an altar"), pair("Mỗi vua có hai gian đối diện nhau", "Each emperor has two opposing bays")],
    pair("Các gian giúp xác định vị trí án thờ của từng vị vua.", "The bays identify the positions of the individual imperial altars.")),
  question("place", "centre",
    pair("Án thờ ở gian chính giữa thờ vị vua nào cùng hai hoàng hậu?", "Which emperor is honoured with two empresses in the central bay?"),
    [pair("Gia Long", "Gia Long"), pair("Minh Mạng", "Minh Mạng"), pair("Thiệu Trị", "Thiệu Trị"), pair("Tự Đức", "Tự Đức")],
    pair("Gian giữa thờ vua Gia Long cùng hoàng hậu Thừa Thiên và Thuận Thiên.", "The central bay honours Gia Long, Thừa Thiên and Thuận Thiên.")),
  question("meaning", "neighbours",
    pair("Chữ nhất trong tả nhất và hữu nhất được tính từ đâu?", "From where do you count the first bay in tả nhất and hữu nhất?"),
    [pair("Gian chính giữa", "The central bay"), pair("Hai đầu ngoài cùng", "The outer ends"), pair("Cổng vào sân", "The courtyard gate"), pair("Phía sau miếu", "The back of the temple")],
    pair("Đó là hai gian sát gian giữa, mỗi bên một gian.", "These are the two bays immediately beside the centre, one on each side.")),
  question("place", "nextPair",
    pair("Tính từ gian giữa ra, cặp gian thứ hai thờ hai vị vua nào?", "Which emperors are honoured in the second pair of bays out from the centre?"),
    [pair("Tự Đức và Kiến Phúc", "Tự Đức and Kiến Phúc"), pair("Minh Mạng và Thiệu Trị", "Minh Mạng and Thiệu Trị"), pair("Đồng Khánh và Khải Định", "Đồng Khánh and Khải Định"), pair("Hàm Nghi và Duy Tân", "Hàm Nghi and Duy Tân")],
    pair("Tả nhị thờ vua Tự Đức, hữu nhị thờ vua Kiến Phúc.", "Tả nhị honours Tự Đức and hữu nhị honours Kiến Phúc.")),
  question("history", "seven",
    pair("Trước năm 1958, các án thờ vua được bố trí như thế nào?", "How were the imperial altars arranged before 1958?"),
    [pair("Một ở giữa, ba mỗi bên", "One in the centre, three on each side"), pair("Một ở giữa, hai mỗi bên", "One in the centre, two on each side"), pair("Tất cả cùng một gian", "All in one bay"), pair("Không có án thờ ở giữa", "None in the centre")],
    pair("Một án giữa và hai nhóm ba án tạo thành bảy án thờ.", "The central altar and two groups of three made seven.")),
  question("meaning", "rule",
    pair("Vì sao từng trị vì chưa chắc đã được lập án thờ tại Thế Miếu?", "Why did reigning as emperor not automatically guarantee an altar here?"),
    [pair("Gia pháp loại trừ một số trường hợp", "Family rules excluded certain rulers"), pair("Chỉ người xây miếu mới được thờ", "Only the temple’s builder qualified"), pair("Chỉ vua sống ở điện Kiến Trung mới được thờ", "Only residents of Kiến Trung Palace qualified"), pair("Các án thờ được luân phiên mỗi năm", "Altars rotated every year")],
    pair("Gia pháp từng loại trừ những người bị xếp vào diện xuất đế hoặc phế đế.", "The family rules excluded rulers classed as xuất đế or phế đế.")),
  question("history", "added",
    pair("Ba vị vua nào được đưa vào thờ năm 1958?", "Which emperors were added in 1958?"),
    [pair("Hàm Nghi, Thành Thái, Duy Tân", "Hàm Nghi, Thành Thái, Duy Tân"), pair("Gia Long, Minh Mạng, Thiệu Trị", "Gia Long, Minh Mạng, Thiệu Trị"), pair("Tự Đức, Kiến Phúc, Đồng Khánh", "Tự Đức, Kiến Phúc, Đồng Khánh"), pair("Dục Đức, Hiệp Hòa, Bảo Đại", "Dục Đức, Hiệp Hòa, Bảo Đại")],
    pair("Tháng 10 năm 1958, Hàm Nghi, Thành Thái và Duy Tân được đưa vào thờ ở Thế Miếu.", "Hàm Nghi, Thành Thái and Duy Tân were added to Thế Miếu in October 1958.")),
  question("history", "additions",
    pair("Sau khi thêm ba án thờ, số án thờ vua thay đổi ra sao?", "How did the three additions change the number of imperial altars?"),
    [pair("Từ bảy lên mười", "From seven to ten"), pair("Từ năm lên tám", "From five to eight"), pair("Từ tám lên mười một", "From eight to eleven"), pair("Từ mười lên mười ba", "From ten to thirteen")],
    pair("Ba án thờ được thêm vào bảy án đã có.", "Three altars joined the existing seven.")),
];

export const theMieu: Stop = {
  id: "dai-noi-hue.the-mieu",
  order: 6,
  name: pair("Thế Miếu", "Thế Miếu (Dynastic Temple)"),
  summary: pair("Lấy gian giữa làm mốc để đọc cách sắp xếp các án thờ vua Nguyễn.", "Start at the central bay to understand the arrangement of imperial altars."),
  story,
  facts: [
    {
      label: pair("Gian giữa", "Central bay"),
      value: pair("Gian giữa thờ vua Gia Long cùng hoàng hậu Thừa Thiên và Thuận Thiên.", "The central bay honours Gia Long, Thừa Thiên and Thuận Thiên."),
      sources: [altars],
    },
    {
      label: pair("Hai gian kế tiếp", "Second pair"),
      value: pair("Tả nhị thờ vua Tự Đức, hữu nhị thờ vua Kiến Phúc.", "Tả nhị honours Tự Đức and hữu nhị honours Kiến Phúc."),
      sources: [altars],
    },
    {
      label: pair("Năm 1958", "The year 1958"),
      value: pair("Tháng 10 năm 1958, Hàm Nghi, Thành Thái và Duy Tân được đưa vào thờ ở Thế Miếu.", "Hàm Nghi, Thành Thái and Duy Tân were added to Thế Miếu in October 1958."),
      sources: [altars],
    },
  ],
  suggestedQuestions: [
    pair("Thế Miếu là tên gọi tắt của công trình nào?", "Which name is shortened to Thế Miếu?"),
    pair("Án thờ ở gian chính giữa thờ vị vua nào cùng hai hoàng hậu?", "Which emperor is honoured with two empresses in the central bay?"),
    pair("Tính từ gian giữa ra, cặp gian thứ hai thờ hai vị vua nào?", "Which emperors are honoured in the second pair of bays out from the centre?"),
  ],
  quiz,
  coords: { latitude: 16.4671621, longitude: 107.5767333 },
  coordsVerified: false,
  triggerRadiusM: 30,
  sources: [altars],
};
