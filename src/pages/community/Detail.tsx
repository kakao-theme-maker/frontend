// src/pages/community/Detail.tsx
import { useState } from "react";
import { isAxiosError } from "axios";
import { useNavigate, useParams } from "react-router-dom";
import { Heart, MessageSquare, Bookmark } from "lucide-react";
import defaultIcon from "@/assets/images/commonIcoTheme.png";
import Avatar from "@/components/common/Avatar";
import Button from "@/components/common/Button";
import Card from "@/components/common/Card";
import IconStat from "@/components/common/IconStat";
import Input from "@/components/common/Input";
import PageContainer from "@/components/common/PageContainer";
import PageTitle from "@/components/common/PageTitle";
import QueryStatus from "@/components/common/QueryStatus";
import CommentItem from "@/components/community/CommentItem";
import PostDeleted from "@/components/community/PostDeleted";
import ThemePostPreview from "@/components/community/ThemePostPreview";
import ThemeInfoCard from "@/components/community/ThemeInfoCard";
import { useToggleFollow } from "@/hooks/useFollows";
import useMe from "@/hooks/useMe";
import { useDeletePost } from "@/hooks/useMyPosts";
import useRequireLogin from "@/hooks/useRequireLogin";
import {
  useCreateComment, useDeleteComment, useThemeBoard, useThemeBoardComments,
  useToggleBookmark, useToggleCommentLike, useToggleLike, useUpdateComment,
} from "@/hooks/useThemeBoards";
import { useTheme } from "@/hooks/useThemes";
import { formatMonthDay } from "@/utils/format";

// 커뮤니티 게시글 상세 페이지
export default function Detail() {
  const { postId } = useParams();
  const id = Number(postId);
  const isInvalidId = Number.isNaN(id);

  const { data: post, isLoading, isError, error } = useThemeBoard(isInvalidId ? undefined : id);
  const deletePost = useDeletePost();
  const { data: theme } = useTheme(post?.themeComponentId);

  const { data: me } = useMe();
  const requireLogin = useRequireLogin();
  const navigate = useNavigate();
  const { data: comments = [] } = useThemeBoardComments(isInvalidId ? undefined : id);
  const toggleLike = useToggleLike(id);
  const toggleBookmark = useToggleBookmark(id);
  const createComment = useCreateComment(id);
  const deleteComment = useDeleteComment(id);
  const updateComment = useUpdateComment(id);
  const toggleCommentLike = useToggleCommentLike(id);
  const toggleFollow = useToggleFollow();

  const [comment, setComment] = useState("");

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

  // 내 게시글 삭제 확인 후 요청, 성공하면 삭제 완료 페이지로 이동
  const handleDeletePost = () => {
    if (!window.confirm("이 게시글을 삭제할까요? 삭제하면 되돌릴 수 없어요.")) return;
    deletePost.mutate(post.postId, {
      onSuccess: () => navigate("/community/deleted", { replace: true }),
      onError: () => window.alert("게시글 삭제에 실패했어요. 다시 시도해 주세요."),
    });
  };

  // 작성자 팔로우 또는 팔로우 해제 요청
  const handleToggleFollow = () => {
    toggleFollow.mutate({ publicUserId: post.authorPublicId, isFollowing: post.following });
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
        {theme && <ThemePostPreview theme={theme} />}

        <PageTitle>{post.title}</PageTitle>

        <div className="mt-6 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <Avatar size="lg" src={post.profileImage || undefined} alt={post.userName} />
            <div>
              <p className="font-bold">{post.userName}</p>
              <p className="text-sm text-slate-400">{formatMonthDay(post.createdAt)}</p>
            </div>
          </div>

          {isMyPost && (
            <div className="flex gap-2">
              <Button size="lg" rounded="full" variant="outline" onClick={() => navigate(`/community/write?postId=${post.postId}`)}>
                수정
              </Button>
              <Button size="lg" rounded="full" variant="outline" onClick={handleDeletePost} disabled={deletePost.isPending}>
                삭제
              </Button>
            </div>
          )}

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

        <p className="mt-6 whitespace-pre-line text-slate-700">{post.content}</p>

        {theme && (
          <div className="mt-6">
            <ThemeInfoCard
              title={theme.themeName}
              icon={theme.typeCodes.commonIcoTheme?.imageUrl || defaultIcon}
            />
          </div>
        )}

        <div className="mt-8 flex items-center justify-between border-y border-slate-200 py-4">
          <div className="flex items-center gap-4 text-slate-600">
            <button
              type="button"
              onClick={() => requireLogin(() => toggleLike.mutate(post.liked))}
              disabled={toggleLike.isPending}
              aria-label={post.liked ? "좋아요 취소" : "좋아요"}
              className={post.liked ? "text-primary" : "text-slate-600"}
            >
              <IconStat icon={Heart} size={20}>{post.prefers}</IconStat>
            </button>
            <IconStat icon={MessageSquare} size={20}>{post.comments}</IconStat>
          </div>

          <button
            type="button"
            onClick={() => requireLogin(() => toggleBookmark.mutate(post.bookmarked))}
            disabled={toggleBookmark.isPending}
            aria-label={post.bookmarked ? "북마크 취소" : "북마크"}
          >
            <IconStat
              icon={Bookmark}
              size={20}
              className={post.bookmarked ? "text-primary" : "text-slate-600"}
            />
          </button>
        </div>

        <div className="mt-4 flex items-center gap-3 rounded-2xl bg-primary-soft/50 px-5 py-3">
          <Input
            value={comment}
            onChange={(event) => setComment(event.target.value)}
            placeholder="댓글을 입력해주세요."
            variant="bare"
            className="flex-1"
          />
          <Button
            rounded="lg"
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