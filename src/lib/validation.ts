/** Kiểm tra dữ liệu form đăng ký tư vấn (dùng chung client — và server khi có API) */
export type ConsultForm = {
  fullName: string;
  phone: string;
  email: string;
  course: string;
  level: string;
  goal: string;
  message: string;
  website: string; // honeypot chống spam
};

export type FormErrors = Partial<Record<keyof ConsultForm, string>>;

export function validateConsult(v: ConsultForm): FormErrors {
  const e: FormErrors = {};
  const name = v.fullName.trim();
  if (!name) e.fullName = "Vui lòng nhập họ và tên.";
  else if (name.length < 2 || name.length > 60) e.fullName = "Họ và tên cần từ 2 đến 60 ký tự.";

  const phone = v.phone.replace(/[\s.\-()]/g, "");
  if (!phone) e.phone = "Vui lòng nhập số điện thoại hoặc Zalo.";
  else if (!/^(\+?84|0)\d{9,10}$/.test(phone)) e.phone = "Số điện thoại chưa hợp lệ (ví dụ: 0912 345 678).";

  if (v.email.trim() && !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v.email.trim())) e.email = "Email chưa đúng định dạng.";
  if (!v.course) e.course = "Vui lòng chọn khóa học quan tâm.";
  if (!v.level) e.level = "Vui lòng chọn trình độ hiện tại.";
  if (v.message.length > 1000) e.message = "Nội dung tối đa 1000 ký tự.";
  return e;
}

export const levelOptions = [
  "Chưa biết gì (bắt đầu từ đầu)",
  "Đã học bảng chữ cái",
  "Đang học / đã học N5",
  "Đang học / đã học N4",
  "Từ N3 trở lên",
  "Mất gốc, muốn học lại",
];

export const goalOptions = [
  "Xây nền tảng tiếng Nhật",
  "Thi JLPT",
  "Giao tiếp tự tin hơn",
  "Phỏng vấn xin việc công ty Nhật",
  "Sử dụng tiếng Nhật trong công việc",
  "Du học / sinh sống tại Nhật",
  "Khác",
];
