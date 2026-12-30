# 사용자, 팔로우

## 내 정보 조회

`GET /api/users/me`

- **권한**: GUEST 이상
- **주의할 점**: 게스트도 200이다. 회원인지는 `role`로 구분한다. 게스트의 `userEmail`은 서버가 만든 가짜 주소다.
- **BE 위치**: `UserController#retrieveCurrentUser`, `UserService#getUserByPublicId`, `UserResponseDto`, `Gender`, `UserRole`

**응답** (200)

| 필드 | 타입 | null 가능 | 설명 |
| ---- | ---- | --------- | ---- |
| userEmail | string | 아니오 | |
| profileImage | string | 예 | 프로필 이미지 URL |
| profileImageName | string | 예 | 직접 올린 이미지가 없으면 null |
| name | string | 예 | 게스트는 null |
| introduce | string | 예 | 한줄소개 |
| publicUserId | string | 아니오 | 공개 ID (UUID) |
| createdAt | string | 아니오 | |
| followers | number | 아니오 | 팔로워 수 |
| following | number | 아니오 | 팔로잉 수 |
| uploads | number | 아니오 | 작성한 게시글 수 |
| gender | `male` \| `female` | 예 | |
| birth | string | 예 | `YYYY-MM-DD` |
| role | `GUEST` \| `USER` \| `ADMIN` | 아니오 | |

## 다른 사용자 프로필 조회

`GET /api/users`

- **권한**: GUEST 이상
- **BE 위치**: `UserController#getUserByPublicId`, `UserService#getPublicUserByPublicId`, `UserPublicResponseDto`

**요청**

| 필드 | 위치 | 타입 | 필수 | 설명, 제한 |
| ---- | ---- | ---- | ---- | ---------- |
| userPublicID | query | string | 예 | 공개 ID. 끝이 대문자 `ID`다 |

**응답** (200, `CustomResponse`)

| 필드 | 타입 | null 가능 | 설명 |
| ---- | ---- | --------- | ---- |
| data.publicUserId | string | 아니오 | |
| data.name | string | 예 | |
| data.introduce | string | 예 | |
| data.profileImage | string | 예 | |
| data.profileImageName | string | 예 | |
| data.createdAt | string | 아니오 | |
| data.followers | number | 아니오 | |
| data.following | number | 아니오 | |
| data.uploads | number | 아니오 | |
| data.followedByMe | boolean | 아니오 | 내가 팔로우하는지. 게스트는 항상 false |

**에러** (이 API에만 있는 것)

| 상태 코드 | 에러 코드 | 발생 조건 |
| --------- | --------- | --------- |
| 404 | 없음 | 없는 사용자. 본문은 `CustomResponse`이고 `data`가 null이다 |

## 이름, 한줄소개 수정

`PATCH /api/users/me`

- **권한**: USER 이상
- **BE 위치**: `UserController#updateUserProfile`, `UserService#updateUserProfile`, `UserProfileUpdateDto`

**요청** (application/json)

| 필드 | 위치 | 타입 | 필수 | 설명, 제한 |
| ---- | ---- | ---- | ---- | ---------- |
| name | body | string | 아니오 | 빼거나 null이면 유지. 빈 문자열과 공백만 있는 값은 400 |
| introduce | body | string | 아니오 | 빼거나 null이면 유지, 빈 문자열이면 비움. 줄바꿈 포함 100자 이하 |

**응답** (200, `CustomResponse`): `data`가 내 정보 조회와 같다.

## 프로필 이미지 수정

`PATCH /api/users/me/profile-image`

- **권한**: USER 이상
- **주의할 점**: 빈 파일을 보내면 에러 없이 프로필 이미지가 지워진다.
- **BE 위치**: `UserController#updateUserProfileImage`, `UserService#updateUserProfileImage`

**요청** (multipart/form-data)

| 필드 | 위치 | 타입 | 필수 | 설명, 제한 |
| ---- | ---- | ---- | ---- | ---------- |
| profileImage | part | file | 예 | |

**응답** (200, `CustomResponse`): `data`가 내 정보 조회와 같다.

## 비밀번호 변경

`PATCH /api/users/me/password`

- **권한**: USER 이상
- **주의할 점**: 비밀번호가 없는 카카오 회원은 항상 실패한다. 새 비밀번호의 형식을 검사하지 않는다.
- **BE 위치**: `UserController#changePassword`, `UserAuthService#changePassword`, `PasswordChangeRequsetDto`

**요청** (application/json)

| 필드 | 위치 | 타입 | 필수 | 설명, 제한 |
| ---- | ---- | ---- | ---- | ---------- |
| currentPassword | body | string | 예 | |
| newPassword | body | string | 예 | |

**응답** (200): 문자열 `success`

**에러** (이 API에만 있는 것)

| 상태 코드 | 에러 코드 | 발생 조건 |
| --------- | --------- | --------- |
| 500 | 없음 | 현재 비밀번호가 틀림 |

## 성별 수정

`PATCH /api/users/me/gender`

- **권한**: USER 이상
- **BE 위치**: `UserController#updateUserGender`, `UserGenderUpdateDto`, `Gender`

**요청** (application/json)

| 필드 | 위치 | 타입 | 필수 | 설명, 제한 |
| ---- | ---- | ---- | ---- | ---------- |
| gender | body | `male` \| `female` | 예 | |

**응답** (200, `CustomResponse`): `data`가 내 정보 조회와 같다.

## 생년월일 수정

`PATCH /api/users/me/birth`

- **권한**: USER 이상
- **BE 위치**: `UserController#updateUserBirth`, `UserBirthUpdateDto`

**요청** (application/json)

| 필드 | 위치 | 타입 | 필수 | 설명, 제한 |
| ---- | ---- | ---- | ---- | ---------- |
| birth | body | string | 예 | `YYYY-MM-DD` |

**응답** (200, `CustomResponse`): `data`가 내 정보 조회와 같다.

## 팔로워 목록

`GET /api/users/{publicUserId}/followers`

- **권한**: USER 이상
- **주의할 점**: 최근 팔로우 순으로 고정이다. `size`는 100을 넘으면 100으로 처리한다. `keyword`를 보내면 일치하는 사용자만 나오고, `totalElements` 등 페이징 정보도 검색 결과 기준이다.
- **BE 위치**: `FollowController#findFollowers`, `FollowService#findFollowers`, `FollowUserResponseDto`

**요청**

| 필드 | 위치 | 타입 | 필수 | 설명, 제한 |
| ---- | ---- | ---- | ---- | ---------- |
| keyword | query | string | 아니오 | 이름에서 찾는다. 부분 일치, 대소문자 무시, 앞뒤 공백 무시. 비어 있으면 전체 조회 |
| page, size | query | number | 아니오 | `size` 기본값 20 |

**응답** (200, `Page`)

| 필드 | 타입 | null 가능 | 설명 |
| ---- | ---- | --------- | ---- |
| content[].publicUserId | string | 아니오 | |
| content[].name | string | 예 | |
| content[].profileImage | string | 예 | |
| content[].isFollowing | boolean | 아니오 | 내가 이 사용자를 팔로우하는지 |

**에러** (이 API에만 있는 것)

| 상태 코드 | 에러 코드 | 발생 조건 |
| --------- | --------- | --------- |
| 404 | 없음 | 없는 사용자 |

## 팔로잉 목록

`GET /api/users/{publicUserId}/following`

- **BE 위치**: `FollowController#findFollowing`, `FollowService#findFollowing`

권한, 요청, 응답, 에러는 팔로워 목록과 같다.

## 팔로우

`PUT /api/users/{publicUserId}/follow`

- **권한**: USER 이상
- **주의할 점**: 이미 팔로우한 상태여도 200이다.
- **BE 위치**: `FollowController#follow`, `FollowService#follow`

**응답** (200): 본문 없음

**에러** (이 API에만 있는 것)

| 상태 코드 | 에러 코드 | 발생 조건 |
| --------- | --------- | --------- |
| 400 | 없음 | 자기 자신을 팔로우함 |
| 404 | 없음 | 없는 사용자 |

## 언팔로우

`DELETE /api/users/{publicUserId}/follow`

- **권한**: USER 이상
- **주의할 점**: 팔로우하지 않은 상태여도 204다.
- **BE 위치**: `FollowController#unfollow`, `FollowService#unfollow`

**응답** (204): 본문 없음

**에러** (이 API에만 있는 것)

| 상태 코드 | 에러 코드 | 발생 조건 |
| --------- | --------- | --------- |
| 404 | 없음 | 없는 사용자 |
