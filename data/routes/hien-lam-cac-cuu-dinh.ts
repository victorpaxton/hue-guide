import type { QuizQuestion, Stop } from "@/types/heritage";

import { buildStory, cited, pair } from "../story";
import { catalogue, exhibition, motifs, register, urns } from "../dai-noi-sources";

const { story, storyCitations, question } = buildStory("hien-lam-cac-cuu-dinh", {
  columns: pair(
    "Mời bạn nhìn từ sân Thế Miếu lên Hiển Lâm Các. Tòa gác có ba tầng, nhưng bạn thử hình dung một cây cột gỗ đi suốt từ dưới lên trên, không dừng ở sàn tầng hai. Trong số hai mươi bốn cột gỗ đỡ tòa gác, có bốn cây như thế.",
    "Look up from the temple courtyard at Hiển Lâm Pavilion. There are three storeys, but picture a wooden column rising straight through them without stopping at the second floor. Four of the twenty-four columns supporting the pavilion do just that."
  ),
  frame: cited(
    "Hiển Lâm Các khởi công năm 1821 và khánh thành một năm sau. Nếu lúc nãy bạn nhìn theo chiều cao của bốn cột chính, giờ hãy nhìn ngang ra những lớp mái: cả ba tầng có tất cả mười hai mái.[] Thử hình dung những cây cột dài ấy nối ba tầng thành một bộ khung như thế nào.",
    "Work on Hiển Lâm Pavilion began in 1821 and it was inaugurated a year later. Having followed the four main columns upwards, look across the rooflines: the three storeys have twelve roofs in all.[] Picture how those long columns tie the three levels into a single frame.",
    exhibition
  ),
  casting: cited(
    "Từ tòa gác, bạn hãy nhìn sang chín chiếc đỉnh đồng trong sân Thế Miếu. Chữ Cửu trong tên Cửu Đỉnh nghĩa là chín, và cả bộ được đúc theo lệnh vua Minh Mạng từ năm 1835 đến năm 1837.[]",
    "From the pavilion, turn towards the nine bronze urns in the temple courtyard. Cửu means nine, and the set was cast on Minh Mạng’s orders between 1835 and 1837.[]",
    urns
  ),
  chronology: pair(
    "Như vậy, khi công việc đúc đỉnh bắt đầu, Hiển Lâm Các đã hiện diện ở đây hơn mười năm.",
    "So by the time casting began, Hiển Lâm Pavilion had already stood here for more than a decade."
  ),
  panels: cited(
    "Mỗi chiếc đỉnh mang mười bảy hình đúc nổi và hai chữ Hán ghi tên đỉnh.[] Nếu tính phần tên là một mảng nữa, mỗi đỉnh có mười tám mảng, cả chín đỉnh là một trăm sáu mươi hai mảng đúc nổi.[]",
    "Each urn bears seventeen images in relief and two Chinese characters giving its name.[] Counting the name as one more panel gives eighteen per urn, or 162 relief panels across the nine vessels.[]",
    catalogue, urns
  ),
  sun: cited(
    "Bạn có thể bắt đầu với Cao đỉnh. Hãy thử tìm hình mặt trời. Cũng trên chiếc đỉnh này, người thợ đã thể hiện cả Biển Đông, một con hổ, một quả mít và hạt thóc tẻ. Có lẽ khi nghe nói đến báu vật của triều đình, ít ai nghĩ mình sẽ gặp ở đây một thứ quả gần gũi như quả mít.[]",
    "You might start with Cao Urn. See if you can find the sun. On this same urn, the craftspeople depicted the East Sea, a tiger, a jackfruit and grains of ordinary rice. A familiar fruit like the jackfruit might not be the first thing you’d expect to find on an imperial treasure.[]",
    motifs
  ),
  moon: cited(
    "Sang Nhân đỉnh, thay cho mặt trời là mặt trăng. Nếu muốn tìm một hình ảnh của Huế, bạn hãy thử tìm núi Ngự Bình và sông Hương. Cả hai đều có mặt trên Nhân đỉnh, cùng với hoa sen, chim công và hạt thóc nếp.[]",
    "On Nhân Urn, the moon takes the place of the sun. For a glimpse of Huế itself, look for Ngự Bình Mountain and the Perfume River. Both appear on Nhân Urn, along with a lotus, a peacock and grains of sticky rice.[]",
    motifs
  ),
  record: pair(
    "Từ một hạt thóc đến cả một vùng biển, những hình ảnh ấy giúp chúng ta tìm hiểu người xưa đã chọn những gì để kể về đất nước mình. Đó cũng là lý do Cửu Đỉnh thường được ví như một bộ bách khoa thư bằng đồng về thiên nhiên và đời sống ở Việt Nam nửa đầu thế kỷ mười chín.",
    "From a single grain of rice to an entire sea, these images show what people chose to record about their country. That’s why the urns are often compared to a bronze encyclopaedia of nature and life in Vietnam in the first half of the nineteenth century."
  ),
  register: cited(
    "Đến năm 2024, chính những bản đúc nổi trên chín chiếc đỉnh đồng được ghi danh vào Danh mục Di sản tư liệu khu vực châu Á – Thái Bình Dương thuộc Chương trình Ký ức Thế giới của UNESCO.[]",
    "In 2024, the bas-reliefs on the nine bronze urns were inscribed on the Asia-Pacific Regional Register of UNESCO’s Memory of the World Programme.[]",
    register
  ),
  end: pair(
    "Nếu chọn một hình ảnh để kể lại chuyến đi hôm nay, bạn sẽ chọn cả dòng sông Hương hay một hạt thóc nhỏ? Trước khi sang cung Diên Thọ, mời bạn dành thêm một chút thời gian tìm hình ảnh ấy.",
    "If you chose one image to tell someone about today’s walk, would it be the whole Perfume River or a single grain of rice? Take a moment to find your choice before we move on to Diên Thọ Palace."
  ),
});

const quiz: QuizQuestion[] = [
  question("place", "columns",
    pair("Bao nhiêu cột gỗ xuyên suốt ba tầng?", "How many columns run through all three storeys?"),
    [pair("4", "4"), pair("3", "3"), pair("9", "9"), pair("24", "24")],
    pair("Bốn trong số 24 cột gỗ của Hiển Lâm Các xuyên suốt ba tầng.", "Four of the pavilion’s 24 wooden columns run through all three storeys.")),
  question("meaning", "frame",
    pair("Bốn cột chính giúp bạn hình dung điều gì về bộ khung?", "What do the four main columns help you picture?"),
    [pair("Ba tầng nối với nhau", "The three levels joined together"), pair("Mỗi tầng đứng riêng", "Independent storeys"), pair("Chỉ tầng trên có cột", "Columns only on the top floor"), pair("Tầng dưới không có cột", "No columns below")],
    pair("Bốn cột chạy suốt chiều cao tòa gác.", "Four columns run the full height of the pavilion.")),
  question("history", "casting",
    pair("Ai ra lệnh đúc Cửu Đỉnh?", "Who ordered the casting of the nine urns?"),
    [pair("Minh Mạng", "Minh Mạng"), pair("Gia Long", "Gia Long"), pair("Thiệu Trị", "Thiệu Trị"), pair("Khải Định", "Khải Định")],
    pair("Việc đúc đỉnh theo lệnh vua Minh Mạng diễn ra từ năm 1835 đến năm 1837.", "The casting ordered by Minh Mạng ran from 1835 to 1837.")),
  question("history", "chronology",
    pair("Khi bắt đầu đúc Cửu Đỉnh, Hiển Lâm Các đã ở giai đoạn nào?", "When casting began, what was the status of Hiển Lâm Pavilion?"),
    [pair("Đã hiện diện hơn mười năm", "It had stood for over a decade"), pair("Chưa khởi công", "Construction had not started"), pair("Vừa khởi công cùng ngày", "Work began that same day"), pair("Đang xây tầng đầu tiên", "The first storey was being built")],
    pair("Tòa gác được hoàn thành trước khi công việc đúc đỉnh bắt đầu.", "The pavilion was already complete before casting began.")),
  question("meaning", "panels",
    pair("Con số 162 trong câu chuyện bao gồm những gì?", "What is included in the total of 162 panels?"),
    [pair("Cả hình và chữ trên chín đỉnh", "Both images and writing across the nine urns"), pair("Chỉ hình các con vật", "Only pictures of animals"), pair("Chỉ hình trên một đỉnh", "Only images on one urn"), pair("Chỉ các dòng chữ trên miệng đỉnh", "Only inscriptions on the rims")],
    pair("Con số 162 tính cả hình và chữ trên chín đỉnh.", "The total of 162 includes both imagery and lettering across the nine urns.")),
  question("place", "sun",
    pair("Quả nào được thể hiện trên Cao đỉnh cùng với mặt trời?", "Which fruit appears on Cao Urn along with the sun?"),
    [pair("Quả mít", "Jackfruit"), pair("Quả xoài", "Mango"), pair("Quả lê", "Pear"), pair("Quả vải", "Lychee")],
    pair("Trên Cao đỉnh có cả mặt trời, quả mít và hạt thóc tẻ.", "Cao Urn depicts the sun, a jackfruit and grains of ordinary rice.")),
  question("place", "moon",
    pair("Hai địa danh nào của Huế cùng xuất hiện trên Nhân đỉnh?", "Which two Huế landmarks appear together on Nhân Urn?"),
    [pair("Núi Ngự Bình và sông Hương", "Ngự Bình Mountain and the Perfume River"), pair("Ngọ Môn và Thế Miếu", "Ngọ Môn and Thế Miếu"), pair("Điện Thái Hòa và Hiển Lâm Các", "Thái Hòa Palace and Hiển Lâm Pavilion"), pair("Cầu Trung Đạo và Ngọ Môn", "Trung Đạo Bridge and Ngọ Môn")],
    pair("Nhân đỉnh có hình núi Ngự Bình và sông Hương bên cạnh những hình ảnh khác như mặt trăng.", "The mountain and river share Nhân Urn with the moon and other images.")),
  question("meaning", "record",
    pair("Vì sao Cửu Đỉnh được ví như một bộ bách khoa thư bằng đồng?", "Why have the urns been compared to a bronze encyclopaedia?"),
    [pair("Hình ảnh ghi lại nhiều mặt của thiên nhiên và đời sống", "They document many aspects of nature and life"), pair("Chỉ vì đỉnh có chữ Hán", "Solely because they bear Chinese characters"), pair("Vì có sách cất trong đỉnh", "Because books were kept inside them"), pair("Vì mỗi đỉnh chỉ mô tả một ngọn núi", "Because each depicts only one mountain")],
    pair("Những hình ảnh từ hạt thóc đến vùng biển cho thấy sự đa dạng của đề tài.", "Subjects ranging from rice grains to a sea illustrate the breadth of the record.")),
  question("history", "register",
    pair("Đối tượng nào được ghi danh vào danh mục tư liệu khu vực năm 2024?", "What was inscribed on the regional documentary register in 2024?"),
    [pair("Các bản đúc nổi trên Cửu Đỉnh", "The bas-reliefs on the nine urns"), pair("Toàn bộ Hoàng thành", "The entire Imperial City"), pair("Kiến trúc Hiển Lâm Các", "The architecture of Hiển Lâm Pavilion"), pair("Lễ dựng nêu", "The Tết pole ceremony")],
    pair("Danh mục Ký ức Thế giới khu vực châu Á – Thái Bình Dương ghi danh các bản đúc nổi.", "The Asia-Pacific Memory of the World register lists the bas-reliefs.")),
];

export const hienLamCacCuuDinh: Stop = {
  id: "dai-noi-hue.hien-lam-cac-cuu-dinh",
  order: 7,
  name: pair("Hiển Lâm Các & Cửu Đỉnh", "Hiển Lâm Pavilion & the Nine Dynastic Urns"),
  summary: pair("Từ bốn cột xuyên tầng đến mặt trời, mặt trăng và hạt thóc trên đỉnh đồng.", "From four soaring columns to the sun, moon and rice grains on the bronze urns."),
  story,
  storyCitations,
  facts: [
    {
      label: pair("Cột gỗ", "Columns"),
      value: pair("Bốn trong số 24 cột gỗ của Hiển Lâm Các xuyên suốt ba tầng.", "Four of the pavilion’s 24 wooden columns run through all three storeys."),
      sources: [exhibition],
    },
    {
      label: pair("Cao đỉnh", "Cao Urn"),
      value: pair("Trên Cao đỉnh có cả mặt trời, quả mít và hạt thóc tẻ.", "Cao Urn depicts the sun, a jackfruit and grains of ordinary rice."),
      sources: [motifs],
    },
    {
      label: pair("Di sản tư liệu", "Documentary heritage"),
      value: pair("Danh mục Ký ức Thế giới khu vực châu Á – Thái Bình Dương ghi danh các bản đúc nổi.", "The Asia-Pacific Memory of the World register lists the bas-reliefs."),
      sources: [register],
    },
  ],
  suggestedQuestions: [
    pair("Bao nhiêu cột gỗ xuyên suốt ba tầng?", "How many columns run through all three storeys?"),
    pair("Ai ra lệnh đúc Cửu Đỉnh?", "Who ordered the casting of the nine urns?"),
    pair("Con số 162 trong câu chuyện bao gồm những gì?", "What is included in the total of 162 panels?"),
  ],
  quiz,
  coords: { latitude: 16.4666919, longitude: 107.5770756 },
  coordsVerified: false,
  triggerRadiusM: 30,
  sources: [urns, catalogue, exhibition, register, motifs],
};
