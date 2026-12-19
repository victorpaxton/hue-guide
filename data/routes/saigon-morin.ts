import type { QuizQuestion, Source, Stop } from "@/types/heritage";

import { buildStory, pair } from "../story";

const anniversary: Source = {
  publisher: "Thanh Niên",
  title: "Thanh Niên — Khách sạn lâu đời nhất cố đô Huế tròn 122 tuổi",
  url: "https://thanhnien.vn/khach-san-lau-doi-nhat-co-do-hue-tron-122-tuoi-185230327161030989.htm",
};
const memories: Source = {
  publisher: "Thanh Niên",
  title: "Thanh Niên — Mùa hạ, Huế và một thuở Morin…",
  url: "https://thanhnien.vn/mua-ha-hue-va-mot-thuo-morin-1851456784.htm",
};
const history: Source = {
  publisher: "Saigon Morin",
  title: "Saigon Morin — History",
  url: "https://morinhotel.com.vn/lich-su/",
};

const { story, question } = buildStory("saigon-morin", {
  front: pair(
    "Ở điểm dừng này, mời bạn đứng trên vỉa hè và chọn một góc nhìn được cả khách sạn Saigon Morin lẫn đường phố. Hãy để ý cách tòa nhà ôm lấy góc đường. Nếu chỉ nhìn từ phía Lê Lợi, bạn mới thấy một trong bốn mặt tiền của khách sạn.",
    "Here on the pavement, choose a spot where you can see both the Saigon Morin Hotel and the street. Notice how the building turns the corner. If you’ve only looked at it from Lê Lợi, you’ve seen just one of its four street fronts."
  ),
  streets: pair(
    "Ba con đường còn lại là Hùng Vương, Hoàng Hoa Thám và Trương Định. Bạn không cần đi hết một vòng. Chỉ cần nhìn dòng người qua góc Lê Lợi và Hùng Vương, rồi nhìn về phía cầu Trường Tiền chúng ta vừa đi qua.",
    "The other streets are Hùng Vương, Hoàng Hoa Thám and Trương Định. There’s no need to walk all the way round. Watch the people passing the corner of Lê Lợi and Hùng Vương, then look back towards Trường Tiền Bridge."
  ),
  photo: pair(
    "Bây giờ thử thay những chiếc xe bạn đang thấy bằng xe ngựa và xe kéo tay. Đó là một chi tiết mà tác giả bài ký trên báo Thanh Niên đã nhận ra khi xem một bức ảnh cũ chụp cảnh đón đưa khách trước tiền sảnh Morin.",
    "Now try replacing today’s traffic with horse-drawn carriages and hand-pulled rickshaws. A writer for Thanh Niên noticed both in an old photograph of guests arriving and leaving outside the hotel entrance."
  ),
  origin: pair(
    "Nếu có thể đọc tên khách sạn vào những ngày đầu, bạn sẽ không gặp chữ Morin. Năm 1901, ông Henri Bogaert cho khởi công xây khách sạn với tên gọi Grand Hôtel de Hué. Ông là chủ nhà máy gạch ngói Long Thọ.",
    "If you could read the hotel name in its earliest days, you wouldn’t find the word Morin. In 1901 Henri Bogaert began building the Grand Hôtel de Hué. He owned the Long Thọ brick and tile works."
  ),
  storm: pair(
    "Chỉ vài năm sau, cơn bão năm Thìn, năm 1904, làm khách sạn hư hỏng nặng. Theo bài viết của Thanh Niên nhân dịp kỷ niệm 122 năm khách sạn, ông Bogaert tu sửa rồi chuyển nhượng khách sạn cho ông Guérin.",
    "Only a few years later, a storm in 1904, the Year of the Dragon, badly damaged the hotel. According to Thanh Niên’s account of its 122nd anniversary, Bogaert repaired the property and transferred it to a businessman named Guérin."
  ),
  family: pair(
    "Sau đó, khách sạn về tay anh em nhà Morin. Trong tên tiếng Pháp của cơ sở mới có cả chữ chỉ anh em. Tên gia đình ấy ở lại với khách sạn, và đó là phần bạn còn đọc được trên biển hiệu Saigon Morin ngày nay.",
    "The property later passed to the Morin brothers. The French business name even included the word for brothers. Their family name stayed with the hotel, and it’s the part you can still read in the name Saigon Morin today."
  ),
  official: pair(
    "Bạn thử nghĩ xem ngoài khách đi đường, còn những ai đến đây? Khách sạn từng làm nhà khách cho cả chính quyền Nam triều và chính quyền bảo hộ Pháp. Một chuyến công vụ cũng có thể đưa người ta đến trước tiền sảnh trong bức ảnh ấy.",
    "Who else might have arrived here besides travellers on holiday? The hotel served as a guesthouse for both the Nguyễn court and the French protectorate administration. Official business could also bring someone to the entrance in that photograph."
  ),
  cinema: pair(
    "Còn nếu là người sống ở Huế, bạn có lý do gì để đến khách sạn mà không cần thuê phòng? Trong phần lịch sử do chính khách sạn công bố có nhắc đến một rạp chiếu phim mang tên Cinéma Morin, nằm ngay trong tòa nhà chính.",
    "If you lived in Huế, what might bring you to the hotel without booking a room? The hotel’s own history describes a cinema called Cinéma Morin inside the main building. You could come here for a film."
  ),
  library: pair(
    "Cũng theo tư liệu ấy, khách sạn còn có thư viện thu hút nhiều độc giả. Vậy là trong cùng một địa chỉ, có người tìm đến màn bạc, người khác lại tìm đến một cuốn sách.",
    "The same history mentions a library that attracted many readers. At one address, some people came for the silver screen and others for a book."
  ),
  shop: pair(
    "Bạn còn có thể đến đây để mua đồ dùng. Cửa hàng bách hóa của Morin từng quảng bá rằng họ có thể cung cấp từ chiếc nôi cho trẻ nhỏ đến cỗ quan tài. Một cách nói khá lạ để khách hàng hình dung hàng hóa ở đây phong phú đến đâu.",
    "You could also come to shop. The Morin general store advertised that it could supply everything from a baby’s cradle to a coffin. An unusual pair of objects, but an effective way of telling customers just how wide a range of goods it sold."
  ),
  trips: pair(
    "Và nếu muốn rời thành phố một thời gian, bạn cũng có thể bắt đầu chuyến đi từ Morin. Khách sạn kể lại rằng vào những tháng nóng nhất, họ tổ chức cho khách lên vùng núi Bà Nà.",
    "And if you wanted a break from the city, your trip could start here too. The hotel recalls arranging excursions to the mountains of Bà Nà during the hottest months."
  ),
  sale: pair(
    "Tên Morin còn ở đây lâu hơn cả thời gian gia đình quản lý khách sạn. Theo lịch sử của khách sạn, tháng bảy năm 1951, gia đình ký giấy bán cơ sở này cho một doanh nhân Việt Nam.",
    "The Morin name outlasted the family’s management. The hotel’s history dates the signing of the sale to a Vietnamese businessman to July 1951."
  ),
  study: pair(
    "Đến năm 1957, tòa nhà được dùng làm trụ sở Viện Đại học Huế. Lần này, hãy thử hình dung một người bước vào đây để làm việc ở một cơ sở giáo dục thay vì đến nhận phòng.",
    "In 1957 the building served as the headquarters of the University of Huế. This time picture someone coming through the entrance to work at a university rather than to check in."
  ),
  return: pair(
    "Đến năm 1989, theo niên biểu của Morin, nơi đây lại đón khách lưu trú. Bởi vậy, năm 1901 đánh dấu khởi đầu câu chuyện khách sạn chứ không có nghĩa tòa nhà chỉ làm khách sạn suốt từ đó đến nay.",
    "By 1989, according to the Morin account, the building was taking overnight guests again. So 1901 marks the beginning of the hotel’s story, not an uninterrupted run as a hotel."
  ),
  close: pair(
    "Trước khi đi tiếp, bạn hãy nhìn lại góc đường một lần nữa. Cái tên trên biển hiệu kể chuyện một gia đình. Còn thư viện và rạp chiếu phim gợi một cách kể khác. Nếu kể bằng những gì người ta mang theo qua cửa, ta sẽ có cả hành lý, sách và vé xem phim. Ở điểm dừng tiếp theo, chúng ta sẽ thử một cách kể chuyện khác, bằng những khối điêu khắc của Điềm Phùng Thị.",
    "Before we move on, take one more look at the corner. The sign tells a family story. The library and cinema suggest another way to tell it. Think of what people might have carried through the door: luggage, books and cinema tickets. At our next stop we’ll try a different way of telling stories, through the sculptural forms of Điềm Phùng Thị."
  ),
});

const quiz: QuizQuestion[] = [
  question("place", "front",
    pair("Khách sạn có bao nhiêu mặt tiền?", "How many street fronts does the hotel have?"),
    [pair("4", "4"), pair("2", "2"), pair("3", "3"), pair("6", "6")],
    pair("Lê Lợi chỉ là một trong bốn mặt.", "Lê Lợi accounts for just one of four.")),
  question("place", "streets",
    pair("Góc đường nào được gợi ý để quan sát dòng người?", "Which corner does the guide suggest watching?"),
    [pair("Lê Lợi và Hùng Vương", "Lê Lợi and Hùng Vương"), pair("Lê Lợi và Nguyễn Huệ", "Lê Lợi and Nguyễn Huệ"), pair("Hà Nội và Đống Đa", "Hà Nội and Đống Đa"), pair("Trần Hưng Đạo và Huỳnh Thúc Kháng", "Trần Hưng Đạo and Huỳnh Thúc Kháng")],
    pair("Hùng Vương và Lê Lợi đều tiếp giáp khách sạn.", "Both streets border the hotel.")),
  question("meaning", "photo",
    pair("Chi tiết nào trong ảnh cho biết khách từng đi lại ra sao?", "What in the photograph tells us how guests travelled?"),
    [pair("Xe ngựa và xe kéo tay", "Carriages and rickshaws"), pair("Vé tàu điện", "Tram tickets"), pair("Bản đồ đường bộ", "Road maps"), pair("Lịch tàu biển", "Sailing schedules")],
    pair("Bức ảnh ghi lại phương tiện đón đưa khách trước sảnh.", "The photograph shows vehicles serving the entrance.")),
  question("history", "origin",
    pair("Ai cho khởi công xây khách sạn năm 1901?", "Who started building the hotel in 1901?"),
    [pair("Henri Bogaert", "Henri Bogaert"), pair("A. Guérin", "A. Guérin"), pair("Wladimir Morin", "Wladimir Morin"), pair("Albert Sallet", "Albert Sallet")],
    pair("Người chủ đầu tiên là ông Bogaert ở Long Thọ.", "Bogaert of Long Thọ was the first owner.")),
  question("history", "storm",
    pair("Biến cố nào khiến khách sạn phải sửa chữa năm 1904?", "What led to repairs in 1904?"),
    [pair("Bão", "A storm"), pair("Hỏa hoạn", "A fire"), pair("Động đất", "An earthquake"), pair("Sạt lở", "A landslide")],
    pair("Cơn bão năm Thìn gây hư hỏng nặng.", "The Year of the Dragon storm caused serious damage.")),
  question("meaning", "family",
    pair("Chữ Morin trên biển hiệu gợi đến ai?", "Whom does Morin on the sign recall?"),
    [pair("Gia đình từng sở hữu khách sạn", "A family that owned the hotel"), pair("Kiến trúc sư cây cầu", "The bridge architect"), pair("Người lập xưởng gạch", "The brickworks founder"), pair("Một đoàn phim", "A film crew")],
    pair("Tên khách sạn giữ lại họ của các anh em Morin.", "The hotel kept the brothers’ surname.")),
  question("meaning", "official",
    pair("Vai trò nhà khách gắn với những cơ quan nào?", "Whom did the hotel serve as an official guesthouse?"),
    [pair("Nam triều và chính quyền bảo hộ", "The court and protectorate administration"), pair("Hai trường trung học", "Two secondary schools"), pair("Các hội họa sĩ", "Artists’ societies"), pair("Các hãng đường sắt", "Railway companies")],
    pair("Hai bộ máy chính quyền cùng sử dụng nhà khách.", "Both administrations used its hospitality.")),
  question("place", "cinema",
    pair("Rạp Cinéma Morin nằm ở đâu?", "Where was Cinéma Morin?"),
    [pair("Trong tòa nhà chính", "In the main building"), pair("Trên cầu", "On the bridge"), pair("Trong trường học", "In a school"), pair("Ở bến đò", "At the ferry landing")],
    pair("Rạp là một phần của khách sạn.", "The cinema was part of the hotel.")),
  question("place", "library",
    pair("Độc giả tìm đến không gian nào ở Morin?", "Which space drew readers to the Morin?"),
    [pair("Thư viện", "Library"), pair("Phòng chiếu", "Screening room"), pair("Nhà ga", "Station"), pair("Phòng tiệc", "Banquet room")],
    pair("Thư viện bổ sung một sinh hoạt văn hóa bên cạnh điện ảnh.", "Reading shared the address with cinema.")),
  question("meaning", "shop",
    pair("Hình ảnh chiếc nôi và cỗ quan tài muốn nói điều gì?", "What did the cradle and coffin suggest?"),
    [pair("Mặt hàng rất đa dạng", "A wide range of goods"), pair("Cửa hàng chỉ bán gỗ", "Only timber was sold"), pair("Hai loại phòng nghỉ", "Two types of rooms"), pair("Tên hai bộ phim", "Two film titles")],
    pair("Hai đầu đời người gợi cả một đời mua sắm.", "The contrast suggested a lifetime’s needs.")),
  question("place", "trips",
    pair("Điểm đến miền núi nào được nhắc trong các chuyến đi mùa nóng?", "Which mountain destination featured in hot-weather excursions?"),
    [pair("Bà Nà", "Bà Nà"), pair("Đà Lạt", "Đà Lạt"), pair("Sa Pa", "Sa Pa"), pair("Tam Đảo", "Tam Đảo")],
    pair("Morin từng tổ chức chuyến đi lên Bà Nà.", "The hotel arranged trips to Bà Nà.")),
  question("history", "sale",
    pair("Điều gì diễn ra năm 1951 theo lịch sử khách sạn?", "According to the hotel, what happened in 1951?"),
    [pair("Gia đình ký bán cơ sở", "The family signed the sale"), pair("Khách sạn khởi công", "Construction began"), pair("Bão năm Thìn", "The Dragon Year storm"), pair("Gia đình mua khách sạn", "The family bought the hotel")],
    pair("Tên Morin vẫn còn sau khi đổi chủ.", "The surname survived the sale.")),
  question("history", "study",
    pair("Cơ sở nào dùng tòa nhà làm trụ sở năm 1957?", "Which institution used the building as its headquarters in 1957?"),
    [pair("Viện Đại học Huế", "University of Huế"), pair("Trường Quốc Học", "Quốc Học School"), pair("Trường Đồng Khánh", "Đồng Khánh School"), pair("Trường Bá Công", "Bá Công School")],
    pair("Tòa nhà từng phục vụ giáo dục đại học.", "The building had a university chapter.")),
  question("history", "return",
    pair("Công dụng nào trở lại vào năm 1989?", "Which use returned in 1989?"),
    [pair("Đón khách lưu trú", "Overnight accommodation"), pair("Đúc tiền", "Minting coins"), pair("Đào tạo đại học", "University education"), pair("Sản xuất gạch", "Brickmaking")],
    pair("Khách lưu trú trở lại sau giai đoạn làm trụ sở đại học.", "Guests returned after the university period.")),
  question("meaning", "close",
    pair("Vì sao cả sách lẫn vé xem phim đều hợp với câu chuyện Morin?", "Why do books and cinema tickets both fit the Morin story?"),
    [pair("Nơi đây có thư viện và rạp", "It had a library and cinema"), pair("Khách trả tiền bằng sách", "Guests paid in books"), pair("Khách sạn chỉ đón diễn viên", "Only actors could stay"), pair("Hai thứ là giấy tờ nhận phòng", "Both were check-in documents")],
    pair("Người ta có thể đến đọc sách hoặc xem phim mà không ở lại.", "People could visit for a book or film without staying overnight.")),
];

export const saigonMorin: Stop = {
  id: "le-loi-hue.saigon-morin",
  order: 2,
  name: pair("Khách sạn Saigon Morin", "Saigon Morin Hotel"),
  summary: pair("Lần theo một bức ảnh cũ, từ xe ngựa trước sảnh đến rạp chiếu phim trong khách sạn.", "Follow an old photograph from the carriages at the entrance to a cinema inside the hotel."),
  story,
  facts: [
    {
      label: pair("Tên ban đầu", "The original name"),
      value: pair("Năm 1901, Henri Bogaert cho xây Grand Hôtel de Hué.", "Henri Bogaert began building the Grand Hôtel de Hué in 1901."),
      sources: [anniversary],
    },
    {
      label: pair("Trước sảnh", "At the entrance"),
      value: pair("Một bức ảnh xưa ghi lại xe ngựa và xe kéo tay đón đưa khách.", "An early photograph shows carriages and rickshaws at the entrance."),
      sources: [memories],
    },
    {
      label: pair("Trụ sở đại học", "University years"),
      value: pair("Năm 1957, tòa nhà được dùng làm trụ sở Viện Đại học Huế.", "The building served as the headquarters of the University of Huế in 1957."),
      sources: [history],
    },
  ],
  suggestedQuestions: [
    pair("Tên Morin đến từ đâu?", "Where did the name Morin come from?"),
    pair("Người Huế đến Morin làm gì ngoài lưu trú?", "Why else might local people visit?"),
    pair("Tòa nhà từng gắn với đại học nào?", "Which university used the building?"),
  ],
  quiz,
  coords: { latitude: 16.466576, longitude: 107.5903 },
  coordsVerified: false,
  triggerRadiusM: 35,
  sources: [anniversary, memories, history],
};
