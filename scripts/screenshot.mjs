// Take a screenshot of a live project for the portfolio card.
//
//   npm run screenshot -- <name> <url>
//   npm run screenshot -- todo-app https://todo-app.vercel.app
//
// → public/projects/<name>.jpg (960px wide JPEG). Needs Google Chrome; uses macOS `sips` to compress.

import { execFileSync } from 'node:child_process'
import { existsSync, mkdirSync, rmSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { join, resolve } from 'node:path'

const [name, url] = process.argv.slice(2)
if (!name || !url || !/^https?:\/\//.test(url)) {
  console.error('Usage: npm run screenshot -- <name> <url>\nExample: npm run screenshot -- todo-app https://todo-app.vercel.app')
  process.exit(1)
}
if (!/^[a-z0-9-]+$/i.test(name)) {
  console.error('Name should only use letters, numbers and dashes, e.g. "todo-app".')
  process.exit(1)
}

const chrome = [
  '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',
  '/Applications/Chromium.app/Contents/MacOS/Chromium',
].find(existsSync)
if (!chrome) {
  console.error('Google Chrome not found in /Applications.')
  process.exit(1)
}

const outDir = resolve('public/projects')
mkdirSync(outDir, { recursive: true })
const png = join(tmpdir(), `portfolio-shot-${Date.now()}.png`)
const jpg = join(outDir, `${name}.jpg`)

console.log(`📸  Capturing ${url} …`)
execFileSync(chrome, [
  '--headless=new', '--disable-gpu', '--hide-scrollbars',
  '--window-size=1280,800', '--virtual-time-budget=8000',
  `--screenshot=${png}`, url,
], { stdio: 'ignore' })

if (!existsSync(png)) {
  console.error('Screenshot failed. Is the URL reachable?')
  process.exit(1)
}

execFileSync('sips', ['-s', 'format', 'jpeg', '-s', 'formatOptions', '80', '--resampleWidth', '960', png, '--out', jpg], { stdio: 'ignore' })
rmSync(png, { force: true })

console.log(`✅  Saved public/projects/${name}.jpg`)
console.log(`\nNext: add this to src/data/projects.js →\n
  {
    title: 'My Project',
    description: 'What it does, in one sentence.',
    image: '${name}.jpg',
    demo: '${url}',
    repo: '',
    tags: ['Vue.js', 'Tailwind'],
    colors: ['#10b981', '#06b6d4'],
  },
`)
