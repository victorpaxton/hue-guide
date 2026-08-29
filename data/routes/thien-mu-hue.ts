import type { Route } from "@/types/heritage";

/**
 * Chùa Thiên Mụ, on the Hà Khê hill above the Perfume River.
 *
 * The oldest thing on any of these routes, and the only one that is still in
 * use for what it was built for. Đại Nội is a museum of a court, Lê Lợi a
 * street of former institutions; people come here to pray.
 *
 * The thread is that a pagoda founded as a piece of statecraft kept turning
 * back into politics. Nguyễn Hoàng built it in 1601 to make a claim on the
 * south; Nguyễn Phúc Chu rebuilt it to make Đàng Trong a Buddhist realm; Tự
 * Đức renamed it because he wanted a son; and in 1963 a car left here tied it
 * to a photograph the whole world saw.
 *
 * **Coordinates come from OpenStreetMap and are unverified on site.** The five
 * stops are the river landing, the tower, the car, the main hall and the
 * stupa garden — the features OSM actually names. The car and the hall sit
 * about 40 m apart, closer than either trigger radius, which is the ordinary
 * case rather than a fault: `decideArrival` gives the arrival to whichever is
 * nearest and leaves the other outside, so it gets its turn afterwards.
 *
 * The walking order follows the coordinates, south to north from the landing.
 * Nothing here claims one building stands behind another — the OSM nodes do
 * not carry that, and the site has not been walked.
 *
 * There is no recorded narration yet, so every stop is read by text-to-speech.
 */
export const thienMuHue: Route = {
  id: "thien-mu-hue",
  name: { vi: "Chùa Thiên Mụ, Huế", en: "Thien Mu Pagoda, Hue" },
  stops: [
    {
      id: "thien-mu-hue.doi-ha-khe",
      order: 1,
      name: { vi: "Đồi Hà Khê", en: "Ha Khe Hill" },
      summary: {
        vi: "Ngọn đồi có lời tiên tri — và một ngôi chùa Chăm đã đứng ở đây trước.",
        en: "The hill with a prophecy on it — and a Cham temple that stood here first.",
      },
      story: {
        vi: "Bạn đang đứng ở chỗ Huế bắt đầu, ít nhất là theo cách người ta muốn nhớ. Đồi Hà Khê nhô lên bên tả ngạn sông Hương, cách trung tâm thành phố khoảng năm cây số về phía tây. Thế đất ở đây được ví như một con rồng đang quay đầu nhìn lại. Nhưng trước khi có chùa Thiên Mụ, trên đồi này đã có một ngôi chùa của người Chăm, cũng mang tên Thiên Mỗ hoặc Thiên Mẫu. Vùng đất này không trống. Nó đã có chủ trước, và có tên trước. Truyền thuyết kể rằng khi Nguyễn Hoàng vào làm Trấn thủ xứ Thuận Hóa kiêm trấn thủ Quảng Nam, ông đích thân đi xem xét địa thế để chuẩn bị cho mưu đồ mở mang cơ nghiệp của dòng họ Nguyễn. Trong một lần rong ruổi vó ngựa dọc bờ sông Hương ngược lên đầu nguồn, ông bắt gặp ngọn đồi này. Người dân địa phương cho biết ban đêm thường có một bà lão mặc áo đỏ quần lục xuất hiện trên đồi, nói với mọi người rằng rồi đây sẽ có một vị chân chúa đến lập chùa để tụ linh khí, làm bền long mạch, cho nước Nam hùng mạnh. Nguyễn Hoàng cả mừng. Năm Tân Sửu 1601, ông cho dựng một ngôi chùa trên đồi, ngoảnh mặt ra sông Hương, đặt tên là Thiên Mụ — bà mụ nhà Trời. Hãy để ý câu chuyện ấy tiện lợi đến mức nào. Một vị quan trấn thủ đang tính chuyện tách khỏi triều đình phương Bắc thì tình cờ nghe được lời tiên tri nói rằng một vị chân chúa sẽ đến đúng nơi ông vừa tới. Ông làm đúng điều lời tiên tri bảo, và trở thành người mà lời tiên tri nói đến. Không ai chứng minh được bà lão ấy có thật. Nhưng lời tiên tri thì có thật, theo nghĩa nó được chép lại: bản ghi sớm nhất là năm Ất Hợi 1696, trong sách Hải ngoại kỷ sự của hòa thượng Thạch Liêm, một thiền sư Trung Hoa. Nghĩa là gần một trăm năm sau khi chùa dựng, câu chuyện đã đủ vững để đưa vào sách. Một ngôi chùa có thể là nơi thờ phụng và cũng là một tuyên bố chủ quyền cùng lúc. Đây là cả hai.",
        en: "You are standing where Hue begins, at least in the version Hue prefers to remember. Ha Khe hill rises on the left bank of the Perfume River, about five kilometres west of the city centre, and the lie of the land here is likened to a dragon turning its head to look back. But before there was a Thien Mu pagoda, a Cham temple stood on this hill, also called Thien Mo or Thien Mau. This ground was not empty. It had been claimed before, and named before. The story goes that when Nguyen Hoang came south as governor of Thuan Hoa and Quang Nam, he rode out himself to survey the land, preparing the ground for his family's ambitions. Riding the bank of the Perfume River towards its source, he came upon this hill. Local people told him that at night an old woman in a red top and green trousers appeared here, saying that in time a true lord would come and build a pagoda to gather the spiritual energy and steady the dragon vein, so that the country of the South would be strong. Nguyen Hoang was delighted. In the year Tan Suu, 1601, he raised a pagoda on the hill facing the river and called it Thien Mu — the heavenly lady. Notice how convenient that story is. A governor contemplating a break with the court in the north happens to hear a prophecy that a true lord will come to the exact spot he has just reached. He does what the prophecy says, and becomes the man the prophecy meant. Nobody can prove the old woman existed. The prophecy, though, is real in the sense that it was written down: the earliest record is 1696, in Hai ngoai ky su by the Chinese Zen master Thach Liem. Which means that within a century of the founding, the story was solid enough to put in a book. A pagoda can be a place of worship and a claim of sovereignty at the same time. This one is both.",
      },
      facts: [
        {
          label: { vi: "Dựng chùa", en: "Founded" },
          value: { vi: "Năm Tân Sửu 1601", en: "The year Tan Suu, 1601" },
        },
        {
          label: { vi: "Người dựng", en: "Founder" },
          value: {
            vi: "Chúa Tiên Nguyễn Hoàng",
            en: "Nguyen Hoang, the first Nguyen lord",
          },
        },
        {
          label: { vi: "Trước đó", en: "Before that" },
          value: { vi: "Một ngôi chùa của người Chăm", en: "A Cham temple" },
        },
        {
          label: { vi: "Ghi chép sớm nhất", en: "Earliest record" },
          value: {
            vi: "Hải ngoại kỷ sự, 1696",
            en: "Hai ngoai ky su, 1696",
          },
        },
      ],
      suggestedQuestions: [
        { vi: "Bà lão trong truyền thuyết nói gì?", en: "What did the old woman say?" },
        {
          vi: "Vì sao Nguyễn Hoàng lại dựng chùa ở đây?",
          en: "Why did Nguyen Hoang build here?",
        },
      ],
      prediction: {
        id: "doi-ha-khe-predict",
        prompt: {
          vi: "Trước khi chùa Thiên Mụ được dựng năm 1601, trên đồi Hà Khê đã có gì?",
          en: "Before Thien Mu pagoda was founded in 1601, what already stood on Ha Khe hill?",
        },
        options: [
          { vi: "Một ngôi chùa của người Chăm", en: "A Cham temple" },
          { vi: "Một đồn canh của triều đình phương Bắc", en: "A watchtower of the northern court" },
          { vi: "Không có gì — đồi hoàn toàn hoang vắng", en: "Nothing — the hill was empty" },
        ],
        correctIndex: 0,
        reveal: {
          vi: "Ngôi chùa Chăm ấy cũng mang tên Thiên Mỗ hoặc Thiên Mẫu. Cái tên có trước cả nhà Nguyễn.",
          en: "That Cham temple was also called Thien Mo or Thien Mau. The name is older than the Nguyen.",
        },
      },
      quiz: [
        {
          id: "doi-ha-khe-q1",
          prompt: {
            vi: "Theo truyền thuyết, bà lão trên đồi báo trước điều gì?",
            en: "According to the legend, what did the old woman on the hill foretell?",
          },
          options: [
            {
              vi: "Một vị chân chúa sẽ đến lập chùa để nước Nam hùng mạnh",
              en: "A true lord would come and build a pagoda so the country of the South would be strong",
            },
            {
              vi: "Một trận lụt lớn sẽ cuốn trôi cả vùng đất này",
              en: "A great flood would sweep the whole area away",
            },
            {
              vi: "Kinh đô nước Việt sẽ dời về đây trong vòng mười năm",
              en: "The Vietnamese capital would move here within ten years",
            },
          ],
          correctIndex: 0,
          hint: {
            vi: "Nguyễn Hoàng nghe xong thì cả mừng, rồi làm đúng điều bà lão nói.",
            en: "Nguyen Hoang was delighted to hear it, and then did exactly what she described.",
          },
          why: {
            vi: "Lời tiên tri ấy vừa vặn với tham vọng của người nghe được nó. Đó là điều đáng nghĩ, chứ không phải chuyện bà lão có thật hay không.",
            en: "The prophecy fits the ambitions of the man who heard it exactly. That, rather than whether the old woman was real, is the thing worth thinking about.",
          },
        },
        {
          id: "doi-ha-khe-q2",
          prompt: {
            vi: "Vì sao ta biết câu chuyện bà lão đã lưu truyền từ rất sớm?",
            en: "How do we know the story of the old woman circulated early?",
          },
          options: [
            {
              vi: "Nó được chép vào sách Hải ngoại kỷ sự năm 1696",
              en: "It was written into the book Hai ngoai ky su in 1696",
            },
            {
              vi: "Nó được khắc trên chính tấm bia Nguyễn Hoàng dựng năm 1601",
              en: "It was carved on the stele Nguyen Hoang raised in 1601",
            },
            {
              vi: "Người Pháp ghi lại khi họ đến Huế lần đầu",
              en: "The French recorded it when they first reached Hue",
            },
          ],
          correctIndex: 0,
          hint: {
            vi: "Người chép là một thiền sư Trung Hoa, hòa thượng Thạch Liêm.",
            en: "The man who wrote it down was a Chinese Zen master, Thach Liem.",
          },
          why: {
            vi: "Một truyền thuyết không có ngày tháng thì khó nói gì. Biết được nó đã nằm trong sách vào năm nào thì lại nói được rất nhiều.",
            en: "A legend with no date attached tells you little. Knowing the year it was already in a book tells you a great deal.",
          },
        },
      ],
      // OpenStreetMap ferry terminal node at the pagoda's river landing, the
      // point a visitor arriving by boat actually stands on.
      coords: { latitude: 16.45195, longitude: 107.5451 },
      coordsVerified: false,
      triggerRadiusM: 30,
      sources: [
        {
          title: "Chùa Thiên Mụ — Wikipedia tiếng Việt",
          url: "https://vi.wikipedia.org/wiki/Ch%C3%B9a_Thi%C3%AAn_M%E1%BB%A5",
        },
      ],
    },
    {
      id: "thien-mu-hue.thap-phuoc-duyen",
      order: 2,
      name: { vi: "Tháp Phước Duyên", en: "Phuoc Duyen Tower" },
      summary: {
        vi: "Bảy tầng, hai mươi mốt mét — một món quà sinh nhật cho bà nội của vua.",
        en: "Seven storeys, twenty-one metres — a birthday present for the king's grandmother.",
      },
      story: {
        vi: "Đây là hình ảnh mà ai cũng nhận ra khi nói tới Huế, và nó ra đời muộn hơn ngôi chùa tới hơn hai trăm năm. Tháp Phước Duyên cao 21 mét, gồm bảy tầng, hình bát giác, được xây phía trước chùa vào năm 1844. Mỗi tầng đều có thờ tượng Phật. Bên trong là một cầu thang hình xoắn ốc dẫn lên tầng trên cùng, nơi trước đây có thờ tượng Phật bằng vàng. Lý do xây tháp không phải là một biến cố lớn nào của quốc gia. Năm 1844, nhân dịp mừng lễ bát thọ — tám mươi tuổi — của bà Thuận Thiên Cao Hoàng hậu, vợ vua Gia Long và là bà nội của vua Thiệu Trị, nhà vua cho kiến trúc lại ngôi chùa một cách quy mô hơn. Ông xây thêm một ngôi tháp bát giác đặt tên là Từ Nhân, sau đổi thành Phước Duyên, cùng với đình Hương Nguyện, và dựng hai tấm bia ghi lại việc dựng tháp, dựng đình cùng các bài thơ văn của mình. Nói cách khác: cái tháp bạn đang nhìn là quà mừng thọ. Đình Hương Nguyện đứng ngay trước tháp, trên nóc đặt một Pháp luân — bánh xe Phật pháp — quay khi gió thổi. Nó không còn nữa. Trận bão năm 1904 tàn phá chùa nặng nề, nhiều công trình hư hỏng, riêng đình Hương Nguyện sụp đổ hoàn toàn; đến nay vẫn còn dấu tích. Năm 1907 vua Thành Thái cho xây dựng lại, nhưng chùa không còn được to lớn như trước nữa. Hai bên tháp có hai nhà tứ giác đặt hai tấm bia đời Thiệu Trị. Chùa Thiên Mụ được xếp vào hai mươi thắng cảnh đất Thần Kinh, với bài thơ Thiên Mụ chung thanh — tiếng chuông Thiên Mụ — do chính vua Thiệu Trị sáng tác và được ghi vào bia đá dựng gần cổng chùa. Một ông vua viết thơ về tiếng chuông của ngôi chùa mà ông vừa xây tháp cho, rồi khắc bài thơ ấy lên đá đặt ở cổng. Ở Huế, việc ngưỡng mộ một nơi chốn và việc ghi tên mình vào nơi ấy thường là cùng một hành động.",
        en: "This is the image everyone recognises as Hue, and it postdates the pagoda by more than two hundred years. Phuoc Duyen tower is 21 metres tall, seven storeys, octagonal, and was built in front of the pagoda in 1844. Every storey holds a Buddha. Inside, a spiral staircase climbs to the top floor, where a golden Buddha was once enshrined. The reason for building it was not some great national event. In 1844, for the eightieth-birthday celebration of Thuan Thien Cao Hoang hau — the wife of Emperor Gia Long and grandmother of Emperor Thieu Tri — the king had the pagoda rebuilt on a grander scale. He added an octagonal tower named Tu Nhan, later renamed Phuoc Duyen, along with the Huong Nguyen pavilion, and raised two stelae recording the building of the tower and the pavilion together with his own poems. Put plainly: the tower you are looking at is a birthday present. The Huong Nguyen pavilion stood directly in front of the tower, with a dharma wheel on its roof that turned in the wind. It is gone. The storm of 1904 wrecked the pagoda badly; many buildings were damaged and the Huong Nguyen pavilion collapsed completely, though traces of it remain. In 1907 Emperor Thanh Thai had it rebuilt, but the pagoda was never as large again. Two square houses flank the tower, holding two stelae from Thieu Tri's reign. Thien Mu is counted among the twenty scenic places of the imperial region, in a poem called Thien Mu chung thanh — the bell of Thien Mu — composed by Thieu Tri himself and cut into a stone stele near the pagoda gate. A king writes a poem about the bell of the pagoda he has just built a tower for, then has the poem carved in stone and set at the gate. In Hue, admiring a place and signing your name to it are very often the same act.",
      },
      facts: [
        {
          label: { vi: "Xây năm", en: "Built" },
          value: { vi: "1844, đời vua Thiệu Trị", en: "1844, under Emperor Thieu Tri" },
        },
        {
          label: { vi: "Kích thước", en: "Size" },
          value: { vi: "Cao 21 m, bảy tầng, hình bát giác", en: "21 m tall, seven storeys, octagonal" },
        },
        {
          label: { vi: "Tên đầu tiên", en: "First name" },
          value: { vi: "Từ Nhân, sau đổi thành Phước Duyên", en: "Tu Nhan, later Phuoc Duyen" },
        },
        {
          label: { vi: "Đình Hương Nguyện", en: "Huong Nguyen pavilion" },
          value: { vi: "Sụp đổ trong bão năm 1904", en: "Collapsed in the storm of 1904" },
        },
      ],
      suggestedQuestions: [
        { vi: "Vì sao vua Thiệu Trị xây tháp này?", en: "Why did Thieu Tri build this tower?" },
        { vi: "Đình Hương Nguyện là gì?", en: "What was the Huong Nguyen pavilion?" },
      ],
      prediction: {
        id: "thap-phuoc-duyen-predict",
        prompt: {
          vi: "Tháp bảy tầng này được dựng năm 1844 để đánh dấu chuyện gì?",
          en: "This seven-storey tower went up in 1844 to mark what?",
        },
        options: [
          {
            vi: "Lễ mừng thọ tám mươi tuổi của bà nội nhà vua",
            en: "The eightieth-birthday celebration of the king's grandmother",
          },
          { vi: "Một chiến thắng trước quân Xiêm", en: "A victory over the Siamese" },
          { vi: "Ngày vua Thiệu Trị lên ngôi", en: "The day Thieu Tri took the throne" },
        ],
        correctIndex: 0,
        reveal: {
          vi: "Bà Thuận Thiên Cao Hoàng hậu, vợ vua Gia Long. Biểu tượng của Huế khởi đầu là một món quà mừng thọ.",
          en: "Thuan Thien Cao Hoang hau, wife of Gia Long. The emblem of Hue began as a birthday present.",
        },
      },
      quiz: [
        {
          id: "thap-phuoc-duyen-q1",
          prompt: {
            vi: "Điều gì đã xảy ra với chùa Thiên Mụ vào năm 1904?",
            en: "What happened to Thien Mu pagoda in 1904?",
          },
          options: [
            {
              vi: "Một trận bão tàn phá nặng nề, đình Hương Nguyện sụp đổ hoàn toàn",
              en: "A storm wrecked it badly and the Huong Nguyen pavilion collapsed completely",
            },
            {
              vi: "Chùa bị trưng dụng làm doanh trại quân đội Pháp",
              en: "It was requisitioned as a French army barracks",
            },
            {
              vi: "Tháp Phước Duyên được nâng từ năm tầng lên bảy tầng",
              en: "Phuoc Duyen tower was raised from five storeys to seven",
            },
          ],
          correctIndex: 0,
          hint: {
            vi: "Ba năm sau, vua Thành Thái cho xây lại, nhưng chùa không còn to lớn như trước.",
            en: "Three years later Thanh Thai rebuilt it, but the pagoda was never as large again.",
          },
          why: {
            vi: "Cùng trận bão năm 1904 ấy cũng đánh hỏng cầu Trường Tiền. Một mùa bão có thể sửa lại diện mạo cả một thành phố.",
            en: "The same storm of 1904 also wrecked Truong Tien bridge. One storm season can redraw a city's face.",
          },
        },
        {
          id: "thap-phuoc-duyen-q2",
          prompt: {
            vi: "Bài thơ Thiên Mụ chung thanh khắc trên bia gần cổng chùa là của ai?",
            en: "Who wrote the poem Thien Mu chung thanh, cut into the stele near the pagoda gate?",
          },
          options: [
            { vi: "Chính vua Thiệu Trị", en: "Emperor Thieu Tri himself" },
            { vi: "Hòa thượng Thạch Liêm", en: "The monk Thach Liem" },
            { vi: "Chúa Nguyễn Hoàng", en: "Lord Nguyen Hoang" },
          ],
          correctIndex: 0,
          hint: {
            vi: "Cùng vị vua đã cho dựng tháp năm 1844.",
            en: "The same king who had the tower built in 1844.",
          },
          why: {
            vi: "Ông xây tháp, viết thơ ca ngợi tiếng chuông, rồi khắc thơ mình lên đá đặt ở cổng. Ngưỡng mộ và lưu danh đi liền nhau.",
            en: "He built the tower, wrote a poem praising the bell, then had his own poem carved in stone at the gate. Admiration and self-inscription travel together.",
          },
        },
      ],
      // OpenStreetMap `Thap Phuoc Duyen`, tagged building + place_of_worship.
      coords: { latitude: 16.45239, longitude: 107.54503 },
      coordsVerified: false,
      triggerRadiusM: 30,
      sources: [
        {
          title: "Chùa Thiên Mụ — Wikipedia tiếng Việt",
          url: "https://vi.wikipedia.org/wiki/Ch%C3%B9a_Thi%C3%AAn_M%E1%BB%A5",
        },
      ],
    },
    {
      id: "thien-mu-hue.xe-thich-quang-duc",
      order: 3,
      name: {
        vi: "Chiếc xe của Hòa thượng Thích Quảng Đức",
        en: "The car of Thich Quang Duc",
      },
      summary: {
        vi: "Một chiếc ô tô cũ trong sân chùa, gắn với bức ảnh cả thế giới đã nhìn thấy.",
        en: "An old car in a pagoda courtyard, attached to a photograph the whole world saw.",
      },
      story: {
        vi: "Trong khuôn viên chùa là cả một vườn hoa cỏ được chăm sóc hằng ngày. Ở đó có hòn non bộ của Đào Tấn, vị tổ nghề hát tuồng Việt Nam. Và ngay gần đó là một chiếc ô tô. Chiếc xe ấy là di vật của cố Hòa thượng Thích Quảng Đức, để lại trước khi ngài châm lửa tự thiêu để phản đối chính sách đàn áp Phật giáo của chế độ Ngô Đình Diệm năm 1963. Hãy dừng lại một chút ở chỗ này, vì đây là điểm mà lịch sử Huế chạm vào phần còn lại của thế kỷ hai mươi. Việc tự thiêu diễn ra ở Sài Gòn, không phải ở đây. Nhưng chiếc xe thì ở đây, trong sân một ngôi chùa dựng từ năm 1601, cách nơi ấy hơn một nghìn cây số. Bức ảnh chụp lại giây phút đó đã đi khắp thế giới, và nó làm được điều mà không bản kiến nghị nào làm nổi: nó buộc những người chưa từng nghe tới Phật giáo Việt Nam phải nhìn. Điều đáng chú ý ở hiện vật này là nó bình thường đến mức nào. Không phải tượng, không phải bia, không phải công trình do một ông vua đặt làm để ghi công mình. Chỉ là một cái xe. Mọi thứ khác trên tuyến đường này đều do người có quyền dựng lên và chọn cách được nhớ: Nguyễn Hoàng chọn lời tiên tri, Thiệu Trị chọn bài thơ khắc đá, Nguyễn Phúc Chu chọn tấm bia tự tay viết. Chiếc xe này thì không ai thiết kế để thành đài kỷ niệm. Nó là một vật dụng, và nó trở thành di vật chỉ vì chuyện xảy ra sau đó. Đó cũng là lý do nó khó nhìn hơn tất cả những thứ còn lại. Một tấm bia cho bạn khoảng cách, bởi nó đã được soạn sẵn thành lời. Một chiếc xe thì không cho bạn khoảng cách nào.",
        en: "Inside the pagoda grounds there is a garden tended every day. In it stands a rockery made by Dao Tan, the founding figure of Vietnamese tuong theatre. And close by it stands a car. That car is a relic of the late monk Thich Quang Duc, left behind before he set himself alight in 1963 in protest at the Ngo Dinh Diem regime's suppression of Buddhism. It is worth stopping here, because this is the point where Hue's history touches the rest of the twentieth century. The self-immolation happened in Saigon, not here. But the car is here, in the courtyard of a pagoda founded in 1601, more than a thousand kilometres away. The photograph of that moment travelled the world, and it did what no petition could: it made people who had never heard of Vietnamese Buddhism look. What is striking about this object is how ordinary it is. Not a statue, not a stele, not a structure commissioned by a king to record his own merit. Just a car. Everything else on this route was put there by someone with power who chose how they would be remembered: Nguyen Hoang chose a prophecy, Thieu Tri chose a poem in stone, Nguyen Phuc Chu chose a stele he wrote himself. Nobody designed this car to be a monument. It was a thing for getting about, and it became a relic only because of what happened afterwards. That is also why it is harder to look at than anything else here. A stele gives you distance, because it has already been turned into language. A car gives you none.",
      },
      facts: [
        {
          label: { vi: "Năm", en: "Year" },
          value: { vi: "1963", en: "1963" },
        },
        {
          label: { vi: "Là gì", en: "What it is" },
          value: {
            vi: "Di vật của Hòa thượng Thích Quảng Đức",
            en: "A relic of the monk Thich Quang Duc",
          },
        },
        {
          label: { vi: "Phản đối", en: "In protest at" },
          value: {
            vi: "Chính sách đàn áp Phật giáo của chế độ Ngô Đình Diệm",
            en: "The Ngo Dinh Diem regime's suppression of Buddhism",
          },
        },
        {
          label: { vi: "Gần đó", en: "Nearby" },
          value: {
            vi: "Hòn non bộ của Đào Tấn, tổ nghề hát tuồng",
            en: "Dao Tan's rockery — he founded Vietnamese tuong theatre",
          },
        },
      ],
      suggestedQuestions: [
        { vi: "Vì sao chiếc xe được giữ ở đây?", en: "Why is the car kept here?" },
        { vi: "Chuyện gì đã xảy ra năm 1963?", en: "What happened in 1963?" },
      ],
      prediction: {
        id: "xe-thich-quang-duc-predict",
        prompt: {
          vi: "Chiếc ô tô trong vườn chùa này là di vật của ai?",
          en: "Whose relic is the car standing in this pagoda garden?",
        },
        options: [
          { vi: "Hòa thượng Thích Quảng Đức", en: "The monk Thich Quang Duc" },
          { vi: "Vua Bảo Đại, vị vua cuối cùng", en: "Bao Dai, the last emperor" },
          { vi: "Ông Ngô Đình Diệm", en: "Ngo Dinh Diem" },
        ],
        correctIndex: 0,
        reveal: {
          vi: "Ngài để lại chiếc xe trước khi châm lửa tự thiêu ở Sài Gòn năm 1963.",
          en: "He left the car behind before setting himself alight in Saigon in 1963.",
        },
      },
      quiz: [
        {
          id: "xe-thich-quang-duc-q1",
          prompt: {
            vi: "Hòa thượng Thích Quảng Đức tự thiêu năm 1963 để phản đối điều gì?",
            en: "What was Thich Quang Duc protesting when he set himself alight in 1963?",
          },
          options: [
            {
              vi: "Chính sách đàn áp Phật giáo của chế độ Ngô Đình Diệm",
              en: "The Ngo Dinh Diem regime's suppression of Buddhism",
            },
            {
              vi: "Việc người Pháp trở lại Đông Dương sau chiến tranh",
              en: "The French return to Indochina after the war",
            },
            {
              vi: "Việc triều Nguyễn chấm dứt vào năm 1945",
              en: "The end of the Nguyen dynasty in 1945",
            },
          ],
          correctIndex: 0,
          hint: {
            vi: "Câu chuyện gọi thẳng tên chế độ ấy khi nói về lý do.",
            en: "The story names that regime directly when it gives the reason.",
          },
          why: {
            vi: "Bức ảnh chụp giây phút ấy làm được điều không bản kiến nghị nào làm nổi: buộc thế giới phải nhìn.",
            en: "The photograph of that moment did what no petition could: it made the world look.",
          },
        },
        {
          id: "xe-thich-quang-duc-q2",
          prompt: {
            vi: "Điều gì khiến chiếc xe khác với mọi hiện vật còn lại ở chùa này?",
            en: "What makes the car different from every other object at this pagoda?",
          },
          options: [
            {
              vi: "Không ai làm ra nó để làm đài kỷ niệm — nó thành di vật vì chuyện xảy ra sau",
              en: "Nobody made it to be a monument — it became a relic because of what happened after",
            },
            {
              vi: "Nó là hiện vật duy nhất do người nước ngoài tặng chùa",
              en: "It is the only object here given to the pagoda by a foreigner",
            },
            {
              vi: "Nó là thứ duy nhất còn nguyên vẹn sau trận bão năm 1904",
              en: "It is the only thing that survived the 1904 storm intact",
            },
          ],
          correctIndex: 0,
          hint: {
            vi: "Bia, tháp, thơ khắc đá — tất cả đều do người có quyền đặt làm để chọn cách mình được nhớ.",
            en: "Stelae, towers, poems in stone — all commissioned by people with power choosing how to be remembered.",
          },
          why: {
            vi: "Một tấm bia đã được soạn sẵn thành lời nên cho ta khoảng cách. Một vật dụng bình thường thì không cho khoảng cách nào.",
            en: "A stele has already been turned into language, so it gives you distance. An ordinary object gives you none.",
          },
        },
      ],
      // OpenStreetMap node tagged `historic=memorial`, named for the car.
      coords: { latitude: 16.45325, longitude: 107.54458 },
      coordsVerified: false,
      // Deliberately tight: the main hall sits about 40 m away, and a wider
      // circle here would swallow it. Overlap is survivable — the nearest stop
      // in range wins — but a radius that never lets the neighbour be nearest
      // is not.
      triggerRadiusM: 25,
      sources: [
        {
          title: "Chùa Thiên Mụ — Wikipedia tiếng Việt",
          url: "https://vi.wikipedia.org/wiki/Ch%C3%B9a_Thi%C3%AAn_M%E1%BB%A5",
        },
      ],
    },
    {
      id: "thien-mu-hue.dien-dai-hung",
      order: 4,
      name: { vi: "Điện Đại Hùng và bia chúa Quốc", en: "Dai Hung Hall and the Lord's Stele" },
      summary: {
        vi: "Một vị chúa cho người sang Trung Quốc mua hơn nghìn bộ kinh — rồi tự viết bia kể lại.",
        en: "A lord who sent to China for over a thousand sets of sutras — then wrote the stele himself.",
      },
      story: {
        vi: "Ngôi chùa Nguyễn Hoàng dựng năm 1601 hầu như không còn gì. Cái bạn thấy quanh mình phần lớn bắt đầu từ một vị chúa khác. Dưới thời chúa Quốc Nguyễn Phúc Chu, từ 1691 đến 1725, theo đà phát triển và hưng thịnh của Phật giáo xứ Đàng Trong, chùa được xây dựng lại quy mô hơn. Năm 1710, chúa Quốc cho đúc một chiếc chuông lớn, nặng tới trên hai tấn, gọi là Đại Hồng Chung, có khắc một bài minh trên đó. Đến năm 1714, chúa lại cho đại trùng tu chùa với hàng chục công trình hết sức quy mô: điện Thiên Vương, điện Đại Hùng, nhà Thuyết Pháp, lầu Tàng Kinh, phòng Tăng, nhà Thiền. Nhiều công trình trong số đó ngày nay không còn nữa. Nhưng phần thú vị nhất là việc chúa làm tiếp theo. Ông đích thân viết một bài văn, khắc vào tấm bia lớn cao 2,6 mét và rộng 1,2 mét. Bài văn ấy nói về việc xây dựng các công trình ở đây, về việc cho người sang Trung Quốc mua hơn một nghìn bộ kinh Phật đưa về đặt tại lầu Tàng Kinh, ca tụng triết lý của đạo Phật, và ghi rõ sự tích Hòa thượng Thạch Liêm — người có công lớn trong việc giúp chúa Nguyễn chấn hưng Phật giáo ở Đàng Trong. Tấm bia được đặt trên lưng một con rùa đá rất lớn. Hãy đọc lại danh sách ấy: xây chùa, mua kinh, mời thầy, viết bia. Đó không phải là lòng mộ đạo đơn thuần. Đó là việc dựng một nhà nước có tôn giáo riêng. Đàng Trong đang tách khỏi phương Bắc, và một triều đình cần thứ gì đó ngoài quân đội để tự chứng minh mình là một xứ sở thật sự. Chùa Thiên Mụ trở thành ngôi chùa đẹp nhất xứ Đàng Trong, và điều đó là có chủ ý. Về sau, dưới triều Tây Sơn khoảng năm 1788, chùa từng được dùng làm đàn Tế Đất. Cùng một ngọn đồi, một chính quyền khác, một mục đích khác.",
        en: "Almost nothing survives of the pagoda Nguyen Hoang raised in 1601. Most of what stands around you begins with a different lord. Under Nguyen Phuc Chu, who ruled from 1691 to 1725, as Buddhism flourished in Dang Trong, the pagoda was rebuilt on a far larger scale. In 1710 he had a great bell cast, weighing over two tonnes, called the Dai Hong Chung, with an inscription on it. In 1714 he ordered a major restoration running to dozens of substantial buildings: the Thien Vuong hall, the Dai Hung hall, the preaching house, the sutra library, the monks' quarters, the meditation house. Many of them no longer exist. The interesting part is what he did next. He wrote a text himself and had it cut into a large stele, 2.6 metres high and 1.2 metres wide. The text describes the buildings raised here, records that he sent men to China to buy over a thousand sets of Buddhist sutras for the library, praises the philosophy of Buddhism, and sets down the story of the monk Thach Liem, who did much to help the Nguyen lords revive Buddhism in Dang Trong. The stele stands on the back of a very large stone turtle. Read that list again: build the pagoda, buy the scriptures, bring in the teacher, write the stele. That is not simple piety. That is the construction of a state with a religion of its own. Dang Trong was pulling away from the north, and a court needs something besides an army to prove it is a real country. Thien Mu became the most beautiful pagoda in Dang Trong, and that was the point. Later, under the Tay Son around 1788, the pagoda was used as an altar for the sacrifice to the earth. Same hill, different government, different purpose.",
      },
      facts: [
        {
          label: { vi: "Chúa Quốc", en: "Lord Nguyen Phuc Chu" },
          value: { vi: "Trị vì 1691–1725", en: "Ruled 1691–1725" },
        },
        {
          label: { vi: "Đại Hồng Chung", en: "The great bell" },
          value: { vi: "Đúc năm 1710, nặng trên hai tấn", en: "Cast 1710, over two tonnes" },
        },
        {
          label: { vi: "Kinh Phật", en: "Sutras" },
          value: {
            vi: "Hơn 1.000 bộ mua từ Trung Quốc",
            en: "Over 1,000 sets bought from China",
          },
        },
        {
          label: { vi: "Tấm bia", en: "The stele" },
          value: {
            vi: "Cao 2,6 m, rộng 1,2 m, đặt trên lưng rùa đá",
            en: "2.6 m by 1.2 m, on the back of a stone turtle",
          },
        },
      ],
      suggestedQuestions: [
        { vi: "Hòa thượng Thạch Liêm là ai?", en: "Who was the monk Thach Liem?" },
        {
          vi: "Vì sao chúa Nguyễn lại đầu tư nhiều vào chùa đến vậy?",
          en: "Why did the Nguyen lords invest so much in a pagoda?",
        },
      ],
      prediction: {
        id: "dien-dai-hung-predict",
        prompt: {
          vi: "Năm 1714, chúa Nguyễn Phúc Chu cho người sang Trung Quốc mua thứ gì mang về chùa?",
          en: "In 1714, what did Lord Nguyen Phuc Chu send men to China to buy for the pagoda?",
        },
        options: [
          { vi: "Hơn một nghìn bộ kinh Phật", en: "Over a thousand sets of Buddhist sutras" },
          { vi: "Ngói lưu ly để lợp mái điện", en: "Glazed tiles to roof the halls" },
          { vi: "Một quả chuông đồng đúc sẵn", en: "A ready-cast bronze bell" },
        ],
        correctIndex: 0,
        reveal: {
          vi: "Chúng được đặt tại lầu Tàng Kinh, và chúa tự viết bia ghi lại việc ấy.",
          en: "They were housed in the sutra library, and he wrote the stele recording it himself.",
        },
      },
      quiz: [
        {
          id: "dien-dai-hung-q1",
          prompt: {
            vi: "Ai là người viết bài văn khắc trên tấm bia lớn đặt trên lưng rùa đá?",
            en: "Who wrote the text carved on the large stele that rests on a stone turtle?",
          },
          options: [
            { vi: "Chính chúa Nguyễn Phúc Chu", en: "Lord Nguyen Phuc Chu himself" },
            { vi: "Hòa thượng Thạch Liêm", en: "The monk Thach Liem" },
            { vi: "Vua Thiệu Trị", en: "Emperor Thieu Tri" },
          ],
          correctIndex: 0,
          hint: {
            vi: "Bài văn ghi rõ sự tích Thạch Liêm — nên người viết không phải là ngài.",
            en: "The text sets down Thach Liem's story — so he is not the one who wrote it.",
          },
          why: {
            vi: "Xây chùa, mua kinh, mời thầy, rồi tự tay viết bia. Bốn việc ấy hợp lại là cách dựng một xứ sở có tôn giáo riêng.",
            en: "Build the pagoda, buy the scriptures, bring the teacher, write the stele yourself. Together those four acts build a country with a religion of its own.",
          },
        },
        {
          id: "dien-dai-hung-q2",
          prompt: {
            vi: "Dưới triều Tây Sơn, khoảng năm 1788, chùa Thiên Mụ được dùng làm gì?",
            en: "Under the Tay Son, around 1788, what was Thien Mu pagoda used as?",
          },
          options: [
            { vi: "Đàn Tế Đất", en: "An altar for the sacrifice to the earth" },
            { vi: "Kho chứa lương thực của quân đội", en: "An army grain store" },
            { vi: "Trường dạy chữ Hán cho con quan", en: "A school of Chinese letters for officials' sons" },
          ],
          correctIndex: 0,
          hint: {
            vi: "Cùng một ngọn đồi, một chính quyền khác, một mục đích khác.",
            en: "Same hill, different government, different purpose.",
          },
          why: {
            vi: "Mỗi chính quyền đến Huế đều tìm cách dùng ngọn đồi này. Đó chính là điều lời tiên tri năm xưa hứa hẹn.",
            en: "Every government that reached Hue found a use for this hill. That is precisely what the old prophecy promised it would be good for.",
          },
        },
      ],
      // OpenStreetMap `Chùa Thiên Mụ`, the complex's place_of_worship node.
      coords: { latitude: 16.4536, longitude: 107.54466 },
      coordsVerified: false,
      // See the note on the car stop: these two are about 40 m apart.
      triggerRadiusM: 25,
      sources: [
        {
          title: "Chùa Thiên Mụ — Wikipedia tiếng Việt",
          url: "https://vi.wikipedia.org/wiki/Ch%C3%B9a_Thi%C3%AAn_M%E1%BB%A5",
        },
      ],
    },
    {
      id: "thien-mu-hue.vuon-thap",
      order: 5,
      name: { vi: "Vườn tháp", en: "The Stupa Garden" },
      summary: {
        vi: "Nơi yên nghỉ của vị trụ trì — và câu chuyện ngôi chùa có hai tên.",
        en: "Where the abbot rests — and the story of a pagoda with two names.",
      },
      story: {
        vi: "Cuối khu vườn là khu mộ tháp của cố Hòa thượng Thích Đôn Hậu, vị trụ trì nổi tiếng của chùa Thiên Mụ, người đã cống hiến cả cuộc đời mình cho những hoạt động ích đạo giúp đời. Đây là chỗ thích hợp để nói nốt một chuyện: ngôi chùa này có hai tên, và lý do thì rất người. Năm 1862, dưới thời vua Tự Đức, để cầu mong có con nối dõi, nhà vua sợ chữ Thiên phạm đến Trời nên cho đổi từ Thiên Mụ thành Linh Mụ — bà mụ linh thiêng. Hãy nghĩ về việc đó một lát. Một ông vua cai trị cả nước, có hàng trăm bà vợ, không có con trai để nối ngôi, và điều ông làm được là đổi một chữ trong tên một ngôi chùa, phòng khi chữ ấy xúc phạm đến Trời. Nếu bạn đi tuyến lăng Tự Đức, bạn sẽ gặp lại chính con người ấy, đứng trước tấm bia ông tự viết vì không có người thừa tự để viết thay. Việc kiêng cữ ấy chỉ diễn ra từ năm Nhâm Tuất 1862 cho tới năm Kỷ Tỵ 1869. Sau đó, người dân thoải mái gọi cả hai tên: chùa Thiên Mụ và chùa Linh Mụ. Vì từ Linh đồng nghĩa với Thiêng, mà âm người Huế khi nói Thiên nghe tựa Thiêng, nên khi người Huế nói Linh Mụ, Thiên Mụ hay Thiêng Mụ thì người nghe đều hiểu là muốn nhắc đến ngôi chùa này. Còn cách gọi Tiên Mụ thì không được giới nghiên cứu chấp nhận. Đó là kết cục dễ chịu của một mệnh lệnh từ ngai vàng. Nhà vua ra lệnh đổi tên, dân chúng nghe trong bảy năm, rồi lặng lẽ giữ lại cả hai. Ngọn đồi này đã chứng kiến chúa Nguyễn, vua Nguyễn, quân Tây Sơn, người Pháp và một thế kỷ hai mươi đầy biến động. Chùa vẫn ở đây, vẫn còn người tới thắp hương, và vẫn có hai cái tên mà không ai thấy phiền.",
        en: "At the end of the garden stands the stupa of the late monk Thich Don Hau, the well-known abbot of Thien Mu, who gave his life to the work of the faith and to helping people. This is a good place to finish one last story: this pagoda has two names, and the reason is very human. In 1862, under Emperor Tu Duc, hoping for a son to succeed him, the king feared the character Thien — Heaven — was an offence against Heaven itself, and had Thien Mu changed to Linh Mu, the sacred lady. Sit with that for a moment. A king who ruled a country and had hundreds of wives, with no son to follow him, and what he could do about it was change one character in the name of a pagoda, in case that character was giving offence. If you walk the Tu Duc tomb route, you will meet the same man again, standing in front of a stele he wrote himself because he had no heir to write it for him. The avoidance lasted only from 1862 to 1869. After that people used both names freely: Thien Mu and Linh Mu. Because Linh means the same as Thieng, sacred, and in the Hue accent Thien sounds close to Thieng, a Hue speaker saying Linh Mu, Thien Mu or Thieng Mu is understood to mean this pagoda either way. The form Tien Mu, on the other hand, is not accepted by scholars. That is a pleasant ending for an order from the throne. The king commanded a change of name, people obeyed for seven years, then quietly kept both. This hill has watched the Nguyen lords, the Nguyen emperors, the Tay Son, the French and a violent twentieth century pass over it. The pagoda is still here, people still come to burn incense, and it still has two names that nobody minds.",
      },
      facts: [
        {
          label: { vi: "Thích Đôn Hậu", en: "Thich Don Hau" },
          value: { vi: "Trụ trì nổi tiếng của chùa", en: "The pagoda's well-known abbot" },
        },
        {
          label: { vi: "Đổi tên", en: "Renamed" },
          value: { vi: "1862, đời vua Tự Đức", en: "1862, under Emperor Tu Duc" },
        },
        {
          label: { vi: "Kiêng cữ kéo dài", en: "The avoidance lasted" },
          value: { vi: "Từ 1862 đến 1869", en: "From 1862 to 1869" },
        },
        {
          label: { vi: "Tên không được chấp nhận", en: "The rejected name" },
          value: { vi: "Tiên Mụ", en: "Tien Mu" },
        },
      ],
      suggestedQuestions: [
        { vi: "Vì sao chùa có hai tên?", en: "Why does the pagoda have two names?" },
        { vi: "Thích Đôn Hậu là ai?", en: "Who was Thich Don Hau?" },
      ],
      prediction: {
        id: "vuon-thap-predict",
        prompt: {
          vi: "Năm 1862 vua Tự Đức đổi tên chùa từ Thiên Mụ thành Linh Mụ. Vì sao?",
          en: "In 1862 Tu Duc changed the pagoda's name from Thien Mu to Linh Mu. Why?",
        },
        options: [
          {
            vi: "Cầu mong có con nối dõi, sợ chữ Thiên phạm đến Trời",
            en: "Hoping for an heir, fearing the character Thien offended Heaven",
          },
          {
            vi: "Để tránh trùng tên với một ngôi chùa ở Hà Nội",
            en: "To avoid clashing with a pagoda in Hanoi",
          },
          {
            vi: "Vì người Pháp yêu cầu bỏ chữ Thiên khỏi tên các chùa",
            en: "Because the French required the character Thien be dropped",
          },
        ],
        correctIndex: 0,
        reveal: {
          vi: "Ông có hàng trăm bà vợ và không có con trai. Việc ông làm được là đổi một chữ.",
          en: "He had hundreds of wives and no son. What he could do about it was change one character.",
        },
      },
      quiz: [
        {
          id: "vuon-thap-q1",
          prompt: {
            vi: "Lệnh đổi tên chùa của vua Tự Đức kết cục ra sao?",
            en: "How did Tu Duc's order to rename the pagoda turn out?",
          },
          options: [
            {
              vi: "Kiêng cữ bảy năm rồi người dân dùng lại cả hai tên",
              en: "The avoidance held for seven years, then people used both names",
            },
            {
              vi: "Tên Thiên Mụ bị cấm hẳn cho đến năm 1945",
              en: "The name Thien Mu was banned outright until 1945",
            },
            {
              vi: "Lệnh bị triều đình bác bỏ ngay trong năm đó",
              en: "The court overruled the order within the same year",
            },
          ],
          correctIndex: 0,
          hint: {
            vi: "Câu chuyện cho hai mốc: năm Nhâm Tuất và năm Kỷ Tỵ.",
            en: "The story gives two dates: the year Nham Tuat and the year Ky Ty.",
          },
          why: {
            vi: "Một mệnh lệnh từ ngai vàng thắng được bảy năm. Thói quen của người dân thì thắng lâu hơn thế nhiều.",
            en: "An order from the throne won for seven years. The habits of ordinary people won for much longer.",
          },
        },
        {
          id: "vuon-thap-q2",
          prompt: {
            vi: "Vì sao người Huế nói Linh Mụ, Thiên Mụ hay Thiêng Mụ đều được hiểu như nhau?",
            en: "Why are Linh Mu, Thien Mu and Thieng Mu all understood the same way in Hue?",
          },
          options: [
            {
              vi: "Linh đồng nghĩa với Thiêng, và giọng Huế nói Thiên nghe tựa Thiêng",
              en: "Linh means the same as Thieng, and in the Hue accent Thien sounds like Thieng",
            },
            {
              vi: "Triều đình ra sắc lệnh công nhận cả ba tên",
              en: "The court issued a decree recognising all three names",
            },
            {
              vi: "Ba tên ấy vốn chỉ ba ngôi chùa khác nhau trên cùng ngọn đồi",
              en: "The three names originally meant three different pagodas on the same hill",
            },
          ],
          correctIndex: 0,
          hint: {
            vi: "Câu trả lời nằm ở nghĩa của chữ và ở cách phát âm, không nằm ở luật lệ.",
            en: "The answer is in what the words mean and how they sound, not in any rule.",
          },
          why: {
            vi: "Cách một nơi chốn được gọi tên do người nói quyết định, không do người ra lệnh quyết định.",
            en: "What a place ends up being called is settled by the people who say it, not by the people who decree it.",
          },
        },
      ],
      // OpenStreetMap node `Sư Vạn Hạnh` at the northern end of the grounds,
      // the far end of the garden the sources describe.
      coords: { latitude: 16.45498, longitude: 107.54535 },
      coordsVerified: false,
      triggerRadiusM: 30,
      sources: [
        {
          title: "Chùa Thiên Mụ — Wikipedia tiếng Việt",
          url: "https://vi.wikipedia.org/wiki/Ch%C3%B9a_Thi%C3%AAn_M%E1%BB%A5",
        },
      ],
    },
  ],
};
