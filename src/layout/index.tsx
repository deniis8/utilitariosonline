import { Outlet, ScrollRestoration } from "react-router-dom";
import { Footer } from "../components/footer";
import { Header } from "../components/header";

export function Layout() {
    return (
        <div className="flex flex-col min-h-screen">
            <Header />
            <main className="flex-grow flex">
                <Outlet />
                <ScrollRestoration />
            </main>
            <Footer />
        </div>
    )
}