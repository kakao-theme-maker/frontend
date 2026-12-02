// src/components/community/BoardLinkCard.tsx
import { Link } from "react-router-dom";
import CommunityThemeCard from "@/components/community/CommunityThemeCard";

interface BoardLinkCardProps {
  postId: number;
  title: string;
  likeCount: number;
  image?: string;
  // 이동할 주소 (없으면 테마 게시글 상세)
  to?: string;
}

// 게시글 상세 페이지로 이동하는 커뮤니티 테마 카드 링크 컴포넌트
export default function BoardLinkCard({ postId, title, likeCount, image, to }: BoardLinkCardProps) {
  return (
    <Link to={to ?? `/community/${postId}`} className="block min-w-0">
      <CommunityThemeCard title={title} likeCount={likeCount} image={image} />
    </Link>
  );
}
