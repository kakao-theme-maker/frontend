// src/config/community.ts
import type { BoardSortType } from "@/api/types";

export const SORT_OPTIONS = ["최신순", "인기순"] as const;

export const THEME_SORT_OPTIONS = ["최신순", "오래된순"] as const;

// 화면 정렬 옵션 → 서버 정렬 기준(sort_type)
export const SORT_TYPES: Record<(typeof SORT_OPTIONS)[number], BoardSortType> = {
  최신순: "CREATED_DESC",
  인기순: "PREFER_DESC",
};

// 에셋 필터 칩 묶음 (제목과 칩 이름)
export const ASSET_FILTER_GROUPS = [
  { title: "프로필 및 기본배경", items: ["기본 프로필", "메인 배경"] },
  { title: "채팅방", items: ["채팅창 배경", "말풍선"] },
  { title: "잠금화면", items: ["잠금 배경", "잠금 불릿"] },
];

// 칩 이름 → 서버 typeCode (에셋 목록 API는 typeCode를 하나만 받음)
// 말풍선과 잠금 불릿은 여러 typeCode로 이루어져 있어서 대표 하나로 거름
export const ASSET_FILTER_TYPE_CODES: Record<string, string> = {
  "기본 프로필": "defaultProfileStyleProfileImage",
  "메인 배경": "mainviewStylePrimaryBackgroundImage",
  "채팅창 배경": "chatRoomBackgroundImage",
  "말풍선": "messageCellStyleSendBackgroundImage",
  "잠금 배경": "passcodeBackgroundImage",
  "잠금 불릿": "passcodeStyleBulletFirstImage",
};
