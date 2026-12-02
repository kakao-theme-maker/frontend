// src/api/auth.ts
import { api } from './client'
import type { LocalLoginRequest, SignUpRequest, UserAuthResponse } from './types'

// 이메일/비밀번호 로그인 (토큰은 쿠키로 내려옴)
export const signInLocal = (body: LocalLoginRequest) =>
  api.post<UserAuthResponse>('/api/auth/local/sign-in', body).then((response) => response.data)

// 이메일/비밀번호 회원가입 (게스트 상태면 같은 사용자가 회원으로 승격됨, 이미 있는 이메일이면 409)
export const signUpLocal = (body: SignUpRequest) =>
  api.post<string>('/api/auth/local/sign-up', body).then((response) => response.data)

// 로그아웃 요청
export const signOut = () =>
  api.post<string>('/api/auth/local/sign-out').then((response) => response.data)

// 게스트 토큰 발급/갱신 (비로그인 상태에서 테마 제작 등 게스트 허용 API를 쓰기 위한 토큰, 쿠키로 내려옴)
// 이미 일반 회원으로 인증된 상태에서 호출하면 서버가 예외를 반환함
export const createGuestToken = () =>
  api.post<void>('/api/guest-tokens').then((response) => response.data)
