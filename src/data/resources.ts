import type { Resource } from "@/types";

/** Thư viện tài liệu — điền `href` (link PDF, Google Drive...) khi tài liệu sẵn sàng. */
export const resources: Resource[] = [
  { id: "kana", title: "Bảng Hiragana – Katakana", description: "Bảng chữ cái cơ bản (46 chữ mỗi hệ) kèm số nét, gợi ý thứ tự nét, từ vựng ví dụ và mẹo phân biệt chữ dễ nhầm.", level: "N5", type: "PDF", href: "/tai-lieu/bang-hiragana-katakana.pdf?v=2" },
  { id: "n5-grammar", title: "Tổng hợp ngữ pháp N5", description: "Các mẫu câu N5 kèm ví dụ và giải thích tiếng Việt.", level: "N5", type: "PDF" },
  { id: "n4-grammar", title: "Tổng hợp ngữ pháp N4", description: "Các mẫu ngữ pháp N4 trọng tâm, có so sánh dễ nhầm.", level: "N4", type: "PDF" },
  { id: "kanji-n5", title: "Kanji N5 theo chủ đề", description: "Kanji N5 nhóm theo chủ đề, kèm từ vựng thông dụng.", level: "N5", type: "PDF" },
  { id: "self-intro", title: "Mẫu giới thiệu bản thân (自己紹介)", description: "Khung bài giới thiệu bản thân cho đời sống và phỏng vấn.", level: "N4 – Phỏng vấn", type: "Bài tập" },
  { id: "business-phrases", title: "Mẫu câu tiếng Nhật công sở", description: "Mẫu câu chào hỏi, báo cáo, nhờ vả thường dùng tại công ty Nhật.", level: "Kaiwa", type: "Bảng tổng hợp" },
];
