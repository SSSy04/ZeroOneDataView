export type LogLevel = 'INFO' | 'WARN' | 'ERROR'

export interface DashboardMetric {
  label: string
  value: number
  unit: string
  trend: number
}

export interface TrendPoint {
  label: string
  primary: number
  secondary: number
}

export interface RankItem {
  label: string
  value: number
}

export interface PieItem {
  label: string
  value: number
}

export interface RadarItem {
  label: string
  value: number
  max: number
}

export interface AlertItem {
  id: string
  level: LogLevel
  title: string
  time: string
}

export interface DashboardData {
  title: string
  subtitle: string
  updatedAt: string
  metrics: DashboardMetric[]
  trendPoints: TrendPoint[]
  rankItems: RankItem[]
  pieItems: PieItem[]
  radarItems: RadarItem[]
  alerts: AlertItem[]
}