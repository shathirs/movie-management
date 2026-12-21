import { useEffect, useState } from "react";

import {
    ResponsiveContainer,
    PieChart,
    Pie,
    Cell,
    Tooltip,
    Legend,
    BarChart,
    Bar,
    XAxis,
    YAxis,
    CartesianGrid
} from "recharts";

import {
    Film,
    Eye,
    Star,
    Clock
} from "lucide-react";

import { getStatistics } from "../services/statisticsService";
import Loading from "../components/common/Loading";
import ErrorMessage from "../components/common/ErrorMessage";

const CHART_COLORS = [
    "#E50914",
    "#3B82F6",
    "#22C55E",
    "#F59E0B",
    "#A855F7",
    "#06B6D4",
    "#EC4899",
    "#84CC16"
];

function Statistics() {
    const [statistics, setStatistics] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    useEffect(() => {
        const fetchStatistics = async () => {
            try {
                setLoading(true);
                setError("");

                const response = await getStatistics();

                // Support the usual API response formats
                const stats =
                    response?.data?.data ??
                    response?.data ??
                    response;

                setStatistics(stats);

            } catch (err) {
                console.error("Statistics error:", err);

                setError(
                    err.response?.data?.message ||
                    "Unable to load statistics."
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

    if (!statistics) {
        return (
            <ErrorMessage message="No statistics are available." />
        );
    }

    // Prepare genre chart data
    const genreData = Array.isArray(statistics.genreDistribution)
        ? statistics.genreDistribution.map((item) => ({
            name: item.genre || item._id || item.name || "Other",
            value: Number(item.count ?? item.total ?? item.value ?? 0)
        }))
        : [];

    // Prepare monthly viewing activity chart data
    const activitySource =
        statistics.monthlyViewingActivity ||
        statistics.viewingActivity ||
        [];

    const activityData = Array.isArray(activitySource)
        ? activitySource.map((item) => ({
            month: item.month || item._id || item.label || "Unknown",
            movies: Number(
                item.count ??
                item.watchedCount ??
                item.total ??
                item.value ??
                0
            )
        }))
        : [];

    // Calculate total watch time
    const totalWatchTime = Number(statistics.totalWatchTime || 0);

    const watchHours =
        Number(statistics.totalWatchTimeHours ??
            statistics.watchTimeHours ??
            Math.floor(totalWatchTime / 60));

    const watchMinutes =
        Number(statistics.totalWatchTimeMinutes ??
            statistics.watchTimeMinutes ??
            totalWatchTime % 60);

    // Reusable statistics card
    const StatCard = ({ title, value, icon: Icon, color }) => (
        <div className="rounded-xl border border-gray-700 bg-[#243044] p-6">

            <div className="flex items-center justify-between">

                <div>
                    <p className="text-sm text-gray-400">
                        {title}
                    </p>

                    <h2 className="mt-3 text-3xl font-bold text-white">
                        {value}
                    </h2>
                </div>

                <div className={`rounded-lg p-3 ${color}`}>
                    <Icon size={25} />
                </div>

            </div>

        </div>
    );

    return (
        <div className="space-y-8">

            {/* Page heading */}
            <div>
                <h1 className="text-3xl font-bold text-white">
                    Statistics
                </h1>

                <p className="mt-2 text-gray-400">
                    Explore your movie watching habits and collection statistics.
                </p>
            </div>

            {/* Statistics cards */}
            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-4">

                <StatCard
                    title="Total Movies"
                    value={statistics.totalMovies ?? 0}
                    icon={Film}
                    color="bg-blue-500/20 text-blue-400"
                />

                <StatCard
                    title="Movies Watched"
                    value={statistics.watchedCount ?? 0}
                    icon={Eye}
                    color="bg-green-500/20 text-green-400"
                />

                <StatCard
                    title="Average Rating"
                    value={Number(statistics.averageRating ?? 0).toFixed(1)}
                    icon={Star}
                    color="bg-yellow-500/20 text-yellow-400"
                />

                <StatCard
                    title="Total Watch Time"
                    value={`${watchHours}h ${watchMinutes}m`}
                    icon={Clock}
                    color="bg-red-500/20 text-red-400"
                />

            </div>

            {/* Charts */}
            <div className="grid grid-cols-1 gap-6 xl:grid-cols-2">

                {/* Genre distribution */}
                <div className="rounded-xl border border-gray-700 bg-[#243044] p-6">

                    <h2 className="mb-6 text-xl font-semibold text-white">
                        Genre Distribution
                    </h2>

                    {genreData.length > 0 ? (
                        <div className="h-[320px]">

                            <ResponsiveContainer width="100%" height="100%">
                                <PieChart>

                                    <Pie
                                        data={genreData}
                                        dataKey="value"
                                        nameKey="name"
                                        cx="50%"
                                        cy="50%"
                                        outerRadius={105}
                                        label
                                    >
                                        {genreData.map((entry, index) => (
                                            <Cell
                                                key={`genre-${index}`}
                                                fill={CHART_COLORS[index % CHART_COLORS.length]}
                                            />
                                        ))}
                                    </Pie>

                                    <Tooltip
                                        contentStyle={{
                                            backgroundColor: "#101827",
                                            border: "1px solid #374151",
                                            borderRadius: "8px",
                                            color: "#ffffff"
                                        }}
                                    />

                                    <Legend />

                                </PieChart>
                            </ResponsiveContainer>

                        </div>
                    ) : (
                        <p className="py-20 text-center text-gray-400">
                            No genre data available yet.
                        </p>
                    )}

                </div>

                {/* Monthly viewing activity */}
                <div className="rounded-xl border border-gray-700 bg-[#243044] p-6">

                    <h2 className="mb-6 text-xl font-semibold text-white">
                        Monthly Viewing Activity
                    </h2>

                    {activityData.length > 0 ? (
                        <div className="h-[320px]">

                            <ResponsiveContainer width="100%" height="100%">
                                <BarChart data={activityData}>

                                    <CartesianGrid
                                        strokeDasharray="3 3"
                                        stroke="#374151"
                                    />

                                    <XAxis
                                        dataKey="month"
                                        stroke="#9CA3AF"
                                    />

                                    <YAxis
                                        allowDecimals={false}
                                        stroke="#9CA3AF"
                                    />

                                    <Tooltip
                                        contentStyle={{
                                            backgroundColor: "#101827",
                                            border: "1px solid #374151",
                                            borderRadius: "8px",
                                            color: "#ffffff"
                                        }}
                                    />

                                    <Bar
                                        dataKey="movies"
                                        name="Movies Watched"
                                        fill="#E50914"
                                        radius={[6, 6, 0, 0]}
                                    />

                                </BarChart>
                            </ResponsiveContainer>

                        </div>
                    ) : (
                        <p className="py-20 text-center text-gray-400">
                            No viewing activity available yet.
                        </p>
                    )}

                </div>

            </div>

            {/* Additional statistics */}
            <div className="rounded-xl border border-gray-700 bg-[#243044] p-6">

                <h2 className="mb-5 text-xl font-semibold text-white">
                    Collection Overview
                </h2>

                <div className="grid grid-cols-1 gap-5 sm:grid-cols-3">

                    <div>
                        <p className="text-sm text-gray-400">
                            Planned Movies
                        </p>

                        <p className="mt-2 text-2xl font-bold text-white">
                            {statistics.plannedCount ?? 0}
                        </p>
                    </div>

                    <div>
                        <p className="text-sm text-gray-400">
                            Currently Watching
                        </p>

                        <p className="mt-2 text-2xl font-bold text-white">
                            {statistics.watchingCount ?? 0}
                        </p>
                    </div>

                    <div>
                        <p className="text-sm text-gray-400">
                            Favorite Movies
                        </p>

                        <p className="mt-2 text-2xl font-bold text-white">
                            {statistics.favoritesCount ?? 0}
                        </p>
                    </div>

                </div>

            </div>

        </div>
    );
}

export default Statistics;
