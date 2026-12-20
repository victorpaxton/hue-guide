import type { QuizQuestion, Stop } from "@/types/heritage";

import { buildStory, cited, pair } from "../story";
import { exhibition, residence } from "../dai-noi-sources";

const { story, storyCitations, question } = buildStory("cung-dien-tho", {
  arrival: cited(
    "Từ sân Thế Miếu, chúng ta đến cung Diên Thọ, điểm dừng cuối cùng trong Đại Nội. Chữ “cung” ở đây chỉ cả một khu nhà ở của các bà Hoàng thái hậu, với khoảng hai mươi công trình lớn nhỏ nằm trong một vòng tường gạch hình chữ nhật.[] Để hình dung một ngày ở đây, bạn thử bắt đầu từ lối vào phía nam.",
    "From the courtyard of Thế Miếu we’ve come to Diên Thọ, the last stop on our walk. The palace was home to the empress dowagers, but the word “palace” here means a whole group of some twenty buildings inside a rectangular brick enclosure.[] To picture a day here, start with the entrance on the south.",
    residence
  ),
  entrance: cited(
    "Cửa phía nam có tên là Thọ Chỉ. Qua cửa, bạn gặp một bức bình phong trước khi đến chính điện Diên Thọ.[] Nếu hình dung mình bước qua cổng, bạn sẽ nhận ra rằng muốn nhìn rõ ngôi điện phía sau, trước hết phải đưa mắt qua khỏi bức bình phong.",
    "The southern gate is called Thọ Chỉ. As you enter, a screen wall stands between you and the main hall of Diên Thọ.[] Imagine coming through the gate and looking past the screen for your first glimpse of the hall beyond.",
    residence
  ),
  sides: cited(
    "Lấy chính điện làm mốc, phía tây có Khương Ninh Các, phía bắc là điện Thọ Ninh, còn phía đông có Trường Du Tạ.[] Bạn hãy nhớ chữ “tạ” ở cuối tên ấy, vì câu chuyện của chúng ta sắp đi từ trong điện ra mặt nước.",
    "Use the main hall as your landmark. Khương Ninh Pavilion lies to the west and Thọ Ninh Hall to the north, while to the east is Trường Du Tạ.[] Keep that last name in mind as we move from the hall towards the water.",
    residence
  ),
  lake: cited(
    "Trường Du Tạ được dựng bằng gỗ vào năm 1849 trên một hồ hình chữ nhật.[] Từ vị trí của tòa nhà trên mặt nước, bạn có thể hình dung vì sao các bà thái hậu lại đến đây hóng mát và thư giãn.",
    "Built in 1849, the wooden Trường Du Pavilion stands over a rectangular lake.[] Picture its position over the water and you can see why the empress dowagers came here to catch the breeze and relax.",
    exhibition
  ),
  theatre: cited(
    "Ở một góc khác của cung, lầu Tịnh Minh lại gợi nhớ đến những buổi diễn tuồng. Năm 1927, dưới thời Bảo Đại, tòa lầu này được xây trên nền Thông Minh Đường, một nhà hát tuồng từng có trong Đại Nội.[] Vì vậy, khi nghe hai cái tên ấy, bạn hãy hình dung hai công trình nối tiếp nhau trên cùng một nền đất.",
    "Elsewhere in the residence, Tịnh Minh Pavilion brings us back to the theatre. Built in 1927 under Bảo Đại, it occupies the site of Thông Minh Đường, once a theatre for tuồng, or Vietnamese classical opera.[] The two names belong to successive buildings on the same spot.",
    exhibition
  ),
  wells: cited(
    "Mặt nước ở đây không chỉ có hồ để hóng mát. Quanh cung còn có bốn giếng lấy nước sinh hoạt, còn trong vườn người ta trồng vải, nhãn, khế và cả cây cảnh.[] Từ khoảng sân rộng trước điện Thái Hòa đến những giếng nước trong vườn, bạn muốn giữ lại hình ảnh nào của Đại Nội? Cảm ơn bạn đã cùng tôi đi từ Ngọ Môn đến đây.",
    "The lake wasn’t the only water here. Four wells supplied water for daily use, and the gardens grew lychees, longans and star fruit alongside ornamental plants.[] From the great courtyard of Thái Hòa to these garden wells, which image will you remember? Thank you for walking with me from Ngọ Môn.",
    residence
  ),
});

const quiz: QuizQuestion[] = [
  question("meaning", "arrival",
    pair("Cung Diên Thọ từng là nơi ở của ai?", "Who lived at Diên Thọ Palace?"),
    [pair("Các bà Hoàng thái hậu", "Empress dowagers"), pair("Các quan văn", "Civil officials"), pair("Sứ thần", "Envoys"), pair("Lính gác", "Guards")],
    pair("Cung Diên Thọ là nơi ở của các bà Hoàng thái hậu.", "Diên Thọ housed the empress dowagers.")),
  question("place", "entrance",
    pair("Qua cửa Thọ Chỉ, bạn gặp gì trước chính điện?", "What stands between Thọ Chỉ Gate and the main hall?"),
    [pair("Bình phong", "A screen wall"), pair("Tháp chuông", "A bell tower"), pair("Cầu đá", "A stone bridge"), pair("Nhà bia", "A stele pavilion")],
    pair("Bình phong nằm giữa cửa Thọ Chỉ và chính điện.", "The screen wall stands between Thọ Chỉ Gate and the main hall.")),
  question("place", "sides",
    pair("Trường Du Tạ nằm ở phía nào của chính điện?", "Which side of the main hall is Trường Du on?"),
    [pair("Đông", "East"), pair("Tây", "West"), pair("Bắc", "North"), pair("Nam", "South")],
    pair("Trường Du Tạ ở phía đông của chính điện.", "Trường Du is east of the main hall.")),
  question("history", "lake",
    pair("Trường Du Tạ được xây dựng năm nào?", "When was Trường Du Pavilion built?"),
    [pair("1849", "1849"), pair("1927", "1927"), pair("1837", "1837"), pair("1945", "1945")],
    pair("Trường Du Tạ được dựng năm 1849 trên hồ hình chữ nhật.", "Trường Du Pavilion was built over a rectangular lake in 1849.")),
  question("history", "theatre",
    pair("Trước lầu Tịnh Minh, trên nền đất ấy từng có gì?", "What stood on the site before Tịnh Minh Pavilion?"),
    [pair("Nhà hát tuồng", "A tuồng theatre"), pair("Nhà bia", "A stele pavilion"), pair("Cổng thành", "A city gate"), pair("Thư viện", "A library")],
    pair("Lầu Tịnh Minh được xây trên nền nhà hát Thông Minh Đường.", "Tịnh Minh Pavilion was built on the site of Thông Minh Đường theatre.")),
  question("meaning", "wells",
    pair("Bốn giếng quanh cung được đào để làm gì?", "What were the four wells for?"),
    [pair("Lấy nước sinh hoạt", "Supplying water for daily use"), pair("Thả cá", "Keeping fish"), pair("Làm sân khấu", "Staging performances"), pair("Đánh dấu bốn cổng", "Marking the four gates")],
    pair("Bốn giếng cung cấp nước sinh hoạt.", "The four wells supplied water for daily use.")),
];

export const cungDienTho: Stop = {
  id: "dai-noi-hue.cung-dien-tho",
  order: 8,
  name: pair("Cung Diên Thọ", "Diên Thọ Palace"),
  summary: pair("Từ cửa Thọ Chỉ đến mái tạ trên hồ, tìm hiểu nơi ở của các bà Hoàng thái hậu.", "From Thọ Chỉ Gate to a lakeside pavilion, explore the home of the empress dowagers."),
  story,
  storyCitations,
  facts: [
    {
      label: pair("Nơi ở trong cung", "Palace residents"),
      value: pair("Cung Diên Thọ là nơi ở của các bà Hoàng thái hậu.", "Diên Thọ housed the empress dowagers."),
      sources: [residence],
    },
    {
      label: pair("Lối vào phía nam", "Southern approach"),
      value: pair("Bình phong nằm giữa cửa Thọ Chỉ và chính điện.", "The screen wall stands between Thọ Chỉ Gate and the main hall."),
      sources: [residence],
    },
    {
      label: pair("Nhà tạ trên hồ", "Pavilion over the lake"),
      value: pair("Trường Du Tạ được dựng năm 1849 trên hồ hình chữ nhật.", "Trường Du Pavilion was built over a rectangular lake in 1849."),
      sources: [exhibition],
    },
  ],
  suggestedQuestions: [
    pair("Cung Diên Thọ từng là nơi ở của ai?", "Who lived at Diên Thọ Palace?"),
    pair("Qua cửa Thọ Chỉ, bạn gặp gì trước chính điện?", "What stands between Thọ Chỉ Gate and the main hall?"),
    pair("Trường Du Tạ nằm ở phía nào của chính điện?", "Which side of the main hall is Trường Du on?"),
  ],
  quiz,
  coords: { latitude: 16.4688556, longitude: 107.5753417 },
  coordsVerified: false,
  triggerRadiusM: 35,
  sources: [residence, exhibition],
};
