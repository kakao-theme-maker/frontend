// src/api/users.ts
import { api } from './client'
import type {
  ChangePasswordRequest, CustomResponse, FollowUser, PageParams, PageResponse, UserPost, UserPostParams,
  UserProfileUpdateRequest, UserResponse,
} from './types'

// 현재 로그인한 사용자 정보 조회
export const getMe = () =>
  api.get<UserResponse>('/api/users/me').then((response) => response.data)

// 이름/한줄소개 수정
export const updateUserProfile = (body: UserProfileUpdateRequest) =>
  api.patch<CustomResponse<UserResponse>>('/api/users/me', body).then((response) => response.data)

// 프로필 이미지 수정 (multipart: profileImage)
export const updateUserProfileImage = (file: File) => {
  const fd = new FormData()
  fd.append('profileImage', file)
  return api.patch<CustomResponse<UserResponse>>('/api/users/me/profile-image', fd).then((response) => response.data)
}

// 비밀번호 변경 (현재 비밀번호 + 새 비밀번호)
export const changePassword = (body: ChangePasswordRequest) =>
  api.patch<string>('/api/users/me/password', body).then((response) => response.data)

// 사용자를 팔로우하는 사람 목록 조회 (최근 팔로우 순 고정)
export const getFollowers = (publicUserId: string, params?: Omit<PageParams, 'sort'>) =>
  api.get<PageResponse<FollowUser>>(`/api/users/${publicUserId}/followers`, { params }).then((response) => response.data)

// 사용자가 팔로우하는 사람 목록 조회 (최근 팔로우 순 고정)
export const getFollowing = (publicUserId: string, params?: Omit<PageParams, 'sort'>) =>
  api.get<PageResponse<FollowUser>>(`/api/users/${publicUserId}/following`, { params }).then((response) => response.data)

// 팔로우
export const followUser = (publicUserId: string) =>
  api.put<void>(`/api/users/${publicUserId}/follow`).then((response) => response.data)

// 팔로우 해제
export const unfollowUser = (publicUserId: string) =>
  api.delete<void>(`/api/users/${publicUserId}/follow`).then((response) => response.data)

// 내가 작성한 게시글 목록 조회
export const getMyUploadPosts = (params?: UserPostParams) =>
  api.get<UserPost[]>('/api/users/me/upload-posts', { params }).then((response) => response.data)

// 내가 좋아요한 게시글 목록 조회
export const getMyPreferredPosts = (params?: UserPostParams) =>
  api.get<UserPost[]>('/api/users/me/preferred-posts', { params }).then((response) => response.data)