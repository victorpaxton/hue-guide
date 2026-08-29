import type { Route } from "@/types/heritage";

/**
 * Lăng Minh Mạng (Hiếu lăng), about 12 km upriver from Huế.
 *
 * The most rigidly composed thing the Nguyễn ever built, and the one whose
 * owner never saw it. Minh Mạng spent fourteen years choosing the ground,
 * approved the drawings himself, then died four months after the first spade
 * went in. Thiệu Trị built the rest exactly to his father's plans.
 *
 * That is the thread: a design so complete it could be executed by someone
 * else after the designer was dead. Every other route here is about people
 * changing a place over time — this one is about a place refusing to change.
 *
 * **The best GPS geometry of any destination in this app.** The Thần đạo runs
 * over 700 m in a straight line and the buildings are strung along it, so the
 * stops space themselves: the tightest pair is 52 m and the rest sit between
 * 79 m and 130 m apart. Đại Nội's tightest pair is 51 m, for comparison.
 *
 * **Coordinates come from OpenStreetMap and are unverified on site.** Hiển
 * Đức Môn and Điện Sùng Ân are 43 m apart — under the 45 m floor the other
 * routes hold to — so they are one stop, at the gate, exactly as Hiển Lâm Các
 * and the Cửu Đỉnh are one stop at Đại Nội.
 *
 * There is no recorded narration yet, so every stop is read by text-to-speech.
 */
export const langMinhMang: Route = {
  id: "lang-minh-mang",
  name: { vi: "Lăng Minh Mạng, Huế", en: "Tomb of Minh Mang, Hue" },
  stops: [
    {
      id: "lang-minh-mang.dai-hong-mon",
      order: 1,
      name: { vi: "Đại Hồng Môn", en: "Dai Hong Gate" },
      summary: {
        vi: "Cổng chính cao hơn chín mét, mở đúng một lần trong lịch sử rồi đóng vĩnh viễn.",
        en: "A main gate over nine metres high, opened exactly once, then sealed for good.",
      },
      story: {
        vi: "Bạn đang đứng trước một cánh cổng đã đóng gần hai trăm năm. Đại Hồng Môn mở đầu trục Thần đạo, là cổng chính vào lăng, xây bằng vôi gạch, cao hơn 9 mét và rộng 12 mét. Cổng có ba lối đi với 24 lá mái lô nhô cao thấp, trang trí đồ án cá chép hóa rồng và long vân, được coi là tiêu biểu của loại cổng tam quan đời Nguyễn. Nhưng điều đáng nhớ nhất về nó không phải kích thước. Cổng này chỉ mở một lần duy nhất, để đưa quan tài của vua vào trong lăng, sau đó được đóng kín. Ra vào phải qua hai cổng phụ là Tả Hồng Môn và Hữu Hồng Môn. Nghĩa là công trình được làm cầu kỳ nhất ở lối vào là thứ không ai được dùng. Nó không phải cửa. Nó là một lời tuyên bố. Câu chuyện dẫn tới cánh cổng này bắt đầu từ rất lâu trước đó. Tháng 2 năm 1820 vua Gia Long qua đời, hoàng tử thứ tư là Nguyễn Phúc Đảm lên ngôi, lấy niên hiệu Minh Mạng. Làm vua được bảy năm, ông cho người đi tìm đất xây Sơn lăng cho mình. Quan Địa lý Lê Văn Đức chọn được một cuộc đất tốt ở địa phận núi Cẩm Kê, gần ngã ba Bằng Lãng, nơi hợp lưu của hai nguồn Tả Trạch và Hữu Trạch tạo thành sông Hương. Nhưng phải ròng rã 14 năm cân nhắc, chọn lựa, đến năm 1840 nhà vua mới quyết định cho xây lăng tẩm của mình ở nơi này. Ông cho đổi tên núi Cẩm Kê thành Hiếu Sơn và gọi tên lăng là Hiếu lăng. Mười bốn năm để chọn một chỗ nằm. Đó là con người mà tuyến đi này nói về: một người muốn mọi thứ đúng đến mức chịu đợi mười bốn năm, rồi tự tay duyệt bản vẽ, rồi chết trước khi kịp thấy nó dựng lên.",
        en: "You are standing in front of a gate that has been shut for nearly two hundred years. Dai Hong Mon opens the Than dao, the spirit road, and is the main gate of the tomb: lime and brick, over 9 metres high and 12 metres wide, with three passages and 24 roof leaves rising and falling across it, decorated with carp turning into dragons and dragons in cloud. It is considered the model of the Nguyen three-passage gate. But the thing worth remembering is not its size. This gate was opened once only, to carry the king's coffin into the tomb, and was then sealed. Everyone since has come and gone through the two side gates, Ta Hong Mon and Huu Hong Mon. Which means the most elaborate structure at the entrance is the one nobody may use. It is not a door. It is a statement. The story that leads to this gate begins much earlier. In the second month of 1820 Emperor Gia Long died and his fourth son, Nguyen Phuc Dam, took the throne with the reign name Minh Mang. Seven years into his reign he sent men to find ground for his own tomb. The geomancer Le Van Duc found good ground on Cam Ke mountain, near the Bang Lang fork where the Ta Trach and Huu Trach join to make the Perfume River. But it took fourteen unbroken years of weighing and choosing before, in 1840, the king finally decided to build here. He renamed Cam Ke mountain as Hieu Son and called the tomb Hieu lang. Fourteen years to choose a place to lie down. That is the man this walk is about: someone who wanted it right enough to wait fourteen years, then approved the drawings personally, then died before he could see any of it standing.",
      },
      facts: [
        {
          label: { vi: "Tên chữ của lăng", en: "The tomb's formal name" },
          value: { vi: "Hiếu lăng", en: "Hieu lang" },
        },
        {
          label: { vi: "Kích thước cổng", en: "Gate size" },
          value: { vi: "Cao hơn 9 m, rộng 12 m, 24 lá mái", en: "Over 9 m high, 12 m wide, 24 roof leaves" },
        },
        {
          label: { vi: "Số lần mở", en: "Times opened" },
          value: { vi: "Một — để đưa quan tài vua vào", en: "One — to bring in the king's coffin" },
        },
        {
          label: { vi: "Thời gian chọn đất", en: "Time spent choosing the site" },
          value: { vi: "14 năm", en: "14 years" },
        },
      ],
      suggestedQuestions: [
        { vi: "Vì sao cổng chính lại bị đóng kín?", en: "Why is the main gate sealed?" },
        { vi: "Ai chọn mảnh đất này?", en: "Who chose this ground?" },
      ],
      prediction: {
        id: "dai-hong-mon-predict",
        prompt: {
          vi: "Đại Hồng Môn là cổng chính của lăng. Trong suốt lịch sử, nó được mở bao nhiêu lần?",
          en: "Dai Hong Mon is the tomb's main gate. In its whole history, how many times has it been opened?",
        },
        options: [
          { vi: "Đúng một lần", en: "Exactly once" },
          { vi: "Mỗi năm một lần vào ngày giỗ vua", en: "Once a year, on the king's death anniversary" },
          { vi: "Mở thường xuyên cho khách hành hương", en: "Regularly, for pilgrims" },
        ],
        correctIndex: 0,
        reveal: {
          vi: "Một lần, để đưa quan tài vua vào, rồi đóng kín. Ai vào lăng cũng phải đi cổng phụ.",
          en: "Once, to bring the king's coffin in, then sealed. Everyone else uses the side gates.",
        },
      },
      quiz: [
        {
          id: "dai-hong-mon-q1",
          prompt: {
            vi: "Vua Minh Mạng mất bao lâu để quyết định chọn mảnh đất xây lăng?",
            en: "How long did Minh Mang take to settle on the ground for his tomb?",
          },
          options: [
            { vi: "Mười bốn năm cân nhắc, chọn lựa", en: "Fourteen years of weighing and choosing" },
            { vi: "Vài tháng sau khi lên ngôi", en: "A few months after taking the throne" },
            { vi: "Ông không chọn — Thiệu Trị chọn sau khi ông mất", en: "He did not — Thieu Tri chose it after his death" },
          ],
          correctIndex: 0,
          hint: {
            vi: "Quan Địa lý Lê Văn Đức tìm được đất từ sớm, nhưng nhà vua vẫn chưa quyết.",
            en: "The geomancer Le Van Duc found the ground early, but the king still would not decide.",
          },
          why: {
            vi: "Sự chậm rãi ấy chính là chìa khóa của cả khu lăng. Người này không làm gì mà chưa tính cho xong.",
            en: "That slowness is the key to the whole tomb. This was a man who settled a thing completely before he did it.",
          },
        },
        {
          id: "dai-hong-mon-q2",
          prompt: {
            vi: "Vì sao vua Minh Mạng đổi tên núi Cẩm Kê thành Hiếu Sơn?",
            en: "Why did Minh Mang rename Cam Ke mountain as Hieu Son?",
          },
          options: [
            {
              vi: "Vì ông quyết định xây lăng ở đó và gọi lăng là Hiếu lăng",
              en: "Because he decided to build his tomb there and named it Hieu lang",
            },
            {
              vi: "Vì ngọn núi cũ trùng tên với một vị tướng phản nghịch",
              en: "Because the old name clashed with that of a rebel general",
            },
            {
              vi: "Vì người Chăm đã gọi ngọn núi bằng tên ấy từ trước",
              en: "Because the Cham had called the mountain that already",
            },
          ],
          correctIndex: 0,
          hint: {
            vi: "Tên núi và tên lăng đi với nhau, cùng một chữ.",
            en: "The name of the mountain and the name of the tomb share a word.",
          },
          why: {
            vi: "Đổi tên một ngọn núi cho hợp với công trình mình sắp xây là cách nói rằng cảnh vật phải theo bản thiết kế, chứ không phải ngược lại.",
            en: "Renaming a mountain to suit the building you plan to put on it says the landscape will follow the design, not the other way round.",
          },
        },
      ],
      // OpenStreetMap way `Đại Hồng Môn`, at the eastern head of the axis.
      coords: { latitude: 16.38746, longitude: 107.57072 },
      coordsVerified: false,
      triggerRadiusM: 30,
      sources: [
        {
          title: "Lăng Minh Mạng — Wikipedia tiếng Việt",
          url: "https://vi.wikipedia.org/wiki/L%C4%83ng_Minh_M%E1%BA%A1ng",
        },
      ],
    },
    {
      id: "lang-minh-mang.bi-dinh",
      order: 2,
      name: { vi: "Bi Đình và sân Bái Đình", en: "The Stele Pavilion and Court" },
      summary: {
        vi: "Một tấm bia do người con viết về người cha — vì người cha không kịp.",
        en: "A stele written by the son about the father, because the father did not live to.",
      },
      story: {
        vi: "Sau Đại Hồng Môn là Bái Đình, lát gạch Bát Tràng, sân rộng 45 mét mỗi bề, hai bên có hai hàng tượng quan văn võ, voi ngựa bằng đá đứng chầu. Cuối sân là Bi Đình tọa lạc trên Phụng Thần Sơn, bên trong có bia Thánh đức thần công bằng đá Thanh ghi bài văn bia của vua Thiệu Trị viết về tiểu sử và công đức của vua cha. Hãy chú ý câu vừa rồi. Bia do người con viết, không phải người cha. Đó là điều bình thường ở các lăng vua Nguyễn, và nó khiến lăng Tự Đức trở thành ngoại lệ đáng nhớ đến thế — vì Tự Đức không có con nối dõi nên phải tự viết bia cho mình. Ở đây thì mọi thứ diễn ra đúng trật tự: cha mất, con lên ngôi, con ca ngợi cha bằng đá. Nhưng trật tự ấy suýt không thành. Tháng 4 năm 1840, công cuộc kiến thiết Hiếu lăng bắt đầu. Vua sai các quan Lê Đăng Danh, Nguyễn Trung Mậu và Lý Văn Phức điều khiển lính và thợ thuyền lên đây đào hồ đắp La thành. Tháng 8 năm 1840, Minh Mạng lên kiểm tra, thấy công việc đào hồ Trừng Minh không vừa ý nên giáng chức các quan trông coi và đình chỉ công việc. Một tháng sau, công việc vừa được tiếp tục thì Minh Mạng lâm bệnh qua đời, vào ngày 28 tháng Chạp năm Canh Tý, tức ngày 20 tháng 1 năm 1841. Vua Thiệu Trị lên nối ngôi, chỉ một tháng sau đã sai các quan đại thần Tạ Quang Cự, Hà Duy Phiên, Nguyễn Tri Phương chỉ huy gần 10.000 lính và thợ thi công tiếp công trình theo đúng họa đồ của vua cha để lại. Ngày 20 tháng 8 năm 1841, thi hài vua Minh Mạng được đưa vào an táng ở Bửu Thành, nhưng công việc xây lăng mãi đến đầu năm 1843 mới hoàn tất. Người nằm ở đây được chôn trong một công trường.",
        en: "Past Dai Hong Mon lies the Bai Dinh, paved in Bat Trang tile, a court 45 metres on each side, lined with two rows of stone mandarins, elephants and horses standing in attendance. At the far end the Bi Dinh sits on Phung Than Son, and inside it a stele of Thanh stone carries the text Thanh duc than cong, written by Emperor Thieu Tri about his father's life and merits. Notice that sentence. The stele was written by the son, not the father. That is the normal arrangement at a Nguyen tomb, and it is what makes the tomb of Tu Duc so memorable an exception — Tu Duc had no heir, so he had to write his own. Here everything happens in the proper order: the father dies, the son takes the throne, the son praises the father in stone. But that order nearly failed. In the fourth month of 1840 the building of Hieu lang began. The king sent the officials Le Dang Danh, Nguyen Trung Mau and Ly Van Phuc to direct soldiers and craftsmen in digging the lakes and raising the outer wall. In the eighth month of 1840 Minh Mang came to inspect, was displeased with the digging of Trung Minh lake, demoted the officials in charge and halted the work. A month after it resumed, Minh Mang fell ill and died, on the 28th day of the twelfth lunar month in the year Canh Ty — 20 January 1841. Thieu Tri succeeded him, and within a single month had sent the senior officials Ta Quang Cu, Ha Duy Phien and Nguyen Tri Phuong to command nearly 10,000 soldiers and craftsmen to carry on the work exactly according to the drawings his father had left. On 20 August 1841 Minh Mang's body was interred in the Buu Thanh, but the tomb was not finished until early 1843. The man who lies here was buried in a building site.",
      },
      facts: [
        {
          label: { vi: "Sân Bái Đình", en: "The court" },
          value: { vi: "Rộng 45 × 45 m, lát gạch Bát Tràng", en: "45 × 45 m, Bat Trang tile" },
        },
        {
          label: { vi: "Bia", en: "The stele" },
          value: {
            vi: "Thánh đức thần công, do vua Thiệu Trị viết",
            en: "Thanh duc than cong, written by Thieu Tri",
          },
        },
        {
          label: { vi: "Minh Mạng qua đời", en: "Minh Mang died" },
          value: { vi: "20 tháng 1 năm 1841", en: "20 January 1841" },
        },
        {
          label: { vi: "An táng", en: "Interred" },
          value: { vi: "20 tháng 8 năm 1841", en: "20 August 1841" },
        },
      ],
      suggestedQuestions: [
        { vi: "Vì sao Minh Mạng đình chỉ công việc năm 1840?", en: "Why did Minh Mang halt the work in 1840?" },
        { vi: "Bia Thánh đức thần công nói gì?", en: "What does the Thanh duc than cong stele say?" },
      ],
      prediction: {
        id: "bi-dinh-mm-predict",
        prompt: {
          vi: "Minh Mạng khởi công lăng tháng 4 năm 1840. Chuyện gì xảy ra chỉ vài tháng sau đó?",
          en: "Minh Mang broke ground in the fourth month of 1840. What happened only months later?",
        },
        options: [
          { vi: "Ông lâm bệnh và qua đời", en: "He fell ill and died" },
          { vi: "Công trình bị bão phá hỏng hoàn toàn", en: "A storm destroyed the works completely" },
          { vi: "Ông đổi ý và chọn một mảnh đất khác", en: "He changed his mind and chose different ground" },
        ],
        correctIndex: 0,
        reveal: {
          vi: "Ngày 20 tháng 1 năm 1841. Ông đợi mười bốn năm để chọn đất, rồi không kịp thấy lăng dựng lên.",
          en: "On 20 January 1841. He waited fourteen years to choose the ground, and never saw it built.",
        },
      },
      quiz: [
        {
          id: "bi-dinh-mm-q1",
          prompt: {
            vi: "Sau khi Minh Mạng mất, vua Thiệu Trị cho xây tiếp lăng theo cách nào?",
            en: "After Minh Mang's death, how did Thieu Tri carry on building the tomb?",
          },
          options: [
            {
              vi: "Theo đúng họa đồ của vua cha để lại",
              en: "Exactly according to the drawings his father left",
            },
            {
              vi: "Theo một thiết kế mới, đơn giản hơn để tiết kiệm",
              en: "To a new, simpler design to save money",
            },
            {
              vi: "Ông dừng hẳn công trình và chỉ giữ phần mộ",
              en: "He stopped the work and kept only the grave",
            },
          ],
          correctIndex: 0,
          hint: {
            vi: "Chỉ một tháng sau khi lên ngôi, ông đã sai gần mười nghìn lính và thợ lên đây.",
            en: "Within a month of taking the throne he sent nearly ten thousand soldiers and craftsmen here.",
          },
          why: {
            vi: "Một bản thiết kế hoàn chỉnh đến mức người khác thi công được sau khi tác giả đã chết. Đó là điều làm nên khu lăng này.",
            en: "A design complete enough to be executed by someone else after its author was dead. That is what this tomb is.",
          },
        },
        {
          id: "bi-dinh-mm-q2",
          prompt: {
            vi: "Bia Thánh đức thần công ở đây do ai viết?",
            en: "Who wrote the Thanh duc than cong stele here?",
          },
          options: [
            { vi: "Vua Thiệu Trị, viết về vua cha", en: "Emperor Thieu Tri, about his father" },
            { vi: "Chính vua Minh Mạng, viết về mình", en: "Minh Mang himself, about himself" },
            { vi: "Quan Địa lý Lê Văn Đức", en: "The geomancer Le Van Duc" },
          ],
          correctIndex: 0,
          hint: {
            vi: "Ở lăng Nguyễn, người viết bia thường là người kế vị.",
            en: "At a Nguyen tomb, the stele is normally written by the successor.",
          },
          why: {
            vi: "Đây là trật tự bình thường, và chính vì bình thường mà lăng Tự Đức — nơi vua phải tự viết bia cho mình — mới đáng chú ý đến thế.",
            en: "This is the normal order, and it is exactly why the tomb of Tu Duc, where the king had to write his own, stands out so sharply.",
          },
        },
      ],
      // OpenStreetMap way `Bi Dinh`, on Phụng Thần Sơn at the head of the court.
      coords: { latitude: 16.38753, longitude: 107.57024 },
      coordsVerified: false,
      triggerRadiusM: 30,
      sources: [
        {
          title: "Lăng Minh Mạng — Wikipedia tiếng Việt",
          url: "https://vi.wikipedia.org/wiki/L%C4%83ng_Minh_M%E1%BA%A1ng",
        },
      ],
    },
    {
      id: "lang-minh-mang.hien-duc-mon",
      order: 3,
      name: { vi: "Hiển Đức Môn và điện Sùng Ân", en: "Hien Duc Gate and Sung An Hall" },
      summary: {
        vi: "Khu thờ nằm trong một vòng tường vuông kép — phần duy nhất của lăng thuộc về người sống.",
        en: "The shrine inside a double square wall — the one part of the tomb built for the living.",
      },
      story: {
        vi: "Khu tẩm thờ nằm trong vòng tường thành kép kín hình vuông, trổ cửa bốn mặt. Cổng chính của khu tẩm là Hiển Đức Môn, một cổng tam quan bằng gỗ, có cổ lâu. Trung tâm khu tẩm là điện Sùng Ân, làm kiểu nhà kép, mặt nền 23,45 mét nhân 22,05 mét, bên trong thờ bài vị của vua và bà Tá Thiên Nhân Hoàng hậu. Phía trước hai bên có Đông và Tây Phối điện, phía sau có Tả và Hữu Tòng viện. Kết thúc khu vực này là Hoằng Trạch Môn, cửa vòm xây bằng gạch. Đây là chỗ đáng dừng lại, vì có một nhận xét rất sắc về khu lăng này: tất cả những công trình mang tính hiện thực dường như dừng lại ở khu vực tẩm điện. Nói cách khác, từ đây trở về trước là chỗ dành cho người sống. Người ta đến đây để cúng, để dọn dẹp, để làm những việc thực tế của một khu thờ. Từ đây trở đi, mọi thứ chuyển sang một thứ ngôn ngữ khác — hồ hình trăng non, lầu tám mái, những con số mang nghĩa. Hai bên khu tẩm là hồ Trừng Minh, gồm hai nửa nối thông với nhau ở phía sau điện Sùng Ân, nơi có ba cây cầu đá bắc qua, giống như hai lá phổi xanh bao bọc lấy điện Sùng Ân và các kiến trúc trên trục Thần đạo. Hình thể toàn khu lăng được ví như một người nằm nghỉ trong tư thế thoải mái, đầu gối lên núi Kim Phụng, chân duỗi ra ngã ba sông ở trước mặt, hai nửa hồ Trừng Minh như đôi cánh tay buông xuôi tự nhiên. Cả khu lăng rộng 18 hecta, riêng diện tích cấm địa quanh lăng là 475 hecta, với La thành dài 1.750 mét bao bọc. Người ta đã tính toán để một người nằm xuống trông giống như đang nghỉ ngơi, và dành ra gần năm trăm hecta để không ai làm phiền giấc ngủ ấy.",
        en: "The shrine precinct sits inside a closed double square wall with openings on all four sides. Its main entrance is Hien Duc Mon, a wooden three-passage gate with a tower above. At the centre stands Sung An hall, built in the double-house form, its platform 23.45 by 22.05 metres, holding the tablets of the king and of Ta Thien Nhan Hoang hau. The East and West flanking halls stand before it, the Left and Right attendant houses behind. The precinct ends at Hoang Trach Mon, a brick vaulted gate. This is worth pausing at, because there is a sharp observation to be made about this tomb: everything of a practical nature seems to stop at the shrine precinct. Put another way, from here backwards is the part built for the living. People came here to make offerings, to sweep, to do the ordinary work of a shrine. From here onwards, the place switches into a different language — a crescent lake, an eight-roofed pavilion, numbers that mean something. On either side lies Trung Minh lake, two halves joined behind Sung An hall where three stone bridges cross, like two green lungs enclosing the hall and the structures along the spirit road. The shape of the whole tomb is likened to a person lying at ease: the head pillowed on Kim Phung mountain, the feet stretched towards the river fork in front, the two halves of Trung Minh lake like a pair of arms laid down naturally. The tomb covers 18 hectares, with a forbidden zone around it of 475, and an outer wall 1,750 metres long. Someone worked out how to make a man lying down look as though he were resting, and then set aside nearly five hundred hectares so that nobody would disturb the sleep.",
      },
      facts: [
        {
          label: { vi: "Điện Sùng Ân", en: "Sung An hall" },
          value: { vi: "Nền 23,45 × 22,05 m, kiểu nhà kép", en: "Platform 23.45 × 22.05 m, double-house form" },
        },
        {
          label: { vi: "Thờ ai", en: "Whose tablets" },
          value: {
            vi: "Vua Minh Mạng và bà Tá Thiên Nhân Hoàng hậu",
            en: "Minh Mang and Ta Thien Nhan Hoang hau",
          },
        },
        {
          label: { vi: "Diện tích lăng", en: "Tomb area" },
          value: { vi: "18 ha, cấm địa quanh lăng 475 ha", en: "18 ha, with a 475 ha forbidden zone" },
        },
        {
          label: { vi: "La thành", en: "Outer wall" },
          value: { vi: "Dài 1.750 m", en: "1,750 m long" },
        },
      ],
      suggestedQuestions: [
        { vi: "Hồ Trừng Minh có vai trò gì?", en: "What is Trung Minh lake for?" },
        { vi: "Vì sao khu tẩm lại nằm trong tường vuông kép?", en: "Why is the shrine inside a double square wall?" },
      ],
      prediction: {
        id: "hien-duc-mon-predict",
        prompt: {
          vi: "Toàn bộ hình thể khu lăng Minh Mạng được ví với hình ảnh gì?",
          en: "What is the shape of the whole Minh Mang tomb likened to?",
        },
        options: [
          {
            vi: "Một người nằm nghỉ, đầu gối lên núi, chân duỗi ra ngã ba sông",
            en: "A person lying at ease, head on a mountain, feet towards the river fork",
          },
          { vi: "Một con rồng cuộn quanh ngọn đồi", en: "A dragon coiled around the hill" },
          { vi: "Một chiếc thuyền neo giữa hai dòng nước", en: "A boat moored between two currents" },
        ],
        correctIndex: 0,
        reveal: {
          vi: "Hai nửa hồ Trừng Minh là đôi cánh tay buông xuôi tự nhiên.",
          en: "The two halves of Trung Minh lake are the arms, laid down naturally.",
        },
      },
      quiz: [
        {
          id: "hien-duc-mon-q1",
          prompt: {
            vi: "Điện Sùng Ân thờ bài vị của những ai?",
            en: "Whose tablets does Sung An hall hold?",
          },
          options: [
            {
              vi: "Vua Minh Mạng và bà Tá Thiên Nhân Hoàng hậu",
              en: "Minh Mang and Ta Thien Nhan Hoang hau",
            },
            {
              vi: "Vua Minh Mạng và vua Thiệu Trị",
              en: "Minh Mang and Thieu Tri",
            },
            {
              vi: "Vua Gia Long và toàn bộ các chúa Nguyễn",
              en: "Gia Long and all the Nguyen lords",
            },
          ],
          correctIndex: 0,
          hint: {
            vi: "Một ông vua và chính thất của ông, không phải người kế vị.",
            en: "A king and his principal consort, not his successor.",
          },
          why: {
            vi: "Khu tẩm là phần của lăng dành cho việc cúng tế thật sự, nên nó thờ người, chứ không kể công.",
            en: "The shrine precinct is the part of the tomb where real offerings were made, so it honours people rather than recording achievements.",
          },
        },
        {
          id: "hien-duc-mon-q2",
          prompt: {
            vi: "Theo câu chuyện, điều gì thay đổi khi bạn đi khỏi khu tẩm điện?",
            en: "According to the story, what changes once you leave the shrine precinct?",
          },
          options: [
            {
              vi: "Những công trình mang tính hiện thực dừng lại ở đó",
              en: "Everything of a practical nature stops there",
            },
            {
              vi: "Từ đó trở đi lăng chưa bao giờ được xây xong",
              en: "From there on the tomb was never finished",
            },
            {
              vi: "Phần còn lại do người Pháp xây thêm vào thế kỷ hai mươi",
              en: "The rest was added by the French in the twentieth century",
            },
          ],
          correctIndex: 0,
          hint: {
            vi: "Phía trước là chỗ người sống đến cúng; phía sau chuyển sang một thứ ngôn ngữ khác.",
            en: "In front is where the living came to make offerings; beyond, the place switches to another language.",
          },
          why: {
            vi: "Ranh giới ấy là ý đồ thiết kế: một nửa khu lăng để dùng, một nửa để nghĩ.",
            en: "That boundary is deliberate design: half the tomb is to be used, half is to be thought about.",
          },
        },
      ],
      // OpenStreetMap way `Hiển Đức Môn`. Điện Sùng Ân sits 43 m behind it —
      // under the 45 m floor the other routes hold to — so the two are one stop.
      coords: { latitude: 16.38761, longitude: 107.5695 },
      coordsVerified: false,
      triggerRadiusM: 30,
      sources: [
        {
          title: "Lăng Minh Mạng — Wikipedia tiếng Việt",
          url: "https://vi.wikipedia.org/wiki/L%C4%83ng_Minh_M%E1%BA%A1ng",
        },
      ],
    },
    {
      id: "lang-minh-mang.minh-lau",
      order: 4,
      name: { vi: "Minh Lâu", en: "Minh Lau Pavilion" },
      summary: {
        vi: "Lầu sáng: vuông, hai tầng, tám mái, đặt trên một quả đồi ba tầng.",
        en: "The bright pavilion: square, two storeys, eight roofs, on a three-tiered hill.",
      },
      story: {
        vi: "Từ đây bắt đầu một thế giới khác. Mười bảy bậc thềm đá Thanh đưa bạn vào khoảng trời xanh mát bóng cây. Ba chiếc cầu Tả Phù, Trung Đạo và Hữu Bật bắc qua hồ Trừng Minh nối đến Minh Lâu, một tòa nhà hai tầng đặt trên ngọn đồi đắp ba tầng, gọi là Tam Tài Sơn. Minh Lâu nghĩa là lầu sáng. Đó là nơi nhà vua suy tư vào những đêm hè trăng thanh gió mát, là nơi đi về của linh hồn tiên đế, là dấu chấm vuông kết thúc một thế giới hữu hạn. Tòa nhà này hình vuông, hai tầng, tám mái, và đó là một biểu trưng của triết học phương Đông. Hãy để ý cách các con số ở đây làm việc. Ngọn đồi ba tầng mang tên Tam Tài — Thiên, Địa, Nhân. Ba cây cầu, mang tên Tả Phù và Hữu Bật, nghĩa là kẻ phò tá bên trái và người giúp rập bên phải, với Trung Đạo ở giữa. Tòa lầu vuông với tám mái. Không có con số nào ở đây là ngẫu nhiên, và cũng không có con số nào ở đây là để trang trí. Đây là cách người xưa lý giải về vũ trụ và nhân sinh quan, dựng thành công trình để đi qua được bằng chân. Hai bên Minh Lâu, về phía sau, là hai trụ biểu uy nghi dựng trên Bình Sơn và Thành Sơn, mang ý nghĩa nhà vua đã bình thành công đức trước khi về cõi vĩnh hằng. Nghĩa là: việc đã xong, đức đã đủ, có thể đi được rồi. Bên cạnh hàng loạt công trình có giá trị nghệ thuật, ở Bi Đình, Hiển Đức Môn, điện Sùng Ân và chính Minh Lâu còn có gần 600 ô chữ chạm khắc các bài thơ. Đó là một bảo tàng thơ chọn lọc của nền thi ca Việt Nam đầu thế kỷ mười chín. Bạn đang đứng giữa một công trình kiến trúc mà cũng là một tuyển tập.",
        en: "From here a different world begins. Seventeen steps of Thanh stone take you up into green shade. Three bridges — Ta Phu, Trung Dao and Huu Bat — cross Trung Minh lake to Minh Lau, a two-storey building set on a hill raised in three tiers called Tam Tai Son. Minh Lau means the bright pavilion. It is where the king would sit in thought on cool moonlit summer nights, where the soul of the departed emperor comes and goes, the square full stop that closes off a finite world. The building is square, two storeys, eight roofs, and that is a figure of Eastern philosophy. Notice how the numbers work here. The three-tiered hill is called Tam Tai — heaven, earth, humanity. Three bridges, named Ta Phu and Huu Bat, the supporter on the left and the helper on the right, with Trung Dao, the middle way, between them. A square pavilion with eight roofs. Not one number here is accidental, and not one is decoration. This is how the old world explained the cosmos and a human life, built so that you can walk through it. Behind Minh Lau on either side stand two tall pillars raised on Binh Son and Thanh Son, meaning that the king had completed his merit and virtue before departing for eternity. Which is to say: the work is done, the virtue is sufficient, he may go. Alongside the buildings themselves, the Bi Dinh, Hien Duc Mon, Sung An hall and Minh Lau carry nearly 600 carved panels of poetry — a selective museum of Vietnamese verse from the early nineteenth century. You are standing inside a work of architecture that is also an anthology.",
      },
      facts: [
        {
          label: { vi: "Minh Lâu nghĩa là", en: "Minh Lau means" },
          value: { vi: "Lầu sáng", en: "The bright pavilion" },
        },
        {
          label: { vi: "Hình dáng", en: "Form" },
          value: { vi: "Vuông, hai tầng, tám mái", en: "Square, two storeys, eight roofs" },
        },
        {
          label: { vi: "Đồi Tam Tài", en: "Tam Tai hill" },
          value: { vi: "Đắp ba tầng — Thiên, Địa, Nhân", en: "Three tiers — heaven, earth, humanity" },
        },
        {
          label: { vi: "Thơ khắc trong lăng", en: "Carved poems" },
          value: { vi: "Gần 600 ô chữ", en: "Nearly 600 panels" },
        },
      ],
      suggestedQuestions: [
        { vi: "Ba cây cầu tên là gì và nghĩa ra sao?", en: "What are the three bridges called, and what do the names mean?" },
        { vi: "Hai trụ biểu phía sau Minh Lâu để làm gì?", en: "What are the two pillars behind Minh Lau for?" },
      ],
      prediction: {
        id: "minh-lau-predict",
        prompt: {
          vi: "Minh Lâu đặt trên một quả đồi đắp ba tầng tên là Tam Tài Sơn. Ba yếu tố ấy là gì?",
          en: "Minh Lau stands on a three-tiered hill called Tam Tai Son. What are the three?",
        },
        options: [
          { vi: "Thiên, Địa, Nhân", en: "Heaven, earth, humanity" },
          { vi: "Vua, quan, dân", en: "King, mandarin, people" },
          { vi: "Quá khứ, hiện tại, tương lai", en: "Past, present, future" },
        ],
        correctIndex: 0,
        reveal: {
          vi: "Không con số nào trong khu lăng này là ngẫu nhiên, và cũng không con số nào là để trang trí.",
          en: "Not one number in this tomb is accidental, and not one is decoration.",
        },
      },
      quiz: [
        {
          id: "minh-lau-q1",
          prompt: {
            vi: "Hai trụ biểu dựng trên Bình Sơn và Thành Sơn mang ý nghĩa gì?",
            en: "What do the two pillars on Binh Son and Thanh Son mean?",
          },
          options: [
            {
              vi: "Nhà vua đã bình thành công đức trước khi về cõi vĩnh hằng",
              en: "That the king completed his merit and virtue before departing for eternity",
            },
            {
              vi: "Đánh dấu ranh giới cấm địa quanh lăng",
              en: "That they mark the edge of the forbidden zone",
            },
            {
              vi: "Ghi công hai vị quan chỉ huy việc xây lăng",
              en: "That they honour the two officials who ran the building work",
            },
          ],
          correctIndex: 0,
          hint: {
            vi: "Tên hai ngọn đồi ghép lại thành chính cụm từ ấy.",
            en: "The names of the two hills together make up the phrase itself.",
          },
          why: {
            vi: "Cả khu lăng là một câu nói dựng bằng đá, và đây là chỗ câu ấy kết thúc: việc đã xong, có thể đi được rồi.",
            en: "The whole tomb is a sentence built in stone, and this is where the sentence ends: the work is done, he may go.",
          },
        },
        {
          id: "minh-lau-q2",
          prompt: {
            vi: "Gần 600 ô chữ chạm khắc trong lăng chứa nội dung gì?",
            en: "What do the nearly 600 carved panels in the tomb contain?",
          },
          options: [
            { vi: "Các bài thơ", en: "Poems" },
            { vi: "Tên những người thợ đã xây lăng", en: "The names of the craftsmen who built it" },
            { vi: "Luật lệ của triều đình Minh Mạng", en: "The laws of Minh Mang's court" },
          ],
          correctIndex: 0,
          hint: {
            vi: "Người ta gọi đó là một bảo tàng của nền thi ca Việt Nam đầu thế kỷ mười chín.",
            en: "They are described as a museum of Vietnamese verse from the early nineteenth century.",
          },
          why: {
            vi: "Một khu lăng đồng thời là một tuyển tập thơ. Với triều Nguyễn, xây và viết là cùng một việc.",
            en: "A tomb that is also an anthology. For the Nguyen court, building and writing were the same activity.",
          },
        },
      ],
      // OpenStreetMap way `Minh Lâu`, mid-axis on the Tam Tài Sơn mound.
      coords: { latitude: 16.38773, longitude: 107.56828 },
      coordsVerified: false,
      triggerRadiusM: 35,
      sources: [
        {
          title: "Lăng Minh Mạng — Wikipedia tiếng Việt",
          url: "https://vi.wikipedia.org/wiki/L%C4%83ng_Minh_M%E1%BA%A1ng",
        },
      ],
    },
    {
      id: "lang-minh-mang.cau-thong-minh-chinh-truc",
      order: 5,
      name: {
        vi: "Cầu Thông Minh Chính Trực và hồ Tân Nguyệt",
        en: "Thong Minh Chinh Truc Bridge and the Crescent Lake",
      },
      summary: {
        vi: "Một cái hồ hình trăng non ôm lấy nấm mộ — Âm che chở cho Dương.",
        en: "A new-moon lake wrapped around the grave — the Am sheltering the Duong.",
      },
      story: {
        vi: "Tiếp sau Minh Lâu là hồ Tân Nguyệt, hình trăng non, ôm lấy Bửu Thành. Đây là hình ảnh của thế giới vô biên. Hồ hình trăng non được ví như yếu tố Âm bao bọc, che chở cho yếu tố Dương là Bửu Thành — biểu tượng của mặt trời. Kết cấu kiến trúc này thể hiện quan niệm của cổ nhân về sự biến hóa ra muôn vật; đó là nhân tố tác thành vũ trụ. Cầu Thông Minh Chính Trực bắc ngang hồ Tân Nguyệt. Hãy đọc lại cái tên ấy. Muốn tới được chỗ nhà vua nằm, bạn phải đi qua một cây cầu tên là Thông Minh Chính Trực. Đó không phải một cái tên đẹp ngẫu nhiên. Ở một khu lăng mà mọi con số đều có nghĩa, việc đặt tên cây cầu cuối cùng như vậy là một điều kiện: đây là cách một người nên đến trước mặt tiền nhân. Điều đáng chú ý là Minh Mạng đã tự tay duyệt bản vẽ này. Ông đích thân xem xét, phê chuẩn họa đồ thiết kế do các quan Bùi Công Huyên, Trương Đăng Quế và Giám thành vệ dâng lên. Nghĩa là ông đã chọn cái tên ấy cho cây cầu dẫn đến mộ mình, và biết rõ rằng mỗi người vào viếng sẽ phải đi qua nó. Ông cũng chọn hình trăng non ôm lấy mặt trời. Ông chọn con số mười bảy bậc thềm ở phía trước và ba mươi ba bậc ở phía sau. Ông sắp đặt tất cả những điều đó rồi chết trước khi một viên gạch nào của phần này được đặt xuống. Điều bạn đang đi qua là ý muốn của một người vắng mặt, được người khác thi hành đúng từng chi tiết.",
        en: "Beyond Minh Lau lies Tan Nguyet lake, shaped like a new moon and wrapped around the Buu Thanh. This is the image of the boundless world. The crescent lake is understood as the Am element enclosing and sheltering the Duong element, the Buu Thanh, which stands for the sun. The arrangement expresses the old understanding of how the ten thousand things come into being — the force that makes a universe. The bridge Thong Minh Chinh Truc crosses Tan Nguyet lake. Read that name again. To reach the place where the king lies, you must cross a bridge called Intelligent and Upright. That is not a pleasant name chosen at random. In a tomb where every number carries meaning, naming the final bridge that way sets a condition: this is how a person ought to come before his forebears. What makes it land harder is that Minh Mang approved these drawings himself. He personally examined and signed off the designs submitted by the officials Bui Cong Huyen, Truong Dang Que and the Giam thanh ve. Which means he chose that name for the bridge leading to his own grave, knowing that everyone who came to pay respects would have to walk across it. He also chose the crescent embracing the sun. He chose seventeen steps on the near side and thirty-three on the far side. He arranged all of it and then died before a single brick of this section was laid. What you are walking through is the will of an absent man, carried out by someone else in exact detail.",
      },
      facts: [
        {
          label: { vi: "Hồ Tân Nguyệt", en: "Tan Nguyet lake" },
          value: { vi: "Hình trăng non, ôm lấy Bửu Thành", en: "A new moon, wrapped around the Buu Thanh" },
        },
        {
          label: { vi: "Ý nghĩa", en: "Meaning" },
          value: { vi: "Âm bao bọc, che chở cho Dương", en: "The Am enclosing and sheltering the Duong" },
        },
        {
          label: { vi: "Tên cầu", en: "The bridge's name" },
          value: { vi: "Thông Minh Chính Trực", en: "Thong Minh Chinh Truc — intelligent and upright" },
        },
        {
          label: { vi: "Người duyệt bản vẽ", en: "Who approved the drawings" },
          value: { vi: "Đích thân vua Minh Mạng", en: "Minh Mang personally" },
        },
      ],
      suggestedQuestions: [
        { vi: "Vì sao hồ lại có hình trăng non?", en: "Why is the lake shaped like a new moon?" },
        { vi: "Ai vẽ thiết kế của lăng?", en: "Who drew the design of the tomb?" },
      ],
      prediction: {
        id: "cau-thong-minh-predict",
        prompt: {
          vi: "Cây cầu cuối cùng dẫn tới nơi vua nằm mang tên gì?",
          en: "What is the last bridge before the king's resting place called?",
        },
        options: [
          { vi: "Thông Minh Chính Trực", en: "Thong Minh Chinh Truc — intelligent and upright" },
          { vi: "Trung Đạo", en: "Trung Dao — the middle way" },
          { vi: "Tân Nguyệt", en: "Tan Nguyet — the new moon" },
        ],
        correctIndex: 0,
        reveal: {
          vi: "Chính nhà vua duyệt bản vẽ, nên ông biết mỗi người đến viếng sẽ phải đi qua cái tên ấy.",
          en: "The king approved the drawings himself, so he knew every visitor would have to cross that name.",
        },
      },
      quiz: [
        {
          id: "cau-thong-minh-q1",
          prompt: {
            vi: "Hồ Tân Nguyệt hình trăng non tượng trưng cho điều gì trong quan hệ với Bửu Thành?",
            en: "In relation to the Buu Thanh, what does the crescent Tan Nguyet lake represent?",
          },
          options: [
            {
              vi: "Yếu tố Âm bao bọc, che chở cho yếu tố Dương",
              en: "The Am element enclosing and sheltering the Duong",
            },
            {
              vi: "Ranh giới giữa đất của vua và đất của dân",
              en: "The boundary between the king's land and the people's",
            },
            {
              vi: "Nơi chứa nước mưa để rửa tội cho linh hồn vua",
              en: "A basin of rainwater to wash the king's soul of sin",
            },
          ],
          correctIndex: 0,
          hint: {
            vi: "Bửu Thành trong cách hiểu ấy là biểu tượng của mặt trời.",
            en: "In that reading, the Buu Thanh stands for the sun.",
          },
          why: {
            vi: "Cả cấu trúc là một lời giải thích về cách muôn vật sinh ra, dựng bằng đất và nước để đi qua được.",
            en: "The whole arrangement is an explanation of how things come into being, built out of earth and water so you can walk through it.",
          },
        },
        {
          id: "cau-thong-minh-q2",
          prompt: {
            vi: "Ai là người đích thân xem xét và phê chuẩn họa đồ thiết kế lăng?",
            en: "Who personally examined and approved the design drawings for the tomb?",
          },
          options: [
            { vi: "Chính vua Minh Mạng", en: "Minh Mang himself" },
            { vi: "Vua Thiệu Trị, sau khi cha mất", en: "Thieu Tri, after his father's death" },
            { vi: "Quan Địa lý Lê Văn Đức", en: "The geomancer Le Van Duc" },
          ],
          correctIndex: 0,
          hint: {
            vi: "Bản vẽ do các quan Bùi Công Huyên, Trương Đăng Quế và Giám thành vệ dâng lên.",
            en: "The drawings were submitted by Bui Cong Huyen, Truong Dang Que and the Giam thanh ve.",
          },
          why: {
            vi: "Vì thế mỗi cái tên, mỗi con số ở đây đều là lựa chọn của người nằm dưới kia, chứ không phải của người xây.",
            en: "Which is why every name and every number here is a choice made by the man lying below, not by the men who built it.",
          },
        },
      ],
      // OpenStreetMap node `Cầu Thông Minh Chính Trực`, over hồ Tân Nguyệt.
      coords: { latitude: 16.38781, longitude: 107.56766 },
      coordsVerified: false,
      triggerRadiusM: 30,
      sources: [
        {
          title: "Lăng Minh Mạng — Wikipedia tiếng Việt",
          url: "https://vi.wikipedia.org/wiki/L%C4%83ng_Minh_M%E1%BA%A1ng",
        },
      ],
    },
    {
      id: "lang-minh-mang.buu-thanh",
      order: 6,
      name: { vi: "Bửu Thành", en: "The Buu Thanh" },
      summary: {
        vi: "Một vòng tường tròn giữa đồi thông, và bên dưới là căn phòng không ai vào.",
        en: "A circle of wall in a pine hill, and beneath it a room nobody enters.",
      },
      story: {
        vi: "Ba mươi ba bậc tầng cấp dẫn vào nơi yên nghỉ của nhà vua, nằm giữa tâm đồi thông có tên là Khải Trạch Sơn. Nơi ấy được giới hạn bởi Bửu Thành hình tròn, có vòng tường xây gạch cao 3,5 mét, chu vi 273 mét. Bên dưới là Huyền cung, xây ngầm trong lòng đất. Phía sau Bửu Thành là rừng thông xanh thẳm, đem lại một cảm giác u tịch. Đây là điểm cuối, và đáng để ý là nó tròn. Mọi thứ bạn vừa đi qua đều vuông hoặc thẳng: cổng tam quan, sân Bái Đình vuông 45 mét mỗi bề, tường thành vuông kép của khu tẩm, Minh Lâu vuông tám mái, trục Thần đạo thẳng hơn 700 mét. Rồi đến chỗ này thì hình vuông biến mất. Hồ hình trăng non, tường hình tròn, đồi thông không có góc cạnh nào. Cấu trúc ấy được sắp xếp có chủ ý, và nó nói một điều rất rõ: trật tự của con người dừng lại ở đây. Còn một chi tiết nữa về khu lăng này. Kiến trúc lăng có phần đổ nát, nhưng mức độ nhẹ hơn so với số phận của những lăng khác. Vẻ hoang toàn mặc cho rêu phong là có chủ ý của Ban bảo vệ di tích cố đô Huế và theo quy tắc bắt buộc của UNESCO nhằm không trùng tu các di sản, cố ý để tạo nét nguyên sơ làm cho di tích càng có giá trị. Nghĩa là rêu trên tường kia được giữ lại có chủ đích. Hiện nay lăng Minh Mạng thu hút du khách đông nhất sau lăng Tự Đức. Người đàn ông đợi mười bốn năm để chọn chỗ này, tự duyệt từng bản vẽ, rồi chết bốn tháng sau khi khởi công, cuối cùng cũng có được thứ ông muốn: một công trình hoàn chỉnh đến mức không ai cần sửa gì thêm, kể cả rêu.",
        en: "Thirty-three steps lead up to the king's resting place, at the centre of a pine hill called Khai Trach Son. The place is bounded by the Buu Thanh, a circle of brick wall 3.5 metres high with a circumference of 273 metres. Beneath it lies the Huyen cung, built underground. Behind it stands deep green pine forest, and the effect is one of stillness. This is the end point, and it is worth noticing that it is round. Everything you have walked through so far was square or straight: a three-passage gate, a court 45 metres on every side, the double square wall of the shrine, the square eight-roofed Minh Lau, a spirit road running straight for over 700 metres. Then here, the square disappears. A crescent lake, a circular wall, a pine hill with no corners anywhere on it. The arrangement is deliberate, and it says something plainly: human order stops here. One more thing about this tomb. Its architecture has decayed in places, but far less than the other tombs have. The air of gentle abandonment, the moss left where it falls, is a deliberate policy of the Hue monuments board and follows a binding UNESCO principle against restoring heritage — leaving it in its original state is what makes it valuable. Which is to say the moss on that wall is being kept on purpose. Today the tomb of Minh Mang draws more visitors than any other except the tomb of Tu Duc. The man who waited fourteen years to choose this ground, approved every drawing himself, and died four months after work began, finally got what he wanted: something finished enough that nobody needs to touch it, moss included.",
      },
      facts: [
        {
          label: { vi: "Bửu Thành", en: "The Buu Thanh" },
          value: { vi: "Tường tròn cao 3,5 m, chu vi 273 m", en: "A circular wall 3.5 m high, 273 m around" },
        },
        {
          label: { vi: "Huyền cung", en: "The Huyen cung" },
          value: { vi: "Xây ngầm trong lòng đất", en: "Built underground" },
        },
        {
          label: { vi: "Bậc cấp dẫn vào", en: "Steps up to it" },
          value: { vi: "33 bậc", en: "33" },
        },
        {
          label: { vi: "Vì sao không trùng tu", en: "Why it is not restored" },
          value: {
            vi: "Quy tắc của UNESCO — giữ nét nguyên sơ",
            en: "A UNESCO principle — keep the original state",
          },
        },
      ],
      suggestedQuestions: [
        { vi: "Huyền cung là gì?", en: "What is the Huyen cung?" },
        { vi: "Vì sao người ta không sửa lại lăng?", en: "Why is the tomb left unrestored?" },
      ],
      prediction: {
        id: "buu-thanh-mm-predict",
        prompt: {
          vi: "Vì sao lăng Minh Mạng được để cho rêu phong thay vì trùng tu lại cho mới?",
          en: "Why is the tomb of Minh Mang left mossy rather than restored?",
        },
        options: [
          {
            vi: "Đó là chủ ý, theo quy tắc bắt buộc của UNESCO",
            en: "It is deliberate, following a binding UNESCO principle",
          },
          { vi: "Vì không đủ kinh phí để trùng tu", en: "Because there is no money to restore it" },
          { vi: "Vì lăng chưa bao giờ được xây xong", en: "Because the tomb was never finished" },
        ],
        correctIndex: 0,
        reveal: {
          vi: "Vẻ nguyên sơ ấy làm di tích có giá trị hơn. Rêu trên tường được giữ lại có chủ đích.",
          en: "The untouched state is what makes it valuable. The moss on the wall is kept on purpose.",
        },
      },
      quiz: [
        {
          id: "buu-thanh-mm-q1",
          prompt: {
            vi: "Hình dáng khu mộ khác gì so với phần còn lại của lăng?",
            en: "How does the shape of the grave enclosure differ from the rest of the tomb?",
          },
          options: [
            {
              vi: "Nó hình tròn, trong khi mọi thứ trước đó đều vuông hoặc thẳng",
              en: "It is round, where everything before it was square or straight",
            },
            {
              vi: "Nó là công trình duy nhất xây bằng đá thay vì gạch",
              en: "It is the only structure built of stone rather than brick",
            },
            {
              vi: "Nó nằm lệch hẳn khỏi trục Thần đạo",
              en: "It sits well off the line of the spirit road",
            },
          ],
          correctIndex: 0,
          hint: {
            vi: "Hãy nghĩ lại: cổng tam quan, sân vuông, tường vuông kép, Minh Lâu vuông.",
            en: "Think back: a three-passage gate, a square court, a double square wall, a square pavilion.",
          },
          why: {
            vi: "Sự chuyển từ vuông sang tròn ở đúng chỗ cuối cùng là cách công trình nói rằng trật tự của con người dừng lại tại đây.",
            en: "Turning from square to round at the very last point is how the design says that human order stops here.",
          },
        },
        {
          id: "buu-thanh-mm-q2",
          prompt: {
            vi: "Lăng Minh Mạng hiện đứng thứ mấy về lượng khách tham quan trong các lăng Huế?",
            en: "Among the Hue tombs, where does Minh Mang's rank for visitor numbers?",
          },
          options: [
            { vi: "Đông thứ hai, sau lăng Tự Đức", en: "Second, after the tomb of Tu Duc" },
            { vi: "Đông nhất trong tất cả các lăng", en: "First of all the tombs" },
            { vi: "Ít khách nhất vì ở xa trung tâm", en: "Last, because it is far from the centre" },
          ],
          correctIndex: 0,
          hint: {
            vi: "Có đúng một lăng khác đông khách hơn nó.",
            en: "Exactly one other tomb draws more visitors.",
          },
          why: {
            vi: "Hai khu lăng đông khách nhất thuộc về hai ông vua đối lập nhau hoàn toàn: một người sắp đặt mọi thứ, một người không sắp đặt được gì.",
            en: "The two busiest tombs belong to opposite men: one who arranged everything, and one who could arrange nothing.",
          },
        },
      ],
      // OpenStreetMap way `Bửu Thành`, the circular enclosure closing the axis.
      coords: { latitude: 16.38793, longitude: 107.5668 },
      coordsVerified: false,
      triggerRadiusM: 35,
      sources: [
        {
          title: "Lăng Minh Mạng — Wikipedia tiếng Việt",
          url: "https://vi.wikipedia.org/wiki/L%C4%83ng_Minh_M%E1%BA%A1ng",
        },
      ],
    },
  ],
};
