<template>
  <section class="rounded-[2rem] border border-white/10 bg-slate-950/75 p-6">
    <div class="flex items-center justify-between gap-3">
      <div>
        <h2 class="text-xl font-semibold text-white">Filmography</h2>
        <p class="mt-1 text-xs uppercase tracking-[0.18em] text-slate-400">Career credits</p>
      </div>
      <PaginationControls
        :total-count="totalCount"
        :can-go-prev="canGoPrev"
        :can-go-next="Boolean(nextPageToken)"
        :loading="loading"
        @prev="loadPrev"
        @next="loadNext"
      />
    </div>

    <div class="mt-4 max-h-[32rem] space-y-3 overflow-y-auto pr-1">
      <article
        v-for="(credit, index) in credits"
        :key="`${credit.name?.id ?? index}-${credit.category}-${credit.title?.id ?? index}`"
        class="rounded-2xl border border-white/10 bg-white/5 p-4 shadow-[0_0_0_1px_rgba(255,255,255,0.03)_inset]"
      >
        <div class="flex items-start gap-4">
          <div class="h-16 w-12 shrink-0 overflow-hidden rounded-lg border border-white/10 bg-slate-900 sm:h-20 sm:w-14">
            <img
              v-if="credit.title?.primaryImage?.url"
              :src="credit.title.primaryImage.url"
              :alt="credit.title?.primaryTitle ?? '-'"
              class="h-full w-full object-cover"
              loading="lazy"
            >
            <div v-else class="grid h-full w-full place-items-center text-[10px] uppercase tracking-[0.2em] text-slate-500">
              No Image
            </div>
          </div>

          <div class="min-w-0 flex-1">
            <div class="flex flex-wrap items-start justify-between gap-3">
              <div>
                <div class="text-sm font-semibold text-white">
                  {{ credit.title?.primaryTitle ?? '-' }}
                </div>
                <div class="mt-1 text-xs uppercase tracking-[0.18em] text-slate-400">
                  {{ credit.category }}
                </div>
              </div>

              <div class="text-right text-xs text-slate-400">
                <div v-if="credit.episodeCount">Episodes: {{ credit.episodeCount }}</div>
                <NuxtLink
                  v-if="credit.title?.id"
                  :to="`/movie/${credit.title.id}`"
                  class="mt-1 inline-block text-cyan-200 transition hover:text-cyan-300"
                >
                  Open Title
                </NuxtLink>
              </div>
            </div>

            <div class="mt-3 flex flex-wrap gap-2">
              <span
                v-for="character in credit.characters ?? []"
                :key="character"
                class="rounded-full border border-cyan-300/15 bg-cyan-300/10 px-3 py-1 text-xs uppercase tracking-[0.16em] text-cyan-100"
              >
                {{ character }}
              </span>
            </div>
          </div>
        </div>
      </article>
    </div>

    <div v-if="loading" class="mt-4 rounded-xl border border-white/10 bg-white/5 p-4 text-sm text-slate-300">
      Loading filmography...
    </div>
    <div v-else-if="error" class="mt-4 rounded-xl border border-rose-400/20 bg-rose-500/10 p-4 text-sm text-rose-200">
      Failed to load filmography.
    </div>
  </section>
</template>

<script setup lang="ts">
import type { IGetPeopleFilmgraphyResponse } from "~~/shared/types/imdb"
import PaginationControls from "~/components/common/pagination-controls.vue"
import { useTokenPaginationRequest } from "~/composables/useTokenPaginationRequest"

const props = defineProps<{
  id: string
}>()

const pageSize = 6
const {
  items: credits,
  totalCount,
  nextPageToken,
  loading,
  error,
  canGoPrev,
  loadPage,
  loadNext,
  loadPrev,
} = useTokenPaginationRequest<IGetPeopleFilmgraphyResponse, IGetPeopleFilmgraphyResponse["credits"][number]>({
  pageSize,
  fetchPage: (pageToken) => $fetch<IGetPeopleFilmgraphyResponse>(`/api/imdb/people/${props.id}/filmography`, {
    query: { pageSize, pageToken },
  }),
  mapItems: (response) => response.credits ?? [],
  mapTotalCount: (response) => response.totalCount ?? 0,
  mapNextPageToken: (response) => response.nextPageToken ?? "",
})

watch(
  () => props.id,
  async () => {
    await loadPage("")
  },
  { immediate: true },
)
</script>
