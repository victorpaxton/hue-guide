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
        vi: "Bạn đang đứng ở chỗ Huế bắt đầu, ít nhất là theo cách người ta muốn nhớ. Đồi Hà Khê nhô lên bên tả ngạn sông Hương, cách trung tâm thành phố khoảng năm cây số về phía tây. Trước khi có chùa Thiên Mụ, trên đồi này đã có một ngôi chùa của người Chăm: vùng đất này đã có chủ trước, và có tên trước. Truyền thuyết kể rằng khi Nguyễn Hoàng vào trấn thủ xứ Thuận Hóa, ông đi xem xét địa thế và bắt gặp ngọn đồi này. Người dân cho biết ban đêm thường có một bà lão mặc áo đỏ quần lục xuất hiện trên đồi, nói rằng rồi đây sẽ có một vị chân chúa đến lập chùa để tụ linh khí, cho nước Nam hùng mạnh. Năm Tân Sửu 1601, ông cho dựng chùa trên đồi, đặt tên là Thiên Mụ — và trở thành người mà lời tiên tri nói đến. Không ai chứng minh được bà lão ấy có thật. Nhưng lời tiên tri thì có thật, theo nghĩa nó được chép lại: bản ghi sớm nhất là năm 1696, trong sách Hải ngoại kỷ sự của hòa thượng Thạch Liêm. Một ngôi chùa có thể là nơi thờ phụng và cũng là một tuyên bố chủ quyền cùng lúc. Đây là cả hai.",
        en: "You are standing where Hue begins, at least in the version Hue prefers to remember. Ha Khe hill rises on the left bank of the Perfume River, five kilometres west of the city centre. Before there was a Thien Mu pagoda, a Cham temple stood here: this ground had been claimed before, and named before. The story goes that when Nguyen Hoang came south as governor of Thuan Hoa, he rode out to survey the land and came upon this hill. Local people told him that at night an old woman in a red top and green trousers appeared here, saying that in time a true lord would come and build a pagoda to gather the spiritual energy, so that the country of the South would be strong. In the year Tan Suu, 1601, he raised a pagoda on the hill, called it Thien Mu, and so became the man the prophecy meant. Nobody can prove the old woman existed. The prophecy is real in the sense that it was written down: the earliest record is 1696, in Hai ngoai ky su by the Zen master Thach Liem. A pagoda can be a place of worship and a claim of sovereignty at the same time.",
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
        vi: "Đây là hình ảnh mà ai cũng nhận ra khi nói tới Huế, và nó ra đời muộn hơn ngôi chùa tới hơn hai trăm năm. Tháp Phước Duyên cao 21 mét, bảy tầng, hình bát giác, xây phía trước chùa năm 1844, mỗi tầng thờ một tượng Phật. Lý do xây tháp không phải là một biến cố lớn nào của quốc gia: năm ấy, nhân lễ bát thọ của bà nội mình là Thuận Thiên Cao Hoàng hậu, vua Thiệu Trị cho trùng tu chùa quy mô hơn và dựng thêm ngọn tháp này cùng đình Hương Nguyện. Nói cách khác, cái tháp bạn đang nhìn là quà mừng thọ. Đình Hương Nguyện đứng ngay trước tháp, trên nóc đặt một Pháp luân quay khi gió thổi. Nó không còn nữa: trận bão năm 1904 tàn phá chùa nặng nề, riêng đình Hương Nguyện sụp đổ hoàn toàn, đến nay vẫn còn dấu tích. Chùa được xếp vào hai mươi thắng cảnh đất Thần Kinh, với bài thơ Thiên Mụ chung thanh do chính vua Thiệu Trị sáng tác, khắc vào bia đá dựng gần cổng chùa. Ở Huế, việc ngưỡng mộ một nơi chốn và việc ghi tên mình vào nơi ấy thường là cùng một hành động.",
        en: "This is the image everyone recognises as Hue, and it postdates the pagoda by more than two hundred years. Phuoc Duyen tower is 21 metres tall, seven storeys, octagonal, built in front of the pagoda in 1844. The reason for building it was not some great national event: that year, for the eightieth birthday of his grandmother Thuan Thien Cao Hoang hau, Emperor Thieu Tri had the pagoda rebuilt on a grander scale and added this tower along with the Huong Nguyen pavilion. Put plainly, the tower you are looking at is a birthday present. The pavilion stood directly in front of it, with a dharma wheel on its roof that turned in the wind. It is gone: the storm of 1904 wrecked the pagoda badly and the Huong Nguyen pavilion collapsed completely. Thien Mu is counted among the twenty scenic places of the imperial region, in a poem called Thien Mu chung thanh composed by Thieu Tri himself and cut into a stele near the gate. In Hue, admiring a place and signing your name to it are very often the same act.",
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
        vi: "Trong khuôn viên chùa là cả một vườn hoa cỏ được chăm sóc hằng ngày, và ngay giữa đó là một chiếc ô tô. Chiếc xe ấy là di vật của cố Hòa thượng Thích Quảng Đức, để lại trước khi ngài châm lửa tự thiêu để phản đối chính sách đàn áp Phật giáo của chế độ Ngô Đình Diệm năm 1963. Việc tự thiêu diễn ra ở Sài Gòn, không phải ở đây. Nhưng chiếc xe thì ở đây. Bức ảnh chụp lại giây phút đó đã đi khắp thế giới, và nó làm được điều mà không bản kiến nghị nào làm nổi: nó buộc những người chưa từng nghe tới Phật giáo Việt Nam phải nhìn. Điều đáng chú ý ở hiện vật này là nó bình thường đến mức nào. Không ai thiết kế nó để thành đài kỷ niệm; nó là một vật dụng, và nó trở thành di vật chỉ vì chuyện xảy ra sau đó. Một tấm bia cho bạn khoảng cách, bởi nó đã được soạn sẵn thành lời. Một chiếc xe thì không cho bạn khoảng cách nào.",
        en: "Inside the pagoda grounds there is a garden tended every day, and standing in the middle of it is a car. That car is a relic of the late monk Thich Quang Duc, left behind before he set himself alight in 1963 in protest at the Ngo Dinh Diem regime's suppression of Buddhism. The self-immolation happened in Saigon, not here. But the car is here. The photograph of that moment travelled the world, and it did what no petition could: it made people who had never heard of Vietnamese Buddhism look. What is striking about this object is how ordinary it is. Nobody designed it to be a monument; it was a thing for getting about, and it became a relic only because of what happened afterwards. A stele gives you distance, because it has already been turned into language. A car gives you none.",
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
        vi: "Ngôi chùa Nguyễn Hoàng dựng năm 1601 hầu như không còn gì. Cái bạn thấy quanh mình phần lớn bắt đầu từ chúa Nguyễn Phúc Chu, trị vì từ 1691 đến 1725. Năm 1714 chúa đại trùng tu chùa với hàng chục công trình, nhiều công trình nay không còn. Nhưng phần thú vị nhất là việc chúa làm tiếp theo. Ông đích thân viết một bài văn, khắc vào tấm bia lớn đặt trên lưng một con rùa đá, kể việc xây dựng ở đây và việc cho người sang Trung Quốc mua hơn một nghìn bộ kinh Phật. Hãy đọc lại danh sách ấy: xây chùa, mua kinh, mời thầy, viết bia. Đó không phải là lòng mộ đạo đơn thuần, mà là việc dựng một nhà nước có tôn giáo riêng — Đàng Trong đang tách khỏi phương Bắc, và một triều đình cần thứ gì đó ngoài quân đội để tự chứng minh mình là một xứ sở thật sự. Về sau, dưới triều Tây Sơn khoảng năm 1788, chùa từng được dùng làm đàn Tế Đất. Cùng một ngọn đồi, một chính quyền khác, một mục đích khác.",
        en: "Almost nothing survives of the pagoda Nguyen Hoang raised in 1601. Most of what stands around you begins with Lord Nguyen Phuc Chu, who ruled from 1691 to 1725. In 1714 he ordered a restoration running to dozens of buildings, many of which no longer exist. The interesting part is what he did next. He wrote a text himself and had it cut into a large stele standing on the back of a stone turtle, describing the buildings raised here and recording that he sent men to China to buy over a thousand sets of Buddhist sutras. Read that list again: build the pagoda, buy the scriptures, bring in the teacher, write the stele. That is not simple piety but the construction of a state with a religion of its own — Dang Trong was pulling away from the north, and a court needs something besides an army to prove it is a real country. Later, under the Tay Son around 1788, the pagoda was used as an altar for the sacrifice to the earth. Same hill, different government, different purpose.",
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
        vi: "Cuối khu vườn là khu mộ tháp của cố Hòa thượng Thích Đôn Hậu. Ngôi chùa này có hai tên, và lý do thì rất người. Năm 1862, vua Tự Đức cầu mong có con nối dõi, sợ chữ Thiên phạm đến Trời nên cho đổi Thiên Mụ thành Linh Mụ. Vì từ Linh đồng nghĩa với Thiêng, mà âm người Huế khi nói Thiên nghe tựa Thiêng, nên gọi cách nào người nghe cũng hiểu là ngôi chùa này. Nhà vua ra lệnh đổi tên, dân chúng nghe trong bảy năm, rồi lặng lẽ giữ lại cả hai.",
        en: "At the end of the garden stands the stupa of the late monk Thich Don Hau. This pagoda has two names, and the reason is very human. In 1862, hoping for a son to succeed him, Emperor Tu Duc feared the character Thien — Heaven — gave offence to Heaven itself, and had Thien Mu changed to Linh Mu. Because Linh means the same as Thieng, sacred, and in the Hue accent Thien sounds close to Thieng, either name is understood to mean this pagoda. The king commanded a change of name, people obeyed for seven years, then quietly kept both.",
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
