"use client"

import { useCallback, useEffect, useMemo, useState } from "react"
import {
  HINTS_PER_GAME,
  HINT_PENALTY,
  LEVELS,
  MIN_WORD_SCORE,
  POINTS_PER_WORD,
  STARTING_LIVES,
  TOTAL_LEVELS,
  WRONG_ATTEMPT_PENALTY,
  type CrosswordLevel,
} from "@/lib/puzzles"
import { computeLetterBank, generateLayout, solvedByPercent, type CrosswordLayout, type LetterTile } from "@/lib/crossword-generator"
import { loadProgress, saveProgress } from "@/lib/game-storage"

export type GamePhase = "intro" | "playing" | "level-complete" | "game-over" | "finished"

type FeedbackState = "idle" | "wrong" | "correct"

export type CellDisplayState = "empty" | "hint" | "solved"

export interface DisplayCell {
  row: number
  col: number
  letter: string
  state: CellDisplayState
}

function computeWordScore(hintsUsed: number, wrongStreak: number) {
  const penalty = hintsUsed * HINT_PENALTY + wrongStreak * WRONG_ATTEMPT_PENALTY
  return Math.max(POINTS_PER_WORD - penalty, MIN_WORD_SCORE)
}

export function useCrosswordGame() {
  const [phase, setPhase] = useState<GamePhase>("intro")
  const [levelIndex, setLevelIndex] = useState(0)
  const [lives, setLives] = useState(STARTING_LIVES)
  const [score, setScore] = useState(0)
  const [hintsLeft, setHintsLeft] = useState(HINTS_PER_GAME)
  const [bank, setBank] = useState<LetterTile[]>(() => computeLetterBank(LEVELS[0].words, LEVELS[0].id))
  const [tappedIds, setTappedIds] = useState<string[]>([])
  const [solvedWords, setSolvedWords] = useState<Set<string>>(new Set())
  const [revealedLetters, setRevealedLetters] = useState<Map<string, Set<number>>>(new Map())
  const [hintsPerWord, setHintsPerWord] = useState<Map<string, number>>(new Map())
  const [wrongStreak, setWrongStreak] = useState(0)
  const [feedback, setFeedback] = useState<FeedbackState>("idle")
  const [lastWordPoints, setLastWordPoints] = useState(0)
  const [levelsCompleted, setLevelsCompleted] = useState(0)
  const [totalHintsUsed, setTotalHintsUsed] = useState(0)
  const [totalWrongAttempts, setTotalWrongAttempts] = useState(0)
  const [bestScore, setBestScore] = useState(0)

  // Read localStorage after mount only, so server and client render the same
  // initial markup and hydration never mismatches on the saved best score.
  useEffect(() => {
    setBestScore(loadProgress().bestScore)
  }, [])

  const level: CrosswordLevel = LEVELS[levelIndex]

  const layout: CrosswordLayout = useMemo(() => generateLayout(level.words), [level])
  const solvedByPct = useMemo(() => solvedByPercent(level.id, TOTAL_LEVELS), [level])

  const displayRows: (DisplayCell | null)[][] = useMemo(() => {
    const rows: (DisplayCell | null)[][] = Array.from({ length: layout.height }, () => Array(layout.width).fill(null))
    for (const cell of layout.cellMap.values()) {
      let state: CellDisplayState = "empty"
      for (const occ of cell.occurrences) {
        const placement = layout.placements[occ.placementIndex]
        const solved = solvedWords.has(placement.word)
        const hinted = revealedLetters.get(placement.word)?.has(occ.indexInWord) ?? false
        if (solved) {
          state = "solved"
        } else if (hinted && state !== "solved") {
          state = "hint"
        }
      }
      rows[cell.row][cell.col] = { row: cell.row, col: cell.col, letter: cell.letter, state }
    }
    return rows
  }, [layout, solvedWords, revealedLetters])

  const spelledWord = useMemo(
    () => tappedIds.map((id) => bank.find((t) => t.id === id)?.letter ?? "").join(""),
    [tappedIds, bank],
  )

  const remainingWords = useMemo(() => level.words.filter((w) => !solvedWords.has(w)), [level, solvedWords])

  const resetLevelState = useCallback((lvl: CrosswordLevel) => {
    setBank(computeLetterBank(lvl.words, lvl.id))
    setTappedIds([])
    setSolvedWords(new Set())
    setRevealedLetters(new Map())
    setHintsPerWord(new Map())
    setWrongStreak(0)
    setFeedback("idle")
  }, [])

  const startGame = useCallback(() => {
    setLevelIndex(0)
    setLives(STARTING_LIVES)
    setScore(0)
    setHintsLeft(HINTS_PER_GAME)
    setLevelsCompleted(0)
    setTotalHintsUsed(0)
    setTotalWrongAttempts(0)
    resetLevelState(LEVELS[0])
    setPhase("playing")
  }, [resetLevelState])

  const advanceOrFinish = useCallback(() => {
    if (levelIndex + 1 >= TOTAL_LEVELS) {
      setPhase("finished")
      const progress = loadProgress()
      saveProgress({ gamesPlayed: progress.gamesPlayed + 1 })
    } else {
      setPhase("level-complete")
    }
  }, [levelIndex])

  const solveWord = useCallback(
    (word: string, hintsUsedOverride?: number) => {
      const hintsUsed = hintsUsedOverride ?? hintsPerWord.get(word) ?? 0
      const earned = computeWordScore(hintsUsed, wrongStreak)
      const nextSolved = new Set(solvedWords)
      nextSolved.add(word)

      setSolvedWords(nextSolved)
      setScore((s) => {
        const next = s + earned
        setBestScore((best) => {
          const newBest = Math.max(best, next)
          saveProgress({ bestScore: newBest, highestLevelReached: levelIndex + 1 })
          return newBest
        })
        return next
      })
      setLastWordPoints(earned)
      setWrongStreak(0)
      setHintsPerWord((prev) => {
        const next = new Map(prev)
        next.delete(word)
        return next
      })
      setTappedIds([])
      setFeedback("correct")

      if (nextSolved.size === level.words.length) {
        setLevelsCompleted((c) => c + 1)
        advanceOrFinish()
      }
    },
    [advanceOrFinish, hintsPerWord, level, levelIndex, solvedWords, wrongStreak],
  )

  const tapTile = useCallback(
    (id: string) => {
      if (tappedIds.includes(id)) return
      setFeedback("idle")
      setTappedIds((prev) => [...prev, id])
    },
    [tappedIds],
  )

  const backspace = useCallback(() => {
    setTappedIds((prev) => prev.slice(0, -1))
    setFeedback("idle")
  }, [])

  const clearInput = useCallback(() => {
    setTappedIds([])
    setFeedback("idle")
  }, [])

  const shuffleBank = useCallback(() => {
    setBank((prev) => {
      const next = [...prev]
      for (let i = next.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1))
        ;[next[i], next[j]] = [next[j], next[i]]
      }
      return next
    })
  }, [])

  const checkInput = useCallback(() => {
    if (tappedIds.length === 0) return
    if (remainingWords.includes(spelledWord)) {
      solveWord(spelledWord)
    } else {
      setFeedback("wrong")
      setWrongStreak((w) => w + 1)
      setTotalWrongAttempts((t) => t + 1)
      setTappedIds([])
      setLives((l) => {
        const next = l - 1
        if (next <= 0) setPhase("game-over")
        return Math.max(next, 0)
      })
    }
  }, [remainingWords, solveWord, spelledWord, tappedIds])

  const useHint = useCallback(() => {
    if (hintsLeft <= 0) return
    const candidates = remainingWords.filter((w) => (revealedLetters.get(w)?.size ?? 0) < w.length)
    if (candidates.length === 0) return

    const word = candidates[Math.floor(Math.random() * candidates.length)]
    const revealedSet = revealedLetters.get(word) ?? new Set<number>()
    const unrevealedIndices = word
      .split("")
      .map((_, i) => i)
      .filter((i) => !revealedSet.has(i))
    const index = unrevealedIndices[Math.floor(Math.random() * unrevealedIndices.length)]
    const nextRevealedSet = new Set(revealedSet)
    nextRevealedSet.add(index)
    const hintsUsedForWord = (hintsPerWord.get(word) ?? 0) + 1

    setHintsLeft((h) => h - 1)
    setTotalHintsUsed((t) => t + 1)
    setHintsPerWord((prev) => {
      const next = new Map(prev)
      next.set(word, hintsUsedForWord)
      return next
    })

    if (nextRevealedSet.size === word.length) {
      setRevealedLetters((prev) => {
        const next = new Map(prev)
        next.delete(word)
        return next
      })
      solveWord(word, hintsUsedForWord)
    } else {
      setRevealedLetters((prev) => {
        const next = new Map(prev)
        next.set(word, nextRevealedSet)
        return next
      })
    }
  }, [hintsLeft, hintsPerWord, remainingWords, revealedLetters, solveWord])

  const goToNextLevel = useCallback(() => {
    const next = levelIndex + 1
    setLevelIndex(next)
    resetLevelState(LEVELS[next])
    setPhase("playing")
  }, [levelIndex, resetLevelState])

  const restartGame = useCallback(() => {
    startGame()
  }, [startGame])

  return {
    phase,
    levelIndex,
    totalLevels: TOTAL_LEVELS,
    level,
    layout,
    displayRows,
    bank,
    tappedIds,
    spelledWord,
    solvedWords,
    remainingWords,
    solvedByPct,
    lives,
    score,
    bestScore,
    hintsLeft,
    feedback,
    lastWordPoints,
    levelsCompleted,
    totalHintsUsed,
    totalWrongAttempts,
    tapTile,
    backspace,
    clearInput,
    shuffleBank,
    checkInput,
    useHint,
    startGame,
    goToNextLevel,
    restartGame,
  }
}
