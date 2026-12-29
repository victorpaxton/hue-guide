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
        "Vào buổi chiều muộn, người làm trà ra hồ sen ở Huế tìm những bông hoa vừa hé nở. Chọn được bông ưng ý, họ nhẹ nhàng tách từng cánh hoa, nhưng phải đợi đến sáng hôm sau mới hái.",
        "Late in the afternoon, a tea maker on a lotus pond in Huế finds a flower just beginning to open. The petals are gently parted, but the flower won’t be picked until morning. There’s enough time between dusk and dawn to scent a batch of tea.",
      ), s.lotus],
      [pair(
        "Khoảng thời gian từ chiều đến sáng cũng vừa đủ để ướp một mẻ trà. Khi những cánh sen đã mở ra để lộ phần nhị bên trong, người làm trà cho từng nhúm trà xanh khô vào giữa bông hoa, thật nhẹ tay để cánh sen không bị gãy.",
        "Once the petals open far enough to reveal the stamens, the tea maker slips dry green tea into the centre of the flower, a pinch at a time. It takes a light touch to keep the petals intact.",
      ), s.lotus],
      [pair(
        "Sau đó, họ vuốt các cánh hoa khép lại như lúc còn là nụ, dùng lá sen bọc phía trên để sương đêm khỏi thấm vào trà. Đến tờ mờ sáng, khi người làm trà trở ra hồ hái hoa thì những lá trà bên trong đã có chừng mười hai tiếng để ngấm hương sen.",
        "The petals are then smoothed back into a bud and the top wrapped in a lotus leaf to keep out the dew. By the time the tea maker returns at first light, the tea has spent about twelve hours taking on the scent of the flower.",
      ), s.lotus],
      [pair(
        "Ở Huế còn có một cách ướp trà cầu kỳ hơn. Từ những bông hoa hái vào sáng sớm, người thợ tách lấy phần rất thơm gọi là gạo sen, rồi xếp xen kẽ một lớp trà với một lớp gạo sen. Sau mỗi lần ướp, trà lại được sấy và để nghỉ trước khi đón thêm một lượt hương mới.",
        "Another method used in Huế takes considerably longer. From flowers picked early in the morning, tea makers separate out a particularly fragrant part called gạo sen. They alternate layers of tea with layers of gạo sen, then dry the tea and let it rest before scenting it all over again.",
      ), s.lotus],
    ],
    checks: [
      {
        label: pair("Một đêm trên hồ", "Overnight on the pond"),
        explanation: pair("Người làm trà chọn hoa chiều muộn, để trà ngấm hương qua đêm rồi hái lúc sáng sớm.", "Flowers are chosen late in the afternoon and picked at first light after the tea takes on their scent overnight."),
        prompts: [
          [1, pair("Khi nào người làm trà ra hồ chọn hoa?", "When do makers select flowers at the pond?")],
          [3, pair("Sau khi ướp trên hồ, khi nào họ hái hoa?", "When do they pick the flowers after scenting tea on the pond?")],
        ],
        choices: [pair("Chiều muộn", "Late afternoon"), pair("Sáng sớm", "Early morning"), pair("Giữa trưa", "Noon"), pair("Nửa đêm", "Midnight")],
      },
      {
        label: pair("Gói trà trong hoa", "Tea inside the flower"),
        explanation: pair("Trà nằm giữa bông, còn lá sen bọc phía trên để ngăn sương.", "The tea sits inside the flower. A leaf over the top keeps the dew out."),
        prompts: [
          [2, pair("Trà khô được đặt ở đâu?", "Where does the dry tea go?")],
          [3, pair("Lá sen được bọc ở đâu để ngăn sương?", "Where is the leaf wrapped to keep dew out?")],
        ],
        choices: [pair("Giữa bông hoa", "Inside the flower"), pair("Phía trên bông hoa", "Over the top of the flower"), pair("Dưới mặt nước", "Under water"), pair("Quanh cuống", "Around the stem")],
      },
      {
        label: pair("Ướp từng lớp", "Scenting in layers"),
        explanation: pair("Người thợ tách gạo sen thơm từ hoa, rồi xếp xen kẽ với trà.", "The fragrant gạo sen is separated from the blossoms and layered with tea."),
        prompts: [
          [4, pair("Phần thơm nào xếp xen với trà?", "Which fragrant part is layered with tea?")],
          [4, pair("Gạo sen được tách từ đâu?", "Where does gạo sen come from?")],
        ],
        choices: [pair("Gạo sen", "Gạo sen"), pair("Hoa sen", "Lotus blossoms"), pair("Hạt sen", "Lotus seeds"), pair("Củ sen", "Lotus roots")],
      },
    ],
  },
  {
    slug: "bun-bo",
    name: pair("Bún bò Huế", "Bún bò Huế"),
    summary: pair("Một nồi, ba tô bún", "One pot, three bowls"),
    paragraphs: [
      [pair(
        "Ở một hàng bún bò Huế, ba người cùng ngồi vào bàn, mỗi người gọi một món khác nhau. Người thích ăn bắp bò, người lại chọn gân, còn người thứ ba muốn có cả thịt bò lẫn một khoanh giò heo trong tô bún của mình.",
        "Three people sit down at a noodle stall in Huế and place three different orders. One likes beef shank, another prefers tendon, and the third would like a slice of pork knuckle along with the beef.",
      ), s.bun],
      [pair(
        "Cả ba tô bún ấy đều có thể được chan từ cùng một nồi nước dùng. Trong nồi, người nấu ninh xương cùng với thịt bò và giò heo, thêm sả cho thơm rồi nêm gia vị. Giữa mùi sả và vị ngọt của nước hầm còn có hương vị của ruốc, một thứ mắm quen thuộc của xứ Huế.",
        "The broth for all three bowls can come from the same pot. Bones, beef and pork knuckles simmer together with lemongrass. Among the seasonings is ruốc, a local shrimp paste whose distinctive flavour comes through alongside the sweetness of the stock.",
      ), s.bun, s.ruoc],
      [pair(
        "Đến khi dọn bún, người bán mới lựa từng phần thịt theo ý khách, xếp lên trên những sợi bún gạo rồi chan nước dùng nóng. Cũng từ đây mà mỗi tô có một tên gọi riêng, từ bún bò bắp, bún gân cho đến bún bò giò heo.",
        "When it’s time to serve, the cook lays each person’s choice of meat over rice noodles and ladles the hot broth on top. Those choices give the dishes their names, from bún bò bắp with its slices of beef shank to bún gân with tendon. The customer who wants both beef and pork has ordered bún bò giò heo.",
      ), s.bun],
    ],
    checks: [
      {
        label: pair("Ba lựa chọn", "Three orders"),
        explanation: pair("Người đầu chọn bắp bò, người thứ hai chọn gân, người còn lại chọn cả bò và giò heo.", "The first order is shank, the second tendon and the third beef with pork knuckle."),
        prompts: [
          [1, pair("Người đầu chọn phần nào?", "What did the first diner order?")],
          [1, pair("Người thứ hai thích phần nào?", "What did the second diner prefer?")],
        ],
        choices: [pair("Bắp bò", "Beef shank"), pair("Gân", "Tendon"), pair("Giò heo", "Pork knuckle"), pair("Chả cua", "Crab cake")],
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
        explanation: pair("Phần thịt tạo nên tên riêng của từng tô, dù nước dùng nóng có thể được chan từ cùng một nồi.", "Different cuts give the bowls their names even when the hot broth comes from the same pot."),
        prompts: [
          [3, pair("Điều gì tạo nên tên riêng của ba tô?", "What distinguishes the names of the bowls?")],
          [3, pair("Thứ gì được chan sau khi xếp thịt?", "What is poured in after the meat?")],
        ],
        choices: [pair("Phần thịt", "Choice of meat"), pair("Nước dùng nóng", "Hot broth"), pair("Rau thơm", "Herbs"), pair("Kích thước tô", "Bowl size")],
      },
    ],
  },
  {
    slug: "com-hen",
    name: pair("Cơm hến", "Cơm hến"),
    summary: pair("Một nóng, một nguội", "Hot broth, cool rice"),
    paragraphs: [
      [pair(
        "Trong một tô cơm hến ở Huế, có một sự kết hợp khá lạ giữa phần cơm đã để nguội và nước luộc hến còn nóng hổi. Phải đến khi sắp ăn, hai thứ ấy mới gặp nhau trong tô.",
        "In a bowl of cơm hến in Huế, the rice has been left to cool while the pot of clam broth is still steaming. The two come together just as the meal is about to be served.",
      ), s.comHen],
      [pair(
        "Trên lớp cơm nguội là những con hến nhỏ xíu được xào cùng miến, măng khô và thịt heo thái chỉ. Bên cạnh rau sống còn có cả một loạt thức ăn kèm, mỗi thứ góp vào tô cơm một chút vị riêng. Chỉ tính riêng những thứ ăn giòn đã có bánh tráng nướng bóp vụn, đậu phộng rang giã dập và tóp mỡ.",
        "Tiny clams stir-fried with glass noodles, dried bamboo shoots and fine strips of pork sit on top of the rice. Fresh greens go in alongside an assortment of toppings. Even the crunch comes from several different places: pieces of toasted rice cracker, roughly crushed roasted peanuts and crisp pork cracklings.",
      ), s.comHen],
      [pair(
        "Khi mọi thứ đã sẵn sàng, người bán múc một gáo nước luộc hến còn bốc khói chan vào tô. Nước hến có màu trắng hơi đục, thoảng mùi gừng giã nhỏ. Lúc ấy, trong cùng một muỗng cơm, người ăn có thể cảm nhận được cả vị ngọt của nước hến lẫn cái giòn của những miếng bánh tráng vừa chạm nước.",
        "Once everything is in place, the seller reaches for a ladleful of the hot broth the clams cooked in. It’s slightly cloudy and fragrant with crushed ginger. In that first spoonful, you can taste the sweetness of the broth while the crackers still have a little crunch.",
      ), s.comHen],
    ],
    checks: [
      {
        label: pair("Nóng và nguội", "Hot and cool"),
        explanation: pair("Cơm được để nguội, còn nước luộc hến vẫn nóng khi chan vào tô.", "The rice has cooled by the time the steaming clam broth is added."),
        prompts: [
          [1, pair("Thành phần nào đã nguội?", "Which ingredient has cooled?")],
          [1, pair("Thành phần nào còn nóng?", "What is still steaming?")],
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
          [3, pair("Thứ gì tạo hương trong nước hến?", "What scents the clam broth?")],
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
        "Một mẹt bánh bèo Huế trông khá vui mắt với những chiếc chén nhỏ xếp sát bên nhau, mỗi chén đựng vừa một chiếc bánh trắng mỏng, bên trên điểm chút màu của tôm.",
        "A tray of bánh bèo in Huế is crowded with little bowls, each holding a single thin white rice cake with a touch of colour from the shrimp on top.",
      ), s.banhBeo, s.banhMan],
      [pair(
        "Ít ai để ý rằng những chiếc chén ấy đã theo người làm bánh từ lúc pha bột cho đến khi dọn bánh ra mời khách. Gạo được xay thành bột mịn rồi hòa với nước. Khi bột đã vừa độ, người làm bánh múc từng ít một vào chén, xếp lên vỉ và đem hấp.",
        "Those bowls have been in use since the batter was mixed. The cook stirs finely ground rice into water and, once the batter is ready, spoons a little into each bowl. The bowls then sit side by side on a steaming rack.",
      ), s.banhBeo],
      [pair(
        "Dưới sức nóng của hơi nước, lớp bột lỏng dần chín thành chiếc bánh mang hình dáng của lòng chén. Người làm bánh rắc tôm giã nhỏ lên mặt, có khi thêm cả tóp mỡ. Lúc ăn, chỉ cần chan thêm chút nước mắm ngọt là có thể thưởng thức bánh ngay trong chiếc chén dùng để hấp.",
        "As the batter cooks, each cake takes the shape of the bowl it sits in. The cook scatters finely crushed shrimp over the surface, sometimes adding crisp pork cracklings. With a little sweetened fish sauce, the cake is ready to eat straight from the bowl it steamed in.",
      ), s.banhBeo, s.banhMan],
      [pair(
        "Cứ thế, những chiếc chén nhỏ trên mẹt vơi dần, còn bên cạnh người ăn lại có thêm một chồng chén con.",
        "As the tray empties, a little stack of bowls grows beside each diner.",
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
          [3, pair("Thứ gì được giã nhỏ rắc lên trên?", "What is crushed and sprinkled on top?")],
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
        "Khi mở gói bánh nậm vừa hấp chín, mùi thơm của lá chuối hay lá dong hòa cùng mùi thơm của nhân tôm thịt. Nằm gọn trên mặt lá là chiếc bánh hình chữ nhật, lớp bột trắng mỏng trải đều ra hai bên phần nhân ở giữa.",
        "As a parcel of freshly steamed bánh nậm opens, the scent of the banana or dong leaf mingles with that of warm shrimp and pork. A thin rectangle of white rice cake lies flat against the leaf, spreading out evenly on either side of a strip of filling.",
      ), s.banhNam, s.banhMan],
      [pair(
        "Để có được lớp bánh mềm mịn ấy, người làm bánh hòa bột gạo với nước rồi khuấy đều trên bếp. Khi bột vừa hơi sánh lại thì tắt bếp. Phần nhân gồm tôm và thịt băm nhỏ, được ướp gia vị rồi xào chín trước khi gói.",
        "To get that soft, smooth texture, the cook stirs rice flour and water over the heat, taking the mixture off just as it starts to thicken. The finely chopped shrimp and pork are seasoned and cooked separately.",
      ), s.banhNam],
      [pair(
        "Mỗi chiếc bánh chỉ cần một ít bột trải lên lá, thêm một đường nhân ở giữa. Có một động tác rất khéo mà người gói thực hiện khi phần bột đã nằm khuất bên trong. Họ dùng tay vuốt nhẹ bên ngoài gói lá, dàn cho bột mỏng đều rồi mới xếp bánh vào nồi hấp.",
        "Only a little rice paste goes onto each leaf, with a line of filling down the middle. One of the most delicate steps comes after the leaf has been folded and the cook can no longer see the paste. A gentle sweep of the hand over the parcel spreads it into an even layer before the cakes go into the steamer.",
      ), s.banhNam, s.banhMan],
    ],
    checks: [
      {
        label: pair("Bột và nhân", "Paste and filling"),
        explanation: pair("Bột gạo được khuấy trên bếp, trong khi tôm thịt được xào riêng.", "The rice paste thickens over heat while the shrimp and pork cook separately."),
        prompts: [
          [2, pair("Bột nào được khuấy trên bếp?", "Which flour is stirred over heat?")],
          [2, pair("Phần nào được xào riêng?", "What is cooked separately in a pan?")],
        ],
        choices: [pair("Bột gạo", "Rice flour"), pair("Tôm và thịt", "Shrimp and pork"), pair("Bột mì", "Wheat flour"), pair("Đậu xanh", "Mung beans")],
      },
      {
        label: pair("Hình dáng", "Shape"),
        explanation: pair("Nhân nằm dọc giữa lớp bột hình chữ nhật.", "A line of filling runs down the centre of the rectangular cake."),
        prompts: [
          [1, pair("Bánh có hình gì khi mở lá?", "What shape does the unwrapped cake have?")],
          [3, pair("Nhân được đặt ở đâu?", "Where is the filling placed?")],
        ],
        choices: [pair("Hình chữ nhật", "Rectangle"), pair("Dọc giữa lá", "Along the middle"), pair("Hình tròn", "Circle"), pair("Sát mép lá", "At the edge")],
      },
      {
        label: pair("Gói bánh", "Folding the parcel"),
        explanation: pair("Người làm vuốt ngoài lá cho bột dàn đều rồi mới hấp.", "The cook smooths the parcel to spread the paste before steaming it."),
        prompts: [
          [3, pair("Động tác nào giúp bột dàn đều?", "What spreads the paste evenly?")],
          [3, pair("Sau khi gói, bánh được làm chín bằng cách nào?", "How is the parcel cooked?")],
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
        "Trong những món bánh thường được dọn cùng nhau ở Huế, bánh bột lọc rất dễ nhận ra nhờ lớp vỏ dai và trong, để lộ cả phần nhân bên dưới. Có chiếc nằm gọn trong gói lá chuối, có chiếc lại được bày thẳng lên đĩa, cong cong như một mảnh vỏ sò.",
        "Among the small cakes and dumplings served together in Huế, bánh bột lọc stands out for its chewy, translucent dough. Some arrive in neat banana-leaf parcels, while others sit on the plate in little curves like seashells.",
      ), s.locGoi, s.locTran],
      [pair(
        "Với bánh lọc gói, người làm bánh đặt bột năng cùng tôm và thịt ba chỉ đã rim lên lá chuối, cuốn thành từng gói dài rồi đem hấp. Đến lúc ăn, bóc lớp lá ra mới thấy chiếc bánh bên trong.",
        "For the wrapped version, the cook rolls tapioca dough, shrimp and braised pork belly into long banana-leaf parcels and steams them. You get your first glimpse of the dumpling as you peel back the leaf.",
      ), s.locGoi],
      [pair(
        "Còn để làm bánh lọc trần, người thợ chia bột thành từng phần nhỏ, cán mỏng rồi đặt nhân vào giữa. Họ gập miếng bột lại và miết cho hai mép dính vào nhau. Đường viền cong vừa tạo dáng cho chiếc bánh, vừa giữ nhân nằm gọn bên trong khi thả bánh vào nước sôi.",
        "For bánh lọc trần, the unwrapped kind, the cook rolls out small pieces of dough, places the filling in the middle and folds each piece over. Pressing the edges together gives the dumpling its distinctive curve and seals the filling inside as it cooks in boiling water.",
      ), s.locTran],
      [pair(
        "Qua lớp bột đã chín trong, có khi hiện ra một con tôm, có khi lại là màu vàng của nhân đậu xanh.",
        "As the dough turns translucent, a shrimp may come into view, or perhaps the yellow of a mung bean filling.",
      ), s.locTran],
    ],
    checks: [
      {
        label: pair("Hai kiểu bánh", "Two shapes"),
        explanation: pair("Bánh gói cuốn dài trong lá, bánh trần có đường viền cong như vỏ sò.", "The wrapped version forms a long parcel, while the bare dumpling curves like a shell."),
        prompts: [
          [2, pair("Bánh nào được cuốn dài trong lá?", "Which dumpling comes in a long leaf parcel?")],
          [3, pair("Bánh nào có mép cong như vỏ sò?", "Which one curves like a seashell?")],
        ],
        choices: [pair("Bánh lọc gói", "Wrapped bánh lọc"), pair("Bánh lọc trần", "Unwrapped bánh lọc"), pair("Bánh bèo", "Bánh bèo"), pair("Bánh nậm", "Bánh nậm")],
      },
      {
        label: pair("Bánh lọc gói", "Wrapped dumplings"),
        explanation: pair("Bột năng cùng nhân tôm thịt được cuốn trong lá chuối.", "Banana leaves enclose the tapioca dough and the shrimp and pork filling."),
        prompts: [
          [2, pair("Lá gì dùng để gói bánh lọc?", "Which leaf wraps the dumpling?")],
          [2, pair("Bột gì dùng cho bánh lọc gói?", "Which starch is used for the wrapped version?")],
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
        "Trong chén chè nhãn bọc hạt sen, những quả nhãn trông như vẫn còn nguyên hạt. Mãi đến khi cắn qua lớp cùi ngọt, người ăn mới cảm nhận được vị bùi của hạt sen mềm nằm ở chỗ vốn là chiếc hạt nhãn cứng.",
        "The longans in a bowl of chè nhãn bọc hạt sen look as though they still have their seeds. Bite through the sweet flesh, though, and where you’d expect a hard longan seed, there’s a tender lotus seed with a delicate, nutty flavour.",
      ), s.che],
      [pair(
        "Để có được sự kết hợp ấy, người nấu chè bóc vỏ hạt sen tươi, lấy tim sen ra rồi rửa sạch, hấp chín và rim với đường. Phần nhãn cũng cần được bóc thật khéo để sau khi lấy hạt ra, lớp cùi vẫn còn đủ nguyên vẹn mà ôm lấy hạt sen.",
        "The cook peels fresh lotus seeds, removes their centres, then rinses, steams and simmers them with sugar. Preparing the longans takes a delicate touch. Each seed has to come out with the flesh still intact enough to hold a lotus seed in its place.",
      ), s.che],
      [pair(
        "Cách giấu một hương vị bên trong một hương vị khác còn gặp ở món chè bột lọc. Cùng một lớp bột dẻo dai, người nấu có thể bọc vào giữa một hạt đậu phộng rang, một miếng dừa hoặc một miếng thịt heo quay thái hạt lựu.",
        "Another Huế dessert, chè bột lọc, also hides one flavour inside another. The same chewy tapioca dough can hold a roasted peanut, a piece of coconut or a tiny cube of roast pork.",
      ), s.che],
      [pair(
        "Ở món chè bột lọc bọc heo quay, vị mặn của thịt quyện với vị ngọt thanh của đường phèn và chút gừng thơm trong nước chè.",
        "In the roast pork version, the savoury filling meets the gentle sweetness of rock sugar and the warmth of ginger in the syrup. It’s an unexpected place to find a taste of roast pork.",
      ), s.che, s.cheHeoQuay],
    ],
    checks: [
      {
        label: pair("Thay hạt", "A seed swap"),
        explanation: pair("Cùi nhãn được giữ nguyên để ôm lấy hạt sen thay cho hạt nhãn.", "Intact longan flesh holds a lotus seed in place of the original seed."),
        prompts: [
          [1, pair("Thứ gì thay hạt nhãn cứng?", "What replaces the hard longan seed?")],
          [2, pair("Phần nào của quả nhãn bọc hạt sen?", "What surrounds the lotus seed?")],
        ],
        choices: [pair("Hạt sen", "Lotus seed"), pair("Cùi nhãn", "Longan flesh"), pair("Hạt đậu phộng", "Peanut"), pair("Vỏ nhãn", "Longan peel")],
      },
      {
        label: pair("Hai cách bọc", "Two casings"),
        explanation: pair("Nhãn bọc hạt sen rim đường. Viên chè bột lọc có lớp ngoài bằng bột dẻo.", "Longans hold lotus seeds simmered with sugar. Tapioca dough makes a chewy shell for other fillings."),
        prompts: [
          [2, pair("Hạt sen được rim với gì?", "What are the lotus seeds simmered with?")],
          [3, pair("Thứ gì tạo lớp vỏ dai cho viên chè?", "What forms the chewy casing?")],
        ],
        choices: [pair("Đường", "Sugar"), pair("Bột lọc", "Tapioca dough"), pair("Lá sen", "Lotus leaf"), pair("Muối", "Salt")],
      },
      {
        label: pair("Vị mặn trong chè", "A savoury surprise"),
        explanation: pair("Heo quay mang vị mặn, còn nước chè thơm gừng và ngọt vị đường phèn.", "Roast pork brings a savoury note to a syrup flavoured with ginger and rock sugar."),
        prompts: [
          [4, pair("Nhân nào mang vị mặn?", "Which filling tastes savoury?")],
          [4, pair("Thứ gì tạo hương thơm trong nước chè heo quay?", "What scents the roast pork dessert syrup?")],
        ],
        choices: [pair("Heo quay", "Roast pork"), pair("Gừng", "Ginger"), pair("Dừa", "Coconut"), pair("Hoa hồi", "Star anise")],
      },
    ],
  },
]);
