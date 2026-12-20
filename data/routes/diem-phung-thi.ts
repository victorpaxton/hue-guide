import type { QuizQuestion, Stop } from "@/types/heritage";

import { buildStory, pair } from "../story";
import { sculpture } from "../le-loi-sources";

const { story, question } = buildStory("diem-phung-thi", {
  look: pair(
    "Ở điểm dừng này, mời bạn thử một cử động nhỏ. Hãy nhấc nhẹ hai vai rồi thu người lại. Nếu muốn diễn tả tư thế ấy bằng đất nung, bạn sẽ bắt đầu từ gương mặt, đôi tay hay chính đường cong của vai?",
    "At this stop, try a small movement. Lift your shoulders slightly and draw them in. If you were going to convey that posture in clay, where would you begin? With the face, the hands, or the curve of the shoulders?"
  ),
  gesture: pair(
    "Trong bài viết về điêu khắc Điềm Phùng Thị, Phan Thanh Bình dừng lại ở một tác phẩm nhỏ mang tên Bà Vú Già. Theo cách nhìn của ông, chỉ một chỗ nhấn vào khối đất nung đã gợi ra dáng người rụt vai, co ro. Bạn vừa thử làm động tác mà ông nhận ra trong tượng.",
    "In his essay on Điềm Phùng Thị’s sculpture, Phan Thanh Bình pauses over a small work called Bà Vú Già, The Old Nurse. To his eye a single accent in the terracotta suggests a figure huddled into raised shoulders. You’ve just tried the gesture he sees in the sculpture."
  ),
  study: pair(
    "Trước khi theo đuổi điêu khắc ở Paris, Điềm Phùng Thị từng học y tại Hà Nội rồi sang Pháp học tiếp. Xa hơn nữa, thời còn ở Huế, bà là nữ sinh Đồng Khánh. Lát nữa ta sẽ dừng ở ngôi trường từng mang tên ấy.",
    "Before taking up sculpture in Paris, Điềm Phùng Thị studied medicine in Hà Nội and continued her studies in France. Earlier still, she had been a pupil at Đồng Khánh in Huế. Our next stop is the school that once bore that name."
  ),
  show: pair(
    "Có hai địa chỉ khác đáng nhớ trong hành trình các tác phẩm đến với công chúng. Năm 1978, một triển lãm điêu khắc của bà diễn ra ở số 16 phố Ngô Quyền, Hà Nội. Sau đó triển lãm được chuyển vào Huế.",
    "Two other addresses trace the journey of her work to the public. In 1978 an exhibition of her sculptures took place at 16 Ngô Quyền Street in Hà Nội. The exhibition then travelled to Huế."
  ),
  collection: pair(
    "Phan Thanh Bình nhớ lại lúc ấy có người ước Huế cũng có một bộ sưu tập như vậy. Đầu năm 1994, ông đã có thể giới thiệu với độc giả cả một không gian trưng bày ở Huế. Đó là địa chỉ thứ hai, số 1 Phan Bội Châu, khác với đường Lê Lợi mà bạn đang đi.",
    "Phan Thanh Bình recalls people wishing Huế had a collection like it. By early 1994 he could describe a dedicated exhibition space in Huế. That’s our second address, 1 Phan Bội Châu Street, distinct from the street you’re walking along today."
  ),
  form: pair(
    "Giờ hãy thử nhìn một tác phẩm khác qua lời mô tả của ông. Ở tượng thạch cao Người Đàn Bà Nhật Bản, phần đầu thu nhỏ, các khối lớn dần về phía dưới. Bạn thử dùng ngón tay vẽ trong không khí đường viền ấy.",
    "Now picture another work through his description. In the plaster sculpture Người Đàn Bà Nhật Bản, The Japanese Woman, the head is small and the forms broaden towards the base. Trace that outline in the air with a finger."
  ),
  modules: pair(
    "Điều khiến Phan Thanh Bình chú ý là khả năng gợi ra bao nhiêu hình ảnh từ chỉ bảy khối cơ bản. Nếu gặp một tác phẩm ghép từ những khối ấy, bạn thử tưởng tượng nhấc một khối lên rồi xoay nghiêng. Cảm giác về dáng người có thay đổi không?",
    "What strikes Phan Thanh Bình is how much the artist can suggest with just seven basic forms. If you come across a work assembled from those forms, imagine lifting one piece and tilting it. Does your sense of the figure’s posture change?"
  ),
});

const quiz: QuizQuestion[] = [
  question("meaning", "gesture",
    pair("Phan Thanh Bình nhận ra dáng gì trong Bà Vú Già?", "What posture does Phan Thanh Bình see in The Old Nurse?"),
    [pair("Rụt vai co ro", "Huddled shoulders"), pair("Vươn tay cao", "Arms stretched high"), pair("Chạy nhanh", "Running fast"), pair("Ngửa đầu ra sau", "Head thrown back")],
    pair("Phan Thanh Bình đọc ra dáng rụt vai từ một điểm nhấn trên khối đất nung.", "Phan Thanh Bình sees hunched shoulders in a single accent in the terracotta.")),
  question("history", "study",
    pair("Trước khi theo đuổi điêu khắc, bà học ngành gì ở Hà Nội?", "What did she study in Hà Nội before pursuing sculpture?"),
    [pair("Y khoa", "Medicine"), pair("Kiến trúc", "Architecture"), pair("Âm nhạc", "Music"), pair("Luật", "Law")],
    pair("Bà học y ở Hà Nội trước khi tiếp tục học tại Paris.", "She studied medicine in Hà Nội before continuing in Paris.")),
  question("place", "show",
    pair("Triển lãm năm 1978 đến Huế từ đâu?", "Where did the 1978 exhibition come to Huế from?"),
    [pair("Hà Nội", "Hà Nội"), pair("Paris", "Paris"), pair("Đà Nẵng", "Đà Nẵng"), pair("Hội An", "Hội An")],
    pair("Triển lãm từ phố Ngô Quyền ở Hà Nội được chuyển vào Huế.", "The exhibition travelled from Ngô Quyền Street in Hà Nội to Huế.")),
  question("history", "collection",
    pair("Không gian ở số 1 Phan Bội Châu được nhắc đến vào năm nào?", "What year does the account associate with the space at 1 Phan Bội Châu?"),
    [pair("1994", "1994"), pair("1978", "1978"), pair("1920", "1920"), pair("1948", "1948")],
    pair("Phan Thanh Bình mô tả không gian trưng bày ở Huế đầu năm 1994.", "Phan Thanh Bình describes the exhibition space in Huế in early 1994.")),
  question("place", "form",
    pair("Trong Người Đàn Bà Nhật Bản, các khối lớn dần về đâu?", "Where do the forms grow larger in The Japanese Woman?"),
    [pair("Phía dưới", "Towards the base"), pair("Phía đầu", "Towards the head"), pair("Bên trái", "To the left"), pair("Bên phải", "To the right")],
    pair("Theo bài viết, tượng có đầu nhỏ và phần dưới lớn dần.", "The essay describes a small head and forms broadening below.")),
  question("meaning", "modules",
    pair("Phan Thanh Bình nhấn mạnh khả năng nào của bảy khối?", "What does Phan Thanh Bình emphasise about the seven forms?"),
    [pair("Gợi nhiều hình ảnh", "Evoking many images"), pair("Chỉ tạo một tư thế", "Allowing only one pose"), pair("Chỉ dùng được với đá", "Working only in stone"), pair("Buộc mọi tượng cùng cỡ", "Making every sculpture the same size")],
    pair("Theo Phan Thanh Bình, bảy khối cơ bản mở ra nhiều cách biểu đạt.", "For Phan Thanh Bình, seven basic forms allow many kinds of expression.")),
];

export const diemPhungThi: Stop = {
  id: "le-loi-hue.diem-phung-thi",
  order: 3,
  name: pair("Trung tâm Nghệ thuật Điềm Phùng Thị", "Điềm Phùng Thị Art Centre"),
  summary: pair("Thử nhìn dáng người qua những khối đất nung trong bài viết của Phan Thanh Bình.", "Look for a human gesture in clay through Phan Thanh Bình’s reading of the sculptures."),
  story,
  facts: [
    {
      label: pair("Học vấn", "Education"),
      value: pair("Bà học y ở Hà Nội trước khi tiếp tục học tại Paris.", "She studied medicine in Hà Nội before continuing in Paris."),
      sources: [sculpture],
    },
    {
      label: pair("Triển lãm", "Exhibition"),
      value: pair("Triển lãm từ phố Ngô Quyền ở Hà Nội được chuyển vào Huế.", "The exhibition travelled from Ngô Quyền Street in Hà Nội to Huế."),
      sources: [sculpture],
    },
    {
      label: pair("Bảy khối", "Seven forms"),
      value: pair("Theo Phan Thanh Bình, bảy khối cơ bản mở ra nhiều cách biểu đạt.", "For Phan Thanh Bình, seven basic forms allow many kinds of expression."),
      sources: [sculpture],
    },
  ],
  suggestedQuestions: [
    pair("Phan Thanh Bình nhận ra dáng gì trong Bà Vú Già?", "What posture does Phan Thanh Bình see in The Old Nurse?"),
    pair("Triển lãm năm 1978 đến Huế từ đâu?", "Where did the 1978 exhibition come to Huế from?"),
    pair("Trong Người Đàn Bà Nhật Bản, các khối lớn dần về đâu?", "Where do the forms grow larger in The Japanese Woman?"),
  ],
  quiz,
  coords: { latitude: 16.466972, longitude: 107.58956 },
  coordsVerified: false,
  triggerRadiusM: 30,
  sources: [sculpture],
};
