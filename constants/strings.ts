import type { Lang, Localized } from "@/types/heritage";

/** UI chrome only. Stories live in data/routes/ and data/collections/. */
const strings = {
  postcardMap: { vi: "Khám phá", en: "Explore" },
  postcardTour: { vi: "360° Tham quan", en: "360° Tour" },
  tourEnter: { vi: "Tham quan", en: "Explore" },
  tourExit: { vi: "Thoát tham quan", en: "Exit tour" },
  tourQuizLocked: { vi: "Nghe ít nhất 90% câu chuyện để mở khóa.", en: "Listen to at least 90% of the story to unlock." },
  tourQuiz: { vi: "Làm bài kiểm tra", en: "Take quiz" },
  backToTour: { vi: "Về chuyến tham quan", en: "Back to tour" },
  tourList: { vi: "Danh sách điểm dừng", en: "Stop list" },
  tourPrev: { vi: "Điểm trước", en: "Previous stop" },
  tourMap: { vi: "Bản đồ", en: "Map" },
  tourReturn: { vi: "Về điểm dừng", en: "Show stop" },
  tourClose: { vi: "Đóng", en: "Close" },
  tourRead: { vi: "Lời kể", en: "Transcript" },
  tourReplay: { vi: "Nghe lại", en: "Replay" },
  viewPanorama: { vi: "Xem 360°", en: "View in 360°" },
  tourCoverage: { vi: "điểm có ảnh 360°", en: "stops in 360°" },
  photoCredit: { vi: "Ảnh", en: "Image" },
  tourPhoto: { vi: "Ảnh địa điểm", en: "Stop photo" },
  mapTour: { vi: "Khám phá lộ trình 3D", en: "Explore route in 3D" },
  mapOverview: { vi: "Về bản đồ 2D", en: "Return to 2D map" },
  mapFollow: { vi: "Theo dõi hành trình", en: "Resume camera follow" },
  routeTitle: { vi: "Lộ trình", en: "Route" },
  destinations: { vi: "Khám phá Huế", en: "Explore Huế" },
  historyTab: { vi: "Lịch sử", en: "History" },
  natureTab: { vi: "Thiên nhiên", en: "Nature" },
  foodTab: { vi: "Ẩm thực", en: "Cuisine" },
  artsTab: { vi: "Văn hóa", en: "Arts" },
  craftsTab: { vi: "Làng nghề", en: "Crafts" },
  walksLabel: { vi: "hành trình", en: "walks" },
  storiesLabel: { vi: "câu chuyện", en: "stories" },
  historyTheme: { vi: "Lịch sử và Di sản", en: "History & Heritage" },
  backToExplore: { vi: "Về khám phá", en: "Back to Explore" },
  collectionComplete: { vi: "Bạn đã sưu tầm đủ dấu của chủ đề này.", en: "You collected every stamp in this topic." },
  destinationsIntro: {
    vi: "Chọn một hành trình hoặc nghe câu chuyện theo chủ đề.",
    en: "Choose a walk or listen to a story by topic.",
  },
  stopsLabel: { vi: "điểm dừng", en: "stops" },
  heritagePassport: { vi: "Hộ chiếu di sản", en: "Heritage passport" },
  previousPage: { vi: "Trang trước", en: "Previous page" },
  nextPage: { vi: "Trang sau", en: "Next page" },
  memories: { vi: "Kỷ niệm", en: "Memories" },
  passportTitle: { vi: "Hộ chiếu", en: "Passport" },
  settingsTitle: { vi: "Cài đặt", en: "Settings" },
  assistantTitle: { vi: "Trợ lý AI", en: "AI assistant" },
  assistantLabel: { vi: "Trợ lý AI", en: "AI assistant" },
  assistantIntro: {
    vi: "Mình chỉ tìm câu trả lời trong nội dung Hue Guide. AI có thể chọn nhầm đoạn, nên bạn hãy xem lại tên câu chuyện ghi bên dưới nhé.",
    en: "I only search the stories and key facts in this guide. AI can pick the wrong passage, so check the story named below each excerpt.",
  },
  assistantNotFound: {
    vi: "Xin lỗi bạn, mình chưa tìm thấy thông tin này trong các câu chuyện của Hue Guide. Bạn có thể tìm hiểu thêm từ nguồn chính thức hoặc hỏi hướng dẫn viên tại điểm tham quan nhé.",
    en: "Sorry, I couldn’t find that in Hue Guide’s stories. You might like to check an official source or ask a guide at the site.",
  },
  checkTitle: { vi: "Kiểm tra câu chuyện", en: "Story check" },

  locating: { vi: "Đang định vị…", en: "Locating…" },
  locationDenied: {
    vi: "Chưa có quyền vị trí. Bạn vẫn có thể chọn điểm thủ công.",
    en: "Location permission denied. You can still pick a stop manually.",
  },
  youAreHere: { vi: "Bạn đang ở đây", en: "You are here" },
  // Deliberately not "Tôi đang ở đây": one character away from the
  // "Bạn đang ở đây" pill beside it, which made an action look like a status.
  imHere: { vi: "Nghe tại đây", en: "Play here" },
  nextStop: { vi: "Điểm tiếp theo", en: "Next stop" },
  progress: { vi: "Tiến độ", en: "Progress" },

  // Sofa mode controls
  sofaWalk: { vi: "Đi bộ mô phỏng", en: "Simulated walk" },
  sofaWaiting: { vi: "Đang đợi câu chuyện kể xong", en: "Waiting for the story to finish" },
  sofaIdle: {
    vi: "Nhấn Chạy để bắt đầu chuyến đi bộ mô phỏng.",
    en: "Press Run to start the simulated walk.",
  },
  sofaRun: { vi: "Chạy", en: "Run" },
  sofaPause: { vi: "Dừng", en: "Pause" },
  sofaRestart: { vi: "Từ đầu", en: "Restart" },
  sofaJump: { vi: "Tới điểm", en: "Jump to" },

  play: { vi: "Nghe kể chuyện", en: "Play story" },
  pause: { vi: "Tạm dừng", en: "Pause" },
  speechVoice: { vi: "Giọng đọc tự động", en: "Device voice" },
  nowPlaying: { vi: "Đang kể", en: "Now playing" },
  nowPaused: { vi: "Tạm dừng", en: "Paused" },
  mapNativeOnly: {
    vi: "Bản đồ chỉ hiển thị trên điện thoại.",
    en: "The map is only available on a phone.",
  },
  // Expo Go ships a fixed set of native modules and MapLibre is not one of
  // them, so the map only appears in a dev build or the APK.
  mapNeedsBuild: {
    vi: "Bản đồ cần bản dựng riêng, không chạy trong Expo Go.",
    en: "The map needs a dev build — it cannot run in Expo Go.",
  },

  facts: { vi: "Thông tin chính", en: "Key facts" },
  sources: { vi: "Nguồn tham khảo", en: "Sources" },
  noSources: { vi: "Chưa có nguồn tham khảo", en: "No sources yet" },
  askAbout: { vi: "Hỏi trợ lý AI", en: "Ask the AI assistant" },
  askPlaceholder: { vi: "Nhập câu hỏi…", en: "Type a question…" },
  send: { vi: "Gửi", en: "Send" },
  thinking: { vi: "Đang trả lời…", en: "Thinking…" },
  assistantOffline: {
    vi: "Không kết nối được. Bạn vẫn đọc được nội dung đã lưu.",
    en: "Cannot reach the assistant. The saved content is still available.",
  },
  // The floating button's opener. Offers help rather than announcing itself —
  // "Trợ lý AI" is already written on the screen it opens.
  assistantGreeting: {
    vi: "Bạn muốn tìm hiểu thêm về điều gì?",
    en: "What would you like to explore?",
  },
  clearChat: { vi: "Xoá cuộc trò chuyện", en: "Clear chat" },
  assistantNoKey: {
    vi: "Trợ lý AI hiện chưa được bật.",
    en: "AI assistance is not enabled right now.",
  },

  // Classmates' discussion
  discussionTitle: { vi: "Các bạn thảo luận", en: "Classmates talking" },
  discussionOpen: { vi: "Nghe các bạn bàn về câu chuyện", en: "Hear classmates discuss this story" },
  discussionOpenHint: {
    vi: "Ba bạn cùng lớp trao đổi về câu chuyện bạn vừa nghe",
    en: "Three classmates talking over the story you just heard",
  },
  // Says outright that a machine wrote this. It matters more here than on the
  // assistant screen: that one is plainly a chat, while this sits under the
  // stop's cited story and is written in the voice of people.
  discussionLabel: { vi: "Hội thoại do AI dựng", en: "Conversation built by AI" },
  discussionGrounded: {
    vi: "Dựa trên câu chuyện này và các nguồn đi kèm.",
    en: "Based on this story and its sources.",
  },
  discussionFailed: {
    vi: "Chưa tải được cuộc thảo luận. Cần mạng để dựng.",
    en: "Could not load the discussion. It needs a network to build.",
  },
  discussionJoin: { vi: "Nói gì đó với các bạn…", en: "Say something to them…" },
  retry: { vi: "Thử lại", en: "Try again" },

  // Story check
  startCheck: { vi: "Nhận con dấu", en: "Earn the stamp" },
  downloadOffline: { vi: "Tải về để dùng ngoại tuyến", en: "Download for offline" },
  downloading: { vi: "Đang tải", en: "Downloading" },
  availableOffline: { vi: "Đã tải về", en: "Available offline" },
  removeDownload: { vi: "Xoá", en: "Remove" },
  downloadFailed: { vi: "Tải không thành công — thử lại", en: "Download failed — tap to retry" },
  questionOf: { vi: "Câu", en: "Question" },
  answerCorrect: { vi: "Chính xác", en: "Correct" },
  answerWrong: { vi: "Chưa đúng", en: "Not quite" },
  whereToFind: { vi: "Câu trả lời nằm ở đây", en: "Where the answer was" },
  checkFailed: { vi: "Chưa nhận được con dấu", en: "No stamp this time" },
  checkFailedBody: {
    vi: "Trả lời đúng tất cả các câu để nhận dấu. Bạn có thể thử lại bao nhiêu lần tùy thích.",
    en: "Get every answer right to earn the stamp. Try again as often as you like.",
  },
  answersCorrect: { vi: "Số câu đúng", en: "Answers correct" },
  reviewTitle: { vi: "Xem lại câu trả lời", en: "Your answers" },
  yourAnswer: { vi: "Bạn chọn", en: "You answered" },
  correctAnswer: { vi: "Đáp án đúng", en: "Correct answer" },
  answerLocked: { vi: "Chưa biết đúng hay sai — trả lời hết rồi mới biết kết quả.", en: "No feedback yet — the result comes after the last question." },
  excerpt: { vi: "Trích từ câu chuyện", en: "From the story" },
  listenAgain: { vi: "Nghe lại", en: "Listen again" },
  expandStory: { vi: "Xem thêm", en: "Show more" },
  collapseStory: { vi: "Thu gọn", en: "Show less" },
  minutes: { vi: "phút nghe", en: "min listen" },
  linkError: { vi: "Không mở được liên kết.", en: "Could not open link." },
  checkPassed: { vi: "Bạn đã nhận được con dấu!", en: "You earned the stamp!" },
  backToRoute: { vi: "Về lộ trình", en: "Back to route" },
  alreadyStamped: { vi: "Bạn đã có con dấu này.", en: "You already have this stamp." },
  checkLocked: {
    vi: "Nghe hết câu chuyện để mở khoá phần kiểm tra.",
    en: "Listen to the whole story to unlock the check.",
  },
  next: { vi: "Câu tiếp theo", en: "Next question" },
  finish: { vi: "Hoàn thành", en: "Finish" },

  // Passport
  stamps: { vi: "Con dấu", en: "Stamps" },
  stampEarned: { vi: "Đã nhận", en: "Earned" },
  takePhoto: { vi: "Chụp ảnh kỷ niệm", en: "Take a photo" },
  retakePhoto: { vi: "Chụp lại", en: "Retake" },
  keepPhoto: { vi: "Lưu vào hộ chiếu", en: "Keep it" },
  photoSaveFailed: {
    vi: "Không lưu được ảnh. Hãy kiểm tra dung lượng trống rồi thử lại. Dấu của bạn vẫn được giữ.",
    en: "Couldn’t save the photo. Check your storage and try again. Your stamp is safe.",
  },
  notEarnedYet: { vi: "Chưa nhận", en: "Not earned" },
  passportEmpty: {
    vi: "Nghe câu chuyện và trả lời câu hỏi để sưu tầm con dấu.",
    en: "Listen to a story and answer its questions to collect stamps.",
  },
  earnedOn: { vi: "Nhận ngày", en: "Earned" },
  routeComplete: {
    vi: "Bạn đã sưu tầm đủ dấu của hành trình này.",
    en: "You collected every stamp on this walk.",
  },
  skip: { vi: "Để sau", en: "Not now" },
  allowCamera: { vi: "Cho phép máy ảnh", en: "Allow camera" },
  cameraDenied: {
    vi: "Chưa có quyền máy ảnh. Con dấu của bạn vẫn được giữ.",
    en: "No camera permission. Your stamp is safe either way.",
  },

  // Settings
  language: { vi: "Ngôn ngữ", en: "Language" },
  locationSource: { vi: "Nguồn vị trí", en: "Location source" },
  sofaMode: { vi: "Chế độ mô phỏng", en: "Sofa mode" },
  realGps: { vi: "GPS thật", en: "Real GPS" },
  sofaModeHint: {
    vi: "Mô phỏng chuyến đi bộ dọc lộ trình để thử nghiệm tại nhà.",
    en: "Replays a walk along the route so you can test without going outside.",
  },
  resetProgress: { vi: "Xoá tiến độ", en: "Reset progress" },
  resetWarning: {
    vi: "Toàn bộ con dấu và ảnh kỷ niệm sẽ bị xoá. Không thể hoàn tác.",
    en: "Every stamp and passport photo will be deleted. This cannot be undone.",
  },
  cancel: { vi: "Huỷ", en: "Cancel" },

  lookAround: { vi: "Nhìn quanh bạn", en: "Look around you" },
  whyLabel: { vi: "Vì sao", en: "Why" },
} as const;

export const assistantStarters: Localized[] = [
  { vi: "Tên điện Thái Hòa có ý nghĩa gì?", en: "What does the name Thái Hòa mean?" },
  { vi: "Ai cho đúc Đại Hồng Chung ở chùa Thiên Mụ?", en: "Who commissioned the great bell at Thiên Mụ Pagoda?" },
  { vi: "Vua Tự Đức làm gì ở Xung Khiêm Tạ?", en: "What did Tự Đức do at Xung Khiêm Pavilion?" },
];

export type StringKey = keyof typeof strings;

export function s(key: StringKey, lang: Lang): string {
  return strings[key][lang];
}
