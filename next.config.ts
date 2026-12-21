import type { NextConfig } from "next";

/**
 * Xuất website tĩnh (thư mục `out/`) để có thể triển khai lên bất kỳ hosting nào
 * (Vercel, Netlify, Cloudflare Pages, GitHub Pages, hosting cPanel...).
 * Khi cần API route / đăng nhập học viên, chỉ cần bỏ dòng `output: "export"`.
 */
const nextConfig: NextConfig = {
  output: "export",
  trailingSlash: true,
  images: { unoptimized: true },
};

export default nextConfig;
