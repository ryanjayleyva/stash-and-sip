import { describe, expect, it } from 'vitest'
import {
  formatShortDate,
  getNoteLinks,
  parseNoteDate,
  parseNoteMetadata,
  pathToSlug,
  slugToPath,
} from '#lib/notes.ts'

const validFrontmatter = {
  title: 'A note',
  description: 'About a note',
  published: 'December 6, 2026',
  tags: ['svelte', 'testing'],
}

describe('parseNoteMetadata', () => {
  it('returns frontmatter that is valid', () => {
    const metadata = parseNoteMetadata(validFrontmatter)

    expect(metadata).toEqual(validFrontmatter)
  })

  it('keeps the updated date when the note has one', () => {
    const frontmatterWithUpdate = {
      ...validFrontmatter,
      updated: 'December 7, 2026',
    }

    const metadata = parseNoteMetadata(frontmatterWithUpdate)

    expect(metadata.updated).toBe('December 7, 2026')
  })

  it('leaves the updated date out when the note has none', () => {
    const metadata = parseNoteMetadata(validFrontmatter)

    expect(metadata).not.toHaveProperty('updated')
  })

  it.each([undefined, null, 'plain text', 42])(
    'rejects a note whose frontmatter is %j',
    missingFrontmatter => {
      expect(() => parseNoteMetadata(missingFrontmatter)).toThrow(
        'Note is missing frontmatter'
      )
    }
  )

  it('rejects a title that is not a string', () => {
    const frontmatterWithNumericTitle = { ...validFrontmatter, title: 1 }

    expect(() => parseNoteMetadata(frontmatterWithNumericTitle)).toThrow(
      'Note title must be a string'
    )
  })

  describe('rejects an invalid field and names the note in the error', () => {
    const invalidFieldCases = [
      {
        field: 'description',
        invalidValue: 1,
        expectedError: 'description must be a string',
      },
      {
        field: 'published',
        invalidValue: 1,
        expectedError: 'published must be a string',
      },
      {
        field: 'updated',
        invalidValue: 1,
        expectedError: 'updated must be a string',
      },
      {
        field: 'tags',
        invalidValue: 'svelte',
        expectedError: 'tags must be a list of strings',
      },
      {
        field: 'tags',
        invalidValue: ['svelte', 1],
        expectedError: 'tags must be a list of strings',
      },
    ]

    it.each(invalidFieldCases)(
      '$field set to $invalidValue',
      ({ field, invalidValue, expectedError }) => {
        const frontmatter = { ...validFrontmatter, [field]: invalidValue }

        expect(() => parseNoteMetadata(frontmatter)).toThrow(
          `Note "A note": ${expectedError}`
        )
      }
    )
  })
})

describe('getNoteLinks', () => {
  it('returns the tags of every note', () => {
    const links = getNoteLinks()

    expect(links.length).toBeGreaterThan(0)
    for (const { tags } of links) {
      expect(tags.every(tag => typeof tag === 'string')).toBe(true)
    }
  })
})

describe('parseNoteDate', () => {
  it('parses a frontmatter date as midnight UTC', () => {
    const date = parseNoteDate('December 6, 2026')

    expect(date.toISOString()).toBe('2026-12-06T00:00:00.000Z')
  })

  it('rejects text that is not a date', () => {
    expect(() => parseNoteDate('not a date')).toThrow(
      'Invalid note date: "not a date"'
    )
  })
})

describe('formatShortDate', () => {
  it('formats a date as month and day', () => {
    const december6 = new Date('2026-12-06T00:00:00Z')

    expect(formatShortDate(december6)).toBe('12/06')
  })

  it('pads a single digit month and day with a zero', () => {
    const january5 = new Date('2026-01-05T00:00:00Z')

    expect(formatShortDate(january5)).toBe('01/05')
  })

  it('reads the date in UTC, not in the local time zone', () => {
    const lastSecondOfFebruary28 = new Date('2026-02-28T23:59:59Z')
    const firstSecondOfMarch1 = new Date('2026-03-01T00:00:00Z')

    expect(formatShortDate(lastSecondOfFebruary28)).toBe('02/28')
    expect(formatShortDate(firstSecondOfMarch1)).toBe('03/01')
  })
})

describe('pathToSlug and slugToPath', () => {
  it('turns a note file path into its slug', () => {
    expect(pathToSlug('/src/content/notes/eslint/my-note.md')).toBe(
      'eslint/my-note'
    )
  })

  it('turns a slug back into the note file path', () => {
    expect(slugToPath('eslint/my-note')).toBe(
      '/src/content/notes/eslint/my-note.md'
    )
  })

  it('round-trips a nested slug', () => {
    const slug = 'prettier/prettier-json-configuration'

    expect(pathToSlug(slugToPath(slug))).toBe(slug)
  })
})
