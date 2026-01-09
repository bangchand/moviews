import { getMovieDetail, getMovieTranslations, getMovieVideos } from "@/api/movie";
import Image from "next/image";
import Link from "next/link";
import { Star, Clock, Calendar } from "lucide-react";
import MovieControls from "@/component/MovieControls";

type Params = Promise<{ id: string }>;

export async function generateMetadata({ params }: { params: Params }) {
  const { id } = await params;
  const movie = await getMovieDetail(id);

  return {
    title: movie.title,
    description: movie.overview,
    openGraph: {
      title: movie.title,
      description: movie.overview,
      images: [
        {
          url: `https://image.tmdb.org/t/p/w1280${movie.backdrop_path}`,
          width: 1280,
          height: 720,
          alt: movie.title,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: movie.title,
      description: movie.overview,
      images: [`https://image.tmdb.org/t/p/w1280${movie.backdrop_path}`],
    },
  };
}

export default async function MovieDetailPage({ params }: { params: Params }) {
  const { id } = await params;
  const movie = await getMovieDetail(id);
  const translations = await getMovieTranslations(id);
  const videos = await getMovieVideos(id);

  const backdropUrl = movie.backdrop_path
    ? `https://image.tmdb.org/t/p/original${movie.backdrop_path}`
    : "/placeholder-backdrop.jpg";

  const posterUrl = movie.poster_path
    ? `https://image.tmdb.org/t/p/w500${movie.poster_path}`
    : "/placeholder.png";

  return (
    <div className="min-h-screen bg-black text-white pb-20">
      {/* Hero / Backdrop (Visual Only) */}
      <div className="relative h-[40vh] md:h-[50vh] w-full pt-16 md:pt-0">
        <Image
          src={backdropUrl}
          alt={movie.title}
          fill
          className="object-cover opacity-50"
          priority
        />
        <div className="absolute inset-0 bg-linear-to-t from-black via-transparent to-transparent" />
        <div className="absolute inset-0 bg-linear-to-r from-black/20 via-transparent to-transparent" />
      </div>

      {/* Main Content Container */}
      <div className="container mx-auto px-6 -mt-32 relative z-10">
        <div className="grid md:grid-cols-[300px_1fr] gap-12">
          
          {/* Left Column: Poster */}
          <div className="hidden md:block relative h-[450px] rounded-xl overflow-hidden shadow-2xl ring-1 ring-white/10 shrink-0">
            <Image
              src={posterUrl}
              alt={movie.title}
              fill
              className="object-cover"
            />
          </div>

          {/* Right Column: Title, Controls, Details */}
          <div className="flex flex-col pt-4 md:pt-0">
            
            {/* Interactive Controls (Back, Watchlist, Trailer) */}
            <MovieControls movieId={movie.id} videos={videos} />

            {/* Title & Tagline */}
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-4 drop-shadow-lg leading-tight">
              {movie.title}
            </h1>
            {movie.tagline && (
              <p className="text-xl text-gray-300 italic mb-6">
                &ldquo;{movie.tagline}&rdquo;
              </p>
            )}

            {/* Metadata Badges */}
            <div className="flex flex-wrap gap-4 items-center text-sm md:text-base mb-8">
              <span className="flex items-center gap-1 bg-white/10 px-3 py-1 rounded-full backdrop-blur-md border border-white/,10">
                <Star className="w-5 h-5 text-yellow-500 fill-yellow-500" />
                {movie.vote_average.toFixed(1)}
              </span>
              <span className="flex items-center gap-1 bg-white/10 px-3 py-1 rounded-full backdrop-blur-md border border-white/10">
                <Clock className="w-4 h-4 text-gray-300" />
                {movie.runtime} min
              </span>
              <span className="flex items-center gap-1 bg-white/10 px-3 py-1 rounded-full backdrop-blur-md border border-white/10">
                <Calendar className="w-4 h-4 text-gray-300" />
                {new Date(movie.release_date).getFullYear()}
              </span>
              
              <div className="flex gap-2 flex-wrap">
                {movie.genres.map((genre) => (
                  <Link 
                    key={genre.id} 
                    href={`/search?genre=${genre.id}&genreName=${encodeURIComponent(genre.name)}`}
                    className="bg-primary/20 text-primary px-3 py-1 rounded-full text-sm font-medium backdrop-blur-sm border border-primary/20 hover:bg-primary hover:text-white transition"
                  >
                    {genre.name}
                  </Link>
                ))}
              </div>
            </div>

            {/* Content Details */}
            <div className="space-y-10">
              <section>
                <h2 className="text-2xl font-bold mb-4 flex items-center gap-2">
                  <span className="w-1 h-8 bg-primary rounded-full"></span>
                  Overview
                </h2>
                <p className="text-gray-300 leading-relaxed text-lg text-justify md:text-left">
                  {movie.overview}
                </p>
              </section>

              <section className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6">
                <div className="bg-white/5 p-4 rounded-xl border border-white/5 hover:bg-white/10 transition">
                  <h3 className="font-semibold text-gray-400 mb-1 text-sm uppercase tracking-wider">Status</h3>
                  <p className="font-medium text-lg">{movie.status}</p>
                </div>
                <div className="bg-white/5 p-4 rounded-xl border border-white/5 hover:bg-white/10 transition">
                  <h3 className="font-semibold text-gray-400 mb-1 text-sm uppercase tracking-wider">Budget</h3>
                  <p className="font-medium text-lg">${movie.budget.toLocaleString()}</p>
                </div>
                <div className="bg-white/5 p-4 rounded-xl border border-white/5 hover:bg-white/10 transition">
                  <h3 className="font-semibold text-gray-400 mb-1 text-sm uppercase tracking-wider">Revenue</h3>
                  <p className="font-medium text-lg">${movie.revenue.toLocaleString()}</p>
                </div>
                <div className="bg-white/5 p-4 rounded-xl border border-white/5 hover:bg-white/10 transition">
                   <h3 className="font-semibold text-gray-400 mb-1 text-sm uppercase tracking-wider">Language</h3>
                   <p className="font-medium text-lg uppercase">{movie.production_countries[0]?.iso_3166_1 || "N/A"}</p>
                </div>
              </section>

              {movie.production_companies.length > 0 && (
                <section>
                  <h3 className="font-semibold text-gray-400 mb-4 text-sm uppercase tracking-wider">Production Companies</h3>
                  <div className="flex flex-wrap gap-6 items-center bg-white/5 p-6 rounded-xl border border-white/5">
                    {movie.production_companies.map(c => (
                       <div key={c.id} className="flex items-center gap-3" title={c.name}>
                          {c.logo_path && (
                            <div className="relative w-12 h-8 opacity-70 hover:opacity-100 transition">
                               <Image 
                                 src={`https://image.tmdb.org/t/p/w200${c.logo_path}`} 
                                 alt={c.name} 
                                 fill 
                                 className="object-contain invert" 
                               />
                            </div>
                          )}
                          {!c.logo_path && <span className="font-medium text-gray-300">{c.name}</span>}
                       </div>
                    ))}
                  </div>
                </section>
              )}

              {/* Translations */}
              <section>
                <h2 className="text-2xl font-bold mb-4 flex items-center gap-2">
                   <span className="w-1 h-8 bg-primary rounded-full"></span>
                   Available Translations
                </h2>
                <div className="flex flex-wrap gap-2">
                  {translations.translations.map((t) => (
                    <span key={`${t.iso_639_1}-${t.iso_3166_1}`} className="text-xs font-mono bg-white/5 text-gray-400 px-2 py-1 rounded border border-white/5 hover:bg-white/10 transition cursor-default">
                      {t.iso_639_1.toUpperCase()}
                    </span>
                  ))}
                </div>
              </section>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
