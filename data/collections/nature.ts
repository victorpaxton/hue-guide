import { pair } from "../story";
import { sources as s } from "./sources";
import { collection } from "./story";

export const nature = collection("nature", pair("Thiên nhiên và Địa lý", "Nature & Geography"), [
  {
    slug: "song-huong",
    name: pair("Sông Hương", "Perfume River"),
    summary: pair("Hai lần gặp nhau", "The river that joins later"),
    paragraphs: [
      [pair(
        "Giữa lòng thành phố Huế, sông Hương chậm rãi uốn mình qua những khúc quanh. Từ đoạn sông êm đềm ấy, thật khó hình dung ở miền núi phía thượng nguồn, nước đã phải vượt qua bao thác ghềnh trước khi về đến đồng bằng.",
        "Through the heart of Huế, the Perfume River follows a slow, winding course. From this quiet stretch of water, it’s hard to picture the rapids upstream, where the riverbed slopes steeply through the mountains.",
      ), s.rivers],
      [pair(
        "Từ dãy Trường Sơn Đông, hai dòng Tả Trạch và Hữu Trạch theo những ngả khác nhau chảy về phía Huế. Nơi hai dòng nước gặp nhau cũng là nơi bắt đầu của dòng sông mang tên sông Hương.",
        "Two rivers, the Tả Trạch and the Hữu Trạch, take different paths from the eastern Trường Sơn mountains towards Huế. Where their waters meet, the river takes the name Hương, known in English as the Perfume River.",
      ), s.huong],
      [pair(
        "Khi về đến đồng bằng, lòng sông không còn dốc như ở miền núi nên nước chảy chậm hơn. Dòng sông lần lượt đi qua những vùng đất quen thuộc của xứ Huế như Kim Long, Vĩ Dạ, rồi xuôi về phía Bao Vinh.",
        "Out on the plain, the gentler slope slows the current. The river winds past familiar parts of Huế, including Kim Long and Vĩ Dạ, on its way towards Bao Vinh.",
      ), s.rivers, s.huong],
      [pair(
        "Qua khỏi Bao Vinh, ở ngã ba Sình, sông Hương lại đón thêm nước từ sông Bồ trước khi đổ ra phá Tam Giang. Dù không gặp Tả Trạch và Hữu Trạch ở ngã ba đầu tiên, sông Bồ vẫn là một trong ba nhánh chính của hệ thống sông Hương.",
        "Beyond Bao Vinh, at a junction called Ngã Ba Sình, the Bồ River joins the Hương before the waters flow into Tam Giang Lagoon. That explains why two rivers feature in the story of how the Hương begins, while a map of the whole river system shows three main branches.",
      ), s.rivers],
    ],
    checks: [
      {
        label: pair("Hai dòng đầu nguồn", "Headwaters"),
        explanation: pair("Tả Trạch và Hữu Trạch hợp thành sông Hương. Sông Bồ nhập vào sau đó.", "The Tả Trạch and Hữu Trạch form the Hương. The Bồ joins downstream."),
        prompts: [
          [2, pair("Hai dòng nào hợp thành sông Hương?", "Which rivers form the Hương?")],
          [4, pair("Sông nào nhập vào sông Hương sau đó?", "Which river joins farther downstream?")],
        ],
        choices: [pair("Tả Trạch và Hữu Trạch", "Tả Trạch and Hữu Trạch"), pair("Sông Bồ", "Bồ"), pair("Sông Ô Lâu", "Ô Lâu"), pair("Sông Thu Bồn", "Thu Bồn")],
      },
      {
        label: pair("Hai ngã ba", "River junctions"),
        explanation: pair("Hai nhánh từ Trường Sơn Đông gặp nhau trước khi sông Hương đón nước sông Bồ ở ngã ba Sình.", "The two rivers from the eastern Trường Sơn meet before the Bồ joins the Hương at Ngã Ba Sình."),
        prompts: [
          [2, pair("Hai nhánh đầu nguồn bắt nguồn từ đâu?", "Where do the headwaters rise?")],
          [4, pair("Sông Bồ nhập vào ở đâu?", "Where does the Bồ join?")],
        ],
        choices: [pair("Trường Sơn Đông", "Eastern Trường Sơn"), pair("Ngã ba Sình", "Ngã Ba Sình"), pair("Kim Long", "Kim Long"), pair("Vĩ Dạ", "Vĩ Dạ")],
      },
      {
        label: pair("Độ dốc", "Slope"),
        explanation: pair("Lòng sông miền núi dốc và nhiều ghềnh, còn ở đồng bằng độ dốc giảm nên nước chảy chậm hơn.", "The steep mountain stretch has rapids. A gentler slope slows the flow on the plain."),
        prompts: [
          [1, pair("Đoạn nào nhiều thác ghềnh?", "Which stretch has rapids?")],
          [3, pair("Đoạn nào nước chảy chậm hơn do độ dốc giảm?", "Where does a gentler slope slow the water?")],
        ],
        choices: [pair("Thượng nguồn miền núi", "Mountain headwaters"), pair("Đồng bằng", "Plain"), pair("Cửa biển", "Sea inlet"), pair("Đầm phá", "Lagoon")],
      },
    ],
  },
  {
    slug: "tam-giang",
    name: pair("Phá Tam Giang", "Tam Giang Lagoon"),
    summary: pair("Nước ra biển bằng lối nào?", "How does the water reach the sea?"),
    paragraphs: [
      [pair(
        "Dọc theo vùng ven biển của Huế có một dải cồn cát dài, ngăn cách biển Đông với một vùng nước rộng lớn ở phía đất liền. Đó là phá Tam Giang, nơi đón nhận nước từ những dòng sông như sông Ô Lâu và sông Hương trước khi hòa vào biển cả.",
        "Along the coast of Huế, a long strip of sand dunes separates the sea from a broad stretch of water on the inland side. This is Tam Giang Lagoon, where rivers including the Ô Lâu and the Hương bring water down from the land before it reaches the sea.",
      ), s.lagoon, s.rivers, s.coast],
      [pair(
        "Dải cát ven bờ ấy có một khoảng mở ở phía đông nam của phá. Đây chính là cửa Thuận An, nơi nước trong phá và nước biển có thể lưu thông với nhau.",
        "Near the southeastern end of the lagoon, a gap in the dunes allows water to move between the lagoon and the sea. This opening is the Thuận An inlet.",
      ), s.lagoon, s.coast],
      [pair(
        "Từ cửa sông Ô Lâu đến khu vực cầu Thuận An, phá Tam Giang trải dài khoảng hai mươi lăm ki-lô-mét. Thế nhưng, đến cầu Thuận An vẫn chưa phải là hết vùng đầm phá ven biển của Huế.",
        "Tam Giang stretches for about twenty-five kilometres from the mouth of the Ô Lâu River to the area around Thuận An Bridge. The bridge marks the end of Tam Giang, but the lagoons of Huế continue well beyond it.",
      ), s.lagoon],
      [pair(
        "Tiếp tục về phía đông nam là đầm Thủy Tú, rồi xa hơn nữa, mặt nước mở rộng ra thành đầm Cầu Hai, có hình dáng tựa như một lòng chảo. Từ đây lại có một lối thông ra biển qua cửa Tư Hiền.",
        "Farther southeast lies Thủy Tú Lagoon. Beyond it, the water spreads out into the broad basin of Cầu Hai Lagoon, with another opening to the sea at the Tư Hiền inlet.",
      ), s.lagoon],
      [pair(
        "Ba vùng nước nối tiếp nhau ấy tạo nên hệ đầm phá Tam Giang – Cầu Hai, trải dài khoảng sáu mươi tám ki-lô-mét dọc theo bờ biển Huế.",
        "Together, these three stretches of water form the Tam Giang–Cầu Hai lagoon system, extending for about sixty-eight kilometres along the coast of Huế.",
      ), s.lagoon],
    ],
    checks: [
      {
        label: pair("Qua cầu Thuận An", "Beyond Thuận An Bridge"),
        explanation: pair("Phá Tam Giang trải từ cửa sông Ô Lâu đến cầu Thuận An. Phía đông nam là đầm Thủy Tú.", "Tam Giang extends from the Ô Lâu river mouth to Thuận An Bridge, with Thủy Tú beyond it to the southeast."),
        prompts: [
          [3, pair("Phá Tam Giang bắt đầu từ cửa sông nào?", "Which river mouth marks one end of Tam Giang?")],
          [4, pair("Qua cầu về phía đông nam là vùng nước nào?", "Which lagoon comes next beyond the bridge to the southeast?")],
        ],
        choices: [pair("Ô Lâu", "Ô Lâu"), pair("Thủy Tú", "Thủy Tú"), pair("Cầu Hai", "Cầu Hai"), pair("Sông Bồ", "Bồ")],
      },
      {
        label: pair("Lối ra biển", "Sea inlets"),
        explanation: pair("Cửa Thuận An nối phá Tam Giang với biển, còn cửa Tư Hiền nối đầm Cầu Hai với biển.", "Thuận An is the sea inlet for Tam Giang and Tư Hiền for Cầu Hai."),
        prompts: [
          [2, pair("Phá Tam Giang thông ra biển qua cửa nào?", "Which inlet links Tam Giang to the sea?")],
          [4, pair("Đầm Cầu Hai thông ra biển qua cửa nào?", "Which inlet connects Cầu Hai to the sea?")],
        ],
        choices: [pair("Thuận An", "Thuận An"), pair("Tư Hiền", "Tư Hiền"), pair("Cửa Đại", "Cửa Đại"), pair("Lăng Cô", "Lăng Cô")],
      },
      {
        label: pair("Một phá và cả hệ", "One lagoon and the whole system"),
        explanation: pair("Phá Tam Giang dài khoảng 25 km. Tính cả Thủy Tú và Cầu Hai, hệ đầm phá dài khoảng 68 km.", "Tam Giang alone spans about 25 km. With Thủy Tú and Cầu Hai the system spans about 68 km."),
        prompts: [
          [3, pair("Chiều dài riêng phá Tam Giang khoảng bao nhiêu?", "How long is Tam Giang Lagoon alone?")],
          [5, pair("Cả hệ đầm phá dài khoảng bao nhiêu?", "How long is the entire lagoon system?")],
        ],
        choices: [pair("25 km", "25 km"), pair("68 km", "68 km"), pair("8 km", "8 km"), pair("120 km", "120 km")],
      },
    ],
  },
  {
    slug: "bach-ma",
    name: pair("Bạch Mã", "Bạch Mã National Park"),
    summary: pair("Một con ếch chẳng vội đi đâu", "A frog in no hurry"),
    paragraphs: [
      [pair(
        "Bên những dòng suối chảy xiết ở Vườn quốc gia Bạch Mã, có những con ếch vẫn có thể nằm yên trên các vách đá rất dốc. Đôi chân của chúng có những đĩa bám nhỏ giúp chúng bám chắc vào mặt đá ngay bên dòng nước.",
        "Beside the fast-flowing streams of Bạch Mã National Park, rock frogs can hold perfectly still on surprisingly steep surfaces. Small discs on their feet give them a firm grip on the rock just above the rushing water.",
      ), s.frog],
      [pair(
        "Điều khiến các nhà nghiên cứu quan tâm là trong lúc ở trên những vách đá ấy, ếch thường di chuyển khắp nơi để tìm mồi hay chọn một chỗ rồi kiên nhẫn chờ đợi.",
        "Researchers wanted to know how these frogs find food. Do they move from place to place in search of prey, or do they settle in one spot and wait for it to come within reach?",
      ), s.frog],
      [pair(
        "Để tìm câu trả lời, nhóm nghiên cứu đã nhiều lần đến bên suối theo dõi ếch bám đá. Mỗi khi bắt gặp một con, họ dành khoảng mười phút quan sát, ghi lại từng phút xem nó di chuyển, nằm chờ hay đang làm gì khác.",
        "On repeated visits to the streams, the researchers spent about ten minutes watching each frog they encountered. Minute by minute, they recorded whether it was moving, lying in wait or doing something else.",
      ), s.frog],
      [pair(
        "Cộng tất cả các lượt quan sát, nhóm có được sáu giờ ghi chép. Trong khoảng thời gian ấy, những con ếch chỉ dành tổng cộng nửa giờ để di chuyển, trong khi thời gian nằm chờ lên đến bốn giờ bốn mươi phút.",
        "Across all those encounters, the team gathered six hours of observations. The frogs spent a total of just half an hour moving about, compared with four hours and forty minutes lying in wait.",
      ), s.frog],
      [pair(
        "Sự chênh lệch ấy cho thấy ếch bám đá ở Bạch Mã có xu hướng đợi con mồi đến gần hơn là đi tìm khắp nơi. Dáng nằm im trên đá mà ta dễ tưởng là lúc ếch đang nghỉ ngơi cũng có thể là một phần trong cách săn mồi của chúng.",
        "That difference suggests that the rock frogs here tend to wait for prey rather than range widely in search of it. What looks to us like a frog resting on a rock may be part of the way it hunts.",
      ), s.frog],
    ],
    checks: [
      {
        label: pair("Quan sát ếch", "Watching frogs"),
        explanation: pair("Đĩa bám giúp ếch giữ mình trên đá. Để biết ếch làm gì, nhóm ghi lại hành vi từng phút.", "Discs grip the rock. The team recorded the frogs’ behaviour minute by minute."),
        prompts: [
          [1, pair("Ếch bám chắc vào đá nhờ đâu?", "What helps the frogs grip rocks?")],
          [3, pair("Nhóm nghiên cứu ghi lại điều gì mỗi phút?", "What did the team record each minute?")],
        ],
        choices: [pair("Đĩa bám trên chân", "Discs on their feet"), pair("Hoạt động của ếch", "Frog behaviour"), pair("Màu đá", "Rock colour"), pair("Nhiệt độ nước", "Water temperature")],
      },
      {
        label: pair("Nơi sống", "Habitat"),
        explanation: pair("Nhóm trở lại bên suối để theo dõi những con ếch có thể bám trên vách đá dốc.", "The team returned to the streams to observe frogs that cling to steep rock faces."),
        prompts: [
          [1, pair("Ếch bám trên bề mặt nào?", "What surface do the frogs cling to?")],
          [3, pair("Nhóm nghiên cứu đến đâu nhiều lần?", "Where did researchers return repeatedly?")],
        ],
        choices: [pair("Vách đá dốc", "Steep rock faces"), pair("Bên suối", "Stream banks"), pair("Đồi cát", "Sand dunes"), pair("Bãi biển", "Beaches")],
      },
      {
        label: pair("Cách kiếm ăn", "Hunting strategy"),
        explanation: pair("Trong 6 giờ quan sát cộng dồn, thời gian nằm chờ là 4 giờ 40 phút, còn di chuyển chỉ 30 phút.", "Across six hours of observation, waiting took four hours and forty minutes and moving just half an hour."),
        prompts: [
          [4, pair("Tổng thời gian di chuyển là bao lâu?", "How much time was spent moving?")],
          [4, pair("Tổng thời gian nằm chờ là bao lâu?", "How much time was spent lying in wait?")],
        ],
        choices: [pair("30 phút", "30 minutes"), pair("4 giờ 40 phút", "4 hours 40 minutes"), pair("6 giờ", "6 hours"), pair("10 phút", "10 minutes")],
      },
    ],
  },
]);
