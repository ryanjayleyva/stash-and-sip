import { onDestroy } from 'svelte'

/** Text to copy, or a function that produces it when the reader asks. */
export type CopyText = string | (() => Promise<string>)

const RESET_DELAY_MS = 2000

async function writeToClipboard(text: CopyText): Promise<void> {
  if (typeof text === 'string') {
    await navigator.clipboard.writeText(text)
    return
  }

  // Safari only accepts a clipboard write made inside the click, so hand it a
  // pending item instead of awaiting the text first.
  if (typeof ClipboardItem !== 'undefined') {
    const blob = text().then(value => new Blob([value], { type: 'text/plain' }))
    await navigator.clipboard.write([new ClipboardItem({ 'text/plain': blob })])
    return
  }

  await navigator.clipboard.writeText(await text())
}

/**
 * Copies text to the clipboard and reports `copied` for a short while after.
 * Call it while a component initializes so the reset timer is cleaned up.
 */
export function createCopyFeedback() {
  let copied = $state(false)
  let resetTimer: ReturnType<typeof setTimeout> | undefined

  onDestroy(() => {
    clearTimeout(resetTimer)
  })

  return {
    get copied() {
      return copied
    },
    async copy(text: CopyText) {
      try {
        await writeToClipboard(text)
      } catch {
        // No clipboard outside a secure context, or the browser refused it.
        return
      }

      copied = true
      clearTimeout(resetTimer)
      resetTimer = setTimeout(() => {
        copied = false
      }, RESET_DELAY_MS)
    },
  }
}
