<script lang="ts">
  import './search.css'
  import { afterNavigate, goto } from '$app/navigation'
  import { resolve } from '$app/paths'
  import { formatShortDate, type NoteLink } from '#lib/notes.ts'
  import { matchesEntry } from '#lib/search.ts'

  interface Props {
    links?: NoteLink[]
  }

  const MAX_RESULTS = 8
  const RESULTS_ID = 'note-search-results'

  const { links = [] }: Props = $props()

  let query = $state('')
  let activeIndex = $state(-1)

  const hasQuery = $derived(query.trim() !== '')
  const matches = $derived(
    links.filter(link => matchesEntry(link, query)).slice(0, MAX_RESULTS)
  )
  const isOpen = $derived(hasQuery && matches.length > 0)
  const activeResultId = $derived(
    isOpen && activeIndex >= 0 ? optionId(activeIndex) : undefined
  )

  // The header stays mounted across navigations, so close the results after
  // the reader follows one.
  afterNavigate(() => {
    query = ''
    activeIndex = -1
  })

  // Keep the active result in view when the list scrolls.
  $effect(() => {
    if (activeResultId) {
      document
        .getElementById(activeResultId)
        ?.scrollIntoView({ block: 'nearest' })
    }
  })

  function optionId(index: number): string {
    return `note-search-option-${String(index)}`
  }

  function ignoreSubmit(event: SubmitEvent) {
    event.preventDefault()
  }

  function resetActive() {
    activeIndex = -1
  }

  function handleKeydown(
    event: KeyboardEvent & { currentTarget: HTMLInputElement }
  ) {
    switch (event.key) {
      case 'ArrowDown':
        if (!isOpen) return
        event.preventDefault()
        activeIndex = (activeIndex + 1) % matches.length
        break
      case 'ArrowUp':
        if (!isOpen) return
        event.preventDefault()
        activeIndex = activeIndex <= 0 ? matches.length - 1 : activeIndex - 1
        break
      case 'Enter': {
        const link = isOpen ? matches[activeIndex] : undefined
        if (!link) return
        event.preventDefault()
        void goto(resolve('/[...slug]', { slug: link.slug }))
        break
      }
      case 'Escape':
        query = ''
        activeIndex = -1
        event.currentTarget.blur()
        break
    }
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
    role="combobox"
    aria-expanded={isOpen}
    aria-controls={isOpen ? RESULTS_ID : undefined}
    aria-activedescendant={activeResultId}
    bind:value={query}
    oninput={resetActive}
    onkeydown={handleKeydown}
  />
  {#if hasQuery}
    <div class="search__results">
      {#if matches.length === 0}
        <p class="search__empty" role="status">
          No notes match "{query.trim()}"
        </p>
      {:else}
        <div id={RESULTS_ID} role="listbox" aria-label="Matching notes">
          {#each matches as link, index (link.slug)}
            <a
              class={[
                'search__result',
                index === activeIndex && 'search__result--active',
              ]}
              id={optionId(index)}
              role="option"
              aria-selected={index === activeIndex}
              tabindex="-1"
              href={resolve('/[...slug]', { slug: link.slug })}
            >
              <span class="search__result-title">{link.title}</span>
              <span class="search__result-meta">{describe(link)}</span>
            </a>
          {/each}
        </div>
      {/if}
    </div>
  {/if}
</form>
