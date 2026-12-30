// src/components/community/asset/AssetGroupCard.tsx
import type { AssetGroup } from "@/config/assetSlots";

interface AssetGroupCardProps {
  group: AssetGroup;
  // typeCode -> 이미지 URL (이 게시글에 없는 칸은 없음)
  images: Record<string, string>;
  onSave: () => void;
}

const SPAN_STYLES = {
  2: "sm:col-span-2",
  3: "sm:col-span-3",
} as const;

// 게시글의 에셋 묶음(프로필, 탭 아이콘 등) 한 카드 (이미지 미리보기 + 저장 버튼)
export default function AssetGroupCard({ group, images, onSave }: AssetGroupCardProps) {
  const saveButton = (
    <button
      type="button"
      onClick={onSave}
      className="shrink-0 rounded-lg border border-primary px-4 py-1.5 text-sm font-semibold text-primary transition-colors hover:bg-primary-soft"
    >
      저장
    </button>
  );
  const shell = `rounded-xl border border-slate-300 ${SPAN_STYLES[group.span]}`;

  if (group.variant === "compact") {
    const url = images[group.typeCodes[0]];
    return (
      <div className={`flex items-center gap-4 p-2.5 pr-4 ${shell}`}>
        <img
          src={url}
          alt={group.label}
          className={`w-24 shrink-0 rounded-lg border border-slate-100 bg-slate-50 ${group.tall ? "h-48 object-cover" : "h-24 object-contain"}`}
        />
        <span className="min-w-0 flex-1 truncate text-slate-700">{group.label}</span>
        {saveButton}
      </div>
    );
  }

  // 이미지가 하나인 stack(탭 배경): 가로로 길게 보여주고, 흰색·투명 이미지도 보이도록 어두운 배경을 깖
  if (group.typeCodes.length === 1) {
    return (
      <div className={`flex items-start justify-between gap-4 p-4 ${shell}`}>
        <div className="min-w-0 flex-1">
          <p className="text-slate-700">{group.label}</p>
          <img
            src={images[group.typeCodes[0]]}
            alt={group.label}
            className="mt-3 h-14 w-full rounded-lg bg-slate-500 object-cover"
          />
        </div>
        {saveButton}
      </div>
    );
  }

  // stack: 이름 위, 이미지 아래. 같은 칸 구성이 흐트러지지 않도록 비어 있는 칸은 자리만 둠
  const columns = group.columns ?? group.typeCodes.length;
  return (
    <div className={`flex items-start justify-between gap-4 p-4 ${shell}`}>
      <div className="min-w-0 flex-1">
        <p className="text-slate-700">{group.label}</p>
        <div
          className="mt-3 grid items-center gap-2 overflow-x-auto"
          style={{ gridTemplateColumns: `repeat(${columns}, minmax(0, 56px))` }}
        >
          {group.typeCodes.map((typeCode) =>
            images[typeCode] ? (
              <img
                key={typeCode}
                src={images[typeCode]}
                alt={`${group.label} ${typeCode}`}
                className="h-14 w-full object-contain"
              />
            ) : (
              <div key={typeCode} aria-hidden="true" className="h-14" />
            ),
          )}
        </div>
      </div>
      {saveButton}
    </div>
  );
}
