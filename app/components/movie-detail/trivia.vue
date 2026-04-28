<template>
  <section v-if="triviaEntries.length" class="rounded-[2rem] border border-white/10 bg-slate-950/75 p-6">
    <div class="flex items-center justify-between gap-3">
      <div>
        <h2 class="text-xl font-semibold text-white">Trivia</h2>
        <p class="mt-1 text-xs uppercase tracking-[0.18em] text-slate-400">Facts and fun notes</p>
      </div>
      <PaginationControls
        :total-count="totalCount"
        :can-go-prev="canGoPrev"
        :can-go-next="Boolean(nextPageToken)"
        :loading="loading"
        @prev="loadPrev"
        @next="loadNext"
      >
        <template #summary>
          {{ triviaEntries.length }} / {{ totalCount }}
        </template>
      </PaginationControls>
    </div>

    <div class="mt-4 max-h-[32rem] space-y-3 overflow-y-auto overflow-x-hidden pr-1">
      <article
        v-for="(entry, index) in triviaEntries"
        :key="`${entry.id}-${index}`"
        class="p-2"
      >
        <div class="flex items-center justify-end gap-3">
          <div class="text-xs text-slate-400">
            Votes: {{ entry.voteCount }}
          </div>
        </div>

        <div
          class="mt-3 flex items-end gap-3"
          :class="index % 2 === 0 ? 'justify-start' : 'justify-end'"
        >
          <div
            class="relative max-w-[85%] rounded-2xl border px-4 py-3 text-sm leading-6 text-slate-200"
            :class="index % 2 === 0
              ? 'border-cyan-300/15 bg-slate-900/80'
              : 'border-emerald-300/15 bg-emerald-950/40'"
          >
            <div
              class="absolute bottom-3 h-3 w-3 rotate-45 border"
              :class="index % 2 === 0
                ? '-left-1.5 border-r-0 border-t-0 border-cyan-300/15 bg-slate-900/80'
                : '-right-1.5 border-b-0 border-l-0 border-emerald-300/15 bg-emerald-950/40'"
            />
            <p>{{ entry.text }}</p>
          </div>
        </div>

        <div class="mt-3 flex flex-wrap gap-2">
          <span
            v-if="entry.interestCount !== undefined"
            class="rounded-full border border-emerald-300/15 bg-emerald-300/10 px-3 py-1 text-[11px] uppercase tracking-[0.16em] text-emerald-100"
          >
            Interest {{ entry.interestCount }}
          </span>
        </div>
      </article>
    </div>

    <div v-if="loading" class="mt-4 rounded-xl border border-white/10 bg-white/5 p-4 text-sm text-slate-300">
      Loading trivia...
    </div>
    <div v-else-if="error" class="mt-4 rounded-xl border border-rose-400/20 bg-rose-500/10 p-4 text-sm text-rose-200">
      Failed to load trivia.
    </div>
  </section>
</template>

<script setup lang="ts">
import type { IGetPeopleTriviaResponse } from "~~/shared/types/imdb"
import PaginationControls from "~/components/common/pagination-controls.vue"
import { useTokenPaginationRequest } from "~/composables/useTokenPaginationRequest"

const props = defineProps<{
  id: string
}>()

const pageSize = 6
const {
  items: triviaEntries,
  totalCount,
  nextPageToken,
  loading,
  error,
  canGoPrev,
  loadPage,
  loadNext,
  loadPrev,
} = useTokenPaginationRequest<IGetPeopleTriviaResponse, IGetPeopleTriviaResponse["triviaEntries"][number]>({
  pageSize,
  fetchPage: (pageToken) => $fetch<IGetPeopleTriviaResponse>(`/api/imdb/people/${props.id}/trivia`, {
    query: { pageSize, pageToken },
  }),
  mapItems: (response) => response.triviaEntries ?? [],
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
