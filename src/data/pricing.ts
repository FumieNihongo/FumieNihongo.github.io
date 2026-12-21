import type { LearningFormat, PricingPlan } from "@/types";

/** Học phí tham khảo — chỉnh sửa tại đây. Không thêm ưu đãi chưa được xác nhận. */
export const pricingPlans: PricingPlan[] = [
  {
    id: "group",
    name: "Lớp nhóm nhỏ",
    price: "100.000đ – 150.000đ",
    unit: "/buổi",
    description: "Áp dụng cho các lớp N5, N4 và Kaiwa nhóm nhỏ. Tương tác, thực hành cùng bạn học.",
  },
  {
    id: "kaiwa-1-1",
    name: "Lớp Kaiwa 1-1",
    price: "150.000đ – 220.000đ",
    unit: "/buổi",
    description: "Giáo viên theo sát, sửa lỗi trực tiếp và cá nhân hóa hoàn toàn nội dung.",
    featured: true,
  },
  {
    id: "interview",
    name: "Lớp luyện phỏng vấn",
    price: "Tư vấn theo nhu cầu",
    description: "Thiết kế theo vị trí ứng tuyển, ngành nghề và thời gian phỏng vấn của bạn.",
  },
];

export const pricingNote =
  "Đây là mức giá tham khảo, có thể thay đổi theo chương trình, thời lượng và hình thức học.";

export const learningFormats: LearningFormat[] = [
  {
    icon: "one",
    title: "Học 1-1",
    description: "Giáo viên theo sát và cá nhân hóa hoàn toàn.",
  },
  {
    icon: "group",
    title: "Học nhóm nhỏ",
    description: "Tăng cường tương tác và thực hành cùng các học viên.",
  },
  {
    icon: "zoom",
    title: "Học online qua Zoom",
    description: "Linh hoạt về địa điểm và thời gian.",
  },
];

export const getPlan = (id: string) => pricingPlans.find((p) => p.id === id);
