import { getTvDetail, getTvVideos } from "@/api/tv";
import Image from "next/image";
import Link from "next/link";
import { Star, Calendar, Tv } from "lucide-react";
import MovieControls from "@/component/MovieControls";

type Params = Promise<{ id: string }>;

export async function generateMetadata({ params }: { params: Params }) {
  const { id } = await params;
  const tv = await getTvDetail(id);

  return {
    title: tv.name,
    description: tv.overview,
    openGraph: {
      title: tv.name,
      description: tv.overview,
      images: [
        {
          url: `https://image.tmdb.org/t/p/w1280${tv.backdrop_path}`,
          width: 1280,
          height: 720,
          alt: tv.name,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: tv.name,
      description: tv.overview,
      images: [`https://image.tmdb.org/t/p/w1280${tv.backdrop_path}`],
    },
  };
}

export default async function TvDetailPage({ params }: { params: Params }) {
  const { id } = await params;
  const tv = await getTvDetail(id);
  const videos = await getTvVideos(id);

  const backdropUrl = tv.backdrop_path
    ? `https://image.tmdb.org/t/p/original${tv.backdrop_path}`
    : "/placeholder-backdrop.jpg";

  const posterUrl = tv.poster_path
    ? `https://image.tmdb.org/t/p/w500${tv.poster_path}`
    : "/placeholder.png";

  return (
    <div className="min-h-screen bg-black text-white pb-20">
      {/* Hero / Backdrop */}
      <div className="relative h-[40vh] md:h-[50vh] w-full pt-16 md:pt-0">
        <Image
          src={backdropUrl}
          alt={tv.name}
          fill
          className="object-cover opacity-50"
          priority
        />
        <div className="absolute inset-0 bg-linear-to-t from-black via-transparent to-transparent" />
        <div className="absolute inset-0 bg-linear-to-r from-black/20 via-transparent to-transparent" />
      </div>

      {/* Main Content */}
      <div className="container mx-auto px-6 -mt-32 relative z-10">
        <div className="grid md:grid-cols-[300px_1fr] gap-12">
          
          {/* Left Column: Poster */}
          <div className="hidden md:block relative h-[450px] rounded-xl overflow-hidden shadow-2xl ring-1 ring-white/10 shrink-0">
            <Image
              src={posterUrl}
              alt={tv.name}
              fill
              className="object-cover"
            />
          </div>

          {/* Right Column */}
          <div className="flex flex-col pt-4 md:pt-0">
            {/* Controls */}
            <MovieControls movieId={tv.id} videos={videos} mediaType="tv" /> 

            {/* Title */}
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-4 drop-shadow-lg leading-tight">
              {tv.name}
            </h1>
            {tv.tagline && (
              <p className="text-xl text-gray-300 italic mb-6">
                &ldquo;{tv.tagline}&rdquo;
              </p>
            )}

            {/* Badges */}
            <div className="flex flex-wrap gap-4 items-center text-sm md:text-base mb-8">
               <span className="flex items-center gap-1 bg-white/10 px-3 py-1 rounded-full backdrop-blur-md border border-white/10">
                <Star className="w-5 h-5 text-yellow-500 fill-yellow-500" />
                {tv.vote_average.toFixed(1)}
              </span>
              <span className="flex items-center gap-1 bg-white/10 px-3 py-1 rounded-full backdrop-blur-md border border-white/10">
                <Tv className="w-4 h-4 text-gray-300" />
                {tv.number_of_seasons} Seasons
              </span>
              <span className="flex items-center gap-1 bg-white/10 px-3 py-1 rounded-full backdrop-blur-md border border-white/10">
                <Calendar className="w-4 h-4 text-gray-300" />
                {new Date(tv.first_air_date).getFullYear()}
              </span>
              <div className="flex gap-2 flex-wrap">
                {tv.genres.map((genre) => (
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

            {/* Details */}
            <div className="space-y-10 max-w-screen">
              <section>
                <h2 className="text-2xl font-bold mb-4 flex items-center gap-2">
                  <span className="w-1 h-8 bg-primary rounded-full"></span>
                  Overview
                </h2>
                <p className="text-gray-300 leading-relaxed text-lg text-justify md:text-left pr-4 sm:pr-0">
                  {tv.overview}
                </p>
              </section>

              <section className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6 max-w-sm sm:max-w-lg md:max-w-none pr-4 sm:pr-0">
                 <div className="bg-white/5 p-4 rounded-xl border border-white/5">
                  <h3 className="font-semibold text-gray-400 mb-1 text-sm uppercase tracking-wider">Status</h3>
                  <p className="font-medium text-lg">{tv.status}</p>
                </div>
                <div className="bg-white/5 p-4 rounded-xl border border-white/5">
                  <h3 className="font-semibold text-gray-400 mb-1 text-sm uppercase tracking-wider">Episodes</h3>
                  <p className="font-medium text-lg">{tv.number_of_episodes}</p>
                </div>
                 <div className="bg-white/5 p-4 rounded-xl border border-white/5">
                  <h3 className="font-semibold text-gray-400 mb-1 text-sm uppercase tracking-wider">Type</h3>
                  <p className="font-medium text-lg">{tv.type}</p>
                </div>
                <div className="bg-white/5 p-4 rounded-xl border border-white/5">
                   <h3 className="font-semibold text-gray-400 mb-1 text-sm uppercase tracking-wider">Language</h3>
                   <p className="font-medium text-lg uppercase">{tv.original_language}</p>
                </div>
              </section>

              {/* Seasons */}
              <section className="max-w-sm sm:max-w-lg md:max-w-none pr-4 sm:pr-0">
                 <h2 className="text-2xl font-bold mb-6 flex items-center gap-2">
                  <span className="w-1 h-8 bg-primary rounded-full"></span>
                  Seasons
                </h2>
                <div className="flex overflow-x-auto gap-4 pb-4 md:grid md:grid-cols-4 lg:grid-cols-5 md:overflow-visible">
                  {tv.seasons.slice(0, 10).map(season => ( // Show first 10 seasons
                     <div key={season.id} className="min-w-[140px] md:min-w-0">
                        <div className="relative aspect-2/3 rounded-xl overflow-hidden mb-2 bg-white/5">
                          {season.poster_path ? (
                            <Image 
                              src={`https://image.tmdb.org/t/p/w342${season.poster_path}`}
                              alt={season.name}
                              fill
                              className="object-cover"
                            />
                          ) : (
                             <div className="flex items-center justify-center h-full text-gray-500">No Image</div>
                          )}
                        </div>
                        <h3 className="font-medium truncate">{season.name}</h3>
                        <p className="text-sm text-gray-400">{season.episode_count} Episodes</p>
                     </div>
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
