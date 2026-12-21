import { useEffect, useState } from "react";
import { Link } from "react-router-dom";

import {
    Film,
    Eye,
    Star,
    Clock,
    Bookmark,
    Heart,
    PlayCircle,
    Plus
} from "lucide-react";

import { getStatistics } from "../services/statisticsService";

import Loading from "../components/common/Loading";
import ErrorMessage from "../components/common/ErrorMessage";

function Dashboard() {
    const [statistics, setStatistics] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    const fetchStatistics = async () => {
        try {
            setLoading(true);
            setError("");

            const response = await getStatistics();

            const stats =
                response?.data?.data ??
                response?.data ??
                response;

            setStatistics(stats);

        } catch (err) {
            console.error("Dashboard statistics error:", err);

            setError(
                err.response?.data?.message ||
                "Unable to load dashboard statistics."
            );

        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchStatistics();
    }, []);

    if (loading) {
        return <Loading />;
    }

    if (error) {
        return (
            <ErrorMessage
                message={error}
                onRetry={fetchStatistics}
            />
        );
    }

    const statCards = [
        {
            title: "Total Movies",
            value: statistics?.totalMovies ?? 0,
            icon: Film,
            color: "text-blue-400",
            background: "bg-blue-500/20"
        },
        {
            title: "Movies Watched",
            value: statistics?.watchedCount ?? 0,
            icon: Eye,
            color: "text-green-400",
            background: "bg-green-500/20"
        },
        {
            title: "Planned Movies",
            value: statistics?.plannedCount ?? 0,
            icon: Bookmark,
            color: "text-yellow-400",
            background: "bg-yellow-500/20"
        },
        {
            title: "Currently Watching",
            value: statistics?.watchingCount ?? 0,
            icon: PlayCircle,
            color: "text-purple-400",
            background: "bg-purple-500/20"
        },
        {
            title: "Average Rating",
            value: Number(statistics?.averageRating ?? 0).toFixed(1),
            icon: Star,
            color: "text-yellow-400",
            background: "bg-yellow-500/20"
        },
        {
            title: "Favorite Movies",
            value: statistics?.favoritesCount ?? 0,
            icon: Heart,
            color: "text-red-400",
            background: "bg-red-500/20"
        }
    ];

    const totalWatchTime = Number(statistics?.totalWatchTime ?? 0);

    const watchHours = Math.floor(totalWatchTime / 60);
    const watchMinutes = totalWatchTime % 60;

    return (
        <div className="space-y-8">

            {/* Welcome section */}
            <div className="flex flex-wrap items-center justify-between gap-4">

                <div>
                    <h1 className="text-3xl font-bold text-white">
                        Welcome to MovieVault
                    </h1>

                    <p className="mt-2 text-gray-400">
                        Keep track of your movies and explore your watching activity.
                    </p>
                </div>

                <Link
                    to="/movies"
                    className="flex items-center gap-2 rounded-lg bg-red-600 px-5 py-3 font-semibold text-white transition hover:bg-red-700"
                >
                    <Plus size={20} />
                    Add a Movie
                </Link>

            </div>

            {/* Statistics cards */}
            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-3">

                {statCards.map((card) => {
                    const Icon = card.icon;

                    return (
                        <div
                            key={card.title}
                            className="rounded-xl border border-gray-700 bg-[#243044] p-6 transition hover:border-gray-500"
                        >
                            <div className="flex items-center justify-between">

                                <div>
                                    <p className="text-sm text-gray-400">
                                        {card.title}
                                    </p>

                                    <h2 className="mt-3 text-3xl font-bold text-white">
                                        {card.value}
                                    </h2>
                                </div>

                                <div className={`rounded-lg p-3 ${card.background}`}>
                                    <Icon size={25} className={card.color} />
                                </div>

                            </div>
                        </div>
                    );
                })}

            </div>

            {/* Watch time section */}
            <div className="rounded-xl border border-gray-700 bg-[#243044] p-6">

                <div className="flex items-center gap-3">

                    <div className="rounded-lg bg-red-500/20 p-3">
                        <Clock size={25} className="text-red-400" />
                    </div>

                    <div>
                        <p className="text-sm text-gray-400">
                            Your Total Watching Time
                        </p>

                        <h2 className="mt-1 text-2xl font-bold text-white">
                            {watchHours} hours {watchMinutes} minutes
                        </h2>
                    </div>

                </div>

            </div>

            {/* Quick navigation */}
            <div>
                <h2 className="mb-5 text-xl font-bold text-white">
                    Quick Access
                </h2>

                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">

                    <Link
                        to="/movies"
                        className="rounded-xl border border-gray-700 bg-[#243044] p-5 transition hover:border-red-500"
                    >
                        <Film size={25} className="text-red-400" />
                        <h3 className="mt-4 font-semibold text-white">
                            All Movies
                        </h3>
                        <p className="mt-1 text-sm text-gray-400">
                            Browse your collection.
                        </p>
                    </Link>

                    <Link
                        to="/watchlist"
                        className="rounded-xl border border-gray-700 bg-[#243044] p-5 transition hover:border-red-500"
                    >
                        <Bookmark size={25} className="text-yellow-400" />
                        <h3 className="mt-4 font-semibold text-white">
                            Watchlist
                        </h3>
                        <p className="mt-1 text-sm text-gray-400">
                            Movies you plan to watch.
                        </p>
                    </Link>

                    <Link
                        to="/watched"
                        className="rounded-xl border border-gray-700 bg-[#243044] p-5 transition hover:border-red-500"
                    >
                        <Eye size={25} className="text-green-400" />
                        <h3 className="mt-4 font-semibold text-white">
                            Watched Movies
                        </h3>
                        <p className="mt-1 text-sm text-gray-400">
                            Review your watched movies.
                        </p>
                    </Link>

                    <Link
                        to="/favorites"
                        className="rounded-xl border border-gray-700 bg-[#243044] p-5 transition hover:border-red-500"
                    >
                        <Heart size={25} className="text-red-400" />
                        <h3 className="mt-4 font-semibold text-white">
                            Favorites
                        </h3>
                        <p className="mt-1 text-sm text-gray-400">
                            View your favorite movies.
                        </p>
                    </Link>

                </div>
            </div>

        </div>
    );
}

export default Dashboard;
