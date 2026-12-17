// Prints cv/cv.html to public/docs/Maravilla_Jon_Ariel_CV.pdf with headless Chrome.
// Set CHROME_PATH if Chrome or Edge lives somewhere else.
import { execFileSync } from 'node:child_process'
import { existsSync, mkdirSync, mkdtempSync, readFileSync, rmSync, statSync, writeFileSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { join, resolve } from 'node:path'
import { pathToFileURL } from 'node:url'
import { deflateSync, inflateSync } from 'node:zlib'
import { PDFDocument, PDFName, PDFRawStream } from 'pdf-lib'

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
    '--virtual-time-budget=10000', // give the fonts time to load before printing
    `--print-to-pdf=${temp}`,
    pathToFileURL(source).href,
], { stdio: 'ignore' })

if (!existsSync(temp) || statSync(temp).size === 0) {
    console.error('Chrome did not produce a PDF.')
    process.exit(1)
}

// Chrome leaves most of the PDF uncompressed; repacking it cuts the size by about 40%.
const pdf = await PDFDocument.load(readFileSync(temp), { updateMetadata: false })
for (const [, object] of pdf.context.enumerateIndirectObjects()) {
    if (!(object instanceof PDFRawStream)) continue
    if (object.dict.get(PDFName.of('Filter')) !== PDFName.of('FlateDecode')) continue
    const packed = deflateSync(inflateSync(object.contents), { level: 9, memLevel: 9 })
    if (packed.length < object.contents.length) object.contents = packed
}
const bytes = await pdf.save({ useObjectStreams: true })

mkdirSync(resolve('public/docs'), { recursive: true })
try {
    writeFileSync(output, bytes)
} catch (err) {
    console.error(`Could not write ${output} (${err.code}). Close the PDF if it's open in a viewer, then run again.`)
    process.exit(1)
} finally {
    rmSync(dir, { recursive: true, force: true })
}
console.log(`Wrote ${output} (${(bytes.length / 1000).toFixed(1)} kB)`)
