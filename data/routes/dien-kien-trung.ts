import type { QuizQuestion, Source, Stop } from "@/types/heritage";

import { newspaper } from "../dai-noi-sources";
import { buildStory, pair } from "../story";

const palace: Source = {
  publisher: "Báo Điện tử Chính phủ · 2024",
  title: "Báo Điện tử Chính phủ — Nét uy nghi, tráng lệ của điện Kiến Trung (Hoàng thành Huế)",
  url: "https://baochinhphu.vn/net-uy-nghi-trang-le-cua-dien-kien-trung-hoang-thanh-hue-1022402221553592.htm",
};
const project: Source = {
  publisher: "Báo Điện tử Chính phủ · 2019",
  title: "Báo Điện tử Chính phủ — Đầu tư hơn 123 tỷ đồng phục hồi di tích điện Kiến Trung",
  url: "https://baochinhphu.vn/dau-tu-hon-123-ty-dong-phuc-hoi-di-tich-dien-kien-trung-102252080.htm",
};
const agency: Source = {
  publisher: "Thông tấn xã Việt Nam · VietnamPlus",
  title: "VietnamPlus — Restoration of Nguyen Dynasty’s Kien Trung Palace starts",
  url: "https://en.vietnamplus.vn/restoration-of-nguyen-dynastys-kien-trung-palace-starts-post146695.vnp",
};

const { story, question } = buildStory("dien-kien-trung", {
  facade: pair(
    "Trước khi vào thăm điện Kiến Trung, bạn hãy thử ngắm ngôi điện từ hai khoảng cách khác nhau. Trước hết, hãy đứng ở nơi bạn có thể nhìn bao quát cả mặt tiền. Sau đó, khi đến gần hơn, bạn hãy để ý những mảng màu trên bề mặt công trình. Bạn có nhận ra vật liệu gì đã tạo nên những màu sắc ấy không? Đó là những mảnh gốm sứ nhiều màu.",
    "Before you visit Kiến Trung Palace, try looking at it from two different distances. First, find a spot where you can take in the whole façade. Then, as you come closer, notice the patches of colour across its surface. Can you tell what gives them their colour? They’re pieces of multicoloured ceramic."
  ),
  architecture: pair(
    "Hai cách nhìn ấy cũng giúp bạn nhận ra hai nét rất riêng của điện Kiến Trung. Trong hình khối và bố cục của tòa nhà có ảnh hưởng của kiến trúc Pháp và kiến trúc Phục hưng Ý. Còn khi nhìn vào từng chi tiết trang trí, bạn lại bắt gặp những hoa văn quen thuộc của kiến trúc cung đình Việt Nam.",
    "Those two views offer different ways to understand the palace. In the shape and composition of the building, there are influences from French architecture and the Italian Renaissance. Look closely at the decorative details and you’ll find motifs from the Vietnamese imperial court."
  ),
  tower: pair(
    "Nhưng nếu có thể trở về nơi này dưới triều vua Minh Mạng, bạn sẽ thấy một công trình rất khác. Năm 1827, tại đây có một tòa lầu lớn bằng gỗ, cao ba tầng, mang tên Minh Viễn. Nhà vua lên lầu để hóng mát và ngắm cảnh.",
    "If you could return to this spot during the reign of Minh Mạng, you would see a very different building. In 1827, a large wooden pavilion stood here. It rose three storeys high and was called Minh Viễn. The emperor would go up to catch the breeze and enjoy the view."
  ),
  view: pair(
    "Cảnh đẹp ở lầu Minh Viễn được vua Thiệu Trị đặc biệt yêu thích. Trong Thần kinh nhị thập cảnh, tức hai mươi cảnh đẹp của kinh đô Huế, nhà vua xếp cảnh ở đây vào hàng thứ nhất. Vậy mà đến thời vua Tự Đức, tòa lầu đã xuống cấp nghiêm trọng và phải tháo dỡ vào năm 1876.",
    "Emperor Thiệu Trị held the view from Minh Viễn in particularly high regard. He ranked it first among the twenty celebrated sights of the imperial capital, known as Thần kinh nhị thập cảnh. By the reign of Tự Đức, however, the pavilion had deteriorated so badly that it was dismantled in 1876."
  ),
  successor: pair(
    "Theo tư liệu được Báo Điện tử Chính phủ giới thiệu năm 2024, đến năm 1913, dưới triều vua Duy Tân, một tòa lầu mới được dựng trên nền cũ. Tên của tòa lầu này là Du Cửu. Ba năm sau, khi lên ngôi, vua Khải Định đổi tên lầu Du Cửu thành lầu Kiến Trung.",
    "According to the Vietnamese Government News account published in 2024, a new pavilion was built on the old site in 1913, during the reign of Duy Tân. It was called Du Cửu. Three years later, on coming to the throne, Khải Định renamed Du Cửu Pavilion. Its new name was Kiến Trung."
  ),
  name: pair(
    "Hai chữ Kiến Trung có nghĩa là gì? Theo cách giải thích của Trung tâm Bảo tồn Di tích Cố đô Huế, Kiến có nghĩa là dựng lên, thành lập. Còn Trung ở đây hàm ý ngay thẳng, không thiên lệch.",
    "What do the two words Kiến Trung mean? The Huế Monuments Conservation Centre explains that Kiến means to build or establish. Trung, in this name, conveys the idea of being upright and impartial."
  ),
  construction: pair(
    "Có một điểm dễ nhầm trong câu chuyện này. Tên Kiến Trung đã có từ năm 1916, nhưng phải đến năm 1921 vua Khải Định mới cho xây mới hoàn toàn ngôi điện. Công việc kéo dài hai năm, đến năm 1923 thì hoàn thành.",
    "There’s a distinction here that’s easy to miss. The name Kiến Trung was already in use in 1916, but it wasn’t until 1921 that Khải Định commissioned an entirely new palace. Construction took two years and was completed in 1923."
  ),
  advisers: pair(
    "Khi lựa chọn kiểu dáng và cách trang trí cho ngôi điện mới, vua Khải Định tham khảo cả kiến trúc châu Âu lẫn nghệ thuật châu Á. Cùng tham gia cố vấn cho nhà vua có Bộ Công của triều Nguyễn và một số kiến trúc sư, kỹ sư người Pháp.",
    "In choosing the form and decoration of the new palace, Khải Định drew on both European architecture and Asian art. His advisers included the Nguyễn court’s Ministry of Public Works and a number of French architects and engineers."
  ),
  home: pair(
    "Ở điện Thái Hòa, chúng ta đã tìm hiểu về những buổi đại triều. Đến điện Kiến Trung, bạn có thể hình dung một phần khác trong cuộc sống của nhà vua. Đây từng là nơi ở và làm việc của hai vị vua cuối cùng triều Nguyễn, Khải Định và Bảo Đại.",
    "At Thái Hòa Palace, we explored the setting for grand audiences. Here at Kiến Trung you can picture another part of an emperor’s life. The last two Nguyễn emperors, Khải Định and Bảo Đại, both lived and worked here."
  ),
  interior: pair(
    "Năm 1932, vua Bảo Đại cho sửa sang nội thất và lắp đặt thêm những tiện nghi theo lối phương Tây. Diện mạo bên ngoài của ngôi điện vẫn được giữ nguyên. Từ đó, Kiến Trung trở thành nơi ở của cả gia đình nhà vua.",
    "In 1932, Bảo Đại had the interior remodelled and Western-style amenities installed. The exterior was left unchanged. From then on, Kiến Trung was home to the emperor’s entire family."
  ),
  meeting: pair(
    "Bạn còn nhớ câu chuyện vua Bảo Đại đọc Chiếu thoái vị ở Ngọ Môn không? Bây giờ, mời bạn trở lại thời điểm trước buổi lễ ấy một ngày. Ngày 29 tháng 8 năm 1945, tại điện Kiến Trung, vua Bảo Đại có cuộc gặp đầu tiên với phái đoàn Chính phủ lâm thời để bàn về việc thoái vị và chuyển giao quyền điều hành đất nước.",
    "Do you remember the story of Bảo Đại reading his abdication decree at Ngọ Môn? Let’s go back to the day before that ceremony. On August 29, 1945, here at Kiến Trung Palace, Bảo Đại first met the delegation of the Provisional Government to discuss his abdication and the transfer of power."
  ),
  ceremony: pair(
    "Chiều hôm sau, ngày 30 tháng 8, nhà vua đọc Chiếu thoái vị trước đông đảo người dân tại Ngọ Môn. Vậy là trên đường đi hôm nay, chúng ta đã lần theo câu chuyện ấy theo thứ tự ngược lại: từ nơi diễn ra buổi lễ công khai ở Ngọ Môn trở về nơi diễn ra cuộc gặp hôm trước tại điện Kiến Trung.",
    "The following afternoon, August 30, the emperor read the decree before a large crowd at Ngọ Môn. On our walk today, we’ve visited the scene of the public ceremony first, and only now reached the place where the meeting took place the day before."
  ),
  foundations: pair(
    "Chỉ hai năm sau, vào năm 1947, điện Kiến Trung bị phá hủy trong chiến tranh. Phần còn lại của tòa điện là nền móng. Vì thế, khi nhìn lại mặt tiền đầy màu sắc trước mắt, bạn đang nhìn vào thành quả của một quá trình phục hồi.",
    "Just two years later, in 1947, war destroyed Kiến Trung Palace. What remained of the building was its foundations. The colourful façade you see today is the result of a restoration project."
  ),
  garden: pair(
    "Dự án khởi công vào tháng hai năm 2019. Ngoài tòa điện hai tầng, phương án tu bổ còn bao gồm cả sân vườn phía trước và phía sau, các bậc cấp, lan can và đài phun nước. Bạn hãy thử lùi lại một chút để ngắm ngôi điện trong cả không gian sân vườn ấy.",
    "Work began in February 2019. Beyond the two-storey palace, the project also covered the front and rear gardens, the steps, the balustrades and the fountain. Take a step back if you can, and look at the palace in its garden setting."
  ),
  return: pair(
    "Sau gần năm năm tu bổ và phục hồi, điện Kiến Trung ra mắt công chúng vào dịp Tết Giáp Thìn năm 2024. Từ tòa lầu gỗ để vua ngắm cảnh đến nơi ở của gia đình vị vua cuối cùng, cùng một địa điểm đã có những diện mạo thật khác nhau. Khi bạn đã sẵn sàng, chúng ta sẽ tiếp tục đến Thế Miếu.",
    "After nearly five years of restoration, the palace was presented to the public at Lunar New Year in 2024. From a wooden pavilion for enjoying the view to the home of the last emperor’s family, this one spot has taken many forms. When you’re ready, we’ll continue to Thế Miếu."
  ),
});

const quiz: QuizQuestion[] = [
  question("place", "facade",
    pair("Những mảng màu trên mặt tiền điện Kiến Trung được tạo nên từ vật liệu nào?", "What creates the patches of colour on the palace façade?"),
    [pair("Mảnh gốm sứ", "Pieces of ceramic"), pair("Kính màu", "Coloured glass"), pair("Lụa thêu", "Embroidered silk"), pair("Đồng đánh bóng", "Polished copper")],
    pair("Nhìn gần, bạn có thể nhận ra những mảnh gốm sứ nhiều màu.", "Up close, the colours resolve into pieces of ceramic.")),
  question("place", "tower",
    pair("Lầu Minh Viễn thời Minh Mạng có hình dáng như thế nào?", "What was Minh Viễn Pavilion like under Minh Mạng?"),
    [pair("Lầu gỗ ba tầng", "A three-storey wooden pavilion"), pair("Nhà gỗ một tầng", "A single-storey wooden hall"), pair("Tháp đá hai tầng", "A two-storey stone tower"), pair("Cổng gạch ba tầng", "A three-storey brick gate")],
    pair("Tòa lầu gỗ ba tầng là nơi vua hóng mát và ngắm cảnh.", "The emperor enjoyed the breeze and the view from the three-storey wooden pavilion.")),
  question("place", "successor",
    pair("Tòa lầu nào được đổi tên thành Kiến Trung?", "Which pavilion was renamed Kiến Trung?"),
    [pair("Du Cửu", "Du Cửu"), pair("Minh Viễn", "Minh Viễn"), pair("Ngũ Phụng", "Ngũ Phụng"), pair("Hiển Lâm", "Hiển Lâm")],
    pair("Lầu Du Cửu được xây dưới thời Duy Tân rồi được Khải Định đổi tên.", "Built under Duy Tân, Du Cửu was renamed by Khải Định.")),
  question("place", "foundations",
    pair("Phần nào của ngôi điện còn lại sau khi công trình bị phá hủy năm 1947?", "What remained of the palace after its destruction in 1947?"),
    [pair("Nền móng", "The foundations"), pair("Toàn bộ tầng trên", "The entire upper floor"), pair("Mái điện", "The roof"), pair("Mặt tiền nguyên vẹn", "The intact façade")],
    pair("Nền móng là phần còn lại của điện sau chiến tranh.", "The foundations survived the destruction of the palace.")),
  question("place", "garden",
    pair("Ngoài tòa điện, dự án phục hồi còn bao gồm những hạng mục nào?", "What else did the restoration project cover besides the palace building?"),
    [pair("Sân vườn, lan can và đài phun nước", "Gardens, balustrades and a fountain"), pair("Sân chầu và các trụ Phẩm Sơn", "The audience court and its rank markers"), pair("Cầu Trung Đạo và Ngọ Môn", "Trung Đạo Bridge and Ngọ Môn"), pair("Hai lầu Minh Viễn và Du Cửu", "Both Minh Viễn and Du Cửu pavilions")],
    pair("Dự án bao gồm cả khuôn viên phía trước và phía sau điện.", "The work included the grounds in front of and behind the palace.")),
  question("history", "view",
    pair("Vì sao lầu Minh Viễn phải tháo dỡ dưới thời Tự Đức?", "Why was Minh Viễn Pavilion dismantled under Tự Đức?"),
    [pair("Lầu đã xuống cấp nghiêm trọng", "It had deteriorated badly"), pair("Để đón phái đoàn Chính phủ lâm thời", "To receive the Provisional Government delegation"), pair("Để lắp đặt tiện nghi phương Tây", "To install Western amenities"), pair("Để tổ chức lễ thoái vị", "To host the abdication ceremony")],
    pair("Dù từng được ca ngợi về cảnh đẹp, lầu phải dỡ bỏ năm 1876 vì xuống cấp.", "The pavilion was dismantled in 1876 because of its poor condition.")),
  question("history", "construction",
    pair("Điều gì có trước khi vua Khải Định cho xây mới ngôi điện vào năm 1921?", "What was already in place before Khải Định commissioned the new palace in 1921?"),
    [pair("Tên gọi Kiến Trung", "The name Kiến Trung"), pair("Nội thất do Bảo Đại sửa sang", "Bảo Đại’s remodelled interior"), pair("Dự án phục hồi sau chiến tranh", "The postwar restoration project"), pair("Ngôi điện mới hoàn chỉnh", "The completed new palace")],
    pair("Tên Kiến Trung có từ năm 1916, còn ngôi điện mới hoàn thành năm 1923.", "The name dates to 1916, while the new palace was completed in 1923.")),
  question("history", "advisers",
    pair("Ai cùng Bộ Công cố vấn cho vua Khải Định về ngôi điện mới?", "Who advised Khải Định alongside the Ministry of Public Works?"),
    [pair("Một số kiến trúc sư và kỹ sư người Pháp", "French architects and engineers"), pair("Các quan Bộ Lễ", "Ministry of Rites officials"), pair("Phái đoàn Chính phủ lâm thời", "The Provisional Government delegation"), pair("Các nhà khảo cổ", "Archaeologists")],
    pair("Bộ Công cùng các kiến trúc sư và kỹ sư người Pháp tham gia cố vấn.", "The advisers included both the court ministry and French specialists.")),
  question("history", "ceremony",
    pair("Sau cuộc gặp tại điện Kiến Trung, vua Bảo Đại đọc Chiếu thoái vị ở đâu?", "Where did Bảo Đại read the abdication decree after the meeting at Kiến Trung?"),
    [pair("Ngọ Môn", "Ngọ Môn"), pair("Điện Kiến Trung", "Kiến Trung Palace"), pair("Điện Thái Hòa", "Thái Hòa Palace"), pair("Đại Cung Môn", "Đại Cung Môn")],
    pair("Buổi lễ công khai diễn ra ở Ngọ Môn vào chiều hôm sau.", "The public ceremony took place at Ngọ Môn the following afternoon.")),
  question("history", "return",
    pair("Sự kiện nào diễn ra tại điện Kiến Trung vào dịp Tết Giáp Thìn năm 2024?", "What happened at Kiến Trung during Lunar New Year in 2024?"),
    [pair("Điện ra mắt công chúng sau phục hồi", "The restored palace was presented to the public"), pair("Dự án tu bổ khởi công", "Restoration began"), pair("Lầu Du Cửu được đổi tên", "Du Cửu Pavilion was renamed"), pair("Điện được xây lần đầu", "The original palace was built")],
    pair("Điện ra mắt sau gần năm năm tu bổ và phục hồi.", "The palace was unveiled after nearly five years of restoration.")),
  question("meaning", "architecture",
    pair("Điểm gặp gỡ giữa kiến trúc châu Âu và nghệ thuật cung đình Việt Nam ở đây là gì?", "How does the palace bring European and Vietnamese traditions together?"),
    [pair("Bố cục ảnh hưởng châu Âu, hoa văn cung đình Việt", "European-influenced composition with Vietnamese court motifs"), pair("Chỉ có hoa văn châu Âu", "Exclusively European decoration"), pair("Hai phong cách nằm ở hai cung điện riêng", "Each style belongs to a separate palace"), pair("Chỉ sân vườn mang ảnh hưởng châu Âu", "Only the gardens show European influence")],
    pair("Kiến trúc Pháp và Phục hưng Ý kết hợp với trang trí cung đình Việt Nam.", "French and Italian Renaissance influences meet Vietnamese court decoration.")),
  question("meaning", "name",
    pair("Chữ Trung trong tên Kiến Trung hàm ý gì?", "What does Trung convey in the name Kiến Trung?"),
    [pair("Ngay thẳng, không thiên lệch", "Being upright and impartial"), pair("Dựng lên, thành lập", "Building or establishing"), pair("Nằm ở giữa", "Being in the middle"), pair("Nhìn ra xa", "Looking into the distance")],
    pair("Kiến là dựng lên, còn Trung gợi sự ngay thẳng.", "Kiến means to establish, while Trung conveys uprightness.")),
  question("meaning", "home",
    pair("Hai vị vua cuối triều Nguyễn sử dụng điện Kiến Trung như thế nào?", "How did the last two Nguyễn emperors use Kiến Trung Palace?"),
    [pair("Làm nơi ở và làm việc", "As a residence and workplace"), pair("Chỉ để ngắm cảnh", "Only as a lookout"), pair("Chỉ để tổ chức đại triều", "Only for grand audiences"), pair("Làm nơi thờ tổ tiên", "As an ancestral shrine")],
    pair("Cả Khải Định và Bảo Đại đều từng sống và làm việc tại đây.", "Both Khải Định and Bảo Đại lived and worked here.")),
  question("meaning", "interior",
    pair("Vua Bảo Đại thay đổi ngôi điện như thế nào để phục vụ đời sống gia đình?", "How did Bảo Đại adapt the palace for family life?"),
    [pair("Sửa bên trong, giữ nguyên bên ngoài", "Remodelled the inside and kept the exterior"), pair("Chỉ thay mặt tiền", "Changed only the façade"), pair("Dỡ điện để dựng lầu gỗ", "Replaced it with a wooden pavilion"), pair("Chỉ sửa sân vườn", "Changed only the gardens")],
    pair("Năm 1932, nội thất được sửa sang và bổ sung tiện nghi phương Tây.", "Western-style amenities were added during the 1932 interior renovation.")),
  question("meaning", "meeting",
    pair("Vua Bảo Đại gặp phái đoàn Chính phủ lâm thời tại Kiến Trung để bàn việc gì?", "What did Bảo Đại discuss with the Provisional Government delegation at Kiến Trung?"),
    [pair("Thoái vị và chuyển giao quyền điều hành đất nước", "Abdication and the transfer of power"), pair("Xây lại điện Kiến Trung", "Rebuilding Kiến Trung Palace"), pair("Đổi tên lầu Du Cửu", "Renaming Du Cửu Pavilion"), pair("Xếp hạng cảnh đẹp kinh đô", "Ranking the capital’s scenic sights")],
    pair("Cuộc gặp ngày 29 tháng 8 năm 1945 liên quan đến việc thoái vị.", "The August 29, 1945 meeting concerned the emperor’s abdication.")),
];

export const dienKienTrung: Stop = {
  id: "dai-noi-hue.dien-kien-trung",
  order: 5,
  name: pair("Điện Kiến Trung", "Kiến Trung Palace"),
  summary: pair("Từ lầu gỗ ngắm cảnh đến nơi ở của hai vị vua cuối triều Nguyễn, khám phá những đổi thay trên cùng một nền đất.", "Discover how the site of a wooden viewing pavilion became home to the last two Nguyễn emperors."),
  story,
  facts: [
    {
      label: pair("Tên có trước điện", "The name came first"),
      value: pair("Năm 1916, vua Khải Định đổi tên lầu Du Cửu thành Kiến Trung. Ngôi điện xây mới hoàn thành năm 1923.", "Khải Định renamed Du Cửu Pavilion in 1916. The new Kiến Trung Palace was completed in 1923."),
      sources: [palace],
    },
    {
      label: pair("Hai ngày, hai địa điểm", "Two days, two places"),
      value: pair("Ngày 29 tháng 8 năm 1945, vua Bảo Đại bàn việc thoái vị tại điện Kiến Trung. Hôm sau, nhà vua đọc Chiếu thoái vị ở Ngọ Môn.", "On August 29, 1945, Bảo Đại discussed abdication at Kiến Trung. The next day he read the decree at Ngọ Môn."),
      sources: [project, newspaper],
    },
    {
      label: pair("Gần năm năm phục hồi", "Nearly five years of restoration"),
      value: pair("Dự án khởi công ngày 16 tháng 2 năm 2019. Điện ra mắt công chúng vào dịp Tết Giáp Thìn năm 2024.", "Work began on February 16, 2019. The restored palace was unveiled at Lunar New Year in 2024."),
      sources: [agency, palace],
    },
  ],
  suggestedQuestions: [
    pair("Trước điện Kiến Trung, nơi này từng có những tòa lầu nào?", "Which pavilions stood here before Kiến Trung Palace?"),
    pair("Tên Kiến Trung có ý nghĩa gì?", "What does Kiến Trung mean?"),
    pair("Điện Kiến Trung và Ngọ Môn có liên hệ gì trong tháng 8 năm 1945?", "What linked Kiến Trung and Ngọ Môn in August 1945?"),
  ],
  quiz,
  coords: { latitude: 16.4710479, longitude: 107.5765559 },
  coordsVerified: false,
  triggerRadiusM: 35,
  sources: [palace, project, agency, newspaper],
};
