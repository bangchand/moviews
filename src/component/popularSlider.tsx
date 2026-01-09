"use client";

import { ChevronLeft, ChevronRight } from "lucide-react";
import { useRef } from "react";
import { MoviePopularData } from "@/types/movie/moviePopular";
import { TvShowPopularData } from "@/types/tv";
import MovieCard from "@/component/MovieCard";

type MediaItem = MoviePopularData | TvShowPopularData;

type Props = {
  title?: string;
  movies: MediaItem[];
  activeIndex?: number;
  onSelect?: (index: number) => void;
};

export default function PopularSlider({
  title,
  movies,
  activeIndex,
  onSelect,
}: Props) {
  const sliderRef = useRef<HTMLDivElement>(null);

  const scroll = (direction: "left" | "right") => {
    sliderRef.current?.scrollBy({
      left: direction === "left" ? -320 : 320,
      behavior: "smooth",
    });
  };

  return (
    <div className="relative group space-y-4">
      {title && <h2 className="text-2xl font-bold px-4">{title}</h2>}
      
      <div className="relative">
        <button
          onClick={() => scroll("left")}
          className="
            absolute -left-3 top-1/2 -translate-y-1/2 z-10
            bg-black/50 backdrop-blur
            hover:bg-black/80
            p-3 rounded-full
            opacity-100 md:opacity-0 md:group-hover:opacity-100
            transition active:scale-90 transform
          "
        >
          <ChevronLeft />
        </button>

        <div
          ref={sliderRef}
          className="
            flex gap-3 md:gap-5 px-4 py-3
            overflow-x-auto scroll-smooth
            scrollbar-hide rounded-2xl
            snap-x snap-mandatory
          "
        >
          {movies.map((movie, index) => (
            <MovieCard
              key={movie.id}
              movie={movie}
              index={index}
              activeIndex={activeIndex}
              onSelect={onSelect ? () => onSelect(index) : undefined}
            />
          ))}
        </div>

        <button
          onClick={() => scroll("right")}
          className="
            absolute -right-3 top-1/2 -translate-y-1/2 z-10
            bg-black/50 backdrop-blur
            hover:bg-black/80
            p-3 rounded-full
            opacity-100 md:opacity-0 md:group-hover:opacity-100
            transition active:scale-90 transform
          "
        >
          <ChevronRight />
        </button>
      </div>
    </div>
  );
}
