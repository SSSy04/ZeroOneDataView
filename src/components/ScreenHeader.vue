<template>
  <header class="panel-card flex items-center justify-between gap-6 px-6 py-5">
    <div class="min-w-0">
      <p class="tech-title text-sm text-cyan-300/90">ZeroOneDataView / School Big Screen</p>
      <h1 class="mt-2 text-[34px] font-semibold tracking-[0.08em] text-white">
        {{ title }}
      </h1>
      <p class="mt-2 text-sm text-slate-400">
        {{ subtitle }}
      </p>
    </div>

    <div class="flex shrink-0 flex-col items-end gap-3 text-right">
      <div class="neon-chip rounded-full px-4 py-2 text-sm text-cyan-100">
        {{ loading ? '数据同步中' : '实时同步' }}
      </div>
      <div class="text-sm text-slate-300">
        <span class="text-slate-500">更新时间</span>
        <span class="ml-2 font-medium text-cyan-100">{{ formattedUpdatedAt }}</span>
      </div>
      <div class="text-xs tracking-[0.22em] text-slate-500 uppercase">
        {{ refreshHint }}
      </div>
    </div>
  </header>
</template>

<script setup lang="ts">
import { computed } from 'vue'

import { formatDateTime } from '../utils/format'

const props = defineProps<{
  title: string
  subtitle: string
  updatedAt?: string | null
  loading?: boolean
  refreshHint?: string
}>()

const formattedUpdatedAt = computed(() => {
  if (!props.updatedAt) {
    return '等待首次刷新'
  }

  return formatDateTime(new Date(props.updatedAt))
})
</script>