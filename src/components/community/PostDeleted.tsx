// src/components/community/PostDeleted.tsx
import { useId } from "react";
import Card from "@/components/common/Card";

// 놀란 표정의 komentum 캐릭터 일러스트 (디자인 「게시글 삭제」 화면)
function SurprisedMascot() {
  const id = useId();
  const topClip = `${id}-top`;
  const bottomClip = `${id}-bottom`;

  return (
    <svg viewBox="0 0 360 280" className="w-56 sm:w-[340px]" aria-hidden="true">
      <defs>
        <clipPath id={topClip}>
          <rect x="0" y="0" width="360" height="209" />
        </clipPath>
        <clipPath id={bottomClip}>
          <rect x="0" y="209" width="360" height="71" />
        </clipPath>
      </defs>
      {/* 머리(아래가 잘린 큰 원) */}
      <circle cx="180" cy="180" r="170" fill="var(--color-primary)" clipPath={`url(#${topClip})`} />
      {/* 얼굴 */}
      <circle cx="180" cy="179" r="92" fill="#FFFFFF" />
      {/* 몸(얼굴 원의 아랫부분) */}
      <circle cx="180" cy="179" r="92" fill="var(--color-primary)" clipPath={`url(#${bottomClip})`} />
      {/* 눈 */}
      <rect x="147" y="153" width="15" height="31" rx="7.5" fill="var(--color-primary)" />
      <rect x="197" y="153" width="15" height="31" rx="7.5" fill="var(--color-primary)" />
      {/* 느낌표 */}
      <line x1="339" y1="20" x2="334" y2="51" stroke="#FF5A5A" strokeWidth="15" strokeLinecap="round" />
      <circle cx="332" cy="65" r="8" fill="#FF5A5A" />
    </svg>
  );
}

// 게시글이 삭제되었을 때 보여주는 안내 (방금 삭제했거나, 이미 삭제된 게시글 주소로 들어온 경우)
export default function PostDeleted() {
  return (
    <Card className="flex flex-col items-center py-14 text-center sm:py-16">
      <SurprisedMascot />
      <p className="mt-12 text-2xl font-bold text-primary sm:mt-16 sm:text-3xl">게시글이 삭제되었어요!</p>
    </Card>
  );
}
