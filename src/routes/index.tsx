import { Home } from "@/pages/home";
import { Layout } from "@/pages/layout";
import { AuthProvider } from "@/providers/authProvider";
import { BrowserRouter, Route, Routes } from "react-router";

const AppRouter = () => {
  return (
    <BrowserRouter>
        <AuthProvider>
            <Routes>
                <Route path="/" element={<Layout />}>
                    <Route index element={<Home />} />
                </Route>
            </Routes>
        </AuthProvider>
    </BrowserRouter>
  )
  };
export default AppRouter;