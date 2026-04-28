<template>
  <NuxtErrorBoundary>
    <div class="relative overflow-hidden">
      <div class="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_top_left,_rgba(34,211,238,0.2),_transparent_30%),radial-gradient(circle_at_top_right,_rgba(16,185,129,0.14),_transparent_24%),linear-gradient(180deg,_rgba(2,6,23,0.95),_rgba(2,6,23,1))]" />
      <div class="pointer-events-none absolute inset-0 opacity-25 [background-image:linear-gradient(rgba(148,163,184,0.12)_1px,transparent_1px),linear-gradient(90deg,rgba(148,163,184,0.12)_1px,transparent_1px)] [background-size:42px_42px]" />

      <main class="relative mx-auto max-w-7xl px-4 py-6 lg:py-10">
        <div v-if="pending" class="space-y-6">
          <div class="h-[26rem] animate-pulse rounded-[2rem] border border-white/10 bg-white/5" />
          <div class="grid gap-6 lg:grid-cols-2">
            <div class="h-52 animate-pulse rounded-[2rem] border border-white/10 bg-white/5" />
            <div class="h-52 animate-pulse rounded-[2rem] border border-white/10 bg-white/5" />
          </div>
        </div>

        <div v-else-if="error" class="rounded-2xl border border-rose-400/20 bg-rose-500/10 p-6 text-rose-200">
          Failed to load movie details.
        </div>

        <div v-else-if="movie" class="space-y-6">
          <section class="overflow-hidden rounded-[2rem] border border-cyan-400/15 bg-slate-950/80 shadow-[0_0_0_1px_rgba(34,211,238,0.06)_inset,0_30px_120px_rgba(0,0,0,0.55)] backdrop-blur">
            <div class="grid gap-6 p-6 lg:grid-cols-[340px_minmax(0,1fr)] lg:p-8">
              <div class="overflow-hidden rounded-[1.75rem] border border-white/10 bg-slate-900/70">
                <div class="aspect-[2/3] bg-gradient-to-br from-cyan-400/20 via-slate-900 to-emerald-400/10">
                  <img
                    v-if="overview?.primaryImage?.url"
                    :src="overview?.primaryImage.url"
                    :alt="overview?.primaryTitle || 'Title poster'"
                    class="h-full w-full object-cover"
                  >
                  <div v-else class="grid h-full w-full place-items-center text-6xl font-black text-white/70">
                    {{ overview?.primaryTitle?.slice(0, 1) || '—' }}
                  </div>
                </div>
              </div>

              <div class="flex min-w-0 flex-col justify-between gap-6">
                <div>
                  <p class="text-xs font-semibold uppercase tracking-[0.32em] text-cyan-300/90">
                    {{ overview?.type || 'Title' }}
                  </p>
                  <h1 class="mt-3 text-4xl font-black tracking-[-0.06em] text-white sm:text-5xl">
                    {{ overview?.primaryTitle || 'Untitled' }}
                  </h1>
                  <p
                    v-if="overview?.originalTitle && overview?.originalTitle !== overview?.primaryTitle"
                    class="mt-2 text-sm uppercase tracking-[0.18em] text-slate-500"
                  >
                    Original: {{ overview?.originalTitle }}
                  </p>
                  <p class="mt-3 text-sm uppercase tracking-[0.18em] text-slate-400">
                    {{ overview?.startYear || '—' }} - {{ overview?.endYear ?? 'now' }}
                  </p>
                  <p class="mt-5 max-w-3xl text-sm leading-7 text-slate-300 sm:text-base">
                    {{ overview?.plot || 'No plot summary available.' }}
                  </p>
                </div>

                <div class="grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
                  <div class="rounded-2xl border border-white/10 bg-white/5 p-4">
                    <div class="text-xs uppercase tracking-[0.2em] text-slate-400">Rating</div>
                    <div class="mt-2 text-2xl font-bold text-white">
                      {{ overview?.rating?.aggregateRating ?? '—' }}
                    </div>
                    <div class="mt-1 text-sm text-slate-400">
                      {{ overview?.rating?.voteCount ?? 0 }} votes
                    </div>
                  </div>
                  <div class="rounded-2xl border border-white/10 bg-white/5 p-4">
                    <div class="text-xs uppercase tracking-[0.2em] text-slate-400">Runtime</div>
                    <div class="mt-2 text-2xl font-bold text-white">
                      {{ formatRuntime(overview?.runtimeSeconds) }}
                    </div>
                  </div>
                  <div class="rounded-2xl border border-white/10 bg-white/5 p-4">
                    <div class="text-xs uppercase tracking-[0.2em] text-slate-400">Countries</div>
                    <div class="mt-2 text-sm font-semibold text-white">
                      {{ overview?.originCountries?.map((country) => country.name).join(', ') || '—' }}
                    </div>
                  </div>
                  <div class="rounded-2xl border border-white/10 bg-white/5 p-4">
                    <div class="text-xs uppercase tracking-[0.2em] text-slate-400">Metacritic</div>
                    <div class="mt-2 text-2xl font-bold text-white">
                      {{ overview?.metacritic?.score ?? '—' }}
                    </div>
                    <div class="mt-1 text-sm text-slate-400">
                      {{ overview?.metacritic?.reviewCount ?? 0 }} reviews
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </section>

          <section class="grid gap-6">
            <div class="rounded-[2rem] border border-white/10 bg-slate-950/75 p-6">
              <h2 class="text-xl font-semibold text-white">Genres and interests</h2>
              <div class="mt-4 flex flex-wrap gap-2">
                <span
                  v-for="genre in overview?.genres ?? []"
                  :key="genre"
                  class="rounded-full border border-cyan-300/15 bg-cyan-300/10 px-3 py-1 text-xs uppercase tracking-[0.16em] text-cyan-100"
                >
                  {{ genre }}
                </span>
                <span
                  v-for="interest in overview?.interests ?? []"
                  :key="interest.id"
                  class="rounded-full border border-emerald-300/15 bg-emerald-300/10 px-3 py-1 text-xs uppercase tracking-[0.16em] text-emerald-100"
                >
                  {{ interest.name }}
                </span>
              </div>
            </div>

            <div v-if="overview?.spokenLanguages?.length" class="rounded-[2rem] border border-white/10 bg-slate-950/75 p-6">
              <h2 class="text-xl font-semibold text-white">Languages</h2>
              <div class="mt-4 flex flex-wrap gap-2">
                <span
                  v-for="language in overview?.spokenLanguages"
                  :key="language.code"
                  class="rounded-full border border-violet-300/15 bg-violet-300/10 px-3 py-1 text-xs uppercase tracking-[0.16em] text-violet-100"
                >
                  {{ language.name }}
                </span>
              </div>
            </div>

            <div class="rounded-[2rem] border border-white/10 bg-slate-950/75 p-6">
              <h2 class="text-xl font-semibold text-white">People</h2>
              <div class="mt-4 grid gap-4 sm:grid-cols-3">
                <div>
                  <div class="text-xs uppercase tracking-[0.2em] text-slate-400">Directors</div>
                  <ul class="mt-2 space-y-1 text-sm text-slate-200">
                    <li v-for="person in overview?.directors ?? []" :key="person.id">
                      <NuxtLink :to="`/people/${person.id}`" class="transition hover:text-cyan-300">
                        {{ person.displayName }}
                      </NuxtLink>
                    </li>
                  </ul>
                </div>
                <div>
                  <div class="text-xs uppercase tracking-[0.2em] text-slate-400">Writers</div>
                  <ul class="mt-2 space-y-1 text-sm text-slate-200">
                    <li v-for="person in overview?.writers ?? []" :key="person.id">
                      <NuxtLink :to="`/people/${person.id}`" class="transition hover:text-cyan-300">
                        {{ person.displayName }}
                      </NuxtLink>
                    </li>
                  </ul>
                </div>
                <div>
                  <div class="text-xs uppercase tracking-[0.2em] text-slate-400">Stars</div>
                  <ul class="mt-2 space-y-1 text-sm text-slate-200">
                    <li v-for="person in overview?.stars ?? []" :key="person.id">
                      <NuxtLink :to="`/people/${person.id}`" class="transition hover:text-cyan-300">
                        {{ person.displayName }}
                      </NuxtLink>
                    </li>
                  </ul>
                </div>
              </div>
            </div>
          </section>

          <section class="grid gap-6">
            <MovieDetailAkas v-if="hasAkas" :akas="movie.akas.akas" />

            <div v-if="seasonItems.length" class="rounded-[2rem] border border-white/10 bg-slate-950/75 p-6">
              <h2 class="text-xl font-semibold text-white">Seasons</h2>
              <div class="mt-4 grid gap-3 sm:grid-cols-2">
                <div
                  v-for="season in seasonItems"
                  :key="season.season"
                  class="rounded-xl border border-white/10 bg-white/5 p-4"
                >
                  <div class="text-xs uppercase tracking-[0.2em] text-slate-400">
                    Season {{ season.season }}
                  </div>
                  <div class="mt-2 text-2xl font-bold text-white">{{ season.episodeCount }}</div>
                  <div class="text-sm text-slate-400">Episodes</div>
                </div>
              </div>
            </div>
          </section>

          <MovieDetailParentsGuide v-if="parentsGuideItems.length" :items="parentsGuideItems" />
          <MovieDetailCertificates v-if="hasCertificates" :certificates="movie.certificates.certificates" />

          <div v-if="hasMovieDetailsModules" class="space-y-6">
            <MovieDetailRelatedImages :id="id" />
            <MovieDetailAwards :id="id" />
            <MovieDetailEpisodes :id="id" />
            <MovieDetailReleaseDates :id="id" />
            <MovieDetailCompanyCredits :id="id" />
            <MovieDetailCredits :id="id" />
          </div>

          <section v-if="hasBoxOffice" class="rounded-[2rem] border border-white/10 bg-slate-950/75 p-6">
            <h2 class="text-xl font-semibold text-white">Box Office</h2>
            <div class="mt-4 grid gap-3 sm:grid-cols-2">
              <div v-if="movie.boxOffice?.domesticGross?.amount" class="rounded-xl border border-white/10 bg-white/5 p-4">
                <div class="text-xs uppercase tracking-[0.2em] text-slate-400">Domestic gross</div>
                <div class="mt-2 text-sm font-semibold text-white">
                  {{ formatMoney(movie.boxOffice.domesticGross) }}
                </div>
              </div>
              <div v-if="movie.boxOffice?.worldwideGross?.amount" class="rounded-xl border border-white/10 bg-white/5 p-4">
                <div class="text-xs uppercase tracking-[0.2em] text-slate-400">Worldwide gross</div>
                <div class="mt-2 text-sm font-semibold text-white">
                  {{ formatMoney(movie.boxOffice.worldwideGross) }}
                </div>
              </div>
              <div v-if="movie.boxOffice?.openingWeekendGrosses?.gross?.amount" class="rounded-xl border border-white/10 bg-white/5 p-4">
                <div class="text-xs uppercase tracking-[0.2em] text-slate-400">Opening weekend</div>
                <div class="mt-2 text-sm font-semibold text-white">
                  {{ formatOpeningWeekend(movie.boxOffice.openingWeekendGrosses) }}
                </div>
              </div>
              <div v-if="movie.boxOffice?.productionBudget?.amount" class="rounded-xl border border-white/10 bg-white/5 p-4">
                <div class="text-xs uppercase tracking-[0.2em] text-slate-400">Budget</div>
                <div class="mt-2 text-sm font-semibold text-white">
                  {{ formatMoney(movie.boxOffice.productionBudget) }}
                </div>
              </div>
            </div>
          </section>
        </div>
      </main>
    </div>

    <template #error="{ error, clearError }">
      <div class="min-h-screen bg-neutral-950 px-4 py-10 text-white">
        <div class="mx-auto flex max-w-2xl flex-col gap-6 rounded-[2rem] border border-white/10 bg-white/5 p-8 shadow-[0_0_0_1px_rgba(255,255,255,0.03)_inset]">
          <div>
            <p class="text-xs font-semibold uppercase tracking-[0.32em] text-cyan-300/90">Something broke</p>
            <h1 class="mt-3 text-3xl font-black tracking-[-0.04em]">
              {{ error?.name }}
            </h1>
            <p class="mt-3 text-sm leading-6 text-slate-300">
              {{ error?.message || 'The page could not be rendered.' }}
            </p>
          </div>

          <div class="flex flex-wrap gap-3">
            <button
              type="button"
              class="rounded-full border border-cyan-300/30 bg-cyan-300/10 px-4 py-2 text-sm font-semibold text-cyan-100 transition hover:border-cyan-300/50 hover:bg-cyan-300/20"
              @click="clearError()"
            >
              Try again
            </button>
            <NuxtLink
              to="/"
              class="rounded-full border border-white/10 bg-white/5 px-4 py-2 text-sm font-semibold text-white transition hover:border-white/20 hover:bg-white/10"
            >
              Back home
            </NuxtLink>
          </div>
        </div>
      </div>
    </template>
  </NuxtErrorBoundary>
</template>

<script setup lang="ts">
import MovieDetailAkas from "~/components/movie-detail/akas.vue"
import MovieDetailCertificates from "~/components/movie-detail/certificates.vue"
import MovieDetailAwards from "~/components/movie-detail/awards.vue"
import MovieDetailEpisodes from "~/components/movie-detail/episodes.vue"
import MovieDetailReleaseDates from "~/components/movie-detail/release-dates.vue"
import MovieDetailRelatedImages from "~/components/movie-detail/related-images.vue"
import MovieDetailCompanyCredits from "~/components/movie-detail/company-credits.vue"
import MovieDetailCredits from "~/components/movie-detail/credits.vue"
import MovieDetailParentsGuide from "~/components/movie-detail/parents-guide.vue"
import type { IGetTitleResponse } from "~~/shared/types/imdb"

const route = useRoute()
const id = computed(() => route.params.id as string)

const { data: movie, pending, error } = await useFetch<IGetTitleResponse>(() => `/api/imdb/movies/${id.value}`, {
  watch: [id],
})

const overview = computed(() => movie.value?.overview ?? undefined)
const parentsGuideItems = computed(() => movie.value?.parentsGuide?.parentsGuide ?? [])
const seasonItems = computed(() => movie.value?.seasons?.seasons ?? [])
const hasAkas = computed(() => Boolean(movie.value?.akas?.akas?.length))
const hasCertificates = computed(() => Boolean(movie.value?.certificates?.certificates?.length))
const hasMovieDetailsModules = computed(() => true)
const hasBoxOffice = computed(() => {
  const boxOffice = movie.value?.boxOffice
  if (!boxOffice || isEmptyObject(boxOffice)) return false
  return Boolean(
    boxOffice.domesticGross?.amount
    || boxOffice.worldwideGross?.amount
    || boxOffice.openingWeekendGrosses?.gross?.amount
    || boxOffice.productionBudget?.amount,
  )
})

const isEmptyObject = (value: unknown) => {
  if (!value || typeof value !== "object" || Array.isArray(value)) return false
  return Object.keys(value).length === 0
}

const formatRuntime = (seconds?: number) => {
  if (!seconds) return "—"
  const totalMinutes = Math.floor(seconds / 60)
  const hours = Math.floor(totalMinutes / 60)
  const minutes = totalMinutes % 60
  return `${hours}h ${minutes}m`
}

const formatMoney = (money?: { amount?: string; currency?: string }) => {
  if (!money?.amount) return "—"
  return `${money.currency ?? ""} ${money.amount}`.trim()
}

const formatOpeningWeekend = (grosses?: { gross?: { amount?: string; currency?: string } }) => {
  if (!grosses?.gross) return "—"
  return formatMoney(grosses.gross)
}
</script>
