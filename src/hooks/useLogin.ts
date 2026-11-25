// src/hooks/useLogin.ts
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { useLocation, useNavigate } from "react-router-dom";
import { signInLocal } from "@/api/auth";

// 로그인 후 돌아갈 경로 (가드/로그인 링크가 location.state.from에 담아 둠, 없거나 /login이면 홈)
export function useRedirectPath() {
  const location = useLocation();
  const from = (location.state as { from?: string } | null)?.from;
  return from && from !== "/login" ? from : "/";
}

// 이메일/비밀번호 로그인 훅 (성공 시 내 정보 캐시를 갱신하고 원래 가려던 경로로 이동)
export default function useLogin() {
  const queryClient = useQueryClient();
  const navigate = useNavigate();
  const redirectPath = useRedirectPath();

  return useMutation({
    mutationFn: signInLocal,
    // 게스트였다면 회원으로 바뀐 내 정보를 다시 받아옴
    onSuccess: async () => {
      await queryClient.invalidateQueries({ queryKey: ["me"] });
      navigate(redirectPath, { replace: true });
    },
  });
}
