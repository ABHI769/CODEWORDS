import { PartyPopper } from "lucide-react"
import { Button } from "@/components/ui/button"

export function LevelCompleteOverlay({
  levelNumber,
  points,
  theme,
  words,
  onContinue,
}: {
  levelNumber: number
  points: number
  theme: string
  words: string[]
  onContinue: () => void
}) {
  return (
    <div className="absolute inset-0 z-20 flex items-center justify-center bg-background/90 p-6 backdrop-blur-sm">
      <div className="flex w-full max-w-sm flex-col items-center gap-4 rounded-2xl border border-border bg-card p-8 text-center shadow-xl">
        <PartyPopper className="size-9 text-primary" />
        <div>
          <h2 className="text-xl font-bold text-foreground">Level {levelNumber} solved</h2>
          <p className="mt-1 text-xs uppercase tracking-widest text-primary">{theme}</p>
          <p className="mt-2 flex flex-wrap justify-center gap-1.5 font-mono text-sm tracking-wide text-muted-foreground">
            {words.map((word) => (
              <span key={word} className="rounded-md bg-secondary px-2 py-0.5 text-secondary-foreground">
                {word}
              </span>
            ))}
          </p>
        </div>
        <div className="flex items-baseline gap-1.5 rounded-full bg-primary/10 px-4 py-1.5">
          <span className="font-mono text-lg font-bold text-primary">+{points}</span>
          <span className="text-xs text-muted-foreground">points (last word)</span>
        </div>
        <Button onClick={onContinue} className="w-full rounded-xl bg-primary text-primary-foreground hover:bg-primary/90">
          Next Level
        </Button>
      </div>
    </div>
  )
}
