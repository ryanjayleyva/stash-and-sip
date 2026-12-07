<script lang="ts">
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

  let form: HTMLFormElement | undefined = $state()
  let input: HTMLInputElement | undefined = $state()
  let query = $state('')
  let activeIndex = $state(-1)
  let isDismissed = $state(false)

  const hasQuery = $derived(query.trim() !== '')
  const showResults = $derived(hasQuery && !isDismissed)
  const matches = $derived(
    links.filter(link => matchesEntry(link, query)).slice(0, MAX_RESULTS)
  )
  const isOpen = $derived(showResults && matches.length > 0)
  const activeResultId = $derived(
    isOpen && activeIndex >= 0 ? optionId(activeIndex) : undefined
  )

  // The header stays mounted across navigations, so close the results after
  // the reader follows one.
  afterNavigate(() => {
    query = ''
    activeIndex = -1
    isDismissed = false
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

  function handleInput() {
    activeIndex = -1
    isDismissed = false
  }

  function handleFocus() {
    isDismissed = false
  }

  function handleShortcut(event: KeyboardEvent) {
    if (!(event.metaKey || event.ctrlKey) || event.key.toLowerCase() !== 'k')
      return
    event.preventDefault()
    input?.focus()
    input?.select()
  }

  function dismiss() {
    activeIndex = -1
    isDismissed = true
  }

  function handleOutsideClick(event: MouseEvent) {
    if (event.target instanceof Node && form?.contains(event.target)) return
    dismiss()
  }

  // Covers tabbing away. A missing relatedTarget (a click on the page, or the
  // window losing focus) is left to the outside click, because some browsers
  // do not focus a link on click and would drop the result being clicked.
  function handleFocusOut(event: FocusEvent) {
    if (
      event.relatedTarget instanceof Node &&
      !form?.contains(event.relatedTarget)
    ) {
      dismiss()
    }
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

<svelte:window onkeydown={handleShortcut} onclick={handleOutsideClick} />

<form
  role="search"
  bind:this={form}
  onsubmit={ignoreSubmit}
  onfocusout={handleFocusOut}
>
  <label class="sr-only" for="note-search">Search notes</label>
  <input
    id="note-search"
    type="search"
    placeholder="Search notes"
    autocomplete="off"
    role="combobox"
    aria-expanded={isOpen}
    aria-controls={isOpen ? RESULTS_ID : undefined}
    aria-activedescendant={activeResultId}
    bind:this={input}
    bind:value={query}
    onfocus={handleFocus}
    oninput={handleInput}
    onkeydown={handleKeydown}
  />
  <kbd class="shortcut" aria-hidden="true">cmd + k</kbd>
  <kbd class="shortcut exit" aria-hidden="true"> esc </kbd>
  {#if showResults}
    <div class="results">
      {#if matches.length === 0}
        <p class="empty" role="status">
          No notes match "{query.trim()}"
        </p>
      {:else}
        <div id={RESULTS_ID} role="listbox" aria-label="Matching notes">
          {#each matches as link, index (link.slug)}
            <a
              class={['result', index === activeIndex && 'active']}
              id={optionId(index)}
              role="option"
              aria-selected={index === activeIndex}
              tabindex="-1"
              href={resolve('/[...slug]', { slug: link.slug })}
            >
              <span class="title">{link.title}</span>
              <span class="meta">{describe(link)}</span>
            </a>
          {/each}
        </div>
      {/if}
    </div>
  {/if}
</form>

<style>
  form {
    position: relative;
  }

  input {
    background-color: var(--color-surface);
    border: 1px solid var(--color-surface-raised);
    border-radius: 0.25rem;
    color: var(--color-text);
    font-family: var(--font-geist), system-ui, sans-serif;
    font-size: 0.8rem;
    padding: 0.375rem 2.5rem 0.375rem 0.625rem;
    width: 16rem;
  }

  input::placeholder {
    color: var(--color-text-muted);
  }

  .shortcut {
    position: absolute;
    top: 50%;
    right: 0.5rem;
    transform: translateY(-50%);
    border: 1px solid var(--color-surface-raised);
    border-radius: 0.25rem;
    color: var(--color-text-muted);
    font-family: var(--font-geist-mono), ui-monospace, monospace;
    font-size: 0.7rem;
    line-height: 1;
    padding: 0.25rem 0.375rem;
    pointer-events: none;
  }

  .exit {
    display: none;
  }

  input:focus ~ .shortcut {
    display: none;
  }

  input:focus ~ .exit {
    display: inline-block;
  }

  .results {
    position: absolute;
    top: calc(100% + 0.25rem);
    left: 0;
    width: 100%;
    z-index: 20;
    max-height: 18rem;
    overflow-y: auto;
    background-color: var(--color-surface);
    border: 1px solid var(--color-surface-raised);
    border-radius: 0.25rem;
    box-shadow: 0 0.5rem 1.25rem rgb(0 0 0 / 0.25);
  }

  .result {
    display: grid;
    gap: 0.125rem;
    padding: 0.5rem 0.625rem;
    color: var(--color-text);
    font-family: var(--font-geist), system-ui, sans-serif;
  }

  .result:hover,
  .active {
    background-color: var(--color-surface-raised);
  }

  .result:hover .title,
  .active .title {
    color: var(--color-link-hover);
  }

  .title {
    font-size: 0.85rem;
  }

  .meta {
    color: var(--color-text-muted);
    font-family: var(--font-geist-mono), ui-monospace, monospace;
    font-size: 0.7rem;
  }

  .empty {
    margin: 0;
    padding: 0.5rem 0.625rem;
    color: var(--color-text-muted);
    font-family: var(--font-geist-mono), ui-monospace, monospace;
    font-size: 0.7rem;
  }

  @media (max-width: 24rem) {
    input {
      width: 12rem;
    }
  }
</style>
