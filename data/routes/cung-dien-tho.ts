import type { QuizQuestion, Stop } from "@/types/heritage";

import { buildStory, pair } from "../story";
import { hall, residence } from "../dai-noi-sources";

const { story, question } = buildStory("cung-dien-tho", {
  start: pair(
    "Chúng ta đã đến cung Diên Thọ, điểm dừng cuối cùng trong Đại Nội. Sau những sân rộng dành cho các buổi đại lễ, mời bạn đi chậm lại để nhìn một khu nhà ở phía tây Hoàng thành. Đây từng là nơi ở của các bà Hoàng thái hậu.",
    "We’ve reached Diên Thọ Palace, our last stop in the Imperial City. After the broad ceremonial courtyards, slow down to take in this group of buildings in the western part of the enclosure. This was home to the empress dowagers."
  ),
  names: pair(
    "Nếu đọc tên cung trong tư liệu của nhiều đời vua, bạn có thể ngỡ mình đang đọc tên những nơi khác nhau. Trung tâm Bảo tồn Di tích Cố đô Huế ghi lại một chuỗi tên gọi: Trường Thọ, Từ Thọ, Gia Thọ, Ninh Thọ, rồi mới đến Diên Thọ. Bạn có nghe thấy tiếng Thọ lặp lại không? Đó là lời mong mẹ được sống lâu.",
    "Reading records from different reigns, you might think they referred to several palaces. The conservation centre lists a succession of names: Trường Thọ, Từ Thọ, Gia Thọ, Ninh Thọ and finally Diên Thọ. Hear the word Thọ in each one? It expresses a wish for a mother’s long life."
  ),
  resident: pair(
    "Trong số những người từng sống ở đây có bà Từ Dũ, mẹ vua Tự Đức. Theo tư liệu của Trung tâm, bà ở cung này suốt năm mươi ba năm. Mời bạn thử hình dung một ngày ở đây, từ lúc tiếp khách cho đến khi trở về phòng riêng.",
    "One resident was Từ Dũ, mother of Emperor Tự Đức. The centre records that she lived here for fifty-three years. Imagine a day in this residence, from receiving visitors to retiring to a private room."
  ),
  screen: pair(
    "Từ cửa Thọ Chỉ ở phía nam, một bức bình phong dài hai mươi mốt mét chắn tầm nhìn. Phía sau bình phong là chính điện Diên Thọ. Lấy chính điện làm mốc, phía đông có Trường Du Tạ, phía tây là Khương Ninh Các.",
    "From Thọ Chỉ Gate on the south, a screen wall twenty-one metres long interrupts the view. Behind it stands Diên Thọ’s main hall. With that hall as your landmark, Trường Du Pavilion is to the east and Khương Ninh Pavilion to the west."
  ),
  walk: pair(
    "Bây giờ bạn thử nhìn theo những mái ngói thấp của hành lang. Chúng nối các tòa nhà chính trong cung với nhau. Hãy tưởng tượng trời Huế vừa đổ mưa, bạn sẽ thấy ngay sự tiện lợi của một lối đi có mái che từ nhà này sang nhà khác.",
    "Now follow the tiled roofs of the corridors with your eyes. They connect the main buildings of the residence. Imagine a sudden shower in Huế and you’ll appreciate the convenience of a sheltered walk from one building to another."
  ),
  rooms: pair(
    "Trong chính điện, bàn ghế tiếp khách đặt ở giữa. Hai gian hai bên được ngăn kín làm phòng nghỉ. Trên cột treo tranh gương vẽ cảnh kinh đô và những hiện tượng thời tiết. Bạn thử hình dung một người thợ sắp đặt nét bút đầu tiên lên mặt kính.",
    "Inside the hall, tables and chairs for receiving guests occupy the centre. The bays to either side were enclosed as private rooms. Glass paintings on the columns depict the capital and its weather. Imagine an artist about to make the first brushstroke on the glass."
  ),
  glass: pair(
    "Người thợ pha bột màu với keo rồi vẽ ngược ở mặt sau để người xem nhìn từ mặt trước. Nếu tự tay viết tên mình theo cách ấy, bạn sẽ bắt đầu từ bên nào? Xin cảm ơn bạn đã cùng tôi đi từ Ngọ Môn đến cung Diên Thọ.",
    "The artist mixed pigments with glue and painted in reverse on the back for the viewer to see from the front. If you wrote your name that way, which side would you start from? Thank you for walking with me from Ngọ Môn to Diên Thọ Palace."
  ),
});

const quiz: QuizQuestion[] = [
  question("history", "names",
    pair("Tên nào đứng ngay trước Diên Thọ trong chuỗi tên gọi?", "Which name immediately preceded Diên Thọ in the sequence?"),
    [pair("Ninh Thọ", "Ninh Thọ"), pair("Trường Thọ", "Trường Thọ"), pair("Gia Thọ", "Gia Thọ"), pair("Từ Thọ", "Từ Thọ")],
    pair("Trước khi mang tên Diên Thọ, cung được gọi là Ninh Thọ.", "The palace was called Ninh Thọ immediately before Diên Thọ.")),
  question("history", "resident",
    pair("Bà Từ Dũ là mẹ của vị vua nào?", "Whose mother was Từ Dũ?"),
    [pair("Tự Đức", "Tự Đức"), pair("Gia Long", "Gia Long"), pair("Minh Mạng", "Minh Mạng"), pair("Khải Định", "Khải Định")],
    pair("Bà Từ Dũ, mẹ vua Tự Đức, sống ở cung này 53 năm.", "Từ Dũ, mother of Tự Đức, lived at the palace for 53 years.")),
  question("place", "screen",
    pair("Công trình nào ở ngay sau bình phong?", "What stands behind the screen wall?"),
    [pair("Chính điện Diên Thọ", "Diên Thọ main hall"), pair("Khương Ninh Các", "Khương Ninh Pavilion"), pair("Trường Du Tạ", "Trường Du Pavilion"), pair("Lầu Tịnh Minh", "Tịnh Minh Tower")],
    pair("Chính điện nằm sau bình phong dài 21 mét.", "The main hall stands behind a 21-metre screen wall.")),
  question("meaning", "walk",
    pair("Các hành lang có mái giúp ích gì?", "What do the covered corridors provide?"),
    [pair("Lối đi nối các nhà chính", "Sheltered links between the main buildings"), pair("Chỗ đặt bếp", "A kitchen area"), pair("Nơi cất kiệu", "Palanquin storage"), pair("Sân hành lễ", "A ceremonial court")],
    pair("Hành lang có mái ngói nối các công trình chính trong cung.", "Tile-roofed corridors connect the main buildings.")),
  question("place", "rooms",
    pair("Nơi tiếp khách được bố trí ở đâu?", "Where were visitors received?"),
    [pair("Giữa chính điện", "In the centre of the hall"), pair("Trong phòng nghỉ", "In a private room"), pair("Bên ngoài bình phong", "Outside the screen wall"), pair("Ở cửa Thọ Chỉ", "At Thọ Chỉ Gate")],
    pair("Bàn ghế tiếp khách đặt giữa chính điện, phòng nghỉ ở hai bên.", "Reception furniture occupied the centre, with private rooms on either side.")),
  question("meaning", "glass",
    pair("Vì sao người thợ vẽ ngược ở mặt sau?", "Why paint in reverse on the back?"),
    [pair("Để xem từ mặt trước", "To view from the front"), pair("Để in lên vải", "To print onto fabric"), pair("Để khắc lên gỗ", "To carve into wood"), pair("Để làm khuôn đúc", "To make a casting mould")],
    pair("Tranh gương được vẽ ngược ở mặt sau để xem từ mặt trước.", "Reverse glass paintings are painted on the back and viewed from the front.")),
];

export const cungDienTho: Stop = {
  id: "dai-noi-hue.cung-dien-tho",
  order: 8,
  name: pair("Cung Diên Thọ", "Diên Thọ Palace"),
  summary: pair("Theo hành lang có mái đến chính điện và tìm hiểu cách vẽ tranh gương.", "Follow the covered corridors to the main hall and discover how reverse glass paintings were made."),
  story,
  facts: [
    {
      label: pair("Bà Từ Dũ", "Từ Dũ"),
      value: pair("Bà Từ Dũ, mẹ vua Tự Đức, sống ở cung này 53 năm.", "Từ Dũ, mother of Tự Đức, lived at the palace for 53 years."),
      sources: [residence],
    },
    {
      label: pair("Hành lang", "Corridors"),
      value: pair("Hành lang có mái ngói nối các công trình chính trong cung.", "Tile-roofed corridors connect the main buildings."),
      sources: [residence],
    },
    {
      label: pair("Tranh gương", "Reverse glass painting"),
      value: pair("Tranh gương được vẽ ngược ở mặt sau để xem từ mặt trước.", "Reverse glass paintings are painted on the back and viewed from the front."),
      sources: [hall],
    },
  ],
  suggestedQuestions: [
    pair("Tên nào đứng ngay trước Diên Thọ trong chuỗi tên gọi?", "Which name immediately preceded Diên Thọ in the sequence?"),
    pair("Công trình nào ở ngay sau bình phong?", "What stands behind the screen wall?"),
    pair("Nơi tiếp khách được bố trí ở đâu?", "Where were visitors received?"),
  ],
  quiz,
  coords: { latitude: 16.4688556, longitude: 107.5753417 },
  coordsVerified: false,
  triggerRadiusM: 35,
  sources: [residence, hall],
};
