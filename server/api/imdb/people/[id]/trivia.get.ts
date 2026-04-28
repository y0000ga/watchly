import type { IGetPeopleTriviaResponse, IPaginationParams } from "~~/shared/types/imdb";

export default defineEventHandler(async (event) => {
  const config = useRuntimeConfig(event);
  const id = getRouterParam(event, "id");
  const query = getQuery(event) as IPaginationParams;

  const trivia = await $fetch<IGetPeopleTriviaResponse>(`/names/${id}/trivia`, {
    baseURL: config.imdbApiBaseUrl,
    params: query,
  });

  return trivia;
});
