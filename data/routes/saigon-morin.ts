import type { QuizQuestion, Stop } from "@/types/heritage";

import { buildStory, cited, pair } from "../story";
import { morin } from "../le-loi-sources";

const { story, storyCitations, question } = buildStory("saigon-morin", {
  start: pair(
    "Từ cầu Trường Tiền, mời bạn dừng trên vỉa hè trước khách sạn Saigon Morin rồi nhìn về phía cầu một lần nữa. Ngay đầu cầu, bên bờ sông Hương, bạn có thể thấy vì sao đây là một vị trí thuận lợi cho khách sạn.",
    "Coming from Trường Tiền Bridge, pause on the pavement outside Saigon Morin and look back towards the bridge. From here, you can see why a spot right by the crossing, on the bank of the Perfume River, was a good place for a hotel."
  ),
  name: cited(
    "Dù mặt tiền ngày nay mang tên Morin, người cho xây Grand Hôtel de Hué năm 1901 lại là ông Bogaert. Trong số những người từng đến nghỉ có các kỹ sư làm việc ở ga Huế.[]",
    "The name on the building today may be Morin, but it was Bogaert who had the Grand Hôtel de Hué built in 1901. Among its guests were engineers working at Huế railway station.[]",
    morin
  ),
  cinema: cited(
    "Nếu sống ở Huế thời ấy, bạn không cần thuê phòng mới có lý do bước vào đây: ngay trong tòa nhà chính từng có một rạp chiếu phim mang tên Cinéma Morin.[]",
    "If you lived in Huế then, you didn’t need to book a room to come inside: the main building housed a cinema called Cinéma Morin.[]",
    morin
  ),
  library: pair(
    "Người không đến xem phim cũng có thể tìm đến thư viện. Vậy là ở cùng một địa chỉ, có người mong tới giờ chiếu, người khác lại tìm một cuốn sách.",
    "There was a library here too, so at the same address some people came for the silver screen while others came for a book."
  ),
  shop: cited(
    "Gia đình Morin còn kinh doanh hàng tiêu dùng và từng quảng cáo rằng từ chiếc nôi lúc chào đời đến cỗ quan tài khi từ giã cõi đời, thứ gì cũng có thể mua ở Morin.[] Bạn thử đoán xem họ muốn khách hàng nhớ điều gì về cửa hàng?",
    "The Morin family also sold household goods. One advertisement claimed you could buy everything from a cradle at birth to a coffin at death.[] What impression do you think they wanted customers to take away?",
    morin
  ),
  sale: pair(
    "Tên Morin còn ở lại với tòa nhà lâu hơn thời gian gia đình điều hành khách sạn: tháng bảy năm 1951, họ ký giấy bán cơ sở này cho một doanh nhân Việt Nam.",
    "The Morin name outlasted the family’s management: in July 1951 they signed an agreement to sell the property to a Vietnamese businessman."
  ),
  study: pair(
    "Đến năm 1957, tòa nhà được dùng làm trụ sở Viện Đại học Huế. Lần này, hãy thử hình dung một người bước vào đây để làm việc ở một cơ sở giáo dục thay vì đến nhận phòng.",
    "In 1957 the building served as the headquarters of the University of Huế. This time picture someone coming through the entrance to work at a university rather than to check in."
  ),
  return: cited(
    "Đến năm 1989, tòa nhà lại đón khách lưu trú.[] Vì vậy, năm 1901 đánh dấu khởi đầu câu chuyện khách sạn, chứ không có nghĩa tòa nhà đã làm khách sạn liên tục từ đó đến nay.",
    "By 1989 the building was taking overnight guests again.[] So 1901 marks the beginning of the hotel’s story, not an uninterrupted run as a hotel.",
    morin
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
  storyCitations,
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
