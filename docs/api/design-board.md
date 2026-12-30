# 에셋 게시글

연결된 이미지가 모두 삭제된 게시글은 목록과 상세에서 보이지 않는다. 일부만 삭제됐으면 남은 이미지만 나오고, 대표 이미지는 남은 이미지 중 ID가 가장 작은 것으로 바뀐다.

`typeCode`의 전체 값은 [component-type.md](component-type.md)에 있다.

## 게시글 목록

`GET /api/design-boards`

- **권한**: 전체
- **주의할 점**: `keyword`와 `typeCode`는 결과를 거르지 않는다. 일치하는 글을 앞에 놓고 나머지 글도 뒤에 이어서 반환한다. 둘 다 보내면 둘 다 일치하는 글이 앞에 온다. 필터로 쓰려면 `componentTypes`로 FE에서 한 번 더 거른다.
- **BE 위치**: `DesignBoardController#findDesignBoards`, `DesignBoardRepositorySupport#findPreviewList`, `DesignBoardPreviewDto`, `PostSortType`

**요청**

| 필드 | 위치 | 타입 | 필수 | 설명, 제한 |
| ---- | ---- | ---- | ---- | ---------- |
| keyword | query | string | 아니오 | 제목과 내용에서 찾는다 |
| typeCode | query | string | 아니오 | 하나만 보낼 수 있다. 없는 값이면 400 |
| sortType | query | `CREATED_ASC` \| `CREATED_DESC` \| `PREFER_ASC` \| `PREFER_DESC` | 아니오 | 기본값 `CREATED_DESC`. 테마 게시글의 `sort_type`과 이름이 다르다 |
| page, size | query | number | 아니오 | |

**응답** (200, 배열)

| 필드 | 타입 | null 가능 | 설명 |
| ---- | ---- | --------- | ---- |
| [].postId | number | 아니오 | |
| [].title | string | 예 | |
| [].previewImageUrl | string | 예 | 상세와 달리 문자열 하나다 |
| [].userEmail | string | 아니오 | 작성자 이메일 |
| [].createdAt | string | 아니오 | `YYYY-MM-DD` |
| [].prefers | number | 아니오 | 좋아요 수 |
| [].componentTypes[].componentTypeId | number | 아니오 | |
| [].componentTypes[].typeCode | string | 아니오 | |
| [].componentTypes[].name | string | 아니오 | |

## 게시글 상세 조회

`GET /api/design-boards/{postId}`

- **권한**: 전체
- **주의할 점**: `previewImageUrl`은 첫 번째가 대표 이미지이고 그 뒤가 에셋 이미지다. 에셋 이미지의 순서는 정해져 있지 않고 URL만으로는 어떤 에셋인지 알 수 없다. 에셋별 이미지는 `designComponentMappings`의 ID로 디자인 컴포넌트를 조회해 얻는다.
- **BE 위치**: `DesignBoardController#findDesignBoardDetail`, `DesignBoardTransactionService#findDesignBoardDetail`, `DesignBoardDetailDto`

**응답** (200)

| 필드 | 타입 | null 가능 | 설명 |
| ---- | ---- | --------- | ---- |
| postId | number | 아니오 | |
| title | string | 예 | |
| content | string | 예 | |
| userEmail | string | 아니오 | 작성자 이메일 |
| userName | string | 예 | 작성자 이름 |
| authorPublicId | string | 아니오 | 작성자의 공개 ID. 팔로우 API에 쓴다 |
| profileImage | string | 예 | 작성자 프로필 이미지 |
| createdAt | string | 아니오 | `YYYY-MM-DD` |
| previewImageUrl | string[] | 아니오 | |
| prefers | number | 아니오 | 좋아요 수 |
| comments | number | 아니오 | 댓글 수 |
| tags[].tagId | number | 아니오 | |
| tags[].tagName | string | 예 | |
| liked | boolean | 아니오 | 내가 좋아요했는지. 비로그인은 false |
| bookmarked | boolean | 아니오 | 내가 북마크했는지. 비로그인은 false |
| following | boolean | 아니오 | 내가 작성자를 팔로우하는지. 비로그인은 false |
| componentTypes[] | object | 아니오 | 게시글 목록과 같다. 중복은 빠진다 |
| designComponentMappings[].designComponentId | number | 아니오 | |
| designComponentMappings[].typeCodes | string[] | 아니오 | |

**에러** (이 API에만 있는 것)

| 상태 코드 | 에러 코드 | 발생 조건 |
| --------- | --------- | --------- |
| 404 | 없음 | 게시글이 없거나 연결된 이미지가 모두 삭제됨 |

## 게시글 상세 목록

`GET /api/design-boards/details`

- **권한**: 전체
- **주의할 점**: 최신순으로 고정이다. `pinnedPostId`를 보내면 그 글의 작성자가 쓴 글만 나오고, 그 글이 첫 번째에 온다.
- **BE 위치**: `DesignBoardController#findDesignBoardDetails`, `DesignBoardManagementFacade#findBoardDetails`

**요청**

| 필드 | 위치 | 타입 | 필수 | 설명, 제한 |
| ---- | ---- | ---- | ---- | ---------- |
| pinnedPostId | query | number | 아니오 | 다음 페이지에서도 같은 값을 보낸다 |
| page, size | query | number | 아니오 | |

**응답** (200, 배열): 항목이 게시글 상세 조회와 같다.

**에러** (이 API에만 있는 것)

| 상태 코드 | 에러 코드 | 발생 조건 |
| --------- | --------- | --------- |
| 500 | 없음 | `pinnedPostId`가 없는 에셋 게시글 |

## 이미지 zip 다운로드

`GET /api/design-boards/{postId}/download`

- **권한**: 전체
- **주의할 점**: 대표 이미지는 들어 있지 않다. 읽을 수 없는 이미지는 알림 없이 빠진다. 파일 이름은 `Content-Disposition` 헤더에 있다.
- **BE 위치**: `DesignBoardController#downloadDesignBoardAssets`, `DesignBoardManagementFacade#downloadDesignBoardAssets`, `TypeCodeGroup`

**요청**

| 필드 | 위치 | 타입 | 필수 | 설명, 제한 |
| ---- | ---- | ---- | ---- | ---------- |
| typeCodeGroup | query | string | 아니오 | 대분류. 빼면 전체. 값은 component-type.md |

**응답** (200): `application/zip` 파일. 안의 경로는 `{typeCodeGroup}/{typeCode}_{이미지명}_{UUID}.{확장자}`다.

**에러** (이 API에만 있는 것)

| 상태 코드 | 에러 코드 | 발생 조건 |
| --------- | --------- | --------- |
| 404 | 없음 | 게시글이 없거나 받을 수 있는 이미지가 없음 |

## 게시글 작성

`POST /api/design-boards`

- **권한**: USER 이상. 이미지의 소유자를 확인하지 않는다.
- **주의할 점**: 이미지를 먼저 디자인 컴포넌트로 올리고 그 ID를 연결한다. `publicFlag`는 받기만 하고 저장하지 않는다.
- **BE 위치**: `DesignBoardController#createDesignBoard`, `DesignBoardManagementFacade#createDesignBoard`, `DesignBoardCreateDto`, `DesignBoardService#prepareMappings`

**요청** (multipart/form-data)

| 필드 | 위치 | 타입 | 필수 | 설명, 제한 |
| ---- | ---- | ---- | ---- | ---------- |
| boardInfo | part (JSON) | object | 예 | |
| boardInfo.title | part (JSON) | string | 아니오 | 100자 이하. 비어 있어도 저장되므로 FE에서 검사한다 |
| boardInfo.content | part (JSON) | string | 아니오 | 2000자 이하. 비어 있어도 저장되므로 FE에서 검사한다 |
| boardInfo.designComponentMappings | part (JSON) | array | 예 | 1개 이상 |
| boardInfo.designComponentMappings[].designComponentId | part (JSON) | number | 예 | 삭제되지 않은 이미지 |
| boardInfo.designComponentMappings[].typeCodes | part (JSON) | string[] | 예 | 1개 이상 |
| boardInfo.postTags[].tagName | part (JSON) | string | 아니오 | |
| boardInfo.publicFlag | part (JSON) | boolean | 아니오 | 저장되지 않는다 |
| previewImage | part | file | 아니오 | 없으면 첫 번째로 연결한 이미지를 복사해 쓴다 |

**응답** (200): 게시글 상세 조회와 같다.

**에러** (이 API에만 있는 것)

| 상태 코드 | 에러 코드 | 발생 조건 |
| --------- | --------- | --------- |
| 400 | 없음 | 같은 이미지에 같은 `typeCode`를 두 번 연결함 |
| 404 | 없음 | 이미지가 없거나 삭제됨 |

## 게시글 수정

`PATCH /api/design-boards/{postId}`

- **권한**: USER 이상. 작성자를 확인하지 않아 남의 글도 수정된다. 403은 나지 않는다.
- **주의할 점**: `designComponentMappings`와 `postTags`는 보낸 목록으로 전체를 바꾸고, 빼면 유지한다. 이미 연결된 이미지는 삭제된 것이라도 다시 보낼 수 있다.
- **BE 위치**: `DesignBoardController#updateDesignBoard`, `DesignBoardManagementFacade#updateDesignBoard`, `DesignBoardUpdateDto`

**요청** (multipart/form-data)

| 필드 | 위치 | 타입 | 필수 | 설명, 제한 |
| ---- | ---- | ---- | ---- | ---------- |
| boardInfo | part (JSON) | object | 예 | |
| boardInfo.title | part (JSON) | string | 아니오 | 100자 이하. 빼거나 null이면 유지 |
| boardInfo.content | part (JSON) | string | 아니오 | 2000자 이하. 빼거나 null이면 유지 |
| boardInfo.designComponentMappings | part (JSON) | array | 아니오 | 빈 배열은 400. 항목은 게시글 작성과 같다 |
| boardInfo.postTags[].tagName | part (JSON) | string | 아니오 | |
| boardInfo.publicFlag | part (JSON) | boolean | 아니오 | 저장되지 않는다 |
| previewImage | part | file | 아니오 | 없으면 유지 |

**응답** (200): 게시글 상세 조회와 같다.

**에러** (이 API에만 있는 것)

| 상태 코드 | 에러 코드 | 발생 조건 |
| --------- | --------- | --------- |
| 400 | 없음 | 같은 이미지에 같은 `typeCode`를 두 번 연결함 |
| 404 | 없음 | 게시글이나 이미지가 없음, 삭제된 이미지를 새로 연결함, 남는 이미지가 모두 삭제된 것임 |

## 게시글 삭제

`DELETE /api/design-boards/{postId}`

- **권한**: USER 이상이면서 소유자, 관리자
- **주의할 점**: 연결된 디자인 컴포넌트는 지워지지 않는다.
- **BE 위치**: `DesignBoardController#deleteDesignBoard`, `DesignBoardManagementFacade#deleteBoardDetailWithPost`, `PostService#deletePost`

**응답** (204): 본문 없음

**에러** (이 API에만 있는 것)

| 상태 코드 | 에러 코드 | 발생 조건 |
| --------- | --------- | --------- |
| 500 | 없음 | 없는 게시글 (404가 아님) |

## 확인 필요

- 게시글 수정: 작성자를 확인하지 않는 것은 BE의 누락으로 보인다. BE에 확인해야 한다.
- 게시글 작성, 수정: `publicFlag`가 저장되지 않는 것이 의도인지 BE에 확인해야 한다.
