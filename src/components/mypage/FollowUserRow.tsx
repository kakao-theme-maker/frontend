// src/components/mypage/FollowUserRow.tsx
import type { FollowUser } from "@/api/types";
import Avatar from "@/components/common/Avatar";
import { useToggleFollow } from "@/hooks/useFollows";

interface FollowUserRowProps {
  user: FollowUser;
  disabled: boolean;
}

const VARIANT_STYLES = {
  follow: "bg-primary text-white hover:bg-primary-dark",
  following: "bg-primary-soft text-muted hover:bg-primary-soft-hover",
} as const;

// 팔로워/팔로잉 목록의 사용자 한 명(프로필, 이름, 팔로우 버튼)을 보여주는 컴포넌트
export default function FollowUserRow({ user, disabled }: FollowUserRowProps) {
  const toggleFollow = useToggleFollow();
  const { publicUserId, isFollowing } = user;
  const name = user.name ?? "이름 없음";

  // 팔로우 또는 팔로우 해제 요청
  const handleToggle = () => {
    toggleFollow.mutate(
      { publicUserId, isFollowing },
      {
        onError: () =>
          window.alert(`${isFollowing ? "팔로우 해제" : "팔로우"}에 실패했어요. 다시 시도해 주세요.`),
      },
    );
  };

  return (
    <li className="flex items-center justify-between gap-4">
      <div className="flex min-w-0 items-center gap-3">
        <Avatar src={user.profileImage ?? undefined} size="lg" />
        <span className="truncate text-base font-bold text-slate-600 sm:text-lg">{name}</span>
      </div>

      <button
        type="button"
        onClick={handleToggle}
        disabled={disabled || toggleFollow.isPending}
        aria-label={isFollowing ? `${name} 팔로우 해제` : `${name} 팔로우`}
        className={`min-w-24 shrink-0 rounded-xl px-5 py-2.5 text-sm font-bold transition-colors
          focus-visible:ring-2 focus-visible:ring-primary disabled:pointer-events-none disabled:opacity-50
          sm:min-w-28 sm:text-base
          ${VARIANT_STYLES[isFollowing ? "following" : "follow"]}`}
      >
        {isFollowing ? "팔로잉" : "팔로우"}
      </button>
    </li>
  );
}
