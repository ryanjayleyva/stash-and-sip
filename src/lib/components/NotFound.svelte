<script lang="ts">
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

<section aria-labelledby="not-found-title">
  <header>
    <span class="site">{heading.toUpperCase()}</span>
    <span class="separator">/</span>
    <span class="state">detached HEAD</span>
  </header>

  <div class="stage">
    <div class="graph" aria-hidden="true">
      <div class="timeline">
        <div class="timeline-line"></div>
        <span class="node root"></span>
        <span class="node fork"></span>
        <span class="node tip"></span>
      </div>
      <div class="branch main">main</div>
      <div class="branch feature">feature</div>
    </div>

    <div class="head" aria-hidden="true">
      <span class="head-stick"></span>
      <span class="head-label">HEAD</span>
    </div>

    <div class="content">
      <h1 id="not-found-title">
        <span class="sha">
          <span class="sha-prefix">{status}</span>
          <span class="sha-rest" aria-hidden="true" onmouseenter={scramble}>
            {sha}
          </span>
        </span>
        <span class="subtitle">object not found</span>
      </h1>

      <p>
        The page you requested is not reachable from any branch in this
        repository.
      </p>

      <a href={resolve('/')}>
        <span class="command-text">Back to {home}</span>
      </a>
    </div>
  </div>

  <footer>
    <span class="meta">fatal: unable to resolve reference</span>
    <span class="meta">error: pathspec did not match any path</span>
    <span class="meta">HEAD is now at {status}{suffix}</span>
  </footer>
</section>

<style>
  section {
    position: relative;
    display: flex;
    flex-direction: column;
    min-height: min(32rem, 70dvh);
    padding-block: 2rem 0;
    overflow: hidden;
  }

  .stage {
    position: relative;
    display: grid;
    grid-template-columns: 1fr 1fr;
    grid-template-rows: 1fr auto 1fr;
    flex: 1;
    gap: 2rem;
    margin-top: clamp(1rem, 4vh, 3rem);
  }

  @media (max-width: 768px) {
    .stage {
      grid-template-columns: 1fr;
      grid-template-rows: auto auto auto;
      gap: 1.5rem;
      margin-top: 2rem;
    }
  }

  @keyframes fade-in {
    from {
      opacity: 0;
      transform: translateY(12px);
    }
    to {
      opacity: 1;
      transform: translateY(0);
    }
  }

  @keyframes line-grow {
    from {
      transform: scaleY(0);
    }
    to {
      transform: scaleY(1);
    }
  }

  @keyframes node-pop {
    from {
      transform: translateX(-50%) scale(0);
    }
    to {
      transform: translateX(-50%) scale(1);
    }
  }

  @keyframes head-enter {
    from {
      opacity: 0;
      transform: translateX(-2rem);
    }
    to {
      opacity: 1;
      transform: translateX(0);
    }
  }

  @keyframes head-float {
    0%,
    100% {
      transform: translateY(0);
    }
    50% {
      transform: translateY(-6px);
    }
  }

  @keyframes sha-reveal {
    from {
      opacity: 0;
      transform: translateY(20px);
    }
    to {
      opacity: 1;
      transform: translateY(0);
    }
  }

  @keyframes pulse {
    0%,
    100% {
      opacity: 1;
    }
    50% {
      opacity: 0.35;
    }
  }

  header {
    display: flex;
    align-items: baseline;
    gap: 0.5rem;
    font-family: var(--font-geist), system-ui, sans-serif;
    font-size: clamp(0.75rem, 1.1vw, 0.9rem);
    letter-spacing: -0.01em;
    animation: fade-in 0.8s cubic-bezier(0.76, 0, 0.24, 1) 0.1s backwards;
  }

  .site {
    font-family: var(--font-geist-mono), ui-monospace, monospace;
    letter-spacing: 0.04em;
    color: var(--color-text);
  }

  .separator {
    color: var(--color-text-muted);
  }

  .state {
    color: var(--color-danger-muted);
    letter-spacing: 0.06em;
  }

  .state::before {
    content: '';
    display: inline-block;
    width: 0.45rem;
    height: 0.45rem;
    margin-right: 0.5rem;
    border-radius: 50%;
    background-color: var(--color-danger-muted);
    animation: pulse 2s ease-in-out infinite;
  }

  @media (prefers-reduced-motion: reduce) {
    .state::before {
      animation: none;
      opacity: 1;
      transform: none;
    }
  }

  .graph {
    grid-column: 1;
    grid-row: 1 / -1;
    position: relative;
    justify-self: end;
    align-self: center;
    width: clamp(8rem, 22vw, 14rem);
    height: clamp(16rem, 45vh, 30rem);
  }

  .timeline {
    position: absolute;
    left: 50%;
    top: 0;
    width: 2px;
    height: 100%;
    transform: translateX(-50%);
  }

  .timeline-line {
    position: absolute;
    inset: 0;
    background-color: color-mix(
      in srgb,
      var(--color-text-muted) 25%,
      transparent
    );
    transform-origin: top;
    animation: line-grow 1.2s cubic-bezier(0.76, 0, 0.24, 1) 0.3s backwards;
  }

  .node {
    position: absolute;
    left: 50%;
    width: 0.65rem;
    height: 0.65rem;
    border-radius: 50%;
    background-color: var(--color-text-muted);
    transform: translateX(-50%) scale(0);
    animation: node-pop 0.5s cubic-bezier(0.76, 0, 0.24, 1) both;
  }

  .node.root {
    top: 0;
    animation-delay: 0.8s;
  }

  .node.fork {
    top: 40%;
    background-color: var(--color-warning);
    animation-delay: 1s;
  }

  .node.tip {
    bottom: 0;
    background-color: var(--color-success);
    animation-delay: 1.2s;
  }

  .branch {
    position: absolute;
    font-family: var(--font-geist-mono), ui-monospace, monospace;
    font-size: clamp(0.65rem, 1vw, 0.75rem);
    letter-spacing: 0.08em;
    color: var(--color-text-muted);
    opacity: 0;
    animation: fade-in 0.6s cubic-bezier(0.76, 0, 0.24, 1) both;
  }

  .branch.main {
    top: 2%;
    left: calc(50% + 1.25rem);
    animation-delay: 1.4s;
  }

  .branch.feature {
    top: 38%;
    right: calc(50% + 1.25rem);
    animation-delay: 1.5s;
  }

  @media (max-width: 768px) {
    .graph {
      grid-column: 1;
      grid-row: 1;
      justify-self: center;
      height: clamp(10rem, 30vh, 16rem);
      width: clamp(6rem, 20vw, 10rem);
    }
  }

  @media (prefers-reduced-motion: reduce) {
    .timeline-line,
    .node,
    .branch {
      animation: none;
      opacity: 1;
      transform: none;
    }
  }

  .head {
    grid-column: 1;
    grid-row: 2;
    justify-self: end;
    align-self: center;
    position: relative;
    display: flex;
    align-items: center;
    gap: 0.75rem;
    margin-right: clamp(-2rem, -4vw, -4rem);
    z-index: 2;
    opacity: 0;
    animation:
      head-enter 1s cubic-bezier(0.76, 0, 0.24, 1) 1.6s forwards,
      head-float 6s ease-in-out 2.6s infinite;
  }

  .head-stick {
    display: block;
    width: clamp(2rem, 5vw, 4rem);
    height: 2px;
    background-color: var(--color-text-muted);
    transform-origin: left;
  }

  .head-label {
    font-family: var(--font-geist-mono), ui-monospace, monospace;
    font-size: clamp(0.65rem, 1vw, 0.75rem);
    letter-spacing: 0.1em;
    text-transform: uppercase;
    color: var(--color-text);
    padding: 0.35rem 0.6rem;
    border: 1px solid
      color-mix(in srgb, var(--color-text-muted) 40%, transparent);
    border-radius: 2px;
    background-color: var(--color-bg);
  }

  @media (max-width: 768px) {
    .head {
      grid-column: 1;
      grid-row: 1;
      justify-self: center;
      align-self: center;
      margin-right: clamp(-5rem, -20vw, -8rem);
      margin-top: clamp(-2rem, -8vh, -4rem);
    }

    .head-stick {
      width: clamp(1.5rem, 6vw, 3rem);
    }
  }

  @media (prefers-reduced-motion: reduce) {
    .head {
      animation: none;
      opacity: 1;
      transform: none;
    }
  }

  .content {
    grid-column: 2;
    grid-row: 2;
    align-self: center;
    max-width: 34ch;
    padding-left: clamp(1rem, 3vw, 3rem);
  }

  h1 {
    margin: 0;
    font-weight: 600;
    line-height: 0.95;
  }

  .sha {
    display: flex;
    align-items: baseline;
    gap: 0.05em;
    font-size: clamp(2.25rem, 8vw, 3.25rem);
    letter-spacing: -0.05em;
  }

  .sha-prefix {
    color: var(--color-danger-muted);
    animation: sha-reveal 1s cubic-bezier(0.76, 0, 0.24, 1) 1.1s backwards;
  }

  .sha-rest {
    color: var(--color-text-muted);
    animation: sha-reveal 1s cubic-bezier(0.76, 0, 0.24, 1) 1.25s backwards;
  }

  .subtitle {
    display: block;
    margin-top: 0.75rem;
    font-family: var(--font-geist-mono), ui-monospace, monospace;
    font-size: clamp(0.75rem, 1.2vw, 0.9rem);
    letter-spacing: 0.12em;
    text-transform: uppercase;
    color: var(--color-text-muted);
    animation: fade-in 0.8s cubic-bezier(0.76, 0, 0.24, 1) 1.5s backwards;
  }

  p {
    margin-top: clamp(1.5rem, 3vh, 2.5rem);
    margin-bottom: 0;
    font-size: clamp(0.95rem, 1.4vw, 1.1rem);
    line-height: 1.55;
    color: var(--color-text-muted);
    max-width: 32ch;
    animation: fade-in 0.8s cubic-bezier(0.76, 0, 0.24, 1) 1.7s backwards;
  }

  a {
    display: inline-flex;
    align-items: center;
    gap: 0.6rem;
    margin-top: clamp(2rem, 4vh, 3rem);
    font-family: var(--font-geist-mono), ui-monospace, monospace;
    font-size: clamp(0.85rem, 1.3vw, 1rem);
    letter-spacing: -0.01em;
    color: var(--color-link);
    text-decoration: none;
    opacity: 0;
    animation: fade-in 0.8s cubic-bezier(0.76, 0, 0.24, 1) 1.9s forwards;
  }

  .command-text {
    position: relative;
    padding-bottom: 2px;
  }

  .command-text::after {
    content: '';
    position: absolute;
    bottom: 0;
    left: 0;
    width: 100%;
    height: 1px;
    background-color: var(--color-link);
    transform: scaleX(0);
    transform-origin: left;
    transition: transform 0.5s cubic-bezier(0.76, 0, 0.24, 1);
  }

  a:hover .command-text::after,
  a:focus-visible .command-text::after {
    transform: scaleX(1);
  }

  a:focus-visible {
    outline: 2px solid var(--color-link);
    outline-offset: 4px;
  }

  @media (max-width: 768px) {
    .content {
      grid-column: 1;
      grid-row: 2;
      padding-left: 0;
      text-align: center;
      max-width: 100%;
    }

    .sha {
      justify-content: center;
      flex-wrap: wrap;
      font-size: clamp(2rem, 11vw, 3.5rem);
      word-break: break-all;
    }

    p {
      max-width: 28ch;
      margin-left: auto;
      margin-right: auto;
    }

    a {
      flex-wrap: wrap;
      justify-content: center;
    }
  }

  @media (prefers-reduced-motion: reduce) {
    .sha-prefix,
    .sha-rest,
    .subtitle,
    p,
    a {
      animation: none;
      opacity: 1;
      transform: none;
    }

    .command-text::after {
      transition: none;
      transform: scaleX(0);
    }
  }

  footer {
    display: flex;
    flex-direction: column;
    justify-content: flex-start;
    gap: 0.35rem;
    margin-top: auto;
    padding-top: clamp(2rem, 5vh, 4rem);
    font-family: var(--font-geist-mono), ui-monospace, monospace;
    font-size: clamp(0.6rem, 0.85vw, 0.72rem);
    letter-spacing: 0.06em;
    color: var(--color-text-muted);
    opacity: 0;
    animation: fade-in 0.8s cubic-bezier(0.76, 0, 0.24, 1) 2.1s forwards;
  }

  .meta {
    opacity: 0.7;
  }

  @media (max-width: 768px) {
    footer {
      flex-direction: column;
      gap: 0.5rem;
      align-items: center;
      text-align: center;
    }
  }

  @media (prefers-reduced-motion: reduce) {
    footer {
      animation: none;
      opacity: 1;
      transform: none;
    }
  }
</style>
