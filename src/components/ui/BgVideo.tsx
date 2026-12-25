"use client";

import { useEffect, useRef } from "react";

/**
 * Video nền tự chạy, không tiếng, lặp lại.
 * - Gán `muted` bằng JS để iOS/Chrome cho phép tự phát.
 * - Người dùng bật "giảm chuyển động" trong máy → chỉ hiện ảnh poster.
 */
export function BgVideo({ src, poster, className }: { src: string; poster?: string; className?: string }) {
  const ref = useRef<HTMLVideoElement>(null);
  useEffect(() => {
    const v = ref.current;
    if (!v) return;
    v.muted = true;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      v.pause();
      return;
    }
    v.play().catch(() => {});
  }, []);
  return (
    <video
      ref={ref}
      className={className}
      src={src}
      poster={poster}
      autoPlay
      muted
      loop
      playsInline
      preload="auto"
      aria-hidden="true"
      tabIndex={-1}
      disablePictureInPicture
    />
  );
}
