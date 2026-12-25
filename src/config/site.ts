/**
 * ============================================================
 *  CẤU HÌNH WEBSITE — chỉnh sửa thông tin thương hiệu & liên hệ tại đây
 * ============================================================
 */
import type { NavItem } from "@/types";

export const siteConfig = {
  name: "Học tiếng Nhật cùng Fumie",
  shortName: "Fumie",
  jpSlogan: "日本語を一緒に勉強しましょう！",
  description:
    "Khóa học tiếng Nhật online từ cơ bản đến N4, Kaiwa giao tiếp 1-1 và luyện phỏng vấn cùng giáo viên Fumie (JLPT N1, 8 năm làm việc tại doanh nghiệp Nhật). Lộ trình cá nhân hóa theo trình độ và mục tiêu.",
  keywords: [
    "học tiếng Nhật online",
    "tiếng Nhật N5",
    "tiếng Nhật N4",
    "Kaiwa 1-1",
    "luyện phỏng vấn tiếng Nhật",
    "giáo viên tiếng Nhật",
    "Fumie",
  ],
  url: process.env.NEXT_PUBLIC_SITE_URL || "https://hoctiengnhatcungfumie.vn",
  locale: "vi_VN",
  ogImage: "/og-image.png",
  message:
    "Học tiếng Nhật không chỉ để vượt qua một kỳ thi, mà còn để có thể tự tin sử dụng tiếng Nhật trong cuộc sống và công việc.",

  /** Thông tin liên hệ — thay bằng thông tin thật */
  contact: {
    phone: "0900 000 000",
    zaloPhone: "0900000000",
    email: "lienhe@hoctiengnhatcungfumie.vn",
    workingHours: "Tư vấn: 8:00 – 22:00 hằng ngày",
  },

  /** Mạng xã hội — thay bằng đường dẫn thật */
  social: {
    facebook: "https://www.facebook.com/",
    messenger: "https://m.me/",
    tiktok: "https://www.tiktok.com/",
    zalo: "https://zalo.me/0900000000",
    /** Để trống = chưa hiển thị */
    youtube: "",
    podcast: "",
  },

  /**
   * THÔNG TIN CHUYỂN KHOẢN cho khóa học video (membership)
   * - bankId: mã ngân hàng theo VietQR, ví dụ "VCB", "TCB", "MB", "ACB", "VPB", "BIDV", "ICB" (VietinBank)
   * - Điền đủ bankId + accountNumber + accountName thì website tự tạo mã QR chuyển khoản.
   */
  payment: {
    bankName: "",
    bankId: "",
    accountNumber: "",
    accountName: "",
    /** Nội dung chuyển khoản = transferPrefix + số điện thoại học viên */
    transferPrefix: "FUMIE",
  },

  /**
   * VIDEO NỀN phần đầu trang chủ (tự chạy, không tiếng, lặp lại).
   * Đặt file vào /public/videos rồi điền đường dẫn. Để src = "" thì dùng ảnh chân dung như cũ.
   * Gợi ý: video 10–20 giây, ngang 16:9, 1280×720, MP4 (H.264), dung lượng dưới 3 MB.
   */
  heroVideo: {
    src: "/videos/hero-demo.mp4",
    poster: "/videos/hero-demo.jpg",
    /** true = đang dùng video mẫu, hiển thị nhãn "Video mẫu" */
    isSample: true,
  },

  /** ID video YouTube giới thiệu (phần sau "v=" trong link). Để trống = chưa hiển thị */
  introVideoId: "",

  /** Form đăng ký: URL nhận dữ liệu (Formspree, Google Apps Script...). Để trống = chế độ demo */
  formEndpoint: process.env.NEXT_PUBLIC_FORM_ENDPOINT || "",

  /** Google Analytics 4 — điền mã G-XXXX vào biến môi trường NEXT_PUBLIC_GA_ID */
  gaId: process.env.NEXT_PUBLIC_GA_ID || "",

  /** Ảnh chân dung giáo viên: đặt file vào /public/images và điền đường dẫn, ví dụ "/images/fumie.jpg" */
  teacherPhoto: "",
};

export const mainNav: NavItem[] = [
  { label: "Trang chủ", href: "/" },
  { label: "Chương trình", href: "/#chuong-trinh" },
  { label: "Bảng giá", href: "/#bang-gia" },
  { label: "Lớp 1-1 & nhóm", href: "/lop-hoc-truc-tiep/" },
  { label: "Về giáo viên", href: "/giao-vien/" },
  { label: "Blog", href: "/blog/" },
  { label: "Liên hệ", href: "/lien-he/" },
];

/** Nút nổi bật trên thanh menu */
export const headerCta = { label: "ĐĂNG KÝ HỌC", href: "/#dang-ky" };

/** Đăng ký tư vấn lớp học trực tiếp qua Zoom */
export const consultHref = "/lien-he/#dang-ky";
