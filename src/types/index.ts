/**
 * Kiểu dữ liệu dùng chung. Được thiết kế để sau này có thể chuyển sang CMS
 * (Sanity, Strapi, Notion, Supabase...) hoặc cơ sở dữ liệu mà không đổi giao diện.
 */

export type NavItem = { label: string; href: string };

export type ArtTheme = "sakura" | "matcha" | "sora" | "kin";

/** Ảnh minh họa: dùng `src` nếu có ảnh thật, nếu không sẽ tự vẽ ảnh minh họa theo `kanji` + `theme`. */
export type Cover = {
  src?: string;
  alt: string;
  kanji: string;
  theme: ArtTheme;
};

export type CourseLevel = "N5" | "N4" | "N3" | "Kaiwa" | "Phỏng vấn";

export type Course = {
  slug: string;
  code: string;
  title: string;
  jpTitle: string;
  level: CourseLevel;
  tagline: string;
  cover: Cover;
  audience: string[];
  highlights: string[];
  outcomes: string[];
  /** Nội dung chi tiết theo từng phần (dùng cho trang chi tiết khóa học) */
  modules: { title: string; items: string[] }[];
  formats: string[];
  /** id trong `pricing` */
  pricingId: string;
  /** Dành cho tương lai: id khóa học trong hệ thống LMS / khu vực học viên */
  lmsId?: string;
};

export type PricingPlan = {
  id: string;
  name: string;
  price: string;
  unit?: string;
  description: string;
  featured?: boolean;
};

export type LearningFormat = { title: string; description: string; icon: "one" | "group" | "zoom" };

export type Testimonial = {
  id: string;
  name: string;
  course: string;
  content: string;
  /** Ảnh chụp phản hồi (tin nhắn, bình luận...) — đặt file trong /public/testimonials */
  screenshot?: string;
  avatar?: string;
  /** true = nội dung mẫu, sẽ hiển thị nhãn "Nội dung mẫu – cần thay thế" */
  isSample?: boolean;
};

export type FaqItem = { question: string; answer: string };

export type PostCategory =
  | "tu-vung"
  | "ngu-phap"
  | "hoi-thoai"
  | "jlpt"
  | "cong-viec"
  | "van-hoa";

export type PostBlock =
  | { type: "p"; text: string }
  | { type: "h2"; text: string }
  | { type: "list"; items: string[] }
  | { type: "table"; head: string[]; rows: string[][] }
  | { type: "example"; jp: string; reading?: string; vi: string }
  | { type: "note"; text: string };

export type Post = {
  slug: string;
  title: string;
  excerpt: string;
  category: PostCategory;
  publishedAt: string; // ISO yyyy-mm-dd
  cover: Cover;
  readingMinutes: number;
  body: PostBlock[];
  isSample?: boolean;
};

export type Resource = {
  id: string;
  title: string;
  description: string;
  level: string;
  type: "PDF" | "Bảng tổng hợp" | "Video" | "Bài tập";
  href?: string; // để trống = "Sắp ra mắt"
};
