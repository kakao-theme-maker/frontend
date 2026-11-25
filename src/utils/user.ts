// src/utils/user.ts
import type { UserResponse } from "@/api/types";
import type { UserProfile } from "@/types/user";

// API 사용자 응답을 화면용 프로필 정보로 변환
export function toUserProfile(me: UserResponse): UserProfile {
  return {
    name: me.name,
    handle: me.publicUserId,
    bio: me.introduce ?? "",
    profileImage: me.profileImage || undefined,
    postCount: me.uploads,
    followerCount: me.followers,
    followingCount: me.following,
  };
}

// 게스트 사용자 여부 (서버 role 기준, 게스트도 이메일이 '{publicUserId}@guest.com'으로 채워져 있어서 이메일 유무로는 구분 불가)
export function isGuestUser(me?: UserResponse | null): boolean {
  return me?.role === "GUEST";
}