import { describe, expect, it } from 'vitest'
import { matchesEntry, type SearchEntry } from '#lib/search.ts'

const entry: SearchEntry = {
  title: 'React ESLint Configuration',
  tags: ['vite', 'typescript'],
}

describe('matchesEntry', () => {
  it('matches a term in the title', () => {
    expect(matchesEntry(entry, 'configuration')).toBe(true)
  })

  it('matches a term in the tags', () => {
    expect(matchesEntry(entry, 'vite')).toBe(true)
  })

  it('matches part of a word', () => {
    expect(matchesEntry(entry, 'config')).toBe(true)
  })

  it('requires every term to match, in the title or the tags', () => {
    expect(matchesEntry(entry, 'react vite')).toBe(true)
    expect(matchesEntry(entry, 'react rust')).toBe(false)
  })

  it('ignores letter case and extra whitespace', () => {
    expect(matchesEntry(entry, '  ESLINT    Typescript ')).toBe(true)
  })

  it('matches a note without tags by its title', () => {
    expect(matchesEntry({ title: 'Untagged note', tags: [] }, 'untagged')).toBe(
      true
    )
  })

  it.each(['', '   '])('does not match the blank query %j', blankQuery => {
    expect(matchesEntry(entry, blankQuery)).toBe(false)
  })
})
