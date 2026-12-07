<script lang="ts">
  import './search.css'
  import { resolve } from '$app/paths'
  import { formatShortDate, type NoteLink } from '#lib/notes.ts'
  import { matchesEntry } from '#lib/search.ts'

  interface Props {
    links?: NoteLink[]
  }

  const MAX_RESULTS = 8

  const { links = [] }: Props = $props()

  let query = $state('')

  const hasQuery = $derived(query.trim() !== '')
  const matches = $derived(
    links.filter(link => matchesEntry(link, query)).slice(0, MAX_RESULTS)
  )

  function ignoreSubmit(event: SubmitEvent) {
    event.preventDefault()
  }

  function describe({ date, tags }: NoteLink): string {
    const shortDate = formatShortDate(date)
    return tags.length > 0 ? `${shortDate} · ${tags.join(', ')}` : shortDate
  }
</script>

<form class="search" role="search" onsubmit={ignoreSubmit}>
  <label class="search__label" for="note-search">Search notes</label>
  <input
    class="search__input"
    id="note-search"
    type="search"
    placeholder="Search notes"
    autocomplete="off"
    bind:value={query}
  />
  {#if hasQuery}
    <div class="search__results">
      {#if matches.length === 0}
        <p class="search__empty">No notes match "{query.trim()}"</p>
      {:else}
        <ul class="search__list" role="list">
          {#each matches as link (link.slug)}
            <li>
              <a
                class="search__result"
                href={resolve('/[...slug]', { slug: link.slug })}
              >
                <span class="search__result-title">{link.title}</span>
                <span class="search__result-meta">{describe(link)}</span>
              </a>
            </li>
          {/each}
        </ul>
      {/if}
    </div>
  {/if}
</form>
