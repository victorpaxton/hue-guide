import type { QuizQuestion, Source, Stop } from "@/types/heritage";

import { buildStory, pair } from "../story";

const campus: Source = {
  publisher: "Thanh Niên · Vietnam.vn",
  title: "Thanh Niên — Quốc học Huế, ngôi trường Bác Hồ từng theo học, ấn tượng với tuổi 130",
  url: "https://www.vietnam.vn/quoc-hoc-hue-ngoi-truong-bac-ho-tung-theo-hoc-an-tuong-voi-tuoi-130",
};
const collection: Source = {
  publisher: "Tiền Phong · Vietnam.vn",
  title: "Tiền Phong — Diện mạo Quốc học Huế sau 130 năm",
  url: "https://www.vietnam.vn/dien-mao-quoc-hoc-hue-sau-130-nam",
};
const founding: Source = {
  publisher: "Văn Hóa · Vietnam.vn",
  title: "Văn Hóa — Thành lập Trường Quốc học Huế (1896)",
  url: "https://www.vietnam.vn/thanh-lap-truong-quoc-hoc-hue-1896",
};
const architecture: Source = {
  publisher: "Báo An Giang · Vietnam.vn",
  title: "Báo An Giang — Quốc Học Huế - dấu ấn kiến trúc Đông Dương giữa lòng cố đô",
  url: "https://www.vietnam.vn/quoc-hoc-hue-dau-an-kien-truc-dong-duong-giua-long-co-do",
};

const { story, question } = buildStory("quoc-hoc", {
  address: pair(
    "Chúng ta đã đến điểm dừng cuối cùng trên đường Lê Lợi. Đây là trường Quốc Học Huế, số 12, bên bờ Nam sông Hương. Mời bạn đứng gọn trên vỉa hè để quan sát từ bên ngoài. Buổi tham quan của chúng ta hôm nay không cần đi qua cổng trường.",
    "We’ve reached the last stop on our walk along Lê Lợi Street. This is Quốc Học School, number 12, on the south bank of the Perfume River. Please keep the pavement clear as you look from outside. We won’t need to go through the school gate for today’s visit."
  ),
  colour: pair(
    "Bạn hãy thử chọn một màu để nhớ về ngôi trường này. Có thể đó là màu xanh của tán cây. Còn nếu nhìn vào cổng chính và mặt tiền, bạn sẽ nhận ra màu đỏ sẫm rất đặc trưng của những mảng tường gạch.",
    "Pick a colour to remember the school by. You might choose the green of the trees. But look at the main gate and the street frontage and you’ll notice the distinctive deep red of the brick walls."
  ),
  question: pair(
    "Có một câu hỏi rất thú vị khi đứng trước những dãy nhà này. Liệu người học trò Nguyễn Tất Thành, sau này là Chủ tịch Hồ Chí Minh, có học trong những dãy nhà gạch quen thuộc ấy không? Để trả lời, chúng ta sẽ cần hai mốc thời gian, năm ông học ở đây và năm trường được xây dựng lại.",
    "Here’s a question to keep in mind as you look at those buildings. Did the pupil Nguyễn Tất Thành, later President Hồ Chí Minh, study in those familiar brick classrooms? To find out, we’ll need two dates: when he attended and when the school was rebuilt."
  ),
  edict: pair(
    "Trước hết, ta trở về ngày 23 tháng 10 năm 1896. Vua Thành Thái ban dụ thành lập trường Quốc Học. Theo tư liệu lưu trữ được báo Văn Hóa giới thiệu, đến ngày 18 tháng 11 cùng năm, Toàn quyền Đông Dương ban hành nghị định về trường.",
    "First, go back to 23 October 1896. Emperor Thành Thái issued the edict establishing Quốc Học. According to archival records reported by Văn Hóa, the Governor-General of Indochina issued a decree concerning the school on 18 November of that year."
  ),
  head: pair(
    "Báo Thanh Niên giới thiệu đây là một trường Pháp Việt, với ông Ngô Đình Khả là vị hiệu trưởng đầu tiên. Thử hình dung ngôi trường mà ông nhận trách nhiệm điều hành vào buổi đầu ấy.",
    "Thanh Niên describes a Franco-Vietnamese school with Ngô Đình Khả as its first principal. Try to picture the school that he took charge of in those early years."
  ),
  roof: pair(
    "Thuở đầu, lớp học nằm trong những dãy nhà tranh được cải tạo từ trại lính thủy quân cũ. Như vậy, khi nghĩ về những buổi học đầu tiên của Quốc Học, bạn hãy thử thay mái ngói trong hình dung của mình bằng mái tranh.",
    "The early classrooms were in rows of thatched buildings adapted from former naval barracks. So when you picture the first lessons at Quốc Học, try replacing the roof tiles in your mind with thatch."
  ),
  pupil: pair(
    "Bây giờ đến mốc đầu tiên chúng ta cần nhớ. Nguyễn Tất Thành theo học tại Quốc Học trong niên khóa 1908 đến 1909. Trước đó, ông là học sinh trường Pháp Việt Đông Ba ở Huế.",
    "Here’s the first date we need. Nguyễn Tất Thành studied at Quốc Học in the school year of 1908 to 1909. Before coming here he had been a pupil at the Đông Ba Franco-Vietnamese School in Huế."
  ),
  rebuild: pair(
    "Mốc thứ hai là năm 1915. Trường được quy hoạch và xây dựng lại. Những dãy nhà lầu bằng gạch, mái lợp ngói mà ta thường thấy trong ảnh chụp Quốc Học gắn với đợt xây dựng này.",
    "Our second date is 1915. The school was replanned and rebuilt. The rows of multi-storey brick buildings with tiled roofs so familiar from photographs of Quốc Học date to that building campaign."
  ),
  answer: pair(
    "Bạn đã có câu trả lời rồi đấy. Niên khóa của Nguyễn Tất Thành kết thúc trước đợt xây lại trường. Khi đứng trước những bức tường đỏ, chúng ta đang ở nơi ông từng học, nhưng để hình dung lớp học thời ông, ta phải nhìn xa hơn những gì còn thấy hôm nay.",
    "Now we have our answer. Nguyễn Tất Thành’s school year ended before that rebuilding. Standing by the red walls, we’re at the place where he studied. But to picture his classroom, we have to look beyond the buildings we recognise today."
  ),
  arches: pair(
    "Bây giờ hãy nhìn kỹ những đường nét của trường. Trong bộ ảnh của Thông tấn xã Việt Nam, bạn có thể thấy các cửa vòm nối tiếp nhau, những hành lang rộng và các mái ngói. Nếu từ ngoài cổng không nhìn rõ, bạn có thể xem lại bộ ảnh trong phần tư liệu của điểm dừng này.",
    "Now take a closer look at the lines of the buildings. The Vietnam News Agency’s photographs show a succession of arched openings, wide corridors and tiled roofs. If your view from the gate is limited, you can explore those photographs in the references for this stop."
  ),
  style: pair(
    "Cách kết hợp những đường nét kiến trúc phương Tây với các yếu tố bản địa được bộ ảnh giới thiệu như một nét của kiến trúc Đông Dương. Bạn có thể thử nhìn từng chi tiết trước, rồi lùi tầm mắt để thấy cả dãy nhà giữa những vòm cây.",
    "The photo essay describes the meeting of Western architectural lines and local elements as a feature of Indochinese architecture. Try looking at one detail first, then take in a whole row of buildings framed by trees."
  ),
  statue: pair(
    "Giữa sân trường có một bức tượng đồng. Người được thể hiện ở đây chính là Nguyễn Tất Thành thời trẻ. Câu chuyện về một học trò mà chúng ta vừa lần theo qua các mốc thời gian giờ có một gương mặt.",
    "There’s a bronze statue in the middle of the school grounds. It depicts Nguyễn Tất Thành as a young man. The pupil whose story we’ve just traced through those dates now has a face."
  ),
  statueDate: pair(
    "Báo Tiền Phong cho biết tượng được dựng vào năm 1990, nhân kỷ niệm một trăm năm ngày sinh Chủ tịch Hồ Chí Minh. Mốc một trăm năm ở đây gắn với cuộc đời người học trò, chứ không phải tuổi của trường.",
    "Tiền Phong reports that the statue was erected in 1990 to mark the centenary of Hồ Chí Minh’s birth. The hundred years commemorate the life of a former pupil, rather than the age of the school."
  ),
  names: pair(
    "Quốc Học cũng từng đổi tên. Có thời trường mang tên Khải Định. Theo niên biểu báo Văn Hóa giới thiệu, năm 1956 trường trở lại với tên Quốc Học.",
    "The school itself changed names too. For a time it was called Khải Định. The chronology in Văn Hóa dates the return to the name Quốc Học to 1956."
  ),
  objects: pair(
    "Có hai kỷ vật của trường mà tôi muốn kể bạn nghe trước khi chia tay. Theo Tiền Phong, nhà truyền thống còn giữ một tấm biển mang tên trường xưa và quả chuông từng treo trên cổng. Tấm biển cho ta biết người xưa đọc thấy gì. Còn quả chuông gợi cho bạn hình dung âm thanh nào của tuổi học trò?",
    "Before we part, there are two objects I’d like you to picture. Tiền Phong describes an old school sign and a bell that once hung at the gate, both preserved in the school’s history room. The sign tells us what pupils could read. What sound from your own schooldays does the bell bring back?"
  ),
  close: pair(
    "Buổi đi bộ của chúng ta bắt đầu ở một cây cầu mang tên bến đò và kết thúc ở một ngôi trường đã tìm lại tên mình. Trên đường về, nếu có dịp đi ngang một tấm biển quen thuộc, bạn thử tự hỏi, trước đây người ta gọi nơi này là gì? Cảm ơn bạn đã cùng tôi đi qua sáu điểm dừng trên đường Lê Lợi. Chúc bạn một ngày vui ở Huế.",
    "We began at a bridge named for a ferry landing and end at a school that regained its name. On your way home, when you pass a familiar sign, try asking yourself what people used to call that place. Thank you for joining me at all six stops along Lê Lợi Street. Enjoy the rest of your day in Huế."
  ),
});

const quiz: QuizQuestion[] = [
  question("place", "address",
    pair("Trường Quốc Học ở số mấy trên đường Lê Lợi?", "What is the school’s street number on Lê Lợi?"),
    [pair("12", "12"), pair("17", "17"), pair("1", "1"), pair("21", "21")],
    pair("Số 12 là điểm dừng cuối bên bờ Nam.", "Number 12 is our last stop on the south bank.")),
  question("place", "colour",
    pair("Màu nào đặc trưng cho tường gạch ở mặt tiền?", "What colour distinguishes the brick walls along the front?"),
    [pair("Đỏ sẫm", "Deep red"), pair("Xanh lá", "Green"), pair("Vàng nhạt", "Pale yellow"), pair("Trắng", "White")],
    pair("Màu đỏ của tường tương phản với màu xanh của cây.", "The red walls contrast with the green canopy.")),
  question("meaning", "question",
    pair("Muốn biết một học trò có học trong dãy nhà hiện nay hay không, cần so sánh điều gì?", "Which comparison tells us whether a pupil knew these classrooms?"),
    [pair("Niên khóa và năm xây lại", "School year and rebuilding date"), pair("Hai tên trường", "Two school names"), pair("Hai màu tường", "Two wall colours"), pair("Tên hai vị vua", "Two emperors’ names")],
    pair("Tuổi của trường và tuổi của dãy nhà có thể khác nhau.", "A school and its buildings can be different ages.")),
  question("history", "edict",
    pair("Ai ban dụ thành lập Quốc Học tháng 10 năm 1896?", "Who issued the founding edict in October 1896?"),
    [pair("Thành Thái", "Thành Thái"), pair("Khải Định", "Khải Định"), pair("Đồng Khánh", "Đồng Khánh"), pair("Bảo Đại", "Bảo Đại")],
    pair("Dụ của Thành Thái có trước nghị định tháng mười một.", "Thành Thái’s edict preceded the November decree.")),
  question("history", "head",
    pair("Ai là hiệu trưởng đầu tiên được nhắc đến?", "Who was the first principal in this account?"),
    [pair("Ngô Đình Khả", "Ngô Đình Khả"), pair("Ngô Đức Thức", "Ngô Đức Thức"), pair("Tôn Thất Sa", "Tôn Thất Sa"), pair("Nguyễn Đình Hòe", "Nguyễn Đình Hòe")],
    pair("Ngô Đình Khả phụ trách trường trong thời kỳ đầu.", "Ngô Đình Khả led the early school.")),
  question("place", "roof",
    pair("Mái các dãy nhà buổi đầu được mô tả thế nào?", "How were the early classroom buildings roofed?"),
    [pair("Mái tranh", "Thatch"), pair("Ngói tráng men", "Glazed tiles"), pair("Tôn", "Sheet metal"), pair("Kính", "Glass")],
    pair("Những dãy nhà tranh có trước các nhà gạch mái ngói.", "The thatched buildings predated the tiled brick ones.")),
  question("history", "pupil",
    pair("Nguyễn Tất Thành học ở Quốc Học vào niên khóa nào?", "Which school year did Nguyễn Tất Thành attend Quốc Học?"),
    [pair("1908–1909", "1908–1909"), pair("1896–1897", "1896–1897"), pair("1915–1916", "1915–1916"), pair("1920–1921", "1920–1921")],
    pair("Ông đến Quốc Học sau thời gian học ở Đông Ba.", "He came to Quốc Học after studying at Đông Ba.")),
  question("history", "rebuild",
    pair("Năm nào gắn với đợt xây lại trường bằng gạch, mái ngói?", "Which year is associated with rebuilding in brick and tile?"),
    [pair("1915", "1915"), pair("1896", "1896"), pair("1908", "1908"), pair("1990", "1990")],
    pair("Năm 1915 là mốc xây lại, khác với năm lập trường.", "The 1915 rebuilding was distinct from the founding.")),
  question("meaning", "answer",
    pair("Vì sao không nên lấy dãy nhà gạch năm 1915 làm hình mẫu lớp học của Nguyễn Tất Thành?", "Why not picture Nguyễn Tất Thành in the 1915 brick classrooms?"),
    [pair("Ông học trước đợt xây lại", "He studied before the rebuilding"), pair("Ông chỉ dạy ở đây", "He only taught here"), pair("Trường chưa thành lập", "The school did not yet exist"), pair("Đó là trường khác", "They belong to another school")],
    pair("Ông học năm 1908–1909, trước mốc 1915.", "His 1908–09 school year came before 1915.")),
  question("place", "arches",
    pair("Chi tiết nào đi cùng hành lang rộng trong bộ ảnh?", "What feature accompanies the wide corridors in the photographs?"),
    [pair("Cửa vòm", "Arched openings"), pair("Ban công trên trụ cầu", "Balconies on bridge piers"), pair("Tháp đồng hồ", "A clock tower"), pair("Cầu kính", "A glass bridge")],
    pair("Bộ ảnh cho thấy cửa vòm, hành lang rộng và mái ngói.", "The photographs show arches, broad corridors and tiled roofs.")),
  question("meaning", "style",
    pair("Bộ ảnh nói đến sự kết hợp nào trong kiến trúc trường?", "Which combination does the photo essay highlight?"),
    [pair("Yếu tố phương Tây và bản địa", "Western and local elements"), pair("Hai kiểu cầu thép", "Two steel bridge designs"), pair("Hai mẫu nhà hát", "Two theatre designs"), pair("Hai kiểu trại lính", "Two types of barracks")],
    pair("Sự kết hợp góp phần tạo nên phong cách Đông Dương.", "The combination contributes to the Indochinese style.")),
  question("place", "statue",
    pair("Tượng đồng Nguyễn Tất Thành được đặt ở đâu?", "Where is the bronze statue of Nguyễn Tất Thành?"),
    [pair("Giữa sân trường", "In the school courtyard"), pair("Trên cầu", "On the bridge"), pair("Bên trong khách sạn", "Inside the hotel"), pair("Ở bến đò", "At the landing")],
    pair("Bức tượng trong sân khắc họa ông thời trẻ.", "The courtyard statue portrays him in his youth.")),
  question("meaning", "statueDate",
    pair("Tượng được dựng để kỷ niệm dịp nào?", "What occasion did the statue mark?"),
    [pair("Trăm năm ngày sinh Hồ Chí Minh", "Centenary of Hồ Chí Minh’s birth"), pair("Trăm năm lập trường", "School centenary"), pair("Ngày xây lại trường", "Rebuilding day"), pair("Lễ khai giảng đầu tiên", "First day of classes")],
    pair("Mốc kỷ niệm tính từ năm sinh của ông.", "The anniversary was measured from his birth.")),
  question("history", "names",
    pair("Tên nào từng được dùng trước khi trường trở lại tên Quốc Học?", "Which name was used before the return to Quốc Học?"),
    [pair("Khải Định", "Khải Định"), pair("Đồng Khánh", "Đồng Khánh"), pair("Trưng Trắc", "Trưng Trắc"), pair("Bá Công", "Bá Công")],
    pair("Năm 1956 trường trở lại tên Quốc Học.", "The name Quốc Học returned in 1956.")),
  question("meaning", "objects",
    pair("Hai kỷ vật nào gợi lại cổng trường và tên trường xưa?", "Which keepsakes recall the old gate and school name?"),
    [pair("Chuông và biển tên", "A bell and a sign"), pair("Đồng tiền và vé đò", "A coin and a ferry ticket"), pair("Bản vẽ và thước", "A drawing and ruler"), pair("Ảnh và vé phim", "A photograph and film ticket")],
    pair("Nhà truyền thống lưu giữ cả chuông lẫn biển trường.", "The history room preserves the bell and sign.")),
];

export const quocHoc: Stop = {
  id: "le-loi-hue.quoc-hoc",
  order: 6,
  name: pair("Trường Quốc Học Huế", "Quốc Học High School"),
  summary: pair("Từ chiếc chuông cổng trường đến tượng một người học trò, tìm lại ngôi trường trước khi có những dãy nhà đỏ.", "A bell and a statue help us picture the school before its familiar red buildings."),
  story,
  facts: [
    {
      label: pair("Hai văn bản", "Two documents"),
      value: pair("Dụ thành lập ngày 23 tháng 10 năm 1896 có trước nghị định ngày 18 tháng 11 cùng năm.", "The founding edict of 23 October 1896 preceded the decree of 18 November that year."),
      sources: [founding],
    },
    {
      label: pair("Trước những dãy nhà đỏ", "Before the red buildings"),
      value: pair("Nguyễn Tất Thành học ở đây niên khóa 1908–1909, trước đợt xây lại năm 1915.", "Nguyễn Tất Thành studied here in 1908–09, before the rebuilding in 1915."),
      sources: [campus, collection],
    },
    {
      label: pair("Chuông cổng trường", "The gate bell"),
      value: pair("Nhà truyền thống lưu giữ quả chuông từng treo ở cổng và tấm biển tên trường xưa.", "The history room preserves the old gate bell and a school sign."),
      sources: [collection],
    },
  ],
  suggestedQuestions: [
    pair("Trường Quốc Học thuở đầu trông ra sao?", "What did the early school look like?"),
    pair("Tượng Nguyễn Tất Thành được dựng khi nào?", "When was the statue erected?"),
    pair("Tên Quốc Học được dùng lại từ bao giờ?", "When did the name Quốc Học return?"),
  ],
  quiz,
  coords: { latitude: 16.45998, longitude: 107.58207 },
  coordsVerified: false,
  triggerRadiusM: 40,
  sources: [campus, collection, founding, architecture],
};
