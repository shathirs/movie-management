import { useState } from "react";
import { Outlet } from "react-router-dom";
import { Menu, X } from "lucide-react";

import Sidebar from "./Sidebar";
import Navbar from "./Navbar";

function MainLayout() {
    const [sidebarOpen, setSidebarOpen] = useState(false);

    const closeSidebar = () => {
        setSidebarOpen(false);
    };

    return (
        <div className="min-h-screen bg-[#101827] text-white">

            {/* Mobile menu button */}
            <button
                type="button"
                onClick={() => setSidebarOpen(true)}
                className="fixed left-4 top-4 z-40 rounded-lg bg-red-600 p-2 text-white shadow-lg lg:hidden"
                aria-label="Open navigation menu"
            >
                <Menu size={24} />
            </button>

            {/* Mobile overlay */}
            {sidebarOpen && (
                <div
                    onClick={closeSidebar}
                    className="fixed inset-0 z-40 bg-black/60 lg:hidden"
                />
            )}

            {/* Sidebar */}
            <div
                className={`fixed inset-y-0 left-0 z-50 w-64 transform transition-transform duration-300 lg:translate-x-0 ${
                    sidebarOpen
                        ? "translate-x-0"
                        : "-translate-x-full"
                }`}
            >

                {/* Mobile close button */}
                <button
                    type="button"
                    onClick={closeSidebar}
                    className="absolute right-3 top-4 z-50 rounded-lg bg-[#243044] p-2 text-white lg:hidden"
                    aria-label="Close navigation menu"
                >
                    <X size={20} />
                </button>

                <Sidebar onNavigate={closeSidebar} />

            </div>

            {/* Main content */}
            <div className="min-h-screen lg:pl-64">

                <Navbar />

                <main className="p-4 pt-20 sm:p-6 lg:p-8 lg:pt-8">
                    <Outlet />
                </main>

            </div>

        </div>
    );
}

export default MainLayout;
