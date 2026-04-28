<template>
  <section v-if="episodes.length" class="rounded-[2rem] border border-white/10 bg-slate-950/75 p-6">
    <div class="flex items-center justify-between gap-3">
      <div>
        <h2 class="text-xl font-semibold text-white">Episodes</h2>
        <p class="mt-1 text-xs uppercase tracking-[0.18em] text-slate-400">Episode list with stills</p>
      </div>
      <PaginationControls
        :total-count="totalCount"
        :can-go-prev="canGoPrev"
        :can-go-next="Boolean(nextPageToken)"
        :loading="pending"
        @prev="loadPrev"
        @next="loadNext"
      />
    </div>

    <div class="mt-4 max-h-[32rem] space-y-3 overflow-y-auto pr-1">
      <article
        v-for="(episode, index) in episodes"
        :key="`${episode.season}-${episode.episodeNumber}-${index}`"
        class="overflow-hidden rounded-2xl border border-white/10 bg-white/5 shadow-[0_0_0_1px_rgba(255,255,255,0.03)_inset]"
      >
        <div class="grid gap-4 lg:grid-cols-[180px_minmax(0,1fr)]">
          <div class="aspect-[3/4] bg-slate-900">
            <img
              v-if="episode.primaryImage?.url"
              :src="episode.primaryImage.url"
              :alt="episode.plot || `Episode ${episode.episodeNumber}`"
              class="h-full w-full object-cover"
              loading="lazy"
            >
            <div v-else class="grid h-full w-full place-items-center text-xs uppercase tracking-[0.2em] text-slate-500">
              No Image
            </div>
          </div>

          <div class="p-4">
            <div class="flex flex-wrap items-start justify-between gap-3">
              <div>
                <div class="text-sm font-semibold text-white">
                  Season {{ episode.season }} - Episode {{ episode.episodeNumber }}
                </div>
                <div class="mt-1 text-xs uppercase tracking-[0.18em] text-slate-400">
                  Runtime: {{ formatRuntime(episode.runtimeSeconds) }}
                </div>
              </div>
              <div class="text-right text-xs text-slate-400">
                <div>{{ formatDate(episode.releaseDate) }}</div>
                <div v-if="episode.rating?.aggregateRating">
                  Rating: {{ episode.rating.aggregateRating }}
                </div>
              </div>
            </div>

            <p class="mt-3 text-sm leading-6 text-slate-200">
              {{ episode.plot || '-' }}
            </p>
          </div>
        </div>
      </article>
    </div>

    <div v-if="pending" class="mt-4 rounded-xl border border-white/10 bg-white/5 p-4 text-sm text-slate-300">
      Loading episodes...
    </div>
    <div v-else-if="error" class="mt-4 rounded-xl border border-rose-400/20 bg-rose-500/10 p-4 text-sm text-rose-200">
      Failed to load episodes.
    </div>
  </section>
</template>

<script setup lang="ts">
import type { IGetTitleEpisodesResponse } from "~~/shared/types/imdb"
import PaginationControls from "~/components/common/pagination-controls.vue"
import { useTokenPaginationRequest } from "~/composables/useTokenPaginationRequest"

const props = defineProps<{
  id: string
}>()

const pageSize = 6
const {
  items: episodes,
  totalCount,
  nextPageToken,
  loading: pending,
  error,
  canGoPrev,
  loadPage,
  loadNext,
  loadPrev,
} = useTokenPaginationRequest<IGetTitleEpisodesResponse, IGetTitleEpisodesResponse["episodes"][number]>({
  pageSize,
  fetchPage: (pageToken) => $fetch<IGetTitleEpisodesResponse>(`/api/imdb/movies/${props.id}/episodes`, {
    query: { pageSize, pageToken },
  }),
  mapItems: (response) => response.episodes ?? [],
  mapTotalCount: (response) => response.totalCount ?? 0,
  mapNextPageToken: (response) => response.nextPageToken ?? "",
})

const formatRuntime = (seconds?: number) => {
  if (!seconds) return "-"
  const minutes = Math.floor(seconds / 60)
  return `${minutes} min`
}

const formatDate = (date?: { year?: number; month?: number; day?: number }) => {
  if (!date?.year) return "-"
  const month = date.month ? String(date.month).padStart(2, "0") : "01"
  const day = date.day ? String(date.day).padStart(2, "0") : "01"
  return `${date.year}-${month}-${day}`
}

watch(
  () => props.id,
  () => {
    loadPage("")
  },
  { immediate: true },
)
</script>
