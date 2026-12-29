# 댓글

테마 게시글과 에셋 게시글에 같이 쓴다.

## 댓글 목록

`GET /api/posts/{postId}/comments`

- **권한**: GUEST 이상. `size` 같은 쿼리를 붙이면 USER 이상이 필요하다. 권한 설정에는 전체 허용으로 적혀 있지만, 로그인 정보가 없으면 코드에서 500이 난다.
- **주의할 점**: 비로그인은 댓글을 볼 수 없다. 쿼리가 없으면 500, 있으면 401이다. 없는 게시글이면 빈 배열이다.
- **BE 위치**: `CommentController#getComments`, `CommentService#getComments`, `CommentResponse`

**요청**: `page`, `size`, `sort 가능` (기본값 `createdAt,asc`)

**응답** (200, 배열)

| 필드 | 타입 | null 가능 | 설명 |
| ---- | ---- | --------- | ---- |
| [].commentId | number | 아니오 | |
| [].userEmail | string | 아니오 | 작성자 이메일 |
| [].userName | string | 예 | 작성자 이름 |
| [].profileImageUrl | string | 예 | |
| [].content | string | 예 | |
| [].likeCount | number | 아니오 | |
| [].isLiked | boolean | 아니오 | 내가 좋아요했는지 |
| [].createdAt | string | 아니오 | |

## 댓글 하나 조회

`GET /api/posts/comments/{commentId}`

- **권한**: GUEST 이상. 쿼리를 붙이면 USER 이상이 필요하다. 비로그인은 댓글 목록과 같은 이유로 500이다.
- **BE 위치**: `CommentController#getComment`, `CommentService#getCommentById`

**응답** (200): 댓글 목록의 항목 하나와 같다.

**에러** (이 API에만 있는 것)

| 상태 코드 | 에러 코드 | 발생 조건 |
| --------- | --------- | --------- |
| 500 | 없음 | 없는 댓글 |

## 댓글 작성

`POST /api/posts/{postId}/comments`

- **권한**: USER 이상
- **주의할 점**: 서버가 내용을 검사하지 않는다. 빈 댓글도 저장되고, DB 길이가 255자라 넘으면 500이 날 수 있으므로 FE에서 검사한다.
- **BE 위치**: `CommentController#createComment`, `CommentManagementFacade#createCommentOnPost`, `CommentCreateDto`

**요청** (application/json)

| 필드 | 위치 | 타입 | 필수 | 설명, 제한 |
| ---- | ---- | ---- | ---- | ---------- |
| content | body | string | 예 | |

**응답** (200): 댓글 목록의 항목 하나와 같다.

**에러** (이 API에만 있는 것)

| 상태 코드 | 에러 코드 | 발생 조건 |
| --------- | --------- | --------- |
| 500 | 없음 | 없는 게시글 |

## 댓글 수정

`PUT /api/posts/comments/{commentId}`

- **권한**: USER 이상이면서 소유자, 관리자
- **주의할 점**: 응답의 `isLiked`는 실제와 상관없이 항상 false다. 응답을 화면에 쓰지 말고 댓글 목록을 다시 조회한다.
- **BE 위치**: `CommentController#updateComment`, `CommentService#updateComment`, `CommentUpdateDto`

**요청** (application/json)

| 필드 | 위치 | 타입 | 필수 | 설명, 제한 |
| ---- | ---- | ---- | ---- | ---------- |
| content | body | string | 예 | 빼거나 null이면 유지 |

**응답** (200): 댓글 목록의 항목 하나와 같다.

**에러** (이 API에만 있는 것)

| 상태 코드 | 에러 코드 | 발생 조건 |
| --------- | --------- | --------- |
| 500 | 없음 | 없는 댓글 |

## 댓글 삭제

`DELETE /api/posts/comments/{commentId}`

- **권한**: USER 이상이면서 소유자, 관리자. 게시글 작성자는 남의 댓글을 지울 수 없다.
- **BE 위치**: `CommentController#deleteComment`, `CommentService#deleteComment`

**응답** (204): 본문 없음

**에러** (이 API에만 있는 것)

| 상태 코드 | 에러 코드 | 발생 조건 |
| --------- | --------- | --------- |
| 500 | 없음 | 없는 댓글 |

## 댓글 좋아요 수 조회

`GET /api/comments/{commentId}/like`

- **권한**: 전체. 쿼리를 붙이면 USER 이상이 필요하다.
- **BE 위치**: `CommentLikeController#getLikeCount`, `CommentLikeService#getLikeCount`

**응답** (200): 숫자

**에러** (이 API에만 있는 것)

| 상태 코드 | 에러 코드 | 발생 조건 |
| --------- | --------- | --------- |
| 500 | 없음 | 없는 댓글 |

## 댓글 좋아요

`POST /api/comments/{commentId}/like`

- **권한**: USER 이상
- **주의할 점**: 이미 좋아요한 상태여도 200이다.
- **BE 위치**: `CommentLikeController#like`, `CommentLikeService#like`

**응답** (200): 본문 없음

**에러** (이 API에만 있는 것)

| 상태 코드 | 에러 코드 | 발생 조건 |
| --------- | --------- | --------- |
| 500 | 없음 | 없는 댓글 |

## 댓글 좋아요 취소

`DELETE /api/comments/{commentId}/like`

- **권한**: USER 이상
- **주의할 점**: 좋아요하지 않은 상태나 없는 댓글이어도 204다.
- **BE 위치**: `CommentLikeController#unlike`, `CommentLikeService#unlike`

**응답** (204): 본문 없음

## 확인 필요

- 댓글 목록, 댓글 하나 조회: 권한 설정은 비로그인 허용인데 코드가 로그인 정보를 요구한다. 비로그인도 보게 할 것인지 BE에 확인해야 한다.
