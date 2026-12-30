// src/components/mypage/ProfileSummary.tsx
import Avatar from "@/components/common/Avatar";
import type { FollowListType, UserProfile } from "@/types/user";

interface ProfileSummaryProps {
  user: UserProfile;
  openList: FollowListType | null;
  onToggleList: (type: FollowListType) => void;
  disabled?: boolean;
}

interface Stat {
  label: string;
  value: number;
  listType?: FollowListType;
}

const STAT_CLASS = "flex flex-col items-center gap-1";

// 프로필 요약(이름, 소개, 게시물/팔로워/팔로잉) 컴포넌트 (팔로워/팔로잉을 누르면 목록 열기/닫기)
export default function ProfileSummary({ user, openList, onToggleList, disabled = false }: ProfileSummaryProps) {
  const stats: Stat[] = [
    { label: "게시물", value: user.postCount },
    { label: "팔로워", value: user.followerCount, listType: "followers" },
    { label: "팔로잉", value: user.followingCount, listType: "following" },
  ];

  return (
    <>
      <div className="flex flex-col items-start gap-4">
        <Avatar src={user.profileImage} alt={`${user.name} 프로필 이미지`} size="xl" />

        <div>
          <h2 className="text-lg font-bold text-slate-600 sm:text-xl lg:text-2xl">{user.name}</h2>
          <p className="text-sm text-slate-600 sm:text-base">@{user.handle}</p>
        </div>

        {user.bio && <p className="break-words text-sm sm:text-base">{user.bio}</p>}
      </div>

      <ul className="mt-8 flex justify-center gap-8 border-t border-primary-soft pt-8 sm:gap-12">
        {stats.map(({ label, value, listType }) => {
          const content = (
            <>
              <span className="text-lg font-bold sm:text-xl">{value.toLocaleString("ko-KR")}</span>
              <span className="text-sm">{label}</span>
            </>
          );

          return (
            <li key={label}>
              {listType ? (
                <button
                  type="button"
                  onClick={() => onToggleList(listType)}
                  disabled={disabled}
                  aria-expanded={openList === listType}
                  className={`${STAT_CLASS} rounded-lg transition-colors enabled:hover:text-primary
                    ${openList === listType ? "text-primary" : ""}`}
                >
                  {content}
                </button>
              ) : (
                <div className={STAT_CLASS}>{content}</div>
              )}
            </li>
          );
        })}
      </ul>
    </>
  );
}
