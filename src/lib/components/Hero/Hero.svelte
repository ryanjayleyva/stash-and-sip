<script lang="ts">
  import './hero.css'
  import NoteLinks from '#lib/components/NoteLinks/NoteLinks.svelte'
  import type { NoteLink } from '#lib/notes.ts'

  interface Props {
    heading: string
    subHeading: string
    noteLinks?: NoteLink[]
  }

  const { heading, subHeading, noteLinks }: Props = $props()
</script>

<section class="hero" aria-labelledby="hero-heading">
  <h1 class="hero__heading" id="hero-heading">
    {heading}
  </h1>
  <p class="hero__subheading">{subHeading}</p>
  <NoteLinks links={noteLinks} />
</section>
