# 카테고리

사용자가 게시글을 모아 두는 묶음이다. 북마크도 내부적으로는 카테고리지만 [post.md](post.md)의 북마크 API를 쓴다.

## 사용자의 카테고리 목록

`GET /api/categories`

- **권한**: USER 이상. 본인인지 확인하지 않는다.
- **주의할 점**: 북마크용 카테고리(`BOOKMARK<공개 ID>`)도 섞여 나오고 종류를 구분하는 필드가 없다. 없는 이메일이면 빈 배열이다.
- **BE 위치**: `CategoryController#findAllByUser`, `CategoryService#findAllByUser`, `CategoryResponseDto`

**요청**

| 필드 | 위치 | 타입 | 필수 | 설명, 제한 |
| ---- | ---- | ---- | ---- | ---------- |
| userEmail | query | string | 예 | |

**응답** (200, 배열)

| 필드 | 타입 | null 가능 | 설명 |
| ---- | ---- | --------- | ---- |
| [].categoryId | number | 아니오 | |
| [].name | string | 아니오 | |

## 카테고리 생성

`POST /api/categories`

- **권한**: USER 이상
- **BE 위치**: `CategoryController#saveCategory`, `CategoryService#save`, `CategoryCreateDto`

**요청** (application/json)

| 필드 | 위치 | 타입 | 필수 | 설명, 제한 |
| ---- | ---- | ---- | ---- | ---------- |
| name | body | string | 예 | 빼면 500 |

**응답** (200): 카테고리 하나. 필드는 목록과 같다.

## 카테고리 수정

`PATCH /api/categories/{categoryId}`

- **권한**: USER 이상이면서 소유자, 관리자
- **BE 위치**: `CategoryController#updateCategory`, `CategoryService#update`, `CategoryUpdateDto`

**요청** (application/json)

| 필드 | 위치 | 타입 | 필수 | 설명, 제한 |
| ---- | ---- | ---- | ---- | ---------- |
| name | body | string | 예 | 빼면 500 |

**응답** (200): 카테고리 하나. 필드는 목록과 같다.

**에러** (이 API에만 있는 것)

| 상태 코드 | 에러 코드 | 발생 조건 |
| --------- | --------- | --------- |
| 500 | 없음 | 없는 카테고리 |

## 카테고리 삭제

`DELETE /api/categories/{categoryId}`

- **권한**: USER 이상이면서 소유자, 관리자
- **주의할 점**: 북마크용 카테고리를 지우면 북마크가 모두 사라진다.
- **BE 위치**: `CategoryController#deleteCategory`, `CategoryService#delete`

**응답** (204): 본문 없음

**에러** (이 API에만 있는 것)

| 상태 코드 | 에러 코드 | 발생 조건 |
| --------- | --------- | --------- |
| 500 | 없음 | 없는 카테고리 |

## 카테고리에 게시글 추가

`PUT /api/categories/{categoryId}/posts/{postId}`

- **권한**: USER 이상. 카테고리의 소유자를 확인하지 않는다.
- **주의할 점**: 이미 들어 있어도 200이다. 카테고리에 담긴 게시글을 조회하는 API는 없다.
- **BE 위치**: `CategoryPostController#registerPostOnCategory`, `CategoryPostManagementFacade#registerPostOnCategory`, `CategoryPostResponse`

**응답** (200)

| 필드 | 타입 | null 가능 | 설명 |
| ---- | ---- | --------- | ---- |
| categoryId | number | 아니오 | |
| postId | number | 아니오 | |

**에러** (이 API에만 있는 것)

| 상태 코드 | 에러 코드 | 발생 조건 |
| --------- | --------- | --------- |
| 500 | 없음 | 없는 카테고리나 게시글 |

## 카테고리에서 게시글 제거

`DELETE /api/categories/{categoryId}/posts/{postId}`

- **권한**: USER 이상. 카테고리의 소유자를 확인하지 않는다.
- **주의할 점**: 들어 있지 않아도 204다.
- **BE 위치**: `CategoryPostController#deletePostFromCategory`, `CategoryPostService#deleteCategoryPost`

**응답** (204): 본문 없음

## 확인 필요

- 카테고리에 게시글 추가, 제거: Swagger 설명은 본인 카테고리만이라고 되어 있지만 코드에 확인이 없다. BE에 확인해야 한다.
