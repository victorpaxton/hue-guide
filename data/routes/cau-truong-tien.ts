import type { QuizQuestion, Source, Stop } from "@/types/heritage";

import { buildStory, pair } from "../story";

const bridge: Source = {
  publisher: "Thanh Niên",
  title: "Thanh Niên — Cầu Trường Tiền",
  url: "https://thanhnien.vn/cau-truong-tien-185230506232610308.htm",
};
const terms: Source = {
  publisher: "Thanh Niên",
  title: "Thanh Niên — Lắt léo chữ nghĩa: Cầu Trường Tiền sáu vài mười hai nhịp?",
  url: "https://thanhnien.vn/lat-leo-chu-nghia-cau-truong-tien-sau-vai-muoi-hai-nhip-1851067858.htm",
};
const repairs: Source = {
  publisher: "Tuổi Trẻ · Vietnam.vn",
  title: "Tuổi Trẻ — Diện mạo cầu Trường Tiền sau khi sửa chữa có gì mới?",
  url: "https://www.vietnam.vn/dien-mao-cau-truong-tien-sau-khi-sua-chua-co-gi-moi",
};

const { story, question } = buildStory("cau-truong-tien", {
  open: pair(
    "Chào bạn đến với hành trình dọc đường Lê Lợi ở Huế. Hôm nay, chúng ta sẽ đi từ một cây cầu đến hai ngôi trường, ghé một khách sạn, một trung tâm nghệ thuật và một đài tưởng niệm. Ở mỗi nơi, bạn thử để ý xem người Huế gọi nơi ấy là gì. Đôi khi, chỉ một cái tên thôi cũng đủ đưa ta về một thời rất xa.",
    "Welcome to our walk along Lê Lợi Street in Huế. We’ll go from a bridge to a pair of schools, stopping along the way at a hotel, an art centre and a memorial. At each stop, listen for the name people in Huế use for the place. Sometimes a single name can take us a long way back in time."
  ),
  water: pair(
    "Mời bạn chọn một chỗ an toàn trên lối đi bộ. Dưới chân cầu Trường Tiền là sông Hương. Từ đây, hãy nhìn dọc theo những vòm thép nối hai bờ. Nếu có người hỏi cây cầu này có sáu hay mười hai nhịp, bạn sẽ trả lời thế nào?",
    "Find a safe spot on the footpath. The river beneath Trường Tiền Bridge is the Perfume River, the Hương. Look along the steel arches stretching from bank to bank. If someone asked whether this bridge has six spans or twelve, what would you say?"
  ),
  span: pair(
    "Trước khi đếm, mình cần thống nhất sẽ đếm gì. Theo cách giải thích trong chuyên mục Lắt léo chữ nghĩa của báo Thanh Niên, một nhịp là khoảng giữa hai điểm đỡ liền nhau, chẳng hạn hai trụ cầu.",
    "Before we count, let’s agree on what we’re counting. A language column in the newspaper Thanh Niên explains that a span is the distance between two consecutive supports, for instance two neighbouring piers."
  ),
  six: pair(
    "Bạn thử bắt đầu từ mố cầu sát bờ, nhìn đến trụ đầu tiên. Đó là một nhịp. Tiếp tục lần lượt như vậy, qua từng trụ rồi đến mố ở bờ bên kia, bạn sẽ đếm được sáu nhịp.",
    "Start at the abutment on the bank and follow the bridge to the first pier. That’s one span. Carry on from pier to pier, then out to the abutment on the opposite bank. Counting that way gives you six spans."
  ),
  pairs: pair(
    "Bây giờ, chỉ nhìn một nhịp thôi. Ở hai bên có hai kết cấu đỡ, mỗi bên một chiếc, gọi là vì cầu. Sáu nhịp, mỗi nhịp hai vì, vậy là có mười hai vì. Hai con số quen thuộc ấy hóa ra cùng mô tả một cây cầu, nhưng đếm hai thứ khác nhau.",
    "Now focus on just one span. It has a supporting frame on either side. In Vietnamese a frame like this is called a vì cầu. Two frames for each of six spans make twelve. Both numbers describe the same bridge, but they count different things."
  ),
  views: pair(
    "Còn những chỗ lối đi mở rộng ra phía sông thì sao? Đó là các ban công ngắm cảnh. Có mười ban công bố trí ở năm trụ cầu. Nếu đang đứng ở một ban công, bạn hãy thử quay nhìn hai bờ từ chính khoảng dừng ấy.",
    "What about the places where the footpath opens out towards the river? These are viewing balconies. Ten of them are arranged at the five piers. If you’re standing on one, turn and see how much of each bank you can take in from that one spot."
  ),
  first: pair(
    "Những người đi qua cây cầu này thuở ban đầu biết đến một cái tên khác. Theo bài viết về cầu Trường Tiền trên báo Thanh Niên, khi khánh thành năm 1900, cầu mang tên Thành Thái, niên hiệu của vị vua đang trị vì.",
    "The earliest travellers knew another name for this crossing. According to Thanh Niên’s account of the bridge, when it opened in 1900 it bore the name Thành Thái, the reigning emperor’s era name."
  ),
  minister: pair(
    "Đến năm 1919, cầu được đổi tên thành Clemenceau, theo tên thủ tướng Pháp lúc bấy giờ. Bạn thử nhớ tên này cùng với tên Thành Thái. Một người ở kinh đô Huế, một người ở tận nước Pháp.",
    "In 1919 the name changed to Clemenceau, after the French prime minister of the day. Set that name beside Thành Thái for a moment. One takes us to the imperial capital here in Huế, the other all the way to France."
  ),
  lord: pair(
    "Năm 1945, chính phủ Trần Trọng Kim đổi tên cầu một lần nữa, từ Clemenceau thành Nguyễn Hoàng. Lần này, người được nhắc đến là vị chúa Nguyễn đầu tiên.",
    "In 1945 the government of Trần Trọng Kim changed the name again, from Clemenceau to Nguyễn Hoàng. This time the name recalled the first of the Nguyễn lords."
  ),
  name: pair(
    "Vậy còn Trường Tiền? Lần này, bạn đừng tìm tên một nhân vật. Trường Tiền là cách dân gian gọi nơi đúc tiền. Muốn lần theo tên gọi quen thuộc nhất của cầu, ta phải tìm về một nghề.",
    "So what about Trường Tiền? This time, don’t look for a person. Trường Tiền was a popular term for a mint, a place where coins were made. The name most people know leads us back to a trade."
  ),
  mint: pair(
    "Hãy hướng mắt về bờ Bắc sông Hương. Bên ấy từng có một xưởng đúc tiền. Bạn không cần tìm một biển hiệu của xưởng trên bờ để nhận ra dấu vết của nó.",
    "Look towards the north bank of the Perfume River. A mint once stood on that side. You don’t need to find a sign for it on the riverbank to pick up its trail."
  ),
  ferry: pair(
    "Gần xưởng có một bến đò mang tên Trường Tiền. Theo cách kể của Thanh Niên, khi có cầu bắc qua đây, người dân lại dùng cái tên quen thuộc ở bến đò để gọi cầu.",
    "Near the mint was a ferry landing called Trường Tiền. In Thanh Niên’s telling, once a bridge crossed the river here, people carried the familiar name of the landing over to the bridge."
  ),
  trail: pair(
    "Thử kể lại câu chuyện ấy bằng ba hình ảnh. Trước hết là đồng tiền, rồi con đò, cuối cùng là những vòm thép. Mỗi lần gọi tên cây cầu hôm nay, bạn vẫn nhắc đến công việc của những người thợ ở bờ sông thuở trước.",
    "Try telling that story in three images. First a coin, then a ferry, finally those steel arches. Every time you say the bridge’s name, you still refer to the work of the people who once made coins on the riverbank."
  ),
  works: pair(
    "Bản thân cây cầu cũng đã nhiều lần thay đổi. Một cái tên người ta hay nhắc khi kể về những vòm thép này là Eiffel. Theo Thanh Niên, công ty Eiffel của Pháp thực hiện đợt sửa chữa và mở rộng cầu từ năm 1937 đến năm 1939.",
    "The structure itself has changed many times. One name you may hear in connection with the steelwork is Eiffel. Thanh Niên records the French firm Eiffel repairing and widening the bridge between 1937 and 1939."
  ),
  return: pair(
    "Những ban công chúng ta vừa nhìn cũng có một thời gian vắng bóng. Theo nhà nghiên cứu Nguyễn Xuân Hoa trên báo Tuổi Trẻ, sau đợt trùng tu từ năm 1991 đến năm 1995, cả mười ban công đều không còn. Năm 2017, chúng được khôi phục.",
    "Even the balconies we just looked at were absent for a time. Researcher Nguyễn Xuân Hoa told Tuổi Trẻ that all ten were gone after the restoration of 1991 to 1995. The balconies were reinstated in 2017."
  ),
  pause: pair(
    "Có lẽ cách dễ nhất để hiểu giá trị của những ban công ấy là thử làm hai việc. Nhìn thẳng về đầu cầu như khi bạn đang vội sang sông. Rồi quay về phía mặt nước. Vẫn trên cùng một cây cầu, giờ bạn có một chỗ để dừng lại nhìn Huế.",
    "Perhaps the simplest way to appreciate the balconies is to try two things. Look straight ahead as if you were in a hurry to cross. Then turn towards the water. The very same bridge now gives you a place to pause and look at Huế."
  ),
  close: pair(
    "Khi sẵn sàng, mời bạn đi về phía bờ Nam và đường Lê Lợi. Điểm dừng tiếp theo là khách sạn Saigon Morin.",
    "When you’re ready, head towards the south bank and Lê Lợi Street. Our next stop is the Saigon Morin Hotel."
  ),
});

const quiz: QuizQuestion[] = [
  question("place", "water",
    pair("Cầu Trường Tiền bắc qua dòng sông nào?", "Which river does Trường Tiền Bridge cross?"),
    [pair("Sông Hương", "Perfume River"), pair("Sông Hàn", "Hàn River"), pair("Sông Thu Bồn", "Thu Bồn River"), pair("Sông Lam", "Lam River")],
    pair("Hai bờ nối với nhau ở đây là hai bờ sông Hương.", "The steel arches link the banks of the Perfume River.")),
  question("meaning", "span",
    pair("Để đếm nhịp, bạn cần nhìn vào đâu?", "What do you count to find the spans?"),
    [pair("Khoảng giữa các điểm đỡ liền nhau", "Gaps between consecutive supports"), pair("Từng thanh thép", "Individual steel bars"), pair("Các ban công", "Viewing balconies"), pair("Các bóng đèn", "Lights")],
    pair("Một nhịp nối hai điểm đỡ kế tiếp nhau.", "A span runs from one support to the next.")),
  question("place", "six",
    pair("Có bao nhiêu nhịp từ bờ này sang bờ kia?", "How many spans take you across the river?"),
    [pair("6", "6"), pair("5", "5"), pair("10", "10"), pair("12", "12")],
    pair("Đếm theo chiều dài cầu cho kết quả sáu nhịp.", "Six spans run end to end.")),
  question("meaning", "pairs",
    pair("Con số mười hai chỉ gì trong cách đếm này?", "What does twelve count here?"),
    [pair("Các vì cầu", "Supporting frames"), pair("Các nhịp", "Spans"), pair("Các trụ giữa sông", "River piers"), pair("Các ban công", "Balconies")],
    pair("Mỗi nhịp có một vì ở mỗi bên.", "There is a frame on each side of each span.")),
  question("place", "views",
    pair("Mười ban công được bố trí ở đâu?", "Where are the ten viewing balconies grouped?"),
    [pair("Tại năm trụ cầu", "At the five piers"), pair("Ở hai mố cầu", "At the two abutments"), pair("Trên đỉnh vòm", "On top of the arches"), pair("Ở bến đò", "At the ferry landing")],
    pair("Các trụ giữa sông cũng là những điểm dừng ngắm cảnh.", "The piers mark places to pause and look out.")),
  question("history", "first",
    pair("Tên nào gắn với lễ khánh thành theo Thanh Niên?", "Which name does Thanh Niên associate with the opening?"),
    [pair("Thành Thái", "Thành Thái"), pair("Nguyễn Hoàng", "Nguyễn Hoàng"), pair("Clemenceau", "Clemenceau"), pair("Khải Định", "Khải Định")],
    pair("Cầu mang niên hiệu Thành Thái khi khánh thành.", "The opening name came from Thành Thái’s reign.")),
  question("history", "minister",
    pair("Tên nào của cầu lấy theo một thủ tướng Pháp?", "Which bridge name honoured a French prime minister?"),
    [pair("Clemenceau", "Clemenceau"), pair("Thành Thái", "Thành Thái"), pair("Nguyễn Hoàng", "Nguyễn Hoàng"), pair("Trường Tiền", "Trường Tiền")],
    pair("Clemenceau là tên được đặt năm 1919.", "The bridge took the name Clemenceau in 1919.")),
  question("history", "lord",
    pair("Tên nào thay cho Clemenceau năm 1945?", "Which name replaced Clemenceau in 1945?"),
    [pair("Nguyễn Hoàng", "Nguyễn Hoàng"), pair("Thành Thái", "Thành Thái"), pair("Gia Long", "Gia Long"), pair("Trần Trọng Kim", "Trần Trọng Kim")],
    pair("Chính phủ Trần Trọng Kim chọn tên Nguyễn Hoàng.", "Trần Trọng Kim’s government chose Nguyễn Hoàng.")),
  question("meaning", "name",
    pair("Trường Tiền nghĩa là gì trong câu chuyện?", "What does Trường Tiền mean here?"),
    [pair("Nơi đúc tiền", "A mint"), pair("Nơi thu thuế", "A tax office"), pair("Kho lương", "A granary"), pair("Trạm chuyển thư", "A post station")],
    pair("Tên gọi gợi lại nghề đúc tiền.", "The name recalls the making of coins.")),
  question("place", "mint",
    pair("Xưởng đúc tiền được nhắc đến ở bờ nào?", "On which bank was the mint?"),
    [pair("Bờ Bắc", "North bank"), pair("Bờ Nam", "South bank"), pair("Giữa sông", "Midstream"), pair("Trên cầu", "On the bridge")],
    pair("Câu chuyện đưa ta về bờ Bắc sông Hương.", "The trail leads to the north bank of the Perfume River.")),
  question("place", "ferry",
    pair("Địa điểm nào gần xưởng cũng mang tên Trường Tiền?", "Which place near the mint also bore the name Trường Tiền?"),
    [pair("Bến đò", "Ferry landing"), pair("Trường học", "School"), pair("Nhà hát", "Theatre"), pair("Khách sạn", "Hotel")],
    pair("Bến đò là mắt xích giữa xưởng và cầu.", "The ferry landing links the mint to the bridge.")),
  question("meaning", "trail",
    pair("Trình tự nào kể đúng nguồn gốc tên dân gian?", "Which sequence traces the popular name?"),
    [pair("Xưởng, bến đò, cầu", "Mint, landing, bridge"), pair("Cầu, xưởng, bến đò", "Bridge, mint, landing"), pair("Bến đò, cầu, xưởng", "Landing, bridge, mint"), pair("Cầu, bến đò, xưởng", "Bridge, landing, mint")],
    pair("Tên gọi đi từ nghề bên sông đến hai cách qua sông.", "A riverside trade gave its name to two ways of crossing.")),
  question("history", "works",
    pair("Công ty Eiffel làm gì trong đợt 1937–1939?", "What did the Eiffel company do in 1937–39?"),
    [pair("Sửa và mở rộng cầu", "Repaired and widened the bridge"), pair("Đặt tên cầu", "Named the bridge"), pair("Lắp đèn đổi màu", "Installed changing lights"), pair("Lập xưởng đúc", "Opened the mint")],
    pair("Đây là đợt cải tạo sau khi cầu đã khánh thành.", "This work came after the bridge had opened.")),
  question("history", "return",
    pair("Chi tiết nào được khôi phục năm 2017?", "What was reinstated in 2017?"),
    [pair("Mười ban công", "Ten balconies"), pair("Bến đò", "The ferry landing"), pair("Xưởng đúc", "The mint"), pair("Tên Clemenceau", "The name Clemenceau")],
    pair("Những chỗ dừng ngắm sông đã trở lại.", "The riverside viewpoints returned.")),
  question("meaning", "pause",
    pair("Ngoài việc qua sông, ban công giúp người đi bộ làm gì?", "What else do the balconies let pedestrians do?"),
    [pair("Dừng lại ngắm sông", "Pause and take in the river"), pair("Xuống đò", "Board a ferry"), pair("Đổi tiền", "Exchange money"), pair("Lên đỉnh vòm", "Climb the arches")],
    pair("Lối qua sông cũng là nơi ngắm cảnh.", "The crossing doubles as a viewpoint.")),
];

export const cauTruongTien: Stop = {
  id: "le-loi-hue.cau-truong-tien",
  order: 1,
  name: pair("Cầu Trường Tiền", "Trường Tiền Bridge"),
  summary: pair("Thử đếm nhịp cầu rồi lần theo cái tên từ một xưởng đúc tiền đến bến đò bên sông.", "Count the spans and trace the bridge’s name back to a mint and a ferry landing."),
  story,
  facts: [
    {
      label: pair("Sáu hay mười hai?", "Six or twelve?"),
      value: pair("Cầu có sáu nhịp, mỗi nhịp có hai vì, tổng cộng mười hai vì.", "The bridge has six spans with two frames each, twelve frames in all."),
      sources: [terms],
    },
    {
      label: pair("Tên bến đò", "A ferry landing’s name"),
      value: pair("Tên Trường Tiền gắn với bến đò gần một xưởng đúc tiền bên bờ Bắc.", "Trường Tiền recalls a ferry landing near a mint on the north bank."),
      sources: [bridge, terms],
    },
    {
      label: pair("Những ban công trở lại", "The balconies return"),
      value: pair("Mười ban công ngắm cảnh tại năm trụ cầu được khôi phục năm 2017.", "Ten viewing balconies at five piers were reinstated in 2017."),
      sources: [repairs],
    },
  ],
  suggestedQuestions: [
    pair("Phân biệt nhịp và vì cầu thế nào?", "How do spans differ from frames?"),
    pair("Tên Trường Tiền từ đâu mà có?", "Where did the name Trường Tiền come from?"),
    pair("Cầu từng có những tên nào?", "What other names has the bridge had?"),
  ],
  quiz,
  coords: { latitude: 16.468896, longitude: 107.588858 },
  coordsVerified: false,
  triggerRadiusM: 45,
  sources: [bridge, terms, repairs],
};
