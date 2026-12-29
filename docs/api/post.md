# 게시글 공통 (좋아요, 북마크, 태그, 사용자별 게시글)

테마 게시글과 에셋 게시글에 같이 쓴다.

## 좋아요 수 조회

`GET /api/posts/{postId}/prefer`

- **권한**: 전체. 쿼리를 붙이면 USER 이상이 필요하다.
- **주의할 점**: 없는 게시글이면 0이다.
- **BE 위치**: `PreferController#getPreferCount`, `PreferService#getPreferByPost`

**응답** (200): 숫자

## 좋아요

`POST /api/posts/{postId}/prefer`

- **권한**: USER 이상
- **BE 위치**: `PreferController#savePrefer`, `PreferService#savePrefer`

**응답** (200): 본문 없음

**에러** (이 API에만 있는 것)

| 상태 코드 | 에러 코드 | 발생 조건 |
| --------- | --------- | --------- |
| 500 | 없음 | 이미 좋아요했거나 없는 게시글 |

## 좋아요 취소

`DELETE /api/posts/{postId}/prefer`

- **권한**: USER 이상
- **BE 위치**: `PreferController#deletePrefer`, `PreferService#deletePrefer`

**응답** (204): 본문 없음

**에러** (이 API에만 있는 것)

| 상태 코드 | 에러 코드 | 발생 조건 |
| --------- | --------- | --------- |
| 500 | 없음 | 좋아요하지 않았거나 없는 게시글 |

## 북마크 추가

`PUT /api/bookmarks/posts/{postId}`

- **권한**: USER 이상
- **주의할 점**: 이미 북마크한 상태여도 200이다.
- **BE 위치**: `BookmarkController#addPostOnBookmark`, `BookmarkManagementFacade#addPostOnBookmark`

**응답** (200): 본문 없음

**에러** (이 API에만 있는 것)

| 상태 코드 | 에러 코드 | 발생 조건 |
| --------- | --------- | --------- |
| 500 | 없음 | 없는 게시글 |

## 북마크 제거

`DELETE /api/bookmarks/posts/{postId}`

- **권한**: USER 이상
- **주의할 점**: 북마크하지 않은 상태나 없는 게시글이어도 204다.
- **BE 위치**: `BookmarkController#deletePostFromBookmark`, `BookmarkManagementFacade#deletePostFromBookmark`

**응답** (204): 본문 없음

## 게시글의 태그 조회

`GET /api/posts/{postId}/tags`

- **권한**: USER 이상
- **주의할 점**: 없는 게시글이면 빈 배열이다. 게시글 상세에도 태그가 있다.
- **BE 위치**: `TagController#getTagsByTagId`, `TagResponse`

**응답** (200, 배열)

| 필드 | 타입 | null 가능 | 설명 |
| ---- | ---- | --------- | ---- |
| [].tagId | number | 아니오 | |
| [].tagName | string | 예 | |

## 태그 수정

`PUT /api/posts/tags/{tagId}`

- **권한**: USER 이상. 작성자를 확인하지 않는다.
- **주의할 점**: 내 글의 태그를 바꿀 때는 게시글 수정의 `postTags`를 쓴다.
- **BE 위치**: `TagController#updateTag`, `TagService#updateTag`, `TagUpdateDto`

**요청** (application/json)

| 필드 | 위치 | 타입 | 필수 | 설명, 제한 |
| ---- | ---- | ---- | ---- | ---------- |
| tagName | body | string | 예 | 빼면 이름이 null이 된다 |

**응답** (200): 태그 하나. 필드는 태그 조회와 같다.

**에러** (이 API에만 있는 것)

| 상태 코드 | 에러 코드 | 발생 조건 |
| --------- | --------- | --------- |
| 500 | 없음 | 없는 태그 |

## 태그 삭제

`DELETE /api/posts/tags/{tagId}`

- **권한**: USER 이상. 작성자를 확인하지 않는다.
- **BE 위치**: `TagController#deleteTag`, `TagService#deleteTag`

**응답** (204): 본문 없음

**에러** (이 API에만 있는 것)

| 상태 코드 | 에러 코드 | 발생 조건 |
| --------- | --------- | --------- |
| 500 | 없음 | 없는 태그 |

## 내가 쓴 게시글

`GET /api/users/me/upload-posts`

- **권한**: USER 이상
- **주의할 점**: `postType`을 빼면 테마 게시글과 에셋 게시글이 섞여 나온다. 게시글 최신순으로 고정이다. 연결된 이미지가 모두 삭제된 에셋 게시글은 빠진다.
- **BE 위치**: `UserPostController#findUserPostList`, `PostManagementFacade#findAuthoredPosts`, `UserPostListResponseDto`, `PostType`

**요청**

| 필드 | 위치 | 타입 | 필수 | 설명, 제한 |
| ---- | ---- | ---- | ---- | ---------- |
| postType | query | `THEME_BOARD` \| `DESIGN_BOARD` | 아니오 | 빼면 전체 |
| page, size | query | number | 아니오 | |

**응답** (200, 배열)

| 필드 | 타입 | null 가능 | 설명 |
| ---- | ---- | --------- | ---- |
| [].postId | number | 아니오 | |
| [].postType | `THEME_BOARD` \| `DESIGN_BOARD` | 아니오 | |
| [].title | string | 예 | |
| [].content | string | 예 | |
| [].tags[].tagId | number | 아니오 | |
| [].tags[].tagName | string | 예 | |
| [].previewImageUrl | string[] | 아니오 | 0개 또는 1개 |
| [].createdAt | string | 아니오 | `YYYY-MM-DD` |
| [].updatedAt | string | 아니오 | `YYYY-MM-DD` |
| [].authorName | string | 예 | |
| [].authorProfileImageUrl | string | 예 | |
| [].prefers | number | 아니오 | 좋아요 수 |
| [].comments | number | 아니오 | 댓글 수 |
| [].preferred | boolean | 아니오 | 내가 좋아요했는지 |
| [].bookmarked | boolean | 아니오 | 내가 북마크했는지 |

## 다른 사용자가 쓴 게시글

`GET /api/users/{publicUserId}/upload-posts`

- **권한**: 전체
- **주의할 점**: `preferred`와 `bookmarked`는 조회하는 사람 기준이고 비로그인은 false다.
- **BE 위치**: `UserPostController#findAuthoredPosts`, `PostManagementFacade#findAuthoredPosts`

**요청**: 내가 쓴 게시글과 같다. `publicUserId`는 UUID 형식이 아니면 400이다.

**응답** (200, 배열): 내가 쓴 게시글과 같다.

**에러** (이 API에만 있는 것)

| 상태 코드 | 에러 코드 | 발생 조건 |
| --------- | --------- | --------- |
| 404 | 없음 | 없는 사용자 |

## 북마크한 게시글

`GET /api/users/me/bookmarked-posts`

- **권한**: USER 이상
- **주의할 점**: 북마크한 순서가 아니라 게시글 최신순이다.
- **BE 위치**: `UserPostController#findBookmarkedPostList`, `PostManagementFacade#findBookmarkedPostsByUser`

요청과 응답은 내가 쓴 게시글과 같다.

## 좋아요한 게시글

`GET /api/users/me/preferred-posts`

- **권한**: USER 이상
- **주의할 점**: 좋아요한 순서가 아니라 게시글 최신순이다.
- **BE 위치**: `UserPostController#findPreferredPostList`, `PostManagementFacade#findUserPreferredPosts`

요청과 응답은 내가 쓴 게시글과 같다.

## 확인 필요

- 태그 수정, 삭제: 작성자를 확인하지 않는 것이 의도인지 BE에 확인해야 한다.
