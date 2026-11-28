// Prints cv/cv.html to public/docs/Maravilla_Jon_Ariel_CV.pdf with headless Chrome.
// Set CHROME_PATH if Chrome or Edge lives somewhere else.
import { execFileSync } from 'node:child_process'
import { copyFileSync, existsSync, mkdirSync, mkdtempSync, rmSync, statSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { join, resolve } from 'node:path'
import { pathToFileURL } from 'node:url'

const source = resolve('cv/cv.html')
const output = resolve('public/docs/Maravilla_Jon_Ariel_CV.pdf')

const candidates = [
    process.env.CHROME_PATH,
    'C:/Program Files/Google/Chrome/Application/chrome.exe',
    'C:/Program Files (x86)/Google/Chrome/Application/chrome.exe',
    'C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe',
    '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',
    '/usr/bin/google-chrome',
    '/usr/bin/chromium',
    '/usr/bin/chromium-browser',
].filter(Boolean)

const chrome = candidates.find((p) => existsSync(p))
if (!chrome) {
    console.error('Could not find Chrome or Edge. Set CHROME_PATH to its executable.')
    process.exit(1)
}

// Print to a temp file first, so an open PDF viewer can't silently block the write.
const dir = mkdtempSync(join(tmpdir(), 'cv-'))
const temp = join(dir, 'cv.pdf')
execFileSync(chrome, [
    '--headless=new',
    '--disable-gpu',
    '--no-pdf-header-footer',
    '--virtual-time-budget=10000', // give the web font time to load before printing
    `--print-to-pdf=${temp}`,
    pathToFileURL(source).href,
], { stdio: 'ignore' })

if (!existsSync(temp) || statSync(temp).size === 0) {
    console.error('Chrome did not produce a PDF.')
    process.exit(1)
}

mkdirSync(resolve('public/docs'), { recursive: true })
try {
    copyFileSync(temp, output)
} catch (err) {
    console.error(`Could not write ${output} (${err.code}). Close the PDF if it's open in a viewer, then run again.`)
    process.exit(1)
} finally {
    rmSync(dir, { recursive: true, force: true })
}
console.log(`Wrote ${output}`)
