import type { QuizQuestion, Stop } from "@/types/heritage";

import { buildStory, pair } from "../story";
import { museum } from "../le-loi-sources";

const { story, question } = buildStory("quoc-hoc", {
  address: pair(
    "Chúng ta đã đến điểm dừng cuối cùng trên đường Lê Lợi. Đây là trường Quốc Học Huế, số 12, bên bờ Nam sông Hương. Mời bạn đứng gọn trên vỉa hè để quan sát từ bên ngoài. Buổi tham quan của chúng ta hôm nay không cần đi qua cổng trường.",
    "We’ve reached the last stop on our walk along Lê Lợi Street. This is Quốc Học School, number 12, on the south bank of the Perfume River. Please keep the pavement clear as you look from outside. We won’t need to go through the school gate for today’s visit."
  ),
  edict: pair(
    "Trước hết, ta trở về ngày 23 tháng 10 năm 1896. Vua Thành Thái ban dụ thành lập trường Quốc Học. Theo hồ sơ di tích của Bảo tàng Hồ Chí Minh thành phố Huế, đến ngày 18 tháng 11 cùng năm, Toàn quyền Đông Dương ban hành nghị định về trường.",
    "First, go back to 23 October 1896. Emperor Thành Thái issued the edict establishing Quốc Học. According to the Huế Hồ Chí Minh Museum’s site record, the Governor-General of Indochina issued a decree concerning the school on 18 November of that year."
  ),
  records: pair(
    "Tại sao hồ sơ di tích lại ghi cả hai ngày? Nếu chỉ đọc năm thành lập trên một dòng niên biểu, ta dễ bỏ qua việc có hai văn bản. Một bên là dụ của nhà vua, một bên là nghị định của chính quyền thuộc địa. Cả hai đều nói về sự ra đời của cùng một ngôi trường.",
    "Why does the museum list both dates? A single year on a timeline can hide the fact that there were two documents. One came from the emperor, the other from the colonial administration. Both concern the founding of the same school."
  ),
  family: pair(
    "Bây giờ, mời bạn theo chân một gia đình đến Huế. Tháng năm 1906, ông Nguyễn Sinh Sắc vào kinh đô nhận việc ở Bộ Lễ. Hai người con trai là Nguyễn Tất Đạt và Nguyễn Tất Thành cùng theo cha. Người em, Nguyễn Tất Thành, sau này là Chủ tịch Hồ Chí Minh.",
    "Now follow one family to Huế. In May 1906, Nguyễn Sinh Sắc came to the capital to take up a post at the Ministry of Rites. His sons Nguyễn Tất Đạt and Nguyễn Tất Thành came with him. The younger brother, Nguyễn Tất Thành, later became President Hồ Chí Minh."
  ),
  pupil: pair(
    "Nguyễn Tất Thành theo học tại Quốc Học trong niên khóa 1908 đến 1909. Trước đó, ông là học sinh trường Pháp Việt Đông Ba ở Huế.",
    "Nguyễn Tất Thành studied at Quốc Học in the school year of 1908 to 1909. Before coming here he had been a pupil at the Đông Ba Franco-Vietnamese School in Huế."
  ),
  exam: pair(
    "Hồ sơ của bảo tàng kể kỹ hơn về bước chuyển trường này. Trong kỳ thi năm 1908, Nguyễn Tất Thành thuộc nhóm mười học sinh giỏi của trường Đông Ba thi vượt cấp để vào thẳng lớp đệ nhị niên, tức năm thứ hai, ở Quốc Học.",
    "The museum gives more detail about that change of schools. In the 1908 examination, Nguyễn Tất Thành was among ten leading pupils from Đông Ba who sat an examination to skip ahead into the second year at Quốc Học."
  ),
  statue: pair(
    "Giữa sân trường có một bức tượng. Người được thể hiện ở đây chính là Nguyễn Tất Thành thời trẻ. Câu chuyện về một học trò mà chúng ta vừa lần theo qua các mốc thời gian giờ có một gương mặt.",
    "There’s a statue in the middle of the school grounds. It depicts Nguyễn Tất Thành as a young man. The pupil whose story we’ve just traced through those dates now has a face."
  ),
  tribute: pair(
    "Năm 1990, nhân kỷ niệm một trăm năm ngày sinh của Chủ tịch Hồ Chí Minh, bảo tàng và nhà trường cùng dựng bức tượng ấy. Từ ngoài cổng, dù không nhìn rõ tượng, bạn vẫn có thể hình dung lựa chọn của những người dựng tượng: ở giữa một ngôi trường, họ tưởng nhớ một người từng là học trò ở đây.",
    "In 1990, on the centenary of Hồ Chí Minh’s birth, the museum and the school erected the statue together. Even if you can’t see it clearly from the gate, consider the choice they made: at the heart of a school, they commemorated someone who was once a pupil here."
  ),
  end: pair(
    "Chuyến đi của chúng ta khép lại ở đây. Từ tên một bến đò đến tên một người học trò, bạn muốn nhớ câu chuyện nào mỗi khi đi dọc đường Lê Lợi? Cảm ơn bạn đã đồng hành.",
    "Our walk ends here. From the name of a ferry landing to the name of a pupil, which story will you remember next time you walk along Lê Lợi Street? Thank you for joining me."
  ),
});

const quiz: QuizQuestion[] = [
  question("place", "address",
    pair("Trường Quốc Học ở số mấy trên đường Lê Lợi?", "What is the school’s street number on Lê Lợi?"),
    [pair("12", "12"), pair("17", "17"), pair("1", "1"), pair("21", "21")],
    pair("Trường Quốc Học ở số 12 đường Lê Lợi.", "Quốc Học School is at 12 Lê Lợi Street.")),
  question("history", "edict",
    pair("Ai ban dụ thành lập Quốc Học tháng 10 năm 1896?", "Who issued the founding edict in October 1896?"),
    [pair("Thành Thái", "Thành Thái"), pair("Khải Định", "Khải Định"), pair("Đồng Khánh", "Đồng Khánh"), pair("Bảo Đại", "Bảo Đại")],
    pair("Dụ của Thành Thái có trước nghị định tháng mười một.", "Thành Thái’s edict preceded the November decree.")),
  question("meaning", "records",
    pair("Hai ngày trong năm 1896 ứng với điều gì?", "What do the two dates in 1896 refer to?"),
    [pair("Hai văn bản lập trường", "Two founding documents"), pair("Hai kỳ thi", "Two examinations"), pair("Hai lần đổi tên", "Two name changes"), pair("Hai lễ đặt đá", "Two foundation ceremonies")],
    pair("Hồ sơ ghi cả dụ của vua và nghị định của Phủ Toàn quyền Đông Dương.", "The museum lists the imperial edict and the decree of the Governor-General’s office.")),
  question("history", "pupil",
    pair("Nguyễn Tất Thành học ở Quốc Học vào niên khóa nào?", "Which school year did Nguyễn Tất Thành attend Quốc Học?"),
    [pair("1908–1909", "1908–1909"), pair("1896–1897", "1896–1897"), pair("1915–1916", "1915–1916"), pair("1920–1921", "1920–1921")],
    pair("Từ trường Đông Ba, Nguyễn Tất Thành vào Quốc Học niên khóa 1908–1909.", "Nguyễn Tất Thành entered Quốc Học in 1908–1909 after studying at Đông Ba.")),
  question("place", "statue",
    pair("Tượng Nguyễn Tất Thành được đặt ở đâu?", "Where is the statue of Nguyễn Tất Thành?"),
    [pair("Giữa sân trường", "In the school courtyard"), pair("Trên cầu", "On the bridge"), pair("Bên trong khách sạn", "Inside the hotel"), pair("Ở bến đò", "At the landing")],
    pair("Bức tượng trong sân khắc họa ông thời trẻ.", "The courtyard statue portrays him in his youth.")),
  question("meaning", "tribute",
    pair("Dịp nào gắn với việc dựng tượng năm 1990?", "What occasion did the statue mark in 1990?"),
    [pair("Một trăm năm ngày sinh Hồ Chí Minh", "The centenary of Hồ Chí Minh’s birth"), pair("Một trăm năm thành lập trường", "The school’s centenary"), pair("Lễ khai giảng đầu tiên", "The first school opening"), pair("Ngày đặt đá xây trường", "The laying of the foundation stone")],
    pair("Nhà trường và bảo tàng dựng tượng năm 1990 nhân kỷ niệm một trăm năm ngày sinh Hồ Chí Minh.", "The school and museum erected the statue in 1990 for the centenary of Hồ Chí Minh’s birth.")),
];

export const quocHoc: Stop = {
  id: "le-loi-hue.quoc-hoc",
  order: 6,
  name: pair("Trường Quốc Học Huế", "Quốc Học High School"),
  summary: pair("Từ hai văn bản lập trường đến câu chuyện một học sinh niên khóa 1908–1909.", "From two founding documents to a pupil of the 1908–1909 school year."),
  story,
  facts: [
    {
      label: pair("Văn bản", "Documents"),
      value: pair("Hồ sơ ghi cả dụ của vua và nghị định của Phủ Toàn quyền Đông Dương.", "The museum lists the imperial edict and the decree of the Governor-General’s office."),
      sources: [museum],
    },
    {
      label: pair("Niên khóa", "School year"),
      value: pair("Từ trường Đông Ba, Nguyễn Tất Thành vào Quốc Học niên khóa 1908–1909.", "Nguyễn Tất Thành entered Quốc Học in 1908–1909 after studying at Đông Ba."),
      sources: [museum],
    },
    {
      label: pair("Tượng kỷ niệm", "Memorial statue"),
      value: pair("Nhà trường và bảo tàng dựng tượng năm 1990 nhân kỷ niệm một trăm năm ngày sinh Hồ Chí Minh.", "The school and museum erected the statue in 1990 for the centenary of Hồ Chí Minh’s birth."),
      sources: [museum],
    },
  ],
  suggestedQuestions: [
    pair("Trường Quốc Học ở số mấy trên đường Lê Lợi?", "What is the school’s street number on Lê Lợi?"),
    pair("Hai ngày trong năm 1896 ứng với điều gì?", "What do the two dates in 1896 refer to?"),
    pair("Tượng Nguyễn Tất Thành được đặt ở đâu?", "Where is the statue of Nguyễn Tất Thành?"),
  ],
  quiz,
  coords: { latitude: 16.45998, longitude: 107.58207 },
  coordsVerified: false,
  triggerRadiusM: 40,
  sources: [museum],
};
