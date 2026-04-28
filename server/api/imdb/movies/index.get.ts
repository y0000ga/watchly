import type { IGetMoviesParams, IGetMoviesResponse } from "~~/shared/types/imdb";

export default defineEventHandler(async (event) => {
  const config = useRuntimeConfig(event);
  const query = getQuery(event) as IGetMoviesParams

  const data = await $fetch<IGetMoviesResponse>("/titles", {
    baseURL: config.imdbApiBaseUrl,
    params: query,
  });

  return data;
});
