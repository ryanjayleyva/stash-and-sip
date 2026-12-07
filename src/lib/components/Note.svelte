<script lang="ts">
  import type { Snippet } from 'svelte'

  interface Props {
    title: string
    description?: string | undefined
    published: string
    updated?: string | undefined
    tags?: string[]
    /** The note's body, rendered inside the article after its header. */
    children?: Snippet
  }

  const {
    title,
    description,
    published,
    updated,
    tags = [],
    children,
  }: Props = $props()

  const showUpdated = $derived(updated !== undefined && updated !== published)
</script>

<article>
  <h1>{title}</h1>
  {#if description}
    <p class="description">{description}</p>
  {/if}
  <p class="meta">
    Published {published}
    {#if showUpdated}
      <br />
      Updated {updated}
    {/if}
  </p>
  {#if tags.length > 0}
    <ul role="list">
      {#each tags as tag (tag)}
        <li>
          <span class="hash" aria-hidden="true">#</span>{tag}
        </li>
      {/each}
    </ul>
  {/if}
  {@render children?.()}
</article>

<style>
  .description {
    margin-block-end: 0;
    color: var(--color-text-muted);
  }

  .meta {
    color: var(--color-text-muted);
    font-size: 0.875rem;
    margin-block-start: 1rem;
    margin-block-end: 0;
  }

  ul {
    display: flex;
    flex-wrap: wrap;
    gap: 0.375rem;
    list-style: none;
    margin-block: 1rem 0;
    padding: 0;
  }

  li {
    background-color: var(--color-info-dark);
    border-radius: 0.25rem;
    color: var(--color-text);
    font-size: 0.75rem;
    line-height: 1;
    padding: 0.375rem 0.625rem;
  }

  .hash {
    margin-inline-end: 0.125rem;
  }
</style>
