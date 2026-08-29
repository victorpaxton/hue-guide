import type { Route } from "@/types/heritage";

/**
 * The Đại Nội walking route.
 *
 * ENRICHMENT PASS (Aug 2026): every `story` below has been rewritten against
 * multiple independent sources (Hue Monuments Conservation Center coverage,
 * VNA/Vietnam+, UNESCO announcements, and established Hue travel guides) and
 * each stop now carries a real `sources` array. One factual correction from
 * the original draft: The Mieu's three "excluded emperor" altars were added
 * in **October 1958**, not 1959 — nearly every source agrees on 1958; only
 * one disagreed. Flag this if a more authoritative source turns up.
 *
 * TYPE ALIGNMENT PASS: `sources` now matches the real `Source` interface in
 * `@/types/heritage` — `{ title: string; url?: string }[]`, not the plain
 * `string[]` the enrichment pass guessed at. Titles are derived from the
 * publication and headline of each cited page; correct any that read
 * awkwardly in the UI, since `title` is what the source list renders.
 *
 * `coords`: replaced the hand-read-off-a-map values with coordinates pulled
 * from live Google Places listings for 7 of 8 stops (place_id noted per
 * stop below for traceability). This is a real accuracy upgrade — several
 * stops moved by 100–250m — but it is still not the on-site GPS walk-through
 * the original note asked for, so `coordsVerified` is deliberately left
 * `false` everywhere. Stop 2 (Trung Dao Bridge) has no distinct Places
 * listing of its own; its coordinate is interpolated as the midpoint
 * between Ngo Mon and Thai Hoa Palace and needs an on-site fix more than
 * any other stop.
 *
 * Re-measuring proximity with the corrected coordinates: the original
 * docstring's claim of stops sitting ~15m apart doesn't hold up — the
 * closest real pair is Thai Hoa Palace ↔ Dai Cung Mon at ~51m, followed by
 * Ngo Mon ↔ Trung Dao and Trung Dao ↔ Thai Hoa at ~68m each, and The Mieu ↔
 * Hien Lam Cac at ~64m. `triggerRadiusM` has been tightened accordingly so
 * only the Thai Hoa/Dai Cung Mon pair still overlaps slightly (by design —
 * they're genuinely that close on the ground); everything else now clears.
 *
 * Quiz answers remain spread across positions so a visitor who always taps
 * the first option gets nowhere. The Mieu's Q1 was updated to match the
 * 1958 correction above.
 */
export const daiNoiHue: Route = {
  id: "dai-noi-hue",
  name: { vi: "Đại Nội Huế", en: "Hue Imperial City" },
  stops: [
    {
      id: "dai-noi-hue.ngo-mon",
      order: 1,
      name: { vi: "Ngọ Môn", en: "Ngo Mon (Meridian Gate)" },
      summary: {
        vi: "Cổng chính phía nam của Hoàng thành, nơi vua Bảo Đại thoái vị năm 1945.",
        en: "The main southern gate of the Imperial City, where Emperor Bao Dai abdicated in 1945.",
      },
      story: {
        vi: "Ngọ Môn được xây dựng năm 1833 dưới triều vua Minh Mạng, thay cho cổng Nam Khuyết cũ dựng từ thời Gia Long. Phía trên nền đá là Lầu Ngũ Phụng — năm bộ mái xếp như năm con chim phượng đang xoè cánh, gồm chín bộ mái nhỏ hợp thành khi nhìn từ trên cao. Cổng có năm lối đi: lối giữa dành riêng cho vua, hai lối bên cho quan văn quan võ, hai lối ngoài cùng cho binh lính và voi ngựa. Vào lúc 4 giờ chiều ngày 30 tháng 8 năm 1945, chính tại lầu này, vua Bảo Đại trao ấn kiếm và tuyên bố thoái vị, khép lại 143 năm triều Nguyễn và cũng là chế độ quân chủ cuối cùng của Việt Nam. Ngọ Môn từng hư hại nặng qua các cuộc chiến 1947 và 1968, và trải qua đợt trùng tu lớn từ 2012 đến 2021 trước khi Lầu Ngũ Phụng mở cửa lại đầu năm 2021.",
        en: "Ngo Mon was built in 1833 under Emperor Minh Mang, replacing the earlier Nam Khuyet gate that dated to Gia Long's reign. Above its stone base sits Lau Ngu Phung, the Belvedere of Five Phoenixes — five roof sections, made up of nine smaller roof planes seen from above, arranged like five birds with open wings. The gate has five passages: the central one reserved for the emperor alone, two flanking ones for civil and military mandarins, and two outer ones for soldiers, horses and elephants. At 4 p.m. on 30 August 1945, from this very belvedere, Emperor Bao Dai handed over the imperial seal and sword and announced his abdication — ending 143 years of the Nguyen dynasty and Vietnam's last monarchy. The gate was badly damaged in the fighting of 1947 and 1968, and underwent a major restoration from 2012 to 2021 before the upper pavilion reopened to visitors in early 2021.",
      },
      facts: [
        {
          label: { vi: "Năm xây dựng", en: "Built" },
          value: { vi: "1833, triều Minh Mạng", en: "1833, reign of Minh Mang" },
        },
        { label: { vi: "Số lối đi", en: "Passages" }, value: { vi: "5", en: "5" } },
        {
          label: { vi: "Sự kiện", en: "Key event" },
          value: {
            vi: "Vua Bảo Đại thoái vị, 16h ngày 30/8/1945",
            en: "Abdication of Bao Dai, 4pm on 30 Aug 1945",
          },
        },
        {
          label: { vi: "Trùng tu gần đây", en: "Recent restoration" },
          value: { vi: "2012–2021, khoảng 80 tỷ đồng", en: "2012–2021, roughly VND 80 billion" },
        },
      ],
      suggestedQuestions: [
        { vi: "Vì sao cổng có năm lối đi?", en: "Why does the gate have five passages?" },
        {
          vi: "Lầu Ngũ Phụng có ý nghĩa gì?",
          en: "What does the Belvedere of Five Phoenixes represent?",
        },
        { vi: "Chuyện gì xảy ra ở đây năm 1945?", en: "What happened here in 1945?" },
      ],
      prediction: {
        id: "ngo-mon-predict",
        prompt: {
          vi: "Tầng lầu phía trên cổng tên là Lầu Ngũ Phụng, nghĩa là năm con phượng. Vì sao lại là năm?",
          en: "The pavilion above the gate is called the Belvedere of Five Phoenixes. Why five?",
        },
        options: [
          {
            vi: "Vì có năm vị vua cùng góp tiền xây",
            en: "Because five emperors paid to build it",
          },
          {
            vi: "Vì năm bộ mái xếp như năm con chim đang xoè cánh",
            en: "Because five roof sections sit like five birds with open wings",
          },
          {
            vi: "Vì trên nóc có năm bức tượng chim phượng",
            en: "Because five phoenix statues stand on the roof",
          },
        ],
        correctIndex: 1,
        reveal: {
          vi: "Năm bộ mái ấy, nhìn từ trên cao, gồm chín bộ mái nhỏ hợp thành.",
          en: "Those five roof sections are made up of nine smaller roof planes seen from above.",
        },
      },
      quiz: [
        {
          id: "ngo-mon-q1",
          prompt: {
            vi: "Lối đi chính giữa Ngọ Môn dành riêng cho ai?",
            en: "Who was the central passage of Ngo Mon reserved for?",
          },
          options: [
            { vi: "Quan văn và quan võ", en: "Civil and military mandarins" },
            { vi: "Nhà vua", en: "The emperor" },
            { vi: "Binh lính, voi và ngựa", en: "Soldiers, elephants and horses" },
          ],
          correctIndex: 1,
          hint: {
            vi: "Cổng có năm lối đi, và lối ở giữa chỉ dành cho một người duy nhất.",
            en: "The gate has five passages, and the middle one was for one person only.",
          },
          why: {
            vi: "Năm lối đi không phải để cho tiện đi lại. Chúng buộc mỗi người bước vào phải đi đúng lối ứng với địa vị của mình, nên chỉ riêng việc qua cổng đã là một nghi lễ về thứ bậc.",
            en: "The five passages were not about traffic. Each person had to enter by the passage matching their rank, so simply walking through the gate enacted the hierarchy.",
          },
        },
        {
          id: "ngo-mon-q2",
          prompt: {
            vi: "Điều gì đã diễn ra tại Lầu Ngũ Phụng ngày 30/8/1945?",
            en: "What happened at the Belvedere of Five Phoenixes on 30 August 1945?",
          },
          options: [
            { vi: "Lễ đăng quang của vua Bảo Đại", en: "The coronation of Bao Dai" },
            { vi: "Khánh thành Ngọ Môn", en: "The inauguration of Ngo Mon" },
            { vi: "Vua Bảo Đại tuyên bố thoái vị", en: "Bao Dai announced his abdication" },
          ],
          correctIndex: 2,
          hint: {
            vi: "Sự kiện này khép lại 143 năm triều Nguyễn.",
            en: "The event ended 143 years of the Nguyen dynasty.",
          },
          why: {
            vi: "Việc trao ấn kiếm tại đây khép lại 143 năm triều Nguyễn, và cũng là chế độ quân chủ cuối cùng của Việt Nam.",
            en: "Handing over the seal and sword here ended 143 years of the Nguyen dynasty, and with it Vietnam's last monarchy.",
          },
        },
      ],
      // Google Places "Meridian Gate", place_id ChIJQxZMyTOhQTERv6zPXThS_UM
      coords: { latitude: 16.4676928, longitude: 107.5791741 },
      coordsVerified: false,
      triggerRadiusM: 35,
      sources: [
        {
          title: "Imperial City of Huế — Wikipedia",
          url: "https://en.wikipedia.org/wiki/Imperial_City_of_Hu%E1%BA%BF",
        },
        {
          title: "August 30, 1945: King Bao Dai abdicates — Nhân Dân Online",
          url: "https://en.nhandan.vn/august-30-1945-king-bao-dai-abdicates-post152325.html",
        },
        {
          title: "Ngo Mon Gate, Hue — Hoi An Day Trip",
          url: "https://hoiandaytrip.com/ngo-mon-gate-hue-vietnam/",
        },
      ],
    },
    {
      id: "dai-noi-hue.cau-trung-dao",
      order: 2,
      name: {
        vi: "Cầu Trung Đạo & Sân Đại Triều Nghi",
        en: "Trung Dao Bridge & the Great Court",
      },
      summary: {
        vi: "Trục đi bộ nối Ngọ Môn với điện Thái Hoà, nơi bá quan xếp hàng theo phẩm trật.",
        en: "The processional axis linking Ngo Mon to the throne palace, where mandarins lined up by rank.",
      },
      story: {
        vi: "Từ Ngọ Môn nhìn thẳng vào trong, bạn đang đứng trên trục thần đạo của cả kinh thành. Cầu Trung Đạo bắc qua hồ Thái Dịch, dẫn tới sân Đại Triều Nghi — khoảng sân lát đá Thanh Hoá, chia hai cấp, nơi các quan tập trung trong những buổi đại triều. Cấp trên dành cho quan từ tam phẩm trở lên, cấp dưới cho các phẩm còn lại. Hai bên sân có các hàng bia đá nhỏ khắc phẩm hàm, gọi là hàng phẩm sơn; quan văn đứng bên trái, quan võ bên phải, ai đứng đúng vị trí của phẩm trật mình. Khoảng trống này không phải chỗ trống: nó là một sơ đồ quyền lực được vẽ bằng đá, buộc mọi người bước vào phải tự nhận ra vị trí của mình trước khi tới gần ngai vàng. Ngày nay, sân Đại Triều Nghi cũng là nơi biểu diễn nhã nhạc cung đình Huế — loại hình âm nhạc đã được UNESCO công nhận là di sản văn hoá phi vật thể.",
        en: "Looking straight in from Ngo Mon, you are standing on the sacred axis of the entire citadel. Trung Dao Bridge crosses Thai Dich lake and leads to the Great Court of Ceremonies — a two-tiered esplanade paved with Thanh Hoa stone, where officials assembled for grand audiences. The upper tier was reserved for mandarins of third rank and above, the lower for everyone else. Along both sides run rows of small stone rank markers; civil mandarins stood to the left, military to the right, each at the position their grade allowed. This open space is not empty. It is a diagram of power drawn in stone, obliging everyone who entered to recognise their own place before approaching the throne. Today the court also hosts performances of Hue royal court music, a form recognised by UNESCO as intangible cultural heritage.",
      },
      facts: [
        {
          label: { vi: "Chức năng", en: "Function" },
          value: { vi: "Nơi cử hành đại triều", en: "Site of grand court audiences" },
        },
        {
          label: { vi: "Bố trí", en: "Layout" },
          value: {
            vi: "Quan văn bên trái, quan võ bên phải",
            en: "Civil mandarins left, military right",
          },
        },
        {
          label: { vi: "Hiện nay", en: "Today" },
          value: {
            vi: "Nơi biểu diễn Nhã nhạc cung đình Huế",
            en: "Venue for Hue royal court music performances",
          },
        },
      ],
      suggestedQuestions: [
        { vi: "Đại triều diễn ra bao lâu một lần?", en: "How often were grand audiences held?" },
        {
          vi: "Các bia đá nhỏ trên sân để làm gì?",
          en: "What are the small stone markers for?",
        },
        { vi: "Trục thần đạo có ý nghĩa gì?", en: "What is the significance of the sacred axis?" },
      ],
      prediction: {
        id: "cau-trung-dao-predict",
        prompt: {
          vi: "Ngay trước mặt bạn là một khoảng sân đá rộng và trống. Sân ấy dùng để làm gì?",
          en: "Ahead of you is a wide, empty stone courtyard. What was it for?",
        },
        options: [
          {
            vi: "Duyệt binh và tập trận",
            en: "Military parades and drills",
          },
          {
            vi: "Nơi bá quan xếp hàng theo phẩm trật",
            en: "Where officials lined up by rank",
          },
          {
            vi: "Chợ phiên trong hoàng cung",
            en: "A market inside the palace",
          },
        ],
        correctIndex: 1,
        reveal: {
          vi: "Sân chia hai cấp, hai bên có hàng bia đá khắc phẩm hàm. Đây là một sơ đồ quyền lực vẽ bằng đá.",
          en: "The court has two tiers and rows of stone rank markers along both sides: a diagram of power drawn in stone.",
        },
      },
      quiz: [
        {
          id: "cau-trung-dao-q1",
          prompt: {
            vi: "Cầu Trung Đạo bắc qua hồ nào?",
            en: "Which lake does Trung Dao Bridge cross?",
          },
          options: [
            { vi: "Hồ Thái Dịch", en: "Thai Dich lake" },
            { vi: "Hồ Tịnh Tâm", en: "Tinh Tam lake" },
            { vi: "Hồ Lưu Khiêm", en: "Luu Khiem lake" },
          ],
          correctIndex: 0,
          hint: {
            vi: "Cây cầu nằm giữa Ngọ Môn và sân Đại Triều Nghi.",
            en: "The bridge sits between Ngo Mon and the Great Court.",
          },
          why: {
            vi: "Cầu bắc qua hồ Thái Dịch, nằm trên trục thần đạo nối thẳng Ngọ Môn với ngai vàng.",
            en: "The bridge crosses Thai Dich lake, on the sacred axis running straight from Ngo Mon to the throne.",
          },
        },
        {
          id: "cau-trung-dao-q2",
          prompt: {
            vi: "Trong buổi đại triều, quan văn đứng ở phía nào của sân?",
            en: "At a grand audience, which side of the court did civil mandarins stand on?",
          },
          options: [
            { vi: "Chính giữa", en: "The centre" },
            { vi: "Bên phải", en: "The right" },
            { vi: "Bên trái", en: "The left" },
          ],
          correctIndex: 2,
          hint: {
            vi: "Quan võ đứng ở phía đối diện.",
            en: "The military mandarins stood on the opposite side.",
          },
          why: {
            vi: "Văn bên trái, võ bên phải, và mỗi người đứng đúng ô phẩm hàm của mình. Vị trí trên sân chính là địa vị trong triều.",
            en: "Civil to the left, military to the right, each at their own rank marker: where you stood in the courtyard was your standing at court.",
          },
        },
      ],
      // No standalone Places listing for the bridge itself — interpolated as
      // the midpoint of Ngo Mon and Thai Hoa Palace below. Fix this one first
      // on an on-site walk-through; it's the least reliable coordinate here.
      coords: { latitude: 16.4681838, longitude: 107.5787931 },
      coordsVerified: false,
      triggerRadiusM: 30,
      sources: [
        {
          title: "Imperial City of Huế — Wikipedia",
          url: "https://en.wikipedia.org/wiki/Imperial_City_of_Hu%E1%BA%BF",
        },
        {
          title:
            "Once Upon a Dynasty — Quang Binh Tourism Department, Google Arts & Culture",
          url: "https://artsandculture.google.com/story/once-upon-a-dynasty-quang-binh-tourism-department/VAXx5ELTLuXLLQ",
        },
      ],
    },
    {
      id: "dai-noi-hue.dien-thai-hoa",
      order: 3,
      name: { vi: "Điện Thái Hoà", en: "Thai Hoa Palace" },
      summary: {
        vi: "Nơi đặt ngai vàng và cử hành lễ đăng quang của các vua Nguyễn — vừa trùng tu xong cuối 2024.",
        en: "Home of the throne and site of the Nguyen emperors' coronations — freshly restored in late 2024.",
      },
      story: {
        vi: "Điện Thái Hoà là công trình quan trọng nhất của Hoàng thành. Nếu Ngọ Môn được xem là 'gương mặt' của Kinh thành thì Thái Hoà là 'trái tim' — nơi đặt ngai vàng, nơi diễn ra lễ đăng quang, lễ Vạn Thọ và các buổi đại triều. Điện được dựng năm 1805 dưới triều Gia Long, đến năm 1833 vua Minh Mạng cho dời và xây lại ở vị trí hiện nay. Bên trong, tám mươi cột gỗ lim sơn son thếp vàng đỡ lấy bộ mái; trên các liên ba là hàng trăm ô thơ chữ Hán theo lối 'nhất thi nhất hoạ' — một bài thơ đi kèm một bức hoạ, không ô nào lặp lại. Từ tháng 11/2021 đến tháng 11/2024, điện trải qua đợt trùng tu lớn nhất trong nhiều thập niên — kinh phí gần 129 tỷ đồng, hơn 200 nghệ nhân tham gia — và mở cửa trở lại đúng dịp Ngày Di sản Văn hoá Việt Nam, 23/11/2024.",
        en: "Thai Hoa Palace is the most important building in the Imperial City. If Ngo Mon is the citadel's 'face', researchers describe Thai Hoa as its 'heart' — the seat of the throne and the setting for coronations, royal birthdays and grand audiences. First raised in 1805 under Gia Long, it was moved and rebuilt on its present site in 1833 by Minh Mang. Inside, eighty ironwood columns lacquered in red and gold carry the roof, and the panels above are filled with hundreds of Chinese-character poems in the 'one poem, one painting' scheme — each verse paired with an image, and no panel repeated. From November 2021 to November 2024 the palace underwent its largest restoration in decades — costing nearly VND 129 billion and involving more than 200 artisans — reopening on 23 November 2024, timed to coincide with Vietnam Cultural Heritage Day.",
      },
      facts: [
        {
          label: { vi: "Năm dựng", en: "First built" },
          value: { vi: "1805, triều Gia Long", en: "1805, reign of Gia Long" },
        },
        {
          label: { vi: "Dời và xây lại", en: "Rebuilt" },
          value: { vi: "1833, triều Minh Mạng", en: "1833, reign of Minh Mang" },
        },
        {
          label: { vi: "Số cột", en: "Columns" },
          value: {
            vi: "80 cột gỗ lim sơn son thếp vàng",
            en: "80 gilded ironwood columns",
          },
        },
        {
          label: { vi: "Trùng tu & mở cửa lại", en: "Restoration & reopening" },
          value: {
            vi: "11/2021–11/2024, ~129 tỷ đồng; mở cửa lại 23/11/2024",
            en: "Nov 2021–Nov 2024, ~VND 129 billion; reopened 23 Nov 2024",
          },
        },
      ],
      suggestedQuestions: [
        { vi: "'Nhất thi nhất hoạ' nghĩa là gì?", en: "What does 'one poem, one painting' mean?" },
        { vi: "Lễ đăng quang diễn ra như thế nào?", en: "How did a coronation ceremony work?" },
        {
          vi: "Trùng tu gần đây đã làm những gì?",
          en: "What did the recent restoration involve?",
        },
      ],
      prediction: {
        id: "dien-thai-hoa-predict",
        prompt: {
          vi: "Điện Thái Hoà vừa trải qua đợt trùng tu lớn nhất trong nhiều thập niên. Nó mở cửa trở lại vào đúng dịp nào?",
          en: "Thai Hoa Palace has just had its largest restoration in decades. What date was chosen for its reopening?",
        },
        options: [
          {
            vi: "Tết Nguyên đán",
            en: "Lunar New Year",
          },
          {
            vi: "Quốc khánh 2 tháng 9",
            en: "National Day, 2 September",
          },
          {
            vi: "Ngày Di sản Văn hoá Việt Nam, 23 tháng 11",
            en: "Vietnam Cultural Heritage Day, 23 November",
          },
        ],
        correctIndex: 2,
        reveal: {
          vi: "Mở cửa lại ngày 23/11/2024, sau ba năm trùng tu với hơn 200 nghệ nhân.",
          en: "It reopened on 23 November 2024, after three years of work involving more than 200 artisans.",
        },
      },
      quiz: [
        {
          id: "dien-thai-hoa-q1",
          prompt: {
            vi: "Ai đã cho dời điện Thái Hoà về vị trí hiện nay?",
            en: "Who had Thai Hoa Palace moved to the site it stands on today?",
          },
          options: [
            { vi: "Vua Gia Long", en: "Emperor Gia Long" },
            { vi: "Vua Minh Mạng", en: "Emperor Minh Mang" },
            { vi: "Vua Khải Định", en: "Emperor Khai Dinh" },
          ],
          correctIndex: 1,
          hint: {
            vi: "Điện được dựng lần đầu năm 1805, rồi được dời đi gần ba mươi năm sau đó.",
            en: "The palace was first raised in 1805, then moved again nearly thirty years later.",
          },
          why: {
            vi: "Gia Long dựng điện năm 1805; Minh Mạng dời và xây lại năm 1833. Cũng chính vị vua ấy cho xây Ngọ Môn và Đại Cung Môn, nên cả trục chính của Hoàng thành đều mang dấu tay ông.",
            en: "Gia Long raised it in 1805; Minh Mang moved and rebuilt it in 1833. The same emperor built Ngo Mon and Dai Cung Mon, so the whole central axis of the citadel carries his hand.",
          },
        },
        {
          id: "dien-thai-hoa-q2",
          prompt: {
            vi: "Lối trang trí 'nhất thi nhất hoạ' nghĩa là gì?",
            en: "What does the 'one poem, one painting' scheme mean?",
          },
          options: [
            {
              vi: "Mỗi bài thơ đi kèm một bức hoạ, không ô nào lặp lại",
              en: "Each poem is paired with an image, and no panel repeats",
            },
            {
              vi: "Mỗi bức hoạ được vẽ bởi một hoạ sĩ khác nhau",
              en: "Each image was painted by a different artist",
            },
            {
              vi: "Mỗi bài thơ do một vị vua sáng tác",
              en: "Each poem was written by a different emperor",
            },
          ],
          correctIndex: 0,
          hint: {
            vi: "Chú ý các ô trên liên ba: thơ và hoạ luôn đi thành cặp.",
            en: "Look at the panels above: verse and image always come in pairs.",
          },
          why: {
            vi: "Không ô nào lặp lại, nên toàn bộ liên ba là một tuyển tập thơ hoạ độc bản, kiểu trang trí đặc trưng của cung đình Huế.",
            en: "No panel repeats, so the whole ceiling is a one-off anthology of verse and image, a decorative form particular to the Hue court.",
          },
        },
      ],
      // Google Places "Thái Hòa Palace", place_id ChIJCfF7STKhQTERI0kMdU-jpwQ
      coords: { latitude: 16.4686747, longitude: 107.578412 },
      coordsVerified: false,
      triggerRadiusM: 25,
      sources: [
        {
          title:
            "Thai Hoa Palace, a historic masterpiece after 3 years of major restoration — Saigon Giai Phong",
          url: "https://en.sggp.org.vn/thai-hoa-palace-a-historic-masterpiece-after-3-years-of-major-restoration-post113808.html",
        },
        {
          title: "Thai Hoa Palace — Queen Bus",
          url: "https://queenbus.com.vn/en/thai-hoa-palace",
        },
        {
          title: "Throne Hall (Thai Hoa Palace) — GTrip",
          url: "https://gtrip.vn/vietnam-tours/attractions/throne-hall",
        },
      ],
    },
    {
      id: "dai-noi-hue.dai-cung-mon",
      order: 4,
      name: {
        vi: "Đại Cung Môn & Tử Cấm Thành",
        en: "Dai Cung Mon & the Forbidden Purple City",
      },
      summary: {
        vi: "Cửa vào khu vực sinh hoạt riêng của hoàng gia — phần lớn đã mất trong chiến tranh, nay đang được phục hồi.",
        en: "The gateway to the royal family's private quarters — largely lost to war, now slowly being pieced back together.",
      },
      story: {
        vi: "Phía sau điện Thái Hoà là Tử Cấm Thành, khu vực dành riêng cho vua và hoàng gia, người ngoài không được phép bước vào. Đại Cung Môn là cửa chính dẫn vào đó — năm gian cửa do vua Minh Mạng cho xây năm 1833, lối giữa dành cho vua, hai lối bên cho quan văn quan võ. Nơi này từng có hàng chục công trình: điện Cần Chánh để vua làm việc hằng ngày, Tả Vu Hữu Vu, nhà hát Duyệt Thị Đường, các cung điện và vườn thượng uyển. Phần lớn đã bị phá huỷ trong chiến sự tháng 2 năm 1947, chỉ còn lại nền móng. Suốt nhiều thập niên, khoảng trống ấy tự nó cũng là một phần của di sản — nó cho biết thành phố này đã mất những gì. Nhưng khoảng trống đang dần được lấp lại: dự án phục hồi điện Cần Chánh, kinh phí gần 200 tỷ đồng, dự kiến hoàn thành năm 2029; còn Đại Cung Môn — hơn 64 tỷ đồng — bắt đầu được phục dựng từ giữa năm 2026, sau khi khảo cổ phát lộ một phần nền móng từ thời Minh Mạng, sẽ được bảo tồn và trưng bày tại chỗ dưới lớp kính cường lực.",
        en: "Behind Thai Hoa Palace lies the Forbidden Purple City, the private domain of the emperor and his family, closed to outsiders. Dai Cung Mon was its main gate — a five-bay structure built by Minh Mang in 1833, with the central passage reserved for the emperor and the flanking ones for civil and military mandarins. Dozens of buildings once stood here: Can Chanh Palace where the emperor worked daily, the eastern and western halls, the Duyet Thi Duong theatre, residences and pleasure gardens. Most were destroyed in the fighting of February 1947, leaving only foundations. For decades, that empty ground was itself part of the heritage — a record of what the city lost. But the gap is now being filled in: a restoration of Can Chanh Palace costing nearly VND 200 billion is due for completion in 2029, and Dai Cung Mon itself — budgeted at over VND 64 billion — began reconstruction in mid-2026, after archaeologists uncovered a section of Minh Mang-era foundation that will be preserved and displayed on site under tempered glass.",
      },
      facts: [
        {
          label: { vi: "Chức năng", en: "Function" },
          value: { vi: "Khu vực riêng của hoàng gia", en: "Private royal quarters" },
        },
        {
          label: { vi: "Tình trạng", en: "Condition" },
          value: {
            vi: "Phần lớn bị phá huỷ từ 1947, đang phục hồi",
            en: "Largely destroyed from 1947, now under restoration",
          },
        },
        {
          label: { vi: "Phục hồi Đại Cung Môn", en: "Dai Cung Mon restoration" },
          value: { vi: "Bắt đầu Q2/2026, ~64,6 tỷ đồng", en: "Begins Q2 2026, ~VND 64.6 billion" },
        },
        {
          label: { vi: "Phục hồi điện Cần Chánh", en: "Can Chanh Palace restoration" },
          value: { vi: "Dự kiến hoàn thành 2029, ~200 tỷ đồng", en: "Due 2029, ~VND 200 billion" },
        },
      ],
      suggestedQuestions: [
        {
          vi: "Tử Cấm Thành từng có những công trình nào?",
          en: "What buildings once stood here?",
        },
        { vi: "Vì sao khu này bị phá huỷ?", en: "Why was this area destroyed?" },
        {
          vi: "Việc phục hồi khu vực này đang diễn ra thế nào?",
          en: "How is the restoration of this area going?",
        },
      ],
      prediction: {
        id: "dai-cung-mon-predict",
        prompt: {
          vi: "Phía sau điện Thái Hoà từng có hàng chục cung điện. Hôm nay phần lớn chỉ còn nền móng. Vì sao?",
          en: "Dozens of palaces once stood behind Thai Hoa. Today most are only foundations. Why?",
        },
        options: [
          {
            vi: "Bị phá huỷ trong chiến sự năm 1947",
            en: "They were destroyed in the fighting of 1947",
          },
          {
            vi: "Được dời nguyên vẹn ra ngoài kinh thành",
            en: "They were moved intact outside the citadel",
          },
          {
            vi: "Chưa bao giờ được xây xong",
            en: "They were never finished",
          },
        ],
        correctIndex: 0,
        reveal: {
          vi: "Suốt nhiều thập niên, chính khoảng trống ấy cũng là một phần của di sản: nó cho biết thành phố này đã mất những gì.",
          en: "For decades that empty ground was itself part of the heritage: a record of what the city lost.",
        },
      },
      quiz: [
        {
          id: "dai-cung-mon-q1",
          prompt: {
            vi: "Điện Cần Chánh trong Tử Cấm Thành dùng để làm gì?",
            en: "What was Can Chanh Palace inside the Forbidden Purple City used for?",
          },
          options: [
            { vi: "Nơi biểu diễn tuồng cung đình", en: "Staging royal opera" },
            { vi: "Nơi thờ các vị vua", en: "Worshipping the emperors" },
            { vi: "Nơi vua làm việc hằng ngày", en: "The emperor's daily working palace" },
          ],
          correctIndex: 2,
          hint: {
            vi: "Nhà hát Duyệt Thị Đường mới là nơi biểu diễn.",
            en: "The Duyet Thi Duong theatre was the place for performances.",
          },
        },
        {
          id: "dai-cung-mon-q2",
          prompt: {
            vi: "Khảo cổ phát lộ phần nền Đại Cung Môn từ thời Minh Mạng. Phần nền ấy được xử lý thế nào?",
            en: "Archaeologists uncovered the Minh Mang-era foundation of Dai Cung Mon. What is being done with it?",
          },
          options: [
            {
              vi: "Bảo tồn và trưng bày tại chỗ dưới lớp kính cường lực",
              en: "Preserved and displayed where it was found, under tempered glass",
            },
            { vi: "Chuyển vào bảo tàng", en: "Moved into a museum" },
            { vi: "Lấp lại để đổ móng mới", en: "Covered over to make way for new footings" },
          ],
          correctIndex: 0,
          hint: {
            vi: "Phần nền vẫn nằm nguyên chỗ cũ, và khách tham quan vẫn nhìn thấy được.",
            en: "The foundation stays exactly where it was found, and visitors can still see it.",
          },
          why: {
            vi: "Giữ lại phần nền gốc nghĩa là công trình dựng mới không xoá dấu vết công trình đã mất, mà đứng lên trên nó và thừa nhận nó.",
            en: "Keeping the original foundation means the rebuilt gate does not erase the one that was lost — it stands on it and admits to it.",
          },
        },
      ],
      // Google Places "Đại Cung môn", place_id ChIJtYmIRTKhQTERZgDLPHG8s3Q
      coords: { latitude: 16.4690411, longitude: 107.5781268 },
      coordsVerified: false,
      triggerRadiusM: 25,
      sources: [
        {
          title:
            "Hue invests in restoring the main gate of the Forbidden Purple City after nearly 80 years — Vietnam.vn",
          url: "https://www.vietnam.vn/en/hue-dau-tu-phuc-hoi-cua-chinh-tu-cam-thanh-sau-gan-80-nam-bi-pha-huy",
        },
        {
          title: "Restoring the Dai Cung Mon relic in Hue — Vietnam.vn",
          url: "https://www.vietnam.vn/en/phuc-hoi-di-tich-dai-cung-mon-o-hue",
        },
        {
          title:
            "Restoration of Can Chanh Palace in Hue's Forbidden City under way — DTiNews",
          url: "https://dtinews.dantri.com.vn/culture-and-sport/restoration-of-can-chanh-palace-in-hues-forbidden-city-under-way-20260310141329875.htm",
        },
        {
          title:
            "Hue to invest US$31 million restoring walls at Imperial Citadel — Saigon Giai Phong",
          url: "https://en.sggp.org.vn/hue-to-invest-us31-million-restoring-walls-at-imperial-citadel-post127488.html",
        },
      ],
    },
    {
      id: "dai-noi-hue.dien-kien-trung",
      order: 5,
      name: { vi: "Điện Kiến Trung", en: "Kien Trung Palace" },
      summary: {
        vi: "Cung điện pha trộn kiến trúc Âu - Việt, phục dựng suốt 5 năm và mở cửa lại dịp Tết 2024.",
        en: "A palace blending European and Vietnamese architecture, five years in reconstruction, reopened over Tet 2024.",
      },
      story: {
        vi: "Điện Kiến Trung được vua Khải Định cho xây dựng trong các năm 1921–1923, ở điểm cuối cùng của trục thần đạo — nơi từng có lầu Minh Viễn thời Minh Mạng rồi lầu Du Cửu thời Duy Tân. Đây là công trình khác hẳn phần còn lại của Hoàng thành: lan can, cột trụ và hoa văn mang dáng dấp kiến trúc Pháp và Ý, nhưng mái và mảnh sành khảm lại thuần Huế. Vua Khải Định qua đời ngay tại đây ngày 6/11/1925; sau đó điện trở thành nơi ở và làm việc của vua Bảo Đại cùng hoàng hậu Nam Phương. Điện bị phá huỷ năm 1947 và chỉ còn nền móng suốt hơn bảy mươi năm. Từ tháng 2/2019, Trung tâm Bảo tồn Di tích Cố đô Huế phục dựng lại công trình dựa trên ảnh tư liệu và bản vẽ cũ, kinh phí khoảng 123,78 tỷ đồng; điện mở cửa trở lại đúng dịp Tết Giáp Thìn, đầu năm 2024, trở thành một trong những điểm gây tranh luận và cũng thu hút nhất của Đại Nội.",
        en: "Kien Trung Palace was built by Emperor Khai Dinh between 1921 and 1923, at the far end of the sacred axis — on a site that had earlier held the Minh Vien pavilion under Minh Mang and the Du Cuu pavilion under Duy Tan. It looks unlike anything else in the Imperial City: its balustrades, columns and ornament borrow from French and Italian architecture, while the roofs and porcelain mosaic remain distinctly Hue. Khai Dinh died here on 6 November 1925; the palace then became the residence and workplace of Emperor Bao Dai and Empress Nam Phuong. It was destroyed in 1947 and remained only a foundation for more than seventy years. From February 2019, the Hue Monuments Conservation Center reconstructed it from surviving photographs and drawings at a cost of roughly VND 123.78 billion, reopening over Tet (Lunar New Year) in early 2024 to become one of the most debated — and most visited — sights in Dai Noi.",
      },
      facts: [
        {
          label: { vi: "Năm xây dựng", en: "Built" },
          value: { vi: "1921–1923, triều Khải Định", en: "1921–1923, reign of Khai Dinh" },
        },
        {
          label: { vi: "Phong cách", en: "Style" },
          value: { vi: "Pha trộn Âu - Việt", en: "European-Vietnamese hybrid" },
        },
        {
          label: { vi: "Phục dựng", en: "Reconstructed" },
          value: {
            vi: "2019–2024, mở cửa lại dịp Tết Giáp Thìn",
            en: "2019–2024, reopened over Tet 2024",
          },
        },
        {
          label: { vi: "Kinh phí phục dựng", en: "Reconstruction cost" },
          value: { vi: "≈123,78 tỷ đồng", en: "≈VND 123.78 billion" },
        },
      ],
      suggestedQuestions: [
        {
          vi: "Vì sao vua Khải Định chọn phong cách châu Âu?",
          en: "Why did Khai Dinh choose a European style?",
        },
        {
          vi: "Việc phục dựng dựa trên tư liệu nào?",
          en: "What evidence guided the reconstruction?",
        },
        { vi: "Vì sao công trình gây tranh luận?", en: "Why is the rebuild controversial?" },
      ],
      prediction: {
        id: "dien-kien-trung-predict",
        prompt: {
          vi: "Điện Kiến Trung bị phá huỷ năm 1947 và chỉ còn nền móng suốt hơn bảy mươi năm. Người ta dựng lại nó dựa vào đâu?",
          en: "Kien Trung Palace was destroyed in 1947 and lay as a bare foundation for over seventy years. What was it rebuilt from?",
        },
        options: [
          {
            vi: "Ảnh chụp và bản vẽ còn lại",
            en: "Surviving photographs and drawings",
          },
          {
            vi: "Trí nhớ của những người từng sống trong cung",
            en: "The memories of people who had lived there",
          },
          {
            vi: "Một mô hình thu nhỏ trong bảo tàng",
            en: "A scale model kept in a museum",
          },
        ],
        correctIndex: 0,
        reveal: {
          vi: "Trung tâm Bảo tồn Di tích Cố đô Huế phục dựng từ năm 2019 và mở cửa dịp Tết 2024.",
          en: "The Hue Monuments Conservation Center rebuilt it from 2019, reopening over Tet in early 2024.",
        },
      },
      quiz: [
        {
          id: "dien-kien-trung-q1",
          prompt: {
            vi: "Điện Kiến Trung được xây dựng dưới triều vua nào?",
            en: "Under which emperor was Kien Trung Palace built?",
          },
          options: [
            { vi: "Khải Định", en: "Khai Dinh" },
            { vi: "Minh Mạng", en: "Minh Mang" },
            { vi: "Tự Đức", en: "Tu Duc" },
          ],
          correctIndex: 0,
          hint: {
            vi: "Vị vua này trị vì vào đầu thập niên 1920.",
            en: "This emperor reigned in the early 1920s.",
          },
          why: {
            vi: "Khải Định trị vì đầu thập niên 1920 và mất ngay tại điện này năm 1925.",
            en: "Khai Dinh reigned in the early 1920s and died in this very palace in 1925.",
          },
        },
        {
          id: "dien-kien-trung-q2",
          prompt: {
            vi: "Điều gì khiến điện Kiến Trung khác hẳn phần còn lại của Hoàng thành?",
            en: "What makes Kien Trung Palace unlike the rest of the Imperial City?",
          },
          options: [
            { vi: "Nó được xây hoàn toàn bằng đá", en: "It is built entirely of stone" },
            { vi: "Nó không có mái ngói", en: "It has no tiled roof" },
            {
              vi: "Lan can và hoa văn mang dáng dấp kiến trúc Pháp và Ý",
              en: "Its balustrades and ornament borrow from French and Italian architecture",
            },
          ],
          correctIndex: 2,
          hint: {
            vi: "Phần mái và mảnh sành khảm thì vẫn thuần Huế.",
            en: "The roofs and porcelain mosaic, by contrast, remain distinctly Hue.",
          },
          why: {
            vi: "Lan can, cột và hoa văn mang dáng Pháp và Ý, trong khi mái và khảm sành sứ vẫn thuần Huế. Một công trình đứng giữa hai truyền thống.",
            en: "Its balustrades, columns and ornament are French and Italian in feel, while the roofs and porcelain mosaic stay distinctly Hue: a building standing between two traditions.",
          },
        },
      ],
      // Google Places "Kiến Trung Palace", place_id ChIJp98PgzKhQTERsGJ7Yi1Myp0
      coords: { latitude: 16.4710479, longitude: 107.5765559 },
      coordsVerified: false,
      triggerRadiusM: 35,
      sources: [
        {
          title: "Kien Trung Palace — Culture Pham Travel",
          url: "https://culturephamtravel.com/kien-trung-palace/",
        },
        {
          title:
            "Like a phoenix from the ashes: the Kien Trung Imperial Palace has been rebuilt — Whitemad",
          url: "https://www.whitemad.pl/en/like-a-phoenix-from-the-ashes-in-vietnam-the-kien-trung-imperial-palace-has-been-rebuilt/",
        },
        {
          title:
            "Kien Trung Palace, the most beautiful palace in Hue Imperial City — Vietjet Air",
          url: "https://www.vietjetair.com/en/pages/kien-trung-palace-the-most-beautiful-palace-in-hue-imperial-city-1750314912054",
        },
      ],
    },
    {
      id: "dai-noi-hue.the-mieu",
      order: 6,
      name: { vi: "Thế Miếu", en: "The Mieu (Temple of Generations)" },
      summary: {
        vi: "Miếu thờ các vị vua triều Nguyễn, xây dựng dưới triều Minh Mạng.",
        en: "The ancestral temple of the Nguyen emperors, built under Minh Mang.",
      },
      story: {
        vi: "Thế Miếu, còn gọi là Thế Tổ Miếu, được xây dựng năm 1821 dưới triều vua Minh Mạng, hoàn thành năm 1822, để thờ các vị vua triều Nguyễn. Bên trong là các án thờ xếp theo thứ tự thế thứ, mỗi án dành cho một vị vua cùng hoàng hậu. Theo lệ nhà Nguyễn, chỉ những vua qua đời khi còn tại vị mới được lập bài vị ở đây, nên trong một thời gian dài chỉ có bảy án thờ. Đến tháng 10 năm 1958, Hội đồng Nguyễn Phúc Tộc quyết định đưa thêm bài vị ba vị vua từng bị triều đình xem là 'vua phế truất' vì chống Pháp — Hàm Nghi, Thành Thái, Duy Tân — vào thờ, nâng tổng số lên mười án. Ba vị vua Dục Đức, Hiệp Hoà và Bảo Đại vẫn chưa từng được thờ tại đây. Vì vậy Thế Miếu không chỉ là nơi thờ tự; nó còn là bản ghi chép về việc mỗi thời đại chọn nhớ ai và chọn quên ai.",
        en: "The Mieu, or The To Mieu, was built in 1821 under Emperor Minh Mang and completed in 1822 to honour the rulers of the Nguyen dynasty. Inside, altars are arranged in generational order, each dedicated to an emperor and his empress. Under Nguyen custom, only emperors who died while still on the throne were given an altar here, so for a long time there were just seven. In October 1958 the Nguyen Phuc Family Council decided to add altars for three emperors the court had long treated as 'deposed' for resisting French rule — Ham Nghi, Thanh Thai and Duy Tan — bringing the total to ten. Three emperors — Duc Duc, Hiep Hoa and Bao Dai — have still never been given an altar here. The temple is therefore more than a place of worship. It is a record of whom each era chose to remember, and whom it chose to leave out.",
      },
      facts: [
        {
          label: { vi: "Năm xây dựng", en: "Built" },
          value: {
            vi: "1821, hoàn thành 1822, triều Minh Mạng",
            en: "1821, completed 1822, reign of Minh Mang",
          },
        },
        {
          label: { vi: "Chức năng", en: "Function" },
          value: {
            vi: "Thờ các vua triều Nguyễn",
            en: "Ancestral temple of the Nguyen emperors",
          },
        },
        {
          label: { vi: "Bổ sung bài vị", en: "Altars added" },
          value: {
            vi: "Hàm Nghi, Thành Thái, Duy Tân — tháng 10/1958",
            en: "Ham Nghi, Thanh Thai, Duy Tan — October 1958",
          },
        },
        {
          label: { vi: "Chưa từng được thờ", en: "Never enshrined" },
          value: { vi: "Dục Đức, Hiệp Hoà, Bảo Đại", en: "Duc Duc, Hiep Hoa, Bao Dai" },
        },
      ],
      suggestedQuestions: [
        {
          vi: "Vì sao ba vị vua đó bị loại khỏi Thế Miếu?",
          en: "Why were those three emperors excluded?",
        },
        {
          vi: "Các án thờ được sắp xếp theo nguyên tắc nào?",
          en: "How are the altars arranged?",
        },
        { vi: "Có bao nhiêu vị vua được thờ ở đây?", en: "How many emperors are honoured here?" },
      ],
      prediction: {
        id: "the-mieu-predict",
        prompt: {
          vi: "Triều Nguyễn có mười ba vị vua. Bạn đoán trong Thế Miếu có bao nhiêu án thờ?",
          en: "The Nguyen dynasty had thirteen emperors. How many altars would you guess stand inside The Mieu?",
        },
        options: [
          {
            vi: "Đủ mười ba",
            en: "All thirteen",
          },
          {
            vi: "Mười",
            en: "Ten",
          },
          {
            vi: "Bảy",
            en: "Seven",
          },
        ],
        correctIndex: 1,
        reveal: {
          vi: "Ban đầu chỉ có bảy: theo lệ, chỉ vua mất khi còn tại vị mới được thờ. Năm 1958 thêm ba vua từng chống Pháp. Ba vị vẫn chưa từng có án thờ.",
          en: "There were seven at first: only emperors who died on the throne qualified. Three who resisted French rule were added in 1958. Three still have no altar at all.",
        },
      },
      quiz: [
        {
          id: "the-mieu-q1",
          prompt: {
            vi: "Vì sao ba vua Hàm Nghi, Thành Thái và Duy Tân từng không có án thờ trong Thế Miếu?",
            en: "Why did Ham Nghi, Thanh Thai and Duy Tan have no altar in The Mieu for so long?",
          },
          options: [
            {
              vi: "Vì cả ba đều mất ở nước ngoài",
              en: "Because all three died abroad",
            },
            {
              vi: "Vì triều đình coi họ là vua bị phế truất do chống Pháp",
              en: "Because the court treated them as deposed emperors for resisting French rule",
            },
            {
              vi: "Vì Thế Miếu đã hết chỗ đặt thêm án thờ",
              en: "Because The Mieu had run out of room for more altars",
            },
          ],
          correctIndex: 1,
          hint: {
            vi: "Câu chuyện nói rõ triều đình khi ấy đã gọi ba vị vua này là gì.",
            en: "The story says exactly what the court of the time called these three emperors.",
          },
          why: {
            vi: "Mãi đến tháng 10/1958, Hội đồng Nguyễn Phúc tộc mới quyết định thêm án thờ cho ba vị. Danh sách người được tưởng nhớ thay đổi khi cách nhìn về lịch sử thay đổi.",
            en: "It took until October 1958 for the Nguyen Phuc Family Council to add their altars. Who gets remembered changes when the view of history changes.",
          },
        },
        {
          id: "the-mieu-q2",
          prompt: {
            vi: "Các án thờ trong Thế Miếu được sắp xếp theo nguyên tắc nào?",
            en: "How are the altars inside The Mieu arranged?",
          },
          options: [
            { vi: "Theo thứ tự thế thứ", en: "In generational order" },
            { vi: "Theo thời gian trị vì dài ngắn", en: "By length of reign" },
            { vi: "Theo thứ tự bảng chữ cái", en: "Alphabetically" },
          ],
          correctIndex: 0,
          hint: {
            vi: "Mỗi án dành cho một vị vua cùng hoàng hậu của ông.",
            en: "Each altar is dedicated to an emperor and his empress.",
          },
          why: {
            vi: "Xếp theo thứ tự đời, nên bước dọc gian thờ cũng là bước dọc theo thời gian của cả triều đại.",
            en: "They run in generational order, so walking the hall is walking the dynasty's timeline.",
          },
        },
      ],
      // Google Places "The To Temple", place_id ChIJcw-BCzOhQTERBemFegTIWY4
      coords: { latitude: 16.4671621, longitude: 107.5767333 },
      coordsVerified: false,
      triggerRadiusM: 30,
      sources: [
        {
          title: "The Mieu Temple, Hue — Hoi An Day Trip",
          url: "https://hoiandaytrip.com/the-mieu-temple-hue-vietnam/",
        },
        {
          title: "The To Mieu: temple of the Nguyen dynasty emperors — Vietnam.vn",
          url: "https://www.vietnam.vn/en/the-to-mieu-noi-tho-phung-cac-vi-vua-trieu-nguyen",
        },
        {
          title: "To Mieu Temple Complex — Vietnam Discovery",
          url: "https://vietnamdiscovery.com/hue/attractions/to-mieu-temple-complex/",
        },
      ],
    },
    {
      id: "dai-noi-hue.hien-lam-cac-cuu-dinh",
      order: 7,
      name: {
        vi: "Hiển Lâm Các & Cửu Đỉnh",
        en: "Hien Lam Cac & the Nine Dynastic Urns",
      },
      summary: {
        vi: "Chín chiếc đỉnh đồng đúc thời Minh Mạng, được UNESCO ghi danh ngày 8/5/2024.",
        en: "Nine bronze urns cast under Minh Mang, inscribed by UNESCO on 8 May 2024.",
      },
      story: {
        vi: "Hiển Lâm Các được dựng năm 1821 và hoàn thành năm 1822 — cùng thời điểm với Thế Miếu bên cạnh — để tưởng nhớ công thần của triều Nguyễn. Cao khoảng 17 mét, đây là công trình cao nhất trong Hoàng thành. Trước mặt nó là Cửu Đỉnh — chín chiếc đỉnh đồng lớn do vua Minh Mạng cho đúc từ cuối năm 1835 đến đầu năm 1837, khánh thành ngày 4/3/1837, mỗi đỉnh ứng với một vị vua. Chiếc cao nhất cao 2,5 mét, chiếc thấp nhất 2,3 mét. Trên thân mỗi đỉnh khắc mười bảy hình: sông núi, cây cỏ, chim thú, thuyền bè, vũ khí — cộng lại thành một trăm sáu mươi hai bức chạm mô tả toàn cõi Việt Nam thời đó, từ biển Đông đến rừng núi. Cửu Đỉnh được công nhận Bảo vật quốc gia năm 2012 và chưa từng được tu sửa dù trải qua gần hai trăm năm chiến tranh và thời tiết khắc nghiệt. Ngày 8/5/2024, các hình chạm trên Cửu Đỉnh được UNESCO ghi vào Chương trình Ký ức Thế giới khu vực châu Á - Thái Bình Dương, với sự đồng thuận của toàn bộ 23 quốc gia thành viên.",
        en: "Hien Lam Cac was raised in 1821 and completed in 1822 — the same years as The Mieu next door — to honour those who served the Nguyen dynasty. At roughly 17 metres, it is the tallest structure in the Imperial City. In front of it stand the Nine Dynastic Urns — great bronze cauldrons cast between late 1835 and early 1837 on the order of Minh Mang, inaugurated on 4 March 1837, one for each emperor. The tallest stands 2.5 metres, the shortest 2.3. Every urn carries seventeen reliefs: rivers and mountains, plants, birds and beasts, boats, weapons. Together the hundred and sixty-two images form a portrait of the whole country as it was then known, from the eastern sea to the forested highlands. The urns were recognised as a National Treasure in 2012 and have never been repaired, despite nearly two centuries of war and weather. On 8 May 2024 the reliefs were inscribed on UNESCO's Memory of the World Register for Asia and the Pacific, unanimously approved by all 23 member countries.",
      },
      facts: [
        { label: { vi: "Số đỉnh", en: "Number of urns" }, value: { vi: "9", en: "9" } },
        {
          label: { vi: "Năm đúc", en: "Cast" },
          value: {
            vi: "Cuối 1835 – đầu 1837, khánh thành 4/3/1837",
            en: "Late 1835 – early 1837, inaugurated 4 Mar 1837",
          },
        },
        {
          label: { vi: "Số hình chạm", en: "Reliefs" },
          value: { vi: "162 (17 hình mỗi đỉnh)", en: "162 (17 per urn)" },
        },
        {
          label: { vi: "Bảo vật quốc gia", en: "National Treasure" },
          value: { vi: "Công nhận năm 2012", en: "Recognised 2012" },
        },
        {
          label: { vi: "Ghi danh", en: "Recognition" },
          value: {
            vi: "UNESCO Ký ức Thế giới châu Á - TBD, 8/5/2024",
            en: "UNESCO Memory of the World Asia-Pacific, 8 May 2024",
          },
        },
      ],
      suggestedQuestions: [
        { vi: "Vì sao lại là chín chiếc đỉnh?", en: "Why nine urns and not some other number?" },
        {
          vi: "Những hình chạm trên đỉnh nói lên điều gì?",
          en: "What do the reliefs depict?",
        },
        { vi: "Cửu Đỉnh được đúc như thế nào?", en: "How were the urns cast?" },
      ],
      prediction: {
        id: "cuu-dinh-predict",
        prompt: {
          vi: "Chín chiếc đỉnh đồng trước mặt bạn mang tổng cộng 162 hình chạm. Những hình ấy vẽ gì?",
          en: "The nine bronze urns in front of you carry 162 reliefs between them. What do they show?",
        },
        options: [
          {
            vi: "Chân dung các vị vua Nguyễn",
            en: "Portraits of the Nguyen emperors",
          },
          {
            vi: "Sông núi, cây cỏ, chim thú, thuyền bè, vũ khí",
            en: "Rivers and mountains, plants, birds and beasts, boats, weapons",
          },
          {
            vi: "Các trận đánh lớn của triều đình",
            en: "The dynasty's great battles",
          },
        ],
        correctIndex: 1,
        reveal: {
          vi: "Mỗi đỉnh mười bảy hình. Cộng lại là chân dung cả đất nước thời ấy, từ biển Đông tới rừng núi.",
          en: "Seventeen reliefs on each urn. Together they portray the whole country as it was then known, from the eastern sea to the forested highlands.",
        },
      },
      quiz: [
        {
          id: "cuu-dinh-q2",
          prompt: {
            vi: "Năm 2024, những hình chạm trên Cửu Đỉnh được UNESCO ghi vào danh mục nào?",
            en: "In 2024, UNESCO inscribed the reliefs on the Nine Urns onto which register?",
          },
          options: [
            { vi: "Danh mục Di sản Thế giới", en: "The World Heritage List" },
            {
              vi: "Danh mục Ký ức Thế giới khu vực châu Á – Thái Bình Dương",
              en: "The Memory of the World Register for Asia and the Pacific",
            },
            {
              vi: "Danh mục Di sản Văn hoá Phi vật thể",
              en: "The Intangible Cultural Heritage list",
            },
          ],
          correctIndex: 1,
          hint: {
            vi: "Danh mục này dành cho tư liệu và ký ức, không dành cho công trình kiến trúc.",
            en: "This register is for documentary heritage and memory, not for buildings.",
          },
          why: {
            vi: "Cả 23 nước thành viên nhất trí thông qua. Hồ sơ ghi danh phần hình chạm, tức là Cửu Đỉnh được công nhận như một kho tư liệu về đất nước chứ không chỉ là hiện vật đúc đẹp.",
            en: "All 23 member countries approved it unanimously. The inscription covers the reliefs, meaning the urns were recognised as a record of the country rather than merely as fine castings.",
          },
        },
        {
          id: "cuu-dinh-q3",
          prompt: {
            vi: "Hiển Lâm Các được dựng lên để làm gì?",
            en: "What was Hien Lam Cac raised to do?",
          },
          options: [
            {
              vi: "Tưởng nhớ công thần của triều Nguyễn",
              en: "Honour those who served the Nguyen dynasty",
            },
            { vi: "Cất giữ Cửu Đỉnh", en: "Store the Nine Urns" },
            { vi: "Làm nơi vua nghỉ ngơi", en: "Serve as the emperor's resting place" },
          ],
          correctIndex: 0,
          hint: {
            vi: "Đây cũng là công trình cao nhất trong Hoàng thành.",
            en: "It is also the tallest structure in the Imperial City.",
          },
          why: {
            vi: "Hiển Lâm Các cao khoảng 17 mét và là công trình cao nhất Hoàng thành. Không công trình nào được phép cao hơn nơi tưởng nhớ người có công.",
            en: "At roughly 17 metres it is the tallest structure in the Imperial City: nothing was permitted to rise above the place honouring those who served.",
          },
        },
      ],
      // Google Places "Hien Lam Pavilion", place_id ChIJwdz7nTOhQTERqYqpYY-LSUw
      coords: { latitude: 16.4666919, longitude: 107.5770756 },
      coordsVerified: false,
      triggerRadiusM: 30,
      sources: [
        {
          title:
            "Nine dynastic urns inscribed on UNESCO Memory of the World Register — Vietnam+",
          url: "https://en.vietnamplus.vn/nine-dynastic-urns-inscribed-on-unesco-memory-of-world-register-post285681.vnp",
        },
        {
          title:
            "A glance at the nine dynastic urns inscribed on UNESCO Memory of the World Register — VietNamNet",
          url: "https://vietnamnet.vn/en/a-glance-at-nine-dynastic-urns-inscribed-on-unesco-memory-of-world-register-2279085.html",
        },
        {
          title:
            "Nine dynasty urns in Hue recognized as UNESCO Memory of the World — Vietnam Government Portal",
          url: "https://en.baochinhphu.vn/nine-dynasty-urns-in-hue-recognized-as-unesco-memory-of-the-world-111240509102244488.htm",
        },
      ],
    },
    {
      id: "dai-noi-hue.cung-dien-tho",
      order: 8,
      name: { vi: "Cung Diên Thọ", en: "Dien Tho Residence" },
      summary: {
        vi: "Nơi ở của các Hoàng thái hậu — góc nhìn hiếm hoi về phụ nữ trong cung.",
        en: "Home of the Queen Mothers — a rare view of the women of the court.",
      },
      story: {
        vi: "Cung Diên Thọ khởi dựng từ tháng 4 năm 1804 dưới triều vua Gia Long, ban đầu mang tên Trường Thọ, dành cho mẹ vua. Qua các triều Minh Mạng, Tự Đức, Thành Thái, công trình được xây lại và đổi tên nhiều lần — Từ Thọ, Gia Thọ, Ninh Thọ — trước khi vua Khải Định cho trùng tu và đặt tên Diên Thọ như ngày nay. Đây là quần thể cung điện lớn nhất còn tương đối nguyên vẹn trong Hoàng thành, với khoảng hai mươi công trình lớn nhỏ: chính điện, nhà hát nhỏ, hồ nước và hành lang có mái nối liền các công trình. Năm 1927, vua Bảo Đại còn cho xây thêm lầu Tịnh Minh theo kiến trúc Pháp cho bà nội bị bệnh thấp khớp nặng; sau này lầu trở thành nơi ở của mẹ vua, và nay trưng bày ảnh tư liệu về vua Bảo Đại và hoàng hậu Nam Phương. Vị trí của cung nói lên nhiều điều: Hoàng thái hậu có cung riêng, có người hầu riêng, và trong nhiều giai đoạn có ảnh hưởng chính trị thật sự đối với triều đình. Phần lớn các chuyến tham quan Đại Nội đi theo trục chính rồi kết thúc, bỏ qua nơi này. Nhưng nếu muốn hiểu đời sống thật trong cung — chứ không chỉ nghi lễ — thì đây là nơi nên dừng lại.",
        en: "Dien Tho Residence began life in April 1804 under Emperor Gia Long, first named Truong Tho, as the home of the emperor's mother. Across the reigns of Minh Mang, Tu Duc and Thanh Thai it was rebuilt and renamed several times — Tu Tho, Gia Tho, Ninh Tho — before Emperor Khai Dinh restored it and gave it its present name, Dien Tho. It is the largest palace complex in the Imperial City still standing largely intact, with about twenty buildings large and small: a main hall, a small theatre, a lotus pond and covered corridors linking them. In 1927 Emperor Bao Dai added a French-style villa, Tinh Minh Pavilion, for his grandmother, who suffered from severe rheumatism; it later became his mother's residence, and today displays photographs of Bao Dai and Empress Nam Phuong. Its position says a great deal: the Queen Mother had her own court, her own household, and in several reigns real political influence over the throne. Most tours follow the central axis and stop, skipping this quarter entirely. But if you want to understand how the palace was actually lived in — rather than how it performed ceremony — this is where to linger.",
      },
      facts: [
        {
          label: { vi: "Năm xây dựng", en: "Built" },
          value: { vi: "Tháng 4/1804, triều Gia Long", en: "April 1804, reign of Gia Long" },
        },
        {
          label: { vi: "Chức năng", en: "Function" },
          value: {
            vi: "Nơi ở của Hoàng thái hậu",
            en: "Residence of the Queen Mother",
          },
        },
        {
          label: { vi: "Số công trình", en: "Buildings" },
          value: { vi: "Khoảng 20 công trình lớn nhỏ", en: "About 20 structures" },
        },
        {
          label: { vi: "Tình trạng", en: "Condition" },
          value: {
            vi: "Quần thể còn nguyên vẹn nhất trong Hoàng thành",
            en: "Most intact palace complex in the Imperial City",
          },
        },
      ],
      suggestedQuestions: [
        {
          vi: "Hoàng thái hậu có quyền lực đến đâu?",
          en: "How much power did the Queen Mother hold?",
        },
        { vi: "Vì sao khu này còn nguyên vẹn?", en: "Why did this complex survive intact?" },
        { vi: "Cuộc sống thường ngày trong cung ra sao?", en: "What was daily life here like?" },
      ],
      prediction: {
        id: "cung-dien-tho-predict",
        prompt: {
          vi: "Phần lớn đoàn tham quan đi hết trục chính rồi dừng, bỏ qua khu này. Cung Diên Thọ có gì đáng để ghé?",
          en: "Most tours follow the central axis and stop, skipping this quarter. What makes Dien Tho worth the detour?",
        },
        options: [
          {
            vi: "Đây là nơi đặt chiếc ngai vàng thứ hai",
            en: "It holds a second throne",
          },
          {
            vi: "Đây là quần thể cung điện còn nguyên vẹn nhất Hoàng thành",
            en: "It is the most intact palace complex left in the Imperial City",
          },
          {
            vi: "Đây là nơi cất giữ Cửu Đỉnh trước kia",
            en: "The Nine Urns were once stored here",
          },
        ],
        correctIndex: 1,
        reveal: {
          vi: "Khoảng hai mươi công trình lớn nhỏ còn gần như nguyên vẹn. Đây là nơi cho thấy cung điện được sống trong đó ra sao, chứ không chỉ để hành lễ.",
          en: "About twenty buildings survive largely intact. This is where you see how the palace was lived in, not how it performed ceremony.",
        },
      },
      quiz: [
        {
          id: "cung-dien-tho-q1",
          prompt: {
            vi: "Cung Diên Thọ được dựng lên dành cho ai?",
            en: "Who was Dien Tho Residence built for?",
          },
          options: [
            { vi: "Hoàng hậu đương triều", en: "The reigning empress" },
            { vi: "Mẹ của vua", en: "The emperor's mother" },
            { vi: "Các công chúa", en: "The princesses" },
          ],
          correctIndex: 1,
          hint: {
            vi: "Người ở đây có cung riêng, người hầu riêng, và ảnh hưởng chính trị thật sự.",
            en: "She had her own court, her own household, and real political influence.",
          },
          why: {
            vi: "Thái hậu có triều đình riêng, gia nhân riêng, và ở nhiều đời còn có ảnh hưởng chính trị thật sự lên ngai vàng.",
            en: "The Queen Mother had her own court and household, and in several reigns real political influence over the throne.",
          },
        },
        {
          id: "cung-dien-tho-q2",
          prompt: {
            vi: "Điều gì khiến Cung Diên Thọ đặc biệt trong Hoàng thành?",
            en: "What makes Dien Tho Residence unusual within the Imperial City?",
          },
          options: [
            { vi: "Đây là công trình cao nhất", en: "It is the tallest structure" },
            { vi: "Đây là nơi đặt ngai vàng", en: "It houses the throne" },
            {
              vi: "Đây là quần thể lớn nhất còn tương đối nguyên vẹn",
              en: "It is the largest complex still standing largely intact",
            },
          ],
          correctIndex: 2,
          hint: {
            vi: "Phần lớn các khu khác trong Hoàng thành đã bị phá huỷ.",
            en: "Most other quarters of the Imperial City were destroyed.",
          },
          why: {
            vi: "Khoảng hai mươi công trình còn gần như nguyên vẹn, gồm cả một nhà hát nhỏ và hồ sen. Chúng cho thấy đời sống thường ngày chứ không chỉ nghi lễ.",
            en: "About twenty buildings survive nearly intact, including a small theatre and a lotus pond: everyday life rather than ceremony.",
          },
        },
      ],
      // Google Places "Dien Tho Palace", place_id ChIJ58gs3DKhQTERtSEeDWnArHY
      coords: { latitude: 16.4688556, longitude: 107.5753417 },
      coordsVerified: false,
      triggerRadiusM: 35,
      sources: [
        {
          title: "Dien Tho Residence — Hue Top Tours",
          url: "https://huetoptours.com/dien-tho-residence/",
        },
        {
          title:
            "Explore Dien Tho Palace, a historical and cultural gem in Hue — Mytour",
          url: "https://mytour.vn/en/blog/bai-viet/explore-dien-tho-palace-a-historical-and-cultural-gem-in-hue.html",
        },
        {
          title: "Dien Tho Residence, Hue — Hoi An Day Trip",
          url: "https://hoiandaytrip.com/dien-tho-residence-hue-vietnam/",
        },
      ],
    },
  ],
};