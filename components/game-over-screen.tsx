import { HeartCrack } from "lucide-react"
import { Button } from "@/components/ui/button"
import { TOTAL_LEVELS } from "@/lib/puzzles"

export function GameOverScreen({
  levelReached,
  score,
  bestScore,
  onRestart,
}: {
  levelReached: number
  score: number
  bestScore: number
  onRestart: () => void
}) {
  return (
    <div className="flex flex-1 flex-col items-center justify-center gap-6 px-6 py-12 text-center">
      <HeartCrack className="size-10 text-destructive" />
      <div>
        <h1 className="text-3xl font-bold tracking-tight text-foreground">Out of lives</h1>
        <p className="mt-2 text-pretty text-sm text-muted-foreground">
          You reached level {levelReached} of {TOTAL_LEVELS}. Give it another run.
        </p>
      </div>

      <div className="grid w-full max-w-sm grid-cols-2 gap-3">
        <div className="rounded-xl border border-border bg-card p-4">
          <p className="text-xs uppercase tracking-wide text-muted-foreground">Score</p>
          <p className="mt-1 font-mono text-2xl font-bold text-foreground">{score}</p>
        </div>
        <div className="rounded-xl border border-border bg-card p-4">
          <p className="text-xs uppercase tracking-wide text-muted-foreground">Best</p>
          <p className="mt-1 font-mono text-2xl font-bold text-primary">{bestScore}</p>
        </div>
      </div>

      <Button
        onClick={onRestart}
        size="lg"
        className="w-full max-w-sm rounded-xl bg-primary text-base text-primary-foreground hover:bg-primary/90"
      >
        Try Again
      </Button>
    </div>
  )
}
