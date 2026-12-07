<script lang="ts">
  import type { PageProps } from './$types'
  import CopyNote from '#lib/components/CopyNote/CopyNote.svelte'
  import Note from '#lib/components/Note/Note.svelte'

  const { data }: PageProps = $props()
</script>

<Note
  title={data.metadata.title}
  description={data.metadata.description}
  published={data.metadata.published}
  updated={data.metadata.updated}
  tags={data.metadata.tags}
/>

<data.note />

<CopyNote loadSource={data.loadSource} />
