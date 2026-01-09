"use client";

import { useEffect, useState } from "react";
import { getAccountDetails, getWatchlistMovies } from "@/api/account";
import MovieCard from "@/component/MovieCard";
import Breadcrumb from "@/component/Breadcrumb";
import Skeleton from "@/component/Skeleton";
import { MoviePopularData } from "@/types/movie/moviePopular";
import Link from "next/link";

export default function WatchlistPage() {
  const [movies, setMovies] = useState<MoviePopularData[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchData = async () => {
      const sessionId = localStorage.getItem("tmdb_session_id");
      
      if (!sessionId) {
        setError("Please login to view your watchlist");
        setLoading(false);
        return;
      }

      try {
        const user = await getAccountDetails(sessionId);
        const data = await getWatchlistMovies(user.id, sessionId);
        setMovies(data.results);
      } catch (err) {
        console.error(err);
        setError("Failed to fetch watchlist");
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  if (loading) {
     return (
        <div className="min-h-screen bg-black text-white pt-32 pb-20">
          <div className="container mx-auto px-6">
             <Breadcrumb items={[{ label: "Watchlist", href: "/watchlist" }]} />
             <h1 className="text-3xl font-bold mb-8 text-white">My Watchlist</h1>
             <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-6">
                {[...Array(5)].map((_, i) => (
                    <Skeleton key={i} className="aspect-2/3 rounded-xl" />
                ))}
             </div>
          </div>
        </div>
     );
  }

  if (error) {
    return (
      <div className="min-h-screen bg-black text-white pt-32 pb-20 text-center">
        <div className="container mx-auto px-6">
          <h1 className="text-3xl font-bold mb-4 text-white">My Watchlist</h1>
          <p className="text-red-500 mb-4">{error}</p>
          {!localStorage.getItem("tmdb_session_id") && (
             <p className="text-gray-400">Please use the Login button in the navbar.</p>
          )}
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-black text-white pt-32 pb-20">
      <div className="container mx-auto px-6">
        <Breadcrumb items={[{ label: "Watchlist", href: "/watchlist" }]} />
        
        <h1 className="text-3xl font-bold mb-8 text-white">
          My Watchlist <span className="text-gray-500 text-lg font-normal">({movies.length})</span>
        </h1>

        {movies.length === 0 ? (
          <div className="text-center text-gray-400 py-20 bg-white/5 rounded-2xl border border-white/10">
            <p className="text-xl mb-4">Your watchlist is empty.</p>
            <Link href="/" className="text-primary hover:underline">
              Browse movies to add some!
            </Link>
          </div>
        ) : (
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-6">
            {movies.map((movie) => (
              <MovieCard 
                key={movie.id} 
                movie={movie} 
                className="w-full min-w-0!" 
              />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
