import { getNowPlaying, getPopular, getTopRated, getUpcoming } from "@/api/movie";
import { getPopularTv, getTopRatedTv } from "@/api/tv";
import MovieDetailClient from "@/component/movieDetailClient";
import PopularSlider from "@/component/popularSlider";

export default async function Home() {
  const [nowPlaying, popular, topRated, upcoming, popularTv, topRatedTv] = await Promise.all([
    getNowPlaying(),
    getPopular(),
    getTopRated(),
    getUpcoming(),
    getPopularTv(),
    getTopRatedTv(),
  ]);

  return (
    <div className="bg-black text-white min-h-screen">
      {/* Hero & Popular Movies Slider (Client Component) */}
      <MovieDetailClient movies={popular.results} />
      
      <div className="container mx-auto px-6 py-10 -mt-20 relative z-10 space-y-12">
        <PopularSlider title="Now Playing Movies" movies={nowPlaying.results} />
        {/* Popular Movies is now controlled by MovieDetailClient above */}
        <PopularSlider title="Popular TV Shows" movies={popularTv.results} />
        <PopularSlider title="Top Rated Movies" movies={topRated.results} />
        <PopularSlider title="Top Rated TV Shows" movies={topRatedTv.results} />
        <PopularSlider title="Upcoming Movies" movies={upcoming.results} />
      </div>
    </div>
  );
}
