import type {
  IGetPeopleFilmgraphyResponse,
  IPaginationParams,
} from "~~/shared/types/imdb";

export default defineEventHandler(async (event) => {
  const config = useRuntimeConfig(event);
  const id = getRouterParam(event, "id");
  const query = getQuery(event) as IPaginationParams;

  const images = await $fetch<IGetPeopleFilmgraphyResponse>(`/names/${id}/filmography`, {
    baseURL: config.imdbApiBaseUrl,
    params: query,
  });

  return images;
});
