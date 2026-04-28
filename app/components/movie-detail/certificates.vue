<template>
  <section class="rounded-[2rem] border border-white/10 bg-slate-950/75 p-6">
    <h2 class="text-xl font-semibold text-white">Certificates</h2>

    <div class="mt-4">
      <div class="mt-3 grid gap-3 sm:grid-cols-2">
        <label class="grid gap-2">
          <span class="text-xs uppercase tracking-[0.18em] text-slate-400">Country</span>
          <select
            v-model="selectedCountry"
            class="h-11 rounded-xl border border-white/10 bg-slate-900/90 px-3 text-sm text-white outline-none ring-0 focus:border-cyan-300/50"
          >
            <option value="">All countries</option>
            <option v-for="country in certificateCountries" :key="country" :value="country">
              {{ country }}
            </option>
          </select>
        </label>

        <label class="grid gap-2">
          <span class="text-xs uppercase tracking-[0.18em] text-slate-400">Standard</span>
          <select
            v-model="selectedRating"
            class="h-11 rounded-xl border border-white/10 bg-slate-900/90 px-3 text-sm text-white outline-none ring-0 focus:border-cyan-300/50"
          >
            <option value="">All standards</option>
            <option v-for="rating in certificateRatings" :key="rating" :value="rating">
              {{ rating }}
            </option>
          </select>
        </label>
      </div>

      <div class="mt-4 max-h-72 space-y-3 overflow-y-auto pr-1">
        <div
          v-for="group in groupedCertificates"
          :key="group.rating"
          class="rounded-xl border border-white/10 bg-white/5 p-4"
        >
          <div class="flex items-center justify-between gap-3">
            <div class="text-sm font-semibold text-white">{{ group.rating }}</div>
            <div class="text-xs text-slate-400">{{ group.countries.length }} countries</div>
          </div>
          <div class="mt-2 text-sm leading-6 text-slate-300">
            {{ group.countries.join(', ') }}
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
import type { IGetTitleResponse } from '~~/shared/types/imdb'

type Certificate = NonNullable<IGetTitleResponse['certificates']['certificates']>[number]

const props = defineProps<{
  certificates: Certificate[]
}>()

const selectedCountry = ref('')
const selectedRating = ref('')

const certificateCountries = computed(() => {
  return Array.from(new Set(props.certificates.map((certificate) => certificate.country.name))).sort()
})

const certificateRatings = computed(() => {
  return Array.from(new Set(props.certificates.map((certificate) => certificate.rating))).sort()
})

const filteredCertificates = computed(() => {
  return props.certificates.filter((certificate) => {
    const countryMatch = !selectedCountry.value || certificate.country.name === selectedCountry.value
    const ratingMatch = !selectedRating.value || certificate.rating === selectedRating.value
    return countryMatch && ratingMatch
  })
})

const groupedCertificates = computed(() => {
  const groups = new Map<string, string[]>()

  for (const certificate of filteredCertificates.value) {
    const rating = certificate.rating || 'Unknown'
    const countries = groups.get(rating) ?? []
    countries.push(certificate.country.name)
    groups.set(rating, countries)
  }

  return Array.from(groups.entries()).map(([rating, countries]) => ({
    rating,
    countries,
  }))
})
</script>
