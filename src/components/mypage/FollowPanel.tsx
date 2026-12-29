// src/components/mypage/FollowPanel.tsx
import { useState } from "react";
import Button from "@/components/common/Button";
import Card from "@/components/common/Card";
import QueryStatus from "@/components/common/QueryStatus";
import SearchField from "@/components/common/SearchField";
import FollowUserRow from "@/components/mypage/FollowUserRow";
import useDebouncedValue from "@/hooks/useDebouncedValue";
import { useFollowList, useIsTogglingFollow } from "@/hooks/useFollows";
import type { FollowListType } from "@/types/user";

interface FollowPanelProps {
  type: FollowListType;
  publicUserId: string;
}

const LABELS = {
  followers: { title: "팔로워 목록", search: "팔로워를 검색하세요", empty: "아직 팔로워가 없어요." },
  following: { title: "팔로잉 목록", search: "팔로잉을 검색하세요", empty: "아직 팔로우한 사람이 없어요." },
} as const;

// 팔로워/팔로잉 목록 패널 컴포넌트 (이름 검색, 더 불러오기)
export default function FollowPanel({ type, publicUserId }: FollowPanelProps) {
  const [keyword, setKeyword] = useState("");
  const debouncedKeyword = useDebouncedValue(keyword.trim());
  const query = useFollowList(type, publicUserId, debouncedKeyword);
  const isToggling = useIsTogglingFollow();
  const loadedUsers = query.data?.pages.flatMap((page) => page.content) ?? [];
  // 더 불러오는 사이 새 팔로우가 생기면 목록이 밀려 같은 사람이 다음 페이지에 또 오므로 중복 제거
  const users = [...new Map(loadedUsers.map((user) => [user.publicUserId, user])).values()];
  const labels = LABELS[type];

  // 다음 페이지 요청 (팔로잉을 해제했으면 서버 목록이 당겨져 건너뛰는 사람이 생기므로 먼저 새로 조회)
  const handleLoadMore = async () => {
    if (type === "following" && users.some((user) => !user.isFollowing)) {
      const { isError } = await query.refetch();
      if (isError) return;
    }
    query.fetchNextPage();
  };

  return (
    <Card className="border border-muted lg:px-15">
      <section aria-label={labels.title}>
        <SearchField
          value={keyword}
          onChange={(event) => setKeyword(event.target.value)}
          placeholder={labels.search}
          aria-label={labels.search}
        />

        {users.length > 0 && (
          <ul className="mt-6 flex flex-col gap-4">
            {users.map((user) => (
              <FollowUserRow key={user.publicUserId} user={user} disabled={query.isFetching} />
            ))}
          </ul>
        )}

        <QueryStatus
          isLoading={query.isLoading}
          isError={query.isError}
          isEmpty={users.length === 0}
          emptyMessage={debouncedKeyword ? "검색 결과가 없어요." : labels.empty}
        />

        {query.hasNextPage && (
          <div className="flex justify-center pt-8">
            <Button
              type="button"
              variant="outline"
              size="lg"
              onClick={handleLoadMore}
              disabled={query.isFetching || isToggling}
            >
              {query.isFetching ? "불러오는 중..." : "더 불러오기"}
            </Button>
          </div>
        )}
      </section>
    </Card>
  );
}
