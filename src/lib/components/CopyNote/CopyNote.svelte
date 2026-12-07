<script lang="ts">
  import './copy-note.css'
  import { createCopyFeedback } from '#lib/copy-feedback.svelte.ts'

  interface Props {
    /** Loads the note's markdown source when the reader asks to copy it. */
    loadSource: () => Promise<string>
  }

  const COPIED_MESSAGE = 'Copied as Markdown'

  const { loadSource }: Props = $props()

  const feedback = createCopyFeedback()
</script>

<div class="copy-note">
  <button
    class="copy-note__button"
    type="button"
    onclick={() => void feedback.copy(loadSource)}
  >
    Copy
  </button>
  <span class="copy-note__status" role="status" aria-live="polite">
    {feedback.copied ? COPIED_MESSAGE : ''}
  </span>
</div>
