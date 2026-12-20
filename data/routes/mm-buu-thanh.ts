import type { QuizQuestion, Stop } from "@/types/heritage";

import { buildStory, pair } from "../story";
import { archives, centre, study } from "../minh-mang-sources";

const { story, question } = buildStory("mm-buu-thanh", {
  steps: pair(
    "Từ đầu cầu phía Bửu Thành, nếu thuận tiện, bạn có thể nhìn theo những bậc cấp đi lên. Trung tâm Bảo tồn Di tích Cố đô Huế ghi nhận có ba mươi ba bậc từ phía cầu đến nơi an nghỉ của nhà vua. Không cần lên hết các bậc để nghe câu chuyện cuối cùng này.",
    "From the Bửu Thành end of the bridge, look up the steps if it’s comfortable to do so. The conservation centre counts thirty-three steps on the approach from the bridge to the emperor’s resting place. You don’t need to climb them all to hear this last story."
  ),
  wall: pair(
    "Bạn còn nhớ vòng tường vuông quanh điện Sùng Ân không? Đến Bửu Thành, hình khép kín quanh đồi mộ là một đường tròn. Theo khảo tả của Mai Khắc Ứng, chu vi vòng thành này là hai trăm bảy mươi mét. Đỉnh đồi nằm trên chính đường Thần đạo mà ta đã theo từ cổng vào.",
    "Remember the square wall around Sùng Ân Hall? Here the burial hill is enclosed by a circle. Mai Khắc Ứng gives the circumference of this wall as two hundred and seventy metres. The summit lies on the central axis we’ve followed from the entrance."
  ),
  burial: pair(
    "Người chọn đất và duyệt họa đồ không sống đến ngày hoàn thành công trình. Vua Minh Mạng mất đầu năm 1841. Cũng trong năm ấy, dưới triều Thiệu Trị, nhà vua được an táng ở Hiếu Lăng.",
    "The emperor who chose the site and approved the plans did not live to see the work completed. Minh Mạng died early in 1841. Later that year, during Thiệu Trị’s reign, he was buried at Hiếu Lăng."
  ),
  finish: pair(
    "Phải đến đầu năm 1843, theo Trần Đức Anh Sơn, việc xây lăng mới hoàn tất. Và câu chuyện về công việc ở đây vẫn còn một đoạn nữa. Tư liệu Trung tâm Lưu trữ quốc gia IV giới thiệu ghi rằng năm 1844, Thiệu Trị lại giao Tạ Quang Cự và Hà Duy Phiên tu bổ Hiếu Lăng.",
    "Trần Đức Anh Sơn dates completion of the tomb to early 1843. The record of work here continues beyond that point. National Archives Centre IV notes that in 1844 Thiệu Trị assigned Tạ Quang Cự and Hà Duy Phiên to carry out repairs at Hiếu Lăng."
  ),
  time: pair(
    "Vậy nếu có người hỏi lăng được hoàn thành trước hay sau khi vua được an táng, bạn đã có thể phân biệt hai mốc ấy. Khi nhà vua được đưa qua Đại Hồng Môn, công việc xây dựng ở khu lăng vẫn chưa kết thúc.",
    "So if someone asks whether the emperor was buried before or after construction ended, you can separate the two dates. When his coffin passed through Đại Hồng Gate, work on the grounds was still under way."
  ),
  image: pair(
    "Để khép lại, mời bạn hình dung toàn bộ đường đi như hình một người nằm nghỉ. Trong cách ví của Trần Đức Anh Sơn, núi Kim Phụng là chỗ gối đầu, hai nửa hồ Trừng Minh như hai cánh tay buông xuôi, chân duỗi về phía ngã ba sông. Bạn vừa đi dọc theo dáng người ấy từ phía chân lên đầu. Cảm ơn bạn đã cùng tôi đi qua Hiếu Lăng.",
    "To end our walk, picture the whole site as a reclining figure. In Trần Đức Anh Sơn’s comparison, Kim Phụng Mountain supports the head, the two halves of Trừng Minh Lake form relaxed arms, and the feet stretch towards the river junction. You’ve just walked along that figure from feet towards head. Thank you for joining me at Hiếu Lăng."
  ),
});

const quiz: QuizQuestion[] = [
  question("place", "steps",
    pair("Trung tâm ghi nhận bao nhiêu bậc sau cầu?", "How many steps does the centre record beyond the bridge?"),
    [pair("33", "33"), pair("17", "17"), pair("24", "24"), pair("45", "45")],
    pair("Sau cầu Thông Minh Chính Trực là 33 bậc cấp dẫn lên phía Bửu Thành.", "Beyond Thông Minh Chính Trực Bridge, 33 steps lead up towards the enclosure.")),
  question("place", "wall",
    pair("Vòng tường Bửu Thành có hình gì?", "What shape is the Bửu Thành enclosure?"),
    [pair("Tròn", "Circular"), pair("Vuông", "Square"), pair("Bán nguyệt", "Crescent"), pair("Bát giác", "Octagonal")],
    pair("Mai Khắc Ứng mô tả Bửu Thành hình tròn, chu vi 270 mét.", "Mai Khắc Ứng describes a circular enclosure 270 metres in circumference.")),
  question("history", "burial",
    pair("Vua Minh Mạng được an táng năm nào?", "When was Minh Mạng buried?"),
    [pair("1841", "1841"), pair("1840", "1840"), pair("1843", "1843"), pair("1844", "1844")],
    pair("Minh Mạng được an táng tại Hiếu Lăng năm 1841.", "Minh Mạng was buried at Hiếu Lăng in 1841.")),
  question("history", "finish",
    pair("Năm 1844, Thiệu Trị giao hai vị quan việc gì?", "What did Thiệu Trị assign the two officials to do in 1844?"),
    [pair("Tu bổ Hiếu Lăng", "Repair Hiếu Lăng"), pair("Chọn đất xây lăng", "Choose the site"), pair("Đặt tên núi", "Name the hill"), pair("Khảo sát lần đầu", "Make the first survey")],
    pair("Năm 1844, Thiệu Trị giao Tạ Quang Cự và Hà Duy Phiên tu bổ Hiếu Lăng.", "In 1844 Thiệu Trị assigned Tạ Quang Cự and Hà Duy Phiên to repair Hiếu Lăng.")),
  question("meaning", "time",
    pair("Vì sao cần phân biệt năm 1841 với năm 1843?", "Why distinguish 1841 from 1843?"),
    [pair("An táng trước khi xây xong", "Burial preceded completion"), pair("Xây xong trước khi an táng", "Completion preceded burial"), pair("Hai lần đặt tên núi", "The hill was named twice"), pair("Hai lần chọn đất", "The site was chosen twice")],
    pair("Vua được an táng năm 1841, còn việc xây lăng hoàn tất đầu năm 1843.", "Burial took place in 1841 and construction ended in early 1843.")),
  question("meaning", "image",
    pair("Trong hình ảnh người nằm nghỉ, hai nửa hồ được ví với gì?", "In the reclining figure, what do the two halves of the lake suggest?"),
    [pair("Hai cánh tay", "The arms"), pair("Đôi chân", "The feet"), pair("Chiếc gối", "The pillow"), pair("Mái tóc", "The hair")],
    pair("Trần Đức Anh Sơn ví hai nửa hồ Trừng Minh với hai cánh tay.", "Trần Đức Anh Sơn compares the two halves of Trừng Minh Lake to a pair of arms.")),
];

export const buuThanh: Stop = {
  id: "lang-minh-mang.buu-thanh",
  order: 6,
  name: pair("Bửu Thành", "Bửu Thành Enclosure"),
  summary: pair("Vòng tường tròn khép lại hành trình từ Đại Hồng Môn.", "The circular enclosure at the end of the walk from Đại Hồng Gate."),
  story,
  facts: [
    {
      label: pair("Vòng thành", "Enclosure"),
      value: pair("Mai Khắc Ứng mô tả Bửu Thành hình tròn, chu vi 270 mét.", "Mai Khắc Ứng describes a circular enclosure 270 metres in circumference."),
      sources: [study],
    },
    {
      label: pair("Tu bổ", "Repairs"),
      value: pair("Năm 1844, Thiệu Trị giao Tạ Quang Cự và Hà Duy Phiên tu bổ Hiếu Lăng.", "In 1844 Thiệu Trị assigned Tạ Quang Cự and Hà Duy Phiên to repair Hiếu Lăng."),
      sources: [archives],
    },
    {
      label: pair("Hai mốc", "Two dates"),
      value: pair("Vua được an táng năm 1841, còn việc xây lăng hoàn tất đầu năm 1843.", "Burial took place in 1841 and construction ended in early 1843."),
      sources: [centre, archives],
    },
  ],
  suggestedQuestions: [
    pair("Trung tâm ghi nhận bao nhiêu bậc sau cầu?", "How many steps does the centre record beyond the bridge?"),
    pair("Vua Minh Mạng được an táng năm nào?", "When was Minh Mạng buried?"),
    pair("Vì sao cần phân biệt năm 1841 với năm 1843?", "Why distinguish 1841 from 1843?"),
  ],
  quiz,
  coords: { latitude: 16.38793, longitude: 107.5668 },
  coordsVerified: false,
  triggerRadiusM: 35,
  sources: [centre, archives, study],
};
