<script lang="ts">
  import './header.css'
  import { resolve } from '$app/paths'
  import favicon from '#lib/assets/favicon.png'
  import Search from '#lib/components/Search/Search.svelte'
  import { getNoteLinks } from '#lib/notes.ts'
  import { title } from '#lib'
</script>

<header class="header">
  <nav class="header__nav" aria-label="Primary">
    <a class="header__brand" href={resolve('/')} aria-label={title}>
      <img src={favicon} alt="" width={32} height={32} />
    </a>
    <Search links={getNoteLinks()} />
  </nav>
</header>
