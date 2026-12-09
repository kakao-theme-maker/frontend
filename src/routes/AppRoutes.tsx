// src/routes/AppRoutes.tsx
import Home from "@/pages/Home";
import CustomizeChat from "@/pages/theme/customize/CustomizeChat";
import CustomizeLayout from "@/pages/theme/customize/CustomizeLayout";
import NotFound from "@/pages/NotFound";
import ThemeList from "@/pages/theme/ThemeList";
import { createBrowserRouter, createRoutesFromElements, Route } from "react-router-dom";
import MainLayout from "@/layouts/MainLayout";
import CustomizeMain from "@/pages/theme/customize/CustomizeMain";
import ThemeDownload from "@/pages/theme/ThemeDownload";
import Community from "@/pages/community/Community";
import MyPage from "@/pages/MyPage";
import Manage from "@/pages/theme/Manage";
import Write from "@/pages/community/Write";
import Detail from "@/pages/community/Detail";
import AssetDetail from "@/pages/community/AssetDetail";
import Deleted from "@/pages/community/Deleted";
import Login from "@/pages/Login";
import RequireAuth from "@/components/auth/RequireAuth";
import RequireAuthOrGuest from "@/components/auth/RequireAuthOrGuest";

// 앱 전체 라우트 정의 (RequireAuth 아래는 로그인 필요, RequireAuthOrGuest 아래는 비로그인이면 게스트 토큰으로 접근)
// 데이터 라우터(createBrowserRouter)를 써야 useBlocker로 뒤로가기 등 페이지 이동을 막을 수 있음
export const router = createBrowserRouter(
  createRoutesFromElements(
    <>
      <Route element={<MainLayout />}>
        <Route path="/" element={<Home />} />
        <Route path="/login" element={<Login />} />

        <Route path="/community" element={<Community />} />
        <Route path="/community/deleted" element={<Deleted />} />
        <Route path="/community/assets/:postId" element={<AssetDetail />} />
        <Route path="/community/:postId" element={<Detail />} />

        <Route element={<RequireAuth />}>
          <Route path="/mypage" element={<MyPage />} />

          <Route path="/community/write" element={<Write />} />

          <Route path="/themes" element={<ThemeList />} />
          <Route path="/themes/manage" element={<Manage />} />
        </Route>

        {/* 테마 제작은 게스트도 가능 */}
        <Route element={<RequireAuthOrGuest />}>
          <Route path="/themes/:id/customize" element={<CustomizeLayout />}>
            <Route index element={<CustomizeMain />} />
            <Route path="chat" element={<CustomizeChat />} />
          </Route>
          <Route path="/themes/:id/download" element={<ThemeDownload />} />
        </Route>
      </Route>

      <Route path="*" element={<NotFound />} />
    </>,
  ),
);
