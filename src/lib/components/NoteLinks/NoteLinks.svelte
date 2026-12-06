<script lang="ts">
  import './note-links.css'
  import { resolve } from '$app/paths'
  import { formatShortDate, type NoteLink } from '#lib/notes.ts'

  interface Props {
    links?: NoteLink[] | undefined
  }

  const { links = [] }: Props = $props()
</script>

{#if links.length > 0}
  <div class="note-links">
    <p class="note-links__label">{new Date().getFullYear()}</p>
    <ul class="note-links__list" role="list">
      {#each links as { title, slug, date } (slug)}
        <li class="note-links__item">
          <span class="note-links__index">{formatShortDate(date)}</span>
          <a
            class="note-links__link"
            href={resolve('/notes/[...slug]', { slug })}
          >
            {title}
          </a>
        </li>
      {/each}
    </ul>
  </div>
{/if}
