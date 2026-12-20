import type { QuizQuestion, Stop } from "@/types/heritage";

import { buildStory, pair } from "../story";
import { bridge, debate } from "../le-loi-sources";

const { story, question } = buildStory("cau-truong-tien", {
  water: pair(
    "Chào bạn đến với đường Lê Lợi. Mời bạn chọn một chỗ an toàn trên lối đi bộ, nhìn dọc theo những vòm cầu Trường Tiền nối hai bờ sông Hương. Bạn thử đưa mắt từ bờ này sang bờ kia. Nếu chưa có cầu, bạn sẽ qua sông bằng cách nào?",
    "Welcome to Lê Lợi Street. Find a safe spot on the footpath and look along the arches of Trường Tiền Bridge across the Perfume River. Let your eyes follow the crossing from one bank to the other. How would you have made that journey before the bridge was here?"
  ),
  ferry: pair(
    "Có một lời gợi ý nằm ngay dưới một bài thơ. Trong bài Sông Hương Giang, Ưng Bình nhắc đến sáu nhịp vòng cung và một bến cũ. Ở phần chú thích, ông giải thích bến cũ ấy là bến đò Trường Tiền. Theo ông, người dân đã dùng tên bến để gọi cây cầu.",
    "A clue lies in a footnote to a poem. In Sông Hương Giang, Ưng Bình mentions six curved spans and an old landing. His note identifies it as the Trường Tiền ferry landing. In his account, people carried the name of the landing over to the bridge."
  ),
  debate: pair(
    "Vậy trước cây cầu sắt có từng có một cây cầu khác ở đây không? Trong bài Lại nói chuyện cầu Tràng Tiền, Quách Tấn kể lại những cuộc trò chuyện khiến ông đặt câu hỏi ấy. Một đầu mối được đem ra bàn là tuổi của câu ca dao quen thuộc về sáu vài, mười hai nhịp.",
    "Was there another bridge here before the iron one? In an essay on Tràng Tiền, Quách Tấn recalls conversations that led him to ask just that. One clue under discussion was the age of a familiar folk verse about the bridge, with its count of six and twelve."
  ),
  record: pair(
    "Hồ Tấn Phan và Nguyễn Thị Như Trang thử một cách khác. Họ đặt hai bản Đại Nam nhất thống chí cạnh nhau. Cùng là sách địa chí của triều Nguyễn, nhưng một bản thuộc đời Tự Đức, một bản thuộc đời Duy Tân. Điều họ tìm là sự thay đổi trong cách sách ghi lại việc qua sông.",
    "Hồ Tấn Phan and Nguyễn Thị Như Trang took a different approach. They compared two editions of Đại Nam nhất thống chí, a Nguyễn geographical survey. One dates from Tự Đức’s reign, the other from Duy Tân’s. They looked for a change in how the river crossing was recorded."
  ),
  sections: pair(
    "Trong bản sau, mục về bến đò ghi tên Trường Tiền. Lật sang mục cầu, bạn lại gặp tên ấy, lần này là cầu sắt ở phía đông nam Kinh thành. Sách chia cầu thành sáu gian. Giờ bạn hãy nhìn lại đường cong lặp đi lặp lại trên mặt sông.",
    "In the later edition, Trường Tiền appears under ferry landings. Turn to the section on bridges and there it is again, this time as an iron bridge southeast of the Citadel. The survey describes six sections. Look again at the repeating curves above the water."
  ),
  build: pair(
    "Theo đoạn địa chí hai tác giả trích dẫn, cầu sắt khởi làm năm 1897 và hoàn thành năm 1899, dưới triều Thành Thái. Đó là mốc có văn bản ghi lại cho cây cầu sắt. Còn chuyện một cây cầu sớm hơn, ta nên giữ ở dạng câu hỏi.",
    "According to the passage they quote, work on the iron bridge began in 1897 and finished in 1899, during Thành Thái’s reign. Those dates are documented for the iron bridge. The possibility of an earlier bridge is best left as a question."
  ),
  storm: pair(
    "Cũng theo đoạn ấy, trận bão năm 1904 làm sập bốn gian, chỉ còn hai. Sách ghi việc sửa cầu vào năm 1906. Trước khi đi tiếp, bạn thử nhìn lại cả sáu đường cong và hình dung khoảng trống của bốn gian cầu giữa dòng sông.",
    "The same passage records a storm in 1904 that brought down four sections, leaving just two. Repairs are recorded in 1906. Before moving on, look back along the curves and picture the gap left by four missing sections over the river."
  ),
});

const quiz: QuizQuestion[] = [
  question("place", "water",
    pair("Cầu Trường Tiền bắc qua sông nào?", "Which river does Trường Tiền Bridge cross?"),
    [pair("Sông Hương", "Perfume River"), pair("Sông Hàn", "Hàn River"), pair("Sông Lam", "Lam River"), pair("Sông Thu Bồn", "Thu Bồn River")],
    pair("Cầu Trường Tiền nối hai bờ sông Hương.", "Trường Tiền Bridge links the banks of the Perfume River.")),
  question("meaning", "ferry",
    pair("Theo chú thích của Ưng Bình, tên cầu gợi lại nơi nào?", "In Ưng Bình’s note, what place does the bridge name recall?"),
    [pair("Bến đò", "A ferry landing"), pair("Nhà ga", "A railway station"), pair("Cổng trường", "A school gate"), pair("Bến xe", "A bus station")],
    pair("Ưng Bình giải thích bến cũ trong thơ là bến đò Trường Tiền.", "Ưng Bình identifies the old landing in his poem as the Trường Tiền ferry landing.")),
  question("meaning", "record",
    pair("Hai tác giả đối chiếu tư liệu nào?", "Which records did the two researchers compare?"),
    [pair("Hai bản địa chí", "Two editions of a geographical survey"), pair("Hai bản nhạc", "Two musical scores"), pair("Hai nhật ký", "Two diaries"), pair("Hai bản vẽ cầu", "Two bridge plans")],
    pair("Hai tác giả so sánh bản đời Tự Đức với bản đời Duy Tân của Đại Nam nhất thống chí.", "The researchers compared the Tự Đức and Duy Tân editions of Đại Nam nhất thống chí.")),
  question("place", "sections",
    pair("Địa chí chia cầu sắt thành mấy gian?", "How many sections does the survey describe?"),
    [pair("6", "6"), pair("4", "4"), pair("8", "8"), pair("12", "12")],
    pair("Bản đời Duy Tân ghi cầu sắt Trường Tiền có sáu gian.", "The Duy Tân edition describes six sections of the iron bridge.")),
  question("history", "build",
    pair("Địa chí ghi cầu sắt hoàn thành năm nào?", "When does the survey say the iron bridge was finished?"),
    [pair("1899", "1899"), pair("1897", "1897"), pair("1904", "1904"), pair("1906", "1906")],
    pair("Địa chí ghi thời gian làm cầu sắt từ năm 1897 đến năm 1899.", "The survey dates construction of the iron bridge to 1897–1899.")),
  question("history", "storm",
    pair("Điều gì làm sập bốn gian cầu năm 1904?", "What brought down four sections in 1904?"),
    [pair("Bão", "A storm"), pair("Hỏa hoạn", "Fire"), pair("Động đất", "An earthquake"), pair("Va chạm tàu", "A ship collision")],
    pair("Địa chí ghi bão năm 1904 làm sập bốn trong sáu gian cầu.", "The survey records that a storm destroyed four of the six sections in 1904.")),
];

export const cauTruongTien: Stop = {
  id: "le-loi-hue.cau-truong-tien",
  order: 1,
  name: pair("Cầu Trường Tiền", "Trường Tiền Bridge"),
  summary: pair("Lần theo dấu bến đò cũ trong thơ và địa chí triều Nguyễn.", "Trace the old ferry landing through poetry and Nguyễn geography."),
  story,
  facts: [
    {
      label: pair("Bến cũ", "Old landing"),
      value: pair("Ưng Bình giải thích bến cũ trong thơ là bến đò Trường Tiền.", "Ưng Bình identifies the old landing in his poem as the Trường Tiền ferry landing."),
      sources: [bridge],
    },
    {
      label: pair("Cầu sắt", "Iron bridge"),
      value: pair("Địa chí ghi thời gian làm cầu sắt từ năm 1897 đến năm 1899.", "The survey dates construction of the iron bridge to 1897–1899."),
      sources: [bridge],
    },
    {
      label: pair("Trận bão", "Storm"),
      value: pair("Địa chí ghi bão năm 1904 làm sập bốn trong sáu gian cầu.", "The survey records that a storm destroyed four of the six sections in 1904."),
      sources: [bridge],
    },
  ],
  suggestedQuestions: [
    pair("Cầu Trường Tiền bắc qua sông nào?", "Which river does Trường Tiền Bridge cross?"),
    pair("Hai tác giả đối chiếu tư liệu nào?", "Which records did the two researchers compare?"),
    pair("Địa chí ghi cầu sắt hoàn thành năm nào?", "When does the survey say the iron bridge was finished?"),
  ],
  quiz,
  coords: { latitude: 16.468896, longitude: 107.588858 },
  coordsVerified: false,
  triggerRadiusM: 45,
  sources: [bridge, debate],
};
