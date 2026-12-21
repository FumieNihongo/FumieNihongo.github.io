import type { Testimonial } from "@/types";

/**
 * PHẢN HỒI HỌC VIÊN
 * Hiện là NỘI DUNG MẪU (isSample: true) để minh họa bố cục.
 * Thay bằng phản hồi thật và đổi isSample thành false (hoặc xóa dòng).
 * Có thể thêm ảnh chụp phản hồi: screenshot: "/testimonials/ten-file.jpg"
 */
export const testimonials: Testimonial[] = [
  {
    id: "sample-1",
    name: "Học viên A.",
    course: "Tiếng Nhật Sơ cấp N5",
    content: "Đây là vị trí hiển thị cảm nhận của học viên khóa N5. Vui lòng thay bằng phản hồi thực tế.",
    isSample: true,
  },
  {
    id: "sample-2",
    name: "Học viên B.",
    course: "Kaiwa – Giao tiếp tiếng Nhật",
    content: "Đây là vị trí hiển thị cảm nhận của học viên lớp Kaiwa. Vui lòng thay bằng phản hồi thực tế.",
    isSample: true,
  },
  {
    id: "sample-3",
    name: "Học viên C.",
    course: "Luyện phỏng vấn tiếng Nhật",
    content: "Đây là vị trí hiển thị cảm nhận của học viên lớp luyện phỏng vấn. Vui lòng thay bằng phản hồi thực tế.",
    isSample: true,
  },
  {
    id: "sample-4",
    name: "Học viên D.",
    course: "Tiếng Nhật Sơ cấp N4",
    content: "Đây là vị trí hiển thị cảm nhận của học viên khóa N4. Vui lòng thay bằng phản hồi thực tế.",
    isSample: true,
  },
];
