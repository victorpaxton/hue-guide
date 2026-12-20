import type { QuizQuestion, Stop } from "@/types/heritage";

import { buildStory, cited, pair } from "../story";
import { gate, palace } from "../dai-noi-sources";

const { story, storyCitations, question } = buildStory("dien-kien-trung", {
  axis: pair(
    "Mời bạn nhìn ngược về phía chúng ta vừa đi qua. Điện Kiến Trung nằm ở đầu phía bắc của trục đường xuyên qua giữa Tử Cấm Thành. Nếu đứng ở đây vào ba thời điểm khác nhau, bạn sẽ gặp ba cái tên: Minh Viễn, Du Cửu và Kiến Trung.",
    "Look back in the direction we’ve come from. Kiến Trung Palace stands at the northern end of the central axis of the Forbidden Purple City. At three different moments in time, you would have heard three names for buildings here: Minh Viễn, Du Cửu and Kiến Trung."
  ),
  tower: cited(
    "Dưới triều Minh Mạng, bạn hẳn sẽ thấy một công trình rất khác ở chỗ này: lầu Minh Viễn bằng gỗ, cao ba tầng. Năm 1827, đó là nơi nhà vua có thể lên hóng mát và ngắm cảnh.[]",
    "In Minh Mạng’s reign, a very different building stood here: Minh Viễn, a three-storey wooden pavilion. In 1827 the emperor could go up there to catch the breeze and enjoy the view.[]",
    palace
  ),
  change: pair(
    "Vua Thiệu Trị từng xếp cảnh lầu Minh Viễn đứng đầu trong hai mươi cảnh đẹp của kinh đô. Đến thời Tự Đức, lầu bị tháo dỡ. Năm 1913, vua Duy Tân cho dựng trên nền cũ một tòa lầu hai tầng tên là Du Cửu.",
    "Thiệu Trị ranked the view at Minh Viễn first among twenty scenic places in the capital. The pavilion was dismantled during Tự Đức’s reign. In 1913 Duy Tân had a two-storey pavilion called Du Cửu built on the old foundations."
  ),
  style: cited(
    "Sau khi lên ngôi năm 1916, Khải Định đổi tên lầu Du Cửu thành Kiến Trung rồi cho xây lại hoàn toàn từ năm 1921 đến năm 1923. Kiến trúc của ngôi điện kết hợp những nét truyền thống Việt Nam với ảnh hưởng của Pháp và thời Phục hưng Ý.[]",
    "After taking the throne in 1916, Khải Định renamed Du Cửu as Kiến Trung and had it entirely rebuilt between 1921 and 1923. The design brings together traditional Vietnamese architecture and influences from France and the Italian Renaissance.[]",
    palace
  ),
  home: pair(
    "Ở điện Thái Hòa, chúng ta đã tìm hiểu về những buổi đại triều. Đến điện Kiến Trung, bạn có thể hình dung một phần khác trong cuộc sống của nhà vua. Đây từng là nơi ở và làm việc của hai vị vua cuối cùng triều Nguyễn, Khải Định và Bảo Đại.",
    "At Thái Hòa Palace, we explored the setting for grand audiences. Here at Kiến Trung you can picture another part of an emperor’s life. The last two Nguyễn emperors, Khải Định and Bảo Đại, both lived and worked here."
  ),
  family: pair(
    "Dưới thời Bảo Đại, sau khi sửa sang và lắp thêm tiện nghi, điện trở thành nơi ở chung của vua, Hoàng hậu Nam Phương và các con. Bạn thử nghĩ xem hình dung của mình về một cung điện thay đổi thế nào khi biết đây cũng là nhà của một gia đình.",
    "After Bảo Đại had the palace refitted, it became a shared home for the emperor, Empress Nam Phương and their children. How does your picture of an imperial palace change when you think of it as a family home?"
  ),
  meeting: cited(
    "Bạn còn nhớ câu chuyện vua Bảo Đại đọc Chiếu thoái vị ở Ngọ Môn không? Bây giờ, mời bạn trở lại thời điểm trước buổi lễ ấy một ngày. Ngày 29 tháng 8 năm 1945, tại điện Kiến Trung, vua Bảo Đại có cuộc gặp đầu tiên với phái đoàn Chính phủ lâm thời để bàn về việc thoái vị và chuyển giao quyền điều hành đất nước.[]",
    "Do you remember the story of Bảo Đại reading his abdication decree at Ngọ Môn? Let’s go back to the day before that ceremony. On August 29, 1945, here at Kiến Trung Palace, Bảo Đại first met the delegation of the Provisional Government to discuss his abdication and the transfer of power.[]",
    palace
  ),
  restored: cited(
    "Ngôi điện sụp đổ năm 1947, chỉ còn lại nền móng. Công trình trước mắt bạn là kết quả của đợt phục hồi bắt đầu vào tháng hai năm 2019 và hoàn thành đầu năm 2024.[] Vì vậy, khi nghe hai mốc 1923 và 2024, bạn đang nghe về hai lần dựng điện trên cùng một nền đất.",
    "The palace collapsed in 1947, leaving its foundations. What you see now is the result of restoration work that began in February 2019 and finished in early 2024.[] So when you hear 1923 and 2024, think of two phases of building on the same site.",
    palace
  ),
});

const quiz: QuizQuestion[] = [
  question("place", "axis",
    pair("Điện Kiến Trung nằm ở đầu nào của trục giữa Tử Cấm Thành?", "Which end of the central axis does Kiến Trung occupy?"),
    [pair("Bắc", "North"), pair("Nam", "South"), pair("Đông", "East"), pair("Tây", "West")],
    pair("Điện Kiến Trung nằm ở đầu phía bắc trục giữa Tử Cấm Thành.", "Kiến Trung stands at the northern end of the central axis of the Forbidden Purple City.")),
  question("place", "tower",
    pair("Lầu Minh Viễn thời Minh Mạng có hình dáng như thế nào?", "What was Minh Viễn Pavilion like under Minh Mạng?"),
    [pair("Lầu gỗ ba tầng", "A three-storey wooden pavilion"), pair("Nhà gỗ một tầng", "A single-storey wooden hall"), pair("Tháp đá hai tầng", "A two-storey stone tower"), pair("Cổng gạch ba tầng", "A three-storey brick gate")],
    pair("Tòa lầu gỗ ba tầng là nơi vua hóng mát và ngắm cảnh.", "The emperor enjoyed the breeze and the view from the three-storey wooden pavilion.")),
  question("history", "change",
    pair("Vua Duy Tân cho dựng lầu nào năm 1913?", "Which pavilion did Duy Tân commission in 1913?"),
    [pair("Du Cửu", "Du Cửu"), pair("Minh Viễn", "Minh Viễn"), pair("Ngũ Phụng", "Ngũ Phụng"), pair("Hiển Lâm", "Hiển Lâm")],
    pair("Lầu Du Cửu hai tầng được dựng trên nền cũ của Minh Viễn năm 1913.", "The two-storey Du Cửu pavilion rose on the foundations of Minh Viễn in 1913.")),
  question("meaning", "home",
    pair("Hai vị vua cuối triều Nguyễn sử dụng điện Kiến Trung như thế nào?", "How did the last two Nguyễn emperors use Kiến Trung Palace?"),
    [pair("Làm nơi ở và làm việc", "As a residence and workplace"), pair("Chỉ để ngắm cảnh", "Only as a lookout"), pair("Chỉ để tổ chức đại triều", "Only for grand audiences"), pair("Làm nơi thờ tổ tiên", "As an ancestral shrine")],
    pair("Cả Khải Định và Bảo Đại đều từng sống và làm việc tại đây.", "Both Khải Định and Bảo Đại lived and worked here.")),
  question("meaning", "meeting",
    pair("Vua Bảo Đại gặp phái đoàn Chính phủ lâm thời tại Kiến Trung để bàn việc gì?", "What did Bảo Đại discuss with the Provisional Government delegation at Kiến Trung?"),
    [pair("Thoái vị và chuyển giao quyền điều hành đất nước", "Abdication and the transfer of power"), pair("Xây lại điện Kiến Trung", "Rebuilding Kiến Trung Palace"), pair("Đổi tên lầu Du Cửu", "Renaming Du Cửu Pavilion"), pair("Xếp hạng cảnh đẹp kinh đô", "Ranking the capital’s scenic sights")],
    pair("Cuộc gặp ngày 29 tháng 8 năm 1945 liên quan đến việc thoái vị.", "The August 29, 1945 meeting concerned the emperor’s abdication.")),
  question("history", "restored",
    pair("Dự án phục hồi khởi công năm 2019 hoàn thành khi nào?", "When was the restoration begun in 2019 completed?"),
    [pair("Đầu năm 2024", "Early 2024"), pair("Cuối năm 2019", "Late 2019"), pair("Đầu năm 2021", "Early 2021"), pair("Cuối năm 2022", "Late 2022")],
    pair("Trung tâm ghi nhận việc phục hồi hoàn thành đầu năm 2024.", "The conservation centre records completion in early 2024.")),
];

export const dienKienTrung: Stop = {
  id: "dai-noi-hue.dien-kien-trung",
  order: 5,
  name: pair("Điện Kiến Trung", "Kiến Trung Palace"),
  summary: pair("Ba công trình nối tiếp trên một nền đất và cuộc gặp trước lễ thoái vị.", "Three buildings on one site and a meeting on the eve of abdication."),
  story,
  storyCitations,
  facts: [
    {
      label: pair("Lầu Du Cửu", "Du Cửu Pavilion"),
      value: pair("Lầu Du Cửu hai tầng được dựng trên nền cũ của Minh Viễn năm 1913.", "The two-storey Du Cửu pavilion rose on the foundations of Minh Viễn in 1913."),
      sources: [palace],
    },
    {
      label: pair("Cuộc gặp", "Meeting"),
      value: pair("Cuộc gặp ngày 29 tháng 8 năm 1945 liên quan đến việc thoái vị.", "The August 29, 1945 meeting concerned the emperor’s abdication."),
      sources: [palace],
    },
    {
      label: pair("Phục hồi", "Restoration"),
      value: pair("Trung tâm ghi nhận việc phục hồi hoàn thành đầu năm 2024.", "The conservation centre records completion in early 2024."),
      sources: [palace],
    },
  ],
  suggestedQuestions: [
    pair("Điện Kiến Trung nằm ở đầu nào của trục giữa Tử Cấm Thành?", "Which end of the central axis does Kiến Trung occupy?"),
    pair("Vua Duy Tân cho dựng lầu nào năm 1913?", "Which pavilion did Duy Tân commission in 1913?"),
    pair("Vua Bảo Đại gặp phái đoàn Chính phủ lâm thời tại Kiến Trung để bàn việc gì?", "What did Bảo Đại discuss with the Provisional Government delegation at Kiến Trung?"),
  ],
  quiz,
  coords: { latitude: 16.4710479, longitude: 107.5765559 },
  coordsVerified: false,
  triggerRadiusM: 35,
  sources: [palace, gate],
};
