import * as fc from 'fast-check'
import { describe, expect, it } from 'vitest'
import { slugify } from '../src/index'

describe('slugify', () => {
  it.each([
    ['Hello, World!', 'hello-world'],
    ['Crème brûlée', 'creme-brulee'],
    ['  two   spaces  ', 'two-spaces'],
    ['', ''],
    ['!?', ''],
  ])('turns %j into %j', (title, slug) => {
    expect(slugify(title)).toBe(slug)
  })

  it('gives only lowercase letters, digits and single hyphens for any text', () => {
    fc.assert(fc.property(fc.string({ unit: 'grapheme' }), (title) => {
      expect(slugify(title)).toMatch(/^(?:[a-z0-9]+(?:-[a-z0-9]+)*)?$/)
    }))
  })

  it('leaves a finished slug as it is', () => {
    fc.assert(fc.property(fc.string({ unit: 'grapheme' }), (title) => {
      expect(slugify(slugify(title))).toBe(slugify(title))
    }))
  })
})
