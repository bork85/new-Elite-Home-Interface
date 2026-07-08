import { Footer } from "@/components/footer";
import { Header } from "@/components/header";
import { Outlet } from "react-router";

export function Layout() {
    return (
        <div className="w-screen h-screen flex flex-col justify-between">
            <Header />
                <main className="p-4 h-full">
                    <Outlet />
                </main>
            <Footer />
        </div>
    )
}