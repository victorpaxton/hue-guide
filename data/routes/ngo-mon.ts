import type { Localized, QuizQuestion, Stop } from "@/types/heritage";

import { archives, exhibition, gate as gateSource, heritage } from "../dai-noi-sources";
import { buildStory, cited, pair } from "../story";

// Each question points to the passage heard in both languages, not a paraphrase.
const passages = {
  gate: pair(
    "Trước mắt bạn là Ngọ Môn, cổng chính phía Nam của Hoàng thành Huế. Đây là nơi chúng ta bắt đầu hành trình khám phá Đại Nội, một trong những khu vực quan trọng nhất của quần thể di tích Cố đô Huế.",
    "In front of you stands Ngọ Môn, the main southern gate of the Imperial City of Huế. This is where we begin our walk through the Imperial City, one of the central sites of the Complex of Huế Monuments."
  ),
  view: pair(
    "Trước khi bước qua cánh cổng này, bạn hãy dành một chút thời gian để quan sát tổng thể công trình, từ phần cổng phía dưới cho đến những mái lầu phía trên. Nơi đây từng là một phần trong không gian tổ chức các nghi lễ trang trọng của triều đình nhà Nguyễn, đồng thời cũng là nơi chứng kiến thời khắc khép lại chế độ quân chủ ở Việt Nam.",
    "Before you walk through, take a moment to look at the whole structure, from the gateways below to the pavilion roofs above. This was part of the ceremonial grounds of the Nguyễn court. It was also where the monarchy in Vietnam came to an end."
  ),
  layout: pair(
    "Để hiểu rõ hơn về vị trí của Ngọ Môn, trước hết chúng ta hãy cùng tìm hiểu cách người xưa tổ chức kinh đô Huế.",
    "To understand where Ngọ Môn fits into the old capital, it helps to picture the layout of Huế."
  ),
  city: cited(
    "Kinh thành Huế nằm bên bờ Bắc sông Hương, quay mặt về hướng Nam. Bên trong hệ thống thành lũy ấy là Hoàng thành, nơi tập trung nhiều công trình phục vụ các hoạt động của triều đình. Sâu hơn nữa là Tử Cấm Thành, khu vực dành cho đời sống sinh hoạt của nhà vua và hoàng gia.[]",
    "The Citadel of Huế stands on the north bank of the Perfume River, facing south. Within its walls lies the Imperial City, with the buildings where the court conducted its affairs. Further inside is the Forbidden Purple City, the private living quarters of the emperor and his family.[]",
    heritage
  ),
  entrance: pair("Ngọ Môn chính là lối vào chính từ phía Nam của Hoàng thành.", "Ngọ Môn is the main entrance to the Imperial City from the south."),
  building: pair(
    "Công trình được xây dựng vào năm 1833, tức năm Minh Mạng thứ mười bốn. Vào thời điểm đó, việc xây dựng Ngọ Môn nằm trong một kế hoạch lớn hơn, liên quan đến nhiều công trình quan trọng mà bạn sẽ gặp trong hành trình hôm nay.",
    "The gate was built in 1833, the fourteenth year of Emperor Minh Mạng’s reign. Its construction was part of a larger undertaking involving several important buildings you’ll encounter on our walk today."
  ),
  works: pair(
    "Cũng trong năm ấy, vua Minh Mạng cho xây dựng Đại Cung Môn và di chuyển điện Thái Hòa về phía Nam, với quy mô rộng lớn hơn trước.",
    "That same year, Minh Mạng ordered the construction of Đại Cung Môn, the Great Palace Gate, and had Thái Hòa Palace moved further south and rebuilt on a larger scale."
  ),
  troops: cited(
    "Đại Nam thực lục ghi rằng triều đình huy động tới một vạn binh lính cho cả đợt xây dựng.[] Khi đi từ cổng này qua điện Thái Hòa rồi đến Đại Cung Môn, bạn sẽ có dịp hình dung quy mô công việc ấy.",
    "The imperial chronicle Đại Nam thực lục records that the court called up ten thousand soldiers for the whole project.[] As you walk from this gate past Thái Hòa Palace to Đại Cung Môn, you’ll get a sense of the scale of the undertaking.",
    archives
  ),
  heat: cited(
    "Con số một vạn dễ làm ta quên rằng người thợ còn phải làm việc dưới nắng Huế. Vào mùa hè, Minh Mạng cho đổi giờ làm để tránh nóng, cho lính bắt đầu từ đầu giờ Dần rồi nghỉ một quãng dài trước khi trở lại làm vào đầu giờ Thân.[]",
    "Ten thousand is a large number, but what did a working day feel like in the heat of Huế? In summer Minh Mạng changed the hours to avoid the heat. The men began early in the traditional hour of the Tiger and took a long break before returning at the start of the hour of the Monkey.[]",
    gateSource
  ),
  care: cited(
    "Nhà vua còn phái năm người của Thái Y viện mang thuốc đến công trường để chữa cho những người đau ốm.[] Khi ngước nhìn lầu Ngũ Phụng phía trên cổng, bạn hãy thử hình dung cả những người đã chăm sóc toán thợ dựng lầu.",
    "The emperor also sent five members of the imperial medical service to the site with medicine for anyone who fell ill.[] As you look up at Ngũ Phụng Pavilion above the gate, spare a thought for the people who cared for the builders.",
    gateSource
  ),
  pavilion: pair(
    "Từ ngoài nhìn vào, hãy lấy lầu Ngũ Phụng trên Ngọ Môn làm điểm đầu cho một đường thẳng trong trí tưởng tượng.",
    "From outside the gate, take Ngũ Phụng Pavilion above Ngọ Môn as the starting point of an imaginary line."
  ),
  grounds: pair(
    "Nếu nhìn theo hướng đi vào bên trong Hoàng thành, từ Ngọ Môn đến điện Thái Hòa là cả một không gian dành cho việc cử hành các đại lễ của nhà Nguyễn.",
    "As you look into the Imperial City, the space stretching from Ngọ Môn to Thái Hòa Palace was set aside for the great ceremonies of the Nguyễn dynasty."
  ),
  ceremonies: pair(
    "Trong khu vực này, triều đình từng tổ chức nhiều nghi lễ như lễ Nguyên đán, lễ Vạn thọ, lễ Ban sóc, lễ Duyệt binh và lễ Đăng quang của các vị vua.",
    "Here the court held Lunar New Year celebrations, imperial birthday ceremonies, the presentation of the new calendar, military reviews and the coronations of emperors."
  ),
  walk: pair(
    "Vì vậy, khi đi qua Ngọ Môn và tiếp tục tiến về phía điện Thái Hòa, bạn cũng đang bước vào không gian từng gắn liền với những sự kiện quan trọng nhất của triều đình.",
    "So when you pass through Ngọ Môn and continue towards Thái Hòa Palace, you’ll be walking through the setting for some of the most important occasions in the life of the court."
  ),
  abdication: pair(
    "Thế nhưng, có một buổi lễ diễn ra tại Ngọ Môn mang ý nghĩa rất khác với những nghi lễ trước đó. Đó là lễ thoái vị của vua Bảo Đại, vị hoàng đế cuối cùng của triều Nguyễn.",
    "But one ceremony at Ngọ Môn was very different from all those that came before. It was the abdication of Bảo Đại, the last emperor of the Nguyễn dynasty."
  ),
  date: cited(
    "Lễ thoái vị của Bảo Đại diễn ra tại Ngọ Môn ngày 30 tháng 8 năm 1945.[] Nếu bạn nhìn từ lối cổng lên lầu, hãy nhớ rằng nơi này từng là lễ đài của chính triều đình vừa đi đến hồi kết.",
    "Bảo Đại’s abdication took place at Ngọ Môn on 30 August 1945.[] As you look up from the gateway, remember that the pavilion had served as a ceremonial platform for the very court that was coming to an end.",
    gateSource
  ),
  ending: cited(
    "Từ khi Gia Long lên ngôi năm 1802 đến khi Bảo Đại thoái vị năm 1945, triều Nguyễn trải qua mười ba đời vua. Lễ thoái vị ấy cũng đánh dấu sự kết thúc của chế độ quân chủ ở Việt Nam.[]",
    "From Gia Long’s accession in 1802 to Bảo Đại’s abdication in 1945, thirteen emperors ruled under the Nguyễn dynasty. The abdication also marked the end of the monarchy in Vietnam.[]",
    exhibition
  ),
  reflection: pair(
    "Từ khi được xây dựng dưới triều vua Minh Mạng cho đến ngày vua Bảo Đại thoái vị, Ngọ Môn đã trải qua hơn một thế kỷ lịch sử. Một công trình từng gắn liền với những nghi lễ thể hiện quyền lực của vương triều lại trở thành nơi chứng kiến chính vương triều ấy khép lại.",
    "More than a century passed between the construction of Ngọ Môn under Minh Mạng and the day Bảo Đại abdicated. The very gate where ceremonies had once displayed the dynasty’s authority became the setting for its final act."
  ),
  next: pair(
    "Khi đã sẵn sàng, mời bạn tiếp tục đi qua Ngọ Môn. Điểm dừng tiếp theo trong hành trình của chúng ta là cầu Trung Đạo, trên đường dẫn đến điện Thái Hòa.",
    "When you’re ready, walk through Ngọ Môn. Our next stop is Trung Đạo Bridge, on the way to Thái Hòa Palace."
  ),
};

const { story, storyCitations, question } = buildStory("ngo-mon", passages);

const palace = pair("Điện Thái Hòa", "Thái Hòa Palace");
const pavilion = pair("Lầu Ngũ Phụng", "Ngũ Phụng Pavilion");
const bridge = pair("Cầu Trung Đạo", "Trung Đạo Bridge");
const gate = pair("Đại Cung Môn", "Great Palace Gate");
const coronation = pair("Lễ Đăng quang", "A coronation");
const review = pair("Lễ Duyệt binh", "A military review");
const calendar = pair("Lễ Ban sóc", "The presentation of the new calendar");

const quiz: QuizQuestion[] = [
  question("history", "building", pair("Ngọ Môn được xây dựng dưới triều vua nào?", "Who ruled when Ngọ Môn was built?"),
    [pair("Minh Mạng", "Minh Mạng"), pair("Bảo Đại", "Bảo Đại"), pair("Gia Long", "Gia Long"), pair("Tự Đức", "Tự Đức")],
    pair("Năm 1833 là năm thứ mười bốn dưới triều Minh Mạng.", "1833 was the fourteenth year of Minh Mạng’s reign.")),
  question("history", "works", pair("Khi xây dựng Đại Cung Môn, vua Minh Mạng cho dời công trình nào về phía Nam?", "Which building did Minh Mạng have moved south when the Great Palace Gate was built?"),
    [palace, pavilion, bridge, pair("Ngọ Môn", "Ngọ Môn")],
    pair("Điện Thái Hòa được dời và xây lại với quy mô lớn hơn.", "Thái Hòa Palace was relocated and enlarged.")),
  question("history", "troops", pair("Theo Đại Nam thực lục, triều đình đã huy động lực lượng nào cho các công trình này?", "Which group did the imperial chronicles say the court mobilized for these projects?"),
    [pair("Binh lính", "Soldiers"), pair("Thương nhân", "Merchants"), pair("Học trò", "Students"), pair("Quan văn", "Civil officials")],
    pair("Một vạn binh lính được điều động cho cả nhóm công trình, không riêng Ngọ Môn.", "The ten thousand soldiers worked on the combined projects, not just the gate.")),
  question("history", "date", pair("Lễ thoái vị ở Ngọ Môn diễn ra vào ngày nào?", "When did the abdication at Ngọ Môn take place?"),
    [pair("30/8/1945", "30 August 1945"), pair("30/8/1833", "30 August 1833"), pair("2/9/1945", "2 September 1945"), pair("30/8/1802", "30 August 1802")],
    pair("Bảo Đại thoái vị tại Ngọ Môn ngày 30 tháng 8 năm 1945.", "Bảo Đại abdicated at Ngọ Môn on 30 August 1945.")),
  question("history", "care", pair("Ai được phái đến công trường để chăm sóc người đau ốm?", "Who was sent to care for sick workers?"),
    [pair("Người của Thái Y viện", "The imperial medical service"), pair("Sứ thần", "Envoys"), pair("Nhạc công", "Musicians"), pair("Các hoàng thân", "Imperial princes")],
    pair("Năm người của Thái Y viện mang thuốc đến công trường.", "Five members of the imperial medical service brought medicine to the site.")),
  question("place", "gate", pair("Ngọ Môn là cổng chính ở phía nào của Hoàng thành?", "On which side of the Imperial City is Ngọ Môn?"),
    [pair("Nam", "South"), pair("Bắc", "North"), pair("Đông", "East"), pair("Tây", "West")],
    pair("Hành trình bắt đầu ở lối vào chính phía Nam.", "The walk begins at the main southern entrance.")),
  question("place", "city", pair("Khu vực nào dành cho sinh hoạt riêng của nhà vua và hoàng gia?", "Where did the emperor and his family live in private?"),
    [pair("Tử Cấm Thành", "The Forbidden Purple City"), palace, pavilion, gate],
    pair("Tử Cấm Thành nằm sâu bên trong Hoàng thành.", "The Forbidden Purple City lies within the Imperial City.")),
  question("place", "pavilion", pair("Công trình nào nằm phía trên Ngọ Môn?", "What stands above Ngọ Môn?"), [pavilion, palace, gate, bridge],
    pair("Nhìn lên trên cổng, bạn sẽ thấy lầu Ngũ Phụng.", "Looking up above the gateway reveals Ngũ Phụng Pavilion.")),
  question("place", "grounds", pair("Không gian đại lễ bắt đầu từ Ngọ Môn và kéo dài đến đâu?", "From Ngọ Môn, how far did the ceremonial grounds extend?"), [palace, bridge, gate, pavilion],
    pair("Điện Thái Hòa nằm ở đầu kia của không gian đại lễ.", "Thái Hòa Palace marks the far end of the ceremonial grounds.")),
  question("place", "next", pair("Sau Ngọ Môn, bạn sẽ dừng chân ở đâu trước khi đến điện Thái Hòa?", "Where will you stop next on the way to Thái Hòa Palace?"), [bridge, gate, pavilion, pair("Tử Cấm Thành", "The Forbidden Purple City")],
    pair("Cầu Trung Đạo là điểm dừng kế tiếp.", "The next stop is Trung Đạo Bridge.")),
  question("meaning", "ceremonies", pair("Đâu là một hoạt động của triều đình trong khu vực đại lễ?", "Which activity took place on the court’s ceremonial grounds?"),
    [review, pair("Sinh hoạt riêng của hoàng gia", "The family’s private daily life"), pair("Soạn bộ Đại Nam thực lục", "Compiling the imperial chronicles"), pair("Soạn Chiếu thoái vị", "Drafting the abdication decree")],
    pair("Duyệt binh là một trong những nghi lễ được nhắc đến.", "Military reviews were among the ceremonies described.")),
  question("meaning", "abdication", pair("Buổi lễ nào gắn với việc vị vua cuối cùng nhà Nguyễn rời ngôi?", "Which ceremony marked the last Nguyễn emperor giving up the throne?"),
    [pair("Lễ thoái vị", "An abdication"), coronation, review, calendar],
    pair("Thoái vị nghĩa là từ bỏ ngôi vua.", "To abdicate is to give up the throne.")),
  question("meaning", "heat", pair("Vì sao Minh Mạng đổi giờ làm vào mùa hè?", "Why did Minh Mạng change the summer work schedule?"),
    [pair("Để tránh nóng", "To avoid the heat"), pair("Để đón sứ thần", "To receive envoys"), pair("Để tập duyệt binh", "To rehearse a military review"), pair("Để phát lịch", "To distribute calendars")],
    pair("Đổi giờ giúp lính tránh lúc nắng nóng.", "The change kept the men out of the worst heat.")),
  question("meaning", "ending", pair("Lễ thoái vị năm 1945 đánh dấu sự kết thúc của điều gì?", "What came to an end with the 1945 abdication?"),
    [pair("Chế độ quân chủ ở Việt Nam", "The monarchy in Vietnam"), pair("Việc xây dựng Ngọ Môn", "Construction of Ngọ Môn"), pair("Việc dời điện Thái Hòa", "Relocation of Thái Hòa Palace"), pair("Triều vua Minh Mạng", "Minh Mạng’s reign")],
    pair("Sự kiện khép lại chế độ quân chủ, không chỉ một triều vua.", "The ceremony ended the monarchy, not just one reign.")),
  question("meaning", "reflection", pair("Điều gì tạo nên sự tương phản trong lịch sử Ngọ Môn?", "What contrast does the story draw about Ngọ Môn?"),
    [pair("Nơi thể hiện quyền lực cũng chứng kiến vương triều khép lại", "A display of royal power became the setting for the dynasty’s end"), pair("Nơi cử hành đại lễ trở thành nơi ở của hoàng gia", "The ceremonial grounds became the royal residence"), pair("Lối đi riêng của hoàng gia trở thành khu vực duyệt binh", "A private royal passage became a military parade ground"), pair("Nơi thoái vị trở thành nơi đăng quang của vị vua tiếp theo", "The site of an abdication hosted the next emperor’s coronation")],
    pair("Ngọ Môn gắn với cả đại lễ của triều đình và lễ thoái vị.", "The gate witnessed both imperial ceremonies and the abdication.")),
];

export const ngoMon: Stop = {
  id: "dai-noi-hue.ngo-mon",
  order: 1,
  name: pair("Ngọ Môn", "Ngọ Môn (Meridian Gate)"),
  summary: pair("Cổng chính phía Nam của Hoàng thành, nơi vua Bảo Đại thoái vị năm 1945.", "The main southern gate of the Imperial City, where Emperor Bảo Đại abdicated in 1945."),
  story,
  storyCitations,
  facts: [
    {
      label: pair("Một vạn binh lính", "Ten thousand soldiers"),
      value: pair("Theo Đại Nam thực lục, năm 1833, triều đình huy động một vạn Kinh binh cho việc xây dựng điện Thái Hòa, Đại Cung Môn và Ngọ Môn.", "The imperial chronicles record that in 1833 the court mobilized ten thousand soldiers for work on Thái Hòa Palace, Đại Cung Môn and Ngọ Môn."),
      sources: [archives],
    },
    {
      label: pair("112 năm lịch sử", "112 years of history"),
      value: pair("Từ năm xây dựng Ngọ Môn (1833) đến năm vua Bảo Đại thoái vị (1945) là 112 năm.", "The year of Bảo Đại’s abdication (1945) came 112 years after the year Ngọ Môn was built (1833)."),
      sources: [heritage, gateSource],
    },
    {
      label: pair("Lễ thoái vị", "Abdication"),
      value: pair("Bảo Đại thoái vị tại Ngọ Môn ngày 30 tháng 8 năm 1945.", "Bảo Đại abdicated at Ngọ Môn on 30 August 1945."),
      sources: [gateSource],
    },
  ],
  suggestedQuestions: [quiz[0].prompt, quiz[7].prompt, quiz[13].prompt],
  quiz,
  coords: { latitude: 16.4676928, longitude: 107.5791741 },
  coordsVerified: false,
  triggerRadiusM: 35,
  sources: [heritage, archives, gateSource, exhibition],
};
