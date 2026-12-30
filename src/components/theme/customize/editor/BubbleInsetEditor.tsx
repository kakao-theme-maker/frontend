// src/components/theme/customize/editor/BubbleInsetEditor.tsx
import { useRef, useState, type KeyboardEvent, type PointerEvent } from "react";
import type { Inset } from "@/api/types";
import Input from "@/components/common/Input";
import { clampInset } from "@/utils/bubbleStyle";
import type { ImageSize } from "@/utils/image";

interface BubbleInsetEditorProps {
  url: string;
  size: ImageSize;
  inset: Inset;
  onChange: (next: Inset) => void;
}

type Mode = "stretch" | "text";

interface HandleConfig {
  key: keyof Inset;
  axis: "x" | "y";
  // true면 아래/오른쪽 가장자리에서 잰 거리
  fromEnd: boolean;
  label: string;
}

const MODES: Record<Mode, { label: string; description: string; line: string; handles: HandleConfig[] }> = {
  stretch: {
    label: "늘어나는 위치",
    description: "글이 길어지면 두 선이 지나는 곳만 늘어나요. 무늬나 꼬리가 없는 곳에 맞춰 주세요.",
    line: "bg-primary",
    handles: [
      { key: "stretchX", axis: "x", fromEnd: false, label: "가로 위치" },
      { key: "stretchY", axis: "y", fromEnd: false, label: "세로 위치" },
    ],
  },
  text: {
    label: "글자 영역",
    description: "밝은 칸 안에 글자가 놓여요. 네 선을 끌어 여백을 맞춰 주세요.",
    line: "bg-orange-500",
    handles: [
      { key: "top", axis: "y", fromEnd: false, label: "위 여백" },
      { key: "bottom", axis: "y", fromEnd: true, label: "아래 여백" },
      { key: "left", axis: "x", fromEnd: false, label: "왼쪽 여백" },
      { key: "right", axis: "x", fromEnd: true, label: "오른쪽 여백" },
    ],
  },
};

const MAX_WIDTH = 260;
const MAX_HEIGHT = 220;
const CHECKER = "repeating-conic-gradient(#cbd5e1 0% 25%, #f1f5f9 0% 50%) 50% / 16px 16px";

// 항목별 최댓값 (늘어나는 위치는 이미지 안, 여백은 반대쪽 여백과 겹치지 않을 때까지)
function maxOf(key: keyof Inset, inset: Inset, size: ImageSize) {
  switch (key) {
    case "stretchX": return size.width - 1;
    case "stretchY": return size.height - 1;
    case "top": return size.height - inset.bottom - 1;
    case "bottom": return size.height - inset.top - 1;
    case "left": return size.width - inset.right - 1;
    case "right": return size.width - inset.left - 1;
  }
}

// 말풍선 이미지 위에서 선을 끌거나 숫자를 입력해 늘어나는 위치와 글자 영역을 조절하는 에디터 컴포넌트
export default function BubbleInsetEditor({ url, size, inset: rawInset, onChange }: BubbleInsetEditorProps) {
  // 선을 잡은 순간의 포인터 위치와 값 (잡기만 해도 값이 튀지 않도록 움직인 거리만 반영)
  const dragStart = useRef({ pointer: 0, value: 0 });
  const [mode, setMode] = useState<Mode>("stretch");
  const { description, line, handles } = MODES[mode];
  const inset = clampInset(rawInset, size);
  const scale = Math.min(MAX_WIDTH / size.width, MAX_HEIGHT / size.height);

  // 한 항목의 값을 범위 안으로 맞춰 반영
  const update = (key: keyof Inset, value: number) => {
    const next = Math.min(Math.max(0, Math.round(value)), maxOf(key, inset, size));
    if (next !== inset[key]) onChange({ ...inset, [key]: next });
  };

  // 드래그 시작 위치 기억
  const handlePointerDown = ({ key, axis }: HandleConfig, event: PointerEvent<HTMLDivElement>) => {
    event.currentTarget.setPointerCapture(event.pointerId);
    dragStart.current = { pointer: axis === "x" ? event.clientX : event.clientY, value: inset[key] };
  };

  // 움직인 거리를 이미지 px로 바꿔 반영
  const handlePointerMove = ({ key, axis, fromEnd }: HandleConfig, event: PointerEvent<HTMLDivElement>) => {
    if (!event.currentTarget.hasPointerCapture(event.pointerId)) return;
    const { pointer, value } = dragStart.current;
    const moved = ((axis === "x" ? event.clientX : event.clientY) - pointer) / scale;
    update(key, value + (fromEnd ? -moved : moved));
  };

  // 방향키로 1px씩 미세 조정 (선이 방향키 쪽으로 움직임)
  const handleKeyDown = ({ key, axis, fromEnd }: HandleConfig, event: KeyboardEvent<HTMLDivElement>) => {
    const [backward, forward] = axis === "x" ? ["ArrowLeft", "ArrowRight"] : ["ArrowUp", "ArrowDown"];
    if (event.key !== backward && event.key !== forward) return;
    event.preventDefault();
    const step = event.key === forward ? 1 : -1;
    update(key, inset[key] + (fromEnd ? -step : step));
  };

  return (
    <div className="w-80 max-w-full">
      <div className="flex gap-1 rounded-lg bg-primary-soft p-1" role="group" aria-label="조절할 항목">
        {(Object.keys(MODES) as Mode[]).map((key) => (
          <button
            key={key}
            type="button"
            aria-pressed={mode === key}
            onClick={() => setMode(key)}
            className={`flex-1 rounded-md px-3 py-1.5 text-sm transition-colors ${
              mode === key ? "bg-white font-semibold text-primary" : "text-field-label"
            }`}
          >
            {MODES[key].label}
          </button>
        ))}
      </div>

      <div className="flex justify-center py-4">
        <div
          className="relative shrink-0 select-none"
          style={{ width: size.width * scale, height: size.height * scale, background: CHECKER }}
        >
          <img src={url} alt="" draggable={false} className="block h-full w-full" />

          {mode === "text" && (
            <div className="pointer-events-none absolute inset-0 overflow-hidden">
              {/* 글자가 놓이지 않는 바깥쪽을 어둡게 덮음 */}
              <div
                className="absolute flex items-center justify-center bg-white/50 text-xs font-semibold text-orange-700 shadow-[0_0_0_999px_rgb(15_23_42/0.55)]"
                style={{
                  top: inset.top * scale,
                  left: inset.left * scale,
                  bottom: inset.bottom * scale,
                  right: inset.right * scale,
                }}
              >
                글자
              </div>
            </div>
          )}

          {handles.map((handle) => {
            const isX = handle.axis === "x";
            const length = isX ? size.width : size.height;
            // 늘어나는 위치는 그 1px 칸의 가운데에 선을 그림
            const offset = mode === "stretch" ? inset[handle.key] + 0.5 : inset[handle.key];
            const position = (handle.fromEnd ? length - offset : offset) * scale;

            return (
              <div
                key={handle.key}
                role="slider"
                tabIndex={0}
                aria-label={handle.label}
                aria-orientation={isX ? "horizontal" : "vertical"}
                aria-valuemin={0}
                aria-valuemax={maxOf(handle.key, inset, size)}
                aria-valuenow={inset[handle.key]}
                onPointerDown={(event) => handlePointerDown(handle, event)}
                onPointerMove={(event) => handlePointerMove(handle, event)}
                onKeyDown={(event) => handleKeyDown(handle, event)}
                className={`group absolute flex touch-none items-center justify-center outline-none ${
                  isX ? "-inset-y-3 w-6 -translate-x-1/2 cursor-col-resize" : "-inset-x-3 h-6 -translate-y-1/2 cursor-row-resize"
                }`}
                style={isX ? { left: position } : { top: position }}
              >
                <div className={`absolute ring-1 ring-white ${line} ${isX ? "inset-y-0 w-0.5" : "inset-x-0 h-0.5"}`} />
                {/* 잡고 끄는 손잡이 (가로선은 오른쪽 끝, 세로선은 아래쪽 끝) */}
                <div
                  className={`absolute h-4 w-4 rounded-full border-2 border-white shadow group-focus-visible:ring-2 group-focus-visible:ring-primary ${line} ${
                    isX ? "-bottom-1" : "-right-1"
                  }`}
                />
              </div>
            );
          })}
        </div>
      </div>

      <p className="text-xs leading-relaxed text-field-label">{description}</p>

      <div className="mt-3 grid grid-cols-2 gap-x-4 gap-y-2">
        {handles.map(({ key, label }) => (
          <label key={key} className="flex items-center justify-between gap-2 text-xs text-field-label">
            {label}
            <Input
              type="number"
              variant="outline"
              min={0}
              max={maxOf(key, inset, size)}
              value={inset[key]}
              onChange={(event) => update(key, Number(event.target.value))}
              className="w-20"
            />
          </label>
        ))}
      </div>
    </div>
  );
}
