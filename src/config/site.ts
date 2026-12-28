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
    "Khóa học tiếng Nhật online từ cơ bản đến trung cấp N3, Kaiwa giao tiếp 1-1 và luyện phỏng vấn cùng giáo viên Fumie (JLPT N1, 8 năm làm việc tại doanh nghiệp Nhật). Lộ trình cá nhân hóa theo trình độ và mục tiêu.",
  keywords: [
    "học tiếng Nhật online",
    "tiếng Nhật N5",
    "tiếng Nhật N4",
    "tiếng Nhật N3",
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
  /**
   * LIÊN HỆ — website chỉ hiển thị Zalo (mã QR + nút mở Zalo).
   * Facebook, Messenger, TikTok, Email và giờ tư vấn hiện đang ẩn.
   */
  zalo: {
    /** Link mở Zalo (lấy từ mã QR) */
    link: "https://zaloapp.com/qr/p/cmglr083yayp",
    /** Ảnh mã QR Zalo trong /public/images */
    qrImage: "/images/zalo-qr.png",
  },

  /** Form đăng ký: URL nhận dữ liệu (Formspree, Google Apps Script...). Để trống = chế độ demo */
  formEndpoint: process.env.NEXT_PUBLIC_FORM_ENDPOINT || "https://formspree.io/f/mbgywjkl",

  /** Google Analytics 4 — điền mã G-XXXX vào biến môi trường NEXT_PUBLIC_GA_ID */
  gaId: process.env.NEXT_PUBLIC_GA_ID || "",

  /** Ảnh logo thương hiệu (hiển thị ở phần đầu trang chủ, mục giáo viên, cuối bài viết) */
  brandImage: "/images/logo-fumie.jpg",

  /** Bật/tắt các mục trên website */
  show: {
    /** Mức học phí tham khảo */
    pricing: false,
    /** Cảm nhận của học viên */
    testimonials: false,
  },
};

export const mainNav: NavItem[] = [
  { label: "Trang chủ", href: "/" },
  { label: "Khóa học", href: "/khoa-hoc/" },
  { label: "Lộ trình học", href: "/lo-trinh-hoc/" },
  { label: "Về giáo viên", href: "/giao-vien/" },
  { label: "Tài liệu học tập", href: "/tai-lieu/" },
  { label: "Blog", href: "/blog/" },
  { label: "Liên hệ", href: "/lien-he/" },
];

export const consultHref = "/lien-he/#dang-ky";
