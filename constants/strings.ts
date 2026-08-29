import type { Lang } from "@/types/heritage";

/** UI chrome only. Heritage content lives in data/route.ts. */
const strings = {
  routeTitle: { vi: "Lộ trình", en: "Route" },
  destinations: { vi: "Điểm đến", en: "Destinations" },
  destinationsIntro: {
    vi: "Chọn một nơi để bắt đầu chuyến đi bộ.",
    en: "Choose somewhere to start your walk.",
  },
  stopsLabel: { vi: "điểm dừng", en: "stops" },
  passportTitle: { vi: "Hộ chiếu", en: "Passport" },
  settingsTitle: { vi: "Cài đặt", en: "Settings" },
  guideTitle: { vi: "Hỏi hướng dẫn viên", en: "Ask the Guide" },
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
  askAbout: { vi: "Hỏi về điểm này", en: "Ask about this stop" },
  askPlaceholder: { vi: "Nhập câu hỏi…", en: "Type a question…" },
  send: { vi: "Gửi", en: "Send" },
  thinking: { vi: "Đang trả lời…", en: "Thinking…" },
  guideOffline: {
    vi: "Không kết nối được. Bạn vẫn đọc được nội dung đã lưu.",
    en: "Cannot reach the guide. The saved content is still available.",
  },
  guideNoKey: {
    vi: "Chưa cấu hình khoá API. Xem README.",
    en: "No API key configured. See the README.",
  },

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
    vi: "Phải đúng tất cả các câu mới nhận được con dấu. Mỗi điểm chỉ có một lần thử, nên con dấu ở đây đã bỏ lỡ.",
    en: "Every answer had to be right. There is one attempt per stop, so this stamp has been missed.",
  },
  answersCorrect: { vi: "Số câu đúng", en: "Answers correct" },
  reviewTitle: { vi: "Xem lại câu trả lời", en: "Your answers" },
  yourAnswer: { vi: "Bạn chọn", en: "You answered" },
  correctAnswer: { vi: "Đáp án đúng", en: "Correct answer" },
  answerLocked: { vi: "Chưa biết đúng hay sai — trả lời hết rồi mới biết kết quả.", en: "No feedback yet — the result comes after the last question." },
  stampMissed: { vi: "Đã bỏ lỡ", en: "Missed" },
  checkMissed: { vi: "Đã bỏ lỡ con dấu ở điểm này", en: "The stamp here has been missed" },
  checkPassed: { vi: "Bạn đã nhận được con dấu!", en: "You earned the stamp!" },
  backToRoute: { vi: "Về lộ trình", en: "Back to route" },
  alreadyStamped: { vi: "Bạn đã có con dấu ở điểm này.", en: "You already have this stamp." },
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
  notEarnedYet: { vi: "Chưa nhận", en: "Not earned" },
  passportEmpty: {
    vi: "Nghe câu chuyện và trả lời câu hỏi để sưu tầm con dấu.",
    en: "Listen to a story and answer its questions to collect stamps.",
  },
  earnedOn: { vi: "Nhận ngày", en: "Earned" },
  routeComplete: {
    vi: "Bạn đã đi hết lộ trình và nghe đủ tám câu chuyện.",
    en: "You walked the whole route and heard all eight stories.",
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

export type StringKey = keyof typeof strings;

export function s(key: StringKey, lang: Lang): string {
  return strings[key][lang];
}
