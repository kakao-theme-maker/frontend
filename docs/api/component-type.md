# 이미지 종류, 색상 종류

## 값 목록

### typeCode (이미지 종류)

요청과 응답 모두 아래 문자열을 쓴다. `platformScope`는 BE의 시드 데이터 기준이고 실제 값은 이미지 종류 목록에서 확인한다.

| typeCodeGroup | 한글 이름 | typeCode |
| ------------- | --------- | -------- |
| DEFAULT_PROFILE | 기본 프로필 | `defaultProfileStyleProfileImage` |
| MAINVIEW_BACKGROUND | 메인 배경 | `mainviewStylePrimaryBackgroundImage` |
| TABBAR_BACKGROUND | 탭 배경 | `tabbarStyleBackgroundImage` |
| TABBAR_ICON | 탭 아이콘 | `tabbarStyleFriendsNormalIconImage`, `tabbarStyleFriendsSelectedIconImage`, `tabbarStyleChatsNormalIconImage`, `tabbarStyleChatsSelectedIconImage`, `tabbarStyleOpenChatsNormalIconImage`, `tabbarStyleOpenChatsSelectedIconImage`, `tabbarStyleShoppingNormalIconImage`, `tabbarStyleShoppingSelectedIconImage`, `tabbarStyleMoreNormalIconImage`, `tabbarStyleMoreSelectedIconImage` |
| PASSCODE_BACKGROUND | 잠금 배경 | `passcodeBackgroundImage` |
| PASSCODE_BULLET | 잠금 불릿 | `passcodeStyleBulletFirstImage`, `passcodeStyleBulletSecondImage`, `passcodeStyleBulletThirdImage`, `passcodeStyleBulletFourthImage`, `passcodeStyleBulletSelectedFirstImage`, `passcodeStyleBulletSelectedSecondImage`, `passcodeStyleBulletSelectedThirdImage`, `passcodeStyleBulletSelectedFourthImage` |
| PASSCODE_KEYPAD | 잠금 키패드 | `passcodeStyleKeypadPressedImage` (`ios` 전용) |
| CHATROOM_BACKGROUND | 채팅방 배경 | `chatRoomBackgroundImage` |
| CHATROOM_BUBBLE | 채팅방 말풍선 | `messageCellStyleSendBackgroundImage`, `messageCellStyleSendGroupBackgroundImage`, `messageCellStyleReceiveBackgroundImage`, `messageCellStyleReceiveGroupBackgroundImage` |
| SERVICE_BUTTON | 서비스 버튼 | `buttonStyleAddFriendImage` |
| COMMON_THEME_ICON | 테마 아이콘 | `commonIcoTheme` |

- **BE 위치**: `TypeCode`, `TypeCodeGroup`, `PlatformScope`

### styleCode (색상 종류)

시드 데이터 기준으로 모두 `common`이다.

| 영역 | styleCode |
| ---- | --------- |
| 메인 화면 | `mainviewStyleBackgroundColor`, `mainviewStyleTextColor`, `mainviewStyleHighlightedTextColor`, `mainviewStyleDescriptionTextColor`, `mainviewStyleDescriptionHighlightedTextColor`, `mainviewStyleNormalBackgroundColor`, `mainviewStyleSelectedBackgroundColor`, `mainviewStyleParagraphTextColor`, `mainviewStyleParagraphHighlightedTextColor`, `mainviewStyleSecondaryBackgroundColor` |
| 기능 버튼 | `featureStyleTextColor` |
| 헤더 | `headerStyleTextColor`, `headerStyleTabTextColor` |
| 섹션 제목 | `sectionTitleStyleTextColor`, `sectionTitleStyleBorderColor` |
| 탭바 | `tabbarStyleBackgroundColor` |
| 메시지 알림 | `messageNotificationBarBackgroundColor`, `messageNotificationBarMessageTextColor` |
| 공유 바 | `directShareBarBackgroundColor`, `directShareBarMessageTextColor` |
| 잠금 화면 | `passcodeBackgroundColor`, `passcodeStyleKeypadBackgroundColor`, `passcodeStyleKeypadTextNormalColor`, `passcodeTitleTextColor` |
| 채팅방 | `chatRoomBackgroundColor`, `messageCellStyleSendTextColor`, `messageCellStyleReceiveTextColor`, `messageCellStyleUnreadCountColor` |
| 입력창 | `inputBarStyleChatButtonTextColor`, `inputBarStyleChatBackgroundColor`, `inputBarStyleChatButtonNormalForegroundColor`, `inputBarStyleChatButtonNormalBackgroundColor`, `inputBarStyleChatSendNormalBackgroundColor`, `inputBarStyleChatSendNormalForegroundColor` |
| 하단 배너 | `bottomBannerStyleBackgroundColor` |

- **BE 위치**: `StyleCode`

## 이미지 종류 목록

`GET /api/component-types`

- **권한**: 전체
- **BE 위치**: `ComponentTypeController#getAllComponentTypes`, `ComponentTypeDto`

**응답** (200, 배열)

| 필드 | 타입 | null 가능 | 설명 |
| ---- | ---- | --------- | ---- |
| [].componentTypeId | number | 아니오 | |
| [].typeCode | string | 아니오 | |
| [].name | string | 아니오 | |
| [].explain | string | 예 | |
| [].platformScope | `common` \| `android` \| `ios` | 아니오 | |
| [].createdAt | string | 예 | |
| [].updatedAt | string | 예 | |

## 이미지 종류 하나 조회

`GET /api/component-types/{componentTypeId}`

- **권한**: USER 이상
- **BE 위치**: `ComponentTypeController#getComponentTypeById`

**응답** (200): 이미지 종류 목록의 항목 하나와 같다.

**에러** (이 API에만 있는 것)

| 상태 코드 | 에러 코드 | 발생 조건 |
| --------- | --------- | --------- |
| 500 | 없음 | 없는 ID |

## 이미지 종류 생성

`POST /api/component-types`

- **권한**: ADMIN
- **BE 위치**: `ComponentTypeController#createComponentType`, `ComponentTypeCreateRequest`

**요청** (application/json)

| 필드 | 위치 | 타입 | 필수 | 설명, 제한 |
| ---- | ---- | ---- | ---- | ---------- |
| name | body | string | 예 | 공백만 있으면 400 |
| explain | body | string | 예 | 공백만 있으면 400 |
| typeCode | body | string | 예 | |
| platformScope | body | `common` \| `android` \| `ios` | 예 | |

**응답** (200): 이미지 종류 목록의 항목 하나와 같다.

## 이미지 종류 수정

`PUT /api/component-types/{componentTypeId}`

- **권한**: ADMIN
- **BE 위치**: `ComponentTypeController#updateComponentType`, `ComponentTypeUpdateRequest`

**요청** (application/json)

| 필드 | 위치 | 타입 | 필수 | 설명, 제한 |
| ---- | ---- | ---- | ---- | ---------- |
| name | body | string | 예 | 공백만 있으면 400 |
| typeCode | body | string | 예 | |
| explain | body | string | 아니오 | 빼면 유지 |
| platformScope | body | `common` \| `android` \| `ios` | 아니오 | 빼면 유지 |

**응답** (200): 이미지 종류 목록의 항목 하나와 같다.

**에러** (이 API에만 있는 것)

| 상태 코드 | 에러 코드 | 발생 조건 |
| --------- | --------- | --------- |
| 500 | 없음 | 없는 ID |

## 이미지 종류 시드

`PUT /api/component-types/seed`

- **권한**: ADMIN
- **BE 위치**: `ComponentTypeController#upsertComponentTypeWithSeed`, `SeedResult`

**응답** (200)

| 필드 | 타입 | null 가능 | 설명 |
| ---- | ---- | --------- | ---- |
| created | number | 아니오 | 새로 만든 개수 |
| updated | number | 아니오 | 바꾼 개수 |

## 색상 종류 목록

`GET /api/color-styles`

- **권한**: 전체
- **BE 위치**: `ColorStyleController#getAllColorStyles`, `ColorStyleResponse`

**응답** (200, 배열)

| 필드 | 타입 | null 가능 | 설명 |
| ---- | ---- | --------- | ---- |
| [].colorStyleId | number | 아니오 | |
| [].styleCode | string | 아니오 | |
| [].name | string | 아니오 | |
| [].explain | string | 예 | |
| [].platformScope | `common` \| `android` \| `ios` | 아니오 | |

## 색상 종류 하나 조회

`GET /api/color-styles/{colorStyleId}`

- **권한**: USER 이상
- **BE 위치**: `ColorStyleController#getColorStyleById`

**응답** (200): 색상 종류 목록의 항목 하나와 같다.

**에러** (이 API에만 있는 것)

| 상태 코드 | 에러 코드 | 발생 조건 |
| --------- | --------- | --------- |
| 404 | 없음 | 없는 ID |

## 색상 종류 생성

`POST /api/color-styles`

- **권한**: ADMIN
- **BE 위치**: `ColorStyleController#createColorStyle`, `ColorStyleCreateDto`

**요청** (application/json)

| 필드 | 위치 | 타입 | 필수 | 설명, 제한 |
| ---- | ---- | ---- | ---- | ---------- |
| name | body | string | 예 | |
| explain | body | string | 예 | 공백만 있으면 400 |
| styleCode | body | string | 예 | |
| platformScope | body | `common` \| `android` \| `ios` | 예 | |

**응답** (200): 색상 종류 목록의 항목 하나와 같다.

## 색상 종류 수정

`PUT /api/color-styles/{colorStyleId}`

- **권한**: ADMIN
- **BE 위치**: `ColorStyleController#updateColorStyle`, `ColorStyleUpdateRequest`

**요청** (application/json): `name`, `explain`, `styleCode`, `platformScope`. 모두 선택이고 빼면 유지한다.

**응답** (200): 색상 종류 목록의 항목 하나와 같다.

**에러** (이 API에만 있는 것)

| 상태 코드 | 에러 코드 | 발생 조건 |
| --------- | --------- | --------- |
| 404 | 없음 | 없는 ID |

## 색상 종류 시드

`PUT /api/color-styles/seed`

- **권한**: ADMIN
- **BE 위치**: `ColorStyleController#upsertColorStyleBySeed`

**응답** (200): 이미지 종류 시드와 같다.

## 플랫폼별 이미지 정보 시드

`PUT /api/platform-component-types/seeds`

- **권한**: ADMIN
- **BE 위치**: `PlatformComponentTypeController#seedData`

**응답** (200): 이미지 종류 시드와 같다.

## 플랫폼별 색상 정보 시드

`PUT /api/platform-color-styles/seeds`

- **권한**: ADMIN
- **BE 위치**: `PlatformColorStyleController#seedData`

**응답** (200): 이미지 종류 시드와 같다.
