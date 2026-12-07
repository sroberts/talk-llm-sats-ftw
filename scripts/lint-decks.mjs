#!/usr/bin/env node
// Checks that neither presentation is broken:
//   - slides.md (Slidev): every local image it references exists.
//   - claude-deck/ (Claude Slides snapshot): deck.json is valid, every slide in
//     the order exists and is well formed, and every image it uses is present.
// Usage: node scripts/lint-decks.mjs [repo-root]
import { existsSync, readFileSync, readdirSync } from 'node:fs'
import { join, resolve } from 'node:path'

const root = resolve(process.argv[2] ?? '.')
const errors = []
const notes = []
const fail = (where, msg) => errors.push(`${where}: ${msg}`)

const isRemote = (p) => /^(https?:)?\/\//.test(p) || p.startsWith('data:')

// ---------- slides.md ----------
function lintSlidev() {
  const file = join(root, 'slides.md')
  if (!existsSync(file)) return fail('slides.md', 'missing')
  const lines = readFileSync(file, 'utf8').split('\n')
  if (lines[0] !== '---') fail('slides.md:1', 'must start with a --- headmatter block')

  const refs = []
  lines.forEach((line, i) => {
    const at = `slides.md:${i + 1}`
    const fm = line.match(/^image:\s*(\S+)/)
    if (fm) refs.push([at, fm[1]])
    for (const m of line.matchAll(/!\[[^\]]*\]\(([^)\s]+)/g)) refs.push([at, m[1]])
    for (const m of line.matchAll(/<img\b[^>]*>/g)) {
      const src = m[0].match(/\bsrc="([^"]+)"/)
      if (!src) fail(at, '<img> without src')
      else refs.push([at, src[1]])
      if (!/\balt="/.test(m[0])) fail(at, '<img> without alt text')
    }
  })

  for (const [at, ref] of refs) {
    if (isRemote(ref)) continue
    const rel = ref.replace(/^\.?\//, '')
    const inPublic = join(root, 'public', rel)
    if (!existsSync(join(root, rel)) && !existsSync(inPublic)) fail(at, `image not found: ${ref}`)
  }
  notes.push(`slides.md: ${refs.length} image references checked`)
}

// ---------- claude-deck/ ----------
function lintClaudeDeck() {
  const dir = join(root, 'claude-deck')
  if (!existsSync(dir)) return fail('claude-deck', 'missing')

  let deck
  try {
    deck = JSON.parse(readFileSync(join(dir, 'deck.json'), 'utf8'))
  } catch (e) {
    return fail('claude-deck/deck.json', `not valid JSON (${e.message})`)
  }
  const order = deck.order
  if (!Array.isArray(order) || order.length === 0) return fail('claude-deck/deck.json', '"order" must be a non-empty list')

  const seen = new Set()
  for (const id of order) {
    if (seen.has(id)) fail('claude-deck/deck.json', `slide "${id}" appears twice in order`)
    seen.add(id)
  }
  if (deck.cover && !seen.has(deck.cover)) fail('claude-deck/deck.json', `cover "${deck.cover}" is not in order`)
  for (const [key, s] of Object.entries(deck.sections ?? {})) {
    if (!seen.has(s.start)) fail('claude-deck/deck.json', `section ${key} starts at "${s.start}", which is not in order`)
  }
  if (!existsSync(join(dir, 'deck.css'))) fail('claude-deck', 'deck.css missing')

  const assets = new Set(
    existsSync(join(dir, 'assets')) ? readdirSync(join(dir, 'assets')).map((f) => f.replace(/\.[^.]+$/, '')) : [],
  )
  const slideFiles = readdirSync(join(dir, 'slides')).filter((f) => f.endsWith('.html'))
  const unused = slideFiles.map((f) => f.slice(0, -5)).filter((id) => !seen.has(id))

  for (const id of order) {
    const at = `claude-deck/slides/${id}.html`
    const path = join(dir, 'slides', `${id}.html`)
    if (!existsSync(path)) {
      fail(at, 'in deck.json order but the file is missing')
      continue
    }
    lintSlideHtml(at, readFileSync(path, 'utf8'), id, assets)
  }
  // Cut slides are kept for reference; still check they're well formed.
  for (const id of unused) {
    lintSlideHtml(`claude-deck/slides/${id}.html`, readFileSync(join(dir, 'slides', `${id}.html`), 'utf8'), id, assets)
  }
  notes.push(`claude-deck: ${order.length} slides in order, ${unused.length} kept but unused, ${assets.size} assets`)
}

function lintSlideHtml(at, html, id, assets) {
  const sections = [...html.matchAll(/<section\b[^>]*>/g)]
  if (sections.length !== 1) return fail(at, `expected exactly one <section>, found ${sections.length}`)
  const sid = sections[0][0].match(/\bid="([^"]+)"/)
  if (!sid || sid[1] !== id) fail(at, `<section id> should be "${id}", found "${sid?.[1] ?? 'none'}"`)

  for (const tag of ['section', 'div', 'table', 'tr', 'p', 'aside', 'span', 'svg']) {
    const open = (html.match(new RegExp(`<${tag}\\b`, 'g')) ?? []).length
    const close = (html.match(new RegExp(`</${tag}>`, 'g')) ?? []).length
    if (open !== close) fail(at, `<${tag}> opened ${open} times but closed ${close} times`)
  }
  if ((html.match(/<aside\b/g) ?? []).length > 1) fail(at, 'more than one <aside> (speaker notes)')

  for (const m of html.matchAll(/<img\b[^>]*>/g)) {
    if (!/\balt="[^"]+"/.test(m[0])) fail(at, '<img> without alt text')
  }
  for (const m of html.matchAll(/\/_blob\/([0-9a-f]+)/g)) {
    if (!assets.has(m[1])) fail(at, `image /_blob/${m[1]} has no file in claude-deck/assets/`)
  }
}

lintSlidev()
lintClaudeDeck()
for (const n of notes) console.log(n)
if (errors.length) {
  console.error(`\n${errors.length} problem(s):`)
  for (const e of errors) console.error(`  ${e}`)
  process.exit(1)
}
console.log('\nBoth decks look good.')
