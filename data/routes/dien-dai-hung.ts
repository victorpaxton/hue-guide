import type { QuizQuestion, Stop } from "@/types/heritage";

import { buildStory, pair } from "../story";
import { bell, guide, inscriptions, stele } from "../thien-mu-sources";

const { story, question } = buildStory("dien-dai-hung", {
  hall: pair(
    "Mời bạn dừng bên ngoài điện Đại Hùng, chính điện của chùa Thiên Mụ. Nếu đang có người hành lễ, bạn hãy chừa lối ra vào. Để hình dung quang cảnh quanh ngôi điện hơn ba trăm năm trước, chúng ta sẽ nghe một phần câu chuyện được khắc trên đá.",
    "Pause outside Đại Hùng Hall, the main hall of Thiên Mụ Pagoda. If people are worshipping, please keep the entrance clear. To picture the surroundings of this hall more than three centuries ago, we’ll turn to an account carved in stone."
  ),
  work: pair(
    "Năm 1714, chúa Nguyễn Phúc Chu cho trùng tu chùa trên quy mô lớn. Trong lời kể của chúa được Phan Hứa Thụy dẫn lại, điện Đại Hùng nằm trong một danh sách dài. Bên cạnh những ngôi điện còn có nhà thuyết pháp, lầu kinh, nhà ăn và nhà thiền.",
    "In 1714 Lord Nguyễn Phúc Chu undertook a major rebuilding of the pagoda. In his account, quoted by Phan Hứa Thụy, Đại Hùng Hall appears in a long list. Alongside the halls were a place for teaching, a scripture repository, a dining hall and a meditation hall."
  ),
  account: pair(
    "Bạn có thể thử xếp những tên gọi ấy theo từng việc trong một ngày: nghe giảng, đọc kinh, dùng bữa, ngồi thiền. Danh sách giúp ta hình dung sinh hoạt trong chùa ngày trước. Đừng dùng nó như bản đồ để tìm từng tòa nhà hôm nay, vì nhiều công trình trong lời kể đã không còn.",
    "Try grouping those names by the activities of a day: hearing a teaching, reading scripture, eating and meditating. The list gives us a glimpse of life here in the past. It won’t serve as a map for finding every building today, since many of those structures no longer stand."
  ),
  stone: pair(
    "Đến năm 1715, chúa cho dựng bia Ngự kiến Thiên Mụ tự. Theo Bảo tàng Cổ vật Cung đình Huế, bài ký và bài minh khắc trên bia gồm một nghìn hai trăm năm mươi chữ. Vậy là năm tu sửa và năm dựng bia cách nhau một năm.",
    "In 1715 the lord had the Ngự kiến Thiên Mụ tự stele erected. The Huế Museum of Royal Antiquities counts 1,250 characters in the account and commemorative verse carved on it. The date of the rebuilding and the date of the stele are a year apart."
  ),
  seal: pair(
    "Có một chi tiết bạn có thể tìm mà không cần đọc được chữ Hán. Đó là những hình con dấu. Riêng dấu Đại Việt quốc Nguyễn Chúa vĩnh trấn chi bảo xuất hiện hai lần. Một lần trên trán bia, tức phần trên cùng, một lần nữa ở cuối phần chữ trên thân bia.",
    "There’s a detail you can look for without reading Chinese characters: the shapes of seals. One particular seal, Đại Việt quốc Nguyễn Chúa vĩnh trấn chi bảo, appears twice. Once at the crown of the stele, and again at the end of the text on its body."
  ),
  layers: pair(
    "Hãy hình dung bạn vừa viết xong một văn bản trên giấy và đóng dấu lên phần chữ. Trên đá, người thợ phải dùng nét khắc để gợi cả hai lớp ấy. Bảo tàng đặc biệt lưu ý rằng dù hình con dấu chồng lên chữ, người đọc vẫn phân biệt được phần nào là dấu, phần nào là lời văn.",
    "Imagine finishing a document on paper and stamping a seal across the writing. In stone the carver had to suggest both layers with incised lines. The museum points out that even where a seal overlaps the writing, readers can still distinguish the seal from the text."
  ),
  end: pair(
    "Nếu bạn nhớ quả chuông lớn ở điểm dừng trước, hãy phân biệt hai mốc công nhận Bảo vật quốc gia. Chuông được công nhận năm 2013, còn tấm bia này vào tháng giêng năm 2020. Bây giờ, mời bạn đi tiếp về phía khu vườn.",
    "If you remember the great bell, keep the two national treasure designations separate. The bell was recognised in 2013, this stele in January 2020. Now let’s continue towards the garden."
  ),
});

const quiz: QuizQuestion[] = [
  question("place", "hall",
    pair("Đâu là chính điện của chùa Thiên Mụ?", "Which is Thiên Mụ’s main hall?"),
    [pair("Điện Đại Hùng", "Đại Hùng Hall"), pair("Đình Hương Nguyện", "Hương Nguyện Pavilion"), pair("Tháp Phước Duyên", "Phước Duyên Tower"), pair("Lầu chuông", "Bell tower")],
    pair("Điện Đại Hùng là chính điện của chùa Thiên Mụ.", "Đại Hùng is the main hall of Thiên Mụ Pagoda.")),
  question("history", "work",
    pair("Ai cho trùng tu chùa năm 1714?", "Who undertook the rebuilding in 1714?"),
    [pair("Nguyễn Phúc Chu", "Nguyễn Phúc Chu"), pair("Nguyễn Hoàng", "Nguyễn Hoàng"), pair("Thiệu Trị", "Thiệu Trị"), pair("Khải Định", "Khải Định")],
    pair("Điện Đại Hùng có tên trong lời Nguyễn Phúc Chu kể về đợt trùng tu năm 1714.", "Đại Hùng Hall appears in Nguyễn Phúc Chu’s account of the 1714 rebuilding.")),
  question("meaning", "account",
    pair("Vì sao không thể dùng danh sách ấy như sơ đồ chùa hiện nay?", "Why can’t the list serve as a present-day map?"),
    [pair("Nhiều công trình không còn", "Many buildings no longer stand"), pair("Chỉ có tên người", "It lists only people"), pair("Chỉ kể chuyện trên sông", "It describes only the river"), pair("Đó là danh sách các chùa khác", "It lists other pagodas")],
    pair("Danh sách mô tả chùa sau lần trùng tu xưa, không phải toàn bộ hiện trạng.", "The list describes an earlier rebuilding rather than today’s layout.")),
  question("history", "stone",
    pair("Bia được dựng năm nào?", "When was the stele erected?"),
    [pair("1715", "1715"), pair("1714", "1714"), pair("1710", "1710"), pair("1846", "1846")],
    pair("Nguyễn Phúc Chu cho dựng bia năm 1715, sau đợt trùng tu năm 1714.", "Nguyễn Phúc Chu had the stele erected in 1715 following the 1714 rebuilding.")),
  question("place", "seal",
    pair("Ngoài trán bia, dấu này còn xuất hiện ở đâu?", "Besides the crown, where else does this seal appear?"),
    [pair("Cuối minh văn", "At the end of the inscription"), pair("Giữa bệ bia", "In the centre of the base"), pair("Dưới bậc thềm", "Below the steps"), pair("Trên mái điện", "On the hall roof")],
    pair("Dấu truyền quốc xuất hiện trên trán bia và cuối minh văn.", "The dynastic seal appears at the crown and at the end of the inscription.")),
  question("meaning", "layers",
    pair("Cách khắc dấu chồng lên chữ gợi thao tác nào?", "What practice does the overlapping carving recall?"),
    [pair("Đóng dấu văn bản giấy", "Stamping a paper document"), pair("In tranh màu", "Printing a colour picture"), pair("Sao bản đồ", "Copying a map"), pair("Đánh số trang", "Numbering pages")],
    pair("Người thợ thể hiện trên đá cả lớp chữ và lớp dấu như trên văn bản giấy.", "The carver reproduced both text and seal on stone as on a paper document.")),
];

export const dienDaiHung: Stop = {
  id: "thien-mu-hue.dien-dai-hung",
  order: 4,
  name: pair("Điện Đại Hùng và bia Ngự kiến Thiên Mụ tự", "Đại Hùng Hall and the Ngự kiến Thiên Mụ tự Stele"),
  summary: pair("Từ điện Đại Hùng đến những dấu ấn khắc chồng lên chữ trên bia đá.", "From Đại Hùng Hall to seals carved over the lettering of a stone stele."),
  story,
  facts: [
    {
      label: pair("Điện Đại Hùng", "Đại Hùng Hall"),
      value: pair("Điện Đại Hùng có tên trong lời Nguyễn Phúc Chu kể về đợt trùng tu năm 1714.", "Đại Hùng Hall appears in Nguyễn Phúc Chu’s account of the 1714 rebuilding."),
      sources: [inscriptions],
    },
    {
      label: pair("Niên đại", "Date"),
      value: pair("Nguyễn Phúc Chu cho dựng bia năm 1715, sau đợt trùng tu năm 1714.", "Nguyễn Phúc Chu had the stele erected in 1715 following the 1714 rebuilding."),
      sources: [stele, inscriptions],
    },
    {
      label: pair("Dấu truyền quốc", "Dynastic seal"),
      value: pair("Dấu truyền quốc xuất hiện trên trán bia và cuối minh văn.", "The dynastic seal appears at the crown and at the end of the inscription."),
      sources: [stele],
    },
  ],
  suggestedQuestions: [
    pair("Đâu là chính điện của chùa Thiên Mụ?", "Which is Thiên Mụ’s main hall?"),
    pair("Vì sao không thể dùng danh sách ấy như sơ đồ chùa hiện nay?", "Why can’t the list serve as a present-day map?"),
    pair("Ngoài trán bia, dấu này còn xuất hiện ở đâu?", "Besides the crown, where else does this seal appear?"),
  ],
  quiz,
  coords: { latitude: 16.4536, longitude: 107.54466 },
  coordsVerified: false,
  triggerRadiusM: 25,
  sources: [stele, inscriptions, bell, guide],
};
