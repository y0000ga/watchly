<template>
  <div class="min-h-screen bg-neutral-950 text-white">
    <NuxtLoadingIndicator />

    <header class="border-b border-white/10">
      <div class="mx-auto flex max-w-7xl items-center justify-between px-4 py-4">
        <NuxtLink to="/" class="text-lg font-semibold tracking-wide">
          Watchly
        </NuxtLink>
      </div>
    </header>

    <main class="mx-auto max-w-7xl px-4 py-6">
      <slot />
    </main>
  </div>
</template>
