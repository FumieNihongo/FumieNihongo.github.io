/**
 * ============================================================
 *  KHÓA HỌC VIDEO (MEMBERSHIP) — nội dung trang chủ
 * ============================================================
 * Mọi nội dung ở đây có thể sửa trực tiếp. Những mục có ghi chú
 * "ĐỀ XUẤT" là bản nháp để dựng trang, cần Fumie xác nhận lại.
 */
import type { FaqItem } from "@/types";

/** Câu chuyện cá nhân của Fumie. Để mảng rỗng = hiển thị khung "cần bổ sung". */
export const story: string[] = [];

export const services = [
  {
    icon: "video",
    title: "Chương trình học qua video",
    text: "Ba chương trình Phát âm – Luyện nghe – Luyện nói. Xem lại không giới hạn, học theo tốc độ của bạn.",
  },
  {
    icon: "chat",
    title: "Nhóm hỏi đáp riêng",
    text: "Đặt câu hỏi bất cứ lúc nào trong nhóm học viên. Fumie trực tiếp giải đáp.",
  },
  {
    icon: "file",
    title: "Tài liệu PDF đi kèm",
    text: "Tài liệu tóm tắt cho từng bài, có đánh dấu trọng âm và ngữ điệu để luyện tập.",
  },
] as const;

export type Program = {
  id: string;
  jp: string;
  name: string;
  tagline: string;
  parts: { label: string; title: string; text: string }[];
};

/** ĐỀ XUẤT — 3 chương trình học, cần Fumie xác nhận nội dung */
export const programs: Program[] = [
  {
    id: "phat-am",
    jp: "発音",
    name: "Phát âm chuẩn",
    tagline: "Nền tảng để nói tự nhiên: đúng âm, đúng nhịp, đúng trọng âm và ngữ điệu.",
    parts: [
      {
        label: "Phần 1",
        title: "Âm tiếng Nhật",
        text: "Luyện từng âm của Hiragana, Katakana. Tập trung vào những âm người Việt hay sai: つ, ふ, âm ngắt っ, âm ん, trường âm và hiện tượng nguyên âm bị đọc lướt như trong です, ます.",
      },
      {
        label: "Phần 2",
        title: "Nhịp – phách (拍)",
        text: "Tiếng Nhật đếm theo phách, mỗi phách dài bằng nhau. Nắm được nhịp, bạn sẽ hết đọc thiếu trường âm hay nuốt mất âm ngắt.",
      },
      {
        label: "Phần 3",
        title: "Trọng âm cao độ (アクセント)",
        text: "Cao – thấp trong từng từ. Ví dụ: はし (箸 – đũa) đọc cao rồi thấp, còn はし (橋 – cây cầu) đọc thấp rồi cao. Đúng trọng âm giúp người Nhật hiểu bạn dễ hơn.",
      },
      {
        label: "Phần 4",
        title: "Ngữ điệu (イントネーション)",
        text: "Lên xuống giọng trong cả câu: câu hỏi, câu cảm thán, cách nói nhẹ nhàng – lịch sự. Tránh đọc tiếng Nhật theo thanh điệu tiếng Việt.",
      },
    ],
  },
  {
    id: "luyen-nghe",
    jp: "聴解",
    name: "Luyện nghe",
    tagline: "Nghe tiếng Nhật thật mỗi ngày để quen tốc độ và cách nói tự nhiên.",
    parts: [
      {
        label: "Sơ cấp",
        title: "Hội thoại đời sống",
        text: "Video ngắn về các tình huống hằng ngày, nói chậm và rõ, có phụ đề tiếng Nhật và giải thích từ vựng.",
      },
      {
        label: "Trung cấp+",
        title: "Hội thoại tự nhiên",
        text: "Trò chuyện ở tốc độ thật về văn hóa, công việc và cuộc sống tại Nhật, có phụ đề tiếng Nhật.",
      },
      {
        label: "Định kỳ",
        title: "Video mới thường xuyên",
        text: "Thư viện được bổ sung video mới định kỳ, nên lúc nào cũng có bài mới để nghe.",
      },
      {
        label: "Mẹo",
        title: "Nghe đều, không cần hiểu hết",
        text: "Chưa hiểu hết từng từ cũng không sao. Nghe càng nhiều, tai càng quen với âm, nhịp và ngữ điệu tiếng Nhật.",
      },
    ],
  },
  {
    id: "luyen-noi",
    jp: "会話",
    name: "Luyện nói",
    tagline: "Biết ngữ pháp chưa đủ — cần biết người Nhật thật sự nói thế nào.",
    parts: [
      {
        label: "Tình huống",
        title: "Nói theo tình huống thực tế",
        text: "Giới thiệu bản thân, gọi món, đi khám bệnh, trao đổi ở nơi làm việc… học từ vựng và mẫu câu dùng được ngay.",
      },
      {
        label: "Tự nhiên",
        title: "Cách nói của người Nhật",
        text: "Có những câu nói rất bình thường trong tiếng Việt nhưng người Nhật ít dùng, như gọi người đối diện là あなた. Học cách diễn đạt tự nhiên hơn.",
      },
      {
        label: "Vận dụng",
        title: "Áp dụng phần phát âm",
        text: "Luyện nhịp, trọng âm và ngữ điệu ngay trong hội thoại, để phần phát âm đã học thành phản xạ.",
      },
      {
        label: "Chữa lỗi",
        title: "Video nhận xét thử thách",
        text: "Xem lại video Fumie nhận xét các bài thử thách. Học từ lỗi sai thường gặp của các bạn học viên khác.",
      },
    ],
  },
];

/** Thử thách phát âm hằng tháng (dành cho gói Plus) */
export const challengeSteps = [
  { title: "Chọn cấp độ", text: "Mỗi tháng có một chủ đề mới với câu luyện cho 3 cấp độ: Sơ cấp, Trung cấp, Nâng cao." },
  { title: "Luyện tập", text: "Luyện theo audio mẫu và file PDF có đánh dấu trọng âm, ngữ điệu và các điểm cần chú ý." },
  { title: "Ghi âm & gửi bài", text: "Ghi âm giọng đọc của bạn và gửi vào nhóm học viên." },
  { title: "Nhận nhận xét", text: "Fumie nghe từng bài và gửi nhận xét riêng: chỗ nào tốt, chỗ nào cần sửa, sửa thế nào." },
];

export const challengeExample = {
  level: "Sơ cấp",
  theme: "Mùa xuân",
  jp: "はるになりました。さくらがとてもきれいです。",
  vi: "Mùa xuân đã đến. Hoa anh đào rất đẹp.",
};

export type Plan = {
  id: string;
  name: string;
  /** Giá (VNĐ). null = chưa công bố, hiển thị "Đang cập nhật" */
  price: number | null;
  period: string;
  description: string;
  features: { text: string; included: boolean }[];
  featured?: boolean;
  badge?: string;
};

/** ĐỀ XUẤT — gói học & quyền lợi. Điền giá vào `price` (ví dụ 290000). */
export const plans: Plan[] = [
  {
    id: "co-ban",
    name: "Cơ bản",
    price: null,
    period: "tháng",
    description: "Tự học theo tốc độ của bạn, tập trung luyện nghe và phát âm.",
    features: [
      { text: "Xem toàn bộ video 3 chương trình", included: true },
      { text: "Tài liệu PDF đi kèm", included: true },
      { text: "Nhóm hỏi đáp riêng", included: false },
      { text: "Thử thách phát âm hằng tháng", included: false },
      { text: "Nhận xét phát âm riêng", included: false },
    ],
  },
  {
    id: "plus",
    name: "Plus",
    price: null,
    period: "tháng",
    description: "Dành cho bạn muốn được Fumie nghe và sửa phát âm cho riêng mình.",
    featured: true,
    badge: "Phổ biến nhất",
    features: [
      { text: "Xem toàn bộ video 3 chương trình", included: true },
      { text: "Tài liệu PDF đi kèm", included: true },
      { text: "Nhóm hỏi đáp riêng", included: true },
      { text: "Thử thách phát âm hằng tháng", included: true },
      { text: "Nhận xét phát âm riêng từ Fumie", included: true },
      { text: "Đặt lịch học 1-1 (tính phí riêng)", included: true },
    ],
  },
  {
    id: "plus-nam",
    name: "Plus 12 tháng",
    price: null,
    period: "năm",
    description: "Toàn bộ quyền lợi gói Plus, đăng ký một lần cho cả năm học.",
    features: [
      { text: "Toàn bộ quyền lợi gói Plus", included: true },
      { text: "Theo dõi tiến bộ phát âm qua 12 tháng", included: true },
      { text: "Không cần chuyển khoản lại mỗi tháng", included: true },
    ],
  },
];

export const formatVnd = (n: number) => n.toLocaleString("vi-VN") + "đ";

/** Các bước đăng ký bằng chuyển khoản */
export const enrollSteps = [
  { title: "Chọn gói & điền thông tin", text: "Chọn gói học phù hợp và để lại tên, số điện thoại/Zalo." },
  { title: "Chuyển khoản hoặc quét QR", text: "Chuyển khoản theo thông tin hiển thị, ghi đúng nội dung chuyển khoản." },
  { title: "Gửi xác nhận qua Zalo", text: "Gửi ảnh chụp giao dịch cho Fumie qua Zalo." },
  { title: "Kích hoạt & bắt đầu học", text: "Fumie xác nhận thanh toán, kích hoạt và gửi hướng dẫn vào học cho bạn." },
];

export const membershipFaqs: FaqItem[] = [
  {
    question: "Học qua video khác gì lớp học trực tiếp qua Zoom?",
    answer:
      "Khóa học video giúp bạn học mọi lúc, xem lại không giới hạn và luyện phát âm thường xuyên với chi phí thấp hơn. Nếu bạn muốn giáo viên kèm trực tiếp theo lịch cố định, hãy tham khảo các lớp 1-1 và nhóm nhỏ qua Zoom.",
  },
  {
    question: "Mình mới bắt đầu học tiếng Nhật thì có học được không?",
    answer:
      "Được. Chương trình Phát âm bắt đầu từ từng âm của Hiragana, Katakana. Bắt đầu với phát âm đúng ngay từ đầu sẽ giúp bạn không phải sửa thói quen sai về sau.",
  },
  {
    question: "Thanh toán như thế nào?",
    answer:
      "Bạn chuyển khoản hoặc quét mã QR theo thông tin ở phần Đăng ký, ghi đúng nội dung chuyển khoản, sau đó gửi ảnh giao dịch cho Fumie qua Zalo. Fumie sẽ xác nhận và kích hoạt cho bạn.",
  },
  {
    question: "Gói tháng có tự động gia hạn không?",
    answer:
      "Không. Vì thanh toán bằng chuyển khoản nên gói học không tự động trừ tiền. Khi gần hết hạn, nếu muốn học tiếp, bạn chỉ cần chuyển khoản cho tháng tiếp theo.",
  },
  {
    question: "Gói Cơ bản và gói Plus khác nhau thế nào?",
    answer:
      "Cả hai gói đều xem được toàn bộ video và tài liệu. Gói Plus có thêm nhóm hỏi đáp, thử thách phát âm hằng tháng và nhận xét phát âm riêng từ Fumie.",
  },
  {
    question: "Mình muốn được kèm 1-1 thì sao?",
    answer:
      "Học viên gói Plus có thể đặt lịch học 1-1 với Fumie (tính phí riêng). Bạn cũng có thể đăng ký các lớp Kaiwa 1-1 hoặc luyện phỏng vấn qua Zoom.",
  },
];
