export interface SearchEntry {
  title: string
  tags: string[]
}

/** True when every word of the query appears in the entry's title or tags. */
export function matchesEntry(entry: SearchEntry, query: string): boolean {
  const terms = query.trim().toLowerCase().split(/\s+/).filter(Boolean)
  if (terms.length === 0) return false

  const haystack = `${entry.title} ${entry.tags.join(' ')}`.toLowerCase()
  return terms.every(term => haystack.includes(term))
}
