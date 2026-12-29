// src/pages/community/AssetDetail.tsx
import { useMemo, useState } from "react";
import { isAxiosError } from "axios";
import { useParams } from "react-router-dom";
import { Bookmark, Heart, MessageSquare } from "lucide-react";
import Avatar from "@/components/common/Avatar";
import Button from "@/components/common/Button";
import Card from "@/components/common/Card";
import IconStat from "@/components/common/IconStat";
import Input from "@/components/common/Input";
import PageContainer from "@/components/common/PageContainer";
import PostDeleted from "@/components/community/PostDeleted";
import PageTitle from "@/components/common/PageTitle";
import QueryStatus from "@/components/common/QueryStatus";
import AssetGroupCard from "@/components/community/asset/AssetGroupCard";
import CommentItem from "@/components/community/CommentItem";
import { ASSET_GROUPS } from "@/config/assetSlots";
import {
  useCreateDesignComment, useDeleteDesignComment, useDesignBoard, useDesignBoardComments,
  useDesignComponentImages, useToggleDesignBookmark, useToggleDesignCommentLike,
  useToggleDesignLike, useUpdateDesignComment,
} from "@/hooks/useDesignBoards";
import { useToggleFollow } from "@/hooks/useFollows";
import useMe from "@/hooks/useMe";
import useRequireLogin from "@/hooks/useRequireLogin";
import { downloadImages } from "@/utils/download";
import { formatMonthDay } from "@/utils/format";

// 에셋 게시글 상세 페이지
export default function AssetDetail() {
  const { postId } = useParams();
  const id = Number(postId);
  const isInvalidId = Number.isNaN(id);

  const { data: post, isLoading, isError, error } = useDesignBoard(isInvalidId ? undefined : id);
  const { data: me } = useMe();
  const requireLogin = useRequireLogin();
  const { data: comments = [] } = useDesignBoardComments(isInvalidId ? undefined : id);
  const toggleLike = useToggleDesignLike(id);
  const toggleBookmark = useToggleDesignBookmark(id);
  const createComment = useCreateDesignComment(id);
  const deleteComment = useDeleteDesignComment(id);
  const updateComment = useUpdateDesignComment(id);
  const toggleCommentLike = useToggleDesignCommentLike(id);
  const toggleFollow = useToggleFollow();

  const mappings = post?.designComponentMappings;
  const componentIds = useMemo(() => (mappings ?? []).map((mapping) => mapping.designComponentId), [mappings]);
  const { imageById, isLoading: isImagesLoading } = useDesignComponentImages(componentIds);

  const [comment, setComment] = useState("");

  // typeCode -> 이미지 URL (게시글에 연결된 에셋만)
  const imageByTypeCode = useMemo(() => {
    const result: Record<string, string> = {};
    for (const mapping of mappings ?? []) {
      const url = imageById[mapping.designComponentId];
      if (!url) continue;
      for (const typeCode of mapping.typeCodes) result[typeCode] = url;
    }
    return result;
  }, [mappings, imageById]);

  // 이미 삭제된(없는) 게시글 주소로 들어오면 삭제 안내를 보여줌
  if (!post && isAxiosError(error) && error.response?.status === 404) {
    return (
      <PageContainer>
        <PostDeleted />
      </PageContainer>
    );
  }

  if (!post) {
    return (
      <PageContainer>
        <QueryStatus isLoading={isLoading} isError={isError || isInvalidId} />
      </PageContainer>
    );
  }

  const isMyPost = me?.userEmail === post.userEmail;

  // 이미지가 하나라도 있는 묶음만 카드로 보여줌
  const visibleGroups = ASSET_GROUPS.filter((group) =>
    group.typeCodes.some((typeCode) => imageByTypeCode[typeCode]),
  );

  // 묶음에 속한 이미지를 typeCode 이름의 PNG로 저장
  const saveGroups = (groups: typeof ASSET_GROUPS) =>
    downloadImages(
      groups.flatMap((group) =>
        group.typeCodes
          .filter((typeCode) => imageByTypeCode[typeCode])
          .map((typeCode) => ({ url: imageByTypeCode[typeCode], filename: `${typeCode}.png` })),
      ),
    );

  // 작성자 팔로우 또는 팔로우 해제 요청
  const handleToggleFollow = () => {
    toggleFollow.mutate(
      { publicUserId: post.authorPublicId, isFollowing: post.following },
      {
        onError: () =>
          window.alert(`${post.following ? "팔로우 해제" : "팔로우"}에 실패했어요. 다시 시도해 주세요.`),
      },
    );
  };

  // 댓글 등록 후 입력창 비우기
  const handleSubmitComment = () => {
    const content = comment.trim();
    if (content === "") return;
    requireLogin(() => createComment.mutate(content, { onSuccess: () => setComment("") }));
  };

  return (
    <PageContainer>
      <Card>
        <PageTitle>{post.title}</PageTitle>

        <div className="mt-6 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <Avatar size="lg" src={post.profileImage || undefined} alt={post.userName} />
            <div>
              <p className="font-bold">{post.userName}</p>
              <p className="text-sm text-slate-400">{formatMonthDay(post.createdAt)}</p>
            </div>
          </div>

          {!isMyPost && (
            <Button
              size="lg"
              rounded="full"
              onClick={() => requireLogin(handleToggleFollow)}
              disabled={toggleFollow.isPending}
            >
              {post.following ? "팔로잉" : "팔로우"}
            </Button>
          )}
        </div>

        <p className="mt-6 whitespace-pre-line px-1 text-slate-700">{post.content}</p>

        <div className="mt-6 border-t border-slate-100 pt-6">
          <div className="flex items-center justify-between">
            <h2 className="font-bold">
              이 게시글의 에셋 <span className="text-primary">{visibleGroups.length}</span>
            </h2>
            {visibleGroups.length > 0 && (
              <button
                type="button"
                onClick={() => saveGroups(visibleGroups)}
                className="text-sm font-semibold text-primary hover:underline"
              >
                모두 저장
              </button>
            )}
          </div>

          <QueryStatus
            isLoading={isImagesLoading}
            isError={false}
            isEmpty={visibleGroups.length === 0}
            emptyMessage="표시할 에셋이 없어요."
          />
          <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-6">
            {visibleGroups.map((group) => (
              <AssetGroupCard
                key={group.key}
                group={group}
                images={imageByTypeCode}
                onSave={() => saveGroups([group])}
              />
            ))}
          </div>
        </div>

        <div className="mt-6 flex items-center justify-between">
          <div className="flex items-center gap-4 text-slate-500">
            <button
              type="button"
              onClick={() => requireLogin(() => toggleLike.mutate(post.liked))}
              disabled={toggleLike.isPending}
              aria-label={post.liked ? "좋아요 취소" : "좋아요"}
              aria-pressed={post.liked}
              className={post.liked ? "text-primary" : "text-slate-500"}
            >
              <IconStat icon={Heart} size={22} className={post.liked ? "[&>svg]:fill-current" : ""}>
                {post.prefers}
              </IconStat>
            </button>
            <IconStat icon={MessageSquare} size={22}>{post.comments}</IconStat>
          </div>

          <button
            type="button"
            onClick={() => requireLogin(() => toggleBookmark.mutate(post.bookmarked))}
            disabled={toggleBookmark.isPending}
            aria-label={post.bookmarked ? "북마크 취소" : "북마크"}
            aria-pressed={post.bookmarked}
          >
            <IconStat
              icon={Bookmark}
              size={22}
              className={post.bookmarked ? "text-primary [&>svg]:fill-current" : "text-slate-500"}
            />
          </button>
        </div>

        <div className="mt-4 flex items-center gap-3 rounded-2xl bg-slate-50 px-5 py-3">
          <Input
            value={comment}
            onChange={(event) => setComment(event.target.value)}
            onKeyDown={(event) => event.key === "Enter" && !event.nativeEvent.isComposing && handleSubmitComment()}
            placeholder="댓글을 입력해주세요."
            variant="bare"
            className="flex-1"
          />
          <Button
            rounded="lg"
            size="lg"
            onClick={handleSubmitComment}
            disabled={createComment.isPending || comment.trim() === ""}
            className="shrink-0"
          >
            등록
          </Button>
        </div>

        <div className="mt-2 divide-y divide-slate-100">
          {comments.map((commentItem) => (
            <CommentItem
              key={commentItem.commentId}
              name={commentItem.userName}
              date={formatMonthDay(commentItem.createdAt)}
              content={commentItem.content}
              profileImage={commentItem.profileImageUrl || undefined}
              isOwner={me?.userEmail === commentItem.userEmail}
              likeCount={commentItem.likeCount}
              liked={commentItem.isLiked}
              onToggleLike={() =>
                requireLogin(() => toggleCommentLike.mutate({ commentId: commentItem.commentId, liked: commentItem.isLiked }))
              }
              onEdit={(content) => updateComment.mutate({ commentId: commentItem.commentId, content })}
              onDelete={() => deleteComment.mutate(commentItem.commentId)}
            />
          ))}
        </div>
      </Card>
    </PageContainer>
  );
}
