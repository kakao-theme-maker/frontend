// src/types/user.ts
export interface UserProfile {
  name: string;
  handle: string;
  bio: string;
  profileImage?: string;
  postCount: number;
  followerCount: number;
  followingCount: number;
}

// 마이페이지에서 여는 팔로우 목록 종류
export type FollowListType = "followers" | "following";

export interface ProfileFormValues {
  name: string;
  bio: string;
}
