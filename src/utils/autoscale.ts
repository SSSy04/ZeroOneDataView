import { debounce } from './debounce'

export interface AutoScaleOptions {
  designWidth?: number
  designHeight?: number
  minScale?: number
  maxScale?: number
  center?: boolean
  resizeDelay?: number
}

export interface AutoScaleResult {
  scale: number
  offsetX: number
  offsetY: number
  width: number
  height: number
}

export function computeAutoScale(
  viewportWidth: number,
  viewportHeight: number,
  designWidth = 1920,
  designHeight = 1080,
): AutoScaleResult {
  const safeWidth = Math.max(viewportWidth, 1)
  const safeHeight = Math.max(viewportHeight, 1)
  const scale = Math.min(safeWidth / designWidth, safeHeight / designHeight)
  const width = designWidth * scale
  const height = designHeight * scale

  return {
    scale,
    width,
    height,
    offsetX: Math.max((safeWidth - width) / 2, 0),
    offsetY: Math.max((safeHeight - height) / 2, 0),
  }
}

function clamp(value: number, min: number, max: number) {
  return Math.min(Math.max(value, min), max)
}

export function applyAutoScale(target: HTMLElement, options: AutoScaleOptions = {}): AutoScaleResult {
  const {
    designWidth = 1920,
    designHeight = 1080,
    minScale = 0.5,
    maxScale = 1.5,
    center = true,
  } = options

  const result = computeAutoScale(window.innerWidth, window.innerHeight, designWidth, designHeight)
  const scale = clamp(result.scale, minScale, maxScale)
  const width = designWidth * scale
  const height = designHeight * scale
  const offsetX = center ? Math.max((window.innerWidth - width) / 2, 0) : 0
  const offsetY = center ? Math.max((window.innerHeight - height) / 2, 0) : 0

  Object.assign(target.style, {
    width: `${designWidth}px`,
    height: `${designHeight}px`,
    position: 'absolute',
    left: '0',
    top: '0',
    transformOrigin: 'left top',
    transform: `translate(${offsetX}px, ${offsetY}px) scale(${scale})`,
    willChange: 'transform',
  })

  return {
    scale,
    width,
    height,
    offsetX,
    offsetY,
  }
}

export function initAutoScale(target: HTMLElement, options: AutoScaleOptions = {}) {
  const refresh = debounce(() => {
    applyAutoScale(target, options)
  }, options.resizeDelay ?? 80)

  applyAutoScale(target, options)

  window.addEventListener('resize', refresh)
  window.addEventListener('orientationchange', refresh)

  return () => {
    window.removeEventListener('resize', refresh)
    window.removeEventListener('orientationchange', refresh)
  }
}