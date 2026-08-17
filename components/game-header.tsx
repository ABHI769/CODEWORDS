import { Hearts } from "@/components/hearts"
import { LevelProgressBar } from "@/components/level-progress-bar"

export function GameHeader({
  levelIndex,
  totalLevels,
  score,
  lives,
}: {
  levelIndex: number
  totalLevels: number
  score: number
  lives: number
}) {
  return (
    <header className="flex w-full flex-col gap-3">
      <div className="flex items-center justify-between">
        <div className="flex items-baseline gap-1.5">
          <span className="font-mono text-2xl font-bold text-primary sm:text-3xl">{score}</span>
          <span className="text-xs text-muted-foreground">pts</span>
        </div>
        <Hearts lives={lives} />
      </div>
      <LevelProgressBar levelIndex={levelIndex} totalLevels={totalLevels} />
    </header>
  )
}
