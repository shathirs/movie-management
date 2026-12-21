import { BrowserRouter, Routes, Route } from "react-router-dom";
import MainLayout from "./components/layout/MainLayout";

import Dashboard from "./pages/Dashboard";
import AllMovies from "./pages/AllMovies";
import Watchlist from "./pages/WatchList";
import Watched from "./pages/Watched";
import Favorites from "./pages/Favorites";
import MovieDetails from "./pages/MovieDetails";
import Statistics from "./pages/Statistics";

function App() {
    return (
        <BrowserRouter>
            <Routes>
                <Route element={<MainLayout />}>
                    <Route path="/" element={<Dashboard />} />
                    <Route path="/movies" element={<AllMovies />} />
                    <Route path="/watchlist" element={<Watchlist />} />
                    <Route path="/watched" element={<Watched />} />
                    <Route path="/favorites" element={<Favorites />} />
                    <Route path="/movies/:id" element={<MovieDetails />} />
                    <Route path="/statistics" element={<Statistics />} />
                </Route>
            </Routes>
        </BrowserRouter>
    );
}

export default App;
