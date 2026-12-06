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
