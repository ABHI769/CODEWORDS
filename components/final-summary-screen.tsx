import { Trophy } from "lucide-react"
import { Button } from "@/components/ui/button"
import { TOTAL_LEVELS } from "@/lib/puzzles"

export function FinalSummaryScreen({
  score,
  bestScore,
  livesLeft,
  totalHintsUsed,
  totalWrongAttempts,
  onRestart,
}: {
  score: number
  bestScore: number
  livesLeft: number
  totalHintsUsed: number
  totalWrongAttempts: number
  onRestart: () => void
}) {
  return (
    <div className="flex flex-1 flex-col items-center justify-center gap-6 px-6 py-12 text-center">
      <Trophy className="size-11 text-primary" />
      <div>
        <h1 className="text-balance text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
          All {TOTAL_LEVELS} levels solved
        </h1>
        <p className="mt-2 text-pretty text-sm text-muted-foreground">
          You cracked every clue in the puzzle. Here&apos;s how the run went.
        </p>
      </div>

      <div className="grid w-full max-w-sm grid-cols-2 gap-3">
        <div className="col-span-2 rounded-xl border border-primary/30 bg-primary/10 p-4">
          <p className="text-xs uppercase tracking-wide text-primary">Final Score</p>
          <p className="mt-1 font-mono text-3xl font-bold text-foreground">{score}</p>
        </div>
        <div className="rounded-xl border border-border bg-card p-4">
          <p className="text-xs uppercase tracking-wide text-muted-foreground">Best Ever</p>
          <p className="mt-1 font-mono text-xl font-bold text-foreground">{bestScore}</p>
        </div>
        <div className="rounded-xl border border-border bg-card p-4">
          <p className="text-xs uppercase tracking-wide text-muted-foreground">Lives Left</p>
          <p className="mt-1 font-mono text-xl font-bold text-foreground">{livesLeft}</p>
        </div>
        <div className="rounded-xl border border-border bg-card p-4">
          <p className="text-xs uppercase tracking-wide text-muted-foreground">Hints Used</p>
          <p className="mt-1 font-mono text-xl font-bold text-foreground">{totalHintsUsed}</p>
        </div>
        <div className="rounded-xl border border-border bg-card p-4">
          <p className="text-xs uppercase tracking-wide text-muted-foreground">Wrong Guesses</p>
          <p className="mt-1 font-mono text-xl font-bold text-foreground">{totalWrongAttempts}</p>
        </div>
      </div>

      <Button
        onClick={onRestart}
        size="lg"
        className="w-full max-w-sm rounded-xl bg-primary text-base text-primary-foreground hover:bg-primary/90"
      >
        Play Again
      </Button>
    </div>
  )
}
