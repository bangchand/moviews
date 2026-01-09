"use client";

import Image from "next/image";
import Link from "next/link";
import { MoviePopularData } from "@/types/movie/moviePopular";
import { TvShowPopularData } from "@/types/tv";

type MediaItem = MoviePopularData | TvShowPopularData;

type Props = {
  movie: MediaItem; // Keeping prop name 'movie' for now to minimize breaking changes elsewhere, but logically it's an item
  index?: number;
  activeIndex?: number;
  onSelect?: () => void;
  className?: string;
};

export default function MovieCard({ movie: item, index, activeIndex, onSelect, className = "" }: Props) {
  // Determine title and compatibility
  const title = (item as MoviePopularData).title || (item as TvShowPopularData).name;
  const posterPath = item.poster_path;
  const isTvShow = (item as TvShowPopularData).name !== undefined && (item as MoviePopularData).title === undefined;
  
  // Check media_type safely
  const mediaType = (item as { media_type?: string }).media_type;
  const linkPath = mediaType === "tv" || isTvShow ? `/tv/${item.id}` : `/movie/${item.id}`;

  const imageUrl = posterPath
    ? `https://image.tmdb.org/t/p/w342${posterPath}`
    : "/placeholder.png";

  const isActive = index !== undefined && activeIndex !== undefined && index === activeIndex;

  return (
    <Link
      href={linkPath}
      onClick={onSelect}
      onMouseEnter={onSelect}
      className={`
        relative
        min-w-[140px] sm:min-w-[160px]
        shrink-0 cursor-pointer
        transition-all duration-300 rounded-xl
        active:scale-95
        ${
          isActive
            ? "scale-110 border-b-4 border-cyan-400 z-10"
            : "opacity-70 border-b-4 border-transparent hover:opacity-100 hover:scale-[1.05]"
        }
        ${className}
      `}
    >
      <div className="relative aspect-2/3 rounded-xl overflow-hidden hover:shadow-2xl hover:shadow-black/60">
        <Image
          src={imageUrl}
          alt={title}
          fill
          className="object-cover"
        />
        {/* Optional: Add badge for TV vs Movie if needed */}
        {(mediaType === 'tv' || isTvShow) && (
           <div className="absolute top-2 right-2 bg-black/60 px-2 py-0.5 rounded text-[10px] font-bold text-white backdrop-blur-sm">TV</div>
        )}
      </div>
    </Link>
  );
}
