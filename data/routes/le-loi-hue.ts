import type { Route } from "@/types/heritage";

/**
 * The south bank of the Perfume River, along Lê Lợi.
 *
 * Đại Nội is the imperial city; this is the one built facing it. Everything on
 * this street went up between 1896 and 1920, while the dynasty across the water
 * was still nominally reigning, and every stop is a French institution wearing
 * some amount of Vietnamese dress — a school founded by imperial decree and run
 * to a colonial curriculum, a war memorial in the shape of a Nguyễn screen wall,
 * a bridge renamed each time power changed hands.
 *
 * That is the thread: on the north bank a court decided who was remembered, and
 * on the south bank a colonial administration did. Thế Miếu left three emperors
 * off its altars; the memorial here had its Vietnamese names chiselled off.
 * Walking one bank after the other is the point.
 *
 * **Coordinates come from OpenStreetMap and are still unverified on site.**
 * An earlier version of this file projected three of them along Lê Lợi from the
 * bridge using street numbers, and they were roughly 600 m out — the same
 * mistake the Đại Nội route made, worse. They are now taken from OSM features:
 * the bridge and hotel ways (both corroborating their Wikipedia infoboxes), the
 * memorial node, and the two school campus polygons.
 *
 * The schools needed one more step. Their polygon centroids sit 158 m and 172 m
 * *inside* the grounds, so a visitor walking Lê Lợi would pass the gates without
 * ever entering the radius. Both are therefore projected onto the nearest point
 * of the Lê Lợi way, which approximates the frontage rather than the buildings.
 *
 * Walking order follows the ground, not the calendar: Hai Bà Trưng (1917) comes
 * before Quốc Học (1896) because that is the order you reach them coming from
 * the bridge. Điềm Phùng Thị sits 90 m west of the Morin, so it takes third
 * place and pushes the three southern stops down one.
 *
 * `coordsVerified: false` still holds on every stop — OSM is good enough to
 * walk, not good enough to trust without checking.
 *
 * Every stop but one has a bundled preview photograph from Wikimedia Commons
 * — real pictures of the real places. Two are
 * share-alike; see `assets/images/stops/ATTRIBUTION.md`. Commons holds no
 * photograph of the Điềm Phùng Thị building, so that stop ships without one and
 * falls back to the plain indigo frame. A picture of some other house captioned
 * as this one would be the sort of quiet lie the rest of this file exists to
 * avoid.
 *
 * There is no recorded narration yet, so every stop is read by text-to-speech,
 * and there is nothing uploaded for this route to download.
 */
export const leLoiHue: Route = {
  id: "le-loi-hue",
  name: { vi: "Đường Lê Lợi, Huế", en: "Le Loi Street, Hue" },
  stops: [
    {
      id: "le-loi-hue.cau-truong-tien",
      order: 1,
      name: { vi: "Cầu Trường Tiền", en: "Truong Tien Bridge" },
      summary: {
        vi: "Cây cầu sáu nhịp bắc qua sông Hương — thứ được chụp ảnh nhiều nhất và cũng được sửa nhiều nhất ở Huế.",
        en: "The six-span bridge over the Perfume River — the most photographed thing in Hue, and the most repaired.",
      },
      story: {
        vi: "Bạn đang đứng trên biểu tượng của Huế, và cũng là công trình bị phá đi dựng lại nhiều lần nhất ở đây. Cầu Trường Tiền dài 403 mét, gồm sáu vài thép hình lược, mỗi nhịp khoảng 67 mét. Khởi công tháng 5 năm 1899, khánh thành ngày 18 tháng 12 năm 1900, dưới triều vua Thành Thái. Người ta hay nói cầu do hãng Eiffel dựng. Điều đó không hẳn đúng: nhà thầu ban đầu là hãng Schneider cùng nhóm Letellier, còn hãng Eiffel chỉ tham gia đợt mở rộng những năm 1937–1939, do kỹ sư Martin André phụ trách. Cái tên gắn với cầu lâu nhất lại là cái tên dân gian. Cầu từng mang tên Thành Thái, rồi năm 1907 đổi thành Clémenceau khi vua Thành Thái bị buộc thoái vị và đưa đi lưu đày, rồi có thời mang tên Nguyễn Hoàng. Mỗi lần quyền lực đổi chủ, tấm biển lại đổi theo. Người Huế thì vẫn gọi là Trường Tiền, và cái tên ấy sống lâu hơn tất cả những chính quyền đã đặt tên cho nó. Lịch sử của cầu là một chuỗi hư hại và phục hồi. Trận bão năm Thìn 1904 làm cầu hỏng nặng, phải đến năm 1906 mới đi lại bình thường. Năm 1968, cầu sập trong chiến sự. Đợt trùng tu lớn kéo dài từ 1991 đến 1995 mới trả lại dáng cầu hôm nay. Từ năm 2002, hệ thống đèn màu được lắp cố định, đổi sắc suốt đêm. Đứng giữa cầu, quay mặt về phía bắc là Kinh thành và Đại Nội; quay về phía nam là dãy phố Lê Lợi mà bạn sắp đi qua. Cây cầu không chỉ nối hai bờ sông. Nó nối hai cách tổ chức một thành phố: một bên là triều đình, một bên là bộ máy thuộc địa. Và mỗi lần Huế thay đổi, cầu thường là thứ gãy trước tiên, rồi cũng là thứ được dựng lại trước tiên.",
        en: "You are standing on the emblem of Hue, and on the structure here that has been destroyed and rebuilt more often than any other. Truong Tien Bridge runs 403 metres across the Perfume River on six comb-shaped steel arches, each spanning roughly 67 metres. Ground was broken in May 1899 and the bridge was inaugurated on 18 December 1900, during the reign of Emperor Thanh Thai. People will tell you the Eiffel company built it. That is not quite right: the original contractors were Schneider and the Letellier team, and Eiffel's firm came in only for the widening of 1937–1939, under the engineer Martin André. The name that stuck is the one nobody official chose. The bridge has been called Thanh Thai, then Clémenceau from 1907 when Thanh Thai was forced from the throne and sent into exile, and at another point Nguyen Hoang. Each time power changed hands the sign changed with it. The people of Hue went on calling it Truong Tien, and that name has outlived every administration that tried to replace it. Its history is a sequence of damage and repair. The great flood of 1904 wrecked it badly enough that it did not carry traffic again until 1906. In 1968 it collapsed during the fighting. A long rebuilding between 1991 and 1995 produced the bridge you are standing on. Since 2002 it has carried permanent coloured lighting that shifts through the night. From the middle of the span, look north and you see the Citadel and the Imperial City; look south and you see the row of Lê Lợi buildings this walk is about to take you along. The bridge does not only join two banks. It joins two ways of organising a city — a court on one side, a colonial administration on the other. And each time Hue has changed, the bridge has usually been the first thing to break, and the first thing to be put back.",
      },
      facts: [
        {
          label: { vi: "Khánh thành", en: "Inaugurated" },
          value: { vi: "18/12/1900, triều Thành Thái", en: "18 Dec 1900, reign of Thanh Thai" },
        },
        {
          label: { vi: "Nhà thầu ban đầu", en: "Original contractors" },
          value: { vi: "Schneider và nhóm Letellier", en: "Schneider and the Letellier team" },
        },
        {
          label: { vi: "Kích thước", en: "Dimensions" },
          value: { vi: "403 m, sáu nhịp", en: "403 m, six spans" },
        },
        {
          label: { vi: "Trùng tu lớn", en: "Major rebuild" },
          value: { vi: "1991–1995; lắp đèn màu từ 2002", en: "1991–1995; coloured lighting from 2002" },
        },
      ],
      suggestedQuestions: [
        { vi: "Vì sao cầu đổi tên nhiều lần như vậy?", en: "Why was the bridge renamed so often?" },
        { vi: "Hãng Eiffel có thật sự xây cầu không?", en: "Did the Eiffel company really build it?" },
        { vi: "Chuyện gì xảy ra với cầu năm 1968?", en: "What happened to the bridge in 1968?" },
      ],
      prediction: {
        id: "cau-truong-tien-predict",
        prompt: {
          vi: "Cây cầu này đã mang nhiều tên khác nhau. Điều gì quyết định mỗi lần đổi tên?",
          en: "This bridge has carried several different names. What decided each change?",
        },
        options: [
          { vi: "Mỗi lần cầu được xây lại theo kiểu mới", en: "Each time it was rebuilt in a new style" },
          { vi: "Mỗi lần quyền lực ở Huế đổi chủ", en: "Each time power in Hue changed hands" },
          { vi: "Tên của kỹ sư phụ trách đợt sửa chữa", en: "The engineer in charge of each repair" },
        ],
        correctIndex: 1,
        reveal: {
          vi: "Cầu Thành Thái, rồi Clémenceau khi vua bị lưu đày, rồi Nguyễn Hoàng. Người Huế thì vẫn gọi là Trường Tiền.",
          en: "Thanh Thai, then Clémenceau when the emperor was exiled, then Nguyen Hoang. Locals went on saying Truong Tien.",
        },
      },
      quiz: [
        {
          id: "cau-truong-tien-q1",
          prompt: {
            vi: "Vì sao cầu bị đổi tên thành Clémenceau vào năm 1907?",
            en: "Why was the bridge renamed Clémenceau in 1907?",
          },
          options: [
            { vi: "Vì cầu vừa được mở rộng thêm", en: "Because it had just been widened" },
            {
              vi: "Vì vua Thành Thái bị buộc thoái vị và đưa đi lưu đày",
              en: "Because Emperor Thanh Thai was deposed and sent into exile",
            },
            { vi: "Vì một trận bão làm hỏng biển tên cũ", en: "Because a storm destroyed the old sign" },
          ],
          correctIndex: 1,
          hint: {
            vi: "Cái tên cũ của cầu chính là tên vị vua ấy.",
            en: "The bridge's previous name was that emperor's own.",
          },
          why: {
            vi: "Xoá tên một vị vua khỏi cây cầu lớn nhất thành phố là cách tuyên bố ai đang cầm quyền, không cần nói thêm lời nào.",
            en: "Removing an emperor's name from the city's largest structure announces who is now in charge without saying anything else.",
          },
        },
        {
          id: "cau-truong-tien-q2",
          prompt: {
            vi: "Hãng Eiffel có vai trò gì đối với cầu Trường Tiền?",
            en: "What was the Eiffel company's role in Truong Tien Bridge?",
          },
          options: [
            {
              vi: "Tham gia đợt mở rộng cuối thập niên 1930, không phải nhà thầu ban đầu",
              en: "It worked on the widening in the late 1930s, and was not the original contractor",
            },
            { vi: "Thiết kế và xây toàn bộ cây cầu năm 1899", en: "It designed and built the whole bridge in 1899" },
            { vi: "Không liên quan gì đến cây cầu", en: "It had nothing to do with the bridge at all" },
          ],
          correctIndex: 0,
          hint: {
            vi: "Câu chuyện có nhắc tên hai nhà thầu khác cho đợt xây dựng đầu tiên.",
            en: "The story names two different contractors for the original construction.",
          },
          why: {
            vi: "Đây là một trong những chuyện truyền miệng phổ biến nhất về Huế. Nó không sai hoàn toàn, chỉ sai chỗ và sai thời điểm.",
            en: "This is among the most repeated stories told about Hue. It is not entirely wrong, just attached to the wrong firm at the wrong date.",
          },
        },
      ],
      // English Wikipedia infobox, corroborated by the OpenStreetMap way for
      // the bridge (16.4688957, 107.5888579).
      coords: { latitude: 16.468896, longitude: 107.588858 },
      coordsVerified: false,
      // Wider than the default: the span is 403 m long and the visitor may be
      // anywhere along it.
      triggerRadiusM: 45,
      sources: [
        {
          title: "Trường Tiền Bridge — Wikipedia",
          url: "https://en.wikipedia.org/wiki/Tr%C6%B0%E1%BB%9Dng_Ti%E1%BB%81n_Bridge",
        },
      ],
    },
    {
      id: "le-loi-hue.saigon-morin",
      order: 2,
      name: { vi: "Khách sạn Saigon Morin", en: "Saigon Morin Hotel" },
      summary: {
        vi: "Khách sạn Tây đầu tiên ở Huế — từng là rạp chiếu phim, rồi giảng đường đại học, rồi nhà trọ rẻ tiền.",
        en: "Hue's first Western hotel — later a cinema, then a university, then a cheap guesthouse.",
      },
      story: {
        vi: "Toà nhà ở số 30 Lê Lợi này mở cửa năm 1901 với tên Grand Hôtel de Huế, do một sĩ quan Pháp tên Henri Bogaert lập ra. Ngay trong năm ấy, Alphonse Guérin tiếp quản. Ban đầu chỉ có mười bốn phòng, một cửa hàng, chỗ ăn uống và dịch vụ đặt hàng qua thư. Năm 1906, gia đình Morin mua lại và biến nó thành một thứ khác hẳn một chỗ ngủ qua đêm: nhà hàng, rạp chiếu phim, văn phòng du lịch, và cả một xưởng làm kem. Suốt thập niên 1920 và 1930, đây là trung tâm sinh hoạt của Huế thời thuộc địa — nơi chiếu phim, mở triển lãm, tổ chức tiệc chiêu đãi. Danh sách khách trọ đọc như một lát cắt của thời đại: Charlie Chaplin, thống chế Joseph Joffre, thống chế Ferdinand Foch, nhà văn André Malraux, và Nam Phương hoàng hậu. Rồi lịch sử làm việc của nó với toà nhà. Từ 1945 đến 1951 khách sạn hư hại trong chiến sự và được bán cho một thương gia người Việt, ông Nguyễn Văn Yến. Từ 1957 đến 1989 — hơn ba mươi năm, dài hơn cả thời làm khách sạn Pháp — nơi đây là cơ sở của Đại học Huế. Sinh viên học trong những căn phòng từng phục vụ khách châu Âu. Từ 1989 đến 1994 nó xuống cấp thành một nhà trọ giá rẻ. Đến năm 1997, sau đợt cải tạo, toà nhà mở lại thành khách sạn ba sao mang tên Saigon Morin, và năm 2002 được nâng lên bốn sao. Rất ít công trình ở Huế kể được thế kỷ hai mươi gọn như toà nhà này. Nó không bị phá, không được dựng lại như một đài kỷ niệm; nó chỉ đơn giản là được dùng vào bất cứ việc gì thời cuộc đang cần. Khi bạn đi tiếp dọc Lê Lợi, hãy để ý: gần như mọi thứ trên con phố này đều từng làm một công việc khác với công việc hôm nay.",
        en: "The building at 30 Lê Lợi opened in 1901 as the Grand Hôtel de Hué, founded by a French officer named Henri Bogaert. Alphonse Guérin took it over the same year. It began with fourteen rooms, a shop, somewhere to eat and a mail-order service. In 1906 the Morin family bought it and turned it into something well beyond a place to sleep: restaurants, a cinema, a tourism office, and a production line making ice cream. Through the 1920s and 1930s this was the social centre of colonial Hue — film screenings, exhibitions, receptions. The guest list reads like a cross-section of the era: Charlie Chaplin, Marshal Joseph Joffre, Marshal Ferdinand Foch, the writer André Malraux, and Empress Nam Phuong. Then history got to work on the building. Between 1945 and 1951 it was damaged in the fighting and sold to a Vietnamese businessman, Nguyen Van Yen. From 1957 to 1989 — more than thirty years, longer than its entire run as a French hotel — it housed Hue University. Students sat lessons in rooms built for European travellers. From 1989 to 1994 it declined into a budget guesthouse. In 1997, after renovation, it reopened as the three-star Saigon Morin, and in 2002 it was upgraded to four stars. Few buildings in Hue tell the twentieth century as compactly as this one. It was not destroyed and it was not rebuilt as a monument. It was simply put to whatever use the times required. As you continue along Lê Lợi, keep this in mind: almost everything on this street has done a different job from the one it does now.",
      },
      facts: [
        {
          label: { vi: "Mở cửa", en: "Opened" },
          value: { vi: "1901, tên Grand Hôtel de Huế", en: "1901, as the Grand Hôtel de Hué" },
        },
        {
          label: { vi: "Gia đình Morin", en: "The Morin family" },
          value: { vi: "Mua lại năm 1906", en: "Bought it in 1906" },
        },
        {
          label: { vi: "Làm đại học", en: "As a university" },
          value: { vi: "1957–1989", en: "1957–1989" },
        },
        {
          label: { vi: "Khách nổi tiếng", en: "Notable guests" },
          value: { vi: "Charlie Chaplin, Nam Phương hoàng hậu", en: "Charlie Chaplin, Empress Nam Phuong" },
        },
      ],
      suggestedQuestions: [
        { vi: "Gia đình Morin là ai?", en: "Who were the Morin family?" },
        {
          vi: "Vì sao khách sạn lại thành trường đại học?",
          en: "Why did the hotel become a university?",
        },
      ],
      prediction: {
        id: "saigon-morin-predict",
        prompt: {
          vi: "Toà nhà này là khách sạn. Nhưng suốt hơn ba mươi năm nó được dùng vào việc hoàn toàn khác. Việc gì?",
          en: "This building is a hotel. But for more than thirty years it did something else entirely. What?",
        },
        options: [
          { vi: "Bệnh viện quân đội", en: "A military hospital" },
          { vi: "Cơ sở của Đại học Huế", en: "Buildings of Hue University" },
          { vi: "Trụ sở bưu điện tỉnh", en: "The provincial post office" },
        ],
        correctIndex: 1,
        reveal: {
          vi: "Từ 1957 đến 1989 — lâu hơn cả quãng thời gian nó làm khách sạn Pháp.",
          en: "From 1957 to 1989, longer than its entire run as a French hotel.",
        },
      },
      quiz: [
        {
          id: "saigon-morin-q1",
          prompt: {
            vi: "Trong thập niên 1920 và 1930, khách sạn Morin giữ vai trò gì ở Huế?",
            en: "Through the 1920s and 1930s, what role did the Morin play in Hue?",
          },
          options: [
            { vi: "Trụ sở hành chính của chính quyền thuộc địa", en: "The colonial government's administrative seat" },
            {
              vi: "Trung tâm sinh hoạt: chiếu phim, triển lãm, tiệc chiêu đãi",
              en: "The social centre: screenings, exhibitions and receptions",
            },
            { vi: "Bến tàu chính trên sông Hương", en: "The main landing on the Perfume River" },
          ],
          correctIndex: 1,
          hint: {
            vi: "Gia đình Morin đã thêm vào đây rạp chiếu phim và cả xưởng làm kem.",
            en: "The Morin family added a cinema here, and a line making ice cream.",
          },
          why: {
            vi: "Một khách sạn có rạp phim và xưởng kem không phục vụ khách trọ, mà phục vụ cả một cộng đồng cư dân châu Âu đang sống xa nhà.",
            en: "A hotel with a cinema and an ice cream works is not serving its guests; it is serving a resident European community a long way from home.",
          },
        },
        {
          id: "saigon-morin-q2",
          prompt: {
            vi: "Ai trong số những người sau từng là khách của khách sạn này?",
            en: "Which of these people stayed at this hotel?",
          },
          options: [
            { vi: "Charlie Chaplin", en: "Charlie Chaplin" },
            { vi: "Vua Bảo Đại lúc thoái vị", en: "Emperor Bao Dai on the day he abdicated" },
            { vi: "Kỹ sư Gustave Eiffel", en: "The engineer Gustave Eiffel" },
          ],
          correctIndex: 0,
          hint: {
            vi: "Câu chuyện kể tên ông cùng với hai vị thống chế Pháp và một nhà văn.",
            en: "The story names him alongside two French marshals and a novelist.",
          },
          why: {
            vi: "Danh sách khách cho thấy Huế thời ấy nằm trên tuyến đi lại của cả thế giới, chứ không phải một tỉnh lẻ khép kín.",
            en: "The guest list shows that Hue then sat on the world's travel routes, rather than being a closed provincial town.",
          },
        },
      ],
      // Vietnamese Wikipedia infobox, corroborated by the OpenStreetMap way
      // for the hotel (16.4665764, 107.5902996).
      coords: { latitude: 16.466576, longitude: 107.5903 },
      coordsVerified: false,
      triggerRadiusM: 35,
      sources: [
        {
          title: "Khách sạn Saigon Morin — Wikipedia tiếng Việt",
          url: "https://vi.wikipedia.org/wiki/Kh%C3%A1ch_s%E1%BA%A1n_Saigon_Morin",
        },
      ],
    },
    {
      id: "le-loi-hue.diem-phung-thi",
      order: 3,
      name: {
        vi: "Trung tâm Nghệ thuật Điềm Phùng Thị",
        en: "Diem Phung Thi Art Centre",
      },
      summary: {
        vi: "Một nữ nha sĩ ở Pháp trở thành nhà điêu khắc, rồi gửi cả đời tác phẩm về tặng Huế.",
        en: "A dentist in France who became a sculptor, then sent her life's work home to Hue.",
      },
      story: {
        vi: "Những nơi khác trên con đường này là công trình của người Pháp, ít nhiều khoác lên mình dáng vẻ Việt. Chỗ này thì ngược lại. Toà nhà số 17 Lê Lợi được xây năm 1940, nằm trong danh mục hai mươi bảy công trình kiến trúc Pháp tiêu biểu mà tỉnh Thừa Thiên Huế đang bảo tồn. Nhưng thứ nó giữ bên trong là tác phẩm của một người phụ nữ Việt Nam đã sống gần trọn đời ở Pháp, và cuối cùng gửi tất cả về đây. Bà tên thật là Phùng Thị Cúc, sinh năm 1920 tại làng Châu Ê ngoại thành Huế. Năm 1946 bà tốt nghiệp nha khoa tại trường Đại học Y khoa Hà Nội, khoá đầu tiên của nhà nước Việt Nam Dân chủ Cộng hoà. Vì bệnh, bà được đưa sang Pháp điều trị, rồi ở lại học tiếp và lấy bằng nha khoa lần thứ hai. Bà kết hôn với một đồng nghiệp là ông Bửu Điềm; cái tên Điềm Phùng Thị ra đời từ đó, tên chồng đặt trước họ mình. Mãi đến năm 1959 bà mới đến với điêu khắc, khi đã gần bốn mươi tuổi. Bảy năm sau, triển lãm đầu tiên của bà được công chúng Pháp đón nhận nồng nhiệt. Điều làm nên tên tuổi Điềm Phùng Thị là một thứ ngôn ngữ riêng. Bà bắt đầu từ những mẩu gỗ thừa người ta vứt đi ở xưởng mỹ thuật, hình dạng hoàn toàn ngẫu nhiên. Từ đống vụn ấy bà chọn ra mười ký hiệu, rồi rút gọn còn bảy mô đun hình học. Chỉ với bảy hình ấy, thay đổi kích thước, vị trí, màu sắc và chất liệu, bà lắp ghép nên vô số hình tượng. Nhà phê bình Raymond Cogniat gọi đó là một bảng mẫu tự; giáo sư Trần Văn Khê gọi là bảy nốt nhạc. Năm 1991 tên bà được ghi vào từ điển Larousse trong danh sách những tài năng lớn của nghệ thuật thế kỷ hai mươi. Rồi bà mang tác phẩm về nước. Trung tâm mang tên bà lập năm 1993 ở số 1 Phan Bội Châu, và tháng 4 năm 2018 chuyển về chính toà nhà bạn đang đứng trước. Nơi đây giữ 367 tác phẩm, tất cả đều do bà tặng cho nhân dân thành phố Huế. Bà mất năm 2002. Bên kia sông, triều đình quyết định ai được nhớ đến. Ở đây, một người tự quyết định điều đó cho chính mình — bằng cách cho đi.",
        en: "Everything else on this street is a French building wearing some amount of Vietnamese dress. This one runs the other way. The house at 17 Lê Lợi was built in 1940 and sits on the province's list of twenty-seven representative French buildings being preserved in Hue. What it holds is the work of a Vietnamese woman who spent almost her whole life in France and sent all of it home. She was born Phùng Thị Cúc in 1920 in Châu Ê village outside Hue. In 1946 she qualified as a dentist at the Hanoi Medical University, in the first graduating class of the Democratic Republic of Vietnam. Illness sent her to France for treatment; she stayed, studied on, and qualified in dentistry a second time. She married a colleague, Bửu Điềm, and the name Điềm Phùng Thị comes from that — his name set before her own. Only in 1959 did she come to sculpture, by then nearly forty. Seven years later her first exhibition was received warmly by the French public. What made her name was a language of her own. She began with offcuts of scrap wood thrown away at an art workshop, shapes that were purely accidental. Out of that rubbish she picked ten signs, then pared them down to seven geometric modules. With those seven alone — changed in size, position, colour and material — she assembled an endless number of figures. The critic Raymond Cogniat called it an alphabet; Professor Trần Văn Khê called it seven musical notes. In 1991 her name entered the Larousse dictionary among the great talents of twentieth-century art. Then she brought the work home. The centre named after her was founded in 1993 at 1 Phan Bội Châu, and in April 2018 it moved into the building you are standing in front of. It holds 367 works, every one of them given by her to the people of Hue. She died in 2002. Across the river, a court decided who would be remembered. Here, someone decided it for herself, by giving everything away.",
      },
      facts: [
        {
          label: { vi: "Tên thật", en: "Real name" },
          value: { vi: "Phùng Thị Cúc (1920–2002)", en: "Phùng Thị Cúc (1920–2002)" },
        },
        {
          label: { vi: "Đến với điêu khắc", en: "Came to sculpture" },
          value: { vi: "Năm 1959, khi gần bốn mươi tuổi", en: "In 1959, at nearly forty" },
        },
        {
          label: { vi: "Ngôn ngữ tạo hình", en: "Her visual language" },
          value: { vi: "Bảy mô đun hình học", en: "Seven geometric modules" },
        },
        {
          label: { vi: "Toà nhà", en: "The building" },
          value: { vi: "Xây năm 1940, trung tâm dời về tháng 4/2018", en: "Built 1940; the centre moved here in April 2018" },
        },
      ],
      suggestedQuestions: [
        { vi: "Bảy mô đun của bà là gì?", en: "What are her seven modules?" },
        {
          vi: "Vì sao bà mang tác phẩm về Huế?",
          en: "Why did she bring her work back to Hue?",
        },
      ],
      prediction: {
        id: "diem-phung-thi-predict",
        prompt: {
          vi: "Trước khi trở thành nhà điêu khắc, Điềm Phùng Thị đã làm một nghề hoàn toàn khác trong nhiều năm. Nghề gì?",
          en: "Before she became a sculptor, Điềm Phùng Thị spent years in an entirely different profession. Which one?",
        },
        options: [
          { vi: "Nha sĩ", en: "A dentist" },
          { vi: "Giáo viên dạy vẽ", en: "A drawing teacher" },
          { vi: "Nhà báo", en: "A journalist" },
        ],
        correctIndex: 0,
        reveal: {
          vi: "Bà lấy bằng nha khoa hai lần — ở Hà Nội năm 1946 và sau đó ở Pháp — trước khi cầm đến khối gỗ đầu tiên.",
          en: "She qualified in dentistry twice — in Hanoi in 1946 and again in France — before she ever picked up a block of wood.",
        },
      },
      quiz: [
        {
          id: "diem-phung-thi-q1",
          prompt: {
            vi: "Bảy mô đun làm nên ngôn ngữ điêu khắc của bà khởi đầu từ đâu?",
            en: "Where did the seven modules of her sculptural language begin?",
          },
          options: [
            {
              vi: "Từ những mẩu gỗ thừa bị vứt đi ở xưởng mỹ thuật",
              en: "From offcuts of scrap wood thrown away at an art workshop",
            },
            {
              vi: "Từ hoa văn chạm khắc trong Đại Nội",
              en: "From the carved motifs inside the Imperial City",
            },
            {
              vi: "Từ bảy chữ cái trong bảng chữ quốc ngữ",
              en: "From seven letters of the Vietnamese alphabet",
            },
          ],
          correctIndex: 0,
          hint: {
            vi: "Câu chuyện kể rằng bà chọn ra mười ký hiệu từ một đống vụn, rồi rút xuống còn bảy.",
            en: "The story says she picked ten signs out of a pile of rubbish, then pared them down to seven.",
          },
          why: {
            vi: "Chi tiết ấy là toàn bộ tinh thần của bà: vật liệu rẻ nhất, ngẫu nhiên nhất, bị bỏ đi — qua tay bà thành một hệ ngôn ngữ đủ dùng cả đời.",
            en: "That detail is the whole of her method: the cheapest, most accidental, most discarded material becomes a language broad enough to last a lifetime.",
          },
        },
        {
          id: "diem-phung-thi-q2",
          prompt: {
            vi: "Vì sao bộ sưu tập tác phẩm của bà lại nằm ở Huế?",
            en: "Why is the collection of her work in Hue at all?",
          },
          options: [
            {
              vi: "Chính bà tặng lại cho nhân dân thành phố Huế",
              en: "She gave it to the people of Hue herself",
            },
            {
              vi: "Nhà nước mua lại từ các phòng tranh ở Pháp",
              en: "The state bought it back from galleries in France",
            },
            {
              vi: "Gia đình bán đấu giá sau khi bà qua đời",
              en: "Her family auctioned it after her death",
            },
          ],
          correctIndex: 0,
          hint: {
            vi: "Trung tâm mang tên bà đã mở từ năm 1993, khi bà còn sống.",
            en: "The centre named after her opened in 1993, while she was still alive.",
          },
          why: {
            vi: "Bà không để người khác quyết định số phận tác phẩm của mình. Đó là điều phân biệt nơi này với mọi bộ sưu tập khác trong thành phố.",
            en: "She did not leave the fate of her work to anyone else to decide. That is what separates this collection from every other one in the city.",
          },
        },
      ],
      // OpenStreetMap way 118540998, tagged `17 Lê Lợi` and
      // `building:architecture=french_colonial`. A second OSM node carrying a
      // misspelt version of the name sits 1.3 km south-west with no address on
      // it; the addressed building way is the one to trust.
      coords: { latitude: 16.466972, longitude: 107.58956 },
      coordsVerified: false,
      triggerRadiusM: 30,
      sources: [
        {
          title: "Trung tâm Nghệ thuật Điềm Phùng Thị — Tiểu sử",
          url: "https://diemphungthiartfoundation.com/tacgia/tieu-su/",
        },
        {
          title: "Trung tâm Nghệ thuật Điềm Phùng Thị — Giới thiệu trung tâm",
          url: "https://diemphungthiartfoundation.com/about-us/trung-tam-nghe-thuat-diem-phung-thi/",
        },
        {
          title: "Điềm Phùng Thị — Wikipedia tiếng Việt",
          url: "https://vi.wikipedia.org/wiki/%C4%90i%E1%BB%81m_Ph%C3%B9ng_Th%E1%BB%8B",
        },
      ],
    },
    {
      id: "le-loi-hue.hai-ba-trung",
      order: 4,
      name: { vi: "Trường THPT Hai Bà Trưng", en: "Hai Ba Trung High School" },
      summary: {
        vi: "Trường Đồng Khánh cũ, mở năm 1917 — trường nữ trung học duy nhất cho cả mười ba tỉnh Trung Kỳ.",
        en: "The old Dong Khanh school, opened 1917 — the only girls' secondary school for all thirteen provinces of central Vietnam.",
      },
      story: {
        vi: "Ngay cạnh Quốc Học, ở số 14 Lê Lợi, là ngôi trường mà người Huế vẫn quen gọi là Trường Hồng. Cái tên ấy đến từ màu vôi: các dãy nhà được quét vôi màu hồng thắm, và giữ nguyên lối kiến trúc thời Pháp gần như không đổi cho tới nay. Khuôn viên rộng 4,85 hecta. Trường mở ngày 15 tháng 7 năm 1917 với tên Trường Cao đẳng Tiểu học Đồng Khánh, đặt theo tên vua Đồng Khánh. Điều quan trọng nhất về nó nằm ở phạm vi: đây là trường nữ sinh bậc trung học đầu tiên và duy nhất phục vụ toàn bộ mười ba tỉnh Trung Kỳ dưới thời Pháp thuộc. Một nữ sinh muốn học tiếp sau bậc tiểu học, dù ở Thanh Hoá hay Bình Thuận, thì đây là nơi duy nhất. Nếu Quốc Học ngay bên cạnh là nơi đào tạo tầng lớp công chức và chính khách, thì trường này là nơi mở ra khả năng ấy cho một nửa dân số vốn trước đó không có cửa. Tên trường đổi theo thời cuộc, và trình tự ấy đọc như một biên niên sử rút gọn: Đồng Khánh từ 1919 đến 1955; Trường Nữ Trung học Đồng Khánh từ 1955 đến 1975, khi nam sinh không được nhận; Trường Phổ thông trung học Trưng Trắc từ 1975 đến 1982, khi trường bắt đầu nhận cả nam lẫn nữ; rồi Hai Bà Trưng từ 1982 đến nay, có thêm bậc trung học cơ sở trong giai đoạn 1992–2004. Còn một chi tiết nữa đáng nhớ. Nữ sinh ở đây ban đầu mặc áo dài tím, sau đó đổi sang màu xanh nước biển trong thời Pháp. Hình ảnh nữ sinh Đồng Khánh trong tà áo dài đi dọc bờ sông Hương là một trong những hình ảnh bền nhất mà Huế tự kể về mình — và nó bắt đầu từ ngôi trường ngay trước mặt bạn.",
        en: "Next door to Quoc Hoc, at 14 Lê Lợi, stands the school everyone in Hue calls the Pink School. The name comes from the paint: the buildings were coated in deep pink lime wash, and their French colonial design has survived largely unchanged. The campus covers 4.85 hectares. It opened on 15 July 1917 as Trường Cao đẳng Tiểu học Đồng Khánh, named after Emperor Dong Khanh. The most important thing about it is its catchment. This was the first and only girls' secondary school serving all thirteen provinces of central Vietnam under French rule. A girl who wanted to continue past primary school — whether she lived in Thanh Hoa or Binh Thuan — came here or went nowhere. If Quoc Hoc next door trained the province's civil servants and politicians, this school opened that possibility to half the population who had previously had no route to it at all. Its names changed with the times, and the sequence reads as a compressed chronicle: Dong Khanh from 1919 to 1955; Dong Khanh Girls' Secondary School from 1955 to 1975, when boys were excluded; Trung Trac High School from 1975 to 1982, when it became coeducational; and Hai Ba Trung from 1982 onward, with lower secondary grades added between 1992 and 2004. One more detail is worth carrying away. The pupils here first wore purple ao dai, later changing to navy blue during the French period. The image of Dong Khanh schoolgirls walking the bank of the Perfume River in ao dai is among the most durable pictures Hue tells about itself — and it starts at the school in front of you.",
      },
      facts: [
        {
          label: { vi: "Mở cửa", en: "Opened" },
          value: { vi: "15/7/1917, tên Đồng Khánh", en: "15 July 1917, as Dong Khanh" },
        },
        {
          label: { vi: "Phạm vi tuyển sinh", en: "Catchment" },
          value: { vi: "Toàn bộ 13 tỉnh Trung Kỳ", en: "All thirteen provinces of central Vietnam" },
        },
        {
          label: { vi: "Tên gọi dân gian", en: "Local name" },
          value: { vi: "Trường Hồng, do màu vôi hồng thắm", en: "The Pink School, for its deep pink lime wash" },
        },
        {
          label: { vi: "Đồng phục ban đầu", en: "Original uniform" },
          value: { vi: "Áo dài tím, sau đổi xanh nước biển", en: "Purple ao dai, later navy blue" },
        },
      ],
      suggestedQuestions: [
        {
          vi: "Vì sao chỉ có một trường nữ cho cả Trung Kỳ?",
          en: "Why was there only one girls' school for all of central Vietnam?",
        },
        { vi: "Tên trường đã đổi bao nhiêu lần?", en: "How many times has the school been renamed?" },
      ],
      prediction: {
        id: "hai-ba-trung-predict",
        prompt: {
          vi: "Trường mở năm 1917. Bạn đoán nó phục vụ khu vực nào?",
          en: "The school opened in 1917. What area would you guess it served?",
        },
        options: [
          { vi: "Chỉ riêng thành phố Huế", en: "The city of Hue alone" },
          { vi: "Toàn bộ mười ba tỉnh Trung Kỳ", en: "All thirteen provinces of central Vietnam" },
          { vi: "Chỉ con em các gia đình trong hoàng tộc", en: "Only girls from the royal family" },
        ],
        correctIndex: 1,
        reveal: {
          vi: "Đây là trường nữ bậc trung học đầu tiên và duy nhất của cả Trung Kỳ thời Pháp thuộc.",
          en: "It was the first and only girls' secondary school in central Vietnam under French rule.",
        },
      },
      quiz: [
        {
          id: "hai-ba-trung-q1",
          prompt: {
            vi: "Vì sao trường được người Huế gọi là Trường Hồng?",
            en: "Why do people in Hue call this the Pink School?",
          },
          options: [
            { vi: "Vì hàng phượng hồng trồng dọc lối vào", en: "For the pink blossom trees along its drive" },
            { vi: "Vì các dãy nhà được quét vôi màu hồng thắm", en: "Because the buildings are washed in deep pink lime" },
            { vi: "Vì đồng phục nữ sinh màu hồng", en: "Because the school uniform was pink" },
          ],
          correctIndex: 1,
          hint: {
            vi: "Câu chuyện nói rõ màu ấy nằm trên tường, không phải trên áo.",
            en: "The story is explicit that the colour is on the walls, not on the uniform.",
          },
          why: {
            vi: "Đồng phục thì lại là màu tím, rồi đổi sang xanh nước biển — nên cái tên đến từ kiến trúc chứ không từ học sinh.",
            en: "The uniform was purple, and later navy — so the nickname comes from the architecture rather than from the pupils.",
          },
        },
        {
          id: "hai-ba-trung-q2",
          prompt: {
            vi: "Thay đổi lớn nào đến với trường sau năm 1975?",
            en: "What changed at the school after 1975?",
          },
          options: [
            { vi: "Trường bắt đầu nhận cả nam sinh", en: "It began admitting boys" },
            { vi: "Trường chuyển sang một địa điểm mới", en: "It moved to a new site" },
            { vi: "Trường ngừng dạy bậc trung học", en: "It stopped teaching at secondary level" },
          ],
          correctIndex: 0,
          hint: {
            vi: "Trong giai đoạn 1955–1975, trường chỉ nhận nữ sinh.",
            en: "Between 1955 and 1975 the school admitted girls only.",
          },
          why: {
            vi: "Cùng lúc đó trường đổi tên thành Trưng Trắc, rồi thành Hai Bà Trưng — bỏ tên một vị vua nhà Nguyễn để lấy tên hai người phụ nữ đã khởi nghĩa chống ngoại xâm.",
            en: "It was renamed Trung Trac at the same time, then Hai Ba Trung — dropping a Nguyen emperor's name for that of two women who led a revolt against foreign rule.",
          },
        },
      ],
      // OpenStreetMap campus polygon, projected onto Lê Lợi: the centroid lies
      // 172 m inside the grounds.
      coords: { latitude: 16.461867, longitude: 107.58429 },
      coordsVerified: false,
      triggerRadiusM: 40,
      sources: [
        {
          title: "Trường THPT Hai Bà Trưng, Huế — Wikipedia tiếng Việt",
          url: "https://vi.wikipedia.org/wiki/Tr%C6%B0%E1%BB%9Dng_Trung_h%E1%BB%8Dc_ph%E1%BB%95_th%C3%B4ng_Hai_B%C3%A0_Tr%C6%B0ng,_Hu%E1%BA%BF",
        },
      ],
    },
    {
      id: "le-loi-hue.bia-quoc-hoc",
      order: 5,
      name: { vi: "Bia Quốc Học", en: "Bia Quoc Hoc (Monument aux Morts)" },
      summary: {
        vi: "Đài tưởng niệm 1920, dựng theo lối bình phong thời Nguyễn — và những cái tên trên đó đã bị xoá.",
        en: "A 1920 war memorial built as a Nguyen screen wall — and the names on it have been erased.",
      },
      story: {
        vi: "Công trình nhỏ quay mặt ra sông này thường được gọi là Bia Quốc Học, vì nó đứng ngay trước cổng trường Quốc Học. Tên chính thức của nó là Đài tưởng niệm chiến sĩ trận vong, dựng năm 1920. Nó tưởng niệm những người lính Pháp và người Trung Kỳ đã chết khi phục vụ nước Pháp trong Thế chiến thứ nhất — một cuộc chiến diễn ra cách đây gần một vạn cây số, mà người Trung Kỳ được đưa sang để dự phần. Điều đáng chú ý đầu tiên là hình dáng. Đây là một đài tưởng niệm của người Pháp, nhưng không mang dáng dấp một đài tưởng niệm châu Âu. Nó được dựng như một tấm bình phong lớn hai tầng, có mái che, đặt trên nền hai cấp, trang trí bằng những mô-típ quen thuộc của mỹ thuật thời Nguyễn: rồng, kỳ lân, chữ thọ, và bộ tứ quân tử mai, lan, cúc, trúc. Một chính quyền thuộc địa muốn tưởng niệm người chết của mình đã chọn mượn ngôn ngữ trang trí của triều đình mà nó đang cai trị. Điều đáng chú ý thứ hai là những cái tên. Ban đầu, mặt trước đài khắc tên những người lính Pháp, mặt sau khắc tên những người lính Việt từ Trung Kỳ. Sau khi chế độ thuộc địa kết thúc, toàn bộ các tên ấy bị đục bỏ. Bản thân công trình thì được giữ lại, vì giá trị kiến trúc và văn hoá của nó. Nên hôm nay bạn đang đứng trước một đài tưởng niệm không còn tưởng niệm ai cụ thể nữa. Nếu bạn đã đi Đại Nội, hãy nhớ lại Thế Miếu: ở đó, triều đình quyết định vị vua nào được có án thờ, và ba vị chống Pháp mãi đến năm 1958 mới được thêm vào. Ở đây, phía bên kia sông, một chính quyền khác cũng ra quyết định tương tự, rồi một chính quyền khác nữa lại đảo ngược nó. Hai bờ sông Hương, hai cách chọn người để nhớ.",
        en: "The small structure facing the river here is usually called Bia Quoc Hoc, because it stands directly in front of the gates of Quoc Hoc school. Its formal name is the Monument to Fallen Soldiers, and it was built in 1920. It commemorates French and Vietnamese soldiers from central Vietnam who died serving France in the First World War — a war fought some ten thousand kilometres away, into which men from this province were brought. The first thing worth noticing is its shape. This is a French memorial that looks nothing like a European one. It was built as a large two-tiered screen wall with a protective roof, standing on a two-step platform, decorated with motifs from Nguyen court art: dragons, qilins, the character for longevity, and the four gentlemen — plum, orchid, chrysanthemum and bamboo. A colonial administration wanting to honour its dead chose to borrow the decorative language of the court it was governing. The second thing worth noticing is the names. Originally the front face carried the names of the French soldiers and the rear face the names of the Vietnamese soldiers from central Vietnam. After colonial rule ended, all of those inscriptions were chiselled away. The structure itself was kept, for its architectural and cultural value. So you are standing in front of a memorial that no longer commemorates anybody in particular. If you have walked Dai Noi, think back to The Mieu: there, the court decided which emperors received an altar, and three who had resisted French rule were only added in 1958. Here, on the other side of the river, a different administration made the same kind of decision, and a later one reversed it. Two banks of the Perfume River, two ways of choosing who is remembered.",
      },
      facts: [
        {
          label: { vi: "Năm dựng", en: "Built" },
          value: { vi: "1920", en: "1920" },
        },
        {
          label: { vi: "Tưởng niệm", en: "Commemorates" },
          value: {
            vi: "Lính Pháp và lính Trung Kỳ chết trong Thế chiến I",
            en: "French and central Vietnamese soldiers who died in the First World War",
          },
        },
        {
          label: { vi: "Kiến trúc", en: "Form" },
          value: { vi: "Bình phong hai tầng, mô-típ thời Nguyễn", en: "Two-tiered screen wall, Nguyen-era motifs" },
        },
        {
          label: { vi: "Các tên khắc", en: "The inscriptions" },
          value: { vi: "Bị đục bỏ sau thời thuộc địa", en: "Chiselled off after colonial rule" },
        },
      ],
      suggestedQuestions: [
        {
          vi: "Vì sao đài lại mang hình bình phong Việt Nam?",
          en: "Why does a French memorial take a Vietnamese form?",
        },
        { vi: "Vì sao các tên bị xoá đi?", en: "Why were the names erased?" },
      ],
      prediction: {
        id: "bia-quoc-hoc-predict",
        prompt: {
          vi: "Đài này do chính quyền thuộc địa Pháp dựng năm 1920. Bạn đoán nó có hình dáng thế nào?",
          en: "The French colonial administration built this memorial in 1920. What shape would you expect it to take?",
        },
        options: [
          { vi: "Một cột đá cao kiểu đài tưởng niệm châu Âu", en: "A tall stone column, like a European war memorial" },
          {
            vi: "Một tấm bình phong hai tầng theo lối mỹ thuật thời Nguyễn",
            en: "A two-tiered screen wall in the style of Nguyen court art",
          },
          { vi: "Một nhà nguyện nhỏ theo kiểu Pháp", en: "A small French-style chapel" },
        ],
        correctIndex: 1,
        reveal: {
          vi: "Rồng, kỳ lân, chữ thọ, và bộ tứ mai lan cúc trúc — toàn bộ ngôn ngữ trang trí của triều đình bên kia sông.",
          en: "Dragons, qilins, the longevity character and the four gentlemen — the entire decorative language of the court across the river.",
        },
      },
      quiz: [
        {
          id: "bia-quoc-hoc-q1",
          prompt: {
            vi: "Điều gì đã xảy ra với những cái tên khắc trên đài sau khi chế độ thuộc địa kết thúc?",
            en: "What happened to the names carved on the monument after colonial rule ended?",
          },
          options: [
            { vi: "Được dịch sang tiếng Việt và khắc lại", en: "They were translated into Vietnamese and recarved" },
            { vi: "Bị đục bỏ, nhưng công trình được giữ lại", en: "They were chiselled off, but the structure was kept" },
            { vi: "Được chuyển vào bảo tàng cùng với đài", en: "They were moved into a museum along with the monument" },
          ],
          correctIndex: 1,
          hint: {
            vi: "Công trình được giữ vì giá trị kiến trúc, chứ không vì nội dung khắc trên nó.",
            en: "The structure was kept for its architecture, not for what was written on it.",
          },
          why: {
            vi: "Kết quả là một đài tưởng niệm không còn tưởng niệm ai cụ thể. Xoá một cái tên dễ hơn phá một công trình, và cũng đủ để đổi ý nghĩa của nó.",
            en: "The result is a memorial that no longer commemorates anyone in particular. Erasing a name is easier than demolishing a building, and enough to change what it means.",
          },
        },
        {
          id: "bia-quoc-hoc-q2",
          prompt: {
            vi: "Đài tưởng niệm này được dựng để nhớ những người chết trong cuộc chiến nào?",
            en: "Which war does this monument commemorate the dead of?",
          },
          options: [
            { vi: "Thế chiến thứ nhất", en: "The First World War" },
            { vi: "Thế chiến thứ hai", en: "The Second World War" },
            { vi: "Chiến sự tại Huế năm 1968", en: "The fighting in Hue in 1968" },
          ],
          correctIndex: 0,
          hint: {
            vi: "Đài dựng năm 1920, ngay sau khi cuộc chiến ấy kết thúc.",
            en: "The monument went up in 1920, just after that war ended.",
          },
          why: {
            vi: "Người Trung Kỳ được đưa sang châu Âu để dự một cuộc chiến cách nhà gần một vạn cây số. Đài này là dấu vết còn lại của việc đó ở Huế.",
            en: "Men from central Vietnam were shipped to Europe for a war some ten thousand kilometres from home. This monument is what remains of that in Hue.",
          },
        },
      ],
      // OpenStreetMap, node tagged `historic=memorial`. It sits 48 m off Lê
      // Lợi, so this one needs no projection.
      coords: { latitude: 16.460945, longitude: 107.582534 },
      coordsVerified: false,
      // Tight, because Quoc Hoc sits only about 60 m away across the street.
      triggerRadiusM: 30,
      sources: [
        {
          title: "Bia Quốc Học — Wikipedia tiếng Việt",
          url: "https://vi.wikipedia.org/wiki/Bia_Qu%E1%BB%91c_H%E1%BB%8Dc",
        },
      ],
    },
    {
      id: "le-loi-hue.quoc-hoc",
      order: 6,
      name: { vi: "Trường Quốc Học Huế", en: "Quoc Hoc High School" },
      summary: {
        vi: "Trường lập năm 1896 theo lệnh vua Thành Thái — nơi đã dạy cả Hồ Chí Minh lẫn Ngô Đình Diệm.",
        en: "Founded by decree of Emperor Thanh Thai in 1896 — it taught both Ho Chi Minh and Ngo Dinh Diem.",
      },
      story: {
        vi: "Những dãy nhà quét vôi đỏ sau cánh cổng này thuộc về ngôi trường được lập ngày 23 tháng 10 năm 1896, theo lệnh vua Thành Thái, với tên ban đầu là Pháp tự Quốc học Trường môn. Nghị định của Toàn quyền Đông Dương ký ngày 18 tháng 11 cùng năm. Hiệu trưởng đầu tiên là Ngô Đình Khả. Trường được dựng trên nền cũ của Thuỷ sư Đô đốc phủ, một căn cứ thuỷ quân có từ năm 1806 — nghĩa là mảnh đất này đã phục vụ triều đình trước khi phục vụ nhà trường. Khuôn viên rộng 5,6 hecta. Khoảng năm 1915, khi trường chuyển từ bậc tiểu học lên bậc trung học, các dãy nhà được xây lại bằng gạch và lợp ngói, và đó là hình dáng còn đến hôm nay. Điều làm ngôi trường này khác thường không nằm ở kiến trúc. Nó nằm ở danh sách học trò. Nguyễn Tất Thành — sau này là Hồ Chí Minh — học ở đây và bị đuổi học năm 1908. Ngô Đình Diệm, tổng thống đầu tiên của Việt Nam Cộng hoà, cũng từng học ở đây. Cùng với họ là Võ Nguyên Giáp, Phạm Văn Đồng, Trần Phú; các nhà thơ Xuân Diệu, Tố Hữu, Huy Cận; các nhà khoa học và giáo dục Tạ Quang Bửu, Đào Duy Anh. Nói cách khác, phần lớn những người sẽ đứng ở hai phía đối lập nhau trong thế kỷ hai mươi của Việt Nam đều đã từng ngồi trong cùng những phòng học này, chỉ cách nhau vài khoá. Đó là điều đáng dừng lại một chút. Trường được người Pháp lập ra để đào tạo một tầng lớp công chức phục vụ bộ máy thuộc địa. Nó đã làm đúng việc ấy — và đồng thời đào tạo ra những người sẽ chấm dứt bộ máy đó. Một nền giáo dục không bao giờ chỉ tạo ra thứ mà người lập nó mong đợi. Trường được công nhận là di tích lịch sử của thành phố Huế từ năm 1990.",
        en: "The red-washed buildings behind this gate belong to a school founded on 23 October 1896 by order of Emperor Thanh Thai, under the original name Pháp tự Quốc học Trường môn. The Governor-General of Indochina signed the corresponding decree on 18 November that year. Its first principal was Ngo Dinh Kha. The school was built on the site of the former Admiral's Palace, a royal naval base dating to 1806 — this ground served the court before it served the school. The campus covers 5.6 hectares. Around 1915, as the school moved from primary to secondary teaching, its buildings were rebuilt in brick and tile, and that is broadly what you see today. What makes this school remarkable is not its architecture. It is the register. Nguyen Tat Thanh — later Ho Chi Minh — studied here and was dismissed in 1908. Ngo Dinh Diem, the first president of the Republic of Vietnam, was also a pupil. So were Vo Nguyen Giap, Pham Van Dong and Tran Phu; the poets Xuan Dieu, To Huu and Huy Can; the scholars Ta Quang Buu and Dao Duy Anh. Put differently: most of the people who would end up on opposing sides of Vietnam's twentieth century sat in these same classrooms, a few years apart from one another. That is worth pausing on. The French established this school to produce a class of civil servants for the colonial administration. It did exactly that — and it also produced the people who would bring that administration to an end. An education never produces only what its founders intended. The school has been recognised as a historic site of Hue city since 1990.",
      },
      facts: [
        {
          label: { vi: "Thành lập", en: "Founded" },
          value: { vi: "23/10/1896, lệnh vua Thành Thái", en: "23 Oct 1896, by decree of Thanh Thai" },
        },
        {
          label: { vi: "Hiệu trưởng đầu tiên", en: "First principal" },
          value: { vi: "Ngô Đình Khả", en: "Ngo Dinh Kha" },
        },
        {
          label: { vi: "Nền đất cũ", en: "Earlier use of the site" },
          value: { vi: "Thuỷ sư Đô đốc phủ, từ 1806", en: "The Admiral's Palace, from 1806" },
        },
        {
          label: { vi: "Xây lại bằng gạch ngói", en: "Rebuilt in brick and tile" },
          value: { vi: "Khoảng 1915", en: "Around 1915" },
        },
      ],
      suggestedQuestions: [
        {
          vi: "Vì sao nhiều nhân vật lịch sử cùng học ở đây?",
          en: "Why did so many historical figures study here?",
        },
        { vi: "Trước khi là trường, đất này dùng làm gì?", en: "What was this land before it was a school?" },
      ],
      prediction: {
        id: "quoc-hoc-predict",
        prompt: {
          vi: "Người Pháp lập trường này để đào tạo công chức cho bộ máy thuộc địa. Kết quả thực tế ra sao?",
          en: "The French founded this school to train civil servants for the colonial administration. How did that turn out?",
        },
        options: [
          {
            vi: "Trường đào tạo ra cả những người sẽ chấm dứt chính bộ máy ấy",
            en: "It also produced the people who would end that administration",
          },
          { vi: "Trường đóng cửa sau vài năm vì ít học sinh", en: "It closed after a few years for lack of pupils" },
          { vi: "Trường chỉ nhận con em quan lại người Pháp", en: "It only ever admitted the children of French officials" },
        ],
        correctIndex: 0,
        reveal: {
          vi: "Hồ Chí Minh, Ngô Đình Diệm, Võ Nguyên Giáp, Phạm Văn Đồng — cùng một ngôi trường, cách nhau vài khoá.",
          en: "Ho Chi Minh, Ngo Dinh Diem, Vo Nguyen Giap, Pham Van Dong — one school, a few years apart.",
        },
      },
      quiz: [
        {
          id: "quoc-hoc-q1",
          prompt: {
            vi: "Trường Quốc Học được lập theo lệnh của ai?",
            en: "On whose order was Quoc Hoc founded?",
          },
          options: [
            { vi: "Toàn quyền Đông Dương", en: "The Governor-General of Indochina" },
            { vi: "Vua Thành Thái", en: "Emperor Thanh Thai" },
            { vi: "Vua Khải Định", en: "Emperor Khai Dinh" },
          ],
          correctIndex: 1,
          hint: {
            vi: "Toàn quyền Đông Dương ký nghị định sau đó, vào tháng 11 cùng năm.",
            en: "The Governor-General signed his decree afterwards, in November of the same year.",
          },
          why: {
            vi: "Cùng vị vua ấy về sau bị buộc thoái vị và lưu đày năm 1907 — chính là lý do cầu Trường Tiền bị đổi tên.",
            en: "The same emperor was later forced from the throne and exiled in 1907 — which is why Truong Tien Bridge was renamed.",
          },
        },
        {
          id: "quoc-hoc-q2",
          prompt: {
            vi: "Vì sao các dãy nhà được xây lại bằng gạch ngói vào khoảng năm 1915?",
            en: "Why were the buildings rebuilt in brick and tile around 1915?",
          },
          options: [
            { vi: "Vì một trận bão phá hỏng các dãy nhà cũ", en: "Because a storm destroyed the earlier buildings" },
            {
              vi: "Vì trường chuyển từ bậc tiểu học lên bậc trung học",
              en: "Because the school moved from primary to secondary teaching",
            },
            { vi: "Vì trường phải nhường đất cho một doanh trại", en: "Because the school had to give up land to a barracks" },
          ],
          correctIndex: 1,
          hint: {
            vi: "Việc xây lại đi kèm một thay đổi về bậc học, không phải một tai nạn.",
            en: "The rebuilding came with a change in what was taught, not with an accident.",
          },
          why: {
            vi: "Một ngôi trường dạy bậc cao hơn thì cần phòng học bền hơn và nhiều hơn. Kiến trúc ở đây là hệ quả của chương trình học.",
            en: "A school teaching at a higher level needs more classrooms and sturdier ones. The architecture here follows from the curriculum.",
          },
        },
      ],
      // OpenStreetMap campus polygon, projected onto Lê Lợi — the centroid
      // itself lies 158 m inside the grounds, far enough that a visitor walking
      // the street would never enter the radius. Placed at the south-west end
      // of the frontage so it clears the memorial across the road by 118 m.
      coords: { latitude: 16.45998, longitude: 107.58207 },
      coordsVerified: false,
      triggerRadiusM: 40,
      sources: [
        {
          title: "Quốc Học – Huế High School for the Gifted — Wikipedia",
          url: "https://en.wikipedia.org/wiki/Qu%E1%BB%91c_H%E1%BB%8Dc_%E2%80%93_Hu%E1%BA%BF_High_School_for_the_Gifted",
        },
        {
          title: "Trường THPT chuyên Quốc Học – Huế — Wikipedia tiếng Việt",
          url: "https://vi.wikipedia.org/wiki/Tr%C6%B0%E1%BB%9Dng_Trung_h%E1%BB%8Dc_ph%E1%BB%95_th%C3%B4ng_chuy%C3%AAn_Qu%E1%BB%91c_H%E1%BB%8Dc",
        },
      ],
    },
  ],
};
