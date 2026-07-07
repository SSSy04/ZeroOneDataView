<template>
  <div ref="chartRef" class="chart-box"></div>
</template>

<script setup lang="ts">
import * as echarts from 'echarts'
import { nextTick, onBeforeUnmount, onMounted, ref, watch } from 'vue'

import { logger } from '@/plugins/logger'
import type { RankItem } from '@/types/dashboard'
import { debounce } from '@/utils/debounce'
import { formatNumber } from '@/utils/format'

const props = defineProps<{
  data: RankItem[]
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

  const labels = props.data.map((item) => item.label).reverse()
  const values = props.data.map((item) => item.value).reverse()

  chart.setOption(
    {
      backgroundColor: 'transparent',
      animationDuration: 1200,
      grid: {
        top: 18,
        left: 32,
        right: 20,
        bottom: 18,
        containLabel: true,
      },
      tooltip: {
        trigger: 'axis',
        axisPointer: {
          type: 'shadow',
        },
      },
      xAxis: {
        type: 'value',
        axisLabel: {
          color: '#9fb7d0',
          formatter: (value: number) => formatNumber(value),
        },
        splitLine: {
          lineStyle: {
            color: 'rgba(148, 163, 184, 0.12)',
          },
        },
      },
      yAxis: {
        type: 'category',
        data: labels,
        axisLabel: {
          color: '#d7e9ff',
        },
        axisTick: {
          show: false,
        },
        axisLine: {
          lineStyle: {
            color: 'rgba(96, 165, 250, 0.25)',
          },
        },
      },
      series: [
        {
          type: 'bar',
          data: values,
          barWidth: 18,
          itemStyle: {
            borderRadius: [0, 14, 14, 0],
            color: new echarts.graphic.LinearGradient(0, 0, 1, 0, [
              { offset: 0, color: 'rgba(34, 211, 238, 0.25)' },
              { offset: 0.5, color: 'rgba(34, 211, 238, 0.92)' },
              { offset: 1, color: 'rgba(96, 165, 250, 1)' },
            ]),
          },
          label: {
            show: true,
            position: 'right',
            color: '#d7f5ff',
            formatter: (params: { value: number }) => formatNumber(params.value),
          },
        },
      ],
    },
    true,
  )
}

onMounted(async () => {
  logger.info('Component mounted', {
    component: 'BarChart',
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