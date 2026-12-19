import type { QuizQuestion, Stop } from "@/types/heritage";

import { archives, city } from "../dai-noi-sources";
import { buildStory, pair } from "../story";

const { story, question } = buildStory("dien-thai-hoa", {
  opening: pair(
    "Từ sân Đại Triều Nghi, bạn vừa nhìn về phía điện Thái Hòa theo hướng các quan đứng chầu ngày trước. Bây giờ, mời bạn nhìn cao hơn một chút, lên những lớp mái của ngôi điện. Nếu chỉ nhìn từ phía trước, bạn có đoán được phía sau mặt tiền này là mấy ngôi nhà không?",
    "From the Great Court of Ceremonies, you’ve just looked towards Thái Hòa Palace the way officials once did at a grand audience. Now raise your eyes a little, towards the tiers of the roof. Looking at the palace from the front, can you tell how many buildings stand behind this façade?"
  ),
  halls: pair(
    "Thực ra, có hai ngôi nhà nối liền nhau. Nhà phía trước gọi là tiền điện, có bảy gian và hai chái. Nhà chính nằm ở phía sau, gọi là chính điện, có năm gian và hai chái. Nếu có thể quan sát từ bên hông, bạn hãy thử lần theo đường mái từ trước ra sau để nhận ra hai phần ấy.",
    "There are actually two buildings joined together. The front hall, or tiền điện, has seven bays and two side wings. Behind it is the main hall, the chính điện, with five bays and two side wings. If you have a view from the side, try following the roofline from front to back to pick out the two halls."
  ),
  vault: pair(
    "Chỗ nối giữa hai nhà là một chi tiết rất thú vị. Phía trên là máng hứng nước mưa. Ngay bên dưới, những người thợ làm một khoảng trần cong, thường gọi là trần vòm mai cua.",
    "Where the two halls meet, there’s a detail worth looking for. Beneath the rain gutter, the builders made a curved ceiling. Its shape gives it the name trần vòm mai cua, a crab-shell vault."
  ),
  continuity: pair(
    "Nhờ cách nối bằng trần cong ấy, dù bên ngoài có hai nếp nhà, bên trong vẫn là một không gian rộng và liền mạch.",
    "The vault joins the two halls so that, inside, you experience one broad, continuous space."
  ),
  style: pair(
    "Trong những tài liệu giới thiệu kiến trúc Huế, bạn sẽ gặp cụm từ “trùng thiềm điệp ốc”. Nghe có vẻ khó nhớ, nhưng bạn vừa thấy một ví dụ ngay trước mắt: những lớp mái chồng lên nhau, những nếp nhà nối liền nhau.",
    "You may come across the expression trùng thiềm điệp ốc in descriptions of architecture in Huế. It’s easier to remember when you have an example right in front of you: overlapping tiers of roofs and buildings joined together."
  ),
  founding: pair(
    "Còn một điều khó nhận ra nếu chỉ nhìn ngôi điện hôm nay. Điện Thái Hòa ban đầu không nằm đúng ở vị trí này. Theo bộ sử Đại Nam thực lục, vua Gia Long cho dựng điện vào đầu năm 1805. Đến cuối năm ấy, công trình đã hoàn thành.",
    "There’s something else you wouldn’t know just by looking at the palace today. It didn’t originally stand on this spot. According to the imperial chronicles, Đại Nam thực lục, Emperor Gia Long ordered work to begin early in 1805. By the end of that year, the palace was complete."
  ),
  materials: pair(
    "Để biết vật liệu xây điện được đưa về Huế bằng cách nào, chúng ta có thể tìm đến Châu bản triều Nguyễn. Đây là những văn bản của triều đình còn được lưu giữ. Trong đó có cả việc điều quân ra Nghệ An chở gỗ về kinh đô để dựng điện Thái Hòa.",
    "How did building materials reach Huế? One place to look for an answer is the collection of imperial documents known as the Châu bản triều Nguyễn. Among the surviving records is an account of soldiers being sent to Nghệ An to bring timber back to the capital for Thái Hòa Palace."
  ),
  reward: pair(
    "Còn Đại Nam thực lục ghi lại một chi tiết về những người trực tiếp làm nên ngôi điện. Khi công trình hoàn thành, triều đình đã thưởng cho lính và thợ một nghìn xâu tiền.",
    "The imperial chronicles also tell us something about the people who built the palace. When the work was finished, the court rewarded the soldiers and craftspeople with a thousand strings of coins."
  ),
  originalSite: pair(
    "Vậy ngôi điện đầu tiên ở đâu? Theo tư liệu của thành phố Huế, vị trí ban đầu cách nơi bạn đang tham quan khoảng bốn mươi lăm mét về phía Tây Bắc.",
    "So where was that first palace? According to the city of Huế, its original site was about forty-five metres northwest of the palace you’re visiting today."
  ),
  relocation: pair(
    "Đến năm 1833, khi sắp xếp lại các công trình trong Đại Nội, vua Minh Mạng cho dời điện Thái Hòa về phía Nam và xây lại với quy mô lớn hơn. Bạn còn nhớ Ngọ Môn ở đầu hành trình không? Cũng trong đợt xây dựng này, nhà vua cho dựng cả Ngọ Môn và Đại Cung Môn.",
    "In 1833, Emperor Minh Mạng reorganized the buildings of the Imperial City. He had Thái Hòa Palace moved south and rebuilt on a larger scale. Remember Ngọ Môn, where our walk began? Both that gate and the Great Palace Gate, Đại Cung Môn, were built as part of the same undertaking."
  ),
  columns: pair(
    "Bây giờ, mời bạn trở lại với những hàng cột của ngôi điện. Cả bộ khung được làm bằng gỗ lim. Riêng số cột đã lên đến tám mươi. Trên nền cột sơn son là những hình rồng uốn lượn giữa mây, nổi bật với những đường nét thếp vàng.",
    "Now turn your attention to the rows of columns. The entire frame is made of ironwood. There are eighty columns alone. Against the red lacquer, you can trace the gilded outlines of dragons winding through clouds."
  ),
  sign: pair(
    "Ở giữa tiền điện, gần phía mái, có một tấm biển lớn sơn son thếp vàng. Ba chữ trên biển, đọc theo âm Hán Việt, là “Thái Hòa Điện”. Có bao giờ bạn tự hỏi vì sao nơi nhà vua thiết triều lại mang tên Thái Hòa?",
    "High in the centre of the front hall is a large gilded plaque on a red lacquer ground. Read in Sino-Vietnamese, its three characters say Thái Hòa Điện. Why would the hall where the emperor held court be given the name Thái Hòa?"
  ),
  name: pair(
    "Tên gọi này bắt nguồn từ Kinh Dịch. Theo cách giải thích của Cổng thông tin điện tử thành phố Huế, Thái Hòa nói đến sự hòa hợp của âm và dương. Với người trị vì, cái tên ấy còn gợi một điều cần giữ khi điều hành đất nước: biết dung hòa giữa cứng rắn và mềm dẻo, giữa cương và nhu.",
    "The name comes from the Book of Changes, the Kinh Dịch. The city of Huế explains Thái Hòa as the harmony of yin and yang. For a ruler, the name also carried a reminder about governing: the need to find a balance between firmness and flexibility."
  ),
  throne: pair(
    "Từ tiền điện nhìn sâu vào gian giữa chính điện, đó là nơi đặt ngai vua. Trong buổi đại triều, nhà vua ngự ở đây, còn phần lớn các quan đứng chầu ngoài sân. Ngai vàng là biểu tượng cho quyền lực của nhà vua.",
    "Beyond the front hall, the central bay of the main hall was the setting for the imperial throne. During a grand audience, the emperor sat here while most officials stood outside in the courtyard. The throne symbolized the emperor’s authority."
  ),
  poetry: pair(
    "Trước khi rời điện, bạn hãy nhìn lại phần mái. Giữa hai tầng mái trên có một dải trang trí chạy quanh cả bốn mặt. Trên những tấm đồng tráng men nhiều màu, thơ văn được đặt bên hình vẽ. Cách sắp xếp này có tên là “nhất thi nhất họa”, nghĩa là một bài thơ đi cùng một bức tranh.",
    "Before you leave, look back up at the roof. Between the two upper tiers runs a decorative band around all four sides of the building. On copper panels coated with coloured enamel, verses appear alongside pictures. This arrangement is known as nhất thi nhất họa: a poem paired with a painting."
  ),
  restoration: pair(
    "Qua nhiều lần tu bổ, điện Thái Hòa lại đón một dấu mốc mới vào ngày hai mươi ba tháng mười một năm 2024. Đó là ngày khánh thành công trình sau đợt trùng tu kéo dài gần ba năm.",
    "Thái Hòa Palace has undergone many repairs. A more recent milestone came on November 23, 2024, when a ceremony marked the completion of nearly three years of restoration work."
  ),
  next: pair(
    "Từ hai nếp nhà nối thành một ngôi điện đến những cặp thơ và họa trên mái, bạn muốn nhớ nhất chi tiết nào ở điện Thái Hòa? Khi đã sẵn sàng, mời bạn tiếp tục hành trình đến điểm dừng tiếp theo, Đại Cung Môn.",
    "Two halls joined into one palace, or poems paired with paintings high on the roof. Which detail will you remember? When you’re ready, we’ll continue to our next stop, Đại Cung Môn, the Great Palace Gate."
  ),
});

const quiz: QuizQuestion[] = [
  question("history", "founding",
    pair("Vị vua nào cho dựng điện Thái Hòa đầu tiên?", "Who commissioned the original Thái Hòa Palace?"),
    [pair("Gia Long", "Gia Long"), pair("Minh Mạng", "Minh Mạng"), pair("Tự Đức", "Tự Đức"), pair("Khải Định", "Khải Định")],
    pair("Vua Gia Long cho dựng điện vào đầu năm 1805.", "Gia Long ordered construction early in 1805.")),
  question("history", "materials",
    pair("Châu bản ghi việc điều quân ra Nghệ An để chở gì về xây điện?", "According to the imperial documents, what were soldiers sent to Nghệ An to collect?"),
    [pair("Gỗ", "Timber"), pair("Đồng tráng men", "Enamelled copper"), pair("Ngói", "Roof tiles"), pair("Vàng", "Gold")],
    pair("Đoàn quân được giao chở gỗ về kinh đô.", "The soldiers were to bring timber back to the capital.")),
  question("history", "reward",
    pair("Khi dựng xong điện đầu tiên, lính và thợ được thưởng gì?", "How were the soldiers and craftspeople rewarded when the first palace was completed?"),
    [pair("Một nghìn xâu tiền", "A thousand strings of coins"), pair("Một nghìn tấm lụa", "A thousand lengths of silk"), pair("Một nghìn thúng gạo", "A thousand baskets of rice"), pair("Một nghìn thỏi bạc", "A thousand silver ingots")],
    pair("Đại Nam thực lục ghi phần thưởng bằng tiền khi công trình hoàn thành.", "The chronicles record a payment in strings of coins upon completion.")),
  question("history", "relocation",
    pair("Vua Minh Mạng cho thay đổi điện Thái Hòa như thế nào vào năm 1833?", "How did Minh Mạng change the palace in 1833?"),
    [pair("Dời về phía Nam và xây lớn hơn", "Moved it south and enlarged it"), pair("Dời về phía Bắc và thu nhỏ", "Moved it north and made it smaller"), pair("Giữ nguyên vị trí và chỉ thay mái", "Kept it in place and replaced only the roof"), pair("Chuyển điện thành cổng", "Converted it into a gate")],
    pair("Điện được dời và mở rộng trong đợt quy hoạch lại Đại Nội.", "The move and enlargement were part of a reorganization of the Imperial City.")),
  question("history", "restoration",
    pair("Lễ khánh thành vào tháng 11 năm 2024 đánh dấu việc gì?", "What did the November 2024 ceremony mark?"),
    [pair("Hoàn thành gần ba năm trùng tu", "Completion of nearly three years of restoration"), pair("Khởi công tu bổ", "The beginning of restoration"), pair("Dời điện về phía Nam", "The move south"), pair("Dựng xong ngôi điện đầu tiên", "Completion of the original palace")],
    pair("Lễ khánh thành diễn ra sau đợt trùng tu, không phải lúc khởi công.", "The ceremony celebrated the end of the restoration, not its start.")),
  question("place", "halls",
    pair("Phần nào của điện có bảy gian và hai chái?", "Which part of the palace has seven bays and two side wings?"),
    [pair("Tiền điện", "The front hall"), pair("Chính điện", "The main hall"), pair("Cả hai nhà", "Both halls"), pair("Riêng phần nối hai nhà", "Only the connecting section")],
    pair("Tiền điện có bảy gian, còn chính điện có năm gian.", "The front hall has seven bays and the main hall has five.")),
  question("place", "vault",
    pair("Ngay bên dưới máng hứng nước mưa giữa hai nhà có gì?", "What is directly beneath the rain gutter between the two halls?"),
    [pair("Trần vòm mai cua", "A crab-shell vault"), pair("Tấm biển tên điện", "The palace name plaque"), pair("Ngai vàng", "The imperial throne"), pair("Một sân nhỏ", "A small courtyard")],
    pair("Khoảng trần cong nằm ngay chỗ tiếp giáp hai nhà.", "The curved ceiling spans the meeting point of the halls.")),
  question("place", "originalSite",
    pair("So với điện ngày nay, ngôi điện đầu tiên nằm ở đâu?", "Where was the first palace relative to today’s building?"),
    [pair("Khoảng 45 mét về Tây Bắc", "About 45 metres northwest"), pair("Khoảng 45 mét về Đông Nam", "About 45 metres southeast"), pair("Ngay tại vị trí hiện nay", "On the same spot"), pair("Ngay trên nền Ngọ Môn", "On the site of Ngọ Môn")],
    pair("Vị trí cũ nằm về phía Tây Bắc của điện hiện nay.", "The original site was northwest of the present palace.")),
  question("place", "columns",
    pair("Bộ khung của điện được làm bằng vật liệu gì?", "What material forms the frame of the palace?"),
    [pair("Gỗ lim", "Ironwood"), pair("Đồng", "Copper"), pair("Đá", "Stone"), pair("Gạch", "Brick")],
    pair("Gỗ lim làm nên bộ khung, gồm cả tám mươi cột.", "The ironwood frame includes eighty columns.")),
  question("place", "sign",
    pair("Tấm biển đề ba chữ Thái Hòa Điện được treo ở đâu?", "Where is the plaque bearing the palace’s name?"),
    [pair("Giữa tiền điện, gần mái", "High in the centre of the front hall"), pair("Dưới chân cột", "At the foot of a column"), pair("Trên sân chầu", "In the courtyard"), pair("Dưới máng nước nối hai nhà", "Under the gutter between the halls")],
    pair("Biển sơn son thếp vàng được treo cao trong tiền điện.", "The gilded plaque hangs high in the front hall.")),
  question("meaning", "style",
    pair("Cụm từ “trùng thiềm điệp ốc” mô tả đặc điểm nào?", "What does trùng thiềm điệp ốc describe?"),
    [pair("Mái chồng lớp, nhà nối liền", "Overlapping roof tiers and connected buildings"), pair("Thơ đi cùng tranh", "Poems paired with paintings"), pair("Rồng uốn giữa mây", "Dragons among clouds"), pair("Hai nhà cách nhau bởi sân", "Two buildings separated by a courtyard")],
    pair("Tên kiểu kiến trúc nói đến cách tổ chức cả mái và nhà.", "The expression describes the arrangement of both roofs and buildings.")),
  question("meaning", "name",
    pair("Với người trị vì, tên Thái Hòa gợi điều gì?", "What reminder did the name Thái Hòa carry for a ruler?"),
    [pair("Dung hòa giữa cương và nhu", "Balance firmness with flexibility"), pair("Luôn đặt sự cứng rắn lên trước", "Always put firmness first"), pair("Chỉ dùng sự mềm dẻo", "Rely on flexibility alone"), pair("Giữ nguyên mọi quy định", "Keep all rules unchanged")],
    pair("Tên gọi gợi sự hòa hợp của âm và dương.", "The name evokes harmony between yin and yang.")),
  question("meaning", "throne",
    pair("Ngai vàng ở gian giữa chính điện tượng trưng cho điều gì?", "What did the throne in the central bay symbolize?"),
    [pair("Quyền lực của nhà vua", "The emperor’s authority"), pair("Phẩm hàm của các quan", "The rank of officials"), pair("Công lao của người thợ", "The work of craftspeople"), pair("Năm xây dựng ngôi điện", "The year the palace was built")],
    pair("Đó là nơi vua ngự khi thiết triều và là biểu tượng của vương quyền.", "The emperor held audience there, and the throne represented royal power.")),
  question("meaning", "poetry",
    pair("“Nhất thi nhất họa” là cách kết hợp những gì?", "Which pairing illustrates nhất thi nhất họa?"),
    [pair("Một bài thơ và một bức tranh", "A poem and a painting"), pair("Hai bài thơ", "Two poems"), pair("Một bức tranh và một con dấu", "A painting and a seal"), pair("Hai bức tranh", "Two paintings")],
    pair("Trên dải trang trí giữa các tầng mái, thơ văn được đặt cạnh hình vẽ.", "Verse appears beside pictures in the band between roof tiers.")),
  question("meaning", "continuity",
    pair("Cách nối hai nhà đem lại cảm giác gì cho người ở trong điện?", "What effect does the connection between the halls have inside?"),
    [pair("Một không gian rộng và liền mạch", "One broad, continuous space"), pair("Hai phòng kín tách biệt", "Two enclosed, separate rooms"), pair("Một lối đi ngoài trời", "An open-air passage"), pair("Một khoảng sân giữa hai nhà", "A courtyard between the buildings")],
    pair("Trần cong giúp không gian trong điện nối liền từ nhà trước đến nhà sau.", "The vault carries the interior space from one hall into the next.")),
];

export const dienThaiHoa: Stop = {
  id: "dai-noi-hue.dien-thai-hoa",
  order: 3,
  name: pair("Điện Thái Hòa", "Thái Hòa Palace"),
  summary: pair("Hai nếp nhà nối thành một ngôi điện, nơi các vua Nguyễn thiết triều.", "Two joined halls form the palace where the Nguyễn emperors held court."),
  story,
  facts: [
    {
      label: pair("Một nghìn xâu tiền", "A thousand strings of coins"),
      value: pair("Đại Nam thực lục ghi lại khoản thưởng cho lính và thợ khi dựng xong điện năm 1805.", "The imperial chronicles record this reward for the soldiers and craftspeople who completed the palace in 1805."),
      sources: [archives],
    },
    {
      label: pair("Tám mươi cột gỗ lim", "Eighty ironwood columns"),
      value: pair("Hệ cột đỡ ngôi điện được sơn son thếp vàng, trang trí hình rồng và mây.", "The palace columns are lacquered red, gilded and decorated with dragons and clouds."),
      sources: [archives, city],
    },
    {
      label: pair("Vị trí ban đầu", "The original site"),
      value: pair("Điện đầu tiên nằm cách vị trí hiện nay khoảng 45 mét về phía Tây Bắc.", "The first palace stood about 45 metres northwest of the present site."),
      sources: [city],
    },
  ],
  suggestedQuestions: [
    pair("Tên Thái Hòa có ý nghĩa gì?", "What does Thái Hòa mean?"),
    pair("Hai nhà của điện nối nhau như thế nào?", "How are the two halls connected?"),
    pair("Điện đã thay đổi ra sao dưới thời Minh Mạng?", "How did the palace change under Minh Mạng?"),
  ],
  quiz,
  coords: { latitude: 16.4686747, longitude: 107.578412 },
  coordsVerified: false,
  triggerRadiusM: 25,
  sources: [city, archives],
};
