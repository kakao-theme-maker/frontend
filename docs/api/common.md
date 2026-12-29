# 공통 규칙

## 인증

- 토큰은 httpOnly 쿠키 `access_token`, `refresh_token`으로 주고받는다. 게스트는 `access_token`만 받는다.
- 역할은 `GUEST` < `USER` < `ADMIN`이고, 상위 역할은 하위 역할의 권한을 모두 가진다.
- 문서의 권한 표기는 다음 뜻이다.

| 표기 | 뜻 |
| ---- | -- |
| 전체 | 로그인하지 않아도 된다 |
| GUEST 이상 | 게스트 토큰이나 로그인이 필요하다 |
| USER 이상 | 로그인한 회원만 쓸 수 있다 |
| ADMIN | 관리자만 쓸 수 있다 |
| 소유자, 관리자 | 만든 사람 본인이거나 ADMIN이어야 한다. 아니면 403이다 |

- 일부 권한 규칙은 쿼리 문자열까지 포함해 경로를 비교한다. 그래서 같은 API라도 쿼리를 붙이면 USER 이상이 필요해지는 것이 있다. 해당하는 API는 `권한`에 따로 적었다.
- 카카오 로그인은 `/oauth2/authorization/kakao?redirect=<돌아올 FE 주소>`로 이동해 시작한다. 허용되지 않은 주소면 BE의 기본 주소로 돌아간다. 실패하면 돌아온 주소에 `error=OAUTH2_LOGIN_FAILED`가 붙는다.
- 게스트가 카카오 로그인이나 로컬 회원가입을 하면 같은 사용자가 회원으로 바뀌어 만든 테마와 이미지가 유지된다. 이미 가입된 이메일로 카카오 로그인하면 기존 회원으로 로그인되고 게스트의 것은 옮겨지지 않는다.
- **BE 위치**: `SecurityConfig`, `JwtAuthFilter`, `AuthProperty`, `UserRole`, `CustomOauth2UserService`, `OAuth2LoginFailureHandler`, `OwnerAdminPolicyImpl`

## 공통 응답

- 대부분의 API는 데이터를 감싸지 않고 그대로 반환한다.
- 사용자 API 일부만 아래 형태로 감싼다. 해당하는 API는 응답에 `data.`를 붙여 적었다.

| 필드 | 타입 | null 가능 | 설명 |
| ---- | ---- | --------- | ---- |
| status | number | 아니오 | 성공 200, 실패 500. 실제 HTTP 상태 코드와 다를 수 있다 |
| message | string | 아니오 | 성공이면 `Success` |
| data | object | 예 | 실패하면 null |

- 날짜·시간은 시간대 없는 `YYYY-MM-DDTHH:mm:ss` 형식이고 소수점 초가 붙을 수 있다. 날짜만 주는 필드는 `YYYY-MM-DD`로 적었다.
- **BE 위치**: `CustomResponse`, `DateUtils`

## 공통 에러

본문은 `{ "message": string }`이다. 다른 경우만 따로 적었다.

| 상태 코드 | 발생 조건 | 본문 |
| --------- | --------- | ---- |
| 400 | 요청 필드 검증 실패 | `{ "<필드명>": "<메시지>" }` |
| 400 | 경로·쿼리 값의 타입이나 enum이 잘못됨, JSON을 읽을 수 없음 | 공통 |
| 401 | 토큰이 없거나 유효하지 않음 | 없음 |
| 403 | 소유자나 관리자가 아님 | 공통 |
| 404 | 대상이 없음 (아래 주의할 점 참고) | 공통 |
| 500 | 그 밖의 모든 예외 | 공통 |

- **주의할 점**: 대상이 없을 때 404가 아니라 500을 반환하는 API가 많다. 필수 쿼리나 multipart part가 빠졌을 때, 업로드 크기를 넘었을 때도 500이다. API별 에러 표에서 확인한다.
- **BE 위치**: `GlobalExceptionHandler`

## 페이징

| 쿼리 | 타입 | 기본값 | 설명 |
| ---- | ---- | ------ | ---- |
| page | number | 0 | 0부터 시작 |
| size | number | 20 | 한 페이지의 개수 |
| sort | string | API별로 다름 | `<필드>,asc` 또는 `<필드>,desc`. 여러 번 보낼 수 있다 |

- `sort`는 문서에 `sort 가능`이라고 적은 API에서만 동작하고 나머지는 무시한다. 없는 필드로 정렬하면 500이다.
- 목록은 대부분 배열만 반환한다. 전체 개수와 마지막 페이지 여부는 알 수 없다.
- `Page` 응답이라고 적은 API만 아래 필드를 반환한다.

| 필드 | 타입 | 설명 |
| ---- | ---- | ---- |
| content | array | 현재 페이지의 항목 |
| totalElements | number | 전체 개수 |
| totalPages | number | 전체 페이지 수 |
| number | number | 현재 페이지 번호 |
| size | number | 요청한 크기 |
| numberOfElements | number | 현재 페이지의 개수 |
| first, last, empty | boolean | 첫 페이지, 마지막 페이지, 빈 페이지 여부 |

- **BE 위치**: 각 Controller의 `@PageableDefault`, Spring Data `Page`

## 파일 업로드

- JSON과 파일을 함께 보낼 때는 `multipart/form-data`로 보내고, JSON part는 `application/json` Blob으로 만든다.
- 이미지 형식을 검사하는 것은 테마 수정뿐이다. PNG가 아닌 이미지(JPEG, GIF, BMP, WBMP, TIFF)는 서버가 PNG로 바꾸고, 읽을 수 없는 파일은 400이다.
- 나머지 업로드 API는 형식을 검사하지 않고 그대로 저장한다. 필요한 검사는 FE에서 한다.
- **BE 위치**: `DesignComponentService#uploadImages`, `ImageUtils#toPng`, `BoardManagementHelper#savePreviewImageIfPresent`

## 확인 필요

- 역할이 부족할 때의 상태 코드: 403이어야 하지만 에러 처리 과정에서 401로 바뀌어 내려올 수 있다. 실제 응답을 확인하지 못했다.
- 업로드 크기 제한, 토큰 만료 시간: 권한 외 설정 파일에 있어 적지 않았다.
- `size`의 상한: 팔로우 목록(100) 외에는 코드에 정해져 있지 않다.
