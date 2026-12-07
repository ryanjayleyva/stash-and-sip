<script lang="ts">
  import { resolve } from '$app/paths'
  import { formatShortDate, type NoteLink } from '#lib/notes.ts'

  interface Props {
    links?: NoteLink[] | undefined
  }

  const { links = [] }: Props = $props()

  // Notes arrive newest first, so each year forms one run of neighbours.
  const byYear = $derived(
    links.reduce<{ year: number; links: NoteLink[] }[]>((groups, link) => {
      const year = link.date.getUTCFullYear()
      const last = groups.at(-1)
      if (last?.year === year) last.links.push(link)
      else groups.push({ year, links: [link] })
      return groups
    }, [])
  )
</script>

{#if links.length > 0}
  <div class="links">
    {#each byYear as { year, links: yearLinks } (year)}
      <p class="label">{year}</p>
      <ul role="list">
        {#each yearLinks as { title, slug, date } (slug)}
          <li>
            <span class="index">{formatShortDate(date)}</span>
            <a href={resolve('/[...slug]', { slug })}>
              {title}
            </a>
          </li>
        {/each}
      </ul>
    {/each}
  </div>
{/if}

<style>
  .links {
    margin-top: 3rem;
  }

  .label {
    display: flex;
    align-items: center;
    margin: 1.5rem 0 1rem;
    color: var(--color-text-muted);
    font-family: var(--font-geist-mono), ui-monospace, monospace;
    font-size: 1.75rem;
    letter-spacing: 0.1em;
  }

  ul {
    display: grid;
    gap: 0.75rem;
    list-style: none;
    margin: 0;
    padding: 0;
  }

  li {
    display: grid;
    grid-template-columns: max-content 1fr;
    align-items: baseline;
    gap: 1.25rem;
  }

  .index {
    color: var(--color-text-muted);
    font-family: var(--font-geist-mono), ui-monospace, monospace;
    font-size: 0.85rem;
  }

  a {
    text-decoration: none;
  }

  a:hover,
  a:focus-visible {
    color: var(--color-link-hover);
    text-decoration: underline;
    text-underline-offset: 0.25em;
    outline: 0;
  }

  @media (max-width: 52rem) {
    .label {
      font-size: 1.25rem;
      letter-spacing: 0.08em;
    }
  }
</style>
