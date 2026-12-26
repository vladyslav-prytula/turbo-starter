/**
 * Turns a title into a short text for an address: `Crème brûlée!` becomes `creme-brulee`.
 *
 * This is only an example. Replace or remove this package when you add your own.
 */
export function slugify(title: string): string {
  return title
    .normalize('NFKD')
    .replace(/\p{Mark}/gu, '')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '')
}
