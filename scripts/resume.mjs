// Build resume PDFs from resume/resume.html
//
//   npm run resume -- --phone "01X-XXXXXXX"     → resume with phone number
//   npm run resume                              → resume without phone number
//   npm run resume -- --designs                 → preview all designs (A–E) in resume/
//
// Output:
//   resume/Nurhuda-Zubir-Resume.pdf   the resume (gitignored; send this to employers)
//   public/resume.pdf                 same file, downloaded from the website's Resume button
//
// The phone number is passed in at build time only, so it is never stored in the source code.

import { execFileSync } from 'node:child_process'
import { copyFileSync, existsSync } from 'node:fs'
import { resolve } from 'node:path'
import { pathToFileURL } from 'node:url'

const args = process.argv.slice(2)
const argValue = (name) => { const i = args.indexOf(name); return i >= 0 ? args[i + 1] : '' }
const phone = argValue('--phone')
// Design: a = classic, b = margin labels, c = sidebar, d = centered, e = grey band (default)
const theme = argValue('--theme') || 'e'

const chrome = [
  '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',
  '/Applications/Chromium.app/Contents/MacOS/Chromium',
].find(existsSync)
if (!chrome) {
  console.error('Google Chrome not found in /Applications.')
  process.exit(1)
}

const src = pathToFileURL(resolve('resume/resume.html')).href

function build(query, out) {
  execFileSync(chrome, [
    '--headless=new', '--disable-gpu', '--no-pdf-header-footer',
    '--virtual-time-budget=6000', // let the QR library load
    `--print-to-pdf=${resolve(out)}`, `${src}${query}`,
  ], { stdio: 'ignore' })
  console.log(`✅  ${out}`)
}

// Preview every design side by side:  npm run resume -- --designs
if (args.includes('--designs')) {
  const names = { a: 'Classic', b: 'Margin-Labels', c: 'Sidebar', d: 'Centered', e: 'Grey-Band' }
  for (const [t, name] of Object.entries(names)) build(`?public&theme=${t}`, `resume/Design-${t.toUpperCase()}-${name}.pdf`)
  process.exit(0)
}

// One resume, used for both employers and the website (phone included when --phone is given).
const phoneQuery = phone ? `&phone=${encodeURIComponent(phone)}` : ''
build(`?theme=${theme}${phoneQuery}`, 'resume/Nurhuda-Zubir-Resume.pdf')
copyFileSync(resolve('resume/Nurhuda-Zubir-Resume.pdf'), resolve('public/resume.pdf'))
console.log('✅  public/resume.pdf (website download)')
if (!phone) console.log('ℹ️   Add  -- --phone "01X-XXXXXXX"  to include your phone number.')
