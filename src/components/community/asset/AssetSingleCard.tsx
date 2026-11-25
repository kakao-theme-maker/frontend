// src/components/community/asset/AssetSingleCard.tsx
import type { AssetSlotValue } from "@/types/asset";
import AssetImageUpload from "./AssetImageUpload";

interface AssetSingleCardProps {
  label: string;
  value?: AssetSlotValue;
  onChange: (value: AssetSlotValue) => void;
  onRemove: () => void;
}

// 이미지 한 장을 올리는 에셋 카드 (기본 프로필, 배경 등)
export default function AssetSingleCard({ label, value, onChange, onRemove }: AssetSingleCardProps) {
  return (
    <section className="rounded-2xl border border-field-border/70 p-5">
      <h3 className="text-sm font-bold text-heading">{label}</h3>
      <div className="mt-4">
        {value ? (
          <AssetImageUpload value={value} onChange={onChange} onRemove={onRemove} alt={label} size={112} />
        ) : (
          <AssetImageUpload onChange={onChange} onRemove={onRemove} alt={label} />
        )}
      </div>
    </section>
  );
}
