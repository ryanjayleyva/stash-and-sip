<script lang="ts">
  import { resolve } from '$app/paths'
  import favicon from '#lib/assets/favicon.png'
  import Search from '#lib/components/Search/Search.svelte'
  import { getNoteLinks } from '#lib/notes.ts'
  import { home, title } from '#lib'
</script>

<header>
  <nav aria-label="Primary">
    <div class="start">
      <!-- eslint-disable-next-line svelte/no-navigation-without-resolve -- external site, not a route of this app -->
      <a class="home" href={home} aria-label="rjleyva.com">
        <span class="home-arrow" aria-hidden="true">←</span>
        <span class="home-text" aria-hidden="true">rjleyva.com /</span>
      </a>
      <a class="brand" href={resolve('/')} aria-label={title}>
        <img src={favicon} alt="" width={32} height={32} />
      </a>
    </div>
    <Search links={getNoteLinks()} />
  </nav>
</header>

<style>
  header {
    position: sticky;
    top: 0;
    z-index: 10;
    background-color: var(--color-bg);
  }

  /* Bar height (~3.7rem) is the anchor for post-layout scroll-margin and .toc offsets */
  nav {
    display: flex;
    align-items: center;
    justify-content: space-between;
    width: 100%;
    max-width: 40rem;
    margin: 0 auto;
    padding: 0.85rem 1rem;
  }

  .brand {
    display: flex;
    align-items: center;
  }

  .start {
    display: flex;
    align-items: center;
    gap: 0.5rem;
  }

  .home {
    display: flex;
    align-items: center;
    gap: 0.25rem;
    color: var(--color-text-muted);
    font-family: var(--font-geist-mono), ui-monospace, monospace;
    font-size: 0.85rem;
  }

  .home::before {
    content: '';
    width: 0.4rem;
    height: 0.4rem;
    margin-right: 0.35rem;
    border-radius: 50%;
    background-color: var(--color-success);
    animation: blink 2s ease-in-out infinite;
  }

  @keyframes blink {
    0%,
    100% {
      opacity: 1;
    }

    50% {
      opacity: 0.25;
    }
  }

  .home:hover,
  .home:focus-visible {
    color: var(--color-link-hover);
  }

  /* On phones the label gives way to an arrow so the search box keeps its room. */
  .home-arrow {
    display: none;
  }

  @media (max-width: 480px) {
    .home-arrow {
      display: inline;
      font-size: 1.15rem;
    }

    .home-text {
      display: none;
    }
  }
</style>
