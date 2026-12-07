import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import { page } from 'vitest/browser'
import { createRawSnippet } from 'svelte'
import { render } from 'vitest-browser-svelte'
import CodeBlock from '#lib/components/CodeBlock/CodeBlock.svelte'

const codeToCopy = 'const answer = 42'
const RESET_DELAY_MS = 2000

const codeSnippet = createRawSnippet(() => ({
  render: () => `<pre><code>${codeToCopy}</code></pre>`,
}))

describe('CodeBlock', () => {
  let writeText: ReturnType<typeof vi.fn<(text: string) => Promise<void>>>

  beforeEach(() => {
    vi.useFakeTimers({ toFake: ['setTimeout', 'clearTimeout'] })
    writeText = vi.fn().mockResolvedValue(undefined)
    vi.spyOn(navigator.clipboard, 'writeText').mockImplementation(writeText)
  })

  afterEach(() => {
    vi.useRealTimers()
    vi.restoreAllMocks()
  })

  it('renders the code with a copy button', async () => {
    await render(CodeBlock, { children: codeSnippet, code: codeToCopy })

    await expect.element(page.getByText(codeToCopy)).toBeInTheDocument()
    await expect
      .element(page.getByRole('button', { name: 'Copy code to clipboard' }))
      .toHaveTextContent('Copy')
  })

  it('copies the code to the clipboard when the button is clicked', async () => {
    await render(CodeBlock, { children: codeSnippet, code: codeToCopy })

    await page.getByRole('button').click()

    expect(writeText).toHaveBeenCalledWith(codeToCopy)
  })

  it('shows that the code was copied after the button is clicked', async () => {
    await render(CodeBlock, { children: codeSnippet, code: codeToCopy })

    await page.getByRole('button').click()

    const copiedButton = page.getByRole('button', {
      name: 'Copied code to clipboard',
    })
    await expect.element(copiedButton).toHaveTextContent('Copied')
    await expect.element(copiedButton).toHaveClass('copy-button--copied')
  })

  it('goes back to the copy state after two seconds', async () => {
    await render(CodeBlock, { children: codeSnippet, code: codeToCopy })
    await page.getByRole('button').click()

    await vi.advanceTimersByTimeAsync(RESET_DELAY_MS)

    const copyButton = page.getByRole('button', {
      name: 'Copy code to clipboard',
    })
    await expect.element(copyButton).toHaveTextContent('Copy')
    await expect.element(copyButton).not.toHaveClass('copy-button--copied')
  })

  it('stays in the copy state when the clipboard refuses the code', async () => {
    writeText.mockRejectedValue(new Error('Clipboard is not available'))
    await render(CodeBlock, { children: codeSnippet, code: codeToCopy })

    await page.getByRole('button').click()

    await expect
      .element(page.getByRole('button', { name: 'Copy code to clipboard' }))
      .toHaveTextContent('Copy')
  })

  it('leaves the button out when the block opts out of copying', async () => {
    await render(CodeBlock, {
      children: codeSnippet,
      code: codeToCopy,
      nocopy: true,
    })

    expect(page.getByRole('button').elements()).toHaveLength(0)
  })

  it('leaves the button out when there is no code to copy', async () => {
    await render(CodeBlock, { children: codeSnippet })

    expect(page.getByRole('button').elements()).toHaveLength(0)
  })
})
