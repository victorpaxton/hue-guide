import type { QuizQuestion, Stop } from "@/types/heritage";

import { buildStory, pair } from "../story";
import { bell, conservation, gate, grounds, legend, sketch, treasures } from "../thien-mu-sources";

const { story, question } = buildStory("thap-phuoc-duyen", {
  base: pair(
    "Từ sân chùa, bạn hãy chọn một chỗ có thể nhìn tháp Phước Duyên từ chân lên đến ngọn. Nếu muốn phác họa tòa tháp này thật nhanh, bạn sẽ đặt nét bút đầu tiên ở đâu? Tôi muốn bắt đầu từ một góc ở chân tháp. Từ góc ấy, hãy nhìn xem hai mặt tường gặp nhau thế nào.",
    "Choose a spot in the courtyard where you can see Phước Duyên Tower from base to tip. If you were sketching it quickly, where would your first line go? I’d start at a corner near the base. Look at how the two faces of the wall meet there."
  ),
  plan: pair(
    "Nếu có thể nhìn thẳng từ trên xuống, bạn sẽ thấy một hình bát giác, tức là hình có tám cạnh. Từ vị trí đứng dưới sân, bạn chỉ cần nhìn vài mặt liền nhau rồi thử hình dung những mặt còn khuất phía sau.",
    "Seen directly from above, the tower would give you an octagon, a shape with eight sides. From ground level, look at a few adjoining faces and imagine how the hidden ones continue around the back."
  ),
  roofs: pair(
    "Bây giờ hãy đưa mắt lên cao. Mỗi tầng có một mái nhỏ chìa ra. Thay vì cố phân biệt từng khoảng tường, bạn hãy thử đếm theo những đường mái. Từ dưới lên trên có bảy tầng, tất cả cao khoảng hai mươi mốt mét.",
    "Now let your eyes travel upwards. A small roof projects from each storey. Rather than separating out the wall sections, try counting the rooflines. There are seven storeys in all, rising to about twenty-one metres."
  ),
  taper: pair(
    "Khi vẽ đường bao của tháp, nếu bạn kéo hai nét thẳng song song từ dưới lên thì có điều gì chưa đúng? Hãy so bề ngang tầng dưới cùng với tầng trên cùng. Các tầng nhỏ dần khi lên cao.",
    "If you drew the outline with two parallel lines all the way up, what would look wrong? Compare the width at the bottom with the top. Each level gets smaller as the tower rises."
  ),
  stairs: pair(
    "Có một nét bạn sẽ không vẽ được nếu chỉ nhìn mặt ngoài. Bên trong tháp có cầu thang xoắn ốc dẫn lên tầng cao nhất. Bạn cứ ở dưới sân, thử hình dung đường thang xoay bên trong tám mặt tường ấy.",
    "One line won’t show up in a sketch of the outside. Inside, a spiral staircase winds up to the highest storey. Stay here in the courtyard and picture that turning line inside the eight walls."
  ),
  worship: pair(
    "Và nếu chỉ vẽ hình dáng bên ngoài, còn một điều quan trọng nữa ta chưa kể được. Mỗi tầng đều thờ tượng Phật. Bảy tầng vừa đếm cũng là bảy không gian thờ trong cùng một tòa tháp.",
    "An outline would also miss something important about the purpose of the building. Each level houses a Buddha image for worship. The seven storeys we just counted are also seven devotional spaces within a single tower."
  ),
  idea: pair(
    "Chúng ta đã nghe về chùa từ thời chúa Nguyễn Hoàng, nhưng phải hơn hai thế kỷ sau mới có tòa tháp này. Theo một bài khảo cứu trên Thanh Niên, vua Minh Mạng đã có ý định xây tháp nhưng mất khi chưa kịp thực hiện.",
    "We heard about the pagoda in Nguyễn Hoàng’s time, but this tower came more than two centuries later. An article in Thanh Niên traces the idea of building it to Emperor Minh Mạng, who died before he could carry it out."
  ),
  build: pair(
    "Đến năm 1844, vua Thiệu Trị cho dựng tháp Phước Duyên. Cũng trong năm ấy, nhà vua cho dựng đình Hương Nguyện. Bài Góc ký họa trên Thanh Niên cho biết đình nay chỉ còn phần nền và móng.",
    "In 1844 Emperor Thiệu Trị commissioned Phước Duyên Tower. He also commissioned Hương Nguyện Pavilion that year. Thanh Niên’s illustrated column reports that only the base and foundations of the pavilion remain."
  ),
  occasion: pair(
    "Báo Giáo dục và Thời đại cho biết dịp xây tháp là lễ mừng thọ tám mươi tuổi của Thuận Thiên Cao Hoàng hậu. Bà là bà nội của vua Thiệu Trị. Như vậy, đằng sau mốc 1844 còn có một dịp mừng thọ trong hoàng gia.",
    "Giáo dục và Thời đại connects the building of the tower with the eightieth birthday celebration of Empress Thuận Thiên. She was Thiệu Trị’s grandmother. Behind the date 1844 there’s also a family celebration at court."
  ),
  bell: pair(
    "Bây giờ, hãy tìm một mái nhà nhỏ hơn ở gần tháp. Lần này, hình bạn cần tìm là lục giác, sáu cạnh chứ không phải tám. Trong tòa nhà ấy là quả chuông lớn của chùa, Đại Hồng Chung.",
    "Now look for a smaller structure near the tower. This time the shape to look for is a hexagon, six sides rather than eight. It shelters the pagoda’s great bell, the Đại Hồng Chung."
  ),
  cast: pair(
    "Nếu phải đoán giữa chuông và tháp, bạn nghĩ công trình nào có trước? Quả chuông được đúc năm 1710, thời chúa Nguyễn Phúc Chu. Khi tháp được dựng năm 1844, chuông đã có hơn một trăm ba mươi năm.",
    "Which would you guess came first, the bell or the tower? The bell was cast in 1710 under Lord Nguyễn Phúc Chu. By the time the tower went up in 1844, the bell was more than a hundred and thirty years old."
  ),
  wishes: pair(
    "Bạn không cần chạm vào chuông. Nếu nhìn rõ phần thân, hãy tìm những mảng hoa văn xen với chữ. Theo bài giới thiệu của VTC News, hình ảnh và chữ trên chuông gửi gắm mong ước mưa thuận gió hòa, đất nước thái bình và người dân được yên ổn.",
    "There’s no need to touch the bell. If you can see its surface clearly, look for the decoration among the inscriptions. VTC News reads the images and writing as wishes for favourable weather, a peaceful country and security for its people."
  ),
  preservation: pair(
    "Năm 2013, Đại Hồng Chung được công nhận là Bảo vật quốc gia. Còn để gìn giữ dáng tháp bên cạnh, ngành văn hóa từng phải xử lý cả nguy cơ lún và nghiêng, như Báo Điện tử Chính phủ ghi nhận năm 2005.",
    "In 2013 the great bell was recognised as a national treasure. Keeping the neighbouring tower upright has also taken work. A government report in 2005 noted measures to counter sinking and leaning."
  ),
  contrast: pair(
    "Có một điều thú vị về hai công trình đứng gần nhau này. Nhìn từ xa, bảy đường mái đã giúp ta nhận ra tháp. Còn với chuông, đến gần hơn một chút, ta mới có cơ hội đọc được những ước nguyện trên bề mặt. Một bên mời bạn nhìn dáng, một bên mời bạn nhìn chữ.",
    "There’s a difference in how we look at these neighbours. From a distance the seven rooflines already identify the tower. With the bell, a closer look gives us a chance to read the wishes on its surface. One invites us to follow an outline, the other to look for words."
  ),
  painting: pair(
    "Trước khi rời sân, hãy nhìn về cổng tam quan sau tháp. Trong đợt tu bổ từ năm 2003 đến năm 2006, những người thợ bóc dần các lớp vôi trên tầng hai của cổng và phát hiện bức tranh một con rồng lớn giữa mây.",
    "Before leaving the courtyard, look towards the main gate behind the tower. During restoration between 2003 and 2006, workers removing layers of limewash on the gate’s upper floor uncovered a painting of a large dragon among clouds."
  ),
  cover: pair(
    "Nếu bạn không thấy con rồng ấy, cũng đừng ngạc nhiên. Theo tiến sĩ Phan Thanh Hải trả lời báo Dân trí, hội đồng trùng tu đã hỏi ý kiến nhà chùa. Bức tranh được phục chế rồi lại che kín theo nguyện vọng của các thầy. Có những thứ được gìn giữ ngay cả khi người đến thăm không nhìn thấy.",
    "Don’t be surprised if you can’t see the dragon. As Phan Thanh Hải told Dân trí, the restoration council consulted the monastic community. The painting was restored and then covered again at the monks’ request. What’s preserved here isn’t always on view."
  ),
  close: pair(
    "Ở điểm tiếp theo, chúng ta sẽ nhìn một hiện vật của thế kỷ hai mươi, chiếc xe từng chở Hòa thượng Thích Quảng Đức.",
    "At our next stop we’ll look at a twentieth-century object, the car that carried the monk Thích Quảng Đức."
  ),
});

const quiz: QuizQuestion[] = [
  question("place", "base",
    pair("Từ sân chùa, ta đang quan sát công trình nào?", "Which structure are we sketching from the courtyard?"),
    [pair("Tháp Phước Duyên", "Phước Duyên Tower"), pair("Điện Đại Hùng", "Đại Hùng Hall"), pair("Nhà chuông", "Bell pavilion"), pair("Tam quan", "Main gate")],
    pair("Nét vẽ đầu tiên bắt đầu ở chân tháp.", "Our sketch begins at the foot of the tower.")),
  question("place", "plan",
    pair("Mặt bằng tháp có hình gì?", "What shape is the tower’s plan?"),
    [pair("Bát giác", "Octagon"), pair("Lục giác", "Hexagon"), pair("Vuông", "Square"), pair("Tròn", "Circle")],
    pair("Bát giác là hình có tám cạnh.", "An octagon has eight sides.")),
  question("place", "roofs",
    pair("Đếm theo đường mái, tháp có mấy tầng?", "How many storeys do the rooflines mark?"),
    [pair("7", "7"), pair("8", "8"), pair("6", "6"), pair("9", "9")],
    pair("Bảy tầng tạo nên chiều cao khoảng hai mươi mốt mét.", "Seven storeys rise about twenty-one metres.")),
  question("meaning", "taper",
    pair("Vì sao hai đường song song không tả đúng dáng tháp?", "Why wouldn’t parallel lines capture the outline?"),
    [pair("Các tầng nhỏ dần lên trên", "The levels narrow upwards"), pair("Đỉnh rộng hơn chân", "The top is wider"), pair("Tháp nằm ngang", "The tower lies flat"), pair("Mọi tầng rộng bằng nhau", "Every level is equally wide")],
    pair("Bề ngang giảm dần theo chiều cao.", "The width decreases with height.")),
  question("place", "stairs",
    pair("Cầu thang bên trong tháp có dạng gì?", "What kind of staircase is inside?"),
    [pair("Xoắn ốc", "Spiral"), pair("Một vế thẳng", "Single straight flight"), pair("Hai nhánh đối xứng", "Two symmetrical flights"), pair("Thang dây", "Rope ladder")],
    pair("Đường thang xoắn dẫn lên tầng trên cùng.", "The staircase spirals up to the top.")),
  question("meaning", "worship",
    pair("Điểm chung của cả bảy tầng là gì?", "What do all seven levels have in common?"),
    [pair("Đều thờ tượng Phật", "Each houses a Buddha image"), pair("Đều treo chuông", "Each holds a bell"), pair("Đều có bia đá", "Each holds a stele"), pair("Đều là phòng đọc", "Each is a reading room")],
    pair("Các tầng đều có chức năng thờ tự.", "Each level has an image for worship.")),
  question("history", "idea",
    pair("Bài khảo cứu gắn ý tưởng xây tháp với ai?", "Whom does the article credit with the idea for the tower?"),
    [pair("Minh Mạng", "Minh Mạng"), pair("Tự Đức", "Tự Đức"), pair("Gia Long", "Gia Long"), pair("Bảo Đại", "Bảo Đại")],
    pair("Theo bài viết, Minh Mạng chưa kịp thực hiện ý định ấy.", "The article says Minh Mạng did not live to carry out the idea.")),
  question("history", "build",
    pair("Ai cho dựng tháp năm 1844?", "Who commissioned the tower in 1844?"),
    [pair("Thiệu Trị", "Thiệu Trị"), pair("Minh Mạng", "Minh Mạng"), pair("Nguyễn Hoàng", "Nguyễn Hoàng"), pair("Khải Định", "Khải Định")],
    pair("Thiệu Trị là người cho xây tháp.", "The tower was built on Thiệu Trị’s orders.")),
  question("history", "occasion",
    pair("Lễ mừng thọ được nhắc đến dành cho ai?", "Whose birthday celebration is linked to the tower?"),
    [pair("Bà nội vua Thiệu Trị", "Thiệu Trị’s grandmother"), pair("Vua Thiệu Trị", "Thiệu Trị"), pair("Vua Gia Long", "Gia Long"), pair("Vua Minh Mạng", "Minh Mạng")],
    pair("Hoàng hậu Thuận Thiên là bà nội nhà vua.", "Empress Thuận Thiên was the emperor’s grandmother.")),
  question("place", "bell",
    pair("Nhà lục giác gần tháp che chở hiện vật nào?", "What does the hexagonal pavilion shelter?"),
    [pair("Đại Hồng Chung", "The great bell"), pair("Một chiếc xe", "A car"), pair("Một bức hoành phi", "A plaque"), pair("Một cầu thang", "A staircase")],
    pair("Nhà chuông có sáu cạnh, tháp có tám cạnh.", "The bell pavilion has six sides and the tower eight.")),
  question("history", "cast",
    pair("Hiện vật nào có trước tháp hơn một thế kỷ?", "Which object predates the tower by over a century?"),
    [pair("Chuông năm 1710", "The bell of 1710"), pair("Đình Hương Nguyện", "Hương Nguyện Pavilion"), pair("Ảnh năm 1927", "A 1927 photograph"), pair("Chiếc Austin", "The Austin")],
    pair("Năm đúc chuông sớm hơn năm dựng tháp 134 năm.", "The bell predates the tower by 134 years.")),
  question("meaning", "wishes",
    pair("Những hình và chữ trên chuông gửi gắm điều gì?", "What wishes do the images and writing express?"),
    [pair("Mưa thuận gió hòa, dân yên ổn", "Good weather and peace for people"), pair("Mở thêm đường", "More roads"), pair("Xây tháp cao hơn", "A taller tower"), pair("Mở rộng bến đò", "A larger landing")],
    pair("Ước nguyện gắn với cuộc sống của người dân.", "The wishes concern people’s daily lives.")),
  question("meaning", "contrast",
    pair("Chi tiết nào trên chuông giúp tìm hiểu ước nguyện xưa?", "What on the bell helps us understand those wishes?"),
    [pair("Chữ và hoa văn", "Writing and decoration"), pair("Số mái nhà", "Number of roofs"), pair("Số bậc thang", "Number of steps"), pair("Hình dáng nhà chuông", "Pavilion shape")],
    pair("Nội dung nằm ngay trên thân chuông.", "The message is on the bell itself.")),
  question("history", "painting",
    pair("Thợ tu bổ tìm thấy gì dưới các lớp vôi?", "What did restorers find beneath the limewash?"),
    [pair("Tranh rồng giữa mây", "A dragon among clouds"), pair("Bản đồ Huế", "A map of Huế"), pair("Bài thơ trên đá", "A poem on stone"), pair("Ảnh tháp", "A tower photograph")],
    pair("Bức họa ở tầng trên cổng tam quan.", "The painting was on the gate’s upper floor.")),
  question("meaning", "cover",
    pair("Vì sao sau phục chế tranh lại được che?", "Why was the restored painting covered again?"),
    [pair("Theo nguyện vọng nhà chùa", "At the monks’ request"), pair("Vì tranh chưa được tìm ra", "It was never found"), pair("Vì cổng bị dỡ", "The gate was removed"), pair("Để thay bằng ảnh", "To replace it with a photo")],
    pair("Hội đồng trùng tu tôn trọng ý kiến nhà chùa.", "The restorers respected the community’s wishes.")),
];

export const thapPhuocDuyen: Stop = {
  id: "thien-mu-hue.thap-phuoc-duyen",
  order: 2,
  name: pair("Tháp Phước Duyên", "Phước Duyên Tower"),
  summary: pair("Đếm mái tháp, tìm nhà chuông và khám phá bức tranh từng được che kín trên cổng tam quan.", "Count the roofs, find the bell pavilion and discover a painting once concealed at the gate."),
  story,
  facts: [
    {
      label: pair("Tám cạnh, bảy tầng", "Eight sides, seven levels"),
      value: pair("Tháp bát giác cao khoảng 21 mét, gồm bảy tầng thu nhỏ dần.", "The octagonal tower rises about 21 metres through seven narrowing levels."),
      sources: [sketch],
    },
    {
      label: pair("Chuông có trước tháp", "The bell came first"),
      value: pair("Đại Hồng Chung được đúc năm 1710, tháp dựng năm 1844.", "The great bell was cast in 1710 and the tower built in 1844."),
      sources: [bell, sketch],
    },
    {
      label: pair("Bức tranh dưới lớp vôi", "Beneath the limewash"),
      value: pair("Tranh rồng trên tam quan được phục chế rồi che lại theo nguyện vọng nhà chùa.", "The gate’s dragon painting was restored and covered again at the monks’ request."),
      sources: [gate],
    },
  ],
  suggestedQuestions: [
    pair("Tháp được dựng nhân dịp nào?", "What occasion prompted the tower’s construction?"),
    pair("Trên thân chuông có những gì?", "What is on the bell’s surface?"),
    pair("Vì sao bức tranh rồng được che lại?", "Why was the dragon painting covered again?"),
  ],
  quiz,
  coords: { latitude: 16.45239, longitude: 107.54503 },
  coordsVerified: false,
  triggerRadiusM: 30,
  sources: [sketch, grounds, bell, gate, legend, conservation, treasures],
};
