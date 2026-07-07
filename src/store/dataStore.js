import { defineStore } from 'pinia';
import { logger } from '../plugins/logger';
import { fetchDashboardData } from '../services/api';
export const useDataStore = defineStore('data', {
    state: () => ({
        dashboard: null,
        loading: false,
        error: null,
        lastUpdatedAt: null,
        refreshCount: 0,
    }),
    getters: {
        metrics: (state) => state.dashboard?.metrics ?? [],
        trendPoints: (state) => state.dashboard?.trendPoints ?? [],
        rankItems: (state) => state.dashboard?.rankItems ?? [],
        pieItems: (state) => state.dashboard?.pieItems ?? [],
        radarItems: (state) => state.dashboard?.radarItems ?? [],
        alerts: (state) => state.dashboard?.alerts ?? [],
    },
    actions: {
        async loadDashboard(options = {}) {
            this.loading = true;
            this.error = null;
            logger.info('Dashboard state refresh started', {
                reason: options.reason ?? 'manual',
                refreshCount: this.refreshCount,
            });
            try {
                const data = await fetchDashboardData();
                this.dashboard = data;
                this.lastUpdatedAt = data.updatedAt;
                this.refreshCount += 1;
                logger.info('Dashboard state refresh completed', {
                    reason: options.reason ?? 'manual',
                    refreshCount: this.refreshCount,
                    updatedAt: data.updatedAt,
                });
            }
            catch (error) {
                this.error = '数据加载失败，请稍后重试';
                logger.error('Dashboard state refresh failed', {
                    reason: options.reason ?? 'manual',
                    error,
                });
            }
            finally {
                this.loading = false;
            }
        },
        async refreshDashboard(options = {}) {
            return this.loadDashboard({
                reason: options.reason ?? 'refresh',
            });
        },
    },
});
