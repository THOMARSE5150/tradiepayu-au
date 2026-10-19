import { after } from 'node:test'
import { mkdtempSync, rmSync, symlinkSync, writeFileSync } from 'node:fs'
import { fileURLToPath, pathToFileURL } from 'node:url'
import { join } from 'node:path'
import { tmpdir } from 'node:os'
import { build } from 'esbuild'
import { createElement } from 'react'
import { renderToStaticMarkup } from 'react-dom/server'
import { MemoryRouter, Route, Routes } from 'react-router-dom'
import { HelmetProvider } from 'react-helmet-async'

// Bundle local JSX in memory and load from a temporary directory outside source.
// No application server, browser, package build hook or provider API is run.
const root = fileURLToPath(new URL('../../', import.meta.url))
const temporaryDirectory = mkdtempSync(join(tmpdir(), 'tradiepay-component-test-'))
symlinkSync(join(root, 'node_modules'), join(temporaryDirectory, 'node_modules'), 'dir')
after(() => rmSync(temporaryDirectory, { recursive: true, force: true }))

export async function loadComponent(entryPoint, name, { providerFixture } = {}) {
  const result = await build({
    absWorkingDir: root,
    entryPoints: [entryPoint],
    bundle: true,
    platform: 'node',
    format: 'esm',
    packages: 'external',
    jsx: 'automatic',
    write: false,
    logLevel: 'silent',
    plugins: providerFixture ? [{
      name: 'provider-fixture',
      setup(builder) {
        builder.onLoad({ filter: /providers\.json$/ }, () => ({ contents: JSON.stringify(providerFixture), loader: 'json' }))
      },
    }] : [],
  })
  const bundle = join(temporaryDirectory, `${name}.mjs`)
  writeFileSync(bundle, result.outputFiles[0].contents)
  return (await import(pathToFileURL(bundle).href)).default
}

export function renderComponent(Component, { path = '/', route = '*', props = {} } = {}) {
  const context = {}
  const html = renderToStaticMarkup(createElement(HelmetProvider, { context },
    createElement(MemoryRouter, { initialEntries: [path] },
      createElement(Routes, null,
        createElement(Route, { path: route, element: createElement(Component, props) })),
    ),
  ))
  // React 19 emits metadata directly; earlier Helmet versions collect context.
  const schemas = [...(context.helmet?.script.toString() || html).matchAll(/<script[^>]*>([\s\S]*?)<\/script>/g)]
    .map(match => JSON.parse(match[1]))
  const faq = schemas.find(schema => schema['@type'] === 'FAQPage')
  return { html, schemas, answers: faq?.mainEntity.map(question => question.acceptedAnswer.text).join('\n') || '' }
}
