import { describe, expect, it } from 'vitest'
import { page } from 'vitest/browser'
import { render } from 'vitest-browser-svelte'
import NoteLinks from '#lib/components/NoteLinks.svelte'

const newestNote = {
  title: 'Newest note',
  slug: 'eslint/newest-note',
  date: new Date('2026-12-07T00:00:00Z'),
  tags: ['eslint'],
}

const oldestNote = {
  title: 'Oldest note',
  slug: 'oldest-note',
  date: new Date('2026-01-05T00:00:00Z'),
  tags: [],
}

const notesNewestFirst = [newestNote, oldestNote]

describe('NoteLinks', () => {
  it('renders nothing when there are no notes', async () => {
    await render(NoteLinks, { links: [] })

    const noteList = document.body.querySelector('.links')

    expect(noteList).toBeNull()
  })

  it('renders a link for each note, in the order given', async () => {
    await render(NoteLinks, { links: notesNewestFirst })

    const linkTitles = page
      .getByRole('link')
      .elements()
      .map(link => link.textContent.trim())

    expect(linkTitles).toEqual(['Newest note', 'Oldest note'])
  })

  it('links each note to its slug', async () => {
    await render(NoteLinks, { links: notesNewestFirst })

    const newestNoteLink = page.getByRole('link', { name: 'Newest note' })

    await expect
      .element(newestNoteLink)
      .toHaveAttribute('href', expect.stringContaining('/eslint/newest-note'))
  })

  it('shows the month and day of each note', async () => {
    await render(NoteLinks, { links: notesNewestFirst })

    await expect.element(page.getByText('12/07')).toBeInTheDocument()
    await expect.element(page.getByText('01/05')).toBeInTheDocument()
  })

  it('labels each year once, newest year first', async () => {
    const earlierYearNote = {
      title: 'Earlier note',
      slug: 'earlier-note',
      date: new Date('2025-06-01T00:00:00Z'),
      tags: [],
    }

    await render(NoteLinks, {
      links: [...notesNewestFirst, earlierYearNote],
    })

    const years = page
      .getByText(/^\d{4}$/)
      .elements()
      .map(label => label.textContent.trim())

    expect(years).toEqual(['2026', '2025'])
  })
})
