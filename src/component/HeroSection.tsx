"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { MoviePopularData } from "@/types/movie/moviePopular";
import { TvShowPopularData } from "@/types/tv";

type MediaItem = MoviePopularData | TvShowPopularData;

type Props = {
  movies: MediaItem[]; // Accepts mixed content
};

export default function HeroSection({ movies }: Props) {
  const [movie, setMovie] = useState<MediaItem | null>(null);

  useEffect(() => {
    if (movies.length > 0) {
      const random = movies[Math.floor(Math.random() * movies.length)];
      // eslint-disable-next-line react-hooks/set-state-in-effect
      setMovie(random);
    }
  }, [movies]);

  if (!movie) return null;

  const backdropUrl = movie.backdrop_path
    ? `https://image.tmdb.org/t/p/original${movie.backdrop_path}`
    : "/placeholder-backdrop.jpg";
    
  // Determine title and link
  const title = (movie as MoviePopularData).title || (movie as TvShowPopularData).name;
  const isTv = (movie as TvShowPopularData).name !== undefined && (movie as MoviePopularData).title === undefined;
  const linkPath = isTv ? `/tv/${movie.id}` : `/movie/${movie.id}`;

  return (
    <div className="relative h-[80vh] w-full">
      <div className="absolute inset-0">
        <Image
          src={backdropUrl}
          alt={title}
          fill
          className="object-cover opacity-60"
          priority
        />
        <div className="absolute inset-0 bg-linear-to-t from-black via-transparent to-transparent" />
        <div className="absolute inset-0 bg-linear-to-r from-black/80 via-black/40 to-transparent" />
      </div>

      <div className="relative z-10 container mx-auto px-6 h-full flex flex-col justify-center">
        <div className="max-w-2xl space-y-6">
          <h1 className="text-5xl md:text-7xl font-bold leading-tight drop-shadow-2xl">
            {title}
          </h1>
          <p className="text-xl text-gray-200 line-clamp-3 drop-shadow-lg">
            {movie.overview}
          </p>
          <div className="flex gap-4 pt-4">
            <Link
              href={linkPath}
              className="bg-primary text-white px-8 py-3 rounded-full font-bold text-lg hover:bg-teal-600 transition shadow-lg shadow-primary/30 active:scale-95 transform"
            >
              More Info
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
