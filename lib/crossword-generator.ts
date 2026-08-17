// Deterministic generation of interlocking crossword layouts, shared letter
// banks, and flavor stats from a plain word list. No coordinates are
// hand-authored — everything below is derived at runtime from lib/puzzles.ts.

export interface GridCell {
  row: number
  col: number
  letter: string
  /** Every word placement that occupies this cell, with the letter's position within that word. */
  occurrences: { placementIndex: number; indexInWord: number }[]
}

export interface WordPlacement {
  word: string
  row: number
  col: number
  horizontal: boolean
  cells: { row: number; col: number }[]
}

export interface CrosswordLayout {
  width: number
  height: number
  placements: WordPlacement[]
  /** Keyed by "row,col" */
  cellMap: Map<string, GridCell>
}

function cellKey(row: number, col: number) {
  return `${row},${col}`
}

/** Small seeded PRNG (mulberry32) so layouts/banks/stats are stable per level id. */
function mulberry32(seed: number) {
  let a = seed
  return () => {
    a |= 0
    a = (a + 0x6d2b79f5) | 0
    let t = Math.imul(a ^ (a >>> 15), 1 | a)
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296
  }
}

/**
 * Places the longest word first, then greedily crosses each remaining word
 * (longest-first) through a shared letter with an already-placed word. Falls
 * back to a disconnected row placement if no valid crossing exists.
 */
export function generateLayout(words: string[]): CrosswordLayout {
  const sorted = [...words].sort((a, b) => b.length - a.length)
  const grid = new Map<string, string>()
  const placements: WordPlacement[] = []

  function canPlace(word: string, row: number, col: number, horizontal: boolean) {
    let intersects = false
    for (let i = 0; i < word.length; i++) {
      const r = horizontal ? row : row + i
      const c = horizontal ? col + i : col
      const existing = grid.get(cellKey(r, c))
      if (existing) {
        if (existing !== word[i]) return false
        intersects = true
      }
    }
    return intersects
  }

  function place(word: string, row: number, col: number, horizontal: boolean) {
    const cells: { row: number; col: number }[] = []
    for (let i = 0; i < word.length; i++) {
      const r = horizontal ? row : row + i
      const c = horizontal ? col + i : col
      grid.set(cellKey(r, c), word[i])
      cells.push({ row: r, col: c })
    }
    placements.push({ word, row, col, horizontal, cells })
  }

  place(sorted[0], 0, 0, true)

  let fallbackRow = 2
  for (let w = 1; w < sorted.length; w++) {
    const word = sorted[w]
    let placed = false

    outer: for (let i = 0; i < word.length; i++) {
      for (const [key, letter] of grid) {
        if (letter !== word[i]) continue
        const [r, c] = key.split(",").map(Number)
        for (const horizontal of [false, true]) {
          const row = horizontal ? r : r - i
          const col = horizontal ? c - i : c
          if (canPlace(word, row, col, horizontal)) {
            place(word, row, col, horizontal)
            placed = true
            break outer
          }
        }
      }
    }

    if (!placed) {
      place(word, fallbackRow, 0, true)
      fallbackRow += 2
    }
  }

  let minRow = Number.POSITIVE_INFINITY
  let minCol = Number.POSITIVE_INFINITY
  let maxRow = Number.NEGATIVE_INFINITY
  let maxCol = Number.NEGATIVE_INFINITY
  for (const p of placements) {
    for (const cell of p.cells) {
      minRow = Math.min(minRow, cell.row)
      minCol = Math.min(minCol, cell.col)
      maxRow = Math.max(maxRow, cell.row)
      maxCol = Math.max(maxCol, cell.col)
    }
  }

  const normalized = placements.map((p) => ({
    ...p,
    row: p.row - minRow,
    col: p.col - minCol,
    cells: p.cells.map((c) => ({ row: c.row - minRow, col: c.col - minCol })),
  }))

  const cellMap = new Map<string, GridCell>()
  normalized.forEach((p, placementIndex) => {
    p.cells.forEach((cell, indexInWord) => {
      const key = cellKey(cell.row, cell.col)
      const existing = cellMap.get(key)
      if (existing) {
        existing.occurrences.push({ placementIndex, indexInWord })
      } else {
        cellMap.set(key, {
          row: cell.row,
          col: cell.col,
          letter: p.word[indexInWord],
          occurrences: [{ placementIndex, indexInWord }],
        })
      }
    })
  })

  return {
    width: maxCol - minCol + 1,
    height: maxRow - minRow + 1,
    placements: normalized,
    cellMap,
  }
}

export interface LetterTile {
  id: string
  letter: string
}

/**
 * Per letter, take the max count needed by any single word (not the sum) so
 * the bank always has enough tiles to spell any one remaining word, then
 * deterministically shuffle the tile order using the level id as a seed.
 */
export function computeLetterBank(words: string[], seed: number): LetterTile[] {
  const maxCounts = new Map<string, number>()
  for (const word of words) {
    const counts = new Map<string, number>()
    for (const letter of word) {
      counts.set(letter, (counts.get(letter) ?? 0) + 1)
    }
    for (const [letter, count] of counts) {
      maxCounts.set(letter, Math.max(maxCounts.get(letter) ?? 0, count))
    }
  }

  const tiles: LetterTile[] = []
  let idx = 0
  for (const [letter, count] of maxCounts) {
    for (let i = 0; i < count; i++) {
      tiles.push({ id: `${letter}-${idx++}`, letter })
    }
  }

  const rand = mulberry32(seed * 9301 + 49297)
  for (let i = tiles.length - 1; i > 0; i--) {
    const j = Math.floor(rand() * (i + 1))
    ;[tiles[i], tiles[j]] = [tiles[j], tiles[i]]
  }
  return tiles
}

/** Deterministic pseudo-random "Solved by X% players" flavor stat, trending down as levels get harder. */
export function solvedByPercent(levelId: number, totalLevels: number): number {
  const rand = mulberry32(levelId * 7919 + 1013)
  const base = 90 - (levelId / totalLevels) * 55
  const jitter = (rand() - 0.5) * 10
  return Math.min(96, Math.max(28, base + jitter))
}
