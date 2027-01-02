import { pair } from "../story";
import { sources as s } from "./sources";
import { collection } from "./story";

export const food = collection("food", pair("Ẩm thực Huế", "Huế Cuisine"), [
  {
    slug: "tra-sen",
    name: pair("Trà sen Huế", "Lotus tea"),
    summary: pair("Đêm trong một bông sen", "A night inside a lotus flower"),
    paragraphs: [
      [pair(
        "Quy trình 1: Sản xuất trà ướp hoa sen tươi tại hồ trồng sen. Quy trình này gồm năm bước.",
        "Process 1: Making tea scented with fresh lotus flowers at the lotus pond. This process consists of five steps.",
      ), s.lotus],
      [pair(
        "Bước 1: Chuẩn bị nguyên liệu gồm trà xanh và và hoa sen tươi. Trà xanh nguyên liệu là các loại trà ngon như trà Thái Nguyên thượng hạng, là loại trà thuần mộc, không sử dụng chất bảo quản và hương liệu. Hoa sen ở thời điểm nồng hương (được gọi là sen hàm tiếu – mới chúm chím hé nở), đúng vụ (tháng Tư đến tháng Bảy âm lịch) có được độ hương tốt nhất.",
        "Step 1: Prepare green tea and fresh lotus flowers. The green tea should be of good quality, such as premium Thái Nguyên tea, pure and free of preservatives and flavourings. Lotus flowers offer the best fragrance when most strongly scented, at the stage called sen hàm tiếu, just beginning to open, in season from the fourth to the seventh lunar month.",
      ), s.lotus],
      [pair(
        "Bước 2: Vào buổi chiều muộn (năm đến sáu giờ chiều), chọn hoa sen và tách nhẹ các cánh hoa cho đến khi thấy nhị của hoa.",
        "Step 2: In the late afternoon, between five and six, select lotus flowers and gently separate the petals until the stamens are visible.",
      ), s.lotus],
      [pair(
        "Bước 3: Cho từ từ trà xanh khô vào trong hoa sen (khoảng 15–20 g mỗi bông), cho lần lượt từng nhúm nhỏ, cẩn thận không làm gãy cánh hoa.",
        "Step 3: Slowly place dry green tea inside the lotus flower, about 15–20 g per bloom, one small pinch at a time, taking care not to break the petals.",
      ), s.lotus],
      [pair(
        "Bước 4: Vuốt nhẹ hoa sen lại giống nụ sen ban đầu, buộc lá sen vào đầu các cánh sen nhằm không cho côn trùng hay sương thấm vào trong trà và cũng giúp trà có thể ngấm toàn bộ hương sen.",
        "Step 4: Gently smooth the flower back into its original bud shape and tie a lotus leaf over the tips of the petals to keep insects and dew out of the tea and help it absorb the full fragrance of the lotus.",
      ), s.lotus],
      [pair(
        "Bước 5: Sau khoảng 12 giờ (buổi sáng sớm, 5–6 giờ sáng) hái hoa về. Hoa có thể dùng ngay hoặc bảo quản tủ đông dùng dần.",
        "Step 5: After about 12 hours, early the next morning between five and six, pick the flowers. They can be used immediately or kept in the freezer for later.",
      ), s.lotus],
      [pair(
        "Sản xuất trà ướp gạo sen (còn gọi là trà sen ướp hương)",
        "Making tea scented with lotus anthers (also called fragrance-infused lotus tea)",
      ), s.lotus],
      [pair(
        "Bước 1: Nguyên liệu gồm trà xanh khô và hoa sen. Hoa sen được hái vào buổi sáng sớm (5–7 giờ sáng), lúc hoa vừa hé nở. Trà xanh được chọn là trà Thái Nguyên hay trà San Tuyết cổ thụ.",
        "Step 1: The ingredients are dry green tea and lotus flowers. The flowers are picked early in the morning, from five to seven, just as they open. The green tea selected is Thái Nguyên tea or tea from ancient San Tuyết trees.",
      ), s.lotus],
      [pair(
        "Bước 2: Tách gạo sen từ các hoa sen đã được thu hái. Gạo sen được xem là bộ phận có hương thơm nhất, tinh túy nhất của cây sen. Nếu muốn sản xuất thành 1 kg sản phẩm trà thì cần 1200–1400 bông đối với sen Tây Hồ, 1500–2000 bông đối với sen Huế. Sở dĩ sen Huế cần số lượng nhiều như vậy là do bông sen Huế nhỏ hơn và ít gạo hơn sen Tây Hồ.",
        "Step 2: Separate the lotus anthers from the harvested flowers. These are considered the most fragrant part and the essence of the lotus plant. Making 1 kg of tea requires 1,200–1,400 Tây Hồ lotus flowers or 1,500–2,000 Huế lotus flowers. So many Huế flowers are needed because they are smaller and have fewer anthers than Tây Hồ flowers.",
      ), s.lotus],
      [pair(
        "Bước 3: Ủ trà xanh cùng cùng với gạo sen. Ướp lần lượt một lớp trà, một lớp gạo, rồi bọc lại; khoảng ba giờ một lần mở ra để trà thông hương. Công đoạn ủ trà này rất quan trọng vì nó sẽ quyết định mùi vị của trà.",
        "Step 3: Infuse the green tea with lotus anthers. Alternate layers of tea and anthers, then wrap them up. Unwrap every three hours or so to air the tea. This infusion stage is very important because it determines the flavour of the tea.",
      ), s.lotus],
    ],
    checks: [
      {
        label: pair("Một đêm trên hồ", "Overnight on the pond"),
        explanation: pair("Người làm trà chọn hoa chiều muộn, để trà ngấm hương qua đêm rồi hái lúc sáng sớm.", "Flowers are chosen late in the afternoon and picked at first light after the tea takes on their scent overnight."),
        prompts: [
          [3, pair("Khi nào người làm trà ra hồ chọn hoa?", "When do makers select flowers at the pond?")],
          [6, pair("Sau khi ướp trên hồ, khi nào họ hái hoa?", "When do they pick the flowers after scenting tea on the pond?")],
        ],
        choices: [pair("Chiều muộn", "Late afternoon"), pair("Sáng sớm", "Early morning"), pair("Giữa trưa", "Noon"), pair("Nửa đêm", "Midnight")],
      },
      {
        label: pair("Gói trà trong hoa", "Tea inside the flower"),
        explanation: pair("Trà nằm giữa bông, còn lá sen bọc phía trên để ngăn sương.", "The tea sits inside the flower. A leaf over the top keeps the dew out."),
        prompts: [
          [4, pair("Trà khô được đặt ở đâu?", "Where does the dry tea go?")],
          [5, pair("Lá sen được bọc ở đâu để ngăn sương?", "Where is the leaf wrapped to keep dew out?")],
        ],
        choices: [pair("Giữa bông hoa", "Inside the flower"), pair("Phía trên bông hoa", "Over the top of the flower"), pair("Dưới mặt nước", "Under water"), pair("Quanh cuống", "Around the stem")],
      },
      {
        label: pair("Ướp từng lớp", "Scenting in layers"),
        explanation: pair("Người thợ tách gạo sen thơm từ hoa, rồi xếp xen kẽ với trà.", "The fragrant gạo sen is separated from the blossoms and layered with tea."),
        prompts: [
          [10, pair("Phần thơm nào xếp xen với trà?", "Which fragrant part is layered with tea?")],
          [9, pair("Gạo sen được tách từ đâu?", "Where does gạo sen come from?")],
        ],
        choices: [pair("Gạo sen", "Gạo sen"), pair("Hoa sen", "Lotus blossoms"), pair("Hạt sen", "Lotus seeds"), pair("Củ sen", "Lotus roots")],
      },
    ],
  },
  {
    slug: "bun-bo",
    name: pair("Bún bò Huế", "Bún bò Huế"),
    summary: pair("Bún nước, bún khô và bún trộn", "Noodle soups, dry noodles and mixed noodles"),
    paragraphs: [
      [pair(
        "Bún Huế thường được biết đến với tên gọi phổ biến là “bún bò Huế” hoặc “bún bò giò heo”. Thật ra, bún Huế rất đa dạng, ngoài các món bún bò, bún giò heo, bún bò giò heo, còn có hàng chục loại bún dưới các dạng bún nước, bún khô, bún trộn, nhưng đa dạng nhất vẫn là các loại bún nước",
        "Huế noodles are commonly known as bún bò Huế or bún bò giò heo. In fact Huế has a great variety of noodles. Besides beef noodles, pork knuckle noodles and noodles with both beef and pork knuckle, there are dozens of noodle soups, dry noodles and mixed noodles, with the greatest variety among the soups.",
      ), s.bun],
      [pair(
        "Bún nước là dạng bún được dùng phổ biến nhất, nồi nước bún được nấu với xương, giò heo, thịt heo, thịt bò, ăn kèm với bún bột gạo. Nồi nước dùng là một tổng hợp, đúng ra là một phức hợp, gồm xương, giò heo, móng heo, sườn heo, thịt heo nạc, bắp bò, gân bò, thịt bò, và các loại chả heo, chả cua, huyết heo đông (mềm, cứng)…với phụ gia là sả già và các loại gia vị tiêu, hành, ruốc, muối, nước mắm… Tùy sở thích của người ăn, người nấu có thể tạo ra các tô bún giò heo, bún giò khoanh, bún giò nạc, bún bò giò heo, bún ngoéo (móng heo), bún bò bắp, bún gân, bún chả heo, bún chả cua, bún cua huyết, bún “lộn xộn”… Đôi khi còn cho thêm thịt bò thái mỏng nhúng sơ qua nước dùng để có tô bún bò tái. Bún còn ăn kèm với rau sống, tùy khẩu vị từng người để bỏ thêm hành cây, múc thêm nước màu cay nhiều hay ít.",
        "Noodle soup is the most popular form. The broth is cooked with bones, pork knuckle, pork and beef and served with rice noodles. The pot of broth is a combination, or rather a complex mixture, of bones, pork knuckles, trotters, ribs, lean pork, beef shank, beef tendon, beef, pork patties, crab cakes, set pig’s blood (soft or firm)… with mature lemongrass and seasonings including pepper, onion, shrimp paste, salt and fish sauce. According to the diner’s taste, the cook can make bowls with pork knuckle, rounds of knuckle, lean knuckle, beef and knuckle, trotters, beef shank, tendon, pork patties, crab cakes, crab and blood, or a bit of everything… Sometimes thin slices of beef are dipped briefly in the broth for a bowl of rare beef noodles. Raw greens accompany the noodles. Each person can add spring onions and as much or as little spicy coloured sauce as they like.",
      ), s.bun],
    ],
    checks: [
      {
        label: pair("Bún Huế", "Huế noodles"),
        explanation: pair("Trong ba dạng bún nước, khô và trộn, bún nước phổ biến nhất.", "Of the soup, dry and mixed varieties, soup is the most common."),
        prompts: [
          [2, pair("Dạng bún nào phổ biến nhất?", "Which form of noodles is the most popular?")],
          [1, pair("Ngoài bún nước và bún khô, bài viết kể dạng nào?", "Which form appears alongside noodle soups and dry noodles?")],
        ],
        choices: [pair("Bún nước", "Noodle soup"), pair("Bún trộn", "Mixed noodles"), pair("Bún chiên", "Fried noodles"), pair("Bún hấp", "Steamed noodles")],
      },
      {
        label: pair("Hương vị", "Broth seasonings"),
        explanation: pair("Sả tạo mùi thơm, còn ruốc là thứ mắm được dùng để nêm nước hầm.", "Lemongrass gives the broth its aroma and ruốc is the paste used to season it."),
        prompts: [
          [2, pair("Gia vị nào tạo mùi thơm được kể đầu tiên?", "Which aromatic ingredient is named first?")],
          [2, pair("Loại mắm nào góp vị cho nước dùng?", "Which paste flavours the broth?")],
        ],
        choices: [pair("Sả", "Lemongrass"), pair("Ruốc", "Shrimp paste"), pair("Gừng", "Ginger"), pair("Đậu tương", "Soybean paste")],
      },
      {
        label: pair("Tên món", "Names on the menu"),
        explanation: pair("Bún bò bắp dùng bắp bò. Với bún bò tái, thịt thái mỏng được nhúng sơ qua nước dùng.", "One bowl features shank. For rare beef noodles, thin slices are dipped briefly in broth."),
        prompts: [
          [2, pair("Phần bò nào có trong bún bò bắp?", "Which cut is used for bún bò bắp?")],
          [2, pair("Thịt bò thái mỏng được nhúng vào đâu để làm bún bò tái?", "What are thin beef slices dipped into for rare beef noodles?")],
        ],
        choices: [pair("Bắp bò", "Beef shank"), pair("Nước dùng", "Broth"), pair("Giò heo", "Pork knuckle"), pair("Nước chấm", "Dipping sauce")],
      },
    ],
  },
  {
    slug: "com-hen",
    name: pair("Cơm hến", "Cơm hến"),
    summary: pair("Một nóng, một nguội", "Hot broth, cool rice"),
    paragraphs: [
      [pair(
        "Người Việt Nam ăn cơm kiểu nào cũng là cơm nóng, chỉ có cơm hến nhất thiết phải là cơm nguội. Với người Huế hình như để bày tỏ quan điểm rằng chẳng có vật gì trên đời đáng bỏ đi nên mới bày ra món cá lẹp kẹp rau mưng.",
        "However the Vietnamese eat rice, it is always hot. Only for cơm hến must the rice be cold. As if to express their belief that nothing in this world deserves to be thrown away, the people of Huế seem to have devised the dish of little flat fish tucked into freshwater mangrove leaves.",
      ), s.comHen],
      [pair(
        "Cơm nguội với những con hến nhỏ lăn tăn làm sốt ruột người chế biến món ăn. Hến ở Huế, ngon nhất là hến Cồn. Hến là vị chủ của cơm hến, xào kèm theo bún tàu (miến), măng khô và thịt heo thái chỉ. Món thứ ba trong cơm hến là rau sống. Rau sống làm bằng thân chuối hoặc bắp chuối xắt mảnh như sợi tơ, trộn lẫn với môn bạc hà, khế và rau thơm thái nhỏ, có khi còn điểm thêm những cánh bông vạn thọ vàng, nhìn tươi mắt và có thêm mùi hương riêng. Nước luộc hến được múc ra từ chiếc nồi bung bốc khói nghi ngút bằng chiếc gáo làm bằng sọ dừa xinh xắn, cho vào đầy một cái tô đã có đủ cơm nguội, hến xào, rau sống và được gia thêm đủ vị đồ màu. Nước hến có giã thêm gừng, màu trắng đùng đục. Mê nhất là cái màu đùng đục ấy, ăn cơm hến mà chê nước đục là ... \"dại\", là chưa cảm nhận hết vị ngọt của nước hến.. Bộ đồ màu của cơm hến là nhiêu khê nhất thiên hạ gồm 10 vị: ớt tương, ớt màu, ruốc sống, bánh tráng nướng bóp vụn, muối rang, hạt đậu phộng rang mỡ giã hơi thô thô, mè rang, da heo rang giòn, tóp mỡ, vị tinh. O bán cơm hến múc bằng những cái gáo mù u nhỏ xíu thoăn thoắt như đang vẩy nước. Hương vị bát ngát suốt đời người của tô cơm hến là mùi ruốc thơm dậy lên tận óc và vị cay đến trào nước mắt. Người mê cơm hến vẫn chưa vừa lòng với vị cay sẵn có còn đòi thêm một trái ớt tươi để cắn kêu cái rốp. Nước mắt đầm đìa, mồ hôi ròng ròng nhỏ thế mà cứ xì xụp, xuýt xoa kêu ngon.",
        "Cold rice with tiny little clams that try the cook’s patience. In Huế the finest clams come from the islet. Clams give cơm hến its principal flavour, stir-fried with glass noodles, dried bamboo shoots and finely shredded pork. The third ingredient in cơm hến is raw salad. Banana stem or blossom is sliced as fine as silk and mixed with elephant ear stalks, star fruit and finely cut herbs, sometimes dotted with yellow marigold petals to delight the eye and lend a distinctive fragrance. With a pretty coconut-shell ladle, broth is scooped from a steaming pot to fill a bowl already holding cold rice, stir-fried clams, salad and all the seasonings. Pounded ginger goes into the milky, cloudy clam broth. That cloudiness is what I love best. To complain that the broth is cloudy when eating cơm hến is… “foolish”; you have yet to appreciate its full sweetness. The seasonings for cơm hến are the most elaborate in the world, ten in all: chilli paste, chilli colouring, raw shrimp paste, crumbled toasted rice paper, roasted salt, peanuts fried in fat and coarsely crushed, toasted sesame, crispy pork skin, crackling and flavour enhancer. The woman selling cơm hến scoops them up with tiny ladles made from tamanu shells, as swiftly as if she were sprinkling water. The expansive flavour of a bowl of cơm hến that stays with you all your life is the aroma of shrimp paste rising to your head and the heat that brings tears to your eyes. True devotees, still unsatisfied with the heat, ask for a fresh chilli to bite into with a crunch. Eyes streaming and sweat dripping, they keep slurping, gasping and exclaiming how delicious it is.",
      ), s.comHen],
    ],
    checks: [
      {
        label: pair("Nóng và nguội", "Hot and cool"),
        explanation: pair("Cơm được để nguội, còn nước luộc hến vẫn nóng khi chan vào tô.", "The rice has cooled by the time the steaming clam broth is added."),
        prompts: [
          [1, pair("Thành phần nào đã nguội?", "Which ingredient has cooled?")],
          [2, pair("Thành phần nào còn nóng?", "What is still steaming?")],
        ],
        choices: [pair("Cơm", "Rice"), pair("Nước hến", "Clam broth"), pair("Gừng", "Ginger"), pair("Miến", "Glass noodles")],
      },
      {
        label: pair("Hến xào", "Stir-fried clams"),
        explanation: pair("Miến là phần sợi xào với hến, măng khô và thịt heo thái chỉ.", "Glass noodles are stir-fried with clams, dried bamboo shoots and fine strips of pork."),
        prompts: [
          [2, pair("Loại sợi nào xào với hến?", "Which noodles are stir-fried with the clams?")],
          [2, pair("Loại măng nào dùng trong món xào?", "What kind of bamboo shoot is stir-fried?")],
        ],
        choices: [pair("Miến", "Glass noodles"), pair("Măng khô", "Dried bamboo shoots"), pair("Bún gạo", "Rice noodles"), pair("Măng tươi", "Fresh shoots")],
      },
      {
        label: pair("Độ giòn và mùi thơm", "Crunch and aroma"),
        explanation: pair("Bánh tráng nướng bóp vụn tạo độ giòn. Gừng giã nhỏ tạo hương cho nước hến.", "Broken rice crackers add crunch while crushed ginger scents the broth."),
        prompts: [
          [2, pair("Thứ gì được bóp vụn để tạo độ giòn?", "What is broken up for crunch?")],
          [2, pair("Thứ gì tạo hương trong nước hến?", "What scents the clam broth?")],
        ],
        choices: [pair("Bánh tráng nướng", "Toasted rice cracker"), pair("Gừng", "Ginger"), pair("Quế", "Cinnamon"), pair("Hoa hồi", "Star anise")],
      },
    ],
  },
  {
    slug: "banh-beo",
    name: pair("Bánh bèo", "Bánh bèo"),
    summary: pair("Ăn xong còn lại cả chồng chén", "A stack of empty bowls"),
    paragraphs: [
      [pair(
        "Không biết có từ bao giờ, nhưng bánh bèo đã là một đặc sản, một món ăn không thể thiếu của người dân xứ Huế. Với Huế, ăn đấy mà như chơi, chơi đấy mà như không, và ta được thấy điều này một rõ ràng hơn khi thưởng thức bánh bèo.",
        "No one knows quite when it began, but bánh bèo has become a speciality and an indispensable dish for the people of Huế. In Huế, eating is like playing, and playing seems effortless. We see this all the more clearly when enjoying bánh bèo.",
      ), s.banhBeo],
      [pair(
        "Nguyên liệu làm bánh chỉ là gạo xay thành bột mịn, đem trộn với nước, chờ vài phút để có độ dẻo vừa phải, sau đó múc vào từng chén nhỏ, xếp vào vỉ đem hấp chín bằng hơi. Khi bánh chín, cho thêm gia vị như: tôm giã thật nhỏ, một ít dầu béo thực vật rưới lên chén bánh trước khi ăn. Nước chấm bánh bèo được nấu từ tôm tươi nên vừa có vị ngọt, vừa béo. Có dịp đến Huế, mới thấy bánh bèo gắn bó với đời sống sinh hoạt của người dân cố đô như thế nào. Khoảng từ 3 đến 5 giờ chiều, trên các ngõ phố, những phụ nữ gọn gàng trong bộ áo dài quẩy gánh nhẹ trên vai hoặc chiếc thúng nhỏ cắp ngang hông, đi bán bánh bèo, bánh lọc đến từng nhà. Người Huế rất thích và đã thành thói quen dùng loại bánh đầy hương vị quê nhà này vào các bữa ăn phụ. Ở Huế bây giờ mọc lên nhiều \"phố bánh bèo\" quanh cung An Định, đường Ngự Bình, đường Nguyễn Bỉnh Khiêm... Những \"phố bánh bèo\" này, thực khách không chỉ là dân Huế mà phần đông là khách từ phương xa đến. Quả thật, ai có dịp đến Huế cũng đều muốn thưởng thức món bánh bèo - một món đặc sản của đất cố đô.",
        "The only ingredient for the cakes is rice ground to a fine flour. Mix it with water, wait a few minutes for the right consistency, then ladle it into small dishes, arrange them on a rack and steam them. Once the cakes are cooked, add finely pounded shrimp and drizzle a little vegetable oil over each dish before eating. The dipping sauce is cooked from fresh shrimp, giving it both sweetness and richness. Only on visiting Huế do you see how closely bánh bèo is bound to everyday life in the former capital. Around three to five in the afternoon, women neatly dressed in áo dài walk the lanes with light loads on shoulder poles or small baskets tucked against their hips, selling bánh bèo and bánh lọc from door to door. People in Huế love these cakes full of the flavours of home and have made a habit of eating them between meals. Many “bánh bèo streets” have sprung up around An Định Palace and along Ngự Bình and Nguyễn Bỉnh Khiêm streets… Their customers are not just locals; most come from far away. Indeed, everyone who visits Huế wants to try this speciality of the former capital.",
      ), s.banhBeo],
      [pair(
        "Nổi tiếng trong bánh Huế là những chiếc bánh bèo xinh xắn, mỏng lét, đựng trong chiếc chén nhỏ xíu, rắc nhụy tôm, tóp mỡ, ăn với nước mắm ngọt, ăn cả mẹt xếp thành từng chồng hàng chục chén, ăn no bụng vẫn còn muốn ăn. Thường đi với bánh bèo là các loại bánh ướt tôm chấy, bánh ít nhụy tôm, bánh ít ram, bánh ít gói, bánh bột lọc bọc tôm thịt (bánh trần), bánh bột lọc gói, bánh bột lọc quai vạc.",
        "Famous among Huế cakes are the lovely, paper-thin bánh bèo in tiny dishes, sprinkled with shrimp and crackling and eaten with sweet fish sauce. You can eat a whole tray with dozens of dishes piled in stacks and still want more even when full. Bánh bèo is often accompanied by steamed rice sheets with shrimp flakes, sticky rice dumplings with shrimp, fried or wrapped sticky rice dumplings, tapioca dumplings filled with shrimp and pork, wrapped tapioca dumplings and crescent-shaped tapioca dumplings.",
      ), s.banhMan],
    ],
    checks: [
      {
        label: pair("Pha bột", "The batter"),
        explanation: pair("Gạo được xay mịn rồi hòa với nước thành bột lỏng.", "Finely ground rice is mixed with water to make the batter."),
        prompts: [
          [2, pair("Hạt gì được xay làm bột?", "What grain is ground for the batter?")],
          [2, pair("Bột được hòa với gì?", "What is mixed with the flour?")],
        ],
        choices: [pair("Gạo", "Rice"), pair("Nước", "Water"), pair("Lúa mì", "Wheat"), pair("Sữa", "Milk")],
      },
      {
        label: pair("Hấp bánh", "Steaming"),
        explanation: pair("Từng chiếc chén nhỏ đựng bột được đặt lên vỉ để hấp cùng lúc.", "A steaming rack holds the little bowls of batter side by side."),
        prompts: [
          [2, pair("Vật nào đặt trên vỉ để đựng bột?", "What holds the batter on the steaming rack?")],
          [2, pair("Vật nào dùng để hấp các chén cùng lúc?", "What supports the bowls during steaming?")],
        ],
        choices: [pair("Chén nhỏ", "Small bowls"), pair("Vỉ hấp", "Steaming rack"), pair("Khuôn gỗ", "Wooden mould"), pair("Lá chuối", "Banana leaf")],
      },
      {
        label: pair("Dọn bánh", "Serving"),
        explanation: pair("Tôm giã được rắc lên mặt bánh, còn nước mắm ngọt được chan khi ăn.", "Crushed shrimp goes on top and sweetened fish sauce is added when serving."),
        prompts: [
          [2, pair("Thứ gì được giã nhỏ rắc lên trên?", "What is crushed and sprinkled on top?")],
          [3, pair("Thứ gì được chan khi ăn?", "What is added as a sauce?")],
        ],
        choices: [pair("Tôm", "Shrimp"), pair("Nước mắm ngọt", "Sweetened fish sauce"), pair("Gừng", "Ginger"), pair("Nước cốt dừa", "Coconut milk")],
      },
    ],
  },
  {
    slug: "banh-nam",
    name: pair("Bánh nậm", "Bánh nậm"),
    summary: pair("Dưới lòng bàn tay", "Shaped by touch"),
    paragraphs: [
      [pair(
        "Bánh nậm Huế là món ăn dân dã nổi tiếng ở Huế. Món có hương vị thơm ngon, mềm mịn, thoang thoảng vị tôm. Là thức ăn chiều hợp khẩu vị từ người già đến trẻ nhỏ.",
        "Bánh nậm is a famous everyday dish in Huế. Deliciously fragrant, soft and smooth with a faint taste of shrimp, it is an afternoon snack enjoyed by young and old alike.",
      ), s.banhNam],
      [pair(
        "Cũng từ những nguyên liệu quen thuộc, bình dị như bột gạo, tôm, thịt nhưng có lẽ do nguyên liệu được trồng và đánh bắt tại địa phương và do kĩ thuật của người làm nên bánh nên bánh nậm ở Huế khác hẳn nơi khác.",
        "The ingredients are the same simple, familiar rice flour, shrimp and pork, yet bánh nậm in Huế is quite unlike that elsewhere, perhaps because the ingredients are grown and caught locally and because of the makers’ skill.",
      ), s.banhNam],
      [pair(
        "Trộn bột gạo thật kĩ với tỷ lệ nước phù hợp sao cho dẻo, mịn màng, không bị lợn cợn. Bột được khuấy, rồi cho tất cả vào nồi, bắc lên bếp hạ nhỏ lửa. Vừa nấu vừa khuấy nhanh tay cho tới khi bột hơi sánh lại thì tắt bếp. Tôm thịt làm sạch, băm nhỏ, ướp gia vị và xào chín. Khi gói chỉ cần cho một lượng nhỏ bột, dàn mỏng, trải đều trên lá dong, quét nhân lên trên rồi gói thành hình chữ nhật. Hấp cách thủy trong khoảng từ 15 đến 20 phút là được. Nếu hấp quá lâu, bánh sẽ mất vị và không giữ được màu xanh của lá. Khi gắp bánh ra, hương tỏa ngào ngạt, vị lá hòa cùng vị bột và nhân.",
        "Mix the rice flour thoroughly with the right proportion of water for a smooth, pliable batter without lumps. Stir, pour it all into a pot and put it over low heat. Stir briskly as it cooks and turn off the heat when it thickens slightly. Clean the shrimp and pork, mince, season and stir-fry until cooked. To wrap, spread a small amount of batter thinly and evenly over a dong leaf, brush the filling on top and fold into a rectangle. Steam for about 15 to 20 minutes. Steaming too long spoils the flavour and the leaves lose their green colour. As the cakes are lifted out, a rich fragrance rises, the flavour of the leaves mingling with the batter and filling.",
      ), s.banhNam],
      [pair(
        "Bánh nậm làm bằng bột gạo, thường là bột gói giáo chín, đổ một lớp mỏng trên lá dong hoặc lá chuối, rải thêm nhụy tôm chấy, thịt vằm nhỏ ngay chính giữa, xấp lá lại, dùng tay vuốt đều bột để gói thành chiếc bánh hình chữ nhật mỏng, hấp chín, ăn với nước mắm mặn. Bánh lá chả tôm là bánh nậm mỏng bột hơn, nhụy chỉ có tôm chấy, ăn kèm với chả tôm, chấm nước mắm mặn.",
        "Bánh nậm is made from rice flour, usually cooked to a paste, spread thinly over a dong or banana leaf. Sprinkle shrimp flakes and finely minced pork down the centre, fold the leaf and smooth the batter evenly by hand into a thin rectangle. Steam until cooked and eat with salty fish sauce. Bánh lá chả tôm is a thinner version of bánh nậm topped only with shrimp flakes, served with shrimp cake and dipped in salty fish sauce.",
      ), s.banhMan],
    ],
    checks: [
      {
        label: pair("Bột và nhân", "Paste and filling"),
        explanation: pair("Bột gạo được khuấy trên bếp, trong khi tôm thịt được xào riêng.", "The rice paste thickens over heat while the shrimp and pork cook separately."),
        prompts: [
          [3, pair("Bột nào được khuấy trên bếp?", "Which flour is stirred over heat?")],
          [3, pair("Phần nào được xào riêng?", "What is cooked separately in a pan?")],
        ],
        choices: [pair("Bột gạo", "Rice flour"), pair("Tôm và thịt", "Shrimp and pork"), pair("Bột mì", "Wheat flour"), pair("Đậu xanh", "Mung beans")],
      },
      {
        label: pair("Hình dáng", "Shape"),
        explanation: pair("Nhân nằm dọc giữa lớp bột hình chữ nhật.", "A line of filling runs down the centre of the rectangular cake."),
        prompts: [
          [4, pair("Bánh có hình gì khi mở lá?", "What shape does the unwrapped cake have?")],
          [4, pair("Nhân được đặt ở đâu?", "Where is the filling placed?")],
        ],
        choices: [pair("Hình chữ nhật", "Rectangle"), pair("Dọc giữa lá", "Along the middle"), pair("Hình tròn", "Circle"), pair("Sát mép lá", "At the edge")],
      },
      {
        label: pair("Gói bánh", "Folding the parcel"),
        explanation: pair("Người làm vuốt ngoài lá cho bột dàn đều rồi mới hấp.", "The cook smooths the parcel to spread the paste before steaming it."),
        prompts: [
          [4, pair("Động tác nào giúp bột dàn đều?", "What spreads the paste evenly?")],
          [4, pair("Sau khi gói, bánh được làm chín bằng cách nào?", "How is the parcel cooked?")],
        ],
        choices: [pair("Vuốt bên ngoài", "Smoothing the outside"), pair("Hấp", "Steaming"), pair("Nướng", "Grilling"), pair("Cán bằng chai", "Rolling with a bottle")],
      },
    ],
  },
  {
    slug: "banh-loc",
    name: pair("Bánh bột lọc", "Bánh bột lọc"),
    summary: pair("Chiếc bánh không mặc áo lá", "The dumpling without a leaf"),
    paragraphs: [
      [pair(
        "Nguyên liệu chính của món bánh bột lọc Huế gồm có bột năng, thịt ba chỉ và tôm, bột năng,.. Đầu tiên để làm nhân bánh, thịt ba chỉ được cắt nhỏ, tôm tươi làm sạch, cắt bỏ phần đầu và đuôi rồi mang đi rim khô. Tiếp theo là nhào bột, bột được nhào trước với ít muối, đường và dầu ăn, nhào thật đều tay để bột mịn và dẻo. Cuối cùng là gói bánh, bánh được gói bằng lá chuối, bột đã nhào cùng tôm thịt rim,… gói thành hình trụ rồi cho vào nồi hấp cách thủy. Bánh lọc gói chuẩn là khi bóc ra bánh có độ trong vừa phải, dai vừa phải cùng với vị đậm đà của tôm thịt.",
        "The main ingredients in Huế tapioca dumplings are tapioca starch, pork belly and shrimp, tapioca starch… To make the filling, cut the pork belly into small pieces and clean the fresh shrimp, removing heads and tails, then simmer until dry. Next knead the dough with a little salt, sugar and cooking oil, working it evenly until smooth and elastic. Finally wrap the kneaded dough and simmered shrimp and pork in banana leaves in a cylindrical shape and steam in a pot. Proper wrapped dumplings, when unwrapped, are just translucent and chewy enough, with the full flavour of shrimp and pork.",
      ), s.locGoi],
      [pair(
        "Gọi bánh lọc trần để phân biệt với bánh lọc gói. Loại bánh thường được gói bằng lá chuối hoặc lá dong. Bánh lọc trần ở Huế có nhiều loại nhân khác nhau như đậu xanh, nấm mèo, thịt,… phù hợp với cả người ăn chay lẫn mặn. Nhưng nhân bánh được yêu thích nhất vẫn là bánh lọc nhân tôm.",
        "The name bánh lọc trần distinguishes these from wrapped dumplings, which are usually wrapped in banana or dong leaves. In Huế, unwrapped dumplings come with fillings such as mung beans, wood ear mushrooms and meat, suiting vegetarians and meat eaters alike. But shrimp remains the favourite filling.",
      ), s.locTran],
      [pair(
        "Quá trình làm bánh đơn giản nhưng cần sự khéo tay, tỉ mỉ trong từng công đoạn. Đầu tiên, sơ chế tôm, thịt. Tôm được cắt bỏ đầu, thịt heo băm nhuyễn nêm nếm gia vị sao cho phù hợp. Rồi cho vào chảo xào tới khi thơm. Sau đó, nhào bột lọc cho đến khi dẻo, chia thành nhiều phần nhỏ cán dẹt, mỏng rồi cho nhân vào giữa bánh, dính các mép bánh lại với nhau tạo thành hình như vỏ sò. Lần lượt thả bánh vào nước sôi hoặc hấp, cho tới khi bánh bánh chuyển thành đục, trong, có thể nhìn thấy nhân bên trong thì tắt lửa. Cuối cùng, sắp bánh ra dĩa, thoa lên trên mặt bánh chút dầu, hành phi. Ăn kèm với bánh là nước mắm ngọt, ai ăn cay có thể bỏ thêm một chút ớt. Nếu thích ăn chay, bạn có thể dùng đậu xanh thay thế. Đậu xanh mua về vo sạch, ngâm nước ấm rồi đem ra nấu với nước xăm xắp trong 30 phút thì vớt đậu mang đi xay nhuyễn rồi đem ra xào và nêm nếm cho gia vị phù hợp. Rồi gói bánh như bình thường.",
        "The process is simple but requires dexterity and care at every stage. First prepare the shrimp and meat. Remove the shrimp heads, mince the pork finely and season to taste. Then stir-fry until fragrant. Knead the tapioca dough until pliable, divide into small portions and roll thin and flat. Place the filling in the middle and join the edges to form a shell shape. Drop the dumplings one by one into boiling water or steam them. When they turn cloudy then translucent and the filling becomes visible, turn off the heat. Lastly arrange them on a plate and top with a little oil and fried shallot. Serve with sweet fish sauce, adding a little chilli if you like heat. For a vegetarian version use mung beans instead. Wash the beans, soak in warm water, then cook in just enough water to cover for 30 minutes. Drain, grind to a smooth paste, stir-fry and season to taste. Then form the dumplings as usual.",
      ), s.locTran],
    ],
    checks: [
      {
        label: pair("Hai kiểu bánh", "Two shapes"),
        explanation: pair("Bánh gói cuốn dài trong lá, bánh trần có đường viền cong như vỏ sò.", "The wrapped version forms a long parcel, while the bare dumpling curves like a shell."),
        prompts: [
          [1, pair("Bánh nào được cuốn dài trong lá?", "Which dumpling comes in a long leaf parcel?")],
          [3, pair("Bánh nào có mép cong như vỏ sò?", "Which one curves like a seashell?")],
        ],
        choices: [pair("Bánh lọc gói", "Wrapped bánh lọc"), pair("Bánh lọc trần", "Unwrapped bánh lọc"), pair("Bánh bèo", "Bánh bèo"), pair("Bánh nậm", "Bánh nậm")],
      },
      {
        label: pair("Bánh lọc gói", "Wrapped dumplings"),
        explanation: pair("Bột năng cùng nhân tôm thịt được cuốn trong lá chuối.", "Banana leaves enclose the tapioca dough and the shrimp and pork filling."),
        prompts: [
          [1, pair("Lá gì dùng để gói bánh lọc?", "Which leaf wraps the dumpling?")],
          [1, pair("Bột gì dùng cho bánh lọc gói?", "Which starch is used for the wrapped version?")],
        ],
        choices: [pair("Lá chuối", "Banana leaf"), pair("Bột năng", "Tapioca starch"), pair("Lá sen", "Lotus leaf"), pair("Bột gạo", "Rice flour")],
      },
      {
        label: pair("Bánh lọc trần", "Unwrapped dumplings"),
        explanation: pair("Cán mỏng giúp tạo vỏ bánh, còn miết mép giúp nhân không rơi ra khi luộc.", "Rolling thins the dough and pressing the edges seals it for boiling."),
        prompts: [
          [3, pair("Bước nào tạo miếng bột mỏng?", "What makes the dough thin?")],
          [3, pair("Bước nào giữ nhân khi luộc?", "What seals in the filling during boiling?")],
        ],
        choices: [pair("Cán bột", "Rolling out the dough"), pair("Miết hai mép", "Pressing the edges together"), pair("Thêm nước", "Adding water"), pair("Bọc lá", "Wrapping in a leaf")],
      },
    ],
  },
  {
    slug: "che-hue",
    name: pair("Chè Huế", "Huế sweet soups"),
    summary: pair("Quả nhãn có hạt sen", "A longan with a lotus seed"),
    paragraphs: [
      [pair(
        "Nổi tiếng nhất là chè hạt sen, chè nhãn bọc hạt sen. Chè hạt sen được nấu bằng hạt sen tươi, đã lột hai lần vỏ (vỏ cánh dán, vỏ lụa), cắt hai đầu, xoi tim, rửa sạch, hấp chín, nấu với nước đường sạch hoặc đường phèn, hương vị chè thanh tao, sen chín bùi, vị ngọt vừa phải. Chè nhãn bọc hạt sen cũng nấu tương tự như chè hạt sen, có thêm nhãn lồng bóc vỏ, lấy hạt, bọc hạt sen đã rim với đường, vừa có hương vị của hạt sen chín bở, và vị ngọt thanh của nhãn lồng.",
        "Best known are lotus seed sweet soup and sweet soup of longans filled with lotus seeds. Fresh lotus seeds are stripped of both skins, the brown outer one and the silky inner one. Trim both ends, remove the germ, rinse, steam until cooked and simmer in clear sugar syrup or rock sugar. The flavour is delicate, the cooked seeds nutty and the sweetness moderate. The longan version is prepared similarly, with the addition of peeled, pitted longans wrapped around lotus seeds simmered in sugar. It combines the flavour of tender, floury lotus seeds with the delicate sweetness of longans.",
      ), s.che],
      [pair(
        "Nguyên liệu làm món chè này gồm bột lọc, thịt heo quay, đường phèn, gừng,... Đầu tiên bột lọc được nhào với nước ấm sao cho thật mịn và dẻo. Thịt đùi heo quay được cắt hạt lựu, trộn đường phèn, đổ nước rồi đặt lên bếp rim nhỏ lửa cho thịt ngấm, rồi vớt ra để khô. Tiếp theo, chia bột thành từng phần nhỏ, cho thịt heo vào rồi vo tròn thành từng viên. Đun nước sôi rồi lần lượt thả từng viên chè vào nấu cho đến khi viên chè nổi lên trên mặt nước thì vớt ra. Cho thêm chút gừng vào là đã hoàn thành nồi chè bột lọc bọc heo quay.",
        "The ingredients for this sweet soup include tapioca starch, roast pork, rock sugar and ginger… First knead the starch with warm water until very smooth and pliable. Dice roasted pork leg, mix with rock sugar, add water and simmer over low heat until the flavour penetrates the meat. Lift out and leave to dry. Next divide the dough into small portions, place pork inside and roll into balls. Bring water to the boil, drop in the balls one by one and lift them out when they float to the surface. Add a little ginger to finish the pot of roast pork tapioca sweet soup.",
      ), s.cheHeoQuay],
    ],
    checks: [
      {
        label: pair("Thay hạt", "A seed swap"),
        explanation: pair("Cùi nhãn được giữ nguyên để ôm lấy hạt sen thay cho hạt nhãn.", "Intact longan flesh holds a lotus seed in place of the original seed."),
        prompts: [
          [1, pair("Thứ gì thay hạt nhãn cứng?", "What replaces the hard longan seed?")],
          [1, pair("Phần nào của quả nhãn bọc hạt sen?", "What surrounds the lotus seed?")],
        ],
        choices: [pair("Hạt sen", "Lotus seed"), pair("Cùi nhãn", "Longan flesh"), pair("Hạt đậu phộng", "Peanut"), pair("Vỏ nhãn", "Longan peel")],
      },
      {
        label: pair("Hai cách bọc", "Two casings"),
        explanation: pair("Nhãn bọc hạt sen rim đường. Viên chè bột lọc có lớp ngoài bằng bột dẻo.", "Longans hold lotus seeds simmered with sugar. Tapioca dough makes a chewy shell for other fillings."),
        prompts: [
          [1, pair("Hạt sen được rim với gì?", "What are the lotus seeds simmered with?")],
          [2, pair("Thứ gì tạo lớp vỏ dai cho viên chè?", "What forms the chewy casing?")],
        ],
        choices: [pair("Đường", "Sugar"), pair("Bột lọc", "Tapioca dough"), pair("Lá sen", "Lotus leaf"), pair("Muối", "Salt")],
      },
      {
        label: pair("Vị mặn trong chè", "A savoury surprise"),
        explanation: pair("Heo quay mang vị mặn, còn nước chè thơm gừng và ngọt vị đường phèn.", "Roast pork brings a savoury note to a syrup flavoured with ginger and rock sugar."),
        prompts: [
          [2, pair("Nhân nào mang vị mặn?", "Which filling tastes savoury?")],
          [2, pair("Thứ gì tạo hương thơm trong nước chè heo quay?", "What scents the roast pork dessert syrup?")],
        ],
        choices: [pair("Heo quay", "Roast pork"), pair("Gừng", "Ginger"), pair("Dừa", "Coconut"), pair("Hoa hồi", "Star anise")],
      },
    ],
  },
  {
    slug: "banh-hue-ngay-tet",
    name: pair("Bánh Huế ngày Tết", "Huế cakes for Tết"),
    summary: pair("Từ mùi bánh thuẫn đến lát bánh tét làng Chuồn.", "From the scent of bánh thuẫn to a slice of Chuồn village bánh tét."),
    paragraphs: [
      [pair(
        "Bánh ngũ sắc hay còn gọi là bánh in, họ nhà bánh này rất nhiều chủng loại: bánh măng, bánh bột nếp, bánh bột huỳnh tinh, bánh đậu xanh, bánh sen tán… mỗi loại bánh mang đúng loại bột như tên gọi của nó. Bánh được gói bằng giấy gương đủ màu sắc nhưng có quy định cụ thể, ví như màu xanh hy vọng là bánh đậu xanh, màu tím hoàng là bánh bột nếp… Ngày xuân, các cô gái Huế lãng mạn thường chọn bánh theo tình yêu sắc màu hơn là hương vị bánh, bởi yêu màu tím nên ăn mãi bành huỳnh tinh dù bánh đậu xanh dòn tan thơm phức, cũng mặc!.",
        "Five-coloured cakes, also known as bánh in, belong to a large family: bamboo shoot cakes, glutinous rice flour cakes, arrowroot cakes, mung bean cakes, mashed lotus seed cakes… Each is made from the flour its name suggests. They are wrapped in cellophane of many colours, but there are specific rules. Green, the colour of hope, for example, is for mung bean cakes, royal purple for glutinous rice cakes… In spring, romantic young women in Huế often choose cakes more for their love of a colour than for the flavour. For love of purple they will eat arrowroot cakes endlessly, never mind how crisp and fragrant the mung bean cakes are!",
      ), s.B],
      [pair(
        "Cứ vào khoảng 25 Tết, trong gió Huế đã thoang thoảng mùi thơm của bánh thuẫn, những chiếc bánh xinh xắn mang đủ hình dáng của loại vật đáng yêu và loài hoa mỹ miều theo khuôn mẫu có sẵn. Bánh được làm bằng bột huỳnh tinh hay bột mì tùy vào sở thích của mỗi nhà, phải đánh bột, đường, trứng thật mạnh và đều tay bánh mới nở ngon mắt. Có điều thú vị là các bà các cô thường thích thử thời vận năm mới qua việc làm bánh thuẫn, nếu bánh nở đẹp thì thời gian đến sẽ vô cùng may mắn, tràn đầy niềm vui và ngược lại… Các cô cậu đang mùa thi cũng thích thú với loại bánh này, dù bận rộn với bài vở nhưng cũng tranh thủ xuống bếp xin mẹ thử quẻ – chỉ là để cho vui thôi – như là một hình thức thư giãn sau bao bận bịu, chứ thực ra bánh đẹp hay không tùy thuộc vào nhiều kỹ thuật, nghệ thuật và một vài bí quyết nhỏ của người làm.",
        "Around the twenty-fifth day of the last lunar month, a faint fragrance of bánh thuẫn drifts through the breeze in Huế. These pretty little cakes take the shapes of charming animals and lovely flowers from ready-made moulds. Families use arrowroot starch or wheat flour as they prefer. The flour, sugar and eggs must be beaten vigorously and evenly for the cakes to rise attractively. Interestingly, women often like to test their fortunes for the new year by making bánh thuẫn. If the cakes rise beautifully, the coming days will be wonderfully fortunate and full of joy, and vice versa… Students in the midst of exams enjoy these cakes too. Busy as they are studying, they still find time to slip into the kitchen and ask their mothers to let them try their luck, just for fun, a way to unwind after all that work. In fact the cakes’ appearance depends on many techniques, artistry and a few little secrets of the maker.",
      ), s.B],
      [pair(
        "Chiều cuối năm, bên bếp lửa hồng, hương thơm của bánh và đôi má ửng hồng của cô gái trông thật đáng yêu, ta như cảm nhận được mùa xuân đã đến! Dĩa bánh ngũ sắc rực rỡ luôn chiếm vị trí trang trọng trên bàn thờ ngày Tết nghi ngút khói hương.",
        "On the last afternoon of the year, beside the glowing hearth, with the fragrance of cakes and the lovely flushed cheeks of a young woman, one can almost feel spring arriving! A radiant plate of five-coloured cakes always takes pride of place on the Tết altar, thick with incense smoke.",
      ), s.B],
      [pair(
        "Bánh tét là món bánh không thể thiếu trong thực đơn ngày Tết của mọi nhà – dù giàu sang phú quý hay bình dân nghèo nàn đều có – mức độ nhiều hay ít, chất lượng ngon dở tùy vào hoàn cảnh kinh tế và quan niệm sống của mỗi gia đình: người hay căn cơ, kẻ thích hào phóng sẽ có sự khác biệt. Thật muôn vàn tiện lợi, Tết – đi chơi về lỡ bữa hay bận rộn tiếp khách – vài ba lát bánh tét ăn vội vàng cũng đủ yên bụng để thù tạc với bạn bè đến tận chiều tối. Ngon nhất Huế là bánh tét làng Chuồn – nếp vừa dẻo vừa thơm, đòn bánh hình trụ tròn thon thon, nhân đậu xanh vàng ươm thơm phức, lát thịt mỡ chính tâm béo ngậy ngon lành. Người Huế thường dùng sợi lạt buộc bánh để thái thành từng lát mỏng rất láng lẩy khi bày trên đĩa trông rất đẹp như một đóa hoa. Bánh được gói bằng lá chuối – thứ lá to bản – mặt nhẵn, để bánh được giữ lâu ngày thì lúc gói phải có nhiều lớp lá, nếu tiết kiệm lá sẽ rất mau thiu – dùng lạt mềm buộc thật chặt nấu chín kỹ. Để có một đòn bánh tét ngon, người phụ nữ phải chăm chút nhiều đến từng chi tiết: nếp, đậu… rất công phu, quy luật của cuộc sống có bù trừ - trong đau khổ vẫn có hạnh phúc – nên đêm gia thừa, ngồi canh nồi bánh tét, nhìn lửa cháy bập bùng mà nhớ nhung, hồi tưởng, mơ mộng, thật thú vị!.",
        "Bánh tét is indispensable on every family’s Tết menu, rich or poor. Quantity and quality vary with each family’s means and outlook: the thrifty and the generous will differ. How very convenient! At Tết, if you come home late for a meal or are busy receiving guests, two or three slices eaten in haste settle your stomach enough to keep entertaining friends until evening. The best bánh tét in Huế comes from Chuồn village. The sticky rice is supple and fragrant, the roll slender and cylindrical, the mung bean filling golden and aromatic, and the slice of fatty pork at its centre deliciously rich. People in Huế often use the bamboo tie securing the roll to cut it into thin, glossy slices that look like a lovely flower on the plate. The cake is wrapped in broad, smooth banana leaves. To keep it for many days, wrap it in several layers; skimp on leaves and it soon spoils. Tie very tightly with soft bamboo strips and cook thoroughly. A good roll demands a woman’s close attention to every detail, the rice, the beans… such painstaking work. Life has its compensations, happiness even amid hardship. So what a pleasure it is on New Year’s Eve to watch over the pot of bánh tét, gazing into the flickering fire, longing, remembering and dreaming!",
      ), s.B],
    ],
    checks: [
      {
        label: pair("Đón Tết", "Welcoming Tết"),
        explanation: pair("Bánh thuẫn nở trong khuôn, còn bánh in được gói giấy gương.", "Bánh thuẫn rise in moulds; bánh in come in glossy wrappers."),
        prompts: [
          [2, pair("Bánh nào nở thành hình hoa và con vật?", "Which cakes rise into flower and animal shapes?")],
          [1, pair("Bánh ngũ sắc còn có tên gì?", "What is another name for bánh ngũ sắc?")],
        ],
        choices: [
          pair("Bánh thuẫn", "Bánh thuẫn"),
          pair("Bánh in", "Bánh in"),
          pair("Bánh tét", "Bánh tét"),
          pair("Bánh bèo", "Bánh bèo"),
        ],
      },
      {
        label: pair("Bàn thờ và bếp", "Altar and kitchen"),
        explanation: pair("Bánh ngũ sắc được dâng trên bàn thờ; mùi bánh thuẫn báo Tết trong bếp.", "Colourful cakes appear on the altar; the scent of bánh thuẫn announces Tết in the kitchen."),
        prompts: [
          [3, pair("Đĩa bánh ngũ sắc được đặt ở đâu?", "Where is the plate of colourful cakes placed?")],
          [3, pair("Mùi bánh thuẫn đưa mùa xuân vào đâu?", "Where does the scent of bánh thuẫn bring spring?")],
        ],
        choices: [
          pair("Bàn thờ", "The altar"),
          pair("Bếp", "The kitchen"),
          pair("Sân đình", "The communal courtyard"),
          pair("Vườn", "The garden"),
        ],
      },
      {
        label: pair("Đòn bánh tét", "The rice cake roll"),
        explanation: pair("Lá chuối bọc bánh, còn lạt vừa buộc vừa cắt bánh.", "Banana leaves wrap the roll; a strip both ties and slices it."),
        prompts: [
          [4, pair("Vật gì dùng để buộc rồi cắt bánh?", "What both ties and cuts the roll?")],
          [4, pair("Lớp gì bọc quanh đòn bánh?", "What wraps the roll?")],
        ],
        choices: [
          pair("Sợi lạt", "A tying strip"),
          pair("Lá chuối", "Banana leaves"),
          pair("Giấy gương", "Glossy paper"),
          pair("Lá sen", "Lotus leaves"),
        ],
      },
    ],
  },
  {
    slug: "tom-chua-hue",
    name: pair("Tôm chua Huế", "Huế sour shrimp"),
    summary: pair("Ba món trên một đôi đũa.", "Three flavours in one bite."),
    paragraphs: [
      [pair(
        "Tôm chua, một trong những đặc sản của đất Cố đô. Khách phương xa lần đầu đến Huế, khi được mời ngồi vào bàn ăn, nhác thấy chủ nhà dọn tôm chua ra, ắt không tránh khỏi cảm giác bỡ ngỡ.",
        "Tôm chua, sour shrimp, is a speciality of the former imperial capital. Visitors from afar, in Huế for the first time and invited to sit down to eat, can hardly help feeling bewildered at the sight of their host bringing out sour shrimp.",
      ), s.S],
      [pair(
        "Cái bỡ ngỡ trước tiên là không hiểu những con tôm được chế biến theo kiểu gì, bởi thoạt nhìn, thấy chúng tươi lắm, tươi đến độ làm ta nhầm những con tôm mới được nấu tức thì trong bếp. Khi biết đó là tôm chua, khách sẽ còn lúng túng hơn, bởi không hiểu sẽ ăn như thế nào. Ấy, chớ vội cầm đũa, từ từ để xem chủ nhà \"xử lý\" ra sao. Chẳng cầu kỳ lắm đâu, nhưng cũng phải đúng kiểu của nó thì mới ngon được. Hãy thử một miếng đi! lôi cuốn lắm, hấp dẫn lắm, đã ăn một miếng là ưa ăn hoài... Tôm chua đúng \"điệu\" phải được làm từ những con tôm nước lợ thật tươi, nhất là tôm từ Cầu Hai đưa lên thì tuyệt. Chọn những con tôm đều nhau và tương đối to. Tôm được ngắt đầu, rửa sạch, ngâm một lát trong rượu. Sau đó vớt ra để ráo, trộn đều với các thứ phụ gia: riềng, tỏi, ớt đỏ, măng non, xôi nếp, nước mắm ngon. Trong các thứ phụ gia thì riềng đóng vai trò quan trọng nhất nên phải dùng nhiều hơn cả. Tỏi to thái mỏng, ớt thái vát dài và mỏng, riềng và măng thái thành sợi mảnh. Tôm được ủ tốt nhất là trong vại sành. Khi nào chín đem ra trộn với một ít mật ong. Có thể gia tăng thêm ít riềng rồi đóng vào các lọ thuỷ tinh hoặc lọ nhựa. Như vậy trong một lọ tôm chua ta thấy đủ các sắc màu: trắng, vàng, hồng, đỏ; đủ các vị: ngọt, béo, bùi, cay, chua, đắng, vừa nóng lại vừa mát, nghĩa là vừa có dương, vừa có âm. Tất cả hòa trộn tạo nên một mùi thơm đầy quyến rũ. Quá trình ủ tôm kéo dài từ 7-10 ngày, mà phải để trong phòng sạch sẽ, thoáng mát. Nếu cầu kỳ hơn, người ta có thể chôn xuống đất để giữ nhiệt độ ổn định cho quá trình lên men. Nhiệt độ càng ổn định, tôm càng thơm, càng ngọt. Thưởng thức tôm chua phải có 3 thứ cơ bản đi liền nhau: thịt heo phay (ba chỉ) thái mỏng - tôm chua - dưa giá. Ngoài ra còn có quả vả hoặc chuối chát, khế chua thái mỏng cùng rau quế, ớt tươi. Thêm một phần nữa các sắc màu lại hòa trộn trong lúc ăn; âm dương lại giao hoà. Cảm giác ngon miệng bắt đầu từ màu sắc. Rồi được lan tỏa từ cái béo ngậy của thịt; ngọt, bùi, chua thơm của tôm; vừa cay, vừa nóng, vừa thơm của riềng, ớt, tỏi; cái chua dìu dịu của dưa giá; vị chát của vả, vị chua thanh của khế, rồi còn mùi thơm rau quế, tạo nên cái cảm giác chỉ ăn một lần mà rồi nhớ mãi không quên. Những người con xứ Huế xa quê, bỗng một ngày được ăn tôm chua nơi đất khách, hẳn không tránh khỏi cái cảm giác bâng khuâng, bồi hồi, khắc khoải bởi sự ly hương. Họ nhớ về quê cha đất tổ, cái xứ sở mưa dầm mưa dề; nắng cháy cỏ cây. Chính từ cái vùng đất khí hậu khắc nghiệt ấy lại sinh ra nhiều đặc sản ẩm thực thật độc đáo. Thế mới thấy cái sức sống tràn trề của người dân xứ mệ. Tôm chua Huế ngày nay được sản xuất từ nhiều nơi do chính bàn tay của người Huế đi xa. Nhưng không thể nào ngon bằng những lọ tôm được làm từ xứ sở của nó. Người Huế một lần trở về thăm quê, nhất là bà con Việt kiều, khi ra đi hẳn ít ai quên đem theo tôm chua để giới thiệu với bạn bè nơi viễn xứ.",
        "The first puzzle is how the shrimp were prepared. At first glance they look so fresh we might mistake them for shrimp just cooked in the kitchen. Upon learning that this is sour shrimp, guests are even more at a loss, not knowing how to eat it. Now, don’t reach for your chopsticks just yet. Take your time and watch how your host “handles” it. It’s not very elaborate, but it must be done the right way to taste good. Try a bite! So tempting, so appealing, one bite and you want to keep eating… Proper sour shrimp must be made from very fresh brackish-water shrimp, particularly the superb shrimp brought up from Cầu Hai. Choose fairly large shrimp of even size. Remove the heads, wash and soak briefly in rice liquor. Drain and mix thoroughly with galangal, garlic, red chilli, young bamboo shoots, cooked sticky rice and good fish sauce. Of these ingredients galangal plays the most important role, so use more of it than anything else. Slice large garlic cloves thinly, cut the chillies into long thin diagonal slices and shred galangal and bamboo shoots finely. The shrimp are best matured in an earthenware jar. When ready, mix with a little honey. A little more galangal can be added before packing into glass or plastic jars. So a jar of sour shrimp holds every colour: white, yellow, pink and red; every flavour: sweet, rich, nutty, hot, sour and bitter, both warming and cooling, that is, both yang and yin. All blend into a captivating aroma. Maturing takes seven to ten days in a clean, cool, airy room. For extra care the jar can be buried to keep the fermentation temperature steady. The steadier the temperature, the more fragrant and sweeter the shrimp. Three essentials go together when enjoying sour shrimp: thinly sliced boiled pork belly, sour shrimp and pickled bean sprouts. There are also thin slices of fig or astringent banana and sour star fruit, with basil and fresh chilli. Once again the colours mingle as we eat; yin and yang unite again. Enjoyment begins with the colours. Then it spreads from the richness of the meat; the sweetness, nuttiness and fragrant tang of the shrimp; the heat, warmth and fragrance of galangal, chilli and garlic; the gentle sourness of pickled sprouts; the astringency of figs, the light tartness of star fruit and the fragrance of basil, creating a sensation that a single taste makes unforgettable. People from Huế far from home who suddenly find themselves eating sour shrimp in a foreign place can hardly escape a wistful, stirring ache at being far away. They remember their ancestral home, that land of endless rain and sun that scorches the vegetation. Yet this very land with its harsh climate produces so many unique culinary specialities. There you see the abundant vitality of the people of Huế. Today sour shrimp is made in many places by the hands of people who have left Huế. But it can never taste as good as the jars made in its homeland. Few people from Huế returning for a visit, especially Vietnamese living overseas, will leave without taking sour shrimp to introduce to friends in distant lands.",
      ), s.S],
    ],
    checks: [
      {
        label: pair("Cách làm ở Huế", "A Huế tradition"),
        explanation: pair("Riềng được thái sợi, tỏi được thái lát.", "Galangal comes in strands and garlic in slices."),
        prompts: [
          [2, pair("Gia vị nào thái sợi, giữ vai trò đặc biệt trong cách làm này?", "Which seasoning comes in strands and has a special role?")],
          [2, pair("Gia vị nào được thái lát mỏng trong lọ tôm?", "Which seasoning appears in thin slices in the jar?")],
        ],
        choices: [
          pair("Riềng", "Galangal"),
          pair("Tỏi", "Garlic"),
          pair("Quế thanh", "Cinnamon sticks"),
          pair("Tiêu", "Pepper"),
        ],
      },
      {
        label: pair("Nguồn tôm", "Where shrimp come from"),
        explanation: pair("Tôm nước lợ vùng Cầu Hai được ưa chuộng.", "Brackish-water shrimp from Cầu Hai are prized."),
        prompts: [
          [2, pair("Tôm vùng nào được câu chuyện nhắc đến?", "Which area supplies the shrimp mentioned?")],
          [2, pair("Tôm vùng ấy sống trong môi trường nào?", "Which habitat is mentioned for those shrimp?")],
        ],
        choices: [
          pair("Cầu Hai", "Cầu Hai"),
          pair("Nước lợ", "Brackish water"),
          pair("Sông Bồ", "Bồ River"),
          pair("Nước ngọt", "Fresh water"),
        ],
      },
      {
        label: pair("Vị trong một miếng", "Flavours in a bite"),
        explanation: pair("Thịt ba chỉ béo đi cùng vị chua dịu của dưa giá.", "Rich pork belly meets the gentle tang of pickled sprouts."),
        prompts: [
          [2, pair("Món nào đem lại vị béo?", "Which food gives the bite its richness?")],
          [2, pair("Món nào đem lại vị chua dịu?", "Which food adds a gentle tang?")],
        ],
        choices: [
          pair("Thịt ba chỉ", "Pork belly"),
          pair("Dưa giá", "Pickled bean sprouts"),
          pair("Tỏi", "Garlic"),
          pair("Ớt", "Chilli"),
        ],
      },
    ],
  },
]);
