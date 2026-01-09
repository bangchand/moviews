"use client"

import { useCallback, useEffect, useRef, useState } from "react";
import Image from "next/image";
import { MoviePopularData } from "@/types/movie/moviePopular";
import { TvShowPopularData } from "@/types/tv";
import PopularSlider from "@/component/popularSlider";
import { Play, Bookmark, Star, Check } from "lucide-react";
import Link from "next/link";
import { addToWatchlist, getAccountDetails, getAccountStates } from "@/api/account";

type MediaItem = MoviePopularData | TvShowPopularData;

type Props = {
  movies: MediaItem[];
};

export default function MovieDetailClient({ movies }: Props) {
  /* eslint-disable react-hooks/exhaustive-deps */
  const [activeIndex, setActiveIndex] = useState(0);
  const [displayIndex, setDisplayIndex] = useState(0);
  const [isFading, setIsFading] = useState(false);
  const [inWatchlist, setInWatchlist] = useState(false);

  const timerRef = useRef<NodeJS.Timeout | null>(null);

  const activeMovie = movies[displayIndex];

  const stopAutoPlay = useCallback(() => {
    if (timerRef.current) clearInterval(timerRef.current);
  }, []);

  const startAutoPlay = useCallback(() => {
    stopAutoPlay();
    timerRef.current = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % movies.length);
    }, 5000);
  }, [movies.length, stopAutoPlay]);

  const handleSelectMovie = (index: number) => {
    setActiveIndex(index);
    startAutoPlay();
  };

  // Switch movie with fade
  useEffect(() => {
    if (activeIndex === displayIndex) return;

    // eslint-disable-next-line react-hooks/set-state-in-effect
    setIsFading(true);

    const timeout = setTimeout(() => {
      setDisplayIndex(activeIndex);
      setIsFading(false);
    }, 300); 

    return () => clearTimeout(timeout);
  }, [activeIndex, displayIndex]);

  // Autoplay lifecycle
  useEffect(() => {
    startAutoPlay();
    return stopAutoPlay;
  }, [startAutoPlay, stopAutoPlay]);

  // Check Watchlist Status whenever activeMovie changes
  useEffect(() => {
    if (!activeMovie) return;
    
    // Read session directly to avoid state loops or strict mode double-firing
    const sessionId = localStorage.getItem("tmdb_session_id");
    if (sessionId) {
      const mediaType = (activeMovie as TvShowPopularData).name ? "tv" : "movie";
      
      getAccountStates(activeMovie.id, sessionId, mediaType)
        .then(res => setInWatchlist(res.watchlist))
        .catch(err => console.error("Failed to check watchlist status", err));
    } else {
      setInWatchlist(false);
    }
  }, [activeMovie]);

  const handleWatchlistToggle = async () => {
    const sessionId = localStorage.getItem("tmdb_session_id");
    if (!sessionId) {
      alert("Please login to add to watchlist!");
      return;
    }
    if (!activeMovie) return;

    try {
      const user = await getAccountDetails(sessionId);
      const mediaType = (activeMovie as TvShowPopularData).name ? "tv" : "movie";
      
      await addToWatchlist(user.id, sessionId, activeMovie.id, mediaType, !inWatchlist);
      setInWatchlist(!inWatchlist);
    } catch (error) {
      console.error("Failed to update watchlist", error);
    }
  };

  if (!activeMovie) return null;

  const backdropUrl = activeMovie.backdrop_path
    ? `https://image.tmdb.org/t/p/original${activeMovie.backdrop_path}`
    : "/placeholder-backdrop.jpg";

  const posterUrl = activeMovie.poster_path
    ? `https://image.tmdb.org/t/p/original${activeMovie.poster_path}`
    : "/placeholder.png";
    
  // Safety checks
  const title = (activeMovie as MoviePopularData).title || (activeMovie as TvShowPopularData).name;
  const releaseDate = (activeMovie as MoviePopularData).release_date || (activeMovie as TvShowPopularData).first_air_date;
  const year = releaseDate ? new Date(releaseDate).getFullYear() : "N/A";
  
  // Link path
  const isTv = (activeMovie as TvShowPopularData).name !== undefined;
  const linkPath = isTv ? `/tv/${activeMovie.id}` : `/movie/${activeMovie.id}`;

  return (
    <>
      {/* HERO */}
      <section
        className="relative h-screen overflow-hidden"
        onMouseEnter={stopAutoPlay}
        onMouseLeave={startAutoPlay}
      >
        <div className="absolute inset-0">
          {/* Desktop Backdrop */}
          <div className="hidden md:block w-full h-full relative">
            <Image
              src={backdropUrl}
              alt={title}
              fill
              priority
              className={`
                object-cover
                transition-opacity duration-700 ease-in-out
                ${isFading ? "opacity-0" : "opacity-100"}
              `}
            />
          </div>

          {/* Mobile Poster */}
          <div className="block md:hidden w-full h-full relative">
            <Image
              src={posterUrl}
              alt={title}
              fill
              priority
              className={`
                object-cover
                transition-opacity duration-700 ease-in-out
                ${isFading ? "opacity-0" : "opacity-100"}
              `}
            />
          </div>

          <div className="absolute inset-0 bg-linear-to-r from-black via-black/60 to-transparent" />
          <div className="absolute inset-0 bg-linear-to-t from-black via-transparent to-transparent" />
        </div>

        <div className="relative container mx-auto px-6 h-full flex items-center">
          <div className="max-w-2xl transition-all duration-500">
            <h1 className="text-5xl md:text-6xl font-bold mb-4 drop-shadow-lg">
              {title}
            </h1>

            <div className="flex items-center gap-4 mb-6">
              <span className="flex items-center gap-1 bg-black/20 backdrop-blur-md px-2 py-1 rounded-md">
                <Star className="w-5 h-5 fill-yellow-500 text-yellow-500" />
                {activeMovie.vote_average.toFixed(1)}
              </span>
              <span className="bg-black/20 backdrop-blur-md px-2 py-1 rounded-md">{year}</span>
            </div>

            <p className="text-gray-300 mb-8 text-lg leading-relaxed line-clamp-3 drop-shadow-md">
              {activeMovie.overview}
            </p>

            <div className="flex items-center gap-4">
              <Link 
                href={linkPath}
                className="bg-white text-black px-8 py-3 rounded-full flex items-center gap-2 hover:bg-gray-200 transition"
              >
                <Play className="w-5 h-5 fill-black" />
                Watch
              </Link>
              {/* <button className="bg-cyan-500 text-white p-3 rounded-full hover:bg-cyan-600 transition">
                <Plus />
              </button> */}
              
              <button 
                onClick={handleWatchlistToggle}
                className={`
                  p-3 rounded-full backdrop-blur-sm transition
                  ${inWatchlist 
                    ? "bg-green-600 text-white hover:bg-green-700" 
                    : "bg-white/20 text-white hover:bg-white/30"
                  }
                `}
                title={inWatchlist ? "Remove from Watchlist" : "Add to Watchlist"}
              >
                {inWatchlist ? <Check className="w-6 h-6" /> : <Bookmark className="w-6 h-6" />}
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* SLIDER (TIDAK DIUBAH) */}
      <section className="relative -mt-32 z-10 pb-20">
        <div className="container mx-auto px-6">
          <PopularSlider
            movies={movies}
            activeIndex={activeIndex}
            onSelect={handleSelectMovie}
          />
        </div>
      </section>
    </>
  );
}
