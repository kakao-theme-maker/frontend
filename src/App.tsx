// src/App.tsx
import { RouterProvider } from "react-router-dom"
import { router } from "@/routes/AppRoutes"

// 앱 루트 컴포넌트 (라우터 렌더링)
function App() {
  return <RouterProvider router={router} />
}

export default App
