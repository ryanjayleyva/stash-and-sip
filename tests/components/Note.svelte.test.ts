import { describe, expect, it } from 'vitest'
import { createRawSnippet } from 'svelte'
import { page } from 'vitest/browser'
import { render } from 'vitest-browser-svelte'
import Note from '#lib/components/Note.svelte'

const requiredProps = {
  title: 'A note',
  published: 'December 6, 2026',
}

describe('Note', () => {
  it('renders the title as the page heading', async () => {
    await render(Note, requiredProps)

    const heading = page.getByRole('heading', { level: 1, name: 'A note' })

    await expect.element(heading).toBeInTheDocument()
  })

  it('renders the published date', async () => {
    await render(Note, requiredProps)

    const publishedDate = page.getByText('Published December 6, 2026')

    await expect.element(publishedDate).toBeInTheDocument()
  })

  it('renders the description when the note has one', async () => {
    await render(Note, { ...requiredProps, description: 'About a note' })

    const description = page.getByText('About a note')

    await expect.element(description).toBeInTheDocument()
  })

  it('leaves the description out when the note has none', async () => {
    await render(Note, requiredProps)

    const description = document.body.querySelector('.description')

    expect(description).toBeNull()
  })

  it('renders the updated date when it differs from the published date', async () => {
    await render(Note, { ...requiredProps, updated: 'December 7, 2026' })

    const updatedDate = page.getByText('Updated December 7, 2026', {
      exact: false,
    })

    await expect.element(updatedDate).toBeInTheDocument()
  })

  it('leaves the updated date out when it matches the published date', async () => {
    await render(Note, { ...requiredProps, updated: requiredProps.published })

    expect(document.body.textContent).not.toContain('Updated')
  })

  it('renders each tag as an item in a list', async () => {
    await render(Note, { ...requiredProps, tags: ['svelte', 'testing'] })

    const tagItems = page.getByRole('listitem')

    await expect.element(page.getByRole('list')).toBeInTheDocument()
    await expect.element(tagItems).toHaveLength(2)
  })

  it('leaves the tag list out when the note has no tags', async () => {
    await render(Note, requiredProps)

    const tagLists = page.getByRole('list').elements()

    expect(tagLists).toHaveLength(0)
  })

  it('renders its children inside the article, after the header', async () => {
    const body = createRawSnippet(() => ({
      render: () => '<p>The note body</p>',
    }))

    await render(Note, { ...requiredProps, children: body })

    const article = page.getByRole('article')
    const bodyText = article.getByText('The note body')

    await expect.element(bodyText).toBeInTheDocument()
  })
})
