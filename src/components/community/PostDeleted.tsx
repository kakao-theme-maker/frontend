// src/components/community/PostDeleted.tsx
import Card from "@/components/common/Card";
import SurprisedMascot from "@/components/common/SurprisedMascot";

// 게시글이 삭제되었을 때 보여주는 안내 (방금 삭제했거나, 이미 삭제된 게시글 주소로 들어온 경우)
export default function PostDeleted() {
  return (
    <Card className="flex flex-col items-center py-14 text-center sm:py-16">
      <SurprisedMascot />
      <p className="mt-12 text-2xl font-bold text-primary sm:mt-16 sm:text-3xl">게시글이 삭제되었어요!</p>
    </Card>
  );
}
