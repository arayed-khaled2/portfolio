// Converts the PNG/JPEG screenshots dropped in public/projects/** to WebP
// (max 1600px wide, quality 80), deletes the originals, then writes
// src/data/images.json with the size of every WebP found there.
// Case study pages only show images listed in that manifest, with their real
// width/height, so a missing screenshot never shows up as a broken image.
// Runs automatically before `npm run dev` and `npm run build`.
import { readdir, readFile, unlink, writeFile } from 'node:fs/promises'
import { existsSync } from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import sharp from 'sharp'

const MAX_WIDTH = 1600
const QUALITY = 80
const SOURCE = /\.(png|jpe?g)$/i

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..')
const publicDir = path.join(root, 'public')
const projectsDir = path.join(publicDir, 'projects')
const manifestPath = path.join(root, 'src', 'data', 'images.json')

async function walk(dir) {
  if (!existsSync(dir)) return []
  const entries = await readdir(dir, { withFileTypes: true })
  const nested = await Promise.all(entries.map(e => {
    const full = path.join(dir, e.name)
    return e.isDirectory() ? walk(full) : [full]
  }))
  return nested.flat()
}

for (const file of (await walk(projectsDir)).filter(f => SOURCE.test(f))) {
  const out = file.replace(SOURCE, '.webp')
  await sharp(file)
    .resize({ width: MAX_WIDTH, withoutEnlargement: true })
    .webp({ quality: QUALITY })
    .toFile(out)
  await unlink(file)
  console.log(`images: ${path.relative(root, file)} -> ${path.relative(root, out)}`)
}

const manifest = {}
for (const file of (await walk(projectsDir)).filter(f => f.endsWith('.webp')).sort()) {
  const { width, height } = await sharp(file).metadata()
  manifest[path.relative(publicDir, file).split(path.sep).join('/')] = { width, height }
}

const json = JSON.stringify(manifest, null, 2) + '\n'
const previous = existsSync(manifestPath) ? await readFile(manifestPath, 'utf8') : ''
if (json !== previous) {
  await writeFile(manifestPath, json)
  console.log(`images: manifest updated (${Object.keys(manifest).length} image(s))`)
}
