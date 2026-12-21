/** Hồ sơ giáo viên — chỉ dùng thông tin đã được cung cấp, không tự bổ sung. */
export const teacher = {
  name: "Fumie",
  role: "Giáo viên tiếng Nhật",
  intro: [
    "Với nền tảng chuyên môn về tiếng Nhật cùng kinh nghiệm học tập và làm việc tại Nhật Bản, Fumie mong muốn giúp người học không chỉ nắm chắc kiến thức mà còn có thể tự tin sử dụng tiếng Nhật trong cuộc sống và công việc.",
    "Mỗi học viên đều có xuất phát điểm và mục tiêu khác nhau. Vì vậy, Fumie luôn chú trọng việc tìm hiểu nhu cầu, xây dựng lộ trình phù hợp và đồng hành trong suốt quá trình học tập.",
  ],
  highlights: [
    { label: "JLPT", value: "N1", note: "Chứng chỉ năng lực tiếng Nhật cao nhất" },
    { label: "Kinh nghiệm", value: "8 năm", note: "Làm việc tại doanh nghiệp Nhật Bản" },
    { label: "Du học", value: "宇都宮", note: "Đại học Utsunomiya, Nhật Bản" },
  ],
  credentials: [
    {
      icon: "grad",
      title: "Đại học Hà Nội",
      text: "Tốt nghiệp loại Giỏi ngành Ngôn ngữ Nhật.",
    },
    { icon: "cert", title: "JLPT N1", text: "Chứng chỉ năng lực tiếng Nhật cấp độ N1." },
    {
      icon: "plane",
      title: "Học tập tại Nhật Bản",
      text: "Từng học tập tại Đại học Utsunomiya, Nhật Bản.",
    },
    {
      icon: "office",
      title: "8 năm tại doanh nghiệp Nhật",
      text: "Kinh nghiệm làm việc thực tế trong môi trường doanh nghiệp Nhật Bản.",
    },
    {
      icon: "teach",
      title: "Kinh nghiệm giảng dạy",
      text: "Giảng dạy tiếng Nhật tại trung tâm ngoại ngữ, trường đại học và gia sư.",
    },
    {
      icon: "translate",
      title: "Biên phiên dịch",
      text: "Các lĩnh vực IT, nhân sự, cơ khí, tự động hóa, xây dựng và Kaigo.",
    },
    {
      icon: "handshake",
      title: "Hỗ trợ phỏng vấn & hội thảo",
      text: "Hỗ trợ phỏng vấn, hội thảo du học và giao tiếp trong môi trường doanh nghiệp Nhật Bản.",
    },
  ] as const,
  fields: ["IT", "Nhân sự", "Cơ khí", "Tự động hóa", "Xây dựng", "Kaigo"],
  coreValues: [
    "Học đúng trình độ",
    "Lộ trình cá nhân hóa",
    "Tăng cường thực hành",
    "Giáo viên trực tiếp hướng dẫn và sửa lỗi",
    "Học để sử dụng được tiếng Nhật trong thực tế",
  ],
};

export type CredentialIcon = (typeof teacher.credentials)[number]["icon"];
