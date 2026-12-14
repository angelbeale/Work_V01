// Processes the drop folder.
//
//   inbox/<project-slug>/photo.jpg   ->  public/projects/<project-slug>/photo.webp
//
// Images are resized to at most MAX px on the long edge and saved as WebP
// (transparency is kept). Videos (.mp4, .webm, .mov) are copied as-is.
// Processed originals move to inbox/_done/<project-slug>/, so nothing is
// processed twice. Run with:  npm run images

import { readdir, mkdir, rename, copyFile, stat } from 'node:fs/promises'
import { join, parse } from 'node:path'
import sharp from 'sharp'

const INBOX = 'inbox'
const DONE = join(INBOX, '_done')
const OUT = join('public', 'projects')
const MAX = 2400
const IMAGE = /\.(jpe?g|png|webp|tiff?|gif|avif|heic)$/i
const VIDEO = /\.(mp4|webm|mov)$/i
const slugify = (s) => s.toLowerCase().trim().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '')

const folders = (await readdir(INBOX, { withFileTypes: true }))
  .filter((d) => d.isDirectory() && !d.name.startsWith('_'))

let count = 0
for (const folder of folders) {
  const slug = slugify(folder.name)
  const files = (await readdir(join(INBOX, folder.name))).filter((f) => IMAGE.test(f) || VIDEO.test(f))
  if (!files.length) continue

  await mkdir(join(OUT, slug), { recursive: true })
  await mkdir(join(DONE, folder.name), { recursive: true })
  console.log(`\n${slug}`)

  for (const file of files) {
    const src = join(INBOX, folder.name, file)
    const name = slugify(parse(file).name)
    let out
    if (IMAGE.test(file)) {
      out = `${name}.webp`
      await sharp(src, { animated: /\.gif$/i.test(file) })
        .rotate() // respect camera orientation
        .resize({ width: MAX, height: MAX, fit: 'inside', withoutEnlargement: true })
        .webp({ quality: 82 })
        .toFile(join(OUT, slug, out))
    } else {
      out = `${name}${parse(file).ext.toLowerCase()}`
      await copyFile(src, join(OUT, slug, out))
      const mb = (await stat(src)).size / 1e6
      if (mb > 90) console.warn(`  ! ${file} is ${mb.toFixed(0)} MB: GitHub rejects files over 100 MB. Compress it or host it on Vimeo/YouTube.`)
    }
    await rename(src, join(DONE, folder.name, file))
    console.log(`  /projects/${slug}/${out}`)
    count++
  }
}

console.log(count ? `\n${count} file(s) added. Paths above go in src/projects.js.` : 'Nothing to process. Put files in inbox/<project-name>/.')
