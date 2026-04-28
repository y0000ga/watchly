<template>
  <section class="rounded-[2rem] border border-white/10 bg-slate-950/75 p-6">
    <div class="flex items-center justify-between gap-3">
      <div>
        <h2 class="text-xl font-semibold text-white">Images</h2>
        <p class="mt-1 text-xs uppercase tracking-[0.18em] text-slate-400">People image gallery</p>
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

    <div class="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
      <div
        v-for="image in images"
        :key="`${image.url}-${image.width}-${image.height}`"
        class="overflow-hidden rounded-2xl border border-white/10 bg-white/5"
      >
        <div class="aspect-[3/4] bg-slate-900">
          <img
            :src="image.url"
            :alt="image.type"
            class="h-full w-full object-cover"
            loading="lazy"
          >
        </div>
        <div class="flex items-center justify-between gap-3 px-4 py-3 text-xs text-slate-400">
          <span class="uppercase tracking-[0.18em] text-white">{{ image.type }}</span>
          <span>{{ image.width }} x {{ image.height }}</span>
        </div>
      </div>
    </div>

    <div v-if="loading" class="mt-4 rounded-xl border border-white/10 bg-white/5 p-4 text-sm text-slate-300">
      Loading images...
    </div>
    <div v-else-if="error" class="mt-4 rounded-xl border border-rose-400/20 bg-rose-500/10 p-4 text-sm text-rose-200">
      Failed to load images.
    </div>
  </section>
</template>

<script setup lang="ts">
import type { IGetPeopleImageResponse } from "~~/shared/types/imdb"
import PaginationControls from "~/components/common/pagination-controls.vue"
import { useTokenPaginationRequest } from "~/composables/useTokenPaginationRequest"

const props = defineProps<{
  id: string
}>()

const pageSize = 3
const {
  items: images,
  totalCount,
  nextPageToken,
  loading,
  error,
  canGoPrev,
  loadPage,
  loadNext,
  loadPrev,
} = useTokenPaginationRequest<IGetPeopleImageResponse, IGetPeopleImageResponse["images"][number]>({
  pageSize,
  fetchPage: (pageToken) => $fetch<IGetPeopleImageResponse>(`/api/imdb/people/${props.id}/images`, {
    query: { pageSize, pageToken },
  }),
  mapItems: (response) => response.images ?? [],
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
