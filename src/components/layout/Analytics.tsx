import Script from "next/script";
import { siteConfig } from "@/config/site";

/** Google Analytics 4 — chỉ tải khi có NEXT_PUBLIC_GA_ID. Có thể thêm Facebook Pixel, Tiktok Pixel... tại đây. */
export function Analytics() {
  if (!siteConfig.gaId) return null;
  return (
    <>
      <Script src={`https://www.googletagmanager.com/gtag/js?id=${siteConfig.gaId}`} strategy="afterInteractive" />
      <Script id="ga-init" strategy="afterInteractive">
        {`window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments);}gtag('js',new Date());gtag('config','${siteConfig.gaId}');`}
      </Script>
    </>
  );
}
