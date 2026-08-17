"use client"

import { Check, Lightbulb, Shuffle, Trophy } from "lucide-react"
import { Button } from "@/components/ui/button"
import { cn } from "@/lib/utils"
import type { LetterTile } from "@/lib/crossword-generator"

type LetterBankProps = {
  theme: string
  solvedByPct: number
  wordsFound: number
  wordsTotal: number
  bank: LetterTile[]
  tappedIds: string[]
  spelledWord: string
  hintsLeft: number
  feedback: "idle" | "wrong" | "correct"
  onTapTile: (id: string) => void
  onBackspace: () => void
  onShuffle: () => void
  onCheck: () => void
  onHint: () => void
}

export function LetterBank({
  theme,
  solvedByPct,
  wordsFound,
  wordsTotal,
  bank,
  tappedIds,
  spelledWord,
  hintsLeft,
  feedback,
  onTapTile,
  onBackspace,
  onShuffle,
  onCheck,
  onHint,
}: LetterBankProps) {
  return (
    <div className="flex w-full flex-col gap-4">
      <div className="flex items-center justify-between rounded-2xl border border-border bg-card px-4 py-3">
        <div className="flex flex-col">
          <span className="font-mono text-xs uppercase tracking-widest text-primary">{theme}</span>
          <span className="text-xs text-muted-foreground">
            {wordsFound} of {wordsTotal} words found
          </span>
        </div>
        <div className="flex items-center gap-1.5 rounded-full bg-secondary px-3 py-1.5 text-xs font-medium text-secondary-foreground">
          <Trophy className="size-3.5 text-primary" aria-hidden="true" />
          Solved by {solvedByPct.toFixed(2)}%
        </div>
      </div>

      <button
        type="button"
        onClick={onBackspace}
        disabled={tappedIds.length === 0}
        aria-label="Remove last letter"
        className={cn(
          "flex min-h-11 w-full flex-wrap items-center justify-center gap-1.5 rounded-xl border-2 border-dashed border-border bg-background px-3 py-2 transition-colors",
          feedback === "wrong" && "border-destructive/60 bg-destructive/10",
          feedback === "correct" && "border-success/60 bg-success/10",
        )}
      >
        {spelledWord.length === 0 && <span className="text-sm text-muted-foreground">Tap letters below</span>}
        {spelledWord.split("").map((letter, i) => (
          <span
            key={i}
            className={cn(
              "flex size-8 items-center justify-center rounded-md border font-mono text-base font-bold uppercase text-foreground sm:size-9",
              feedback === "wrong" ? "border-destructive/60 bg-destructive/10 text-destructive" : "border-border bg-card",
              feedback === "correct" && "border-success/60 bg-success/10 text-success",
            )}
          >
            {letter}
          </span>
        ))}
      </button>

      <div aria-live="polite" className="min-h-5 text-center text-sm font-medium">
        {feedback === "wrong" && <span className="text-destructive">Not a match — try again.</span>}
        {feedback === "correct" && <span className="text-success">Word found!</span>}
      </div>

      <div className="flex flex-wrap items-center justify-center gap-2 sm:gap-3">
        {bank.map((tile) => {
          const used = tappedIds.includes(tile.id)
          return (
            <button
              key={tile.id}
              type="button"
              onClick={() => onTapTile(tile.id)}
              disabled={used}
              aria-label={`Letter ${tile.letter}`}
              className={cn(
                "flex size-11 items-center justify-center rounded-full border-2 font-mono text-lg font-bold uppercase transition-all duration-150 sm:size-12",
                used
                  ? "border-border/40 bg-muted text-muted-foreground/40"
                  : "border-primary/50 bg-secondary text-secondary-foreground hover:border-primary hover:bg-primary/10 active:scale-95",
              )}
            >
              {tile.letter}
            </button>
          )
        })}
      </div>

      <div className="flex items-center gap-2 sm:gap-3">
        <Button type="button" variant="secondary" size="icon" onClick={onShuffle} className="rounded-xl" aria-label="Shuffle letters">
          <Shuffle className="size-4" />
        </Button>
        <Button
          type="button"
          variant="secondary"
          onClick={onHint}
          disabled={hintsLeft <= 0}
          className="flex-1 gap-2 rounded-xl"
        >
          <Lightbulb className="size-4" />
          Hint
          <span className={cn("font-mono text-xs", hintsLeft <= 0 ? "opacity-50" : "text-primary")}>{hintsLeft}</span>
        </Button>
        <Button
          type="button"
          onClick={onCheck}
          disabled={spelledWord.length === 0}
          className="flex-[2] gap-2 rounded-xl bg-primary text-primary-foreground hover:bg-primary/90"
        >
          <Check className="size-4" aria-hidden="true" />
          Check
        </Button>
      </div>
    </div>
  )
}
