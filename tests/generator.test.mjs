// Creates a package of each kind with the generator, in a copy of this repository, and checks the result.
// Run: pnpm test:starter
import assert from 'node:assert/strict'
import { execFileSync } from 'node:child_process'
import { cpSync, existsSync, mkdtempSync, readFileSync, rmSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import process from 'node:process'
import { after, before, test } from 'node:test'
import * as fc from 'fast-check'
import { buildDestination, isPackageName } from '../turbo/generators/destination.ts'

const root = join(import.meta.dirname, '..')
const env = {
  ...process.env,
  HUSKY: '0',
  CI: '1',
  TURBO_TELEMETRY_DISABLED: '1',
}
let copy

function pnpm(...args) {
  try {
    return execFileSync('pnpm', args, {
      cwd: copy,
      env,
      encoding: 'utf8',
      stdio: 'pipe',
    })
  }
  catch (error) {
    throw new Error(`pnpm ${args.join(' ')} failed:\n${error.stdout}\n${error.stderr}`)
  }
}

before(() => {
  copy = mkdtempSync(join(tmpdir(), 'turbo-starter-'))
  cpSync(root, copy, {
    recursive: true,
    filter: path => !/[\\/](?:\.git|node_modules|\.turbo|dist)$/.test(path),
  })
  pnpm('install', '--frozen-lockfile', '--prefer-offline')
})
after(() => rmSync(copy, { recursive: true, force: true }))

test('the generator makes packages that pass every check', () => {
  pnpm('exec', 'turbo', 'gen', 'pkg-basic', '--args', 'prices', '/', 'acme', 'Prices in one place')
  pnpm('exec', 'turbo', 'gen', 'pkg-publishable', '--args', 'client', 'sdk', 'acme', 'Client for the API')

  const basic = JSON.parse(readFileSync(join(copy, 'packages/prices/package.json'), 'utf8'))
  assert.equal(basic.name, '@acme/prices')
  assert.equal(basic.description, 'Prices in one place')
  assert.equal(basic.private, true)
  assert.ok(existsSync(join(copy, 'packages/sdk/client/tsdown.config.ts')))

  // packages/* covers one level, so a deeper package needs its own line.
  pnpm('exec', 'node', '-e', 'const fs=require("fs");const f="pnpm-workspace.yaml";fs.writeFileSync(f,fs.readFileSync(f,"utf8").replace("  - packages/*\\n","  - packages/*\\n  - packages/sdk/*\\n"))')
  pnpm('install', '--no-frozen-lockfile', '--prefer-offline')
  pnpm('exec', 'turbo', 'run', 'typecheck', 'lint', 'test', 'build', '--filter=@acme/*')

  // Every file that package.json promises to npm must be there after the build.
  const client = join(copy, 'packages/sdk/client')
  const { publishConfig } = JSON.parse(readFileSync(join(client, 'package.json'), 'utf8'))
  const promised = JSON.stringify(publishConfig).match(/\.\/dist\/[\w.]+/g)
  assert.ok(promised.length >= 7)
  for (const file of promised) assert.ok(existsSync(join(client, file)), file)
})

test('a new package always lands inside packages/', () => {
  const part = fc.oneof(fc.constantFrom('..', '.', '/', '\\', 'sdk', ' '), fc.string())
  fc.assert(fc.property(fc.array(part), (parts) => {
    let destination
    try {
      destination = buildDestination({
        packagePath: parts.join('/'),
        packageName: 'client',
      })
    }
    catch (error) {
      assert.match(error.message, /leads out of packages/)
      return
    }
    assert.match(destination, /^packages\/(?:.*\/)?client$/s)
    assert.ok(!destination.split('/').includes('..'))
  }))
  assert.throws(() => buildDestination({ packagePath: '../../etc', packageName: 'client' }), /leads out/)
})

test('only names that npm accepts pass', () => {
  assert.equal(isPackageName('my-package'), true)
  for (const name of [
    '',
    'My Package',
    '../x',
    '@acme/x',
    '.hidden',
  ])
    assert.notEqual(isPackageName(name), true, name)
})
