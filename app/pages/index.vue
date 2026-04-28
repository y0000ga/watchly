<template>
  <div class="relative overflow-hidden">
    <div
      class="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_top_left,_rgba(34,211,238,0.22),_transparent_30%),radial-gradient(circle_at_top_right,_rgba(16,185,129,0.18),_transparent_24%),linear-gradient(180deg,_rgba(2,6,23,0.95),_rgba(2,6,23,1))]"/>
    <div
      class="pointer-events-none absolute inset-0 opacity-30 [background-image:linear-gradient(rgba(148,163,184,0.12)_1px,transparent_1px),linear-gradient(90deg,rgba(148,163,184,0.12)_1px,transparent_1px)] [background-size:42px_42px]"/>

    <main class="relative mx-auto flex min-h-[calc(100vh-120px)] max-w-7xl flex-col gap-6 px-4 py-6 lg:py-10">
      <section
        class="overflow-hidden rounded-[2rem] border border-cyan-400/15 bg-slate-950/80 shadow-[0_0_0_1px_rgba(34,211,238,0.06)_inset,0_30px_120px_rgba(0,0,0,0.55)] backdrop-blur">
        <div class="grid gap-2 p-6 lg:p-8 relative">
          <div class="absolute -right-6 top-8 h-40 w-40 rounded-full bg-emerald-400/15 blur-3xl"/>
          <div>
            <p class="text-sm text-slate-300">Types</p>
            <div class="mt-3 flex flex-wrap gap-2">
              <button
v-for="type of Object.values(OperationType)" :key="type" type="button"
                class="rounded-full border px-3 py-2 text-xs font-semibold uppercase tracking-[0.14em] transition"
                :class="isSelectedType(type)
                  ? 'border-cyan-300/50 bg-cyan-300/15 text-cyan-100 shadow-[0_0_24px_rgba(34,211,238,0.16)]'
                  : 'border-white/10 bg-white/5 text-slate-300 hover:border-cyan-300/30 hover:bg-cyan-300/10'"
                @click="toggleType(type)">
                {{ type }}
              </button>
            </div>
          </div>

          <div class="flex items-center justify-between gap-3">
            <div>
              <p class="text-sm text-slate-300">Interests</p>
              <p class="mt-1 text-xs uppercase tracking-[0.18em] text-slate-500">
                {{ filters.interestIds.length ? `${filters.interestIds.length} selected` : 'Choose by category' }}
              </p>
            </div>
            <button
type="button"
              class="rounded-full border border-emerald-300/20 bg-emerald-300/10 px-4 py-2 text-xs font-semibold uppercase tracking-[0.14em] text-emerald-100 transition hover:border-emerald-300/40 hover:bg-emerald-300/15"
              @click="showInterestModal = true">
              Open interests
            </button>
          </div>

          <div class="grid gap-4 sm:grid-cols-2">
            <label class="grid gap-2">
              <span class="text-sm text-slate-300">Sort by</span>
              <select
v-model="filters.sortBy"
                class="h-11 rounded-xl border border-white/10 bg-slate-900/90 px-3 text-sm text-white outline-none ring-0 focus:border-cyan-300/50">
                <option v-for="sortBy in Object.values(SortBy)" :key="sortBy" :value="sortBy">
                  {{ sortBy }}
                </option>
              </select>
            </label>

            <label class="grid gap-2">
              <span class="text-sm text-slate-300">Order</span>
              <select
v-model="filters.sortOrder"
                class="h-11 rounded-xl border border-white/10 bg-slate-900/90 px-3 text-sm text-white outline-none ring-0 focus:border-cyan-300/50">
                <option v-for="sortOrder in Object.values(SortOrder)" :key="sortOrder" :value="sortOrder">
                  {{ sortOrder }}
                </option>
              </select>
            </label>
          </div>
        </div>
      </section>

      <section class="grid gap-4">
        <div class="flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
          <p class="text-xs font-semibold uppercase tracking-[0.32em] text-cyan-300/90">Featured feed</p>
          <p class="text-sm text-slate-400">
            {{ loadingMore ? 'Loading more titles...' : hasMore ? 'Scroll to load more' : 'No more results' }}
          </p>
        </div>

        <div class="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
          <OverviewCard v-for="title in titles" :key="title.id" :title="title" />
        </div>

        <div ref="sentinel" class="h-12"/>

        <div v-if="loadingInitial" class="rounded-2xl border border-white/10 bg-white/5 p-5 text-slate-300">
          Loading catalog...
        </div>
      </section>
    </main>
  </div>

  <teleport to="body">
    <div
v-if="showInterestModal"
      class="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/80 px-4 py-6 backdrop-blur"
      @click.self="showInterestModal = false">
      <div
        class="max-h-[85vh] w-full max-w-5xl overflow-hidden rounded-[2rem] border border-cyan-400/15 bg-slate-950 shadow-[0_0_0_1px_rgba(34,211,238,0.06)_inset,0_30px_120px_rgba(0,0,0,0.65)]">
        <div class="flex items-center justify-between border-b border-white/10 px-6 py-5">
          <div>
            <h3 class="text-xl font-semibold text-white">Pick Interests</h3>
            <p class="mt-1 text-xs uppercase tracking-[0.18em] text-slate-400">Grouped by category</p>
          </div>
          <div class="flex items-center gap-3">
            <button
type="button"
              class="rounded-full border border-rose-400/20 bg-rose-500/10 px-4 py-2 text-sm text-rose-100 transition hover:border-rose-300/40 hover:bg-rose-500/20"
              @click="clearAllInterests">
              Clear all interests
            </button>
            <button
type="button"
              class="rounded-full border border-white/10 bg-white/5 px-4 py-2 text-sm text-white transition hover:border-cyan-300/40 hover:bg-cyan-300/10"
              @click="showInterestModal = false">
              Close
            </button>
          </div>
        </div>

        <div class="max-h-[calc(85vh-76px)] overflow-y-auto p-6">
          <div class="space-y-6">
            <section
v-for="category in interestCategories" :key="category.category"
              class="rounded-[1.5rem] border border-white/10 bg-white/5 p-5">
              <div class="flex items-center justify-between gap-3">
                <h4 class="text-sm font-semibold uppercase tracking-[0.18em] text-cyan-100">
                  {{ category.category }}
                </h4>
                <div class="flex items-center gap-3">
                  <button
type="button"
                    class="rounded-full border border-white/10 bg-white/5 px-3 py-1.5 text-[11px] font-semibold uppercase tracking-[0.14em] text-slate-300 transition hover:border-cyan-300/40 hover:bg-cyan-300/10"
                    @click="toggleCategory(category)">
                    {{ isCategorySelected(category) ? 'Clear all' : 'Select all' }}
                  </button>
                  <span class="text-xs text-slate-400">
                    {{ selectedCountByCategory(category) }} / {{ category.interests?.length ?? 0 }}
                  </span>
                </div>
              </div>

              <div class="mt-4 flex flex-wrap gap-2">
                <button
v-for="interest in category.interests ?? []" :key="interest.id" type="button"
                  class="rounded-full border px-3 py-2 text-xs font-semibold uppercase tracking-[0.14em] transition"
                  :class="isSelectedInterest(interest.id)
                    ? 'border-emerald-300/50 bg-emerald-300/15 text-emerald-100 shadow-[0_0_24px_rgba(16,185,129,0.16)]'
                    : 'border-white/10 bg-slate-900/80 text-slate-300 hover:border-emerald-300/30 hover:bg-emerald-300/10'"
                  @click="toggleInterest(interest.id)">
                  {{ interest.name }}
                </button>
              </div>
            </section>
          </div>
        </div>
      </div>
    </div>
  </teleport>
</template>

<script setup lang="ts">
import OverviewCard from '~/components/movie/overview-card.vue'
import type { IGetInterestResponse, IGetMoviesParams, IGetMoviesResponse, ITitle } from '~~/shared/types/imdb'

const filters = reactive({
  types: [] as OperationType[],
  interestIds: [] as string[],
  sortBy: SortBy.SORT_BY_YEAR,
  sortOrder: SortOrder.ASC,
})
const showInterestModal = ref(false)

const { data: interestData } = await useFetch<IGetInterestResponse>('/api/imdb/discover/interests')

const interestCategories = computed(() => {
  const categories = interestData.value?.categories
  if (!categories) return []
  return Array.isArray(categories) ? categories : [categories]
})

const titles = ref<ITitle[]>([])
const nextPageToken = ref<string | undefined>()
const loadingInitial = ref(false)
const loadingMore = ref(false)
const hasMore = computed(() => Boolean(nextPageToken.value))
const sentinel = ref<HTMLElement | null>(null)

const buildQuery = (pageToken?: string): IGetMoviesParams => ({
  sortBys: filters.sortBy,
  sortOrder: filters.sortOrder,
  types: filters.types,
  interestIds: filters.interestIds,
  pageToken,
})

const loadTitles = async (append = false) => {
  if (append) {
    if (loadingMore.value || !nextPageToken.value) return
    loadingMore.value = true
  } else {
    loadingInitial.value = true
  }

  try {
    const response = await $fetch<IGetMoviesResponse>('/api/imdb/movies', {
      query: buildQuery(append ? nextPageToken.value : undefined),
    })

    titles.value = append ? [...titles.value, ...response.titles] : response.titles
    nextPageToken.value = response.nextPageToken || undefined
  } finally {
    loadingInitial.value = false
    loadingMore.value = false
  }
}

watch(filters, () => {
  nextPageToken.value = undefined
  titles.value = []
  loadTitles(false)
}, { deep: true })

const toggleType = (type: OperationType) => {
  filters.types = filters.types.includes(type)
    ? filters.types.filter((item) => item !== type)
    : [...filters.types, type]
}

const isSelectedType = (type: OperationType) => filters.types.includes(type)

const toggleInterest = (interestId: string) => {
  filters.interestIds = filters.interestIds.includes(interestId)
    ? filters.interestIds.filter((item) => item !== interestId)
    : [...filters.interestIds, interestId]
}

const isSelectedInterest = (interestId: string) => filters.interestIds.includes(interestId)

const isCategorySelected = (category: { interests?: { id: string }[] }) => {
  const ids = category.interests?.map((interest) => interest.id) ?? []
  return ids.length > 0 && ids.every((id) => filters.interestIds.includes(id))
}

const selectedCountByCategory = (category: { interests?: { id: string }[] }) => {
  const ids = category.interests?.map((interest) => interest.id) ?? []
  return ids.filter((id) => filters.interestIds.includes(id)).length
}

const toggleCategory = (category: { interests?: { id: string }[] }) => {
  const ids = category.interests?.map((interest) => interest.id) ?? []
  if (!ids.length) return

  if (isCategorySelected(category)) {
    filters.interestIds = filters.interestIds.filter((id) => !ids.includes(id))
    return
  }

  filters.interestIds = Array.from(new Set([...filters.interestIds, ...ids]))
}

const clearAllInterests = () => {
  filters.interestIds = []
}

onMounted(async () => {
  await loadTitles(false)
})

useIntersectionObserver(
  sentinel,
  ([entry]) => {
    if (entry?.isIntersecting && hasMore.value && !loadingInitial.value) {
      loadTitles(true)
    }
  },
  {
    threshold: 0.1,
  },
)
</script>
