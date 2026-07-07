<template>
  <div ref="chartRef" class="chart-box"></div>
</template>

<script setup lang="ts">
import * as echarts from 'echarts'
import { nextTick, onBeforeUnmount, onMounted, ref, watch } from 'vue'

import { logger } from '@/plugins/logger'
import type { PieItem } from '@/types/dashboard'
import { debounce } from '@/utils/debounce'

const props = defineProps<{
  data: PieItem[]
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
      tooltip: {
        trigger: 'item',
      },
      legend: {
        orient: 'vertical',
        right: '5%',
        top: 'center',
        textStyle: {
          color: '#9fb7d0',
        },
      },
      series: [
        {
          type: 'pie',
          radius: ['42%', '72%'],
          center: ['40%', '50%'],
          roseType: false,
          itemStyle: {
            borderColor: 'rgba(3, 7, 18, 0.9)',
            borderWidth: 2,
          },
          label: {
            color: '#d7f5ff',
            formatter: '{b}\n{d}%',
            backgroundColor: 'rgba(3, 7, 18, 0.85)',
            borderRadius: 4,
            padding: [4, 8],
          },
          labelLine: {
            length: 20,
            length2: 15,
            lineStyle: {
              color: 'rgba(103, 232, 249, 0.5)',
            },
          },
          data: props.data.map((item, index) => ({
            name: item.label,
            value: item.value,
            itemStyle: {
              color: ['#22d3ee', '#60a5fa', '#a78bfa', '#34d399'][index % 4],
            },
          })),
        },
      ],
    },
    true,
  )
}

onMounted(async () => {
  logger.info('Component mounted', {
    component: 'PieChart',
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