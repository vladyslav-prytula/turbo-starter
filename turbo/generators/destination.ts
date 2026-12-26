import { posix } from 'node:path'

/** A name npm accepts, without the scope. Plop shows the text when the answer is not `true`. */
export function isPackageName(input: string): true | string {
  return /^[a-z0-9][a-z0-9._-]*$/.test(input) || 'Use lowercase letters, digits, dots, hyphens and underscores.'
}

/** The folder of a new package. It always lies inside packages/. */
export function buildDestination(answers: { packagePath?: string, packageName: string }): string {
  const between = (answers.packagePath ?? '').trim().split(/[\\/]/).filter(Boolean)
  const destination = posix.join('packages', ...between, answers.packageName)
  if (!destination.startsWith('packages/'))
    throw new Error(`The path "${answers.packagePath}" leads out of packages/.`)
  return destination
}
