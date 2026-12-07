import { error } from '@sveltejs/kit'
import type { Component } from 'svelte'
import type { EntryGenerator, PageLoad } from './$types'
import { parseNoteMetadata } from '#lib/notes.ts'

interface NoteModule {
  default: Component
  metadata?: Record<string, unknown>
}

const PREFIX = '/src/content/notes/'
const notes = import.meta.glob<NoteModule>('/src/content/notes/**/*.md')
const noteSources = import.meta.glob<string>('/src/content/notes/**/*.md', {
  query: '?raw',
  import: 'default',
})

export const prerender = true

export const entries: EntryGenerator = () =>
  Object.keys(notes).map(path => ({
    slug: path.slice(PREFIX.length, -'.md'.length),
  }))

export const load: PageLoad = async ({ params }) => {
  const importNote = notes[`${PREFIX}${params.slug}.md`]
  if (!importNote) error(404, 'Note not found')

  const importSource = noteSources[`${PREFIX}${params.slug}.md`]
  if (!importSource) error(404, 'Note not found')

  const note = await importNote()

  return {
    note: note.default,
    metadata: parseNoteMetadata(note.metadata),
    loadSource: importSource,
  }
}
