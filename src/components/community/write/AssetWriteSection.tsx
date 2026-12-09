// src/components/community/write/AssetWriteSection.tsx
import { useState } from "react";
import { isAxiosError } from "axios";
import { useQueryClient } from "@tanstack/react-query";
import { useNavigate } from "react-router-dom";
import { getTheme } from "@/api/themes";
import Button from "@/components/common/Button";
import Card from "@/components/common/Card";
import SectionTitle from "@/components/common/SectionTitle";
import AssetSingleCard from "@/components/community/asset/AssetSingleCard";
import AssetStateCard from "@/components/community/asset/AssetStateCard";
import ThemeLoadModal from "@/components/community/asset/ThemeLoadModal";
import AssetPostForm, { type AssetPostInfoValues } from "@/components/form/AssetPostForm";
import {
  ASSET_BUBBLE_COLUMNS,
  ASSET_BULLET_COLUMNS,
  ASSET_SINGLE_SLOTS,
  ASSET_TAB_ICON_COLUMNS,
  ASSET_TYPE_CODES,
} from "@/config/assetSlots";
import { useCreateDesignBoard } from "@/hooks/useDesignBoards";
import type { AssetSlots, AssetSlotValue } from "@/types/asset";

const INITIAL_POST_INFO: AssetPostInfoValues = { title: "", content: "" };

// 업로드 실패 원인에 맞는 안내 문구
function toErrorMessage(error: unknown) {
  if (isAxiosError(error)) {
    if (error.response?.status === 404) return "삭제된 에셋이 포함되어 있어요. 해당 이미지를 다시 올려 주세요.";
    if (error.response?.status === 400) return "올린 이미지 구성이 올바르지 않아요. 확인 후 다시 시도해 주세요.";
  }
  return "글 올리기에 실패했어요. 다시 시도해 주세요.";
}

// 에셋 글쓰기 영역 (게시글 정보 + 에셋 업로드)
export default function AssetWriteSection() {
  const navigate = useNavigate();
  const queryClient = useQueryClient();
  const createBoard = useCreateDesignBoard();

  const [postInfo, setPostInfo] = useState<AssetPostInfoValues>(INITIAL_POST_INFO);
  const [slots, setSlots] = useState<AssetSlots>({});
  const [loaderOpen, setLoaderOpen] = useState(false);
  const [loadingTheme, setLoadingTheme] = useState(false);
  const [loadError, setLoadError] = useState(false);

  const filledCount = Object.keys(slots).length;
  const canSubmit = postInfo.title.trim() !== "" && filledCount > 0 && !createBoard.isPending;

  // 한 칸을 채움
  const setSlot = (typeCode: string, value: AssetSlotValue) =>
    setSlots((prev) => ({ ...prev, [typeCode]: value }));

  // 한 칸을 비움
  const removeSlot = (typeCode: string) =>
    setSlots((prev) => {
      const next = { ...prev };
      delete next[typeCode];
      return next;
    });

  // 윗줄(base) 이미지를 아랫줄(alt)에 복사 (같은 이미지를 공유하므로 업로드는 한 번만 일어남)
  const copyRow = (columns: readonly { base: string; alt: string }[]) =>
    setSlots((prev) => {
      const next = { ...prev };
      for (const { base, alt } of columns) {
        if (prev[base]) next[alt] = prev[base];
      }
      return next;
    });

  // 선택한 테마의 에셋을 칸에 채움 (기존에 채운 칸은 모두 교체)
  const handleLoadTheme = async (themeId: number) => {
    if (filledCount > 0 && !window.confirm("지금 채워 둔 이미지가 선택한 테마의 에셋으로 바뀌어요. 계속할까요?")) {
      return;
    }
    setLoadingTheme(true);
    setLoadError(false);
    try {
      const theme = await queryClient.fetchQuery({
        queryKey: ["themes", "detail", themeId],
        queryFn: () => getTheme(themeId),
      });
      const next: AssetSlots = {};
      for (const typeCode of ASSET_TYPE_CODES) {
        const info = theme.typeCodes[typeCode];
        if (info) next[typeCode] = { url: info.imageUrl, designComponentId: info.designComponentId };
      }
      setSlots(next);
      setLoaderOpen(false);
    } catch {
      setLoadError(true);
      setLoaderOpen(false);
    } finally {
      setLoadingTheme(false);
    }
  };

  // 채운 에셋과 게시글 정보로 글 올리기 요청
  const handleSubmit = () => {
    createBoard.mutate(
      { title: postInfo.title.trim(), content: postInfo.content.trim(), slots },
      { onSuccess: (post) => navigate(`/community/assets/${post.postId}`) },
    );
  };

  return (
    <>
      <div className="mt-6">
        <AssetPostForm values={postInfo} onChange={setPostInfo} />
      </div>

      <Card className="mt-6">
        <div className="flex items-center justify-between gap-3">
          <SectionTitle size="md">에셋 업로드</SectionTitle>
          <Button variant="neutral" size="sm" onClick={() => setLoaderOpen(true)}>
            내 테마에서 불러오기
          </Button>
        </div>
        {loadError && (
          <p className="mt-3 text-sm text-danger">테마를 불러오지 못했어요. 다시 시도해 주세요.</p>
        )}

        <div className="mt-4 grid grid-cols-1 gap-4 md:grid-cols-2">
          {ASSET_SINGLE_SLOTS.map(({ typeCode, label }) => (
            <AssetSingleCard
              key={typeCode}
              label={label}
              value={slots[typeCode]}
              onChange={(value) => setSlot(typeCode, value)}
              onRemove={() => removeSlot(typeCode)}
            />
          ))}

          <AssetStateCard
            title="탭아이콘"
            columns={ASSET_TAB_ICON_COLUMNS}
            rowLabels={["안눌림", "눌림"]}
            slots={slots}
            onSet={setSlot}
            onRemove={removeSlot}
            onCopyAll={() => copyRow(ASSET_TAB_ICON_COLUMNS)}
            copyLabel="안눌림 → 눌림 전체 복사"
            className="md:col-span-2"
          />
          <AssetStateCard
            title="말풍선"
            columns={ASSET_BUBBLE_COLUMNS}
            rowLabels={["첫번째", "연속"]}
            slots={slots}
            onSet={setSlot}
            onRemove={removeSlot}
            onCopyAll={() => copyRow(ASSET_BUBBLE_COLUMNS)}
            copyLabel="첫번째 → 연속 전체 복사"
          />
          <AssetStateCard
            title="잠금 불릿"
            columns={ASSET_BULLET_COLUMNS}
            rowLabels={["입력전", "입력후"]}
            slots={slots}
            onSet={setSlot}
            onRemove={removeSlot}
            onCopyAll={() => copyRow(ASSET_BULLET_COLUMNS)}
            copyLabel="입력전 → 입력후 전체 복사"
          />
        </div>
      </Card>

      <div className="mt-6 flex justify-end">
        <Button size="lg" rounded="lg" onClick={handleSubmit} disabled={!canSubmit}>
          {createBoard.isPending ? "올리는 중..." : "글 올리기"}
        </Button>
      </div>
      {createBoard.isError && (
        <p className="mt-3 text-right text-sm text-danger">{toErrorMessage(createBoard.error)}</p>
      )}

      <ThemeLoadModal
        open={loaderOpen}
        isLoading={loadingTheme}
        onClose={() => setLoaderOpen(false)}
        onConfirm={handleLoadTheme}
      />
    </>
  );
}
