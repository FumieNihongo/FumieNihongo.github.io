import { pageMetadata } from "@/lib/seo";
import { PageHeader } from "@/components/ui/PageHeader";
import { Roadmap } from "@/components/sections/Roadmap";
import { Method } from "@/components/sections/Method";
import { CtaBand } from "@/components/sections/CtaBand";

export const metadata = pageMetadata({
  title: "Lộ trình học tiếng Nhật cá nhân hóa",
  description: "Lộ trình học tiếng Nhật từ N5, N4 đến Kaiwa và luyện phỏng vấn. Quy trình 5 bước: kiểm tra đầu vào, xác định điểm mạnh yếu, thiết kế lộ trình, thực hành và đánh giá tiến độ.",
  path: "/lo-trinh-hoc/",
});

export default function RoadmapPage() {
  return (
    <>
      <PageHeader
        jp="学習ロードマップ"
        title="Mỗi học viên – một lộ trình phù hợp"
        description="Không có một chương trình chung cho tất cả. Lộ trình của bạn được xây dựng từ trình độ hiện tại và mục tiêu thực tế."
        crumbs={[{ label: "Lộ trình học" }]}
      />
      <Roadmap withHeading={false} />
      <Method />
      <CtaBand title="Kiểm tra trình độ & nhận lộ trình riêng" />
    </>
  );
}
