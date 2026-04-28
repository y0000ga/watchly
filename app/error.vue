<template>
  <div class="min-h-screen bg-neutral-950 px-4 py-10 text-white">
    <div
      class="mx-auto flex max-w-2xl flex-col gap-6 rounded-[2rem] border border-white/10 bg-white/5 p-8 shadow-[0_0_0_1px_rgba(255,255,255,0.03)_inset]">
      <div>
        <p class="text-xs font-semibold uppercase tracking-[0.32em] text-cyan-300/90">
          Something broke
        </p>
        <h1 class="mt-3 text-3xl font-black tracking-[-0.04em]">
          {{ error?.statusCode || 500 }} - {{ error?.statusMessage || 'Unexpected error' }}
        </h1>
        <p class="mt-3 text-sm leading-6 text-slate-300">
          {{ error?.message || 'The page could not be rendered.' }}
        </p>
      </div>

      <div class="flex flex-wrap gap-3">
        <button type="button"
          class="rounded-full border border-cyan-300/30 bg-cyan-300/10 px-4 py-2 text-sm font-semibold text-cyan-100 transition hover:border-cyan-300/50 hover:bg-cyan-300/20"
          @click="handleError">
          Try again
        </button>
        <NuxtLink to="/"
          class="rounded-full border border-white/10 bg-white/5 px-4 py-2 text-sm font-semibold text-white transition hover:border-white/20 hover:bg-white/10">
          Back home
        </NuxtLink>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
const props = defineProps<{
  error: {
    statusCode?: number
    statusMessage?: string
    message?: string
  }
}>()

const handleError = () => clearError({ redirect: '/' })
</script>
