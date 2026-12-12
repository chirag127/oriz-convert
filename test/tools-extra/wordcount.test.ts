import { describe, expect, it } from 'vitest'
import { analyze, countParagraphs, countSentences, remaining, tokenize, topKeywords } from '../../src/tools-extra/wordcount'

describe('tools-extra wordcount', () => {
  it('empty text is all zero', () => {
    const s = analyze('')
    expect(s.words).toBe(0)
    expect(s.characters).toBe(0)
    expect(s.lines).toBe(0)
    expect(s.readingMinutes).toBe(0)
    expect(s.avgWordLength).toBe(0)
  })
  it('counts words with apostrophes, hyphens and numbers', () => {
    expect(tokenize("Don't stop re-start 2026 now")).toEqual(["Don't", 'stop', 're-start', '2026', 'now'])
  })
  it('counts non-Latin words', () => {
    expect(tokenize('नमस्ते दुनिया')).toHaveLength(2)
  })
  it('characters with and without spaces', () => {
    const s = analyze('ab cd\nef')
    expect(s.characters).toBe(8)
    expect(s.charactersNoSpaces).toBe(6)
    expect(s.lines).toBe(2)
  })
  it('emoji counts as one character', () => {
    expect(analyze('a👍b').characters).toBe(3)
  })
  it('sentences', () => {
    expect(countSentences('Hello there. How are you? Fine!')).toBe(3)
    expect(countSentences('No end')).toBe(1)
    expect(countSentences('   ')).toBe(0)
    expect(countSentences('Wait... what?')).toBe(2)
  })
  it('paragraphs', () => {
    expect(countParagraphs('one\n\ntwo\n\n\nthree')).toBe(3)
    expect(countParagraphs('one\ntwo')).toBe(1)
    expect(countParagraphs('')).toBe(0)
  })
  it('reading time rounds up', () => {
    const text = Array.from({ length: 239 }, () => 'word').join(' ')
    expect(analyze(text).readingMinutes).toBe(2)
    expect(analyze('word').speakingMinutes).toBe(1)
  })
  it('unique words are case-insensitive', () => {
    expect(analyze('Go go GO stop').uniqueWords).toBe(2)
  })
  it('keywords skip stop words and sort by count then alpha', () => {
    const k = topKeywords('the cat and the dog and the cat saw a bird bird', 3)
    expect(k).toEqual([
      { word: 'bird', count: 2 },
      { word: 'cat', count: 2 },
      { word: 'dog', count: 1 },
    ])
  })
  it('remaining characters', () => {
    expect(remaining('hello', 10)).toBe(5)
    expect(remaining('hello', 3)).toBe(-2)
  })
})
