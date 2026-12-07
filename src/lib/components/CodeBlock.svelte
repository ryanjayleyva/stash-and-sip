<script lang="ts">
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

<div>
  {#if !nocopy && code !== undefined}
    <!-- The button comes before the code so keyboard users reach it first. -->
    <button
      type="button"
      class={{ copied: feedback.copied }}
      aria-label={feedback.copied ? COPIED_LABEL : COPY_LABEL}
      onclick={copyCode}
    >
      {feedback.copied ? 'Copied' : 'Copy'}
    </button>
  {/if}
  {@render children?.()}
</div>

<style>
  div {
    position: relative;
  }

  button {
    position: absolute;
    z-index: 1;
    top: 0.375rem;
    right: 0.5rem;
    font-family: var(--font-geist-mono), ui-monospace, monospace;
    font-size: 0.75rem;
    line-height: 1;
    padding: 0.375rem 0.5rem;
    border: 1px solid var(--color-text);
    border-radius: 4px;
    background: transparent;
    color: var(--color-text);
    cursor: pointer;
  }

  button:hover,
  button:focus-visible {
    border-color: var(--color-link-hover);
    color: var(--color-info);
  }

  button.copied,
  button.copied:hover,
  button.copied:focus-visible {
    border-color: var(--color-success);
    color: var(--color-success);
  }

  /* Without scripting the button cannot copy. */
  @media (scripting: none) {
    button {
      display: none;
    }
  }
</style>
