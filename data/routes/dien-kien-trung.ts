import type { QuizQuestion, Stop } from "@/types/heritage";

import { buildStory, cited, pair } from "../story";
import { palace } from "../dai-noi-sources";

const { story, storyCitations, question } = buildStory("dien-kien-trung", {
  axis: cited(
    "Khi nhìn ngược về phía vừa đi qua, bạn thử nối những điểm dừng của chúng ta bằng một đường tưởng tượng. Từ Ngọ Môn qua điện Thái Hòa và Đại Cung Môn, đường trục của hoàng cung đi tiếp qua các điện Cần Chánh, Càn Thành và Khôn Thái rồi mới đến vị trí của Kiến Trung.[] Từ đây, câu chuyện về ngôi điện bắt đầu với một cái tên khác.",
    "Look back the way we came and imagine drawing a line between our stops. From Ngọ Môn through Thái Hòa Palace and Đại Cung Môn, the palace axis continues past Cần Chánh, Càn Thành and Khôn Thái before reaching the site of Kiến Trung.[] The story of this site begins with another name.",
    palace
  ),
  rename: cited(
    "Vào tháng sáu năm 1916, sau khi lên ngôi, vua Khải Định đổi tên lầu Du Cửu thành Kiến Trung.[] Việc đổi tên diễn ra trước khi có tòa nhà mới, nên nếu lần theo lịch sử của lầu, bạn sẽ gặp tên Kiến Trung ở cả hai bên của một lần xây dựng lại.",
    "In June 1916, shortly after taking the throne, Khải Định renamed Du Cửu Pavilion as Kiến Trung.[] The name changed before the building did, so you’ll encounter the name Kiến Trung on both sides of a major rebuilding.",
    palace
  ),
  design: cited(
    "Đến năm 1921, khi lầu cũ đã chật, nhà vua quyết định xây lại. Sau khi tham khảo kiến trúc châu Âu và châu Á, chính ông đưa ra kiểu thức rồi giao Bộ Công thực hiện.[] Công trình hoàn thành vào tháng năm năm 1923.",
    "By 1921 the old pavilion had grown cramped, and the emperor decided to rebuild it. After studying European and Asian architecture he proposed a design himself and entrusted the work to the Ministry of Works.[] The building was completed in May 1923.",
    palace
  ),
  arches: cited(
    "Bạn thử bắt đầu từ những ô cửa vòm trên mặt tiền rồi nhìn lên phần mái. Khi đọc ảnh cũ, Lê Vũ Trường Giang nhận ra nét Tân cổ điển châu Âu ở mặt tiền, còn ảnh hưởng Á Đông lại hiện rõ ở những chi tiết trang trí trên mái, diềm và lan can.[] Cùng một tòa nhà, nhưng mỗi lần đổi tầm mắt, bạn lại có thêm một cách nhìn.",
    "Start with the arched openings on the façade, then look up towards the roof. Reading historic photographs, Lê Vũ Trường Giang identifies European Neoclassical forms in the façade and East Asian influences in the ornament on the roof, eaves and railings.[] Shifting your gaze brings a different part of the design into focus.",
    palace
  ),
  ceramic: cited(
    "Đến gần hơn trong trí tưởng tượng, bạn hãy chọn một cây cột. Khung nhà dùng bê tông cốt thép, nhưng trên thân và chân cột, những mảnh men xanh, đỏ, trắng lại được ghép thành hoa văn.[] Ở khoảng cách này, câu chuyện về hai truyền thống kiến trúc nằm ngay trong sự khác biệt giữa vật liệu chịu lực và lớp trang trí bên ngoài.",
    "Imagine moving closer to a single column. The frame used reinforced concrete, yet pieces of blue, red and white glazed ceramic formed patterns along the shafts and bases of the columns.[] At this scale the meeting of traditions lies in the contrast between the supporting structure and its decorative surface.",
    palace
  ),
  home: cited(
    "Điều thay đổi không chỉ là dáng vẻ của tòa nhà. Khải Định chọn Kiến Trung làm nơi ở chính và làm việc hằng ngày, rồi dưới thời Bảo Đại, nơi đây tiếp tục là chỗ ở chính của hoàng gia.[] Công trình hoàn thành năm 1923 bị phá hủy vào đầu tháng hai năm 1947. Khi nhìn lại mặt tiền hôm nay, bạn hãy nhớ những bức ảnh cũ đã giúp chúng ta hình dung tòa nhà của một thời như thế nào.",
    "The change went beyond appearances. Khải Định chose Kiến Trung as his main residence and a place for daily work, and it remained the royal family’s principal home under Bảo Đại.[] The building completed in 1923 was destroyed in early February 1947. As you look back at the façade today, remember what those old photographs let us see of the earlier building.",
    palace
  ),
});

const quiz: QuizQuestion[] = [
  question("place", "axis",
    pair("Điện nào nằm trên trục từ Đại Cung Môn tới Kiến Trung?", "Which hall lay on the axis between Đại Cung Môn and Kiến Trung?"),
    [pair("Cần Chánh", "Cần Chánh"), pair("Thọ Ninh", "Thọ Ninh"), pair("Hòa Khiêm", "Hòa Khiêm"), pair("Sùng Ân", "Sùng Ân")],
    pair("Từ Đại Cung Môn, đường trục đi qua điện Cần Chánh trước khi đến Kiến Trung.", "The axis passes Cần Chánh on its way from Đại Cung Môn to Kiến Trung.")),
  question("history", "rename",
    pair("Trước khi mang tên Kiến Trung, lầu có tên gì?", "What was the pavilion called before it became Kiến Trung?"),
    [pair("Du Cửu", "Du Cửu"), pair("Ngũ Phụng", "Ngũ Phụng"), pair("Tịnh Minh", "Tịnh Minh"), pair("Hiển Lâm", "Hiển Lâm")],
    pair("Năm 1916, Khải Định đổi tên lầu Du Cửu thành Kiến Trung.", "In 1916 Khải Định renamed Du Cửu as Kiến Trung.")),
  question("history", "design",
    pair("Nhà vua giao cơ quan nào thực hiện kiểu thức ông chọn?", "Which ministry carried out the emperor’s design?"),
    [pair("Bộ Công", "Works"), pair("Bộ Lễ", "Rites"), pair("Bộ Binh", "War"), pair("Bộ Hộ", "Revenue")],
    pair("Khải Định chọn kiểu thức rồi giao Bộ Công thi công.", "Khải Định chose the design and entrusted construction to the Ministry of Works.")),
  question("meaning", "arches",
    pair("Điều gì khiến tác giả liên hệ Kiến Trung với cả Đông và Tây?", "Why does the author associate Kiến Trung with both East and West?"),
    [pair("Mặt tiền châu Âu và trang trí Á Đông", "European façade and East Asian ornament"), pair("Hai lần đổi tên", "Two changes of name"), pair("Hai cổng đối diện", "Two opposing gates"), pair("Hai khu vườn riêng", "Two separate gardens")],
    pair("Tác giả nhận ra nét châu Âu ở mặt tiền và ảnh hưởng Á Đông trong trang trí.", "The author sees European forms in the façade and East Asian influences in the ornament.")),
  question("place", "ceramic",
    pair("Những mảnh men màu được ghép thành hoa văn ở đâu?", "Where were the coloured ceramic patterns placed?"),
    [pair("Thân và chân cột", "Column shafts and bases"), pair("Dưới đáy hồ", "On the lake bed"), pair("Trên mặt cầu", "On a bridge deck"), pair("Trong lòng giếng", "Inside a well")],
    pair("Những mảnh men màu tạo hoa văn trên thân và chân cột.", "Coloured ceramics formed patterns on the column shafts and bases.")),
  question("meaning", "home",
    pair("Kiến Trung giữ vai trò gì dưới cả Khải Định và Bảo Đại?", "What role did Kiến Trung have under both emperors?"),
    [pair("Nơi ở chính của hoàng gia", "Principal royal residence"), pair("Trường học", "School"), pair("Nhà hát", "Theatre"), pair("Miếu thờ", "Ancestral temple")],
    pair("Kiến Trung tiếp tục là nơi ở chính của hoàng gia dưới thời Bảo Đại.", "Kiến Trung remained the principal royal residence under Bảo Đại.")),
];

export const dienKienTrung: Stop = {
  id: "dai-noi-hue.dien-kien-trung",
  order: 5,
  name: pair("Điện Kiến Trung", "Kiến Trung Palace"),
  summary: pair("Từ đường nét cửa vòm đến những mảnh men màu, nhìn lại Kiến Trung thời Khải Định.", "From arched openings to coloured ceramics, explore Kiến Trung under Khải Định."),
  story,
  storyCitations,
  facts: [
    {
      label: pair("Tên cũ", "Earlier name"),
      value: pair("Năm 1916, Khải Định đổi tên lầu Du Cửu thành Kiến Trung.", "In 1916 Khải Định renamed Du Cửu as Kiến Trung."),
      sources: [palace],
    },
    {
      label: pair("Người chọn kiểu thức", "Choosing the design"),
      value: pair("Khải Định chọn kiểu thức rồi giao Bộ Công thi công.", "Khải Định chose the design and entrusted construction to the Ministry of Works."),
      sources: [palace],
    },
    {
      label: pair("Khảm sành sứ", "Ceramic mosaic"),
      value: pair("Những mảnh men màu tạo hoa văn trên thân và chân cột.", "Coloured ceramics formed patterns on the column shafts and bases."),
      sources: [palace],
    },
  ],
  suggestedQuestions: [
    pair("Điện nào nằm trên trục từ Đại Cung Môn tới Kiến Trung?", "Which hall lay on the axis between Đại Cung Môn and Kiến Trung?"),
    pair("Trước khi mang tên Kiến Trung, lầu có tên gì?", "What was the pavilion called before it became Kiến Trung?"),
    pair("Nhà vua giao cơ quan nào thực hiện kiểu thức ông chọn?", "Which ministry carried out the emperor’s design?"),
  ],
  quiz,
  coords: { latitude: 16.4710479, longitude: 107.5765559 },
  coordsVerified: false,
  triggerRadiusM: 35,
  sources: [palace],
};
