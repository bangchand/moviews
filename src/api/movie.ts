import { GET } from "./api";
import { MoviePopularData, MoviePopularList } from "@/types/movie/moviePopular";
import { TvShowPopularData } from "@/types/tv";
import { MovieDetail, MovieTranslations } from "@/types/movie/movieDetail";
import { MovieVideo } from "@/types/video";


export const getMovieDetail = async (movieId: string) => {
  return await GET<MovieDetail>(`/movie/${movieId}?language=en-US`);
};

export const getMovieTranslations = async (movieId: string) => {
  return await GET<MovieTranslations>(`/movie/${movieId}/translations`);
};

export const getNowPlaying = async () => {
  return await GET<MoviePopularList>("/movie/now_playing?language=en-US&page=1");
};

export const getPopular = async () => {
  return await GET<MoviePopularList>("/movie/popular?language=en-US&page=1");
};

export const getTopRated = async () => {
  return await GET<MoviePopularList>("/movie/top_rated?language=en-US&page=1");
};

export const getUpcoming = async () => {
  return await GET<MoviePopularList>("/movie/upcoming?language=en-US&page=1");
};

export const searchMovies = async (query: string) => {
  return await GET<MoviePopularList>(`/search/movie?query=${encodeURIComponent(query)}&include_adult=false&language=en-US&page=1`);
};

export const getMovieVideos = async (movieId: string) => {
  const res = await GET<{ id: number; results: MovieVideo[] }>(
    `/movie/${movieId}/videos?language=en-US`
  );
  return res.results;
};

export const getMoviesByGenre = async (genreId: string) => {
  return await GET<MoviePopularList>(
    `/discover/movie?with_genres=${genreId}&include_adult=false&language=en-US&page=1`
  );
};

export const getGenres = async () => {
  return await GET<{ genres: { id: number; name: string }[] }>("/genre/movie/list?language=en-US");
};

export const searchMulti = async (query: string) => {
  return await GET<{ 
    page: number; 
    results: (MoviePopularData | TvShowPopularData & { media_type: string })[]; 
    total_pages: number; 
    total_results: number; 
  }>(
    `/search/multi?query=${encodeURIComponent(query)}&include_adult=false&language=en-US&page=1`
  );
};
