<template>
  <section class="rounded-[2rem] border border-white/10 bg-slate-950/75 p-6">
    <div class="flex items-center justify-between gap-3">
      <h2 class="text-xl font-semibold text-white">Parents Guide</h2>
      <div class="flex items-center gap-2">
        <button
          type="button"
          class="rounded-full border border-white/10 bg-white/5 px-3 py-2 text-sm text-white transition hover:border-cyan-300/40 hover:bg-cyan-300/10 disabled:cursor-not-allowed disabled:opacity-40"
          :disabled="items.length === 0"
          @click="step(-1)"
        >
          ←
        </button>
        <button
          type="button"
          class="rounded-full border border-white/10 bg-white/5 px-3 py-2 text-sm text-white transition hover:border-cyan-300/40 hover:bg-cyan-300/10 disabled:cursor-not-allowed disabled:opacity-40"
          :disabled="items.length === 0"
          @click="step(1)"
        >
          →
        </button>
      </div>
    </div>

    <div v-if="currentItem" class="mt-4 overflow-hidden rounded-2xl border border-white/10 bg-white/5 p-5">
      <div class="flex items-center justify-between gap-3">
        <div class="text-sm font-semibold text-white">
          {{ currentItem.category }}
        </div>
        <div class="text-xs text-slate-400">
          {{ currentIndex + 1 }} / {{ items.length }}
        </div>
      </div>

      <div class="mt-3 flex flex-wrap gap-2">
        <span
          v-for="severity in currentItem.severityBreakdowns"
          :key="severity.severityLevel"
          :class="severityBadgeClass(severity.severityLevel)"
        >
          {{ severity.severityLevel }}
          <span v-if="severity.voteCount">({{ severity.voteCount }})</span>
        </span>
      </div>

      <div v-if="currentItem.reviews?.length" class="mt-4 max-h-80 space-y-3 overflow-x-hidden overflow-y-auto pr-1">
        <div
          v-for="(review, index) in currentItem.reviews"
          :key="review.text"
          class="flex"
          :class="index % 2 === 0 ? 'justify-start' : 'justify-end'"
        >
          <div
            class="relative max-w-[85%] rounded-2xl border px-4 py-3 text-sm leading-6 text-slate-200 shadow-[0_10px_30px_rgba(0,0,0,0.18)]"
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
            <div class="mb-2 flex items-center gap-2 text-[11px] uppercase tracking-[0.18em] text-slate-400">
              <span>Review</span>
              <span class="h-px flex-1 bg-white/10" />
              <span>{{ index + 1 }}</span>
            </div>
            <p>{{ review.text }}</p>
          </div>
        </div>
      </div>

      <div v-else class="mt-4 text-sm text-slate-400">
        No reviews available for this category.
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
import type { IGetTitleResponse } from "~~/shared/types/imdb"

type ParentsGuideItem = NonNullable<IGetTitleResponse["parentsGuide"]["parentsGuide"]>[number]

const props = defineProps<{
  items: ParentsGuideItem[]
}>()

const currentIndex = ref(0)

watch(
  () => props.items,
  () => {
    currentIndex.value = 0
  },
)

const currentItem = computed(() => props.items[currentIndex.value])

const step = (direction: number) => {
  if (!props.items.length) return
  currentIndex.value = (currentIndex.value + direction + props.items.length) % props.items.length
}

const severityBadgeClass = (severityLevel: string) => {
  const base = "rounded-full px-2.5 py-1 text-[11px] uppercase tracking-[0.14em] border"
  const map: Record<string, string> = {
    none: "border-emerald-300/15 bg-emerald-300/10 text-emerald-100",
    mild: "border-cyan-300/15 bg-cyan-300/10 text-cyan-100",
    moderate: "border-amber-300/15 bg-amber-300/10 text-amber-100",
    severe: "border-rose-300/15 bg-rose-300/10 text-rose-100",
  }

  return `${base} ${map[severityLevel.toLowerCase()] ?? "border-white/10 bg-slate-900/80 text-slate-300"}`
}
</script>
