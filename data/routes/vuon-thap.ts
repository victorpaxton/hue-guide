import type { QuizQuestion, Stop } from "@/types/heritage";

import { buildStory, pair } from "../story";
import { guide, temple } from "../thien-mu-sources";

const { story, question } = buildStory("vuon-thap", {
  garden: pair(
    "Đến điểm dừng cuối, mời bạn đi chậm lại và giữ yên lặng. Ở cuối khu vườn trong chùa Thiên Mụ là khu mộ tháp của Hòa thượng Thích Đôn Hậu, người từng làm trụ trì chùa. Bạn có thể đứng ở lối đi và dành một chút thời gian tưởng niệm.",
    "At our last stop, slow down and keep your voice low. At the far end of the pagoda garden is the memorial stupa of Thích Đôn Hậu, a former abbot of Thiên Mụ. You can stay on the path and take a quiet moment to pay your respects."
  ),
  community: pair(
    "Khi kể về những đổi thay ở chùa sau năm 1945, tác giả Minh Đức Triều Tâm Ảnh nhắc đến Hòa thượng Đôn Hậu cùng các vị cao tăng trong phong trào chấn hưng Phật giáo. Một việc các vị làm là sắp xếp lại không gian thờ tự.",
    "Writing about changes here after 1945, Minh Đức Triều Tâm Ảnh describes Đôn Hậu working with other senior monks during the Buddhist revival. One of their tasks was to reorganise the places of worship."
  ),
  shrine: pair(
    "Có một ví dụ rất cụ thể trong bài viết. Nơi trước kia thờ Quan Công được sửa thành điện Địa Tạng. Nếu gặp hai tên này trong những lời kể về chùa ở hai thời điểm khác nhau, bạn đã có một cách để nối chúng với nhau.",
    "The essay gives a specific example. A shrine formerly dedicated to Quan Công was converted into Địa Tạng Hall. If you encounter those two names in descriptions of the pagoda from different periods, you can now connect them."
  ),
  repairs: pair(
    "Tác giả còn ghi lại hai mốc gần nhau. Năm 1958 có đợt đại trùng tu chùa. Sang năm 1959, đến lượt tháp Phước Duyên được sửa chữa. Bạn còn nhớ ngọn tháp bảy tầng chúng ta vừa dừng chân lúc đầu chuyến đi không?",
    "The author records two dates close together. The pagoda underwent a major restoration in 1958. In 1959 repairs followed at Phước Duyên Tower. Do you remember the seven storeys we stopped to count near the beginning of our walk?"
  ),
  materials: pair(
    "Trong lời kể của ông, việc sửa chùa còn phụ thuộc vào những thứ người thợ có trong tay. Khi thiếu gỗ, họ dùng bê tông cốt thép thay cho một số chi tiết. Khi thiếu gạch Bát Tràng, họ dùng xi măng làm nền. Tác giả tiếc rằng qua những lần sửa chữa, nhiều nét trang trí tinh tế đã mất.",
    "In his account, repairs also depended on what the builders had to hand. When timber was scarce, they used reinforced concrete for some elements. When Bát Tràng tiles were unavailable, they used cement for flooring. The author regrets that fine decorative details were lost in the course of repairs."
  ),
  time: pair(
    "Ông đặc biệt lưu ý đến những mảng rêu trên tháp và mong người tu sửa cân nhắc trước khi cạo sạch. Đó là ý kiến của tác giả về vẻ đẹp của dấu thời gian. Khi trở ra, bạn thử nhìn ngọn tháp lần nữa. Sau chuyến đi này, bạn muốn giữ lại chi tiết nào trong ký ức về chùa Thiên Mụ?",
    "He singles out the patches of moss on the tower and asks restorers to think twice before scraping them all away. That is his view of the beauty of age. On your way out, look at the tower again. What detail would you like to keep in your memory of Thiên Mụ?"
  ),
});

const quiz: QuizQuestion[] = [
  question("place", "garden",
    pair("Mộ tháp Hòa thượng Thích Đôn Hậu nằm ở đâu?", "Where is Thích Đôn Hậu’s memorial stupa?"),
    [pair("Cuối vườn", "At the far end of the garden"), pair("Trên đỉnh tháp Phước Duyên", "At the top of Phước Duyên Tower"), pair("Trong lầu chuông", "In the bell tower"), pair("Dưới chân đồi", "At the foot of the hill")],
    pair("Khu mộ tháp của Hòa thượng Thích Đôn Hậu nằm cuối vườn chùa Thiên Mụ.", "Thích Đôn Hậu’s memorial stupa is at the far end of the pagoda garden.")),
  question("history", "community",
    pair("Bài viết nhắc đến Hòa thượng Đôn Hậu trong phong trào nào?", "Which movement does the essay associate with Đôn Hậu?"),
    [pair("Chấn hưng Phật giáo", "Buddhist revival"), pair("Đổi mới giáo dục", "Education reform"), pair("Khôi phục nghề đúc", "Revival of metal casting"), pair("Bảo tồn nhã nhạc", "Preservation of court music")],
    pair("Bài viết đặt việc sắp xếp lại nơi thờ tự trong bối cảnh chấn hưng Phật giáo sau năm 1945.", "The essay places the reorganisation of worship spaces in the Buddhist revival after 1945.")),
  question("place", "shrine",
    pair("Theo bài viết, nơi thờ Quan Công được sửa thành điện nào?", "According to the essay, what did the Quan Công shrine become?"),
    [pair("Địa Tạng", "Địa Tạng"), pair("Đại Hùng", "Đại Hùng"), pair("Thiên Vương", "Thiên Vương"), pair("Dược Sư", "Dược Sư")],
    pair("Minh Đức Triều Tâm Ảnh ghi lại việc chuyển nơi thờ Quan Công thành điện Địa Tạng.", "Minh Đức Triều Tâm Ảnh describes the conversion of the Quan Công shrine into Địa Tạng Hall.")),
  question("history", "repairs",
    pair("Theo tác giả, công trình nào được sửa năm 1959?", "Which structure does the author say was repaired in 1959?"),
    [pair("Tháp Phước Duyên", "Phước Duyên Tower"), pair("Bia Ngự kiến Thiên Mụ tự", "The Ngự kiến Thiên Mụ tự stele"), pair("Lầu chuông", "Bell tower"), pair("Mộ tháp", "Memorial stupa")],
    pair("Bài viết ghi đợt trùng tu chùa năm 1958 và việc sửa tháp Phước Duyên năm 1959.", "The essay records work at the pagoda in 1958 and repairs to Phước Duyên Tower in 1959.")),
  question("meaning", "materials",
    pair("Vì sao một số chi tiết được thay bằng bê tông cốt thép theo bài viết?", "Why were some elements replaced with reinforced concrete in this account?"),
    [pair("Thiếu gỗ", "Timber was scarce"), pair("Thiếu đồng", "Bronze was scarce"), pair("Để khắc chữ", "To carve lettering"), pair("Để treo chuông", "To hang a bell")],
    pair("Theo tác giả, thiếu gỗ khiến thợ đổi vật liệu ở một số chi tiết.", "The author links some material substitutions to a shortage of timber.")),
  question("meaning", "time",
    pair("Tác giả muốn người tu sửa cân nhắc trước khi làm gì?", "What does the author ask restorers to reconsider?"),
    [pair("Cạo sạch rêu trên tháp", "Removing all the moss"), pair("Đọc văn bia", "Reading the stele"), pair("Đếm các tầng", "Counting the levels"), pair("Nhìn tháp từ xa", "Viewing the tower from afar")],
    pair("Tác giả đề nghị giữ lại một số mảng rêu trên tháp.", "The author advocates preserving some patches of moss on the tower.")),
];

export const vuonThap: Stop = {
  id: "thien-mu-hue.vuon-thap",
  order: 5,
  name: pair("Vườn tháp", "The Stupa Garden"),
  summary: pair("Dừng bên mộ tháp Hòa thượng Thích Đôn Hậu và nghĩ về những lần sửa chùa.", "Pause by Thích Đôn Hậu’s memorial stupa and consider how the pagoda has changed."),
  story,
  facts: [
    {
      label: pair("Mộ tháp", "Memorial stupa"),
      value: pair("Khu mộ tháp của Hòa thượng Thích Đôn Hậu nằm cuối vườn chùa Thiên Mụ.", "Thích Đôn Hậu’s memorial stupa is at the far end of the pagoda garden."),
      sources: [guide],
    },
    {
      label: pair("Điện Địa Tạng", "Địa Tạng Hall"),
      value: pair("Minh Đức Triều Tâm Ảnh ghi lại việc chuyển nơi thờ Quan Công thành điện Địa Tạng.", "Minh Đức Triều Tâm Ảnh describes the conversion of the Quan Công shrine into Địa Tạng Hall."),
      sources: [temple],
    },
    {
      label: pair("Tu sửa", "Repairs"),
      value: pair("Bài viết ghi đợt trùng tu chùa năm 1958 và việc sửa tháp Phước Duyên năm 1959.", "The essay records work at the pagoda in 1958 and repairs to Phước Duyên Tower in 1959."),
      sources: [temple],
    },
  ],
  suggestedQuestions: [
    pair("Mộ tháp Hòa thượng Thích Đôn Hậu nằm ở đâu?", "Where is Thích Đôn Hậu’s memorial stupa?"),
    pair("Theo bài viết, nơi thờ Quan Công được sửa thành điện nào?", "According to the essay, what did the Quan Công shrine become?"),
    pair("Vì sao một số chi tiết được thay bằng bê tông cốt thép theo bài viết?", "Why were some elements replaced with reinforced concrete in this account?"),
  ],
  quiz,
  coords: { latitude: 16.45498, longitude: 107.54535 },
  coordsVerified: false,
  triggerRadiusM: 30,
  sources: [temple, guide],
};
