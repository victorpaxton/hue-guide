import { walk } from "../collections/story";
import { sources as s } from "../four-walk-sources";
import { pair } from "../story";

export const duongNo = walk("duong-no", pair("Làng Dương Nỗ", "Dương Nỗ Village"), [
  {
    slug: "dinh-lang",
    // Huế Hồ Chí Minh Museum visitor map · 16.
    coords: { latitude: 16.512616, longitude: 107.600376 },
    triggerRadiusM: 25,
    name: pair("Đình làng Dương Nỗ", "Dương Nỗ communal house"),
    summary: pair("Làng bên sông Phổ Lợi đã có trước lớp học bao lâu?", "How long before the classroom was the communal house here?"),
    paragraphs: [
      [pair(
        "Làng Dương Nỗ có ngôi đình bề thế, uy nghi được xây dựng từ đời vua Lê Thánh Tông (1471), nằm bên dòng sông Phổ Lợi, phường Dương Nỗ, thành phố Huế, là di tích tiêu biểu trong hệ thống di tích lưu niệm về thời niên thiếu của Chủ tịch Hồ Chí Minh tại thành phố Huế. Đặc biệt là trong thời gian Người cùng anh theo cha về sinh sống, học tập tại làng Dương Nỗ (1898 - 1900).",
        "Dương Nỗ village has a grand, imposing communal house dating to the reign of Lê Thánh Tông (1471), beside the Phổ Lợi River in Dương Nỗ ward, Huế City. It is a prominent site among the memorials to President Hồ Chí Minh’s childhood in Huế, particularly the period when he and his elder brother followed their father to live and study in Dương Nỗ village (1898–1900).",
      ), s.D],
      [pair(
        "Ngoài giá trị là di tích lưu niệm thời niên thiếu của Chủ tịch Hồ Chí Minh, đình Dương Nỗ còn mang những giá trị về kiến trúc, nghệ thuật, văn hóa tiêu biểu của một thiết chế văn hóa làng xã Việt Nam trên đất Huế, với những nét đặc trưng và phong cách độc đáo. Cùng với ngôi nhà lưu niệm về Người ở làng Dương Nỗ, đình làng Dương Nỗ đã khắc ghi trong tình cảm Bác Hồ những kỷ niệm của tuổi thơ trong sáng với nhiều trải nghiệm, khám phá, nơi đã có tác động không nhỏ đến tình cảm và nhận thức của Người.",
        "Besides its value as a memorial to President Hồ Chí Minh’s childhood, Dương Nỗ communal house has architectural, artistic and cultural qualities typical of a Vietnamese village institution in Huế, with distinctive features and a unique style. Along with his memorial house in Dương Nỗ village, the communal house etched in Uncle Hồ’s affections memories of an innocent childhood full of experiences and discoveries, a place that had a considerable influence on his feelings and understanding.",
      ), s.D],
      [pair(
        "Di tích Nhà lưu niệm thời niên thiếu của Chủ tịch Hồ Chí Minh tại làng Dương Nỗ được Bộ Văn hóa Thông tin (nay là Bộ Văn hóa, Thể thao và Du lịch) công nhận là di tích lịch sử văn hóa cấp quốc gia theo Quyết định số 296/VH-QĐ ngày 27/3/1990, được Thủ tướng Chính phủ xếp hạng di tích cấp quốc gia đặc biệt theo Quyết định 2280/QĐ-TTg ngày 31 tháng 12 năm 2020.",
        "The memorial house commemorating President Hồ Chí Minh’s childhood in Dương Nỗ village was recognised as a national historical and cultural site by the Ministry of Culture and Information (now the Ministry of Culture, Sports and Tourism) under Decision 296/VH-QĐ of 27 March 1990. The Prime Minister designated it a special national site under Decision 2280/QĐ-TTg of 31 December 2020.",
      ), s.N],
      [pair(
        "Đình làng Dương Nỗ đã được Bộ Văn hóa Thông tin (nay là Bộ Văn hóa, Thể thao và Du lịch) công nhận là di tích lịch sử văn hóa cấp quốc gia theo Quyết định số 377/QĐ-BT ngày 23/12/1995, được Thủ tướng Chính phủ xếp hạng di tích cấp quốc gia đặc biệt theo Quyết định 2280/QĐ-TTg ngày 31 tháng 12 năm 2020.",
        "Dương Nỗ communal house was recognised as a national historical and cultural site by the Ministry of Culture and Information (now the Ministry of Culture, Sports and Tourism) under Decision 377/QĐ-BT of 23 December 1995. The Prime Minister designated it a special national site under Decision 2280/QĐ-TTg of 31 December 2020.",
      ), s.D],
    ],
    checks: [
      {
        label: pair("Hai thời điểm", "Two moments"),
        explanation: pair("Lịch sử đình tính từ năm 1471; Cung đến làng năm 1898.", "The communal house dates back to 1471; Cung arrived in 1898."),
        prompts: [
          [1, pair("Lịch sử đình được kể từ năm nào?", "Which year begins the history of the communal house?")],
          [1, pair("Cung bắt đầu sống ở Dương Nỗ năm nào?", "When did Cung begin living in Dương Nỗ?")],
        ],
        choices: [
          pair("1471", "1471"),
          pair("1898", "1898"),
          pair("1900", "1900"),
          pair("1995", "1995"),
        ],
      },
      {
        label: pair("Đình bên sông", "The riverside communal house"),
        explanation: pair("Đình làng Dương Nỗ nằm bên sông Phổ Lợi và mang nét văn hóa làng xã.", "Dương Nỗ communal house stands beside the Phổ Lợi River and reflects village culture."),
        prompts: [
          [1, pair("Đình nằm bên dòng sông nào?", "Which river flows beside the communal house?")],
          [2, pair("Công trình nào tiêu biểu cho thiết chế văn hóa làng xã?", "Which building exemplifies village cultural institutions?")],
        ],
        choices: [pair("Phổ Lợi", "Phổ Lợi"), pair("Đình làng", "Communal house"), pair("An Cựu", "An Cựu"), pair("Điện thờ vua", "Imperial worship hall")],
      },
      {
        label: pair("Ghi nhận di tích", "Recognising heritage"),
        explanation: pair("Nhà lưu niệm được công nhận năm 1990, đình năm 1995.", "National recognition came in 1990 for the memorial house and 1995 for the communal house."),
        prompts: [
          [3, pair("Nhà lưu niệm được công nhận di tích quốc gia lần đầu năm nào?", "When was the memorial house first listed nationally?")],
          [4, pair("Đình được công nhận di tích quốc gia lần đầu năm nào?", "When was the communal house first listed nationally?")],
        ],
        choices: [
          pair("1990", "1990"),
          pair("1995", "1995"),
          pair("2020", "2020"),
          pair("1901", "1901"),
        ],
      },
    ],
  },
  {
    slug: "nha-luu-niem",
    // Museum map · 17.
    coords: { latitude: 16.512684, longitude: 107.603431 },
    triggerRadiusM: 25,
    name: pair("Nhà lưu niệm và lớp học", "Memorial house and classroom"),
    summary: pair("Một chuyến đò đón thầy và bảy trang sách thuộc lòng.", "A boat to fetch a teacher and seven pages recited from memory."),
    paragraphs: [
      [pair(
        "Năm 1894, cụ Nguyễn Sinh Sắc (thân sinh của Chủ tịch Hồ Chí Minh) thi đỗ Cử nhân ở trường thi Hương Nghệ An, năm 1895, cụ vào Huế thi Hội nhưng không đỗ. Chuẩn bị cho kỳ thi sau, cụ xin vào học trường Quốc Tử Giám ở Huế và được chấp nhận. Để có điều kiện chăm sóc con cái và gia đình, đồng thời là tạo nguồn động viên trong những tháng ngày đèn sách, cụ về quê, cùng vợ là bà Hoàng Thị Loan đưa hai con trai là Nguyễn Sinh Khiêm và Nguyễn Sinh Cung vào Huế. Nhờ người quen giới thiệu, cụ thuê được một gian nhà nhỏ ở đường Đông Ba (là ngôi nhà di tích hiện nay).",
        "In 1894 Nguyễn Sinh Sắc, father of President Hồ Chí Minh, passed the regional examination in Nghệ An. In 1895 he went to Huế for the metropolitan examination but did not pass. To prepare for the next examination he applied to the Imperial Academy in Huế and was accepted. To be able to care for his children and family and have encouragement during his studies, he went home and, with his wife Hoàng Thị Loan, brought their two sons Nguyễn Sinh Khiêm and Nguyễn Sinh Cung to Huế. Through an acquaintance he rented a small dwelling on Đông Ba Street, the house now preserved as a historic site.",
      ), s.F],
      [pair(
        "Sau ba năm gia đình Chủ tich Hồ Chí Minh sống ở ngôi nhà Thành nội tại Huế, năm 1898, cụ Nguyễn Sinh Sắc, thân sinh của Người dự kì thi Hội lần thứ hai, khoa Mậu Tuất vẫn không đỗ. Sau lần thi hỏng này, cụ Sắc không được học bổng của trường Quốc Tử Giám nữa, nên cuộc sống gia đình gặp nhiều khó khăn. Trước tình cảnh đó, ông Nguyễn Viết Chuyên nhân viên Bộ Hình đã giới thiệu cụ Nguyễn Sinh Sắc về nhà ông Nguyễn Sĩ Độ tại làng Dương Nỗ để dạy học. Gia đình ông Độ có ba người con trai đã đến tuổi đi học nhưng chưa tìm được thầy dạy. Nghe tin cụ Sắc là một nhà Nho xứ Nghệ giỏi văn chương, lại được người cùng làng làm quan trong triều giới thiệu, ông Độ đã thuê thuyền lên bến Đông Ba rước cụ Sắc về nhà mình dạy học. Để đỡ gánh nặng cho gia đình, đồng thời có thêm điều kiện ôn bài chuẩn bị cho kỳ thi Hội lần thứ ba, cụ Sắc nhận lời và bàn với vợ ở lại ngôi nhà trong Thành Nội, còn cụ đưa hai con về làng Dương Nỗ để chăm sóc và tiện bề dạy học. Cuộc sống gia đình cụ Sắc từ đó “một chốn đôi nơi”, Nguyễn Sinh Khiêm, Nguyễn Sinh Cung (tên gọi lúc nhỏ của Chủ tịch Hồ Chí Minh) tạm thời xa mẹ theo cha về sống ở làng Dương Nỗ.",
        "After President Hồ Chí Minh’s family had lived for three years in the house inside the Citadel in Huế, in 1898 his father Nguyễn Sinh Sắc sat the metropolitan examination for the second time, in the Mậu Tuất session, and again failed. After this failure Sắc no longer received a scholarship from the Imperial Academy and the family faced many difficulties. In these circumstances Nguyễn Viết Chuyên, an employee of the Ministry of Justice, recommended Nguyễn Sinh Sắc to teach at the home of Nguyễn Sĩ Độ in Dương Nỗ village. Độ had three sons of school age but had not yet found a teacher. Hearing that Sắc was a Confucian scholar from Nghệ renowned for his literary ability and recommended by a fellow villager serving at court, Độ hired a boat to go up to Đông Ba landing to bring Sắc to teach at his home. To ease the family burden and gain better conditions for preparing for his third metropolitan examination, Sắc accepted and arranged with his wife that she would remain in the house in the Citadel while he took their two sons to Dương Nỗ to care for and teach them. From then on Sắc’s family lived “in two places”. Nguyễn Sinh Khiêm and Nguyễn Sinh Cung, President Hồ Chí Minh’s childhood name, temporarily left their mother to live with their father in Dương Nỗ.",
      ), s.I],
      [pair(
        "Năm 1898, sau khi thi Hội lần thứ 2 không đỗ, cụ Nguyễn Sinh Sắc (thân sinh của Chủ tịch Hồ Chí Minh) được ông Nguyễn Sĩ Độ mời về nhà dạy học (tại làng Dương Nỗ). Hai anh em Khiêm, Cung theo cha về đây, vừa để đỡ gánh nặng kinh tế gia đình cho bà Loan, và cũng để cụ Sắc có điều kiện dạy học cho hai con đã đến tuổi học chữ. Về đây, cụ Sắc được gia đình ông Độ giao cho ngôi nhà tranh ba gian hai chái làm chỗ ở cho ông và hai con, đồng thời cũng là nơi ông Sắc mở lớp dạy học. Tại ngôi nhà này, Nguyễn Sinh Cung và anh trai Nguyễn Sinh Khiêm được chính người thầy và cũng là người cha của mình khai tâm bằng những bài học chữ Hán đầu tiên. Chữ “Nhân\", chữ \"Nghĩa” như một lời răn dạy về đạo đức làm người. Hai năm theo học cùng cha tại đây, Nguyễn Sinh Cung tiếp thu rất nhanh, trở thành cậu học trò thông minh xuất sắc của lớp. Những kiến thức mà Người tiếp thu được trở thành nền móng vững chãi cho sự phát triển về học vấn sau này.",
        "In 1898, after failing the metropolitan examination for the second time, Nguyễn Sinh Sắc, President Hồ Chí Minh’s father, was invited by Nguyễn Sĩ Độ to teach at his home in Dương Nỗ village. The brothers Khiêm and Cung followed their father there, both to ease the financial burden on their mother Loan and to allow Sắc to teach his two sons, who were old enough to begin their studies. Độ’s family provided a thatched house with three bays and two side wings for the father and sons to live in and for Sắc to hold classes. Here Nguyễn Sinh Cung and his elder brother Nguyễn Sinh Khiêm received their first lessons in Chinese characters from their teacher, their own father. The characters “Nhân” and “Nghĩa” were a lesson in human morality. During his two years studying here with his father, Nguyễn Sinh Cung learned very quickly and became an outstanding, bright pupil in the class. The knowledge he acquired became a solid foundation for his later education.",
      ), s.N],
      [pair(
        "1) Theo lời kể của người nhà ông Nguyễn Sĩ Khuyến, có một hôm ông Nguyễn Sinh Sắc đi vắng, Nguyễn Sinh Cung cất sách đi chơi. Bạn bè khuyên Cung vào học bài thì Nguyễn Sinh Cung đã đọc thuộc lòng một mạch bảy trang sách cho các bạn nghe",
        "1) According to members of Nguyễn Sĩ Khuyến’s family, one day when Nguyễn Sinh Sắc was away, Nguyễn Sinh Cung put his books away to go out and play. When his friends urged him to go in and study, Nguyễn Sinh Cung recited seven pages from memory in one stretch for them.",
      ), s.U],
      [pair(
        "Sống ở làng Dương Nỗ, một làng quê yên ả, thanh bình, giàu truyền thống văn hoá, Nguyễn Sinh Cung có điều kiện hoà nhập với đời sống cộng đồng làng xã, được đùm bọc bởi tình cảm yêu thương chan hoà, nhân hậu và bao dung của những người dân quê chất phác, thuỷ chung, được chứng kiến cuộc sống lao động cần cù của những người nông dân mộc mạc. Chính những điều này đã góp phần hình thành nên tình yêu quê hương đất nước sâu nặng của Nguyễn sinh Cung - Nguyễn Tất Thành - Nguyễn Ái Quốc - Hồ Chí Minh.",
        "Living in Dương Nỗ, a quiet, peaceful village rich in cultural traditions, Nguyễn Sinh Cung was able to join in village life, surrounded by the generous, kind and tolerant affection of simple, loyal villagers and witnessing the diligent labour of ordinary farmers. These experiences contributed to the profound love of homeland and country of Nguyễn Sinh Cung – Nguyễn Tất Thành – Nguyễn Ái Quốc – Hồ Chí Minh.",
      ), s.N],
    ],
    checks: [
      {
        label: pair("Lời mời", "The invitation"),
        explanation: pair("Nguyễn Sĩ Độ đón Nguyễn Sinh Sắc về dạy học.", "Nguyễn Sĩ Độ brought Nguyễn Sinh Sắc to teach."),
        prompts: [
          [2, pair("Ai thuê thuyền đón thầy?", "Who hired the boat?")],
          [3, pair("Ai mở lớp dạy chữ Hán?", "Who opened the class in Chinese characters?")],
        ],
        choices: [
          pair("Nguyễn Sĩ Độ", "Nguyễn Sĩ Độ"),
          pair("Nguyễn Sinh Sắc", "Nguyễn Sinh Sắc"),
          pair("Nguyễn Sinh Khiêm", "Nguyễn Sinh Khiêm"),
          pair("Nguyễn Sinh Cung", "Nguyễn Sinh Cung"),
        ],
      },
      {
        label: pair("Việc học", "Schooling"),
        explanation: pair("Ông Sắc xin học ở Quốc Tử Giám rồi dạy ở Dương Nỗ.", "Sắc applied to the imperial academy and later taught in Dương Nỗ."),
        prompts: [
          [1, pair("Sau kỳ thi năm 1895 ông Sắc xin vào học ở đâu?", "Where did Sắc apply to study after the 1895 exam?")],
          [2, pair("Ông đưa các con về làng nào?", "To which village did he take his sons?")],
        ],
        choices: [
          pair("Quốc Tử Giám", "Imperial academy"),
          pair("Dương Nỗ", "Dương Nỗ"),
          pair("Kim Liên", "Kim Liên"),
          pair("Quốc Học", "Quốc Học"),
        ],
      },
      {
        label: pair("Những bài học đầu tiên", "First lessons"),
        explanation: pair("Bài học chữ Nhân, chữ Nghĩa gắn với đạo đức làm người. Theo lời gia đình ông Khuyến, Cung từng đọc thuộc bảy trang.", "The lessons on Nhân and Nghĩa concerned morality. Khuyến’s family recalled Cung reciting seven pages."),
        prompts: [
          [3, pair("Hai chữ nào được nhắc trong lời răn dạy về đạo đức?", "Which two characters are mentioned in the lesson on morality?")],
          [4, pair("Theo lời người nhà ông Khuyến, Cung đọc thuộc một mạch bao nhiêu trang?", "How many pages did Cung recite at once according to Khuyến’s family?")],
        ],
        choices: [
          pair("Nhân và Nghĩa", "Nhân and Nghĩa"),
          pair("Bảy trang", "Seven pages"),
          pair("Lễ và Trí", "Lễ and Trí"),
          pair("Ba trang", "Three pages"),
        ],
      },
    ],
  },
]);
