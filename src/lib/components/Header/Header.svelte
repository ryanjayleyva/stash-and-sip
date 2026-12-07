<script lang="ts">
  import './header.css'
  import { resolve } from '$app/paths'
  import favicon from '#lib/assets/favicon.png'
  import Search from '#lib/components/Search/Search.svelte'
  import { getNoteLinks } from '#lib/notes.ts'
  import { home, title } from '#lib'
</script>

<header class="header">
  <nav class="header__nav" aria-label="Primary">
    <div class="header__start">
      <!-- eslint-disable-next-line svelte/no-navigation-without-resolve -- external site, not a route of this app -->
      <a class="header__home" href={home} aria-label="rjleyva.com">
        <span class="header__home-arrow" aria-hidden="true">←</span>
        <span class="header__home-text" aria-hidden="true">rjleyva.com /</span>
      </a>
      <a class="header__brand" href={resolve('/')} aria-label={title}>
        <img src={favicon} alt="" width={32} height={32} />
      </a>
    </div>
    <Search links={getNoteLinks()} />
  </nav>
</header>
