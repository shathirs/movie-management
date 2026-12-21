import { Film } from "lucide-react";
import { Link } from "react-router-dom";

function EmptyState({
    title = "No movies found",
    message = "Your movie collection is currently empty.",
    showButton = false
}) {
    return (
        <div className="flex flex-col items-center justify-center rounded-xl border border-dashed border-gray-700 bg-[#243044]/50 px-6 py-16 text-center">

            <div className="mb-5 rounded-full bg-gray-700/50 p-5">
                <Film size={40} className="text-gray-400" />
            </div>

            <h2 className="text-xl font-semibold text-white">
                {title}
            </h2>

            <p className="mt-2 max-w-md text-sm text-gray-400">
                {message}
            </p>

            {showButton && (
                <Link
                    to="/movies"
                    className="mt-6 rounded-lg bg-red-600 px-5 py-3 font-semibold text-white transition hover:bg-red-700"
                >
                    Browse Movies
                </Link>
            )}

        </div>
    );
}

export default EmptyState;
