// src/components/community/ThemeInfoCard.tsx
interface ThemeInfoCardProps {
  title: string;
  icon: string;
}

// 게시글에 연결된 테마의 아이콘과 이름을 보여주는 가로형 카드 컴포넌트
export default function ThemeInfoCard({ title, icon }: ThemeInfoCardProps) {
  return (
    <div className="flex items-center gap-5 rounded-2xl border-2 border-primary-soft px-4 py-4">
      <img src={icon} alt="" className="h-24 w-24 shrink-0 rounded-2xl object-cover" />
      <span className="min-w-0 truncate font-bold text-field-label">{title}</span>
    </div>
  );
}
