<template>
  <section class="rounded-[2rem] border border-white/10 bg-slate-950/75 p-6">
    <div class="flex items-center justify-between gap-3">
      <div>
        <h2 class="text-xl font-semibold text-white">Release Dates</h2>
        <p class="mt-1 text-xs uppercase tracking-[0.18em] text-slate-400">Regional release calendar</p>
      </div>
      <PaginationControls
        :total-count="releaseDates.length"
        :can-go-prev="canGoPrev"
        :can-go-next="Boolean(nextPageToken)"
        :loading="loading"
        @prev="loadPrev"
        @next="loadNext"
      >
        <template #summary>
          {{ releaseDates.length }}
        </template>
      </PaginationControls>
    </div>

    <div class="mt-4 max-h-[32rem] space-y-3 overflow-y-auto pr-1">
      <article
        v-for="(releaseDate, index) in releaseDates"
        :key="`${releaseDate.country.code}-${formatDate(releaseDate.releaseDate)}-${index}`"
        class="rounded-2xl border border-white/10 bg-white/5 p-4 shadow-[0_0_0_1px_rgba(255,255,255,0.03)_inset]"
      >
        <div class="flex flex-wrap items-start justify-between gap-3">
          <div>
            <div class="text-sm font-semibold text-white">{{ releaseDate.country.name }}</div>
            <div class="mt-1 text-xs uppercase tracking-[0.18em] text-slate-400">
              {{ formatDate(releaseDate.releaseDate) }}
            </div>
          </div>
        </div>

        <div class="mt-3 flex flex-wrap gap-2">
          <span
            v-for="attribute in releaseDate.attributes ?? []"
            :key="attribute"
            class="rounded-full border border-cyan-300/15 bg-cyan-300/10 px-3 py-1 text-xs uppercase tracking-[0.16em] text-cyan-100"
          >
            {{ attribute }}
          </span>
        </div>
      </article>
    </div>

    <div v-if="loading" class="mt-4 rounded-xl border border-white/10 bg-white/5 p-4 text-sm text-slate-300">
      Loading release dates...
    </div>
    <div v-else-if="error" class="mt-4 rounded-xl border border-rose-400/20 bg-rose-500/10 p-4 text-sm text-rose-200">
      Failed to load release dates.
    </div>
  </section>
</template>

<script setup lang="ts">
import type { IGetTitleReleaseDatesResponse } from "~~/shared/types/imdb"
import PaginationControls from "~/components/common/pagination-controls.vue"
import { useTokenPaginationRequest } from "~/composables/useTokenPaginationRequest"

const props = defineProps<{
  id: string
}>()

const pageSize = 6
const {
  items: releaseDates,
  nextPageToken,
  loading,
  error,
  canGoPrev,
  loadPage,
  loadNext,
  loadPrev,
} = useTokenPaginationRequest<IGetTitleReleaseDatesResponse, IGetTitleReleaseDatesResponse["releaseDates"][number]>({
  pageSize,
  fetchPage: (pageToken) => $fetch<IGetTitleReleaseDatesResponse>(`/api/imdb/movies/${props.id}/release-dates`, {
    query: { pageSize, pageToken },
  }),
  mapItems: (response) => response.releaseDates ?? [],
  mapTotalCount: (response) => response.releaseDates?.length ?? 0,
  mapNextPageToken: (response) => response.nextPageToken ?? "",
})

const formatDate = (date?: { year?: number; month?: number; day?: number }) => {
  if (!date?.year) return "-"
  const month = date.month ? String(date.month).padStart(2, "0") : "01"
  const day = date.day ? String(date.day).padStart(2, "0") : "01"
  return `${date.year}-${month}-${day}`
}

watch(
  () => props.id,
  async () => {
    await loadPage("")
  },
  { immediate: true },
)
</script>
