export interface NoteMetadata {
  title: string
  description: string
  published: string
  updated?: string
  tags: string[]
}

const isRecord = (value: unknown): value is Record<string, unknown> =>
  typeof value === 'object' && value !== null

const isStringArray = (value: unknown): value is string[] =>
  Array.isArray(value) && value.every(item => typeof item === 'string')

/** Validates a note's frontmatter so a malformed note fails the build. */
export function parseNoteMetadata(raw: unknown): NoteMetadata {
  if (!isRecord(raw)) throw new Error('Note is missing frontmatter')

  const { title, description, published, updated, tags } = raw

  if (typeof title !== 'string') throw new Error('Note title must be a string')
  if (typeof description !== 'string')
    throw new Error(`Note "${title}": description must be a string`)
  if (typeof published !== 'string')
    throw new Error(`Note "${title}": published must be a string`)
  if (updated !== undefined && typeof updated !== 'string')
    throw new Error(`Note "${title}": updated must be a string`)
  if (!isStringArray(tags))
    throw new Error(`Note "${title}": tags must be a list of strings`)

  return {
    title,
    description,
    published,
    tags,
    ...(updated === undefined ? {} : { updated }),
  }
}

export interface NoteLink {
  title: string
  slug: string
  date: Date
  updated?: Date
  tags: string[]
}

const NOTES_PREFIX = '/src/content/notes/'
const NOTES_EXTENSION = '.md'

/** Turns a note's file path into its URL slug, such as "eslint/my-note". */
export const pathToSlug = (path: string): string =>
  path.slice(NOTES_PREFIX.length, -NOTES_EXTENSION.length)

/** Turns a URL slug back into the note's file path. */
export const slugToPath = (slug: string): string =>
  `${NOTES_PREFIX}${slug}${NOTES_EXTENSION}`

const noteMetadata = import.meta.glob<unknown>('/src/content/notes/**/*.md', {
  query: '?metadata',
  import: 'metadata',
  eager: true,
})

/** Parses a frontmatter date such as "December 6, 2026" as a UTC date. */
export function parseNoteDate(published: string): Date {
  const date = new Date(`${published} UTC`)
  if (Number.isNaN(date.valueOf()))
    throw new Error(`Invalid note date: "${published}"`)
  return date
}

/** Every note as a link, newest first. */
export function getNoteLinks(): NoteLink[] {
  return Object.entries(noteMetadata)
    .map(([path, raw]) => {
      const { title, published, updated, tags } = parseNoteMetadata(raw)
      return {
        title,
        slug: pathToSlug(path),
        date: parseNoteDate(published),
        tags,
        ...(updated === undefined ? {} : { updated: parseNoteDate(updated) }),
      }
    })
    .sort((a, b) => b.date.valueOf() - a.date.valueOf())
}

/** Formats a date as MM/DD in UTC, for the note index. */
export function formatShortDate(date: Date): string {
  return new Intl.DateTimeFormat('en-US', {
    timeZone: 'UTC',
    month: '2-digit',
    day: '2-digit',
  }).format(date)
}
