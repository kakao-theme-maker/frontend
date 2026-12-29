# 인증

카카오 로그인, 쿠키, 역할은 [common.md](common.md#인증)에 있다.

## 로컬 회원가입

`POST /api/auth/local/sign-up`

- **권한**: 전체. 이미 회원으로 로그인한 상태면 500이다.
- **주의할 점**: 가입만 하고 로그인 쿠키는 주지 않는다. 게스트 상태면 같은 사용자가 회원으로 바뀐다. 이메일·비밀번호 형식을 검사하지 않는다. 이름은 `user<UUID>`로 정해진다.
- **BE 위치**: `UserAuthController#singUpLocal`, `UserAuthService#processLocalSignUp`, `SignUpRequestDto`

**요청** (application/json)

| 필드 | 위치 | 타입 | 필수 | 설명, 제한 |
| ---- | ---- | ---- | ---- | ---------- |
| email | body | string | 예 | |
| password | body | string | 예 | |

**응답** (200): 문자열 `signup success`

**에러** (이 API에만 있는 것)

| 상태 코드 | 에러 코드 | 발생 조건 |
| --------- | --------- | --------- |
| 409 | 없음 | 이미 가입된 이메일 |

## 로컬 로그인

`POST /api/auth/local/sign-in`

- **권한**: 전체
- **주의할 점**: 토큰은 쿠키로도 내려오므로 본문의 토큰을 저장하지 않는다.
- **BE 위치**: `UserAuthController#signInLocal`, `UserAuthService#processLocalSignIn`, `LocalLoginRequestDto`, `UserAuthResponse`

**요청** (application/json)

| 필드 | 위치 | 타입 | 필수 | 설명, 제한 |
| ---- | ---- | ---- | ---- | ---------- |
| email | body | string | 예 | |
| password | body | string | 예 | |

**응답** (200)

| 필드 | 타입 | null 가능 | 설명 |
| ---- | ---- | --------- | ---- |
| accessToken | string | 아니오 | |
| refreshToken | string | 아니오 | |

**에러** (이 API에만 있는 것)

| 상태 코드 | 에러 코드 | 발생 조건 |
| --------- | --------- | --------- |
| 500 | 없음 | 없는 이메일이거나 비밀번호가 틀림 |

## 로그아웃

`POST /api/auth/local/sign-out`

- **권한**: USER 이상
- **주의할 점**: 카카오 회원도 이 API로 로그아웃한다. 게스트는 쓸 수 없다.
- **BE 위치**: `UserAuthController#signOut`, `UserAuthService#handleLogout`

**응답** (200): 문자열 `logout success`. 토큰 쿠키가 지워진다.

**에러** (이 API에만 있는 것)

| 상태 코드 | 에러 코드 | 발생 조건 |
| --------- | --------- | --------- |
| 500 | 없음 | 서버에 저장된 토큰을 지우지 못함 |

## 토큰 재발급

`POST /api/auth/reissue`

- **권한**: 전체. `refresh_token` 쿠키가 필요하다.
- **주의할 점**: refresh token은 한 번 쓰면 새것으로 바뀐다. 이미 쓴 토큰을 다시 보내면 저장된 토큰까지 지워져 다시 로그인해야 하므로 동시에 여러 번 요청하지 않는다. 게스트는 refresh token이 없어 항상 401이다.
- **BE 위치**: `UserAuthController#reissueToken`, `UserAuthService#doRefreshTokenRotation`, `JwtAuthFilter`

**응답** (200): 로컬 로그인과 같다.

**에러** (이 API에만 있는 것)

| 상태 코드 | 에러 코드 | 발생 조건 |
| --------- | --------- | --------- |
| 401 | 없음 | refresh token이 없거나 만료됨(본문 없음), 이미 사용함(본문 있음) |

## 게스트 토큰 발급

`POST /api/guest-tokens`

- **권한**: 전체. 회원으로 로그인한 상태면 500이다.
- **주의할 점**: 게스트 토큰이 있는 상태에서 부르면 같은 게스트의 토큰을 갱신한다. 토큰이 없거나 만료됐으면 새 게스트를 만들므로 이전 게스트의 테마는 볼 수 없다.
- **BE 위치**: `GuestController#createGuestToken`, `UserAuthService#createGuestToken`

**응답** (200): 본문 없음. `access_token` 쿠키가 내려온다.

## 개발용 로그인

`POST /dev/users/auth`

- **권한**: 전체. dev 환경에만 있다.
- **주의할 점**: 정해진 테스트 사용자로 로그인된다.
- **BE 위치**: `DevAuthController#getTestUserAuth`

**응답** (200): 로컬 로그인과 같다.
