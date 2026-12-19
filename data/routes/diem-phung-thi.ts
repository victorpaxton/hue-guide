import type { QuizQuestion, Source, Stop } from "@/types/heritage";

import { buildStory, pair } from "../story";

const opening: Source = {
  publisher: "Thanh Niên",
  title: "Thanh Niên — Tác phẩm Điềm Phùng Thị 'về nhà mới'",
  url: "https://thanhnien.vn/tac-pham-diem-phung-thi-ve-nha-moi-185752814.htm",
};
const art: Source = {
  publisher: "Huế ngày nay · Vietnam.vn",
  title: "Huế ngày nay — Hình tượng người phụ nữ trong điêu khắc Điềm Phùng Thị",
  url: "https://www.vietnam.vn/hinh-tuong-nguoi-phu-nu-trong-dieu-khac-diem-phung-thi",
};
const school: Source = {
  publisher: "Thanh Niên",
  title: "Thanh Niên — Trường Đồng Khánh - Hai Bà Trưng tròn 100 tuổi",
  url: "https://thanhnien.vn/truong-dong-khanh-hai-ba-trung-tron-100-tuoi-185636131.htm",
};

const { story, question } = buildStory("diem-phung-thi", {
  address: pair(
    "Mời bạn dừng chân ở số 17 đường Lê Lợi. Đây là Trung tâm Nghệ thuật Điềm Phùng Thị. Nếu có thể nhìn rõ một tác phẩm từ chỗ đang đứng, bạn hãy chọn một tác phẩm mình thích. Còn nếu hôm nay bạn chỉ đi ngang qua, hãy thử hình dung một trò chơi nhỏ.",
    "Pause at number 17 Lê Lợi Street, the Điềm Phùng Thị Art Centre. If you can see a work clearly from where you’re standing, choose one that catches your eye. If you’re just passing by today, you can still try a little experiment in your imagination."
  ),
  seven: pair(
    "Giả sử trước mặt bạn chỉ có bảy hình cơ bản. Bạn được lặp lại từng hình, xoay nó đi hay đặt cạnh một hình khác. Bạn sẽ làm thế nào để gợi ra dáng hai người đang đứng bên nhau? Bảy cũng là số mô-đun hình học cơ bản mà Điềm Phùng Thị dùng để tạo nên ngôn ngữ điêu khắc riêng.",
    "Suppose you have just seven basic shapes. You can repeat one, turn it round or set it beside another. How would you suggest two people standing together? Seven is also the number of basic geometric modules Điềm Phùng Thị used to build her own language of sculpture."
  ),
  birth: pair(
    "Trước khi tìm hiểu cách bà dùng những hình ấy, hãy làm quen với người nghệ sĩ. Điềm Phùng Thị có tên khai sinh là Phùng Thị Cúc. Bà sinh năm 1920 trên quê hương xứ Huế.",
    "Before we try to read those shapes, let’s meet the artist. Điềm Phùng Thị was born in 1920 in the Huế region. Her birth name was Phùng Thị Cúc."
  ),
  training: pair(
    "Ngành học đầu tiên được nhắc trong tiểu sử của bà có lẽ sẽ làm bạn bất ngờ. Năm 1946, bà tốt nghiệp khoa Nha của Trường Đại học Y khoa Hà Nội. Tấm bằng ấy thuộc về ngành nha khoa.",
    "Her early training might surprise you. In 1946 she graduated from the dental department of the medical school in Hà Nội. Her qualification was in dentistry."
  ),
  france: pair(
    "Mãi đến khoảng năm 1959, khi ở Pháp, bà mới bắt đầu hành trình sáng tác được báo Huế ngày nay kể lại. Bà đã bốn mươi sáu tuổi khi tổ chức triển lãm cá nhân đầu tiên.",
    "Huế ngày nay traces the start of her artistic work to around 1959 in France. By the time she held her first solo exhibition, she was forty-six."
  ),
  eyes: pair(
    "Hãy thử đi từ một gương mặt đến những khối hình. Trong hai tác phẩm đầu thập niên sáu mươi mang tên Người bạn và Bạn gái Nam Triều Tiên, bài viết trên Huế ngày nay mời ta chú ý đến đôi mắt lớn và ánh nhìn trầm tư của nhân vật.",
    "Let’s start with a face and work towards the abstract shapes. In two early works from the 1960s, The Friend and A Friend from South Korea, the review in Huế ngày nay draws attention to the figures’ large eyes and thoughtful gaze."
  ),
  earth: pair(
    "Đến tác phẩm Trái đất năm 1965, hãy chuyển sự chú ý xuống phần bụng căng tròn. Theo cách đọc của tác giả bài viết, đường cong ấy gợi khả năng sinh nở và sự sống. Bạn có thể thử hình dung chỉ một đường cong thôi mà gợi lên cả một ý niệm lớn đến vậy.",
    "Now turn to Earth, from 1965. This time the focus is the rounded belly. In the writer’s reading, that curve evokes birth and the source of life. Try to picture how much a single curve can suggest."
  ),
  leaf: pair(
    "Cũng trong năm ấy, bà làm tác phẩm Cau trầu. Bạn thử nghĩ đến hình dáng của một lá trầu. Trong tác phẩm, chiếc lá được cách điệu thành đôi chân khoanh tròn. Một hình ảnh quen thuộc trong đời sống bỗng trở thành một phần của dáng người.",
    "That same year she made Betel and Areca. Think of the outline of a betel leaf. In this work, the stylised leaf becomes a pair of crossed legs. Something familiar from everyday life becomes part of a human figure."
  ),
  letters: pair(
    "Bây giờ ta trở lại với bảy hình cơ bản. Nhà phê bình mỹ thuật Raymond Cogniat gọi chúng là bảy mẫu tự. Bạn thử nghĩ đến tên mình. Cũng những chữ cái ấy, nếu đổi thứ tự, có thể bạn sẽ đọc được một từ hoàn toàn khác.",
    "Now let’s return to the seven shapes. Art critic Raymond Cogniat called them seven letters of an alphabet. Think about your own name. Rearrange the same letters and you might find yourself reading a completely different word."
  ),
  notes: pair(
    "Giáo sư Trần Văn Khê lại ví bảy mô-đun ấy với bảy nốt nhạc. Bạn thử ngân thầm một câu nhạc ngắn rồi đảo thứ tự các nốt. Chỉ thay đổi cách sắp xếp thôi, giai điệu đã khác đi rồi.",
    "Professor Trần Văn Khê compared the modules to seven musical notes. Hum a few notes to yourself and then reverse their order. Just by changing the arrangement, you’ve made a different tune."
  ),
  relation: pair(
    "Hãy thử áp dụng cách nghe ấy vào việc nhìn. Với cùng hai khối hình ban đầu, nếu đặt chúng sát nhau, bạn có cảm giác gì? Nếu để một khoảng trống lớn ở giữa thì sao? Hai cách ví vừa rồi đều gợi cho ta chú ý đến quan hệ giữa các phần.",
    "Try bringing that way of listening to the act of looking. Take those two shapes from the beginning. What do you feel when they’re close together? What if there’s a wide gap between them? Both comparisons invite us to notice the relationships between the parts."
  ),
  gift: pair(
    "Sau những năm sáng tác ở Pháp, Điềm Phùng Thị đã dành tặng tác phẩm cho người dân Huế. Theo báo Thanh Niên, món quà ấy gồm bốn trăm tác phẩm làm từ nhiều chất liệu khác nhau.",
    "After years working in France, Điềm Phùng Thị gave a collection to the people of Huế. Thanh Niên reports that her gift comprised four hundred works in a variety of materials."
  ),
  old: pair(
    "Trước khi chuyển đến đường Lê Lợi, các tác phẩm từng được giới thiệu tại nhà trưng bày số 1 đường Phan Bội Châu. Nếu từng đến Huế từ lâu, có thể bạn còn nhớ địa chỉ cũ ấy.",
    "Before the move to Lê Lợi Street, works were displayed at number 1 Phan Bội Châu Street. If you visited Huế years ago, you may remember that earlier address."
  ),
  opening: pair(
    "Khi trung tâm ở đây khai trương vào tháng tư năm 2018, hơn một trăm tác phẩm điêu khắc và hội họa được giới thiệu. Con số ấy nói về cuộc trưng bày lúc mở cửa, khác với số tác phẩm bà đã hiến tặng.",
    "When the centre here opened in April 2018, it presented more than a hundred sculptures and paintings. That number describes the opening display, rather than the size of the gift."
  ),
  space: pair(
    "Bài tường thuật ngày khai trương mô tả hai không gian, trong ngôi nhà hai tầng kiến trúc Pháp và ngoài trời gần công viên. Đó là cách trưng bày được ghi nhận lúc ấy. Hôm nay bạn có thể thử cách nhìn vừa rồi với bất kỳ tác phẩm nào mình gặp.",
    "The opening report describes two settings: inside a two-storey French-style building and outdoors near the park. That was the arrangement at the time. Today you can try the same way of looking with whatever work you encounter."
  ),
  close: pair(
    "Còn một nơi trên đường Lê Lợi gắn với bà từ khi chưa có triển lãm nào cả. Đó là trường Đồng Khánh, nơi cô học trò Phùng Thị Cúc từng theo học. Mời bạn tiếp tục đến ngôi trường ấy, nay mang tên Hai Bà Trưng.",
    "One more place on Lê Lợi connects us with her long before any exhibition. Phùng Thị Cúc was once a pupil at Đồng Khánh. Let’s continue to that school, now called Hai Bà Trưng."
  ),
});

const quiz: QuizQuestion[] = [
  question("place", "address",
    pair("Trung tâm ở địa chỉ nào trên đường Lê Lợi?", "Which number on Lê Lợi Street is the centre?"),
    [pair("17", "17"), pair("1", "1"), pair("27", "27"), pair("7", "7")],
    pair("Số 17 là địa chỉ trưng bày trên đường Lê Lợi.", "Number 17 is the exhibition address on Lê Lợi.")),
  question("meaning", "seven",
    pair("Con số bảy chỉ gì trong ngôn ngữ điêu khắc của bà?", "What does seven count in her sculptural language?"),
    [pair("Các mô-đun cơ bản", "Basic modules"), pair("Các phòng tranh", "Galleries"), pair("Các chất liệu", "Materials"), pair("Các lần triển lãm", "Exhibitions")],
    pair("Bảy hình cơ bản là vốn hình khối của bà.", "Seven shapes form her visual vocabulary.")),
  question("history", "birth",
    pair("Tên khai sinh của Điềm Phùng Thị là gì?", "What was the artist’s birth name?"),
    [pair("Phùng Thị Cúc", "Phùng Thị Cúc"), pair("Đào Thị Xuân Yến", "Đào Thị Xuân Yến"), pair("Thái Kim Lan", "Thái Kim Lan"), pair("Nguyễn Thị Quang Thái", "Nguyễn Thị Quang Thái")],
    pair("Phùng Thị Cúc là tên lúc chào đời.", "She was born Phùng Thị Cúc.")),
  question("history", "training",
    pair("Bà tốt nghiệp ngành nào năm 1946?", "What did she graduate in in 1946?"),
    [pair("Nha khoa", "Dentistry"), pair("Kiến trúc", "Architecture"), pair("Điêu khắc", "Sculpture"), pair("Âm nhạc", "Music")],
    pair("Bà được đào tạo về nha khoa trước khi theo điêu khắc.", "Dental training preceded sculpture.")),
  question("history", "france",
    pair("Bà bao nhiêu tuổi khi có triển lãm cá nhân đầu tiên?", "How old was she at her first solo exhibition?"),
    [pair("46", "46"), pair("26", "26"), pair("36", "36"), pair("56", "56")],
    pair("Triển lãm riêng đầu tiên diễn ra khi bà đã ngoài bốn mươi.", "Her first solo show came in her forties.")),
  question("place", "eyes",
    pair("Chi tiết nào được nhấn mạnh trên hai gương mặt thời kỳ đầu?", "Which feature stands out in the two early faces?"),
    [pair("Đôi mắt", "The eyes"), pair("Mái tóc", "The hair"), pair("Đôi tai", "The ears"), pair("Vầng trán", "The forehead")],
    pair("Ánh nhìn gợi tâm trạng của nhân vật.", "The gaze suggests the sitter’s mood.")),
  question("meaning", "earth",
    pair("Theo bài viết, phần bụng tròn trong Trái đất gợi điều gì?", "What does the rounded belly in Earth suggest to the reviewer?"),
    [pair("Sinh nở và sự sống", "Birth and life"), pair("Chuyển động của biển", "Ocean currents"), pair("Âm thanh thành phố", "City sounds"), pair("Một vòng quay máy móc", "Mechanical rotation")],
    pair("Đó là một cách đọc biểu tượng về sự sống.", "The reviewer reads the curve as a symbol of life.")),
  question("place", "leaf",
    pair("Trong Cau trầu, chiếc lá gợi phần nào của dáng người?", "What part of the figure does the leaf suggest in Betel and Areca?"),
    [pair("Đôi chân khoanh tròn", "Crossed legs"), pair("Hai bàn tay", "Two hands"), pair("Mái tóc", "Hair"), pair("Đôi mắt", "Eyes")],
    pair("Đường nét lá trầu được dùng để gợi đôi chân.", "The leaf’s outline suggests the legs.")),
  question("meaning", "letters",
    pair("Raymond Cogniat ví các mô-đun với gì?", "What did Raymond Cogniat compare the modules to?"),
    [pair("Mẫu tự", "Letters"), pair("Nốt nhạc", "Musical notes"), pair("Màu sắc", "Colours"), pair("Chòm sao", "Constellations")],
    pair("Ông mượn hình ảnh chữ viết để nói về hình khối.", "His comparison comes from writing.")),
  question("meaning", "notes",
    pair("Cách ví của Trần Văn Khê thuộc lĩnh vực nào?", "Which field inspired Trần Văn Khê’s comparison?"),
    [pair("Âm nhạc", "Music"), pair("Thiên văn", "Astronomy"), pair("Y học", "Medicine"), pair("Thư pháp", "Calligraphy")],
    pair("Ông ví bảy hình với bảy nốt nhạc.", "He likened the shapes to seven notes.")),
  question("meaning", "relation",
    pair("Điểm chung của hai cách ví là gì?", "What do the two comparisons have in common?"),
    [pair("Cách ghép các phần tạo nghĩa mới", "Arrangements create new meanings"), pair("Chỉ kích thước mới quan trọng", "Only size matters"), pair("Mỗi khối phải có màu riêng", "Each shape needs its own colour"), pair("Mỗi hình chỉ dùng một lần", "Each shape is used only once")],
    pair("Chữ và nốt đều có thể kết hợp theo nhiều cách.", "Letters and notes both allow many combinations.")),
  question("history", "gift",
    pair("Bà tặng bộ tác phẩm cho ai?", "Who received the collection as a gift?"),
    [pair("Người dân Huế", "The people of Huế"), pair("Trường y Hà Nội", "Hà Nội medical school"), pair("Một khách sạn", "A hotel"), pair("Một trường nhạc", "A music school")],
    pair("Món quà hướng về quê hương bà.", "The gift went to her home community.")),
  question("place", "old",
    pair("Nhà trưng bày trước đây ở đường nào?", "Which street housed the earlier gallery?"),
    [pair("Phan Bội Châu", "Phan Bội Châu"), pair("Hùng Vương", "Hùng Vương"), pair("Trương Định", "Trương Định"), pair("Hoàng Hoa Thám", "Hoàng Hoa Thám")],
    pair("Địa chỉ cũ là số 1 Phan Bội Châu.", "The earlier address was 1 Phan Bội Châu.")),
  question("history", "opening",
    pair("Sự kiện nào diễn ra tháng tư năm 2018?", "What happened in April 2018?"),
    [pair("Khai trương trung tâm ở Lê Lợi", "The Lê Lợi centre opened"), pair("Bà tốt nghiệp", "She graduated"), pair("Triển lãm cá nhân đầu tiên", "Her first solo show"), pair("Sáng tác Cau trầu", "Creation of Betel and Areca")],
    pair("Đó là mốc mở cửa tại địa chỉ mới.", "That date marks the opening at the new address.")),
  question("place", "space",
    pair("Ngoài ngôi nhà hai tầng, lúc khai trương còn trưng bày ở đâu?", "Where else were works displayed at the opening?"),
    [pair("Ngoài trời gần công viên", "Outdoors near the park"), pair("Trên cầu", "On the bridge"), pair("Trong khách sạn", "Inside the hotel"), pair("Ở nhà ga", "At the station")],
    pair("Cuộc trưng bày có cả phần ngoài trời.", "The opening display extended outdoors.")),
];

export const diemPhungThi: Stop = {
  id: "le-loi-hue.diem-phung-thi",
  order: 3,
  name: pair("Trung tâm Nghệ thuật Điềm Phùng Thị", "Điềm Phùng Thị Art Centre"),
  summary: pair("Bảy khối hình có thể kể bao nhiêu câu chuyện? Thử nhìn tác phẩm như đọc chữ hay nghe nhạc.", "How many stories can seven shapes tell? Try looking at sculpture as writing or music."),
  story,
  facts: [
    {
      label: pair("Bảy hình cơ bản", "Seven shapes"),
      value: pair("Raymond Cogniat ví chúng với mẫu tự, Trần Văn Khê ví với nốt nhạc.", "Raymond Cogniat compared the shapes to letters, Trần Văn Khê to notes."),
      sources: [art],
    },
    {
      label: pair("Hai địa chỉ", "Two addresses"),
      value: pair("Các tác phẩm từng được trưng bày ở số 1 Phan Bội Châu trước khi chuyển về 17 Lê Lợi.", "Works moved from 1 Phan Bội Châu to 17 Lê Lợi."),
      sources: [opening],
    },
    {
      label: pair("Một nữ sinh Đồng Khánh", "A Đồng Khánh pupil"),
      value: pair("Nhà điêu khắc từng học tại ngôi trường nay mang tên Hai Bà Trưng.", "The sculptor attended the school now called Hai Bà Trưng."),
      sources: [school],
    },
  ],
  suggestedQuestions: [
    pair("Vì sao gọi bảy hình là bảy mẫu tự?", "Why call the shapes seven letters?"),
    pair("Tác phẩm Cau trầu gợi hình người ra sao?", "How does Betel and Areca suggest a figure?"),
    pair("Bà học ngành gì trước khi làm điêu khắc?", "What did she study before sculpture?"),
  ],
  quiz,
  coords: { latitude: 16.466972, longitude: 107.58956 },
  coordsVerified: false,
  triggerRadiusM: 30,
  sources: [opening, art, school],
};
