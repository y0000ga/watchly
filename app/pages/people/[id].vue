<template>
  <NuxtErrorBoundary>
    <div class="relative overflow-hidden">
      <div class="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_top_left,_rgba(34,211,238,0.2),_transparent_30%),radial-gradient(circle_at_top_right,_rgba(16,185,129,0.14),_transparent_24%),linear-gradient(180deg,_rgba(2,6,23,0.95),_rgba(2,6,23,1))]" />
      <div class="pointer-events-none absolute inset-0 opacity-25 [background-image:linear-gradient(rgba(148,163,184,0.12)_1px,transparent_1px),linear-gradient(90deg,rgba(148,163,184,0.12)_1px,transparent_1px)] [background-size:42px_42px]" />

      <main class="relative mx-auto max-w-6xl px-4 py-6 lg:py-10">
        <div v-if="pending" class="space-y-6">
          <div class="h-80 animate-pulse rounded-[2rem] border border-white/10 bg-white/5" />
          <div class="grid gap-6 lg:grid-cols-3">
            <div class="h-48 animate-pulse rounded-[2rem] border border-white/10 bg-white/5" />
            <div class="h-48 animate-pulse rounded-[2rem] border border-white/10 bg-white/5" />
            <div class="h-48 animate-pulse rounded-[2rem] border border-white/10 bg-white/5" />
          </div>
        </div>

        <div v-else-if="error" class="rounded-2xl border border-rose-400/20 bg-rose-500/10 p-6 text-rose-200">
          Failed to load person details.
        </div>

        <div v-else-if="person" class="space-y-6">
          <section class="overflow-hidden rounded-[2rem] border border-cyan-400/15 bg-slate-950/80 backdrop-blur">
            <div class="grid gap-6 p-6 lg:grid-cols-[280px_minmax(0,1fr)] lg:p-8">
              <div class="overflow-hidden rounded-[1.75rem] border border-white/10 bg-slate-900/70">
                <div class="aspect-[3/4] bg-gradient-to-br from-cyan-400/20 via-slate-900 to-emerald-400/10">
                  <img
                    v-if="person.primaryImage?.url"
                    :src="person.primaryImage.url"
                    :alt="person.displayName"
                    class="h-full w-full object-cover"
                  >
                  <div v-else class="grid h-full w-full place-items-center text-6xl font-black text-white/70">
                    {{ person.displayName.slice(0, 1) }}
                  </div>
                </div>
              </div>

              <div class="flex min-w-0 flex-col justify-between gap-6">
                <div>
                  <p class="text-xs font-semibold uppercase tracking-[0.32em] text-cyan-300/90">Person Profile</p>
                  <h1 class="mt-3 text-4xl font-black tracking-[-0.06em] text-white sm:text-5xl">
                    {{ person.displayName }}
                  </h1>
                  <p class="mt-3 text-sm uppercase tracking-[0.18em] text-slate-400">
                    {{ person.birthName || '-' }}
                  </p>
                  <p v-if="person.alternativeNames?.length" class="mt-2 text-sm uppercase tracking-[0.18em] text-slate-500">
                    Also known as: {{ person.alternativeNames.join(', ') }}
                  </p>
                  <p class="mt-5 max-w-3xl text-sm leading-7 text-slate-300 sm:text-base">
                    {{ person.biography || 'No biography available.' }}
                  </p>
                </div>

                <div class="grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
                  <div class="rounded-2xl border border-white/10 bg-white/5 p-4 shadow-[0_0_0_1px_rgba(255,255,255,0.03)_inset]">
                    <div class="text-xs uppercase tracking-[0.2em] text-slate-400">Birth</div>
                    <div class="mt-2 text-sm font-semibold text-white">{{ formatDate(person.birthDate) }}</div>
                    <div class="mt-1 text-sm text-slate-400">{{ person.birthLocation || '-' }}</div>
                  </div>
                  <div class="rounded-2xl border border-white/10 bg-white/5 p-4 shadow-[0_0_0_1px_rgba(255,255,255,0.03)_inset]">
                    <div class="text-xs uppercase tracking-[0.2em] text-slate-400">Height</div>
                    <div class="mt-2 text-sm font-semibold text-white">
                      {{ person.heightCm ? `${person.heightCm} cm` : '-' }}
                    </div>
                    <div class="mt-1 text-sm text-slate-400">
                      {{ person.primaryProfessions?.join(', ') || '-' }}
                    </div>
                  </div>
                  <div class="rounded-2xl border border-white/10 bg-white/5 p-4 shadow-[0_0_0_1px_rgba(255,255,255,0.03)_inset]">
                    <div class="text-xs uppercase tracking-[0.2em] text-slate-400">Meter Rank</div>
                    <div class="mt-2 text-sm font-semibold text-white">
                      {{ person.meterRanking?.currentRank ?? '-' }}
                    </div>
                    <div class="mt-1 text-sm text-slate-400">
                      {{ person.meterRanking?.changeDirection ?? '-' }}
                    </div>
                  </div>
                  <div class="rounded-2xl border border-white/10 bg-white/5 p-4 shadow-[0_0_0_1px_rgba(255,255,255,0.03)_inset]">
                    <div class="text-xs uppercase tracking-[0.2em] text-slate-400">Life</div>
                    <div class="mt-2 text-sm font-semibold text-white">
                      {{ person.deathDate ? formatDate(person.deathDate) : 'Alive' }}
                    </div>
                    <div class="mt-1 text-sm text-slate-400">
                      {{ person.deathLocation || person.deathReason || '-' }}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </section>

          <section v-if="relationships.length" class="rounded-[2rem] border border-white/10 bg-slate-950/75 p-6">
            <div class="flex items-center justify-between gap-3">
              <div>
                <h2 class="text-xl font-semibold text-white">Relationships</h2>
                <p class="mt-1 text-xs uppercase tracking-[0.18em] text-slate-400">Connected names</p>
              </div>
              <div class="text-xs text-slate-400">{{ relationships.length }}</div>
            </div>

            <div class="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
              <article
                v-for="relation in relationships"
                :key="`${relation.relationType}-${relation.name.id}`"
                class="overflow-hidden rounded-2xl border border-white/10 bg-white/5 p-4 shadow-[0_0_0_1px_rgba(255,255,255,0.03)_inset]"
              >
                <div class="flex items-center gap-3">
                  <div class="h-14 w-14 overflow-hidden rounded-xl border border-white/10 bg-slate-900">
                    <img
                      v-if="relation.name.primaryImage?.url"
                      :src="relation.name.primaryImage.url"
                      :alt="relation.name.displayName"
                      class="h-full w-full object-cover"
                    >
                    <div v-else class="grid h-full w-full place-items-center text-xs text-slate-500">
                      No Image
                    </div>
                  </div>

                  <div class="min-w-0">
                    <NuxtLink
                      :to="`/people/${relation.name.id}`"
                      class="truncate text-sm font-semibold text-white transition hover:text-cyan-300"
                    >
                      {{ relation.name.displayName }}
                    </NuxtLink>
                    <div class="mt-1 text-xs uppercase tracking-[0.18em] text-slate-400">
                      {{ relation.relationType }}
                    </div>
                  </div>
                </div>

                <div v-if="relation.attributes?.length" class="mt-3 flex flex-wrap gap-2">
                  <span
                    v-for="attribute in relation.attributes"
                    :key="attribute"
                    class="rounded-full border border-emerald-300/15 bg-emerald-300/10 px-3 py-1 text-[11px] uppercase tracking-[0.16em] text-emerald-100"
                  >
                    {{ attribute }}
                  </span>
                </div>
              </article>
            </div>
          </section>

          <MovieDetailPeopleImages :id="id" />
          <MovieDetailFilmography :id="id" />
          <MovieDetailTrivia :id="id" />
        </div>
      </main>
    </div>
    <template #error="{ error, clearError }">
      <div class="min-h-screen bg-neutral-950 px-4 py-10 text-white">
        <div class="mx-auto flex max-w-2xl flex-col gap-6 rounded-[2rem] border border-white/10 bg-white/5 p-8 shadow-[0_0_0_1px_rgba(255,255,255,0.03)_inset]">
          <div>
            <p class="text-xs font-semibold uppercase tracking-[0.32em] text-cyan-300/90">Something broke</p>
            <h1 class="mt-3 text-3xl font-black tracking-[-0.04em]">
              {{ error?.name || 500 }}
            </h1>
            <p class="mt-3 text-sm leading-6 text-slate-300">
              {{ error?.message || 'The page could not be rendered.' }}
            </p>
          </div>

          <div class="flex flex-wrap gap-3">
            <button
              type="button"
              class="rounded-full border border-cyan-300/30 bg-cyan-300/10 px-4 py-2 text-sm font-semibold text-cyan-100 transition hover:border-cyan-300/50 hover:bg-cyan-300/20"
              @click="clearError()"
            >
              Try again
            </button>
            <NuxtLink
              to="/"
              class="rounded-full border border-white/10 bg-white/5 px-4 py-2 text-sm font-semibold text-white transition hover:border-white/20 hover:bg-white/10"
            >
              Back home
            </NuxtLink>
          </div>
        </div>
      </div>
    </template>
  </NuxtErrorBoundary>
</template>

<script setup lang="ts">
import type { IGetPeopleRelationshipsResponse, IGetPeopleResponse } from '~~/shared/types/imdb'
import MovieDetailTrivia from '~/components/movie-detail/trivia.vue'
import MovieDetailPeopleImages from '~/components/movie-detail/people-images.vue'
import MovieDetailFilmography from '~/components/movie-detail/filmography.vue'

const route = useRoute()
const id = computed(() => route.params.id as string)

const { data, pending, error } = await useFetch<{ people: IGetPeopleResponse; relationships: IGetPeopleRelationshipsResponse }>(
  () => `/api/imdb/people/${id.value}`,
  { watch: [id] },
)

const person = computed(() => data.value?.people)
const relationships = computed(() => data.value?.relationships.relationships ?? [])

const formatDate = (date?: { year?: number; month?: number; day?: number }) => {
  if (!date?.year) return '-'
  const month = date.month ? String(date.month).padStart(2, '0') : '01'
  const day = date.day ? String(date.day).padStart(2, '0') : '01'
  return `${date.year}-${month}-${day}`
}
</script>
