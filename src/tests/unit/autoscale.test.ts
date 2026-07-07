import { describe, expect, it } from 'vitest'

import { computeAutoScale } from '../../utils/autoscale'

describe('computeAutoScale', () => {
  it('returns a unity scale for the standard 1920x1080 viewport', () => {
    const result = computeAutoScale(1920, 1080)

    expect(result.scale).toBeCloseTo(1)
    expect(result.offsetX).toBe(0)
    expect(result.offsetY).toBe(0)
  })

  it('centers the canvas on wider screens', () => {
    const result = computeAutoScale(3840, 1080)

    expect(result.scale).toBeCloseTo(1)
    expect(result.offsetX).toBe(960)
    expect(result.offsetY).toBe(0)
  })
})