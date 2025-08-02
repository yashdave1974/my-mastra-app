import { pipeline } from 'mastra'                         
import { vectorStorage } from '../config/vector'          
import { docs } from './ingest'                          

export const embedder = {
  embed: async (text: string) => {
    return [0, 1, 2]
  },
}

const { etl } = pipeline({
  embedder,
  vectorStore: vectorStorage,
})

async function runETL() {
  try {
    await etl.ingest(docs, { namespace: 'berkshire_letters' })
    console.log('ETL completed successfully.')
  } catch (err) {
    console.error('ETL failed:', err)
  }
}

runETL()
