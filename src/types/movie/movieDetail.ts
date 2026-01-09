import { MoviePopularData } from "./moviePopular";

export type MovieDetail = MoviePopularData & {
  status: string;
  tagline: string;
  runtime: number;
  genres: { id: number; name: string }[];
  production_companies: {
    id: number;
    logo_path: string | null;
    name: string;
    origin_country: string;
  }[];
  production_countries: { iso_3166_1: string; name: string }[];
  budget: number;
  revenue: number;
};

export type MovieTranslations = {
  id: number;
  translations: {
    iso_3166_1: string;
    iso_639_1: string;
    name: string;
    english_name: string;
    data: {
      homepage: string;
      overview: string;
      runtime: number;
      tagline: string;
      title: string;
    };
  }[];
};
