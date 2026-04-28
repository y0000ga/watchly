export enum OperationType {
  MOVIE = "MOVIE",
  TV_SERIES = "TV_SERIES",
  TV_MINI_SERIES = "TV_MINI_SERIES",
  TV_SPECIAL = "TV_SPECIAL",
  TV_MOVIE = "TV_MOVIE",
  SHORT = "SHORT",
  VIDEO = "VIDEO",
  VIDEO_GAME = "VIDEO_GAME",
}

interface IPagniationResponse {
  totalCount: number;
  nextPageToken: string;
}

export enum SortBy {
  SORT_BY_POPULARITY = "SORT_BY_POPULARITY",
  SORT_BY_USER_RATING = "SORT_BY_USER_RATING",
  SORT_BY_RELEASE_DATE = "SORT_BY_RELEASE_DATE",
  SORT_BY_YEAR = "SORT_BY_YEAR",
}

export enum SortOrder {
  ASC = "ASC",
  DESC = "DESC",
}

export interface IGetMoviesParams {
  types?: OperationType[];
  nameIds?: string[];
  interestIds?: string[];
  startYear?: number;
  endYear?: number;
  minVoteCount?: number;
  maxVoteCount?: number;
  minAggregateRating?: number;
  maxAggregateRating?: number;
  sortBys?: SortBy;
  sortOrder?: SortOrder;
  pageToken?: string;
}

interface IImage {
  url: string;
  width: number;
  height: number;
  type: "poster" | "still_frame" | "event" | string;
}

interface IRating {
  aggregateRating: number;
  voteCount: number;
}

interface IMetacritic {
  url: string;
  score: number;
  reviewCount: number;
}

interface IPrecisionDate {
  year: number;
  month: number;
  day: number;
}

interface INameMeterRanking {
  currentRank: number;
  changeDirection: "UP" | "DOWN" | "none";
  difference: number;
}

interface IName {
  id: string;
  displayName: string;
  alternativeNames: string[];
  primaryImage: IImage;
  primaryProfessions: string[];
  biography: string;
  heightCm: number;
  birthName: string;
  birthDate: IPrecisionDate;
  birthLocation: string;
  deathDate: IPrecisionDate;
  deathLocation: string;
  deathReason: string;
  meterRanking: INameMeterRanking;
}

interface ICountry {
  code: string;
  name: string;
}

interface ILanguage {
  code: string;
  name: string;
}

interface IInterest {
  id: string;
  name: string;
  primaryImage: IImage;
  isSubgenre: boolean;
  similarInterests: IInterest[];
}

export interface ITitle {
  id: string;
  type: "movie" | "tvSeries" | "tvEpisode" | string;
  isAdult: boolean;
  primaryTitle: string;
  originalTitle: string;
  primaryImage: IImage;
  startYear: number;
  endYear: number;
  runtimeSeconds: number;
  genres: string[];
  rating: IRating;
  plot: string;
  metacritic: IMetacritic;
  directors: IName[];
  writers: IName[];
  stars: IName[];
  originCountries: ICountry[];
  spokenLanguages: ILanguage[];
  interests: IInterest[];
}

export interface IGetMoviesResponse extends IPagniationResponse {
  titles: ITitle[];
}

export interface IGetSearchTitlesParams {
  query: string;
  limit: number;
}

export interface IGetSearchTitlesResponse {
  titles: ITitle[];
}

export type IGetTitleOverviewResponse = ITitle

interface IAKA {
  text: string;
  country: ICountry;
  language: ILanguage;
  attribute: string[];
}

export interface IGetTitleAkaResponse {
  akas: IAKA[];
}

interface ISeason {
  season: string;
  episodeCount: number;
}

export interface IGetTitleSeasonResponse {
  seasons: ISeason[];
}

enum PartentGuideCategory {
  SEXUAL_CONTENT = "SEXUAL_CONTENT",
  VIOLENCE = "VIOLENCE",
  PROFANITY = "PROFANITY",
  ALCOHOL_DRUGS = "ALCOHOL_DRUGS",
  FRIGHTENING_INTENSE_SCENES = "FRIGHTENING_SCENES",
}

interface IParentsGuideSeverity {
  severityLevel: string;
  voteCount: number;
  reviews: [];
}

interface IParentGuideReview {
  text: string;
  isSpoiler: boolean;
}

interface IParentGuide {
  category: PartentGuideCategory;
  severityBreakdowns: IParentsGuideSeverity[];
  reviews: IParentGuideReview[];
}

export interface IGetTitleParentsGuideResponse {
  parentsGuide: IParentGuide[];
}

interface ICertificate {
  rating: string;
  country: ICountry;
  attributes: string[];
}

export interface IGetTitleCertificatesResponse {
  certificates: ICertificate[];
  totalCounts: number;
}

interface IMoney {
  amount: string;
  currency: string;
}

interface IOpeningWeekendGross {
  gross: IMoney;
  weekendEndDate: IPrecisionDate;
}

export interface IGetTitleBoxOfficeResponse {
  domesticGross: IMoney;
  worldwideGross: IMoney;
  openingWeekendGrosses: IOpeningWeekendGross;
  productionBudget: IMoney;
}

export interface IGetTitleResponse {
  akas: IGetTitleAkaResponse;
  overview: IGetTitleOverviewResponse;
  seasons: IGetTitleSeasonResponse;
  parentsGuide: IGetTitleParentsGuideResponse;
  certificates: IGetTitleCertificatesResponse;
  boxOffice: IGetTitleBoxOfficeResponse;
}

export interface IPaginationParams {
  pageSize: number;
  pageToken: string;
}

export interface IGetTitleImagesResponse extends IPagniationResponse {
  images: IImage[];
}

interface IVideo {
  id: string;
  type: string;
  name: string;
  primaryImage: IImage;
  description: string;
  width: string;
  height: string;
  runtimeSeconds: number;
}

export interface IGetTitleVideosResponse extends IPagniationResponse {
  videos: IVideo[];
}

interface IAwardNominationStats {
  nominationCount: number;
  winCount: number;
}

interface IEvent {
  id: string;
  name: string;
}

interface IAwardNomination {
  titles: ITitle[];
  nominees: IName[];
  event: IEvent[];
  year: number;
  text: string;
  category: string;
  isWinner: boolean;
  winnerRank: number;
}

export interface IGetTitleAwardsResponse {
  stats: IAwardNominationStats;
  awardNominations: IAwardNomination[];
  nextPageToken: string;
}

interface ICompany {
  id: string;
  name: string;
}

interface IYearsInvolved {
  startYear: number;
  endYear: number;
}

interface ICompanyCredit {
  company: ICompany;
  category: string;
  countries: ICountry[];
  yearsInvolved: IYearsInvolved;
  attributes: string[];
}

export interface IGetTitleCompanyCreditsResponse extends IPagniationResponse {
  companyCredits: ICompanyCredit[];
}

interface ICredit {
  title: ITitle;
  name: IName;
  category: string;
  characters: string[];
  episodeCount: number;
}

export interface IGetTitleCreditsResponse extends IPagniationResponse {
  credits: ICredit[];
}

interface IEpisode {
  id: string;
  title: string;
  primaryImage: IImage;
  season: string;
  episodeNumber: number;
  runtimeSeconds: number;
  plot: string;
  rating: IRating;
  releaseDate: IPrecisionDate;
}

export interface IGetTitleEpisodesResponse extends IPagniationResponse {
  episodes: IEpisode[];
}

interface IReleaseDate {
  country: ICountry;
  releaseDate: IPrecisionDate;
  attributes: string[];
}

export interface IGetTitleReleaseDatesResponse {
  nextPageToken: string;
  releaseDates: IReleaseDate[];
}

export type IGetPeopleResponse = IName

interface INameRelationship {
  name: IName;
  relationType: string;
  attributes: string[];
}

export interface IGetPeopleRelationshipsResponse {
  relationships: INameRelationship[];
}

interface INameTrivia {
  id: string;
  text: string;
  interestCount: number;
  voteCount: number;
}

export interface IGetPeopleTriviaResponse extends IPagniationResponse {
  triviaEntries: INameTrivia[];
}

export interface IGetPeopleImageResponse extends IPagniationResponse {
  images: IImage[];
}

export interface IGetPeopleFilmgraphyResponse extends IPagniationResponse {
  credits: ICredit[];
}

interface IInterest {
  id: string;
  name: string;
  primaryImage: IImage;
  isSubgenre: boolean;
  similarInterests: IInterest[];
}

interface IInterestCategory {
  category: string;
  interests: IInterest[];
}

export interface IGetInterestResponse {
  categories: IInterestCategory;
}
