import { logger } from '../plugins/logger'
import type { DashboardData } from '../types/dashboard'

import { httpClient } from './http'
import { fetchMockDashboardData } from './mockData'

// Flip this flag to false when the real backend API is ready.
const USE_MOCK_API = true

async function fetchRealDashboardData(): Promise<DashboardData> {
  const response = await httpClient.get<DashboardData>('/dashboard')
  return response.data
}

export async function fetchDashboardData(): Promise<DashboardData> {
  const source = USE_MOCK_API ? 'mock' : 'api'
  logger.info('Dashboard data request started', {
    source,
  })

  try {
    const data = USE_MOCK_API ? await fetchMockDashboardData() : await fetchRealDashboardData()

    logger.info('Dashboard data request completed', {
      source,
      updatedAt: data.updatedAt,
    })

    return data
  } catch (error) {
    logger.error('Dashboard data request failed', {
      source,
      error,
    })

    throw error
  }
}