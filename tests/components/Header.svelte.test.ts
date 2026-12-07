import { describe, expect, it } from 'vitest'
import { page } from 'vitest/browser'
import { render } from 'vitest-browser-svelte'
import Header from '#lib/components/Header/Header.svelte'

describe('Header', () => {
  it('links back to the main blog', async () => {
    await render(Header)

    const home = page.getByRole('link', { name: 'rjleyva.com' })

    await expect.element(home).toHaveAttribute('href', 'https://rjleyva.com')
  })

  it('keeps the brand link to the notes home', async () => {
    await render(Header)

    const brand = page.getByRole('link', { name: 'Stash and Sip' })

    await expect.element(brand).toHaveAttribute('href', '/notes/')
  })
})
