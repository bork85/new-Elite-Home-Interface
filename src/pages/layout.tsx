import { Footer } from "@/components/footer";
import { Header } from "@/components/header";
import { Outlet } from "react-router";

export function Layout() {
    return (
        <div className="w-full h-full h-min-screen flex flex-col justify-between relative">
            <Header />
                <main className="h-full w-full relative">
                    <Outlet />
                </main>
            <Footer />
        </div>
    )
}