import fs from 'fs'
import path from 'path'
import pdf from 'pdf-parse'

const pdfDir = './data'
const outputDir = './parsed'

fs.mkdirSync(outputDir, { recursive: true })

async function parsePDFs() {
  const files = fs.readdirSync(pdfDir).filter(f => f.endsWith('.pdf'))

  for (const file of files) {
    const buffer = fs.readFileSync(path.join(pdfDir, file))
    const data = await pdf(buffer)

    const outputPath = path.join(outputDir, file.replace('.pdf', '.txt'))
    fs.writeFileSync(outputPath, data.text)
    console.log(`Parsed: ${file}`)
  }
}

parsePDFs()
