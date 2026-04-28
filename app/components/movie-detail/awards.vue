<template>
  <section class="rounded-[2rem] border border-white/10 bg-slate-950/75 p-6">
    <div class="flex items-center justify-between gap-3">
      <div>
        <h2 class="text-xl font-semibold text-white">Awards</h2>
        <p class="mt-1 text-xs uppercase tracking-[0.18em] text-slate-400">Award nominations and wins</p>
      </div>
      <PaginationControls
        :total-count="stats?.nominationCount ?? nominations.length"
        :can-go-prev="canGoPrev"
        :can-go-next="Boolean(nextPageToken)"
        :loading="loading"
        @prev="loadPrev"
        @next="loadNext"
      >
        <template #summary>
          {{ nominations.length }} / {{ stats?.nominationCount ?? nominations.length }} items
        </template>
      </PaginationControls>
    </div>

    <div v-if="stats" class="mt-4 grid gap-3 sm:grid-cols-2">
      <div class="rounded-xl border border-white/10 bg-white/5 p-4 shadow-[0_0_0_1px_rgba(255,255,255,0.03)_inset]">
        <div class="text-xs uppercase tracking-[0.2em] text-slate-400">Nominations</div>
        <div class="mt-2 text-2xl font-bold text-white">{{ stats.nominationCount }}</div>
      </div>
      <div class="rounded-xl border border-white/10 bg-white/5 p-4 shadow-[0_0_0_1px_rgba(255,255,255,0.03)_inset]">
        <div class="text-xs uppercase tracking-[0.2em] text-slate-400">Wins</div>
        <div class="mt-2 text-2xl font-bold text-white">{{ stats.winCount }}</div>
      </div>
    </div>

    <div class="mt-4 max-h-[28rem] space-y-3 overflow-y-auto pr-1">
      <article
        v-for="award in nominations"
        :key="`${award.year}-${award.category}-${award.text}`"
        class="rounded-2xl border border-white/10 bg-white/5 p-4 shadow-[0_0_0_1px_rgba(255,255,255,0.03)_inset]"
      >
        <div class="flex flex-wrap items-center justify-between gap-3">
          <div class="flex items-center gap-2">
            <span
              class="rounded-full px-2.5 py-1 text-[11px] uppercase tracking-[0.14em]"
              :class="award.isWinner ? 'border border-emerald-300/15 bg-emerald-300/10 text-emerald-100' : 'border border-amber-300/15 bg-amber-300/10 text-amber-100'"
            >
              {{ award.isWinner ? 'Winner' : 'Nominee' }}
            </span>
            <span class="text-xs uppercase tracking-[0.18em] text-slate-400">{{ award.year }}</span>
          </div>
          <span class="text-xs text-slate-400">{{ award.category }}</span>
        </div>

        <div class="mt-3 text-sm leading-6 text-slate-200">
          {{ award.text }}
        </div>

        <div class="mt-3 flex flex-wrap gap-2">
          <NuxtLink
            v-for="nominee in award.nominees"
            :key="nominee.id"
            :to="`/people/${nominee.id}`"
            class="rounded-full border border-cyan-300/15 bg-cyan-300/10 px-3 py-1 text-xs uppercase tracking-[0.16em] text-cyan-100 transition hover:border-cyan-300/40 hover:bg-cyan-300/20"
          >
            {{ nominee.displayName }}
          </NuxtLink>
        </div>

        <div v-if="award.event?.length" class="mt-3 text-xs text-slate-400">
          <span v-for="event in award.event" :key="event.id" class="mr-2">{{ event.name }}</span>
        </div>
      </article>
    </div>

    <div v-if="loading" class="mt-4 rounded-xl border border-white/10 bg-white/5 p-4 text-sm text-slate-300">
      Loading awards...
    </div>
    <div v-else-if="error" class="mt-4 rounded-xl border border-rose-400/20 bg-rose-500/10 p-4 text-sm text-rose-200">
      Failed to load awards.
    </div>
  </section>
</template>

<script setup lang="ts">
import type { IGetTitleAwardsResponse } from "~~/shared/types/imdb"
import PaginationControls from "~/components/common/pagination-controls.vue"
import { useTokenPaginationRequest } from "~/composables/useTokenPaginationRequest"

const props = defineProps<{
  id: string
}>()

const stats = ref<IGetTitleAwardsResponse["stats"] | null>(null)
const pageSize = 3
const {
  items: nominations,
  response,
  totalCount,
  nextPageToken,
  loading,
  error,
  canGoPrev,
  loadPage,
  loadNext,
  loadPrev,
} = useTokenPaginationRequest<IGetTitleAwardsResponse, IGetTitleAwardsResponse["awardNominations"][number]>({
  pageSize,
  fetchPage: (pageToken) => $fetch<IGetTitleAwardsResponse>(`/api/imdb/movies/${props.id}/awards`, {
    query: { pageSize, pageToken },
  }),
  mapItems: (response) => response.awardNominations ?? [],
  mapTotalCount: (response) => response.stats?.nominationCount ?? response.awardNominations?.length ?? 0,
  mapNextPageToken: (response) => response.nextPageToken ?? "",
})

watch(
  () => props.id,
  async () => {
    await loadPage("")
    stats.value = response.value?.stats ?? null
  },
  { immediate: true },
)
</script>
