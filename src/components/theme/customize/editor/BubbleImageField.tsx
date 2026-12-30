// src/components/theme/customize/editor/BubbleImageField.tsx
import type { Inset } from "@/api/types";
import ImageUpload from "@/components/common/ImageUpload";
import TextButton from "@/components/common/TextButton";
import useImageSize from "@/hooks/useImageSize";
import { usePendingImageStore } from "@/store/pendingImageStore";
import {
  DEFAULT_BUBBLE_SIZE, formatAsset, formatEdgeInsets, parseAsset, parseEdgeInsets, scaleInset,
} from "@/utils/bubbleStyle";
import { loadImageSize } from "@/utils/image";
import PreviewBubble from "../preview/PreviewBubble";
import BubbleInsetEditor from "./BubbleInsetEditor";

// 스토어에 저장된 말풍선 값 (image: "url 가로 세로", insets: "위 왼쪽 아래 오른쪽")
interface BubbleValue {
  image: string;
  insets: string;
}

interface BubbleImageFieldProps {
  typeCode: string;
  label: string;
  alt: string;
  value: BubbleValue;
  // 기본 테마의 값 (새 이미지의 처음 인셋과 "기본값으로"에 사용)
  defaultValue: BubbleValue;
  onChange: (value: BubbleValue) => void;
  textColor: string;
  backgroundColor: string;
}

// 스토어 값에서 인셋만 꺼내기
const toInset = ({ image, insets }: BubbleValue): Inset => {
  const { stretchX, stretchY } = parseAsset(image);
  return { stretchX, stretchY, ...parseEdgeInsets(insets) };
};

// 말풍선 이미지 업로드, 인셋 조절, 적용된 모습을 함께 보여주는 필드 컴포넌트
export default function BubbleImageField({
  typeCode,
  label,
  alt,
  value,
  defaultValue,
  onChange,
  textColor,
  backgroundColor,
}: BubbleImageFieldProps) {
  const { url } = parseAsset(value.image);
  const size = useImageSize(url);
  const pendingFile = usePendingImageStore((state) => state.files[typeCode]);
  const isRemoved = usePendingImageStore((state) => state.removed.includes(typeCode));

  // 이미지 주소와 인셋을 한 번에 저장
  const save = (nextUrl: string, inset: Inset) =>
    onChange({ image: formatAsset(nextUrl, inset.stretchX, inset.stretchY), insets: formatEdgeInsets(inset) });

  // 읽지 못한 파일을 버리고, 저장 대기 상태를 파일을 고르기 전으로 되돌림
  const restorePending = () =>
    usePendingImageStore.setState((state) => {
      const files = { ...state.files };
      if (pendingFile) files[typeCode] = pendingFile;
      else delete files[typeCode];
      return { files, removed: isRemoved ? [...state.removed, typeCode] : state.removed };
    });

  // 새 이미지로 바꾸면 크기가 달라질 수 있으므로 인셋을 새 이미지 크기에 맞춰 변환
  const handleImageChange = async (nextUrl: string) => {
    try {
      const nextSize = await loadImageSize(nextUrl);
      const inset = size
        ? scaleInset(toInset(value), size, nextSize)
        : scaleInset(toInset(defaultValue), DEFAULT_BUBBLE_SIZE, nextSize);
      save(nextUrl, inset);
    } catch {
      restorePending();
      window.alert("이미지를 읽지 못했어요. 다른 PNG 파일을 올려 주세요.");
    }
  };

  return (
    <div className="w-full rounded-xl border border-slate-200 p-4">
      <div className="mb-3 flex items-center justify-between gap-3">
        <span className="text-sm font-semibold text-field-label">{label}</span>
        {size && (
          <TextButton
            onClick={() => save(url, scaleInset(toInset(defaultValue), DEFAULT_BUBBLE_SIZE, size))}
            className="text-xs text-field-label underline"
          >
            인셋 기본값으로
          </TextButton>
        )}
      </div>

      <div className="flex flex-wrap items-start gap-6">
        <ImageUpload
          typeCode={typeCode}
          size={100}
          value={url}
          onChange={handleImageChange}
          onRemove={() => onChange({ image: "", insets: value.insets })}
          alt={alt}
        />

        {size ? (
          <>
            <BubbleInsetEditor url={url} size={size} inset={toInset(value)} onChange={(inset) => save(url, inset)} />

            <div className="min-w-60 flex-1">
              <p className="mb-2 text-xs font-semibold text-field-label">적용된 모습</p>
              <div className="flex flex-col items-start gap-3 rounded-lg p-4" style={{ backgroundColor, color: textColor }}>
                <PreviewBubble image={value.image} edgeInsets={value.insets}>안녕!</PreviewBubble>
                <PreviewBubble image={value.image} edgeInsets={value.insets}>오늘 저녁에 시간 괜찮아?</PreviewBubble>
                <PreviewBubble image={value.image} edgeInsets={value.insets}>
                  글이 길어져서 여러 줄이 되면 말풍선이 이렇게 가로와 세로로 늘어나요
                </PreviewBubble>
              </div>
            </div>
          </>
        ) : (
          !url && <p className="text-xs text-field-hint">이미지를 올리면 늘어나는 위치와 글자 영역을 조절할 수 있어요.</p>
        )}
      </div>
    </div>
  );
}
