// src/utils/bubbleStyle.ts
import type { CSSProperties } from "react";
import type { Inset } from "@/api/types";
import type { ImageSize } from "./image";

// 말풍선 인셋은 서버와 같은 기준을 씀 (모두 원본 이미지 px)
// - stretchX / stretchY: 이미지가 늘어나는 지점의 좌표 (왼쪽 / 위에서 잰 거리). 이 지점의 1px만 늘어나고 나머지는 원래 모양을 유지
// - top, left, bottom, right: 이미지 가장자리에서 글자까지의 여백

// 카카오톡 화면에서 말풍선 이미지가 차지하는 기본 크기 (iOS 템플릿의 80x70 @2x 이미지 기준)
const DISPLAY_SIZE: ImageSize = { width: 40, height: 35 };

// 기본 테마 말풍선 이미지의 원본 크기 (customizeStore의 기본 인셋이 이 크기를 기준으로 함)
export const DEFAULT_BUBBLE_SIZE: ImageSize = { width: 80, height: 70 };

// "url 34px 34px" 문자열을 { url, stretchX, stretchY }로 파싱
export function parseAsset(value: string) {
  const [url = "", stretchX, stretchY] = value.trim().split(/\s+/);
  return { url, stretchX: parseInt(stretchX) || 0, stretchY: parseInt(stretchY) || 0 };
}

// url과 늘어나는 지점을 "url 34px 34px" 문자열로 변환
export function formatAsset(url: string, stretchX: number, stretchY: number) {
  return `${url} ${stretchX}px ${stretchY}px`;
}

// "top left bottom right" 형태의 여백 문자열을 파싱
export function parseEdgeInsets(insets: string) {
  const [top = 0, left = 0, bottom = 0, right = 0] = insets
    .trim()
    .split(/\s+/)
    .map((value) => parseInt(value) || 0);
  return { top, right, bottom, left };
}

// 여백 값을 "top left bottom right" 형태의 문자열로 변환
export function formatEdgeInsets({ top, left, bottom, right }: { top: number; left: number; bottom: number; right: number }) {
  return `${top}px ${left}px ${bottom}px ${right}px`;
}

const clamp = (value: number, max: number) => Math.min(Math.max(value, 0), Math.max(max, 0));

// 인셋을 이미지 범위 안으로 보정 (글자 영역이 최소 1px은 남도록)
export function clampInset(inset: Inset, { width, height }: ImageSize): Inset {
  const left = clamp(inset.left, width - 1);
  const top = clamp(inset.top, height - 1);
  return {
    stretchX: clamp(inset.stretchX, width - 1),
    stretchY: clamp(inset.stretchY, height - 1),
    top,
    left,
    bottom: clamp(inset.bottom, height - top - 1),
    right: clamp(inset.right, width - left - 1),
  };
}

// 다른 크기의 이미지에 맞게 인셋을 같은 비율로 변환
export function scaleInset(inset: Inset, from: ImageSize, to: ImageSize): Inset {
  const x = (value: number) => Math.round((value * to.width) / from.width);
  const y = (value: number) => Math.round((value * to.height) / from.height);
  return clampInset(
    {
      stretchX: x(inset.stretchX),
      stretchY: y(inset.stretchY),
      top: y(inset.top),
      left: x(inset.left),
      bottom: y(inset.bottom),
      right: x(inset.right),
    },
    to,
  );
}

// 말풍선 스타일 계산 (box: 최소 크기와 글자 여백 / image: 늘어나는 지점만 늘린 배경 이미지)
export function getBubbleStyle(url: string, rawInset: Inset, size: ImageSize): { box: CSSProperties; image: CSSProperties } {
  const inset = clampInset(rawInset, size);
  const scale = Math.min(DISPLAY_SIZE.width / size.width, DISPLAY_SIZE.height / size.height);
  const px = (value: number) => `${value * scale}px`;

  // 늘어나는 1px을 뺀 위, 오른쪽, 아래, 왼쪽의 고정 영역
  const fixed = [
    inset.stretchY,
    size.width - inset.stretchX - 1,
    size.height - inset.stretchY - 1,
    inset.stretchX,
  ];

  return {
    box: {
      minWidth: px(size.width),
      minHeight: px(size.height),
      padding: `${px(inset.top)} ${px(inset.right)} ${px(inset.bottom)} ${px(inset.left)}`,
    },
    image: {
      border: "1px solid transparent",
      borderImageSource: `url("${url}")`,
      borderImageSlice: `${fixed.join(" ")} fill`,
      borderImageWidth: fixed.map(px).join(" "),
    },
  };
}
