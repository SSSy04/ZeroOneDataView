function createAlerts() {
    return [
        {
            id: 'alert-001',
            level: 'INFO',
            title: '教学平台数据同步完成',
            time: '08:30',
        },
        {
            id: 'alert-002',
            level: 'WARN',
            title: '图书馆夜间访问量进入高位区间',
            time: '09:12',
        },
        {
            id: 'alert-003',
            level: 'ERROR',
            title: '实验楼传感器短时波动已恢复',
            time: '09:46',
        },
    ];
}
export function createMockDashboardData() {
    return {
        title: 'ZeroOneDataView 零壹数据可视化大屏',
        subtitle: '学校渐进式大数据中枢 · Mock 模拟阶段',
        updatedAt: new Date().toISOString(),
        metrics: [
            { label: '在校学生', value: 12860, unit: '人', trend: 8.4 },
            { label: '在线设备', value: 3642, unit: '台', trend: 12.1 },
            { label: '今日请求', value: 48632, unit: '次', trend: 6.3 },
            { label: '告警消除率', value: 96, unit: '%', trend: 1.8 },
        ],
        trendPoints: [
            { label: '周一', primary: 980, secondary: 820 },
            { label: '周二', primary: 1120, secondary: 950 },
            { label: '周三', primary: 1260, secondary: 1080 },
            { label: '周四', primary: 1180, secondary: 1020 },
            { label: '周五', primary: 1490, secondary: 1210 },
            { label: '周六', primary: 1710, secondary: 1390 },
            { label: '周日', primary: 1580, secondary: 1330 },
            { label: '今日', primary: 1830, secondary: 1490 },
        ],
        rankItems: [
            { label: '南湖校区', value: 1820 },
            { label: '东湖校区', value: 1650 },
            { label: '滨江校区', value: 1520 },
            { label: '高新校区', value: 1480 },
            { label: '云谷校区', value: 1360 },
            { label: '实验校区', value: 1240 },
        ],
        pieItems: [
            { label: '教学业务', value: 38 },
            { label: '行政管理', value: 24 },
            { label: '校园生活', value: 22 },
            { label: '安全运维', value: 16 },
        ],
        radarItems: [
            { label: '数据治理', value: 88, max: 100 },
            { label: '业务融合', value: 76, max: 100 },
            { label: '智能分析', value: 84, max: 100 },
            { label: '安全防护', value: 91, max: 100 },
            { label: '决策支撑', value: 79, max: 100 },
        ],
        alerts: createAlerts(),
    };
}
export async function fetchMockDashboardData(delay = 520) {
    await new Promise((resolve) => {
        window.setTimeout(() => resolve(), delay);
    });
    return createMockDashboardData();
}
