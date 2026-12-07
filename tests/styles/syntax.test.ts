import { readFileSync } from 'node:fs'
import { describe, expect, it } from 'vitest'

const MINIMUM_CONTRAST_RATIO = 4.5

const themesStylesheet = readFileSync(
  new URL('../../src/styles/themes.css', import.meta.url),
  'utf8'
)

/** Reads a hex color such as `#b4bdc3` from a custom property in themes.css. */
function readColorToken(tokenName: string): string {
  const declaration = new RegExp(`--${tokenName}:\\s*(#[0-9a-f]{6})`, 'i')
  const hexColor = declaration.exec(themesStylesheet)?.[1]

  if (hexColor === undefined) {
    throw new Error(`Missing color token: ${tokenName}`)
  }

  return hexColor
}

/** Relative luminance of a hex color, as defined by WCAG. */
function relativeLuminance(hexColor: string): number {
  const [red = 0, green = 0, blue = 0] = [1, 3, 5].map(startIndex => {
    const channel = parseInt(hexColor.slice(startIndex, startIndex + 2), 16)
    const channelFraction = channel / 255

    return channelFraction <= 0.03928
      ? channelFraction / 12.92
      : ((channelFraction + 0.055) / 1.055) ** 2.4
  })

  return 0.2126 * red + 0.7152 * green + 0.0722 * blue
}

/** Contrast ratio between two hex colors, from 1 (identical) to 21. */
function contrastRatio(firstColor: string, secondColor: string): number {
  const [lighterLuminance = 0, darkerLuminance = 0] = [
    relativeLuminance(firstColor),
    relativeLuminance(secondColor),
  ].sort((first, second) => second - first)

  return (lighterLuminance + 0.05) / (darkerLuminance + 0.05)
}

const codeBackground = readColorToken('color-surface')

function expectReadableOnCodeBackground(tokenName: string): void {
  const ratio = contrastRatio(readColorToken(tokenName), codeBackground)

  expect(ratio).toBeGreaterThanOrEqual(MINIMUM_CONTRAST_RATIO)
}

describe('code block colors', () => {
  it('makes plain code text readable on the code background', () => {
    expectReadableOnCodeBackground('color-text')
  })

  it('makes comments readable on the code background', () => {
    expectReadableOnCodeBackground('syntax-comment')
  })

  it('makes identifiers readable on the code background', () => {
    expectReadableOnCodeBackground('syntax-identifier')
  })

  it('makes special tokens readable on the code background', () => {
    expectReadableOnCodeBackground('syntax-special')
  })

  it('makes constants readable on the code background', () => {
    expectReadableOnCodeBackground('syntax-constant')
  })

  it('makes types readable on the code background', () => {
    expectReadableOnCodeBackground('syntax-type')
  })

  it('makes delimiters readable on the code background', () => {
    expectReadableOnCodeBackground('syntax-delimiter')
  })
})
