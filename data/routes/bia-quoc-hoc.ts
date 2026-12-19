import type { QuizQuestion, Source, Stop } from "@/types/heritage";

import { buildStory, pair } from "../story";

const study: Source = {
  publisher: "Tạp chí Sông Hương",
  title: "Tạp chí Sông Hương — Đài Chiến sĩ trận vong - một kiến trúc nghệ thuật bên bờ sông Hương",
  url: "https://tapchisonghuong.com.vn/tap-chi/c371/n25392/Dai-Chie-n-si-tran-vong-mot-kien-truc-nghe-thuat-ben-bo-song-Huong.html",
};
const report: Source = {
  publisher: "Thanh Niên",
  title: "Thanh Niên — Trùng tu Bia Quốc học Huế",
  url: "https://thanhnien.vn/trung-tu-bia-quoc-hoc-hue-185607994.htm",
};

const { story, question } = buildStory("bia-quoc-hoc", {
  site: pair(
    "Ở điểm dừng này, bạn hãy tìm một vị trí an toàn về phía bờ sông, không cần bước xuống lòng đường. Đài tưởng niệm nằm trên dải đất giữa đường Lê Lợi và bờ Nam sông Hương. Nhìn từ đây về phía bên kia đường, bạn sẽ thấy vì sao người ta thường gọi nơi này là Bia Quốc Học.",
    "Find a safe spot on the river side of the street, staying out of the roadway. The memorial stands on the strip of land between Lê Lợi Street and the south bank of the Perfume River. Looking across the street gives you a clue to its familiar name, Bia Quốc Học."
  ),
  name: pair(
    "Ngay đối diện là cổng trường Quốc Học. Tên trường đã đi vào tên gọi dân gian của đài. Nếu chỉ nghe hai chữ Quốc Học, có lẽ bạn sẽ nghĩ đây là tấm bia kể về lịch sử nhà trường.",
    "Directly opposite is the gate of Quốc Học School. The school’s name passed into the popular name of the monument. Hearing just the words Quốc Học, you might expect a tablet telling the history of the school."
  ),
  screen: pair(
    "Nhưng trường Quốc Học có một bình phong riêng, gọi là bình phong Long Mã. Còn công trình bên sông mà chúng ta đang tìm hiểu có tên Đài tưởng niệm Chiến sĩ trận vong.",
    "But Quốc Học has a screen wall of its own, called the Long Mã screen. The structure we’re looking at beside the river is the Memorial to the Fallen."
  ),
  war: pair(
    "Cuộc chiến được nhắc đến ở đây diễn ra cách Huế rất xa. Đó là Chiến tranh thế giới thứ nhất, từ năm 1914 đến năm 1918. Những người được tưởng niệm đã mất trên chiến trường châu Âu.",
    "The war remembered here took place far from Huế. It was the First World War, from 1914 to 1918. Those commemorated here died on battlefields in Europe."
  ),
  people: pair(
    "Trong bài khảo cứu trên Tạp chí Sông Hương, Phan Thuận Hóa giải thích mối liên hệ với vùng đất này. Đài tưởng niệm những người Việt từ các tỉnh Trung Kỳ sang tham chiến và những người Pháp từng sống, làm việc ở Huế hoặc những nơi khác tại Trung Kỳ trước khi về nước chiến đấu.",
    "Writing in Tạp chí Sông Hương, Phan Thuận Hóa explains the local connection. The memorial honoured Vietnamese people from the provinces of central Vietnam who went to fight, and French people who had lived and worked in Huế or elsewhere in the region before returning to France to fight."
  ),
  proposal: pair(
    "Sau chiến tranh, Richard Orband, khi ấy là Chủ tịch Hội Đô thành Hiếu cổ, đề xuất dựng đài. Năm 1919, một hội đồng được lập để xem xét việc xây dựng. Một câu hỏi đặt ra là nên làm hai đài riêng hay một đài chung.",
    "After the war, Richard Orband, then president of the Friends of Old Huế association, proposed a memorial. A commission was set up in 1919 to consider the project. One question was whether to build two separate monuments or a single one."
  ),
  choice: pair(
    "Hội đồng chọn làm một đài chung. Riêng hình dáng của đài cũng qua một lần bàn bạc đáng chú ý. Có ý kiến dựng một tấm bia đá lớn rồi làm nhà che bia để tránh mưa nắng.",
    "The commission settled on one shared memorial. Its shape prompted another discussion. One suggestion was to erect a large stone stele and build a shelter over it to protect it from sun and rain."
  ),
  design: pair(
    "Nguyễn Đình Hòe phản đối phương án đó. Theo lời ông được bài khảo cứu thuật lại, bia lớn như thế vốn dành cho các hoàng đế Việt Nam. Ông đề nghị thay bằng một bức bình phong theo lối địa phương. Đề nghị được chấp thuận.",
    "Nguyễn Đình Hòe objected. In the account recorded in the study, he argued that stelae of that size were reserved for Vietnamese emperors. He proposed a screen wall in the local style instead. The commission agreed."
  ),
  contest: pair(
    "Đến cuộc thi thiết kế năm 1920, bốn đồ án được đưa ra xét chọn. Người đoạt giải nhất là Tôn Thất Sa, giáo viên hội họa của Trường Bá Công Huế. Đồ án của ông được chọn để thi công.",
    "Four entries were considered in the design competition in 1920. First prize went to Tôn Thất Sa, who taught drawing at Bá Công School in Huế. His design was selected for construction."
  ),
  building: pair(
    "Việc xây dựng bắt đầu vào khoảng giữa tháng năm. Đến tháng chín năm 1920, đài đã hoàn thành. Như vậy, thời gian thi công chỉ khoảng bốn tháng, ngắn hơn nhiều so với thời gian từ khi lập hội đồng đến lúc khánh thành.",
    "Building began around the middle of May. By September 1920 the monument was complete. Construction itself took about four months, much less than the time from the formation of the commission to the inauguration."
  ),
  form: pair(
    "Bây giờ, hãy lùi tầm mắt ra để nhìn toàn bộ công trình. Phan Thuận Hóa mô tả dáng đài như một bức bình phong lồng giữa một cổng tam quan lớn. Bạn hãy thử tách phần ở giữa ra khỏi hai khối nhỏ hai bên bằng mắt.",
    "Now take in the whole structure. Phan Thuận Hóa describes a screen wall set within the outline of a large three-part gateway. Try picking out the central section with your eyes, separate from the two smaller structures at the sides."
  ),
  roofs: pair(
    "Nhìn lên cao, bạn sẽ thấy tầng trên thu nhỏ như một căn gác. Theo khảo cứu, phần đài có kết cấu bê tông cốt sắt. Hai tầng có tổng cộng mười hai mái, lợp ngói ống tráng men màu.",
    "Look up towards the upper level, which narrows like a little pavilion. The study describes a reinforced concrete structure. Across the two levels it counts twelve roofs clad in coloured glazed tubular tiles."
  ),
  openings: pair(
    "Rồi hạ mắt dần về hai bên bức bình phong. Ở phần tiếp giáp, người thiết kế dùng những mảng chạm lộng với các ô lục giác, trông giống tổ ong. Tác giả bài khảo cứu nhận xét rằng những khoảng hở này tạo cảm giác nhẹ và thoáng cho đài.",
    "Now let your gaze move down the sides of the screen. At the joins, look for panels of openwork with hexagonal openings like a honeycomb. The author notes how those gaps lend the monument a sense of lightness."
  ),
  faces: pair(
    "Điều quan trọng nhất nằm ở hai mặt của bình phong. Theo tài liệu Phan Thuận Hóa dẫn lại, mặt trước từng ghi tên ba mươi mốt người Pháp. Mặt sau ghi tên và quê quán của bảy mươi tám người Việt ở Trung Kỳ. Đó là cách bố trí ban đầu, không phải số tên mà bạn có thể đọc rõ hôm nay.",
    "The two faces of the screen tell the most important part of the story. According to Phan Thuận Hóa’s account, the front originally listed thirty-one French names. The back recorded the names and home places of seventy-eight Vietnamese people from central Vietnam. That describes the original arrangement, not how many names you can read today."
  ),
  record: pair(
    "Bài khảo cứu cũng lưu ý rằng chỉ một phần trong số những người Việt ở Trung Kỳ mất tại châu Âu được ghi tên ở đây. Vì thế, khi đứng trước đài, bạn hãy dành một chút thời gian nghĩ đến cả những người không có tên trên tường.",
    "The study also points out that only some of those from central Vietnam who died in Europe were named here. As you stand at the memorial, you might spare a moment for those whose names were never on the wall."
  ),
  close: pair(
    "Khi sẵn sàng, bạn hãy tìm chỗ sang đường an toàn. Chúng ta sẽ đến trường Quốc Học, ngôi trường đã cho đài tưởng niệm cái tên quen thuộc của mình.",
    "When you’re ready, find a safe crossing. We’ll visit Quốc Học, the school that lent this memorial its familiar name."
  ),
});

const quiz: QuizQuestion[] = [
  question("place", "site",
    pair("Đài nằm trên dải đất nào?", "Which strip of land holds the memorial?"),
    [pair("Giữa Lê Lợi và sông Hương", "Between Lê Lợi and the Perfume River"), pair("Giữa hai trường", "Between the schools"), pair("Trong sân trường", "In the schoolyard"), pair("Giữa sông", "In the river")],
    pair("Đài nằm phía bờ sông của đường Lê Lợi.", "The memorial is on the river side of the street.")),
  question("meaning", "name",
    pair("Vì sao đài thường được gọi là Bia Quốc Học?", "Why is it often called Bia Quốc Học?"),
    [pair("Vì đối diện cổng trường", "It faces the school gate"), pair("Vì ghi tên học sinh", "It lists pupils"), pair("Vì là cổng trường cũ", "It was the school gate"), pair("Vì do trường xây", "The school built it")],
    pair("Vị trí giải thích tên gọi quen thuộc.", "Its position explains the nickname.")),
  question("place", "screen",
    pair("Bình phong riêng của trường Quốc Học có tên gì?", "What is the school’s own screen wall called?"),
    [pair("Long Mã", "Long Mã"), pair("Trường Tiền", "Trường Tiền"), pair("Ngũ Phụng", "Ngũ Phụng"), pair("Phụng Tiên", "Phụng Tiên")],
    pair("Bình phong Long Mã khác với đài bên sông.", "The Long Mã screen and riverside memorial are distinct.")),
  question("history", "war",
    pair("Đài tưởng niệm những người mất trong cuộc chiến nào?", "Which conflict does the memorial recall?"),
    [pair("Thế chiến thứ nhất", "First World War"), pair("Thế chiến thứ hai", "Second World War"), pair("Chiến tranh Pháp–Phổ", "Franco-Prussian War"), pair("Chiến tranh Krym", "Crimean War")],
    pair("Câu chuyện gắn với chiến trường châu Âu những năm 1914 đến 1918.", "The story concerns Europe in 1914–18.")),
  question("meaning", "people",
    pair("Điều gì nối hai nhóm người được tưởng niệm với nhau?", "What linked the two groups commemorated here?"),
    [pair("Đều có liên hệ với Trung Kỳ", "Both had ties to central Vietnam"), pair("Đều học Quốc Học", "All attended Quốc Học"), pair("Đều sinh ở Huế", "All were born in Huế"), pair("Đều dạy học", "All were teachers")],
    pair("Có người quê ở đây, có người từng sống và làm việc ở đây.", "Some came from the region, others had lived and worked here.")),
  question("history", "proposal",
    pair("Ai được bài khảo cứu ghi nhận là người đề xuất dựng đài?", "Whom does the study credit with proposing the memorial?"),
    [pair("Richard Orband", "Richard Orband"), pair("Tôn Thất Sa", "Tôn Thất Sa"), pair("Nguyễn Đình Hòe", "Nguyễn Đình Hòe"), pair("Khải Định", "Khải Định")],
    pair("Orband nêu ý tưởng sau chiến tranh.", "Orband proposed the idea after the war.")),
  question("meaning", "choice",
    pair("Hội đồng quyết định thế nào về số lượng đài?", "What did the commission decide about the number of memorials?"),
    [pair("Một đài chung", "One shared monument"), pair("Hai đài riêng", "Two separate monuments"), pair("Mỗi tỉnh một đài", "One per province"), pair("Mỗi trường một đài", "One per school")],
    pair("Hai nhóm cùng được tưởng niệm tại một nơi.", "Both groups were commemorated at one site.")),
  question("history", "design",
    pair("Nguyễn Đình Hòe đề nghị thay bia lớn bằng gì?", "What did Nguyễn Đình Hòe propose instead of a large stele?"),
    [pair("Bình phong kiểu địa phương", "A local-style screen wall"), pair("Tháp chuông", "A bell tower"), pair("Tượng đồng", "A bronze statue"), pair("Cột cờ", "A flagpole")],
    pair("Ông đề nghị dùng hình thức bình phong của địa phương.", "His proposal drew on local screen walls.")),
  question("history", "contest",
    pair("Ai có đồ án được chọn xây dựng?", "Whose design was selected for construction?"),
    [pair("Tôn Thất Sa", "Tôn Thất Sa"), pair("Richard Orband", "Richard Orband"), pair("Nguyễn Đình Hòe", "Nguyễn Đình Hòe"), pair("Tôn Thất Cơ", "Tôn Thất Cơ")],
    pair("Người đoạt giải là thầy giáo dạy hội họa ở Bá Công.", "The winning designer taught drawing at Bá Công.")),
  question("history", "building",
    pair("Riêng việc thi công kéo dài khoảng bao lâu?", "Roughly how long did construction itself take?"),
    [pair("Bốn tháng", "Four months"), pair("Hai tuần", "Two weeks"), pair("Hai năm", "Two years"), pair("Bốn năm", "Four years")],
    pair("Công việc diễn ra từ tháng năm đến tháng chín năm 1920.", "The building work ran from May to September 1920.")),
  question("place", "form",
    pair("Tổng thể đài được ví với hình dáng nào?", "How does the study describe the overall shape?"),
    [pair("Bình phong giữa tam quan", "A screen within a three-part gateway"), pair("Tháp giữa hồ", "A tower in a lake"), pair("Cầu có mái", "A covered bridge"), pair("Đình bát giác", "An octagonal pavilion")],
    pair("Dáng cổng bao quanh phần bình phong ở giữa.", "The gateway shape frames the central screen.")),
  question("place", "roofs",
    pair("Vật liệu nào được dùng để lợp mái?", "What covers the roofs?"),
    [pair("Ngói ống tráng men", "Glazed tubular tiles"), pair("Tấm đồng", "Copper sheets"), pair("Đá phiến", "Slate"), pair("Lá cọ", "Palm leaves")],
    pair("Ngói tráng men phủ các mái của hai tầng.", "Glazed tiles cover the roofs on both levels.")),
  question("place", "openings",
    pair("Họa tiết chạm lộng hai bên gợi hình gì?", "What do the openwork panels resemble?"),
    [pair("Tổ ong", "A honeycomb"), pair("Vảy cá", "Fish scales"), pair("Cánh quạt", "A fan"), pair("Sóng nước", "Waves")],
    pair("Các ô sáu cạnh gợi cấu trúc tổ ong.", "The six-sided openings suggest a honeycomb.")),
  question("meaning", "faces",
    pair("Mặt sau ban đầu ghi thông tin gì?", "What was originally recorded on the back?"),
    [pair("Tên và quê quán của người Việt", "Vietnamese names and home places"), pair("Danh sách thầy giáo", "Teachers’ names"), pair("Kết quả thi thiết kế", "Design competition results"), pair("Tên các trường", "School names")],
    pair("Bài khảo cứu phân biệt hai danh sách trên hai mặt.", "The study distinguishes the lists on the two faces.")),
  question("meaning", "record",
    pair("Vì sao không thể dùng danh sách này để tính toàn bộ số người Việt ở Trung Kỳ tử trận tại châu Âu?", "Why can’t this list give the total number from central Vietnam who died in Europe?"),
    [pair("Chỉ một phần được ghi tên", "Only some were named"), pair("Danh sách chỉ ghi người còn sống", "It lists only survivors"), pair("Chỉ ghi tên trường", "Only schools are listed"), pair("Mỗi tên ghi hai lần", "Every name appears twice")],
    pair("Danh sách khắc trên đài không đầy đủ.", "The inscription was a partial record.")),
];

export const biaQuocHoc: Stop = {
  id: "le-loi-hue.bia-quoc-hoc",
  order: 5,
  name: pair("Bia Quốc Học", "Quốc Học Memorial"),
  summary: pair("Một bức bình phong bên sông và câu chuyện về những cái tên từng được ghi trên hai mặt.", "A riverside screen wall and the names once inscribed on its two faces."),
  story,
  facts: [
    {
      label: pair("Hai bình phong", "Two screens"),
      value: pair("Trường có bình phong Long Mã riêng. Đài bên sông tưởng niệm người mất trong Thế chiến thứ nhất.", "The school has its own Long Mã screen. The riverside memorial commemorates the First World War dead."),
      sources: [study, report],
    },
    {
      label: pair("Đồ án đoạt giải", "The winning design"),
      value: pair("Giáo viên hội họa Tôn Thất Sa của Trường Bá Công thắng cuộc thi thiết kế.", "Tôn Thất Sa, a drawing teacher at Bá Công, won the design competition."),
      sources: [study, report],
    },
    {
      label: pair("Hai mặt đài", "Two faces"),
      value: pair("Theo Phan Thuận Hóa, ban đầu mặt trước ghi 31 tên người Pháp, mặt sau ghi 78 tên người Việt.", "Phan Thuận Hóa records 31 French names on the original front and 78 Vietnamese names on the back."),
      sources: [study],
    },
  ],
  suggestedQuestions: [
    pair("Vì sao dân gian gọi đây là Bia Quốc Học?", "Why is it called Bia Quốc Học?"),
    pair("Ai đề xuất hình thức bình phong?", "Who suggested a screen wall?"),
    pair("Hai mặt đài từng ghi những gì?", "What did the two faces originally record?"),
  ],
  quiz,
  coords: { latitude: 16.460945, longitude: 107.582534 },
  coordsVerified: false,
  triggerRadiusM: 30,
  sources: [study, report],
};
