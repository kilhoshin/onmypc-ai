// Smart text chunking for optimal LLM processing
// Gemma3:4b typically handles ~2048 tokens well, so we target ~1500 tokens per chunk for safety

const MAX_CHUNK_SIZE = 1200; // characters (reduced to prevent timeouts)
const OVERLAP_SIZE = 100; // characters overlap for context preservation

// Chunk text based on strategy
function chunkText(text, strategy = 'sentence') {
  if (text.length <= MAX_CHUNK_SIZE) {
    return [text];
  }

  if (strategy === 'sentence') {
    return chunkBySentence(text);
  } else if (strategy === 'paragraph') {
    return chunkByParagraph(text);
  } else if (strategy === 'paragraph-simple') {
    return chunkByParagraphSimple(text);
  } else {
    return chunkBySize(text);
  }
}

// Chunk by sentences (best for grammar correction and translation)
function chunkBySentence(text) {
  const sentences = splitIntoSentences(text);
  const chunks = [];
  let currentChunk = '';

  for (const sentence of sentences) {
    // If adding this sentence exceeds max size, save current chunk and start new one
    if (currentChunk.length + sentence.length > MAX_CHUNK_SIZE && currentChunk.length > 0) {
      chunks.push(currentChunk.trim());
      currentChunk = '';
    }

    currentChunk += sentence + ' ';
  }

  if (currentChunk.trim().length > 0) {
    chunks.push(currentChunk.trim());
  }

  return chunks.length > 0 ? chunks : [text];
}

// Chunk by paragraphs with overlap (best for summarization and email rewriting)
function chunkByParagraph(text) {
  const paragraphs = text.split(/\n\n+/);
  const chunks = [];
  let currentChunk = '';
  let lastSentence = '';

  for (const paragraph of paragraphs) {
    const paragraphWithContext = lastSentence ? lastSentence + '\n\n' + paragraph : paragraph;

    // If adding this paragraph exceeds max size, save current chunk
    if (currentChunk.length + paragraphWithContext.length > MAX_CHUNK_SIZE && currentChunk.length > 0) {
      chunks.push(currentChunk.trim());

      // Add overlap: last sentence of previous chunk
      const sentences = splitIntoSentences(currentChunk);
      lastSentence = sentences.length > 0 ? sentences[sentences.length - 1] : '';
      currentChunk = lastSentence ? lastSentence + '\n\n' + paragraph : paragraph;
    } else {
      currentChunk += (currentChunk ? '\n\n' : '') + paragraph;
    }
  }

  if (currentChunk.trim().length > 0) {
    chunks.push(currentChunk.trim());
  }

  return chunks.length > 0 ? chunks : [text];
}

// Chunk by paragraphs without overlap (best for translation)
function chunkByParagraphSimple(text) {
  const paragraphs = text.split(/\n\n+/);
  const chunks = [];
  let currentChunk = '';

  for (const paragraph of paragraphs) {
    // If adding this paragraph exceeds max size, save current chunk
    if (currentChunk.length + paragraph.length > MAX_CHUNK_SIZE && currentChunk.length > 0) {
      chunks.push(currentChunk.trim());
      currentChunk = paragraph;
    } else {
      currentChunk += (currentChunk ? '\n\n' : '') + paragraph;
    }
  }

  if (currentChunk.trim().length > 0) {
    chunks.push(currentChunk.trim());
  }

  return chunks.length > 0 ? chunks : [text];
}

// Fallback: chunk by size at word boundaries
function chunkBySize(text) {
  const chunks = [];
  let startIndex = 0;

  while (startIndex < text.length) {
    let endIndex = startIndex + MAX_CHUNK_SIZE;

    if (endIndex >= text.length) {
      chunks.push(text.slice(startIndex).trim());
      break;
    }

    // Find the nearest word boundary
    while (endIndex > startIndex && text[endIndex] !== ' ' && text[endIndex] !== '\n') {
      endIndex--;
    }

    chunks.push(text.slice(startIndex, endIndex).trim());
    startIndex = endIndex + 1;
  }

  return chunks.length > 0 ? chunks : [text];
}

// Split text into sentences intelligently
function splitIntoSentences(text) {
  // Handle common abbreviations and edge cases
  const processed = text
    .replace(/Mr\./g, 'Mr<dot>')
    .replace(/Mrs\./g, 'Mrs<dot>')
    .replace(/Dr\./g, 'Dr<dot>')
    .replace(/Ms\./g, 'Ms<dot>')
    .replace(/Jr\./g, 'Jr<dot>')
    .replace(/Sr\./g, 'Sr<dot>')
    .replace(/vs\./g, 'vs<dot>')
    .replace(/etc\./g, 'etc<dot>')
    .replace(/i\.e\./g, 'i<dot>e<dot>')
    .replace(/e\.g\./g, 'e<dot>g<dot>');

  // Split on sentence endings
  const sentences = processed
    .split(/([.!?]+\s+)/)
    .filter(s => s.trim().length > 0)
    .reduce((acc, curr, idx, arr) => {
      if (idx % 2 === 0) {
        const sentence = curr + (arr[idx + 1] || '');
        acc.push(sentence.replace(/<dot>/g, '.'));
      }
      return acc;
    }, []);

  return sentences.length > 0 ? sentences : [text];
}

module.exports = {
  chunkText,
  splitIntoSentences
};
