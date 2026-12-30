// src/components/theme/customize/preview/PreviewBubble.tsx
import type { ReactNode } from "react";
import useImageSize from "@/hooks/useImageSize";
import { getBubbleStyle, parseAsset, parseEdgeInsets } from "@/utils/bubbleStyle";

interface PreviewBubbleProps {
  image: string;
  edgeInsets: string;
  children: ReactNode;
}

// 늘어나는 지점과 글자 여백을 실제 테마와 같은 방식으로 적용한 말풍선 프리뷰 컴포넌트
export default function PreviewBubble({ image, edgeInsets, children }: PreviewBubbleProps) {
  const { url, stretchX, stretchY } = parseAsset(image);
  const size = useImageSize(url);
  const style = size && getBubbleStyle(url, { stretchX, stretchY, ...parseEdgeInsets(edgeInsets) }, size);

  return (
    <div className="relative flex w-max max-w-56 items-center text-[13px] leading-[18px]" style={style?.box}>
      {style && <div aria-hidden="true" className="absolute inset-0" style={style.image} />}
      <span className="relative">{children}</span>
    </div>
  );
}
