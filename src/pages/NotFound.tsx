// src/pages/NotFound.tsx
import { Link } from "react-router-dom";
import Card from "@/components/common/Card";
import PageContainer from "@/components/common/PageContainer";
import SurprisedMascot from "@/components/common/SurprisedMascot";

// 404 페이지 (없는 주소로 들어온 경우)
export default function NotFound() {
  return (
    <PageContainer>
      <Card className="flex flex-col items-center py-14 text-center sm:py-16">
        <SurprisedMascot />
        <h1 className="mt-12 text-2xl font-bold text-primary sm:mt-16 sm:text-3xl">페이지를 찾을 수 없어요</h1>
        <p className="mt-3 text-slate-500">주소가 잘못되었거나 더 이상 없는 페이지예요.</p>
        <Link
          to="/"
          className="mt-8 rounded-full bg-primary px-6 py-2.5 font-medium text-white transition-colors hover:bg-primary-dark"
        >
          홈으로 가기
        </Link>
      </Card>
    </PageContainer>
  );
}
