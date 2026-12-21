import { NavLink } from "react-router-dom";

import {
    LayoutDashboard,
    Film,
    Bookmark,
    Eye,
    Heart,
    ChartColumn,
    Clapperboard
} from "lucide-react";

const navigationItems = [
    {
        name: "Dashboard",
        path: "/",
        icon: LayoutDashboard
    },
    {
        name: "All Movies",
        path: "/movies",
        icon: Film
    },
    {
        name: "Watchlist",
        path: "/watchlist",
        icon: Bookmark
    },
    {
        name: "Watched",
        path: "/watched",
        icon: Eye
    },
    {
        name: "Favorites",
        path: "/favorites",
        icon: Heart
    },
    {
        name: "Statistics",
        path: "/statistics",
        icon: ChartColumn
    }
];

function Sidebar({ onNavigate }) {
    return (
        <aside className="flex h-full w-64 flex-col border-r border-gray-700 bg-[#101827]">

            {/* Logo */}
            <div className="flex items-center gap-3 border-b border-gray-700 px-6 py-6">

                <div className="rounded-lg bg-red-600 p-2">
                    <Clapperboard size={24} className="text-white" />
                </div>

                <div>
                    <h1 className="text-xl font-bold text-white">
                        MovieVault
                    </h1>

                    <p className="text-xs text-gray-400">
                        Your personal movie collection
                    </p>
                </div>

            </div>

            {/* Navigation */}
            <nav className="flex-1 space-y-2 px-4 py-6">

                <p className="mb-4 px-3 text-xs font-semibold uppercase tracking-wider text-gray-500">
                    Menu
                </p>

                {navigationItems.map((item) => {
                    const Icon = item.icon;

                    return (
                        <NavLink
                            key={item.path}
                            to={item.path}
                            end={item.path === "/"}
                            onClick={onNavigate}
                            className={({ isActive }) =>
                                `flex items-center gap-3 rounded-lg px-4 py-3 text-sm font-medium transition ${
                                    isActive
                                        ? "bg-red-600 text-white"
                                        : "text-gray-400 hover:bg-[#243044] hover:text-white"
                                }`
                            }
                        >
                            <Icon size={20} />
                            {item.name}
                        </NavLink>
                    );
                })}

            </nav>

            {/* Footer */}
            <div className="border-t border-gray-700 px-6 py-4">

                <p className="text-xs text-gray-500">
                    MovieVault
                </p>

                <p className="mt-1 text-xs text-gray-600">
                    Personal Movie Manager
                </p>

            </div>

        </aside>
    );
}

export default Sidebar;
