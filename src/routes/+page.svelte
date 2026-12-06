<script lang="ts">
  import Hero from '#lib/components/Hero/Hero.svelte'
  import { title, description } from '#lib'
  import { getNoteLinks } from '#lib/notes.ts'
</script>

<Hero heading={title} subHeading={description} noteLinks={getNoteLinks()} />
