import { readFileSync } from 'node:fs'
import { describe, expect, it } from 'vitest'

const MIN_CONTRAST = 4.5

const themes = readFileSync(
  new URL('../../src/styles/themes.css', import.meta.url),
  'utf8'
)

function color(name: string): string {
  const match = new RegExp(`--${name}:\\s*(#[0-9a-f]{6})`, 'i').exec(themes)
  if (!match?.[1]) throw new Error(`Missing color token: ${name}`)
  return match[1]
}

function luminance(hex: string): number {
  const [r = 0, g = 0, b = 0] = [1, 3, 5].map(i => {
    const c = parseInt(hex.slice(i, i + 2), 16) / 255
    return c <= 0.03928 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4
  })
  return 0.2126 * r + 0.7152 * g + 0.0722 * b
}

function contrastRatio(a: string, b: string): number {
  const [hi = 0, lo = 0] = [luminance(a), luminance(b)].sort((x, y) => y - x)
  return (hi + 0.05) / (lo + 0.05)
}

const background = color('color-surface')

describe('syntax colors', () => {
  it.each([
    'color-text',
    'syntax-comment',
    'syntax-identifier',
    'syntax-special',
    'syntax-constant',
    'syntax-type',
    'syntax-delimiter',
  ])('%s has readable contrast on the code background', name => {
    expect(contrastRatio(color(name), background)).toBeGreaterThanOrEqual(
      MIN_CONTRAST
    )
  })
})
