import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import { page } from 'vitest/browser'
import { render } from 'vitest-browser-svelte'
import CopyNote from '#lib/components/CopyNote/CopyNote.svelte'

const source = '---\ntitle: A note\n---\n\nSome **markdown**.'
const RESET_DELAY_MS = 2000

describe('CopyNote', () => {
  let write: ReturnType<typeof vi.fn<(items: ClipboardItems) => Promise<void>>>
  let loadSource: ReturnType<typeof vi.fn<() => Promise<string>>>

  beforeEach(() => {
    vi.useFakeTimers({ toFake: ['setTimeout', 'clearTimeout'] })
    write = vi.fn().mockResolvedValue(undefined)
    vi.spyOn(navigator.clipboard, 'write').mockImplementation(write)
    loadSource = vi.fn().mockResolvedValue(source)
  })

  afterEach(() => {
    vi.useRealTimers()
    vi.restoreAllMocks()
  })

  async function copiedText(): Promise<string> {
    const [item] = write.mock.calls[0]?.[0] ?? []
    const blob = await item?.getType('text/plain')
    return (await blob?.text()) ?? ''
  }

  it('does not load the source until the button is clicked', async () => {
    await render(CopyNote, { loadSource })

    expect(loadSource).not.toHaveBeenCalled()
  })

  it('copies the note source when the button is clicked', async () => {
    await render(CopyNote, { loadSource })

    await page.getByRole('button', { name: 'Copy' }).click()

    await vi.waitFor(() => {
      expect(write).toHaveBeenCalledOnce()
    })
    expect(await copiedText()).toBe(source)
  })

  it('confirms the copy, then clears the message', async () => {
    await render(CopyNote, { loadSource })
    const status = page.getByRole('status')

    await page.getByRole('button', { name: 'Copy' }).click()
    await expect.element(status).toHaveTextContent('Copied as Markdown')

    await vi.advanceTimersByTimeAsync(RESET_DELAY_MS)
    expect(status.element().textContent).toBe('')
  })

  it('stays quiet when the clipboard refuses the write', async () => {
    write.mockRejectedValue(new Error('denied'))
    await render(CopyNote, { loadSource })

    await page.getByRole('button', { name: 'Copy' }).click()

    await vi.waitFor(() => {
      expect(write).toHaveBeenCalledOnce()
    })
    expect(page.getByRole('status').element().textContent).toBe('')
  })
})
