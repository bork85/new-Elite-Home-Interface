import { Advertisement } from "@/pages/advertisement";
import { Home } from "@/pages/home";
import { Layout } from "@/pages/layout";
import { Properties } from "@/pages/properties";
import { AuthProvider } from "@/providers/authProvider";
import { BrowserRouter, Route, Routes } from "react-router";

const AppRouter = () => {
  return (
<BrowserRouter>
        <AuthProvider>
            <Routes>
                <Route path="/" element={<Layout />}>
                    <Route index element={<Home />} />
                    <Route path="/properties" element={<Properties />} />
                    <Route path="/properties/:id" element={<Advertisement />} />
                </Route>
            </Routes>
        </AuthProvider>
    </BrowserRouter>
  )
  };
export default AppRouter;