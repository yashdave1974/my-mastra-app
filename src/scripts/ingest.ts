import { MDocument } from "@mastra/rag"
import fs from "fs"
import path from "path"

const inputDir = "./parsed"
export const docs = []

const files = fs.readdirSync(inputDir).filter(f => f.endsWith(".txt"))

for (const file of files) {
  const year = file.replace(".txt", "")
  const text = fs.readFileSync(path.join(inputDir, file), "utf-8")

  const doc = new MDocument({
    id: `berkshire-${year}`,
    content: text,
    metadata: {
      source: `Berkshire Hathaway Shareholder Letter ${year}`,
      year: year,
    },
  })

  const chunks = await doc.chunk({
    strategy: "markdown",
    headers: [
      ["#", "title"],
      ["##", "section"],
    ],
    extract: {
      summary: true,
      keywords: true,
    },
  })

  docs.push(...chunks)
}
