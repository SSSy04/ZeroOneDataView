import { createPinia, setActivePinia } from 'pinia'
import { beforeEach, describe, expect, it, vi } from 'vitest'

import type { DashboardData } from '../../types/dashboard'

const { fetchDashboardDataMock } = vi.hoisted(() => ({
  fetchDashboardDataMock: vi.fn(),
}))

vi.mock('../../services/api', () => ({
  fetchDashboardData: fetchDashboardDataMock,
}))

import { useDataStore } from '../../store/dataStore'

function createDashboardFixture(): DashboardData {
  return {
    title: 'ZeroOneDataView',
    subtitle: 'Fixture',
    updatedAt: '2026-07-07T08:00:00.000Z',
    metrics: [],
    trendPoints: [],
    rankItems: [],
    pieItems: [],
    radarItems: [],
    alerts: [],
  }
}

describe('useDataStore', () => {
  beforeEach(() => {
    setActivePinia(createPinia())
    fetchDashboardDataMock.mockReset()
  })

  it('loads dashboard data into state', async () => {
    fetchDashboardDataMock.mockResolvedValueOnce(createDashboardFixture())

    const store = useDataStore()
    await store.loadDashboard({ reason: 'test-load' })

    expect(store.loading).toBe(false)
    expect(store.error).toBeNull()
    expect(store.dashboard?.title).toBe('ZeroOneDataView')
    expect(store.refreshCount).toBe(1)
  })

  it('stores an error when the request fails', async () => {
    fetchDashboardDataMock.mockRejectedValueOnce(new Error('network down'))

    const store = useDataStore()
    await store.loadDashboard({ reason: 'test-error' })

    expect(store.loading).toBe(false)
    expect(store.dashboard).toBeNull()
    expect(store.error).toBe('数据加载失败，请稍后重试')
  })
})