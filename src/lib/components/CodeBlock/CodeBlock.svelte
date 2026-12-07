<script lang="ts">
  import './code-block.css'
  import type { Snippet } from 'svelte'
  import { createCopyFeedback } from '#lib/copy-feedback.svelte.ts'

  interface Props {
    children?: Snippet
    /** The code a reader sees, which the copy button writes to the clipboard. */
    code?: string
    /** Leaves the copy button out of the block. */
    nocopy?: boolean | string
  }

  const COPY_LABEL = 'Copy code to clipboard'
  const COPIED_LABEL = 'Copied code to clipboard'

  const { children, code, nocopy }: Props = $props()

  const feedback = createCopyFeedback()

  function copyCode() {
    if (code === undefined) return
    void feedback.copy(code)
  }
</script>

<div class="code-block">
  {#if !nocopy && code !== undefined}
    <!-- The button comes before the code so keyboard users reach it first. -->
    <button
      type="button"
      class={['copy-button', feedback.copied && 'copy-button--copied']}
      aria-label={feedback.copied ? COPIED_LABEL : COPY_LABEL}
      onclick={copyCode}
    >
      {feedback.copied ? 'Copied' : 'Copy'}
    </button>
  {/if}
  {@render children?.()}
</div>
