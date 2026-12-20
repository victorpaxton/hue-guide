import type { QuizQuestion, Stop } from "@/types/heritage";

import { buildStory, pair } from "../story";
import { morin } from "../le-loi-sources";

const { story, question } = buildStory("saigon-morin", {
  start: pair(
    "Từ cầu Trường Tiền, mời bạn dừng ở vỉa hè trước khách sạn Saigon Morin. Thử nhìn về phía cầu một lần nữa. Khi kể lịch sử của mình, khách sạn nhắc đến vị trí ngay trước cầu, bên bờ sông Hương, như một lý do giúp việc kinh doanh thuận lợi.",
    "Coming from Trường Tiền Bridge, pause on the pavement outside the Saigon Morin. Look back towards the bridge. In its own history the hotel points to this position facing the bridge, on the bank of the Perfume River, as one reason for its success."
  ),
  name: pair(
    "Nếu tìm tên Morin ở những dòng đầu câu chuyện về tòa nhà, bạn có thể bất ngờ. Theo bản lịch sử do khách sạn công bố, chính ông Bogaert cho xây Grand Hôtel de Hué năm 1901. Trong số khách đến nghỉ có những kỹ sư làm việc ở ga Huế.",
    "The first name in the building’s story might surprise you. According to the hotel’s own account, it was Bogaert who had the Grand Hôtel de Hué built in 1901. Among its guests were engineers working at Huế railway station."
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
    "Gia đình Morin còn kinh doanh cả hàng tiêu dùng. Bản lịch sử khách sạn kể lại một lời quảng cáo rất dễ nhớ: từ chiếc nôi lúc chào đời đến cỗ quan tài khi từ giã cõi đời, người ta đều có thể mua ở Morin. Bạn thử đoán xem lời quảng cáo ấy muốn khách hàng nhớ điều gì về cửa hàng?",
    "The Morin family also dealt in household goods. The hotel recalls a striking advertisement: from a cradle at birth to a coffin at death, you could buy both at Morin. What impression do you think the shop wanted customers to take away?"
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
});

const quiz: QuizQuestion[] = [
  question("history", "name",
    pair("Theo khách sạn, ai cho xây Grand Hôtel de Hué?", "Whom does the hotel credit with building the Grand Hôtel de Hué?"),
    [pair("Bogaert", "Bogaert"), pair("Wladimir Morin", "Wladimir Morin"), pair("Albert Sallet", "Albert Sallet"), pair("Léopold Cadière", "Léopold Cadière")],
    pair("Khách sạn ghi nhận ông Bogaert cho xây Grand Hôtel de Hué năm 1901.", "The hotel credits Bogaert with having the Grand Hôtel de Hué built in 1901.")),
  question("place", "cinema",
    pair("Rạp Cinéma Morin nằm ở đâu?", "Where was Cinéma Morin?"),
    [pair("Trong tòa nhà chính", "In the main building"), pair("Trên cầu", "On the bridge"), pair("Trong trường học", "In a school"), pair("Ở bến đò", "At the ferry landing")],
    pair("Rạp là một phần của khách sạn.", "The cinema was part of the hotel.")),
  question("place", "library",
    pair("Độc giả tìm đến không gian nào ở Morin?", "Which space drew readers to the Morin?"),
    [pair("Thư viện", "Library"), pair("Phòng chiếu", "Screening room"), pair("Nhà ga", "Station"), pair("Phòng tiệc", "Banquet room")],
    pair("Thư viện bổ sung một sinh hoạt văn hóa bên cạnh điện ảnh.", "Reading shared the address with cinema.")),
  question("meaning", "shop",
    pair("Hình ảnh chiếc nôi và cỗ quan tài gợi điều gì về cửa hàng?", "What does the cradle and coffin advertisement suggest?"),
    [pair("Hàng hóa đa dạng", "A wide range of goods"), pair("Chỉ bán đồ trẻ em", "Only children’s goods"), pair("Chỉ bán sách", "Only books"), pair("Chỉ bán vé", "Only tickets")],
    pair("Lời quảng cáo dùng hai đầu cuộc đời để gợi sự đa dạng của hàng hóa.", "The advertisement evokes a lifetime to suggest the range of goods.")),
  question("history", "study",
    pair("Cơ sở nào dùng tòa nhà làm trụ sở năm 1957?", "Which institution used the building as its headquarters in 1957?"),
    [pair("Viện Đại học Huế", "University of Huế"), pair("Trường Quốc Học", "Quốc Học School"), pair("Trường Đồng Khánh", "Đồng Khánh School"), pair("Trường Bá Công", "Bá Công School")],
    pair("Tòa nhà từng phục vụ giáo dục đại học.", "The building had a university chapter.")),
  question("meaning", "return",
    pair("Công dụng nào trở lại vào năm 1989?", "Which use returned in 1989?"),
    [pair("Đón khách lưu trú", "Overnight accommodation"), pair("Đúc tiền", "Minting coins"), pair("Đào tạo đại học", "University education"), pair("Sản xuất gạch", "Brickmaking")],
    pair("Khách lưu trú trở lại sau giai đoạn làm trụ sở đại học.", "Guests returned after the university period.")),
];

export const saigonMorin: Stop = {
  id: "le-loi-hue.saigon-morin",
  order: 2,
  name: pair("Khách sạn Saigon Morin", "Saigon Morin Hotel"),
  summary: pair("Một địa chỉ từng đón cả khán giả xem phim, độc giả và người làm việc ở đại học.", "One address for filmgoers, readers and university staff."),
  story,
  facts: [
    {
      label: pair("Khởi đầu", "Origins"),
      value: pair("Khách sạn ghi nhận ông Bogaert cho xây Grand Hôtel de Hué năm 1901.", "The hotel credits Bogaert with having the Grand Hôtel de Hué built in 1901."),
      sources: [morin],
    },
    {
      label: pair("Cinéma Morin", "Cinéma Morin"),
      value: pair("Rạp là một phần của khách sạn.", "The cinema was part of the hotel."),
      sources: [morin],
    },
    {
      label: pair("Đại học", "University"),
      value: pair("Tòa nhà từng phục vụ giáo dục đại học.", "The building had a university chapter."),
      sources: [morin],
    },
  ],
  suggestedQuestions: [
    pair("Theo khách sạn, ai cho xây Grand Hôtel de Hué?", "Whom does the hotel credit with building the Grand Hôtel de Hué?"),
    pair("Độc giả tìm đến không gian nào ở Morin?", "Which space drew readers to the Morin?"),
    pair("Cơ sở nào dùng tòa nhà làm trụ sở năm 1957?", "Which institution used the building as its headquarters in 1957?"),
  ],
  quiz,
  coords: { latitude: 16.466576, longitude: 107.5903 },
  coordsVerified: false,
  triggerRadiusM: 35,
  sources: [morin],
};
