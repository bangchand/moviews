import { GET } from "./api";
import { TvShowDetail, TvShowPopularList } from "@/types/tv";
import { MovieVideo } from "@/types/video";

export const getPopularTv = async () => {
  return await GET<TvShowPopularList>("/tv/popular?language=en-US&page=1");
};

export const getTopRatedTv = async () => {
  return await GET<TvShowPopularList>("/tv/top_rated?language=en-US&page=1");
};

export const getTvDetail = async (tvId: string) => {
  return await GET<TvShowDetail>(`/tv/${tvId}?language=en-US`);
};

export const getTvVideos = async (tvId: string) => {
  const res = await GET<{ id: number; results: MovieVideo[] }>(
    `/tv/${tvId}/videos?language=en-US`
  );
  return res.results;
};
