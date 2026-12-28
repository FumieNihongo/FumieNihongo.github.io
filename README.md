# Học tiếng Nhật cùng Fumie — Website

Website giới thiệu khóa học tiếng Nhật online của giáo viên Fumie.
**Next.js 16 (App Router) · TypeScript · Tailwind CSS 4** — xuất ra website tĩnh, tải nhanh, chuẩn SEO.

## Chạy thử

```bash
npm install
npm run dev        # http://localhost:3000
npm run build      # xuất website tĩnh vào thư mục out/
```

Thư mục `out/` có thể tải thẳng lên bất kỳ hosting nào: Vercel, Netlify, Cloudflare Pages, GitHub Pages, hosting cPanel...

## Các trang

| Đường dẫn | Nội dung |
|---|---|
| `/` | Trang chủ đủ 11 phần: Hero, khóa học, lộ trình, phương pháp, giáo viên, học phí, cảm nhận, blog, FAQ, đăng ký |
| `/khoa-hoc/` | Danh sách khóa học + học phí |
| `/khoa-hoc/<slug>/` | Chi tiết từng khóa (N5, N4, Kaiwa, Phỏng vấn) |
| `/lo-trinh-hoc/` | Lộ trình & quy trình học 5 bước |
| `/giao-vien/` | Hồ sơ giáo viên Fumie |
| `/tai-lieu/` | Thư viện tài liệu |
| `/blog/`, `/blog/<slug>/` | Danh sách bài viết (lọc theo chủ đề) và bài chi tiết |
| `/lien-he/` | Form đăng ký tư vấn + kênh liên hệ + FAQ |

Kèm theo: `sitemap.xml`, `robots.txt`, `manifest.webmanifest`, favicon, ảnh Open Graph, dữ liệu có cấu trúc (JSON-LD) cho tổ chức, khóa học, bài viết và FAQ.

## Chỉnh sửa nội dung — KHÔNG cần sửa giao diện

| Muốn sửa | Mở file |
|---|---|
| Liên hệ Zalo (link + mã QR `public/images/zalo-qr.png`) | `zalo` trong `src/config/site.ts` |
| Logo thương hiệu (`public/images/logo-fumie.jpg`) | `brandImage` trong `src/config/site.ts` |
| **Bật/tắt mục học phí tham khảo, cảm nhận học viên** | `show` trong `src/config/site.ts` (`true` = hiện, `false` = ẩn) |
| Menu | `mainNav` trong `src/config/site.ts` |
| Khóa học | `src/data/courses.ts` |
| Học phí, hình thức học | `src/data/pricing.ts` |
| Hồ sơ giáo viên | `src/data/teacher.ts` |
| Lộ trình, phương pháp | `src/data/roadmap.ts` |
| FAQ | `src/data/faqs.ts` |
| Cảm nhận học viên | `src/data/testimonials.ts` |
| Bài viết blog | `src/data/posts.ts` |
| Tài liệu tải về | `src/data/resources.ts` |

- **Ảnh khóa học / bài viết:** mỗi mục có `cover`. Thêm `src: "/images/ten-anh.jpg"` để dùng ảnh thật. Khi chưa có ảnh, website tự vẽ ảnh minh họa từ chữ Kanji.
- **Cảm nhận học viên:** hiện là *nội dung mẫu* và hiển thị nhãn “Nội dung mẫu – cần thay thế”. Khi có phản hồi thật, thay nội dung và xóa dòng `isSample: true`. Có thể thêm ảnh chụp phản hồi bằng `screenshot: "/testimonials/anh.jpg"`.
- **Bài viết mới:** thêm một phần tử vào mảng `posts`. Trang chi tiết, sitemap và danh sách sẽ tự cập nhật.

## Biến môi trường (`.env.local`, xem `.env.example`)

| Biến | Ý nghĩa |
|---|---|
| `NEXT_PUBLIC_SITE_URL` | Tên miền chính thức (dùng cho SEO, sitemap, Open Graph) |
| `NEXT_PUBLIC_GA_ID` | Mã Google Analytics 4 (`G-XXXX`). Để trống thì không tải |
| `NEXT_PUBLIC_FORM_ENDPOINT` | URL nhận dữ liệu form tư vấn (Formspree, Google Apps Script, Make, Zapier...). Form gửi JSON bằng phương thức POST |

> ⚠️ Khi chưa đặt `NEXT_PUBLIC_FORM_ENDPOINT`, form chạy ở **chế độ demo**: vẫn kiểm tra dữ liệu và hiện thông báo thành công, nhưng **dữ liệu chưa được gửi đi đâu cả**. Cần cấu hình biến này trước khi đưa website lên chạy thật.

## Cấu trúc mã nguồn

```
src/
  app/            # Các trang (App Router) + sitemap, robots, manifest
  components/
    layout/       # Header (sticky), Footer, nút Zalo/Messenger nổi, Analytics
    sections/     # Từng phần của trang (Hero, Courses, Roadmap, ...)
    ui/           # Button, Card, Form, Reveal (hiệu ứng khi cuộn)...
    illustrations/# Ảnh minh họa SVG (hoa anh đào, ảnh bìa, chân dung)
  config/site.ts  # Cấu hình thương hiệu & liên hệ
  data/           # Toàn bộ nội dung (có thể chuyển sang CMS sau này)
  lib/            # SEO, kiểm tra form, tiện ích
  types/          # Kiểu dữ liệu dùng chung
```

## Mở rộng trong tương lai

- Kiểu dữ liệu trong `src/types` được thiết kế để chuyển sang CMS hoặc cơ sở dữ liệu (Sanity, Strapi, Supabase...) mà không phải sửa giao diện.
- `Course.lmsId` để sẵn cho việc liên kết khu vực học viên / bài tập trực tuyến.
- Khi cần API route, đăng nhập hay khu vực học viên: bỏ dòng `output: "export"` trong `next.config.ts` rồi triển khai lên Vercel hoặc Node server.
