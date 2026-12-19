import type { QuizQuestion, Stop } from "@/types/heritage";

import { buildStory, pair } from "../story";
import { grounds, legend, sketch } from "../thien-mu-sources";

const { story, question } = buildStory("doi-ha-khe", {
  open: pair(
    "Chào bạn đến với chùa Thiên Mụ. Trước khi bước lên đồi, mời bạn chọn một chỗ đứng an toàn, tránh lối xe đi và dành một chút thời gian nhìn ra sông. Hôm nay, ngoài những gì bạn có thể nhìn thấy, tôi muốn kể bạn nghe về một hình ảnh mà mỗi người đến đây có lẽ sẽ hình dung một cách khác nhau.",
    "Welcome to Thiên Mụ Pagoda. Before we go up the hill, find a safe place away from traffic and take a moment to look out over the water. Today, alongside the things we can see, I’d like to share an image that each of us may picture a little differently."
  ),
  hill: pair(
    "Nơi chúng ta đang đứng là chân đồi Hà Khê, cách trung tâm Huế khoảng năm cây số về phía Tây. Chùa ở trên đồi, mặt hướng ra sông Hương. Từ dưới này, bạn hãy thử nhìn theo đường viền của ngọn đồi ở chỗ đất gặp nước.",
    "We’re at the foot of Hà Khê Hill, about five kilometres west of central Huế. The pagoda stands on the hill facing the Perfume River. From down here, try following the outline of the hill where the land meets the water."
  ),
  bend: pair(
    "Gần đến Hà Khê, lòng sông mở rộng, ôm lấy chân đồi rồi uốn về phía Nguyệt Biều. Hãy thử để mắt đi hết khúc quanh ấy. Đến chỗ nào thì bạn không còn nhìn thấy dòng sông nữa?",
    "As the Perfume River approaches Hà Khê, it widens, hugs the foot of the hill and bends towards Nguyệt Biều. Follow the curve as far as you can. Where does the river slip out of sight?"
  ),
  dragon: pair(
    "Bây giờ hãy thử nhìn lại bằng con mắt của người kể chuyện xưa. Trong truyền thuyết về chùa Thiên Mụ, thế đất nhô lên bên sông được ví như một con rồng đang ngoảnh đầu nhìn lại. Bạn sẽ đặt cái đầu rồng ở đâu trong đường nét của đồi?",
    "Now look again through the eyes of a storyteller. In the legend of Thiên Mụ, the rising ground beside the river resembles a dragon turning its head to look back. Where along that outline would you put the dragon’s head?"
  ),
  figure: pair(
    "Cũng trong chuyện kể ấy, chúa Nguyễn Hoàng hỏi người địa phương về ngọn đồi. Họ kể rằng có người từng thấy một bà lão mặc áo đỏ, quần xanh ngồi trên gò. Giữa cả một vùng sông nước, giờ ta có thêm một chấm đỏ để hình dung.",
    "In the same story, Lord Nguyễn Hoàng asks local people about the hill. They tell him of an old woman seen sitting there, wearing a red tunic and green trousers. Now we have a single spot of red to imagine in this broad river landscape."
  ),
  wish: pair(
    "Theo bản truyền thuyết được dẫn lại từ Đại Nam nhất thống chí, bà nói rằng cần có một vị chân chúa đến dựng chùa ở đây để thu góp khí thiêng và giữ vững long mạch. Nói xong, bà biến mất.",
    "In the version quoted from the Nguyễn geographical record Đại Nam nhất thống chí, the woman says a true lord must build a pagoda here to gather the sacred energy of the land and safeguard its dragon vein. With that, she disappears."
  ),
  legend: pair(
    "Đến đây, ta hãy để câu chuyện bà lão áo đỏ ở đúng chỗ của nó, một truyền thuyết giải thích vì sao ngọn đồi này được chọn. Còn nếu muốn biết người ta đã viết về chùa trên đồi Hà Khê từ bao giờ, ta có thể tìm một đầu mối khác trong sách.",
    "Let’s keep the woman in red in the realm of legend, a way of explaining why this hill was chosen. If we want to know how early people wrote about a temple on Hà Khê, we can follow a different clue in a book."
  ),
  book: pair(
    "Bài khảo cứu trên báo Thanh Niên dẫn cuốn Ô châu cận lục của Dương Văn An, viết năm 1555. Theo cách xác định của tác giả bài báo, sách đã nhắc đến một ngôi chùa trên đồi Hà Khê.",
    "An article in Thanh Niên points to a work by Dương Văn An called Ô châu cận lục, written in 1555. The article identifies a temple mentioned in that book with this hill at Hà Khê."
  ),
  silence: pair(
    "Theo bài báo, đoạn sách ấy còn để ngỏ hai câu hỏi. Ngôi chùa đó được dựng từ bao giờ? Ai là người dựng? Đoạn sách cũng không kể chuyện bà lão áo đỏ. Vì thế ta không dùng lời kể về bà để điền vào những chỗ còn bỏ ngỏ ấy.",
    "The article notes two questions the passage leaves open. When was that temple built, and who built it? Nor does the passage tell the story of the woman in red. So we can’t use the legend to fill those gaps in the written account."
  ),
  governor: pair(
    "Ba năm sau mốc 1555, tức năm 1558, Nguyễn Hoàng vào trấn thủ Thuận Hóa. Hãy nhớ khoảng cách ba năm này. Nó giúp ta sắp xếp lại thứ tự của hai câu chuyện vừa nghe.",
    "Three years after 1555, in 1558, Nguyễn Hoàng came to govern Thuận Hóa. Keep those three years in mind. They help put the two accounts we’ve just heard in order."
  ),
  build: pair(
    "Phải đến năm 1601, chúa Nguyễn Hoàng mới cho dựng chùa mang tên Thiên Mụ trên đồi này. Bởi vậy, khi nghe nói chùa Thiên Mụ có từ năm 1601, bạn có thể hiểu đó là mốc gắn với công trình của chúa Nguyễn Hoàng.",
    "It was in 1601 that Lord Nguyễn Hoàng had a pagoda built here under the name Thiên Mụ. When you hear people date Thiên Mụ to 1601, it’s his building project they’re referring to."
  ),
  repair: pair(
    "Rồi những người đến sau lại góp phần vào diện mạo của chùa. Năm 1665, chúa Nguyễn Phúc Tần cho tu sửa. Đến năm 1714, chúa Nguyễn Phúc Chu cho xây dựng lại với quy mô lớn hơn nhiều.",
    "Later generations changed the site. Lord Nguyễn Phúc Tần ordered repairs in 1665. In 1714 Lord Nguyễn Phúc Chu had the pagoda rebuilt on a much larger scale."
  ),
  name: pair(
    "Bạn cũng có thể nghe người Huế gọi nơi đây là chùa Linh Mụ. Theo Thanh Niên, tên gọi Linh Mụ được dùng từ năm 1862 dưới triều vua Tự Đức. Về sau, tên Thiên Mụ được dùng trở lại và cả hai cách gọi cùng lưu truyền.",
    "You may also hear people here say Linh Mụ. Thanh Niên dates that name to 1862, during the reign of Tự Đức. Thiên Mụ later came back into use, and both names have survived."
  ),
  names: pair(
    "Vậy nếu trong hành trình hôm nay bạn nghe nhắc đến một vị trụ trì chùa Linh Mụ, xin đừng vội tìm trên bản đồ một ngôi chùa khác. Đó vẫn là ngôi chùa trên đồi Hà Khê chúng ta đang đến thăm.",
    "So if you hear of an abbot of Linh Mụ later on our walk, there’s no need to search your map for another temple. It’s this very pagoda on Hà Khê Hill."
  ),
  pillars: pair(
    "Khi sẵn sàng đi lên, bạn hãy tìm bốn trụ biểu lớn phía trước chùa. Từ dưới đường, các bậc cấp dẫn lên sân. Mời bạn đi chậm, chú ý bước chân và nhường lối cho người đi lễ.",
    "When you’re ready to go up, look for the four large pillars in front of the pagoda. Steps lead from the road to the courtyard. Take your time, watch your footing and leave room for worshippers."
  ),
  court: pair(
    "Lên đến sân, bạn sẽ gặp tháp Phước Duyên. Lúc ấy hãy thử quay nhìn dòng sông một lần nữa. Từ trên cao, bạn có còn thấy hình dáng con rồng ngoảnh đầu của câu chuyện ban nãy không?",
    "In the courtyard you’ll find Phước Duyên Tower. Once you’re there, turn for one more look at the river. From higher up, can you still make out the dragon looking back from our story?"
  ),
});

const quiz: QuizQuestion[] = [
  question("place", "hill",
    pair("Chùa Thiên Mụ nằm trên đồi nào?", "Which hill is home to Thiên Mụ?"),
    [pair("Hà Khê", "Hà Khê"), pair("Vọng Cảnh", "Vọng Cảnh"), pair("Thiên An", "Thiên An"), pair("Ngự Bình", "Ngự Bình")],
    pair("Đồi Hà Khê nằm về phía Tây trung tâm Huế.", "Hà Khê lies west of central Huế.")),
  question("place", "bend",
    pair("Dòng sông uốn về phía nào khi ôm chân đồi?", "Where does the river bend as it rounds the hill?"),
    [pair("Nguyệt Biều", "Nguyệt Biều"), pair("Đông Ba", "Đông Ba"), pair("Thuận An", "Thuận An"), pair("Vỹ Dạ", "Vỹ Dạ")],
    pair("Khúc quanh hướng về Nguyệt Biều.", "The bend leads towards Nguyệt Biều.")),
  question("meaning", "dragon",
    pair("Truyền thuyết ví thế đất với hình ảnh nào?", "What does the land resemble in the legend?"),
    [pair("Rồng ngoảnh đầu", "A dragon looking back"), pair("Rùa đội bia", "A tortoise bearing a stele"), pair("Chim sải cánh", "A bird spreading its wings"), pair("Cá vượt sóng", "A fish leaping over waves")],
    pair("Đó là hình ảnh gợi ra từ dáng đồi bên sông.", "It’s an image suggested by the riverside hill.")),
  question("place", "figure",
    pair("Trong lời kể của dân địa phương, bà lão ngồi ở đâu?", "Where did local people say the woman sat?"),
    [pair("Trên gò", "On the hill"), pair("Trong thuyền", "In a boat"), pair("Trên tháp", "On the tower"), pair("Trong điện", "Inside the hall")],
    pair("Bóng áo đỏ gắn với gò đất bên sông.", "The figure in red belongs to the riverside hill.")),
  question("meaning", "wish",
    pair("Bà lão trong truyền thuyết muốn vị chúa làm gì?", "What does the woman in the legend ask a lord to do?"),
    [pair("Dựng chùa", "Build a pagoda"), pair("Đắp đê", "Build a dyke"), pair("Đào kênh", "Dig a canal"), pair("Lập chợ", "Start a market")],
    pair("Trong lời bà, dựng chùa là cách gìn giữ khí thiêng của đất.", "In her account the pagoda would safeguard the sacred character of the land.")),
  question("meaning", "legend",
    pair("Nên hiểu câu chuyện bà lão áo đỏ thế nào?", "How does the guide present the woman in red?"),
    [pair("Truyền thuyết về việc chọn đất", "A legend about choosing the site"), pair("Biên bản xây dựng", "A construction record"), pair("Lời khắc trên chuông", "A bell inscription"), pair("Ghi chép đo đạc", "A survey report")],
    pair("Chuyện kể giúp hình dung ý nghĩa của địa thế.", "The legend gives meaning to the landscape.")),
  question("history", "book",
    pair("Cuốn sách nào được dẫn cho mốc 1555?", "Which work does the article cite for 1555?"),
    [pair("Ô châu cận lục", "Ô châu cận lục"), pair("Hải ngoại kỷ sự", "Hải ngoại kỷ sự"), pair("Đại Nam nhất thống chí", "Đại Nam nhất thống chí"), pair("Đại Nam thực lục", "Đại Nam thực lục")],
    pair("Đó là sách của Dương Văn An.", "It was written by Dương Văn An.")),
  question("meaning", "silence",
    pair("Điều gì còn bỏ ngỏ về ngôi chùa trong sách năm 1555?", "What remains unknown about the temple in the 1555 account?"),
    [pair("Người dựng và thời điểm xây", "Its builder and construction date"), pair("Tác giả cuốn sách", "The author of the book"), pair("Tên cuốn sách", "The book’s title"), pair("Năm viết sách", "When the book was written")],
    pair("Năm viết sách không phải là năm dựng chùa.", "A book’s date is not the date of construction.")),
  question("history", "governor",
    pair("Việc nào diễn ra năm 1558?", "What happened in 1558?"),
    [pair("Nguyễn Hoàng vào trấn thủ Thuận Hóa", "Nguyễn Hoàng came to govern Thuận Hóa"), pair("Đúc chuông lớn", "The great bell was cast"), pair("Xây tháp", "The tower was built"), pair("Dựng bia", "The stele was erected")],
    pair("Ông đến sau mốc viết Ô châu cận lục ba năm.", "He arrived three years after the book was written.")),
  question("history", "build",
    pair("Mốc 1601 gắn với ai?", "Whose building project does 1601 mark?"),
    [pair("Nguyễn Hoàng", "Nguyễn Hoàng"), pair("Nguyễn Phúc Chu", "Nguyễn Phúc Chu"), pair("Thiệu Trị", "Thiệu Trị"), pair("Gia Long", "Gia Long")],
    pair("Nguyễn Hoàng cho dựng chùa mang tên Thiên Mụ.", "Nguyễn Hoàng commissioned the pagoda named Thiên Mụ.")),
  question("history", "repair",
    pair("Ai cho mở rộng quy mô chùa năm 1714?", "Who commissioned the larger rebuilding of 1714?"),
    [pair("Nguyễn Phúc Chu", "Nguyễn Phúc Chu"), pair("Nguyễn Phúc Tần", "Nguyễn Phúc Tần"), pair("Nguyễn Hoàng", "Nguyễn Hoàng"), pair("Minh Mạng", "Minh Mạng")],
    pair("Nguyễn Phúc Chu tiếp nối những lần xây sửa trước đó.", "Nguyễn Phúc Chu’s project followed earlier repairs.")),
  question("history", "name",
    pair("Tên Linh Mụ được bài báo gắn với triều vua nào?", "Which reign does the article associate with the name Linh Mụ?"),
    [pair("Tự Đức", "Tự Đức"), pair("Gia Long", "Gia Long"), pair("Thiệu Trị", "Thiệu Trị"), pair("Bảo Đại", "Bảo Đại")],
    pair("Bài viết ghi nhận tên Linh Mụ từ năm 1862.", "The article dates the name to 1862.")),
  question("meaning", "names",
    pair("Thiên Mụ và Linh Mụ có quan hệ thế nào?", "How are Thiên Mụ and Linh Mụ related?"),
    [pair("Hai tên của cùng một chùa", "Two names for one pagoda"), pair("Hai chùa đối diện", "Two facing temples"), pair("Tên sông và đồi", "A river and hill"), pair("Hai tên tháp", "Two tower names")],
    pair("Cả hai tên đều chỉ ngôi chùa trên đồi Hà Khê.", "Both refer to the same hilltop pagoda.")),
  question("place", "pillars",
    pair("Dấu mốc nào được nhắc ở phía trước chùa?", "Which landmark stands in front of the pagoda?"),
    [pair("Bốn trụ biểu", "Four large pillars"), pair("Hai tháp đôi", "Twin towers"), pair("Một cây cầu", "A bridge"), pair("Ba cổng đá", "Three stone gates")],
    pair("Các trụ biểu ở phía lối lên sân chùa.", "The pillars mark the approach to the courtyard.")),
  question("place", "court",
    pair("Công trình nào đón bạn ở sân chùa?", "What will you find in the courtyard at the next stop?"),
    [pair("Tháp Phước Duyên", "Phước Duyên Tower"), pair("Điện Thái Hòa", "Thái Hòa Palace"), pair("Ngọ Môn", "Ngọ Môn"), pair("Hiển Lâm Các", "Hiển Lâm Pavilion")],
    pair("Điểm dừng tiếp theo là tháp Phước Duyên.", "The tower is our next stop.")),
];

export const doiHaKhe: Stop = {
  id: "thien-mu-hue.doi-ha-khe",
  order: 1,
  name: pair("Đồi Hà Khê", "Hà Khê Hill"),
  summary: pair("Nhìn theo khúc quanh sông Hương để nghe chuyện bà lão áo đỏ và tìm dấu ngôi chùa trong sách xưa.", "Follow a bend in the Perfume River into the story of a woman in red and an early written account of the hill."),
  story,
  facts: [
    {
      label: pair("Khúc quanh", "The bend"),
      value: pair("Sông Hương mở rộng bên chân đồi rồi uốn về phía Nguyệt Biều.", "The Perfume River widens beside the hill and curves towards Nguyệt Biều."),
      sources: [legend],
    },
    {
      label: pair("Mốc 1601", "The year 1601"),
      value: pair("Nguyễn Hoàng cho dựng chùa Thiên Mụ năm 1601. Bà lão áo đỏ thuộc về truyền thuyết.", "Nguyễn Hoàng commissioned Thiên Mụ in 1601. The woman in red belongs to legend."),
      sources: [legend, sketch],
    },
    {
      label: pair("Một chùa, hai tên", "One pagoda, two names"),
      value: pair("Thiên Mụ còn được gọi là Linh Mụ.", "Thiên Mụ is also known as Linh Mụ."),
      sources: [grounds, legend],
    },
  ],
  suggestedQuestions: [
    pair("Sách nào nhắc đến chùa trước năm 1601?", "Which book mentions an earlier temple?"),
    pair("Vì sao có hình ảnh rồng ngoảnh đầu?", "Why does the story mention a dragon looking back?"),
    pair("Tên Linh Mụ có từ khi nào?", "When did the name Linh Mụ come into use?"),
  ],
  quiz,
  coords: { latitude: 16.45195, longitude: 107.5451 },
  coordsVerified: false,
  triggerRadiusM: 30,
  sources: [legend, grounds, sketch],
};
