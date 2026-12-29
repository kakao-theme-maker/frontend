# 디자인 컴포넌트 (업로드한 이미지)

테마와 에셋 게시글에 연결하는 이미지다. 이미지 자체에는 `typeCode`가 없고, 테마나 게시글에 연결할 때 정한다.

삭제는 비활성화로 처리한다. 삭제한 이미지는 조회와 새 연결에서 빠지지만 이미 연결된 테마에서는 계속 보인다.

## 이미지 업로드

`POST /api/design-components`

- **권한**: GUEST 이상
- **BE 위치**: `DesignComponentController#createDesignComponent`, `DesignComponentService#createDesignComponent`, `CreateDesignComponentRequest`, `DesignComponentDto`

**요청** (multipart/form-data)

| 필드 | 위치 | 타입 | 필수 | 설명, 제한 |
| ---- | ---- | ---- | ---- | ---------- |
| request | part (JSON) | object | 예 | 비어 있어도 `{}`를 보낸다 |
| request.isPublic | part (JSON) | boolean | 아니오 | 빼면 null로 저장된다 |
| image | part | file | 예 | |

**응답** (200)

| 필드 | 타입 | null 가능 | 설명 |
| ---- | ---- | --------- | ---- |
| designComponentId | number | 아니오 | |
| publicUserId | string | 아니오 | 올린 사람의 공개 ID |
| imageUrl | string | 예 | |
| createdAt | string | 아니오 | |
| updatedAt | string | 아니오 | |
| isPublic | boolean | 예 | |

**에러** (이 API에만 있는 것)

| 상태 코드 | 에러 코드 | 발생 조건 |
| --------- | --------- | --------- |
| 400 | 없음 | 빈 파일 |

## 이미지 여러 개 업로드

`POST /api/design-components/bulk`

- **권한**: GUEST 이상
- **주의할 점**: 하나라도 실패하면 모두 저장되지 않는다. `isPublic`은 모든 이미지에 같이 적용된다.
- **BE 위치**: `DesignComponentController#createDesignComponents`, `DesignComponentService#createDesignComponents`

**요청** (multipart/form-data)

| 필드 | 위치 | 타입 | 필수 | 설명, 제한 |
| ---- | ---- | ---- | ---- | ---------- |
| request | part (JSON) | object | 예 | 이미지 업로드와 같다 |
| files | part | file[] | 예 | 같은 이름으로 여러 번 추가한다. 1개 이상 |

**응답** (200, 배열): 보낸 파일 순서대로 나온다. 항목은 이미지 업로드와 같다.

**에러** (이 API에만 있는 것)

| 상태 코드 | 에러 코드 | 발생 조건 |
| --------- | --------- | --------- |
| 400 | 없음 | `files`가 없거나 빈 파일이 있음 |

## 이미지 하나 조회

`GET /api/design-components/{id}`

- **권한**: 전체. 쿼리를 붙이면 USER 이상이 필요하다.
- **주의할 점**: `isPublic`이 false여도 누구나 볼 수 있다. 테마에 쓰인 이미지를 보여줄 때는 삭제된 것도 나오는 테마 상세 조회를 쓴다.
- **BE 위치**: `DesignComponentController#getDesignComponentById`, `DesignComponentService#getDesignComponentById`

**응답** (200): 이미지 업로드와 같다.

**에러** (이 API에만 있는 것)

| 상태 코드 | 에러 코드 | 발생 조건 |
| --------- | --------- | --------- |
| 404 | 없음 | 없거나 삭제된 이미지 |

## 전체 이미지 목록

`GET /api/design-components`

- **권한**: 전체
- **주의할 점**: `isPublic`이 false인 이미지도 나온다.
- **BE 위치**: `DesignComponentController#getAllDesignComponents`, `DesignComponentService#getAllDesignComponents`

**요청**: `page`, `size`, `sort 가능` (기본값 `createdAt,asc`)

**응답** (200, `Page`): `content[]`의 항목이 이미지 업로드와 같다.

## 사용자의 이미지 목록

`GET /api/design-components/user/{publicUserId}`

- **권한**: 전체
- **주의할 점**: 페이징 없이 전부 나오고 순서는 정해져 있지 않다. `isPublic`이 false인 이미지도 나온다. 없는 사용자면 빈 배열이다.
- **BE 위치**: `DesignComponentController#getDesignComponentsByPublicUserId`

**응답** (200, 배열): 항목이 이미지 업로드와 같다.

## 내가 올린 이미지 목록

`GET /api/design-components/uploaded`

- **권한**: GUEST 이상
- **주의할 점**: 페이징 없이 최신순으로 전부 나온다. 테마를 수정하며 올린 이미지도 포함된다.
- **BE 위치**: `DesignComponentController#findUploadedDesignComponents`

**응답** (200, 배열): 항목이 이미지 업로드와 같다.

## 북마크한 게시글의 이미지 목록

`GET /api/design-components/bookmarked`

- **권한**: USER 이상
- **주의할 점**: 북마크한 에셋 게시글의 이미지가 중복 없이 최신순으로 전부 나온다.
- **BE 위치**: `DesignComponentController#findBookmarkedDesignComponents`

**응답** (200, 배열): 항목이 이미지 업로드와 같다.

## 이미지 수정

`PUT /api/design-components/{id}`

- **권한**: GUEST 이상이면서 소유자, 관리자
- **주의할 점**: 이미지를 바꾸면 이 이미지를 쓰는 모든 테마와 게시글에 반영된다.
- **BE 위치**: `DesignComponentController#updateDesignComponent`, `DesignComponentService#updateDesignComponent`, `UpdateDesignComponentRequest`

**요청** (multipart/form-data)

| 필드 | 위치 | 타입 | 필수 | 설명, 제한 |
| ---- | ---- | ---- | ---- | ---------- |
| request | part (JSON) | object | 예 | |
| request.isPublic | part (JSON) | boolean | 아니오 | 빼거나 null이면 유지 |
| image | part | file | 아니오 | 없으면 유지. 빈 파일을 검사하지 않는다 |

**응답** (200): 이미지 업로드와 같다.

**에러** (이 API에만 있는 것)

| 상태 코드 | 에러 코드 | 발생 조건 |
| --------- | --------- | --------- |
| 404 | 없음 | 없거나 삭제된 이미지 |

## 이미지 삭제

`DELETE /api/design-components/{id}`

- **권한**: GUEST 이상이면서 소유자, 관리자
- **주의할 점**: 이미 삭제한 이미지를 다시 지워도 204다. 되살리는 API는 없다.
- **BE 위치**: `DesignComponentController#deleteDesignComponent`, `DesignComponentService#deleteComponent`

**응답** (204): 본문 없음

**에러** (이 API에만 있는 것)

| 상태 코드 | 에러 코드 | 발생 조건 |
| --------- | --------- | --------- |
| 404 | 없음 | 없는 이미지 |

## 내 테마와 이미지 함께 조회

`GET /api/users/me/custom-components`

- **권한**: GUEST 이상
- **주의할 점**: 테마와 이미지가 섞여 최신순으로 나온다. 비공개 테마도 포함한다. 테마 이름은 없다.
- **BE 위치**: `ComponentCatalogController#findCustomComponents`, `ComponentCatalogService#findComponentCatalogs`, `ComponentCatalogResponse`, `catalog/dto/ComponentType`

**요청**: `page`, `size`

**응답** (200, 배열)

| 필드 | 타입 | null 가능 | 설명 |
| ---- | ---- | --------- | ---- |
| [].componentType | `THEME` \| `DESIGN` | 아니오 | |
| [].componentId | number | 아니오 | `THEME`이면 `themeComponentId`, `DESIGN`이면 `designComponentId` |
| [].previewImageUrl | string | 예 | |
| [].createdAt | string | 아니오 | |

## 확인 필요

- 이미지 조회와 목록: `isPublic`이 false인 이미지도 보이는 것이 의도인지 BE에 확인해야 한다.
