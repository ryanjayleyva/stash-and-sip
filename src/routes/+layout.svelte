<script lang="ts">
  import '../styles/index.css'
  import './layout.css'
  import favicon from '#lib/assets/favicon.png'
  import Footer from '#lib/components/Footer/Footer.svelte'
  import Header from '#lib/components/Header/Header.svelte'
  import SkipLink from '#lib/components/SkipLink/SkipLink.svelte'
  import type { LayoutProps } from './$types'
  import { page } from '$app/state'
  import { title, description, url } from '#lib'

  let { children }: LayoutProps = $props()

  // Recomputed on every navigation, so each note gets its own canonical URL.
  const canonical = $derived(new URL(page.url.pathname, url).href)
</script>

<svelte:head>
  {#if page.error}
    <title>Page Not Found · {title}</title>
    <meta name="robots" content="noindex" />
  {:else}
    <title>{title}</title>
    <meta name="description" content={description} />
    <link rel="canonical" href={canonical} />
    <meta property="og:url" content={canonical} />
  {/if}
  <link rel="icon" type="image/png" href={favicon} />
</svelte:head>

<div class="page-shell">
  <SkipLink />
  <Header />
  <main id="main-content" class="page-shell__main">
    {@render children()}
  </main>
  <Footer />
</div>
