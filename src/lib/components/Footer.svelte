<script lang="ts">
  import { author } from '#lib'

  const tagline = `© ${String(new Date().getFullYear())} ${author} · All Rights Reserved.`
</script>

<footer>
  <p>
    <span class="marquee">
      <span class="group">{tagline}</span>
      <span class="group" aria-hidden="true">{tagline}</span>
      <span class="group" aria-hidden="true">{tagline}</span>
    </span>
  </p>
</footer>

<style>
  footer {
    width: 100%;
    max-width: 40rem;
    margin: 4rem auto 0;
    padding: 0 1rem 2rem;
  }

  p {
    margin: 0;
    color: var(--color-text-muted);
    font-family: var(--font-geist-mono), ui-monospace, monospace;
    font-size: 1rem;
  }

  .marquee {
    display: flex;
    overflow: hidden;
  }

  .group {
    flex: none;
    padding-right: 3rem;
    animation: scroll 12s linear infinite;
  }

  footer:hover .group,
  footer:focus-within .group {
    animation-play-state: paused;
  }

  @keyframes scroll {
    from {
      transform: translateX(0);
    }

    to {
      transform: translateX(-100%);
    }
  }

  @media (prefers-reduced-motion: reduce) {
    .group {
      animation: none;
    }
  }
</style>
