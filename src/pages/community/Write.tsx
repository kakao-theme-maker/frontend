// src/pages/community/Write.tsx
import { useState } from "react";
import { useNavigate, useSearchParams } from "react-router-dom";
import defaultIcon from "@/assets/images/commonIcoTheme.png";
import Button from "@/components/common/Button";
import Card from "@/components/common/Card";
import PageContainer from "@/components/common/PageContainer";
import PageTitle from "@/components/common/PageTitle";
import Pagination from "@/components/common/Pagination";
import QueryStatus from "@/components/common/QueryStatus";
import SearchField from "@/components/common/SearchField";
import SectionTitle from "@/components/common/SectionTitle";
import SelectMenu from "@/components/common/SelectMenu";
import ThemeGrid from "@/components/common/ThemeGrid";
import ThemeSelectCard from "@/components/community/ThemeSelectedCard";
import type { PostInfoValues } from "@/components/form/ThemePostForm";
import ThemePostForm from "@/components/form/ThemePostForm";
import { THEME_SORT_OPTIONS } from "@/config/community";
import { useCreateThemeBoard } from "@/hooks/useThemeBoards";
import { useMyThemes } from "@/hooks/useThemes";
import { formatDate } from "@/utils/format";
import { paginate } from "@/utils/paginate";

const PAGE_SIZE = 5;

const INITIAL_POST_INFO: PostInfoValues = {
  themeName: "",
  author: "",
  title: "",
  content: "",
};

// 커뮤니티 글쓰기 페이지
export default function Write() {
  const navigate = useNavigate();
  const [sort, setSort] = useState<(typeof THEME_SORT_OPTIONS)[number]>(THEME_SORT_OPTIONS[0]);
  const [keyword, setKeyword] = useState("");
  // 다운로드 완료 화면에서 넘어오면 해당 테마를 미리 선택 (?themeId=)
  const [searchParams] = useSearchParams();
  const presetThemeId = Number(searchParams.get("themeId"));
  const [selectedThemeId, setSelectedThemeId] = useState<number | null>(
    Number.isInteger(presetThemeId) && presetThemeId > 0 ? presetThemeId : null,
  );
  const [page, setPage] = useState(1);
  const [postInfo, setPostInfo] = useState<PostInfoValues>(INITIAL_POST_INFO);

  const myThemes = useMyThemes();
  const createBoard = useCreateThemeBoard();

  const matchedThemes = (myThemes.data ?? []).filter((theme) =>
    theme.themeName.includes(keyword.trim()),
  );
  const sortedThemes = sort === THEME_SORT_OPTIONS[0] ? matchedThemes : [...matchedThemes].reverse();
  const { pageItems: pageThemes, currentPage, totalPages } = paginate(sortedThemes, page, PAGE_SIZE);
  const canSubmit =
    selectedThemeId !== null &&
    postInfo.title.trim() !== "" &&
    !createBoard.isPending;

  // 검색어를 바꾸고 첫 페이지로 이동
  const handleKeywordChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setKeyword(e.target.value);
    setPage(1);
  };

  // 선택한 테마와 게시글 정보로 글 올리기 요청
  const handleSubmit = () => {
    if (selectedThemeId === null) return;
    createBoard.mutate(
      {
        title: postInfo.title.trim(),
        content: postInfo.content.trim(),
        themeComponentId: selectedThemeId,
        // 보내지 않으면 서버가 비공개(false)로 저장하므로 커뮤니티에는 공개로 올림
        publicFlag: true,
      },
      // 작성한 게시글 상세 페이지로 이동
      { onSuccess: (post) => navigate(`/community/${post.postId}`) },
    );
  };

  return (
    <PageContainer>
      <PageTitle>글쓰기</PageTitle>

      <Card className="mt-6">
        <SectionTitle size="md">테마 선택</SectionTitle>

        <div className="mt-4 flex items-center gap-3">
          <SearchField
            value={keyword}
            onChange={handleKeywordChange}
            placeholder="테마 검색"
            className="flex-1"
          />
          <SelectMenu
            value={sort}
            options={THEME_SORT_OPTIONS}
            onChange={(option) => {
              setSort(option);
              setPage(1);
            }}
            variant="neutral"
            menuClassName="right-0 w-32"
            className="shrink-0"
          />
        </div>

        <QueryStatus
          isLoading={myThemes.isLoading}
          isError={myThemes.isError}
          isEmpty={pageThemes.length === 0}
          emptyMessage="불러올 테마가 없어요."
        />
        <ThemeGrid columns="select" className="mt-6">
          {pageThemes.map((theme) => (
            <ThemeSelectCard
              key={theme.themeComponentId}
              title={theme.themeName}
              date={formatDate(theme.createdAt)}
              image={theme.previewImageUrl || defaultIcon}
              selected={selectedThemeId === theme.themeComponentId}
              onSelect={() => setSelectedThemeId(theme.themeComponentId)}
            />
          ))}
        </ThemeGrid>

        <div className="mt-6">
          <Pagination page={currentPage} totalPages={totalPages} onChange={setPage} />
        </div>
      </Card>

      <div className="mt-6">
        <ThemePostForm values={postInfo} onChange={setPostInfo} />
      </div>

      <div className="mt-6 flex justify-end">
        <Button size="lg" rounded="lg" onClick={handleSubmit} disabled={!canSubmit}>
          {createBoard.isPending ? "올리는 중..." : "글 올리기"}
        </Button>
      </div>
      {createBoard.isError && (
        <p className="mt-3 text-right text-sm text-danger">
          글 올리기에 실패했어요. 다시 시도해 주세요.
        </p>
      )}
    </PageContainer>
  );
}