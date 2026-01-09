import { getMoviesByGenre, searchMulti } from "@/api/movie";
import MovieCard from "@/component/MovieCard";
import { MoviePopularData } from "@/types/movie/moviePopular";
import { TvShowPopularData } from "@/types/tv";

import Link from "next/link";
import { ArrowLeft } from "lucide-react";

type Props = {
  searchParams: Promise<{ [key: string]: string | string[] | undefined }>;
};

export default async function SearchPage({ searchParams }: Props) {
  const resolvedSearchParams = await searchParams;
  const q = resolvedSearchParams.q;
  const genreId = resolvedSearchParams.genre;
  const genreName = resolvedSearchParams.genreName;

  let results: (MoviePopularData | TvShowPopularData)[] = [];
  let title = "";

  if (q && typeof q === "string") {
    title = `Results for "${q}"`;
    const searchResults = await searchMulti(q);
    // Filter out people, keep only movie and tv
    results = searchResults.results.filter(
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      (item: any) => item.media_type === "movie" || item.media_type === "tv"
    ) as (MoviePopularData | TvShowPopularData)[];
  } else if (genreId && typeof genreId === "string") {
    title = typeof genreName === "string" ? `${genreName} Movies` : "Genre Results";
    const genreResults = await getMoviesByGenre(genreId);
    results = genreResults.results;
  }


  return (
    <div className="min-h-screen bg-black text-white pt-24 pb-10">
      <div className="container mx-auto px-6">
        <Link href="/" className="inline-flex items-center gap-2 text-gray-400 hover:text-white mb-6 transition">
          <ArrowLeft className="w-5 h-5" />
          Back to Home
        </Link>
        
        <h1 className="text-3xl font-bold mb-8 flex items-center gap-2">
          <span className="w-1 h-8 bg-primary rounded-full"></span>
          {title || "Search"}
        </h1>

        {results.length > 0 ? (
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-6">
            {results.map((item) => (
              <MovieCard key={item.id} movie={item} />
            ))}
          </div>
        ) : (
          <div className="text-center py-20 text-gray-400">
            <h2 className="text-xl">No results found</h2>
            <p className="mt-2">Try searching for something else</p>
          </div>
        )}
      </div>
    </div>
  );
}
