<script setup lang="ts">
import type { ITitle } from '~~/shared/types/imdb';


const props = defineProps<{
    title: ITitle
}>()

const visibleGenres = computed(() => props.title.genres.slice(0, 4))
const hasMoreGenres = computed(() => props.title.genres.length > visibleGenres.value.length)

const goDetail = async () => {
    navigateTo(`/movie/${props.title.id}`)
}

</script>

<template>
    <article
class="flex h-[30rem] flex-col overflow-hidden rounded-[1.5rem] border border-white/10 bg-slate-950/75 shadow-[0_0_0_1px_rgba(255,255,255,0.03)_inset] transition-transform duration-150 hover:-translate-y-1"
        @click="goDetail">
        <div
            class="relative aspect-[16/10] overflow-hidden bg-gradient-to-br from-cyan-400/20 via-slate-900 to-emerald-400/10">
            <div class="absolute -left-8 bottom-0 h-32 w-32 rounded-full bg-cyan-400/20 blur-3xl"/>
            <img
v-if="title.primaryImage?.url" :src="title.primaryImage.url" :alt="title.primaryTitle"
                class="h-full w-full object-cover">
            <div v-else class="grid h-full w-full place-items-center text-5xl font-black text-white/70">
                {{ title.primaryTitle }}
            </div>
        </div>
        <div class="flex min-h-0 flex-1 flex-col gap-2 p-4">
            <div class="flex items-center justify-between gap-3 text-[10px] uppercase tracking-[0.18em] text-slate-400">
                <span class="truncate">{{ title.type }}</span>
                <span class="shrink-0">{{ title.startYear || 'unknown' }} - {{ title.endYear || 'now' }}</span>
            </div>
            <h3 class="line-clamp-1 text-lg font-semibold leading-6 text-white">
                {{ title.primaryTitle }}
            </h3>
            <p
                class="min-h-0 flex-1 overflow-hidden text-sm leading-5 text-slate-300 [display:-webkit-box] [-webkit-box-orient:vertical] [-webkit-line-clamp:3]">
                {{ title.plot || "No plot summary available yet." }}
            </p>
            <div class="mt-auto flex min-h-0 flex-nowrap gap-2 overflow-hidden">
                <span
v-for="genre in visibleGenres" :key="genre"
                    class="min-w-0 shrink rounded-full border border-cyan-300/15 bg-cyan-300/10 px-2.5 py-1 text-[10px] uppercase tracking-[0.16em] text-cyan-100">
                    {{ genre }}
                </span>
                <span
v-if="hasMoreGenres"
                    class="shrink-0 rounded-full border border-white/10 bg-white/5 px-2.5 py-1 text-[10px] uppercase tracking-[0.16em] text-slate-300">
                    ...
                </span>
            </div>
        </div>
    </article>
</template>
