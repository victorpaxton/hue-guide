import type { QuizQuestion, Stop } from "@/types/heritage";

import { archives, city, exhibition, heritage } from "../dai-noi-sources";
import { buildStory, cited, pair } from "../story";

const { story, storyCitations, question } = buildStory("cau-trung-dao", {
  bridge: pair(
    "Từ cầu Trung Đạo, mời bạn nhìn về phía điện Thái Hòa. Giữa bạn và ngôi điện là một khoảng sân rộng. Trước khi bước lên thềm điện, chúng ta hãy dừng lại ở sân chầu phía trước để tìm hiểu xem một buổi đại triều diễn ra như thế nào.",
    "From Trung Đạo Bridge, look towards Thái Hòa Palace. Notice the broad courtyard in front of the building. Before we approach the palace steps, let’s pause here to explore what happened in this courtyard during a grand audience."
  ),
  names: pair(
    "Đây là sân Đại Triều Nghi. Trong các tài liệu viết về điện Thái Hòa, bạn còn có thể gặp hai tên gọi khác của sân chầu này là Bái đình và Long trì, tức sân rồng.",
    "This is the Great Court of Ceremonies, known in Vietnamese as Sân Đại Triều Nghi. In accounts of Thái Hòa Palace you may come across two other names for this same courtyard: Bái đình and Long trì, the Dragon Court."
  ),
  invitation: pair(
    "Bây giờ, bạn thử hình dung mình là một vị quan đến dự buổi đại triều. Trước mắt là cả một khoảng sân. Làm thế nào để biết mình phải đứng ở đâu giữa bao nhiêu người cũng đến chầu vua?",
    "Now imagine you’re an official arriving for a grand audience with the emperor. You have this whole expanse of courtyard in front of you. Among all the people gathering here, how would you know where to stand?"
  ),
  stone: pair(
    "Trước hết, hãy nhìn xuống mặt sân. Đá dùng để lát sân là đá Thanh, tức đá từ Thanh Hóa. Nếu đưa mắt từ phía cầu về phía điện, bạn sẽ thấy mặt sân có sự thay đổi về độ cao.",
    "Start by looking down at the paving. The stone is known as đá Thanh, a name that tells you where it came from: Thanh Hóa. Now let your gaze travel from the bridge towards the palace and notice the change in the level of the ground."
  ),
  tiers: cited(
    "Sân chầu có hai cấp: các quan từ tam phẩm trở lên đứng ở cấp trên, còn các quan có phẩm hàm thấp hơn đứng ở cấp dưới.[] Chỉ cần nhìn độ cao của chỗ đứng, bạn đã biết phần nào địa vị của một người trong triều.",
    "Officials of the third rank and above stood on the upper of the courtyard’s two levels, while those of lower rank stood below.[] Even the height of the ground beneath an official’s feet gave you a clue to their standing at court.",
    city
  ),
  markers: pair(
    "Nhưng biết mình đứng ở cấp sân nào thì vẫn chưa đủ. Bạn hãy thử tìm hai hàng trụ đá ở hai bên sân. Những trụ đá này được gọi là Phẩm Sơn. Trên trụ có ghi phẩm trật để các quan biết vị trí đứng của mình trong hàng.",
    "But knowing which level to stand on would only get you part of the way. Look for two rows of stone posts along the sides of the courtyard. These markers are called Phẩm Sơn. The rank inscribed on each one told officials where to take their places in line."
  ),
  ranks: pair(
    "Bây giờ, hãy thử hình dung khoảng sân khi các quan văn, quan võ đã vào hàng. Mỗi người đứng theo phẩm hàm của mình. Nếu bạn muốn biết thứ bậc của một vị quan, hãy nhìn xem người ấy đứng ở cấp sân nào, rồi tìm hàng trụ đá ghi phẩm trật.",
    "Now picture the courtyard with the civil and military officials in line. Each stood according to rank. To get a sense of an official’s place in the court, you could look first at the level they stood on, then at the rank markers."
  ),
  facing: pair(
    "Từ chỗ đứng của mình, các quan đều quay mặt về phía điện Thái Hòa để làm lễ. Bạn hãy thử nhìn theo hướng ấy. Từ ngoài sân, ánh mắt của bạn sẽ hướng về nơi nhà vua ngự trên ngai vàng bên trong điện.",
    "Once in position, the officials all faced Thái Hòa Palace for the ceremony. Try looking in the same direction. From the courtyard you’re looking towards the place inside the palace where the emperor sat on his throne."
  ),
  inside: pair(
    "Vậy những ai được vào bên trong? Trong buổi đại triều, đứng chầu trong điện cùng các hoàng thân là bốn vị đại thần cao nhất, thường được gọi là Tứ trụ. Phần lớn các quan dự lễ từ ngoài sân.",
    "Who went inside? At a grand audience, the imperial princes were joined in the hall by the four highest ministers, known as the Tứ trụ, or Four Pillars. Most officials took part in the ceremony from out here in the courtyard."
  ),
  schedule: cited(
    "Những buổi đại triều như thế diễn ra theo lịch định kỳ, mỗi tháng hai lần, vào ngày mồng một và ngày rằm, tức ngày mười lăm âm lịch. Cứ đến hai ngày ấy, vị trí của từng người trên sân lại được xác định theo phẩm hàm của mình.[]",
    "These grand audiences followed a regular schedule. They were held twice a month, on the first and fifteenth days of the lunar month. On each of those days, an official’s rank determined their place in the courtyard.[]",
    city
  ),
  occasions: pair(
    "Ngoài những buổi đại triều định kỳ, điện Thái Hòa còn là nơi triều đình tổ chức lễ mừng sinh nhật nhà vua và đón tiếp sứ thần.",
    "In addition to regular audiences, Thái Hòa Palace hosted celebrations of the emperor’s birthday and receptions for envoys."
  ),
  newYear: pair(
    "Vào dịp Tết Nguyên đán, nhà vua ngự ở điện Thái Hòa để nhận lời chúc mừng của các hoàng thân và bá quan. Bạn thử hình dung cảnh những người đến dự lễ đầu năm cùng hướng về ngôi điện trước mặt mình.",
    "At Lunar New Year, the emperor received greetings from imperial princes and court officials at Thái Hòa Palace. Imagine those gathering for the New Year ceremony turning towards the palace in front of you."
  ),
  ceremonialArea: cited(
    "Cả khoảng không gian bạn vừa đi qua, từ Ngọ Môn đến điện Thái Hòa, thuộc khu vực cử hành đại lễ của triều Nguyễn.[]",
    "The whole stretch you’ve just walked, from Ngọ Môn to Thái Hòa Palace, formed the ceremonial grounds of the Nguyễn court.[]",
    heritage
  ),
  proclamation: pair(
    "Sân điện Thái Hòa còn gắn với một nghi lễ liên quan đến chuyện thi cử. Đó là lễ Truyền lô, tức lễ xướng tên những người thi đỗ. Lần này, thay vì nhìn vào những hàng trụ đá ghi phẩm hàm, bạn hãy thử hình dung cảm giác của một người được xướng tên ở nơi đây.",
    "The courtyard also has a connection with the imperial examinations. One ceremony, called Truyền lô, was the public announcement of the names of successful candidates. For a moment, turn your attention away from the ranks carved in stone and imagine what it would have felt like to hear your own name called out here."
  ),
  record: cited(
    "Trong Châu bản triều Nguyễn còn lưu một bản tấu của Bộ Lễ đề ngày hai mươi bảy tháng ba năm Tự Đức thứ sáu, tức năm 1853. Bản tấu đề cập đến việc làm lễ Truyền lô ở sân điện Thái Hòa cho một kỳ thi gọi là Chế khoa.[]",
    "Among the Nguyễn dynasty’s imperial archives is a memorial from the Ministry of Rites. It bears the date of the twenty-seventh day of the third month of Tự Đức’s sixth year, in 1853. The document concerns holding a Truyền lô ceremony in this courtyard for an examination known as Chế khoa.[]",
    archives
  ),
  reflection: pair(
    "Khi nhìn lại khoảng sân, bạn có thể hình dung các hàng quan văn, quan võ đứng trên hai cấp sân, theo hai hàng trụ đá và cùng hướng về ngôi điện. Nhìn theo hướng ấy, bạn sẽ thấy sân chầu và điện Thái Hòa là hai phần của cùng một buổi đại triều.",
    "Look back across the courtyard and picture civil and military officials taking their places on the two levels, guided by the stone markers and all facing the palace. Follow their gaze and you can see how this courtyard and Thái Hòa Palace worked together during a grand audience."
  ),
  platform: pair(
    "Trước khi đi tiếp, bạn hãy nhìn lên phần nền của ngôi điện. Nền điện cao hơn tầng sân chầu thứ nhất một mét. Điểm dừng tiếp theo của chúng ta chính là điện Thái Hòa, nơi đặt ngai vàng của các vua Nguyễn.",
    "Before you move on, look up at the platform supporting the palace. It rises one metre above the first tier of the courtyard. Our next stop is Thái Hòa Palace itself, home to the throne of the Nguyễn emperors."
  ),
});

const quiz: QuizQuestion[] = [
  question("place", "bridge",
    pair("Sân chầu nằm ở đâu so với điện Thái Hòa?", "Where is the audience courtyard in relation to Thái Hòa Palace?"),
    [pair("Phía trước điện", "In front of the palace"), pair("Phía sau điện", "Behind the palace"), pair("Giữa hai gian điện", "Between two bays inside the palace"), pair("Trên nền điện", "On the palace platform")],
    pair("Từ phía cầu, bạn nhìn qua sân chầu về phía điện.", "From the bridge, you look across the courtyard towards the palace.")),
  question("place", "names",
    pair("Long trì là một tên gọi khác của nơi nào?", "Which place is also called Long trì, the Dragon Court?"),
    [pair("Sân Đại Triều Nghi", "The Great Court of Ceremonies"), pair("Cầu Trung Đạo", "Trung Đạo Bridge"), pair("Điện Thái Hòa", "Thái Hòa Palace"), pair("Ngọ Môn", "Ngọ Môn")],
    pair("Bái đình và Long trì đều chỉ sân chầu trước điện.", "Bái đình and Long trì both refer to the courtyard in front of the palace.")),
  question("place", "stone",
    pair("Đá Thanh lát sân chầu có nguồn gốc từ đâu?", "Where did the courtyard’s paving stone come from?"),
    [pair("Thanh Hóa", "Thanh Hóa"), pair("Quảng Bình", "Quảng Bình"), pair("Nghệ An", "Nghệ An"), pair("Quảng Nam", "Quảng Nam")],
    pair("Tên đá Thanh gợi nơi xuất xứ là Thanh Hóa.", "The name đá Thanh points to its origin in Thanh Hóa.")),
  question("place", "facing",
    pair("Khi hành lễ, các quan trong sân cùng hướng về đâu?", "Which way did officials face during the ceremony?"),
    [pair("Về phía điện Thái Hòa", "Towards Thái Hòa Palace"), pair("Về phía Ngọ Môn", "Towards Ngọ Môn"), pair("Về phía cầu Trung Đạo", "Towards Trung Đạo Bridge"), pair("Về phía nhau", "Towards each other")],
    pair("Các hàng quan đều hướng về nơi vua ngự trong điện.", "The rows of officials faced the emperor’s throne inside the palace.")),
  question("place", "platform",
    pair("Nền điện Thái Hòa cao hơn tầng sân chầu thứ nhất bao nhiêu?", "How far above the first courtyard tier is the palace platform?"),
    [pair("Một mét", "One metre"), pair("Nửa mét", "Half a metre"), pair("Hai mét", "Two metres"), pair("Ba mét", "Three metres")],
    pair("Chênh lệch một mét được tính từ tầng sân chầu thứ nhất.", "The one-metre difference is measured from the first courtyard tier.")),
  question("history", "schedule",
    pair("Theo lệ, đại triều diễn ra vào những ngày nào trong tháng âm lịch?", "On which days of the lunar month were regular grand audiences held?"),
    [pair("Mồng một và mười lăm", "The first and fifteenth"), pair("Mồng một và mồng mười", "The first and tenth"), pair("Mồng năm và mười lăm", "The fifth and fifteenth"), pair("Mồng mười và hai mươi", "The tenth and twentieth")],
    pair("Đại triều diễn ra vào ngày đầu tháng và ngày rằm.", "The two audiences fell on the first and fifteenth days.")),
  question("history", "occasions",
    pair("Triều đình đón tiếp ai tại điện Thái Hòa trong các dịp ngoại giao?", "Whom did the court receive at Thái Hòa Palace on diplomatic occasions?"),
    [pair("Sứ thần", "Envoys"), pair("Thí sinh", "Examination candidates"), pair("Thợ đá", "Stonemasons"), pair("Thương nhân", "Merchants")],
    pair("Điện Thái Hòa còn là nơi đón tiếp sứ thần.", "The palace also hosted receptions for envoys.")),
  question("history", "record",
    pair("Bản tấu năm 1853 về lễ Truyền lô ở sân điện Thái Hòa do cơ quan nào soạn?", "Which ministry submitted the 1853 memorial about Truyền lô in this courtyard?"),
    [pair("Bộ Lễ", "Ministry of Rites"), pair("Bộ Binh", "Ministry of War"), pair("Bộ Công", "Ministry of Public Works"), pair("Bộ Hộ", "Ministry of Revenue")],
    pair("Châu bản triều Nguyễn lưu bản tấu của Bộ Lễ về kỳ thi Chế khoa.", "The archives preserve the Ministry of Rites memorial concerning the Chế khoa examination.")),
  question("history", "inside",
    pair("Ngoài các hoàng thân, nhóm nào được đứng chầu trong điện?", "Which group joined the imperial princes inside the hall?"),
    [pair("Bốn vị đại thần cao nhất", "The four highest ministers"), pair("Tất cả các quan văn", "All civil officials"), pair("Tất cả các quan võ", "All military officials"), pair("Tất cả các quan từ tam phẩm trở lên", "All officials of third rank and above")],
    pair("Bốn vị đại thần này được gọi là Tứ trụ.", "These four ministers were known as the Tứ trụ, or Four Pillars.")),
  question("history", "newYear",
    pair("Dịp Tết Nguyên đán, các hoàng thân và bá quan đến điện Thái Hòa để làm gì?", "What did princes and court officials do at Thái Hòa Palace at Lunar New Year?"),
    [pair("Chúc mừng nhà vua", "Offered greetings to the emperor"), pair("Xướng tên người thi đỗ", "Announced examination results"), pair("Đón tiếp sứ thần", "Received envoys"), pair("Dự lễ đăng quang", "Attended a coronation")],
    pair("Nhà vua ngự tại điện để nhận lời chúc đầu năm.", "The emperor received New Year greetings at the palace.")),
  question("meaning", "markers",
    pair("Các trụ đá Phẩm Sơn giúp các quan biết điều gì?", "What could officials learn from the Phẩm Sơn markers?"),
    [pair("Vị trí đứng theo phẩm hàm", "Where to stand according to rank"), pair("Ngày tổ chức đại triều", "The date of the audience"), pair("Tên những người thi đỗ", "The names of successful candidates"), pair("Thứ tự đón sứ thần", "The order for receiving envoys")],
    pair("Phẩm trật ghi trên trụ chỉ chỗ đứng trong hàng.", "The rank on each post indicated a place in line.")),
  question("meaning", "tiers",
    pair("Một vị quan tam phẩm dự lễ ngoài sân sẽ đứng ở cấp nào?", "Where would a third-rank official stand in the courtyard?"),
    [pair("Cấp trên", "On the upper level"), pair("Cấp dưới", "On the lower level"), pair("Trên cầu Trung Đạo", "On Trung Đạo Bridge"), pair("Tùy ngày trong tháng", "It depended on the day of the month")],
    pair("Cấp trên dành cho các quan từ tam phẩm trở lên.", "The upper level included the third rank as well as higher ranks.")),
  question("meaning", "proclamation",
    pair("Trong lễ Truyền lô, người ta xướng tên ai?", "Whose names were announced at Truyền lô?"),
    [pair("Những người thi đỗ", "Successful examination candidates"), pair("Các sứ thần", "Visiting envoys"), pair("Các hoàng thân", "Imperial princes"), pair("Các vị đại thần trong Tứ trụ", "The four highest ministers")],
    pair("Truyền lô là lễ xướng danh những người thi đỗ.", "Truyền lô publicly announced the names of those who passed.")),
  question("meaning", "ranks",
    pair("Vị trí của một vị quan trong hàng phản ánh điều gì?", "What did an official’s position in line reflect?"),
    [pair("Phẩm hàm trong triều", "Rank at court"), pair("Thời điểm đến sân", "Time of arrival"), pair("Quê quán", "Place of birth"), pair("Tuổi tác", "Age")],
    pair("Quan văn và quan võ đều xếp hàng theo phẩm hàm.", "Both civil and military officials lined up by rank.")),
  question("meaning", "ceremonialArea",
    pair("Đoạn đường từ Ngọ Môn đến điện Thái Hòa thuộc khu vực nào của triều Nguyễn?", "What was the purpose of the grounds between Ngọ Môn and Thái Hòa Palace?"),
    [pair("Khu vực cử hành đại lễ", "Holding major court ceremonies"), pair("Khu vực sinh hoạt riêng của hoàng gia", "Housing the imperial family"), pair("Khu vực đào tạo quan lại", "Training officials"), pair("Khu vực lưu trữ Châu bản", "Storing imperial records")],
    pair("Cầu và sân chầu nằm trên đường đi qua không gian đại lễ của triều đình.", "The bridge and courtyard are part of the walk through the ceremonial grounds.")),
];

export const cauTrungDao: Stop = {
  id: "dai-noi-hue.cau-trung-dao",
  order: 2,
  name: pair("Cầu Trung Đạo & Sân Đại Triều Nghi", "Trung Đạo Bridge & the Great Court of Ceremonies"),
  summary: pair("Qua cầu Trung Đạo, tìm hiểu cách các quan tìm chỗ đứng trong sân chầu trước điện Thái Hòa.", "Cross Trung Đạo Bridge and discover how officials found their places in the courtyard of Thái Hòa Palace."),
  story,
  storyCitations,
  facts: [
    {
      label: pair("Hai lần mỗi tháng", "Twice a month"),
      value: pair("Các buổi đại triều định kỳ diễn ra vào ngày mồng một và ngày mười lăm âm lịch.", "Regular grand audiences took place on the first and fifteenth days of each lunar month."),
      sources: [archives],
    },
    {
      label: pair("Những trụ đá chỉ chỗ", "Finding a place by rank"),
      value: pair("Hai hàng trụ đá Phẩm Sơn ghi phẩm trật để các quan xác định vị trí đứng trong sân chầu.", "Two rows of Phẩm Sơn markers bore inscriptions showing officials where to stand according to rank."),
      sources: [exhibition],
    },
    {
      label: pair("Tứ trụ", "The Four Pillars"),
      value: pair("Trong buổi đại triều, bốn vị đại thần cao nhất đứng chầu cùng các hoàng thân bên trong điện Thái Hòa.", "During grand audiences, the four highest ministers joined the imperial princes inside Thái Hòa Palace."),
      sources: [city],
    },
  ],
  suggestedQuestions: [
    pair("Các trụ đá Phẩm Sơn dùng để làm gì?", "What were the Phẩm Sơn markers for?"),
    pair("Ai được đứng chầu bên trong điện?", "Who attended the audience inside the palace?"),
    pair("Lễ Truyền lô là gì?", "What was the Truyền lô ceremony?"),
  ],
  quiz,
  // Midpoint between Ngọ Môn and Thái Hòa Palace. Verify on site before relying on GPS.
  coords: { latitude: 16.4681838, longitude: 107.5787931 },
  coordsVerified: false,
  triggerRadiusM: 30,
  sources: [city, archives, heritage, exhibition],
};
