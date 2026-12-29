# 프론트엔드 작업 규칙

카카오톡 테마를 만들고 공유하는 서비스의 프론트엔드.

## 우선순위

1. 코드를 쓰기 전에 `docs/convention.md`를, 커밋·브랜치·PR 작업 전에 `docs/git.md`를 읽고 따른다. 이 문서나 기존 코드와 다르면 두 문서가 우선이다.
2. 두 문서에 없는 내용은 이 문서를 따른다.
3. 이 문서에도 없으면 가장 비슷한 기존 화면의 구조와 방식을 따른다.

기존 코드가 규칙과 달라도 요청 없이 고치지 않고, 새로 쓰는 코드에만 규칙을 적용한다. 이 문서와 코드가 다르면 알린다.

## 참고 자료

- **Figma**: 새 화면의 모양을 참고하는 자료다. 구현은 기존 컴포넌트, 스타일, 구조에 맞추고, 디자인에 맞추려고 기존 코드를 갈아엎지 않는다.
- **Figma MCP**: 내가 요청할 때만 쓴다.
- **API 용도, 권한, 요청·응답**: `docs/api/`를 본다. 필드명, 타입, null 여부, 권한을 추측하지 않는다.
- **`../backend`**: 에러 원인을 모를 때만 읽는다. 수정하지 않는다.

## 먼저 질문할 것

- 새 라이브러리 추가
- 공통 코드(`src/components/common`, `src/hooks`, `src/utils`, `src/api/client.ts`, `src/index.css`의 토큰)의 동작 변경
- 디자인과 API가 다르거나, 디자인에는 있지만 API나 요청 범위에 없는 기능

## 작업 순서

1. 새 화면, 새 컴포넌트, API 연동은 컴포넌트 트리, API 매핑, 재사용할 코드, 질문을 정리하고 승인을 기다린다. 그 외 수정은 바로 진행한다.
2. 끝나면 `npx tsc -b`와 `npm run lint`를 통과시킨다. 테스트는 없다.
3. 바꾼 내용과 확인하지 못한 것을 보고한다. 필요한 API가 없으면 mock으로 대신하지 말고 보고한다.

## 파일 위치

- 화면은 `src/pages`, 기능별 컴포넌트는 `src/components/<기능>`, 공통 UI는 `src/components/common`에 둔다.
- 라우트는 `src/routes/AppRoutes.tsx`에 추가한다. 회원 전용은 `RequireAuth`, 게스트도 쓰는 화면은 `RequireAuthOrGuest` 아래에 둔다.
- 서버 요청·응답 타입은 `src/api/types.ts`, 화면용 타입은 `src/types`에 둔다.
- 여러 곳에서 쓰는 상수, 옵션 목록, 서버 코드 매핑은 `src/config`에 둔다.

## 화면 만들기

- 페이지는 `PageContainer`로 감싸고 제목은 `PageTitle`, 흰 배경 영역은 `Card`를 쓴다.
- 조회 화면의 로딩, 실패, 빈 목록은 `QueryStatus`로 보여준다.
- 카드 목록은 `ThemeGrid` 안에 `ThemeCardBase`를 감싼 카드를 넣는다. (예: `src/components/manage/ManageCard.tsx`)
- `Button`에는 `type` 기본값이 없다. `<form>` 안에서 제출용이 아니면 `type="button"`을 적는다.
- 이미지 업로드는 테마 편집기에서 `ImageUpload`(`pendingImageStore`에 보관), 에셋 글쓰기에서 `AssetImageUpload`(부모 상태에 보관)를 쓴다.

## 스타일

- 컴포넌트의 변형은 `Button.tsx`처럼 `VARIANT_STYLES`, `SIZE_STYLES` 객체로 만든다.
- 색상 토큰은 `src/index.css`의 `@theme`에 있다. 강조색은 `primary`, 오류와 위험 동작은 `danger`를 쓴다.
- 회색은 `slate-*`와 토큰(`heading`, `muted`, `field-*`)이 섞여 있다. 같은 기능 폴더에서 쓰는 쪽을 따른다.
- 폰트, 간격, 모서리 토큰은 없다. Tailwind 기본 단계를 쓴다.
- 인라인 `style`은 예외로 사용자가 고른 색·이미지나 계산된 크기처럼 실행 중에 정해지는 값에만 쓴다.

## API와 서버 상태

- 페이지와 컴포넌트는 `src/hooks`의 React Query 훅을 쓰고, 훅이 `src/api`의 함수를 부른다.
- API 함수는 `client.ts`의 `api`로 요청하고 `response.data`만 반환한다.
- 게시판의 목록, 상세, 작성은 `createBoardApi`를, JSON과 파일을 함께 보낼 때는 `buildFormData`나 `buildMultipartForm`을 쓴다.
- 쿼리 키는 `["theme-boards", "detail", id]`처럼 도메인, 종류, 값 순서로 쓴다.
- 데이터를 바꾼 뒤에는 `invalidateQueries`로 갱신한다. 게시글을 바꾸면 내 게시글 목록인 `["posts"]`도 갱신한다.
- 목록 정렬 파라미터는 테마 게시판이 `sort_type`, 에셋 게시판이 `sortType`이다.
- 게시글 요청의 `publicFlag`는 BE에서 관리하지 않는 값이다. 보내도 저장되지 않는다.

## 인증

- 토큰은 쿠키로만 다룬다. 401 재발급은 `client.ts`가 처리하므로 화면에서 따로 하지 않는다.
- `useMe`는 게스트도 반환한다. 회원인지 확인할 때는 `useMember`를 쓴다.
- 비로그인도 보는 화면에서 로그인이 필요한 동작은 `useRequireLogin`으로 감싼다.
- 로그인은 카카오만 쓴다. `LoginCard`, `LoginForm`, `LoginIllustration`, `AuthField`는 연결된 화면이 없으므로 참고하지 않는다.

## 에러와 확인

- 글쓰기·수정 폼의 실패는 제출 버튼 아래 `text-danger` 문구로, 마이페이지 저장과 삭제의 실패는 `window.alert`로 알린다.
- 원인별로 문구가 다르면 `isAxiosError`와 상태 코드로 나눈다. (예: `ThemeEditSection.tsx`의 `updateErrorMessage`)
- 게시글 상세의 404는 `PostDeleted`로 보여준다. 되돌릴 수 없는 동작은 `window.confirm`으로 먼저 확인한다.

## 테마 편집기

- 편집 중인 테마는 `customizeStore`, 저장 전 이미지 파일은 `pendingImageStore`에만 둔다. localStorage에 저장하지 않는다.
- 탭은 `src/config/customizeTabs.ts`의 `TABS`에서 추가하고 수정한다.
- 색상이나 이미지 항목을 추가할 때는 `src/types/theme.ts`, `customizeStore.ts`의 기본값, `src/config/themeStyleMap.ts`를 함께 고친다. 매핑이 없으면 서버에 저장되지 않는다.

## 코드 형식

- 파일 첫 줄에 `// src/...` 경로 주석을, 컴포넌트와 함수 위에 한국어 설명을 적는다. 서버 제약 때문에 못 한 일은 `⚠️` 주석으로 남긴다.
- 훅 파일은 훅이 하나면 default, 여러 개면 named로 내보낸다. `useMe`, `useLogin`만 대표 훅을 default로 둔다.
- `src/api`와 `src/store`는 작은따옴표에 세미콜론 없이, 나머지는 큰따옴표와 세미콜론으로 쓴다. 형식만 바꾸는 수정은 하지 않는다.

## 주의사항

- `src/api`에 함수를 추가, 삭제하거나 이름을 바꾸면 `docs/api/README.md`의 FE 함수 칸도 고친다.
