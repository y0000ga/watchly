import type {
  IGetTitleAkaResponse,
  IGetTitleBoxOfficeResponse,
  IGetTitleCertificatesResponse,
  IGetTitleParentsGuideResponse,
  IGetTitleOverviewResponse,
  IGetTitleSeasonResponse,
  IGetTitleResponse,
} from "~~/shared/types/imdb";

export default defineEventHandler(async (event) => {
  const config = useRuntimeConfig(event);
  const id = getRouterParam(event, "id");

  const overview = await $fetch<IGetTitleOverviewResponse>(`/titles/${id}`, {
    baseURL: config.imdbApiBaseUrl,
  });

  const akas = await $fetch<IGetTitleAkaResponse>(`/titles/${id}/akas`, {
    baseURL: config.imdbApiBaseUrl,
  });

  const seasons = await $fetch<IGetTitleSeasonResponse>(
    `/titles/${id}/seasons`,
    {
      baseURL: config.imdbApiBaseUrl,
    },
  );

  const parentsGuide = await $fetch<IGetTitleParentsGuideResponse>(
    `/titles/${id}/parentsGuide`,
    {
      baseURL: config.imdbApiBaseUrl,
    },
  );

  const certificates = await $fetch<IGetTitleCertificatesResponse>(
    `/titles/${id}/certificates`,
    {
      baseURL: config.imdbApiBaseUrl,
    },
  );

  const boxOffice = await $fetch<IGetTitleBoxOfficeResponse>(
    `/titles/${id}/boxOffice`,
    {
      baseURL: config.imdbApiBaseUrl,
    },
  );

  const response: IGetTitleResponse = {
    akas,
    overview,
    seasons,
    parentsGuide,
    certificates,
    boxOffice,
  };

  return response;
});
