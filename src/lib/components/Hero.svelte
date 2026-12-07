<script lang="ts">
  import NoteLinks from '#lib/components/NoteLinks/NoteLinks.svelte'
  import type { NoteLink } from '#lib/notes.ts'

  interface Props {
    heading: string
    subHeading: string
    noteLinks?: NoteLink[]
  }

  const { heading, subHeading, noteLinks }: Props = $props()
</script>

<section aria-labelledby="hero-heading">
  <h1 id="hero-heading">
    {heading}
  </h1>
  <p>{subHeading}</p>
  <NoteLinks links={noteLinks} />
</section>

<style>
  section {
    padding-block-start: 2rem;
  }

  h1 {
    margin: 0.5rem auto;
    font-weight: 600;
    line-height: 0.95;
    letter-spacing: -0.05em;
    font-size: clamp(2.75rem, 8vw, 6.5rem);
    color: var(--color-warning-muted);
  }

  p {
    color: var(--color-link);
    margin-top: 0;
  }
</style>
