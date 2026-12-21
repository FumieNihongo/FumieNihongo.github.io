import { Button } from "@/components/ui/Button";

export default function NotFound() {
  return (
    <section className="grid min-h-[70vh] place-items-center px-5 pt-24 text-center">
      <div>
        <p className="jp text-7xl font-bold text-sakura">迷子</p>
        <h1 className="mt-4 text-2xl font-bold">Không tìm thấy trang</h1>
        <p className="mt-2 text-ink-soft">Trang bạn tìm có thể đã được di chuyển hoặc không tồn tại.</p>
        <div className="mt-6 flex justify-center gap-3">
          <Button href="/">Về trang chủ</Button>
          <Button href="/khoa-hoc/" variant="outline">Xem khóa học</Button>
        </div>
      </div>
    </section>
  );
}
