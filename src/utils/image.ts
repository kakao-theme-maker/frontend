// src/utils/image.ts
export interface ImageSize {
  width: number;
  height: number;
}

// 이미지를 불러와 원본 크기(px) 반환
export function loadImageSize(url: string): Promise<ImageSize> {
  return new Promise((resolve, reject) => {
    const image = new Image();
    image.onload = () => resolve({ width: image.naturalWidth, height: image.naturalHeight });
    image.onerror = () => reject(new Error("이미지를 불러오지 못했어요."));
    image.src = url;
  });
}
