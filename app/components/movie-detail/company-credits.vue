<template>
  <section class="rounded-[2rem] border border-white/10 bg-slate-950/75 p-6">
    <div class="flex items-center justify-between gap-3">
      <div>
        <h2 class="text-xl font-semibold text-white">Company Credits</h2>
        <p class="mt-1 text-xs uppercase tracking-[0.18em] text-slate-400">Studio and distribution credits</p>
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
        v-for="credit in credits"
        :key="`${credit.company.id}-${credit.category}`"
        class="rounded-2xl border border-white/10 bg-white/5 p-4 shadow-[0_0_0_1px_rgba(255,255,255,0.03)_inset]"
      >
        <div class="flex flex-wrap items-center justify-between gap-3">
          <div class="text-sm font-semibold text-white">{{ credit.company.name }}</div>
          <div class="text-xs uppercase tracking-[0.18em] text-slate-400">{{ credit.category }}</div>
        </div>

        <div class="mt-3 flex flex-wrap gap-2">
          <span
            v-for="country in credit.countries"
            :key="country.code"
            class="rounded-full border border-cyan-300/15 bg-cyan-300/10 px-3 py-1 text-xs uppercase tracking-[0.16em] text-cyan-100"
          >
            {{ country.name }}
          </span>
        </div>

        <div class="mt-3 flex flex-wrap items-center justify-between gap-3 text-xs text-slate-400">
          <span>
            {{ credit.yearsInvolved?.startYear ?? '-' }} - {{ credit.yearsInvolved?.endYear ?? '-' }}
          </span>
          <div v-if="credit.attributes?.length" class="flex flex-wrap gap-2">
            <span
              v-for="attribute in credit.attributes"
              :key="attribute"
              class="rounded-full border border-emerald-300/15 bg-emerald-300/10 px-3 py-1 text-[11px] uppercase tracking-[0.16em] text-emerald-100"
            >
              {{ attribute }}
            </span>
          </div>
        </div>
      </article>
    </div>

    <div v-if="loading" class="mt-4 rounded-xl border border-white/10 bg-white/5 p-4 text-sm text-slate-300">
      Loading company credits...
    </div>
    <div v-else-if="error" class="mt-4 rounded-xl border border-rose-400/20 bg-rose-500/10 p-4 text-sm text-rose-200">
      Failed to load company credits.
    </div>
  </section>
</template>

<script setup lang="ts">
import type { IGetTitleCompanyCreditsResponse } from "~~/shared/types/imdb"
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
} = useTokenPaginationRequest<IGetTitleCompanyCreditsResponse, IGetTitleCompanyCreditsResponse["companyCredits"][number]>({
  pageSize,
  fetchPage: (pageToken) => $fetch<IGetTitleCompanyCreditsResponse>(`/api/imdb/movies/${props.id}/company-credits`, {
    query: { pageSize, pageToken },
  }),
  mapItems: (response) => response.companyCredits ?? [],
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
