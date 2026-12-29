import { pair } from "../story";
import { sources as s } from "./sources";
import { collection } from "./story";

export const arts = collection("arts", pair("Văn hóa và Nghệ thuật", "Culture & Arts"), [
  {
    slug: "ca-hue",
    name: pair("Ca Huế", "Ca Huế"),
    summary: pair("Tiếng gõ dưới bàn chân", "An instrument underfoot"),
    paragraphs: [
      [pair(
        "Trong một buổi Ca Huế, xen giữa tiếng đàn và giọng hát, đôi khi có một tiếng gõ nhỏ đều đặn giữ nhịp cho bài ca. Âm thanh ấy có thể đến từ một nhạc cụ bằng gỗ nằm ngay dưới bàn chân người đang chơi đàn.",
        "Beneath the voices and strings at a Ca Huế performance, you may hear a gentle tapping that keeps time with the song. It can come from a small wooden instrument right under the foot of someone playing the strings.",
      ), s.caHue],
      [pair(
        "Nhạc cụ ấy có tên là song loan. Khi cả hai tay còn bận với những dây đàn, người nhạc công có thể dùng chân để điểm nhịp. Cũng có những bài do chính người hát cầm song loan gõ nhịp.",
        "The instrument is called a song loan. With both hands occupied, a musician can mark the beat with one foot. At other times, the singer takes the song loan in hand and keeps time.",
      ), s.caHue],
      [pair(
        "Ca Huế vốn là lối hát thích hợp với những buổi gặp gỡ thân tình, trong một không gian vừa đủ cho một nhóm nhỏ người đàn, người hát và người thưởng thức. Có những người đã quen biết nhau từ lâu, cũng có người mới chỉ nghe tiếng đàn hay giọng hát của nhau qua lời kể.",
        "The intimate sound of Ca Huế suits a small gathering of singers, musicians and listeners. At traditional gatherings, some were old friends, while others had so far known one another only by reputation.",
      ), s.caHue],
      [pair(
        "Giữa các bài ca, họ thường dành thời gian trò chuyện, cùng nhận xét về cách đàn, cách hát vừa nghe. Trong những cuộc gặp gỡ như thế, câu chuyện về âm nhạc vẫn tiếp tục ngay cả khi tiếng đàn đã ngừng.",
        "Between pieces, people would talk over what they had just heard, sharing their impressions of the singing and playing. Even when the instruments fell silent, the conversation about music continued.",
      ), s.caHue],
    ],
    checks: [
      {
        label: pair("Người giữ nhịp", "Keeping time"),
        explanation: pair("Song loan là nhạc cụ gõ bằng gỗ. Người chơi đàn hoặc người hát đều có thể giữ nhịp.", "The song loan is a wooden percussion instrument played by a musician or the singer."),
        prompts: [
          [2, pair("Nhạc cụ nào tạo tiếng gõ giữ nhịp?", "Which instrument keeps the beat?")],
          [2, pair("Ai có thể cầm song loan ngoài người chơi đàn?", "Who else may play the song loan?")],
        ],
        choices: [pair("Song loan", "Song loan"), pair("Người hát", "The singer"), pair("Sáo", "Flute"), pair("Người dẫn đoàn", "Tour guide")],
      },
      {
        label: pair("Không gian gần gũi", "An intimate setting"),
        explanation: pair("Trong không gian nhỏ của một buổi Ca Huế, tiếng gõ có thể đến từ song loan dưới chân nhạc công.", "In a small Ca Huế gathering, the tapping may come from a song loan beneath a musician’s foot."),
        prompts: [
          [1, pair("Nhạc cụ gỗ có thể nằm ở đâu?", "Where might the wooden instrument sit?")],
          [3, pair("Không gian nào phù hợp với cuộc gặp truyền thống?", "What setting suits a traditional gathering?")],
        ],
        choices: [pair("Dưới chân nhạc công", "Under the musician’s foot"), pair("Không gian nhỏ", "An intimate space"), pair("Trên mái nhà", "On a roof"), pair("Sân vận động", "A stadium")],
      },
      {
        label: pair("Cùng thưởng thức", "Sharing the music"),
        explanation: pair("Chân điểm nhịp để tay tiếp tục đàn. Giữa các bài, người nghe và người diễn cùng bình phẩm.", "A foot keeps time while the hands play. Between pieces the listeners and performers share impressions."),
        prompts: [
          [2, pair("Dùng chân giúp nhạc công tiếp tục làm gì bằng tay?", "What can the hands keep doing while the foot taps?")],
          [4, pair("Giữa hai bài mọi người có thể làm gì?", "What might happen between pieces?")],
        ],
        choices: [pair("Chơi đàn", "Playing the strings"), pair("Bình phẩm bài vừa nghe", "Discussing the performance"), pair("Chỉnh ánh sáng", "Adjusting lights"), pair("Đổi sân khấu", "Changing stages")],
      },
    ],
  },
  {
    slug: "nha-nhac",
    name: pair("Nhã nhạc", "Court music"),
    summary: pair("Âm nhạc trong ngày lễ và buổi tiệc", "Music for ceremonies and banquets"),
    paragraphs: [
      [pair(
        "Trong cung đình Huế dưới triều Nguyễn, âm nhạc gắn liền với nhiều sinh hoạt của triều đình, từ những buổi tế lễ trang nghiêm đến những dịp vua mở tiệc. Tùy từng dịp mà cách tổ chức dàn nhạc, lựa chọn bài bản và trình diễn đều có những quy định riêng.",
        "At the Nguyễn court in Huế, music accompanied occasions as different as a solemn ceremony and a royal banquet. There were detailed rules about the size of the ensemble, the pieces to be played and how the musicians were to perform them.",
      ), s.nhaNhac],
      [pair(
        "Ở những nghi lễ quan trọng như lễ tế Nam Giao, người ta thường dùng dàn Đại nhạc. Nổi bật trong dàn nhạc là tiếng trống và tiếng kèn, hòa cùng âm thanh của các nhạc cụ khác như chũm chọe, tạo nên tiếng nhạc vang dội.",
        "For major ceremonies such as those at the Nam Giao altar, the court often called on the Đại nhạc ensemble. Drums and wind instruments known as kèn stood out above the other instruments, joined by the clash of cymbals in a powerful, ringing sound.",
      ), s.nhaNhac],
      [pair(
        "Còn trong những buổi yến tiệc hay dịp Tết Nguyên đán, dàn Tiểu nhạc lại mang đến không khí vui tươi, trang nhã. Có thể nghe thấy tiếng sáo hòa cùng tiếng đàn nguyệt, đàn nhị và đàn tỳ bà. Nhiều bài Tiểu nhạc còn có cả lời ca.",
        "At banquets and Lunar New Year celebrations, Tiểu nhạc brought a lighter, more festive sound. A flute might play alongside the moon lute, the two-stringed fiddle and the tỳ bà lute. Many pieces also had words to sing.",
      ), s.nhaNhac],
      [pair(
        "Tiếng trống vẫn có mặt trong cả hai dàn nhạc. Điều làm nên sắc thái riêng của mỗi dàn chính là cách tiếng trống ấy hòa với những âm thanh khác, sao cho phù hợp với từng dịp trong cung.",
        "Drums belonged in both ensembles. Part of what gave each its character was the company those drums kept, from the strong voices of the kèn to the gentler sounds of flutes and strings.",
      ), s.nhaNhac],
    ],
    checks: [
      {
        label: pair("Hai dàn nhạc", "Two ensembles"),
        explanation: pair("Đại nhạc thường dùng trong lễ tế, Tiểu nhạc thường góp mặt ở yến tiệc.", "Đại nhạc often accompanied ceremonies, while Tiểu nhạc featured at banquets."),
        prompts: [
          [2, pair("Dàn nào thường dùng ở lễ tế Nam Giao?", "Which ensemble often played at Nam Giao?")],
          [3, pair("Dàn nào thường góp mặt trong yến tiệc?", "Which ensemble often played at banquets?")],
        ],
        choices: [pair("Đại nhạc", "Đại nhạc"), pair("Tiểu nhạc", "Tiểu nhạc"), pair("Ban hợp xướng", "Choir"), pair("Tứ tấu dây", "String quartet")],
      },
      {
        label: pair("Dịp diễn", "Occasions"),
        explanation: pair("Lễ tế Nam Giao là một dịp diễn Đại nhạc, còn Tết Nguyên đán là dịp có thể nghe Tiểu nhạc.", "The Nam Giao ceremony featured Đại nhạc. Lunar New Year was an occasion for Tiểu nhạc."),
        prompts: [
          [2, pair("Địa điểm tế lễ nào được nhắc đến?", "Which ceremonial site is mentioned?")],
          [3, pair("Dịp đầu năm nào có Tiểu nhạc?", "Which new year celebration featured Tiểu nhạc?")],
        ],
        choices: [pair("Đàn Nam Giao", "Nam Giao altar"), pair("Tết Nguyên đán", "Lunar New Year"), pair("Đàn Xã Tắc", "Xã Tắc altar"), pair("Tết Trung thu", "Mid-Autumn Festival")],
      },
      {
        label: pair("Hòa âm", "Instrument combinations"),
        explanation: pair("Cả hai dàn đều có trống. Trong Tiểu nhạc, sáo hòa cùng các nhạc cụ dây như đàn nguyệt.", "Both ensembles use drums. In Tiểu nhạc the flute joins strings such as the moon lute."),
        prompts: [
          [4, pair("Nhạc cụ nào có ở cả hai dàn?", "What do both ensembles share?")],
          [3, pair("Nhạc cụ hơi nào hòa với đàn nguyệt trong bài?", "Which wind instrument joins the moon lute?")],
        ],
        choices: [pair("Trống", "Drums"), pair("Sáo", "Flute"), pair("Đàn bầu", "Monochord"), pair("Kèn đồng", "Trumpet")],
      },
    ],
  },
  {
    slug: "ho-gia-gao",
    name: pair("Hò giã gạo", "Rice-pounding songs"),
    summary: pair("Hết gạo rồi, sao vẫn còn tiếng chày?", "The rice is done. Why keep pounding?"),
    paragraphs: [
      [pair(
        "Ngày trước, ở những vùng quê xứ Huế, có khi gạo trong cối đã giã hết mà ngoài sân vẫn còn vang tiếng chày. Vì cuộc hò đang lúc vui, người ta lại cho trấu vào cối giã tiếp, cốt để giữ nhịp cho những câu hò.",
        "In the countryside around Huế, the sound of pestles sometimes rang across a courtyard long after the last of the rice had been pounded. When the singing was too enjoyable to stop, people would put rice husks in the mortar and carry on pounding just to keep the beat.",
      ), s.hoGao],
      [pair(
        "Từ một công việc quen thuộc trong đời sống hằng ngày, giã gạo đã trở thành dịp để mọi người trong làng gặp gỡ, đối đáp với nhau. Mở đầu cuộc hò thường là những câu mời, câu chào. Thấy có người còn ngần ngại đứng ngoài, người trong sân có thể cất lên một lời mời thật dí dỏm để kéo bạn vào cùng vui.",
        "An everyday task had become an occasion for neighbours to gather and trade lines of song. A gathering would often open with sung greetings and invitations. If someone lingered shyly at the edge of the courtyard, a playful invitation might draw them in.",
      ), s.hoGao],
      [pair(
        "Theo nhịp chày, người hò cất câu trước, gọi là phần xướng. Những người đứng xung quanh cối cùng góp giọng đáp lại, gọi là phần xô. Cứ thế, lời của một người lại được nối tiếp bằng tiếng hò của cả đám đông.",
        "Keeping time with the pestle, a lead singer would sing a line known as the xướng. The people around the mortar would answer together in the xô. Each time a single voice rang out, a chorus followed.",
      ), s.hoGao],
      [pair(
        "Có lẽ đó cũng là cái duyên của hò giã gạo. Một người lúc mới đến chỉ định đứng nghe, đến khi hòa giọng vào phần xô đã trở thành người trong cuộc.",
        "Part of the charm of hò giã gạo was how easily the roles could change. Someone who had come just to listen became a performer the moment they joined the response.",
      ), s.hoGao],
    ],
    checks: [
      {
        label: pair("Lời hò", "Call and response"),
        explanation: pair("Xướng là phần một người cất câu trước, xô là phần mọi người cùng đáp.", "Xướng is the solo call and xô is the group response."),
        prompts: [
          [3, pair("Phần hát dẫn gọi là gì?", "What is the lead call called?")],
          [3, pair("Phần đáp của đám đông gọi là gì?", "What is the group response called?")],
        ],
        choices: [pair("Xướng", "Xướng"), pair("Xô", "Xô"), pair("Ru", "Ru"), pair("Vè", "Vè")],
      },
      {
        label: pair("Quanh cối", "Around the mortar"),
        explanation: pair("Người hò đứng quanh cối, có khi giã trấu thay gạo để giữ nhịp.", "Singers gathered around the mortar, sometimes pounding husks instead of rice for rhythm."),
        prompts: [
          [1, pair("Người ta cho gì vào cối khi hết gạo?", "What goes into the mortar once the rice is gone?")],
          [3, pair("Mọi người đứng quanh vật gì để hò đáp?", "What do the singers gather around?")],
        ],
        choices: [pair("Trấu", "Rice husks"), pair("Cối", "Mortar"), pair("Cát", "Sand"), pair("Trống", "Drum")],
      },
      {
        label: pair("Lời mời", "An invitation"),
        explanation: pair("Tiếng chày giữ nhịp cho cuộc hò, còn câu mời giúp người đang ngần ngại cùng tham gia.", "The pestle kept time and a welcoming verse encouraged hesitant listeners to join."),
        prompts: [
          [1, pair("Vì sao vẫn giã khi hết gạo?", "Why keep pounding after the rice is done?")],
          [2, pair("Câu mời dí dỏm nhằm mục đích gì?", "Why sing a playful invitation?")],
        ],
        choices: [pair("Giữ nhịp", "Keep the beat"), pair("Mời người ngoài sân tham gia", "Draw onlookers in"), pair("Báo hết giờ", "Signal the end"), pair("Đếm số người", "Count the crowd")],
      },
    ],
  },
  {
    slug: "ao-dai",
    name: pair("Áo dài Huế", "Huế áo dài"),
    summary: pair("Chiếc áo trong hộp", "The dress in the display case"),
    paragraphs: [
      [pair(
        "Một chiếc áo dài Huế đặt trong tủ kính có thể cho người xem biết khá nhiều điều, từ màu vải, dáng áo cho đến từng đường kim mũi chỉ. Nhưng nếu chỉ có chiếc áo ấy thôi, ta sẽ khó biết người thợ đã làm thế nào để may vừa cho người mặc.",
        "An áo dài from Huế in a glass case can tell us quite a lot. We can see the colour of the fabric, the shape of the dress and even the individual stitches. What’s harder to see is how the tailor made the dress fit the person who would wear it.",
      ), s.aoDai],
      [pair(
        "Chẳng hạn, khi khách đến thử áo, người thợ nhìn vào đâu để biết chỗ nào cần sửa? Còn người mặc, qua những lần chọn áo cho từng dịp khác nhau, đã tìm được kiểu áo hợp với mình như thế nào?",
        "At a fitting, what tells the tailor where to make an adjustment? And over years of choosing an áo dài for different occasions, how does the wearer discover what suits them?",
      ), s.aoDai],
      [pair(
        "Cả hai câu chuyện ấy đều có chỗ trong tên gọi của một di sản văn hóa phi vật thể quốc gia được ghi danh vào năm hai nghìn không trăm hai mươi tư. Đó là “Tri thức may, mặc áo dài Huế”, thuộc loại hình tri thức dân gian.",
        "Both sides of that story have a place in the name of a tradition added to Viet Nam’s national inventory of intangible cultural heritage in 2024. It’s listed under folk knowledge as Tri thức may, mặc áo dài Huế, the knowledge of making and wearing the Huế áo dài.",
      ), s.aoDai],
      [pair(
        "Bên cạnh chiếc áo được gìn giữ trong tủ kính còn có những kinh nghiệm nằm trong đôi tay người may và trong cách người Huế chọn mặc áo dài. Muốn hiểu thêm về chiếc áo, có lẽ điều thú vị nhất là được nghe chính những người ấy kể chuyện.",
        "The dress can be kept in a glass case. Much of the knowledge behind it lives with the people who make and wear it, and that’s where the next part of its story begins.",
      ), s.aoDai],
    ],
    checks: [
      {
        label: pair("Tên di sản", "Heritage designation"),
        explanation: pair("Tri thức may, mặc áo dài Huế được ghi danh ở loại hình tri thức dân gian.", "The knowledge of making and wearing the Huế áo dài is listed as folk knowledge."),
        prompts: [
          [3, pair("Tên di sản nhắc đến hai việc gì?", "Which skills does the heritage name?")],
          [3, pair("Di sản thuộc loại hình nào?", "Which category is it listed under?")],
        ],
        choices: [pair("May và mặc", "Making and wearing"), pair("Tri thức dân gian", "Folk knowledge"), pair("Thêu và nhuộm", "Embroidery and dyeing"), pair("Lễ hội", "Festival")],
      },
      {
        label: pair("Sau tủ kính", "Beyond the display"),
        explanation: pair("Có thể thấy đường chỉ trên áo nhưng khó biết cách người thợ đã chỉnh cho vừa.", "Stitches are visible, but the tailor’s fitting decisions are hard to see in the finished dress."),
        prompts: [
          [1, pair("Chi tiết nhỏ nào do kim tạo ra có thể thấy qua kính?", "What tiny detail made with a needle is visible?")],
          [1, pair("Điều gì khó biết nếu chỉ xem áo?", "What is hard to infer from the dress alone?")],
        ],
        choices: [pair("Đường kim mũi chỉ", "Stitches"), pair("Cách thợ may cho vừa", "How the tailor achieved the fit"), pair("Màu vải", "Fabric colour"), pair("Dáng áo", "Shape of the dress")],
      },
      {
        label: pair("Hai góc nhìn", "Two perspectives"),
        explanation: pair("Người may chỉnh áo khi thử. Người mặc tìm kiểu áo hợp với từng dịp.", "The tailor adjusts the fit and the wearer chooses a style for the occasion."),
        prompts: [
          [2, pair("Ai biết cần sửa chỗ nào khi thử áo?", "Who decides where to adjust the fit?")],
          [2, pair("Ai chọn kiểu áo phù hợp từng dịp trong bài?", "Who chooses what to wear for each occasion?")],
        ],
        choices: [pair("Người may", "Tailor"), pair("Người mặc", "Wearer"), pair("Người chụp ảnh", "Photographer"), pair("Người dệt vải", "Weaver")],
      },
    ],
  },
  {
    slug: "cau-ngu",
    name: pair("Lễ hội cầu ngư", "Fishing festival"),
    summary: pair("Khi chuyện đi biển vào ngày hội", "A fishing trip on festival day"),
    paragraphs: [
      [pair(
        "Ở vùng biển Thuận An, mong ước về những ngày mưa thuận gió hòa, những mùa tôm cá bội thu được người dân gửi gắm vào lễ hội cầu ngư. Ngay trong ngày hội, công việc đánh bắt quen thuộc của ngư dân cũng trở thành một trò diễn dân gian.",
        "In the coastal area of Thuận An, fishing families bring their hopes for favourable weather and plentiful catches of fish and shrimp to a festival called cầu ngư. The work people do out at sea even finds its way into the festivities as a folk performance.",
      ), s.thuanAn],
      [pair(
        "Tại làng Thái Dương Hạ, bên cạnh những nghi thức truyền thống, người dân còn tổ chức đua ghe và diễn lại cảnh đánh cá. Bên cạnh không khí sôi nổi của cuộc đua, trò đánh cá có cái thú riêng khi đưa một cảnh sinh hoạt quen thuộc của làng vào ngày hội.",
        "In Thái Dương Hạ village, traditional rites are accompanied by boat races and a re-enactment of a fishing trip. The races bring the excitement of competition, while the fishing scene offers a different pleasure: seeing a familiar part of village life turned into a performance.",
      ), s.thaiDuongHa],
      [pair(
        "Điều người làng mong đợi còn nằm ở những chuyến ra khơi sau ngày hội, khi ghe thuyền thực sự trở về với khoang đầy tôm cá.",
        "The hopes behind the celebration reach beyond the festival itself, to the days when the boats head out to sea again and, with luck, return with a good catch.",
      ), s.thuanAn],
    ],
    checks: [
      {
        label: pair("Ngày hội", "Festival activities"),
        explanation: pair("Đua ghe là dịp tranh tài, còn trò đánh cá diễn lại công việc của ngư dân.", "Boat racing is competitive, while the fishing performance recreates everyday work."),
        prompts: [
          [2, pair("Hoạt động nào là cuộc tranh tài?", "Which activity is a competition?")],
          [2, pair("Hoạt động nào diễn lại công việc ngư dân?", "Which activity re-enacts the fishers’ work?")],
        ],
        choices: [pair("Đua ghe", "Boat racing"), pair("Trò đánh cá", "Mock fishing"), pair("Đấu vật", "Wrestling"), pair("Dệt lưới", "Net weaving")],
      },
      {
        label: pair("Vùng biển", "The coast"),
        explanation: pair("Câu chuyện giới thiệu vùng Thuận An rồi kể trò đánh cá ở làng Thái Dương Hạ.", "The story introduces Thuận An and describes the fishing scene in Thái Dương Hạ village."),
        prompts: [
          [1, pair("Vùng biển nào được giới thiệu?", "Which coastal area is introduced?")],
          [2, pair("Làng nào có trò đánh cá trong bài?", "Which village stages the fishing scene?")],
        ],
        choices: [pair("Thuận An", "Thuận An"), pair("Thái Dương Hạ", "Thái Dương Hạ"), pair("Phước Tích", "Phước Tích"), pair("Thanh Tiên", "Thanh Tiên")],
      },
      {
        label: pair("Lời cầu", "Hopes for the season"),
        explanation: pair("Người dân mong mưa thuận gió hòa và những chuyến đi biển được nhiều tôm cá.", "The community hopes for favourable weather and plentiful catches of shrimp and fish."),
        prompts: [
          [1, pair("Người dân mong thời tiết thế nào?", "What weather do families hope for?")],
          [1, pair("Ngư dân cầu mong điều gì khi đánh bắt?", "What do fishers hope to bring home?")],
        ],
        choices: [pair("Mưa thuận gió hòa", "Favourable weather"), pair("Tôm cá bội thu", "Plentiful catches"), pair("Gió lớn quanh năm", "Strong winds all year"), pair("Thuyền đua mới", "New racing boats")],
      },
    ],
  },
]);
