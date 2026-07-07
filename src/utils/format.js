export function formatNumber(value) {
    return new Intl.NumberFormat('zh-CN', {
        maximumFractionDigits: 0,
    }).format(value);
}
export function formatCompactNumber(value) {
    return new Intl.NumberFormat('zh-CN', {
        notation: 'compact',
        maximumFractionDigits: 1,
    }).format(value);
}
export function formatSignedPercent(value) {
    const prefix = value > 0 ? '+' : '';
    return `${prefix}${value.toFixed(1)}%`;
}
export function formatDateTime(value) {
    return new Intl.DateTimeFormat('zh-CN', {
        year: 'numeric',
        month: '2-digit',
        day: '2-digit',
        hour: '2-digit',
        minute: '2-digit',
        second: '2-digit',
        hour12: false,
    }).format(value);
}
