<script lang="ts">
  import { createCopyFeedback } from '#lib/copy-feedback.svelte.ts'

  interface Props {
    /** Loads the note's markdown source when the reader asks to copy it. */
    loadSource: () => Promise<string>
  }

  const COPIED_MESSAGE = 'Copied as Markdown'

  const { loadSource }: Props = $props()

  const feedback = createCopyFeedback()
</script>

<div>
  <button type="button" onclick={() => void feedback.copy(loadSource)}>
    Copy
  </button>
  <span role="status" aria-live="polite">
    {feedback.copied ? COPIED_MESSAGE : ''}
  </span>
</div>

<style>
  div {
    margin-top: 3rem;
  }

  button {
    appearance: none;
    background: none;
    border: 0;
    padding: 0;
    color: var(--color-link);
    cursor: pointer;
    font-family: var(--font-geist-mono), ui-monospace, monospace;
    font-size: 1rem;
    text-decoration: underline;
    text-underline-offset: 0.25em;
  }

  button:hover,
  button:focus-visible {
    color: var(--color-link-hover);
    outline: 0;
  }

  span {
    margin-inline-start: 0.75rem;
    color: var(--color-text-muted);
    font-family: var(--font-geist-mono), ui-monospace, monospace;
    font-size: 0.875rem;
  }

  /* Without scripting the button cannot copy. */
  @media (scripting: none) {
    div {
      display: none;
    }
  }
</style>
