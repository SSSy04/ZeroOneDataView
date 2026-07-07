<template>
  <div class="screen-stage">
    <div ref="screenRef" class="screen-canvas">
      <div class="screen-shell relative flex h-full flex-col gap-5">
        <ScreenHeader
          :title="store.dashboard?.title ?? 'ZeroOneDataView 零壹数据可视化大屏'"
          :subtitle="store.dashboard?.subtitle ?? '学校渐进式大数据中枢 · Mock 模拟阶段'"
          :updated-at="store.lastUpdatedAt"
          :loading="store.loading"
          refresh-hint="MOCK FIRST · API READY"
        />

        <div class="panel-card flex flex-wrap items-center gap-3 px-5 py-4">
          <div
            v-for="alert in store.alerts"
            :key="alert.id"
            class="neon-chip flex min-w-[250px] flex-1 items-center justify-between rounded-2xl px-4 py-3"
          >
            <div>
              <div class="text-xs uppercase tracking-[0.2em] text-slate-400">
                {{ alert.level }}
              </div>
              <div class="mt-1 text-sm text-cyan-50">{{ alert.title }}</div>
            </div>
            <div class="text-sm text-cyan-200">{{ alert.time }}</div>
          </div>
        </div>

        <section class="grid grid-cols-2 gap-4 xl:grid-cols-4">
          <PanelCard
            v-for="metric in store.metrics"
            :key="metric.label"
            :title="metric.label"
            :subtitle="metric.unit"
            class="metric-card"
          >
            <div class="flex h-full flex-col justify-between p-2">
              <div class="metric-card__value text-[34px] font-semibold text-white">
                {{ formatNumber(metric.value) }}
              </div>
              <div
                class="mt-4 text-sm font-medium"
                :class="metric.trend >= 0 ? 'text-emerald-300' : 'text-rose-300'"
              >
                {{ formatSignedPercent(metric.trend) }}
              </div>
            </div>
          </PanelCard>
        </section>

        <section class="grid flex-1 min-h-[560px] grid-cols-2 grid-rows-2 gap-5">
          <PanelCard title="教学趋势" subtitle="近八个周期核心指标变化">
            <LineChart class="chart-box" :data="store.trendPoints" />
          </PanelCard>

          <PanelCard title="区域排名" subtitle="各校区综合活跃度">
            <BarChart class="chart-box" :data="store.rankItems" />
          </PanelCard>

          <PanelCard title="访问渠道" subtitle="数据采集入口占比">
            <PieChart class="chart-box" :data="store.pieItems" />
          </PanelCard>

          <PanelCard title="能力雷达" subtitle="学校治理核心能力">
            <RadarChart class="chart-box" :data="store.radarItems" />
          </PanelCard>
        </section>

        <div v-if="store.error" class="panel-card border-rose-400/30 px-5 py-4 text-rose-200">
          {{ store.error }}
        </div>

        <LoadingBlock v-if="store.loading && !store.dashboard" />
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { onBeforeUnmount, onMounted, ref } from 'vue'

import PanelCard from '@/components/PanelCard.vue'
import ScreenHeader from '@/components/ScreenHeader.vue'
import LoadingBlock from '@/components/LoadingBlock.vue'
import { logger } from '@/plugins/logger'
import { useDataStore } from '@/store/dataStore'
import { formatNumber, formatSignedPercent } from '@/utils/format'
import { initAutoScale } from '@/utils/autoscale'

import BarChart from './sub-charts/BarChart.vue'
import LineChart from './sub-charts/LineChart.vue'
import PieChart from './sub-charts/PieChart.vue'
import RadarChart from './sub-charts/RadarChart.vue'

const store = useDataStore()
const screenRef = ref<HTMLDivElement | null>(null)

let stopAutoScale: (() => void) | null = null
let refreshTimer: ReturnType<typeof setInterval> | null = null

async function refreshDashboard(reason: string) {
  await store.loadDashboard({ reason })
}

onMounted(() => {
  logger.info('Component mounted', {
    component: 'DataView',
  })

  if (screenRef.value) {
    stopAutoScale = initAutoScale(screenRef.value, {
      designWidth: 1920,
      designHeight: 1080,
      resizeDelay: 80,
    })
  }

  void refreshDashboard('initial load')

  refreshTimer = window.setInterval(() => {
    void refreshDashboard('auto refresh')
  }, 30000)
})

onBeforeUnmount(() => {
  if (refreshTimer !== null) {
    window.clearInterval(refreshTimer)
  }

  stopAutoScale?.()
})
</script>