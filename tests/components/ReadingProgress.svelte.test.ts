import { afterEach, describe, expect, it } from 'vitest'
import { render } from 'vitest-browser-svelte'
import ReadingProgress from '#lib/components/ReadingProgress.svelte'

const transform = (container: HTMLElement) =>
  container.querySelector<HTMLElement>('.bar')?.style.transform

const maxScroll = () =>
  document.documentElement.scrollHeight - window.innerHeight

describe('ReadingProgress', () => {
  afterEach(() => {
    document.body.style.height = ''
    window.scrollTo(0, 0)
  })

  it('is hidden from assistive tech and starts empty', async () => {
    const { container } = await render(ReadingProgress)

    const bar = container.querySelector('.progress')
    expect(bar?.getAttribute('aria-hidden')).toBe('true')
    expect(transform(container)).toBe('scaleX(0)')
  })

  it('fills proportionally as the page scrolls', async () => {
    document.body.style.height = '3000px'
    const { container } = await render(ReadingProgress)

    window.scrollTo(0, maxScroll() / 2)
    window.dispatchEvent(new Event('scroll'))

    await expect.poll(() => transform(container)).toBe('scaleX(0.5)')
  })

  it('clamps at full when scrolled to the end', async () => {
    document.body.style.height = '3000px'
    const { container } = await render(ReadingProgress)

    window.scrollTo(0, maxScroll())
    window.dispatchEvent(new Event('scroll'))

    await expect.poll(() => transform(container)).toBe('scaleX(1)')
  })

  it('stays empty when the page does not scroll', async () => {
    document.body.style.height = '0'
    const { container } = await render(ReadingProgress)

    window.dispatchEvent(new Event('scroll'))

    expect(transform(container)).toBe('scaleX(0)')
  })

  it('reflects a restored scroll position on mount', async () => {
    document.body.style.height = '3000px'
    window.scrollTo(0, maxScroll() / 2)

    const { container } = await render(ReadingProgress)

    await expect.poll(() => transform(container)).toBe('scaleX(0.5)')
  })

  it('recalculates on resize', async () => {
    document.body.style.height = '3000px'
    const { container } = await render(ReadingProgress)

    window.scrollTo(0, maxScroll())
    document.body.style.height = '6000px'
    window.dispatchEvent(new Event('resize'))

    await expect
      .poll(() => Number(/scaleX\((.+)\)/.exec(transform(container)!)?.[1]))
      .toBeLessThan(1)
  })
})
