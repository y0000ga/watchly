<template>
  <div class="mt-4 flex items-center justify-between gap-3">
    <div class="text-xs text-slate-400">
      <slot name="summary">
        {{ totalCount }}
      </slot>
    </div>

    <div class="flex items-center gap-3">
      <button
        type="button"
        class="rounded-full border border-white/10 bg-white/5 px-4 py-2 text-sm text-white transition hover:border-cyan-300/40 hover:bg-cyan-300/10 disabled:cursor-not-allowed disabled:opacity-40"
        :disabled="!canGoPrev || loading"
        aria-label="Previous page"
        @click="$emit('prev')"
      >
        ←
      </button>
      <button
        type="button"
        class="rounded-full border border-white/10 bg-white/5 px-4 py-2 text-sm text-white transition hover:border-cyan-300/40 hover:bg-cyan-300/10 disabled:cursor-not-allowed disabled:opacity-40"
        :disabled="!canGoNext || loading"
        aria-label="Next page"
        @click="$emit('next')"
      >
        →
      </button>
    </div>
  </div>
</template>

<script setup lang="ts">
defineProps<{
  totalCount: number
  canGoPrev: boolean
  canGoNext: boolean
  loading?: boolean
}>()

defineEmits<{
  prev: []
  next: []
}>()
</script>
