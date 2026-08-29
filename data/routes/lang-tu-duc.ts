import type { Route } from "@/types/heritage";

/**
 * Lăng Tự Đức (Khiêm Lăng), about 4 km south-west of Đại Nội.
 *
 * The counterweight to Lăng Minh Mạng. Minh Mạng arranged everything and died
 * before it was built; Tự Đức built his in his own lifetime, lived in it, wrote
 * his own epitaph in it, and had no son to inherit any of it.
 *
 * The thread is a man arguing with history while he is still alive. Nearly
 * fifty structures here carry the word **Khiêm** — modesty — and the reason is
 * not humility but a revolt: the corvée labourers rose, and the name was part
 * of the apology. He then wrote 4,935 characters of self-defence in stone.
 *
 * **One correction the sources make, worth not undoing.** `vạn niên cơ` is a
 * generic term for a royal tomb, not a name Tự Đức picked out of vanity. Many
 * accounts get this backwards. The stops below follow the source, not the myth.
 *
 * Also absent on purpose: the popular story that Tự Đức is not buried here and
 * that the burial party was executed. It is repeated everywhere and Vietnamese
 * Wikipedia does not carry it, so it is not in the narration. Every heritage
 * claim on this route is traceable to that stop's `sources`.
 *
 * **Coordinates come from OpenStreetMap and are unverified on site.** The
 * palace cluster is tight — Điện Hòa Khiêm sits 40 m behind Khiêm Cung Môn, and
 * Điện Lương Khiêm 37 m from Minh Khiêm Đường — so each pair is one stop, named
 * for the feature a visitor actually stands at.
 *
 * There is no recorded narration yet, so every stop is read by text-to-speech.
 */
export const langTuDuc: Route = {
  id: "lang-tu-duc",
  name: { vi: "Lăng Tự Đức, Huế", en: "Tomb of Tu Duc, Hue" },
  stops: [
    {
      id: "lang-tu-duc.chi-khiem-duong",
      order: 1,
      name: { vi: "Chí Khiêm Đường", en: "Chi Khiem Hall" },
      summary: {
        vi: "Nơi thờ các cung phi triều trước — và chỗ ở của những người phải theo hầu cả sau khi vua chết.",
        en: "A shrine to the concubines of an earlier reign, beside quarters for women who attended the king even after he died.",
      },
      story: {
        vi: "Trước khi vào tới chỗ nhà vua, hãy dừng ở một công trình mà phần lớn khách tham quan đi lướt qua. Chí Khiêm Đường là nơi thờ cung phi tiền triều — các bà vợ của những đời vua trước. Hai bên là Y Khiêm viện và Trì Khiêm viện, chỗ ở của các cung phi theo hầu nhà vua, ngay cả khi vua còn sống cũng như khi vua đã chết. Hãy đọc lại vế cuối. Đây không phải một khu tưởng niệm. Đây là chỗ ở, được xây cho những người phụ nữ sẽ tiếp tục sống tại đây sau khi người đàn ông mà họ hầu hạ đã nằm xuống. Bên hữu trục tẩm còn có cả một khu vực rộng với nhiều dãy nhà ngăn thành các phòng nhỏ, dành cho phi tần ở mỗi khi nhà vua lên Khiêm Cung. Vua Tự Đức có 103 bà vợ. Con số ấy sẽ trở lại ở cuối tuyến đi này, vì nó là lý do tấm bia ngoài kia được viết theo cách nó được viết. Nhưng ở đây thì con số ấy có nghĩa khác: nó là một bài toán về chỗ ở. Toàn bộ khu lăng có gần 50 công trình, và mọi công trình ở cả hai khu vực tẩm điện và lăng mộ đều có chữ Khiêm trong tên gọi. Khiêm nghĩa là nhún nhường, khiêm tốn. Bạn sẽ thấy chữ ấy ở khắp nơi trong hai tiếng tới: Khiêm Cung Môn, điện Hòa Khiêm, điện Lương Khiêm, hồ Lưu Khiêm, Minh Khiêm Đường, Bửu Thành trong Khiêm Lăng. Một người đặt tên cho gần năm mươi công trình của mình bằng cùng một chữ nghĩa là khiêm tốn thì hoặc là rất khiêm tốn, hoặc là đang muốn nói với ai đó một điều gì. Ở stop tiếp theo bạn sẽ biết ông đang nói với ai.",
        en: "Before you reach the king, stop at a building most visitors walk straight past. Chi Khiem Duong is a shrine to the concubines of an earlier reign — the wives of the kings who came before. On either side stand the Y Khiem and Tri Khiem houses, the quarters of the concubines who attended the king, both while he was alive and after he was dead. Read that last clause again. This is not a memorial. These are living quarters, built for women who would go on living here after the man they served had been laid in the ground. On the right of the shrine axis there is a further large area of buildings partitioned into small rooms, for the concubines to stay in whenever the king came up to Khiem Cung. Tu Duc had 103 wives. That number returns at the end of this walk, because it is the reason the stele out there is written the way it is. Here, though, it means something else: it is a housing problem. The tomb complex holds nearly fifty structures, and every one of them, in both the shrine precinct and the burial precinct, carries the word Khiem in its name. Khiem means modest, self-effacing. You will meet it everywhere for the next two hours: Khiem Cung gate, Hoa Khiem hall, Luong Khiem hall, Luu Khiem lake, Minh Khiem theatre, the Buu Thanh inside Khiem Lang. A man who names nearly fifty of his own buildings with the word for modesty is either very modest, or is saying something to somebody. At the next stop you find out who.",
      },
      facts: [
        {
          label: { vi: "Chí Khiêm Đường", en: "Chi Khiem Duong" },
          value: { vi: "Nơi thờ cung phi tiền triều", en: "Shrine to the concubines of an earlier reign" },
        },
        {
          label: { vi: "Y Khiêm và Trì Khiêm viện", en: "The Y Khiem and Tri Khiem houses" },
          value: {
            vi: "Chỗ ở của cung phi theo hầu, kể cả sau khi vua mất",
            en: "Quarters for attending concubines, including after the king's death",
          },
        },
        {
          label: { vi: "Số công trình", en: "Structures" },
          value: { vi: "Gần 50, đều mang chữ Khiêm", en: "Nearly 50, all carrying the word Khiem" },
        },
        {
          label: { vi: "Số bà vợ", en: "Wives" },
          value: { vi: "103", en: "103" },
        },
      ],
      suggestedQuestions: [
        { vi: "Chữ Khiêm nghĩa là gì?", en: "What does the word Khiem mean?" },
        { vi: "Các cung phi sống ở đây ra sao?", en: "How did the concubines live here?" },
      ],
      prediction: {
        id: "chi-khiem-duong-predict",
        prompt: {
          vi: "Gần 50 công trình trong khu lăng này đều có chung một chữ trong tên. Chữ gì?",
          en: "Nearly 50 structures in this tomb share one word in their names. Which?",
        },
        options: [
          { vi: "Khiêm — nghĩa là khiêm tốn, nhún nhường", en: "Khiem — modest, self-effacing" },
          { vi: "Thọ — nghĩa là sống lâu", en: "Tho — long life" },
          { vi: "Hiếu — nghĩa là hiếu thảo", en: "Hieu — filial piety" },
        ],
        correctIndex: 0,
        reveal: {
          vi: "Khiêm Cung Môn, điện Hòa Khiêm, hồ Lưu Khiêm, Minh Khiêm Đường... và lý do thì không hề khiêm tốn.",
          en: "Khiem Cung gate, Hoa Khiem hall, Luu Khiem lake, Minh Khiem theatre — and the reason is not modest at all.",
        },
      },
      quiz: [
        {
          id: "chi-khiem-duong-q1",
          prompt: {
            vi: "Y Khiêm viện và Trì Khiêm viện được xây để làm gì?",
            en: "What were the Y Khiem and Tri Khiem houses built for?",
          },
          options: [
            {
              vi: "Chỗ ở của cung phi theo hầu vua, cả khi vua còn sống lẫn khi đã mất",
              en: "Quarters for the concubines attending the king, both in life and after his death",
            },
            {
              vi: "Nơi cất giữ đồ ngự dụng của nhà vua",
              en: "Storerooms for the king's personal effects",
            },
            {
              vi: "Nhà nghỉ cho quan lại lên viếng lăng",
              en: "Lodgings for officials visiting the tomb",
            },
          ],
          correctIndex: 0,
          hint: {
            vi: "Câu chuyện nhấn mạnh rằng đây là chỗ ở, không phải khu tưởng niệm.",
            en: "The story stresses that these are living quarters, not a memorial.",
          },
          why: {
            vi: "Một khu lăng thường được kể như công trình của một người. Chỗ này nhắc rằng nó còn là nơi sinh sống của nhiều người khác, không phải ai cũng tự chọn.",
            en: "A tomb is usually told as one man's project. This corner is a reminder that it was also where other people lived, not all of them by choice.",
          },
        },
        {
          id: "chi-khiem-duong-q2",
          prompt: {
            vi: "Chí Khiêm Đường là nơi thờ ai?",
            en: "Who is enshrined at Chi Khiem Duong?",
          },
          options: [
            { vi: "Các cung phi của những triều vua trước", en: "The concubines of earlier reigns" },
            { vi: "Vua Tự Đức và hoàng hậu", en: "Tu Duc and his empress" },
            { vi: "Các quan đại thần đã phò tá nhà vua", en: "The senior officials who served the king" },
          ],
          correctIndex: 0,
          hint: {
            vi: "Chữ tiền triều trong tên gọi chỉ thời gian: trước đời vua này.",
            en: "The phrase in the name points backwards in time: before this reign.",
          },
          why: {
            vi: "Triều đình lo chỗ thờ cho phụ nữ của các đời trước, nhưng gần như không ai nhớ tên họ. Nơi thờ có, còn tên thì không.",
            en: "The court provided a shrine for the women of earlier reigns, yet almost none of their names are remembered. The shrine survives; the names did not.",
          },
        },
      ],
      // OpenStreetMap way `Chí Khiêm Đường`, near the southern approach.
      coords: { latitude: 16.43184, longitude: 107.56636 },
      coordsVerified: false,
      triggerRadiusM: 30,
      sources: [
        {
          title: "Lăng Tự Đức — Wikipedia tiếng Việt",
          url: "https://vi.wikipedia.org/wiki/L%C4%83ng_T%E1%BB%B1_%C4%90%E1%BB%A9c",
        },
      ],
    },
    {
      id: "lang-tu-duc.xung-khiem-ta",
      order: 2,
      name: { vi: "Xung Khiêm Tạ và hồ Lưu Khiêm", en: "Xung Khiem Pavilion and Luu Khiem Lake" },
      summary: {
        vi: "Nhà thủy tạ trên mặt hồ — chỗ một ông vua đến ngắm hoa, làm thơ và đọc sách.",
        en: "A pavilion over the water, where a king came to look at flowers, write poems and read.",
      },
      story: {
        vi: "Khu vực cảnh quan phía trước chủ yếu là hồ Lưu Khiêm, lấy nước từ bên tả, chạy suốt ôm vòng cả hai trục lăng và tẩm. Giữa hồ có Khiêm đảo, với những mảnh đất trồng hoa và những hang nhỏ để nuôi thú hiếm; trên đảo dựng ba ngôi đình nhỏ là Nhã Khiêm, Lạc Khiêm và Tiêu Khiêm. Bên bờ hồ Lưu Khiêm có Xung Khiêm tạ và Dũ Khiêm tạ, nơi nhà vua đến ngắm hoa, làm thơ, đọc sách. Ba cây cầu Tuần Khiêm, Tiễn Khiêm và Do Khiêm bắc qua hồ dẫn đến đồi thông. Đây là chi tiết quan trọng nhất để hiểu khu lăng này, và nó không nằm ở kiến trúc. Tự Đức không xây nơi này chỉ để chôn mình. Ông xây nó để sống trong đó. Bố cục khu lăng gồm hai phần chính, bố trí trên hai trục lăng mộ và tẩm điện dọc song song với nhau, cùng lấy núi Giáng Khiêm ở phía trước làm tiền án, núi Dương Xuân làm hậu chẩm, hồ Lưu Khiêm làm yếu tố minh đường. Một trục để chết, một trục để sống, đặt cạnh nhau. Nhà vua lên đây, ở lại, đọc sách bên hồ, xem hát, rồi về. Và trong lúc ông làm những việc ấy thì phần mộ của ông đã dựng xong, cách đó vài trăm mét, chờ sẵn. Ông sống mười năm như thế. Khiêm Cung hoàn thành năm 1873, và vua Tự Đức vẫn sống thêm mười năm nữa rồi mới qua đời. Mười năm ngồi câu cá, làm thơ trong một công trình mà mọi người đều biết là để làm gì. Điều đó nói lên nhiều thứ về một người vốn giỏi thi phú, và cũng nói lên nhiều thứ về việc ông sẽ viết gì lên tấm bia ở cuối tuyến đi này.",
        en: "The landscape in front is dominated by Luu Khiem lake, fed from the left, running the whole way round both the burial and the shrine axes. In the middle sits Khiem island, with beds for flowers and small caves for keeping rare animals, and three little pavilions on it: Nha Khiem, Lac Khiem and Tieu Khiem. On the lake shore stand Xung Khiem and Du Khiem pavilions, where the king came to look at flowers, write poems and read. Three bridges — Tuan Khiem, Tien Khiem and Do Khiem — cross the water to a pine hill. This is the most important thing to understand about this tomb, and it is not architectural. Tu Duc did not build this place only to be buried in. He built it to live in. The complex is laid out in two main parts on two parallel axes, the burial axis and the shrine axis, both taking Giang Khiem mountain in front as their screen, Duong Xuan mountain behind as their pillow, and Luu Khiem lake as the bright hall before them. One axis for dying, one for living, laid side by side. The king would come up, stay, read beside the lake, watch a play, and go back down. And while he did all that, his grave stood finished a few hundred metres away, waiting. He lived like that for ten years. Khiem Cung was completed in 1873, and Tu Duc went on living for another decade before he died. Ten years of fishing and writing poems inside a building everybody knew the purpose of. That says a good deal about a man known for his verse, and a good deal about what he was going to write on the stele at the end of this walk.",
      },
      facts: [
        {
          label: { vi: "Hồ Lưu Khiêm", en: "Luu Khiem lake" },
          value: { vi: "Ôm vòng cả hai trục lăng và tẩm", en: "Wraps both the burial and shrine axes" },
        },
        {
          label: { vi: "Khiêm đảo", en: "Khiem island" },
          value: {
            vi: "Ba đình nhỏ: Nhã Khiêm, Lạc Khiêm, Tiêu Khiêm",
            en: "Three pavilions: Nha Khiem, Lac Khiem, Tieu Khiem",
          },
        },
        {
          label: { vi: "Xung Khiêm tạ", en: "Xung Khiem pavilion" },
          value: {
            vi: "Nơi vua ngắm hoa, làm thơ, đọc sách",
            en: "Where the king viewed flowers, wrote poems, read",
          },
        },
        {
          label: { vi: "Hoàn thành", en: "Completed" },
          value: { vi: "1873 — vua sống thêm 10 năm", en: "1873 — the king lived another 10 years" },
        },
      ],
      suggestedQuestions: [
        { vi: "Trên Khiêm đảo có gì?", en: "What is on Khiem island?" },
        { vi: "Vì sao lăng có hai trục song song?", en: "Why does the tomb have two parallel axes?" },
      ],
      prediction: {
        id: "xung-khiem-ta-predict",
        prompt: {
          vi: "Khiêm Cung xây xong năm 1873. Vua Tự Đức còn sống thêm bao lâu sau đó?",
          en: "Khiem Cung was finished in 1873. How much longer did Tu Duc live?",
        },
        options: [
          { vi: "Mười năm", en: "Ten years" },
          { vi: "Vài tháng", en: "A few months" },
          { vi: "Ông mất trước khi lăng hoàn thành", en: "He died before it was finished" },
        ],
        correctIndex: 0,
        reveal: {
          vi: "Mười năm đọc sách, câu cá và làm thơ trong công trình mà ai cũng biết là để làm gì.",
          en: "Ten years of reading, fishing and writing poems inside a building everyone knew the purpose of.",
        },
      },
      quiz: [
        {
          id: "xung-khiem-ta-q1",
          prompt: {
            vi: "Khu lăng được bố trí trên hai trục song song. Hai trục đó là gì?",
            en: "The complex is laid out on two parallel axes. Which two?",
          },
          options: [
            { vi: "Trục lăng mộ và trục tẩm điện", en: "The burial axis and the shrine axis" },
            { vi: "Trục dành cho vua và trục dành cho hoàng hậu", en: "One axis for the king, one for the empress" },
            { vi: "Trục xây thời Tự Đức và trục xây thời Pháp thuộc", en: "One built under Tu Duc, one under the French" },
          ],
          correctIndex: 0,
          hint: {
            vi: "Một trục để chết, một trục để sống, đặt cạnh nhau.",
            en: "One axis for dying, one for living, laid side by side.",
          },
          why: {
            vi: "Chính cách bố trí ấy cho thấy đây không chỉ là mộ. Nó là một nơi ở có sẵn phần mộ trong khuôn viên.",
            en: "That layout is what shows this is not only a grave. It is a residence with a grave already standing in the grounds.",
          },
        },
        {
          id: "xung-khiem-ta-q2",
          prompt: {
            vi: "Nhà vua đến Xung Khiêm tạ để làm gì?",
            en: "What did the king come to Xung Khiem pavilion to do?",
          },
          options: [
            { vi: "Ngắm hoa, làm thơ, đọc sách", en: "To look at flowers, write poems and read" },
            { vi: "Thiết triều với các quan đại thần", en: "To hold court with his senior officials" },
            { vi: "Cúng tế tổ tiên vào ngày rằm", en: "To make ancestral offerings at the full moon" },
          ],
          correctIndex: 0,
          hint: {
            vi: "Cùng những việc mà một người giỏi thi phú sẽ chọn làm bên một mặt hồ.",
            en: "The things a man known for his verse would choose to do beside a lake.",
          },
          why: {
            vi: "Ông là người giỏi thi phú, và đã chọn cho mình một nơi yên nghỉ xứng với ngôi vị. Cái hồ này là phần thưởng, không phải phần mộ.",
            en: "He was known for his poetry, and chose a resting place he thought worthy of his rank. This lake is the reward, not the grave.",
          },
        },
      ],
      // OpenStreetMap way `Xung Khiêm Tạ`, on the shore of hồ Lưu Khiêm.
      coords: { latitude: 16.43278, longitude: 107.56695 },
      coordsVerified: false,
      triggerRadiusM: 35,
      sources: [
        {
          title: "Lăng Tự Đức — Wikipedia tiếng Việt",
          url: "https://vi.wikipedia.org/wiki/L%C4%83ng_T%E1%BB%B1_%C4%90%E1%BB%A9c",
        },
      ],
    },
    {
      id: "lang-tu-duc.khiem-cung-mon",
      order: 3,
      name: { vi: "Khiêm Cung Môn", en: "Khiem Cung Gate" },
      summary: {
        vi: "Cái tên trên cổng này là kết quả của một cuộc nổi dậy — và một lời tạ tội.",
        en: "The name over this gate is the result of an uprising, and an apology.",
      },
      story: {
        vi: "Ba dãy tam cấp bằng đá Thanh dẫn vào Khiêm Cung Môn, cửa chính của khu tẩm điện, ba gian có cổ lâu. Bên trong là khu vực dành cho vua nghỉ ngơi mỗi khi đến đây. Chính giữa là điện Hòa Khiêm, làm theo kiểu nhà kép, là nơi vua làm việc, nay là nơi thờ cúng bài vị của vua và Hoàng hậu. Hai bên phía trước là Pháp Khiêm vu và Lễ Khiêm vu dành cho các quan văn võ theo hầu. Giờ thì đến chuyện cái tên. Trước hết phải bỏ đi một hiểu lầm rất phổ biến: vạn niên cơ là danh từ chung chỉ các lăng tẩm vua, chứ không phải như nhiều sách vở cho rằng vua Tự Đức lấy tên Vạn Niên Cơ đặt cho công trình với mong muốn được trường tồn. Nhưng công việc sưu dịch xây lăng thì quá cực khổ, lại bị quan lại đốc thúc đánh đập tàn nhẫn, nên dân phu xây lăng đã nổi dậy. Ngày 8 đến 9 tháng 9 âm lịch năm Bính Dần 1866, tức năm Tự Đức thứ 19, quân sĩ và dân phu phải làm lụng khổ sở, có nhiều người oán giận. Nhân sự bất mãn đó, Đoàn Hữu Trưng cùng với các em là Đoàn Hữu Ái, Đoàn Tư Trực, cùng các đồng chí Trương Trọng Hòa, Phạm Lương, Tôn Thất Cúc, Tôn Thất Giác, Bùi Văn Liệu, Nguyễn Văn Quí phát động khởi nghĩa, với lý do tôn phù Đinh Đạo — cháu ruột Tự Đức — lên ngôi vua. Những người tham gia phần đông là nhân công đang uất hận vì bị bắt lao dịch khắc nghiệt. Họ dùng chày vôi, dụng cụ lao động, làm vũ khí, nên tục gọi là giặc chày vôi. Cuộc đảo chính thất bại. Cả nhà Ưng Đạo đều bị hại. Đoàn Hữu Trưng và hai người em bị giết lúc mới 22 tuổi. Người ta còn truyền lại câu than: Vạn Niên là Vạn Niên nào, thành xây xương lính, hào đào máu dân. Do sự việc này, vua phải đặt tên Vạn niên cơ thành Khiêm Cung và viết bài biểu trần tình để tạ tội. Chữ Khiêm bạn thấy trên gần năm mươi công trình ở đây bắt đầu từ đó.",
        en: "Three flights of Thanh stone steps lead up to Khiem Cung Mon, the main gate of the shrine precinct, three bays wide with a tower above. Behind it lies the area where the king rested whenever he came. At its centre is Hoa Khiem hall, built in the double-house form, where the king worked; today it holds the tablets of the king and his empress. In front on either side are the Phap Khiem and Le Khiem galleries for the civil and military officials in attendance. Now the name. First, a very common error to put aside: van nien co is a general term for a royal tomb, not, as many books have it, a name Tu Duc chose for this place out of a wish to endure forever. What is true is that the corvée work of building the tomb was brutally hard, and the overseers drove and beat the labourers, and the labourers rose. On the 8th and 9th days of the ninth lunar month of the year Binh Dan, 1866 — the nineteenth year of Tu Duc — the soldiers and conscripted workers were being worked into the ground, and many were bitter. On that discontent, Doan Huu Trung, together with his brothers Doan Huu Ai and Doan Tu Truc and their comrades Truong Trong Hoa, Pham Luong, Ton That Cuc, Ton That Giac, Bui Van Lieu and Nguyen Van Qui, launched an uprising, on the pretext of putting Dinh Dao, Tu Duc's own nephew, on the throne. Most of those who joined were labourers seething at the harshness of the forced work. They used lime pestles — their own tools — as weapons, which is why it is commonly called the lime-pestle revolt. The coup failed. Ung Dao's entire family was killed. Doan Huu Trung and his two brothers were executed at the age of 22. A lament survives: which ten thousand years is this — walls built of soldiers' bones, moats dug from the people's blood. Because of all this, the king had to change the name of the van nien co to Khiem Cung, and wrote a memorial of apology. The word Khiem on nearly fifty buildings here begins there.",
      },
      facts: [
        {
          label: { vi: "Loạn Chày Vôi", en: "The lime-pestle revolt" },
          value: { vi: "Tháng 9 âm lịch năm Bính Dần 1866", en: "Ninth lunar month, the year Binh Dan, 1866" },
        },
        {
          label: { vi: "Người cầm đầu", en: "Its leader" },
          value: { vi: "Đoàn Hữu Trưng, bị giết lúc 22 tuổi", en: "Doan Huu Trung, executed at 22" },
        },
        {
          label: { vi: "Vũ khí", en: "Their weapons" },
          value: { vi: "Chày vôi — chính dụng cụ lao động", en: "Lime pestles — their own work tools" },
        },
        {
          label: { vi: "Hệ quả", en: "The consequence" },
          value: {
            vi: "Đổi tên thành Khiêm Cung, vua viết biểu tạ tội",
            en: "Renamed Khiem Cung; the king wrote a memorial of apology",
          },
        },
      ],
      suggestedQuestions: [
        { vi: "Loạn Chày Vôi diễn ra thế nào?", en: "How did the lime-pestle revolt unfold?" },
        { vi: "Vạn niên cơ nghĩa là gì?", en: "What does van nien co actually mean?" },
      ],
      prediction: {
        id: "khiem-cung-mon-predict",
        prompt: {
          vi: "Vì sao gần năm mươi công trình ở đây đều mang chữ Khiêm — khiêm tốn?",
          en: "Why do nearly fifty buildings here carry the word Khiem — modesty?",
        },
        options: [
          {
            vi: "Sau cuộc nổi dậy của dân phu, vua đổi tên và viết biểu tạ tội",
            en: "After the labourers' uprising, the king renamed it and wrote a memorial of apology",
          },
          {
            vi: "Vì đó là chữ trong niên hiệu của vua Tự Đức",
            en: "Because it was a character in Tu Duc's reign name",
          },
          {
            vi: "Vì phong tục bắt buộc lăng vua phải mang chữ ấy",
            en: "Because custom required royal tombs to carry it",
          },
        ],
        correctIndex: 0,
        reveal: {
          vi: "Loạn Chày Vôi năm 1866. Sự khiêm tốn ấy được viết ra dưới áp lực.",
          en: "The lime-pestle revolt of 1866. That modesty was written under pressure.",
        },
      },
      quiz: [
        {
          id: "khiem-cung-mon-q1",
          prompt: {
            vi: "Những người nổi dậy năm 1866 dùng gì làm vũ khí?",
            en: "What did the rebels of 1866 use as weapons?",
          },
          options: [
            { vi: "Chày vôi — chính dụng cụ lao động của họ", en: "Lime pestles — their own work tools" },
            { vi: "Súng cướp được từ kho của triều đình", en: "Guns seized from the court's armoury" },
            { vi: "Giáo mác do thợ rèn trong vùng bí mật làm", en: "Spears secretly forged by local smiths" },
          ],
          correctIndex: 0,
          hint: {
            vi: "Chính vì thứ vũ khí ấy mà cuộc nổi dậy có cái tên dân gian của nó.",
            en: "That weapon is exactly why the uprising has the popular name it does.",
          },
          why: {
            vi: "Người ta cầm lên đúng thứ đang bắt mình cầm. Đó là hình ảnh gọn nhất về việc lao dịch cưỡng bức.",
            en: "They picked up the very thing they were being forced to hold. It is the tightest possible image of forced labour.",
          },
        },
        {
          id: "khiem-cung-mon-q2",
          prompt: {
            vi: "Theo nguồn dẫn, vạn niên cơ thật ra là gì?",
            en: "According to the source, what does van nien co actually mean?",
          },
          options: [
            {
              vi: "Danh từ chung chỉ lăng tẩm của các vua",
              en: "A general term for the tomb of any king",
            },
            {
              vi: "Cái tên Tự Đức tự đặt vì muốn được trường tồn",
              en: "A name Tu Duc chose because he wanted to endure forever",
            },
            {
              vi: "Tên khu đất do quan Địa lý đặt khi chọn được chỗ",
              en: "The name the geomancer gave the site when he chose it",
            },
          ],
          correctIndex: 0,
          hint: {
            vi: "Nguồn dẫn nói rõ đây là chỗ nhiều sách vở chép sai.",
            en: "The source explicitly flags this as the point many books get wrong.",
          },
          why: {
            vi: "Câu chuyện có thật đã đủ nặng rồi. Thêm vào đó một chi tiết sai về lòng kiêu ngạo của nhà vua chỉ làm nó yếu đi.",
            en: "The true story is heavy enough. Adding an invented detail about the king's vanity only weakens it.",
          },
        },
      ],
      // OpenStreetMap way `Khiêm Cung Môn`. Điện Hòa Khiêm stands 40 m behind
      // it, inside the same enclosure, so the two are one stop.
      coords: { latitude: 16.43252, longitude: 107.56627 },
      coordsVerified: false,
      triggerRadiusM: 30,
      sources: [
        {
          title: "Lăng Tự Đức — Wikipedia tiếng Việt",
          url: "https://vi.wikipedia.org/wiki/L%C4%83ng_T%E1%BB%B1_%C4%90%E1%BB%A9c",
        },
      ],
    },
    {
      id: "lang-tu-duc.minh-khiem-duong",
      order: 4,
      name: { vi: "Minh Khiêm Đường", en: "Minh Khiem Theatre" },
      summary: {
        vi: "Một trong những nhà hát cổ nhất Việt Nam còn lại — dựng trong khuôn viên một ngôi mộ.",
        en: "One of the oldest surviving theatres in Vietnam, standing inside the grounds of a grave.",
      },
      story: {
        vi: "Sau điện Hòa Khiêm là điện Lương Khiêm, xưa là chỗ nghỉ ngơi của vua, về sau được dùng để thờ vong linh bà Từ Dũ, mẹ vua Tự Đức. Bên phải điện Lương Khiêm là Ôn Khiêm đường, nơi cất đồ ngự dụng. Và đặc biệt, phía trái điện Lương Khiêm có nhà hát Minh Khiêm Đường để nhà vua xem hát, được coi là một trong những nhà hát cổ nhất của Việt Nam hiện còn. Hãy để ý ba công trình vừa kể đứng cạnh nhau: một nơi thờ mẹ, một nhà kho, và một nhà hát. Đó là cách sắp xếp của một chỗ ở, không phải của một nghĩa trang. Người ta không xây rạp hát trong khu mộ trừ khi có ý định đến xem. Và Tự Đức thì có. Ông xây xong Khiêm Cung năm 1873 rồi sống thêm mười năm, lên đây nghỉ, đọc sách bên hồ Lưu Khiêm, và xem hát trong căn nhà này. Nhà hát ấy hôm nay là một trong những nhà hát cổ nhất còn lại của cả nước — không phải vì nó được xây để trường tồn, mà vì nó nằm trong một khu lăng, và khu lăng thì được giữ gìn trong khi các rạp hát khác thì không. Đó là một điều đáng nghĩ về cách di sản sống sót. Thứ còn lại đến hôm nay không hẳn là thứ quan trọng nhất thời đó. Nó là thứ tình cờ nằm trong một hàng rào mà người ta có lý do để bảo vệ. Cả nghệ thuật tuồng của Việt Nam thế kỷ mười chín đã diễn ra ở rất nhiều nơi. Chỗ còn nguyên là chỗ nằm cạnh một nấm mộ hoàng gia.",
        en: "Behind Hoa Khiem hall stands Luong Khiem hall, once the king's resting place, later given over to the spirit of Tu Duc's mother, Tu Du. To the right of Luong Khiem is On Khiem house, where the royal effects were kept. And to its left, notably, is the Minh Khiem theatre, built for the king to watch plays in, and considered one of the oldest surviving theatres in Vietnam. Notice the three buildings standing side by side: a shrine to a mother, a storeroom, and a playhouse. That is how you arrange a residence, not a cemetery. Nobody builds a theatre in a burial ground unless they intend to sit in it. Tu Duc did. He finished Khiem Cung in 1873 and lived another ten years, coming up here to rest, to read beside Luu Khiem lake, and to watch performances in this building. That theatre is today among the oldest left in the country — not because it was built to last, but because it happens to stand inside a royal tomb, and royal tombs get protected while playhouses do not. That is worth thinking about, as a fact about how heritage survives. What reaches us is not necessarily what mattered most at the time. It is what happened to fall inside a fence somebody had a reason to defend. Nineteenth-century Vietnamese tuong was performed in a great many places. The one that came through intact is the one that stood next to a royal grave.",
      },
      facts: [
        {
          label: { vi: "Minh Khiêm Đường", en: "Minh Khiem Duong" },
          value: {
            vi: "Một trong những nhà hát cổ nhất Việt Nam còn lại",
            en: "One of the oldest surviving theatres in Vietnam",
          },
        },
        {
          label: { vi: "Điện Lương Khiêm", en: "Luong Khiem hall" },
          value: {
            vi: "Chỗ nghỉ của vua, sau thờ bà Từ Dũ",
            en: "The king's resting place, later a shrine to Tu Du",
          },
        },
        {
          label: { vi: "Bà Từ Dũ", en: "Tu Du" },
          value: { vi: "Mẹ vua Tự Đức", en: "Tu Duc's mother" },
        },
        {
          label: { vi: "Ôn Khiêm đường", en: "On Khiem house" },
          value: { vi: "Nơi cất đồ ngự dụng", en: "Where the royal effects were kept" },
        },
      ],
      suggestedQuestions: [
        { vi: "Vua xem loại hát gì ở đây?", en: "What kind of performance did the king watch here?" },
        { vi: "Bà Từ Dũ là ai?", en: "Who was Tu Du?" },
      ],
      prediction: {
        id: "minh-khiem-duong-predict",
        prompt: {
          vi: "Minh Khiêm Đường trong khu lăng này là công trình gì?",
          en: "What kind of building is Minh Khiem Duong, here inside the tomb?",
        },
        options: [
          { vi: "Một nhà hát để vua xem hát", en: "A theatre for the king to watch plays in" },
          { vi: "Một thư viện chứa sách của nhà vua", en: "A library for the king's books" },
          { vi: "Một nhà bia ghi công các quan", en: "A stele house recording officials' merits" },
        ],
        correctIndex: 0,
        reveal: {
          vi: "Và nay được coi là một trong những nhà hát cổ nhất Việt Nam còn lại.",
          en: "And it is now considered one of the oldest surviving theatres in Vietnam.",
        },
      },
      quiz: [
        {
          id: "minh-khiem-duong-q1",
          prompt: {
            vi: "Điện Lương Khiêm ban đầu là chỗ nghỉ của vua, về sau được dùng để làm gì?",
            en: "Luong Khiem hall was first the king's resting place. What was it later used for?",
          },
          options: [
            { vi: "Thờ vong linh bà Từ Dũ, mẹ vua Tự Đức", en: "A shrine to the spirit of Tu Du, Tu Duc's mother" },
            { vi: "Làm kho cất đồ ngự dụng", en: "A store for the royal effects" },
            { vi: "Làm nơi các quan văn võ chờ chầu", en: "A waiting room for officials in attendance" },
          ],
          correctIndex: 0,
          hint: {
            vi: "Kho đồ ngự dụng là Ôn Khiêm đường, một công trình khác bên cạnh.",
            en: "The store for royal effects is On Khiem house, a different building beside it.",
          },
          why: {
            vi: "Ông có 103 bà vợ và không con nối dõi, nhưng chỗ trang trọng nhất sau nơi làm việc thì dành cho mẹ.",
            en: "He had 103 wives and no heir, yet the most prominent place after his own workroom went to his mother.",
          },
        },
        {
          id: "minh-khiem-duong-q2",
          prompt: {
            vi: "Theo câu chuyện, vì sao nhà hát này còn nguyên đến hôm nay?",
            en: "According to the story, why has this theatre survived intact?",
          },
          options: [
            {
              vi: "Vì nó nằm trong một khu lăng được bảo vệ, khác với các rạp hát khác",
              en: "Because it stands inside a protected royal tomb, unlike other playhouses",
            },
            {
              vi: "Vì nó được xây bằng đá thay vì gỗ",
              en: "Because it was built of stone instead of wood",
            },
            {
              vi: "Vì người Pháp đã cho trùng tu nó vào năm 1907",
              en: "Because the French restored it in 1907",
            },
          ],
          correctIndex: 0,
          hint: {
            vi: "Câu chuyện nói thứ còn lại không hẳn là thứ quan trọng nhất thời đó.",
            en: "The story says what reaches us is not necessarily what mattered most at the time.",
          },
          why: {
            vi: "Di sản sống sót phần nhiều nhờ nằm đúng chỗ, chứ không hẳn nhờ được coi trọng hơn.",
            en: "Heritage survives largely by standing in the right place, not necessarily by being valued more.",
          },
        },
      ],
      // OpenStreetMap way `Minh Khiem Duong`, tagged amenity=theatre. Điện
      // Lương Khiêm sits 37 m away, so the two are covered by this one stop.
      coords: { latitude: 16.43272, longitude: 107.56571 },
      coordsVerified: false,
      triggerRadiusM: 30,
      sources: [
        {
          title: "Lăng Tự Đức — Wikipedia tiếng Việt",
          url: "https://vi.wikipedia.org/wiki/L%C4%83ng_T%E1%BB%B1_%C4%90%E1%BB%A9c",
        },
      ],
    },
    {
      id: "lang-tu-duc.bi-dinh",
      order: 5,
      name: { vi: "Bi Đình", en: "The Stele Pavilion" },
      summary: {
        vi: "Tấm bia nặng hai mươi tấn, 4.935 chữ, do chính nhà vua viết về mình.",
        en: "A twenty-tonne stele, 4,935 characters, written by the king about himself.",
      },
      story: {
        vi: "Trục lăng đặt lùi về phía sau so với trục tẩm. Mở đầu là Bái đình với hai hàng tượng quan viên văn võ. Tiếp sau là Bi đình với tấm bia bằng đá Thanh nặng 20 tấn có khắc bài Khiêm Cung Ký do chính Tự Đức soạn vào năm 1871. Đây là chỗ mọi thứ trên tuyến đi này hội tụ lại. Tuy có đến 103 bà vợ nhưng Tự Đức không có con nối dõi, nên đã viết bài văn bia này thay cho bia Thánh đức thần công trong các lăng khác. Ở lăng Minh Mạng, bia do con trai viết về cha. Ở đây không có người con nào để viết, nên nhà vua tự viết lấy. Toàn bài văn dài 4.935 chữ, là một bản tự thuật của nhà vua về cuộc đời, vương nghiệp cũng như những rủi ro, bệnh tật của mình, kể công và nhận tội của Tự Đức trước lịch sử. Hãy đọc kỹ câu ấy: kể công và nhận tội. Ông không chỉ ca ngợi mình. Ông viết cả những điều tệ hại: bệnh tật, những rủi ro, những gì đã hỏng. Một ông vua ngồi xuống viết gần năm nghìn chữ để tự bào chữa trước lịch sử, rồi cho khắc lên hai mươi tấn đá, rồi sống thêm mười hai năm bên cạnh nó. Đằng sau Bi đình là hai trụ biểu sừng sững như hai ngọn đuốc tỏa sáng, cùng với hồ Tiểu Khiêm hình trăng non đựng nước mưa để linh hồn vua rửa tội. Hãy để ý cả cái hồ ấy nữa. Ở lăng Minh Mạng, hồ hình trăng non mang nghĩa Âm che chở cho Dương, một mệnh đề về vũ trụ. Ở đây, cái hồ hình trăng non đựng nước mưa để rửa tội. Cùng một hình dáng, hai ông vua, hai mối bận tâm hoàn toàn khác nhau.",
        en: "The burial axis is set back behind the shrine axis. It opens with the Bai dinh and its two rows of stone mandarins. Then comes the Bi dinh, holding a stele of Thanh stone weighing 20 tonnes, carved with the text Khiem Cung Ky, composed by Tu Duc himself in 1871. This is where everything on this walk converges. Although he had 103 wives, Tu Duc had no heir, and so he wrote this stele text in place of the Thanh duc than cong found in other tombs. At the tomb of Minh Mang, the stele was written by the son about the father. Here there was no son to write it, so the king wrote it himself. The text runs to 4,935 characters and is his own account of his life and reign, and of his misfortunes and his illness — a claiming of merit and an admission of fault before history. Read that last part carefully: claiming merit and admitting fault. He did not only praise himself. He put in the bad things: the sickness, the reverses, what had gone wrong. A king sat down and wrote nearly five thousand characters defending himself to history, had it cut into twenty tonnes of stone, and then lived beside it for another twelve years. Behind the Bi dinh stand two tall pillars like a pair of burning torches, and Tieu Khiem lake, shaped like a new moon, holding rainwater in which the king's soul might wash away its sins. Notice that lake too. At the tomb of Minh Mang, the crescent lake means the Am sheltering the Duong, a proposition about the universe. Here, the crescent lake holds rainwater for washing away sin. The same shape, two kings, two completely different preoccupations.",
      },
      facts: [
        {
          label: { vi: "Tấm bia", en: "The stele" },
          value: { vi: "Đá Thanh, nặng 20 tấn", en: "Thanh stone, 20 tonnes" },
        },
        {
          label: { vi: "Bài văn", en: "The text" },
          value: { vi: "Khiêm Cung Ký, soạn năm 1871", en: "Khiem Cung Ky, composed 1871" },
        },
        {
          label: { vi: "Độ dài", en: "Length" },
          value: { vi: "4.935 chữ", en: "4,935 characters" },
        },
        {
          label: { vi: "Người viết", en: "Its author" },
          value: { vi: "Chính vua Tự Đức", en: "Tu Duc himself" },
        },
      ],
      suggestedQuestions: [
        { vi: "Bài Khiêm Cung Ký viết những gì?", en: "What does the Khiem Cung Ky say?" },
        { vi: "Hồ Tiểu Khiêm để làm gì?", en: "What is Tieu Khiem lake for?" },
      ],
      prediction: {
        id: "bi-dinh-td-predict",
        prompt: {
          vi: "Ở các lăng vua Nguyễn, bia thường do người kế vị viết. Ở đây thì ai viết?",
          en: "At Nguyen tombs the stele is normally written by the successor. Who wrote this one?",
        },
        options: [
          { vi: "Chính vua Tự Đức, viết về mình", en: "Tu Duc himself, about himself" },
          { vi: "Vua Kiến Phúc, người kế vị ông", en: "Kien Phuc, his successor" },
          { vi: "Bà Từ Dũ, mẹ nhà vua", en: "Tu Du, his mother" },
        ],
        correctIndex: 0,
        reveal: {
          vi: "Ông có 103 bà vợ và không có con nối dõi. Không có ai để viết thay.",
          en: "He had 103 wives and no heir. There was nobody to write it for him.",
        },
      },
      quiz: [
        {
          id: "bi-dinh-td-q1",
          prompt: {
            vi: "Bài văn bia Khiêm Cung Ký có nội dung như thế nào?",
            en: "What kind of text is the Khiem Cung Ky?",
          },
          options: [
            {
              vi: "Tự thuật về cuộc đời, vương nghiệp, bệnh tật — kể công và nhận tội",
              en: "A self-account of his life, reign and illness — claiming merit and admitting fault",
            },
            {
              vi: "Danh sách các công trình đã xây trong khu lăng",
              en: "A list of the buildings raised in the tomb complex",
            },
            {
              vi: "Lời ca ngợi vua cha Thiệu Trị",
              en: "A eulogy for his father Thieu Tri",
            },
          ],
          correctIndex: 0,
          hint: {
            vi: "Ông không chỉ ca ngợi mình; trong bài có cả những điều đã hỏng.",
            en: "He did not only praise himself; the text includes what went wrong.",
          },
          why: {
            vi: "Không mấy ông vua tự viết ra khuyết điểm của mình rồi khắc lên đá. Đó là điều làm tấm bia này khác thường.",
            en: "Very few kings write down their own failings and have them cut into stone. That is what makes this stele unusual.",
          },
        },
        {
          id: "bi-dinh-td-q2",
          prompt: {
            vi: "Hồ Tiểu Khiêm hình trăng non phía sau Bi đình dùng để làm gì?",
            en: "What is the crescent Tieu Khiem lake behind the stele pavilion for?",
          },
          options: [
            {
              vi: "Đựng nước mưa để linh hồn vua rửa tội",
              en: "To hold rainwater in which the king's soul may wash away sin",
            },
            {
              vi: "Cấp nước cho toàn bộ khu tẩm điện",
              en: "To supply water to the whole shrine precinct",
            },
            {
              vi: "Nuôi cá cảnh cho nhà vua ngắm khi lên đây",
              en: "To keep ornamental fish for the king to watch",
            },
          ],
          correctIndex: 0,
          hint: {
            vi: "Cùng hình dáng ấy ở lăng Minh Mạng lại mang một nghĩa hoàn toàn khác.",
            en: "The same shape at the tomb of Minh Mang carries a completely different meaning.",
          },
          why: {
            vi: "Một người dùng hình trăng non để nói về vũ trụ; người kia dùng nó để xin tha thứ.",
            en: "One man used the crescent to say something about the universe; the other used it to ask forgiveness.",
          },
        },
      ],
      // OpenStreetMap node `Stele Pavilion`, on the burial axis.
      coords: { latitude: 16.43319, longitude: 107.5654 },
      coordsVerified: false,
      triggerRadiusM: 30,
      sources: [
        {
          title: "Lăng Tự Đức — Wikipedia tiếng Việt",
          url: "https://vi.wikipedia.org/wiki/L%C4%83ng_T%E1%BB%B1_%C4%90%E1%BB%A9c",
        },
      ],
    },
    {
      id: "lang-tu-duc.buu-thanh",
      order: 6,
      name: { vi: "Bửu Thành", en: "The Buu Thanh" },
      summary: {
        vi: "Hai lớp tường, một khối đá Thanh — phần nhỏ nhất của một khu lăng rất lớn.",
        en: "Two rings of wall around one block of stone: the smallest part of a very large tomb.",
      },
      story: {
        vi: "Cuối trục lăng là Bửu thành hai lớp, trong dựng Bửu phong bằng đá Thanh, kiểu dáng tựa Bửu phong lăng Gia Long. Bửu phong dài 2,96 mét, rộng 1,58 mét, cao 2,47 mét. Đó là toàn bộ kích thước của nó. Ba mét nhân một mét rưỡi. Bao quanh cả khu lăng là La thành xây bằng gạch và đá núi, cao 2,5 mét, dài hơn 1.800 mét, mở ba cửa: Vụ Khiêm môn, Thượng Khiêm môn và Tự Khiêm môn. Gần 50 công trình. Một cái hồ ôm cả hai trục. Một hòn đảo có hang nuôi thú hiếm. Một nhà hát. Một tấm bia hai mươi tấn. Và ở cuối tất cả những thứ đó là một khối đá dài chưa đầy ba mét. Đây là chỗ nên nghĩ về tỉ lệ. Cuộc nổi dậy năm 1866 không nổ ra vì khối đá này. Nó nổ ra vì hơn một nghìn tám trăm mét tường thành, vì những cái hồ phải đào, vì những quả đồi phải đắp — vì tất cả những gì bao quanh khối đá ấy. Câu than mà người ta truyền lại nói đúng chỗ đó: thành xây xương lính, hào đào máu dân. Thành và hào, chứ không phải nấm mộ. Điều đáng nói là Tự Đức biết. Ông viết bài biểu trần tình để tạ tội. Ông đổi tên công trình thành Khiêm Cung. Ông viết vào bia của chính mình cả phần nhận tội. Rồi ông vẫn xây tiếp, vẫn hoàn thành năm 1873, vẫn lên đây nghỉ ngơi và xem hát thêm mười năm nữa. Biết mình sai và dừng lại là hai việc khác nhau, và khoảng cách giữa hai việc ấy chính là khu lăng bạn vừa đi qua.",
        en: "At the end of the burial axis stands the Buu thanh in two rings, and inside it the Buu phong of Thanh stone, shaped like the one at the tomb of Gia Long. The Buu phong is 2.96 metres long, 1.58 wide and 2.47 high. Those are its entire dimensions. Three metres by a metre and a half. Around the whole complex runs the outer wall of brick and mountain stone, 2.5 metres high and more than 1,800 metres long, with three gates: Vu Khiem, Thuong Khiem and Tu Khiem. Nearly fifty structures. A lake wrapping both axes. An island with caves for rare animals. A theatre. A twenty-tonne stele. And at the end of all of it, a block of stone under three metres long. This is the place to think about proportion. The uprising of 1866 was not about this block of stone. It was about the eighteen hundred metres of wall, the lakes that had to be dug, the hills that had to be raised — about everything surrounding it. The lament people passed down names exactly that: walls built of soldiers' bones, moats dug from the people's blood. Walls and moats, not a grave. What is worth saying is that Tu Duc knew. He wrote a memorial of apology. He changed the name of the place to Khiem Cung. He put the admission of fault into his own stele. And then he carried on building, finished it in 1873, and came up here to rest and watch plays for another ten years. Knowing you are wrong and stopping are two different things, and the distance between them is the tomb you have just walked through.",
      },
      facts: [
        {
          label: { vi: "Bửu phong", en: "The Buu phong" },
          value: { vi: "Đá Thanh, 2,96 × 1,58 × 2,47 m", en: "Thanh stone, 2.96 × 1.58 × 2.47 m" },
        },
        {
          label: { vi: "Bửu thành", en: "The Buu thanh" },
          value: { vi: "Hai lớp tường", en: "Two rings of wall" },
        },
        {
          label: { vi: "La thành", en: "The outer wall" },
          value: { vi: "Cao 2,5 m, dài hơn 1.800 m", en: "2.5 m high, over 1,800 m long" },
        },
        {
          label: { vi: "Ba cửa", en: "Three gates" },
          value: {
            vi: "Vụ Khiêm, Thượng Khiêm, Tự Khiêm",
            en: "Vu Khiem, Thuong Khiem, Tu Khiem",
          },
        },
      ],
      suggestedQuestions: [
        { vi: "Bửu phong lớn cỡ nào?", en: "How big is the Buu phong?" },
        { vi: "La thành dài bao nhiêu?", en: "How long is the outer wall?" },
      ],
      prediction: {
        id: "buu-thanh-td-predict",
        prompt: {
          vi: "Sau gần 50 công trình, hồ, đảo, nhà hát và tấm bia 20 tấn — nấm mộ thật sự lớn cỡ nào?",
          en: "After nearly 50 buildings, lakes, an island, a theatre and a 20-tonne stele — how big is the actual grave?",
        },
        options: [
          { vi: "Một khối đá dài chưa đầy ba mét", en: "A block of stone under three metres long" },
          { vi: "Một gian điện lớn bằng điện Hòa Khiêm", en: "A hall the size of Hoa Khiem" },
          { vi: "Một hầm mộ ngầm rộng bằng cả sân Bái đình", en: "An underground chamber as wide as the whole court" },
        ],
        correctIndex: 0,
        reveal: {
          vi: "2,96 mét nhân 1,58 mét. Cuộc nổi dậy năm 1866 không nổ ra vì khối đá này.",
          en: "2.96 metres by 1.58. The uprising of 1866 was not about this block of stone.",
        },
      },
      quiz: [
        {
          id: "buu-thanh-td-q1",
          prompt: {
            vi: "La thành bao quanh lăng Tự Đức dài bao nhiêu?",
            en: "How long is the outer wall around the tomb of Tu Duc?",
          },
          options: [
            { vi: "Hơn 1.800 mét", en: "More than 1,800 metres" },
            { vi: "Khoảng 300 mét", en: "About 300 metres" },
            { vi: "Gần 10 kilômét", en: "Nearly 10 kilometres" },
          ],
          correctIndex: 0,
          hint: {
            vi: "Tường cao 2,5 mét, xây bằng gạch và đá núi, mở ba cửa.",
            en: "The wall is 2.5 m high, of brick and mountain stone, with three gates.",
          },
          why: {
            vi: "Chính những con số như thế này, chứ không phải nấm mộ, là thứ mà dân phu phải làm ra.",
            en: "Numbers like this one, not the grave, are what the conscripted labourers actually had to build.",
          },
        },
        {
          id: "buu-thanh-td-q2",
          prompt: {
            vi: "Sau cuộc nổi dậy năm 1866, vua Tự Đức đã làm gì?",
            en: "What did Tu Duc do after the uprising of 1866?",
          },
          options: [
            {
              vi: "Đổi tên công trình, viết biểu tạ tội — rồi vẫn xây tiếp cho xong",
              en: "Renamed the place, wrote a memorial of apology — then finished building it anyway",
            },
            {
              vi: "Bỏ dở công trình và chọn một khu đất khác",
              en: "Abandoned the works and chose different ground",
            },
            {
              vi: "Giao toàn bộ việc xây lăng cho người kế vị",
              en: "Handed the whole project to his successor",
            },
          ],
          correctIndex: 0,
          hint: {
            vi: "Khiêm Cung hoàn thành năm 1873, và ông còn lên đây nghỉ thêm mười năm.",
            en: "Khiem Cung was finished in 1873, and he came up here to rest for another ten years.",
          },
          why: {
            vi: "Biết mình sai và dừng lại là hai việc khác nhau. Khoảng cách giữa chúng chính là khu lăng này.",
            en: "Knowing you are wrong and stopping are two different things. The distance between them is this tomb.",
          },
        },
      ],
      // OpenStreetMap `Bửu Thành` at Lăng Tự Đức, tagged amenity=grave_yard.
      coords: { latitude: 16.43308, longitude: 107.56456 },
      coordsVerified: false,
      triggerRadiusM: 35,
      sources: [
        {
          title: "Lăng Tự Đức — Wikipedia tiếng Việt",
          url: "https://vi.wikipedia.org/wiki/L%C4%83ng_T%E1%BB%B1_%C4%90%E1%BB%A9c",
        },
      ],
    },
    {
      id: "lang-tu-duc.lang-khiem-tho",
      order: 7,
      name: { vi: "Lăng Khiêm Thọ", en: "The Khiem Tho Tomb" },
      summary: {
        vi: "Hoàng hậu sống thêm mười chín năm sau chồng — và có lăng riêng bên kia hồ.",
        en: "The empress outlived her husband by nineteen years, and has her own tomb across the lake.",
      },
      story: {
        vi: "Bên tả Khiêm Lăng, đối diện qua hồ Lưu Khiêm, là lăng Khiêm Thọ, nơi chôn cất Lệ Thiên Anh Hoàng hậu, sinh năm 1828 và mất năm 1902, chính thất của vua Tự Đức. Hãy để ý hai con số ấy. Tự Đức mất năm 1883. Bà sống thêm mười chín năm sau khi chồng qua đời, và mười chín năm đó là quãng thời gian tồi tệ nhất của triều Nguyễn: kinh thành thất thủ, các vua bị phế và lưu đày, chế độ bảo hộ của người Pháp được áp đặt. Bà chứng kiến toàn bộ chuyện đó. Lăng có cấu trúc điển hình của các lăng mộ hoàng hậu nhà Nguyễn với bốn tầng sân tế, được dẫn lên bằng hệ thống bậc cấp. Trên sân tế có sẵn nền nhà và các lỗ cột để dựng nhà Hoàng ốc mỗi khi tế lễ. Ba tầng dưới là những khoảng sân rộng, tầng trên cùng là nơi đặt bửu phong, được bao bọc bởi hai lớp bửu thành, trước sau đều có bình phong che chắn. Tường thành ngoài 31,5 mét nhân 21,3 mét; tường thành trong 19 mét nhân 14,55 mét. Bình phong trước của lăng Khiêm Thọ được trang trí ghép sành sứ rất đẹp. Bửu phong xây bằng đá Thanh, tương tự lăng vua, dài 2,96 mét, rộng 1,58 mét, cao 2,5 mét — gần như đúng bằng của chồng bà. Cùng phía bên tả hồ Lưu Khiêm, trong khuôn viên lăng Tự Đức, còn có lăng Kiến Phúc, hay Bồi Lăng, lăng mộ của hoàng đế Kiến Phúc, vị hoàng đế thứ bảy của triều Nguyễn. Vậy là ba ngôi mộ trong một khuôn viên: một ông vua đã tự viết bia vì không có con nối dõi, người vợ chính đã sống lâu hơn ông gần hai mươi năm, và một vị hoàng đế trẻ. Khu lăng được xây cho một người, và cuối cùng giữ ba người, không ai trong số đó nối dõi được ai.",
        en: "On the left of Khiem Lang, across Luu Khiem lake, lies the Khiem Tho tomb, the burial place of Empress Le Thien Anh, born in 1828 and died in 1902, Tu Duc's principal wife. Look at those two dates. Tu Duc died in 1883. She outlived her husband by nineteen years, and those nineteen years were the worst stretch the Nguyen dynasty had: the citadel fell, emperors were deposed and sent into exile, and the French protectorate was imposed. She watched all of it. Her tomb has the form typical of Nguyen empresses, with four terraced sacrificial courts reached by flights of steps. On the court there are ready-made floor beds and post holes for putting up a temporary hall whenever a rite was performed. The three lower terraces are broad open courts; the topmost holds the Buu phong, enclosed by two rings of wall with a screen standing before and behind. The outer wall measures 31.5 by 21.3 metres, the inner 19 by 14.55. The screen at the front of Khiem Tho is decorated with very fine ceramic mosaic. The Buu phong is of Thanh stone like the king's, 2.96 metres long, 1.58 wide and 2.5 high — almost exactly the same size as her husband's. On the same side of Luu Khiem lake, still within the grounds of Tu Duc's tomb, stands the tomb of Kien Phuc, also called Boi Lang, the burial place of the seventh Nguyen emperor. So there are three graves in one enclosure: a king who wrote his own stele because he had no heir, the principal wife who outlived him by nearly twenty years, and a young emperor. The complex was built for one man and ended up holding three, none of whom succeeded any of the others.",
      },
      facts: [
        {
          label: { vi: "Lệ Thiên Anh Hoàng hậu", en: "Empress Le Thien Anh" },
          value: { vi: "1828–1902, chính thất vua Tự Đức", en: "1828–1902, Tu Duc's principal wife" },
        },
        {
          label: { vi: "Cấu trúc", en: "Form" },
          value: { vi: "Bốn tầng sân tế, hai lớp bửu thành", en: "Four terraced courts, two rings of wall" },
        },
        {
          label: { vi: "Kích thước tường", en: "Wall dimensions" },
          value: {
            vi: "Ngoài 31,5 × 21,3 m; trong 19 × 14,55 m",
            en: "Outer 31.5 × 21.3 m; inner 19 × 14.55 m",
          },
        },
        {
          label: { vi: "Cũng trong khuôn viên", en: "Also in the grounds" },
          value: {
            vi: "Lăng Kiến Phúc, hay Bồi Lăng",
            en: "The tomb of Kien Phuc, also called Boi Lang",
          },
        },
      ],
      suggestedQuestions: [
        { vi: "Bà Lệ Thiên Anh đã sống qua những gì?", en: "What did Empress Le Thien Anh live through?" },
        { vi: "Vua Kiến Phúc là ai?", en: "Who was Emperor Kien Phuc?" },
      ],
      prediction: {
        id: "lang-khiem-tho-predict",
        prompt: {
          vi: "Vua Tự Đức mất năm 1883. Hoàng hậu Lệ Thiên Anh mất năm nào?",
          en: "Tu Duc died in 1883. When did Empress Le Thien Anh die?",
        },
        options: [
          { vi: "Năm 1902 — sau chồng mười chín năm", en: "1902 — nineteen years after her husband" },
          { vi: "Cùng năm 1883", en: "The same year, 1883" },
          { vi: "Năm 1885, trong lúc kinh thành thất thủ", en: "1885, during the fall of the citadel" },
        ],
        correctIndex: 0,
        reveal: {
          vi: "Mười chín năm ấy là quãng thời gian tồi tệ nhất của triều Nguyễn, và bà chứng kiến toàn bộ.",
          en: "Those nineteen years were the dynasty's worst stretch, and she watched all of it.",
        },
      },
      quiz: [
        {
          id: "lang-khiem-tho-q1",
          prompt: {
            vi: "Bửu phong của hoàng hậu so với của vua Tự Đức thì thế nào?",
            en: "How does the empress's Buu phong compare with Tu Duc's?",
          },
          options: [
            { vi: "Gần như đúng bằng, cùng bằng đá Thanh", en: "Almost exactly the same size, and also of Thanh stone" },
            { vi: "Nhỏ hơn hẳn, chỉ bằng một nửa", en: "Much smaller, about half the size" },
            { vi: "Lớn hơn, vì bà sống lâu hơn", en: "Larger, because she lived longer" },
          ],
          correctIndex: 0,
          hint: {
            vi: "Câu chuyện cho cả hai bộ kích thước để bạn so sánh.",
            en: "The story gives both sets of dimensions so you can compare them.",
          },
          why: {
            vi: "Hai nấm mộ bằng nhau trong một khu lăng mà mọi thứ khác đều nói về một người duy nhất.",
            en: "Two graves of equal size, in a complex where everything else is about one man.",
          },
        },
        {
          id: "lang-khiem-tho-q2",
          prompt: {
            vi: "Trong khuôn viên lăng Tự Đức có tất cả mấy ngôi lăng mộ được nhắc tới?",
            en: "How many separate tombs within Tu Duc's grounds does the story name?",
          },
          options: [
            {
              vi: "Ba — của vua, của hoàng hậu và của vua Kiến Phúc",
              en: "Three — the king's, the empress's, and Emperor Kien Phuc's",
            },
            { vi: "Chỉ một — của vua Tự Đức", en: "Only one — Tu Duc's" },
            { vi: "Năm, gồm cả các cung phi", en: "Five, including the concubines'" },
          ],
          correctIndex: 0,
          hint: {
            vi: "Lăng thứ ba còn có tên khác là Bồi Lăng.",
            en: "The third one also goes by the name Boi Lang.",
          },
          why: {
            vi: "Khu lăng được xây cho một người và cuối cùng giữ ba người, không ai trong số đó nối dõi được ai.",
            en: "The complex was built for one man and ended up holding three, none of whom succeeded any of the others.",
          },
        },
      ],
      // OpenStreetMap `Lăng Khiêm Thọ`, across hồ Lưu Khiêm from the king's.
      coords: { latitude: 16.43435, longitude: 107.56512 },
      coordsVerified: false,
      triggerRadiusM: 30,
      sources: [
        {
          title: "Lăng Tự Đức — Wikipedia tiếng Việt",
          url: "https://vi.wikipedia.org/wiki/L%C4%83ng_T%E1%BB%B1_%C4%90%E1%BB%A9c",
        },
      ],
    },
  ],
};
