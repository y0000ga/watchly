<template>
  <section class="rounded-[2rem] border border-white/10 bg-slate-950/75 p-6">
    <div class="flex items-center justify-between gap-3">
      <div>
        <h2 class="text-xl font-semibold text-white">Credits</h2>
        <p class="mt-1 text-xs uppercase tracking-[0.18em] text-slate-400">Cast and crew credits</p>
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

    <div class="mt-4 grid gap-3 sm:grid-cols-2 xl:grid-cols-3">
      <article
        v-for="(credit, index) in credits"
        :key="`${credit.name?.id ?? index}-${credit.category}-${credit.title?.id ?? index}`"
        class="overflow-hidden rounded-2xl border border-white/10 bg-white/5 shadow-[0_0_0_1px_rgba(255,255,255,0.03)_inset]"
      >
        <div class="flex h-full flex-col">
          <div class="aspect-[3/4] bg-slate-900">
            <NuxtLink
              v-if="credit.name?.id"
              :to="`/people/${credit.name.id}`"
              class="block h-full w-full transition hover:opacity-90"
            >
              <img
                v-if="credit.name?.primaryImage?.url"
                :src="credit.name.primaryImage.url"
                :alt="credit.name?.displayName ?? '-'"
                class="h-full w-full object-cover"
                loading="lazy"
              >
              <div v-else class="grid h-full w-full place-items-center text-[10px] font-semibold uppercase tracking-[0.18em] text-slate-400">
                {{ credit.name?.displayName?.slice(0, 1) ?? '-' }}
              </div>
            </NuxtLink>
            <div v-else class="grid h-full w-full place-items-center text-[10px] font-semibold uppercase tracking-[0.18em] text-slate-400">
              {{ credit.name?.displayName?.slice(0, 1) ?? '-' }}
            </div>
          </div>

          <div class="flex flex-1 flex-col gap-3 p-4">
            <div class="flex flex-wrap items-center gap-2">
              <NuxtLink
                v-if="credit.name?.id"
                :to="`/people/${credit.name.id}`"
                class="truncate text-sm font-semibold text-white transition hover:text-cyan-300"
              >
                {{ credit.name?.displayName ?? '-' }}
              </NuxtLink>
              <div v-else class="truncate text-sm font-semibold text-white">
                {{ credit.name?.displayName ?? '-' }}
              </div>

              <span class="rounded-full border border-cyan-300/15 bg-cyan-300/10 px-2.5 py-1 text-[10px] uppercase tracking-[0.16em] text-cyan-100">
                {{ credit.category }}
              </span>
            </div>

            <div class="text-[11px] uppercase tracking-[0.2em] text-slate-400">
              {{ credit.title?.primaryTitle ?? '-' }}
            </div>

            <div class="mt-auto flex flex-wrap gap-2">
              <span
                v-for="character in credit.characters ?? []"
                :key="character"
                class="rounded-full border border-emerald-300/15 bg-emerald-300/10 px-2.5 py-1 text-[11px] uppercase tracking-[0.16em] text-emerald-100"
              >
                {{ character }}
              </span>
            </div>
          </div>
        </div>
      </article>
    </div>

    <div v-if="loading" class="mt-4 rounded-xl border border-white/10 bg-white/5 p-4 text-sm text-slate-300">
      Loading credits...
    </div>
    <div v-else-if="error" class="mt-4 rounded-xl border border-rose-400/20 bg-rose-500/10 p-4 text-sm text-rose-200">
      Failed to load credits.
    </div>
  </section>
</template>

<script setup lang="ts">
import type { IGetTitleCreditsResponse } from "~~/shared/types/imdb"
import PaginationControls from "~/components/common/pagination-controls.vue"
import { useTokenPaginationRequest } from "~/composables/useTokenPaginationRequest"

const props = defineProps<{
  id: string
}>()

const pageSize = 3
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
} = useTokenPaginationRequest<IGetTitleCreditsResponse, IGetTitleCreditsResponse["credits"][number]>({
  pageSize,
  fetchPage: (pageToken) => $fetch<IGetTitleCreditsResponse>(`/api/imdb/movies/${props.id}/credits`, {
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
