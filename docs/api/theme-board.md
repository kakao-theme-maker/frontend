# 테마 게시글

## 게시글 목록

`GET /api/theme-boards`

- **권한**: 전체
- **주의할 점**: `keyword`는 결과를 거르지 않는다. 일치하는 글을 앞에 놓고 나머지 글도 뒤에 이어서 반환한다. 순서는 제목 일치, 내용 일치, 나머지이고, 각각 안에서 `sort_type`을 따른다.
- **BE 위치**: `ThemeBoardController#findThemeBoards`, `ThemeBoardRepositorySupport#findThemeBoardQueryPreviewList`, `ThemeBoardPreviewDto`, `PostSortType`

**요청**

| 필드 | 위치 | 타입 | 필수 | 설명, 제한 |
| ---- | ---- | ---- | ---- | ---------- |
| keyword | query | string | 아니오 | 제목과 내용에서 찾는다 |
| sort_type | query | `CREATED_ASC` \| `CREATED_DESC` \| `PREFER_ASC` \| `PREFER_DESC` | 아니오 | 기본값 `CREATED_DESC` |
| page, size | query | number | 아니오 | |

**응답** (200, 배열)

| 필드 | 타입 | null 가능 | 설명 |
| ---- | ---- | --------- | ---- |
| [].postId | number | 아니오 | |
| [].themeComponentId | number | 아니오 | |
| [].title | string | 예 | |
| [].previewImageUrl | string | 예 | 상세와 달리 문자열 하나다 |
| [].userEmail | string | 아니오 | 작성자 이메일 |
| [].createdAt | string | 아니오 | `YYYY-MM-DD` |
| [].prefers | number | 아니오 | 좋아요 수 |

## 인기 게시글 목록

`GET /api/theme-boards/popular`

- **권한**: 전체
- **주의할 점**: 좋아요가 많은 순으로 고정이다.
- **BE 위치**: `ThemeBoardController#findPopularThemeBoards`

**요청**: `page`, `size`

**응답** (200, 배열): 게시글 목록과 같다.

## 추천 게시글 목록

`GET /api/theme-boards/recommended`

- **권한**: 전체
- **주의할 점**: 추천 기능이 아직 없어 임시로 좋아요가 적은 순으로 반환한다.
- **BE 위치**: `ThemeBoardController#findRecommendedThemeBoards`, `ThemeBoardManagementFacade#findRecommendedThemeBoardPreviews`

**요청**: `page`, `size`

**응답** (200, 배열): 게시글 목록과 같다.

## 게시글 상세 조회

`GET /api/theme-boards/{postId}`

- **권한**: 전체. `withImages` 등 쿼리를 붙이면 USER 이상이 필요하다.
- **BE 위치**: `ThemeBoardController#findThemeBoardByPostId`, `ThemeBoardTransactionService#findThemeBoardDetail`, `ThemeBoardDetailDto`, `ThemeDesignAssetDto`

**요청**

| 필드 | 위치 | 타입 | 필수 | 설명, 제한 |
| ---- | ---- | ---- | ---- | ---------- |
| withImages | query | boolean | 아니오 | true면 `themeDesignAssetDtoList`를 채운다 |

**응답** (200)

| 필드 | 타입 | null 가능 | 설명 |
| ---- | ---- | --------- | ---- |
| postId | number | 아니오 | |
| title | string | 예 | |
| content | string | 예 | |
| themeComponentId | number | 아니오 | |
| userEmail | string | 아니오 | 작성자 이메일 |
| userName | string | 예 | 작성자 이름 |
| authorPublicId | string | 아니오 | 작성자의 공개 ID. 팔로우 API에 쓴다 |
| profileImage | string | 예 | 작성자 프로필 이미지 |
| createdAt | string | 아니오 | `YYYY-MM-DD` |
| previewImageUrl | string[] | 아니오 | 0개 또는 1개 |
| prefers | number | 아니오 | 좋아요 수 |
| comments | number | 아니오 | 댓글 수 |
| tags[].tagId | number | 아니오 | |
| tags[].tagName | string | 예 | |
| liked | boolean | 아니오 | 내가 좋아요했는지. 비로그인은 false |
| bookmarked | boolean | 아니오 | 내가 북마크했는지. 비로그인은 false |
| following | boolean | 아니오 | 내가 작성자를 팔로우하는지. 비로그인은 false |
| themeDesignAssetDtoList | array | 예 | `withImages`가 true가 아니거나 테마에 이미지가 없으면 null |
| themeDesignAssetDtoList[].typeCode | string | 아니오 | 값은 component-type.md |
| themeDesignAssetDtoList[].typeCodeGroup | string | 아니오 | 값은 component-type.md |
| themeDesignAssetDtoList[].typeCodeGroupName | string | 아니오 | |
| themeDesignAssetDtoList[].designComponentId | number | 아니오 | |
| themeDesignAssetDtoList[].imageUrl | string | 예 | |

**에러** (이 API에만 있는 것)

| 상태 코드 | 에러 코드 | 발생 조건 |
| --------- | --------- | --------- |
| 500 | 없음 | 없는 게시글 (404가 아님) |

## 게시글 상세 목록

`GET /api/theme-boards/details`

- **권한**: 전체. `withImages`를 붙여도 전체다.
- **주의할 점**: 최신순으로 고정이다. `pinnedPostId`를 보내면 그 글의 작성자가 쓴 글만 나오고, 그 글이 첫 번째에 온다.
- **BE 위치**: `ThemeBoardController#findThemeBoardDetails`, `ThemeBoardManagementFacade#findThemeBoardDetails`

**요청**

| 필드 | 위치 | 타입 | 필수 | 설명, 제한 |
| ---- | ---- | ---- | ---- | ---------- |
| pinnedPostId | query | number | 아니오 | 다음 페이지에서도 같은 값을 보낸다 |
| withImages | query | boolean | 아니오 | |
| page, size | query | number | 아니오 | |

**응답** (200, 배열): 항목이 게시글 상세 조회와 같다.

**에러** (이 API에만 있는 것)

| 상태 코드 | 에러 코드 | 발생 조건 |
| --------- | --------- | --------- |
| 500 | 없음 | `pinnedPostId`가 없는 테마 게시글 |

## 게시글 작성

`POST /api/theme-boards`

- **권한**: USER 이상. 테마의 소유자를 확인하지 않는다.
- **주의할 점**: `publicFlag`는 받기만 하고 저장하지 않는다. 모든 게시글이 공개된다.
- **BE 위치**: `ThemeBoardController#createPost`, `ThemeBoardManagementFacade#createThemeBoard`, `ThemeBoardCreateDto`, `Post#createTransient`

**요청** (multipart/form-data)

| 필드 | 위치 | 타입 | 필수 | 설명, 제한 |
| ---- | ---- | ---- | ---- | ---------- |
| boardInfo | part (JSON) | object | 예 | |
| boardInfo.title | part (JSON) | string | 아니오 | 100자 이하. 비어 있어도 저장되므로 FE에서 검사한다 |
| boardInfo.content | part (JSON) | string | 아니오 | 2000자 이하. 비어 있어도 저장되므로 FE에서 검사한다 |
| boardInfo.themeComponentId | part (JSON) | number | 예 | |
| boardInfo.postTags[].tagName | part (JSON) | string | 아니오 | |
| boardInfo.publicFlag | part (JSON) | boolean | 아니오 | 저장되지 않는다 |
| previewImage | part | file | 아니오 | 없으면 테마 아이콘 이미지를 복사해 쓴다 |

**응답** (200): 게시글 상세 조회와 같다. `themeDesignAssetDtoList`는 null이다.

**에러** (이 API에만 있는 것)

| 상태 코드 | 에러 코드 | 발생 조건 |
| --------- | --------- | --------- |
| 500 | 없음 | 없는 테마 |

## 게시글 수정

`PUT /api/theme-boards/{postId}`

- **권한**: USER 이상. 작성자를 확인하지 않아 남의 글도 수정된다. 403은 나지 않는다.
- **주의할 점**: 연결된 테마는 바꿀 수 없다. `postTags`는 보낸 목록으로 전체를 바꾸고, 빼면 유지한다.
- **BE 위치**: `ThemeBoardController#updatePost`, `ThemeBoardTransactionService#updateThemeBoardAndGetOldFileName`, `ThemeBoardUpdateDto`

**요청** (multipart/form-data)

| 필드 | 위치 | 타입 | 필수 | 설명, 제한 |
| ---- | ---- | ---- | ---- | ---------- |
| boardInfo | part (JSON) | object | 예 | |
| boardInfo.title | part (JSON) | string | 아니오 | 100자 이하. 빼거나 null이면 유지 |
| boardInfo.content | part (JSON) | string | 아니오 | 2000자 이하. 빼거나 null이면 유지 |
| boardInfo.postTags[].tagName | part (JSON) | string | 아니오 | |
| boardInfo.publicFlag | part (JSON) | boolean | 아니오 | 저장되지 않는다 |
| previewImage | part | file | 아니오 | 없으면 유지 |

**응답** (200): 게시글 상세 조회와 같다. `themeDesignAssetDtoList`는 null이다.

**에러** (이 API에만 있는 것)

| 상태 코드 | 에러 코드 | 발생 조건 |
| --------- | --------- | --------- |
| 500 | 없음 | 없는 게시글 (404가 아님) |

## 게시글 삭제

`DELETE /api/theme-boards/{postId}`

- **권한**: USER 이상이면서 소유자, 관리자
- **BE 위치**: `ThemeBoardController#deletePost`, `ThemeBoardManagementFacade#deleteThemeBoard`, `PostService#deletePost`

**응답** (204): 본문 없음

**에러** (이 API에만 있는 것)

| 상태 코드 | 에러 코드 | 발생 조건 |
| --------- | --------- | --------- |
| 500 | 없음 | 없는 게시글 (404가 아님) |

## 확인 필요

- 게시글 수정: 작성자를 확인하지 않는 것은 BE의 누락으로 보인다. BE에 확인해야 한다.
- 게시글 작성, 수정: `publicFlag`가 저장되지 않는 것이 의도인지 BE에 확인해야 한다.
- 게시글 상세 조회, 수정, 삭제: 없는 게시글이 500인 것이 의도인지 BE에 확인해야 한다. 에셋 게시글의 상세 조회와 수정은 404다.
