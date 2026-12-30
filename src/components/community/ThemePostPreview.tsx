// src/components/community/ThemePostPreview.tsx
import { useEffect } from "react";
import type { ThemeDetailResponse } from "@/api/types";
import PreviewFrame from "@/components/theme/customize/PreviewFrame";
import { getTab, type TabKey } from "@/config/customizeTabs";
import { useThemeStore } from "@/store/customizeStore";
import { fromThemeDetail } from "@/utils/themeRequest";

interface ThemePostPreviewProps {
  theme: ThemeDetailResponse;
}

// 게시글에서 보여줄 화면 (테마 제작의 미리보기 화면 재사용)
const PREVIEW_TABS: TabKey[] = ["friends", "chatList", "chat", "passcode"];

// 게시글에 연결된 테마의 화면 미리보기 컴포넌트
export default function ThemePostPreview({ theme }: ThemePostPreviewProps) {
  const applyServerTheme = useThemeStore((state) => state.applyServerTheme);
  const resetTheme = useThemeStore((state) => state.reset);

  // 미리보기 화면이 테마 스토어를 읽으므로 게시글의 테마를 반영하고, 벗어나면 에디터에 남지 않도록 초기화
  useEffect(() => {
    const { themeName, patch } = fromThemeDetail(theme);
    applyServerTheme(themeName, patch);
    return resetTheme;
  }, [theme, applyServerTheme, resetTheme]);

  return (
    <div className="mb-6 grid grid-cols-2 gap-4 sm:grid-cols-4">
      {PREVIEW_TABS.map((key) => {
        const { label, Screen } = getTab(key);
        return (
          <div key={key} role="img" aria-label={`${label} 미리보기`} className="min-w-0">
            {/* 미리보기 속 버튼은 동작하지 않으므로 클릭·Tab 포커스를 막음 */}
            <div inert>
              <PreviewFrame Screen={Screen} />
            </div>
          </div>
        );
      })}
    </div>
  );
}
