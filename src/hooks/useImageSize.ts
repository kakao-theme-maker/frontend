// src/hooks/useImageSize.ts
import { useEffect, useState } from "react";
import { loadImageSize, type ImageSize } from "@/utils/image";

// 이미지 원본 크기 조회 훅 (불러오는 중이거나 실패하면 null)
export default function useImageSize(url: string): ImageSize | null {
  const [loaded, setLoaded] = useState<{ url: string; size: ImageSize } | null>(null);

  useEffect(() => {
    if (!url) return;
    let cancelled = false;
    loadImageSize(url)
      .then((size) => {
        if (!cancelled) setLoaded({ url, size });
      })
      .catch(() => undefined);
    return () => {
      cancelled = true;
    };
  }, [url]);

  return loaded?.url === url ? loaded.size : null;
}
