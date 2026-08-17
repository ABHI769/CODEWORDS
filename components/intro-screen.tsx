import { Grid3x3, Heart, Lightbulb, Trophy } from "lucide-react"
import { Button } from "@/components/ui/button"
import { STARTING_LIVES, HINTS_PER_GAME, TOTAL_LEVELS } from "@/lib/puzzles"

const RULES = [
  { icon: Grid3x3, text: `${TOTAL_LEVELS} interlocking grids — tap letters from the bank to spell every word` },
  { icon: Heart, text: `${STARTING_LIVES} lives — a wrong guess costs one, run out and it's over` },
  { icon: Lightbulb, text: `${HINTS_PER_GAME} hints for the whole run — reveal a letter when stuck` },
]

export function IntroScreen({ bestScore, onStart }: { bestScore: number; onStart: () => void }) {
  return (
    <div className="flex flex-1 flex-col items-center justify-center gap-8 px-6 py-12 text-center">
      <div className="flex flex-col items-center gap-3">
        <span className="rounded-full border border-primary/30 bg-primary/10 px-3 py-1 font-mono text-xs uppercase tracking-widest text-primary">
          Word Puzzle
        </span>
        <h1 className="text-balance text-4xl font-bold tracking-tight text-foreground sm:text-5xl">Cluewright</h1>
        <p className="max-w-sm text-pretty text-sm text-muted-foreground sm:text-base">
          Spell every crossing word from a shared letter bank. Fifty interlocking grids stand between you and a
          perfect score.
        </p>
      </div>

      {bestScore > 0 && (
        <div className="flex items-center gap-2 rounded-full border border-border bg-card px-4 py-2">
          <Trophy className="size-4 text-primary" />
          <span className="text-sm text-muted-foreground">
            Best score: <span className="font-mono font-semibold text-foreground">{bestScore}</span>
          </span>
        </div>
      )}

      <ul className="flex w-full max-w-sm flex-col gap-3 text-left">
        {RULES.map(({ icon: Icon, text }, i) => (
          <li key={i} className="flex items-start gap-3 rounded-xl border border-border bg-card p-3">
            <Icon className="mt-0.5 size-4 shrink-0 text-primary" />
            <span className="text-sm leading-snug text-foreground">{text}</span>
          </li>
        ))}
      </ul>

      <Button
        onClick={onStart}
        size="lg"
        className="w-full max-w-sm rounded-xl bg-primary text-base text-primary-foreground hover:bg-primary/90"
      >
        Start Puzzle
      </Button>
    </div>
  )
}
