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
        "Môi trường diễn xướng của Ca Huế thường ở trong một không gian hẹp, số lượng người trình diễn và người nghe hạn chế, do tính chất của âm nhạc mang tính tâm tình, tự sự. Ca Huế có đặc điểm không trình diễn trước đám đông hoặc hát dưới ánh mặt trời. Số lượng người trình diễn cho một buổi Ca Huế có khoảng từ 8 đến 10 người, trong đó, số lượng nhạc công có từ 5 đến 6 người. Ca sĩ, nhạc công sẽ hoà đàn và hát các bài bản trong các nhạc mục của Ca Huế. Biên chế của dàn nhạc phải sử dụng đạt chuẩn 4 hoặc 5 nhạc cụ trong dàn ngũ tuyệt cổ điển, bao gồm: đàn nguyệt, đàn tỳ bà, đàn nhị, đàn tranh, đàn tam và tuỳ theo từng trường hợp có thể không có cây đàn tam và bổ sung thêm cây đàn bầu với đầy đủ biên chế của dàn ngũ tuyệt, hoặc có thể dùng dàn “tứ tuyệt” bao gồm các nhạc cụ: nguyệt, nhị, tỳ và đàn tranh hoặc đầy đủ hơn là dàn lục ngự: tam, tỳ, nhị, nguyệt, tranh, bầu.",
        "Ca Huế is usually performed in a small space with limited numbers of performers and listeners because of the intimate, narrative nature of the music. A characteristic of Ca Huế is that it is not performed before crowds or sung in sunlight. A performance involves about eight to ten people, including five or six instrumentalists. Singers and instrumentalists play and sing together from the Ca Huế repertoire. The ensemble must meet the standard of four or five instruments from the classical quintet: moon lute, pear-shaped lute, two-string fiddle, zither and three-string lute. Depending on the occasion, the three-string lute may be omitted and a monochord added to complete the quintet. Alternatively, a quartet of moon lute, fiddle, pear-shaped lute and zither may be used, or the fuller six-piece ensemble of three-string lute, pear-shaped lute, fiddle, moon lute, zither and monochord.",
      ), s.caHue],
      [pair(
        "- Biểu diễn truyền thống: người biểu diễn và người thưởng thức có mối quan hệ thâm tình, có quen biết nhau hoặc có nghe về tài nghệ biểu diễn của nhau, họ cùng ở trong một địa bàn hoặc đến từ các vùng miền khác nhau am hiểu về Ca Huế. Buổi biểu diễn được xen kẽ với các nhận xét, đánh giá, bình phẩm giống như một cuộc tọa đàm nhỏ về nghệ thuật Ca Huế.",
        "Traditional performance: performers and listeners have close ties, know each other or have heard of one another’s artistry. They may live in the same area or come from different regions and are knowledgeable about Ca Huế. Comments, assessments and critiques punctuate the performance, like a small discussion on the art of Ca Huế.",
      ), s.caHue],
      [pair(
        "Ca Huế cũng có yêu cầu cao về nhạc đệm, với 5 nhạc cụ trong dàn “ngũ tuyệt”, trong đó không có cây đàn tam mà thay vào bằng cây đàn bầu. Ngoài ra còn có song loan, một nhạc cụ gõ bằng gỗ do ca nương gõ nhịp hoặc do một nhạc công kẹp dưới bàn chân để điểm nhịp cho các bài ca. Nhạc công phải thuộc mọi bài bản của ca Huế từ điệu Bắc, điệu Nam, điệu Nam xuân, hơi dựng và sự thay đổi các hơi nhạc phong phú trong các bài bản Ca Huế. Tuỳ từng loại nhạc cụ mà nhạc công chơi các kỹ thuật như nhấn, rung khác nhau: nhấn nửa bậc, một bậc, bậc rưỡi, 2 đến 3 bậc; đến nhấn vuốt, nhấn mổ, nhấn nhảy, nhấn rung, nhấn lật ngón; các loại kỹ thuật như chầy, hưởng, vã, mổ, bấm, bịt, day, chớp, búng, phi, rãi… để sáng tạo trong khi đệm nhạc.",
        "Ca Huế also makes great demands on accompaniment, with five instruments in the quintet, the monochord taking the place of the three-string lute. There is also the song loan, a wooden percussion instrument tapped by the female singer or held under an instrumentalist’s foot to mark the beat of the songs. Musicians must know the entire Ca Huế repertoire by heart, from the Northern, Southern and Nam xuân modes to hơi dựng and the rich variations in musical character across the pieces. Depending on the instrument, musicians employ various pressing and vibrato techniques: pressing by half a step, a step, a step and a half, two to three steps; sliding, pecking, leaping, vibrating and turning the finger; techniques such as chầy, hưởng, vã, mổ, bấm, bịt, day, chớp, búng, phi and rãi… to be creative in their accompaniment.",
      ), s.caHue],
    ],
    checks: [
      {
        label: pair("Người giữ nhịp", "Keeping time"),
        explanation: pair("Song loan là nhạc cụ gõ bằng gỗ. Người chơi đàn hoặc người hát đều có thể giữ nhịp.", "The song loan is a wooden percussion instrument played by a musician or the singer."),
        prompts: [
          [3, pair("Nhạc cụ nào tạo tiếng gõ giữ nhịp?", "Which instrument keeps the beat?")],
          [3, pair("Ai có thể cầm song loan ngoài người chơi đàn?", "Who else may play the song loan?")],
        ],
        choices: [pair("Song loan", "Song loan"), pair("Người hát", "The singer"), pair("Sáo", "Flute"), pair("Người dẫn đoàn", "Tour guide")],
      },
      {
        label: pair("Không gian gần gũi", "An intimate setting"),
        explanation: pair("Trong không gian nhỏ của một buổi Ca Huế, tiếng gõ có thể đến từ song loan dưới chân nhạc công.", "In a small Ca Huế gathering, the tapping may come from a song loan beneath a musician’s foot."),
        prompts: [
          [3, pair("Nhạc cụ gỗ có thể nằm ở đâu?", "Where might the wooden instrument sit?")],
          [1, pair("Không gian nào phù hợp với cuộc gặp truyền thống?", "What setting suits a traditional gathering?")],
        ],
        choices: [pair("Dưới chân nhạc công", "Under the musician’s foot"), pair("Không gian nhỏ", "An intimate space"), pair("Trên mái nhà", "On a roof"), pair("Sân vận động", "A stadium")],
      },
      {
        label: pair("Cùng thưởng thức", "Sharing the music"),
        explanation: pair("Nhạc công sử dụng nhiều kỹ thuật đệm đàn. Buổi diễn truyền thống xen kẽ những lời bình phẩm.", "Players use varied accompaniment techniques. In traditional performances, listeners also discuss the music."),
        prompts: [
          [3, pair("Nhạc công dùng kỹ thuật nhấn, rung khi làm gì?", "When do musicians use pressing and vibrato?")],
          [2, pair("Giữa hai bài mọi người có thể làm gì?", "What might happen between pieces?")],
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
        "Dàn Đại nhạc là dàn nhạc quan trọng trong hệ thống nhạc lễ cung đình Huế, được diễn tấu dưới các trình thức quan trọng trong các buổi lễ, thường được dùng trong các lễ tế như: tế Nam Giao, tế miếu, Đại triều, v.v. Đây là dàn nhạc có âm lượng lớn, chủ yếu là dàn trống và kèn, kèm theo các nhạc cụ gõ và hơi khác như: bồng, não bạt (chũm chọe), mõ sừng trâu, trống cơm, kèn bầu, kèn lỡ và trong rất ít trường hợp là đàn nhị.",
        "Đại nhạc is an important ensemble in the ceremonial music of the Huế court. It plays during important parts of ceremonies and is often used for rites such as the Nam Giao sacrifice, temple rites and grand court audiences. This is a loud ensemble composed mainly of drums and wind instruments, accompanied by other percussion and wind instruments such as the bồng drum, cymbals, buffalo-horn block, rice drum, kèn bầu and kèn lỡ, and very occasionally the two-string fiddle.",
      ), s.nhaNhac],
      [pair(
        "So với Đại nhạc, dàn Tiểu nhạc có bài bản âm nhạc tương đối ổn định hơn và mang màu sắc trang nhã, vui tươi, thường được dùng trong các buổi yến tiệc của triều đình, trong các lễ đại khánh, dịp tết nguyên đán. Nhiều bài bản tiểu nhạc còn có lời ca. Nhạc khí của Tiểu nhạc bao gồm: trống bản, não bạt, mõ sừng trâu, phách tiền, tam âm la, trống chiến, sáo, đàn tam, nhị, tỳ bà và đàn nguyệt. Trong tất cả các bài bản trình diễn, người diễn viên phải hết sức tập trung để theo kịp và phối hợp nhịp nhàng với dàn nhạc và diễn viên khác tiến hành nghi lễ.",
        "Compared with Đại nhạc, Tiểu nhạc has a relatively more stable repertoire and an elegant, cheerful character. It is often used at court banquets, great celebrations and the Lunar New Year. Many Tiểu nhạc pieces also have lyrics. Its instruments include the trống bản, cymbals, buffalo-horn block, coin clappers, three gongs, battle drum, flute, three-string lute, fiddle, pear-shaped lute and moon lute. In every piece, performers must concentrate fully to keep up and coordinate smoothly with the orchestra and the other performers conducting the rite.",
      ), s.nhaNhac],
    ],
    checks: [
      {
        label: pair("Hai dàn nhạc", "Two ensembles"),
        explanation: pair("Đại nhạc thường dùng trong lễ tế, Tiểu nhạc thường góp mặt ở yến tiệc.", "Đại nhạc often accompanied ceremonies, while Tiểu nhạc featured at banquets."),
        prompts: [
          [1, pair("Dàn nào thường dùng ở lễ tế Nam Giao?", "Which ensemble often played at Nam Giao?")],
          [2, pair("Dàn nào thường góp mặt trong yến tiệc?", "Which ensemble often played at banquets?")],
        ],
        choices: [pair("Đại nhạc", "Đại nhạc"), pair("Tiểu nhạc", "Tiểu nhạc"), pair("Ban hợp xướng", "Choir"), pair("Tứ tấu dây", "String quartet")],
      },
      {
        label: pair("Dịp diễn", "Occasions"),
        explanation: pair("Lễ tế Nam Giao là một dịp diễn Đại nhạc, còn Tết Nguyên đán là dịp có thể nghe Tiểu nhạc.", "The Nam Giao ceremony featured Đại nhạc. Lunar New Year was an occasion for Tiểu nhạc."),
        prompts: [
          [1, pair("Địa điểm tế lễ nào được nhắc đến?", "Which ceremonial site is mentioned?")],
          [2, pair("Dịp đầu năm nào có Tiểu nhạc?", "Which new year celebration featured Tiểu nhạc?")],
        ],
        choices: [pair("Đàn Nam Giao", "Nam Giao altar"), pair("Tết Nguyên đán", "Lunar New Year"), pair("Đàn Xã Tắc", "Xã Tắc altar"), pair("Tết Trung thu", "Mid-Autumn Festival")],
      },
      {
        label: pair("Hòa âm", "Instrument combinations"),
        explanation: pair("Cả hai dàn đều có trống. Trong Tiểu nhạc, sáo hòa cùng các nhạc cụ dây như đàn nguyệt.", "Both ensembles use drums. In Tiểu nhạc the flute joins strings such as the moon lute."),
        prompts: [
          [1, pair("Nhạc cụ nào có ở cả hai dàn?", "What do both ensembles share?")],
          [2, pair("Nhạc cụ hơi nào hòa với đàn nguyệt trong bài?", "Which wind instrument joins the moon lute?")],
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
        "Hò giã gạo là một hình thức sinh hoạt dân ca phổ rất biến ở nông thôn Thừa Thiên Huế. Không những chỉ được diễn xướng ở miền quê mà ngay tại Thành phố Huế trước đây người ta cũng thường tổ chức những cuộc hò giải thưởng với sự tham gia của nhiều nghệ nhân và đông đảo công chúng. Trường Ba Tuần, rạp hát nổi tiếng ở Huế đầu thế kỷ XX (nay là địa điểm của Đặng Ngọc Từ Đường) là một trong những nơi thường diễn ra những cuộc thi hò giã gạo lý thú nay vẫn còn trong ký ức của các bậc cao niên.",
        "Rice-pounding songs are a very common form of folk singing in rural Thừa Thiên Huế. They were performed not only in the countryside. Even in the city of Huế, singing competitions with prizes once regularly attracted many skilled singers and large audiences. Trường Ba Tuần, a celebrated theatre in early twentieth-century Huế (now the site of Đặng Ngọc ancestral hall), was one of the places where exciting rice-pounding song contests were often held, still remembered by older people.",
      ), s.hoGao],
      [pair(
        "Như thế, mở đầu là một làn điệu dân ca nhằm phục vụ một sinh hoạt lao động nhất định (giã gạo) điệu hò đã dần thoát ly mục đích ban đầu của nó để trở thành một hình thức sinh hoạt văn nghệ thuần túy. Nhiều lúc ở quê, đến lúc giã hết gạo mà vẫn còn mê hò, người ta bỏ trấu vào cối giã, cốt có tiếng chày để làm nhịp.",
        "Thus a folk tune originally serving a particular task, pounding rice, gradually broke free of its original purpose to become an artistic activity in its own right. Often in the countryside, when people had finished pounding the rice but were still engrossed in singing, they put husks into the mortar and pounded them just for the sound of the pestles to keep time.",
      ), s.hoGao],
      [pair(
        "Đây là loại hình dân ca được trình bày với bối cảnh công chúng đông đảo, có tiết tấu sôi nổi, cuốn hút, rất hấp dẫn với người diễn cũng như người nghe. Trên một sân gạch rộng, quanh vài ba cây cối gạo, những nghệ nhân (có thể trực tiếp cầm chày giã gạo hoặc không) hò theo nhịp chày. Phần họ hò gọi là phần “xướng”, ví dụ:",
        "This form of folk singing is performed before a large audience, with a lively, compelling rhythm that greatly appeals to singers and listeners alike. In a wide brick courtyard, around several rice mortars, the skilled singers, who may or may not wield the pestles themselves, sing to the rhythm of pounding. Their part is called the “xướng”, for example:",
      ), s.hoGao],
      [pair(
        "Công chúng xung quanh hò theo, phần hò theo gọi là hò “xô”.",
        "The surrounding audience sings along. Their part is called the “xô”.",
      ), s.hoGao],
      [pair(
        "Sức hút của hò giã gạo, một phần lớn đến từ sự gắn bó, giao lưu giữa người hò và người nghe, hay nói cho đúng, toàn thể những ai tham gia cuộc hò đều là người diễn xướng.",
        "Much of the appeal of rice-pounding songs comes from the bond and exchange between singers and listeners. More precisely, everyone taking part in the singing is a performer.",
      ), s.hoGao],
    ],
    checks: [
      {
        label: pair("Lời hò", "Call and response"),
        explanation: pair("Xướng là phần nghệ nhân hò, xô là phần công chúng hò theo.", "Xướng is the performers’ call and xô is the audience response."),
        prompts: [
          [3, pair("Phần hát dẫn gọi là gì?", "What is the lead call called?")],
          [4, pair("Phần đáp của đám đông gọi là gì?", "What is the group response called?")],
        ],
        choices: [pair("Xướng", "Xướng"), pair("Xô", "Xô"), pair("Ru", "Ru"), pair("Vè", "Vè")],
      },
      {
        label: pair("Quanh cối", "Around the mortar"),
        explanation: pair("Người hò đứng quanh cối, có khi giã trấu thay gạo để giữ nhịp.", "Singers gathered around the mortar, sometimes pounding husks instead of rice for rhythm."),
        prompts: [
          [2, pair("Người ta cho gì vào cối khi hết gạo?", "What goes into the mortar once the rice is gone?")],
          [3, pair("Mọi người đứng quanh vật gì để hò đáp?", "What do the singers gather around?")],
        ],
        choices: [pair("Trấu", "Rice husks"), pair("Cối", "Mortar"), pair("Cát", "Sand"), pair("Trống", "Drum")],
      },
      {
        label: pair("Nhịp chày và người nghe", "The beat and the audience"),
        explanation: pair("Tiếng chày giữ nhịp. Người hò và người nghe cùng tham gia diễn xướng.", "The pestles keep time. Singers and listeners perform together."),
        prompts: [
          [2, pair("Vì sao vẫn giã khi hết gạo?", "Why keep pounding after the rice is done?")],
          [5, pair("Điều gì tạo nên phần lớn sức hút của cuộc hò?", "What accounts for much of the singing’s appeal?")],
        ],
        choices: [pair("Giữ nhịp", "Keeping time"), pair("Giao lưu giữa người hò và người nghe", "Exchange between singers and listeners"), pair("Báo hết giờ", "Signalling the end"), pair("Đếm người", "Counting people")],
      },
    ],
  },
  {
    slug: "ao-dai",
    name: pair("Áo dài Huế", "Huế áo dài"),
    summary: pair("Quyết định ghi danh tri thức may, mặc áo dài Huế", "The heritage listing for making and wearing the Huế áo dài"),
    paragraphs: [
      [pair(
        "QUYẾT ĐỊNH Về việc công bố Danh mục di sản văn hóa phi vật thể quốc gia",
        "Decision on announcing the National List of Intangible Cultural Heritage",
      ), s.aoDai],
      [pair(
        "Theo đề nghị của Chủ tịch Ủy ban nhân dân tỉnh Thừa Thiên Huế và đề nghị của Cục trưởng Cục Di sản văn hóa.",
        "At the request of the Chair of the People’s Committee of Thừa Thiên Huế Province and the Director of the Department of Cultural Heritage.",
      ), s.aoDai],
      [pair(
        "QUYẾT ĐỊNH: Điều 1. Đưa vào Danh mục di sản văn hóa phi vật thể quốc gia: Tri thức dân gian TRI THỨC MAY, MẶC ÁO DÀI HUẾ Thành phố Huế, tỉnh Thừa Thiên Huế",
        "It is hereby decided: Article 1. The following is entered on the National List of Intangible Cultural Heritage: Folk knowledge. KNOWLEDGE OF MAKING AND WEARING THE HUẾ ÁO DÀI. Huế City, Thừa Thiên Huế Province.",
      ), s.aoDai],
      [pair(
        "Điều 2. Chủ tịch Ủy ban nhân dân các cấp nơi có di sản văn hóa phi vật thể được đưa vào Danh mục tại Điều 1 Quyết định này, trong phạm vi nhiệm vụ và quyền hạn của mình, thực hiện việc quản lý nhà nước theo quy định của pháp luật về di sản văn hóa.",
        "Article 2. Chairs of People’s Committees at all levels in localities where the intangible cultural heritage listed in Article 1 of this Decision is found shall, within their duties and powers, carry out state administration in accordance with cultural heritage law.",
      ), s.aoDai],
      [pair(
        "Điều 3. Quyết định này có hiệu lực thi hành kể từ ngày ký.",
        "Article 3. This Decision takes effect on the date of signing.",
      ), s.aoDai],
      [pair(
        "Điều 4. Chánh Văn phòng Bộ, Cục trưởng Cục Di sản văn hóa, Chủ tịch Ủy ban nhân dân tỉnh Thừa Thiên Huế, Giám đốc Sở Văn hóa và Thể thao tỉnh Thừa Thiên Huế, thủ trưởng các cơ quan, đơn vị và cá nhân có liên quan tới di sản văn hóa phi vật thể được đưa vào Danh mục chịu trách nhiệm thi hành Quyết định này./.",
        "Article 4. The Chief of the Ministry Office, the Director of the Department of Cultural Heritage, the Chair of the People’s Committee of Thừa Thiên Huế Province, the Director of the Department of Culture and Sports of Thừa Thiên Huế Province, heads of relevant agencies and units and individuals connected with the listed intangible cultural heritage are responsible for implementing this Decision.",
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
        label: pair("Địa danh trong quyết định", "Places in the decision"),
        explanation: pair("Điều 1 ghi Thành phố Huế, tỉnh Thừa Thiên Huế.", "Article 1 names Huế City, Thừa Thiên Huế Province."),
        prompts: [
          [3, pair("Điều 1 ghi tên thành phố nào?", "Which city does Article 1 name?")],
          [3, pair("Điều 1 ghi tên tỉnh nào?", "Which province does Article 1 name?")],
        ],
        choices: [pair("Huế", "Huế"), pair("Thừa Thiên Huế", "Thừa Thiên Huế"), pair("Hội An", "Hội An"), pair("Quảng Nam", "Quảng Nam")],
      },
      {
        label: pair("Thi hành", "Implementation"),
        explanation: pair("Điều 2 giao việc quản lý cho chủ tịch ủy ban các cấp tại nơi có di sản. Quyết định có hiệu lực từ ngày ký.", "Article 2 assigns administration to local committee chairs. The decision takes effect upon signing."),
        prompts: [
          [4, pair("Theo Điều 2, ai thực hiện việc quản lý nhà nước?", "Who carries out state administration under Article 2?")],
          [5, pair("Quyết định có hiệu lực từ khi nào?", "When does the decision take effect?")],
        ],
        choices: [pair("Chủ tịch Ủy ban nhân dân các cấp", "Chairs of People’s Committees at all levels"), pair("Ngày ký", "Date of signing"), pair("Hội thợ may", "Tailors’ association"), pair("Đầu năm sau", "Start of the next year")],
      },
    ],
  },
  {
    slug: "cau-ngu",
    name: pair("Lễ hội cầu ngư", "Fishing festival"),
    summary: pair("Khi chuyện đi biển vào ngày hội", "A fishing trip on festival day"),
    paragraphs: [
      [pair(
        "- Tên : Lễ hội cầu Ngư ở Thị trấn Thuận An",
        "Name: Fishing festival in Thuận An township",
      ), s.thuanAn],
      [pair(
        "- Địa điểm tổ chức : Thị trấn Thuận An, huyện Phú Vang",
        "Venue: Thuận An township, Phú Vang district",
      ), s.thuanAn],
      [pair(
        "- Đối tượng được tưởng niệm : Cầu mưa thuận gió hòa, được mùa tôm cá",
        "Object of commemoration: Prayers for favourable weather and a plentiful catch of shrimp and fish",
      ), s.thuanAn],
      [pair(
        "- Nội dung : Lễ tế theo nghi thức cổ truyền. Trò chơi dân gian đánh bắt cá, đua thuyền, múa hoa đăng, văn nghệ",
        "Programme: Traditional ceremonial offerings. Folk fishing games, boat races, lantern dances and artistic performances",
      ), s.thuanAn],
      [pair(
        "- Tên : Lễ hội cầu ngư",
        "Name: Fishing festival",
      ), s.thaiDuongHa],
      [pair(
        "- Địa điểm tổ chức : Đình làng Thai Dương Hạ",
        "Venue: Thai Dương Hạ village communal house",
      ), s.thaiDuongHa],
      [pair(
        "- Đối tượng được tưởng niệm : Thần ngư",
        "Object of commemoration: The fish deity",
      ), s.thaiDuongHa],
      [pair(
        "- Nội dung : Nghi thức cổ truyền. Đua ghe. Làm trò đánh cá giả",
        "Programme: Traditional rites. Boat racing. Mock fishing.",
      ), s.thaiDuongHa],
    ],
    checks: [
      {
        label: pair("Ngày hội", "Festival activities"),
        explanation: pair("Đua ghe là dịp tranh tài, còn trò đánh cá diễn lại công việc của ngư dân.", "Boat racing is competitive, while the fishing performance recreates everyday work."),
        prompts: [
          [8, pair("Hoạt động nào là cuộc tranh tài?", "Which activity is a competition?")],
          [8, pair("Hoạt động nào diễn lại công việc ngư dân?", "Which activity re-enacts the fishers’ work?")],
        ],
        choices: [pair("Đua ghe", "Boat racing"), pair("Trò đánh cá", "Mock fishing"), pair("Đấu vật", "Wrestling"), pair("Dệt lưới", "Net weaving")],
      },
      {
        label: pair("Vùng biển", "The coast"),
        explanation: pair("Một mục ghi thị trấn Thuận An, mục kia ghi đình làng Thai Dương Hạ.", "One entry gives Thuận An township, the other Thai Dương Hạ communal house."),
        prompts: [
          [2, pair("Thị trấn nào được nêu trong mục địa điểm tổ chức?", "Which township is named as a venue?")],
          [6, pair("Làng nào có trò đánh cá trong bài?", "Which village stages the fishing scene?")],
        ],
        choices: [pair("Thuận An", "Thuận An"), pair("Thai Dương Hạ", "Thai Dương Hạ"), pair("Phước Tích", "Phước Tích"), pair("Thanh Tiên", "Thanh Tiên")],
      },
      {
        label: pair("Lời cầu", "Hopes for the season"),
        explanation: pair("Người dân mong mưa thuận gió hòa và những chuyến đi biển được nhiều tôm cá.", "The community hopes for favourable weather and plentiful catches of shrimp and fish."),
        prompts: [
          [3, pair("Người dân mong thời tiết thế nào?", "What weather do families hope for?")],
          [3, pair("Ngư dân cầu mong điều gì khi đánh bắt?", "What do fishers hope to bring home?")],
        ],
        choices: [pair("Mưa thuận gió hòa", "Favourable weather"), pair("Tôm cá bội thu", "Plentiful catches"), pair("Gió lớn quanh năm", "Strong winds all year"), pair("Thuyền đua mới", "New racing boats")],
      },
    ],
  },
  {
    slug: "trong-lung-tung",
    name: pair("Trống lung tung và con ve ve", "A drum and a toy cicada"),
    summary: pair("Mệ Hường nhớ những mùa Trung thu làm đồ chơi.", "Mệ Hường remembers making toys for Mid-Autumn."),
    paragraphs: [
      [pair(
        "Hình ảnh “Mệ Chiều” cầm bao hàng bán trống lung tung và con ve ve chắc hẳn không còn xa lạ nếu các bạn đi ngang qua cầu Trường Tiền mỗi ngày,",
        "The sight of “Mệ Chiều” carrying a bag of trống lung tung drums and ve ve cicadas for sale is surely familiar if you pass Trường Tiền Bridge every day,",
      ), s.H],
      [pair(
        "Tên thật của Mệ là Trương Thị Hường, năm nay đã ngoài 74 tuổi. Suốt 50 năm qua, một mình Mệ vẫn thường ngày bán mặt hàng xưa cũ nhưng nó đã là nguồn thu nhập chính trong gia đình từ trước đến giờ. Ít ai có thể nhớ được rằng, món đồ chơi ấy ra đời từ bao giờ và có ý nghĩa ra sao, tuy nhiên có một điều không thể chối bỏ được đó là tính thủ công, tính thẩm mỹ và đâu đó nét văn hóa địa phương hiện lên rất rõ nét. Mệ chia sẻ :“Trống lung tung và con ve ve là nghề có từ 100 năm trước cứ thế mà nối truyền từ đời này sang đời khác mà chỉ có ở Huế còn lưu giữ những món đồ kỉ niệm thời ấu thơ như vậy. Gia đình tôi là nhà duy nhất làm trống trên vùng đất này\"",
        "Her real name is Trương Thị Hường and this year she is over 74. For 50 years she has sold these old-fashioned goods alone every day, and they have always been the family’s main income. Few can remember when those toys first appeared or what they meant, but there is no denying the craftsmanship, the beauty and the distinct touches of local culture. She shares: “Making trống lung tung and ve ve goes back 100 years, passed down from generation to generation. Only in Huế have these childhood keepsakes survived like this. Mine is the only family making these drums here.”",
      ), s.H],
      [pair(
        "Cứ mỗi độ trung thu về là các em thiếu nhi lại mua những con ve ve, trống lung tung để vui chơi, quay tay thật thích thú, làm cho không khí trung thu thêm phần mới lạ hơn. Mệ nhớ lại : \"Khi trước bán được lắm, mỗi lần đến độ trung thu là làm không kịp mà bán đấy con ạ. Bây giờ đồ chơi con nít nhiều và hiện đại ít ai còn biết về trống lung tung và còn về vẻ này nữa rồi. Tuy nhiên, ngày nay con nít ít ai sử dụng trống dân gian nữa rồi, bởi các vật dụng đồ chơi hiện đại dần được thay thế. Con nít ít chơi đồ trống lung tung và con ve nữa\". Hơn 74 tuổi, Mệ vẫn làm bán, mệ muốn giữ lại cái nghề tổ truyền của gia đình và nuôi sống nghề trên chính đôi bàn tay mình.",
        "Every Mid-Autumn Festival children would buy ve ve and trống lung tung to play with, delighting in spinning them by hand and bringing something fresh to the festivities. She remembers: “They used to sell so well. Every Mid-Autumn Festival we couldn’t make them fast enough, dear. Now children have so many modern toys that few know these drums and cicadas any more. Children hardly use traditional drums now because modern toys have gradually taken their place. They rarely play with trống lung tung or ve ve.” At over 74, she still makes and sells them. She wants to preserve her family’s inherited craft and sustain it with her own hands.",
      ), s.H],
    ],
    checks: [
      {
        label: pair("Người làm nghề", "The maker"),
        explanation: pair("Trương Thị Hường còn được gọi thân mật là mệ Chiều.", "Trương Thị Hường is also affectionately called Mệ Chiều."),
        prompts: [
          [2, pair("Tên thật của người kể chuyện làm đồ chơi là gì?", "What is the maker’s full name?")],
          [1, pair("Mọi người còn gọi mệ bằng tên thân thương nào?", "Which affectionate name is also used for the maker?")],
        ],
        choices: [
          pair("Trương Thị Hường", "Trương Thị Hường"),
          pair("Mệ Chiều", "Mệ Chiều"),
          pair("Mệ Lan", "Mệ Lan"),
          pair("Mệ Xuân", "Mệ Xuân"),
        ],
      },
      {
        label: pair("Đồ chơi trong gia đình", "Family toys"),
        explanation: pair("Gia đình mệ truyền nghề làm trống lung tung và con ve ve qua nhiều thế hệ.", "Her family passed down the craft of making a drum and a toy cicada."),
        prompts: [
          [2, pair("Chiếc trống của gia đình mệ có tên gì?", "What is the family’s drum called?")],
          [2, pair("Món đồ chơi nào được nhắc cùng chiếc trống?", "Which toy is paired with the drum?")],
        ],
        choices: [
          pair("Trống lung tung", "Trống lung tung"),
          pair("Con ve ve", "Con ve ve"),
          pair("Đèn ông sao", "Star lantern"),
          pair("Diều giấy", "Paper kite"),
        ],
      },
      {
        label: pair("Ký ức Trung thu", "Mid-Autumn memories"),
        explanation: pair("Mệ từng làm không kịp bán, rồi thấy ít trẻ biết hai món ấy hơn.", "She once struggled to keep up with sales, then saw fewer children recognise the toys."),
        prompts: [
          [3, pair("Mệ nhớ gì về việc bán đồ chơi những mùa Trung thu trước?", "What does she remember about Mid-Autumn sales in the past?")],
          [3, pair("Mệ nhận thấy thay đổi gì khi trò chơi trẻ em thay đổi?", "What did she notice as children’s games changed?")],
        ],
        choices: [
          pair("Làm không kịp bán", "She could barely keep up with demand"),
          pair("Ít trẻ biết hai món ấy hơn", "Fewer children knew the toys"),
          pair("Chỉ bán vào dịp Tết", "She sold only at Tết"),
          pair("Mọi lớp đều làm trống", "Every class made drums"),
        ],
      },
    ],
  },
]);
