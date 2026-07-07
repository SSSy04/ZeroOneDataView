<template>
  <section class="panel-card flex h-full min-h-0 flex-col">
    <header v-if="title || subtitle" class="panel-card__header">
      <div>
        <h3 class="tech-title text-[18px] font-semibold text-cyan-100">{{ title }}</h3>
        <p v-if="subtitle" class="mt-1 text-sm text-slate-400">
          {{ subtitle }}
        </p>
      </div>
      <div class="mt-1 h-2 w-24 rounded-full bg-gradient-to-r from-cyan-400 via-blue-400 to-fuchsia-400 opacity-80"></div>
    </header>

    <div class="panel-card__body flex min-h-0 flex-1 flex-col">
      <slot />
    </div>
  </section>
</template>

<script setup lang="ts">
defineProps<{
  title: string
  subtitle?: string
}>()
</script>