import type { QuizQuestion, Stop } from "@/types/heritage";

import { buildStory, pair } from "../story";
import { school, sculpture } from "../le-loi-sources";

const { story, question } = buildStory("hai-ba-trung", {
  intro: pair(
    "Mời bạn dừng trên vỉa hè, chừa lối ra vào cho học sinh. Tấm biển trước mặt bạn mang tên Hai Bà Trưng. Nhưng trong hồ sơ về buổi lễ khởi đầu ngôi trường này, bạn sẽ gặp một tên khác, trường nữ học Đồng Khánh.",
    "Stay on the pavement and leave the entrance clear for students. The school bears the name Hai Bà Trưng. In the records of the ceremony that marked its beginnings, though, you’ll find another name: Đồng Khánh girls’ school."
  ),
  stone: pair(
    "Ngày 15 tháng 7 năm 1917, vua Khải Định và Toàn quyền Đông Dương Albert Sarraut có mặt tại lễ đặt viên đá đầu tiên. Hãy để ý, đây là ngày đặt đá xây trường. Từ viên đá đầu tiên đến một mái trường còn là cả một quãng thời gian.",
    "On 15 July 1917, Emperor Khải Định and Governor-General Albert Sarraut attended the laying of the foundation stone. Notice what the date marks. There was still some way to go from that first stone to a finished school."
  ),
  archive: pair(
    "Chúng ta biết đến buổi lễ qua một tờ biểu văn đặt viên đá thứ nhất. Trung tâm Lưu trữ quốc gia IV giới thiệu văn bản này trong hồ sơ 4491 thuộc phông Khâm sứ Trung Kỳ. Tư liệu cho ta biết cả giờ làm lễ, năm giờ chiều, trên khu đất bên bờ nam sông Hương.",
    "One way to revisit that afternoon is through a formal document prepared for the laying of the first stone. National Archives Centre IV presents it in file 4491 of the records of the Resident Superior of Annam. The account even gives the hour of the ceremony: five in the afternoon, on the south bank of the Perfume River."
  ),
  name: pair(
    "Có lẽ bạn thắc mắc vì sao vị vua chủ trì là Khải Định mà trường lại mang tên Đồng Khánh. Đồng Khánh là niên hiệu của cha vua Khải Định. Như vậy, hai tên vua trong câu chuyện về buổi lễ gợi ra hai thế hệ của cùng một gia đình.",
    "Why was the school called Đồng Khánh when Khải Định presided? Đồng Khánh was the reign name of Khải Định’s father. The two imperial names in the story of this ceremony belong to two generations of one family."
  ),
  plan: pair(
    "Từ viên đá đầu tiên, mời bạn hình dung ngôi trường qua bản mô tả kiến trúc ban đầu. Hai dãy nhà chính có hai tầng và chạy song song. Giữa hai dãy có nhà chơi và hành lang có mái che. Bạn thử lần theo đường đi của một nữ sinh từ lớp học bên này sang dãy nhà bên kia.",
    "From that first stone, picture the school as described in the account of its early architecture. Two main blocks, each two storeys high, ran parallel. A recreation space and covered corridors linked them. Trace the route a pupil could take from a classroom on one side to the opposite block."
  ),
  rooms: pair(
    "Đi hết hành lang trong trí tưởng tượng, ta còn có thể tìm thấy phòng nhạc, phòng vẽ, phòng thí nghiệm và cả phòng nữ công gia chánh. Các phòng học có cửa sổ lớn để đón ánh sáng tự nhiên. Phía sau trường là sân vận động.",
    "Along that imaginary walk you could look for rooms for music, drawing and domestic skills, as well as a laboratory. Large classroom windows admitted daylight. Behind the school was a sports ground."
  ),
  artist: pair(
    "Trong số những người từng học sau cánh cổng này có một cái tên bạn vừa nghe trên đường Lê Lợi. Đó là nhà điêu khắc Điềm Phùng Thị. Ở điểm dừng trước ta gặp bà qua tác phẩm, còn ở đây ta gặp bà với tư cách một cựu nữ sinh.",
    "Among the pupils here was someone you just met on Lê Lợi Street: the sculptor Điềm Phùng Thị. At our previous stop we approached her through her work. Here we remember her as a former pupil."
  ),
  end: pair(
    "Về sau trường mang tên Trưng Trắc rồi Hai Bà Trưng và đón cả nam sinh. Khi nhìn lại tên trường hôm nay, bạn đã có thể nối ba tên gọi ấy với cùng một địa chỉ.",
    "Later the school took the name Trưng Trắc and then Hai Bà Trưng, and came to admit boys too. When you look back at the school name today, you can connect all three names to this address."
  ),
});

const quiz: QuizQuestion[] = [
  question("history", "stone",
    pair("Mốc tháng 7 năm 1917 ghi nhận việc gì?", "What happened in July 1917?"),
    [pair("Đặt viên đá đầu tiên", "The foundation stone was laid"), pair("Đổi tên Hai Bà Trưng", "The name changed to Hai Bà Trưng"), pair("Hội trường trăm năm", "The centenary reunion"), pair("Hoàn tất xây dựng", "Construction ended")],
    pair("Đó là lễ đặt đá, không phải ngày hoàn thành.", "The ceremony marked the beginning of construction, not its end.")),
  question("meaning", "archive",
    pair("Văn bản nào gắn với buổi lễ?", "Which document relates to the ceremony?"),
    [pair("Biểu văn đặt đá", "A foundation stone document"), pair("Học bạ", "A school report"), pair("Thời khóa biểu", "A timetable"), pair("Đề thi", "An exam paper")],
    pair("Trung tâm Lưu trữ quốc gia IV giới thiệu biểu văn đặt đá trong hồ sơ 4491.", "National Archives Centre IV presents the foundation document in file 4491.")),
  question("meaning", "name",
    pair("Tên Đồng Khánh gắn với ai trong gia đình vua Khải Định?", "Whose reign name was Đồng Khánh in Khải Định’s family?"),
    [pair("Cha", "His father"), pair("Con", "His son"), pair("Em", "His younger brother"), pair("Ông ngoại", "His maternal grandfather")],
    pair("Đồng Khánh là niên hiệu của cha vua Khải Định.", "Đồng Khánh was the reign name of Khải Định’s father.")),
  question("place", "plan",
    pair("Hai dãy nhà chính ban đầu được bố trí thế nào?", "How were the original main blocks arranged?"),
    [pair("Song song", "Parallel"), pair("Vuông góc", "At right angles"), pair("Nối đuôi", "End to end"), pair("Hình vòng tròn", "In a circle")],
    pair("Nhà chơi và hành lang có mái nối hai dãy nhà song song.", "A recreation space and covered corridors linked the parallel blocks.")),
  question("place", "rooms",
    pair("Sân vận động nằm ở đâu theo bản mô tả?", "Where does the account place the sports ground?"),
    [pair("Phía sau trường", "Behind the school"), pair("Trên mái", "On the roof"), pair("Bên kia sông", "Across the river"), pair("Giữa hành lang", "In the corridor")],
    pair("Sân vận động phía sau trường dành cho rèn luyện thể chất.", "The sports ground behind the school was for physical exercise.")),
  question("history", "artist",
    pair("Ai nối ngôi trường với trung tâm nghệ thuật vừa ghé?", "Who links the school to our last stop?"),
    [pair("Điềm Phùng Thị", "Điềm Phùng Thị"), pair("Thái Kim Lan", "Thái Kim Lan"), pair("Hà Thanh", "Hà Thanh"), pair("Tân Nhân", "Tân Nhân")],
    pair("Nhà điêu khắc là cựu nữ sinh Đồng Khánh.", "The sculptor was a former pupil.")),
];

export const haiBaTrung: Stop = {
  id: "le-loi-hue.hai-ba-trung",
  order: 4,
  name: pair("Trường THPT Hai Bà Trưng", "Hai Bà Trưng High School"),
  summary: pair("Tờ biểu văn đặt đá và câu chuyện trường nữ học Đồng Khánh.", "A foundation document and the story of Đồng Khánh girls’ school."),
  story,
  facts: [
    {
      label: pair("Tư liệu", "Record"),
      value: pair("Trung tâm Lưu trữ quốc gia IV giới thiệu biểu văn đặt đá trong hồ sơ 4491.", "National Archives Centre IV presents the foundation document in file 4491."),
      sources: [school],
    },
    {
      label: pair("Kiến trúc", "Architecture"),
      value: pair("Nhà chơi và hành lang có mái nối hai dãy nhà song song.", "A recreation space and covered corridors linked the parallel blocks."),
      sources: [school],
    },
    {
      label: pair("Cựu nữ sinh", "Former pupil"),
      value: pair("Nhà điêu khắc là cựu nữ sinh Đồng Khánh.", "The sculptor was a former pupil."),
      sources: [sculpture],
    },
  ],
  suggestedQuestions: [
    pair("Mốc tháng 7 năm 1917 ghi nhận việc gì?", "What happened in July 1917?"),
    pair("Tên Đồng Khánh gắn với ai trong gia đình vua Khải Định?", "Whose reign name was Đồng Khánh in Khải Định’s family?"),
    pair("Sân vận động nằm ở đâu theo bản mô tả?", "Where does the account place the sports ground?"),
  ],
  quiz,
  coords: { latitude: 16.461867, longitude: 107.58429 },
  coordsVerified: false,
  triggerRadiusM: 40,
  sources: [school, sculpture],
};
