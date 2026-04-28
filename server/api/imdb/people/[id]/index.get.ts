import type {
  IGetPeopleRelationshipsResponse,
  IGetPeopleResponse,
} from "~~/shared/types/imdb";

export default defineEventHandler(async (event) => {
  const config = useRuntimeConfig(event);
  const id = getRouterParam(event, "id");

  const people = await $fetch<IGetPeopleResponse>(`/names/${id}`, {
    baseURL: config.imdbApiBaseUrl,
  });

  const relationships = await $fetch<IGetPeopleRelationshipsResponse>(
    `/names/${id}/relationships`,
    {
      baseURL: config.imdbApiBaseUrl,
    },
  );

  return { people, relationships };
});
