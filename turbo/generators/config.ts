// Turborepo Generators configuration (Plop-style API)
// See: https://turbo.build/repo/docs/guides/generating-code

import type { PlopTypes } from '@turbo/gen'
import { join } from 'node:path'
import { buildDestination, isPackageName } from './destination'

export default function generator(plop: PlopTypes.NodePlopAPI): void {
  const generatorsRoot = plop.getPlopfilePath()
  const basicBase = join(generatorsRoot, 'templates', 'pkg-basic')
  const publishableBase = join(generatorsRoot, 'templates', 'pkg-publishable')

  plop.setGenerator('pkg-basic', {
    description: 'Internal TS package (src/ only, not published)',
    prompts: [
      { type: 'input', name: 'packageName', message: 'Package name (without scope):', validate: isPackageName },
      { type: 'input', name: 'packagePath', message: 'Path within packages/ (e.g. integrations or integrations/payment):', default: '/', filter: (input: string) => input.trim() },
      { type: 'input', name: 'scope', message: 'NPM scope (without @):', default: 'myorg' },
      { type: 'input', name: 'description', message: 'Description:' },
    ],
    actions: (answers: { packagePath?: string; packageName: string }) => {
      const destination = buildDestination(answers)
      return [
        {
          type: 'addMany',
          destination,
          base: basicBase,
          templateFiles: [join(basicBase, '**/*'), join(basicBase, '**/.*')],
          globOptions: { dot: true },
        },
      ]
    },
  })

  plop.setGenerator('pkg-publishable', {
    description: 'Publishable TS package (builds to dist/, publishable to npm)',
    prompts: [
      { type: 'input', name: 'packageName', message: 'Package name (without scope):', validate: isPackageName },
      { type: 'input', name: 'packagePath', message: 'Path within packages/ (e.g. integrations or integrations/payment):', default: '/', filter: (input: string) => input.trim() },
      { type: 'input', name: 'scope', message: 'NPM scope (without @):', default: 'myorg' },
      { type: 'input', name: 'description', message: 'Description:' },
    ],
    actions: (answers: { packagePath?: string; packageName: string }) => {
      const destination = buildDestination(answers)
      return [
        {
          type: 'addMany',
          destination,
          base: publishableBase,
          templateFiles: [join(publishableBase, '**/*'), join(publishableBase, '**/.*')],
          globOptions: { dot: true },
        },
      ]
    },
  })
}
