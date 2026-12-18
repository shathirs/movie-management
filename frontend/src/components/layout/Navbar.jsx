import { Plus, Search } from "lucide-react";
import { useNavigate } from "react-router-dom";

function Navbar() {
    const navigate = useNavigate();

    return (
        <header className="h-20 bg-[#101827] border-b border-[#243044] flex items-center justify-between px-8">

            <div>
                <h2 className="text-xl font-semibold">
                    Movie Collection
                </h2>

                <p className="text-sm text-gray-400">
                    Manage your personal movie library
                </p>
            </div>

            <div className="flex items-center gap-4">

                <button
                    className="flex items-center gap-2 bg-[#243044] px-4 py-2 rounded-lg text-gray-300"
                    onClick={() => navigate("/movies")}
                >
                    <Search size={18} />
                    Browse Movies
                </button>

                <button
                    onClick={() => navigate("/movies?add=true")}
                    className="flex items-center gap-2 bg-[#E50914] hover:bg-red-700 px-4 py-2 rounded-lg text-white transition"
                >
                    <Plus size={18} />
                    Add Movie
                </button>

            </div>

        </header>
    );
}

export default Navbar;
