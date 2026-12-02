// src/components/community/asset/AssetStateCard.tsx
import type { AssetSlots, AssetSlotValue } from "@/types/asset";
import AssetImageUpload from "./AssetImageUpload";

interface StateColumn {
  label: string;
  // 윗줄 typeCode
  base: string;
  // 아랫줄 typeCode
  alt: string;
}

interface AssetStateCardProps {
  title: string;
  columns: readonly StateColumn[];
  // 행 이름 (윗줄, 아랫줄)
  rowLabels: readonly [string, string];
  slots: AssetSlots;
  onSet: (typeCode: string, value: AssetSlotValue) => void;
  onRemove: (typeCode: string) => void;
  // 윗줄 → 아랫줄 전체 복사
  onCopyAll: () => void;
  copyLabel: string;
  className?: string;
}

const CELL = 40;

// 열(항목) × 행(상태) 격자로 여러 이미지를 채우는 에셋 카드 (탭 아이콘, 말풍선, 잠금 불릿)
export default function AssetStateCard({
  title,
  columns,
  rowLabels,
  slots,
  onSet,
  onRemove,
  onCopyAll,
  copyLabel,
  className = "",
}: AssetStateCardProps) {
  const rows = [
    { label: rowLabels[0], pick: (column: StateColumn) => column.base },
    { label: rowLabels[1], pick: (column: StateColumn) => column.alt },
  ];

  return (
    <section className={`rounded-2xl border border-field-border/70 p-5 ${className}`}>
      <h3 className="text-sm font-bold text-heading">{title}</h3>
      <p className="mt-1 text-xs text-field-label">각 칸을 눌러 이미지를 채우세요</p>

      <div className="mt-4 overflow-x-auto">
        <div
          className="grid min-w-max items-center gap-x-4 gap-y-3"
          style={{ gridTemplateColumns: `56px repeat(${columns.length}, ${CELL + 24}px)` }}
        >
          <div />
          {columns.map((column) => (
            <span key={column.base} className="text-center text-xs font-medium text-primary">
              {column.label}
            </span>
          ))}

          {rows.map((row) => (
            <div key={row.label} className="contents">
              <span className="text-xs text-field-label">{row.label}</span>
              {columns.map((column) => {
                const typeCode = row.pick(column);
                return (
                  <div key={typeCode} className="flex justify-center">
                    <AssetImageUpload
                      size={CELL}
                      value={slots[typeCode]}
                      onChange={(value) => onSet(typeCode, value)}
                      onRemove={() => onRemove(typeCode)}
                      alt={`${column.label} ${row.label}`}
                    />
                  </div>
                );
              })}
            </div>
          ))}
        </div>
      </div>

      <div className="mt-5 text-center">
        <button type="button" onClick={onCopyAll} className="text-xs font-semibold text-primary hover:underline">
          {copyLabel}
        </button>
      </div>
    </section>
  );
}
