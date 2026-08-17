export type SavedProgress = {
  bestScore: number
  highestLevelReached: number
  gamesPlayed: number
}

const STORAGE_KEY = "cluewright-progress-v1"

const DEFAULT_PROGRESS: SavedProgress = {
  bestScore: 0,
  highestLevelReached: 0,
  gamesPlayed: 0,
}

export function loadProgress(): SavedProgress {
  if (typeof window === "undefined") return DEFAULT_PROGRESS
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY)
    if (!raw) return DEFAULT_PROGRESS
    const parsed = JSON.parse(raw)
    return { ...DEFAULT_PROGRESS, ...parsed }
  } catch {
    return DEFAULT_PROGRESS
  }
}

export function saveProgress(update: Partial<SavedProgress>) {
  if (typeof window === "undefined") return
  try {
    const current = loadProgress()
    const next = { ...current, ...update }
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(next))
  } catch {
    // ignore write errors (e.g. storage disabled)
  }
}
