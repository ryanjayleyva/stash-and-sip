<script lang="ts">
  import Hero from '#lib/components/Hero/Hero.svelte'
  import { heading, description } from '#lib'
  import { getNoteLinks } from '#lib/notes.ts'
</script>

<Hero {heading} subHeading={description} noteLinks={getNoteLinks()} />
