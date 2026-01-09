import { GET, POST } from "./api";
import { MoviePopularData } from "@/types/movie/moviePopular";
import { AccountDetails } from "@/types/account";

export const getAccountDetails = async (sessionId: string) => {
  return await GET<AccountDetails>(`/account?session_id=${sessionId}`);
};

export const addToWatchlist = async (
  accountId: number,
  sessionId: string,
  mediaId: number,
  mediaType: "movie" | "tv",
  watchlist: boolean
) => {
  return await POST<{
    success: boolean;
    status_code: number;
    status_message: string;
  }>(`/account/${accountId}/watchlist?session_id=${sessionId}`, {
    media_type: mediaType,
    media_id: mediaId,
    watchlist,
  });
};

export const getWatchlistMovies = async (
  accountId: number,
  sessionId: string,
  page: number = 1
) => {
  return await GET<{ results: MoviePopularData[] }>(
    `/account/${accountId}/watchlist/movies?session_id=${sessionId}&language=en-US&sort_by=created_at.asc&page=${page}`
  );
};

export const getAccountStates = async (movieId: number, sessionId: string, mediaType: "movie" | "tv" = "movie") => {
  return await GET<{ id: number; watchlist: boolean; favorite: boolean; rated: boolean | object }>(
    `/${mediaType}/${movieId}/account_states?session_id=${sessionId}`
  );
};
