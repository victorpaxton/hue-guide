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
        "Hương ở Thủy Xuân có mùi thơm đặc trưng và chất lượng tốt. Hầu hết người dân ở đây đều làm nghề se hương, sống bằng nghề làm hương. Nghề truyền thống của ông cha đã ăn sâu vào máu thịt của người dân làng Thủy Xuân. Họ say mê, yêu nghề, tỉ mẩn với nghề từ sáng đến tối. Họ duy trì nghề làm hương bởi cái đam mê với nghề là chính, vì hương được làm thủ công, không dùng máy đánh nên năng suất không được nhiều như làm máy, giá thành lại rất bình dân nên lợi nhuận chỉ đủ lo bữa cơm trong ngày, thế nhưng khách đến mua hương, mua quà lưu niệm hay chỉ để xin chụp ảnh họ đều rất vui vẻ, niềm nở với nụ cười hiền hòa, thân thiện.",
        "Incense in Thủy Xuân has a distinctive fragrance and is of good quality. Most people here roll incense and make their living from it. The traditional craft of their forebears is in the blood of the people of Thủy Xuân village. They love their work and devote themselves to its details from morning to night. They keep making incense mainly out of passion. Rolling it by hand rather than by machine means lower output, and prices are so modest that profits barely cover the day’s meals. Yet whether visitors buy incense, buy souvenirs or just ask to take photographs, the villagers welcome them cheerfully with gentle, friendly smiles.",
      ), s.incense],
      [pair(
        "Ngay khi bước chân đến đầu làng, hương thơm của hương đã tỏa ngát khắp không gian. Để làm ra một cây hương thì khâu đầu tiên là khâu chọn nguyên liệu, thường gồm: Ngũ vị thuốc bắc với quế chi, thảo quả, nụ tùng, đinh hương, hoa hồi, bạch đàn, quế…hòa với nước, trộn lại với nhau làm bột hương. Sau đó là công đoạn làm lõi hương, lõi hương được làm từ ruột tre chẻ nhỏ đều tăm tắp, phơi nắng nhiều ngày để khô và giòn, Tre làm lõi hương là tre già lấy từ rừng Nam Đông, Bình Điền, Phong Sơn. Bột hương trộn dẻo rồi được se quanh lõi hương, se sao cho vừa đủ mỏng, tròn thì lại đem đi phơi nắng. Người làng Thủy Xuân vẫn lưu giữ cách làm hương truyền thống thay vì máy se hương tuy khá vất vả hơn nhưng lại dân gian, giữ gìn nét truyền thống, “hồn cốt” của nghề.",
        "As soon as you reach the village, the scent of incense fills the air. The first step in making a stick is choosing the ingredients, usually five traditional medicinal ingredients with cinnamon twigs, black cardamom, pine buds, cloves, star anise, eucalyptus, cinnamon… blended with water to make the incense mixture. Next comes the core, made from the inner part of bamboo split into slender, perfectly even sticks and left in the sun for many days until dry and brittle. The mature bamboo comes from the forests of Nam Đông, Bình Điền and Phong Sơn. The mixture is worked until pliable, then rolled around the core until just thin and round enough, and left in the sun again. Thủy Xuân villagers still make incense the traditional way rather than using rolling machines. Though more strenuous, this folk practice preserves the tradition, the very soul of the craft.",
      ), s.incense],
    ],
    checks: [
      {
        label: pair("Cấu tạo", "Inside the stick"),
        explanation: pair("Tre già làm lõi, còn bột hương chứa những nguyên liệu thơm như quế và hoa hồi.", "Mature bamboo forms the core and the coating carries scents such as cinnamon and star anise."),
        prompts: [
          [2, pair("Phần nào làm từ tre già?", "What is made from mature bamboo?")],
          [2, pair("Phần nào chứa quế và hoa hồi?", "Which part contains cinnamon and star anise?")],
        ],
        choices: [pair("Lõi", "Core"), pair("Bột hương", "Fragrant powder"), pair("Chân đế", "Stand"), pair("Dây buộc", "Tie")],
      },
      {
        label: pair("Chuẩn bị", "Preparation"),
        explanation: pair("Ruột tre được chẻ đều, bột hương được trộn nước cho dẻo.", "The inner bamboo is split evenly and water turns fragrant powder into paste."),
        prompts: [
          [2, pair("Ruột tre được chẻ thành gì?", "What is the inner bamboo split into?")],
          [2, pair("Bột được trộn với gì cho dẻo?", "What softens the powder?")],
        ],
        choices: [pair("Que nhỏ đều", "Even sticks"), pair("Nước", "Water"), pair("Tấm lớn", "Large sheets"), pair("Dầu ăn", "Cooking oil")],
      },
      {
        label: pair("Đôi tay người thợ", "Hand rolling"),
        explanation: pair("Phơi nắng làm khô tre, còn se bột giúp tạo lớp phủ mỏng và tròn.", "Sunlight dries the bamboo. Rolling forms a thin, round coating."),
        prompts: [
          [2, pair("Bước nào làm khô lõi tre?", "What dries the bamboo core?")],
          [2, pair("Bước nào giúp phủ bột mỏng tròn?", "What makes a thin round coating?")],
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
        "Địa điểm: Làng Thanh Tiên thuộc phường Dương Nỗ, thành phố Huế. Làng nằm dọc theo bờ Nam, hạ lưu sông Hương gần ngã ba Sình. Là một địa danh nổi tiếng về nghề làm hoa giấy thờ cúng, đặc biệt là hoa Sen và nghề làm hoa đã xuất hiện cách đây hơn 300 năm.",
        "Location: Thanh Tiên village is in Dương Nỗ ward, Huế City. It lies along the south bank of the lower Perfume River near Sình junction. It is famous for making paper flowers for worship, especially lotuses, a craft dating back more than 300 years.",
      ), s.flowers],
      [pair(
        "Nghề làm hoa giấy Thanh Tiên xuất phát từ tín ngưỡng dân gian. Tục xưa, hoa giấy được trang trọng tôn trí ở những nơi như: Trang Ông, Trang Bà, Am cảnh và Ông táo. Hàng năm thay thế một lần vào Tết nguyên Đán, hoa mới được thay thế, hoa cũ hạ xuống “Duống” và đốt đi gọi là “Tẩu”. Cứ như thế, hoa giấy Thanh Tiên từ bao đời nay đã trở thành một nét văn hóa trong tín ngưỡng dân gian của người dân xứ Huế và đã lan tỏa ra các tỉnh lân cận như Quảng Trị, Đà Nẵng cũng như những nơi có người Huế cư ngụ mỗi khi Tết đến, xuân về.",
        "The Thanh Tiên paper flower craft grew out of folk beliefs. By old custom, paper flowers were placed with reverence at shrines such as Trang Ông, Trang Bà, Am cảnh and those of the Kitchen God. They were replaced once a year at Lunar New Year. Fresh flowers were put up, the old ones taken down, called “Duống”, and burnt, called “Tẩu”. In this way, for generations, Thanh Tiên paper flowers have been a cultural feature of folk belief in Huế, spreading to neighbouring places such as Quảng Trị and Đà Nẵng and wherever people from Huế live when Tết and spring arrive.",
      ), s.flowers],
      [pair(
        "Người dân Làng Thanh Tiên đã biết tận dụng những nguyên liệu sẵn có ở vùng mình như cây lùng, cây tre cộng với sức sáng tạo phong phú đã tạo nên những Bông Lùng, Hoa Tre hay còn gọi là Hoa Đũa và nhuộm màu ngũ sắc. Bông Lùng, Hoa Tre cũng chỉ dùng cho việc thờ cúng, dần dà phát triển nghề làm hoa giấy.",
        "Thanh Tiên villagers used locally available materials like lùng and bamboo and their abundant creativity to make lùng flowers and bamboo flowers, also known as chopstick flowers, dyed in five colours. Lùng and bamboo flowers too were used only for worship. Gradually the paper flower craft developed.",
      ), s.flowers],
      [pair(
        "Có được cái tên làng Hoa giấy Thanh Tiên ngày nay chính là sự sáng tạo của nhiều người dân trong làng qua bao đời làm hoa giấy. Với óc tưởng tượng phong phú và bàn tay khéo, nghệ thuật, họ đã mô phỏng các loại hoa có ở tự nhiên như: Hoa Bìm Bìm (Loa kèn), hoa Cúc đơn, hoa Cúc kép, hoa Mắm nêm, hoa Tường vi, hoa Quỳ và sau đó là hoa Sen.",
        "Thanh Tiên owes its name as a paper flower village to the creativity of generations of villagers who made paper flowers. With rich imaginations and deft, artistic hands they reproduced flowers found in nature: morning glories (trumpet flowers), single and double chrysanthemums, mắm nêm flowers, tường vi roses, quỳ flowers and later lotuses.",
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
          [4, pair("Loài nào được mô phỏng cả dạng đơn lẫn kép?", "Which flowers have single and double forms?")],
          [4, pair("Sau cúc và tường vi, người thợ còn làm hoa gì?", "Which flower came after chrysanthemums and crape myrtles?")],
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
        "* Địa điểm: Làng Sình có tên chữ là Lại Ân thuộc phường Dương Nỗ, thành phố Huế",
        "Location: Sình village, formally called Lại Ân, is in Dương Nỗ ward, Huế City.",
      ), s.tranhSinh],
      [pair(
        "* Hình thành: Dân làng Sình sống cơ bản về nông nghiệp, nhưng do vị trí sát kề kinh đô lại thuận tiện giao thông, có nhiều người buôn bán và làm thủ công, trong đó có nghề làm tranh thờ in ván khắc gỗ còn màu tô tay. Trước kia, hầu hết tranh thờ in ván bày bán ở hàng mã là do dân Sình làm, nên quen gọi là “tranh Sình”. Ngày nay phần lớn các gia đình đã chuyển vào thành phố, tại làng còn rất ít nhà tranh. Nhiều người làm đồ mã ở Huế đã thuê thợ theo mẫu tranh đã khắc ván để in bán, lại có người đưa sang in máy để kinh doanh, nên tranh Sình đích thực đang mai một.",
        "Origins: Sình villagers mainly farmed, but proximity to the capital and convenient transport meant many also traded and practised crafts, including making ritual paintings printed from woodblocks and coloured by hand. Most woodblock ritual prints sold at votive paper stalls used to be made by Sình villagers, hence the familiar name “Sình prints”. Today most families have moved into the city and very few printmaking households remain in the village. Many makers of votive offerings in Huế have hired craftsmen to carve blocks after existing designs to print for sale. Some have turned to machine printing for commercial purposes, so genuine Sình prints are disappearing.",
      ), s.tranhSinh],
      [pair(
        "* Đặc điểm: Giấy in tranh là loại giống giấy in báo, màu là sản phẩm mua ở chợ, gồm có màu vàng, xanh, tím, đỏ sen, còn trắng thì để nguyên giấy mộc. Ván in bằng gỗ mít, họ tự khắc hoặc thuê thợ khắc. Tranh in lối ngửa ván rồi dùng tay vuốt giấy cho phẳng, in lấy nét và mảng đen, sau dựa vào đấy mà tô màu một số mảng. Tranh Sình thường bán ở vùng Bình Trị Thiên.",
        "Characteristics: The paper resembles newsprint. Colours bought at the market include yellow, green, purple and lotus red; for white the paper is left bare. The blocks are jackfruit wood, carved by the makers themselves or by hired carvers. They lay the block face up and smooth the paper flat by hand, printing the outlines and black areas, then using these as guides to colour selected areas. Sình prints are usually sold in the Bình Trị Thiên region.",
      ), s.tranhSinh],
    ],
    checks: [
      {
        label: pair("Ván khắc", "Printing block"),
        explanation: pair("Giấy được phủ lên mặt ván in làm từ gỗ mít.", "The sheet of paper goes over a carved jackfruit wood block."),
        prompts: [
          [3, pair("Ván khắc làm bằng gỗ gì?", "Which wood is used for the block?")],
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
          [3, pair("Muốn có khoảng trắng thì làm gì?", "How does the maker leave white areas?")],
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
        "Gốm Phước Tích được làm từ đất sét và nung theo phương pháp truyền thống. Các sản phẩm gốm Phước Tích nổi tiếng khắp nơi, không chỉ bởi độ bền mà còn đặc biệt bởi không có cái nào giống cái nào, có màu sắc khác nhau. Các sản phẩm sau khi nung mặc dù không tráng men nhưng vẫn có lớp men nổi bên ngoài, không bị thẩm thấu.",
        "Phước Tích pottery is made of clay and fired by traditional methods. It is widely renowned not only for durability but especially because no two pieces are alike, each differing in colour. Although no glaze is applied, after firing a glaze appears on the exterior and the pieces are impermeable.",
      ), s.pottery],
      [pair(
        "Ở thời kỳ hưng thịnh, gốm làng Phước Tích được đem đi buôn bán khắp các tỉnh miền Trung. Bờ sông Ô Lâu có đến 12 bến nước tượng trưng cho 12 con giáp. Cả làng có hơn 10 lò gốm đỏ lửa suốt ngày đêm đem lại sự giàu có và tiếng tăm qua bao thế hệ.",
        "At its height, Phước Tích pottery was traded throughout the central provinces. The Ô Lâu riverbank had as many as 12 landings representing the 12 zodiac animals. More than ten kilns in the village glowed red day and night, bringing prosperity and renown over many generations.",
      ), s.pottery],
      [pair(
        "Sản phẩm truyền thống “độc Phước Tích” có lu (chum), ghè, thạp, thống, om (niêu), bùng binh (ống tiết kiệm), tu huýt (còi) và ông táo nung chín thành sành, không có thấm nước. Những sản phẩm trên được chở bán từ Nghệ An vào đến Nam Bộ. Các sản phẩm gốm không tráng men như lọ hoa... cũng đã được bán sang Nhật Bản và được sử dụng trân trọng trong các buổi tiệc trà của Nhật. Đặc biệt sản phẩm gốm Phước Tích còn dùng để tiến vua, nổi tiếng nhất là những chiếc “om ngự” để nấu cơm cho vua ăn.",
        "Traditional wares unique to Phước Tích include large jars, ghè, thạp and thống vessels, om (cooking pots), bùng binh (money boxes), tu huýt (whistles) and stove supports fired into watertight stoneware. These products were transported for sale from Nghệ An all the way to southern Vietnam. Unglazed ceramics such as flower vases have also been sold to Japan and used with great respect at Japanese tea gatherings. Phước Tích pottery was even offered to the emperor, most famously the “om ngự”, pots for cooking the emperor’s rice.",
      ), s.pottery],
    ],
    checks: [
      {
        label: pair("Tên gọi", "Local names"),
        explanation: pair("Om là niêu nấu cơm, còn bùng binh là ống tiết kiệm.", "An om is a cooking pot and a bùng binh is a money box."),
        prompts: [
          [3, pair("Niêu đất còn có tên nào?", "What is the local word for a cooking pot?")],
          [3, pair("Ống tiết kiệm được gọi là gì?", "What is a money box called?")],
        ],
        choices: [pair("Om", "Om"), pair("Bùng binh", "Bùng binh"), pair("Tu huýt", "Tu huýt"), pair("Ghè", "Ghè")],
      },
      {
        label: pair("Từ lò ra chợ", "From kiln to market"),
        explanation: pair("Đồ gốm làm từ đất sét của làng từng được bán vào tận Nam Bộ.", "The village’s clay pottery was sold as far as southern Viet Nam."),
        prompts: [
          [1, pair("Người thợ dùng nguyên liệu nào?", "Which material do potters shape?")],
          [3, pair("Gốm được bán đến vùng nào ở phía nam?", "How far south was pottery sold?")],
        ],
        choices: [pair("Đất sét", "Clay"), pair("Nam Bộ", "Southern Viet Nam"), pair("Đá vôi", "Limestone"), pair("Đồng bằng Bắc Bộ", "Northern plain")],
      },
      {
        label: pair("Công dụng", "Uses"),
        explanation: pair("Om ngự dùng nấu cơm cho vua, còn tu huýt là chiếc còi đất.", "An om ngự cooked rice for the emperor, while a tu huýt was a clay whistle."),
        prompts: [
          [3, pair("Tên nào chỉ vật dùng nấu cơm cho vua?", "Which name refers to the emperor’s rice pot?")],
          [3, pair("Tên nào chỉ chiếc còi đất?", "What is the clay whistle called?")],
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
        "Ngày nay, cùng với công việc đồng áng, bà con làng Bao La vẫn tiếp tục bắt tay vào nghề đan tre truyền thống của mình, một nghề mà sự nổi tiếng đã gắn liền với tên gọi làng Đan lát Bao La. Ngoài làm ra các sản phẩm truyền thống, tổ chức sản xuất theo gia đình, theo xóm như: Xóm Chợ thì chuyên đan giần, sàng; Xóm Đông chuyên đan thúng, mủng; Xóm Chùa chuyên đan rá; Xóm Đình và Xóm Hóp chuyên đan rổ rá các loại; Xóm Cầu chuyên đan nia, thúng, mủng. Bà con Làng Bao La còn tham gia vào sản xuất các đồ thủ công mỹ nghệ do Hợp tác xã Mây tre đan Bao La đứng ra tổ chức và bao tiêu sản phẩm.",
        "Today, alongside work in the fields, Bao La villagers continue their traditional bamboo weaving, a craft whose fame is inseparable from the name of Bao La weaving village. Traditional production is organised by household and hamlet: Chợ specialises in coarse and fine sieves; Đông in large and small baskets; Chùa in rice strainers; Đình and Hóp in assorted baskets and strainers; Cầu in winnowing trays and large and small baskets. Bao La villagers also make handicrafts under the organisation of the Bao La Rattan and Bamboo Weaving Cooperative, which guarantees a market for them.",
      ), s.baoLa],
      [pair(
        "Cơ chế thị trường và cuộc sống hiện đại đã làm cho nghề đan lát truyền thống của làng Bao La dần mai một, nhưng cũng chính vì thế mà bây giờ ở làng lại xuất hiện nhiều sản phẩm mây tre đan mỹ nghệ mang dáng dấp hiện đại với các kiểu, loại bàn ghế bằng tre, kết bằng mây, giỏ xách, các kiểu lẵng hoa, các loại giá treo đèn trang trí... và một số mặt hàng phục vụ du lịch. Theo thời gian, truyền thống nghề đan lát của làng cũng phải thay đổi theo, nhưng cái thay đổi này bắt nguồn từ lòng yêu nghề, gắn bó với nghề làm động lực chính để gắn kết những bàn tay và khối óc của cả làng trong quá trình tìm ra một hướng đi mới cho sản phẩm đan lát Bao La.",
        "Market forces and modern life have caused Bao La’s traditional weaving to decline gradually. Yet for that very reason the village now produces many contemporary decorative bamboo and rattan goods: various bamboo tables and chairs bound with rattan, handbags, flower baskets, decorative lamp holders… and goods for tourism. Over time the village’s weaving tradition has had to change too. But love of the craft and attachment to it lie behind that change, inspiring the entire village to join hands and minds in finding a new direction for Bao La weaving.",
      ), s.baoLa],
    ],
    checks: [
      {
        label: pair("Nghề theo xóm", "Neighbourhood specialities"),
        explanation: pair("Xóm Chợ chuyên giần sàng, xóm Chùa chuyên đan rá.", "Xóm Chợ specialised in sieves and Xóm Chùa in strainers."),
        prompts: [
          [1, pair("Xóm nào chuyên đan giần sàng?", "Which neighbourhood specialised in sieves?")],
          [1, pair("Xóm nào chuyên đan rá?", "Which specialised in strainers?")],
        ],
        choices: [pair("Xóm Chợ", "Xóm Chợ"), pair("Xóm Chùa", "Xóm Chùa"), pair("Xóm Đông", "Xóm Đông"), pair("Xóm Cầu", "Xóm Cầu")],
      },
      {
        label: pair("Nơi đan thúng", "Basket makers"),
        explanation: pair("Cả xóm Đông và xóm Cầu đều đan thúng, mủng.", "Both Xóm Đông and Xóm Cầu made deep baskets."),
        prompts: [
          [1, pair("Xóm nào được giới thiệu chuyên đan thúng mủng ở đoạn đầu?", "Which neighbourhood is first named for deep baskets?")],
          [1, pair("Ngoài xóm Đông, nơi nào cũng đan thúng?", "Where else besides Xóm Đông were deep baskets woven?")],
        ],
        choices: [pair("Xóm Đông", "Xóm Đông"), pair("Xóm Cầu", "Xóm Cầu"), pair("Xóm Chợ", "Xóm Chợ"), pair("Xóm Chùa", "Xóm Chùa")],
      },
      {
        label: pair("Sản phẩm cũ và mới", "Old and new"),
        explanation: pair("Nia là vật rộng và phẳng. Giá treo đèn là một trong những mặt hàng trang trí về sau.", "Winnowing trays are broad and flat. Decorative lamp holders joined the range later."),
        prompts: [
          [1, pair("Vật nào rộng và phẳng ở xóm Cầu?", "What broad flat item was made in Xóm Cầu?")],
          [2, pair("Sản phẩm mới nào liên quan đến chiếu sáng?", "Which newer product is used for lighting?")],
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
        "Dệt Dèng là một loại hình sản xuất thủ công độc đáo của đồng bào dân tộc Tà Ôi, Pa Kô, Vân Kiều tại vùng cao A Lưới, thành phố Huế. Mỗi sản phẩm dệt Dèng có giá trị về nhiều mặt, vừa là vật dụng, bảo đảm nhu cầu sinh hoạt vừa là tác phẩm nghệ thuật, thể hiện nét đặc trưng độc đáo trong kho tàng văn hóa các dân tộc. Trải qua hàng trăm năm, nghề dệt Dèng được người dân địa phương gìn giữ và lưu truyền, dệt nên những tấm Dèng đa màu sắc, họa tiết hoa văn độc đáo.",
        "Dèng weaving is a distinctive handicraft of the Tà Ôi, Pa Kô and Vân Kiều people in the A Lưới highlands of Huế City. Each woven piece has many kinds of value, both as a practical object meeting everyday needs and as a work of art expressing the distinctive cultural wealth of these peoples. For centuries local people have preserved and passed down the craft, weaving colourful Dèng textiles with distinctive patterns.",
      ), s.aLuoi],
      [pair(
        "Với nghề dệt Dèng, vai trò người phụ nữ, người mẹ vô cùng quan trọng, bởi khi con gái lớn lên, ai cũng phải biết dệt những tấm Dèng truyền thống của dân tộc mình do chính người mẹ truyền lại. Đến tuổi lấy chồng, khi về nhà chồng, cô dâu phải mang theo những tấm Dèng làm của hồi môn, còn nhà trai mang trâu, bò đến cho nhà gái. Ngoài phục vụ cho nhu cầu của mình, cô dâu còn phải dệt được những tấm Dèng đẹp để tặng người trong gia đình nhà chồng. Điều này được coi là thước đo sự khéo léo, chăm chỉ, tận tâm.",
        "Women, especially mothers, play an extremely important role in Dèng weaving. As girls grow up, each must learn to weave her people’s traditional Dèng cloth, taught by her own mother. On marrying and moving to her husband’s home, a bride must take Dèng textiles as her dowry, while the groom’s family brings buffaloes and cattle to hers. Besides meeting her own needs, the bride must weave beautiful pieces as gifts for her husband’s family. This is considered a measure of skill, diligence and devotion.",
      ), s.aLuoi],
      [pair(
        "Nguyên liệu để tạo nên sản phẩm này là những cây bông được đồng bào trồng trên rẫy, qua nhiều công đoạn như phơi khô, tách lấy bông, bật bông, cán, vấn, xe, giăng, kéo thành sợi. Khi đã có sợi vải, người ta sẽ nhuộm màu bằng các loại lá, vỏ, củ, rễ cây khai thác từ núi rừng, gam màu chủ yếu là đen, đỏ và trắng. Sau đó phơi khô rồi cuộn lại thành búp để dệt. Khi dệt xong, trên nền vải, người phụ nữ khéo léo điểm những hạt cườm, quả rừng... thành hoa văn vừa đẹp mắt vừa chứa đựng những biểu tượng về đời sống cộng đồng. Hoa văn trang trí của người Tà Ôi được chia theo 3 chủ đề (động, thực vật, thiên nhiên và đồ vật), chủ yếu được tạo nên từ những hạt cườm gắn trên mặt Dèng. Đây chính là điểm khác biệt so với sản phẩm dệt thổ cẩm ở các khu vực khác.",
        "The raw material is cotton grown in upland fields. It goes through many stages including drying, separating the cotton, fluffing, rolling, winding, twisting, stretching and drawing into thread. The threads are dyed with leaves, bark, tubers and roots gathered from mountain forests, the main colours being black, red and white. They are then dried and wound into bundles for weaving. On the finished cloth women skilfully arrange beads, forest fruits and other materials into attractive patterns bearing symbols of community life. Tà Ôi decorative motifs fall into three themes (animals and plants, nature, and objects) and are made mainly from beads attached to the Dèng surface. This distinguishes the cloth from brocade woven elsewhere.",
      ), s.aLuoi],
    ],
    checks: [
      {
        label: pair("Sợi và cườm", "Yarn and beads"),
        explanation: pair("Bông được xe thành sợi, hạt cườm góp phần tạo hoa văn.", "Cotton is spun into yarn and beads help form patterns."),
        prompts: [
          [3, pair("Sợi truyền thống làm từ đâu?", "What is the traditional yarn made of?")],
          [3, pair("Vật nhỏ nào tạo hoa văn ngoài chỉ màu?", "What forms patterns alongside threads?")],
        ],
        choices: [pair("Bông", "Cotton"), pair("Hạt cườm", "Beads"), pair("Tơ tằm", "Silk"), pair("Vỏ sò", "Shells")],
      },
      {
        label: pair("Màu từ rừng", "Forest colours"),
        explanation: pair("Ở A Lưới, lá và rễ cây rừng là hai trong số các nguồn màu nhuộm.", "Leaves and roots are among the sources of dye in A Lưới."),
        prompts: [
          [1, pair("Vùng cao nào được giới thiệu?", "Which highland area is featured?")],
          [3, pair("Nguồn màu nhuộm trong rừng là gì?", "What supplies dyes in the forest?")],
        ],
        choices: [pair("A Lưới", "A Lưới"), pair("Lá và rễ cây", "Leaves and roots"), pair("Thuận An", "Thuận An"), pair("Đá cuội", "Pebbles")],
      },
      {
        label: pair("Truyền nghề", "Passing on the craft"),
        explanation: pair("Cuộn sợi khô thành búp để dệt là một bước trong nghề được truyền từ mẹ sang con gái.", "Winding dry yarn for the loom is one step in a craft passed from mothers to daughters."),
        prompts: [
          [3, pair("Trước khi đưa lên khung, sợi khô được xử lý thế nào?", "What happens to dry yarn before weaving?")],
          [2, pair("Kinh nghiệm dệt được lưu truyền thế nào trong bài?", "How are weaving skills passed on in this story?")],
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
        "* Địa điểm: Làng Nón Phú Cam ở Phường Thuận Hóa, Thành phố Huế",
        "Location: Phú Cam hat village is in Thuận Hóa ward, Huế City.",
      ), s.hat],
      [pair(
        "* Đặc điểm: Nón Huế, nón Phú Cam đã xinh ở dáng lại nhã ở màu, mỏng nhẹ như thấu quang, soi lên ánh sáng thấy rõ những hình về phong cảnh Huế kèm theo lời thơ được cài ở hai lớp lá.",
        "Characteristics: Huế hats, Phú Cam hats, are graceful in shape and elegant in colour, so thin and light they seem translucent. Held up to the light, they clearly reveal scenes of Huế accompanied by lines of poetry tucked between two layers of leaves.",
      ), s.hat],
      [pair(
        "Nón bài thơ là bộ phận của văn hóa Huế, nghề làm nón ở Huế không chỉ làm nghề thủ công thuần túy vật chất, mà chính là một hoạt động nghệ thuật vật chất.",
        "The poem hat is part of Huế culture. Hat-making in Huế is not merely a handicraft that produces material goods; it is itself a material art form.",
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
          [2, pair("Chữ và hình được cài ở đâu?", "Where are the words and images tucked?")],
          [2, pair("Vật liệu nào tạo hai lớp ấy?", "What material forms the two layers?")],
        ],
        choices: [pair("Giữa hai lớp lá", "Between the leaves"), pair("Lá", "Leaves"), pair("Trên quai nón", "On the strap"), pair("Lụa", "Silk")],
      },
      {
        label: pair("Đọc thơ", "Reading the poem"),
        explanation: pair("Khi nghiêng nón về phía sáng, ánh sáng xuyên qua lá mỏng giúp chữ hiện rõ.", "Tilting the hat towards the light lets it shine through the thin leaves and reveal the words."),
        prompts: [
          [2, pair("Đặc điểm nào giúp ánh sáng đi qua?", "What lets light pass through?")],
          [2, pair("Làm gì để dễ đọc thơ hơn?", "What helps reveal the poem?")],
        ],
        choices: [pair("Lá mỏng", "Thin leaves"), pair("Nghiêng nón về phía sáng", "Tilt towards the light"), pair("Vành dày", "Thick brim"), pair("Gấp nón lại", "Fold the hat")],
      },
    ],
  },
]);
