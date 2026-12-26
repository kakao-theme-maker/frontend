# API 문서

- 기준 브랜치: `dev`
- 기준 커밋: `71d9d16`

`작성됨`인 문서는 모두 위 BE 커밋까지 반영되어 있다.
이 폴더의 문서는 `/sync-api-docs`로 만들고 갱신한다. 작성 규칙과 양식은 그 스킬에 있다.

## 보는 방법

1. 아래 API 목록에서 필요한 API와 문서를 찾는다. 목록에 없으면 도메인 표에서 상태를 확인한다.
2. 도메인 문서에서 권한, 요청, 응답을 확인한다. 인증, 공통 응답·에러, 페이징, 파일 업로드는 `common.md`에 있다.
3. 에러 원인을 모르거나 `확인 필요`로 적힌 내용이 필요할 때만 문서의 `BE 위치`를 따라 `../backend` 코드를 읽는다.

문서와 BE 코드가 다르면 코드가 맞다. 다른 점을 찾으면 알린다.
`미작성` 도메인의 API가 필요하면 추측하지 말고 문서를 먼저 만들자고 알린다.

## 도메인

상태는 `작성됨` 또는 `미작성`이다.

| 도메인 | 문서 | BE Controller | API 수 | 상태 |
| ------ | ---- | ------------- | ------ | ---- |
| 공통 규칙 | `common.md` | - | - | 작성됨 |
| 인증 | `auth.md` | UserAuth, Guest, DevAuth(dev 환경 전용) | 6 | 작성됨 |
| 사용자, 팔로우 | `user.md` | User, Follow | 11 | 작성됨 |
| 테마 제작, 조회, 빌드 | `theme.md` | ThemeManage, ThemeRetrieve, ThemeBuild | 17 | 작성됨 |
| 테마 게시글 | `theme-board.md` | ThemeBoard | 8 | 작성됨 |
| 에셋 게시글 | `design-board.md` | DesignBoard | 7 | 작성됨 |
| 게시글 공통 (좋아요, 북마크, 태그, 사용자별 게시글) | `post.md` | Prefer, Bookmark, Tag, UserPost | 12 | 작성됨 |
| 댓글 | `comment.md` | Comment, CommentLike | 8 | 작성됨 |
| 카테고리 | `category.md` | Category, CategoryPost | 6 | 작성됨 |
| 디자인 컴포넌트 (업로드한 이미지) | `design-component.md` | DesignComponent, ComponentCatalog | 10 | 작성됨 |
| 이미지 종류, 색상 종류 | `component-type.md` | ComponentType, ColorStyle, PlatformComponentType, PlatformColorStyle | 12 | 작성됨 |

## API 목록

`작성됨`인 도메인의 API만 있다. 권한은 도메인 문서에서 확인한다.
FE 함수는 `src/api`의 함수 이름이고, `없음`이면 FE에서 아직 쓰지 않는 API다.

| 용도 | API | FE 함수 | 문서 |
| ---- | --- | ------- | ---- |
| 로컬 회원가입 | `POST /api/auth/local/sign-up` | `signUpLocal` | [auth.md](auth.md) |
| 로컬 로그인 | `POST /api/auth/local/sign-in` | `signInLocal` | [auth.md](auth.md) |
| 로그아웃 | `POST /api/auth/local/sign-out` | `signOut` | [auth.md](auth.md) |
| 토큰 재발급 | `POST /api/auth/reissue` | 없음 (`client.ts` 인터셉터가 직접 호출) | [auth.md](auth.md) |
| 게스트 토큰 발급 | `POST /api/guest-tokens` | `createGuestToken` | [auth.md](auth.md) |
| 개발용 로그인 | `POST /dev/users/auth` | 없음 | [auth.md](auth.md) |
| 내 정보 조회 | `GET /api/users/me` | `getMe` | [user.md](user.md) |
| 다른 사용자 프로필 조회 | `GET /api/users` | 없음 | [user.md](user.md) |
| 이름, 한줄소개 수정 | `PATCH /api/users/me` | `updateUserProfile` | [user.md](user.md) |
| 프로필 이미지 수정 | `PATCH /api/users/me/profile-image` | `updateUserProfileImage` | [user.md](user.md) |
| 비밀번호 변경 | `PATCH /api/users/me/password` | `changePassword` | [user.md](user.md) |
| 성별 수정 | `PATCH /api/users/me/gender` | 없음 | [user.md](user.md) |
| 생년월일 수정 | `PATCH /api/users/me/birth` | 없음 | [user.md](user.md) |
| 팔로워 목록 | `GET /api/users/{publicUserId}/followers` | `getFollowers` | [user.md](user.md) |
| 팔로잉 목록 | `GET /api/users/{publicUserId}/following` | `getFollowing` | [user.md](user.md) |
| 팔로우 | `PUT /api/users/{publicUserId}/follow` | `followUser` | [user.md](user.md) |
| 언팔로우 | `DELETE /api/users/{publicUserId}/follow` | `unfollowUser` | [user.md](user.md) |
| 새 테마 생성 | `POST /api/themes` | `createTheme` | [theme.md](theme.md) |
| 테마 상세 조회 | `GET /api/themes/{themeComponentId}` | `getTheme` | [theme.md](theme.md) |
| 테마 수정 | `PUT /api/themes/{themeComponentId}` | `updateTheme` | [theme.md](theme.md) |
| 테마 삭제 | `DELETE /api/themes/{id}` | `deleteTheme` | [theme.md](theme.md) |
| 테마 완성 표시 | `PUT /api/themes/{id}/done` | 없음 | [theme.md](theme.md) |
| 테마 복제 | `POST /api/themes/clone` | 없음 | [theme.md](theme.md) |
| 기본 테마 시드 | `POST /api/themes/default/seed` | 없음 | [theme.md](theme.md) |
| 전체 테마 목록 | `GET /api/themes` | 없음 | [theme.md](theme.md) |
| 공개 테마 목록 | `GET /api/themes/public` | 없음 | [theme.md](theme.md) |
| 사용자의 테마 목록 | `GET /api/themes/user/{publicUserId}` | `getThemesByUser` | [theme.md](theme.md) |
| 완성된 테마 목록 | `GET /api/themes/completed` | 없음 | [theme.md](theme.md) |
| 사용자의 완성된 테마 목록 | `GET /api/themes/completed/user/{userEmail}` | 없음 | [theme.md](theme.md) |
| 인기 테마 목록 | `GET /api/themes/popular` | 없음 | [theme.md](theme.md) |
| 북마크한 테마 목록 | `GET /api/themes/bookmarked` | 없음 | [theme.md](theme.md) |
| 빌드 시작 | `POST /api/themes/{themeComponentId}/builds` | `buildTheme` | [theme.md](theme.md) |
| 빌드 상태 조회 | `GET /api/theme-builds/{buildId}` | `getThemeBuild` | [theme.md](theme.md) |
| 다운로드 URL 조회 | `GET /api/themes/{themeComponentId}/download` | `getThemeDownload` | [theme.md](theme.md) |
| 게시글 목록 | `GET /api/theme-boards` | `getThemeBoards` | [theme-board.md](theme-board.md) |
| 인기 게시글 목록 | `GET /api/theme-boards/popular` | 없음 | [theme-board.md](theme-board.md) |
| 추천 게시글 목록 | `GET /api/theme-boards/recommended` | 없음 | [theme-board.md](theme-board.md) |
| 게시글 상세 조회 | `GET /api/theme-boards/{postId}` | `getThemeBoard` | [theme-board.md](theme-board.md) |
| 게시글 상세 목록 | `GET /api/theme-boards/details` | `getThemeBoardDetails` | [theme-board.md](theme-board.md) |
| 게시글 작성 | `POST /api/theme-boards` | `createThemeBoard` | [theme-board.md](theme-board.md) |
| 게시글 수정 | `PUT /api/theme-boards/{postId}` | `updateThemeBoard` | [theme-board.md](theme-board.md) |
| 게시글 삭제 | `DELETE /api/theme-boards/{postId}` | `deleteThemeBoard` | [theme-board.md](theme-board.md) |
| 게시글 목록 | `GET /api/design-boards` | `getDesignBoards` | [design-board.md](design-board.md) |
| 게시글 상세 조회 | `GET /api/design-boards/{postId}` | `getDesignBoard` | [design-board.md](design-board.md) |
| 게시글 상세 목록 | `GET /api/design-boards/details` | 없음 | [design-board.md](design-board.md) |
| 이미지 zip 다운로드 | `GET /api/design-boards/{postId}/download` | 없음 | [design-board.md](design-board.md) |
| 게시글 작성 | `POST /api/design-boards` | `createDesignBoard` | [design-board.md](design-board.md) |
| 게시글 수정 | `PATCH /api/design-boards/{postId}` | 없음 | [design-board.md](design-board.md) |
| 게시글 삭제 | `DELETE /api/design-boards/{postId}` | `deleteDesignBoard` | [design-board.md](design-board.md) |
| 좋아요 수 조회 | `GET /api/posts/{postId}/prefer` | 없음 | [post.md](post.md) |
| 좋아요 | `POST /api/posts/{postId}/prefer` | `preferPost` | [post.md](post.md) |
| 좋아요 취소 | `DELETE /api/posts/{postId}/prefer` | `unpreferPost` | [post.md](post.md) |
| 북마크 추가 | `PUT /api/bookmarks/posts/{postId}` | `bookmarkPost` | [post.md](post.md) |
| 북마크 제거 | `DELETE /api/bookmarks/posts/{postId}` | `unbookmarkPost` | [post.md](post.md) |
| 게시글의 태그 조회 | `GET /api/posts/{postId}/tags` | 없음 | [post.md](post.md) |
| 태그 수정 | `PUT /api/posts/tags/{tagId}` | 없음 | [post.md](post.md) |
| 태그 삭제 | `DELETE /api/posts/tags/{tagId}` | 없음 | [post.md](post.md) |
| 내가 쓴 게시글 | `GET /api/users/me/upload-posts` | `getMyUploadPosts` | [post.md](post.md) |
| 다른 사용자가 쓴 게시글 | `GET /api/users/{publicUserId}/upload-posts` | 없음 | [post.md](post.md) |
| 북마크한 게시글 | `GET /api/users/me/bookmarked-posts` | 없음 | [post.md](post.md) |
| 좋아요한 게시글 | `GET /api/users/me/preferred-posts` | `getMyPreferredPosts` | [post.md](post.md) |
| 댓글 목록 | `GET /api/posts/{postId}/comments` | `getPostComments` | [comment.md](comment.md) |
| 댓글 하나 조회 | `GET /api/posts/comments/{commentId}` | 없음 | [comment.md](comment.md) |
| 댓글 작성 | `POST /api/posts/{postId}/comments` | `createPostComment` | [comment.md](comment.md) |
| 댓글 수정 | `PUT /api/posts/comments/{commentId}` | `updatePostComment` | [comment.md](comment.md) |
| 댓글 삭제 | `DELETE /api/posts/comments/{commentId}` | `deletePostComment` | [comment.md](comment.md) |
| 댓글 좋아요 수 조회 | `GET /api/comments/{commentId}/like` | 없음 | [comment.md](comment.md) |
| 댓글 좋아요 | `POST /api/comments/{commentId}/like` | `likeComment` | [comment.md](comment.md) |
| 댓글 좋아요 취소 | `DELETE /api/comments/{commentId}/like` | `unlikeComment` | [comment.md](comment.md) |
| 사용자의 카테고리 목록 | `GET /api/categories` | 없음 | [category.md](category.md) |
| 카테고리 생성 | `POST /api/categories` | 없음 | [category.md](category.md) |
| 카테고리 수정 | `PATCH /api/categories/{categoryId}` | 없음 | [category.md](category.md) |
| 카테고리 삭제 | `DELETE /api/categories/{categoryId}` | 없음 | [category.md](category.md) |
| 카테고리에 게시글 추가 | `PUT /api/categories/{categoryId}/posts/{postId}` | 없음 | [category.md](category.md) |
| 카테고리에서 게시글 제거 | `DELETE /api/categories/{categoryId}/posts/{postId}` | 없음 | [category.md](category.md) |
| 이미지 업로드 | `POST /api/design-components` | `createDesignComponent` | [design-component.md](design-component.md) |
| 이미지 여러 개 업로드 | `POST /api/design-components/bulk` | 없음 | [design-component.md](design-component.md) |
| 이미지 하나 조회 | `GET /api/design-components/{id}` | `getDesignComponent` | [design-component.md](design-component.md) |
| 전체 이미지 목록 | `GET /api/design-components` | 없음 | [design-component.md](design-component.md) |
| 사용자의 이미지 목록 | `GET /api/design-components/user/{publicUserId}` | 없음 | [design-component.md](design-component.md) |
| 내가 올린 이미지 목록 | `GET /api/design-components/uploaded` | 없음 | [design-component.md](design-component.md) |
| 북마크한 게시글의 이미지 목록 | `GET /api/design-components/bookmarked` | 없음 | [design-component.md](design-component.md) |
| 이미지 수정 | `PUT /api/design-components/{id}` | 없음 | [design-component.md](design-component.md) |
| 이미지 삭제 | `DELETE /api/design-components/{id}` | `deleteDesignComponent` | [design-component.md](design-component.md) |
| 내 테마와 이미지 함께 조회 | `GET /api/users/me/custom-components` | 없음 | [design-component.md](design-component.md) |
| 이미지 종류 목록 | `GET /api/component-types` | 없음 | [component-type.md](component-type.md) |
| 이미지 종류 하나 조회 | `GET /api/component-types/{componentTypeId}` | 없음 | [component-type.md](component-type.md) |
| 이미지 종류 생성 | `POST /api/component-types` | 없음 | [component-type.md](component-type.md) |
| 이미지 종류 수정 | `PUT /api/component-types/{componentTypeId}` | 없음 | [component-type.md](component-type.md) |
| 이미지 종류 시드 | `PUT /api/component-types/seed` | 없음 | [component-type.md](component-type.md) |
| 색상 종류 목록 | `GET /api/color-styles` | 없음 | [component-type.md](component-type.md) |
| 색상 종류 하나 조회 | `GET /api/color-styles/{colorStyleId}` | 없음 | [component-type.md](component-type.md) |
| 색상 종류 생성 | `POST /api/color-styles` | 없음 | [component-type.md](component-type.md) |
| 색상 종류 수정 | `PUT /api/color-styles/{colorStyleId}` | 없음 | [component-type.md](component-type.md) |
| 색상 종류 시드 | `PUT /api/color-styles/seed` | 없음 | [component-type.md](component-type.md) |
| 플랫폼별 이미지 정보 시드 | `PUT /api/platform-component-types/seeds` | 없음 | [component-type.md](component-type.md) |
| 플랫폼별 색상 정보 시드 | `PUT /api/platform-color-styles/seeds` | 없음 | [component-type.md](component-type.md) |
