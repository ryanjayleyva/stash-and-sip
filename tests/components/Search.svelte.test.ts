import { beforeEach, describe, expect, it, vi } from 'vitest'
import { page, userEvent } from 'vitest/browser'
import { render } from 'vitest-browser-svelte'
import Search from '#lib/components/Search/Search.svelte'
import type { NoteLink } from '#lib/notes.ts'

const { goto, afterNavigate } = vi.hoisted(() => ({
  goto: vi.fn(),
  afterNavigate: vi.fn<(callback: () => void) => void>(),
}))

vi.mock('$app/navigation', () => ({ goto, afterNavigate }))

const makeNote = (overrides: Partial<NoteLink> = {}): NoteLink => ({
  title: 'A note',
  slug: 'a-note',
  date: new Date('2026-12-06T00:00:00Z'),
  tags: [],
  ...overrides,
})

const eslintNote = makeNote({
  title: 'React ESLint Configuration',
  slug: 'eslint/react-eslint-configuration',
  tags: ['vite', 'react'],
})
const vimNote = makeNote({
  title: 'Neovim Setup',
  slug: 'neovim/setup',
  date: new Date('2026-01-05T00:00:00Z'),
  tags: ['lua'],
})
const zshNote = makeNote({
  title: 'Zsh Setup',
  slug: 'zsh/setup',
  date: new Date('2026-03-09T00:00:00Z'),
  tags: ['shell'],
})
const notes = [eslintNote, vimNote, zshNote]

const searchbox = () => page.getByRole('combobox', { name: 'Search notes' })
const options = () => page.getByRole('option')
const option = (name: string) =>
  page.getByRole('option', { name, exact: false })
const selectedOption = (name: string) =>
  page.getByRole('option', { name, exact: false, selected: true })

async function search(query: string) {
  await searchbox().fill(query)
}

describe('Search', () => {
  beforeEach(() => {
    goto.mockClear()
    afterNavigate.mockClear()
  })

  describe('results', () => {
    it('shows no results before the reader types', async () => {
      await render(Search, { links: notes })

      expect(options().elements()).toHaveLength(0)
      await expect
        .element(searchbox())
        .toHaveAttribute('aria-expanded', 'false')
    })

    it('finds a note by a word in its title', async () => {
      await render(Search, { links: notes })

      await search('neovim')

      await expect.element(options()).toHaveLength(1)
      await expect.element(option('Neovim Setup')).toBeInTheDocument()
    })

    it('finds a note by one of its tags', async () => {
      await render(Search, { links: notes })

      await search('shell')

      await expect.element(options()).toHaveLength(1)
      await expect.element(option('Zsh Setup')).toBeInTheDocument()
    })

    it('shows the date and tags of each result', async () => {
      await render(Search, { links: notes })

      await search('eslint')

      await expect
        .element(page.getByText('12/06 · vite, react'))
        .toBeInTheDocument()
    })

    it('shows only the date for a note without tags', async () => {
      await render(Search, { links: [makeNote({ title: 'Plain note' })] })

      await search('plain')

      await expect.element(page.getByText('12/06')).toBeInTheDocument()
      expect(page.getByText('·').elements()).toHaveLength(0)
    })

    it('links each result to its note under the base path', async () => {
      await render(Search, { links: notes })

      await search('eslint')

      await expect
        .element(options())
        .toHaveAttribute('href', '/notes/eslint/react-eslint-configuration')
    })

    it('says so when no note matches', async () => {
      await render(Search, { links: notes })

      await search('rust')

      await expect
        .element(page.getByRole('status'))
        .toHaveTextContent('No notes match "rust"')
      expect(options().elements()).toHaveLength(0)
    })

    it('shows nothing for a blank query', async () => {
      await render(Search, { links: notes })

      await search('   ')

      expect(page.getByRole('status').elements()).toHaveLength(0)
      expect(options().elements()).toHaveLength(0)
    })

    it('shows at most 8 results', async () => {
      const manyNotes = Array.from({ length: 10 }, (_, index) =>
        makeNote({
          title: `Note ${String(index)}`,
          slug: `note-${String(index)}`,
        })
      )
      await render(Search, { links: manyNotes })

      await search('note')

      await expect.element(options()).toHaveLength(8)
    })
  })

  describe('keyboard', () => {
    it('selects the first result on ArrowDown', async () => {
      await render(Search, { links: notes })
      await search('setup')

      await userEvent.keyboard('{ArrowDown}')

      await expect.element(selectedOption('Neovim Setup')).toBeInTheDocument()
      await expect
        .element(searchbox())
        .toHaveAttribute('aria-activedescendant', 'note-search-option-0')
    })

    it('moves down through the results and wraps to the first', async () => {
      await render(Search, { links: notes })
      await search('setup')

      await userEvent.keyboard('{ArrowDown}{ArrowDown}')
      await expect.element(selectedOption('Zsh Setup')).toBeInTheDocument()

      await userEvent.keyboard('{ArrowDown}')
      await expect.element(selectedOption('Neovim Setup')).toBeInTheDocument()
    })

    it('selects the last result on ArrowUp and wraps from the first', async () => {
      await render(Search, { links: notes })
      await search('setup')

      await userEvent.keyboard('{ArrowUp}')
      await expect.element(selectedOption('Zsh Setup')).toBeInTheDocument()

      await userEvent.keyboard('{ArrowUp}')
      await expect.element(selectedOption('Neovim Setup')).toBeInTheDocument()

      await userEvent.keyboard('{ArrowUp}')
      await expect.element(selectedOption('Zsh Setup')).toBeInTheDocument()
    })

    it('clears the selection when the reader types again', async () => {
      await render(Search, { links: notes })
      await search('setu')
      await userEvent.keyboard('{ArrowDown}')
      await expect.element(selectedOption('Neovim Setup')).toBeInTheDocument()

      // "setup" still matches both notes, so only the typing resets the choice.
      await userEvent.keyboard('p')

      await expect.element(options()).toHaveLength(2)
      expect(
        page.getByRole('option', { selected: true }).elements()
      ).toHaveLength(0)
      await expect
        .element(searchbox())
        .not.toHaveAttribute('aria-activedescendant')
    })

    it('opens the selected result on Enter', async () => {
      await render(Search, { links: notes })
      await search('setup')

      await userEvent.keyboard('{ArrowDown}{Enter}')

      expect(goto).toHaveBeenCalledExactlyOnceWith('/notes/neovim/setup')
    })

    it('does nothing on Enter when no result is selected', async () => {
      await render(Search, { links: notes })
      await search('setup')

      await userEvent.keyboard('{Enter}')

      expect(goto).not.toHaveBeenCalled()
    })

    it('ignores the arrow keys when nothing matches', async () => {
      await render(Search, { links: notes })
      await search('rust')

      await userEvent.keyboard('{ArrowDown}{Enter}')

      expect(goto).not.toHaveBeenCalled()
    })

    it('clears the query, closes the results and blurs on Escape', async () => {
      await render(Search, { links: notes })
      await search('setup')

      await userEvent.keyboard('{Escape}')

      await expect.element(searchbox()).toHaveValue('')
      await expect.element(searchbox()).not.toHaveFocus()
      expect(options().elements()).toHaveLength(0)
    })
  })

  describe('shortcut', () => {
    it.each([
      ['Control', '{Control>}k{/Control}'],
      ['Meta', '{Meta>}k{/Meta}'],
    ])('focuses and selects the input on %s+K', async (_name, keys) => {
      await render(Search, { links: notes })
      await search('neovim')
      searchbox().element().blur()

      await userEvent.keyboard(keys)

      await expect.element(searchbox()).toHaveFocus()
      const input = searchbox().element() as HTMLInputElement
      expect(input.selectionEnd).toBe('neovim'.length)
      expect(input.selectionStart).toBe(0)
    })

    it('leaves a plain K key press alone', async () => {
      await render(Search, { links: notes })

      await userEvent.keyboard('k')

      await expect.element(searchbox()).not.toHaveFocus()
    })
  })

  describe('dismissal', () => {
    it('closes the results when the reader clicks outside', async () => {
      await render(Search, { links: notes })
      await search('setup')

      await userEvent.click(document.body)

      await expect.element(options()).not.toBeInTheDocument()
      await expect.element(searchbox()).toHaveValue('setup')
    })

    it('keeps the results open when the reader clicks inside', async () => {
      await render(Search, { links: notes })
      await search('setup')

      await searchbox().click()

      await expect.element(options()).toHaveLength(2)
    })

    it('opens the results again when the input regains focus', async () => {
      await render(Search, { links: notes })
      await search('setup')
      await userEvent.click(document.body)
      await expect.element(options()).not.toBeInTheDocument()

      await searchbox().click()

      await expect.element(options()).toHaveLength(2)
    })

    it('closes the results when focus moves to another element', async () => {
      await render(Search, { links: notes })
      const nextControl = document.createElement('button')
      document.body.append(nextControl)
      await search('setup')
      await expect.element(options()).toHaveLength(2)

      await userEvent.tab()

      await expect.element(options()).not.toBeInTheDocument()
      await expect.element(searchbox()).toHaveValue('setup')
      nextControl.remove()
    })
  })

  describe('navigation', () => {
    it('clears the search after the reader navigates', async () => {
      await render(Search, { links: notes })
      await search('setup')
      await userEvent.keyboard('{ArrowDown}')

      afterNavigate.mock.lastCall?.[0]()

      await expect.element(searchbox()).toHaveValue('')
      await expect.element(options()).not.toBeInTheDocument()
      await expect
        .element(searchbox())
        .toHaveAttribute('aria-expanded', 'false')
    })
  })
})
