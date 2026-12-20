import type { QuizQuestion, Stop } from "@/types/heritage";

import { buildStory, pair } from "../story";
import { inscriptions, temple } from "../thien-mu-sources";

const { story, question } = buildStory("doi-ha-khe", {
  hill: pair(
    "Chào bạn đến với chùa Thiên Mụ. Trước khi lên những bậc cấp, mời bạn dừng ở chân đồi Hà Khê. Hãy tìm đường cong của bờ sông Hương rồi nhìn lên nơi gò đất nhô cao. Nếu được dùng một hình ảnh để tả dáng đồi, bạn sẽ chọn gì?",
    "Welcome to Thiên Mụ Pagoda. Before climbing the steps, pause at the foot of Hà Khê Hill. Find the curve of the Perfume River and then look up to where the ground rises. If you could choose one image to describe the shape of the hill, what would it be?"
  ),
  text: pair(
    "Một người từng trả lời câu hỏi ấy là vua Thiệu Trị. Trong bài khảo cứu về văn bia ở chùa, Phan Hứa Thụy dẫn lại lời vua viết năm 1846 trên bia tháp Phước Duyên. Chút nữa bạn sẽ đến chính ngọn tháp mang tên ấy.",
    "Emperor Thiệu Trị once answered that question. In a study of the pagoda’s inscriptions, Phan Hứa Thụy quotes the emperor’s text of 1846 for the Phước Duyên Tower stele. In a few minutes you’ll reach the tower itself."
  ),
  dragon: pair(
    "Trong mắt nhà vua, gò đất nhô lên giữa vùng bằng phẳng giống như đầu một con rồng ngoảnh lại. Hình ảnh ấy còn có cả chuyển động. Ông hình dung đầu rồng đang cúi xuống nếm nước sông Hương. Bạn thử nhìn lại đường dốc vừa rồi xem hình dung ấy có hợp với góc nhìn của mình không.",
    "To the emperor, the rise above the surrounding plain looked like the head of a dragon turning back. There’s movement in his description too. He imagines the dragon dipping its head to taste the water of the Perfume River. Look back at the slope. Does that image work from where you stand?"
  ),
  water: pair(
    "Bây giờ hãy thử xoay hướng nhìn theo lời văn bia. Phía trước là dòng sông sâu, phía sau là mặt hồ phẳng lặng. Có thể bạn không nhìn thấy cả hai từ một chỗ. Lời tả giúp ta hình dung cả phần cảnh vật khuất sau lưng đồi.",
    "Now turn with the description. In front is the deep river, behind the hill a still lake. You may not see both from one spot. The inscription helps you picture the part of the landscape hidden from view."
  ),
  story: pair(
    "Cũng trên tấm bia ấy, nhà vua kể lại truyền thuyết về Bà Trời. Theo chuyện kể, bà hiện xuống và báo rằng một vị chân chúa sẽ đến dựng chùa ở đây để giữ long mạch. Điều ta biết từ tấm bia là câu chuyện ấy đã được kể lại bằng lời của một vị vua. Còn việc bà hiện xuống thuộc về truyền thuyết.",
    "On the same stele the emperor recounts the legend of the Heavenly Lady. In the story she appears and foretells that a lord will build a pagoda here to protect the land’s dragon vein. The inscription tells us that an emperor retold this story. The appearance itself belongs to legend."
  ),
  works: pair(
    "Còn mốc năm 1601 mà bạn thường nghe khi nói đến chùa thì sao? Đó là năm gắn với công việc của chúa Nguyễn Hoàng trên đồi Hà Khê. Trong bài viết về chùa Linh Mụ, Minh Đức Triều Tâm Ảnh dùng chữ làm lại. Vì vậy ta có thể nhớ năm ấy mà vẫn để ngỏ câu hỏi trên đồi đã có gì từ trước.",
    "What about 1601, the date often associated with the pagoda? It marks Nguyễn Hoàng’s work on Hà Khê Hill. In his essay on Linh Mụ, Minh Đức Triều Tâm Ảnh describes this as rebuilding. So we can remember that date without assuming that nothing stood here before."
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
