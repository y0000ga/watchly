import type { IGetInterestResponse } from "~~/shared/types/imdb";

export default defineEventHandler(async (event) => {
  const config = useRuntimeConfig(event);

  const images = await $fetch<IGetInterestResponse>(
    `/interests`,
    {
      baseURL: config.imdbApiBaseUrl,
    },
  );

  return images;
});
