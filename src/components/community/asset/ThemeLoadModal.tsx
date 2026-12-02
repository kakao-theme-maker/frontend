// src/components/community/asset/ThemeLoadModal.tsx
import { useState } from "react";
import defaultIcon from "@/assets/images/commonIcoTheme.png";
import Button from "@/components/common/Button";
import Pagination from "@/components/common/Pagination";
import QueryStatus from "@/components/common/QueryStatus";
import SearchField from "@/components/common/SearchField";
import SectionTitle from "@/components/common/SectionTitle";
import SelectMenu from "@/components/common/SelectMenu";
import ThemeGrid from "@/components/common/ThemeGrid";
import ThemeSelectCard from "@/components/community/ThemeSelectedCard";
import { THEME_SORT_OPTIONS } from "@/config/community";
import { useMyThemes } from "@/hooks/useThemes";
import { formatDate } from "@/utils/format";
import { paginate } from "@/utils/paginate";

const PAGE_SIZE = 5;

interface ThemeLoadModalProps {
  open: boolean;
  isLoading?: boolean;
  onClose: () => void;
  // 선택 완료 (선택한 테마 ID)
  onConfirm: (themeId: number) => void;
}

// 내 테마 목록에서 에셋을 불러올 테마를 고르는 모달
export default function ThemeLoadModal({ open, isLoading = false, onClose, onConfirm }: ThemeLoadModalProps) {
  const [sort, setSort] = useState<(typeof THEME_SORT_OPTIONS)[number]>(THEME_SORT_OPTIONS[0]);
  const [keyword, setKeyword] = useState("");
  const [page, setPage] = useState(1);
  const [selectedId, setSelectedId] = useState<number | null>(null);

  const myThemes = useMyThemes();

  if (!open) return null;

  const matched = (myThemes.data ?? []).filter((theme) => theme.themeName.includes(keyword.trim()));
  const sorted = sort === THEME_SORT_OPTIONS[0] ? matched : [...matched].reverse();
  const { pageItems, currentPage, totalPages } = paginate(sorted, page, PAGE_SIZE);

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4" role="dialog" aria-modal="true" aria-label="테마 선택">
      <div onClick={onClose} className="absolute inset-0 bg-black/40" />

      <div className="relative max-h-[90vh] w-full max-w-5xl overflow-y-auto rounded-3xl border border-primary-soft bg-white p-6 shadow-xl sm:p-8">
        <SectionTitle size="md">테마 선택</SectionTitle>

        <div className="mt-4 flex items-center gap-3">
          <SearchField
            value={keyword}
            onChange={(event) => {
              setKeyword(event.target.value);
              setPage(1);
            }}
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
          isEmpty={pageItems.length === 0}
          emptyMessage="불러올 테마가 없어요."
        />
        <ThemeGrid columns="select" className="mt-6">
          {pageItems.map((theme) => (
            <ThemeSelectCard
              key={theme.themeComponentId}
              title={theme.themeName}
              date={formatDate(theme.createdAt)}
              image={theme.previewImageUrl || defaultIcon}
              selected={selectedId === theme.themeComponentId}
              onSelect={() => setSelectedId(theme.themeComponentId)}
            />
          ))}
        </ThemeGrid>

        <div className="mt-6">
          <Pagination page={currentPage} totalPages={totalPages} onChange={setPage} />
        </div>

        <div className="mt-8 flex justify-end gap-3">
          <button
            type="button"
            onClick={onClose}
            className="rounded-lg bg-primary-soft px-6 py-2.5 text-field-label transition-colors hover:bg-primary-soft-hover"
          >
            선택 취소
          </button>
          <Button
            size="lg"
            rounded="lg"
            onClick={() => selectedId !== null && onConfirm(selectedId)}
            disabled={selectedId === null || isLoading}
          >
            {isLoading ? "불러오는 중..." : "선택 완료"}
          </Button>
        </div>
      </div>
    </div>
  );
}
