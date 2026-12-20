import type { QuizQuestion, Stop } from "@/types/heritage";

import { buildStory, cited, pair } from "../story";
import { inscriptions, temple } from "../thien-mu-sources";

const { story, storyCitations, question } = buildStory("doi-ha-khe", {
  hill: pair(
    "Chào bạn đến với chùa Thiên Mụ. Trước khi lên những bậc cấp, mời bạn dừng ở chân đồi Hà Khê. Hãy tìm đường cong của bờ sông Hương rồi nhìn lên nơi gò đất nhô cao. Nếu được dùng một hình ảnh để tả dáng đồi, bạn sẽ chọn gì?",
    "Welcome to Thiên Mụ Pagoda. Before climbing the steps, pause at the foot of Hà Khê Hill. Find the curve of the Perfume River and then look up to where the ground rises. If you could choose one image to describe the shape of the hill, what would it be?"
  ),
  text: cited(
    "Vua Thiệu Trị đã chọn một hình ảnh cho riêng mình khi viết bài văn bia tháp Phước Duyên năm 1846.[] Lát nữa, chúng ta sẽ đến chính ngọn tháp ấy.",
    "Emperor Thiệu Trị chose an image of his own for the inscription he wrote in 1846 for Phước Duyên Tower,[] the very tower we’re about to visit.",
    inscriptions
  ),
  dragon: cited(
    "Trong mắt vua Thiệu Trị, gò đất nhô lên giữa vùng bằng phẳng như đầu một con rồng đang ngoảnh lại, cúi xuống nếm nước sông Hương.[] Khi nhìn lại con dốc vừa rồi, bạn có thấy dáng rồng mà ông hình dung không?",
    "To Thiệu Trị, the rise above the plain looked like a dragon turning its head and dipping down to taste the water of the Perfume River.[] Look back at the slope you just passed and see if you can make out the dragon he imagined.",
    inscriptions
  ),
  water: pair(
    "Nếu nhìn theo lời văn bia, bạn sẽ hình dung trước đồi là dòng sông sâu, còn sau đồi là mặt hồ phẳng lặng. Dù không thấy cả hai từ chỗ đứng, bạn vẫn có thể hình dung ngọn đồi nằm giữa hai khoảng nước ấy.",
    "In the inscription, a deep river runs in front of the hill, while a lake lies still behind it. You may not see both from where you stand, but you can picture the hill between them."
  ),
  story: cited(
    "Cũng trên tấm bia ấy, nhà vua kể truyền thuyết Bà Trời hiện xuống, báo rằng một vị chân chúa sẽ đến dựng chùa để giữ long mạch.[] Tấm bia lưu lại cách nhà vua kể câu chuyện ấy, chứ không biến chuyện Bà Trời hiện xuống thành một sự kiện lịch sử.",
    "On the same stele, the emperor recounts the legend of the Heavenly Lady, who appears and foretells that a lord will build a pagoda here to protect the land’s dragon vein.[] The inscription preserves his telling of the legend, not evidence that the Heavenly Lady appeared.",
    inscriptions
  ),
  works: cited(
    "Mốc năm 1601 gắn với việc chúa Nguyễn Hoàng dựng chùa trên đồi Hà Khê. Minh Đức Triều Tâm Ảnh dùng chữ “làm lại” khi kể về việc này,[] nên ta có thể nhớ mốc ấy mà vẫn để ngỏ câu hỏi trên đồi đã có gì từ trước.",
    "The year 1601 marks Nguyễn Hoàng’s work on the pagoda. Minh Đức Triều Tâm Ảnh describes it as rebuilding,[] so we can remember the date without assuming that nothing stood on the hill before.",
    temple
  ),
});

const quiz: QuizQuestion[] = [
  question("place", "hill",
    pair("Chùa Thiên Mụ nằm trên đồi nào?", "Which hill is Thiên Mụ Pagoda on?"),
    [pair("Hà Khê", "Hà Khê"), pair("Vọng Cảnh", "Vọng Cảnh"), pair("Thiên An", "Thiên An"), pair("Dương Xuân", "Dương Xuân")],
    pair("Chùa Thiên Mụ nằm trên đồi Hà Khê bên sông Hương.", "Thiên Mụ Pagoda stands on Hà Khê Hill by the Perfume River.")),
  question("history", "text",
    pair("Ai viết bài bia tháp Phước Duyên năm 1846?", "Who wrote the tower inscription in 1846?"),
    [pair("Thiệu Trị", "Thiệu Trị"), pair("Nguyễn Hoàng", "Nguyễn Hoàng"), pair("Gia Long", "Gia Long"), pair("Khải Định", "Khải Định")],
    pair("Bài bia tháp Phước Duyên của vua Thiệu Trị được viết năm 1846.", "Thiệu Trị composed the Phước Duyên Tower inscription in 1846.")),
  question("meaning", "dragon",
    pair("Nhà vua ví gò đất với hình ảnh gì?", "What did the hill remind the emperor of?"),
    [pair("Đầu rồng ngoảnh lại", "A dragon turning its head"), pair("Cánh chim", "A bird’s wing"), pair("Thuyền buồm", "A sailing boat"), pair("Búp sen", "A lotus bud")],
    pair("Thiệu Trị ví gò đất với đầu rồng cúi xuống sông Hương.", "Thiệu Trị imagines a dragon’s head dipping towards the Perfume River.")),
  question("place", "water",
    pair("Trong lời vua, phía sau gò là gì?", "In the emperor’s account, what lies behind the rise?"),
    [pair("Mặt hồ", "A lake"), pair("Biển", "The sea"), pair("Thác nước", "A waterfall"), pair("Ghềnh đá", "Rapids")],
    pair("Bài bia tả dòng sông phía trước và mặt hồ phía sau.", "The inscription describes a river in front and a lake behind.")),
  question("meaning", "story",
    pair("Chi tiết nào thuộc về truyền thuyết?", "Which detail belongs to the legend?"),
    [pair("Bà Trời hiện xuống", "The Heavenly Lady appeared"), pair("Thiệu Trị viết văn bia", "Thiệu Trị wrote an inscription"), pair("Đồi mang tên Hà Khê", "The hill is named Hà Khê"), pair("Sông Hương chảy bên đồi", "The river flows by the hill")],
    pair("Văn bia kể lại truyền thuyết Bà Trời báo trước việc dựng chùa.", "The inscription retells the legend of the Heavenly Lady foretelling the building of a pagoda.")),
  question("history", "works",
    pair("Mốc 1601 gắn với vị chúa nào?", "Which lord is associated with the work in 1601?"),
    [pair("Nguyễn Hoàng", "Nguyễn Hoàng"), pair("Nguyễn Phúc Chu", "Nguyễn Phúc Chu"), pair("Nguyễn Phúc Tần", "Nguyễn Phúc Tần"), pair("Nguyễn Phúc Khoát", "Nguyễn Phúc Khoát")],
    pair("Năm 1601 gắn với việc dựng chùa của Nguyễn Hoàng trên đồi Hà Khê.", "The year 1601 marks Nguyễn Hoàng’s work on Hà Khê Hill.")),
];

export const doiHaKhe: Stop = {
  id: "thien-mu-hue.doi-ha-khe",
  order: 1,
  name: pair("Đồi Hà Khê", "Hà Khê Hill"),
  summary: pair("Nhìn đồi Hà Khê qua lời vua Thiệu Trị và nghe truyền thuyết Bà Trời.", "See Hà Khê Hill through Thiệu Trị’s words and hear the legend of the Heavenly Lady."),
  story,
  storyCitations,
  facts: [
    {
      label: pair("Văn bia", "Inscription"),
      value: pair("Bài bia tháp Phước Duyên của vua Thiệu Trị được viết năm 1846.", "Thiệu Trị composed the Phước Duyên Tower inscription in 1846."),
      sources: [inscriptions],
    },
    {
      label: pair("Hai mặt nước", "Two waters"),
      value: pair("Bài bia tả dòng sông phía trước và mặt hồ phía sau.", "The inscription describes a river in front and a lake behind."),
      sources: [inscriptions],
    },
    {
      label: pair("Năm 1601", "The year 1601"),
      value: pair("Năm 1601 gắn với việc dựng chùa của Nguyễn Hoàng trên đồi Hà Khê.", "The year 1601 marks Nguyễn Hoàng’s work on Hà Khê Hill."),
      sources: [temple, inscriptions],
    },
  ],
  suggestedQuestions: [
    pair("Chùa Thiên Mụ nằm trên đồi nào?", "Which hill is Thiên Mụ Pagoda on?"),
    pair("Nhà vua ví gò đất với hình ảnh gì?", "What did the hill remind the emperor of?"),
    pair("Chi tiết nào thuộc về truyền thuyết?", "Which detail belongs to the legend?"),
  ],
  quiz,
  coords: { latitude: 16.45195, longitude: 107.5451 },
  coordsVerified: false,
  triggerRadiusM: 30,
  sources: [inscriptions, temple],
};
