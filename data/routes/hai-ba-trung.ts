import type { QuizQuestion, Source, Stop } from "@/types/heritage";

import { buildStory, pair } from "../story";

const centenary: Source = {
  publisher: "Tuổi Trẻ",
  title: "Tuổi Trẻ — 100 năm một mái trường hồng Đồng Khánh - Hai Bà Trưng",
  url: "https://tuoitre.vn/100-nam-mot-mai-truong-hong-dong-khanh-hai-ba-trung-1274069.htm",
};
const reunion: Source = {
  publisher: "Thanh Niên",
  title: "Thanh Niên — Trường Đồng Khánh - Hai Bà Trưng tròn 100 tuổi",
  url: "https://thanhnien.vn/truong-dong-khanh-hai-ba-trung-tron-100-tuoi-185636131.htm",
};
const neighbours: Source = {
  publisher: "Tiền Phong · Vietnam.vn",
  title: "Tiền Phong — 130 năm trường Quốc Học Huế: 'Trường anh, trường em…'",
  url: "https://www.vietnam.vn/130-nam-truong-quoc-hoc-hue-truong-anh-truong-em",
};

const { story, question } = buildStory("hai-ba-trung", {
  gate: pair(
    "Mời bạn dừng trên vỉa hè, chừa lối ra vào cho học sinh. Ngôi trường trước mặt chúng ta mang tên Hai Bà Trưng. Nhưng nếu hỏi một người từng là nữ sinh ở đây cách nay nhiều thập kỷ rằng bà học trường nào, bạn có thể nghe một cái tên khác, Đồng Khánh.",
    "Please stay on the pavement and leave the entrance clear for students. The school in front of us is called Hai Bà Trưng. But if you asked a woman who studied here many decades ago where she went to school, you might hear a different name: Đồng Khánh."
  ),
  neighbour: pair(
    "Đi thêm một đoạn theo đường Lê Lợi, bạn sẽ đến trường Quốc Học. Hai trường gần nhau đến mức, như báo Tiền Phong kể lại, chỉ có một con đường nhỏ ngăn cách. Mời bạn cứ đứng ở đây một lát. Chính khoảng cách ngắn ấy giúp ta hiểu câu chuyện ra đời của Đồng Khánh.",
    "A little farther along Lê Lợi you’ll come to Quốc Học. As Tiền Phong recounts, the two schools were so close that only a small road separated them. Stay here for a moment. That short distance helps explain why Đồng Khánh was built."
  ),
  access: pair(
    "Theo nhà nghiên cứu Nguyễn Đắc Xuân, đầu thế kỷ hai mươi, ngay tại kinh đô Huế cũng còn rất ít phụ nữ được đi học. Trường Quốc Học đã có trước, nhưng thuở ấy dành cho nam sinh. Một cô gái có thể ở rất gần trường mà vẫn chưa có cơ hội vào học ở đó.",
    "Researcher Nguyễn Đắc Xuân explains that in the early twentieth century very few women had access to schooling, even here in the imperial capital. Quốc Học already existed, but at the time it was for boys. A girl could live very close to the school and still have no chance of studying there."
  ),
  edict: pair(
    "Theo lời ông được báo Tuổi Trẻ ghi lại, triều Nguyễn và chính quyền bảo hộ Pháp cùng nhận thấy nhu cầu mở một trường trung học cho nữ giới. Vua Khải Định đã ra chỉ dụ thành lập trường.",
    "In his account for Tuổi Trẻ, both the Nguyễn court and the French protectorate administration saw the need for a secondary school for girls. Emperor Khải Định issued the order to establish it."
  ),
  name: pair(
    "Tên trường lại là tên một vị vua khác, vua Đồng Khánh. Bạn thử tách hai cái tên ra để dễ nhớ. Khải Định gắn với quyết định lập trường, còn Đồng Khánh là cái tên đi cùng nhiều thế hệ nữ sinh.",
    "The new school took the name of another emperor, Đồng Khánh. Keep the two names separate. Khải Định is linked to the decision to found it. Đồng Khánh is the name that generations of girls carried with them."
  ),
  site: pair(
    "Khu đất được chọn ngay cạnh Quốc Học trước đó từng là trại lính thủy quân của triều đình. Vậy là để hình dung nơi đây trước khi có lớp học, ta phải nghĩ đến một doanh trại.",
    "The site chosen beside Quốc Học had been barracks for the imperial navy. So to picture this place before the classrooms arrived, think of a military compound."
  ),
  stone: pair(
    "Ngày 15 tháng 7 năm 1917, vua Khải Định và Toàn quyền Đông Dương Albert Sarraut có mặt tại lễ đặt viên đá đầu tiên. Hãy để ý, đây là ngày đặt đá xây trường. Từ viên đá đầu tiên đến một mái trường còn là cả một quãng thời gian.",
    "On 15 July 1917, Emperor Khải Định and Governor-General Albert Sarraut attended the laying of the foundation stone. Notice what the date marks. There was still some way to go from that first stone to a finished school."
  ),
  builders: pair(
    "Theo Tuổi Trẻ, hàng trăm người thợ Huế đã làm việc dưới sự chỉ huy của nhà thầu người Pháp tên Leroy. Họ mất hai năm để xây dựng ngôi trường.",
    "Tuổi Trẻ describes hundreds of craftspeople from Huế working under a French contractor named Leroy. It took them two years to build the school."
  ),
  lessons: pair(
    "Vậy nữ sinh Đồng Khánh học những gì? Trong dịp kỷ niệm một trăm năm thành lập trường, thầy Ngô Đức Thức, hiệu trưởng lúc bấy giờ, kể rằng bên cạnh các môn văn hóa, học sinh còn học cách quản lý gia đình và chăm sóc trẻ.",
    "What did the girls learn? At the school’s centenary, Ngô Đức Thức, then principal, recalled that alongside academic subjects students learned to manage a household and care for children."
  ),
  aid: pair(
    "Các nữ sinh cũng học phép tắc ứng xử và cả cách cứu thương. Bạn thử dừng lại ở môn học cuối cùng ấy. Trong bao nhiêu điều bạn hình dung về một giờ học của nữ sinh Đồng Khánh, liệu có việc giúp một người bị thương không?",
    "The girls also learned etiquette and first aid. Pause on that last subject for a moment. When you pictured a lesson at Đồng Khánh, did you imagine learning how to help an injured person?"
  ),
  colour: pair(
    "Có một hình ảnh đã đi xa hơn cổng trường. Đó là tà áo dài tím của nữ sinh Đồng Khánh. Bài viết của Tuổi Trẻ gọi hình ảnh ấy là một biểu tượng của thiếu nữ Huế. Chúng ta đang nói về ký ức của một thời, chứ không phải quy định đồng phục hôm nay.",
    "One image travelled well beyond the school gates: Đồng Khánh girls wearing purple áo dài. Tuổi Trẻ describes it as an emblem of young women in Huế. We’re talking about a memory of the school, not a description of today’s uniform rules."
  ),
  artist: pair(
    "Trong số những người từng học sau cánh cổng này có một cái tên bạn vừa nghe trên đường Lê Lợi. Đó là nhà điêu khắc Điềm Phùng Thị. Ở điểm dừng trước ta gặp bà qua tác phẩm, còn ở đây ta gặp bà trong danh sách nữ sinh của trường.",
    "Among the pupils here was someone you just met on Lê Lợi Street: the sculptor Điềm Phùng Thị. At our previous stop we approached her through her work. Here her name appears among former pupils."
  ),
  names: pair(
    "Theo niên biểu Tuổi Trẻ ghi lại, sau năm 1975 trường có một thời mang tên Trưng Trắc. Đến năm 1983, trường đổi tên thành Hai Bà Trưng. Ngày nay, học sinh của trường có cả nam lẫn nữ.",
    "According to the chronology in Tuổi Trẻ, after 1975 the school was known for a time as Trưng Trắc. In 1983 it became Hai Bà Trưng. Today both boys and girls study here."
  ),
  yard: pair(
    "Trong bài tường thuật lễ kỷ niệm năm 2017, phóng viên ghi lại cảnh các nữ sinh Hai Bà Trưng đồng diễn trên sân trường để chào đón các chị Đồng Khánh trở về. Nhiều người trong số các chị lúc ấy đã là bà nội, bà ngoại.",
    "In its report on the 2017 centenary, Tuổi Trẻ describes Hai Bà Trưng pupils performing together in the schoolyard to welcome back their older schoolmates from Đồng Khánh. Many of those returning were already grandmothers."
  ),
  nickname: pair(
    "Bây giờ hãy nhớ lại con đường nhỏ giữa hai trường. Ngày trước, một bên chủ yếu là nam sinh, một bên là nữ sinh. Học trò gọi vui hai nơi là trường anh, trường em. Chút nữa chúng ta sẽ đến Quốc Học. Trước đó, mời bạn dừng ở phía bờ sông, nơi có một công trình cũng mang tên trường trong cách gọi dân gian.",
    "Now think back to the little road between the schools. With mostly boys on one side and girls on the other, pupils jokingly called them trường anh, trường em, like an older brother’s school and a younger sister’s. We’ll reach Quốc Học shortly. First we’ll pause by the river, at a monument that has borrowed the school’s name."
  ),
});

const quiz: QuizQuestion[] = [
  question("place", "gate",
    pair("Ngôi trường Đồng Khánh ở Huế ngày nay mang tên gì?", "What is Huế’s Đồng Khánh School called today?"),
    [pair("Hai Bà Trưng", "Hai Bà Trưng"), pair("Quốc Học", "Quốc Học"), pair("Bá Công", "Bá Công"), pair("Trưng Vương", "Trưng Vương")],
    pair("Đó là hai tên ở hai thời kỳ của cùng một trường.", "The two names belong to the same school at different times.")),
  question("place", "neighbour",
    pair("Trường nào nằm bên kia con đường nhỏ cạnh Đồng Khánh?", "Which school stood across a small road from Đồng Khánh?"),
    [pair("Quốc Học", "Quốc Học"), pair("Bá Công", "Bá Công"), pair("Đại học Y khoa", "Medical school"), pair("Trường Nghệ thuật", "School of Art")],
    pair("Quốc Học là trường láng giềng.", "Quốc Học was the neighbouring school.")),
  question("meaning", "access",
    pair("Vì sao có Quốc Học rồi mà nữ sinh vẫn cần một trường riêng?", "Why was another school needed despite the presence of Quốc Học?"),
    [pair("Quốc Học lúc ấy dành cho nam sinh", "Quốc Học was then for boys"), pair("Quốc Học ở xa Huế", "Quốc Học was far from Huế"), pair("Quốc Học đã đóng cửa", "Quốc Học had closed"), pair("Quốc Học chỉ dạy nghề", "Quốc Học only taught trades")],
    pair("Gần trường chưa có nghĩa là được vào học.", "Living nearby did not mean being eligible to enrol.")),
  question("history", "edict",
    pair("Vua nào ra chỉ dụ lập trường nữ trung học?", "Who issued the order to establish the girls’ school?"),
    [pair("Khải Định", "Khải Định"), pair("Đồng Khánh", "Đồng Khánh"), pair("Thành Thái", "Thành Thái"), pair("Gia Long", "Gia Long")],
    pair("Khải Định là người ra chỉ dụ, khác với vị vua trường mang tên.", "The emperor who issued the order was not the one the school was named after.")),
  question("history", "name",
    pair("Tên trường ban đầu được lấy theo vị vua nào?", "Which emperor gave the school its original name?"),
    [pair("Đồng Khánh", "Đồng Khánh"), pair("Khải Định", "Khải Định"), pair("Bảo Đại", "Bảo Đại"), pair("Tự Đức", "Tự Đức")],
    pair("Nhiều thế hệ tự gọi mình là nữ sinh Đồng Khánh.", "Generations remembered themselves as Đồng Khánh girls.")),
  question("place", "site",
    pair("Khu đất được chọn từng là gì?", "What previously occupied the chosen site?"),
    [pair("Trại thủy quân", "Naval barracks"), pair("Xưởng đúc tiền", "A mint"), pair("Nhà hát", "A theatre"), pair("Thư viện", "A library")],
    pair("Trại lính thủy quân có trước ngôi trường.", "The naval barracks predated the school.")),
  question("history", "stone",
    pair("Mốc tháng 7 năm 1917 ghi nhận việc gì?", "What happened in July 1917?"),
    [pair("Đặt viên đá đầu tiên", "The foundation stone was laid"), pair("Đổi tên Hai Bà Trưng", "The name changed to Hai Bà Trưng"), pair("Hội trường trăm năm", "The centenary reunion"), pair("Hoàn tất xây dựng", "Construction ended")],
    pair("Đó là lễ đặt đá, không phải ngày hoàn thành.", "The ceremony marked the beginning of construction, not its end.")),
  question("history", "builders",
    pair("Đội thợ Huế xây trường trong bao lâu?", "How long did the Huế builders take?"),
    [pair("Hai năm", "Two years"), pair("Hai tháng", "Two months"), pair("Năm năm", "Five years"), pair("Mười năm", "Ten years")],
    pair("Hàng trăm người thợ làm việc trong hai năm.", "Hundreds of local workers spent two years on the project.")),
  question("meaning", "lessons",
    pair("Nhóm kỹ năng nào được dạy bên cạnh các môn văn hóa?", "What skills were taught alongside academic subjects?"),
    [pair("Quản lý gia đình và chăm sóc trẻ", "Household management and childcare"), pair("Đóng tàu và đi biển", "Shipbuilding and navigation"), pair("In báo và phát thanh", "Printing and broadcasting"), pair("Đúc tiền và luyện kim", "Minting and metallurgy")],
    pair("Chương trình có những việc thực hành trong gia đình.", "The curriculum included practical household skills.")),
  question("meaning", "aid",
    pair("Môn nào giúp học sinh hỗ trợ người bị thương?", "Which subject prepared pupils to help an injured person?"),
    [pair("Cứu thương", "First aid"), pair("Phép ứng xử", "Etiquette"), pair("Hội họa", "Painting"), pair("Âm nhạc", "Music")],
    pair("Cứu thương là một kỹ năng thực hành được thầy hiệu trưởng nhắc lại.", "The principal included first aid among practical lessons.")),
  question("meaning", "colour",
    pair("Hình ảnh nào trở thành biểu tượng trong ký ức về nữ sinh Huế?", "Which image became emblematic of Huế schoolgirls?"),
    [pair("Áo dài tím", "Purple áo dài"), pair("Áo khoác đỏ", "Red jackets"), pair("Khăn xanh", "Blue scarves"), pair("Mũ trắng", "White caps")],
    pair("Tà áo tím gắn với hình ảnh nữ sinh Đồng Khánh một thời.", "Purple áo dài became associated with generations of Đồng Khánh girls.")),
  question("place", "artist",
    pair("Ai nối ngôi trường với trung tâm nghệ thuật vừa ghé?", "Who links the school to our last stop?"),
    [pair("Điềm Phùng Thị", "Điềm Phùng Thị"), pair("Thái Kim Lan", "Thái Kim Lan"), pair("Hà Thanh", "Hà Thanh"), pair("Tân Nhân", "Tân Nhân")],
    pair("Nhà điêu khắc là cựu nữ sinh Đồng Khánh.", "The sculptor was a former pupil.")),
  question("history", "names",
    pair("Tên nào nằm giữa Đồng Khánh và Hai Bà Trưng theo Tuổi Trẻ?", "Which name came between Đồng Khánh and Hai Bà Trưng according to Tuổi Trẻ?"),
    [pair("Trưng Trắc", "Trưng Trắc"), pair("Trưng Nhị", "Trưng Nhị"), pair("Quốc Học", "Quốc Học"), pair("Khải Định", "Khải Định")],
    pair("Tên Trưng Trắc có trước lần đổi tên năm 1983.", "Trưng Trắc preceded the 1983 name change.")),
  question("place", "yard",
    pair("Sân trường trong ngày hội trăm năm có hoạt động gì?", "What took place in the schoolyard at the centenary?"),
    [pair("Đồng diễn đón cựu học sinh", "A group performance welcoming former pupils"), pair("Thi thiết kế", "A design competition"), pair("Đặt đá xây trường", "A foundation ceremony"), pair("Chiếu phim", "A film screening")],
    pair("Học sinh Hai Bà Trưng chào đón những thế hệ Đồng Khánh.", "Today’s school welcomed earlier generations.")),
  question("meaning", "nickname",
    pair("Trường anh, trường em là cách học trò gọi hai trường nào?", "Which pair did pupils nickname trường anh, trường em?"),
    [pair("Quốc Học và Đồng Khánh", "Quốc Học and Đồng Khánh"), pair("Đồng Khánh và Trưng Trắc", "Đồng Khánh and Trưng Trắc"), pair("Bá Công và Quốc Học", "Bá Công and Quốc Học"), pair("Trưng Trắc và Hai Bà Trưng", "Trưng Trắc and Hai Bà Trưng")],
    pair("Cách gọi thân mật dành cho hai trường láng giềng.", "The nickname linked two neighbouring schools.")),
];

export const haiBaTrung: Stop = {
  id: "le-loi-hue.hai-ba-trung",
  order: 4,
  name: pair("Trường THPT Hai Bà Trưng", "Hai Bà Trưng High School"),
  summary: pair("Từ viên đá đầu tiên đến buổi gặp lại sau nhiều thập kỷ, nghe chuyện nữ sinh Đồng Khánh ở Huế.", "From the foundation stone to a reunion decades later, meet the girls of Đồng Khánh in Huế."),
  story,
  facts: [
    {
      label: pair("Viên đá đầu tiên", "The first stone"),
      value: pair("Vua Khải Định có mặt tại lễ đặt đá ngày 15 tháng 7 năm 1917.", "Khải Định attended the foundation ceremony on 15 July 1917."),
      sources: [centenary, reunion],
    },
    {
      label: pair("Một giờ học thực hành", "A practical lesson"),
      value: pair("Nữ sinh Đồng Khánh từng được học cứu thương bên cạnh các môn văn hóa.", "First aid was taught alongside academic subjects."),
      sources: [centenary],
    },
    {
      label: pair("Hai trường láng giềng", "Neighbouring schools"),
      value: pair("Học sinh gọi vui Quốc Học và Đồng Khánh là trường anh, trường em.", "Pupils nicknamed Quốc Học and Đồng Khánh trường anh, trường em."),
      sources: [neighbours],
    },
  ],
  suggestedQuestions: [
    pair("Vì sao trường nữ được lập cạnh Quốc Học?", "Why establish a girls’ school beside Quốc Học?"),
    pair("Trường đã mang những tên nào?", "What names has the school had?"),
    pair("Những ai từng là nữ sinh Đồng Khánh?", "Who studied at Đồng Khánh?"),
  ],
  quiz,
  coords: { latitude: 16.461867, longitude: 107.58429 },
  coordsVerified: false,
  triggerRadiusM: 40,
  sources: [centenary, reunion, neighbours],
};
