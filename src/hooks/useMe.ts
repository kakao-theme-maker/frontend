// src/hooks/useMe.ts
import { useQuery } from "@tanstack/react-query";
import { getMe } from "@/api/users";
import { isGuestUser } from "@/utils/user";

// 현재 사용자 정보 조회 훅 (로그인 회원과 게스트 모두 반환, 회원만 필요하면 useMember 사용)
export default function useMe() {
  return useQuery({ queryKey: ["me"], queryFn: getMe, retry: false });
}

// 게스트가 아닌 로그인 회원만 반환하는 훅 (게스트는 data가 undefined)
export function useMember() {
  const query = useMe();
  const member = query.data && !isGuestUser(query.data) ? query.data : undefined;
  return { ...query, data: member };
}