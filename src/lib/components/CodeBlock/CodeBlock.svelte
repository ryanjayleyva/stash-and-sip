<script lang="ts">
  import './code-block.css'
  import { onDestroy, type Snippet } from 'svelte'

  interface Props {
    children?: Snippet
    /** The code a reader sees, which the copy button writes to the clipboard. */
    code?: string
    /** Leaves the copy button out of the block. */
    nocopy?: boolean | string
  }

  const COPY_LABEL = 'Copy code to clipboard'
  const COPIED_LABEL = 'Copied code to clipboard'
  const RESET_DELAY_MS = 2000

  const { children, code, nocopy }: Props = $props()

  let isCopied = $state(false)
  let resetTimer: ReturnType<typeof setTimeout> | undefined

  async function copyCode() {
    if (code === undefined) return

    try {
      await navigator.clipboard.writeText(code)
    } catch {
      // No clipboard outside a secure context, or the browser refused it.
      return
    }

    isCopied = true
    clearTimeout(resetTimer)
    resetTimer = setTimeout(() => {
      isCopied = false
    }, RESET_DELAY_MS)
  }

  onDestroy(() => {
    clearTimeout(resetTimer)
  })
</script>

<div class="code-block">
  {#if !nocopy && code !== undefined}
    <!-- The button comes before the code so keyboard users reach it first. -->
    <button
      type="button"
      class={['copy-button', isCopied && 'copy-button--copied']}
      aria-label={isCopied ? COPIED_LABEL : COPY_LABEL}
      onclick={copyCode}
    >
      {isCopied ? 'Copied' : 'Copy'}
    </button>
  {/if}
  {@render children?.()}
</div>
