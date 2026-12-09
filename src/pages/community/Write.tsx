// src/pages/community/Write.tsx
import { useSearchParams } from "react-router-dom";
import PageContainer from "@/components/common/PageContainer";
import PageTitle from "@/components/common/PageTitle";
import SelectMenu from "@/components/common/SelectMenu";
import AssetWriteSection from "@/components/community/write/AssetWriteSection";
import ThemeEditSection from "@/components/community/write/ThemeEditSection";
import ThemeWriteSection from "@/components/community/write/ThemeWriteSection";

const WRITE_TYPES = ["테마", "에셋"] as const;
type WriteType = (typeof WRITE_TYPES)[number];

// 커뮤니티 글쓰기 페이지 (제목 옆 드롭다운으로 테마/에셋 글쓰기 전환, ?type=asset 이면 에셋, ?postId= 이면 테마 게시글 수정)
export default function Write() {
  const [searchParams, setSearchParams] = useSearchParams();
  const type: WriteType = searchParams.get("type") === "asset" ? "에셋" : "테마";
  // ?postId= 이면 기존 테마 게시글 수정 모드
  const editPostId = Number(searchParams.get("postId"));
  const isEditMode = Number.isInteger(editPostId) && editPostId > 0;

  // 글쓰기 종류를 바꾸면 쿼리를 새로 구성 (테마 미리 선택용 themeId는 테마 글쓰기에서만 의미가 있음)
  const handleTypeChange = (next: WriteType) => {
    setSearchParams(next === "에셋" ? { type: "asset" } : {}, { replace: true });
  };

  if (isEditMode) {
    return (
      <PageContainer>
        <PageTitle>글 수정</PageTitle>
        <ThemeEditSection key={editPostId} postId={editPostId} />
      </PageContainer>
    );
  }

  return (
    <PageContainer>
      <div className="flex items-center gap-4">
        <PageTitle>글쓰기</PageTitle>
        <SelectMenu
          value={type}
          options={WRITE_TYPES}
          onChange={handleTypeChange}
          variant="outline"
          menuClassName="left-0 w-32"
        />
      </div>

      {/* key로 종류가 바뀔 때 입력 중이던 상태를 초기화 */}
      {type === "에셋" ? <AssetWriteSection key="asset" /> : <ThemeWriteSection key="theme" />}
    </PageContainer>
  );
}
