import { useEffect, useState } from "react";
import {
    Film,
    Eye,
    Clock,
    Star,
    Heart,
    CalendarDays
} from "lucide-react";

import { getStatistics } from "../services/statisticsService";
import Loading from "../components/common/Loading";
import ErrorMessage from "../components/common/ErrorMessage";

function Dashboard() {
    const [statistics, setStatistics] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    useEffect(() => {
        const fetchStatistics = async () => {
            try {
                setLoading(true);
                setError("");

                const response = await getStatistics();

                // Support either a direct object or an object
                // containing a data/statistics property.
                const data =
                    response.data ||
                    response.statistics ||
                    response;

                setStatistics(data);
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

        fetchStatistics();
    }, []);

    if (loading) {
        return <Loading />;
    }

    if (error) {
        return <ErrorMessage message={error} />;
    }

    const cards = [
        {
            title: "Total Movies",
            value: statistics?.totalMovies ?? 0,
            icon: Film
        },
        {
            title: "Watched Movies",
            value: statistics?.watchedCount ?? 0,
            icon: Eye
        },
        {
            title: "Planned Movies",
            value: statistics?.plannedCount ?? 0,
            icon: CalendarDays
        },
        {
            title: "Currently Watching",
            value: statistics?.watchingCount ?? 0,
            icon: Clock
        },
        {
            title: "Average Rating",
            value: Number(statistics?.averageRating ?? 0).toFixed(2),
            icon: Star
        },
        {
            title: "Favorites",
            value: statistics?.favoritesCount ?? 0,
            icon: Heart
        }
    ];

    return (
        <div className="space-y-8">

            <div>
                <h1 className="text-3xl font-bold">
                    Dashboard
                </h1>

                <p className="mt-2 text-gray-400">
                    Welcome to your personal movie management dashboard.
                </p>
            </div>

            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-3">

                {cards.map((card) => {
                    const Icon = card.icon;

                    return (
                        <div
                            key={card.title}
                            className="rounded-xl border border-gray-700 bg-[#243044] p-6"
                        >
                            <div className="flex items-center justify-between">
                                <div>
                                    <p className="text-sm text-gray-400">
                                        {card.title}
                                    </p>

                                    <h2 className="mt-3 text-3xl font-bold">
                                        {card.value}
                                    </h2>
                                </div>

                                <div className="rounded-lg bg-red-600/15 p-3">
                                    <Icon
                                        size={25}
                                        className="text-red-500"
                                    />
                                </div>
                            </div>
                        </div>
                    );
                })}

            </div>

            <div className="rounded-xl border border-gray-700 bg-[#243044] p-6">
                <h2 className="text-xl font-semibold">
                    Your Movie Journey
                </h2>

                <p className="mt-3 text-gray-400">
                    You have watched{" "}
                    <span className="font-bold text-white">
                        {statistics?.watchedCount ?? 0}
                    </span>{" "}
                    movies out of{" "}
                    <span className="font-bold text-white">
                        {statistics?.totalMovies ?? 0}
                    </span>{" "}
                    movies in your collection.
                </p>
            </div>

        </div>
    );
}

export default Dashboard;
