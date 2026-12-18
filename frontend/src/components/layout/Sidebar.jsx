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

function Sidebar() {
    return (
        <aside className="w-64 min-h-screen bg-[#101827] border-r border-[#243044] p-5">

            {/* Logo */}
            <div className="flex items-center gap-3 mb-10">
                <div className="bg-[#E50914] p-2 rounded-lg">
                    <Clapperboard size={24} />
                </div>

                <div>
                    <h1 className="text-xl font-bold">
                        Movie<span className="text-[#E50914]">List</span>
                    </h1>

                    <p className="text-xs text-gray-400">
                        Your personal cinema
                    </p>
                </div>
            </div>

            {/* Navigation */}
            <nav className="space-y-2">

                {navigationItems.map((item) => {
                    const Icon = item.icon;

                    return (
                        <NavLink
                            key={item.path}
                            to={item.path}
                            end={item.path === "/"}
                            className={({ isActive }) =>
                                `flex items-center gap-3 px-4 py-3 rounded-lg transition ${
                                    isActive
                                        ? "bg-[#E50914] text-white"
                                        : "text-gray-400 hover:bg-[#243044] hover:text-white"
                                }`
                            }
                        >
                            <Icon size={20} />

                            <span>{item.name}</span>
                        </NavLink>
                    );
                })}

            </nav>

        </aside>
    );
}

export default Sidebar;
