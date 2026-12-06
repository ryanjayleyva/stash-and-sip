<script lang="ts">
  import './note.css'

  interface Props {
    title: string
    description?: string | undefined
    published: string
    updated?: string | undefined
    tags?: string[]
  }

  const { title, description, published, updated, tags = [] }: Props = $props()

  const showUpdated = $derived(updated !== undefined && updated !== published)
</script>

<article class="note">
  <h1 class="note__title">{title}</h1>
  {#if description}
    <p class="note__description">{description}</p>
  {/if}
  <p class="note__meta">
    Published {published}
    {#if showUpdated}
      <br />
      Updated {updated}
    {/if}
  </p>
  {#if tags.length > 0}
    <ul class="note__tags" role="list">
      {#each tags as tag (tag)}
        <li class="note__tag">
          <span class="note__tag-hash" aria-hidden="true">#</span>{tag}
        </li>
      {/each}
    </ul>
  {/if}
</article>
