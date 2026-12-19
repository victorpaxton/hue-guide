import type { QuizQuestion, Stop } from "@/types/heritage";

import { buildStory, pair } from "../story";
import { austin, gate, grounds, legend, sketch, treasures } from "../thien-mu-sources";

const { story, question } = buildStory("dien-dai-hung", {
  hall: pair(
    "Mời bạn dừng ở một khoảng cách vừa đủ để nhìn mái điện Đại Hùng. Đây là chính điện của chùa Thiên Mụ, nơi thờ Phật và cử hành các nghi lễ. Nếu đang có người hành lễ, bạn có thể đứng ngoài lắng nghe và chừa lối cho mọi người.",
    "Pause far enough back to take in the roof of Đại Hùng Hall. This is the main hall of Thiên Mụ, a place of Buddhist worship and ceremonies. If a service is taking place, you can listen from outside and keep the approach clear for others."
  ),
  walk: pair(
    "Hãy nhớ lại đoạn đường từ cổng tam quan vào đây. Qua cổng là khoảng sân rộng, có những hàng cây và vườn dẫn đến chính điện. Thử nhìn ngược ra phía sân một lát, rồi quay lại nhìn ngôi điện.",
    "Think back to the approach from the main gate. Beyond the gate, a broad courtyard with rows of trees and gardens leads to the hall. Look back across that open space for a moment, then turn towards the building again."
  ),
  roof: pair(
    "Để tả kiến trúc ngôi điện này, bài Góc ký họa của báo Thanh Niên dùng bốn tiếng, trùng thiềm điệp ốc. Nghe có vẻ khó nhớ. Ta hãy chia làm hai phần, bắt đầu với trùng thiềm. Hai tiếng ấy nói đến những lớp mái chồng lên nhau.",
    "Thanh Niên’s illustrated guide uses four Vietnamese words for the architecture: trùng thiềm điệp ốc. The phrase is easier to remember in two parts. Start with trùng thiềm. It describes layers of roofing set one above another."
  ),
  axis: pair(
    "Còn điệp ốc nói đến cách nối nhà trước với nhà sau theo cùng một trục. Muốn hình dung, bạn hãy tưởng tượng mình kẻ một đường từ giữa mặt tiền đi sâu vào trong điện. Chính theo hướng ấy mà hai phần của ngôi nhà tiếp nối nhau.",
    "Điệp ốc describes how the front and rear buildings join along one axis. Imagine drawing a line from the middle of the façade straight into the depth of the hall. The two sections follow one another along that line."
  ),
  statue: pair(
    "Trong điện có tượng Phật bằng đồng. Ở điểm dừng bên tháp, chúng ta đã gặp một hiện vật khác cũng bằng đồng, quả Đại Hồng Chung. Chút nữa ta sẽ quay lại với quả chuông ấy qua một câu chuyện về thời gian.",
    "Inside is a bronze Buddha image. At the tower we encountered another object in bronze, the great bell. In a moment we’ll come back to that bell as a way of measuring time."
  ),
  plaque: pair(
    "Còn một hiện vật khác trong điện mà bạn có thể tìm bằng mắt nếu đứng ở chỗ nhìn rõ. Đó là một tấm hoành phi, tức tấm biển ngang có chữ. Tấm hoành phi này làm bằng gỗ, sơn son thếp vàng.",
    "If you have a clear view, there’s another object to look for in the hall. It’s a hoành phi, a horizontal panel bearing an inscription. This one is made of wood, finished in red lacquer and gold leaf."
  ),
  dedication: pair(
    "Chúa Nguyễn Phúc Chu đề tặng tấm hoành phi vào năm 1714. Bạn có nhớ vị chúa này còn gắn với hiện vật nào ở gần tháp không? Đúng bốn năm trước đó, vào năm 1710, ông đã cho đúc Đại Hồng Chung.",
    "Lord Nguyễn Phúc Chu presented the inscribed plaque in 1714. Remember which object near the tower also connects us to him? Exactly four years earlier, in 1710, he had commissioned the casting of the great bell."
  ),
  rebuild: pair(
    "Năm 1714 còn là năm chúa Nguyễn Phúc Chu cho làm lại chùa với quy mô lớn hơn nhiều so với thời Nguyễn Hoàng. Nếu chỉ nhìn tấm biển gỗ, bạn có thể nhớ đến một món quà. Nhưng để biết về cả đợt xây dựng ấy, có một văn bản khác để tìm đọc.",
    "In 1714 Nguyễn Phúc Chu also had the pagoda rebuilt on a much larger scale than in Nguyễn Hoàng’s day. The wooden panel might make you think of a gift. For an account of the wider building project, we need a different document."
  ),
  stele: pair(
    "Văn bản ấy được khắc trên đá. Đó là bia Ngự kiến Thiên Mụ tự. Để tìm tấm bia này, bạn hãy nhớ khu vực phía cổng chùa, nơi có cả Đại Hồng Chung. Bạn không cần quay lại ngay, có thể dành phần này cho lúc đi ra.",
    "That document was carved in stone. It’s the stele known as Ngự kiến Thiên Mụ tự. To locate it, think back to the entrance area, where the great bell also stands. There’s no need to retrace your steps now. You can look for it on your way out."
  ),
  tortoise: pair(
    "Có một chi tiết giúp bạn nhận ra bia trước cả khi đọc được chữ. Hãy nhìn phần đỡ bên dưới. Theo mô tả của báo Dân trí, tấm bia cao khoảng hai mét sáu, đặt trên lưng một con rùa bằng đá cẩm thạch.",
    "There’s a way to recognise the stele before reading a single character. Look at what supports it. Dân trí describes a stone tablet about 2.6 metres tall resting on the back of a marble tortoise."
  ),
  record: pair(
    "Điều đáng chú ý là bia kể lại việc làm mới ngôi chùa. Bởi vậy, tuy hoành phi và bia cùng gắn với một vị chúa, chúng giúp ta trả lời hai câu hỏi khác nhau. Ai đã đề tặng tấm biển trong điện? Và chuyện xây lại ngôi chùa được ghi ở đâu?",
    "The inscription records the rebuilding of the pagoda. Although the plaque and the stele are linked to the same lord, they help us answer different questions. Who presented the panel in the hall? And where was the story of the rebuilding written down?"
  ),
  giaLong: pair(
    "Một thế kỷ sau lại có một lần dựng lại chùa. Theo Thanh Niên, năm 1815, vua Gia Long cho xây dựng trên các nền cũ từ thời chúa Nguyễn Phúc Chu. Trong những công trình được nhắc đến lần này có điện Đại Hùng.",
    "About a century later the pagoda was rebuilt again. Thanh Niên reports that in 1815 Emperor Gia Long used earlier foundations from Nguyễn Phúc Chu’s time. Đại Hùng Hall was among the buildings mentioned in that campaign."
  ),
  date: pair(
    "Như vậy, khi nhìn một món đồ có niên đại 1714 trong điện, ta biết tuổi của món đồ ấy. Còn muốn biết tuổi của ngôi điện, ta phải tìm hiểu thêm những lần xây lại và tu sửa về sau. Ngay ở đây, lịch sử của một tấm biển và lịch sử của căn nhà treo biển đã khác nhau.",
    "So when we see an object dated 1714 in the hall, we know the age of that object. To date the building, we also have to consider later rebuilding and repairs. Even here, the panel and the building that shelters it have different histories."
  ),
  bell: pair(
    "Có hai mốc gần đây hơn dành cho những ai muốn tra cứu. Trong danh sách Bảo vật quốc gia của Cục Di sản văn hóa, Đại Hồng Chung chùa Thiên Mụ được công nhận vào cuối năm 2013.",
    "There are two more recent dates worth knowing if you’d like to look up the objects. The national treasure register maintained by the Department of Cultural Heritage records the great bell of Thiên Mụ as recognised in late 2013."
  ),
  register: pair(
    "Cũng trong danh sách ấy, bia Ngự kiến Thiên Mụ tự được công nhận vào tháng giêng năm 2020. Khi đi ra, nếu bạn gặp lại con rùa đội bia, hãy thử nhớ xem trên lưng nó là câu chuyện của lần dựng chùa nào. Bây giờ, mời bạn tiếp tục đến khu vườn phía sau điện.",
    "The same register records the recognition of the Ngự kiến Thiên Mụ tự stele in January 2020. If you see the tortoise again on the way out, try to recall which rebuilding it carries on its back. For now, let’s continue to the garden behind the hall."
  ),
});

const quiz: QuizQuestion[] = [
  question("meaning", "hall",
    pair("Điện Đại Hùng giữ vai trò gì ở Thiên Mụ?", "What is the role of Đại Hùng Hall?"),
    [pair("Chính điện thờ Phật", "Main hall of Buddhist worship"), pair("Nhà giữ xe", "Car shelter"), pair("Nhà bia", "Stele pavilion"), pair("Nơi ở của tăng chúng", "Monastic living quarters")],
    pair("Đây là nơi thờ tự và cử hành nghi lễ.", "The hall is used for worship and ceremonies.")),
  question("place", "walk",
    pair("Không gian nào nối tam quan với chính điện?", "What lies between the main gate and the hall?"),
    [pair("Sân rộng có hàng cây", "A broad courtyard with trees"), pair("Bến đò", "A ferry landing"), pair("Cầu qua sông", "A river bridge"), pair("Đường hầm", "A tunnel")],
    pair("Đường vào điện đi qua khoảng sân vườn.", "The approach crosses the garden courtyard.")),
  question("meaning", "roof",
    pair("Trùng thiềm tả điều gì?", "What does trùng thiềm describe?"),
    [pair("Các lớp mái chồng lên nhau", "Overlapping roof levels"), pair("Hàng cây", "Rows of trees"), pair("Tượng thờ", "Devotional statues"), pair("Các bậc đá", "Stone steps")],
    pair("Phần đầu của tên gọi nói về mái.", "The first part of the term describes the roof.")),
  question("meaning", "axis",
    pair("Điệp ốc nói đến cách sắp xếp nào?", "What arrangement does điệp ốc describe?"),
    [pair("Nhà trước nối nhà sau cùng trục", "Front and back joined on one axis"), pair("Hai nhà đối diện qua sân", "Buildings facing across a courtyard"), pair("Nhà vây quanh hồ", "Buildings around a pond"), pair("Tháp đứng riêng", "A freestanding tower")],
    pair("Phần sau của cụm từ nói đến chiều sâu của công trình.", "The second part describes the layout in depth.")),
  question("place", "statue",
    pair("Tượng Phật trong điện được nhắc đến làm bằng gì?", "What is the Buddha image described here made of?"),
    [pair("Đồng", "Bronze"), pair("Gỗ", "Wood"), pair("Đá", "Stone"), pair("Gốm", "Ceramic")],
    pair("Đồng cũng là vật liệu của Đại Hồng Chung.", "The great bell is also bronze.")),
  question("place", "plaque",
    pair("Tấm biển ngang trong điện có bề mặt thế nào?", "What finish does the horizontal panel have?"),
    [pair("Sơn son thếp vàng", "Red lacquer and gold leaf"), pair("Men lam", "Blue glaze"), pair("Đá chạm", "Carved stone"), pair("Đồng đánh bóng", "Polished bronze")],
    pair("Đó là một tấm hoành phi bằng gỗ sơn son thếp vàng.", "The plaque is lacquered and gilded wood.")),
  question("history", "dedication",
    pair("Việc nào có trước khi chúa đề tặng hoành phi bốn năm?", "What came four years before the plaque was presented?"),
    [pair("Đúc Đại Hồng Chung", "Casting the great bell"), pair("Dựng tháp Phước Duyên", "Building the tower"), pair("Xây đình Hương Nguyện", "Building Hương Nguyện Pavilion"), pair("Dựng lại chùa thời Gia Long", "Gia Long’s rebuilding")],
    pair("Chuông đúc năm 1710, hoành phi đề tặng năm 1714.", "The bell dates to 1710 and the plaque to 1714.")),
  question("history", "rebuild",
    pair("Ngoài tặng hoành phi, Nguyễn Phúc Chu còn làm gì năm 1714?", "What else did Nguyễn Phúc Chu do in 1714?"),
    [pair("Cho xây lại chùa lớn hơn", "Commissioned a larger pagoda"), pair("Đổi tên thành Linh Mụ", "Renamed it Linh Mụ"), pair("Xây tháp bảy tầng", "Built the seven-storey tower"), pair("Đưa xe về chùa", "Brought the car here")],
    pair("Tấm hoành phi và đợt xây dựng cùng gắn với năm 1714.", "The plaque and the building campaign share a date.")),
  question("place", "stele",
    pair("Nên tìm bia Ngự kiến Thiên Mụ tự ở khu vực nào?", "Where should you look for the Ngự kiến Thiên Mụ tự stele?"),
    [pair("Phía cổng chùa", "Near the entrance"), pair("Trong gian giữ xe", "Inside the car shelter"), pair("Trên đỉnh tháp", "On top of the tower"), pair("Dưới bến sông", "At the river landing")],
    pair("Bia và chuông lớn đều được giới thiệu ở khu vực cổng.", "Both stele and bell are associated with the entrance area.")),
  question("place", "tortoise",
    pair("Hình tượng nào đỡ tấm bia?", "What supports the stele?"),
    [pair("Rùa đá", "A stone tortoise"), pair("Rồng đồng", "A bronze dragon"), pair("Voi gỗ", "A wooden elephant"), pair("Sư tử gốm", "A ceramic lion")],
    pair("Tấm bia đặt trên lưng rùa bằng đá cẩm thạch.", "The tablet rests on a marble tortoise.")),
  question("meaning", "record",
    pair("Điều gì khiến văn bia hữu ích khi tìm hiểu lịch sử kiến trúc chùa?", "Why is the inscription useful for architectural history?"),
    [pair("Ghi lại việc xây lại chùa", "It records the rebuilding"), pair("Ghi lịch lễ hôm nay", "It gives today’s service times"), pair("Chỉ ghi chiều cao tháp", "It only lists the tower height"), pair("Ghi tên khách hành hương", "It lists visitors")],
    pair("Văn bia là lời kể trên đá về đợt xây dựng.", "The stone text records the building project.")),
  question("history", "giaLong",
    pair("Vị vua nào cho dựng lại chùa trên nền cũ năm 1815?", "Who ordered rebuilding on earlier foundations in 1815?"),
    [pair("Gia Long", "Gia Long"), pair("Thiệu Trị", "Thiệu Trị"), pair("Minh Mạng", "Minh Mạng"), pair("Tự Đức", "Tự Đức")],
    pair("Gia Long cho xây trên nền có từ thời Nguyễn Phúc Chu.", "Gia Long reused foundations from Nguyễn Phúc Chu’s time.")),
  question("meaning", "date",
    pair("Vì sao không thể lấy năm trên hoành phi để định tuổi toàn bộ điện?", "Why can’t the plaque alone date the entire hall?"),
    [pair("Công trình còn được xây sửa về sau", "The building underwent later work"), pair("Biển không có chữ", "The panel is blank"), pair("Điện chưa từng sửa", "The hall never changed"), pair("Tấm biển là ảnh chụp", "The plaque is a photo")],
    pair("Niên đại hiện vật không tự động là niên đại kiến trúc.", "An object and its surroundings may date from different periods.")),
  question("history", "bell",
    pair("Hiện vật nào được công nhận là Bảo vật quốc gia năm 2013?", "Which object was recognised as a national treasure in 2013?"),
    [pair("Đại Hồng Chung", "The great bell"), pair("Hoành phi", "The plaque"), pair("Bia Ngự kiến Thiên Mụ tự", "The stele"), pair("Chiếc Austin", "The Austin")],
    pair("Năm 2013 là mốc ghi nhận của chuông.", "The bell’s recognition dates to 2013.")),
  question("history", "register",
    pair("Tháng giêng năm 2020 gắn với việc gì?", "What happened in January 2020?"),
    [pair("Bia được công nhận là Bảo vật quốc gia", "The stele gained national treasure status"), pair("Bia được khắc", "The stele was carved"), pair("Chuông được đúc", "The bell was cast"), pair("Điện được dựng lần đầu", "The hall was first built")],
    pair("Đây là mốc công nhận, không phải năm tạo tác.", "The date marks recognition, not creation.")),
];

export const dienDaiHung: Stop = {
  id: "thien-mu-hue.dien-dai-hung",
  order: 4,
  name: pair("Điện Đại Hùng và bia Ngự kiến Thiên Mụ tự", "Đại Hùng Hall and the Ngự kiến Thiên Mụ tự Stele"),
  summary: pair("Lần theo dấu chúa Nguyễn Phúc Chu trên tấm hoành phi gỗ và văn bia đá ghi chuyện dựng chùa.", "Trace Nguyễn Phúc Chu’s work through a wooden plaque and a stone record of rebuilding."),
  story,
  facts: [
    {
      label: pair("Hoành phi năm 1714", "The 1714 plaque"),
      value: pair("Chúa Nguyễn Phúc Chu đề tặng hoành phi gỗ sơn son thếp vàng năm 1714.", "Nguyễn Phúc Chu presented the gilded red lacquer plaque in 1714."),
      sources: [sketch],
    },
    {
      label: pair("Bia trên lưng rùa", "A stele on a tortoise"),
      value: pair("Văn bia ghi lại việc xây dựng lại chùa. Tấm bia đặt trên lưng rùa đá.", "The tablet on a stone tortoise records the rebuilding of the pagoda."),
      sources: [legend, gate],
    },
    {
      label: pair("Hai bảo vật", "Two national treasures"),
      value: pair("Đại Hồng Chung được công nhận năm 2013, bia Ngự kiến Thiên Mụ tự năm 2020.", "The great bell was recognised in 2013 and the Ngự kiến Thiên Mụ tự stele in 2020."),
      sources: [treasures],
    },
  ],
  suggestedQuestions: [
    pair("Trùng thiềm điệp ốc nghĩa là gì?", "What does trùng thiềm điệp ốc mean?"),
    pair("Chúa Nguyễn Phúc Chu để lại dấu tích gì?", "What traces of Nguyễn Phúc Chu remain?"),
    pair("Bia đá kể chuyện gì?", "What does the stele record?"),
  ],
  quiz,
  coords: { latitude: 16.4536, longitude: 107.54466 },
  coordsVerified: false,
  triggerRadiusM: 25,
  sources: [treasures, sketch, legend, gate, grounds, austin],
};
