<template>
  <div ref="chartRef" class="chart-box"></div>
</template>

<script setup lang="ts">
import * as echarts from 'echarts'
import { nextTick, onBeforeUnmount, onMounted, ref, watch } from 'vue'

import { logger } from '@/plugins/logger'
import type { TrendPoint } from '@/types/dashboard'
import { debounce } from '@/utils/debounce'
import { formatNumber } from '@/utils/format'

const props = defineProps<{
  data: TrendPoint[]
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

  chart.setOption(
    {
      backgroundColor: 'transparent',
      animationDuration: 1200,
      color: ['#22d3ee', '#60a5fa'],
      tooltip: {
        trigger: 'axis',
        axisPointer: {
          type: 'cross',
          lineStyle: {
            color: 'rgba(103, 232, 249, 0.4)',
          },
        },
      },
      legend: {
        top: 0,
        right: 0,
        textStyle: {
          color: '#9fb7d0',
        },
      },
      grid: {
        top: 34,
        left: 48,
        right: 18,
        bottom: 28,
      },
      xAxis: {
        type: 'category',
        boundaryGap: false,
        data: props.data.map((item) => item.label),
        axisLine: {
          lineStyle: {
            color: 'rgba(96, 165, 250, 0.25)',
          },
        },
        axisTick: {
          show: false,
        },
        axisLabel: {
          color: '#9fb7d0',
        },
      },
      yAxis: {
        type: 'value',
        splitLine: {
          lineStyle: {
            color: 'rgba(148, 163, 184, 0.14)',
          },
        },
        axisLabel: {
          color: '#9fb7d0',
          formatter: (value: number) => formatNumber(value),
        },
      },
      series: [
        {
          name: '核心访问',
          type: 'line',
          smooth: true,
          symbol: 'circle',
          symbolSize: 8,
          lineStyle: {
            width: 4,
          },
          itemStyle: {
            color: '#22d3ee',
          },
          areaStyle: {
            color: new echarts.graphic.LinearGradient(0, 0, 0, 1, [
              { offset: 0, color: 'rgba(34, 211, 238, 0.45)' },
              { offset: 1, color: 'rgba(34, 211, 238, 0.02)' },
            ]),
          },
          data: props.data.map((item) => item.primary),
        },
        {
          name: '辅助指标',
          type: 'line',
          smooth: true,
          symbol: 'circle',
          symbolSize: 6,
          lineStyle: {
            width: 3,
            color: '#60a5fa',
          },
          itemStyle: {
            color: '#60a5fa',
          },
          data: props.data.map((item) => item.secondary),
        },
      ],
    },
    true,
  )
}

onMounted(async () => {
  logger.info('Component mounted', {
    component: 'LineChart',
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