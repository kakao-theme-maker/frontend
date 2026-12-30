// src/config/assetSlots.ts
// 에셋 글쓰기/상세에서 쓰는 이미지 슬롯(typeCode) 정의

// 단일 이미지 슬롯 (한 칸에 이미지 하나)
export const ASSET_SINGLE_SLOTS = [
  { typeCode: "defaultProfileStyleProfileImage", label: "기본 프로필" },
  { typeCode: "mainviewStylePrimaryBackgroundImage", label: "메인 배경" },
  { typeCode: "passcodeBackgroundImage", label: "잠금화면 배경 이미지" },
  // iOS 테마에만 쓰이는 이미지
  { typeCode: "passcodeStyleKeypadPressedImage", label: "잠금 프레스 (iOS)" },
  { typeCode: "chatRoomBackgroundImage", label: "채팅방 배경" },
  { typeCode: "tabbarStyleBackgroundImage", label: "탭배경" },
] as const;

// 탭 아이콘: 열 = 탭, 행 = 안눌림/눌림
export const ASSET_TAB_ICON_COLUMNS = [
  { label: "친구탭", base: "tabbarStyleFriendsNormalIconImage", alt: "tabbarStyleFriendsSelectedIconImage" },
  { label: "채팅탭", base: "tabbarStyleChatsNormalIconImage", alt: "tabbarStyleChatsSelectedIconImage" },
  { label: "지금탭", base: "tabbarStyleOpenChatsNormalIconImage", alt: "tabbarStyleOpenChatsSelectedIconImage" },
  { label: "쇼핑탭", base: "tabbarStyleShoppingNormalIconImage", alt: "tabbarStyleShoppingSelectedIconImage" },
  { label: "더보기탭", base: "tabbarStyleMoreNormalIconImage", alt: "tabbarStyleMoreSelectedIconImage" },
] as const;

// 말풍선: 열 = 보낸/받은, 행 = 첫번째/연속
export const ASSET_BUBBLE_COLUMNS = [
  { label: "보낸말풍선", base: "messageCellStyleSendBackgroundImage", alt: "messageCellStyleSendGroupBackgroundImage" },
  { label: "받은말풍선", base: "messageCellStyleReceiveBackgroundImage", alt: "messageCellStyleReceiveGroupBackgroundImage" },
] as const;

// 잠금 불릿: 열 = 첫번째~네번째, 행 = 입력전/입력후
export const ASSET_BULLET_COLUMNS = [
  { label: "첫번째", base: "passcodeStyleBulletFirstImage", alt: "passcodeStyleBulletSelectedFirstImage" },
  { label: "두번째", base: "passcodeStyleBulletSecondImage", alt: "passcodeStyleBulletSelectedSecondImage" },
  { label: "세번째", base: "passcodeStyleBulletThirdImage", alt: "passcodeStyleBulletSelectedThirdImage" },
  { label: "네번째", base: "passcodeStyleBulletFourthImage", alt: "passcodeStyleBulletSelectedFourthImage" },
] as const;

// 에셋 게시글에 올릴 수 있는 전체 typeCode
export const ASSET_TYPE_CODES: readonly string[] = [
  ...ASSET_SINGLE_SLOTS.map((slot) => slot.typeCode),
  ...ASSET_TAB_ICON_COLUMNS.flatMap((column) => [column.base, column.alt]),
  ...ASSET_BUBBLE_COLUMNS.flatMap((column) => [column.base, column.alt]),
  ...ASSET_BULLET_COLUMNS.flatMap((column) => [column.base, column.alt]),
];

// 상세 화면의 카드 그룹 (같은 그룹의 이미지를 한 카드에 묶어서 보여줌)
export interface AssetGroup {
  key: string;
  label: string;
  // 카드 안에서 보여줄 순서대로 나열한 typeCode (columns가 있으면 그 칸 수로 줄바꿈)
  typeCodes: readonly string[];
  columns?: number;
  // compact: 썸네일 왼쪽 + 이름 / stack: 이름 위 + 이미지 아래
  variant: "compact" | "stack";
  // compact에서 세로로 긴 배경 이미지면 true (썸네일을 세로로 길게 보여줌)
  tall?: boolean;
  // 6칸 그리드에서 차지하는 칸 수 (2: 한 줄에 3개, 3: 한 줄에 2개)
  span: 2 | 3;
}

export const ASSET_GROUPS: readonly AssetGroup[] = [
  { key: "profile", label: "기본 프로필", typeCodes: ["defaultProfileStyleProfileImage"], variant: "compact", span: 2 },
  { key: "passcodeBg", label: "잠금 배경", typeCodes: ["passcodeBackgroundImage"], variant: "compact", span: 2 },
  { key: "keypadPressed", label: "잠금 프레스", typeCodes: ["passcodeStyleKeypadPressedImage"], variant: "compact", span: 2 },
  { key: "tabBg", label: "탭 배경", typeCodes: ["tabbarStyleBackgroundImage"], variant: "stack", span: 3 },
  {
    key: "bubble",
    label: "말풍선",
    typeCodes: ASSET_BUBBLE_COLUMNS.flatMap((column) => [column.base, column.alt]),
    columns: 4,
    variant: "stack",
    span: 3,
  },
  {
    key: "tabIcon",
    label: "탭 아이콘",
    // 윗줄 안눌림, 아랫줄 눌림
    typeCodes: [...ASSET_TAB_ICON_COLUMNS.map((column) => column.base), ...ASSET_TAB_ICON_COLUMNS.map((column) => column.alt)],
    columns: 5,
    variant: "stack",
    span: 3,
  },
  {
    key: "bullet",
    label: "잠금 불릿",
    // 윗줄 입력전, 아랫줄 입력후
    typeCodes: [...ASSET_BULLET_COLUMNS.map((column) => column.base), ...ASSET_BULLET_COLUMNS.map((column) => column.alt)],
    columns: 4,
    variant: "stack",
    span: 3,
  },
  { key: "main", label: "메인 배경", typeCodes: ["mainviewStylePrimaryBackgroundImage"], variant: "compact", tall: true, span: 3 },
  { key: "chatBg", label: "채팅방 배경", typeCodes: ["chatRoomBackgroundImage"], variant: "compact", tall: true, span: 3 },
];
