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

  // Only note pages return metadata; the index falls back to the site values.
  const note = $derived(page.data.metadata)
  const pageTitle = $derived(note ? `${note.title} · ${title}` : title)
  const pageDescription = $derived(note?.description ?? description)
</script>

<svelte:head>
  {#if page.error}
    <title>{page.status === 404 ? 'Page Not Found' : 'Error'} · {title}</title>
    <meta name="robots" content="noindex" />
  {:else}
    <title>{pageTitle}</title>
    <meta name="description" content={pageDescription} />
    <link rel="canonical" href={canonical} />
    <meta property="og:site_name" content={title} />
    <meta property="og:type" content={note ? 'article' : 'website'} />
    <meta property="og:title" content={note?.title ?? title} />
    <meta property="og:description" content={pageDescription} />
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
