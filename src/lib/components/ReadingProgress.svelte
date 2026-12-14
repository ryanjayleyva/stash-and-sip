<script lang="ts">
  let ratio = $state(0)

  function update() {
    const scrollable =
      document.documentElement.scrollHeight - window.innerHeight
    ratio = scrollable > 0 ? Math.min(1, window.scrollY / scrollable) : 0
  }

  // Sync on mount: onload has already fired after client-side navigation
  $effect(update)
</script>

<svelte:window onscroll={update} onresize={update} onload={update} />

<div class="progress" aria-hidden="true">
  <div class="bar" style:transform="scaleX({ratio})"></div>
</div>

<style>
  /* Sits above the sticky header (z-index 10) */
  .progress {
    position: fixed;
    inset-block-start: 0;
    inset-inline-start: 0;
    z-index: 20;
    width: 100%;
    height: 0.1875rem;
    pointer-events: none;
  }

  .bar {
    width: 100%;
    height: 100%;
    background-color: var(--color-info);
    transform-origin: left;
  }
</style>
