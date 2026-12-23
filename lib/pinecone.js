// lib/pinecone.js
// Uses Groq embeddings (free) + Pinecone search

import { Pinecone } from "@pinecone-database/pinecone";

let pinecone;

function getPinecone() {
  const apiKey = process.env.PINECONE_API_KEY?.trim();
  if (!apiKey) throw new Error("PINECONE_API_KEY is not configured");
  if (!pinecone) pinecone = new Pinecone({ apiKey });
  return pinecone;
}

/**
 * Get text embedding using simple hash-based algorithm
 */
function simpleEmbedding(text) {
  const vector = new Array(768).fill(0);
  const words = text.toLowerCase().split(/\s+/);
  words.forEach((word) => {
    for (let i = 0; i < word.length; i++) {
      const idx = (word.charCodeAt(i) * (i + 1) * 31) % 768;
      vector[idx] += 1;
    }
  });
  const magnitude = Math.sqrt(vector.reduce((sum, v) => sum + v * v, 0)) || 1;
  return vector.map((v) => v / magnitude);
}

export async function getEmbedding(text) {
  return simpleEmbedding(text);
}

/**
 * Search Pinecone for top matching content chunks
 * @param {string} query - User's message
 * @param {number} topK  - Number of results to return
 * @returns {string}     - Context string to inject into prompt
 */
export async function searchKnowledgeBase(query, topK = 3) {
  const indexName = process.env.PINECONE_INDEX_NAME?.trim();
  if (!indexName) throw new Error("PINECONE_INDEX_NAME is not configured");
  const index = getPinecone().index(indexName);
  const queryEmbedding = await getEmbedding(query);

  const results = await index.query({
    vector: queryEmbedding,
    topK,
    includeMetadata: true,
  });

  if (!results.matches || results.matches.length === 0) return "";

  return results.matches
    .filter((match) => (match.score ?? 0) > 0.25)
    .map((match) => `[${match.metadata?.title ?? "HBS"}]\n${match.metadata?.content ?? ""}`)
    .filter((content) => content.trim())
    .join("\n\n---\n\n");
}