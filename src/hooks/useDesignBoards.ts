// src/hooks/useDesignBoards.ts
import { useInfiniteQuery, useMutation, useQueries, useQuery, useQueryClient } from "@tanstack/react-query";
import { createDesignComponent, deleteDesignComponent, getDesignComponent } from "@/api/designComponents";
import { createDesignBoard, getDesignBoard, getDesignBoards } from "@/api/designBoards";
import {
  bookmarkPost, createPostComment, deletePostComment, getPostComments, likeComment, preferPost,
  unbookmarkPost, unlikeComment, unpreferPost, updatePostComment,
} from "@/api/posts";
import type { BoardSortType, DesignComponentMapping } from "@/api/types";
import type { AssetSlots } from "@/types/asset";

const detailKey = (postId: number) => ["design-boards", "detail", postId] as const;
const commentsKey = (postId: number) => ["design-boards", "comments", postId] as const;

const COMMENT_PAGE_SIZE = 100;
const LIST_PAGE_SIZE = 18;

// 에셋 게시글 목록(검색어, 이미지 종류, 더 불러오기) 조회 훅 (enabled가 true일 때만 요청)
export function useDesignBoardList(
  keyword: string,
  typeCode?: string,
  sortType?: BoardSortType,
  enabled = true,
) {
  return useInfiniteQuery({
    queryKey: ["design-boards", "list", keyword, typeCode, sortType],
    // 페이지 단위로 에셋 게시글 목록 요청
    queryFn: ({ pageParam }) =>
      getDesignBoards({ keyword: keyword || undefined, typeCode, page: pageParam, size: LIST_PAGE_SIZE, sortType }),
    initialPageParam: 0,
    // 마지막 페이지가 가득 찼으면 다음 페이지 번호 반환
    getNextPageParam: (lastPage, allPages) =>
      lastPage.length === LIST_PAGE_SIZE ? allPages.length : undefined,
    enabled,
  });
}

// 에셋 게시글 상세 조회 훅
export function useDesignBoard(postId?: number) {
  return useQuery({
    queryKey: postId === undefined ? ["design-boards", "detail"] : detailKey(postId),
    queryFn: () => getDesignBoard(postId as number),
    enabled: postId !== undefined,
  });
}

// 채워진 칸을 에셋 ID별 typeCode 목록으로 묶음 (같은 이미지를 여러 칸에 쓰면 한 에셋에 typeCode가 여러 개)
function toMappings(slots: AssetSlots, idByFile: Map<File, number>): DesignComponentMapping[] {
  const byId = new Map<number, string[]>();
  for (const [typeCode, slot] of Object.entries(slots)) {
    const id = slot.file ? idByFile.get(slot.file) : slot.designComponentId;
    if (id === undefined) continue;
    byId.set(id, [...(byId.get(id) ?? []), typeCode]);
  }
  return [...byId].map(([designComponentId, typeCodes]) => ({ designComponentId, typeCodes }));
}

interface CreateAssetPostInput {
  title: string;
  content: string;
  slots: AssetSlots;
}

// 에셋 게시글 작성 훅: 새 PNG를 디자인 컴포넌트로 업로드한 뒤, 에셋 ID와 typeCode를 묶어 게시글을 만듦
export function useCreateDesignBoard() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async ({ title, content, slots }: CreateAssetPostInput) => {
      // 같은 파일을 여러 칸에 복사해 쓴 경우 한 번만 업로드
      const files: File[] = [];
      for (const slot of Object.values(slots)) {
        if (slot.file && !files.includes(slot.file)) files.push(slot.file);
      }
      const idByFile = new Map<File, number>();
      const uploadedIds: number[] = [];

      try {
        // 커뮤니티에 공개되는 에셋이므로 공개로 업로드
        for (const file of files) {
          const component = await createDesignComponent(file, true);
          idByFile.set(file, component.designComponentId);
          uploadedIds.push(component.designComponentId);
        }

        return await createDesignBoard({
          title,
          content,
          designComponentMappings: toMappings(slots, idByFile),
          publicFlag: true,
        });
      } catch (error) {
        // 게시글 생성에 실패하면 방금 올린 이미지가 남지 않도록 정리
        await Promise.allSettled(uploadedIds.map(deleteDesignComponent));
        throw error;
      }
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["design-boards"] });
      queryClient.invalidateQueries({ queryKey: ["design-components"] });
      queryClient.invalidateQueries({ queryKey: ["posts"] });
      queryClient.invalidateQueries({ queryKey: ["me"] });
    },
  });
}

// 좋아요 토글 훅 (인자: 현재 좋아요 여부)
export function useToggleDesignLike(postId: number) {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (liked: boolean) => (liked ? unpreferPost(postId) : preferPost(postId)),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: detailKey(postId) });
      queryClient.invalidateQueries({ queryKey: ["posts"] });
    },
  });
}

// 북마크 토글 훅 (인자: 현재 북마크 여부)
export function useToggleDesignBookmark(postId: number) {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (bookmarked: boolean) =>
      bookmarked ? unbookmarkPost(postId) : bookmarkPost(postId),
    onSuccess: () => queryClient.invalidateQueries({ queryKey: detailKey(postId) }),
  });
}

// 댓글 목록 조회 훅
export function useDesignBoardComments(postId?: number) {
  return useQuery({
    queryKey: postId === undefined ? ["design-boards", "comments"] : commentsKey(postId),
    queryFn: () => getPostComments(postId as number, { size: COMMENT_PAGE_SIZE }),
    enabled: postId !== undefined,
  });
}

// 댓글 작성 훅
export function useCreateDesignComment(postId: number) {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (content: string) => createPostComment(postId, { content }),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: commentsKey(postId) });
      queryClient.invalidateQueries({ queryKey: detailKey(postId) });
    },
  });
}

// 댓글 삭제 훅
export function useDeleteDesignComment(postId: number) {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (commentId: number) => deletePostComment(commentId),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: commentsKey(postId) });
      queryClient.invalidateQueries({ queryKey: detailKey(postId) });
    },
  });
}

// 댓글 수정 훅
export function useUpdateDesignComment(postId: number) {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({ commentId, content }: { commentId: number; content: string }) =>
      updatePostComment(commentId, content),
    onSuccess: () => queryClient.invalidateQueries({ queryKey: commentsKey(postId) }),
  });
}

// 댓글 좋아요 토글 훅 (인자: 댓글 ID, 현재 좋아요 여부)
export function useToggleDesignCommentLike(postId: number) {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({ commentId, liked }: { commentId: number; liked: boolean }) =>
      liked ? unlikeComment(commentId) : likeComment(commentId),
    onSuccess: () => queryClient.invalidateQueries({ queryKey: commentsKey(postId) }),
  });
}

// 게시글에 연결된 에셋 ID들의 이미지 URL 조회 훅 (게시글 상세 응답에는 이미지 URL이 없어 에셋별로 조회)
export function useDesignComponentImages(ids: number[]) {
  const results = useQueries({
    queries: ids.map((id) => ({
      queryKey: ["design-components", "detail", id],
      queryFn: () => getDesignComponent(id),
      staleTime: 5 * 60 * 1000,
    })),
  });

  const imageById: Record<number, string> = {};
  results.forEach((result, index) => {
    if (result.data) imageById[ids[index]] = result.data.imageUrl;
  });
  return { imageById, isLoading: results.some((result) => result.isLoading) };
}
