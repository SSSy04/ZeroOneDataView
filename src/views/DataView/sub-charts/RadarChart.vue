<template>
  <div ref="chartRef" class="chart-box"></div>
</template>

<script setup lang="ts">
import * as echarts from 'echarts'
import { nextTick, onBeforeUnmount, onMounted, ref, watch } from 'vue'

import { logger } from '@/plugins/logger'
import type { RadarItem } from '@/types/dashboard'
import { debounce } from '@/utils/debounce'

const props = defineProps<{
  data: RadarItem[]
}>()

const chartRef = ref<HTMLDivElement | null>(null)
let chart: echarts.ECharts | null = null
let resizeObserver: ResizeObserver | null = null

const resizeChart = debounce(() => {
  chart?.resize()
}, 80)

function startResizeObserver() {
  if (!chartRef.value || resizeObserver) {
    return
  }

  resizeObserver = new ResizeObserver(() => {
    chart?.resize()
  })
  resizeObserver.observe(chartRef.value)
}

function renderChart() {
  if (!chart) {
    return
  }

  const fallbackIndicators = [
    { name: '数据治理', max: 100 },
    { name: '业务融合', max: 100 },
    { name: '智能分析', max: 100 },
    { name: '安全防护', max: 100 },
    { name: '决策支撑', max: 100 },
  ]
  const indicators = props.data.length
    ? props.data.map((item) => ({
        name: item.label,
        max: item.max,
      }))
    : fallbackIndicators
  const radarValues = props.data.length ? props.data.map((item) => item.value) : [68, 74, 71, 79, 72]

  chart.setOption(
    {
      backgroundColor: 'transparent',
      tooltip: {
        trigger: 'item',
      },
      radar: {
        center: ['50%', '55%'],
        radius: '65%',
        indicator: indicators,
        splitNumber: 4,
        axisName: {
          color: '#d7e9ff',
          margin: 8,
          padding: [3, 5],
        },
        splitLine: {
          lineStyle: {
            color: 'rgba(148, 163, 184, 0.18)',
          },
        },
        splitArea: {
          areaStyle: {
            color: ['rgba(14, 116, 144, 0.08)', 'rgba(14, 116, 144, 0.02)'],
          },
        },
        axisLine: {
          lineStyle: {
            color: 'rgba(96, 165, 250, 0.24)',
          },
        },
      },
      series: [
        {
          type: 'radar',
          data: [
            {
              value: radarValues,
              name: '能力指数',
            },
          ],
          symbol: 'circle',
          symbolSize: 6,
          lineStyle: {
            width: 3,
            color: '#22d3ee',
          },
          itemStyle: {
            color: '#22d3ee',
          },
          areaStyle: {
            color: 'rgba(34, 211, 238, 0.24)',
          },
        },
      ],
    },
    true,
  )
}

onMounted(async () => {
  logger.info('Component mounted', {
    component: 'RadarChart',
  })

  await nextTick()

  if (!chartRef.value || chartRef.value.clientWidth === 0 || chartRef.value.clientHeight === 0) {
    return
  }

  chart = echarts.init(chartRef.value)
  startResizeObserver()
  window.addEventListener('resize', resizeChart)
  renderChart()
})

watch(
  () => props.data,
  () => {
    renderChart()
  },
  { deep: true, immediate: true },
)

onBeforeUnmount(() => {
  window.removeEventListener('resize', resizeChart)
  resizeObserver?.disconnect()
  resizeObserver = null
  chart?.dispose()
  chart = null
})
</script>