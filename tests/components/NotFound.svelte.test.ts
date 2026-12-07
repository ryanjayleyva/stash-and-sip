import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import { page } from 'vitest/browser'
import { render } from 'vitest-browser-svelte'
import NotFound from '#lib/components/NotFound/NotFound.svelte'

const props = { status: 404, path: '/notes/missing' }

function sha(): HTMLElement {
  const element = document.body.querySelector<HTMLElement>(
    '.not-found__sha-rest'
  )
  if (!element) throw new Error('id element not rendered')
  return element
}

function hover(element: HTMLElement): void {
  element.dispatchEvent(new MouseEvent('mouseenter'))
}

describe('NotFound', () => {
  it('renders the status, subtitle and a link back home', async () => {
    await render(NotFound, props)

    const status = page.getByText('404', { exact: true })
    const subtitle = page.getByText('object not found')
    const home = page.getByRole('link', { name: /^Back to/ })

    await expect.element(status).toBeInTheDocument()
    await expect.element(subtitle).toBeInTheDocument()
    await expect.element(home).toHaveAttribute('href', '/notes/')
  })

  it('shows the same id for the same path', async () => {
    await render(NotFound, props)
    const first = sha().textContent
    document.body.innerHTML = ''

    await render(NotFound, props)

    expect(sha().textContent).toBe(first)
  })

  it('shows a different id for a different path', async () => {
    await render(NotFound, props)
    const first = sha().textContent
    document.body.innerHTML = ''

    await render(NotFound, { ...props, path: '/notes/elsewhere' })

    expect(sha().textContent).not.toBe(first)
  })

  it('repeats the id in the footer with the status', async () => {
    await render(NotFound, props)

    const footer = page.getByText(`HEAD is now at 404${sha().textContent}`)

    await expect.element(footer).toBeInTheDocument()
  })

  describe('hover scramble', () => {
    beforeEach(() => {
      vi.useFakeTimers({
        toFake: ['requestAnimationFrame', 'cancelAnimationFrame'],
      })
      vi.spyOn(Math, 'random').mockReturnValue(0.999)
    })

    afterEach(() => {
      vi.useRealTimers()
      vi.restoreAllMocks()
    })

    it('scrambles the id on hover, then settles back to it', async () => {
      await render(NotFound, props)
      const original = sha().textContent

      hover(sha())
      await vi.advanceTimersByTimeAsync(16)
      expect(sha().textContent).not.toBe(original)

      await vi.advanceTimersByTimeAsync(16 * 40)
      expect(sha().textContent).toBe(original)
    })

    it('leaves the id alone when reduced motion is preferred', async () => {
      vi.spyOn(window, 'matchMedia').mockImplementation(
        query => ({ matches: true, media: query }) as MediaQueryList
      )
      await render(NotFound, props)
      const original = sha().textContent

      hover(sha())
      await vi.advanceTimersByTimeAsync(16)

      expect(sha().textContent).toBe(original)
    })
  })
})
