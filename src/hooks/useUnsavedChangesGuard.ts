// src/hooks/useUnsavedChangesGuard.ts
import { useEffect } from "react";
import { useBlocker } from "react-router-dom";

const LEAVE_MESSAGE = "저장하지 않은 변경 사항이 있어요. 페이지를 나갈까요?";

// 저장하지 않은 변경 사항이 있을 때 페이지를 떠나기 전에 확인하는 훅
// - 앱 안의 이동(nav 메뉴, 링크, 브라우저 뒤로가기·앞으로가기): 확인창에서 취소하면 이동하지 않음
// - 새로고침·탭 닫기·다른 사이트로 이동: 브라우저 기본 확인창
export default function useUnsavedChangesGuard(isDirty: () => boolean) {
  // 다른 주소로 이동하려 할 때, 그 시점에 저장 안 한 변경이 있으면 막음 (같은 페이지 안의 쿼리 변경은 통과)
  const blocker = useBlocker(
    ({ currentLocation, nextLocation }) => currentLocation.pathname !== nextLocation.pathname && isDirty(),
  );

  useEffect(() => {
    if (blocker.state !== "blocked") return;
    if (window.confirm(LEAVE_MESSAGE)) blocker.proceed();
    else blocker.reset();
  }, [blocker]);

  useEffect(() => {
    const handleBeforeUnload = (event: BeforeUnloadEvent) => {
      if (!isDirty()) return;
      event.preventDefault();
      event.returnValue = "";
    };
    window.addEventListener("beforeunload", handleBeforeUnload);
    return () => window.removeEventListener("beforeunload", handleBeforeUnload);
  }, [isDirty]);
}
