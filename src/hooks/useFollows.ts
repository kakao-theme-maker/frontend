// src/hooks/useFollows.ts
import { useInfiniteQuery, useIsMutating, useMutation, useQueryClient } from "@tanstack/react-query";
import type { InfiniteData } from "@tanstack/react-query";
import type { FollowUser, PageResponse } from "@/api/types";
import { followUser, getFollowers, getFollowing, unfollowUser } from "@/api/users";
import type { FollowListType } from "@/types/user";

const PAGE_SIZE = 20;
const TOGGLE_FOLLOW_KEY = ["follows", "toggle"];

// 팔로워/팔로잉 목록(이름 검색, 더 불러오기) 조회 훅
export function useFollowList(type: FollowListType, publicUserId: string, keyword: string) {
  return useInfiniteQuery({
    queryKey: ["follows", type, publicUserId, keyword],
    // 페이지 단위로 목록 요청
    queryFn: ({ pageParam }) => {
      const getList = type === "followers" ? getFollowers : getFollowing;
      return getList(publicUserId, { keyword: keyword || undefined, page: pageParam, size: PAGE_SIZE });
    },
    initialPageParam: 0,
    // 마지막 페이지가 아니면 다음 페이지 번호 반환
    getNextPageParam: (lastPage) => (lastPage.last ? undefined : lastPage.number + 1),
    // 목록을 다시 열면 해제한 사용자가 빠진 첫 페이지부터 새로 조회
    gcTime: 0,
  });
}

// 팔로우 토글 훅 (인자: 상대의 공개 ID, 현재 내가 팔로우 중인지)
export function useToggleFollow() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationKey: TOGGLE_FOLLOW_KEY,
    mutationFn: ({ publicUserId, isFollowing }: Pick<FollowUser, "publicUserId" | "isFollowing">) =>
      isFollowing ? unfollowUser(publicUserId) : followUser(publicUserId),
    // 목록은 다시 조회하지 않고 버튼 상태만 바꿔 해제한 사용자의 행을 남기고, 내 정보(팔로잉 수)와 게시글 상세는 갱신
    onSuccess: async (_, { publicUserId, isFollowing }) => {
      // 요청 중에 검색어나 목록을 바꿔 조회가 시작된 목록은 이전 팔로우 상태를 받아올 수 있어 다시 조회
      const loadingLists = queryClient.getQueryCache().findAll({ queryKey: ["follows"], fetchStatus: "fetching" });
      queryClient.setQueriesData<InfiniteData<PageResponse<FollowUser>>>({ queryKey: ["follows"] }, (data) =>
        data && {
          ...data,
          pages: data.pages.map((page) => ({
            ...page,
            content: page.content.map((user) =>
              user.publicUserId === publicUserId ? { ...user, isFollowing: !isFollowing } : user,
            ),
          })),
        },
      );
      queryClient.invalidateQueries({ queryKey: ["me"] });
      if (loadingLists.length > 0) {
        // 첫 조회는 invalidateQueries만으로 다시 시작되지 않으므로 먼저 취소
        await queryClient.cancelQueries({ predicate: (query) => loadingLists.includes(query) });
        queryClient.invalidateQueries({ predicate: (query) => loadingLists.includes(query) });
      }
      // 보고 있는 게시글 상세가 갱신될 때까지 처리 중 상태를 유지해 이전 상태로 다시 누르는 것을 막음
      await Promise.all([
        queryClient.invalidateQueries({ queryKey: ["theme-boards", "detail"] }),
        queryClient.invalidateQueries({ queryKey: ["design-boards", "detail"] }),
      ]);
    },
    // 요청 중에 검색 등으로 버튼이 사라져도 실패를 알리도록 mutate가 아닌 훅에서 처리
    onError: (_, { isFollowing }) =>
      window.alert(`${isFollowing ? "팔로우 해제" : "팔로우"}에 실패했어요. 다시 시도해 주세요.`),
  });
}

// 처리 중인 팔로우 요청이 있는지 반환하는 훅
export function useIsTogglingFollow() {
  return useIsMutating({ mutationKey: TOGGLE_FOLLOW_KEY }) > 0;
}
