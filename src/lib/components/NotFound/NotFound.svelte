<script lang="ts">
  import './not-found.css'
  import { resolve } from '$app/paths'
  import { heading, url } from '#lib'

  interface Props {
    status: number
    path: string
  }

  const { status, path }: Props = $props()

  const HEX = '0123456789abcdef'
  const SHA_LENGTH = 7

  // Deterministic "object id" for the requested path, so server and client
  // render the same text and hydration never mismatches.
  function hashPath(value: string): string {
    let hash = 0x811c9dc5
    for (let i = 0; i < value.length; i++) {
      hash = Math.imul(hash ^ value.charCodeAt(i), 0x01000193)
    }
    return (hash >>> 0).toString(16).padStart(8, '0').slice(0, SHA_LENGTH)
  }

  function randomHex(length: number): string {
    let result = ''
    for (let i = 0; i < length; i++) {
      result += HEX.charAt(Math.floor(Math.random() * HEX.length))
    }
    return result
  }

  const suffix = $derived(hashPath(path))
  const home = url.replace(/^https?:\/\//, '')

  let scrambled = $state<string | null>(null)
  let frameId: number | null = null

  const sha = $derived(scrambled ?? suffix)

  function stop(): void {
    if (frameId !== null) cancelAnimationFrame(frameId)
    frameId = null
  }

  // Re-reveal the id one character at a time when hovered.
  function scramble(): void {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return

    stop()
    const original = suffix
    let iteration = 0

    const step = (): void => {
      if (iteration >= original.length) {
        scrambled = null
        frameId = null
        return
      }
      scrambled =
        original.slice(0, Math.floor(iteration)) +
        randomHex(original.length - Math.floor(iteration))
      iteration += 0.25
      frameId = requestAnimationFrame(step)
    }

    step()
  }

  $effect(() => stop)
</script>

<section class="not-found" aria-labelledby="not-found-title">
  <header class="not-found__header">
    <span class="not-found__site">{heading.toUpperCase()}</span>
    <span class="not-found__separator">/</span>
    <span class="not-found__state">detached HEAD</span>
  </header>

  <div class="not-found__stage">
    <div class="not-found__graph" aria-hidden="true">
      <div class="not-found__timeline">
        <div class="not-found__timeline-line"></div>
        <span class="not-found__node not-found__node--root"></span>
        <span class="not-found__node not-found__node--branch"></span>
        <span class="not-found__node not-found__node--tip"></span>
      </div>
      <div class="not-found__branch not-found__branch--main">main</div>
      <div class="not-found__branch not-found__branch--feature">feature</div>
    </div>

    <div class="not-found__head" aria-hidden="true">
      <span class="not-found__head-stick"></span>
      <span class="not-found__head-label">HEAD</span>
    </div>

    <div class="not-found__content">
      <h1 class="not-found__title" id="not-found-title">
        <span class="not-found__sha">
          <span class="not-found__sha-prefix">{status}</span>
          <span
            class="not-found__sha-rest"
            aria-hidden="true"
            onmouseenter={scramble}
          >
            {sha}
          </span>
        </span>
        <span class="not-found__subtitle">object not found</span>
      </h1>

      <p class="not-found__message">
        The page you requested is not reachable from any branch in this
        repository.
      </p>

      <a href={resolve('/')} class="not-found__command">
        <span class="not-found__command-text">Back to {home}</span>
      </a>
    </div>
  </div>

  <footer class="not-found__footer">
    <span class="not-found__meta">fatal: unable to resolve reference</span>
    <span class="not-found__meta">error: pathspec did not match any path</span>
    <span class="not-found__meta">HEAD is now at {status}{suffix}</span>
  </footer>
</section>
