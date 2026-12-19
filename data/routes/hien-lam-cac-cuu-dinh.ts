import type { QuizQuestion, Source, Stop } from "@/types/heritage";

import { altars, exhibition } from "../dai-noi-sources";
import { buildStory, pair } from "../story";

const register: Source = {
  publisher: "MOWCAP · UNESCO",
  title: "MOWCAP — Bas-reliefs on the Nine Bronze Urns in Huế Imperial Palace (2024)",
  url: "https://www.mowcapunesco.org/register/bas-reliefs-on-the-nine-bronze-urns-in-hue-imperial-palace-2024/",
};
const casting: Source = {
  publisher: "Báo Điện tử Chính phủ · 09/05/2024",
  title: "Báo Điện tử Chính phủ — Cửu Đỉnh: Tuyệt tác nghệ thuật - báu vật của quốc gia",
  url: "https://baochinhphu.vn/cuu-dinh-tuyet-tac-nghe-thuat-bau-vat-cua-quoc-gia-102240509144109836.htm",
};
const motifs: Source = {
  publisher: "Báo Điện tử Chính phủ · 14/05/2024",
  title: "Báo Điện tử Chính phủ — Cận cảnh những bức chạm nổi 'giang sơn Việt Nam' trên Cửu đỉnh",
  url: "https://baochinhphu.vn/can-canh-nhung-buc-cham-noi-ve-giang-son-viet-nam-tren-cuu-dinh-102240514122855703.htm",
};

const { story, question } = buildStory("hien-lam-cac-cuu-dinh", {
  opening: pair(
    "Nếu được chọn vài hình ảnh để kể về đất nước mình cho người hai trăm năm sau, bạn sẽ chọn gì? Một ngọn núi, một dòng sông, hay một thứ quả vẫn thường có trong vườn nhà? Chút nữa, trên những chiếc đỉnh đồng ở sân Thế Miếu, bạn sẽ gặp cả ba.",
    "If you could choose a few images to tell people two hundred years from now about your country, what would you pick? A mountain, a river, perhaps a fruit that grows in your garden? In a moment, you’ll find all three on the bronze urns in the courtyard of Thế Miếu."
  ),
  pavilion: pair(
    "Trước hết, mời bạn ngước nhìn Hiển Lâm Các. Tòa gác bằng gỗ này có ba tầng, cao khoảng mười bảy mét. Từ khoảng sân, bạn hãy thử đưa mắt từ tầng dưới cùng lên đến đỉnh mái, rồi nhìn trở lại những chi tiết trang trí ở gần mình hơn.",
    "First, look up at Hiển Lâm Pavilion. This wooden building rises through three storeys to a height of about seventeen metres. From the courtyard, follow it with your eyes from the lowest level to the roof, then bring your gaze back down to the details closer to you."
  ),
  surface: pair(
    "Sàn gác được lát gạch Bát Tràng. Ở phần tường ngoài, những người thợ đã dùng các mảnh sành để đắp thành hình nổi. Hãy nhớ cách họ tạo hình trên mặt tường ấy. Khi đến gần Cửu Đỉnh, bạn sẽ thấy một cách tạo hình nổi khác, lần này là trên đồng.",
    "The paving uses tiles from Bát Tràng. On the outer walls, craftspeople used pieces of stoneware to build up raised decoration. Keep that way of making an image stand out from its surface in mind. At the Nine Dynastic Urns you’ll see another kind of relief, this time in bronze."
  ),
  founding: pair(
    "Hiển Lâm Các được xây dựng cùng thời với Thế Miếu, dưới triều vua Minh Mạng. Công trình được khởi dựng năm 1821 và khánh thành một năm sau đó.",
    "Hiển Lâm Pavilion was built at the same time as Thế Miếu, during the reign of Minh Mạng. Work began in 1821, and the pavilion was inaugurated a year later."
  ),
  tribute: pair(
    "Ở điểm dừng trước, bạn đã nghe về các án thờ vua trong Thế Miếu. Còn Hiển Lâm Các là nơi tôn vinh công lao của các vị thần linh, các vua và những người có công với triều Nguyễn.",
    "At our last stop you heard about the imperial altars inside Thế Miếu. Hiển Lâm Pavilion pays tribute to deities, emperors and those who rendered distinguished service to the Nguyễn dynasty."
  ),
  casting: pair(
    "Bây giờ, mời bạn nhìn về phía chín chiếc đỉnh đồng trong sân Thế Miếu. Cửu nghĩa là chín. Cả bộ Cửu Đỉnh được đúc theo lệnh vua Minh Mạng, bắt đầu từ năm 1835 và hoàn thành vào năm 1837.",
    "Now turn towards the bronze urns in the temple courtyard. Their Vietnamese name is Cửu Đỉnh. Cửu means nine. Emperor Minh Mạng ordered the set to be cast. Work began in 1835 and ended in 1837."
  ),
  chronology: pair(
    "Như vậy, khi công việc đúc đỉnh bắt đầu, Hiển Lâm Các đã hiện diện ở đây hơn mười năm.",
    "So by the time casting began, Hiển Lâm Pavilion had already stood here for more than a decade."
  ),
  wish: pair(
    "Vì sao nhà vua lại cho đúc chín chiếc đỉnh để đặt ở nhà Thế Miếu? Trong lời dụ gửi Nội các, vua Minh Mạng bày tỏ mong muốn triều đại được bền vững và những chiếc đỉnh quý này sẽ được truyền lại cho đời sau.",
    "Why did Minh Mạng want nine urns cast for this temple? In an instruction to his cabinet, the emperor expressed his hope that the dynasty would endure and that these precious objects would pass down to future generations."
  ),
  rim: pair(
    "Bạn hãy chọn một chiếc đỉnh để quan sát. Bắt đầu từ ba chân đỡ lấy phần thân tròn, rồi nhìn lên hai quai ở phía trên. Trên miệng mỗi đỉnh có hai dòng chữ Hán, ghi lại niên đại đúc và trọng lượng của chính chiếc đỉnh ấy.",
    "Choose one urn to look at. Start with the three legs supporting its rounded body, then look up towards the two handles. Two lines of Chinese characters on the rim record when that particular urn was cast and how much it weighs."
  ),
  panels: pair(
    "Bây giờ, hãy để mắt đến những mảng hình nổi trên thân đỉnh. Mỗi chiếc có mười bảy mảng hình và một mảng chữ. Tính cả chín đỉnh, có tất cả một trăm sáu mươi hai mảng đúc nổi gồm hình và chữ.",
    "Now look at the raised panels on the body of the urn. Each has seventeen pictorial panels and one panel of writing. Across the nine urns, that makes a total of 162 relief panels combining images and inscriptions."
  ),
  sun: pair(
    "Bạn có thể bắt đầu với Cao đỉnh. Hãy thử tìm hình mặt trời giữa những đám mây. Cũng trên chiếc đỉnh này, người thợ đã thể hiện cả Biển Đông, một con hổ, một quả mít và hạt thóc tẻ. Có lẽ khi nghe nói đến báu vật của triều đình, ít ai nghĩ mình sẽ gặp ở đây một thứ quả gần gũi như quả mít.",
    "You might start with Cao Urn. See if you can find the sun among the clouds. On this same urn, the craftspeople depicted the East Sea, a tiger, a jackfruit and grains of ordinary rice. A familiar fruit like the jackfruit might not be the first thing you’d expect to find on an imperial treasure."
  ),
  moon: pair(
    "Sang Nhân đỉnh, thay cho mặt trời là mặt trăng. Nếu muốn tìm một hình ảnh của Huế, bạn hãy thử tìm núi Ngự Bình và sông Hương. Cả hai đều có mặt trên Nhân đỉnh, cùng với hoa sen, chim công và hạt thóc nếp.",
    "On Nhân Urn, the moon takes the place of the sun. For a glimpse of Huế itself, look for Ngự Bình Mountain and the Perfume River. Both appear on Nhân Urn, along with a lotus, a peacock and grains of sticky rice."
  ),
  weather: pair(
    "Có cả những thứ bạn chỉ nghe được mà không nhìn thấy. Chẳng hạn, nếu phải kể về tiếng sấm bằng một bức hình, bạn sẽ vẽ thế nào? Trên Dụ đỉnh có hình tượng sấm. Còn trên Huyền đỉnh, bạn có thể tìm thấy mưa và cả cầu vồng.",
    "Some subjects are things you can hear but can’t see. How would you draw the sound of thunder, for instance? Thunder is among the subjects on Dụ Urn. On Huyền Urn, you can look for rain and even a rainbow."
  ),
  record: pair(
    "Từ một hạt thóc đến cả một vùng biển, những hình ảnh ấy giúp chúng ta tìm hiểu người xưa đã chọn những gì để kể về đất nước mình. Đó cũng là lý do Cửu Đỉnh thường được ví như một bộ bách khoa thư bằng đồng về thiên nhiên và đời sống ở Việt Nam nửa đầu thế kỷ mười chín.",
    "From a single grain of rice to an entire sea, these images show what people chose to record about their country. That’s why the urns are often compared to a bronze encyclopaedia of nature and life in Vietnam in the first half of the nineteenth century."
  ),
  national: pair(
    "Năm 2012, Việt Nam công nhận bộ Cửu Đỉnh là Bảo vật quốc gia.",
    "In 2012, Vietnam recognized the nine urns as national treasures."
  ),
  register: pair(
    "Đến năm 2024, chính những bản đúc nổi trên chín chiếc đỉnh đồng được ghi danh vào Danh mục Di sản tư liệu khu vực châu Á – Thái Bình Dương thuộc Chương trình Ký ức Thế giới của UNESCO.",
    "In 2024, the bas-reliefs on the nine bronze urns were inscribed on the Asia-Pacific Regional Register of UNESCO’s Memory of the World Programme."
  ),
  close: pair(
    "Trước khi đi tiếp, bạn thử chọn một hình ảnh mình muốn kể lại cho người khác. Đó là dòng sông Hương của Huế, một quả mít hay tiếng sấm được đúc bằng đồng? Điểm dừng tiếp theo của chúng ta là cung Diên Thọ.",
    "Before you move on, choose one image you’d like to tell someone about. Will it be the Perfume River here in Huế, a jackfruit, or the sound of thunder cast in bronze? Our next stop is Diên Thọ Palace."
  ),
});

const quiz: QuizQuestion[] = [
  question("place", "pavilion",
    pair("Công trình nào được giới thiệu là tòa gác gỗ ba tầng?", "Which building does the guide describe as a three-storey wooden pavilion?"),
    [pair("Hiển Lâm Các", "Hiển Lâm Pavilion"), pair("Thế Miếu", "Thế Miếu"), pair("Điện Thái Hòa", "Thái Hòa Palace"), pair("Cung Diên Thọ", "Diên Thọ Palace")],
    pair("Hiển Lâm Các có ba tầng và cao khoảng mười bảy mét.", "Hiển Lâm Pavilion rises about seventeen metres over three storeys.")),
  question("place", "surface",
    pair("Người thợ dùng gì để đắp hình nổi trên tường ngoài Hiển Lâm Các?", "What did craftspeople use for the raised decoration on the pavilion’s outer walls?"),
    [pair("Mảnh sành", "Pieces of stoneware"), pair("Đồng đúc", "Cast bronze"), pair("Gỗ chạm", "Carved timber"), pair("Tấm kính", "Glass panels")],
    pair("Mảnh sành tạo hình trên tường, còn hình nổi trên đỉnh được đúc bằng đồng.", "Stoneware decorates the walls, while the urn reliefs are cast in bronze.")),
  question("place", "sun",
    pair("Quả nào được thể hiện trên Cao đỉnh cùng với mặt trời?", "Which fruit appears on Cao Urn along with the sun?"),
    [pair("Quả mít", "Jackfruit"), pair("Quả xoài", "Mango"), pair("Quả lê", "Pear"), pair("Quả vải", "Lychee")],
    pair("Trên Cao đỉnh có cả mặt trời, quả mít và hạt thóc tẻ.", "Cao Urn depicts the sun, a jackfruit and grains of ordinary rice.")),
  question("place", "moon",
    pair("Hai địa danh nào của Huế cùng xuất hiện trên Nhân đỉnh?", "Which two Huế landmarks appear together on Nhân Urn?"),
    [pair("Núi Ngự Bình và sông Hương", "Ngự Bình Mountain and the Perfume River"), pair("Ngọ Môn và Thế Miếu", "Ngọ Môn and Thế Miếu"), pair("Điện Thái Hòa và Hiển Lâm Các", "Thái Hòa Palace and Hiển Lâm Pavilion"), pair("Cầu Trung Đạo và Ngọ Môn", "Trung Đạo Bridge and Ngọ Môn")],
    pair("Nhân đỉnh có hình núi Ngự Bình và sông Hương bên cạnh những hình ảnh khác như mặt trăng.", "The mountain and river share Nhân Urn with the moon and other images.")),
  question("place", "weather",
    pair("Trên Huyền đỉnh, hình ảnh nào xuất hiện cùng với mưa?", "What appears on Huyền Urn alongside rain?"),
    [pair("Cầu vồng", "A rainbow"), pair("Mặt trời", "The sun"), pair("Mặt trăng", "The moon"), pair("Sấm", "Thunder")],
    pair("Huyền đỉnh có mưa và cầu vồng, còn sấm được thể hiện trên Dụ đỉnh.", "Huyền Urn depicts rain and a rainbow; thunder appears on Dụ Urn.")),
  question("history", "founding",
    pair("Hiển Lâm Các được xây dựng cùng thời với công trình nào?", "Which building was constructed around the same time as Hiển Lâm Pavilion?"),
    [pair("Thế Miếu", "Thế Miếu"), pair("Điện Kiến Trung", "Kiến Trung Palace"), pair("Đại Cung Môn", "Đại Cung Môn"), pair("Ngọ Môn", "Ngọ Môn")],
    pair("Hiển Lâm Các và Thế Miếu cùng được khởi dựng dưới triều Minh Mạng vào năm 1821.", "Both projects began in 1821 under Minh Mạng.")),
  question("history", "casting",
    pair("Ai ra lệnh đúc Cửu Đỉnh?", "Who ordered the casting of the nine urns?"),
    [pair("Minh Mạng", "Minh Mạng"), pair("Gia Long", "Gia Long"), pair("Thiệu Trị", "Thiệu Trị"), pair("Khải Định", "Khải Định")],
    pair("Việc đúc đỉnh theo lệnh vua Minh Mạng diễn ra từ năm 1835 đến năm 1837.", "The casting ordered by Minh Mạng ran from 1835 to 1837.")),
  question("history", "chronology",
    pair("Khi bắt đầu đúc Cửu Đỉnh, Hiển Lâm Các đã ở giai đoạn nào?", "When casting began, what was the status of Hiển Lâm Pavilion?"),
    [pair("Đã hiện diện hơn mười năm", "It had stood for over a decade"), pair("Chưa khởi công", "Construction had not started"), pair("Vừa khởi công cùng ngày", "Work began that same day"), pair("Đang xây tầng đầu tiên", "The first storey was being built")],
    pair("Tòa gác được hoàn thành trước khi công việc đúc đỉnh bắt đầu.", "The pavilion was already complete before casting began.")),
  question("history", "national",
    pair("Việt Nam công nhận bộ Cửu Đỉnh là gì vào năm 2012?", "What recognition did Vietnam give the urns in 2012?"),
    [pair("Bảo vật quốc gia", "National treasures"), pair("Di sản tư liệu khu vực", "Regional documentary heritage"), pair("Di sản văn hóa phi vật thể", "Intangible cultural heritage"), pair("Danh lam thắng cảnh", "A scenic site")],
    pair("Năm 2012 là mốc công nhận Bảo vật quốc gia của Việt Nam.", "Vietnam’s national treasure recognition came in 2012.")),
  question("history", "register",
    pair("Đối tượng nào được ghi danh vào danh mục tư liệu khu vực năm 2024?", "What was inscribed on the regional documentary register in 2024?"),
    [pair("Các bản đúc nổi trên Cửu Đỉnh", "The bas-reliefs on the nine urns"), pair("Toàn bộ Hoàng thành", "The entire Imperial City"), pair("Kiến trúc Hiển Lâm Các", "The architecture of Hiển Lâm Pavilion"), pair("Lễ dựng nêu", "The Tết pole ceremony")],
    pair("Danh mục Ký ức Thế giới khu vực châu Á – Thái Bình Dương ghi danh các bản đúc nổi.", "The Asia-Pacific Memory of the World register lists the bas-reliefs.")),
  question("meaning", "tribute",
    pair("Hiển Lâm Các tôn vinh những ai?", "Whom does Hiển Lâm Pavilion honour?"),
    [pair("Thần linh, các vua và công thần", "Deities, emperors and distinguished servants of the dynasty"), pair("Chỉ những người đúc đỉnh", "Only the bronze casters"), pair("Chỉ các vua", "Only emperors"), pair("Chỉ các hoàng hậu", "Only empresses")],
    pair("Tòa gác còn tôn vinh các vị thần linh và công thần, không chỉ các vua.", "The tribute extends beyond emperors to deities and those who served the dynasty.")),
  question("meaning", "wish",
    pair("Vua Minh Mạng gửi gắm mong muốn gì khi cho đúc chín đỉnh?", "What hope did Minh Mạng express in ordering the nine urns?"),
    [pair("Triều đại bền vững, báu vật truyền đời", "An enduring dynasty and treasures passed down"), pair("Thay thế các án thờ", "Replacing the imperial altars"), pair("Đánh dấu chỗ đứng của quan lại", "Marking officials’ positions"), pair("Đưa đỉnh đi các địa phương", "Sending the urns to different provinces")],
    pair("Lời dụ nhắc đến sự bền vững của triều đại và việc truyền đỉnh cho đời sau.", "His instruction looked to the dynasty’s future and the inheritance of the urns.")),
  question("meaning", "rim",
    pair("Hai dòng chữ Hán trên miệng đỉnh cho biết điều gì?", "What do the two lines of writing on each rim record?"),
    [pair("Niên đại đúc và trọng lượng", "Casting date and weight"), pair("Tên thợ và quê quán", "Craftspeople’s names and home towns"), pair("Danh sách các vua", "A list of emperors"), pair("Tên các loài cây", "Plant names")],
    pair("Dòng chữ cho biết thời điểm đúc và trọng lượng từng chiếc đỉnh.", "The inscriptions document when each urn was cast and its weight.")),
  question("meaning", "panels",
    pair("Con số 162 trong câu chuyện bao gồm những gì?", "What is included in the total of 162 panels?"),
    [pair("Cả hình và chữ trên chín đỉnh", "Both images and writing across the nine urns"), pair("Chỉ hình các con vật", "Only pictures of animals"), pair("Chỉ hình trên một đỉnh", "Only images on one urn"), pair("Chỉ các dòng chữ trên miệng đỉnh", "Only inscriptions on the rims")],
    pair("Mỗi đỉnh có mười bảy mảng hình và một mảng chữ.", "Each urn contributes seventeen pictorial panels and one panel of writing.")),
  question("meaning", "record",
    pair("Vì sao Cửu Đỉnh được ví như một bộ bách khoa thư bằng đồng?", "Why have the urns been compared to a bronze encyclopaedia?"),
    [pair("Hình ảnh ghi lại nhiều mặt của thiên nhiên và đời sống", "They document many aspects of nature and life"), pair("Chỉ vì đỉnh có chữ Hán", "Solely because they bear Chinese characters"), pair("Vì có sách cất trong đỉnh", "Because books were kept inside them"), pair("Vì mỗi đỉnh chỉ mô tả một ngọn núi", "Because each depicts only one mountain")],
    pair("Những hình ảnh từ hạt thóc đến vùng biển cho thấy sự đa dạng của đề tài.", "Subjects ranging from rice grains to a sea illustrate the breadth of the record.")),
];

export const hienLamCacCuuDinh: Stop = {
  id: "dai-noi-hue.hien-lam-cac-cuu-dinh",
  order: 7,
  name: pair("Hiển Lâm Các & Cửu Đỉnh", "Hiển Lâm Pavilion & the Nine Dynastic Urns"),
  summary: pair("Từ tòa gác gỗ ba tầng đến chín đỉnh đồng, tìm dấu sông Hương, núi Ngự và cả hạt thóc trên những mảng đúc nổi.", "From a three-storey pavilion to nine bronze urns, look for the Perfume River, Ngự Bình Mountain and even grains of rice in relief."),
  story,
  facts: [
    {
      label: pair("Tòa gác ba tầng", "A three-storey pavilion"),
      value: pair("Hiển Lâm Các cao khoảng 17 mét, khởi dựng năm 1821 và khánh thành một năm sau.", "About 17 metres tall, Hiển Lâm Pavilion was begun in 1821 and inaugurated a year later."),
      sources: [exhibition],
    },
    {
      label: pair("Một góc Huế trên Nhân đỉnh", "A glimpse of Huế on Nhân Urn"),
      value: pair("Núi Ngự Bình và sông Hương cùng xuất hiện trên Nhân đỉnh, bên cạnh mặt trăng và hoa sen.", "Nhân Urn depicts Ngự Bình Mountain and the Perfume River alongside the moon and a lotus."),
      sources: [motifs],
    },
    {
      label: pair("Hai mốc ghi nhận", "Two distinct honours"),
      value: pair("Cửu Đỉnh là Bảo vật quốc gia từ năm 2012. Năm 2024, các bản đúc nổi được ghi danh là di sản tư liệu khu vực châu Á – Thái Bình Dương.", "The urns became Vietnamese national treasures in 2012. Their reliefs entered the Asia-Pacific regional documentary heritage register in 2024."),
      sources: [casting, register],
    },
  ],
  suggestedQuestions: [
    pair("Hiển Lâm Các được xây để tôn vinh ai?", "Whom does Hiển Lâm Pavilion honour?"),
    pair("Có thể tìm thấy hình ảnh nào của Huế trên Nhân đỉnh?", "Which Huế landmarks appear on Nhân Urn?"),
    pair("Vì sao các bản đúc nổi có giá trị tư liệu?", "Why are the reliefs important as documents?"),
  ],
  quiz,
  coords: { latitude: 16.4666919, longitude: 107.5770756 },
  coordsVerified: false,
  triggerRadiusM: 30,
  sources: [register, casting, motifs, exhibition, altars],
};
