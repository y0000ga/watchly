<template>
  <div class="rounded-[1.5rem] border border-white/10 bg-slate-950/75 p-4 sm:p-5">
    <div class="flex items-center justify-between gap-3">
      <h2 class="text-sm font-semibold uppercase tracking-[0.22em] text-white">AKAs</h2>
      <span class="text-xs text-slate-400">{{ filteredAkas.length }} / {{ akas.length }} entries</span>
    </div>

    <div class="mt-3 grid gap-2">
      <label class="grid gap-2">
        <span class="text-xs uppercase tracking-[0.18em] text-slate-400">Country</span>
        <select
          v-model="selectedCountry"
          class="h-10 rounded-xl border border-white/10 bg-slate-900/90 px-3 text-sm text-white outline-none ring-0 focus:border-cyan-300/50"
        >
          <option value="">All countries</option>
          <option v-for="country in akaCountries" :key="country" :value="country">
            {{ country }}
          </option>
        </select>
      </label>
    </div>

    <div class="mt-3 max-h-56 space-y-2 overflow-y-auto pr-1">
      <div
        v-for="aka in filteredAkas"
        :key="`${aka.country?.code ?? 'xx'}-${aka.text}`"
        class="rounded-lg border border-white/10 bg-white/5 px-3 py-2"
      >
        <div class="truncate text-sm text-white">{{ aka.text }}</div>
        <div class="mt-1 text-[11px] text-slate-400">
          {{ aka.country?.name ?? 'Unknown country' }}
          <span v-if="aka.language"> · {{ aka.language.name }}</span>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import type { IGetTitleResponse } from '~~/shared/types/imdb'

type Aka = NonNullable<IGetTitleResponse['akas']['akas']>[number]

const props = defineProps<{
  akas: Aka[]
}>()

const selectedCountry = ref('')

const akaCountries = computed(() => {
  return Array.from(new Set(props.akas.map((aka) => aka.country?.name).filter(Boolean) as string[])).sort()
})

const filteredAkas = computed(() => {
  if (!selectedCountry.value) return props.akas
  return props.akas.filter((aka) => aka.country?.name === selectedCountry.value)
})
</script>
