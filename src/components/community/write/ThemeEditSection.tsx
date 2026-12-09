// src/components/community/write/ThemeEditSection.tsx
import { useState } from "react";
import { isAxiosError } from "axios";
import { useNavigate } from "react-router-dom";
import defaultIcon from "@/assets/images/commonIcoTheme.png";
import Button from "@/components/common/Button";
import Card from "@/components/common/Card";
import QueryStatus from "@/components/common/QueryStatus";
import SectionTitle from "@/components/common/SectionTitle";
import ThemeSelectCard from "@/components/community/ThemeSelectedCard";
import type { ThemeBoardDetail } from "@/api/types";
import type { PostInfoValues } from "@/components/form/ThemePostForm";
import ThemePostForm from "@/components/form/ThemePostForm";
import useMe from "@/hooks/useMe";
import { useThemeBoard, useUpdateThemeBoard } from "@/hooks/useThemeBoards";
import { useTheme } from "@/hooks/useThemes";
import { formatDate } from "@/utils/format";

interface ThemeEditSectionProps {
  postId: number;
}

// 테마 게시글 수정 실패 원인별 안내 문구
function updateErrorMessage(error: unknown): string {
  const status = isAxiosError(error) ? error.response?.status : undefined;
  if (status === 403) return "내가 쓴 게시글만 수정할 수 있어요.";
  if (status === 404) return "게시글을 찾지 못했어요. 이미 삭제되었을 수 있어요.";
  return "게시글 수정에 실패했어요. 다시 시도해 주세요.";
}

// 테마 게시글 수정 영역 (게시글·테마를 불러온 뒤 폼을 기존 내용으로 채워서 보여줌)
export default function ThemeEditSection({ postId }: ThemeEditSectionProps) {
  const { data: me } = useMe();
  const { data: post, isLoading, isError } = useThemeBoard(postId);
  const themeQuery = useTheme(post?.themeComponentId);

  // 테마 이름까지 받아온 뒤 폼을 그림 (테마 조회가 실패해도 게시글 수정은 가능하게)
  if (!post || themeQuery.isLoading) {
    return <QueryStatus isLoading={isLoading || themeQuery.isLoading} isError={isError} />;
  }

  if (me?.userEmail !== post.userEmail) {
    return (
      <Card className="mt-6">
        <p className="text-sm text-slate-500">내가 쓴 게시글만 수정할 수 있어요.</p>
      </Card>
    );
  }

  return <ThemeEditForm post={post} themeName={themeQuery.data?.themeName ?? ""} />;
}

interface ThemeEditFormProps {
  post: ThemeBoardDetail;
  themeName: string;
}

// 테마 게시글 수정 폼 (연결된 테마는 바꿀 수 없고, 게시글 정보만 수정)
function ThemeEditForm({ post, themeName }: ThemeEditFormProps) {
  const navigate = useNavigate();
  const postId = post.postId;
  const updateBoard = useUpdateThemeBoard(postId);
  const [postInfo, setPostInfo] = useState<PostInfoValues>({
    themeName,
    author: post.userName,
    title: post.title,
    content: post.content,
  });

  const canSubmit = postInfo.title.trim() !== "" && !updateBoard.isPending;

  // 수정한 게시글 정보로 수정 요청 (태그는 보낸 목록으로 덮어쓰므로 기존 태그를 그대로 보냄)
  const handleSubmit = () => {
    updateBoard.mutate(
      {
        title: postInfo.title.trim(),
        content: postInfo.content.trim(),
        postTags: post.tags.map((tag) => ({ tagName: tag.tagName })),
        // 커뮤니티 게시글은 공개로 올리므로 수정 후에도 공개 유지
        publicFlag: true,
      },
      // 수정한 게시글 상세 페이지로 이동
      { onSuccess: () => navigate(`/community/${postId}`, { replace: true }) },
    );
  };

  return (
    <>
      <Card className="mt-6">
        <SectionTitle size="md">선택한 테마</SectionTitle>
        <p className="mt-1 text-sm text-slate-400">게시글에 연결된 테마는 바꿀 수 없어요.</p>
        <div className="mt-4 max-w-xs">
          <ThemeSelectCard
            title={themeName}
            date={formatDate(post.createdAt)}
            image={post.previewImageUrl[0] || defaultIcon}
            selected
          />
        </div>
      </Card>

      <div className="mt-6">
        <ThemePostForm values={postInfo} onChange={setPostInfo} />
      </div>

      <div className="mt-6 flex justify-end gap-2">
        <Button size="lg" rounded="lg" variant="outline" onClick={() => navigate(-1)} disabled={updateBoard.isPending}>
          취소
        </Button>
        <Button size="lg" rounded="lg" onClick={handleSubmit} disabled={!canSubmit}>
          {updateBoard.isPending ? "수정 중..." : "수정하기"}
        </Button>
      </div>
      {updateBoard.isError && (
        <p className="mt-3 text-right text-sm text-danger">{updateErrorMessage(updateBoard.error)}</p>
      )}
    </>
  );
}
