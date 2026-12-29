import { pair } from "../story";
import { sources as s } from "./sources";
import { collection } from "./story";

export const crafts = collection("crafts", pair("Làng nghề truyền thống", "Traditional Crafts"), [
  {
    slug: "huong-thuy-xuan",
    name: pair("Hương Thủy Xuân", "Thủy Xuân incense"),
    summary: pair("Hai lần ra nắng", "Twice in the sun"),
    paragraphs: [
      [pair(
        "Nhắc đến làng hương Thủy Xuân, có lẽ nhiều người sẽ nhớ ngay đến những bó hương đủ màu sắc, được xòe rộng như những đóa hoa dưới ánh nắng. Thế nhưng, trước khi có được mùi thơm của quế hay hoa hồi, phần lõi của mỗi que hương đã trải qua nhiều ngày phơi nắng.",
        "One of the most familiar sights in Thủy Xuân is a row of incense bundles with their brightly coloured ends fanned out like flowers in the sun. Long before each stick carries the scent of cinnamon or star anise, its bamboo core has already spent several days out in that same sunshine.",
      ), s.incense],
      [pair(
        "Tre dùng để làm lõi hương thường là những cây tre già. Người thợ lấy phần ruột tre, chẻ thành từng que nhỏ đều nhau rồi đem phơi cho thật khô.",
        "The makers select mature bamboo and split the inner part into fine sticks of an even size. They leave these out in the sun until the bamboo is thoroughly dry.",
      ), s.incense],
      [pair(
        "Trong khi đó, hương thơm đặc trưng lại đến từ sự kết hợp của nhiều nguyên liệu khác nhau, trong đó có quế, hoa hồi và đinh hương. Người thợ trộn bột hương với nước cho đến khi có được độ dẻo vừa ý rồi se bột quanh từng lõi tre.",
        "The fragrance comes from a blend of ingredients that can include cinnamon, star anise and cloves. The maker mixes the fragrant powder with water until the paste is soft enough to roll around each bamboo stick.",
      ), s.incense],
      [pair(
        "Công đoạn tưởng chừng đơn giản ấy lại đòi hỏi sự khéo léo của đôi bàn tay, bởi lớp bột bao quanh lõi hương phải vừa đủ mỏng, vừa tròn đều. Những que hương sau khi se xong lại được đem ra phơi nắng, trước khi trở thành những bó hương quen thuộc ở Thủy Xuân.",
        "It takes a practised hand to keep the coating thin and even all the way around. Once the sticks are rolled, they go back into the sun to dry before they’re gathered into the colourful bundles of Thủy Xuân.",
      ), s.incense],
    ],
    checks: [
      {
        label: pair("Cấu tạo", "Inside the stick"),
        explanation: pair("Tre già làm lõi, còn bột hương chứa những nguyên liệu thơm như quế và hoa hồi.", "Mature bamboo forms the core and the coating carries scents such as cinnamon and star anise."),
        prompts: [
          [2, pair("Phần nào làm từ tre già?", "What is made from mature bamboo?")],
          [3, pair("Phần nào chứa quế và hoa hồi?", "Which part contains cinnamon and star anise?")],
        ],
        choices: [pair("Lõi", "Core"), pair("Bột hương", "Fragrant powder"), pair("Chân đế", "Stand"), pair("Dây buộc", "Tie")],
      },
      {
        label: pair("Chuẩn bị", "Preparation"),
        explanation: pair("Ruột tre được chẻ đều, bột hương được trộn nước cho dẻo.", "The inner bamboo is split evenly and water turns fragrant powder into paste."),
        prompts: [
          [2, pair("Ruột tre được chẻ thành gì?", "What is the inner bamboo split into?")],
          [3, pair("Bột được trộn với gì cho dẻo?", "What softens the powder?")],
        ],
        choices: [pair("Que nhỏ đều", "Even sticks"), pair("Nước", "Water"), pair("Tấm lớn", "Large sheets"), pair("Dầu ăn", "Cooking oil")],
      },
      {
        label: pair("Đôi tay người thợ", "Hand rolling"),
        explanation: pair("Phơi nắng làm khô tre, còn se bột giúp tạo lớp phủ mỏng và tròn.", "Sunlight dries the bamboo. Rolling forms a thin, round coating."),
        prompts: [
          [2, pair("Bước nào làm khô lõi tre?", "What dries the bamboo core?")],
          [4, pair("Bước nào giúp phủ bột mỏng tròn?", "What makes a thin round coating?")],
        ],
        choices: [pair("Phơi nắng", "Sun drying"), pair("Se bột quanh lõi", "Rolling paste around it"), pair("Ngâm nước", "Soaking"), pair("Bó thành chùm", "Bundling")],
      },
    ],
  },
  {
    slug: "hoa-thanh-tien",
    name: pair("Hoa giấy Thanh Tiên", "Thanh Tiên paper flowers"),
    summary: pair("Mùa của những bông hoa không héo", "A season for flowers that never wilt"),
    paragraphs: [
      [pair(
        "Mỗi khi Tết đến gần, giữa những phiên chợ quê và cả những khu chợ phố ở Huế lại xuất hiện những cành hoa giấy rực rỡ sắc màu. Nhiều cành hoa trong số ấy được làm ở Thanh Tiên, một ngôi làng nằm bên bờ nam sông Hương, gần ngã ba Sình.",
        "As Tết approaches, brightly coloured sprays of paper flowers appear in the markets of Huế, in the countryside as well as in town. Many come from Thanh Tiên, a village on the southern bank of the Perfume River near Ngã Ba Sình.",
      ), s.flowers],
      [pair(
        "Nghề làm hoa ở Thanh Tiên gắn liền với phong tục thờ cúng của người dân. Theo lệ xưa, hoa được đặt trang trọng ở những nơi thờ tự trong nhà, kể cả nơi thờ ông Táo. Mỗi năm vào dịp Tết, người ta lại hạ hoa cũ xuống và thay bằng những cành hoa mới.",
        "Flower making in Thanh Tiên has close ties to the way families decorate their household shrines, including the shrine to the Kitchen God. By tradition, families would take down the old flowers at the Lunar New Year and put fresh arrangements in their place.",
      ), s.flowers],
      [pair(
        "Trước khi dùng giấy, người làng đã biết tận dụng cây lùng, cây tre có sẵn trong vùng để làm hoa rồi nhuộm thành nhiều màu. Về sau, với chất liệu giấy, đôi bàn tay của người thợ đã tạo nên cả một vườn hoa thu nhỏ, từ những bông cúc đơn, cúc kép, hoa tường vi cho đến hoa sen.",
        "Before they worked with paper, villagers made flowers from bamboo and a local plant called lùng, dyeing them in several colours. Paper gave the makers a way to recreate a whole garden in miniature, from single and double chrysanthemums to crape myrtles and lotuses.",
      ), s.flowers],
      [pair(
        "Hoa giấy có thể giữ được lâu mà không héo, nhưng với những gia đình còn giữ lệ thay hoa, lúc mang cành hoa mới về nhà cũng là lúc một cái Tết nữa đang đến gần.",
        "Paper flowers can last a long time without wilting. For families who keep the custom, bringing home a new spray is one of the signs that another Tết is just around the corner.",
      ), s.flowers],
    ],
    checks: [
      {
        label: pair("Tục thay hoa", "Changing the flowers"),
        explanation: pair("Trước khi làm hoa giấy, người làng dùng tre và lùng. Theo tục xưa, hoa thờ được thay vào Tết.", "Bamboo and lùng preceded paper. By tradition, families replaced shrine flowers at Tết."),
        prompts: [
          [3, pair("Trước giấy, người làng dùng chất liệu nào?", "Which materials came before paper?")],
          [2, pair("Hoa cũ được thay khi nào?", "When were old flowers replaced?")],
        ],
        choices: [pair("Tre và lùng", "Bamboo and lùng"), pair("Tết", "Lunar New Year"), pair("Đất sét", "Clay"), pair("Trung thu", "Mid-Autumn Festival")],
      },
      {
        label: pair("Nơi làm và nơi đặt", "From village to shrine"),
        explanation: pair("Thanh Tiên gần ngã ba Sình. Hoa được đặt cả ở nơi thờ ông Táo.", "Thanh Tiên lies near Ngã Ba Sình. Flowers were placed even at the Kitchen God’s shrine."),
        prompts: [
          [1, pair("Làng nằm gần ngã ba nào?", "Which river junction is nearby?")],
          [2, pair("Nơi thờ nào được kể cụ thể?", "Which household shrine is named?")],
        ],
        choices: [pair("Ngã ba Sình", "Ngã Ba Sình"), pair("Nơi thờ ông Táo", "Kitchen God shrine"), pair("Ngã ba Tuần", "Tuần junction"), pair("Điện Hòn Chén", "Hòn Chén temple")],
      },
      {
        label: pair("Mẫu hoa", "Flower forms"),
        explanation: pair("Cúc có dạng đơn và kép. Sen là mẫu hoa được kể sau cùng.", "Chrysanthemums have single and double forms. Lotuses are the last example in the story."),
        prompts: [
          [3, pair("Loài nào được mô phỏng cả dạng đơn lẫn kép?", "Which flowers have single and double forms?")],
          [3, pair("Sau cúc và tường vi, người thợ còn làm hoa gì?", "Which flower came after chrysanthemums and crape myrtles?")],
        ],
        choices: [pair("Hoa cúc", "Chrysanthemums"), pair("Hoa sen", "Lotuses"), pair("Hoa hồng", "Roses"), pair("Hoa lan", "Orchids")],
      },
    ],
  },
  {
    slug: "tranh-sinh",
    name: pair("Tranh làng Sình", "Sình folk prints"),
    summary: pair("Màu trắng ở đâu ra?", "Where does the white come from?"),
    paragraphs: [
      [pair(
        "Trong những dòng tranh dân gian của Việt Nam, tranh làng Sình ở Huế mang một nét riêng bởi sự gắn bó mật thiết với đời sống tín ngưỡng của người dân. Trong số những bức tranh thờ được làm ở làng có cả tranh dùng trong việc thờ cúng tổ tiên.",
        "Among the folk prints of Viet Nam, those made in Sình village in Huế have a close connection with religious life. Some are made for families to use in honouring their ancestors.",
      ), s.tranhSinh],
      [pair(
        "Một bức tranh Sình được tạo nên từ sự kết hợp giữa kỹ thuật in bằng ván khắc gỗ và nghệ thuật tô màu bằng tay. Người thợ sử dụng những tấm ván làm từ gỗ mít, trên đó đã được khắc sẵn các hình ảnh của bức tranh.",
        "Two different skills go into a Sình print. The first is printing from a carved wooden block, and the second is adding colour by hand. The block itself is made of jackfruit wood, with the design carved into its surface.",
      ), s.tranhSinh],
      [pair(
        "Khi in, họ đặt mặt ván khắc hướng lên trên, phủ giấy lên rồi dùng tay vuốt đều. Những đường nét và mảng đen in lên mặt giấy tạo thành phần hình cơ bản để người thợ tiếp tục tô màu.",
        "The printmaker lays the block face up, places a sheet of paper over it and smooths the paper down by hand. When the sheet is lifted, the black lines and solid areas of the design are in place, ready to guide the painter.",
      ), s.tranhSinh],
      [pair(
        "Điều thú vị là giữa những sắc vàng, xanh, tím hay đỏ sen, màu trắng trong tranh lại không cần đến bất kỳ loại phẩm màu nào. Ở những chỗ cần để trắng, người thợ chỉ đơn giản giữ nguyên màu ban đầu của tờ giấy.",
        "Among the yellows, greens, purples and lotus pinks, there’s one colour the painter never needs to mix. Wherever the design calls for white, the maker simply leaves the paper untouched.",
      ), s.tranhSinh],
    ],
    checks: [
      {
        label: pair("Ván khắc", "Printing block"),
        explanation: pair("Giấy được phủ lên mặt ván in làm từ gỗ mít.", "The sheet of paper goes over a carved jackfruit wood block."),
        prompts: [
          [2, pair("Ván khắc làm bằng gỗ gì?", "Which wood is used for the block?")],
          [3, pair("Vật liệu nào đặt lên ván?", "What goes on the block?")],
        ],
        choices: [pair("Gỗ mít", "Jackfruit wood"), pair("Giấy", "Paper"), pair("Gỗ thông", "Pine"), pair("Vải lụa", "Silk")],
      },
      {
        label: pair("Cách in", "Printing technique"),
        explanation: pair("Người thợ để mặt khắc hướng lên rồi dùng tay vuốt phẳng giấy.", "The block faces up and the maker smooths the paper by hand."),
        prompts: [
          [3, pair("Mặt khắc hướng về đâu khi in?", "Which way does the design face?")],
          [3, pair("Giấy được vuốt bằng gì?", "What smooths the paper?")],
        ],
        choices: [pair("Hướng lên", "Upwards"), pair("Bàn tay", "Hands"), pair("Hướng xuống", "Downwards"), pair("Bàn chải", "Brush")],
      },
      {
        label: pair("Đen và trắng", "Black and white"),
        explanation: pair("Nét đen do ván in tạo ra. Màu trắng là phần giấy để nguyên.", "The block prints the black lines while bare paper provides the white."),
        prompts: [
          [3, pair("Đường nét đen được tạo ra bằng cách nào?", "How are black lines made?")],
          [4, pair("Muốn có khoảng trắng thì làm gì?", "How does the maker leave white areas?")],
        ],
        choices: [pair("In từ ván", "Print from the block"), pair("Giữ nguyên giấy", "Leave the paper bare"), pair("Phủ vôi", "Apply lime"), pair("Thêu chỉ", "Embroider")],
      },
    ],
  },
  {
    slug: "gom-phuoc-tich",
    name: pair("Gốm Phước Tích", "Phước Tích pottery"),
    summary: pair("Từ chiếc om đến chiếc tu huýt", "From rice pots to clay whistles"),
    paragraphs: [
      [pair(
        "Trong những món đồ gốm từng làm nên tiếng tăm của làng Phước Tích có một vật dụng rất đỗi quen thuộc trong gian bếp ngày xưa. Đó là chiếc niêu đất dùng để nấu cơm, ở đây còn gọi là cái om.",
        "One of the objects that made Phước Tích pottery famous was once a familiar sight in the kitchen. It was a small earthenware pot for cooking rice, known locally as an om.",
      ), s.pottery],
      [pair(
        "Từ đất sét, người thợ Phước Tích tạo hình từng món đồ rồi đem nung trong lò. Dù người thợ không tráng men, bề mặt gốm sau khi nung vẫn có thể hiện lên một lớp bóng như men. Khi ra lò, màu sắc của chúng cũng không hoàn toàn giống nhau.",
        "Potters shape each piece from clay and fire it in a kiln. Even without a coating of glaze applied by the potter, a glaze-like finish can appear on the surface during firing. Pieces can emerge from the kiln in quite different shades.",
      ), s.pottery],
      [pair(
        "Có thời, đồ gốm của làng được đưa đi bán từ Nghệ An vào tận Nam Bộ. Trong số những chiếc om nấu cơm của Phước Tích, có cả những chiếc được dùng để nấu cơm cho vua, gọi là om ngự.",
        "At one time, pottery from the village was sold from Nghệ An all the way to southern Viet Nam. Some of the little rice pots even found a place in the royal kitchen. Those used to cook rice for the emperor were known as om ngự.",
      ), s.pottery],
      [pair(
        "Cũng từ thứ đất sét ấy, người thợ còn nặn cả những chiếc ống tiết kiệm, ở đây gọi là bùng binh. Riêng chiếc còi đất lại có cái tên nghe như tiếng sáo: tu huýt.",
        "The same clay also went into much smaller pieces, from a money box called a bùng binh to a clay whistle with a name that sounds a little like the note it makes: tu huýt.",
      ), s.pottery],
    ],
    checks: [
      {
        label: pair("Tên gọi", "Local names"),
        explanation: pair("Om là niêu nấu cơm, còn bùng binh là ống tiết kiệm.", "An om is a cooking pot and a bùng binh is a money box."),
        prompts: [
          [1, pair("Niêu đất còn có tên nào?", "What is the local word for a cooking pot?")],
          [4, pair("Ống tiết kiệm được gọi là gì?", "What is a money box called?")],
        ],
        choices: [pair("Om", "Om"), pair("Bùng binh", "Bùng binh"), pair("Tu huýt", "Tu huýt"), pair("Ghè", "Ghè")],
      },
      {
        label: pair("Từ lò ra chợ", "From kiln to market"),
        explanation: pair("Đồ gốm làm từ đất sét của làng từng được bán vào tận Nam Bộ.", "The village’s clay pottery was sold as far as southern Viet Nam."),
        prompts: [
          [2, pair("Người thợ dùng nguyên liệu nào?", "Which material do potters shape?")],
          [3, pair("Gốm được bán đến vùng nào ở phía nam?", "How far south was pottery sold?")],
        ],
        choices: [pair("Đất sét", "Clay"), pair("Nam Bộ", "Southern Viet Nam"), pair("Đá vôi", "Limestone"), pair("Đồng bằng Bắc Bộ", "Northern plain")],
      },
      {
        label: pair("Công dụng", "Uses"),
        explanation: pair("Om ngự dùng nấu cơm cho vua, còn tu huýt là chiếc còi đất.", "An om ngự cooked rice for the emperor, while a tu huýt was a clay whistle."),
        prompts: [
          [3, pair("Tên nào chỉ vật dùng nấu cơm cho vua?", "Which name refers to the emperor’s rice pot?")],
          [4, pair("Tên nào chỉ chiếc còi đất?", "What is the clay whistle called?")],
        ],
        choices: [pair("Om ngự", "Om ngự"), pair("Tu huýt", "Tu huýt"), pair("Bùng binh", "Bùng binh"), pair("Thạp", "Thạp")],
      },
    ],
  },
  {
    slug: "bao-la",
    name: pair("Mây tre Bao La", "Bao La basketry"),
    summary: pair("Mỗi xóm một nghề đan", "A village of basket weavers"),
    paragraphs: [
      [pair(
        "Ở làng Bao La, có một thời chỉ cần nghe tên một vật dụng trong nhà là người ta có thể kể ngay xóm nào trong làng có thợ chuyên đan thứ ấy.",
        "There was a time in Bao La when the name of a household object could tell you which part of the village to visit. Different neighbourhoods were known for weaving different things.",
      ), s.baoLa],
      [pair(
        "Chẳng hạn, người xóm Chợ nổi tiếng với nghề đan giần, sàng, những vật dụng dùng để sàng sảy hạt. Ở xóm Đông, những thứ quen tay người thợ lại là thúng, mủng, còn xóm Chùa thì chuyên đan rá.",
        "The weavers of Xóm Chợ specialised in sieves for sorting grain. In Xóm Đông, people were particularly skilled at making deep baskets, while Xóm Chùa was known for its strainers.",
      ), s.baoLa],
      [pair(
        "Cách phân chia ấy cũng khá linh hoạt. Cùng một chiếc thúng, người mua có thể tìm đến thợ xóm Đông hoặc xóm Cầu. Ngoài thúng và mủng, người xóm Cầu còn đan cả những chiếc nia rộng và phẳng.",
        "These specialities sometimes overlapped. Someone looking for a deep basket called a thúng could ask a weaver in Xóm Đông or go to Xóm Cầu, where people also made broad, flat trays for winnowing grain.",
      ), s.baoLa],
      [pair(
        "Theo thời gian, bên cạnh những vật dụng quen thuộc của làng quê, người thợ Bao La còn làm thêm nhiều sản phẩm mây tre đan như giỏ xách, lẵng hoa và giá treo đèn trang trí. Từ căn bếp ra đến phòng khách, nghề đan của làng dần tìm được thêm những chỗ mới trong đời sống hằng ngày.",
        "Over time, Bao La’s bamboo and rattan weavers have added handbags, flower baskets and decorative lamp holders to their range. A craft once closely associated with the work of a rural household has found a place in the living room as well as the kitchen.",
      ), s.baoLa],
    ],
    checks: [
      {
        label: pair("Nghề theo xóm", "Neighbourhood specialities"),
        explanation: pair("Xóm Chợ chuyên giần sàng, xóm Chùa chuyên đan rá.", "Xóm Chợ specialised in sieves and Xóm Chùa in strainers."),
        prompts: [
          [2, pair("Xóm nào chuyên đan giần sàng?", "Which neighbourhood specialised in sieves?")],
          [2, pair("Xóm nào chuyên đan rá?", "Which specialised in strainers?")],
        ],
        choices: [pair("Xóm Chợ", "Xóm Chợ"), pair("Xóm Chùa", "Xóm Chùa"), pair("Xóm Đông", "Xóm Đông"), pair("Xóm Cầu", "Xóm Cầu")],
      },
      {
        label: pair("Nơi đan thúng", "Basket makers"),
        explanation: pair("Cả xóm Đông và xóm Cầu đều đan thúng, mủng.", "Both Xóm Đông and Xóm Cầu made deep baskets."),
        prompts: [
          [2, pair("Xóm nào được giới thiệu chuyên đan thúng mủng ở đoạn đầu?", "Which neighbourhood is first named for deep baskets?")],
          [3, pair("Ngoài xóm Đông, nơi nào cũng đan thúng?", "Where else besides Xóm Đông were deep baskets woven?")],
        ],
        choices: [pair("Xóm Đông", "Xóm Đông"), pair("Xóm Cầu", "Xóm Cầu"), pair("Xóm Chợ", "Xóm Chợ"), pair("Xóm Chùa", "Xóm Chùa")],
      },
      {
        label: pair("Sản phẩm cũ và mới", "Old and new"),
        explanation: pair("Nia là vật rộng và phẳng. Giá treo đèn là một trong những mặt hàng trang trí về sau.", "Winnowing trays are broad and flat. Decorative lamp holders joined the range later."),
        prompts: [
          [3, pair("Vật nào rộng và phẳng ở xóm Cầu?", "What broad flat item was made in Xóm Cầu?")],
          [4, pair("Sản phẩm mới nào liên quan đến chiếu sáng?", "Which newer product is used for lighting?")],
        ],
        choices: [pair("Nia", "Winnowing tray"), pair("Giá treo đèn", "Lamp holder"), pair("Giỏ xách", "Handbag"), pair("Lẵng hoa", "Flower basket")],
      },
    ],
  },
  {
    slug: "det-deng",
    name: pair("Dệt Dèng ở A Lưới", "Dèng weaving"),
    summary: pair("Khi hạt cườm cũng vẽ được", "Drawing with beads"),
    paragraphs: [
      [pair(
        "Trên những tấm Dèng của người Tà Ôi ở vùng cao A Lưới, giữa các đường sợi nhiều màu còn có những hạt cườm nhỏ được sắp xếp thành hoa văn. Có hình gợi đến cây cỏ, muông thú, có hình lại bắt nguồn từ những vật dụng quen thuộc trong cuộc sống hằng ngày.",
        "Across the coloured threads of Dèng cloth woven by the Tà Ôi people of the A Lưới highlands, tiny beads form patterns of their own. Some recall plants and animals, while others take their shapes from familiar household objects.",
      ), s.aLuoi, s.aRum, s.national],
      [pair(
        "Để làm nên một tấm Dèng theo cách truyền thống, người dệt phải chuẩn bị từ khi thu hoạch bông trên rẫy. Bông được phơi khô, tách ra rồi qua nhiều công đoạn mới xe thành sợi. Ngay cả màu nhuộm sợi cũng có thể lấy từ lá, vỏ cây, củ và rễ cây trong rừng.",
        "Traditionally, work on a piece of cloth begins with the cotton harvest in the hillside fields. The cotton is dried and separated, then goes through several stages before it can be spun into yarn. Even the dyes can come from the surrounding forest, from leaves and bark to roots and tubers.",
      ), s.aLuoi, s.aRoang],
      [pair(
        "Khi sợi đã nhuộm và phơi khô, người dệt cuộn lại thành từng búp để đưa lên khung. Bên cạnh sự khéo léo khi điều khiển những đường sợi, việc tạo hoa văn bằng cườm còn đòi hỏi người thợ phải tỉ mỉ đến từng hạt nhỏ.",
        "Once the dyed yarn has dried, the weaver winds it into bundles for the loom. Working the threads takes considerable dexterity, while building a pattern in beads calls for close attention to the position of each tiny bead.",
      ), s.aLuoi],
      [pair(
        "Ở A Lưới, nghề dệt Dèng được truyền từ mẹ sang con gái. Những kinh nghiệm về cách làm sợi, nhuộm màu và tạo hình trên vải cũng theo đó mà đi từ thế hệ này sang thế hệ khác.",
        "In A Lưới, mothers have passed the craft on to their daughters. Along with the skill of weaving come generations of experience in preparing yarn, making dyes and creating patterns in cloth.",
      ), s.aLuoi],
    ],
    checks: [
      {
        label: pair("Sợi và cườm", "Yarn and beads"),
        explanation: pair("Bông được xe thành sợi, hạt cườm góp phần tạo hoa văn.", "Cotton is spun into yarn and beads help form patterns."),
        prompts: [
          [2, pair("Sợi truyền thống làm từ đâu?", "What is the traditional yarn made of?")],
          [1, pair("Vật nhỏ nào tạo hoa văn ngoài chỉ màu?", "What forms patterns alongside threads?")],
        ],
        choices: [pair("Bông", "Cotton"), pair("Hạt cườm", "Beads"), pair("Tơ tằm", "Silk"), pair("Vỏ sò", "Shells")],
      },
      {
        label: pair("Màu từ rừng", "Forest colours"),
        explanation: pair("Ở A Lưới, lá và rễ cây rừng là hai trong số các nguồn màu nhuộm.", "Leaves and roots are among the sources of dye in A Lưới."),
        prompts: [
          [1, pair("Vùng cao nào được giới thiệu?", "Which highland area is featured?")],
          [2, pair("Nguồn màu nhuộm trong rừng là gì?", "What supplies dyes in the forest?")],
        ],
        choices: [pair("A Lưới", "A Lưới"), pair("Lá và rễ cây", "Leaves and roots"), pair("Thuận An", "Thuận An"), pair("Đá cuội", "Pebbles")],
      },
      {
        label: pair("Truyền nghề", "Passing on the craft"),
        explanation: pair("Cuộn sợi khô thành búp để dệt là một bước trong nghề được truyền từ mẹ sang con gái.", "Winding dry yarn for the loom is one step in a craft passed from mothers to daughters."),
        prompts: [
          [3, pair("Trước khi đưa lên khung, sợi khô được xử lý thế nào?", "What happens to dry yarn before weaving?")],
          [4, pair("Kinh nghiệm dệt được lưu truyền thế nào trong bài?", "How are weaving skills passed on in this story?")],
        ],
        choices: [pair("Cuộn thành búp", "Wound into bundles"), pair("Mẹ truyền cho con gái", "Mothers teach daughters"), pair("Nghiền thành bột", "Ground into powder"), pair("Đọc từ sách", "Learned from books")],
      },
    ],
  },
  {
    slug: "non-phu-cam",
    name: pair("Nón bài thơ Phú Cam", "Phú Cam poem hats"),
    summary: pair("Đọc thơ bằng ánh sáng", "Reading a poem with light"),
    paragraphs: [
      [pair(
        "Chiếc nón bài thơ Phú Cam có một vẻ đẹp mà ngay cả người đứng cạnh người đội nón cũng chưa chắc đã nhận ra.",
        "A poem hat from Phú Cam can look quite different on someone’s head and in the hands of someone holding it up to the light.",
      ), s.hat],
      [pair(
        "Thoạt nhìn, chiếc nón gây ấn tượng bởi dáng thanh, màu lá dịu và vẻ mỏng nhẹ. Phải đến khi có ánh sáng xuyên qua mặt nón, những hình ảnh về phong cảnh Huế cùng với lời thơ mới hiện lên rõ ràng.",
        "At first, what catches the eye is the graceful shape of the hat, the soft colour of the leaves and how light they seem. As light passes through the hat, another scene comes into focus. There are views of Huế, with lines of poetry alongside them.",
      ), s.hat],
      [pair(
        "Để tạo nên vẻ đẹp ấy, người làm nón đã khéo léo cài cả hình và chữ vào giữa hai lớp lá. Chính độ mỏng của lá cho phép ánh sáng đi qua, để người cầm nón có thể đọc được những câu thơ nằm khuất bên trong mà không cần tách hai lớp lá ra.",
        "To create this effect, the maker carefully slips both the pictures and the words between two layers of leaves. The leaves are thin enough to let light through, so the person holding the hat can read a poem tucked inside without ever separating the layers.",
      ), s.hat],
      [pair(
        "Có lẽ vì thế mà khi nhắc đến chiếc nón bài thơ của Huế, nhiều người còn nhớ cả khoảnh khắc nghiêng vành nón về phía có ánh sáng để tìm đọc từng dòng thơ.",
        "Part of the pleasure of a nón bài thơ is that small movement of the hand, tilting the brim towards the light until the lines of verse come into view.",
      ), s.hat],
    ],
    checks: [
      {
        label: pair("Cảnh và thơ", "Scenes and verse"),
        explanation: pair("Trong nón có cả hình phong cảnh Huế và những dòng thơ.", "The hat contains both views of Huế and lines of poetry."),
        prompts: [
          [2, pair("Loại hình ảnh nào hiện lên trong nón?", "Which images appear in the hat?")],
          [2, pair("Phần chữ thuộc thể loại nào?", "What sort of writing accompanies the images?")],
        ],
        choices: [pair("Phong cảnh Huế", "Huế scenery"), pair("Thơ", "Poetry"), pair("Bản đồ đường đi", "Road maps"), pair("Truyện ngắn", "Short stories")],
      },
      {
        label: pair("Cách cài chữ", "Placing the words"),
        explanation: pair("Người thợ cài hình và chữ giữa hai lớp lá.", "The maker places the pictures and words between two layers of leaves."),
        prompts: [
          [3, pair("Chữ và hình được cài ở đâu?", "Where are the words and images tucked?")],
          [3, pair("Vật liệu nào tạo hai lớp ấy?", "What material forms the two layers?")],
        ],
        choices: [pair("Giữa hai lớp lá", "Between the leaves"), pair("Lá", "Leaves"), pair("Trên quai nón", "On the strap"), pair("Lụa", "Silk")],
      },
      {
        label: pair("Đọc thơ", "Reading the poem"),
        explanation: pair("Khi nghiêng nón về phía sáng, ánh sáng xuyên qua lá mỏng giúp chữ hiện rõ.", "Tilting the hat towards the light lets it shine through the thin leaves and reveal the words."),
        prompts: [
          [3, pair("Đặc điểm nào giúp ánh sáng đi qua?", "What lets light pass through?")],
          [4, pair("Làm gì để dễ đọc thơ hơn?", "What helps reveal the poem?")],
        ],
        choices: [pair("Lá mỏng", "Thin leaves"), pair("Nghiêng nón về phía sáng", "Tilt towards the light"), pair("Vành dày", "Thick brim"), pair("Gấp nón lại", "Fold the hat")],
      },
    ],
  },
]);
