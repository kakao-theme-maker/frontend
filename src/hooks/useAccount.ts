// src/hooks/useAccount.ts
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { useNavigate } from "react-router-dom";
import { createGuestToken, signOut } from "@/api/auth";
import type { UserProfileUpdateRequest } from "@/api/types";
import { changePassword, updateUserProfile, updateUserProfileImage } from "@/api/users";

// 로그아웃 훅 (성공 시 게스트로 전환하고 캐시를 비운 뒤 홈으로 이동)
export function useLogout() {
  const queryClient = useQueryClient();
  const navigate = useNavigate();

  return useMutation({
    mutationFn: signOut,
    // 게스트 토큰을 먼저 발급받은 뒤 캐시를 비우고 홈으로 이동
    // (순서가 반대면 캐시를 비우는 순간 /api/users/me가 쿠키 없이 재요청되어 401이 캐시에 남고, 게스트로 인식되지 않음)
    onSuccess: async () => {
      try {
        await createGuestToken(); // 로그아웃 → 게스트 전환
      } catch {
        // 발급 실패해도 로그아웃 자체는 유지 (테마 제작 진입 시 가드가 재시도)
      }
      queryClient.clear();
      navigate("/");
    },
  });
}

// 프로필(이름/한줄소개) 수정 훅 (바뀐 값만 보냄)
export function useUpdateProfile() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (body: UserProfileUpdateRequest) => updateUserProfile(body),
    // 내 정보 캐시 갱신
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ["me"] }),
  });
}

// 프로필 이미지 수정 훅
export function useUpdateProfileImage() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (file: File) => updateUserProfileImage(file),
    // 내 정보 캐시 갱신
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ["me"] }),
  });
}

// 비밀번호 변경 훅
export function useChangePassword() {
  return useMutation({ mutationFn: changePassword });
}