// src/types/asset.ts
// 에셋 글쓰기 화면에서 한 칸(typeCode)에 채워진 이미지
export interface AssetSlotValue {
  // 미리보기 URL (새 파일은 blob URL, 불러온 에셋은 서버 이미지 URL)
  url: string;
  // 새로 올린 PNG 파일 (글 올릴 때 디자인 컴포넌트로 업로드됨)
  file?: File;
  // 이미 서버에 있는 에셋 ID (내 테마에서 불러온 경우)
  designComponentId?: number;
}

// typeCode -> 채워진 이미지
export type AssetSlots = Record<string, AssetSlotValue>;
