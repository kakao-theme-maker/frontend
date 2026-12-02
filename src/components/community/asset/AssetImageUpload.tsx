// src/components/community/asset/AssetImageUpload.tsx
import { Plus, Upload, X } from "lucide-react";
import type { AssetSlotValue } from "@/types/asset";

interface AssetImageUploadProps {
  value?: AssetSlotValue;
  onChange: (value: AssetSlotValue) => void;
  onRemove: () => void;
  alt: string;
  // 지정하면 정사각형 작은 칸(+ 아이콘), 없으면 영역을 가득 채우는 큰 업로드 칸
  size?: number;
}

// 에셋 글쓰기용 이미지 업로드 칸 (파일은 글 올릴 때까지 보관, 테마 에디터용 ImageUpload와 달리 전역 스토어를 쓰지 않음)
export default function AssetImageUpload({ value, onChange, onRemove, alt, size }: AssetImageUploadProps) {
  const compact = size !== undefined;

  // 선택한 PNG 파일을 미리보기 URL과 함께 전달
  const handleChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    event.target.value = "";
    if (!file) return;

    if (file.type !== "image/png" || file.size === 0) {
      window.alert("PNG 이미지만 업로드할 수 있어요.");
      return;
    }
    onChange({ url: URL.createObjectURL(file), file });
  };

  // 업로드한 이미지 제거
  const handleRemove = (event: React.MouseEvent<HTMLButtonElement>) => {
    event.preventDefault();
    event.stopPropagation();
    onRemove();
  };

  const removeButton = (
    <button
      type="button"
      onClick={handleRemove}
      aria-label="이미지 삭제"
      className={`absolute z-10 flex items-center justify-center rounded-full bg-black/50 text-white backdrop-blur-sm transition-colors hover:bg-black/70 ${
        compact ? "right-0.5 top-0.5 h-4 w-4" : "right-2 top-2 h-6 w-6"
      }`}
    >
      <X className={compact ? "h-2.5 w-2.5" : "h-3.5 w-3.5"} />
    </button>
  );

  return (
    <label
      className={`group relative block cursor-pointer overflow-hidden rounded-xl border border-dashed border-field-border bg-primary-soft transition-colors hover:border-field-border-hover hover:bg-primary-soft-hover ${
        compact ? "" : "h-28 w-full"
      }`}
      style={compact ? { width: size, height: size } : undefined}
    >
      <input type="file" accept="image/png" onChange={handleChange} className="hidden" />

      {value ? (
        <>
          <img src={value.url} alt={alt} className="h-full w-full object-contain" />
          {removeButton}
        </>
      ) : compact ? (
        <div className="flex h-full w-full items-center justify-center text-field-label">
          <Plus className="h-5 w-5" />
        </div>
      ) : (
        <div className="flex h-full w-full flex-col items-center justify-center gap-1.5 text-center text-field-label">
          <Upload className="h-5 w-5 transition-transform group-hover:scale-110" />
          <span className="text-sm font-medium">이미지 업로드</span>
        </div>
      )}
    </label>
  );
}
