// src/config/embedder.ts

import OpenAI from 'openai'
import dotenv from 'dotenv'
dotenv.config()

const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY!,
})

export const embedder = {
  embed: async (text: string) => {
    const response = await openai.embeddings.create({
      model: 'text-embedding-3-small', // or 'text-embedding-ada-002'
      input: text,
    })
    return response.data[0].embedding
  },
}
