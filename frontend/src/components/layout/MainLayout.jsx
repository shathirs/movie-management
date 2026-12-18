import { Outlet } from "react-router-dom";

import Sidebar from "./Sidebar";
import Navbar from "./Navbar";

function MainLayout() {
    return (
        <div className="flex min-h-screen bg-[#101827] text-white">

            <Sidebar />

            <div className="flex-1 min-w-0">

                <Navbar />

                <main className="p-8">
                    <Outlet />
                </main>

            </div>

        </div>
    );
}

export default MainLayout;
