/** Text statistics. Pure functions, no DOM. */

export interface TextStats {
  words: number
  characters: number
  charactersNoSpaces: number
  sentences: number
  paragraphs: number
  lines: number
  uniqueWords: number
  /** Whole minutes rounded up, 0 when the text is empty. */
  readingMinutes: number
  speakingMinutes: number
  avgWordLength: number
}

export interface Keyword {
  word: string
  count: number
}

export const READING_WPM = 238
export const SPEAKING_WPM = 150

const WORD_RE = /[\p{L}\p{N}\p{M}]+(?:['’\-][\p{L}\p{N}\p{M}]+)*/gu

export function tokenize(text: string): string[] {
  return text.match(WORD_RE) ?? []
}

const segmenter = typeof Intl !== 'undefined' && 'Segmenter' in Intl ? new Intl.Segmenter('en', { granularity: 'grapheme' }) : null

/** Count user-perceived characters, so an emoji counts as one. */
export function countGraphemes(text: string): number {
  if (segmenter) {
    let n = 0
    for (const _ of segmenter.segment(text)) n++
    return n
  }
  return Array.from(text).length
}

export function countSentences(text: string): number {
  const t = text.trim()
  if (!t) return 0
  const parts = t.split(/[.!?…]+(?:["')\]]+)?(?:\s+|$)/u).filter((s) => /[\p{L}\p{N}]/u.test(s))
  return parts.length
}

export function countParagraphs(text: string): number {
  return text.split(/\n\s*\n/).filter((p) => p.trim().length > 0).length
}

export function analyze(text: string): TextStats {
  const tokens = tokenize(text)
  const words = tokens.length
  const lower = tokens.map((w) => w.toLowerCase())
  const noSpaces = text.replace(/\s/gu, '')
  const letters = tokens.reduce((n, w) => n + countGraphemes(w), 0)
  return {
    words,
    characters: countGraphemes(text),
    charactersNoSpaces: countGraphemes(noSpaces),
    sentences: countSentences(text),
    paragraphs: countParagraphs(text),
    lines: text === '' ? 0 : text.split(/\r\n|\r|\n/).length,
    uniqueWords: new Set(lower).size,
    readingMinutes: words === 0 ? 0 : Math.ceil(words / READING_WPM),
    speakingMinutes: words === 0 ? 0 : Math.ceil(words / SPEAKING_WPM),
    avgWordLength: words === 0 ? 0 : Math.round((letters / words) * 10) / 10,
  }
}

const STOP = new Set(
  'a an and are as at be but by for from has have he her his i in is it its of on or she that the their they this to was we were will with you your'.split(
    ' '
  )
)

/** Most frequent words, ignoring common stop words and one-letter words. */
export function topKeywords(text: string, limit = 10): Keyword[] {
  const counts = new Map<string, number>()
  for (const w of tokenize(text)) {
    const k = w.toLowerCase()
    if (k.length < 2 || STOP.has(k)) continue
    counts.set(k, (counts.get(k) ?? 0) + 1)
  }
  return [...counts.entries()]
    .sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0]))
    .slice(0, limit)
    .map(([word, count]) => ({ word, count }))
}

/** Characters left before a limit (negative when over). */
export function remaining(text: string, limit: number): number {
  return limit - countGraphemes(text)
}
