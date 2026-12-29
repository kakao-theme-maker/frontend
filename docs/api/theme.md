# 테마 제작, 조회, 빌드

`typeCode`(이미지 종류)와 `styleCode`(색상 종류)의 전체 값은 [component-type.md](component-type.md)에 있다.

## 새 테마 생성

`POST /api/themes`

- **권한**: GUEST 이상
- **주의할 점**: 요청 본문이 없다. 기본 테마의 이미지와 색상을 복사한다. 이름은 `theme_<UUID>`이고 공개 상태로 만들어진다.
- **BE 위치**: `ThemeManageController#createNewTheme`, `ThemeManagementFacade#createThemeFromDefault`, `ThemeDetailResponse`

**응답** (201): 테마 상세 조회와 같다.

**에러** (이 API에만 있는 것)

| 상태 코드 | 에러 코드 | 발생 조건 |
| --------- | --------- | --------- |
| 404 | 없음 | 기본 테마에 삭제된 이미지가 있음 |
| 500 | 없음 | 기본 테마가 없음 |

## 테마 상세 조회

`GET /api/themes/{themeComponentId}`

- **권한**: 전체. 쿼리를 붙이면 USER 이상이 필요하다.
- **주의할 점**: 공개 여부와 소유자를 확인하지 않으므로 ID를 알면 누구나 볼 수 있다. 작성자 정보가 없다. 연결된 이미지가 없는 `typeCode`는 키 자체가 없다. 삭제된 이미지도 포함한다.
- **BE 위치**: `ThemeRetrieveController#findThemeById`, `ThemeRetrieveService#findThemeDetail`, `ThemeDetailResponse`, `TypeCodeGroup`, `PlatformScope`

**응답** (200)

| 필드 | 타입 | null 가능 | 설명 |
| ---- | ---- | --------- | ---- |
| themeComponentId | number | 아니오 | |
| themeName | string | 아니오 | |
| typeCodes | object | 아니오 | 키가 `typeCode`인 맵 |
| typeCodes.{typeCode}.designComponentId | number | 아니오 | |
| typeCodes.{typeCode}.imageUrl | string | 예 | |
| typeCodes.{typeCode}.platformScope | `common` \| `android` \| `ios` | 아니오 | |
| typeCodes.{typeCode}.typeCodeGroup | string | 아니오 | 대분류. 값은 component-type.md |
| typeCodes.{typeCode}.typeCodeGroupName | string | 아니오 | 대분류의 한글 이름 |
| typeCodes.{typeCode}.inset | object | 예 | 말풍선의 늘어나는 위치와 여백 |
| typeCodes.{typeCode}.inset.top, left, bottom, right | number | 예 | 내용 여백(px) |
| typeCodes.{typeCode}.inset.stretchX, stretchY | number | 예 | 늘어나기 시작하는 좌표(px) |
| styleCodes | object | 아니오 | 키가 `styleCode`인 맵 |
| styleCodes.{styleCode}.color | string | 예 | hex 색상 |
| styleCodes.{styleCode}.alpha | number | 아니오 | 불투명도 0~100 |
| styleCodes.{styleCode}.platformScope | `common` \| `android` \| `ios` | 아니오 | |

**에러** (이 API에만 있는 것)

| 상태 코드 | 에러 코드 | 발생 조건 |
| --------- | --------- | --------- |
| 500 | 없음 | 없는 테마 (404가 아님) |

## 테마 수정

`PUT /api/themes/{themeComponentId}`

- **권한**: GUEST 이상이면서 소유자, 관리자
- **주의할 점**:
  - 보낸 항목만 바뀐다. 파일을 보내지 않은 `typeCode`는 기존 이미지를 유지한다.
  - 이미지를 빼려면 `deleteTypeCodes`에 넣는다.
  - 말풍선 이미지는 새 파일이나 `inset`을 보낼 때 여백이 이미지 범위 안인지 검사한다. 처음 올리는 말풍선은 `inset`도 함께 보내야 한다.
  - `inset`은 전체를 덮어쓴다. 빠진 값은 0으로 저장되므로 6개를 모두 보낸다.
  - 하나라도 실패하면 전체가 저장되지 않는다.
- **BE 위치**: `ThemeManageController#updateTheme`, `ThemeManagementFacade#updateTheme`, `ThemeImageService#validateImageInsets`, `ThemeStyleService#updateThemeStyles`, `ThemeUpdateRequest`

**요청** (multipart/form-data)

| 필드 | 위치 | 타입 | 필수 | 설명, 제한 |
| ---- | ---- | ---- | ---- | ---------- |
| request | part (JSON) | object | 예 | 바꿀 내용이 없어도 `{}`를 보낸다 |
| request.themeName | part (JSON) | string | 아니오 | 비어 있으면 무시 |
| request.typeCodes.{typeCode}.inset | part (JSON) | object | 아니오 | `top`, `left`, `bottom`, `right`, `stretchX`, `stretchY` (정수) |
| request.styleCodes.{styleCode}.color | part (JSON) | string | 예 | `#RRGGBB`. 서버가 형식을 검사하지 않는다 |
| request.styleCodes.{styleCode}.alpha | part (JSON) | number | 예 | 0~100 |
| request.deleteTypeCodes | part (JSON) | string[] | 아니오 | 뺄 `typeCode` 목록 |
| {typeCode} | part | file | 아니오 | part 이름이 `typeCode`인 이미지 |

`styleCodes`의 `color`, `alpha`는 해당 `styleCode`를 보낼 때 필수다.

**응답** (204): 본문 없음

**에러** (이 API에만 있는 것). 400의 에러 코드는 `message` 맨 앞에 `<코드>: `로 붙는다.

| 상태 코드 | 에러 코드 | 발생 조건 |
| --------- | --------- | --------- |
| 400 | UNKNOWN_TYPE_CODE | part 이름이 `typeCode`가 아님 |
| 400 | DUPLICATED_TYPE_CODE | 같은 `typeCode`의 파일이 2개 이상 |
| 400 | EMPTY_FILE | 빈 파일 |
| 400 | TYPE_CODE_CONFLICT | 파일과 `deleteTypeCodes`에 같은 `typeCode`가 있음 |
| 400 | INVALID_IMAGE_FORMAT | 읽을 수 없는 이미지 |
| 400 | INVALID_IMAGE_INSET | 말풍선의 `inset`이 없거나 이미지 범위를 벗어남 |
| 404 | 없음 | 테마에 없는 `styleCode`, 서버에 등록되지 않은 `typeCode` |
| 500 | 없음 | 없는 테마, `color`나 `alpha`가 없거나 범위를 벗어남 |

## 테마 삭제

`DELETE /api/themes/{id}`

- **권한**: GUEST 이상이면서 소유자, 관리자
- **주의할 점**: 게시글에 연결된 테마는 DB 제약 때문에 삭제되지 않고 500이 난다. 게시글을 먼저 지워야 한다.
- **BE 위치**: `ThemeManageController#deleteTheme`, `ThemeManageService#deleteTheme`

**응답** (204): 본문 없음

**에러** (이 API에만 있는 것)

| 상태 코드 | 에러 코드 | 발생 조건 |
| --------- | --------- | --------- |
| 404 | 없음 | 없는 테마 |
| 500 | 없음 | 게시글에 연결된 테마 |

## 테마 완성 표시

`PUT /api/themes/{id}/done`

- **권한**: USER 이상. 소유자를 확인하지 않는다.
- **주의할 점**: 완성을 취소하는 API는 없다. 응답의 `previewImageUrl`은 항상 null이다.
- **BE 위치**: `ThemeManageController#markThemeAsDone`, `ThemeManageService#markAsDone`

**응답** (200): 전체 테마 목록의 항목 하나와 같다.

**에러** (이 API에만 있는 것)

| 상태 코드 | 에러 코드 | 발생 조건 |
| --------- | --------- | --------- |
| 404 | 없음 | 없는 테마 |

## 테마 복제

`POST /api/themes/clone`

- **권한**: GUEST 이상
- **주의할 점**: 원본 테마 ID를 받지 않는다. 원본의 이미지와 색상 정보를 본문에 직접 담는다. `platformScope`가 `common`인 `typeCode`와 `styleCode`는 모두 보내야 한다.
- **BE 위치**: `ThemeManageController#cloneTheme`, `ThemeManagementFacade#cloneTheme`, `ThemeCloneRequest`

**요청** (application/json)

| 필드 | 위치 | 타입 | 필수 | 설명, 제한 |
| ---- | ---- | ---- | ---- | ---------- |
| themeName | body | string | 아니오 | 비어 있으면 임의의 이름 |
| typeCodes | body | object | 예 | 키가 `typeCode`인 맵 |
| typeCodes.{typeCode}.designComponentId | body | number | 예 | 삭제되지 않은 이미지 |
| typeCodes.{typeCode}.inset | body | object | 아니오 | 테마 수정과 같다. 범위를 검사하지 않는다 |
| styleCodes | body | object | 예 | 키가 `styleCode`인 맵 |
| styleCodes.{styleCode}.color | body | string | 예 | `#RRGGBB`. 서버가 형식을 검사하지 않는다 |
| styleCodes.{styleCode}.alpha | body | number | 예 | 0~100 |

**응답** (201): 테마 상세 조회와 같다.

**에러** (이 API에만 있는 것)

| 상태 코드 | 에러 코드 | 발생 조건 |
| --------- | --------- | --------- |
| 400 | 없음 | `common`인 `typeCode`나 `styleCode`가 빠짐 |
| 404 | 없음 | 이미지가 없거나 삭제됨 |
| 500 | 없음 | `color`나 `alpha`가 없거나 범위를 벗어남 |

## 기본 테마 시드

`POST /api/themes/default/seed`

- **권한**: ADMIN
- **BE 위치**: `ThemeManageController#seedDefaultTheme`, `DefaultThemeSeeder`

**응답** (200): 본문 없음

## 전체 테마 목록

`GET /api/themes`

- **권한**: 전체
- **주의할 점**: 비공개 테마와 게스트가 만든 테마도 나온다.
- **BE 위치**: `ThemeRetrieveController#getAllThemes`, `ThemeRetrieveService#getAllThemes`, `ThemeComponentDto`

**요청**: `page`, `size`, `sort 가능` (기본 정렬 없음)

**응답** (200, 배열)

| 필드 | 타입 | null 가능 | 설명 |
| ---- | ---- | --------- | ---- |
| [].themeComponentId | number | 아니오 | |
| [].userEmail | string | 아니오 | 만든 사람의 이메일 |
| [].themeName | string | 아니오 | |
| [].versionNumber | string | 아니오 | 수정할 때마다 1씩 커지는 숫자 문자열 |
| [].versionName | string | 예 | |
| [].isDone | boolean | 예 | 완성 여부 |
| [].isPublic | boolean | 예 | 공개 여부 |
| [].createdAt | string | 아니오 | |
| [].previewImageUrl | string | 예 | 테마 아이콘(`commonIcoTheme`) 이미지 |
| [].styles[].colorStyleId | number | 아니오 | |
| [].styles[].color | string | 예 | |
| [].images[].designComponentId | number | 아니오 | |

## 공개 테마 목록

`GET /api/themes/public`

- **권한**: 전체
- **BE 위치**: `ThemeRetrieveController#getPublicThemes`

**요청**: `page`, `size`, `sort 가능` (기본 정렬 없음)

**응답** (200, 배열): 전체 테마 목록과 같다.

## 사용자의 테마 목록

`GET /api/themes/user/{publicUserId}`

- **권한**: 전체
- **주의할 점**: 본인이 조회해도 공개 테마만 나온다. 최신순으로 고정이다.
- **BE 위치**: `ThemeRetrieveController#getThemeByPublicUserId`, `ThemeRetrieveService#findByPublicUserId`

**요청**: `page`, `size`

**응답** (200, 배열): 전체 테마 목록과 같다.

**에러** (이 API에만 있는 것)

| 상태 코드 | 에러 코드 | 발생 조건 |
| --------- | --------- | --------- |
| 404 | 없음 | 없는 사용자 |

## 완성된 테마 목록

`GET /api/themes/completed`

- **권한**: 전체
- **주의할 점**: 비공개 테마도 나온다.
- **BE 위치**: `ThemeRetrieveController#getCompletedThemes`

**요청**: `page`, `size`, `sort 가능` (기본 정렬 없음)

**응답** (200, 배열): 전체 테마 목록과 같다.

## 사용자의 완성된 테마 목록

`GET /api/themes/completed/user/{userEmail}`

- **권한**: 전체
- **주의할 점**: 공개 ID가 아니라 이메일로 찾는다. 비공개 테마도 나온다. 없는 이메일이면 빈 배열이다.
- **BE 위치**: `ThemeRetrieveController#getCompletedThemesByUser`

**요청**: `page`, `size`, `sort 가능` (기본 정렬 없음)

**응답** (200, 배열): 전체 테마 목록과 같다.

## 인기 테마 목록

`GET /api/themes/popular`

- **권한**: 전체
- **주의할 점**: 게시글에 연결된 공개 테마만 좋아요가 많은 순으로 나온다. 좋아요 수는 응답에 없다.
- **BE 위치**: `ThemeRetrieveController#findPopularThemes`, `ThemeRetrieveService#findPopularThemeList`, `ThemePreviewDto`

**요청**: `page`, `size`

**응답** (200, 배열)

| 필드 | 타입 | null 가능 | 설명 |
| ---- | ---- | --------- | ---- |
| [].themeComponentId | number | 아니오 | |
| [].themeName | string | 아니오 | |
| [].previewImageUrl | string | 예 | |
| [].createdAt | string | 아니오 | |
| [].updatedAt | string | 아니오 | |

## 북마크한 테마 목록

`GET /api/themes/bookmarked`

- **권한**: USER 이상
- **주의할 점**: 북마크한 게시글에 연결된 공개 테마가 최신순으로 나온다.
- **BE 위치**: `ThemeRetrieveController#findBookmarkedThemes`, `ThemeRetrieveService#findBookmarkedThemeList`

**요청**: `page`, `size`

**응답** (200, 배열): 인기 테마 목록과 같다.

## 빌드 시작

`POST /api/themes/{themeComponentId}/builds`

- **권한**: GUEST 이상이면서 소유자, 관리자
- **주의할 점**: 빌드는 비동기로 진행되므로 빌드 상태 조회로 끝났는지 확인한다. 같은 테마와 플랫폼의 빌드가 진행 중이면 그 빌드를 반환한다.
- **BE 위치**: `ThemeBuildController#startThemeBuild`, `ThemeBuildService#startBuild`, `ThemeBuildStartRequest`, `ThemeBuildStartResponse`, `Platform`, `ThemeBuildStatus`

**요청** (application/json)

| 필드 | 위치 | 타입 | 필수 | 설명, 제한 |
| ---- | ---- | ---- | ---- | ---------- |
| platform | body | `ANDROID` \| `IOS` | 예 | |

**응답** (202)

| 필드 | 타입 | null 가능 | 설명 |
| ---- | ---- | --------- | ---- |
| buildId | number | 아니오 | |
| themeComponentId | number | 아니오 | |
| platform | `ANDROID` \| `IOS` | 아니오 | |
| status | `RUNNING` \| `SUCCESS` \| `FAILED` | 아니오 | |

**에러** (이 API에만 있는 것)

| 상태 코드 | 에러 코드 | 발생 조건 |
| --------- | --------- | --------- |
| 404 | 없음 | 없는 테마 |

## 빌드 상태 조회

`GET /api/theme-builds/{buildId}`

- **권한**: GUEST 이상이면서 테마의 소유자, 관리자
- **주의할 점**: 실패 이유는 알려주지 않는다.
- **BE 위치**: `ThemeBuildController#findThemeBuild`, `ThemeBuildService#findBuild`, `ThemeBuildStatusResponse`

**응답** (200)

| 필드 | 타입 | null 가능 | 설명 |
| ---- | ---- | --------- | ---- |
| status | `RUNNING` \| `SUCCESS` \| `FAILED` | 아니오 | |
| downloadUrl | string | 예 | 항상 null. 다운로드 URL 조회를 쓴다 |

**에러** (이 API에만 있는 것)

| 상태 코드 | 에러 코드 | 발생 조건 |
| --------- | --------- | --------- |
| 404 | 없음 | 없는 빌드 |

## 다운로드 URL 조회

`GET /api/themes/{themeComponentId}/download`

- **권한**: USER 이상. 소유자를 확인하지 않는다. 권한 설정에는 게스트 허용으로 적혀 있지만, 필수 쿼리 `platform`이 붙으면 그 규칙에 맞지 않아 게스트는 거절된다.
- **주의할 점**: 가장 최근에 성공한 빌드의 URL이다. 저장소에 따라 URL이 만료될 수 있으므로 저장하지 말고 받을 때마다 조회한다.
- **BE 위치**: `ThemeBuildController#getThemeDownloadUrl`, `ThemeBuildService#getDownloadUrl`, `ThemeDownloadResponse`

**요청**

| 필드 | 위치 | 타입 | 필수 | 설명, 제한 |
| ---- | ---- | ---- | ---- | ---------- |
| platform | query | `ANDROID` \| `IOS` | 예 | |

**응답** (200)

| 필드 | 타입 | null 가능 | 설명 |
| ---- | ---- | --------- | ---- |
| downloadUrl | string | 아니오 | |

**에러** (이 API에만 있는 것)

| 상태 코드 | 에러 코드 | 발생 조건 |
| --------- | --------- | --------- |
| 404 | 없음 | 성공한 빌드가 없음 (없는 테마 포함) |

## 확인 필요

- 다운로드 URL 조회: 게스트가 거절되는 것이 의도인지, 권한 설정의 실수인지 BE에 확인해야 한다.
- 테마 완성 표시, 다운로드 URL 조회: 소유자를 확인하지 않는 것이 의도인지 BE에 확인해야 한다.
